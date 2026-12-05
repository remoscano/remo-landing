export type Lang = 'en' | 'it';
export type PageKey = 'home' | 'services' | 'work' | 'insights' | 'about' | 'contact' | 'checkup';

export const CAL_URL = 'https://cal.com/remoscano';

// Percorsi di ogni pagina nelle due lingue (gli URL italiani sono in italiano, per la SEO)
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { en: '/', it: '/it/' },
  services: { en: '/services/', it: '/it/servizi/' },
  work: { en: '/work/', it: '/it/lavori/' },
  insights: { en: '/insights/', it: '/it/articoli/' },
  about: { en: '/about/', it: '/it/chi-sono/' },
  contact: { en: '/contact/', it: '/it/contatti/' },
  checkup: { en: '/free-check-up/', it: '/it/check-up-gratuito/' },
};

export const nav: PageKey[] = ['services', 'work', 'insights', 'about'];

export const t = {
  en: {
    services: 'Services',
    work: 'Work',
    insights: 'Insights',
    about: 'About',
    contact: 'Contact',
    checkup: 'Free check-up',
    book: 'Book a discovery call',
    switchTo: 'Italiano',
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
    work: 'Lavori',
    insights: 'Articoli',
    about: 'Chi sono',
    contact: 'Contatti',
    checkup: 'Check-up gratuito',
    book: 'Prenota una call conoscitiva',
    switchTo: 'English',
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
