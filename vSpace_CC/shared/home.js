/* Physik-Labor – home page in the "Laborjournal" look: hero, resume link, table of contents
   (one collapsible chapter per field, lessons grouped by level), subjects in preparation. */
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, Store, el } = window.CC;
  const T = I18N.t, U = I18N.ui;

  const GRADES = [6, 8, 10, 13];
  let maxGrade = Store.get('maxGrade', 13);
  if (!GRADES.includes(maxGrade)) maxGrade = 13;
  let open = new Set(Store.get('openFields', []));

  /** "Kl. 5–13" / "5–13 年级" / "Yr 5–13" */
  function gradeRange(a, b) {
    const r = `${a}–${b}`;
    return I18N.lang === 'zh' ? `${r} 年级` : `${U('gradeShort')} ${r}`;
  }

  function render() {
    const data = Curriculum.data();
    const all = data.fields.flatMap(f => f.lessons);
    const ready = all.filter(l => l.status === 'ready');
    const done = all.filter(l => Progress.isDone(l.id));

    document.title = U('appName') + ' · vSpace';
    document.querySelector('.subjects').setAttribute('aria-label', U('subjects'));
    document.getElementById('lede').textContent = U('lede').replace('{n}', ready.length);

    const stats = document.getElementById('stats');
    stats.innerHTML = '';
    [[ready.length, U('statLessons')], [data.fields.length, U('statFields')], [done.length, U('statDone')]]
      .forEach(([n, label]) => stats.append(el('div', { class: 'stat' }, el('b', { text: String(n) }), el('span', { text: label }))));

    renderResume(ready);

    // grade filter
    const filter = document.getElementById('grade-filter');
    filter.innerHTML = '';
    filter.setAttribute('role', 'group');
    filter.setAttribute('aria-label', U('showUpTo'));
    GRADES.forEach(g => filter.append(el('button', {
      type: 'button', text: g === 13 ? U('all') : U('upTo').replace('{g}', g),
      'aria-pressed': String(g === maxGrade),
      onclick: () => { maxGrade = g; Store.set('maxGrade', g); render(); }
    })));

    const map = document.getElementById('map');
    map.innerHTML = '';
    const levels = data.levels.filter(l => l.maxGrade <= maxGrade);
    data.fields.forEach((f, i) => map.append(renderField(f, i, levels, data.levels)));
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
      target = ready.find(l => l.level === 'A') || ready[0];
      if (!target) return;
      label = U('startHere'); sub = `${target.id} · ${T(target.title)}`;
    }
    box.append(el('a', { class: 'resume-link', href: Curriculum.lessonUrl(target.id) },
      el('span', { class: 'resume-label', text: label + ' →' }),
      el('span', { class: 'resume-sub', text: sub })));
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
      el('img', { class: 'field-img', src: `img/${f.id}.jpg`, alt: '', loading: 'lazy', width: '560', height: '244' }),
      el('span', { class: 'field-caret', 'aria-hidden': 'true' })
    ));

    const body = el('div', { class: 'field-body' });
    let shown = 0;
    levels.forEach(lv => {
      const lessons = f.lessons.filter(l => l.level === lv.id);
      if (!lessons.length) return;
      shown++;
      const list = el('ul', { class: 'entries' });
      lessons.forEach(l => list.append(el('li', {}, entry(l))));
      body.append(el('section', { class: 'level' },
        el('h4', { class: 'level-head' },
          el('span', { class: 'level-id', text: lv.id }),
          el('span', { text: T(lv.name) }),
          el('span', { class: 'level-grades', text: T(lv.gradeLabel) })),
        list));
    });
    if (!shown) {
      const first = used[0];
      body.append(el('p', { class: 'field-empty', text: first ? `→ ${T(first.gradeLabel)}` : '' }));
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
    const target = id && document.getElementById(id);
    if (target && target.tagName === 'DETAILS') { target.open = true; target.scrollIntoView(); }
  }

  document.addEventListener('DOMContentLoaded', () => {
    I18N.mountSwitcher(document.getElementById('lang'));
    I18N.onChange(render);
    render();
    I18N.apply();
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    document.getElementById('reset').addEventListener('click', () => {
      if (confirm(U('resetConfirm'))) { Progress.reset(); Store.set('last', null); render(); }
    });
  });
})();
