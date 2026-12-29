/* vSpace – core: storage, languages, progress, curriculum helpers.
   Plain script (no ES modules) so pages open directly via file://. */
(function () {
  'use strict';

  // ---------- storage (never throws) ----------
  const Store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem('cc.' + key);
        return v == null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem('cc.' + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  // ---------- languages ----------
  const LANGS = [
    { id: 'de', label: 'DE', locale: 'de-DE' },
    { id: 'zh', label: '中文', locale: 'zh-CN' },
    { id: 'en', label: 'EN', locale: 'en-GB' }
  ];

  // Interface strings shared by all pages.
  const UI = {
    appName:      { de: 'vSpace', zh: 'vSpace', en: 'vSpace' },
    tagline:      { de: 'Physik zum Ausprobieren – von Klasse 5 bis zum Abitur.',
                    zh: '动手做的物理——从 5 年级到高中毕业。',
                    en: 'Hands-on physics – from year 5 to the Abitur.' },
    showUpTo:     { de: 'Zeige bis Klasse', zh: '显示到', en: 'Show up to year' },
    gradeShort:   { de: 'Kl.', zh: '年级', en: 'Yr' },
    all:          { de: 'alle', zh: '全部', en: 'all' },
    lessonsReady: { de: 'Lektionen verfügbar', zh: '节课可用', en: 'lessons available' },
    lessonsDone:  { de: 'abgeschlossen', zh: '已完成', en: 'completed' },
    of:           { de: 'von', zh: '/', en: 'of' },
    soon:         { de: 'bald', zh: '即将推出', en: 'soon' },
    later:        { de: 'kommt später', zh: '以后推出', en: 'coming later' },
    overview:     { de: 'Übersicht', zh: '总览', en: 'Overview' },
    back:         { de: 'Zurück', zh: '上一步', en: 'Back' },
    next:         { de: 'Weiter', zh: '下一步', en: 'Next' },
    finish:       { de: 'Zur Übersicht', zh: '返回总览', en: 'Back to overview' },
    skip:         { de: 'Überspringen', zh: '跳过', en: 'Skip' },
    step:         { de: 'Schritt', zh: '步骤', en: 'Step' },
    stepOf:       { de: 'Schritt {i} von {n}', zh: '第 {i} 步，共 {n} 步', en: 'Step {i} of {n}' },
    task:         { de: 'Aufgabe', zh: '任务', en: 'Task' },
    taskDone:     { de: 'Geschafft!', zh: '完成了！', en: 'Done!' },
    predict:      { de: 'Was vermutest du?', zh: '你猜会怎样？', en: 'What do you predict?' },
    predictRight: { de: 'Gut vermutet! Probiere es gleich aus.', zh: '猜对了！下一步亲手验证一下。', en: 'Good guess! Try it out next.' },
    predictWrong: { de: 'Mal sehen … Probiere es gleich aus und finde es heraus.', zh: '不一定哦……下一步亲手试试看。', en: "Let's see … try it out next and find out." },
    quiz:         { de: 'Teste dich', zh: '小测验', en: 'Check yourself' },
    correct:      { de: 'Richtig!', zh: '正确！', en: 'Correct!' },
    wrong:        { de: 'Noch nicht. Versuch es noch einmal.', zh: '还不对，再试一次。', en: 'Not yet. Try again.' },
    wrongTwice:   { de: 'Noch nicht. Lies die Erklärung und wähle dann die richtige Antwort.', zh: '还不对。读一读下面的解析，再选出正确答案。', en: 'Not yet. Read the explanation, then pick the right answer.' },
    explanation:  { de: 'Erklärung:', zh: '解析：', en: 'Explanation:' },
    lessonDone:   { de: 'Lektion abgeschlossen!', zh: '本课完成！', en: 'Lesson complete!' },
    prereq:       { de: 'Vorwissen', zh: '前置知识', en: 'Prerequisites' },
    summary:      { de: 'Zusammenfassung', zh: '小结', en: 'Summary' },
    notFound:     { de: 'Diese Lektion gibt es noch nicht.', zh: '这节课还没有做好。', en: 'This lesson does not exist yet.' },
    loadError:    { de: 'Die Lektion konnte nicht geladen werden.', zh: '课程加载失败。', en: 'The lesson could not be loaded.' },
    resetProgress:{ de: 'Fortschritt zurücksetzen', zh: '清除学习进度', en: 'Reset progress' },
    resetConfirm: { de: 'Wirklich den gesamten Fortschritt löschen?', zh: '确定要清除全部学习进度吗？', en: 'Really delete all progress?' },
    // Laborjournal home page (2026-12)
    brandSub:     { de: 'Labor', zh: '实验室', en: 'Lab' },
    subjects:     { de: 'Fächer', zh: '学科', en: 'Subjects' },
    statLessons:  { de: 'Lektionen', zh: '节课', en: 'Lessons' },
    statFields:   { de: 'Gebiete', zh: '个领域', en: 'Fields' },
    statDone:     { de: 'Erledigt', zh: '已完成', en: 'Done' },
    continueAt:   { de: 'Weiter, wo du warst', zh: '继续上次的课', en: 'Continue where you left off' },
    startHere:    { de: 'Hier anfangen', zh: '从这里开始', en: 'Start here' },
    contents:     { de: 'Inhaltsverzeichnis', zh: '目录', en: 'Contents' },
    upTo:         { de: 'bis {g}', zh: '到 {g} 年级', en: 'up to {g}' },
    gradesShown:  { de: 'Klassenstufe', zh: '年级', en: 'Year' },
    inPrep:       { de: 'In Vorbereitung', zh: '筹备中', en: 'In preparation' },
    otherSubject: { de: 'Weiteres Fach', zh: '其它学科', en: 'Another subject' },
    openSubject:  { de: 'Öffnen →', zh: '进入 →', en: 'Open →' },
    pathNext:     { de: 'Weiter im Lernweg (Klasse {g})', zh: '学习路线的下一课（{g} 年级）', en: 'Next on the learning path (year {g})' },
    review:       { de: 'Gemischt wiederholen', zh: '混合复习', en: 'Mixed review' },
    reviewHint:   { de: 'Damit es im Kopf bleibt', zh: '想记得更牢', en: 'To make it stick' },
    stepShort:    { de: 'Schritt {i}/{n}', zh: '第 {i}/{n} 步', en: 'Step {i}/{n}' }
  };

  function guessLang() {
    const n = (navigator.language || 'de').toLowerCase();
    if (n.startsWith('zh')) return 'zh';
    if (n.startsWith('en')) return 'en';
    return 'de';
  }

  let lang = Store.get('lang', null);
  if (!LANGS.some(l => l.id === lang)) lang = guessLang();
  const listeners = [];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const I18N = {
    LANGS,
    get lang() { return lang; },
    get locale() { return LANGS.find(l => l.id === lang).locale; },

    /** Pick the current language from {de,zh,en}; strings pass through. */
    t(o) {
      if (o == null) return '';
      if (typeof o === 'string' || typeof o === 'number') return String(o);
      return o[lang] ?? o.de ?? o.en ?? '';
    },
    ui(key) { return UI[key] ? I18N.t(UI[key]) : key; },

    /** Plain text of a glossary term in the current language. */
    termText(key) {
      const g = (window.GLOSSARY || {})[key];
      return g ? (g[lang] || g.de) : key;
    },
    /** Term as HTML; outside German, the German word is shown alongside. */
    term(key, suffix = '', shown = null) {
      const g = (window.GLOSSARY || {})[key];
      if (!g) return esc((shown ?? key) + suffix);
      // a word ending written right after the link ("[[volt]]s") belongs to the word, before the German hint;
      // "[[key|shown text]]" shows the author's wording (an inflected form) instead of the glossary entry
      const main = esc((shown ?? (g[lang] || g.de)) + suffix);
      if (lang === 'de') return `<span class="term">${main}</span>`;
      return `<span class="term">${main}<span class="term-de" lang="de">${esc(g.de)}</span></span>`;
    },
    /** Authored lesson text → HTML. Supports [[term]], **bold**, blank-line paragraphs, single line breaks.
        Lesson text is trusted, hand-written content and may contain simple HTML. */
    rich(o) {
      const s = I18N.t(o)
        .replace(/\[\[([\w-]+)\]\]([A-Za-zÀ-ÖØ-öø-ÿ]*)/g, (m, k, suf) => I18N.term(k, suf))
        .replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, (m, k, shown) => I18N.term(k, '', shown))
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return I18N.vecMarks(s.split(/\n\s*\n/).map(p => p.trim())
        .map(p => /^<(table|div|ul|ol)/.test(p) ? p : `<p>${p.replace(/\s*\n\s*/g, '<br>')}</p>`).join(''));
    },
    /** Vector arrows: "x⃗", "AB⃗" (combining U+20D7) → <span class="vec">x</span>; many fonts lack the combining
        arrow, so CSS draws a plain → above the letters instead. */
    vecMarks(html) { return html.replace(/([A-Za-z0-9]{1,2})\u20D7/g, '<span class="vec">$1</span>'); },
    /** Plain text with vector arrows → safe HTML. */
    vec(text) { return I18N.vecMarks(esc(text)); },
    /** Number in the local format (comma decimal in German). */
    num(x, digits = 2) {
      return Number(x).toLocaleString(I18N.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    },
    set(id) {
      if (!LANGS.some(l => l.id === id) || id === lang) return;
      lang = id;
      Store.set('lang', id);
      applyDocLang();
      I18N.apply();
      listeners.forEach(fn => fn(id));
    },
    onChange(fn) { listeners.push(fn); },
    /** Fill every [data-ui] element with its interface string. */
    apply(root = document) {
      root.querySelectorAll('[data-ui]').forEach(e => { e.textContent = I18N.ui(e.dataset.ui); });
    },
    /** Build the DE | 中文 | EN switcher inside a container. */
    mountSwitcher(container) {
      container.classList.add('lang-switch');
      container.setAttribute('role', 'group');
      container.setAttribute('aria-label', 'Sprache / 语言 / Language');
      const draw = () => {
        container.innerHTML = '';
        LANGS.forEach(l => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = l.label;
          b.setAttribute('aria-pressed', String(l.id === lang));
          b.addEventListener('click', () => I18N.set(l.id));
          container.appendChild(b);
        });
      };
      draw();
      I18N.onChange(draw);
    }
  };

  function applyDocLang() {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  }
  applyDocLang();

  // ---------- progress ----------
  const Progress = {
    all() { return Store.get('progress', {}); },
    get(id) { return Progress.all()[id] || {}; },
    update(id, patch) {
      const p = Progress.all();
      p[id] = Object.assign({}, p[id], patch);
      Store.set('progress', p);
    },
    isDone(id) { return !!Progress.get(id).done; },
    /** Forget finished lessons, the state of the mixed review, the workshop results, the calculation practice, the daily log and the experiments at home. */
    reset() { ['progress', 'review', 'challenges', 'challengeDraft', 'practice', 'log', 'versuche', 'wettbewerb'].forEach(k => Store.set(k, {})); }
  };

  // ---------- curriculum (all subjects) ----------
  // subjects.js defines window.VSPACE (levels + subject list); each ready subject's <dir>/curriculum.js
  // adds window.CURRICULA[<id>] = { fields }. Lesson ids are global: prefix + '-' + code.
  let cache = null;
  const Curriculum = {
    build() {
      if (cache) return cache;
      const V = window.VSPACE, C = window.CURRICULA || {};
      const levels = V.levels, seenPrefix = {}, seenField = {};
      const subjects = V.subjects.map(sub => {
        const raw = C[sub.id];
        const s = Object.assign({}, sub, { status: raw ? sub.status : 'soon' });
        s.fields = (raw ? raw.fields : []).map(f => {
          if (seenPrefix[f.prefix]) console.warn('vSpace: lesson prefix used twice:', f.prefix);
          if (seenField[f.id]) console.warn('vSpace: field id used twice:', f.id);
          seenPrefix[f.prefix] = seenField[f.id] = true;
          const lessons = f.lessons.map(row => {
            const [code, de, zh, en, opts = {}] = row;
            return {
              id: f.prefix + '-' + code, code, level: code[0], title: { de, zh, en },
              status: opts.status || 'planned', pre: opts.pre || [], deep: !!opts.deep, field: f.id, subject: sub.id
            };
          });
          return Object.assign({}, f, { lessons, subject: sub.id, path: sub.dir + '/' + f.dir });
        });
        return s;
      });
      cache = { levels, subjects };
      return cache;
    },
    subjects() { return Curriculum.build().subjects; },
    subject(id) { return Curriculum.subjects().find(s => s.id === id); },
    /** { levels, fields } of one subject (default: physics). */
    data(subjectId = 'physik') {
      const s = Curriculum.subject(subjectId);
      return { levels: Curriculum.build().levels, fields: s ? s.fields : [] };
    },
    level(id) { return Curriculum.build().levels.find(l => l.id === id); },
    field(id) {
      for (const s of Curriculum.subjects()) { const f = s.fields.find(x => x.id === id); if (f) return f; }
      return null;
    },
    find(lessonId) {
      for (const s of Curriculum.subjects()) for (const f of s.fields) {
        const l = f.lessons.find(x => x.id === lessonId);
        if (l) return { subject: s, field: f, lesson: l, level: Curriculum.level(l.level) };
      }
      return null;
    },
    lessonUrl(id) { return 'lesson.html?id=' + encodeURIComponent(id); },
    homeUrl(subjectId, fieldId) { return 'index.html?s=' + encodeURIComponent(subjectId) + (fieldId ? '#' + fieldId : ''); }
  };

  /** Subject tabs in the top bar (ready subjects link to their home page, the others are greyed out). */
  function mountSubjects(container, currentId) {
    if (!container) return;
    const draw = () => {
      container.innerHTML = '';
      container.setAttribute('aria-label', I18N.ui('subjects'));
      Curriculum.subjects().forEach(s => {
        const ready = s.status === 'ready';
        const n = s.fields.reduce((k, f) => k + f.lessons.filter(l => l.status === 'ready').length, 0);
        const node = el(ready ? 'a' : 'span', {
          class: s.id === currentId ? 'is-on' : ready ? '' : 'is-soon',
          href: ready ? Curriculum.homeUrl(s.id) : null,
          'aria-current': s.id === currentId ? 'page' : null
        }, el('span', { text: I18N.t(s.name) }), ' ', el('small', { text: ready ? String(n) : I18N.ui('soon') }));
        container.append(node);
      });
    };
    draw();
    I18N.onChange(draw);
  }

  // ---------- tiny DOM helper ----------
  function el(tag, attrs, ...children) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k === 'html') e.innerHTML = v;
        else if (k === 'text') e.textContent = v;
        else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      }
    }
    children.flat().forEach(c => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }

  /** Number of the local calendar day (for spaced repetition). */
  function today() { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }

  /** Load a classic script; resolves when it ran. */
  function loadScript(src, module) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      if (module) s.type = 'module';
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('load failed: ' + src));
      document.head.appendChild(s);
    });
  }

  // ---------- skins (colour themes) ----------
  // Since the Laborjournal redesign (2026-12) there are only light and dark; 'auto' follows the system.
  // Older saved skins (ocean, paper, …) fall back to 'auto'.
  // The same table is duplicated in the tiny inline script in the <head> of index.html and lesson.html (no flash).
  const SKINS = [
    { id: 'auto',  theme: null,    sw: ['#f2efe6', '#141a18', '#c44832'], name: { de: 'Automatisch', zh: '跟随系统', en: 'Automatic' } },
    { id: 'light', theme: 'light', sw: ['#f2efe6', '#fbf9f3', '#c44832'], name: { de: 'Hell', zh: '浅色', en: 'Light' } },
    { id: 'dark',  theme: 'dark',  sw: ['#141a18', '#1c2320', '#e8775f'], name: { de: 'Dunkel', zh: '深色', en: 'Dark' } }
  ];
  const SKIN_UI = { de: 'Hell / Dunkel', zh: '浅色 / 深色', en: 'Light / dark' };
  const Skin = {
    list: SKINS,
    get() { const s = Store.get('skin', 'auto'); return SKINS.some(k => k.id === s) ? s : 'auto'; },
    apply(id) {
      const k = SKINS.find(x => x.id === id) || SKINS[0], root = document.documentElement;
      if (k.id === 'auto') { delete root.dataset.skin; delete root.dataset.theme; }
      else { root.dataset.skin = k.id; root.dataset.theme = k.theme; }
      window.dispatchEvent(new CustomEvent('cc-skin', { detail: k.id }));
    },
    set(id) { Store.set('skin', id); Skin.apply(id); },
    /** Palette button with a popover of all skins. */
    mountPicker(container) {
      container.classList.add('skin-picker');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skin-btn';
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor"/></svg>';
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', 'false');
      const pop = document.createElement('div');
      pop.className = 'skin-pop';
      pop.hidden = true;
      const close = () => { pop.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
      const draw = () => {
        btn.title = I18N.t(SKIN_UI);
        btn.setAttribute('aria-label', I18N.t(SKIN_UI));
        pop.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'skin-pop-title';
        head.textContent = I18N.t(SKIN_UI);
        pop.appendChild(head);
        const cur = Skin.get();
        SKINS.forEach(k => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'skin-opt';
          b.setAttribute('aria-pressed', String(k.id === cur));
          const sw = document.createElement('span');
          sw.className = 'skin-sw';
          sw.style.background = k.id === 'auto'
            ? `linear-gradient(135deg, ${k.sw[0]} 50%, ${k.sw[1]} 50%)`
            : `linear-gradient(135deg, ${k.sw[0]} 0 45%, ${k.sw[1]} 45% 70%, ${k.sw[2]} 70%)`;
          const nm = document.createElement('span');
          nm.textContent = I18N.t(k.name);
          b.append(sw, nm);
          b.addEventListener('click', () => { Skin.set(k.id); draw(); close(); btn.focus(); });
          pop.appendChild(b);
        });
      };
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const open = pop.hidden;
        pop.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        if (open) { draw(); const p = pop.querySelector('[aria-pressed="true"]'); if (p) p.focus(); }
      });
      document.addEventListener('click', e => { if (!container.contains(e.target)) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { close(); btn.focus(); } });
      container.append(btn, pop);
      draw();
      I18N.onChange(draw);
    }
  };
  Skin.apply(Skin.get());
  const skinSlot = document.getElementById('skin');
  if (skinSlot) Skin.mountPicker(skinSlot);

  /** Keep SVG labels from covering each other: labels are placed in order; one that overlaps an
      earlier label is moved by its own height (dir -1 = up, +1 = down), at most "tries" times.
      "fixed" are elements that never move but must not be covered either.
      Overlap is tested on screen boxes, so rotated labels work too (they move along their own y).
      Needs the SVG to be shown (uses getBBox / getBoundingClientRect). Returns nothing. */
  function declutter(labels, dir = -1, tries = 3, fixed = []) {
    const placed = fixed.filter(Boolean).map(e => e.getBoundingClientRect()).filter(r => r.width);
    const hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
    for (const t of labels) {
      if (!t || !t.getBBox) continue;
      let r = t.getBoundingClientRect();
      if (!r.width) continue;
      for (let k = 0; k < tries && placed.some(p => hit(r, p)); k++) {
        t.setAttribute('y', +t.getAttribute('y') + dir * t.getBBox().height * 0.95);
        r = t.getBoundingClientRect();
      }
      placed.push(r);
    }
  }

  /** A chart title (one SVG <text>) that covers another label of the same SVG – typically the y-axis
      label at the top left on a phone – is moved sideways just far enough; if there is no room it
      is set smaller (90 %, then 80 %) and tried again. Call it after the whole chart is drawn. */
  function clearTitle(title, gap = 6) {
    const svg = title && title.ownerSVGElement;
    if (!svg) return;
    const box = svg.getBoundingClientRect(), vb = svg.viewBox && svg.viewBox.baseVal;
    if (!box.width || !vb || !vb.width) return;
    const k = vb.width / box.width;                                   // SVG units per screen pixel
    const others = [...svg.querySelectorAll('text')].filter(t => t !== title && t.textContent.trim())
      .map(t => t.getBoundingClientRect()).filter(r => r.width);
    const hits = r => others.filter(o => o.left < r.right && r.left < o.right
      && Math.min(o.bottom, r.bottom) - Math.max(o.top, r.top) > 0.3 * Math.min(o.height, r.height));
    const x0 = +title.getAttribute('x');
    for (const size of [null, '90%', '80%']) {
      if (size) title.style.fontSize = size;
      title.setAttribute('x', x0);
      const r = title.getBoundingClientRect(), h = hits(r);
      if (!h.length) return;
      const right = Math.max(...h.map(o => o.right)) + gap - r.left;   // move right past the labels it covers
      const left = r.right - Math.min(...h.map(o => o.left)) + gap;    // or left past them
      for (const dx of [right, -left]) {
        const nr = { left: r.left + dx, right: r.right + dx, top: r.top, bottom: r.bottom, height: r.height };
        if (nr.left >= box.left && nr.right <= box.right && !hits(nr).length) { title.setAttribute('x', x0 + dx * k); return; }
      }
    }
    title.style.fontSize = '';
    title.setAttribute('x', x0);
  }

  /** clearTitle for every title of a chart SVG (texts at the top, y <= maxY). */
  function clearTitles(svg, maxY = 22) {
    if (svg) [...svg.querySelectorAll('text')].filter(t => +t.getAttribute('y') <= maxY).forEach(t => clearTitle(t));
  }

  // Safety net for diagram labels: a text that sticks out of the svg (the phone font is about 1.5× larger) is moved
  // back inside; a text wider than the whole picture is also made smaller. Texts in transformed groups (rotated axis
  // labels etc.) are left alone. Runs again on every redraw (see lesson.js), so earlier corrections are undone first.
  function keepInside(svg, pad = 3) {
    const vb = svg && svg.viewBox && svg.viewBox.baseVal;
    if (!vb || !vb.width) return;
    const sr = svg.getBoundingClientRect();
    if (!sr.width) return;
    const k = vb.width / sr.width;
    for (const t of svg.querySelectorAll('text')) {
      if (t.hasAttribute('data-fit')) { t.removeAttribute('transform'); t.style.fontSize = ''; t.removeAttribute('data-fit'); }
      else if (t.closest('[transform]')) continue;
      if (t.ownerSVGElement !== svg) continue;
      let r = t.getBoundingClientRect();
      if (!r.width) continue;
      let shrunk = false;
      if (r.width * k > vb.width - 2 * pad) {
        t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * (vb.width - 2 * pad) / (r.width * k)).toFixed(1) + 'px';
        shrunk = true; r = t.getBoundingClientRect();
      }
      const L = (sr.left - r.left) * k, R = (r.right - sr.right) * k, T = (sr.top - r.top) * k, B = (r.bottom - sr.bottom) * k;
      // the box of a text line includes line spacing above and below the glyphs: vertically only an overshoot of more
      // than 30 % of the line height is really cut off, and only that much is corrected
      const tv = 0.3 * r.height * k;
      const dx = L > 0.5 ? L + pad : R > 0.5 ? -(R + pad) : 0, dy = T > tv ? T - tv : B > tv ? -(B - tv) : 0;
      if (dx || dy) t.setAttribute('transform', `translate(${dx.toFixed(1)},${dy.toFixed(1)})`);
      if (dx || dy || shrunk) t.setAttribute('data-fit', '');
    }
  }

  window.CC = { Store, I18N, Progress, Curriculum, Skin, el, esc, today, loadScript, mountSubjects, declutter, clearTitle, clearTitles, keepInside };
})();
