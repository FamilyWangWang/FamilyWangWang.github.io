/* C-D01 · Chiralität / 手性 / Chirality */
Lab.lesson({
  id: 'C-D01',
  requires: [{ src: 'sims/chiral3d.js', module: true }],
  sim: () => Sims.chiral3d({ mol: 'bcf' }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'bcf', turn: 0, tilt: 0, overlay: false, hide: true, reset: true, locked: ['mol', 'turn', 'tilt', 'overlay'] },
      text: {
        de: 'Halte deine linke Hand vor einen Spiegel: Das Spiegelbild sieht aus wie deine rechte Hand. Trotzdem kannst du die beiden Hände nicht so übereinanderlegen, dass sie genau zusammenpassen – ein linker Handschuh passt nicht auf die rechte Hand.\n\nBei Molekülen gibt es das auch. Links siehst du Bromchlorfluormethan CHBrClF, rechts hinter dem Spiegel sein Spiegelbild.',
        zh: '把左手放在镜子前：镜子里的像看起来就像你的右手。可是你无法把两只手叠放得完全吻合——左手的手套戴不到右手上。\n\n分子也有这种情况。左边是溴氯氟甲烷 CHBrClF，镜子右边是它的镜像。',
        en: 'Hold your left hand in front of a mirror: the mirror image looks like your right hand. Yet you cannot lay the two hands on top of each other so that they match exactly – a left glove does not fit the right hand.\n\nMolecules can do this too. On the left you see bromochlorofluoromethane CHBrClF, on the right, behind the mirror, its mirror image.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'bcf', turn: 0, tilt: 0, overlay: false, hide: true, locked: ['mol', 'turn', 'tilt', 'overlay'] },
      text: {
        de: 'Kann man das Spiegelbild so drehen, dass es genau auf das Original passt – ohne Bindungen zu lösen?',
        zh: '能否把镜像转一转，使它与原分子完全重合——而不断开任何化学键？',
        en: 'Can the mirror image be turned so that it fits exactly onto the original – without breaking any bonds?'
      },
      options: [
        { de: 'Ja, mit der richtigen Drehung passt es.', zh: '能，只要转对角度就能重合。', en: 'Yes, with the right rotation it fits.' },
        { de: 'Nein, keine Drehung bringt die beiden zur Deckung.', zh: '不能，无论怎样旋转都不能使两者重合。', en: 'No, no rotation makes the two coincide.' },
        { de: 'Ja, aber nur durch eine Drehung um genau 90°.', zh: '能，但只能旋转恰好 90°。', en: 'Yes, but only by turning through exactly 90°.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mol: 'bcf', turn: 0, tilt: 0, overlay: true, hide: false, reset: true, locked: ['mol'] },
      text: {
        de: 'Das Spiegelbild liegt jetzt über dem Original. Drehe und kippe es und versuche, alle Atome zur Deckung zu bringen. Probiere mindestens sechs verschiedene Stellungen aus.',
        zh: '镜像现在叠放在原分子上。旋转、翻转它，试着让所有原子都重合。至少试六种不同的位置。',
        en: 'The mirror image now lies over the original. Turn and tilt it and try to make all the atoms coincide. Try at least six different positions.'
      },
      goal: s => s.seen.filter(x => x.startsWith('try:bcf:')).length >= 6,
      done: {
        de: 'Es klappt nie: Liegen zwei Atome aufeinander, sind zwei andere vertauscht. CHBrClF und sein Spiegelbild sind verschiedene Moleküle. Solche Moleküle heißen [[chiral]] (griech. cheir = Hand), die beiden Formen [[enantiomer]]e.',
        zh: '怎么也不行：两个原子重合时，另外两个原子总是互换了位置。CHBrClF 和它的镜像是两种不同的分子。这样的分子叫作[[chiral]]分子（希腊语 cheir = 手），两种形式互为[[enantiomer]]。',
        en: 'It never works: when two atoms coincide, two others are swapped. CHBrClF and its mirror image are different molecules. Such molecules are called [[chiral]] (Greek cheir = hand), the two forms are [[enantiomer]]s.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'bcf', turn: 0, tilt: 0, overlay: false, hide: false, locked: ['mol', 'turn', 'tilt', 'overlay'] },
      text: {
        de: 'Der Grund ist das zentrale C-Atom: Es trägt **vier verschiedene** Substituenten (Br, Cl, F, H). Ein solches C-Atom heißt [[stereozentrum]] (asymmetrisches C-Atom); man markiert es oft mit einem Sternchen C*.\n\nEnantiomere haben dieselbe Siedetemperatur, dieselbe Dichte, dieselbe Löslichkeit. Sie unterscheiden sich nur dann, wenn sie auf etwas treffen, das selbst chiral ist – zum Beispiel auf polarisiertes Licht oder auf die Eiweiße in unserem Körper.',
        zh: '原因在于中间的 C 原子：它连着**四个各不相同**的取代基（Br、Cl、F、H）。这样的 C 原子叫作[[stereozentrum]]（不对称碳原子），常用星号标记为 C*。\n\n对映异构体的沸点、密度、溶解度都相同。只有当它们遇到本身也具有手性的东西时才表现出差别——例如偏振光，或者我们体内的蛋白质。',
        en: 'The reason is the central C atom: it carries **four different** substituents (Br, Cl, F, H). Such a C atom is called a [[stereozentrum]] (asymmetric C atom); it is often marked with an asterisk, C*.\n\nEnantiomers have the same boiling point, the same density, the same solubility. They differ only when they meet something that is itself chiral – polarised light, for example, or the proteins in our body.'
      }
    },
    {
      type: 'task',
      sim: { mol: 'ch2', turn: 0, tilt: 0, overlay: true, hide: false, locked: ['mol'] },
      text: {
        de: 'Jetzt ist ein F-Atom durch ein zweites H-Atom ersetzt: CH₂BrCl. Finde eine Drehung, bei der das Spiegelbild genau auf dem Original liegt.',
        zh: '现在把 F 原子换成了第二个 H 原子：CH₂BrCl。找出一个旋转角度，使镜像与原分子完全重合。',
        en: 'Now the F atom has been replaced by a second H atom: CH₂BrCl. Find a rotation that makes the mirror image lie exactly on the original.'
      },
      goal: s => s.mol === 'ch2' && s.overlay && s.match,
      done: {
        de: 'Nach einer Drehung um 120° passt alles. CH₂BrCl hat zwei gleiche Substituenten; das Molekül besitzt selbst eine Spiegelebene (durch C, Br und Cl). Es ist **nicht** chiral – Original und Spiegelbild sind dasselbe Molekül.',
        zh: '旋转 120° 后完全重合。CH₂BrCl 有两个相同的取代基；分子自身有一个对称面（通过 C、Br 和 Cl）。它**不是**手性分子——原分子和镜像是同一种分子。',
        en: 'After turning through 120° everything fits. CH₂BrCl has two identical substituents; the molecule itself has a mirror plane (through C, Br and Cl). It is **not** chiral – original and mirror image are the same molecule.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'milch', turn: 0, tilt: 0, overlay: false, locked: ['mol'] },
      text: {
        de: 'Ein wichtiges Beispiel ist die Milchsäure CH₃–CH(OH)–COOH. Ihr mittleres C-Atom trägt H, OH, CH₃ und COOH – ein Stereozentrum.\n\nZum Zeichnen verwendet man die **Fischer-Projektion**: Die Kette steht senkrecht (COOH oben), die senkrechten Bindungen zeigen nach hinten, die waagerechten nach vorn. Steht die OH-Gruppe links, ist es die **L-Milchsäure** – sie entsteht in deinen Muskeln. Ihr Spiegelbild, die **D-Milchsäure**, bilden manche Bakterien. In Klammern steht die Bezeichnung nach den CIP-Regeln: (S) bzw. (R).',
        zh: '一个重要的例子是乳酸 CH₃–CH(OH)–COOH。它中间的 C 原子连着 H、OH、CH₃ 和 COOH——这是一个手性中心。\n\n画图时常用**费歇尔投影式**：碳链竖直放置（COOH 在上），竖直的键指向纸后，水平的键指向纸前。OH 基团在左边的是 **L-乳酸**——它在你的肌肉中生成。它的镜像 **D-乳酸**由某些细菌产生。括号中是按 CIP 规则的命名：(S) 或 (R)。',
        en: 'An important example is lactic acid CH₃–CH(OH)–COOH. Its middle C atom carries H, OH, CH₃ and COOH – a stereocentre.\n\nTo draw it you use the **Fischer projection**: the chain stands vertically (COOH at the top), the vertical bonds point backwards, the horizontal ones forwards. If the OH group is on the left, it is **L-lactic acid** – it forms in your muscles. Its mirror image, **D-lactic acid**, is made by some bacteria. In brackets is the name by the CIP rules: (S) or (R).'
      }
    },
    {
      type: 'task',
      sim: { mol: 'milch', turn: 0, tilt: 0, overlay: false, reset: true, locked: ['mol'] },
      text: {
        de: 'Lege auch bei der Milchsäure das Spiegelbild über das Original und probiere vier Stellungen aus.',
        zh: '对乳酸也把镜像叠放到原分子上，试四种位置。',
        en: 'For lactic acid too, lay the mirror image over the original and try four positions.'
      },
      goal: s => s.seen.filter(x => x.startsWith('try:milch:')).length >= 4,
      done: {
        de: 'Auch hier passt nichts: L- und D-Milchsäure sind Enantiomere. Sie drehen die Schwingungsebene von polarisiertem Licht um gleich große Winkel, aber in entgegengesetzte Richtungen – man nennt das [[optische_aktivitaet]]. Ein 1 : 1-Gemisch beider (ein Racemat) dreht gar nicht.',
        zh: '这里也无法重合：L-乳酸和 D-乳酸互为对映异构体。它们使偏振光的振动面旋转的角度相同，但方向相反——这叫作[[optische_aktivitaet]]。两者 1 : 1 的混合物（外消旋体）完全不旋光。',
        en: 'Nothing fits here either: L- and D-lactic acid are enantiomers. They turn the plane of polarised light by equal angles, but in opposite directions – this is called [[optische_aktivitaet]]. A 1 : 1 mixture of both (a racemate) does not turn it at all.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches dieser Moleküle ist chiral?', zh: '下列哪种分子是手性分子？', en: 'Which of these molecules is chiral?' },
          options: [{ de: 'Propan-2-ol CH₃–CH(OH)–CH₃', zh: '2-丙醇 CH₃–CH(OH)–CH₃', en: 'propan-2-ol CH₃–CH(OH)–CH₃' }, { de: 'Butan-2-ol CH₃–CH(OH)–CH₂–CH₃', zh: '2-丁醇 CH₃–CH(OH)–CH₂–CH₃', en: 'butan-2-ol CH₃–CH(OH)–CH₂–CH₃' }, { de: 'Dichlormethan CH₂Cl₂', zh: '二氯甲烷 CH₂Cl₂', en: 'dichloromethane CH₂Cl₂' }],
          answer: 1,
          explain: { de: 'Im Butan-2-ol trägt C2 vier verschiedene Substituenten: H, OH, CH₃ und C₂H₅. Im Propan-2-ol sind zwei davon gleich (zweimal CH₃), im CH₂Cl₂ sogar zwei Paare.', zh: '2-丁醇中 C2 连着四个不同的取代基：H、OH、CH₃ 和 C₂H₅。2-丙醇中有两个相同（两个 CH₃），CH₂Cl₂ 中甚至有两对相同。', en: 'In butan-2-ol C2 carries four different substituents: H, OH, CH₃ and C₂H₅. In propan-2-ol two of them are the same (CH₃ twice), in CH₂Cl₂ even two pairs.' }
        },
        {
          q: { de: 'Worin unterscheiden sich zwei Enantiomere?', zh: '两种对映异构体有什么不同？', en: 'How do two enantiomers differ?' },
          options: [{ de: 'in der Siedetemperatur', zh: '沸点不同', en: 'in boiling point' }, { de: 'in der Richtung, in der sie polarisiertes Licht drehen', zh: '使偏振光旋转的方向不同', en: 'in the direction in which they turn polarised light' }, { de: 'in der Summenformel', zh: '分子式不同', en: 'in the molecular formula' }],
          answer: 1,
          explain: { de: 'Enantiomere haben dieselbe Formel und dieselben physikalischen Eigenschaften – außer gegenüber chiralen Partnern wie polarisiertem Licht: Sie drehen es gleich weit in entgegengesetzte Richtungen.', zh: '对映异构体的分子式和物理性质都相同——只在面对手性的“伙伴”（如偏振光）时才不同：它们使偏振光旋转的角度相同、方向相反。', en: 'Enantiomers have the same formula and the same physical properties – except towards chiral partners like polarised light: they turn it by the same amount in opposite directions.' }
        },
        {
          q: { de: 'In der Fischer-Projektion der L-Milchsäure steht die OH-Gruppe …', zh: '在 L-乳酸的费歇尔投影式中，OH 基团位于……', en: 'In the Fischer projection of L-lactic acid the OH group is …' },
          options: [{ de: 'links', zh: '左边', en: 'on the left' }, { de: 'rechts', zh: '右边', en: 'on the right' }, { de: 'oben', zh: '上边', en: 'at the top' }],
          answer: 0,
          explain: { de: 'L steht für lateinisch laevus = links: Bei COOH oben steht die OH-Gruppe links.', zh: 'L 来自拉丁语 laevus（左）：COOH 在上时，OH 基团在左边。', en: 'L stands for Latin laevus = left: with COOH at the top, the OH group is on the left.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mol: 'bcf', turn: 0, tilt: 0, overlay: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein Molekül ist [[chiral]], wenn es mit seinem Spiegelbild durch keine Drehung zur Deckung zu bringen ist.</li><li>Häufigster Grund: ein [[stereozentrum]] – ein C-Atom mit vier verschiedenen Substituenten.</li><li>Die beiden Spiegelbildformen heißen [[enantiomer]]e; sie unterscheiden sich nur gegenüber chiralen Partnern, z. B. in der Drehrichtung von polarisiertem Licht ([[optische_aktivitaet]]).</li><li>Fischer-Projektion: Kette senkrecht, waagerechte Bindungen nach vorn; L = OH links, D = OH rechts.</li></ul>',
        zh: '**小结**\n\n<ul><li>如果一个分子无论怎样旋转都不能与它的镜像重合，它就是[[chiral]]分子。</li><li>最常见的原因：存在[[stereozentrum]]——连有四个不同取代基的 C 原子。</li><li>两种互为镜像的形式叫作[[enantiomer]]；它们只在面对手性“伙伴”时才有区别，例如使偏振光旋转的方向（[[optische_aktivitaet]]）。</li><li>费歇尔投影式：碳链竖直，水平的键指向纸前；L = OH 在左，D = OH 在右。</li></ul>',
        en: '**Summary**\n\n<ul><li>A molecule is [[chiral]] if no rotation brings it into coincidence with its mirror image.</li><li>Most common reason: a [[stereozentrum]] – a C atom with four different substituents.</li><li>The two mirror-image forms are called [[enantiomer]]s; they differ only towards chiral partners, e.g. in the direction they turn polarised light ([[optische_aktivitaet]]).</li><li>Fischer projection: chain vertical, horizontal bonds pointing forwards; L = OH on the left, D = OH on the right.</li></ul>'
      }
    }
  ]
});
