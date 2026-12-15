/**
 * صفحة الأسئلة الشائعة الجامعة.
 *
 * كل جواب هنا مأخوذ ممّا هو مكتوب في الموقع فعلاً. لا سعر ولا مدّة
 * تنفيذ في أي جواب: السؤال عنهما جوابه الإحالة إلى واتساب، لأن
 * الرقم يتغيّر بالمواصفة والمساحة ولا يصحّ نشره مجرّداً. ولا رقم
 * مشاريع ولا تقييم ولا شهادة عميل، فلا سند لها في المستودع.
 *
 * المدن المذكورة هي المدن التي لها صفحات خدمة على الموقع، ولا تُضاف
 * مدينة أخرى إلى قائمة التغطية.
 */

export type QA = { q: string; a: string };
export type Section = { title: string; items: QA[] };

export const FAQ_AR: Section[] = [
  {
    title: "قبل أن تبدأ",
    items: [
      {
        q: "ما الذي أحتاجه قبل أن أتواصل معكم؟",
        a: "يكفي أن تعرف نوع المساحة ومدينتها وحالتها: مبنى قائم أم على المخطط. المخطط المعماري يختصر كثيراً إن توفّر، وإن لم يتوفّر فالزيارة تغني عنه. لا تحتاج تصوّراً جاهزاً للتصميم — هذا دورنا.",
      },
      {
        q: "كيف يبدأ المشروع عملياً؟",
        a: "محادثة على واتساب نفهم فيها نوع المشروع ومدينته ونطاقه، ثم زيارة للموقع أو مراجعة للمخطط، ثم تصوّر وعرض مفصّل بالبنود. الاستشارة الأولى مجانية ولا تلزمك بشيء.",
      },
      {
        q: "هل تنفّذون خارج الرياض؟",
        a: "نعم. على الموقع صفحات خدمة في الرياض وجدة والدمام والخبر ومكة المكرمة والمدينة المنورة والأحساء. أي مدينة أخرى تُدرَس حالةً بحالة حسب نطاق المشروع — اسألنا عنها على واتساب.",
      },
      {
        q: "هل تعملون على مشاريع صغيرة أم الكبيرة فقط؟",
        a: "النطاق يمتدّ من غرفة واحدة — غرفة بخار، كهف ملح، مجلس — إلى مقرّ إداري أو سبا كامل. الحجم لا يحدّد القبول، المواصفة تحدّده.",
      },
    ],
  },
  {
    title: "النطاق والتخصّص",
    items: [
      {
        q: "ما الفرق بين التصميم والتنفيذ، وهل تقدّمون الاثنين؟",
        a: "التصميم هو الفكرة والمخططات والمواصفات. التنفيذ هو البناء الفعلي على الموقع: الهدم، الأنظمة، التشطيب، الأثاث. لواء كونسبت تقدّم الاثنين معاً، وهذا ما يجعل المواصفة المرسومة هي نفسها المنفَّذة بلا طرف ثالث يترجمها.",
      },
      {
        q: "ما الذي تتخصّصون فيه تحديداً؟",
        a: "ثماني عشرة عائلة خدمة: السبا وغرف البخار والحمامات المغربية وكهوف الملح والساونا وغرف المساج ونيل سبا، والصالونات النسائية والرجالية ومراكز التجميل، والكافيهات والمطاعم والمحلات، والمكاتب وغرف الاجتماعات، والفلل والقصور والمجالس.",
      },
      {
        q: "هل تتولّون التراخيص والاشتراطات؟",
        a: "نعمل على أن تستوفي المواصفة اشتراطات الجهات المعنيّة من أول المخطط لا بعد التنفيذ، ونعدّ ما يلزم من رسومات ومستندات. استخراج الترخيص نفسه مرتبط بسجلّ المنشأة وبالجهة المختصّة، وتفاصيله تُراجَع لكل مشروع على حدة.",
      },
      {
        q: "هل توردون الأثاث والتجهيزات أم الديكور فقط؟",
        a: "الأثاث المخصّص والنجارة تُنفَّذ ضمن المشروع. التجهيزات الفنّية — مولّد البخار، سخّان الساونا، كراسي الباديكير، أحواض الغسيل — تُحدَّد في المواصفة وتُورَّد وتُركَّب ضمن النطاق المتّفق عليه.",
      },
    ],
  },
  {
    title: "السبا وغرفه الرطبة",
    items: [
      {
        q: "ما الفرق بين غرفة البخار والساونا؟",
        a: "غرفة البخار رطبة: حرارة أقل ورطوبة قريبة من التشبّع، فتُبنى مغلّفةً ضدّ البخار بتشطيب غير مسامي وميول تصريف دقيقة. الساونا جافّة: حرارة أعلى ورطوبة منخفضة، وتُبنى بالخشب على عزل حراري وتهوية مدروسة. الاثنتان تختلفان في العزل والتهوية والتشطيب اختلافاً كاملاً، ولا تُبنى إحداهما بتفاصيل الأخرى.",
      },
      {
        q: "لماذا تفشل غرف البخار بعد سنة من التشغيل؟",
        a: "السبب الأشيع ليس التشطيب بل ما تحته: غلاف بخار غير متّصل، أو تهوية لا تُخرج الرطوبة بين الجلسات، أو ميول تصريف غير كافية. الرطوبة التي تجد طريقاً إلى العزل تُفسد الخلفية قبل أن يظهر أثرها على السطح، فيظهر العيب بعد شهور لا بعد أيام.",
      },
      {
        q: "ما الذي يحدّد عمر كهف الملح؟",
        a: "جودة تثبيت الملح على الخلفية، والتحكّم بالرطوبة داخل الغرفة، ومعالجة الأسطح المعدنية القريبة. الملح يمتصّ الرطوبة بطبيعته، فالغرفة التي لا يُضبَط فيها مستوى الرطوبة يبدأ جدارها بالتغيّر مبكراً.",
      },
      {
        q: "هل الحمام المغربي يحتاج تهوية خاصّة؟",
        a: "نعم. الحرارة والبخار والصابون معاً تجعل التهوية شرطاً لا خياراً، ومعها ميول تصريف تصل كل نقطة إلى المصرف دون تجمّع، وتبليط مقاوم للانزلاق حين يكون مبلّلاً وصابونياً في آن.",
      },
      {
        q: "هل يمكن تنفيذ سبا داخل فيلا قائمة؟",
        a: "نعم، والفرق عن البناء الجديد في الأنظمة لا في التصميم: التصريف والتهوية والتغذية الكهربائية تُقرأ على الوضع القائم أولاً، وقد تفرض موقع الغرفة بدل أن تتبعه.",
      },
    ],
  },
  {
    title: "أثناء التنفيذ",
    items: [
      {
        q: "من يشرف على الموقع؟",
        a: "فريق هندسي من لواء كونسبت، بإشراف مباشر ويومي على الموقع لا بزيارات متباعدة. هذا هو الفرق العملي بين مواصفة مكتوبة ومواصفة منفَّذة.",
      },
      {
        q: "كيف أتابع تقدّم المشروع؟",
        a: "تقارير دورية بالصور من الموقع، ونقاط مراجعة متّفق عليها قبل كل مرحلة حرجة — قبل إغلاق الجدران، وقبل التشطيب النهائي — فلا يُغلَق شيء قبل أن تراه.",
      },
      {
        q: "ماذا يحدث لو تأخّر مورّد أو تغيّرت مواصفة؟",
        a: "التغيير يُوثَّق كتابةً بأثره على النطاق قبل تنفيذه، لا بعده. والبدائل تُعرض بمواصفتها لا باسمها، فالقرار يبقى لك ومعك ما يكفي لاتخاذه.",
      },
      {
        q: "هل تعملون داخل منشأة قائمة تعمل؟",
        a: "نعم، والتنفيذ يُجزَّأ عندها ليبقى الجزء العامل عاملاً: عزل مؤقّت، ترتيب لساعات العمل الصاخبة، ومسار منفصل للمواد. هذه تُخطَّط قبل البدء لا أثناءه.",
      },
    ],
  },
  {
    title: "التسليم وما بعده",
    items: [
      {
        q: "ماذا أستلم يوم التسليم؟",
        a: "المساحة جاهزة للتشغيل، ومعها مستندات الأنظمة المنفَّذة وكتيّبات التجهيزات الموردة وقائمة الملاحظات مغلقةً بندًا بندًا. التسليم لا يكتمل ببند مفتوح.",
      },
      {
        q: "ما الذي يغطّيه الضمان؟",
        a: "لكل مشروع ضمان يُحدَّد نطاقه ومدّته في عقده حسب ما نُفِّذ من أنظمة وتشطيبات — عوازل الرطوبة والنجارة والتجهيزات لا تُعامَل معاملة واحدة. تفاصيل ضمان مشروعك تُراجَع معنا مباشرةً على واتساب قبل التوقيع.",
      },
      {
        q: "من يتولّى الصيانة بعد التسليم؟",
        a: "الغرف الرطبة والتجهيزات الفنّية تحتاج صيانة دورية لا إصلاحاً عند العطل. نوضّح ما يحتاجه كل نظام ودوريّته عند التسليم، ويُتّفق على ترتيب المتابعة حسب المشروع.",
      },
    ],
  },
  {
    title: "التسعير والتواصل",
    items: [
      {
        q: "كم تكلفة المشروع؟",
        a: "لا يوجد سعر ثابت يصحّ نشره: التكلفة تتبع المساحة والمواصفة والأنظمة المطلوبة وحالة المبنى، واختلافها بين مواصفتين للغرفة نفسها كبير. أرسل لنا نوع المساحة ومدينتها على واتساب ونعطيك عرضاً مبنيّاً على مشروعك لا على متوسّط.",
      },
      {
        q: "كم يستغرق التنفيذ؟",
        a: "المدّة تتبع النطاق وحالة الموقع وتوريد التجهيزات، فلا تُقدَّر بصدق قبل قراءة المشروع. تُحدَّد في العرض المفصّل بعد الزيارة أو مراجعة المخطط.",
      },
      {
        q: "كيف أتواصل معكم؟",
        a: "واتساب هو أسرع طريق: +966544668836. تكتب نوع المشروع ومدينته، ويصلك ردّ من الفريق. وإن أردت ترتيب فكرتك أولاً، تحدّث مع سعود على الموقع.",
      },
    ],
  },
];

