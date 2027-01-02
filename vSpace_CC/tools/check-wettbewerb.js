/* Checks wettbewerb/daten.js, offen.js, mathe.js, mathe2.js and fehler.js (ten points per open task, one answer per question): known lessons and home experiments, nothing twice, all texts in three languages, 8 + 8 + 8 questions per paper (maths: 5 + 5 + 5) with four different options, answers spread over the positions.
   Run: node tools/check-wettbewerb.js */
const fs = require('fs'), path = require('path'), vm = require('vm'), w = {}; w.window = w; vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), w, { filename: f }); run('subjects.js'); w.VSPACE.subjects.forEach(s => run(s.dir + '/curriculum.js')); run('zuhause/versuche.js'); run('wettbewerb/daten.js'); run('wettbewerb/offen.js'); run('wettbewerb/mathe.js'); run('wettbewerb/mathe2.js'); run('wettbewerb/fehler.js');
const ready = new Set(), err = []; for (const s of w.VSPACE.subjects) for (const f of w.CURRICULA[s.id].fields) for (const r of f.lessons) if ((r[4] || {}).status === 'ready') ready.add(f.prefix + '-' + r[0]);
const home = w.VSPACE_ZUHAUSE.versuche.map(v => v.id), W = w.VSPACE_WETTBEWERB, seen = new Set();
const three = (o, at) => ['de', 'zh', 'en'].forEach(l => { if (!o || !o[l]) err.push(`${at}: no ${l}`); else if (l !== 'de' && /\d,\d/.test(o[l])) err.push(`${at} ${l}: decimal comma`); else if (l === 'de' && /\d\.\d/.test(o[l])) err.push(`${at} de: decimal point`); });
const overall = new Set(), O = w.VSPACE_OFFEN;
for (const [weg, liste] of [['route', W.etappen], ['physics', W.physik], ['maths', W.mathe]]) {
  seen.clear(); const once = (id, at) => { if (seen.has(id)) err.push(`${at}: ${id} twice`); seen.add(id); overall.add(id); };
  for (const e of liste) {
    const at = `${weg} ${e.id}`; three(e.titel, at); three(e.text, at);
    for (const id of [...e.methode, ...e.versuche, ...e.wissen]) { if (!ready.has(id)) err.push(`${at}: unknown lesson ${id}`); once(id, at); }
    for (const id of e.zuhause) { if (!home.includes(id)) err.push(`${at}: unknown experiment ${id}`); once('home ' + id, at); }
    if (e.test && !W.tests.some(t => t.id === e.test)) err.push(`${at}: unknown paper`); if (e.offen && !O.saetze.some(t => t.id === e.offen)) err.push(`${at}: unknown task set`);
  }
}
for (const s of O.saetze) {
  three(s.titel, 'set ' + s.id); three(s.text, 'set ' + s.id); if (!(s.w === 'mathe' ? W.mathe : W.physik).some(e => e.offen === s.id)) err.push('not on the route: set ' + s.id); if (O.summe(s) !== 30) err.push(`set ${s.id}: ${O.summe(s)} points`);
  s.aufgaben.forEach((a, i) => { const at = `task ${s.id}.${i + 1}`; three(a.titel, at); three(a.text, at); ['teile', 'tipps', 'loesung'].forEach(k => a[k].forEach((t, n) => three(t, `${at} ${k} ${n + 1}`))); a.punkte.forEach((p, n) => three(p[1], `${at} points ${n + 1}`)); if (a.teile.length !== a.loesung.length) err.push(at + ': questions and answers differ in number'); if (a.punkte.reduce((n, p) => n + p[0], 0) !== 10) err.push(at + ': not 10 points'); a.lessons.forEach(id => { if (!ready.has(id)) err.push(`${at}: lesson ${id}`); }); });
}
{ const F = w.VSPACE_FEHLER, ort = new Set(F.map(x => x.a)), da = W.mathe.flatMap(e => e.fehler || []); if (new Set(F.map(x => x.id)).size !== F.length || F.some(x => !/^[a-z]$/.test(x.id))) err.push('mistakes: ids'); if (ort.size < 3) err.push('mistakes: always the same position'); F.forEach(x => { const at = 'mistake ' + x.id; ['titel', 'satz', 'tipp', 'erkl', 'heil'].forEach(k => three(x[k], `${at} ${k}`)); x.zeilen.forEach((z, i) => three(z, `${at} ${i + 1}`)); if (!(x.a >= 0 && x.a < x.zeilen.length)) err.push(at + ': answer'); x.lessons.forEach(id => { if (!ready.has(id)) err.push(`${at}: lesson ${id}`); }); if (da.filter(id => id === x.id).length !== 1) err.push(at + ': not exactly once on the route'); }); da.forEach(id => { if (!F.some(x => x.id === id)) err.push('unknown mistake ' + id); }); console.log(`mistakes: ${F.length} proofs`); }
home.forEach(id => { if (!overall.has('home ' + id)) err.push('not on the route: ' + id); });
for (const t of W.tests) {
  three(t.titel, t.id); three(t.text, t.id); const pos = [0, 0, 0, 0], M = t.w === 'mathe', sub = M ? { z: 0, g: 0, k: 0 } : { p: 0, c: 0, b: 0 }, je = M ? 5 : 8; if (!(M ? W.mathe : W.etappen).some(e => e.test === t.id)) err.push('not on the route: paper ' + t.id);
  t.fragen.forEach((q, i) => { const at = t.id + (i + 1); three(q.q, at); three(q.e, at + ' e'); q.o.forEach((o, k) => three(o, at + ' option ' + k)); if (q.o.length !== 4) err.push(at + ': options'); ['de', 'zh', 'en'].forEach(l => { if (new Set(q.o.map(o => o[l])).size !== 4) err.push(at + ': equal options'); }); if (!ready.has(q.l)) err.push(at + ': lesson ' + q.l); pos[q.a]++; sub[q.f]++; });
  if (Object.keys(sub).length !== 3 || Object.values(sub).some(n => n !== je)) err.push(`${t.id}: not ${je} + ${je} + ${je}`); if (Math.min(...pos) < (M ? 3 : 4) || Math.max(...pos) > je) err.push(`${t.id}: positions ${pos}`);
  const all = W.punkte(t, t.fragen.map(q => q.a)); if (all.n !== 3 * je || Object.keys(sub).some(f => all[f] !== je)) err.push(t.id + ': points'); console.log(`paper ${t.id}: ${t.fragen.length} questions, positions ${pos}`);
}
console.log(`route: ${W.etappen.reduce((n, e) => n + e.methode.length + e.versuche.length, 0)} lessons, ${home.length} at home`); console.log(`physics: ${W.physik.reduce((n, e) => n + e.methode.length + e.versuche.length, 0)} lessons, ${O.saetze.filter(s => !s.w).length} task sets`); console.log(`maths: ${W.mathe.reduce((n, e) => n + e.versuche.length, 0)} lessons, ${O.saetze.filter(s => s.w).length} task sets`); { const mk = [...ready].filter(x => x.startsWith('MK-')), da = new Set(W.mathe.flatMap(e => e.versuche)); mk.forEach(x => { if (!da.has(x)) err.push('not on the maths route: ' + x); }); } console.log(err.length ? err.join('\n') : 'ok'); process.exitCode = err.length ? 1 : 0;
