import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { useIsMobile } from '../hooks/use-mobile';
import { usePageMetadata } from '../hooks/usePageMetadata';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BadgeCheck,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  MapPinned,
  MonitorSmartphone,
  Quote,
  Rocket,
  Sparkles,
  ShoppingBag,
  ShoppingCart,
  GraduationCap,
  Stethoscope,
  Home,
  Bot,
  TrendingUp,
  Zap,
  Users,
  BarChart3,
  FileText,
  BookOpenCheck,
  Clock3,
  CreditCard,
  HelpCircle,
  SearchCheck,
  ShieldCheck,
  Store,
  Code2,
  Smartphone,
  PenTool,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import ProjectCard from '../components/ProjectCard';
import NewImageStories from '../components/NewImageStories';
import { scenes } from '../data/imageStories';
import './HomePhotos.css';
import PageImageShowcaseSection from '../components/PageImageShowcase';
import SectionTitle from '../components/SectionTitle';
import {
  featuredVisibleProjects,
  portfolioProfile,
  services,
} from '../data/portfolio';
import {
  companyCapabilities,
  clientJourney,
  servicePackages,
  trustSignals,
} from '../data/company';
import { featuredHomeTestimonials } from '../data/testimonials';
import { pageImageShowcases } from '../data/pageImageShowcases';
import { enrichmentMediaById } from '../data/enrichmentMedia';
import { getPageSeoByPath } from '../lib/pageSeo';
import { clientFacingText } from '../lib/repairText';
import { preloadPath } from '../lib/pageLoaders';

const AnimatedCounter = ({ value, duration = 2500 }: { value: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  useEffect(() => {
    if (!isVisible) return;
    const startTime = Date.now();
    const endTime = startTime + duration;
    const updateCounter = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * numericValue);
      setCount(currentCount);
      if (now < endTime) {
        requestAnimationFrame(updateCounter);
      } else {
        setCount(numericValue);
      }
    };
    updateCounter();
  }, [isVisible, numericValue, duration]);

  return (
    <motion.span
      onViewportEnter={() => setIsVisible(true)}
      viewport={{ once: true, amount: 0.3 }}
    >
      {count}{suffix}
    </motion.span>
  );
};

const serviceIcons = [Building2, Layers3, Rocket, BrainCircuit];
const capabilityIcons = [Globe2, Layers3, Zap, ShieldCheck, TrendingUp, Sparkles];
const trustSignalIcons = [Clock3, ShieldCheck, BadgeCheck, Sparkles];
const clientResultIcons = [TrendingUp, Zap, Users, Rocket];

const sectors = [
  { icon: Building2, ar: 'مواقع الشركات والخدمات', en: 'Corporate and service websites' },
  { icon: ShoppingCart, ar: 'التجارة الإلكترونية', en: 'E-commerce experiences' },
  { icon: GraduationCap, ar: 'المنصات التعليمية', en: 'Educational platforms' },
  { icon: Globe2, ar: 'حلول GIS والخرائط', en: 'GIS and mapping solutions' },
  { icon: BarChart3, ar: 'لوحات التحكم والأنظمة الخاصة', en: 'Dashboards and custom systems' },
  { icon: BrainCircuit, ar: 'منتجات الذكاء الاصطناعي', en: 'AI-driven products' },
];

const comparisonRows = [
  {
    criteriaAr: 'وقت التسليم',
    criteriaEn: 'Delivery time',
    notaqAr: '5–21 يوم',
    notaqEn: '5–21 days',
    tradAr: '2–6 أشهر',
    tradEn: '2–6 months',
  },
  {
    criteriaAr: 'التصميم المخصص',
    criteriaEn: 'Custom design',
    notaqAr: '100% مخصص',
    notaqEn: 'Tailored to the brand',
    tradAr: 'قوالب جاهزة',
    tradEn: 'Template-based',
  },
  {
    criteriaAr: 'التواصل',
    criteriaEn: 'Communication',
    notaqAr: 'واتساب + أسبوعي',
    notaqEn: 'WhatsApp + weekly check-ins',
    tradAr: 'بريد رسمي بطيء',
    tradEn: 'Slow formal email',
  },
  {
    criteriaAr: 'جودة الكود',
    criteriaEn: 'Code quality',
    notaqAr: 'نظيف + SEO-ready',
    notaqEn: 'Clean + SEO-ready',
    tradAr: 'كود غير منظم',
    tradEn: 'Unstructured code',
  },
  {
    criteriaAr: 'سرعة الموقع',
    criteriaEn: 'Site speed',
    notaqAr: 'سريع ومحسّن',
    notaqEn: 'Fast and optimized',
    tradAr: 'أبطأ من 4 ثوان',
    tradEn: 'Slower than 4s',
  },
  {
    criteriaAr: 'الدعم بعد الإطلاق',
    criteriaEn: 'Post-launch support',
    notaqAr: '90 يوم مجاناً',
    notaqEn: 'Structured launch support',
    tradAr: 'مدفوع أو معدوم',
    tradEn: 'Paid or unavailable',
  },
  {
    criteriaAr: 'التحديثات',
    criteriaEn: 'Updates',
    notaqAr: 'غير محدودة',
    notaqEn: 'Unlimited',
    tradAr: 'محدودة بالعقد',
    tradEn: 'Contract-limited',
  },
  {
    criteriaAr: 'المرونة',
    criteriaEn: 'Flexibility',
    notaqAr: 'Agile sprints',
    notaqEn: 'Agile sprints',
    tradAr: 'Waterfall صارم',
    tradEn: 'Rigid waterfall',
  },
];

const impactStats = [
  {
    num: '180+',
    labelAr: 'مشروع مكتمل',
    labelEn: 'Completed projects',
    subAr: 'عبر عدة قطاعات',
    subEn: 'Across multiple industries',
    icon: Rocket,
  },
  {
    num: 'Clarity',
    labelAr: 'رضا العملاء',
    labelEn: 'Professional trust',
    subAr: 'وفق التقييمات الفعلية',
    subEn: 'Clearer positioning and stronger first impression',
    icon: Sparkles,
  },
  {
    num: 'Flow',
    labelAr: 'زيادة في التحويل',
    labelEn: 'Conversion paths',
    subAr: 'متوسط ما تحقق لعملائنا',
    subEn: 'Stronger calls to action and clearer service flow',
    icon: TrendingUp,
  },
  {
    num: 'Speed',
    labelAr: 'سرعة التحميل',
    labelEn: 'Experience speed',
    subAr: 'ضمانة Core Web Vitals',
    subEn: 'Built around Core Web Vitals',
    icon: Zap,
  },
];

const processCards = [
  {
    phase: '01',
    titleAr: 'مكالمة اكتشاف',
    titleEn: 'Discovery call',
    durationAr: 'يوم ١-٢',
    durationEn: 'Day 1-2',
    color: 'border-cyan-400/30 from-cyan-900/20',
    descAr:
      'جلسة تشخيص ١٥-٣٠ دقيقة لفهم جوهر الاحتياج: من هو الزائر المستهدف؟ ما الهدف التجاري؟ من المنافسون؟ وما الذي يحتاجه الزائر قبل أن يثق؟',
    descEn:
      'A focused 15-30 minute session to understand the need: target visitors, business goal, competitors, and what visitors need before they trust.',
    deliverableAr: '→ وثيقة الهدف والجمهور',
    deliverableEn: '→ Project goals and audience brief',
  },
  {
    phase: '02',
    titleAr: 'سبرنت الوايرفريم',
    titleEn: 'Wireframe sprint',
    durationAr: 'يوم ٣-٦',
    durationEn: 'Day 3-6',
    color: 'border-violet-400/30 from-violet-900/20',
    descAr:
      'نبني الهيكل الكامل للصفحات قبل البدء بالتصميم. ننظم تدفق المستخدم وترتيب المحتوى للحصول على فهم واضح ومشترك.',
    descEn:
      'We shape the full page structure before visual design starts, organizing user flow and content order so the direction is clear and aligned.',
    deliverableAr: '→ Wireframes قابلة للتعديل',
    deliverableEn: '→ Editable wireframes',
  },
  {
    phase: '03',
    titleAr: 'التصميم والبناء',
    titleEn: 'Design and build',
    durationAr: 'يوم ٧-٢٠',
    durationEn: 'Day 7-20',
    color: 'border-teal-400/30 from-teal-900/20',
    descAr:
      'المرحلة المكثفة التي نجمع فيها الرؤية البصرية مع الكود. نسلمك مراحل بطريقة Agile يمكنك مراجعتها والتعليق عليها.',
    descEn:
      'This is the intensive phase where the visual direction and code come together. We ship progress in agile steps so you can review and respond early.',
    deliverableAr: '→ صفحات مكتملة + كود نظيف',
    deliverableEn: '→ Finished pages and clean code',
  },
  {
    phase: '04',
    titleAr: 'الإطلاق والتوسع',
    titleEn: 'Launch and scale',
    durationAr: 'يوم ٢١+',
    durationEn: 'Day 21+',
    color: 'border-amber-400/30 from-amber-900/20',
    descAr:
      'نطلق المنصة على استضافة سريعة مُهيأة للـ SEO، ونضمن ثلاثة أشهر دعم فني يغطي الأخطاء والتحسينات الصغيرة.',
    descEn:
      'We launch on fast hosting prepared for SEO with an initial support window for fixes and focused refinements.',
    deliverableAr: '→ موقع حي + ٩٠ يوم دعم',
    deliverableEn: '→ Live site and initial support',
  },
];

const contactReasons = [
  { ar: 'تصاميم حديثة ومميزة لا تعتمد على قوالب جاهزة', en: 'Modern custom design without recycled templates' },
  { ar: 'تجربة مستخدم دقيقة تركز على زيادة أرقام المبيعات', en: 'User experience built to improve conversion and sales' },
  { ar: 'كود نظيف وأداء صاروخي يدعم معايير الـ SEO', en: 'Clean code and fast performance built for SEO standards' },
  { ar: 'شراكة ودعم فني متواصل ولا ينتهي مع الإطلاق', en: 'A reliable partnership that continues after launch' },
];

const homeTestimonials = featuredHomeTestimonials;

const industries = [
  {
    icon: Building2,
    nameAr: 'شركات وخدمات',
    nameEn: 'Companies and services',
    descAr: 'مواقع مؤسسية ذات حضور مهني قوي تعكس هوية الشركة',
    descEn: 'Corporate websites with a strong professional presence that reflect the brand clearly.',
  },
  {
    icon: ShoppingCart,
    nameAr: 'تجارة إلكترونية',
    nameEn: 'E-commerce',
    descAr: 'متاجر وواجهات بيع عالية التحويل محسّنة للشراء',
    descEn: 'Storefronts and sales journeys optimized for faster purchase decisions.',
  },
  {
    icon: GraduationCap,
    nameAr: 'منصات تعليمية',
    nameEn: 'Educational platforms',
    descAr: 'تجارب تعليمية تفاعلية ولوحات تحكم سهلة الاستخدام',
    descEn: 'Interactive learning experiences with accessible dashboards and clear structure.',
  },
  {
    icon: Stethoscope,
    nameAr: 'صحة وطب',
    nameEn: 'Healthcare',
    descAr: 'مواقع رعاية صحية تبني الثقة وتسهّل الوصول للمريض',
    descEn: 'Healthcare experiences that build trust and make access easier for patients.',
  },
  {
    icon: Home,
    nameAr: 'عقارات',
    nameEn: 'Real estate',
    descAr: 'منصات عرض عقاري رائعة تساعد على اتخاذ القرار',
    descEn: 'Property platforms that present listings clearly and support faster decisions.',
  },
  {
    icon: Bot,
    nameAr: 'منتجات AI/SaaS',
    nameEn: 'AI and SaaS',
    descAr: 'واجهات لمنتجات تقنية ذكية تعرض المزايا بوضوح',
    descEn: 'Interfaces for smart products that explain value and product logic with clarity.',
  },
];

// New section: Real Client Results with detailed metrics
const clientResults = [
  {
    metricAr: 'متوسط زيادة التحويلات',
    metricEn: 'Average conversion increase',
    resultAr: 'أوضح',
    resultEn: 'Clearer',
    clientAr: 'شركات التجارة الإلكترونية',
    clientEn: 'E-commerce Companies',
    descAr: 'تحسن واضح في معدل الزوار الذين يتحولون إلى عملاء فعليين',
    descEn: 'Clear improvement in visitor-to-customer conversion rate',
    iconBg: 'from-cyan-500 to-teal-500',
  },
  {
    metricAr: 'تحسن سرعة التحميل',
    metricEn: 'Loading speed improvement',
    resultAr: 'أسرع',
    resultEn: 'Faster',
    clientAr: 'المنصات الكبيرة',
    clientEn: 'Large Platforms',
    descAr: 'معدل تحميل محسّن يعني تجربة مستخدم أفضل والترتيب الأعلى في نتائج البحث',
    descEn: 'Optimized loading speeds mean better UX and higher search rankings',
    iconBg: 'from-violet-500 to-purple-500',
  },
  {
    metricAr: 'زيادة التفاعل',
    metricEn: 'Engagement boost',
    resultAr: 'أعمق',
    resultEn: 'Deeper',
    clientAr: 'الشركات الخدمية',
    clientEn: 'Service Companies',
    descAr: 'ارتفاع ملحوظ في وقت قضاء الزائر على الموقع والتفاعل مع المحتوى',
    descEn: 'Significant rise in time on site and content interaction',
    iconBg: 'from-amber-500 to-orange-500',
  },
  {
    metricAr: 'نسبة الارتداد',
    metricEn: 'Bounce rate reduction',
    resultAr: 'أقل',
    resultEn: 'Lower',
    clientAr: 'جميع القطاعات',
    clientEn: 'All sectors',
    descAr: 'انخفاض معدل الزوار الذين يغادرون دون تفاعل',
    descEn: 'Lower bounce rates mean visitors stay longer and explore more',
    iconBg: 'from-rose-500 to-pink-500',
  },
];

// New section: Team expertise and skills
const teamHighlights = [
  {
    roleAr: 'مصممون UX/UI متخصصون',
    roleEn: 'Specialized UX/UI Designers',
    countAr: '12+',
    countEn: '12+',
    expertiseAr: 'تصميم تجارب مستخدم استثنائية ومنصات حدسية',
    expertiseEn: 'Crafting exceptional user experiences and intuitive interfaces',
    colorEn: 'from-cyan-400 to-blue-500',
  },
  {
    roleAr: 'مطورون أمامي متقدمون',
    roleEn: 'Advanced Frontend Engineers',
    countAr: '15+',
    countEn: '15+',
    expertiseAr: 'بناء واجهات عالية الأداء مع أحدث التقنيات',
    expertiseEn: 'Building high-performance interfaces with cutting-edge tech',
    colorEn: 'from-violet-400 to-purple-500',
  },
  {
    roleAr: 'مهندسو Backend وقواعد البيانات',
    roleEn: 'Backend & Database Engineers',
    countAr: '10+',
    countEn: '10+',
    expertiseAr: 'أنظمة سلسة وآمنة تدعم النمو المستقبلي',
    expertiseEn: 'Seamless, secure systems that support future growth',
    colorEn: 'from-emerald-400 to-teal-500',
  },
];

