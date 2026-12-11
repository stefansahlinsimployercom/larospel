// AI och maskininlärning: huvudämne som samlar AI-begreppen (flyttade från Datorer och AI) med AI-modellerna, AI-historian, AI-labbet och Promptlabbet som underämnen.
(() => {
  const T = (window.TRACKS ||= []);
  const src = T.find(t => t.id === 'datorerai');
  if (!src || T.some(t => t.id === 'ai')) return;
  const IDS = ['da-ai-begrepp', 'da-ai-myter', 'da-ai-transformer', 'da-ai-tokens', 'da-ai-sampling', 'da-ai-traning', 'da-ai-rag', 'da-ai-utvardering', 'da-ai-agenter', 'da-ai-drift', 'da-ai-missforstand'];
  const moved = src.sets.filter(s => IDS.includes(s.id));
  if (!moved.length) return;
  src.sets = src.sets.filter(s => !IDS.includes(s.id));
  T.push({ id: 'ai', name: 'AI och maskininlärning', icon: '🧠', type: 'sort', sets: moved });
})();
