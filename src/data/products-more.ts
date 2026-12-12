// Servizi aggiunti il 12 dicembre 2026 dalle voci di thegeoagency.ai (GEO Accelerator, GEO Growth Partnership)
// ed evisionatlanta.com (Consulting & AI Dashboards, Branding & Premium AI Content). Vedi products.ts.
import type { Product } from './products';

export const moreProducts: Product[] = [
  {
    id: 'ai-monitoring', pillar: 'found', hue: 265, serviceType: 'AI Search Monitoring',
    slug: { it: 'monitoraggio-ai', en: 'ai-search-monitoring' },
    name: { it: 'Monitoraggio delle risposte AI', en: 'AI Answer Monitoring' },
    short: { it: 'Cosa dicono di te ChatGPT, Gemini, Perplexity e Google AI, ogni mese.', en: 'What ChatGPT, Gemini, Perplexity and Google AI say about you, every month.' },
    h1: { it: 'Sapere <em>cosa dice l’AI</em> di te, mese dopo mese.', en: 'Know <em>what AI says</em> about you, month after month.' },
    lead: {
      it: 'Costruisco la lista delle domande che fanno i tuoi clienti e la ripeto ogni mese sulle principali AI. Vedi quando compari, con quali parole ti descrivono, quali fonti usano e chi viene consigliato al posto tuo.',
      en: 'I build the list of questions your clients ask and run it every month on the main AIs. You see when you appear, how they describe you, which sources they use and who gets recommended instead.',
    },
    signs: {
      it: ['Non sai se le AI ti nominano', 'Hai fatto lavoro di GEO e vuoi vedere se funziona', 'Un concorrente compare sempre e non capisci perché', 'Le AI dicono cose vecchie o sbagliate su di te'],
      en: ['You don’t know whether AI mentions you', 'You did GEO work and want to see if it works', 'A competitor always appears and you don’t know why', 'AI says outdated or wrong things about you'],
    },
    includes: {
      it: ['Lista di 20–50 domande vere, in italiano e in altre lingue', 'Test mensile su ChatGPT, Gemini, Perplexity, Claude e AI Overview di Google', 'Quota di presenza rispetto ai concorrenti', 'Fonti citate dalle AI e quali mancano a te', 'Errori nelle risposte e come correggerli', 'Report mensile breve con le prossime azioni'],
      en: ['A list of 20–50 real questions, in Italian and other languages', 'Monthly test on ChatGPT, Gemini, Perplexity, Claude and Google AI Overviews', 'Share of presence versus competitors', 'Sources AI cites and which ones you lack', 'Errors in answers and how to fix them', 'A short monthly report with next steps'],
    },
    forWhom: {
      it: ['Chi ha già fatto lavoro di GEO', 'Marchi con concorrenti agguerriti', 'Strutture turistiche', 'Professionisti molto cercati'],
      en: ['Anyone who already did GEO work', 'Brands with tough competitors', 'Hospitality businesses', 'Much-searched professionals'],
    },
    faq: {
      it: [
        ['Le risposte delle AI non cambiano ogni volta?', 'Sì, per questo ripeto ogni domanda più volte e guardo la tendenza, non la singola risposta.'],
        ['Serve un abbonamento a qualche strumento?', 'Uso strumenti miei e controlli diretti; se serve uno strumento a pagamento te lo dico prima.'],
      ],
      en: [
        ['Don’t AI answers change every time?', 'Yes, so I repeat each question several times and look at the trend, not a single answer.'],
        ['Do I need a tool subscription?', 'I use my own tools and direct checks; if a paid tool is needed I tell you first.'],
      ],
    },
  },
  {
    id: 'entity', pillar: 'found', hue: 240, serviceType: 'Entity SEO',
    slug: { it: 'entita-knowledge-graph', en: 'entity-seo-knowledge-graph' },
    name: { it: 'Entità e Knowledge Graph', en: 'Entity SEO & Knowledge Graph' },
    short: { it: 'Far capire a Google e alle AI chi sei: dati strutturati, profili e scheda informativa.', en: 'Make Google and AI understand who you are: structured data, profiles and knowledge panel.' },
    h1: { it: 'Per le AI non sei un sito. <em>Sei un’entità.</em>', en: 'To AI you’re not a website. <em>You’re an entity.</em>' },
    lead: {
      it: 'Google e le AI ragionano per entità: persone, aziende, luoghi, prodotti, collegati tra loro. Rendo chiaro chi sei, cosa fai e dove, con dati strutturati e profili coerenti, così vieni riconosciuto e citato correttamente.',
      en: 'Google and AI think in entities: people, companies, places, products, linked together. I make clear who you are, what you do and where, with structured data and consistent profiles, so you’re recognised and cited correctly.',
    },
    signs: {
      it: ['Cercando il tuo nome non compare una scheda informativa', 'Le AI ti confondono con qualcun altro', 'Hai profili sparsi con dati diversi', 'Il sito non ha dati strutturati'],
      en: ['Searching your name shows no knowledge panel', 'AI confuses you with someone else', 'Your profiles are scattered with different details', 'Your site has no structured data'],
    },
    includes: {
      it: ['Analisi di come Google e le AI ti vedono oggi come entità', 'Dati strutturati completi (Organization, Person, LocalBusiness, Service, FAQ)', 'Profili coerenti su LinkedIn, directory, piattaforme di settore e, quando ha senso, Wikidata', 'Pagina «chi sono» scritta per essere capita dalle macchine e dalle persone', 'Collegamenti tra te, la tua attività e i tuoi lavori', 'Richiesta della scheda informativa di Google quando possibile'],
      en: ['Analysis of how Google and AI see you as an entity today', 'Complete structured data (Organization, Person, LocalBusiness, Service, FAQ)', 'Consistent profiles on LinkedIn, directories, industry platforms and, when it fits, Wikidata', 'An “about” page written for machines and people', 'Links between you, your business and your work', 'Claiming the Google knowledge panel when possible'],
    },
    forWhom: {
      it: ['Professionisti e consulenti', 'Artisti e autori', 'Aziende con un nome comune', 'Chi ha cambiato nome o marchio'],
      en: ['Professionals and consultants', 'Artists and authors', 'Companies with a common name', 'Anyone who changed name or brand'],
    },
    faq: {
      it: [
        ['Cos’è il Knowledge Graph?', 'È la banca dati di Google che collega persone, aziende e cose. Le AI usano basi simili per capire di chi parlano.'],
        ['Mi metti su Wikipedia?', 'No: Wikipedia ha regole severe sulla notorietà. Lavoro su fonti dove ha senso esserci, e su Wikidata solo quando i dati sono verificabili.'],
      ],
      en: [
        ['What is the Knowledge Graph?', 'It’s Google’s database linking people, companies and things. AI uses similar bases to understand who it’s talking about.'],
        ['Will you put me on Wikipedia?', 'No: Wikipedia has strict notability rules. I work on sources where it makes sense to be, and on Wikidata only when the data is verifiable.'],
      ],
    },
  },
  {
    id: 'keywords', pillar: 'found', hue: 195, serviceType: 'Keyword Research',
    slug: { it: 'parole-chiave-strategia', en: 'keyword-content-strategy' },
    name: { it: 'Parole chiave e contenuti mancanti', en: 'Keyword & Content Gap Strategy' },
    short: { it: 'Le ricerche che portano clienti e le pagine che ti mancano per conquistarle.', en: 'The searches that bring clients and the pages you need to win them.' },
    h1: { it: 'Prima di scrivere, <em>sapere cosa cercano</em>.', en: 'Before writing, <em>know what they search</em>.' },
    lead: {
      it: 'Trovo con dati reali cosa cercano i tuoi clienti su Google e cosa chiedono alle AI, confronto con quello che hai e con quello che hanno i concorrenti, e ti consegno la lista delle pagine e degli articoli da fare, in ordine di priorità.',
      en: 'With real data I find what your clients search on Google and ask AI, compare it with what you have and what competitors have, and hand you the list of pages and articles to create, in order of priority.',
    },
    signs: {
      it: ['Scrivi articoli ma non portano visite', 'Non sai su quali ricerche puntare', 'I concorrenti escono su ricerche che tu non copri', 'Vuoi entrare in un mercato estero'],
      en: ['You write articles but they bring no visits', 'You don’t know which searches to target', 'Competitors rank for searches you don’t cover', 'You want to enter a foreign market'],
    },
    includes: {
      it: ['Ricerca di parole chiave con volumi e difficoltà reali', 'Domande frequenti dei clienti, anche dalle AI e dai forum', 'Analisi dei contenuti mancanti rispetto a 3–5 concorrenti', 'Mappa: una pagina per ogni intento di ricerca', 'Piano editoriale con priorità', 'Versioni in altre lingue, se lavori con l’estero'],
      en: ['Keyword research with real volumes and difficulty', 'Clients’ frequent questions, also from AI and forums', 'Content gap analysis against 3–5 competitors', 'A map: one page per search intent', 'An editorial plan with priorities', 'Versions in other languages, if you work abroad'],
    },
    forWhom: {
      it: ['Chi vuole un blog che porti clienti', 'Turismo con clienti stranieri', 'Negozi online', 'Chi rifà il sito'],
      en: ['Anyone wanting a blog that brings clients', 'Tourism with foreign clients', 'Online shops', 'Anyone rebuilding their site'],
    },
    faq: {
      it: [
        ['Posso scrivere io dopo?', 'Sì: ricevi il piano completo, puoi scrivere da solo, con l’AI o con me.'],
        ['Che strumenti usi?', 'Semrush e Search Console per i dati, più ricerca diretta nelle AI.'],
      ],
      en: [
        ['Can I write myself afterwards?', 'Yes: you get the full plan and can write alone, with AI or with me.'],
        ['Which tools do you use?', 'Semrush and Search Console for data, plus direct research in AI tools.'],
      ],
    },
  },
  {
    id: 'pr', pillar: 'found', hue: 15, serviceType: 'Digital PR',
    slug: { it: 'comunicati-stampa-pr', en: 'press-releases-digital-pr' },
    name: { it: 'Comunicati stampa e PR digitale', en: 'Press Releases & Digital PR' },
    short: { it: 'Articoli, interviste e menzioni su testate e siti che Google e le AI leggono.', en: 'Articles, interviews and mentions on outlets Google and AI read.' },
    h1: { it: 'Farti raccontare <em>da chi ha voce</em>.', en: 'Get covered <em>by those with a voice</em>.' },
    lead: {
      it: 'Le AI citano le fonti di cui si fidano: giornali, riviste di settore, podcast, siti autorevoli. Trovo le notizie vere nella tua attività, scrivo comunicati e proposte e li porto alle testate giuste.',
      en: 'AI cites sources it trusts: newspapers, trade magazines, podcasts, authoritative sites. I find the real news in your business, write releases and pitches and take them to the right outlets.',
    },
    signs: {
      it: ['Hai una novità (apertura, evento, premio) e nessuno ne parla', 'Su di te non ci sono articoli', 'Vuoi essere riconosciuto come esperto', 'Lanci un prodotto o un progetto'],
      en: ['You have news (opening, event, award) and nobody covers it', 'There are no articles about you', 'You want to be recognised as an expert', 'You’re launching a product or project'],
    },
    includes: {
      it: ['Ricerca degli spunti notiziabili e degli angoli giusti', 'Comunicati stampa in italiano e in inglese', 'Lista di testate, blog e podcast del tuo settore e della tua zona', 'Proposte personalizzate ai giornalisti', 'Pubblicazione su siti di comunicati quando serve', 'Raccolta e collegamento di tutte le uscite al tuo sito'],
      en: ['Research of newsworthy hooks and the right angles', 'Press releases in Italian and English', 'A list of outlets, blogs and podcasts in your field and area', 'Personalised pitches to journalists', 'Distribution on press release sites when useful', 'Collecting and linking all coverage to your site'],
    },
    forWhom: {
      it: ['Eventi e festival', 'Artisti e autori', 'Aziende che lanciano qualcosa', 'Professionisti esperti'],
      en: ['Events and festivals', 'Artists and authors', 'Companies launching something', 'Expert professionals'],
    },
    faq: {
      it: [
        ['Mi garantisci un articolo?', 'No, nessuno può garantire la stampa. Garantisco proposte curate alle persone giuste.'],
        ['Serve una notizia grande?', 'No: per testate locali e di settore basta una storia vera e utile per i loro lettori.'],
      ],
      en: [
        ['Can you guarantee an article?', 'No, nobody can guarantee press. I guarantee well-made pitches to the right people.'],
        ['Do I need big news?', 'No: for local and trade outlets a true story useful to their readers is enough.'],
      ],
    },
    work: ['sardinia-yoga-festival', 'federico-melis'],
  },
  {
    id: 'visual-identity', pillar: 'chosen', hue: 335, serviceType: 'Visual Identity Design',
    slug: { it: 'identita-visiva', en: 'visual-identity' },
    name: { it: 'Identità visiva', en: 'Visual Identity' },
    short: { it: 'Colori, caratteri, logo essenziale e regole visive che ti fanno riconoscere.', en: 'Colours, typefaces, an essential logo and visual rules that make you recognisable.' },
    h1: { it: 'Riconoscibile <em>al primo sguardo</em>.', en: 'Recognisable <em>at first glance</em>.' },
    lead: {
      it: 'Un’immagine curata dice che sei affidabile prima ancora che qualcuno legga. Creo un’identità visiva essenziale e coerente, che puoi usare da solo sul sito, sui social e nei materiali, anche con l’AI.',
      en: 'A cared-for image says you’re trustworthy before anyone reads a word. I create an essential, consistent visual identity you can use yourself on your site, social media and materials, with AI too.',
    },
    signs: {
      it: ['Ogni materiale ha uno stile diverso', 'Il logo è vecchio o fatto in fretta', 'Sembri meno professionale di quanto sei', 'Vuoi alzare i prezzi e l’immagine non regge'],
      en: ['Every material has a different style', 'Your logo is old or rushed', 'You look less professional than you are', 'You want to raise prices and the image doesn’t hold'],
    },
    includes: {
      it: ['Direzione visiva partendo dal posizionamento', 'Palette colori e caratteri', 'Logo essenziale o ritocco di quello esistente', 'Modelli per post, storie e presentazioni', 'Linee guida in un documento semplice', 'Istruzioni per mantenere lo stile anche con l’AI'],
      en: ['Visual direction starting from your positioning', 'Colour palette and typefaces', 'An essential logo or a refresh of the existing one', 'Templates for posts, stories and presentations', 'Guidelines in a simple document', 'Instructions to keep the style with AI too'],
    },
    forWhom: {
      it: ['Chi parte da zero', 'Chi fa un salto di livello', 'Strutture e ritiri', 'Artigiani e artisti'],
      en: ['People starting from zero', 'Anyone stepping up', 'Venues and retreats', 'Craftspeople and artists'],
    },
    faq: {
      it: [
        ['Il logo è fatto con l’AI?', 'L’AI aiuta a esplorare idee; la versione finale è disegnata e pulita a mano, così è tua e utilizzabile ovunque.'],
        ['E se mi serve un logo complesso?', 'Coinvolgo un grafico di fiducia e coordino io il lavoro.'],
      ],
      en: [
        ['Is the logo made with AI?', 'AI helps explore ideas; the final version is drawn and cleaned by hand, so it’s yours and usable anywhere.'],
        ['What if I need a complex logo?', 'I bring in a trusted designer and coordinate the work.'],
      ],
    },
    work: ['ranu-giuliana-rais', 'sardinia-retreat'],
  },
  {
    id: 'landing', pillar: 'chosen', hue: 300, serviceType: 'Landing Page Design',
    slug: { it: 'landing-page-funnel', en: 'landing-pages-funnels' },
    name: { it: 'Landing page e funnel', en: 'Landing Pages & Funnels' },
    short: { it: 'Pagine veloci per una campagna, un evento o un servizio, costruite per convertire.', en: 'Fast pages for a campaign, an event or a service, built to convert.' },
    h1: { it: 'Una pagina, <em>un obiettivo</em>.', en: 'One page, <em>one goal</em>.' },
    lead: {
      it: 'Costruisco pagine di atterraggio e percorsi brevi (pagina, modulo, conferma, follow-up) per vendere un servizio, riempire un evento o raccogliere contatti, con testi pensati per chi deve decidere.',
      en: 'I build landing pages and short paths (page, form, confirmation, follow-up) to sell a service, fill an event or collect leads, with copy written for people who need to decide.',
    },
    signs: {
      it: ['Fai pubblicità che porta alla homepage', 'Hai un evento o un corso da riempire', 'Le visite arrivano ma nessuno compila il modulo', 'Vuoi provare un’offerta nuova'],
      en: ['Your ads lead to the homepage', 'You have an event or course to fill', 'Visits come but nobody fills the form', 'You want to test a new offer'],
    },
    includes: {
      it: ['Strategia della pagina: per chi, quale obiettivo, quale prova', 'Testi persuasivi e domande frequenti', 'Pagina veloce su telefono, in una o più lingue', 'Modulo, prenotazione o pagamento collegati', 'Email o WhatsApp di conferma e di follow-up', 'Misurazione delle conversioni'],
      en: ['Page strategy: for whom, which goal, which proof', 'Persuasive copy and FAQs', 'A fast page on phones, in one or more languages', 'Form, booking or payment connected', 'Confirmation and follow-up email or WhatsApp', 'Conversion tracking'],
    },
    forWhom: {
      it: ['Eventi, ritiri e corsi', 'Campagne pubblicitarie', 'Lanci di prodotto', 'Professionisti con un servizio di punta'],
      en: ['Events, retreats and courses', 'Ad campaigns', 'Product launches', 'Professionals with a flagship service'],
    },
    faq: {
      it: [
        ['Posso usarla con la pubblicità su Meta o Google?', 'Sì, è pensata per quello, con la misurazione già impostata.'],
        ['In quanto tempo è pronta?', 'Di solito in pochi giorni, testi compresi.'],
      ],
      en: [
        ['Can I use it with Meta or Google ads?', 'Yes, it’s built for that, with tracking already set up.'],
        ['How fast is it ready?', 'Usually within a few days, copy included.'],
      ],
    },
    work: ['sardinia-yoga-festival'],
  },
  {
    id: 'copywriting', pillar: 'chosen', hue: 10, serviceType: 'Copywriting',
    slug: { it: 'copywriting', en: 'copywriting' },
    name: { it: 'Copywriting che convince', en: 'Persuasive Copywriting' },
    short: { it: 'Testi per sito, offerte ed email che spiegano il tuo valore e portano all’azione.', en: 'Copy for your site, offers and emails that explains your value and leads to action.' },
    h1: { it: 'Le parole giuste <em>vendono per te</em>.', en: 'The right words <em>sell for you</em>.' },
    lead: {
      it: 'Riscrivo i testi del sito, delle offerte, delle email e delle presentazioni partendo da come parlano i tuoi clienti. Chiari per le persone, comprensibili per Google e le AI, e con una sola azione chiara alla fine.',
      en: 'I rewrite your site, offer, email and presentation copy starting from how your clients talk. Clear for people, understandable for Google and AI, with one clear action at the end.',
    },
    signs: {
      it: ['Il sito parla di te, non del cliente', 'Spieghi a voce benissimo, per iscritto no', 'Ricevi domande a cui il sito dovrebbe già rispondere', 'Le offerte non vengono capite'],
      en: ['Your site talks about you, not the client', 'You explain brilliantly in person, not in writing', 'You get questions the site should already answer', 'Your offers aren’t understood'],
    },
    includes: {
      it: ['Breve intervista e analisi delle parole dei clienti', 'Testi di homepage, servizi e chi sono', 'Pagine offerta e domande frequenti', 'Email di benvenuto e di vendita', 'Testi in italiano e in inglese scritti per ogni lingua', 'La tua voce salvata per usarla con l’AI'],
      en: ['A short interview and analysis of clients’ words', 'Homepage, services and about copy', 'Offer pages and FAQs', 'Welcome and sales emails', 'Italian and English copy written for each language', 'Your voice saved to use with AI'],
    },
    forWhom: {
      it: ['Professionisti e consulenti', 'Strutture turistiche', 'Corsi e formazione', 'Chi rifà il sito'],
      en: ['Professionals and consultants', 'Hospitality businesses', 'Courses and training', 'Anyone rebuilding their site'],
    },
    faq: {
      it: [
        ['Scrivi tu o l’AI?', 'Lavoro con l’AI come assistente, ma struttura, scelte e revisione sono mie, sulla base della tua voce.'],
        ['Scrivi anche in tedesco?', 'Ho realizzato siti in tedesco; per testi delicati li faccio rivedere da un madrelingua.'],
      ],
      en: [
        ['Do you write it or does AI?', 'I work with AI as an assistant, but structure, choices and review are mine, based on your voice.'],
        ['Do you write in German too?', 'I’ve built sites in German; for sensitive copy I have a native speaker review it.'],
      ],
    },
  },
  {
    id: 'short-video', pillar: 'chosen', hue: 350, serviceType: 'Short-form Video Strategy',
    slug: { it: 'video-brevi-social', en: 'short-form-video' },
    name: { it: 'Video brevi e contenuti del fondatore', en: 'Short Video & Founder-led Content' },
    short: { it: 'Reel, TikTok e Shorts con la tua faccia e la tua voce: idee, ganci, script, montaggio.', en: 'Reels, TikTok and Shorts with your face and voice: ideas, hooks, scripts, editing.' },
    h1: { it: 'La tua voce, <em>in 30 secondi</em>.', en: 'Your voice, <em>in 30 seconds</em>.' },
    lead: {
      it: 'Le persone si fidano delle persone. Ti aiuto a raccontare il tuo lavoro in video brevi autentici, senza aria da pubblicità: idee dalle domande dei clienti, ganci nei primi secondi, script, montaggio e un ritmo sostenibile.',
      en: 'People trust people. I help you tell your work in short, authentic videos without the ad feel: ideas from clients’ questions, hooks in the first seconds, scripts, editing and a sustainable pace.',
    },
    signs: {
      it: ['Sai che dovresti fare video ma non sai da dove partire', 'Pubblichi ma nessuno guarda fino alla fine', 'Ti blocchi davanti alla telecamera', 'I social non portano clienti'],
      en: ['You know you should make videos but don’t know where to start', 'You post but nobody watches to the end', 'You freeze in front of the camera', 'Social media brings no clients'],
    },
    includes: {
      it: ['Idee dai problemi e dalle domande dei tuoi clienti', 'Ganci e script brevi, nella tua voce', 'Indicazioni semplici per girare col telefono', 'Montaggio con sottotitoli e testi a schermo', 'Calendario di pubblicazione e didascalie', 'Controllo dei numeri e di cosa funziona'],
      en: ['Ideas from your clients’ problems and questions', 'Hooks and short scripts, in your voice', 'Simple tips to shoot on your phone', 'Editing with subtitles and on-screen text', 'Posting calendar and captions', 'A check of the numbers and what works'],
    },
    forWhom: {
      it: ['Insegnanti, coach, terapeuti', 'Artisti e musicisti', 'Ristoranti e attività locali', 'Fondatori di piccole aziende'],
      en: ['Teachers, coaches, therapists', 'Artists and musicians', 'Restaurants and local businesses', 'Small business founders'],
    },
    faq: {
      it: [
        ['Devo per forza metterci la faccia?', 'Aiuta molto, ma esistono formati con voce, mani o testo animato.'],
        ['Fai anche video con l’AI?', 'Sì, per alcuni formati: li uso dove servono e li segnalo come contenuti AI quando le piattaforme lo chiedono.'],
      ],
      en: [
        ['Do I have to show my face?', 'It helps a lot, but there are formats with voice, hands or animated text.'],
        ['Do you make AI videos too?', 'Yes, for some formats: I use them where they fit and label them as AI content when platforms require it.'],
      ],
    },
  },
  {
    id: 'ai-creative', pillar: 'chosen', hue: 30, serviceType: 'AI Creative Production',
    slug: { it: 'grafiche-immagini-ai', en: 'ai-creative-assets' },
    name: { it: 'Grafiche e immagini con l’AI', en: 'AI Creative Assets' },
    short: { it: 'Foto prodotto, grafiche, banner e materiali su misura, prodotti con l’AI nel tuo stile.', en: 'Product shots, graphics, banners and custom materials, made with AI in your style.' },
    h1: { it: 'Materiali curati, <em>senza un’agenzia</em>.', en: 'Polished materials, <em>without an agency</em>.' },
    lead: {
      it: 'Con l’AI e un buon metodo si producono immagini, grafiche e piccoli video di qualità, coerenti con la tua identità, in una frazione del tempo. Preparo i materiali e una libreria di prompt per continuare da solo.',
      en: 'With AI and a good method you can produce quality images, graphics and short videos, consistent with your identity, in a fraction of the time. I prepare the materials and a prompt library so you can continue alone.',
    },
    signs: {
      it: ['Usi foto di repertorio che sembrano finte', 'Ti servono grafiche ogni settimana', 'Un servizio fotografico costa troppo per ora', 'Le immagini fatte con l’AI sembrano tutte uguali'],
      en: ['You use stock photos that look fake', 'You need graphics every week', 'A photo shoot costs too much right now', 'Your AI images all look the same'],
    },
    includes: {
      it: ['Stile visivo definito partendo dalla tua identità', 'Immagini per sito, social e pubblicità', 'Foto prodotto e ambientazioni da foto reali', 'Banner, copertine, volantini e presentazioni', 'Brevi animazioni e video', 'Libreria di prompt e modelli da riusare'],
      en: ['A defined visual style based on your identity', 'Images for your site, social media and ads', 'Product shots and scenes from real photos', 'Banners, covers, flyers and presentations', 'Short animations and videos', 'A library of reusable prompts and templates'],
    },
    forWhom: {
      it: ['Negozi e artigiani', 'Ristoranti e strutture', 'Eventi', 'Chi pubblica molto sui social'],
      en: ['Shops and craftspeople', 'Restaurants and venues', 'Events', 'Anyone posting a lot on social'],
    },
    faq: {
      it: [
        ['Le immagini AI sono legali da usare?', 'Sì, con gli strumenti giusti e senza copiare opere, persone reali o marchi altrui. Ti spiego cosa evitare.'],
        ['Sostituisce il fotografo?', 'No per i momenti che contano davvero; sì per tanti materiali di tutti i giorni.'],
      ],
      en: [
        ['Are AI images legal to use?', 'Yes, with the right tools and without copying works, real people or others’ brands. I explain what to avoid.'],
        ['Does it replace a photographer?', 'Not for the moments that really matter; yes for many everyday materials.'],
      ],
    },
  },
  {
    id: 'workflow-audit', pillar: 'free', hue: 160, serviceType: 'Operations Audit',
    slug: { it: 'audit-processi-strumenti', en: 'workflow-tools-audit' },
    name: { it: 'Audit dei processi e degli strumenti', en: 'Workflow & Tools Audit' },
    short: { it: 'Dove perdi tempo e clienti: richieste, strumenti, passaggi, e cosa automatizzare prima.', en: 'Where you lose time and clients: enquiries, tools, handoffs, and what to automate first.' },
    h1: { it: 'Trovare <em>dove si perde</em> tempo e denaro.', en: 'Find <em>where time and money leak</em>.' },
    lead: {
      it: 'Guardo con te come lavori oggi: come arrivano le richieste, quanto ci metti a rispondere, quali programmi usi, dove le cose si perdono. Ti consegno una mappa chiara e un piano di automazioni in ordine di guadagno.',
      en: 'I look with you at how you work today: how enquiries arrive, how long you take to reply, which tools you use, where things get lost. You get a clear map and an automation plan ordered by payoff.',
    },
    signs: {
      it: ['Paghi tanti abbonamenti e ne usi pochi', 'Le stesse informazioni le scrivi tre volte', 'Non sai quante richieste perdi', 'Vuoi crescere senza assumere'],
      en: ['You pay many subscriptions and use few', 'You type the same information three times', 'You don’t know how many enquiries you lose', 'You want to grow without hiring'],
    },
    includes: {
      it: ['Intervista e osservazione di una settimana tipo', 'Mappa del percorso del cliente, dal primo contatto al pagamento', 'Elenco degli strumenti, dei costi e dei doppioni', 'Tempo di risposta e richieste perse stimate', 'Piano di automazioni con priorità e risparmio atteso', 'Una call per decidere insieme da dove partire'],
      en: ['An interview and look at a typical week', 'A map of the client journey, from first contact to payment', 'A list of tools, costs and overlaps', 'Response time and estimated lost enquiries', 'An automation plan with priorities and expected savings', 'A call to decide together where to start'],
    },
    forWhom: {
      it: ['Studi e cliniche', 'Noleggi e servizi', 'Piccole aziende con un team', 'Chi lavora da solo e non ce la fa più'],
      en: ['Firms and clinics', 'Rentals and services', 'Small companies with a team', 'Solo workers who are overwhelmed'],
    },
    faq: {
      it: [
        ['Mi farai cambiare tutti i programmi?', 'No: prima si sfrutta meglio quello che hai, poi si aggiunge solo ciò che si ripaga.'],
        ['Quanto dura?', 'Di solito una o due settimane, con poche ore del tuo tempo.'],
      ],
      en: [
        ['Will you make me change all my software?', 'No: first we make better use of what you have, then add only what pays for itself.'],
        ['How long does it take?', 'Usually one or two weeks, with a few hours of your time.'],
      ],
    },
  },
  {
    id: 'voice-agent', pillar: 'free', hue: 185, serviceType: 'AI Voice and Chat Agents',
    slug: { it: 'assistente-vocale-ai', en: 'ai-voice-agent' },
    name: { it: 'Assistente vocale AI e chiamate perse', en: 'AI Voice Agent & Missed Calls' },
    short: { it: 'Un assistente che risponde al telefono, qualifica e prenota, e richiama chi non trova risposta.', en: 'An assistant that answers the phone, qualifies and books, and texts back missed callers.' },
    h1: { it: 'Il telefono <em>risponde sempre</em>.', en: 'The phone <em>always answers</em>.' },
    lead: {
      it: 'Imposto un assistente vocale AI che risponde quando non puoi, dà le informazioni base, raccoglie i dati e fissa appuntamenti; e un messaggio automatico in pochi secondi a chi chiama e non trova risposta.',
      en: 'I set up an AI voice assistant that answers when you can’t, gives basic information, collects details and books appointments; plus an automatic text within seconds to anyone who calls and gets no answer.',
    },
    signs: {
      it: ['Perdi chiamate mentre lavori', 'Molti chiamano fuori orario', 'La segreteria non la ascolta nessuno', 'Le chiamate sono sempre le stesse domande'],
      en: ['You miss calls while working', 'Many people call after hours', 'Nobody listens to voicemail', 'Calls are always the same questions'],
    },
    includes: {
      it: ['Copione e regole dell’assistente, scritti con te', 'Voce naturale in italiano e in altre lingue', 'Messaggio automatico (SMS o WhatsApp) per le chiamate perse', 'Prenotazione collegata al calendario', 'Riepilogo di ogni chiamata per email', 'Passaggio a te quando serve una persona'],
      en: ['The assistant’s script and rules, written with you', 'Natural voice in Italian and other languages', 'Automatic text (SMS or WhatsApp) for missed calls', 'Booking linked to your calendar', 'A summary of every call by email', 'Handover to you when a person is needed'],
    },
    forWhom: {
      it: ['Noleggi e servizi a domicilio', 'Studi medici e dentisti', 'Ristoranti', 'Artigiani sempre in cantiere'],
      en: ['Rentals and home services', 'Clinics and dentists', 'Restaurants', 'Tradespeople always on site'],
    },
    faq: {
      it: [
        ['I clienti capiscono che è un’AI?', 'Sì, lo dichiara sempre all’inizio: è corretto e la gente lo accetta se l’assistente è utile.'],
        ['Quanto costa la linea?', 'Le piattaforme vocali hanno un costo al minuto; te lo stimo prima in base alle tue chiamate.'],
      ],
      en: [
        ['Do callers know it’s AI?', 'Yes, it always says so at the start: it’s fair, and people accept it when the assistant is useful.'],
        ['What does the line cost?', 'Voice platforms charge per minute; I estimate it first from your call volume.'],
      ],
    },
    work: ['rg-rent'],
  },
  {
    id: 'crm', pillar: 'free', hue: 215, serviceType: 'CRM Implementation',
    slug: { it: 'crm-gestione-contatti', en: 'crm-lead-management' },
    name: { it: 'CRM e gestione dei contatti', en: 'CRM & Lead Management' },
    short: { it: 'Ogni richiesta in un posto solo, con promemoria e priorità: nessun cliente perso.', en: 'Every enquiry in one place, with reminders and priorities: no client lost.' },
    h1: { it: 'Ogni contatto, <em>al posto giusto</em>.', en: 'Every lead, <em>in the right place</em>.' },
    lead: {
      it: 'Imposto un CRM semplice, adatto a te: ogni richiesta da sito, WhatsApp, email e telefono finisce lì, con lo stato, il prossimo passo e un promemoria. Vedi subito chi richiamare e quanto vale ciò che hai in corso.',
      en: 'I set up a simple CRM that fits you: every enquiry from site, WhatsApp, email and phone lands there, with status, next step and a reminder. You see at once who to call back and what your pipeline is worth.',
    },
    signs: {
      it: ['I contatti sono sparsi ovunque', 'Ti dimentichi di richiamare', 'Non sai quanti preventivi hai aperti', 'In più persone non sapete chi segue chi'],
      en: ['Contacts are scattered everywhere', 'You forget to call back', 'You don’t know how many quotes are open', 'In a team nobody knows who handles whom'],
    },
    includes: {
      it: ['Scelta dello strumento giusto (anche gratuito)', 'Fasi del percorso cliente su misura', 'Collegamento di sito, moduli, WhatsApp ed email', 'Priorità dei contatti più promettenti', 'Promemoria e messaggi automatici', 'Formazione e una routine settimanale di 15 minuti'],
      en: ['Choosing the right tool (free ones too)', 'Custom client journey stages', 'Connecting site, forms, WhatsApp and email', 'Prioritising the most promising leads', 'Reminders and automatic messages', 'Training and a 15-minute weekly routine'],
    },
    forWhom: {
      it: ['Studi professionali', 'Agenzie e consulenti', 'Strutture con molte richieste', 'Chi vende servizi su preventivo'],
      en: ['Professional firms', 'Agencies and consultants', 'Venues with many enquiries', 'Anyone selling quote-based services'],
    },
    faq: {
      it: [
        ['Quale CRM usi?', 'Dipende da te: da un foglio ben fatto a HubSpot, Zoho o simili. Scelgo il più semplice che fa il lavoro.'],
        ['E i dati dei clienti?', 'Strumenti conformi al GDPR e accessi solo a chi serve.'],
      ],
      en: [
        ['Which CRM do you use?', 'It depends on you: from a well-built sheet to HubSpot, Zoho or similar. I pick the simplest one that does the job.'],
        ['What about client data?', 'GDPR-compliant tools and access only for those who need it.'],
      ],
    },
  },
  {
    id: 'workshop', pillar: 'free', hue: 55, serviceType: 'AI Workshop',
    slug: { it: 'workshop-ai', en: 'ai-workshops' },
    name: { it: 'Workshop AI per team', en: 'AI Workshops for Teams' },
    short: { it: 'Mezza giornata pratica per usare l’AI nel lavoro di tutti i giorni, sui vostri casi reali.', en: 'A hands-on half day to use AI in everyday work, on your real cases.' },
    h1: { it: 'Tutto il team, <em>sulla stessa pagina</em>.', en: 'The whole team, <em>on the same page</em>.' },
    lead: {
      it: 'Un workshop pratico, online o in presenza, costruito sui compiti reali del vostro studio o azienda: email, documenti, ricerche, contenuti, risposte ai clienti. Ognuno esce con strumenti e istruzioni pronti da usare.',
      en: 'A hands-on workshop, online or in person, built on your firm’s real tasks: emails, documents, research, content, client replies. Everyone leaves with tools and instructions ready to use.',
    },
    signs: {
      it: ['Il team usa l’AI a caso, o non la usa', 'Temete errori o fughe di dati', 'Volete risparmiare ore ogni settimana', 'Serve una base comune prima di automatizzare'],
      en: ['The team uses AI randomly, or not at all', 'You fear mistakes or data leaks', 'You want to save hours every week', 'You need a common base before automating'],
    },
    includes: {
      it: ['Raccolta dei compiti reali prima del workshop', 'Mezza giornata pratica, online o in presenza', 'Regole d’uso sicuro e privacy', 'Istruzioni e prompt condivisi per il team', 'Materiale da conservare', 'Una sessione di domande dopo due settimane'],
      en: ['Collecting real tasks before the workshop', 'A hands-on half day, online or in person', 'Safe-use and privacy rules', 'Shared instructions and prompts for the team', 'Materials to keep', 'A Q&A session two weeks later'],
    },
    forWhom: {
      it: ['Studi legali, commerciali, tecnici', 'Piccole e medie imprese', 'Scuole e associazioni', 'Team di marketing'],
      en: ['Law, accounting and technical firms', 'Small and medium businesses', 'Schools and associations', 'Marketing teams'],
    },
    faq: {
      it: [
        ['Serve una base tecnica?', 'No, si parte da zero e si arriva a cose concrete.'],
        ['Si può fare in inglese?', 'Sì, in italiano o in inglese.'],
      ],
      en: [
        ['Is technical knowledge needed?', 'No, we start from zero and get to concrete results.'],
        ['Can it be in English?', 'Yes, in Italian or English.'],
      ],
    },
  },
];
