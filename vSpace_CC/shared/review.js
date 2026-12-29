/* vSpace – mixed review (review.html): short rounds of quiz questions from different lessons with spaced repetition.

   The questions are not stored twice: they are read from the lesson files (quiz steps) and the knowledge pages (quiz)
   when a round is put together. Which question is due when: SRS in shared/path.js (localStorage cc.review). */
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, Store, Path, SRS, el } = window.CC;
  const T = I18N.t, R = I18N.rich, U = I18N.ui;
  const S = {
    title:   { de: 'Gemischt wiederholen', zh: '混合复习', en: 'Mixed review' },
    lede:    { de: 'Jede Runde mischt Fragen aus verschiedenen Lektionen. Richtig beantwortete Fragen kommen erst nach Tagen oder Wochen wieder, falsche schon morgen.',
               zh: '每一轮都混合不同课程的题目。答对的题过几天或几周才再出现，答错的题明天就会再来。',
               en: 'Each round mixes questions from different lessons. Questions you get right come back after days or weeks, wrong ones tomorrow.' },
    due:     { de: 'heute fällig', zh: '今天该复习', en: 'due today' },
    known:   { de: 'schon geübt', zh: '练过的题', en: 'practised' },
    safe:    { de: 'sitzen sicher', zh: '已经牢固', en: 'well known' },
    from:    { de: 'Neue Fragen aus', zh: '新题来自', en: 'New questions from' },
    done:    { de: 'erledigten Lektionen ({n})', zh: '学完的课（{n}）', en: 'finished lessons ({n})' },
    year:    { de: 'Lektionen der Klasse', zh: '某个年级的课', en: 'lessons of year' },
    noDone:  { de: 'Du hast noch keine Lektion abgeschlossen. Du kannst trotzdem mit Fragen aus deiner Klasse anfangen.',
               zh: '你还没有完成任何一节课，也可以先做本年级的题。', en: 'You have not finished a lesson yet. You can still start with questions from your school year.' },
    grade:   { de: 'Klasse', zh: '年级', en: 'Year' },
    subject: { de: 'Fach', zh: '学科', en: 'Subject' },
    mix:     { de: 'gemischt', zh: '混合', en: 'mixed' },
    size:    { de: 'Fragen', zh: '题数', en: 'Questions' },
    start:   { de: 'Runde starten', zh: '开始一轮', en: 'Start a round' },
    load:    { de: 'Fragen werden gemischt …', zh: '正在抽题……', en: 'Mixing the questions …' },
    empty:   { de: 'Hier gibt es gerade keine Fragen. Wähle ein anderes Fach oder eine andere Quelle.', zh: '这里暂时没有题目。请换一个学科或来源。', en: 'There are no questions here right now. Choose another subject or source.' },
    failed:  { de: 'Die Fragen konnten nicht geladen werden. Prüfe die Internetverbindung.', zh: '题目加载失败，请检查网络连接。', en: 'The questions could not be loaded. Check your internet connection.' },
    count:   { de: 'Frage {i} von {n}', zh: '第 {i} 题，共 {n} 题', en: 'Question {i} of {n}' },
    again:   { de: 'Noch einmal', zh: '再来一次', en: 'Once more' },
    hint:    { de: 'Tipp: Aus welcher Lektion ist das?', zh: '提示：这是哪节课的题？', en: 'Hint: which lesson is this from?' },
    wrong:   { de: 'Leider nicht.', zh: '不对。', en: 'Not quite.' },
    open:    { de: 'Zur Lektion:', zh: '打开这节课：', en: 'Open the lesson:' },
    next:    { de: 'Weiter', zh: '下一题', en: 'Next' },
    show:    { de: 'Ergebnis zeigen', zh: '看结果', en: 'Show the result' },
    stop:    { de: 'Runde beenden', zh: '结束这一轮', en: 'End the round' },
    result:  { de: '{a} von {n} beim ersten Versuch richtig', zh: '{n} 题中有 {a} 题第一次就答对', en: '{a} of {n} right at the first try' },
    look:    { de: 'Diese Lektionen lohnen einen zweiten Blick:', zh: '这些课值得再看一遍：', en: 'These lessons are worth a second look:' },
    great:   { de: 'Alles richtig – stark!', zh: '全部答对，真棒！', en: 'All correct – great!' },
    more:    { de: 'Noch eine Runde', zh: '再来一轮', en: 'Another round' },
    setup:   { de: 'Auswahl ändern', zh: '更改选择', en: 'Change the selection' },
    tomorrow:{ de: 'Morgen warten {n} Fragen auf dich.', zh: '明天有 {n} 题等着你。', en: '{n} questions are waiting for you tomorrow.' },
    tomorrow1:{ de: 'Morgen wartet 1 Frage auf dich.', zh: '明天有 1 题等着你。', en: '1 question is waiting for you tomorrow.' }
  };
  /* Questions that cannot be answered without the lab in front of you. */
  const SKIP = new Set(('L-C01.d0 Y-B01.d0 E-B11.q1 R-B11.q0 R-B11.q1 E-C08.d0 E-C03.d0 E-C03.d1 W-A02.d0 S-D14.d1 Q-D04.d1 Q-D11.d0 U-D02.d1 I-C09.d1 G-B19.d1 V-D13.d0 V-D15.d1 '
    + 'T-B06.d1 T-B05.d2 T-D03.d1 T-D09.d0 R-D20.d0 R-D20.d2 C-C08.d1 H-D11.d1 '
    + 'A-D27.q2 A-D29.d2 A-D31.q2 F-D06.d1 F-D07.d2 P-C09.q1 P-C09.q2 P-C09.d1').split(' '));
  const SIZES = [5, 10, 20];

  const main = document.getElementById('main');
  const subs = () => Curriculum.subjects().filter(s => s.status === 'ready');
  const opt = Object.assign({ from: null, subject: 'all', size: 10 }, Store.get('reviewOpt', {}));
  let view = setup, round = null;

  const doneIds = sub => subs().filter(s => !sub || s.id === sub).flatMap(s => s.fields).flatMap(f => f.lessons)
    .filter(l => l.status === 'ready' && Progress.isDone(l.id)).map(l => l.id);
  const subject = () => (subs().some(s => s.id === opt.subject) ? opt.subject : null);
  const from = () => (opt.from === 'year' || !doneIds().length ? 'year' : 'done');
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // ---------- questions ----------
  const files = {};
  /** All questions of a lesson: [{ key, id, q, options, answer, explain }] */
  function questions(id) {
    if (files[id]) return files[id];
    const x = Curriculum.find(id);
    const read = async kind => {
      const res = await fetch(`${x.field.path}/${kind}/${id}.js`);
      if (!res.ok) throw new Error(res.status + ' ' + res.url);
      let def = null;
      const Lab = { lesson: d => { def = d; }, deep: d => { def = d; } };
      // own scope: some lesson files declare the same constants, so they cannot run side by side as normal scripts
      new Function('Lab', await res.text())(Lab);
      return def;
    };
    files[id] = Promise.all([read('lessons'), x.lesson.deep ? read('deep') : null]).then(([les, deep]) => {
      const a = les.steps.filter(s => s.type === 'quiz').flatMap(s => s.questions).map((q, i) => Object.assign({ key: `${id}.q${i}`, id }, q));
      const b = ((deep && deep.quiz) || []).map((q, i) => Object.assign({ key: `${id}.d${i}`, id }, q));
      return [...a, ...b].filter(q => !SKIP.has(q.key));
    });
    files[id].catch(() => { delete files[id]; });
    return files[id];
  }

  /** Put a round together: due questions first, then new ones (at most two per lesson), then the ones due next. */
  async function build() {
    const n = opt.size, sub = subject(), known = SRS.all(), t = CC.today(), list = [], per = {};
    const byKey = async key => (await questions(SRS.lessonOf(key))).find(q => q.key === key);
    const add = q => { if (q && !list.some(x => x.key === q.key)) { list.push(q); per[q.id] = (per[q.id] || 0) + 1; } };
    for (const key of SRS.due(sub || undefined)) { if (list.length >= n) break; add(await byKey(key)); }
    if (list.length < n) {
      const pool = from() === 'done' ? doneIds(sub) : Path.lessons(Path.grade(), sub || undefined);
      // lessons finished today wait until tomorrow if there is enough other material
      const old = shuffle(pool.filter(id => Progress.get(id).doneAt !== t)), fresh = shuffle(pool.filter(id => Progress.get(id).doneAt === t));
      const order = mixSubjects([...old, ...fresh]);
      for (const cap of [1, 2, 99]) for (let i = 0; i < order.length && list.length < n; i += 6) {
        const chunk = order.slice(i, i + 6);
        const sets = await Promise.all(chunk.map(questions));
        sets.forEach((qs, k) => {
          for (const q of shuffle(qs.filter(x => !known[x.key]))) {
            if (list.length >= n || (per[chunk[k]] || 0) >= cap) break;
            add(q);
          }
        });
      }
      if (list.length < n) {
        const inPool = new Set(pool), later = Object.keys(known).filter(k => known[k][1] > t && inPool.has(SRS.lessonOf(k))).sort((a, b) => known[a][1] - known[b][1]);
        for (const key of later) { if (list.length >= n) break; add(await byKey(key)); }
      }
    }
    return spread(shuffle(list));
  }
  /** Physics, maths, chemistry in turn, so that a mixed round is really mixed. */
  function mixSubjects(ids) {
    const g = {};
    ids.forEach(id => { const s = Curriculum.find(id).subject.id; (g[s] = g[s] || []).push(id); });
    const q = shuffle(Object.values(g)), out = [];
    while (out.length < ids.length) q.forEach(a => { if (a.length) out.push(a.shift()); });
    return out;
  }
  /** No two questions of the same lesson in a row, if possible. */
  function spread(list) {
    const out = [], rest = list.slice();
    while (rest.length) { const last = out[out.length - 1]; let i = rest.findIndex(q => !last || q.id !== last.id); if (i < 0) i = 0; out.push(...rest.splice(i, 1)); }
    return out;
  }

  // ---------- views ----------
  function save() { Store.set('reviewOpt', { from: opt.from, subject: opt.subject, size: opt.size }); }
  function group(label, items, current, pick) {
    const id = 'pick-' + label.en.replace(/\W/g, '');
    return el('div', { class: 'pick-row' }, el('span', { class: 'pick-label', id, text: T(label) }),
      el('div', { class: 'grades', role: 'group', 'aria-labelledby': id }, ...items.map(([v, text, off]) =>
        el('button', { type: 'button', text, disabled: off, 'data-k': id + v, 'aria-pressed': String(v === current),
          onclick: () => { pick(v); save(); setup(); const b = main.querySelector(`[data-k="${id + v}"]`); if (b) b.focus(); } }))));
  }
  function setup(message) {
    view = setup; round = null;
    document.title = T(S.title) + ' · vSpace';
    const all = SRS.all(), keys = Object.keys(all), nDone = doneIds().length, stat = (n, l) => el('div', { class: 'stat' }, el('b', { text: String(n) }), el('span', { text: T(l) }));
    main.innerHTML = '';
    main.append(...[
      el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) }),
        keys.length ? el('div', { class: 'stats' }, stat(SRS.due().length, S.due), stat(keys.length, S.known), stat(keys.filter(k => all[k][0] >= 4).length, S.safe)) : null),
      nDone ? null : el('p', { class: 'feedback is-info', text: T(S.noDone) }),
      group(S.from, [['done', T(S.done).replace('{n}', nDone), !nDone], ['year', T(S.year)]], from(), v => { opt.from = v; }),
      from() === 'year' ? group(S.grade, Path.GRADES.map(g => [g, String(g)]), Path.grade(), g => Path.setGrade(g)) : null,
      group(S.subject, [['all', T(S.mix)], ...subs().map(s => [s.id, T(s.name)])], subject() || 'all', v => { opt.subject = v; }),
      group(S.size, SIZES.map(n => [n, String(n)]), opt.size, v => { opt.size = v; }),
      el('button', { type: 'button', class: 'btn btn-primary review-go', text: T(S.start) + ' →', onclick: start }),
      typeof message === 'string' ? el('p', { class: 'feedback is-info', role: 'status', text: message }) : null].filter(Boolean));
  }

  async function start() {
    main.innerHTML = '';
    main.append(el('p', { class: 'lede review-load', role: 'status', text: T(S.load) }));
    view = () => {};
    let list;
    try { list = await build(); } catch (err) { console.error(err); return setup(T(S.failed)); }
    if (!list.length) return setup(T(S.empty));
    round = { list, n: list.length, i: 0, right: 0, wrong: [], pick: null, hint: false, order: null };
    ask();
  }

  function ask() {
    view = ask;
    const r = round, q = r.list[r.i], x = Curriculum.find(q.id), again = r.i >= r.n;
    if (!r.order) r.order = shuffle([...q.options.keys()]);
    const inline = o => R(o).replace(/^<p>|<\/p>$/g, '');
    const answered = r.pick != null, ok = r.pick === q.answer;
    main.innerHTML = '';
    const card = el('section', { class: 'card review-card' });
    card.style.setProperty('--c', x.field.color);
    card.append(
      el('div', { class: 'step-head' },
        el('span', { class: 'review-field' }, el('i', { 'aria-hidden': 'true' }), `${T(x.subject.name)} · ${T(x.field.name)}`),
        el('span', { class: 'step-count', text: again ? T(S.again) : T(S.count).replace('{i}', r.i + 1).replace('{n}', r.n) })),
      el('div', { class: 'path-bar', 'aria-hidden': 'true' }, el('i', { style: `width:${Math.min(1, (r.i + (answered ? 1 : 0)) / r.list.length) * 100}%` })),
      el('div', { class: 'prose review-q', html: R(q.q) }),
      el('div', { class: 'choices' }, ...r.order.map(k => el('button', { type: 'button', disabled: answered && k !== q.answer && k !== r.pick,
        class: 'choice' + (answered && k === q.answer ? ' is-right' : answered && k === r.pick ? ' is-wrong' : ''), html: inline(q.options[k]), onclick: () => choose(k) }))));
    const foot = el('div', { class: 'review-foot', role: 'status' });
    if (answered) {
      foot.append(
        el('div', { class: 'feedback ' + (ok ? 'is-ok' : 'is-bad'), html: `<strong>${CC.esc(ok ? U('correct') : T(S.wrong))}</strong> ` + (q.explain ? inline(q.explain) : '') }),
        el('p', { class: 'review-from' }, T(S.open) + ' ', el('a', { href: Curriculum.lessonUrl(q.id), target: '_blank', rel: 'noopener', text: T(x.lesson.title) })));
    } else {
      foot.append(r.hint ? el('p', { class: 'review-from', text: T(x.lesson.title) })
        : el('button', { type: 'button', class: 'link-btn', text: T(S.hint), onclick: () => { r.hint = true; ask(); } }));
    }
    card.append(foot, el('div', { class: 'review-nav' },
      el('button', { type: 'button', class: 'link-btn', text: T(S.stop), onclick: () => (r.i || answered ? finish() : setup()) }),
      answered ? el('button', { type: 'button', class: 'btn btn-primary', id: 'review-next', text: T(r.i + 1 < r.list.length ? S.next : S.show) + ' →', onclick: next }) : null));
    main.append(card);
    if (answered) document.getElementById('review-next').focus({ preventScroll: true });
  }

  function choose(k) {
    const r = round;
    if (!r || r.pick != null) return;
    const q = r.list[r.i], ok = k === q.answer;
    r.pick = k;
    if (r.i < r.n) {                          // the repeat at the end of the round does not count
      SRS.answer(q.key, ok);
      CC.Log.add('r', q.id, ok);
      r.asked = r.i + 1;
      if (ok) r.right++; else { r.wrong.push(q.id); r.list.push(q); }
    }
    ask();
  }
  function next() {
    const r = round;
    r.i++; r.pick = null; r.hint = false; r.order = null;
    if (r.i >= r.list.length) return finish();
    ask();
    window.scrollTo({ top: 0 });
    const c = main.querySelector('.choice'); if (c) c.focus({ preventScroll: true });
  }

  function finish() {
    view = finish;
    const r = round, t = CC.today(), all = SRS.all(), nTom = Object.keys(all).filter(k => all[k][1] === t + 1).length;
    main.innerHTML = '';
    main.append(el('section', { class: 'card review-card' },
      el('h1', { text: T(S.result).replace('{a}', r.right).replace('{n}', r.asked) }),
      r.wrong.length ? el('div', {}, el('p', { text: T(S.look) }), el('ul', { class: 'path-list' }, ...[...new Set(r.wrong)].map(id => {
        const x = Curriculum.find(id), a = el('a', { class: 'entry', href: Curriculum.lessonUrl(id) }, el('span', { class: 'entry-name', text: T(x.lesson.title) }), el('span', { class: 'entry-code', text: id }));
        a.style.setProperty('--c', x.field.color);
        return el('li', {}, a);
      }))) : el('p', { class: 'path-done', text: '★ ' + T(S.great) }),
      nTom ? el('p', { class: 'review-from', text: T(nTom === 1 ? S.tomorrow1 : S.tomorrow).replace('{n}', nTom) }) : null,
      el('div', { class: 'review-nav' }, el('button', { type: 'button', class: 'link-btn', text: T(S.setup), onclick: () => setup() }),
        el('button', { type: 'button', class: 'btn btn-primary', text: T(S.more) + ' →', onclick: start }))));
    window.scrollTo({ top: 0 });
  }

  // number keys or letters choose an answer (as labelled: A, B, C …)
  document.addEventListener('keydown', e => {
    if (view !== ask || !round || round.pick != null || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    const i = /^[1-9]$/.test(e.key) ? +e.key - 1 : /^[a-e]$/i.test(e.key) ? e.key.toLowerCase().charCodeAt(0) - 97 : -1;
    if (i >= 0 && i < round.order.length) { e.preventDefault(); choose(round.order[i]); }
  });

  I18N.mountSwitcher(document.getElementById('lang'));
  CC.mountSubjects(document.getElementById('subjects'), null);
  I18N.apply();
  I18N.onChange(() => view());
  setup();
  window.CC.Review = { questions, build };
})();
