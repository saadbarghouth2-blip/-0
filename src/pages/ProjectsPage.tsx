import NewImageStories from '../components/NewImageStories';
import NotaqFilm from '../components/NotaqFilm';
import { ArrowUp, ArrowUpLeft, ArrowUpRight, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import ProjectCard from '../components/ProjectCard';
import { curatedShowcaseSlugs, visibleProjects } from '../data/portfolio';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { getPageSeoByPath } from '../lib/pageSeo';
import { formatProjectHost, getLocalizedProjectCategory } from '../lib/projectPresentation';
import { clientFacingText } from '../lib/repairText';

const curatedOrderIndex = new Map<string, number>(
  curatedShowcaseSlugs.map((slug, index) => [slug, index]),
);

const ProjectsPage = () => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const text = (arabic: string, english: string) => clientFacingText(isArabic ? arabic : english, lang);

  const [searchQuery, setSearchQuery] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  usePageMetadata(getPageSeoByPath('/projects', lang));

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const orderedProjects = useMemo(() => {
    return [...visibleProjects].sort((left, right) => {
      const leftRank = curatedOrderIndex.get(left.slug) ?? Number.MAX_SAFE_INTEGER;
      const rightRank = curatedOrderIndex.get(right.slug) ?? Number.MAX_SAFE_INTEGER;
      return leftRank - rightRank || left.title.localeCompare(right.title, 'ar');
    });
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase(isArabic ? 'ar' : 'en');

    if (!normalizedQuery) {
      return orderedProjects;
    }

    return orderedProjects.filter((project) => {
      const title = isArabic ? project.title : project.englishTitle ?? project.title;
      const excerpt = isArabic ? project.excerpt : project.englishExcerpt ?? project.excerpt;
      const localizedCategory = getLocalizedProjectCategory(project, lang);
      const host = formatProjectHost(project.liveUrl);

      const searchableText = [
        title,
        project.englishTitle,
        project.title,
        excerpt,
        localizedCategory,
        project.category,
        project.englishCategory ?? '',
        host,
        ...project.techStack,
      ]
        .join(' ')
        .toLocaleLowerCase(isArabic ? 'ar' : 'en');

      return searchableText.includes(normalizedQuery);
    });
  }, [isArabic, lang, orderedProjects, searchQuery]);

  return (
    <section className="projects-page relative min-h-screen overflow-x-hidden bg-slate-50/70 pb-16 pt-5 md:pb-24 md:pt-8">
      {/* Soft Cyan Ambient Glow Header Backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.18),transparent_70%)]" />

      <div className="projects-page-inner mx-auto max-w-[84rem] px-3 sm:px-6 lg:px-8">
        {/* Centered Page Header */}
        <header className="mx-auto flex max-w-3xl flex-col items-center justify-center border-b border-teal-200/60 pb-8 text-center md:pb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-1.5 text-xs font-black text-white shadow-md shadow-teal-600/20 md:text-sm">
            <Sparkles className="h-3.5 w-3.5" />
            {text('نماذج من أحدث أعمالنا', 'Latest Live Showcase')}
          </span>

          <h1 className="mt-4 font-display text-2xl font-black leading-tight text-slate-900 sm:text-4xl md:text-5xl">
            {text('أحدث المشاريع والتجارب الرقمية', 'Latest projects and digital experiences')}
          </h1>

          <p className="mt-3 max-w-2xl text-center text-xs font-medium leading-relaxed text-slate-600 sm:text-sm md:text-base md:leading-7">
            {text(
              'مجموعة مختارة من أحدث المتاجر الإلكترونية ومواقع القاعات والمنصات الذكية التي أطلقناها لعملائنا، جاهزة للمعاينة المباشرة.',
              'A selected showcase of our latest e-commerce stores, venue platforms, and smart digital experiences ready to preview live.',
            )}
          </p>

          {/* Clean Centered Search Bar */}
          <div className="relative mt-7 w-full max-w-lg">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-600 sm:h-5 sm:w-5" />
            <input
              aria-label={text('البحث في المشاريع', 'Search projects')}
              className="min-h-11 w-full rounded-2xl border border-slate-300/90 bg-white pe-10 ps-11 text-xs font-medium text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-500/15 sm:min-h-12 sm:ps-12 sm:text-sm"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={text('ابحث باسم المشروع أو المجال...', 'Search by project name or domain...')}
              type="search"
              value={searchQuery}
            />
            {searchQuery ? (
              <button
                aria-label={text('مسح البحث', 'Clear search')}
                className="absolute end-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
                onClick={() => setSearchQuery('')}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </header>

        {/* Projects Grid */}
        <div className="pt-6 md:pt-10">
          {filteredProjects.length ? (
            <div className="projects-grid mobile-2-cols grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
              {filteredProjects.map((project) => (
                <div className="min-w-0" key={project.slug}>
                  <ProjectCard
                    emphasis={project.featured ? 'latest' : 'default'}
                    linkMode="live"
                    project={project}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="projects-empty-state rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center shadow-sm sm:py-16">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-50">
                <Search className="h-7 w-7 text-teal-600" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                {text('لا توجد مشاريع مطابقة', 'No matching projects')}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-slate-600 sm:text-sm">
                {text(
                  'لم نتمكن من العثور على أي مشروع يطابق بحثك الحالي.',
                  'We could not find any projects matching your search.',
                )}
              </p>
              <button
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-teal-700 sm:text-sm"
                onClick={() => setSearchQuery('')}
                type="button"
              >
                {text('عرض أحدث المشاريع', 'Show latest projects')}
              </button>
            </div>
          )}
        </div>

        <NewImageStories />

        {/* Bottom Consultation Callout */}
        <div className="projects-bottom-cta mt-12 rounded-3xl border border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-cyan-50/70 p-6 text-center shadow-sm sm:mt-16 sm:p-10">
          <h2 className="font-display text-xl font-black text-slate-900 sm:text-2xl md:text-3xl">
            {text('هل تبحث عن تنفيذ مشروع بمستوى مماثل؟', 'Looking to build something at this standard?')}
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-6 text-slate-600 sm:text-sm md:text-base">
            {text(
              'شاركنا فكرة موقعك أو متجرك أو منصتك وسنساعدك في تحديد البنية الأنسب والانطلاق بخطوات واضحة.',
              'Share your website, store, or platform goals and we will help shape the clearest architecture and launch plan.',
            )}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-teal-600/20 transition hover:bg-teal-700 sm:text-sm"
              to={localizePath('/contact')}
            >
              <span>{text('ناقش مشروعك الآن', 'Discuss your project')}</span>
              {isArabic ? <ArrowUpLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-teal-500 hover:text-teal-700 sm:text-sm"
              to={localizePath('/case-studies')}
            >
              <span>{text('استكشف دراسات الحالة', 'Explore case studies')}</span>
            </Link>
          </div>
        </div>

        <NotaqFilm id="tour" />
      </div>

      <button
        aria-label={text('العودة للأعلى', 'Scroll to top')}
        className={`fixed bottom-5 end-5 z-50 rounded-full bg-teal-600 p-2.5 text-white shadow-xl transition-all duration-300 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 sm:p-3 ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-10 opacity-0'
        }`}
        onClick={scrollToTop}
        type="button"
      >
        <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>
    </section>
  );
};

export default ProjectsPage;
