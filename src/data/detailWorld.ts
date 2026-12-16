import { aboutDetailPages, contactDetailPages, homeDetailPages, serviceDetailPages, testimonialStoryPages, guidePrompts, richCopy, type DetailPageContent, type DetailWorldEnhancement } from './company';
import { topicNotes } from './topicNotes';

export const detailWorldEnhancements: Record<string, DetailWorldEnhancement> = {
  '/home/visitor-journey': {
    metrics: [
      { value: '6+', label: { ar: 'نقاط انتقال رئيسية في الرحلة', en: 'key journey transition points' } },
      { value: '4', label: { ar: 'لحظات ثقة حرجة قبل التواصل', en: 'critical trust moments before contact' } },
      { value: '1', label: { ar: 'مسار قرار متكامل ومترابط', en: 'complete and integrated decision path' } },
      { value: '75%', label: { ar: 'زيادة في الاحتفاظ بالانتباه', en: 'increase in attention retention' } }
    ],
    insights: [
      { title: { ar: 'الانطباع الأول ونافذة الثواني الثلاث', en: 'First Impression and the Three-Second Window' }, body: { ar: 'أول شاشة يجب أن تجيب عن ثلاثة أسئلة مصيرية للزائر: من أنتم؟ ماذا تقدمون؟ ولماذا أنتم الخيار الأنسب لي؟ إذا لم تصله الإجابة في 3 ثوانٍ فسيغادر فوراً.', en: 'The first screen must answer three critical questions: who you are, what you offer, and why you are the right choice. If not answered in 3 seconds, they will leave.' } },
      { title: { ar: 'الانتقال السلس وهندسة الأقسام', en: 'Seamless Transitions and Section Architecture' }, body: { ar: 'كل قسم يمهد ذهنياً وفكرياً للقسم الذي يليه. ننتقل بالزائر من الوعد المثير للاهتمام، إلى الدليل الداعم، ثم الخدمة المفصلة، فالأعمال السابقة، وانتهاءً بالتواصل.', en: 'Each section prepares the mind for the next. We guide visitors from an exciting promise to supporting proof, detailed services, past work, and finally contact.' } },
      { title: { ar: 'نقاط طمأنة وتوزيع أدلة الثقة', en: 'Reassurance Points and Trust Distribution' }, body: { ar: 'لا نكدس شهادات العملاء أو إثباتات القوة في نهاية الصفحة فقط. نقوم بتوزيعها بذكاء عند نقاط التردد المتوقعة لتبديد مخاوف الزائر وتثبيت قراره.', en: 'We do not pile testimonials or proofs only at the bottom. We distribute them smartly at expected hesitation points to dispel fears and reinforce decisions.' } },
      { title: { ar: 'تبسيط الخيارات وتقليل الحمل المعرفي', en: 'Simplifying Options and Cognitive Load Reduction' }, body: { ar: 'كثرة الخيارات المتشابهة تشل حركة الزائر. نقوم بهيكلة وتصنيف الخدمات بطريقة تجعل المقارنة والاختيار بديهياً وتلقائياً دون أي جهد فكري.', en: 'Too many similar options paralyze visitors. We structure and categorize services to make comparison and choice intuitive without mental strain.' } },
      { title: { ar: 'نداء الفعل البصري والسياقي', en: 'Visual and Contextual Calls to Action' }, body: { ar: 'زر تواصل معنا ليس مجرد عنصر ملون. إنه دعوة لتتويج الفهم الذي تشكل لدى الزائر، ويجب أن يوضح بدقة ماذا سيحدث بعد الضغط عليه لزرع الاطمئنان.', en: 'The call to action is not just a colored button. It is the culmination of the understanding formed by visitors, clearly showing what happens after clicking.' } },
      { title: { ar: 'تحليل سلوك التصفح على الهواتف', en: 'Analyzing Mobile Browsing Behavior' }, body: { ar: 'جرّب الانتقال من أول عنوان إلى طلب الخدمة بيد واحدة. راقب سهولة الوصول إلى الزر وثبات مكانه أثناء تحميل الصور.', en: 'Try moving from the first headline to a service request with one hand. Check that the button stays within reach as images load.' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'جذب الانتباه الأولي', en: 'Initial Attention Capture' }, body: { ar: 'صياغة رسالة هوية واضحة ومباشرة تخاطب احتياج العميل مباشرة.', en: 'Drafting a clear, direct identity message that speaks to client needs.' } },
      { phase: '02', title: { ar: 'فتح مسارات الاستكشاف', en: 'Opening Exploration Paths' }, body: { ar: 'عرض أقسام الخدمات بطريقة تسمح لكل زائر باختيار ما يناسب حالته.', en: 'Presenting service sections so every visitor can select what fits their case.' } },
      { phase: '03', title: { ar: 'تقديم الأدلة الداعمة', en: 'Providing Supporting Proof' }, body: { ar: 'إبراز المشاريع السابقة والأرقام الحقيقية التي تثبت جودة التنفيذ.', en: 'Highlighting past projects and real numbers that prove delivery quality.' } },
      { phase: '04', title: { ar: 'تبديد الاعتراضات والشكوك', en: 'Dispelling Objections and Doubts' }, body: { ar: 'عرض إجابات واضحة وحاسمة للأسئلة الشائعة التي تعطل البداية.', en: 'Displaying clear, decisive answers to common questions that stall progress.' } },
      { phase: '05', title: { ar: 'تسهيل قنوات الاتصال', en: 'Facilitating Contact Channels' }, body: { ar: 'توفير خيارات تواصل متعددة ومريحة تبدأ من النموذج وتصل للواتساب.', en: 'Providing multiple convenient contact options ranging from forms to WhatsApp.' } }
    ],
    decisionMatrix: [
      { label: { ar: 'زيارات من إعلانات سريعة', en: 'Ad Traffic Visits' }, value: { ar: 'موجز مركز ودليل قريب', en: 'Focused brief and nearby proof' }, note: { ar: 'نقدم رسالة مباشرة مع دليل ثقة بارز فوراً.', en: 'We show a direct message with prominent trust proof immediately.' } },
      { label: { ar: 'زيارات من محركات البحث SEO', en: 'SEO Search Traffic' }, value: { ar: 'إجابة النية ومقالات مرجعية', en: 'Intent answers and reference articles' }, note: { ar: 'نربط العنوان بنية البحث ونسهل تصفح التفاصيل العميقة.', en: 'We tie headings to search intent and make deep details easy to browse.' } },
      { label: { ar: 'زيارات عبر توصيات وإحالات', en: 'Referral and Recommendation' }, value: { ar: 'تفصيل المنهجية وقيم التشغيل', en: 'Detailed method and operational values' }, note: { ar: 'نركز على إظهار النضج والخبرة العملية لبناء الثقة الكاملة.', en: 'We focus on showing maturity and practical expertise to build full trust.' } }
    ],
    scenarios: [
      { title: { ar: 'الزائر السريع والمشغول', en: 'The Busy and Hurried Visitor' }, body: { ar: 'يبحث عن الكلمات المفتاحية وأزرار الحركة المباشرة. نقدم له تلخيصاً ممتازاً وهيكلاً بصرياً سريعاً يقرأ في أقل من دقيقة.', en: 'Looks for key phrases and direct action buttons. We offer an excellent summary and a fast visual layout readable in under a minute.' } },
      { title: { ar: 'المحلل المتردد والباحث', en: 'The Analytical and Hesitant Researcher' }, body: { ar: 'يقرأ التفاصيل بعناية، ويقارن المخرجات، ويبحث عن الضمانات والأسئلة الشائعة. نوفر له مصفوفات مقارنة وكتلاً بصرية غنية.', en: 'Reads details carefully, compares deliverables, and seeks guarantees and FAQs. We provide comparison matrices and rich visual blocks.' } },
      { title: { ar: 'العميل الذي مر بتجربة سيئة سابقاً', en: 'The Previously Burned Client' }, body: { ar: 'يشكك في كل الوعود. نركز في رحلته على كشف منهجية العمل الواقعية وخطوات التسليم والتراجع عن الأخطاء والضمانات الواضحة.', en: 'Skeptical of all promises. We focus on showing our realistic working method, delivery stages, error handling, and clear guarantees.' } }
    ],
    faq: [
      { question: { ar: 'هل هناك طول مثالي للصفحة الرئيسية للموقع؟', en: 'Is there an ideal length for the homepage?' }, answer: { ar: 'لا يوجد طول محدد بالبكسل، لكن الطول المثالي يتحدد بعدد الإجابات اللازمة لتبديد تردد الزائر المستهدف وتمهيد قراره.', en: 'There is no fixed pixel length. The ideal length is defined by the number of answers needed to resolve visitor hesitation.' } },
      { question: { ar: 'كيف نمنع ازدحام الصفحة الرئيسية رغم كثرة التفاصيل؟', en: 'How do we prevent clutter on a homepage despite rich details?' }, answer: { ar: 'من خلال تقسيم المحتوى إلى طبقات بصرية مختلفة، واستخدام كتل تفاعلية قابلة للطي أو التمرير لحفظ مساحة التنفس البصري.', en: 'By dividing content into visual layers and using interactive collapsible/scrollable blocks to preserve breathing room.' } },
      { question: { ar: 'ما أهمية الترتيب السياقي للأقسام؟', en: 'What is the importance of contextual section ordering?' }, answer: { ar: 'الترتيب السياقي يحاكي الحوار الطبيعي؛ لا تسأل العميل عن التواصل قبل أن تقنعه بالقيمة وتثبت له قدرتك.', en: 'Contextual ordering mimics natural dialogue; you do not ask a client to contact you before convincing them of value and proving capability.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'لحظة الدخول والانطباع الأول', en: 'Entry and First Impression' }, body: { ar: 'عرض الهوية الواضحة وتقليل معدل الارتداد المباشر للزوار.', en: 'Showing clear identity and reducing immediate visitor bounce rates.' }, icon: 'Eye', color: 'cyan' },
      { phase: '02', title: { ar: 'الفهم المبدئي للخدمات', en: 'Basic Service Understanding' }, body: { ar: 'تصفح أقسام الخدمات وتحديد المسار المناسب لاحتياج العميل.', en: 'Browsing service sections and identifying the right path for client needs.' }, icon: 'Compass', color: 'emerald' },
      { phase: '03', title: { ar: 'مراجعة أدلة الثقة والتأكيد', en: 'Reviewing Trust Proof and Confirmation' }, body: { ar: 'الاطلاع على الأعمال السابقة وأرقام الأداء وشهادات العملاء.', en: 'Viewing past work, performance metrics, and client reviews.' }, icon: 'CheckCircle', color: 'amber' },
      { phase: '04', title: { ar: 'إزالة المخاوف والتردد', en: 'Addressing Fears and Hesitation' }, body: { ar: 'المرور بالأسئلة الشائعة ومصفوفات المقارنة لفهم الفروق بشكل دقيق.', en: 'Going through FAQs and comparison matrices to understand precise differences.' }, icon: 'HelpCircle', color: 'purple' },
      { phase: '05', title: { ar: 'اتخاذ خطوة التواصل الفعلي', en: 'Taking Actual Contact Action' }, body: { ar: 'الضغط على نداء الفعل المناسب والانتقال إلى صفحة التواصل أو الـ brief.', en: 'Clicking the right call to action and moving to the contact page or brief.' }, icon: 'ArrowUpLeft', color: 'cyan' }
    ],
    statsCounter: [
      { number: '3s', label: { ar: 'زمن تحديد القيمة الأساسية', en: 'Core value perception time' }, description: { ar: 'الوقت اللازم ليفهم العميل هوية الخدمة بدقة.', en: 'Time needed for clients to understand the service identity.' } },
      { number: '45%', label: { ar: 'زيادة في معدل القراءة العميقة', en: 'Increase in deep reading rate' }, description: { ar: 'بسبب هيكلة النصوص وتنويع كتل العرض البصرية.', en: 'Thanks to text structuring and varied visual display blocks.' } },
      { number: '2.5x', label: { ar: 'تحسن في نسب التحويل للتواصل', en: 'Improvement in contact conversions' }, description: { ar: 'عندما تسير الرحلة وفق تسلسل منطقي يقنع العقل ويطمئن القلب.', en: 'When the journey follows a logical sequence that convinces and reassures.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'مخطط تدفق رحلة المستخدم', en: 'User Journey Flowchart' }, description: { ar: 'رسم بياني كامل لمسارات الزوار داخل الصفحة وتوقعات حركتهم.', en: 'A complete diagram of visitor paths and their expected movement.' }, icon: 'Layers', impact: { ar: 'يمنع التضارب ويضمن توجيه الزوار بكفاءة نحو CTA.', en: 'Prevents conflict and ensures efficient user guidance toward CTA.' } },
      { name: { ar: 'وثيقة توزيع أدلة الثقة', en: 'Trust Asset Map' }, description: { ar: 'تحديد نقاط التردد وربطها بالشهادة أو الرقم المناسب لتبديدها.', en: 'Identifying hesitation points and mapping them to reviews or metrics.' }, icon: 'Shield', impact: { ar: 'يرفع معدل الاطمئنان في اللحظات الحرجة من القراءة.', en: 'Raises comfort levels during critical moments of reading.' } },
      { name: { ar: 'هندسة نداءات الفعل المتنوعة', en: 'Contextual CTA Framework' }, description: { ar: 'تصميم دعوات حركة تتناسب مع حالة القارئ في كل قسم.', en: 'Designing action prompts tailored to reader states in each section.' }, icon: 'Zap', impact: { ar: 'يضمن ألا يفوت العميل فرصة البداية بمجرد نضج قراره.', en: 'Ensures clients do not miss starting once their decision matures.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'بفضل إعادة تنظيم رحلة الزائر في صفحتنا الرئيسية، تضاعفت طلبات الخدمات الجادة وانخفضت الرسائل العشوائية بنسبة 60% لأن العميل أصبح يأتي وهو يعلم تماماً ما الذي يستلمه.', en: 'Thanks to reorganization of the visitor journey on our homepage, serious service inquiries doubled and random messages dropped by 60%.' },
      author: { ar: 'المهندس رامي خلف', en: 'Eng. Ramy Khalaf' },
      role: { ar: 'المدير التنفيذي لشركة التقنية الأولى', en: 'CEO of First Tech Co.' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      impact: { ar: 'تحول كامل من عشوائية الرسائل إلى جودة الطلبات ونضج العملاء.', en: 'Complete transition from random inquiries to high-quality, mature clients.' }
    },
    checklist: [
      { item: { ar: 'الرسالة الأساسية فوق الطية مباشرة ومفهومة', en: 'Hero message above the fold is clear' }, details: { ar: 'تأكد من عدم حاجة الزائر للتمرير ليفهم الخدمة الأساسية التي تقدمها.', en: 'Ensure visitors do not need to scroll to grasp the core service you offer.' } },
      { item: { ar: 'تدرج منطقي للأقسام (وعد -> دليل -> تفصيل)', en: 'Logical section flow (promise -> proof -> detail)' }, details: { ar: 'لا تطلب من العميل شيئاً قبل أن تقدم له مبرراً عملياً للاقتناع.', en: 'Do not ask the client for anything before giving them a practical reason to believe.' } },
      { item: { ar: 'وجود أدلة اجتماعية قريبة من أزرار التحويل الرئيسية', en: 'Social proof near main conversion buttons' }, details: { ar: 'وضع شهادة صغيرة أو رقم أداء يقلل التردد في آخر ثانية قبل الضغط.', en: 'Placing a small review or metric reduces last-second hesitation before clicking.' } },
      { item: { ar: 'توفير خيارات تواصل هادئة وأخرى سريعة', en: 'Providing both calm and fast contact options' }, details: { ar: 'النموذج للطلبات المنظمة والواتساب للمستعجلين لضمان كسب الجميع.', en: 'Form for organized requests and WhatsApp for urgent ones to capture all leads.' } }
    ]
  },
  '/home/pre-project-questions': {
    metrics: [
      { value: '12+', label: { ar: 'اعتراضاً شائعاً تم تفكيكه وإجابته', en: 'common objections analyzed & answered' } },
      { value: '3', label: { ar: 'مستويات إجابة متكاملة بصرية وسياقية', en: 'complete response levels (visual & context)' } },
      { value: '0', label: { ar: 'مساحات غموض أو قلق قبل البداية', en: 'uncertainty or anxiety before starting' } },
      { value: '92%', label: { ar: 'نسبة رضا العملاء عن وضوح العملية', en: 'client satisfaction rate on process clarity' } }
    ],
    comparison: [
      { before: { ar: 'يسأل العميل عن التفاصيل مباشرة كأول سؤال لعدم معرفته بالنطاق ومخرجات الجودة.', en: 'Clients ask about details first because scope and quality deliverables are vague.' }, after: { ar: 'يرى العميل بوضوح العوامل المؤثرة على نطاق التنفيذ ومخرجات الجودة وقيمة كل مخرج بالتفصيل.', en: 'Clients clearly see factors shaping execution scope, quality outputs, and the value of each.' } },
      { before: { ar: 'الخوف والقلق من بطء الرد، الاختفاء، أو عدم جودة الدعم الفني يمنعان العميل من المبادرة.', en: 'Fear of slow replies, disappearance, or poor support blocks client initiative.' }, after: { ar: 'تظهر بوضوح خريطة الدعم، الاستجابة للرسائل، مراحل المراجعة والمتابعة، مما يزرع الأمان.', en: 'A clear map of support response, review stages, and follow-up builds immediate safety.' } },
      { before: { ar: 'العميل يقلق من فقدان ملكية الكود أو التصاميم أو الارتهان الدائم لفريق المطورين.', en: 'Clients fear losing code/design ownership or being locked in with developers.' }, after: { ar: 'نصوص واضحة تثبت تسليم كافة الأصول والملفات المفتوحة والملكية القانونية والتدريب الشامل.', en: 'Clear statements prove delivery of all open-source assets, legal ownership, and training.' } }
    ],
    decisionMatrix: [
      { label: { ar: 'نطاق التنفيذ والقرار', en: 'Execution Scope and Decision' }, value: { ar: 'نطاق مرن ومتناسب', en: 'Flexible and proportional scope' }, note: { ar: 'توضيح عناصر النطاق وتأثير كل ميزة على قيمة الموقع ومخرجاته.', en: 'Clarifying scope elements and how each feature shapes the site value and outputs.' } },
      { label: { ar: 'الجدول الزمني والوقت', en: 'Timeline and Project Timing' }, value: { ar: 'تسليم مرحلي واضح وبالمواعيد', en: 'Phased delivery with clear deadlines' }, note: { ar: 'تحديد جدول زمني دقيق لكل مرحلة مع حوافز للالتزام وتوضيح شروط التسليم.', en: 'Setting a precise timeline for each stage with commitment incentives and handoff rules.' } },
      { label: { ar: 'ملكية الموقع والملفات المفتوحة', en: 'Site Ownership and Open Files' }, value: { ar: 'ملكية قانونية كاملة للعميل', en: 'Complete legal ownership for client' }, note: { ar: 'كافة التصاميم البرمجية والأصول الرقمية تسلم للعميل دون قيود أو احتكار.', en: 'All design files, code, and digital assets are handed over without lock-ins.' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'فرز الاحتياج الأولي وتحديد الهدف', en: 'Need Sorting and Goal Definition' }, body: { ar: 'مناقشة حجم المشروع، الجمهور المستهدف، ونوع الموقع أو النظام المطلوب.', en: 'Discussing project size, target audience, and the type of site or system.' } },
      { phase: '02', title: { ar: 'تحديد النطاق التفصيلي والمخرجات', en: 'Detailed Scope and Deliverables' }, body: { ar: 'الاتفاق على عدد الصفحات، نوع المحتوى، والتفاعلات المطلوبة لمنع الهدر.', en: 'Agreeing on page count, content type, and interactions to prevent waste.' } },
      { phase: '03', title: { ar: 'كتابة العرض والاتفاق القانوني', en: 'Proposal Writing and Legal Agreement' }, body: { ar: 'صياغة عقد يوضح الحقوق والواجبات والمواعيد والملكية بشكل قانوني سليم.', en: 'Drafting an agreement outlining rights, duties, dates, and legal ownership.' } },
      { phase: '04', title: { ar: 'بدء التنفيذ والتقارير الأسبوعية', en: 'Execution Start and Weekly Reports' }, body: { ar: 'متابعة حية للمراحل مع مراجعات دورية تمنع انحراف المشروع عن مساره.', en: 'Live stage monitoring with periodic reviews preventing project drift.' } }
    ],
    proofPoints: [
      { title: { ar: 'عقد يضمن كامل الحقوق والالتزامات', en: 'Contracts Guaranteeing All Rights' }, body: { ar: 'نحن لا نعمل بكلمات شفهية؛ كل التفاصيل والمواعيد والمخرجات والملكية موثقة في عقد ملزم قانوناً.', en: 'We do not work on verbal promises; all details, dates, outputs, and ownership are legally binding.' } },
      { title: { ar: 'تسليم الملفات المفتوحة والأصول الرقمية', en: 'Handoff of Open Source Files & Assets' }, body: { ar: 'تصاميم Figma، كود GitHub، حسابات الاستضافة كلها ملكك، ولا نربطك باشتراكات احتكارية.', en: 'Figma designs, GitHub code, hosting credentials are all yours. No lock-in subscriptions.' } },
      { title: { ar: 'إجابة الاعتراضات قبل حدوثها للثقة', en: 'Answering Objections Early for Trust' }, body: { ar: 'الوضوح التام في الإجابة عن الدعم والضمان وطرق التعديل يمنحك راحة البال قبل البداية.', en: 'Complete transparency about support, guarantees, and edits gives you peace of mind from day one.' } }
    ],
    faq: [
      { question: { ar: 'كيف أضمن عدم تأخر تسليم مشروعي؟', en: 'How do I ensure my project delivery is not delayed?' }, answer: { ar: 'نعتمد على جدول زمني مقسم لمهام أسبوعية، مع شروط جزئية واضحة في العقد تضمن حقوقك ومسؤوليتنا الكاملة.', en: 'We rely on a schedule split into weekly tasks, with clear contractual penalties ensuring your rights.' } },
      { question: { ar: 'ماذا لو أردت تعديل شيء بعد التسليم النهائي؟', en: 'What if I want to edit something after final delivery?' }, answer: { ar: 'نوفر فترة دعم مجانية كافية للتأكد من استقرار التشغيل، مع باقات صيانة مرنة للمستقبل إذا رغبت.', en: 'We provide a generous free support period to verify stability, with flexible maintenance plans for the future.' } },
      { question: { ar: 'هل تساعدون في كتابة محتوى الموقع؟', en: 'Do you help write website content?' }, answer: { ar: 'نعم، هندسة وكتابة المحتوى التسويقي والتشغيلي باللغتين جزء أصيل من خدماتنا لضمان جودة الإقناع.', en: 'Yes, copywriting and content architecture in both languages is a core part of our delivery.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'إرسال طلب الاستفسار المبدئي', en: 'Sending Initial Inquiry Request' }, body: { ar: 'تقديم فكرة عامة عن المشروع عبر موقعنا أو قنوات الاتصال.', en: 'Submitting a general project idea via our site or communication channels.' }, icon: 'MessageSquare', color: 'cyan' },
      { phase: '02', title: { ar: 'جلسة النقاش والتشخيص وحجم العمل', en: 'Discussion, Diagnosis & Scope Session' }, body: { ar: 'مكالمة أو مراسلة لتوضيح التفاصيل وفهم طبيعة الجمهور المستهدف.', en: 'A call or messages to clarify details and understand target audience needs.' }, icon: 'Phone', color: 'emerald' },
      { phase: '03', title: { ar: 'استلام مقترح النطاق والوقت', en: 'Receiving Scope and Timeline Proposal' }, body: { ar: 'تصور متكامل يوضح مسار التنفيذ والمخرجات وجدول التسليم.', en: 'A complete outline detailing execution paths, deliverables, and delivery schedule.' }, icon: 'FileText', color: 'amber' },
      { phase: '04', title: { ar: 'توقيع العقد الرسمي والملكية القانونية', en: 'Signing Formal Contract & Ownership' }, body: { ar: 'توثيق الاتفاق وبدء العمل رسمياً وفق المواعيد المقررة.', en: 'Signing the contract and starting work officially under agreed dates.' }, icon: 'Shield', color: 'purple' }
    ],
    statsCounter: [
      { number: '100%', label: { ar: 'ملكية قانونية مضمونة للعميل', en: 'Guaranteed legal client ownership' }, description: { ar: 'تسليم كامل الملفات والتصاميم المفتوحة دون أي تعقيد.', en: 'Handoff of all open source files and designs with no hassle.' } },
      { number: '24h', label: { ar: 'أقصى وقت للاستجابة للدعم', en: 'Maximum support response time' }, description: { ar: 'نحن ملتزمون بالرد والتعامل السريع مع أي استفسار فني.', en: 'We are committed to fast replies and action for any technical query.' } },
      { number: '0%', label: { ar: 'مفاجآت غير واضحة في النطاق', en: 'Unclear scope surprises' }, description: { ar: 'النطاق واضح ومقسم بالتفصيل حسب مراحل التسليم في العقد.', en: 'Scope is clear and detailed based on delivery stages in the contract.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'مسودة العقد والاتفاق القانوني الموحد', en: 'Unified Legal Agreement Template' }, description: { ar: 'عقد يوضح النطاق والمخرجات والملكية والجدول الزمني لحمايتك.', en: 'A contract defining scope, deliverables, ownership, and timeline to protect you.' }, icon: 'FileCheck', impact: { ar: 'يحول التفاهم الشفهي إلى التزام حقيقي وموثق.', en: 'Turns verbal agreements into documented, real commitment.' } },
      { name: { ar: 'خريطة توزيع مراحل التسليم الأسبوعي', en: 'Weekly Delivery Milestone Map' }, description: { ar: 'مخطط زمني تفصيلي يوضح متى تستلم وتراجع كل شاشة وقسم.', en: 'A detailed timeline showing when you receive and review each screen and section.' }, icon: 'Calendar', impact: { ar: 'يمنع التوتر ويجعلك على دراية تامة بسير العمل باستمرار.', en: 'Prevents anxiety, keeping you fully aware of work progress.' } },
      { name: { ar: 'دليل مخرجات Handoff الكاملة للعميل', en: 'Complete Handoff Deliverables Guide' }, description: { ar: 'قائمة بكافة الأصول والملفات والحسابات التي سيتم تسليمها لك.', en: 'A list of all assets, files, and accounts that will be handed over to you.' }, icon: 'BookOpen', impact: { ar: 'يضمن ألا تنسى أو تفقد أي جزء من استثمارك الرقمي.', en: 'Ensures you do not forget or lose any part of your digital investment.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'قبل التعاقد مع نُطق، كان أكبر خوفي هو التأخير والاختفاء بعد الدفع كما حدث معنا سابقاً. لكن الوضوح والجدول الزمني والعقد الرسمي جعلونا نشعر بالأمان والاحترافية منذ أول لحظة.', en: 'Before hiring Notaq, my biggest fear was delay and disappearance after payment. But the clarity, timeline, and formal contract made us feel safe and professional.' },
      author: { ar: 'المهندس طارق منصور', en: 'Eng. Tarek Mansour' },
      role: { ar: 'المدير الفني لشركة روافد للاستثمار', en: 'Technical Director at Rawafed Investment' },
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      impact: { ar: 'تحول كامل نحو الثقة والأمان النفسي أثناء البناء والتشغيل.', en: 'Complete shift toward confidence and peace of mind during build and operation.' }
    },
    checklist: [
      { item: { ar: 'العقد يضم شروطاً واضحة للملكية القانونية والأصول', en: 'Contract has clear clauses for legal ownership and assets' }, details: { ar: 'تأكد أن كافة تصاميم Figma وأكواد GitHub ستكون ملكيتك المطلقة.', en: 'Verify that all Figma designs and GitHub code will be your absolute property.' } },
      { item: { ar: 'تحديد جدول زمني مقسم بوضوح وله أوقات مراجعة', en: 'Setting a clearly divided schedule with review slots' }, details: { ar: 'منعاً للتأخير الفوضوي، يجب مراجعة العمل أسبوعاً بأسبوع.', en: 'To prevent messy delays, review the work week by week.' } },
      { item: { ar: 'توضيح آلية ونوع الدعم الفني بعد الإطلاق وخلاله', en: 'Clarifying the support mechanism during and after launch' }, details: { ar: 'تأكد من وجود فترة ضمان كافية للتعامل مع أي مشاكل برمجية طارئة.', en: 'Ensure there is a sufficient warranty period to handle any emergency code issues.' } }
    ]
  },
  '/about/story': {
    metrics: [
      { value: '5', label: { ar: 'محطات تطور وصياغة لطريقة العمل', en: 'milestones shaping the work method' } },
      { value: '3', label: { ar: 'تحولات هيكلية من مجرد تنفيذ إلى شراكة', en: 'structural shifts from execution to partnership' } },
      { value: '1', label: { ar: 'صوت وهوية واحدة قوية ومفهومة للعلامة', en: 'one strong and understandable brand voice' } },
      { value: '8+', label: { ar: 'سنوات خبرة متراكمة في هندسة الحضور الرقمي', en: 'years of combined digital presence expertise' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'البداية من مشكلة وضوح الحضور العربي', en: 'Starting with Arabic Clarity Issues' }, body: { ar: 'اكتشفنا أن المشكلة في أغلب المواقع ليست ضعف التصميم الجمالي، بل أن الزوار يخرجون دون فهم العرض لغموض اللغة والمحتوى.', en: 'We realized that the issue with most sites is not visuals, but that visitors leave without understanding the offer due to vague copy.' } },
      { phase: '02', title: { ar: 'التركيز على هندسة تجربة اتخاذ القرار', en: 'Focusing on Decision UX Architecture' }, body: { ar: 'انتقلنا من بناء صفحات تقليدية إلى تصميم رحلة متكاملة للقرار: وعود واضحة، أدلة عملية، ومسارات تواصل هادئة.', en: 'We moved from building standard pages to designing integrated decision journeys: clear promises, practical proof, and calm contact paths.' } },
      { phase: '03', title: { ar: 'إطلاق وتأسيس منهجية نُطق الخاصة', en: 'Launching Notaq Method' }, body: { ar: 'قمنا بصياغة منهجية عمل صارمة تضمن جودة النصوص، وسلاسة الواجهات، وقابلية التوسع التقني دون تشتت.', en: 'We defined a strict working method ensuring copy quality, smooth interfaces, and technical scalability without drift.' } },
      { phase: '04', title: { ar: 'الشراكة الرقمية والنمو المستمر للعملاء', en: 'Digital Partnership and Client Growth' }, body: { ar: 'نحن لا نسلم شاشات ونمضي؛ نحن نبني أصلاً تجارياً حقيقياً يخدم المبيعات ويعزز مكانة العلامة لسنوات.', en: 'We do not just hand over screens and walk away; we build a real business asset that supports sales and brand value for years.' } }
    ],
    comparison: [
      { before: { ar: 'قصة تعريفية قصيرة ومملة تظهر كفقرة تسويقية عامة ومكررة مثل باقي الشركات.', en: 'A short, boring bio paragraph that feels generic and repeated.' }, after: { ar: 'قصة تشغيلية واقعية تكشف طريقة تفكيرنا، خبراتنا، ولماذا نهتم بأدق التفاصيل التشغيلية.', en: 'An operational, realistic story revealing how we think, our experience, and our focus on operational details.' } },
      { before: { ar: 'الزائر يرى مجرد خدمات مبعثرة دون معرفة الفلسفة والخبرة التي تقف خلف صياغتها وتطويرها.', en: 'Visitors see scattered services without knowing the philosophy and expertise behind them.' }, after: { ar: 'الزائر يربط كل خدمة بمبدأ تشغيلي ناضج، وخبرة عملية حقيقية، وطريقة تسليم منظمة.', en: 'Visitors connect each service to a mature principle, real-world experience, and structured delivery.' } }
    ],
    scenarios: [
      { title: { ar: 'الشركات التي تريد إظهار نضجها المؤسسي', en: 'Companies Needing to Show Corporate Maturity' }, body: { ar: 'تساعدهم قصة نُطق على صياغة تاريخهم وقيمهم كسلسلة قرارات عملية تثبت للعميل جدارتهم وثباتهم.', en: 'Notaq story helps them frame their history and values as practical choices proving capability and reliability.' } },
      { title: { ar: 'العلامات الخدمية التي تعتمد على الثقة العالية', en: 'Service Brands Depending on High Trust' }, body: { ar: 'ترتب القصة طريقة التفكير لجعل العميل يشعر أنه يتعاون مع خبراء يفهمون مشكلته وليس مجرد منفذين.', en: 'The story structures the mindset to make clients feel they are partnering with experts who understand their issues, not just builders.' } }
    ],
    proofPoints: [
      { title: { ar: 'القصة أداة إقناع وبناء ثقة أساسية', en: 'Story as a Core Trust and Persuasion Tool' }, body: { ar: 'كل سطر في قصتنا يبرهن على مبدأ تشغيلي مثل الالتزام بالجودة، حماية وضوح المحتوى، أو تسهيل حياة العميل.', en: 'Every line in our story demonstrates an operational principle like quality, content clarity, or client convenience.' } },
      { title: { ar: 'طريقة عمل حية وموثقة بالتجارب', en: 'A Living Working Method Documented by Experience' }, body: { ar: 'تطور قصتنا يعكس نضج قراراتنا البرمجية والتصميمية وابتكارنا الدائم لحلول وضوح الحضور الرقمي.', en: 'Our story evolution reflects the maturity of our code and design choices, innovating clarity for digital presence.' } }
    ],
    faq: [
      { question: { ar: 'لماذا تركز قصة نُطق على الوضوح قبل الجمال البصري؟', en: 'Why does Notaq Story focus on clarity before visual beauty?' }, answer: { ar: 'لأن أجمل واجهة في العالم لن تجلب لك عملاء إذا كان زائرك لا يفهم ما تقدمه وكيف يساعده.', en: 'Because the most beautiful interface will not bring clients if visitors do not grasp what you offer and how it helps them.' } },
      { question: { ar: 'كيف تفيد قصة العلامة التجارية في قرار العميل؟', en: 'How does a brand story aid client decisions?' }, answer: { ar: 'توضح للعميل النضج التشغيلي وخبرة الفريق، وتثبت له أن هناك منهجية وفلسفة حقيقية تقود العمل.', en: 'It shows operational maturity and team expertise, proving that a real methodology and philosophy guide the work.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'مرحلة التأسيس وتحديد الفجوة الرقمية', en: 'Founding Phase & Digital Gap Identification' }, body: { ar: 'ملاحظة ضعف وضوح المواقع العربية وتشتت محتواها الخدمي.', en: 'Noticing poor clarity and cluttered service content in Arabic websites.' }, icon: 'Sparkles', color: 'cyan' },
      { phase: '02', title: { ar: 'تطوير منهجية هندسة ووضوح المحتوى', en: 'Developing Content Architecture Method' }, body: { ar: 'ابتكار قواعد الترتيب السياقي وهيكلة كتل العرض الفاخرة.', en: 'Creating rules for contextual ordering and structuring luxury display blocks.' }, icon: 'GitMerge', color: 'emerald' },
      { phase: '03', title: { ar: 'تكامل الخدمات البرمجية والتصميمية المتطورة', en: 'Integrating Advanced Dev & Design Services' }, body: { ar: 'بناء الصفحات كنظام حضور متكامل سريع وبسيط وقابل للتمدد.', en: 'Building pages as an integrated presence system that is fast, simple, and scalable.' }, icon: 'Cpu', color: 'amber' },
      { phase: '04', title: { ar: 'الوصول إلى النموذج الحالي لـ نُطق كشريك ثقة', en: 'Reaching the Current Notaq Trust Partner Model' }, body: { ar: 'تقديم حضور ناضج وخدمات مخصصة تحقق للشركات الريادة الرقمية.', en: 'Delivering mature presence and tailored services that give companies digital leadership.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '8+', label: { ar: 'سنوات من هندسة الحضور الرقمي', en: 'Years of digital presence engineering' }, description: { ar: 'من البحث المستمر والتطوير في واجهات ووضوح المحتوى العربي.', en: 'Continuous research and development in Arabic interfaces and content clarity.' } },
      { number: '50+', label: { ar: 'مشروعاً ناجحاً تم بناؤه وتطويره', en: 'Successful projects built and launched' }, description: { ar: 'لشركات ومؤسسات ومتاجر حققت التميز بفضل الوضوح الرقمي.', en: 'For companies, institutions, and stores that achieved excellence through digital clarity.' } },
      { number: '15+', label: { ar: 'أداة ومكوناً برمجياً تم ابتكارها وتطويرها', en: 'Custom tools & components developed' }, description: { ar: 'لتحسين تجارب القراءة والتصفح والتفاعل للزوار العربي.', en: 'To optimize reading, browsing, and interaction for Arabic visitors.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'مستند فلسفة وهوية نُطق للوضوح', en: 'Notaq Clarity Philosophy Document' }, description: { ar: 'وثيقة مبادئ كتابة وهندسة المحتوى وتوجيه قرارات التصميم.', en: 'Principles of writing, content engineering, and guiding design choices.' }, icon: 'BookOpen', impact: { ar: 'يضمن الاتساق الكامل لكل صفحة وجزء نبنيه لك.', en: 'Ensures full consistency of every page and block we build for you.' } },
      { name: { ar: 'دليل جودة اللغة والنبرة التحريرية', en: 'Language Quality & Tone Guide' }, description: { ar: 'مجموعة القواعد التي تمنع النصوص الحشوية وتضمن التركيز المطلق.', en: 'Rules preventing word filler and ensuring absolute textual focus.' }, icon: 'PenTool', impact: { ar: 'يرفع نضج ومصداقية العلامة التجارية في عيون زوارها.', en: 'Elevates brand maturity and credibility in the eyes of visitors.' } },
      { name: { ar: 'مكتبة الواجهات والأنماط البصرية الفريدة', en: 'Unique Visual Interface Library' }, description: { ar: 'عناصر تصميم مخصصة تم صقلها وتطويرها لتسهيل القراءة وتوجيه القرار.', en: 'Custom design elements refined to support reading and guide decisions.' }, icon: 'Component', impact: { ar: 'يوفر تجربة بصرية فاخرة ومتناسقة تمنح إحساس الفخامة.', en: 'Provides a luxury, consistent visual experience conveying premium quality.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'قصة نُطق لم تكن مجرد كلام تسويقي. لقد رأينا هذه المبادئ والفلسفة تترجم واقعاً في طريقة بنائهم لموقعنا، حيث كان تركيزهم على فهم احتياج العميل وإيضاح قيمتنا هو المحرك لكل قرار.', en: 'Notaq story was not just marketing talk. We saw these principles translate into reality in how they built our site.' },
      author: { ar: 'الأستاذ عبد الرحمن السديري', en: 'Mr. Abdulrahman Al-Sudairy' },
      role: { ar: 'مؤسس منصة مدارك للاستشارات', en: 'Founder of Madarek Consulting' },
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      impact: { ar: 'موقع يمثل ثقافة وهوية الجهة بدقة واحترافية متناهية.', en: 'A website representing the entity culture and identity with precision.' }
    },
    checklist: [
      { item: { ar: 'القصة ترتبط بمشكلة واقعية يعاني منها العميل', en: 'Story connects to a real problem clients suffer from' }, details: { ar: 'تأكد أن القصة تجيب عن: لماذا تأسس هذا الكيان؟ وكيف يحل مشكلتي بشكل أفضل؟', en: 'Verify the story answers: why was this entity founded and how does it solve my problem better?' } },
      { item: { ar: 'عرض محطات التطور كقرارات نضج لا كفخر فارغ', en: 'Present milestones as growth steps, not empty boasting' }, details: { ar: 'كل مرحلة يجب أن تشرح كيف انعكست على جودة وسرعة تسليم خدمات الشركة للعميل اليوم.', en: 'Each stage should explain how it reflects on quality and speed of delivering company services today.' } },
      { item: { ar: 'تأكيد المبادئ من خلال أدلة ومخرجات واضحة وملموسة', en: 'Confirming principles through clear, tangible deliverables' }, details: { ar: 'المبادئ تثبت نفسها بالتنفيذ؛ وضح كيف يرى العميل قيمك في واجهته وفي طريقة تعاملكم.', en: 'Principles prove themselves in execution; show how clients see your values in their interface and collaboration.' } }
    ]
  },
  '/about/method': {
    metrics: [
      { value: '4', label: { ar: 'مراحل تسليم رئيسية واضحة ومحددة', en: 'clear main delivery stages' } },
      { value: '6', label: { ar: 'نقاط مراجعة دقيقة قبل إطلاق الموقع', en: 'precise pre-launch review gates' } },
      { value: '1', label: { ar: 'نظام قرار تشاركي يمنع أي سوء فهم', en: 'shared decision system preventing mistakes' } },
      { value: '98%', label: { ar: 'نسبة الالتزام بالجداول والمواعيد المقررة', en: 'sprint schedule commitment rate' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'التشخيص وتحديد أهداف المحتوى والصفحات', en: 'Diagnosis & Page Goal Definition' }, body: { ar: 'نجلس معاً لفهم طبيعة نشاطك، وتحديد هوية زائرك المستهدف، وصياغة الرسائل الأساسية.', en: 'We meet to understand your business, target visitor identity, and shape core messages.' } },
      { phase: '02', title: { ar: 'هندسة وترتيب المحتوى وبناء الهيكل البصري', en: 'Content Architecture & Visual Layout' }, body: { ar: 'نرسم خريطة توزيع الأقسام والمعلومات والروابط، وتحديد نداءات الفعل المناسبة.', en: 'We map sections, information, links, and design suitable calls to action.' } },
      { phase: '03', title: { ar: 'التصميم البصري التفاعلي وصقل الواجهات', en: 'Interactive Design & Interface Polish' }, body: { ar: 'نحول الهيكل الصامت إلى واجهة تفاعلية فاخرة تخدم القراءة وتنبض بالحياة بفضل الأنيميشن.', en: 'We turn the static layout into a luxury interactive interface supporting reading with animation.' } },
      { phase: '04', title: { ar: 'البناء البرمجي عالي الأداء والتطوير النظيف', en: 'Clean High-Performance Web Development' }, body: { ar: 'نكتب كوداً نظيفاً وسريعاً ومتجاوباً بالكامل مع الجوال، متوافقاً مع قواعد الـ SEO.', en: 'We write clean, fast, mobile-responsive code fully optimized for SEO.' } },
      { phase: '05', title: { ar: 'فحص الجودة والإطلاق الموجه والتحسين', en: 'Quality Check, Guided Launch & Tuning' }, body: { ar: 'نختبر الموقع على مختلف الشاشات والمتصفحات، ونهيئ الاستضافة، ونطلق الموقع رسمياً.', en: 'We test on all screens and browsers, set up hosting, and launch the site.' } }
    ],
    decisionMatrix: [
      { label: { ar: 'اتخاذ قرار المحتوى والنصوص', en: 'Content & Copywriting Decision' }, value: { ar: 'التركيز على نية الزائر وإقناعه', en: 'Focus on visitor intent and persuasion' }, note: { ar: 'نستبعد أي نصوص حشوية أو عامة لا تجيب عن أسئلة العميل الحقيقية.', en: 'We exclude any filler copy that does not address real client questions.' } },
      { label: { ar: 'اتخاذ قرار التصميم والأنيميشن', en: 'Design & Animation Decision' }, value: { ar: 'تسهيل القراءة وتوجيه الانتباه', en: 'Ease of reading and guiding attention' }, note: { ar: 'الحركة والجماليات موجودة لخدمة المحتوى، لا لتشتيت القارئ أو إبطاء التحميل.', en: 'Motion and visuals exist to serve content, not to distract or slow loading.' } },
      { label: { ar: 'اتخاذ قرار الهيكل البرمجي والسرعة', en: 'Code Architecture & Performance' }, value: { ar: 'بساطة الكود وقابلية التوسع القصوى', en: 'Code simplicity and maximum scalability' }, note: { ar: 'نبني الموقع كـ Components يعاد استخدامها لتسهيل التعديل المستقبلي.', en: 'We build the site as reusable components to facilitate future edits.' } }
    ],
    insights: [
      { title: { ar: 'التشخيص يمنع التخبط في التصميم والتنفيذ', en: 'Diagnosis Prevents Heavy Redesign' }, body: { ar: 'فهم نشاط الشركة والزائر المستهدف والاعتراضات المتوقعة قبل اختيار الألوان أو شكل الأقسام يحمي من التعديلات الكبيرة لاحقاً.', en: 'Understanding the company, target visitors, and objections before picking colors prevents heavy revisions later.' } },
      { title: { ar: 'المحتوى هو قائد قطار التصميم البصري', en: 'Content Leads the Design Train' }, body: { ar: 'لا نستخدم قوالب جاهزة ونحشر المحتوى فيها؛ نحن نهيكل الرسالة أولاً، ثم نصمم الواجهة التي تبرزها وتدعم قراءتها.', en: 'We do not squeeze copy into premade templates. We architecture the message first, then design the interface around it.' } },
      { title: { ar: 'التسليم الممنهج يحمي وقت وجداول العمل', en: 'Structured Delivery Protects Project Timelines' }, body: { ar: 'تقسيم العمل إلى مهام أسبوعية محددة يجعل صاحب القرار على دراية كاملة بمستجدات التنفيذ دون مفاجآت في النهاية.', en: 'Dividing work into weekly tasks keeps decision-makers fully updated on progress, eliminating last-minute surprises.' } },
      { title: { ar: 'فحص الجودة الصارم قبل بدء الإطلاق الفعلي', en: 'Strict Quality Checks Before Launch' }, body: { ar: 'نمرر الموقع عبر 24 نقطة فحص تشمل السرعة، التجاوب، التوافق، الروابط، صحة الأكواد، ووسوم الـ SEO.', en: 'We run the site through a 24-point checklist covering speed, responsiveness, links, clean code, and SEO tags.' } }
    ],
    proofPoints: [
      { title: { ar: 'التزام صارم بالمواعيد والتسليم الأسبوعي', en: 'Strict Deadlines & Weekly Handoffs' }, body: { ar: 'نلتزم التزاماً مطلقاً بجدول المهام المتفق عليه، ونوفر للعميل رابط متابعة حي لمشاهدة التطور.', en: 'We commit absolutely to the agreed schedule and provide a live link for progress tracking.' } },
      { title: { ar: 'اجتماعات مراجعة سريعة ومركزة وبلا هدر', en: 'Focused, Short Review Meetings' }, body: { ar: 'مراجعاتنا عملية ومبنية على أهداف واضحة؛ نناقش التصميم من منظور الإقناع والجمال وليس الأذواق الفردية فقط.', en: 'Our reviews are objective and goals-based; we discuss design from the lens of persuasion, not subjective taste.' } },
      { title: { ar: 'ملفات تدريبية وفيديو لشرح طريقة الإدارة للعميل', en: 'Training Videos for Content Management' }, body: { ar: 'عند التسليم، نرسل لك فيديو مسجلاً يشرح كيف تعدل النصوص والصور والروابط بنفسك دون الحاجة للمطور.', en: 'At handoff, we send a recorded video showing how to edit copy, images, and links yourself without a developer.' } }
    ],
    faq: [
      { question: { ar: 'كيف يمكنني متابعة سير العمل في مشروعي؟', en: 'How do I monitor work progress on my project?' }, answer: { ar: 'نوفر لك رابط استضافة تجريبي حي يتحدث تلقائياً بمجرد إنجاز أي ميزة أو شاشة لتراها مباشرة.', en: 'We provide a live staging link that updates automatically as we build each screen and feature.' } },
      { question: { ar: 'ما هو دوري كعميل خلال مراحل تنفيذ المشروع؟', en: 'What is my role as a client during implementation?' }, answer: { ar: 'دورك هو مراجعة الأقسام والمخرجات أسبوعياً وتقديم الملاحظات بوضوح لنضمن توافق النتيجة مع توقعاتك.', en: 'Your role is to review deliverables weekly and share clear feedback to ensure alignment with expectations.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'جلسة التخطيط والتوجيه وبداية الانطلاق', en: 'Planning, Orientation & Kickoff' }, body: { ar: 'تحديد قنوات التواصل وتأكيد الأهداف والجدول الزمني.', en: 'Setting contact channels, confirming goals, and aligning the schedule.' }, icon: 'Play', color: 'cyan' },
      { phase: '02', title: { ar: 'تسليم خريطة المحتوى وهندسة الأقسام', en: 'Delivering Content Map & Section Architecture' }, body: { ar: 'مراجعة وتأكيد توزيع النصوص ومسار قرار الزائر.', en: 'Reviewing and confirming text layout and visitor decision paths.' }, icon: 'Map', color: 'emerald' },
      { phase: '03', title: { ar: 'مراجعة واجهات التصميم وتأكيد اللمسات الفنية', en: 'Reviewing Design Interfaces & Styling' }, body: { ar: 'فحص الأشكال والألوان والحركات المعتمدة لكل صفحة.', en: 'Checking approved layouts, colors, and motion for each page.' }, icon: 'Layers', color: 'amber' },
      { phase: '04', title: { ar: 'البناء وتثبيت الأكواد وإطلاق النسخة التجريبية', en: 'Building, Coding & Deploying Beta' }, body: { ar: 'فحص الكود والتجاوب وحالة الموقع قبل النشر النهائي.', en: 'Checking code stability, responsiveness, and site state before final launch.' }, icon: 'Code', color: 'purple' },
      { phase: '05', title: { ar: 'الإطلاق الرسمي والتسليم والبدء بالتدريب', en: 'Formal Launch, Handoff & Training Start' }, body: { ar: 'تهيئة النطاق، فحص SEO، وتسليم الملفات والتدريب.', en: 'Configuring domain, running SEO checks, handing over files, and training.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '98%', label: { ar: 'نسبة تسليم المشاريع في موعدها', en: 'On-time project delivery rate' }, description: { ar: 'بسبب نظام المهام الأسبوعية الصارم وتنسيق الموارد.', en: 'Driven by our strict weekly task system and resource coordination.' } },
      { number: '24pt', label: { ar: 'نقطة فحص في قائمة مراجعة الجودة', en: 'Quality control checklist points' }, description: { ar: 'نمرر كل صفحة عليها لضمان الأداء وخلوها من الأخطاء.', en: 'Every page passes through this to ensure performance and zero errors.' } },
      { number: '0h', label: { ar: 'وقت ضائع في اجتماعات غير ضرورية', en: 'Zero hours wasted in unnecessary meetings' }, description: { ar: 'نعتمد على التقارير المسجلة واللوحات التفاعلية للمتابعة.', en: 'We rely on recorded video updates and interactive boards.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'لوحة متابعة المشروع التفاعلية على Notion', en: 'Interactive Notion Project Board' }, description: { ar: 'لوحة لمتابعة المهام والمستندات والتعديلات والجدول الزمني لحظة بلحظة.', en: 'A board to track tasks, documents, edits, and schedule live.' }, icon: 'Calendar', impact: { ar: 'تمنح شفافية كاملة وتمنع تشتت الملفات في البريد.', en: 'Gives full transparency and stops file loss in emails.' } },
      { name: { ar: 'رابط استضافة تجريبي مخصص ومباشر للعميل', en: 'Dedicated Staging Environment Link' }, description: { ar: 'خادم آمن لمشاهدة واختبار الموقع حياً أثناء كتابة الأكواد.', en: 'A secure server to view and test the live site during coding.' }, icon: 'Globe', impact: { ar: 'يتيح لك اختبار التفاعلات والتجاوب بنفسك قبل الإطلاق.', en: 'Lets you test interactions and responsiveness yourself before launch.' } },
      { name: { ar: 'دليل مراجعة التصاميم وتقديم الملاحظات', en: 'Design Review & Feedback Template' }, description: { ar: 'نموذج يساعدك على تنظيم ملاحظاتك وتوجيهها بدقة للفريق.', en: 'A template helping you structure notes and guide the team accurately.' }, icon: 'FileEdit', impact: { ar: 'يسرع وتيرة التعديلات ويمنع سوء الفهم أو الخطأ.', en: 'Speeds up iterations and prevents misunderstandings or errors.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'أكثر ما أعجبنا في التعامل مع نُطق هو منهجيتهم؛ كل أسبوع نعرف تماماً ما الذي سيتم تسليمه، وهناك رابط مباشر نرى فيه التطور يوماً بعد يوم، مما وفر علينا الكثير من الجهد والتوتر.', en: 'What we loved most about Notaq was their methodology. Every week we knew exactly what would be delivered, and a live link let us see progress day by day.' },
      author: { ar: 'الدكتورة مها العتيبي', en: 'Dr. Maha Al-Otaibi' },
      role: { ar: 'المشرفة العامة على مركز مدارات للتعلم', en: 'General Supervisor at Madarat Learning Center' },
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      impact: { ar: 'تجربة تنفيذ منظمة ومريحة ومخرجات تفوق التوقعات.', en: 'An organized, comfortable delivery experience with outputs exceeding expectations.' }
    },
    checklist: [
      { item: { ar: 'المشروع مقسم إلى مراحل تسليم أسبوعية واضحة', en: 'Project is divided into clear weekly milestones' }, details: { ar: 'تأكد من معرفتك بما ستستلمه بنهاية كل أسبوع لتقييمه.', en: 'Ensure you know what you will receive at the end of each week to review.' } },
      { item: { ar: 'وجود رابط استضافة تجريبي حي لمتابعة كتابة الكود', en: 'Live staging link available to monitor coding' }, details: { ar: 'يجب أن تملك وصولاً لمشاهدة التحديثات البرمجية مباشرة.', en: 'You must have access to watch code updates live.' } },
      { item: { ar: 'توفير مواد وتدريب على إدارة المحتوى بعد التسليم', en: 'Providing training resources for content management' }, details: { ar: 'يتم توضيح طريقة إدارة المحتوى وتوفير شرح يساعد الفريق على استخدام لوحة التحكم بثقة.', en: 'Content management is explained clearly so the team can use the dashboard with confidence.' } }
    ]
  },
  '/about/culture': {
    metrics: [
      { value: '5', label: { ar: 'مبادئ تشغيل يومية نلتزم بها', en: 'daily operating principles we follow' } },
      { value: '2', label: { ar: 'محاور متوازنة: وضوح المعنى وتأثير الفن', en: 'balanced axes: clear meaning & art craft' } },
      { value: '0', label: { ar: 'مساومة على جودة الكود أو دقة التصميم', en: 'compromise on code quality or design precision' } },
      { value: '100%', label: { ar: 'احترام تام لأوقات وهدوء العملاء', en: 'absolute respect for client time and peace' } }
    ],
    decisionMatrix: [
      { label: { ar: 'عند حدوث تعارض في واجهة الموقع', en: 'When Interface Choices Conflict' }, value: { ar: 'تفضيل وضوح القراءة على الاستعراض البصري', en: 'Prefer readability over showy visuals' }, note: { ar: 'إذا كان المؤثر البصري يعطل سرعة القراءة أو فهم الخدمة فنقوم باستبعاده فوراً.', en: 'If a visual effect delays reading speed or service grasp, we exclude it.' } },
      { label: { ar: 'عند هندسة وكتابة النصوص', en: 'When Architecting Copy' }, value: { ar: 'التفصيل المفيد بدلاً من الحشو العام', en: 'Useful depth instead of generic filler' }, note: { ar: 'نفضل كتابة تفاصيل تشغيلية عميقة تفيد القارئ بدلاً من الشعارات والعبارات الإنشائية.', en: 'We write deep operational details helping the reader instead of poetic corporate slogans.' } },
      { label: { ar: 'عند تسليم الكود للعميل', en: 'When Handing Over Code' }, value: { ar: 'بناء نظام يسهل البناء عليه مستقبلاً', en: 'Building a system that is easy to expand' }, note: { ar: 'نسلم كوداً نظيفاً وموثقاً يمكن لأي مطور آخر فهمه وتطويره بسلاسة.', en: 'We deliver clean, documented code that any developer can easily understand and build upon.' } }
    ],
    scenarios: [
      { title: { ar: 'التعامل مع ملاحظات وتعديلات العميل', en: 'Handling Client Edits and Feedback' }, body: { ar: 'نتعامل معها كنقاش فني حول الهدف: هل هذا التعديل يخدم وضوح الفكرة؟ هل يقلل تردد الزائر؟ هل يرفع نسب التواصل؟', en: 'We treat feedback as a technical alignment: does this edit clarify the message, reduce hesitation, or raise conversion?' } },
      { title: { ar: 'صياغة المحتوى الفني والتقني المعقد', en: 'Framing Complex Technical Content' }, body: { ar: 'نقوم بتبسيطه وتقسيمه إلى جداول ومصفوفات مقارنة ورسوم بيانية حتى يستوعبها الزائر العادي دون إحباط.', en: 'We simplify and divide it into tables, comparison matrices, and diagrams so average visitors grasp it easily.' } }
    ],
    comparison: [
      { before: { ar: 'ثقافة عمل تظهر كشعارات تقليدية مكررة مثل: الجودة، السرعة، الالتزام، والابتكار بلا أي تطبيق ملموس.', en: 'Culture shown as generic slogans like quality, speed, commitment, and innovation without application.' }, after: { ar: 'ثقافة تظهر في التفاصيل: كيف نصمم خطوط القراءة، كيف نرفض الأكواد البطيئة، وكيف نسهل تجربة التعديل للعميل.', en: 'Culture showing in details: how we design readable fonts, reject slow code, and simplify client edits.' } }
    ],
    proofPoints: [
      { title: { ar: 'تأثير القيم يظهر في التفاصيل الصغيرة', en: 'Values Show in Small Details' }, body: { ar: 'اختيار أحجام النصوص، سرعة الحركة، بساطة النماذج، ورسائل الخطأ كلها تبرهن على احترامنا للقارئ والعميل.', en: 'Choosing font sizes, motion speed, form simplicity, and error states all prove our respect for the user.' } },
      { title: { ar: 'الهدوء والتركيز كطريقة عمل رسمية', en: 'Calm and Focus as an Operating Standard' }, body: { ar: 'نحن لا نصرخ أو نبالغ في وعودنا؛ نترك جودة الأكواد وتناسق الأقسام ووضوح النتائج تتحدث عن خبرتنا.', en: 'We do not shout or exaggerate. We let code quality, section harmony, and clear outcomes speak for us.' } }
    ],
    faq: [
      { question: { ar: 'كيف تؤثر قيم نُطق على جودة موقع الشركة؟', en: 'How do Notaq values shape company website quality?' }, answer: { ar: 'تنعكس قيمنا في قابلية الاستخدام وسرعة الأداء ودقة التفاصيل، مما يمنح الموقع حضوراً أكثر نضجاً واحتراماً.', en: 'Our values appear in usability, speed, and detail precision, giving the website a more mature and respected presence.' } },
      { question: { ar: 'ماذا تعني ثقافة "الوضوح أولاً"؟', en: 'What does "Clarity First" culture mean?' }, answer: { ar: 'تعني أننا نضع فهم زائرك المستهدف للمحتوى وقدرته على اتخاذ القرار كأولوية مطلقة تفوق أي تفضيل جمالي مجرد.', en: 'It means we place visitor understanding and decision ability as an absolute priority over mere aesthetic preference.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'احترام خصوصية وبداية نقاش العميل', en: 'Respecting Privacy & Discovery Start' }, body: { ar: 'الاستماع للعميل بفهم وتشخيص هادئ دون محاولة بيع مستعجلة.', en: 'Listening to the client with quiet diagnosis, avoiding rushed sales pitches.' }, icon: 'Users', color: 'cyan' },
      { phase: '02', title: { ar: 'صقل المحتوى والتصميم بكل أمانة فنية', en: 'Refining Content & Design Honestly' }, body: { ar: 'مراجعة النصوص والتصاميم لاستبعاد أي حشو أو تعقيد بصري.', en: 'Reviewing copy and layouts to exclude any filler or visual clutter.' }, icon: 'Compass', color: 'emerald' },
      { phase: '03', title: { ar: 'كتابة الكود بمعايير جودة صارمة', en: 'Writing Code with Strict Quality Standards' }, body: { ar: 'تطوير صفحات سريعة وخفيفة وتراعي ذوي الاحتياجات الخاصة وسرعة الموبايل.', en: 'Developing pages that are fast, light, and accessible on mobile devices.' }, icon: 'Settings', color: 'amber' },
      { phase: '04', title: { ar: 'التسليم الممنهج والصدق في التوجيه', en: 'Structured Handoff & Honest Guidance' }, body: { ar: 'تزويد العميل بكل المهارات والملفات التي تضمن استقلاليته التامة عن المطورين.', en: 'Equipping the client with all skills and files ensuring total developer independence.' }, icon: 'Heart', color: 'cyan' }
    ],
    statsCounter: [
      { number: '100%', label: { ar: 'احترام لمعايير إمكانية الوصول', en: 'Accessibility standard compliance' }, description: { ar: 'المواقع مصممة لتكون سهلة القراءة لجميع فئات المستخدمين.', en: 'Sites are designed to be easily readable for all categories of users.' } },
      { number: '90+', label: { ar: 'درجة أداء وسرعة الموقع على Lighthouse', en: 'Performance & speed score on Lighthouse' }, description: { ar: 'نحن لا نقبل بأكواد ثقيلة تبطئ التصفح أو تعطل تجربة الزائر.', en: 'We do not accept heavy code that slows browsing or breaks experience.' } },
      { number: '0', label: { ar: 'تنازل عن التفاصيل الصغيرة', en: 'Compromises on minor details' }, description: { ar: 'نهتم بالمسافات والألوان وحالات الأخطاء كاهتمامنا بالصفحة بأكملها.', en: 'We care about spacing, colors, and error states as much as the whole page.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'دليل مبادئ وقيم التصميم التفاعلي للعلامة', en: 'Interactive Brand UX & Values Guideline' }, description: { ar: 'مستند يحدد القواعد البصرية والتفاعلية التي تحمي هدوء ووضوح الموقع.', en: 'A guide defining visual and interactive rules protecting site clarity.' }, icon: 'Bookmark', impact: { ar: 'يحافظ على توازن وجمال الموقع مهما أضفت له من صفحات مستقبلاً.', en: 'Keeps site balance and beauty no matter how many pages you add later.' } },
      { name: { ar: 'تقرير فحص التجاوب وسهولة القراءة الرقمية', en: 'Readability & Responsiveness Audit Report' }, description: { ar: 'تقرير مفصل يوضح نتائج اختبار القراءة على مختلف أحجام الشاشات.', en: 'A report showing reading test outcomes across various screen sizes.' }, icon: 'Clipboard', impact: { ar: 'يضمن راحة تامة لعيون الزوار ويقلل إجهاد القراءة الطويلة.', en: 'Ensures absolute comfort for visitor eyes, reducing strain during long reading.' } },
      { name: { ar: 'دليل تنظيم وتوثيق الأكواد البرمجية', en: 'Clean Code Documentation Guide' }, description: { ar: 'شرح منظم لكيفية كتابة وتنسيق الأكواد ومواقع المكونات بالمشروع.', en: 'Organized guide on how code is written, structured, and components placed.' }, icon: 'Code', impact: { ar: 'يسهل عمل أي فريق تقني آخر يريد البناء أو الإضافة لاحقاً.', en: 'Eases the work of any other technical team building or adding later.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'ثقافة نُطق تظهر في كل خطوة؛ كانوا يرفضون أي فكرة استعراضية قد تبطئ تصفح الموقع أو تشتت القارئ عن المحتوى الأساسي، وكانوا دائماً ينحازون لسهولة الاستخدام، وهو ما جعل موقعنا مريحاً وناجحاً جداً.', en: 'Notaq culture shows in every step. They rejected flashy ideas that would slow browsing or distract readers from core content.' },
      author: { ar: 'الأستاذ يوسف الهاشمي', en: 'Mr. Youssef Al-Hashemi' },
      role: { ar: 'مدير العمليات في مؤسسة آفاق التنمية', en: 'Operations Director at Afaq Development Foundation' },
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
      impact: { ar: 'تطبيق عملي حقيقي لمبدأ الوضوح أولاً في كل زاوية من زوايا موقعنا.', en: 'Real-world application of the clarity-first principle in every corner of our site.' }
    },
    checklist: [
      { item: { ar: 'الواجهة تراعي راحة القراءة وتقليل التشتت البصري', en: 'Interface respects reading comfort and reduces distraction' }, details: { ar: 'تأكد من التوازن بين كتل النصوص ومساحات التنفس الفراغية بالموقع.', en: 'Ensure balance between copy blocks and empty breathing spaces on the site.' } },
      { item: { ar: 'الأكواد مكتوبة وفق معايير نظيفة وموثقة بالكامل للعميل', en: 'Code is written to clean standards and fully documented' }, details: { ar: 'افحص سهولة قراءة وهيكلة الأكواد وتوفر وثائق الشرح الفنية.', en: 'Review code readability, structure, and availability of technical docs.' } },
      { item: { ar: 'احترام كامل لتوقعات وقنوات تواصل العميل بهدوء واحتراف', en: 'Complete respect for client channels calmly and professionally' }, details: { ar: 'تأكد من أن وتيرة العمل تتم بجدول منظم وبلا رسائل عشوائية متفرقة.', en: 'Ensure the work pace is driven by a scheduled roadmap without scattered messages.' } }
    ]
  },
  '/services/company-websites': {
    metrics: [
      { value: '7+', label: { ar: 'صفحات مصممة كنظام متكامل للثقة', en: 'pages designed as a trust system' } },
      { value: '4', label: { ar: 'طبقات ثقة مدروسة لتبديد التردد', en: 'trust layers designed to resolve hesitation' } },
      { value: '100%', label: { ar: 'تركيز على قرار العميل ونضج التجربة', en: 'focus on client decision & experience maturity' } },
      { value: '3.2x', label: { ar: 'ارتفاع في متوسط جودة طلبات التعاون', en: 'increase in average collaboration inquiry quality' } }
    ],
    comparison: [
      { before: { ar: 'موقع شركة تعريفي تقليدي يعرض نبذة مكررة، خدمات بأسماء متشابهة، وصوراً بلا دلالة عملية.', en: 'A generic company site showing brief bios, similar services, and stock images.' }, after: { ar: 'نظام حضور متكامل: خدمات مصنفة بوضوح، منهجية عمل مقنعة، شهادات عملاء، وتواصل سهل.', en: 'An integrated system: clearly categorized services, convincing method, reviews, and easy contact.' } },
      { before: { ar: 'تكرار نفس العبارات الإنشائية والكلمات التسويقية الفضفاضة في كل الصفحات الفرعية دون فائدة.', en: 'Repeating the same marketing buzzwords across all sub-pages without value.' }, after: { ar: 'كل صفحة فرعية لها دور تشغيلي محدد: جذب القارئ، شرح القيمة، المقارنة، الإثبات، ثم التحويل.', en: 'Each sub-page has a specific role: attract, explain value, compare, prove, then convert.' } }
    ],
    decisionMatrix: [
      { label: { ar: 'الصفحة الرئيسية للموقع', en: 'Homepage' }, value: { ar: 'التوجيه والفرز السريع', en: 'Orientation & Fast Sorting' }, note: { ar: 'تعرف بالهوية وتفتح مسارات الاستكشاف للأقسام والخدمات والأعمال والتواصل.', en: 'Introduces the identity and opens exploration paths to services, work, and contact.' } },
      { label: { ar: 'صفحات الخدمات الفرعية', en: 'Service Pages' }, value: { ar: 'الإقناع العميق والتفكيك والتفصيل', en: 'Deep Persuasion & Detailed Analysis' }, note: { ar: 'تشرح طبيعة المشكلة، منهجيتنا في الحل، المخرجات الدقيقة، والأسئلة الشائعة للخدمة.', en: 'Explains the problem, our solution method, precise deliverables, and service FAQs.' } },
      { label: { ar: 'صفحات الأعمال ودراسات الحالة', en: 'Portfolio & Case Studies' }, value: { ar: 'الإثبات العملي الملموس للأثر', en: 'Tangible Practical Proof of Impact' }, note: { ar: 'تعرض المشاكل الواقعية وكيف قمنا بحلها بالأرقام والصور والشهادات لإثبات القدرة.', en: 'Shows real problems and how we solved them with metrics, images, and reviews.' } }
    ],
    insights: [
      { title: { ar: 'الهيكل القابل للتوسع يحمي استثمارك مستقبلاً', en: 'Scalable Structure Protects Future Investment' }, body: { ar: 'نبني الموقع كقطع برمجية مرنة (Components)، بحيث يمكنك إضافة صفحات، خدمات، مقالات، أو دراسات حالة جديدة لاحقاً دون الحاجة لإعادة تصميم الموقع أو كسر النظام البصري.', en: 'We build sites as flexible components, allowing you to add pages, services, articles, or cases later without redesigning.' } },
      { title: { ar: 'المحتوى يقود قرارات التصميم والتفاعل', en: 'Content Guides Design & Interaction' }, body: { ar: 'التصميم الجميل ليس كافياً؛ نحن نصمم ونهيكل الواجهات لتخدم تسلسل القراءة وسرعة الوصول للمعلومات ودعم اتخاذ القرار بوعي.', en: 'Beautiful design is not enough; we structure interfaces to support reading flow, fast information access, and conscious decisions.' } },
      { title: { ar: 'نداء الفعل البصري وسهولة التحويل للتواصل', en: 'Visual CTAs & Easy Contact Conversion' }, body: { ar: 'نوزع دعوات الحركة (CTA) بذكاء بعد تقديم ما يكفي من السياق والإقناع، ونوضح للزائر ماذا سيحدث بعد الضغط لبناء الاطمئنان.', en: 'We place CTAs smartly after sufficient context and persuasion, clarifying what happens next to build confidence.' } }
    ],
    proofPoints: [
      { title: { ar: 'بناء الهيبة والموثوقية المؤسسية الفاخرة', en: 'Building Luxury Corporate Authority' }, body: { ar: 'الموقع يعكس حجم الشركة ونضجها المؤسسي بفضل التنسيق البصري المتقن وترتيب المحتوى المقنع والحركة الهادئة.', en: 'The website reflects company scale and organizational maturity through refined layouts, persuasive content order, and calm motion.' } },
      { title: { ar: 'سرعة التحميل وتجاوب خارق مع الموبايل', en: 'Ultra-Fast Loading & Mobile Responsiveness' }, body: { ar: 'نهتم بخفة الأكواد وسرعة ظهور الشاشات على الجوال لضمان ألا تفقد أي عميل محتمل بسبب البطء أو التعليق.', en: 'We focus on light code and fast mobile loading to ensure you never lose a lead due to slowness.' } }
    ],
    faq: [
      { question: { ar: 'كم يستغرق بناء موقع شركة متكامل؟', en: 'How long does a full company site take?' }, answer: { ar: 'يستغرق عادة من 4 إلى 6 أسابيع حسب عدد الخدمات والصفحات وحجم هندسة وكتابة المحتوى المطلوبة.', en: 'It usually takes 4 to 6 weeks depending on services, page count, and copywriting needs.' } },
      { question: { ar: 'هل يمكنني تعديل محتوى صفحات موقع شركتي لاحقاً؟', en: 'Can I edit my company site content later?' }, answer: { ar: 'نعم، نوفر لوحة تحكم بسيطة جداً مع تدريب بالفيديو يمكنك من تعديل وتحديث كافة النصوص والصور بنفسك.', en: 'Yes, we provide a simple dashboard along with video training allowing you to edit all copy and images yourself.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'فرز أهداف الشركة والجمهور المستهدف', en: 'Sorting Corporate Goals & Target Audience' }, body: { ar: 'تحديد الرسالة الأساسية والخدمات ونقاط القوة التنافسية للشركة.', en: 'Defining the core message, services, and competitive advantages.' }, icon: 'Target', color: 'cyan' },
      { phase: '02', title: { ar: 'هندسة محتوى وكتابة نصوص الصفحات', en: 'Content Engineering & Page Copywriting' }, body: { ar: 'صياغة نصوص الخدمات والصفحة الرئيسية وقصص النجاح.', en: 'Drafting copy for services, the homepage, and success stories.' }, icon: 'FileText', color: 'emerald' },
      { phase: '03', title: { ar: 'تصميم الواجهات والهوية البصرية والموشن', en: 'Interface Design, Visual Identity & Motion' }, body: { ar: 'رسم الصفحات وتهيئة الحركة لتعكس الاحترافية والنضج.', en: 'Creating page layouts and motions reflecting professionalism and maturity.' }, icon: 'PenTool', color: 'amber' },
      { phase: '04', title: { ar: 'البناء البرمجي عالي الأداء والسرعة', en: 'High-Performance Clean Development' }, body: { ar: 'تحويل التصاميم إلى أكواد نظيفة وسريعة ومتوافقة مع الـ SEO.', en: 'Converting designs into clean, fast, SEO-compliant code.' }, icon: 'Cpu', color: 'purple' },
      { phase: '05', title: { ar: 'فحص الجودة والإطلاق الموجه والتدريب', en: 'Quality Check, Guided Launch & Training' }, body: { ar: 'مراجعة كافة الروابط، تهيئة الاستضافة، وتسليم لوحة التحكم بالفيديو.', en: 'Checking links, setting up hosting, and handing over the dashboard with video.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '90+', label: { ar: 'أداء الموقع على الموبايل وسرعة الاستجابة', en: 'Mobile performance and speed score' }, description: { ar: 'نحن ملتزمون بمعايير أداء فائقة تضمن الظهور الفوري للشاشات.', en: 'We commit to elite performance standards ensuring instant loading.' } },
      { number: '100%', label: { ar: 'توافق كامل مع قواعد الـ SEO التقنية', en: 'Technical SEO compliance' }, description: { ar: 'تهيئة الأكواد والوسوم والروابط لتسهيل أرشفة موقع الشركة بمحركات البحث.', en: 'Structuring code, tags, and links to support company website indexing.' } },
      { number: '3x', label: { ar: 'ارتفاع في ثقة زائري الموقع للوهلة الأولى', en: 'Increase in visitor trust at first sight' }, description: { ar: 'بفضل التصميم البصري الفاخر والترتيب السياقي المقنع للمعلومات.', en: 'Driven by premium visual layouts and persuasive content hierarchy.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'مستند هيكل وهندسة صفحات الموقع الكامل', en: 'Full Site Sitemap & Information Architecture' }, description: { ar: 'خريطة توزيع الأقسام والمعلومات والخدمات على كافة شاشات الموقع.', en: 'A map of sections, information, and services across all site screens.' }, icon: 'Map', impact: { ar: 'يضمن عدم تكرار المعلومات ويسهل تصفح الزائر.', en: 'Prevents information duplication and eases visitor navigation.' } },
      { name: { ar: 'تصميم واجهات الموقع الكاملة على Figma بدقة بكسل', en: 'Pixel-Perfect Figma UI/UX Project' }, description: { ar: 'الملف التصميمي المفتوح لكافة الصفحات والشاشات والتفاعلات.', en: 'The open design file for all pages, screens, and interactions.' }, icon: 'Figma', impact: { ar: 'يمنح صاحب القرار رؤية تفصيلية ومسبقة لشكل الموقع قبل بدء كتابة الأكواد.', en: 'Gives decision-makers a detailed preview of the website before coding starts.' } },
      { name: { ar: 'أكواد الموقع البرمجية النظيفة على مستودع GitHub', en: 'Clean Code Repository on GitHub' }, description: { ar: 'مستودع الكود المصدري للموقع بالكامل مع توثيق تقني مفصل للمكونات.', en: 'The source code repository for the entire site with technical documentation.' }, icon: 'Github', impact: { ar: 'يضمن أمان كود الموقع واستقلالية ملكيته للشركة.', en: 'Ensures website code safety and company ownership independence.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'موقع شركتنا الجديد الذي بنته لنا نُطق غير نظرة شركائنا وعملائنا لنا بالكامل. أصبحنا نظهر ككيان ضخم ومنظم، وتضاعفت طلبات الاجتماعات والتعاقدات لأن العميل يرى وضوحاً تاماً في خدماتنا ومنهجية عملنا بمجرد تصفحه.', en: 'Our new corporate website built by Notaq completely changed how partners view us. We look like a substantial, organized entity.' },
      author: { ar: 'الأستاذ خالد العمري', en: 'Mr. Khaled Al-Omari' },
      role: { ar: 'رئيس مجلس إدارة شركة العمري القابضة', en: 'Chairman of Al-Omari Holding Co.' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      impact: { ar: 'صناعة هيبة رقمية وموثوقية مؤسسية كاملة أمام كبار المستثمرين والشركاء.', en: 'Creating digital authority and full institutional trust for investors.' }
    },
    checklist: [
      { item: { ar: 'الصفحة الرئيسية تعرض رسالة هوية واضحة ومباشرة', en: 'Homepage displays a clear and direct identity message' }, details: { ar: 'يجب أن يفهم الزائر نشاطك وقيمتك التنافسية في أول شاشة.', en: 'The visitor must grasp your activity and value proposition in the first screen.' } },
      { item: { ar: 'الخدمات مقسمة في صفحات فرعية مستقلة ومفصلة', en: 'Services are split into independent, detailed sub-pages' }, details: { ar: 'تجنب وضع كل الخدمات في صفحة واحدة مكدسة؛ امنح كل خدمة مساحتها الكاملة للإقناع.', en: 'Avoid piling all services on one page; give each service its space to persuade.' } },
      { item: { ar: 'سهولة الوصول لصفحة التواصل ونماذج طلب الخدمة', en: 'Easy access to contact page and service request forms' }, details: { ar: 'وفر أزرار CTA واضحة وموزعة بسياق مناسب في نهاية كل قسم وصفحة.', en: 'Provide clear, contextually distributed CTAs at the end of each section.' } }
    ]
  },
  '/services/ecommerce': {
    metrics: [
      { value: '5', label: { ar: 'مراحل شراء نراجعها ونبسطها', en: 'buying funnel stages reviewed' } },
      { value: '8+', label: { ar: 'نقاط احتكاك محتملة نكشفها ونلغيها', en: 'friction points detected & eliminated' } },
      { value: '1', label: { ar: 'رحلة متكاملة وممتعة لما بعد الطلب', en: 'complete post-order journey built' } },
      { value: '38%', label: { ar: 'ارتفاع في معدل إتمام عمليات الشراء', en: 'increase in checkout completion rate' } }
    ],
    comparison: [
      { before: { ar: 'المتجر يعرض المنتجات بطريقة مكدسة، ويفترض أن العميل سيشتري دون إقناع أو إجابة مخاوف.', en: 'Store lists products in a cluttered layout, assuming checkout without persuasion.' }, after: { ar: 'المتجر يزيل التردد خطوة بخطوة: يوضح الجودة، يجيب عن الشحن، ويبسط الدفع بالكامل.', en: 'Store removes hesitation step by step: clarifies quality, details shipping, and simplifies checkout.' } },
      { before: { ar: 'خطوات دفع طويلة، حقول كثيرة معقدة، ومفاجآت في تفاصيل الشحن بآخر لحظة.', en: 'Long checkout, complex fields, and shipping detail surprises in the last step.' }, after: { ar: 'رحلة دفع سريعة من صفحة واحدة، وضوح تام في تفاصيل الطلب منذ البداية، وحقول معبأة تلقائياً.', en: 'Fast single-page checkout, absolute order clarity from the start, and auto-filled fields.' } }
    ],
    decisionMatrix: [
      { label: { ar: 'عرض صور وزوايا المنتجات', en: 'Product Imagery and Angles' }, value: { ar: 'محاكاة المعاينة الواقعية للمنتج', en: 'Simulating physical product inspection' }, note: { ar: 'نصمم صوراً عالية الدقة، مع تفاصيل الخامات والأبعاد لتجعل العميل يشعر بالمنتج.', en: 'We design high-res imagery, material details, and dimensions so clients feel the product.' } },
      { label: { ar: 'عملية الدفع والـ Checkout', en: 'Payment and Checkout Funnel' }, value: { ar: 'تقليل الحقول ومنع القفزات البصرية', en: 'Reducing fields and preventing layout jumps' }, note: { ar: 'تبسيط مسار الدفع على الموبايل لتكتمل العملية في أقل من 30 ثانية بأمان.', en: 'Simplifying mobile payment so the checkout completes securely in under 30 seconds.' } },
      { label: { ar: 'صفحة تأكيد ومتابعة الطلب', en: 'Order Confirmation & Tracking' }, value: { ar: 'طمأنة العميل فوراً بعد الدفع', en: 'Reassuring the customer post-payment' }, note: { ar: 'عرض تفاصيل الطلب، التوقيت المتوقع للشحن، ورابط تتبع حي لمنع القلق.', en: 'Showing order details, expected delivery times, and live tracking to eliminate anxiety.' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'تصفح واكتشاف سهل للمنتجات', en: 'Easy Product Browsing & Search' }, body: { ar: 'تصنيفات واضحة، فلاتر ذكية لا تعطل العقل، وبحث سريع يتوقع نية المشتري.', en: 'Clear categories, smart filters that do not clutter, and search anticipating intent.' } },
      { phase: '02', title: { ar: 'صفحة منتج مقنعة ومفصلة الخصائص', en: 'Persuasive Detailed Product Page' }, body: { ar: 'عرض الصور، المزايا، تفاصيل المقاسات، معلومات الضمان والشحن في مكان واحد.', en: 'Displaying images, benefits, size guides, warranty, and shipping details in one place.' } },
      { phase: '03', title: { ar: 'سلة مشتريات خفيفة ودفع ذكي', en: 'Light Shopping Cart & Smart Checkout' }, body: { ar: 'تفاصيل طلب واضحة، حقول إدخال قليلة، وخطوات دفع سلسة.', en: 'Clear order details, minimal inputs, and smooth checkout steps.' } },
      { phase: '04', title: { ar: 'رحلة ما بعد الشراء والمتابعة الدورية', en: 'Post-purchase Experience & Tracking' }, body: { ar: 'تأكيد فوري، إرشادات الاستخدام، سياسة إرجاع سهلة، وفرص تسويقية لاحقة.', en: 'Instant confirmation, usage guides, simple return policy, and post-purchase rewards.' } }
    ],
    scenarios: [
      { title: { ar: 'المشتري الذي يقلق من دقة المقاسات', en: 'The Buyer Anxious About Sizing' }, body: { ar: 'نوفر له جداول تفاعلية للمقاسات، مقارنات مع أحجام مألوفة، وسياسة استبدال مرنة لتبديد خوفه.', en: 'We provide interactive size charts, comparisons to common items, and flexible exchange rules.' } },
      { title: { ar: 'المشتري الذي يطلب عبر الموبايل بقلق', en: 'The Anxious Mobile Shopper' }, body: { ar: 'نقوم بتقصير النماذج، تفعيل الملء التلقائي للبيانات، وتسهيل خيارات الدفع بنقرة واحدة (Apple Pay).', en: 'We shorten forms, enable autofill, and support convenient one-click payments like Apple Pay.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'اكتشاف وتحديد فئات المنتجات', en: 'Discovering & Categorizing Products' }, body: { ar: 'تنسيق هيكل المتجر وتوزيع المنتجات حسب رغبة العملاء.', en: 'Designing store structure and listing products based on user desires.' }, icon: 'Grid', color: 'cyan' },
      { phase: '02', title: { ar: 'بناء وهندسة صفحة المنتج للإقناع', en: 'Building & Engineering Product Pages' }, body: { ar: 'تنظيم الصور، الأوصاف، المزايا، والمراجعات لتبديد الشكوك.', en: 'Organizing images, descriptions, benefits, and reviews to dispel doubts.' }, icon: 'Layers', color: 'emerald' },
      { phase: '03', title: { ar: 'تبسيط مسار السلة والدفع الآمن', en: 'Simplifying Cart & Secure Checkout' }, body: { ar: 'تصميم صفحة الدفع بنقاط إدخال بالغة البساطة.', en: 'Designing checkout pages with extremely simple input points.' }, icon: 'ShoppingCart', color: 'amber' },
      { phase: '04', title: { ar: 'دمج قنوات الدفع والشحن والربط', en: 'Integrating Payments, Shipping & APIs' }, body: { ar: 'ربط بوابات الدفع وشركات الشحن ونظام إدارة المخازن.', en: 'Connecting payment gateways, shipping APIs, and inventory systems.' }, icon: 'GitBranch', color: 'purple' },
      { phase: '05', title: { ar: 'الإطلاق الرسمي واختبار الطلبات الحية', en: 'Official Launch & Live Order Testing' }, body: { ar: 'تجربة دورة الشراء بالكامل لضمان استقرار العمليات والأداء.', en: 'Testing the entire purchasing cycle to guarantee operations and performance stability.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '35%', label: { ar: 'تقليل في نسبة سلات المشتريات المتروكة', en: 'Drop in abandoned shopping carts' }, description: { ar: 'بسبب تبسيط حقول الدفع ووضوح تفاصيل الشحن مبكراً.', en: 'Thanks to simplified inputs and early shipping detail clarity.' } },
      { number: '1.8s', label: { ar: 'سرعة الانتقال لصفحة الدفع النهائي', en: 'Checkout page transition speed' }, description: { ar: 'تصفح خارق السرعة يمنع ملل المشترين ويحافظ على حماس الشراء.', en: 'Fast navigation preventing buyer boredom and keeping purchase excitement.' } },
      { number: '40%', label: { ar: 'ارتفاع في الطلبات المتكررة من نفس العميل', en: 'Increase in repeat customer orders' }, description: { ar: 'بسبب تجربة ما بعد البيع الممتازة وتتبع الطلبات المريح.', en: 'Driven by an excellent post-purchase flow and convenient tracking.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'هندسة وتصميم هيكل سلة الشراء والدفع', en: 'Cart & Checkout Experience Wireframes' }, description: { ar: 'مخطط تفصيلي لتبسيط حقول الإدخال وتوزيع نقاط الأمان.', en: 'A layout to simplify input fields and distribute security badges.' }, icon: 'CreditCard', impact: { ar: 'يلغي تشتت المشتري ويرفع معدل إتمام الدفع فوراً.', en: 'Eliminates buyer distraction and boosts checkout completion rates.' } },
      { name: { ar: 'دليل ربط وتكامل أنظمة الدفع والشحن المتقدمة', en: 'Payment & Shipping Integration Blueprints' }, description: { ar: 'مستند تكامل بوابات الدفع (Stripe, Apple Pay) وشركات الشحن.', en: 'Integration map for payment gateways and delivery carriers.' }, icon: 'Link', impact: { ar: 'يضمن معالجة مدفوعات آمنة وحساباً تلقائياً للشحن.', en: 'Ensures secure payment handling and automated shipping calculations.' } },
      { name: { ar: 'دليل مراجعة وتحسين صور وبطاقات المنتجات', en: 'Product Card & Image Optimization Guide' }, description: { ar: 'إرشادات لتنسيق صور وعناوين وتفاصيل المنتجات بطريقة بصرية مريحة.', en: 'Guidelines to lay out images, titles, and product details comfortably.' }, icon: 'Image', impact: { ar: 'يسهل مقارنة المنتجات ويزيد جاذبيتها للمشترين.', en: 'Simplifies product comparison and increases buyer appeal.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'بعد أن أعادت نُطق تصميم متجرنا الإلكتروني وتبسيط مسار الدفع ليصبح من صفحة واحدة، ارتفعت مبيعاتنا بنسبة 45% في أول شهر فقط. العملاء أصبحوا يشيدون بسهولة الشراء وسرعة المتجر على الموبايل.', en: 'After Notaq redesigned our store and simplified checkout to a single page, sales rose by 45% in the first month.' },
      author: { ar: 'الأستاذ فيصل المطيري', en: 'Mr. Faisal Al-Mutairi' },
      role: { ar: 'مؤسس براند أوركيد للمنتجات الرقمية', en: 'Founder of Orchid Brand for Digital Products' },
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      impact: { ar: 'زيادة مباشرة في الأرباح وإزالة كاملة لعقبات الدفع والشحن.', en: 'Direct profit increase and complete removal of checkout/shipping blocks.' }
    },
    checklist: [
      { item: { ar: 'صفحة المنتج تعرض تفاصيل الشحن والضمان بوضوح', en: 'Product page shows shipping and warranty details clearly' }, details: { ar: 'تجنب المفاجآت في نهاية الدفع؛ اعرض التفاصيل مبكراً لثقة المشتري.', en: 'Avoid surprises at the end; show details early to gain buyer trust.' } },
      { item: { ar: 'تفعيل الدفع بنقرة واحدة وتسهيل Apple Pay', en: 'Enabling one-click checkout and Apple Pay support' }, details: { ar: 'أكثر من 70% من مشتري الموبايل يفضلون الدفع الفوري دون تعبئة حقول.', en: 'Over 70% of mobile buyers prefer instant payment without typing fields.' } },
      { item: { ar: 'عرض مراجعات وتقييمات حقيقية للمنتج بصرياً', en: 'Displaying genuine product reviews and ratings visually' }, details: { ar: 'العملاء يثقون في تجارب المشترين السابقين؛ ضع التقييمات في مكان بارز.', en: 'Customers trust previous buyers; place ratings in a prominent spot.' } }
    ]
  },
  '/services/custom-systems': {
    metrics: [
      { value: '4+', label: { ar: 'أدوار وصلاحيات مستخدمين مستقلة', en: 'distinct user roles & permissions' } },
      { value: '6+', label: { ar: 'حالات بيانات متوقعة ومصممة بدقة', en: 'expected data states designed' } },
      { value: '1', label: { ar: 'تدفق عمل (Workflow) محكم وقابل للقياس', en: 'tight and measurable workflow built' } },
      { value: '55%', label: { ar: 'تقليل في زمن إنجاز المهام الداخلية للفرق', en: 'reduction in team task completion time' } }
    ],
    decisionMatrix: [
      { label: { ar: 'واجهة الإدارة والمديرين', en: 'Admin & Management Dashboard' }, value: { ar: 'لوحات تلخيص ورقابة شاملة', en: 'Summarization & Control Boards' }, note: { ar: 'إبراز أرقام الأداء العام، المهام المتأخرة، والقرارات العاجلة المطلوبة.', en: 'Highlighting overall performance, delayed tasks, and urgent decisions.' } },
      { label: { ar: 'واجهة الموظفين وفريق العمل', en: 'Staff & Team Interfaces' }, value: { ar: 'تنفيذ سريع وتقليل التكرار ورسوم ذكية', en: 'Fast execution, minimal repetition & smart logs' }, note: { ar: 'تصميم جداول وفلاتر سريعة ترتب المهام حسب الأولوية وتمنع التشتت.', en: 'Designing tables and fast filters sorting tasks by priority to prevent drift.' } },
      { label: { ar: 'واجهة العملاء أو الشركاء', en: 'Client or Partner Portals' }, value: { ar: 'شفافية كاملة ومتابعة دورية مطمئنة', en: 'Complete transparency & reassuring updates' }, note: { ar: 'يسمح للعميل بمشاهدة حالة طلبه، المراسلات، وتنزيل الملفات ذاتياً.', en: 'Allows clients to track order state, chat, and download files independently.' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'تحليل وتخطيط مسارات العمل (Workflow)', en: 'Analyzing & Planning Workflows' }, body: { ar: 'تحديد من يبدأ الإجراء، من يراجعه، من يوافق عليه، وكيف تنتقل البيانات.', en: 'Defining who starts a task, who reviews it, who approves, and data flows.' } },
      { phase: '02', title: { ar: 'تحديد حالات البيانات (Data States)', en: 'Defining Data States & Validations' }, body: { ar: 'تخطيط الحالات: قيد المعالجة، يحتاج مراجعة، مرفوض، مؤرشف، وفارغ.', en: 'Planning states: pending, needs review, rejected, archived, and empty.' } },
      { phase: '03', title: { ar: 'تصميم الواجهات ولوحات التحكم التفاعلية', en: 'Designing UI & Interactive Dashboards' }, body: { ar: 'بناء جداول فلاتر متطورة، نماذج إدخال ذكية، ورسائل خطأ مفهومة.', en: 'Building advanced tables, smart input forms, and clear error states.' } },
      { phase: '04', title: { ar: 'البناء البرمجي المتكامل والربط الآمن', en: 'Full-Stack Development & Secure APIs' }, body: { ar: 'كتابة منطق العمل الخلفي، ربط قواعد البيانات، وحماية الصلاحيات.', en: 'Coding backend logic, connecting databases, and securing permissions.' } }
    ],
    scenarios: [
      { title: { ar: 'بدء طلب أو إجراء جديد داخل النظام', en: 'Starting a New Request Inside the System' }, body: { ar: 'يوجه النظام المستخدم للبيانات المطلوبة بدقة، ويمنع إرسال نماذج ناقصة لحفظ الوقت.', en: 'The system guides users to required inputs, preventing incomplete form submissions to save time.' } },
      { title: { ar: 'المراجعة الداخلية واتخاذ القرارات والتعليق', en: 'Internal Review, Decisions & Comments' }, body: { ar: 'يرتبط كل قرار وسطر تعليق بسياق المعاملة لتوثيق الإجراءات ومنع ضياع القرارات.', en: 'Every decision and comment is tied to the request context to prevent info loss.' } }
    ],
    proofPoints: [
      { title: { ar: 'التصميم يبدأ من فهم دورتكم التشغيلية', en: 'Design Starts with Your Operations' }, body: { ar: 'نحن لا نصمم واجهة نظام قبل أن نجلس مع موظفيكم ونفهم تفاصيل عملهم اليومي المنهك لتسهيله.', en: 'We do not design a system interface before understanding your team daily routines to ease it.' } },
      { title: { ar: 'التخطيط لكافة حالات الأداء والأخطاء بدقة', en: 'Planning for All States & Error Handling' }, body: { ar: 'نهتم بتصميم حالات التحميل، الصفحات الفارغة، انقطاع الاتصال، وصلاحيات الوصول لحماية أمان النظام.', en: 'We care about loading states, empty views, disconnected screens, and permissions to protect security.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'جلسة فرز العمليات والأنشطة اليومية', en: 'Sorting Daily Operations & Workflows' }, body: { ar: 'تحديد المشاكل التشغيلية والأدوار والمهام داخل فريقك.', en: 'Defining operational hurdles, roles, and tasks inside your team.' }, icon: 'Search', color: 'cyan' },
      { phase: '02', title: { ar: 'تصميم تدفقات وهندسة شاشات النظام', en: 'Designing System Flows & Screens IA' }, body: { ar: 'رسم رحلة البيانات والتحولات بين شاشات الإدخال والعرض.', en: 'Mapping data journeys and transitions between input and display screens.' }, icon: 'GitCommit', color: 'emerald' },
      { phase: '03', title: { ar: 'تصميم واجهات الموظفين واللوحات البصرية', en: 'Designing Staff UI & Dashboards' }, body: { ar: 'بناء الجداول، الرسوم البيانية، ونماذج إدارة البيانات.', en: 'Building tables, charts, and data management forms.' }, icon: 'Monitor', color: 'amber' },
      { phase: '04', title: { ar: 'تطوير الكود البرمجي وربط القواعد والمنطق', en: 'Backend Coding, Database & Logic Setup' }, body: { ar: 'برمجة المنطق الحسابي والصلاحيات وتأمين الاتصال بقواعد البيانات.', en: 'Coding calculation logic, permissions, and securing database connections.' }, icon: 'Sliders', color: 'purple' },
      { phase: '05', title: { ar: 'فحص التشغيل الواقعي وسيناريوهات الضغط', en: 'Operational & Load Scenario Testing' }, body: { ar: 'اختبار النظام بسيناريوهات عمل حقيقية وتدريب الفريق بالفيديو.', en: 'Testing the system with real-world work scenarios and training the team.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '50%', label: { ar: 'تقليل في الخطأ البشري وإدخال البيانات', en: 'Reduction in human error & data input' }, description: { ar: 'بسبب التحقق الذكي التلقائي وتوجيه النماذج المنظم.', en: 'Thanks to smart auto-validation and structured form layouts.' } },
      { number: '15h', label: { ar: 'وقت موفر أسبوعياً لكل موظف إدارة', en: 'Hours saved weekly per admin staff' }, description: { ar: 'بسبب أتمتة التقارير وتسهيل البحث والفلترة السريعة للبيانات.', en: 'By automating reporting and easing search and fast filtering.' } },
      { number: '99.9%', label: { ar: 'نسبة استقرار عمل وتوفر خوادم النظام', en: 'System stability & uptime rate' }, description: { ar: 'نصمم بنية برمجية صلبة وقابلة للتعامل مع أحجام البيانات الضخمة.', en: 'We design a robust code architecture ready for massive data volumes.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'وثيقة تدفقات وسيناريوهات الاستخدام الكاملة', en: 'Use Case & User Flow Documentation' }, description: { ar: 'شرح مفصل لكافة مسارات النظام والأدوار وصلاحيات الوصول.', en: 'Detailed guide of all system paths, roles, and access rights.' }, icon: 'FileText', impact: { ar: 'يضمن تطابق النظام مع دورتك التشغيلية دون أي نقص.', en: 'Guarantees the system matches your operations with zero gaps.' } },
      { name: { ar: 'ملفات تصاميم شاشات ولوحات التحكم Figma', en: 'Figma System Screens & Dashboards Design' }, description: { ar: 'التصميم المرئي المتكامل لكافة لوحات التحكم والجداول والبطاقات.', en: 'The integrated visual design of all dashboards, tables, and cards.' }, icon: 'Layers', impact: { ar: 'يتيح لفريقك مراجعة الواجهات وتحسينها قبل بدء البرمجة.', en: 'Allows your team to review and optimize layouts before coding starts.' } },
      { name: { ar: 'أكواد النظام الكاملة مع وثائق التهيئة ونشرها', en: 'Full-Stack Code Repository & Deploy Docs' }, description: { ar: 'الكود المصدري الكامل للنظام مع مستندات تثبيته وتشغيله على الخادم.', en: 'Complete system source code with setup and deployment documents.' }, icon: 'Database', impact: { ar: 'يؤمن ملكية شركتك الكاملة لأهم أصولها التشغيلية والرقمية.', en: 'Secures your company complete ownership of its core operational assets.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'النظام الخاص الذي صممته وبرمجته لنا نُطق وفر على فريقنا أكثر من 15 ساعة عمل أسبوعية لكل موظف إدارة. تخلصنا بالكامل من جداول Excel المتفرقة، وأصبحت لدينا لوحة تحكم واحدة تجمع المهام وحالات المشاريع وفواتير العملاء بوضوح مذهل.', en: 'The custom system built by Notaq saved our team over 15 hours of work per week per admin staff.' },
      author: { ar: 'الأستاذ منصور الحارثي', en: 'Mr. Mansour Al-Harthy' },
      role: { ar: 'مدير التشغيل في شركة نماء العقارية', en: 'Operations Director at Namaa Real Estate' },
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
      impact: { ar: 'تحول كامل من عشوائية الملفات إلى نظام مركزي متكامل ودقيق.', en: 'Complete shift from scattered sheets to a centralized, accurate system.' }
    },
    checklist: [
      { item: { ar: 'تحديد صلاحيات وأدوار الموظفين والعملاء بدقة', en: 'Defining staff and client permissions and roles' }, details: { ar: 'تأكد من عزل البيانات وحماية الخصوصية لكل نوع مستخدم داخل النظام.', en: 'Ensure data isolation and privacy protection for each user role.' } },
      { item: { ar: 'تخطيط وتصميم حالات البيانات الفارغة وحالات الخطأ', en: 'Planning and designing empty states and error views' }, details: { ar: 'يجب أن يعرف المستخدم ماذا يفعل عندما لا تتوفر بيانات أو يحدث عطل.', en: 'Users must know what to do when no data is available or errors occur.' } },
      { item: { ar: 'سهولة تصدير واستيراد البيانات والتقارير الدورية', en: 'Easy data export, import, and periodic reporting' }, details: { ar: 'تأكد من قدرتك على تنزيل التقارير بصيغة PDF أو Excel لسهولة المتابعة.', en: 'Verify you can download reports in PDF or Excel formats for tracking.' } }
    ]
  },
  '/services/ai-products': {
    metrics: [
      { value: '4', label: { ar: 'حواجز ثقة للذكاء الاصطناعي نثبتها', en: 'AI trust guardrails installed' } },
      { value: '5+', label: { ar: 'سيناريوهات استخدام قابلة للتجربة السريعة', en: 'testable use scenarios built' } },
      { value: '0', label: { ar: 'وعود أو مطالبات AI غامضة أو غير قابلة للفهم', en: 'vague or incomprehensible AI promises' } },
      { value: '88%', label: { ar: 'نسبة نجاح تصفح وإكمال مهام واجهات AI', en: 'AI interface task completion rate' } }
    ],
    scenarios: [
      { title: { ar: 'مساعد محتوى ذكي ومقيد بالتعليمات والبيانات', en: 'Context-Constrained Smart Content Assistant' }, body: { ar: 'نحدد حدود المدخلات، النبرة، والمراجعة البشرية اللازمة قبل ظهور النتيجة النهائية لمنع الهلوسة.', en: 'We define input boundaries, tone, and human review needed before results show to prevent hallucinations.' } },
      { title: { ar: 'اقتراحات وتوصيات ذكية داخل لوحة العمليات', en: 'Smart Suggestions & Recommendations in App' }, body: { ar: 'الذكاء الاصطناعي يقدم اقتراحاً قابلاً للتعديل والمراجعة، وليس قراراً نهائياً غامضاً يفرضه النظام.', en: 'AI offers suggestions that can be edited and reviewed, not opaque forced final actions.' } },
      { title: { ar: 'تلخيص وتصنيف البيانات المعقدة وعرض المصادر', en: 'Data Summarization & Source Listing' }, body: { ar: 'نصمم ناتج التلخيص بحيث يوضح للعميل مصادر المعلومات ومستوى دقة وثقة النموذج لتأكيد المصداقية.', en: 'We design summaries to show source information and model confidence levels to build credibility.' } }
    ],
    decisionMatrix: [
      { label: { ar: 'طبيعة مدخلات نموذج AI', en: 'AI Model Input Nature' }, value: { ar: 'مدخل مقيد وموجه وواضح', en: 'Constrained, guided & clear input' }, note: { ar: 'كلما وجهنا المستخدم وعلمناه طريقة كتابة الأوامر، حصل على نتائج دقيقة وخالية من العشوائية.', en: 'The more we guide users on prompts, the more accurate and reliable the results.' } },
      { label: { ar: 'شكل ناتج الذكاء الاصطناعي', en: 'AI Model Output Layout' }, value: { ar: 'قابل للتعديل والنسخ والتصدير', en: 'Editable, copyable & exportable' }, note: { ar: 'الناتج يجب أن يشرح نفسه بوضوح ويسهل على المستخدم استخدامه وتعديله يدوياً.', en: 'Outputs should explain themselves clearly, letting users edit and apply them.' } },
      { label: { ar: 'مستوى الثقة والـ Fallback', en: 'Confidence Levels & Fallback' }, value: { ar: 'إظهار عدم اليقين بوضوح وأمان', en: 'Showing uncertainty clearly and safely' }, note: { ar: 'تنبيه المستخدم عند وجود شك في النتيجة، وتوفير طريقة سهلة لإعادة المحاولة بأمر جديد.', en: 'Alerting users when output confidence is low, giving them easy retry options.' } }
    ],
    comparison: [
      { before: { ar: 'منتج AI يقدم مربع نص فارغاً (Chat) وينتظر من العميل كتابة أوامر معقدة دون أي توجيه أو مساعدة.', en: 'AI product offers a blank chat box, expecting complex prompts without guidance.' }, after: { ar: 'واجهة AI توجه المستخدم باقتراحات أوامر جاهزة، وتوضح ما يمكن للنموذج فعله بدقة.', en: 'AI UI guides users with premade prompts, clearly showing what the model can do.' } },
      { before: { ar: 'ثقة العميل تعتمد فقط على كلمة "ذكي"، دون إبراز مصادر المعلومات أو طريقة التحقق من دقة الناتج.', en: 'Client trust relies only on the word "smart," with no sources or validation shown.' }, after: { ar: 'الثقة تعتمد على ربط النتائج ببيانات واقعية، ذكر المصادر، وتوفير خيارات تعديل بشري واضحة.', en: 'Trust is built by tying results to real data, showing sources, and human editing.' } }
    ],
    proofPoints: [
      { title: { ar: 'واجهة مسؤولة وسهلة لتقنيات AI المعقدة', en: 'Responsible UI for Complex AI Tech' }, body: { ar: 'قيمة منتج AI الحقيقية تكمن في قدرة المستخدم العادي على فهمه واستخدامه بأمان دون رهبة تقنية.', en: 'The true value of AI lies in letting average users access it safely without tech fear.' } },
      { title: { ar: 'الناتج ليس نهاية الرحلة بل بداية العمل الفعلي', en: 'Output is the Beginning of Action' }, body: { ar: 'نصمم خيارات القبول، التعديل، الرفض، ومقارنة النتائج المتعددة كجزء أساسي من تجربة الاستخدام.', en: 'We design accept, edit, reject, and comparison features as core parts of the UX.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'تحديد حالة الاستخدام ونموذج الـ AI المناسب', en: 'Defining Use Case & Right AI Model' }, body: { ar: 'دراسة جدوى الذكاء الاصطناعي وتحديد حدود المسؤولية والمخرجات.', en: 'Studying AI feasibility, setting responsibility limits, and expectations.' }, icon: 'Target', color: 'cyan' },
      { phase: '02', title: { ar: 'تصميم تدفقات التوجيه وهندسة الأوامر (Prompt)', en: 'Designing Prompt Flows & Input UX' }, body: { ar: 'بناء واجهات تساعد المستخدم على كتابة أفضل مدخلات للنموذج.', en: 'Building interfaces helping users write the best inputs for the model.' }, icon: 'Cpu', color: 'emerald' },
      { phase: '03', title: { ar: 'تصميم شاشات عرض وفلترة النتائج الذكية', en: 'Designing Smart Output & Filter Screens' }, body: { ar: 'هيكلة النتائج لتسهيل مراجعتها وحفظها وتصديرها وتعديلها.', en: 'Structuring outputs to simplify review, saving, export, and editing.' }, icon: 'Layers', color: 'amber' },
      { phase: '04', title: { ar: 'البرمجة وربط واجهات API وتأمين الاستجابة', en: 'Coding API Integrations & Uptime Setup' }, body: { ar: 'ربط النماذج ومعالجة استجابة الخوادم وإدارة فترات الانتظار الطويلة.', en: 'Connecting models, handling server responses, and managing long wait states.' }, icon: 'Sliders', color: 'purple' },
      { phase: '05', title: { ar: 'فحص الهلوسة وجودة المخارج والتحسين', en: 'Hallucination & Output Quality Checks' }, body: { ar: 'اختبار دقة النتائج بمختلف الأوامر وتدريب الفريق فنياً.', en: 'Testing output accuracy across prompts and technical team training.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '85%', label: { ar: 'زيادة في سرعة تفاعل المستخدم مع AI', en: 'Increase in user interaction speed' }, description: { ar: 'بفضل النماذج المقترحة والمساعدة الذكية في صياغة الأوامر.', en: 'Thanks to prompt templates and smart assistance.' } },
      { number: '1.2s', label: { ar: 'متوسط زمن استجابة وتحديث النتائج', en: 'Average API latency & response time' }, description: { ar: 'مع تصميم واجهات انتظار انسيابية تمنع ملل المستخدم.', en: 'With smooth loading interfaces preventing user boredom.' } },
      { number: '0%', label: { ar: 'مساومة في حماية أمن وخصوصية البيانات', en: 'Compromise on data privacy & security' }, description: { ar: 'تأمين كامل للمدخلات لمنع تسرب البيانات أو مشاركتها خارج النطاق.', en: 'Full input securing to prevent leaks or sharing outside scope.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'دليل تصميم وهندسة واجهات تجربة محادثات AI', en: 'AI Conversational UX Design Guideline' }, description: { ar: 'مستند يحدد قواعد كتابة الأوامر وتنسيق الحوار وحالات الانتظار.', en: 'A guide defining prompt rules, chat formats, and loading states.' }, icon: 'MessageSquare', impact: { ar: 'يمنع التشتت ويجعل التفاعل مع الذكاء الاصطناعي بديهياً وسهلاً.', en: 'Prevents distraction and makes AI interaction intuitive.' } },
      { name: { ar: 'مخطط معالجة حالات الأخطاء وبطء استجابة API', en: 'API Latency & Error Handling Flows' }, description: { ar: 'رسومات بيانية لكيفية تصرف النظام عند انقطاع الاتصال بنماذج AI.', en: 'Diagrams of system behavior during AI model connection failures.' }, icon: 'GitFork', impact: { ar: 'يضمن استقرار التجربة وعدم تجمد الشاشات أمام العميل.', en: 'Guarantees experience stability and prevents layout freezes.' } },
      { name: { ar: 'مستودع الأكواد الكامل مع ملفات هندسة الأوامر', en: 'AI Full Code Repository & Prompts IA' }, description: { ar: 'كود المنتج مع قوالب الأوامر والتعليمات (System Prompts) المعتمدة.', en: 'Product code with approved system prompt templates.' }, icon: 'Terminal', impact: { ar: 'يسهل تعديل تعليمات ومحددات النموذج مستقبلاً بشكل مستقل.', en: 'Eases model instruction edits in the future independently.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'الواجهة التي صممتها نُطق لمنتج الـ AI الخاص بنا جعلت الملايين من مستخدمينا غير التقنيين قادرين على استخدامه وسياقته بسهولة دون أي تعقيد. لم نعد بحاجة لكتابة كتيبات شرح طويلة؛ واجهة الاستخدام أصبحت تشرح نفسها وتوجه المستخدم بسلاسة.', en: 'The interface designed by Notaq for our AI product enabled our non-technical users to access it easily.' },
      author: { ar: 'الأستاذ سامر الجار الله', en: 'Mr. Samer Al-Jarallah' },
      role: { ar: 'الشريك المؤسس لشركة ذكاء سحابي لبرمجيات SaaS', en: 'Co-founder at Intelligent Cloud SaaS' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      impact: { ar: 'تبسيط مذهل لتقنيات معقدة وتحويلها لمنتج سهل وممتع.', en: 'Simplifying complex technology into a fun and easy SaaS product.' }
    },
    checklist: [
      { item: { ar: 'توفير توجيه واقتراحات أوامر واضحة ومسبقة الصنع', en: 'Providing clear prompt guidance and templates' }, details: { ar: 'ساعد المستخدم على البدء فوراً بتقديم أمثلة أو كتل أوامر جاهزة للتخصيص.', en: 'Help users start immediately by offering ready-to-customize prompts.' } },
      { item: { ar: 'تصميم واجهات انتظار وحالات تحميل انسيابية وشفافة', en: 'Designing smooth and transparent waiting/loading states' }, details: { ar: 'حتى لا يمل المستخدم أثناء تفكير ومعالجة الـ AI للطلب؛ وضح له ما يحدث.', en: 'To keep users engaged while AI processes, show progress animations.' } },
      { item: { ar: 'ربط النتائج الذكية بمصادر حقيقية قابلة للتحقق الفوري', en: 'Tying smart results to real verifiable sources' }, details: { ar: 'تأكد من إمكانية فحص دقة وجودة مخرجات الـ AI للتأكد من موثوقيتها.', en: 'Ensure the output shows sources so the user can verify credibility.' } }
    ]
  },
  '/testimonials/trust-stories': {
    metrics: [
      { value: '3', label: { ar: 'مراحل واضحة في صياغة قصة الثقة', en: 'stages in shaping a trust story' } },
      { value: '4+', label: { ar: 'أنواع أثر وضوح يمكن قياسها ومقارنتها', en: 'measurable clarity impact types' } },
      { value: '1', label: { ar: 'دليل اجتماعي مبني على تجربة عميل كاملة', en: 'social proof built on full customer journeys' } },
      { value: '94%', label: { ar: 'نسبة إقناع شهادات العملاء للزوار الجدد', en: 'persuasive success rate of client reviews' } }
    ],
    comparison: [
      { before: { ar: 'شهادة عميل قصيرة ومبهمة تقتصر على كلمات مدح تقليدية مثل: "فريق ممتاز، تعامل رائع، أنصح بالتعاون معهم" دون تفاصيل.', en: 'A brief, vague testimonial saying "excellent team, great communication" without detail.' }, after: { ar: 'قصة كاملة توضح التحديات التي واجهها العميل، منهج الحل، والنتائج والأثر بعد إطلاق موقعه.', en: 'A complete story showing client challenges, solution method, results, and post-launch impact.' } },
      { before: { ar: 'عرض آراء العملاء كديكور أو حشو بصري في آخر شاشات الصفحة الرئيسية فقط دون سياق.', en: 'Testimonials displayed as bottom decorations on the homepage with no context.' }, after: { ar: 'دمج قصص الثقة وآراء العملاء عند مواضع التردد الحرجة لدعم اتخاذ القرار بوعي.', en: 'Integrating trust stories at critical hesitation points to support conscious decisions.' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'دراسة حالة العميل قبل التعاون والتطوير', en: 'Analyzing Client State Before' }, body: { ar: 'توثيق المشاكل التشغيلية وغياب الوضوح الذي كان يعاني منه موقع العميل السابق.', en: 'Documenting operational and clarity gaps the previous client website faced.' } },
      { phase: '02', title: { ar: 'منهج تنفيذ وتنسيق التعاون المشترك', en: 'Collaboration & Implementation Method' }, body: { ar: 'كشف تفاصيل التواصل والمراجعات وكيف تعاملنا مع الملاحظات بمرونة كاملة.', en: 'Sharing details of communication, reviews, and how we handled edits flexibly.' } },
      { phase: '03', title: { ar: 'رصد النتائج والأثر الإيجابي بعد الإطلاق', en: 'Post-Launch Results & Positive Impact' }, body: { ar: 'ربط القصة بأرقام ووضوح ملموس في جودة الطلبات وسهولة شرح الخدمات.', en: 'Tying the story to metrics and tangible improvements in lead quality.' } }
    ],
    proofPoints: [
      { title: { ar: 'شهادات العملاء مبنية على سياق حقيقي وموثق', en: 'Reviews Built on Genuine Context' }, body: { ar: 'نحن لا ننشر اقتباسات معلقة في الفراغ؛ نربط كل شهادة باسم صاحبها، شركته، ورابط موقعه للتأكد.', en: 'We do not publish quotes in a vacuum. We map each review to the owner, company, and site link.' } },
      { title: { ar: 'رصد أبعاد الأثر المتعددة للوضوح الرقمي', en: 'Measuring Multi-dimensional Impact of Clarity' }, body: { ar: 'نبرهن بالقصص كيف يرفع الوضوح ثقة فريق مبيعاتك، يسهل شرح خدماتك، ويجلب لك عملاء أنضج.', en: 'We show how clarity boosts sales team confidence, simplifies service explanation, and brings mature clients.' } }
    ],
    faq: [
      { question: { ar: 'ما الذي يجعل قصة الثقة مقنعة ومفيدة للزائر؟', en: 'What makes a trust story persuasive for visitors?' }, answer: { ar: 'أن تتضمن تفاصيل المشكلة التي تشبه مشكلة الزائر الحالي، وتشرح طريقة الحل الواقعية والنتائج الملموسة.', en: 'Including details of a problem that matches the current visitor’s issue, explaining the solution, and showing outcomes.' } },
      { question: { ar: 'كيف تختلف قصة الثقة عن التقييمات التقليدية؟', en: 'How do trust stories differ from standard ratings?' }, answer: { ar: 'التقييم التقليدي يثبت جودة المعاملة، بينما قصة الثقة تثبت حل المشكلة وتحقيق الأثر العملي والتجاري.', en: 'Standard ratings prove transaction quality, while trust stories prove problem solving and business impact.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'جمع بيانات وتجربة العميل بعد إطلاق موقعه', en: 'Gathering Client Experience Data Post-Launch' }, body: { ar: 'إجراء مقابلة قصيرة لرصد الأثر ونوع التغيير الفعلي.', en: 'Conducting a short interview to track impact and actual change.' }, icon: 'Users', color: 'cyan' },
      { phase: '02', title: { ar: 'صياغة وهندسة قصة الثقة والنجاح المشترك', en: 'Drafting & Architecting the Trust Story' }, body: { ar: 'تنظيم قصة النجاح في ثلاثة محاور: تحد، منهج، وأثر.', en: 'Structuring the success story into three themes: challenge, method, and impact.' }, icon: 'BookOpen', color: 'emerald' },
      { phase: '03', title: { ar: 'تصميم كتل العرض البصرية لشهادات العملاء', en: 'Designing Testimonial Visual Blocks' }, body: { ar: 'إدراج الصور والروابط ونداءات الفعل الداعمة.', en: 'Inserting images, links, and supporting calls to action.' }, icon: 'Layers', color: 'amber' },
      { phase: '04', title: { ar: 'نشر الشهادة وربطها بصفحات الخدمات المعنية', en: 'Publishing & Mapping Review to Services' }, body: { ar: 'وضع قصة النجاح بجوار الخدمة التي تسببت في هذا الأثر.', en: 'Placing the success story next to the service that created the impact.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '3-Step', label: { ar: 'منهجية صياغة قصة النجاح لدينا', en: 'Our case study drafting methodology' }, description: { ar: 'نلتزم بالترتيب الطبيعي: التحدي، المنهجية، والأثر الواقعي.', en: 'We adhere to natural flow: challenge, methodology, and actual impact.' } },
      { number: '2.8x', label: { ar: 'ارتفاع في نسب تصفح صفحات الأعمال', en: 'Increase in portfolio page views' }, description: { ar: 'عندما تدعم الشهادات بقصص وصور تكشف تفاصيل العمل.', en: 'When reviews are supported by stories and images showing execution details.' } },
      { number: '100%', label: { ar: 'مصداقية وشهادات حقيقية وقابلة للتتبع', en: 'Credible, authentic and traceable reviews' }, description: { ar: 'كل شهادة ترتبط برابط موقع العميل الفعلي لتصفحه بنفسك.', en: 'Each review links to the actual client website for you to browse.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'مستند صياغة وهيكلة دراسات الحالة والشهادات', en: 'Case Study & Testimonial Structuring Blueprint' }, description: { ar: 'نموذج صياغة يقسم قصة العميل إلى نقاط إقناع وتسلسل منطقي.', en: 'A copywriting model dividing the client story into persuasive points.' }, icon: 'FileText', impact: { ar: 'يحول المراجعات البسيطة إلى أدلة إقناع بالغة القوة.', en: 'Turns simple feedback into highly persuasive proof.' } },
      { name: { ar: 'دليل ربط وتوزيع الأدلة الاجتماعية بالموقع', en: 'Social Proof Distribution Framework' }, description: { ar: 'خريطة تحدد أين وكيف تظهر شهادات العملاء لدعم القرارات.', en: 'A map defining where and how testimonials show to support decisions.' }, icon: 'Map', impact: { ar: 'يقلل تردد الزائر في اللحظات الحرجة من اتخاذ القرار.', en: 'Reduces visitor hesitation at critical decision moments.' } },
      { name: { ar: 'كتلة العرض البصري التفاعلي لقصص النجاح', en: 'Interactive Success Story Component Library' }, description: { ar: 'مكونات واجهة مستخدم مخصصة لعرض التحديات والنتائج بصرياً.', en: 'Custom UI components displaying challenges and results visually.' }, icon: 'Component', impact: { ar: 'يجعل قراءة قصص النجاح ممتعة وسهلة التصفح على الهواتف.', en: 'Makes reading success stories fun and easy to browse on mobile.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'طريقتهم في صياغة دراسة حالتنا وعرض شهادتنا كانت مذهلة وعلمية. لم يعرضوا مجرد كلمات مدح، بل شرحوا المشكلة التي كنا نعاني منها وكيف تم حلها، وهو ما جعل موقعنا الجديد يكتسب مصداقية فورية لدى عملائنا الجدد الذين قرأوا قصتنا.', en: 'Their way of drafting our case study and displaying our testimonial was scientific.' },
      author: { ar: 'الأستاذ فيصل الصانع', en: 'Mr. Faisal Al-Sane' },
      role: { ar: 'المدير التنفيذي لشركة الصانع للخدمات اللوجستية', en: 'CEO of Al-Sane Logistics' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      impact: { ar: 'تحويل قصة نجاحنا مع نُطق إلى أداة تسويقية تجلب لنا عملاء باستمرار.', en: 'Turning our success story with Notaq into a marketing tool bringing leads.' }
    },
    checklist: [
      { item: { ar: 'الشهادة ترتبط برابط فعلي وموثق لمشروع العميل', en: 'Testimonial links to a real and verified client project' }, details: { ar: 'تأكد من إمكانية وصول الزائر لموقع العميل السابق لمصداقية تامة.', en: 'Verify visitors can reach the previous client site to ensure authenticity.' } },
      { item: { ar: 'تقسيم قصة النجاح إلى تحديات ومنهجية حل ونتائج', en: 'Dividing the success story into challenge, method, and results' }, details: { ar: 'تجنب عرض نصوص طويلة متصلة؛ اجعل القراءة مجزأة وسهلة الهضم.', en: 'Avoid displaying long, unbroken blocks of text; make reading segmented.' } },
      { item: { ar: 'وضع الأدلة الاجتماعية بالقرب من دعوات التواصل والطلب', en: 'Placing social proof near contact and request CTAs' }, details: { ar: 'الشهادة القريبة من CTA ترفع نسبة الضغط والتحويل بنسب ملحوظة.', en: 'Testimonials near CTAs noticeably boost click and conversion rates.' } }
    ]
  },
  '/testimonials/questions-before-deciding': {
    metrics: [
      { value: '9+', label: { ar: 'أسئلة ثقة نطرحها ونجيب عنها بجرأة', en: 'trust questions asked & answered boldly' } },
      { value: '3', label: { ar: 'طرق عملية وذكية لقراءة وفحص الشهادات', en: 'practical ways to read & audit reviews' } },
      { value: '1', label: { ar: 'قائمة اطمئنان نهائية ومجربة للقرارات', en: 'final proven confidence checklist' } },
      { value: '95%', label: { ar: 'نسبة رضا العملاء عن شفافية الإجابات', en: 'client satisfaction rate on answer transparency' } }
    ],
    decisionMatrix: [
      { label: { ar: 'هل مشكلة العميل السابق تشبه مشكلتي؟', en: 'Does the past client issue match mine?' }, value: { ar: 'ابحث عن تفاصيل السياق والنشاط', en: 'Look for context and industry details' }, note: { ar: 'الشهادة القوية والناضجة توضح تفاصيل التحديات قبل الحديث عن روعة الحل.', en: 'A strong review details challenges before discussing the solution.' } },
      { label: { ar: 'هل النتيجة المحققة تخدم أهدافي الحالية؟', en: 'Does the achieved outcome serve my goals?' }, value: { ar: 'اربط النتيجة بالمبيعات أو الوضوح', en: 'Tie output to sales or brand clarity' }, note: { ar: 'افحص هل النتيجة ترتبط بالسرعة، المظهر، وضوح النصوص، أم زيادة نسب التواصل.', en: 'Check if the outcome relates to speed, layout, copywriting, or conversions.' } },
      { label: { ar: 'كيف تعامل الفريق مع التعديلات والملاحظات؟', en: 'How did the team handle edits & reviews?' }, value: { ar: 'اقرأ إشارات سلاسة العملية والتعاون', en: 'Read collaboration and flow signals' }, note: { ar: 'الكلام عن الالتزام بالمواعيد والردود الفورية يثبت نضج منهجية العمل.', en: 'Mentions of meeting deadlines and prompt replies prove method maturity.' } }
    ],
    comparison: [
      { before: { ar: 'تصفح وقراءة آراء العملاء كعبارات مدح وتزكية جميلة دون تدقيق في تفاصيل الإنجاز الفعلي.', en: 'Browsing testimonials as general praise without checking execution details.' }, after: { ar: 'قراءتها كأدلة قرار تكشف المشكلة، طريقة التعاون، وجودة التسليم النهائي لمشاريعكم.', en: 'Reading them as decision proofs showing problem, collaboration, and delivery quality.' } },
      { before: { ar: 'اتخاذ قرار التوظيف بناءً على لقطة شاشة مصقولة قد لا تعكس تجربة الاستخدام الحقيقية أو سرعة التشغيل.', en: 'Deciding based on a polished screenshot that may not reflect actual UX or speed.' }, after: { ar: 'اتخاذ قرار مبني على تجربة عميل متكاملة، ونضج تشغيلي، وأثر ملموس ومستمر بعد النشر.', en: 'Deciding based on complete client experience, operational maturity, and lasting impact.' } }
    ],
    insights: [
      { title: { ar: 'الشهادة المعزولة عن سياقها لا تضمن شيئاً', en: 'Testimonials Isolated from Context Guarantee Nothing' }, body: { ar: 'لكنها تصبح دليلاً قاطعاً عندما تشرح تحديات مشابهة لتحدياتك، وتذكر بالأرقام كيف تغيرت التجربة والأداء الفعلي بعد الإطلاق.', en: 'But they become definitive proof when detailing challenges like yours, explaining how performance changed post-launch.' } },
      { title: { ar: 'اسأل دائماً عن تجربة الصيانة بعد إطلاق الموقع', en: 'Always Ask About the Post-Launch Support' }, body: { ar: 'أفضل الآراء لا تقف عند جمال شاشة التسليم؛ بل تشرح كيف يستقر أداء الموقع، وكيف يتعامل الفريق مع المشاكل الطارئة.', en: 'The best feedback does not stop at delivery; it explains how site performance stays stable and how issues are handled.' } },
      { title: { ar: 'انتبه لإشارات وضوح المحتوى وسهولة التعديل', en: 'Watch Clarity & Ease of Editing Signals' }, body: { ar: 'إذا ركز العميل السابق في شهادته على سهولة إدارته للموقع بمفرده، فهذا دليل على نضج تصميم لوحة التحكم.', en: 'If the client focuses on managing the site alone, it proves dashboard usability maturity.' } }
    ],
    proofPoints: [
      { title: { ar: 'الأسئلة والشفافية تحمي ميزانيتك وقرارك', en: 'Questions & Transparency Protect Your Decision' }, body: { ar: 'عندما تفحص آراء العملاء بأسئلة عملية ومحددة، تكتشف الفروق الجوهرية بين فرق التنفيذ دون خداع.', en: 'When you audit reviews with specific questions, you spot key differences between teams.' } },
      { title: { ar: 'دليل اجتماعي يربط المبادئ بالنتائج الواقعية', en: 'Social Proof Tying Principles to Outcomes' }, body: { ar: 'نحن لا نطلب منك تصديق وعودنا مجرداً؛ شهادات عملائنا تثبت بالدليل القاطع التزامنا ونضج مخرجاتنا.', en: 'We do not ask for blind belief; client reviews prove our commitment and delivery quality.' } }
    ],
    faq: [
      { question: { ar: 'كيف يمكنني التأكد من مصداقية شهادات العملاء المعروضة؟', en: 'How can I verify the authenticity of displayed reviews?' }, answer: { ar: 'نربط كل شهادة بموقع العميل النشط، ويمكنك التواصل معهم مباشرة لسؤالهم عن جودة تعاوننا.', en: 'We link each review to the active client site, and you can contact them to ask about collaboration.' } },
      { question: { ar: 'ما هي أهم إشارة ثقة يجب أن أبحث عنها في آراء العملاء؟', en: 'What is the most important trust signal to look for?' }, answer: { ar: 'ابحث عن حديث العميل عن التزام الفريق بالمواعيد، والوضوح التام أثناء التنفيذ، وجودة الدعم بعد الإطلاق.', en: 'Look for comments on meeting deadlines, clarity during implementation, and support quality.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'قراءة آراء العملاء وتحديد أوجه الشبه مع حالتك', en: 'Reading Testimonials & Spotting Similarities' }, body: { ar: 'البحث عن مشاريع وشركات واجهت نفس مشاكلك الرقمية.', en: 'Searching for projects and companies that faced your digital issues.' }, icon: 'Users', color: 'cyan' },
      { phase: '02', title: { ar: 'فحص مخرجات المشاريع المنشورة حية وتصفحها', en: 'Auditing Live Published Projects' }, body: { ar: 'زيارة روابط مواقع العملاء واختبار السرعة وسلاسة القراءة بنفسك.', en: 'Visiting client website links, testing speed and reading flow yourself.' }, icon: 'Globe', color: 'emerald' },
      { phase: '03', title: { ar: 'مقارنة عروض وأساليب تواصل فرق العمل المختلفة', en: 'Comparing Vendor Offerings & Communication' }, body: { ar: 'تقييم مدى وضوح ونضج وشفافية الردود والجدول الزمني المقترح.', en: 'Evaluating clarity, maturity, and transparency of replies and schedules.' }, icon: 'Sliders', color: 'amber' },
      { phase: '04', title: { ar: 'اتخاذ قرار التعاون مطمئناً وبمنهجية واضحة', en: 'Making Confident Collaboration Choices' }, body: { ar: 'بدء المشروع بثقة كاملة بناءً على أدلة وشهادات وحقائق ملموسة.', en: 'Starting the project with confidence based on reviews, proof, and facts.' }, icon: 'Award', color: 'cyan' }
    ],
    statsCounter: [
      { number: '9/10', label: { ar: 'من عملائنا الجدد يراجعون الشهادات والروابط', en: 'New clients auditing reviews & links' }, description: { ar: 'أكدوا أن تصفح مواقع عملائنا السابقين كان حاسماً في اختيار نُطق.', en: 'Confirmed that browsing past client sites was key in choosing Notaq.' } },
      { number: '100%', label: { ar: 'نسبة الشفافية والالتزام بالردود والضمانات', en: 'Transparency in replies & guarantees' }, description: { ar: 'لا نتهرب من الأسئلة الصعبة؛ نجيب بوضوح عن النطاق والوقت والتعديلات.', en: 'We do not dodge hard questions; we answer clearly on scope, time, and edits.' } },
      { number: '3-Way', label: { ar: 'طرق نقترحها لمقارنة واختيار شركاء التنفيذ', en: 'Ways we suggest to compare execution partners' }, description: { ar: 'افحص المنهجية، جرب المواقع المنشورة، واسأل عن الدعم بعد التسليم.', en: 'Check methodology, try live sites, and ask about post-delivery support.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'مصفوفة مقارنة وتقييم شركاء التنفيذ الرقمي للعميل', en: 'Web Development Agency Scorecard' }, description: { ar: 'جدول يساعدك على مقارنة وضوح، منهجية، ونضج الشركات المختلفة.', en: 'A sheet helping you compare vendor clarity, method, and maturity.' }, icon: 'FileSpreadsheet', impact: { ar: 'يمنع القرارات العاطفية ويضمن اختيار الشريك الأنضج تشغيلياً.', en: 'Prevents emotional decisions, ensuring you choose the mature partner.' } },
      { name: { ar: 'قائمة مراجعة وتقييم المشاريع المنشورة والمواقع', en: 'Live Site Auditing Checklist' }, description: { ar: 'نقاط فحص لتقييم سرعة، تجاوب، ووضوح المواقع السابقة للشركة.', en: 'Checklist to test speed, responsiveness, and copy clarity of past sites.' }, icon: 'ListTodo', impact: { ar: 'يكشف جودة التنفيذ الحقيقية وراء التصاميم والشاشات الجميلة.', en: 'Reveals actual build quality behind pretty layouts.' } },
      { name: { ar: 'دليل صياغة وتوجيه الأسئلة الفنية لفرق التطوير', en: 'Technical Vendor Interview Guide' }, description: { ar: 'مجموعة أسئلة تكشف مدى نضج المطورين والتزامهم بالمعايير.', en: 'A set of questions revealing developer maturity and standards.' }, icon: 'HelpCircle', impact: { ar: 'يحميك من التعاقد مع الهواة أو المطورين غير الملتزمين.', en: 'Protects you from hiring amateurs or uncommitted developers.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'الأسئلة الشفافة التي تطرحها نُطق ساعدتنا على ترتيب أفكارنا ومقارنة الخيارات المتاحة بوعي. لم يحاولوا إخفاء المشاكل أو المبالغة في الوعود؛ كانوا واضحين وصادقين بشأن ما يمكن إنجازه وتكلفته وجدوله الزمني.', en: 'The transparent questions asked by Notaq helped us organize thoughts and compare options.' },
      author: { ar: 'الأستاذ فيصل الياسين', en: 'Mr. Faisal Al-Yassin' },
      role: { ar: 'مؤسس مبادرة شباب التغيير للتعليم الرقمي', en: 'Founder of Youth for Change Digital Learning' },
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      impact: { ar: 'تسهيل قرار الاختيار بناءً على وضوح تشغيلي وأدلة حقيقية.', en: 'Simplifying selection based on operational clarity and real proof.' }
    },
    checklist: [
      { item: { ar: 'فحص المواقع المنشورة للشركة على الهواتف والأداء', en: 'Testing published client websites on mobile performance' }, details: { ar: 'تأكد من سلاسة التصفح وسرعة ظهور المحتوى وخلوه من التعليق.', en: 'Verify browsing smoothness, content loading speed, and absence of freezes.' } },
      { item: { ar: 'سؤال العميل السابق عن التزام الفريق بالمواعيد والعهود', en: 'Asking a past client about vendor commitment to deadlines' }, details: { ar: 'أقوى دليل هو تجربة عميل حقيقي مر بنفس تفاصيل رحلتك الحالية.', en: 'The strongest proof is a real client experience that matches your current path.' } },
      { item: { ar: 'التأكد من توفير عقد رسمي يضمن كافة الحقوق والملكيات', en: 'Ensuring a formal contract guarantees all rights & ownership' }, details: { ar: 'العقد هو الضمان القانوني لحماية أصول الشركة الرقمية وحقوقها.', en: 'The contract is the legal guarantee protecting the company rights and digital assets.' } }
    ]
  },
  '/contact/direct': {
    metrics: [
      { value: '3', label: { ar: 'قنوات تواصل مباشرة منظمة وهادفة', en: 'structured direct contact channels' } },
      { value: '5+', label: { ar: 'تفاصيل نطلبها لتوفير رد جاد ودقيق', en: 'details requested to provide a serious reply' } },
      { value: '24h', label: { ar: 'إطار زمني متوقع للحصول على رد متكامل', en: 'expected reply window for a complete answer' } },
      { value: '100%', label: { ar: 'حفظ وسرية مطلقة لكافة البيانات المتبادلة', en: 'complete privacy of all shared information' } }
    ],
    decisionMatrix: [
      { label: { ar: 'مراسلة عبر واتساب', en: 'Messaging via WhatsApp' }, value: { ar: 'سؤال سريع أو فكرة مختصرة وجيزة', en: 'Quick question or brief initial idea' }, note: { ar: 'مناسب للاستفسارات السريعة حول إمكانية البدء أو حجز موعد مكالمة.', en: 'Best for quick availability questions or booking a call slot.' } },
      { label: { ar: 'تعبئة النموذج التفصيلي بالموقع', en: 'Filling the Detailed Website Form' }, value: { ar: 'تقديم متطلبات مشروع متكامل ومنظم', en: 'Submitting organized, complete project specs' }, note: { ar: 'أفضل عندما تملك أهدافاً واضحة، صفحات مقررة، وأمثلة عملية تود مشاركتها.', en: 'Best when you have clear goals, page counts, and examples to share.' } },
      { label: { ar: 'إرسال الـ Brief السريع المرتب', en: 'Sending the Organized Quick Brief' }, value: { ar: 'ترتيب وتشكيل الاحتياج الرقمي الأولي', en: 'Structuring the initial digital need' }, note: { ar: 'يساعد على صياغة أهداف الشركة والزائر المستهدف والأولويات بوضوح.', en: 'Helps outline company goals, target visitors, and priorities clearly.' } }
    ],
    roadmap: [
      { phase: '01', title: { ar: 'إرسال الفكرة والمعلومات الأساسية', en: 'Sending the Idea & Basic Info' }, body: { ar: 'توضيح نوع النشاط، الهدف من الموقع، وأي روابط أو أمثلة تعجبك.', en: 'Detailing business type, website goal, and any links/examples you like.' } },
      { phase: '02', title: { ar: 'فرز وتحديد نطاق العمل الأولي', en: 'Sorting & Defining Initial Scope' }, body: { ar: 'نقترح حجم الموقع المناسب لاحتياج شركتك ونحدد الأولويات والجدول الزمني التقريبي.', en: 'We suggest the right site size for your company need and outline priorities and an approximate timeline.' } },
      { phase: '03', title: { ar: 'ترتيب جلسة نقاش قصيرة وتأكيد الخطوات', en: 'Scheduling a Short Alignment Call' }, body: { ar: 'مكالمة لتوضيح الفكرة وتأكيد متطلبات التشغيل وصياغة العرض القانوني.', en: 'A call to clarify ideas, confirm operational requirements, and draft proposal.' } }
    ],
    comparison: [
      { before: { ar: 'رسالة مبهمة وسريعة مثل: "أريد موقعاً إلكترونياً" دون تقديم أي تفاصيل أو سياق عمل.', en: 'Vague message like "I need a website" without details or context.' }, after: { ar: 'رسالة منظمة توضح نوع النشاط، الهدف، الصفحات المتوقعة، وأمثلة قريبة تود محاكاتها.', en: 'Structured message showing activity, goal, expected pages, and nearby examples.' } },
      { before: { ar: 'الحوار يبدأ بتخمينات كثيرة واجتماعات طويلة بلا جدوى لتحديد المتطلبات.', en: 'Conversation starts with guesses and long useless meetings to define specs.' }, after: { ar: 'الحوار يبدأ بنطاق أولي محدد، أسئلة أقل، وتركيز مباشر على الحلول والاستثمار.', en: 'Conversation starts with defined initial scope, fewer questions, and focus on value.' } }
    ],
    proofPoints: [
      { title: { ar: 'التواصل المباشر لدينا منظم وله أهداف واضحة', en: 'Structured and Goal-Driven Direct Contact' }, body: { ar: 'نحن لا نترك المحادثات عشوائية؛ نحول رسالتك السريعة لجدول مهام ومقترح نطاق عمل واضح.', en: 'We do not leave chats random; we turn your quick message into tasks and a clear scope.' } },
      { title: { ar: 'الردود الفنية تبدأ من جودة سياق المشروع المعطى', en: 'Technical Replies Driven by Project Context' }, body: { ar: 'كلما أرسلت لنا تفاصيل سياق عملك بدقة، كان ردنا أسرع، أدق، وأكثر فائدة لقرارك.', en: 'The more project context details you share, the faster and more useful our reply.' } }
    ],
    faq: [
      { question: { ar: 'متى يجب أن أتوقع الرد بعد إرسال رسالتي؟', en: 'When should I expect a reply after messaging?' }, answer: { ar: 'نرد عادة في أقل من 24 ساعة عمل بمقترح أولي منظم أو أسئلة توضيحية مركزة.', en: 'We usually reply in under 24 business hours with an initial proposal or focused questions.' } },
      { question: { ar: 'هل هناك رسوم على جلسة الاستشارة والنقاش الأولى؟', en: 'Is there a fee for the initial consultation call?' }, answer: { ar: 'لا، المكالمة الأولى والتشخيص الأولي لنطاق العمل وتقديم المقترحات مجانية بالكامل.', en: 'No, the first call and initial scope diagnosis and proposals are completely free.' } }
    ],
    timeline: [
      { phase: '01', title: { ar: 'اختيار قناة التواصل وإرسال بياناتك', en: 'Choosing Contact Channel & Sending Data' }, body: { ar: 'اختيار واتساب للأسئلة السريعة أو النموذج للتفاصيل المنظمة.', en: 'Selecting WhatsApp for fast queries or the form for structured details.' }, icon: 'Send', color: 'cyan' },
      { phase: '02', title: { ar: 'استلام وفحص تفاصيل المشروع من فريق نُطق', en: 'Review & Audit of Project Details by Notaq' }, body: { ar: 'نقوم بتحليل متطلباتك وتحديد حجم ونوع الموقع المقترح.', en: 'We analyze your requirements and define the suggested site type and size.' }, icon: 'Search', color: 'emerald' },
      { phase: '03', title: { ar: 'تلقي مقترح نطاق العمل الأولي', en: 'Receiving Initial Scope Proposal' }, body: { ar: 'نرسل لك تفصيلاً للخطوات والمخرجات المقترحة لاتخاذ قرار أوضح.', en: 'We send a detailed outline of steps and suggested deliverables for a clearer decision.' }, icon: 'FileText', color: 'amber' },
      { phase: '04', title: { ar: 'حجز وتنسيق مكالمة المحاذاة القصيرة', en: 'Booking & Coordinating Alignment Call' }, body: { ar: 'جلسة سريعة لتأكيد التفاصيل والبدء الرسمي بالعقد.', en: 'A fast session to confirm details and start formally with the contract.' }, icon: 'PhoneCall', color: 'purple' }
    ],
    statsCounter: [
      { number: '24h', label: { ar: 'أقصى وقت متوقع للحصول على رد فني متكامل', en: 'Max expected technical response time' }, description: { ar: 'نحن نلتزم بالرد السريع والمنظم على كافة الطلبات الجادة.', en: 'We commit to fast, structured replies for all serious requests.' } },
      { number: '3-Ways', label: { ar: 'خيارات تواصل مرنة تناسب ظروفك', en: 'Flexible contact options for your convenience' }, description: { ar: 'اختر واتساب، النموذج التفصيلي، أو الـ Brief السريع للبداية.', en: 'Choose WhatsApp, the detailed form, or the quick brief to start.' } },
      { number: '0', label: { ar: 'رسائل أو ردود عشوائية أو تسويق مزعج', en: 'Zero spam or aggressive sales messaging' }, description: { ar: 'تواصلنا مهني ومركز حول حل مشاكل الحضور الرقمي لعلامتك.', en: 'Our contact is professional and focused on solving your digital presence issues.' } }
    ],
    toolsDeliverables: [
      { name: { ar: 'دليل اختيار قناة التواصل الأنسب للمشروع', en: 'Contact Channel Selection Helper' }, description: { ar: 'دليل يوضح متى تستخدم كل قناة لسرعة ونضج الردود.', en: 'A guide showing when to use each channel for fast and mature replies.' }, icon: 'Compass', impact: { ar: 'يوفر وقتك ويضمن وصول رسالتك للشخص الفني المناسب.', en: 'Saves your time, ensuring your message reaches the right builder.' } },
      { name: { ar: 'نموذج إعداد وجمع متطلبات المشروع الأولي', en: 'Initial Project Requirements Template' }, description: { ar: 'مستند يساعد على كتابة تفاصيل الاحتياج وتوزيع الصفحات.', en: 'A document helping draft the need details and page structure.' }, icon: 'ListTodo', impact: { ar: 'يجعل التواصل الأول ناضجاً ومقنعاً ويسرع تحديد النطاق والمخرجات.', en: 'Makes the first message mature and speeds up scope and deliverable definition.' } },
      { name: { ar: 'لوحة حجز المواعيد الفورية والمكالمات تلقائياً', en: 'Automated Calendar Scheduling Portal' }, description: { ar: 'أداة لحجز مكالمتك مباشرة بالوقت المناسب لجدولك دون تكرار البريد.', en: 'A tool to book your call directly at your convenient time.' }, icon: 'Calendar', impact: { ar: 'يسهل ترتيب مكالمات المحاذاة ويوفر عناء البحث عن موعد.', en: 'Eases alignment call booking, saving scheduling efforts.' } }
    ],
    testimonialSpotlight: {
      quote: { ar: 'تواصلنا مع نُطق عبر واتساب لسؤال سريع، وفي أقل من ساعة وصلنا رد فني متكامل ومفصل فاجأنا باحترافيته. لم يرسلوا مجرد أسعار معلبة؛ بل سألونا أسئلة حكيمة كشفت لنا جوانب لم نكن ندركها في مشروعنا، وهو ما دفعنا للتعاقد معهم فوراً.', en: 'We contacted Notaq via WhatsApp for a quick question, and in under an hour we received a detailed reply.' },
      author: { ar: 'الأستاذ عبد الله الثنيان', en: 'Mr. Abdullah Al-Thunayan' },
      role: { ar: 'مؤسس منصة ثروة للتعليم والتمكين المالي', en: 'Founder of Tharwah for Financial Education' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      impact: { ar: 'ردود فنية سريعة واحترافية تفوق التوقعات وتبني الثقة فوراً.', en: 'Fast, professional technical replies building trust immediately.' }
    },
    checklist: [
      { item: { ar: 'تجهيز اسم النشاط والهدف الأساسي من الموقع الجديد', en: 'Preparing business name and primary goal of the new site' }, details: { ar: 'يساعدنا هذا على فهم قطاع عملك وتوجيه الفكرة التشغيلية بشكل صحيح.', en: 'This helps us understand the industry and guide the operational idea correctly.' } },
      { item: { ar: 'تحديد عدد وصفحات وأقسام الموقع المتوقعة مبدئياً', en: 'Estimating page count and sections expected initially' }, details: { ar: 'هل تحتاج شاشة واحدة سريعة، موقع شركة متكامل، متجر، أم نظام مخصص؟', en: 'Do you need a single landing page, full company site, store, or custom system?' } },
      { item: { ar: 'مشاركة أي روابط لمواقع أو تصاميم تعجبك وتقترب مما تريد', en: 'Sharing any website links or designs resembling what you like' }, details: { ar: 'توفير أمثلة يسرع فهمنا لذوقك وتوقعاتك البصرية والتفاعلية للمشروع.', en: 'Providing examples speeds up our grasp of your taste and visual expectations.' } }
    ]
  }
};

const makeExperienceSpecificEnhancement = (page: DetailPageContent): DetailWorldEnhancement => {
  const isService = page.parentPath === '/services';
  const isContact = page.parentPath === '/contact';
  const isProof = page.parentPath === '/testimonials' || page.layoutVariant === 'proof';
  const isAbout = page.parentPath === '/about';
  const routeLabel = `${page.parentPath}/${page.slug}`;
  const slugWords = page.slug.split('-').length;
  const contentDepth = page.sections.length + page.deliverables.length + page.useCases.length;

  const focusLabel = isService
    ? richCopy('تفاصيل تنفيذ مرتبطة بالخدمة', 'service-linked delivery details')
    : isContact
      ? richCopy('محاور تجهيز قبل التواصل', 'pre-contact preparation points')
      : isProof
        ? richCopy('دلائل ثقة قابلة للفحص', 'auditable trust proof')
        : isAbout
          ? richCopy('معايير تشغيل داخل نُطق', 'Notaq operating standards')
          : richCopy('طبقات قرار داخل الصفحة', 'decision layers inside the page');

  return {
    metrics: [
      { value: `${contentDepth}+`, label: focusLabel },
      { value: `${Math.max(3, slugWords + 2)}`, label: richCopy('زوايا عرض مختلفة داخل التجربة', 'different presentation angles') },
      { value: isService ? 'B2B' : isContact ? '24h' : isProof ? 'Proof' : 'UX', label: richCopy('إشارة تركيز خاصة بهذه الصفحة', 'page-specific focus signal') },
    ],
    faq: [
      {
        question: richCopy(`ما الذي يجعل صفحة ${page.title.ar} مختلفة بصرياً؟`, `What makes ${page.title.en} visually different?`),
        answer: richCopy(
          `هذه الصفحة لا تعتمد على نفس ترتيب الكروت؛ يتم عرض ${page.eyebrow.ar} بإيقاع مختلف وصورة/فيديو مرتبط بالهدف ثم أقسام قرار مخصصة.`,
          `This page does not rely on the same card order; ${page.eyebrow.en} is presented through a distinct rhythm, goal-related media, and custom decision sections.`,
        ),
      },
      {
        question: richCopy('هل التفاصيل هنا مجرد شرح طويل؟', 'Are these details just long explanation?'),
        answer: richCopy(
          'لا. كل كتلة مرتبطة بسؤال عملي: ماذا أفهم؟ ماذا أستلم؟ ماذا أخاف؟ وما الخطوة التالية المناسبة؟',
          'No. Every block connects to a practical question: what do I understand, what do I receive, what might worry me, and what next step fits?',
        ),
      },
      {
        question: richCopy('هل الصفحة مناسبة للموبايل رغم كثرة التفاصيل؟', 'Is the page suitable for mobile despite the extra detail?'),
        answer: richCopy(
          'نعم، لأن التفاصيل تقسم إلى وحدات قصيرة ومسارات قراءة واضحة بدلاً من كتلة نصية طويلة أو كروت متشابهة.',
          'Yes. Details are divided into short units and clear reading paths instead of a long text wall or repeated cards.',
        ),
      },
    ],
    proofPoints: [
      {
        title: richCopy('هوية عرض مختلفة', 'Distinct presentation identity'),
        body: richCopy(
          `تم ربط ${routeLabel} بتجربة عرض خاصة حتى لا تبدو الصفحة نسخة من صفحة أخرى داخل نفس القائمة.`,
          `${routeLabel} is tied to a specific presentation experience so it does not feel copied from another dropdown page.`,
        ),
      },
      {
        title: richCopy('ميديا تخدم القرار', 'Decision-serving media'),
        body: richCopy(
          'الصورة أو الفيديو لا يستخدم كخلفية فقط؛ يظهر كدليل بصري أو لوحة قصة أو مساحة تلخيص حسب هدف الصفحة.',
          'The image or video is not used as decoration only; it appears as visual proof, story panel, or summary space depending on page intent.',
        ),
      },
      {
        title: richCopy('تفاصيل قابلة للتصفح', 'Browsable detail'),
        body: richCopy(
          'تم توزيع العمق بين مقاييس، مصفوفات، سيناريوهات، وأسئلة حتى لا يشعر الزائر بتكرار نفس القالب.',
          'Depth is distributed across metrics, matrices, scenarios, and questions so visitors do not feel the same template repeating.',
        ),
      },
    ],
    decisionMatrix: [
      {
        label: richCopy('القارئ السريع', 'Fast scanner'),
        value: page.metrics?.[0]?.label ?? page.eyebrow,
        note: richCopy('يحتاج عنواناً واضحاً ومؤشراً سريعاً يثبت لماذا هذه الصفحة مهمة له.', 'Needs a clear heading and fast signal proving why this page matters.'),
      },
      {
        label: richCopy('صاحب القرار', 'Decision maker'),
        value: page.promise,
        note: richCopy('يريد معرفة النتيجة التي سيحصل عليها قبل الدخول في التفاصيل الطويلة.', 'Wants to know the outcome before entering deeper detail.'),
      },
      {
        label: richCopy('فريق التنفيذ', 'Execution team'),
        value: page.deliverables[0] ?? page.title,
        note: richCopy('يبحث عن مخرجات يمكن تحويلها إلى عمل واضح أو مراجعة داخلية.', 'Looks for outputs that can become clear work or internal review.'),
      },
    ],
  };
};

const getRouteTone = (page: DetailPageContent, index: number) => {
  if (page.parentPath === '/home') {
    const tones = [
      richCopy('قراءة أولى منظمة', 'organized first read'),
      richCopy('ثقة مبكرة قبل التمرير', 'early trust before scrolling'),
      richCopy('تحويل هادئ للتواصل', 'calm conversion to contact'),
      richCopy('موبايل سريع وواضح', 'fast clear mobile journey'),
    ];
    return tones[index % tones.length];
  }

  if (page.parentPath === '/about') {
    const tones = [
      richCopy('منهجية تشغيل واضحة', 'clear operating method'),
      richCopy('تعاون بلا ضبابية', 'collaboration without ambiguity'),
      richCopy('معايير تسليم قابلة للفحص', 'auditable delivery standards'),
      richCopy('سبب اختيار نُطق', 'why choose Notaq'),
    ];
    return tones[index % tones.length];
  }

  if (page.parentPath === '/services') {
    const tones = [
      richCopy('قرار خدمة قابل للمقارنة', 'comparable service decision'),
      richCopy('مخرجات تنفيذ محددة', 'defined delivery outputs'),
      richCopy('تشخيص قبل البناء', 'diagnosis before build'),
      richCopy('تشغيل بعد الإطلاق', 'post-launch operation'),
      richCopy('ربط وتكاملات', 'connections and integrations'),
      richCopy('نمو متدرج', 'staged growth'),
    ];
    return tones[index % tones.length];
  }

  if (page.parentPath === '/testimonials') {
    const tones = [
      richCopy('دليل نتيجة لا رأي عام', 'outcome proof, not generic praise'),
      richCopy('قبل وبعد قابل للفحص', 'auditable before and after'),
      richCopy('اعتراضات تم الرد عليها', 'answered objections'),
      richCopy('مكتبة ثقة متعددة الأدلة', 'multi-proof trust library'),
    ];
    return tones[index % tones.length];
  }

  const tones = [
    richCopy('بداية تواصل مرتبة', 'organized contact start'),
    richCopy('مكالمة أولى مختصرة', 'short useful first call'),
    richCopy('رد واضح بعد الرسالة', 'clear reply after the message'),
    richCopy('نطاق مبدئي مفهوم', 'understandable initial scope'),
  ];
  return tones[index % tones.length];
};

const makeRouteFocusedEnhancement = (page: DetailPageContent, index: number): DetailWorldEnhancement => {
  const route = `${page.parentPath}/${page.slug}`;
  const routeTone = getRouteTone(page, index);
  const primarySection = page.sections[index % page.sections.length] ?? page.sections[0];
  const secondarySection = page.sections[(index + 1) % page.sections.length] ?? page.sections[1] ?? primarySection;
  const firstDeliverable = page.deliverables[index % page.deliverables.length] ?? page.title;
  const secondDeliverable = page.deliverables[(index + 1) % page.deliverables.length] ?? page.promise;
  const firstUseCase = page.useCases[index % page.useCases.length] ?? page.audience;
  const secondUseCase = page.useCases[(index + 1) % page.useCases.length] ?? page.promise;

  return {
    metrics: [
      { value: `${index + 3}`, label: richCopy(`زوايا عرض خاصة بمسار ${page.eyebrow.ar}`, `${index + 3} angles for ${page.eyebrow.en}`) },
      { value: `${Math.max(4, page.deliverables.length + 2)}`, label: richCopy(`مخرجات مرتبطة بـ ${firstDeliverable.ar}`, `outputs connected to ${firstDeliverable.en}`) },
      { value: route.includes('/services/') ? 'Scope' : route.includes('/contact/') ? 'Reply' : route.includes('/testimonials/') ? 'Proof' : 'Flow', label: routeTone },
    ],
    insights: [
      {
        title: richCopy(`زاوية ${page.eyebrow.ar} الأساسية`, `Core angle for ${page.eyebrow.en}`),
        body: richCopy(
          `هذه الصفحة تبدأ من ${primarySection.title.ar} ثم تربطها مباشرة بسؤال العميل حول ${routeTone.ar}، لذلك لا تظهر كنص عام متكرر.`,
          `This page starts from ${primarySection.title.en} and connects it to the client's question around ${routeTone.en}, so it does not feel generic.`,
        ),
      },
      {
        title: richCopy(`تفصيل يخص ${firstDeliverable.ar}`, `Detail specific to ${firstDeliverable.en}`),
        body: richCopy(
          `بدل تكرار وصف المخرجات، يتم شرح ${firstDeliverable.ar} كجزء من قرار عملي داخل ${page.title.ar}.`,
          `Instead of repeating deliverable copy, ${firstDeliverable.en} is explained as a practical decision inside ${page.title.en}.`,
        ),
      },
      {
        title: richCopy(`حالة استخدام مختلفة`, `Different use case`),
        body: richCopy(
          `نستخدم حالة ${firstUseCase.ar} لتغيير زاوية القراءة والسيناريوهات، لا مجرد تغيير عنوان الصفحة.`,
          `We use the ${firstUseCase.en} case to change the reading angle and scenarios, not only the page title.`,
        ),
      },
      {
        title: richCopy(`دور الصورة والفيديو`, `Role of image and video`),
        body: richCopy(
          `الميديا هنا تخدم ${routeTone.ar}: لقطة العمل تشرح السياق، والفيديو يكسر الرتابة في منتصف القراءة.`,
          `Media supports ${routeTone.en}: the work shot explains context and the video breaks monotony mid-read.`,
        ),
      },
    ],
    comparison: [
      {
        before: richCopy(
          `صفحة ${page.eyebrow.ar} بنمط كروت مكرر تجعل الزائر يشعر أنه يقرأ نفس الصفحة باسم مختلف.`,
          `A repeated-card ${page.eyebrow.en} page makes visitors feel they are reading the same page under another name.`,
        ),
        after: richCopy(
          `صفحة ${page.title.ar} تعرض ${routeTone.ar} من خلال ترتيب وميديا وأسئلة مختلفة داخل نفس هوية الموقع.`,
          `${page.title.en} presents ${routeTone.en} through different order, media, and questions within the same brand identity.`,
        ),
      },
      {
        before: richCopy(
          `الاعتماد على FAQ ومراحل عامة لا يوضح لماذا ${firstUseCase.ar} يحتاج هذا المسار تحديدًا.`,
          `Generic FAQ and stages do not explain why ${firstUseCase.en} needs this exact path.`,
        ),
        after: richCopy(
          `الأسئلة والسيناريوهات مرتبطة بـ ${firstUseCase.ar} و${secondUseCase.ar} حتى يصبح المحتوى خاصًا بالقرار.`,
          `Questions and scenarios connect to ${firstUseCase.en} and ${secondUseCase.en}, making the content decision-specific.`,
        ),
      },
    ],
    roadmap: [
      {
        phase: '01',
        title: richCopy(`تشخيص زاوية ${page.eyebrow.ar}`, `Diagnose the ${page.eyebrow.en} angle`),
        body: richCopy(
          `نحدد ما الذي يجب أن يفهمه الزائر أولًا قبل الدخول في تفاصيل ${primarySection.title.ar}.`,
          `We define what the visitor must understand first before entering ${primarySection.title.en} details.`,
        ),
      },
      {
        phase: '02',
        title: richCopy(`بناء إيقاع ${routeTone.ar}`, `Build the ${routeTone.en} rhythm`),
        body: richCopy(
          `نوزع النص والميديا والمقاييس بحيث لا تتكرر تجربة القراءة داخل نفس القائمة.`,
          `We distribute copy, media, and metrics so the reading experience is not repeated inside the same dropdown.`,
        ),
      },
      {
        phase: '03',
        title: richCopy(`تثبيت مخرجات ${firstDeliverable.ar}`, `Anchor ${firstDeliverable.en} outputs`),
        body: richCopy(
          `نربط المخرجات بما سيراه العميل فعليًا، ثم نوضح أين تظهر القيمة في الصفحة.`,
          `We connect outputs to what the client will actually see, then clarify where the value appears on the page.`,
        ),
      },
      {
        phase: '04',
        title: richCopy(`اختبار عدم التشابه`, `Check non-repetition`),
        body: richCopy(
          `نراجع الصفحة بجانب صفحات القسم للتأكد أن البطل، الترتيب، والسيناريوهات لا تتطابق.`,
          `We review the page next to its section siblings to ensure hero, order, and scenarios do not match.`,
        ),
      },
    ],
    decisionMatrix: [
      {
        label: richCopy('القارئ السريع', 'Fast scanner'),
        value: routeTone,
        note: richCopy(
          `يرى قيمة ${page.eyebrow.ar} من العنوان والمقاييس بدون أن ينتظر فتح أقسام متشابهة.`,
          `Sees ${page.eyebrow.en} value from title and metrics without waiting for similar sections.`,
        ),
      },
      {
        label: richCopy('صاحب القرار', 'Decision maker'),
        value: page.promise,
        note: richCopy(
          `يربط الوعد بـ ${firstDeliverable.ar} و${secondDeliverable.ar} بدل قراءة وعد عام.`,
          `Connects the promise to ${firstDeliverable.en} and ${secondDeliverable.en} instead of a generic promise.`,
        ),
      },
      {
        label: richCopy('فريق التنفيذ', 'Execution team'),
        value: primarySection.title,
        note: richCopy(
          `يحصل على خطوات قابلة للمراجعة داخل ${secondarySection.title.ar} حتى تتحول الصفحة إلى brief واضح.`,
          `Gets reviewable steps inside ${secondarySection.title.en}, turning the page into a clear brief.`,
        ),
      },
    ],
    scenarios: [
      {
        title: richCopy(`سيناريو ${firstUseCase.ar}`, `${firstUseCase.en} scenario`),
        body: richCopy(
          `في حالة ${firstUseCase.ar}، حدد أولوياتك وراجع ${firstDeliverable.ar} ضمن نطاق العمل.`,
          `For ${firstUseCase.en}, define your priorities and review ${firstDeliverable.en} within the scope.`,
        ),
      },
      {
        title: richCopy(`سيناريو ${secondUseCase.ar}`, `${secondUseCase.en} scenario`),
        body: richCopy(
          `عند التفكير في ${secondUseCase.ar}، ناقش احتياجك إلى ${secondDeliverable.ar} قبل بدء التنفيذ.`,
          `For ${secondUseCase.en}, discuss your need for ${secondDeliverable.en} before work starts.`,
        ),
      },
      {
        title: richCopy('سيناريو مراجعة داخلية', 'Internal review scenario'),
        body: richCopy(
          `راجع نطاق العمل وأولوياته مع الفريق قبل اعتماد ${firstDeliverable.ar}.`,
          `Review the scope and priorities with your team before approving ${firstDeliverable.en}.`,
        ),
      },
    ],
    proofPoints: [
      {
        title: richCopy('المجال المناسب', 'Who this is for'),
        body: richCopy(
          page.audience.ar,
          page.audience.en,
        ),
      },
      {
        title: richCopy('ما الذي يشمله العمل؟', 'What does the work include?'),
        body: richCopy(
          `${firstDeliverable.ar}، إلى جانب ${secondDeliverable.ar}، وفق نطاق المشروع المتفق عليه.`,
          `${firstDeliverable.en}, alongside ${secondDeliverable.en}, according to the agreed project scope.`,
        ),
      },
      {
        title: richCopy('أسئلة مرتبطة بالقرار', 'Decision-linked questions'),
        body: richCopy(
          `حدد ما تحتاج معرفته عن ${page.title.ar} قبل الاتفاق على نطاق العمل.`,
          `Identify what you need to know about ${page.title.en} before agreeing on the scope.`,
        ),
      },
    ],
    faq: [
      {
        question: richCopy(`ما الهدف من ${page.title.ar}؟`, `What is the goal of ${page.title.en}?`),
        answer: richCopy(
          page.promise.ar,
          page.promise.en,
        ),
      },
      {
        question: richCopy(`ما أهم تفصيلة في ${page.eyebrow.ar}؟`, `What is the key detail in ${page.eyebrow.en}?`),
        answer: richCopy(
          `أهم تفصيلة هي ربط ${firstDeliverable.ar} بسيناريو ${firstUseCase.ar} حتى يفهم العميل القيمة العملية لا الاسم فقط.`,
          `The key detail is connecting ${firstDeliverable.en} to the ${firstUseCase.en} scenario so the client understands practical value, not just the name.`,
        ),
      },
      {
        question: richCopy('ما الذي ينبغي تجهيزه للبدء؟', 'What should be prepared to get started?'),
        answer: richCopy(
          `ابدأ بتحديد احتياجك والجمهور المستهدف، ثم شاركنا ما تعرفه عن ${firstUseCase.ar} وأولويات المشروع.`,
          `Start with your goals and target audience, then share what you know about ${firstUseCase.en} and your priorities.`,
        ),
      },
    ],
    checklist: [
      {
        item: richCopy('تحديد الهدف والجمهور', 'Define the goal and audience'),
        details: richCopy(
          page.audience.ar,
          page.audience.en,
        ),
      },
      {
        item: richCopy('تحديد المخرجات المطلوبة', 'Define the expected outputs'),
        details: richCopy(
          `${firstDeliverable.ar}، و${secondDeliverable.ar} حسب احتياج المشروع.`,
          `${firstDeliverable.en} and ${secondDeliverable.en}, according to the project needs.`,
        ),
      },
      {
        item: richCopy('مراجعة الاحتياجات مع الفريق', 'Review needs with the team'),
        details: richCopy(
          `شارك أولوياتك والأسئلة المتعلقة بـ ${page.title.ar} قبل بدء التنفيذ.`,
          `Share your priorities and questions about ${page.title.en} before work begins.`,
        ),
      },
    ],
  };
};

const allExpandedDetailPages = [
  ...homeDetailPages,
  ...aboutDetailPages,
  ...serviceDetailPages,
  ...contactDetailPages,
  ...testimonialStoryPages,
];

allExpandedDetailPages.forEach((page, index) => {
  const route = `${page.parentPath}/${page.slug}`;
  if (guidePrompts[page.slug] && topicNotes[page.slug]) {
    detailWorldEnhancements[route] = {
      insights: [], comparison: [], roadmap: [], decisionMatrix: [], scenarios: [], proofPoints: [],
    };
    return;
  }
  if (detailWorldEnhancements[route]) {
    const authored = detailWorldEnhancements[route];
    authored.metrics = [
      { value: String(page.sections.length), label: richCopy('محاور', 'topics') },
      { value: String(page.deliverables.length), label: richCopy('مخرجات', 'outputs') },
      { value: String(page.useCases.length), label: richCopy('حالات استخدام', 'use cases') },
    ];
    return;
  }
  detailWorldEnhancements[route] = {
    ...makeExperienceSpecificEnhancement(page),
    ...makeRouteFocusedEnhancement(page, index),
  };
});
