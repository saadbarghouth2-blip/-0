import NewImageStories from '../components/NewImageStories';
import { motion } from 'framer-motion';
import { ArrowUpLeft, CheckCircle2, ClipboardList, MessageSquareText, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { getPageSeoByPath } from '../lib/pageSeo';
import { clientFacingText } from '../lib/repairText';

const scopeCards = [
  {
    icon: ClipboardList,
    titleAr: 'نطاق واضح قبل البداية',
    titleEn: 'Clear scope before kickoff',
    bodyAr: 'نرتب نوع الموقع، الصفحات، المحتوى، التكاملات، ومستوى الحركة حتى يعرف العميل ما الذي سيتم تنفيذه بالضبط.',
    bodyEn: 'We define the site type, pages, content, integrations, and interaction level so the client knows exactly what will be delivered.',
  },
  {
    icon: Route,
    titleAr: 'مسار تنفيذ مفهوم',
    titleEn: 'A delivery path you can follow',
    bodyAr: 'نوضح مراحل العمل، نقاط المراجعة، وطريقة التسليم حتى تكون الرحلة منظمة من أول محادثة حتى الإطلاق.',
    bodyEn: 'We clarify the work stages, review points, and handoff flow so the project feels organized from first conversation to launch.',
  },
  {
    icon: MessageSquareText,
    titleAr: 'قرار أسهل للشركة',
    titleEn: 'A clearer decision for your company',
    bodyAr: 'بدل المقارنة على أرقام عامة، يحصل العميل على تصور عملي لما يناسب نشاطه وزواره وأهدافه.',
    bodyEn: 'Instead of comparing generic numbers, the client receives a practical view of what fits the business, visitors, and goals.',
  },
];

const included = [
  { ar: 'مراجعة احتياج الشركة ونوع التجربة المطلوبة', en: 'Reviewing the company need and required experience type' },
  { ar: 'تحديد الصفحات والمحتوى والمخرجات الرئيسية', en: 'Defining key pages, content, and deliverables' },
  { ar: 'اقتراح مسار تنفيذ مناسب حسب الأولويات', en: 'Suggesting a delivery path based on priorities' },
  { ar: 'توضيح المتطلبات التي يجب تجهيزها قبل الانطلاق', en: 'Clarifying the inputs needed before kickoff' },
];

const PricingPage = () => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const text = (arabic: string, english: string) => clientFacingText(isArabic ? arabic : english, lang);

  usePageMetadata(getPageSeoByPath('/pricing', lang));

  return (
    <main className="relative overflow-hidden pt-5 pb-16 md:pt-8 md:pb-28">
      <div className="pointer-events-none absolute inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.12),transparent_42%)]" />

      <section className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-10">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} className="space-y-5 md:space-y-6">
          <span className="section-kicker inline-flex items-center gap-2">
            {text('توضيح النطاق والمسارات', 'Scope clarity')}
          </span>
          <h1 className="font-display text-[1.85rem] font-black leading-[1.18] text-white sm:text-4xl md:text-5xl lg:text-[3.4rem]">
            {text('ابدأ النقاش بصورة واضحة قبل تنفيذ موقعك', 'Start the project discussion with a clear scope')}
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 md:text-lg">
            {text(
              'كل مشروع رقمي يختلف حسب الهدف، حجم المحتوى، مستوى التفاعل، وطريقة تشغيله بعد الإطلاق. لذلك نبدأ بتحديد المتطلبات بوضوح ثم نقترح المسار الأنسب لشركتك.',
              'Every digital project differs by goal, content depth, interaction level, and how it will operate after launch. We begin by defining the requirements clearly, then suggest the right path for your company.'
            )}
          </p>
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:gap-3">
            <Link to={localizePath('/contact/brief')} className="btn-primary inline-flex w-full items-center justify-center gap-2 px-3 py-2.5 text-xs sm:w-auto sm:px-6 sm:py-3 sm:text-sm">
              <span className="truncate">{text('رتب متطلبات مشروعك', 'Organize your project requirements')}</span>
              <ArrowUpLeft className="h-4 w-4 shrink-0" />
            </Link>
            <Link to={localizePath('/services')} className="btn-secondary inline-flex w-full items-center justify-center gap-2 px-3 py-2.5 text-xs sm:w-auto sm:px-6 sm:py-3 sm:text-sm">
              <span className="truncate">{text('استكشف الخدمات', 'Explore services')}</span>
            </Link>
          </div>
        </motion.div>

        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 }} className="surface-card-strong rounded-[1.5rem] p-3.5 sm:rounded-[2rem] sm:p-5 md:p-6">
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-1">
            {scopeCards.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.titleEn} className="surface-card interactive-card rounded-2xl p-3.5 sm:rounded-3xl sm:p-5">
                  <div className="mb-3 inline-flex rounded-xl border border-teal-500/25 bg-teal-500/10 p-2 text-teal-600 dark:text-cyan-300 sm:mb-4">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h2 className="mb-1.5 font-display text-sm font-bold text-white sm:mb-2 sm:text-lg">{text(card.titleAr, card.titleEn)}</h2>
                  <p className="text-xs leading-5 text-slate-400 sm:text-sm sm:leading-7">{text(card.bodyAr, card.bodyEn)}</p>
                </article>
              );
            })}
          </div>
        </motion.div>
      </section>

      <NewImageStories />

      <section className="section-shell mt-10 md:mt-16">
        <div className="surface-card-strong rounded-[1.5rem] p-4 sm:rounded-[2rem] sm:p-6 md:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 md:mb-6">
            <div>
              <span className="section-kicker mb-2 inline-flex">{text('خطوات الإعداد المسبق', 'Kickoff checklist')}</span>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl md:text-3xl">
                {text('ما الذي نوضحه قبل بدء العمل؟', 'What do we clarify before work starts?')}
              </h2>
            </div>
          </div>
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 sm:gap-4">
            {included.map((item) => (
              <div key={item.en} className="surface-card flex items-start gap-2.5 rounded-2xl p-3 text-xs leading-5 text-slate-300 sm:gap-3 sm:p-4 sm:text-sm sm:leading-7">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-cyan-300 sm:h-5 sm:w-5" />
                <span>{text(item.ar, item.en)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default PricingPage;
