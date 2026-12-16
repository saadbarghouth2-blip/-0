import NewImageStories from '../components/NewImageStories';
import NotaqFilm from '../components/NotaqFilm';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ArrowUpLeft, ClipboardCheck, ChevronRight, Code } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { getPageSeoByPath } from '../lib/pageSeo';
import { clientFacingText } from '../lib/repairText';
import { cn } from '../lib/utils';

const processSteps = [
  {
    step: 1,
    titleAr: 'الاكتشاف والبريف واستراتيجية الفكرة',
    titleEn: 'Discovery & Product Strategy',
    durationAr: 'أسبوع واحد',
    durationEn: '1 Week',
    clientInvolvement: 90, // % client time
    descriptionAr: 'نجلس مع صاحب القرار لفهم أهداف الشركة، الزائر المستهدف، ومؤشرات النجاح وتحديد النطاق التقني للعمل.',
    descriptionEn: 'Collaborating directly with stakeholders to outline business goals, audiences, and core technical scopes.',
    deliverablesAr: ['ملف البريف المعتمد', 'خريطة الصفحات (Sitemap)', 'اتفاقية نطاق العمل التقني'],
    deliverablesEn: ['Signed Brief Document', 'Information Architecture', 'Technical Scope Document'],
    tools: ['Figma Jam', 'Notion', 'Google Meet'],
    color: 'border-cyan-400'
  },
  {
    step: 2,
    titleAr: 'تصميم وهندسة واجهات المستخدم (UX/UI)',
    titleEn: 'UX Design & Wireframing',
    durationAr: 'من أسبوعين إلى ٣ أسابيع',
    durationEn: '2-3 Weeks',
    clientInvolvement: 50,
    descriptionAr: 'نقوم بتخطيط الشاشات وبنائها لتبدو حقيقية وهادئة، ونركز على سرعة القراءة والتحويل والجماليات البصرية المعاصرة.',
    descriptionEn: 'Wireframing clean screens to present content clearly. Iterating on design systems and micro-interactions.',
    deliverablesAr: ['لوحة الأنماط والألوان الفاخرة', 'تصاميم Figma تفاعلية بالكامل', 'نموذج أولي قابل للتمرير'],
    deliverablesEn: ['Design System System', 'Interactive Figma Prototype', 'Responsive Wireframes'],
    tools: ['Figma', 'Illustrator', 'Spline 3D'],
    color: 'border-violet-400'
  },
  {
    step: 3,
    titleAr: 'التطوير البرمجي وهندسة الكود المطور',
    titleEn: 'Engineering & Frontend Coding',
    durationAr: 'من ٣ إلى ٥ أسابيع',
    durationEn: '3-5 Weeks',
    clientInvolvement: 20,
    descriptionAr: 'نحول التصاميم المعتمدة إلى كود برمجي نظيف وسريع جداً متجاوب بالكامل مع كافة الأجهزة ومحسن لمحركات البحث.',
    descriptionEn: 'Transforming designs into production-ready responsive code with deep performance optimization.',
    deliverablesAr: ['أكواد ريأكت نظيفة (React/Vite)', 'تجاوب فائق وسلس للموبايل', 'لوحات تحكم متصلة (CMS)'],
    deliverablesEn: ['React/Next.js Code repository', 'Bilingual localized pathways', 'Custom CMS panel access'],
    tools: ['VS Code', 'Git/GitHub', 'TailwindCSS'],
    color: 'border-rose-400'
  },
  {
    step: 4,
    titleAr: 'الفحص الدقيق والاختبار والتشغيل الفعلي',
    titleEn: 'QA Testing & Server Launch',
    durationAr: 'أسبوع واحد',
    durationEn: '1 Week',
    clientInvolvement: 40,
    descriptionAr: 'نقوم بفحص كفاءة الكود وسرعته عبر الأجهزة المختلفة، وربط السيرفرات وإطلاق الموقع تحت نطاق الشركة بثقة.',
    descriptionEn: 'Running end-to-end user path tests. Deploying applications to cloud environments.',
    deliverablesAr: ['إطلاق الموقع تحت الدومين', 'تقارير أداء Lighthouse 100/100', 'دليل تعديل المحتوى الذاتي'],
    deliverablesEn: ['Server deployment configuration', 'Lighthouse audit reports', 'CMS User manual documentation'],
    tools: ['Vercel', 'Netlify', 'Playwright'],
    color: 'border-amber-400'
  }
];

