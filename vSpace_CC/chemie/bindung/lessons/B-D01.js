/* B-D01 · Metallbindung und dichteste Kugelpackungen / 金属键与最密堆积 / Metallic bonding and close packing */
Lab.lesson({
  id: 'B-D01',
  requires: [{ src: 'sims/metal3d.js', module: true }],
  sim: () => Sims.metal3d({ mode: 'bond' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'bond', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 1, nb: false, reset: true, locked: ['mat', 'shift', 'volt'] },
      text: {
        de: 'Metalle glänzen, leiten Strom und Wärme und lassen sich biegen, hämmern und zu Draht ziehen. Wie passt das zu ihrem Aufbau?\n\nDas Modell der [[metallbindung]]: Jedes Metallatom gibt seine Außenelektronen ab. Übrig bleiben positiv geladene **Atomrümpfe**, die regelmäßig angeordnet sind. Die abgegebenen Elektronen gehören keinem Atom mehr; sie bewegen sich frei zwischen den Atomrümpfen – ein [[elektronengas]]. Die Anziehung zwischen den positiven Atomrümpfen und dem negativen Elektronengas hält das Metall zusammen.',
        zh: '金属有光泽，能导电导热，还能弯曲、锤打和拉成丝。这些性质和它们的结构有什么关系？\n\n[[metallbindung]]的模型：每个金属原子都失去它的最外层电子。剩下带正电的**原子实**，它们规则地排列着。失去的电子不再属于某一个原子；它们在原子实之间自由运动——形成[[elektronengas]]。带正电的原子实和带负电的电子气之间的吸引力把金属结合在一起。',
        en: 'Metals shine, conduct electricity and heat, and can be bent, hammered and drawn into wire. How does this fit their structure?\n\nThe model of [[metallbindung]]: every metal atom gives up its outer electrons. What remains are positively charged **atomic cores**, arranged regularly. The released electrons no longer belong to any one atom; they move freely between the cores – an [[elektronengas]]. The attraction between the positive cores and the negative electron gas holds the metal together.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'bond', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 1, nb: false, locked: ['mat', 'shift'] },
      text: {
        de: 'Lege eine Spannung an das Metall an. Was machen die Elektronen?',
        zh: '给金属接通电压。电子会怎样运动？',
        en: 'Apply a voltage to the metal. What do the electrons do?'
      },
      goal: s => s.seen.includes('volt'),
      done: {
        de: 'Die Elektronen wandern zusätzlich zu ihrer ungeordneten Bewegung in eine Richtung – ein elektrischer Strom. Metalle leiten deshalb so gut. Die beweglichen Elektronen erklären auch die gute Wärmeleitung und den Glanz: Sie nehmen Licht auf und strahlen es sofort wieder ab.',
        zh: '电子除了无规则运动之外，还朝一个方向定向移动——这就是电流。所以金属导电性很好。可以自由移动的电子也解释了金属良好的导热性和光泽：它们吸收光，又立刻把光发射出去。',
        en: 'On top of their random motion the electrons drift in one direction – an electric current. That is why metals conduct so well. The mobile electrons also explain the good heat conduction and the shine: they absorb light and immediately emit it again.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'bond', mat: 'salt', volt: false, shifted: false, order: 'fcc', layers: 1, nb: false, locked: ['mat', 'shift', 'volt'] },
      text: {
        de: 'Ein Hammerschlag verschiebt die obere Hälfte eines Kristalls um einen Teilchenabstand. Was passiert bei einem Metall, was bei einem Salzkristall wie Kochsalz?',
        zh: '锤子一敲，晶体的上半部分移动了一个粒子间距。金属会怎样？像食盐这样的盐晶体又会怎样？',
        en: 'A hammer blow shifts the upper half of a crystal by one particle spacing. What happens to a metal, and what to a salt crystal like table salt?'
      },
      options: [
        { de: 'Das Metall verformt sich, der Salzkristall zerbricht.', zh: '金属变形，盐晶体破裂。', en: 'The metal deforms, the salt crystal breaks.' },
        { de: 'Beide zerbrechen.', zh: '两者都破裂。', en: 'Both break.' },
        { de: 'Das Metall zerbricht, der Salzkristall verformt sich.', zh: '金属破裂，盐晶体变形。', en: 'The metal breaks, the salt crystal deforms.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'bond', mat: 'salt', volt: false, shifted: false, order: 'fcc', layers: 1, nb: false, locked: ['volt'] },
      text: {
        de: 'Verschiebe die obere Schicht beim Salzkristall und beim Metall.',
        zh: '分别推动盐晶体和金属的上层。',
        en: 'Shift the upper layer of the salt crystal and of the metal.'
      },
      goal: s => s.seen.includes('shift:salt') && s.seen.includes('shift:metal'),
      done: {
        de: 'Im Salz liegen nach der Verschiebung Na⁺ über Na⁺ und Cl⁻ über Cl⁻ – sie stoßen sich ab, der Kristall bricht: Salze sind **spröde**.\n\nIm Metall sieht jeder Atomrumpf nach der Verschiebung wieder dieselbe Umgebung: Atomrümpfe im Elektronengas. Die Bindung ist **ungerichtet** – es gibt keine bestimmten Partner, die getrennt werden. Metalle sind deshalb **verformbar** (duktil).',
        zh: '推动之后，盐晶体中 Na⁺ 对着 Na⁺，Cl⁻ 对着 Cl⁻——它们互相排斥，晶体就破裂了：盐是**脆的**。\n\n金属中，推动之后每个原子实周围的环境还是一样的：电子气中的原子实。这种键是**没有方向性的**——没有哪一对确定的伙伴会被分开。所以金属是**可以变形的**（有延展性）。',
        en: 'In the salt, after the shift Na⁺ lies over Na⁺ and Cl⁻ over Cl⁻ – they repel and the crystal breaks: salts are **brittle**.\n\nIn the metal every core has the same surroundings after the shift: cores in the electron gas. The bond is **non-directional** – there are no particular partners that get separated. That is why metals are **deformable** (ductile).'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'stack', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 1, nb: false, locked: ['order', 'layers', 'nb'] },
      text: {
        de: 'Weil die Metallbindung in alle Richtungen gleich wirkt, ordnen sich die Atomrümpfe wie gleich große Kugeln: so dicht wie möglich.\n\nIn einer Ebene liegt jede Kugel zwischen sechs anderen (Lage **A**). Für die nächste Schicht gibt es zwei Sorten von Mulden, **B** und **C** (siehe Draufsicht). Die zweite Schicht legt sich in die B-Mulden. Bei der dritten Schicht hat man die Wahl: wieder über A oder in die C-Mulden.',
        zh: '因为金属键在各个方向上的作用都相同，原子实就像大小相同的球一样排列：尽可能紧密。\n\n在一个平面内，每个球被六个球包围（位置 **A**）。下一层可以放在两种凹陷处：**B** 和 **C**（见俯视图）。第二层放在 B 凹陷处。放第三层时可以选择：再放在 A 的正上方，或者放在 C 凹陷处。',
        en: 'Because the metallic bond acts equally in all directions, the cores arrange themselves like equal spheres: as densely as possible.\n\nIn a plane each sphere lies among six others (position **A**). For the next layer there are two kinds of hollows, **B** and **C** (see top view). The second layer goes into the B hollows. For the third layer there is a choice: above A again, or into the C hollows.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'stack', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 1, nb: false, locked: ['nb'] },
      text: {
        de: 'Staple drei Schichten – einmal in der Folge A B A, einmal in der Folge A B C.',
        zh: '堆三层——一次按照 A B A 的顺序，一次按照 A B C 的顺序。',
        en: 'Stack three layers – once in the order A B A, once in the order A B C.'
      },
      goal: s => s.seen.some(x => /^stack:hcp:[34]$/.test(x)) && s.seen.some(x => /^stack:fcc:[34]$/.test(x)),
      done: {
        de: 'Beide Stapel sind gleich dicht. Bei **A B A B …** liegt schon die dritte Schicht wieder genau über der ersten: die **hexagonal dichteste Packung** (z. B. Magnesium, Zink, Titan). Bei **A B C A B C …** wiederholt sich erst die vierte Schicht: die **kubisch dichteste Packung** (z. B. Kupfer, Aluminium, Silber, Gold).',
        zh: '两种堆积同样紧密。按照 **A B A B …** 时，第三层就又正好在第一层的正上方：这是**六方最密堆积**（例如镁、锌、钛）。按照 **A B C A B C …** 时，第四层才和第一层重复：这是**立方最密堆积**（例如铜、铝、银、金）。',
        en: 'Both stacks are equally dense. With **A B A B …** the third layer already lies exactly over the first again: the **hexagonal close packing** (e.g. magnesium, zinc, titanium). With **A B C A B C …** only the fourth layer repeats the first: the **cubic close packing** (e.g. copper, aluminium, silver, gold).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'stack', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 3, nb: false, locked: ['order', 'layers', 'nb'] },
      text: {
        de: 'Wie viele Kugeln berührt eine Kugel in der mittleren Schicht einer dichtesten Packung?',
        zh: '在最密堆积中，中间一层的一个球与多少个球相接触？',
        en: 'How many spheres does a sphere in the middle layer of a close packing touch?'
      },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '8', zh: '8', en: '8' },
        { de: '12', zh: '12', en: '12' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mode: 'stack', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 3, nb: false, locked: [] },
      text: {
        de: 'Lass dir die Nachbarn einer Kugel in der mittleren Schicht anzeigen (mindestens drei Schichten). Vergleiche A B A und A B C.',
        zh: '显示中间一层中一个球的相邻球（至少三层）。比较 A B A 和 A B C。',
        en: 'Show the neighbours of a sphere in the middle layer (at least three layers). Compare A B A and A B C.'
      },
      goal: s => s.nb && s.layers >= 3,
      done: {
        de: '12 Nachbarn: 6 in derselben Schicht, 3 darunter, 3 darüber – die [[koordinationszahl]] ist 12, in beiden Packungen. Der Unterschied: Bei A B A liegen die 3 oberen Nachbarn genau über den 3 unteren, bei A B C sind sie verdreht.\n\nIn beiden Packungen füllen die Kugeln 74 % des Raums – dichter geht es mit gleich großen Kugeln nicht.',
        zh: '12 个相邻的球：同一层中 6 个，下面 3 个，上面 3 个——[[koordinationszahl]]是 12，两种堆积都一样。区别在于：A B A 中上面的 3 个正好在下面 3 个的正上方，A B C 中则是错开的。\n\n两种堆积中，球都占据了 74% 的空间——大小相同的球不可能堆得更紧密了。',
        en: '12 neighbours: 6 in the same layer, 3 below, 3 above – the [[koordinationszahl]] is 12, in both packings. The difference: with A B A the 3 upper neighbours lie exactly above the 3 lower ones, with A B C they are rotated.\n\nIn both packings the spheres fill 74 % of the space – equal spheres cannot be packed more densely.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum leiten Metalle den elektrischen Strom?', zh: '为什么金属能导电？', en: 'Why do metals conduct electricity?' },
          options: [{ de: 'Sie enthalten frei bewegliche Elektronen.', zh: '它们含有可以自由移动的电子。', en: 'They contain freely moving electrons.' }, { de: 'Ihre Atomrümpfe wandern durch den Draht.', zh: '它们的原子实在导线中移动。', en: 'Their atomic cores move through the wire.' }, { de: 'Sie bestehen aus Ionen wie Salze.', zh: '它们和盐一样由离子构成。', en: 'They are made of ions like salts.' }],
          answer: 0,
          explain: { de: 'Das Elektronengas ist frei beweglich; mit einer Spannung wandert es in eine Richtung. Die Atomrümpfe bleiben an ihren Plätzen.', zh: '电子气可以自由移动；接通电压后它朝一个方向定向移动。原子实留在原来的位置上。', en: 'The electron gas moves freely; with a voltage it drifts in one direction. The cores stay in place.' }
        },
        {
          q: { de: 'Warum zerbricht ein Kochsalzkristall beim Hammerschlag, ein Stück Kupfer aber nicht?', zh: '为什么食盐晶体被锤子一敲就碎，而一块铜却不会？', en: 'Why does a salt crystal shatter under a hammer blow, but a piece of copper does not?' },
          options: [{ de: 'Im Salz kommen gleich geladene Ionen übereinander und stoßen sich ab.', zh: '盐中同种电荷的离子上下相对，互相排斥。', en: 'In the salt ions of equal charge come on top of each other and repel.' }, { de: 'Kupfer ist schwerer als Salz.', zh: '铜比盐重。', en: 'Copper is heavier than salt.' }, { de: 'Kupfer enthält keine geladenen Teilchen.', zh: '铜中没有带电粒子。', en: 'Copper contains no charged particles.' }],
          answer: 0,
          explain: { de: 'Kupfer enthält sehr wohl Ladungen (Atomrümpfe und Elektronen), aber die Bindung ist ungerichtet: Nach dem Verschieben ist die Umgebung wieder gleich.', zh: '铜中其实有电荷（原子实和电子），但金属键没有方向性：推动之后周围环境还是一样的。', en: 'Copper does contain charges (cores and electrons), but the bond is non-directional: after the shift the surroundings are the same again.' }
        },
        {
          q: { de: 'Welche Stapelfolge hat die kubisch dichteste Packung?', zh: '立方最密堆积的堆积顺序是什么？', en: 'What stacking order does cubic close packing have?' },
          options: [{ de: 'A B A B …', zh: 'A B A B …', en: 'A B A B …' }, { de: 'A B C A B C …', zh: 'A B C A B C …', en: 'A B C A B C …' }, { de: 'A A A …', zh: 'A A A …', en: 'A A A …' }],
          answer: 1,
          explain: { de: 'A B C A B C … ist kubisch dichtest (Cu, Al, Ag, Au), A B A B … hexagonal dichtest (Mg, Zn, Ti).', zh: 'A B C A B C … 是立方最密堆积（Cu、Al、Ag、Au），A B A B … 是六方最密堆积（Mg、Zn、Ti）。', en: 'A B C A B C … is cubic close packing (Cu, Al, Ag, Au), A B A B … hexagonal close packing (Mg, Zn, Ti).' }
        },
        {
          q: { de: 'Welchen Anteil des Raums füllen die Kugeln in einer dichtesten Packung?', zh: '在最密堆积中，球占据了多少空间？', en: 'What share of the space do the spheres fill in a close packing?' },
          options: [{ de: 'etwa 52 %', zh: '约 52%', en: 'about 52 %' }, { de: 'etwa 74 %', zh: '约 74%', en: 'about 74 %' }, { de: '100 %', zh: '100%', en: '100 %' }],
          answer: 1,
          explain: { de: 'Zwischen Kugeln bleiben immer Lücken; dichtestens 74 % lassen sich füllen.', zh: '球与球之间总会留下空隙；最多只能填满 74%。', en: 'Gaps always remain between spheres; at most 74 % can be filled.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'stack', mat: 'metal', volt: false, shifted: false, order: 'fcc', layers: 4, nb: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[metallbindung]]: positive Atomrümpfe in einem [[elektronengas]]; die Anziehung wirkt in alle Richtungen gleich.</li><li>Frei bewegliche Elektronen → elektrische Leitfähigkeit, Wärmeleitung, Glanz. Ungerichtete Bindung → Verformbarkeit.</li><li>Die Atomrümpfe bilden oft dichteste Kugelpackungen: hexagonal (A B A B …) oder kubisch (A B C A B C …), jeweils mit [[koordinationszahl]] 12 und 74 % Raumerfüllung.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[metallbindung]]：带正电的原子实处在[[elektronengas]]中；吸引力在各个方向上都相同。</li><li>可以自由移动的电子 → 导电性、导热性、金属光泽。没有方向性的键 → 延展性。</li><li>原子实常常形成最密堆积：六方（A B A B …）或立方（A B C A B C …），[[koordinationszahl]]都是 12，空间利用率都是 74%。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[metallbindung]]: positive atomic cores in an [[elektronengas]]; the attraction acts equally in all directions.</li><li>Freely moving electrons → electrical conductivity, heat conduction, shine. Non-directional bond → deformability.</li><li>The cores often form close packings: hexagonal (A B A B …) or cubic (A B C A B C …), both with [[koordinationszahl]] 12 and 74 % space filling.</li></ul>'
      }
    }
  ]
});
