/* B-C01 · Ionenbindung und Salzkristalle / 离子键和盐晶体 / Ionic bonding and salt crystals */
const LOCK_ALL = ['pair', 'move', 'n', 'view', 'pick'];
Lab.lesson({
  id: 'B-C01',
  requires: ['../shared/elements.js', 'sims/ionic.js', { src: 'sims/ionic3d.js', module: true }],
  sim: () => Sims.ionic3d({ mode: 'transfer', pair: 'NaCl', pairs: ['NaCl'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'transfer', pair: 'NaCl', pairs: ['NaCl'], moved: 0, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Natrium ist ein weiches Metall, Chlor ein giftiges gelbgrünes Gas. Zusammen reagieren sie heftig – zu Kochsalz.\n\nNatrium (K2 L8 M1) hat **ein** Außenelektron, Chlor (K2 L8 M7) hat **sieben**. Keines der beiden Atome hat eine [[edelgaskonfiguration]].',
        zh: '钠是一种很软的金属，氯是一种有毒的黄绿色气体。它们放在一起会剧烈反应——生成食盐。\n\n钠（K2 L8 M1）最外层有**一个**电子，氯（K2 L8 M7）有**七个**。两个原子都没有[[edelgaskonfiguration]]。',
        en: 'Sodium is a soft metal, chlorine a poisonous yellow-green gas. Together they react violently – to form table salt.\n\nSodium (K2 L8 M1) has **one** outer electron, chlorine (K2 L8 M7) has **seven**. Neither atom has a [[edelgaskonfiguration]].'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Was passiert mit den Außenelektronen, wenn Natrium und Chlor reagieren?',
        zh: '钠和氯反应时，最外层电子会怎样？',
        en: 'What happens to the outer electrons when sodium and chlorine react?'
      },
      options: [
        { de: 'Das Natriumatom gibt sein Außenelektron an das Chloratom ab.', zh: '钠原子把它最外层的电子交给氯原子。', en: 'The sodium atom gives its outer electron to the chlorine atom.' },
        { de: 'Das Chloratom gibt seine sieben Außenelektronen an das Natriumatom ab.', zh: '氯原子把它最外层的七个电子交给钠原子。', en: 'The chlorine atom gives its seven outer electrons to the sodium atom.' },
        { de: 'Nichts – beide behalten ihre Elektronen.', zh: '什么也不发生——两个原子都保留自己的电子。', en: 'Nothing – both keep their electrons.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['pair', 'n', 'view', 'pick'] },
      text: {
        de: 'Übergib das Elektron: **▶ Elektron übergeben**. Vergleiche danach die Schalen beider Teilchen.',
        zh: '转移电子：点 **▶ 转移一个电子**。然后比较两个粒子的电子层。',
        en: 'Hand over the electron: **▶ Hand over an electron**. Then compare the shells of both particles.'
      },
      goal: s => s.seen.includes('ion|NaCl'),
      done: {
        de: 'Natrium hat jetzt K2 L8 wie Neon, Chlor K2 L8 M8 wie Argon. Beide sind keine neutralen Atome mehr, sondern [[ion]]en: Na⁺ hat ein Elektron zu wenig (ein [[kation]]), Cl⁻ eines zu viel (ein [[anion]]). Entgegengesetzt geladene Ionen ziehen sich an – das ist die [[ionenbindung]].\n\nÜbrigens: Na⁺ ist viel kleiner als das Natriumatom (die M-Schale fehlt), Cl⁻ ist größer als das Chloratom.',
        zh: '钠现在是 K2 L8，和氖一样；氯是 K2 L8 M8，和氩一样。它们不再是中性的原子，而是[[ion]]：Na⁺ 少了一个电子（[[kation]]），Cl⁻ 多了一个电子（[[anion]]）。带相反电荷的离子互相吸引——这就是[[ionenbindung]]。\n\n另外：Na⁺ 比钠原子小得多（少了 M 层），Cl⁻ 比氯原子大。',
        en: 'Sodium now has K2 L8 like neon, chlorine K2 L8 M8 like argon. They are no longer neutral atoms but [[ion]]s: Na⁺ has one electron too few (a [[kation]]), Cl⁻ one too many (an [[anion]]). Oppositely charged ions attract each other – that is the [[ionenbindung]].\n\nBy the way: Na⁺ is much smaller than the sodium atom (the M shell is gone), Cl⁻ is larger than the chlorine atom.'
      }
    },
    {
      type: 'task',
      sim: { pair: 'MgO', pairs: ['MgO'], moved: 0, locked: ['pair', 'n', 'view', 'pick'] },
      text: {
        de: 'Magnesium verbrennt mit grellem Licht zu Magnesiumoxid. Magnesium hat 2 Außenelektronen, Sauerstoff 6. Übergib so viele Elektronen, bis beide eine Edelgaskonfiguration haben.',
        zh: '镁燃烧时发出刺眼的白光，生成氧化镁。镁最外层有 2 个电子，氧有 6 个。转移电子，直到两者都达到稀有气体电子构型。',
        en: 'Magnesium burns with a dazzling light to magnesium oxide. Magnesium has 2 outer electrons, oxygen 6. Hand over electrons until both have a noble-gas configuration.'
      },
      goal: s => s.seen.includes('ion|MgO'),
      done: {
        de: 'Zwei Elektronen: Mg²⁺ (K2 L8) und O²⁻ (K2 L8) – beide wie Neon. Die Ladung eines Ions ergibt sich aus der Zahl der abgegebenen oder aufgenommenen Elektronen.',
        zh: '两个电子：Mg²⁺（K2 L8）和 O²⁻（K2 L8）——都和氖一样。离子所带的电荷等于失去或得到的电子数。',
        en: 'Two electrons: Mg²⁺ (K2 L8) and O²⁻ (K2 L8) – both like neon. The charge of an ion follows from the number of electrons given away or taken up.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'lattice', n: 2, view: 'pack', sel: null, locked: LOCK_ALL },
      text: {
        de: 'Im Kochsalz gibt es nicht ein Na⁺ und ein Cl⁻, sondern unvorstellbar viele: In einem einzigen Salzkorn sind es mehr als 10¹⁸. Jedes Ion zieht alle entgegengesetzt geladenen Ionen in seiner Nähe an. So ordnen sie sich in einem regelmäßigen [[ionengitter]] an – darum sind Salzkristalle würfelförmig.',
        zh: '食盐里并不是一个 Na⁺ 和一个 Cl⁻，而是多得难以想象：一粒盐里就有 10¹⁸ 个以上。每个离子都吸引周围所有带相反电荷的离子。于是它们排列成规则的[[ionengitter]]——所以食盐晶体是立方体形的。',
        en: 'In table salt there is not one Na⁺ and one Cl⁻ but an unimaginable number: more than 10¹⁸ in a single grain of salt. Every ion attracts all oppositely charged ions near it. So they line up in a regular [[ionengitter]] – that is why salt crystals are cube-shaped.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie viele direkte Nachbarn hat ein Na⁺-Ion im Inneren des Kristalls?',
        zh: '晶体内部的一个 Na⁺ 离子有几个直接相邻的离子？',
        en: 'How many direct neighbours does an Na⁺ ion inside the crystal have?'
      },
      options: [
        { de: '4', zh: '4 个', en: '4' },
        { de: '6', zh: '6 个', en: '6' },
        { de: '8', zh: '8 个', en: '8' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { reset: true, locked: [] },
      text: {
        de: 'Ein Ion „im Inneren“ gibt es erst ab 3 Ionen pro Kante. Stelle 3 ein, wechsle zum **Gittermodell**, damit du hineinsehen kannst, und klicke das Ion in der Mitte an.',
        zh: '每条棱上至少要有 3 个离子，才会有“内部”的离子。调到 3，换成**晶格模型**，这样能看到里面，然后点中间的那个离子。',
        en: 'An ion “inside” only exists with at least 3 ions per edge. Set 3, switch to the **lattice** view so you can see inside, and click the ion in the middle.'
      },
      goal: s => s.seen.includes('neigh6'),
      done: {
        de: 'Das mittlere Ion ist ein Na⁺, umgeben von 6 Cl⁻ – oben, unten, links, rechts, vorn, hinten. Umgekehrt hat jedes Cl⁻ im Inneren 6 Na⁺ als Nachbarn. Diese Zahl heißt [[koordinationszahl]].\n\nEin „NaCl-Molekül“ gibt es im Kristall nicht. Die Formel NaCl sagt nur: Na⁺ und Cl⁻ im Verhältnis 1 : 1.',
        zh: '中间的离子是一个 Na⁺，被 6 个 Cl⁻ 包围——上、下、左、右、前、后。反过来，内部的每个 Cl⁻ 也有 6 个 Na⁺ 邻居。这个数叫[[koordinationszahl]]。\n\n晶体里并没有“NaCl 分子”。化学式 NaCl 只表示：Na⁺ 和 Cl⁻ 的个数比是 1 : 1。',
        en: 'The middle ion is an Na⁺, surrounded by 6 Cl⁻ – above, below, left, right, front, back. In turn every Cl⁻ inside has 6 Na⁺ as neighbours. This number is called the [[koordinationszahl]].\n\nThere is no “NaCl molecule” in the crystal. The formula NaCl only says: Na⁺ and Cl⁻ in the ratio 1 : 1.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Ladung hat ein Magnesium-Ion?', zh: '镁离子带什么电荷？', en: 'What charge does a magnesium ion have?' },
          options: [{ de: '2+', zh: '2+', en: '2+' }, { de: '1+', zh: '1+', en: '1+' }, { de: '2−', zh: '2−', en: '2−' }],
          answer: 0,
          explain: { de: 'Mg gibt seine 2 Außenelektronen ab und hat dann 12 Protonen, aber nur 10 Elektronen: Mg²⁺.', zh: 'Mg 失去最外层的 2 个电子，于是有 12 个质子，却只有 10 个电子：Mg²⁺。', en: 'Mg gives away its 2 outer electrons and then has 12 protons but only 10 electrons: Mg²⁺.' }
        },
        {
          q: { de: 'Magnesium reagiert mit Chlor. Welche Formel hat Magnesiumchlorid?', zh: '镁和氯反应。氯化镁的化学式是什么？', en: 'Magnesium reacts with chlorine. What is the formula of magnesium chloride?' },
          options: [{ de: 'MgCl', zh: 'MgCl', en: 'MgCl' }, { de: 'Mg₂Cl', zh: 'Mg₂Cl', en: 'Mg₂Cl' }, { de: 'MgCl₂', zh: 'MgCl₂', en: 'MgCl₂' }],
          answer: 2,
          explain: { de: 'Mg gibt 2 Elektronen ab, jedes Chloratom nimmt nur 1 auf. Also braucht ein Mg²⁺ zwei Cl⁻: MgCl₂ – die Ladungen gleichen sich aus.', zh: 'Mg 失去 2 个电子，而每个氯原子只得到 1 个。所以一个 Mg²⁺ 需要两个 Cl⁻：MgCl₂——正负电荷相互抵消。', en: 'Mg gives away 2 electrons, each chlorine atom takes up only 1. So one Mg²⁺ needs two Cl⁻: MgCl₂ – the charges balance.' }
        },
        {
          q: { de: 'Gibt es in einem Kochsalzkristall NaCl-Moleküle?', zh: '食盐晶体里有 NaCl 分子吗？', en: 'Are there NaCl molecules in a salt crystal?' },
          options: [{ de: 'Ja, jedes Na⁺ ist fest an genau ein Cl⁻ gebunden.', zh: '有，每个 Na⁺ 都牢牢地只和一个 Cl⁻ 结合。', en: 'Yes, every Na⁺ is firmly bound to exactly one Cl⁻.' }, { de: 'Nein, es gibt nur Ionen, die im Verhältnis 1 : 1 ein Gitter bilden.', zh: '没有，只有按 1 : 1 排成晶格的离子。', en: 'No, there are only ions forming a lattice in the ratio 1 : 1.' }, { de: 'Nur an der Oberfläche des Kristalls.', zh: '只有在晶体表面才有。', en: 'Only at the surface of the crystal.' }],
          answer: 1,
          explain: { de: 'Jedes Ion wird von 6 Nachbarn gleich stark angezogen; kein Paar ist bevorzugt.', zh: '每个离子都被 6 个相邻离子同样强地吸引；没有哪一对是特别的。', en: 'Every ion is attracted equally by its 6 neighbours; no pair is special.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'lattice', n: 4, view: 'pack', sel: null, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Metallatome geben Außenelektronen ab, Nichtmetallatome nehmen sie auf – beide erreichen eine [[edelgaskonfiguration]].</li><li>Dabei entstehen [[ion]]en: [[kation]]en (+) und [[anion]]en (−).</li><li>Entgegengesetzt geladene Ionen ziehen sich an: [[ionenbindung]].</li><li>Salze bilden ein [[ionengitter]]; im NaCl-Gitter hat jedes Ion 6 Nachbarn ([[koordinationszahl]] 6).</li><li>Die Formel eines Salzes gibt das Zahlenverhältnis der Ionen an (NaCl, MgO, MgCl₂).</li></ul>',
        zh: '**小结**\n\n<ul><li>金属原子失去最外层电子，非金属原子得到电子——两者都达到[[edelgaskonfiguration]]。</li><li>这样就形成了[[ion]]：[[kation]]（+）和[[anion]]（−）。</li><li>带相反电荷的离子互相吸引：[[ionenbindung]]。</li><li>盐形成[[ionengitter]]；在 NaCl 晶格中每个离子有 6 个邻居（[[koordinationszahl]] 为 6）。</li><li>盐的化学式表示离子个数之比（NaCl、MgO、MgCl₂）。</li></ul>',
        en: '**Summary**\n\n<ul><li>Metal atoms give away outer electrons, non-metal atoms take them up – both reach a [[edelgaskonfiguration]].</li><li>This makes [[ion]]s: [[kation]]s (+) and [[anion]]s (−).</li><li>Oppositely charged ions attract each other: [[ionenbindung]].</li><li>Salts form an [[ionengitter]]; in the NaCl lattice every ion has 6 neighbours ([[koordinationszahl]] 6).</li><li>The formula of a salt gives the ratio of the ions (NaCl, MgO, MgCl₂).</li></ul>'
      }
    }
  ]
});
