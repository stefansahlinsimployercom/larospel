// Hjälpskript: node tools/dubbletter.js fil.txt – skriver ut vilka rader (svenska ordet före första =) som redan finns i Språk.
const fs = require('fs'), vm = require('vm');
global.window = global; global.document = {};
const html = fs.readFileSync('index.dev.html', 'utf8');
const list = [...html.matchAll(/src="([^"]+\.js)"/g)].map(m => m[1]).filter(f => /^quizzes\//.test(f));
const stop = list.indexOf('quizzes/sprak-fem-sprak.js');
for (let i = 0; i < stop; i++) vm.runInThisContext(fs.readFileSync(list[i], 'utf8'), { filename: list[i] });
const s = TRACKS.find(t => t.id === 'sprak');
const have = new Set(s.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(x => x.toLowerCase().trim()))));
const rows = fs.readFileSync(process.argv[2], 'utf8').split('\n').map(r => r.trim()).filter(Boolean);
const seen = new Set(); let ok = 0;
rows.forEach(r => { const sv = r.split('=')[0].trim().toLowerCase(); if (have.has(sv) || seen.has(sv)) console.log('DUBBLETT', sv); else { seen.add(sv); ok++; } });
console.log('nya:', ok, 'av', rows.length);
