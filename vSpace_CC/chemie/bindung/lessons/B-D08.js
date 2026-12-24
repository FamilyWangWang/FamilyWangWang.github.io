/* B-D08 · Orbitale: Formen und Knotenflächen / 原子轨道：形状与节面 / Orbitals: shapes and nodes */
Lab.lesson({
  id: 'B-D08',
  requires: [{ src: 'sims/orbit3d.js', module: true }],
  sim: () => Sims.orbit3d({ mode: 'shape', orb: '1s' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'shape', orb: '1s', cut: false, locked: ['orb', 'cut'] },
      text: {
        de: 'Ein [[orbital]] beschreibt, wo sich ein Elektron mit welcher Wahrscheinlichkeit aufhält. Die Punktwolke zeigt das für das Wasserstoffatom: Je dichter die Punkte, desto wahrscheinlicher ist das Elektron dort.\n\nJedes Orbital hat zwei Kennzahlen: die Hauptquantenzahl **n** (Schale) und die Nebenquantenzahl **l** (Form: l = 0 heißt s, l = 1 heißt p, l = 2 heißt d).\n\nDas **1s-Orbital** (n = 1, l = 0) ist kugelförmig. Die Farben zeigen das Vorzeichen der Wellenfunktion ψ: blau +, orange −. Beim 1s-Orbital ist ψ überall positiv.',
        zh: '[[orbital]]描述电子在什么地方出现的概率有多大。点云展示的是氢原子的情况：点越密，电子出现在那里的可能性就越大。\n\n每个轨道有两个量子数：主量子数 **n**（电子层）和角量子数 **l**（形状：l = 0 叫 s，l = 1 叫 p，l = 2 叫 d）。\n\n**1s 轨道**（n = 1，l = 0）是球形的。颜色表示波函数 ψ 的符号：蓝色为 +，橙色为 −。1s 轨道的 ψ 处处为正。',
        en: 'An [[orbital]] describes where an electron is found with what probability. The point cloud shows this for the hydrogen atom: the denser the points, the more likely the electron is there.\n\nEvery orbital has two quantum numbers: the principal quantum number **n** (shell) and the angular quantum number **l** (shape: l = 0 is called s, l = 1 p, l = 2 d).\n\nThe **1s orbital** (n = 1, l = 0) is spherical. The colours show the sign of the wave function ψ: blue +, orange −. For the 1s orbital ψ is positive everywhere.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'shape', orb: '1s', cut: false, reset: true },
      text: {
        de: 'Wähle das **2s**-Orbital und schalte den Schnitt durch den Kern ein, damit du ins Innere siehst.',
        zh: '选择 **2s** 轨道，并打开“过原子核的截面”，以便看到内部。',
        en: 'Choose the **2s** orbital and switch on the slice through the nucleus so you can see inside.'
      },
      goal: s => s.seen.includes('cut:2s'),
      done: {
        de: 'Innen eine kleine blaue Kugel, außen eine orange Schale, dazwischen eine Lücke: eine kugelförmige [[knotenflaeche]] bei r = 2 a₀. Dort ist ψ = 0, das Elektron hält sich dort nie auf, und ψ wechselt das Vorzeichen. Die Kurve in der Skizze (radiale Aufenthaltswahrscheinlichkeit) hat dort eine Nullstelle.',
        zh: '内部是一个小的蓝色球，外部是一个橙色球壳，中间有一道空隙：在 r = 2 a₀ 处有一个球形[[knotenflaeche]]。那里 ψ = 0，电子从不出现在那里，并且 ψ 在那里改变符号。示意图中的曲线（径向概率分布）在那里为零。',
        en: 'A small blue sphere inside, an orange shell outside, a gap in between: a spherical [[knotenflaeche]] at r = 2 a₀. There ψ = 0, the electron is never found there, and ψ changes sign. The curve in the sketch (radial probability) has a zero there.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'shape', orb: '2s', cut: true, hide: true, locked: ['orb', 'cut'] },
      text: {
        de: 'Bei s-Orbitalen gilt: Die Zahl der kugelförmigen Knotenflächen steigt mit n. 1s hat keine, 2s hat eine. Wie viele hat das **3s**-Orbital?',
        zh: '对 s 轨道而言：球形节面的数目随 n 增加。1s 没有，2s 有一个。**3s** 轨道有几个？',
        en: 'For s orbitals the number of spherical nodes grows with n. 1s has none, 2s has one. How many does the **3s** orbital have?'
      },
      options: [
        { de: '2', zh: '2', en: '2' },
        { de: '1', zh: '1', en: '1' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'shape', orb: '2s', cut: false, reset: true },
      text: {
        de: 'Überprüfe: Betrachte das **3s**-Orbital im Schnitt.',
        zh: '检验一下：用截面观察 **3s** 轨道。',
        en: 'Check: look at the **3s** orbital in the slice.'
      },
      goal: s => s.seen.includes('cut:3s'),
      done: {
        de: 'Drei Bereiche (blau, orange, blau) mit zwei Knotenkugeln dazwischen. Allgemein hat ein Orbital **n − l − 1** kugelförmige (radiale) Knotenflächen: für 3s also 3 − 0 − 1 = 2. Der größte Teil der Aufenthaltswahrscheinlichkeit liegt weit außen: Die 3. Schale ist größer als die 2.',
        zh: '三个区域（蓝、橙、蓝），其间有两个球形节面。一般地，一个轨道有 **n − l − 1** 个球形（径向）节面：3s 就是 3 − 0 − 1 = 2 个。电子出现的概率大部分在很外面：第 3 层比第 2 层大。',
        en: 'Three regions (blue, orange, blue) with two nodal spheres between them. In general an orbital has **n − l − 1** spherical (radial) nodes: for 3s that is 3 − 0 − 1 = 2. Most of the probability lies far out: the 3rd shell is larger than the 2nd.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'shape', orb: '2p', cut: true, locked: ['orb', 'cut'] },
      text: {
        de: 'Das **2p-Orbital** (n = 2, l = 1) hat Hantelform: zwei Lappen entlang einer Achse, hier der z-Achse (2p_z). Ein Lappen ist blau (ψ > 0), der andere orange (ψ < 0).\n\nDazwischen liegt eine **Knotenebene**: die x-y-Ebene durch den Kern. Auf ihr ist ψ = 0. Ein Orbital hat genau **l** solche winkelabhängigen Knotenflächen, das 2p-Orbital also eine. Kugelförmige hat es 2 − 1 − 1 = 0.',
        zh: '**2p 轨道**（n = 2，l = 1）呈哑铃形：沿一条轴的两个瓣，这里是 z 轴（2p_z）。一瓣是蓝色（ψ > 0），另一瓣是橙色（ψ < 0）。\n\n两瓣之间是一个**节平面**：过原子核的 x-y 平面。在这个平面上 ψ = 0。一个轨道恰有 **l** 个这样的角向节面，所以 2p 轨道有一个。球形节面有 2 − 1 − 1 = 0 个。',
        en: 'The **2p orbital** (n = 2, l = 1) has a dumbbell shape: two lobes along one axis, here the z-axis (2p_z). One lobe is blue (ψ > 0), the other orange (ψ < 0).\n\nBetween them lies a **nodal plane**: the x-y plane through the nucleus. On it ψ = 0. An orbital has exactly **l** such angular nodes, so the 2p orbital has one. Spherical nodes: 2 − 1 − 1 = 0.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'shape', orb: '2p', cut: true, hide: true, locked: ['orb', 'cut'] },
      text: {
        de: 'Wie viele Knotenflächen hat das **3p**-Orbital **insgesamt** (kugelförmige und ebene zusammen)?',
        zh: '**3p** 轨道**总共**有几个节面（球形的和平面的加起来）？',
        en: 'How many nodes does the **3p** orbital have **in total** (spherical and planar together)?'
      },
      options: [
        { de: '2: eine Kugel und eine Ebene', zh: '2 个：一个球面和一个平面', en: '2: one sphere and one plane' },
        { de: '1: nur eine Ebene', zh: '1 个：只有一个平面', en: '1: only one plane' },
        { de: '3: zwei Kugeln und eine Ebene', zh: '3 个：两个球面和一个平面', en: '3: two spheres and one plane' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'shape', orb: '2p', cut: false, reset: true },
      text: {
        de: 'Überprüfe: Betrachte das **3p**-Orbital im Schnitt.',
        zh: '检验一下：用截面观察 **3p** 轨道。',
        en: 'Check: look at the **3p** orbital in the slice.'
      },
      goal: s => s.seen.includes('cut:3p'),
      done: {
        de: 'Jeder Lappen ist in einen inneren und einen äußeren Teil mit entgegengesetztem Vorzeichen geteilt: eine Knotenkugel (3 − 1 − 1 = 1) plus die Knotenebene (l = 1). Insgesamt hat jedes Orbital **n − 1** Knotenflächen: 3p hat 2.',
        zh: '每一瓣都分成符号相反的内外两部分：一个球形节面（3 − 1 − 1 = 1）加上一个节平面（l = 1）。每个轨道总共有 **n − 1** 个节面：3p 有 2 个。',
        en: 'Each lobe is split into an inner and an outer part of opposite sign: one nodal sphere (3 − 1 − 1 = 1) plus the nodal plane (l = 1). In total every orbital has **n − 1** nodes: 3p has 2.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'shape', orb: '3dz2', cut: true, locked: ['orb', 'cut'] },
      text: {
        de: 'Ab n = 3 gibt es **d-Orbitale** (l = 2) mit zwei winkelabhängigen Knotenflächen. Es gibt fünf d-Orbitale; vier davon sehen aus wie ein vierblättriges Kleeblatt mit zwei Knotenebenen.\n\nDas hier gezeigte **3d_z²** ist anders: zwei Lappen entlang der z-Achse und ein Ring um den Kern mit dem anderen Vorzeichen. Seine beiden Knotenflächen sind **Kegel** (ihr Mantel ist um 54,7° gegen die z-Achse geneigt). d-Orbitale sind wichtig für die Übergangsmetalle und ihre Komplexe.',
        zh: '从 n = 3 开始有 **d 轨道**（l = 2），它们有两个角向节面。d 轨道共有五个；其中四个看起来像四叶草，有两个节平面。\n\n这里显示的 **3d_z²** 与众不同：沿 z 轴的两瓣，以及环绕原子核、符号相反的一个环。它的两个节面是**圆锥面**（与 z 轴夹角 54.7°）。d 轨道对过渡金属及其配合物很重要。',
        en: 'From n = 3 on there are **d orbitals** (l = 2) with two angular nodes. There are five d orbitals; four of them look like a four-leaf clover with two nodal planes.\n\nThe **3d_z²** shown here is different: two lobes along the z-axis and a ring around the nucleus with the opposite sign. Its two nodes are **cones** (54.7° to the z-axis). d orbitals matter for transition metals and their complexes.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'shape', orb: '3dz2', cut: false, reset: true },
      text: {
        de: 'Betrachte das Kleeblatt-Orbital **3d_xz** im Schnitt. Wo liegen seine beiden Knotenebenen?',
        zh: '用截面观察四叶草形的 **3d_xz** 轨道。它的两个节平面在哪里？',
        en: 'Look at the clover-leaf orbital **3d_xz** in the slice. Where are its two nodal planes?'
      },
      goal: s => s.seen.includes('cut:3dxz'),
      done: {
        de: 'Vier Lappen zwischen den Achsen, abwechselnd blau und orange. Die Knotenebenen sind die x-y-Ebene (z = 0) und die y-z-Ebene (x = 0), denn ψ ist proportional zu x · z. Keine Knotenkugel: 3 − 2 − 1 = 0.',
        zh: '四个瓣位于坐标轴之间，蓝橙交替。节平面是 x-y 平面（z = 0）和 y-z 平面（x = 0），因为 ψ 与 x · z 成正比。没有球形节面：3 − 2 − 1 = 0。',
        en: 'Four lobes between the axes, alternately blue and orange. The nodal planes are the x-y plane (z = 0) and the y-z plane (x = 0), because ψ is proportional to x · z. No nodal sphere: 3 − 2 − 1 = 0.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bedeutet eine Knotenfläche?', zh: '节面是什么意思？', en: 'What does a node mean?' },
          options: [{ de: 'Dort ist die Aufenthaltswahrscheinlichkeit des Elektrons null.', zh: '电子在那里出现的概率为零。', en: 'The probability of finding the electron there is zero.' }, { de: 'Dort sitzt der Atomkern.', zh: '原子核位于那里。', en: 'The nucleus sits there.' }, { de: 'Dort ist das Elektron am häufigsten.', zh: '电子在那里出现得最频繁。', en: 'The electron is found there most often.' }],
          answer: 0,
          explain: { de: 'Auf einer Knotenfläche ist ψ = 0 und damit auch ψ² = 0.', zh: '在节面上 ψ = 0，因此 ψ² 也为 0。', en: 'On a node ψ = 0 and hence ψ² = 0 too.' }
        },
        {
          q: { de: 'Wie viele kugelförmige Knotenflächen hat das 4s-Orbital?', zh: '4s 轨道有几个球形节面？', en: 'How many spherical nodes does the 4s orbital have?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '0', zh: '0', en: '0' }],
          answer: 0,
          explain: { de: 'n − l − 1 = 4 − 0 − 1 = 3.', zh: 'n − l − 1 = 4 − 0 − 1 = 3。', en: 'n − l − 1 = 4 − 0 − 1 = 3.' }
        },
        {
          q: { de: 'Welches Orbital hat genau eine Knotenebene und keine Knotenkugel?', zh: '哪个轨道恰有一个节平面、没有球形节面？', en: 'Which orbital has exactly one nodal plane and no nodal sphere?' },
          options: [{ de: '2p', zh: '2p', en: '2p' }, { de: '2s', zh: '2s', en: '2s' }, { de: '3p', zh: '3p', en: '3p' }],
          answer: 0,
          explain: { de: '2p: l = 1 Ebene, 2 − 1 − 1 = 0 Kugeln. 2s hat eine Kugel und keine Ebene; 3p hat eine Ebene und eine Kugel.', zh: '2p：l = 1 个平面，2 − 1 − 1 = 0 个球面。2s 有一个球面、没有平面；3p 有一个平面和一个球面。', en: '2p: l = 1 plane, 2 − 1 − 1 = 0 spheres. 2s has one sphere and no plane; 3p has one plane and one sphere.' }
        },
        {
          q: { de: 'Wie viele Elektronen passen höchstens in ein einzelnes Orbital?', zh: '一个轨道最多能容纳几个电子？', en: 'At most how many electrons fit into a single orbital?' },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }, { de: '8', zh: '8', en: '8' }],
          answer: 0,
          explain: { de: 'Pauli-Prinzip: höchstens zwei Elektronen mit entgegengesetztem Spin.', zh: '泡利原理：最多两个自旋相反的电子。', en: 'Pauli principle: at most two electrons with opposite spin.' }
        }
      ]
    }
  ]
});
