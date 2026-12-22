import { registerArticleTranslations } from "./translationRegistry";

const en = {
  "mobileDoctor.name": "House Call Doctor, The Mobile Doctor",
  "mobileDoctor.coverage": "Islandwide",
  "mobileDoctor.availability": "09:00–midnight",
  "mobileDoctor.photoAlt": "The Mobile Doctor examining a patient during a home visit",
  "mobileDoctor.disclaimer": "All house-call requests are subject to The Mobile Doctor's assessment and confirmation.",
  "mobileDoctor.consent": "I consent to ClynicQ collecting, using and disclosing my personal data for the purpose of facilitating my house-call request. I understand that my information may be shared with The Mobile Doctor where necessary, and will be handled in accordance with the",
};
type Dict = Record<keyof typeof en, string>;
const zh: Dict = {
  "mobileDoctor.name": "上门医生，The Mobile Doctor",
  "mobileDoctor.coverage": "全岛",
  "mobileDoctor.availability": "09:00–午夜",
  "mobileDoctor.photoAlt": "The Mobile Doctor 在上门看诊时为患者检查",
  "mobileDoctor.disclaimer": "所有上门服务申请均须经 The Mobile Doctor 评估和确认。",
  "mobileDoctor.consent": "我同意 ClynicQ 为协助处理我的上门服务请求而收集、使用和披露我的个人资料。我理解我的资料可能在必要时与 The Mobile Doctor 共享，并将按照以下政策处理：",
};
const ms: Dict = {
  "mobileDoctor.name": "Doktor Lawatan Rumah, The Mobile Doctor",
  "mobileDoctor.coverage": "Seluruh pulau",
  "mobileDoctor.availability": "09:00–tengah malam",
  "mobileDoctor.photoAlt": "The Mobile Doctor memeriksa pesakit semasa lawatan ke rumah",
  "mobileDoctor.disclaimer": "Semua permintaan lawatan ke rumah tertakluk kepada penilaian dan pengesahan The Mobile Doctor.",
  "mobileDoctor.consent": "Saya bersetuju ClynicQ mengumpul, menggunakan dan mendedahkan data peribadi saya bagi memudahkan permintaan lawatan ke rumah saya. Saya faham maklumat saya mungkin dikongsi dengan The Mobile Doctor jika perlu, dan akan dikendalikan menurut",
};
const ta: Dict = {
  "mobileDoctor.name": "வீட்டுக்கு வரும் மருத்துவர், The Mobile Doctor",
  "mobileDoctor.coverage": "தீவு முழுவதும்",
  "mobileDoctor.availability": "09:00–நள்ளிரவு",
  "mobileDoctor.photoAlt": "வீட்டு வருகையின் போது நோயாளியை The Mobile Doctor பரிசோதித்தல்",
  "mobileDoctor.disclaimer": "அனைத்து வீட்டு வருகை கோரிக்கைகளும் The Mobile Doctor இன் மதிப்பீடு மற்றும் உறுதிப்படுத்தலுக்கு உட்பட்டவை.",
  "mobileDoctor.consent": "எனது வீட்டு வருகை கோரிக்கையை எளிதாக்கும் நோக்கத்திற்காக ClynicQ எனது தனிப்பட்ட தரவைச் சேகரிக்க, பயன்படுத்த மற்றும் வெளிப்படுத்த ஒப்புக்கொள்கிறேன். தேவைப்படும்போது எனது தகவல் The Mobile Doctor உடன் பகிரப்படலாம் என்பதையும், அது பின்வருவதற்கு ஏற்ப கையாளப்படும் என்பதையும் புரிந்துகொள்கிறேன்:",
};
registerArticleTranslations({ en, zh, ms, ta });
