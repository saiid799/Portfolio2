import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Lang = 'en' | 'ar' | 'tr' | 'so'
export const LANGS: { code: Lang; label: string; native: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'EN', native: 'English', dir: 'ltr' },
  { code: 'ar', label: 'ع', native: 'العربية', dir: 'rtl' },
  { code: 'tr', label: 'TR', native: 'Türkçe', dir: 'ltr' },
  { code: 'so', label: 'SO', native: 'Soomaali', dir: 'ltr' },
]

const en = {
  meta: {
    title: 'Ali Mahmoud Ali — Full-Stack & AI Developer',
    description: 'Portfolio of Ali Mahmoud Ali — full-stack developer and AI integrator.',
  },
  name: 'Ali Mahmoud Ali',
  role: 'Full-Stack & AI Developer',
  preloader: 'Portfolio',
  nav: { focus: 'Focus', about: 'About', skills: 'Skills', work: 'Work', journey: 'Journey', contact: 'Contact', talk: 'Let’s talk', menu: 'Menu', close: 'Close', textSize: 'Text size' },
  hero: {
    available: 'Open to work',
    l1: 'Hi, I’m Ali.',
    l2: 'Web apps that',
    l3: 'feel ',
    accent: 'instant.',
    sub: 'Full-stack developer. I turn ideas into fast, easy-to-use products — with a little AI magic.',
    cta1: 'See my work',
    cta2: 'Contact me',
    latest: 'Latest build',
  },
  about: {
    eyebrow: '( 01 ) About',
    lead: 'I’m Ali, a computer engineer. I build useful things, and I prove they work.',
    doTitle: 'What I do, in plain words',
    does: [{ k: 'Apps and websites', v: 'Things people can use easily, from the screen you see to the server behind it.' }, { k: 'AI helpers', v: 'Smart helpers that do real tasks and show how they decided.' }, { k: 'Safe, correct data', v: 'Making sure information is right and protected.' }, { k: 'Machines', v: 'I can also program CNC machines that cut real metal parts.' }],
    text: "I’m a computer engineer, and I work where the demand is right now: AI that does real work, data you can trust, secure systems and full-stack products. I can even program the CNC machines that make physical parts. Real skills, proven in public.",
    demand: {
      title: "Where the demand is right now",
      intro: "Pick an area to see why companies need it, and what I have already built there.",
      why: "Why it matters now",
      proof: "What I built",
      see: "See it",
      note: "Based on 2026 hiring reports from Dice, LinkedIn and the World Economic Forum.",
      signals: { top: "Fastest rising", big: "Most openings", steady: "Always needed", grow: "Growing", rare: "Rare mix" },
      items: [
      { name: "AI Agents", signal: "top", why: "Companies are moving AI from demos to real daily work. They need people who can build helpers and check that they behave.", proof: "Agents and MCP servers that show their evidence for every claim, and ask a person when they are unsure." },
      { name: "AI Security", signal: "top", why: "Every tool an AI helper can use is a new way to get hacked. Security for AI is one of the fastest-growing jobs.", proof: "A public exam of 685 test cases, and a scanner that reports only what it can prove." },
      { name: "Data Engineering", signal: "steady", why: "AI projects usually stall on messy data, not on the model. Clean, trusted data is always needed.", proof: "Daliil matches bank, mobile-money and invoice records. Tested on 500 synthetic months of payments." },
      { name: "Full-Stack", signal: "big", why: "The largest number of open roles: someone who can build the screen, the server and the database.", proof: "Four live applications, from a payments tool to an AI nutrition tracker." },
      { name: "Fintech", signal: "grow", why: "Money moves faster and more of it is digital. Accuracy and a clear trail of proof matter most.", proof: "Daliil shows the evidence behind every match and keeps the data on your device." },
      { name: "CNC & Automation", signal: "rare", why: "Factories need people who understand both the code and the machine. That mix is rare.", proof: "I program CNC lathes (FANUC 18-T, Doosan Lynx): G-code cycles, threading and reading technical drawings." },
      ],
    },
    stats: ['Years experience', 'Technologies', 'Live applications', 'Projects shipped'],
    languages: 'Languages',
    languagesList: 'English · Arabic · Somali · Turkish',
    interests: 'Interests',
    interestList: ['AI Agents', 'Fintech', 'Data Engineering', 'Open Source'],
    factsTitle: 'Three things worth knowing',
    inShort: 'In short',
    facts: [
      { label: 'security test cases', short: 'It checks whether security tools really work.', unit: '1 dot = 1 test', story: 'I built a public exam that checks whether security tools really catch known weak spots in AI add-ons.' },
      { label: 'made-up months of payments', short: 'It tested a money tool on pretend data first.', unit: '1 dot = 1 month', story: 'Daliil was tested on them. On the standard set it never paired a payment with the wrong invoice.' },
      { label: 'languages I work in', short: 'You can talk to me in your own language.', unit: '1 dot = 1 language', story: 'English, Arabic, Somali and Turkish — so you can explain your idea in your own words.' },
    ],
  },
  ribbon: ['AI Agents', 'Fintech', 'Data Engineering', 'Full-Stack', 'AI Security', 'Offline-first apps', 'Computer Engineering', 'CNC Machining'],
  focus: {
    eyebrow: '( 02 ) Focus 2027',
    a: 'What I’m learning for ',
    b: 'what comes next.',
    c: '',
    intro: 'Four areas I’m building in now. Pick how you want them explained.',
    likeLabel: 'Think of it as',
    simple: 'In simple words',
    tech: 'For developers',
    items: [
      { title: 'AI Engineering & Agents', like: 'Like a helper who shows a receipt for everything.', simple: 'Helpers that do boring tasks for you — and show their work, so you can check it.', tech: 'Agents and MCP servers with verification, evidence for every claim and a human in the loop.', link: 'See my security scanner' },
      { title: 'Fintech', like: 'Like checking that every bill was paid exactly once.', simple: 'Making sure money adds up: which payment paid which bill.', tech: 'Reconciliation across bank files, mobile money and invoices, with exact amounts and a tamper-evident log.', link: 'Try Daliil' },
      { title: 'Data Engineering', like: 'Like sorting a messy drawer into labelled boxes.', simple: 'Turning messy files into clean, trustworthy tables.', tech: 'Ingesting CSV, Excel, PDF and SMS exports; reproducible pipelines and ground-truth benchmarks.', link: 'See the benchmark' },
      { title: 'Full-Stack Products', like: 'Like a whole restaurant: the menu you see and the kitchen behind it.', simple: 'The whole app: what you tap, and everything behind it.', tech: 'Typed React and Next.js front ends, Node.js and Python back ends, multilingual and mobile-first.', link: 'See my work' },
    ],
  },
  story: {
    eyebrow: '( 02·5 ) How I work',
    a: 'Build it. ',
    b: 'Break it.',
    c: ' Prove it.',
    replay: 'Replay',
    illustration: 'Illustration',
    scenes: [
      { n: '01 / Build', a: 'Websites that ', b: 'feel instant.', p: 'Pages that open fast and respond the moment you touch them. Nobody likes waiting.' },
      { n: '02 / Test', a: 'Then I try to ', b: 'break them.', p: 'Before anything ships, I attack it the way a careless user or a bad actor would.' },
      { n: '03 / Prove', a: 'Nothing ships ', b: 'without proof.', p: 'Claims come with numbers you can check: public tests, and honest results, even the wrong ones.' },
    ],
    race: ['A typical site', 'Mine'],
    scan: { title: 'Scanning an AI add-on…', items: ['Hidden commands', 'Unsafe file access', 'Data leaving the device'], ok: 'CAUGHT' },
    proof: { cases: 'public test cases', matched: 'matched in the Daliil test', wrong: 'wrong matches, standard set' },
  },
  play: {
    eyebrow: 'Try it yourself',
    a: 'Can you match ',
    b: 'the money?',
    intro: 'Three quick puzzles. No accounting needed. All names and amounts are made up.',
    round: 'Puzzle',
    payment: 'A payment arrived',
    note: 'Note',
    noNote: 'no note',
    question: 'Which bill does it pay?',
    ask: 'Not sure — ask a person',
    right: 'Correct!',
    wrong: 'Not quite.',
    why: ['The note names INV-104, and the name and amount agree.', 'No note, but only one bill has both the same name and the same amount.', 'Two bills look exactly the same. Picking one would be a guess, so asking is the right move.'],
    next: 'Next puzzle',
    finish: 'See the result',
    score: 'Your score',
    doneTitle: 'The rule: no proof, no match.',
    doneText: 'That is the idea behind Daliil, my latest project: match what can be shown, and ask when it can’t.',
    again: 'Play again',
    cta: 'Open Daliil',
    names: ['Amina', 'Omar', 'Mehmet', 'Maryam', 'Hassan'],
  },
  skills: {
    eyebrow: '( 03 ) Skills & Expertise',
    a: 'Tools I use to bring ',
    b: 'ideas',
    c: ' to life.',
    groups: ['Programming', 'Computer Engineering', 'Frontend', 'Backend', 'Mobile & AI', 'Tools', 'CNC Machining'],
    hints: [
      'The languages I think in: from web pages to AI and data.',
      'How computers really work underneath, so my code runs well.',
      'What you see and touch: fast, smooth and easy screens.',
      'The hidden engine: servers, data and rules that keep everything safe.',
      'Phone apps and smart helpers that understand you and answer.',
      'My workshop: how I save, share and launch my work.',
      'Writing code that makes real metal parts on a lathe.',
    ],
  },
  work: {
    illustration: 'Illustration · made-up data',
    eyebrow: '( 04 ) Selected work',
    a: 'Smart products, ',
    b: 'built to be used.',
    featured: '★ Featured',
    live: 'Live demo ↗',
    code: 'Source code',
    close: 'Close',
    expand: 'Open details',
    items: [
      { plain: 'Checks which payment paid which bill — and shows you why.', subtitle: 'Evidence-first reconciliation', description: 'Answers one question for every payment: which invoice was it for? It matches bank, EVC Plus and Zaad records only when it can show the proof, asks a person when unsure, and keeps the data on your device — no AI API. Tested on 500 synthetic months: about 88% matched, no wrong matches on the standard set. On the harder, more realistic set: 3 wrong matches.' },
      { plain: 'Take a photo of your food: AI estimates what is in it and helps you follow your goals.', subtitle: 'AI Nutrition Tracker', description: 'Google Gemini 2.5 Flash analyses food photos, with nutrition tracking, goals with achievements and streaks, suggestions and a dashboard with charts.' },
      { plain: 'Learn words in a new language, hear them, then test yourself.', subtitle: 'Language Learning', description: '20 languages to choose from. Google Gemini prepares words and examples; you hear them pronounced, take short quizzes and move through streaks and levels.' },
      { plain: 'Say what kind of training you want: AI writes you a day-by-day plan.', subtitle: 'AI workout planner', description: 'You choose your fitness level, workout types and number of days; Google Gemini writes the workout plan, and you can save it as a PDF.' },
    ],
  },
  journey: {
    eyebrow: '( 05 ) Experience & Education',
    a: 'The ',
    b: 'journey',
    c: ' so far.',
    items: [
      { period: '2023 — Now', title: 'Full-Stack Developer', place: 'Freelance', hook: 'Real projects for real people: products that people use every day.', text: 'Building modern web applications with React, Next.js and TypeScript. Specialising in AI integration and mobile-first responsive design.', points: ['10+ successful projects', 'AI / ML integration expertise', 'Mobile-first responsive design'] },
      { period: '2021 — Summer 2025', title: 'B.Sc. Computer Engineering', place: 'University', hook: 'Four years of learning how software and machines really work, from the inside.', text: 'Bachelor’s degree focused on software development and artificial intelligence.', points: ['Software development', 'AI / ML fundamentals', 'System design'] },
    ],
  },
  contact: {
    eyebrow: '( 06 ) Contact',
    intro: 'Have an idea, a problem or just a question? Say hello. A short message is enough to start.',
    l1: 'Let’s build',
    l2: 'something great.',
    copy: 'Copy email',
    copied: 'Copied ✓',
    subject: 'Project inquiry',
    social: ['GitHub', 'LinkedIn', 'Email', 'WhatsApp'],
    wa: 'Chat on WhatsApp',
    waMsg: 'Hi Ali, I saw your portfolio and I’d like to talk about a project.',
    marquee: ['Say hello', 'Open for projects', 'Web · AI · Data'],
    top: 'Back to top ↑',
  },
}
type Dict = typeof en

