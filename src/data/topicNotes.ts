type Copy = { ar: string; en: string };
type TopicNote = { example: Copy; check: Copy; artifact: Copy };

const copy = (ar: string, en: string): Copy => ({ ar, en });
const note = (example: Copy, check: Copy, artifact: Copy): TopicNote => ({ example, check, artifact });

export const topicNotes: Record<string, TopicNote> = {
  'homepage-blueprint': note(
    copy('زائر موقع مصنع لا يعرف إن كان يقبل طلبات الأفراد.', 'A factory visitor cannot tell if retail orders are welcome.'),
    copy('اذكر نوع المشترين والحد الأدنى للطلب بجوار أول منتج.', 'Show buyer types and minimum quantities beside the first product.'),
    copy('مخطط أول شاشة', 'First-screen sketch'),
  ),
  'trust-layers': note(
    copy('عميل يتردد في دفع عربون لقاعة لم يزرها.', 'A couple hesitate to pay a deposit for an unseen venue.'),
    copy('اعرض جولة مصورة وشروط رد العربون قبل زر الحجز.', 'Place a photo tour and deposit terms before booking.'),
    copy('بطاقة ضمانات الحجز', 'Booking assurance card'),
  ),
  'conversion-path': note(
    copy('يختار الزائر باقة ثم يضطر لشرح اختياره في رسالة جديدة.', 'Visitors choose a plan then have to describe it again in chat.'),
    copy('مرّر اسم الباقة إلى رسالة قابلة للتعديل واختبر وصولها.', 'Prefill an editable message with the plan name and test delivery.'),
    copy('رسالة طلب الباقة', 'Plan enquiry template'),
  ),
  'mobile-first-journey': note(
    copy('لوحة المفاتيح تحجب زر تأكيد العنوان على الهاتف.', 'The phone keyboard covers the address confirmation button.'),
    copy('جرّب آخر حقل على هاتف صغير وتأكد من إمكانية التمرير حتى الزر.', 'Focus the last field on a small phone and scroll to the button.'),
    copy('اختبار إتمام الطلب بالهاتف', 'Mobile checkout test'),
  ),
  'quality-system': note(
    copy('يعود خطأ في النموذج بعد إصلاحه مع تحديث سابق.', 'A fixed form issue returns after an update.'),
    copy('سجّل خطوات تكرار الخطأ والنتيجة المتوقعة وأعد الاختبار قبل كل إصدار.', 'Record the steps and expected result, then retest before each release.'),
    copy('سجل اختبارات الإصدار', 'Release test log'),
  ),
  'collaboration-style': note(
    copy('تصل ملاحظات متعارضة من التسويق والمبيعات على نفس الشاشة.', 'Sales and marketing send conflicting feedback on one screen.'),
    copy('اجمع التعليقات على نسخة واحدة وحدد صاحب القرار لكل نقطة خلاف.', 'Collect comments on one version and assign each disputed item a decision maker.'),
    copy('سجل قرارات الفريق', 'Team decision log'),
  ),
  'tools-and-standards': note(
    copy('يبدأ المطور العمل على تصميم قديم من محادثة سابقة.', 'A developer builds from an outdated chat attachment.'),
    copy('ثبّت رابط الملف المعتمد مع تاريخ المراجعة وحالة كل شاشة.', 'Pin the approved file link with a review date and status for each screen.'),
    copy('دليل ملفات المشروع', 'Project file index'),
  ),
  'why-notaq': note(
    copy('عرضان لتطوير متجر يبدوان متطابقين رغم اختلاف السعر.', 'Two store proposals look identical despite the price gap.'),
    copy('اطلب من كل فريق شرح تسليم المتجر وتدريب من سيضيف المنتجات.', 'Ask each team how they hand over the store and train product editors.'),
    copy('مقارنة عروض التنفيذ', 'Proposal comparison'),
  ),
  'brand-clarity': note(
    copy('يظن زائر موقع مكتب هندسي أن الشركة تنفذ أعمال المقاولات.', 'Visitors mistake an engineering consultancy for a contractor.'),
    copy('سمِّ التخصص بدقة واعرض مثالًا لما يتسلمه العميل من المكتب.', 'Name the specialty and show a sample client deliverable.'),
    copy('جملة تعريف بالنشاط', 'Business positioning statement'),
  ),
  'execution-quality': note(
    copy('اسم منتج عربي طويل يدفع السعر خارج البطاقة.', 'A long Arabic product name pushes the price off the card.'),
    copy('اختبر أطول اسم فعلي مع سعر مخفّض وصورة غير متاحة.', 'Test the longest real name with a sale price and a missing image.'),
    copy('عينة اختبار البطاقة', 'Card test fixture'),
  ),
  'client-journey': note(
    copy('بعد اعتماد التصميم ينتظر العميل دون معرفة المطلوب منه.', 'After design approval the client waits, unsure what to provide.'),
    copy('اختم كل مرحلة بقائمة المواد المطلوبة ومن يرسلها وموعد استلامها.', 'Close each phase with a list of inputs, owners and due dates.'),
    copy('جدول تسليم المواد', 'Content handover schedule'),
  ),
  'content-thinking': note(
    copy('يسأل المشترون يوميًا عن مقاسات منتج موضحة في ملف منفصل.', 'Buyers keep asking for dimensions buried in a separate file.'),
    copy('انقل القياسات بجوار خيارات الشراء وأضف رسمًا يوضح طريقة القياس.', 'Put dimensions beside purchase options with a measuring diagram.'),
    copy('دليل مقاسات مصور', 'Illustrated sizing guide'),
  ),
  'technical-standards': note(
    copy('يتعذر اختيار موعد دون استخدام الفأرة.', 'Visitors cannot select a date without a mouse.'),
    copy('أكمل الحجز بلوحة المفاتيح وحدها وراقب مؤشر التركيز عند كل انتقال.', 'Book using only the keyboard and track visible focus at each step.'),
    copy('قائمة فحص الوصول', 'Accessibility checklist'),
  ),
  'service-audit': note(
    copy('صفحة الصيانة تستقبل زيارات كثيرة وطلبات قليلة.', 'The repair page gets traffic but few requests.'),
    copy('قارن عدد من فتحوا النموذج بمن أكملوه وافحص الحقول التي تعطلهم.', 'Compare form starts with completions and inspect fields where people stop.'),
    copy('تقرير نقاط التعثر', 'Drop-off report'),
  ),
  'service-bundles': note(
    copy('مطعم يريد استقبال الحجوزات الآن وإضافة التوصيل لاحقًا.', 'A restaurant needs reservations now and delivery later.'),
    copy('افصل تكلفة الحجز عن تكلفة إدارة الطلبات والدفع والتوصيل.', 'Price reservations separately from orders, payments and delivery.'),
    copy('تقسيم الباقة على مرحلتين', 'Two-phase package breakdown'),
  ),
  'launch-readiness': note(
    copy('تظهر رسالة نجاح بينما تذهب الطلبات إلى بريد تجريبي.', 'A success message appears while leads go to a test inbox.'),
    copy('أرسل طلبًا تجريبيًا من النطاق النهائي وتحقق من استلام فريق المبيعات له.', 'Submit a test lead on the final domain and confirm sales receives it.'),
    copy('محضر اختبار الإطلاق', 'Launch test record'),
  ),
  'support-maintenance': note(
    copy('بلاغ توقف الدفع يضيع بين طلبات تعديل الصور.', 'A checkout outage gets buried among image edits.'),
    copy('صنّف البلاغات حسب أثرها وحدد قناة تصعيد للأعطال التي توقف البيع.', 'Rank issues by impact and define an escalation channel for blocked sales.'),
    copy('جدول أولويات الدعم', 'Support priority matrix'),
  ),
  'integration-map': note(
    copy('ينشئ نظام المبيعات عميلًا جديدًا مع كل طلب متكرر.', 'The CRM creates a new customer for every repeat order.'),
    copy('حدّد معرّفًا ثابتًا للعميل واختبر مزامنة طلبين من الحساب نفسه.', 'Choose a stable customer ID and sync two orders from one account.'),
    copy('خريطة حقول الربط', 'Integration field map'),
  ),
  'growth-roadmap': note(
    copy('يفكر متجر في زيادة الإعلانات رغم تراجع إتمام الدفع.', 'A store considers more ads while checkout completion falls.'),
    copy('قس أثر تحسين الدفع أولًا ثم قرر إن كان توسيع الحملة مجديًا.', 'Measure the checkout fix first, then decide whether to scale ads.'),
    copy('خطة تجارب النمو', 'Growth experiment plan'),
  ),
  seo: note(
    copy('تتنافس صفحتان على عبارة البحث نفسها لخدمة واحدة.', 'Two pages compete for the same service query.'),
    copy('راجع استعلامات كل صفحة وميّز بين شرح الخدمة ودليل اختيارها في العناوين والروابط.', 'Review queries for each page and distinguish the service from the buying guide in titles and links.'),
    copy('خريطة نوايا البحث', 'Search intent map'),
  ),
  'ui-ux': note(
    copy('يعود المستخدم خطوة لتصحيح رقم الهاتف فيفقد بياناته.', 'Going back to edit a phone number clears the form.'),
    copy('أضف تعديلًا مباشرًا للرقم وتأكد من بقاء الحقول الأخرى كما هي.', 'Allow inline phone edits and verify all other fields persist.'),
    copy('نموذج تفاعلي للمراجعة', 'Interactive review prototype'),
  ),
  'landing-pages': note(
    copy('إعلان دورة مسائية يقود إلى قائمة كل الدورات.', 'An evening course ad opens the full course catalog.'),
    copy('طابق العنوان مع الإعلان وضع موعد الدورة ورسومها قرب التسجيل.', 'Match the ad headline and show the schedule and fees beside registration.'),
    copy('صفحة تسجيل للحملة', 'Campaign signup page'),
  ),
  'brand-content': note(
    copy('تظهر الباقة نفسها بثلاثة أسماء في الموقع والإعلانات والفاتورة.', 'One package has three names across the site, ads and invoice.'),
    copy('اعتمد اسمًا ووصفًا قصيرًا لكل باقة وطبّقهما في نقاط البيع.', 'Agree on one name and short description per plan across sales channels.'),
    copy('قاموس أسماء الباقات', 'Plan naming glossary'),
  ),
  'web-apps': note(
    copy('يعدّل موظفان طلبًا في الوقت نفسه فتضيع إحدى الملاحظات.', 'Two staff edit an order at once and one note disappears.'),
    copy('اختبر الحفظ المتزامن واعرض التغييرات الأحدث قبل اعتماد النسخة الثانية.', 'Test concurrent saves and show recent changes before accepting the second edit.'),
    copy('سيناريو تعارض التعديلات', 'Edit conflict scenario'),
  ),
  dashboards: note(
    copy('تختلف أرقام المبيعات لأن فرعًا يحتسب الطلبات الملغاة.', 'Sales figures differ because one branch counts cancellations.'),
    copy('عرّف حالات الطلب الداخلة في الإجمالي وطابق يومًا واحدًا مع سجلات الفروع.', 'Define included order statuses and reconcile one day against branch records.'),
    copy('دليل تعريف المؤشرات', 'Metric definitions'),
  ),
  maintenance: note(
    copy('تحديث إضافة الشحن يغيّر الرسوم في بعض المدن.', 'A shipping update changes rates for certain cities.'),
    copy('اختبر عناوين من أكثر من منطقة على نسخة تجريبية وسجّل الرسوم قبل التحديث وبعده.', 'Test several regions in staging and record rates before and after the update.'),
    copy('سجل مراجعة التحديثات', 'Update review log'),
  ),
  consultation: note(
    copy('يتردد صاحب مركز تدريب بين منصة مخصصة وأداة حجز جاهزة.', 'A training center is choosing between custom software and a booking tool.'),
    copy('جرّب نقل حجز بين مجموعتين وقارن عدد الخطوات والتكلفة في كل حل.', 'Try moving a booking between groups and compare steps and costs in both options.'),
    copy('مذكرة اختيار الحل', 'Solution decision brief'),
  ),
  'project-readiness': note(
    copy('تصميم الكتالوج جاهز لكن صور المنتجات بلا أسماء أو أرقام.', 'The catalog design is ready but product photos lack names or IDs.'),
    copy('اربط كل صورة برمز منتج وحدّد من سيكمل البيانات الناقصة.', 'Match photos to product codes and assign the missing data.'),
    copy('قائمة جاهزية الكتالوج', 'Catalog readiness list'),
  ),
  'meeting-prep': note(
    copy('ينتهي أول اجتماع باستعراض أمثلة دون الاتفاق على الأولويات.', 'The first call ends with examples but no priorities.'),
    copy('أحضر مثالين وحدّد ما يناسب جمهورك في كل منهما وقرارًا تريد حسمه.', 'Bring two examples, explain what suits your audience and name one decision to make.'),
    copy('جدول أول مكالمة', 'First call agenda'),
  ),
  'response-process': note(
    copy('يرسل العميل تفاصيل إضافية عبر قنوات متفرقة فتضيع أحدث نسخة.', 'Project updates arrive across channels and the latest version gets lost.'),
    copy('اجمع الملفات في رابط واحد وأرسل التحديثات في سلسلة الرسائل الأصلية.', 'Share one folder link and keep updates in the original thread.'),
    copy('ملخص متابعة الطلب', 'Enquiry follow-up summary'),
  ),
  'scope-request': note(
    copy('طلب إنشاء متجر لا يوضح من سيدخل بيانات المنتجات.', 'A store request leaves product entry unassigned.'),
    copy('اذكر عدد المنتجات ومتغيراتها ومن يجهز الصور ومن يرفعها.', 'Specify product and variant counts, who prepares images and who uploads them.'),
    copy('نطاق إدخال المنتجات', 'Product entry scope'),
  ),
  pricing: note(
    copy('عرض منخفض التكلفة لا يوضح رسوم التجديد السنوية.', 'A low quote leaves annual renewals unclear.'),
    copy('اطلب فصل رسوم التنفيذ عن الاستضافة والتراخيص وتكلفة السنة التالية.', 'Separate implementation fees from hosting, licenses and next-year costs.'),
    copy('تفصيل التكلفة السنوية', 'Annual cost breakdown'),
  ),
  timeline: note(
    copy('موعد الحملة ثابت وموافقة بوابة الدفع لم تصل بعد.', 'The campaign date is fixed but payment approval is pending.'),
    copy('حدّد آخر موعد للموافقة وخطة بديلة لجمع طلبات الاهتمام دون دفع.', 'Set an approval deadline and a fallback for collecting interest without payment.'),
    copy('تقويم مواعيد الاعتماد', 'Approval calendar'),
  ),
  'before-contact': note(
    copy('صاحب موقع يريد تحسينه لكنه لا يعرف كيف يصف المشكلة.', 'A site owner wants improvements but struggles to describe the issue.'),
    copy('أرسل رابط الصفحة وخطوات الوصول للمشكلة ولقطة تخفي أي بيانات شخصية.', 'Share the page URL, steps to reproduce and a screenshot with personal details hidden.'),
    copy('وصف مختصر للمشكلة', 'Issue brief'),
  ),
  'decision-questions': note(
    copy('الفريق لا يعرف من سيتولى إدارة الموقع بعد التسليم.', 'The team is unsure who will manage the site after handover.'),
    copy('اسأل عن ملكية الحسابات وصلاحيات التحرير وتدريب مسؤول المحتوى.', 'Ask about account ownership, editing permissions and editor training.'),
    copy('أسئلة تسليم الإدارة', 'Administration handover questions'),
  ),
  'result-types': note(
    copy('تزيد رسائل المتجر لكن معظمها استفسارات عن الشحن.', 'Store messages rise but most concern delivery.'),
    copy('افصل طلبات الشراء عن أسئلة الدعم قبل تقييم أداء المتجر.', 'Separate purchase enquiries from support questions before evaluating store performance.'),
    copy('تصنيف نتائج التواصل', 'Enquiry categories'),
  ),
  'client-before-after': note(
    copy('صورتان لواجهة حجز لا توضحان ما أصبح أسهل.', 'Two booking screenshots leave the improvement unclear.'),
    copy('تتبّع حجز الموعد نفسه في النسختين وقارن عدد الحقول والخطوات.', 'Book the same slot in both versions and compare fields and steps.'),
    copy('مقارنة رحلة الحجز', 'Booking journey comparison'),
  ),
  'review-audit': note(
    copy('تذكر شهادة أن الخدمة سريعة دون تحديد ما تم تسليمه.', 'A review praises speed without saying what was delivered.'),
    copy('ابحث عن وصف المهمة وتاريخها وما لاحظه العميل عند الاستخدام.', 'Look for the task, its date and what the client observed in use.'),
    copy('بطاقة تقييم الشهادة', 'Review assessment card'),
  ),
  'proof-library': note(
    copy('يبحث مدير متجر عن تجربة دفع بين عشرات صور الصفحات الرئيسية.', 'A store manager needs a checkout example among dozens of homepage images.'),
    copy('صنّف الأمثلة حسب المهمة واربط كل لقطة بالخطوة التي توضحها.', 'Group examples by task and label each screenshot with the step it demonstrates.'),
    copy('فهرس أمثلة الاستخدام', 'Task-based example index'),
  ),
  'outcomes-proof': note(
    copy('تتزامن زيادة الطلبات مع إطلاق الموقع وحملة خصومات.', 'Orders rise during both a redesign and a promotion.'),
    copy('قارن فترات متقاربة في الإنفاق ومصادر الزيارات واذكر أثر الخصومات المحتمل.', 'Compare periods with similar spend and traffic sources and flag possible discount effects.'),
    copy('ملخص سياق النتائج', 'Results context summary'),
  ),
  'objections-handled': note(
    copy('يخشى صاحب متجر أن يحتاج مطورًا عند كل تعديل للسعر.', 'A shop owner worries every price edit will require a developer.'),
    copy('اطلب تجربة تعديل سعر ونشره بحساب موظف المتجر قبل الاعتماد.', 'Try changing and publishing a price with a staff account before sign-off.'),
    copy('عرض عملي لإدارة الأسعار', 'Price management demo'),
  ),
  'process-feedback': note(
    copy('يمدح العميل التصميم دون وصف تجربته أثناء المراجعات.', 'A client praises the design but says little about revisions.'),
    copy('اسأل كيف عولج طلب تغيير محدد ومن أكد إتمامه.', 'Ask how a specific change request was handled and who confirmed completion.'),
    copy('مثال موثق لدورة مراجعة', 'Documented revision example'),
  ),
  'trust-library': note(
    copy('يصعب على مسؤول مشتريات ربط رأي منشور بالمشروع المعني.', 'A procurement lead cannot match a testimonial to the relevant project.'),
    copy('اجمع رابط المشروع ونطاق العمل والشهادة المصرح بنشرها في مرجع واحد.', 'Combine the project link, scope and approved testimonial in a single reference.'),
    copy('ملف مرجعي للمشروع', 'Project reference file'),
  ),
};
