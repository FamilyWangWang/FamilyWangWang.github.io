/* TG-B01 · Der Touchscreen: Wie merkt das Glas deinen Finger? / 触摸屏：玻璃怎么知道手指在哪里？ / The touchscreen: how does the glass notice your finger? */
Lab.lesson({
  id: 'TG-B01',
  requires: [{ src: 'sims/touch3d.js', module: true }],
  sim: () => Sims.touch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'eins', ding: 'finger', x: 20, reset: true, locked: ['ding', 'x'] },
      text: {
        de: 'Unter dem Glas deines Handys liegt ein Gitter aus hauchdünnen, durchsichtigen **Leitungen**. Jede trägt ein wenig elektrische Ladung.\n\nDein Körper leitet Strom. Kommt ein Finger in die Nähe, zieht er etwas Ladung zu sich. Das messen die Leitungen: Je näher der Finger, desto stärker das **Signal**.',
        zh: '手机玻璃下面有一张由极细的透明**导线**组成的网，每根导线上都带一点电荷。\n\n你的身体能导电。手指靠近时，会把一些电荷吸引过来。导线测的就是这个：手指越近，**信号**越强。',
        en: 'Under the glass of your phone lies a grid of extremely thin, transparent **lines**. Each carries a little electric charge.\n\nYour body conducts electricity. When a finger comes near, it draws some charge towards itself. The lines measure this: the nearer the finger, the stronger the **signal**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'eins', ding: 'finger', x: 20, reset: true, locked: ['x'] },
      text: {
        de: 'Lege nacheinander alle **vier Dinge** auf das Glas. Welche bemerkt der Bildschirm?',
        zh: '把**四样东西**依次放在玻璃上。屏幕能感觉到哪些？',
        en: 'Put all **four things** on the glass one after the other. Which does the screen notice?'
      },
      goal: s => ['finger', 'wolle', 'stift', 'leit'].every(d => s.seen.includes('d:' + d)),
      done: {
        de: 'Nur der Finger und der Handschuh mit **Metallfäden** wirken. Der Bildschirm fühlt also keinen Druck, sondern er merkt, ob etwas **leitet**. Wolle hält den Finger außerdem auf Abstand.',
        zh: '只有手指和含**金属丝**的手套有效。可见屏幕感觉的不是压力，而是东西能不能**导电**。毛线还让手指离得更远。',
        en: 'Only the finger and the glove with **metal threads** work. So the screen does not feel pressure, it notices whether something **conducts**. Wool also keeps the finger at a distance.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eins', ding: 'finger', x: 12, hide: true, locked: ['ding', 'x'] },
      text: {
        de: 'Die Leitungen liegen **5 mm** auseinander. Dein Finger liegt bei **12 mm**, zwischen den Leitungen bei 10 und 15 mm. Welchen Ort meldet das Handy?',
        zh: '导线之间相距 **5 mm**。手指放在 **12 mm** 处，在 10 和 15 mm 两根线之间。手机会报告哪个位置？',
        en: 'The lines are **5 mm** apart. Your finger lies at **12 mm**, between the lines at 10 and 15 mm. Which position does the phone report?'
      },
      options: [
        { de: '10 mm, die nächste Leitung', zh: '10 mm，最近的那根线', en: '10 mm, the nearest line' },
        { de: 'ungefähr 12 mm', zh: '大约 12 mm', en: 'about 12 mm' },
        { de: '15 mm, die nächste Leitung rechts', zh: '15 mm，右边那根线', en: '15 mm, the next line to the right' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'eins', ding: 'finger', x: 5, reset: true, locked: ['ding'] },
      text: {
        de: 'Stelle den Finger auf **12 mm** und dann auf **13 mm**. Vergleiche die Säulen.',
        zh: '把手指放到 **12 mm**，再放到 **13 mm**，比较柱子的高度。',
        en: 'Set the finger to **12 mm** and then to **13 mm**. Compare the columns.'
      },
      goal: s => s.seen.includes('x:12') && s.seen.includes('x:13'),
      done: {
        de: 'Mehrere Leitungen spüren den Finger, die nächste am stärksten. Aus dem **Verhältnis** der Signale berechnet das Handy den Ort viel genauer, als die Leitungen auseinanderliegen: auf etwa ein Zehntel Millimeter.',
        zh: '好几根导线都感觉到手指，最近的最强。手机根据信号的**比例**算出位置，比导线间距精细得多：大约精确到十分之一毫米。',
        en: 'Several lines feel the finger, the nearest one most strongly. From the **ratio** of the signals the phone calculates the position much more precisely than the spacing of the lines: to about a tenth of a millimetre.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', art: 'reihen', hide: true, locked: ['art'] },
      text: {
        de: 'Nun liegen **zwei Finger** schräg zueinander auf dem Glas. Das Gerät misst nur, **welche ganzen Spalten und welche ganzen Zeilen** berührt sind. Wie viele Punkte kommen dann infrage?',
        zh: '现在**两根手指**斜着放在玻璃上。设备只测**哪几条整列、哪几条整行**被碰到。这样可能的点有几个？',
        en: 'Now **two fingers** lie diagonally to each other on the glass. The device only measures **which whole columns and which whole rows** are touched. How many points are then possible?'
      },
      options: [{ de: 'zwei', zh: '两个', en: 'two' }, { de: 'drei', zh: '三个', en: 'three' }, { de: 'vier', zh: '四个', en: 'four' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zwei', art: 'reihen', reset: true },
      text: { de: 'Vergleiche beide Arten zu messen.', zh: '比较两种测量方式。', en: 'Compare the two ways of measuring.' },
      goal: s => s.seen.includes('a:reihen') && s.seen.includes('a:kreuz'),
      done: {
        de: 'Zwei Spalten und zwei Zeilen haben **vier** Kreuzungen. Zwei davon sind Geisterpunkte. Deshalb schickt ein Handy sein Signal nacheinander in jede Zeile und prüft dabei jede Spalte: So wird **jede Kreuzung einzeln** gemessen, und es kann mit zwei Fingern zoomen.',
        zh: '两列两行有**四个**交叉点，其中两个是假的。所以手机把信号依次送进每一行，同时检查每一列：**每个交叉点都单独测**，这才能用两根手指缩放。',
        en: 'Two columns and two rows have **four** crossings. Two of them are ghost points. That is why a phone sends its signal into one row after the other and checks every column: **every crossing is measured by itself**, and you can zoom with two fingers.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zwei', art: 'kreuz' },
      text: {
        de: 'Das ganze Gitter wird mehr als **hundertmal pro Sekunde** abgefragt. Aus den Zahlen rechnet ein kleiner Chip Orte aus, verfolgt jeden Finger und erkennt Wischen, Tippen und Drehen.\n\nWassertropfen leiten auch. Darum spielt ein nasser Bildschirm manchmal verrückt.',
        zh: '整张网每秒要查询**一百多次**。小芯片根据这些数字算出位置，跟踪每根手指，识别滑动、点按和旋转。\n\n水滴也能导电，所以屏幕湿了有时会乱跳。',
        en: 'The whole grid is read more than **a hundred times a second**. From the numbers a small chip calculates positions, follows every finger and recognises swiping, tapping and turning.\n\nDrops of water conduct too. That is why a wet screen sometimes goes crazy.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum klappt das Tippen mit einem gewöhnlichen Plastikstift nicht?',
            zh: '为什么用普通塑料笔点不动？',
            en: 'Why does tapping with an ordinary plastic pen not work?'
          },
          options: [
            { de: 'Er drückt zu schwach.', zh: '它压得太轻。', en: 'It presses too weakly.' },
            { de: 'Er leitet keinen Strom.', zh: '它不导电。', en: 'It does not conduct electricity.' },
            { de: 'Er ist zu kalt.', zh: '它太凉。', en: 'It is too cold.' }
          ],
          answer: 1,
          explain: {
            de: 'Das Gitter bemerkt nur Dinge, die Ladung zu sich ziehen.',
            zh: '导线网只能感觉到会吸引电荷的东西。',
            en: 'The grid notices only things that draw charge towards themselves.'
          }
        },
        {
          q: {
            de: 'Zwei benachbarte Leitungen melden genau gleich starke Signale. Wo liegt der Finger?',
            zh: '相邻两根线的信号正好一样强。手指在哪里？',
            en: 'Two neighbouring lines report exactly equal signals. Where is the finger?'
          },
          options: [
            { de: 'genau in der Mitte zwischen ihnen', zh: '正好在两根线中间', en: 'exactly halfway between them' },
            { de: 'auf der linken Leitung', zh: '在左边那根线上', en: 'on the left line' },
            { de: 'Das lässt sich nicht sagen.', zh: '无法判断。', en: 'It is impossible to say.' }
          ],
          answer: 0,
          explain: { de: 'Gleiches Signal heißt gleicher Abstand.', zh: '信号相同，说明距离相同。', en: 'Equal signals mean equal distances.' }
        },
        {
          q: {
            de: 'Drei Finger berühren drei verschiedene Spalten und drei verschiedene Zeilen. Gemessen werden nur ganze Spalten und Zeilen. Wie viele Punkte sind möglich?',
            zh: '三根手指碰到三个不同的列和三个不同的行。只测整列整行。可能的点有几个？',
            en: 'Three fingers touch three different columns and three different rows. Only whole columns and rows are measured. How many points are possible?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '9', zh: '9', en: '9' }],
          answer: 2,
          explain: { de: '3 · 3 = 9 Kreuzungen', zh: '3 · 3 = 9 个交叉点', en: '3 · 3 = 9 crossings' }
        }
      ]
    }
  ]
});
