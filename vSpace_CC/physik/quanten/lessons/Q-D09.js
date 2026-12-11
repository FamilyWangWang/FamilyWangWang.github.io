/* Q-D09 · Der zweidimensionale Kasten / 二维势阱 / The two-dimensional box */
Lab.lesson({
  id: 'Q-D09',
  requires: [{ src: 'sims/qbox3d.js', module: true }],
  sim: () => Sims.qbox3d({ mode: 'box2', b: 1, nx: 1, ny: 1, prob: false }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'box2', b: 1, nx: 1, ny: 1, prob: false, locked: ['b', 'nx', 'ny', 'prob'] },
      text: {
        de: 'Jetzt ist das Elektron in einer quadratischen Fläche von 1 nm × 1 nm eingesperrt, wie in einem flachen Quantenpunkt. Die Wellenfunktion muss am ganzen Rand null sein. Sie ist ein Produkt aus zwei stehenden Wellen:\n\nψ = sin(n_x π x/a) · sin(n_y π y/b)\n\nEs gibt jetzt zwei [[quantenzahl|Quantenzahlen]] n_x und n_y, und\n\nE = 0,376 eV · (n_x²/a² + n_y²/b²)  (a, b in nm).\n\nDie Fläche zeigt ψ: blau positiv, rot negativ.',
        zh: '现在电子被关在 1 nm × 1 nm 的正方形区域里，就像在一个扁平的量子点中。波函数在整个边界上必须为零。它是两个驻波的乘积：\n\nψ = sin(n_x π x/a) · sin(n_y π y/b)\n\n现在有两个[[quantenzahl|量子数]] n_x 和 n_y，且\n\nE = 0.376 eV · (n_x²/a² + n_y²/b²)（a、b 以 nm 计）。\n\n曲面表示 ψ：蓝色为正，红色为负。',
        en: 'Now the electron is trapped in a square area of 1 nm × 1 nm, as in a flat quantum dot. The wave function must be zero along the whole edge. It is a product of two standing waves:\n\nψ = sin(n_x π x/a) · sin(n_y π y/b)\n\nThere are now two [[quantenzahl|quantum numbers]] n_x and n_y, and\n\nE = 0.376 eV · (n_x²/a² + n_y²/b²)  (a, b in nm).\n\nThe surface shows ψ: blue positive, red negative.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'box2', b: 1, nx: 1, ny: 1, prob: false, reset: true, locked: ['b', 'ny', 'prob'] },
      text: {
        de: 'Stelle den Zustand (n_x, n_y) = (2, 1) ein.',
        zh: '设定状态 (n_x, n_y) = (2, 1)。',
        en: 'Set the state (n_x, n_y) = (2, 1).'
      },
      goal: s => s.seen.includes('q:1:2:1'),
      done: {
        de: 'Eine Knotenlinie teilt das Quadrat in eine positive und eine negative Hälfte. Die Energie steigt von 0,75 eV auf 1,88 eV.',
        zh: '一条节线把正方形分成正、负两半。能量从 0.75 eV 升到 1.88 eV。',
        en: 'A nodal line divides the square into a positive and a negative half. The energy rises from 0.75 eV to 1.88 eV.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'box2', b: 1, nx: 2, ny: 1, prob: false, hide: true, locked: ['b', 'nx', 'ny', 'prob'] },
      text: {
        de: 'Welche Energie hat im Quadrat der Zustand (1, 2) im Vergleich zu (2, 1)?',
        zh: '在正方形中，状态 (1, 2) 的能量与 (2, 1) 相比如何？',
        en: 'In the square, what is the energy of the state (1, 2) compared with (2, 1)?'
      },
      options: [
        { de: 'genau gleich', zh: '完全相同', en: 'exactly the same' },
        { de: 'größer', zh: '更大', en: 'larger' },
        { de: 'kleiner', zh: '更小', en: 'smaller' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'box2', b: 1, nx: 2, ny: 1, prob: false, reset: true, locked: ['b', 'prob'] },
      text: {
        de: 'Prüfe es: Stelle (1, 2) ein.',
        zh: '验证：设定 (1, 2)。',
        en: 'Check it: set (1, 2).'
      },
      goal: s => s.seen.includes('q:1:1:2'),
      done: {
        de: 'Wieder 1,88 eV, die Knotenlinie ist nur um 90° gedreht. Verschiedene Zustände mit gleicher Energie heißen **entartet**. Die Entartung kommt von der Symmetrie des Quadrats.',
        zh: '又是 1.88 eV，节线只是旋转了 90°。能量相同的不同状态叫做**简并**态。简并来自正方形的对称性。',
        en: 'Again 1.88 eV, the nodal line is just rotated by 90°. Different states with the same energy are called **degenerate**. The degeneracy comes from the symmetry of the square.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'box2', b: 1.5, nx: 1, ny: 1, prob: false, hide: true, locked: ['b', 'nx', 'ny', 'prob'] },
      text: {
        de: 'Jetzt wird der Kasten zu einem Rechteck gestreckt: a = 1 nm, b = 1,5 nm. Welcher Zustand hat nun die kleinere Energie?',
        zh: '现在把势阱拉长成长方形：a = 1 nm，b = 1.5 nm。哪个状态的能量更小？',
        en: 'Now the box is stretched into a rectangle: a = 1 nm, b = 1.5 nm. Which state now has the lower energy?'
      },
      options: [
        { de: '(1, 2): die Knotenlinie quer zur langen Seite', zh: '(1, 2)：节线横穿长边', en: '(1, 2): the nodal line across the long side' },
        { de: '(2, 1): die Knotenlinie quer zur kurzen Seite', zh: '(2, 1)：节线横穿短边', en: '(2, 1): the nodal line across the short side' },
        { de: 'Beide haben weiterhin dieselbe Energie.', zh: '两者能量仍然相同。', en: 'Both still have the same energy.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'box2', b: 1, nx: 1, ny: 1, prob: false, reset: true, locked: ['prob'] },
      text: {
        de: 'Prüfe es: Wähle b = 1,5 nm und vergleiche (2, 1) mit (1, 2).',
        zh: '验证：选择 b = 1.5 nm，比较 (2, 1) 与 (1, 2)。',
        en: 'Check it: choose b = 1.5 nm and compare (2, 1) with (1, 2).'
      },
      goal: s => s.seen.includes('q:1.5:2:1') && s.seen.includes('q:1.5:1:2'),
      done: {
        de: '(1, 2): 1,04 eV, (2, 1): 1,67 eV. Im Rechteck ist die Entartung aufgehoben: Die Welle hat in der langen Richtung mehr Platz, dort kostet ein zusätzlicher Knoten weniger Energie.',
        zh: '(1, 2)：1.04 eV，(2, 1)：1.67 eV。在长方形中简并被解除：波在长方向上有更多空间，在那里多一个节点所需的能量更少。',
        en: '(1, 2): 1.04 eV, (2, 1): 1.67 eV. In the rectangle the degeneracy is lifted: the wave has more room in the long direction, so an extra node costs less energy there.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'box2', b: 1, nx: 1, ny: 1, prob: false, reset: true, locked: ['b'] },
      text: {
        de: 'Stelle im Quadrat (2, 2) ein und schalte die Aufenthaltswahrscheinlichkeit |ψ|² ein.',
        zh: '在正方形中设定 (2, 2)，并打开概率密度 |ψ|²。',
        en: 'In the square set (2, 2) and switch on the probability density |ψ|².'
      },
      goal: s => s.seen.includes('p:1:2:2'),
      done: {
        de: 'ψ wechselt wie ein Schachbrett zwischen + und −; |ψ|² hat vier gleich hohe Hügel und ist überall ≥ 0. Auf den beiden Knotenlinien wird das Elektron nie gefunden.',
        zh: 'ψ 像棋盘一样在 + 和 − 之间交替；|ψ|² 有四个一样高的“小山”，且处处 ≥ 0。在两条节线上永远找不到电子。',
        en: 'ψ alternates between + and − like a chessboard; |ψ|² has four equally high hills and is ≥ 0 everywhere. The electron is never found on the two nodal lines.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'box2', b: 1, nx: 3, ny: 2, prob: false, locked: ['b', 'nx', 'ny', 'prob'] },
      questions: [
        {
          q: { de: 'Wie viele Knotenlinien hat der Zustand (3, 2)?', zh: '状态 (3, 2) 有多少条节线？', en: 'How many nodal lines does the state (3, 2) have?' },
          options: [{ de: '3 (2 senkrechte, 1 waagerechte)', zh: '3 条（2 条竖直，1 条水平）', en: '3 (2 vertical, 1 horizontal)' }, { de: '5', zh: '5 条', en: '5' }, { de: '6', zh: '6 条', en: '6' }],
          answer: 0,
          explain: { de: 'In jeder Richtung n − 1 Knoten: (3 − 1) + (2 − 1) = 3.', zh: '每个方向有 n − 1 个节点：(3 − 1) + (2 − 1) = 3。', en: 'n − 1 nodes in each direction: (3 − 1) + (2 − 1) = 3.' }
        },
        {
          q: { de: 'Welche Energie hat der Zustand (3, 3) im Quadrat mit 1 nm Seitenlänge?', zh: '边长 1 nm 的正方形中，状态 (3, 3) 的能量是多少？', en: 'What is the energy of the state (3, 3) in the square of side 1 nm?' },
          options: [{ de: '6,77 eV', zh: '6.77 eV', en: '6.77 eV' }, { de: '3,38 eV', zh: '3.38 eV', en: '3.38 eV' }, { de: '2,26 eV', zh: '2.26 eV', en: '2.26 eV' }],
          answer: 0,
          explain: { de: '0,376 eV · (9 + 9) = 6,77 eV.', zh: '0.376 eV × (9 + 9) = 6.77 eV。', en: '0.376 eV · (9 + 9) = 6.77 eV.' }
        },
        {
          q: { de: 'Quantenpunkte (winzige Halbleiterkristalle) leuchten je nach Größe in verschiedenen Farben. Welche leuchten blau?', zh: '量子点（极小的半导体晶体）的发光颜色取决于大小。哪些发蓝光？', en: 'Quantum dots (tiny semiconductor crystals) glow in different colours depending on their size. Which ones glow blue?' },
          options: [{ de: 'die kleinsten', zh: '最小的', en: 'the smallest' }, { de: 'die größten', zh: '最大的', en: 'the largest' }, { de: 'Die Farbe hängt nicht von der Größe ab.', zh: '颜色与大小无关。', en: 'The colour does not depend on the size.' }],
          answer: 0,
          explain: { de: 'Kleinerer Kasten → größere Niveauabstände (∝ 1/L²) → energiereichere, also blauere Photonen.', zh: '势阱越小 → 能级间距越大（∝ 1/L²）→ 光子能量越高，即越蓝。', en: 'Smaller box → larger level spacing (∝ 1/L²) → more energetic, i.e. bluer photons.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'box2', b: 1, nx: 2, ny: 3, prob: true },
      text: {
        de: '**Zusammenfassung**\n\n• Im 2D-Kasten bestimmen zwei Quantenzahlen den Zustand: E = 0,376 eV · (n_x²/a² + n_y²/b²).\n• Die Wellenfunktion hat (n_x − 1) + (n_y − 1) Knotenlinien.\n• Symmetrie führt zu **Entartung**: Im Quadrat haben (1, 2) und (2, 1) dieselbe Energie. Bricht man die Symmetrie, spalten die Niveaus auf.\n• Im dreidimensionalen Atom gibt es entsprechend drei Quantenzahlen.',
        zh: '**小结**\n\n• 在二维势阱中，状态由两个量子数决定：E = 0.376 eV · (n_x²/a² + n_y²/b²)。\n• 波函数有 (n_x − 1) + (n_y − 1) 条节线。\n• 对称性导致**简并**：在正方形中 (1, 2) 与 (2, 1) 能量相同。破坏对称性，能级就会分裂。\n• 在三维的原子中相应有三个量子数。',
        en: '**Summary**\n\n• In the 2D box two quantum numbers define the state: E = 0.376 eV · (n_x²/a² + n_y²/b²).\n• The wave function has (n_x − 1) + (n_y − 1) nodal lines.\n• Symmetry leads to **degeneracy**: in the square (1, 2) and (2, 1) have the same energy. Breaking the symmetry splits the levels.\n• In the three-dimensional atom there are correspondingly three quantum numbers.'
      }
    }
  ]
});
