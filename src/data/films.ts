type Film = {
  file: string;
  silent?: string;
  duration: string;
  ratio: 'wide' | 'portrait' | 'square' | 'tall';
  ar: { title: string; description: string };
  en: { title: string; description: string };
};

export const films = {
  intro: {
    file: 'Notaq_Story_60s_v2', duration: '1:00', ratio: 'portrait',
    ar: { title: 'دقيقة مع نُطق', description: 'من موقع قاعة مناسبات إلى متجر للمياه، شاهد كيف يتغيّر التصميم حسب ما يحتاجه عميلك.' },
    en: { title: 'A minute with Notaq', description: 'From a venue website to a water store, see how the design adapts to the customer’s task.' },
  },
  story: {
    file: 'Notaq_Story_Voice_9x16_VO', silent: 'Notaq_Story_Voice_9x16_NoVoice', duration: '1:00', ratio: 'portrait',
    ar: { title: 'كيف يراك العميل قبل أول مكالمة؟', description: 'جولة في أعمال نُطق توضّح كيف نقدّم نشاط الشركة ونقرّب خدماتها من الزائر.' },
    en: { title: 'Before the first call', description: 'Explore how Notaq introduces a business and brings its services within reach.' },
  },
  tour: {
    file: 'Notaq_Final_v2', duration: '8:51', ratio: 'wide',
    ar: { title: 'جولة موسّعة داخل المشاريع', description: 'تصفّح معنا شاشات المواقع والمنصات بالتفصيل. استخدم شريط التشغيل للانتقال إلى التجربة الأقرب لمشروعك.' },
    en: { title: 'An extended portfolio tour', description: 'Walk through websites and platforms in detail. Use the timeline to jump to the experience closest to your project.' },
  },
  services: {
    file: 'Notaq_Services_Voice_4x5_VO', silent: 'Notaq_Services_Voice_4x5_NoVoice', duration: '0:58', ratio: 'tall',
    ar: { title: 'أي خدمة تناسب فكرتك؟', description: 'تعرّف على الفروق بين المتاجر والمنصات ومواقع الشركات، وما يؤثر في وقت التسليم.' },
    en: { title: 'Which service fits your idea?', description: 'Compare stores, platforms and company websites, and see what influences delivery time.' },
  },
  faq: {
    file: 'Notaq_FAQ_Voice_1x1_VO', silent: 'Notaq_FAQ_Voice_1x1_NoVoice', duration: '0:48', ratio: 'square',
    ar: { title: 'أسئلة قبل بدء المشروع', description: 'هل تحتاج خبرة تقنية؟ وهل يعمل الموقع على الهاتف؟ اسمع إجابات مختصرة قبل قراءة التفاصيل.' },
    en: { title: 'Before you get started', description: 'Do you need technical experience? Will the site work on a phone? Hear the short answers first.' },
  },
  journey: {
    file: 'Notaq_Journey_16x9', duration: '0:40', ratio: 'wide',
    ar: { title: 'من الفكرة إلى الإطلاق', description: 'تتبّع انتقال المشروع من فهم المطلوب إلى تصميم الواجهات ثم البرمجة.' },
    en: { title: 'From idea to launch', description: 'Follow a project from initial requirements through interface design and development.' },
  },
  sectors: {
    file: 'Notaq_Sectors_1x1', duration: '0:44', ratio: 'square',
    ar: { title: 'ستة قطاعات وتجارب مختلفة', description: 'قارن طريقة عرض المعلومات في منصة تعليمية بواجهة متجر يختار منه العميل منتجًا.' },
    en: { title: 'Six sectors, different experiences', description: 'Compare the information on a learning platform with how customers select products in a store.' },
  },
  compare: {
    file: 'Notaq_Compare_Story_9x16', duration: '0:42', ratio: 'portrait',
    ar: { title: 'قبل اختيار شركة التنفيذ', description: 'قارن آلية التواصل وسياسة التعديلات إلى جانب السعر قبل اتخاذ القرار.' },
    en: { title: 'Choosing a delivery partner', description: 'Consider communication and revision policies alongside the price when comparing offers.' },
  },
  samples: {
    file: 'Notaq_Story_60s', duration: '1:00', ratio: 'portrait',
    ar: { title: 'من أعمالنا إلى قرارك', description: 'شاهد واجهات لمشاريع مختلفة واختر منها ما يسهّل على جمهورك الوصول للخدمة.' },
    en: { title: 'From examples to a decision', description: 'Look through the interfaces and identify what would make your service easier to reach.' },
  },
} satisfies Record<string, Film>;
