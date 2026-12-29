/* HS-B03 · Goseck: ein Kalender aus Holzpfählen / 戈塞克：木桩围成的历法 / Goseck: a calendar of wooden posts */
Lab.lesson({
  id: 'HS-B03',
  requires: [{ src: 'sims/sonnenkreis3d.js', module: true }],
  sim: () => Sims.sonnenkreis3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'jahr', tag: 91, reset: true, locked: ['tag'] },
      text: {
        de: 'Bei **Goseck** in Sachsen-Anhalt fand man aus der Luft die Spuren eines Kreises: ein Graben von etwa 75 m Durchmesser und zwei Ringe aus Holzpfählen, fast **7000 Jahre** alt. Älter als Stonehenge und die Pyramiden.\n\nEr hatte drei Tore. Eines zeigt nach Norden. Und die anderen?',
        zh: '在萨克森-安哈尔特州的**戈塞克**，人们从空中发现了一个圆圈的痕迹：直径约 75 m 的壕沟和两圈木桩，距今将近 **7000 年**，比巨石阵和金字塔还古老。\n\n它有三座门。一座朝北，另外两座呢？',
        en: 'Near **Goseck** in Saxony-Anhalt the traces of a circle were found from the air: a ditch of about 75 m across and two rings of wooden posts, almost **7000 years** old. Older than Stonehenge and the pyramids.\n\nIt had three gates. One points north. And the others?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'jahr', tag: 91, hide: true, locked: ['tag'] },
      text: {
        de: 'Geht die Sonne bei uns das ganze Jahr über **genau im Osten** auf?',
        zh: '在我们这里，太阳一年到头都从**正东**升起吗？',
        en: 'Does the Sun rise **exactly in the east** all year round where we live?'
      },
      options: [
        { de: 'Ja, jeden Tag.', zh: '是的，每天都是。', en: 'Yes, every day.' },
        { de: 'Nein, im Winter weiter südlich, im Sommer weiter nördlich.', zh: '不是，冬天偏南，夏天偏北。', en: 'No, further south in winter, further north in summer.' },
        { de: 'Nein, im Winter weiter nördlich, im Sommer weiter südlich.', zh: '不是，冬天偏北，夏天偏南。', en: 'No, further north in winter, further south in summer.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'jahr', tag: 91, reset: true },
      text: {
        de: 'Finde den Tag, an dem die Sonne im **Südosttor** aufgeht. Sieh dir dann auch die **Sommersonnenwende** an (182 Tage später).',
        zh: '找出太阳从**东南门**升起的日子。再看看**夏至**（182 天之后）。',
        en: 'Find the day on which the Sun rises in the **south-east gate**. Then look at the **summer solstice** too (182 days later).'
      },
      goal: s => s.seen.includes('j:0') && s.seen.includes('j:182'),
      done: {
        de: 'Am Tag der **Wintersonnenwende** geht sie bei 131° auf und durch das Südwesttor wieder unter. Es ist der kürzeste Tag des Jahres. Danach werden die Tage länger. Im Sommer wandert der Aufgang bis 49°, weit in den Nordosten.',
        zh: '**冬至**那天，太阳在 131° 升起，又从西南门落下。这是一年里白天最短的一天，此后白天越来越长。夏天，日出点一直移到 49°，远在东北方。',
        en: 'On the day of the **winter solstice** it rises at 131° and sets again through the south-west gate. It is the shortest day of the year. After it the days get longer. In summer the sunrise wanders to 49°, far into the north-east.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'woche', start: 'winter', tage: 0, hide: true, locked: ['start', 'tage'] },
      text: {
        de: 'Du willst den **genauen Tag** der Wintersonnenwende am Aufgangspunkt erkennen. Wie weit wandert dieser Punkt in der **Woche danach**?',
        zh: '你想凭日出的位置认出冬至的**准确日期**。冬至**之后一周**，日出点移动多少？',
        en: 'You want to recognise the **exact day** of the winter solstice by the point of sunrise. How far does this point move in the **week after it**?'
      },
      options: [
        { de: 'weniger als eine Sonnenbreite', zh: '不到一个太阳的宽度', en: 'less than one width of the Sun' },
        { de: 'etwa 5 Sonnenbreiten', zh: '约 5 个太阳的宽度', en: 'about 5 widths of the Sun' },
        { de: 'etwa 9 Sonnenbreiten', zh: '约 9 个太阳的宽度', en: 'about 9 widths of the Sun' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'woche', start: 'winter', tage: 0, reset: true },
      text: {
        de: 'Vergleiche **7 Tage** nach der Wintersonnenwende mit 7 Tagen nach dem Frühlingsanfang.',
        zh: '比较冬至后 **7 天**和春分后 7 天。',
        en: 'Compare **7 days** after the winter solstice with 7 days after the start of spring.'
      },
      goal: s => s.seen.includes('w:winter:7') && s.seen.includes('w:mitte:7'),
      done: {
        de: '0,3° gegen 4,7°. Um die Sonnenwende steht der Aufgangspunkt fast still, daher der Name. Den genauen Tag sieht man so kaum. Ein Trick wäre: Tage zählen, bis die Sonne wieder an derselben Stelle aufgeht, und die **Mitte** nehmen.',
        zh: '0.3° 对 4.7°。冬至前后，日出点几乎停住不动，所以叫“至”。这样很难看出准确的日子。可以想个办法：数一数太阳隔多少天又从同一处升起，取**中间**那天。',
        en: '0.3° against 4.7°. Around the solstice the point of sunrise almost stands still, hence the name. The exact day can hardly be seen this way. One trick would be: count the days until the Sun rises at the same place again and take the **middle**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ort', br: '51', hide: true, locked: ['br'] },
      text: {
        de: 'Könnte man den Bauplan von Goseck unverändert nach **Ägypten** mitnehmen und hätte dort die Wintersonnenwende wieder im Südosttor?',
        zh: '把戈塞克的图纸原样带到**埃及**，冬至的太阳还会从东南门升起吗？',
        en: 'Could the plan of Goseck be taken unchanged to **Egypt** and would the winter solstice be in the south-east gate there again?'
      },
      options: [
        { de: 'Ja, die Sonne ist überall gleich.', zh: '会，太阳到处都一样。', en: 'Yes, the Sun is the same everywhere.' },
        { de: 'Nein, dort steht der Aufgangspunkt anders.', zh: '不会，那里的日出点不同。', en: 'No, the point of sunrise is different there.' },
        { de: 'Nur nachts.', zh: '只在夜里会。', en: 'Only at night.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ort', br: '51', reset: true },
      text: { de: 'Prüfe **Ägypten** und **Oslo**.', zh: '看看**埃及**和**奥斯陆**。', en: 'Check **Egypt** and **Oslo**.' },
      goal: s => s.seen.includes('o:30') && s.seen.includes('o:60'),
      done: {
        de: '118° und 145° statt 131°. Je weiter nördlich, desto größer der Unterschied zwischen Sommer und Winter. Die Tore von Goseck passen also nur zu Orten auf etwa derselben **Breite**. Das spricht dafür, dass man dort wirklich die Sonne beobachtet hat.',
        zh: '118° 和 145°，不是 131°。越往北，夏冬的差别越大。所以戈塞克的门只适合差不多同样**纬度**的地方。这说明，人们当时确实在那里观察过太阳。',
        en: '118° and 145° instead of 131°. The further north, the larger the difference between summer and winter. So the gates of Goseck fit only places at about the same **latitude**. This suggests that people really did observe the Sun there.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'jahr', tag: 0 },
      text: {
        de: 'Warum war dieser Tag wichtig? Die Menschen waren Bauern. Sie mussten wissen, wie lange die Vorräte reichen und wann bald gesät wird.\n\nOb der Kreis **Kalender**, **Festplatz** oder beides war, weiß niemand sicher: Es gibt keine Schrift aus dieser Zeit. Sicher sind nur die Spuren im Boden und die Richtung der Tore.\n\nAuch **Stonehenge** in England ist auf die Sonnenwenden ausgerichtet, es ist aber etwa 2000 Jahre jünger.',
        zh: '这一天为什么重要？那时的人是农民，要知道存粮还能吃多久、什么时候该播种。\n\n这个圆圈究竟是**历法**、**节庆场所**，还是两者都是，没有人能肯定：那个时代没有文字。能确定的只有地里的痕迹和门的朝向。\n\n英国的**巨石阵**也朝向冬至和夏至，但比它晚了大约 2000 年。',
        en: 'Why was this day important? The people were farmers. They had to know how long the stores would last and when it would soon be time to sow.\n\nWhether the circle was a **calendar**, a **place for festivals** or both, nobody knows for certain: there is no writing from this time. Only the traces in the ground and the direction of the gates are certain.\n\n**Stonehenge** in England is aligned with the solstices too, but it is about 2000 years younger.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'An welchem Tag geht die Sonne in Deutschland am weitesten südlich auf?',
            zh: '在德国，哪一天日出的位置最偏南？',
            en: 'On which day does the Sun rise furthest south in Germany?'
          },
          options: [
            { de: 'um den 21. Juni', zh: '6 月 21 日前后', en: 'around 21 June' },
            { de: 'um den 21. März', zh: '3 月 21 日前后', en: 'around 21 March' },
            { de: 'um den 21. Dezember', zh: '12 月 21 日前后', en: 'around 21 December' }
          ],
          answer: 2,
          explain: { de: 'Das ist die Wintersonnenwende.', zh: '那是冬至。', en: 'That is the winter solstice.' }
        },
        {
          q: {
            de: 'Die Sonne geht 20 Tage vor und 20 Tage nach einem bestimmten Tag an derselben Stelle auf. Was ist das für ein Tag?',
            zh: '某一天之前 20 天和之后 20 天，太阳从同一个位置升起。这是什么日子？',
            en: 'The Sun rises at the same place 20 days before and 20 days after a certain day. What kind of day is this?'
          },
          options: [
            { de: 'eine Sonnenwende', zh: '冬至或夏至', en: 'a solstice' },
            { de: 'Frühlingsanfang', zh: '春分', en: 'the start of spring' },
            { de: 'ein Schalttag', zh: '闰日', en: 'a leap day' }
          ],
          answer: 0,
          explain: { de: 'Dort kehrt der Aufgangspunkt um.', zh: '日出点在那一天掉头。', en: 'There the point of sunrise turns back.' }
        },
        {
          q: { de: 'Was lässt sich über Goseck am sichersten sagen?', zh: '关于戈塞克，哪一句最有把握？', en: 'What can be said about Goseck with the most certainty?' },
          options: [
            { de: 'Hier wohnte ein König.', zh: '这里住过一位国王。', en: 'A king lived here.' },
            {
              de: 'Zwei Tore zeigen zu Auf- und Untergang der Sonne an der Wintersonnenwende.',
              zh: '有两座门朝向冬至的日出和日落。',
              en: 'Two gates point to sunrise and sunset at the winter solstice.'
            },
            { de: 'Hier wurden Sterne mit Fernrohren beobachtet.', zh: '人们在这里用望远镜看星星。', en: 'Stars were observed here with telescopes.' }
          ],
          answer: 1,
          explain: { de: 'Das kann man heute noch nachmessen.', zh: '这一点今天仍然可以测量。', en: 'This can still be measured today.' }
        }
      ]
    }
  ]
});
