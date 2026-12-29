/* vSpace – learning path page (path.html): choose a school year, see the units of each subject in order.
   Data: paths.js, helpers: shared/path.js. */
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, Store, Path, el } = window.CC;
  const T = I18N.t, U = I18N.ui;
  const S = {
    title:  { de: 'Lernweg', zh: '学习路线', en: 'Learning path' },
    lede:   { de: 'Wähle deine Klasse. Du bekommst die wichtigsten Lektionen in einer sinnvollen Reihenfolge.',
              zh: '选择你的年级，就能看到按合理顺序排好的重点课程。',
              en: 'Choose your school year. You get the most important lessons in a sensible order.' },
    grade:  { de: 'Klasse', zh: '年级', en: 'Year' },
    next:   { de: 'Als Nächstes', zh: '接下来', en: 'Up next' },
    allDone:{ de: 'Lernweg geschafft!', zh: '这条路线已全部完成！', en: 'Path completed!' },
    core:   { de: '{a} von {b} Lektionen erledigt', zh: '已完成 {a} / {b} 节', en: '{a} of {b} lessons done' },
    extra:  { de: 'Zum Vertiefen ({n})', zh: '深入学习（{n}）', en: 'Going deeper ({n})' },
    none:   { de: 'Für dieses Fach gibt es in dieser Klasse noch keine Lektionen.', zh: '这个年级还没有这门学科的课。', en: 'There are no lessons for this subject in this year yet.' },
    note:   { de: 'Die Reihenfolge ist ein Vorschlag für das Gymnasium. Je nach Bundesland und Schule kommt manches früher oder später dran.',
              zh: '这个顺序是给德国文理中学的建议。各联邦州和学校的安排不同，有些内容会早一些或晚一些学到。',
              en: 'The order is a suggestion for a German Gymnasium. Depending on the state and school, some topics come earlier or later.' },
    review: { de: 'Erledigtes gemischt wiederholen →', zh: '混合复习学过的内容 →', en: 'Mixed review of what you have done →' },
    calc:   { de: 'Rechnen üben →', zh: '计算练习 →', en: 'Calculation practice →' },
    report: { de: 'Wochenbericht ansehen →', zh: '查看学习周报 →', en: 'See the weekly report →' }
  };
  const main = document.getElementById('main');
  const subs = () => Curriculum.subjects().filter(s => s.status === 'ready');
  let sub = Store.get('pathSubject', null) || Store.get('subject', null);

  function render(focus) {
    if (!subs().some(s => s.id === sub)) sub = subs()[0].id;
    const g = Path.grade();
    if (!Path.units(g, sub).length) sub = (subs().find(s => Path.units(g, s.id).length) || subs()[0]).id;
    document.title = T(S.title) + ' · vSpace';
    main.innerHTML = '';
    main.append(
      el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) })),
      el('div', { class: 'pick-row' }, el('span', { class: 'pick-label', id: 'pick-grade', text: T(S.grade) }),
        el('div', { class: 'grades', role: 'group', 'aria-labelledby': 'pick-grade' }, ...Path.GRADES.map(x =>
          el('button', { type: 'button', text: String(x), 'aria-pressed': String(x === g), 'data-k': 'g' + x, onclick: () => { Path.setGrade(x); render('g' + x); } })))),
      tabs(g));
    const units = Path.units(g, sub), core = units.flatMap(u => u.core), done = core.filter(Progress.isDone).length;
    const nextId = Path.next(g, sub);
    const box = el('section', { class: 'path' });
    if (!units.length) box.append(el('p', { class: 'lede', text: T(S.none) }));
    else {
      box.append(el('div', { class: 'path-sum' },
        el('div', { class: 'path-bar', role: 'img', 'aria-label': T(S.core).replace('{a}', done).replace('{b}', core.length) }, el('i', { style: `width:${done / core.length * 100}%` })),
        el('span', { text: T(S.core).replace('{a}', done).replace('{b}', core.length) })));
      if (nextId) {
        const x = Curriculum.find(nextId), started = Progress.get(nextId).max > 0;
        box.append(el('a', { class: 'resume-link path-next', href: Curriculum.lessonUrl(nextId) },
          el('span', { class: 'resume-label', text: T(S.next) + ' →' }), el('span', { class: 'resume-sub', text: T(x.lesson.title) + (started ? ' ◐' : '') })));
      } else box.append(el('p', { class: 'path-done', text: '★ ' + T(S.allDone) }));
      units.forEach((u, i) => box.append(unit(u, i, nextId)));
    }
    main.append(box, el('p', { class: 'path-note', text: T(S.note) }), el('p', {}, el('a', { href: 'review.html', text: T(S.review) })), el('p', {}, el('a', { href: 'ueben.html', text: T(S.calc) })), el('p', {}, el('a', { href: 'bericht.html', text: T(S.report) })), el('p', {}, CC.Backup.mountButton(el('button', { type: 'button', class: 'link-btn' }), () => render())));
    if (focus) { const b = main.querySelector(`[data-k="${focus}"]`); if (b) b.focus(); }
  }

  function tabs(g) {
    return el('div', { class: 'path-tabs', role: 'group', 'aria-label': U('subjects') }, ...subs().map(s => {
      const core = Path.units(g, s.id).flatMap(u => u.core), n = core.filter(Progress.isDone).length;
      return el('button', { type: 'button', 'aria-pressed': String(s.id === sub), disabled: !core.length, 'data-k': 's' + s.id,
        onclick: () => { sub = s.id; Store.set('pathSubject', sub); render('s' + s.id); } },
        el('strong', { text: T(s.name) }), el('small', { text: core.length ? `${n} / ${core.length}` : '–' }));
    }));
  }

  function unit(u, i, nextId) {
    const row = id => {
      const x = Curriculum.find(id), p = Progress.get(id);
      const a = el('a', { class: 'entry' + (p.done ? ' is-done' : '') + (id === nextId ? ' is-next' : ''), href: Curriculum.lessonUrl(id) },
        el('span', { class: 'entry-mark' + (p.done ? ' is-done' : p.max > 0 ? ' is-started' : ''), title: p.done ? U('lessonsDone') : null, text: p.done ? '✓' : p.max > 0 ? '◐' : '' }),
        el('span', { class: 'entry-name', text: T(x.lesson.title) }), el('span', { class: 'entry-code', text: id }));
      a.style.setProperty('--c', x.field.color);
      return el('li', {}, a);
    };
    const sec = el('section', { class: 'path-unit' },
      el('h2', {}, el('span', { class: 'path-no', text: String(i + 1) }), T(u.title)),
      el('ol', { class: 'path-list' }, ...u.core.map(row)));
    if (u.extra.length) sec.append(el('details', { class: 'path-extra' },
      el('summary', { text: T(S.extra).replace('{n}', u.extra.length) }), el('ul', { class: 'path-list' }, ...u.extra.map(row))));
    return sec;
  }

  I18N.mountSwitcher(document.getElementById('lang'));
  CC.mountSubjects(document.getElementById('subjects'), null);
  I18N.apply();
  I18N.onChange(() => render());
  render();
})();
