/* vSpace – lesson player (all subjects).

   A lesson file calls Lab.lesson({...}):
     id        'E-B03' (must exist in curriculum.js)
     requires  scripts to load first, relative to the field folder (<subject>/<field>/), e.g. ['sims/circuit.js']
     sim       () => simulation object (see below), called after `requires` loaded
     steps     list of steps:
       { type:'explain', text, sim? }
       { type:'predict', text, options:[...], answer:i, sim? }
       { type:'task',    text, goal: state => bool, done?, sim? }
       { type:'quiz',    questions:[{ q, options:[...], answer:i, explain? }] }
     All texts are {de, zh, en}. `sim` on a step is applied to the simulation on entering it.

   Simulation object:
     mount(stageEl, controlsEl, { changed })   build UI; call changed() after every user action
     apply(cfg)                                set state from a step's `sim` config
     state                                     read by task goals
     relabel()                                 language switched
*/
(function () {
  'use strict';
  const { I18N, Progress, Curriculum, Path, el, loadScript } = window.CC;
  const T = I18N.t, R = I18N.rich, U = I18N.ui;

  /* A lesson opened from a theme tour (touren.html, address ends in &t=<tour id>) leads on to the next stop of the tour. */
  const Tour = {
    id: new URLSearchParams(location.search).get('t'),
    S: { next: { de: 'Nächste Station der Tour:', zh: '路线的下一站：', en: 'Next stop of the tour:' }, end: { de: 'Letzte Station geschafft. Zurück zur Tour:', zh: '最后一站完成了。回到路线：', en: 'Last stop done. Back to the tour:' } },
    load() { return this.id ? loadScript('touren.js').catch(() => {}) : Promise.resolve(); },
    lessonUrl(id) { return Curriculum.lessonUrl(id) + '&t=' + encodeURIComponent(this.id); },
    at(id) {
      const tour = (window.VSPACE_TOURS || []).find(x => x.id === this.id);
      if (!tour) return null;
      const list = (tour.stops.some(s => s[0] === id) ? tour.stops : tour.later).map(s => s[0]), i = list.indexOf(id);
      return i < 0 ? null : { tour, i, n: list.length, next: list[i + 1] || null, url: 'touren.html?t=' + tour.id };
    }
  };

  const Player = {
    start(def) {
      this.def = def;
      this.info = Curriculum.find(def.id);
      this.steps = def.steps;
      this.rt = this.steps.map(() => ({}));
      this.dom = {
        title: document.getElementById('lesson-title'),
        meta: document.getElementById('lesson-meta'),
        stage: document.getElementById('stage'),
        controls: document.getElementById('sim-controls'),
        dots: document.getElementById('step-dots'),
        body: document.getElementById('step-body'),
        back: document.getElementById('btn-back'),
        next: document.getElementById('btn-next')
      };
      document.documentElement.style.setProperty('--field', this.info.field.color);
      CC.Store.set('last', def.id); // for "continue where you left off" on the home page
      CC.Store.set('subject', this.info.subject.id);

      this.sim = def.sim();
      window.__player = this; // debugging aid
      this.sim.mount(this.dom.stage, this.dom.controls, { changed: () => this.onSimChange() });
      // keep diagram labels inside their svg after every redraw (phone font is larger)
      if (window.MutationObserver && CC.keepInside) {
        const stage = this.dom.stage;
        const fit = () => stage.querySelectorAll('svg').forEach(svg => { if (!svg.closest('button')) CC.keepInside(svg); });
        new MutationObserver(fit).observe(stage, { childList: true, subtree: true, characterData: true });
        window.addEventListener('resize', fit);
        fit();
      }

      this.dom.back.addEventListener('click', () => this.go(this.i - 1));
      this.dom.next.addEventListener('click', () => {
        if (this.i < this.steps.length - 1) this.go(this.i + 1);
        else { const at = Tour.at(this.def.id); location.href = at ? at.url : Curriculum.homeUrl(this.info.subject.id, this.info.field.id); }
      });

      const saved = Progress.get(def.id);
      this.maxReached = Math.min(saved.max || 0, this.steps.length - 1);
      // Mark tasks already passed as done so revisiting does not block.
      for (let k = 0; k < this.maxReached; k++) this.rt[k].done = true;

      I18N.onChange(() => { this.sim.relabel(); this.renderHeader(); this.render(); });
      this.renderHeader();
      this.go(Math.min(saved.step || 0, this.maxReached), true);
      if (this.info.lesson.deep) Deep.mountToggle(this);
      // Web fonts change text widths: redraw once they are in, so label placement measured at the first
      // draw (CC.declutter / CC.clearTitles) is done again with the real font.
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { this.sim.relabel(); } catch (e) { /* ignore */ } });
    },

    renderHeader() {
      const { lesson, level, field } = this.info;
      document.title = T(lesson.title) + ' · ' + T(this.info.subject.name) + ' · vSpace';
      this.dom.title.textContent = T(lesson.title);
      const grades = T(level.gradeLabel);
      const pre = lesson.pre.map(id => Curriculum.find(id)).filter(Boolean);
      const crumbs = document.getElementById('lesson-crumbs');
      if (crumbs) {
        crumbs.innerHTML = '';
        const at = Tour.at(this.def.id);
        crumbs.append(at ? el('a', { href: at.url, text: `← ${T(at.tour.title)} (${at.i + 1}/${at.n})` }) : el('a', { href: Curriculum.homeUrl(field.subject, field.id), text: '← ' + T(field.name) }),
          ` · ${lesson.code} · ${T(level.name)} · ${grades}`);
      }
      this.dom.meta.innerHTML = '';
      if (pre.length) {
        this.dom.meta.append(el('span', { class: 'meta-pre' },
          U('prereq') + ': ',
          ...pre.map((p, i) => [i ? ', ' : '', p.lesson.status === 'ready'
            ? el('a', { href: Curriculum.lessonUrl(p.lesson.id), text: T(p.lesson.title) })
            : T(p.lesson.title)])
        ));
      }
    },

    go(i, initial) {
      if (i < 0 || i >= this.steps.length) return;
      const sequential = !initial && i === this.i + 1;
      this.i = i;
      const step = this.steps[i];
      if (sequential) {
        if (step.sim) this.sim.apply(step.sim);
      } else {
        // Jumping (resume, back, step dots): rebuild the sim state from all configs up to here.
        const merged = {};
        for (let k = 0; k <= i; k++) {
          const c = this.steps[k].sim;
          if (c) { Object.assign(merged, c); if (!c.locked) merged.locked = []; }
        }
        // 'hide' belongs to a single step (predict steps); never carry it over from earlier steps.
        merged.hide = (step.sim && step.sim.hide) || false; // true, or a list for sims that hide single values
        // The same holds for 'hideF', 'hideE' …: only the step that sets such a key hides something.
        for (const k in merged) if (/^hide./.test(k) && !(step.sim && k in step.sim)) merged[k] = false;
        this.sim.apply(merged);
      }
      // A task whose goal already holds on entry (e.g. "read the value") counts as done.
      if (step.type === 'task' && !this.rt[i].done && step.goal(this.sim.state)) this.rt[i].done = true;
      this.maxReached = Math.max(this.maxReached, i);
      Progress.update(this.def.id, { step: i, max: this.maxReached });
      this.render();
      if (!initial) {
        const panel = document.getElementById('panel');
        if (panel && panel.getBoundingClientRect().top < 0) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    onSimChange() {
      const step = this.steps[this.i];
      if (step.type === 'task' && !this.rt[this.i].done && step.goal(this.sim.state)) {
        this.rt[this.i].done = true;
        this.render();
      }
    },

    canAdvance() {
      const step = this.steps[this.i], rt = this.rt[this.i];
      if (step.type === 'predict') return rt.choice != null;
      if (step.type === 'task') return !!rt.done;
      if (step.type === 'quiz') return true;
      return true;
    },

    render() {
      this.renderDots();
      const step = this.steps[this.i], rt = this.rt[this.i];
      const body = this.dom.body;
      body.innerHTML = '';
      const TYPES = {
        explain: { de: 'Erklärung', zh: '讲解', en: 'Explanation' },
        predict: { de: 'Vermutung', zh: '预测', en: 'Prediction' },
        task:    { de: 'Experiment', zh: '动手实验', en: 'Experiment' },
        quiz:    { de: 'Quiz', zh: '小测验', en: 'Quiz' }
      };
      const panel = document.getElementById('panel');
      if (panel) panel.dataset.type = step.type;
      body.append(el('div', { class: 'step-head' },
        el('span', { class: 'step-type is-' + step.type, text: I18N.t(TYPES[step.type] || TYPES.explain) }),
        el('span', { class: 'step-count', text: U('stepOf').replace('{i}', this.i + 1).replace('{n}', this.steps.length) })));
      const fn = this['render_' + step.type];
      fn.call(this, body, step, rt);

      this.dom.back.disabled = this.i === 0;
      const last = this.i === this.steps.length - 1;
      this.dom.next.textContent = last ? U('finish') : U('next');
      this.dom.next.disabled = !this.canAdvance();
      this.dom.back.textContent = U('back');
      if (Deep.toggle) Deep.renderToggle(this);
    },

    renderDots() {
      const d = this.dom.dots;
      d.innerHTML = '';
      this.steps.forEach((s, k) => {
        const b = el('button', {
          type: 'button',
          class: 'dot' + (k === this.i ? ' is-current' : '') + (k < this.maxReached || (k === this.maxReached && this.canAdvanceAt(k)) ? ' is-done' : ''),
          'aria-label': `${U('step')} ${k + 1}`,
          disabled: k > this.maxReached,
          onclick: () => this.go(k)
        });
        d.append(b);
      });
    },
    canAdvanceAt(k) { const s = this.steps[k], rt = this.rt[k]; return s.type === 'explain' || (s.type === 'predict' && rt.choice != null) || (s.type === 'task' && rt.done); },

    render_explain(body, step) {
      body.append(el('div', { class: 'prose', html: R(step.text) }));
    },

    /** Stable shuffled order of n answer options (same order on every visit and in every language),
        so the right answer is not always in the same place. */
    order(key, n) {
      let h = 2166136261;
      for (const ch of this.def.id + '|' + key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
      const idx = [...Array(n).keys()];
      for (let i = n - 1; i > 0; i--) {
        h = Math.imul(h ^ (h >>> 13), 1103515245) + 12345 >>> 0;
        const j = h % (i + 1);
        [idx[i], idx[j]] = [idx[j], idx[i]];
      }
      return idx;
    },

    render_predict(body, step, rt) {
      body.append(el('div', { class: 'step-kicker', text: U('predict') }));
      body.append(el('div', { class: 'prose', html: R(step.text) }));
      const list = el('div', { class: 'choices' });
      this.order('p' + this.i, step.options.length).map(k => [step.options[k], k]).forEach(([o, k]) => {
        list.append(el('button', {
          type: 'button',
          class: 'choice' + (rt.choice === k ? ' is-picked' : ''),
          'aria-pressed': String(rt.choice === k),
          html: R(o).replace(/^<p>|<\/p>$/g, ''),
          onclick: () => { rt.choice = k; this.render(); }
        }));
      });
      body.append(list);
      if (rt.choice != null) {
        const ok = rt.choice === step.answer;
        body.append(el('div', { class: 'feedback ' + (ok ? 'is-ok' : 'is-info'), text: U(ok ? 'predictRight' : 'predictWrong') }));
      }
    },

    render_task(body, step, rt) {
      body.append(el('div', { class: 'prose', html: R(step.text) }));
      const box = el('div', { class: 'goal' + (rt.done ? ' is-done' : '') },
        el('span', { class: 'goal-mark', 'aria-hidden': 'true', text: rt.done ? '✓' : '' }),
        el('span', { text: rt.done ? U('taskDone') : U('task') + ' …' })
      );
      body.append(box);
      if (rt.done && step.done) body.append(el('div', { class: 'prose explain-after', html: R(step.done) }));
      if (!rt.done) {
        body.append(el('button', { type: 'button', class: 'link-btn', text: U('skip'),
          onclick: () => { rt.done = true; this.render(); } }));
      }
    },

    render_quiz(body, step, rt) {
      body.append(el('div', { class: 'step-kicker', text: U('quiz') }));
      rt.answers = rt.answers || step.questions.map(() => ({ tried: [], correct: false }));
      step.questions.forEach((q, qi) => {
        const a = rt.answers[qi];
        const block = el('div', { class: 'quiz-q' }, el('div', { class: 'prose', html: R(q.q) }));
        const list = el('div', { class: 'choices' });
        this.order('q' + this.i + '.' + qi, q.options.length).map(k => [q.options[k], k]).forEach(([o, k]) => {
          const isRight = k === q.answer;
          const tried = a.tried.includes(k);
          list.append(el('button', {
            type: 'button',
            class: 'choice' + (tried ? (isRight ? ' is-right' : ' is-wrong') : ''),
            disabled: a.correct && !isRight,
            html: R(o).replace(/^<p>|<\/p>$/g, ''),
            onclick: () => {
              if (a.correct) return;
              if (!a.tried.length && CC.Log) CC.Log.add('q', this.def.id, isRight);
              if (!a.tried.includes(k)) a.tried.push(k);
              if (isRight) a.correct = true;
              this.checkQuizDone(step, rt);
              this.render();
            }
          }));
        });
        block.append(list);
        const lastTry = a.tried[a.tried.length - 1];
        if (a.correct) {
          block.append(el('div', { class: 'feedback is-ok', html: `<strong>${U('correct')}</strong> ` + (q.explain ? R(q.explain).replace(/^<p>|<\/p>$/g, '') : '') }));
        } else if (lastTry != null) {
          // After two wrong tries the explanation is shown as help; the right answer still has to be picked.
          const help = a.tried.length >= 2 && q.explain;
          block.append(el('div', { class: 'feedback is-bad', text: U(help ? 'wrongTwice' : 'wrong') }));
          if (help) block.append(el('div', { class: 'feedback is-info', html: `<strong>${U('explanation')}</strong> ` + R(q.explain).replace(/^<p>|<\/p>$/g, '') }));
        }
        body.append(block);
      });
      if (Progress.isDone(this.def.id) && rt.answers.every(a => a.correct)) {
        body.append(el('div', { class: 'complete', text: '★ ' + U('lessonDone') }));
        const nx = Path.after(this.def.id), at = Tour.at(this.def.id);
        body.append(el('div', { class: 'after-lesson' },
          at ? el('a', { href: at.next ? Tour.lessonUrl(at.next) : at.url }, el('span', { text: T(at.next ? Tour.S.next : Tour.S.end) }), el('strong', { text: T(at.next ? Curriculum.find(at.next).lesson.title : at.tour.title) + ' →' })) : null,
          nx && !at ? el('a', { href: Curriculum.lessonUrl(nx.id) }, el('span', { text: U('pathNext').replace('{g}', nx.grade) }), el('strong', { text: T(Curriculum.find(nx.id).lesson.title) + ' →' })) : null,
          el('a', { href: 'review.html' }, el('span', { text: U('reviewHint') }), el('strong', { text: U('review') + ' →' }))));
      }
    },

    checkQuizDone(step, rt) {
      if (!rt.answers.every(a => a.correct)) return;
      if (CC.Log && !Progress.isDone(this.def.id)) CC.Log.add('l', this.def.id);
      Progress.update(this.def.id, Progress.isDone(this.def.id) ? { done: true } : { done: true, doneAt: CC.today() });
    }
  };

  // ---------- knowledge page ("Wissen") ----------
  /* A lesson whose curriculum row has { deep: true } has a knowledge page in <field>/deep/<id>.js, which calls
     Lab.deep({...}). It is loaded only when opened. Shape (all texts {de, zh, en}, rich text as in lessons):
       id, lead,
       seen      what you just did and saw, with the experiment's numbers (may contain a <table>)
       why       the explanation
       formula?  { intro?, eq: 'f = 1 / T', read, symbols: [['f', text], …], example, deeper? }
       mistakes  [{ claim, fix }]
       life      everyday life
       quiz      [{ q, options: [...], answer: i, explain }]
       ledger    numbers used in the texts, for _deep/check.js only (never shown):
                 [{ v: 2.27, calc: () => 1000 / 440, note: 'T at 440 Hz in ms' }, …] */
  const DT = {
    experiment: { de: 'Experiment', zh: '实验', en: 'Experiment' },
    wissen:     { de: 'Wissen', zh: '知识详解', en: 'Knowledge' },
    back:       { de: '← Zurück zum Experiment', zh: '← 回到实验', en: '← Back to the experiment' },
    seen:       { de: 'Das hast du gerade gesehen', zh: '你刚才看到了什么', en: 'What you just saw' },
    why:        { de: 'Warum ist das so?', zh: '为什么会这样？', en: 'Why is that?' },
    formula:    { de: 'Woher kommt die Formel?', zh: '公式从哪里来？', en: 'Where does the formula come from?' },
    mistakes:   { de: 'Hier passieren leicht Fehler', zh: '容易弄错的地方', en: 'Easy mistakes' },
    life:       { de: 'Wo du das wiederfindest', zh: '生活中哪里用得到', en: 'Where you meet this' },
    quiz:       { de: 'Prüf dich selbst', zh: '自测', en: 'Test yourself' },
    read:       { de: 'Gelesen:', zh: '读作：', en: 'Read:' },
    example:    { de: 'Mit den Zahlen aus dem Experiment', zh: '用实验里的数据算一算', en: 'With the numbers from the experiment' },
    deeper:     { de: 'Für Neugierige: noch etwas tiefer', zh: '想知道更多：再深一点', en: 'For the curious: a bit deeper' },
    wrong:      { de: 'Falsch gedacht:', zh: '错误想法：', en: 'Wrong idea:' },
    nextLesson: { de: 'Weiter mit:', zh: '下一课：', en: 'Next lesson:' },
    toggle:     { de: 'Ansicht', zh: '视图', en: 'View' }
  };
  const D = k => T(DT[k]);

  const Deep = {
    def: null, loading: null,
    /** May the toggle be shown? After the first prediction (or, without one, after the first step), or once seen. */
    unlocked(P) {
      if (Progress.get(P.def.id).deepSeen) return true;
      const k = P.steps.findIndex(s => s.type === 'predict');
      if (k < 0) return P.maxReached >= 1;
      return P.maxReached > k || P.rt[k].choice != null;
    },
    mountToggle(P) {
      const panel = document.getElementById('panel');
      this.toggle = el('div', { class: 'deep-toggle', role: 'group' });
      panel.prepend(this.toggle);
      this.renderToggle(P);
      this.view = el('section', { id: 'deep', class: 'deep', hidden: true, 'aria-live': 'polite' });
      document.body.append(this.view);
      window.addEventListener('hashchange', () => this.sync(P));
      I18N.onChange(() => { this.renderToggle(P); if (!this.view.hidden) this.render(P); });
      this.sync(P);
    },
    renderToggle(P) {
      const t = this.toggle;
      if (!t) return;
      t.innerHTML = '';
      t.hidden = !this.unlocked(P);
      t.setAttribute('aria-label', D('toggle'));
      const open = location.hash === '#wissen';
      t.append(
        el('button', { type: 'button', class: 'seg' + (open ? '' : ' is-on'), 'aria-pressed': String(!open), text: D('experiment'),
          onclick: () => this.close() }),
        el('button', { type: 'button', class: 'seg' + (open ? ' is-on' : ''), 'aria-pressed': String(open), text: D('wissen'),
          onclick: () => { if (location.hash !== '#wissen') { this.pushed = true; location.hash = 'wissen'; } } }));
    },
    close() {
      if (location.hash !== '#wissen') return;
      // went there from the experiment: step back in history, so the browser's back button stays natural
      if (this.pushed) { this.pushed = false; history.back(); return; } else history.replaceState(null, '', location.pathname + location.search);
      this.sync(Player);
    },
    sync(P) {
      const open = location.hash === '#wissen' && this.unlocked(P);
      if (location.hash === '#wissen' && !this.unlocked(P)) history.replaceState(null, '', location.pathname + location.search);
      this.renderToggle(P);
      document.body.classList.toggle('deep-open', open);
      const main = document.querySelector('main.lesson');
      if (main) main.inert = open;
      if (!open) { this.view.hidden = true; return; }
      Progress.update(P.def.id, { deepSeen: true });
      this.view.hidden = false;
      const bar = document.querySelector('.topbar');
      this.view.style.setProperty('--deep-top', (bar ? bar.getBoundingClientRect().height : 56) + 'px');
      if (this.def) { this.render(P); this.view.scrollTop = 0; return; }
      this.view.innerHTML = `<div class="deep-inner"><p class="deep-loading">…</p></div>`;
      if (!this.loading) {
        this.loading = loadScript(Lab._base + 'deep/' + P.def.id + '.js')
          .catch(err => { console.error(err); this.view.innerHTML = `<div class="deep-inner"><div class="feedback is-bad">${CC.esc(U('loadError'))}</div></div>`; });
      }
    },
    /** called by the page file */
    define(def) { this.def = def; this.rt = (def.quiz || []).map(() => ({ tried: [], correct: false })); if (!this.view.hidden) this.render(Player); },

    render(P) {
      const d = this.def, v = this.view, info = P.info;
      const prose = o => el('div', { class: 'prose', html: R(o) });
      const sections = [];
      const sec = (key, ...kids) => { sections.push(key); return el('section', { class: 'deep-sec', id: 'deep-' + key },
        el('h2', {}, el('span', { class: 'deep-num', text: String(sections.length) }), D(key)), ...kids); };
      const parts = [];
      if (d.seen) parts.push(sec('seen', prose(d.seen)));
      if (d.why) parts.push(sec('why', prose(d.why)));
      if (d.formula) {
        const f = d.formula, box = el('div', { class: 'deep-formula' });
        // Several formulas in one string are separated by 2+ spaces: keep each one together, so lines break only between them.
        box.append(el('div', { class: 'deep-eq formula' }, ...T(f.eq).trim().split(/\s{2,}/).flatMap(p => [el('span', { class: 'deep-eq-part', text: p }), ' '])));
        if (f.read) box.append(el('div', { class: 'deep-read' }, el('strong', { text: D('read') + ' ' }), el('span', { html: R(f.read).replace(/^<p>|<\/p>$/g, '') })));
        if (f.symbols && f.symbols.length) box.append(el('dl', { class: 'deep-symbols' },
          ...f.symbols.flatMap(([s, t]) => [el('dt', { class: 'formula', text: T(s) }), el('dd', { html: R(t).replace(/^<p>|<\/p>$/g, '') })])));
        const kids = [];
        if (f.intro) kids.push(prose(f.intro));
        kids.push(box);
        if (f.example) kids.push(el('div', { class: 'deep-example' }, el('div', { class: 'deep-kicker', text: D('example') }), prose(f.example)));
        if (f.deeper) kids.push(el('details', { class: 'deep-deeper' }, el('summary', { text: D('deeper') }), prose(f.deeper)));
        parts.push(sec('formula', ...kids));
      }
      if (d.mistakes && d.mistakes.length) parts.push(sec('mistakes', el('div', { class: 'deep-mistakes' },
        ...d.mistakes.map(m => el('div', { class: 'deep-mistake' },
          el('div', { class: 'deep-claim' }, el('span', { class: 'deep-x', 'aria-hidden': 'true', text: '✗' }),
            el('span', {}, el('strong', { text: D('wrong') + ' ' }), el('span', { html: R(m.claim).replace(/^<p>|<\/p>$/g, '') }))),
          prose(m.fix))))));
      if (d.life) {
        const kids = [prose(d.life)];
        const nx = Deep.nextLesson(info);
        if (nx) kids.push(el('a', { class: 'deep-next', href: Curriculum.lessonUrl(nx.id) }, el('span', { text: D('nextLesson') + ' ' }), el('strong', { text: T(nx.title) + ' →' })));
        parts.push(sec('life', ...kids));
      }
      if (d.quiz && d.quiz.length) parts.push(sec('quiz', ...d.quiz.map((q, qi) => this.renderQ(P, q, qi))));

      v.innerHTML = '';
      const inner = el('div', { class: 'deep-inner' });
      inner.append(
        el('div', { class: 'deep-top' },
          el('button', { type: 'button', class: 'btn deep-backbtn', text: D('back'), onclick: () => this.close() }),
          this.toggleClone()),
        el('div', { class: 'deep-crumbs', text: `${T(info.field.name)} · ${info.lesson.code} · ${T(info.level.gradeLabel)}` }),
        el('h1', { class: 'deep-title' }, T(info.lesson.title), el('span', { class: 'deep-tag', text: D('wissen') })),
        el('div', { class: 'deep-lead prose', html: R(d.lead) }),
        el('nav', { class: 'deep-chips' }, ...sections.map((k, i) => el('a', { href: '#wissen', 'data-k': k,
          onclick: e => { e.preventDefault(); const t = v.querySelector('#deep-' + k); if (t) v.scrollTo({ top: t.offsetTop - 8, behavior: 'smooth' }); } },
          el('span', { class: 'deep-num', text: String(i + 1) }), D(k)))),
        ...parts,
        el('div', { class: 'deep-bottom' }, el('button', { type: 'button', class: 'btn btn-primary', text: D('back'), onclick: () => this.close() })));
      v.append(inner);
    },
    toggleClone() {
      const c = this.toggle.cloneNode(false);
      c.hidden = false;
      c.append(el('button', { type: 'button', class: 'seg', 'aria-pressed': 'false', text: D('experiment'), onclick: () => this.close() }),
        el('button', { type: 'button', class: 'seg is-on', 'aria-pressed': 'true', text: D('wissen') }));
      return c;
    },
    renderQ(P, q, qi) {
      const a = this.rt[qi];
      const block = el('div', { class: 'quiz-q deep-q', id: 'deep-q' + qi },
        el('div', { class: 'prose', html: `<strong>${qi + 1}.</strong> ` + R(q.q).replace(/^<p>|<\/p>$/g, '') }));
      const list = el('div', { class: 'choices' });
      P.order('d' + qi, q.options.length).forEach(k => {
        const isRight = k === q.answer, tried = a.tried.includes(k);
        list.append(el('button', { type: 'button', class: 'choice' + (tried ? (isRight ? ' is-right' : ' is-wrong') : ''),
          disabled: a.correct && !isRight, html: R(q.options[k]).replace(/^<p>|<\/p>$/g, ''),
          onclick: () => {
            if (a.correct) return;
            if (!tried) a.tried.push(k);
            if (isRight) a.correct = true;
            const old = this.view.querySelector('#deep-q' + qi);
            old.replaceWith(this.renderQ(P, q, qi));
          } }));
      });
      block.append(list);
      if (a.correct) block.append(el('div', { class: 'feedback is-ok', html: `<strong>${U('correct')}</strong> ` + R(q.explain).replace(/^<p>|<\/p>$/g, '') }));
      else if (a.tried.length) {
        const help = a.tried.length >= 2;
        block.append(el('div', { class: 'feedback is-bad', text: U(help ? 'wrongTwice' : 'wrong') }));
        if (help) block.append(el('div', { class: 'feedback is-info', html: `<strong>${U('explanation')}</strong> ` + R(q.explain).replace(/^<p>|<\/p>$/g, '') }));
      }
      return block;
    },
    /** next ready lesson in the same field, in the field's teaching order */
    nextLesson(info) {
      const ls = info.field.lessons, i = ls.findIndex(l => l.id === info.lesson.id);
      for (let k = i + 1; k < ls.length; k++) if (ls[k].status === 'ready') return ls[k];
      return null;
    }
  };

  // ---------- page boot ----------
  window.Lab = {
    lesson(def) {
      // requires: 'path.js' (classic script) or { src: 'path.js', module: true } (ES module)
      const deps = (def.requires || []).map(r => typeof r === 'string' ? { src: r } : r);
      deps.reduce((p, d) => p.then(() => loadScript(Lab._base + d.src, d.module)), Promise.resolve())
        .then(() => Player.start(def))
        .catch(err => Lab.fail(U('loadError'), err));
    },
    deep(def) { Deep.define(def); },
    fail(msg, err) {
      if (err) console.error(err);
      const body = document.getElementById('step-body');
      if (body) body.innerHTML = `<div class="feedback is-bad">${CC.esc(msg)}</div>`;
      document.getElementById('btn-next').disabled = true;
      document.getElementById('btn-back').disabled = true;
    },
    boot() {
      I18N.mountSwitcher(document.getElementById('lang'));
      I18N.apply();
      const id = new URLSearchParams(location.search).get('id');
      const info = id && Curriculum.find(id);
      CC.mountSubjects(document.getElementById('subjects'), info ? info.subject.id : null);
      if (!info || info.lesson.status !== 'ready') return Lab.fail(U('notFound'));
      Lab._base = info.field.path + '/';
      Tour.load().then(() => loadScript(Lab._base + 'lessons/' + info.lesson.id + '.js')).catch(err => Lab.fail(U('loadError'), err));
    }
  };
})();
