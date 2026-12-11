// ⏳ 'Vad hände senare? Allt blandat': kategorin i spåret 'hogrelagre' som hämtar händelser från ALLA händelsespår (historia, kultur, krig, vetenskap …).
// Bredden väljs på spårsidan (epok + vilka spår som är med) – se hlAllItems i higherlower.js.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hogrelagre'); if (!t) return;
  if (t.categories.some(c => c.id === 'historia-alla')) return;
  const i = t.categories.findIndex(c => c.id === 'historia');
  t.categories.splice(i < 0 ? t.categories.length : i + 1, 0, { id: 'historia-alla', name: 'Vad hände senare? Allt blandat (välj bredd)', icon: '🕰️', unit: '', more: 'Senare', less: 'Tidigare', fromHistory: true, fromAll: true, items: [] });
})();
