import NewImageStories from '../components/NewImageStories';
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { aboutDetailPages, blogCategoryPages, contactDetailPages, homeDetailPages, serviceDetailPages, testimonialStoryPages, type DetailPageContent } from '../data/company';
import { blogPosts } from '../data/blog';
import { publishedProjects } from '../data/portfolio';

import { AllSubPagesOverview } from '../components/SubPagesOverview';
import { useLanguage } from '../hooks/useLanguage';

const SubPagesPortalPage: FC = () => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const entry = (path: string, ar: string, en: string) => ({ path, name: isArabic ? ar : en });
  const details = (pages: DetailPageContent[]) => pages.map(page => ({
    path: `${page.parentPath}/${page.slug}`,
    name: page.title[lang],
  }));
  const groups = [
    [entry('/services', 'خدمات البرمجة والتصميم', 'Software and design services'),
      entry('/sub-services', 'اختيار الخدمة المناسبة', 'Choose a service'), ...details(serviceDetailPages)],
    [entry('/projects', 'سابقة الأعمال', 'Portfolio'),
      entry('/gallery', 'معرض الصور', 'Gallery'), entry('/case-studies', 'دراسات الحالة', 'Case studies'),
      entry('/stats', 'نتائج المشاريع', 'Project results'),
      ...publishedProjects.map(p => entry('/projects/' + p.slug, p.title, p.englishTitle || p.title))],
    [entry('/about', 'عن نُطق', 'About Notaq'), entry('/about/company', 'الشركة', 'Company'),
      entry('/team', 'فريق العمل', 'Team'), entry('/careers', 'الوظائف', 'Careers'), ...details(aboutDetailPages)],
    [entry('/process', 'خطوات تنفيذ المشروع', 'Project process'), entry('/pricing', 'الباقات', 'Plans'),
      entry('/faq', 'الأسئلة الشائعة', 'FAQs'), ...details(homeDetailPages)],
    [entry('/blog', 'المقالات والأدلة', 'Articles and guides'),
      ...blogCategoryPages.map(p => ({ path: '/blog/category/' + p.slug, name: p.label[lang] })),
      ...blogPosts.map(p => entry('/blog/' + p.slug, p.titleAr, p.titleEn))],
    [entry('/testimonials', 'آراء العملاء', 'Client feedback'), ...details(testimonialStoryPages)],
    [entry('/contact', 'التواصل مع نُطق', 'Contact Notaq'), entry('/contact/brief', 'إرسال تفاصيل مشروع', 'Send a project brief'),
      ...details(contactDetailPages)],
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:py-12">
          <div className="text-center">
            <h1 className="mb-3 text-3xl font-bold text-white md:text-5xl">
              {isArabic ? 'دليل موقع نُطق' : 'Notaq site directory'}
            </h1>
            <p className="mx-auto max-w-3xl text-base text-slate-300">
              {isArabic
                ? 'افتح القسم اللي يهمك للوصول إلى خدمة أو مشروع أو مقال محدد.'
                : 'Open a section to find a specific service, project or article.'}
            </p>
          </div>
          <nav aria-label={isArabic ? 'أقسام الموقع' : 'Site sections'} className="mt-6 grid items-start gap-3 md:grid-cols-2">
            {groups.map(group => (
              <details key={group[0].path} className="rounded-2xl border border-teal-500/30 bg-card text-foreground">
                <summary className="cursor-pointer px-4 py-3 font-bold">
                  {group[0].name}
                  <span className="ms-3 text-sm font-normal">({group.length})</span>
                </summary>
                <ul className="divide-y divide-teal-500/15 border-t border-teal-500/20">
                  {group.map(item => (
                    <li key={item.path}>
                      <Link className="block min-h-11 px-4 py-3 text-sm leading-6 hover:underline" to={localizePath(item.path)}>{item.name}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </nav>
        </div>
      </div>

      <AllSubPagesOverview />
      <NewImageStories />

    </div>
  );
};

export default SubPagesPortalPage;
