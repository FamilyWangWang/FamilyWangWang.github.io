/* E-B01 · Schaltzeichen und Schaltpläne / 电路符号与电路图 / Circuit symbols and diagrams */
(function () {
  // small inline symbols (stroke = current text colour)
  const sv = inner => `<svg viewBox="0 0 80 40" width="80" height="40" style="vertical-align:middle;stroke:currentColor;fill:none;stroke-width:3">${inner}</svg>`;
  const SYM = {
    src: sv('<line x1="0" y1="20" x2="34" y2="20"/><line x1="34" y1="6" x2="34" y2="34"/><line x1="46" y1="12" x2="46" y2="28" stroke-width="7"/><line x1="46" y1="20" x2="80" y2="20"/>'),
    lamp: sv('<line x1="0" y1="20" x2="26" y2="20"/><circle cx="40" cy="20" r="14"/><path d="M30 10L50 30M30 30L50 10"/><line x1="54" y1="20" x2="80" y2="20"/>'),
    sw: sv('<line x1="0" y1="20" x2="24" y2="20"/><circle cx="26" cy="20" r="2.5"/><line x1="26" y1="20" x2="54" y2="6"/><circle cx="56" cy="20" r="2.5"/><line x1="58" y1="20" x2="80" y2="20"/>'),
    res: sv('<line x1="0" y1="20" x2="20" y2="20"/><rect x="20" y="11" width="40" height="18"/><line x1="60" y1="20" x2="80" y2="20"/>'),
    amp: sv('<line x1="0" y1="20" x2="26" y2="20"/><circle cx="40" cy="20" r="14"/><text x="40" y="26" text-anchor="middle" font-size="17" stroke="none" fill="currentColor" font-weight="700">A</text><line x1="54" y1="20" x2="80" y2="20"/>'),
    volt: sv('<line x1="0" y1="20" x2="26" y2="20"/><circle cx="40" cy="20" r="14"/><text x="40" y="26" text-anchor="middle" font-size="17" stroke="none" fill="currentColor" font-weight="700">V</text><line x1="54" y1="20" x2="80" y2="20"/>'),
    node: sv('<line x1="0" y1="20" x2="80" y2="20"/><line x1="40" y1="20" x2="40" y2="40"/><circle cx="40" cy="20" r="4.5" fill="currentColor"/>')
  };
  const row = (s, de, zh, en) => ({ s, de, zh, en });
  const ROWS = [
    row(SYM.src, 'Spannungsquelle (Batterie, Netzgerät); langer Strich = Pluspol', '电源（电池、学生电源）；长线表示正极', 'power source (battery, supply); long line = positive'),
    row(SYM.lamp, 'Glühlampe', '灯泡', 'bulb'),
    row(SYM.sw, 'Schalter (offen)', '开关（断开）', 'switch (open)'),
    row(SYM.res, 'Widerstand', '电阻', 'resistor'),
    row(SYM.amp, 'Amperemeter', '电流表', 'ammeter'),
    row(SYM.volt, 'Voltmeter', '电压表', 'voltmeter'),
    row(SYM.node, 'Verzweigung (Knoten)', '导线的连接点（节点）', 'junction (node)')
  ];
  const table = lang => `<table class="meter-table" style="width:100%">${ROWS.map(r => `<tr><td style="width:90px">${r.s}</td><td style="white-space:normal;text-align:left">${r[lang]}</td></tr>`).join('')}</table>`;
  // target diagram 2: bulb parallel to a resistor, voltmeter across the resistor
  const plan2 = `<svg viewBox="0 0 300 170" width="300" style="max-width:100%;stroke:currentColor;fill:none;stroke-width:3">
    <line x1="30" y1="20" x2="30" y2="72"/><line x1="16" y1="72" x2="44" y2="72"/><line x1="22" y1="84" x2="38" y2="84" stroke-width="7"/><line x1="30" y1="84" x2="30" y2="150"/>
    <line x1="30" y1="20" x2="80" y2="20"/><circle cx="94" cy="20" r="13"/><text x="94" y="26" text-anchor="middle" font-size="16" stroke="none" fill="currentColor" font-weight="700">A</text><line x1="107" y1="20" x2="150" y2="20"/>
    <line x1="150" y1="20" x2="150" y2="150"/><line x1="150" y1="20" x2="270" y2="20"/><line x1="270" y1="20" x2="270" y2="150"/><line x1="30" y1="150" x2="270" y2="150"/>
    <circle cx="150" cy="150" r="4.5" fill="currentColor"/><circle cx="150" cy="20" r="4.5" fill="currentColor"/>
    <circle cx="150" cy="85" r="14" fill="var(--surface)"/><path d="M140 75L160 95M140 95L160 75"/>
    <rect x="261" y="65" width="18" height="40" fill="var(--surface)"/>
    <line x1="270" y1="55" x2="235" y2="55" stroke-dasharray="5 4"/><line x1="270" y1="115" x2="235" y2="115" stroke-dasharray="5 4"/><line x1="235" y1="55" x2="235" y2="72"/><line x1="235" y1="98" x2="235" y2="115"/>
    <circle cx="235" cy="85" r="13" fill="var(--surface)"/><text x="235" y="91" text-anchor="middle" font-size="16" stroke="none" fill="currentColor" font-weight="700">V</text>
  </svg>`;
  const plan1 = `<svg viewBox="0 0 300 130" width="300" style="max-width:100%;stroke:currentColor;fill:none;stroke-width:3">
    <line x1="30" y1="20" x2="30" y2="52"/><line x1="16" y1="52" x2="44" y2="52"/><line x1="22" y1="64" x2="38" y2="64" stroke-width="7"/><line x1="30" y1="64" x2="30" y2="110"/>
    <line x1="30" y1="20" x2="135" y2="20"/><circle cx="150" cy="20" r="14"/><text x="150" y="26" text-anchor="middle" font-size="16" stroke="none" fill="currentColor" font-weight="700">A</text><line x1="164" y1="20" x2="270" y2="20"/><line x1="270" y1="20" x2="270" y2="110"/>
    <line x1="30" y1="110" x2="270" y2="110"/>
    <circle cx="110" cy="110" r="14" fill="var(--surface)"/><path d="M100 100L120 120M100 120L120 100"/>
    <circle cx="200" cy="110" r="14" fill="var(--surface)"/><path d="M190 100L210 120M190 120L210 100"/>
  </svg>`;

  Lab.lesson({
    id: 'E-B01',
    requires: ['sims/network.js', { src: 'sims/network3d.js', module: true }],
    sim: () => Sims.network3d({ topo: 'single', c1: 'l12h', U: 6 }),
    steps: [
      {
        type: 'explain',
        sim: { topo: 'single', topos: ['single', 'series', 'parallel'], c1: 'l12h', c2: 'none', comps: ['l6', 'l12h', 'r100', 'none'], U: 6, ri: 0, vAt: 'src', power: false, showFuse: false, fuse: 0,
          records: [], locked: ['topo', 'c1', 'c2', 'U', 'vAt', 'record'] },
        text: {
          de: 'Einen Stromkreis zu zeichnen, wie er wirklich aussieht, dauert lange. Darum benutzt man genormte [[schaltzeichen]] und zeichnet einen [[schaltplan]] mit geraden Leitungen.\n\n' + table('de') + '\n\nUnter dem 3D-Bild steht der Schaltplan des aufgebauten Kreises – im Moment eine Lampe, ein Amperemeter und ein Voltmeter an der Quelle.',
          zh: '把电路按真实样子画出来很费时间。所以人们使用统一的[[schaltzeichen]]，用直线画出[[schaltplan]]。\n\n' + table('zh') + '\n\n3D 画面下方是所搭电路的电路图——现在是一个灯泡、一个电流表和一个接在电源两端的电压表。',
          en: 'Drawing a circuit as it really looks takes a long time. That is why standard symbols are used – each one is a [[schaltzeichen]] – and a [[schaltplan]] is drawn with straight lines.\n\n' + table('en') + '\n\nBelow the 3D view is the diagram of the circuit on the bench – at the moment a bulb, an ammeter and a voltmeter across the source.'
        }
      },
      {
        type: 'task',
        sim: { locked: ['U', 'record'] },
        text: {
          de: 'Baue diese Schaltung auf (Schaltung, Halter 1 und 2 unten wählen) und vergleiche dann den Schaltplan unter dem 3D-Bild:\n\n' + plan1,
          zh: '搭出下面这个电路（在下面选择电路、支架 1 和支架 2），然后和 3D 画面下方的电路图对比：\n\n' + plan1,
          en: 'Build this circuit (choose circuit, holder 1 and 2 below) and then compare with the diagram below the 3D view:\n\n' + plan1
        },
        goal: s => s.topo === 'series' && ['l6', 'l12h'].includes(s.c1) && ['l6', 'l12h'].includes(s.c2),
        done: {
          de: 'Richtig: zwei Lampen **in Reihe**, das Amperemeter in der Hauptleitung. Im Schaltplan sieht man sofort: Es gibt nur einen Weg für den Strom.',
          zh: '正确：两个灯泡**串联**，电流表在干路上。从电路图上一眼就能看出：电流只有一条通路。',
          en: 'Correct: two bulbs **in series**, the ammeter in the main line. In the diagram you see at once: there is only one path for the current.'
        }
      },
      {
        type: 'task',
        sim: { locked: ['U', 'record'] },
        text: {
          de: 'Und nun diese Schaltung – achte auch darauf, woran das Voltmeter angeschlossen ist:\n\n' + plan2,
          zh: '现在搭这个电路——还要注意电压表接在哪里：\n\n' + plan2,
          en: 'And now this circuit – pay attention to where the voltmeter is connected as well:\n\n' + plan2
        },
        goal: s => s.topo === 'parallel' && ((s.c1 === 'r100' && ['l6', 'l12h'].includes(s.c2) && s.vAt === 's1') || (s.c2 === 'r100' && ['l6', 'l12h'].includes(s.c1) && s.vAt === 's2')),
        done: {
          de: 'Lampe und Widerstand liegen **parallel**: An den beiden Knoten (Punkte) teilt sich der Strom. Das Voltmeter ist parallel zum Widerstand geschaltet und zeigt dieselben 6 V wie an der Quelle.',
          zh: '灯泡和电阻**并联**：电流在两个节点（圆点）处分开。电压表与电阻并联，示数和电源两端一样，都是 6 V。',
          en: 'Bulb and resistor are **in parallel**: the current divides at the two nodes (dots). The voltmeter is in parallel with the resistor and shows the same 6 V as at the source.'
        }
      },
      {
        type: 'explain',
        sim: { locked: [] },
        text: {
          de: '**Zusammenfassung**\n\n<ul><li>[[schaltzeichen]] sind genormte Symbole für Bauteile; ein [[schaltplan]] zeigt, wie sie verbunden sind – nicht, wo sie wirklich liegen.</li><li>Leitungen zeichnet man gerade; ein dicker Punkt ist eine Verzweigung ([[knoten]]).</li><li>Amperemeter in Reihe, Voltmeter parallel.</li><li>Mit einem Schaltplan kann jeder dieselbe Schaltung wieder aufbauen.</li></ul>',
          zh: '**小结**\n\n<ul><li>[[schaltzeichen]]是元件的统一符号；[[schaltplan]]表示元件怎样连接——而不是它们实际放在哪里。</li><li>导线画成直线；粗圆点表示导线的连接点（[[knoten]]）。</li><li>电流表串联，电压表并联。</li><li>有了电路图，任何人都能重新搭出同样的电路。</li></ul>',
          en: '**Summary**\n\n<ul><li>A [[schaltzeichen]] is a standard symbol for a part; a [[schaltplan]] shows how the parts are connected – not where they actually lie.</li><li>Wires are drawn straight; a thick dot is a junction ([[knoten]]).</li><li>Ammeter in series, voltmeter in parallel.</li><li>With a diagram anyone can build the same circuit again.</li></ul>'
        }
      },
      {
        type: 'quiz',
        questions: [
          {
            q: { de: 'Was bedeutet ein Kreis mit einem Kreuz darin?', zh: '圆圈里画一个叉表示什么？', en: 'What does a circle with a cross in it mean?' },
            options: [{ de: 'Glühlampe', zh: '灯泡', en: 'Bulb' }, { de: 'Amperemeter', zh: '电流表', en: 'Ammeter' }, { de: 'Schalter', zh: '开关', en: 'Switch' }],
            answer: 0,
            explain: { de: 'Das ist das Schaltzeichen der Glühlampe (Lampe). Ein Amperemeter ist ein Kreis mit „A“, ein Schalter eine Linie mit einer schrägen Unterbrechung.', zh: '这是灯泡的电路符号。电流表是圆圈里写“A”，开关是一段线上有一个斜着断开的缺口。', en: 'That is the circuit symbol for a lamp. An ammeter is a circle with an “A”, a switch a line with a slanted gap.' }
          },
          {
            q: { de: 'Was bedeutet ein dicker Punkt auf einer Leitung im Schaltplan?', zh: '电路图中导线上的粗圆点表示什么？', en: 'What does a thick dot on a wire in a diagram mean?' },
            options: [{ de: 'Hier verzweigen sich die Leitungen.', zh: '导线在这里分支相连。', en: 'The wires branch here.' }, { de: 'Hier ist eine Lampe.', zh: '这里有一个灯泡。', en: 'There is a bulb here.' }, { de: 'Hier endet der Stromkreis.', zh: '电路在这里结束。', en: 'The circuit ends here.' }],
            answer: 0,
            explain: { de: 'Ein dicker Punkt ist ein Knoten: Dort sind Leitungen leitend verbunden und der Strom verzweigt sich. Kreuzen sich Leitungen ohne Punkt, sind sie nicht verbunden.', zh: '粗点表示节点：导线在那里相连，电流在那里分支。导线交叉处如果没有点，表示它们不相连。', en: 'A thick dot is a junction: the wires are connected there and the current branches. Wires that cross without a dot are not connected.' }
          },
          {
            q: { de: 'Beim Schaltzeichen der Spannungsquelle: Welcher Strich ist der Pluspol?', zh: '在电源符号中，哪一条线表示正极？', en: 'In the symbol for the power source, which line is the positive terminal?' },
            options: [{ de: 'Der lange, dünne Strich', zh: '长而细的那条线', en: 'The long thin line' }, { de: 'Der kurze, dicke Strich', zh: '短而粗的那条线', en: 'The short thick line' }],
            answer: 0,
            explain: { de: 'Beim Schaltzeichen einer Spannungsquelle ist der lange, dünne Strich der Pluspol und der kurze, dicke Strich der Minuspol.', zh: '在电源的电路符号中，长而细的线表示正极，短而粗的线表示负极。', en: 'In the symbol for a voltage source, the long thin line is the positive terminal and the short thick line the negative terminal.' }
          }
        ]
      }
    ]
  });
})();
