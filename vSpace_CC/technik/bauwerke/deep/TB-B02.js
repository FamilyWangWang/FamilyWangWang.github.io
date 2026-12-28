/* TB-B02 · Wissen: Balken und Träger */
Lab.deep({
  id: 'TB-B02',
  lead: {
    de: 'Dasselbe Brett kann weich oder steif sein, je nachdem, wie du es hinlegst. Wer das versteht, spart beim Bauen tonnenweise Stahl.',
    zh: '同一块木板，放法不同，可以很软，也可以很硬。懂得这一点，建筑时能省下成吨的钢。',
    en: 'The same board can be soft or stiff depending on how you lay it. Whoever understands this saves tonnes of steel when building.'
  },
  seen: {
    de: 'Das Brett (18 cm × 3 cm) mit 60 kg:\n\n<table><tr><th>Lage</th><th>Abstand</th><th>Durchbiegung</th></tr><tr><td>flach</td><td>1 m</td><td>2,8 mm</td></tr><tr><td>flach</td><td>2 m</td><td>22,4 mm</td></tr><tr><td>flach</td><td>4 m</td><td>179,6 mm</td></tr><tr><td>hochkant</td><td>2 m</td><td>0,6 mm</td></tr></table>\n\nVier gleich schwere Stahlträger, 4 m lang, mit einer Tonne belastet: Vierkantstab 84,7 mm, liegender Doppel-T-Träger 42,2 mm, Rohr 13,5 mm, stehender Doppel-T-Träger 3,2 mm.',
    zh: '木板（18 cm × 3 cm）加 60 kg：\n\n<table><tr><th>放法</th><th>跨度</th><th>下弯</th></tr><tr><td>平放</td><td>1 m</td><td>2.8 mm</td></tr><tr><td>平放</td><td>2 m</td><td>22.4 mm</td></tr><tr><td>平放</td><td>4 m</td><td>179.6 mm</td></tr><tr><td>立放</td><td>2 m</td><td>0.6 mm</td></tr></table>\n\n四根一样重的钢梁，长 4 m，压着一吨：方钢 84.7 mm，横放的工字钢 42.2 mm，圆管 13.5 mm，竖放的工字钢 3.2 mm。',
    en: 'The board (18 cm × 3 cm) with 60 kg:\n\n<table><tr><th>position</th><th>distance</th><th>bending</th></tr><tr><td>flat</td><td>1 m</td><td>2.8 mm</td></tr><tr><td>flat</td><td>2 m</td><td>22.4 mm</td></tr><tr><td>flat</td><td>4 m</td><td>179.6 mm</td></tr><tr><td>on edge</td><td>2 m</td><td>0.6 mm</td></tr></table>\n\nFour equally heavy steel girders, 4 m long, loaded with one tonne: square bar 84.7 mm, I-beam on its side 42.2 mm, tube 13.5 mm, upright I-beam 3.2 mm.'
  },
  why: {
    de: '**Was passiert beim Biegen im Inneren?** Stell dir den Balken als Stapel dünner Schichten vor. Biegt er sich nach unten durch, werden die oberen Schichten kürzer und die unteren länger. Genau in der Mitte liegt eine Schicht, die ihre Länge behält. Sie heißt neutrale Faser.\n\n**Warum hilft Höhe so viel?** Zweimal. Erstens müssen sich die Randschichten bei einem hohen Balken stärker verformen, also wehren sie sich stärker. Zweitens sitzen sie weiter von der Mitte weg und haben einen längeren [[hebel|Hebelarm]]. Dazu kommt, dass ein höherer Balken einfach mehr Schichten hat.\n\n**Zusammen ergibt das die dritte Potenz.** Doppelte Höhe heißt 2 · 2 · 2 = 8-mal so steif. Doppelte Breite heißt nur doppelt so steif, wie zwei Balken nebeneinander.\n\n**Warum nimmt man dann nicht einfach ein ganz dünnes, sehr hohes Blech?** Es würde zur Seite wegkippen und ausbeulen. Deshalb bekommt der dünne Steg oben und unten breite Streifen, die Gurte. So entsteht das [[traegerprofil|Profil]] eines Doppel-T-Trägers.\n\n**Warum ist ein Rohr trotzdem oft besser?** Der Doppel-T-Träger ist nur in einer Richtung stark. Ein Rohr ist in jeder Richtung gleich steif und lässt sich schwer verdrehen. Für Masten, Fahrräder und Knochen, die von allen Seiten belastet werden, ist das ideal.\n\n**Warum zählt auch die Länge dreifach?** Bei einem längeren Balken hat die Last einen längeren Hebel, also wird er stärker gebogen. Diese Biegung verteilt sich auf mehr Strecke, und am Ende wirkt sich jeder kleine Knick über einen weiteren Weg aus.\n\n**Biegt er sich nur, oder bricht er auch?** Das sind zwei verschiedene Fragen. Beim Brechen zählt die [[zugkraft|Zugkraft]] am unteren Rand. Hochkant hält unser Brett 6-mal so viel aus wie flach, ist aber 36-mal so steif.\n\n**Kann man auch aus weichem Material Steifes bauen?** Ja. Falte ein Blatt Papier im Zickzack, und es trägt ein Buch. Die Falten geben dem Papier Höhe. Wellblech und Wellpappe nutzen dasselbe.',
    zh: '**弯曲时内部发生了什么？** 把梁想成一叠薄片。往下弯时，上面的薄片变短，下面的变长。正中间有一层长度不变，叫中性层。\n\n**为什么高度这么有用？** 有两个原因。第一，梁高，边缘层的变形就更大，抵抗也更强。第二，它们离中间更远，[[hebel|力臂]]更长。而且梁越高，层数本来就越多。\n\n**合起来就是三次方。** 高度加倍，硬度是 2 · 2 · 2 = 8 倍。宽度加倍，只是两倍，就像两根梁并排放。\n\n**那为什么不干脆用一块又薄又高的钢板？** 它会向旁边歪倒、鼓包。所以薄薄的腹板上下各加一条宽边，叫翼缘。这就是工字钢的[[traegerprofil|截面]]。\n\n**为什么圆管常常更好？** 工字钢只在一个方向上强。圆管在各个方向一样硬，也不容易扭转。电线杆、自行车和骨头要承受各个方向的力，用管状最理想。\n\n**为什么长度也要算三次？** 梁越长，负载的力臂越长，弯得越厉害；这种弯曲分布在更长的一段上；最后，每一点小小的弯折又在更长的路上放大。\n\n**只是弯，还是会断？** 这是两个问题。会不会断，要看下边缘的[[zugkraft|拉力]]。立放的木板能承受的力是平放的 6 倍，硬度却是 36 倍。\n\n**软的材料也能做出硬的东西吗？** 能。把一张纸折成锯齿形，它就能托住一本书。折痕给了纸高度。波纹铁皮和瓦楞纸用的是同一个道理。',
    en: '**What happens inside when it bends?** Imagine the beam as a pile of thin layers. If it bends downwards, the upper layers become shorter and the lower ones longer. Exactly in the middle lies a layer that keeps its length. It is called the neutral axis.\n\n**Why does height help so much?** Twice over. First, the outer layers of a high beam have to deform more, so they resist more. Second, they sit farther from the middle and have a longer [[hebel|lever arm]]. In addition a higher beam simply has more layers.\n\n**Together this gives the third power.** Twice the height means 2 · 2 · 2 = 8 times as stiff. Twice the width means only twice as stiff, like two beams side by side.\n\n**Why not simply take a very thin, very high sheet then?** It would tip over sideways and buckle. That is why the thin web gets wide strips at the top and bottom, the flanges. This gives the [[traegerprofil|section]] of an I-beam.\n\n**Why is a tube often better all the same?** The I-beam is strong in only one direction. A tube is equally stiff in every direction and hard to twist. For masts, bicycles and bones, which are loaded from all sides, this is ideal.\n\n**Why does the length count three times too?** With a longer beam the load has a longer lever, so it is bent more. This bending is spread over more length, and in the end every little kink takes effect over a longer way.\n\n**Does it only bend, or does it break too?** These are two different questions. For breaking the [[zugkraft|pull]] at the lower edge counts. On edge our board withstands 6 times as much as flat, but it is 36 times as stiff.\n\n**Can you build something stiff from soft material too?** Yes. Fold a sheet of paper in a zigzag and it carries a book. The folds give the paper height. Corrugated iron and corrugated cardboard use the same thing.'
  },
  formula: {
    intro: { de: 'Wie steif ist ein rechteckiger Balken im Vergleich zu einem anderen?', zh: '一根矩形梁和另一根相比有多硬？', en: 'How stiff is a rectangular beam compared with another?' },
    eq: { de: 'Steifigkeit ~ b · h · h · h', zh: '硬度 ~ b · h · h · h', en: 'stiffness ~ b · h · h · h' },
    read: {
      de: 'Die Breite zählt einmal, die Höhe dreimal. Das Zeichen ~ heißt: wächst im gleichen Verhältnis.',
      zh: '宽度算一次，高度算三次。符号 ~ 表示：按同样的比例增长。',
      en: 'The width counts once, the height three times. The sign ~ means: grows in the same ratio.'
    },
    symbols: [
      ['b', { de: 'Breite des Querschnitts', zh: '截面的宽', en: 'width of the cross-section' }],
      ['h', { de: 'Höhe des Querschnitts, in Richtung der Last', zh: '截面的高，沿负载方向', en: 'height of the cross-section, in the direction of the load' }]
    ],
    example: {
      de: 'Ein Balken von 6 cm × 12 cm: hochkant oder flach?\n\n1. Hochkant: 6 · 12 · 12 · 12 = 10 368\n\n2. Flach: 12 · 6 · 6 · 6 = 2592\n\n3. Verhältnis: 10 368 : 2592 = 4\n\nDas geht auch im Kopf: Doppelte Höhe bringt 8, halbe Breite nimmt die Hälfte weg.',
      zh: '一根 6 cm × 12 cm 的木梁：立放还是平放？\n\n1. 立放：6 · 12 · 12 · 12 = 10 368\n\n2. 平放：12 · 6 · 6 · 6 = 2592\n\n3. 比值：10 368 : 2592 = 4\n\n也可以心算：高度加倍得 8 倍，宽度减半再去掉一半。',
      en: 'A beam of 6 cm × 12 cm: on edge or flat?\n\n1. On edge: 6 · 12 · 12 · 12 = 10,368\n\n2. Flat: 12 · 6 · 6 · 6 = 2592\n\n3. Ratio: 10,368 : 2592 = 4\n\nThis works in your head too: twice the height gives 8, half the width takes away half.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Massiv ist immer am stabilsten.“', zh: '“实心的总是最结实。”', en: '"Solid is always the most stable."' },
      fix: {
        de: 'Bei gleichem Gewicht ist ein Rohr oder ein I-Träger viel steifer als ein massiver Stab.',
        zh: '重量相同时，圆管或工字钢比实心杆硬得多。',
        en: 'With the same weight a tube or an I-beam is much stiffer than a solid bar.'
      }
    },
    {
      claim: { de: '„Die Mitte trägt am meisten, denn dort ist die Last.“', zh: '“中间出力最多，因为重物在那里。”', en: '"The middle carries the most because the load is there."' },
      fix: {
        de: 'In der Mitte der Länge wird am stärksten gebogen, aber in der Mitte der Höhe passiert fast nichts.',
        zh: '沿长度方向，中间弯得最厉害；但沿高度方向，中间几乎不受力。',
        en: 'In the middle of the length the bending is strongest, but in the middle of the height hardly anything happens.'
      }
    },
    {
      claim: {
        de: '„Zwei Bretter übereinander sind so steif wie ein doppelt so dickes.“',
        zh: '“两块木板叠起来，和一块两倍厚的一样硬。”',
        en: '"Two boards on top of each other are as stiff as one twice as thick."'
      },
      fix: {
        de: 'Lose gestapelt gleiten sie aneinander und sind nur doppelt so steif. Fest verleimt sind sie achtmal so steif.',
        zh: '松松地叠着，它们会互相滑动，只有两倍硬。粘牢了，才有八倍。',
        en: 'Loosely stacked they slide on each other and are only twice as stiff. Firmly glued they are eight times as stiff.'
      }
    }
  ],
  life: {
    de: '**Lineal.** Lege ein Lineal über zwei Bücher und drücke in die Mitte, erst flach, dann hochkant. Spürst du den Unterschied?\n\n**Papierbrücke.** Falte ein Blatt Papier zu einem Zickzack und lege es über zwei Tassen. Wie viele Münzen trägt es, bevor es knickt?\n\n**Baustelle.** Suche an einer Baustelle oder einem Bahnhof Doppel-T-Träger. Stehen sie oder liegen sie? Fast immer stehen sie.\n\n**Halme und Knochen.** Ein Grashalm ist hohl, der Oberschenkelknochen auch. Die Natur spart Material genau dort, wo es wenig bringt.',
    zh: '**尺子。** 把尺子架在两本书上，在中间按压，先平放，再立着。感觉到区别了吗？\n\n**纸桥。** 把一张纸折成锯齿形，架在两只杯子上。它能托住多少枚硬币才会折？\n\n**工地。** 在工地或火车站找找工字钢。是竖着用还是横着用？几乎总是竖着。\n\n**草茎和骨头。** 草茎是空心的，大腿骨也是。大自然恰好在作用不大的地方省材料。',
    en: '**Ruler.** Lay a ruler across two books and press in the middle, first flat, then on edge. Do you feel the difference?\n\n**Paper bridge.** Fold a sheet of paper into a zigzag and lay it across two cups. How many coins does it carry before it buckles?\n\n**Building site.** At a building site or a railway station look for I-beams. Are they standing or lying? Almost always they are standing.\n\n**Stalks and bones.** A blade of grass has a hollow stalk, and the thigh bone is hollow too. Nature saves material exactly where it achieves little.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Balken wird dreimal so hoch gemacht, die Breite bleibt. Er ist dann …',
        zh: '梁的高度变成三倍，宽度不变。它的硬度是……',
        en: 'A beam is made three times as high, the width stays. It is then …'
      },
      options: [
        { de: '3-mal so steif', zh: '3 倍', en: '3 times as stiff' },
        { de: '9-mal so steif', zh: '9 倍', en: '9 times as stiff' },
        { de: '27-mal so steif', zh: '27 倍', en: '27 times as stiff' }
      ],
      answer: 2,
      explain: { de: '3 · 3 · 3 = 27', zh: '3 · 3 · 3 = 27', en: '3 · 3 · 3 = 27' }
    },
    {
      q: {
        de: 'Wo wird ein Brett über einem Bach **gezogen**, wenn du darauf stehst?',
        zh: '你站在架于小溪的木板上时，木板哪里**受拉**？',
        en: 'Where is a board across a stream **pulled** when you stand on it?'
      },
      options: [
        { de: 'an der Unterseite', zh: '下面', en: 'on the underside' },
        { de: 'an der Oberseite', zh: '上面', en: 'on the upper side' },
        { de: 'genau in der Mitte der Dicke', zh: '厚度的正中间', en: 'exactly in the middle of its thickness' }
      ],
      answer: 0,
      explain: { de: 'Dort wird das Holz länger.', zh: '那里的木头被拉长。', en: 'There the wood becomes longer.' }
    },
    {
      q: {
        de: 'Welcher Stab eignet sich am besten, wenn er von allen Seiten belastet wird?',
        zh: '要承受各个方向的力，哪种杆最合适？',
        en: 'Which bar is best if it is loaded from all sides?'
      },
      options: [{ de: 'ein flaches Band', zh: '扁带', en: 'a flat strip' }, { de: 'ein Rohr', zh: '圆管', en: 'a tube' }, { de: 'ein Doppel-T-Träger', zh: '工字钢', en: 'an I-beam' }],
      answer: 1,
      explain: { de: 'Es ist in jeder Richtung gleich steif.', zh: '它在各个方向一样硬。', en: 'It is equally stiff in every direction.' }
    }
  ],
  ledger: [
    { v: 36, calc: () => (18 / 3) ** 2, note: '' },
    { v: 6, calc: () => 18 / 3, note: 'strength ratio' },
    { v: 10368, calc: () => 6 * 12 ** 3, note: '' },
    { v: 2592, calc: () => 12 * 6 ** 3, note: '' },
    { v: 4, calc: () => 10368 / 2592, note: '' },
    { v: 27, calc: () => 3 ** 3, note: '' },
    { v: 8, calc: () => 2 ** 3, note: '' },
    { v: 22.4, calc: () => 600 * 8 / (48 * 11e9 * 0.18 * 0.03 ** 3 / 12) * 1000, note: 'mm' },
    { v: 2.8, calc: () => 600 / (48 * 11e9 * 0.18 * 0.03 ** 3 / 12) * 1000, note: 'mm' },
    { v: 179.6, calc: () => 600 * 64 / (48 * 11e9 * 0.18 * 0.03 ** 3 / 12) * 1000, note: 'mm' }
  ]
});
