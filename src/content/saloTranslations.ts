import { registerArticleTranslations } from "./translationRegistry";
const en = {
  "salo.name": "SALOHealth Management",
  "salo.logoAlt": "SALO logo",
  "salo.service": "Home Nursing & Palliative Care",
  "salo.coverage": "Singapore",
  "salo.availability": "Contact SALO to discuss care arrangements",
  "salo.description": "Personalised nursing care at home with a focus on palliative care, patient comfort, dignity and quality of life. Supporting patients and families through professional nursing care in a familiar home environment.",
  "salo.disclaimer": "All care enquiries are subject to SALO’s assessment and confirmation. Submitting an enquiry does not confirm a booking.",
  "salo.enrolment": "Care arrangements and availability are confirmed directly by SALO.",
  "salo.request": "Enquire About Home Nursing",
  "salo.details": "View SALO Profile",
  "salo.formTitle": "Home Nursing & Palliative Care Enquiry",
  "salo.formDesc": "Enter your details to proceed to SALO on WhatsApp.",
  "salo.note1": "Your details will prefill a WhatsApp enquiry for you to review and send to SALO.",
  "salo.note2": "SALO will contact you to discuss and confirm care arrangements.",
  "salo.note3": "Care timing and availability are managed by SALO.",
  "salo.note4": "Please ensure your contact details are accurate and reachable.",
  "salo.consent": "I consent to sharing these enquiry details with SALO via WhatsApp to facilitate my home nursing enquiry, in accordance with the",
  "salo.services": "Nursing & Care Services",
  "salo.palliative": "Palliative nursing support",
  "salo.palliativeDesc": "Nursing support for patients needing palliative care at home, with attention to comfort and dignity.",
  "salo.private": "Private home nursing",
  "salo.privateDesc": "Personalised nursing at home, with 12-hour private nursing shifts and support with personal care and daily living.",
  "salo.respite": "Respite care",
  "salo.respiteDesc": "Flexible care at home that gives family caregivers a break, with companionship, daily living assistance and skilled nursing support.",
  "salo.training": "Caregiver training",
  "salo.trainingDesc": "Practical training in daily living support, basic home nursing and emotional support for dementia and palliative care.",
  "salo.advanced": "Advanced nursing procedures",
  "salo.advancedDesc": "Advanced nursing services include catheter care, intravenous infusion and tracheostomy care. Discuss suitability with SALO.",
  "salo.website": "Official SALO Website",
  "salo.source": "Service information from SALO’s official website.",
  "salo.back": "Back to Home Nursing & Care",
  "salo.seoTitle": "SALOHealth Management | Home Nursing & Palliative Care Singapore | ClynicQ",
  "salo.seoDescription": "Explore SALOHealth Management’s home nursing, palliative care at home, private nursing, respite care and caregiver training in Singapore. Enquire via WhatsApp.",
};
type Dict = Record<keyof typeof en, string>;
const zh: Dict = {
  "salo.name": "SALOHealth Management", "salo.logoAlt": "SALO 标志", "salo.service": "居家护理与舒缓护理", "salo.coverage": "新加坡", "salo.availability": "联系 SALO 商讨护理安排",
  "salo.description": "提供个性化居家护理，关注舒缓护理、患者舒适、尊严与生活质量。在熟悉的居家环境中，以专业护理支持患者及家属。",
  "salo.disclaimer": "所有护理咨询均须经 SALO 评估和确认。提交咨询并不代表预约已确认。", "salo.enrolment": "护理安排与服务时间由 SALO 直接确认。", "salo.request": "咨询居家护理", "salo.details": "查看 SALO 资料",
  "salo.formTitle": "居家护理与舒缓护理咨询", "salo.formDesc": "输入资料，继续通过 WhatsApp 联系 SALO。", "salo.note1": "您的资料将填入 WhatsApp 咨询消息，供您查看并发送给 SALO。", "salo.note2": "SALO 将联系您商讨及确认护理安排。", "salo.note3": "护理时间与服务安排由 SALO 管理。", "salo.note4": "请确保联系方式准确且可联系。", "salo.consent": "我同意通过 WhatsApp 向 SALO 分享此次咨询资料，以协助处理居家护理咨询，并遵循以下政策：",
  "salo.services": "护理与照护服务", "salo.palliative": "舒缓护理支持", "salo.palliativeDesc": "为需要居家舒缓护理的患者提供护理支持，关注舒适与尊严。", "salo.private": "私人居家护理", "salo.privateDesc": "提供个性化居家护理，包括12小时私人护理班次、个人护理与日常生活支持。", "salo.respite": "暂托护理", "salo.respiteDesc": "灵活的居家照护让家庭照护者休息，提供陪伴、日常生活协助与专业护理支持。", "salo.training": "照护者培训", "salo.trainingDesc": "日常生活支持、基础居家护理以及失智症与舒缓护理情绪支持的实操培训。", "salo.advanced": "进阶护理操作", "salo.advancedDesc": "包括导管护理、静脉输液与气管切开护理。请与 SALO 商讨是否适合。", "salo.website": "SALO 官方网站", "salo.source": "服务资料来自 SALO 官方网站。", "salo.back": "返回居家护理与照护", "salo.seoTitle": "SALOHealth Management | 新加坡居家护理与舒缓护理 | ClynicQ", "salo.seoDescription": "了解 SALO 在新加坡的居家护理、居家舒缓护理、私人护理、暂托护理与照护者培训。通过 WhatsApp 咨询。",
};
const ms: Dict = {
  "salo.name": "SALOHealth Management", "salo.logoAlt": "Logo SALO", "salo.service": "Kejururawatan di Rumah & Penjagaan Paliatif", "salo.coverage": "Singapura", "salo.availability": "Hubungi SALO untuk membincangkan aturan penjagaan",
  "salo.description": "Penjagaan kejururawatan peribadi di rumah dengan tumpuan pada penjagaan paliatif, keselesaan, maruah dan kualiti hidup pesakit. Menyokong pesakit dan keluarga melalui kejururawatan profesional dalam persekitaran rumah yang biasa.",
  "salo.disclaimer": "Semua pertanyaan tertakluk kepada penilaian dan pengesahan SALO. Menghantar pertanyaan tidak mengesahkan tempahan.", "salo.enrolment": "Aturan dan ketersediaan penjagaan disahkan terus oleh SALO.", "salo.request": "Tanya Tentang Kejururawatan di Rumah", "salo.details": "Lihat Profil SALO", "salo.formTitle": "Pertanyaan Kejururawatan di Rumah & Paliatif", "salo.formDesc": "Masukkan butiran untuk meneruskan ke SALO di WhatsApp.", "salo.note1": "Butiran anda mengisi mesej WhatsApp untuk disemak dan dihantar kepada SALO.", "salo.note2": "SALO akan menghubungi anda untuk membincangkan dan mengesahkan aturan penjagaan.", "salo.note3": "Masa dan ketersediaan penjagaan diuruskan oleh SALO.", "salo.note4": "Pastikan butiran hubungan tepat dan boleh dihubungi.", "salo.consent": "Saya bersetuju berkongsi butiran pertanyaan ini dengan SALO melalui WhatsApp untuk memudahkan pertanyaan kejururawatan di rumah, menurut",
  "salo.services": "Perkhidmatan Kejururawatan & Penjagaan", "salo.palliative": "Sokongan kejururawatan paliatif", "salo.palliativeDesc": "Sokongan kejururawatan untuk pesakit yang memerlukan penjagaan paliatif di rumah, dengan tumpuan pada keselesaan dan maruah.", "salo.private": "Kejururawatan peribadi di rumah", "salo.privateDesc": "Kejururawatan peribadi di rumah dengan syif 12 jam dan sokongan penjagaan diri serta kehidupan harian.", "salo.respite": "Penjagaan rehat", "salo.respiteDesc": "Penjagaan fleksibel di rumah untuk memberi penjaga keluarga rehat, dengan teman, bantuan harian dan kejururawatan mahir.", "salo.training": "Latihan penjaga", "salo.trainingDesc": "Latihan praktikal dalam sokongan harian, kejururawatan asas dan sokongan emosi bagi demensia dan penjagaan paliatif.", "salo.advanced": "Prosedur kejururawatan lanjutan", "salo.advancedDesc": "Termasuk penjagaan kateter, infusi intravena dan penjagaan trakeostomi. Bincangkan kesesuaian dengan SALO.", "salo.website": "Laman Web Rasmi SALO", "salo.source": "Maklumat perkhidmatan daripada laman web rasmi SALO.", "salo.back": "Kembali ke Kejururawatan & Penjagaan di Rumah", "salo.seoTitle": "SALOHealth Management | Kejururawatan di Rumah & Paliatif Singapura | ClynicQ", "salo.seoDescription": "Terokai kejururawatan di rumah, penjagaan paliatif, kejururawatan peribadi, penjagaan rehat dan latihan penjaga SALO di Singapura. Tanya melalui WhatsApp.",
};
const ta: Dict = {
  "salo.name": "SALOHealth Management", "salo.logoAlt": "SALO சின்னம்", "salo.service": "வீட்டுச் செவிலியர் சேவை மற்றும் நோய்த்தணிப்பு பராமரிப்பு", "salo.coverage": "சிங்கப்பூர்", "salo.availability": "பராமரிப்பு ஏற்பாடுகளைப் பற்றி SALO-வைத் தொடர்புகொள்ளுங்கள்",
  "salo.description": "நோய்த்தணிப்பு பராமரிப்பு, நோயாளியின் ஆறுதல், கண்ணியம் மற்றும் வாழ்க்கைத் தரத்தை மையமாகக் கொண்ட தனிப்பயனாக்கப்பட்ட வீட்டுச் செவிலியர் பராமரிப்பு. பழக்கமான வீட்டுச் சூழலில் தொழில்முறை செவிலியர் சேவை மூலம் நோயாளிகளையும் குடும்பங்களையும் ஆதரிக்கிறது.",
  "salo.disclaimer": "அனைத்து விசாரணைகளும் SALO-வின் மதிப்பீடு மற்றும் உறுதிப்படுத்தலுக்கு உட்பட்டவை. விசாரணை அனுப்புவது முன்பதிவை உறுதிப்படுத்தாது.", "salo.enrolment": "பராமரிப்பு ஏற்பாடுகளையும் கிடைக்கும் நேரத்தையும் SALO நேரடியாக உறுதிசெய்யும்.", "salo.request": "வீட்டுச் செவிலியர் சேவை பற்றி விசாரிக்கவும்", "salo.details": "SALO விவரங்களைப் பார்க்கவும்", "salo.formTitle": "வீட்டுச் செவிலியர் மற்றும் நோய்த்தணிப்பு பராமரிப்பு விசாரணை", "salo.formDesc": "WhatsApp மூலம் SALO-வைத் தொடர்புகொள்ள விவரங்களை உள்ளிடுங்கள்.", "salo.note1": "நீங்கள் சரிபார்த்து SALO-விற்கு அனுப்ப WhatsApp செய்தியில் உங்கள் விவரங்கள் நிரப்பப்படும்.", "salo.note2": "பராமரிப்பு ஏற்பாடுகளை விவாதித்து உறுதிசெய்ய SALO உங்களைத் தொடர்புகொள்ளும்.", "salo.note3": "பராமரிப்பு நேரமும் கிடைப்பும் SALO-வால் நிர்வகிக்கப்படும்.", "salo.note4": "தொடர்பு விவரங்கள் சரியாக இருப்பதை உறுதிசெய்யுங்கள்.", "salo.consent": "எனது வீட்டுச் செவிலியர் விசாரணையை எளிதாக்க WhatsApp மூலம் SALO-வுடன் இந்த விவரங்களைப் பகிர ஒப்புக்கொள்கிறேன், பின்வரும் கொள்கையின்படி:",
  "salo.services": "செவிலியர் மற்றும் பராமரிப்பு சேவைகள்", "salo.palliative": "நோய்த்தணிப்பு செவிலியர் ஆதரவு", "salo.palliativeDesc": "வீட்டில் நோய்த்தணிப்பு பராமரிப்பு தேவைப்படும் நோயாளிகளுக்கு ஆறுதல் மற்றும் கண்ணியத்தை மையமாகக் கொண்ட செவிலியர் ஆதரவு.", "salo.private": "தனியார் வீட்டுச் செவிலியர் சேவை", "salo.privateDesc": "12 மணி நேர தனியார் செவிலியர் பணிமுறைகளுடன் தனிப்பட்ட பராமரிப்பு மற்றும் அன்றாட வாழ்க்கை ஆதரவு.", "salo.respite": "ஓய்வுக்கால பராமரிப்பு", "salo.respiteDesc": "குடும்பப் பராமரிப்பாளர்களுக்கு ஓய்வு அளிக்கும் நெகிழ்வான வீட்டுப் பராமரிப்பு; துணை, அன்றாட உதவி மற்றும் செவிலியர் ஆதரவு.", "salo.training": "பராமரிப்பாளர் பயிற்சி", "salo.trainingDesc": "அன்றாட வாழ்க்கை உதவி, அடிப்படை வீட்டுச் செவிலியர் சேவை மற்றும் மறதி நோய், நோய்த்தணிப்பு பராமரிப்புக்கான உணர்ச்சி ஆதரவு பயிற்சி.", "salo.advanced": "மேம்பட்ட செவிலியர் நடைமுறைகள்", "salo.advancedDesc": "வடிகுழாய் பராமரிப்பு, நரம்புவழி திரவம் மற்றும் மூச்சுக்குழாய் திறப்பு பராமரிப்பு. பொருத்தத்தை SALO-வுடன் விவாதிக்கவும்.", "salo.website": "SALO அதிகாரப்பூர்வ இணையதளம்", "salo.source": "சேவைத் தகவல்கள் SALO அதிகாரப்பூர்வ இணையதளத்திலிருந்து.", "salo.back": "வீட்டுச் செவிலியர் சேவை மற்றும் பராமரிப்புக்குத் திரும்பவும்", "salo.seoTitle": "SALOHealth Management | சிங்கப்பூர் வீட்டுச் செவிலியர் மற்றும் நோய்த்தணிப்பு பராமரிப்பு | ClynicQ", "salo.seoDescription": "சிங்கப்பூரில் SALO வீட்டுச் செவிலியர் சேவை, நோய்த்தணிப்பு பராமரிப்பு, தனியார் செவிலியர், ஓய்வுக்கால பராமரிப்பு மற்றும் பராமரிப்பாளர் பயிற்சியை அறியுங்கள். WhatsApp மூலம் விசாரிக்கவும்.",
};
registerArticleTranslations({ en, zh, ms, ta });
