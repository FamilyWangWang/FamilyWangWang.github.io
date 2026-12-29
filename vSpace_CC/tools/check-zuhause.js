/* Checks zuhause/versuche.js: all texts in three languages, known lessons, and the evaluation gives back the values that ideal data were made with.  Run: node tools/check-zuhause.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), w = {}; w.window = w; vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), w, { filename: f }); run('subjects.js'); w.VSPACE.subjects.forEach(s => run(s.dir + '/curriculum.js')); run('zuhause/versuche.js');
const ready = new Set(); for (const s of w.VSPACE.subjects) for (const f of w.CURRICULA[s.id].fields) for (const r of f.lessons) if ((r[4] || {}).status === 'ready') ready.add(f.prefix + '-' + r[0]);
const Z = w.VSPACE_ZUHAUSE, err = [], num = (x, d) => x.toFixed(d), three = (o, at) => { if (o && o.de !== undefined) ['de', 'zh', 'en'].forEach(l => { if (!o[l] || /NaN|undefined/.test(o[l])) err.push(at + ' ' + l); }); else if (o && typeof o === 'object') Object.entries(o).forEach(([k, v]) => typeof v !== 'function' && three(v, at + '.' + k)); };
const wahr = { pendel: x => 20 * Math.PI * Math.sqrt(x / 100 / 9.81), rampe: x => Math.sqrt(2 * x / 21), muffin: x => 1.9 / Math.sqrt(x), hebel: x => 12 / x, flasche: x => 107 * (1 - Math.sqrt(x / 10)) }, soll = { pendel: ['g', 9.81], rampe: ['a', 21], muffin: ['c', 1.9], hebel: ['k', 12], flasche: ['T', 107] };
for (const v of Z.versuche) {
  three(v, v.id); v.lessons.forEach(id => { if (!ready.has(id)) err.push(v.id + ' lesson ' + id); }); if (!v.frage.o[v.frage.a]) err.push(v.id + ' answer');
  if (v.reihen) { const r = Z.reihen(v, [Array(10).fill('20'), Array(10).fill('30')]); if (Math.abs(r[0].t.m - 0.2019) > 1e-3 || Z.reihen(v, [['20'], []])) err.push('series'); continue; }
  const rows = v.x.werte.map(x => [String(x), ...[0.99, 1, 1.01].map(k => String(wahr[v.id](x) * k).replace('.', ','))]), r = Z.auswerten(v, rows), [k, s] = soll[v.id];
  if (!r || Math.abs(r.model[k] / s - 1) > 1e-3 || r.abw > 1e-3 || r.fern || r.wackel) err.push(`${v.id}: ${r && r.model[k]} ${r && r.abw}`); three(v.ergebnis(r.model, num), v.id + '.ergebnis');
  const b = rows.map(z => z.slice()); b[1] = [b[1][0], ...b[1].slice(1).map(t => String(parseFloat(t.replace(',', '.')) * 1.8))]; const q = Z.auswerten(v, b); if (!q.fern || q.fern.x !== +b[1][0]) err.push(v.id + ': far point not found: ' + JSON.stringify(q.fern)); if (Z.auswerten(v, rows.slice(0, 2))) err.push(v.id + ' too few rows');
}
console.log(Z.versuche.length + ' experiments'); console.log(err.length ? err.join('\n') : 'ok'); process.exitCode = err.length ? 1 : 0;
