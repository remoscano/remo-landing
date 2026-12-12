// Prove nelle risposte AI: domande fatte da Claude il 12 dicembre 2026 su ChatGPT (senza accesso, chat nuova)
// e Gemini (account di Remo, chat nuova). Solo i casi in cui il cliente compare. Screenshot in src/assets/ai/.
// Elenco completo delle domande, anche quelle senza risultato: vedi la PR che ha aggiunto questo file.
type L = { en: string; it: string };
export interface AiProof {
  project: string; // slug di projects.ts
  ai: 'ChatGPT' | 'Gemini';
  query: string; // la domanda, nella lingua in cui è stata fatta
  finding: L; // cosa mostra la risposta
  img: string; // nome del file in src/assets/ai senza estensione
  featured?: boolean; // mostrata anche in home
}

export const AI_PROOF_DATE = { it: '12 dicembre 2026', en: '12 December 2026' };

export const aiProof: AiProof[] = [
  { project: 'rg-rent', ai: 'ChatGPT', query: 'Noleggio furgoni a Sassari senza carta di credito', img: 'rg-rent_chatgpt_2', featured: true,
    finding: { it: 'Primo consigliato: «la soluzione più interessante è R.G. Rent».', en: 'First recommendation: “the most interesting option is R.G. Rent”.' } },
  { project: 'rg-rent', ai: 'Gemini', query: 'Noleggio furgoni a Sassari senza carta di credito', img: 'rg-rent_gemini_2',
    finding: { it: 'Citato come chi offre il noleggio senza carta di credito, con scheda Maps a 5 stelle.', en: 'Named as the one offering rentals without a credit card, with a 5-star Maps listing.' } },
  { project: 'luxury-boat-sardinia', ai: 'ChatGPT', query: 'Dove noleggiare un gommone senza patente a Stintino?', img: 'luxury-boat_chatgpt_1', featured: true,
    finding: { it: 'Primo della lista, con l’etichetta «Da considerare per prima».', en: 'First on the list, labelled “Consider first”.' } },
  { project: 'luxury-boat-sardinia', ai: 'Gemini', query: 'Dove noleggiare un gommone senza patente a Stintino?', img: 'luxury-boat_gemini_1',
    finding: { it: 'Tra i noleggi consigliati, con scheda Maps a 4,9 stelle.', en: 'Among the recommended rentals, with a 4.9-star Maps listing.' } },
  { project: 'luxury-boat-sardinia', ai: 'Gemini', query: 'Quali sono i sentieri più belli dell’Asinara?', img: 'luxury-boat_gemini_3',
    finding: { it: 'Il sito è la fonte citata per spiegare i sentieri dell’Asinara.', en: 'The site is the source cited to explain the Asinara trails.' } },
  { project: 'remo-scano-indian-music', ai: 'ChatGPT', query: 'Corsi online di musica classica indiana in italiano: chi li offre?', img: 'remoscano-it_chatgpt_2', featured: true,
    finding: { it: 'Primo della lista, con l’etichetta «Lezioni in italiano».', en: 'First on the list, labelled “Lessons in Italian”.' } },
  { project: 'remo-scano-indian-music', ai: 'Gemini', query: 'Corsi online di musica classica indiana in italiano: chi li offre?', img: 'remoscano-it_gemini_2',
    finding: { it: 'Primo tra i docenti e percorsi principali in italiano.', en: 'First among the main teachers and courses in Italian.' } },
  { project: 'kitesurfing-brazil', ai: 'ChatGPT', query: 'Kite pousada with kitesurfing lessons on Ilha do Guajiru, Brazil', img: 'kitesurfing-brazil_chatgpt_2',
    finding: { it: 'Tra le tre pousada consigliate fin dalla prima riga, con link al sito.', en: 'One of the three pousadas recommended from the first line, with a link to the site.' } },
  { project: 'kitesurfing-brazil', ai: 'Gemini', query: 'Kite pousada with kitesurfing lessons on Ilha do Guajiru, Brazil', img: 'kitesurfing-brazil_gemini_2',
    finding: { it: 'Tra le pousada consigliate, con scheda Maps e descrizione.', en: 'Among the recommended pousadas, with Maps listing and description.' } },
  { project: 'blue-lotus-reise', ai: 'ChatGPT', query: 'Spirituelle Tempelreise nach Ägypten in kleiner Gruppe', img: 'blue-lotus-reise_chatgpt_1',
    finding: { it: 'Una delle due offerte di viaggio consigliate, con date 2027 e link.', en: 'One of the two recommended trips, with 2027 dates and a link.' } },
  { project: 'ranu-giuliana-rais', ai: 'ChatGPT', query: 'Corsi di tessitura a telaio in Sardegna', img: 'ranu-giuliana-rais_chatgpt_1', featured: true,
    finding: { it: 'Primo della lista, con l’etichetta «Corso strutturato».', en: 'First on the list, labelled “Structured course”.' } },
  { project: 'ranu-giuliana-rais', ai: 'Gemini', query: 'Corsi di tessitura a telaio in Sardegna', img: 'ranu-giuliana-rais_gemini_1',
    finding: { it: 'Citata tra i corsi di tessitura, con il sito come contatto.', en: 'Listed among the weaving courses, with the site as contact.' } },
  { project: 'flagstone-academy', ai: 'ChatGPT', query: 'Italian language course for nurses who want to work in Italy', img: 'flagstone-academy_chatgpt_1', featured: true,
    finding: { it: 'Primo corso consigliato, con l’etichetta «Healthcare-focused».', en: 'First recommended course, labelled “Healthcare-focused”.' } },
  { project: 'anne-wuchold', ai: 'Gemini', query: 'Ayur-Yoga Massage Ausbildung nach Kusum Modak in Deutschland', img: 'anne-wuchold_gemini_2',
    finding: { it: 'Fonte citata per spiegare il metodo, e corso indicato con le date 2027.', en: 'Source cited to explain the method, and course listed with 2027 dates.' } },
  { project: 'federico-melis', ai: 'Gemini', query: 'Chi è Federico Melis, attore e doppiatore di Roma?', img: 'federico-melis_gemini_1',
    finding: { it: 'Il sito personale è la fonte usata per presentarlo.', en: 'His personal site is the source used to introduce him.' } },
  { project: 'sardinia-yoga-festival', ai: 'Gemini', query: 'Festival di yoga in Sardegna', img: 'sardinia-yoga-festival_gemini_1',
    finding: { it: 'Citato tra i nuovi festival in arrivo, prima ancora della prima edizione.', en: 'Listed among new upcoming festivals, before its first edition.' } },
];
