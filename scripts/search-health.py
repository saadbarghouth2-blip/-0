"""Daily crawl of the public sitemap. Search Console access is a separate step."""
import json
import sys
from datetime import datetime
from zoneinfo import ZoneInfo
from urllib.request import Request
import csv
import os
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, build_opener
from urllib.robotparser import RobotFileParser
from xml.etree import ElementTree

BASE = "https://xn--2gbwk.site/"


class DirectOnly(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def fetch(url):
    if not url.startswith(BASE) or urlsplit(url).fragment:
        raise ValueError("Unexpected sitemap URL")
    for attempt in range(3):
        try:
            with build_opener(DirectOnly).open(url, timeout=20) as r:
                return r.read().decode("utf-8"), r.headers
        except OSError as error:
            if attempt == 2 or getattr(error, "code", 500) in (301, 302, 403, 404, 410):
                raise
            time.sleep(2 ** attempt)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = []
        self.robots = []
        self.h1 = 0
        self.links = set()

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        href = data.get("href") or ""
        if tag == "link" and data.get("rel") == "canonical":
            self.canonical.append(href)
        if tag == "meta" and data.get("name") in ("robots", "googlebot"):
            self.robots.append(data.get("content") or "")
        if tag == "h1":
            self.h1 += 1
        if tag == "a" and href.startswith("/") and not href.startswith("//"):
            self.links.add(BASE + urlsplit(href).path.strip("/") + ("/" if urlsplit(href).path.strip("/") else ""))


def sitemap():
    xml = ElementTree.fromstring(fetch(BASE + "sitemap.xml")[0])
    urls = [x.text for x in xml.iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]
    if BASE not in urls or len(urls) != len(set(urls)) or not all(u.startswith(BASE) for u in urls):
        raise ValueError("Invalid sitemap or duplicate URLs")
    return urls


def main():
    urls = sitemap()
    robots = RobotFileParser()
    robots.parse(fetch(BASE + "robots.txt")[0].splitlines())

    def check(url):
        flags = []
        page = Page()
        try:
            body, headers = fetch(url)
            page.feed(body)
            if page.canonical != [url]:
                flags.append("canonical")
            if page.h1 != 1:
                flags.append("heading")
            page.robots.extend(headers.get_all("X-Robots-Tag", []))
            if any("noindex" in x.lower() or x.lower().strip() == "none" for x in page.robots):
                flags.append("noindex")
            if not robots.can_fetch("Googlebot", url):
                flags.append("robots.txt")
        except (OSError, ValueError) as exc:
            flags.append(str(getattr(exc, "code", "fetch error")))
        return url, flags, page.links

    with ThreadPoolExecutor(max_workers=4) as pool:
        pages = {url: (flags, links) for url, flags, links in pool.map(check, urls)}
    queue = [BASE]
    depths = {BASE: 0}
    for url in queue:
        for link in pages[url][1]:
            if link in pages and link not in depths:
                depths[link] = depths[url] + 1
                queue.append(link)
    with open("public-pages.csv", "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["URL", "Technical checks (not Google index status)", "Link depth"])
        for url, (flags, _) in pages.items():
            if url not in depths:
                flags.append("unreachable from home")
            writer.writerow([url, ", ".join(flags) or "OK", depths.get(url, "")])
    issues = Counter(flag for flags, _ in pages.values() for flag in flags)
    summary = f"Public pages checked: {len(urls)}. Reachable: {len(queue)}. Maximum link depth: {max(depths.values())}. Issues: {dict(issues)}"
    print(summary)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with Path(os.environ["GITHUB_STEP_SUMMARY"]).open("a") as f:
            print(summary, file=f)
    if issues:
        raise SystemExit(1)




def google(endpoint, payload=None):
    req = Request(endpoint, None if payload is None else json.dumps(payload).encode(),
                  headers={"Authorization": "Bearer " + os.environ["GOOGLE_TOKEN"],
                           "Content-Type": "application/json"})
    for attempt in range(3):
        try:
            with build_opener(DirectOnly).open(req, timeout=18) as response:
                return json.load(response)
        except OSError as exc:
            code = getattr(exc, "code", 503)
            if attempt == 2 or (code < 500 and code != 429):
                raise RuntimeError(f"{req.host} HTTP {code}") from None
            time.sleep(2 ** (attempt + 1))


def report():
    urls = sitemap()
    sheet = "https://sheets.googleapis.com/v4/spreadsheets/" + os.environ["REPORT_ID"].strip()
    prior = google(sheet + "/values/Pages!A2:A").get("values", [])
    history = google(sheet + "/values/History!A2:E").get("values", [])
    now = datetime.now(ZoneInfo("Africa/Cairo")).strftime("%Y-%m-%d %H:%M")
    if history and history[-1][0][:10] == now[:10]:
        history.pop()

    def inspect(url):
        time.sleep(0.55)
        try:
            result = google("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
                            {"inspectionUrl": url, "siteUrl": BASE, "languageCode": "en-US"})
            status = result["inspectionResult"]["indexStatusResult"]
            verdict = status.get("verdict")
            label = {"PASS": "مفهرسة", "NEUTRAL": "غير مفهرسة", "FAIL": "غير مفهرسة"}.get(verdict, "تعذّر الفحص")
            return [url, label, *[status.get(k, "") for k in (
                "coverageState", "lastCrawlTime", "googleCanonical", "robotsTxtState", "pageFetchState")], now]
        except (KeyError, RuntimeError, ValueError) as exc:
            if url == BASE:
                raise
            return [url, "تعذّر الفحص", str(exc) if isinstance(exc, RuntimeError) else "", "", "", "", "", now]

    health = {"range": "History!G1:H2", "values": [
        ["آخر محاولة بالقاهرة", "اتصال Search Console"], [now, "تم الاتصال"]]}
    try:
        rows = [inspect(BASE)]
    except RuntimeError as error:
        health["values"][1][1] = str(error)
        google(sheet + "/values:batchUpdate", {"valueInputOption": "RAW", "data": [health]})
        raise
    with ThreadPoolExecutor(max_workers=3) as pool:
        rows.extend(pool.map(inspect, [url for url in urls if url != BASE]))
    counts = Counter(row[1] for row in rows)
    history.append([now, len(rows), counts["مفهرسة"], counts["غير مفهرسة"], counts["تعذّر الفحص"]])
    rows.extend([[""] * 8] * max(0, len(prior) - len(rows)))
    google(sheet + "/values:batchUpdate", {"valueInputOption": "RAW", "data": [
        health, {"range": "Pages!A2", "values": rows},
        {"range": "History!A2", "values": history[-365:]}]})
    if counts["تعذّر الفحص"]:
        raise SystemExit("Incomplete inspection, check private report.")


if __name__ == "__main__":
    if "--inspection" in sys.argv:
        report()
    else:
        main()
