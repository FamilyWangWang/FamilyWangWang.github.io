/* M-B16 · Wissen: Wie genau ist meine Messung? */
Lab.deep({
  id: 'M-B16',
  lead: {
    de: 'Keine Messung ist ganz genau. Das ist nicht schlimm, solange man weiß, **wie** ungenau sie ist. Zufällige Abweichungen macht man mit Wiederholungen klein. Systematische muss man finden und beseitigen.',
    zh: '没有哪次测量是完全准确的。这没关系，只要知道它**有多不准**。随机误差可以通过重复测量来减小，系统误差则必须找出来并消除。',
    en: 'No measurement is completely exact. That does not matter as long as you know **how** inexact it is. You make random errors small by repeating. Systematic errors you have to find and remove.'
  },
  seen: {
    de: 'Du hast ein Pendel mit der Stoppuhr gemessen, auf drei Arten:\n\n<table><tr><th>Methode</th><th>Werte für eine Schwingung</th><th>Mittelwert</th></tr><tr><td>1 Schwingung, 10 Messungen</td><td>1,28 bis 1,56 s</td><td>1,42 s</td></tr><tr><td>10 Schwingungen, 5 Messungen</td><td>1,407 bis 1,431 s</td><td>1,420 s</td></tr><tr><td>10 Schwingungen, falsch gezählt</td><td>1,265 bis 1,289 s</td><td>1,278 s</td></tr></table>\n\nDie Lichtschranke zeigte 1,42 s. Die dritte Methode sah genau aus, denn die Punkte lagen eng zusammen. Trotzdem lag sie am weitesten daneben.',
    zh: '你用秒表测量了摆，用了三种方法：\n\n<table><tr><th>方法</th><th>一次摆动的数值</th><th>平均值</th></tr><tr><td>1 次摆动，测 10 次</td><td>1.28 到 1.56 s</td><td>1.42 s</td></tr><tr><td>10 次摆动，测 5 次</td><td>1.407 到 1.431 s</td><td>1.420 s</td></tr><tr><td>10 次摆动，数错了</td><td>1.265 到 1.289 s</td><td>1.278 s</td></tr></table>\n\n光电门显示 1.42 s。第三种方法看起来很精确，因为点都挤在一起，但它偏离得最远。',
    en: 'You measured a pendulum with the stopwatch in three ways:\n\n<table><tr><th>method</th><th>values for one swing</th><th>mean</th></tr><tr><td>1 swing, 10 measurements</td><td>1.28 to 1.56 s</td><td>1.42 s</td></tr><tr><td>10 swings, 5 measurements</td><td>1.407 to 1.431 s</td><td>1.420 s</td></tr><tr><td>10 swings, counted wrongly</td><td>1.265 to 1.289 s</td><td>1.278 s</td></tr></table>\n\nThe light gate showed 1.42 s. The third method looked accurate, because the dots lay close together. Even so it was the furthest off.'
  },
  why: {
    de: '**Warum kommt nie zweimal dasselbe heraus?** Dein Auge sieht die Kugel, dein Gehirn entscheidet, dein Finger drückt. Das dauert jedes Mal ein bisschen anders. Beim Pendel kannst du den Moment vorher ahnen, darum drückst du manchmal auch zu früh.\n\n**Warum hilft der Mittelwert?** Stell dir vor, viele Kinder schätzen, wie viele Bonbons in einem Glas sind. Manche raten zu viel, andere zu wenig. Der Durchschnitt aller Tipps liegt oft erstaunlich nah an der Wahrheit. Zu hoch und zu niedrig heben sich zum Teil auf. Bei Messwerten ist es genauso.\n\n**Warum hilft es, zehn Schwingungen zu stoppen?** Du drückst nur zweimal, am Anfang und am Ende. Der Fehler vom Drücken bleibt etwa ein Zehntel einer Sekunde. Er verteilt sich aber auf zehn Schwingungen, für jede bleibt nur ein Hundertstel übrig. Mit demselben Trick misst man die Dicke eines Blatts Papier: Man misst einen ganzen Stapel und teilt durch die Zahl der Blätter.\n\n**Was ist an einer systematischen Abweichung so tückisch?** Denk an einen Bogenschützen. Zittert seine Hand, sind die Pfeile rund um die Mitte verstreut. Ist aber das Visier verstellt, stecken alle Pfeile dicht nebeneinander, nur eben links oben. Er selbst merkt nichts, solange er die Mitte der Scheibe nicht sieht. So geht es dir, wenn du dich immer gleich verzählst, wenn die Uhr zu schnell läuft oder wenn das Lineal erst bei 1 cm beginnt.\n\n**Wie findet man solche Fehler?** Man misst auf einem ganz anderen Weg, zum Beispiel mit der Lichtschranke. Passen beide Ergebnisse nicht zusammen, stimmt etwas nicht. Oder man misst etwas, dessen Wert man schon kennt.',
    zh: '**为什么从来不会两次得到相同的结果？** 眼睛看到小球，大脑作决定，手指按下去。每次花的时间都略有不同。对于摆，你能预感到那一刻，所以有时还会按早了。\n\n**为什么平均值有用？** 设想许多孩子猜罐子里有多少颗糖。有的猜多了，有的猜少了。所有答案的平均数常常惊人地接近真实值，因为偏高和偏低部分抵消了。测量值也是这样。\n\n**为什么测十次摆动有用？** 你只按两次：开始和结束。按表的误差仍然约为十分之一秒，但它分摊到十次摆动上，每次只剩百分之一秒。用同样的办法可以测一张纸的厚度：量一整叠，再除以张数。\n\n**系统误差为什么难对付？** 想想射箭的人。如果手抖，箭会散布在靶心周围。但如果瞄准器歪了，所有的箭都会紧挨在一起，只是偏在左上方。只要看不到靶心，他自己就觉察不到。如果你每次都同样地数错，如果表走得太快，或者尺子从 1 cm 处才开始，情况就是这样。\n\n**怎样发现这种错误？** 用完全不同的方法再测一次，例如用光电门。如果两个结果对不上，就有问题。也可以去测一个已经知道数值的东西。',
    en: '**Why do you never get the same twice?** Your eye sees the ball, your brain decides, your finger presses. Each time this takes slightly differently long. With the pendulum you can guess the moment beforehand, so sometimes you also press too early.\n\n**Why does the mean help?** Imagine many children guessing how many sweets are in a jar. Some guess too many, others too few. The average of all guesses is often surprisingly close to the truth. Too high and too low partly cancel. It is the same with measured values.\n\n**Why does it help to time ten swings?** You press only twice, at the start and at the end. The error from pressing stays about a tenth of a second. But it is shared among ten swings, so only a hundredth is left for each. With the same trick you measure the thickness of a sheet of paper: you measure a whole stack and divide by the number of sheets.\n\n**What is so tricky about a systematic error?** Think of an archer. If their hand trembles, the arrows are scattered around the centre. But if the sight is out of line, all the arrows stick close together, only at the top left. They do not notice anything as long as they cannot see the centre of the target. It is the same for you if you always miscount in the same way, if the watch runs too fast or if the ruler only starts at 1 cm.\n\n**How do you find such errors?** You measure in a completely different way, for example with the light gate. If the two results do not agree, something is wrong. Or you measure something whose value you already know.'
  },
  formula: {
    intro: { de: 'Mittelwert von mehreren Messwerten:', zh: '几个测量值的平均值：', en: 'Mean of several measured values:' },
    eq: 'x̄ = (x₁ + x₂ + … + xₙ) / n',
    read: { de: 'Alle Werte zusammenzählen und durch ihre Anzahl teilen.', zh: '把所有数值加起来，再除以个数。', en: 'Add up all the values and divide by how many there are.' },
    symbols: [
      ['x₁, x₂ …', { de: 'einzelne Messwerte', zh: '各个测量值', en: 'single measured values' }],
      ['n', { de: 'Anzahl der Messwerte', zh: '测量值的个数', en: 'number of measured values' }],
      ['x̄', { de: 'Mittelwert, gesprochen „x quer“', zh: '平均值，读作“x 拔”', en: 'mean, spoken "x bar"' }]
    ],
    example: {
      de: 'Fünf Messungen für den Weg eines Balls: 2,31 m; 2,35 m; 2,28 m; 2,34 m; 2,32 m.\n\n1. Summe: 2,31 + 2,35 + 2,28 + 2,34 + 2,32 = 11,60 m.\n\n2. Mittelwert: 11,60 m : 5 = 2,32 m.\n\n3. Am weitesten weg liegt 2,28 m, das sind 0,04 m Unterschied.\n\n4. Ergebnis: **2,32 m ± 0,04 m**. Das heißt: Alle Werte lagen höchstens 4 cm vom Mittelwert entfernt.',
      zh: '小球滚动距离的五次测量：2.31 m、2.35 m、2.28 m、2.34 m、2.32 m。\n\n1. 总和：2.31 + 2.35 + 2.28 + 2.34 + 2.32 = 11.60 m。\n\n2. 平均值：11.60 m ÷ 5 = 2.32 m。\n\n3. 离得最远的是 2.28 m，相差 0.04 m。\n\n4. 结果：**2.32 m ± 0.04 m**，意思是所有数值离平均值最多 4 cm。',
      en: 'Five measurements of how far a ball rolls: 2.31 m; 2.35 m; 2.28 m; 2.34 m; 2.32 m.\n\n1. Sum: 2.31 + 2.35 + 2.28 + 2.34 + 2.32 = 11.60 m.\n\n2. Mean: 11.60 m ÷ 5 = 2.32 m.\n\n3. The furthest away is 2.28 m, a difference of 0.04 m.\n\n4. Result: **2.32 m ± 0.04 m**. This means that all values were at most 4 cm from the mean.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wer sorgfältig misst, hat keine Abweichung.“', zh: '“只要仔细，就没有误差。”', en: '"If you measure carefully, there is no error."' },
      fix: {
        de: 'Sorgfalt macht sie kleiner, aber nie null. Auch die besten Uhren der Welt haben eine angegebene Unsicherheit.',
        zh: '仔细能使误差变小，但永远不会是零。世界上最好的钟也标明了不确定度。',
        en: 'Care makes it smaller but never zero. Even the best clocks in the world have a stated uncertainty.'
      }
    },
    {
      claim: { de: '„Liegen die Werte eng zusammen, sind sie richtig.“', zh: '“数值很接近，就说明正确。”', en: '"If the values lie close together, they are right."' },
      fix: {
        de: 'Sie können alle in dieselbe Richtung verschoben sein, so wie beim falschen Zählen.',
        zh: '它们可能全都偏向同一边，就像数错次数时那样。',
        en: 'They can all be shifted in the same direction, as with the wrong counting.'
      }
    },
    {
      claim: { de: '„Einen Wert, der mir nicht gefällt, lasse ich einfach weg.“', zh: '“我不喜欢的数值，直接去掉就行。”', en: '"If I do not like a value, I simply leave it out."' },
      fix: {
        de: 'Das darfst du nur, wenn du einen Grund kennst, etwa einen Stoß gegen den Tisch. Dann schreibst du es dazu.',
        zh: '只有知道原因时才可以，例如桌子被碰了一下。而且要写下来。',
        en: 'You may do this only if you know a reason, for example a knock against the table. Then you write it down.'
      }
    }
  ],
  life: {
    de: 'Im Sport stoppte man früher von Hand. Weil Zeitnehmer auf den Startschuss etwas verspätet reagieren, waren die Zeiten meist zu kurz. Heute startet die Uhr elektronisch, und eine Zielkamera misst auf Tausendstel.\n\nIn der Küche genügt es, wenn die Waage auf 1 g genau ist. In der Apotheke wäre das bei manchen Wirkstoffen viel zu grob. Wie genau man messen muss, hängt also davon ab, wofür man den Wert braucht.\n\nWaagen auf dem Markt und Zapfsäulen an der Tankstelle werden vom Eichamt geprüft, damit niemand systematisch zu wenig bekommt. Such einmal nach dem Aufkleber!\n\nIn der nächsten Lektion, **Kraft und Federkraftmesser**, misst du Kräfte. Stelle das Gerät vorher auf null, dann vermeidest du eine systematische Abweichung.',
    zh: '体育比赛以前靠人工计时。计时员听到发令枪后反应会慢一点，所以记录的时间多半偏短。现在由电子设备启动计时，终点摄像机可以精确到千分之一秒。\n\n在厨房里，秤精确到 1 g 就够了。在药房里，对某些药物来说这太粗了。所以要测多准，取决于这个数值用来做什么。\n\n市场上的秤和加油站的加油机都要由计量部门检定，免得有人总是吃亏。找找看上面的标签吧！\n\n下一课**力与弹簧测力计**里，你要测量力。先把仪器调零，就能避免一种系统误差。',
    en: 'In sport people used to time by hand. Because timekeepers react to the starting gun a little late, the times were usually too short. Today the clock starts electronically, and a finish camera measures to thousandths.\n\nIn the kitchen it is enough if the scales are accurate to 1 g. In a pharmacy that would be far too coarse for some substances. So how accurately you have to measure depends on what you need the value for.\n\nMarket scales and petrol pumps are checked by an official office, so that nobody systematically gets too little. Look for the sticker some time!\n\nIn the next lesson, **Force and spring balance**, you measure forces. Set the instrument to zero first, then you avoid a systematic error.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Stapel aus 200 gleichen Blättern ist 20,0 mm dick. Wie dick ist ein Blatt?',
        zh: '200 张相同的纸叠起来厚 20.0 mm。一张纸有多厚？',
        en: 'A stack of 200 identical sheets is 20.0 mm thick. How thick is one sheet?'
      },
      options: [{ de: '0,01 mm', zh: '0.01 mm', en: '0.01 mm' }, { de: '0,1 mm', zh: '0.1 mm', en: '0.1 mm' }, { de: '10 mm', zh: '10 mm', en: '10 mm' }],
      answer: 1,
      explain: { de: '20,0 mm : 200 = 0,1 mm.', zh: '20.0 mm ÷ 200 = 0.1 mm。', en: '20.0 mm ÷ 200 = 0.1 mm.' }
    },
    {
      q: {
        de: 'Eine Küchenwaage zeigt ohne Last schon 8 g an. Du wiegst Mehl zehnmal. Welcher Fehler bleibt im Mittelwert?',
        zh: '一台厨房秤什么都没放就显示 8 g。你把面粉称了十次。平均值里还剩下什么误差？',
        en: 'Kitchen scales show 8 g with nothing on them. You weigh flour ten times. Which error stays in the mean?'
      },
      options: [
        { de: 'ein systematischer: rund 8 g zu viel', zh: '系统误差：多了约 8 g', en: 'a systematic one: about 8 g too much' },
        { de: 'keiner, der Mittelwert ist genau', zh: '没有，平均值是准确的', en: 'none, the mean is exact' },
        { de: 'ein zufälliger: mal zu viel, mal zu wenig', zh: '随机误差：有时多，有时少', en: 'a random one: sometimes too much, sometimes too little' }
      ],
      answer: 0,
      explain: {
        de: 'Alle zehn Werte sind um etwa denselben Betrag zu groß. Hier hilft nur, die Waage auf null zu stellen.',
        zh: '十个数值都偏大差不多同样的量。只有把秤调零才行。',
        en: 'All ten values are too large by about the same amount. Only setting the scales to zero helps here.'
      }
    },
    {
      q: { de: 'Welche drei Messwerte haben den Mittelwert 5,0 cm?', zh: '哪三个测量值的平均值是 5.0 cm？', en: 'Which three measured values have the mean 5.0 cm?' },
      options: [
        { de: '4,8 cm; 4,9 cm; 5,0 cm', zh: '4.8 cm、4.9 cm、5.0 cm', en: '4.8 cm; 4.9 cm; 5.0 cm' },
        { de: '5,0 cm; 5,1 cm; 5,2 cm', zh: '5.0 cm、5.1 cm、5.2 cm', en: '5.0 cm; 5.1 cm; 5.2 cm' },
        { de: '4,8 cm; 5,0 cm; 5,2 cm', zh: '4.8 cm、5.0 cm、5.2 cm', en: '4.8 cm; 5.0 cm; 5.2 cm' }
      ],
      answer: 2,
      explain: { de: '(4,8 + 5,0 + 5,2) : 3 = 15,0 : 3 = 5,0.', zh: '(4.8 + 5.0 + 5.2) ÷ 3 = 15.0 ÷ 3 = 5.0。', en: '(4.8 + 5.0 + 5.2) ÷ 3 = 15.0 ÷ 3 = 5.0.' }
    }
  ],
  ledger: [
    { v: 1.28, calc: () => 1.42 - 0.14, note: '' },
    { v: 1.56, calc: () => 1.42 + 0.14, note: '' },
    { v: 1.42, calc: () => 1.417, note: '' },
    { v: 1.407, calc: () => 14.07 / 10, note: '' },
    { v: 1.431, calc: () => 14.31 / 10, note: '' },
    { v: 1.42, calc: () => 1.4200, note: '' },
    { v: 1.265, calc: () => (9 * 1.42 - 0.13) / 10, note: '' },
    { v: 1.289, calc: () => (9 * 1.42 + 0.11) / 10, note: '' },
    { v: 1.278, calc: () => 9 * 1.42 / 10, note: '' },
    { v: 11.6, calc: () => 2.31 + 2.35 + 2.28 + 2.34 + 2.32, note: '' },
    { v: 2.32, calc: () => 11.6 / 5, note: '' },
    { v: 0.04, calc: () => 2.32 - 2.28, note: '' },
    { v: 0.1, calc: () => 20 / 200, note: '' },
    { v: 5, calc: () => (4.8 + 5 + 5.2) / 3, note: '' },
    { v: 15, calc: () => 4.8 + 5 + 5.2, note: '' },
    { v: 10, calc: () => 10, note: '' },
    { v: 8, calc: () => 8, note: '' },
    { v: 1, calc: () => 1, note: '' }
  ]
});
