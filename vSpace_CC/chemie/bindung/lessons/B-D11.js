/* B-D11 · Silicate: vom Tetraeder zum Quarz / 硅酸盐：从四面体到石英 / Silicates: from tetrahedron to quartz */
Lab.lesson({
  id: 'B-D11',
  requires: [{ src: 'sims/solid3d.js', module: true }],
  sim: () => Sims.solid3d({ mode: 'silicate', sil: 'island', poly: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'silicate', sil: 'island', poly: false, locked: ['sil', 'poly'] },
      text: {
        de: 'Über 90 % der Erdkruste bestehen aus [[silikat|Silicaten]]. Ihr Baustein ist immer derselbe: ein Si-Atom (blau), umgeben von vier O-Atomen (rot) in den Ecken eines Tetraeders.\n\nIn den Inselsilicaten wie Olivin stehen die SiO₄-Tetraeder einzeln. Jedes trägt die Ladung 4−: [SiO₄]⁴⁻. Metall-Kationen wie Mg²⁺ und Fe²⁺ zwischen den Tetraedern gleichen die Ladung aus.',
        zh: '地壳的 90 % 以上由[[silikat|硅酸盐]]构成。它们的基本单元总是相同的：一个 Si 原子（蓝色）被四个 O 原子（红色）包围，O 原子位于正四面体的顶点。\n\n在岛状硅酸盐（如橄榄石）中，SiO₄ 四面体彼此孤立。每个四面体带 4 个负电荷：[SiO₄]⁴⁻。四面体之间的金属阳离子（如 Mg²⁺ 和 Fe²⁺）使电荷平衡。',
        en: 'More than 90 % of the Earth\'s crust consists of [[silikat|silicates]]. Their building block is always the same: one Si atom (blue) surrounded by four O atoms (red) at the corners of a tetrahedron.\n\nIn island silicates such as olivine the SiO₄ tetrahedra stand alone. Each carries the charge 4−: [SiO₄]⁴⁻. Metal cations such as Mg²⁺ and Fe²⁺ between the tetrahedra balance the charge.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'silicate', sil: 'island', poly: true, reset: true },
      text: {
        de: 'Sieh dir alle vier Silicattypen an. Dunkelrote O-Atome gehören zu zwei Tetraedern („Brücken“), hellrote nur zu einem.',
        zh: '看一看全部四种硅酸盐类型。深红色的 O 原子属于两个四面体（“桥”），浅红色的只属于一个。',
        en: 'Look at all four types of silicate. Dark red O atoms belong to two tetrahedra ("bridges"), light red ones to only one.'
      },
      goal: s => ['island', 'chain', 'sheet', 'frame'].every(t => s.seen.includes('s:' + t)),
      done: {
        de: 'Die Tetraeder verknüpfen sich immer über gemeinsame **Ecken**: in der Kette über 2, in der Schicht über 3, im Gerüst über alle 4 Ecken. Je mehr Ecken geteilt werden, desto weniger O-Atome kommen auf ein Si-Atom.',
        zh: '四面体总是通过共用**顶点**相连：链状共用 2 个，层状共用 3 个，架状共用全部 4 个顶点。共用的顶点越多，每个 Si 原子对应的 O 原子就越少。',
        en: 'The tetrahedra always link via shared **corners**: in the chain via 2, in the sheet via 3, in the framework via all 4 corners. The more corners are shared, the fewer O atoms there are per Si atom.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'silicate', sil: 'chain', poly: true, hide: true, locked: ['sil'] },
      text: {
        de: 'In der Kette teilt jedes Tetraeder 2 seiner 4 O-Atome mit Nachbarn. Ein geteiltes O-Atom zählt für jedes Tetraeder nur halb. Welches Verhältnis Si : O hat die Kette?',
        zh: '在链中，每个四面体的 4 个 O 原子中有 2 个与相邻四面体共用。共用的 O 原子对每个四面体只算一半。链的 Si : O 之比是多少？',
        en: 'In the chain each tetrahedron shares 2 of its 4 O atoms with neighbours. A shared O atom counts only half for each tetrahedron. What is the ratio Si : O in the chain?'
      },
      options: [
        { de: '1 : 3', zh: '1 : 3', en: '1 : 3' },
        { de: '1 : 4', zh: '1 : 4', en: '1 : 4' },
        { de: '1 : 2', zh: '1 : 2', en: '1 : 2' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'silicate', sil: 'island', poly: true, reset: true },
      text: {
        de: 'Überprüfe: Wähle die Kette.',
        zh: '检验一下：选择链状。',
        en: 'Check: choose the chain.'
      },
      goal: s => s.seen.includes('s:chain'),
      done: {
        de: '2 eigene O + 2 · ½ geteilte O = 3 O je Si: Baueinheit [SiO₃]²⁻. Zwischen den Ketten sitzen Kationen; Pyroxene spalten deshalb bevorzugt parallel zu den Ketten.',
        zh: '2 个独有的 O + 2 × ½ 个共用的 O = 每个 Si 对应 3 个 O：结构单元 [SiO₃]²⁻。链与链之间是阳离子；因此辉石倾向于沿平行于链的方向解理。',
        en: '2 own O + 2 · ½ shared O = 3 O per Si: unit [SiO₃]²⁻. Cations sit between the chains; pyroxenes therefore preferably cleave parallel to the chains.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'silicate', sil: 'sheet', poly: true, hide: true, locked: ['sil'] },
      text: {
        de: 'Im Gerüstsilicat Quarz teilt jedes Tetraeder alle 4 Ecken. Welche Formel hat Quarz?',
        zh: '在架状硅酸盐石英中，每个四面体的 4 个顶点全部共用。石英的化学式是什么？',
        en: 'In the framework silicate quartz each tetrahedron shares all 4 corners. What is the formula of quartz?'
      },
      options: [
        { de: 'SiO₂', zh: 'SiO₂', en: 'SiO₂' },
        { de: '[SiO₄]⁴⁻', zh: '[SiO₄]⁴⁻', en: '[SiO₄]⁴⁻' },
        { de: '[Si₂O₅]²⁻', zh: '[Si₂O₅]²⁻', en: '[Si₂O₅]²⁻' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'silicate', sil: 'sheet', poly: true, reset: true },
      text: {
        de: 'Überprüfe: Wähle das Gerüst.',
        zh: '检验一下：选择架状。',
        en: 'Check: choose the framework.'
      },
      goal: s => s.seen.includes('s:frame'),
      done: {
        de: '4 · ½ = 2 O je Si: SiO₂, ein neutrales Gerüst ohne Kationen. Weil es in alle Richtungen durch starke Si–O-Bindungen verknüpft ist, ist Quarz hart (Mohs-Härte 7) und schmilzt erst bei etwa 1700 °C. (Gezeigt ist das einfachere Cristobalit-Gerüst; im Quarz sind die Tetraeder schraubenförmig verknüpft, die Formel ist dieselbe.)',
        zh: '4 × ½ = 每个 Si 对应 2 个 O：SiO₂，一个不含阳离子的电中性骨架。由于它在各个方向上都通过牢固的 Si–O 键相连，石英很硬（莫氏硬度 7），约 1700 °C 才熔化。（图中是较简单的方石英骨架；石英中四面体呈螺旋状连接，化学式相同。）',
        en: '4 · ½ = 2 O per Si: SiO₂, a neutral framework without cations. Because it is linked in all directions by strong Si–O bonds, quartz is hard (Mohs hardness 7) and melts only at about 1700 °C. (Shown is the simpler cristobalite framework; in quartz the tetrahedra are linked in helices, the formula is the same.)'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'silicate', sil: 'sheet', poly: false, locked: ['sil'] },
      text: {
        de: 'In den Schichtsilicaten teilt jedes Tetraeder 3 Ecken: 1 + 3 · ½ = 2,5 O je Si, also [Si₂O₅]²⁻. Die Tetraeder bilden Sechserringe in einer Ebene, die vierte Ecke zeigt bei allen nach derselben Seite.\n\nDie Schichten sind untereinander nur über Kationen oder schwache Kräfte verbunden. Darum lässt sich Glimmer in hauchdünne Blättchen spalten, und Talk fühlt sich seifig an.',
        zh: '在层状硅酸盐中，每个四面体共用 3 个顶点：1 + 3 × ½ = 每个 Si 对应 2.5 个 O，即 [Si₂O₅]²⁻。四面体在一个平面内组成六元环，所有四面体的第四个顶点都朝向同一侧。\n\n层与层之间只通过阳离子或微弱的作用力相连。所以云母能剥成极薄的薄片，滑石摸起来有滑腻感。',
        en: 'In sheet silicates each tetrahedron shares 3 corners: 1 + 3 · ½ = 2.5 O per Si, i.e. [Si₂O₅]²⁻. The tetrahedra form six-membered rings in a plane; the fourth corner of all of them points to the same side.\n\nThe sheets are connected to each other only via cations or weak forces. That is why mica can be split into wafer-thin flakes and talc feels soapy.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Formel hat ein einzelnes Silicat-Tetraeder?', zh: '单个硅酸根四面体的化学式是什么？', en: 'What is the formula of a single silicate tetrahedron?' },
          options: [{ de: '[SiO₄]⁴⁻', zh: '[SiO₄]⁴⁻', en: '[SiO₄]⁴⁻' }, { de: 'SiO₂', zh: 'SiO₂', en: 'SiO₂' }, { de: '[SiO₃]²⁻', zh: '[SiO₃]²⁻', en: '[SiO₃]²⁻' }],
          answer: 0,
          explain: { de: 'Si hat die Oxidationszahl +4, vier O je −2: 4 − 8 = −4.', zh: 'Si 的氧化数为 +4，四个 O 各为 −2：4 − 8 = −4。', en: 'Si has oxidation number +4, four O each −2: 4 − 8 = −4.' }
        },
        {
          q: { de: 'Wie viele O-Atome kommen in einem Schichtsilicat auf ein Si-Atom?', zh: '在层状硅酸盐中，每个 Si 原子对应几个 O 原子？', en: 'How many O atoms are there per Si atom in a sheet silicate?' },
          options: [{ de: '2,5', zh: '2.5', en: '2.5' }, { de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }],
          answer: 0,
          explain: { de: '1 eigenes O + 3 geteilte · ½ = 2,5.', zh: '1 个独有的 O + 3 个共用的 × ½ = 2.5。', en: '1 own O + 3 shared · ½ = 2.5.' }
        },
        {
          q: { de: 'Warum lässt sich Glimmer in dünne Blättchen spalten?', zh: '为什么云母能剥成薄片？', en: 'Why can mica be split into thin flakes?' },
          options: [{ de: 'Die Silicat-Schichten sind untereinander nur schwach verbunden.', zh: '硅酸盐层与层之间的结合很弱。', en: 'The silicate sheets are only weakly connected to each other.' }, { de: 'Glimmer besteht aus einzelnen SiO₄-Inseln.', zh: '云母由孤立的 SiO₄ 岛组成。', en: 'Mica consists of isolated SiO₄ islands.' }, { de: 'Glimmer ist ein Gerüstsilicat.', zh: '云母是架状硅酸盐。', en: 'Mica is a framework silicate.' }],
          answer: 0,
          explain: { de: 'Innerhalb der Schicht starke Si–O-Bindungen, zwischen den Schichten nur Kationen oder schwache Kräfte.', zh: '层内是牢固的 Si–O 键，层间只有阳离子或微弱的作用力。', en: 'Strong Si–O bonds within a sheet; only cations or weak forces between sheets.' }
        },
        {
          q: { de: 'Wie sind zwei Tetraeder in Silicaten miteinander verbunden?', zh: '硅酸盐中两个四面体是怎样连接的？', en: 'How are two tetrahedra connected in silicates?' },
          options: [{ de: 'Über ein gemeinsames O-Atom (eine Ecke)', zh: '通过一个共用的 O 原子（一个顶点）', en: 'Via a shared O atom (one corner)' }, { de: 'Über eine gemeinsame Fläche', zh: '通过一个共用的面', en: 'Via a shared face' }, { de: 'Über eine direkte Si–Si-Bindung', zh: '通过直接的 Si–Si 键', en: 'Via a direct Si–Si bond' }],
          answer: 0,
          explain: { de: 'Die Brücke heißt Si–O–Si; die Tetraeder teilen nur Ecken.', zh: '这种桥连写作 Si–O–Si；四面体只共用顶点。', en: 'The bridge is Si–O–Si; the tetrahedra share only corners.' }
        }
      ]
    }
  ]
});
