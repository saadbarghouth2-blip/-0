import { blogPosts, getBlogPostBySlug, type BlogPost } from '../data/blog';
import {
  aboutDetailPages,
  allDetailRoutes,
  blogCategoryPages,
  contactDetailPages,
  contactBriefContent,
  homeDetailPages,
  serviceDetailPages,
  testimonialStoryPages,
  type BlogCategoryPageContent,
  type DetailPageContent,
} from '../data/company';
import { contactFaqs } from '../data/contactPageContent';
import {
  findProjectBySlug,
  publishedProjects,
  visibleProjects,
  type PortfolioProject,
} from '../data/portfolio';
import type { Language } from '../hooks/useLanguage';
import { getLocalizedPath, getPathLanguage, stripLanguagePrefix } from './localizedPath';
import { SITE_URL } from './siteConfig';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildPersonSchema,
  buildWebsiteSchema,
  getLocalizedAbsoluteUrl,
  normalizePath,
  toAbsoluteUrl,
  type JsonLdObject,
  type PageSeoInput,
} from './seo';

export interface PrerenderRoute {
  path: string;
  lang: Language;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  lastModified?: string;
}

const stripSearchAndHash = (path: string) => path.split('#')[0]?.split('?')[0] ?? path;

const pagePhotos: Record<string, string[]> = {
  '/': ['/images/notaq-storefront.webp', '/images/notaq-wireframe.webp', '/images/about-team.webp'],
  '/about': ['/media/enrichment/about-hero-team-pexels.jpg', '/New%20Images/WebP/02-reception.webp'],
  '/services': ['/media/enrichment/services-hero-product-pexels.jpg', '/images/service-structure.webp'],
  '/projects': visibleProjects.slice(0, 6).map(project => project.coverImage),
  '/blog': ['/media/enrichment/blog-hero-writing-pexels.jpg', '/media/enrichment/blog-story-research-pexels.jpg'],
  '/contact': ['/New%20Images/WebP/19-contact.webp', '/media/enrichment/contact-story-brief-pexels.jpg'],
  '/testimonials': ['/media/enrichment/testimonials-hero-client-pexels.jpg', '/media/enrichment/testimonials-story-handshake-pexels.jpg'],
};

const createWebPageSchema = (
  path: string,
  lang: Language,
  name: string,
  description: string,
  pageType: string,
) => ({
  '@context': 'https://schema.org',
  '@type': pageType,
  ...(pagePhotos[path]?.length ? {
    primaryImageOfPage: { '@type': 'ImageObject', url: toAbsoluteUrl(pagePhotos[path][0]) },
    image: pagePhotos[path].map(toAbsoluteUrl),
  } : {}),
  name,
  description,
  url: getLocalizedAbsoluteUrl(path, lang),
  inLanguage: lang,
  isPartOf: {
    '@id': `${SITE_URL}#website`,
  },
  about: {
    '@id': `${SITE_URL}#organization`,
  },
});

const createListSchema = (
  name: string,
  items: Array<{ name: string; url: string; description?: string }>,
) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    url: item.url,
    ...(item.description ? { description: item.description } : {}),
  })),
});

const serviceDestinations = [
  { slug: 'company-websites', ar: 'مواقع الشركات وصفحات الخدمات', en: 'Company websites and service pages' },
  { slug: 'ecommerce', ar: 'المتاجر وتجارب المنتجات', en: 'E-commerce and product experiences' },
  { slug: 'catalog-websites', ar: 'تصميم كتالوج إلكتروني', en: 'Digital product catalogs' },
  { slug: 'custom-systems', ar: 'برمجة أنظمة الشركات', en: 'Custom business software' },
  { slug: 'web-apps', ar: 'برمجة تطبيقات الويب', en: 'Web app development' },
  { slug: 'ui-ux', ar: 'تصميم UI/UX والهوية الرقمية', en: 'UI/UX and digital identity' },
  { slug: 'seo', ar: 'SEO والمحتوى والتحويل', en: 'SEO, content, and conversion' },
  { slug: 'ai-products', ar: 'الذكاء الاصطناعي والأتمتة', en: 'AI products and automation' },
  { slug: 'maintenance', ar: 'الصيانة والأداء والأمان', en: 'Maintenance, performance, and security' },
];

const createHomeSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic
    ? 'نُطق | شركة برمجة وتصميم مواقع في مصر والخليج'
    : 'Notaq | Web Design & Software Company in Egypt & Gulf';
  const description = isArabic
    ? 'نُطق — نطلق طريقًا قويًا لشركتك في مصر والخليج. نصمم مواقع للشركات ومتاجر إلكترونية ونطوّر منصات تعليمية وأنظمة لإدارة الطلبات والمبيعات. جرّب نماذج من أعمالنا وتواصل معنا لمناقشة مشروعك.'
    : 'Notaq builds company websites, online stores, learning platforms and order management systems for Egypt and the Gulf. Try live projects and talk to our team about your goals.';

  return {
    title,
    description,
    path: '/',
    lang,
    image: '/Notaq%20Web%20Design%20Solutions%20Banner.png',
    imageAlt: isArabic
      ? 'نُطق: تصميم وتطوير صفحات ويب احترافية'
      : 'Notaq professional web design and development solutions',
    imageType: 'image/png',
    imageWidth: 1660,
    imageHeight: 948,
    keywords: isArabic
      ? [
          'نُطق',
          'نطق',
          'نطق للبرمجة',
          'شركة نطق',
          'شركة نطق للبرمجة',
          'شركة برمجة مصر',
          'شركة برمجة القاهرة',
          'شركة تصميم مواقع مصر',
          'تصميم مواقع',
          'برمجة مواقع',
          'شركة برمجة في الخليج',
          'شركة تصميم مواقع في الخليج',
          'شركة برمجة في السعودية',
          'شركة تصميم مواقع في الإمارات',
          'تطوير مواقع شركات',
          'تطوير تطبيقات',
          'متاجر إلكترونية',
          'مصر',
          'القاهرة',
          'الخليج',
          'SEO',
          'Notaq',
        ]
      : [
          'Notaq',
          'Notaq software',
          'web design agency Egypt',
          'website development Cairo',
          'service page design',
          'e-commerce development',
          'SEO-ready websites',
          'Egypt and Gulf web agency',
          'Arabic web development',
        ],
    structuredData: [
      buildOrganizationSchema(lang),
      buildWebsiteSchema(lang),
      buildPersonSchema(lang),
      createWebPageSchema('/', lang, title, description, 'WebPage'),
      createListSchema(
        isArabic ? 'خدمات نُطق' : 'Notaq services',
        serviceDestinations.filter(({ slug }) =>
          ['company-websites', 'ecommerce', 'custom-systems', 'catalog-websites'].includes(slug),
        ).map((service) => ({
          name: isArabic ? service.ar : service.en,
          url: getLocalizedAbsoluteUrl(`/services/${service.slug}`, lang),
        })),
      ),
    ],
  };
};

const createAboutSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? 'عن نُطق | فريق البرمجة وتصميم المواقع' : 'About Notaq Agency';
  const description = isArabic
    ? 'تعرّف على نُطق وفريق تصميم المواقع والبرمجة الذي يعمل عن بُعد مع الشركات في مصر والخليج. اكتشف كيف نحدّد نطاق مشروعك ونراجع التصميم معك ونختبر تجربة الموبايل قبل الإطلاق والمتابعة.'
    : 'Meet the remote Notaq team serving Egypt and the Gulf. See how we plan the scope of your website, review interface designs with you, test on mobile and support your launch.';

  return {
    title,
    description,
    path: '/about',
    lang,
    keywords: isArabic
      ? ['من نحن', 'نُطق', 'وكالة رقمية', 'تصميم مواقع', 'القاهرة']
      : ['about Notaq', 'digital agency Cairo', 'website design team', 'service page studio'],
    structuredData: [
      createWebPageSchema('/about', lang, title, description, 'AboutPage'),
      buildOrganizationSchema(lang),
      buildPersonSchema(lang),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'من نحن' : 'About', path: '/about' },
        ],
        lang,
      ),
    ],
  };
};

const createServicesSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic
    ? 'خدمات تصميم المواقع والمتاجر وبرمجة الأنظمة | نُطق'
    : 'Website Design, E-commerce & Custom Software | Notaq';
  const description = isArabic
    ? 'قارن خدمات نُطق لتصميم مواقع الشركات وبرمجة المتاجر والمنصات ولوحات التحكم في مصر والخليج. اكتشف مراحل التنفيذ وما تستلمه وكيف نربط موقعك بأدوات البيع ونحسّن ظهوره في البحث.'
    : 'Compare Notaq services for company websites, online stores, dashboards and custom platforms in Egypt and the Gulf. Explore design, SEO, automation, delivery and ongoing support.';

  return {
    title,
    description,
    path: '/services',
    lang,
    image: '/images/UI%20UX%20Design%20Website%20Development%20Pop%20up-poster.png',
    imageAlt: isArabic
      ? 'تصميم وتطوير واجهات ومواقع وخدمات رقمية من نُطق'
      : 'Notaq website, interface, and digital service design',
    keywords: isArabic
      ? ['خدمات تصميم مواقع', 'صفحات خدمات', 'متاجر إلكترونية', 'واجهات رقمية', 'SEO']
      : ['web design services', 'service pages', 'e-commerce services', 'SEO-ready development'],
    structuredData: [
      createWebPageSchema('/services', lang, title, description, 'CollectionPage'),
      createListSchema(
        isArabic ? 'خدمات نُطق الرقمية' : 'Notaq digital services',
        serviceDestinations.map((service) => ({
          name: isArabic ? service.ar : service.en,
          url: getLocalizedAbsoluteUrl(`/services/${service.slug}`, lang),
        })),
      ),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'الخدمات' : 'Services', path: '/services' },
        ],
        lang,
      ),
    ],
  };
};

const createProjectsSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? 'سابقة أعمال شركة نُطق | مشاريع مواقع وتطبيقات حية' : 'Notaq Portfolio | Live Websites and Digital Products';
  const description = isArabic
    ? 'تصفّح سابقة أعمال نُطق وجرّب مشاريع حية من متاجر إلكترونية ومواقع قاعات مناسبات ومنصات تعليمية وخرائط تفاعلية ولوحات تحكم. ابحث باسم المشروع أو المجال وافتح الموقع لتجربة الواجهة بنفسك.'
    : 'Explore live Notaq projects, from online stores and event venues to learning platforms, interactive maps and dashboards. Search by name or industry and try the interfaces yourself.';

  return {
    title,
    description,
    path: '/projects',
    lang,
    keywords: isArabic
      ? ['سابقة أعمال نُطق', 'مشاريع مواقع حية', 'تصميم مواقع', 'متاجر إلكترونية', 'نماذج أعمال']
      : ['Notaq portfolio', 'live websites', 'web design projects', 'e-commerce projects', 'digital products'],
    structuredData: [
      createWebPageSchema('/projects', lang, title, description, 'CollectionPage'),
      createListSchema(
        isArabic ? 'مشاريع نُطق' : 'Notaq projects',
        visibleProjects.map((project) => ({
          name: isArabic ? project.title : project.englishTitle ?? project.title,
          url: getLocalizedAbsoluteUrl(`/projects/${project.slug}`, lang),
          description: isArabic
            ? project.excerpt
            : project.englishExcerpt ?? project.excerpt,
        })),
      ),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'الأعمال' : 'Projects', path: '/projects' },
        ],
        lang,
      ),
    ],
  };
};

const createBlogSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? 'مدونة نُطق | مقالات تصميم المواقع وSEO' : 'Notaq Blog on Web Design and SEO';
  const description = isArabic
    ? 'اقرأ في مدونة نُطق أدلة عملية لأصحاب الشركات عن تخطيط الموقع وتصميم تجربة الموبايل وتحسين الظهور في جوجل. اكتشف كيف ترتّب صفحات الخدمات وتسهّل رحلة الشراء في متجرك الإلكتروني.'
    : 'Read practical Notaq guides on planning a business website, improving mobile usability and search visibility, structuring service pages and simplifying online shopping.';

  return {
    title,
    description,
    path: '/blog',
    lang,
    keywords: isArabic
      ? ['مدونة تصميم مواقع', 'مقالات SEO', 'تجربة المستخدم', 'التجارة الإلكترونية', 'نُطق']
      : ['web design blog', 'SEO articles', 'UX blog', 'e-commerce content', 'Notaq blog'],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: title,
        description,
        url: getLocalizedAbsoluteUrl('/blog', lang),
        inLanguage: lang,
        publisher: {
          '@id': `${SITE_URL}#organization`,
        },
      },
      createListSchema(
        isArabic ? 'مقالات نُطق' : 'Notaq articles',
        blogPosts.map((post) => ({
          name: isArabic ? post.titleAr : post.titleEn,
          url: getLocalizedAbsoluteUrl(`/blog/${post.slug}`, lang),
          description: isArabic ? post.excerptAr : post.excerptEn,
        })),
      ),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'المدونة' : 'Blog', path: '/blog' },
        ],
        lang,
      ),
    ],
  };
};

const createTestimonialsSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? 'آراء العملاء | نُطق' : 'Client Testimonials and Results';
  const description = isArabic
    ? 'اقرأ تجارب عملاء نُطق في تصميم المواقع وتطوير الواجهات. تعرّف على التحديات قبل التنفيذ وكيف تغيّر عرض الخدمات وسهولة التصفح والتواصل بعد إطلاق الموقع، واستكشف قصص العملاء بالتفصيل.'
    : 'Read Notaq client stories about website redesign and interface development. Explore the challenges behind each project and how navigation, service pages and contact options changed.';

  return {
    title,
    description,
    path: '/testimonials',
    lang,
    keywords: isArabic
      ? ['آراء العملاء', 'تقييمات العملاء', 'نتائج المشاريع', 'نُطق']
      : ['client testimonials', 'customer reviews', 'project results', 'Notaq feedback'],
    structuredData: [
      createWebPageSchema('/testimonials', lang, title, description, 'CollectionPage'),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'آراء العملاء' : 'Testimonials', path: '/testimonials' },
        ],
        lang,
      ),
    ],
  };
};

const createContactSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic
    ? 'تواصل مع نُطق لمناقشة موقعك أو نظام شركتك'
    : 'Contact Notaq about your website or software project';
  const description = isArabic
    ? 'تواصل مع فريق نُطق لتصميم موقع شركتك أو إنشاء متجر إلكتروني أو تطوير نظام لإدارة أعمالك في مصر والخليج. أرسل فكرتك وأهم الخصائص المطلوبة عبر واتساب أو نموذج المشروع لنناقش نطاق العمل والخطوة التالية.'
    : 'Talk to Notaq about a business website, online store or custom system in Egypt and the Gulf. Share your goals and key features by WhatsApp or project brief to discuss next steps.';

  return {
    title,
    description,
    path: '/contact',
    lang,
    keywords: isArabic
      ? ['تواصل معنا', 'مناقشة مشروع', 'صفحة خدمة', 'موقع شركة', 'نُطق']
      : ['contact Notaq', 'project discussion', 'service page consultation', 'website consultation'],
    structuredData: [
      {
        ...createWebPageSchema('/contact', lang, title, description, 'ContactPage'),
        mainEntity: { '@id': `${SITE_URL}#organization` },
      },
      buildOrganizationSchema(lang),
      buildFaqSchema(
        contactFaqs.map((item) => ({
          question: isArabic ? item.qAr : item.qEn,
          answer: isArabic ? item.aAr : item.aEn,
        })),
      ),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'تواصل معنا' : 'Contact', path: '/contact' },
        ],
        lang,
      ),
    ],
  };
};

const createSimpleStaticSeo = (
  path: string,
  lang: Language,
  arTitle: string,
  enTitle: string,
  arDescription: string,
  enDescription: string,
  pageType = 'CollectionPage',
): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? arTitle : enTitle;
  const description = isArabic ? arDescription : enDescription;

  return {
    title,
    description,
    path,
    lang,
    structuredData: [
      createWebPageSchema(path, lang, title, description, pageType),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: title, path },
        ],
        lang,
      ),
    ],
  };
};

const createCaseStudiesSeo = (lang: Language) =>
  createSimpleStaticSeo(
    '/case-studies',
    lang,
    'دراسات الحالة | نُطق',
    'Notaq Case Studies',
    'نماذج تفصيلية لطريقة تفكير نُطق في التحديات وتحويلها إلى تجارب رقمية أوضح.',
    'Detailed examples of how Notaq thinks through challenges and turns them into clearer digital experiences.',
  );

const createStatsSeo = (lang: Language) =>
  createSimpleStaticSeo(
    '/stats',
    lang,
    'لوحة الإحصائيات | نُطق',
    'Notaq Statistics Dashboard',
    'أرقام وملخصات منظمة عن حضور نُطق ومشاريعها وطريقة عرض النتائج.',
    'Organized numbers and summaries about Notaq presence, projects, and presentation results.',
  );

const createGallerySeo = (lang: Language) =>
  createSimpleStaticSeo(
    '/gallery',
    lang,
    'معرض الأعمال | نُطق',
    'Notaq Portfolio Gallery',
    'معرض بصري يضم لقطات وصورًا من مشاريع وتجارب نُطق الرقمية.',
    'A visual gallery with snapshots from Notaq digital projects and experiences.',
  );

const detailCollections = [
  ...homeDetailPages,
  ...aboutDetailPages,
  ...serviceDetailPages,
  ...contactDetailPages,
  ...testimonialStoryPages,
];

const findDetailPageByPath = (path: string) => {
  const normalizedPath = stripLanguagePrefix(normalizePath(stripSearchAndHash(path)));

  return detailCollections.find((page) => `${page.parentPath}/${page.slug}` === normalizedPath);
};

