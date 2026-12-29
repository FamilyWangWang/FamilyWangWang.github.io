/* Checks uebung/aufgaben.js: 400 tasks per type and level. The answer passes a second calculation (probe) and is accepted when typed in every
   language, no trap equals the answer, all numbers have at most two decimals, no text is empty or has NaN.  Run:  node tools/check-uebung.js [show] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const w = {}; w.window = w; vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), w, { filename: f });
run('subjects.js'); w.VSPACE.subjects.forEach(s => run(s.dir + '/curriculum.js')); run('uebung/aufgaben.js');
const ready = new Set(); for (const s of w.VSPACE.subjects) for (const f of (w.CURRICULA[s.id] || { fields: [] }).fields) for (const r of f.lessons) if ((r[4] || {}).status === 'ready') ready.add(f.prefix + '-' + r[0]);
const U = w.VSPACE_UEBUNG, errors = new Set(), LANGS = ['de', 'zh', 'en']; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const text = (o, where) => LANGS.forEach(l => { const s = o && o[l]; if (!s || /NaN|undefined|Infinity|\{|\}|\d[.,]\d{3,}/.test(s)) errors.add(`${where} ${l}: ${s}`); });
for (const ty of U.types) {
  ty.lessons.forEach(id => { if (!ready.has(id)) errors.add(`${ty.id}: unknown lesson ${id}`); }); text(ty.title, ty.id); text(ty.short, ty.id);
  for (const lv of [1, 2, 3]) {
    const seen = new Set(), max = [0];
    for (let i = 0; i < 400; i++) {
      const k = U.make(ty.id, lv, rnd), at = `${ty.id} ${lv}`; seen.add(k.q.de + (k.svg ? k.svg.de : ''));
      if (!k.probe()) errors.add(`${at}: probe fails: ${k.q.de} → ${k.fields.map(f => f.v)}`);
      text(k.q, at); k.steps.forEach(s => text(s, at)); if (k.svg) LANGS.forEach(l => { if (/NaN|undefined/.test(k.svg[l])) errors.add(`${at}: drawing`); });
      const last = k.steps.map(s => s.de).join(' ');
      k.fields.forEach(f => {
        if (Math.abs(f.v * 100 - Math.round(f.v * 100)) > 1e-7) errors.add(`${at}: ${f.v} has too many decimals: ${k.q.de}`);
        LANGS.forEach(l => { [U.fmt(f.v, l), U.fmt(f.v, l) + ' ' + (f.unit || ''), String(f.v)].forEach(s => { if (!U.check(f, s).ok) errors.add(`${at}: "${s}" not accepted`); }); });
        if (!last.includes(U.fmt(f.v, 'de'))) errors.add(`${at}: the steps do not name ${f.v}: ${last}`);
        (f.traps || []).forEach(([v, tx]) => { text(tx, at + ' trap'); if (!isFinite(v)) errors.add(`${at}: trap ${v}`); });
        if (U.check(f, U.fmt(f.v + 1, 'de')).ok) errors.add(`${at}: accepts a wrong number`);
      });
    }
    if (process.argv[2] === 'show') { const k = U.make(ty.id, lv, rnd); console.log(`${ty.id} ${lv} (${seen.size})\n  ${k.q.de}\n  ${k.steps.map(s => s.de).join(' | ')}\n  → ${k.fields.map(f => U.fmt(f.v, 'de') + ' ' + (f.unit || '')).join(', ')}`); }
    else if (seen.size < 25) errors.add(`${ty.id} ${lv}: only ${seen.size} different tasks`);
  }
}
[['1.200', 1200], ['1,2', 1.2], ['3/4', 0.75], ['−5', -5], ['- 5', -5], ['12 cm', 12, 'cm'], ['12 000', 12000], ['1.234,5', 1234.5]].forEach(([s, v, u]) => { if (!U.check({ v, unit: u }, s).ok) errors.add(`typing "${s}" is not read as ${v}`); });
['', 'abc', '1,2,3', '5 kg'].forEach(s => { if (!U.check({ v: 5, unit: 'cm' }, s).none) errors.add(`"${s}" should not be readable`); });
console.log(`${U.types.length} types`); console.log(errors.size ? [...errors].slice(0, 30).join('\n') + `\n${errors.size} errors` : 'ok'); process.exitCode = errors.size ? 1 : 0;
