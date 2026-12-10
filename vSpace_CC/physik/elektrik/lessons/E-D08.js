/* E-D08 · Halbleiter und Diode / 半导体与二极管 / Semiconductors and the diode */
Lab.lesson({
  id: 'E-D08',
  requires: [{ src: 'sims/semi3d.js', module: true }],
  sim: () => Sims.semi3d({ mode: 'lattice', dope: 'i', temp: 'cold' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'lattice', dope: 'i', temp: 'cold', field: false, locked: ['dope', 'temp', 'field'] },
      text: {
        de: 'Silicium ist ein [[halbleiter]]. Jedes Si-Atom hat 4 [[valenzelektron]]en. Im Kristall teilt es sie mit seinen 4 Nachbarn: Zwischen zwei Atomen sitzt jeweils ein Elektronenpaar (blau), eine Bindung.\n\nBei sehr tiefer Temperatur sind **alle** Elektronen in Bindungen festgehalten. Es gibt keine freien Ladungsträger, und reines Silicium leitet dann so schlecht wie ein Isolator.\n\nDas Bild zeigt eine Schicht des Kristalls. In Wirklichkeit ist jedes Atom räumlich von 4 Nachbarn umgeben.',
        zh: '硅是一种[[halbleiter]]。每个硅原子有 4 个[[valenzelektron]]。在晶体中，它与 4 个相邻原子共用这些电子：每两个原子之间有一对电子（蓝色），形成一个共价键。\n\n在很低的温度下，**所有**电子都被束缚在键中。没有自由的载流子，纯硅的导电性就和绝缘体一样差。\n\n图中画的是晶体的一层。实际上每个原子在空间中被 4 个相邻原子包围。',
        en: 'Silicon is a [[halbleiter]]. Each Si atom has 4 [[valenzelektron]]s. In the crystal it shares them with its 4 neighbours: between two atoms there is an electron pair (blue), a bond.\n\nAt very low temperature **all** electrons are held in bonds. There are no free charge carriers, and pure silicon then conducts as badly as an insulator.\n\nThe picture shows one layer of the crystal. In reality each atom is surrounded by 4 neighbours in space.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'lattice', dope: 'i', temp: 'cold', field: false, reset: true, locked: ['dope', 'field'] },
      text: {
        de: 'Erwärme den Kristall schrittweise bis auf 150 °C. Was passiert mit den Bindungen?',
        zh: '把晶体逐步加热到 150 °C。共价键会发生什么？',
        en: 'Heat the crystal step by step up to 150 °C. What happens to the bonds?'
      },
      goal: s => s.seen.includes('L:i:hot'),
      done: {
        de: 'Durch die Wärmebewegung brechen einzelne Bindungen auf. Dabei entstehen immer **paarweise** ein freies Elektron und eine Lücke in der Bindung, ein [[loch]]. Je heißer, desto mehr Paare und desto besser leitet der Halbleiter. Bei Metallen ist es umgekehrt: Ihr Widerstand steigt mit der Temperatur.\n\nDas Bild übertreibt stark: Bei 20 °C ist in Silicium nur etwa jede 10¹²-te Bindung aufgebrochen.',
        zh: '由于热运动，个别共价键断开了。每断开一个键，就**成对**地产生一个自由电子和键中的一个空位，即[[loch]]。温度越高，电子–空穴对越多，半导体导电越好。金属正好相反：它的电阻随温度升高而增大。\n\n图中画得非常夸张：20 °C 时硅中大约只有 10¹² 个键中的 1 个是断开的。',
        en: 'Thermal motion breaks individual bonds. Each time, a free electron and a gap in the bond, a [[loch]], are created **as a pair**. The hotter, the more pairs and the better the semiconductor conducts. Metals are the other way round: their resistance increases with temperature.\n\nThe picture exaggerates strongly: at 20 °C only about one bond in 10¹² is broken in silicon.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'lattice', dope: 'i', temp: 'room', field: false, locked: ['dope', 'temp', 'field'] },
      text: {
        de: 'Man baut einzelne Phosphor-Atome in den Kristall ein. Phosphor hat **5** Valenzelektronen, für die 4 Bindungen zu den Nachbarn werden nur 4 gebraucht. Was geschieht mit dem fünften Elektron (bei 20 °C)?',
        zh: '在晶体中掺入个别磷原子。磷有 **5** 个价电子，而与 4 个相邻原子成键只需要 4 个。第五个电子（在 20 °C 时）会怎样？',
        en: 'Single phosphorus atoms are built into the crystal. Phosphorus has **5** valence electrons, but only 4 are needed for the 4 bonds to the neighbours. What happens to the fifth electron (at 20 °C)?'
      },
      options: [
        { de: 'Es löst sich und ist frei beweglich.', zh: '它脱离出来，可以自由移动。', en: 'It comes loose and can move freely.' },
        { de: 'Es fehlt in einer Bindung, es entsteht ein Loch.', zh: '某个键中缺少一个电子，产生一个空穴。', en: 'It is missing from a bond, a hole is created.' },
        { de: 'Es bleibt fest am Phosphor-Atom gebunden.', zh: '它牢牢地束缚在磷原子上。', en: 'It stays firmly bound to the phosphorus atom.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'lattice', dope: 'i', temp: 'room', field: false, reset: true, locked: ['temp', 'field'] },
      text: {
        de: 'Wähle n-dotiertes Silicium und vergleiche die Zahl der freien Elektronen mit reinem Silicium.',
        zh: '选择 n 型掺杂的硅，把自由电子的数目与纯硅比较。',
        en: 'Choose n-doped silicon and compare the number of free electrons with pure silicon.'
      },
      goal: s => s.seen.includes('L:n:room'),
      done: {
        de: 'Jedes Phosphor-Atom liefert ein freies Elektron. Schon sehr wenig Phosphor (etwa 1 Atom auf 10⁷ Si-Atome) erhöht die Leitfähigkeit enorm. Das gezielte Einbauen fremder Atome heißt [[dotierung]]. Weil hier vor allem **negative** Ladungsträger beweglich sind, heißt der Kristall **n-dotiert**. Er bleibt insgesamt elektrisch neutral: Das Phosphor-Atom hat eine positive Ladung mehr im Kern.',
        zh: '每个磷原子提供一个自由电子。哪怕只掺入极少量的磷（大约每 10⁷ 个硅原子 1 个），导电性也会大大提高。有目的地掺入其他原子叫做[[dotierung]]。因为这里主要是**负**载流子在移动，所以这种晶体叫 **n 型**。晶体整体仍是电中性的：磷原子核多带一个正电荷。',
        en: 'Each phosphorus atom supplies one free electron. Even very little phosphorus (about 1 atom per 10⁷ Si atoms) raises the conductivity enormously. Building in foreign atoms on purpose is called [[dotierung]]. Because mainly **negative** charge carriers can move here, the crystal is called **n-doped**. It stays electrically neutral overall: the phosphorus nucleus has one more positive charge.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'lattice', dope: 'i', temp: 'room', field: false, reset: true, locked: ['temp'] },
      text: {
        de: 'Bor hat nur **3** Valenzelektronen. Wähle p-dotiertes Silicium und lege eine Spannung an (+ rechts). In welche Richtung wandern die Löcher (rote Ringe)?',
        zh: '硼只有 **3** 个价电子。选择 p 型掺杂的硅，并加上电压（右边为 +）。空穴（红色圆环）向哪个方向移动？',
        en: 'Boron has only **3** valence electrons. Choose p-doped silicon and apply a voltage (+ on the right). Which way do the holes (red rings) move?'
      },
      goal: s => s.seen.includes('F:p'),
      done: {
        de: 'Am Bor-Atom fehlt in einer Bindung ein Elektron: ein Loch. Ein Elektron aus einer Nachbarbindung kann hineinspringen, dann sitzt das Loch dort, wo das Elektron herkam. So springen die Elektronen nach rechts (zum Pluspol) und das Loch wandert nach links (zum Minuspol), wie eine **positive** Ladung. Deshalb heißt der Kristall **p-dotiert**.',
        zh: '在硼原子处，有一个键缺少一个电子：这就是一个空穴。相邻键中的电子可以跳进去，于是空穴就出现在那个电子原来的位置。这样电子向右（向正极）跳，空穴则向左（向负极）移动，就像一个**正**电荷。所以这种晶体叫 **p 型**。',
        en: 'At the boron atom one bond lacks an electron: a hole. An electron from a neighbouring bond can jump in, and then the hole sits where that electron came from. So the electrons jump to the right (to the plus pole) and the hole moves to the left (to the minus pole), like a **positive** charge. That is why the crystal is called **p-doped**.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'diode', U: 0, locked: ['U'] },
      text: {
        de: 'Eine [[diode]] besteht aus einem p-Gebiet und einem n-Gebiet, die direkt aneinandergrenzen (pn-Übergang).\n\nAn der Grenze wandern freie Elektronen aus dem n-Gebiet ins p-Gebiet und füllen dort Löcher. Dadurch entsteht in der Mitte eine Zone **ohne freie Ladungsträger**: die [[sperrschicht]] (gelb). Zurück bleiben die festen Atomrümpfe: negativ geladene Bor-Ionen auf der p-Seite (−) und positiv geladene Phosphor-Ionen auf der n-Seite (+). Ihr elektrisches Feld stoppt die weitere Wanderung.',
        zh: '[[diode]]由紧挨在一起的 p 区和 n 区组成（pn 结）。\n\n在交界处，n 区的自由电子扩散到 p 区，并在那里填满空穴。于是中间形成一个**没有自由载流子**的区域：[[sperrschicht]]（黄色）。留下的是固定的原子实：p 侧带负电的硼离子（−）和 n 侧带正电的磷离子（+）。它们的电场阻止了进一步的扩散。',
        en: 'A [[diode]] consists of a p region and an n region directly touching each other (pn junction).\n\nAt the boundary, free electrons move from the n region into the p region and fill holes there. This creates a zone in the middle **without free charge carriers**: the [[sperrschicht]] (yellow). What remains are the fixed atomic cores: negatively charged boron ions on the p side (−) and positively charged phosphorus ions on the n side (+). Their electric field stops further movement.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'diode', U: 0, hide: true, locked: ['U'] },
      text: {
        de: 'Jetzt wird der **Pluspol** der Batterie an das **n-Gebiet** und der Minuspol an das p-Gebiet gelegt. Was passiert?',
        zh: '现在把电池的**正极**接到 **n 区**，负极接到 p 区。会发生什么？',
        en: 'Now the **plus pole** of the battery is connected to the **n region** and the minus pole to the p region. What happens?'
      },
      options: [
        { de: 'Die Sperrschicht wird breiter, es fließt praktisch kein Strom.', zh: '耗尽层变宽，几乎没有电流。', en: 'The depletion zone gets wider, practically no current flows.' },
        { de: 'Die Sperrschicht wird schmaler, es fließt ein großer Strom.', zh: '耗尽层变窄，有很大的电流。', en: 'The depletion zone gets narrower, a large current flows.' },
        { de: 'Nichts ändert sich.', zh: '什么都不变。', en: 'Nothing changes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'diode', U: 0, reset: true },
      text: {
        de: 'Überprüfe: Stelle U = −2 V ein (Pluspol am n-Gebiet).',
        zh: '检验一下：调到 U = −2 V（正极接 n 区）。',
        en: 'Check: set U = −2 V (plus pole at the n region).'
      },
      goal: s => s.seen.includes('U:-200'),
      done: {
        de: 'Der Pluspol zieht die freien Elektronen aus dem n-Gebiet weg, der Minuspol die Löcher aus dem p-Gebiet. Die Sperrschicht wird breiter, und der Strom ist winzig (etwa 2,5 nA). Die Diode ist in **Sperrrichtung** geschaltet.',
        zh: '正极把自由电子从 n 区拉走，负极把空穴从 p 区拉走。耗尽层变宽，电流极小（约 2.5 nA）。二极管处于**反向**（截止）状态。',
        en: 'The plus pole pulls the free electrons away from the n region, the minus pole pulls the holes out of the p region. The depletion zone gets wider and the current is tiny (about 2.5 nA). The diode is connected in the **reverse direction**.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'diode', U: 0, reset: true },
      text: {
        de: 'Jetzt in **Durchlassrichtung** (Pluspol am p-Gebiet): Erhöhe U schrittweise bis 0,7 V. Beobachte Sperrschicht, Strom und Lampe. Ab welcher Spannung fließt ein merklicher Strom?',
        zh: '现在改为**正向**（正极接 p 区）：把 U 逐步增大到 0.7 V。观察耗尽层、电流和灯泡。从多大的电压开始有明显的电流？',
        en: 'Now in the **forward direction** (plus pole at the p region): raise U step by step up to 0.7 V. Watch the depletion zone, the current and the lamp. From which voltage on does a noticeable current flow?'
      },
      goal: s => s.seen.includes('U:70'),
      done: {
        de: 'Die äußere Spannung drückt Elektronen und Löcher in die Sperrschicht, sie wird schmaler. Bis etwa 0,5 V fließt kaum Strom (0,07 mA), bei 0,6 V sind es 0,5 mA, bei 0,7 V schon 3,9 mA. Der Strom steigt exponentiell an. Diese **Schwellenspannung** liegt bei Silicium bei etwa 0,6 bis 0,7 V. Die Diode lässt den Strom also nur in einer Richtung durch: ein elektrisches **Ventil**.',
        zh: '外加电压把电子和空穴推进耗尽层，耗尽层变窄。到约 0.5 V 时几乎没有电流（0.07 mA），0.6 V 时为 0.5 mA，0.7 V 时已达 3.9 mA。电流按指数规律增大。硅的这个**阈值电压**约为 0.6 到 0.7 V。所以二极管只允许电流沿一个方向通过：它是电路中的**单向阀**。',
        en: 'The external voltage pushes electrons and holes into the depletion zone, which gets narrower. Up to about 0.5 V hardly any current flows (0.07 mA), at 0.6 V it is 0.5 mA, at 0.7 V already 3.9 mA. The current rises exponentially. This **threshold voltage** is about 0.6 to 0.7 V for silicon. So the diode lets current through in one direction only: an electrical **valve**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum leitet reines Silicium bei höherer Temperatur besser?', zh: '为什么纯硅在温度较高时导电更好？', en: 'Why does pure silicon conduct better at higher temperature?' },
          options: [{ de: 'Mehr Bindungen brechen auf, es entstehen mehr freie Elektronen und Löcher.', zh: '更多的键断开，产生更多的自由电子和空穴。', en: 'More bonds break, creating more free electrons and holes.' }, { de: 'Die Atome schwingen weniger.', zh: '原子振动减弱。', en: 'The atoms vibrate less.' }, { de: 'Die Elektronen werden schwerer.', zh: '电子变重了。', en: 'The electrons get heavier.' }],
          answer: 0,
          explain: { de: 'Die Wärmeenergie reicht dann öfter aus, um ein Elektron aus seiner Bindung zu lösen. Bei Metallen ist die Zahl freier Elektronen dagegen fest.', zh: '这时热能更经常足以把电子从键中释放出来。而金属中自由电子的数目是固定的。', en: 'The thermal energy is then more often enough to free an electron from its bond. In metals, by contrast, the number of free electrons is fixed.' }
        },
        {
          q: { de: 'Arsen hat 5 Valenzelektronen. Welche Dotierung entsteht, wenn man Arsen in Silicium einbaut?', zh: '砷有 5 个价电子。把砷掺入硅中会得到哪种掺杂？', en: 'Arsenic has 5 valence electrons. What kind of doping results when arsenic is built into silicon?' },
          options: [{ de: 'n-Dotierung', zh: 'n 型', en: 'n-doping' }, { de: 'p-Dotierung', zh: 'p 型', en: 'p-doping' }, { de: 'Keine, der Kristall bleibt rein.', zh: '都不是，晶体仍是纯的。', en: 'None, the crystal stays pure.' }],
          answer: 0,
          explain: { de: 'Wie Phosphor liefert jedes Arsen-Atom ein überzähliges, frei bewegliches Elektron.', zh: '和磷一样，每个砷原子提供一个多余的、可以自由移动的电子。', en: 'Like phosphorus, each arsenic atom supplies a surplus, freely moving electron.' }
        },
        {
          q: { de: 'Eine Silicium-Diode liegt mit dem p-Gebiet am Minuspol einer 4,5-V-Batterie, dazu ist ein Lämpchen in Reihe geschaltet. Was passiert?', zh: '一个硅二极管的 p 区接在 4.5 V 电池的负极，电路中还串联了一个小灯泡。会怎样？', en: 'A silicon diode has its p region connected to the minus pole of a 4.5 V battery, with a small lamp in series. What happens?' },
          options: [{ de: 'Das Lämpchen bleibt dunkel.', zh: '小灯泡不亮。', en: 'The lamp stays dark.' }, { de: 'Das Lämpchen leuchtet.', zh: '小灯泡亮。', en: 'The lamp lights up.' }, { de: 'Das Lämpchen leuchtet nur halb so hell.', zh: '小灯泡只有一半亮。', en: 'The lamp lights at half brightness.' }],
          answer: 0,
          explain: { de: 'Minuspol am p-Gebiet bedeutet Sperrrichtung: Die Sperrschicht wird breiter, es fließt praktisch kein Strom.', zh: 'p 区接负极就是反向：耗尽层变宽，几乎没有电流。', en: 'Minus pole at the p region means reverse direction: the depletion zone widens and practically no current flows.' }
        },
        {
          q: { de: 'Was befindet sich in der Sperrschicht einer Diode ohne äußere Spannung?', zh: '没有外加电压时，二极管的耗尽层里有什么？', en: 'What is in the depletion zone of a diode without an external voltage?' },
          options: [{ de: 'Ortsfeste Ionen, aber fast keine freien Ladungsträger', zh: '固定的离子，但几乎没有自由载流子', en: 'Fixed ions, but almost no free charge carriers' }, { de: 'Besonders viele freie Elektronen', zh: '特别多的自由电子', en: 'Especially many free electrons' }, { de: 'Besonders viele Löcher', zh: '特别多的空穴', en: 'Especially many holes' }],
          answer: 0,
          explain: { de: 'Elektronen und Löcher haben sich an der Grenze gegenseitig aufgefüllt. Übrig bleiben die geladenen Atomrümpfe der Dotieratome.', zh: '电子和空穴在交界处相互复合了。剩下的是掺杂原子带电的原子实。', en: 'Electrons and holes have filled each other at the boundary. What remains are the charged cores of the dopant atoms.' }
        }
      ]
    }
  ]
});
