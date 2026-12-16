import NewImageStories from '../components/NewImageStories';
import NotaqFilm from '../components/NotaqFilm';
import { motion } from 'framer-motion';
import { HelpCircle, Search, ThumbsUp, ThumbsDown, MessageSquare, ArrowUpLeft } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { getPageSeoByPath } from '../lib/pageSeo';
import { clientFacingText } from '../lib/repairText';
import { cn } from '../lib/utils';

const faqList = [
  {
    category: 'general',
    categoryAr: 'أسئلة عامة',
    categoryEn: 'General',
    qAr: 'ما هي وكالة نُطق للحلول الرقمية؟',
    qEn: 'What is Notaq Digital Agency?',
    aAr: 'نُطق هي وكالة تصميم وتطوير ويب متخصصة في بناء وتطوير الهويات البصرية والمنصات التفاعلية للشركات والمؤسسات بلمسات فنية ومعايير كود ممتازة.',
    aEn: 'Notaq is a boutique web design and development studio focusing on visual brand identities and interactive platforms with high architectural standards.'
  },
  {
    category: 'technical',
    categoryAr: 'أسئلة تقنية وتطوير',
    categoryEn: 'Technical & Stack',
    qAr: 'ما هي اللغات والبيئات التقنية التي تعتمدون عليها؟',
    qEn: 'What programming stack do you utilize?',
    aAr: 'نعتمد بالكامل على مكتبة React وبيئات عمل Next.js وتخطيط TailwindCSS لسرعة التحميل، مع دمج لوحات تحكم متقدمة ونظام Node.js وسحابة AWS للبيانات.',
    aEn: 'We mainly build on React, Next.js, and TailwindCSS for high loading speeds. Databases and servers run on Node.js, MongoDB, and AWS cloud hosting.'
  },
  {
    category: 'scope',
    categoryAr: 'أسئلة النطاق والتعاقد',
    categoryEn: 'Scope & engagement',
    qAr: 'هل تقدمون ضمانات تشغيل وصيانة بعد التسليم؟',
    qEn: 'Do you offer operational support after delivery?',
    aAr: 'نعم، نوفر ٣٠ يوماً من الصيانة والتشغيل ومتابعة السيرفرات مجاناً بعد إطلاق المشروع للتأكد من عدم وجود أي ثغرات أو أعطال.',
    aEn: 'Yes, we provide 30 days of free operational maintenance and server monitoring post-launch to ensure complete platform stability.'
  },
  {
    category: 'services',
    categoryAr: 'الخدمات والتسليم',
    categoryEn: 'Services & Scope',
    qAr: 'كم من الوقت يستغرق تسليم موقع إلكتروني تعريفي متكامل؟',
    qEn: 'How long does a corporate website implementation take?',
    aAr: 'يستغرق تسليم الموقع التعريفي المتكامل من ٣ إلى ٦ أسابيع شاملة كتابة البريف، التصميم البصري الأولي، والتطوير البرمجي والاختبار.',
    aEn: 'A complete corporate website typically takes 3 to 6 weeks, covering the brief phase, visual designs, and front-end development cycles.'
  }
];