const ar: Dict = {
  meta: {
    title: 'علي محمود علي — مطوّر ويب متكامل وذكاء اصطناعي',
    description: 'الموقع الشخصي لعلي محمود علي — مطوّر ويب متكامل ومُدمج حلول الذكاء الاصطناعي.',
  },
  name: 'علي محمود علي',
  role: 'مطوّر ويب متكامل وذكاء اصطناعي',
  preloader: 'الموقع الشخصي',
  nav: { focus: 'التخصص', about: 'نبذة', skills: 'المهارات', work: 'أعمالي', journey: 'المسيرة', contact: 'تواصل', talk: 'لنتحدث', menu: 'القائمة', close: 'إغلاق', textSize: 'حجم الخط' },
  hero: {
    available: 'متاح للعمل',
    l1: 'أهلاً، أنا علي.',
    l2: 'تطبيقات ويب',
    l3: 'تستجيب ',
    accent: 'فوراً.',
    sub: 'مطوّر ويب متكامل. أحوّل الأفكار إلى منتجات سريعة وسهلة الاستخدام — بلمسة من الذكاء الاصطناعي.',
    cta1: 'شاهد أعمالي',
    cta2: 'تواصل معي',
    latest: 'أحدث أعمالي',
  },
  about: {
    eyebrow: '( 01 ) نبذة',
    lead: 'أنا علي، مهندس حاسوب. أبني أشياء مفيدة وأثبت أنها تعمل.',
    doTitle: 'ماذا أفعل، بكلمات بسيطة',
    does: [{ k: 'تطبيقات ومواقع', v: 'أشياء يسهل على الناس استخدامها، من الشاشة التي تراها إلى الخادم خلفها.' }, { k: 'مساعدات ذكية', v: 'مساعدات ذكية تنجز مهام حقيقية وتُريك كيف قرّرت.' }, { k: 'بيانات صحيحة وآمنة', v: 'أتأكد أن المعلومات صحيحة ومحمية.' }, { k: 'آلات', v: 'وأستطيع أيضًا برمجة آلات CNC التي تقطع قطع المعدن الحقيقية.' }],
    text: "أنا مهندس حاسوب، وأعمل حيث الطلب الآن: ذكاء اصطناعي ينجز عملًا حقيقيًا، وبيانات يمكن الوثوق بها، وأنظمة آمنة، ومنتجات متكاملة. وأستطيع أيضًا برمجة آلات CNC التي تصنع القطع الحقيقية. مهارات حقيقية، مُثبتة أمام الجميع.",
    demand: {
      title: "أين الطلب الآن",
      intro: "اختر مجالًا لترى لماذا تحتاجه الشركات وماذا بنيتُ فيه.",
      why: "لماذا هو مهم الآن",
      proof: "ماذا بنيت",
      see: "شاهد",
      note: "بحسب تقارير التوظيف لعام 2026 من Dice وLinkedIn والمنتدى الاقتصادي العالمي.",
      signals: { top: "الأسرع نموًا", big: "الأكثر وظائف", steady: "مطلوب دائمًا", grow: "ينمو", rare: "مزيج نادر" },
      items: [
      { name: "وكلاء الذكاء الاصطناعي", signal: "top", why: "الشركات تنقل الذكاء الاصطناعي من العروض التجريبية إلى العمل اليومي الحقيقي. وتحتاج من يبني المساعدين ويتأكد أنهم يتصرفون بشكل صحيح.", proof: "وكلاء وخوادم MCP تُظهر الدليل على كل ادعاء، وتسأل شخصًا عندما لا تكون متأكدة." },
      { name: "أمن الذكاء الاصطناعي", signal: "top", why: "كل أداة يستخدمها مساعد ذكي هي باب جديد للاختراق. وأمن الذكاء الاصطناعي من أسرع الوظائف نموًا.", proof: "اختبار علني من 685 حالة، وماسح يبلّغ فقط عمّا يستطيع إثباته." },
      { name: "هندسة البيانات", signal: "steady", why: "مشاريع الذكاء الاصطناعي تتعثر غالبًا بسبب البيانات الفوضوية لا النموذج. والبيانات النظيفة الموثوقة مطلوبة دائمًا.", proof: "دليل يطابق سجلات البنك والمحافظ الإلكترونية والفواتير. اختُبر على 500 شهر مصطنع من المدفوعات." },
      { name: "التطوير المتكامل", signal: "big", why: "أكبر عدد من الوظائف المفتوحة: من يبني الواجهة والخادم وقاعدة البيانات.", proof: "أربعة تطبيقات حيّة، من أداة مدفوعات إلى متتبع تغذية بالذكاء الاصطناعي." },
      { name: "التقنية المالية", signal: "grow", why: "المال يتحرك أسرع وأكثر منه صار رقميًا. والدقة ووضوح الدليل هما الأهم.", proof: "دليل يُظهر الدليل خلف كل مطابقة ويبقي البيانات على جهازك." },
      { name: "CNC والأتمتة", signal: "rare", why: "المصانع تحتاج من يفهم الكود والآلة معًا. وهذا المزيج نادر.", proof: "أبرمج مخارط CNC (FANUC 18-T وDoosan Lynx): دورات G-code والتسنين وقراءة الرسومات الفنية." },
      ],
    },
    stats: ['سنوات الخبرة', 'تقنية', 'تطبيق منشور', 'مشروع منجز'],
    languages: 'اللغات',
    languagesList: 'الإنجليزية · العربية · الصومالية · التركية',
    interests: 'الاهتمامات',
    interestList: ['وكلاء الذكاء الاصطناعي', 'التقنية المالية', 'هندسة البيانات', 'المصادر المفتوحة'],
    factsTitle: 'ثلاثة أرقام وراء عملي',
    inShort: 'باختصار',
    facts: [
      { label: 'حالة اختبار أمني', short: 'يختبر هل أدوات الحماية تعمل فعلاً.', unit: 'نقطة = اختبار', story: 'بنيت امتحاناً عاماً يفحص هل تكتشف أدوات الحماية فعلاً الثغرات المعروفة في إضافات الذكاء الاصطناعي.' },
      { label: 'شهر من دفعات مصطنعة', short: 'جرّبت أداة المال على بيانات تجريبية أولاً.', unit: 'نقطة = شهر', story: 'اختُبر عليها «دليل». وفي المجموعة القياسية لم يربط أي دفعة بفاتورة خاطئة.' },
      { label: 'لغات أعمل بها', short: 'تستطيع أن تكلمني بلغتك.', unit: 'نقطة = لغة', story: 'العربية والإنجليزية والصومالية والتركية — فاشرح فكرتك بلغتك.' },
    ],
  },
  ribbon: ['وكلاء الذكاء الاصطناعي', 'التقنية المالية', 'هندسة البيانات', 'تطوير متكامل', 'أمن الذكاء الاصطناعي', 'تطبيقات تعمل دون إنترنت', 'هندسة الحاسوب', 'التشغيل الآلي CNC'],
  focus: {
    eyebrow: '( 02 ) تركيزي 2027',
    a: 'المهارات التي أبنيها لـ ',
    b: 'المرحلة القادمة.',
    c: '',
    intro: 'أربعة مجالات أبني فيها الآن. اختر طريقة الشرح التي تناسبك.',
    likeLabel: 'تخيّلها هكذا',
    simple: 'بكلمات بسيطة',
    tech: 'للمبرمجين',
    items: [
      { title: 'هندسة الذكاء الاصطناعي والوكلاء', like: 'مثل مساعد يُريك الإيصال لكل شيء يفعله.', simple: 'مساعدون يقومون بالأعمال المملّة عنك، ويُرونك ما فعلوه لتتأكد بنفسك.', tech: 'وكلاء وخوادم MCP مع تحقق آلي ودليل لكل ادعاء، والإنسان صاحب القرار.', link: 'شاهد أداة الفحص الأمني' },
      { title: 'التقنية المالية', like: 'مثل التأكد أن كل فاتورة دُفعت مرة واحدة فقط.', simple: 'أن تتطابق الأموال: أي دفعة سدّدت أي فاتورة.', tech: 'تسوية بين كشوف البنوك ومحافظ الموبايل والفواتير، بمبالغ دقيقة وسجل يكشف أي تلاعب.', link: 'جرّب دليل' },
      { title: 'هندسة البيانات', like: 'مثل ترتيب درج فوضوي في علب عليها أسماء.', simple: 'تحويل الملفات الفوضوية إلى جداول نظيفة يمكن الوثوق بها.', tech: 'استيراد CSV وExcel وPDF ورسائل SMS، وخطوط معالجة قابلة للإعادة ومعايير قياس بإجابات صحيحة معروفة.', link: 'شاهد معيار القياس' },
      { title: 'منتجات متكاملة', like: 'مثل مطعم كامل: القائمة التي تراها والمطبخ خلفها.', simple: 'التطبيق كله: ما تلمسه بيدك وكل ما يعمل خلفه.', tech: 'واجهات React وNext.js بأنواع صارمة، وخلفيات Node.js وPython، متعددة اللغات وللجوال أولاً.', link: 'شاهد أعمالي' },
    ],
  },
  story: {
    eyebrow: '( 02·5 ) طريقة عملي',
    a: 'أبنيه. ',
    b: 'أحاول كسره.',
    c: ' ثم أُثبت.',
    replay: 'أعد التشغيل',
    illustration: 'رسم توضيحي',
    scenes: [
      { n: '01 / بناء', a: 'مواقع ', b: 'تبدو فورية.', p: 'صفحات تفتح بسرعة وتستجيب لحظة لمسك لها. لا أحد يحب الانتظار.' },
      { n: '02 / اختبار', a: 'ثم أحاول ', b: 'كسرها.', p: 'قبل أن يُنشر أي شيء، أهاجمه كما يفعل مستخدم مهمل أو مهاجم سيّئ النية.' },
      { n: '03 / إثبات', a: 'لا شيء يُنشر ', b: 'بلا دليل.', p: 'كل ادعاء معه أرقام يمكنك التحقق منها: اختبارات علنية ونتائج صادقة، حتى الخاطئة منها.' },
    ],
    race: ['موقع عادي', 'موقعي'],
    scan: { title: 'فحص إضافة ذكاء اصطناعي…', items: ['أوامر مخفية', 'وصول غير آمن للملفات', 'بيانات تغادر الجهاز'], ok: 'تم كشفها' },
    proof: { cases: 'حالة اختبار علنية', matched: 'تمت مطابقتها في اختبار دليل', wrong: 'مطابقات خاطئة، المجموعة القياسية' },
  },
  play: {
    eyebrow: 'جرّب بنفسك',
    a: 'هل تستطيع ',
    b: 'مطابقة المال؟',
    intro: 'ثلاثة ألغاز سريعة، لا تحتاج معرفة بالمحاسبة. كل الأسماء والمبالغ مصطنعة.',
    round: 'اللغز',
    payment: 'وصلت دفعة',
    note: 'ملاحظة',
    noNote: 'بلا ملاحظة',
    question: 'أي فاتورة تسدّدها؟',
    ask: 'لست متأكداً — اسأل إنساناً',
    right: 'صحيح!',
    wrong: 'ليس تماماً.',
    why: ['الملاحظة تذكر INV-104، والاسم والمبلغ يتطابقان.', 'لا توجد ملاحظة، لكن فاتورة واحدة فقط لها الاسم نفسه والمبلغ نفسه.', 'فاتورتان متطابقتان تماماً. اختيار إحداهما تخمين، لذلك السؤال هو التصرف الصحيح.'],
    next: 'اللغز التالي',
    finish: 'شاهد النتيجة',
    score: 'نتيجتك',
    doneTitle: 'القاعدة: لا مطابقة بلا دليل.',
    doneText: 'هذه هي فكرة «دليل»، أحدث مشاريعي: يطابق ما يمكن إثباته، ويسأل حين لا يمكن.',
    again: 'العب من جديد',
    cta: 'افتح دليل',
    names: ['آمنة', 'عمر', 'محمد', 'مريم', 'حسن'],
  },
  skills: {
    eyebrow: '( 03 ) المهارات والخبرات',
    a: 'الأدوات التي أحوّل بها ',
    b: 'الأفكار',
    c: ' إلى واقع.',
    groups: ['لغات البرمجة', 'هندسة الحاسوب', 'الواجهة الأمامية', 'الخلفية', 'الجوال والذكاء الاصطناعي', 'الأدوات', 'التشغيل الآلي CNC'],
    hints: [
      'اللغات التي أفكر بها، من صفحات الويب إلى الذكاء الاصطناعي والبيانات.',
      'كيف تعمل الأجهزة من الداخل، فيعمل الكود بكفاءة.',
      'ما تراه وتلمسه: شاشات سريعة وسلسة وسهلة.',
      'المحرك الخفي: الخوادم والبيانات والقواعد التي تحفظ كل شيء.',
      'تطبيقات للهاتف ومساعدون أذكياء يفهمونك ويجيبون.',
      'ورشتي: كيف أحفظ عملي وأشاركه وأطلقه.',
      'كتابة كود يصنع قطعًا معدنية حقيقية على المخرطة.',
    ],
  },
  work: {
    illustration: 'رسم توضيحي · بيانات مصطنعة',
    eyebrow: '( 04 ) أعمال مختارة',
    a: 'منتجات ذكية، ',
    b: 'صُنعت لتُستخدم.',
    featured: '★ مميّز',
    live: 'عرض مباشر ↗',
    code: 'الشيفرة المصدرية',
    close: 'إغلاق',
    expand: 'فتح التفاصيل',
    items: [
      { plain: 'يتحقق أي دفعة سدّدت أي فاتورة، ويُريك السبب.', subtitle: 'مطابقة مالية بالدليل', description: 'يجيب عن سؤال واحد لكل دفعة: لأي فاتورة كانت؟ يطابق سجلات البنوك وEVC Plus وZaad فقط حين يستطيع إظهار الدليل، ويسألك عند الشك، وتبقى بياناتك على جهازك دون أي واجهة ذكاء اصطناعي خارجية. اختُبر على 500 شهر من بيانات مصطنعة: نحو 88% مطابقة، دون أي مطابقة خاطئة في المجموعة القياسية. وفي المجموعة الأصعب الأقرب للواقع: 3 مطابقات خاطئة.' },
      { plain: 'صوّر طعامك: الذكاء الاصطناعي يقدّر ما فيه ويساعدك على متابعة أهدافك.', subtitle: 'متتبّع التغذية الذكي', description: 'يحلّل Google Gemini 2.5 Flash صور الطعام، مع تتبّع للتغذية وأهداف بإنجازات وسلاسل التزام، واقتراحات ولوحة برسوم بيانية.' },
      { plain: 'تعلّم كلمات بلغة جديدة، استمع إليها، ثم اختبر نفسك.', subtitle: 'تعلّم اللغات', description: '20 لغة للاختيار. يجهّز Google Gemini الكلمات والأمثلة، فتسمع نطقها وتحلّ اختبارات قصيرة وتتقدّم في سلاسل الالتزام والمستويات.' },
      { plain: 'قل ما نوع التمرين الذي تريده: الذكاء الاصطناعي يكتب لك خطة يوماً بيوم.', subtitle: 'مخطِّط تمارين بالذكاء الاصطناعي', description: 'تختار مستواك وأنواع التمارين وعدد الأيام، فيكتب Google Gemini خطة التمرين، ويمكنك حفظها PDF.' },
    ],
  },
  journey: {
    eyebrow: '( 05 ) الخبرة والتعليم',
    a: '',
    b: 'المسيرة',
    c: ' حتى الآن.',
    items: [
      { period: '2023 — الآن', title: 'مطوّر ويب متكامل', place: 'عمل حر', hook: 'مشاريع حقيقية لأشخاص حقيقيين: منتجات يستخدمها الناس كل يوم.', text: 'أبني تطبيقات ويب حديثة باستخدام React وNext.js وTypeScript، مع تخصّص في دمج الذكاء الاصطناعي والتصميم المتجاوب للجوال أولاً.', points: ['أكثر من 10 مشاريع ناجحة', 'خبرة في دمج الذكاء الاصطناعي', 'تصميم متجاوب للجوال أولاً'] },
      { period: '2021 — صيف 2025', title: 'بكالوريوس هندسة الحاسوب', place: 'الجامعة', hook: 'أربع سنوات أفهم فيها كيف تعمل البرمجيات والآلات من الداخل.', text: 'درجة البكالوريوس مع تركيز على تطوير البرمجيات والذكاء الاصطناعي.', points: ['تطوير البرمجيات', 'أساسيات الذكاء الاصطناعي', 'تصميم الأنظمة'] },
    ],
  },
  contact: {
    eyebrow: '( 06 ) تواصل',
    intro: 'لديك فكرة أو مشكلة أو سؤال؟ قل مرحباً. رسالة قصيرة تكفي لنبدأ.',
    l1: 'لنبنِ معاً',
    l2: 'شيئاً رائعاً.',
    copy: 'نسخ البريد',
    copied: 'تم النسخ ✓',
    subject: 'استفسار عن مشروع',
    social: ['GitHub', 'LinkedIn', 'البريد', 'واتساب'],
    wa: 'تحدث معي عبر واتساب',
    waMsg: 'مرحباً علي، شاهدت موقعك الشخصي وأود التحدث معك عن مشروع.',
    marquee: ['قل مرحباً', 'متاح للمشاريع', 'ويب · ذكاء اصطناعي · بيانات'],
    top: 'العودة للأعلى ↑',
  },
}

