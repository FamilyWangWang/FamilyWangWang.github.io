/* V-D05 · Lagebeziehungen und Abstände / 位置关系与距离 / Relative positions and distances */
const CASES = ['par', 'ident', 'cut', 'skew'];
Lab.lesson({
  id: 'V-D05',
  requires: ['sims/space.js', { src: 'sims/space3d.js', module: true }],
  sim: () => Sims.space3d({ mode: 'lines', h: 'cut', hs: ['cut'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'lines', h: 'cut', hs: ['cut'], dist: false, reset: true, locked: ['h', 'dist'] },
      text: {
        de: 'In einer Ebene liegen zwei Geraden entweder parallel (oder sogar aufeinander), oder sie schneiden sich. Im Raum ist das anders.\n\nDie rote Gerade g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) liegt waagrecht in der Höhe x₃ = 1. Die blaue Gerade h schneidet sie im Punkt S.',
        zh: '在同一个平面内，两条直线要么平行（甚至重合），要么相交。在空间中情况不一样。\n\n红色直线 g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) 水平地位于高度 x₃ = 1 处。蓝色直线 h 与它相交于点 S。',
        en: 'In a plane, two lines are either parallel (or even on top of each other) or they intersect. In space it is different.\n\nThe red line g: x⃗ = (0 | −2 | 1) + t · (1 | 1 | 0) lies horizontally at height x₃ = 1. The blue line h meets it at the point S.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Kann es im Raum zwei Geraden geben, die **nicht parallel** sind und sich **trotzdem nicht schneiden**?',
        zh: '空间中会不会有两条直线，它们**不平行**，却**也不相交**？',
        en: 'Can there be two lines in space that are **not parallel** and **still do not intersect**?'
      },
      options: [
        { de: 'Nein – wenn sie nicht parallel sind, treffen sie sich irgendwo.', zh: '不会——只要不平行，总会在某处相遇。', en: 'No – if they are not parallel, they meet somewhere.' },
        { de: 'Ja – zum Beispiel, wenn eine über der anderen „hinwegläuft“.', zh: '会——比如一条从另一条的上方“越过”。', en: 'Yes – for example when one runs “over” the other.' },
        { de: 'Nur, wenn eine von ihnen durch den Ursprung geht.', zh: '只有当其中一条经过原点时才会。', en: 'Only if one of them passes through the origin.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { hs: CASES, locked: ['dist'] },
      text: {
        de: 'Wähle nacheinander alle vier Lagen für h: parallel, identisch, schneidend und windschief. Drehe dabei die Ansicht.',
        zh: '依次为 h 选择全部四种位置：平行、重合、相交和异面。同时旋转视角看一看。',
        en: 'Choose all four positions for h in turn: parallel, identical, intersecting and skew. Turn the view as you go.'
      },
      goal: s => CASES.every(k => s.seen.includes('h|' + k)),
      done: {
        de: 'Im vierten Fall läuft h in der Höhe x₃ = 3 quer über g hinweg: Die Geraden sind nicht parallel und haben keinen gemeinsamen Punkt. Solche Geraden heißen [[windschief]] – das gibt es nur im Raum.',
        zh: '第四种情况中，h 在高度 x₃ = 3 处从 g 的上方横穿过去：两条直线不平行，也没有公共点。这样的直线叫做[[windschief]]直线——只有在空间中才有。',
        en: 'In the fourth case h runs across above g at height x₃ = 3: the lines are not parallel and have no common point. Such lines are called [[windschief]] – they only exist in space.'
      }
    },
    {
      type: 'explain',
      sim: { h: 'cut', locked: ['dist'] },
      text: {
        de: 'So entscheidet man rechnerisch:\n\n<ul><li>Sind die Richtungsvektoren Vielfache voneinander? Dann sind g und h parallel – oder identisch, wenn der Stützpunkt von h auf g liegt.</li><li>Sonst setzt man die Gleichungen gleich. Für h: (1 | −1 | 3) + s · (0 | 0 | −1):</li></ul><span class="formula">t = 1, t − 2 = −1, 1 = 3 − s → t = 1, s = 2</span>\n\nAlle drei Gleichungen passen zusammen: Schnittpunkt S(1 | −1 | 1). Beim windschiefen h: (2 | 0 | 3) + s · (1 | −1 | 0) führt die dritte Zeile auf 1 = 3 – ein Widerspruch, also kein gemeinsamer Punkt.',
        zh: '用计算来判断：\n\n<ul><li>方向向量互为倍数吗？如果是，g 和 h 平行——或者，如果 h 上的定点也在 g 上，就是重合。</li><li>否则把两个方程画等号。对 h: (1 | −1 | 3) + s · (0 | 0 | −1)：</li></ul><span class="formula">t = 1，t − 2 = −1，1 = 3 − s → t = 1，s = 2</span>\n\n三个方程都满足：交点 S(1 | −1 | 1)。对于异面的 h: (2 | 0 | 3) + s · (1 | −1 | 0)，第三行得到 1 = 3——矛盾，所以没有公共点。',
        en: 'How to decide by calculation:\n\n<ul><li>Are the direction vectors multiples of each other? Then g and h are parallel – or identical if the support point of h lies on g.</li><li>Otherwise set the equations equal. For h: (1 | −1 | 3) + s · (0 | 0 | −1):</li></ul><span class="formula">t = 1, t − 2 = −1, 1 = 3 − s → t = 1, s = 2</span>\n\nAll three equations fit together: point of intersection S(1 | −1 | 1). For the skew h: (2 | 0 | 3) + s · (1 | −1 | 0) the third line leads to 1 = 3 – a contradiction, so there is no common point.'
      }
    },
    {
      type: 'task',
      sim: { hs: CASES, locked: [] },
      text: {
        de: 'Schalte „kürzeste Verbindung zeigen“ ein und sieh dir die Abstände beim windschiefen und beim parallelen Fall an.',
        zh: '打开“显示最短连线”，看看异面和平行两种情况下的距离。',
        en: 'Switch on “Show shortest connection” and look at the distances in the skew and in the parallel case.'
      },
      goal: s => s.seen.includes('dist|skew') && s.seen.includes('dist|par'),
      done: {
        de: 'Windschief: g liegt in der Höhe 1, h in der Höhe 3, beide waagrecht – die kürzeste Verbindung ist senkrecht und genau 2 lang. Parallel: Der Abstand ist überall gleich, hier 3/√2 ≈ 2,12. Die kürzeste Verbindung steht immer auf **beiden** Geraden senkrecht.',
        zh: '异面：g 在高度 1 处，h 在高度 3 处，两条都是水平的——最短连线是竖直的，长度正好是 2。平行：距离处处相等，这里是 3/√2 ≈ 2.12。最短连线总是与**两条**直线都垂直。',
        en: 'Skew: g lies at height 1, h at height 3, both horizontal – the shortest connection is vertical and exactly 2 long. Parallel: the distance is the same everywhere, here 3/√2 ≈ 2.12. The shortest connection is always perpendicular to **both** lines.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'g hat den Richtungsvektor (1 | 2 | 0), h hat (−2 | −4 | 0), und der Stützpunkt von h liegt nicht auf g. Wie liegen g und h?', zh: 'g 的方向向量是 (1 | 2 | 0)，h 的是 (−2 | −4 | 0)，h 的定点不在 g 上。g 和 h 是什么位置关系？', en: 'g has direction vector (1 | 2 | 0), h has (−2 | −4 | 0), and the support point of h does not lie on g. How are g and h placed?' },
          options: [{ de: 'parallel', zh: '平行', en: 'parallel' }, { de: 'schneidend', zh: '相交', en: 'intersecting' }, { de: 'windschief', zh: '异面', en: 'skew' }],
          answer: 0,
          explain: { de: '(−2 | −4 | 0) = −2 · (1 | 2 | 0): gleiche Richtung, kein gemeinsamer Punkt.', zh: '(−2 | −4 | 0) = −2 · (1 | 2 | 0)：方向相同，没有公共点。', en: '(−2 | −4 | 0) = −2 · (1 | 2 | 0): same direction, no common point.' }
        },
        {
          q: { de: 'Auf g ist x₃ immer 0, auf h immer 5, und ihre Richtungen sind nicht parallel. Wie liegen sie?', zh: 'g 上 x₃ 总是 0，h 上总是 5，方向不平行。它们是什么位置关系？', en: 'On g, x₃ is always 0, on h always 5, and their directions are not parallel. How are they placed?' },
          options: [{ de: 'schneidend', zh: '相交', en: 'intersecting' }, { de: 'windschief', zh: '异面', en: 'skew' }, { de: 'identisch', zh: '重合', en: 'identical' }],
          answer: 1,
          explain: { de: 'Kein Punkt kann gleichzeitig x₃ = 0 und x₃ = 5 haben, und parallel sind sie nicht. Ihr Abstand ist 5.', zh: '没有哪个点能同时满足 x₃ = 0 和 x₃ = 5，而它们又不平行。它们的距离是 5。', en: 'No point can have x₃ = 0 and x₃ = 5 at the same time, and they are not parallel. Their distance is 5.' }
        },
        {
          q: { de: 'Wie viele gemeinsame Punkte können zwei verschiedene Geraden höchstens haben?', zh: '两条不同的直线最多能有几个公共点？', en: 'At most how many common points can two different lines have?' },
          options: [{ de: 'zwei', zh: '两个', en: 'two' }, { de: 'unendlich viele', zh: '无穷多个', en: 'infinitely many' }, { de: 'einen', zh: '一个', en: 'one' }],
          answer: 2,
          explain: { de: 'Zwei gemeinsame Punkte legen eine Gerade schon fest – dann wären g und h gleich. Unendlich viele hat nur der identische Fall.', zh: '两个公共点就已经确定了一条直线——那 g 和 h 就是同一条了。只有重合的情况才有无穷多个公共点。', en: 'Two common points already fix a line – then g and h would be the same. Only the identical case has infinitely many.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { h: 'skew', hs: CASES, dist: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Zwei Geraden im Raum sind identisch, parallel, schneidend oder [[windschief]].</li><li>Richtungsvektoren Vielfache → parallel oder identisch (Punktprobe).</li><li>Sonst gleichsetzen: eine Lösung → Schnittpunkt; Widerspruch → windschief.</li><li>Die kürzeste Verbindung windschiefer oder paralleler Geraden steht auf beiden senkrecht; ihre Länge ist der Abstand.</li></ul>',
        zh: '**小结**\n\n<ul><li>空间中的两条直线可以重合、平行、相交或[[windschief]]。</li><li>方向向量互为倍数 → 平行或重合（点的检验）。</li><li>否则画等号：有解 → 交点；矛盾 → 异面。</li><li>异面或平行直线的最短连线与两条直线都垂直；它的长度就是距离。</li></ul>',
        en: '**Summary**\n\n<ul><li>Two lines in space are identical, parallel, intersecting or [[windschief]].</li><li>Direction vectors multiples → parallel or identical (point test).</li><li>Otherwise set equal: a solution → point of intersection; contradiction → skew.</li><li>The shortest connection of skew or parallel lines is perpendicular to both; its length is the distance.</li></ul>'
      }
    }
  ]
});
