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
  const { I18N, Progress, Curriculum, el, loadScript } = window.CC;
  const T = I18N.t, R = I18N.rich, U = I18N.ui;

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
        else location.href = Curriculum.homeUrl(this.info.subject.id, this.info.field.id);
      });

      const saved = Progress.get(def.id);
      this.maxReached = Math.min(saved.max || 0, this.steps.length - 1);
      // Mark tasks already passed as done so revisiting does not block.
      for (let k = 0; k < this.maxReached; k++) this.rt[k].done = true;

      I18N.onChange(() => { this.sim.relabel(); this.renderHeader(); this.render(); });
      this.renderHeader();
      this.go(Math.min(saved.step || 0, this.maxReached), true);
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
        crumbs.append(el('a', { href: Curriculum.homeUrl(field.subject, field.id), text: '← ' + T(field.name) }),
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
        merged.hide = !!(step.sim && step.sim.hide);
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
      }
    },

    checkQuizDone(step, rt) {
      if (rt.answers.every(a => a.correct)) Progress.update(this.def.id, { done: true });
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
      loadScript(Lab._base + 'lessons/' + info.lesson.id + '.js').catch(err => Lab.fail(U('loadError'), err));
    }
  };
})();
