import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpLeft,
  HelpCircle,
  Layers3,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

import HeroMediaBackdrop from './HeroMediaBackdrop';
import NewImageStories from './NewImageStories';
import { serviceLibrary } from '../data/serviceLibrary';
import { enrichmentMediaById } from '../data/enrichmentMedia';
import { getPageEnrichment } from '../data/pageEnrichment';
import { useLanguage } from '../hooks/useLanguage';
import { clientFacingText, localizedText } from '../lib/repairText';

interface DetailSection {
  title: { ar: string; en: string };
  body: { ar: string; en: string };
  icon?: typeof Layers3;
  image?: string;
}

interface DetailMetric {
  value: string;
  label: { ar: string; en: string };
  icon?: typeof TrendingUp;
  trend?: string;
}

interface EnhancedDetailPageContent {
  slug: string;
  parentPath: string;
  parentLabel: { ar: string; en: string };
  eyebrow: { ar: string; en: string };
  title: { ar: string; en: string };
  summary: { ar: string; en: string };
  audience: { ar: string; en: string };
  promise: { ar: string; en: string };
  sections: DetailSection[];
  deliverables: { ar: string; en: string }[];
  useCases: { ar: string; en: string }[];
  metrics: DetailMetric[];
  faq: Array<{
    question: { ar: string; en: string };
    answer: { ar: string; en: string };
  }>;
  features?: Array<{
    title: { ar: string; en: string };
    description: { ar: string; en: string };
    icon: typeof Layers3;
  }>;
  comparison?: Array<{
    aspect: { ar: string; en: string };
    before: { ar: string; en: string };
    after: { ar: string; en: string };
  }>;
  timeline?: Array<{
    phase: string;
    title: { ar: string; en: string };
    body: { ar: string; en: string };
  }>;
  toolsDeliverables?: Array<{
    name: { ar: string; en: string };
    description: { ar: string; en: string };
    impact: { ar: string; en: string };
  }>;
  checklist?: Array<{
    item: { ar: string; en: string };
    details: { ar: string; en: string };
  }>;
  scenarios?: Array<{
    title: { ar: string; en: string };
    body: { ar: string; en: string };
  }>;
  decisionMatrix?: Array<{
    label: { ar: string; en: string };
    value: { ar: string; en: string };
    note: { ar: string; en: string };
  }>;
  cta: { ar: string; en: string };
  accent: string;
}

interface DetailPageEnhancedProps {
  page?: EnhancedDetailPageContent;
  isLoading?: boolean;
}

