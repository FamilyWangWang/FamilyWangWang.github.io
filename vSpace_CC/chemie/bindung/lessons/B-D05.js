/* B-D05 · Chelatkomplexe und der Chelateffekt / 螯合物与螯合效应 / Chelate complexes and the chelate effect */
Lab.lesson({
  id: 'B-D05',
  requires: [{ src: 'sims/complex3d.js', module: true }],
  sim: () => Sims.complex3d({ mode: 'chel', list: ['nia', 'nien', 'niedta'], cx: 'nia' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'chel', cx: 'nia', poly: false, hideB: true, reset: true, locked: ['cx', 'poly'] },
      text: {
        de: 'Im Hexaamminnickel(II)-Komplex [Ni(NH₃)₆]²⁺ hält jedes NH₃-Molekül das Ni²⁺-Ion mit **einem** Elektronenpaar fest. Solche Liganden heißen **einzähnig**.\n\nEs gibt aber auch Liganden mit mehreren Donor-Atomen, die gleichzeitig an dasselbe Zentralion binden – wie eine Zange. Sie heißen **mehrzähnig** oder **Chelatliganden** (griechisch chele: Krebsschere).',
        zh: '在六氨合镍(II)配合物 [Ni(NH₃)₆]²⁺ 中，每个 NH₃ 分子用**一个**电子对抓住 Ni²⁺ 离子。这样的配体叫做**单齿配体**。\n\n但也有含多个配位原子的配体，它们同时与同一个中心离子结合——就像一把钳子。它们叫做**多齿配体**或**螯合配体**（希腊语 chele：蟹螯）。',
        en: 'In the hexaamminenickel(II) complex [Ni(NH₃)₆]²⁺ each NH₃ molecule holds the Ni²⁺ ion with **one** electron pair. Such ligands are called **monodentate**.\n\nBut there are also ligands with several donor atoms that bind to the same central ion at the same time – like pincers. They are called **polydentate** or **chelating ligands** (Greek chele: crab’s claw).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'chel', cx: 'nia', hideB: true, locked: [] },
      text: {
        de: 'Wähle den Komplex mit Ethylendiamin (en).',
        zh: '选择含乙二胺（en）的配合物。',
        en: 'Choose the complex with ethylenediamine (en).'
      },
      goal: s => s.seen.includes('cx:nien'),
      done: {
        de: 'Ethylendiamin H₂N–CH₂–CH₂–NH₂ hat zwei N-Atome mit freiem Elektronenpaar. Beide binden an das Ni²⁺ – en ist **zweizähnig**. Mit dem Metall-Ion bildet jedes en-Molekül einen Fünfring. Drei en-Moleküle besetzen alle sechs Plätze des Oktaeders. (Die H-Atome sind im Modell weggelassen.)',
        zh: '乙二胺 H₂N–CH₂–CH₂–NH₂ 有两个带孤电子对的 N 原子。两者都与 Ni²⁺ 结合——en 是**双齿配体**。每个 en 分子与金属离子形成一个五元环。三个 en 分子占据八面体的全部六个位置。（模型中省略了 H 原子。）',
        en: 'Ethylenediamine H₂N–CH₂–CH₂–NH₂ has two N atoms with a lone pair. Both bind to Ni²⁺ – en is **bidentate**. With the metal ion each en molecule forms a five-membered ring. Three en molecules fill all six places of the octahedron. (The H atoms are left out in the model.)'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'chel', cx: 'nien', hideB: true, locked: ['cx', 'poly'] },
      text: {
        de: 'In beiden Komplexen ist Ni²⁺ von sechs N-Atomen umgeben. Gibt man zu einer Lösung von [Ni(NH₃)₆]²⁺ Ethylendiamin, läuft die Reaktion [Ni(NH₃)₆]²⁺ + 3 en ⇌ [Ni(en)₃]²⁺ + 6 NH₃. Welcher Komplex ist stabiler?',
        zh: '在两种配合物中，Ni²⁺ 都被六个 N 原子包围。向 [Ni(NH₃)₆]²⁺ 溶液中加入乙二胺，发生反应 [Ni(NH₃)₆]²⁺ + 3 en ⇌ [Ni(en)₃]²⁺ + 6 NH₃。哪种配合物更稳定？',
        en: 'In both complexes Ni²⁺ is surrounded by six N atoms. If ethylenediamine is added to a solution of [Ni(NH₃)₆]²⁺, the reaction [Ni(NH₃)₆]²⁺ + 3 en ⇌ [Ni(en)₃]²⁺ + 6 NH₃ runs. Which complex is more stable?'
      },
      options: [
        { de: '[Ni(en)₃]²⁺, und zwar um viele Zehnerpotenzen', zh: '[Ni(en)₃]²⁺，而且高出许多个数量级', en: '[Ni(en)₃]²⁺, by many powers of ten' },
        { de: 'beide gleich – es sind ja jeweils sechs Ni–N-Bindungen', zh: '两者一样——都是六个 Ni–N 键', en: 'both the same – each has six Ni–N bonds' },
        { de: '[Ni(NH₃)₆]²⁺', zh: '[Ni(NH₃)₆]²⁺', en: '[Ni(NH₃)₆]²⁺' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'chel', cx: 'nien', hideB: false, locked: [] },
      text: {
        de: 'Vergleiche die Stabilitätskonstanten. Sieh dir auch den Komplex mit EDTA an.',
        zh: '比较稳定常数。也看看与 EDTA 形成的配合物。',
        en: 'Compare the stability constants. Look at the complex with EDTA as well.'
      },
      goal: s => s.seen.includes('cx:niedta'),
      done: {
        de: 'lg β = 18,3 für [Ni(en)₃]²⁺ gegenüber 8,6 für [Ni(NH₃)₆]²⁺: Der Chelatkomplex ist etwa 10¹⁰-mal stabiler.\n\nEDTA (Ethylendiamintetraacetat) hat zwei N- und vier O-Donor-Atome – es ist **sechszähnig** und umschließt das Metall-Ion allein von allen Seiten. Für [Ni(edta)]²⁻ ist lg K = 18,6.',
        zh: '[Ni(en)₃]²⁺ 的 lg β = 18.3，而 [Ni(NH₃)₆]²⁺ 只有 8.6：螯合物大约稳定 10¹⁰ 倍。\n\nEDTA（乙二胺四乙酸根）有两个 N 和四个 O 配位原子——它是**六齿配体**，单独一个就能从各个方向包住金属离子。[Ni(edta)]²⁻ 的 lg K = 18.6。',
        en: 'lg β = 18.3 for [Ni(en)₃]²⁺ against 8.6 for [Ni(NH₃)₆]²⁺: the chelate complex is about 10¹⁰ times more stable.\n\nEDTA (ethylenediaminetetraacetate) has two N and four O donor atoms – it is **hexadentate** and wraps the metal ion on all sides on its own. For [Ni(edta)]²⁻, lg K = 18.6.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'chel', cx: 'niedta', poly: true, locked: [] },
      text: {
        de: '**Warum sind Chelatkomplexe so stabil?** Die Ni–N-Bindungen sind in beiden Komplexen ähnlich stark, die Reaktionsenthalpie trägt nur den kleineren Teil bei. Entscheidend ist die **[[entropie_chem]]**:\n\n<span class="formula">[Ni(NH₃)₆]²⁺ + 3 en → [Ni(en)₃]²⁺ + 6 NH₃     4 Teilchen → 7 Teilchen</span>\n\nEs werden mehr freie Teilchen frei als gebunden – die Entropie nimmt zu (ΔS > 0), ΔG wird negativ. Bei EDTA ist der Effekt noch größer: 2 Teilchen → 7 Teilchen. Das ist der **Chelateffekt**.\n\nAnwendung: EDTA bindet Ca²⁺ und Mg²⁺ – damit bestimmt man die Wasserhärte, und in Waschmitteln verhindert es Kalkablagerungen.',
        zh: '**为什么螯合物如此稳定？** 两种配合物中 Ni–N 键的强度相近，反应焓只贡献较小的一部分。起决定作用的是**[[entropie_chem]]**：\n\n<span class="formula">[Ni(NH₃)₆]²⁺ + 3 en → [Ni(en)₃]²⁺ + 6 NH₃     4 个粒子 → 7 个粒子</span>\n\n释放出的自由粒子比被结合的多——熵增加（ΔS > 0），ΔG 变为负值。EDTA 的效应更大：2 个粒子 → 7 个粒子。这就是**螯合效应**。\n\n应用：EDTA 能结合 Ca²⁺ 和 Mg²⁺——可以用来测定水的硬度，在洗涤剂中防止水垢沉积。',
        en: '**Why are chelate complexes so stable?** The Ni–N bonds are similarly strong in both complexes, the enthalpy of reaction contributes only the smaller part. What decides is the **[[entropie_chem]]**:\n\n<span class="formula">[Ni(NH₃)₆]²⁺ + 3 en → [Ni(en)₃]²⁺ + 6 NH₃     4 particles → 7 particles</span>\n\nMore free particles are released than are bound – entropy increases (ΔS > 0), ΔG becomes negative. With EDTA the effect is even larger: 2 particles → 7 particles. This is the **chelate effect**.\n\nUse: EDTA binds Ca²⁺ and Mg²⁺ – this is how water hardness is measured, and in detergents it prevents limescale deposits.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Donor-Atome hat ein EDTA-Ion?', zh: '一个 EDTA 离子有几个配位原子？', en: 'How many donor atoms does an EDTA ion have?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: 'Zwei N-Atome und vier Carboxylat-O-Atome: EDTA ist sechszähnig.', zh: '两个 N 原子和四个羧酸根 O 原子：EDTA 是六齿配体。', en: 'Two N atoms and four carboxylate O atoms: EDTA is hexadentate.' }
        },
        {
          q: { de: 'Was ist der Hauptgrund für den Chelateffekt?', zh: '螯合效应的主要原因是什么？', en: 'What is the main reason for the chelate effect?' },
          options: [{ de: 'Die Zahl der freien Teilchen nimmt zu – die Entropie steigt.', zh: '自由粒子数增加——熵增大。', en: 'The number of free particles increases – entropy rises.' }, { de: 'Die Bindungen im Chelatkomplex sind viel stärker.', zh: '螯合物中的键要强得多。', en: 'The bonds in the chelate complex are much stronger.' }, { de: 'Chelatliganden sind größer.', zh: '螯合配体更大。', en: 'Chelating ligands are larger.' }],
          answer: 0,
          explain: { de: 'ΔH ist bei der Reaktion nur wenig negativ, die Bindungen sind ähnlich. Der Entropiegewinn durch mehr freie Teilchen macht ΔG = ΔH − T·ΔS deutlich negativ.', zh: '这个反应的 ΔH 只是略为负值，键的强度相近。粒子数增加带来的熵增使 ΔG = ΔH − T·ΔS 明显为负。', en: 'ΔH for the reaction is only slightly negative, the bonds are similar. The gain in entropy from more free particles makes ΔG = ΔH − T·ΔS clearly negative.' }
        },
        {
          q: { de: 'Wie viele Moleküle Ethylendiamin braucht man, um alle Plätze eines oktaedrischen Komplexes zu besetzen?', zh: '要占据八面体配合物的全部位置，需要几个乙二胺分子？', en: 'How many ethylenediamine molecules are needed to fill all places of an octahedral complex?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '2', zh: '2', en: '2' }],
          answer: 0,
          explain: { de: 'Jedes en besetzt zwei Plätze, das Oktaeder hat sechs: 6 ÷ 2 = 3.', zh: '每个 en 占据两个位置，八面体共有六个：6 ÷ 2 = 3。', en: 'Each en takes two places, the octahedron has six: 6 ÷ 2 = 3.' }
        }
      ]
    }
  ]
});
