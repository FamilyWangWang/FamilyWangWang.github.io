/* EX-B04 · Diagramme, die nicht lügen / 不说谎的图表 / Diagrams that do not lie */
Lab.lesson({
  id: 'EX-B04',
  requires: [{ src: 'sims/diagramm3d.js', module: true }],
  sim: () => Sims.diagramm3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'achse', u: 0, reset: true, locked: ['u'] },
      text: {
        de: 'Drei Bälle fallen aus 1 m Höhe. Links siehst du, wie hoch sie wieder springen: 57, 60 und 62 cm.\n\nRechts steht dasselbe als **Säulendiagramm**. Es passt gut zu Ballsorten, denn zwischen „Ball A“ und „Ball B“ gibt es nichts.',
        zh: '三个球从 1 m 高处落下。左边是它们弹起的高度：57、60 和 62 cm。\n\n右边是同样的数据画成的**柱状图**。它很适合比较球的种类，因为“球 A”和“球 B”之间没有别的东西。',
        en: 'Three balls fall from a height of 1 m. On the left you see how high they bounce back: 57, 60 and 62 cm.\n\nOn the right the same is shown as a **bar chart**. It suits kinds of balls well, because there is nothing between “ball A” and “ball B”.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'achse', u: 0, reset: true },
      text: {
        de: 'Lass die Achse des Diagramms erst bei **55 cm** beginnen. Wie wirken die Bälle nun?',
        zh: '让图表的坐标轴从 **55 cm** 开始。现在这些球给人什么印象？',
        en: 'Let the axis of the diagram start only at **55 cm**. What do the balls look like now?'
      },
      goal: s => s.seen.includes('a:55'),
      done: {
        de: 'Säule C ist jetzt 3,5-mal so hoch wie Säule A. In Wirklichkeit springt Ball C nur 5 cm höher. Kein Wert ist falsch, und doch entsteht ein falscher Eindruck.',
        zh: '柱子 C 现在是 A 的 3.5 倍高。实际上球 C 只多弹了 5 cm。没有一个数字是错的，却给人错误的印象。',
        en: 'Column C is now 3.5 times as high as column A. In reality ball C bounces only 5 cm higher. No value is wrong, and yet a wrong impression arises.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'achse', u: 55, locked: ['u'] },
      text: {
        de: 'Bei Säulen vergleicht das Auge die **Längen**. Darum gehört die Null auf die Achse. Muss man sie abschneiden, um kleine Unterschiede zu zeigen, dann nimmt man besser Punkte statt Säulen und schreibt den Anfang der Achse deutlich hin.',
        zh: '看柱状图时，眼睛比较的是**长度**，所以坐标轴要从零开始。如果为了显示细小差别非得截断，最好用点而不用柱子，并把坐标轴的起点写清楚。',
        en: 'With columns the eye compares the **lengths**. That is why zero belongs on the axis. If it has to be cut off to show small differences, it is better to use points instead of columns and to write the start of the axis clearly.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tee', verb: 'punkte', t: 0, lin: false, locked: ['verb', 't', 'lin'], hide: true },
      text: {
        de: 'Nun kühlt heißer Tee ab. Gemessen wurde fünfmal: nach 0, 5, 10, 20 und 30 Minuten.\n\nWas **du festlegst**, hier die Zeit, kommt auf die waagerechte Achse. Was **du misst**, hier die Temperatur, kommt auf die senkrechte.',
        zh: '现在热茶在变凉。一共测了五次：0、5、10、20 和 30 分钟。\n\n**你设定的**量放在横轴上，这里是时间；**你测量的**量放在纵轴上，这里是温度。',
        en: 'Now hot tea cools down. It was measured five times: after 0, 5, 10, 20 and 30 minutes.\n\nWhat **you set**, here the time, goes on the horizontal axis. What **you measure**, here the temperature, goes on the vertical one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tee', verb: 'punkte', t: 0, lin: false, hide: true, locked: ['verb', 't', 'lin'] },
      text: {
        de: 'Nach 10 Minuten hatte der Tee 63 °C, nach 20 Minuten 51 °C. Wie warm war er wohl nach **15 Minuten**?',
        zh: '10 分钟时茶是 63 °C，20 分钟时是 51 °C。**15 分钟**时大约多少度？',
        en: 'After 10 minutes the tea was at 63 °C, after 20 minutes at 51 °C. How warm was it probably after **15 minutes**?'
      },
      options: [
        { de: 'Das kann man gar nicht sagen.', zh: '完全说不出来。', en: 'One cannot say at all.' },
        { de: 'etwa 56 °C', zh: '大约 56 °C', en: 'about 56 °C' },
        { de: 'etwa 66 °C', zh: '大约 66 °C', en: 'about 66 °C' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tee', verb: 'punkte', t: 0, lin: false, reset: true, locked: ['lin'] },
      text: {
        de: 'Verbinde die Punkte mit einer **glatten Kurve** und lies den Wert bei **15 Minuten** ab.',
        zh: '用**平滑曲线**连接各点，读出 **15 分钟**时的数值。',
        en: 'Join the points with a **smooth curve** and read the value at **15 minutes**.'
      },
      goal: s => s.seen.includes('t:15') && s.verb === 'kurve',
      done: {
        de: '56 °C. Tee kühlt nicht ruckweise ab, deshalb passt eine glatte Kurve besser als eine Zickzacklinie. Ablesen **zwischen** den Messpunkten ist meist ziemlich sicher.',
        zh: '56 °C。茶不会一顿一顿地变凉，所以平滑曲线比折线更合适。在测量点**之间**读数，通常相当可靠。',
        en: '56 °C. Tea does not cool in jerks, so a smooth curve fits better than a zigzag line. Reading **between** the measured points is usually quite safe.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tee', verb: 'punkte', t: 0, lin: false, hide: true, locked: ['verb', 't', 'lin'] },
      text: {
        de: 'In den ersten 5 Minuten verlor der Tee 9 °C. Jemand rechnet so weiter und sagt: „Nach 60 Minuten hat er −31 °C.“ Das Zimmer hat 20 °C. Wie warm ist der Tee nach einer Stunde wirklich?',
        zh: '前 5 分钟茶降了 9 °C。有人照这样推算，说：“60 分钟后是 −31 °C。”室温是 20 °C。一小时后茶实际多少度？',
        en: 'In the first 5 minutes the tea lost 9 °C. Someone goes on calculating like this and says: “After 60 minutes it is at −31 °C.” The room is at 20 °C. How warm is the tea really after an hour?'
      },
      options: [
        { de: 'etwas über 20 °C', zh: '比 20 °C 高一点', en: 'a little over 20 °C' },
        { de: 'etwa 0 °C', zh: '大约 0 °C', en: 'about 0 °C' },
        { de: 'wirklich −31 °C', zh: '真的是 −31 °C', en: 'really −31 °C' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tee', verb: 'kurve', t: 0, lin: false, reset: true, locked: ['verb'] },
      text: {
        de: 'Lege das **Lineal** an die ersten zwei Punkte und gehe bis **60 Minuten**.',
        zh: '把**直尺**贴着前两个点，然后移到 **60 分钟**。',
        en: 'Lay the **ruler** along the first two points and go to **60 minutes**.'
      },
      goal: s => s.seen.includes('l:60'),
      done: {
        de: 'Das Lineal sagt −31 °C, der Tee hat 28 °C. Kälter als das Zimmer wird er nie. Ablesen **außerhalb** der Messpunkte ist gefährlich, denn niemand hat geprüft, ob es dort genauso weitergeht.',
        zh: '直尺说 −31 °C，茶是 28 °C，永远不会比房间更冷。在测量点**之外**读数很危险，因为没人检验过那里是否还是同样的规律。',
        en: 'The ruler says −31 °C, the tea is at 28 °C. It never gets colder than the room. Reading **outside** the measured points is dangerous, because nobody has tested whether things go on in the same way there.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Daten passen in ein Säulendiagramm und nicht in eine Kurve?', zh: '哪种数据适合画柱状图，而不适合画曲线？', en: 'Which data fit a bar chart and not a curve?' },
          options: [
            { de: 'Lieblingssportarten in der Klasse', zh: '班里最喜欢的运动', en: 'favourite sports in the class' },
            { de: 'Temperatur im Laufe eines Tages', zh: '一天中的气温变化', en: 'temperature in the course of a day' },
            { de: 'Höhe einer Pflanze von Woche zu Woche', zh: '植物每周的高度', en: 'height of a plant from week to week' }
          ],
          answer: 0,
          explain: { de: 'Zwischen zwei Sportarten gibt es keine Zwischenwerte.', zh: '两种运动之间没有中间值。', en: 'Between two sports there are no values in between.' }
        },
        {
          q: {
            de: 'Du untersuchst, wie weit eine Kugel rollt, wenn du die Rampe höher stellst. Was kommt auf die waagerechte Achse?',
            zh: '你研究坡道升高时小球滚多远。横轴上放什么？',
            en: 'You examine how far a ball rolls when you raise the ramp. What goes on the horizontal axis?'
          },
          options: [
            { de: 'die Rollweite', zh: '滚动距离', en: 'the rolling distance' },
            { de: 'die Höhe der Rampe', zh: '坡道的高度', en: 'the height of the ramp' },
            { de: 'die Nummer des Versuchs', zh: '实验的编号', en: 'the number of the experiment' }
          ],
          answer: 1,
          explain: { de: 'Die Höhe legst du selbst fest.', zh: '高度是你自己设定的。', en: 'You set the height yourself.' }
        },
        {
          q: {
            de: 'Ein Säulendiagramm zeigt Preise von 1,90 € und 2,00 €. Die zweite Säule ist doppelt so hoch wie die erste. Wo beginnt die Achse?',
            zh: '柱状图显示价格 1.90 欧元和 2.00 欧元。第二根柱子是第一根的两倍高。坐标轴从哪里开始？',
            en: 'A bar chart shows prices of €1.90 and €2.00. The second column is twice as high as the first. Where does the axis start?'
          },
          options: [{ de: 'bei 0 €', zh: '0 欧元', en: 'at €0' }, { de: 'bei 1,80 €', zh: '1.80 欧元', en: 'at €1.80' }, { de: 'bei 1,90 €', zh: '1.90 欧元', en: 'at €1.90' }],
          answer: 1,
          explain: { de: 'Dann sind die Säulen 10 ct und 20 ct hoch.', zh: '这样两根柱子的高度是 10 分和 20 分。', en: 'Then the columns are 10 ct and 20 ct high.' }
        }
      ]
    }
  ]
});
