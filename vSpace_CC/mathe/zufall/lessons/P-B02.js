/* P-B02 · Das Gesetz der großen Zahlen / 大数定律 / The law of large numbers */
const LOCK_ALL = ['throw', 'many', 'mark', 'theory', 'reset'];
Lab.lesson({
  id: 'P-B02',
  requires: ['sims/dice.js', { src: 'sims/dice3d.js', module: true }],
  sim: () => Sims.dice3d({ n: 1, view: 'trace' }),
  steps: [
    {
      type: 'explain',
      sim: { reset: true, locked: LOCK_ALL },
      text: {
        de: 'Wir werfen einen fairen Würfel immer wieder und verfolgen nur eine Zahl: die [[rel_haeufigkeit]] der 6 nach jedem Wurf. Das Diagramm zeichnet sie als Linie.\n\nAchtung, die waagrechte Achse ist besonders: Von 1 bis 10, von 10 bis 100, von 100 bis 1000 … ist jeweils gleich viel Platz. So passen 100 000 Würfe in ein Bild. Die gelbe Linie zeigt 1/6 ≈ 0,167.',
        zh: '我们一次又一次地掷一个均匀的骰子，只关注一个数：每掷一次后 6 的[[rel_haeufigkeit]]。图表把它画成一条线。\n\n注意，横轴很特别：1 到 10、10 到 100、100 到 1000……各占同样宽的地方。这样 100 000 次投掷也能画在一张图上。黄线表示 1/6 ≈ 0.167。',
        en: 'We throw a fair die again and again and follow just one number: the [[rel_haeufigkeit]] of the 6 after each throw. The chart draws it as a line.\n\nCareful, the horizontal axis is special: 1 to 10, 10 to 100, 100 to 1000 … each get the same space. That way 100 000 throws fit into one picture. The yellow line shows 1/6 ≈ 0.167.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['many', 'mark', 'theory', 'reset'] },
      text: {
        de: 'Wirf **10-mal** einzeln und beobachte, wie die Linie springt.',
        zh: '一次一次地掷 **10 次**，看看这条线怎样跳动。',
        en: 'Throw **10 times**, one at a time, and watch how the line jumps.'
      },
      goal: s => s.total >= 10,
      done: {
        de: 'Am Anfang springt die relative Häufigkeit wild: Nach dem ersten Wurf ist sie entweder 0 oder 1, eine einzige 6 mehr oder weniger ändert sie stark.',
        zh: '一开始频率跳得很厉害：掷第一次后它要么是 0，要么是 1；多一个或少一个 6 都会让它变化很大。',
        en: 'At the start the relative frequency jumps wildly: after the first throw it is either 0 or 1, and one six more or less changes it a lot.'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Wo liegt die relative Häufigkeit der 6 nach **10 000** Würfen?',
        zh: '掷 **10 000** 次后，6 的频率会在哪里？',
        en: 'Where is the relative frequency of the 6 after **10 000** throws?'
      },
      options: [
        { de: 'genau bei 1/6', zh: '正好是 1/6', en: 'exactly at 1/6' },
        { de: 'irgendwo zwischen 0 und 0,5 – das bleibt Zufall', zh: '在 0 到 0.5 之间的某处——这仍然是偶然的', en: 'anywhere between 0 and 0.5 – it is still chance' },
        { de: 'sehr nah bei 1/6, fast immer weniger als 0,01 daneben', zh: '非常接近 1/6，几乎总是相差不到 0.01', en: 'very close to 1/6, almost always less than 0.01 off' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['mark', 'theory', 'reset'] },
      text: {
        de: 'Wirf weiter, bis es mindestens **10 000 Würfe** sind (× 1000, × 10 000).',
        zh: '继续掷，直到至少 **10 000 次**（× 1000、× 10 000）。',
        en: 'Keep throwing until there are at least **10 000 throws** (× 1000, × 10 000).'
      },
      goal: s => s.total >= 10000,
      done: {
        de: 'Die Linie beruhigt sich und schmiegt sich an 1/6 an – genau trifft sie es fast nie. Das ist das [[gesetz_grosse_zahlen]]: **Bei sehr vielen Versuchen liegt die relative Häufigkeit mit großer Sicherheit nahe bei der Wahrscheinlichkeit.**',
        zh: '这条线平静下来，贴近 1/6——但几乎从来不会正好等于它。这就是[[gesetz_grosse_zahlen]]：**试验次数非常多时，频率几乎一定会接近概率。**',
        en: 'The line calms down and hugs 1/6 – it almost never hits it exactly. That is the [[gesetz_grosse_zahlen]]: **with very many trials, the relative frequency is very likely to be close to the probability.**'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mark', 'theory'] },
      text: {
        de: 'Ist das bei jeder Versuchsreihe so? Starte **zwei neue Versuchsreihen** und wirf in jeder mindestens 1000-mal. Die alten Reihen bleiben grau stehen.',
        zh: '每一组试验都是这样吗？再开始**两组新的试验**，每组至少掷 1000 次。旧的几组会以灰色留在图上。',
        en: 'Is that so for every series? Start **two new series** and throw at least 1000 times in each. The old series stay in grey.'
      },
      goal: s => s.seen.includes('series|3') && s.total >= 1000 && s.old.length > 1 && (s.old[s.old.length - 1].slice(-1)[0] || [0])[0] >= 1000,
      done: {
        de: 'Am Anfang gehen die Reihen ganz verschiedene Wege – jede ist anders. Mit wachsender Zahl der Würfe laufen aber alle wie in einem Trichter auf 1/6 zu.',
        zh: '一开始各组走的路完全不同——每组都不一样。但随着投掷次数增加，它们都像进了漏斗一样，向 1/6 靠拢。',
        en: 'At the start the series go completely different ways – each is different. But as the number of throws grows, they all run into 1/6 as if through a funnel.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was sagt das Gesetz der großen Zahlen?', zh: '大数定律说的是什么？', en: 'What does the law of large numbers say?' },
          options: [
            { de: 'Nach vielen Sechsen kommt eine Zeit lang weniger oft die 6.', zh: '出现很多 6 之后，6 会有一段时间出现得少一些。', en: 'After many sixes, sixes come up less often for a while.' },
            { de: 'Bei sehr vielen Würfen liegt die relative Häufigkeit nahe bei der Wahrscheinlichkeit.', zh: '掷非常多次时，频率接近概率。', en: 'With very many throws the relative frequency is close to the probability.' },
            { de: 'Nach 6 Würfen kommt jede Zahl genau einmal vor.', zh: '掷 6 次后，每个数正好出现一次。', en: 'After 6 throws every number has come up exactly once.' }
          ],
          answer: 1,
          explain: { de: 'Der Würfel hat kein Gedächtnis – die frühen Würfe zählen bei sehr vielen Würfen einfach kaum noch.', zh: '骰子没有记忆——掷了非常多次之后，开头那几次就几乎不起作用了。', en: 'The die has no memory – with very many throws the early throws simply hardly count any more.' }
        },
        {
          q: { de: 'Ungefähr wie viele Sechsen erwartest du bei 600 Würfen?', zh: '掷 600 次，大约会出现多少个 6？', en: 'Roughly how many sixes do you expect in 600 throws?' },
          options: [{ de: 'genau 100', zh: '正好 100 个', en: 'exactly 100' }, { de: 'etwa 6', zh: '大约 6 个', en: 'about 6' }, { de: 'ungefähr 100', zh: '大约 100 个', en: 'roughly 100' }],
          answer: 2,
          explain: { de: '600 · 1/6 = 100 – aber genau 100 kommt nur selten heraus.', zh: '600 × 1/6 = 100——但正好 100 个的情况很少。', en: '600 · 1/6 = 100 – but exactly 100 is rare.' }
        },
        {
          q: { de: 'Wann weicht die relative Häufigkeit der 6 meist stärker von 1/6 ab?', zh: '什么时候 6 的频率通常偏离 1/6 更多？', en: 'When does the relative frequency of the 6 usually differ more from 1/6?' },
          options: [{ de: 'nach 100 Würfen', zh: '掷 100 次后', en: 'after 100 throws' }, { de: 'nach 10 000 Würfen', zh: '掷 10 000 次后', en: 'after 10 000 throws' }, { de: 'immer gleich stark', zh: '总是偏离得一样多', en: 'always by the same amount' }],
          answer: 0,
          explain: { de: 'Je weniger Würfe, desto größer die typischen Schwankungen. Nach 100 Würfen ist 0,12 oder 0,22 nichts Ungewöhnliches, nach 10 000 Würfen schon.', zh: '投掷次数越少，典型的波动就越大。掷 100 次后得到 0.12 或 0.22 并不稀奇，掷 10 000 次后就很不寻常了。', en: 'The fewer the throws, the larger the typical fluctuations. After 100 throws, 0.12 or 0.22 is nothing unusual; after 10 000 throws it would be.' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Bei wenigen Versuchen schwankt die [[rel_haeufigkeit]] stark.</li><li>[[gesetz_grosse_zahlen]]: Bei sehr vielen Versuchen liegt sie mit großer Sicherheit nahe bei der Wahrscheinlichkeit.</li><li>Genau gleich werden die beiden fast nie – und der Würfel „gleicht“ nichts aus, er hat kein Gedächtnis.</li><li>Deshalb kann man unbekannte Wahrscheinlichkeiten (z. B. bei einer Reißzwecke) durch sehr viele Versuche schätzen.</li></ul>',
        zh: '**小结**\n\n<ul><li>试验次数少时，[[rel_haeufigkeit]]波动很大。</li><li>[[gesetz_grosse_zahlen]]：试验次数非常多时，频率几乎一定接近概率。</li><li>两者几乎从来不会完全相等——而且骰子不会去“补偿”什么，它没有记忆。</li><li>所以，未知的概率（比如图钉落地时尖朝上的概率）可以通过大量试验来估计。</li></ul>',
        en: '**Summary**\n\n<ul><li>With few trials the [[rel_haeufigkeit]] fluctuates a lot.</li><li>[[gesetz_grosse_zahlen]]: with very many trials it is very likely to be close to the probability.</li><li>The two are almost never exactly equal – and the die does not “make up” for anything, it has no memory.</li><li>That is why unknown probabilities (e.g. of a drawing pin landing point up) can be estimated from very many trials.</li></ul>'
      }
    }
  ]
});
