/* vSpace – helpers for the learning paths (paths.js) and for spaced repetition (review.html). Loaded after core.js. */
(function () {
  'use strict';
  const { Store, Progress, Curriculum } = window.CC;

  // ---------- learning path ----------
  const GRADES = [5, 6, 7, 8, 9, 10, 11, 12, 13];
  let where = null; // lesson id → { grade, subject, unit, extra }
  const split = s => (s || '').split(' ').filter(Boolean);
  const isReady = id => { const x = Curriculum.find(id); return !!x && x.lesson.status === 'ready'; };

  const Path = {
    GRADES,
    /** The chosen school year (also used by the review page and after a finished lesson). */
    grade() { const g = Store.get('pathGrade', null); return GRADES.includes(g) ? g : 8; },
    chosen() { return GRADES.includes(Store.get('pathGrade', null)); },
    setGrade(g) { Store.set('pathGrade', g); },
    /** Units of one year and subject: [{ title, core: [ids], extra: [ids] }] */
    units(grade, subject) {
      const rows = ((window.VSPACE_PATHS || {})[grade] || {})[subject] || [];
      return rows.map(([de, zh, en, core, extra]) => ({ title: { de, zh, en }, core: split(core).filter(isReady), extra: split(extra).filter(isReady) }));
    },
    /** All lesson ids of one year (one subject or all). */
    lessons(grade, subject) {
      return Object.keys((window.VSPACE_PATHS || {})[grade] || {}).filter(s => !subject || s === subject)
        .flatMap(s => Path.units(grade, s).flatMap(u => [...u.core, ...u.extra]));
    },
    of(id) {
      if (!where) {
        where = {};
        GRADES.forEach(g => Object.keys((window.VSPACE_PATHS || {})[g] || {}).forEach(s => Path.units(g, s).forEach((u, i) => {
          u.core.forEach(x => { where[x] = { grade: g, subject: s, unit: i, extra: false }; });
          u.extra.forEach(x => { where[x] = { grade: g, subject: s, unit: i, extra: true }; });
        })));
      }
      return where[id] || null;
    },
    /** First core lesson of the year that is not finished yet. */
    next(grade, subject) {
      return Path.units(grade, subject).flatMap(u => u.core).find(id => !Progress.isDone(id)) || null;
    },
    /** The unfinished core lesson that follows a lesson: rest of the year first, then the years after it. */
    after(id) {
      const p = Path.of(id);
      if (!p) return null;
      for (const g of GRADES.filter(x => x >= p.grade)) {
        const list = Path.units(g, p.subject).flatMap((u, i) => (g > p.grade || i >= p.unit ? u.core : []));
        const from = g === p.grade ? list.indexOf(id) + 1 : 0; // an extra lesson is not in the list: start with its own unit
        const hit = list.slice(from).find(x => x !== id && !Progress.isDone(x));
        if (hit) return { id: hit, grade: g };
      }
      return null;
    }
  };

  // ---------- spaced repetition (Leitner boxes) ----------
  /* cc.review = { 'E-B03.q1': [box, due day, times asked, times right] }   key: lesson + 'q' (lesson quiz) or 'd' (knowledge page) + number
     Right on the due day → next box, wrong → back to box 0 (asked again tomorrow). */
  const DAYS = [1, 2, 5, 12, 30, 75];
  const SRS = {
    DAYS,
    all() { return Store.get('review', {}); },
    lessonOf(key) { return key.slice(0, key.lastIndexOf('.')); },
    /** Keys that are due today or earlier, the longest overdue first. */
    due(subject) {
      const all = SRS.all(), t = CC.today();
      return Object.keys(all).filter(k => all[k][1] <= t).filter(k => {
        const x = Curriculum.find(SRS.lessonOf(k));
        return x && x.lesson.status === 'ready' && (!subject || x.subject.id === subject);
      }).sort((a, b) => all[a][1] - all[b][1] || all[a][0] - all[b][0]);
    },
    answer(key, ok) {
      const all = SRS.all(), t = CC.today(), r = all[key] || [0, t, 0, 0];
      const early = all[key] && r[1] > t;               // asked before its day: a right answer does not move it on
      if (!ok) { r[0] = 0; r[1] = t + DAYS[0]; }
      else if (!early) { r[0] = Math.min(r[0] + 1, DAYS.length - 1); r[1] = t + DAYS[r[0]]; }
      r[2]++; if (ok) r[3]++;
      all[key] = r;
      Store.set('review', all);
    }
  };

  // ---------- daily log (for the weekly report, bericht.html) ----------
  /* cc.log = { day: { l: [finished lessons], q: { lesson: [asked, right at once] }, r: { lesson: [ … ] }, u: { task type: [ … ] }, w: [workshop records], h: [experiments at home] } }
     q: quiz in the lesson, r: mixed review, u: calculation practice. Only in this browser. Days older than KEEP are dropped. */
  const KEEP = 400;
  const Log = {
    all() { return Store.get('log', {}); },
    add(kind, key, ok) {
      const all = Log.all(), t = CC.today(), d = all[t] = all[t] || {};
      if (kind === 'l' || kind === 'w' || kind === 'h') { d[kind] = d[kind] || []; if (!d[kind].includes(key)) d[kind].push(key); }
      else { const m = d[kind] = d[kind] || {}, r = m[key] = m[key] || [0, 0]; r[0]++; if (ok) r[1]++; }
      Object.keys(all).forEach(k => { if (+k < t - KEEP) delete all[k]; });
      Store.set('log', all);
    }
  };

  Object.assign(window.CC, { Path, SRS, Log });
})();
