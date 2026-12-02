import type { PortfolioProject } from '../data/portfolio';
import type { Language } from '../hooks/useLanguage';

export type ProjectFilterGroupId =
  | 'all'
  | 'business'
  | 'ecommerce'
  | 'education'
  | 'gis'
  | 'ai-systems'
  | 'culture-events';

export interface ProjectFilterGroup {
  id: ProjectFilterGroupId;
  labelAr: string;
  labelEn: string;
}

export const PROJECT_FILTER_GROUPS: ProjectFilterGroup[] = [
  { id: 'all', labelAr: 'الكل', labelEn: 'All' },
  { id: 'business', labelAr: 'أعمال ومنصات', labelEn: 'Business & Platforms' },
  { id: 'ecommerce', labelAr: 'متاجر إلكترونية', labelEn: 'E-commerce' },
  { id: 'education', labelAr: 'تعليم وتدريب', labelEn: 'Education' },
  { id: 'gis', labelAr: 'خرائط و GIS', labelEn: 'GIS & Mapping' },
  { id: 'ai-systems', labelAr: 'ذكاء اصطناعي وأنظمة', labelEn: 'AI & Systems' },
  { id: 'culture-events', labelAr: 'ثقافة ومناسبات', labelEn: 'Culture & Events' },
];

const categoryTranslationMap: Record<string, { ar: string; en: string; group: ProjectFilterGroupId }> = {
  'e-commerce': { ar: 'متاجر إلكترونية', en: 'E-commerce', group: 'ecommerce' },
  'متاجر إلكترونية': { ar: 'متاجر إلكترونية', en: 'E-commerce', group: 'ecommerce' },
  'education': { ar: 'تعليم وتدريب', en: 'Education', group: 'education' },
  'e-learning': { ar: 'تعليم إلكتروني', en: 'E-learning', group: 'education' },
  'interactive learning': { ar: 'تعليم تفاعلي', en: 'Interactive Learning', group: 'education' },
  'تعليم إلكتروني': { ar: 'تعليم إلكتروني', en: 'E-learning', group: 'education' },
  'تعليم تفاعلي': { ar: 'تعليم تفاعلي', en: 'Interactive Learning', group: 'education' },
  'gis': { ar: 'نظم معلومات جغرافية', en: 'GIS & Mapping', group: 'gis' },
  'gis assessment': { ar: 'تعليم وتقييم GIS', en: 'GIS Assessment', group: 'gis' },
  'تعليم وتقييم gis': { ar: 'تعليم وتقييم GIS', en: 'GIS Assessment', group: 'gis' },
  'ai': { ar: 'ذكاء اصطناعي', en: 'AI Solutions', group: 'ai-systems' },
  'ai experience': { ar: 'ذكاء اصطناعي', en: 'AI Experience', group: 'ai-systems' },
  'ذكاء اصطناعي': { ar: 'ذكاء اصطناعي', en: 'AI Experience', group: 'ai-systems' },
  'productivity': { ar: 'إنتاجية وأدوات', en: 'Productivity', group: 'ai-systems' },
  'management system': { ar: 'أنظمة إدارة', en: 'Management System', group: 'ai-systems' },
  'أنظمة إدارة': { ar: 'أنظمة إدارة', en: 'Management System', group: 'ai-systems' },
  'business website': { ar: 'مواقع أعمال', en: 'Business Website', group: 'business' },
  'مواقع أعمال': { ar: 'مواقع أعمال', en: 'Business Website', group: 'business' },
  'business': { ar: 'أعمال واستشارات', en: 'Business', group: 'business' },
  'technology': { ar: 'تقنية وشركات ناشئة', en: 'Technology', group: 'business' },
  'digital platform': { ar: 'منصات رقمية', en: 'Digital Platform', group: 'business' },
  'منصات رقمية': { ar: 'منصات رقمية', en: 'Digital Platform', group: 'business' },
  'cloud application': { ar: 'تطبيقات سحابية', en: 'Cloud Application', group: 'business' },
  'تطبيقات سحابية': { ar: 'تطبيقات سحابية', en: 'Cloud Application', group: 'business' },
  'conversion experience': { ar: 'صفحات تحويل', en: 'Conversion Experience', group: 'business' },
  'صفحات تحويل': { ar: 'صفحات تحويل', en: 'Conversion Experience', group: 'business' },
  'تطبيق ويب': { ar: 'تطبيق ويب', en: 'Web Application', group: 'business' },
  'web application': { ar: 'تطبيق ويب', en: 'Web Application', group: 'business' },
  'culture': { ar: 'ثقافة ومتاحف', en: 'Culture', group: 'culture-events' },
  'events': { ar: 'مناسبات وفعاليات', en: 'Events', group: 'culture-events' },
  'events & venues': { ar: 'قاعات ومناسبات', en: 'Events & Venues', group: 'culture-events' },
  'قاعات ومناسبات': { ar: 'قاعات ومناسبات', en: 'Events & Venues', group: 'culture-events' },
  'hospitality': { ar: 'ضيافة ومناسبات', en: 'Hospitality', group: 'culture-events' },
  'sports': { ar: 'رياضة وفعاليات', en: 'Sports', group: 'culture-events' },
  'sports & events': { ar: 'رياضة وفعاليات', en: 'Sports & Events', group: 'culture-events' },
  'رياضة وفعاليات': { ar: 'رياضة وفعاليات', en: 'Sports & Events', group: 'culture-events' },
};

const normalizeKey = (value?: string) => (value ?? '').trim().toLowerCase();

export const getLocalizedProjectCategory = (project: PortfolioProject, lang: Language): string => {
  const candidates = [project.category, project.englishCategory];
  for (const raw of candidates) {
    const mapped = categoryTranslationMap[normalizeKey(raw)];
    if (mapped) {
      return lang === 'ar' ? mapped.ar : mapped.en;
    }
  }
  return lang === 'ar' ? project.category : project.englishCategory ?? project.category;
};

export const getProjectFilterGroup = (project: PortfolioProject): ProjectFilterGroupId => {
  const candidates = [project.englishCategory, project.category];
  for (const raw of candidates) {
    const mapped = categoryTranslationMap[normalizeKey(raw)];
    if (mapped) {
      return mapped.group;
    }
  }
  return 'business';
};

export const formatProjectHost = (url: string): string => {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
};
