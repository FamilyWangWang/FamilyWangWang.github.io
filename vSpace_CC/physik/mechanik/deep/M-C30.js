/* M-C30 · Wissen: Eine schiefe Platte verrät g */
Lab.deep({
  id: 'M-C30',
  lead: {
    de: 'Ein Stück Pappe, ein Nagel, ein Faden und eine Stoppuhr genügen, um die Fallbeschleunigung auf ein Prozent genau zu bestimmen. Man muss die Messwerte nur geschickt auftragen.',
    zh: '一块硬纸板、一枚钉子、一根线和一只秒表，就足以把重力加速度测准到百分之一。关键是把数据巧妙地画成图。',
    en: 'A piece of card, a nail, a thread and a stopwatch are enough to determine the acceleration of free fall to within one per cent. One only has to plot the readings cleverly.'
  },
  seen: {
    de: 'Zehn Schwingungen der Platte und die daraus berechneten Größen:\n\n<table><tr><th>Abstand d</th><th>5 cm</th><th>10 cm</th><th>15 cm</th><th>20 cm</th><th>25 cm</th></tr><tr><td>10 Schwingungen</td><td>14,2 s</td><td>11,4 s</td><td>11,0 s</td><td>11,2 s</td><td>11,7 s</td></tr><tr><td>d² in m²</td><td>0,0025</td><td>0,0100</td><td>0,0225</td><td>0,0400</td><td>0,0625</td></tr><tr><td>T² · d in s² · m</td><td>0,101</td><td>0,131</td><td>0,181</td><td>0,252</td><td>0,342</td></tr></table>',
    zh: '板摆动十次的时间，以及由此算出的量：\n\n<table><tr><th>距离 d</th><th>5 cm</th><th>10 cm</th><th>15 cm</th><th>20 cm</th><th>25 cm</th></tr><tr><td>10 次摆动</td><td>14.2 s</td><td>11.4 s</td><td>11.0 s</td><td>11.2 s</td><td>11.7 s</td></tr><tr><td>d²（m²）</td><td>0.0025</td><td>0.0100</td><td>0.0225</td><td>0.0400</td><td>0.0625</td></tr><tr><td>T² · d（s² · m）</td><td>0.101</td><td>0.131</td><td>0.181</td><td>0.252</td><td>0.342</td></tr></table>',
    en: 'Ten swings of the plate and the quantities calculated from them:\n\n<table><tr><th>distance d</th><th>5 cm</th><th>10 cm</th><th>15 cm</th><th>20 cm</th><th>25 cm</th></tr><tr><td>10 swings</td><td>14.2 s</td><td>11.4 s</td><td>11.0 s</td><td>11.2 s</td><td>11.7 s</td></tr><tr><td>d² in m²</td><td>0.0025</td><td>0.0100</td><td>0.0225</td><td>0.0400</td><td>0.0625</td></tr><tr><td>T² · d in s² · m</td><td>0.101</td><td>0.131</td><td>0.181</td><td>0.252</td><td>0.342</td></tr></table>'
  },
  why: {
    de: '**Warum hängt der [[schwerpunkt|Schwerpunkt]] unter dem Loch?** Man darf so tun, als griffe das ganze Gewicht der Platte im Schwerpunkt an. Liegt er seitlich vom Aufhängepunkt, hat das Gewicht einen Hebel und dreht die Platte zurück. Erst wenn er genau darunter liegt, ist der Hebel null, und die Platte kommt zur Ruhe. Deshalb läuft das Lot immer durch den Schwerpunkt.\n\n**Warum genügen zwei Linien?** Zwei Geraden, die nicht parallel sind, schneiden sich in genau einem Punkt. Eine dritte Linie bringt keine neue Information, aber sie deckt Fehler auf. Bilden die drei Linien ein kleines Dreieck, dann ist seine Größe ein ehrliches Maß für die Ungenauigkeit beim Zeichnen.\n\n**Warum schwingt eine Platte anders als ein Fadenpendel?** Beim Fadenpendel sitzt fast die ganze Masse am Ende. Seine [[periodendauer|Schwingungsdauer]] wächst einfach mit der Länge. Bei einer Platte sind die Teile über die ganze Fläche verteilt. Beim Schwingen bewegt sich nicht nur der Schwerpunkt hin und her, die Platte **dreht** sich auch um ihn. Beides kostet Trägheit.\n\n**Woher kommt das Minimum bei 15 cm?** Zwei Wirkungen arbeiten gegeneinander. Nahe am Schwerpunkt ist der Hebel der Schwerkraft winzig, das rücktreibende [[drehmoment|Drehmoment]] also schwach, aber drehen muss sich die Platte trotzdem. Sie wird träge. Weit weg vom Schwerpunkt ist der Hebel groß, dafür hat dieser einen langen Weg zu machen. Dazwischen liegt eine schnellste Stelle. Sie befindet sich genau dort, wo d gleich der Länge k ist. An der Kurve liest man also nebenbei k ≈ 15 cm ab.\n\n**Was bedeutet k?** k heißt Trägheitsradius. Es sagt, wie weit die Masse im Mittel vom Schwerpunkt entfernt liegt. Eine große Platte hat ein großes k, eine kleine ein kleines. Von der Masse hängt es nicht ab: Eine Platte aus Blech und eine gleich geformte aus Pappe schwingen gleich schnell.\n\n**Warum formt man die Gleichung um?** Aus einer krummen Kurve kann niemand mit bloßem Auge g ablesen. Bei einer Geraden ist es leicht: Man legt ein Lineal an und bestimmt Steigung und Achsenabschnitt. Der Kniff besteht darin, neue Größen zu wählen, für die eine Gerade herauskommt, hier d² auf der waagerechten und T² · d auf der senkrechten Achse. In Wettbewerben ist genau das oft der entscheidende Schritt.\n\n**Warum misst man zehn Schwingungen?** Beim Drücken der Stoppuhr entsteht ein Fehler von etwa 0,2 s, egal ob eine oder zehn Schwingungen ablaufen. Teilt man durch zehn, bleiben 0,02 s. Zwischen 15 und 20 cm unterscheiden sich die Zeiten für eine Schwingung nur um 0,02 s. Mit einer einzelnen Schwingung sähe man das Minimum also gar nicht.\n\n**Warum nur kleine Auslenkungen?** Die Formel gilt genau genommen nur für kleine Winkel. Bei 10° ist der Fehler etwa 0,2 %, bei 40° schon rund 3 %. Man lenkt daher nur wenig aus und startet die Uhr, wenn die Platte durch die tiefste Lage geht. Dort ist sie am schnellsten, und der Zeitpunkt lässt sich am schärfsten erkennen.',
    zh: '**为什么[[schwerpunkt|重心]]会停在孔的正下方？** 可以认为板的全部重量都作用在重心上。如果重心偏在一侧，重力就有力臂，会把板转回来。只有重心正好在下方时，力臂为零，板才静止。所以铅垂线总是通过重心。\n\n**为什么两条线就够？** 两条不平行的直线只有一个交点。第三条线并不提供新信息，却能暴露错误。如果三条线围成一个小三角形，它的大小就如实反映了画线的误差。\n\n**板的摆动为什么和单摆不同？** 单摆几乎全部质量都在末端，[[periodendauer|周期]]只随长度增大。板的各部分则分布在整个面上。摆动时，不仅重心来回移动，板还绕着重心**转动**。两者都有惯性。\n\n**为什么 15 cm 处周期最短？** 有两种作用互相竞争。离重心很近时，重力的力臂极小，使板回来的[[drehmoment|力矩]]很弱，但板照样得转动，于是摆得慢。离重心很远时，力臂大了，重心要走的路也长了。两者之间有一个最快的位置，正好在 d 等于长度 k 的地方。所以从曲线上还能顺便读出 k ≈ 15 cm。\n\n**k 是什么意思？** k 叫回转半径，表示质量平均离重心有多远。板大，k 就大；板小，k 就小。它与质量无关：铁皮板和形状相同的纸板摆得一样快。\n\n**为什么要改写公式？** 从弯曲的曲线上，谁也没法用眼睛读出 g。直线就容易了：放上直尺，求出斜率和截距。诀窍在于选用新的量，使图成为直线，这里横轴用 d²，纵轴用 T² · d。在竞赛中，这往往正是关键的一步。\n\n**为什么测十次摆动？** 按秒表的误差约 0.2 s，不管摆一次还是十次都一样。除以十，就只剩 0.02 s。15 cm 和 20 cm 处，一次摆动的时间只差 0.02 s。所以只测一次，根本看不出最低点。\n\n**为什么只能小角度摆动？** 严格说来，公式只对小角度成立。10° 时误差约 0.2 %，40° 时已约 3 %。所以只拉开一点点，并在板经过最低位置时按表。那里速度最快，时刻也最容易判断准确。',
    en: '**Why does the [[schwerpunkt|centre of gravity]] hang below the hole?** One may pretend that the whole weight of the plate acts at the centre of gravity. If it lies to one side of the point of suspension, the weight has a lever and turns the plate back. Only when it is exactly below is the lever zero and the plate comes to rest. That is why the plumb line always runs through the centre of gravity.\n\n**Why are two lines enough?** Two straight lines that are not parallel cross in exactly one point. A third line brings no new information, but it uncovers errors. If the three lines form a small triangle, its size is an honest measure of the inaccuracy in drawing.\n\n**Why does a plate swing differently from a pendulum on a thread?** In a pendulum on a thread almost the whole mass sits at the end. Its [[periodendauer|period]] simply grows with the length. In a plate the parts are spread over the whole area. During swinging not only does the centre of gravity move to and fro, the plate also **turns** about it. Both cost inertia.\n\n**Where does the minimum at 15 cm come from?** Two effects work against each other. Close to the centre of gravity the lever of gravity is tiny, so the restoring [[drehmoment|turning effect]] is weak, but the plate still has to turn. It becomes sluggish. Far from the centre of gravity the lever is large, but then the centre has a long way to travel. In between lies a fastest place. It is found exactly where d equals the length k. So from the curve one also reads k ≈ 15 cm.\n\n**What does k mean?** k is called the radius of gyration. It says how far the mass lies from the centre of gravity on average. A large plate has a large k, a small one a small k. It does not depend on the mass: a plate of sheet metal and one of card with the same shape swing equally fast.\n\n**Why does one rearrange the equation?** Nobody can read g from a bent curve with the naked eye. With a straight line it is easy: one lays a ruler along it and finds slope and intercept. The trick is to choose new quantities for which a straight line results, here d² on the horizontal and T² · d on the vertical axis. In competitions this is often exactly the decisive step.\n\n**Why does one time ten swings?** Pressing the stopwatch causes an error of about 0.2 s, no matter whether one or ten swings go by. Divided by ten, 0.02 s remain. Between 15 and 20 cm the times for one swing differ by only 0.02 s. With a single swing one would not see the minimum at all.\n\n**Why only small swings?** Strictly speaking the formula holds only for small angles. At 10° the error is about 0.2 %, at 40° already around 3 %. So one pulls the plate aside only a little and starts the clock when the plate passes its lowest position. There it is fastest, and the moment can be judged most sharply.'
  },
  formula: {
    intro: {
      de: 'Für kleine Auslenkungen gilt bei jedem festen Körper, der um eine Achse pendelt:',
      zh: '任何固体绕轴作小角度摆动时：',
      en: 'For small swings, every solid body swinging about an axis obeys:'
    },
    eq: 'T² · d = (4π² / g) · (d² + k²)',
    read: {
      de: 'Schwingungsdauer zum Quadrat mal Abstand gleich vier Pi Quadrat durch g, mal Summe aus Abstandsquadrat und k Quadrat.',
      zh: '周期的平方乘以距离，等于四派平方除以 g，再乘以距离平方与 k 平方之和。',
      en: 'Period squared times distance equals four pi squared over g, times the sum of distance squared and k squared.'
    },
    symbols: [
      ['T', { de: 'Dauer einer Schwingung in s', zh: '一次摆动的时间，单位 s', en: 'time of one swing in s' }],
      ['d', { de: 'Abstand von der Achse zum Schwerpunkt in m', zh: '转轴到重心的距离，单位 m', en: 'distance from the axis to the centre of gravity in m' }],
      ['k', { de: 'Trägheitsradius der Platte in m', zh: '板的回转半径，单位 m', en: 'radius of gyration of the plate in m' }],
      ['g', { de: 'Fallbeschleunigung in m/s²', zh: '重力加速度，单位 m/s²', en: 'acceleration of free fall in m/s²' }]
    ],
    example: {
      de: 'Steigung aus den Punkten bei 10 cm und 25 cm: (0,342 − 0,131) : (0,0625 − 0,0100) = 0,211 : 0,0525 = 4,02 s²/m. Also g = 39,5 : 4,02 = 9,8 m/s².',
      zh: '用 10 cm 和 25 cm 的两点求斜率：(0.342 − 0.131) ÷ (0.0625 − 0.0100) = 0.211 ÷ 0.0525 = 4.02 s²/m。所以 g = 39.5 ÷ 4.02 = 9.8 m/s²。',
      en: 'Slope from the points at 10 cm and 25 cm: (0.342 − 0.131) : (0.0625 − 0.0100) = 0.211 : 0.0525 = 4.02 s²/m. So g = 39.5 : 4.02 = 9.8 m/s².'
    },
    deeper: {
      de: 'Auch der Achsenabschnitt lohnt sich. Bei d² = 0 zeigt die Gerade 0,0905 s² · m. Teilt man durch die Steigung 4,024, erhält man k² = 0,0225 m², also k = 0,15 m, genau die Stelle des Minimums. Und noch eine Überraschung: Zu fast jeder Schwingungsdauer gehören **zwei** Abstände d₁ und d₂, mit d₁ · d₂ = k². Bei 10 cm und bei 22,5 cm schwingt die Platte gleich schnell, denn 0,10 · 0,225 = 0,0225. Ein Pendel mit zwei solchen Achsen auf entgegengesetzten Seiten des Schwerpunkts heißt Reversionspendel. Damit hat man g früher sehr genau gemessen, denn man braucht dann nur T und den Abstand der beiden Achsen, nicht aber k.',
      zh: '截距也有用。d² = 0 时，直线的值是 0.0905 s² · m。除以斜率 4.024，得 k² = 0.0225 m²，即 k = 0.15 m，正好是周期最短的位置。还有一个惊喜：几乎每个周期都对应**两个**距离 d₁ 和 d₂，且 d₁ · d₂ = k²。在 10 cm 和 22.5 cm 处，板摆得一样快，因为 0.10 · 0.225 = 0.0225。在重心两侧各有一条这样转轴的摆叫可倒摆。过去人们用它非常精确地测量 g，因为只需要 T 和两轴之间的距离，而不需要 k。',
      en: 'The intercept is worth a look too. At d² = 0 the line shows 0.0905 s² · m. Divided by the slope 4.024 this gives k² = 0.0225 m², so k = 0.15 m, exactly the place of the minimum. And one more surprise: almost every period belongs to **two** distances d₁ and d₂, with d₁ · d₂ = k². At 10 cm and at 22.5 cm the plate swings equally fast, since 0.10 · 0.225 = 0.0225. A pendulum with two such axes on opposite sides of the centre of gravity is called a reversible pendulum. In former times g was measured very accurately with it, because then one needs only T and the distance of the two axes, but not k.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Je kürzer der Abstand, desto schneller schwingt es, wie beim Fadenpendel.“',
        zh: '“距离越短摆得越快，和单摆一样。”',
        en: '"The shorter the distance, the faster it swings, as with a pendulum on a thread."'
      },
      fix: {
        de: 'Bei einer Platte stimmt das nur bis d = k. Noch näher am Schwerpunkt wird sie wieder langsamer.',
        zh: '对板来说，这只在 d 大于 k 时成立。再靠近重心，又会变慢。',
        en: 'For a plate this holds only down to d = k. Even closer to the centre of gravity it gets slower again.'
      }
    },
    {
      claim: {
        de: '„Ich berechne g aus jedem Messpunkt einzeln mit T = 2π · √(d/g).“',
        zh: '“我用 T = 2π · √(d/g) 从每个点单独算 g。”',
        en: '"I calculate g from each point separately with T = 2π · √(d/g)."'
      },
      fix: {
        de: 'Diese Formel gilt nur für eine kleine Masse am Faden. Bei d = 15 cm käme g = 4,9 m/s² heraus, nur die Hälfte.',
        zh: '这个公式只适用于细线上的小重物。d = 15 cm 时会算出 g = 4.9 m/s²，只有一半。',
        en: 'This formula holds only for a small mass on a thread. At d = 15 cm it would give g = 4.9 m/s², only half.'
      }
    },
    {
      claim: { de: '„Der Schwerpunkt muss immer im Material liegen.“', zh: '“重心一定在物体的材料里。”', en: '"The centre of gravity must always lie inside the material."' },
      fix: {
        de: 'Bei einem Ring oder einem Winkel liegt er in der Luft. Das Verfahren mit dem Lot klappt trotzdem, man spannt dann einen Faden über die Lücke.',
        zh: '圆环或直角形的重心就在空处。铅垂线法照样管用，在空缺处拉一根线就行。',
        en: 'For a ring or an angle it lies in the air. The method with the plumb line still works, one then stretches a thread across the gap.'
      }
    }
  ],
  life: {
    de: '**Balancieren.** Einen langen Besen balanciert man leichter als einen Bleistift: Er kippt langsam, und man hat Zeit zum Nachführen.\n\n**Gehen.** Das Bein schwingt beim Gehen fast wie ein Pendel. Kinder haben kurze Beine und machen darum schnellere Schritte.\n\n**Tennisschläger.** Seine Trägheit misst man genau so: am Griff aufhängen, pendeln lassen, Zeit stoppen.\n\n**Bodenschätze.** g ist nicht überall gleich. Über schwerem Erz ist es um winzige Beträge größer. Früher suchte man mit Pendeln danach.',
    zh: '**保持平衡。** 长扫帚比铅笔容易顶在手上：它倒得慢，来得及调整。\n\n**走路。** 走路时，腿的摆动近似一个摆。孩子腿短，所以步子快。\n\n**网球拍。** 它的转动惯量正是这样测的：挂住握柄，让它摆动，记下时间。\n\n**找矿。** g 并非处处相同。在重矿石上方，它会大一点点。过去人们曾用摆来寻找矿藏。',
    en: '**Balancing.** A long broom is easier to balance than a pencil: it tips slowly, and one has time to follow.\n\n**Walking.** In walking the leg swings almost like a pendulum. Children have short legs and therefore take quicker steps.\n\n**Tennis racket.** Its inertia is measured in just this way: hang it by the grip, let it swing, time it.\n\n**Mineral deposits.** g is not the same everywhere. Above heavy ore it is larger by tiny amounts. In former times people searched for it with pendulums.'
  },
  quiz: [
    {
      q: {
        de: 'Eine andere Platte gibt eine Gerade mit der Steigung 4,05 s²/m. Welches g folgt daraus (4π² = 39,5)?',
        zh: '另一块板得到的直线斜率是 4.05 s²/m。由此得出 g 是多少（4π² = 39.5）？',
        en: 'Another plate gives a straight line with the slope 4.05 s²/m. Which g follows (4π² = 39.5)?'
      },
      options: [{ de: '9,75 m/s²', zh: '9.75 m/s²', en: '9.75 m/s²' }, { de: '4,05 m/s²', zh: '4.05 m/s²', en: '4.05 m/s²' }, { de: '160 m/s²', zh: '160 m/s²', en: '160 m/s²' }],
      answer: 0,
      explain: { de: '39,5 : 4,05 = 9,75.', zh: '39.5 ÷ 4.05 = 9.75。', en: '39.5 : 4.05 = 9.75.' }
    },
    {
      q: {
        de: 'Du willst den Fehler je Schwingung auf 0,01 s senken. Dein Reaktionsfehler ist 0,2 s. Wie viele Schwingungen stoppst du mindestens?',
        zh: '你想把每次摆动的误差降到 0.01 s，反应误差是 0.2 s。至少要连测多少次摆动？',
        en: 'You want to lower the error per swing to 0.01 s. Your reaction error is 0.2 s. How many swings do you time at least?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '10', zh: '10', en: '10' }, { de: '20', zh: '20', en: '20' }],
      answer: 2,
      explain: { de: '0,2 s : 0,01 s = 20.', zh: '0.2 s ÷ 0.01 s = 20。', en: '0.2 s : 0.01 s = 20.' }
    },
    {
      q: {
        de: 'Zwei Platten haben dieselbe Form und Größe. Eine wiegt 100 g, die andere 300 g. Beide pendeln um dasselbe Loch. Vergleiche die Schwingungsdauer.',
        zh: '两块板形状大小相同，一块 100 g，一块 300 g，绕同一位置的孔摆动。比较周期。',
        en: 'Two plates have the same shape and size. One has a mass of 100 g, the other 300 g. Both swing about the same hole. Compare the periods.'
      },
      options: [
        { de: 'Die schwere braucht dreimal so lang.', zh: '重的要三倍时间。', en: 'The heavy one takes three times as long.' },
        { de: 'Sie sind gleich.', zh: '相同。', en: 'They are equal.' },
        { de: 'Die schwere schwingt schneller.', zh: '重的摆得更快。', en: 'The heavy one swings faster.' }
      ],
      answer: 1,
      explain: {
        de: 'Mehr Masse heißt mehr Gewicht und ebenso mehr Trägheit. Das hebt sich auf.',
        zh: '质量大，重力大，惯性也同样大，两者抵消。',
        en: 'More mass means more weight and just as much more inertia. That cancels.'
      }
    },
    {
      q: {
        de: 'Ein einziger der fünf Punkte liegt deutlich neben der Geraden. Was tust du zuerst?',
        zh: '五个点中只有一个明显偏离直线。首先做什么？',
        en: 'Just one of the five points lies clearly off the straight line. What do you do first?'
      },
      options: [
        { de: 'den Punkt weglassen, ohne es zu erwähnen', zh: '把它去掉，不作说明', en: 'leave the point out without mentioning it' },
        { de: 'die Gerade genau durch diesen Punkt legen', zh: '让直线正好通过这个点', en: 'draw the line exactly through this point' },
        { de: 'diese Messung wiederholen', zh: '重测这一点', en: 'repeat this measurement' }
      ],
      answer: 2,
      explain: {
        de: 'Vielleicht hast du dich verzählt. Neun statt zehn Schwingungen sind ein häufiger Fehler.',
        zh: '也许你数错了。把九次当成十次是常见错误。',
        en: 'Perhaps you miscounted. Nine instead of ten swings is a frequent mistake.'
      }
    }
  ],
  ledger: [
    { v: 14.2, calc: () => 10 * 2 * Math.PI * Math.sqrt((0.0225 + 0.0025) / 9.81 / 0.05), note: 's' },
    { v: 11, calc: () => 10 * 2 * Math.PI * Math.sqrt(0.045 / 9.81 / 0.15), note: 's' },
    { v: 11.7, calc: () => 10 * 2 * Math.PI * Math.sqrt((0.0225 + 0.0625) / 9.81 / 0.25), note: 's' },
    { v: 4.02, calc: () => 0.211 / 0.0525, note: 's²/m' },
    { v: 9.8, calc: () => 39.5 / 4.02, note: 'm/s²' },
    { v: 0.0905, calc: () => 4 * Math.PI ** 2 / 9.81 * 0.0225, note: 's²·m' },
    { v: 0.0225, calc: () => 0.0905 / 4.024, note: 'm²' },
    { v: 22.5, calc: () => 0.0225 / 0.1 * 100, note: 'cm' },
    { v: 4.9, calc: () => 4 * Math.PI ** 2 * 0.15 / 1.099 ** 2, note: 'm/s²' },
    { v: 9.75, calc: () => 39.5 / 4.05, note: 'm/s²' },
    { v: 0.2, calc: () => 100 * (10 * Math.PI / 180) ** 2 / 16, note: '%' },
    { v: 3, calc: () => 100 * (40 * Math.PI / 180) ** 2 / 16, note: '%' }
  ]
});
