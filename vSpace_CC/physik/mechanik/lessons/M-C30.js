/* M-C30 · Eine schiefe Platte verrät g / 一块不规则的板测出 g / An irregular plate reveals g */
Lab.lesson({
  id: 'M-C30',
  requires: [{ src: 'sims/platte3d.js', module: true }],
  sim: () => Sims.platte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lot', loch: 'A', linie: false, nadel: 0, reset: true, locked: ['linie', 'nadel', 'd', 'n', 'achse'] },
      text: {
        de: 'Diese Platte hat keine Symmetrie. Trotzdem gibt es genau einen Punkt, in dem man sie unterstützen kann, ohne dass sie kippt: den **Schwerpunkt**.\n\nHängt sie frei an einem Loch, dreht sie sich, bis der Schwerpunkt genau **unter** dem Loch liegt. Hänge sie an A, B und C auf.',
        zh: '这块板没有对称性。但仍然只有一个点，从那里支撑它不会翻倒：**重心**。\n\n把它自由地挂在一个孔上，它会转动，直到重心正好在孔的**正下方**。试着挂在 A、B、C 上。',
        en: 'This plate has no symmetry. Still there is exactly one point at which it can be supported without tipping: the **centre of gravity**.\n\nIf it hangs freely from a hole, it turns until the centre of gravity lies exactly **below** the hole. Hang it from A, B and C.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lot', loch: 'A', linie: false, nadel: 0, reset: true, locked: ['nadel', 'd', 'n', 'achse'] },
      text: {
        de: 'Lege an **jedem** der drei Löcher ein Lot an und zeichne die Linie auf die Platte.',
        zh: '在三个孔上**各**挂一次铅垂线，把线画在板上。',
        en: 'Hold a plumb line at **each** of the three holes and draw the line on the plate.'
      },
      goal: s => ['A', 'B', 'C'].every(h => s.seen.includes('lot:' + h)),
      done: {
        de: 'Alle drei Linien schneiden sich in einem Punkt. Zwei hätten genügt, die dritte ist deine **Kontrolle**: Trifft sie daneben, war eine Linie ungenau.',
        zh: '三条线交于一点。其实两条就够，第三条是你的**检验**：如果它没有经过交点，说明有一条画得不准。',
        en: 'All three lines cross in one point. Two would have been enough, the third is your **check**: if it misses, one line was inaccurate.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lot', loch: 'A', linie: false, nadel: 0, reset: true, seen: ['lot:A', 'lot:B', 'lot:C'], locked: ['loch', 'linie', 'd', 'n', 'achse'] },
      text: {
        de: 'Drei Punkte sind markiert. Auf welchem bleibt die Platte auf der **Nadel** liegen?',
        zh: '板上标了三个点。放在哪个点上，板能稳稳停在**针尖**上？',
        en: 'Three points are marked. On which one does the plate rest on the **needle**?'
      },
      goal: s => s.seen.includes('nadel:2'),
      done: {
        de: 'Punkt 2, der Schnittpunkt der Linien. Dort gleichen sich die Drehmomente aller Teile der Platte aus.',
        zh: '点 2，也就是各线的交点。在那里，板上各部分的力矩互相抵消。',
        en: 'Point 2, the crossing of the lines. There the turning effects of all parts of the plate cancel.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pendel', d: 0.15, n: 10, achse: 'T', hide: true, reset: true, locked: ['loch', 'linie', 'nadel', 'd', 'n', 'achse'] },
      text: {
        de: 'Jetzt schwingt die Platte als **Pendel**. Du willst die Dauer **einer** Schwingung möglichst genau. Die Reaktionszeit beim Drücken der Stoppuhr macht etwa 0,2 s Fehler. Was ist am besten?',
        zh: '现在让板像**摆**一样摆动。你想尽量准确地测出**一次**摆动的时间。按秒表的反应误差约 0.2 s。哪种做法最好？',
        en: 'Now the plate swings as a **pendulum**. You want the time of **one** swing as accurately as possible. The reaction time when pressing the stopwatch causes an error of about 0.2 s. What is best?'
      },
      options: [
        { de: 'eine Schwingung stoppen und sehr aufpassen', zh: '测一次摆动，非常专心', en: 'time one swing and take great care' },
        { de: 'zehn Schwingungen stoppen und durch zehn teilen', zh: '测十次摆动，再除以十', en: 'time ten swings and divide by ten' },
        { de: 'die Platte weiter auslenken', zh: '把板拉得更偏', en: 'pull the plate further aside' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pendel', d: 0.05, n: 10, achse: 'T', reset: true, locked: ['loch', 'linie', 'nadel', 'n', 'achse'] },
      text: {
        de: 'Miss zehn Schwingungen bei **allen fünf** Abständen zwischen Achse und Schwerpunkt.',
        zh: '在转轴到重心的**五个**距离上，各测十次摆动。',
        en: 'Time ten swings at **all five** distances between axis and centre of gravity.'
      },
      goal: s => [0.05, 0.1, 0.15, 0.2, 0.25].every(d => s.seen.includes('T:' + d)),
      done: {
        de: '14,2 – 11,4 – 11,0 – 11,2 – 11,7 s. Das überrascht: Bei 15 cm schwingt die Platte am schnellsten. Ganz nah am Schwerpunkt wird sie wieder träge, denn die Schwerkraft hat dort kaum einen Hebel.',
        zh: '14.2、11.4、11.0、11.2、11.7 s。真意外：15 cm 时摆得最快。离重心很近时又变慢，因为重力几乎没有力臂。',
        en: '14.2 – 11.4 – 11.0 – 11.2 – 11.7 s. That is a surprise: at 15 cm the plate swings fastest. Very close to the centre of gravity it becomes sluggish again, because gravity hardly has a lever there.'
      }
    },
    {
      type: 'explain',
      sim: {
        teil: 'pendel',
        d: 0.2,
        n: 10,
        achse: 'T',
        reset: true,
        seen: ['T:0.05', 'T:0.1', 'T:0.15', 'T:0.2', 'T:0.25'],
        locked: ['loch', 'linie', 'nadel', 'd', 'n', 'achse']
      },
      text: {
        de: 'Aus der krummen Kurve liest man g schlecht ab. Die Theorie sagt:\n\n**T² · d = (4π² / g) · (d² + k²)**\n\nDabei ist k eine Länge, die nur von der Form der Platte abhängt. Trägt man also T² · d gegen d² auf, erhält man eine **Gerade**. Ihre Steigung ist 4π² / g.',
        zh: '从弯曲的曲线很难读出 g。理论告诉我们：\n\n**T² · d = (4π² / g) · (d² + k²)**\n\n其中 k 是只与板的形状有关的长度。所以以 d² 为横轴、T² · d 为纵轴作图，就得到一条**直线**，斜率是 4π² / g。',
        en: 'It is hard to read g from the bent curve. Theory says:\n\n**T² · d = (4π² / g) · (d² + k²)**\n\nHere k is a length that depends only on the shape of the plate. So if one plots T² · d against d², one gets a **straight line**. Its slope is 4π² / g.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pendel', d: 0.2, n: 10, achse: 'T', reset: true, seen: ['T:0.05', 'T:0.1', 'T:0.15', 'T:0.2', 'T:0.25'], locked: ['loch', 'linie', 'nadel', 'n'] },
      text: { de: 'Stelle auf die **gerade** Auftragung um.', zh: '切换到**直线**作图。', en: 'Switch to the **straight-line** plot.' },
      goal: s => s.seen.includes('achse:lin'),
      done: {
        de: 'Fünf Punkte auf einer Geraden! Einen einzelnen Messfehler sieht man jetzt sofort, weil der Punkt aus der Reihe tanzt.',
        zh: '五个点落在一条直线上！哪个点测错了，现在一眼就能看出来，因为它会偏离直线。',
        en: 'Five points on a straight line! A single error of measurement is now seen at once, because the point steps out of line.'
      }
    },
    {
      type: 'predict',
      sim: {
        teil: 'pendel',
        d: 0.25,
        n: 10,
        achse: 'lin',
        reset: true,
        seen: ['T:0.05', 'T:0.1', 'T:0.15', 'T:0.2', 'T:0.25'],
        locked: ['loch', 'linie', 'nadel', 'd', 'n', 'achse']
      },
      text: {
        de: 'Zwei Punkte der Geraden: bei d² = 0,0100 m² ist T² · d = 0,131, bei d² = 0,0625 m² ist es 0,342 (in s² · m). Rechne: Steigung, dann g = 4π² : Steigung, mit 4π² = 39,5. Was kommt heraus?',
        zh: '直线上的两点：d² = 0.0100 m² 时 T² · d = 0.131，d² = 0.0625 m² 时为 0.342（单位 s² · m）。先算斜率，再算 g = 4π² ÷ 斜率，4π² = 39.5。结果是多少？',
        en: 'Two points of the line: at d² = 0.0100 m² T² · d = 0.131, at d² = 0.0625 m² it is 0.342 (in s² · m). Calculate: the slope, then g = 4π² : slope, with 4π² = 39.5. What is the result?'
      },
      options: [
        { de: 'etwa 4,0 m/s²', zh: '约 4.0 m/s²', en: 'about 4.0 m/s²' },
        { de: 'etwa 9,8 m/s²', zh: '约 9.8 m/s²', en: 'about 9.8 m/s²' },
        { de: 'etwa 39 m/s²', zh: '约 39 m/s²', en: 'about 39 m/s²' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die drei Lotlinien schneiden sich nicht in einem Punkt, sondern bilden ein kleines Dreieck. Was bedeutet das?',
            zh: '三条铅垂线没有交于一点，而是围成一个小三角形。这说明什么？',
            en: 'The three plumb lines do not cross in one point but form a small triangle. What does it mean?'
          },
          options: [
            { de: 'Die Platte hat drei Schwerpunkte.', zh: '板有三个重心。', en: 'The plate has three centres of gravity.' },
            { de: 'Der Schwerpunkt liegt außerhalb der Platte.', zh: '重心在板外。', en: 'The centre of gravity lies outside the plate.' },
            { de: 'So groß ist etwa die Unsicherheit beim Zeichnen.', zh: '画线的误差大约就这么大。', en: 'That is about the size of the uncertainty in drawing.' }
          ],
          answer: 2,
          explain: { de: 'Je kleiner das Dreieck, desto genauer die Messung.', zh: '三角形越小，测得越准。', en: 'The smaller the triangle, the more accurate the measurement.' }
        },
        {
          q: {
            de: 'Beim Stoppen von zehn Schwingungen machst du 0,2 s Fehler. Wie groß ist der Fehler für eine Schwingung?',
            zh: '测十次摆动时误差为 0.2 s。一次摆动的误差是多少？',
            en: 'When timing ten swings you make an error of 0.2 s. How large is the error for one swing?'
          },
          options: [{ de: '0,02 s', zh: '0.02 s', en: '0.02 s' }, { de: '0,2 s', zh: '0.2 s', en: '0.2 s' }, { de: '2 s', zh: '2 s', en: '2 s' }],
          answer: 0,
          explain: { de: 'Auch der Fehler wird durch zehn geteilt.', zh: '误差也除以十。', en: 'The error is divided by ten too.' }
        },
        {
          q: {
            de: 'Was geschieht, wenn die Achse genau durch den Schwerpunkt geht?',
            zh: '如果转轴正好穿过重心，会怎样？',
            en: 'What happens if the axis goes exactly through the centre of gravity?'
          },
          options: [
            { de: 'Die Platte schwingt am schnellsten.', zh: '板摆得最快。', en: 'The plate swings fastest.' },
            { de: 'Sie schwingt gar nicht, sondern bleibt in jeder Lage stehen.', zh: '它根本不摆，停在任何位置都行。', en: 'It does not swing at all but stays in any position.' },
            { de: 'Sie dreht sich immer schneller.', zh: '它越转越快。', en: 'It turns faster and faster.' }
          ],
          answer: 1,
          explain: { de: 'Ohne Hebelarm gibt es kein rücktreibendes Drehmoment.', zh: '没有力臂，就没有使它回来的力矩。', en: 'Without a lever arm there is no restoring turning effect.' }
        }
      ]
    }
  ]
});
