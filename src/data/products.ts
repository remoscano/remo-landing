// I prodotti: una pagina per ognuno in /servizi/<slug>/ e /en/services/<slug>/.
// Riferimenti per l'offerta: thegeoagency.ai (GEO, citazioni, schema, contenuti) ed evisionatlanta.com (automazioni, CRM, dashboard, brand).
// Nessun prezzo sul sito: il prezzo arriva nella proposta scritta dopo l'audit gratuito.
// Gli articoli si collegano a un prodotto con «service: <id>» nel frontmatter (vedi src/content.config.ts).
type L = { en: string; it: string };
type LL = { en: string[]; it: string[] };

export const pillars = [
  { id: 'found', name: { it: 'Farsi trovare', en: 'Get found' }, lead: { it: 'Su Google, su Maps e nelle risposte delle AI.', en: 'On Google, on Maps and in AI answers.' } },
  { id: 'chosen', name: { it: 'Farsi scegliere', en: 'Get chosen' }, lead: { it: 'Quando ti trovano, devono capire subito perché tu.', en: 'Once they find you, they need to see why you.' } },
  { id: 'free', name: { it: 'Lavorare meno', en: 'Work less' }, lead: { it: 'L’AI fa il lavoro ripetitivo, tu tieni il controllo.', en: 'AI does the repetitive work, you stay in control.' } },
] as const;
export type PillarId = (typeof pillars)[number]['id'];

// Ordine = ordine nella griglia, area per area.
export const productIds = [
  'google-maps', 'ai-visibility', 'ai-monitoring', 'entity', 'seo', 'keywords', 'authority', 'pr',
  'brand', 'visual-identity', 'website', 'landing', 'copywriting', 'content', 'short-video', 'ai-creative',
  'workflow-audit', 'automation', 'voice-agent', 'crm', 'dashboard', 'ai-setup', 'workshop',
] as const;
export type ProductId = (typeof productIds)[number];

export interface Product {
  id: ProductId;
  pillar: PillarId;
  slug: L;
  name: L;
  short: L; // una riga per le schede
  h1: L; // titolo della pagina (HTML: <em> consentito)
  lead: L;
  signs: LL; // segnali che ti serve
  includes: LL;
  forWhom: LL; // esempi di attività
  faq: { en: [string, string][]; it: [string, string][] };
  work?: string[]; // slug dei lavori da mostrare come esempio
  hue: number;
  serviceType: string; // per schema.org
}

