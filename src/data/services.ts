// L'offerta: si parte dall'audit gratuito, poi Sprint Start o Setup AI su misura.
// In inglese nessun prezzo: solo l'invito all'audit gratuito.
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
    name: { en: 'Free SEO + AI Visibility Audit', it: 'Audit Visibilità SEO + AI gratuito' },
    kicker: { en: 'Start here · free', it: 'Si parte da qui · gratuito' },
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
    id: 'sprint',
    name: { en: 'Sprint Start', it: 'Sprint Start' },
    kicker: { en: 'After the audit · done with you', it: 'Dopo l’audit · fatto insieme' },
    promise: {
      en: 'A focused stretch of work on the priorities the audit uncovered: rank higher, be cited by AI — and know what you stand for.',
      it: 'Un periodo di lavoro concentrato sulle priorità emerse dall’audit: salire su Google, essere citato dalle AI e sapere cosa rappresenti.',
    },
    price: { en: 'Start with a free visibility audit', it: 'Prezzo fisso nella proposta dopo l’audit' },
    includes: {
      en: [
        'The audit’s priorities turned into a clear plan',
        'SEO + GEO implementation: structure, schema, content, citations',
        'A content engine built around your positioning',
        'Work on clarity and positioning, the inner side of visibility',
        'WhatsApp support during the Sprint',
        'A final report with real ranking and AI-mention data',
      ],
      it: [
        'Le priorità dell’audit trasformate in un piano chiaro',
        'Implementazione SEO + GEO: struttura, schema, contenuti, citazioni',
        'Un sistema di contenuti costruito sul tuo posizionamento',
        'Lavoro su chiarezza e posizionamento, il lato interiore della visibilità',
        'Supporto su WhatsApp durante lo Sprint',
        'Un report finale con dati reali su posizioni e menzioni AI',
      ],
    },
    forWhom: {
      en: 'After the Sprint, if the results come, we can continue with monthly support.',
      it: 'Dopo lo Sprint, se i risultati arrivano, possiamo continuare con un accompagnamento mensile.',
    },
  },
  {
    id: 'setup',
    name: { en: 'Custom AI Setup', it: 'Setup AI su misura' },
    kicker: { en: 'Learn it · own it', it: 'Impari · resta tuo' },
    promise: {
      en: 'Your own AI marketing system, set up for you and taught to you — so you stop depending on agencies.',
      it: 'Il tuo sistema di marketing con l’AI, impostato per te e insegnato a te: così smetti di dipendere dalle agenzie.',
    },
    price: { en: 'Start with a free visibility audit', it: 'Da 1.500 €' },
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
      en: 'Also available: AI workshops for firms and SMEs, half a day online.',
      it: 'Anche: Workshop AI per studi e PMI, da 690 € (mezza giornata online).',
    },
  },
];
