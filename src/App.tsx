import QRCode from "qrcode";
import { useEffect, useMemo, useState } from "react";
import { CardBack, CardFront } from "./Card";
import { blank, BLOOD_TYPES, buildQrText, hasContent, QR_LIMIT, type CardData } from "./data";
import { LANG_CODES, LANGS, type LangCode } from "./i18n";

const KEY = "wallet-card:v1";

function load(): { data: CardData; remember: boolean } {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { data: { ...blank(), ...(JSON.parse(raw) as CardData) }, remember: true };
  } catch {
    /* ignore */
  }
  return { data: blank(), remember: false };
}

export default function App() {
  const initial = useMemo(load, []);
  const [data, setData] = useState<CardData>(initial.data);
  const [remember, setRemember] = useState(initial.remember);
  const [qr, setQr] = useState<string | null>(null);

  const patch = (p: Partial<CardData>) => setData((d) => ({ ...d, ...p }));
  const setContact = (i: 0 | 1, p: Partial<CardData["contacts"][0]>) =>
    setData((d) => {
      const contacts = [...d.contacts] as CardData["contacts"];
      contacts[i] = { ...contacts[i], ...p };
      return { ...d, contacts };
    });

  const payload = useMemo(() => buildQrText(data), [data]);

  useEffect(() => {
    try {
      if (remember) localStorage.setItem(KEY, JSON.stringify(data));
      else localStorage.removeItem(KEY);
    } catch {
      /* storage blocked */
    }
  }, [data, remember]);

  useEffect(() => {
    if (!hasContent(data)) {
      setQr(null);
      return;
    }
    let cancelled = false;
    QRCode.toDataURL(payload.text, { errorCorrectionLevel: "M", margin: 1, width: 280, color: { dark: "#111111", light: "#ffffff" } })
      .then((url) => !cancelled && setQr(url))
      .catch(() => !cancelled && setQr(null));
    return () => {
      cancelled = true;
    };
  }, [payload.text, data]);

  const wipe = () => {
    if (window.confirm("Clear everything you have entered on this device?")) {
      setData(blank());
      setRemember(false);
    }
  };

  return (
    <div className="shell">
      <header className="no-print">
        <p className="kicker">For travellers, parents, carers and anyone with a health condition</p>
        <h1>Wallet Card</h1>
        <p className="lede">
          Make a printable emergency card with your allergies, conditions and contacts, plus a line in a second language
          so help can understand you abroad. Your details never leave this device.
        </p>
      </header>

      <div className="layout">
        <form className="form no-print" onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>About you</legend>
            <label>Full name<input value={data.name} onChange={(e) => patch({ name: e.target.value })} autoComplete="name" /></label>
            <div className="g2">
              <label>Date of birth<input type="date" value={data.dob} onChange={(e) => patch({ dob: e.target.value })} /></label>
              <label>
                Blood type
                <select value={data.blood} onChange={(e) => patch({ blood: e.target.value })}>
                  {BLOOD_TYPES.map((b) => <option key={b} value={b}>{b || "Not set"}</option>)}
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Medical details</legend>
            <label>Allergies <small>one per line, include reactions</small><textarea rows={3} value={data.allergies} onChange={(e) => patch({ allergies: e.target.value })} placeholder="Penicillin (anaphylaxis)" /></label>
            <label>Conditions<textarea rows={3} value={data.conditions} onChange={(e) => patch({ conditions: e.target.value })} placeholder="Type 1 diabetes, asthma, epilepsy…" /></label>
            <label>Medications<textarea rows={3} value={data.medications} onChange={(e) => patch({ medications: e.target.value })} placeholder="Insulin, salbutamol inhaler…" /></label>
          </fieldset>

          <fieldset>
            <legend>Who to call</legend>
            {([0, 1] as const).map((i) => (
              <div key={i} className="contact">
                <label>Contact {i + 1}<input value={data.contacts[i].name} onChange={(e) => setContact(i, { name: e.target.value })} /></label>
                <label>Relationship<input value={data.contacts[i].relation} onChange={(e) => setContact(i, { relation: e.target.value })} /></label>
                <label>Phone, with country code<input type="tel" value={data.contacts[i].phone} onChange={(e) => setContact(i, { phone: e.target.value })} placeholder="+234 800 000 0000" /></label>
              </div>
            ))}
            <div className="g2">
              <label>Doctor<input value={data.doctorName} onChange={(e) => patch({ doctorName: e.target.value })} /></label>
              <label>Doctor phone<input type="tel" value={data.doctorPhone} onChange={(e) => patch({ doctorPhone: e.target.value })} /></label>
            </div>
            <label>Insurance or policy number<input value={data.insurance} onChange={(e) => patch({ insurance: e.target.value })} /></label>
            <label>Anything else <small>implants, pregnancy, do-not-resuscitate order…</small><textarea rows={2} value={data.notes} onChange={(e) => patch({ notes: e.target.value })} /></label>
          </fieldset>

          <fieldset>
            <legend>Card options</legend>
            <label>
              Second language on the card
              <select value={data.lang} onChange={(e) => patch({ lang: e.target.value as LangCode })}>
                {LANG_CODES.map((c) => <option key={c} value={c}>{LANGS[c].name}{c === "en" ? " (English only)" : ""}</option>)}
              </select>
            </label>
            <div className="g2">
              <label>
                Size
                <select value={data.size} onChange={(e) => patch({ size: e.target.value as CardData["size"] })}>
                  <option value="large">Large, easier to read (105 × 74 mm)</option>
                  <option value="wallet">Bank-card size (85.6 × 54 mm)</option>
                </select>
              </label>
              <label>Colour<input type="color" value={data.accent} onChange={(e) => patch({ accent: e.target.value })} /></label>
            </div>
          </fieldset>

          <div className="privacy">
            <label className="check">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Remember my details on this device
            </label>
            <p>Off by default. Don’t tick this on a shared or public computer.</p>
            <button type="button" className="link" onClick={wipe}>Clear everything</button>
          </div>
        </form>

        <div className="preview">
          <div className="sheet">
            <div><p className="cap no-print">Front</p><CardFront data={data} /></div>
            <div><p className="cap no-print">Back</p><CardBack data={data} qr={qr} /></div>
          </div>
          {payload.truncated && (
            <p className="warn no-print" role="status">
              The QR code holds about {QR_LIMIT} characters, so the longest fields were cut off in it. The printed card
              still shows everything.
            </p>
          )}
          <div className="actions no-print">
            <button type="button" className="primary" onClick={() => window.print()} disabled={!hasContent(data)}>Print or save as PDF</button>
          </div>
          <ul className="tips no-print">
            <li>Print on card stock, cut along the outline and fold or laminate it.</li>
            <li>Put one in your wallet and a photo of it on your phone’s lock screen.</li>
            <li>Check the translation with a native speaker if you can. Your own details stay as you typed them.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