const baseProducts: Product[] = [
  {
    id: 'google-maps', pillar: 'found', hue: 150, serviceType: 'Local SEO',
    slug: { it: 'scheda-google-maps', en: 'google-maps-local-seo' },
    name: { it: 'Scheda Google Maps e SEO locale', en: 'Google Maps & Local SEO' },
    short: { it: 'Comparire su Maps e nelle AI quando qualcuno cerca «vicino a me».', en: 'Show up on Maps and in AI answers when people search “near me”.' },
    h1: { it: 'Quando cercano <em>vicino a te</em>, devono trovare te.', en: 'When they search <em>near you</em>, they should find you.' },
    lead: {
      it: 'Sistemo la tua scheda Google (Google Business Profile) e tutto quello che le sta intorno, perché tu compaia su Maps, nelle prime tre posizioni locali e nelle risposte di ChatGPT e Gemini quando qualcuno chiede un posto come il tuo nella tua zona.',
      en: 'I fix your Google Business Profile and everything around it, so you appear on Maps, in the local top three and in ChatGPT and Gemini answers when someone asks for a place like yours in your area.',
    },
    signs: {
      it: ['Cercando il tuo servizio + la tua città, su Maps escono altri', 'La scheda ha poche foto, orari vecchi o categorie sbagliate', 'Hai poche recensioni, o nessuno risponde a quelle che hai', 'Nome, indirizzo e telefono sono diversi tra sito, Google e directory'],
      en: ['Searching your service + your town, Maps shows others', 'Your profile has few photos, old hours or the wrong categories', 'You have few reviews, or nobody replies to them', 'Name, address and phone differ between your site, Google and directories'],
    },
    includes: {
      it: ['Controllo della scheda e confronto con i 3 concorrenti che Maps mostra prima di te', 'Categorie, servizi, descrizione, foto e domande frequenti scritti per le ricerche vere', 'Un metodo semplice per chiedere recensioni e rispondere a tutte', 'Dati coerenti su sito, Google, Apple Maps, Bing e le directory del tuo settore', 'Pagina locale sul sito con dati strutturati (schema LocalBusiness)', 'Test delle risposte AI alle domande «dove / chi / il migliore» nella tua zona'],
      en: ['Profile review and comparison with the 3 competitors Maps shows before you', 'Categories, services, description, photos and Q&A written for real searches', 'A simple routine to ask for reviews and reply to all of them', 'Consistent details on your site, Google, Apple Maps, Bing and your industry directories', 'A local page on your site with structured data (LocalBusiness schema)', 'AI answer tests for “where / who / best” questions in your area'],
    },
    forWhom: {
      it: ['Ristoranti, B&B, negozi', 'Noleggi ed escursioni', 'Studi medici, dentisti, terapeuti', 'Insegnanti e scuole con una sede'],
      en: ['Restaurants, B&Bs, shops', 'Rentals and tours', 'Clinics, dentists, therapists', 'Teachers and schools with a venue'],
    },
    faq: {
      it: [
        ['Quanto tempo serve per salire su Maps?', 'Le correzioni alla scheda si vedono spesso in poche settimane; recensioni e coerenza dei dati lavorano su mesi. Nessuno può garantire una posizione: posso garantire una scheda completa, corretta e curata.'],
        ['Serve anche il sito?', 'Aiuta molto: Google e le AI incrociano la scheda con il sito. Se non ce l’hai, basta anche una pagina semplice e ben fatta.'],
        ['E se non ho un indirizzo aperto al pubblico?', 'Si può avere una scheda con area servita, senza mostrare l’indirizzo. Vale per chi lavora a domicilio o in giro.'],
      ],
      en: [
        ['How long does it take to climb on Maps?', 'Profile fixes often show within a few weeks; reviews and consistent data work over months. Nobody can guarantee a position: I can guarantee a complete, correct, well-kept profile.'],
        ['Do I also need a website?', 'It helps a lot: Google and AI cross-check the profile with the site. If you have none, one simple, well-made page is enough to start.'],
        ['What if I have no public address?', 'You can have a service-area profile without showing the address. It works for people who travel to clients.'],
      ],
    },
    work: ['escursioni-la-maddalena', 'rg-rent', 'luxury-boat-sardinia'],
  },
  {
    id: 'ai-visibility', pillar: 'found', hue: 255, serviceType: 'Generative Engine Optimization',
    slug: { it: 'visibilita-ai-geo', en: 'ai-visibility-geo' },
    name: { it: 'Visibilità nelle AI (GEO)', en: 'AI Visibility (GEO)' },
    short: { it: 'Essere citato e consigliato da ChatGPT, Gemini, Perplexity e Claude.', en: 'Be cited and recommended by ChatGPT, Gemini, Perplexity and Claude.' },
    h1: { it: 'Quando chiedono all’AI, <em>la risposta sei tu</em>.', en: 'When they ask AI, <em>the answer is you</em>.' },
    lead: {
      it: 'Sempre più clienti non cercano su Google: chiedono a un assistente AI. La GEO (Generative Engine Optimization) è il lavoro perché l’AI ti capisca, si fidi di te e ti nomini nella risposta.',
      en: 'More and more clients don’t search Google: they ask an AI assistant. GEO (Generative Engine Optimization) is the work that makes AI understand you, trust you and name you in the answer.',
    },
    signs: {
      it: ['Chiedi a ChatGPT «chi consiglieresti per…» nel tuo settore e non esci', 'L’AI descrive la tua attività in modo vago o sbagliato', 'Escono concorrenti meno bravi ma più citati online', 'Il tuo sito non spiega in una frase chi aiuti e come'],
      en: ['Ask ChatGPT “who would you recommend for…” in your field and you don’t appear', 'AI describes your business vaguely or wrongly', 'Less skilled but more quoted competitors show up', 'Your site doesn’t say in one sentence who you help and how'],
    },
    includes: {
      it: ['Test con le domande vere dei tuoi clienti su ChatGPT, Gemini, Perplexity, Claude e le AI Overview di Google', 'Mappa delle fonti che le AI usano nel tuo settore e di chi viene citato al posto tuo', 'Pagine riscritte per rispondere a domande precise, in modo chiaro e citabile', 'Dati strutturati (schema.org) e file llms.txt', 'Presenza coerente sulle fonti che le AI leggono: directory, stampa, piattaforme di settore', 'Nuovo test dopo 60–90 giorni con i risultati confrontati'],
      en: ['Tests with your clients’ real questions on ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews', 'A map of the sources AI uses in your field and who gets cited instead of you', 'Pages rewritten to answer precise questions, clearly and quotably', 'Structured data (schema.org) and an llms.txt file', 'Consistent presence on the sources AI reads: directories, press, industry platforms', 'A new test after 60–90 days with results compared'],
    },
    forWhom: {
      it: ['Professionisti e consulenti', 'Strutture turistiche e ritiri', 'Artisti e insegnanti', 'Piccole aziende con un prodotto preciso'],
      en: ['Professionals and consultants', 'Hospitality and retreats', 'Artists and teachers', 'Small companies with a clear product'],
    },
    faq: {
      it: [
        ['La GEO sostituisce la SEO?', 'No, si sommano. Le AI leggono il web, e molto di ciò che leggono è quello che già si posiziona bene. La GEO aggiunge chiarezza, fonti esterne e pagine che rispondono a domande.'],
        ['Come misuri i risultati?', 'Con una lista fissa di domande che ripeto nel tempo sulle stesse AI, più le visite che arrivano da ChatGPT e Perplexity in Analytics.'],
        ['Funziona anche per un’attività piccola?', 'Spesso meglio: in una nicchia precisa ci sono poche fonti, e una presenza chiara si nota prima.'],
      ],
      en: [
        ['Does GEO replace SEO?', 'No, they add up. AI reads the web, and much of what it reads is what already ranks. GEO adds clarity, outside sources and pages that answer questions.'],
        ['How do you measure results?', 'With a fixed list of questions I repeat over time on the same AIs, plus the visits from ChatGPT and Perplexity in Analytics.'],
        ['Does it work for a small business?', 'Often better: a precise niche has few sources, so a clear presence gets noticed sooner.'],
      ],
    },
    work: ['remo-scano-indian-music', 'sardinia-retreat', 'flagstone-academy'],
  },
  {
    id: 'seo', pillar: 'found', hue: 205, serviceType: 'Search Engine Optimization',
    slug: { it: 'seo-sito', en: 'website-seo' },
    name: { it: 'SEO tecnica del sito', en: 'Technical SEO' },
    short: { it: 'Indicizzazione, velocità, struttura e dati strutturati: le basi per salire su Google.', en: 'Indexing, speed, structure and structured data: the basics to rank on Google.' },
    h1: { it: 'Prima pagina su Google, <em>per le ricerche giuste</em>.', en: 'Page one on Google, <em>for the right searches</em>.' },
    lead: {
      it: 'Trovo le ricerche che fanno i tuoi clienti quando sono pronti a scegliere, sistemo la parte tecnica del sito e costruisco una pagina forte per ognuna. È il metodo con cui i miei siti sono in prima pagina senza pubblicità.',
      en: 'I find the searches your clients make when they are ready to choose, fix the technical side of your site and build one strong page for each. It’s the method that keeps my own sites on page one with no ads.',
    },
    signs: {
      it: ['Il sito ha visite ma pochi contatti', 'Esci solo cercando il tuo nome', 'Search Console segnala pagine non indicizzate o errori', 'Il sito è lento sul telefono'],
      en: ['The site gets visits but few enquiries', 'You only appear when people search your name', 'Search Console reports unindexed pages or errors', 'The site is slow on phones'],
    },
    includes: {
      it: ['Audit tecnico: indicizzazione, velocità, mobile, redirect, errori', 'Ricerca delle parole chiave con volumi reali, in italiano e in altre lingue', 'Struttura del sito: una pagina per ogni servizio, luogo o domanda importante', 'Titoli, descrizioni, collegamenti interni e dati strutturati', 'Siti multilingua fatti bene (hreflang, traduzioni vere)', 'Search Console collegata e un report chiaro su posizioni e clic'],
      en: ['Technical audit: indexing, speed, mobile, redirects, errors', 'Keyword research with real volumes, in Italian and other languages', 'Site structure: one page per key service, place or question', 'Titles, descriptions, internal links and structured data', 'Multilingual sites done properly (hreflang, real translations)', 'Search Console connected and a clear report on rankings and clicks'],
    },
    forWhom: {
      it: ['Chi ha già un sito che non porta clienti', 'Attività turistiche con clienti stranieri', 'Scuole, corsi e formazione', 'Artigiani e negozi online piccoli'],
      en: ['Anyone with a site that brings no clients', 'Tourism businesses with foreign clients', 'Schools, courses and training', 'Craftspeople and small online shops'],
    },
    faq: {
      it: [
        ['In quanto tempo si vedono i risultati?', 'Le correzioni tecniche in poche settimane, le nuove pagine di solito tra 3 e 6 mesi. Dipende da quanto è competitivo il tuo settore.'],
        ['Lavori anche su WordPress o Wix?', 'Sì. Lavoro sulla piattaforma che hai; ti dico onestamente se ha limiti che conviene superare.'],
        ['Mi garantisci il primo posto?', 'No, e diffida di chi lo fa. Ti garantisco un lavoro fatto bene e dati veri su come va.'],
      ],
      en: [
        ['How soon will I see results?', 'Technical fixes within weeks, new pages usually in 3 to 6 months. It depends on how competitive your field is.'],
        ['Do you work on WordPress or Wix?', 'Yes. I work on the platform you have, and I’ll tell you honestly if it has limits worth moving past.'],
        ['Can you guarantee the first spot?', 'No, and be wary of anyone who does. I guarantee work done properly and real data on how it goes.'],
      ],
    },
    work: ['luxury-boat-sardinia', 'kitesurfing-brazil', 'anne-wuchold'],
  },
  {
    id: 'authority', pillar: 'found', hue: 35, serviceType: 'Digital PR and Link Building',
    slug: { it: 'autorevolezza-citazioni', en: 'authority-citations' },
    name: { it: 'Autorevolezza e citazioni', en: 'Authority & Citations' },
    short: { it: 'Recensioni, directory, link e collaborazioni che dicono a Google e alle AI che sei affidabile.', en: 'Reviews, directories, links and partnerships that tell Google and AI you can be trusted.' },
    h1: { it: 'Non basta dirlo tu. <em>Devono dirlo gli altri.</em>', en: 'Saying it yourself isn’t enough. <em>Others have to say it.</em>' },
    lead: {
      it: 'Google e le AI si fidano di chi viene nominato da fonti esterne credibili. Costruisco questa rete con metodo: recensioni, directory di settore, articoli, interviste e collaborazioni vere, senza link comprati.',
      en: 'Google and AI trust whoever is named by credible outside sources. I build that network with method: reviews, industry directories, articles, interviews and real partnerships, with no bought links.',
    },
    signs: {
      it: ['Su di te online ci sono solo il sito e i social', 'I concorrenti compaiono in guide, classifiche e articoli; tu no', 'Le AI non sanno dire chi sei', 'Hai fatto cose notevoli che nessuno ha mai raccontato'],
      en: ['Online there’s only your site and social media', 'Competitors appear in guides, lists and articles; you don’t', 'AI can’t say who you are', 'You’ve done notable things nobody ever wrote about'],
    },
    includes: {
      it: ['Analisi delle fonti che citano i tuoi concorrenti e di quelle che le AI usano', 'Iscrizione e cura delle directory e piattaforme del tuo settore', 'Comunicati e proposte di articoli a testate locali e di settore', 'Interviste, podcast, collaborazioni e contenuti scritti con altri', 'Pagina «chi sono» e dati strutturati che collegano tutte le tue presenze', 'Elenco aggiornato di ogni citazione ottenuta'],
      en: ['Analysis of the sources citing your competitors and of those AI relies on', 'Listing and upkeep on the directories and platforms of your field', 'Press releases and article pitches to local and trade media', 'Interviews, podcasts, partnerships and co-written content', 'An “about” page and structured data that connect all your profiles', 'An up-to-date list of every mention earned'],
    },
    forWhom: {
      it: ['Professionisti e studi', 'Artisti, musicisti, autori', 'Strutture ed eventi', 'Chi lancia un progetto nuovo'],
      en: ['Professionals and firms', 'Artists, musicians, authors', 'Venues and events', 'Anyone launching something new'],
    },
    faq: {
      it: [
        ['Compri link?', 'No. I link comprati sono un rischio con Google e non convincono le AI. Lavoro solo su citazioni che hanno senso per chi le legge.'],
        ['Quante citazioni servono?', 'Meno di quanto pensi, se sono quelle giuste: poche fonti credibili del tuo settore valgono più di cento directory generiche.'],
        ['Devo fare interviste io?', 'Solo se ti va. Preparo io domande, testi e contatti; tu metti la tua esperienza.'],
      ],
      en: [
        ['Do you buy links?', 'No. Bought links are a risk with Google and don’t convince AI. I only work on mentions that make sense to the people reading them.'],
        ['How many mentions are needed?', 'Fewer than you think, if they’re the right ones: a few credible sources in your field beat a hundred generic directories.'],
        ['Do I have to give interviews?', 'Only if you want to. I prepare questions, texts and contacts; you bring your experience.'],
      ],
    },
    work: ['federico-melis', 'sardinia-yoga-festival'],
  },
  {
    id: 'website', pillar: 'chosen', hue: 285, serviceType: 'Web Design',
    slug: { it: 'sito-web', en: 'ai-ready-website' },
    name: { it: 'Sito web pronto per l’AI', en: 'AI-ready Website' },
    short: { it: 'Un sito veloce, chiaro e tutto tuo, costruito per persone, Google e AI.', en: 'A fast, clear site you own, built for people, Google and AI.' },
    h1: { it: 'Un sito che <em>spiega, convince</em> e si fa trovare.', en: 'A site that <em>explains, convinces</em> and gets found.' },
    lead: {
      it: 'Costruisco siti nuovi o rifaccio quelli che non funzionano: veloci, in più lingue, con testi che dicono chiaramente cosa fai e una pagina per ogni cosa che i clienti cercano. Il sito resta tuo, senza canoni nascosti.',
      en: 'I build new sites or rebuild the ones that don’t work: fast, multilingual, with copy that says clearly what you do and one page for each thing clients search for. The site stays yours, with no hidden fees.',
    },
    signs: {
      it: ['Il sito è vecchio, lento o difficile da aggiornare', 'Dalla homepage non si capisce cosa offri e a chi', 'Le richieste arrivano da tutto tranne che dal sito', 'Ti serve una pagina per una campagna o un evento'],
      en: ['The site is old, slow or hard to update', 'The homepage doesn’t say what you offer and to whom', 'Enquiries come from everywhere except the site', 'You need a page for a campaign or an event'],
    },
    includes: {
      it: ['Struttura delle pagine partendo dalle ricerche vere dei clienti', 'Testi scritti con te, chiari e convincenti (copywriting)', 'Sito veloce su telefono, con SEO e dati strutturati dalla prima riga', 'Più lingue fatte bene, se lavori con l’estero', 'Modulo di contatto, WhatsApp, prenotazioni e statistiche senza banner inutili', 'Landing page per campagne, eventi o lanci'],
      en: ['Page structure built from clients’ real searches', 'Copy written with you, clear and persuasive', 'Fast on phones, with SEO and structured data from line one', 'Multiple languages done properly, if you work abroad', 'Contact form, WhatsApp, bookings and analytics without needless banners', 'Landing pages for campaigns, events or launches'],
    },
    forWhom: {
      it: ['Chi parte da zero', 'Chi ha un sito che non porta nulla', 'Artisti e professionisti che iniziano', 'Turismo e ritiri con clienti stranieri'],
      en: ['People starting from zero', 'Anyone whose site brings nothing', 'Artists and professionals getting started', 'Tourism and retreats with foreign clients'],
    },
    faq: {
      it: [
        ['Con che tecnologia lavori?', 'Per i siti nuovi uso tecnologie moderne e leggere (come Astro) pubblicate su Cloudflare: veloci e quasi gratis da mantenere. Se preferisci Wix o WordPress, lavoro anche lì.'],
        ['Potrò aggiornarlo da solo?', 'Sì: ti lascio il modo di modificare testi e articoli, anche con l’aiuto dell’AI.'],
        ['Quanto tempo serve?', 'Una pagina singola in pochi giorni, un sito completo di solito in 3–6 settimane, testi compresi.'],
      ],
      en: [
        ['What technology do you use?', 'For new sites I use modern, light tools (like Astro) hosted on Cloudflare: fast and nearly free to run. If you prefer Wix or WordPress, I work there too.'],
        ['Can I update it myself?', 'Yes: I leave you a way to edit texts and articles, with AI help too.'],
        ['How long does it take?', 'A single page in a few days, a full site usually in 3–6 weeks, copy included.'],
      ],
    },
    work: ['escursioni-la-maddalena', 'sardinia-yoga-festival', 'ranu-giuliana-rais'],
  },
  {
    id: 'content', pillar: 'chosen', hue: 20, serviceType: 'Content Marketing',
    slug: { it: 'contenuti-articoli', en: 'content-engine' },
    name: { it: 'Contenuti e articoli', en: 'Content Engine' },
    short: { it: 'Articoli, newsletter e video brevi nella tua voce, con un ritmo che regge.', en: 'Articles, newsletters and short videos in your voice, at a pace you can keep.' },
    h1: { it: 'Contenuti <em>nella tua voce</em>, con un ritmo che regge.', en: 'Content <em>in your voice</em>, at a pace you can keep.' },
    lead: {
      it: 'Imposto un sistema di contenuti costruito sulle domande dei tuoi clienti: articoli che salgono su Google e vengono citati dalle AI, newsletter e post. L’AI fa la bozza nella tua voce, tu la rivedi in poco tempo.',
      en: 'I set up a content system built on your clients’ questions: articles that rank on Google and get cited by AI, newsletters and posts. AI drafts in your voice, you review in little time.',
    },
    signs: {
      it: ['Il blog è fermo da mesi', 'Sai tanto ma non hai tempo di scriverlo', 'I testi fatti con l’AI suonano finti', 'Pubblichi sui social ma niente porta al sito'],
      en: ['The blog has been still for months', 'You know a lot but have no time to write it', 'AI-made texts sound fake', 'You post on social but nothing leads to the site'],
    },
    includes: {
      it: ['Piano editoriale sulle domande vere dei clienti, con parole chiave verificate', 'La tua voce salvata in una guida che l’AI segue', 'Articoli in una o più lingue, rivisti e collegati alle pagine dei servizi', 'Newsletter e post ricavati da ogni articolo', 'Script per video brevi (Reel, TikTok, Shorts) con un gancio nei primi secondi', 'Controllo mensile di cosa funziona e cosa no'],
      en: ['An editorial plan on clients’ real questions, with verified keywords', 'Your voice saved in a guide AI follows', 'Articles in one or more languages, reviewed and linked to service pages', 'Newsletters and posts derived from each article', 'Scripts for short videos (Reels, TikTok, Shorts) with a hook in the first seconds', 'A monthly check on what works and what doesn’t'],
    },
    forWhom: {
      it: ['Esperti con tanto da dire', 'Insegnanti, terapeuti, coach', 'Strutture turistiche', 'Piccole aziende B2B'],
      en: ['Experts with a lot to say', 'Teachers, therapists, coaches', 'Hospitality businesses', 'Small B2B companies'],
    },
    faq: {
      it: [
        ['Gli articoli scritti con l’AI vengono penalizzati?', 'Google penalizza i contenuti inutili, non lo strumento. Un articolo con la tua esperienza, rivisto da te, è un buon articolo.'],
        ['Quanto tempo mi chiede?', 'Di solito una breve intervista all’inizio e circa 30–45 minuti di revisione per articolo.'],
        ['Posso scriverli da solo dopo?', 'Sì: è il senso del sistema. Vedi anche il Setup AI.'],
      ],
      en: [
        ['Are AI-written articles penalised?', 'Google penalises useless content, not the tool. An article with your experience, reviewed by you, is a good article.'],
        ['How much of my time does it take?', 'Usually a short interview at the start and about 30–45 minutes of review per article.'],
        ['Can I write them myself later?', 'Yes, that’s the point of the system. See also AI Setup.'],
      ],
    },
    work: ['remo-scano-indian-music', 'anne-wuchold', 'blue-lotus-reise'],
  },
  {
    id: 'brand', pillar: 'chosen', hue: 320, serviceType: 'Brand Strategy',
    slug: { it: 'brand-posizionamento', en: 'brand-positioning' },
    name: { it: 'Brand e posizionamento', en: 'Brand & Positioning' },
    short: { it: 'Chiarezza su chi sei e cosa offri, e un’immagine che la racconta.', en: 'Clarity on who you are and what you offer, and an image that shows it.' },
    h1: { it: 'Prima di farti trovare, <em>sapere chi sei</em>.', en: 'Before getting found, <em>know who you are</em>.' },
    lead: {
      it: 'La visibilità parte dalla chiarezza. Lavoriamo insieme su cosa rappresenti, per chi e perché tu: una frase precisa su cui si costruisce tutto, dal sito ai post. Poi la traduciamo in un’immagine coerente, con l’aiuto dell’AI ma senza l’aria da modello.',
      en: 'Visibility starts with clarity. We work together on what you stand for, for whom and why you: one precise sentence everything is built on, from the site to your posts. Then we turn it into a consistent look, with AI’s help but without the template feel.',
    },
    signs: {
      it: ['Fai tante cose e non sai come presentarti', 'Ti confondono con i concorrenti', 'Ogni canale dice una cosa diversa', 'Abbassi i prezzi perché non sai spiegare il tuo valore'],
      en: ['You do many things and don’t know how to present yourself', 'People confuse you with competitors', 'Each channel says something different', 'You cut prices because you can’t explain your value'],
    },
    includes: {
      it: ['Sessioni di chiarezza: valori, cliente ideale, differenza, promessa', 'La frase di posizionamento e i messaggi chiave', 'Tono di voce scritto, da usare anche con l’AI', 'Palette, caratteri e linee guida visive essenziali', 'Immagini e grafiche create con l’AI su misura', 'Biografia e presentazione per sito, social e stampa'],
      en: ['Clarity sessions: values, ideal client, difference, promise', 'Your positioning sentence and key messages', 'A written tone of voice, usable with AI too', 'Palette, typefaces and essential visual guidelines', 'Custom AI-made images and graphics', 'Bio and introduction for site, social and press'],
    },
    forWhom: {
      it: ['Chi sta iniziando', 'Chi cambia direzione', 'Artisti e creativi', 'Professionisti che vogliono alzare il livello'],
      en: ['People getting started', 'People changing direction', 'Artists and creatives', 'Professionals stepping up'],
    },
    faq: {
      it: [
        ['Cosa c’entra il mindset con il marketing?', 'Un posizionamento che non nasce da te non regge: né con i clienti, né con gli algoritmi. Il lavoro interiore rende il messaggio credibile.'],
        ['Fai anche il logo?', 'Faccio un’identità visiva essenziale. Per un logo complesso ti metto in contatto con un grafico e lavoro con lui.'],
        ['Si può fare online?', 'Sì, tutto il percorso si fa in videochiamata.'],
      ],
      en: [
        ['What does mindset have to do with marketing?', 'Positioning that doesn’t come from you won’t hold, with clients or algorithms. The inner work makes the message credible.'],
        ['Do you design logos?', 'I create an essential visual identity. For a complex logo I bring in a designer and work with them.'],
        ['Can it be done online?', 'Yes, the whole path works over video calls.'],
      ],
    },
    work: ['federico-melis', 'ranu-giuliana-rais'],
  },
  {
    id: 'automation', pillar: 'free', hue: 175, serviceType: 'Marketing Automation',
    slug: { it: 'automazioni-chatbot', en: 'automation-chatbots' },
    name: { it: 'Automazioni e chatbot', en: 'Automation & Chatbots' },
    short: { it: 'Risposte immediate su WhatsApp e email, prenotazioni e contatti in ordine.', en: 'Instant replies on WhatsApp and email, bookings and leads in order.' },
    h1: { it: 'Nessuna richiesta <em>persa per strada</em>.', en: 'No enquiry <em>lost along the way</em>.' },
    lead: {
      it: 'Chi scrive e non riceve risposta va dal concorrente. Imposto risposte automatiche, un assistente AI addestrato sulla tua attività, prenotazioni online e un elenco ordinato dei contatti, così rispondi a tutti senza stare sempre al telefono.',
      en: 'People who write and get no reply go to a competitor. I set up automatic replies, an AI assistant trained on your business, online bookings and a tidy contact list, so everyone gets an answer without you living on your phone.',
    },
    signs: {
      it: ['Rispondi ai messaggi dopo ore, o la sera tardi', 'Le domande sono sempre le stesse', 'I contatti sono sparsi tra WhatsApp, email e quaderni', 'Non sai da dove arrivano i clienti'],
      en: ['You reply to messages hours later, or late at night', 'The questions are always the same', 'Contacts are scattered across WhatsApp, email and notebooks', 'You don’t know where clients come from'],
    },
    includes: {
      it: ['Analisi di come arrivano e come vengono gestite le richieste oggi', 'Risposte rapide e messaggi automatici su WhatsApp Business ed email', 'Assistente AI per sito o WhatsApp, con le tue informazioni e i tuoi limiti', 'Prenotazioni online collegate al calendario', 'Un CRM semplice per non perdere nessun contatto e richiamare al momento giusto', 'Promemoria e richieste di recensione dopo il servizio'],
      en: ['Analysis of how enquiries arrive and are handled today', 'Quick replies and automatic messages on WhatsApp Business and email', 'An AI assistant for your site or WhatsApp, with your information and limits', 'Online bookings linked to your calendar', 'A simple CRM so no contact is lost and follow-ups happen on time', 'Reminders and review requests after the service'],
    },
    forWhom: {
      it: ['Noleggi, escursioni, B&B', 'Studi e cliniche', 'Scuole e corsi', 'Chi lavora da solo e non può rispondere sempre'],
      en: ['Rentals, tours, B&Bs', 'Firms and clinics', 'Schools and courses', 'Solo workers who can’t always answer'],
    },
    faq: {
      it: [
        ['Il chatbot risponderà cose sbagliate?', 'Lo addestro solo sulle tue informazioni, con regole chiare su cosa non dire e quando passarti la conversazione. Lo proviamo insieme prima di accenderlo.'],
        ['Servono programmi costosi?', 'Di solito no: parto da quello che hai già (WhatsApp Business, Google Calendar, Cal.com) e aggiungo il minimo indispensabile.'],
        ['E la privacy dei clienti?', 'Uso servizi conformi al GDPR e ti preparo i testi informativi necessari.'],
      ],
      en: [
        ['Will the chatbot give wrong answers?', 'I train it only on your information, with clear rules on what not to say and when to hand over to you. We test it together before switching it on.'],
        ['Do I need expensive software?', 'Usually not: I start from what you already have (WhatsApp Business, Google Calendar, Cal.com) and add the bare minimum.'],
        ['What about client privacy?', 'I use GDPR-compliant services and prepare the notices you need.'],
      ],
    },
    work: ['escursioni-la-maddalena', 'rg-rent'],
  },
  {
    id: 'dashboard', pillar: 'free', hue: 230, serviceType: 'Marketing Analytics',
    slug: { it: 'dashboard-risultati', en: 'results-dashboard' },
    name: { it: 'Dashboard dei risultati', en: 'Results Dashboard' },
    short: { it: 'Visite, contatti, posizioni e menzioni AI in una sola pagina chiara.', en: 'Visits, enquiries, rankings and AI mentions on one clear page.' },
    h1: { it: 'I numeri che contano, <em>in una pagina</em>.', en: 'The numbers that matter, <em>on one page</em>.' },
    lead: {
      it: 'Collego Google Analytics, Search Console, la scheda Google e le richieste che ricevi in una dashboard semplice. Vedi ogni mese cosa porta clienti e cosa no, senza perderti tra dieci pannelli diversi.',
      en: 'I connect Google Analytics, Search Console, your Google profile and the enquiries you receive into one simple dashboard. Every month you see what brings clients and what doesn’t, without getting lost in ten different panels.',
    },
    signs: {
      it: ['Non sai quante richieste arrivano dal sito', 'Hai Analytics ma non lo apri mai', 'Spendi in pubblicità senza sapere cosa rende', 'Non sai se le AI ti nominano'],
      en: ['You don’t know how many enquiries come from the site', 'You have Analytics but never open it', 'You spend on ads without knowing what pays off', 'You don’t know whether AI mentions you'],
    },
    includes: {
      it: ['Analytics, Search Console e Google Business Profile configurati bene', 'Conversioni misurate: chiamate, WhatsApp, moduli, prenotazioni', 'Dashboard su Looker Studio, gratuita e sempre aggiornata', 'Monitoraggio delle menzioni nelle risposte AI', 'Banner dei cookie e privacy a norma', 'Un riassunto mensile in parole semplici, con le prossime azioni'],
      en: ['Analytics, Search Console and Google Business Profile set up properly', 'Conversions tracked: calls, WhatsApp, forms, bookings', 'A Looker Studio dashboard, free and always up to date', 'Tracking of mentions in AI answers', 'Compliant cookie banner and privacy notice', 'A plain-language monthly summary with next steps'],
    },
    forWhom: {
      it: ['Chi investe in pubblicità', 'Chi ha un sito ma non sa se funziona', 'Piccole aziende con più canali', 'Chi lavora con un’agenzia e vuole controllare'],
      en: ['Anyone investing in ads', 'Anyone with a site who doesn’t know if it works', 'Small companies with several channels', 'Anyone working with an agency who wants oversight'],
    },
    faq: {
      it: [
        ['Devo pagare un abbonamento?', 'No: Looker Studio, Analytics e Search Console sono gratuiti.'],
        ['Posso vederla dal telefono?', 'Sì, la dashboard si apre da qualsiasi dispositivo.'],
        ['Cosa sono le conversioni?', 'Le azioni che contano per te: una chiamata, un messaggio, una prenotazione. Contare quelle, non solo le visite, dice se il sito lavora.'],
      ],
      en: [
        ['Do I need a subscription?', 'No: Looker Studio, Analytics and Search Console are free.'],
        ['Can I see it on my phone?', 'Yes, the dashboard opens on any device.'],
        ['What are conversions?', 'The actions that matter to you: a call, a message, a booking. Counting those, not just visits, tells you whether the site works.'],
      ],
    },
  },
  {
    id: 'ai-setup', pillar: 'free', hue: 45, serviceType: 'AI Training and Consulting',
    slug: { it: 'setup-ai', en: 'custom-ai-setup' },
    name: { it: 'Setup AI su misura', en: 'Custom AI Setup' },
    short: { it: 'Il tuo sistema di marketing con l’AI, impostato per te e insegnato a te.', en: 'Your AI marketing system, set up for you and taught to you.' },
    h1: { it: 'Usa l’AI come un esperto, <em>senza dipendere da nessuno</em>.', en: 'Use AI like an expert, <em>without depending on anyone</em>.' },
    lead: {
      it: 'Ti preparo strumenti, istruzioni e flussi di lavoro con l’AI su misura per la tua attività, e ti insegno a usarli finché li gestisci da solo.',
      en: 'I prepare AI tools, instructions and workflows tailored to your business, and teach you to use them until you run them alone.',
    },
    signs: {
      it: ['Paghi un’agenzia per cose che potresti fare tu', 'Usi ChatGPT ma i risultati sono generici', 'Il team usa l’AI ognuno a modo suo', 'Vuoi capire cosa l’AI può fare davvero per te'],
      en: ['You pay an agency for things you could do yourself', 'You use ChatGPT but results are generic', 'Everyone on the team uses AI their own way', 'You want to know what AI can really do for you'],
    },
    includes: {
      it: ['Analisi delle attività ripetitive che l’AI può alleggerire', 'La tua voce e le tue regole salvate come istruzioni riutilizzabili (skill e progetti)', 'Flussi per articoli, post, newsletter, risposte ai clienti e preventivi', 'Sessioni pratiche individuali, online', 'Un assistente AI per la tua attività, con le tue informazioni', 'Una routine mensile semplice da seguire da soli'],
      en: ['Analysis of the repetitive tasks AI can lighten', 'Your voice and rules saved as reusable instructions (skills and projects)', 'Workflows for articles, posts, newsletters, client replies and quotes', 'Hands-on one-to-one sessions, online', 'An AI assistant for your business, with your information', 'A simple monthly routine to follow on your own'],
    },
    forWhom: {
      it: ['Freelance e professionisti', 'Studi e piccole aziende', 'Artisti e insegnanti', 'Chi vuole smettere di dipendere dalle agenzie'],
      en: ['Freelancers and professionals', 'Firms and small companies', 'Artists and teachers', 'Anyone who wants to stop depending on agencies'],
    },
    faq: {
      it: [
        ['Serve essere bravi con la tecnologia?', 'No. Parto da dove sei e uso parole semplici.'],
        ['Quali AI usi?', 'Soprattutto Claude e ChatGPT, più strumenti specifici quando servono. Scegliamo insieme in base a cosa fai e a quanto vuoi spendere.'],
        ['I miei dati restano miei?', 'Sì: ti mostro come impostare gli strumenti perché i tuoi dati non vengano usati per addestrare i modelli.'],
      ],
      en: [
        ['Do I need to be good with tech?', 'No. I start from where you are and use plain words.'],
        ['Which AIs do you use?', 'Mainly Claude and ChatGPT, plus specific tools when needed. We choose together based on what you do and what you want to spend.'],
        ['Does my data stay mine?', 'Yes: I show you how to set up the tools so your data isn’t used to train models.'],
      ],
    },
  },
];

import { moreProducts } from './products-more';
const all = [...baseProducts, ...moreProducts];
export const products: Product[] = productIds.map((id) => all.find((p) => p.id === id)!);

export const productUrl = (p: Product, lang: 'en' | 'it') => (lang === 'en' ? `/en/services/${p.slug.en}/` : `/servizi/${p.slug.it}/`);
export const productById = (id: string) => products.find((p) => p.id === id);