const serviceSearchTitles = new Map(serviceDestinations.map(({ slug, ar, en }) => [slug, { ar, en }]));
serviceSearchTitles.set('seo', { ar: 'تحسين ظهور المواقع في محركات البحث', en: 'Search engine optimization' });
serviceSearchTitles.set('consultation', { ar: 'استشارة برمجية لتخطيط مشروعك', en: 'Software project consultation' });

const createDetailSeo = (page: DetailPageContent, lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const isService = page.parentPath === '/services';
  const topic = isService ? serviceSearchTitles.get(page.slug)?.[lang] : undefined;
  const title = topic ? `${topic} | ${isArabic ? 'نُطق' : 'Notaq'}` : page.title[lang];
  const description = isArabic ? page.summary.ar : page.summary.en;
  const path = `${page.parentPath}/${page.slug}`;

  return {
    title,
    description,
    path,
    lang,
    ...(path === '/services/catalog-websites' && {
      image: '/images/industrial-catalog.webp',
      imageType: 'image/webp',
      imageWidth: 1200,
      imageHeight: 800,
      imageAlt: isArabic ? 'كتالوج قطع صناعية على جهاز لوحي' : 'Industrial parts catalog on a tablet',
    }),
    keywords: [
      isArabic ? page.eyebrow.ar : page.eyebrow.en,
      isArabic ? page.parentLabel.ar : page.parentLabel.en,
      ...page.useCases.map((item) => (isArabic ? item.ar : item.en)),
    ],
    structuredData: [
      createWebPageSchema(path, lang, title, description, 'WebPage'),
      ...(isService ? [{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${getLocalizedAbsoluteUrl(path, lang)}#service`,
        name: topic ?? page.title[lang],
        description,
        serviceType: page.eyebrow[lang],
        url: getLocalizedAbsoluteUrl(path, lang),
        provider: { '@type': 'Organization', '@id': `${SITE_URL}#organization`, name: isArabic ? 'نُطق' : 'Notaq', url: SITE_URL },
      }] : []),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? page.parentLabel.ar : page.parentLabel.en, path: page.parentPath },
          { name: title, path },
        ],
        lang,
      ),
    ],
  };
};

const createContactBriefSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? contactBriefContent.title.ar : contactBriefContent.title.en;
  const description = isArabic ? contactBriefContent.summary.ar : contactBriefContent.summary.en;

  return {
    title,
    description,
    path: '/contact/brief',
    lang,
    structuredData: [
      createWebPageSchema('/contact/brief', lang, title, description, 'ContactPage'),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'تواصل معنا' : 'Contact', path: '/contact' },
          { name: title, path: '/contact/brief' },
        ],
        lang,
      ),
    ],
  };
};

const findBlogCategoryByPath = (path: string) => {
  const slug = stripLanguagePrefix(normalizePath(stripSearchAndHash(path))).replace('/blog/category/', '');
  return blogCategoryPages.find((category) => category.slug === slug);
};

const createBlogCategorySeo = (category: BlogCategoryPageContent, lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? `${category.label.ar} | مدونة نُطق` : `${category.label.en} | Notaq Blog`;
  const rawDescription = isArabic ? category.description.ar : category.description.en;
  const description =
    rawDescription.length >= 50
      ? rawDescription
      : isArabic
        ? `${rawDescription} مع مقالات تساعد صاحب الشركة على فهم القرار الرقمي المناسب قبل التنفيذ.`
        : `${rawDescription} with practical articles for business owners choosing the right digital direction.`;
  const path = `/blog/category/${category.slug}`;

  return {
    title,
    description,
    path,
    lang,
    keywords: category.categoryMatchers,
    structuredData: [
      createWebPageSchema(path, lang, title, description, 'CollectionPage'),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'المدونة' : 'Blog', path: '/blog' },
          { name: isArabic ? category.label.ar : category.label.en, path },
        ],
        lang,
      ),
    ],
  };
};

const createNotFoundSeo = (lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';

  return {
    title: isArabic ? '404 | الصفحة غير موجودة' : '404 | Page not found',
    description: isArabic
      ? 'الصفحة التي تحاول الوصول إليها غير متاحة حاليًا. يمكنك العودة إلى الرئيسية أو تصفح الأعمال والمدونة.'
      : 'The page you are trying to reach is not available. You can return home or browse the work and blog pages.',
    path: '/404',
    lang,
    noindex: true,
    structuredData: createWebPageSchema(
      '/404',
      lang,
      isArabic ? 'الصفحة غير موجودة' : 'Page not found',
      isArabic ? 'هذه الصفحة غير متاحة حاليًا.' : 'This page is currently unavailable.',
      'WebPage',
    ),
  };
};

