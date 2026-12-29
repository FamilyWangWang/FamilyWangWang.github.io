/* Checks touren.js: every lesson exists, is ready and stands once per tour; stops are for years 5–10, later lessons for 11–13;
   prerequisites that are part of the same tour come first; all texts exist in three languages.  Run:  node tools/check-touren.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const w = {}; w.window = w; vm.createContext(w);
const run = f => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), w, { filename: f });
run('subjects.js'); w.VSPACE.subjects.forEach(s => run(s.dir + '/curriculum.js')); run('touren.js');
const info = {}, errors = [];
for (const s of w.VSPACE.subjects) for (const f of (w.CURRICULA[s.id] || { fields: [] }).fields) for (const r of f.lessons)
  if ((r[4] || {}).status === 'ready') info[f.prefix + '-' + r[0]] = { sub: s.id, level: r[0][0], pre: r[4].pre || [] };
const text = (o, where) => ['de', 'zh', 'en'].forEach(l => { if (!o || !o[l]) errors.push(`${where}: no ${l}`); });
for (const x of w.VSPACE_TOURS) {
  const all = [...x.stops, ...x.later], ids = all.map(s => s[0]);
  text(x.title, x.id); text(x.lead, x.id); x.ask.forEach(q => { text(q[0], x.id + ' ask'); text(q[1], x.id + ' ask'); });
  all.forEach(([id, tx], i) => {
    if (!info[id]) return errors.push(`${x.id}: unknown lesson ${id}`);
    text(tx, `${x.id} ${id}`);
    if (ids.indexOf(id) !== i) errors.push(`${x.id}: ${id} twice`);
    if ((info[id].level === 'D') !== (i >= x.stops.length)) errors.push(`${x.id}: ${id} is in the wrong part`);
    info[id].pre.forEach(p => { if (ids.indexOf(p) > i) errors.push(`${x.id}: ${id} comes before its prerequisite ${p}`); });
  });
  console.log(`${x.id}: ${x.stops.length} + ${x.later.length}, ${new Set(ids.filter(i => info[i]).map(i => info[i].sub)).size} subjects`);
}
console.log(errors.length ? errors.join('\n') : 'ok');
process.exitCode = errors.length ? 1 : 0;
