# remoscano.com

Sito di Remo Scano, in inglese e italiano, costruito con Astro e pubblicato su Cloudflare Workers.

- `npm run dev` — anteprima in locale
- `npm run build` — genera il sito nella cartella `dist`
- Lingua principale: italiano (senza prefisso). Inglese sotto /en/
- Articoli: un file `.md` per lingua in `src/content/insights/en` e `src/content/insights/it`, con lo stesso `translationKey`
- Servizi e prezzi: `src/data/services.ts`
- Lavori: `src/data/projects.ts`
- Testi dell'interfaccia e indirizzi delle pagine: `src/i18n/ui.ts`
