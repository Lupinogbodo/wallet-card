export interface Strings {
  /** Language name written in that language. */
  name: string;
  rtl: boolean;
  headline: string;
  dob: string;
  blood: string;
  allergies: string;
  conditions: string;
  medications: string;
  contact: string;
  doctor: string;
}

export type LangCode = "en" | "fr" | "es" | "pt" | "de" | "ar" | "zh" | "sw" | "hi" | "ru" | "tr" | "ja";

export const LANGS: Record<LangCode, Strings> = {
  en: {
    name: "English", rtl: false,
    headline: "Medical emergency. Please call my emergency contact and an ambulance.",
    dob: "Date of birth", blood: "Blood type", allergies: "Allergies", conditions: "Conditions",
    medications: "Medications", contact: "Emergency contact", doctor: "Doctor",
  },
  fr: {
    name: "Français", rtl: false,
    headline: "Urgence médicale. Veuillez appeler mon contact d'urgence et une ambulance.",
    dob: "Date de naissance", blood: "Groupe sanguin", allergies: "Allergies", conditions: "Pathologies",
    medications: "Médicaments", contact: "Contact d'urgence", doctor: "Médecin",
  },
  es: {
    name: "Español", rtl: false,
    headline: "Emergencia médica. Por favor, llame a mi contacto de emergencia y a una ambulancia.",
    dob: "Fecha de nacimiento", blood: "Grupo sanguíneo", allergies: "Alergias", conditions: "Afecciones",
    medications: "Medicamentos", contact: "Contacto de emergencia", doctor: "Médico",
  },
  pt: {
    name: "Português", rtl: false,
    headline: "Emergência médica. Por favor, ligue para o meu contato de emergência e chame uma ambulância.",
    dob: "Data de nascimento", blood: "Tipo sanguíneo", allergies: "Alergias", conditions: "Condições",
    medications: "Medicamentos", contact: "Contato de emergência", doctor: "Médico",
  },
  de: {
    name: "Deutsch", rtl: false,
    headline: "Medizinischer Notfall. Bitte rufen Sie meinen Notfallkontakt an und einen Krankenwagen.",
    dob: "Geburtsdatum", blood: "Blutgruppe", allergies: "Allergien", conditions: "Erkrankungen",
    medications: "Medikamente", contact: "Notfallkontakt", doctor: "Arzt",
  },
  ar: {
    name: "العربية", rtl: true,
    headline: "حالة طبية طارئة. يرجى الاتصال بجهة الاتصال في حالات الطوارئ الخاصة بي وطلب سيارة إسعاف.",
    dob: "تاريخ الميلاد", blood: "فصيلة الدم", allergies: "الحساسية", conditions: "الحالات المرضية",
    medications: "الأدوية", contact: "جهة اتصال للطوارئ", doctor: "الطبيب",
  },
  zh: {
    name: "中文", rtl: false,
    headline: "医疗紧急情况。请联系我的紧急联系人并呼叫救护车。",
    dob: "出生日期", blood: "血型", allergies: "过敏", conditions: "疾病",
    medications: "药物", contact: "紧急联系人", doctor: "医生",
  },
  sw: {
    name: "Kiswahili", rtl: false,
    headline: "Dharura ya kitabibu. Tafadhali mpigie simu mtu wangu wa dharura na uite gari la wagonjwa.",
    dob: "Tarehe ya kuzaliwa", blood: "Kundi la damu", allergies: "Mzio", conditions: "Hali za kiafya",
    medications: "Dawa", contact: "Mtu wa dharura", doctor: "Daktari",
  },
  hi: {
    name: "हिन्दी", rtl: false,
    headline: "चिकित्सा आपातकाल। कृपया मेरे आपातकालीन संपर्क को और एम्बुलेंस को फ़ोन करें।",
    dob: "जन्म तिथि", blood: "रक्त समूह", allergies: "एलर्जी", conditions: "स्वास्थ्य स्थितियाँ",
    medications: "दवाइयाँ", contact: "आपातकालीन संपर्क", doctor: "चिकित्सक",
  },
  ru: {
    name: "Русский", rtl: false,
    headline: "Неотложная медицинская ситуация. Пожалуйста, позвоните моему контакту на случай чрезвычайной ситуации и вызовите скорую помощь.",
    dob: "Дата рождения", blood: "Группа крови", allergies: "Аллергии", conditions: "Заболевания",
    medications: "Лекарства", contact: "Контакт на случай ЧС", doctor: "Врач",
  },
  tr: {
    name: "Türkçe", rtl: false,
    headline: "Tıbbi acil durum. Lütfen acil durum kişimi arayın ve ambulans çağırın.",
    dob: "Doğum tarihi", blood: "Kan grubu", allergies: "Alerjiler", conditions: "Hastalıklar",
    medications: "İlaçlar", contact: "Acil durum kişisi", doctor: "Doktor",
  },
  ja: {
    name: "日本語", rtl: false,
    headline: "医療上の緊急事態です。緊急連絡先に電話し、救急車を呼んでください。",
    dob: "生年月日", blood: "血液型", allergies: "アレルギー", conditions: "持病",
    medications: "服用中の薬", contact: "緊急連絡先", doctor: "主治医",
  },
};

export const LANG_CODES = Object.keys(LANGS) as LangCode[];
