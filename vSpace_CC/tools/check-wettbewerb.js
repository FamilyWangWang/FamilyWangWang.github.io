/* Checks wettbewerb/daten.js: known lessons and home experiments, nothing twice, all texts in three languages, 8 + 8 + 8 questions per paper with four different options, answers spread over the positions.
   Run: node tools/check-wettbewerb.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), w = {}; w.window = w; vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), w, { filename: f }); run('subjects.js'); w.VSPACE.subjects.forEach(s => run(s.dir + '/curriculum.js')); run('zuhause/versuche.js'); run('wettbewerb/daten.js');
const ready = new Set(), err = []; for (const s of w.VSPACE.subjects) for (const f of w.CURRICULA[s.id].fields) for (const r of f.lessons) if ((r[4] || {}).status === 'ready') ready.add(f.prefix + '-' + r[0]);
const home = w.VSPACE_ZUHAUSE.versuche.map(v => v.id), W = w.VSPACE_WETTBEWERB, seen = new Set();
const three = (o, at) => ['de', 'zh', 'en'].forEach(l => { if (!o || !o[l]) err.push(`${at}: no ${l}`); else if (l !== 'de' && /\d,\d/.test(o[l])) err.push(`${at} ${l}: decimal comma`); else if (l === 'de' && /\d\.\d/.test(o[l])) err.push(`${at} de: decimal point`); });
const once = (id, at) => { if (seen.has(id)) err.push(`${at}: ${id} twice`); seen.add(id); };
for (const e of W.etappen) {
  three(e.titel, 'stage ' + e.id); three(e.text, 'stage ' + e.id);
  for (const id of [...e.methode, ...e.versuche, ...e.wissen]) { if (!ready.has(id)) err.push(`stage ${e.id}: unknown lesson ${id}`); once(id, 'stage ' + e.id); }
  for (const id of e.zuhause) { if (!home.includes(id)) err.push(`stage ${e.id}: unknown experiment ${id}`); once('home ' + id, 'stage ' + e.id); }
  if (e.test && !W.tests.some(t => t.id === e.test)) err.push(`stage ${e.id}: unknown paper`);
}
home.forEach(id => { if (!seen.has('home ' + id)) err.push('not on the route: ' + id); });
for (const t of W.tests) {
  three(t.titel, t.id); three(t.text, t.id); const pos = [0, 0, 0, 0], sub = { p: 0, c: 0, b: 0 };
  t.fragen.forEach((q, i) => { const at = t.id + (i + 1); three(q.q, at); three(q.e, at + ' e'); q.o.forEach((o, k) => three(o, at + ' option ' + k)); if (q.o.length !== 4) err.push(at + ': options'); ['de', 'zh', 'en'].forEach(l => { if (new Set(q.o.map(o => o[l])).size !== 4) err.push(at + ': equal options'); }); if (!ready.has(q.l)) err.push(at + ': lesson ' + q.l); pos[q.a]++; sub[q.f]++; });
  if (sub.p !== 8 || sub.c !== 8 || sub.b !== 8) err.push(t.id + ': not 8 + 8 + 8'); if (Math.min(...pos) < 4 || Math.max(...pos) > 8) err.push(`${t.id}: positions ${pos}`);
  const all = W.punkte(t, t.fragen.map(q => q.a)); if (all.n !== 24 || all.p !== 8) err.push(t.id + ': points'); console.log(`paper ${t.id}: ${t.fragen.length} questions, positions ${pos}`);
}
console.log(`route: ${W.etappen.reduce((n, e) => n + e.methode.length + e.versuche.length, 0)} lessons, ${home.length} at home`); console.log(err.length ? err.join('\n') : 'ok'); process.exitCode = err.length ? 1 : 0;
