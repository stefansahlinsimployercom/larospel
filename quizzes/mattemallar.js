// Spår: Vardagsmatte – uppgifter ur mattemallar (data, se mathtpl-core.js). Nya mallar kan skrivas av en AI
// och testas i spelet (🤖-sidan) – och sedan klistras in här. Varje mall kontrolleras av tools/validera.js.
window.MATH_TEMPLATES = [
  { id: 'rea', name: 'Rea', icon: '🏷️', text: 'En jacka kostar {pris} kr. Den är nedsatt med {p} %. Vad kostar den nu?',
    vars: { pris: [200, 1500, 50], p: { of: [10, 20, 25, 30, 40, 50] } }, answer: 'pris*(1-p/100)', when: 'round(svar)==svar', dec: 0, unit: 'kr',
    how: '{pris} · (1 − {p}/100) = {svar} kr' },
  { id: 'moms', name: 'Moms', icon: '🧾', text: 'Priset utan moms är {netto} kr. Momsen är 25 %. Vad kostar det med moms?',
    vars: { netto: [40, 2000, 20] }, answer: 'netto*1.25', dec: 0, unit: 'kr', how: '{netto} · 1,25 = {svar} kr' },
  { id: 'notan', name: 'Dela notan', icon: '🍕', text: 'Notan blev {nota} kr och ni är {n} personer. Hur mycket betalar var och en?',
    vars: { per: [80, 400, 10], n: [2, 8] }, let: { nota: 'per*n' }, answer: 'nota/n', dec: 0, unit: 'kr', how: '{nota} / {n} = {svar} kr' },
  { id: 'fart', name: 'Medelhastighet', icon: '🚆', text: 'Ett tåg kör {s} km på {t} timmar. Vilken medelhastighet har det?',
    vars: { v: [60, 200, 10], t: [2, 5] }, let: { s: 'v*t' }, answer: 's/t', dec: 0, unit: 'km/h', how: 'v = s / t = {s} / {t} = {svar} km/h' },
  { id: 'cykeltid', name: 'Restid', icon: '🚲', text: 'Du cyklar {s} km i {v} km/h. Hur många minuter tar det?',
    vars: { s: [3, 30], v: { of: [12, 15, 18, 20, 24] } }, answer: 's/v*60', when: 'round(svar)==svar', dec: 0, unit: 'min', how: 't = s / v = {s} / {v} h = {svar} min' },
  { id: 'recept', name: 'Skala recept', icon: '🥞', text: 'Ett recept för {a} portioner behöver {g} g mjöl. Hur många gram behövs för {b} portioner?',
    vars: { a: { of: [2, 4, 6] }, per: [20, 80, 10], b: [1, 10] }, let: { g: 'per*a' }, answer: 'g/a*b', when: 'a!=b', dec: 0, unit: 'g', how: '{g} / {a} · {b} = {svar} g' },
  { id: 'bensin', name: 'Bränsle', icon: '⛽', text: 'Bilen drar {f} liter per mil. Hur många liter går åt på {m} mil?',
    vars: { f: [0.4, 0.9, 0.1], m: [5, 40, 5] }, answer: 'f*m', dec: 1, unit: 'liter', how: '{f} · {m} = {svar} liter' },
  { id: 'golv', name: 'Golvyta', icon: '📐', text: 'Ett rum är {b} m brett och {l} m långt. Hur många kvadratmeter är golvet?',
    vars: { b: [2.5, 6, 0.5], l: [3, 8, 0.5] }, answer: 'b*l', dec: 2, unit: 'm²', how: 'A = b · l = {b} · {l} = {svar} m²' },
  { id: 'stege', name: 'Stegen', icon: '🪜', text: 'En stege är {c} m lång och står {a} m från väggen. Hur högt upp når den? Svara med en decimal.',
    vars: { c: [3, 8, 0.5], a: [1, 3, 0.5] }, answer: 'sqrt(c^2-a^2)', when: 'a<c', dec: 1, unit: 'm', how: 'h = √({c}² − {a}²) ≈ {svar} m' },
  { id: 'okning', name: 'Procentuell ökning', icon: '📈', text: 'Priset gick från {f} kr till {e} kr. Hur många procent ökade det?',
    vars: { f: [100, 800, 50], p: [5, 60, 5] }, let: { e: 'f*(1+p/100)' }, answer: '(e-f)/f*100', when: 'round(e)==e', dec: 0, unit: '%', how: '({e} − {f}) / {f} · 100 = {svar} %' },
  { id: 'ranta', name: 'Ränta på ränta', icon: '🏦', text: 'Du sätter in {k} kr på ett konto med {r} % ränta per år. Hur mycket finns det efter {n} år? Avrunda till hela kronor.',
    vars: { k: [1000, 20000, 1000], r: [1, 6], n: [2, 10] }, answer: 'k*(1+r/100)^n', dec: 0, unit: 'kr', how: '{k} · (1 + {r}/100)^{n} ≈ {svar} kr' },
];
(window.TRACKS ||= []).push({ id: 'vardagsmatte', name: 'Vardagsmatte', icon: '🧮', type: 'mtpl', home: 'Uppgifter ur mattemallar – AI kan skriva fler' });
