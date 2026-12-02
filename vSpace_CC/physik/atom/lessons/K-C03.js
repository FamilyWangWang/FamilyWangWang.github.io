/* K-C03 · Die Halbwertszeit / 半衰期 / Half-life */
Lab.lesson({
  id: 'K-C03',
  requires: ['sims/nuclear.js', { src: 'sims/nuclear3d.js', module: true }],
  sim: () => Sims.nuclear3d({ mode: 'dice', modes: ['dice'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'dice', modes: ['dice'], dice: 600, throws: 0, history: [[0, 600]], reset: true, records: [], locked: ['throw', 'record'] },
      text: {
        de: 'Wann ein bestimmter instabiler Atomkern zerfällt, kann niemand vorhersagen – es ist reiner Zufall. Jeder Kern einer bestimmten Sorte hat aber in jeder Sekunde dieselbe Wahrscheinlichkeit zu zerfallen.\n\nDas kann man mit Würfeln nachspielen: 600 Würfel stehen für 600 Kerne. Bei jedem Wurf „zerfällt“ jeder Würfel, der eine Sechs zeigt, und wird herausgenommen.',
        zh: '一个不稳定的原子核什么时候衰变，没有人能预言——这完全是偶然的。但是同一种原子核中的每一个，在每一秒内衰变的概率都相同。\n\n可以用骰子来模拟这一过程：600 个骰子代表 600 个原子核。每掷一次，所有掷出六点的骰子都“衰变”了，并被拿走。',
        en: 'Nobody can predict when a particular unstable nucleus will decay – it is pure chance. But every nucleus of a given kind has the same probability of decaying in every second.\n\nYou can act this out with dice: 600 dice stand for 600 nuclei. With every throw, each die showing a six “decays” and is taken out.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['n', 'left'], locked: [] },
      text: {
        de: 'Wirf so oft, bis nur noch **höchstens 300** Würfel übrig sind. Trage nach jedem Wurf die Zahl der übrigen Würfel ein.',
        zh: '一直掷，直到剩下的骰子**不超过 300 个**。每掷一次后，记录剩下的骰子数。',
        en: 'Throw until **at most 300** dice are left. Record the number of dice left after each throw.'
      },
      goal: s => s.seen.includes('dice|half'),
      done: {
        de: 'Nach etwa 4 Würfen ist die Hälfte weg. Welcher Würfel ausscheidet, konnte man nie vorhersagen – aber wie viele ungefähr ausscheiden, schon: bei jedem Wurf etwa ein Sechstel der noch vorhandenen.',
        zh: '大约掷 4 次之后，一半的骰子被拿走了。哪一个骰子会被拿走，事先无法预言——但大约有多少个会被拿走却可以预言：每次大约是剩下骰子的六分之一。',
        en: 'After about 4 throws half are gone. Which die drops out could never be predicted – but roughly how many drop out could: each throw, about one sixth of those still there.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['throw', 'record'] },
      text: {
        de: 'Jetzt sind noch etwa 300 Würfel übrig. Nach wie vielen **weiteren** Würfen ist ungefähr die Hälfte davon (also etwa 150) übrig?',
        zh: '现在大约还剩 300 个骰子。再掷**多少次**之后，大约还剩其中的一半（也就是约 150 个）？',
        en: 'Now about 300 dice are left. After how many **more** throws will about half of them (so about 150) be left?'
      },
      options: [
        { de: 'wieder nach etwa 4 Würfen', zh: '又是大约 4 次之后', en: 'again after about 4 throws' },
        { de: 'nach etwa 8 Würfen', zh: '大约 8 次之后', en: 'after about 8 throws' },
        { de: 'nach etwa 2 Würfen', zh: '大约 2 次之后', en: 'after about 2 throws' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['n', 'left'], locked: [] },
      text: {
        de: 'Würfle weiter, bis höchstens 150 Würfel übrig sind.',
        zh: '继续掷，直到剩下的骰子不超过 150 个。',
        en: 'Keep throwing until at most 150 dice are left.'
      },
      goal: s => s.seen.includes('dice|quarter'),
      done: {
        de: 'Wieder etwa 4 Würfe. Die Zeit, nach der jeweils die Hälfte übrig ist, bleibt immer gleich – egal, wie viele es am Anfang sind. Sie heißt [[halbwertszeit]] T½. Nach n Halbwertszeiten ist noch der Anteil (½)ⁿ übrig: ½, ¼, ⅛ …',
        zh: '又是大约 4 次。每次剩下一半所需的时间总是相同的——不管开始时有多少。这段时间叫做[[halbwertszeit]] T½。经过 n 个半衰期后，剩下的比例是 (½)ⁿ：½、¼、⅛……',
        en: 'Again about 4 throws. The time after which half is left is always the same – however many there are at the start. It is called the [[halbwertszeit]] T½. After n half-lives the fraction (½)ⁿ is left: ½, ¼, ⅛ …'
      }
    },
    {
      type: 'task',
      sim: { mode: 'decay', modes: ['decay'], tc: 0, records: [], cols: ['t', 'Rt'], locked: [] },
      text: {
        de: 'Nun echte Kerne: Aus einem Isotopengenerator spült man das kurzlebige Barium-137m heraus und stellt es unter das Zählrohr. Starte die Messung (Zeitraffer ×10) und warte, bis die Ausgleichskurve erscheint – am besten bis zum Ende. Suche dann mit der Messmarke die Zeit, zu der die Zählrate (ohne Nulleffekt) auf **die Hälfte** gesunken ist, und die Zeit, zu der sie auf **ein Viertel** gesunken ist. Trage beide ein.',
        zh: '现在来看真正的原子核：从同位素发生器中洗脱出短寿命的钡-137m，放到计数管下面。开始测量（快进 ×10），等拟合曲线出现——最好等到测量结束。然后用测量标记找出计数率（扣除本底）降到**一半**的时刻和降到**四分之一**的时刻，并记录这两个时刻。',
        en: 'Now real nuclei: the short-lived barium-137m is washed out of an isotope generator and put under the counter tube. Start the measurement (time-lapse ×10) and wait until the fitted curve appears – ideally until the end. Then use the mark to find the time at which the count rate (without background) has fallen to **half**, and the time at which it has fallen to **a quarter**. Record both.'
      },
      goal: s => [0.5, 0.25].every(fr => s.records.some(r => r.mode === 'decay' && Math.abs(r.Rt / r.R0 - fr) <= fr * 0.06)),
      done: {
        de: 'Nach etwa 150 s (2,5 min) ist die Zählrate halb so groß, nach weiteren 150 s nur noch ein Viertel. Barium-137m hat die Halbwertszeit T½ = 2,55 min. Die Zählrate ist proportional zur [[aktivitaet]] A – der Zahl der Zerfälle pro Sekunde, gemessen in [[becquerel]] (1 Bq = 1 Zerfall pro Sekunde):\n\n<span class="formula">A(t) = A₀ · (½)^(t / T½)</span>\n\nDie Messpunkte streuen um die Kurve – auch das ist der Zufall des Zerfalls.',
        zh: '大约 150 s（2.5 min）后，计数率减为一半，再过 150 s，只剩四分之一。钡-137m 的半衰期 T½ = 2.55 min。计数率与[[aktivitaet]] A 成正比——放射性活度就是每秒衰变的次数，单位是[[becquerel]]（1 Bq = 每秒衰变 1 次）：\n\n<span class="formula">A(t) = A₀ · (½)^(t / T½)</span>\n\n测量点在曲线周围上下分散——这也是衰变的随机性造成的。',
        en: 'After about 150 s (2.5 min) the count rate is half as large, after another 150 s only a quarter. Barium-137m has the half-life T½ = 2.55 min. The count rate is proportional to the [[aktivitaet]] A – the number of decays per second, measured in [[becquerel]] (1 Bq = 1 decay per second):\n\n<span class="formula">A(t) = A₀ · (½)^(t / T½)</span>\n\nThe data points scatter around the curve – that, too, is the randomness of decay.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Der Zerfall eines einzelnen Kerns ist zufällig und nicht vorhersagbar.</li><li>Bei vielen Kernen gilt ein festes Gesetz: Nach jeder [[halbwertszeit]] ist noch die Hälfte übrig.</li><li>Halbwertszeiten sind sehr verschieden: Ba-137m 2,55 min, I-131 8 Tage, C-14 5730 Jahre, U-238 4,5 Milliarden Jahre.</li><li>Anwendung: Altersbestimmung mit C-14 (Radiokarbonmethode).</li></ul>',
        zh: '**小结**\n\n<ul><li>单个原子核的衰变是随机的，无法预言。</li><li>对于大量原子核，有确定的规律：每经过一个[[halbwertszeit]]，就剩下一半。</li><li>不同核的半衰期差别很大：Ba-137m 2.55 min，I-131 8 天，C-14 5730 年，U-238 45 亿年。</li><li>应用：用 C-14 测定年代（放射性碳定年法）。</li></ul>',
        en: '**Summary**\n\n<ul><li>The decay of a single nucleus is random and cannot be predicted.</li><li>For many nuclei a fixed law holds: after every [[halbwertszeit]] half is left.</li><li>Half-lives differ enormously: Ba-137m 2.55 min, I-131 8 days, C-14 5730 years, U-238 4.5 billion years.</li><li>Use: dating with C-14 (radiocarbon dating).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Anteil einer radioaktiven Probe ist nach drei Halbwertszeiten noch nicht zerfallen?', zh: '经过三个半衰期后，放射性样品中还有多少比例没有衰变？', en: 'What fraction of a radioactive sample has not yet decayed after three half-lives?' },
          options: [{ de: 'ein Achtel', zh: '八分之一', en: 'one eighth' }, { de: 'ein Drittel', zh: '三分之一', en: 'one third' }, { de: 'ein Sechstel', zh: '六分之一', en: 'one sixth' }],
          answer: 0,
          explain: { de: 'Jede Halbwertszeit halbiert den Rest: ½ · ½ · ½ = ⅛.', zh: '每过一个半衰期，剩下的就减半：½ × ½ × ½ = ⅛。', en: 'Each half-life halves what is left: ½ × ½ × ½ = ⅛.' }
        },
        {
          q: { de: 'In einem Holzfund ist nur noch ein Viertel des ursprünglichen C-14 enthalten (T½ = 5730 Jahre). Wie alt ist er ungefähr?', zh: '一块出土木头中只剩下原来四分之一的 C-14（T½ = 5730 年）。它大约有多少年了？', en: 'A piece of ancient wood contains only a quarter of its original C-14 (T½ = 5730 years). Roughly how old is it?' },
          options: [{ de: 'etwa 11 500 Jahre', zh: '约 11 500 年', en: 'about 11 500 years' }, { de: 'etwa 5700 Jahre', zh: '约 5700 年', en: 'about 5700 years' }, { de: 'etwa 23 000 Jahre', zh: '约 23 000 年', en: 'about 23 000 years' }],
          answer: 0,
          explain: { de: 'Ein Viertel = zwei Halbwertszeiten: 2 · 5730 Jahre ≈ 11 500 Jahre.', zh: '四分之一 = 两个半衰期：2 × 5730 年 ≈ 11 500 年。', en: 'A quarter = two half-lives: 2 × 5730 years ≈ 11 500 years.' }
        },
        {
          q: { de: 'Ein Kern der Sorte Ba-137m existiert schon seit 10 Minuten. Was gilt für ihn?', zh: '一个 Ba-137m 原子核已经存在了 10 分钟。关于它，下面哪项正确？', en: 'A Ba-137m nucleus has already existed for 10 minutes. What is true of it?' },
          options: [{ de: 'Er zerfällt in der nächsten Sekunde mit derselben Wahrscheinlichkeit wie ein ganz frischer Kern.', zh: '它在下一秒衰变的概率与一个刚产生的原子核相同。', en: 'It decays in the next second with the same probability as a brand-new nucleus.' }, { de: 'Er muss jetzt sofort zerfallen, seine Zeit ist abgelaufen.', zh: '它现在必须立刻衰变，它的时间到了。', en: 'It must decay right now, its time is up.' }, { de: 'Er kann nicht mehr zerfallen.', zh: '它不会再衰变了。', en: 'It can no longer decay.' }],
          answer: 0,
          explain: { de: 'Ein Kern altert nicht: Seine Wahrscheinlichkeit, in der nächsten Sekunde zu zerfallen, ist immer gleich, egal wie lange er schon existiert. Die Halbwertszeit beschreibt nur, wie sich viele Kerne verhalten – für einen einzelnen sagt sie nicht, wann er zerfällt.', zh: '原子核不会“变老”：无论它已经存在了多久，它在下一秒衰变的概率始终相同。半衰期只描述大量原子核的行为——对单个原子核来说，它不能说明何时衰变。', en: 'A nucleus does not age: its probability of decaying in the next second is always the same, however long it has existed. The half-life only describes how many nuclei behave – for a single one it does not say when it will decay.' }
        }
      ]
    }
  ]
});
