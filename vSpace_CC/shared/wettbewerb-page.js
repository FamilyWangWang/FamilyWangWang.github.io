/* vSpace – competition training (wettbewerb.html): the route with ticks, or one practice paper (?t=A) with a clock, points and explanations.
   Data: wettbewerb/daten.js. State in localStorage cc.wettbewerb = { run: { t, s (start in ms), r: [answers] } | null, a: { A: { n (points), best, z (times taken), m (minutes), d (date), r: [answers] } } }. */
(function () {
  'use strict';
  const { I18N, Curriculum, Progress, Store, el } = window.CC, W = window.VSPACE_WETTBEWERB, H = window.VSPACE_ZUHAUSE, T = I18N.t, R = I18N.rich, L = (de, zh, en) => ({ de, zh, en });
  const S = {
    title: L('Wettbewerb: das Training', '竞赛准备', 'Competition training'),
    lede: L('Ein Weg in sechs Etappen für Wettbewerbe wie die Internationale JuniorScienceOlympiade (IJSO). Erst im 3D-Labor üben, dann mit echten Dingen messen, dann unter Zeitdruck rechnen.', '为国际初中科学奥林匹克（IJSO）这类竞赛准备的六个阶段。先在 3D 实验室练习，再动手实测，最后限时答题。', 'A route in six stages for competitions such as the International Junior Science Olympiad (IJSO). First practise in the 3D lab, then measure with real things, then calculate against the clock.'),
    count: L('{a} von {b} Schritten erledigt', '已完成 {a} / {b} 步', '{a} of {b} steps done'), start: L('Los geht’s', '开始', 'Start'), next: L('Nächster Schritt', '下一步', 'Next step'), all: L('Alle Schritte geschafft!', '全部步骤都完成了！', 'All steps done!'),
    stage: L('Etappe {n}', '第 {n} 阶段', 'Stage {n}'), method: L('Handwerkszeug', '方法', 'Method'), lab: L('3D-Labor', '3D 实验', '3D lab'), home: L('Zu Hause messen', '在家实测', 'Measure at home'), know: L('Fehlt dir etwas? Hier nachlesen', '有不懂的？在这里补', 'Something missing? Read up here'),
    tests: L('Drei Probetests', '三套模拟测验', 'Three practice papers'), testsP: L('Je 24 Fragen in 45 Minuten: 8 aus der Physik, 8 aus der Chemie, 8 aus der Biologie. Immer ist genau eine Antwort richtig. Leg dir Papier, Stift und einen einfachen Taschenrechner bereit.', '每套 24 题，45 分钟：物理、化学、生物各 8 题。每题只有一个正确答案。请准备纸、笔和普通计算器。', '24 questions in 45 minutes each: 8 from physics, 8 from chemistry, 8 from biology. Exactly one answer is always right. Have paper, a pen and a simple calculator ready.'),
    best: L('Bestes Ergebnis: {n} von 24', '最好成绩：24 题对 {n} 题', 'Best result: {n} of 24'), never: L('noch nicht versucht', '还没做过', 'not tried yet'), running: L('läuft gerade', '正在进行', 'running now'),
    tips: L('So arbeitest du unter Zeitdruck', '限时答题的方法', 'How to work against the clock'),
    real: L('Echte Aufgaben', '真题', 'Real tasks'), realP: L('Alle Fragen und Versuche hier sind selbst ausgedacht. Die Originalaufgaben früherer Jahre findest du bei den Veranstaltern. Dort stehen auch die aktuellen Regeln, Altersgrenzen und Termine.', '这里的题目和实验都是自己编的。历年真题请到主办方网站查看，那里也有最新的规则、年龄限制和日期。', 'All questions and experiments here are our own. You find the original tasks of earlier years with the organisers. The current rules, age limits and dates are there too.'),
    back: L('← Zum Training', '← 返回训练', '← Back to the training'), rules: L('Wenn du startest, läuft die Uhr. Du kannst Fragen überspringen und Antworten ändern. Schließt du die Seite, läuft die Zeit weiter. Eine falsche Antwort kostet hier nichts, also lass am Ende keine Frage offen.', '点击开始后就计时。可以跳过题目，也可以改答案。关闭页面，时间照样走。这里答错不扣分，所以最后不要留空。', 'When you start, the clock runs. You can skip questions and change answers. If you close the page, the time goes on. A wrong answer costs nothing here, so leave no question open at the end.'),
    go: L('Test starten', '开始测验', 'Start the paper'), again: L('Noch einmal versuchen', '再做一次', 'Try again'), hand: L('Abgeben', '交卷', 'Hand in'), open: L('Noch {n} Fragen offen. Trotzdem abgeben?', '还有 {n} 题没答。仍然交卷？', '{n} questions still open. Hand in all the same?'), yes: L('Ja, abgeben', '是，交卷', 'Yes, hand in'),
    left: L('Noch {m} min', '还剩 {m} 分钟', '{m} min left'), lastMin: L('Letzte Minute', '最后一分钟', 'Last minute'), given: L('{a} von 24 beantwortet', '已答 {a} / 24', '{a} of 24 answered'), other: L('Gerade läuft {t}. Gib ihn zuerst ab.', '{t} 正在进行，请先交卷。', '{t} is running. Hand it in first.'),
    res: L('{n} von 24 richtig', '24 题对 {n} 题', '{n} of 24 right'), time: L('Gebrauchte Zeit: {m} Minuten', '用时：{m} 分钟', 'Time used: {m} minutes'), up: L('Die Zeit war um, deine Antworten wurden gezählt.', '时间到了，已按你的答案计分。', 'Time was up, your answers were counted.'), of8: L('{n} von 8', '{n} / 8', '{n} of 8'),
    weak: L('Am meisten bringt dir jetzt {f}. Unten steht bei jeder Frage die passende Lektion.', '现在最值得加强的是{f}。下面每道题都附有对应的课。', 'What helps you most now is {f}. Below every question you find the matching lesson.'), top: L('Sehr stark. Nimm dir als Nächstes die Originalaufgaben vor.', '非常好。接下来可以做真题了。', 'Very strong. Take on the original tasks next.'),
    right: L('Richtig', '正确', 'Right'), wrong: L('Falsch', '错误', 'Wrong'), none: L('Nicht beantwortet', '没有作答', 'Not answered'), sol: L('Richtig ist: {t}', '正确答案：{t}', 'The right answer: {t}'), lesson: L('Lektion: {t}', '课程：{t}', 'Lesson: {t}'), q: L('Frage {n}', '第 {n} 题', 'Question {n}')
  };
  const FACH = { p: L('Physik', '物理', 'Physics'), c: L('Chemie', '化学', 'Chemistry'), b: L('Biologie', '生物', 'Biology') };
  const TIPS = [
    L('45 Minuten für 24 Fragen sind knapp zwei Minuten je Frage. Geh erst alle durch und löse die leichten.', '24 题 45 分钟，每题不到两分钟。先通读一遍，把容易的做完。', '45 minutes for 24 questions are just under two minutes each. First go through all of them and solve the easy ones.'),
    L('Schreib bei jeder Rechnung die Einheiten mit. Passt die Einheit am Ende nicht, stimmt der Weg nicht.', '每次计算都写上单位。最后单位不对，方法就错了。', 'Write the units in every calculation. If the unit does not fit at the end, the method is wrong.'),
    L('Überschlage zuerst. Oft bleibt danach nur eine Antwort übrig.', '先估算。常常估完就只剩一个可能的答案。', 'Estimate first. Often only one answer is left afterwards.'),
    L('Lies die Bedingungen genau: „ohne Reibung“, „gleiche Masse“, „im Dunkeln“. Dort steckt meist der Schlüssel.', '仔细读条件：“不计摩擦”“质量相同”“在暗处”。关键往往就在那里。', 'Read the conditions closely: “without friction”, “equal mass”, “in the dark”. The key is usually there.'),
    L('Beim Experimentieren zählt das Protokoll mit: Tabelle mit Einheiten, beschriftete Achsen, Fehlerquellen, ein klarer Satz als Ergebnis.', '实验部分，记录也计分：带单位的表格、标好的坐标轴、误差来源，以及一句明确的结论。', 'In the experimental part the record counts too: a table with units, labelled axes, sources of error, one clear sentence as the result.')
  ];
  const main = document.getElementById('main'), fill = (s, o) => T(s).replace(/\{(\w)\}/g, (m, k) => (k in o ? o[k] : m)), line = o => R(o).replace(/^<p>|<\/p>$/g, '');
  const lade = () => { const o = Store.get('wettbewerb', {}); return { run: o && o.run ? o.run : null, a: (o && o.a) || {} }; }, sichere = o => Store.set('wettbewerb', o);
  const paper = W.tests.find(t => t.id === new URLSearchParams(location.search).get('t')); let uhr = null, sicher = false, zeitUm = false;
  const daheim = () => Store.get('versuche', {}), LIMIT = W.minuten * 60000;
  const schritte = e => [...e.methode.map(id => ['m', id]), ...e.versuche.map(id => ['v', id]), ...e.zuhause.map(id => ['h', id]), ...(e.test ? [['t', e.test]] : [])];
  const fertig = ([k, id], st, hk) => (k === 't' ? !!st.a[id] : k === 'h' ? !!(hk[id] || {}).e : Progress.isDone(id));
  const ziel = ([k, id]) => (k === 't' ? 'wettbewerb.html?t=' + id : k === 'h' ? 'zuhause.html?v=' + id : Curriculum.lessonUrl(id));
  const name = ([k, id]) => T(k === 't' ? W.tests.find(t => t.id === id).titel : k === 'h' ? H.versuche.find(v => v.id === id).title : Curriculum.find(id).lesson.title);
  const art = ([k, id]) => (k === 't' ? T(L('24 Fragen, 45 Minuten', '24 题，45 分钟', '24 questions, 45 minutes')) : k === 'h' ? T(S.home) : k === 'm' ? T(S.method) : T(S.lab) + ' · ' + T(Curriculum.find(id).subject.name));

  /** A run whose time is over is counted with the answers saved so far. */
  function abrechnen(st, minuten) {
    const t = W.tests.find(x => x.id === st.run.t), r = st.run.r, n = W.punkte(t, r).n, alt = st.a[t.id] || {};
    st.a[t.id] = { n, best: Math.max(n, alt.best || 0), z: (alt.z || 0) + 1, m: Math.max(1, Math.min(W.minuten, Math.ceil(minuten))), d: new Date().toISOString().slice(0, 10), r }; st.run = null; sichere(st);
  }
  function pruefeZeit() { const st = lade(); if (!st.run) return st; if (!W.tests.some(t => t.id === st.run.t)) { st.run = null; sichere(st); return st; } if (Date.now() - st.run.s >= LIMIT) { zeitUm = st.run.t; abrechnen(st, W.minuten); } return st; }

  function uebersicht() {
    document.title = T(S.title) + ' · vSpace'; const st = pruefeZeit(), hk = daheim(), alle = W.etappen.flatMap(schritte), n = alle.filter(s => fertig(s, st, hk)).length, next = alle.find(s => !fertig(s, st, hk));
    const zeile = s => { const ok = fertig(s, st, hk); return el('li', { class: 'w-step' + (ok ? ' is-done' : '') + (s === naechst ? ' is-next' : '') }, el('span', { class: 'w-tick', 'aria-hidden': 'true', text: ok ? '✓' : '' }), el('a', { href: ziel(s) }, el('strong', { text: name(s) }), el('small', { text: art(s) + (ok ? ' · ✓' : '') }))); };
    let naechst = null; const etappe = e => { const ss = schritte(e), k = ss.filter(s => fertig(s, st, hk)).length; naechst = next ? ss.find(s => s[0] === next[0] && s[1] === next[1]) || null : null;
      const det = el('details', { class: 'w-stage' }, el('summary', {}, el('span', { class: 'w-no', text: fill(S.stage, { n: e.id }) }), el('strong', { text: T(e.titel) }), el('span', { class: 'tour-count', text: k === ss.length ? '★' : `${k}/${ss.length}` })), el('p', { class: 'path-note', text: T(e.text) }), el('ul', { class: 'w-steps' }, ...ss.map(zeile)),
        el('p', { class: 'w-know' }, el('span', { text: T(S.know) + ': ' }), ...e.wissen.flatMap((id, i) => [i ? ' · ' : '', el('a', { href: Curriculum.lessonUrl(id), text: T(Curriculum.find(id).lesson.title) })])));
      if (naechst || (!next && e.id === 1)) det.open = true; return det; };
    main.append(el('div', { class: 'w-page' }, el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) })),
      el('div', { class: 'path-sum' }, el('div', { class: 'path-bar', role: 'img', 'aria-label': fill(S.count, { a: n, b: alle.length }) }, el('i', { style: `width:${n / alle.length * 100}%` })), el('span', { text: fill(S.count, { a: n, b: alle.length }) })),
      next ? el('a', { class: 'resume-link path-next', href: ziel(next) }, el('span', { class: 'resume-label', text: T(n ? S.next : S.start) + ' →' }), el('span', { class: 'resume-sub', text: name(next) })) : el('p', { class: 'path-done', text: '★ ' + T(S.all) }),
      ...W.etappen.map(etappe),
      el('section', {}, el('h2', { text: T(S.tests) }), el('p', { class: 'path-note', text: T(S.testsP) }), el('div', { class: 'work-list' }, ...W.tests.map(t => el('a', { class: 'work-card w-card', href: 'wettbewerb.html?t=' + t.id }, el('strong', { text: T(t.titel) }), el('span', { class: 'work-text', text: T(t.text) }), el('span', { class: 'tour-count', text: st.run && st.run.t === t.id ? '◐ ' + T(S.running) : st.a[t.id] ? fill(S.best, { n: st.a[t.id].best }) : T(S.never) }))))),
      el('section', {}, el('h2', { text: T(S.tips) }), el('ol', { class: 'w-tips' }, ...TIPS.map(x => el('li', { text: T(x) })))),
      el('section', {}, el('h2', { text: T(S.real) }), el('p', { class: 'path-note', text: T(S.realP) }), el('ul', { class: 'w-steps' }, ...W.links.map(x => el('li', { class: 'w-step' }, el('span', { class: 'w-tick', 'aria-hidden': 'true', text: '↗' }), el('a', { href: x.url, target: '_blank', rel: 'noopener' }, el('strong', { text: T(x.titel) }), el('small', { text: T(x.text) }))))))));
  }

  const kopf = t => el('div', { class: 'tool-head' }, el('p', { class: 'tour-back' }, el('a', { href: 'wettbewerb.html', text: T(S.back) })), el('h1', { text: T(t.titel) }), el('p', { class: 'lede', text: T(t.text) }));
  const starte = t => { const st = lade(); st.run = { t: t.id, s: Date.now(), r: Array(t.fragen.length).fill(null) }; sichere(st); sicher = false; zeitUm = false; render(); scrollTo(0, 0); };

  function lauf(t, st) {
    const uhrEl = el('strong', { class: 'w-clock', role: 'timer' }), nEl = el('span', {}), abgabe = el('div', { class: 'w-hand' });
    const zaehle = () => { nEl.textContent = fill(S.given, { a: lade().run.r.filter(x => x != null).length }); };
    const ab = () => { const s = lade(); if (s.run) abrechnen(s, (Date.now() - s.run.s) / 60000); sicher = false; render(); scrollTo(0, 0); };
    const knopf = () => { abgabe.innerHTML = ''; const offen = lade().run.r.filter(x => x == null).length; if (sicher && offen) abgabe.append(el('p', { role: 'alert', text: fill(S.open, { n: offen }) }), el('button', { type: 'button', class: 'btn btn-primary', text: T(S.yes), onclick: ab })); else abgabe.append(el('button', { type: 'button', class: 'btn btn-primary', text: T(S.hand), onclick: () => { if (lade().run.r.some(x => x == null)) { sicher = true; knopf(); } else ab(); } })); };
    const frage = (q, i) => el('fieldset', { class: 'w-q' }, el('legend', {}, el('small', { text: fill(S.q, { n: i + 1 }) + ' · ' + T(FACH[q.f]) }), el('span', { html: line(q.q) })), ...q.o.map((o, k) => el('label', { class: 'w-o' }, el('input', { type: 'radio', name: 'q' + i, checked: st.run.r[i] === k ? '' : null, onchange: () => { const s = lade(); if (!s.run) return render(); s.run.r[i] = k; sichere(s); sicher = false; zaehle(); knopf(); } }), el('span', { html: line(o) }))));
    main.append(el('div', { class: 'w-page' }, kopf(t), ...t.fragen.map(frage), abgabe, el('div', { class: 'w-bar' }, uhrEl, nEl))); zaehle(); knopf();
    const tick = () => { const s = lade(); if (!s.run) return render(); const rest = LIMIT - (Date.now() - s.run.s); if (rest <= 0) { pruefeZeit(); render(); scrollTo(0, 0); return; } const m = Math.ceil(rest / 60000); uhrEl.textContent = m > 1 ? fill(S.left, { m }) : T(S.lastMin); uhrEl.classList.toggle('is-low', m <= 5); }; tick(); uhr = setInterval(tick, 1000);
  }

  function ergebnis(t, e) {
    const p = W.punkte(t, e.r), rang = ['p', 'c', 'b'].sort((a, b) => p[a] - p[b]);
    const zeile = (q, i) => { const mein = e.r[i], ok = mein === q.a, o = Curriculum.find(q.l); return el('li', { class: 'w-r ' + (ok ? 'is-ok' : 'is-no') }, el('small', { text: fill(S.q, { n: i + 1 }) + ' · ' + T(FACH[q.f]) }), el('p', { class: 'w-rq', html: line(q.q) }), el('p', {}, el('strong', { text: (ok ? '✓ ' + T(S.right) : '✗ ' + T(mein == null ? S.none : S.wrong)) + (mein == null ? '' : ': ') }), mein == null ? '' : el('span', { html: line(q.o[mein]) })), ok ? null : el('p', { text: fill(S.sol, { t: T(q.o[q.a]) }) }), el('p', { class: 'w-e', html: line(q.e) }), el('p', {}, el('a', { href: Curriculum.lessonUrl(q.l), text: fill(S.lesson, { t: T(o.lesson.title) }) }))); };
    main.append(el('div', { class: 'w-page' }, kopf(t), zeitUm === t.id ? el('p', { class: 'w-note', text: T(S.up) }) : null, el('p', { class: 'w-score', text: fill(S.res, { n: p.n }) }), el('p', { class: 'path-note', text: fill(S.time, { m: e.m }) + (e.z > 1 ? ' · ' + fill(S.best, { n: e.best }) : '') }),
      el('div', { class: 'w-bars' }, ...['p', 'c', 'b'].map(f => el('div', {}, el('span', { text: T(FACH[f]) }), el('div', { class: 'path-bar', 'aria-hidden': 'true' }, el('i', { style: `width:${p[f] / 8 * 100}%` })), el('span', { text: fill(S.of8, { n: p[f] }) })))), el('p', { text: p.n >= 21 ? T(S.top) : fill(S.weak, { f: T(FACH[rang[0]]) }) }),
      el('button', { type: 'button', class: 'btn', text: T(S.again), onclick: () => starte(t) }), el('ol', { class: 'w-rs' }, ...t.fragen.map(zeile))));
  }

  function test(t) {
    document.title = T(t.titel) + ' · vSpace'; const st = pruefeZeit(); if (st.run && st.run.t === t.id) return lauf(t, st); if (st.a[t.id]) return ergebnis(t, st.a[t.id]);
    main.append(el('div', { class: 'w-page' }, kopf(t), el('p', { text: T(S.testsP) }), el('p', { text: T(S.rules) }), st.run ? el('p', { class: 'w-note' }, el('a', { href: 'wettbewerb.html?t=' + st.run.t, text: fill(S.other, { t: T(W.tests.find(x => x.id === st.run.t).titel) }) })) : el('button', { type: 'button', class: 'btn btn-primary', text: T(S.go), onclick: () => starte(t) })));
  }
  const render = () => { clearInterval(uhr); main.innerHTML = ''; paper ? test(paper) : uebersicht(); };
  I18N.mountSwitcher(document.getElementById('lang')); CC.mountSubjects(document.getElementById('subjects'), null); I18N.apply(); I18N.onChange(render); render();
})();
