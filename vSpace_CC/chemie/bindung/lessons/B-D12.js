/* B-D12 · Eis: warum es schwimmt / 冰为什么会浮起来 / Ice: why it floats */
Lab.lesson({
  id: 'B-D12',
  requires: [{ src: 'sims/solid3d.js', module: true }],
  sim: () => Sims.solid3d({ mode: 'ice', state: 'ice', hb: true, nb: false }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ice', state: 'ice', hb: true, nb: false, hide: true, locked: ['state', 'hb', 'nb'] },
      text: {
        de: 'Fast alle Stoffe sind im festen Zustand dichter als im flüssigen. Wasser ist die bekannteste Ausnahme: Eis schwimmt.\n\nDer Grund liegt im Aufbau. Jedes H₂O-Molekül (O rot, H weiß) bildet [[wasserstoffbruecke|Wasserstoffbrücken]] (blau gestrichelt) zu seinen Nachbarn. Im Eis ordnen sich diese Brücken zu einem regelmäßigen Netz. Von oben gesehen erkennt man sechseckige Kanäle, daher auch die sechseckige Form der Schneeflocken.',
        zh: '几乎所有物质在固态时都比液态时密度大。水是最著名的例外：冰会浮在水面上。\n\n原因在于结构。每个 H₂O 分子（O 红色，H 白色）与相邻分子形成[[wasserstoffbruecke|氢键]]（蓝色虚线）。在冰中，这些氢键排列成规则的网络。从上方看能认出六边形的通道，雪花的六角形也由此而来。',
        en: 'Almost all substances are denser as solids than as liquids. Water is the best-known exception: ice floats.\n\nThe reason lies in the structure. Every H₂O molecule (O red, H white) forms [[wasserstoffbruecke|hydrogen bonds]] (blue dashed) to its neighbours. In ice these bonds are arranged in a regular network. Seen from above you can make out hexagonal channels, which is also where the six-fold shape of snowflakes comes from.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ice', state: 'ice', hb: true, nb: false, hide: true, reset: true, locked: ['state'] },
      text: {
        de: 'Markiere ein Molekül und seine nächsten Nachbarn. Wie viele sind es?',
        zh: '标出一个分子及其最近的相邻分子。一共有几个？',
        en: 'Mark one molecule and its nearest neighbours. How many are there?'
      },
      goal: s => s.seen.includes('nb:ice'),
      done: {
        de: 'Genau **vier**, in den Ecken eines Tetraeders, je 276 pm entfernt. Zu zwei Nachbarn zeigen die eigenen H-Atome, die anderen zwei Nachbarn richten ihre H-Atome auf das O-Atom des markierten Moleküls. Diese Anordnung mit großen Winkeln ist sehr „luftig“.',
        zh: '恰好**四个**，位于正四面体的顶点，距离都是 276 pm。它自己的两个 H 原子指向其中两个邻居，另外两个邻居则把它们的 H 原子指向被标记分子的 O 原子。这种大夹角的排列非常“疏松”。',
        en: 'Exactly **four**, at the corners of a tetrahedron, each 276 pm away. The molecule\'s own H atoms point to two neighbours; the other two neighbours point their H atoms at the O atom of the marked molecule. This wide-angled arrangement is very "airy".'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ice', state: 'ice', hb: true, nb: false, hide: true, locked: ['state', 'hb', 'nb'] },
      text: {
        de: 'Beim Schmelzen (bei 0 °C) bricht ein Teil der Wasserstoffbrücken, und das starre Netz fällt teilweise zusammen. Was passiert mit dem Volumen einer bestimmten Masse?',
        zh: '熔化时（0 °C），一部分氢键断裂，刚性网络部分塌陷。一定质量的物质体积会怎样变化？',
        en: 'On melting (at 0 °C) some of the hydrogen bonds break and the rigid network partly collapses. What happens to the volume of a given mass?'
      },
      options: [
        { de: 'Es wird kleiner.', zh: '变小。', en: 'It decreases.' },
        { de: 'Es wird größer.', zh: '变大。', en: 'It increases.' },
        { de: 'Es bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ice', state: 'ice', hb: true, nb: false, reset: true },
      text: {
        de: 'Überprüfe: Schalte auf flüssiges Wasser um und vergleiche die Dichte.',
        zh: '检验一下：切换到液态水，比较密度。',
        en: 'Check: switch to liquid water and compare the density.'
      },
      goal: s => s.seen.includes('w:water'),
      done: {
        de: 'Im selben Volumen finden etwa 9 % mehr Moleküle Platz: Die Dichte steigt von 0,92 g/cm³ (Eis) auf 1,00 g/cm³ (Wasser). Umgekehrt dehnt sich Wasser beim Gefrieren um rund 9 % aus. Darum platzen volle Glasflaschen im Gefrierfach, und Frost sprengt Gestein.',
        zh: '同样的体积中能多容纳约 9 % 的分子：密度从 0.92 g/cm³（冰）增加到 1.00 g/cm³（水）。反过来，水结冰时体积膨胀约 9 %。所以装满水的玻璃瓶在冷冻室里会胀裂，冰冻能使岩石崩裂。',
        en: 'About 9 % more molecules fit into the same volume: the density rises from 0.92 g/cm³ (ice) to 1.00 g/cm³ (water). Conversely, water expands by about 9 % when it freezes. That is why full glass bottles burst in the freezer and frost splits rock.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ice', state: 'water', hb: false, nb: false, reset: true, locked: ['state'] },
      text: {
        de: 'Zeige auch im flüssigen Wasser die Wasserstoffbrücken an.',
        zh: '在液态水中也显示氢键。',
        en: 'Show the hydrogen bonds in liquid water too.'
      },
      goal: s => s.seen.includes('hb:water'),
      done: {
        de: 'Auch im Wasser gibt es noch viele Wasserstoffbrücken, aber nicht mehr jedes Molekül hat vier, und das Netz ist ungeordnet. Die Brücken brechen in Billionstelsekunden und bilden sich neu, darum ist Wasser flüssig. Das Bild ist nur eine Momentaufnahme.',
        zh: '水中仍有许多氢键，但不再是每个分子都有四个，而且网络是无序的。这些氢键在万亿分之一秒内断开又重新形成，所以水是液体。图中只是一个瞬间的快照。',
        en: 'There are still many hydrogen bonds in water, but not every molecule has four any more and the network is disordered. The bonds break and re-form within trillionths of a second, which is why water is liquid. The picture is only a snapshot.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'ice', state: 'water', hb: true, nb: false, locked: ['state', 'hb', 'nb'] },
      text: {
        de: 'Diese [[anomalie_wasser|Anomalie des Wassers]] geht nach dem Schmelzen noch weiter: Zwischen 0 °C und 4 °C brechen weitere Reste des offenen Netzes zusammen, das Wasser wird beim Erwärmen zunächst noch dichter. Erst oberhalb von 4 °C dehnt es sich wie andere Flüssigkeiten aus.\n\nFolge für Seen im Winter: Das dichteste Wasser (4 °C) sinkt nach unten, das Eis bildet sich oben und isoliert. Fische überwintern im 4 °C kalten Tiefenwasser.',
        zh: '这种[[anomalie_wasser|水的反常膨胀]]在熔化后还在继续：在 0 °C 到 4 °C 之间，开放网络的残余部分继续塌陷，水在升温时反而先变得更密。只有高于 4 °C 时，它才像其他液体一样受热膨胀。\n\n对冬天湖泊的影响：密度最大的水（4 °C）沉到底部，冰在上面形成并起到隔热作用。鱼在 4 °C 的深层水中过冬。',
        en: 'This [[anomalie_wasser|anomaly of water]] continues after melting: between 0 °C and 4 °C further remnants of the open network collapse, so water at first becomes even denser as it warms. Only above 4 °C does it expand like other liquids.\n\nConsequence for lakes in winter: the densest water (4 °C) sinks to the bottom, ice forms on top and insulates. Fish spend the winter in the 4 °C deep water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele nächste Nachbarn hat ein H₂O-Molekül im Eis?', zh: '冰中一个 H₂O 分子有几个最近邻分子？', en: 'How many nearest neighbours does an H₂O molecule have in ice?' },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '2', zh: '2', en: '2' }, { de: '6', zh: '6', en: '6' }],
          answer: 0,
          explain: { de: 'Zwei über die eigenen H-Atome, zwei über die H-Atome der Nachbarn.', zh: '两个通过它自己的 H 原子，两个通过邻居的 H 原子。', en: 'Two via its own H atoms, two via the neighbours\' H atoms.' }
        },
        {
          q: { de: 'Warum ist Eis weniger dicht als Wasser?', zh: '为什么冰的密度比水小？', en: 'Why is ice less dense than water?' },
          options: [{ de: 'Die Wasserstoffbrücken halten die Moleküle in einem offenen Netz mit Hohlräumen fest.', zh: '氢键把分子固定在一个有空隙的开放网络中。', en: 'The hydrogen bonds hold the molecules in an open network with cavities.' }, { de: 'Eis enthält eingeschlossene Luftblasen.', zh: '冰中封闭着气泡。', en: 'Ice contains trapped air bubbles.' }, { de: 'Die Moleküle sind im Eis größer.', zh: '冰中的分子更大。', en: 'The molecules are bigger in ice.' }],
          answer: 0,
          explain: { de: 'Auch völlig blasenfreies Eis schwimmt; es liegt am Kristallaufbau.', zh: '即使是完全没有气泡的冰也会浮起来；原因在于晶体结构。', en: 'Even completely bubble-free ice floats; it is due to the crystal structure.' }
        },
        {
          q: { de: 'Bei welcher Temperatur hat Wasser (bei Normaldruck) seine größte Dichte?', zh: '在标准大气压下，水在什么温度时密度最大？', en: 'At what temperature (at normal pressure) does water have its greatest density?' },
          options: [{ de: 'Bei etwa 4 °C', zh: '约 4 °C', en: 'At about 4 °C' }, { de: 'Bei 0 °C', zh: '0 °C', en: 'At 0 °C' }, { de: 'Bei 100 °C', zh: '100 °C', en: 'At 100 °C' }],
          answer: 0,
          explain: { de: 'Genauer bei 3,98 °C.', zh: '更精确地说是 3.98 °C。', en: 'More precisely at 3.98 °C.' }
        },
        {
          q: { de: 'Eine ganz mit Wasser gefüllte, verschlossene Glasflasche wird eingefroren. Was passiert?', zh: '一个装满水并密封的玻璃瓶被冷冻。会发生什么？', en: 'A sealed glass bottle completely filled with water is frozen. What happens?' },
          options: [{ de: 'Sie kann platzen, weil Wasser beim Gefrieren sein Volumen um etwa 9 % vergrößert.', zh: '它可能会胀裂，因为水结冰时体积增大约 9 %。', en: 'It may burst, because water increases its volume by about 9 % on freezing.' }, { de: 'In der Flasche entsteht ein Hohlraum, weil Eis weniger Platz braucht.', zh: '瓶中会出现空隙，因为冰占的空间更小。', en: 'A cavity forms in the bottle, because ice needs less space.' }, { de: 'Nichts, das Volumen bleibt gleich.', zh: '什么也不会发生，体积不变。', en: 'Nothing, the volume stays the same.' }],
          answer: 0,
          explain: { de: '1 g Wasser nimmt 1,00 cm³ ein, 1 g Eis 1,09 cm³.', zh: '1 g 水占 1.00 cm³，1 g 冰占 1.09 cm³。', en: '1 g of water takes up 1.00 cm³, 1 g of ice 1.09 cm³.' }
        }
      ]
    }
  ]
});
