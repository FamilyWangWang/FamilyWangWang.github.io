/* M-C38 · Startabbruch: anhalten oder abheben? / 中断起飞：停下还是继续？ / Rejected take-off: stop or go? */
Lab.lesson({
  id: 'M-C38',
  requires: [{ src: 'sims/startbahn3d.js', module: true }],
  sim: () => Sims.startbahn3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wahl', v: 60, locked: ['v'] },
      text: {
        de: 'Ein Flugzeug mit zwei Triebwerken rollt auf einer **2400 m** langen Bahn los. Mitten im Anlauf fällt ein Triebwerk aus. Der Pilot muss sofort entscheiden: **anhalten** oder mit dem anderen Triebwerk **weiter starten**?\n\nUnser Modell: Beschleunigung 2 m/s², mit einem Triebwerk nur noch 1 m/s². Abheben bei 80 m/s. Beim Anhalten vergehen erst 2 s, in denen das Tempo gleich bleibt, dann wird mit 3 m/s² gebremst. „Möglich“ heißt: Die Strecke passt auf die Bahn.',
        zh: '一架双发飞机在 **2400 m** 长的跑道上开始滑跑。途中一台发动机失效。飞行员必须立刻决定：**停下**，还是用另一台发动机**继续起飞**？\n\n我们的模型：加速度 2 m/s²，只剩一台发动机时为 1 m/s²。速度达到 80 m/s 时离地。要停下，先有 2 s 速度不变，然后以 3 m/s² 减速。“可行”的意思是：所需距离不超过跑道长度。',
        en: 'An aeroplane with two engines starts rolling on a runway **2400 m** long. In the middle of the run one engine fails. The pilot must decide at once: **stop**, or **go on** with the other engine?\n\nOur model: acceleration 2 m/s², with one engine only 1 m/s². Lift-off at 80 m/s. When stopping, first 2 s pass at constant speed, then the plane brakes at 3 m/s². “Possible” means: the distance fits on the runway.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wahl', v: 50, hide: true, locked: ['v'] },
      text: {
        de: 'Das Triebwerk fällt bei **50 m/s** aus. Bis dahin sind 625 m verbraucht. Was ist auf der 2400 m langen Bahn möglich?',
        zh: '发动机在 **50 m/s** 时失效，此前已用去 625 m。在 2400 m 的跑道上，哪种办法可行？',
        en: 'The engine fails at **50 m/s**. By then 625 m have been used. What is possible on the runway of 2400 m?'
      },
      options: [
        { de: 'nur anhalten', zh: '只能停下', en: 'only stopping' },
        { de: 'nur weiter starten', zh: '只能继续起飞', en: 'only going on' },
        { de: 'beides', zh: '两种都行', en: 'both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'wahl', v: 50, reset: true },
      text: {
        de: 'Stelle **65 m/s** und dann **75 m/s** ein. Vergleiche die beiden Strecken mit der roten Linie.',
        zh: '调到 **65 m/s**，再到 **75 m/s**。把两段距离与红线比较。',
        en: 'Set **65 m/s** and then **75 m/s**. Compare the two distances with the red line.'
      },
      goal: s => s.seen.includes('v:65') && s.seen.includes('v:75'),
      done: {
        de: 'Bei 50 m/s braucht das Weiterstarten 2575 m, das Anhalten nur 1142 m. Bei 65 m/s passt beides. Bei 75 m/s bräuchte das Anhalten 2494 m, das Weiterstarten nur 1794 m.\n\nJe schneller das Flugzeug schon ist, desto **länger** wird der Bremsweg und desto **weniger** fehlt noch zum Abheben. Darum legt die Besatzung vor jedem Start ein **Entscheidungstempo** fest: darunter anhalten, darüber weiter.',
        zh: '50 m/s 时，继续起飞需要 2575 m，停下只要 1142 m。65 m/s 时两种都行。75 m/s 时，停下需要 2494 m，继续只要 1794 m。\n\n飞机已有的速度越大，刹车距离**越长**，离起飞**差得越少**。所以机组在每次起飞前都定好一个**决断速度**：低于它就停，高于它就继续。',
        en: 'At 50 m/s going on needs 2575 m, stopping only 1142 m. At 65 m/s both fit. At 75 m/s stopping would need 2494 m, going on only 1794 m.\n\nThe faster the plane already is, the **longer** the braking distance becomes and the **less** is missing for lift-off. So before every take-off the crew fixes a **decision speed**: below it stop, above it go.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'nass', v: 70, b: 1.5, hide: true, locked: ['v', 'b'] },
      text: {
        de: 'Dieselbe Bahn ist **nass**, das Flugzeug bremst nur noch mit 1,5 m/s². Alles andere bleibt. Das Triebwerk fällt bei **70 m/s** aus. Was ist möglich?',
        zh: '同一条跑道**湿滑**，飞机只能以 1.5 m/s² 减速，其它不变。发动机在 **70 m/s** 时失效。哪种办法可行？',
        en: 'The same runway is **wet**, the plane brakes only at 1.5 m/s². Everything else stays. The engine fails at **70 m/s**. What is possible?'
      },
      options: [
        { de: 'nur anhalten', zh: '只能停下', en: 'only stopping' },
        { de: 'beides', zh: '两种都行', en: 'both' },
        { de: 'nur weiter starten', zh: '只能继续起飞', en: 'only going on' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'nass', v: 70, b: 3, reset: true },
      text: {
        de: 'Stelle die Bahn auf **nass** und finde das Tempo, bei dem trotzdem noch **beides** möglich ist.',
        zh: '把跑道设为**湿**，找出仍然**两种都可行**的速度。',
        en: 'Set the runway to **wet** and find the speed at which **both** are still possible.'
      },
      goal: s => s.seen.includes('n:1.5:60'),
      done: {
        de: 'Nur bei **60 m/s**: Anhalten 2220 m, Weiterstarten 2300 m. Auf trockener Bahn waren es noch 60, 65 und 70 m/s.\n\nDer Bremsweg allein verdoppelt sich, denn er ist Tempo zum Quadrat geteilt durch die doppelte Bremsbeschleunigung. Das Weiterstarten ändert sich im Modell nicht. Bei Nässe muss man sich also bei **kleinerem** Tempo entscheiden.',
        zh: '只有 **60 m/s**：停下 2220 m，继续 2300 m。干跑道时还有 60、65 和 70 m/s 三种。\n\n单是刹车距离就加倍了，因为它等于速度的平方除以两倍的减速度。在模型中，继续起飞的距离不变。所以跑道湿时，必须在**更低**的速度就作决定。',
        en: 'Only at **60 m/s**: stopping 2220 m, going on 2300 m. On the dry runway it was still 60, 65 and 70 m/s.\n\nThe braking distance alone doubles, because it is speed squared divided by twice the deceleration. Going on does not change in the model. So on a wet runway the decision has to be made at a **lower** speed.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kurz', L: 1900, hide: true, locked: ['L'] },
      text: {
        de: 'Trocken, aber die Bahn ist nur **1900 m** lang. Mit beiden Triebwerken genügen 1600 m. Nun fällt bei **70 m/s** eines aus. Was ist möglich?',
        zh: '跑道是干的，但只有 **1900 m** 长。两台发动机都正常时 1600 m 就够了。现在一台在 **70 m/s** 时失效。哪种办法可行？',
        en: 'Dry, but the runway is only **1900 m** long. With both engines 1600 m are enough. Now one fails at **70 m/s**. What is possible?'
      },
      options: [
        { de: 'nur weiter starten', zh: '只能继续起飞', en: 'only going on' },
        { de: 'nichts von beiden', zh: '都不行', en: 'neither' },
        { de: 'nur anhalten', zh: '只能停下', en: 'only stopping' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kurz', L: 1900, reset: true },
      text: {
        de: 'Verlängere die Bahn in 100-m-Schritten, bis die rote **Lücke** gerade verschwindet.',
        zh: '每次把跑道加长 100 m，直到红色的**缺口**刚好消失。',
        en: 'Lengthen the runway in steps of 100 m until the red **gap** just disappears.'
      },
      goal: s => s.seen.includes('L:2100'),
      done: {
        de: '**2100 m.** Bei 1900 m reicht es zwischen 65,2 und 72,1 m/s weder zum Anhalten noch zum Abheben. Dann darf das Flugzeug so gar nicht erst starten, obwohl es mit zwei Triebwerken leicht abheben würde.\n\nDer Schnittpunkt der beiden Kurven verrät die **kürzeste sichere Bahn**: etwa 2050 m, bei einem Entscheidungstempo von knapp 68 m/s.',
        zh: '**2100 m。** 跑道 1900 m 时，速度在 65.2 到 72.1 m/s 之间，既停不下，也飞不起来。这样飞机根本就不允许起飞，尽管两台发动机正常时很容易离地。\n\n两条曲线的交点给出**最短的安全跑道**：约 2050 m，决断速度将近 68 m/s。',
        en: '**2100 m.** At 1900 m, between 65.2 and 72.1 m/s it is enough neither for stopping nor for lifting off. Then the plane must not start at all, although with two engines it would take off easily.\n\nThe intersection of the two curves reveals the **shortest safe runway**: about 2050 m, at a decision speed of just under 68 m/s.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kurz', L: 2100 },
      text: {
        de: '**So löst man solche Aufgaben im Wettbewerb:** 1. Teile die Fahrt in Abschnitte: Anlauf, Reaktionszeit, Bremsen oder Weiterbeschleunigen. 2. Nutze für jeden Abschnitt mit fester Beschleunigung: Strecke = Unterschied der Tempoquadrate geteilt durch zweimal die Beschleunigung. 3. Zeichne beide Gesamtstrecken über dem Tempo. 4. Lies ab, wo welche Lösung passt.\n\n**Wirklichkeit:** Echte Regeln rechnen auch Steigflug über ein Hindernis, Wind, Höhe und Masse ein. Die Idee bleibt dieselbe.',
        zh: '**竞赛中这样解这类题：** 1. 把过程分段：加速滑跑、反应时间、刹车或继续加速。2. 对每个加速度不变的阶段使用：距离 = 速度平方之差 ÷ 两倍的加速度。3. 以速度为横轴画出两种总距离。4. 读出在哪里哪种办法可行。\n\n**现实中：** 真正的规定还要考虑越过障碍的爬升、风、海拔和重量，但思路相同。',
        en: '**How to solve such tasks in a competition:** 1. Divide the run into sections: acceleration, reaction time, braking or further acceleration. 2. For each section with constant acceleration use: distance = difference of the squared speeds divided by twice the acceleration. 3. Draw both total distances against the speed. 4. Read off where which solution fits.\n\n**Reality:** real rules also include climbing over an obstacle, wind, altitude and mass. The idea stays the same.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Flugzeug beschleunigt aus dem Stand mit 2 m/s². Wie weit ist es gerollt, wenn es 40 m/s erreicht?',
            zh: '飞机从静止开始以 2 m/s² 加速。达到 40 m/s 时滑行了多远？',
            en: 'A plane accelerates from rest at 2 m/s². How far has it rolled when it reaches 40 m/s?'
          },
          options: [{ de: '800 m', zh: '800 m', en: '800 m' }, { de: '400 m', zh: '400 m', en: '400 m' }, { de: '80 m', zh: '80 m', en: '80 m' }],
          answer: 1,
          explain: { de: '40² : (2 · 2) = 400 m.', zh: '40² ÷ (2 × 2) = 400 m。', en: '40² : (2 · 2) = 400 m.' }
        },
        {
          q: {
            de: 'Auf gleicher Bahn wird mit gleicher Kraft gebremst. Ein Flugzeug ist beim Bremsbeginn doppelt so schnell wie ein gleiches zweites. Sein reiner Bremsweg ist …',
            zh: '在同样的跑道上以同样的力刹车。一架飞机开始刹车时的速度是另一架相同飞机的两倍。它的纯刹车距离是……',
            en: 'On the same runway both brake with the same force. One plane is twice as fast at the start of braking as a second identical one. Its pure braking distance is …'
          },
          options: [
            { de: 'doppelt so lang.', zh: '两倍。', en: 'twice as long.' },
            { de: 'gleich lang.', zh: '一样长。', en: 'equally long.' },
            { de: 'viermal so lang.', zh: '四倍。', en: 'four times as long.' }
          ],
          answer: 2,
          explain: { de: 'Der Bremsweg wächst mit dem Quadrat des Tempos.', zh: '刹车距离随速度的平方增长。', en: 'The braking distance grows with the square of the speed.' }
        },
        {
          q: {
            de: 'Das Entscheidungstempo ist 68 m/s. Bei 72 m/s fällt ein Triebwerk aus. Was ist richtig?',
            zh: '决断速度是 68 m/s。在 72 m/s 时一台发动机失效。怎样做正确？',
            en: 'The decision speed is 68 m/s. At 72 m/s one engine fails. What is right?'
          },
          options: [
            { de: 'weiter starten', zh: '继续起飞', en: 'go on with the take-off' },
            { de: 'sofort voll bremsen', zh: '立即全力刹车', en: 'brake fully at once' },
            { de: 'mit gleichem Tempo weiterrollen', zh: '以同样速度继续滑行', en: 'roll on at the same speed' }
          ],
          answer: 0,
          explain: {
            de: 'Über dem Entscheidungstempo reicht die Bahn nicht mehr sicher zum Anhalten.',
            zh: '超过决断速度后，跑道已不能保证停得下来。',
            en: 'Above the decision speed the runway is no longer safely enough for stopping.'
          }
        },
        {
          q: {
            de: 'Nur die Reaktionszeit beim Anhalten wird im Modell von 2 s auf 4 s verlängert. Was passiert mit der kürzesten Bahn ohne Lücke?',
            zh: '模型中只把停下时的反应时间从 2 s 延长到 4 s。没有缺口的最短跑道怎样变化？',
            en: 'In the model only the reaction time for stopping is increased from 2 s to 4 s. What happens to the shortest runway without a gap?'
          },
          options: [
            { de: 'Sie wird kürzer.', zh: '变短。', en: 'It gets shorter.' },
            { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
            { de: 'Sie wird länger.', zh: '变长。', en: 'It gets longer.' }
          ],
          answer: 2,
          explain: {
            de: 'Die Kurve fürs Anhalten rückt nach oben, der Schnittpunkt auch.',
            zh: '“停下”的曲线上移，交点也随之上移。',
            en: 'The curve for stopping moves up, and so does the intersection.'
          }
        }
      ]
    }
  ]
});
