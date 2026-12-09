// 🎤 Talläge för ordquizen: säg orden högt i stället för att skriva. Bygger på webbläsarens taligenkänning
// (Web Speech API – finns i Chrome, Edge och Safari; inte i Firefox). Ljudet tolkas av webbläsaren/dess tjänst,
// Lärospel sparar inget. Knappen 🎤 Prata visas bara där det stöds.
const TALK_LANG = { sv: 'sv-SE', en: 'en-US', pt: 'pt-PT', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', ru: 'ru-RU', zh: 'zh-CN', da: 'da-DK', nb: 'nb-NO', no: 'nb-NO', nl: 'nl-NL', pl: 'pl-PL', la: 'it-IT', grc: 'el-GR' };
const TALK_NAMES = { 'sv-SE': 'svenska', 'en-US': 'engelska', 'pt-PT': 'portugisiska (Portugal)', 'pt-BR': 'portugisiska (Brasilien)', 'es-ES': 'spanska', 'de-DE': 'tyska', 'fr-FR': 'franska', 'it-IT': 'italienska', 'ru-RU': 'ryska', 'zh-CN': 'kinesiska', 'da-DK': 'danska', 'nb-NO': 'norska', 'nl-NL': 'holländska', 'pl-PL': 'polska' };
const talkName = l => TALK_NAMES[l] || l;
function talkSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

// Vilket språk ska svaren sägas på? Quizets id slutar på "från-till" (t.ex. juju/djur/en-best → svenska böjningsformer).
function talkLangFor(quiz) {
  const to = String(quiz.id || '').split('/').pop().split('-').pop();
  return TALK_LANG[to] || 'sv-SE';
}

// Startar lyssning. onHeard(text) för varje färdig fras, onEnd() när den slutar. Returnerar { stop }.
function startTalk(quiz, onHeard, onEnd, onStatus, lang) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) return null;
  const rec = new SR();
  rec.lang = lang || talkLangFor(quiz);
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
  rec.onstart = () => onStatus && onStatus(`🎤 Lyssnar på ${talkName(rec.lang)} – säg ett ord`);
  rec.onspeechstart = () => onStatus && onStatus('🎧 Hör något …');
  rec.onerror = e => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { stopped = true; alert('Mikrofonen är blockerad. Tillåt mikrofonen för sidan i webbläsaren och försök igen.'); }
    else if (e.error === 'no-speech') onStatus && onStatus(`🤷 Hörde inget på ${talkName(rec.lang)} – kolla att mikrofonen fungerar och prata närmare`);
    else if (e.error === 'audio-capture') { stopped = true; onStatus && onStatus('🚫 Hittar ingen mikrofon'); }
    else if (e.error === 'network') onStatus && onStatus('📡 Ingen kontakt med taligenkänningen (den behöver internet)');
    else if (e.error === 'language-not-supported') { stopped = true; onStatus && onStatus(`🚫 Webbläsaren kan inte känna igen ${talkName(rec.lang)} – välj ett annat språk`); }
  };
  // Chrome slutar lyssna efter en stunds tystnad – starta om tills man trycker stopp
  rec.onend = () => { if (!stopped) { try { rec.start(); } catch { stopped = true; onEnd(); } } else onEnd(); };
  try { rec.start(); } catch { return null; }
  return { stop: () => { stopped = true; try { rec.stop(); } catch {} } };
}
