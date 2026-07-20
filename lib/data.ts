export const profile = {
  name: "کاشف ممتاز",
  role: "ڈپٹی بیورو چیف",
  organization: "نشر نیوز 64 ایچ ڈی پلس",
  tagline: "کبیروالا، خانیوال سے ذمہ دار، بروقت اور عوامی مسائل پر مبنی صحافت — خبر سب سے پہلے، سچ کے ساتھ۔",
  location: "کبیروالا، ضلع خانیوال، پنجاب",
  email: "",
  phone: "03428826630",
  address: "وارڈ نمبر 8، کبیروالا، خانیوال",
  yearsExperience: 10,
  storiesFiled: 1000,
  exclusiveInterviews: 100,
  awards: 1,
  social: {
    twitter: "#",
    linkedin: "#",
    facebook: "https://www.facebook.com/share/1AqUxUxFEn/",
    instagram: "#",
    youtube: "#",
    tiktok: "https://www.tiktok.com/@innocentmumtaz441?_r=1&_t=ZS-98CCLOUzYx8",
    whatsapp: "https://wa.me/923428826630",
  },
};
export const nav = [
  { label: "صفحۂ اول", href: "#home" }, { label: "تعارف", href: "#about" },
  { label: "10 سالہ تجربہ", href: "#experience" }, { label: "اعزازات", href: "#achievements" },
  { label: "خبری شعبے", href: "#coverage" }, { label: "تصاویر", href: "#gallery" },
  { label: "مہارتیں", href: "#skills" }, { label: "آراء", href: "#testimonials" },
  { label: "رابطہ", href: "#contact" },
];
export const tickerHeadlines = ["تازہ خبروں، عوامی مسائل اور موقع کی رپورٹنگ کے لیے رابطہ کریں", "کبیروالا اور خانیوال کی خبریں نشر نیوز 64 ایچ ڈی پلس پر", "خبر لگوانے کے لیے واٹس ایپ کریں: 03428826630"];
export const about = { eyebrow:"فائل نمبر 001 — تعارف", heading:"دس سالہ صحافتی تجربہ، عوامی آواز اور سچ پر مبنی رپورٹنگ۔", paragraphs:["میں کاشف ممتاز، نشر نیوز 64 ایچ ڈی پلس میں ڈپٹی بیورو چیف ہوں اور کبیروالا، خانیوال میں صحافتی خدمات انجام دے رہا ہوں۔","میری ترجیح عوامی مسائل کو ذمہ داری، تحقیق اور بروقت انداز میں متعلقہ اداروں اور ناظرین تک پہنچانا ہے۔","مقامی خبریں، سماجی مسائل، انتظامی امور اور موقع کی رپورٹنگ میرے کام کا بنیادی حصہ ہیں۔"], mission:"عوام کی آواز بننا، حقائق کی تصدیق کے ساتھ خبر دینا اور علاقے کے مسائل کو مؤثر انداز میں اجاگر کرنا۔", stats:[{label:"صحافتی تجربہ",value:"10+ سال"},{label:"رپورٹس",value:"1000+"},{label:"خصوصی کوریج",value:"100+"},{label:"اعزاز",value:"1"}] };
export type ExperienceItem={role:string;org:string;period:string;points:string[]};
export const experience:ExperienceItem[]=[{role:"ڈپٹی بیورو چیف",org:"نشر نیوز 64 ایچ ڈی پلس",period:"حالیہ",points:["کبیروالا اور ضلع خانیوال کی اہم خبروں کی کوریج۔","عوامی مسائل، انتظامی معاملات اور مقامی تقریبات کی رپورٹنگ۔","موقع پر خبر کی تصدیق اور بروقت ترسیل۔","سوشل میڈیا اور ڈیجیٹل پلیٹ فارم کے لیے خبری مواد کی تیاری۔"]},{role:"صحافی و فیلڈ رپورٹر",org:"مقامی و علاقائی صحافت",period:"10 سال",points:["دس سال سے مسلسل صحافتی خدمات۔","عوام، اداروں اور نیوز روم کے درمیان مؤثر رابطہ۔","خبر کی درستگی، توازن اور ذمہ دارانہ انداز پر توجہ۔"]}];
export type Achievement={title:string;description:string;year:string;icon:"award"|"mic"|"eye"|"megaphone"|"shield"|"flag"};
export const achievements:Achievement[]=[{title:"بہترین کارکردگی سرٹیفکیٹ",description:"صحافتی خدمات اور بہترین کارکردگی کے اعتراف میں اعزازی سرٹیفکیٹ۔",year:"2026",icon:"award"},{title:"عوامی مسائل کی نمائندگی",description:"کبیروالا اور خانیوال کے عوامی مسائل کو مسلسل اجاگر کرنا۔",year:"مسلسل",icon:"megaphone"},{title:"موقع کی رپورٹنگ",description:"اہم واقعات پر بروقت اور ذمہ دارانہ فیلڈ کوریج۔",year:"10 سال",icon:"eye"}];
export type CoverageArea={title:string;description:string;icon:"landmark"|"shield-alert"|"search"|"users"|"radio"|"camera"};
export const coverageAreas:CoverageArea[]=[{title:"مقامی خبریں",description:"کبیروالا اور خانیوال کی تازہ اور اہم خبریں۔",icon:"radio"},{title:"عوامی مسائل",description:"شہری مسائل اور عوامی شکایات کی مؤثر کوریج۔",icon:"users"},{title:"انتظامی امور",description:"ضلعی انتظامیہ اور سرکاری اداروں سے متعلق خبریں۔",icon:"landmark"},{title:"جرائم و حادثات",description:"تصدیق شدہ معلومات کے ساتھ ذمہ دارانہ رپورٹنگ۔",icon:"shield-alert"},{title:"تحقیقی رپورٹنگ",description:"حقائق، دستاویزات اور متعلقہ فریقین کی بنیاد پر رپورٹنگ۔",icon:"search"},{title:"فیلڈ کوریج",description:"موقع پر موجود ہو کر تصاویر، ویڈیو اور خبر کی ترسیل۔",icon:"camera"}];
export type SkillItem={name:string;level:number}; export const skills:SkillItem[]=[{name:"فیلڈ رپورٹنگ",level:95},{name:"خبر نویسی",level:94},{name:"عوامی رابطہ",level:92},{name:"ڈیجیٹل صحافت",level:88},{name:"ویڈیو رپورٹنگ",level:86},{name:"خبر کی تصدیق",level:94}];
export type Testimonial={quote:string;name:string;title:string}; export const testimonials:Testimonial[]=[{quote:"ذمہ دار، محنتی اور عوامی مسائل پر گہری نظر رکھنے والے صحافی۔",name:"صحافتی ساتھی",title:"علاقائی میڈیا"},{quote:"خبر کی بروقت ترسیل اور عوام سے مضبوط رابطہ ان کی نمایاں خوبی ہے۔",name:"مقامی شہری",title:"کبیروالا"}];
export const galleryPlaceholders=[];
