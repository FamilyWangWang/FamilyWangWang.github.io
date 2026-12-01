/* B-C03 · Die räumliche Gestalt von Molekülen / 分子的空间构型 / The shape of molecules */
const LOCK_ALL = ['mol', 'lp', 'angle'];
Lab.lesson({
  id: 'B-C03',
  requires: ['sims/shape.js', { src: 'sims/shape3d.js', module: true }],
  sim: () => Sims.shape3d({ mol: 'CH4', mols: ['CH4'] }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'CH4', mols: ['CH4'], lp: false, angle: false, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Methan, CH₄, ist der Hauptbestandteil von Erdgas. Unten steht seine [[lewis_formel]]: Jeder Strich zwischen C und H ist ein [[bindendes_ep]].\n\nAuf dem Papier sieht das Molekül wie ein flaches Kreuz mit 90°-Winkeln aus. Elektronenpaare sind aber negativ geladen und stoßen sich ab – sie gehen so weit wie möglich auseinander, und zwar im Raum, nicht nur auf dem Papier. Das ist das [[epa_modell]].',
        zh: '甲烷 CH₄ 是天然气的主要成分。下面是它的[[lewis_formel]]：C 和 H 之间的每一条短线都是一对[[bindendes_ep]]。\n\n在纸上，这个分子看起来像一个平的十字，夹角都是 90°。但电子对带负电，彼此排斥——它们会尽可能地远离对方，而且是在空间里，而不只是在纸面上。这就是[[epa_modell]]。',
        en: 'Methane, CH₄, is the main part of natural gas. Below is its [[lewis_formel]]: each dash between C and H is a [[bindendes_ep]].\n\nOn paper the molecule looks like a flat cross with 90° angles. But electron pairs are negatively charged and repel each other – they get as far apart as possible, in space, not just on paper. That is the [[epa_modell]].'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Welcher [[bindungswinkel]] H–C–H stellt sich im echten Methanmolekül ein?',
        zh: '真实的甲烷分子中，H–C–H 的[[bindungswinkel]]是多少？',
        en: 'Which [[bindungswinkel]] H–C–H does the real methane molecule have?'
      },
      options: [
        { de: '90°, wie auf dem Papier', zh: '90°，和纸上一样', en: '90°, as on paper' },
        { de: 'etwa 109,5°', zh: '约 109.5°', en: 'about 109.5°' },
        { de: '120°', zh: '120°', en: '120°' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mol', 'lp'] },
      text: {
        de: 'Schalte **Bindungswinkel zeigen** ein und dreh das Molekül. Schau es auch einmal genau von oben an.',
        zh: '打开**显示键角**，转动分子。也试着正对着从上往下看。',
        en: 'Switch on **show bond angle** and turn the molecule. Also look at it straight from above.'
      },
      goal: s => s.seen.includes('angle|CH4'),
      done: {
        de: 'Die vier H-Atome sitzen an den Ecken eines [[tetraeder]]s, das C-Atom in der Mitte. Jeder Winkel H–C–H ist 109,5° – größer als 90°, weil die vier Paare im Raum mehr Platz haben als in einer Ebene.',
        zh: '四个 H 原子位于[[tetraeder]]的四个顶点，C 原子在中心。每个 H–C–H 角都是 109.5°——比 90° 大，因为四对电子在空间里比在平面上有更多的地方。',
        en: 'The four H atoms sit at the corners of a [[tetraeder]], the C atom in the middle. Every H–C–H angle is 109.5° – larger than 90°, because in space the four pairs have more room than in a plane.'
      }
    },
    {
      type: 'explain',
      sim: { mols: ['CH4', 'NH3', 'H2O'], mol: 'NH3', lp: false, angle: false, locked: LOCK_ALL },
      text: {
        de: 'Ammoniak NH₃ und Wasser H₂O haben ebenfalls **vier** Elektronenpaare um das [[zentralatom]] – aber nicht alle binden ein H-Atom. Ein [[freies_ep]] ist in der Valenzstrichformel ein Strich, an dem nichts hängt: einer beim N, zwei beim O.',
        zh: '氨 NH₃ 和水 H₂O 的[[zentralatom]]周围同样有**四**对电子——但并不是每一对都连着一个 H 原子。在路易斯结构式里，[[freies_ep]]是不连任何原子的短线：N 上有一对，O 上有两对。',
        en: 'Ammonia NH₃ and water H₂O also have **four** electron pairs around the [[zentralatom]] – but not all of them bind an H atom. In the Lewis structure the [[freies_ep]]s are dashes with nothing attached: one on N, two on O.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Auf dem Papier steht H–O–H in einer geraden Linie. Wie ist das Wassermolekül wirklich gebaut?',
        zh: '在纸上，H–O–H 画在一条直线上。水分子实际上是什么形状？',
        en: 'On paper H–O–H is drawn in a straight line. What is the water molecule really like?'
      },
      options: [
        { de: 'gestreckt, 180°', zh: '直线形，180°', en: 'straight, 180°' },
        { de: 'gewinkelt, etwa 105°', zh: 'V 形，约 105°', en: 'bent, about 105°' },
        { de: 'gewinkelt, genau 90°', zh: 'V 形，正好 90°', en: 'bent, exactly 90°' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mols: ['CH4', 'NH3', 'H2O'], locked: [] },
      text: {
        de: 'Schalte **freie Elektronenpaare zeigen** ein und sieh dir NH₃ und H₂O an – jeweils mit Winkel.',
        zh: '打开**显示孤电子对**，分别看看 NH₃ 和 H₂O——都把键角也打开。',
        en: 'Switch on **show lone pairs** and look at NH₃ and H₂O – each with its angle.'
      },
      goal: s => ['NH3', 'H2O'].every(m => s.seen.includes('lp|' + m) && s.seen.includes('angle|' + m)),
      done: {
        de: 'Die vier Paare zeigen immer ungefähr in Tetraederrichtungen. Sieht man nur die Atome, ist NH₃ eine **trigonale Pyramide** (107°) und H₂O **gewinkelt** (104,5°). Die freien Paare sind breiter als die bindenden und drücken die Bindungen etwas zusammen:\n\n<span class="formula">CH₄ 109,5° → NH₃ 107° → H₂O 104,5°</span>',
        zh: '四对电子总是大致指向正四面体的四个方向。只看原子的话，NH₃ 是**三角锥形**（107°），H₂O 是 **V 形**（104.5°）。孤电子对比成键电子对占的地方更大，会把键稍微往一起挤：\n\n<span class="formula">CH₄ 109.5° → NH₃ 107° → H₂O 104.5°</span>',
        en: 'The four pairs always point roughly in tetrahedral directions. Looking only at the atoms, NH₃ is a **trigonal pyramid** (107°) and H₂O is **bent** (104.5°). The lone pairs are wider than the bonding pairs and squeeze the bonds together a little:\n\n<span class="formula">CH₄ 109.5° → NH₃ 107° → H₂O 104.5°</span>'
      }
    },
    {
      type: 'task',
      sim: { mols: ['CH4', 'NH3', 'H2O', 'CO2'], locked: [] },
      text: {
        de: 'Zum Schluss Kohlenstoffdioxid, CO₂: O=C=O, zwei [[doppelbindung]]en und keine freien Paare am C. Im EPA-Modell zählt eine Doppelbindung wie **eine** Richtung. Wähle CO₂ und zeige den Winkel.',
        zh: '最后看二氧化碳 CO₂：O=C=O，两个[[doppelbindung]]，C 上没有孤电子对。在价层电子对互斥模型中，一个双键只算**一个**方向。选择 CO₂ 并显示键角。',
        en: 'Finally carbon dioxide, CO₂: O=C=O, two [[doppelbindung]]s and no lone pairs on C. In the electron-pair repulsion model a double bond counts as **one** direction. Choose CO₂ and show the angle.'
      },
      goal: s => s.seen.includes('angle|CO2'),
      done: {
        de: 'Zwei Richtungen gehen am weitesten auseinander, wenn sie genau entgegengesetzt sind: CO₂ ist **linear**, 180°.',
        zh: '两个方向要离得最远，就得正好相反：CO₂ 是**直线形**，180°。',
        en: 'Two directions are farthest apart when they point exactly opposite: CO₂ is **linear**, 180°.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Gestalt hat das Ammoniakmolekül NH₃ (nur die Atome betrachtet)?', zh: '只看原子的话，氨分子 NH₃ 是什么构型？', en: 'What shape does the ammonia molecule NH₃ have (looking only at the atoms)?' },
          options: [{ de: 'eben, wie ein Dreieck mit N in der Mitte', zh: '平面三角形，N 在中间', en: 'flat, like a triangle with N in the middle' }, { de: 'trigonale Pyramide', zh: '三角锥形', en: 'trigonal pyramid' }, { de: 'Tetraeder', zh: '正四面体形', en: 'tetrahedral' }],
          answer: 1,
          explain: { de: 'Die vier Elektronenpaare stehen tetraedrisch; eines ist frei. Die drei H-Atome und das N bilden eine Pyramide mit dem N an der Spitze.', zh: '四对电子呈四面体排布，其中一对是孤电子对。三个 H 原子和 N 组成一个三角锥，N 在顶端。', en: 'The four electron pairs are arranged tetrahedrally; one is a lone pair. The three H atoms and the N form a pyramid with N at the top.' }
        },
        {
          q: { de: 'Warum ist der Winkel H–O–H im Wasser kleiner als 109,5°?', zh: '为什么水分子中 H–O–H 的角小于 109.5°？', en: 'Why is the H–O–H angle in water smaller than 109.5°?' },
          options: [{ de: 'Die zwei freien Elektronenpaare brauchen mehr Platz und drücken die Bindungen zusammen.', zh: '两对孤电子对占的地方更大，把两个键挤到一起。', en: 'The two lone pairs need more room and squeeze the bonds together.' }, { de: 'Die beiden H-Atome ziehen sich gegenseitig an.', zh: '两个 H 原子互相吸引。', en: 'The two H atoms attract each other.' }, { de: 'Weil Sauerstoff nur zwei Elektronenpaare hat.', zh: '因为氧原子只有两对电子。', en: 'Because oxygen has only two electron pairs.' }],
          answer: 0,
          explain: { de: 'O hat vier Elektronenpaare, zwei davon frei. Freie Paare sitzen nur an einem Kern und breiten sich weiter aus; sie stoßen stärker ab als bindende Paare.', zh: 'O 周围有四对电子，其中两对是孤电子对。孤电子对只属于一个原子核，分布得更开；它们的排斥比成键电子对更强。', en: 'O has four electron pairs, two of them lone pairs. Lone pairs belong to only one nucleus and spread out more; they repel more strongly than bonding pairs.' }
        },
        {
          q: { de: 'Im EPA-Modell zählt eine Doppelbindung wie eine Richtung. Wie viele Richtungen hat das C-Atom im CO₂?', zh: '在价层电子对互斥模型中，一个双键只算一个方向。CO₂ 中的 C 原子有几个方向？', en: 'In the electron-pair repulsion model a double bond counts as one direction. How many directions does the C atom in CO₂ have?' },
          options: [{ de: '4', zh: '4 个', en: '4' }, { de: '3', zh: '3 个', en: '3' }, { de: '2', zh: '2 个', en: '2' }],
          answer: 2,
          explain: { de: 'Zwei Doppelbindungen, keine freien Paare: 2 Richtungen → linear, 180°.', zh: '两个双键，没有孤电子对：2 个方向 → 直线形，180°。', en: 'Two double bonds, no lone pairs: 2 directions → linear, 180°.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mols: ['CH4', 'NH3', 'H2O', 'CO2'], mol: 'H2O', lp: true, angle: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Elektronenpaare um ein [[zentralatom]] stoßen sich ab und gehen im Raum so weit wie möglich auseinander ([[epa_modell]]).</li><li>4 Paare → Tetraederrichtungen. Alle bindend: [[tetraeder]] (CH₄, 109,5°); eines frei: trigonale Pyramide (NH₃, 107°); zwei frei: gewinkelt (H₂O, 104,5°).</li><li>Ein [[freies_ep]] braucht mehr Platz als ein bindendes und verkleinert den Winkel.</li><li>Doppelbindungen zählen wie eine Richtung: CO₂ ist linear.</li><li>Die [[lewis_formel]] ist flach und zeigt die Winkel nicht.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[zentralatom]]周围的电子对互相排斥，在空间中尽可能远离（[[epa_modell]]）。</li><li>4 对 → 正四面体方向。全部成键：[[tetraeder]]（CH₄，109.5°）；一对孤电子对：三角锥形（NH₃，107°）；两对孤电子对：V 形（H₂O，104.5°）。</li><li>[[freies_ep]]占的地方更大，会使键角变小。</li><li>双键只算一个方向：CO₂ 是直线形。</li><li>[[lewis_formel]]是平面的，看不出键角。</li></ul>',
        en: '**Summary**\n\n<ul><li>Electron pairs around a [[zentralatom]] repel each other and get as far apart as possible in space ([[epa_modell]]).</li><li>4 pairs → tetrahedral directions. All bonding: [[tetraeder]] (CH₄, 109.5°); one lone pair: trigonal pyramid (NH₃, 107°); two lone pairs: bent (H₂O, 104.5°).</li><li>[[freies_ep]]s need more room and make the angle smaller.</li><li>Double bonds count as one direction: CO₂ is linear.</li><li>The [[lewis_formel]] is flat and does not show the angles.</li></ul>'
      }
    }
  ]
});
