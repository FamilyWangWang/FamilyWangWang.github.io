/* C-C02 · Alkene: die starre Doppelbindung / 烯烃：不能转动的双键 / Alkenes: the rigid double bond */
Lab.lesson({
  id: 'C-C02',
  requires: [{ src: 'sims/alkene3d.js', module: true }],
  sim: () => Sims.alkene3d({ iso: 'cis', twist: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { iso: 'cis', twist: 0, added: false, hide: false, reset: true, locked: ['iso', 'twist', 'add'] },
      text: {
        de: '[[alken]]e haben eine C=C-[[doppelbindung]]. Hier siehst du But-2-en, CH₃–CH=CH–CH₃. An den beiden C-Atomen der Doppelbindung liegen alle Nachbaratome in **einer Ebene**, im Winkel von 120°.\n\nDie Doppelbindung besteht aus zwei Teilen: einer Bindung genau zwischen den Kernen und einer zweiten, die sich darüber und darunter erstreckt (die π-Bindung, blau). Sie entsteht, weil sich zwei hantelförmige Elektronenwolken (p-Orbitale) seitlich überlappen.',
        zh: '[[alken]]含有一个 C=C [[doppelbindung]]。这里是 2-丁烯，CH₃–CH=CH–CH₃。双键两个碳原子上的所有相邻原子都在**同一个平面**内，彼此成 120°。\n\n双键由两部分组成：一个键正好位于两个原子核之间，另一个在上方和下方展开（π 键，蓝色）。π 键的形成，是因为两个哑铃形的电子云（p 轨道）从侧面相互重叠。',
        en: '[[alken]]s have a C=C [[doppelbindung]]. Here you see but-2-ene, CH₃–CH=CH–CH₃. At the two C atoms of the double bond all neighbouring atoms lie in **one plane**, at angles of 120°.\n\nThe double bond has two parts: one bond exactly between the nuclei and a second one that spreads above and below it (the π bond, blue). It forms because two dumbbell-shaped electron clouds (p orbitals) overlap side by side.'
      }
    },
    {
      type: 'predict',
      sim: { hide: true, locked: ['iso', 'twist', 'add'] },
      text: {
        de: 'Um die Einfachbindung im Ethan drehen sich die Hälften ständig – die Hürde ist nur 12 kJ/mol. Wie ist es bei der Doppelbindung?',
        zh: '乙烷中两半绕单键一直在转动——能垒只有 12 kJ/mol。双键的情况怎样？',
        en: 'About the single bond in ethane the halves turn all the time – the hurdle is only 12 kJ/mol. What about the double bond?'
      },
      options: [
        { de: 'Genauso leicht drehbar.', zh: '和单键一样容易转动。', en: 'It turns just as easily.' },
        { de: 'Viel schwerer: Beim Drehen würde die π-Bindung aufbrechen.', zh: '难得多：转动时 π 键会断开。', en: 'Much harder: turning would break the π bond.' },
        { de: 'Noch leichter, weil zwei Bindungen besser gleiten.', zh: '更容易，因为两个键更容易滑动。', en: 'Even more easily, because two bonds slide better.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { iso: 'cis', twist: 0, added: false, hide: false, locked: ['iso', 'add'] },
      text: {
        de: 'Verdrehe die hintere Hälfte mit Gewalt um 90°. Beobachte die p-Orbitale, die π-Bindung und die Energie.',
        zh: '用力把后面的一半扭转 90°。观察 p 轨道、π 键和能量。',
        en: 'Force the back half round by 90°. Watch the p orbitals, the π bond and the energy.'
      },
      goal: s => !s.added && s.twist === 90,
      done: {
        de: 'Bei 90° stehen die beiden p-Orbitale senkrecht zueinander: Sie überlappen gar nicht mehr, die π-Bindung ist **gebrochen**. Das kostet etwa **265 kJ/mol** – über zwanzigmal so viel wie die Drehhürde im Ethan. Bei Zimmertemperatur schafft das kein Molekül: Die Doppelbindung ist **starr**.',
        zh: '在 90° 时，两个 p 轨道互相垂直：它们完全不再重叠，π 键**断开**了。这需要大约 **265 kJ/mol**——是乙烷转动能垒的二十多倍。在室温下没有分子能做到：双键是**不能转动的**。',
        en: 'At 90° the two p orbitals are perpendicular: they no longer overlap at all, the π bond is **broken**. That costs about **265 kJ/mol** – more than twenty times the turning hurdle in ethane. At room temperature no molecule manages that: the double bond is **rigid**.'
      }
    },
    {
      type: 'task',
      sim: { twist: 0, locked: ['twist', 'add'] },
      text: {
        de: 'Weil die Doppelbindung starr ist, gibt es zwei verschiedene But-2-ene. Schalte zwischen **cis** und **trans** um und vergleiche Form und Siedetemperatur.',
        zh: '因为双键不能转动，所以有两种不同的 2-丁烯。在**顺式**和**反式**之间切换，比较它们的形状和沸点。',
        en: 'Because the double bond is rigid, there are two different but-2-enes. Switch between **cis** and **trans** and compare their shape and boiling point.'
      },
      goal: s => s.seen.includes('iso:trans'),
      done: {
        de: 'Bei **cis** liegen beide CH₃-Gruppen auf derselben Seite der Doppelbindung, bei **trans** auf entgegengesetzten Seiten. Es sind zwei verschiedene Stoffe mit verschiedenen Siedetemperaturen (3,7 °C und 0,9 °C). Diese Art von Isomerie heißt [[cis_trans]]. Ineinander umwandeln lassen sie sich nur, wenn man die π-Bindung kurz aufbricht – zum Beispiel mit Licht. Genau so funktioniert übrigens das Sehen: Ein Lichtteilchen dreht im Auge ein cis-Molekül in die trans-Form.',
        zh: '**顺式**中两个 CH₃ 位于双键的同一侧，**反式**中位于两侧。它们是两种不同的物质，沸点也不同（3.7 °C 和 0.9 °C）。这种异构叫作[[cis_trans]]。只有让 π 键短暂断开（例如用光照），它们才能相互转化。顺便说一句，我们的视觉正是这样工作的：一个光子在眼睛里把一个顺式分子转成了反式。',
        en: 'In **cis** both CH₃ groups lie on the same side of the double bond, in **trans** on opposite sides. They are two different substances with different boiling points (3.7 °C and 0.9 °C). This kind of isomerism is called [[cis_trans]]. They can only be turned into each other by briefly breaking the π bond – with light, for example. That is exactly how seeing works: a particle of light turns a cis molecule in the eye into the trans form.'
      }
    },
    {
      type: 'predict',
      sim: { iso: 'cis', twist: 0, added: false, locked: ['iso', 'twist', 'add'] },
      text: {
        de: 'Jetzt kommt ein Brommolekül Br₂ an die Doppelbindung. Was passiert?',
        zh: '现在一个溴分子 Br₂ 靠近双键。会发生什么？',
        en: 'Now a bromine molecule Br₂ comes to the double bond. What happens?'
      },
      options: [
        { de: 'Nichts – Alkene reagieren so wenig wie Alkane.', zh: '什么也不发生——烯烃和烷烃一样不活泼。', en: 'Nothing – alkenes react as little as alkanes.' },
        { de: 'Die π-Bindung öffnet sich, an jedes der beiden C-Atome bindet ein Br-Atom.', zh: 'π 键打开，两个碳原子上各连上一个 Br 原子。', en: 'The π bond opens and one Br atom bonds to each of the two C atoms.' },
        { de: 'Das Molekül zerfällt an der Doppelbindung in zwei Teile.', zh: '分子在双键处断成两半。', en: 'The molecule splits into two parts at the double bond.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['iso'] },
      text: {
        de: 'Gib Br₂ zu. Drehe danach die hintere Hälfte – geht das jetzt?',
        zh: '加入 Br₂。然后转动后面的一半——现在能转了吗？',
        en: 'Add Br₂. Then turn the back half – does it work now?'
      },
      goal: s => s.added && s.seen.includes('addtwist'),
      done: {
        de: 'Die π-Bindung hat sich geöffnet, die beiden Br-Atome sitzen an den ehemaligen Doppelbindungs-C-Atomen: Es entsteht 2,3-Dibrombutan. Aus zwei Molekülen wird eines – eine [[addition]]. Jetzt ist zwischen C2 und C3 nur noch eine Einfachbindung, und die Hälften drehen sich wieder frei.\n\nDas braune Bromwasser im Reagenzglas wird dabei farblos. Das ist der klassische **Nachweis für C=C-Doppelbindungen**.',
        zh: 'π 键打开了，两个 Br 原子连在原来双键的两个碳原子上：生成 2,3-二溴丁烷。两个分子变成一个——这就是[[addition]]。现在 C2 和 C3 之间只剩一个单键，两半又能自由转动了。\n\n试管里棕色的溴水随之变成无色。这是**检验 C=C 双键**的经典方法。',
        en: 'The π bond has opened, the two Br atoms sit on the former double-bond carbons: 2,3-dibromobutane forms. Two molecules become one – an [[addition]]. Now C2 and C3 are joined by a single bond only, and the halves turn freely again.\n\nThe brown bromine water in the test tube turns colourless. This is the classic **test for C=C double bonds**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches dieser Alkene hat cis- und trans-Isomere?', zh: '下面哪种烯烃有顺式和反式异构体？', en: 'Which of these alkenes has cis and trans isomers?' },
          options: [{ de: 'Propen CH₂=CH–CH₃', zh: '丙烯 CH₂=CH–CH₃', en: 'propene CH₂=CH–CH₃' }, { de: 'But-1-en CH₂=CH–CH₂–CH₃', zh: '1-丁烯 CH₂=CH–CH₂–CH₃', en: 'but-1-ene CH₂=CH–CH₂–CH₃' }, { de: 'Pent-2-en CH₃–CH=CH–CH₂–CH₃', zh: '2-戊烯 CH₃–CH=CH–CH₂–CH₃', en: 'pent-2-ene CH₃–CH=CH–CH₂–CH₃' }],
          answer: 2,
          explain: { de: 'cis-trans-Isomerie braucht an **jedem** C-Atom der Doppelbindung zwei verschiedene Partner. Bei Propen und But-1-en trägt ein C-Atom zwei H – dann gibt es nur eine Form.', zh: '顺反异构要求双键的**每个**碳原子都连有两个不同的基团。丙烯和 1-丁烯中有一个碳原子连着两个 H——所以只有一种形式。', en: 'cis-trans isomerism needs two different partners on **each** C atom of the double bond. In propene and but-1-ene one C atom carries two H – then there is only one form.' }
        },
        {
          q: { de: 'Was entsteht, wenn Ethen CH₂=CH₂ mit Brom reagiert?', zh: '乙烯 CH₂=CH₂ 与溴反应生成什么？', en: 'What forms when ethene CH₂=CH₂ reacts with bromine?' },
          options: [{ de: '1,2-Dibromethan CH₂Br–CH₂Br', zh: '1,2-二溴乙烷 CH₂Br–CH₂Br', en: '1,2-dibromoethane CH₂Br–CH₂Br' }, { de: 'Bromethen CH₂=CHBr und HBr', zh: '溴乙烯 CH₂=CHBr 和 HBr', en: 'bromoethene CH₂=CHBr and HBr' }, { de: 'zwei Moleküle CH₂Br', zh: '两个 CH₂Br 分子', en: 'two molecules CH₂Br' }],
          answer: 0,
          explain: { de: 'Bei der Addition öffnet sich die π-Bindung, an jedes C-Atom bindet ein Br-Atom. Die C–C-Bindung bleibt als Einfachbindung erhalten.', zh: '加成时 π 键打开，每个碳原子上各连一个 Br 原子。C–C 之间仍保留一个单键。', en: 'In the addition the π bond opens and one Br atom bonds to each C atom. The C–C bond remains as a single bond.' }
        },
        {
          q: { de: 'Bromwasser wird zu Hexan und zu Hex-1-en gegeben (im Dunkeln). Wo wird es sofort farblos?', zh: '在暗处把溴水分别加到己烷和 1-己烯中。哪一个会让溴水立刻褪色？', en: 'Bromine water is added to hexane and to hex-1-ene (in the dark). Where does it turn colourless at once?' },
          options: [{ de: 'nur bei Hexan', zh: '只有己烷', en: 'only with hexane' }, { de: 'nur bei Hex-1-en', zh: '只有 1-己烯', en: 'only with hex-1-ene' }, { de: 'bei beiden', zh: '两者都会', en: 'with both' }],
          answer: 1,
          explain: { de: 'Nur Hex-1-en hat eine Doppelbindung, an die sich Brom addieren kann. Hexan ist ein Alkan mit lauter Einfachbindungen.', zh: '只有 1-己烯有双键，溴可以加成上去。己烷是只有单键的烷烃。', en: 'Only hex-1-ene has a double bond that bromine can add to. Hexane is an alkane with single bonds only.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[alken]]e haben eine C=C-Doppelbindung; die Atome daran liegen in einer Ebene (120°).</li><li>Die π-Bindung macht die Doppelbindung starr – Drehen würde etwa 265 kJ/mol kosten.</li><li>Deshalb gibt es [[cis_trans]], wenn jedes Doppelbindungs-C-Atom zwei verschiedene Partner hat.</li><li>Alkene reagieren durch [[addition]]: Br₂ addiert sich, Bromwasser wird farblos (Nachweis für C=C).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[alken]]含有 C=C 双键；与双键相连的原子都在一个平面上（120°）。</li><li>π 键使双键不能转动——转动大约需要 265 kJ/mol。</li><li>所以，当双键的每个碳原子都连有两个不同的基团时，就存在[[cis_trans]]。</li><li>烯烃发生[[addition]]：Br₂ 加成上去，溴水褪色（检验 C=C）。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[alken]]s have a C=C double bond; the atoms on it lie in one plane (120°).</li><li>The π bond makes the double bond rigid – turning would cost about 265 kJ/mol.</li><li>That is why there is [[cis_trans]] when each double-bond carbon has two different partners.</li><li>Alkenes react by [[addition]]: Br₂ adds on, bromine water turns colourless (test for C=C).</li></ul>'
      }
    }
  ]
});