// New section: Key Features with interactive showcase
const keyFeatures = [
  {
    featureAr: 'تصميم مستجيب بنسبة 100%',
    featureEn: 'Fully Responsive Design',
    descAr: 'تجربة مثالية على جميع الأجهزة من الهواتف الذكية إلى الشاشات الفائقة',
    descEn: 'Perfect experience across all devices from mobile to ultra-wide screens',
    icon: Globe2,
    benefits: ['Mobile-first approach', 'Touch-optimized', 'Adaptive layouts'],
  },
  {
    featureAr: 'أداء بصاروخي (Core Web Vitals)',
    featureEn: 'Lightning-fast Performance',
    descAr: 'تحسين شامل للسرعة مع ضمان أفضل تصنيف في محركات البحث',
    descEn: 'Comprehensive speed optimization ensuring top search rankings',
    icon: Zap,
    benefits: ['<3s load time', 'LCP optimized', 'CLS perfect score'],
  },
  {
    featureAr: 'أمان وقابلية التوسع',
    featureEn: 'Security & Scalability',
    descAr: 'بنية آمنة تتطور مع نمو عملك بدون الحاجة إلى إعادة بناء',
    descEn: 'Secure architecture that grows with your business seamlessly',
    icon: Layers3,
    benefits: ['SSL encryption', 'Cloud-ready', 'Auto-scaling'],
  },
  {
    featureAr: 'SEO محسّن من البداية',
    featureEn: 'Built-in SEO Optimization',
    descAr: 'هيكل سيمانتي نظيف يساعدك للظهور في النتائج الأولى',
    descEn: 'Clean semantic structure for first-page search visibility',
    icon: Rocket,
    benefits: ['Meta optimization', 'Structured data', 'Sitemap ready'],
  },
  {
    featureAr: 'تحليلات وتقارير مفصلة',
    featureEn: 'Detailed Analytics',
    descAr: 'تتبع شامل لسلوك المستخدمين والتحويلات والمقاييس المهمة',
    descEn: 'Comprehensive tracking of user behavior and key metrics',
    icon: TrendingUp,
    benefits: ['Real-time tracking', 'Heatmaps', 'Conversion funnels'],
  },
  {
    featureAr: 'صيانة وتحديثات مستمرة',
    featureEn: 'Ongoing Support',
    descAr: 'دعم متواصل وتحديثات آمنة لضمان أداء موثوق دائماً',
    descEn: 'Continuous support and safe updates for reliability',
    icon: Sparkles,
    benefits: ['24/7 monitoring', 'Security updates', 'Performance tuning'],
  },
];
const successStories = [
  {
    titleAr: 'تحويل متجر تقليدي إلى منصة رقمية قوية',
    titleEn: 'From traditional store to powerful digital platform',
    categoryAr: 'تجارة إلكترونية',
    categoryEn: 'E-commerce',
    resultAr: 'مسار شراء أوضح',
    resultEn: 'Clearer buying path',
    timelineAr: '5 أسابيع',
    timelineEn: '5 weeks',
    descAr: 'عملنا مع متجر ملابس تقليدي على بناء منصة تجارة إلكترونية متكاملة مع نظام الدفع والشحن المجاني.',
    descEn: 'We transformed a traditional clothing store into a fully integrated e-commerce platform with payment and logistics.',
    colorEn: 'from-cyan-500 to-blue-500',
    icon: ShoppingCart,
  },
  {
    titleAr: 'بناء منصة تعليمية تخدم 15000+ طالب',
    titleEn: 'Educational platform serving 15K+ students',
    categoryAr: 'التعليم',
    categoryEn: 'Education',
    resultAr: 'رحلة تعلم أكثر تنظيمًا',
    resultEn: 'More organized learning journey',
    timelineAr: '8 أسابيع',
    timelineEn: '8 weeks',
    descAr: 'منصة تعليمية تفاعلية مع نظام إدارة محتوى شامل ودوارات فيديو وأنظمة تتبع التقدم.',
    descEn: 'Interactive learning platform with complete CMS, video streaming, and progress tracking systems.',
    colorEn: 'from-violet-500 to-purple-500',
    icon: GraduationCap,
  },
  {
    titleAr: 'إعادة تصميم موقع شركة خدمات عملاقة',
    titleEn: 'Major service company redesign',
    categoryAr: 'الخدمات المؤسسية',
    categoryEn: 'Enterprise Services',
    resultAr: 'طلبات تواصل أكثر وضوحًا',
    resultEn: 'Clearer inquiry flow',
    timelineAr: '6 أسابيع',
    timelineEn: '6 weeks',
    descAr: 'إعادة تصميم شاملة لموقع شركة استشارات برؤية بصرية حديثة وتجربة مستخدم محسّنة.',
    descEn: 'Complete redesign of a consulting firm website with modern visuals and enhanced user experience.',
    colorEn: 'from-amber-500 to-orange-500',
    icon: Building2,
  },
];

// New section: FAQ with detailed answers
const frequentlyAskedQuestions = [
  {
    questionAr: 'كم الوقت الذي يستغرقه تطوير موقع؟',
    questionEn: 'How long does a website project take?',
    answerAr: 'معظم المشاريع تُنجز بين 5-21 يوم بناءً على الحجم والمتطلبات، مع منهجية تنفيذ مرنة توازن بين السرعة والجودة.',
    answerEn: 'Most projects complete in 5-21 days depending on scope and requirements, with a flexible delivery method that balances speed and quality.',
    category: 'Timeline',
  },
  {
    questionAr: 'هل الموقع سيكون محسّن للـ SEO؟',
    questionEn: 'Will the website be SEO-optimized?',
    answerAr: 'نعم، نبني الصفحات ببنية SEO سليمة من البداية، مع بيانات وصفية ومسارات واضحة تساعد الموقع على الظهور بشكل أفضل.',
    answerEn: 'Yes, we build pages with sound SEO foundations from day one, including metadata and clear paths that support better visibility.',
    category: 'SEO',
  },
  {
    questionAr: 'هل تقدمون دعم بعد الإطلاق؟',
    questionEn: 'Do you provide post-launch support?',
    answerAr: 'بالتأكيد، نقدم 90 يوم دعم مجاني متضمناً الصيانة والتحديثات والإصلاحات.',
    answerEn: 'Absolutely, we provide 90 days of free support including maintenance, updates, and fixes.',
    category: 'Support',
  },
  {
    questionAr: 'كيف يتم تحديد نطاق المشروع؟',
    questionEn: 'How is project scope defined?',
    answerAr: 'نحدد النطاق حسب حجم الصفحات، مستوى التفاعل، وحجم المحتوى أو الأنظمة المطلوبة. بعد فهم الاحتياج نرسل تصورًا واضحًا للمخرجات والخطوات.',
    answerEn: 'Scope depends on page depth, interaction level, and the amount of content or systems required. After understanding the need, we send a clear outline of deliverables and steps.',
    category: 'Scope',
  },
  {
    questionAr: 'هل يمكنكم التعامل مع المتاجر الإلكترونية؟',
    questionEn: 'Can you handle e-commerce projects?',
    answerAr: 'نعم، لدينا خبرة واسعة في بناء متاجر إلكترونية مع نظام الدفع والشحن والمخزون.',
    answerEn: 'Yes, we have extensive experience building e-commerce platforms with payment, shipping, and inventory systems.',
    category: 'E-commerce',
  },
  {
    questionAr: 'ماذا عن التدريب والتوثيق؟',
    questionEn: 'Will you provide training and documentation?',
    answerAr: 'نعم، نقدم توثيق شاملة وجلسات تدريب لفريقك على إدارة المحتوى والتحديثات.',
    answerEn: 'Yes, we provide comprehensive documentation and training sessions for your team on content management.',
    category: 'Training',
  },
];

const faqVisuals = [
  {
    icon: Clock3,
    accent: 'from-cyan-400 to-sky-500',
    glow: 'shadow-cyan-500/25',
  },
  {
    icon: SearchCheck,
    accent: 'from-emerald-400 to-teal-500',
    glow: 'shadow-emerald-500/25',
  },
  {
    icon: ShieldCheck,
    accent: 'from-violet-400 to-fuchsia-500',
    glow: 'shadow-violet-500/25',
  },
  {
    icon: CreditCard,
    accent: 'from-amber-400 to-orange-500',
    glow: 'shadow-amber-500/25',
  },
  {
    icon: Store,
    accent: 'from-rose-400 to-pink-500',
    glow: 'shadow-rose-500/25',
  },
  {
    icon: BookOpenCheck,
    accent: 'from-blue-400 to-indigo-500',
    glow: 'shadow-blue-500/25',
  },
];

const staggerContainer = {
  hidden: {},
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const staggerItem = {
  hidden: { y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, type: 'spring' as const, bounce: 0.4 } }
};

function HomePhoto({ scene, className }: { scene: number; className: string }) {
  const { lang } = useLanguage();
  const [file, , , altAr, altEn, card] = scenes[scene];
  const full = `/New%20Images/WebP/${file}.webp`;
  return (
    <img
      src={full}
      srcSet={card ? `/New%20Images/Cards/${card}.webp 720w, ${full} 1536w` : undefined}
      sizes="(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 540px"
      alt={lang === 'ar' ? altAr : altEn}
      width={1536}
      height={1024}
      loading="lazy"
      decoding="async"
      className={`home-photo block min-w-0 object-cover ${className}`}
    />
  );
}

const laptopScenes = [
  {
    id: 'web',
    navIndex: 1,
    badgeAr: 'خدمة تطوير الويب',
    badgeEn: 'Web development service',
    titleAr: 'تصميم وتطوير صفحات ويب احترافية',
    titleEn: 'Professional website design and development',
    subtitleAr: 'واجهات عصرية، سريعة، ومتجاوبة مع جميع الأجهزة',
    subtitleEn: 'Modern, fast, responsive interfaces for every device',
    promiseAr: 'نُطق — نطلق طريقًا قويًا لشركتك في مصر والخليج.',
    promiseEn: 'Notaq — building a stronger path for your business in Egypt and the Gulf.',
    ctaAr: 'اطلب خدمتك الآن',
    ctaEn: 'Start now',
    secondaryAr: 'شاهد الأعمال',
    secondaryEn: 'View work',
    metricValue: '99/100',
    metricLabelAr: 'سرعة الأداء',
    metricLabelEn: 'Speed score',
    bars: [48, 72, 64, 94],
  },
  {
    id: 'commerce',
    navIndex: 2,
    badgeAr: 'متاجر إلكترونية متكاملة',
    badgeEn: 'E-commerce solutions',
    titleAr: 'متاجر رقمية سريعة ترفع المبيعات',
    titleEn: 'High-converting online storefronts',
    subtitleAr: 'عرض منتجات واضح، سلة شراء سلسة، وتجربة طلب فورية',
    subtitleEn: 'Clear merchandising, smooth cart flow, and instant checkout',
    promiseAr: 'تصميم مخصص لهوية متجرك مع ربط الدفع والشحن.',
    promiseEn: 'Custom brand storefronts built for seamless mobile shopping.',
    ctaAr: 'تصفح المتاجر',
    ctaEn: 'Explore stores',
    secondaryAr: 'معاينة حية',
    secondaryEn: 'Live demo',
    metricValue: '+48%',
    metricLabelAr: 'نمو التحويلات',
    metricLabelEn: 'Conversion lift',
    bars: [40, 58, 78, 96],
  },
  {
    id: 'platforms',
    navIndex: 3,
    badgeAr: 'منصات وأنظمة ذكية',
    badgeEn: 'Smart platforms & AI',
    titleAr: 'لوحات تحكم وتجارب تفاعلية ذكية',
    titleEn: 'Interactive dashboards and AI systems',
    subtitleAr: 'تنظيم البيانات وسير العمل بواجهات عملية سريعة الفهم',
    subtitleEn: 'Streamlined workflows and live data interfaces built to scale',
    promiseAr: 'حلول مصممة لاحتياج فريقك وعملائك بدقة عالية.',
    promiseEn: 'Tailored digital products engineered for clarity and speed.',
    ctaAr: 'استكشف الحلول',
    ctaEn: 'Explore systems',
    secondaryAr: 'تواصل معنا',
    secondaryEn: 'Talk to us',
    metricValue: '24/7',
    metricLabelAr: 'تشغيل مستقر',
    metricLabelEn: 'Live uptime',
    bars: [62, 74, 88, 98],
  },
];

