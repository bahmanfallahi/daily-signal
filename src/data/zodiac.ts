export interface MonthProfile {
  id: number;
  name: string;
  english: string;
  element: string;
  elementEnglish: string;
  symbol: string;
  zodiacSign: string;
  vibeReference: string;
}

export const MONTHS_PROFILES: MonthProfile[] = [
  {
    id: 1,
    name: "فروردین",
    english: "Farvardin",
    element: "آتش",
    elementEnglish: "Fire",
    symbol: "♈ Aries",
    zodiacSign: "قوچ",
    vibeReference: "هم‌سویی با پویایی آتش پرشورِ بهاری و قدرت برانگیختگی درونی."
  },
  {
    id: 2,
    name: "اردیبهشت",
    english: "Ordibehesht",
    element: "خاک",
    elementEnglish: "Earth",
    symbol: "♉ Taurus",
    zodiacSign: "گاو",
    vibeReference: "هم‌سویی با استحکام، صبوری و تمرکز عمیق بر روی دستاوردهای امن گیتی."
  },
  {
    id: 3,
    name: "خرداد",
    english: "Khordad",
    element: "باد",
    elementEnglish: "Air",
    symbol: "♊ Gemini",
    zodiacSign: "دوقلوها",
    vibeReference: "هم‌سویی با جریان باد اندیشه‌ورز، خلاقیت بی‌مرز و پویایی در ارتباطات."
  },
  {
    id: 4,
    name: "تیر",
    english: "Tir",
    element: "آب",
    elementEnglish: "Water",
    symbol: "♋ Cancer",
    zodiacSign: "خرچنگ",
    vibeReference: "هم‌سویی با شهود زلال آب، حس همدلی و خرد پنهان در پشت صدف احساسات."
  },
  {
    id: 5,
    name: "مرداد",
    english: "Mordad",
    element: "آتش",
    elementEnglish: "Fire",
    symbol: "♌ Leo",
    zodiacSign: "شیر",
    vibeReference: "هم‌سویی با تابش آتش تابستان گرم، جسارت حاکمیت شخصی و اراده آهنین."
  },
  {
    id: 6,
    name: "شهریور",
    english: "Shahrivar",
    element: "خاک",
    elementEnglish: "Earth",
    symbol: "♍ Virgo",
    zodiacSign: "سنبله",
    vibeReference: "هم‌سویی با ثبات خاکِ پاییزی، نظم خلاقانه و رصد خردمندانه ناگفته‌های هستی."
  },
  {
    id: 7,
    name: "مهر",
    english: "Mehr",
    element: "باد",
    elementEnglish: "Air",
    symbol: "♎ Libra",
    zodiacSign: "ترازو",
    vibeReference: "هم‌سویی با نسیم خوش پاییز، تعادل روابط و توازن عمیق میان ابعاد روح."
  },
  {
    id: 8,
    name: "آبان",
    english: "Aban",
    element: "آب",
    elementEnglish: "Water",
    symbol: "♏ Scorpio",
    zodiacSign: "عقرب",
    vibeReference: "هم‌سویی با عمق اقیانوس پاییزی، ادراک مکتوم غریزه و رهایی از فرضیه‌های مزاحم."
  },
  {
    id: 9,
    name: "آذر",
    english: "Azar",
    element: "آتش",
    elementEnglish: "Fire",
    symbol: "♐ Sagittarius",
    zodiacSign: "کماندار",
    vibeReference: "هم‌سویی با آتش هدایت‌گر سرما، اشتیاق توسعه مکرر و جستجوی خستگی‌ناپذیر حقیقت."
  },
  {
    id: 10,
    name: "دی",
    english: "Dey",
    element: "خاک",
    elementEnglish: "Earth",
    symbol: "♑ Capricorn",
    zodiacSign: "بزکوهی",
    vibeReference: "هم‌سویی با ریشه محکم خاک کوهستان زمستانی، سخت‌کوشی پایدار و استقلال فرکانسی تام."
  },
  {
    id: 11,
    name: "بهمن",
    english: "Bahman",
    element: "باد",
    elementEnglish: "Air",
    symbol: "♒ Aquarius",
    zodiacSign: "دلو",
    vibeReference: "هم‌سویی با اتمسفر باد آزاد، خرد جهان‌شمول انسان و ایده‌های نوین برابری‌خواه."
  },
  {
    id: 12,
    name: "اسفند",
    english: "Esfand",
    element: "آب",
    elementEnglish: "Water",
    symbol: "♓ Pisces",
    zodiacSign: "ماهی‌ها",
    vibeReference: "هم‌سویی با روان آب حیات، پذیرش و تسلیم خردمندانه در برابر جریانات شگفت‌انگیز هستی."
  }
];

export interface WeeklyAffirmation {
  weekNum: number;
  text: string;
  focusArea: string;
}

export const WEEKLY_AFFIRMATIONS: WeeklyAffirmation[] = [
  { weekNum: 0, text: "من تمام بارهای احساسی گذشته را رها کرده و به ریتم طبیعی کیهان متصل می‌شوم.", focusArea: "رهاسازی و تطبیق" },
  { weekNum: 1, text: "اراده من از تضادهای بیرونی قوی‌تر است؛ امروز بذر متفاوتی برای فردا می‌کارم.", focusArea: "قدرت شخصی" },
  { weekNum: 2, text: "ذهنم را از هیاهوهای تکراری خالی می‌کنم تا جرقه‌های آفریننده فرصت ظاهر شوند.", focusArea: "تمرکز پویا" },
  { weekNum: 3, text: "شفقت من همچون موجی لطیف جاریست و پُل‌های مستحکمی بین قلب‌ها می‌سازد.", focusArea: "طول‌موج قلب" },
  { weekNum: 4, text: "صبور بودن انفعال نیست؛ من به زمان‌بندی دقیق کائنات برای شکوفایی خود ایمان تام دارم.", focusArea: "ریشه‌های مکتوم" },
  { weekNum: 5, text: "من موج‌آفرینِ اتمسفر شخصی خود هستم، نه منعکس‌کننده هیجانات و نوسانات دیگران.", focusArea: "حاکمیت درونی" },
  { weekNum: 6, text: "با قدردانی عمیق از جزئیات کوچک زندگی، دریچه فراوانیِ بیشتری را به رویم می‌گشایم.", focusArea: "بازتاب مثبت" },
  { weekNum: 7, text: "هر قدم کوچک من در مسیر آگاهی، غلبه بر اینرسی و ساختن تکیه‌گاه فرداست.", focusArea: "عزم شتاب‌دار" }
];

export function getWeeklyAffirmation(date: Date = new Date()): WeeklyAffirmation {
  // Compute UTC week number of year
  const startOfYear = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const diff = date.getTime() - startOfYear.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const weekNumber = Math.floor((dayOfYear + startOfYear.getUTCDay()) / 7);
  
  // Modulo calculation to cycle affirmations seamlessly
  const index = weekNumber % WEEKLY_AFFIRMATIONS.length;
  return {
    ...WEEKLY_AFFIRMATIONS[index],
    weekNum: weekNumber
  };
}
