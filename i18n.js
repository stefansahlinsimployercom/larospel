// 🌐 Språkbyte svenska/engelska för gränssnittet. Spelets motorer skriver svensk text; när engelska är valt
// översätts texten när den visas (rubriker, knappar, ämnesnamn, vanliga meningar) med ordlistan nedan.
// Innehållet – frågor, ord, förklaringar – förblir svenskt. Valet sparas i webbläsaren. Nya fraser läggs till i EN.
const UI_LANG_KEY = 'larospel-ui-lang';
const uiLang = () => { try { return localStorage.getItem(UI_LANG_KEY) || 'sv'; } catch { return 'sv'; } };
const EN = {
  // Navigering och sidhuvud
  '← Alla ämnen': '← All subjects', '← Tillbaka': '← Back', 'Välj ämne': 'Choose a subject', '📊 Resultat': '📊 Results', 'Resultat': 'Results',
  '🔒': '🔒', '🔓 Fuskläge': '🔓 Cheat mode', '🔗 Dela länk': '🔗 Share link', '🎨 Utseende': '🎨 Appearance', 'Välj spelare': 'Choose player',
  // Ämnen
  'Språk': 'Languages', 'Matte': 'Math', 'Historia': 'History', 'Zoologi': 'Zoology', 'Geografi': 'Geography', 'Matlagning': 'Cooking', 'Felsökning': 'Troubleshooting',
  'Fysik': 'Physics', 'Kedjor & flöden': 'Chains & flows', 'Bygg & konstruktion': 'Build & construct', 'Bluffkollen': 'Bluff check', 'Uppskattningar': 'Estimates',
  'Grammatik': 'Grammar', 'Grannspråk': 'Neighbour languages', 'Vad visste man då?': 'What did they know then?', 'Fulknep': 'Dirty tricks', 'Meningsbygge': 'Sentence building',
  'Känn igen bilden': 'Recognise the picture', 'Biologi': 'Biology', 'Kemi': 'Chemistry', 'Ekonomi': 'Economics', 'Spelteori': 'Game theory', 'Mekanik': 'Mechanics', 'Skämtets anatomi': 'Anatomy of a joke', 'Övrigt': 'Other', 'Smalltalker': 'Smalltalker', 'Algoritmerna som formar världen': 'Algorithms that shape the world', 'Webbutveckling': 'Web development', 'Samhälle': 'Society', 'Konturer': 'Outlines', 'Celler och växter': 'Cells and plants', 'Vardagsmatte': 'Everyday maths', 'Hemmet': 'The home', 'Resor': 'Travel', 'Sverige: fler milstolpar': 'Sweden: more milestones', 'Uppfinningar och upptäckter': 'Inventions and discoveries', 'Nobelpriset – vad förändrade det?': 'The Nobel Prize – what did it change?', 'Människokroppen': 'The human body', 'Högre eller lägre?': 'Higher or lower?', 'Hur vet vi det?': 'How do we know?', 'Rita med former': 'Draw with shapes',
  // Startsidan
  'Min kunskapskarta': 'My knowledge map', 'Bidrag från spelare': 'Player contributions', '➕ Lägg till': '➕ Add', 'Visa & filtrera': 'Show & filter',
  'nivå': 'level', 'dagar i rad': 'days in a row', 'dag i rad': 'day in a row', '🔁 Dags att repetera': '🔁 Time to review',
  'Vem spelar?': 'Who is playing?', '👋 Vem spelar?': '👋 Who is playing?', 'Ny spelare': 'New player', '＋ Ny spelare': '＋ New player', 'Skapa och spela': 'Create and play',
  '▶ Spela direkt som gäst': '▶ Play as guest', '📥 Ladda upp sparad progress': '📥 Upload saved progress', 'Namn': 'Name', 'Välkommen!': 'Welcome!',
  'Skriv ditt namn nedan för att börja spela.': 'Write your name below to start playing.',
  // Språk
  'Från': 'From', 'Till': 'To', '⇄ Vänd': '⇄ Flip', 'Träna bara ord jag inte kan': "Only practise words I don't know", 'Bara ord jag inte kan': "Only words I don't know",
  'Träna bara det jag inte kan': "Only practise what I don't know", 'Träna mest på det jag inte kan': "Practise mostly what I don't know",
  'Svenska': 'Swedish', 'Engelska': 'English', 'Spanska': 'Spanish', 'Portugisiska': 'Portuguese', 'Tyska': 'German', 'Franska': 'French', 'Italienska': 'Italian',
  'Ryska': 'Russian', 'Kinesiska': 'Chinese', 'Holländska': 'Dutch', 'Polska': 'Polish', 'Holländska: de eller het?': 'Dutch: de or het?', 'Polska: vilket genus?': 'Polish: which gender?', 'Danska': 'Danish', 'Norska': 'Norwegian', 'Visa språk:': 'Show languages:', 'Alla': 'All', 'Återställ': 'Reset',
  '➕ Lägg till ordlista': '➕ Add a word list', '📊 Vanligaste orden & nivå': '📊 Most common words & level', '🎯 Ordförråd för ett mål': '🎯 Vocabulary for a goal',
  'Vardagsord': 'Everyday words', 'Siffror 1–10': 'Numbers 1–10', 'Färger': 'Colours', 'Djur': 'Animals', 'Mat & dryck': 'Food & drink', 'Kroppen': 'The body',
  'Familjen': 'Family', 'Kläder': 'Clothes', 'Dagar & tid': 'Days & time', 'Väder & natur': 'Weather & nature', 'Vanliga verb': 'Common verbs', 'Motsatser': 'Opposites',
  'Tal 11–1000': 'Numbers 11–1000', 'Fraser & hälsningar': 'Phrases & greetings', 'Frågeord & småord': 'Question words & little words', 'Månader & årstider': 'Months & seasons',
  // Spelknappar och återkoppling
  'Starta': 'Start', 'Ge upp': 'Give up', 'Avsluta': 'Stop', 'Kör igen': 'Play again', 'Nästa →': 'Next →', 'Se resultatet →': 'See the result →', 'Klart!': 'Done!',
  '✅ Rätt!': '✅ Correct!', '❌ Fel!': '❌ Wrong!', 'Rätt!': 'Correct!', '💡 Ledtråd': '💡 Hint', 'Ledtråd': 'Hint', 'Visa lösning': 'Show solution', 'Visa facit': 'Show answer',
  'Kontrollera': 'Check', '✅ Stämmer': '✅ True', '🚩 Bluff!': '🚩 Bluff!', 'Stämmer det?': 'Is it true?', 'Nästa påstående →': 'Next claim →', 'Nästa fråga →': 'Next question →',
  'Nästa bild →': 'Next picture →', 'Nästa mening →': 'Next sentence →', 'Gissa': 'Guess', '↩ Ångra': '↩ Undo', 'Börja om': 'Start over',
  '🏆 Utmana en vän': '🏆 Challenge a friend', '🖼️ Resultatbild': '🖼️ Result image', '🔁 Rita igen': '🔁 Draw again', '🧽 Sudda': '🧽 Erase', '↩ Ångra streck': '↩ Undo stroke',
  '✅ Klar – jämför med mallen': '✅ Done – compare with the template', 'Fler fall →': 'More cases →', 'Svara': 'Answer',
  // Utveckling
  '🏆 Min utveckling': '🏆 My progress', '📍 Var du står just nu': '📍 Where you are now', '📅 Vad har du lärt dig?': '📅 What have you learned?', 'Idag': 'Today',
  '7 dagar': '7 days', '30 dagar': '30 days', 'I år': 'This year', 'Allt': 'All', '🏅 Dina rekord': '🏅 Your records', 'nya saker lärda': 'new things learned',
  'Nyfiken': 'Curious', 'Lärling': 'Apprentice', 'Upptäckare': 'Discoverer', 'Utforskare': 'Explorer', 'Kännare': 'Connoisseur', 'Mästare': 'Master', 'Vis': 'Sage',
  'återlärda': 'relearned', 'repetitioner': 'reviews', 'aktiva dagar': 'active days', 'XP': 'XP',
};
// Mönster med tal i
const EN_RE = [
  [/^(\d+) kategorier$/, '$1 categories'], [/^(\d+) grenar$/, '$1 branches'], [/^(\d+) sorteringsspel$/, '$1 sorting games'], [/^(\d+) recept$/, '$1 recipes'],
  [/^(\d+) fall$/, '$1 cases'], [/^(\d+) frågor$/, '$1 questions'], [/^(\d+) påståenden$/, '$1 claims'], [/^(\d+) meningar$/, '$1 sentences'], [/^(\d+) figurer$/, '$1 drawings'],
  [/^(\d+) konstruktioner$/, '$1 builds'], [/^(\d+) kedjor?$/, '$1 chains'], [/^(\d+)\/(\d+) ord kan du$/, 'You know $1/$2 words'], [/^(\d+)\/(\d+) händelser kan du$/, 'You know $1/$2 events'],
  [/^(\d+)\/(\d+) kan du$/, 'You know $1/$2'], [/^✅ Du kan alla$/, '✅ You know them all'], [/^Du kan (\d+) av (\d+) saker i spelet/, 'You know $1 of $2 things in the game'],
  [/^(\d+) XP till nivå (\d+)/, '$1 XP to level $2'], [/^Kommer snart$/, 'Coming soon'],
];
// Sorteringsspelens startruta och tempoval
Object.assign(EN, { '↩ Ångra': '↩ Undo', '↪ Gör om': '↪ Redo', 'Tempo': 'Speed', '▶ Tryck på': '▶ Press', '(eller här) – korten börjar falla.': '(or here) – the cards start falling.',
  'Berömda konstverk': 'Famous artworks', 'Fler konstverk': 'More artworks',
  '💾 Spara ner resultatet': '💾 Save your result', 'Laddar ner en bild med ditt resultat – spara den som minne eller skicka den till någon': 'Downloads a picture of your score – keep it or send it to someone',
  'Skriv ett svar…': 'Type an answer…', 'Bara ord jag inte kan': "Only words I don't know", 'Finns bara på': 'Only available in', 'Vänd håll': 'Flip direction',
  '📝 Något skaver?': '📝 Something feels off?', 'Spara anteckningen': 'Save the note', 'Visa lösta': 'Show solved', 'Löst': 'Solved', 'Stäng': 'Close' });
