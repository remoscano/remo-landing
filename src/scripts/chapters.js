// Capitoli della homepage: il testo è visibile di default (anche senza JavaScript
// o se la scena 3D non si carica). L'effetto di comparsa si attiva solo qui, dopo
// che l'osservatore è stato creato correttamente: aggiungiamo html.chapters-ready.
const chapters = document.querySelectorAll('.chapter');
if ('IntersectionObserver' in window && chapters.length) {
  try {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)),
      { threshold: 0.4 }
    );
    chapters.forEach((el) => {
      // i capitoli già sullo schermo restano visibili, senza sparire e ricomparire
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
      io.observe(el);
    });
    document.documentElement.classList.add('chapters-ready');
  } catch (err) {
    document.documentElement.classList.remove('chapters-ready');
  }
}
