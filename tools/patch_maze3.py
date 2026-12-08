import re
p = 'maze2.js'
s = open(p, encoding='utf8').read()

def rep(old, new, count=1):
    global s
    assert old in s, old[:60]
    s = s.replace(old, new, count)

# ---- 1. Innehåll: tredje alternativ + starkaste argument, och idétraditionernas vägar med tre val ----
content = r"""
  // Tredje alternativet (index 2, "mittgången") och starkaste argumentet (best) för varje alternativ – "stålman": hur den som väljer det säger det själv.
  // Alternativ 0 och 1 står som tidigare; alternativ 2 är den försiktiga, traditionsbärande och pröva-först-vägen.
  const THIRD = [
    { t: 'Byar och familjer sparar egna förråd, och kommunen hjälper till vid nöd.', cost: 'Ojämnt – fattiga byar klarar sig sämre än rika.', fx: { m: -0.3, i: 0.4, f: -0.5 },
      best: ['Gemensamma lager är tryggast – ingen lämnas ensam när skörden slår fel.', 'Den som sparar själv har kontroll och bär sitt eget ansvar.', 'Det som fungerat i byar i hundratals år är beprövat – lokal sammanhållning slår stora system.'] },
    { t: 'Tillåt en mindre gruva med hårda villkor och krav på att skogen återställs.', cost: 'Varken fulla jobb eller full natur – båda sidor blir missnöjda.', fx: { g: 0, f: -0.3 },
      best: ['Jobb och metall räddar en region som annars dör ut.', 'En urskog går inte att köpa tillbaka – man får bara en chans.', 'Pröva först i liten skala och lär – det är lättare att tillåta mer senare än att ångra något oåterkalleligt.'] },
    { t: 'Behåll Månfesten och bjud aktivt in nyinflyttade att bli en del av den.', cost: 'Festen behåller sin form, och förändringen går långsamt.', fx: { f: -0.5, i: 0.7 },
      best: ['Tradition som håller ihop landet förtjänar att vara kvar.', 'Gamla seder utesluter. Skapa något nytt som alla kan äga.', 'Traditioner kan leva om de öppnas utan att rivas – det är så en kultur överlever.'] },
    { t: 'Kräv hjälm via skolor, uthyrare och familjer – sed och ansvar före lag.', cost: 'Inte alla följer sed, och det saknas stöd för dem som struntar i den.', fx: { i: 0.3, m: -0.2, f: -0.5 },
      best: ['Ett skydd som lagen kräver räddar liv, även för dem som aldrig tänkte på det.', 'Vuxna ska få avgöra sin egen risk – information räcker.', 'Goda vanor bärs bättre av familj och gemenskap än av nya regler.'] },
    { t: 'Börja med ett begränsat försök i en region och utvärdera innan fler robotar kommer.', cost: 'Långsammare – och regionen i försöket bär riskerna.', fx: { f: -0.8, m: 0.2 },
      best: ['Snabb teknik skapar nya jobb och billigare mat – vänta inte.', 'Plockarna ska inte ensamma bära omställningen – stöd behövs.', 'Små steg och utvärdering ger färre misstag än att kasta sig in i det okända.'] },
    { t: 'Behåll lokala skolor, men med tydliga kunskapskrav och lärarens auktoritet.', cost: 'Mindre rörelsefrihet och en skola som förändras långsamt.', fx: { f: -0.7, i: 0.4 },
      best: ['En gemensam skola ger alla samma chans och binder samman landet.', 'Familjer känner sina barn bäst och ska få välja.', 'Kunskap och ordning är det som gör skolan till en plats för lärande – testat över tid.'] },
    { t: 'Fasa ut de värsta ljusen stegvis över tio år genom avtal med branschen.', cost: 'Luften är sämre under tiden, och avtal kan svikas.', fx: { g: 0.5, f: -0.3 },
      best: ['Ren luft är en rättighet – låt utsläppen kosta så att de minskar.', 'Teknik som blir billigare löser problemet utan tvång.', 'Förändra med omsorg – branschen och familjerna behöver tid att ställa om.'] },
    { t: 'Rusta befintliga busslinjer och vägar i stället för att bygga ett nytt tåg.', cost: 'Byarna får ingen ny järnväg – bara bättre bussar.', fx: { f: -0.6, m: 0.2 },
      best: ['Gemensam infrastruktur håller landsbygden vid liv.', 'Människor ska kunna flytta dit jobben finns – frihet att röra sig.', 'Förbättra det som redan finns innan man bygger stort och dyrt.'] },
    { t: 'Rektor och lärare avgör ordningsreglerna – mobilen i väskan under lektion.', cost: 'Reglerna skiljer sig mellan skolor.', fx: { f: -0.6, i: 0.5 },
      best: ['Gemensamma regler skyddar alla elever lika.', 'Skolor och familjer känner sin egen situation och bör styra själva.', 'Ordning i klassrummet är gammal vishet – de som är närmast eleverna vet bäst.'] },
    { t: 'Bygg nytt i den gamla stadens stil och låt kommunerna avgöra var det får byggas.', cost: 'Byggandet går långsamt och kan bli dyrare.', fx: { f: -0.7, m: 0.1, i: 0.3 },
      best: ['Staten kan garantera bostäder åt alla med rimliga hyror.', 'Mer fritt byggande ger fler hem – låt marknaden lösa det.', 'Städer är sammanhang som tagit generationer att bygga – bevara deras karaktär.'] },
  ];
  if (M.forks.length === 10 && !M.forks[0].opts[2]) M.forks.forEach((f, k) => {
    const T = THIRD[k]; f.opts.forEach((o, i) => { o.best = T.best[i]; });
    f.opts.push({ t: T.t, cost: T.cost, fx: T.fx, best: T.best[2] });
  });
  M.ideas.forEach(id => { if (id.n === 'Konservatism' && id.p.length === 10) id.p = '2222222222'; });
"""
rep("  const STEPS = 7;\n", content + "  const STEPS = 7;\n")