const DetailPageEnhanced: React.FC<DetailPageEnhancedProps> = ({ page, isLoading }) => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<number>(0);

  const text = (value: { ar: string; en: string }) => clientFacingText(localizedText(value, lang), lang);
  const enrichment = page ? getPageEnrichment(`${page.parentPath}/${page.slug}`) : undefined;
  const heroFallbackMedia = enrichment
    ? enrichmentMediaById[enrichment.heroMediaId]
    : enrichmentMediaById['services-hero-product'];
  const heroMedia = heroFallbackMedia;
  const heroComposition = enrichment?.heroComposition ?? 'text-right';
  const heroGridClass =
    heroComposition === 'centered'
      ? 'relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center'
      : heroComposition === 'metrics-bottom'
        ? 'relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-7'
        : heroComposition === 'split-media'
          ? 'relative z-10 mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[minmax(20rem,0.55fr)_minmax(0,1fr)] lg:items-end'
          : 'relative z-10 mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[1fr_0.75fr] lg:items-end';
  const usePageCopy = page?.slug === 'custom-systems' || page?.slug === 'consultation';
  const heroTitle = !usePageCopy && enrichment?.layoutVariant ? enrichment.title : page?.title;
  const heroLead = !usePageCopy && enrichment?.layoutVariant ? enrichment.lead : page?.summary;

  if (isLoading || !page) {
    return (
      <section className="section-shell py-24">
        <div className="surface-card mx-auto max-w-3xl rounded-[2rem] p-8 text-center animate-pulse">
          <div className="h-8 w-32 mx-auto bg-slate-700 rounded-lg mb-4" />
          <div className="h-12 w-full bg-slate-700 rounded-lg mb-6" />
          <div className="h-64 w-full bg-slate-700 rounded-lg" />
        </div>
      </section>
    );
  }

  const family = serviceLibrary.find((item) => item.slug === page.slug)?.familyId;
  const sideMenu = family === 'systems' || family === 'operations' || family === 'ai';
  const compareCards = family === 'sales' || family === 'marketing';

  return (
    <motion.section
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="service-detail-content relative overflow-hidden pb-20 pt-0 md:pb-28 md:pt-0"
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden">
        <div className="mobile-ornament absolute right-[-10%] top-10 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[140px] animate-pulse" />
        <div className="mobile-ornament absolute bottom-[18%] left-[-12%] h-[30rem] w-[30rem] rounded-full bg-amber-400/8 blur-[150px] animate-pulse" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* Hero Section */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative left-1/2 right-1/2 -mx-[50vw] -mt-[56px] flex min-h-[30rem] w-screen items-end overflow-hidden px-3.5 pb-6 pt-44 sm:min-h-[34rem] sm:px-6 sm:pb-7 sm:pt-32 md:min-h-[42rem] md:px-10 md:pb-10 md:pt-40 lg:-mt-[74px] lg:min-h-[46rem] lg:px-14"
        >
          <HeroMediaBackdrop fallbackMedia={heroFallbackMedia} isArabic={isArabic} media={heroMedia} />
          <div className={heroGridClass}>
            <div className={heroComposition === 'centered' ? 'text-center' : heroComposition === 'text-left' ? 'text-left' : isArabic ? 'text-right' : 'text-left'}>
              <Link className="section-kicker inline-flex border-cyan-300/35 bg-[#06151c]/62 text-cyan-50 shadow-[0_18px_55px_-36px_rgba(45,212,191,0.8)] backdrop-blur-2xl hover:text-cyan-300 transition-colors" to={localizePath(page.parentPath)}>
                {text(page.parentLabel)}
              </Link>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-cyan-200/90 drop-shadow-[0_10px_24px_rgba(0,0,0,0.72)]">
                {text(page.eyebrow)}
              </p>
              <motion.h1
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`${heroComposition === 'centered' ? 'mx-auto max-w-[15ch]' : heroComposition === 'split-media' ? 'max-w-[15ch]' : 'max-w-[15ch]'} mt-2 font-display text-[1.5rem] font-black leading-[1.15] text-white drop-shadow-[0_18px_36px_rgba(0,0,0,0.62)] sm:text-[2.6rem] md:mt-4 md:text-6xl lg:text-[4.85rem] lg:leading-[1.06]`}
              >
                {heroTitle ? text(heroTitle) : text(page.title)}
              </motion.h1>
              <motion.p
                initial={false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className={`${heroComposition === 'centered' ? 'mx-auto' : ''} mt-2.5 max-w-3xl text-[0.82rem] font-medium leading-6 text-slate-100/95 drop-shadow-[0_10px_24px_rgba(0,0,0,0.72)] sm:text-base sm:leading-7 md:mt-5 md:text-xl md:leading-9`}
              >
                {heroLead ? text(heroLead) : text(page.summary)}
              </motion.p>
            </div>

            {/* Quick Info Card */}
            <motion.div
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-[1.35rem] border border-white/12 bg-[#061016]/58 p-4 shadow-[0_20px_60px_-38px_rgba(0,0,0,0.95)] backdrop-blur-2xl md:rounded-[1.6rem] md:p-5"
            >
              <div className="mb-5 inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-200">
                <Layers3 className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                {isArabic ? 'لمن هذا؟' : 'Best for'}
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{text(page.audience)}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                {isArabic ? 'الوعد' : 'Promise'}
              </p>
              <p className="mt-2 text-sm leading-7 text-white">{text(page.promise)}</p>

              {/* Metrics */}
              <div className="mobile-2-cols mt-3 grid grid-cols-2 gap-2 md:mt-5">
                {page.metrics.slice(0, 2).map((metric, idx) => (
                  <motion.div
                    key={`${metric.value}-${metric.label.en}`}
                    initial={{ x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="rounded-[1rem] border border-white/8 bg-white/[0.035] p-3 hover:bg-white/[0.055] transition-colors"
                  >
                    <p className="font-display text-2xl font-black text-cyan-300">{metric.value}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">{text(metric.label)}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {page.slug === 'catalog-websites' && (
          <section className="my-5 grid items-center overflow-hidden rounded-3xl border border-teal-500/20 bg-teal-500/5 md:grid-cols-2">
            <img src="/images/industrial-catalog.webp" width={1200} height={800} loading="lazy" decoding="async"
              alt={isArabic ? 'مثال توضيحي لكتالوج قطع صناعية على جهاز لوحي' : 'Illustration of an industrial parts catalog on a tablet'}
              className="h-full w-full object-cover" />
            <div className="p-5 sm:p-8">
              <p className="text-sm font-bold text-teal-700 dark:text-teal-300">{isArabic ? 'مثال تطبيقي لموقع مصنع' : 'Factory website example'}</p>
              <h2 className="my-3 font-display text-2xl font-bold text-foreground">{isArabic ? 'من رقم القطعة إلى طلب عرض سعر' : 'From part number to quote request'}</h2>
              <p className="text-base leading-8 text-foreground">{isArabic
                ? 'تخيّل مسؤول مشتريات بيجهّز طلب لمشروع في التجمع الخامس. يكتب رقم القطعة، يراجع المقاس والخامة، ويضيف الكمية ومكان التسليم. فريق المبيعات يستلم تفاصيل الطلب في رسالة واحدة بدل ما يراجع صور ومحادثات متفرقة.'
                : 'Imagine a buyer sourcing parts for a project in New Cairo. They search by part number, check dimensions and material, then add quantities and a delivery location. Sales receives one complete enquiry instead of a string of photos and messages.'}</p>
              <Link to={localizePath('/contact/brief')} className="btn-primary mt-4 inline-flex min-h-11 items-center">{isArabic ? 'ناقش كتالوج شركتك' : 'Plan your catalog'}</Link>
            </div>
          </section>
        )}
        <NewImageStories />

        {/* Detailed Sections with Tabs */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={`mt-8 md:mt-12 ${sideMenu ? 'grid items-start gap-4 lg:grid-cols-[minmax(12rem,1fr)_3fr] lg:gap-8' : ''}`}
        >
          <div className={sideMenu ? '' : 'mb-5'}>
            <div className={`flex flex-wrap gap-2 border-b border-white/10 pb-4 ${sideMenu ? 'lg:flex-col lg:border-e lg:border-b-0 lg:pe-4' : ''}`}>
              {page.sections.map((section, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(idx)}
                  aria-pressed={activeTab === idx}
                  className={`min-h-11 text-start px-4 py-2 rounded-lg font-medium transition-all ${
                    activeTab === idx
                      ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/30'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  {text(section.title)}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className={`grid gap-8 ${page.sections[activeTab].image ? 'md:grid-cols-2' : ''}`}
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-white mb-4">
                  {text(page.sections[activeTab].title)}
                </h2>
                <p className="text-slate-300 leading-7 mb-6">{text(page.sections[activeTab].body)}</p>

                {/* Feature Points */}
                {page.features && page.features.length > 0 && (
                  <div className={`grid gap-3 ${page.sections[activeTab].image ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                    {page.features.filter((feature) => text(feature.description) !== text(page.sections[activeTab].body)).map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex gap-3 p-3 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-colors"
                      >
                        <feature.icon className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-medium text-white text-sm">{text(feature.title)}</p>
                          <p className="text-xs text-slate-400 mt-1">{text(feature.description)}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right side visual */}
              {page.sections[activeTab].image && (
                <motion.div
                  initial={false}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-xl overflow-hidden border border-white/10 aspect-[4/3] bg-gradient-to-br from-slate-800 to-slate-900"
                >
                  <img
                    src={page.sections[activeTab].image}
                    loading="lazy"
                    alt={text(page.sections[activeTab].title)}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Comparison Section */}
        {page.comparison && page.comparison.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 md:mt-14"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              {isArabic ? `مقارنة: ${text(page.title)}` : `A closer look at ${text(page.title)}`}
            </h2>
            <div className={`grid gap-4 ${compareCards ? 'md:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]' : ''}`}>
              {page.comparison.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`surface-card grid gap-3 rounded-xl p-4 md:gap-4 md:p-5 ${compareCards ? 'content-start' : 'md:grid-cols-[minmax(7rem,0.4fr)_1fr_1fr] md:items-center'}`}
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500 mb-2">
                      {text(item.aspect)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="w-full min-w-0 rounded-lg bg-slate-500/10 px-3 py-2 text-sm leading-7 text-slate-300">
                      <strong>{isArabic ? 'قبل' : 'Before'} · </strong>
                      {text(item.before)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="w-full min-w-0 rounded-lg bg-teal-500/10 px-3 py-2 text-sm leading-7 text-slate-300">
                      <Zap aria-hidden="true" className="me-1 inline h-4 w-4 text-teal-600" />
                      <strong>{isArabic ? 'بعد' : 'After'} · </strong>
                      {text(item.after)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {page.timeline && page.timeline.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-16 md:mt-24"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              {isArabic ? 'مراحل التنفيذ التفصيلية' : 'Detailed execution stages'}
            </h2>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {page.timeline.map((item) => (
                <div key={item.phase} className="grid content-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="font-display text-3xl font-black text-cyan-300">{item.phase}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{text(item.title)}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-400">{text(item.body)}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {page.decisionMatrix && page.decisionMatrix.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.58 }}
            className="mt-16 md:mt-24"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              {isArabic ? 'مصفوفة القرار' : 'Decision matrix'}
            </h2>
            <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
              {page.decisionMatrix.map((item) => (
                <div key={item.label.en} className="rounded-xl border border-white/10 bg-white/[0.035] p-3 md:p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-cyan-300 md:text-xs">{text(item.label)}</p>
                  <h3 className="mt-2 font-display text-sm font-bold leading-snug text-white md:mt-3 md:text-xl">{text(item.value)}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400 md:mt-3 md:text-sm md:leading-7">{text(item.note)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {page.scenarios && page.scenarios.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 md:mt-24"
          >
            <h2 className="font-display text-2xl font-bold text-white mb-5 md:text-3xl md:mb-8">
              {isArabic ? 'سيناريوهات واقعية' : 'Real scenarios'}
            </h2>
            <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:grid-cols-2 md:gap-4">
              {page.scenarios.map((item) => (
                <div key={item.title.en} className="rounded-xl border border-cyan-500/15 bg-cyan-500/5 p-3 md:p-5">
                  <h3 className="font-display text-sm font-bold leading-snug text-white md:text-xl">{text(item.title)}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400 md:mt-3 md:text-sm md:leading-7">{text(item.body)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {page.toolsDeliverables && page.toolsDeliverables.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="mt-12 md:mt-24"
          >
            <h2 className="font-display text-2xl font-bold text-white mb-5 md:text-3xl md:mb-8">
              {isArabic ? 'مخرجات وأدوات العمل' : 'Tools and deliverables'}
            </h2>
            <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
              {page.toolsDeliverables.map((item) => (
                <div key={item.name.en} className="rounded-xl border border-white/10 bg-white/[0.035] p-3 md:p-5">
                  <h3 className="font-display text-sm font-bold leading-snug text-white md:text-xl">{text(item.name)}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400 md:mt-3 md:text-sm md:leading-7">{text(item.description)}</p>
                  <p className="mt-2.5 border-t border-white/10 pt-2 text-[11px] font-semibold text-emerald-300 md:mt-4 md:pt-3 md:text-xs">{text(item.impact)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {page.checklist && page.checklist.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64 }}
            className="mt-16 md:mt-24"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              {isArabic ? 'قائمة فحص قبل الإطلاق' : 'Pre-launch checklist'}
            </h2>
            <div className="grid gap-3">
              {page.checklist.map((item) => (
                <div key={item.item.en} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-display text-lg font-bold text-white">{text(item.item)}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{text(item.details)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* FAQs */}
        {page.faq && page.faq.length > 0 && (
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 md:mt-24"
          >
            <h2 className="font-display text-3xl font-bold text-white mb-8">
              {isArabic ? 'أسئلة متكررة' : 'Common Questions'}
            </h2>
            <div className="space-y-3">
              {page.faq.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="border border-white/10 rounded-lg overflow-hidden hover:border-cyan-500/30 transition-colors"
                >
                  <div className="w-full p-4 flex items-center justify-between">
                    <p className="font-medium text-white flex-1 text-start">{text(item.question)}</p>
                    <div>
                      <HelpCircle className="h-5 w-5 text-cyan-400" />
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0.92, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-white/10 bg-white/[0.02] p-4"
                  >
                    <p className="text-slate-300 leading-7">{text(item.answer)}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 md:mt-24"
        >
          <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8 md:p-12 text-center">
            <div className="relative z-10">
              <h2 className="font-display text-3xl font-bold text-white mb-4">
                {isArabic ? 'جاهز للبداية؟' : 'Ready to start?'}
              </h2>
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">{text(page.cta)}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(localizePath('/contact'))}
                className="btn-primary inline-flex items-center gap-2"
              >
                {isArabic ? 'تواصل معنا' : 'Contact us'}
                <ArrowUpLeft className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default DetailPageEnhanced;
export type { EnhancedDetailPageContent };
