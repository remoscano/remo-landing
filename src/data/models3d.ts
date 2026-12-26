// Modelli dimostrativi di siti 3D con marchi inventati: pagina /siti-3d/ e /en/3d-websites/.
// La demo sta in public/demo/<slug>/index.html, le quattro immagini in src/assets/models/<slug>-1…4.jpg.
type L = { en: string; it: string };
export interface Model3d {
  slug: string;
  name: string;
  sectors: string[]; // id di sectors.ts
  kind: L;
  text: L;
  color: string;
}
export const models: Model3d[] = [
  {
    slug: 'lucciola', name: 'Lucciola', sectors: ['authors'], color: '#17393b',
    kind: { it: 'Casa editrice', en: 'Publishing house' },
    text: {
      it: 'Una libreria al buio e la lampada in mano a te. Trascini lungo lo scaffale, tiri fuori un libro, lo apri e leggi l’inizio.',
      en: 'A dark bookshelf, and you hold the lamp. Drag along the shelf, pull out a book, open it and read the first lines.',
    },
  },
  {
    slug: 'portatutto', name: 'Portatutto', sectors: ['car-rental'], color: '#2a2278',
    kind: { it: 'Noleggio furgoni', en: 'Van rental' },
    text: {
      it: 'Scorri e il furgone attraversa la città da solo. A ogni fermata carica un mobile e ti dà un’informazione: mezzi, prezzi, documenti, prenotazione.',
      en: 'Scroll and the van drives itself across town. At every stop it loads a piece of furniture and tells you something: vans, prices, documents, booking.',
    },
  },
  {
    slug: 'notturna', name: 'Notturna', sectors: ['hotels'], color: '#e8cdb8',
    kind: { it: 'Piccolo albergo', en: 'Small hotel' },
    text: {
      it: 'Una camera sola, ventiquattro ore. Scorrendo il sole gira, arriva la colazione, si accende la lampada.',
      en: 'One room, twenty-four hours. As you scroll the sun moves, breakfast arrives, the lamp comes on.',
    },
  },
  {
    slug: 'da-nives', name: 'Da Nives', sectors: ['restaurants'], color: '#f2ead8',
    kind: { it: 'Trattoria', en: 'Trattoria' },
    text: {
      it: 'La pagina è una tovaglia vista dall’alto: si scorre e arrivano pane, primi, pesce e dolce.',
      en: 'The page is a tablecloth seen from above: scroll and bread, pasta, fish and dessert arrive.',
    },
  },
  {
    slug: 'libeccio', name: 'Libeccio', sectors: ['tours'], color: '#9cc7e8',
    kind: { it: 'Gite in barca', en: 'Boat trips' },
    text: {
      it: 'Un giorno in mare dall’alba al tramonto, passando sotto un arco di roccia.',
      en: 'A day at sea from sunrise to sunset, sailing under a rock arch.',
    },
  },
  {
    slug: 'altrove', name: 'Altrove', sectors: ['travel-agencies'], color: '#ffc078',
    kind: { it: 'Agenzia viaggi', en: 'Travel agency' },
    text: {
      it: 'Un pianeta minuscolo gira sotto un aereo di carta: deserto, neve, giungla, città.',
      en: 'A tiny planet turns under a paper plane: desert, snow, jungle, city.',
    },
  },
  {
    slug: 'casa-ginestra', name: 'Casa Ginestra', sectors: ['holiday-rentals'], color: '#e0d6c6',
    kind: { it: 'Casa vacanze', en: 'Holiday home' },
    text: {
      it: 'La stessa finestra in quattro stagioni. Fuori passa un anno, dentro cambiano i fiori.',
      en: 'The same window in four seasons. A year goes by outside, the flowers change inside.',
    },
  },
  {
    slug: 'monte-zitto', name: 'Monte Zitto', sectors: ['retreats'], color: '#e6dccb',
    kind: { it: 'Ritiri di yoga', en: 'Yoga retreats' },
    text: {
      it: 'Un rastrello disegna la sabbia attorno ai sassi, al ritmo dello scroll.',
      en: 'A rake draws the sand around the stones, at the pace of your scroll.',
    },
  },
  {
    slug: 'dopotutto', name: 'Dopotutto', sectors: ['events'], color: '#5a2a56',
    kind: { it: 'Matrimoni e feste', en: 'Weddings and parties' },
    text: {
      it: 'Si cammina lungo una tavolata infinita mentre si accendono le luci. In fondo, i fuochi.',
      en: 'You walk along an endless table as the lights come on. Fireworks at the end.',
    },
  },
  {
    slug: 'poliambulatorio-ondina', name: 'Ondina', sectors: ['clinics'], color: '#eef6f7',
    kind: { it: 'Poliambulatorio', en: 'Medical clinic' },
    text: {
      it: 'Migliaia di puntini diventano cuore, polmoni, occhio e poi una persona intera.',
      en: 'Thousands of dots become a heart, lungs, an eye and then a whole person.',
    },
  },
  {
    slug: 'snodo', name: 'Snodo', sectors: ['physio'], color: '#f4c6d0',
    kind: { it: 'Fisioterapia', en: 'Physiotherapy' },
    text: {
      it: 'Un manichino di legno fa gli esercizi: si piega, si allunga, si accovaccia, corre.',
      en: 'A wooden figure does the exercises: it bends, stretches, squats and runs.',
    },
  },
  {
    slug: 'un-filo', name: 'Un filo', sectors: ['therapists'], color: '#e7e3d8',
    kind: { it: 'Psicoterapia', en: 'Psychotherapy' },
    text: {
      it: 'Un groviglio di lana si scioglie piano e alla fine disegna una casa.',
      en: 'A tangle of wool slowly comes undone and ends up drawing a house.',
    },
  },
  {
    slug: 'burro-vivo', name: 'Burro Vivo', sectors: ['beauty'], color: '#f3d9cd',
    kind: { it: 'Centro estetico', en: 'Beauty salon' },
    text: {
      it: 'Nessun oggetto: tutta la pagina è crema che si muove con lo scroll e sotto il dito.',
      en: 'No objects: the whole page is cream, moving with your scroll and under your finger.',
    },
  },
  {
    slug: 'ghisa', name: 'Ghisa', sectors: ['fitness'], color: '#e8331c',
    kind: { it: 'Palestra', en: 'Gym' },
    text: {
      it: 'Ogni sezione è una ripetizione. Il bilanciere sale con lo scroll e pesa sempre di più.',
      en: 'Every section is a rep. The barbell rises as you scroll and gets heavier each time.',
    },
  },
  {
    slug: 'mezzomelo', name: 'Mezzomelo', sectors: ['nutrition'], color: '#ff9a2e',
    kind: { it: 'Nutrizionista', en: 'Nutritionist' },
    text: {
      it: 'La frutta si taglia in due a ogni passaggio, con il colore che cambia intorno.',
      en: 'Fruit is sliced in half at every step, and the colour changes around it.',
    },
  },
  {
    slug: 'studio-sestante', name: 'Studio Sestante', sectors: ['lawyers'], color: '#1b1812',
    kind: { it: 'Studio legale', en: 'Law firm' },
    text: {
      it: 'Si cammina in una navata di marmo: ogni lastra è una materia, in fondo c’è la bilancia.',
      en: 'You walk through a marble hall: every slab is a practice area, the scales wait at the end.',
    },
  },
  {
    slug: 'conto-tondo', name: 'Conto Tondo', sectors: ['accountants'], color: '#f7d64a',
    kind: { it: 'Commercialista', en: 'Accountant' },
    text: {
      it: 'Milleseicento colonne in disordine si mettono in fila, diventano calendario, crescita e spunta.',
      en: 'Sixteen hundred messy columns line up and become a calendar, growth and a tick.',
    },
  },
  {
    slug: 'bivio', name: 'Bivio', sectors: ['consultants'], color: '#dfe7dc',
    kind: { it: 'Consulenza aziendale', en: 'Business consulting' },
    text: {
      it: 'Una biglia percorre una pista di legno, fa cadere i domino e suona la campana.',
      en: 'A marble runs down a wooden track, knocks the dominoes over and rings the bell.',
    },
  },
  {
    slug: 'mazzo', name: 'Mazzo', sectors: ['real-estate'], color: '#c9d6f2',
    kind: { it: 'Agenzia immobiliare', en: 'Estate agency' },
    text: {
      it: 'Un mazzo di chiavi, ogni chiave una casa. L’ultima gira nella serratura.',
      en: 'A bunch of keys, every key a home. The last one turns in the lock.',
    },
  },
  {
    slug: 'minuta', name: 'Minuta', sectors: ['shops'], color: '#8fd3bd',
    kind: { it: 'Bottega di quartiere', en: 'Neighbourhood shop' },
    text: {
      it: 'La vetrina si costruisce pezzo per pezzo, dalla porta alla tenda fino al gatto.',
      en: 'The shopfront builds itself piece by piece, from door to awning to cat.',
    },
  },
  {
    slug: 'stampatello', name: 'Stampatello', sectors: ['ecommerce'], color: '#f3f0ea',
    kind: { it: 'Negozio online di stampe', en: 'Online print shop' },
    text: {
      it: 'Si sfoglia una cassa di stampe come si fa con i dischi, con prezzo e carrello.',
      en: 'Flip through a crate of prints like records, with price and basket.',
    },
  },
  {
    slug: 'terra-cruda', name: 'Terra Cruda', sectors: ['artisans'], color: '#cbb394',
    kind: { it: 'Ceramista', en: 'Potter' },
    text: {
      it: 'Un pezzo di argilla gira sul tornio, si apre, sale e si copre di smalto.',
      en: 'A lump of clay spins on the wheel, opens, rises and gets its glaze.',
    },
  },
  {
    slug: 'contatto', name: 'Contatto', sectors: ['home-services'], color: '#10201c',
    kind: { it: 'Impianti elettrici', en: 'Electrician' },
    text: {
      it: 'La corrente corre nel filo e accende la casa stanza per stanza.',
      en: 'The current runs along the wire and lights the house room by room.',
    },
  },
  {
    slug: 'quattro-tempi', name: 'Quattro Tempi', sectors: ['auto'], color: '#d9dde0',
    kind: { it: 'Officina', en: 'Garage' },
    text: {
      it: 'Un motore in sezione gira con lo scroll: quattro tempi, quattro servizi.',
      en: 'A cutaway engine turns as you scroll: four strokes, four services.',
    },
  },
  {
    slug: 'pagina-uno', name: 'Pagina Uno', sectors: ['schools'], color: '#7ec8f0',
    kind: { it: 'Scuola di corsi', en: 'Evening school' },
    text: {
      it: 'Un libro pop-up: si gira pagina e si alzano le città, lo spazio, il teatro.',
      en: 'A pop-up book: turn the page and cities, space and a theatre rise.',
    },
  },
  {
    slug: 'gessetto', name: 'Gessetto', sectors: ['teachers'], color: '#24483d',
    kind: { it: 'Ripetizioni', en: 'Private tutoring' },
    text: {
      it: 'La lezione si scrive da sola sulla lavagna, poi passa il cancellino.',
      en: 'The lesson writes itself on the board, then the eraser goes by.',
    },
  },
  {
    slug: 'camera-oscura', name: 'Camera Oscura', sectors: ['photographers'], color: '#8a0408',
    kind: { it: 'Fotografo', en: 'Photographer' },
    text: {
      it: 'Sotto la luce rossa le stampe appese si sviluppano al passaggio.',
      en: 'Under the red light, the hanging prints develop as you pass.',
    },
  },
  {
    slug: 'mille-luci', name: 'Mille Luci', sectors: ['nonprofit'], color: '#142448',
    kind: { it: 'Associazione', en: 'Charity' },
    text: {
      it: 'Una lanterna sale da sola sul lago, poi arrivano le altre e scrivono una parola.',
      en: 'One lantern rises over the lake, then the others join and spell a word.',
    },
  },
  {
    slug: 'passamano', name: 'Passamano', sectors: ['b2b'], color: '#ff6b1a',
    kind: { it: 'Logistica per aziende', en: 'Business logistics' },
    text: {
      it: 'I pacchi corrono sul nastro, si imballano e si smistano nei furgoni.',
      en: 'Parcels run along the belt, get packed and sorted into vans.',
    },
  },
  {
    slug: 'cubo-app', name: 'Fatto', sectors: ['startups'], color: '#0d0f14',
    kind: { it: 'App per squadre', en: 'Team app' },
    text: {
      it: 'Centoventicinque cubetti diventano calendario, grafico, messaggio e spunta.',
      en: 'A hundred and twenty-five cubes become a calendar, a chart, a message and a tick.',
    },
  },
  {
    slug: 'bosco-tondo', name: 'Bosco Tondo', sectors: ['food-wine'], color: '#f5b52e',
    kind: { it: 'Produttore alimentare', en: 'Food producer' },
    text: {
      it: 'Una crema di nocciole e cacao. Il vasetto si svita, entri nella crema, la nocciola si apre e tutto finisce sul pane. In fondo, ricetta e ordine.',
      en: 'A hazelnut and cocoa spread. The jar unscrews, you dive into the cream, the nut cracks open and it all lands on bread. Then the recipe and the order form.',
    },
  },
  {
    slug: 'smalto', name: 'Smalto', sectors: ['dentists'], color: '#ffb9c8',
    kind: { it: 'Studio dentistico', en: 'Dental clinic' },
    text: {
      it: 'Il dente si apre strato per strato, un impianto prende posto e una fila di denti si raddrizza. In fondo, i trattamenti e la scelta dell’orario.',
      en: 'A tooth opens layer by layer, an implant takes its place and a row of teeth straightens. Then the treatments and a choice of appointment times.',
    },
  },
  {
    slug: 'quota-zero', name: 'Quota Zero', sectors: ['architects', 'real-estate'], color: '#1746d1',
    kind: { it: 'Studio di architettura', en: 'Architecture studio' },
    text: {
      it: 'Una casa nasce dalla pianta, si alza muro dopo muro, si apre per mostrare le stanze e si accende la sera. In fondo, fasi e tempi.',
      en: 'A house grows from its floor plan, wall by wall, opens to show the rooms and lights up at dusk. Then the phases and how long they take.',
    },
  },
  {
    slug: 'sesta-corda', name: 'Sesta Corda', sectors: ['artists', 'schools', 'teachers'], color: '#0c4a4f',
    kind: { it: 'Liuteria e scuola di musica', en: 'Guitar workshop and music school' },
    text: {
      it: 'Una chitarra si smonta pezzo per pezzo, si richiude e si suona davvero, toccando le corde. In fondo, i corsi della settimana.',
      en: 'A guitar comes apart piece by piece, closes again and really plays when you tap the strings. Then the weekly classes.',
    },
  },
  {
    slug: 'ferrovalle', name: 'Ferrovalle', sectors: ['manufacturing'], color: '#ff6426',
    kind: { it: 'Azienda di produzione', en: 'Manufacturer' },
    text: {
      it: 'Un riduttore si svita, gli ingranaggi girano e ogni pezzo si separa. In fondo, un calcolo vero di giri e coppia.',
      en: 'A gearbox unscrews, the gears turn and every part comes away. Then a working speed and torque calculator.',
    },
  },
];
export const demoUrl = (m: Model3d) => `/demo/${m.slug}/`;
