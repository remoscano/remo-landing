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
- Modelli di siti 3D (pagina /siti-3d/): elenco in `src/data/models3d.ts`, demo in `public/demo/<slug>/index.html` (noindex), immagini in `src/assets/models/<slug>-1…4.jpg`. Regola: basta scorrere per vedere tutto, il gesto è solo un extra, e ogni modello ha una scena e un movimento suoi. Quasi tutti usano `public/demo/lib/kit.js` e `kit.css` (renderer, luce, scroll; `t` è il numero di sezione, nessuna composizione). Lucciola e Portatutto sono autonome. Smalto usa anche Paper Shaders per lo sfondo (Apache 2.0, licenza in `lib/paper-shaders-NOTICE.txt`). Bosco Tondo è un film generato con l'AI e scomposto in 121 fotogrammi (`f/*.webp`) disegnati su canvas in base allo scroll; il nome sull'etichetta è disegnato dal codice. Notturna unisce sei video generati con l'AI (`film.mp4`, 2025 fotogrammi a velocità costante, metà calcolati col flusso ottico; chiave ogni 12, mai B-frame: molti telefoni li restituiscono fuori ordine; letto con WebCodecs usando l'indice dei pacchetti scritto nella pagina, quindi se si ricodifica il film va rigenerato anche l'indice; non si mostra mai un fotogramma contrario al verso dello scroll; `?prova` mostra un contatore di fluidità; `thumbs.webp` copre l'attesa; senza WebCodecs usa `<video>`). Quota Zero e Ferrovalle sono film calcolati in Blender (Cycles) e scomposti in fotogrammi `f/*.webp`, comandati dallo scroll. Un modello compare anche nelle pagine dei settori indicati in `sectors`
- Testi dell'interfaccia e indirizzi delle pagine: `src/i18n/ui.ts`
