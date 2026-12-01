/* Physik-Labor – core: storage, languages, progress, curriculum helpers.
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
    appName:      { de: 'Physik-Labor', zh: '物理实验室', en: 'Physics Lab' },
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
    lessonDone:   { de: 'Lektion abgeschlossen!', zh: '本课完成！', en: 'Lesson complete!' },
    prereq:       { de: 'Vorwissen', zh: '前置知识', en: 'Prerequisites' },
    summary:      { de: 'Zusammenfassung', zh: '小结', en: 'Summary' },
    notFound:     { de: 'Diese Lektion gibt es noch nicht.', zh: '这节课还没有做好。', en: 'This lesson does not exist yet.' },
    loadError:    { de: 'Die Lektion konnte nicht geladen werden.', zh: '课程加载失败。', en: 'The lesson could not be loaded.' },
    resetProgress:{ de: 'Fortschritt zurücksetzen', zh: '清除学习进度', en: 'Reset progress' },
    resetConfirm: { de: 'Wirklich den gesamten Fortschritt löschen?', zh: '确定要清除全部学习进度吗？', en: 'Really delete all progress?' }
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
    term(key, suffix = '') {
      const g = (window.GLOSSARY || {})[key];
      if (!g) return esc(key + suffix);
      // a word ending written right after the link ("[[volt]]s") belongs to the word, before the German hint
      const main = esc((g[lang] || g.de) + suffix);
      if (lang === 'de') return `<span class="term">${main}</span>`;
      return `<span class="term">${main}<span class="term-de" lang="de">${esc(g.de)}</span></span>`;
    },
    /** Authored lesson text → HTML. Supports [[term]], **bold**, blank-line paragraphs.
        Lesson text is trusted, hand-written content and may contain simple HTML. */
    rich(o) {
      const s = I18N.t(o)
        .replace(/\[\[([\w-]+)\]\]([A-Za-zÀ-ÖØ-öø-ÿ]*)/g, (m, k, suf) => I18N.term(k, suf))
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return s.split(/\n\s*\n/).map(p => p.trim())
        .map(p => /^<(table|div|ul|ol)/.test(p) ? p : `<p>${p}</p>`).join('');
    },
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
    reset() { Store.set('progress', {}); }
  };

  // ---------- curriculum ----------
  let cache = null;
  const Curriculum = {
    /** Expanded view of window.CURRICULUM. */
    data() {
      if (cache) return cache;
      const raw = window.CURRICULUM;
      const levels = raw.levels;
      const fields = raw.fields.map(f => {
        const lessons = f.lessons.map(row => {
          const [code, de, zh, en, opts = {}] = row;
          return {
            id: f.prefix + '-' + code,
            code,
            level: code[0],
            title: { de, zh, en },
            status: opts.status || 'planned',
            pre: opts.pre || [],
            field: f.id
          };
        });
        return Object.assign({}, f, { lessons });
      });
      cache = { levels, fields };
      return cache;
    },
    level(id) { return Curriculum.data().levels.find(l => l.id === id); },
    field(id) { return Curriculum.data().fields.find(f => f.id === id); },
    find(lessonId) {
      for (const f of Curriculum.data().fields) {
        const l = f.lessons.find(x => x.id === lessonId);
        if (l) return { field: f, lesson: l, level: Curriculum.level(l.level) };
      }
      return null;
    },
    lessonUrl(id) { return 'lesson.html?id=' + encodeURIComponent(id); }
  };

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
  // Each skin sets data-skin (colour tokens in style.css) and data-theme (light / dark base). 'auto' follows the system.
  // The same table is duplicated in the tiny inline script in the <head> of index.html and lesson.html (no flash).
  const SKINS = [
    { id: 'auto',   theme: null,    sw: ['#f5f6f8', '#0e1115', '#1f5fd6'], name: { de: 'Automatisch', zh: '跟随系统', en: 'Automatic' } },
    { id: 'light',  theme: 'light', sw: ['#f5f6f8', '#ffffff', '#1f5fd6'], name: { de: 'Hell', zh: '明亮', en: 'Light' } },
    { id: 'dark',   theme: 'dark',  sw: ['#0e1115', '#161a20', '#6b9bff'], name: { de: 'Dunkel', zh: '深色', en: 'Dark' } },
    { id: 'ocean',  theme: 'dark',  sw: ['#071a2b', '#0d2a40', '#2ec5d3'], name: { de: 'Ozean', zh: '海洋', en: 'Ocean' } },
    { id: 'forest', theme: 'light', sw: ['#eef3ea', '#ffffff', '#2f7d4a'], name: { de: 'Wald', zh: '森林', en: 'Forest' } },
    { id: 'paper',  theme: 'light', sw: ['#f4ecdd', '#fffaf0', '#b0412e'], name: { de: 'Papier', zh: '纸张', en: 'Paper' } },
    { id: 'chalk',  theme: 'dark',  sw: ['#1f3a2c', '#264636', '#f4d35e'], name: { de: 'Tafel', zh: '黑板', en: 'Chalkboard' } },
    { id: 'space',  theme: 'dark',  sw: ['#0d0a1f', '#17122f', '#c06cff'], name: { de: 'Weltraum', zh: '太空', en: 'Space' } }
  ];
  const SKIN_UI = { de: 'Farbschema', zh: '界面皮肤', en: 'Colour scheme' };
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
      btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4-4-7.4-9-7.4z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7.3" r="1.3"/><circle cx="15" cy="7.6" r="1.3"/></svg>';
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

  window.CC = { Store, I18N, Progress, Curriculum, Skin, el, esc, loadScript };
})();
