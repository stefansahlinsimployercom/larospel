// 📦 Bygger bundle.js av alla skript i index.dev.html (i samma ordning) och skriver om index.html så att den laddar bara bundle.js.
// Varför: 230+ separata filer gjorde att sidan laddades långsamt (en förfrågan per fil). Bundlen är EN fil (gzip ca 0,9 MB).
// Varje källfil körs i bundlen som ett eget <script>, så hoisting, const och fel gäller per fil precis som förut.
// Arbetsflöde: redigera källfilerna som vanligt, testa lokalt med index.dev.html, kör `node tools/bundle.js` före commit.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const dev = fs.readFileSync(path.join(root, 'index.dev.html'), 'utf8');
const re = /[ \t]*<script src="([^"]+)"><\/script>\r?\n?/g;
const files = [...dev.matchAll(re)].map(m => m[1]).filter(f => !/^https?:/.test(f));
const v = (/n:\s*(\d+)/.exec(fs.readFileSync(path.join(root, 'version.js'), 'utf8')) || [])[1] || Date.now();
const src = files.map(f => [f, fs.readFileSync(path.join(root, f.split('?')[0]), 'utf8').replace(/\r\n/g, '\n')]);

let bad = 0;
src.forEach(([f, code]) => { try { new vm.Script(code, { filename: f }); } catch (e) { bad++; console.error('✗ ' + f + ': ' + e.message); } });
if (bad) process.exit(1);

const loader = '(function(){var F=' + JSON.stringify(src) + ';\n'
  + 'F.forEach(function(f){var s=document.createElement("script");s.text=f[1]+"\\n//# sourceURL="+f[0];document.head.appendChild(s);});})();\n';
fs.writeFileSync(path.join(root, 'bundle.js'), '// Genererad av tools/bundle.js – redigera källfilerna, inte den här.\n' + loader);

let first = true;
const html = dev.replace(re, () => { if (!first) return ''; first = false; return `  <script src="bundle.js?v=${v}"></script>\n`; });
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`✅ bundle.js: ${files.length} filer, ${(loader.length / 1024).toFixed(0)} kB (v${v})`);