const tr: Dict = {
  meta: {
    title: 'Ali Mahmoud Ali — Full-Stack & Yapay Zekâ Geliştirici',
    description: 'Ali Mahmoud Ali’nin portfolyosu — full-stack geliştirici ve yapay zekâ entegratörü.',
  },
  name: 'Ali Mahmoud Ali',
  role: 'Full-Stack & Yapay Zekâ Geliştirici',
  preloader: 'Portfolyo',
  nav: { focus: 'Odak', about: 'Hakkımda', skills: 'Yetenekler', work: 'Projeler', journey: 'Yolculuk', contact: 'İletişim', talk: 'Konuşalım', menu: 'Menü', close: 'Kapat', textSize: 'Yazı boyutu' },
  hero: {
    available: 'İş fırsatlarına açığım',
    l1: 'Merhaba, ben Ali.',
    l2: 'Anında tepki veren',
    l3: 'web ',
    accent: 'uygulamaları.',
    sub: 'Full-stack geliştirici. Fikirleri hızlı ve kullanımı kolay ürünlere dönüştürüyorum — biraz yapay zekâ büyüsüyle.',
    cta1: 'Çalışmalarım',
    cta2: 'İletişime geç',
    latest: 'Son projem',
  },
  about: {
    eyebrow: '( 01 ) Hakkımda',
    lead: 'Ben Ali, bilgisayar mühendisiyim. Işe yarayan şeyler yapar ve çalıştığını kanıtlarım.',
    doTitle: 'Ne yapıyorum, basitçe',
    does: [{ k: 'Uygulamalar ve siteler', v: 'İnsanların kolayca kullanabildiği şeyler: gördüğünüz ekrandan arkasındaki sunucuya kadar.' }, { k: 'Yapay zekâ yardımcıları', v: 'Gerçek işleri yapan ve nasıl karar verdiğini gösteren akıllı yardımcılar.' }, { k: 'Doğru, güvenli veri', v: 'Bilginin doğru ve korunmuş olmasını sağlarım.' }, { k: 'Makineler', v: 'Gerçek metal parça kesen CNC tezgâhlarını da programlayabilirim.' }],
    text: "Bilgisayar mühendisiyim ve talebin şu an en yüksek olduğu yerde çalışıyorum: gerçek iş yapan yapay zekâ, güvenilir veri, güvenli sistemler ve full-stack ürünler. Fiziksel parça üreten CNC tezgâhlarını da programlayabiliyorum. Gerçek beceriler, herkesin önünde kanıtlanmış.",
    demand: {
      title: "Talep şu an nerede",
      intro: "Şirketlerin neden ihtiyaç duyduğunu ve orada neler yaptığımı görmek için bir alan seç.",
      why: "Neden şimdi önemli",
      proof: "Ne yaptım",
      see: "Gör",
      note: "Dice, LinkedIn ve Dünya Ekonomik Forumu’nun 2026 işe alım raporlarına dayanır.",
      signals: { top: "En hızlı yükselen", big: "En çok ilan", steady: "Her zaman aranır", grow: "Büyüyor", rare: "Nadir bir karışım" },
      items: [
      { name: "Yapay Zekâ Ajanları", signal: "top", why: "Şirketler yapay zekâyı denemelerden gerçek günlük işe taşıyor. Yardımcıları kurabilen ve doğru davrandıklarını kontrol edebilen kişilere ihtiyaç var.", proof: "Her iddia için kanıtını gösteren ve emin olmadığında bir kişiye soran ajanlar ve MCP sunucuları." },
      { name: "Yapay Zekâ Güvenliği", signal: "top", why: "Bir yapay zekâ yardımcısının kullandığı her araç, hacklenmenin yeni bir yoludur. Yapay zekâ güvenliği en hızlı büyüyen işlerden biri.", proof: "685 test vakalı herkese açık bir sınav ve yalnızca kanıtlayabildiğini bildiren bir tarayıcı." },
      { name: "Veri Mühendisliği", signal: "steady", why: "Yapay zekâ projeleri çoğunlukla modelde değil dağınık veride tıkanır. Temiz ve güvenilir veri her zaman gerekir.", proof: "Daliil banka, mobil para ve fatura kayıtlarını eşleştirir. 500 sentetik aylık ödemeyle test edildi." },
      { name: "Full-Stack", signal: "big", why: "En çok açık pozisyon: ekranı, sunucuyu ve veritabanını kurabilen biri.", proof: "Ödeme aracından yapay zekâ beslenme takipçisine kadar dört canlı uygulama." },
      { name: "Fintech", signal: "grow", why: "Para daha hızlı hareket ediyor ve giderek daha dijital. Doğruluk ve net kanıt izi en önemlisi.", proof: "Daliil her eşleşmenin arkasındaki kanıtı gösterir ve veriyi cihazında tutar." },
      { name: "CNC ve Otomasyon", signal: "rare", why: "Fabrikalar hem kodu hem makineyi anlayan insanlara ihtiyaç duyuyor. Bu karışım nadirdir.", proof: "CNC torna tezgâhlarını programlarım (FANUC 18-T, Doosan Lynx): G-kod çevrimleri, diş açma ve teknik resim okuma." },
      ],
    },
    stats: ['Yıllık deneyim', 'Teknoloji', 'Yayında uygulama', 'Tamamlanan proje'],
    languages: 'Diller',
    languagesList: 'İngilizce · Arapça · Somalice · Türkçe',
    interests: 'İlgi alanları',
    interestList: ['Yapay Zekâ Ajanları', 'Fintech', 'Veri Mühendisliği', 'Açık Kaynak'],
    factsTitle: 'İşimin arkasındaki üç sayı',
    inShort: 'Kısacası',
    facts: [
      { label: 'güvenlik testi senaryosu', short: 'Güvenlik araçlarının gerçekten işe yarayıp yaramadığını denetler.', unit: '1 nokta = 1 test', story: 'Güvenlik araçlarının yapay zekâ eklentilerindeki bilinen açıkları gerçekten yakalayıp yakalamadığını ölçen herkese açık bir sınav hazırladım.' },
      { label: 'aylık sentetik ödeme verisi', short: 'Para aracını önce sahte verilerle denedim.', unit: '1 nokta = 1 ay', story: 'Daliil bunlarla test edildi. Standart sette hiçbir ödemeyi yanlış faturayla eşleştirmedi.' },
      { label: 'dilde çalışıyorum', short: 'Benimle kendi dilinizde konuşabilirsiniz.', unit: '1 nokta = 1 dil', story: 'İngilizce, Arapça, Somalice ve Türkçe — fikrinizi kendi cümlelerinizle anlatın.' },
    ],
  },
  ribbon: ['Yapay Zekâ Ajanları', 'Fintech', 'Veri Mühendisliği', 'Full-Stack', 'Yapay Zekâ Güvenliği', 'Çevrimdışı uygulamalar', 'Bilgisayar Mühendisliği', 'CNC İşleme'],
  focus: {
    eyebrow: '( 02 ) Odak 2027',
    a: 'Bir sonraki dönem için ',
    b: 'öğrendiklerim.',
    c: '',
    intro: 'Şu anda üretim yaptığım dört alan. Nasıl anlatılacağını siz seçin.',
    likeLabel: 'Şöyle düşünün',
    simple: 'Basit anlatım',
    tech: 'Geliştiriciler için',
    items: [
      { title: 'Yapay Zekâ Mühendisliği ve Ajanlar', like: 'Yaptığı her şeyin fişini gösteren bir yardımcı gibi.', simple: 'Sıkıcı işleri sizin yerinize yapan ve kontrol edebilmeniz için ne yaptığını gösteren yardımcılar.', tech: 'Doğrulamalı ajanlar ve MCP sunucuları; her iddiaya kanıt, son karar insanda.', link: 'Güvenlik tarayıcımı gör' },
      { title: 'Fintech', like: 'Her faturanın tam bir kez ödendiğini kontrol etmek gibi.', simple: 'Paranın tutması: hangi ödeme hangi faturayı kapattı.', tech: 'Banka dosyaları, mobil para ve faturalar arasında mutabakat; kesin tutarlar ve değişikliği belli eden kayıt.', link: 'Daliil’i dene' },
      { title: 'Veri Mühendisliği', like: 'Dağınık bir çekmeceyi etiketli kutulara ayırmak gibi.', simple: 'Dağınık dosyaları temiz ve güvenilir tablolara dönüştürmek.', tech: 'CSV, Excel, PDF ve SMS aktarımı; tekrarlanabilir veri hatları ve doğru cevabı bilinen karşılaştırma setleri.', link: 'Test setini gör' },
      { title: 'Full-Stack Ürünler', like: 'Tam bir restoran gibi: gördüğünüz menü ve arkasındaki mutfak.', simple: 'Uygulamanın tamamı: dokunduğunuz ekran ve arkasındaki her şey.', tech: 'Tip güvenli React ve Next.js arayüzleri, Node.js ve Python arka uçları; çok dilli ve mobil öncelikli.', link: 'Çalışmalarımı gör' },
    ],
  },
  story: {
    eyebrow: '( 02·5 ) Nasıl çalışırım',
    a: 'Yaparım. ',
    b: 'Bozmayı denerim.',
    c: ' Kanıtlarım.',
    replay: 'Tekrar oynat',
    illustration: 'Temsili görsel',
    scenes: [
      { n: '01 / Yap', a: 'Anında ', b: 'hissettiren siteler.', p: 'Hızlı açılan, dokunduğun anda yanıt veren sayfalar. Kimse beklemeyi sevmez.' },
      { n: '02 / Test', a: 'Sonra onları ', b: 'bozmaya çalışırım.', p: 'Bir şey yayına çıkmadan önce, dikkatsiz bir kullanıcının ya da kötü niyetli birinin yapacağı gibi saldırırım.' },
      { n: '03 / Kanıt', a: 'Kanıtsız ', b: 'hiçbir şey yayınlanmaz.', p: 'İddialar kontrol edebileceğin sayılarla gelir: herkese açık testler ve dürüst sonuçlar, yanlış olanlar dahil.' },
    ],
    race: ['Sıradan bir site', 'Benimki'],
    scan: { title: 'Bir yapay zekâ eklentisi taranıyor…', items: ['Gizli komutlar', 'Güvensiz dosya erişimi', 'Cihazdan çıkan veri'], ok: 'YAKALANDI' },
    proof: { cases: 'herkese açık test vakası', matched: 'Daliil testinde eşleşti', wrong: 'yanlış eşleşme, standart set' },
  },
  play: {
    eyebrow: 'Kendin dene',
    a: 'Parayı ',
    b: 'eşleştirebilir misin?',
    intro: 'Üç kısa bulmaca. Muhasebe bilgisi gerekmez. Tüm isim ve tutarlar uydurmadır.',
    round: 'Bulmaca',
    payment: 'Bir ödeme geldi',
    note: 'Not',
    noNote: 'not yok',
    question: 'Hangi faturayı kapatıyor?',
    ask: 'Emin değilim — bir insana sor',
    right: 'Doğru!',
    wrong: 'Tam değil.',
    why: ['Notta INV-104 yazıyor; isim ve tutar da uyuyor.', 'Not yok, ama hem ismi hem tutarı aynı olan tek bir fatura var.', 'İki fatura tamamen aynı görünüyor. Birini seçmek tahmin olur; doğrusu sormaktır.'],
    next: 'Sonraki bulmaca',
    finish: 'Sonucu gör',
    score: 'Puanın',
    doneTitle: 'Kural: kanıt yoksa eşleşme yok.',
    doneText: 'Son projem Daliil’in fikri bu: gösterilebileni eşleştir, gösterilemiyorsa sor.',
    again: 'Tekrar oyna',
    cta: 'Daliil’i aç',
    names: ['Amina', 'Ömer', 'Mehmet', 'Meryem', 'Hasan'],
  },
  skills: {
    eyebrow: '( 03 ) Yetenekler',
    a: 'Fikirleri ',
    b: 'hayata',
    c: ' geçirmek için kullandığım araçlar.',
    groups: ['Programlama', 'Bilgisayar Mühendisliği', 'Ön yüz', 'Arka yüz', 'Mobil ve Yapay Zekâ', 'Araçlar', 'CNC İşleme'],
    hints: [
      'Düşündüğüm diller: web sayfalarından yapay zekâya ve veriye.',
      'Bilgisayarların içte nasıl çalıştığı; kodum da buna göre verimli çalışsın.',
      'Gördüğün ve dokunduğun kısım: hızlı, akıcı ve kolay ekranlar.',
      'Görünmeyen motor: her şeyi güvende tutan sunucular, veri ve kurallar.',
      'Telefon uygulamaları ve seni anlayıp yanıt veren akıllı yardımcılar.',
      'Atölyem: işimi nasıl kaydettiğim, paylaştığım ve yayına aldığım.',
      'Tezgâhta gerçek metal parçalar üreten kodlar yazmak.',
    ],
  },
  work: {
    illustration: 'Temsili görsel · uydurma veri',
    eyebrow: '( 04 ) Seçilmiş işler',
    a: 'Akıllı ürünler, ',
    b: 'kullanılmak için üretildi.',
    featured: '★ Öne çıkan',
    live: 'Canlı demo ↗',
    code: 'Kaynak kod',
    close: 'Kapat',
    expand: 'Ayrıntıları aç',
    items: [
      { plain: 'Hangi ödemenin hangi faturayı kapattığını kontrol eder ve nedenini gösterir.', subtitle: 'Kanıta dayalı mutabakat', description: 'Her ödeme için tek soruyu yanıtlar: hangi faturaya aitti? Banka, EVC Plus ve Zaad kayıtlarını yalnızca kanıtını gösterebildiğinde eşleştirir, emin değilse sorar ve veriyi cihazınızda tutar; yapay zekâ API’si yoktur. 500 sentetik ayda test edildi: yaklaşık %88 eşleşme, standart sette hiç yanlış eşleşme yok. Daha zor ve gerçekçi sette: 3 yanlış eşleşme.' },
      { plain: 'Yemeğinin fotoğrafını çek: yapay zekâ içeriğini tahmin eder, hedeflerini takip etmene yardım eder.', subtitle: 'Yapay Zekâlı Beslenme Takibi', description: 'Google Gemini 2.5 Flash yemek fotoğraflarını analiz eder; beslenme takibi, başarımlı ve serili hedefler, öneriler ve grafikli bir panel sunar.' },
      { plain: 'Yeni bir dilde kelime öğren, dinle, sonra kendini sına.', subtitle: 'Dil Öğrenme', description: 'Seçebileceğin 20 dil. Google Gemini kelime ve örnekleri hazırlar; telaffuzu dinler, kısa testler çözer, seri ve seviyelerle ilerlersin.' },
      { plain: 'Nasıl bir antrenman istediğini söyle: yapay zekâ sana gün gün plan yazsın.', subtitle: 'Yapay zekâlı antrenman planlayıcı', description: 'Seviyeni, antrenman türlerini ve gün sayısını seçersin; Google Gemini antrenman planını yazar, PDF olarak kaydedebilirsin.' },
    ],
  },
  journey: {
    eyebrow: '( 05 ) Deneyim ve Eğitim',
    a: 'Şimdiye kadarki ',
    b: 'yolculuk',
    c: '.',
    items: [
      { period: '2023 — Şimdi', title: 'Full-Stack Geliştirici', place: 'Serbest', hook: 'Gerçek insanlar için gerçek projeler: her gün kullanılan ürünler.', text: 'React, Next.js ve TypeScript ile modern web uygulamaları geliştiriyorum. Yapay zekâ entegrasyonu ve mobil öncelikli responsive tasarımda uzmanlaştım.', points: ['10+ başarılı proje', 'Yapay zekâ / ML entegrasyonu', 'Mobil öncelikli responsive tasarım'] },
      { period: '2021 — Yaz 2025', title: 'Bilgisayar Mühendisliği Lisans', place: 'Üniversite', hook: 'Yazılımın ve makinelerin içte nasıl çalıştığını dört yıl boyunca öğrendim.', text: 'Yazılım geliştirme ve yapay zekâ odaklı lisans eğitimi.', points: ['Yazılım geliştirme', 'Yapay zekâ / ML temelleri', 'Sistem tasarımı'] },
    ],
  },
  contact: {
    eyebrow: '( 06 ) İletişim',
    intro: 'Bir fikrin, bir sorunun ya da sadece bir sorun var mı? Merhaba de. Kısa bir mesaj başlamak için yeter.',
    l1: 'Birlikte',
    l2: 'harika şeyler yapalım.',
    copy: 'E-postayı kopyala',
    copied: 'Kopyalandı ✓',
    subject: 'Proje talebi',
    social: ['GitHub', 'LinkedIn', 'E-posta', 'WhatsApp'],
    wa: 'WhatsApp’tan yaz',
    waMsg: 'Merhaba Ali, portfolyonu gördüm ve bir proje hakkında konuşmak istiyorum.',
    marquee: ['Merhaba de', 'Projelere açığım', 'Web · Yapay Zekâ · Veri'],
    top: 'Yukarı çık ↑',
  },
}