export const getBlogPostPageSeo = (post: BlogPost, lang: Language): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? post.titleAr : post.titleEn;
  const description = isArabic ? post.excerptAr : post.excerptEn;
  const section = isArabic ? post.categoryAr : post.categoryEn;
  const keywords = isArabic ? post.tagsAr : post.tagsEn;
  const path = `/blog/${post.slug}`;

  const wordCount = (
    isArabic
      ? post.bodySections.flatMap((sectionItem) => sectionItem.paragraphsAr)
      : post.bodySections.flatMap((sectionItem) => sectionItem.paragraphsEn)
  )
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const articleSchema: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    name: title,
    description,
    url: getLocalizedAbsoluteUrl(path, lang),
    image: [toAbsoluteUrl(post.coverImage)],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: lang,
    articleSection: section,
    keywords,
    wordCount,
    author: {
      '@type': 'Organization',
      name: isArabic ? post.authorAr : post.authorEn,
    },
    publisher: {
      '@id': `${SITE_URL}#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': getLocalizedAbsoluteUrl(path, lang),
    },
  };

  return {
    title,
    description,
    path,
    lang,
    image: post.coverImage,
    imageAlt: title,
    type: 'article',
    author: isArabic ? post.authorAr : post.authorEn,
    publishedTime: post.publishedAt,
    modifiedTime: post.publishedAt,
    section,
    tags: keywords,
    keywords,
    structuredData: [
      articleSchema,
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'المدونة' : 'Blog', path: '/blog' },
          { name: title, path },
        ],
        lang,
      ),
    ],
  };
};

export const getProjectPageSeo = (
  project: PortfolioProject,
  lang: Language,
): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? project.title : project.englishTitle ?? project.title;
  const category = isArabic ? project.category : project.englishCategory ?? project.category;
  const englishDescription = project.englishSummary ?? project.englishExcerpt;
  const description = isArabic
    ? project.summary || project.excerpt
    : englishDescription ??
      `${title} is a ${project.englishCategory ?? 'digital'} project by Notaq, designed with a clear visual hierarchy and a focused user journey.`;
  const path = `/projects/${project.slug}`;
  const keywords = [category, ...(project.focus ?? []), ...(project.techStack ?? [])];

  const projectSchema: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: title,
    headline: title,
    description,
    url: getLocalizedAbsoluteUrl(path, lang),
    image: [toAbsoluteUrl(project.coverImage)],
    inLanguage: lang,
    genre: category,
    keywords,
    creator: {
      '@id': `${SITE_URL}#organization`,
    },
    author: {
      '@id': `${SITE_URL}#organization`,
    },
    about: [
      {
        '@type': 'Thing',
        name: category,
      },
      ...project.focus.map((item) => ({
        '@type': 'Thing',
        name: item,
      })),
    ],
  };

  return {
    title: isArabic ? `${title} | دراسة حالة مشروع` : `${title} Case Study`,
    description,
    path,
    lang,
    image: project.coverImage,
    imageAlt: title,
    keywords,
    structuredData: [
      projectSchema,
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: isArabic ? 'الأعمال' : 'Projects', path: '/projects' },
          { name: title, path },
        ],
        lang,
      ),
    ],
  };
};

const createStaticBusinessPageSeo = (
  path: string,
  lang: Language,
  titleAr: string,
  titleEn: string,
  descriptionAr: string,
  descriptionEn: string,
  keywordsAr: string[],
  keywordsEn: string[],
  pageType = 'WebPage',
): PageSeoInput => {
  const isArabic = lang === 'ar';
  const title = isArabic ? titleAr : titleEn;
  const description = isArabic ? descriptionAr : descriptionEn;

  return {
    title,
    description,
    path,
    lang,
    keywords: isArabic ? keywordsAr : keywordsEn,
    structuredData: [
      createWebPageSchema(path, lang, title, description, pageType),
      buildBreadcrumbSchema(
        [
          { name: isArabic ? 'الرئيسية' : 'Home', path: '/' },
          { name: title, path },
        ],
        lang,
      ),
    ],
  };
};

const createCompanySeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/about/company',
    lang,
    'شركة نُطق | وكالة رقمية في مصر والخليج',
    'Notaq Company | Digital agency for Egypt and the Gulf',
    'تعرف على شركة نُطق كوكالة رقمية تساعد شركتك على بناء موقع أو تجربة رقمية أو صفحة خدمة واضحة وسريعة ومهيأة للظهور.',
    'Learn about Notaq as a digital agency helping your company build clear, fast, SEO-ready websites, service pages, and digital experiences.',
    ['شركة نطق', 'وكالة رقمية', 'تصميم مواقع شركات', 'مصر', 'الخليج'],
    ['Notaq company', 'digital agency Egypt', 'Gulf web agency', 'company websites'],
    'AboutPage',
  );

const createPricingSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/pricing',
    lang,
    'تسعير نُطق | خطط مواقع وخدمات رقمية',
    'Notaq Pricing | Website and digital service plans',
    'راجع مسارات تسعير نُطق لاختيار الخطة الأنسب لشركتك عند بناء موقع شركة أو صفحة خدمة أو متجر إلكتروني أو تجربة رقمية.',
    'Review Notaq pricing paths to choose the right plan for your company website, service page, e-commerce store, or digital experience.',
    ['تسعير تصميم مواقع', 'خطط مواقع شركات', 'أسعار متجر إلكتروني', 'نطق'],
    ['website pricing Egypt', 'company website plans', 'e-commerce pricing', 'Notaq pricing'],
  );

const createFaqSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/faq',
    lang,
    'أسئلة نُطق | إجابات قبل قرار التواصل',
    'Notaq FAQ | Answers before the decision to contact',
    'إجابات واضحة على أسئلة صاحب الشركة قبل بدء تنفيذ موقع أو خدمة رقمية، من النطاق والتكلفة إلى المحتوى والمدة والدعم.',
    'Clear answers for business owners before starting a website or digital service, covering scope, cost, content, timelines, and support.',
    ['أسئلة تصميم مواقع', 'أسئلة قبل تنفيذ موقع', 'خدمات نطق', 'SEO'],
    ['website FAQ', 'web design questions', 'digital agency FAQ', 'SEO-ready websites'],
    'FAQPage',
  );

const createTeamSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/team',
    lang,
    'فريق نُطق | تصميم وتطوير وتجربة رقمية',
    'Notaq Team | Design, development, and digital experience',
    'تعرف على فريق نُطق الذي يساعد شركتك على تحويل المحتوى والخدمة إلى موقع واضح وتجربة رقمية أسرع وأسهل في التواصل.',
    'Meet the Notaq team helping your company turn services and content into clear websites and faster digital experiences that support contact decisions.',
    ['فريق تصميم مواقع', 'فريق تطوير مواقع', 'وكالة رقمية مصر', 'نطق'],
    ['web design team', 'website development team', 'digital agency Cairo', 'Notaq team'],
  );

const createProcessSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/process',
    lang,
    'طريقة عمل نُطق | من احتياج الشركة إلى إطلاق واضح',
    'Notaq Process | From company need to clear launch',
    'اكتشف طريقة عمل نُطق من فهم احتياج شركتك إلى التخطيط والتصميم والتنفيذ والمراجعة حتى تظهر التجربة الرقمية بوضوح.',
    'Explore Notaq process from understanding your company need to planning, design, development, review, and clear digital launch.',
    ['طريقة عمل تصميم موقع', 'مراحل تنفيذ موقع', 'تخطيط موقع شركة', 'نطق'],
    ['website process', 'web design workflow', 'company website launch', 'Notaq process'],
  );

const createCareersSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/careers',
    lang,
    'الانضمام إلى نُطق | فرص عمل في التصميم والتطوير',
    'Notaq Careers | Design and development opportunities',
    'اكتشف فرص الانضمام إلى نُطق لفريق يهتم بتصميم وتطوير مواقع وتجارب رقمية واضحة تخدم شركات في مصر والخليج.',
    'Explore opportunities to join Notaq, a team focused on designing and developing clear digital experiences for companies in Egypt and the Gulf.',
    ['وظائف تصميم مواقع', 'وظائف تطوير مواقع', 'فرص عمل وكالة رقمية', 'نطق'],
    ['web design careers', 'frontend careers Egypt', 'digital agency careers', 'Notaq careers'],
  );

const createSubServicesSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/sub-services',
    lang,
    'مسارات خدمات نُطق | اختر الأنسب لشركتك',
    'Notaq Service Paths | Choose the right track for your company',
    'استعرض مسارات خدمات نُطق بطريقة مختصرة تساعد صاحب الشركة على اختيار الخدمة الأنسب لموقعه أو متجره أو تجربته الرقمية.',
    'Browse Notaq service paths in a focused way that helps business owners choose the right service for a website, store, or digital experience.',
    ['خدمات نطق', 'مسارات خدمات', 'تصميم مواقع شركات', 'متاجر إلكترونية'],
    ['Notaq services', 'service paths', 'company website services', 'e-commerce services'],
    'CollectionPage',
  );