function trText(s) {
  const t = s.trim(); if (!t) return s;
  let out = EN[t];
  if (out == null) for (const [re, rep] of EN_RE) if (re.test(t)) { out = t.replace(re, rep); break; }
  if (out == null) { const m = t.match(/^([^\p{L}\d]+\s)(.+)$/u); if (m && EN[m[2]]) out = m[1] + EN[m[2]]; }   // "🌍 Språk" → "🌍 Languages"
  return out == null ? s : s.replace(t, out);
}
function trNode(root) {
  if (root.nodeType === 3) { const v = trText(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; return; }
  if (root.nodeType !== 1 || root.closest?.('textarea, script, style, .claim, .grid, .scur, .sgoal')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.parentElement?.closest('textarea, script, style, .claim, .grid, .scur, .sgoal')) continue; const v = trText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  root.querySelectorAll?.('[title], [placeholder]').forEach(el => ['title', 'placeholder'].forEach(a => { const v = el.getAttribute(a); if (v && EN[v]) el.setAttribute(a, EN[v]); }));
}
(() => {
  // Visar vilket språk som gäller just nu (fetstilt) – klick byter till det andra
  const btn = Object.assign(document.createElement('button'), { id: 'uilang', title: uiLang() === 'en' ? 'Language: English – click for Swedish (Byt till svenska)' : 'Språk: svenska – klicka för engelska (Switch to English)' });
  btn.innerHTML = `🌐 <span class="${uiLang() === 'en' ? '' : 'on'}">SV</span> | <span class="${uiLang() === 'en' ? 'on' : ''}">EN</span>`;
  btn.onclick = () => {
    try { localStorage.setItem(UI_LANG_KEY, uiLang() === 'en' ? 'sv' : 'en'); } catch {}
    // Stanna på samma sida: lägg sidans direktlänk i adressen innan omladdningen (links.js läser den vid start)
    const r = typeof curRoute === 'string' && curRoute ? '#/' + curRoute : '';
    try { history.replaceState(history.state, '', location.pathname + location.search + r); } catch {}
    location.reload();
  };
  document.querySelector('header .hbtns')?.prepend(btn);
  if (uiLang() !== 'en') return;
  document.documentElement.lang = 'en';
  trNode(document.body);
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(trNode))).observe(document.body, { childList: true, subtree: true });
})();
