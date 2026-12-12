# remoscano.com

Sito di Remo Scano, in inglese e italiano, costruito con Astro e pubblicato su Cloudflare Workers.

- `npm run dev` — anteprima in locale
- `npm run build` — genera il sito nella cartella `dist`
- Lingua principale: italiano (senza prefisso). Inglese sotto /en/
- Articoli: un file `.md` per lingua in `src/content/insights/en` e `src/content/insights/it`, con lo stesso `translationKey`
- Prodotti (una pagina ciascuno in /servizi/<slug>/): `src/data/products.ts` (+ `products-more.ts`; l'ordine è in `productIds`). Audit e Sprint: `src/data/services.ts`. Nessun prezzo sul sito
- Settori (una pagina ciascuno in /settori/<slug>/): `src/data/sectors.ts`. Un articolo compare nelle pagine dei settori con `sectors: [<id>, …]` nel frontmatter
- Un articolo compare nella pagina di un prodotto con `service: <id>` nel frontmatter (id in `src/data/products.ts`)
- Lavori: `src/data/projects.ts`
- Testi dell'interfaccia e indirizzi delle pagine: `src/i18n/ui.ts`
