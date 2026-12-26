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
    slug: 'bosco-tondo', name: 'Bosco Tondo', sectors: ['food-wine'], color: '#f5b52e',
    kind: { it: 'Produttore alimentare', en: 'Food producer' },
    text: {
      it: 'Una crema di nocciole e cacao. Il vasetto si svita, entri nella crema, la nocciola si apre e tutto finisce sul pane. In fondo, ricetta e ordine.',
      en: 'A hazelnut and cocoa spread. The jar unscrews, you dive into the cream, the nut cracks open and it all lands on bread. Then the recipe and the order form.',
    },
  },
];
export const demoUrl = (m: Model3d) => `/demo/${m.slug}/`;
