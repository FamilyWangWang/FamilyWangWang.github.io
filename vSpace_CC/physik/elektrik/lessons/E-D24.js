/* E-D24 · Der Millikan-Versuch: Wie groß ist die kleinste Ladung? / 密立根实验：最小的电荷有多大？ / The Millikan experiment: how big is the smallest charge? */
Lab.lesson({
  id: 'E-D24',
  requires: [{ src: '../quanten/sims/modern3d.js', module: true }],
  sim: () => Sims.modern3d({ mode: 'millikan' }),
  steps: [
    {
      type: 'explain',
      sim: { tr: 1, U: 0, raster: false, reset: true, locked: ['tr', 'U', 'note', 'raster'] },
      text: {
        de: 'Zwischen zwei Metallplatten schwebt ein winziges Öltröpfchen. Es ist hier stark vergrößert, in Wirklichkeit misst es nur etwa einen tausendstel Millimeter. Beim Zerstäuben hat es ein paar Elektronen zu viel bekommen, es ist also negativ geladen.\n\nOhne Spannung sinkt es langsam. Aus dem Sinktempo berechnet man seine Masse. Die obere Platte wird später positiv geladen und zieht es nach oben.',
        zh: '两块金属板之间有一颗极小的油滴。图中放大了很多，实际只有约千分之一毫米。喷雾时它多得到了几个电子，所以带负电。\n\n没有电压时，它慢慢下落。由下落的快慢可以算出它的质量。之后上面的板带正电，把它向上拉。',
        en: 'Between two metal plates there is a tiny drop of oil. It is greatly enlarged here; in reality it measures only about a thousandth of a millimetre. When it was sprayed it picked up a few extra electrons, so it is negatively charged.\n\nWithout a voltage it sinks slowly. From its sinking speed you calculate its mass. Later the upper plate is charged positively and pulls the drop upwards.'
      }
    },
    {
      type: 'predict',
      sim: { tr: 1, U: 0, hide: true, locked: ['tr', 'U', 'note', 'raster'] },
      text: {
        de: 'Zwei Tröpfchen haben dieselbe Masse. A trägt doppelt so viel Ladung wie B. Welches braucht die kleinere Spannung, um zu schweben?',
        zh: '两颗油滴质量相同，A 的电荷是 B 的两倍。哪一颗悬浮所需的电压更小？',
        en: 'Two drops have the same mass. A carries twice as much charge as B. Which needs the smaller voltage to hover?'
      },
      options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'beide gleich viel', zh: '一样大', en: 'both the same' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { tr: 1, U: 0, raster: false, locked: ['tr', 'raster'] },
      text: {
        de: 'Bei A genügt die halbe Spannung, denn doppelte Ladung heißt doppelte Kraft. Bringe nun Tröpfchen 1 genau zum Schweben: Beide Kräfte müssen gleich groß sein. Trage dann die Ladung ein.',
        zh: 'A 只需要一半的电压，因为电荷加倍，力也加倍。现在让油滴 1 正好悬浮：两个力必须一样大。然后记录电荷。',
        en: 'For A half the voltage is enough, because twice the charge means twice the force. Now make drop 1 hover exactly: both forces must be equal. Then record the charge.'
      },
      goal: s => s.seen.includes('n:1'),
      done: {
        de: 'Bei 349 V halten sich Gewichtskraft und elektrische Kraft die Waage. Daraus folgt q = 3,20 · 10⁻¹⁹ C.',
        zh: '349 V 时，重力和电场力平衡，由此得到 q = 3.20 · 10⁻¹⁹ C。',
        en: 'At 349 V the weight and the electric force balance. From this q = 3.20 · 10⁻¹⁹ C follows.'
      }
    },
    {
      type: 'explain',
      sim: { tr: 1, U: 349, raster: false, locked: ['tr', 'raster'] },
      text: {
        de: 'Die Rechnung dahinter: Das Feld zwischen den Platten hat die Stärke E = U/d mit d = 6 mm. Die elektrische Kraft ist q·E, die Gewichtskraft m·g.\n\nBeim Schweben gilt q · U/d = m · g, also q = m · g · d / U.\n\nMit einem einzigen Tröpfchen weiß man noch nicht viel. Interessant wird der Vergleich.',
        zh: '背后的计算：两板之间的场强是 E = U/d，d = 6 mm。电场力是 q·E，重力是 m·g。\n\n悬浮时 q · U/d = m · g，所以 q = m · g · d / U。\n\n只测一颗油滴，还看不出什么。有意思的是互相比较。',
        en: 'The calculation behind it: the field between the plates has the strength E = U/d with d = 6 mm. The electric force is q·E, the weight is m·g.\n\nWhen the drop hovers, q · U/d = m · g, so q = m · g · d / U.\n\nA single drop does not tell you much yet. The comparison is what is interesting.'
      }
    },
    {
      type: 'task',
      sim: { tr: 2, U: 0, raster: false, locked: ['raster'] },
      text: {
        de: 'Miss auch die Tröpfchen 2 bis 6. Achte im Diagramm auf die Höhen der roten Punkte.',
        zh: '再测量油滴 2 到 6。注意图中红点的高度。',
        en: 'Measure drops 2 to 6 as well. Watch the heights of the red dots in the diagram.'
      },
      goal: s => [2, 3, 4, 5, 6].every(i => s.seen.includes('n:' + i)),
      done: {
        de: 'Die Ladungen sind ungefähr 1,6 · 3,2 · 4,8 · 6,4 und 8,0 (mal 10⁻¹⁹ C). Andere Werte kommen nicht vor. Tröpfchen 1 und 5 haben verschiedene Massen, aber dieselbe Ladung.',
        zh: '电荷大约是 1.6、3.2、4.8、6.4 和 8.0（乘以 10⁻¹⁹ C）。没有别的值。油滴 1 和 5 质量不同，电荷却相同。',
        en: 'The charges are about 1.6, 3.2, 4.8, 6.4 and 8.0 (times 10⁻¹⁹ C). No other values occur. Drops 1 and 5 have different masses but the same charge.'
      }
    },
    {
      type: 'predict',
      sim: { tr: 1, U: 0, raster: false, hide: true, locked: ['tr', 'U', 'note', 'raster'] },
      text: {
        de: 'Jemand misst mit derselben Genauigkeit an einem weiteren Öltröpfchen. Welche Ladung ist möglich?',
        zh: '有人用同样的精度测量另一颗油滴。它的电荷可能是多少？',
        en: 'Someone measures another oil drop with the same precision. Which charge is possible?'
      },
      options: [
        { de: '2,4 · 10⁻¹⁹ C', zh: '2.4 · 10⁻¹⁹ C', en: '2.4 · 10⁻¹⁹ C' },
        { de: '4,0 · 10⁻¹⁹ C', zh: '4.0 · 10⁻¹⁹ C', en: '4.0 · 10⁻¹⁹ C' },
        { de: '9,6 · 10⁻¹⁹ C', zh: '9.6 · 10⁻¹⁹ C', en: '9.6 · 10⁻¹⁹ C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { tr: 1, U: 0, raster: false, locked: ['tr', 'U', 'note'] },
      text: {
        de: 'Schalte die Vielfachen von 1,6 · 10⁻¹⁹ C ein und vergleiche.',
        zh: '显示 1.6 · 10⁻¹⁹ C 的倍数，然后比较。',
        en: 'Switch on the multiples of 1.6 · 10⁻¹⁹ C and compare.'
      },
      goal: s => s.raster,
      done: {
        de: 'Alle Punkte liegen auf den Linien 1e bis 5e. 9,6 wäre 6e, 2,4 und 4,0 lägen dazwischen. Ladung gibt es nur in Paketen der [[elementarladung]] e = 1,602 · 10⁻¹⁹ C.',
        zh: '所有的点都落在 1e 到 5e 的线上。9.6 就是 6e，而 2.4 和 4.0 落在两条线之间。电荷只能是[[elementarladung]] e = 1.602 · 10⁻¹⁹ C 的整数倍。',
        en: 'All the dots lie on the lines 1e to 5e. 9.6 would be 6e, while 2.4 and 4.0 would lie in between. Charge comes only in packets of the [[elementarladung]] e = 1.602 · 10⁻¹⁹ C.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein geladenes Öltröpfchen schwebt zwischen zwei Platten. Was gilt?',
            zh: '一颗带电的油滴悬浮在两块板之间。这时怎样？',
            en: 'A charged oil drop hovers between two plates. What holds?'
          },
          options: [
            { de: 'Es wirkt keine Kraft auf das Tröpfchen.', zh: '油滴不受力。', en: 'No force acts on the drop.' },
            {
              de: 'Elektrische Kraft und Gewichtskraft sind gleich groß und entgegengesetzt.',
              zh: '电场力与重力大小相等、方向相反。',
              en: 'The electric force and the weight are equal and opposite.'
            },
            { de: 'Die elektrische Kraft ist größer als die Gewichtskraft.', zh: '电场力大于重力。', en: 'The electric force is larger than the weight.' }
          ],
          answer: 1,
          explain: {
            de: 'Es herrscht Kräftegleichgewicht. (Der kleine Auftrieb in Luft ist hier vernachlässigt.)',
            zh: '力是平衡的。（这里忽略了空气中很小的浮力。）',
            en: 'The forces are balanced. (The small buoyancy in air is neglected here.)'
          }
        },
        {
          q: {
            de: 'Ein Körper trägt 5 überschüssige Elektronen. Wie groß ist der Betrag seiner Ladung?',
            zh: '一个物体多了 5 个电子。它的电荷大小是多少？',
            en: 'A body carries 5 extra electrons. How large is the amount of its charge?'
          },
          options: [
            { de: '8,0 · 10⁻¹⁹ C', zh: '8.0 · 10⁻¹⁹ C', en: '8.0 · 10⁻¹⁹ C' },
            { de: '1,6 · 10⁻¹⁹ C', zh: '1.6 · 10⁻¹⁹ C', en: '1.6 · 10⁻¹⁹ C' },
            { de: '0,32 · 10⁻¹⁹ C', zh: '0.32 · 10⁻¹⁹ C', en: '0.32 · 10⁻¹⁹ C' }
          ],
          answer: 0,
          explain: { de: '5 · 1,6 · 10⁻¹⁹ C.', zh: '5 · 1.6 · 10⁻¹⁹ C。', en: '5 · 1.6 · 10⁻¹⁹ C.' }
        },
        {
          q: {
            de: 'Bei einem Tröpfchen braucht man 400 V zum Schweben. Es verliert die Hälfte seiner Ladung, die Masse bleibt praktisch gleich. Welche Spannung braucht man jetzt?',
            zh: '一颗油滴悬浮需要 400 V。它失去了一半电荷，质量几乎不变。现在需要多大的电压？',
            en: 'A drop needs 400 V to hover. It loses half of its charge, while its mass stays practically the same. Which voltage is needed now?'
          },
          options: [{ de: '200 V', zh: '200 V', en: '200 V' }, { de: '400 V', zh: '400 V', en: '400 V' }, { de: '800 V', zh: '800 V', en: '800 V' }],
          answer: 2,
          explain: { de: 'Halbe Ladung braucht das doppelte Feld.', zh: '电荷减半，电场就要加倍。', en: 'Half the charge needs twice the field.' }
        }
      ]
    }
  ]
});
