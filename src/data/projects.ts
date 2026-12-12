// I siti realizzati da Remo. Descrizioni basate su ciò che ogni sito offre oggi.
// hue = tonalità della piccola sfera di punti che rappresenta il progetto.
export interface Project {
  slug: string;
  name: string;
  url: string;
  hue: number;
  sector: { en: string; it: string };
  place: { en: string; it: string };
  langs: string;
  text: { en: string; it: string };
  // Risultato ottenuto (raccontato da Remo). Appare in evidenza sulle schede.
  result?: { en: string; it: string };
  // true se il sito è in prima pagina su Google per le sue ricerche principali, senza pubblicità (lo dice il risultato).
  page1?: boolean;
}

export const projectUrl = (p: { slug: string }, lang: 'en' | 'it') => (lang === 'en' ? `/en/work/${p.slug}/` : `/lavori/${p.slug}/`);

export const projects: Project[] = [
  {
    slug: 'rg-rent',
    page1: true,
    name: 'RG Rent',
    url: 'https://www.rg-rent.com',
    hue: 0,
    sector: { en: 'Local business', it: 'Attività locale' },
    place: { en: 'Sassari, Sardinia', it: 'Sassari, Sardegna' },
    langs: 'IT',
    text: {
      en: 'Van and car rental in Sassari with delivery across the island and long-term options for businesses.',
      it: 'Noleggio furgoni e auto a Sassari, con consegna in tutta l’isola e formule a lungo termine per le aziende.',
    },
    result: {
      en: '+66% sales after the first year. First on Google and Maps for “noleggio furgone Sassari”, often above the multinationals.',
      it: '+66% di vendite dopo il primo anno. Primi su Google e su Maps per “noleggio furgone Sassari”, spesso davanti alle multinazionali.',
    },
  },
  {
    slug: 'luxury-boat-sardinia',
    page1: true,
    name: 'Luxury Boat Sardinia',
    url: 'https://www.luxuryboat.it',
    hue: 200,
    sector: { en: 'Tourism', it: 'Turismo' },
    place: { en: 'Stintino, Sardinia', it: 'Stintino, Sardegna' },
    langs: 'IT',
    text: {
      en: 'Catamaran excursions to Asinara National Park and licence-free dinghy rentals from Stintino, with a park guide on board.',
      it: 'Escursioni in catamarano all’Asinara e noleggio gommoni senza patente a Stintino, con guida del parco a bordo.',
    },
    result: {
      en: 'Rebuilt from scratch, Google Maps profile created: now top 3 on Google for “noleggio gommoni Stintino”.',
      it: 'Rifatto da zero, scheda Google Maps creata: oggi nella top 3 di Google per “noleggio gommoni Stintino”.',
    },
  },
  {
    slug: 'remo-scano-indian-music',
    name: 'Remo Scano — Indian music',
    url: 'https://www.remoscano.it',
    hue: 265,
    sector: { en: 'Music education', it: 'Didattica musicale' },
    place: { en: 'Online', it: 'Online' },
    langs: 'IT',
    text: {
      en: 'My own online school of sitar and Indian classical music, with instrument guides, exercises, history chapters, raga sheets and a dictionary.',
      it: 'La mia scuola online di sitar e musica classica indiana, con schede sugli strumenti, esercizi, capitoli di storia, raga e un dizionario.',
    },
    result: {
      en: 'Wins the searches on Indian music: students find me through the guides, raga sheets and dictionary.',
      it: 'Vince le ricerche sulla musica indiana: gli studenti mi trovano grazie a schede, raga e dizionario.',
    },
  },
  {
    slug: 'kitesurfing-brazil',
    page1: true,
    name: 'Kitesurfing Brazil',
    url: 'https://www.kitesurfingbrazil.com',
    hue: 45,
    sector: { en: 'Hospitality', it: 'Ospitalità' },
    place: { en: 'Ilha do Guajiru, Brazil', it: 'Ilha do Guajiru, Brasile' },
    langs: 'EN',
    text: {
      en: 'A guest house in Brazil made for kitesurfers: lessons for every level, windfoil, gear, rooms and Italian cooking.',
      it: 'Una pousada in Brasile pensata per i kitesurfer: corsi per ogni livello, windfoil, attrezzatura, camere e cucina italiana.',
    },
    result: {
      en: 'First on Google for beginner kitesurf courses and related sports like windfoil.',
      it: 'Primi su Google per i corsi di kitesurf per principianti e sport affini come il windfoil.',
    },
  },
  {
    slug: 'blue-lotus-reise',
    page1: true,
    name: 'Blue Lotus Reise',
    url: 'https://www.bluelotusreise.com',
    hue: 230,
    sector: { en: 'Retreats', it: 'Ritiri' },
    place: { en: 'Egypt', it: 'Egitto' },
    langs: 'DE',
    text: {
      en: 'A holistic journey in Egypt around the blue lotus: the Siwa oasis in the desert, sacred temples and a private Nile cruise, for 16 people at most.',
      it: 'Un viaggio olistico in Egitto attorno al loto blu: l’oasi di Siwa nel deserto, i templi sacri e una crociera privata sul Nilo, per massimo 16 persone.',
    },
    result: {
      en: 'First on Google for most of its main keywords.',
      it: 'Primi su Google per la maggior parte delle parole chiave principali.',
    },
  },
  {
    slug: 'sardinia-retreat',
    page1: true,
    name: 'Sardinia Retreat',
    url: 'https://www.sardiniaretreat.com',
    hue: 165,
    sector: { en: 'Retreats', it: 'Ritiri' },
    place: { en: 'Sardinia', it: 'Sardegna' },
    langs: 'EN',
    text: {
      en: 'Seaside villas in Sardinia chosen for yoga teachers who run retreats, with private chef and yoga equipment included.',
      it: 'Ville sul mare in Sardegna scelte per insegnanti di yoga che organizzano ritiri, con chef privato e attrezzatura inclusi.',
    },
    result: {
      en: 'Page one on Google for its main keywords.',
      it: 'In prima pagina su Google per le parole chiave principali.',
    },
  },
  {
    slug: 'ranu-giuliana-rais',
    page1: true,
    name: 'Ranu — Giuliana Rais',
    url: 'https://www.giulianarais.com',
    hue: 15,
    sector: { en: 'Craft', it: 'Artigianato' },
    place: { en: 'Sardinia', it: 'Sardegna' },
    langs: 'IT',
    text: {
      en: 'Traditional Sardinian weaving courses and handmade rugs, plus a dictionary that preserves the craft’s own words.',
      it: 'Corsi di tessitura tradizionale sarda e tappeti fatti a mano, con un dizionario che custodisce le parole del mestiere.',
    },
    result: {
      en: 'First on Google for Sardinian weaving courses.',
      it: 'Primi su Google per i corsi di tessitura in Sardegna.',
    },
  },
  {
    slug: 'flagstone-academy',
    name: 'Flagstone Academy',
    url: 'https://www.flagstoneacademy.com',
    hue: 210,
    sector: { en: 'Education', it: 'Formazione' },
    place: { en: 'Italy · India', it: 'Italia · India' },
    langs: 'EN',
    text: {
      en: 'Certified live-online Italian courses for nurses, hospitality and technical staff from India moving to work in Italy, with relocation support.',
      it: 'Corsi di italiano certificati CECLI, live online, per infermieri e personale tecnico e alberghiero dall’India che si trasferisce a lavorare in Italia.',
    },
    result: {
      en: 'Microlearning video courses with certificate, plus full study material from A0 to B1 and grammar.',
      it: 'Videocorsi in microlearning con attestato, più tutto il materiale di studio dall’A0 al B1 e la grammatica.',
    },
  },
  {
    slug: 'anne-wuchold',
    name: 'Anne Wuchold',
    url: 'https://www.annewuchold.com',
    hue: 30,
    sector: { en: 'Wellbeing', it: 'Benessere' },
    place: { en: 'Germany', it: 'Germania' },
    langs: 'DE',
    text: {
      en: 'Certified intensive trainings in Ayur-Yoga massage and Thai yoga massage with an experienced therapist and teacher.',
      it: 'Formazioni intensive certificate in massaggio Ayur-Yoga e Thai Yoga con una terapeuta e insegnante esperta.',
    },
    result: {
      en: 'Two in-depth dictionaries, Thai and Ayurvedic massage, that bring readers to the courses.',
      it: 'Due dizionari approfonditi, massaggio thai e ayurvedico, che portano lettori verso i corsi.',
    },
  },
  {
    slug: 'federico-melis',
    page1: true,
    name: 'Federico Melis',
    url: 'https://www.federicomelis.me',
    hue: 280,
    sector: { en: 'Arts', it: 'Arte' },
    place: { en: 'Rome', it: 'Roma' },
    langs: 'IT',
    text: {
      en: 'Personal site for an actor, director, voice actor and producer who also teaches communication.',
      it: 'Sito personale di un attore, regista, doppiatore e produttore che insegna anche comunicazione.',
    },
    result: {
      en: 'The first result when anyone searches his name.',
      it: 'Il primo risultato quando qualcuno cerca il suo nome.',
    },
  },
  {
    slug: 'escursioni-la-maddalena',
    name: 'Escursioni La Maddalena',
    url: 'https://www.escursionimaddalena.com',
    hue: 190,
    sector: { en: 'Tourism', it: 'Turismo' },
    place: { en: 'Sardinia', it: 'Sardegna' },
    langs: 'IT',
    text: {
      en: 'Boat tours across the La Maddalena archipelago from three harbours: island-hopping days, sunset trips and private charters.',
      it: 'Escursioni in barca nell’arcipelago di La Maddalena da tre porti: giro delle isole, tramonto, uscite private e Corsica.',
    },
    result: {
      en: 'Just launched, on the same method as Luxury Boat. First results after summer 2027.',
      it: 'Appena lanciato, con lo stesso metodo di Luxury Boat. Primi risultati dopo l’estate 2027.',
    },
  },
  {
    slug: 'sardinia-yoga-festival',
    page1: true,
    name: 'Sardinia Yoga Festival',
    url: 'https://sardiniayogafestival.com',
    hue: 35,
    sector: { en: 'Festival', it: 'Festival' },
    place: { en: 'Sardinia', it: 'Sardegna' },
    langs: 'IT / EN',
    text: {
      en: 'A festival of yoga and Indian culture taking shape in Sardinia, designed on permaculture principles: ten areas, from Ayurveda to music, and an open call for venues and partners.',
      it: 'Un festival di yoga e cultura indiana che nasce in Sardegna, progettato con i principi della permacultura: dieci aree, dall’Ayurveda alla musica, e una chiamata aperta a luoghi e partner.',
    },
    result: {
      en: 'Just launched and already first on Google and first in Google’s AI Overview for “sardinia yoga festival”.',
      it: 'Appena lanciato e già primo su Google e primo nella AI Overview di Google per “sardinia yoga festival”.',
    },
  },
];
