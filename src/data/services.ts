// Come si lavora: quattro passi con un nome, sul modello dei pacchetti di thegeoagency.ai
// (GEO Accelerator = audit + piano; GEO Growth Partnership = lavoro continuativo).
// I singoli prodotti (Maps, GEO, SEO…) sono in src/data/products.ts: i passi li combinano.
// Nessun prezzo in euro sul sito (scelta di Remo, dicembre 2026): il prezzo arriva nella proposta scritta.
// price: riga breve sotto la card (qui: durata o condizione); null = nessuna riga.
type L = { en: string; it: string };
export interface Service {
  id: string;
  name: L;
  kicker: L;
  promise: L;
  price: L | null;
  includes: { en: string[]; it: string[] };
  forWhom: L;
}

export const services: Service[] = [
  {
    id: 'audit',
    name: { en: 'Free SEO + AI Visibility Audit', it: 'Audit Visibilità SEO + AI gratuito' },
    kicker: { en: 'Step 1 · free', it: 'Passo 1 · gratuito' },
    promise: {
      en: 'Find out how Google and AI assistants see you today — and the exact steps to be recommended tomorrow.',
      it: 'Scopri come ti vedono oggi Google e gli assistenti AI, e i passi precisi per essere consigliato domani.',
    },
    price: { en: 'Free · no commitment', it: 'Gratuito · senza impegno' },
    includes: {
      en: [
        'Why your site isn’t on page one for the searches that matter',
        'AI answer test on ChatGPT, Gemini, Perplexity and Claude with the questions your clients ask',
        'Who gets recommended instead of you — and why',
        'A written report with clear priorities',
        'A 30-minute call to go through it together',
      ],
      it: [
        'Perché il sito non è in prima pagina per le ricerche che contano',
        'Test delle risposte di ChatGPT, Gemini, Perplexity e Claude alle domande dei tuoi clienti',
        'Chi viene consigliato al posto tuo, e perché',
        'Un report scritto con le priorità',
        'Una call di 30 minuti per leggerlo insieme',
      ],
    },
    forWhom: {
      en: 'Written report + 30-minute call, no commitment.',
      it: 'Report scritto + call di 30 minuti, senza impegno.',
    },
  },
  {
    id: 'plan',
    name: { en: 'Visibility Plan', it: 'Piano Visibilità' },
    kicker: { en: 'Step 2 · strategy', it: 'Passo 2 · strategia' },
    promise: {
      en: 'The in-depth version of the audit: a full analysis and a step-by-step action plan you can carry out with me, with your team or on your own.',
      it: 'La versione approfondita dell’audit: un’analisi completa e un piano d’azione passo per passo, da realizzare con me, con il tuo team o da solo.',
    },
    price: { en: 'Delivered in 10 working days', it: 'Consegna in 10 giorni lavorativi' },
    includes: {
      en: [
        'Full audit: technical, content, Google Business Profile, authority and AI index',
        'AI prompt test report on 20–50 of your clients’ real questions',
        'Keyword strategy and content gaps, in every language you work in',
        'Missing links, reviews and citations compared with your competitors',
        'A prioritised action plan: what to do, in which order, how long it takes',
        'Two strategy calls: one to present the plan, one to check progress',
      ],
      it: [
        'Audit completo: tecnica, contenuti, scheda Google, autorevolezza e presenza nelle AI',
        'Report dei test su 20–50 domande vere dei tuoi clienti nelle AI',
        'Strategia delle parole chiave e contenuti mancanti, in tutte le lingue in cui lavori',
        'Link, recensioni e citazioni che ti mancano rispetto ai concorrenti',
        'Un piano d’azione con le priorità: cosa fare, in che ordine, in quanto tempo',
        'Due call strategiche: una per presentare il piano, una per verificare i progressi',
      ],
    },
    forWhom: {
      en: 'For anyone who wants the full picture before investing, or prefers to carry out the work in-house.',
      it: 'Per chi vuole il quadro completo prima di investire, o preferisce fare il lavoro internamente.',
    },
  },
  {
    id: 'sprint',
    name: { en: 'Sprint Start', it: 'Sprint Start' },
    kicker: { en: 'Step 3 · done with you', it: 'Passo 3 · fatto insieme' },
    promise: {
      en: 'A focused stretch of work on the priorities from the audit, combining the services you need: rank higher, be cited by AI — and know what you stand for.',
      it: 'Un periodo di lavoro concentrato sulle priorità emerse dall’audit, unendo i servizi che ti servono: salire su Google, essere citato dalle AI e sapere cosa rappresenti.',
    },
    price: { en: 'Usually 4–8 weeks', it: 'Di solito 4–8 settimane' },
    includes: {
      en: [
        'The plan’s priorities turned into concrete work, week by week',
        'SEO + GEO implementation: structure, schema, content, citations',
        'Google Business Profile and local presence fixed',
        'Work on clarity and positioning, the inner side of visibility',
        'WhatsApp support during the Sprint',
        'A final report with real ranking and AI-mention data',
      ],
      it: [
        'Le priorità del piano trasformate in lavoro concreto, settimana per settimana',
        'Implementazione SEO + GEO: struttura, schema, contenuti, citazioni',
        'Scheda Google e presenza locale sistemate',
        'Lavoro su chiarezza e posizionamento, il lato interiore della visibilità',
        'Supporto su WhatsApp durante lo Sprint',
        'Un report finale con dati reali su posizioni e menzioni AI',
      ],
    },
    forWhom: {
      en: 'The most common path after the audit.',
      it: 'Il percorso più scelto dopo l’audit.',
    },
  },
  {
    id: 'growth',
    name: { en: 'Ongoing Growth', it: 'Crescita Continua' },
    kicker: { en: 'Step 4 · month by month', it: 'Passo 4 · mese per mese' },
    promise: {
      en: 'Once the results come, we keep them growing: new content, authority and monitoring every month, without you having to think about it.',
      it: 'Quando i risultati arrivano, li facciamo crescere: contenuti nuovi, autorevolezza e controllo ogni mese, senza che tu ci debba pensare.',
    },
    price: { en: 'Month by month · only after results', it: 'Mese per mese · solo dopo i risultati' },
    includes: {
      en: [
        'New content every month, written in your voice',
        'Links, citations and press mentions built over time',
        'Structured data and technical SEO kept up to date',
        'Monthly monitoring of rankings and AI answers',
        'Google profile and reviews looked after',
        'A short monthly report and a call',
      ],
      it: [
        'Contenuti nuovi ogni mese, scritti nella tua voce',
        'Link, citazioni e uscite stampa costruiti nel tempo',
        'Dati strutturati e SEO tecnica sempre aggiornati',
        'Controllo mensile di posizioni e risposte AI',
        'Scheda Google e recensioni curate',
        'Un report mensile breve e una call',
      ],
    },
    forWhom: {
      en: 'Offered only after a Sprint has shown results.',
      it: 'Lo propongo solo dopo uno Sprint che ha dato risultati.',
    },
  },
];
