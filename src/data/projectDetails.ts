// Dettagli delle pagine progetto.
// - ranks: posizioni verificate su Semrush (dicembre 2026). Solo dati reali: aggiornali quando rifai il controllo.
//   In pagina compaiono solo le ricerche nei primi 5 posti, massimo 10.
// - targets: ricerche su cui il sito è costruito (senza posizione dichiarata).
// - did: cosa ha fatto Remo per il cliente.
// - anchor: l'unico link descrittivo verso il sito del cliente (oltre al link con il nome del sito).
type L = { en: string; it: string };
// by: 'remo' = posizione rilevata da Remo con una ricerca su Google; altrimenti dato Semrush (con volume e pagina)
export interface Rank { kw: string; pos: number; vol?: number; url?: string; by?: 'remo' }
export interface Detail {
  db?: string; // database Semrush usato (paese)
  ranks?: Rank[];
  targets?: string[];
  did: { en: string[]; it: string[] };
  anchor: L;
}

export const details: Record<string, Detail> = {
  'rg-rent': {
    db: 'Italia',
    ranks: [
      { kw: 'noleggio auto sassari', pos: 1, vol: 1000, url: 'https://www.rg-rent.com/' },
      { kw: 'noleggio furgone sassari', pos: 1, by: 'remo' },
      { kw: 'noleggio furgoni a lungo termine sassari', pos: 1, by: 'remo' },
      { kw: 'noleggio furgoni sassari senza carta di credito', pos: 1, by: 'remo' },
      { kw: 'offerte noleggio furgoni sassari', pos: 1, by: 'remo' },
      { kw: 'noleggio furgoni alghero senza carta di credito', pos: 1, by: 'remo' },
      { kw: 'noleggio furgoni olbia senza carta di credito', pos: 1, by: 'remo' },
      { kw: 'noleggio furgoni sardegna', pos: 3, vol: 110, url: 'https://www.rg-rent.com/' },
      { kw: 'noleggio furgoni alghero', pos: 5, by: 'remo' },
      { kw: 'noleggio furgoni olbia', pos: 5, by: 'remo' },
      { kw: 'noleggio furgone alghero aeroporto', pos: 6, by: 'remo' },
      { kw: 'noleggio furgone olbia aeroporto', pos: 7, by: 'remo' },
    ],
    did: {
      en: ['Website rebuilt around the searches people actually make', 'Local SEO for Sassari, Olbia, Alghero and Porto Torres', 'Google Business Profile fixed, starting from the wrong address', 'Ongoing management of site and Maps profile'],
      it: ['Sito rifatto sulle ricerche che le persone fanno davvero', 'SEO locale per Sassari, Olbia, Alghero e Porto Torres', 'Scheda Google Maps sistemata, a partire dall’indirizzo sbagliato', 'Gestione continuativa di sito e scheda Maps'],
    },
    anchor: { en: 'van rental in Sassari', it: 'noleggio furgoni a Sassari' },
  },
  'luxury-boat-sardinia': {
    db: 'Italia',
    ranks: [
      { kw: 'la vita carceraria all’asinara', pos: 1, by: 'remo' },
      { kw: 'flora e fauna dell’asinara', pos: 2, by: 'remo' },
      { kw: 'sentieri dell’asinara', pos: 2, by: 'remo' },
      { kw: 'noleggio gommoni stintino', pos: 3, by: 'remo' },
      { kw: 'pirata barbarossa', pos: 3, vol: 320, url: 'https://www.luxuryboat.it/il-pirata-barbarossa-e-il-castellaccio' },
      { kw: 'escursioni in gommone asinara', pos: 4, by: 'remo' },
      { kw: 'escursioni asinara mezza giornata', pos: 4, by: 'remo' },
      { kw: 'asinara catamarano giornata intera', pos: 4, by: 'remo' },
      { kw: 'informazioni sull’asinara', pos: 4, by: 'remo' },
      { kw: 'escursioni asinara catamarano', pos: 5, by: 'remo' },
      { kw: 'guida per il Parco Nazionale dell’Asinara', pos: 6, by: 'remo' },
    ],
    did: {
      en: ['Website rebuilt from scratch', 'Google Maps profile created from nothing', 'Stories about Asinara — the prison, the pirate Barbarossa, trekking — that bring curious travellers to the tours'],
      it: ['Sito rifatto da zero', 'Scheda Google Maps creata da zero', 'Racconti sull’Asinara (il carcere, il pirata Barbarossa, il trekking) che portano viaggiatori curiosi verso le escursioni'],
    },
    anchor: { en: 'dinghy rental in Stintino', it: 'noleggio gommoni a Stintino' },
  },
  'remo-scano-indian-music': {
    db: 'Italia',
    ranks: [
      { kw: 'lezioni di musica indiana', pos: 1, by: 'remo' },
      { kw: 'corsi di musica indiana', pos: 1, by: 'remo' },
      { kw: 'che cos’è l’alap', pos: 1, by: 'remo' },
      { kw: 'il sitar', pos: 1, by: 'remo' },
      { kw: 'esercizi musica indiana', pos: 1, by: 'remo' },
      { kw: 'lezioni di sitar', pos: 2, by: 'remo' },
      { kw: 'strumenti musicali indiani', pos: 2, by: 'remo' },
      { kw: 'strumenti musicali dell’india', pos: 2, by: 'remo' },
      { kw: 'storia della musica indiana', pos: 2, by: 'remo' },
      { kw: 'rabab', pos: 3, vol: 110, url: 'https://www.remoscano.it/rabab' },
    ],
    did: {
      en: ['In-depth guides to 84 Indian instruments: history, making, technique and role', 'Exercises, history chapters and raga sheets', 'A dictionary of more than 700 Indian music terms', 'Students find the school while looking for information — no ads'],
      it: ['Schede approfondite su 84 strumenti indiani: storia, costruzione, tecnica e ruolo', 'Esercizi, capitoli di storia e schede dei raga', 'Un dizionario con oltre 700 termini della musica indiana', 'Gli studenti trovano la scuola mentre cercano informazioni, senza pubblicità'],
    },
    anchor: { en: 'online sitar and Indian music lessons', it: 'lezioni online di sitar e musica indiana' },
  },
  'kitesurfing-brazil': {
    ranks: [
      { kw: 'kitesurfing lesson in brazil', pos: 1, by: 'remo' },
      { kw: 'downwind lessons in brazil', pos: 1, by: 'remo' },
      { kw: 'strapless lessons for beginners in brazil', pos: 1, by: 'remo' },
      { kw: 'twintip lessons for beginners in brazil', pos: 1, by: 'remo' },
      { kw: 'kitesurfing lesson for beginners in brazil', pos: 4, by: 'remo' },
      { kw: 'guajirù bed & breakfast for kitesurfing', pos: 6, by: 'remo' },
    ],
    targets: ['kitesurfing brazil', 'kitesurf course for beginners brazil', 'ilha do guajiru kitesurf', 'windfoil brazil', 'kite pousada'],
    did: {
      en: ['English website for a kite guest house', 'Pages built around beginner courses and related sports like windfoil', 'Rooms, gear and Italian cooking presented as one experience'],
      it: ['Sito in inglese per una pousada dedicata al kite', 'Pagine costruite sui corsi per principianti e sugli sport affini come il windfoil', 'Camere, attrezzatura e cucina italiana presentate come un’unica esperienza'],
    },
    anchor: { en: 'kitesurf courses in Brazil', it: 'corsi di kitesurf in Brasile' },
  },
  'blue-lotus-reise': {
    db: 'Germania',
    ranks: [{ kw: 'blauer lotus wirkung psyche', pos: 4, vol: 70, url: 'https://www.bluelotusreise.com/blue-lotus-info/blauer-lotus-wirkung-koerper' }],
    targets: ['Blauer Lotus Reise Ägypten', 'Tempelreise Ägypten', 'Siwa Oase Reise', 'Nilkreuzfahrt Dahabeya'],
    did: {
      en: ['German website for a holistic journey in Egypt', 'Knowledge pages on the blue lotus that attract the right readers', 'Itinerary, oasis, temples and Nile cruise told as one story'],
      it: ['Sito in tedesco per un viaggio olistico in Egitto', 'Pagine di approfondimento sul loto blu che attirano i lettori giusti', 'Itinerario, oasi, templi e crociera sul Nilo raccontati come un’unica storia'],
    },
    anchor: { en: 'blue lotus journey to Egypt', it: 'viaggio del loto blu in Egitto' },
  },
  'sardinia-retreat': {
    db: 'USA',
    ranks: [{ kw: 'villa porto rafael sardinia', pos: 6, vol: 40, url: 'https://www.sardiniaretreat.com/porto-rafael' }],
    targets: ['yoga retreat villa sardinia', 'sardinia yoga retreat venue', 'retreat venue italy'],
    did: {
      en: ['English website for yoga teachers looking for a venue', 'One page per villa, inside and outside', 'Chef, equipment and logistics explained up front'],
      it: ['Sito in inglese per insegnanti di yoga in cerca di una location', 'Una pagina per ogni villa, interni ed esterni', 'Chef, attrezzatura e logistica spiegati fin da subito'],
    },
    anchor: { en: 'yoga retreat villas in Sardinia', it: 'ville per ritiri yoga in Sardegna' },
  },
  'ranu-giuliana-rais': {
    db: 'Italia',
    ranks: [
      { kw: 'lezioni di tessitura in sardegna', pos: 1, by: 'remo' },
      { kw: 'laboratori creativi di tessitura sardegna', pos: 1, by: 'remo' },
      { kw: 'corso di tessitura a telaio sardegna', pos: 1, by: 'remo' },
      { kw: 'corso di tessitura a telaio sassari', pos: 1, by: 'remo' },
      { kw: 'lezioni di tessitura sassari', pos: 2, by: 'remo' },
      { kw: 'laboratori di tessitura in sardegna', pos: 2, by: 'remo' },
      { kw: 'laboratori di tessitura sassari', pos: 4, by: 'remo' },
    ],
    targets: ['corsi di tessitura sardegna', 'tessitura sarda', 'tappeti sardi fatti a mano'],
    did: {
      en: ['Website for a Sardinian weaving artisan', 'Courses and creative workshops, also for children', 'A textile dictionary that keeps the craft’s words alive'],
      it: ['Sito per un’artigiana della tessitura sarda', 'Corsi e laboratori creativi, anche per bambini', 'Un dizionario tessile che custodisce le parole del mestiere'],
    },
    anchor: { en: 'weaving courses in Sardinia', it: 'corsi di tessitura in Sardegna' },
  },
  'flagstone-academy': {
    targets: ['learn italian to work in italy', 'italian course for nurses', 'CECLI italian certificate', 'italian language course india'],
    did: {
      en: ['English website for an Italian school serving professionals from India', 'Microlearning video courses with a certificate', 'Study material from A0 to B1, plus grammar'],
      it: ['Sito in inglese per una scuola di italiano rivolta a professionisti dall’India', 'Videocorsi in microlearning con attestato', 'Materiale di studio dall’A0 al B1, più la grammatica'],
    },
    anchor: { en: 'certified Italian courses to work in Italy', it: 'corsi di italiano certificati per lavorare in Italia' },
  },
  'anne-wuchold': {
    targets: ['Ayurveda Massage Ausbildung', 'Thai Yoga Massage Ausbildung', 'Ayur-Yoga Massage'],
    did: {
      en: ['German website for a massage therapist and teacher', 'Two in-depth dictionaries: Thai and Ayurvedic massage', 'Course pages with dates, hours and certificate'],
      it: ['Sito in tedesco per una terapeuta e insegnante di massaggio', 'Due dizionari approfonditi: massaggio thai e ayurvedico', 'Pagine dei corsi con date, ore e certificato'],
    },
    anchor: { en: 'Ayurveda and Thai yoga massage training', it: 'formazione in massaggio ayurvedico e thai' },
  },
  'federico-melis': {
    db: 'Italia',
    ranks: [
      { kw: 'federico melis', pos: 2, vol: 140, url: 'https://www.federicomelis.me/bio' },
      { kw: 'melis federico', pos: 2, vol: 170, url: 'https://www.federicomelis.me/bio' },
    ],
    did: {
      en: ['Personal website for an actor, director and voice actor', 'Biography, shows and communication courses in one place', 'His own site is what people find when they search his name'],
      it: ['Sito personale per un attore, regista e doppiatore', 'Biografia, spettacoli e corsi di comunicazione in un unico posto', 'Chi cerca il suo nome trova il suo sito'],
    },
    anchor: { en: 'Federico Melis, actor and director', it: 'Federico Melis, attore e regista' },
  },
  'escursioni-la-maddalena': {
    targets: ['escursioni la maddalena', 'giro delle isole la maddalena', 'escursioni in barca palau', 'escursioni cannigione'],
    did: {
      en: ['New website built on the method that worked for Luxury Boat', 'One page per tour and per departure harbour', 'Prices, rules and tips written to answer questions before they’re asked'],
      it: ['Sito nuovo costruito con il metodo che ha funzionato per Luxury Boat', 'Una pagina per ogni escursione e per ogni porto di partenza', 'Prezzi, regole e consigli scritti per rispondere alle domande prima che vengano fatte'],
    },
    anchor: { en: 'boat tours in the La Maddalena archipelago', it: 'escursioni in barca nell’arcipelago di La Maddalena' },
  },
  'sardinia-yoga-festival': {
    ranks: [{ kw: 'sardinia yoga festival', pos: 1, by: 'remo' }],
    targets: ['yoga festival sardegna', 'festival yoga italia', 'festival cultura indiana', 'yoga festival sardinia'],
    did: {
      en: ['Scroll-driven one-page site that walks through the idea, the ten areas and the venue layout', 'Permaculture ethics, principles and project phases made readable and concrete', 'Direct WhatsApp calls to action for venues, sponsors and the founding team'],
      it: ['Sito a una pagina guidato dallo scroll: l’idea, le dieci aree e la disposizione degli spazi', 'Etiche, principi e fasi della permacultura resi leggibili e concreti', 'Chiamate all’azione dirette su WhatsApp per luoghi, sponsor e nucleo fondatore'],
    },
    anchor: { en: 'a festival devoted to India in the heart of the Mediterranean', it: 'festival dedicato all’India nel cuore del Mediterraneo' },
  },
};
