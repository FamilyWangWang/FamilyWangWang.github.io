/* vSpace – workshop page (werkstatt.html): list of the open challenges, or one challenge (?c=<id>&l=<level>).
   Texts: liste.js, rules: regeln.js, models and editors: sims.js (loaded only for a challenge).
   Results in localStorage cc.challenges = { '<id>.<level>': { w: best score, d: design } }, last designs in cc.challengeDraft. */
(function () {
  'use strict';
  const { I18N, Curriculum, Store, el } = window.CC, T = I18N.t, L = (de, zh, en) => ({ de, zh, en });
  const S = {
    title: L('Werkstatt', '挑战工坊', 'Workshop'),
    lede: L('Hier gibt es keinen vorgegebenen Weg. Du entwirfst selbst, testest und machst deinen Entwurf immer besser.', '这里没有规定的步骤。你自己设计、测试，再把设计越改越好。', 'There is no set path here. You design something yourself, test it and keep making it better.'),
    all: L('Alle Aufgaben', '全部挑战', 'All challenges'), test: L('Testen', '测试', 'Test'), run: L('Test läuft …', '正在测试……', 'Test running …'),
    rules: L('Regeln', '规则', 'Rules'), tips: L('Tipps', '提示', 'Tips'), tip: L('Tipp {n} zeigen', '看提示 {n}', 'Show tip {n}'), why: L('Warum gute Entwürfe so aussehen', '好的设计为什么是这样', 'Why good designs look like this'),
    more: L('Dazu passen diese Lektionen:', '相关的课：', 'Lessons that go with this:'), best: L('Dein bester Entwurf: {w}', '你的最好成绩：{w}', 'Your best design: {w}'), load: L('wieder laden', '重新载入', 'load it again'),
    record: L('Neuer Rekord!', '新纪录！', 'New record!'), bronze: L('geschafft', '完成就行', 'it works'), upto: L('höchstens {w}', '不超过 {w}', '{w} at most'),
    nextS: L('Für Silber: höchstens {w}.', '银牌：不超过 {w}。', 'For silver: {w} at most.'), nextG: L('Für Gold: höchstens {w}.', '金牌：不超过 {w}。', 'For gold: {w} at most.'), nextL: L('Weiter mit „{n}“ →', '继续“{n}” →', 'On to “{n}” →'),
    level: L('Aufgaben', '关卡', 'Levels'), ready: L('Bau etwas und drück auf „Testen“.', '先动手设计，再点“测试”。', 'Build something and press “Test”.')
  };
  const M = [null, { k: 'bronze', n: L('Bronze', '铜牌', 'Bronze') }, { k: 'silber', n: L('Silber', '银牌', 'Silver') }, { k: 'gold', n: L('Gold', '金牌', 'Gold') }];
  const main = document.getElementById('main'), page = document.getElementById('seite'), W = window.WERKSTATT, q = new URLSearchParams(location.search), C = W.find(c => c.id === q.get('c'));
  const rec = () => Store.get('challenges', {}), stufe = (lv, w) => (w <= lv.gold ? 3 : w <= lv.silber ? 2 : 1), medal = (c, i) => { const r = rec()[c.id + '.' + i]; return r ? stufe(c.levels[i], r.w) : 0; };
  const muenze = (m, big) => el('span', { class: 'coin' + (m ? ' is-' + M[m].k : '') + (big ? ' is-big' : ''), title: m ? T(M[m].n) : null, 'aria-label': m ? T(M[m].n) : null, role: m ? 'img' : null }), setz = (s, o) => T(s).replace(/\{(\w+)\}/g, (a, k) => (k in o ? o[k] : a));

  function liste() {
    document.title = T(S.title) + ' · vSpace'; main.innerHTML = '';
    main.append(el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) })),
      el('div', { class: 'work-list' }, ...W.map(c => { const a = el('a', { class: 'work-card', href: 'werkstatt.html?c=' + c.id }, el('strong', { text: T(c.name) }), el('span', { class: 'work-text', text: T(c.kurz) }), el('span', { class: 'work-coins' }, ...c.levels.map((_, i) => muenze(medal(c, i))))); a.style.setProperty('--c', c.farbe); return a; })));
  }

  async function aufgabe() {
    page.hidden = false; main.hidden = true; document.documentElement.style.setProperty('--field', C.farbe);
    const { baue, verbinde, fertig, MODELL } = await import(new URL("werkstatt/sims.js", document.baseURI).href), mod = MODELL[C.id], stage = document.getElementById('stage'), panel = document.getElementById('panel');
    let lv = Math.min(C.levels.length - 1, Math.max(0, +q.get('l') || 0)), ergebnis = null, timer = 0, lauf = 0, tipp = 0;
    const sim = baue({ mode: C.id, lv }), entwurf = () => { const o = {}; mod.keys.forEach(k => { o[k] = sim.state[k]; }); return JSON.parse(JSON.stringify(o)); }, start = JSON.stringify(entwurf());
    const key = () => C.id + '.' + lv, merke = () => { const d = Store.get('challengeDraft', {}); d[key()] = entwurf(); Store.set('challengeDraft', d); };
    const geaendert = () => { if (sim.state.lauf) return; clearTimeout(timer); timer = 0; merke(); if (ergebnis) { ergebnis = null; male(); } else testKnopf(); };
    function testKnopf() { const b = document.getElementById('work-test'); if (b) { b.disabled = !!timer; b.textContent = T(timer ? S.run : S.test); } }
    function wechsel(i) { clearTimeout(timer); timer = 0; lv = i; ergebnis = null; tipp = 0; const d = Store.get('challengeDraft', {})[key()] || JSON.parse(start); sim.apply(Object.assign({ lv, lauf: 0 }, 'aus' in sim.state ? { aus: '', meld: '' } : {}, d)); history.replaceState(null, '', `werkstatt.html?c=${C.id}&l=${lv}`); male(); }
    function testen() {
      ergebnis = null; fertig(false); const r = mod.pruefe(sim.state); sim.apply(Object.assign({ lauf: ++lauf }, 'aus' in sim.state ? { aus: '', meld: '' } : {}));
      timer = setTimeout(() => { timer = 0; const a = rec(), alt = a[key()]; r.rekord = r.ok && (!alt || r.wert < alt.w); if (r.rekord) { a[key()] = { w: r.wert, d: entwurf() }; Store.set('challenges', a); CC.Log.add('w', key()); } ergebnis = r; fertig(true); male(); const f = panel.querySelector('.feedback'); if (f && f.scrollIntoViewIfNeeded) f.scrollIntoViewIfNeeded(false); }, mod.dauer(sim.state) * 1000); male();
    }
    function melde(r) {
      const n = I18N.num, z = C.levels[lv];
      if (!r.ok) { const g = r.grund === 'bricht' ? (r.druck ? 'druck' : 'zug') : r.grund; return el('div', { class: 'feedback is-bad', role: 'status' }, setz(C.grund[g], { stab: r.stab, p: r.stab ? Math.round(Math.abs(r.last[r.stab]) * 100) : '', i: r.i ? n(r.i, Number.isInteger(r.i) ? 0 : 2) : '', z: C.id === 'rad' ? [12, 60][lv] : n([9.4, 12.5][lv] || 0, 1), k: r.wo, a: r.st ? n(r.st[Math.max(0, r.wo - 1)].a, 2) : '', v: r.v ? n(r.v, 1) : '', n: r.L && r.L.length ? r.L.length - 1 : '', ...(C.werte ? C.werte(r) : {}) })); }
      const m = stufe(z, r.wert), box = el('div', { class: 'feedback is-ok work-win', role: 'status' }, muenze(m, true), el('div', {}, el('strong', { text: `${T(M[m].n)}: ${C.einheit(r.wert)}` + (r.rekord ? ' · ' + T(S.record) : '') }), el('p', { text: setz(C.gut, { ref: C.einheit(1.689), v: r.v ? n(r.v, 1) : '', ...(C.werte ? C.werte(r) : {}) }) }), m < 3 ? el('p', { text: setz(m === 1 ? S.nextS : S.nextG, { w: C.einheit(m === 1 ? z.silber : z.gold) }) }) : null)); return box;
    }
    function male() {
      const z = C.levels[lv], b = rec()[key()], m = medal(C, lv); document.title = T(C.name) + ' · ' + T(S.title) + ' · vSpace';
      const cr = document.getElementById('lesson-crumbs'); cr.innerHTML = ''; cr.append(el('a', { href: 'werkstatt.html', text: '← ' + T(S.all) })); document.getElementById('lesson-title').textContent = T(C.name);
      const offen = panel.querySelector('.work-rules') ? panel.querySelector('.work-rules').open : !b; panel.innerHTML = '';
      panel.append(el('div', { class: 'work-levels', role: 'group', 'aria-label': T(S.level) }, ...C.levels.map((x, i) => el('button', { type: 'button', 'aria-pressed': String(i === lv), onclick: () => i !== lv && wechsel(i) }, muenze(medal(C, i)), el('span', { text: T(x.name) })))),
        el('p', { class: 'work-task', text: T(z.auftrag) }),
        el('details', { class: 'work-rules', open: offen }, el('summary', { text: T(S.rules) }), el('ul', {}, ...C.regeln.map(r => el('li', { text: T(r) })))),
        el('table', { class: 'work-goals' }, ...[[3, setz(S.upto, { w: C.einheit(z.gold) })], [2, setz(S.upto, { w: C.einheit(z.silber) })], [1, T(S.bronze)]].map(([k, t]) => el('tr', { class: m === k ? 'is-mine' : null }, el('td', {}, muenze(k)), el('th', { scope: 'row', text: T(M[k].n) }), el('td', { text: (k > 1 && C.wertname ? T(C.wertname) + ' ' : '') + t })))),
        el('button', { type: 'button', id: 'work-test', class: 'btn btn-primary', onclick: testen }),
        ergebnis ? melde(ergebnis) : el('p', { class: 'work-ready', text: T(timer ? S.run : S.ready) }));
      if (b) panel.append(el('p', { class: 'work-best' }, setz(S.best, { w: C.einheit(b.w) }) + ' · ', el('button', { type: 'button', class: 'link-btn', text: T(S.load), onclick: () => { sim.apply(Object.assign({ lauf: 0 }, JSON.parse(JSON.stringify(b.d)))); ergebnis = null; clearTimeout(timer); timer = 0; merke(); male(); } })));
      if (ergebnis && ergebnis.ok && lv + 1 < C.levels.length) panel.append(el('button', { type: 'button', class: 'btn', text: setz(S.nextL, { n: T(C.levels[lv + 1].name) }), onclick: () => wechsel(lv + 1) }));
      const tips = el('div', { class: 'work-tips' }, ...C.tipps.slice(0, tipp).map((t, i) => el('p', {}, el('b', { text: `${i + 1}. ` }), T(t)))); if (tipp < C.tipps.length) tips.append(el('button', { type: 'button', class: 'link-btn', text: setz(S.tip, { n: tipp + 1 }), onclick: () => { tipp++; male(); } })); panel.append(tips);
      if (m >= 2) panel.append(el('details', { class: 'work-rules' }, el('summary', { text: T(S.why) }), el('p', { text: T(C.warum) })));
      panel.append(el('p', { class: 'work-more' }, T(S.more), ...C.mehr.map(id => Curriculum.find(id)).filter(Boolean).map(x => el('a', { href: Curriculum.lessonUrl(x.lesson.id), text: T(x.lesson.title) })))); testKnopf();
    }
    sim.mount(stage, document.getElementById('sim-controls'), { changed: geaendert }); stage.querySelector('.stage-foot').classList.add('is-wide'); verbinde(sim, geaendert);
    if (window.MutationObserver) { const fit = () => stage.querySelectorAll('.schematic svg').forEach(s => CC.keepInside(s)); new MutationObserver(fit).observe(stage, { childList: true, subtree: true }); fit(); }
    window.__werk = { sim, testen, wechsel, get ergebnis() { return ergebnis; } }; // debugging aid
    I18N.onChange(() => { sim.relabel(); male(); }); wechsel(lv);
  }

  I18N.mountSwitcher(document.getElementById('lang')); CC.mountSubjects(document.getElementById('subjects'), null); I18N.apply();
  if (C) aufgabe(); else { liste(); I18N.onChange(liste); }
})();
