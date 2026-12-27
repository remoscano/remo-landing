export type Lang = 'en' | 'it';
export type PageKey = 'home' | 'services' | 'industries' | 'work' | 'models' | 'insights' | 'about' | 'contact' | 'checkup' | 'privacy';

// Evento da 30 minuti: il modulo del check-up passa qui nome, email e note
export const CAL_URL = 'https://cal.com/remoscano/30min';

// Percorsi di ogni pagina nelle due lingue. L'italiano è la lingua principale (senza prefisso), l'inglese sta sotto /en/.
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { it: '/', en: '/en/' },
  services: { it: '/servizi/', en: '/en/services/' },
  industries: { it: '/settori/', en: '/en/industries/' },
  work: { it: '/lavori/', en: '/en/work/' },
  models: { it: '/siti-3d/', en: '/en/3d-websites/' },
  insights: { it: '/articoli/', en: '/en/insights/' },
  about: { it: '/chi-sono/', en: '/en/about/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
  checkup: { it: '/check-up-gratuito/', en: '/en/free-check-up/' },
  privacy: { it: '/privacy/', en: '/en/privacy/' },
};

export const nav: PageKey[] = ['services', 'industries', 'work', 'insights', 'about'];

export const t = {
  en: {
    services: 'Services',
    industries: 'Industries',
    work: 'Work',
    models: '3D websites',
    insights: 'Insights',
    about: 'About',
    contact: 'Contact',
    checkup: 'Free audit',
    book: 'Book a discovery call',
    switchTo: 'Italiano',
    privacy: 'Privacy',
    cookies: 'Cookies',
    tagline: 'SEO · GEO · Conscious AI',
    footer: 'Visibility for businesses of every kind — inside and out. Built without an agency, with AI used on purpose.',
    readMore: 'Read',
    allInsights: 'All insights',
    visit: 'Visit site',
    minRead: 'min read',
    seeServices: 'See the services',
    seeWork: 'See all work',
  },
  it: {
    services: 'Servizi',
    industries: 'Settori',
    work: 'Lavori',
    models: 'Siti 3D',
    insights: 'Articoli',
    about: 'Chi sono',
    contact: 'Contatti',
    checkup: 'Audit gratuito',
    book: 'Prenota una call conoscitiva',
    switchTo: 'English',
    privacy: 'Privacy',
    cookies: 'Cookie',
    tagline: 'SEO · GEO · AI consapevole',
    footer: 'Visibilità per attività di ogni tipo, dentro e fuori. Senza agenzie, con un uso intenzionale dell’AI.',
    readMore: 'Leggi',
    allInsights: 'Tutti gli articoli',
    visit: 'Visita il sito',
    minRead: 'min di lettura',
    seeServices: 'Vedi i servizi',
    seeWork: 'Vedi tutti i lavori',
  },
} as const;
