export interface Signal {
  id: number;
  category: string;
  categoryEnglish: string;
  title: string;
  paragraphs: string[];
  attributes: {
    cosmicFrequency: string; // e.g., "7.83 Hz"
    synchronicity: string;    // e.g., "88%"
    resonanceType: string;    // e.g., "Alpha Wave"
  };
  glowColor: string; // tailwind dynamic shadow color or glow class
  textColor: string; // color text for headers
  borderColor: string;
}

export const SIGNALS_POOL: Signal[] = [
  {
    id: 1,
    category: "ذهن‌آگاهی & تمرکز",
    categoryEnglish: "Mindfulness & Focus",
    title: "فرکانسِ سکوتِ فعال",
    paragraphs: [
      "امروز سیگنال تو در پهنای باند همگرایی قرار دارد. زیاده‌روی در پردازش افکار، نویزهایی تولید می‌کند که پتانسیل واقعی تو را پنهان می‌سازند. گاهی بزرگ‌ترین کارهایی که باید انجام دهی، کارهایی هستند که عمداً انجام نمی‌دهی. اجازه بده طوفان ذهنی فروبنشیند.",
      "بین محرک بیرونی و پاسخ درونی تو، فضایی خالی وجود دارد؛ در آن فضا، آزادی انتخاب تو نهفته است. امروز روی تنفس‌های آگاهانه تمرکز کن و به جای واکنش سریع، ناظرِ صبورِ جریان‌های اطرافت باش. پاسخ واقعی در سکوت نهفته است."
    ],
    attributes: {
      cosmicFrequency: "432 Hz",
      synchronicity: "94%",
      resonanceType: "Alpha State"
    },
    glowColor: "rgba(168, 85, 247, 0.4)", // purple
    textColor: "text-purple-400",
    borderColor: "border-purple-500/30"
  },
  {
    id: 2,
    category: "تحول & شجاعت",
    categoryEnglish: "Transformation & Courage",
    title: "شکستنِ کدهای تکراری",
    paragraphs: [
      "سیگنال امروز از تو می‌خواهد که از تکرار الگوهای قدیمی خودداری کنی. ذهن تمایل دارد در دایره امن رفتارهای گذشته بماند، حتی اگر آن الگوها دیگر کارساز نباشند. امروز یک واکنش متفاوت، یک کلام متفاوت و یک گام جسورانه متفاوت بردار.",
      "تغییراتی که منتظرشان هستی با تکرار کدهای دیروز رخ نمی‌دهند. یک نوآوری کوچک در روتین روزانه‌ات ایجاد کن. هر انتخاب کوچک جدید، سیستم فرکانسی تو را ریست کرده و دریچه‌هایی نو به سوی فرصت‌ها می‌گشاید."
    ],
    attributes: {
      cosmicFrequency: "528 Hz",
      synchronicity: "91%",
      resonanceType: "Action Phase"
    },
    glowColor: "rgba(59, 130, 246, 0.4)", // blue
    textColor: "text-blue-400",
    borderColor: "border-blue-500/30"
  },
  {
    id: 3,
    category: "خلاقیت & نوآوری",
    categoryEnglish: "Creativity & Flow",
    title: "پدیدار شدنِ ایده از هیچی",
    paragraphs: [
      "موج فکری امروزت دارای بار الکتریکی خلاقیت است. ایده‌های ناب هرگز از تفکر سخت و مداوم به دست نمی‌آیند؛ آن‌ها زمانی ظاهر می‌شوند که به ذهن مجالِ خالی بودن می‌دهی. هنگام قدم زدن، نوشیدن قهوه یا تماشای آسمان، چشم به راه بارقه الهام باش.",
      "امروز دفتری همراهت داشته باش تا کوچک‌ترین و عجیب‌ترین الهام‌هایی که به ذهنت خطور می‌کنند را یادداشت کنی. جرقه‌های کوچک خلاقیت که بی‌اهمیت جلوه می‌کنند، بذرهای تحول‌های بزرگِ فردا هستند."
    ],
    attributes: {
      cosmicFrequency: "7.83 Hz",
      synchronicity: "87%",
      resonanceType: "Theta Flow"
    },
    glowColor: "rgba(234, 179, 8, 0.4)", // amber
    textColor: "text-amber-400",
    borderColor: "border-amber-500/30"
  },
  {
    id: 4,
    category: "پذیرش & رهایی",
    categoryEnglish: "Acceptance & Release",
    title: "جریان داشتن در مسیرِ آب",
    paragraphs: [
      "مقاومت در برابر آنچه فراتر از کنترل توست، تنها انرژی حیاتی‌ات را هدر می‌دهد. سیگنال فعلی نشان‌دهنده لزوم هم‌راستایی با جریان طبیعی زندگی است. برگ خشکی که روی آب شناور است تلاش نمی‌کند جهت رودخانه را تغییر دهد، اما به مقصد می‌رسد.",
      "فشاری که در عضلاتت یا اعماق افکارت حس می‌کنی را با رها کردن فرضیه‌ها سبک کن. رها کردن به معنای تسلیم شدن یا باختن نیست؛ بلکه به رسمیت شناختنِ خردی برتر در زمان‌بندی هستی است. نفس عمیقی بکش و بگذار برود."
    ],
    attributes: {
      cosmicFrequency: "396 Hz",
      synchronicity: "96%",
      resonanceType: "Beta Balance"
    },
    glowColor: "rgba(16, 185, 129, 0.4)", // emerald
    textColor: "text-emerald-400",
    borderColor: "border-emerald-500/30"
  },
  {
    id: 5,
    category: "ارتباط & شفقت",
    categoryEnglish: "Connection & Resonance",
    title: "انعکاسِ زیبای حضور",
    paragraphs: [
      "سیگنال تو روی طول‌موج شفقت و تابش قرار دارد. هر کلمه و حرکتی که امروز انجام می‌دهی مانند سنگی است که در برکه‌ای آرام پرتاب می‌شود؛ موج‌های ناشی از آن دورتر از آنچه ببینی سفر خواهند کرد. توجه و مهربانیِ بی‌دریغ تو یک درمان است.",
      "امروز در مکالماتت کاملاً حضور داشته باش، با تمام وجود بشنو و نگاهی حامیانه داشته باش. کلمات محترمانه و لحن ملایم تو پُلی نامرئی بین دل‌ها می‌سازد که فرکانس محیط زندگی‌ات را تا چندین درجه ارتقا می‌دهد."
    ],
    attributes: {
      cosmicFrequency: "639 Hz",
      synchronicity: "99%",
      resonanceType: "Heart Sync"
    },
    glowColor: "rgba(244, 114, 182, 0.4)", // pink
    textColor: "text-pink-400",
    borderColor: "border-pink-500/30"
  },
  {
    id: 6,
    category: "رشد & صبر",
    categoryEnglish: "Growth & Path",
    title: "رشدِ مخفی زیرِ خاکسترهای سرد",
    paragraphs: [
      "گاهی به نظر می‌رسد هیچ چیز به جلو حرکت نمی‌کند، اما ریشه‌های عمیق درخت در دل زمستان رشد می‌کنند، نه بهار. سیگنال امروز به تو یادآوری می‌کند که رشد واقعی بیشتر اوقات نامرئی و بی‌سر‌و‌صدا اتفاق می‌افتد. ناامید نشو.",
      "تداوم کارهای ریز و روزمره، پِیِ ساختمان آینده توست. صبور بودن یک واکنش منفعلانه نیست؛ بلکه پذیرش آگاهانه‌ای است که می‌داند هر دانه برای جوانه زدن نیاز به زمان تاریکی دارد. به مسیر و ریتمِ درونی خودت ایمان داشته باش."
    ],
    attributes: {
      cosmicFrequency: "285 Hz",
      synchronicity: "85%",
      resonanceType: "Delta Deep"
    },
    glowColor: "rgba(20, 184, 166, 0.4)", // teal
    textColor: "text-teal-400",
    borderColor: "border-teal-500/30"
  },
  {
    id: 7,
    category: "خرد درون & کشف",
    categoryEnglish: "Intuition & Wisdom",
    title: "قطب‌نمای خاموشِ غریزه",
    paragraphs: [
      "داده‌های فراوان و تحلیل‌های منطقی گاهی مانع شنیدنِ صدای ضعیف اما دقیق شهود و غریزه‌ات می‌شوند. سیگنال تو در کانالِ حس‌های مبهم اما راستین متمرکز شده است. اگر کاری در عمق قلبت احساس نادرستی به تو می‌دهد، دست نگه دار.",
      "امروز در تصمیم‌گیری‌هایت، چند ثانیه اول چشمانت را ببند و به اولین پاسخی که از دلت بیرون می‌آید گوش بده. بدن تو خردی ذخیره شده دارد که سریع‌تر از افکار آگاهانه‌ات واقعیت‌ها را رمزگشایی می‌کند. به شهودت اعتماد کن."
    ],
    attributes: {
      cosmicFrequency: "852 Hz",
      synchronicity: "92%",
      resonanceType: "Insight Gaze"
    },
    glowColor: "rgba(139, 92, 246, 0.4)", // indigo
    textColor: "text-indigo-400",
    borderColor: "border-indigo-500/30"
  },
  {
    id: 8,
    category: "قدرت شخصی",
    categoryEnglish: "Inner Power",
    title: "استقلالِ فرکانسی",
    paragraphs: [
      "سیگنال تو بر قدرت حاکمیت شخصی دلالت دارد. وقتی واکنش‌هایت را به رفتار دیگران یا شرایط بیرونی گره می‌زنی، کنترل فرکانس خود را به آن‌ها واگذار کرده‌ای. امروز تو تعیین‌کننده اتمسفر پیرامونت هستی، نه منعکس‌کننده آن.",
      "با قدرت در برابر اصرارها و هیجانات کاذبِ اطرافت بایست. تو یک آهنربای قدرتمند هستی، نه یک تکه آهنِ معمولی. مرکز ثقل آرامش درونی‌ات را حفظ کن تا ببینی چگونه جریانات بیرونی به تدریج خود را با ثباتِ تو هماهنگ می‌کنند."
    ],
    attributes: {
      cosmicFrequency: "741 Hz",
      synchronicity: "89%",
      resonanceType: "Core Resonance"
    },
    glowColor: "rgba(249, 115, 22, 0.4)", // orange
    textColor: "text-orange-400",
    borderColor: "border-orange-500/30"
  },
  {
    id: 9,
    category: "قدردانی & بازتاب",
    categoryEnglish: "Gratitude & Echo",
    title: "رصدِ زیبایی‌های پنهان",
    paragraphs: [
      "مغز ما به شکل تکاملی سیم‌کشی شده تا خطرات و کمبودها را شکار کند؛ اما امروز، سیگنال تو خواستار تمرین وارونه‌سازی است. عمداً جزئیات کوچک، ظریف و زیبای هدیه‌داده‌شده زندگی امروز را هدف بگیر؛ یک لبخند، نور روی دیوار، یا نوشیدنِ گوارای آب.",
      "قدردانی یک تعارف اخلاقی نیست، بلکه یک دگرگونی بیوشیمیایی است که با ترشح هورمون‌های لذت غوغا به پا می‌کند. وقتی روی دارایی‌هایت زوم می‌کنی، کائنات نیز فرکانس‌های موافق بیشتری را به سوی مدار زندگی‌ات ارسال می‌کند."
    ],
    attributes: {
      cosmicFrequency: "528 Hz",
      synchronicity: "95%",
      resonanceType: "Vibe Shift"
    },
    glowColor: "rgba(236, 72, 153, 0.4)", // pink
    textColor: "text-pink-400",
    borderColor: "border-pink-500/30"
  },
  {
    id: 10,
    category: "پویایی & حرکت",
    categoryEnglish: "Action & Momentum",
    title: "کشش غلبه بر اینرسی",
    paragraphs: [
      "روزهای سخت به ما حس ایستایی طولانی می‌دهند، اما اینرسی تنها با ضربه‌ای سبک کشته می‌شود. فرکانس کنونی تو آماده جهش است. نیازی نیست یک پروژه بزرگ را تمام کنی؛ کافی است همین ثانیه فقط پنج دقیقه کار کوچکی را آغاز کنی.",
      "شروع کردن سخت‌ترین گام است؛ به محض برداشتن گام اول، قوانین فیزیک کیهان به کمکت می‌آیند و شتابِ حرکت تو را دوچندان می‌کنند. موتور محرک زندگی‌ات را با یک عمل کوچک اما هدفمند روشن کن."
    ],
    attributes: {
      cosmicFrequency: "111 Hz",
      synchronicity: "93%",
      resonanceType: "Spark Phase"
    },
    glowColor: "rgba(6, 182, 212, 0.4)", // cyan
    textColor: "text-cyan-400",
    borderColor: "border-cyan-500/30"
  }
];

export interface DailyVibesStats {
  signalsTransmitted: number;
  cosmicVibe: string;
  astralAlignment: string;
  integrityLevel: string;
}

export function getRandomSignalList(): Signal[] {
  return SIGNALS_POOL;
}

export function getSignalById(id: number): Signal | undefined {
  return SIGNALS_POOL.find(s => s.id === id);
}
