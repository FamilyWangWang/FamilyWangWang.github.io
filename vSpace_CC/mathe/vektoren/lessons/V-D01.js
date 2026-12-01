/* V-D01 · Vektoren als Verschiebungen / 向量：平移 / Vectors as translations */
const LOCK_ALL = ['v1', 'v2', 'v3'];
const TRI = [[1, -1, 0], [3, -1, 0], [1, 1, 0]];
Lab.lesson({
  id: 'V-D01',
  requires: ['sims/coords.js', { src: 'sims/coords3d.js', module: true }],
  sim: () => Sims.coords3d({ mode: 'vec', shape: TRI, names: ['A', 'B', 'C'], v: [2, 1, 1] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'vec', shape: TRI, names: ['A', 'B', 'C'], target: null, v: [2, 1, 1], reset: true, locked: LOCK_ALL },
      text: {
        de: 'Das rote Dreieck ABC wird verschoben: Jeder Punkt geht 2 Schritte in x₁-Richtung, 1 Schritt in x₂-Richtung und 1 Schritt nach oben. Das violette Dreieck A′B′C′ ist das Bild.\n\nAlle drei Pfeile sind gleich lang, parallel und zeigen in dieselbe Richtung. Eine solche [[verschiebung]] beschreibt man mit einem einzigen [[vektor]]; man schreibt seine drei Koordinaten untereinander:\n\n<span class="formula">v⃗ = <span class="colvec"><span class="colvec-body"><span>2</span><span>1</span><span>1</span></span></span></span>',
        zh: '红色三角形 ABC 被平移了：每个点沿 x₁ 方向走 2 步，沿 x₂ 方向走 1 步，再向上走 1 步。紫色三角形 A′B′C′ 是它的像。\n\n三个箭头一样长、互相平行、指向同一个方向。这样的[[verschiebung]]可以用一个[[vektor]]来描述；把它的三个坐标竖着写：\n\n<span class="formula">v⃗ = <span class="colvec"><span class="colvec-body"><span>2</span><span>1</span><span>1</span></span></span></span>',
        en: 'The red triangle ABC is moved: every point goes 2 steps in the x₁-direction, 1 step in the x₂-direction and 1 step up. The violet triangle A′B′C′ is the image.\n\nAll three arrows have the same length, are parallel and point the same way. Such a [[verschiebung]] is described by a single [[vektor]]; its three coordinates are written one below the other:\n\n<span class="formula">v⃗ = <span class="colvec"><span class="colvec-body"><span>2</span><span>1</span><span>1</span></span></span></span>'
      }
    },
    {
      type: 'task',
      sim: { v: [0, 0, 0], target: [[-1, 1, 2], [1, 1, 2], [-1, 3, 2]], locked: [] },
      text: {
        de: 'Das blaue Dreieck ist das Ziel. Stelle den Vektor v⃗ mit den drei Reglern so ein, dass das Bild genau auf dem blauen Dreieck liegt.',
        zh: '蓝色三角形是目标。用三个调节器设定向量 v⃗，使像正好落在蓝色三角形上。',
        en: 'The blue triangle is the target. Use the three controls to set the vector v⃗ so that the image lies exactly on the blue triangle.'
      },
      goal: s => s.seen.includes('onTarget|-1,1,2;1,1,2;-1,3,2'),
      done: {
        de: 'v⃗ = (−2 | 2 | 2): 2 Schritte nach hinten (gegen die x₁-Richtung), 2 nach rechts, 2 nach oben. Ein Vektor ist also keine bestimmte Strecke, sondern eine Anweisung „so weit in diese Richtung“ – sie gilt für jeden Punkt gleich.',
        zh: 'v⃗ = (−2 | 2 | 2)：向后（逆着 x₁ 方向）2 步，向右 2 步，向上 2 步。所以向量不是某一条具体的线段，而是一条指令：“朝这个方向走这么远”——对每个点都一样。',
        en: 'v⃗ = (−2 | 2 | 2): 2 steps back (against the x₁-direction), 2 to the right, 2 up. So a vector is not one particular segment but an instruction “this far in this direction” – the same for every point.'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Der Punkt A(1 | 0 | 0) wird um v⃗ = (2 | −1 | 3) verschoben. Wo landet er?',
        zh: '点 A(1 | 0 | 0) 按 v⃗ = (2 | −1 | 3) 平移。它落在哪里？',
        en: 'The point A(1 | 0 | 0) is moved by v⃗ = (2 | −1 | 3). Where does it land?'
      },
      options: [
        { de: 'A′(3 | −1 | 3)', zh: 'A′(3 | −1 | 3)', en: 'A′(3 | −1 | 3)' },
        { de: 'A′(2 | −1 | 3)', zh: 'A′(2 | −1 | 3)', en: 'A′(2 | −1 | 3)' },
        { de: 'A′(−1 | 1 | −3)', zh: 'A′(−1 | 1 | −3)', en: 'A′(−1 | 1 | −3)' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      text: {
        de: 'Man addiert die Koordinaten einzeln: (1 + 2 | 0 + (−1) | 0 + 3) = (3 | −1 | 3). Kurz: **Bildpunkt = Punkt + Vektor.**',
        zh: '把坐标逐个相加：(1 + 2 | 0 + (−1) | 0 + 3) = (3 | −1 | 3)。简单地说：**像点 = 点 + 向量。**',
        en: 'You add the coordinates one by one: (1 + 2 | 0 + (−1) | 0 + 3) = (3 | −1 | 3). In short: **image point = point + vector.**'
      }
    },
    {
      type: 'task',
      sim: { shape: [[1, 1, 0]], names: ['A'], target: [[3, 2, 2]], v: [0, 0, 0], locked: [] },
      text: {
        de: 'Jetzt umgekehrt: Gegeben sind A(1 | 1 | 0) und B(3 | 2 | 2) (blau). Finde den Vektor, der A genau nach B verschiebt.',
        zh: '现在反过来：已知 A(1 | 1 | 0) 和 B(3 | 2 | 2)（蓝色）。找出把 A 正好平移到 B 的向量。',
        en: 'Now the other way round: A(1 | 1 | 0) and B(3 | 2 | 2) (blue) are given. Find the vector that moves A exactly to B.'
      },
      goal: s => s.seen.includes('onTarget|3,2,2'),
      done: {
        de: 'Der Vektor von A nach B heißt AB⃗. Man bekommt ihn, indem man die Koordinaten von A von denen von B abzieht:\n\n<span class="formula">AB⃗ = (3 − 1 | 2 − 1 | 2 − 0) = (2 | 1 | 2)</span>\n\n**Spitze minus Fuß.** Seine Länge ist der Abstand von A und B: √(2² + 1² + 2²) = √9 = 3.',
        zh: '从 A 到 B 的向量记作 AB⃗。用 B 的坐标减去 A 的坐标就得到它：\n\n<span class="formula">AB⃗ = (3 − 1 | 2 − 1 | 2 − 0) = (2 | 1 | 2)</span>\n\n**终点减起点。** 它的长度就是 A 和 B 之间的距离：√(2² + 1² + 2²) = √9 = 3。',
        en: 'The vector from A to B is called AB⃗. You get it by subtracting the coordinates of A from those of B:\n\n<span class="formula">AB⃗ = (3 − 1 | 2 − 1 | 2 − 0) = (2 | 1 | 2)</span>\n\n**Tip minus tail.** Its length is the distance between A and B: √(2² + 1² + 2²) = √9 = 3.'
      }
    },
    {
      type: 'explain',
      sim: { shape: [[0, 0, 0]], names: ['O'], imgNames: ['P'], target: null, v: [2, 3, 3], locked: [] },
      text: {
        de: 'Ein besonderer Vektor: Der Pfeil vom [[ursprung]] O zu einem Punkt P heißt [[ortsvektor]] von P. Weil O(0 | 0 | 0) ist, hat er genau die Koordinaten von P. Hier zeigt OP⃗ = (2 | 3 | 3) auf P(2 | 3 | 3).',
        zh: '一个特殊的向量：从[[ursprung]] O 指向点 P 的箭头叫做 P 的[[ortsvektor]]。因为 O 是 (0 | 0 | 0)，它的坐标正好就是 P 的坐标。这里 OP⃗ = (2 | 3 | 3) 指向 P(2 | 3 | 3)。',
        en: 'A special vector: the arrow from the [[ursprung]] O to a point P is called the [[ortsvektor]] of P. Because O is (0 | 0 | 0), it has exactly the coordinates of P. Here OP⃗ = (2 | 3 | 3) points to P(2 | 3 | 3).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'A(2 | 0 | 1), B(5 | 4 | 1). Wie lautet AB⃗?', zh: 'A(2 | 0 | 1)，B(5 | 4 | 1)。AB⃗ 是什么？', en: 'A(2 | 0 | 1), B(5 | 4 | 1). What is AB⃗?' },
          options: [{ de: '(7 | 4 | 2)', zh: '(7 | 4 | 2)', en: '(7 | 4 | 2)' }, { de: '(−3 | −4 | 0)', zh: '(−3 | −4 | 0)', en: '(−3 | −4 | 0)' }, { de: '(3 | 4 | 0)', zh: '(3 | 4 | 0)', en: '(3 | 4 | 0)' }],
          answer: 2,
          explain: { de: 'Spitze minus Fuß: (5 − 2 | 4 − 0 | 1 − 1) = (3 | 4 | 0). (−3 | −4 | 0) wäre BA⃗.', zh: '终点减起点：(5 − 2 | 4 − 0 | 1 − 1) = (3 | 4 | 0)。(−3 | −4 | 0) 是 BA⃗。', en: 'Tip minus tail: (5 − 2 | 4 − 0 | 1 − 1) = (3 | 4 | 0). (−3 | −4 | 0) would be BA⃗.' }
        },
        {
          q: { de: 'Wie lang ist der Vektor (3 | 4 | 0)?', zh: '向量 (3 | 4 | 0) 有多长？', en: 'How long is the vector (3 | 4 | 0)?' },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '7', zh: '7', en: '7' }, { de: '25', zh: '25', en: '25' }],
          answer: 0,
          explain: { de: '√(9 + 16 + 0) = √25 = 5.', zh: '√(9 + 16 + 0) = √25 = 5。', en: '√(9 + 16 + 0) = √25 = 5.' }
        },
        {
          q: { de: 'Man verschiebt eine Figur um v⃗ und danach um −v⃗ (alle Koordinaten mit umgekehrtem Vorzeichen). Wo liegt sie dann?', zh: '把一个图形先按 v⃗ 平移，再按 −v⃗（所有坐标变号）平移。它最后在哪里？', en: 'You move a figure by v⃗ and then by −v⃗ (all coordinates with the opposite sign). Where is it then?' },
          options: [{ de: 'doppelt so weit weg wie nach dem ersten Schritt', zh: '离原位置是第一步之后的两倍远', en: 'twice as far away as after the first step' }, { de: 'wieder genau an der alten Stelle', zh: '又正好回到原来的位置', en: 'exactly back where it started' }, { de: 'gespiegelt am Ursprung', zh: '关于原点对称的位置', en: 'reflected in the origin' }],
          answer: 1,
          explain: { de: 'v⃗ + (−v⃗) = (0 | 0 | 0): Die beiden Verschiebungen heben sich auf.', zh: 'v⃗ + (−v⃗) = (0 | 0 | 0)：两次平移互相抵消。', en: 'v⃗ + (−v⃗) = (0 | 0 | 0): the two translations cancel out.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { shape: TRI, names: ['A', 'B', 'C'], imgNames: null, target: null, v: [2, 1, 1], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[vektor]] beschreibt eine [[verschiebung]]: dieselbe Richtung und Länge für alle Punkte; man schreibt seine Koordinaten untereinander.</li><li>Bildpunkt = Punkt + Vektor (koordinatenweise addieren).</li><li>Vektor von A nach B: AB⃗ = B − A („Spitze minus Fuß“).</li><li>[[ortsvektor]] von P: OP⃗ hat die Koordinaten von P.</li><li>Länge: |v⃗| = √(v₁² + v₂² + v₃²).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[vektor]]描述一次[[verschiebung]]：所有点的方向和距离都相同；把它的坐标竖着写。</li><li>像点 = 点 + 向量（坐标逐个相加）。</li><li>从 A 到 B 的向量：AB⃗ = B − A（“终点减起点”）。</li><li>P 的[[ortsvektor]]：OP⃗ 的坐标就是 P 的坐标。</li><li>长度：|v⃗| = √(v₁² + v₂² + v₃²)。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[vektor]] describes a [[verschiebung]]: the same direction and length for all points; its coordinates are written as a column.</li><li>Image point = point + vector (add coordinate by coordinate).</li><li>Vector from A to B: AB⃗ = B − A (“tip minus tail”).</li><li>[[ortsvektor]] of P: OP⃗ has the coordinates of P.</li><li>Length: |v⃗| = √(v₁² + v₂² + v₃²).</li></ul>'
      }
    }
  ]
});
