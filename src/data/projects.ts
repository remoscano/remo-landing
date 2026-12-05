// I siti realizzati da Remo. Descrizioni basate su ciò che ogni sito offre oggi.
// hue = tonalità della piccola sfera di punti che rappresenta il progetto.
export interface Project {
  name: string;
  url: string;
  hue: number;
  sector: { en: string; it: string };
  place: string;
  langs: string;
  text: { en: string; it: string };
}

export const projects: Project[] = [
  {
    name: 'Flagstone Academy',
    url: 'https://www.flagstoneacademy.com',
    hue: 210,
    sector: { en: 'Education', it: 'Formazione' },
    place: 'Italy · India',
    langs: 'EN',
    text: {
      en: 'Certified live-online Italian courses for nurses, hospitality and technical staff from India moving to work in Italy, with relocation support.',
      it: 'Corsi di italiano certificati CECLI, live online, per infermieri e personale tecnico e alberghiero dall’India che si trasferisce a lavorare in Italia.',
    },
  },
  {
    name: 'Escursioni La Maddalena',
    url: 'https://www.escursionimaddalena.com',
    hue: 190,
    sector: { en: 'Tourism', it: 'Turismo' },
    place: 'Sardinia',
    langs: 'IT',
    text: {
      en: 'Boat tours across the La Maddalena archipelago from three harbours: island-hopping days, sunset trips and private charters.',
      it: 'Escursioni in barca nell’arcipelago di La Maddalena da tre porti: giro delle isole, tramonto, uscite private e Corsica.',
    },
  },
  {
    name: 'Luxury Boat Sardinia',
    url: 'https://www.luxuryboat.it',
    hue: 200,
    sector: { en: 'Tourism', it: 'Turismo' },
    place: 'Stintino, Sardinia',
    langs: 'IT',
    text: {
      en: 'Catamaran excursions to Asinara National Park and licence-free dinghy rentals from Stintino, with a park guide on board.',
      it: 'Escursioni in catamarano all’Asinara e noleggio gommoni senza patente a Stintino, con guida del parco a bordo.',
    },
  },
  {
    name: 'Blue Lotus Reise',
    url: 'https://www.bluelotusreise.com',
    hue: 230,
    sector: { en: 'Retreats', it: 'Ritiri' },
    place: 'Egypt',
    langs: 'DE',
    text: {
      en: 'A 14-day temple journey in Egypt with yoga, meditation and a private Nile cruise on a dahabeya, for 16 people at most.',
      it: 'Un viaggio di 14 giorni tra i templi d’Egitto con yoga, meditazione e una crociera privata sul Nilo in dahabeya, per massimo 16 persone.',
    },
  },
  {
    name: 'Sardinia Retreat',
    url: 'https://www.sardiniaretreat.com',
    hue: 165,
    sector: { en: 'Retreats', it: 'Ritiri' },
    place: 'Sardinia',
    langs: 'EN',
    text: {
      en: 'Seaside villas in Sardinia chosen for yoga teachers who run retreats, with private chef and yoga equipment included.',
      it: 'Ville sul mare in Sardegna scelte per insegnanti di yoga che organizzano ritiri, con chef privato e attrezzatura inclusi.',
    },
  },
  {
    name: 'Anne Wuchold',
    url: 'https://www.annewuchold.com',
    hue: 30,
    sector: { en: 'Wellbeing', it: 'Benessere' },
    place: 'Germany',
    langs: 'DE',
    text: {
      en: 'Certified intensive trainings in Ayur-Yoga massage and Thai yoga massage with an experienced therapist and teacher.',
      it: 'Formazioni intensive certificate in massaggio Ayur-Yoga e Thai Yoga con una terapeuta e insegnante esperta.',
    },
  },
  {
    name: 'Kitesurfing Brazil',
    url: 'https://www.kitesurfingbrazil.com',
    hue: 45,
    sector: { en: 'Hospitality', it: 'Ospitalità' },
    place: 'Ilha do Guajiru, Brazil',
    langs: 'EN',
    text: {
      en: 'A beachfront kite pousada on a lagoon in Brazil: lessons for every level, gear, rooms and Italian cooking.',
      it: 'Una pousada per kitesurfer su una laguna in Brasile: corsi per ogni livello, attrezzatura, camere e cucina italiana.',
    },
  },
  {
    name: 'Ranu — Giuliana Rais',
    url: 'https://www.giulianarais.com',
    hue: 15,
    sector: { en: 'Craft', it: 'Artigianato' },
    place: 'Sardinia',
    langs: 'IT',
    text: {
      en: 'Traditional Sardinian weaving courses and handmade rugs, plus a dictionary that preserves the craft’s own words.',
      it: 'Corsi di tessitura tradizionale sarda e tappeti fatti a mano, con un dizionario che custodisce le parole del mestiere.',
    },
  },
  {
    name: 'Federico Melis',
    url: 'https://www.federicomelis.me',
    hue: 280,
    sector: { en: 'Arts', it: 'Arte' },
    place: 'Rome',
    langs: 'IT',
    text: {
      en: 'Personal site for an actor, director, voice actor and producer who also teaches communication.',
      it: 'Sito personale di un attore, regista, doppiatore e produttore che insegna anche comunicazione.',
    },
  },
  {
    name: 'RG Rent',
    url: 'https://www.rg-rent.com',
    hue: 0,
    sector: { en: 'Local business', it: 'Attività locale' },
    place: 'Sassari, Sardinia',
    langs: 'IT',
    text: {
      en: 'Van and car rental in Sassari with delivery across the island and long-term options for businesses.',
      it: 'Noleggio furgoni e auto a Sassari, con consegna in tutta l’isola e formule a lungo termine per le aziende.',
    },
  },
  {
    name: 'Remo Scano — Indian music',
    url: 'https://www.remoscano.it',
    hue: 265,
    sector: { en: 'Music education', it: 'Didattica musicale' },
    place: 'Online',
    langs: 'IT',
    text: {
      en: 'My own school of sitar and Indian classical music online: lessons, a free first class and a library of free resources.',
      it: 'La mia scuola online di sitar e musica classica indiana: lezioni, una prima lezione gratuita e tante risorse libere.',
    },
  },
];
