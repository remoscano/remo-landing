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
      it: 'Il sito è una città e tu guidi il furgone. A ogni fermata carichi un mobile e trovi un’informazione: mezzi, prezzi, documenti, prenotazione.',
      en: 'The site is a town and you drive the van. At every stop you load a piece of furniture and find what you need: vans, prices, documents, booking.',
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
