// Saker som bara visas för en viss spelare – INGEN säkerhetsspärr (allt finns i koden),
// bara så att de inte syns när man visar spelet för andra.
// Fyll i id:n nedan. Ämnenas id:n står i quizzes/*.js (t.ex. id: 'felsokning'),
// och delarna i ett ämne har egna id:n (kategorier, sorteringar, recept, fall, kedjor, grenar …).
const PRIVATE = {
  name: 'stefan',      // spelarens namn (stora/små bokstäver spelar ingen roll)
  tracks: [],          // hela ämnen, t.ex. ['felsokning', 'kedjor']
  items: {},           // delar av ämnen, t.ex. { sprak: ['tal'], matlagning: ['paodequeijo'] }
};

const PRIV_ARRS = ['categories', 'sets', 'recipes', 'cases', 'chains', 'builds', 'branches', 'claims', 'questions', 'quizzes'];
const ALL_TRACKS = TRACKS.slice();
const privIsMe = () => { const p = Profiles.active(); return !!p && p.name.trim().toLowerCase() === PRIVATE.name.toLowerCase(); };
// Filtrerar en lista i ett ämne (används också av contrib.js när bidragen läggs in)
function privFilter(t, list) {
  const hide = PRIVATE.items[t.id];
  return !hide || !hide.length || privIsMe() ? list : list.filter(x => !hide.includes(x.id));
}
function applyPrivate() {
  if (typeof applyContrib === 'function') applyContrib();     // bidragsämnena byggs om – och filtreras där
  const me = privIsMe();
  TRACKS.splice(0, TRACKS.length, ...ALL_TRACKS.filter(t => me || !PRIVATE.tracks.includes(t.id)));
  ALL_TRACKS.forEach(t => {
    const k = PRIV_ARRS.find(x => Array.isArray(t[x])); if (!k) return;
    if (typeof kindOf === 'function' && kindOf(t) && CONTRIB_KINDS[kindOf(t)].arr === k) return;   // redan filtrerad
    const all = (t._privAll ||= {})[k] ||= t[k];
    t[k] = privFilter(t, all);
  });
}
