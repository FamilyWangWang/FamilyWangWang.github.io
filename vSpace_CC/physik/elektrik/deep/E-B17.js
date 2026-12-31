/* E-B17 · Wissen: Schalterrätsel */
Lab.deep({
  id: 'E-B17',
  lead: {
    de: 'Jede Bedingung mit „und“ und „oder“ lässt sich verdrahten. Der Weg führt über eine Tabelle mit allen Fällen.',
    zh: '凡是用“并且”和“或者”说出的条件，都能接成电路。方法就是把所有情况列成表。',
    en: 'Every condition with “and” and “or” can be wired. The way leads through a table of all cases.'
  },
  seen: {
    de: '<table><tr><th>Schaltung</th><th>richtige Fälle</th><th>Fehler</th></tr><tr><td>alle in Reihe</td><td>5 von 8</td><td>zwei Stimmen reichen nicht</td></tr><tr><td>alle parallel</td><td>5 von 8</td><td>eine Stimme reicht schon</td></tr><tr><td>A–B, dazu C</td><td>7 von 8</td><td>C allein genügt</td></tr><tr><td>A–B, B–C, C–A</td><td>8 von 8</td><td>keiner</td></tr></table>\n\nVon 4 zu 5: c, f, g dauernd, b an Stellung 1, a und d an Stellung 2.',
    zh: '<table><tr><th>电路</th><th>正确的情况</th><th>错误</th></tr><tr><td>全部串联</td><td>8 种中的 5 种</td><td>两票不够</td></tr><tr><td>全部并联</td><td>8 种中的 5 种</td><td>一票就够了</td></tr><tr><td>A–B，再加 C</td><td>8 种中的 7 种</td><td>C 单独就够了</td></tr><tr><td>A–B、B–C、C–A</td><td>8 种中的 8 种</td><td>没有</td></tr></table>\n\n从 4 变 5：c、f、g 一直通电，b 接位置 1，a 和 d 接位置 2。',
    en: '<table><tr><th>circuit</th><th>correct cases</th><th>mistake</th></tr><tr><td>all in series</td><td>5 of 8</td><td>two votes are not enough</td></tr><tr><td>all in parallel</td><td>5 of 8</td><td>one vote is already enough</td></tr><tr><td>A–B, plus C</td><td>7 of 8</td><td>C alone is enough</td></tr><tr><td>A–B, B–C, C–A</td><td>8 of 8</td><td>none</td></tr></table>\n\nFrom 4 to 5: c, f, g always, b at position 1, a and d at position 2.'
  },
  why: {
    de: '**Warum eine Tabelle?** Unser Kopf prüft gern nur die Fälle, die funktionieren sollen. Fehler sitzen aber oft dort, wo die Lampe **aus** bleiben muss. Eine Tabelle zwingt dich, jeden Fall anzusehen. Jeder Taster hat zwei Zustände, also verdoppelt jeder weitere Taster die Zahl der Zeilen: 2, 4, 8, 16.\n\n**Wie wird aus der Tabelle eine Schaltung?** Suche für die Mehrheit alle Paare, die reichen: A mit B, B mit C, C mit A. Jedes Paar ist ein „und“, also eine Reihe. Zwischen den Paaren steht „oder“, also liegen die Zweige parallel. Der Fall mit drei Stimmen braucht keinen eigenen Zweig, denn darin stecken die Paare schon.\n\n**Warum braucht jeder Taster zwei Kontakte?** A kommt in zwei Zweigen vor. Würde man beide Zweige über denselben Kontakt führen, könnte der Strom auf Umwegen von einem Zweig in den anderen laufen. Zwei getrennte Kontakte unter einem Knopf verhindern das. Solche Taster heißen zweipolig.\n\n**Geht es sparsamer?** Die drei Zweige brauchen 6 Kontakte. Man kann A herausziehen: A in Reihe mit der Parallelschaltung aus B und C, dazu der Zweig B–C. Das sind nur 5 Kontakte, und die Tabelle ist dieselbe. In Wettbewerben fragt man gern nach so einer sparsamen Lösung. Prüfe sie wieder mit allen Fällen.\n\n**Warum wird die Lampe bei drei Stimmen nicht heller?** Geschlossene Kontakte haben fast keinen Widerstand. Die Lampe liegt bei einem wie bei drei geschlossenen Zweigen an der vollen Batteriespannung. Ihr Strom bleibt gleich, er verteilt sich nur auf mehr Wege.\n\n**Wie löst man das Ziffernrätsel?** Vergleiche beide Ziffern Balken für Balken. Es gibt vier Gruppen: in beiden an, nur in der ersten, nur in der zweiten, in keiner. Jede Gruppe bekommt ihren eigenen Anschluss. Der Umschalter hat zwei Ausgänge für die mittleren Gruppen. So hängt die Zahl der Schalter nicht von der Zahl der Balken ab.\n\n**Leuchten die Balken in 4 und 5 gleich hell?** Ja, wenn jeder Balken seinen eigenen Vorwiderstand hat und die Quelle ihre Spannung hält. Die Balken liegen dann parallel, und keiner merkt etwas vom anderen. Nur der Gesamtstrom ändert sich, im Verhältnis 4 : 5.',
    zh: '**为什么要列表？** 我们的大脑喜欢只检查应该成功的情况。但错误往往藏在灯**不该亮**的地方。表格会逼你看每一种情况。每个按钮有两种状态，所以每多一个按钮，行数就加倍：2、4、8、16。\n\n**怎样把表格变成电路？** 对“多数”来说，找出所有够数的组合：A 和 B，B 和 C，C 和 A。每一对都是“并且”，就是串联。各对之间是“或者”，所以各支路并联。三票都投的情况不需要单独的支路，因为里面已经包含了这些组合。\n\n**为什么每个按钮要有两个触点？** A 出现在两条支路里。如果两条支路共用同一个触点，电流就可能绕道从一条支路流进另一条。同一个按钮下装两个分开的触点，就能避免。这种按钮叫做双极按钮。\n\n**能更节省吗？** 三条支路需要 6 个触点。可以把 A 提出来：A 与“B 和 C 的并联”串联，再加上 B–C 这条支路。这样只要 5 个触点，表格完全一样。竞赛里常常会问这种省料的方案。同样要用所有情况来检验。\n\n**三票时灯为什么不更亮？** 接通的触点几乎没有电阻。不管接通一条还是三条支路，灯两端都是完整的电池电压。它的电流不变，只是分到更多的路上。\n\n**数字谜题怎么解？** 把两个数字逐段比较。分成四组：两个里都亮、只在第一个里亮、只在第二个里亮、都不亮。每组有自己的接线。转换开关的两个输出端，对应中间两组。所以开关的数目与段数无关。\n\n**4 和 5 里的线段一样亮吗？** 是的，只要每段都有自己的限流电阻，而且电源电压稳定。各段是并联的，互不影响。变化的只是总电流，比例是 4 : 5。',
    en: '**Why a table?** Our mind likes to check only the cases that should work. But mistakes often sit where the lamp must stay **off**. A table forces you to look at every case. Each button has two states, so every further button doubles the number of rows: 2, 4, 8, 16.\n\n**How does the table become a circuit?** For the majority look for all pairs that are enough: A with B, B with C, C with A. Each pair is an “and”, so a series. Between the pairs there is an “or”, so the branches are in parallel. The case with three votes needs no branch of its own, because the pairs are already contained in it.\n\n**Why does each button need two contacts?** A occurs in two branches. If both branches ran through the same contact, the current could take a detour from one branch into the other. Two separate contacts under one button prevent this. Such buttons are called double-pole.\n\n**Can it be done with fewer?** The three branches need 6 contacts. You can factor out A: A in series with the parallel circuit of B and C, plus the branch B–C. That is only 5 contacts, and the table is the same. Competitions like to ask for such an economical solution. Check it again with all cases.\n\n**Why does the lamp not get brighter with three votes?** Closed contacts have almost no resistance. With one closed branch as with three, the lamp is at the full battery voltage. Its current stays the same, it only spreads over more paths.\n\n**How do you solve the digit puzzle?** Compare both digits segment by segment. There are four groups: on in both, only in the first, only in the second, in neither. Each group gets its own connection. The changeover switch has two outputs for the middle groups. So the number of switches does not depend on the number of segments.\n\n**Do the segments shine equally brightly in 4 and 5?** Yes, if every segment has its own series resistor and the source keeps its voltage. The segments are then in parallel, and none notices the others. Only the total current changes, in the ratio 4 : 5.'
  },
  formula: {
    intro: { de: 'Die Mehrheit in Kurzschrift:', zh: '“多数”的简写：', en: 'The majority in shorthand:' },
    eq: 'L = A·B + B·C + C·A',
    read: {
      de: 'Die Lampe leuchtet, wenn A und B, oder B und C, oder C und A gedrückt sind.',
      zh: 'A 和 B，或者 B 和 C，或者 C 和 A 按下时，灯亮。',
      en: 'The lamp lights when A and B, or B and C, or C and A are pressed.'
    },
    symbols: [
      ['·', { de: 'und: in Reihe', zh: '并且：串联', en: 'and: in series' }],
      ['+', { de: 'oder: parallel', zh: '或者：并联', en: 'or: in parallel' }],
      ['A, B, C', { de: '1 = gedrückt, 0 = losgelassen', zh: '1 = 按下，0 = 松开', en: '1 = pressed, 0 = released' }]
    ],
    example: {
      de: 'A = 1, B = 0, C = 1: 1·0 + 0·1 + 1·1 = 0 + 0 + 1. Ein Zweig ist geschlossen, die Lampe leuchtet.',
      zh: 'A = 1，B = 0，C = 1：1·0 + 0·1 + 1·1 = 0 + 0 + 1。有一条支路接通，灯亮。',
      en: 'A = 1, B = 0, C = 1: 1·0 + 0·1 + 1·1 = 0 + 0 + 1. One branch is closed, the lamp lights.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Schaltung leuchtet bei zwei Stimmen, also stimmt sie.“', zh: '“两票时灯亮，所以电路是对的。”', en: '“The circuit lights with two votes, so it is right.”' },
      fix: {
        de: 'Sie muss auch bei null und bei einer Stimme dunkel bleiben. Erst alle Fälle zusammen beweisen es.',
        zh: '零票和一票时它还必须不亮。所有情况都检验过才算证明。',
        en: 'It must also stay dark with zero and with one vote. Only all cases together prove it.'
      }
    },
    {
      claim: { de: '„Und heißt parallel, weil etwas dazukommt.“', zh: '““并且”就是并联，因为又多了一个。”', en: '“And means parallel, because something is added.”' },
      fix: {
        de: 'Umgekehrt: Bei „und“ müssen beide Kontakte im selben Weg liegen, also in Reihe.',
        zh: '正相反：“并且”要求两个触点在同一条路上，也就是串联。',
        en: 'The other way round: with “and” both contacts must lie in the same path, that is in series.'
      }
    },
    {
      claim: { de: '„Für jeden Balken der Anzeige braucht man einen Schalter.“', zh: '“显示器的每一段都需要一个开关。”', en: '“You need a switch for every segment of the display.”' },
      fix: {
        de: 'Balken, die immer gemeinsam an und aus gehen, teilen sich einen Anschluss.',
        zh: '总是同时亮、同时灭的线段，可以共用一个接线。',
        en: 'Segments that always go on and off together share one connection.'
      }
    }
  ],
  life: {
    de: '**Sicherheit:** Bei kritischen Anlagen messen oft drei Sensoren dasselbe. Es gilt, was mindestens zwei melden. Fällt einer aus, arbeitet die Anlage weiter. Das Prinzip heißt „zwei aus drei“.\n\n**Pressen:** Eine große Metallpresse startet nur, wenn zwei weit getrennte Taster zugleich gedrückt sind. So ist keine Hand im Gefahrenbereich.\n\n**Auto:** Die Innenleuchte geht an, sobald irgendeine Tür offen ist. Das ist ein „oder“.\n\n**Zum Ausprobieren:** Zeichne eine digitale 8 mit sieben Balken. Welche Paare aufeinanderfolgender Ziffern unterscheiden sich in den wenigsten Balken? Prüfe 0–1, 1–2 und so weiter bis 8–9.',
    zh: '**安全：** 重要的设备常用三个传感器测同一个量，以至少两个的结果为准。坏掉一个，设备照样运行。这个原则叫做“三取二”。\n\n**冲床：** 大型金属冲床只有在两个相距很远的按钮同时按下时才启动。这样手就不会留在危险区。\n\n**汽车：** 只要有任何一扇门开着，车内灯就亮。这是“或者”。\n\n**动手试试：** 画一个由七段组成的数字 8。哪几对相邻的数字，不同的线段最少？从 0–1、1–2 一直检查到 8–9。',
    en: '**Safety:** in critical plants three sensors often measure the same thing. What at least two report counts. If one fails, the plant keeps working. The principle is called “two out of three”.\n\n**Presses:** a large metal press only starts when two buttons placed far apart are pressed at the same time. So no hand is in the danger zone.\n\n**Cars:** the interior light goes on as soon as any door is open. That is an “or”.\n\n**Try it out:** draw a digital 8 with seven segments. Which pairs of consecutive digits differ in the fewest segments? Check 0–1, 1–2 and so on up to 8–9.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Lampe soll nur leuchten, wenn A gedrückt ist und zugleich B oder C (oder beide). Welche Schaltung passt?',
        zh: '只有 A 按下，并且同时 B 或 C（或两个都）按下时，灯才亮。哪种电路符合？',
        en: 'A lamp should light only when A is pressed and at the same time B or C (or both). Which circuit fits?'
      },
      options: [
        { de: 'A in Reihe mit der Parallelschaltung aus B und C', zh: 'A 与“B 和 C 的并联”串联', en: 'A in series with the parallel circuit of B and C' },
        { de: 'A parallel zur Reihe aus B und C', zh: 'A 与“B 和 C 的串联”并联', en: 'A in parallel with the series of B and C' },
        { de: 'A, B und C in Reihe', zh: 'A、B、C 串联', en: 'A, B and C in series' }
      ],
      answer: 0,
      explain: { de: '„Und“ zwischen A und der Gruppe, „oder“ in der Gruppe.', zh: 'A 与这一组之间是“并且”，组内是“或者”。', en: '“And” between A and the group, “or” inside the group.' }
    },
    {
      q: {
        de: 'Bei der Mehrheitsschaltung aus drei Zweigen bleibt der B-Kontakt im Zweig A–B offen, obwohl man B drückt. Welcher Fall wird falsch?',
        zh: '在三条支路的多数电路里，A–B 支路中的 B 触点坏了，按下 B 也不接通。哪种情况会出错？',
        en: 'In the majority circuit with three branches the B contact in the branch A–B stays open although B is pressed. Which case goes wrong?'
      },
      options: [
        { de: 'nur B und C gedrückt', zh: '只按下 B 和 C', en: 'only B and C pressed' },
        { de: 'alle drei gedrückt', zh: '三个都按下', en: 'all three pressed' },
        { de: 'nur A und B gedrückt', zh: '只按下 A 和 B', en: 'only A and B pressed' }
      ],
      answer: 2,
      explain: { de: 'In den beiden anderen Fällen schließt noch der Zweig B–C.', zh: '另外两种情况下，B–C 支路仍然接通。', en: 'In the other two cases the branch B–C still closes.' }
    },
    {
      q: {
        de: 'Die 3 besteht aus a, b, c, d, g, die 9 aus a, b, c, d, f, g. Wie viele Balken muss man beim Wechsel schalten?',
        zh: '3 由 a、b、c、d、g 组成，9 由 a、b、c、d、f、g 组成。切换时需要控制几段？',
        en: 'The 3 consists of a, b, c, d, g, the 9 of a, b, c, d, f, g. How many segments must be switched when changing?'
      },
      options: [{ de: 'fünf', zh: '五段', en: 'five' }, { de: 'einen', zh: '一段', en: 'one' }, { de: 'sechs', zh: '六段', en: 'six' }],
      answer: 1,
      explain: { de: 'Nur f kommt dazu. Die anderen fünf leuchten dauernd.', zh: '只多了 f，其余五段一直亮着。', en: 'Only f is added. The other five are lit all the time.' }
    }
  ],
  ledger: [
    { v: 8, calc: () => 2 ** 3, note: 'cases' },
    { v: 16, calc: () => 2 ** 4, note: 'cases' },
    { v: 6, calc: () => 3 * 2, note: 'contacts' },
    { v: 5, calc: () => 1 + 2 + 2, note: 'contacts' },
    { v: 7, calc: () => 8 - 1, note: 'cases' },
    { v: 5, calc: () => 8 - 3, note: 'cases in series: three pairs wrong' },
    { v: 4, calc: () => 'bcfg'.length, note: 'segments' },
    { v: 5, calc: () => 'acdfg'.length, note: 'segments' }
  ]
});
