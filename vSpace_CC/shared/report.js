/* vSpace – weekly report (bericht.html): what was done from Monday to Sunday, from the daily log (Log in shared/path.js, cc.log).
   html(week, lang) builds the report as text; the page shows it in the current language, the saved file holds all three
   (switched with CSS only, no script). Nothing is sent anywhere: the child saves, prints or shares the file. No names in it. */
(function () {
  'use strict';
  const { I18N, Curriculum, Path, SRS, Log, el, esc } = window.CC, T = I18N.t, L = (de, zh, en) => ({ de, zh, en });
  const S = {
    title: L('Wochenbericht', '学习周报', 'Weekly report'),
    lede: L('So war deine Woche im Labor. Der Bericht bleibt in diesem Browser, bis du ihn selbst weitergibst.', '这是你这一周在实验室的学习情况。周报只留在这个浏览器里，要不要给别人看由你决定。', 'This was your week in the lab. The report stays in this browser until you pass it on yourself.'),
    prev: L('← Woche davor', '← 上一周', '← Week before'), next: L('Woche danach →', '下一周 →', 'Week after →'), share: L('Teilen …', '分享……', 'Share …'), save: L('Als Datei speichern', '保存为文件', 'Save as a file'), print: L('Drucken', '打印', 'Print'),
    since: L('Aufgezeichnet wird seit dem {d}. Ältere Lektionen zählen im Lernweg, aber nicht hier. Auf einem anderen Gerät gelernt? Dann übertrage zuerst den Fortschritt.', '记录从 {d} 开始。更早学完的课算在学习路线里，但不在这里。如果在别的设备上学过，请先转移进度。', 'Records start on {d}. Older lessons count in the learning path but not here. Did you learn on another device? Then transfer the progress first.'),
    none: L('In dieser Woche ist noch nichts aufgezeichnet. Sobald du eine Lektion abschließt oder Fragen beantwortest, steht es hier.', '这一周还没有记录。学完一节课或答过题以后，这里就会显示。', 'Nothing has been recorded this week yet. As soon as you finish a lesson or answer questions, it appears here.'),
    days: L('Tage aktiv', '学习天数', 'active days'), les: L('Lektionen', '学完的课', 'lessons'), ask: L('Fragen', '答过的题', 'questions'), calc: L('Rechenaufgaben', '计算题', 'calculations'),
    calcN: L('Rechnen', '计算', 'Calculating'), before: L('Vorwoche: {n}', '上周：{n}', 'week before: {n}'), chart: L('Fragen und Rechenaufgaben pro Tag', '每天的答题数和计算题数', 'Questions and calculations per day'), dayL: L('{d}: {n}', '{d}：{n}', '{d}: {n}'),
    done: L('Abgeschlossene Lektionen', '学完的课', 'Finished lessons'), noDone: L('Diese Woche keine neue Lektion.', '这一周没有学完新课。', 'No new lesson this week.'),
    right: L('Richtig beim ersten Versuch', '第一次就答对', 'Right at the first try'), q: L('Fragen in den Lektionen', '课内小测', 'Questions in the lessons'), r: L('Gemischte Wiederholung', '混合复习', 'Mixed review'), rate: L('{a} von {b} ({p} %)', '{b} 题对 {a} 题（{p} %）', '{a} of {b} ({p} %)'),
    work: L('Neue Bestwerte in der Werkstatt', '挑战工坊的新纪录', 'New records in the workshop'),
    home: L('Versuche zu Hause', '家庭实验', 'Experiments at home'),
    stuck: L('Hier hakt es noch', '还不太稳的地方', 'Still a bit shaky'), stuckP: L('{a} von {b} sofort richtig', '{b} 题中 {a} 题一次就对', '{a} of {b} right at once'), noStuck: L('Nichts Auffälliges: Bei allen Themen mit mindestens drei Antworten war über die Hälfte sofort richtig.', '没有明显的薄弱点：答过至少三题的主题，都有一半以上一次就对。', 'Nothing striking: in every topic with at least three answers more than half were right at once.'),
    plan: L('Vorschlag für die nächsten Tage', '接下来几天的建议', 'Suggestion for the next days'), pNext: L('Nächste Lektion in {s}: {t}', '{s}的下一课：{t}', 'Next lesson in {s}: {t}'), pCalc: L('Rechnen üben: {t}', '计算练习：{t}', 'Practise calculating: {t}'), pDue: L('Gemischt wiederholen (fällig bis Sonntag: {n})', '混合复习（到星期天该复习：{n} 题）', 'Mixed review (due by Sunday: {n})'),
    file: L('Erstellt am {d} mit vSpace.', '由 vSpace 生成，日期：{d}。', 'Made with vSpace on {d}.')
  };
  const LOC = { de: 'de-DE', zh: 'zh-CN', en: 'en-GB' }, tr = (o, l) => o[l] || o.de, fill = (s, l, o) => tr(s, l).replace(/\{(\w+)\}/g, (m, k) => (k in o ? o[k] : m));
  const date = (t, l, f) => new Date(t * 864e5).toLocaleDateString(LOC[l], Object.assign({ timeZone: 'UTC' }, f || { day: 'numeric', month: 'long', year: 'numeric' }));
  const monday = t => t - (t + 3) % 7, lesson = id => Curriculum.find(id), types = () => window.VSPACE_UEBUNG.types;
  let week = monday(CC.today());

  /** sums of one week; m: Monday */
  function sum(m) {
    const all = Log.all(), o = { m, perDay: [], days: 0, l: [], w: [], h: [], q: [0, 0], r: [0, 0], u: [0, 0], topic: {}, calc: {} };
    for (let i = 0; i < 7; i++) {
      const d = all[m + i]; let n = 0; if (d) o.days++;
      ['q', 'r', 'u'].forEach(k => Object.entries((d && d[k]) || {}).forEach(([id, [a, b]]) => { o[k][0] += a; o[k][1] += b; n += a; const z = k === 'u' ? o.calc : o.topic, x = z[id] = z[id] || [0, 0]; x[0] += a; x[1] += b; }));
      ((d && d.l) || []).forEach(id => { if (lesson(id) && !o.l.includes(id)) o.l.push(id); }); ((d && d.w) || []).forEach(k => { if (!o.w.includes(k)) o.w.push(k); }); ((d && d.h) || []).forEach(k => { if (!o.h.includes(k)) o.h.push(k); }); o.perDay.push(n);
    }
    const weak = z => Object.entries(z).filter(([, [a, b]]) => a >= 3 && b / a <= 0.5).sort((x, y) => x[1][1] / x[1][0] - y[1][1] / y[1][0]);
    o.weakT = weak(o.topic).filter(([id]) => lesson(id)).slice(0, 5); o.weakC = weak(o.calc).filter(([id]) => types().some(t => t.id === id)).slice(0, 4); return o;
  }
  /** what to do next: from the state of today, so it is shown for the current week only */
  function plan(o, l) {
    const g = Path.grade(), subs = Curriculum.subjects().filter(s => s.status === 'ready').map(s => s.id), mine = [...new Set([...o.l, ...Object.keys(o.topic)].map(id => lesson(id)).filter(Boolean).map(x => x.subject.id))], out = [];
    [...mine, ...subs.filter(s => !mine.includes(s))].slice(0, 3).forEach(s => { const id = Path.next(g, s); if (id) out.push([fill(S.pNext, l, { s: tr(lesson(id).subject.name, l), t: tr(lesson(id).lesson.title, l) }), Curriculum.lessonUrl(id)]); });
    o.weakC.slice(0, 2).forEach(([id]) => out.push([fill(S.pCalc, l, { t: tr(types().find(t => t.id === id).title, l) }), 'ueben.html?t=' + id]));
    const all = SRS.all(), n = Object.keys(all).filter(k => all[k][1] <= o.m + 6 && lesson(SRS.lessonOf(k))).length; if (n) out.push([fill(S.pDue, l, { n }), 'review.html']); return out;
  }
  /** the report as HTML; links only on the page (link = true), the saved file is for reading */
  function html(m, l, link) {
    const o = sum(m), v = sum(m - 7), X = (s, p) => esc(p ? fill(s, l, p) : tr(s, l)), a = (text, href) => (link && href ? `<a href="${esc(href)}">${esc(text)}</a>` : esc(text));
    const head = `<h2 class="rep-week">${esc(date(m, l, { day: 'numeric', month: 'long' }))} – ${esc(date(m + 6, l))}</h2>`; if (!o.days) return head + `<p>${X(S.none)}</p>`;
    const zahl = (n, old, s) => `<div><b>${n}</b><span>${X(s)}</span><small>${X(S.before, { n: old })}</small></div>`, quote = ([n, k]) => X(S.rate, { a: k, b: n, p: Math.round(k / n * 100) });
    const max = Math.max(1, ...o.perDay), tag = i => date(m + i, l, { weekday: 'short' });
    const bars = `<svg viewBox="0 0 420 150" role="img" aria-label="${X(S.chart)}: ${esc(o.perDay.map((n, i) => fill(S.dayL, l, { d: tag(i), n })).join(', '))}">` + o.perDay.map((n, i) => { const h = n / max * 96, x = 14 + i * 57; return `<rect class="rep-bar" x="${x}" y="${(118 - h).toFixed(1)}" width="38" height="${Math.max(h, 1.5).toFixed(1)}"/>` + (n ? `<text x="${x + 19}" y="${(112 - h).toFixed(1)}">${n}</text>` : '') + `<text x="${x + 19}" y="138">${esc(tag(i))}</text>`; }).join('') + '</svg>';
    const les = id => { const x = lesson(id); return `<li>${a(tr(x.lesson.title, l), Curriculum.lessonUrl(id))} <small>${esc(tr(x.subject.name, l))} · ${id}</small></li>`; };
    let s = head + `<div class="rep-nums">${zahl(o.days, v.days, S.days)}${zahl(o.l.length, v.l.length, S.les)}${zahl(o.q[0] + o.r[0], v.q[0] + v.r[0], S.ask)}${zahl(o.u[0], v.u[0], S.calc)}</div>`;
    if (o.perDay.some(Boolean)) s += `<h3>${X(S.chart)}</h3><div class="rep-chart">${bars}</div>`;
    s += `<h3>${X(S.done)}</h3>` + (o.l.length ? `<ul>${o.l.map(les).join('')}</ul>` : `<p>${X(S.noDone)}</p>`);
    const rows = [[tr(S.q, l), o.q], [tr(S.r, l), o.r], ...types().filter(t => o.calc[t.id]).map(t => [tr(S.calcN, l) + ': ' + tr(t.title, l), o.calc[t.id]])].filter(z => z[1][0]);
    if (rows.length) s += `<h3>${X(S.right)}</h3><table>${rows.map(([n, z]) => `<tr><td>${esc(n)}</td><td>${quote(z)}</td></tr>`).join('')}</table>`;
    const W = (window.WERKSTATT || []), wk = o.w.map(k => { const [c, i] = k.split('.'), x = W.find(y => y.id === c); return x && x.levels[i] ? `<li>${a(tr(x.name, l) + ' – ' + tr(x.levels[i].name, l), `werkstatt.html?c=${c}&l=${i}`)}</li>` : ''; }).join(''); if (wk) s += `<h3>${X(S.work)}</h3><ul>${wk}</ul>`;
    const hk = o.h.map(k => { const x = ((window.VSPACE_ZUHAUSE || {}).versuche || []).find(y => y.id === k); return x ? `<li>${a(tr(x.title, l), 'zuhause.html?v=' + k)}</li>` : ''; }).join(''); if (hk) s += `<h3>${X(S.home)}</h3><ul>${hk}</ul>`;
    if (rows.length) s += `<h3>${X(S.stuck)}</h3>` + (o.weakT.length + o.weakC.length ? '<ul>' + o.weakT.map(([id, [n, k]]) => `<li>${a(tr(lesson(id).lesson.title, l), Curriculum.lessonUrl(id))}: ${X(S.stuckP, { a: k, b: n })}</li>`).join('') + o.weakC.map(([id, [n, k]]) => `<li>${a(tr(S.calcN, l) + ': ' + tr(types().find(t => t.id === id).title, l), 'ueben.html?t=' + id)}: ${X(S.stuckP, { a: k, b: n })}</li>`).join('') + '</ul>' : `<p>${X(S.noStuck)}</p>`);
    if (m === monday(CC.today())) { const p = plan(o, l); if (p.length) s += `<h3>${X(S.plan)}</h3><ul>${p.map(([t, h]) => `<li>${a(t, h)}</li>`).join('')}</ul>`; }
    return s;
  }
  /* rules for the report itself: used on the page and copied into the saved file */
  const CSS = `.rep{font-size:16.5px;line-height:1.5}.rep h2{font-size:24px;margin:0 0 14px}.rep h3{font-size:18px;margin:26px 0 6px}.rep p{margin:0}.rep ul{margin:0;padding-left:20px}.rep li{margin:4px 0}.rep small{color:var(--muted);font-size:13.5px}
.rep-nums{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0}.rep-nums div{display:grid}.rep-nums b{font-size:32px;line-height:1.1}
.rep-chart svg{display:block;width:min(100%,480px);height:auto}.rep-chart text{font-size:13px;text-anchor:middle;fill:var(--text)}.rep-bar{fill:var(--accent)}.rep table{border-collapse:collapse;width:100%}.rep td{padding:6px 8px 6px 0;border-bottom:1px solid var(--line)}.rep td+td{text-align:right;white-space:nowrap}
@media(max-width:600px){.rep-nums{grid-template-columns:repeat(2,minmax(0,1fr))}.rep td+td{white-space:normal}}@media print{.rep h3{break-after:avoid}.rep li,.rep tr,.rep-chart{break-inside:avoid}}`;
  function file(m) {
    const cur = I18N.lang, langs = [['de', 'Deutsch'], ['zh', '中文'], ['en', 'English']], day = CC.today();
    return `<!doctype html>\n<html lang="${cur}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>vSpace – ${esc(T(S.title))}</title><style>:root{color-scheme:light;--text:#1c2b27;--muted:#5c6a65;--line:#d8d5c9;--accent:#c44832}body{margin:0;background:#fbfaf5;color:var(--text);font-family:system-ui,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif}main{max-width:760px;margin:0 auto;padding:26px 20px 40px}h1{font-size:34px;margin:14px 0 4px}label{display:inline-block;padding:6px 12px;border:1px solid var(--line);margin-right:6px;cursor:pointer}input{position:absolute;opacity:0}section{display:none}.foot{margin-top:30px;color:var(--muted);font-size:14px}${langs.map(([l]) => `#l-${l}:checked~section.${l}{display:block}#l-${l}:checked~label[for=l-${l}]{background:var(--text);color:#fff}#l-${l}:focus-visible~label[for=l-${l}]{outline:2px solid var(--accent)}`).join('')}${CSS}@media print{label{display:none}body{background:#fff}}</style></head><body><main>`
      + langs.map(([l]) => `<input type="radio" name="l" id="l-${l}"${l === cur ? ' checked' : ''}>`).join('') + langs.map(([l, n]) => `<label for="l-${l}">${n}</label>`).join('') + langs.map(([l]) => `<section class="rep ${l}" lang="${l}"><h1>${esc(tr(S.title, l))}</h1>${html(m, l, false)}<p class="foot">${esc(fill(S.file, l, { d: date(day, l) }))}</p></section>`).join('') + '</main></body></html>';
  }
  const name = m => `vSpace-${new Date(m * 864e5).toISOString().slice(0, 10)}.html`, datei = m => new File([file(m)], name(m), { type: 'text/html' });

  const main = document.getElementById('main'); document.head.append(el('style', { text: CSS }));
  function render() {
    const now = monday(CC.today()), days = Object.keys(Log.all()).map(Number), first = days.length ? Math.min(...days) : CC.today(), rep = el('section', { class: 'rep', html: html(week, I18N.lang, true) }), any = days.some(d => d >= week && d < week + 7);
    document.title = T(S.title) + ' · vSpace'; main.innerHTML = ''; let teilen = null;
    try { if (any && navigator.canShare && navigator.canShare({ files: [datei(week)] })) teilen = el('button', { type: 'button', class: 'btn btn-primary', text: T(S.share), onclick: () => navigator.share({ files: [datei(week)], title: 'vSpace – ' + T(S.title) }).catch(() => {}) }); } catch (e) { /* no sharing here */ }
    const save = el('button', { type: 'button', class: 'btn', text: T(S.save), onclick: () => { const u = URL.createObjectURL(datei(week)), a = el('a', { href: u, download: name(week) }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); } });
    main.append(el('div', { class: 'tool-head' }, el('h1', { text: T(S.title) }), el('p', { class: 'lede', text: T(S.lede) })),
      el('div', { class: 'rep-nav' }, el('button', { type: 'button', class: 'btn', text: T(S.prev), disabled: monday(first) >= week, onclick: () => { week -= 7; render(); } }), el('button', { type: 'button', class: 'btn', text: T(S.next), disabled: week >= now, onclick: () => { week += 7; render(); } })), rep);
    if (any) main.append(el('div', { class: 'rep-actions' }, teilen, save, el('button', { type: 'button', class: 'btn', text: T(S.print), onclick: () => print() })));
    main.append(el('p', { class: 'path-note rep-note', text: T(S.since).replace('{d}', date(first, I18N.lang)) }));
  }
  I18N.mountSwitcher(document.getElementById('lang')); CC.mountSubjects(document.getElementById('subjects'), null); I18N.apply(); I18N.onChange(render); render();
  window.CC.Report = { sum, html, file, monday };
})();
