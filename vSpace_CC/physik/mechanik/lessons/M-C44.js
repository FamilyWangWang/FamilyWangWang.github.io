/* M-C44 · Das Pendel am Nagel: zurück, herum oder schlaff? / 摆绳碰到钉子：返回、绕圈还是松掉？ / The pendulum and the peg: back, around or slack? */
Lab.lesson({
  id: 'M-C44',
  requires: [{ src: 'sims/nagel3d.js', module: true }],
  sim: () => Sims.nagel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'start', d: 0.3 },
      text: {
        de: 'Eine Kugel hängt an einem **1 m** langen Faden. Sie wird bei straffem Faden bis auf Höhe des Aufhängepunkts gehoben, also **1 m** über den tiefsten Punkt, und losgelassen.\n\nUnten stößt der Faden an einen **Nagel**. Ab da schwingt die Kugel auf einem kleineren Kreis um den Nagel. Reibung lassen wir weg.',
        zh: '一个球挂在 **1 m** 长的线上。把线拉直，把球提到与悬点一样高，也就是比最低点高 **1 m**，然后放开。\n\n到最低处时，线碰到一颗**钉子**，从此球绕钉子在较小的圆上运动。不计摩擦。',
        en: 'A ball hangs on a string **1 m** long. With the string tight it is lifted to the height of the pivot, so **1 m** above the lowest point, and released.\n\nAt the bottom the string meets a **peg**. From there on the ball swings on a smaller circle around the peg. We leave out friction.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hoehe', H: 0.2, hide: true, locked: ['H'] },
      text: {
        de: 'Der Nagel sitzt 0,8 m unter dem Aufhängepunkt, der kleine Kreis hat also 0,2 m Radius. Die Kugel startet nur **0,2 m** über dem tiefsten Punkt. Wie hoch kommt sie auf der anderen Seite?',
        zh: '钉子在悬点下方 0.8 m，所以小圆半径是 0.2 m。球只从最低点上方 **0.2 m** 处出发。它在另一边能升多高？',
        en: 'The peg sits 0.8 m below the pivot, so the small circle has a radius of 0.2 m. The ball starts only **0.2 m** above the lowest point. How high does it rise on the other side?'
      },
      options: [
        { de: 'weniger als 0,2 m, denn der Faden ist kürzer', zh: '不到 0.2 m，因为线变短了', en: 'less than 0.2 m, because the string is shorter' },
        { de: 'wieder 0,2 m', zh: '还是 0.2 m', en: '0.2 m again' },
        { de: 'mehr als 0,2 m, denn sie schwingt schneller', zh: '超过 0.2 m，因为它摆得更快', en: 'more than 0.2 m, because it swings faster' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'start', d: 0.3, reset: true },
      text: {
        de: 'Der Nagel tut keine Arbeit, er hält nur fest. Die **Energie** bleibt, also auch die Höhe.\n\nAber die Kugel startet hier **1 m** hoch, höher als der kleine Kreis reicht. Verschiebe den Nagel nach unten, bis sie **ganz herum** läuft.',
        zh: '钉子不做功，只是拦住线。**能量**不变，所以高度也不变。\n\n但这里球从 **1 m** 高处出发，比小圆还高。把钉子往下移，直到球**绕完整圈**。',
        en: 'The peg does no work, it only holds. The **energy** stays, and so does the height.\n\nBut here the ball starts **1 m** high, higher than the small circle reaches. Move the peg down until the ball runs **all the way round**.'
      },
      goal: s => s.seen.includes('d:0.5') && s.seen.includes('d:0.6'),
      done: {
        de: 'Erst bei **0,6 m** klappt es, der kleine Kreis hat dann 0,4 m Radius und reicht 0,8 m hoch.\n\nBei 0,5 m reicht der Kreis genau bis zur Starthöhe von 1 m. Trotzdem kommt die Kugel dort nicht an: Der Faden wird vorher **schlaff**.',
        zh: '到 **0.6 m** 才行，这时小圆半径 0.4 m，顶端高 0.8 m。\n\n0.5 m 时，圆的顶端正好是出发高度 1 m。可是球到不了那里：线提前**松**了。',
        en: 'It only works at **0.6 m**; then the small circle has a radius of 0.4 m and reaches 0.8 m high.\n\nAt 0.5 m the circle reaches exactly to the starting height of 1 m. Still the ball does not get there: the string goes **slack** before.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'start', d: 0.5, hide: true, locked: ['d'] },
      text: {
        de: 'Warum genügt es nicht, dass die Kugel die Höhe des obersten Punktes gerade erreichen **könnte**?',
        zh: '为什么球的能量刚好**够**到圆的最高点还不行？',
        en: 'Why is it not enough that the ball **could** just reach the height of the topmost point?'
      },
      options: [
        { de: 'Weil der Nagel Energie wegnimmt.', zh: '因为钉子带走了能量。', en: 'Because the peg takes energy away.' },
        { de: 'Weil der kürzere Faden schwächer ist.', zh: '因为短线不结实。', en: 'Because the shorter string is weaker.' },
        {
          de: 'Weil sie oben noch Tempo braucht, sonst fällt sie aus dem Kreis.',
          zh: '因为到了顶端还要有速度，否则会从圆上掉下来。',
          en: 'Because it still needs speed at the top, otherwise it drops out of the circle.'
        }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'start', d: 0.6 },
      text: {
        de: 'Oben zieht die Schwerkraft zur Mitte des Kreises. Ist die Kugel zu langsam, ist das **mehr**, als die Kreisbahn braucht. Dann fällt sie nach innen, und der Faden hängt durch.\n\nGerade noch gut geht es, wenn v² = g · r gilt. Mit dem Energiesatz folgt daraus: Die Starthöhe muss mindestens **2,5 · r** betragen, also einen halben Radius über dem obersten Punkt. Diese Linie ist violett.',
        zh: '在顶端，重力指向圆心。如果球太慢，重力就**超过**圆周运动所需，球便向内掉，线也松了。\n\n刚好能过的条件是 v² = g × r。再用能量守恒可得：出发高度至少要 **2.5 × r**，也就是比最高点再高半个半径。紫色虚线就是它。',
        en: 'At the top gravity pulls towards the centre of the circle. If the ball is too slow, this is **more** than the circular path needs. Then it falls inwards, and the string sags.\n\nIt just works if v² = g · r. With energy conservation this gives: the starting height must be at least **2.5 · r**, half a radius above the topmost point. This line is violet.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'hoehe', H: 0.2, reset: true },
      text: {
        de: 'Der Nagel sitzt bei 0,8 m, also r = 0,2 m. Suche die **kleinste** Starthöhe für den vollen Kreis und sieh dir auch die Höhe davor an.',
        zh: '钉子在 0.8 m 处，r = 0.2 m。找出能绕整圈的**最小**出发高度，并看看比它低一档的情况。',
        en: 'The peg sits at 0.8 m, so r = 0.2 m. Look for the **smallest** starting height for the full circle and also look at the height before it.'
      },
      goal: s => s.seen.includes('h:0.5') && s.seen.includes('h:0.4'),
      done: {
        de: '**0,5 m** = 2,5 · 0,2 m. Bei 0,4 m liegt der Start genau so hoch wie der oberste Punkt, und der Faden wird schlaff.\n\nEs gibt also drei Bereiche: bis r schwingt sie zurück, ab 2,5 · r läuft sie herum, **dazwischen** fällt sie.',
        zh: '**0.5 m** = 2.5 × 0.2 m。0.4 m 时，出发点与圆的最高点一样高，线松了。\n\n所以有三个区间：不超过 r 就摆回来，达到 2.5 × r 就绕圈，**两者之间**会掉下来。',
        en: '**0.5 m** = 2.5 · 0.2 m. At 0.4 m the start is exactly as high as the topmost point, and the string goes slack.\n\nSo there are three ranges: up to r it swings back, from 2.5 · r on it goes round, **in between** it drops.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'start', d: 0.7, hide: true, locked: ['d'] },
      text: {
        de: 'Bei d = 0,7 m und 1 m Starthöhe läuft die Kugel herum. Jetzt nimmt man eine **doppelt so schwere** Kugel. Was passiert?',
        zh: 'd = 0.7 m、出发高度 1 m 时，球绕一圈。现在换一个**重一倍**的球。会怎样？',
        en: 'With d = 0.7 m and a starting height of 1 m the ball goes round. Now you take a ball **twice as heavy**. What happens?'
      },
      options: [
        { de: 'Sie läuft genauso herum.', zh: '照样绕圈。', en: 'It goes round just the same.' },
        { de: 'Der Faden wird schlaff.', zh: '线会松掉。', en: 'The string goes slack.' },
        { de: 'Sie schwingt nur noch zurück.', zh: '只能摆回来。', en: 'It only swings back.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'frei', d: 0.3, H: 0.5, reset: true },
      text: {
        de: 'Erzeuge alle **drei** Fälle: zurückschwingen, schlaffer Faden, voller Kreis.',
        zh: '把**三种**情况都做出来：摆回、线松、绕整圈。',
        en: 'Produce all **three** cases: swinging back, slack string, full circle.'
      },
      goal: s => s.seen.includes('f:p') && s.seen.includes('f:s') && s.seen.includes('f:k'),
      done: {
        de: 'Entscheidend ist nur das Verhältnis **Starthöhe : r**. Masse und Schwerebeschleunigung kürzen sich heraus.\n\nAuf dem Mond liefe alles langsamer ab, aber auf genau denselben Bahnen.',
        zh: '起决定作用的只有**出发高度与 r 之比**。质量和重力加速度都约掉了。\n\n在月球上，一切会慢一些，但轨迹完全一样。',
        en: 'Only the ratio **starting height : r** is decisive. Mass and gravitational acceleration cancel.\n\nOn the Moon everything would be slower, but on exactly the same paths.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Der kleine Kreis hat 20 cm Radius. Aus welcher Höhe muss die Kugel mindestens starten, um herumzukommen?',
            zh: '小圆半径 20 cm。球至少要从多高出发才能绕一圈？',
            en: 'The small circle has a radius of 20 cm. From which height must the ball start at least to get round?'
          },
          options: [{ de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '50 cm', zh: '50 cm', en: '50 cm' }],
          answer: 2,
          explain: { de: '2,5 · 20 cm = 50 cm über dem tiefsten Punkt.', zh: '2.5 × 20 cm = 50 cm，从最低点算起。', en: '2.5 · 20 cm = 50 cm above the lowest point.' }
        },
        {
          q: {
            de: 'Der Nagel sitzt so, dass r = 0,5 m ist. Die Kugel startet 0,4 m hoch. Wie hoch steigt sie danach?',
            zh: '钉子的位置使 r = 0.5 m。球从 0.4 m 高处出发。之后升多高？',
            en: 'The peg sits so that r = 0.5 m. The ball starts 0.4 m high. How high does it rise afterwards?'
          },
          options: [{ de: '0,4 m', zh: '0.4 m', en: '0.4 m' }, { de: '0,2 m', zh: '0.2 m', en: '0.2 m' }, { de: '0,5 m', zh: '0.5 m', en: '0.5 m' }],
          answer: 0,
          explain: {
            de: '0,4 m ist weniger als r, der Faden bleibt straff, die Energie bleibt erhalten.',
            zh: '0.4 m 小于 r，线一直拉紧，能量守恒。',
            en: '0.4 m is less than r, the string stays tight, the energy is conserved.'
          }
        },
        {
          q: {
            de: 'Welche Kraft muss am obersten Punkt mindestens so groß sein wie nötig, damit der Faden gerade noch straff bleibt?',
            zh: '在最高点，线刚好还拉紧时，是什么提供圆周运动所需的力？',
            en: 'At the topmost point, when the string is only just tight, what supplies the force for the circular path?'
          },
          options: [
            { de: 'die Reibung am Nagel', zh: '钉子处的摩擦', en: 'the friction at the peg' },
            { de: 'die Gewichtskraft allein', zh: '只有重力', en: 'the weight alone' },
            { de: 'die Fadenkraft allein', zh: '只有线的拉力', en: 'the string force alone' }
          ],
          answer: 1,
          explain: {
            de: 'Im Grenzfall ist die Fadenkraft null. Ist die Kugel schneller, zieht zusätzlich der Faden.',
            zh: '临界时线的拉力为零。球更快时，线才额外拉它。',
            en: 'In the limiting case the string force is zero. If the ball is faster, the string pulls in addition.'
          }
        },
        {
          q: {
            de: 'Die Kugel schwingt zurück, ohne die Höhe des Nagels zu erreichen. Was ändert sich am Nagel?',
            zh: '球摆到对面，没有达到钉子的高度。碰到钉子后什么变了？',
            en: 'The ball swings up without reaching the height of the peg. What changes at the peg?'
          },
          options: [
            { de: 'Die Energie wird kleiner.', zh: '能量变小。', en: 'The energy becomes smaller.' },
            { de: 'Die Endhöhe wird größer.', zh: '最终高度变大。', en: 'The final height becomes larger.' },
            { de: 'Nur der Kreis wird enger, die Höhe bleibt.', zh: '只是圆变小了，高度不变。', en: 'Only the circle becomes narrower, the height stays.' }
          ],
          answer: 2,
          explain: { de: 'Die Kugel steigt steiler, aber bis zur selben Höhe.', zh: '球升得更陡，但到同样的高度。', en: 'The ball rises more steeply, but to the same height.' }
        }
      ]
    }
  ]
});
