import { LANGS } from "./i18n";
import type { CardData } from "./data";

interface Props {
  data: CardData;
  qr: string | null;
}

type Key = "dob" | "blood" | "allergies" | "conditions" | "medications" | "contact" | "doctor";

function label(data: CardData, key: Key) {
  const en = LANGS.en[key];
  if (data.lang === "en") return en;
  return `${en} · ${LANGS[data.lang][key]}`;
}

function Field({ title, value, strong }: { title: string; value: string; strong?: boolean }) {
  if (!value.trim()) return null;
  return (
    <div className={strong ? "f strong" : "f"}>
      <dt>{title}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export function CardFront({ data }: { data: CardData }) {
  const t = LANGS[data.lang];
  return (
    <div className={`card ${data.size}`} style={{ ["--accent" as string]: data.accent }}>
      <div className="band">
        <span>Medical information</span>
        {data.lang !== "en" && <span dir={t.rtl ? "rtl" : "ltr"} className="alt">{t.name}</span>}
      </div>
      <div className="body">
        <p className="who">{data.name || "Full name"}</p>
        <dl>
          <div className="pair">
            <Field title={label(data, "dob")} value={data.dob} />
            <Field title={label(data, "blood")} value={data.blood} />
          </div>
          <Field title={label(data, "allergies")} value={data.allergies} strong />
          <Field title={label(data, "conditions")} value={data.conditions} />
          <Field title={label(data, "medications")} value={data.medications} />
        </dl>
        {data.notes && <p className="notes">{data.notes}</p>}
      </div>
    </div>
  );
}

export function CardBack({ data, qr }: Props) {
  const t = LANGS[data.lang];
  const contacts = data.contacts.filter((c) => c.name || c.phone);
  return (
    <div className={`card ${data.size}`} style={{ ["--accent" as string]: data.accent }}>
      <div className="band">
        <span>In an emergency</span>
        {data.lang !== "en" && <span dir={t.rtl ? "rtl" : "ltr"} className="alt">{t.name}</span>}
      </div>
      <div className="body back">
        <div className="left">
          <p className="phrase">{LANGS.en.headline}</p>
          {data.lang !== "en" && (
            <p className="phrase alt" dir={t.rtl ? "rtl" : "ltr"} lang={data.lang}>{t.headline}</p>
          )}
          <dl>
            {contacts.map((c, i) => (
              <Field
                key={i}
                title={label(data, "contact")}
                value={[c.name, c.relation && `(${c.relation})`, c.phone].filter(Boolean).join(" ")}
                strong
              />
            ))}
            <Field title={label(data, "doctor")} value={[data.doctorName, data.doctorPhone].filter(Boolean).join(" ")} />
            <Field title="Insurance" value={data.insurance} />
          </dl>
        </div>
        {qr && (
          <div className="qr">
            <img src={qr} alt="QR code with the same information as plain text" />
            <span>Scan for text</span>
          </div>
        )}
      </div>
    </div>
  );
}