# ---- 2. Vilka avvägningar möter man? 0 → nästa, 1 → sista, 2 → mittersta kvar ----
rep("out.push(choices[j] ? left.pop() : left.shift());",
    "out.push(choices[j] === 1 ? left.pop() : choices[j] === 2 ? left.splice(Math.floor((left.length - 1) / 2), 1)[0] : left.shift());")

# ---- 3. Kartan: tre gångar (upp, rakt fram, ner) ----
rep("const DX = 74, DY = 34,", "const dyOf = c => c === 1 ? DY : c === 2 ? 0 : -DY, DX = 74, DY = 34,")
rep("y += c ? DY : -DY;", "y += dyOf(c);")
rep("""        const other = [a[0] + DX, Math.max(18, Math.min(H - 18, a[1] + (choices[j] ? -DY : DY)))];
        floor += `<path d="${elbow(a, other)}"/>`;
        // den icke valda gången fortsätter en bit och slingrar sig
        const t = [other[0] + DX * 0.45, other[1] + (rnd() < 0.5 ? -1 : 1) * DY * 0.8];
        floor += `<path d="M${other[0]},${other[1]} H${t[0]} V${t[1]}"/>`;
        lines += `<text x="${t[0]}" y="${t[1] + 4}" text-anchor="middle" font-size="11" fill="#9aa">?</text>`;""",
"""        [0, 1, 2].filter(o => o !== choices[j]).forEach(o => {
          const other = [a[0] + DX, Math.max(18, Math.min(H - 18, a[1] + dyOf(o)))];
          floor += `<path d="${elbow(a, other)}"/>`;
          // de icke valda gångarna fortsätter en bit och slingrar sig
          const t = [other[0] + DX * 0.45, other[1] + (rnd() < 0.5 ? -1 : 1) * DY * 0.8];
          floor += `<path d="M${other[0]},${other[1]} H${t[0]} V${t[1]}"/>`;
          lines += `<text x="${t[0]}" y="${t[1] + 4}" text-anchor="middle" font-size="11" fill="#9aa">?</text>`;
        });""")
rep("övre gången / ⬇️ undre gången'}</div></div>`;", "övre / ➡️ mitten / ⬇️ undre gången'}</div></div>`;")

# ---- 4. Spelet: tre knappar, med starkaste argumentet ----
old_btns = "${[0, 1].map(o => `<button class=\"vopt ${memory[fi] === o ? 'picked' : ''}\" data-o=\"${o}\"><span class=\"small\">${o ? '⬇️ Undre gången' : '⬆️ Övre gången'}${memory[fi] === o ? ' · ditt förra val' : ''}</span><br>${esc(f.opts[o].t)}<br><span class=\"small\">Du avstår: ${esc(f.opts[o].cost)}"
assert old_btns in s
new_btns = "${[0, 1, 2].map(o => `<button class=\"vopt ${memory[fi] === o ? 'picked' : ''}\" data-o=\"${o}\"><span class=\"small\">${['⬆️ Övre gången', '⬇️ Undre gången', '➡️ Mittgången'][o]}${memory[fi] === o ? ' · ditt förra val' : ''}</span><br>${esc(f.opts[o].t)}<br><span class=\"small\">💪 Starkaste argumentet: ${esc(f.opts[o].best)}</span><br><span class=\"small\">Du avstår: ${esc(f.opts[o].cost)}"
s = s.replace(old_btns, new_btns, 1)

# ---- 5. Resultatlistan: byt till någon av de andra två gångarna ----
rep("""      const b = row.querySelector('button'); b.textContent = '🔀 Ta andra gången';
      b.onclick = () => {
        // Följ den nya gången: avvägningar du redan svarat på fylls i, nya får du svara på
        const c = [...choices.slice(0, j), 1 - choices[j]];
        while (c.length < STEPS) { const fi = seq(c)[c.length]; if (memory[fi] == null) break; c.push(memory[fi]); }
        c.length >= STEPS ? window.mazeResult(track, c, prev || window.mazeRank(M, choices)[0].id.n) : window.playMaze(track, c, { ...memory, [fs[j]]: 1 - choices[j] });
        window.scrollTo(0, 0);
      };""",
"""      row.querySelector('span').insertAdjacentHTML('beforeend', `<br><span class="small">💪 Starkaste argumentet: ${esc(o.best)}</span>`);
      const b0 = row.querySelector('button'), names = ['⬆️ övre', '⬇️ undre', '➡️ mitt'];
      const others = [0, 1, 2].filter(x => x !== choices[j]);
      const swapTo = x => {
        // Följ den nya gången: avvägningar du redan svarat på fylls i, nya får du svara på
        const c = [...choices.slice(0, j), x];
        while (c.length < STEPS) { const fi = seq(c)[c.length]; if (memory[fi] == null) break; c.push(memory[fi]); }
        c.length >= STEPS ? window.mazeResult(track, c, prev || window.mazeRank(M, choices)[0].id.n) : window.playMaze(track, c, { ...memory, [fs[j]]: x });
        window.scrollTo(0, 0);
      };
      b0.textContent = `🔀 Ta ${names[others[0]]} gången`; b0.onclick = () => swapTo(others[0]);
      const b1 = b0.cloneNode(true); b1.textContent = `🔀 Ta ${names[others[1]]} gången`; b1.onclick = () => swapTo(others[1]); b0.after(b1);""")
open(p, 'w', encoding='utf8').write(s)
print('ok')
