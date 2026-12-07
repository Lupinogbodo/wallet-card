import type { LangCode } from "./i18n";

export interface Contact {
  name: string;
  relation: string;
  phone: string;
}

export interface CardData {
  name: string;
  dob: string;
  blood: string;
  allergies: string;
  conditions: string;
  medications: string;
  contacts: [Contact, Contact];
  doctorName: string;
  doctorPhone: string;
  insurance: string;
  notes: string;
  lang: LangCode;
  size: "wallet" | "large";
  accent: string;
}

export const BLOOD_TYPES = ["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Unknown"];
export const QR_LIMIT = 700;

export const blank = (): CardData => ({
  name: "",
  dob: "",
  blood: "",
  allergies: "",
  conditions: "",
  medications: "",
  contacts: [
    { name: "", relation: "", phone: "" },
    { name: "", relation: "", phone: "" },
  ],
  doctorName: "",
  doctorPhone: "",
  insurance: "",
  notes: "",
  lang: "fr",
  size: "large",
  accent: "#c8102e",
});

const oneLine = (s: string) => s.replace(/\s*\n+\s*/g, "; ").trim();

/**
 * Plain readable text so any phone camera can show it offline, with no app and no network.
 * Written in English because first responders and tools handle it most reliably.
 */
export function buildQrText(d: CardData): { text: string; truncated: boolean } {
  const lines: string[] = ["MEDICAL EMERGENCY INFO"];
  const add = (label: string, value: string) => {
    const v = oneLine(value);
    if (v) lines.push(`${label}: ${v}`);
  };
  add("Name", d.name);
  add("DOB", d.dob);
  add("Blood", d.blood);
  add("ALLERGIES", d.allergies);
  add("Conditions", d.conditions);
  add("Medications", d.medications);
  d.contacts.forEach((c, i) => {
    const parts = [c.name, c.relation && `(${c.relation})`, c.phone].filter(Boolean).join(" ");
    if (parts) lines.push(`Contact ${i + 1}: ${parts}`);
  });
  add("Doctor", [d.doctorName, d.doctorPhone].filter(Boolean).join(" "));
  add("Insurance", d.insurance);
  add("Notes", d.notes);

  let text = lines.join("\n");
  if (text.length <= QR_LIMIT) return { text, truncated: false };
  text = `${text.slice(0, QR_LIMIT - 1).trimEnd()}…`;
  return { text, truncated: true };
}

export const hasContent = (d: CardData) =>
  Boolean(d.name || d.allergies || d.conditions || d.medications || d.contacts.some((c) => c.name || c.phone));
