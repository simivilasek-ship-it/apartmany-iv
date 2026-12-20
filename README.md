# Apartmány I&V

Statický web Apartmány I&V (15+, bez domácích mazlíčků) (Plzeň-Bolevec). Next.js App Router, TypeScript, Tailwind CSS 4, export do `out/`.

Produkce: [https://apartmanyiv.cz](https://apartmanyiv.cz). `SITE_URL` je v `lib/site.ts`, doména v `public/CNAME`.

## Spuštění

```bash
npm install
npm run dev
npm run build
```

## Jazyky

- Čeština: `/`, `/ochrana-osobnich-udaju/`
- Angličtina: `/en/`, `/en/privacy/`
- Němčina: `/de/`, `/de/datenschutz/`

## Obsah

Texty, kontakty a překlady: `lib/content.ts`. Fotografie: `public/photos/`.

## Formulář

V `.env.local` nastavte:

- `NEXT_PUBLIC_WEB3FORMS_KEY` (https://web3forms.com), nebo
- `NEXT_PUBLIC_FORM_ENDPOINT` (Formspree)

## Placeholdery k doplnění

Telefon, e-mail, WhatsApp, ceny apartmánů, plný domovní řád, Trevlix widget (od ledna 2027).
