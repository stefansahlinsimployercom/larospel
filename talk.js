// 🎤 Talläge för ordquizen: säg orden högt i stället för att skriva. Bygger på webbläsarens taligenkänning
// (Web Speech API – finns i Chrome, Edge och Safari; inte i Firefox). Ljudet tolkas av webbläsaren/dess tjänst,
// Lärospel sparar inget. Knappen 🎤 Prata visas bara där det stöds.
const TALK_LANG = { sv: 'sv-SE', en: 'en-US', pt: 'pt-PT', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', ru: 'ru-RU', zh: 'zh-CN', da: 'da-DK', nb: 'nb-NO', no: 'nb-NO', nl: 'nl-NL', pl: 'pl-PL' };
function talkSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

// Vilket språk ska svaren sägas på? Quizets id slutar på "från-till" (t.ex. juju/djur/en-best → svenska böjningsformer).
function talkLangFor(quiz) {
  const to = String(quiz.id || '').split('/').pop().split('-').pop();
  return TALK_LANG[to] || 'sv-SE';
}

// Startar lyssning. onHeard(text) för varje färdig fras, onEnd() när den slutar. Returnerar { stop }.
function startTalk(quiz, onHeard, onEnd) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
  const rec = new SR();
  rec.lang = talkLangFor(quiz);
  rec.continuous = true;
  rec.interimResults = false;
  rec.maxAlternatives = 3;
  let stopped = false;
  rec.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (!e.results[i].isFinal) continue;
      // Prova alla alternativ igenkänningen föreslår – det första som matchar vinner
      [...e.results[i]].forEach(a => onHeard(a.transcript.trim().toLowerCase()));
    }
  };
  rec.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { stopped = true; alert('Mikrofonen är blockerad. Tillåt mikrofonen för sidan i webbläsaren och försök igen.'); } };
  // Chrome slutar lyssna efter en stunds tystnad – starta om tills man trycker stopp
  rec.onend = () => { if (!stopped) { try { rec.start(); } catch { stopped = true; onEnd(); } } else onEnd(); };
  try { rec.start(); } catch { return null; }
  return { stop: () => { stopped = true; try { rec.stop(); } catch {} } };
}
