/* vSpace – save the learning progress to a file and load it again (another device, new browser). Loaded after path.js.
   File: { app: 'vspace-cc', v: 1, date, data: { progress, review, challenges, challengeDraft, practice, log, versuche, wettbewerb, pathGrade } }.
   Loading never loses anything: merge(cur, add) keeps the better entry of both sides. */
(function () {
  'use strict';
  const { I18N, Store, Curriculum, el } = window.CC, T = I18N.t, L = (de, zh, en) => ({ de, zh, en });
  const S = {
    open: L('Fortschritt sichern oder übertragen', '备份或转移学习进度', 'Save or transfer progress'),
    title: L('Fortschritt sichern', '备份学习进度', 'Save your progress'),
    lede: L('Dein Fortschritt liegt nur in diesem Browser. Mit einer Datei kannst du ihn sichern und auf einem anderen Gerät weiterlernen. Es wird nichts ins Internet geschickt.', '你的学习进度只保存在这个浏览器里。存成文件就有了备份，也能换一台设备接着学。不会上传到网上。', 'Your progress is stored in this browser only. With a file you can back it up and carry on learning on another device. Nothing is sent to the internet.'),
    save: L('Sichern', '备份', 'Save'), now: L('Hier gespeichert: {s}.', '目前保存着：{s}。', 'Stored here: {s}.'),
    sum: L('erledigte Lektionen: {a} · geübte Fragen: {b} · gelöste Werkstatt-Aufgaben: {c}', '学完的课：{a} 节 · 练过的题：{b} 道 · 完成的挑战：{c} 个', 'finished lessons: {a} · practised questions: {b} · workshop challenges solved: {c}'),
    file: L('Datei speichern', '保存文件', 'Save file'), share: L('Teilen …', '分享……', 'Share …'),
    load: L('Laden', '载入', 'Load'), loadP: L('Wähle eine gesicherte Datei. Sie wird mit dem Fortschritt hier zusammengeführt, es geht nichts verloren.', '选择以前保存的文件。它会和这里的进度合并，不会丢失任何内容。', 'Choose a saved file. It is merged with the progress here, nothing gets lost.'),
    pick: L('Datei wählen', '选择文件', 'Choose file'), done: L('Geladen. Jetzt gespeichert: {s}.', '载入成功。现在保存着：{s}。', 'Loaded. Now stored: {s}.'),
    bad: L('Das ist keine Sicherungsdatei von vSpace. Es wurde nichts verändert.', '这不是 vSpace 的备份文件，没有做任何改动。', 'This is not a vSpace backup file. Nothing was changed.'), close: L('Schließen', '关闭', 'Close')
  };
  const obj = x => x && typeof x === 'object' && !Array.isArray(x), int = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
  const known = id => { const x = Curriculum.find(id); return !!(x && x.lesson.status === 'ready'); };
  /** keep only what this site could have written itself */
  function clean(d) {
    const o = { progress: {}, review: {}, challenges: {}, challengeDraft: {}, practice: {}, log: {}, versuche: {}, wettbewerb: { a: {}, o: {}, f: {} } };
    if (obj(d.progress)) for (const id in d.progress) { const p = d.progress[id]; if (!known(id) || !obj(p)) continue; const q = {}; if (int(p.step, 0, 60)) q.step = p.step; if (int(p.max, 0, 60)) q.max = p.max; if (p.done === true) q.done = true; if (p.deepSeen === true) q.deepSeen = true; if (typeof p.doneAt === 'number' || (typeof p.doneAt === 'string' && p.doneAt.length < 40)) q.doneAt = p.doneAt; o.progress[id] = q; }
    if (obj(d.review)) for (const k in d.review) { const r = d.review[k]; if (/^[A-Z]{1,2}-[A-D]\d\d\.[qd]\d+$/.test(k) && known(k.split('.')[0]) && Array.isArray(r) && r.length === 4 && int(r[0], 0, 5) && int(r[1], 0, 1e5) && int(r[2], 0, 1e6) && int(r[3], 0, 1e6)) o.review[k] = r; }
    const flat = x => obj(x) && Object.values(x).every(v => ['string', 'number', 'boolean'].includes(typeof v) || (obj(v) && Object.entries(v).every(([k, w]) => /^[ORU]\d-[ORU]\d$/.test(k) && int(w, 1, 3))) || (Array.isArray(v) && v.every(w => typeof w === 'number')));
    if (obj(d.challenges)) for (const k in d.challenges) { const c = d.challenges[k]; if (/^[a-z]+\.\d$/.test(k) && obj(c) && typeof c.w === 'number' && c.w > 0 && flat(c.d)) o.challenges[k] = { w: c.w, d: c.d }; }
    if (obj(d.challengeDraft)) for (const k in d.challengeDraft) if (/^[a-z]+\.\d$/.test(k) && flat(d.challengeDraft[k])) o.challengeDraft[k] = d.challengeDraft[k];
    const pair = r => Array.isArray(r) && r.length === 2 && int(r[0], 1, 1e5) && int(r[1], 0, r[0]), typ = /^[a-z]{2,12}$/, map = (m, good) => (obj(m) ? Object.fromEntries(Object.entries(m).filter(([k, r]) => good(k) && pair(r))) : {});
    if (obj(d.practice)) for (const k in d.practice) { const r = d.practice[k]; if (typ.test(k) && Array.isArray(r) && r.length === 4 && int(r[0], 0, 1e6) && int(r[1], 0, r[0]) && int(r[2], -9, 9) && int(r[3], 1, 3)) o.practice[k] = r; }
    if (obj(d.log)) for (const t in d.log) {
      const x = d.log[t], y = {}; if (!/^\d{5}$/.test(t) || !obj(x)) continue;
      const list = (a, good) => (Array.isArray(a) ? a.filter(v => typeof v === 'string' && good(v)) : []), l = list(x.l, known), w = list(x.w, v => /^[a-z]+\.\d$/.test(v)), h = list(x.h, v => typ.test(v)), q = map(x.q, known), r = map(x.r, known), u = map(x.u, k => typ.test(k));
      if (l.length) y.l = l; if (w.length) y.w = w; if (h.length) y.h = h; Object.entries({ q, r, u }).forEach(([k, m]) => { if (Object.keys(m).length) y[k] = m; }); if (Object.keys(y).length) o.log[t] = y;
    }
    if (obj(d.versuche)) for (const k in d.versuche) {
      const x = d.versuche[k], y = {}; if (!typ.test(k) || !obj(x)) continue; if (int(x.f, 0, 5)) y.f = x.f; if (x.e === 1) y.e = 1;
      if (Array.isArray(x.r) && x.r.length < 20 && x.r.every(z => Array.isArray(z) && z.length < 20 && z.every(s => typeof s === 'string' && s.length < 12))) y.r = x.r; if (Object.keys(y).length) o.versuche[k] = y;
    }
    if (obj(d.wettbewerb) && obj(d.wettbewerb.a)) for (const k in d.wettbewerb.a) {   // finished practice papers; a running one stays on its device
      const x = d.wettbewerb.a[k]; if (!/^[A-Z]$/.test(k) || !obj(x) || !int(x.n, 0, 24) || !int(x.best, x.n, 24) || !int(x.z, 1, 1e4) || !int(x.m, 1, 45) || !/^\d{4}-\d\d-\d\d$/.test(x.d) || !Array.isArray(x.r) || ![15, 24].includes(x.r.length) || x.best > x.r.length || !x.r.every(v => v === null || int(v, 0, 3))) continue;
      o.wettbewerb.a[k] = { n: x.n, best: x.best, z: x.z, m: x.m, d: x.d, r: x.r };
    }
    if (obj(d.wettbewerb) && obj(d.wettbewerb.f)) for (const k in d.wettbewerb.f) {   // proofs with a mistake: tries, found
      const x = d.wettbewerb.f[k]; if (!/^[a-z]$/.test(k) || !obj(x) || !int(x.n, 1, 99)) continue;
      o.wettbewerb.f[k] = Object.assign({ n: x.n }, x.ok === 1 ? { ok: 1 } : {});
    }
    if (obj(d.wettbewerb) && obj(d.wettbewerb.o)) for (const k in d.wettbewerb.o) {   // open tasks: hints opened, solution opened, scoring list
      const x = d.wettbewerb.o[k]; if (!/^\d$/.test(k) || !Array.isArray(x) || x.length !== 3 || !x.every(obj)) continue;
      o.wettbewerb.o[k] = x.map(v => Object.assign({}, int(v.h, 0, 9) ? { h: v.h } : {}, v.z === 1 ? { z: 1 } : {}, Array.isArray(v.p) && v.p.length < 12 && v.p.every(w => int(w, 0, 1)) ? { p: v.p } : {}));
    }
    if (int(d.pathGrade, 5, 13)) o.pathGrade = d.pathGrade; return o;
  }
  /** both sides joined: finished stays finished, the further step, the question practised more often, the better design */
  function merge(a, b) {
    const o = JSON.parse(JSON.stringify(a));
    for (const id in b.progress) { const p = o.progress[id] || {}, q = b.progress[id]; o.progress[id] = Object.assign({}, p, (q.max || 0) > (p.max || 0) ? { step: q.step || 0, max: q.max } : {}, p.done || q.done ? { done: true } : {}, p.deepSeen || q.deepSeen ? { deepSeen: true } : {}, !p.doneAt && q.doneAt ? { doneAt: q.doneAt } : {}); }
    for (const k in b.review) if (!o.review[k] || b.review[k][2] > o.review[k][2]) o.review[k] = b.review[k];
    for (const k in b.challenges) if (!o.challenges[k] || b.challenges[k].w < o.challenges[k].w) o.challenges[k] = b.challenges[k];
    o.practice = o.practice || {}; for (const k in b.practice || {}) if (!o.practice[k] || b.practice[k][0] > o.practice[k][0]) o.practice[k] = b.practice[k];
    o.log = o.log || {}; for (const t in b.log || {}) {                 // same day on both sides: the larger count, so loading a file twice changes nothing
      const x = o.log[t] = o.log[t] || {}, y = b.log[t];
      ['l', 'w', 'h'].forEach(k => { if (y[k]) x[k] = [...new Set([...(x[k] || []), ...y[k]])]; });
      ['q', 'r', 'u'].forEach(k => { for (const i in y[k] || {}) { x[k] = x[k] || {}; if (!x[k][i] || y[k][i][0] > x[k][i][0]) x[k][i] = y[k][i]; } });
    }
    const voll = v => (v && v.r ? v.r.flat().filter(Boolean).length : 0) + (v && v.e ? 1000 : 0); o.versuche = o.versuche || {};   // the table with more values
    for (const k in b.versuche || {}) if (!o.versuche[k] || voll(b.versuche[k]) > voll(o.versuche[k])) o.versuche[k] = b.versuche[k];
    o.wettbewerb = { a: Object.assign({}, (o.wettbewerb || {}).a), o: Object.assign({}, (o.wettbewerb || {}).o), f: Object.assign({}, (o.wettbewerb || {}).f) }; for (const k in (b.wettbewerb || {}).f || {}) { const x = o.wettbewerb.f[k], y = b.wettbewerb.f[k]; if (!x || (y.ok && !x.ok)) o.wettbewerb.f[k] = y; } for (const k in (b.wettbewerb || {}).a || {}) { const x = o.wettbewerb.a[k], y = b.wettbewerb.a[k]; if (!x || y.z > x.z) o.wettbewerb.a[k] = Object.assign({}, y, { best: Math.max(y.best, x ? x.best : 0) }); else x.best = Math.max(x.best, y.best); }
    const weit = r => r.reduce((m, v) => m + (v.z ? 100 : 0) + (v.h || 0) + (v.p || []).reduce((c, w) => c + 10 * w, 0), 0); for (const k in (b.wettbewerb || {}).o || {}) if (!o.wettbewerb.o[k] || weit(b.wettbewerb.o[k]) > weit(o.wettbewerb.o[k])) o.wettbewerb.o[k] = b.wettbewerb.o[k];
    o.challengeDraft = Object.assign({}, b.challengeDraft, o.challengeDraft); if (o.pathGrade == null && b.pathGrade) o.pathGrade = b.pathGrade; return o;
  }
  const read = () => { const o = { pathGrade: Store.get('pathGrade', null) }; ['progress', 'review', 'challenges', 'challengeDraft', 'practice', 'log', 'versuche', 'wettbewerb'].forEach(k => { o[k] = Store.get(k, {}); }); return o; };
  const write = o => ['progress', 'review', 'challenges', 'challengeDraft', 'practice', 'log', 'versuche', 'pathGrade'].forEach(k => { if (o[k] != null) Store.set(k, o[k]); }) || Store.set('wettbewerb', { run: Store.get('wettbewerb', {}).run || null, a: (o.wettbewerb || {}).a || {}, o: (o.wettbewerb || {}).o || {}, f: (o.wettbewerb || {}).f || {} });
  const summary = o => T(S.sum).replace('{a}', Object.values(o.progress).filter(p => p.done).length).replace('{b}', Object.keys(o.review).length).replace('{c}', Object.keys(o.challenges).length);
  const pack = () => JSON.stringify({ app: 'vspace-cc', v: 1, date: new Date().toISOString().slice(0, 10), data: read() });
  /** text of a file → summary, or null if it is not a backup */
  function unpack(text) { let f; try { f = JSON.parse(text); } catch (e) { return null; } if (!obj(f) || f.app !== 'vspace-cc' || !obj(f.data)) return null; const o = merge(read(), clean(f.data)); write(o); return summary(o); }
  function dialog(changed) {
    const name = `vSpace-${new Date().toISOString().slice(0, 10)}.json`, d = el('dialog', { class: 'backup', 'aria-label': T(S.title) }), msg = el('div', { role: 'status' }), datei = () => new File([pack()], name, { type: 'application/json' });
    const now = el('p', { text: T(S.now).replace('{s}', summary(read())) }), save = el('button', { type: 'button', class: 'btn btn-primary', text: T(S.file), onclick: () => { const u = URL.createObjectURL(datei()), a = el('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); } });
    let teilen = null; try { if (navigator.canShare && navigator.canShare({ files: [datei()] })) teilen = el('button', { type: 'button', class: 'btn', text: T(S.share), onclick: () => navigator.share({ files: [datei()], title: 'vSpace' }).catch(() => {}) }); } catch (e) { /* no sharing here */ }
    const input = el('input', { type: 'file', accept: '.json,application/json', onchange: async () => { const f = input.files[0]; if (!f) return; const s = f.size < 5e6 ? unpack(await f.text()) : null; msg.innerHTML = ''; msg.append(el('div', { class: 'feedback ' + (s ? 'is-ok' : 'is-bad'), text: s ? T(S.done).replace('{s}', s) : T(S.bad) })); input.value = ''; if (s) { now.textContent = T(S.now).replace('{s}', s); if (changed) changed(); } } });
    d.append(el('h2', { text: T(S.title) }), el('p', { text: T(S.lede) }), el('h3', { text: T(S.save) }), now, el('div', { class: 'backup-row' }, save, teilen), el('h3', { text: T(S.load) }), el('p', { text: T(S.loadP) }), el('div', { class: 'backup-row' }, el('label', { class: 'btn' }, input, T(S.pick))), msg, el('div', { class: 'backup-foot' }, el('button', { type: 'button', class: 'btn', text: T(S.close), onclick: () => d.close() })));
    d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal();
  }
  function mountButton(b, changed) { const t = () => { b.textContent = T(S.open); }; t(); I18N.onChange(t); b.addEventListener('click', () => dialog(changed)); return b; }
  window.CC.Backup = { mountButton, dialog, pack, unpack, merge, clean };
})();