export const FAQ_EN: Section[] = [
  {
    title: "Before you start",
    items: [
      {
        q: "What do I need before getting in touch?",
        a: "The type of space, the city, and whether the building exists or is still on paper. An architectural drawing shortens the process if you have one; a site visit covers it if you do not. You do not need a design brief — that is our work.",
      },
      {
        q: "How does a project actually begin?",
        a: "A WhatsApp conversation to establish the type, the city and the scope, then a site visit or a drawing review, then a concept and an itemised proposal. The first consultation is free and commits you to nothing.",
      },
      {
        q: "Do you work outside Riyadh?",
        a: "Yes. The site carries service pages for Riyadh, Jeddah, Dammam, Khobar, Makkah, Madinah and Al Ahsa. Any other city is considered case by case against the scope — ask us on WhatsApp.",
      },
      {
        q: "Do you take on small projects?",
        a: "Scope runs from a single room — a steam room, a salt cave, a majlis — to a full administrative headquarters or spa. Size does not decide; the specification does.",
      },
    ],
  },
  {
    title: "Scope and specialism",
    items: [
      {
        q: "What is the difference between design and fit-out, and do you do both?",
        a: "Design is the concept, the drawings and the specification. Fit-out is the build on site: demolition, services, finishes, joinery. Liwa Concept does both, which is why the specification that is drawn is the one that gets built, with no third party translating it in between.",
      },
      {
        q: "What exactly do you specialise in?",
        a: "Eighteen service families: spas, steam rooms, Moroccan hammams, salt caves, saunas, massage rooms and nail spas; women's and men's salons and beauty centres; cafes, restaurants and retail; offices and meeting rooms; villas, palaces and majlis.",
      },
      {
        q: "Do you handle permits and regulatory requirements?",
        a: "We work so the specification meets the relevant authorities' requirements from the first drawing rather than after the build, and we prepare the drawings and documents that go with it. The licence itself is tied to the establishment's own registration and to the authority concerned, so the detail is reviewed per project.",
      },
      {
        q: "Do you supply furniture and equipment, or only the interior?",
        a: "Bespoke furniture and joinery are delivered as part of the project. Technical equipment — steam generators, sauna heaters, pedicure chairs, wash basins — is specified, supplied and installed within the agreed scope.",
      },
    ],
  },
  {
    title: "Spas and wet rooms",
    items: [
      {
        q: "What is the difference between a steam room and a sauna?",
        a: "A steam room is wet: lower heat, humidity near saturation, so it is built inside a continuous vapour barrier with a non-porous finish and precise falls to drain. A sauna is dry: higher heat, low humidity, built in timber over thermal insulation with designed ventilation. The two differ completely in sealing, ventilation and finish, and neither is built with the other's detailing.",
      },
      {
        q: "Why do steam rooms fail a year into service?",
        a: "Usually not the finish but what sits behind it: a vapour barrier that is not continuous, ventilation that does not clear moisture between sessions, or falls too shallow to drain. Moisture that finds a path into the build-up ruins the substrate long before the surface shows it, which is why the fault appears after months rather than days.",
      },
      {
        q: "What determines a salt cave's service life?",
        a: "How the salt is fixed to its substrate, how tightly humidity is held inside the room, and how nearby metalwork is treated. Salt draws moisture by nature, so a room without controlled humidity starts to change at the wall early.",
      },
      {
        q: "Does a Moroccan hammam need special ventilation?",
        a: "Yes. Heat, steam and soap together make ventilation a requirement rather than an option, alongside falls that reach every point of the floor without ponding, and tiling that stays slip-resistant while wet and soapy at once.",
      },
      {
        q: "Can a spa be retrofitted into an existing villa?",
        a: "Yes, and the difference from new build is in the services, not the design: drainage, ventilation and power are read against what exists first, and they may dictate where the room goes rather than follow it.",
      },
    ],
  },
  {
    title: "During the build",
    items: [
      {
        q: "Who supervises the site?",
        a: "A Liwa Concept engineering team, on site directly and daily rather than in occasional visits. That is the practical difference between a written specification and a built one.",
      },
      {
        q: "How do I follow progress?",
        a: "Regular photographic reports from site, and agreed hold points before each critical stage — before walls close, and before final finishes — so nothing is closed up before you have seen it.",
      },
      {
        q: "What happens if a supplier is late or a specification changes?",
        a: "A change is documented in writing with its effect on scope before it is carried out, not after. Alternatives are presented by their specification rather than their brand name, so the decision stays yours with enough in front of you to make it.",
      },
      {
        q: "Can you work inside a facility that stays open?",
        a: "Yes, and the works are then phased to keep the operating part operating: temporary separation, noisy trades scheduled around opening hours, and a separate materials route. These are planned before the start, not during it.",
      },
    ],
  },
  {
    title: "Handover and after",
    items: [
      {
        q: "What do I receive at handover?",
        a: "The space ready to operate, with the as-built documentation for the installed services, the manuals for supplied equipment, and the snagging list closed item by item. Handover is not complete with an item still open.",
      },
      {
        q: "What does the warranty cover?",
        a: "Each project carries a warranty whose scope and duration are set in its own contract against what was installed — waterproofing, joinery and equipment are not treated alike. The warranty on your project is reviewed with us directly on WhatsApp before signing.",
      },
      {
        q: "Who maintains the space afterwards?",
        a: "Wet rooms and technical equipment need scheduled maintenance rather than repair on failure. We set out what each system needs and how often at handover, and the follow-up arrangement is agreed per project.",
      },
    ],
  },
  {
    title: "Pricing and contact",
    items: [
      {
        q: "What does a project cost?",
        a: "There is no fixed figure worth publishing: cost follows area, specification, the services required and the condition of the building, and two specifications for the same room can differ widely. Send us the type of space and its city on WhatsApp and the proposal is built on your project rather than on an average.",
      },
      {
        q: "How long does a fit-out take?",
        a: "Duration follows scope, site condition and equipment lead times, so it cannot be estimated honestly before the project is read. It is set in the detailed proposal after the visit or the drawing review.",
      },
      {
        q: "How do I reach you?",
        a: "WhatsApp is fastest: +966544668836. Send the project type and its city and the team replies. If you would rather order your thinking first, talk to Saud on the site.",
      },
    ],
  },
];

/** FAQPage واحد جامع، مبنيّ من نفس البيانات التي تُرسَم على الصفحة. */
export function faqLd(sections: Section[], lang: "ar" | "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: sections.flatMap((s) =>
      s.items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      }))
    ),
  };
}
