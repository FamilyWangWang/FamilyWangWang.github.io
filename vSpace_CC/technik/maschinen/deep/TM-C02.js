/* TM-C02 · Wissen: Die Pendeluhr */
Lab.deep({
  id: 'TM-C02',
  lead: {
    de: 'Ein fallendes Gewicht, ein schwingendes Pendel und ein paar Zahnräder: Mehr braucht es nicht, um den Tag in 86 400 gleiche Teile zu zerlegen.',
    zh: '一个下落的重锤，一个摆动的摆，几个齿轮：这些就足以把一天分成 86 400 个相等的小份。',
    en: 'A falling weight, a swinging pendulum and a few gears: no more is needed to divide the day into 86,400 equal parts.'
  },
  seen: {
    de: 'Das Hemmungsrad mit 30 Zähnen:\n\n<table><tr><th>Pendellänge</th><th>einmal hin und her</th><th>eine Radumdrehung</th></tr><tr><td>25 cm</td><td>1,00 s</td><td>30 s</td></tr><tr><td>50 cm</td><td>1,42 s</td><td>43 s</td></tr><tr><td>99 cm</td><td>2,00 s</td><td>60 s</td></tr></table>\n\nEin doppelt so schweres Antriebsgewicht änderte daran nichts. Ohne Hemmung lief das Rad immer schneller. Der Minutenzeiger brauchte genau 60 Minuten, als das grüne Rad 64 Zähne hatte.',
    zh: '30 齿的擒纵轮：\n\n<table><tr><th>摆长</th><th>一个来回</th><th>轮子转一圈</th></tr><tr><td>25 cm</td><td>1.00 s</td><td>30 s</td></tr><tr><td>50 cm</td><td>1.42 s</td><td>43 s</td></tr><tr><td>99 cm</td><td>2.00 s</td><td>60 s</td></tr></table>\n\n驱动重锤加倍，这些数都不变。没有擒纵机构，轮子越转越快。绿色齿轮为 64 齿时，分针正好走 60 分钟。',
    en: 'The escape wheel with 30 teeth:\n\n<table><tr><th>pendulum length</th><th>once to and fro</th><th>one turn of the wheel</th></tr><tr><td>25 cm</td><td>1.00 s</td><td>30 s</td></tr><tr><td>50 cm</td><td>1.42 s</td><td>43 s</td></tr><tr><td>99 cm</td><td>2.00 s</td><td>60 s</td></tr></table>\n\nA driving weight twice as heavy changed nothing. Without the escapement the wheel ran faster and faster. The minute hand needed exactly 60 minutes when the green wheel had 64 teeth.'
  },
  why: {
    de: '**Warum ist gerade das Pendel ein guter Taktgeber?** Bei kleinen Ausschlägen dauert jede Schwingung gleich lang, egal ob das Pendel etwas weiter oder weniger weit ausschlägt. Lässt der Schwung nach, bleibt der Takt trotzdem erhalten. Fast alles andere in einer Uhr schwankt: Öl wird zäh, Zahnräder werden schmutzig, Federn werden müde.\n\n**Warum zählt nur die Länge?** Ein schwereres Pendel wird stärker nach unten gezogen, ist aber auch träger. Beides hebt sich genau auf. Ein längeres Pendel dagegen hat bei gleichem Winkel einen weiteren Weg. Mehr dazu findest du beim [[fadenpendel|Fadenpendel]].\n\n**Warum braucht man die vierfache Länge für die doppelte Zeit?** Die [[periodendauer|Periodendauer]] wächst mit der Wurzel aus der Länge. Die Wurzel aus 4 ist 2. Darum passt ein Pendel mit 1 Sekunde in eine Wanduhr, eines mit 2 Sekunden braucht einen hohen Kasten. Eine Uhr mit 4 Sekunden bräuchte ein Pendel von 4 Metern, so etwas gibt es in Kirchtürmen.\n\n**Was genau tut der Anker?** Er hat zwei Haken, einen links und einen rechts. Schwingt das Pendel, geht ein Haken hoch und gibt einen Zahn frei. Im selben Moment taucht der andere ein und fängt das Rad auf. Das „Tick“ und das „Tack“ sind die Zähne, die auf die Haken schlagen.\n\n**Warum bleibt das Pendel nicht irgendwann stehen?** Die Haken sind schräg geschliffen. Wenn ein Zahn abgleitet, gibt er dem Pendel einen kleinen Schubs. Das ersetzt genau das, was durch Luft und Reibung verloren geht. Die [[hemmung_uhr|Hemmung]] arbeitet also in beide Richtungen: Das Pendel steuert das Rad, und das Rad treibt das Pendel.\n\n**Wirklich gar kein Einfluss des Gewichts?** Ein winziger. Ein schwereres Gewicht schubst stärker, das Pendel schlägt etwas weiter aus, und große Ausschläge dauern eine Spur länger. Deshalb lässt man Pendel nur wenige Grad weit schwingen.\n\n**Warum so viele Zahnräder?** Das Hemmungsrad dreht sich einmal pro Minute, der Stundenzeiger einmal in 12 Stunden, also 720-mal langsamer. Mit nur einem Räderpaar bräuchte das große Rad bei 8 Zähnen am kleinen 5760 Zähne. In Stufen genügen wenige kleine Räder, denn ihre [[uebersetzung|Übersetzungen]] werden multipliziert.\n\n**In welche Richtung fließt die Energie?** Umgekehrt zur Anzeige! Das Gewicht zieht am langsamsten Rad. Von dort geht es über immer schnellere Räder bis zur Hemmung. Darum kann ein Gewicht, das in einer Woche nur gut einen Meter sinkt, die Uhr so lange antreiben.\n\n**Wie genau ist so eine Uhr?** Eine gute Pendeluhr geht am Tag nur wenige Sekunden falsch. Der größte Störenfried ist die Temperatur: Eine Pendelstange aus Stahl wird bei 10 Grad mehr um etwa 0,12 mm länger. Das kostet rund 5 Sekunden am Tag.\n\n**Wie stellt man sie ein?** Unter der Pendelscheibe sitzt eine kleine Mutter. Dreht man sie hoch, wird das Pendel kürzer und die Uhr schneller. Bei einem 99-cm-Pendel macht 1 mm rund 44 Sekunden am Tag aus.\n\n**Warum funktioniert sie auf einem Schiff nicht?** Das Schwanken stört das Pendel. Seeleute brauchten aber die genaue Zeit, um ihren Längengrad zu bestimmen. John Harrison löste das im 18. Jahrhundert mit einer Unruh, einem kleinen Rad an einer Spiralfeder. Sie tickt noch heute in mechanischen Armbanduhren.',
    zh: '**为什么偏偏摆是好的节拍器？** 摆幅小的时候，不管摆得稍大还是稍小，每次摆动的时间都一样。摆劲弱了，节拍依然不变。钟里其他东西几乎都会波动：油会变稠，齿轮会变脏，发条会变松。\n\n**为什么只看长度？** 摆越重，向下拉的力越大，但也越不容易推动，两者正好抵消。而摆越长，同样角度下要走的路就越远。更多内容见[[fadenpendel|单摆]]。\n\n**为什么时间加倍，长度要四倍？** [[periodendauer|周期]]随长度的平方根增长，4 的平方根是 2。所以 1 秒的摆装得进挂钟，2 秒的摆就需要高高的钟箱。4 秒的钟则需要 4 米长的摆，教堂钟楼里就有这样的。\n\n**擒纵叉到底做什么？** 它有左右两个钩。摆一摆动，一个钩抬起，放过一个齿；同一瞬间另一个钩落下，把轮子接住。“滴”和“答”就是齿撞在钩上的声音。\n\n**摆为什么不会渐渐停下？** 钩的表面磨成斜面。齿滑过时，轻轻推摆一下，正好补上空气和摩擦带走的能量。所以[[hemmung_uhr|擒纵机构]]是双向工作的：摆控制轮子，轮子推动摆。\n\n**重锤真的一点影响都没有？** 有极小的影响。重锤越重，推得越用力，摆幅略大，而大摆幅的时间会长一点点。所以摆只让它摆动几度。\n\n**为什么要这么多齿轮？** 擒纵轮每分钟转一圈，时针 12 小时转一圈，慢了 720 倍。如果只用一对齿轮，小齿轮 8 个齿，大齿轮就得有 5760 个齿。分成几级，几个小齿轮就够了，因为各级[[uebersetzung|传动比]]是相乘的。\n\n**能量往哪个方向流？** 和读数的方向相反！重锤拉动的是最慢的轮子，再经过一个比一个快的轮子传到擒纵机构。所以一个重锤一周只下降一米多，却能带动钟走那么久。\n\n**这样的钟有多准？** 好的摆钟一天只差几秒。最大的干扰是温度：温度升高 10 度，钢制摆杆就伸长约 0.12 mm，一天会慢大约 5 秒。\n\n**怎样调准？** 摆锤下面有个小螺母。往上拧，摆变短，钟就走快。对 99 cm 的摆来说，1 mm 相当于每天约 44 秒。\n\n**为什么在船上不能用？** 船的摇晃会干扰摆。可是水手需要准确的时间来确定经度。约翰·哈里森在 18 世纪用摆轮解决了这个问题：一个连着螺旋弹簧的小轮子。今天的机械手表里，它仍在滴答作响。',
    en: '**Why is the pendulum of all things a good timekeeper?** With small swings every oscillation takes equally long, no matter whether the pendulum swings a little farther or less far. If the swing weakens, the beat is still kept. Almost everything else in a clock varies: oil thickens, gears get dirty, springs grow tired.\n\n**Why does only the length count?** A heavier pendulum is pulled down more strongly but is also harder to set in motion. The two cancel exactly. A longer pendulum, on the other hand, has a longer way to go at the same angle. You find more about this under [[fadenpendel|simple pendulum]].\n\n**Why do you need four times the length for twice the time?** The [[periodendauer|period]] grows with the square root of the length. The square root of 4 is 2. That is why a pendulum of 1 second fits into a wall clock, while one of 2 seconds needs a tall case. A clock of 4 seconds would need a pendulum of 4 metres, such things exist in church towers.\n\n**What exactly does the anchor do?** It has two hooks, one on the left and one on the right. When the pendulum swings, one hook goes up and releases a tooth. At the same moment the other dips in and catches the wheel. The "tick" and the "tock" are the teeth striking the hooks.\n\n**Why does the pendulum not stop at some point?** The hooks are ground at an angle. When a tooth slides off, it gives the pendulum a small nudge. This replaces exactly what is lost through air and friction. So the [[hemmung_uhr|escapement]] works in both directions: the pendulum controls the wheel, and the wheel drives the pendulum.\n\n**Really no influence of the weight at all?** A tiny one. A heavier weight nudges harder, the pendulum swings a little farther, and large swings take a trace longer. That is why pendulums are allowed to swing only a few degrees.\n\n**Why so many gears?** The escape wheel turns once a minute, the hour hand once in 12 hours, so 720 times more slowly. With only one pair of wheels the large wheel would need 5760 teeth for 8 teeth on the small one. In stages a few small wheels are enough, for their [[uebersetzung|gear ratios]] are multiplied.\n\n**In which direction does the energy flow?** Opposite to the display! The weight pulls on the slowest wheel. From there it goes through faster and faster wheels to the escapement. That is why a weight that sinks only a good metre in a week can drive the clock for so long.\n\n**How exact is such a clock?** A good pendulum clock is wrong by only a few seconds a day. The greatest troublemaker is temperature: a pendulum rod made of steel gets longer by about 0.12 mm when it is 10 degrees warmer. This costs about 5 seconds a day.\n\n**How is it adjusted?** Below the pendulum bob sits a small nut. If you turn it up, the pendulum becomes shorter and the clock faster. For a 99 cm pendulum 1 mm makes about 44 seconds a day.\n\n**Why does it not work on a ship?** The rolling disturbs the pendulum. But sailors needed the exact time to determine their longitude. John Harrison solved this in the 18th century with a balance, a small wheel on a spiral spring. It still ticks in mechanical wristwatches today.'
  },
  formula: {
    intro: { de: 'Wie lange dauert einmal hin und her?', zh: '一个来回要多久？', en: 'How long does once to and fro take?' },
    eq: { de: 'T ≈ 2 · √L', zh: 'T ≈ 2 · √L', en: 'T ≈ 2 · √L' },
    read: {
      de: 'Ziehe die Wurzel aus der Länge in Metern und verdopple sie. Das Ergebnis sind Sekunden. Das gilt auf der Erde, bei kleinen Ausschlägen.',
      zh: '取以米为单位的长度的平方根，再乘以 2，得到的就是秒数。适用于地球上的小幅摆动。',
      en: 'Take the square root of the length in metres and double it. The result is in seconds. This holds on Earth for small swings.'
    },
    symbols: [
      ['T', { de: 'Periodendauer, in s', zh: '周期，单位 s', en: 'period, in s' }],
      ['L', { de: 'Länge des Pendels, in m', zh: '摆长，单位 m', en: 'length of the pendulum, in m' }]
    ],
    example: {
      de: 'Eine Wanduhr hat ein Pendel von 0,36 m. Ihr Hemmungsrad hat 40 Zähne.\n\n1. Eine Schwingung: 2 · √0,36 = 2 · 0,6 = 1,2 s\n\n2. Pro Schwingung ein Zahn: 40 · 1,2 = 48 s für eine Umdrehung\n\n3. Der Minutenzeiger braucht 3600 s. Nötige Übersetzung: 3600 : 48 = 75\n\n4. Zum Beispiel zwei Stufen: 10 · 7,5, also 80 : 8 und 60 : 8 Zähne',
      zh: '一座挂钟的摆长 0.36 m，擒纵轮有 40 个齿。\n\n1. 一次摆动：2 · √0.36 = 2 · 0.6 = 1.2 s\n\n2. 每次摆动走一个齿：40 · 1.2 = 48 s 转一圈\n\n3. 分针要 3600 s。所需传动比：3600 : 48 = 75\n\n4. 比如分两级：10 · 7.5，即齿数 80 : 8 和 60 : 8',
      en: 'A wall clock has a pendulum of 0.36 m. Its escape wheel has 40 teeth.\n\n1. One swing: 2 · √0.36 = 2 · 0.6 = 1.2 s\n\n2. One tooth per swing: 40 · 1.2 = 48 s for one turn\n\n3. The minute hand needs 3600 s. Ratio needed: 3600 : 48 = 75\n\n4. For example two stages: 10 · 7.5, that is, 80 : 8 and 60 : 8 teeth'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Pendel treibt die Uhr an.“', zh: '“是摆带动钟走的。”', en: '"The pendulum drives the clock."' },
      fix: {
        de: 'Angetrieben wird sie vom Gewicht oder einer Feder. Das Pendel bestimmt nur, wann es weitergeht.',
        zh: '动力来自重锤或发条，摆只决定什么时候前进。',
        en: 'It is driven by the weight or a spring. The pendulum only decides when it moves on.'
      }
    },
    {
      claim: { de: '„Ein schwereres Pendel schwingt langsamer.“', zh: '“摆越重，摆得越慢。”', en: '"A heavier pendulum swings more slowly."' },
      fix: { de: 'Bei gleicher Länge schwingt es genauso schnell.', zh: '长度相同，就一样快。', en: 'With the same length it swings just as fast.' }
    },
    {
      claim: { de: '„Halb so langes Pendel, doppelt so schnelle Uhr.“', zh: '“摆长减半，钟就快一倍。”', en: '"Half the pendulum length, twice as fast a clock."' },
      fix: {
        de: 'Sie wird nur etwa 1,4-mal so schnell. Für doppelt so schnell braucht man ein Viertel der Länge.',
        zh: '只快约 1.4 倍。要快一倍，摆长得是四分之一。',
        en: 'It becomes only about 1.4 times as fast. For twice as fast you need a quarter of the length.'
      }
    },
    {
      claim: { de: '„Übersetzungen hintereinander werden addiert.“', zh: '“串联的传动比要相加。”', en: '"Gear ratios one after the other are added."' },
      fix: {
        de: 'Sie werden multipliziert: 8-mal und 7,5-mal langsamer ergibt 60-mal.',
        zh: '要相乘：慢 8 倍再慢 7.5 倍，就是 60 倍。',
        en: 'They are multiplied: 8 times and 7.5 times slower gives 60 times.'
      }
    }
  ],
  life: {
    de: '**Sekundenpendel.** Hänge eine Schraubenmutter an einen Faden, 99 cm von der Aufhängung bis zur Mitte der Mutter. Zähle 30 ganze Schwingungen und stoppe: Es sollte rund eine Minute sein.\n\n**Hören.** Zähle an einer tickenden Uhr, wie oft sie in 10 Sekunden tickt. Mechanische Armbanduhren schaffen 50 bis 80 Schläge, eine Quarzuhr meist genau 10.\n\n**Metronom.** Hier sitzt ein verschiebbares Gewicht auf der Stange. Je weiter oben, desto langsamer der Takt.\n\n**Alte Turmuhr.** In vielen Kirchtürmen kann man das Uhrwerk besichtigen. Suche das Gewicht, die Hemmung und das langsamste Rad.',
    zh: '**秒摆。** 用线挂一个螺母，从悬挂点到螺母中心 99 cm。数 30 次完整的摆动并计时：应该是一分钟左右。\n\n**听一听。** 数数钟表在 10 秒里滴答几次。机械手表有 50 到 80 次，石英钟通常正好 10 次。\n\n**节拍器。** 它的杆上有个可以移动的小重块。越往上，节拍越慢。\n\n**老塔钟。** 许多教堂钟楼里可以参观钟的机芯。找找重锤、擒纵机构和最慢的那个轮子。',
    en: '**Seconds pendulum.** Hang a nut on a thread, 99 cm from the point of suspension to the middle of the nut. Count 30 complete swings and time them: it should be about one minute.\n\n**Listening.** With a ticking clock count how often it ticks in 10 seconds. Mechanical wristwatches manage 50 to 80 beats, a quartz clock usually exactly 10.\n\n**Metronome.** Here a movable weight sits on the rod. The higher up, the slower the beat.\n\n**Old tower clock.** In many church towers you can visit the clockwork. Look for the weight, the escapement and the slowest wheel.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Pendel braucht 1 s für einmal hin und her. Wie lang muss es werden, damit es 3 s braucht?',
        zh: '一个摆一个来回要 1 s。要让它变成 3 s，长度得变成多少？',
        en: 'A pendulum needs 1 s for once to and fro. How long does it have to become to need 3 s?'
      },
      options: [
        { de: '9-mal so lang', zh: '9 倍长', en: '9 times as long' },
        { de: '3-mal so lang', zh: '3 倍长', en: '3 times as long' },
        { de: '6-mal so lang', zh: '6 倍长', en: '6 times as long' }
      ],
      answer: 0,
      explain: { de: 'Die Zeit wächst mit der Wurzel: √9 = 3.', zh: '时间按平方根增长：√9 = 3。', en: 'The time grows with the square root: √9 = 3.' }
    },
    {
      q: { de: 'Im Sommer dehnt sich die Pendelstange aus. Die Uhr geht dann …', zh: '夏天摆杆受热伸长。这时钟会……', en: 'In summer the pendulum rod expands. The clock then …' },
      options: [{ de: 'zu schnell', zh: '走快', en: 'runs fast' }, { de: 'zu langsam', zh: '走慢', en: 'runs slow' }, { de: 'gleich', zh: '不变', en: 'runs the same' }],
      answer: 1,
      explain: { de: 'Ein längeres Pendel schwingt langsamer.', zh: '摆越长，摆得越慢。', en: 'A longer pendulum swings more slowly.' }
    },
    {
      q: {
        de: 'Zwei Stufen machen 6-mal und 12-mal langsamer. Zusammen sind das …',
        zh: '两级分别慢 6 倍和 12 倍。合起来是……',
        en: 'Two stages make it 6 times and 12 times slower. Together that is …'
      },
      options: [{ de: '18-mal', zh: '18 倍', en: '18 times' }, { de: '36-mal', zh: '36 倍', en: '36 times' }, { de: '72-mal', zh: '72 倍', en: '72 times' }],
      answer: 2,
      explain: { de: '6 · 12 = 72', zh: '6 · 12 = 72', en: '6 · 12 = 72' }
    }
  ],
  ledger: [
    { v: 86400, calc: () => 24 * 3600, note: '' },
    { v: 1.42, calc: () => 2 * Math.PI * Math.sqrt(0.5 / 9.81), note: '' },
    { v: 43, calc: () => 30 * 2 * Math.PI * Math.sqrt(0.5 / 9.81), note: 'rounded' },
    { v: 2, calc: () => 2 * Math.PI * Math.sqrt(0.99 / 9.81), note: '' },
    { v: 720, calc: () => 12 * 60, note: '' },
    { v: 5760, calc: () => 720 * 8, note: '' },
    { v: 0.12, calc: () => 990 * 12e-6 * 10, note: 'mm, rounded' },
    { v: 5, calc: () => 86400 * 0.5 * 0.12 / 990, note: 's per day, rounded' },
    { v: 44, calc: () => 86400 * 0.5 / 990, note: 's per day for 1 mm, rounded' },
    { v: 1.2, calc: () => 2 * Math.sqrt(0.36), note: '' },
    { v: 48, calc: () => 40 * 1.2, note: '' },
    { v: 75, calc: () => 3600 / 48, note: '' },
    { v: 1.4, calc: () => Math.SQRT2, note: 'rounded' },
    { v: 60, calc: () => 8 * 7.5, note: '' },
    { v: 72, calc: () => 6 * 12, note: '' },
    { v: 4, calc: () => 2 * Math.sqrt(4), note: 's for 4 m' }
  ]
});