const so: Dict = {
  meta: {
    title: 'Ali Mahmoud Ali — Horumariye Full-Stack iyo AI',
    description: 'Boggga shakhsiga ah ee Ali Mahmoud Ali — horumariye full-stack ah oo isku xira AI.',
  },
  name: 'Ali Mahmoud Ali',
  role: 'Horumariye Full-Stack iyo AI',
  preloader: 'Boggga Shaqada',
  nav: { focus: 'Diiradda', about: 'Ku saabsan', skills: 'Xirfado', work: 'Shaqooyin', journey: 'Safarka', contact: 'La xiriir', talk: 'Aan hadalno', menu: 'Menu', close: 'Xir', textSize: 'Cabbirka qoraalka' },
  hero: {
    available: 'Shaqo ayaan diyaar u ahay',
    l1: 'Salaan, waxaan ahay Ali.',
    l2: 'Apps web ah oo',
    l3: 'si ',
    accent: 'degdeg ah.',
    sub: 'Horumariye full-stack ah. Fikradaha waxaan u rogaa alaab dhaqso badan oo fudud in la isticmaalo — iyadoo AI lagu daray.',
    cta1: 'Arag shaqadayda',
    cta2: 'La xiriir',
    latest: 'Mashruuca ugu dambeeyay',
  },
  about: {
    eyebrow: '( 01 ) Ku saabsan',
    lead: 'Waxaan ahay Ali, injineer kombuyuutar. Waxaan dhistaa waxyaabo faa’iido leh, waanan caddeeyaa inay shaqeeyaan.',
    doTitle: 'Maxaan sameeyaa, si fudud',
    does: [{ k: 'Apps iyo websaydhyo', v: 'Waxyaabo dadku si fudud u isticmaali karaan, shaashadda aad aragto ilaa server-ka gadaasheeda.' }, { k: 'Caawiyayaal AI ah', v: 'Caawiyayaal caqli leh oo shaqo dhab ah qabta oo muujiya sida ay go’aan u gaareen.' }, { k: 'Xog sax ah oo ammaan ah', v: 'Waxaan hubiyaa in macluumaadku sax yahay oo la ilaaliyo.' }, { k: 'Mashiinno', v: 'Waxaan sidoo kale barnaamijin karaa mashiinnada CNC ee jarjara qaybaha bir ee dhabta ah.' }],
    text: "Waxaan ahay injineer kombuyuutar, waxaanan ka shaqeeyaa halka baahidu hadda ugu badan tahay: AI shaqo dhab ah qabta, xog la isku halleyn karo, nidaamyo ammaan ah iyo alaab full-stack ah. Waxaan sidoo kale barnaamijin karaa mashiinnada CNC ee soo saara qaybaha dhabta ah. Xirfado dhab ah, la caddeeyay.",
    demand: {
      title: "Halka baahidu hadda ku badan tahay",
      intro: "Dooro qayb si aad u aragto sababta shirkaduhu ugu baahan yihiin iyo waxa aan halkaas ka dhisay.",
      why: "Sababta muhiimka u ah hadda",
      proof: "Waxa aan dhisay",
      see: "Arag",
      note: "Waxay ku salaysan tahay warbixinnada shaqaaleysiinta 2026 ee Dice, LinkedIn iyo Ururka Dhaqaalaha Adduunka.",
      signals: { top: "Kan ugu dhaqsaha badan kobcaya", big: "Shaqooyinka ugu badan", steady: "Had iyo jeer la rabo", grow: "Wuu kobcayaa", rare: "Isku-dhaf naadir ah" },
      items: [
      { name: "Wakiillada AI", signal: "top", why: "Shirkaduhu waxay AI ka rarayaan tijaabooyin una wareejinayaan shaqo maalinle ah. Waxay u baahan yihiin dad dhisi kara caawiyayaal oo hubin kara inay si sax ah u shaqeeyaan.", proof: "Wakiillo iyo serfarrada MCP oo muujiya caddaynta sheegasho kasta, una weydiiya qof marka aysan hubin." },
      { name: "Amniga AI", signal: "top", why: "Qalab kasta oo caawiye AI isticmaalo waa albaab cusub oo la jabsan karo. Amniga AI waa mid ka mid ah shaqooyinka ugu dhaqsaha badan kobcaya.", proof: "Imtixaan guud oo 685 kiis ah, iyo baare sheega kaliya waxa uu caddayn karo." },
      { name: "Injineerinka Xogta", signal: "steady", why: "Mashaariicda AI badanaa waxay ku istaagaan xog qas ah, ma aha moodelka. Xog nadiif ah oo la aamini karo had iyo jeer waa la rabaa.", proof: "Daliil wuxuu isku waafajiyaa diiwaannada bangiga, lacagta moobaylka iyo qaansheegyada. Waxaa lagu tijaabiyay 500 bilood oo lacag bixin ah oo loo sameeyay." },
      { name: "Full-Stack", signal: "big", why: "Tirada ugu badan ee shaqooyinka furan: qof dhisi kara shaashadda, serfarka iyo kaydka xogta.", proof: "Afar abka oo nool, laga bilaabo qalab lacag bixin ilaa kormeeraha cuntada ee AI." },
      { name: "Fintech", signal: "grow", why: "Lacagtu way dhaqso u socotaa waxaana badanaa digital ah. Saxnaanta iyo raad caddayn cad ayaa ugu muhiimsan.", proof: "Daliil wuxuu muujiyaa caddaynta ka dambeysa isku-xirid kasta wuxuuna xogta ku hayaa qalabkaaga." },
      { name: "CNC & Otomaatig", signal: "rare", why: "Warshaduhu waxay u baahan yihiin dad fahmaya koodka iyo mashiinka labadaba. Isku-dhafkaas waa naadir.", proof: "Waxaan barnaamijiyaa mashiinnada CNC lathe (FANUC 18-T, Doosan Lynx): wareegyada G-code, foosadaynta iyo akhrinta sawirrada farsamada." },
      ],
    },
    stats: ['Sano khibrad', 'Tignoolajiyo', 'Apps nool', 'Mashaariic la dhammeeyay'],
    languages: 'Luuqado',
    languagesList: 'Ingiriis · Carabi · Soomaali · Turki',
    interests: 'Xiisaha',
    interestList: ['Wakiillada AI', 'Fintech', 'Injineerinka Xogta', 'Isha Furan'],
    factsTitle: 'Saddex tiro oo shaqadayda ka dambeeya',
    inShort: 'Si kooban',
    facts: [
      { label: 'xaaladood oo tijaabo amni ah', short: 'Waxay hubisaa in qalabka amnigu dhab u shaqeeyaan.', unit: '1 dhibic = 1 tijaabo', story: 'Waxaan dhisay imtixaan furan oo eega in qalabka amnigu dhab ahaan qabtaan daldaloolada la yaqaan ee ku jira waxyaabaha lagu daro AI.' },
      { label: 'bilood oo lacag-bixinno la sameeyay', short: 'Qalabka lacagta waxaan marka hore ku tijaabiyay xog been ah.', unit: '1 dhibic = 1 bil', story: 'Daliil ayaa lagu tijaabiyay. Qaybta caadiga ah lacagna qaansheegad khalad ah kuma xirin.' },
      { label: 'luuqadood oo aan ku shaqeeyo', short: 'Waad kala hadli kartaa luuqaddaada.', unit: '1 dhibic = 1 luuqad', story: 'Ingiriis, Carabi, Soomaali iyo Turki — fikraddaada ku sharax luuqaddaada.' },
    ],
  },
  ribbon: ['Wakiillada AI', 'Fintech', 'Injineerinka Xogta', 'Full-Stack', 'Amniga AI', 'Apps internet la’aan ah', 'Injineernimada Kombuyuutarka', 'Mashiinka CNC'],
  focus: {
    eyebrow: '( 02 ) Diiradda 2027',
    a: 'Xirfadaha aan u barto ',
    b: 'waxa soo socda.',
    c: '',
    intro: 'Afar qaybood oo aan hadda wax ka dhisayo. Dooro sida laguugu sharxayo.',
    likeLabel: 'U fikir sidan',
    simple: 'Erayo fudud',
    tech: 'Horumariyayaasha',
    items: [
      { title: 'Injineerinka AI iyo Wakiillada', like: 'Sida caawiye wax kasta rasiidh ka tusa.', simple: 'Caawiyayaal kuu qabta hawlaha daalka badan, kuna tusa waxay qabteen si aad u hubiso.', tech: 'Wakiillo iyo server-yada MCP oo leh xaqiijin, caddayn sheegasho kasta, qofkuna go’aanka leh.', link: 'Eeg qalabka baaritaanka amniga' },
      { title: 'Fintech', like: 'Sida hubinta in biil kasta mar keliya la bixiyay.', simple: 'In lacagtu isu dheelli tirto: lacagtee ayaa bixisay qaansheegtee.', tech: 'Isu-aadinta faylasha bangiga, lacagta mobilka iyo qaansheegadaha, tiro sax ah iyo diiwaan muujiya wax-ka-beddel.', link: 'Tijaabi Daliil' },
      { title: 'Injineerinka Xogta', like: 'Sida habaynta khaanad qasan oo sanduuqyo calaamadaysan ku xusha.', simple: 'Faylal isku qasan oo loo rogo shaxo nadiif ah oo la aamini karo.', tech: 'Soo gelinta CSV, Excel, PDF iyo SMS; habab dib loo celin karo iyo tijaabooyin jawaabtooda la yaqaan.', link: 'Eeg tijaabada' },
      { title: 'Alaab Full-Stack ah', like: 'Sida makhaayad dhan: liiska aad aragto iyo jikada gadaasheeda.', simple: 'App-ka oo dhan: waxa aad taabato iyo wax kasta oo ka dambeeya.', tech: 'Wejiyo React iyo Next.js ah, gadaal Node.js iyo Python ah, luuqado badan, mobilka marka hore.', link: 'Arag shaqadayda' },
    ],
  },
  story: {
    eyebrow: '( 02·5 ) Sida aan u shaqeeyo',
    a: 'Waan dhisaa. ',
    b: 'Waan jebiyaa.',
    c: ' Waan caddeeyaa.',
    replay: 'Dib u ciyaar',
    illustration: 'Sawir tusaale ah',
    scenes: [
      { n: '01 / Dhis', a: 'Mareego ', b: 'degdeg u dhaqma.', p: 'Bogag si degdeg ah u furma oo markaad taabato kuu jawaaba. Qofna ma jecla sugitaanka.' },
      { n: '02 / Tijaabi', a: 'Kadibna waxaan isku dayaa inaan ', b: 'jebiyo.', p: 'Intaan wax la bixin, waxaan ku weeraraa sida isticmaale dayac leh ama qof xumaan rabaa u sameeyo.' },
      { n: '03 / Caddee', a: 'Wax lagu bixiyo ', b: "caddayn la'aan.", p: 'Sheegasho kasta waxay la socotaa tirooyin aad hubin karto: tijaabooyin guud iyo natiijooyin run ah, xataa kuwa khaldan.' },
    ],
    race: ['Mareeg caadi ah', 'Kaygu'],
    scan: { title: 'Waa la baarayaa qalab AI ah…', items: ['Amarro qarsoon', 'Marin ammaan darro faylasha', 'Xog ka baxaysa qalabka'], ok: 'LA ARKAY' },
    proof: { cases: 'kiis tijaabo oo guud', matched: 'la isku waafajiyay tijaabada Daliil', wrong: 'isku-xirid khaldan, xaddiga caadiga ah' },
  },
  play: {
    eyebrow: 'Adigu tijaabi',
    a: 'Ma isu aadin kartaa ',
    b: 'lacagta?',
    intro: 'Saddex halxiraale oo gaaban. Xisaabaad looma baahna. Magacyada iyo lacagaha oo dhan waa la sameeyay.',
    round: 'Halxiraale',
    payment: 'Lacag ayaa timid',
    note: 'Qoraal',
    noNote: 'qoraal ma leh',
    question: 'Qaansheegtee ayay bixinaysaa?',
    ask: 'Ma hubo — qof weydii',
    right: 'Sax!',
    wrong: 'Maaha sidaas.',
    why: ['Qoraalku wuxuu sheegayaa INV-104, magaca iyo lacagtuna way is waafaqsan yihiin.', 'Qoraal ma jiro, laakiin hal qaansheegad oo keliya ayaa leh isla magaca iyo isla lacagta.', 'Laba qaansheegad ayaa si buuxda isu eg. Mid doorasho waa mala-awaal, markaa weydiinta ayaa saxan.'],
    next: 'Halxiraalaha xiga',
    finish: 'Arag natiijada',
    score: 'Dhibcahaaga',
    doneTitle: 'Xeerka: caddayn la’aan, isu-aadin ma jirto.',
    doneText: 'Taasi waa fikradda Daliil, mashruuceygii ugu dambeeyay: aadi waxa la caddayn karo, weydiina marka aan la karin.',
    again: 'Mar kale ciyaar',
    cta: 'Fur Daliil',
    names: ['Aamina', 'Cumar', 'Mehmet', 'Maryan', 'Xasan'],
  },
  skills: {
    eyebrow: '( 03 ) Xirfado & Khibrad',
    a: 'Qalabka aan u isticmaalo inaan ',
    b: 'fikradaha',
    c: ' nolosha u soo celiyo.',
    groups: ['Barnaamijyo', 'Injineernimada Kombuyuutarka', 'Frontend', 'Backend', 'Mobile & AI', 'Qalab', 'Mashiinka CNC'],
    hints: [
      'Luuqadaha aan ku fikiro: bogagga web-ka ilaa AI iyo xogta.',
      'Sida kombuyuutarku dhabta ugu shaqeeyo, si koodkaagu si wanaagsan u shaqeeyo.',
      'Waxa aad aragto oo taabato: shaashado degdeg ah, siman oo fudud.',
      'Mishiinka qarsoon: server-ada, xogta iyo xeerarka wax walba ammaan u haya.',
      'Apps-ka telefoonka iyo caawiyayaal caqli leh oo fahma oo jawaabaya.',
      'Shaqadayda: sida aan u kaydiyo, u wadaago oo u daabco.',
      'Koodh qoraal oo soo saara qaybo bir dhab ah oo lathe ah.',
    ],
  },
  work: {
    illustration: 'Sawir tusaale ah · xog la sameeyay',
    eyebrow: '( 04 ) Shaqooyin la doortay',
    a: 'Alaab caqli badan, ',
    b: 'loo dhisay in la isticmaalo.',
    featured: '★ Gaar ah',
    live: 'Tijaabo toos ah ↗',
    code: 'Koodhka isha',
    close: 'Xir',
    expand: 'Fur faahfaahinta',
    items: [
      { plain: 'Wuxuu hubiyaa lacagtee ayaa bixisay qaansheegtee — wuuna kuu tusaa sababta.', subtitle: 'Isku-aadin caddayn leh', description: 'Wuxuu ka jawaabaa hal su’aal lacag-bixin kasta: qaansheegtee ayay ahayd? Diiwaannada bangiga, EVC Plus iyo Zaad wuxuu isku aadiyaa oo keliya marka uu caddayn tusi karo, marka uu shakiyo wuu ku weydiiyaa, xogtuna waxay ku sii jirtaa qalabkaaga — AI API ma jiro. Waxaa lagu tijaabiyay 500 bilood oo xog la sameeyay: qiyaastii 88% la aadiyay, wax khalad ah kama jirin qaybta caadiga ah. Qaybta ka adag ee xaqiiqada u dhow: 3 isu-aadin khaldan.' },
      { plain: 'Cuntadaada sawir: AI ayaa qiyaasa waxa ku jira, kaana caawiya inaad la socoto yoolalkaaga.', subtitle: 'La-socodka Nafaqada ee AI', description: 'Google Gemini 2.5 Flash ayaa falanqeeya sawirrada cuntada, leh la-socodka nafaqada, yoolal leh guulo iyo xariijimo, talooyin iyo dashboard jaantusyo leh.' },
      { plain: 'Erayo ka baro luuqad cusub, dhegayso, kadibna is tijaabi.', subtitle: 'Barashada Luuqadaha', description: '20 luuqadood oo aad ka dooran karto. Google Gemini ayaa diyaariya erayada iyo tusaalooyinka; waad maqlaysaa dhawaaqa, waxaad gashaa imtixaanno gaaban, waxaadna ku horumartaa xariijimo iyo heerar.' },
      { plain: 'Sheeg layliga aad rabto: AI ayaa kuu qoraya qorshe maalin-maalin ah.', subtitle: 'Qorsheeyaha layliga ee AI', description: 'Waxaad dooranaysaa heerkaaga, noocyada layliga iyo tirada maalmaha; Google Gemini ayaa qora qorshaha, waxaadna u kaydin kartaa PDF.' },
    ],
  },
  journey: {
    eyebrow: '( 05 ) Khibrad & Waxbarasho',
    a: 'Safarka ',
    b: 'ilaa hadda',
    c: '.',
    items: [
      { period: '2023 — Hadda', title: 'Horumariye Full-Stack', place: 'Madax-bannaan', hook: 'Mashaariic dhab ah oo dadka dhabta ah, alaab dadku maalin walba isticmaalaan.', text: 'Waxaan dhisaa codsiyo web casri ah anigoo adeegsanaya React, Next.js iyo TypeScript. Waxaan ku takhasusay isku xirka AI iyo naqshad mobile-first ah.', points: ['10+ mashruuc oo guul leh', 'Khibrad isku xirka AI / ML', 'Naqshad mobile-first ah'] },
      { period: '2021 — Xagaagii 2025', title: 'B.Sc. Injineerinka Kombiyuutarka', place: 'Jaamacad', hook: 'Afar sano oo aan ku baranayay sida software-ka iyo mashiinnadu dhabta ugu shaqeeyaan.', text: 'Shahaado koowaad oo ku saleysan horumarinta software-ka iyo sirdoonka macmalka ah.', points: ['Horumarinta software-ka', 'Aasaaska AI / ML', 'Naqshadaynta nidaamka'] },
    ],
  },
  contact: {
    eyebrow: '( 06 ) La xiriir',
    intro: 'Fikrad, dhibaato ama su’aal ayaad leedahay? Salaan dir. Fariin gaaban ayaa ku filan inaan bilowno.',
    l1: 'Aan wada dhisno',
    l2: 'wax weyn.',
    copy: 'Koobi iimaylka',
    copied: 'La koobiyeeyay ✓',
    subject: 'Codsi mashruuc',
    social: ['GitHub', 'LinkedIn', 'Iimayl', 'WhatsApp'],
    wa: 'Igu soo qor WhatsApp',
    waMsg: 'Salaan Ali, boggaaga ayaan arkay waxaanan jeclaan lahaa inaan kula hadlo mashruuc.',
    marquee: ['Salaan', 'Diyaar u ah mashaariic', 'Web · AI · Xogta'],
    top: 'Kor u noqo ↑',
  },
}