const ProcessPage = () => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const text = (arabic: string, english: string) => clientFacingText(isArabic ? arabic : english, lang);
  const pickList = (arabic: string[], english: string[]) => (isArabic ? arabic : english).map((item) => clientFacingText(item, lang));

  const [activeStepIndex, setActiveStepIndex] = useState(0);

  usePageMetadata(getPageSeoByPath('/process', lang));

  return (
    <div className="relative pt-5 pb-14 md:pt-8 md:pb-24">
      <div className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden">
        <div className="mobile-ornament absolute right-0 top-0 h-1/2 w-1/3 rounded-full bg-teal-500/10 blur-[180px]" />
      </div>

      <div className="section-shell">
        
        {/* Header */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center md:mb-16"
        >
          <div className="section-kicker mx-auto mb-4 inline-flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-teal-600 dark:text-cyan-300" />
            {text('خطوات العمل وسير التسليم بنطق', 'Our Process & Execution Roadmap')}
          </div>
          <h1 className="mb-4 font-display text-[1.85rem] font-black leading-[1.18] text-white sm:text-4xl md:mb-6 md:text-5xl">
            {text('سير عمل برمجي', 'Clean programming cycle')} <br />
            <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent dark:from-cyan-400 dark:via-blue-400 dark:to-teal-300">
              {text('من الفكرة البريف وحتى التشغيل', 'from brief preparation to server launch')}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-400 sm:text-base md:text-xl">
            {text(
              'عملية واضحة ومكشوفة تمنحك الأمان في التوقيت والتحقق من جودة الكود والتصاميم في كل خطوة.',
              'A transparent, milestone-driven workflow ensuring timely deliveries, validated design mockups, and clean software.'
            )}
          </p>
        </motion.div>

        <NotaqFilm id="journey" />

        {/* Step-by-Step Interactive Timeline Flowchart */}
        <div className="mb-14 grid items-start gap-6 lg:mb-20 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          
          {/* Left: Interactive Steps Selector */}
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 lg:grid-cols-1 lg:gap-3">
            {processSteps.map((item, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={cn(
                    "surface-card flex w-full items-center gap-2.5 rounded-2xl p-3 text-right transition-all sm:gap-3.5 sm:p-4 relative overflow-hidden",
                    isActive 
                      ? "salla-sector-tab active border-teal-600 bg-teal-600/10 shadow-md"
                      : "hover:border-teal-500/40"
                  )}
                >
                  {/* Step Number Circle */}
                  <span className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold sm:h-8 sm:w-8 sm:text-sm",
                    isActive ? "border-teal-600 bg-teal-600 text-white" : "border-teal-600/20 bg-teal-500/10 text-teal-700 dark:text-cyan-300"
                  )}>
                    0{item.step}
                  </span>

                  <div className="min-w-0 flex-grow">
                    <h3 className="truncate font-display text-xs font-bold text-white sm:text-sm">
                      {text(item.titleAr, item.titleEn)}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-slate-500">
                      <Calendar className="h-3 w-3 shrink-0" />
                      <span className="truncate">{text(item.durationAr, item.durationEn)}</span>
                    </p>
                  </div>

                  <ChevronRight className={cn("h-4 w-4 shrink-0 transition-transform hidden lg:block", isActive && "translate-x-1")} />
                </button>
              );
            })}
          </div>

          {/* Right: Detailed Content Showcase for Active Step */}
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={activeStepIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="surface-card-strong space-y-5 rounded-[1.5rem] p-4 sm:rounded-[2rem] sm:p-6 md:p-8"
            >
              <div>
                <span className="section-kicker mb-2 inline-flex">
                  {text(`المرحلة 0${processSteps[activeStepIndex].step}`, `Phase 0${processSteps[activeStepIndex].step}`)}
                </span>
                <h2 className="mb-2 font-display text-xl font-bold text-white sm:text-2xl">
                  {text(processSteps[activeStepIndex].titleAr, processSteps[activeStepIndex].titleEn)}
                </h2>
                <p className="font-body text-xs leading-relaxed text-slate-400 sm:text-sm sm:leading-7">
                  {text(processSteps[activeStepIndex].descriptionAr, processSteps[activeStepIndex].descriptionEn)}
                </p>
              </div>

              {/* Progress and Timeline metrics */}
              <div className="mobile-2-cols grid grid-cols-2 gap-3 border-y border-white/10 py-4 text-xs">
                <div>
                  <span className="mb-1 block text-slate-500">{text('الجدول الزمني للمرحلة:', 'Estimated Duration:')}</span>
                  <span className="flex items-center gap-1 font-bold text-white">
                    <Calendar className="h-4 w-4 text-teal-600 dark:text-cyan-400" />
                    {text(processSteps[activeStepIndex].durationAr, processSteps[activeStepIndex].durationEn)}
                  </span>
                </div>
                
                {/* Client Involvement Ring */}
                <div>
                  <span className="mb-1 block text-slate-500">{text('مشاركة وتواجد العميل:', 'Client Involvement:')}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 max-w-[120px] flex-grow overflow-hidden rounded-full bg-teal-950/15 dark:bg-white/10">
                      <div className="h-full rounded-full bg-teal-600 dark:bg-cyan-400" style={{ width: `${processSteps[activeStepIndex].clientInvolvement}%` }} />
                    </div>
                    <span className="font-bold text-white">{processSteps[activeStepIndex].clientInvolvement}%</span>
                  </div>
                </div>
              </div>

              {/* Deliverables Checklist */}
              <div>
                <span className="mb-2.5 block text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-cyan-400">
                  {text('المخرجات المتوقع استلامها:', 'Expected Deliverables:')}
                </span>
                <div className="mobile-2-cols grid grid-cols-2 gap-2">
                  {pickList(processSteps[activeStepIndex].deliverablesAr, processSteps[activeStepIndex].deliverablesEn).map((del, idx) => (
                    <div key={idx} className="flex items-center gap-2 rounded-xl border border-teal-600/15 bg-teal-500/[0.04] px-2.5 py-2 text-xs text-slate-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-cyan-400" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools We Use */}
              <div className="border-t border-white/10 pt-4">
                <span className="mb-2 block text-[10px] font-semibold uppercase tracking-widest text-slate-500">{text('الأدوات ومحيط العمل المستخدم:', 'Software & Tools Used:')}</span>
                <div className="flex flex-wrap gap-1.5">
                  {processSteps[activeStepIndex].tools.map((tool) => (
                    <span key={tool} className="rounded-full border border-teal-600/20 bg-teal-500/[0.06] px-2.5 py-1 text-[10px] font-semibold text-slate-300">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        <NewImageStories />

        {/* Action Call Section */}
        <div className="surface-card-strong rounded-[1.5rem] p-5 text-center sm:rounded-[2.2rem] sm:p-8">
          <div className="mx-auto mb-3 inline-flex rounded-2xl border border-teal-500/25 bg-teal-500/10 p-3 text-teal-600 dark:text-cyan-300">
            <Code className="h-7 w-7" />
          </div>
          <h3 className="mb-2 font-display text-lg font-bold text-white md:text-xl">
            {text('جاهز للبدء وصياغة ملف متطلبات مشروعك؟', 'Ready to plan your custom brief?')}
          </h3>
          <p className="mx-auto mb-5 max-w-lg text-xs leading-relaxed text-slate-400 md:text-sm">
            {text('استخدم معالج البريف التفاعلي لدينا لترتيب متطلباتك، لنقوم بمناقشتها فور إرسالها معنا.', 'Leverage our interactive brief builder tool to structure and clarify your platform needs.')}
          </p>

          <Link 
            to={localizePath('/contact/brief')}
            className="btn-primary inline-flex items-center gap-1.5 text-xs sm:text-sm"
          >
            {text('افتح معالج البريف التفاعلي', 'Open Brief Builder Wizard')}
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ProcessPage;
