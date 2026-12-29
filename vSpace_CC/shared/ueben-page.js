/* vSpace – calculation practice (ueben.html; ?t=<type> starts a round of one type).
   Task types: uebung/aufgaben.js. State in localStorage cc.practice = { type: [tasks, right at once, streak, level] };
   streak > 0: right in a row, < 0: wrong in a row. Three right → next level, three wrong → one level back. */
(function () {
  'use strict';
  const { I18N, Curriculum, Store, Log, el } = window.CC, A = window.VSPACE_UEBUNG, T = I18N.t, R = I18N.rich, U = I18N.ui, L = (de, zh, en) => ({ de, zh, en });
  const S = {
    title: L('Rechnen üben', '计算练习', 'Calculation practice'),
    lede: L('Hier rechnest du selbst und tippst das Ergebnis ein. Die Zahlen sind jedes Mal neu. Zettel und Stift helfen, ein Taschenrechner ist erlaubt.', '这里要自己算，再输入结果。每次的数字都不一样。准备好纸和笔，也可以用计算器。', 'Here you work things out yourself and type in the result. The numbers are new every time. Paper and pencil help, a calculator is allowed.'),
    mix: L('10 Aufgaben gemischt', '混合做 10 题', '10 mixed tasks'), mixP: L('Was noch nicht sitzt, kommt öfter dran.', '还不熟的题型会多出几次。', 'What you do not know well yet comes up more often.'),
    n: L('gerechnete Aufgaben', '做过的题', 'tasks done'), ok: L('sofort richtig', '一次就对', 'right at once'),
    level: L('Stufe {n}', '第 {n} 级', 'Level {n}'), go: L('5 Aufgaben, Stufe {n}: {t}', '5 题，第 {n} 级：{t}', '5 tasks, level {n}: {t}'), rate: L('{a} von {b}', '{b} 题对 {a} 题', '{a} of {b}'), year: L('Klasse {g}', '{g} 年级', 'Year {g}'),
    levels: L('Die Zahlen 1, 2, 3 sind die Stufen. Deine Stufe ist dunkel markiert. Nach drei richtigen Aufgaben hintereinander geht es eine Stufe weiter.', '数字 1、2、3 是难度级别，深色的是你现在的级别。连续三题一次做对，就升一级。', 'The numbers 1, 2, 3 are the levels. Your level is marked dark. After three right tasks in a row you move up one level.'),
    count: L('Aufgabe {i} von {n}', '第 {i} 题，共 {n} 题', 'Task {i} of {n}'), check: L('Prüfen', '检查', 'Check'), hint: L('Tipp', '提示', 'Hint'), hint2: L('Noch ein Tipp', '再看一个提示', 'Another hint'), sol: L('Lösung zeigen', '看解法', 'Show the solution'),
    none: L('Tippe eine Zahl ein, zum Beispiel {x}.', '请输入一个数，例如 {x}。', 'Type in a number, for example {x}.'), wrong: L('Das stimmt noch nicht.', '还不对。', 'Not right yet.'), part: L('Ein Teil stimmt schon. Schau dir das rot markierte Feld noch einmal an.', '已经对了一部分，再看看标红的那一格。', 'Part of it is right. Look at the field marked red again.'), again: L('Rechne noch einmal nach oder hol dir einen Tipp.', '再算一遍，或者看一个提示。', 'Work it out again or get a hint.'),
    way: L('So geht der Rechenweg:', '解题步骤：', 'This is the way to do it:'), up: L('Drei in Folge: Du rechnest jetzt auf Stufe {n}.', '连对三题：升到第 {n} 级。', 'Three in a row: you are now on level {n}.'), down: L('Die nächste Aufgabe ist wieder etwas leichter (Stufe {n}).', '下一题会容易一点（第 {n} 级）。', 'The next task is a bit easier again (level {n}).'),
    lesson: L('Im 3D-Labor ansehen:', '到 3D 实验室看看：', 'See it in the 3D lab:'), next: L('Weiter', '下一题', 'Next'), show: L('Ergebnis zeigen', '看结果', 'Show the result'), stop: L('Runde beenden', '结束这一轮', 'End the round'),
    result: L('{a} von {n} sofort richtig', '{n} 题中有 {a} 题一次就对', '{a} of {n} right at once'), great: L('Alles sofort richtig – stark!', '全部一次做对，真棒！', 'All right at once – great!'), look: L('Hier lohnt sich noch etwas Übung:', '这些还值得多练练：', 'These are worth a bit more practice:'),
    more: L('Noch eine Runde', '再来一轮', 'Another round'), back: L('Alle Aufgabentypen', '全部题型', 'All types of task')
  };
  const fill = (s, o) => T(s).replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m)), line = o => R(o).replace(/^<p>|<\/p>$/g, '');
  const main = document.getElementById('main'), state = id => Store.get('practice', {})[id] || [0, 0, 0, 1], type = id => A.types.find(t => t.id === id);
  let view = setup, r = null;

  // ---------- choose ----------
  function setup() {
    view = setup; r = null; document.title = T(S.title) + ' · vSpace'; main.innerHTML = '';
    const all = Object.values(Store.get('practice', {})), n = all.reduce((s, x) => s + x[0], 0), ok = all.reduce((s, x) => s + x[1], 0), stat = (v, l) => el('div', { class: 'stat' }, el('b', { text: v }), el('span', { text: T(l) }));
    main.append(el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) }), n ? el('div', { class: 'stats' }, stat(String(n), S.n), stat(Math.round(ok / n * 100) + ' %', S.ok)) : null),
      el('button', { type: 'button', class: 'btn btn-primary review-go', text: T(S.mix) + ' →', onclick: () => start(null) }), el('p', { class: 'path-note', style: 'margin:10px 0 0', text: T(S.mixP) }));
    [...new Set(A.types.map(t => t.subject))].forEach(sub => {
      const s = Curriculum.subjects().find(x => x.id === sub);
      main.append(el('section', { class: 'calc-group' }, el('h2', { text: T(s.name) }), el('div', {}, ...A.types.filter(t => t.subject === sub).map(t => {
        const p = state(t.id);
        return el('div', { class: 'calc-row' }, el('div', {}, el('strong', { text: T(t.title) }), el('small', { text: T(t.short) + ' · ' + fill(S.year, { g: t.grade }) })), el('span', { class: 'calc-rate', text: p[0] ? fill(S.rate, { a: p[1], b: p[0] }) : '' }),
          el('div', { class: 'calc-levels' }, ...[1, 2, 3].map(lv => el('button', { type: 'button', class: lv === p[3] ? 'is-mine' : '', text: String(lv), title: fill(S.level, { n: lv }), 'aria-label': fill(S.go, { n: lv, t: T(t.title) }), onclick: () => start(t.id, lv) }))));
      }))));
    });
    main.append(el('p', { class: 'path-note', text: T(S.levels) }));
  }
  /** ten types for a mixed round: weak and new ones have a larger chance, no type twice in a row */
  function mixed() {
    const out = []; while (out.length < 10) {
      const w = A.types.map(t => { const p = state(t.id); return out[out.length - 1] === t.id ? 0 : (p[0] ? 1 + 3 * (1 - p[1] / p[0]) : 2) / (1 + 2 * out.filter(x => x === t.id).length); });
      let x = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && (x -= w[i]) > 0) i++; if (w[i]) out.push(A.types[i].id);
    }
    return out;
  }
  function start(id, lv) {
    if (id && lv) { const all = Store.get('practice', {}), p = state(id); if (p[3] !== lv) { all[id] = [p[0], p[1], 0, lv]; Store.set('practice', all); } }
    r = { id, list: id ? Array(5).fill(id) : mixed(), i: 0, right: 0, wrong: [], seen: new Set() }; task(); window.scrollTo({ top: 0 });
  }
  function task() {
    const id = r.list[r.i], lv = state(id)[3]; let k, n = 0; do k = A.make(id, lv); while (r.seen.has(id + k.q.de + (k.svg ? k.svg.de : '')) && ++n < 30);
    r.seen.add(id + k.q.de + (k.svg ? k.svg.de : '')); Object.assign(r, { k, lv, typed: k.fields.map(() => ''), marks: [], tries: 0, hints: 0, done: false, msg: null, move: null }); ask(true);
  }

  // ---------- one task ----------
  function ask(first) {
    view = () => ask(); const k = r.k, t = type(k.type), x = Curriculum.find(t.lessons[0]), nSteps = k.steps.length; main.innerHTML = '';
    const inputs = k.fields.map((f, i) => { const lab = f.label ? (typeof f.label === 'string' ? f.label : T(f.label)) : '='; return el('label', { class: 'calc-field' }, el('span', { text: lab }), el('input', { type: 'text', inputmode: t.minus ? 'text' : 'decimal', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: 16, value: r.typed[i], readonly: r.done || r.marks[i] === true ? '' : null, 'aria-invalid': r.marks[i] === false ? 'true' : null, class: r.marks[i] === true ? 'is-right' : r.marks[i] === false ? 'is-wrong' : '', oninput: e => { r.typed[i] = e.target.value; } }), f.unit ? el('span', { text: f.unit }) : null); });
    const foot = el('div', { class: 'review-foot', role: 'status' });
    if (r.msg) foot.append(el('div', { class: 'feedback ' + r.msg[0], html: r.msg[1]() }));
    const steps = r.done ? nSteps : r.hints; if (steps) foot.append(r.done ? el('p', { class: 'review-from', text: T(S.way) }) : null || '', el('ol', { class: 'calc-steps' }, ...k.steps.slice(0, steps).map(s => el('li', { html: line(s) }))));
    if (r.done) { if (r.move) foot.append(el('div', { class: 'feedback is-info', text: fill(r.move[0], { n: r.move[1] }) })); foot.append(el('div', { class: 'calc-links' }, el('span', { class: 'review-from', text: T(S.lesson) }), ...t.lessons.map(id => el('a', { href: Curriculum.lessonUrl(id), target: '_blank', rel: 'noopener', text: T(Curriculum.find(id).lesson.title) })))); }
    const form = el('form', { class: 'calc-form', onsubmit: e => { e.preventDefault(); if (r.done) next(); else pruefe(); } }, ...inputs, r.done ? null : el('button', { type: 'submit', class: 'btn btn-primary', text: T(S.check) }));
    const card = el('section', { class: 'card review-card' }, el('div', { class: 'step-head' }, el('span', { class: 'review-field' }, el('i', { 'aria-hidden': 'true' }), `${T(t.title)} · ${fill(S.level, { n: r.lv })}`), el('span', { class: 'step-count', text: fill(S.count, { i: r.i + 1, n: r.list.length }) })),
      el('div', { class: 'path-bar', 'aria-hidden': 'true' }, el('i', { style: `width:${(r.i + (r.done ? 1 : 0)) / r.list.length * 100}%` })), el('div', { class: 'prose review-q', html: R(k.q) }), k.svg ? el('div', { class: 'calc-svg', html: T(k.svg) }) : null, form, foot,
      el('div', { class: 'review-nav' }, el('button', { type: 'button', class: 'link-btn', text: T(S.stop), onclick: () => (r.i || r.done ? finish() : setup()) }),
        r.done ? el('button', { type: 'button', class: 'btn btn-primary', id: 'calc-next', text: T(r.i + 1 < r.list.length ? S.next : S.show) + ' →', onclick: next }) : el('button', { type: 'button', class: 'btn', text: T(r.hints >= nSteps - 1 ? S.sol : r.hints ? S.hint2 : S.hint), onclick: tipp })));
    card.style.setProperty('--c', x.field.color); main.append(card);
    if (r.done) document.getElementById('calc-next').focus({ preventScroll: true });
    else { const f = [...main.querySelectorAll('.calc-field input')].find((e, i) => r.marks[i] !== true); if (f && !(first && matchMedia('(pointer: coarse)').matches)) { f.focus({ preventScroll: true }); if (f.value) f.select(); } }
  }
  function pruefe() {
    const k = r.k, res = k.fields.map((f, i) => A.check(f, r.typed[i])), leer = res.findIndex(x => x.none);
    if (leer >= 0) { r.marks = r.marks.map(m => m === true); r.marks[leer] = false; r.msg = ['is-info', () => fill(S.none, { x: A.fmt(type(k.type).minus ? -2.5 : 12.5, I18N.lang) })]; return ask(); }
    r.marks = res.map(x => x.ok);
    if (r.marks.every(Boolean)) return ende(!r.tries && !r.hints);
    r.tries++; const trap = res.find(x => x.trap), teil = r.marks.some(Boolean); r.msg = ['is-bad', () => `<strong>${T(S.wrong)}</strong> ` + (trap ? line(trap.trap) : T(teil ? S.part : S.again))];
    if (r.tries >= 2 && r.hints < k.steps.length - 1) r.hints++;            // the second wrong try opens a hint
    ask();
  }
  function tipp() { if (r.hints < r.k.steps.length - 1) { r.hints++; ask(); } else { r.marks = []; ende(false, true); } }
  /** the task is over: ok = right at the first try without a hint */
  function ende(ok, shown) {
    const id = r.k.type, all = Store.get('practice', {}), p = state(id).slice(); p[0]++; if (ok) p[1]++; p[2] = ok ? Math.max(0, p[2]) + 1 : Math.min(0, p[2]) - 1;
    if (p[2] >= 3 && p[3] < 3) { p[3]++; p[2] = 0; r.move = [S.up, p[3]]; } else if (p[2] <= -3 && p[3] > 1) { p[3]--; p[2] = 0; r.move = [S.down, p[3]]; } p[2] = Math.max(-9, Math.min(9, p[2]));
    all[id] = p; Store.set('practice', all); Log.add('u', id, ok); if (ok) r.right++; else r.wrong.push(id);
    r.done = true; r.msg = shown ? null : ['is-ok', () => `<strong>${U('correct')}</strong>`]; ask();
  }
  function next() { r.i++; if (r.i >= r.list.length) return finish(); task(); window.scrollTo({ top: 0 }); }

  function finish() {
    view = finish; const n = r.i + (r.done && r.i < r.list.length ? 1 : 0), id = r.id; main.innerHTML = '';
    main.append(el('section', { class: 'card review-card' }, el('h1', { text: fill(S.result, { a: r.right, n }) }),
      r.wrong.length ? el('div', {}, el('p', { text: T(S.look) }), el('ul', { class: 'path-list' }, ...[...new Set(r.wrong)].map(w => { const t = type(w), a = el('a', { class: 'entry', href: Curriculum.lessonUrl(t.lessons[0]) }, el('span', { class: 'entry-name', text: `${T(t.title)}: ${T(Curriculum.find(t.lessons[0]).lesson.title)}` }), el('span', { class: 'entry-code', text: t.lessons[0] })); a.style.setProperty('--c', Curriculum.find(t.lessons[0]).field.color); return el('li', {}, a); }))) : el('p', { class: 'path-done', text: '★ ' + T(S.great) }),
      el('div', { class: 'review-nav' }, el('button', { type: 'button', class: 'link-btn', text: T(S.back), onclick: () => setup() }), el('button', { type: 'button', class: 'btn btn-primary', text: T(S.more) + ' →', onclick: () => start(id) }))));
    window.scrollTo({ top: 0 });
  }

  I18N.mountSwitcher(document.getElementById('lang')); CC.mountSubjects(document.getElementById('subjects'), null); I18N.apply(); I18N.onChange(() => view());
  const wish = new URLSearchParams(location.search).get('t'); if (type(wish)) start(wish); else setup();
  window.CC.Practice = { now: () => r };
})();