const createSubPagesPortalSeo = (lang: Language): PageSeoInput =>
  createStaticBusinessPageSeo(
    '/sub-pages-portal',
    lang,
    'دليل موقع نُطق | الخدمات والمشاريع والمقالات',
    'Notaq Site Directory | Services, Projects and Articles',
    'تصفّح خدمات البرمجة وتصميم المواقع ونماذج الأعمال والمقالات وآراء العملاء أو انتقل مباشرة إلى نموذج إرسال تفاصيل مشروعك.',
    'Browse software and design services, live projects, guides and client feedback or go directly to the project brief.',
    ['بوابة صفحات نطق', 'صفحات فرعية', 'خدمات ومشاريع ومدونة نطق'],
    ['Notaq sub pages', 'service portal', 'project and blog portal'],
    'CollectionPage',
  );

const staticSeoFactories = {
  '/': createHomeSeo,
  '/about': createAboutSeo,
  '/about/company': createCompanySeo,
  '/services': createServicesSeo,
  '/projects': createProjectsSeo,
  '/blog': createBlogSeo,
  '/testimonials': createTestimonialsSeo,
  '/contact': createContactSeo,
  '/pricing': createPricingSeo,
  '/faq': createFaqSeo,
  '/team': createTeamSeo,
  '/process': createProcessSeo,
  '/careers': createCareersSeo,
  '/sub-services': createSubServicesSeo,
  '/sub-pages-portal': createSubPagesPortalSeo,
  '/case-studies': createCaseStudiesSeo,
  '/stats': createStatsSeo,
  '/gallery': createGallerySeo,
} satisfies Record<string, (lang: Language) => PageSeoInput>;

export const getPageSeoByPath = (path: string, lang?: Language): PageSeoInput => {
  const resolvedLang = lang ?? getPathLanguage(path);
  const normalizedPath = stripLanguagePrefix(normalizePath(stripSearchAndHash(path)));

  if (normalizedPath.startsWith('/blog/category/')) {
    const category = findBlogCategoryByPath(normalizedPath);

    if (category) {
      return createBlogCategorySeo(category, resolvedLang);
    }
  }

  if (normalizedPath === '/contact/brief') {
    return createContactBriefSeo(resolvedLang);
  }

  const detailPage = findDetailPageByPath(normalizedPath);

  if (detailPage) {
    return createDetailSeo(detailPage, resolvedLang);
  }

  if (normalizedPath.startsWith('/blog/')) {
    const slug = normalizedPath.replace('/blog/', '');
    const post = getBlogPostBySlug(slug);

    if (post) {
      return getBlogPostPageSeo(post, resolvedLang);
    }
  }

  if (normalizedPath.startsWith('/projects/')) {
    const slug = normalizedPath.replace('/projects/', '');
    const project = findProjectBySlug(slug);

    if (project) {
      return getProjectPageSeo(project, resolvedLang);
    }
  }

  const factory = staticSeoFactories[normalizedPath as keyof typeof staticSeoFactories];

  if (factory) {
    return factory(resolvedLang);
  }

  return createNotFoundSeo(resolvedLang);
};

const localizedPrerenderRoute = (
  path: string,
  lang: Language,
  priority: number,
  changeFrequency: PrerenderRoute['changeFrequency'],
  lastModified?: string,
): PrerenderRoute => ({
  path: getLocalizedPath(path, lang),
  lang,
  priority,
  changeFrequency,
  lastModified,
});

const basePrerenderRoutes: Array<
  Omit<PrerenderRoute, 'lang' | 'path'> & { path: string }
> = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/projects', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/case-studies', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/gallery', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/stats', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/testimonials', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/about/company', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/team', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/process', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/careers', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/sub-services', priority: 0.75, changeFrequency: 'monthly' },
  { path: '/sub-pages-portal', priority: 0.7, changeFrequency: 'monthly' },
  ...allDetailRoutes.map((path) => ({
    path,
    priority: path === '/contact/brief' ? 0.9 : 0.65,
    changeFrequency: 'monthly' as const,
  })),
  ...publishedProjects.map((project) => ({
    path: `/projects/${project.slug}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  })),
  ...blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
    lastModified: post.publishedAt,
  })),
];

export const prerenderRoutes: PrerenderRoute[] = basePrerenderRoutes.flatMap((route) => [
  localizedPrerenderRoute(
    route.path,
    'ar',
    route.priority,
    route.changeFrequency,
    route.lastModified,
  ),
  localizedPrerenderRoute(
    route.path,
    'en',
    route.priority,
    route.changeFrequency,
    route.lastModified,
  ),
]);
