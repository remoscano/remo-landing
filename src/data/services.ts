// L'offerta: tre prodotti chiari, pensati per un consulente che lavora da solo.
// Prezzi: modificali qui. price: null = sul sito appare "su richiesta".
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
    name: { en: 'AI Visibility Audit', it: 'Audit di Visibilità AI' },
    kicker: { en: 'Start here · one-off', it: 'Si parte da qui · una tantum' },
    promise: {
      en: 'Find out how Google and AI assistants see you today — and the exact steps to be recommended tomorrow.',
      it: 'Scopri come ti vedono oggi Google e gli assistenti AI, e i passi precisi per essere consigliato domani.',
    },
    price: { en: '€690 · one-off', it: '690 € · una tantum' },
    includes: {
      en: [
        'SEO health check: technical, content, authority',
        'AI answer test on ChatGPT, Gemini, Perplexity and Claude with the questions your clients ask',
        'Your positioning in one clear sentence',
        'Content gaps and trust-signal gaps',
        'A prioritised action plan delivered in 10 days',
        'One walkthrough call to decide together',
      ],
      it: [
        'Check-up SEO: tecnico, contenuti, autorevolezza',
        'Test delle risposte di ChatGPT, Gemini, Perplexity e Claude alle domande dei tuoi clienti',
        'Il tuo posizionamento in una frase chiara',
        'Contenuti mancanti e segnali di fiducia mancanti',
        'Un piano d’azione con priorità, consegnato in 10 giorni',
        'Una call per leggerlo e decidere insieme',
      ],
    },
    forWhom: {
      en: 'Fully credited if you continue with the Partnership within 30 days.',
      it: 'Scalato interamente se prosegui con il Percorso entro 30 giorni.',
    },
  },
  {
    id: 'partnership',
    name: { en: 'Visibility Partnership', it: 'Percorso Visibilità' },
    kicker: { en: '90 days · done with you', it: '90 giorni · fatto insieme' },
    promise: {
      en: 'Ninety days to rank higher, be cited by AI — and know exactly who you are and what you stand for.',
      it: 'Novanta giorni per salire su Google, essere citato dalle AI e sapere esattamente chi sei e cosa rappresenti.',
    },
    price: { en: '€1,500 / month · 3 months', it: '1.500 € / mese · 3 mesi' },
    includes: {
      en: [
        'Everything in the Audit',
        'SEO + GEO implementation: structure, schema, content, citations',
        'A content engine built around your positioning',
        'One mindset session a month for the inner work',
        'WhatsApp support between sessions',
        'A monthly report with real ranking and AI-mention data',
      ],
      it: [
        'Tutto ciò che c’è nell’Audit',
        'Implementazione SEO + GEO: struttura, schema, contenuti, citazioni',
        'Un sistema di contenuti costruito sul tuo posizionamento',
        'Una sessione di mindset al mese per il lavoro interiore',
        'Supporto su WhatsApp tra una sessione e l’altra',
        'Un report mensile con dati reali su posizioni e menzioni AI',
      ],
    },
    forWhom: {
      en: 'Two spots per quarter. Applications reviewed personally.',
      it: 'Due posti a trimestre. Valuto personalmente ogni richiesta.',
    },
  },
  {
    id: 'studio',
    name: { en: 'Conscious AI Studio', it: 'Studio AI Consapevole' },
    kicker: { en: 'Learn it · own it', it: 'Impari · resta tuo' },
    promise: {
      en: 'Your own AI marketing system, set up for you and taught to you — so you stop depending on agencies.',
      it: 'Il tuo sistema di marketing con l’AI, impostato per te e insegnato a te: così smetti di dipendere dalle agenzie.',
    },
    price: { en: 'From €2,900 · one-off', it: 'Da 2.900 € · una tantum' },
    includes: {
      en: [
        'A fast, AI-ready website you own (or a rebuild of yours)',
        'Your brand voice and prompts, saved as reusable AI skills',
        'Workflows for articles, social posts and newsletters',
        'Hands-on sessions until you run it alone',
        'A simple monthly routine that takes hours, not days',
      ],
      it: [
        'Un sito veloce e pronto per l’AI, tutto tuo (o il rifacimento del tuo)',
        'La tua voce e i tuoi prompt, salvati come skill AI riutilizzabili',
        'Flussi di lavoro per articoli, post social e newsletter',
        'Sessioni pratiche finché non lo gestisci da solo',
        'Una routine mensile semplice: ore, non giorni',
      ],
    },
    forWhom: {
      en: 'For founders who want their time back — and their independence.',
      it: 'Per chi vuole riprendersi il proprio tempo e la propria indipendenza.',
    },
  },
];
