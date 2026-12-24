/* B-D13 · Radienverhältnis und Koordinationszahl / 半径比与配位数 / Radius ratio and coordination number */
Lab.lesson({
  id: 'B-D13',
  requires: [{ src: 'sims/solid3d.js', module: true }],
  sim: () => Sims.solid3d({ mode: 'ratio', cn: 6, q: 0.56 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ratio', cn: 6, q: 0.56, locked: ['cn', 'q'] },
      text: {
        de: 'In einem Ionenkristall ist jedes Kation (lila) von Anionen (grün) umgeben. Ihre Anzahl ist die [[koordinationszahl|Koordinationszahl]] KZ. Im Kochsalz ist jedes Na⁺-Ion von 6 Cl⁻-Ionen umgeben, die ein Oktaeder bilden.\n\nWelche KZ ein Salz wählt, hängt vor allem vom [[radienverhaeltnis|Radienverhältnis]] r⁺/r⁻ ab. Für NaCl gilt r(Na⁺)/r(Cl⁻) = 102 pm / 181 pm = 0,56.',
        zh: '在离子晶体中，每个阳离子（紫色）都被阴离子（绿色）包围。阴离子的数目叫做[[koordinationszahl|配位数]]。在食盐中，每个 Na⁺ 被 6 个 Cl⁻ 包围，它们构成一个正八面体。\n\n一种盐采取哪种配位数，主要取决于[[radienverhaeltnis|半径比]] r⁺/r⁻。对 NaCl：r(Na⁺)/r(Cl⁻) = 102 pm / 181 pm = 0.56。',
        en: 'In an ionic crystal every cation (purple) is surrounded by anions (green). Their number is the [[koordinationszahl|coordination number]] CN. In table salt every Na⁺ ion is surrounded by 6 Cl⁻ ions forming an octahedron.\n\nWhich CN a salt adopts depends mainly on the [[radienverhaeltnis|radius ratio]] r⁺/r⁻. For NaCl: r(Na⁺)/r(Cl⁻) = 102 pm / 181 pm = 0.56.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ratio', cn: 6, q: 0.56, reset: true, locked: ['cn'] },
      text: {
        de: 'Mache das Kation bei KZ 6 immer kleiner, bis es nicht mehr alle Anionen berührt.',
        zh: '在配位数 6 下把阳离子不断变小，直到它不再与所有阴离子接触。',
        en: 'At CN 6 make the cation smaller and smaller until it no longer touches all the anions.'
      },
      goal: s => s.seen.some(x => /^r:6:.*:rattle$/.test(x)),
      done: {
        de: 'Unterhalb von r⁺/r⁻ = 0,414 berühren sich die Anionen gegenseitig, bevor sie das Kation erreichen. Das Kation „klappert“ in der Lücke, und die Anziehung zwischen Kation und Anionen wird nicht voll genutzt. Eine solche Anordnung ist ungünstig: Das Salz wählt dann eine kleinere KZ.',
        zh: '当 r⁺/r⁻ 低于 0.414 时，阴离子在接触到阳离子之前就已经彼此接触了。阳离子在空隙中“晃动”，阴阳离子间的吸引没有被充分利用。这种排列是不利的：盐会改用较小的配位数。',
        en: 'Below r⁺/r⁻ = 0.414 the anions touch each other before they reach the cation. The cation "rattles" in the gap and the attraction between cation and anions is not fully used. Such an arrangement is unfavourable: the salt then adopts a smaller CN.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'ratio', cn: 6, q: 0.42, locked: ['cn', 'q'] },
      text: {
        de: 'Der Grenzwert folgt aus der Geometrie. Im Oktaeder berühren sich Kation und Anionen sowie benachbarte Anionen genau dann gleichzeitig, wenn\n\n2 · r⁻ = √2 · (r⁺ + r⁻)  ⇒  r⁺/r⁻ = √2 − 1 ≈ 0,414.\n\nGenauso erhält man für den Tetraeder (KZ 4) 0,225 und für den Würfel (KZ 8) √3 − 1 ≈ 0,732. Faustregel: Ein Salz wählt die **größte** KZ, bei der das Kation noch alle Anionen berührt, denn mehr Nachbarn bedeuten mehr Anziehung.',
        zh: '临界值来自几何关系。在八面体中，阳离子与阴离子之间、相邻阴离子之间恰好同时接触的条件是\n\n2 · r⁻ = √2 · (r⁺ + r⁻)  ⇒  r⁺/r⁻ = √2 − 1 ≈ 0.414。\n\n同理，四面体（配位数 4）得 0.225，立方体（配位数 8）得 √3 − 1 ≈ 0.732。经验规则：盐会选择阳离子仍能与所有阴离子接触的**最大**配位数，因为相邻离子越多，吸引越强。',
        en: 'The limit follows from geometry. In the octahedron, cation–anion and neighbouring anion–anion contacts occur simultaneously exactly when\n\n2 · r⁻ = √2 · (r⁺ + r⁻)  ⇒  r⁺/r⁻ = √2 − 1 ≈ 0.414.\n\nIn the same way the tetrahedron (CN 4) gives 0.225 and the cube (CN 8) gives √3 − 1 ≈ 0.732. Rule of thumb: a salt adopts the **largest** CN at which the cation still touches all anions, because more neighbours mean more attraction.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ratio', cn: 6, q: 0.56, hide: true, locked: ['cn', 'q'] },
      text: {
        de: 'Caesiumchlorid: r(Cs⁺)/r(Cl⁻) = 167 pm / 181 pm = 0,92. Welche Koordinationszahl erwartest du nach der Faustregel?',
        zh: '氯化铯：r(Cs⁺)/r(Cl⁻) = 167 pm / 181 pm = 0.92。按照经验规则，你预计配位数是多少？',
        en: 'Caesium chloride: r(Cs⁺)/r(Cl⁻) = 167 pm / 181 pm = 0.92. Which coordination number do you expect from the rule of thumb?'
      },
      options: [
        { de: '8', zh: '8', en: '8' },
        { de: '6', zh: '6', en: '6' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ratio', cn: 6, q: 0.56, reset: true },
      text: {
        de: 'Überprüfe: Stelle KZ 8 und r⁺/r⁻ = 0,92 ein.',
        zh: '检验一下：调到配位数 8、r⁺/r⁻ = 0.92。',
        en: 'Check: set CN 8 and r⁺/r⁻ = 0.92.'
      },
      goal: s => s.seen.includes('r:8:0.92:ok'),
      done: {
        de: '0,92 ≥ 0,732: Das große Cs⁺-Ion berührt alle 8 Cl⁻-Ionen in den Ecken eines Würfels. Tatsächlich hat CsCl die KZ 8, wie du es in der Lektion „Elementarzellen“ gesehen hast.',
        zh: '0.92 ≥ 0.732：较大的 Cs⁺ 与位于立方体顶点的全部 8 个 Cl⁻ 接触。CsCl 的配位数确实是 8，正如在“晶胞”一课中看到的那样。',
        en: '0.92 ≥ 0.732: the large Cs⁺ ion touches all 8 Cl⁻ ions at the corners of a cube. CsCl does indeed have CN 8, as you saw in the lesson “Unit cells”.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ratio', cn: 8, q: 0.92, hide: true, locked: ['cn', 'q'] },
      text: {
        de: 'Zinksulfid: r(Zn²⁺)/r(S²⁻) = 74 pm / 184 pm = 0,40. Welche Koordinationszahl erwartest du?',
        zh: '硫化锌：r(Zn²⁺)/r(S²⁻) = 74 pm / 184 pm = 0.40。你预计配位数是多少？',
        en: 'Zinc sulfide: r(Zn²⁺)/r(S²⁻) = 74 pm / 184 pm = 0.40. Which coordination number do you expect?'
      },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '6', zh: '6', en: '6' },
        { de: '8', zh: '8', en: '8' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ratio', cn: 8, q: 0.92, reset: true },
      text: {
        de: 'Überprüfe: Stelle r⁺/r⁻ = 0,40 ein und probiere KZ 6 und KZ 4.',
        zh: '检验一下：调到 r⁺/r⁻ = 0.40，并试一试配位数 6 和配位数 4。',
        en: 'Check: set r⁺/r⁻ = 0.40 and try CN 6 and CN 4.'
      },
      goal: s => s.seen.includes('r:6:0.4:rattle') && s.seen.includes('r:4:0.4:ok'),
      done: {
        de: 'Bei KZ 6 würde das kleine Zn²⁺ klappern (0,40 < 0,414); im Tetraeder (0,40 ≥ 0,225) berührt es alle 4 S²⁻. Zinkblende ZnS hat tatsächlich die KZ 4. Die Faustregel ist allerdings nur ein grober Anhalt: Bei stark polarisierbaren Ionen und Bindungen mit kovalentem Anteil gibt es Ausnahmen.',
        zh: '在配位数 6 时，较小的 Zn²⁺ 会晃动（0.40 < 0.414）；在四面体中（0.40 ≥ 0.225），它与全部 4 个 S²⁻ 接触。闪锌矿 ZnS 的配位数确实是 4。不过这条经验规则只是粗略的参考：对于极化能力强的离子和带有共价成分的键，存在例外。',
        en: 'At CN 6 the small Zn²⁺ would rattle (0.40 < 0.414); in the tetrahedron (0.40 ≥ 0.225) it touches all 4 S²⁻. Zinc blende ZnS does indeed have CN 4. The rule of thumb is only a rough guide, though: there are exceptions for highly polarisable ions and bonds with covalent character.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was gibt die Koordinationszahl eines Kations in einem Ionenkristall an?', zh: '离子晶体中阳离子的配位数表示什么？', en: 'What does the coordination number of a cation in an ionic crystal state?' },
          options: [{ de: 'Die Zahl der direkt benachbarten Anionen', zh: '直接相邻的阴离子数目', en: 'The number of directly neighbouring anions' }, { de: 'Die Ladung des Kations', zh: '阳离子的电荷', en: 'The charge of the cation' }, { de: 'Die Zahl der Ionen in der Elementarzelle', zh: '晶胞中离子的数目', en: 'The number of ions in the unit cell' }],
          answer: 0,
          explain: { de: 'Bei NaCl 6, bei CsCl 8, bei ZnS 4.', zh: 'NaCl 为 6，CsCl 为 8，ZnS 为 4。', en: 'NaCl 6, CsCl 8, ZnS 4.' }
        },
        {
          q: { de: 'Was passiert, wenn r⁺/r⁻ kleiner ist als der Grenzwert einer KZ?', zh: '当 r⁺/r⁻ 小于某个配位数的临界值时，会怎样？', en: 'What happens if r⁺/r⁻ is smaller than the limit for a CN?' },
          options: [{ de: 'Die Anionen berühren sich, das Kation hat Spiel; eine kleinere KZ ist günstiger.', zh: '阴离子彼此接触，阳离子有空隙；较小的配位数更有利。', en: 'The anions touch each other, the cation has play; a smaller CN is more favourable.' }, { de: 'Das Kation wird zusammengedrückt.', zh: '阳离子被挤压。', en: 'The cation is squeezed.' }, { de: 'Eine größere KZ ist günstiger.', zh: '较大的配位数更有利。', en: 'A larger CN is more favourable.' }],
          answer: 0,
          explain: { de: 'Ein zu kleines Kation kann die Lücke nicht ausfüllen.', zh: '太小的阳离子填不满空隙。', en: 'A cation that is too small cannot fill the gap.' }
        },
        {
          q: { de: 'KBr: r(K⁺)/r(Br⁻) = 138 pm / 196 pm ≈ 0,70. Welche KZ sagt die Faustregel voraus?', zh: 'KBr：r(K⁺)/r(Br⁻) = 138 pm / 196 pm ≈ 0.70。经验规则预测的配位数是多少？', en: 'KBr: r(K⁺)/r(Br⁻) = 138 pm / 196 pm ≈ 0.70. Which CN does the rule of thumb predict?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: '0,414 ≤ 0,70 < 0,732: KZ 6, KBr kristallisiert im Natriumchlorid-Typ.', zh: '0.414 ≤ 0.70 < 0.732：配位数 6，KBr 为氯化钠型结构。', en: '0.414 ≤ 0.70 < 0.732: CN 6; KBr crystallises in the sodium chloride type.' }
        },
        {
          q: { de: 'Warum wählt ein Salz möglichst die größte noch passende KZ?', zh: '为什么盐尽量选择仍然合适的最大配位数？', en: 'Why does a salt choose the largest CN that still fits?' },
          options: [{ de: 'Mehr direkt anliegende Gegenionen bedeuten mehr Anziehung und damit mehr frei werdende Energie.', zh: '直接接触的异号离子越多，吸引越强，释放的能量越多。', en: 'More touching counter-ions mean more attraction and thus more energy released.' }, { de: 'Weil die Ionen dann größer werden.', zh: '因为离子会因此变大。', en: 'Because the ions then become bigger.' }, { de: 'Weil die Kristalle dann durchsichtig sind.', zh: '因为这样晶体是透明的。', en: 'Because the crystals are then transparent.' }],
          answer: 0,
          explain: { de: 'Solange das Kation alle Anionen berührt, erhöht jeder weitere Nachbar die Gitterenergie.', zh: '只要阳离子与所有阴离子接触，每多一个相邻离子都会提高晶格能。', en: 'As long as the cation touches all anions, every additional neighbour raises the lattice energy.' }
        }
      ]
    }
  ]
});
