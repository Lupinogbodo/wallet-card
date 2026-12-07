# Wallet Card

## URL: https://wallet-card-theta.vercel.app/

A printable medical emergency card with a line in a second language, so that people who cannot speak the local language can still get the right help.

Enter allergies, conditions, medications and contacts, choose one of 12 languages, and print a front and back card at true size (105 x 74 mm or bank-card 85.6 x 54 mm). The back carries a translated emergency phrase and a QR code containing the same details as plain text, which any phone camera can display with no app and no network.

## Privacy

Everything is generated in the browser. Nothing is uploaded. Saving to the device is off by default and has a clear "Clear everything" button.

## How it works

- `src/i18n.ts` has the translated emergency phrase and field labels for English, French, Spanish, Portuguese, German, Arabic (right-to-left), Chinese, Swahili, Hindi, Russian, Turkish and Japanese.
- `src/data.ts` builds the QR text with the most critical information (name, allergies, conditions) first, and truncates safely so the code stays scannable. The printed card always shows everything.
- Card sizes are set in real millimetres so print matches the preview.

## Limits

Translations of the standard phrase and labels should be checked by a native speaker before relying on them. Your own entries (names, medicines) are printed exactly as typed.

## Stack

React, TypeScript, Vite and the `qrcode` package.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests for the core logic
npm run build      # type-check and production build
```

## Deploy to Vercel

Push this folder to its own GitHub repository, then import it at [vercel.com/new](https://vercel.com/new). Vercel detects Vite automatically (build command `npm run build`, output directory `dist`), so no configuration is needed.

## Licence

MIT