const dicts: Record<Lang, Dict> = { en, ar, tr, so }

/** Pick the best supported language: saved choice first, then the device's preferred-language list. */
export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem('lang') as Lang | null
    if (saved && saved in dicts) return saved
  } catch {}
  const prefs = typeof navigator !== 'undefined' ? [...(navigator.languages ?? []), navigator.language] : []
  for (const p of prefs) {
    const base = (p || '').toLowerCase().split('-')[0]
    if (base in dicts) return base as Lang
  }
  return 'en'
}

type Ctx = { lang: Lang; t: Dict; dir: 'ltr' | 'rtl'; setLang: (l: Lang) => void; auto: boolean }
const I18n = createContext<Ctx>({ lang: 'en', t: en, dir: 'ltr', setLang: () => {}, auto: true })
export const useI18n = () => useContext(I18n)

export function LangProvider({ children }: { children: ReactNode }) {
  // Server + first client render use English (hydration-safe); the device language is applied right after mount.
  const [lang, setLangState] = useState<Lang>('en')
  const [auto, setAuto] = useState(true)
  const [resolved, setResolved] = useState(false)

  useEffect(() => {
    setLangState(detectLang())
    setResolved(true)
    try {
      setAuto(!localStorage.getItem('lang'))
    } catch {}
  }, [])

  const dir = LANGS.find((l) => l.code === lang)!.dir
  useEffect(() => {
    if (!resolved) return
    const root = document.documentElement
    root.lang = lang
    root.dir = dir
    if (lang === 'ar' && !document.getElementById('ar-fonts')) {
      const l = document.createElement('link')
      l.id = 'ar-fonts'
      l.rel = 'stylesheet'
      l.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap'
      document.head.appendChild(l)
    }
    document.title = dicts[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', dicts[lang].meta.description)
  }, [lang, dir, resolved])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    setAuto(false)
    try {
      localStorage.setItem('lang', l)
    } catch {}
  }, [])

  const value = useMemo(() => ({ lang, t: dicts[lang], dir, setLang, auto }), [lang, dir, setLang, auto])
  return <I18n.Provider value={value}>{children}</I18n.Provider>
}
