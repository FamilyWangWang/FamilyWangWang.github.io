/* Physik-Labor – home page: knowledge map of all fields × levels. */
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, Store, el } = window.CC;
  const T = I18N.t, U = I18N.ui;

  const ICONS = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    lens: '<ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M1 12h5M18 12h5"/>',
    lever: '<path d="M2 10 22 5"/><path d="M12 8.5 8 19h8z"/><path d="M4 20h16"/>',
    thermo: '<path d="M10 4.5a2 2 0 0 1 4 0v9.6a4 4 0 1 1-4 0z"/><path d="M12 10v7.5"/>',
    wave: '<path d="M2 12c2.5-6 5-6 7 0s4.5 6 7 0 4-6 6 0"/>',
    atom: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-60 12 12)"/>',
    quantum: '<path d="M2 13h3l2.5-7 3.5 13 3-10 2 4h6"/>'
  };
  const icon = (name, cls) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', cls || 'icon');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = ICONS[name] || '';
    return s;
  };

  const GRADES = [6, 8, 10, 13];
  let maxGrade = Store.get('maxGrade', 13);
  if (!GRADES.includes(maxGrade)) maxGrade = 13;

  function render() {
    const data = Curriculum.data();
    const all = data.fields.flatMap(f => f.lessons);
    const ready = all.filter(l => l.status === 'ready');
    const done = all.filter(l => Progress.isDone(l.id));

    document.title = U('appName');
    document.getElementById('hero-title').textContent = U('appName');
    document.getElementById('hero-tagline').textContent = U('tagline');
    const stats = document.getElementById('stats');
    stats.innerHTML = '';
    const pct = Math.round(ready.length / all.length * 100);
    stats.append(
      el('div', { class: 'stat' },
        el('div', { class: 'stat-num' }, el('strong', { text: String(ready.length) }), el('span', { text: ` / ${all.length}` })),
        el('div', { class: 'stat-label', text: U('lessonsReady') }),
        el('div', { class: 'stat-bar' }, el('i', { style: `width:${pct}%` }))),
      el('div', { class: 'stat' },
        el('div', { class: 'stat-num' }, el('strong', { text: String(done.length) })),
        el('div', { class: 'stat-label', text: U('lessonsDone') }),
        el('div', { class: 'stat-bar is-done' }, el('i', { style: `width:${ready.length ? Math.round(done.length / ready.length * 100) : 0}%` }))));

    // grade filter
    const filter = document.getElementById('grade-filter');
    filter.innerHTML = '';
    filter.append(el('span', { class: 'ctl-label', text: U('showUpTo') }));
    const seg = el('div', { class: 'seg', role: 'group', 'aria-label': U('showUpTo') });
    GRADES.forEach(g => {
      seg.append(el('button', {
        type: 'button', text: g === 13 ? `13 (${U('all')})` : String(g),
        'aria-pressed': String(g === maxGrade),
        onclick: () => { maxGrade = g; Store.set('maxGrade', g); render(); }
      }));
    });
    filter.append(seg);

    // jump nav
    const nav = document.getElementById('field-nav');
    nav.innerHTML = '';
    data.fields.forEach(f => {
      const a = el('a', { href: '#' + f.id, class: 'field-jump' }, icon(f.icon), T(f.name));
      a.style.setProperty('--field', f.color);
      nav.append(a);
    });

    // field sections
    const map = document.getElementById('map');
    map.innerHTML = '';
    const levels = data.levels.filter(l => l.maxGrade <= maxGrade);
    data.fields.forEach(f => map.append(renderField(f, levels)));
  }

  function renderField(f, levels) {
    const sec = el('section', { class: 'field card', id: f.id });
    sec.style.setProperty('--field', f.color);
    const doneN = f.lessons.filter(l => Progress.isDone(l.id)).length;
    const readyN = f.lessons.filter(l => l.status === 'ready').length;
    sec.append(el('header', { class: 'field-head' },
      el('div', { class: 'field-icon' }, icon(f.icon)),
      el('div', { class: 'field-title' },
        el('h2', { text: T(f.name) }),
        el('p', { text: T(f.desc) })
      ),
      el('div', { class: 'field-count', text: f.later ? U('later') : `${readyN}/${f.lessons.length}` })
    ));
    if (!f.later) sec.append(el('div', { class: 'field-progress', title: `${readyN}/${f.lessons.length}` },
      el('i', { style: `width:${Math.round(readyN / f.lessons.length * 100)}%` }),
      el('b', { style: `width:${Math.round(doneN / f.lessons.length * 100)}%` })));

    let shown = 0;
    levels.forEach(lv => {
      const lessons = f.lessons.filter(l => l.level === lv.id);
      if (!lessons.length) return;
      shown++;
      const row = el('div', { class: 'level-row' },
        el('div', { class: 'level-label' },
          el('span', { class: 'level-badge', text: lv.id }),
          el('span', {}, el('strong', { text: T(lv.name) }), el('br'), el('small', { text: T(lv.gradeLabel) }))
        )
      );
      const list = el('ul', { class: 'lesson-list' });
      lessons.forEach(l => list.append(el('li', {}, lessonChip(l))));
      row.append(list);
      sec.append(row);
    });
    if (!shown) {
      const first = f.lessons[0] && Curriculum.level(f.lessons[0].level);
      sec.append(el('p', { class: 'field-empty', text: first ? `→ ${T(first.gradeLabel)}` : '' }));
    }
    return sec;
  }

  function lessonChip(l) {
    const isReady = l.status === 'ready';
    const isDone = Progress.isDone(l.id);
    const inner = [
      el('span', { class: 'lesson-code', text: l.code }),
      el('span', { class: 'lesson-name', text: T(l.title) }),
      isDone ? el('span', { class: 'lesson-state is-done', text: '✓' })
        : isReady ? null : el('span', { class: 'lesson-state', text: U('soon') })
    ];
    if (isReady) return el('a', { class: 'lesson-chip is-ready' + (isDone ? ' is-done' : ''), href: Curriculum.lessonUrl(l.id) }, ...inner);
    return el('span', { class: 'lesson-chip is-planned' }, ...inner);
  }

  document.addEventListener('DOMContentLoaded', () => {
    I18N.mountSwitcher(document.getElementById('lang'));
    I18N.onChange(render);
    render();
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
    document.getElementById('reset').addEventListener('click', () => {
      if (confirm(U('resetConfirm'))) { Progress.reset(); render(); }
    });
    I18N.apply();
  });
})();
