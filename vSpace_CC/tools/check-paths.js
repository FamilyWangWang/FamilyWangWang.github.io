/* Checks paths.js against the curricula: every ready lesson exactly once, right subject, not below its level,
   prerequisites earlier. Run:  node tools/check-paths.js   (exit code 1 on errors) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const w = {}; w.window = w; vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), w, { filename: f });
run('subjects.js'); w.VSPACE.subjects.filter(s => s.status === 'ready').forEach(s => run(s.dir + '/curriculum.js')); run('paths.js');
const info = {}, errors = [];
for (const s of w.VSPACE.subjects) for (const f of (w.CURRICULA[s.id] || { fields: [] }).fields) for (const r of f.lessons)
  if ((r[4] || {}).status === 'ready') info[f.prefix + '-' + r[0]] = { sub: s.id, min: { A: 5, B: 7, C: 9, D: 11 }[r[0][0]], pre: r[4].pre || [] };
const pos = {}; let core = 0;
for (const g of Object.keys(w.VSPACE_PATHS)) for (const sub in w.VSPACE_PATHS[g]) {
  let k = 0;
  w.VSPACE_PATHS[g][sub].forEach((u, i) => [u[3], u[4] || ''].forEach((ids, extra) => ids.split(' ').filter(Boolean).forEach(id => {
    if (!info[id]) return errors.push(`${g} ${sub}: unknown lesson ${id}`);
    if (pos[id]) errors.push(`${id} twice`);
    if (info[id].sub !== sub) errors.push(`${id} is not in ${sub}`);
    if (+g < info[id].min) errors.push(`${id} below its level in year ${g}`);
    pos[id] = { g: +g, sub, k: k++, extra }; if (!extra) core++;
  })));
}
for (const id in info) {
  if (!pos[id]) { errors.push(`${id} missing`); continue; }
  for (const p of info[id].pre) if (pos[p]) {
    const a = pos[p], b = pos[id];
    if (a.g > b.g || (a.g === b.g && a.sub === b.sub && a.k > b.k)) errors.push(`${id} (year ${b.g}) comes before its prerequisite ${p} (year ${a.g})`);
    else if (a.extra && !b.extra) errors.push(`core ${id} needs the extra lesson ${p}`);
  }
}
console.log(errors.length ? errors.join('\n') : `ok: ${Object.keys(pos).length} lessons, ${core} core`);
process.exitCode = errors.length ? 1 : 0;