function HeroLaptop() {
  const { lang } = useLanguage();
  const text = (ar: string, en: string) => clientFacingText(lang === 'ar' ? ar : en, lang);
  const frame = useRef<HTMLDivElement>(null);
  const [laptopSceneIndex, setLaptopSceneIndex] = useState(0);
  const activeLaptopScene = laptopScenes[laptopSceneIndex] ?? laptopScenes[0];
  const laptopNavItems = [
    text('الرئيسية', 'Home'),
    text('خدمات نُطق', 'Services'),
    text('أعمال نُطق', 'Work'),
    text('من نحن', 'About'),
    text('تواصل معنا', 'Contact'),
  ];

  // The progress animation is the scene clock. Pausing it preserves the remaining time.
  useEffect(() => {
    const laptop = frame.current;
    if (!laptop) return;

    let inView = false;
    const sync = () => {
      laptop.dataset.running = String(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(laptop);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return (
    <div className="home-banner-laptop" ref={frame}>
      <div className="home-banner-laptop-screen">
        <div className="home-banner-mini-site">
          <div className="home-banner-mini-nav">
            <span className="home-banner-mini-brand">
              <span className="home-banner-mini-live-dot" />
              Notaq
            </span>
            {laptopNavItems.map((label, navIdx) => (
              <span
                className={navIdx === activeLaptopScene.navIndex ? 'is-active' : undefined}
                key={label}
              >
                {label}
              </span>
            ))}
          </div>

          <div className="home-banner-mini-orb" />
          <div className="home-banner-mini-wave home-banner-mini-wave-one" />
          <div className="home-banner-mini-wave home-banner-mini-wave-two" />

          <div className="home-banner-mini-stage">
            <div className="home-banner-mini-copy" key={activeLaptopScene.id}>
              <small>{text(activeLaptopScene.badgeAr, activeLaptopScene.badgeEn)}</small>
              <p>{text(activeLaptopScene.titleAr, activeLaptopScene.titleEn)}</p>
              <span>{text(activeLaptopScene.subtitleAr, activeLaptopScene.subtitleEn)}</span>
              <em>{text(activeLaptopScene.promiseAr, activeLaptopScene.promiseEn)}</em>
              <div className="home-banner-mini-actions">
                <b>{text(activeLaptopScene.ctaAr, activeLaptopScene.ctaEn)}</b>
                <b>{text(activeLaptopScene.secondaryAr, activeLaptopScene.secondaryEn)}</b>
              </div>
            </div>

            <div className="home-banner-mini-widget">
              <div className="home-banner-mini-widget-head">
                <span className="home-banner-mini-widget-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="home-banner-mini-widget-badge" dir="ltr">
                  {activeLaptopScene.metricValue}
                </span>
              </div>
              <p className="home-banner-mini-widget-label">
                {text(activeLaptopScene.metricLabelAr, activeLaptopScene.metricLabelEn)}
              </p>
              <div className="home-banner-mini-bars">
                {activeLaptopScene.bars.map((value, index) => (
                  <span
                    className="home-banner-mini-bar"
                    key={index}
                    style={{ transform: `scaleY(${value / 100})` }}
                  />
                ))}
              </div>
              <div className="home-banner-mini-progress-track">
                <span
                  key={activeLaptopScene.id}
                  className="home-banner-mini-progress-fill"
                  onAnimationEnd={() => setLaptopSceneIndex((current) => (current + 1) % laptopScenes.length)}
                />
              </div>
            </div>
          </div>
          <div className="home-banner-mini-dots">
            {laptopScenes.map((scene, idx) => (
              <span
                className={idx === laptopSceneIndex ? 'is-active' : undefined}
                key={scene.id}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="home-banner-laptop-base" />
    </div>
  );
}

const HomePage = () => {
  const { lang, localizePath } = useLanguage();
  const isArabic = lang === 'ar';
  const shouldReduceMotion = useReducedMotion();
  const text = (arabic: string, english: string) => clientFacingText(isArabic ? arabic : english, lang);
  const mouseX = useSpring(0, { stiffness: 40, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 40, damping: 20 });
  const [mobileTestimonialIndex, setMobileTestimonialIndex] = useState(0);
  const [activeSallaTrackIndex, setActiveSallaTrackIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const isMobile = useIsMobile();
  const staticHero = isMobile || shouldReduceMotion;

  usePageMetadata(getPageSeoByPath('/', lang));

  useEffect(() => {
    const canTrackPointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canTrackPointer || prefersReducedMotion) {
      return undefined;
    }

    const handleMouseMove = (e: MouseEvent) => {
       const x = (e.clientX / window.innerWidth - 0.5) * 60;
       const y = (e.clientY / window.innerHeight - 0.5) * 60;
       mouseX.set(x);
       mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const autoplay = window.setInterval(() => {
      if (document.hidden) {
        return;
      }
      setMobileTestimonialIndex((current) => (current + 1) % homeTestimonials.length);
    }, 4500);

    return () => {
      window.clearInterval(autoplay);
    };
  }, []);

  const showcaseProjects = featuredVisibleProjects;
  const mobileShowcaseProjects = featuredVisibleProjects;
  const heroAvatarProjects = featuredVisibleProjects.slice(0, 5);
  const sallaTrackDefinitions = [
    {
      id: 'stores',
      icon: ShoppingCart,
      slug: 'reeq-store',
      servicePath: '/services/ecommerce',
      tabAr: 'متاجر إلكترونية',
      tabEn: 'Online Stores',
      badgeAr: 'تجارة إلكترونية سريعة',
      badgeEn: 'Fast E-commerce',
      titleAr: 'متاجر جاهزة للطلب والتحويل من أول شاشة',
      titleEn: 'Storefronts built to convert from the first screen',
      descAr: 'تصميم متجر متكامل يعرض منتجاتك بوضوح، مع سلة شراء سلسة وتجربة موبايل سريعة تشجع العميل على إتمام الطلب فوراً.',
      descEn: 'Complete storefront design showcasing products cleanly with frictionless cart checkout tuned for mobile shoppers.',
      pointsAr: ['عرض منتجات وعروض بذكاء', 'تجربة طلب مريحة على الموبايل', 'سرعة تصفح عالية في الخليج', 'ربط كامل لبيانات المنتجات'],
      pointsEn: ['Smart merchandising showcase', 'Frictionless mobile checkout UX', 'Fast performance across the Gulf', 'Full product data integration'],
    },
    {
      id: 'corporate',
      icon: Building2,
      slug: 'teba-store',
      servicePath: '/services/company-websites',
      tabAr: 'قاعات وفعاليات',
      tabEn: 'Halls & Events',
      badgeAr: 'حضور مؤسسي مقنع',
      badgeEn: 'Executive Venue Presence',
      titleAr: 'مواقع قاعات وشركات تعكس هيبة علامتك التجارية',
      titleEn: 'Venue & corporate websites built for authority and trust',
      descAr: 'واجهات احترافية ترتب خدماتك وأعمالك وحجوزاتك في مسار بصري واضح يبني الثقة ويرفع جودة طلبات التواصل.',
      descEn: 'Crisp corporate & venue experiences structuring services, galleries, and bookings to earn client confidence fast.',
      pointsAr: ['تنظيم مسار اتخاذ القرار', 'عرض احترافي لقاعات وخدمات', 'تحسين الترتيب بمحركات البحث', 'تواصل مباشر وحجز سريع'],
      pointsEn: ['Clear decision-path layout', 'Executive venue & service showcase', 'Technical SEO foundations', 'Instant WhatsApp & brief booking'],
    },
    {
      id: 'systems',
      icon: BrainCircuit,
      slug: 'ask-saad',
      servicePath: '/services/custom-systems',
      tabAr: 'أنظمة وذكاء اصطناعي',
      tabEn: 'Systems & AI',
      badgeAr: 'منصات تشغيل ذكية',
      badgeEn: 'Smart Operations',
      titleAr: 'بوابات تشغيل ولوحات تحكم مخصصة لإدارة فريقك',
      titleEn: 'Custom operational portals, dashboards, and AI workflows',
      descAr: 'نبني أنظمة إدارية وتشغيلية متكاملة للطلبات، الفواتير، المندوبين، والمساعدات الذكية بواجهات عربية سهلة الاستخدام.',
      descEn: 'Bespoke admin systems for orders, billing, field teams, and AI assistants crafted in clean Arabic-first UI.',
      pointsAr: ['لوحات تحكم بصلاحيات متعددة', 'متابعة فورية للمخزون والفواتير', 'تكامل سلس مع الذكاء الاصطناعي', 'تقارير وأداء قابل للتوسع'],
      pointsEn: ['Role-based access dashboards', 'Real-time billing & inventory tracking', 'Practical AI assistant integration', 'Scalable enterprise architecture'],
    },
    {
      id: 'edu-gis',
      icon: MapPinned,
      slug: 'smart-map-seven',
      servicePath: '/services/web-apps',
      tabAr: 'منصات تعليمية وخرائط GIS',
      tabEn: 'EdTech & GIS Maps',
      badgeAr: 'تعلّم وتجارب تفاعلية',
      badgeEn: 'Interactive Learning',
      titleAr: 'خرائط تفاعلية ومنصات تعليمية ممتعة على كل شاشة',
      titleEn: 'Interactive GIS maps & educational platforms for every screen',
      descAr: 'تجارب تعليمية وجغرافية غنية بالتفاعل والاختبارات الذكية والخرائط الحية المصممة خصيصاً للطلاب والأكاديميات.',
      descEn: 'Rich interactive geo-dashboards, smart quizzes, and digital learning portals tailored for students and educators.',
      pointsAr: ['خرائط GIS وتفاعل مباشر', 'بنوك أسئلة ومسارات تعلم', 'تصميم محفز وسهل على الهاتف', 'تقارير تقدم ومتابعة دقيقة'],
      pointsEn: ['Live interactive GIS mapping', 'Smart quizzes & study paths', 'Engaging mobile-friendly UI', 'Accurate student progress analytics'],
    },
    {
      id: 'mistaka',
      icon: Sparkles,
      slug: 'cloud-service-platform',
      servicePath: '/services/ecommerce',
      tabAr: 'متاجر التجميل والعناية',
      tabEn: 'Beauty & Care Stores',
      badgeAr: 'تجارة العناية والبشرة',
      badgeEn: 'Saudi Beauty E-commerce',
      titleAr: 'متجر مستكة لمنتجات العناية الفائقة والباقات',
      titleEn: 'Mistaka integrated storefront for hair and skincare bundles',
      descAr: 'تصميم متجر متكامل لمنتجات العناية في السوق السعودي مع عرض باقات التوفير ومستشار اختيار المنتج وتجربة طلب فورية.',
      descEn: 'Saudi skincare & haircare e-commerce store featuring smart bundle offers, product advisor flow, and fast checkout.',
      pointsAr: ['باقات توفير وعروض واضحة', 'مستشار ذكي لاختيار المنتج', 'تجربة شراء سريعة بالموبايل', 'تصميم يناسب السوق السعودي'],
      pointsEn: ['Clear value bundle showcases', 'Guided skincare advisor UX', 'Fast mobile ordering checkout', 'Tailored for the Saudi market'],
    },
    {
      id: 'nemora',
      icon: ShoppingBag,
      slug: 'nemora',
      servicePath: '/services/ecommerce',
      tabAr: 'متاجر الملابس والأزياء',
      tabEn: 'Fashion & Apparel Stores',
      badgeAr: 'براند أزياء وطباعة',
      badgeEn: 'Modern Apparel Brand',
      titleAr: 'متجر نيمورا للملابس المطبوعة وإبراز الهوية',
      titleEn: 'Nemora modern apparel showcase built for brand identity',
      descAr: 'واجهة بيع عصرية لبراند ملابس مطبوعة تبرز تفاصيل التصميم والقصّات والمقاسات وتدفع الزائر لاتخاذ قرار الشراء بسرعة.',
      descEn: 'Modern printed apparel storefront spotlighting identity, fabrics, and sizing in a fast mobile-ready layout.',
      pointsAr: ['إبراز بصري لقطع الملابس', 'وضوح المقاسات والألوان', 'سلة وخطوات شراء مختصرة', 'أداء سلس على شاشات الهاتف'],
      pointsEn: ['Visual spotlight for apparel', 'Crisp size & color selectors', 'Short streamlined checkout flow', 'Silky-smooth mobile browsing'],
    },
  ];
  const activeSallaTrack = sallaTrackDefinitions[activeSallaTrackIndex] ?? sallaTrackDefinitions[0];
  const activeSallaProject =
    featuredVisibleProjects.find((project) => project.slug === activeSallaTrack.slug) ?? showcaseProjects[0];
  const ActiveSallaIcon = activeSallaTrack.icon;
  const mobileTestimonial = homeTestimonials[mobileTestimonialIndex] ?? homeTestimonials[0];
  const TestimonialPrevIcon = isArabic ? ArrowRight : ArrowLeft;
  const TestimonialNextIcon = isArabic ? ArrowLeft : ArrowRight;

  const premiumDashboardImg = encodeURI('/images/contact-dashboard.webp');

  const heroFeatures = [
    {
      icon: Code2,
      ar: 'تطوير بجودة عالية',
      en: 'High-quality development',
    },
    {
      icon: PenTool,
      ar: 'تصميم احترافي',
      en: 'Professional design',
    },
    {
      icon: Smartphone,
      ar: 'متجاوبة مع كل الأجهزة',
      en: 'Responsive on every device',
    },
    {
      icon: BarChart3,
      ar: 'أداء وسرعة عالية',
      en: 'Fast, high performance',
    },
  ];

  const parallaxX = useTransform(mouseX, (x) => x * -1.5);
  const parallaxY = useTransform(mouseY, (y) => y * -1.5);

  const renderHomeServiceCard = (service: (typeof services)[number], index: number) => {
    const Icon = serviceIcons[index] || Rocket;

    return (
      <motion.div
        initial={{ opacity: 0.92, y: 8 }}
        key={service.title}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="surface-card home-card group relative cursor-pointer overflow-hidden rounded-[1.6rem] p-4 glass-card hover:shadow-[0_40px_80px_rgba(0,0,0,0.8)] md:rounded-[2.5rem] md:p-8"
      >
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-500/0 via-violet-500/0 to-transparent transition-colors duration-700 group-hover:from-cyan-500/20 group-hover:via-violet-500/10" />
        <div className="relative z-10">
          <motion.div
            className="inline-flex rounded-2xl border border-teal-500/20 bg-teal-500/10 p-2.5 text-teal-600 shadow-sm transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white md:p-4"
            whileHover={{ scale: 1.08, rotate: 6 }}
          >
            <Icon className="h-5 w-5 md:h-8 md:w-8" />
          </motion.div>
          <h3 className="mt-3.5 font-display text-[1rem] font-bold leading-snug text-white transition-colors group-hover:text-teal-700 sm:text-xl md:mt-7 md:text-2xl">
            {text(service.title, service.englishTitle ?? service.title)}
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-400 transition-colors group-hover:text-slate-600 sm:line-clamp-none md:mt-4 md:text-base md:leading-8">
            {text(service.description, service.englishDescription ?? service.description)}
          </p>
          <div className="mt-3.5 h-1 w-8 rounded-full bg-teal-500/20 transition-all duration-500 group-hover:w-16 group-hover:bg-teal-500 md:mt-6 md:w-12 md:group-hover:w-24" />
        </div>
      </motion.div>
    );
  };

  const renderHomeTestimonialCard = (
    item: (typeof homeTestimonials)[number],
    index: number,
    animateOnView = true,
  ) => (
    <motion.div
      className="surface-card-strong home-card group relative flex flex-col gap-4 overflow-hidden rounded-[1.6rem] border border-white/8 p-4 glass-card md:rounded-[2.5rem] md:p-8 md:gap-6"
      animate={animateOnView ? undefined : { opacity: 1, y: 0 }}
      initial={animateOnView ? { opacity: 0.92, y: 8 } : false}
      key={`${item.nameEn}-${index}`}
      transition={{ delay: index * 0.15 }}
      viewport={animateOnView ? { once: true } : undefined}
      whileHover={{ y: -8 }}
      whileInView={animateOnView ? { opacity: 1, y: 0 } : undefined}
    >
      <div className={`absolute inset-x-4 top-0 h-px bg-gradient-to-r ${item.color} opacity-80 md:inset-x-8`} />
      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-cyan-200">
          {text(item.highlightAr, item.highlightEn)}
        </span>
        <div className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-[0_16px_30px_rgba(0,0,0,0.22)]`}>
          <Quote className="h-4 w-4" />
        </div>
      </div>
      <p className="relative z-10 flex-1 text-sm leading-7 text-slate-300 md:text-base md:leading-8">
        {text(item.quoteAr, item.quoteEn)}
      </p>
      <div className="relative z-10 flex items-start gap-3 border-t border-white/5 pt-3.5 md:gap-4 md:pt-4">
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-base font-bold text-white ${item.color} md:h-12 md:w-12 md:text-xl`}>
          {text(item.avatarAr, item.avatarEn)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white md:text-base">{text(item.nameAr, item.nameEn)}</p>
          <p className="text-sm text-slate-400">{text(item.roleAr, item.roleEn)}</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
          {text(item.companyAr, item.companyEn)}
        </span>
      </div>
      <p className="relative z-10 text-[11px] leading-5 text-slate-500">
        {text('كل تعليق يركّز على نقطة مختلفة ظهرت بعد الإطلاق.', 'Each note highlights a different change noticed after launch.')}
      </p>
    </motion.div>
  );

  const renderIndustryCard = (industry: (typeof industries)[number], index: number) => (
    <motion.div
      className="glass-card home-card group flex cursor-default flex-col gap-2.5 rounded-[1.25rem] border border-white/8 p-3.5 transition-all duration-500 hover:border-cyan-400/30 hover:shadow-[0_20px_40px_rgba(45,212,191,0.1)] md:rounded-[2rem] md:p-6 md:gap-4"
      initial={{ opacity: 0.92, scale: 0.9 }}
      key={industry.nameEn}
      transition={{ delay: index * 0.1, type: 'spring', bounce: 0.3 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileInView={{ opacity: 1, scale: 1 }}
    >
      <div className="w-fit rounded-xl bg-cyan-400/10 p-2.5 text-cyan-400 transition-colors duration-300 group-hover:bg-cyan-400 group-hover:text-black md:p-3">
        <industry.icon className="h-6 w-6 md:h-8 md:w-8" />
      </div>
      <p className="font-display text-[13px] font-bold leading-5 text-white transition-colors group-hover:text-cyan-300 md:text-base">
        {text(industry.nameAr, industry.nameEn)}
      </p>
      <p className="hidden text-xs leading-5 text-slate-500 md:block">{text(industry.descAr, industry.descEn)}</p>
    </motion.div>
  );

  const renderImpactStatCard = (stat: (typeof impactStats)[number], index: number) => (
    <motion.div
      key={stat.labelEn}
      initial={{ opacity: 0.92, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="group relative border border-white/5 p-4 text-center transition-colors hover:bg-white/[0.03] md:p-12"
    >
      <div className="mb-4 flex justify-center md:mb-6">
        <div className="rounded-2xl bg-white/5 p-3 text-cyan-400 transition-transform duration-500 group-hover:scale-110 md:p-4">
          <stat.icon className="h-6 w-6 md:h-8 md:w-8" />
        </div>
      </div>
      <p className="mb-1.5 font-display text-2xl font-bold text-white drop-shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-colors group-hover:text-cyan-300 md:mb-3 md:text-6xl">
        {stat.num}
      </p>
      <p className="text-sm font-bold text-white md:text-lg">{text(stat.labelAr, stat.labelEn)}</p>
      <p className="mt-1 text-[11px] leading-5 text-slate-500 md:text-sm">{text(stat.subAr, stat.subEn)}</p>
      <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_rgba(45,212,191,0.8)] transition-all duration-500 group-hover:w-3/4" />
    </motion.div>
  );

  const renderProcessStepCard = (step: (typeof processCards)[number], index: number) => (
    <motion.div
      key={step.phase}
      initial={{ opacity: 0.92, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className={`decision-path-step home-card relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[1.4rem] border bg-gradient-to-b p-3.5 glass-card group ${step.color} to-transparent md:min-h-[280px] md:rounded-[2rem] md:p-6`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div>
        <p className="mb-3 font-display text-4xl font-black text-muted-foreground md:mb-6 md:text-7xl">{step.phase}</p>
        <h3 className="mb-3 font-display text-[1.1rem] font-bold text-white transition-colors group-hover:text-cyan-300 md:mb-4 md:text-2xl">
          {text(step.titleAr, step.titleEn)}
        </h3>
        <span className="mb-4 inline-block rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-mono text-slate-400 md:mb-6 md:px-3 md:text-xs">
          {text(step.durationAr, step.durationEn)}
        </span>
        <p className="text-sm leading-6 text-slate-400 md:leading-7">{text(step.descAr, step.descEn)}</p>
      </div>
      <div className="mt-5 border-t border-white/5 pt-3.5 md:mt-8 md:pt-5">
        <p className="text-sm font-bold tracking-wide text-cyan-400">{text(step.deliverableAr, step.deliverableEn)}</p>
      </div>
    </motion.div>
  );

  return (
    <div ref={containerRef} className="relative pb-16 md:pb-0">
      
      <motion.section
        ref={heroRef}
        style={{ y: staticHero ? 0 : heroY, opacity: staticHero ? 1 : heroOpacity }}
        id="hero"
        className="home-hero home-banner-hero relative overflow-hidden"
      >
        <div className="home-banner-shell">
          <div className="home-banner-visual" aria-hidden="true">
            <div className="home-banner-photo-clip">
              <motion.img
                alt=""
                className="home-banner-office"
                fetchPriority="high"
                loading="eager"
                src="/images/hero-background.webp"
                style={{ x: shouldReduceMotion ? 0 : parallaxX, y: shouldReduceMotion ? 0 : parallaxY }}
              />
            </div>

            <div className="home-banner-brand-panel">
              <img alt="" className="home-banner-brand-logo" src="/images/notaq-logo-lockup.webp" />
              <span className="home-banner-brand-divider" />
              <p>{text('حلول رقمية لأعمالك', 'Digital solutions for your business')}</p>
            </div>

            <HeroLaptop />
          </div>

          <motion.div
            className="home-banner-content"
            variants={staggerContainer}
            initial={false}
            animate="show"
          >
            <div className="home-banner-contours" aria-hidden="true" />

            <motion.div variants={staggerItem} className="theme-on-media mb-2.5 flex flex-wrap items-center gap-2 sm:mb-4">
              <div className="salla-trust-avatars" aria-hidden="true">
                {heroAvatarProjects.map((item) => (
                  <img
                    key={item.slug}
                    alt=""
                    className="h-7 w-7 rounded-full border-2 border-[#042430] object-cover object-top shadow-md sm:h-8 sm:w-8"
                    loading="lazy" decoding="async"
                    src={item.thumbnailImage || item.coverImage}
                  />
                ))}
              </div>
              <span className="salla-hero-trust-pill theme-on-media inline-flex max-w-full items-center gap-1.5 rounded-full border border-emerald-300/45 bg-[#03262f]/85 px-2.5 py-1 text-[10px] font-bold text-white shadow-lg backdrop-blur-md sm:px-3 sm:text-xs">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                <span>{text('منصات ومتاجر حية في السعودية ومصر والخليج', 'Live platforms across KSA, Egypt & GCC')}</span>
              </span>
            </motion.div>

            <motion.div variants={staggerItem} className="home-banner-service-pill">
              <Code2 className="h-5 w-5" />
              <span>{text('خدمة تطوير الويب', 'Web development service')}</span>
            </motion.div>

            <motion.div variants={staggerItem} className="home-banner-copy">
              <h1>
                <span>{text('تصميم وتطوير', 'Design and develop')}</span>{' '}
                <strong>{text('صفحات ويب احترافية', 'professional web experiences')}</strong>
              </h1>
              <p className="home-banner-subtitle">
                {text(
                  'واجهات عصرية، سريعة، ومتجاوبة مع جميع الأجهزة',
                  'Modern, fast interfaces that respond beautifully on every device',
                )}
              </p>
              <p className="home-banner-promise">
                {text(
                  'نُطق — نطلق طريقًا قويًا لشركتك في مصر والخليج.',
                  'Notaq - launching a stronger digital path for your business across Egypt and the Gulf.',
                )}
              </p>
            </motion.div>

            <motion.div variants={staggerItem} className="home-banner-feature-grid">
              {heroFeatures.map((feature) => {
                const FeatureIcon = feature.icon;
                return (
                  <div className="home-banner-feature" key={feature.en}>
                    <FeatureIcon aria-hidden="true" />
                    <span>{text(feature.ar, feature.en)}</span>
                  </div>
                );
              })}
            </motion.div>

            <motion.div variants={staggerItem} className="home-banner-actions">
              <Link
                className="home-banner-primary-cta"
                to={localizePath('/contact')}
              >
                <span>{text('اطلب خدمتك الآن', 'Request your service now')}</span>
                <ArrowLeft className={isArabic ? '' : 'rotate-180'} aria-hidden="true" />
              </Link>
              <Link
                className="home-banner-secondary-link"
                onPointerDown={() => void preloadPath(localizePath('/projects'))}
                to={localizePath('/projects')}
              >
                {text('شاهد أعمالنا', 'Explore our work')}
                <ArrowUpLeft aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} className="home-banner-stats" aria-label={text('أرقام نُطق', 'Notaq in numbers')}>
              {portfolioProfile.stats.map((stat, index) => (
                <div className="home-banner-stat" key={stat.englishLabel ?? stat.label}>
                  <p><AnimatedCounter value={stat.value} duration={1600 + (index * 300)} /></p>
                  <span>{text(stat.label, stat.englishLabel ?? stat.label)}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="home-banner-ribbon" aria-hidden="true" />
      </motion.section>

      <section aria-label={text('وصول سريع إلى الأعمال السابقة', 'Quick access to previous work')} className="section-shell relative z-20 mt-[14px] pb-2 md:-mt-8 md:pb-6">
        <p className="mx-auto mb-3 max-w-7xl px-1 text-center text-sm font-bold leading-6 text-slate-800 dark:text-slate-100 sm:hidden">
          {text('نُطق شركة برمجة تصمم مواقع ومتاجر إلكترونية وتطوّر أنظمة للشركات في مصر والخليج.', 'We design and build websites, stores, and platforms that help your business grow.')}
        </p>
        <div className="home-work-cta mx-auto flex flex-col gap-2.5 overflow-hidden rounded-[1.15rem] border border-cyan-300/25 bg-[linear-gradient(120deg,rgba(13,37,48,0.96),rgba(6,9,15,0.97)_55%,rgba(35,20,57,0.94))] p-3 shadow-[0_24px_70px_-42px_rgba(45,212,191,0.85)] sm:grid sm:max-w-7xl sm:grid-cols-[1fr_auto] sm:items-center sm:p-0 md:rounded-[2rem]">
          <div className="flex items-center gap-3 sm:p-5 md:gap-5 md:p-6">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-200 sm:h-11 sm:w-11 sm:rounded-2xl md:h-14 md:w-14">
              <Layers3 className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[9.5px] font-black uppercase tracking-[0.16em] text-cyan-200/80 md:text-xs">
                {text('الدليل قبل القرار', 'Proof before the decision')}
              </p>
              <h2 className="mt-0.5 font-display text-sm font-black leading-snug text-white sm:mt-1.5 sm:text-lg md:text-2xl">
                {text('شاهد سابقة أعمالنا والمواقع الحية بنفسك', 'Explore our previous work and live websites')}
              </h2>
              <p className="mt-0.5 hidden text-xs leading-6 text-slate-400 sm:block md:text-sm">
                {text('مشاريع حقيقية يمكنك فتحها وتجربتها مباشرةً قبل التواصل معنا.', 'Open and experience real projects directly before contacting Notaq.')}
              </p>
            </div>
          </div>
          <div className="sm:border-s sm:border-white/10 sm:p-5">
            <Link
              className="btn-primary inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-xl px-4 text-center text-xs font-black sm:min-h-12 md:w-auto md:px-6 md:text-sm"
              onPointerDown={() => void preloadPath(localizePath('/projects'))}
              to={localizePath('/projects')}
            >
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>{text('أحدث المشاريع', 'Latest projects')}</span>
              <ArrowUpLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>
        </div>
      </section>

      <nav aria-label={text('خدمات نُطق الأكثر طلبًا', 'Explore Notaq services')} className="section-shell">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ['company-websites', 'تصميم مواقع الشركات', 'Company websites'],
            ['ecommerce', 'المتاجر الإلكترونية', 'Online stores'],
            ['custom-systems', 'برمجة أنظمة الشركات', 'Custom software'],
            ['catalog-websites', 'كتالوجات المنتجات', 'Product catalogs'],
          ].map(([slug, ar, en]) => (
            <Link key={slug} to={localizePath(`/services/${slug}`)}
              className="group flex min-h-12 items-center justify-between gap-1 rounded-xl border border-teal-500/25 bg-teal-500/5 px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-teal-500/15 focus-visible:outline-teal-600 md:px-5 md:text-base">
              {text(ar, en)}
              <ArrowUpLeft aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-600 ltr:scale-x-[-1]" />
            </Link>
          ))}
        </div>
      </nav>

      {/* SALLA-INSPIRED INTERACTIVE SOLUTIONS HUB */}
      <section aria-label={text('حلول نُطق التفاعلية', 'Interactive Notaq Solutions')} className="section-shell py-4 md:py-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex flex-col justify-between gap-3 md:mb-6 md:flex-row md:items-end">
            <div>
              <p className="section-kicker mb-2 inline-flex items-center gap-1.5">
                <MonitorSmartphone className="h-3.5 w-3.5 text-teal-500" />
                <span>{text('نماذج من أعمال نُطق', 'Notaq in action')}</span>
              </p>
              <h2 className="font-display text-xl font-black leading-snug text-white sm:text-2xl md:text-4xl">
                {text('اختر مجالك وجرّب مشروعًا من أعمالنا', 'Explore live projects in your field')}
              </h2>
            </div>
            <Link
              className="hidden items-center gap-1.5 text-sm font-bold text-teal-600 hover:text-teal-500 md:inline-flex"
              to={localizePath('/projects')}
            >
              <span>{text('استعراض أحدث المشاريع', 'Browse latest work')}</span>
              <ArrowUpLeft className="h-4 w-4" />
            </Link>
          </div>

          {/* Clean 2-Column Mobile Grid / Desktop Flex Row Tabs */}
          <div className="mobile-2-cols mb-4 grid grid-cols-2 gap-2 md:mb-6 md:flex md:flex-wrap md:gap-2.5">
            {sallaTrackDefinitions.map((track, idx) => {
              const TrackIcon = track.icon;
              const isSelected = idx === activeSallaTrackIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveSallaTrackIndex(idx)}
                  className={`salla-sector-tab inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full border px-2.5 py-2 text-[11px] font-bold transition-all duration-200 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                    isSelected
                      ? 'is-active border-teal-400 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 shadow-lg'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-teal-400/40'
                  }`}
                >
                  <TrackIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate">{text(track.tabAr, track.tabEn)}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Split Showcase Card */}
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={activeSallaTrack.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="salla-showcase-card surface-card-strong grid items-center gap-3 overflow-hidden rounded-[1.2rem] border border-white/12 p-3 sm:p-5 md:gap-8 md:rounded-[2rem] md:p-8 lg:grid-cols-[1.05fr_0.95fr]"
            >
              {/* Clean 16:9 Framed Preview Image */}
              <div className="relative aspect-[16/9] max-h-[168px] w-full overflow-hidden rounded-[0.9rem] border border-white/15 bg-slate-900 shadow-lg sm:max-h-none md:aspect-[16/10] md:rounded-[1.5rem] lg:order-2">
                {activeSallaProject ? (
                  <img
                    alt={text(activeSallaProject.title, activeSallaProject.englishTitle)}
                    className="hero-backdrop-media h-full w-full object-cover object-top"
                    loading="lazy" decoding="async"
                    src={activeSallaProject.coverImage}
                  />
                ) : null}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 to-transparent" />
                <div className="theme-on-media absolute bottom-2.5 start-2.5 end-2.5 flex items-center justify-between gap-2 sm:bottom-3 sm:start-3 sm:end-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md sm:text-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>{activeSallaProject ? text(activeSallaProject.title, activeSallaProject.englishTitle) : ''}</span>
                  </span>
                </div>
              </div>

              {/* Clean Description + 2-col Mobile Feature Highlights + Dual Action Buttons */}
              <div className="space-y-3 sm:space-y-4 lg:order-1">
                <div className="inline-flex items-center gap-2 rounded-xl border border-teal-500/20 bg-teal-500/10 px-3 py-1.5 text-teal-600">
                  <ActiveSallaIcon className="h-4 w-4 shrink-0" />
                  <span className="text-xs font-extrabold">{text(activeSallaTrack.badgeAr, activeSallaTrack.badgeEn)}</span>
                </div>

                <h3 className="font-display text-lg font-black leading-snug text-white sm:text-2xl md:text-3xl">
                  {text(activeSallaTrack.titleAr, activeSallaTrack.titleEn)}
                </h3>

                <p className="flow-root text-xs leading-6 text-slate-400 sm:text-sm sm:leading-7 md:text-base">
                  {activeSallaTrack.id === 'stores' && (
                    <img
                      className="home-storefront-photo"
                      src="/images/notaq-storefront.webp"
                      width={750} height={500} loading="lazy" decoding="async"
                      alt={text('طرد جاهز للشحن بجوار حاسوب يعرض واجهة المتجر', 'A parcel ready for dispatch beside a laptop showing the online store')}
                    />
                  )}
                  {text(activeSallaTrack.descAr, activeSallaTrack.descEn)}
                </p>

                <div className="mobile-2-cols grid grid-cols-2 gap-2 pt-1">
                  {(isArabic ? activeSallaTrack.pointsAr : activeSallaTrack.pointsEn).map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[11px] font-semibold text-slate-300 sm:px-3 sm:text-xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-500" />
                      <span className="truncate">{point}</span>
                    </div>
                  ))}
                </div>

                <div className="mobile-2-cols grid grid-cols-2 gap-2 pt-1 sm:flex sm:flex-wrap sm:gap-3">
                  {activeSallaProject?.liveUrl ? (
                    <a
                      className="btn-primary justify-center px-3 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm"
                      href={activeSallaProject.liveUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span className="truncate">{text('معاينة حية', 'Live demo')}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : null}
                  <Link
                    className="btn-secondary justify-center px-3 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm"
                    to={localizePath(activeSallaTrack.servicePath)}
                  >
                    <span className="truncate">{text('تفاصيل المسار', 'Explore track')}</span>
                    <ArrowUpLeft className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Seamless News-Style Social & Integrations Ticker */}
      <section aria-label={text('تكاملات القنوات والمنصات', 'Social & ecosystem integrations')} className="home-marquee relative overflow-hidden border-y border-white/10 bg-[#060d14] py-3.5 md:py-4">
        <div className="mx-auto flex max-w-[96rem] items-center gap-3 px-3 sm:px-6">
          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-3 py-1.5 text-xs font-extrabold text-teal-700 md:inline-flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>{text('تكاملات حية', 'Live Integrations')}</span>
          </div>

          <div className="notaq-ticker-viewport">
            <div className="notaq-ticker-track">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="notaq-ticker-group"
                  dir={isArabic ? 'rtl' : 'ltr'}
                >
                  {/* WhatsApp */}
                  <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-emerald-500/20 bg-white px-3.5 py-1.5 shadow-sm md:px-4 md:py-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                      <svg aria-hidden="true" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.93 11.93 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.5-8.42ZM12.06 21.84h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.87 9.87 0 0 1-1.52-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.92 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800 sm:text-sm">
                      {text('ربط فوري لطلبات واتساب للأعمال', 'Instant WhatsApp Business order flow')}
                    </span>
                  </span>

                  {/* Instagram */}
                  <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-pink-500/20 bg-white px-3.5 py-1.5 shadow-sm md:px-4 md:py-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f58529_0%,#dd2a7b_55%,#8134af_100%)] text-white shadow-sm">
                      <svg aria-hidden="true" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.1 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                      </svg>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800 sm:text-sm">
                      {text('تحويل زوار إنستجرام مباشرة للشراء', 'Turn Instagram visitors into buyers')}
                    </span>
                  </span>

                  {/* Facebook */}
                  <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-blue-500/20 bg-white px-3.5 py-1.5 shadow-sm md:px-4 md:py-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-sm">
                      <svg aria-hidden="true" className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M13.5 22v-8.25h2.77l.41-3.22H13.5V8.48c0-.93.26-1.56 1.6-1.56h1.7V4.04c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.36H7.37v3.22h2.79V22h3.34Z" />
                      </svg>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800 sm:text-sm">
                      {text('تكامل حملات فيسبوك وقياس التحويلات', 'Facebook Pixel & campaign tracking')}
                    </span>
                  </span>

                  {/* Google Search & SEO */}
                  <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-sky-500/20 bg-white px-3.5 py-1.5 shadow-sm md:px-4 md:py-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm">
                      <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.68-.22-2.47H12v4.68h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.56-5.17 3.56-8.83Z" />
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3a7.17 7.17 0 0 1-10.7-3.77H1.35v3.1A12 12 0 0 0 12 24Z" />
                        <path fill="#FBBC05" d="M5.36 14.33A7.2 7.2 0 0 1 5.36 9.67V6.57H1.35a12 12 0 0 0 0 10.86l4.01-3.1Z" />
                        <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.6 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.35 6.57l4.01 3.1A7.16 7.16 0 0 1 12 4.75Z" />
                      </svg>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800 sm:text-sm">
                      {text('سرعة عالية وتصدر نتائج بحث جوجل', 'Fast load speed & Google SEO')}
                    </span>
                  </span>

                  {/* TikTok */}
                  <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-slate-500/20 bg-white px-3.5 py-1.5 shadow-sm md:px-4 md:py-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-white shadow-sm">
                      <svg aria-hidden="true" className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.88-2.88c.31 0 .6.05.88.14V9.4a6.35 6.35 0 0 0-.88-.06 6.33 6.33 0 1 0 6.33 6.33V8.76a8.2 8.2 0 0 0 4.77 1.52V6.84c-.34 0-.68-.05-1-.15Z" />
                      </svg>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800 sm:text-sm">
                      {text('صفحات هبوط سريعة لحملات تيك توك', 'Fast landing pages for TikTok ads')}
                    </span>
                  </span>

                  {/* LinkedIn */}
                  <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-sky-700/20 bg-white px-3.5 py-1.5 shadow-sm md:px-4 md:py-2">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-sm">
                      <svg aria-hidden="true" className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.13-1.67-4.58-3.9-4.58-1.8 0-2.6.99-3.05 1.68V8.5h-3.38c.04.95 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1.01 1.85 2.49V19.5h3.38v-6.48h-.27Z" />
                      </svg>
                    </span>
                    <span className="whitespace-nowrap text-xs font-bold text-slate-800 sm:text-sm">
                      {text('واجهات أعمال مقنعة لشركاء لينكدإن', 'Executive B2B trust presence')}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageImageShowcaseSection showcase={pageImageShowcases.home} />

      {/* CORPORATE TRUST SYSTEM */}
      <section className="section-shell relative overflow-hidden py-14 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div className="grid items-center gap-3 sm:grid-cols-[2fr_1fr] sm:gap-5 lg:grid-cols-1">
              <SectionTitle
                description={text(
                  'هنا تجد ما تحتاجه لاتخاذ قرارك بهدوء: قيمة واضحة، أدلة ثقة، وخطوة تالية مفهومة بدون ارتباك.',
                  'Here you find what you need to decide with confidence: clear value, trust proof, and an obvious next step without confusion.',
                )}
                kicker={text('مسار واضح لاتخاذ القرار', 'Clear Decision Path')}
                title={text('افهم القيمة بسرعة، ثم اختر خطوتك التالية بثقة', 'Understand the value quickly, then choose your next step with confidence')}
              />
              <HomePhoto scene={2} className="w-full h-28 rounded-2xl sm:h-44 lg:h-28" />
            </div>
            <div className="mobile-2-cols grid grid-cols-2 gap-3 md:grid-cols-4">
              {trustSignals.map((signal, index) => {
                const TrustIcon = trustSignalIcons[index % trustSignalIcons.length];
                return (
                  <motion.div
                    key={signal.label.en}
                    initial={{ opacity: 0.92, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                    className="surface-card rounded-[1.25rem] border border-white/10 bg-white/[0.035] p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.22)] md:rounded-[1.7rem] md:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200/80 md:text-xs">{signal.value}</p>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-teal-500/15 text-teal-500">
                        <TrustIcon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-[0.98rem] font-bold leading-6 text-white md:text-lg">
                      {text(signal.label.ar, signal.label.en)}
                    </h3>
                    <p className="mt-1.5 text-[11px] leading-5 text-slate-500 md:text-sm md:leading-6">
                      {text(signal.note.ar, signal.note.en)}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mobile-2-cols mt-8 grid grid-cols-2 gap-3 md:mt-12 md:gap-4 lg:grid-cols-3">
            {companyCapabilities.map((capability, index) => {
              const CapabilityIcon = capabilityIcons[index % capabilityIcons.length];
              const isBentoLead = index === 0;
              return (
                <motion.article
                  key={capability.title.en}
                  initial={shouldReduceMotion ? false : { opacity: 0.94, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(index * 0.04, 0.2), duration: 0.32 }}
                  whileHover={{ y: -5 }}
                  className={`surface-card group relative overflow-hidden rounded-[1.3rem] border border-white/10 bg-gradient-to-br ${capability.tone} p-3.5 transition-colors hover:border-teal-400/35 sm:p-5 md:rounded-[2rem] md:p-6 ${
                    isBentoLead ? 'col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-600 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11 sm:rounded-2xl">
                      <CapabilityIcon className="h-5 w-5" />
                    </div>
                    {isBentoLead ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-teal-500/25 bg-teal-500/10 px-2.5 py-0.5 text-[10px] font-extrabold text-teal-700 sm:text-xs">
                        <Zap className="h-3 w-3 shrink-0" />
                        <span>{text('بنية مرنة وسرعة فائقة', 'High-Speed Bento Architecture')}</span>
                      </span>
                    ) : null}
                  </div>
                  <h3 className={`font-display font-bold leading-6 text-white ${isBentoLead ? 'text-base sm:text-xl md:text-2xl' : 'text-sm sm:text-lg md:text-xl'}`}>
                    {text(capability.title.ar, capability.title.en)}
                  </h3>
                  <p className="mt-2 text-[11px] leading-5 text-slate-300 sm:text-sm sm:leading-6">
                    {text(capability.description.ar, capability.description.en)}
                  </p>
                  <p className="mt-3.5 border-t border-white/10 pt-3 text-[11px] leading-5 text-slate-500 sm:mt-5 sm:pt-4 sm:text-xs sm:leading-6 md:text-sm">
                    {text(capability.proof.ar, capability.proof.en)}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Agency Developers Break Section (Generated Image + Interactive Blob) */}
      <section className="home-team-section relative flex w-full items-center justify-center overflow-hidden">
        <div className="home-team-frame absolute inset-0 z-0">
          <motion.img loading="lazy" decoding="async"
            initial={{ scale: 1.04 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            src={enrichmentMediaById['team-planning'].src}
            alt={enrichmentMediaById['team-planning'].alt[lang]}
            width={1600}
            height={1067}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6">
          <motion.div 
            initial={{ opacity: 0.92, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="home-team-message theme-on-media relative mx-auto max-w-5xl px-2"
          >
            <h2 className="mb-4 flex flex-col items-center gap-4 font-display text-3xl font-black leading-tight text-white drop-shadow-[0_8px_28px_rgba(0,0,0,0.8)] sm:text-4xl md:mb-6 md:text-6xl">
              <span className="home-team-mark">WE DELIVER</span>
              {text('فريق عمل متخصص بالكامل', 'A fully specialized team')}
            </h2>
            <p className="mx-auto max-w-3xl text-base font-semibold leading-8 text-slate-100 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] sm:text-xl md:text-2xl md:leading-10">
              {text('كل تفصيلة مدروسة لتوضيح شركتك أمام زوارها', 'Every detail is designed to clarify your company for its visitors')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section-shell relative py-16 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0.92, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring" }}
            className="space-y-8 md:space-y-10"
          >
            <SectionTitle
              description={text(
                'ابدأ بصناعة القصة الرقمية قبل كتابة الكود، حتى لا تكتفي واجهتك بالجمال، بل تعمل كطبقة مبيعات واضحة لصالحك طوال الـ 24 ساعة.',
                'Start by shaping the digital story before code so your interface does more than look good. It works like a clear sales layer for your brand around the clock.',
              )}
              kicker={text('من نحن', 'About us')}
              title={text(
                'اجعل حضور شركتك يجمع بين التميز البصري والوضوح التجاري',
                'Let your company presence combine standout visual quality with commercial clarity',
              )}
            />
            <motion.div
              initial={{ opacity: 0.92, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="home-stitch-note"
            >
              <img
                src="/images/notaq-stitch.webp"
                width={750} height={500} loading="lazy" decoding="async"
                alt={text('تفاصيل شعار نُطق المطرّز على قميص الفريق', 'Detail of the Notaq logo embroidered on a team polo')}
              />
              <p className="text-base leading-8 text-slate-300 md:text-lg md:leading-9">
                {text(
                  'من أول سكتش بصري إلى آخر لمسة داخل الواجهة نحافظ على الإيقاع البصري واضحًا ومقصودًا.',
                  'From the first visual sketch to the final interface detail, we keep the visual rhythm deliberate and easy to feel.',
                )}
              </p>
            </motion.div>
            <div className="flex flex-wrap gap-2.5 md:gap-3">
              {sectors.map((sector, idx) => {
                const SectorIcon = sector.icon;
                return (
                  <motion.span
                    key={sector.en}
                    initial={{ opacity: 0.92, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="pill cursor-pointer text-xs font-semibold shadow-[0_5px_15px_-5px_rgba(45,212,191,0.2)] transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/30 sm:text-sm"
                  >
                    <SectorIcon className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                    {text(sector.ar, sector.en)}
                  </motion.span>
                );
              })}
            </div>
                <Link className="btn-secondary group mt-2 text-base shadow-[0_5px_20px_rgba(255,255,255,0.05)] md:mt-4 md:text-lg" to={localizePath('/about')}>
              {text('اكتشف قصتنا بالكامل', 'Discover our full story')}
              <motion.span animate={{ x: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ArrowUpLeft className="h-5 w-5" />
              </motion.span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.92, scale: 0.85, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group"
          >
            <div className="mobile-ornament absolute -inset-6 rounded-[3.5rem] bg-gradient-to-tr from-cyan-500/30 to-violet-500/30 opacity-50 blur-3xl transition-opacity duration-700 group-hover:opacity-100 animate-pulse" />
            
            {/* Split Media (Video + Image layers) */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-[1.5px] border-white/20 shadow-2xl transition-colors duration-500 group-hover:border-cyan-400/40 md:rounded-[3.5rem]">
               {/* Main image */}
              <img loading="lazy" decoding="async"
                src={portfolioProfile.aboutImage} 
                alt="Creative Collaboration" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06090f]/90 via-transparent to-transparent opacity-80" />
              
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-card absolute bottom-4 left-4 right-4 z-20 rounded-[1.6rem] border-white/30 p-4 shadow-2xl backdrop-blur-2xl md:bottom-8 md:left-8 md:right-8 md:rounded-3xl md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-500 p-3 text-[#06090f] shadow-[0_0_30px_rgba(45,212,191,0.6)] md:p-4">
                      <BadgeCheck className="h-6 w-6 md:h-8 md:w-8" />
                    </div>
                    <div>
                      <p className="text-base font-bold text-white md:text-xl">{text('عزم لا يلين تجاه الجودة', 'Relentless commitment to quality')}</p>
                      <p className="mt-1 font-display text-[10px] font-medium tracking-[0.22em] text-cyan-300 sm:text-xs">WORLD-CLASS EXECUTION</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* NOTAQ VS TRADITIONAL — Side-by-Side Comparison         */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative overflow-hidden py-10 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/10 via-transparent to-cyan-900/10 pointer-events-none" />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <p className="section-kicker mx-auto mb-4">{text('لماذا نُطق؟', 'Why Notaq?')}</p>
            <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
              {text('نُطق مقابل ', 'Notaq vs ')}
              <span className="text-slate-500">{text('وكالات التصميم التقليدية', 'traditional design agencies')}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-400 md:mt-5 md:text-lg md:leading-9">
              {text(
                'ليس مجرد كلام؛ إليك مقارنة مباشرة بالمعايير التي تهم قرار شركتك فعلاً.',
                'Not just words. Here is a direct comparison around the standards your company decision actually needs.',
              )}
            </p>
          </div>
          <div className="glass-card rounded-3xl md:rounded-[3rem] border border-white/8 overflow-hidden">
            {/* Mobile: Stacked cards, Desktop: Table */}
            <div className="hidden md:grid grid-cols-3 bg-white/[0.03]">
              <div className="p-4 md:p-6 text-slate-500 text-xs md:text-sm font-bold uppercase tracking-widest border-b border-white/5">
                {text('المعيار', 'Criteria')}
              </div>
              <div className="p-6 text-center border-b border-white/5 border-x border-white/5">
                <span className="bg-gradient-to-r from-cyan-400 to-teal-400 text-[#06090f] px-4 py-1.5 rounded-full text-sm font-black">
                  ⚡ {text('نُطق', 'Notaq')}
                </span>
              </div>
              <div className="p-6 text-center border-b border-white/5">
                <span className="text-slate-500 text-sm font-semibold">{text('وكالة تقليدية', 'Traditional agency')}</span>
              </div>
            </div>
            {/* Mobile: compact 2-column comparison cards */}
            <div className="mobile-2-cols grid grid-cols-2 gap-2.5 p-2.5 md:hidden">
              {comparisonRows.map((row) => (
                <div
                  key={`${row.criteriaEn}-mob`}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 transition-colors"
                >
                  <p className="text-xs font-bold leading-snug text-white">{text(row.criteriaAr, row.criteriaEn)}</p>
                  <div className="mt-2.5 space-y-1.5">
                    <span className="inline-flex w-full items-center gap-1 rounded-xl border border-teal-500/25 bg-teal-500/12 px-2.5 py-1.5 text-[11px] font-bold text-teal-700">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span className="truncate">{text(row.notaqAr, row.notaqEn)}</span>
                    </span>
                    <p className="px-1 text-[10px] leading-4 text-slate-500">
                      {text('تقليدي:', 'Other:')} {text(row.tradAr, row.tradEn)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {/* Desktop Layout */}
            {comparisonRows.map((row, i) => (
              <motion.div
                key={row.criteriaEn}
                initial={shouldReduceMotion ? false : { opacity: 0.94 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: Math.min(i * 0.03, 0.15), duration: 0.25 }}
                className="hidden md:block"
              >
                <div className="grid grid-cols-3 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors group">
                  <div className="p-5 text-slate-300 text-sm font-medium flex items-center">{text(row.criteriaAr, row.criteriaEn)}</div>
                  <div className="p-5 text-center border-x border-white/5 flex items-center justify-center">
                    <span className="text-cyan-400 font-bold text-sm bg-cyan-400/10 px-3 py-1 rounded-full">
                      ⚡ {text(row.notaqAr, row.notaqEn)}
                    </span>
                  </div>
                  <div className="p-5 text-center flex items-center justify-center">
                    <span className="text-slate-500 text-sm">{text(row.tradAr, row.tradEn)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      <NewImageStories />

      {/* SERVICES SECTION */}
      <section id="services" className="section-shell py-16 md:py-32 relative overflow-hidden">
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="mb-8 flex flex-col gap-4 md:mb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="rounded-[2rem] border border-white/10 bg-[#06090f]/50 p-5 shadow-2xl backdrop-blur-md md:p-8 lg:max-w-2xl lg:rounded-[2.5rem]">
              <SectionTitle
                description={text(
                  'نقدم باقة خدمات رقمية متكاملة مصممة خصيصاً للارتقاء بصورة علامتك التجارية، ونسخها بقوة في ذاكرة عملائك.',
                  'We offer a full digital service stack crafted to elevate your brand image and make it memorable for the right audience.',
                )}
                kicker={text('خدماتنا', 'Services')}
                title={text('حلول مبتكرة تبني الثقة وتقود للنجاح المؤكد', 'Innovative solutions that build trust and drive growth')}
              />
            </div>
            <div className="home-wireframe-note">
              <img
                src="/images/notaq-wireframe.webp"
                width={750} height={500} loading="lazy" decoding="async"
                alt={text('رسم أولي لتوزيع عناصر واجهة الموقع على الورق', 'Sketching a website layout on paper')}
              />
              <Link className="btn-secondary group text-base shadow-[0_0_20px_rgba(45,212,191,0.15)] md:text-lg" to={localizePath('/services')}>
                {text('تصفح كافة الخدمات', 'Browse all services')}
                <motion.span whileHover={{ scale: 1.2 }} className="bg-white/10 p-2 rounded-full border border-white/20">
                  <ArrowUpLeft className="h-5 w-5" />
                </motion.span>
              </Link>
            </div>
          </div>

          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:hidden">
            {services.map((service, index) => renderHomeServiceCard(service, index))}
          </div>
          <div className="hidden gap-5 md:grid md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => renderHomeServiceCard(service, index))}
          </div>
        </div>
      </section>


      {/* SERVICE PACKAGES — Clear buying paths */}
      <section className="section-shell relative py-14 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div className="grid gap-4">
              <SectionTitle
                description={text(
                  'بدل قائمة خدمات عامة، ترى مسارات واضحة حسب نوع احتياج شركتك وحجم القرار المطلوب.',
                  'Instead of a generic service list, you see clear paths based on your company need and decision depth.',
                )}
                kicker={text('مسارات تنفيذ واضحة', 'Clear Delivery Tracks')}
                title={text('اختر شكل الحضور الذي تحتاجه شركتك', 'Choose the presence your company needs')}
              />
              <HomePhoto scene={9} className="w-full h-28 sm:h-40 rounded-2xl" />
            </div>
            <div className="decision-path-panel rounded-[1.6rem] border border-white/10 bg-white/[0.035] p-5 md:rounded-[2.2rem] md:p-7">
              <p className="text-sm font-bold text-foreground">{text('رحلة الزائر', 'Visitor Journey')}</p>
              <div className="decision-path-grid mobile-2-cols mt-4 grid grid-cols-2 gap-2.5 md:mt-5 md:gap-3 sm:grid-cols-2">
                {clientJourney.map((step) => (
                  <div key={step.phase} className="decision-path-step rounded-[1rem] border border-white/8 bg-[#06090f]/55 p-3 md:rounded-[1.1rem] md:p-4">
                    <div className="flex items-center gap-2 md:gap-3">
                      <span dir="ltr" className="shrink-0 whitespace-nowrap font-display text-sm font-black text-cyan-300 md:text-lg">{step.phase}</span>
                      <h3 className="text-xs font-bold text-white md:text-sm">{text(step.title.ar, step.title.en)}</h3>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-5 text-slate-400 md:mt-2 md:text-xs md:leading-6">{text(step.handoff.ar, step.handoff.en)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 lg:grid-cols-3 md:gap-4">
            {servicePackages.map((pack, index) => {
              const PackIcon = [Building2, ShoppingCart, BrainCircuit][index % 3] ?? Rocket;
              const isHighlightedPack = index === 1;
              return (
                <motion.article
                  key={pack.name.en}
                  initial={shouldReduceMotion ? false : { opacity: 0.94, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(index * 0.06, 0.2), duration: 0.32 }}
                  className={`relative flex flex-col overflow-hidden rounded-[1.2rem] border bg-gradient-to-br ${pack.accent} p-3.5 transition-all hover:border-teal-400/45 md:rounded-[2.2rem] md:p-7 ${
                    isHighlightedPack ? 'border-teal-400/50 shadow-[0_20px_50px_-30px_rgba(20,184,166,0.45)]' : 'border-white/10'
                  }`}
                >
                  <div className="mb-2.5 flex items-center justify-between gap-2 md:mb-4">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-teal-500/20 bg-teal-500/10 text-teal-600 md:h-11 md:w-11 md:rounded-2xl">
                      <PackIcon className="h-4 w-4 md:h-5 md:w-5" />
                    </div>
                    {isHighlightedPack ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm md:text-xs">
                        <Sparkles className="h-3 w-3" />
                        <span>{text('الأكثر مرونة', 'Most Flexible')}</span>
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 md:text-[11px] md:tracking-[0.2em]">
                    {text('مناسب لـ', 'Best for')}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-300 md:mt-2 md:text-sm md:leading-7">{text(pack.bestFor.ar, pack.bestFor.en)}</p>
                  <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-white md:mt-4 md:text-2xl md:leading-9">
                    {text(pack.name.ar, pack.name.en)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400 md:mt-3 md:text-sm md:leading-7">{text(pack.promise.ar, pack.promise.en)}</p>
                  <div className="mt-3 space-y-1.5 border-t border-white/10 pt-2.5 md:mt-6 md:space-y-2 md:pt-5">
                    {pack.deliverables.map((deliverable) => (
                      <div key={deliverable.en} className="flex items-start gap-1.5 text-[11px] leading-4 text-slate-300 md:gap-2 md:text-sm md:leading-6">
                        <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-500 md:h-4 md:w-4" />
                        <span>{text(deliverable.ar, deliverable.en)}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    className={`mt-auto inline-flex min-h-9 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[11px] font-bold transition-all md:mt-6 md:min-h-11 md:text-sm ${
                      isHighlightedPack
                        ? 'btn-primary w-full'
                        : 'btn-secondary w-full'
                    }`}
                    to={localizePath('/contact/brief')}
                  >
                    <span>{text('اطلب هذا المسار', 'Start this track')}</span>
                    <ArrowUpLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>




      {/* ═══════════════════════════════════════════════════════ */}
      {/* CLIENT WINS — Animated Numbers Bar                     */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="relative py-14 md:py-24 border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/10 via-transparent to-violet-900/10 pointer-events-none" />
        <div className="section-shell mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <p className="section-kicker mx-auto mb-4">Proven Impact</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">{text('أرقام تتحدث بدلاً عنا', 'Numbers that speak for us')}</h2>
          </div>
          <div className="grid grid-cols-2 mobile-2-cols gap-0 overflow-hidden rounded-[1.5rem] border border-white/5 md:hidden">
            {impactStats.map((stat, index) => renderImpactStatCard(stat, index))}
          </div>
          <div className="relative hidden gap-0 divide-y divide-white/5 md:grid md:grid-cols-4 md:divide-y-0">
            <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent md:block" />
            {impactStats.map((stat, index) => renderImpactStatCard(stat, index))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* HORIZONTAL PROCESS CARDS — Deep Dive Info               */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell process-sequence py-10 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid items-center gap-4 md:grid-cols-[1fr_2fr] md:gap-8">
            <HomePhoto scene={7} className="h-32 w-full rounded-2xl md:h-44 md:rounded-3xl" />
            <div className="grid gap-3">
              <div>
                <p className="section-kicker mb-4">{text('منهجية العمل', 'How We Work')}</p>
                <h2 className="font-display text-4xl md:text-5xl font-bold text-white">
                  {text('الطريق من فكرة إلى منصة حية', 'The path from an idea to a live platform')}
                </h2>
              </div>
              <p className="text-slate-500 text-base leading-8">
                {text(
                  'عملية مجربة ومدروسة تضمن تقليل الوقت الضائع وزيادة جودة المخرجات.',
                  'A proven process designed to reduce wasted time and raise the quality of every delivery.',
                )}
              </p>
            </div>
          </div>

          <div className="mobile-2-cols decision-path-grid grid grid-cols-2 gap-2.5 md:hidden">
            {processCards.map((step, index) => renderProcessStepCard(step, index))}
          </div>
          <div className="decision-path-grid hidden gap-6 md:grid md:grid-cols-2 xl:grid-cols-4">
            {processCards.map((step, index) => renderProcessStepCard(step, index))}
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section-shell selected-work-section py-14 md:py-24 relative">
        <div className="absolute right-0 top-1/4 w-1/3 h-1/2 bg-cyan-700/10 blur-[150px] rounded-full pointer-events-none -z-10" />
        <div className="mx-auto max-w-7xl">
          <div className="section-intro-bar mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="md:max-w-xl">
              <SectionTitle
                description={text(
                  'نماذج مختارة تم تنفيذها بدقة لتجمع بين جمالية التصميم المترف وقوة الأداء التقني.',
                  'Selected work crafted to combine premium visual design with serious technical performance.',
                )}
                kicker={text('الأعمال السابقة', 'Selected work')}
                title={text('مشاريع ومواقع تجسد إمكانياتنا العالية وحلولنا الفنية', 'Projects that showcase our creative and technical range')}
              />
            </div>
                <Link className="btn-secondary text-lg group" to={localizePath('/projects')}>
              {text('استكشف المعرض بالكامل', 'Explore the full showcase')}
              <ArrowUpLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:hidden">
            {mobileShowcaseProjects.map((project) => (
              <ProjectCard key={project.slug} emphasis={project.featured ? 'latest' : 'default'} linkMode="live" project={project} />
            ))}
          </div>
          <Link className="btn-primary mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 md:hidden" to={localizePath('/projects')}>
            {text('عرض أحدث المشاريع', 'View latest projects')}
            <ArrowUpLeft className="h-4 w-4" />
          </Link>
          <div className="hidden gap-6 md:grid md:grid-cols-2 xl:grid-cols-4 xl:gap-6">
            {showcaseProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0.92, scale: 0.95, y: 8 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <ProjectCard emphasis={project.featured ? 'latest' : 'default'} linkMode="live" project={project} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION WITH MEGA BACKGROUND */}
      <section id="contact" className="section-shell pb-14 pt-12 md:pb-24 md:pt-16 relative">
        <motion.div 
          initial={{ opacity: 0.92, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="contact-media-panel theme-on-media relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/20 bg-[#06090f] p-5 shadow-[0_50px_150px_-50px_rgba(45,212,191,0.5)] backdrop-blur-3xl md:rounded-[3rem] md:p-12 lg:p-16"
        >
          {/* Detailed Image/Video Content for Contact Section */}
          <div className="absolute inset-0 z-0">
             <img loading="lazy" decoding="async" src={premiumDashboardImg} alt="Premium dashboard" className="scroll-parallax-media h-full w-full scale-105 object-cover opacity-20" />
             <div className="absolute inset-0 bg-gradient-to-tr from-[#04080d]/[0.98] via-[#07111c]/[0.92] to-[#07111c]/[0.78]" />
             <div className="absolute inset-0 bg-[#02060b]/20" />
          </div>

          <div className="mobile-ornament absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-cyan-500/30 blur-[150px] -mr-[300px] -mt-[300px] mix-blend-screen pointer-events-none animate-pulse" />
          <div className="mobile-ornament absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-violet-600/30 blur-[120px] -ml-[250px] -mb-[250px] mix-blend-screen pointer-events-none" />

          <div className="relative z-10 grid items-center gap-8 md:gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="contact-copy-panel space-y-6 rounded-[1.5rem] border border-white/10 bg-[#06111c]/80 p-5 shadow-2xl backdrop-blur-md md:space-y-8 md:rounded-[2.2rem] md:p-8 lg:p-10">
              <motion.div
                initial={{ opacity: 0.92, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="home-contact-kicker"
              >
                {text('تواصل معنا اليوم', 'Talk to us today')}
              </motion.div>
              <motion.h2
                initial={{ opacity: 0.92, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-[1.9rem] font-black leading-snug text-white sm:text-4xl md:text-6xl"
              >
                {text('الانطباعات العظيمة', 'Great first impressions')} <br />
                <span className="home-contact-accent">
                  {text('تُصنع، ولا تحدث صدفة.', 'are designed, never accidental.')}
                </span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0.92, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flow-root max-w-2xl text-base font-semibold leading-8 text-slate-100 md:text-xl md:leading-9"
              >
                <img
                  className="home-support-photo"
                  src="/images/notaq-support.webp"
                  width={750} height={500} loading="lazy" decoding="async"
                  alt={text('سماعة المكالمات على مكتب فريق التواصل في نُطق', 'Headset at the Notaq customer support desk')}
                />
                {text(
                  'فريق نُطق جاهز لمناقشة احتياج شركتك وتحديد المسار الذي يجعل واجهتها أوضح وأسهل في قرار التواصل.',
                  'Notaq is ready to discuss your company need and define the path that makes its interface clearer and easier to contact.',
                )}
              </motion.p>

              <motion.div
                initial={{ opacity: 0.92, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="home-contact-actions grid grid-cols-2 gap-2.5 pt-3 sm:flex sm:flex-wrap md:gap-5 md:pt-4"
              >
              <Link className="btn-primary group w-full justify-center px-3 py-3 text-xs shadow-[0_15px_40px_rgba(45,212,191,0.5)] hover:shadow-[0_20px_60px_rgba(45,212,191,0.7)] sm:w-auto sm:text-base md:px-10 md:py-5 md:text-xl" to={localizePath('/contact')}>
                  <span>{text('ناقش احتياج شركتك', 'Discuss your company need')}</span>
                  <ArrowUpLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-1 md:h-6 md:w-6" />
                </Link>
                <a className="btn-secondary contact-direct-btn group flex w-full items-center justify-center gap-2 px-3 py-3 text-xs sm:w-auto sm:gap-3 sm:text-sm md:px-8 md:py-4 md:text-lg" href={`mailto:${portfolioProfile.email}`}>
                  <motion.span whileHover={{ rotate: 15 }} className="contact-direct-btn-icon inline-flex rounded-full border border-teal-500/30 bg-teal-500/15 p-1.5 shadow-inner transition-colors sm:p-2 md:p-2.5">
                    <Mail className="h-4 w-4 md:h-5 md:w-5" />
                  </motion.span>
                  <span>{text('راسلنا مباشرة', 'Email us directly')}</span>
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
              className="contact-why-card relative space-y-6 overflow-hidden rounded-[1.75rem] border border-cyan-300/45 bg-[#06111c]/95 p-5 group shadow-[0_0_80px_rgba(45,212,191,0.15)] backdrop-blur-2xl md:rounded-[2.25rem] md:p-9 md:space-y-8"
            >

              <div
                className={`absolute top-0 w-32 h-1.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70 shadow-[0_0_20px_cyan] ${
                  isArabic ? 'right-10' : 'left-10'
                }`}
              />

              <div className="relative z-10">
                 <h3 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-white drop-shadow-lg md:mb-8 md:gap-4 md:text-3xl">
                   <div className="rounded-2xl border border-violet-500/30 bg-violet-500/20 p-2.5 backdrop-blur-md md:p-3">
                     <BrainCircuit className="h-6 w-6 text-violet-300 md:h-8 md:w-8" />
                   </div>
                   {text('لماذا نُطق؟', 'Why Notaq?')}
                 </h3>
                 <p className="mb-7 text-base leading-8 text-slate-300 md:text-lg md:leading-9">
                   {text(
                     'التنفيذ عندنا لا يتوقف عند الشكل فقط، بل يدخل مباشرة في مسار بناء واضح يُسرّع التسليم ويحافظ على نظافة الكود.',
                     'Our process does not stop at visuals. It moves directly into a clear build path that speeds delivery and keeps the codebase clean.',
                   )}
                 </p>
                  <ul className="grid gap-3 md:gap-4">
                   {contactReasons.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0.92, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ delay: 0.15 + idx * 0.12, duration: 0.5 }}
                        className="contact-why-item flex items-center gap-3 rounded-2xl border border-white/15 bg-[#0a1a28]/95 px-4 py-3.5 text-base font-bold leading-relaxed text-white shadow-[0_10px_24px_-20px_rgba(0,0,0,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-300/70 hover:bg-[#0d2333] md:gap-4 md:px-5 md:py-4 md:text-lg"
                      >
                        <BadgeCheck className="h-6 w-6 shrink-0 text-cyan-400 md:h-7 md:w-7" />
                        <span>{text(item.ar, item.en)}</span>
                      </motion.li>
                   ))}
                 </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* SUCCESS STORIES — In-Depth Case Studies                */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative overflow-hidden py-10 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/5 via-transparent to-violet-900/5 pointer-events-none" />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="home-photo-heading mb-8 grid items-center gap-4 sm:grid-cols-[1.4fr_1fr] md:gap-8">
            <div className="text-center sm:text-start">
              <p className="section-kicker mx-auto mb-4 sm:mx-0">{text('حالات النجاح', 'Success Stories')}</p>
              <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
                {text('مشاريع حقيقية،', 'Real projects,')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                  {text('نتائج حقيقية', 'real impact')}
                </span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg mt-4 md:mt-6 max-w-2xl mx-auto leading-8 sm:mx-0">
                {text(
                  'اطّلع على كيف ساعدنا شركات مختلفة في تحقيق أهدافها الرقمية والوصول إلى نتائج استثنائية.',
                  'See how we helped diverse companies achieve their digital goals and exceptional results.',
                )}
              </p>
            </div>
            <HomePhoto scene={12} className="w-full h-36 rounded-2xl sm:h-56 md:rounded-3xl" />
          </div>
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-5">
            {successStories.map((story, index) => {
              const StoryIcon = story.icon;
              return (
                <motion.div
                  key={story.titleEn}
                  initial={shouldReduceMotion ? false : { opacity: 0.94, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: Math.min(index * 0.05, 0.2), duration: 0.3 }}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-[1.2rem] border border-white/8 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-3 backdrop-blur-lg transition-all md:rounded-[2.5rem] md:p-8"
                >
                  <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent via-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${story.colorEn} opacity-5 group-hover:opacity-15 blur-3xl transition-opacity duration-500`} />

                  <div className="relative z-10 space-y-2.5 md:space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${story.colorEn} shadow-lg md:h-14 md:w-14 md:rounded-2xl`}>
                        <StoryIcon className="h-4 w-4 text-white md:h-7 md:w-7" />
                      </div>
                      <span className="inline-flex rounded-full bg-cyan-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300 border border-cyan-400/20 md:px-2.5 md:py-1 md:text-[11px] md:tracking-widest">
                        {text(story.categoryAr, story.categoryEn)}
                      </span>
                    </div>

                    <div className="space-y-1.5 md:space-y-2">
                      <h3 className="text-sm md:text-xl font-bold text-white leading-snug">{text(story.titleAr, story.titleEn)}</h3>
                      <p className="text-xs leading-5 text-slate-400 md:text-sm md:leading-6">{text(story.descAr, story.descEn)}</p>
                    </div>

                    <div className="border-t border-white/10 pt-2.5 space-y-1 md:pt-4 md:space-y-2">
                      <div className="flex items-center gap-1.5 md:gap-2">
                        <TrendingUp className="h-3.5 w-3.5 shrink-0 text-cyan-400 md:h-4 md:w-4" />
                        <p className="text-xs md:text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-400">
                          {text(story.resultAr, story.resultEn)}
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-500 md:text-xs">{text('المدة:', 'Timeline:')} {text(story.timelineAr, story.timelineEn)}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* CLIENT TESTIMONIALS — Rotating Quote Cards             */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative overflow-hidden py-10 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/5 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="home-workshop-note">
            <img
              src="/images/notaq-workshop.webp"
              width={750} height={500} loading="lazy" decoding="async"
              alt={text('ترتيب ملاحظات المشروع على لوح زجاجي خلال ورشة تصميم', 'Organizing project notes on a glass wall during a design workshop')}
            />
            <div>
              <p className="section-kicker mb-3">{text('ماذا يقولون عنّا', 'What clients say')}</p>
              <h2 className="font-display text-2xl font-bold text-white md:text-5xl">
                {text('شركاء نجاح، لا مجرد عملاء', 'Success partners, not just clients')}
              </h2>
            </div>
          </div>
          <div className="md:hidden">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ y: 6 }}
              key={mobileTestimonial.nameEn}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              {renderHomeTestimonialCard(mobileTestimonial, mobileTestimonialIndex, false)}
            </motion.div>

            {homeTestimonials.length > 1 ? (
              <div className="mt-3 flex items-center justify-between gap-2.5 rounded-[1.2rem] border border-white/8 bg-white/[0.03] px-2.5 py-2">
                <button
                  aria-label={isArabic ? 'الشهادة السابقة' : 'Previous testimonial'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors"
                  onClick={() => setMobileTestimonialIndex((current) => (current - 1 + homeTestimonials.length) % homeTestimonials.length)}
                  type="button"
                >
                  <TestimonialPrevIcon className="h-4 w-4" />
                </button>

                <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
                  {homeTestimonials.map((item, index) => (
                    <button
                      aria-label={`${isArabic ? 'انتقل إلى الشهادة' : 'Go to testimonial'} ${index + 1}`}
                      className={index === mobileTestimonialIndex ? 'h-2 w-5 rounded-full bg-cyan-300 transition-all' : 'h-2 w-2 rounded-full bg-white/20 transition-all'}
                      key={item.nameEn}
                      onClick={() => setMobileTestimonialIndex(index)}
                      type="button"
                    />
                  ))}
                </div>

                <button
                  aria-label={isArabic ? 'الشهادة التالية' : 'Next testimonial'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors"
                  onClick={() => setMobileTestimonialIndex((current) => (current + 1) % homeTestimonials.length)}
                  type="button"
                >
                  <TestimonialNextIcon className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
          <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-3">
            {homeTestimonials.map((item, index) => renderHomeTestimonialCard(item, index))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* REAL CLIENT RESULTS — Proven Impact with Metrics       */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative overflow-hidden py-10 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/5 via-transparent to-violet-900/5 pointer-events-none" />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <p className="section-kicker mx-auto mb-4">{text('النتائج الحقيقية', 'Real Results')}</p>
            <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
              {text('مقاييس قابلة للقياس', 'Measurable metrics')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                {text('على أرض الواقع', 'that matter')}
              </span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg mt-4 md:mt-6 max-w-2xl mx-auto leading-8">
              {text(
                'النتائج التي حققناها لعملائنا عبر مختلف الصناعات والقطاعات — أرقام حقيقية من تقارير حقيقية.',
                'Results we have delivered across various industries and sectors — real numbers from real reports.',
              )}
            </p>
          </div>
          <div className="mobile-2-cols grid grid-cols-2 gap-3 md:grid-cols-2 lg:grid-cols-4 md:gap-4">
            {clientResults.map((result, index) => {
              const ResultIcon = clientResultIcons[index % clientResultIcons.length];
              return (
                <motion.div
                  key={result.metricEn}
                  initial={{ opacity: 0.92, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="surface-card group relative overflow-hidden rounded-[1.6rem] border border-white/8 bg-gradient-to-br from-white/[0.03] to-transparent p-4 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/[0.05] hover:shadow-[0_20px_50px_rgba(45,212,191,0.15)] sm:p-5 md:rounded-[2rem] md:p-6"
                >
                  <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent via-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10 space-y-3 sm:space-y-4">
                    <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${result.iconBg} shadow-lg sm:h-12 sm:w-12 md:h-14 md:w-14`}>
                      <ResultIcon className="h-5 w-5 text-white sm:h-6 sm:w-6 md:h-7 md:w-7" />
                    </div>

                  <div>
                    <p className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-400 drop-shadow-sm mb-1">
                      {text(result.resultAr, result.resultEn)}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">
                      {text(result.metricAr, result.metricEn)}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <p className="text-sm font-bold text-white mb-1">{text(result.clientAr, result.clientEn)}</p>
                    <p className="text-xs leading-5 text-slate-400">{text(result.descAr, result.descEn)}</p>
                  </div>
                </div>
              </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* TEAM EXPERTISE — Meet The Specialists                 */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative py-10 md:py-20">
        <div className="absolute left-0 top-1/3 w-1/2 h-1/2 bg-violet-700/10 blur-[150px] rounded-full pointer-events-none -z-10" />
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 grid items-center gap-5 sm:grid-cols-[1fr_1.4fr] md:gap-10">
            <HomePhoto scene={28} className="w-full h-36 rounded-2xl sm:h-60 md:rounded-3xl" />
            <div className="text-center sm:text-start">
              <p className="section-kicker mx-auto mb-4 sm:mx-0">{text('الفريق', 'The Team')}</p>
              <h2 className="font-display text-3xl font-bold text-white md:text-5xl">
                {text('متخصصون في ', 'Specialists in')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                  {text('صناعة الحلول الرقمية', 'digital solutions')}
                </span>
              </h2>
              <p className="text-slate-400 text-base md:text-lg mt-4 md:mt-6 max-w-3xl mx-auto leading-8 sm:mx-0">
                {text(
                  'فريق متعدد التخصصات يجمع بين الخبرة التقنية العميقة والفهم الدقيق لاحتياجات السوق والعملاء.',
                  'A multidisciplinary team combining deep technical expertise with precise market understanding and audience needs.',
                )}
              </p>
            </div>
          </div>
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-4">
            {teamHighlights.map((team, index) => (
              <motion.div
                key={team.roleEn}
                initial={shouldReduceMotion ? false : { opacity: 0.94, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ delay: Math.min(index * 0.05, 0.2), duration: 0.3 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[1.2rem] border border-white/8 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-3 backdrop-blur-lg transition-all md:rounded-[2.5rem] md:p-8"
              >
                <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent via-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${team.colorEn} opacity-10 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />

                <div className="relative z-10 space-y-2.5 md:space-y-5">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${team.colorEn} shadow-lg md:h-16 md:w-16 md:rounded-2xl`}>
                    <Users className="h-5 w-5 text-white md:h-8 md:w-8" />
                  </div>

                  <div>
                    <p className="text-2xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-400 mb-1 md:mb-2">
                      {text(team.countAr, team.countEn)}
                    </p>
                    <h3 className="text-sm md:text-xl font-bold text-white mb-1 md:mb-2">{text(team.roleAr, team.roleEn)}</h3>
                    <p className="text-xs leading-5 text-slate-400 md:text-sm md:leading-6">{text(team.expertiseAr, team.expertiseEn)}</p>
                  </div>

                  <div className="h-1 w-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500 group-hover:w-12" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* KEY FEATURES — Interactive Feature Showcase            */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative overflow-hidden py-10 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-900/5 via-transparent to-cyan-900/5 pointer-events-none" />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="home-testing-note">
            <div>
              <p className="section-kicker mb-3">{text('المزايا الرئيسية', 'Key Features')}</p>
              <h2 className="font-display text-2xl font-bold text-white md:text-5xl">
                {text('أدوات قوية،', 'Powerful tools,')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">
                  {text('نتائج مثبتة', 'proven results')}
                </span>
              </h2>
            </div>
            <img
              src="/images/notaq-testing.webp"
              width={750} height={500} loading="lazy" decoding="async"
              alt={text('اختبار واجهة الموقع على الهاتف في مساحة عمل نُطق', 'Testing a mobile website at the Notaq workspace')}
            />
          </div>
          <div className="mobile-2-cols grid grid-cols-2 gap-2.5 md:grid-cols-2 lg:grid-cols-3 md:gap-4">
            {keyFeatures.map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <motion.div
                  key={feature.featureEn}
                  initial={{ opacity: 0.92, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group relative overflow-hidden rounded-[1.15rem] border border-white/8 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-3 backdrop-blur-md transition-all md:rounded-[2rem] md:p-6"
                >
                  <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent via-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 space-y-2.5 md:space-y-4">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400/20 to-violet-500/20 text-cyan-400 group-hover:from-cyan-400/40 group-hover:to-violet-500/40 transition-colors duration-300 md:h-12 md:w-12 md:rounded-xl">
                      <FeatureIcon className="h-4 w-4 md:h-6 md:w-6" />
                    </div>

                    <div>
                      <h3 className="font-display text-sm md:text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                        {text(feature.featureAr, feature.featureEn)}
                      </h3>
                      <p className="text-sm text-slate-400 leading-6 group-hover:text-slate-300 transition-colors">
                        {text(feature.descAr, feature.descEn)}
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {feature.benefits.map((benefit, idx) => (
                          <span
                            key={idx}
                            className="inline-flex text-[11px] font-medium px-2 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 group-hover:bg-cyan-400/20 group-hover:border-cyan-400/40 transition-colors"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell relative overflow-hidden py-14 md:py-28">
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            animate={{ x: [0, 28, 0], y: [0, -18, 0], opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-[8%] top-[14%] h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -24, 0], y: [0, 24, 0], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[8%] right-[10%] h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0.92, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:sticky lg:top-28"
          >
            <div className="home-proposal-note">
              <img
                src="/images/notaq-proposal.webp"
                width={750} height={500} loading="lazy" decoding="async"
                alt={text('نسخة مطبوعة من عرض مشروع نُطق', 'Printed Notaq project proposal')}
              />
              <div>
                <p className="section-kicker mb-3">{text('أسئلة قبل التعاقد', 'Pre-project questions')}</p>
                <h2 className="font-display text-2xl font-bold leading-tight text-white md:text-5xl">
                  {text('إجابات تقلل ترددك قبل التواصل', 'Answers that reduce hesitation before contact')}
                </h2>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 md:text-lg md:leading-9">
              {text(
                'كل سؤال وإجابته ظاهران مباشرة حتى تقرأ الصورة كاملة بدون خطوات إضافية.',
                'Every question and answer is visible upfront so you can read the full picture without extra steps.',
              )}
            </p>

            <div className="mobile-2-cols mt-6 grid grid-cols-3 gap-2">
              {frequentlyAskedQuestions.slice(0, 3).map((item, index) => {
                const visual = faqVisuals[index];
                const Icon = visual.icon;

                return (
                  <motion.div
                    key={item.category}
                    whileHover={{ y: -4, scale: 1.03 }}
                    className="group rounded-[1.25rem] border border-cyan-300/24 bg-cyan-300/[0.055] p-3 text-start transition-all"
                    aria-label={text(item.questionAr, item.questionEn)}
                  >
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-[1rem] bg-gradient-to-br ${visual.accent} text-white shadow-lg ${visual.glow}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="mt-2 block text-[10px] font-black uppercase tracking-[0.16em] text-slate-400 group-hover:text-cyan-300">
                      {item.category}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <div className="grid gap-3">
            {frequentlyAskedQuestions.map((item, index) => {
              const visual = faqVisuals[index] ?? faqVisuals[0];
              const Icon = visual.icon;
              const isActive = true;

              return (
                <motion.article
                  key={item.questionEn}
                  initial={{ opacity: 0.92, x: isArabic ? -24 : 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.055, duration: 0.45, ease: 'easeOut' }}
                  className={`group relative overflow-hidden rounded-[1.45rem] border transition-all duration-500 md:rounded-[2rem] ${
                    isActive
                      ? 'border-cyan-300/45 bg-white/[0.065] shadow-[0_28px_90px_-52px_rgba(45,212,191,0.65)]'
                      : 'border-white/8 bg-white/[0.025] hover:border-cyan-300/24 hover:bg-white/[0.04]'
                  }`}
                >
                  <motion.div
                    aria-hidden="true"
                    animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0.35, scale: 0.96 }}
                    className={`absolute inset-y-0 ${isArabic ? 'right-0' : 'left-0'} w-1 bg-gradient-to-b ${visual.accent}`}
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={isActive ? { x: ['-40%', '120%'] } : { x: '-45%' }}
                    transition={isActive ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } : undefined}
                    className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  />

                  <div className="relative z-10 flex w-full items-start gap-3 p-3.5 text-start md:gap-4 md:p-6">
                    <span className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.95rem] bg-gradient-to-br ${visual.accent} text-white shadow-xl ${visual.glow} md:mt-1 md:h-12 md:w-12 md:rounded-[1.15rem]`}>
                      <Icon className="h-4 w-4 md:h-5 md:w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-cyan-200">
                          {item.category}
                        </span>
                        <span className="shrink-0 whitespace-nowrap font-display text-xs font-black text-muted-foreground md:text-sm">
                          0{index + 1}
                        </span>
                      </span>
                      <span className="mt-3 block font-display text-lg font-bold leading-7 text-white md:text-2xl md:leading-9">
                        {text(item.questionAr, item.questionEn)}
                      </span>
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: 'easeInOut' }}
                        className="relative z-10 overflow-hidden"
                      >
                        <div className="mx-4 mb-4 rounded-[1.25rem] border border-white/8 bg-[#06090f]/35 p-4 md:mx-6 md:mb-6 md:p-5">
                          <div className="mb-3 flex items-center gap-2 text-xs font-bold text-cyan-300">
                            <HelpCircle className="h-4 w-4" />
                            {text('الإجابة المختصرة', 'Short answer')}
                          </div>
                          <p className="text-sm leading-8 text-slate-300 md:text-base md:leading-9">
                            {text(item.answerAr, item.answerEn)}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* INDUSTRIES BENTO — Sectors We Serve                   */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell pb-14 md:pb-24 relative">
        <div className="mx-auto max-w-7xl">
          <div className="home-photo-heading mb-8 grid items-center gap-4 sm:grid-cols-[1.6fr_1fr] md:gap-10">
            <div className="text-center sm:text-start">
              <p className="section-kicker mx-auto mb-4 sm:mx-0">{text('قطاعات نخدمها', 'Industries we serve')}</p>
              <h2 className="font-display text-2xl font-bold text-white md:text-5xl">
                {text('خبرة موزّعة عبر ', 'Experience across ')}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">6 {text('قطاعات', 'sectors')}</span>
              </h2>
              <p className="text-slate-400 text-base md:text-xl mt-4 md:mt-6 max-w-2xl mx-auto leading-8 sm:mx-0 md:leading-9">
                {text(
                  'لكل قطاع لغته البصرية وطريقته في التواصل مع جمهوره، لذلك تحتاج تجربة تناسب طبيعة سوقك من أول نظرة.',
                  'Every industry has its own visual language and communication tone, so your experience should fit your market from the first glance.',
                )}
              </p>
            </div>
            <HomePhoto scene={19} className="w-full h-32 rounded-2xl md:h-48 md:rounded-3xl" />
          </div>
          <div className="grid grid-cols-2 mobile-2-cols gap-3 md:hidden">
            {industries.map((industry, index) => renderIndustryCard(industry, index))}
          </div>
          <div className="hidden grid-cols-2 gap-3 md:grid md:grid-cols-3 md:gap-4 lg:grid-cols-6">
            {industries.map((industry, index) => renderIndustryCard(industry, index))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* EXPLORE MORE RESOURCES — Links to New Pages             */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="section-shell relative overflow-hidden py-10 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/5 via-transparent to-violet-900/5 pointer-events-none" />
        <div className="mx-auto max-w-7xl relative z-10">
          <div className="home-guides-note">
            <p className="section-kicker">{text('محتوى إضافي', 'More Resources')}</p>
            <h2 className="font-display text-2xl font-bold text-white md:text-5xl">
              {text('اكتشف المزيد عن عملنا', 'Explore More')}
            </h2>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl">
              {text(
                'قصص نجاح مفصلة، إحصائيات شاملة، ومعرض كامل لأعمالنا',
                'Detailed case studies, comprehensive statistics, and our complete portfolio gallery'
              )}
            </p>
            <img
              src="/images/notaq-guides.webp"
              width={750} height={500} loading="lazy" decoding="async"
              alt={text('مجموعة أدلة نُطق بأغلفة فيروزية', 'Notaq guidebooks with teal covers')}
            />
          </div>
          <div className="mobile-2-cols grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-6">
            {/* Case Studies Card */}
            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-transparent p-8 hover:border-cyan-400/50 transition-all"
            >
              <div className="absolute top-0 right-0 h-40 w-40 bg-cyan-400/10 rounded-full blur-3xl group-hover:bg-cyan-400/20 transition-colors" />
              <div className="relative z-10 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-cyan-400/20 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{text('دراسات الحالة', 'Case Studies')}</h3>
                  <p className="text-slate-400 mb-4">
                    {text(
                      'قصص تفصيلية عن كيفية تحويلنا للتحديات إلى نجاحات',
                      'Detailed stories of how we transformed challenges into success'
                    )}
                  </p>
                  <Link
                    to={localizePath('/case-studies')}
                    className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                  >
                    {text('اكتشف القصص', 'Explore stories')}
                    <ArrowUpLeft className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Statistics Card */}
            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent p-8 hover:border-violet-400/50 transition-all"
            >
              <div className="absolute top-0 right-0 h-40 w-40 bg-violet-400/10 rounded-full blur-3xl group-hover:bg-violet-400/20 transition-colors" />
              <div className="relative z-10 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-violet-400/20 flex items-center justify-center text-violet-400 group-hover:bg-violet-400 group-hover:text-black transition-all">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{text('لوحة الإحصائيات', 'Statistics Dashboard')}</h3>
                  <p className="text-slate-400 mb-4">
                    {text(
                      'أرقام وبيانات شاملة عن أدائنا ونتائجنا',
                      'Comprehensive metrics and performance data'
                    )}
                  </p>
                  <Link
                    to={localizePath('/stats')}
                    className="inline-flex items-center gap-2 text-violet-400 font-semibold hover:text-violet-300 transition-colors"
                  >
                    {text('شاهد الأرقام', 'View statistics')}
                    <ArrowUpLeft className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Gallery Card */}
            <motion.div
              initial={{ opacity: 0.92, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-rose-500/10 to-transparent p-8 hover:border-rose-400/50 transition-all"
            >
              <div className="absolute top-0 right-0 h-40 w-40 bg-rose-400/10 rounded-full blur-3xl group-hover:bg-rose-400/20 transition-colors" />
              <div className="relative z-10 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-rose-400/20 flex items-center justify-center text-rose-400 group-hover:bg-rose-400 group-hover:text-black transition-all">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{text('معرض الأعمال', 'Portfolio Gallery')}</h3>
                  <p className="text-slate-400 mb-4">
                    {text(
                      'استكشف صورنا وفيديوهاتنا من المشاريع',
                      'Explore our projects through photos and videos'
                    )}
                  </p>
                  <Link
                    to={localizePath('/projects')}
                    className="inline-flex items-center gap-2 text-rose-400 font-semibold hover:text-rose-300 transition-colors"
                  >
                    {text('شاهد أعمالنا', 'View our work')}
                    <ArrowUpLeft className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
