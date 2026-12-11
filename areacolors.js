// 🎨 Färger per ämne på startsidans kort: en färgad kant (och en svag ton) – närliggande ämnen får närliggande färger,
// ämnen som ligger mellan två områden får en gradient. Ändra färgerna i C nedan; ämnen utan egen färg ärver från huvudämnet,
// och annars från området (window.TRACK_AREAS).
(() => {
  const AREA = { sprak: '#3f7fd8', natur: '#43a047', matte: '#f57c00', samhalle: '#a1744f', astro: '#6a3fb5', vardag: '#d9534f', teknik: '#00897b', kultur: '#d6408a', ovrigt: '#8a8f98' };
  // [färg] eller [från, till] (gradient uppifrån och ner)
  const C = {
    ai: ['#00897b', '#8e5bd0'], aimodeller: ['#8e5bd0', '#3f7fd8'], aihist: ['#8e5bd0', '#8d6e63'], ailab: ['#8e5bd0', '#f57c00'],
    // Språk: blå – grannar mot varandra i nyanser
    sprak: ['#3f7fd8'], grammatik: ['#2f6fc4', '#5b9be8'], grannsprak: ['#3f7fd8', '#26a6c8'], meningar: ['#5b9be8', '#8fc0f5'],
    // Natur: grönt (biologi mörkt, zoologi ljust), kemi/fysik går mot blått, kroppen mot rött
    biologi: ['#2e7d32'], zoologi: ['#8bc34a'], kroppen: ['#2e7d32', '#e57373'], celler: ['#2e7d32', '#00a99d'],
    kemi: ['#00a99d', '#1e88e5'], fysik: ['#3f51b5'], mekanik: ['#3f51b5', '#7e8bd6'], flygplan: ['#3f51b5', '#4fc3f7'],
    meteorologi: ['#4fc3f7', '#43a047'], hurvetvi: ['#43a047', '#f57c00'],
    // Matte och logik: orange – närmast logik/algoritm åt blått, vardagsmatte åt gult
    matte: ['#f57c00'], vardagsmatte: ['#f57c00', '#fbc02d'], spelteori: ['#f57c00', '#8e5bd0'], algoritmer: ['#f57c00', '#3f7fd8'],
    felsokning: ['#f57c00', '#d9534f'], uppskatta: ['#f57c00', '#a1744f'], hogrelagre: ['#ef6c00', '#ffa726'], minne: ['#f57c00', '#d6408a'],
    // Historia, samhälle, geografi: jordbrunt – geografi mot turkos, ekonomi mot grönt/guld
    historia: ['#8d6e63'], ogonblick: ['#8d6e63', '#c2a07a'], histsort: ['#8d6e63', '#a1744f'], vadvisste: ['#a1744f', '#d6408a'],
    samhalle: ['#a1744f', '#d4a017'], ekonomi: ['#a1744f', '#43a047'], svenskkanon: ['#fbc02d', '#1565c0'], svenskpolitik: ['#1565c0', '#fbc02d'],
    geografi: ['#26a69a'], konturer: ['#26a69a', '#8d6e63'], koordinater: ['#26a69a', '#3f7fd8'], 'koordinater-platser': ['#26a69a', '#43a047'],
    storstader: ['#26a69a', '#8a8f98'], landnamn: ['#26a69a', '#3f7fd8'], jordklotet: ['#26a69a', '#43a047'], vapen: ['#8d6e63', '#26a69a'],
    // Astronomi: violett – stjärnor mot orange (eld), skala mot matte
    astronomi: ['#6a3fb5'], stjarnliv: ['#6a3fb5', '#f57c00'], rymdskala: ['#6a3fb5', '#3f51b5'], rymduppskatta: ['#6a3fb5', '#f57c00'],
    // Vardag och skapande: varma toner
    matlagning: ['#d9534f'], fulknep: ['#d9534f', '#fbc02d'], bygg: ['#fbc02d', '#8a8f98'], kedjor: ['#fbc02d', '#a1744f'], webb: ['#26c6da', '#3f7fd8'], rita: ['#d9534f', '#d6408a'],
    // Kultur: rosa/magenta – berättelser och myter mot violett, historia i botten mot brunt
    kultur: ['#d6408a'], kulturtid: ['#d6408a', '#8d6e63'], berattelser: ['#d6408a', '#8e5bd0'], mytologi: ['#d6408a', '#6a3fb5'], bilder: ['#d6408a', '#26a69a'],
    // Övrigt: grått/guld
    skamt: ['#fbc02d', '#8a8f98'], smalltalk: ['#8a8f98', '#d6408a'], promptlab: ['#8a8f98', '#3f7fd8'], nivamatare: ['#8a8f98', '#fbc02d'], bluff: ['#8a8f98', '#d9534f'],
  };
  const areaOf = id => ((window.TRACK_AREAS || []).find(a => a[2].includes(id)) || [])[0];
  const colorsFor = id => C[id] || C[(window.TRACK_PARENT || {})[id]] || [AREA[areaOf(id)] || AREA.ovrigt];
  const a = (hex, t) => hex + t;   // hex + alfa (#rrggbbaa)
  function paint() {
    document.querySelectorAll('.tracks .card[data-tid]').forEach(el => {
      if (el.dataset.ac === '1') return; el.dataset.ac = '1';
      const [c1, c2 = c1] = colorsFor(el.dataset.tid);
      el.style.backgroundImage = `linear-gradient(180deg, ${c1}, ${c2}), linear-gradient(135deg, ${a(c1, '26')}, ${a(c2, '12')} 70%, transparent)`;
      el.style.backgroundRepeat = 'no-repeat';
      el.style.backgroundSize = '8px 100%, 100% 100%';
      el.style.backgroundPosition = 'left top, 0 0';
      el.style.paddingLeft = '22px';
    });
  }
  window.paintAreaColors = paint;
  let t = 0;
  const app0 = document.getElementById('app');
  if (app0) new MutationObserver(() => { clearTimeout(t); t = setTimeout(paint, 30); }).observe(app0, { childList: true, subtree: true });
  paint();
})();
