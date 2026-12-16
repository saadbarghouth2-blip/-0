import { serviceLibrary } from './serviceLibrary';
import { topicNotes } from './topicNotes';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface CompanyCapability {
  title: LocalizedText;
  description: LocalizedText;
  proof: LocalizedText;
  tone: string;
}

export interface TrustSignal {
  value: string;
  label: LocalizedText;
  note: LocalizedText;
}

export interface ServicePackage {
  name: LocalizedText;
  bestFor: LocalizedText;
  promise: LocalizedText;
  deliverables: LocalizedText[];
  accent: string;
}

export interface DeliveryArtifact {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ClientJourneyStep {
  phase: string;
  title: LocalizedText;
  description: LocalizedText;
  handoff: LocalizedText;
}

export interface IndustryUseCase {
  sector: LocalizedText;
  need: LocalizedText;
  solution: LocalizedText;
}

export interface CorporatePrinciple {
  title: LocalizedText;
  description: LocalizedText;
}

export interface NavGroupItem {
  label: LocalizedText;
  description: LocalizedText;
  to: string;
  badge?: LocalizedText;
}

export interface NavGroup {
  id: string;
  labelKey: string;
  fallbackLabel: LocalizedText;
  description: LocalizedText;
  mainTo: string;
  cta: LocalizedText;
  items: NavGroupItem[];
}

export interface DetailSection {
  title: LocalizedText;
  body: LocalizedText;
}

export interface DetailPageContent {
  slug: string;
  parentPath: string;
  parentLabel: LocalizedText;
  layoutVariant?: 'method' | 'service' | 'proof' | 'contact' | 'project' | 'editorial';
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  audience: LocalizedText;
  promise: LocalizedText;
  sections: DetailSection[];
  deliverables: LocalizedText[];
  useCases: LocalizedText[];
  cta: LocalizedText;
  accent: string;
  metrics?: Array<{
    value: string;
    label: LocalizedText;
  }>;
  faq?: Array<{
    question: LocalizedText;
    answer: LocalizedText;
  }>;
  insights?: DetailSection[];
  comparison?: Array<{
    before: LocalizedText;
    after: LocalizedText;
  }>;
  roadmap?: Array<{
    phase: string;
    title: LocalizedText;
    body: LocalizedText;
  }>;
  decisionMatrix?: Array<{
    label: LocalizedText;
    value: LocalizedText;
    note: LocalizedText;
  }>;
  scenarios?: Array<{
    title: LocalizedText;
    body: LocalizedText;
  }>;
  proofPoints?: Array<{
    title: LocalizedText;
    body: LocalizedText;
  }>;
  timeline?: Array<{
    phase: string;
    title: LocalizedText;
    body: LocalizedText;
    icon?: string;
    color?: string;
  }>;
  statsCounter?: Array<{
    number: string;
    label: LocalizedText;
    description: LocalizedText;
  }>;
  toolsDeliverables?: Array<{
    name: LocalizedText;
    description: LocalizedText;
    icon?: string;
    impact: LocalizedText;
  }>;
  testimonialSpotlight?: {
    quote: LocalizedText;
    author: LocalizedText;
    role: LocalizedText;
    avatar?: string;
    impact: LocalizedText;
  };
  checklist?: Array<{
    item: LocalizedText;
    details: LocalizedText;
  }>;
}

export type DetailWorldEnhancement = Pick<
  DetailPageContent,
  | 'metrics'
  | 'faq'
  | 'insights'
  | 'comparison'
  | 'roadmap'
  | 'decisionMatrix'
  | 'scenarios'
  | 'proofPoints'
  | 'timeline'
  | 'statsCounter'
  | 'toolsDeliverables'
  | 'testimonialSpotlight'
  | 'checklist'
>;

export interface ContactBriefContent {
  title: LocalizedText;
  summary: LocalizedText;
  fields: Array<{
    label: LocalizedText;
    hint: LocalizedText;
  }>;
  steps: DetailSection[];
}

export interface BlogCategoryPageContent {
  slug: string;
  label: LocalizedText;
  description: LocalizedText;
  categoryMatchers: string[];
  heroTitle: LocalizedText;
  heroLead: LocalizedText;
  metrics: Array<{
    value: string;
    label: LocalizedText;
  }>;
  pillars: Array<{
    stage: LocalizedText;
    title: LocalizedText;
    body: LocalizedText;
  }>;
  process: Array<{
    step: string;
    title: LocalizedText;
    body: LocalizedText;
  }>;
  deepDives: Array<{
    title: LocalizedText;
    body: LocalizedText;
  }>;
  faq: Array<{
    question: LocalizedText;
    answer: LocalizedText;
  }>;
  servicePath: string;
  serviceLabel: LocalizedText;
}

export const companyCapabilities: CompanyCapability[] = [
  {
    title: {
      ar: 'تفهم الرسالة قبل الشكل',
      en: 'Understand the message before the visuals',
    },
    description: {
      ar: 'من أول دقيقة تعرف ما يقدمه المكان، لماذا يهمك، وما الخطوة المناسبة لك بعدها.',
      en: 'From the first minute, you know what is offered, why it matters, and the right next step for you.',
    },
    proof: {
      ar: 'مناسب عندما تريد قرارًا أوضح بدون قراءة طويلة أو بحث متعب.',
      en: 'Useful when you want a clearer decision without long reading or tiring exploration.',
    },
    tone: 'from-cyan-400/18 via-sky-500/8 to-transparent',
  },
  {
    title: {
      ar: 'تشعر بالوضوح في كل تفصيلة',
      en: 'Feel clarity in every detail',
    },
    description: {
      ar: 'الحركة، التباعد، وضوح الكروت، وسرعة التفاعل تجعل رحلتك أسهل وتبني الثقة خطوة بخطوة.',
      en: 'Motion, spacing, card clarity, and interaction speed make your journey easier and build trust step by step.',
    },
    proof: {
      ar: 'كل جزء في الصفحة يساعدك تفهم أسرع بدل ما يزحم الشاشة.',
      en: 'Every part of the page helps you understand faster instead of crowding the screen.',
    },
    tone: 'from-emerald-400/16 via-teal-500/8 to-transparent',
  },
  {
    title: {
      ar: 'تجد مساحة تكبر مع احتياجك',
      en: 'Find room that grows with your needs',
    },
    description: {
      ar: 'تتنقل بين الخدمات، المقالات، دراسات الحالة، ومعارض الأعمال في بنية واضحة قابلة للتوسع.',
      en: 'You move through services, articles, case studies, and work galleries in a clear structure that can grow.',
    },
    proof: {
      ar: 'كلما زاد المحتوى، تظل الرحلة منظمة وسهلة المتابعة.',
      en: 'As the content grows, the journey stays organized and easy to follow.',
    },
    tone: 'from-amber-400/16 via-orange-500/8 to-transparent',
  },
];

export const trustSignals: TrustSignal[] = [
  {
    value: 'Clear path',
    label: { ar: 'تصل لما تحتاجه', en: 'Reach what you need' },
    note: { ar: 'تتعرف على الخدمات، الأعمال، وطريقة التواصل من مسار واحد واضح.', en: 'Explore services, work, and contact options through one clear path.' },
  },
  {
    value: 'Arabic-first',
    label: { ar: 'تقرأ بوضوح', en: 'Read with clarity' },
    note: { ar: 'صياغة عربية واتجاه مريح يساعدك تفهم العرض بدون ترجمة جامدة.', en: 'Arabic copy and flow that help you understand the offer without stiff translation.' },
  },
  {
    value: 'Search-ready',
    label: { ar: 'تجدنا أسرع', en: 'Find us faster' },
    note: { ar: 'صفحات منظمة تساعدك تصل للمعلومة من البحث أو التصفح مباشرة.', en: 'Organized pages help you reach information from search or browsing directly.' },
  },
  {
    value: 'After launch',
    label: { ar: 'تجربة لا تُترك وحدها', en: 'A cared-for experience' },
    note: { ar: 'متابعة وتحسينات تجعل التصفح أوضح وأكثر راحة مع الاستخدام.', en: 'Follow-up and refinements keep browsing clearer and more comfortable over time.' },
  },
];

export const servicePackages: ServicePackage[] = [
  {
    name: { ar: 'موقع شركة قيادي', en: 'Authority company website' },
    bestFor: { ar: 'الشركات التي تريد حضورًا رسميًا يشرح الخدمات ويقود للتواصل.', en: 'Companies that need a formal presence that explains services and drives inquiries.' },
    promise: { ar: 'موقع منظم يشبه شركة كبيرة من أول شاشة إلى صفحة التواصل.', en: 'A structured site that feels enterprise-grade from the first screen to contact.' },
    deliverables: [
      { ar: 'صفحات تعريف وخدمات منظمة', en: 'Organized company and service pages' },
      { ar: 'رسائل بيع واضحة ودعوات فعل', en: 'Clear sales messaging and calls to action' },
      { ar: 'SEO أساسي وتجهيز إطلاق', en: 'Basic SEO and launch setup' },
    ],
    accent: 'from-cyan-400/20 to-sky-500/5',
  },
  {
    name: { ar: 'منصة أو نظام خاص', en: 'Custom platform or system' },
    bestFor: { ar: 'الفرق التي تحتاج لوحة تحكم أو تجربة تشغيلية أو منتج تفاعلي.', en: 'Teams that need a dashboard, operational experience, or interactive product.' },
    promise: { ar: 'واجهة عملية تحوّل التعقيد الداخلي إلى تجربة سهلة ومقروءة.', en: 'A practical interface that turns internal complexity into a readable workflow.' },
    deliverables: [
      { ar: 'تدفقات استخدام وشاشات رئيسية', en: 'User flows and core screens' },
      { ar: 'مكونات قابلة لإعادة الاستخدام', en: 'Reusable interface components' },
      { ar: 'أساس قابل للتوسع', en: 'Scalable technical foundation' },
    ],
    accent: 'from-emerald-400/18 to-teal-500/5',
  },
  {
    name: { ar: 'تجربة بيع أو إطلاق', en: 'Launch or sales experience' },
    bestFor: { ar: 'منتج جديد، حملة، صفحة خدمة، أو عرض يحتاج إقناعًا سريعًا.', en: 'A new product, campaign, service page, or offer that needs fast persuasion.' },
    promise: { ar: 'صفحة مركزة تشرح القيمة وتقلل التردد قبل التواصل.', en: 'A focused page that explains value and reduces hesitation before contact.' },
    deliverables: [
      { ar: 'Hero قوي وسرد مزايا', en: 'Strong hero and value narrative' },
      { ar: 'دلائل ثقة وأسئلة شائعة', en: 'Trust signals and FAQs' },
      { ar: 'مسار تحويل واضح', en: 'Clear conversion path' },
    ],
    accent: 'from-amber-400/18 to-orange-500/5',
  },
];

export const deliveryArtifacts: DeliveryArtifact[] = [
  {
    title: { ar: 'خريطة الرسائل والمحتوى', en: 'Messaging and content map' },
    description: { ar: 'ترتيب ما يقال في كل قسم حتى لا يظهر الموقع كصفحات جميلة فقط.', en: 'A clear order for what each section says so the site is not only visually polished.' },
  },
  {
    title: { ar: 'نظام واجهة قابل للتكرار', en: 'Repeatable interface system' },
    description: { ar: 'مكونات وأقسام يمكن إعادة استخدامها في صفحات أخرى بدون فقدان التناسق.', en: 'Components and sections that can scale across pages without losing consistency.' },
  },
  {
    title: { ar: 'تجهيز إطلاق وتسليم', en: 'Launch and handoff setup' },
    description: { ar: 'تحسينات أداء، بيانات SEO، وروابط تواصل واضحة قبل النشر.', en: 'Performance refinements, SEO metadata, and clear contact routes before release.' },
  },
];

export const clientJourney: ClientJourneyStep[] = [
  {
    phase: '01',
    title: { ar: 'تشخيص تجاري سريع', en: 'Business diagnosis' },
    description: { ar: 'نحدد الجمهور، الاعتراضات، والرسالة التي يجب أن تصل قبل التصميم.', en: 'We define the audience, objections, and core message before design starts.' },
    handoff: { ar: 'ملخص أهداف واتجاه المحتوى', en: 'Goals and content direction brief' },
  },
  {
    phase: '02',
    title: { ar: 'هندسة التجربة', en: 'Experience architecture' },
    description: { ar: 'نرتب الأقسام، نقاط الثقة، ودعوات الفعل في مسار منطقي.', en: 'We organize sections, trust points, and calls to action into a logical journey.' },
    handoff: { ar: 'هيكل صفحات ومسار تحويل', en: 'Page structure and conversion path' },
  },
  {
    phase: '03',
    title: { ar: 'تصميم وبناء متوازي', en: 'Parallel design and build' },
    description: { ar: 'يتحول الاتجاه إلى واجهة حية مع مراجعات قصيرة وتحسينات مستمرة.', en: 'The direction becomes a live interface with short review loops and refinements.' },
    handoff: { ar: 'نسخة قابلة للمراجعة', en: 'Reviewable working build' },
  },
  {
    phase: '04',
    title: { ar: 'إطلاق وتحسين', en: 'Launch and refinement' },
    description: { ar: 'نراجع الأداء، الروابط، ووضوح الرسائل قبل وبعد النشر.', en: 'We check performance, links, and message clarity before and after publishing.' },
    handoff: { ar: 'موقع منشور وخطة متابعة', en: 'Published site and follow-up plan' },
  },
];

export const industryUseCases: IndustryUseCase[] = [
  {
    sector: { ar: 'شركات الخدمات', en: 'Service companies' },
    need: { ar: 'شرح عروض متعددة بدون تشتيت.', en: 'Explain multiple offers without confusion.' },
    solution: { ar: 'صفحات خدمات، مقارنة، أسئلة شائعة، وشهادات ثقة.', en: 'Service pages, comparisons, FAQs, and credibility proof.' },
  },
  {
    sector: { ar: 'التجارة الإلكترونية', en: 'E-commerce' },
    need: { ar: 'ثقة أسرع ومسار شراء أوضح.', en: 'Faster trust and clearer buying paths.' },
    solution: { ar: 'عرض منتجات منظم، مزايا، ضمانات، وسرعة تحميل.', en: 'Organized merchandising, benefits, guarantees, and speed.' },
  },
  {
    sector: { ar: 'التعليم والمنصات', en: 'Education and platforms' },
    need: { ar: 'تبسيط المحتوى والتفاعل.', en: 'Simplify content and interaction.' },
    solution: { ar: 'رحلات تعلم ولوحات تحكم وتجارب موبايل واضحة.', en: 'Learning journeys, dashboards, and clear mobile experiences.' },
  },
  {
    sector: { ar: 'الاستشارات والجهات المتخصصة', en: 'Consulting and specialized teams' },
    need: { ar: 'إظهار الخبرة دون لغة معقدة.', en: 'Show expertise without dense language.' },
    solution: { ar: 'دراسات حالة، منهجية عمل، ومحتوى قرار تنفيذي.', en: 'Case studies, process proof, and executive-level content.' },
  },
];

export const corporatePrinciples: CorporatePrinciple[] = [
  {
    title: { ar: 'الوضوح قبل الإبهار', en: 'Clarity before spectacle' },
    description: { ar: 'التفاصيل الكثيرة يجب أن تقود للفهم، لا أن تخفي الرسالة.', en: 'Rich detail should guide understanding, not bury the message.' },
  },
  {
    title: { ar: 'الثقة تُبنى على الأدلة', en: 'Trust is built through proof' },
    description: { ar: 'تظهر المشاريع، المنهجية، الأسئلة، والضمانات في أماكن تخدم قرار زائرك.', en: 'Projects, process, FAQs, and guarantees appear where they help your visitor decide.' },
  },
  {
    title: { ar: 'التوسع جزء من التصميم', en: 'Scalability is part of design' },
    description: { ar: 'الموقع الجيد لا ينتهي عند الإطلاق، بل يسمح بإضافة صفحات وخدمات لاحقًا.', en: 'A good site does not stop at launch; it allows more pages and services later.' },
  },
];

export const homeDetailPages: DetailPageContent[] = [
  {
    slug: 'visitor-journey',
    parentPath: '/home',
    parentLabel: { ar: 'الرئيسية', en: 'Home' },
    eyebrow: { ar: 'رحلة الزائر', en: 'Visitor Journey' },
    title: { ar: 'رحلة كاملة تجعل الزائر ينتقل من الفضول إلى طلب التواصل', en: 'A complete journey that moves visitors from curiosity to contact' },
    summary: { ar: 'هذه الصفحة تشرح كيف تُبنى الصفحة الرئيسية كمسار قرار: أول انطباع، فهم سريع، دليل ثقة، خدمات واضحة، ثم خطوة تواصل مريحة.', en: 'This page explains how a homepage becomes a decision path: first impression, quick understanding, trust proof, clear services, then a comfortable contact step.' },
    audience: { ar: 'لمن يريد أن يشعر زائره أن الموقع كبير ومنظم منذ أول دقيقة.', en: 'For anyone who wants visitors to feel the site is substantial and organized from the first minute.' },
    promise: { ar: 'كل قسم يقود لما بعده بحيث لا يضيع الزائر بين معلومات كثيرة بلا اتجاه.', en: 'Every section leads to the next so visitors do not get lost in rich information without direction.' },
    sections: [
      { title: { ar: 'أول انطباع محسوب', en: 'Calculated first impression' }, body: { ar: 'الزائر يرى فورًا من أنتم، ماذا تقدمون، ولماذا يستحق أن يكمل القراءة بدل الخروج.', en: 'Visitors immediately see who you are, what you offer, and why it is worth continuing instead of leaving.' } },
      { title: { ar: 'مسار فهم واضح', en: 'Clear understanding path' }, body: { ar: 'نرتب الخدمات، الأعمال، والأدلة بحيث تتحول الصفحة إلى جولة منظمة لا مجموعة أقسام متفرقة.', en: 'We order services, work, and proof so the page becomes an organized tour, not disconnected sections.' } },
      { title: { ar: 'نقطة تواصل طبيعية', en: 'Natural contact point' }, body: { ar: 'بعد أن يفهم الزائر القيمة ويرى الدليل، يصبح التواصل خطوة طبيعية لا قرارًا مفاجئًا.', en: 'After visitors understand value and see proof, contact becomes a natural step rather than a sudden ask.' } },
    ],
    deliverables: [{ ar: 'خريطة رحلة', en: 'Journey map' }, { ar: 'طبقات ثقة', en: 'Trust layers' }, { ar: 'دعوات فعل موزعة', en: 'Distributed CTAs' }],
    useCases: [{ ar: 'الصفحات الرئيسية', en: 'Homepages' }, { ar: 'مواقع الشركات', en: 'Company sites' }, { ar: 'إعادة ترتيب المحتوى', en: 'Content restructuring' }],
    cta: { ar: 'ناقش احتياج شركتك', en: 'Discuss your company need' },
    accent: 'from-cyan-400/18 via-white/[0.03] to-emerald-500/10',
    metrics: [
      { value: '5', label: { ar: 'محطات قرار داخل الرحلة', en: 'decision stations in the journey' } },
      { value: '3', label: { ar: 'طبقات ثقة قبل التواصل', en: 'trust layers before contact' } },
      { value: '1', label: { ar: 'مسار واضح للنهاية', en: 'clear path to the end' } },
    ],
  },
  {
    slug: 'pre-project-questions',
    parentPath: '/home',
    parentLabel: { ar: 'الرئيسية', en: 'Home' },
    eyebrow: { ar: 'أسئلة قبل التعاقد', en: 'Pre-project Questions' },
    title: { ar: 'إجابات كبيرة للأسئلة التي تمنع العميل من بدء المشروع', en: 'Large answers for the questions that block clients from starting' },
    summary: { ar: 'بدل أن تترك الزائر يسأل وحده عن الوقت، الدعم، الملكية، والنتيجة، نجعل هذه الأسئلة جزءًا من تجربة منظمة تبني الثقة.', en: 'Instead of leaving visitors alone with questions about timing, support, ownership, and outcomes, we turn those questions into an organized trust-building experience.' },
    audience: { ar: 'للشركات التي تريد تقليل التردد قبل أول رسالة.', en: 'For companies that want to reduce hesitation before the first message.' },
    promise: { ar: 'الزائر يجد إجابات واضحة قبل أن يضغط تواصل، فيبدأ الحديث بجديّة أكبر.', en: 'Visitors find clear answers before pressing contact, so the conversation starts with more seriousness.' },
    sections: [
      { title: { ar: 'التردد الطبيعي', en: 'Natural hesitation' }, body: { ar: 'العميل لا يرفض دائمًا، أحيانًا يحتاج أن يفهم ما سيحدث بعد التواصل وما الذي سيحصل عليه.', en: 'Clients do not always reject the offer; sometimes they need to understand what happens after contact and what they will receive.' } },
      { title: { ar: 'إجابات مرتبة', en: 'Organized answers' }, body: { ar: 'نرتب الأسئلة حسب رحلة القرار: قبل البداية، أثناء التنفيذ، وبعد الإطلاق.', en: 'We arrange questions by decision stage: before starting, during delivery, and after launch.' } },
      { title: { ar: 'ثقة قبل البيع', en: 'Trust before selling' }, body: { ar: 'الإجابة الجيدة لا تدافع، بل تطمئن وتوضح طريقة العمل وتفتح باب التواصل بثقة.', en: 'A good answer does not defend; it reassures, explains the workflow, and opens contact with confidence.' } },
    ],
    deliverables: [{ ar: 'FAQ عميق', en: 'Deep FAQ' }, { ar: 'رسائل طمأنة', en: 'Reassurance copy' }, { ar: 'خطوات ما بعد التواصل', en: 'Post-contact steps' }],
    useCases: [{ ar: 'صفحات البيع', en: 'Sales pages' }, { ar: 'صفحات التواصل', en: 'Contact pages' }, { ar: 'مواقع الخدمات', en: 'Service websites' }],
    cta: { ar: 'اسأل عن احتياج شركتك', en: 'Ask about your company need' },
    accent: 'from-amber-400/16 via-white/[0.03] to-cyan-500/10',
    metrics: [
      { value: '9+', label: { ar: 'أسئلة قرار متوقعة', en: 'expected decision questions' } },
      { value: '3', label: { ar: 'مراحل قبل وبعد الإطلاق', en: 'before and after launch stages' } },
      { value: '0', label: { ar: 'غموض في البداية', en: 'early ambiguity' } },
    ],
  },
];

export const aboutDetailPages: DetailPageContent[] = [
  {
    slug: 'story',
    parentPath: '/about',
    parentLabel: { ar: 'من نحن', en: 'About' },
    eyebrow: { ar: 'قصة نُطق', en: 'Notaq Story' },
    title: { ar: 'من فكرة حضور رقمي إلى طريقة عمل كاملة', en: 'From digital presence idea to a complete working method' },
    summary: { ar: 'هذه الصفحة تشرح كيف نفكر في بناء شركة رقمية تبدو واضحة، موثوقة، وقابلة للنمو من أول زيارة.', en: 'This page explains how we think about building a digital company presence that feels clear, trusted, and ready to grow from the first visit.' },
    audience: { ar: 'مناسبة لك إذا أردت فهم خلفية نُطق وطريقة التفكير قبل بدء المشروع.', en: 'For you if you want to understand Notaq’s background and thinking before starting.' },
    promise: { ar: 'حوّل موقع الشركة من بطاقة تعريف إلى أصل تجاري يساعد على الثقة والبيع.', en: 'Turn the company website from a profile card into a business asset that supports trust and sales.' },
    sections: [
      { title: { ar: 'البداية', en: 'The beginning' }, body: { ar: 'بدأت نُطق من ملاحظة بسيطة: أغلب المواقع العربية تبدو جميلة أحيانًا، لكنها لا تشرح القيمة بوضوح ولا تساعد الزائر على القرار.', en: 'Notaq started from a simple observation: many Arabic websites may look nice, but they often do not explain value clearly or help visitors decide.' } },
      { title: { ar: 'ما تغير', en: 'What changed' }, body: { ar: 'بدل التركيز على الشكل وحده، أصبحنا نبني التجربة حول الرسالة، الجمهور، نقاط الثقة، وطريقة انتقال الزائر من الفهم إلى التواصل.', en: 'Instead of focusing on visuals alone, we build around message, audience, trust points, and the visitor journey from understanding to contact.' } },
      { title: { ar: 'شكل النتيجة', en: 'The result' }, body: { ar: 'النتيجة موقع يجعل الشركة تظهر أمام زائرها كجهة منظمة، لا صفحة مؤقتة أو قالب جاهز.', en: 'The result is a site that presents the company to visitors as an organized business, not a temporary page or recycled template.' } },
    ],
    deliverables: [{ ar: 'رسالة شركة أوضح', en: 'Clearer company message' }, { ar: 'أقسام ثقة منظمة', en: 'Organized trust sections' }, { ar: 'لغة بصرية أكثر نضجًا', en: 'More mature visual language' }],
    useCases: [{ ar: 'مواقع الشركات', en: 'Company websites' }, { ar: 'الصفحات التعريفية', en: 'Profile pages' }, { ar: 'إعادة بناء الهوية الرقمية', en: 'Digital presence rebuilds' }],
    cta: { ar: 'ناقش قصة شركتك', en: 'Discuss your company story' },
    accent: 'from-cyan-400/18 via-white/[0.03] to-sky-500/10',
  },
  {
    slug: 'method',
    parentPath: '/about',
    parentLabel: { ar: 'من نحن', en: 'About' },
    eyebrow: { ar: 'منهجية العمل', en: 'Working Method' },
    title: { ar: 'طريقة تنفيذ تجعل التفاصيل الكثيرة سهلة', en: 'A delivery method that makes rich detail feel easy' },
    summary: { ar: 'نعمل بمراحل واضحة حتى لا يتحول المشروع الكبير إلى فوضى: تشخيص، هندسة محتوى، تصميم، بناء، ثم إطلاق وتحسين.', en: 'We work in clear stages so a large project does not become chaos: diagnosis, content architecture, design, build, then launch and refinement.' },
    audience: { ar: 'مناسبة للفرق التي تريد مشروعًا واضح الخطوات قبل الدفع أو التنفيذ.', en: 'For teams that want a clear process before payment or execution.' },
    promise: { ar: 'كل مرحلة لها مخرجات، وكل مخرج يساعد في تقليل التردد وسرعة القرار.', en: 'Every stage has outputs, and every output reduces hesitation and speeds decisions.' },
    sections: [
      { title: { ar: 'تشخيص قبل التصميم', en: 'Diagnosis before design' }, body: { ar: 'نبدأ بفهم نشاط الشركة والزائر المستهدف والاعتراضات المتوقعة قبل اختيار الألوان أو شكل الأقسام.', en: 'We start by understanding the company, target visitors, and likely objections before choosing colors or sections.' } },
      { title: { ar: 'هندسة المحتوى', en: 'Content architecture' }, body: { ar: 'نرتب الرسائل بحيث يظهر كل تفصيل في مكانه، ويقود الزائر من سؤال إلى إجابة.', en: 'We arrange messages so every detail appears in the right place and guides visitors from question to answer.' } },
      { title: { ar: 'تسليم قابل للتطوير', en: 'Scalable handoff' }, body: { ar: 'نبني الصفحات والمكونات بحيث يمكن إضافة خدمات ومقالات ودراسات حالة لاحقًا بسهولة.', en: 'We build pages and components so more services, articles, and case studies can be added later easily.' } },
    ],
    deliverables: [{ ar: 'خريطة محتوى', en: 'Content map' }, { ar: 'مكونات قابلة للتكرار', en: 'Reusable components' }, { ar: 'خطة إطلاق', en: 'Launch plan' }],
    useCases: [{ ar: 'المواقع الكبيرة', en: 'Large websites' }, { ar: 'منصات الخدمات', en: 'Service platforms' }, { ar: 'التوسع المرحلي', en: 'Phased expansion' }],
    cta: { ar: 'ناقش المنهجية معنا', en: 'Discuss the method with us' },
    accent: 'from-emerald-400/16 via-white/[0.03] to-teal-500/10',
  },
  {
    slug: 'culture',
    parentPath: '/about',
    parentLabel: { ar: 'من نحن', en: 'About' },
    eyebrow: { ar: 'القيم والثقافة', en: 'Values and Culture' },
    title: { ar: 'ثقافة تهتم بالوضوح قبل الاستعراض', en: 'A culture that values clarity before spectacle' },
    summary: { ar: 'نحب الإبهار، لكن الإبهار الحقيقي عندنا هو أن يفهم الزائر ما تقدمه الشركة بسرعة ويشعر بالثقة.', en: 'We like visual impact, but real impact means visitors understand what the company offers quickly and feel confident.' },
    audience: { ar: 'مناسبة لك إذا أردت معرفة المبادئ التي تحكم قرارات التصميم والتنفيذ.', en: 'For you if you want to know the principles behind design and implementation decisions.' },
    promise: { ar: 'تفاصيل كثيرة بدون ازدحام، وواجهة قوية بدون تضحية بالقراءة.', en: 'Rich details without clutter, and a strong interface without sacrificing readability.' },
    sections: corporatePrinciples.map((principle) => ({ title: principle.title, body: principle.description })),
    deliverables: [{ ar: 'قرارات تصميم مبررة', en: 'Reasoned design decisions' }, { ar: 'تجربة قراءة مريحة', en: 'Comfortable reading experience' }, { ar: 'ثقة مبنية على أدلة', en: 'Proof-based trust' }],
    useCases: [{ ar: 'العلامات الناشئة', en: 'Growing brands' }, { ar: 'الشركات الخدمية', en: 'Service companies' }, { ar: 'المواقع المؤسسية', en: 'Corporate websites' }],
    cta: { ar: 'اعرف كيف نشتغل', en: 'See how we work' },
    accent: 'from-amber-400/16 via-white/[0.03] to-orange-500/10',
  },
];

export const serviceDetailPages: DetailPageContent[] = [
  {
    slug: 'company-websites',
    parentPath: '/services',
    parentLabel: { ar: 'خدماتنا', en: 'Services' },
    eyebrow: { ar: 'مواقع الشركات', en: 'Company Websites' },
    title: { ar: 'موقع شركة يبدو كبيرًا من أول شاشة', en: 'A company website that feels substantial from the first screen' },
    summary: { ar: 'احصل على موقع يشرح شركتك، خدماتك، الثقة، وطريقة التواصل في تجربة واحدة منظمة.', en: 'Get a site that explains your company, services, trust, and contact path in one organized experience.' },
    audience: { ar: 'للشركات التي تريد حضورًا رسميًا أقوى أمام العملاء والشركاء.', en: 'For companies that need a stronger formal presence for clients and partners.' },
    promise: { ar: 'نقلل الغموض، ونرفع الإحساس بالاحتراف، ونجعل التواصل أسهل.', en: 'We reduce ambiguity, raise the professional impression, and make contact easier.' },
    sections: [
      { title: { ar: 'المشكلة', en: 'The problem' }, body: { ar: 'كثير من مواقع الشركات تعرض اسم الشركة فقط ولا تشرح القيمة أو الفروقات أو لماذا يتواصل الزائر الآن.', en: 'Many company websites only show the company name without explaining value, differentiation, or why visitors should contact now.' } },
      { title: { ar: 'الحل', en: 'The solution' }, body: { ar: 'نبني صفحات ذات رسالة واضحة، خدمات مقسمة، دلائل ثقة، وأسئلة شائعة تجعل القرار أسهل.', en: 'We build pages with clear messaging, structured services, proof points, and FAQs that make decisions easier.' } },
      { title: { ar: 'التجسيد الواقعي', en: 'Real-world shape' }, body: { ar: 'الموقع يظهر كواجهة شركة حقيقية: أقسام خدمات، منهجية عمل، أعمال سابقة، وتواصل مباشر.', en: 'The site looks like a real company front: service sections, working method, previous work, and direct contact.' } },
    ],
    deliverables: [{ ar: 'هيكل صفحات كامل', en: 'Full page structure' }, { ar: 'محتوى خدمات', en: 'Service content' }, { ar: 'SEO وتجهيز إطلاق', en: 'SEO and launch setup' }],
    useCases: [{ ar: 'شركات خدمات', en: 'Service companies' }, { ar: 'استشارات', en: 'Consulting' }, { ar: 'شركات تقنية', en: 'Tech companies' }],
    cta: { ar: 'اطلب موقع شركة', en: 'Request a company website' },
    accent: 'from-cyan-400/18 via-white/[0.03] to-blue-500/10',
  },
  {
    slug: 'ecommerce',
    parentPath: '/services',
    parentLabel: { ar: 'خدماتنا', en: 'Services' },
    eyebrow: { ar: 'تجارة إلكترونية', en: 'E-commerce' },
    title: { ar: 'متجر واضح يبني الثقة قبل الشراء', en: 'A clear store that builds trust before purchase' },
    summary: { ar: 'احصل على واجهات بيع تشرح المنتج، تسهل المقارنة، وتبرز الضمانات بدون تعقيد.', en: 'Get storefronts that explain products, simplify comparison, and show guarantees without friction.' },
    audience: { ar: 'للمتاجر والبراندات التي تريد تجربة بيع أكثر تنظيمًا.', en: 'For stores and brands that want a more organized sales experience.' },
    promise: { ar: 'منتجات أوضح، قرار شراء أسهل، وثقة أعلى في الرحلة.', en: 'Clearer products, easier buying decisions, and stronger journey trust.' },
    sections: [
      { title: { ar: 'المشكلة', en: 'The problem' }, body: { ar: 'الزائر يتردد حين لا يفهم الشحن، الضمان، أو الفرق بين المنتجات بسرعة.', en: 'Visitors hesitate when shipping, guarantees, or product differences are not clear quickly.' } },
      { title: { ar: 'الحل', en: 'The solution' }, body: { ar: 'نرتب الواجهة حول الصور، الفئات، نقاط الثقة، وسياسات واضحة تظهر قبل لحظة القرار.', en: 'We structure the interface around imagery, categories, trust points, and clear policies before the decision moment.' } },
      { title: { ar: 'التجسيد الواقعي', en: 'Real-world shape' }, body: { ar: 'واجهة متجر، صفحات منتجات، أقسام مزايا، وأسئلة شراء تجعل التجربة مريحة.', en: 'Storefront, product pages, benefit sections, and buying FAQs that make the experience comfortable.' } },
    ],
    deliverables: [{ ar: 'واجهة متجر', en: 'Storefront UI' }, { ar: 'مسار شراء واضح', en: 'Clear purchase path' }, { ar: 'أقسام ثقة وسياسات', en: 'Trust and policy sections' }],
    useCases: [{ ar: 'ملابس ومنتجات', en: 'Fashion and products' }, { ar: 'منتجات رقمية', en: 'Digital products' }, { ar: 'كتالوجات بيع', en: 'Sales catalogs' }],
    cta: { ar: 'ابدأ متجرًا أوضح', en: 'Start a clearer store' },
    accent: 'from-emerald-400/16 via-white/[0.03] to-teal-500/10',
  },
  {
    slug: 'custom-systems',
    parentPath: '/services',
    parentLabel: { ar: 'خدماتنا', en: 'Services' },
    eyebrow: { ar: 'أنظمة خاصة', en: 'Custom Systems' },
    title: { ar: 'لوحات وأنظمة تجعل التشغيل أسهل', en: 'Dashboards and systems that make operations easier' },
    summary: { ar: 'حوّل البيانات والعمليات الداخلية إلى واجهات عملية تساعد فريقك على المتابعة والقرار.', en: 'Turn internal data and workflows into practical interfaces that help your team monitor and decide.' },
    audience: { ar: 'للشركات التي تحتاج لوحة تحكم، CRM، نظام متابعة، أو تجربة تشغيلية.', en: 'For companies needing dashboards, CRM, tracking systems, or operational interfaces.' },
    promise: { ar: 'تقليل التعقيد الداخلي، وتقديم شاشة واضحة لكل دور داخل الفريق.', en: 'Reduce internal complexity and provide a clear screen for each team role.' },
    sections: [
      { title: { ar: 'المشكلة', en: 'The problem' }, body: { ar: 'الملفات المتفرقة والجداول اليدوية تجعل المتابعة بطيئة والأخطاء أكثر احتمالًا.', en: 'Scattered files and manual sheets slow follow-up and increase mistakes.' } },
      { title: { ar: 'الحل', en: 'The solution' }, body: { ar: 'تحصل على تدفقات وشاشات واضحة للمهام، البيانات، الحالات، والتقارير المهمة.', en: 'You get clear flows and screens for tasks, data, statuses, and important reports.' } },
      { title: { ar: 'التجسيد الواقعي', en: 'Real-world shape' }, body: { ar: 'Dashboard، فلاتر، جداول، بطاقات حالة، ونماذج إدخال سهلة.', en: 'Dashboards, filters, tables, status cards, and easy input forms.' } },
    ],
    deliverables: [{ ar: 'تدفقات استخدام', en: 'User flows' }, { ar: 'شاشات نظام', en: 'System screens' }, { ar: 'مكونات بيانات', en: 'Data components' }],
    useCases: [{ ar: 'CRM', en: 'CRM' }, { ar: 'لوحات إدارة', en: 'Admin dashboards' }, { ar: 'متابعة تشغيلية', en: 'Operational tracking' }],
    cta: { ar: 'صمم نظامك الخاص', en: 'Design your custom system' },
    accent: 'from-violet-400/16 via-white/[0.03] to-indigo-500/10',
  },
  {
    slug: 'ai-products',
    parentPath: '/services',
    parentLabel: { ar: 'خدماتنا', en: 'Services' },
    eyebrow: { ar: 'منتجات AI', en: 'AI Products' },
    title: { ar: 'تجارب ذكاء اصطناعي مفهومة ومفيدة', en: 'AI experiences that feel understandable and useful' },
    summary: { ar: 'اجعل واجهات مساعدي ومنتجات AI تشرح القيمة وتقلل رهبة التقنية.', en: 'Make AI assistant and product interfaces explain value and reduce technical intimidation.' },
    audience: { ar: 'لمن يريد منتجًا ذكيًا أو مساعدًا رقميًا له استخدام واضح.', en: 'For teams building smart products or assistants with a clear use case.' },
    promise: { ar: 'تجربة محادثة أو أداة ذكية يعرف المستخدم كيف يبدأ معها بسرعة.', en: 'A conversational or smart tool experience users know how to start with quickly.' },
    sections: [
      { title: { ar: 'المشكلة', en: 'The problem' }, body: { ar: 'منتجات AI قد تبدو مبهمة إذا لم تشرح ما تفعله وكيف يستفيد المستخدم منها.', en: 'AI products can feel vague if they do not explain what they do and how users benefit.' } },
      { title: { ar: 'الحل', en: 'The solution' }, body: { ar: 'نبني الواجهة حول أمثلة استخدام، رسائل توجيه، حالات فارغة، ونتائج مفهومة.', en: 'We build around use examples, guidance prompts, empty states, and understandable results.' } },
      { title: { ar: 'التجسيد الواقعي', en: 'Real-world shape' }, body: { ar: 'مساعد، صفحة منتج، تجربة onboarding، ولوحة نتائج أو محادثة واضحة.', en: 'Assistant, product page, onboarding flow, and clear result or chat interface.' } },
    ],
    deliverables: [{ ar: 'تصميم تجربة المحادثة', en: 'Conversation UX' }, { ar: 'واجهات المنتج', en: 'Product interfaces' }, { ar: 'حالات استخدام واضحة', en: 'Clear use cases' }],
    useCases: [{ ar: 'مساعد معرفة', en: 'Knowledge assistant' }, { ar: 'منتج SaaS ذكي', en: 'AI SaaS product' }, { ar: 'أدوات داخلية', en: 'Internal tools' }],
    cta: { ar: 'ابدأ منتج AI', en: 'Start an AI product' },
    accent: 'from-rose-400/14 via-white/[0.03] to-cyan-500/10',
  },
];

export const contactBriefContent: ContactBriefContent = {
  title: { ar: 'Brief سريع قبل التواصل', en: 'Quick project brief before contact' },
    summary: { ar: 'رتّب متطلبات شركتك قبل إرسال الرسالة، واجعل أول مكالمة أوضح وأسرع من البداية.', en: 'Organize your company requirements before sending the message, and make the first call clearer and faster from the start.' },
  fields: [
    { label: { ar: 'نوع المشروع', en: 'Project type' }, hint: { ar: 'موقع شركة، متجر، نظام، صفحة خدمة، أو منتج AI.', en: 'Company site, store, system, service page, or AI product.' } },
    { label: { ar: 'الهدف الأساسي', en: 'Primary goal' }, hint: { ar: 'ثقة، مبيعات، حجز، عرض خدمات، أو تنظيم تشغيل.', en: 'Trust, sales, booking, service presentation, or operations.' } },
    { label: { ar: 'الجمهور المستهدف', en: 'Target audience' }, hint: { ar: 'من سيزور الموقع؟ وما الذي يحتاج أن يفهمه؟', en: 'Who will visit, and what do they need to understand?' } },
    { label: { ar: 'المحتوى المتوفر', en: 'Available content' }, hint: { ar: 'شعار، صور، نصوص، مشاريع سابقة، أو حسابات تواصل.', en: 'Logo, images, copy, previous work, or social accounts.' } },
  ],
  steps: [
    { title: { ar: 'اكتب الفكرة ببساطة', en: 'Write the idea simply' }, body: { ar: 'لا تحتاج مواصفات تقنية. نحتاج فقط فهم النشاط والهدف.', en: 'No technical specs needed. We only need to understand the business and goal.' } },
    { title: { ar: 'حدد أول نتيجة تريدها', en: 'Choose the first result you want' }, body: { ar: 'هل تريد تواصل أكثر؟ ثقة أعلى؟ عرض خدمات أوضح؟', en: 'Do you want more inquiries, stronger trust, or clearer service presentation?' } },
    { title: { ar: 'أرسل التفاصيل', en: 'Send the details' }, body: { ar: 'بعدها نرد عليك بخطوة أولى واضحة ومناسبة لحجم المشروع.', en: 'Then we reply with a clear first step that fits the project size.' } },
  ],
};

export const contactDetailPages: DetailPageContent[] = [
  {
    slug: 'direct',
    parentPath: '/contact',
    parentLabel: { ar: 'تواصل معنا', en: 'Contact' },
    eyebrow: { ar: 'واتساب وهاتف', en: 'Phone and WhatsApp' },
    title: { ar: 'تواصل مباشر لكن بمنهج واضح لا رسالة عشوائية', en: 'Direct contact with a clear method, not a random message' },
    summary: { ar: 'هذه الصفحة تجعل التواصل السريع منظمًا: متى تستخدم واتساب، ماذا ترسل في أول رسالة، وكيف يتحول الحديث إلى خطوة مشروع واضحة.', en: 'This page keeps fast contact organized: when to use WhatsApp, what to send first, and how the conversation becomes a clear project step.' },
    audience: { ar: 'لمن يريد بداية سريعة بدون فقدان التفاصيل المهمة.', en: 'For people who want a fast start without losing important details.' },
    promise: { ar: 'تبدأ المحادثة بسرعة، لكن تظل مركزة حول الهدف والنطاق والخطوة التالية.', en: 'The conversation starts quickly while staying focused on goal, scope, and the next step.' },
    sections: [
      { title: { ar: 'متى تختار التواصل المباشر؟', en: 'When to choose direct contact' }, body: { ar: 'عندما تكون الفكرة واضحة مبدئيًا وتحتاج ردًا سريعًا أو ترتيب مكالمة قصيرة.', en: 'When the idea is initially clear and you need a quick reply or a short call.' } },
      { title: { ar: 'ماذا ترسل؟', en: 'What to send' }, body: { ar: 'اسم النشاط، نوع المشروع، الهدف الأول، رابط موجود إن وُجد، وأي موعد مهم.', en: 'Business name, project type, first goal, existing link if available, and any important deadline.' } },
      { title: { ar: 'ما الذي يحدث بعدها؟', en: 'What happens after' }, body: { ar: 'نرد بخطوة مناسبة: سؤالين مركزين، brief قصير، أو موعد نقاش حسب وضوح الفكرة.', en: 'We reply with the right step: focused questions, a short brief, or a discussion slot depending on clarity.' } },
    ],
    deliverables: [{ ar: 'رد أول منظم', en: 'Organized first reply' }, { ar: 'تحديد خطوة تالية', en: 'Next-step definition' }, { ar: 'تقدير نطاق مبدئي', en: 'Initial scope direction' }],
    useCases: [{ ar: 'طلبات عاجلة', en: 'Urgent inquiries' }, { ar: 'مكالمة تعريفية', en: 'Intro call' }, { ar: 'توضيح فكرة', en: 'Idea clarification' }],
    cta: { ar: 'ابدأ تواصل مباشر', en: 'Start direct contact' },
    accent: 'from-emerald-400/16 via-white/[0.03] to-cyan-500/10',
    metrics: [
      { value: '3', label: { ar: 'معلومات تكفي للبداية', en: 'details enough to start' } },
      { value: '1', label: { ar: 'خطوة تالية واضحة', en: 'clear next step' } },
      { value: '0', label: { ar: 'رسائل مشتتة', en: 'scattered messages' } },
    ],
  },
];

export const testimonialStoryPages: DetailPageContent[] = [
  {
    slug: 'trust-stories',
    parentPath: '/testimonials',
    parentLabel: { ar: 'آراء العملاء', en: 'Testimonials' },
    eyebrow: { ar: 'قصص ثقة', en: 'Trust Stories' },
    title: { ar: 'كيف يشعر زائرك بعد أن يصبح الموقع أوضح؟', en: 'How visitors feel when the website becomes clearer' },
    summary: { ar: 'هذه الصفحة تجمع نوع التغيير الذي نركز عليه: ثقة أعلى، فهم أسرع، وتواصل أسهل.', en: 'This page gathers the kind of change we focus on: stronger trust, faster understanding, and easier contact.' },
    audience: { ar: 'لمن يريد رؤية أثر التجربة على قرار التواصل وليس شكل التصميم فقط.', en: 'For those who want to see the effect on contact decisions, not only the visual look.' },
    promise: { ar: 'اجعل زائرك يشعر أن شركتك جاهزة ومنظمة من أول لحظة.', en: 'Make visitors feel your company is ready and organized from the first moment.' },
    sections: [
      { title: { ar: 'قبل التحسين', en: 'Before refinement' }, body: { ar: 'زائرك يدخل ولا يعرف بسرعة ما الخدمة أو لماذا يثق أو أين يبدأ.', en: 'Visitors arrive without quickly knowing the service, why to trust, or where to start.' } },
      { title: { ar: 'بعد التحسين', en: 'After refinement' }, body: { ar: 'الصفحة تقوده من الرسالة إلى الدليل إلى خطوة التواصل.', en: 'The page guides them from message to proof to contact.' } },
      { title: { ar: 'الأثر الحقيقي', en: 'The real effect' }, body: { ar: 'الأثر ليس في عدد الحركات، بل في تقليل الأسئلة التي تمنع زائرك من التواصل.', en: 'The impact is not in the amount of motion, but in reducing questions that block contact.' } },
    ],
    deliverables: [{ ar: 'رسائل ثقة', en: 'Trust messaging' }, { ar: 'قصص عميل', en: 'Client stories' }, { ar: 'دعوات فعل أوضح', en: 'Clearer calls to action' }],
    useCases: [{ ar: 'صفحات الخدمات', en: 'Service pages' }, { ar: 'مواقع الشركات', en: 'Company websites' }, { ar: 'إعادة التصميم', en: 'Redesigns' }],
    cta: { ar: 'اقرأ آراء العملاء', en: 'Read testimonials' },
    accent: 'from-cyan-400/16 via-white/[0.03] to-violet-500/10',
  },
  {
    slug: 'questions-before-deciding',
    parentPath: '/testimonials',
    parentLabel: { ar: 'آراء العملاء', en: 'Testimonials' },
    eyebrow: { ar: 'أسئلة قبل القرار', en: 'Questions Before Deciding' },
    title: { ar: 'ما الذي تحتاج أن تعرفه قبل أن تثق في تجربة عميل؟', en: 'What should you know before trusting a client story?' },
    summary: { ar: 'الشهادة القوية لا تكفي وحدها. نوضح السياق: ما المشكلة، كيف تغيرت التجربة، وما الذي يمكن أن يعنيه ذلك لاحتياج شركتك.', en: 'A strong testimonial is not enough by itself. We clarify context: the problem, how the experience changed, and what that can mean for your company need.' },
    audience: { ar: 'لمن يريد قراءة آراء العملاء بعين عملية لا كاقتباسات جميلة فقط.', en: 'For those who want to read testimonials practically, not only as nice quotes.' },
    promise: { ar: 'تفهم لماذا كانت التجربة ناجحة، وهل يشبه هذا ما تحتاجه شركتك.', en: 'You understand why the experience worked and whether it resembles what your company needs.' },
    sections: [
      { title: { ar: 'ما قبل التجربة', en: 'Before the experience' }, body: { ar: 'ننظر إلى حالة العميل قبل التحسين: هل كانت المشكلة وضوحًا، ثقة، سرعة، أو عرض خدمات؟', en: 'We look at the client state before improvement: was the issue clarity, trust, speed, or service presentation?' } },
      { title: { ar: 'أثناء التنفيذ', en: 'During delivery' }, body: { ar: 'القيمة تظهر في التواصل، المراجعات، ترتيب القرار، وطريقة تحويل الملاحظات إلى واجهة.', en: 'Value appears in communication, reviews, decision order, and turning feedback into interface improvements.' } },
      { title: { ar: 'بعد الإطلاق', en: 'After launch' }, body: { ar: 'الشهادة المهمة تشرح أثر التجربة على الثقة أو الفهم أو سهولة التواصل بعد النشر.', en: 'A useful testimonial explains the effect on trust, understanding, or contact ease after launch.' } },
    ],
    deliverables: [{ ar: 'سياق شهادة', en: 'Testimonial context' }, { ar: 'أثر قابل للفهم', en: 'Understandable impact' }, { ar: 'ربط بحالة شركتك', en: 'Connection to your company case' }],
    useCases: [{ ar: 'اختيار فريق تنفيذ', en: 'Choosing a delivery team' }, { ar: 'إعادة تصميم', en: 'Redesigns' }, { ar: 'صفحات ثقة', en: 'Trust pages' }],
    cta: { ar: 'ناقش تجربة مشابهة', en: 'Discuss a similar experience' },
    accent: 'from-violet-400/16 via-white/[0.03] to-cyan-500/10',
    metrics: [
      { value: '3', label: { ar: 'زوايا لفهم الشهادة', en: 'angles for reading proof' } },
      { value: '4', label: { ar: 'أنواع أثر يمكن قياسها', en: 'impact types to compare' } },
      { value: '1', label: { ar: 'قرار أكثر اطمئنانًا', en: 'more confident decision' } },
    ],
  },
];

export const blogCategoryPages: BlogCategoryPageContent[] = [
  {
    slug: 'ux-ui',
    label: { ar: 'UX/UI', en: 'UX/UI' },
    description: { ar: 'مقالات عن تجربة المستخدم، ترتيب المحتوى، وتصميم الواجهات.', en: 'Articles about user experience, content order, and interface design.' },
    categoryMatchers: ['UX Design', 'تجربة المستخدم', 'UI', 'User Experience'],
    heroTitle: { ar: 'تصميم تجربة لا يكتفي بالشكل، بل يصنع مسار قرار واضح من أول شاشة', en: 'Experience design that does more than look good: it creates a clear decision path from the first screen' },
    heroLead: { ar: 'هذه الصفحة تجمع منظور نُطق في UX/UI: كيف نفهم المستخدم، نرتب المحتوى، نبني نظام واجهة قابل للتوسع، ونضيف حركة دقيقة تساعد الزائر على الفهم لا على الانبهار فقط.', en: 'This page gathers Notaq thinking on UX/UI: understanding users, ordering content, building a scalable interface system, and adding precise motion that helps visitors understand rather than only feel impressed.' },
    metrics: [
      { value: '5', label: { ar: 'طبقات لتجربة مستخدم ناضجة', en: 'layers for mature UX' } },
      { value: '12+', label: { ar: 'نقطة قرار داخل الصفحة', en: 'decision points on a page' } },
      { value: '1', label: { ar: 'نظام واجهة قابل للتوسع', en: 'scalable interface system' } },
    ],
    pillars: [
      { stage: { ar: 'المشكلة', en: 'Problem' }, title: { ar: 'واجهة جميلة لا تعني تجربة مفهومة', en: 'A beautiful interface is not always understandable' }, body: { ar: 'المستخدم لا يقرأ التصميم كلوحة فنية. هو يبحث عن إجابة: ماذا أفعل الآن؟ لماذا أثق؟ وما الخطوة التالية؟ لذلك نعامل كل قسم كقرار صغير داخل رحلة أكبر.', en: 'Users do not read interfaces like artwork. They look for answers: what should I do now, why should I trust this, and what comes next? Every section is treated as a small decision inside a larger journey.' } },
      { stage: { ar: 'المنهج', en: 'Method' }, title: { ar: 'نبدأ بالرحلة قبل المكوّنات', en: 'We start with the journey before components' }, body: { ar: 'نحدد الأسئلة، الاعتراضات، لحظات الثقة، والبيانات التي يجب أن تظهر في كل مرحلة، ثم نحولها إلى wireframes وتدفقات استخدام واضحة.', en: 'We identify questions, objections, trust moments, and the information needed at each stage, then translate that into wireframes and clear user flows.' } },
      { stage: { ar: 'التنفيذ', en: 'Execution' }, title: { ar: 'Design system يحافظ على الاتساق', en: 'A design system keeps the experience consistent' }, body: { ar: 'الأزرار، الكروت، الجداول، حالات التحميل، ونصوص التوجيه كلها تتبع منطقًا واحدًا حتى تشعر الصفحة أنها جزء من نظام شركة لا تجميع عناصر منفصلة.', en: 'Buttons, cards, tables, loading states, and guidance copy follow one logic so the page feels like a company system, not a collection of disconnected elements.' } },
      { stage: { ar: 'النتيجة', en: 'Outcome' }, title: { ar: 'تفاعل يساعد على الفهم', en: 'Interaction that supports understanding' }, body: { ar: 'الحركة الدقيقة، hover states، والتنقل بين الأقسام تجعل القراءة أسهل وتوضح العلاقات بين المعلومات دون زيادة ضجيج بصري.', en: 'Micro-motion, hover states, and section transitions make reading easier and clarify relationships between information without visual noise.' } },
    ],
    process: [
      { step: '01', title: { ar: 'رسم رحلة المستخدم', en: 'Map the user journey' }, body: { ar: 'نحدد ما يعرفه الزائر عند الدخول وما يحتاج أن يفهمه قبل التواصل أو الشراء.', en: 'We define what visitors know when they arrive and what they must understand before contact or purchase.' } },
      { step: '02', title: { ar: 'Wireframes ورسائل', en: 'Wireframes and messaging' }, body: { ar: 'نرتب الأقسام، العناوين، الأدلة، والدعوات بحيث تتحرك الصفحة بمنطق واضح.', en: 'We order sections, headlines, proof, and calls to action so the page moves with clear logic.' } },
      { step: '03', title: { ar: 'نظام واجهة', en: 'Interface system' }, body: { ar: 'نبني مكونات قابلة للتكرار مع حالات تفاعل واستخدام حقيقية.', en: 'We build reusable components with real interaction and usage states.' } },
      { step: '04', title: { ar: 'اختبار القراءة', en: 'Reading test' }, body: { ar: 'نراجع هل يستطيع المستخدم فهم القيمة والقرار التالي بدون شرح خارجي.', en: 'We check whether users can understand value and the next step without external explanation.' } },
    ],
    deepDives: [
      { title: { ar: 'قابلية الاستخدام', en: 'Usability' }, body: { ar: 'وضوح labels، حجم الأزرار، ترتيب الحقول، ورسائل الخطأ تؤثر على الثقة بقدر تأثير الشكل العام.', en: 'Labels, button size, field order, and error messages affect trust as much as the visual style.' } },
      { title: { ar: 'Micro-interactions', en: 'Micro-interactions' }, body: { ar: 'التفاعل الصغير يخبر المستخدم أن النظام يستجيب له: فتح قائمة، اختيار فلتر، إرسال نموذج، أو الانتقال لقسم جديد.', en: 'Small interactions tell users the system is responding: opening a menu, choosing a filter, submitting a form, or moving to a new section.' } },
      { title: { ar: 'تصميم المحتوى', en: 'Content design' }, body: { ar: 'النص جزء من الواجهة. العنوان الجيد يقلل التردد، والوصف الجيد يمنع الأسئلة المتكررة.', en: 'Copy is part of the interface. A good headline reduces hesitation, and a good description prevents repeated questions.' } },
      { title: { ar: 'Responsive behavior', en: 'Responsive behavior' }, body: { ar: 'لا نضغط الديسكتوب داخل الموبايل. نعيد ترتيب الأولويات حتى تظل الرحلة مريحة على كل شاشة.', en: 'We do not squeeze desktop into mobile. We reorder priorities so the journey remains comfortable on every screen.' } },
    ],
    faq: [
      { question: { ar: 'هل UI/UX مهم لموقع شركة وليس تطبيق فقط؟', en: 'Does UX/UI matter for a company website, not only an app?' }, answer: { ar: 'نعم. موقع الشركة يحتوي قرارات كثيرة: فهم الخدمة، الثقة، مقارنة البدائل، وطلب التواصل. كل قرار يحتاج تجربة واضحة.', en: 'Yes. A company website contains many decisions: understanding the service, trusting it, comparing alternatives, and contacting. Every decision needs a clear experience.' } },
      { question: { ar: 'هل كثرة الحركة تجعل الموقع أفضل؟', en: 'Does more motion make the site better?' }, answer: { ar: 'ليس بالضرورة. الحركة الجيدة تشرح العلاقة بين العناصر أو تؤكد استجابة النظام، ولا تتحول إلى استعراض يبطئ القراءة.', en: 'Not necessarily. Good motion explains relationships or confirms system response, without becoming a show that slows reading.' } },
    ],
    servicePath: '/services/custom-systems',
    serviceLabel: { ar: 'استكشف تصميم الأنظمة والواجهات', en: 'Explore interface and system design' },
  },
  {
    slug: 'seo',
    label: { ar: 'SEO', en: 'SEO' },
    description: { ar: 'مقالات عن تحسين الظهور وبناء صفحات قابلة للفهم لمحركات البحث والزائر المستهدف.', en: 'Articles about search visibility and pages that are understandable for both search engines and target visitors.' },
    categoryMatchers: ['SEO', 'Search', 'محركات البحث'],
    heroTitle: { ar: 'SEO قوي يبدأ من صفحة مفهومة للناس قبل أن تكون مفهومة لمحركات البحث', en: 'Strong SEO starts with a page people understand before search engines understand it' },
    heroLead: { ar: 'ننظر إلى SEO كمنظومة كاملة: نية البحث، بنية الصفحة، العناوين، البيانات الوصفية، الربط الداخلي، سرعة التحميل، وقدرة الزائر على اتخاذ خطوة بعد الوصول من البحث.', en: 'We treat SEO as a complete system: search intent, page structure, headings, metadata, internal linking, loading speed, and the visitor ability to take action after arriving from search.' },
    metrics: [
      { value: '4', label: { ar: 'محاور لصفحة قابلة للظهور', en: 'pillars of visible pages' } },
      { value: '8+', label: { ar: 'إشارات بنية داخلية', en: 'internal structure signals' } },
      { value: '0', label: { ar: 'حشو كلمات بلا معنى', en: 'meaningless keyword stuffing' } },
    ],
    pillars: [
      { stage: { ar: 'المشكلة', en: 'Problem' }, title: { ar: 'الزيارات لا تكفي إذا لم تفهم الصفحة نية الباحث', en: 'Traffic is not enough if the page misses search intent' }, body: { ar: 'قد تظهر الصفحة في نتائج البحث، لكن الزائر يغادر إذا لم يجد إجابة مباشرة ووعدًا واضحًا وخطوة مناسبة. SEO التجاري يربط الظهور بالثقة والتحويل.', en: 'A page may appear in search results, but visitors leave if they do not find a direct answer, a clear promise, and a relevant next step. Commercial SEO connects visibility with trust and conversion.' } },
      { stage: { ar: 'المنهج', en: 'Method' }, title: { ar: 'نرتب الصفحة حول أسئلة حقيقية', en: 'We structure the page around real questions' }, body: { ar: 'نحدد الكلمات التي يستخدمها الجمهور، الأسئلة التي تمنعه من القرار، والموضوعات الفرعية التي يجب أن تظهر في صفحة واحدة أو في روابط داخلية.', en: 'We define the words the audience uses, the questions blocking decisions, and the subtopics that should appear on one page or through internal links.' } },
      { stage: { ar: 'التنفيذ', en: 'Execution' }, title: { ar: 'بنية واضحة لمحركات البحث والبشر', en: 'Clear structure for search engines and humans' }, body: { ar: 'العناوين، meta description، schema عند الحاجة، alt text، الروابط الداخلية، وسرعة التحميل كلها تعمل مع النص لا بدلاً عنه.', en: 'Headings, meta descriptions, schema when useful, alt text, internal links, and loading speed all work with the copy, not instead of it.' } },
      { stage: { ar: 'النتيجة', en: 'Outcome' }, title: { ar: 'صفحات تجيب وتبيع بهدوء', en: 'Pages that answer and sell quietly' }, body: { ar: 'الزائر يصل من البحث فيجد سياقًا، أمثلة، إثباتًا، وطريقًا واضحًا للمتابعة بدل قائمة كلمات مفتاحية.', en: 'Visitors arrive from search and find context, examples, proof, and a clear path forward instead of a list of keywords.' } },
    ],
    process: [
      { step: '01', title: { ar: 'تحليل نية البحث', en: 'Analyze search intent' }, body: { ar: 'نفرق بين الباحث الذي يريد تعلمًا، مقارنة، خدمة، أو قرار شراء.', en: 'We separate users looking to learn, compare, hire, or buy.' } },
      { step: '02', title: { ar: 'خريطة محتوى', en: 'Content map' }, body: { ar: 'نرتب H1/H2، الأسئلة، الأمثلة، والروابط الداخلية حول موضوع واضح.', en: 'We order H1/H2s, questions, examples, and internal links around a clear topic.' } },
      { step: '03', title: { ar: 'تهيئة تقنية', en: 'Technical readiness' }, body: { ar: 'نراجع الأداء، الصور، البيانات الوصفية، canonical، والسكيما عند الحاجة.', en: 'We review performance, images, metadata, canonical tags, and schema when useful.' } },
      { step: '04', title: { ar: 'قياس وتحسين', en: 'Measure and improve' }, body: { ar: 'نربط الظهور بسلوك الزائر: هل قرأ؟ هل ضغط؟ هل تواصل؟', en: 'We connect visibility with visitor behavior: did they read, click, and contact?' } },
    ],
    deepDives: [
      { title: { ar: 'Search intent', en: 'Search intent' }, body: { ar: 'الفرق بين "تصميم موقع شركة" و"أفضل شركة تصميم مواقع" يغير الرسالة وترتيب الأدلة داخل الصفحة.', en: 'The difference between “company website design” and “best web design company” changes the message and proof order.' } },
      { title: { ar: 'Internal linking', en: 'Internal linking' }, body: { ar: 'الروابط بين المقالات والخدمات والأعمال تساعد الزائر وجوجل على فهم بنية الموقع.', en: 'Links between articles, services, and work help visitors and Google understand the site structure.' } },
      { title: { ar: 'Schema و Metadata', en: 'Schema and metadata' }, body: { ar: 'لا نستخدمها كزينة تقنية، بل لتوضيح نوع الصفحة والسياق ومساعدة النتائج الغنية عند وجود فرصة حقيقية.', en: 'We do not use them as technical decoration, but to clarify page type and context when rich-result opportunities exist.' } },
      { title: { ar: 'Performance', en: 'Performance' }, body: { ar: 'الصفحة البطيئة تهدر الظهور. ضغط الصور، التحميل المؤجل، وحجم الجافاسكريبت جزء من SEO العملي.', en: 'A slow page wastes visibility. Image compression, deferred loading, and JavaScript weight are part of practical SEO.' } },
    ],
    faq: [
      { question: { ar: 'هل SEO يعني كتابة كلمات مفتاحية كثيرة؟', en: 'Does SEO mean writing many keywords?' }, answer: { ar: 'لا. الكلمات مهمة، لكن الأهم أن تجيب الصفحة نية البحث بوضوح وتقدم مسارًا منطقيًا للزائر.', en: 'No. Keywords matter, but the page must clearly answer search intent and give visitors a logical path.' } },
      { question: { ar: 'هل يمكن تحسين SEO بعد إطلاق الموقع؟', en: 'Can SEO be improved after launch?' }, answer: { ar: 'نعم، لكن الأفضل أن تبدأ البنية صحيحة من البداية: مسارات واضحة، عناوين سليمة، وسرعة جيدة.', en: 'Yes, but it is better to start with a healthy structure: clear routes, proper headings, and good speed.' } },
    ],
    servicePath: '/services/company-websites',
    serviceLabel: { ar: 'استكشف مواقع الشركات المهيأة للظهور', en: 'Explore SEO-ready company websites' },
  },
  {
    slug: 'ecommerce',
    label: { ar: 'التجارة الإلكترونية', en: 'E-commerce' },
    description: { ar: 'مقالات عن المتاجر، الثقة، التحويل، وتجربة الشراء.', en: 'Articles about stores, trust, conversion, and buying experience.' },
    categoryMatchers: ['E-commerce', 'التجارة الإلكترونية'],
    heroTitle: { ar: 'المتجر القوي ليس كتالوج منتجات، بل رحلة ثقة وشراء وما بعد شراء', en: 'A strong store is not a product catalog, but a journey of trust, purchase, and post-purchase care' },
    heroLead: { ar: 'نجمع هنا أفكار نُطق عن المتاجر: كيف يرى العميل المنتج، كيف يطمئن قبل الدفع، كيف يمر من السلة إلى checkout، وكيف يشعر بعد الشراء أن العلامة منظمة.', en: 'This gathers Notaq thinking on stores: how customers see products, feel safe before payment, move from cart to checkout, and feel after purchase that the brand is organized.' },
    metrics: [
      { value: '6', label: { ar: 'لحظات ثقة قبل الدفع', en: 'trust moments before payment' } },
      { value: '3', label: { ar: 'مراحل حرجة في الشراء', en: 'critical buying stages' } },
      { value: '1', label: { ar: 'رحلة متصلة بعد الطلب', en: 'connected post-order journey' } },
    ],
    pillars: [
      { stage: { ar: 'المشكلة', en: 'Problem' }, title: { ar: 'العميل لا يترك المتجر بسبب المنتج فقط', en: 'Customers do not leave only because of the product' }, body: { ar: 'أحيانًا يترك العميل لأن المقاسات غير واضحة، الصور لا تكفي، الشحن غامض، أو خطوة الدفع تبدو غير مطمئنة. الثقة هنا جزء من التصميم.', en: 'Customers often leave because sizes are unclear, images are weak, shipping is vague, or payment feels unsafe. Trust is part of the design.' } },
      { stage: { ar: 'المنهج', en: 'Method' }, title: { ar: 'نصمم الشراء كسلسلة طمأنة', en: 'We design buying as a chain of reassurance' }, body: { ar: 'كل خطوة من التصنيف إلى صفحة المنتج إلى السلة تحتاج دليلًا بسيطًا: تفاصيل، ضمان، مراجعات، سياسة إرجاع، أو رسالة متابعة.', en: 'Every step from category to product page to cart needs simple proof: details, guarantee, reviews, return policy, or follow-up message.' } },
      { stage: { ar: 'التنفيذ', en: 'Execution' }, title: { ar: 'Checkout واضح وسريع', en: 'A clear and fast checkout' }, body: { ar: 'نقلل الحقول غير الضرورية، نوضح تفاصيل الطلب قبل المفاجأة، ونحافظ على تفاعل سريع في الموبايل حيث تحدث أغلب القرارات.', en: 'We reduce unnecessary fields, clarify order details before surprises, and keep interaction fast on mobile where most decisions happen.' } },
      { stage: { ar: 'النتيجة', en: 'Outcome' }, title: { ar: 'شراء أسهل وعودة أقوى', en: 'Easier purchase and stronger return' }, body: { ar: 'الرحلة لا تنتهي عند الدفع. رسائل التأكيد، التتبع، والدعم تجعل العميل يشعر أن العلامة تستحق العودة.', en: 'The journey does not end at payment. Confirmation messages, tracking, and support make customers feel the brand is worth returning to.' } },
    ],
    process: [
      { step: '01', title: { ar: 'تصنيف ومنتجات', en: 'Categories and products' }, body: { ar: 'نبني طريقة اكتشاف تجعل العميل يصل للمنتج الصحيح دون مجهود.', en: 'We structure discovery so customers reach the right product without effort.' } },
      { step: '02', title: { ar: 'صفحة منتج مقنعة', en: 'Persuasive product page' }, body: { ar: 'نرتب الصور، المزايا، الضمان، والمراجعات حسب قرار الشراء.', en: 'We order images, benefits, guarantees, and reviews around the buying decision.' } },
      { step: '03', title: { ar: 'سلة و Checkout', en: 'Cart and checkout' }, body: { ar: 'نقلل التردد ونوضح الشحن والدفع والخطوة التالية.', en: 'We reduce hesitation and clarify shipping, payment, and the next step.' } },
      { step: '04', title: { ar: 'ما بعد الشراء', en: 'After purchase' }, body: { ar: 'نصمم رسائل وتحديثات تجعل الثقة تمتد بعد إغلاق الطلب.', en: 'We design messages and updates that extend trust after the order closes.' } },
    ],
    deepDives: [
      { title: { ar: 'Product detail', en: 'Product detail' }, body: { ar: 'الصور وحدها لا تبيع. المقاسات، الخامات، الاستخدام، المقارنة، والأسئلة الشائعة تصنع قرارًا أوضح.', en: 'Images alone do not sell. Sizes, materials, usage, comparisons, and FAQs make the decision clearer.' } },
      { title: { ar: 'Trust signals', en: 'Trust signals' }, body: { ar: 'الدفع الآمن، سياسة الإرجاع، التقييمات، وطرق التواصل يجب أن تظهر في لحظات القرار لا في نهاية بعيدة.', en: 'Safe payment, return policy, reviews, and contact routes should appear at decision moments, not far away at the end.' } },
      { title: { ar: 'Offers and bundles', en: 'Offers and bundles' }, body: { ar: 'العروض القوية لا تكون مزعجة. نعرضها عندما تساعد العميل على اختيار أفضل، لا عندما تقاطع الشراء.', en: 'Strong offers are not noisy. We show them when they help customers choose better, not when they interrupt buying.' } },
      { title: { ar: 'Retention', en: 'Retention' }, body: { ar: 'تجربة ما بعد الشراء، الرسائل، والدعم تصنع عودة العميل أكثر من خصم سريع بلا نظام.', en: 'Post-purchase experience, messages, and support drive return visits more than a quick discount without a system.' } },
    ],
    faq: [
      { question: { ar: 'هل أهم شيء في المتجر هو شكل صفحة المنتج؟', en: 'Is the product page visual style the most important thing?' }, answer: { ar: 'الشكل مهم، لكن الوضوح والثقة أهم: معلومات المنتج، الشحن، الدفع، الإرجاع، والدعم.', en: 'Visual style matters, but clarity and trust matter more: product information, shipping, payment, returns, and support.' } },
      { question: { ar: 'هل تحسين checkout وحده يكفي؟', en: 'Is improving checkout alone enough?' }, answer: { ar: 'لا. checkout مهم، لكنه يأتي بعد رحلة كاملة من الاكتشاف والثقة وفهم المنتج.', en: 'No. Checkout matters, but it comes after a full journey of discovery, trust, and product understanding.' } },
    ],
    servicePath: '/services/ecommerce',
    serviceLabel: { ar: 'استكشف بناء المتاجر وتجارب الشراء', en: 'Explore e-commerce experiences' },
  },
];

export const richCopy = (ar: string, en: string): LocalizedText => ({ ar, en });

const makeInternalDetailPage = (
  slug: string,
  parentPath: string,
  parentLabel: LocalizedText,
  layoutVariant: NonNullable<DetailPageContent['layoutVariant']>,
  eyebrow: LocalizedText,
  title: LocalizedText,
  summary: LocalizedText,
  accent: string,
): DetailPageContent => ({
  slug,
  parentPath,
  parentLabel,
  layoutVariant,
  eyebrow,
  title,
  summary,
  audience: richCopy(
    'مناسبة لمن يريد صفحة داخلية لا تكتفي بعنوان مختصر، بل تشرح السياق والقرار والنتيجة المتوقعة بتفاصيل واضحة.',
    'For teams that need an internal page that explains context, decision logic, and expected outcomes with real depth.',
  ),
  promise: richCopy(
    'الزائر يخرج بفهم عملي لما يحدث، وما الذي سيستلمه، ولماذا هذه الصفحة مختلفة عن صفحة عامة أو بطاقة مختصرة.',
    'Visitors leave with a practical understanding of what happens, what they receive, and why the page is more than a short card.',
  ),
  sections: [
    {
      title: richCopy('السياق قبل التفاصيل', 'Context before detail'),
      body: richCopy(
        'نبدأ بتوضيح سبب وجود الصفحة وما القرار الذي تساعد الزائر على اتخاذه، حتى لا تبدو التفاصيل كثيرة بلا اتجاه.',
        'We start by clarifying why the page exists and which decision it helps visitors make, so depth never feels directionless.',
      ),
    },
    {
      title: richCopy('طبقات فهم متدرجة', 'Layered understanding'),
      body: richCopy(
        'المحتوى يقسم إلى طبقات: وعد واضح، أمثلة، مراحل، اعتراضات، ثم دعوة فعل مناسبة للحظة نضج القرار.',
        'The content is layered: clear promise, examples, stages, objections, then a CTA that matches the visitor decision stage.',
      ),
    },
    {
      title: richCopy('إثباتات لا تشبه الحشو', 'Proof without filler'),
      body: richCopy(
        'نستخدم الأرقام والقوائم والمقارنات والسيناريوهات كأدلة تساعد على الفهم، لا كزينة لملء المساحة.',
        'Metrics, lists, comparisons, and scenarios work as proof that supports understanding, not decoration to fill space.',
      ),
    },
    {
      title: richCopy('خطوة تالية واضحة', 'Clear next step'),
      body: richCopy(
        'في نهاية الصفحة يعرف الزائر هل يحتاج قراءة أكثر، إرسال brief، مشاهدة مشروع، أو بدء تواصل مباشر.',
        'By the end, visitors know whether to read more, send a brief, view work, or start direct contact.',
      ),
    },
  ],
  deliverables: [
    richCopy('خريطة محتوى تفصيلية', 'Detailed content map'),
    richCopy('مقارنات قبل وبعد', 'Before-and-after comparisons'),
    richCopy('سيناريوهات استخدام واقعية', 'Realistic usage scenarios'),
    richCopy('أسئلة وإجابات قبل القرار', 'Decision-stage FAQs'),
    richCopy('قائمة فحص قابلة للتنفيذ', 'Actionable checklist'),
  ],
  useCases: [
    richCopy('صفحات الخدمات الطويلة', 'Long service pages'),
    richCopy('صفحات الثقة والإثبات', 'Trust and proof pages'),
    richCopy('صفحات القرار قبل التواصل', 'Pre-contact decision pages'),
    richCopy('صفحات الشركات متعددة الأقسام', 'Multi-section company pages'),
  ],
  cta: richCopy('حوّل التفاصيل إلى brief واضح', 'Turn the details into a clear brief'),
  accent,
  metrics: [
    { value: '8+', label: richCopy('كتل محتوى داخلية', 'internal content blocks') },
    { value: '5', label: richCopy('أنواع أدلة مختلفة', 'different proof types') },
    { value: '0', label: richCopy('كروت ضخمة بلا وظيفة', 'large cards without purpose') },
  ],
  faq: [
    {
      question: richCopy('هل كثرة التفاصيل ستجعل الصفحة ثقيلة؟', 'Will rich detail make the page heavy?'),
      answer: richCopy(
        'لا، لأن التفاصيل تقسم إلى وحدات قصيرة ومتنوعة، مع عناوين واضحة ومساحات قراءة مريحة على الديسكتوب والموبايل.',
        'No. Details are divided into short varied modules with clear headings and comfortable reading on desktop and mobile.',
      ),
    },
    {
      question: richCopy('كيف تختلف هذه الصفحة عن صفحة عادية؟', 'How is this different from a normal page?'),
      answer: richCopy(
        'الصفحة العادية تعرض معلومات، أما الصفحة العميقة فتقود قرار الزائر عبر سياق وإثبات ومقارنة وخطوة تالية.',
        'A normal page presents information; a deep page guides a visitor decision through context, proof, comparison, and a next step.',
      ),
    },
    {
      question: richCopy('هل يمكن إضافة صفحات أكثر لاحقاً؟', 'Can more pages be added later?'),
      answer: richCopy(
        'نعم، لأن القوالب مبنية كعائلات تصميم ومحتوى، مما يسمح بالتوسع بدون تكرار ممل أو فوضى في النافجيشن.',
        'Yes. The layouts are built as content and design families, allowing expansion without repetitive or chaotic navigation.',
      ),
    },
  ],
});

const makeDeepEnhancement = (page: DetailPageContent): DetailWorldEnhancement => ({
  insights: [
    { title: richCopy('إشارة القرار الأساسية', 'Primary decision signal'), body: page.summary },
    { title: richCopy('ما الذي يقلل التردد؟', 'What reduces hesitation?'), body: page.promise },
    { title: richCopy('لماذا هذه الصفحة مختلفة؟', 'Why this page is different'), body: richCopy('لأنها تجمع بين الشرح، الإثبات، والمقارنة بدل الاكتفاء بوصف قصير.', 'It combines explanation, proof, and comparison instead of relying on a short description.') },
    { title: richCopy('كيف تخدم الموبايل؟', 'How it serves mobile'), body: richCopy('كل كتلة قصيرة بما يكفي للقراءة على شاشة صغيرة، لكن مرتبطة بسياق الصفحة الكامل.', 'Each block is short enough for small screens while remaining connected to the full page context.') },
  ],
  comparison: [
    { before: richCopy('صفحة قصيرة تترك الأسئلة مفتوحة وتطلب التواصل بسرعة.', 'A short page leaves questions open and asks for contact too early.'), after: richCopy('صفحة طويلة منظمة تجيب وتثبت ثم تقترح الخطوة المناسبة.', 'A structured long page answers, proves, then suggests the right next step.') },
    { before: richCopy('نفس شكل الكروت يتكرر في كل صفحة داخلية.', 'The same card pattern repeats across internal pages.'), after: richCopy('كل عائلة صفحات لها إيقاع مختلف يناسب هدفها ومحتواها.', 'Each page family has a different rhythm that fits its goal and content.') },
    { before: richCopy('تفاصيل كثيرة بلا ترتيب تجعل الزائر يمر بسرعة.', 'Many unordered details make visitors skim away.'), after: richCopy('تفاصيل كثيرة مقسمة إلى مراحل تجعل القراءة أسهل وأعمق.', 'Many staged details make reading easier and deeper.') },
  ],
  roadmap: [
    { phase: '01', title: richCopy('تحديد السؤال', 'Define the question'), body: richCopy('نحدد السؤال التجاري أو النفسي الذي يجب أن تجيب عنه الصفحة.', 'We define the business or emotional question the page must answer.') },
    { phase: '02', title: richCopy('بناء السرد', 'Build the narrative'), body: richCopy('نرتب الوعد، الدليل، الاعتراضات، والمخرجات في تسلسل واضح.', 'We order the promise, proof, objections, and outputs in a clear sequence.') },
    { phase: '03', title: richCopy('تنويع العرض', 'Vary the presentation'), body: richCopy('نستخدم جداول، timelines، قوائم، وكتل glass حتى لا تبدو الصفحة كتلة نص واحدة.', 'We use tables, timelines, lists, and glass blocks so the page never feels like one wall of text.') },
    { phase: '04', title: richCopy('تحسين القراءة', 'Improve readability'), body: richCopy('نراجع الديسكتوب والموبايل للتأكد من أن كل قسم له مساحة ووظيفة.', 'We review desktop and mobile so every section has space and purpose.') },
  ],
  decisionMatrix: [
    { label: richCopy('القارئ السريع', 'Fast scanner'), value: richCopy('يحتاج عناوين ومؤشرات', 'Needs headings and signals'), note: richCopy('نضع خلاصة ومقاييس مبكرة تساعده على الفهم السريع.', 'We place summaries and metrics early to help quick understanding.') },
    { label: richCopy('القارئ المتردد', 'Hesitant reader'), value: richCopy('يحتاج مقارنة وضمانات', 'Needs comparison and reassurance'), note: richCopy('نضيف قبل/بعد وFAQ وأدلة ثقة في مواضع القرار.', 'We add before/after, FAQ, and trust proof at decision points.') },
    { label: richCopy('القارئ الجاد', 'Serious reader'), value: richCopy('يحتاج مراحل ومخرجات', 'Needs stages and deliverables'), note: richCopy('نوضح ماذا يحدث، ماذا يستلم، وكيف تقاس الجودة.', 'We explain what happens, what is delivered, and how quality is measured.') },
  ],
  scenarios: [
    { title: richCopy('زائر يريد فهم سريع', 'Visitor wants fast clarity'), body: richCopy('يرى العنوان، الوعد، والمقاييس ثم يقرر هل يكمل القراءة.', 'They see the title, promise, and metrics, then decide whether to keep reading.') },
    { title: richCopy('عميل يقارن بدائل', 'Client comparing options'), body: richCopy('يستخدم المقارنات والـ FAQ لمعرفة الفرق بين صفحة منظمة وصفحة شكلية.', 'They use comparisons and FAQs to see the difference between a structured page and a decorative one.') },
    { title: richCopy('فريق يريد تفاصيل تنفيذ', 'Team needs execution details'), body: richCopy('يراجع المراحل والمخرجات وقائمة الفحص قبل إرسال brief.', 'They review stages, deliverables, and checklist items before sending a brief.') },
  ],
  proofPoints: [
    { title: richCopy('عمق قابل للتصفح', 'Browsable depth'), body: richCopy('الصفحة طويلة لكنها مقسمة إلى وحدات يسهل مسحها وقراءتها.', 'The page is long but divided into units that are easy to scan and read.') },
    { title: richCopy('اختلاف بصري حقيقي', 'Real visual variety'), body: richCopy('كل عائلة تستخدم تركيبة مختلفة من الأقسام بدل تكرار نفس الكروت.', 'Each family uses a different section mix instead of repeating the same cards.') },
    { title: richCopy('محتوى يخدم القرار', 'Decision-focused content'), body: richCopy('كل فقرة مرتبطة بسؤال أو اعتراض أو خطوة تالية.', 'Every paragraph connects to a question, objection, or next step.') },
  ],
  timeline: [
    { phase: '01', title: richCopy('قراءة أولى', 'First read'), body: richCopy('التقاط المعنى من الهيرو والمقاييس.', 'Capture the meaning from hero and metrics.'), icon: 'Eye', color: 'cyan' },
    { phase: '02', title: richCopy('تفاصيل منظمة', 'Organized detail'), body: richCopy('الانتقال بين طبقات المحتوى بدون فراغات كبيرة.', 'Move between content layers without large empty gaps.'), icon: 'Layers', color: 'emerald' },
    { phase: '03', title: richCopy('قرار واضح', 'Clear decision'), body: richCopy('الوصول إلى CTA بعد إجابات كافية.', 'Reach the CTA after enough answers.'), icon: 'CheckCircle', color: 'amber' },
  ],
  toolsDeliverables: [
    { name: richCopy('Content Map', 'Content Map'), description: richCopy('خريطة تربط كل قسم بسؤال أو اعتراض.', 'A map connecting every section to a question or objection.'), icon: 'FileText', impact: richCopy('تمنع الحشو وتحافظ على التركيز.', 'Prevents filler and keeps focus.') },
    { name: richCopy('Decision Matrix', 'Decision Matrix'), description: richCopy('مصفوفة توضح احتياجات أنواع مختلفة من الزوار.', 'A matrix showing needs of different visitor types.'), icon: 'Grid', impact: richCopy('تجعل الصفحة مفيدة لأكثر من نوع قارئ.', 'Makes the page useful for more than one reader type.') },
    { name: richCopy('Launch Checklist', 'Launch Checklist'), description: richCopy('قائمة مراجعة قبل نشر أو توسيع الصفحة.', 'A checklist before publishing or expanding the page.'), icon: 'ListChecks', impact: richCopy('تقلل الأخطاء وتثبت الجودة.', 'Reduces mistakes and stabilizes quality.') },
  ],
  checklist: [
    { item: richCopy('الهيرو يحتوي صورة/فيديو ونص واضح', 'Hero has media and clear copy'), details: richCopy('لا يوجد كارت ضخم يحجب الخلفية أو يترك فراغاً بلا معنى.', 'No oversized card blocks the backdrop or leaves meaningless space.') },
    { item: richCopy('كل قسم يجيب سؤالاً مختلفاً', 'Each section answers a different question'), details: richCopy('العناوين ليست متكررة، وكل كتلة لها وظيفة قرار واضحة.', 'Headings are not repetitive, and every block has a clear decision role.') },
    { item: richCopy('الديسكتوب والموبايل لهما إيقاع مناسب', 'Desktop and mobile have proper rhythm'), details: richCopy('التفاصيل لا تتكدس على الموبايل ولا تترك فجوات كبيرة على الديسكتوب.', 'Details do not crowd mobile or leave large desktop gaps.') },
    { item: richCopy('لا توجد صور أشخاص كأفاتار للفيدباك', 'No person avatar photos for feedback'), details: richCopy('الثقة تظهر عبر اقتباس، رقم، أو رمز بصري لا عبر صور أشخاص.', 'Trust is shown through quote marks, metrics, or visual symbols rather than person photos.') },
  ],
});

void makeDeepEnhancement;

const addedHomePages = [
  makeInternalDetailPage('homepage-blueprint', '/home', richCopy('الرئيسية', 'Home'), 'editorial', richCopy('خريطة بناء الصفحة الرئيسية', 'Homepage blueprint'), richCopy('كيف تتحول الصفحة الرئيسية إلى خريطة قرار واضحة لا مجرد مقدمة جميلة', 'How the homepage becomes a clear decision map, not only a polished introduction'), richCopy('نرتب أول شاشة، أقسام الثقة، الخدمات، الأعمال، والأسئلة بحيث يفهم الزائر قيمة الشركة ويتحرك للخطوة التالية بثقة.', 'We order the first screen, trust sections, services, work, and questions so visitors understand value and move confidently to the next step.'), 'from-cyan-400/18 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('trust-layers', '/home', richCopy('الرئيسية', 'Home'), 'proof', richCopy('طبقات الثقة', 'Trust layers'), richCopy('أين تظهر الأدلة والضمانات داخل أول زيارة حتى لا يظل الزائر متردداً؟', 'Where proof and reassurance appear during the first visit so visitors do not stay hesitant'), richCopy('نوزع الشهادات، الأرقام، المنهجية، ونقاط الضمان في لحظات القراءة التي يظهر فيها التردد بدلاً من تركها في نهاية الصفحة.', 'We distribute testimonials, numbers, method, and reassurance at hesitation moments instead of leaving them at the bottom.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('conversion-path', '/home', richCopy('الرئيسية', 'Home'), 'method', richCopy('مسار التحويل', 'Conversion path'), richCopy('المسار العملي من قراءة أول عنوان إلى إرسال طلب تواصل جاد', 'The practical path from reading the first headline to sending a serious enquiry'), richCopy('نصمم الانتقالات والـ CTA والرسائل الصغيرة بحيث يشعر الزائر أن التواصل نتيجة طبيعية للفهم وليس ضغطاً مفاجئاً.', 'We design transitions, CTAs, and microcopy so contact feels like a natural result of understanding, not a sudden push.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('mobile-first-journey', '/home', richCopy('الرئيسية', 'Home'), 'method', richCopy('رحلة الموبايل أولاً', 'Mobile-first journey'), richCopy('كيف نحافظ على عمق الصفحة الرئيسية وهي تقرأ بسهولة على شاشة صغيرة؟', 'How we keep homepage depth easy to read on a small screen'), richCopy('نقسم المحتوى إلى وحدات قصيرة، أزرار واضحة، ومسافات مريحة حتى لا تتحول الصفحة الطويلة إلى تجربة مرهقة على الموبايل.', 'We divide content into short units, clear buttons, and comfortable spacing so a long page does not become tiring on mobile.'), 'from-sky-400/18 via-white/[0.03] to-violet-500/10'),
];

const addedAboutPages = [
  makeInternalDetailPage('quality-system', '/about', richCopy('من نحن', 'About'), 'method', richCopy('نظام الجودة والمراجعة', 'Quality and review system'), richCopy('كيف نراجع الصفحة قبل أن تصبح تجربة يراها العميل والزائر؟', 'How we review a page before it becomes an experience clients and visitors see'), richCopy('نحول الجودة إلى مراحل فحص واضحة: محتوى، تصميم، سرعة، تجاوب، روابط، وحالات تفاعل قبل التسليم.', 'We turn quality into clear review stages: content, design, speed, responsiveness, links, and interaction states before handoff.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('collaboration-style', '/about', richCopy('من نحن', 'About'), 'method', richCopy('طريقة التعاون مع العميل', 'Client collaboration style'), richCopy('تعاون واضح يقلل الاجتماعات الطويلة ويحافظ على قرار المشروع', 'Clear collaboration that reduces long meetings and protects project decisions'), richCopy('نرتب التواصل في ملاحظات مركزة، مراجعات مرحلية، وقرارات موثقة حتى يعرف العميل دائماً ما الذي تم وما القادم.', 'We organize communication through focused notes, staged reviews, and documented decisions so clients always know what is done and what comes next.'), 'from-cyan-400/18 via-white/[0.03] to-blue-500/10'),
  makeInternalDetailPage('tools-and-standards', '/about', richCopy('من نحن', 'About'), 'method', richCopy('الأدوات والمعايير', 'Tools and standards'), richCopy('المعايير التي تجعل الصفحة جميلة، سريعة، ومهيأة للنمو', 'The standards that make a page beautiful, fast, and ready to grow'), richCopy('نستخدم أدوات وممارسات تضمن اتساق المكونات، وضوح المحتوى، أداء جيد، وتجربة مستقرة على الديسكتوب والموبايل.', 'We use tools and practices that ensure component consistency, clear content, good performance, and stable desktop and mobile experiences.'), 'from-blue-400/16 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('why-notaq', '/about', richCopy('من نحن', 'About'), 'proof', richCopy('لماذا نُطق', 'Why Notaq'), richCopy('الفرق بين تنفيذ صفحة وبين بناء حضور رقمي يساعد على القرار', 'The difference between building a page and building a digital presence that supports decisions'), richCopy('نُطق تركز على المعنى، رحلة الزائر، الثقة، وقابلية التوسع؛ لذلك لا يبدو الموقع كقالب جميل بل كنظام بيع وفهم متكامل.', 'Notaq focuses on meaning, visitor journey, trust, and scalability, so the site feels like a complete understanding and sales system, not a nice template.'), 'from-violet-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('brand-clarity', '/about', richCopy('من نحن', 'About'), 'method', richCopy('وضوح البراند', 'Brand clarity'), richCopy('صفحة تشرح كيف يتحول البراند من اسم وشعار إلى رسالة مفهومة', 'A page about turning a brand from name and logo into a clear message'), richCopy('نربط الهوية بالرسائل، الجمهور، الاعتراضات، ونبرة الكتابة حتى يشعر الزائر أن البراند مفهوم وقابل للثقة.', 'We connect identity with messaging, audience, objections, and tone so the brand feels understandable and trustworthy.'), 'from-cyan-400/18 via-white/[0.03] to-blue-500/10'),
  makeInternalDetailPage('execution-quality', '/about', richCopy('من نحن', 'About'), 'method', richCopy('جودة التنفيذ', 'Execution quality'), richCopy('كيف نراجع التفاصيل الصغيرة قبل أن تتحول إلى تجربة منشورة', 'How small details are reviewed before becoming a live experience'), richCopy('الجودة تظهر في السرعة، الاتساق، وضوح التفاعل، واختبار كل حالة قبل أن يراها العميل أو الزائر.', 'Quality appears in speed, consistency, interaction clarity, and testing every state before clients or visitors see it.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('client-journey', '/about', richCopy('من نحن', 'About'), 'method', richCopy('رحلة العميل', 'Client journey'), richCopy('من أول رسالة إلى التسليم: كيف تبقى الرحلة واضحة وهادئة', 'From first message to handoff: how the journey stays clear and calm'), richCopy('نقسم التواصل إلى مراحل مفهومة حتى يعرف العميل ما الذي يحدث الآن، وما المطلوب منه، وما الذي سيحدث بعد ذلك.', 'We divide communication into clear stages so clients know what is happening now, what is needed from them, and what comes next.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('content-thinking', '/about', richCopy('من نحن', 'About'), 'editorial', richCopy('تفكير المحتوى', 'Content thinking'), richCopy('كيف نكتب الصفحة كمسار قرار وليس كفقرات جميلة فقط', 'How we write a page as a decision path, not just polished paragraphs'), richCopy('كل عنوان وفقرة وسؤال يتم وضعه لخدمة لحظة محددة في ذهن الزائر: فهم، ثقة، مقارنة، أو بدء تواصل.', 'Every heading, paragraph, and question serves a specific visitor moment: understanding, trust, comparison, or contact.'), 'from-violet-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('technical-standards', '/about', richCopy('من نحن', 'About'), 'method', richCopy('المعايير التقنية', 'Technical standards'), richCopy('تفاصيل الأداء والبنية التي تجعل الصفحة القوية قابلة للنمو', 'Performance and structure details that make a strong page scalable'), richCopy('لا نعامل الأداء والـ SEO والـ responsive كإضافات أخيرة، بل كجزء من التصميم والتنفيذ منذ البداية.', 'We do not treat performance, SEO, and responsiveness as afterthoughts; they are part of design and build from the start.'), 'from-sky-400/18 via-white/[0.03] to-emerald-500/10'),
];

const addedServicePages = [
  makeInternalDetailPage('service-audit', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('تشخيص الخدمة', 'Service audit'), richCopy('فحص سريع يكشف ماذا تحتاج الصفحة أو الخدمة قبل التنفيذ', 'A focused audit that reveals what a service page or offer needs before implementation'), richCopy('نراجع الرسالة، الجمهور، الاعتراضات، المنافسين، والنتيجة المطلوبة حتى يبدأ التنفيذ من قرار واضح لا تخمين.', 'We review message, audience, objections, competitors, and desired outcome so execution starts from clarity, not guessing.'), 'from-cyan-400/18 via-white/[0.03] to-blue-500/10'),
  makeInternalDetailPage('service-bundles', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('باقات حسب الهدف', 'Goal-based bundles'), richCopy('اختيار خدمات مترابطة حسب الهدف بدلاً من شراء عناصر متفرقة', 'Choosing connected services by goal instead of buying scattered items'), richCopy('نرتب الباقات حول أهداف واضحة: ثقة، مبيعات، إطلاق، تحسين، أو توسع، مع مخرجات مفهومة لكل مسار.', 'We arrange bundles around clear goals: trust, sales, launch, improvement, or growth, with understandable outputs for each path.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('launch-readiness', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('جاهزية الإطلاق', 'Launch readiness'), richCopy('قائمة فحص احترافية قبل نشر الموقع أو الصفحة للزوار', 'A professional checklist before publishing the site or page to visitors'), richCopy('نفحص المحتوى، الروابط، الأداء، الموبايل، SEO، رسائل التواصل، وحالات الخطأ حتى لا يظهر الإطلاق ناقصاً.', 'We check content, links, performance, mobile, SEO, contact messages, and error states so launch does not feel unfinished.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('support-maintenance', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('الدعم والتحسين', 'Support and maintenance'), richCopy('ما بعد التسليم: تحسين مستمر، متابعة، وتطوير للصفحات مع الوقت', 'After handoff: continuous improvement, monitoring, and page growth over time'), richCopy('نحافظ على استقرار الموقع ونقترح تحسينات للمحتوى والأداء والروابط حتى يظل الموقع مفيداً بعد الإطلاق.', 'We keep the site stable and suggest content, performance, and link improvements so it stays useful after launch.'), 'from-teal-400/16 via-white/[0.03] to-amber-500/10'),
  makeInternalDetailPage('integration-map', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('خريطة التكاملات', 'Integration map'), richCopy('ربط الموقع بالنماذج، التحليلات، الدفع، CRM، وأدوات التشغيل', 'Connecting the site with forms, analytics, payments, CRM, and operations tools'), richCopy('نحدد ما يجب ربطه، أين تظهر البيانات، وكيف لا يتحول التكامل إلى تعقيد يربك الفريق أو الزائر.', 'We define what should connect, where data appears, and how integrations avoid confusing teams or visitors.'), 'from-blue-400/16 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('growth-roadmap', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('خارطة النمو', 'Growth roadmap'), richCopy('كيف يتوسع الموقع بعد الإطلاق بصفحات وخدمات ومحتوى جديد', 'How the site expands after launch with new pages, services, and content'), richCopy('نرسم مسار نمو يضيف صفحات فرعية، مقالات، دراسات حالة، وتحسينات SEO بدون فقدان النظام البصري أو تجربة الزائر.', 'We map growth through subpages, articles, case studies, and SEO improvements without losing visual order or visitor experience.'), 'from-violet-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('seo', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('SEO عملي', 'Practical SEO'), richCopy('صفحات مفهومة للناس ومحركات البحث في نفس الوقت', 'Pages that make sense to people and search engines at once'), richCopy('نربط نية البحث بالبنية، المحتوى، السرعة، والروابط الداخلية حتى لا يكون SEO مجرد كلمات مفتاحية.', 'We connect search intent with structure, content, speed, and internal links so SEO is not just keywords.'), 'from-cyan-400/18 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('ui-ux', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('UI/UX', 'UI/UX'), richCopy('واجهات تجعل القرار والاستخدام أسهل على كل شاشة', 'Interfaces that make decisions and usage easier on every screen'), richCopy('نصمم التدفق، الحالات، الحركة، والنسخ الصغيرة بحيث يشعر المستخدم أن الواجهة تفهمه.', 'We design flow, states, motion, and microcopy so the interface feels like it understands the user.'), 'from-violet-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('landing-pages', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('Landing Pages', 'Landing Pages'), richCopy('صفحات هبوط طويلة تقنع بسرعة بدون ضغط أو زحام', 'Long landing pages that convince quickly without pressure or clutter'), richCopy('نرتب العرض من الوعد إلى الإثبات ثم الاعتراضات والـ CTA حتى لا تضيع الحملة بعد أول نقرة.', 'We order the offer from promise to proof, objections, and CTA so campaigns do not waste the first click.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('brand-content', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('الهوية والمحتوى', 'Brand and content'), richCopy('رسائل وهوية لفظية تجعل الموقع يبدو ناضجاً من أول شاشة', 'Messaging and verbal identity that make the site feel mature from the first screen'), richCopy('نحدد النبرة، الكلمات الأساسية، ترتيب الرسائل، وطريقة الحديث مع الجمهور في كل صفحة.', 'We define tone, key messages, message order, and how the brand speaks to the audience on every page.'), 'from-rose-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('web-apps', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('Web Apps', 'Web Apps'), richCopy('تطبيقات ويب واضحة قابلة للاستخدام والتوسع', 'Clear web apps that are usable and scalable'), richCopy('نحول العمليات المعقدة إلى شاشات وحالات وتدفقات عمل يمكن للمستخدم فهمها بسرعة.', 'We turn complex operations into screens, states, and workflows users can understand quickly.'), 'from-emerald-400/16 via-white/[0.03] to-sky-500/10'),
  makeInternalDetailPage('dashboards', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('Dashboards', 'Dashboards'), richCopy('لوحات تحكم تعرض القرار لا الأرقام فقط', 'Dashboards that show decisions, not just numbers'), richCopy('نصمم قراءة البيانات، الفلاتر، الحالات، والإشعارات حتى يعرف المستخدم ماذا يفعل بعد رؤية الرقم.', 'We design data reading, filters, states, and notifications so users know what to do after seeing a number.'), 'from-blue-400/16 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('maintenance', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('الصيانة والتحسين', 'Maintenance and optimization'), richCopy('تحسينات مستمرة تمنع الموقع من أن يشيخ بعد الإطلاق', 'Continuous improvements that keep the site from aging after launch'), richCopy('نراجع الأداء، المحتوى، الروابط، الحالات، والأقسام الجديدة حتى يبقى الموقع حي ومتطور.', 'We review performance, content, links, states, and new sections so the site stays alive and improving.'), 'from-teal-400/16 via-white/[0.03] to-amber-500/10'),
  makeInternalDetailPage('consultation', '/services', richCopy('الخدمات', 'Services'), 'service', richCopy('استشارة رقمية', 'Digital consultation'), richCopy('جلسة قرار تنظّم الفكرة قبل التصميم أو التنفيذ', 'A decision session that organizes the idea before design or build'), richCopy('نساعدك تحدد نوع الصفحة أو النظام، الأولويات، المخاطر، وما الذي يجب تنفيذه أولاً.', 'We help define the page or system type, priorities, risks, and what should be built first.'), 'from-cyan-400/16 via-white/[0.03] to-violet-500/10'),
];

const existingServicePageSlugs = new Set([
  ...serviceDetailPages.map((page) => page.slug),
  ...addedServicePages.map((page) => page.slug),
]);

const libraryServicePages = serviceLibrary
  .filter((service) => !existingServicePageSlugs.has(service.slug))
  .map((service) => ({
    ...makeInternalDetailPage(
      service.slug,
      '/services',
      richCopy('الخدمات', 'Services'),
      'service',
      service.eyebrow,
      service.title,
      service.summary,
      service.accent,
    ),
    audience: service.bestFor,
    promise: service.promise,
    deliverables: service.deliverables,
    useCases: service.useCases,
    metrics: [
      { value: '3+', label: richCopy('مخرجات عملية', 'practical deliverables') },
      { value: '4', label: richCopy('مراحل تنفيذ', 'delivery stages') },
      { value: '1', label: richCopy('مسار قرار واضح', 'clear decision path') },
    ],
  }));

const addedContactPages = [
  makeInternalDetailPage('project-readiness', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('جاهزية المشروع', 'Project readiness'), richCopy('هل الفكرة جاهزة للبداية أم تحتاج ترتيباً قبل أول رسالة؟', 'Is the idea ready to start, or does it need structure before the first message?'), richCopy('نوضح أقل معلومات تحتاجها للبداية: الهدف، الجمهور، نوع الصفحة، الأمثلة، والموعد المتوقع حتى يكون الرد الأول عملياً.', 'We clarify the minimum information needed to start: goal, audience, page type, examples, and expected timing so the first reply is practical.'), 'from-cyan-400/18 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('meeting-prep', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('التحضير لأول مكالمة', 'First call preparation'), richCopy('كيف تدخل أول مكالمة بأفكار مرتبة وأسئلة واضحة؟', 'How to enter the first call with organized ideas and clear questions'), richCopy('نجهز محاور النقاش حول الهدف، النطاق، المحتوى، الأولويات، والمخاطر حتى تصبح المكالمة قصيرة ومفيدة.', 'We prepare discussion points around goal, scope, content, priorities, and risks so the call stays short and useful.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('response-process', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('بعد رسالتك', 'After your message'), richCopy('ماذا يحدث داخل نُطق بعد أن ترسل تفاصيل مشروعك؟', 'What happens inside Notaq after you send your project details'), richCopy('نفرز الطلب، نحدد نوع الحل، نرسل أسئلة مركزة أو نطاقاً مبدئياً، ثم نرتب خطوة النقاش المناسبة.', 'We sort the request, define the solution type, send focused questions or initial scope, then arrange the right discussion step.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('scope-request', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('طلب نطاق مبدئي', 'Initial scope request'), richCopy('طريقة منظمة لطلب تقدير أولي بدون تفاصيل تقنية مرهقة', 'A structured way to request an initial estimate without exhausting technical details'), richCopy('نقسم طلب النطاق إلى صفحات، محتوى، تكاملات، مستوى تصميم، وجدول زمني حتى يظهر الحجم الحقيقي للمشروع مبكراً.', 'We divide scope request into pages, content, integrations, design level, and timeline so project size appears early.'), 'from-blue-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('pricing', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('توضيح النطاق', 'Scope clarity'), richCopy('ما الذي يحدد حجم الموقع أو النظام قبل بدء النقاش؟', 'What shapes the scope of a website or system before the discussion starts?'), richCopy('نشرح أثر عدد الصفحات، المحتوى، التكاملات، الحركة، والاختبارات حتى يصبح نطاق العمل واضحاً بدون مفاجآت.', 'We explain the effect of page count, content, integrations, motion, and testing so scope feels clear, not surprising.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('timeline', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('الجدول الزمني', 'Timeline'), richCopy('كيف يتحول المشروع إلى مراحل تسليم واضحة؟', 'How does a project become clear delivery stages?'), richCopy('نوضح ما الذي يحدث في أول أسبوع، متى تظهر النسخة الأولى، وكيف يتم التعامل مع المراجعات قبل الإطلاق.', 'We explain what happens in week one, when the first version appears, and how reviews are handled before launch.'), 'from-cyan-400/18 via-white/[0.03] to-blue-500/10'),
  makeInternalDetailPage('before-contact', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('قبل التواصل', 'Before contact'), richCopy('ماذا تجهز قبل أول رسالة حتى تبدأ من نقطة قوية؟', 'What should be prepared before the first message?'), richCopy('لا تحتاج ملف كامل، لكن معرفة الهدف، الجمهور، أمثلة قريبة، والموعد المتوقع تجعل أول رد أدق وأسرع.', 'You do not need a complete file, but knowing the goal, audience, references, and expected timing makes the first reply sharper and faster.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('decision-questions', '/contact', richCopy('تواصل معنا', 'Contact'), 'contact', richCopy('أسئلة القرار', 'Decision questions'), richCopy('أسئلة تساعدك تعرف هل تحتاج صفحة، موقع، متجر، أو نظام مخصص', 'Questions that help you know whether you need a page, site, store, or custom system'), richCopy('نحول الحيرة إلى اختيارات عملية بناء على الجمهور، الهدف، نوع المحتوى، وطريقة القياس بعد الإطلاق.', 'We turn uncertainty into practical choices based on audience, goal, content type, and post-launch measurement.'), 'from-violet-400/16 via-white/[0.03] to-cyan-500/10'),
];

const addedTestimonialPages = [
  makeInternalDetailPage('result-types', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('أنواع النتائج', 'Result types'), richCopy('ما الذي نقيسه بعد الإطلاق: ثقة، وضوح، سرعة، وتواصل؟', 'What we measure after launch: trust, clarity, speed, and contact quality'), richCopy('نقسم النتائج إلى إشارات عملية تساعد العميل الجديد على فهم نوع الأثر المتوقع من الموقع أو الصفحة.', 'We divide outcomes into practical signals that help new clients understand the expected impact of a site or page.'), 'from-cyan-400/18 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('client-before-after', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('قبل وبعد العميل', 'Client before and after'), richCopy('كيف تغيرت تجربة العميل من موقع مشتت إلى حضور واضح؟', 'How the client experience changed from a scattered site to a clear presence'), richCopy('نعرض التحول في الرسالة، الثقة، سهولة التصفح، وجودة الطلبات حتى تكون الشهادة قصة قرار لا مدحاً عاماً.', 'We show the shift in message, trust, browsing ease, and inquiry quality so the testimonial becomes a decision story, not general praise.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('review-audit', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('فحص رأي العميل', 'Review audit'), richCopy('كيف تقرأ شهادة العميل بعين عملية قبل اتخاذ قرار التعاون؟', 'How to read a client review practically before deciding to collaborate'), richCopy('نوضح الأسئلة التي تكشف نضج الشهادة: المشكلة، طريقة التعاون، الالتزام، الدعم، والنتيجة القابلة للملاحظة.', 'We clarify questions that reveal testimonial maturity: problem, collaboration, commitment, support, and observable result.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('proof-library', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('مكتبة أدلة الثقة', 'Proof library'), richCopy('تجميع الأدلة التي تطمئن الزائر بدون الاعتماد على رأي واحد فقط', 'Collecting proof that reassures visitors without relying on one opinion only'), richCopy('نمزج الاقتباسات، الأرقام، روابط الأعمال، حالات قبل/بعد، وطريقة العمل حتى تتكون صورة ثقة متكاملة.', 'We combine quotes, numbers, work links, before/after states, and workflow so a complete trust picture forms.'), 'from-blue-400/16 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('outcomes-proof', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('إثبات النتائج', 'Outcome proof'), richCopy('كيف تتحول الشهادة من رأي عام إلى دليل نتيجة؟', 'How does a testimonial become outcome proof?'), richCopy('نربط كل شهادة بسياق المشكلة، شكل التحسن، وما يمكن لعميل جديد أن يتعلمه من التجربة.', 'We connect each testimonial to the problem context, improvement shape, and what a new client can learn from the experience.'), 'from-cyan-400/18 via-white/[0.03] to-emerald-500/10'),
  makeInternalDetailPage('objections-handled', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('اعتراضات تم حلها', 'Handled objections'), richCopy('أسئلة الخوف التي يجب أن تجيب عنها شهادات العملاء', 'Fear questions that testimonials should answer'), richCopy('الزائر لا يبحث عن مدح فقط؛ يبحث عن إجابات حول الالتزام، الجودة، التواصل، وما يحدث عند ظهور تعديل.', 'Visitors are not looking for praise only; they need answers about commitment, quality, communication, and changes.'), 'from-amber-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('process-feedback', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('تجربة العمل', 'Process feedback'), richCopy('ما الذي شعر به العميل أثناء التنفيذ وليس بعده فقط؟', 'What did the client feel during the work, not only after it?'), richCopy('نبرز وضوح المراحل، سرعة الرد، طريقة المراجعة، وكيف تحول الغموض إلى خطوات مطمئنة.', 'We highlight clear stages, response speed, review style, and how ambiguity became reassuring steps.'), 'from-emerald-400/18 via-white/[0.03] to-cyan-500/10'),
  makeInternalDetailPage('trust-library', '/testimonials', richCopy('آراء العملاء', 'Testimonials'), 'proof', richCopy('مكتبة الثقة', 'Trust library'), richCopy('صفحة تجمع دلائل الثقة بدون الاعتماد على صور أشخاص', 'A page collecting trust proof without relying on person photos'), richCopy('الثقة تظهر عبر اقتباسات، أرقام، حالات قبل/بعد، وتفاصيل تنفيذ لا تحتاج أفاتار شخصي.', 'Trust appears through quotes, metrics, before/after states, and delivery details without personal avatars.'), 'from-blue-400/16 via-white/[0.03] to-cyan-500/10'),
];

homeDetailPages.push(...addedHomePages);
aboutDetailPages.push(...addedAboutPages);
serviceDetailPages.push(...addedServicePages, ...libraryServicePages);
contactDetailPages.push(...addedContactPages);
testimonialStoryPages.push(...addedTestimonialPages);

const addedDeepPages = [
  ...addedHomePages,
  ...addedAboutPages,
  ...addedServicePages,
  ...libraryServicePages,
  ...addedContactPages,
  ...addedTestimonialPages,
];

// Give each guide a concrete starting point, a worked example and a way to check the result.
export const guidePrompts: Record<string, [string, string, string, string]> = {
  'service-audit': ['شركة تراجع موقعها الحالي', 'A business reviewing its site', 'سجّل أول خطوة يتوقف عندها العميل أثناء طلب خدمة واختبرها بعد الإصلاح.', 'Record the first point where customers cannot proceed and retest it after the fix.'],
  'service-bundles': ['فريق يختار باقة خدمات', 'A team choosing a package', 'قارن البنود المشتركة في الباقات قبل حساب تكلفة الإضافات.', 'Compare shared items across packages before pricing extras.'],
  'launch-readiness': ['فريق يقترب من موعد النشر', 'A team close to launch', 'نفّذ طلبًا تجريبيًا من رابط الموقع النهائي وتأكد من استلام إشعار التأكيد.', 'Place a test order from the public URL and verify the confirmation arrives.'],
  'support-maintenance': ['مسؤول متابعة الموقع بعد الإطلاق', 'A post-launch site owner', 'اتفق على قناة البلاغات العاجلة وحدد ما يستدعي التدخل الفوري.', 'Agree on an urgent support channel and what qualifies for immediate action.'],
  'integration-map': ['شركة تربط أنظمة متعددة', 'A company connecting multiple systems', 'تتبّع طلبًا واحدًا من الموقع إلى النظام الداخلي باستخدام رقم مرجعي موحد.', 'Trace one request from the site to the internal system with a shared reference.'],
  'growth-roadmap': ['فريق يرتّب أولويات التوسع', 'A team prioritizing growth', 'حدّد مؤشرًا واحدًا لكل تجربة وموعدًا لمراجعة أثرها قبل توسيعها.', 'Assign one measure and a review date to each experiment before scaling up.'],
  'homepage-blueprint': ['زائر يتعرّف على الشركة لأول مرة', 'A first-time visitor', 'غطِّ القائمة واطلب من شخص تحديد الخدمة من أول شاشة.', 'Cover the menu and ask someone to identify the service from the first screen.'],
  'trust-layers': ['عميل يقارن بين عرضين', 'A buyer comparing two offers', 'ضع رابط العمل المنفذ بجوار الوعد الذي يثبته ثم جرّب فتحه من الهاتف.', 'Place the work sample beside the claim it supports and open it on a phone.'],
  'conversion-path': ['زائر مستعد لإرسال طلب', 'A visitor ready to enquire', 'أرسل طلبًا تجريبيًا وتحقق من وصول مصدر الزيارة مع الرسالة.', 'Send a test enquiry and check that its source arrives with the message.'],
  'mobile-first-journey': ['عميل يفتح الرابط من واتساب', 'A customer following a WhatsApp link', 'افتح لوحة المفاتيح وتأكد أن الحقل ورسالة الخطأ يظلان ظاهرين.', 'Open the keyboard and check that the active field and its error remain visible.'],
  'quality-system': ['مسؤول اعتماد النسخة النهائية', 'The release approver', 'أعد الاختبار بنفس الجهاز والخطوات التي ظهر فيها الخطأ أول مرة.', 'Retest with the device and steps that first exposed the issue.'],
  'collaboration-style': ['فريق يراجع التصميم عن بُعد', 'A distributed design review team', 'اربط كل تعليق برقم النسخة وحدد من يملك قرار إغلاقه.', 'Attach each comment to a version and name the person who can close it.'],
  'tools-and-standards': ['فريق سيتولى إدارة الموقع', 'The future site administrators', 'اطلب من محرر جديد نشر تعديل تجريبي بحسابه الخاص.', 'Ask a new editor to publish a test update using their own account.'],
  'why-notaq': ['صاحب شركة يختار شريك تنفيذ', 'An owner choosing a delivery partner', 'قارن ما ستستلمه عند نهاية العقد ومن يملك ملفات المصدر وحسابات الاستضافة.', 'Compare final handovers, source ownership and hosting account access.'],
  'brand-clarity': ['شركة تعيد تقديم هويتها', 'A company refreshing its identity', 'اعرض العنوان دون الشعار واسأل القارئ لمن تصلح الخدمة.', 'Show the headline without the logo and ask who the service is for.'],
  'execution-quality': ['فريق يختبر نسخة ما قبل النشر', 'A team testing the release candidate', 'جرّب اسم منتج طويلًا وصورة مفقودة وسلة فارغة قبل الموافقة.', 'Try a long product name, a missing image and an empty basket before approval.'],
  'client-journey': ['عميل يبدأ مشروعه الأول', 'A first-time project owner', 'سجّل ما يلزم اعتماده في كل محطة وما يتوقف على هذا الاعتماد.', 'Record each sign-off and what depends on it.'],
  'content-thinking': ['فريق يكتب صفحات الخدمات', 'A team writing service pages', 'اختر سؤالًا من مكالمات المبيعات وابحث عن إجابته دون استخدام القائمة.', 'Pick a sales question and find its answer without using the menu.'],
  'technical-standards': ['مسؤول يستلم موقعًا قابلًا للتوسع', 'A maintainer taking over a growing site', 'جرّب استعادة نسخة احتياطية في بيئة اختبار وسجّل الزمن الفعلي.', 'Restore a backup in a test environment and record the actual recovery time.'],
  'project-readiness': ['مدير يخطط لبداية المشروع', 'A manager planning kickoff', 'عيّن شخصًا وموعدًا لكل مادة ناقصة وحدد ما يمكن أن يبدأ بدونها.', 'Give each missing asset an owner and a date, then identify work that can proceed.'],
  'meeting-prep': ['فريق يستعد لأول مكالمة', 'A team preparing for a first call', 'أرسل رابطًا واحدًا قبل الاجتماع وحدد الجزء المطلوب مناقشته.', 'Share one link before the call and pinpoint what you want to discuss.'],
  'response-process': ['عميل أرسل تفاصيل الطلب', 'A client who sent an enquiry', 'احتفظ بمرجع الطلب وأضف أي ملفات لاحقة في نفس المحادثة.', 'Keep the enquiry reference and add later files to the same thread.'],
  'scope-request': ['شركة تطلب عرضًا أوليًا', 'A business requesting an estimate', 'افصل متطلبات يوم الإطلاق عن إضافات المرحلة التالية عند طلب التسعير.', 'Separate launch requirements from later additions when requesting prices.'],
  pricing: ['مشتري يقارن التكلفة الكلية', 'A buyer comparing total costs', 'اجمع تكلفة التنفيذ ورسوم التجديد والصيانة للسنة الأولى لكل عرض.', 'Add delivery, renewals and maintenance for the first year of each quote.'],
  timeline: ['فريق مرتبط بموعد حملة', 'A team working towards a campaign', 'ابدأ من موعد الحملة وعد للخلف مع احتساب وقت مراجعة المحتوى.', 'Work back from the campaign date and allow time for content review.'],
  'before-contact': ['صاحب نشاط يجهز رسالته', 'An owner drafting an enquiry', 'احذف بيانات العملاء من اللقطات وأرسل رابطًا عامًا للمثال المطلوب.', 'Redact customer data from screenshots and send a public example link.'],
  'decision-questions': ['مسؤول اعتماد التعاقد', 'A contract approver', 'دوّن ما يحدث عند طلب تغيير بعد الموافقة وكيف تُحسب تكلفته.', 'Record how changes after approval are handled and priced.'],
  'result-types': ['فريق يختار مؤشر النجاح', 'A team choosing a success measure', 'ميّز بين عدد الرسائل وعدد الطلبات التي تنطبق عليها شروط البيع.', 'Distinguish message volume from enquiries that meet sales criteria.'],
  'client-before-after': ['شركة تقيس أثر تحديث الموقع', 'A business measuring a redesign', 'قارن فترتين متساويتين ومن نفس مصدر الزيارات وسجّل أي تغيير في الإنفاق.', 'Compare equal periods from the same traffic source and note changes in spend.'],
  'review-audit': ['عميل يتحقق من شهادة منشورة', 'A buyer checking a testimonial', 'ابحث عن تاريخ التجربة ونوع الخدمة وما كان مسؤولية فريق المشروع.', 'Check when the work took place, the service and the team’s responsibilities.'],
  'proof-library': ['فريق يجمع أدلة التنفيذ', 'A team collecting delivery evidence', 'احفظ تاريخ كل لقطة وموافقة النشر وأخفِ بيانات الأطراف الأخرى.', 'Keep the capture date and publishing consent, and obscure third-party details.'],
  'outcomes-proof': ['مدير يراجع تقرير النتائج', 'A manager reviewing reported outcomes', 'اطلب تعريف المؤشر ومصدر القياس والقيمة التي بدأت منها المقارنة.', 'Ask for the metric definition, data source and baseline.'],
  'objections-handled': ['فريق لديه تحفظ قبل الاتفاق', 'A team with a pre-contract concern', 'حوّل الاعتراض إلى شرط قبول يمكن تجربته قبل التسليم.', 'Turn the concern into an acceptance test that can run before handover.'],
  'process-feedback': ['مدير يقيّم تجربة التعاون', 'A manager evaluating collaboration', 'اسأل كيف عولجت ملاحظة تأخرت عن موعد المراجعة ومن تابعها.', 'Ask how late feedback was handled and who followed up.'],
  'trust-library': ['عميل يبحث عن سابقة مشابهة', 'A buyer seeking comparable work', 'اختر مشروعًا يطابق طبيعة جمهورك وطريقة البيع حتى لو اختلف القطاع.', 'Choose work with a similar audience and sales process, even across industries.'],
};

for (const page of addedDeepPages) {
  const note = topicNotes[page.slug];
  const prompt = guidePrompts[page.slug];
  if (!note || !prompt) continue;
  page.audience = richCopy(prompt[0], prompt[1]);
  page.promise = note.artifact;
  page.sections = [
    { title: richCopy('مثال من الواقع', 'Example situation'), body: note.example },
    { title: richCopy('خطوة عملية', 'Recommended action'), body: note.check },
  ];
  page.deliverables = [note.artifact];
  page.useCases = [page.eyebrow];
  page.cta = richCopy('ناقش مشروعك مع نُطق', 'Discuss your project with Notaq');
  page.metrics = [];
  page.faq = [{
    question: richCopy(`كيف أراجع «${page.eyebrow.ar}» عمليًا؟`, `How can I check this in practice for ${page.eyebrow.en}?`),
    answer: richCopy(prompt[2], prompt[3]),
  }];
}

const makeBlogCategoryExpansion = (
  slug: string,
  label: LocalizedText,
  description: LocalizedText,
  categoryMatchers: string[],
  heroTitle: LocalizedText,
  heroLead: LocalizedText,
  servicePath: string,
  serviceLabel: LocalizedText,
): BlogCategoryPageContent => ({
  slug,
  label,
  description,
  categoryMatchers,
  heroTitle,
  heroLead,
  metrics: [
    { value: '6+', label: richCopy('محاور تفصيلية', 'deep themes') },
    { value: '4', label: richCopy('مراحل قرار', 'decision stages') },
    { value: '1', label: richCopy('مسار قراءة واضح', 'clear reading path') },
  ],
  pillars: [
    { stage: richCopy('السياق', 'Context'), title: richCopy('المقال الجيد يبدأ بسؤال تجاري واضح', 'A useful article starts with a clear business question'), body: richCopy('نربط كل موضوع بسؤال يواجه صاحب الشركة أو الزائر، حتى يصبح المحتوى جزءاً من القرار لا نصاً منفصلاً عن الموقع.', 'We connect every topic to a question facing the business owner or visitor, so content becomes part of the decision rather than detached text.') },
    { stage: richCopy('المنهج', 'Method'), title: richCopy('نرتب الأفكار كرحلة فهم', 'We order ideas as an understanding journey'), body: richCopy('نبدأ بالمشكلة، ثم نوضح الخيارات، ثم نعرض أمثلة ونتائج وخطوات عملية يمكن تطبيقها.', 'We begin with the problem, clarify options, then show examples, outcomes, and practical steps.') },
    { stage: richCopy('التنفيذ', 'Execution'), title: richCopy('الروابط الداخلية تربط المقال بالخدمة', 'Internal links connect the article to the service'), body: richCopy('كل صفحة تصنيف تساعد القارئ على الانتقال من الفكرة إلى خدمة أو مثال عمل أو brief مناسب.', 'Every category page helps readers move from an idea to a service, work example, or suitable brief.') },
    { stage: richCopy('النتيجة', 'Outcome'), title: richCopy('محتوى يرفع جودة السؤال القادم', 'Content improves the next enquiry'), body: richCopy('القارئ الذي يفهم الموضوع جيداً يرسل طلباً أوضح وأسئلة أنضج، وهذا يختصر وقت البداية.', 'A reader who understands the topic sends a clearer request and more mature questions, shortening the start.') },
  ],
  process: [
    { step: '01', title: richCopy('تحديد نية القارئ', 'Define reader intent'), body: richCopy('نحدد هل القارئ يبحث عن فهم، مقارنة، قرار شراء، أو خطة تنفيذ.', 'We define whether the reader wants understanding, comparison, purchase decision, or an execution plan.') },
    { step: '02', title: richCopy('بناء محاور المقالات', 'Build article themes'), body: richCopy('نقسم الموضوع إلى زوايا عملية يمكن ربطها بخدمات ومشاريع حقيقية.', 'We divide the topic into practical angles that can connect to real services and projects.') },
    { step: '03', title: richCopy('ربط المحتوى بالموقع', 'Connect content to the site'), body: richCopy('نضيف روابط داخلية ومسارات قراءة تساعد على اكتشاف الخدمات المناسبة.', 'We add internal links and reading paths that help discover suitable services.') },
    { step: '04', title: richCopy('قياس الأثر', 'Measure impact'), body: richCopy('نراجع القراءة، الضغط على الروابط، وجودة طلبات التواصل القادمة من المحتوى.', 'We review reading, link clicks, and the quality of contact requests coming from content.') },
  ],
  deepDives: [
    { title: richCopy('النية قبل العنوان', 'Intent before headline'), body: richCopy('العنوان لا يكتب ليبدو جذاباً فقط، بل ليطابق سؤال القارئ ونقطة القرار التي يعيشها.', 'The headline is not only attractive; it matches the reader question and current decision point.') },
    { title: richCopy('أمثلة لا تنظير', 'Examples over theory'), body: richCopy('الأمثلة الواقعية تجعل المقال أقرب لقرار العميل من الشرح العام.', 'Real examples bring the article closer to client decisions than generic explanation.') },
    { title: richCopy('تصنيف يخدم التصفح', 'Category supports browsing'), body: richCopy('صفحة التصنيف ليست أرشيفاً؛ هي مدخل منظم لفهم الموضوع من عدة زوايا.', 'A category page is not an archive; it is an organized entry point for understanding the topic from several angles.') },
    { title: richCopy('CTA مناسب للمرحلة', 'Stage-aware CTA'), body: richCopy('القارئ المبكر يحتاج مقالة أخرى، والقارئ الجاد يحتاج خدمة أو brief أو تواصل مباشر.', 'An early reader needs another article, while a serious reader needs a service, brief, or direct contact.') },
  ],
  faq: [
    { question: richCopy('هل صفحات التصنيف مفيدة للزائر أم فقط للـ SEO؟', 'Are category pages useful for visitors or only SEO?'), answer: richCopy('هي مفيدة للطرفين عندما تعرض الموضوع كمسار قراءة واضح وتربطه بخدمات ومقالات قريبة.', 'They help both when they present the topic as a clear reading path and connect it to nearby services and articles.') },
    { question: richCopy('هل نحتاج محتوى كثيراً لكل تصنيف؟', 'Do we need a lot of content for every category?'), answer: richCopy('الأهم هو جودة المحاور والربط الداخلي. يمكن البدء بعدد محدود من المقالات ثم التوسع تدريجياً.', 'Theme quality and internal linking matter most. You can start with a limited set of articles and expand gradually.') },
  ],
  servicePath,
  serviceLabel,
});

blogCategoryPages.push(
  makeBlogCategoryExpansion(
    'websites',
    richCopy('مواقع الشركات', 'Company websites'),
    richCopy('مقالات عن بناء مواقع شركات واضحة، مقنعة، وقابلة للتوسع.', 'Articles about building clear, persuasive, and scalable company websites.'),
    ['Company Website', 'مواقع الشركات', 'Website'],
    richCopy('موقع الشركة ليس تعريفاً مختصراً، بل نظام ثقة يقود الزائر خطوة بخطوة', 'A company website is not a short profile, but a trust system that guides visitors step by step'),
    richCopy('هذا التصنيف يجمع أفكار نُطق حول الصفحة الرئيسية، صفحات الخدمات، الأدلة، الأسئلة، والتواصل كمنظومة واحدة.', 'This category gathers Notaq thinking around homepages, service pages, proof, questions, and contact as one system.'),
    '/services/company-websites',
    richCopy('استكشف بناء مواقع الشركات', 'Explore company website builds'),
  ),
  makeBlogCategoryExpansion(
    'ai',
    richCopy('الذكاء الاصطناعي', 'AI'),
    richCopy('مقالات عن منتجات AI، المساعدات الذكية، والثقة في واجهات الذكاء الاصطناعي.', 'Articles about AI products, smart assistants, and trust in AI interfaces.'),
    ['AI', 'Artificial Intelligence', 'الذكاء الاصطناعي'],
    richCopy('منتجات AI الناجحة تشرح قدراتها وحدودها قبل أن تطلب ثقة المستخدم', 'Successful AI products explain capabilities and limits before asking for user trust'),
    richCopy('نكتب عن واجهات AI، صياغة الأوامر، حالات عدم اليقين، والتجارب التي تجعل الذكاء الاصطناعي مفهوماً وقابلاً للاستخدام.', 'We write about AI interfaces, prompt guidance, uncertainty states, and experiences that make AI understandable and usable.'),
    '/services/ai-products',
    richCopy('استكشف منتجات AI', 'Explore AI products'),
  ),
  makeBlogCategoryExpansion(
    'content-strategy',
    richCopy('استراتيجية المحتوى', 'Content strategy'),
    richCopy('مقالات عن ترتيب الرسائل، كتابة الصفحات، وتحويل المحتوى إلى مسار قرار.', 'Articles about message order, page writing, and turning content into a decision path.'),
    ['Content Strategy', 'Copywriting', 'استراتيجية المحتوى'],
    richCopy('المحتوى الاحترافي لا يملأ الصفحة، بل يقلل تردد الزائر ويشرح القرار', 'Professional content does not fill the page; it reduces hesitation and explains the decision'),
    richCopy('هذا التصنيف يركز على هندسة الرسائل، العناوين، الأسئلة، المقارنات، وطريقة ظهور الأدلة داخل الصفحة.', 'This category focuses on message architecture, headings, questions, comparisons, and how proof appears on the page.'),
    '/about/content-thinking',
    richCopy('استكشف تفكير المحتوى', 'Explore content thinking'),
  ),
  makeBlogCategoryExpansion(
    'launch-guides',
    richCopy('أدلة الإطلاق', 'Launch guides'),
    richCopy('مقالات وقوائم فحص قبل إطلاق الموقع أو الصفحة أو النظام.', 'Articles and checklists before launching a site, page, or system.'),
    ['Launch', 'Checklist', 'إطلاق'],
    richCopy('الإطلاق الناجح يبدأ قبل النشر بفحص المحتوى، الأداء، الروابط، والرحلة', 'A successful launch starts before publishing by checking content, performance, links, and journey'),
    richCopy('نجمع هنا ما يحتاجه الفريق قبل الإطلاق: جاهزية الصفحة، الموبايل، SEO، النماذج، التحليلات، ورسائل ما بعد التواصل.', 'This gathers what teams need before launch: page readiness, mobile, SEO, forms, analytics, and post-contact messages.'),
    '/services/launch-readiness',
    richCopy('استكشف جاهزية الإطلاق', 'Explore launch readiness'),
  ),
);

export const navGroups: NavGroup[] = [
  {
    id: 'home',
    labelKey: 'nav.home',
    fallbackLabel: { ar: 'الرئيسية', en: 'Home' },
    description: { ar: 'ابدأ من الصورة العامة ثم انتقل للتفاصيل المهمة.', en: 'Start with the big picture, then move into the key details.' },
    mainTo: '/',
    cta: { ar: 'اذهب للرئيسية', en: 'Go home' },
    items: [
      { label: { ar: 'نظرة عامة', en: 'Overview' }, description: { ar: 'واجهة الموقع الرئيسية.', en: 'Main website entry.' }, to: '/' },
      ...homeDetailPages.map((page) => ({
        label: page.eyebrow,
        description: page.summary,
        to: `/home/${page.slug}`,
      })),
    ],
  },
  {
    id: 'about',
    labelKey: 'nav.about',
    fallbackLabel: { ar: 'من نحن', en: 'About' },
    description: { ar: 'تعرف على القصة والمنهجية والقيم وراء نُطق.', en: 'Explore the story, method, and values behind Notaq.' },
    mainTo: '/about',
    cta: { ar: 'من نحن', en: 'About' },
    items: aboutDetailPages.map((page) => ({
      label: page.eyebrow,
      description: page.summary,
      to: `/about/${page.slug}`,
    })),
  },
  {
    id: 'services',
    labelKey: 'nav.services',
    fallbackLabel: { ar: 'خدماتنا', en: 'Services' },
    description: { ar: 'اختيارات واضحة حسب نوع المشروع الذي تحتاجه.', en: 'Clear choices based on the project you need.' },
    mainTo: '/services',
    cta: { ar: 'كل الخدمات', en: 'All services' },
    items: serviceDetailPages.map((page) => ({
      label: page.eyebrow,
      description: page.summary,
      to: `/services/${page.slug}`,
    })),
  },
  {
    id: 'projects',
    labelKey: 'nav.projects',
    fallbackLabel: { ar: 'سابقة أعمالنا', en: 'Our Work' },
    description: { ar: 'شاهد الأعمال من أكثر من زاوية: مشاريع، قصص، معرض، وأرقام.', en: 'Explore work through projects, stories, gallery, and numbers.' },
    mainTo: '/projects',
    cta: { ar: 'كل الأعمال', en: 'All work' },
    items: [
      { label: { ar: 'كل الأعمال المنشورة', en: 'All published work' }, description: { ar: 'مشاريع حية تعرض شكل النتيجة وتجربة الصفحات.', en: 'Live projects showing the outcome and page experience.' }, to: '/projects' },
      { label: { ar: 'دراسات حالة تفصيلية', en: 'Detailed case studies' }, description: { ar: 'التحدي، التفكير، الحل، والنتائج بعد التنفيذ.', en: 'Challenge, thinking, solution, and post-build results.' }, to: '/case-studies' },
      { label: { ar: 'معرض بصري للأعمال', en: 'Visual portfolio gallery' }, description: { ar: 'لقطات وصور تساعدك ترى مستوى التنفيذ والتفاصيل.', en: 'Visual snapshots that reveal execution quality and detail.' }, to: '/gallery' },
      { label: { ar: 'لوحة نتائج وإحصائيات', en: 'Results and stats dashboard' }, description: { ar: 'أرقام عن العرض، التنظيم، والأثر القابل للملاحظة.', en: 'Numbers about presentation, structure, and observable impact.' }, to: '/stats' },
      { label: { ar: 'التحديات والحلول', en: 'Challenges and solutions' }, description: { ar: 'اقرأ كيف نحل مشاكل الوضوح والثقة داخل المشاريع.', en: 'See how clarity and trust problems are solved inside projects.' }, to: '/case-studies' },
    ],
  },
  {
    id: 'blog',
    labelKey: 'nav.blog',
    fallbackLabel: { ar: 'المدونة', en: 'Blog' },
    description: { ar: 'مقالات عملية تساعدك على فهم قيمة الموقع.', en: 'Practical articles that help you understand website value.' },
    mainTo: '/blog',
    cta: { ar: 'المقالات', en: 'Articles' },
    items: [
      { label: { ar: 'المقالات', en: 'Articles' }, description: { ar: 'أحدث محتوى نُطق.', en: 'Latest Notaq content.' }, to: '/blog' },
      ...blogCategoryPages.map((category) => ({
        label: category.label,
        description: category.description,
        to: `/blog/category/${category.slug}`,
      })),
    ],
  },
  {
    id: 'testimonials',
    labelKey: 'nav.testimonials',
    fallbackLabel: { ar: 'آراء العملاء', en: 'Testimonials' },
    description: { ar: 'دلائل ثقة وقصص عن أثر الوضوح بعد الإطلاق.', en: 'Trust proof and stories about clarity after launch.' },
    mainTo: '/testimonials',
    cta: { ar: 'كل الآراء', en: 'All testimonials' },
    items: [
      { label: { ar: 'كل الآراء', en: 'All testimonials' }, description: { ar: 'تعليقات العملاء.', en: 'Client feedback.' }, to: '/testimonials' },
      ...testimonialStoryPages.map((page) => ({
        label: page.eyebrow,
        description: page.summary,
        to: `/testimonials/${page.slug}`,
      })),
    ],
  },
  {
    id: 'contact',
    labelKey: 'nav.contact',
    fallbackLabel: { ar: 'تواصل معنا', en: 'Contact' },
    description: { ar: 'اختر طريقة البداية الأنسب: رسالة مباشرة أو brief سريع.', en: 'Choose the best starting point: direct message or quick brief.' },
    mainTo: '/contact',
    cta: { ar: 'تواصل الآن', en: 'Contact now' },
    items: [
      { label: { ar: 'نموذج التواصل', en: 'Contact form' }, description: { ar: 'أرسل تفاصيل الاحتياج.', en: 'Send the project need.' }, to: '/contact' },
      { label: { ar: 'Brief سريع', en: 'Quick brief' }, description: { ar: 'رتب متطلبات شركتك قبل التواصل.', en: 'Organize your company requirements before contact.' }, to: '/contact/brief' },
      ...contactDetailPages.map((page) => ({
        label: page.eyebrow,
        description: page.summary,
        to: `/contact/${page.slug}`,
      })),
    ],
  },
];

export const allDetailRoutes = [
  ...homeDetailPages.map((page) => `/home/${page.slug}`),
  ...aboutDetailPages.map((page) => `/about/${page.slug}`),
  ...serviceDetailPages.map((page) => `/services/${page.slug}`),
  '/contact/brief',
  ...contactDetailPages.map((page) => `/contact/${page.slug}`),
  ...testimonialStoryPages.map((page) => `/testimonials/${page.slug}`),
  ...blogCategoryPages.map((page) => `/blog/category/${page.slug}`),
];
