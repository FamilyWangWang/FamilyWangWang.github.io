/* Q-D10 · Das Wasserstoffatom / 氢原子 / The hydrogen atom */
Lab.lesson({
  id: 'Q-D10',
  requires: [{ src: 'sims/qbox3d.js', module: true }],
  sim: () => Sims.qbox3d({ mode: 'hatom', hn: 1, hl: 0, orb: 's' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'hatom', hn: 1, hl: 0, orb: 's', locked: ['hn', 'hl', 'orb'] },
      text: {
        de: 'Im Wasserstoffatom ist das Elektron nicht von Wänden, sondern von der Anziehung des Protons eingesperrt – in drei Dimensionen. Die stehenden Wellen heißen [[orbital|Orbitale]]. Sie werden durch drei [[quantenzahl|Quantenzahlen]] beschrieben: Hauptquantenzahl n = 1, 2, 3, …, Nebenquantenzahl l = 0 … n − 1 (s, p, d) und die Orientierung.\n\nJeder Punkt der Wolke ist ein möglicher Messort des Elektrons, verteilt nach |ψ|². Rot: ψ > 0, blau: ψ < 0. Das Diagramm zeigt, wie wahrscheinlich das Elektron in einem bestimmten Abstand r vom Kern ist.',
        zh: '在氢原子中，电子不是被墙，而是被质子的吸引力约束——而且是在三维空间中。这些驻波叫做[[orbital|轨道]]。它们由三个[[quantenzahl|量子数]]描述：主量子数 n = 1, 2, 3, …，角量子数 l = 0 … n − 1（s、p、d）以及取向。\n\n云中每个点都是电子一个可能的测量位置，按 |ψ|² 分布。红色：ψ > 0，蓝色：ψ < 0。图表示电子出现在离核某一距离 r 处的可能性有多大。',
        en: 'In the hydrogen atom the electron is confined not by walls but by the attraction of the proton – in three dimensions. The standing waves are called [[orbital|orbitals]]. They are described by three [[quantenzahl|quantum numbers]]: principal quantum number n = 1, 2, 3, …, angular quantum number l = 0 … n − 1 (s, p, d) and the orientation.\n\nEvery point of the cloud is a possible place where the electron is measured, distributed according to |ψ|². Red: ψ > 0, blue: ψ < 0. The diagram shows how likely the electron is to be at a certain distance r from the nucleus.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'hatom', hn: 1, hl: 0, orb: 's', reset: true, locked: ['hl', 'orb'] },
      text: {
        de: 'Sieh dir die s-Orbitale 2s und 3s an (n = 2 und n = 3, l = 0).',
        zh: '查看 s 轨道 2s 和 3s（n = 2 和 n = 3，l = 0）。',
        en: 'Look at the s orbitals 2s and 3s (n = 2 and n = 3, l = 0).'
      },
      goal: s => s.seen.includes('h:2:0:s') && s.seen.includes('h:3:0:s'),
      done: {
        de: 'Alle s-Orbitale sind kugelsymmetrisch. 2s hat eine kugelförmige [[knotenflaeche|Knotenfläche]], 3s zwei – wie die Knoten im Kasten, nur als Kugelschalen. Mit n wächst das Atom, und die Energie E = −13,6 eV/n² steigt: −13,6 eV, −3,4 eV, −1,5 eV. Negativ heißt: Das Elektron ist gebunden.',
        zh: '所有 s 轨道都是球对称的。2s 有一个球形[[knotenflaeche|节面]]，3s 有两个——就像势阱中的节点，只不过变成了球壳。随着 n 增大，原子变大，能量 E = −13.6 eV/n² 升高：−13.6 eV、−3.4 eV、−1.5 eV。负值表示：电子是被束缚的。',
        en: 'All s orbitals are spherically symmetric. 2s has one spherical [[knotenflaeche|nodal surface]], 3s has two – like the nodes in the box, only as spherical shells. As n grows the atom gets larger and the energy E = −13.6 eV/n² rises: −13.6 eV, −3.4 eV, −1.5 eV. Negative means: the electron is bound.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'hatom', hn: 1, hl: 0, orb: 's', hide: true, locked: ['hn', 'hl', 'orb'] },
      text: {
        de: 'Im 1s-Zustand: In welchem Abstand vom Kern findet man das Elektron am häufigsten? Gemeint ist die radiale Wahrscheinlichkeit, also über eine dünne Kugelschale mit Radius r summiert.',
        zh: '在 1s 态中：在离核多远处最常发现电子？这里指径向概率，即对半径为 r 的薄球壳求和。',
        en: 'In the 1s state: at what distance from the nucleus is the electron found most often? This means the radial probability, i.e. summed over a thin spherical shell of radius r.'
      },
      options: [
        { de: 'bei r ≈ 0,053 nm (Bohr-Radius)', zh: '在 r ≈ 0.053 nm 处（玻尔半径）', en: 'at r ≈ 0.053 nm (Bohr radius)' },
        { de: 'direkt am Kern, r = 0', zh: '就在核处，r = 0', en: 'right at the nucleus, r = 0' },
        { de: 'bei r ≈ 0,21 nm', zh: '在 r ≈ 0.21 nm 处', en: 'at r ≈ 0.21 nm' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { mode: 'hatom', hn: 1, hl: 0, orb: 's', locked: ['hn', 'hl', 'orb'] },
      text: {
        de: 'Die Punktdichte (|ψ|²) ist zwar direkt am Kern am größten. Aber eine Kugelschale mit Radius r hat die Fläche 4πr²; nahe am Kern ist sie winzig. Das Produkt r² · |ψ|² hat sein Maximum beim **Bohr-Radius** a₀ = 0,053 nm (gestrichelte Linie). Genau dort lag in Bohrs altem Atommodell die Kreisbahn.',
        zh: '点的密度（|ψ|²）确实在核处最大。但半径为 r 的球壳面积为 4πr²；在靠近核的地方，这个面积极小。乘积 r² · |ψ|² 在**玻尔半径** a₀ = 0.053 nm 处最大（虚线）。玻尔旧原子模型中的圆形轨道恰好就在那里。',
        en: 'The density of points (|ψ|²) is indeed greatest right at the nucleus. But a spherical shell of radius r has the area 4πr²; close to the nucleus it is tiny. The product r² · |ψ|² peaks at the **Bohr radius** a₀ = 0.053 nm (dashed line). That is exactly where the circular orbit lay in Bohr\'s old atomic model.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'hatom', hn: 1, hl: 0, orb: 's', reset: true },
      text: {
        de: 'Stelle ein 2p-Orbital ein: n = 2, l = 1.',
        zh: '设定一个 2p 轨道：n = 2，l = 1。',
        en: 'Set a 2p orbital: n = 2, l = 1.'
      },
      goal: s => s.seen.some(x => /^h:2:1:/.test(x)),
      done: {
        de: 'Eine Hantel: Durch den Kern geht eine ebene Knotenfläche, auf der einen Seite ist ψ positiv, auf der anderen negativ. Es gibt drei 2p-Orbitale (p_x, p_y, p_z). Beachte die Energie: −3,4 eV, genau wie bei 2s. Beim Wasserstoffatom hängt die Energie nur von n ab.',
        zh: '像一个哑铃：一个平面节面穿过原子核，一侧 ψ 为正，另一侧为负。共有三个 2p 轨道（p_x、p_y、p_z）。注意能量：−3.4 eV，与 2s 完全相同。在氢原子中，能量只取决于 n。',
        en: 'A dumbbell: a planar nodal surface passes through the nucleus; on one side ψ is positive, on the other negative. There are three 2p orbitals (p_x, p_y, p_z). Note the energy: −3.4 eV, exactly as for 2s. In the hydrogen atom the energy depends only on n.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'hatom', hn: 2, hl: 1, orb: 'pz', reset: true },
      text: {
        de: 'Sieh dir ein 3d-Orbital an: n = 3, l = 2. Wähle verschiedene Orientierungen.',
        zh: '查看一个 3d 轨道：n = 3，l = 2。选择不同的取向。',
        en: 'Look at a 3d orbital: n = 3, l = 2. Choose different orientations.'
      },
      goal: s => s.seen.filter(x => /^h:3:2:/.test(x)).length >= 2,
      done: {
        de: 'Die fünf 3d-Orbitale haben je zwei Knotenflächen durch den Kern (Ebenen oder Kegel). Allgemein: n − l − 1 kugelförmige und l weitere Knotenflächen, zusammen n − 1. Der wahrscheinlichste Abstand ist 9 a₀ = 0,48 nm – neunmal so weit wie bei 1s.',
        zh: '五个 3d 轨道各有两个穿过原子核的节面（平面或锥面）。一般规律：n − l − 1 个球形节面加 l 个其他节面，共 n − 1 个。最概然距离为 9 a₀ = 0.48 nm——是 1s 的九倍。',
        en: 'The five 3d orbitals each have two nodal surfaces through the nucleus (planes or cones). In general: n − l − 1 spherical and l further nodal surfaces, n − 1 in total. The most probable distance is 9 a₀ = 0.48 nm – nine times as far as for 1s.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'hatom', hn: 3, hl: 2, orb: 'dxy', locked: ['hn', 'hl', 'orb'] },
      questions: [
        {
          q: { de: 'Wie viele Orbitale gibt es zur Hauptquantenzahl n = 3?', zh: '主量子数 n = 3 共有多少个轨道？', en: 'How many orbitals belong to the principal quantum number n = 3?' },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }],
          answer: 0,
          explain: { de: '1 (3s) + 3 (3p) + 5 (3d) = 9 = n². Mit den zwei Spinrichtungen passen 18 Elektronen hinein.', zh: '1（3s）+ 3（3p）+ 5（3d）= 9 = n²。考虑两种自旋方向，可容纳 18 个电子。', en: '1 (3s) + 3 (3p) + 5 (3d) = 9 = n². With the two spin directions, 18 electrons fit.' }
        },
        {
          q: { de: 'Wie viel Energie braucht man mindestens, um ein Wasserstoffatom im Grundzustand zu ionisieren?', zh: '使基态氢原子电离至少需要多少能量？', en: 'What is the minimum energy needed to ionise a hydrogen atom in the ground state?' },
          options: [{ de: '13,6 eV', zh: '13.6 eV', en: '13.6 eV' }, { de: '3,4 eV', zh: '3.4 eV', en: '3.4 eV' }, { de: '10,2 eV', zh: '10.2 eV', en: '10.2 eV' }],
          answer: 0,
          explain: { de: 'Von E₁ = −13,6 eV auf E = 0 (Elektron frei). 10,2 eV wäre der Übergang 1 → 2.', zh: '从 E₁ = −13.6 eV 到 E = 0（电子自由）。10.2 eV 是 1 → 2 跃迁所需的能量。', en: 'From E₁ = −13.6 eV to E = 0 (electron free). 10.2 eV would be the transition 1 → 2.' }
        },
        {
          q: { de: 'Wie viele Knotenflächen hat ein 3p-Orbital?', zh: '3p 轨道有多少个节面？', en: 'How many nodal surfaces does a 3p orbital have?' },
          options: [{ de: '2 (eine Kugel, eine Ebene)', zh: '2 个（一个球面，一个平面）', en: '2 (one sphere, one plane)' }, { de: '1', zh: '1 个', en: '1' }, { de: '3', zh: '3 个', en: '3' }],
          answer: 0,
          explain: { de: 'n − 1 = 2: davon n − l − 1 = 1 kugelförmig und l = 1 eben.', zh: 'n − 1 = 2：其中 n − l − 1 = 1 个是球形，l = 1 个是平面。', en: 'n − 1 = 2: of which n − l − 1 = 1 spherical and l = 1 planar.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'hatom', hn: 3, hl: 1, orb: 'pz' },
      text: {
        de: '**Zusammenfassung**\n\n• Die Orbitale des Wasserstoffatoms sind dreidimensionale stehende Wellen, beschrieben durch n, l und die Orientierung.\n• Energie E_n = −13,6 eV / n², beim Wasserstoff nur von n abhängig; zu n gibt es n² Orbitale.\n• n − 1 Knotenflächen: n − l − 1 Kugeln, l Ebenen bzw. Kegel.\n• Die radiale Wahrscheinlichkeit hat bei 1s ihr Maximum beim Bohr-Radius a₀ = 0,053 nm.',
        zh: '**小结**\n\n• 氢原子的轨道是三维驻波，由 n、l 和取向描述。\n• 能量 E_n = −13.6 eV / n²，对氢原子只与 n 有关；每个 n 有 n² 个轨道。\n• n − 1 个节面：n − l − 1 个球面，l 个平面或锥面。\n• 1s 的径向概率在玻尔半径 a₀ = 0.053 nm 处最大。',
        en: '**Summary**\n\n• The orbitals of the hydrogen atom are three-dimensional standing waves, described by n, l and the orientation.\n• Energy E_n = −13.6 eV / n², for hydrogen depending only on n; there are n² orbitals for each n.\n• n − 1 nodal surfaces: n − l − 1 spheres, l planes or cones.\n• The radial probability of 1s peaks at the Bohr radius a₀ = 0.053 nm.'
      }
    }
  ]
});