const FAQPage = () => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const text = (arabic: string, english: string) => clientFacingText(isArabic ? arabic : english, lang);

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  // Keep track of rated FAQs to prevent double rating
  const [helpfulRatings, setHelpfulRatings] = useState<Record<number, 'yes' | 'no'>>({});

  usePageMetadata(getPageSeoByPath('/faq', lang));

  const categories = useMemo(() => {
    return ['all', 'general', 'technical', 'scope', 'services'];
  }, []);

  const categoriesAr: Record<string, string> = {
    'all': 'الكل',
    'general': 'أسئلة عامة',
    'technical': 'الجانب التقني',
    'scope': 'النطاق والتعاقد',
    'services': 'الخدمات والتسليم'
  };

  // Filter FAQ items
  const filteredFaqs = useMemo(() => {
    return faqList.filter((item) => {
      const q = isArabic ? item.qAr : item.qEn;
      const a = isArabic ? item.aAr : item.aEn;
      
      const matchesSearch = 
        q.toLowerCase().includes(searchQuery.toLowerCase()) || 
        a.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = 
        selectedCategory === 'all' || 
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory, isArabic]);

  const handleHelpfulClick = (idx: number, type: 'yes' | 'no') => {
    setHelpfulRatings(prev => ({ ...prev, [idx]: type }));
  };

  return (
    <div className="relative pt-5 pb-14 md:pt-8 md:pb-24">
      <div className="pointer-events-none absolute inset-0 z-[-1] overflow-hidden">
        <div className="mobile-ornament absolute right-0 top-0 h-1/2 w-1/3 rounded-full bg-teal-500/10 blur-[180px]" />
      </div>

      <div className="section-shell mx-auto max-w-5xl">
        
        {/* Header */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center md:mb-12"
        >
          <div className="section-kicker mx-auto mb-4 inline-flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-teal-600 dark:text-cyan-400" />
            {text('مركز المساعدة والأسئلة الشائعة', 'Help Center & FAQs')}
          </div>
          <h1 className="mb-4 font-display text-[1.85rem] font-black leading-[1.18] text-white sm:text-4xl md:mb-5 md:text-5xl">
            {text('لديك تساؤلات؟', 'Have questions?')} <br />
            <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent dark:from-cyan-400 dark:via-blue-400 dark:to-teal-300">
              {text('نحن هنا لتبسيط التفاصيل', 'We are here to clear details')}
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-7 text-slate-400 sm:text-base md:text-lg">
            {text(
              'كل ما تريد معرفته عن طريقة عملنا، أسعارنا، ومعايير الكود والأمان التي نطبقها في كل مشروع.',
              'Everything you need to know about our workflow, billing structure, stack, and standards.'
            )}
          </p>

          {/* Search bar */}
          <div className="relative mx-auto mt-6 max-w-md md:mt-8">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={text('ابحث في مركز المساعدة...', 'Search help center...')}
              className="w-full rounded-full border border-slate-300/70 bg-white/95 py-3 pl-11 pr-5 text-xs text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-teal-600 focus:outline-none dark:border-white/15 dark:bg-[#06090f]/80 dark:text-white"
            />
          </div>
        </motion.div>

        {!searchQuery.trim() && <NotaqFilm id="faq" />}

        {/* Category Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 md:mb-10 md:gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "faq-filter rounded-full border px-3.5 py-2 text-xs font-bold transition-all sm:px-4",
                selectedCategory === cat 
                  ? "border-teal-600 bg-teal-600 text-white shadow-sm"
                  : "surface-card text-slate-500 hover:border-teal-500/40"
              )}
            >
              {text(categoriesAr[cat] || cat, cat)}
            </button>
          ))}
        </div>

        {/* FAQ list */}
        <div className="mobile-2-cols mb-14 grid grid-cols-1 gap-3 md:mb-20 md:grid-cols-2 md:gap-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, idx) => {
              const hasRated = helpfulRatings[idx] !== undefined;

              return (
                <div
                  key={idx}
                  className="faq-card surface-card flex flex-col justify-between overflow-hidden rounded-2xl"
                >
                  <div className="faq-question flex w-full items-center justify-between gap-3 p-4 text-right text-xs font-bold sm:p-5">
                    <span className="font-display text-sm leading-snug sm:text-base">{text(faq.qAr, faq.qEn)}</span>
                  </div>

                  <div className="faq-answer flex-1 space-y-4 border-t p-4 sm:p-5">
                    <p className="font-body text-xs leading-6 sm:text-sm sm:leading-relaxed">
                      {text(faq.aAr, faq.aEn)}
                    </p>

                    {/* Helpfulness Rating card */}
                    <div className="flex items-center justify-between border-t border-slate-200/70 pt-3 text-[10px] font-semibold text-slate-500 dark:border-white/10">
                      <span>{text('هل كانت هذه الإجابة مفيدة؟', 'Was this answer helpful?')}</span>
                            
                      {!hasRated ? (
                        <div className="flex items-center gap-1.5">
                          <button 
                            onClick={() => handleHelpfulClick(idx, 'yes')}
                            className="flex items-center gap-1 rounded-full border border-teal-500/20 bg-teal-500/10 px-2.5 py-1 text-teal-700 transition-colors hover:bg-teal-600 hover:text-white dark:text-emerald-300"
                          >
                            <ThumbsUp className="h-3 w-3" />
                            {text('نعم', 'Yes')}
                          </button>
                          <button 
                            onClick={() => handleHelpfulClick(idx, 'no')}
                            className="flex items-center gap-1 rounded-full border border-slate-300/60 bg-white/60 px-2.5 py-1 transition-colors hover:bg-rose-500/15 hover:text-rose-600 dark:border-white/10 dark:bg-white/5"
                          >
                            <ThumbsDown className="h-3 w-3" />
                            {text('لا', 'No')}
                          </button>
                        </div>
                      ) : (
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          {text('شكرًا لك على ملاحظاتك!', 'Thank you for your feedback!')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="surface-card col-span-full rounded-3xl py-14 text-center">
              <HelpCircle className="mx-auto mb-3 h-10 w-10 text-slate-400" />
              <h4 className="mb-1 font-display text-base font-bold text-white">{text('لا توجد نتائج مطابقة لبحثك', 'No matching questions found')}</h4>
              <p className="text-xs text-slate-500">{text('جرب كتابة كلمات أبسط مثل (تصميم، صيانة، مدة التنفيذ).', 'Try terms like design, support, stack, or timeline.')}</p>
            </div>
          )}
        </div>

        <NewImageStories />

        {/* Bottom CTA Panel */}
        <div className="surface-card-strong rounded-[1.5rem] p-5 text-center sm:rounded-[2.2rem] sm:p-8">
          <div className="mx-auto mb-3 inline-flex rounded-2xl border border-teal-500/25 bg-teal-500/10 p-3 text-teal-600 dark:text-cyan-300">
            <MessageSquare className="h-7 w-7" />
          </div>
          <h3 className="mb-2 font-display text-lg font-bold text-white md:text-xl">
            {text('لم تجد ما تبحث عنه بالصفحة؟', 'Still need answers?')}
          </h3>
          <p className="mx-auto mb-5 max-w-lg text-xs leading-relaxed text-slate-400 md:text-sm">
            {text('تواصل مباشرة مع فريق الدعم الفني والاستشارات بنطق لنوضح لك كافة تفاصيل عقود العمل والبرمجة والتطوير.', 'Contact Notaq consultants to explore operational models, deliverables, and service scopes.')}
          </p>

          <Link 
            to={localizePath('/contact')}
            className="btn-primary inline-flex items-center gap-1.5 text-xs sm:text-sm"
          >
            {text('اطرح سؤالك على فريقنا', 'Send us your questions')}
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default FAQPage;
