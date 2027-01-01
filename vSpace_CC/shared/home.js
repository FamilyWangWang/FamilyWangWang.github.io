/* vSpace – home page of one subject (index.html?s=physik) in the "Laborjournal" look:
   hero, resume link, table of contents (one collapsible chapter per field, lessons grouped by level),
   cards for the other subjects. Without ?s the subject comes from the #field hash, then the last
   subject used, then the first ready one – so old links like index.html#optik keep working. */
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, Store, Path, SRS, el } = window.CC;
  const T = I18N.t, U = I18N.ui;

  const GRADES = [6, 8, 10, 13];
  let maxGrade = Store.get('maxGrade', 13);
  if (!GRADES.includes(maxGrade)) maxGrade = 13;
  let open = new Set(Store.get('openFields', []));
  const revealed = new Set(); // fields whose lessons above the chosen grade are shown anyway (this visit only)
  const HIDDEN = {
    note:  { de: '{n} Lektionen für höhere Klassen sind ausgeblendet.', zh: '有 {n} 节更高年级的课没有显示。', en: '{n} lessons for higher years are hidden.' },
    note1: { de: '1 Lektion für höhere Klassen ist ausgeblendet.', zh: '有 1 节更高年级的课没有显示。', en: '1 lesson for higher years is hidden.' },
    all:   { de: 'Alle zeigen', zh: '全部显示', en: 'Show all' },
    more:  { de: '+ {n} weitere Lektionen zeigen · {r}', zh: '+ 再显示 {n} 节课 · {r}', en: '+ Show {n} more lessons · {r}' },
    more1: { de: '+ 1 weitere Lektion zeigen · {r}', zh: '+ 再显示 1 节课 · {r}', en: '+ Show 1 more lesson · {r}' }
  };
  function setGrade(g) { maxGrade = g; Store.set('maxGrade', g); revealed.clear(); render(); }

  function pickSubject() {
    const ready = Curriculum.subjects().filter(x => x.status === 'ready');
    const q = new URLSearchParams(location.search).get('s');
    let sub = ready.find(x => x.id === q);
    if (!sub && location.hash) {
      const f = Curriculum.field(location.hash.slice(1));
      if (f) sub = ready.find(x => x.id === f.subject);
    }
    if (!sub) sub = ready.find(x => x.id === Store.get('subject', null));
    return sub || ready[0];
  }
  const SUB = pickSubject();
  Store.set('subject', SUB.id);

  /** "Kl. 5–13" / "5–13 年级" / "Yr 5–13" */
  function gradeRange(a, b) {
    const r = `${a}–${b}`;
    return I18N.lang === 'zh' ? `${r} 年级` : `${U('gradeShort')} ${r}`;
  }

  function render() {
    const data = Curriculum.data(SUB.id);
    const all = data.fields.flatMap(f => f.lessons);
    const ready = all.filter(l => l.status === 'ready');
    const done = all.filter(l => Progress.isDone(l.id));
    const H = SUB.hero || {};

    document.title = T(SUB.lab || SUB.name) + ' · vSpace';
    document.getElementById('eyebrow').textContent = T(H.eyebrow);
    document.getElementById('hero-a').textContent = T(H.a);
    document.getElementById('hero-b').textContent = T(H.b);
    document.getElementById('lede').textContent = T(H.lede).replace('{n}', ready.length);
    const fig = SUB.figure;
    document.querySelector('.hero-fig').hidden = !fig;
    if (fig) {
      document.getElementById('hero-img').src = fig.img;
      document.getElementById('hero-link').href = fig.lesson ? Curriculum.lessonUrl(fig.lesson) : '';
      document.getElementById('hero-cap').textContent = T(fig.caption);
      document.getElementById('hero-id').textContent = fig.lesson || '';
    }

    const stats = document.getElementById('stats');
    stats.innerHTML = '';
    [[ready.length, U('statLessons')], [data.fields.length, U('statFields')], [done.length, U('statDone')]]
      .forEach(([n, label]) => stats.append(el('div', { class: 'stat' }, el('b', { text: String(n) }), el('span', { text: label }))));

    renderResume(ready);
    renderTools();

    // grade filter
    const filter = document.getElementById('grade-filter');
    filter.innerHTML = '';
    filter.setAttribute('role', 'group');
    filter.setAttribute('aria-label', U('showUpTo'));
    GRADES.forEach(g => filter.append(el('button', {
      type: 'button', text: g === 13 ? U('all') : U('upTo').replace('{g}', g),
      'aria-pressed': String(g === maxGrade),
      onclick: () => setGrade(g)
    })));

    const map = document.getElementById('map');
    map.innerHTML = '';
    const levels = data.levels.filter(l => l.maxGrade <= maxGrade);
    const note = document.getElementById('grade-note');
    const hiddenN = all.filter(l => !levels.some(lv => lv.id === l.level)).length;
    note.innerHTML = '';
    note.hidden = !hiddenN;
    if (hiddenN) note.append(el('span', { text: T(hiddenN === 1 ? HIDDEN.note1 : HIDDEN.note).replace('{n}', hiddenN) }),
      el('button', { type: 'button', text: T(HIDDEN.all), onclick: () => setGrade(13) }));
    data.fields.forEach((f, i) => map.append(renderField(f, i, levels, data.levels)));

    // the other subjects
    const others = document.getElementById('others');
    others.innerHTML = '';
    Curriculum.subjects().filter(x => x.id !== SUB.id).forEach(x => {
      const isReady = x.status === 'ready';
      others.append(el(isReady ? 'a' : 'div', { class: 'other' + (isReady ? ' is-ready' : ''), href: isReady ? Curriculum.homeUrl(x.id) : null },
        el('div', { class: 'eyebrow', text: U(isReady ? 'otherSubject' : 'inPrep') }),
        el('h3', { text: T(x.name) }),
        el('p', { text: T(x.teaser).replace('{n}', x.fields.reduce((k, f) => k + f.lessons.filter(l => l.status === 'ready').length, 0)) }),
        isReady ? el('span', { class: 'other-go', text: U('openSubject') }) : null));
    });
  }

  function renderResume(ready) {
    const box = document.getElementById('resume');
    box.innerHTML = '';
    const lastId = Store.get('last', null);
    const last = lastId && Curriculum.find(lastId);
    let target, label, sub;
    if (last && last.lesson.status === 'ready') {
      const p = Progress.get(lastId);
      target = last.lesson; label = U('continueAt');
      sub = `${target.id} · ${T(target.title)}` + (p.done ? ' · ✓' : '');
    } else {
      target = ready.find(l => l.level === 'A') || ready[0]; // first lesson of this subject
      if (!target) return;
      label = U('startHere'); sub = `${target.id} · ${T(target.title)}`;
    }
    box.append(el('a', { class: 'resume-link', href: Curriculum.lessonUrl(target.id) },
      el('span', { class: 'resume-label', text: label + ' →' }),
      el('span', { class: 'resume-sub', text: sub })));
  }

  const TOOLS = {
    label:   { de: 'Werkzeuge', zh: '学习工具', en: 'Tools' },
    search:  { de: 'Suchen', zh: '搜索', en: 'Search' },
    searchP: { de: 'Thema, Begriff oder Alltagswort: alle {n} Lektionen auf einmal.', zh: '输入主题、概念或生活中的词，一次搜遍 {n} 节课。', en: 'Topic, term or everyday word: all {n} lessons at once.' },
    path:    { de: 'Lernweg', zh: '学习路线', en: 'Learning path' },
    pathP:   { de: 'Die wichtigsten Lektionen nach Klasse geordnet, in allen Fächern.', zh: '按年级排好的重点课程，包括所有学科。', en: 'The most important lessons sorted by school year, in all subjects.' },
    pathN:   { de: 'Klasse {g} – als Nächstes: {t}', zh: '{g} 年级——下一课：{t}', en: 'Year {g} – up next: {t}' },
    review:  { de: 'Gemischt wiederholen', zh: '混合复习', en: 'Mixed review' },
    reviewP: { de: 'Kurze Fragerunden aus verschiedenen Lektionen. Was du verwechselst, kommt früher wieder.', zh: '从不同的课里抽题，做一小轮。答错的题会更早再出现。', en: 'Short rounds of questions from different lessons. What you get wrong comes back sooner.' },
    due:     { de: 'Heute fällig: {n} Fragen', zh: '今天该复习：{n} 题', en: 'Due today: {n} questions' },
    work:    { de: 'Werkstatt', zh: '挑战工坊', en: 'Workshop' },
    workP:   { de: 'Brücke, Rakete, Kugelbahn: selbst entwerfen, testen und verbessern. Mit Medaillen.', zh: '桥、火箭、滚球轨道：自己设计、测试、改进，还能拿奖牌。', en: 'Bridge, rocket, marble run: design, test and improve them yourself. With medals.' },
    tour:    { de: 'Themen-Touren', zh: '主题路线', en: 'Theme tours' },
    tourP:   { de: 'Was steckt im Handy? Wie kommt man zum Mars? Eine Frage, viele Fächer.', zh: '手机里有什么？怎样飞到火星？一个问题，许多学科。', en: 'What is inside a phone? How do you get to Mars? One question, many subjects.' },
    calc:    { de: 'Rechnen üben', zh: '计算练习', en: 'Calculation practice' },
    calcP:   { de: 'Aufgaben zum Ausrechnen mit immer neuen Zahlen und Tipps Schritt für Schritt.', zh: '要自己算出答案的题，每次数字都不同，还有一步一步的提示。', en: 'Tasks to work out, with new numbers every time and hints step by step.' },
    home:    { de: 'Versuche für zu Hause', zh: '家庭实验', en: 'Experiments at home' },
    homeP:   { de: 'Pendel, Rampe, Reaktionszeit: selbst messen und mit der Formel vergleichen.', zh: '摆、坡道、反应时间：自己动手测量，再和公式比一比。', en: 'Pendulum, ramp, reaction time: measure it yourself and compare with the formula.' },
    comp:    { de: 'Wettbewerb: das Training', zh: '竞赛准备', en: 'Competition training' },
    compP:   { de: 'Drei Wege: JuniorScienceOlympiade, Physik und Mathematik, mit Probetests, offenen Aufgaben und Beweisen.', zh: '三条路线：国际初中科学奥赛、物理和数学，配有模拟测验、开放题和证明题。', en: 'Three routes: the Junior Science Olympiad, physics and mathematics, with practice papers, open tasks and proofs.' },
    report:  { de: 'Wochenbericht', zh: '学习周报', en: 'Weekly report' },
    reportP: { de: 'Was hast du diese Woche geschafft? Zum Ansehen, Drucken und Weitergeben.', zh: '这一周完成了什么？可以看、打印，也可以发给家长。', en: 'What did you get done this week? To look at, print and pass on.' },
    due1:    { de: 'Heute fällig: 1 Frage', zh: '今天该复习：1 题', en: 'Due today: 1 question' }
  };
  /** Search, learning path, tours, review, practice, workshop and report: the same cards for every subject. */
  function renderTools() {
    const box = document.getElementById('tools');
    box.innerHTML = '';
    box.setAttribute('aria-label', T(TOOLS.label));
    const total = Curriculum.subjects().reduce((n, s) => n + s.fields.reduce((k, f) => k + f.lessons.filter(l => l.status === 'ready').length, 0), 0);
    const next = Path.chosen() && Path.next(Path.grade(), SUB.id), due = SRS.due().length;
    const card = (tag, attrs, title, text, strong) => el(tag, Object.assign({ class: 'tool' }, attrs),
      el('strong', { class: 'tool-title', text: T(title) + ' →' }), el('span', { class: 'tool-text' + (strong ? ' is-strong' : ''), text }));
    box.append(
      card('button', { type: 'button', onclick: () => CC.Search.open() }, TOOLS.search, T(TOOLS.searchP).replace('{n}', total)),
      card('a', { href: 'path.html' }, TOOLS.path,
        next ? T(TOOLS.pathN).replace('{g}', Path.grade()).replace('{t}', T(Curriculum.find(next).lesson.title)) : T(TOOLS.pathP), !!next),
      card('a', { href: 'touren.html' }, TOOLS.tour, T(TOOLS.tourP)),
      card('a', { href: 'review.html' }, TOOLS.review, due ? T(due === 1 ? TOOLS.due1 : TOOLS.due).replace('{n}', due) : T(TOOLS.reviewP), !!due),
      card('a', { href: 'ueben.html' }, TOOLS.calc, T(TOOLS.calcP)),
      card('a', { href: 'werkstatt.html' }, TOOLS.work, T(TOOLS.workP)),
      card('a', { href: 'zuhause.html' }, TOOLS.home, T(TOOLS.homeP)),
      card('a', { href: 'wettbewerb.html' }, TOOLS.comp, T(TOOLS.compP)),
      card('a', { href: 'bericht.html' }, TOOLS.report, T(TOOLS.reportP)));
  }

  function renderField(f, i, levels, allLevels) {
    const total = f.lessons.length;
    const doneN = f.lessons.filter(l => Progress.isDone(l.id)).length;
    const used = allLevels.filter(lv => f.lessons.some(l => l.level === lv.id));
    const from = used.length ? used[0].grades.split('–')[0] : '';
    const to = used.length ? used[used.length - 1].grades.split('–').pop() : '';

    const det = el('details', { class: 'field', id: f.id });
    det.style.setProperty('--c', f.color);
    det.style.setProperty('--p', Math.round(doneN / total * 100) + '%');
    if (open.has(f.id)) det.open = true;
    det.addEventListener('toggle', () => {
      if (det.open) open.add(f.id); else open.delete(f.id);
      Store.set('openFields', [...open]);
    });

    det.append(el('summary', { class: 'field-row' },
      el('span', { class: 'field-no', text: String(i + 1).padStart(2, '0') }),
      el('div', { class: 'field-title' },
        el('h3', {}, el('i', { 'aria-hidden': 'true' }), T(f.name)),
        el('p', { text: T(f.desc) })),
      el('div', { class: 'field-prog' },
        el('div', { class: 'bar', title: `${doneN} / ${total}` }),
        el('div', { class: 'meta' },
          el('span', { text: `${doneN} / ${total} ✓` }),
          el('span', { text: from ? gradeRange(from, to) : '' }))),
      el('img', { class: 'field-img', src: `${SUB.dir}/img/${f.id}.jpg`, alt: '', loading: 'lazy', width: '560', height: '244', onerror: e => { e.target.style.visibility = 'hidden'; } }),
      el('span', { class: 'field-caret', 'aria-hidden': 'true' })
    ));

    const body = el('div', { class: 'field-body' });
    (revealed.has(f.id) ? allLevels : levels).forEach(lv => {
      const lessons = f.lessons.filter(l => l.level === lv.id);
      if (!lessons.length) return;
      const list = el('ul', { class: 'entries' });
      lessons.forEach(l => list.append(el('li', {}, entry(l))));
      body.append(el('section', { class: 'level' },
        el('h4', { class: 'level-head' },
          el('span', { class: 'level-id', text: lv.id }),
          el('span', { text: T(lv.name) }),
          el('span', { class: 'level-grades', text: T(lv.gradeLabel) })),
        list));
    });
    const above = revealed.has(f.id) ? [] : used.filter(lv => !levels.includes(lv));
    if (above.length) {
      const n = f.lessons.filter(l => above.some(lv => lv.id === l.level)).length;
      const range = gradeRange(above[0].grades.split('–')[0], above[above.length - 1].grades.split('–').pop());
      body.append(el('button', { type: 'button', class: 'field-more',
        text: T(n === 1 ? HIDDEN.more1 : HIDDEN.more).replace('{n}', n).replace('{r}', range),
        onclick: () => {
          revealed.add(f.id); open.add(f.id);
          const neu = renderField(f, i, levels, allLevels);
          det.replaceWith(neu);
          neu.querySelector('summary').focus({ preventScroll: true });
        } }));
    }
    det.append(body);
    return det;
  }

  function entry(l) {
    const isReady = l.status === 'ready';
    const p = Progress.get(l.id);
    const state = p.done ? el('span', { class: 'entry-state is-done', title: U('lessonsDone'), text: '✓' })
      : isReady && p.max > 0 ? el('span', { class: 'entry-state is-started', 'aria-hidden': 'true', text: '◐' })
      : isReady ? null : el('span', { class: 'entry-state', text: U('soon') });
    const inner = [
      el('span', { class: 'entry-code', text: l.code }),
      el('span', { class: 'entry-name', text: T(l.title) }),
      state
    ];
    if (isReady) return el('a', { class: 'entry' + (p.done ? ' is-done' : ''), href: Curriculum.lessonUrl(l.id) }, ...inner);
    return el('span', { class: 'entry is-planned' }, ...inner);
  }

  function openFromHash() {
    const id = location.hash.slice(1);
    const f = id && Curriculum.field(id);
    if (f && f.subject !== SUB.id) { location.href = Curriculum.homeUrl(f.subject, id); return; }
    const target = id && document.getElementById(id);
    if (target && target.tagName === 'DETAILS') { target.open = true; target.scrollIntoView(); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    I18N.mountSwitcher(document.getElementById('lang'));
    CC.mountSubjects(document.getElementById('subjects'), SUB.id);
    I18N.onChange(render);
    render();
    I18N.apply();
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    CC.Backup.mountButton(document.getElementById('backup'), render);
    document.getElementById('reset').addEventListener('click', () => {
      if (confirm(U('resetConfirm'))) { Progress.reset(); Store.set('last', null); render(); }
    });
  });
})();
