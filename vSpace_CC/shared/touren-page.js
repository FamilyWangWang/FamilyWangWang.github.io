/* vSpace – theme tours (touren.html): list of tours, touren.html?t=<id> shows one tour as a line of stops.
   Data: touren.js. The lesson page (shared/lesson.js) leads back here when it was opened with &t=<id>. */
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, el } = window.CC;
  const T = I18N.t, U = I18N.ui;
  const S = {
    title: { de: 'Themen-Touren', zh: '主题路线', en: 'Theme tours' },
    lede:  { de: 'Eine Frage aus dem Alltag, viele Fächer. Jede Tour führt dich Station für Station zur Antwort.',
             zh: '一个来自生活的问题，许多学科。每条路线都带你一站一站找到答案。',
             en: 'One question from everyday life, many subjects. Every tour leads you to the answer stop by stop.' },
    stops: { de: '{n} Stationen', zh: '{n} 站', en: '{n} stops' },
    count: { de: '{a} von {b} Stationen erledigt', zh: '已完成 {a} / {b} 站', en: '{a} of {b} stops done' },
    start: { de: 'Los geht’s', zh: '出发', en: 'Start' },
    next:  { de: 'Nächste Station', zh: '下一站', en: 'Next stop' },
    done:  { de: 'Tour geschafft!', zh: '这条路线走完了！', en: 'Tour completed!' },
    later: { de: 'Für später', zh: '以后再看', en: 'For later' },
    laterP:{ de: 'Diese Lektionen sind für die Oberstufe gedacht. Neugierig sein ist erlaubt.', zh: '这些课是为高中准备的，好奇的话现在也可以看。', en: 'These lessons are meant for the upper school. Being curious is allowed.' },
    ask:   { de: 'Kannst du es erklären?', zh: '你能解释吗？', en: 'Can you explain it?' },
    askP:  { de: 'Überlege dir zuerst selbst eine Antwort. Klappe dann auf.', zh: '先自己想好答案，再点开看。', en: 'First think of an answer yourself. Then open it.' },
    all:   { de: '← Alle Touren', zh: '← 所有路线', en: '← All tours' }
  };
  const main = document.getElementById('main'), TOURS = window.VSPACE_TOURS;
  const tour = TOURS.find(x => x.id === new URLSearchParams(location.search).get('t'));
  const url = (id, t) => Curriculum.lessonUrl(id) + '&t=' + t.id;
  const fill = (s, o) => T(s).replace(/\{(\w)\}/g, (m, k) => o[k]);
  const doneN = x => x.stops.filter(s => Progress.isDone(s[0])).length;
  const subjects = x => [...new Set(x.stops.map(s => T(Curriculum.find(s[0]).subject.name)))].join(' · ');

  function list() {
    document.title = T(S.title) + ' · vSpace';
    main.append(el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) })),
      el('div', { class: 'work-list' }, ...TOURS.map(x => {
        const n = doneN(x), a = el('a', { class: 'work-card', href: 'touren.html?t=' + x.id },
          el('strong', { text: T(x.title) }), el('span', { class: 'work-text', text: subjects(x) }),
          el('span', { class: 'tour-count', text: n === x.stops.length ? '★ ' + T(S.done) : n ? fill(S.count, { a: n, b: x.stops.length }) : fill(S.stops, { n: x.stops.length }) }));
        a.style.setProperty('--c', x.color);
        return a;
      })));
  }

  function show(x) {
    document.title = T(x.title) + ' · vSpace';
    const n = doneN(x), next = (x.stops.find(s => !Progress.isDone(s[0])) || [])[0];
    const row = ([id, text], i) => {
      const L = Curriculum.find(id), p = Progress.get(id);
      const li = el('li', { class: 'tour-stop' + (p.done ? ' is-done' : '') + (id === next ? ' is-next' : '') },
        el('span', { class: 'tour-no', 'aria-hidden': 'true', text: p.done ? '✓' : i == null ? '' : String(i + 1) }),
        el('div', {},
          el('p', { class: 'tour-text', text: T(text) }),
          el('a', { class: 'tour-link', href: url(id, x) }, el('strong', { text: T(L.lesson.title) }),
            el('span', { text: `${T(L.subject.name)} · ${T(L.level.gradeLabel)}` + (p.done ? ' · ✓' : p.max > 0 ? ' · ◐' : '') }))));
      li.style.setProperty('--c', L.field.color);
      return li;
    };
    const page = el('div', { class: 'tour' },
      el('div', { class: 'tool-head' }, el('p', { class: 'tour-back' }, el('a', { href: 'touren.html', text: T(S.all) })),
        el('h1', { text: T(x.title) }), el('p', { class: 'lede', text: T(x.lead) })),
      el('div', { class: 'path-sum' },
        el('div', { class: 'path-bar', role: 'img', 'aria-label': fill(S.count, { a: n, b: x.stops.length }) }, el('i', { style: `width:${n / x.stops.length * 100}%` })),
        el('span', { text: fill(S.count, { a: n, b: x.stops.length }) })),
      next ? el('a', { class: 'resume-link path-next', href: url(next, x) }, el('span', { class: 'resume-label', text: T(n ? S.next : S.start) + ' →' }), el('span', { class: 'resume-sub', text: T(Curriculum.find(next).lesson.title) }))
        : el('p', { class: 'path-done', text: '★ ' + T(S.done) }),
      el('ol', { class: 'tour-line' }, ...x.stops.map(row)),
      el('section', { class: 'tour-ask' }, el('h2', { text: T(S.ask) }), el('p', { class: 'path-note', text: T(S.askP) }),
        ...x.ask.map(([q, a]) => el('details', {}, el('summary', { text: T(q) }), el('p', { text: T(a) })))),
      el('section', {}, el('h2', { text: T(S.later) }), el('p', { class: 'path-note', text: T(S.laterP) }), el('ul', { class: 'tour-line' }, ...x.later.map(s => row(s)))));
    page.style.setProperty('--field', x.color);
    main.append(page);
  }

  const render = () => { main.innerHTML = ''; tour ? show(tour) : list(); };
  I18N.mountSwitcher(document.getElementById('lang'));
  CC.mountSubjects(document.getElementById('subjects'), null);
  I18N.apply();
  I18N.onChange(render);
  render();
})();
