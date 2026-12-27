/* A-D35 · Wissen: Mittelwert: Sand glatt streichen */
Lab.deep({
  id: 'A-D35',
  lead: {
    de: 'Den Durchschnitt von fünf Zahlen kennst du: addieren und durch fünf teilen. Aber was ist der Durchschnitt einer Kurve mit unendlich vielen Werten? Man streicht sie glatt wie Sand: Fläche geteilt durch Breite.',
    zh: '五个数的平均数你会算：加起来再除以五。可是一条曲线有无穷多个值，它的平均值是什么？像抹平沙子那样：面积除以宽度。',
    en: 'You know the average of five numbers: add them and divide by five. But what is the average of a curve with infinitely many values? You level it like sand: area divided by width.'
  },
  seen: {
    de: 'In der Glaskiste lag Sand mit der Oberfläche f(x) = (x² − 6x + 12)/3. An beiden Enden war er 4 dm hoch, in der Mitte 1 dm. Du solltest schätzen, wie hoch er nach dem Glattstreichen steht.\n\nDann hast du mit **Höhe m des Bretts** gesucht:\n\n<table><tr><th>m in dm</th><th>Sand darüber in dm²</th><th>Lücken darunter in dm²</th></tr><tr><td>1</td><td>6,00</td><td>0,00</td></tr><tr><td>1,5</td><td>3,82</td><td>0,82</td></tr><tr><td>2</td><td>2,31</td><td>2,31</td></tr><tr><td>2,5</td><td>1,24</td><td>4,24</td></tr><tr><td>3</td><td>0,53</td><td>6,53</td></tr></table>\n\nNur bei m = 2 passt der überstehende Sand genau in die Lücken.\n\nMit **Sand glatt streichen** wurde daraus ein Quader. Die gestrichelte alte Oberfläche schnitt die neue Höhe zweimal, ungefähr bei x = 1,27 und bei x = 4,73. Links und rechts davon lag vorher zu viel, dazwischen zu wenig.',
    zh: '玻璃箱里沙子的表面是 f(x) = (x² − 6x + 12)/3。两端高 4 dm，中间高 1 dm。你先估计抹平后有多高。\n\n然后你用**木板的高度 m** 来寻找：\n\n<table><tr><th>m（dm）</th><th>木板以上的沙（dm²）</th><th>以下的缺口（dm²）</th></tr><tr><td>1</td><td>6.00</td><td>0.00</td></tr><tr><td>1.5</td><td>3.82</td><td>0.82</td></tr><tr><td>2</td><td>2.31</td><td>2.31</td></tr><tr><td>2.5</td><td>1.24</td><td>4.24</td></tr><tr><td>3</td><td>0.53</td><td>6.53</td></tr></table>\n\n只有 m = 2 时，多出的沙正好填满缺口。\n\n用**把沙子抹平**，它就变成了一个长方体。虚线表示的旧沙面两次穿过新的高度，大约在 x = 1.27 和 x = 4.73。在这两处的外侧，原来沙太多；在中间，原来沙太少。',
    en: 'In the glass box lay sand with the surface f(x) = (x² − 6x + 12)/3. At both ends it was 4 dm high, in the middle 1 dm. You were asked to estimate how high it stands after levelling.\n\nThen you searched with **Height m of the board**:\n\n<table><tr><th>m in dm</th><th>sand above in dm²</th><th>gaps below in dm²</th></tr><tr><td>1</td><td>6.00</td><td>0.00</td></tr><tr><td>1.5</td><td>3.82</td><td>0.82</td></tr><tr><td>2</td><td>2.31</td><td>2.31</td></tr><tr><td>2.5</td><td>1.24</td><td>4.24</td></tr><tr><td>3</td><td>0.53</td><td>6.53</td></tr></table>\n\nOnly at m = 2 does the sand that sticks out fit exactly into the gaps.\n\nWith **Level the sand** it became a cuboid. The dashed old surface crossed the new height twice, at about x = 1.27 and x = 4.73. To the left and right of these places there was too much before, in between too little.'
  },
  why: {
    de: '**Warum teilt man durch die Länge?** Beim Glattstreichen ändert sich die Menge nicht. Die Querschnittsfläche ist vorher das [[integral]] und nachher Länge mal Höhe. Aus Länge · m = Integral folgt sofort m = Integral / Länge.\n\n**Was hat das mit dem gewöhnlichen Durchschnitt zu tun?** Miss die Sandhöhe an vielen gleich weit voneinander entfernten Stellen und bilde den Durchschnitt. Bei x = 0, 1, 2, 3, 4, 5, 6 sind die Höhen 4; 2,33; 1,33; 1; 1,33; 2,33; 4. Ihr Durchschnitt ist 2,33. Mit immer mehr Stellen, zum Beispiel alle 0,01 dm, nähert er sich 2,00. Der Mittelwert einer Funktion ist also der gewöhnliche Durchschnitt mit unendlich feiner Messung.\n\n**Warum ist es nicht 2,5?** Die Mitte zwischen dem größten und dem kleinsten Wert beachtet nur zwei Stellen. Sie fragt nicht, wie lange der Sand hoch oder niedrig liegt. Hier ist er auf einem breiten Stück niedrig: Zwischen x = 1,27 und x = 4,73, also auf mehr als der Hälfte der Länge, ist er unter 2 dm. Darum zieht dieser Teil den Mittelwert nach unten.\n\n**Ein Vergleich:** Du fährst eine Stunde lang 20 km/h und danach nur zehn Minuten 40 km/h. Deine mittlere Geschwindigkeit ist nicht 30 km/h, denn die langsame Zeit war viel länger. Fläche unter der Geschwindigkeitskurve heißt Weg. Weg geteilt durch Zeit ist die mittlere Geschwindigkeit.\n\n**Warum kommt der Mittelwert irgendwo wirklich vor?** Läge der Sand überall über m, wäre insgesamt zu viel da. Läge er überall darunter, wäre es zu wenig. Es gibt also Stellen auf beiden Seiten (oder der Sand ist von Anfang an flach). Ohne Sprung muss der Graph dazwischen die Höhe m durchqueren. Das ist der Mittelwertsatz der Integralrechnung. Springt eine Funktion, etwa von 10 °C auf 18 °C, kann der Mittelwert dagegen nie angenommen werden.\n\n**Eine Probe ohne Rechnung:** Stell dir das Rechteck mit der Höhe m als waagerechte Linie im Diagramm vor. Die Flächen über und unter dieser Linie müssen gleich groß aussehen. Liegt deine Linie so hoch, dass fast der ganze Graph darunter verläuft, hast du dich verrechnet. Der Mittelwert liegt außerdem immer zwischen dem kleinsten und dem größten Funktionswert, hier also zwischen 1 und 4.',
    zh: '**为什么要除以长度？** 抹平时沙的总量不变。截面积之前是[[integral]]，之后是长乘高。由 长 · m = 积分，立刻得到 m = 积分 / 长。\n\n**这和普通的平均数有什么关系？** 在许多间隔相等的位置测沙高，再求平均。在 x = 0、1、2、3、4、5、6 处，高度是 4；2.33；1.33；1；1.33；2.33；4，平均是 2.33。测的位置越来越多，比如每隔 0.01 dm 测一次，平均数就接近 2.00。所以函数的平均值，就是测得无限细时的普通平均数。\n\n**为什么不是 2.5？** 最大值和最小值的中点只考虑了两个位置，没有考虑沙面高的部分和低的部分各有多宽。这里低的部分很宽：在 x = 1.27 到 x = 4.73 之间，也就是超过一半的长度上，沙高都低于 2 dm。所以这一部分把平均值拉低了。\n\n**打个比方：** 你先以 20 km/h 骑一小时，然后以 40 km/h 只骑十分钟。平均速度并不是 30 km/h，因为慢的时间长得多。速度曲线下的面积就是路程，路程除以时间就是平均速度。\n\n**为什么平均值一定会在某处真的出现？** 如果沙面处处高于 m，总量就太多；处处低于 m，总量就太少。所以两种位置都有（或者沙面本来就是平的）。没有跳跃的图像，在两者之间必定穿过高度 m。这就是积分中值定理。如果函数有跳跃，比如从 10 °C 直接变到 18 °C，那么平均值就可能根本取不到。\n\n**不用计算的检验：** 把高为 m 的长方形想成图中的一条水平线。线以上和线以下的面积看起来必须一样大。如果你的线太高，几乎整个图像都在它下面，那就是算错了。此外，平均值总在最小函数值和最大函数值之间，这里就是在 1 和 4 之间。',
    en: '**Why divide by the length?** Levelling does not change the amount. The area of the cross-section is the [[integral]] before and length times height afterwards. From length · m = integral you get m = integral / length straight away.\n\n**What does this have to do with the ordinary average?** Measure the height of the sand at many equally spaced places and take the average. At x = 0, 1, 2, 3, 4, 5, 6 the heights are 4; 2.33; 1.33; 1; 1.33; 2.33; 4. Their average is 2.33. With more and more places, for example every 0.01 dm, it approaches 2.00. So the mean value of a function is the ordinary average with infinitely fine measurement.\n\n**Why is it not 2.5?** The midpoint between the largest and the smallest value takes only two places into account. It does not ask over what length the sand is high or low. Here it is low over a wide stretch: between x = 1.27 and x = 4.73, that is over more than half of the length, it is below 2 dm. That is why this part pulls the mean value down.\n\n**A comparison:** you ride at 20 km/h for an hour and then at 40 km/h for only ten minutes. Your mean speed is not 30 km/h, because the slow time was much longer. The area under the speed curve is the distance. Distance divided by time is the mean speed.\n\n**Why does the mean value really occur somewhere?** If the sand were above m everywhere, there would be too much in total. If it were below m everywhere, there would be too little. So there are places on both sides (or the sand is flat from the start). Without a jump the graph must cross the height m in between. This is the mean value theorem for integrals. If a function jumps, say from 10 °C to 18 °C, the mean value may never be taken at all.\n\n**A check without calculation:** picture the rectangle with the height m as a horizontal line in the chart. The areas above and below this line must look equally large. If your line is so high that almost the whole graph runs below it, you have made a mistake. Also, the mean value always lies between the smallest and the largest value of the function, so here between 1 and 4.'
  },
  formula: {
    intro: {
      de: 'Für eine Funktion f ohne Sprünge auf dem Intervall von a bis b:',
      zh: '设函数 f 在 a 到 b 的区间上没有跳跃：',
      en: 'For a function f without jumps on the interval from a to b:'
    },
    eq: 'm = 1/(b − a) · ∫ₐᵇ f(x) dx',
    read: {
      de: 'Der Mittelwert ist das Integral von a bis b, geteilt durch die Länge des Intervalls.',
      zh: '平均值等于从 a 到 b 的积分除以区间的长度。',
      en: 'The mean value is the integral from a to b divided by the length of the interval.'
    },
    symbols: [
      ['m', { de: 'Mittelwert, Höhe des Rechtecks', zh: '平均值，即长方形的高', en: 'mean value, height of the rectangle' }],
      ['b − a', { de: 'Länge des Intervalls, hier 6 dm', zh: '区间的长度，这里是 6 dm', en: 'length of the interval, here 6 dm' }],
      ['f', { de: 'Funktion, hier die Sandhöhe', zh: '函数，这里是沙高', en: 'function, here the height of the sand' }]
    ],
    example: {
      de: 'Der Sand in der Kiste:\n\n1. f(x) = x²/3 − 2x + 4.\n\n2. Stammfunktion: F(x) = x³/9 − x² + 4x.\n\n3. F(6) = 24 − 36 + 24 = 12 und F(0) = 0. Das Integral ist 12 dm².\n\n4. m = 12 / 6 = **2 dm**.\n\n5. Wo war der Sand genau so hoch? x²/3 − 2x + 4 = 2 gibt x² − 6x + 6 = 0, also x = 3 ± √3. Das sind etwa 1,27 und 4,73.',
      zh: '箱子里的沙：\n\n1. f(x) = x²/3 − 2x + 4。\n\n2. 原函数：F(x) = x³/9 − x² + 4x。\n\n3. F(6) = 24 − 36 + 24 = 12，F(0) = 0。积分是 12 dm²。\n\n4. m = 12 / 6 = **2 dm**。\n\n5. 哪里的沙正好这么高？由 x²/3 − 2x + 4 = 2 得 x² − 6x + 6 = 0，所以 x = 3 ± √3，约为 1.27 和 4.73。',
      en: 'The sand in the box:\n\n1. f(x) = x²/3 − 2x + 4.\n\n2. Antiderivative: F(x) = x³/9 − x² + 4x.\n\n3. F(6) = 24 − 36 + 24 = 12 and F(0) = 0. The integral is 12 dm².\n\n4. m = 12 / 6 = **2 dm**.\n\n5. Where was the sand exactly this high? x²/3 − 2x + 4 = 2 gives x² − 6x + 6 = 0, so x = 3 ± √3. These are about 1.27 and 4.73.'
    },
    deeper: {
      de: 'Kennt man die Mittelwerte zweier Abschnitte, darf man sie nicht einfach mitteln. Man muss mit den Längen gewichten. Beim Sand hat das Stück von 0 bis 2 die Fläche 44/9 und den Mittelwert 2,44, das Stück von 2 bis 6 die Fläche 64/9 und den Mittelwert 1,78. Richtig zusammengesetzt: (2 · 2,44 + 4 · 1,78) / 6 = 2. Der einfache Durchschnitt aus 2,44 und 1,78 wäre 2,11, also falsch.\n\nBei Funktionen von zwei Variablen geht es genauso: Volumen geteilt durch Grundfläche ergibt die mittlere Höhe. So bestimmt man zum Beispiel die mittlere Tiefe eines Sees.',
      zh: '如果知道两段各自的平均值，不能简单地再取平均，而要按长度加权。沙子在 0 到 2 这一段的面积是 44/9，平均值 2.44；在 2 到 6 这一段的面积是 64/9，平均值 1.78。正确的合并是：(2 · 2.44 + 4 · 1.78) / 6 = 2。2.44 和 1.78 的简单平均是 2.11，是错的。\n\n二元函数也一样：体积除以底面积就是平均高度。比如湖的平均深度就是这样算出来的。',
      en: 'If you know the mean values of two sections, you must not simply average them. You have to weight them with the lengths. For the sand the piece from 0 to 2 has the area 44/9 and the mean value 2.44, the piece from 2 to 6 has the area 64/9 and the mean value 1.78. Put together correctly: (2 · 2.44 + 4 · 1.78) / 6 = 2. The simple average of 2.44 and 1.78 would be 2.11, which is wrong.\n\nFor functions of two variables it is the same: volume divided by base area gives the mean height. This is how you find the mean depth of a lake, for example.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Mittelwert ist (f(a) + f(b)) / 2.“', zh: '“平均值是 (f(a) + f(b)) / 2。”', en: '"The mean value is (f(a) + f(b)) / 2."' },
      fix: {
        de: 'Das stimmt nur bei Geraden sicher. Hier wären es (4 + 4) / 2 = 4, obwohl fast überall weniger Sand liegt.',
        zh: '只有对直线才一定成立。这里会得到 (4 + 4) / 2 = 4，可是几乎处处的沙都比这低。',
        en: 'That is certain only for straight lines. Here it would be (4 + 4) / 2 = 4, although there is less sand almost everywhere.'
      }
    },
    {
      claim: { de: '„Der Mittelwert ist das Integral.“', zh: '“平均值就是积分。”', en: '"The mean value is the integral."' },
      fix: {
        de: 'Das Integral ist die Fläche, hier 12 dm². Erst geteilt durch die Länge 6 dm wird eine Höhe daraus.',
        zh: '积分是面积，这里是 12 dm²。除以长度 6 dm 之后才是高度。',
        en: 'The integral is the area, here 12 dm². Only when divided by the length 6 dm does it become a height.'
      }
    },
    {
      claim: {
        de: '„Teile f(x) in negative und positive Stücke und nimm die Beträge.“',
        zh: '“把 f(x) 分成正负两部分，取绝对值。”',
        en: '"Split f(x) into negative and positive pieces and take absolute values."'
      },
      fix: {
        de: 'Beim Mittelwert zählen negative Werte negativ. War es 6 Stunden lang +3 °C und 6 Stunden lang −3 °C, ist das Mittel 0 °C.',
        zh: '求平均值时，负值就按负的算。如果 6 小时是 +3 °C，6 小时是 −3 °C，平均就是 0 °C。',
        en: 'For the mean value negative values count as negative. If it was +3 °C for 6 hours and −3 °C for 6 hours, the mean is 0 °C.'
      }
    },
    {
      claim: { de: '„Wer zweimal so lang misst, bekommt den doppelten Mittelwert.“', zh: '“测量时间加倍，平均值也加倍。”', en: '"If you measure for twice as long, the mean value doubles."' },
      fix: {
        de: 'Das Integral wird größer, die Länge aber auch. Bei einer Kurve, die sich genau wiederholt, bleibt der Mittelwert nach zwei Durchgängen derselbe wie nach einem.',
        zh: '积分变大，长度也变大。如果曲线完全重复，两个周期的平均值和一个周期的相同。',
        en: 'The integral gets larger, but so does the length. For a curve that repeats exactly, the mean value after two rounds is the same as after one.'
      }
    }
  ],
  life: {
    de: 'Mittelwerte dieser Art stehen jeden Tag im Wetterbericht. Früher las man das Thermometer nur um 7, 14 und 21 Uhr ab und zählte den letzten Wert doppelt, um den Tagesmittelwert zu schätzen. Heute misst eine Station jede Minute und kommt dem Integral sehr nahe.\n\nBeim Diabetes sagt eine einzelne Blutzuckermessung wenig. Sensoren messen deshalb alle paar Minuten und bilden den Mittelwert über Wochen. Und beim Strom aus der Steckdose ist der Mittelwert der Spannung null, weil positive und negative Halbwellen sich aufheben. Dort nimmt man zuerst das Quadrat der Spannung, dann den Mittelwert, dann die Wurzel. So kommt man auf 230 V.\n\nIn der nächsten Lektion, **Flächen im Raum: z = f(x, y)**, hängt die Höhe von zwei Größen zugleich ab.',
    zh: '天气预报里每天都有这样的平均值。以前只在 7 点、14 点和 21 点读温度计，最后一个值算两次，用来估计日平均气温。今天气象站每分钟测一次，已经非常接近积分。\n\n对糖尿病人来说，单独一次血糖值说明不了多少。所以传感器每隔几分钟测一次，再求几周的平均值。至于插座里的电压，平均值是零，因为正负半波互相抵消。这时先取电压的平方，再求平均，最后开平方，就得到 230 V。\n\n下一课**空间曲面：z = f(x, y)**中，高度同时取决于两个量。',
    en: 'Mean values of this kind are in the weather report every day. In the past the thermometer was read only at 7, 14 and 21 o’clock, and the last value was counted twice to estimate the daily mean. Today a station measures every minute and comes very close to the integral.\n\nWith diabetes a single blood sugar reading says little. So sensors measure every few minutes and take the mean over weeks. And for the voltage in a wall socket the mean value is zero, because positive and negative half-waves cancel. There you first square the voltage, then take the mean, then the root. This gives 230 V.\n\nIn the next lesson, **Surfaces in space: z = f(x, y)**, the height depends on two quantities at once.'
  },
  quiz: [
    {
      q: {
        de: 'f(x) = x² auf dem Intervall von 0 bis 3. Wie groß ist der Mittelwert?',
        zh: 'f(x) = x² 在 0 到 3 上的平均值是多少？',
        en: 'f(x) = x² on the interval from 0 to 3. What is the mean value?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '4,5', zh: '4.5', en: '4.5' }, { de: '9', zh: '9', en: '9' }],
      answer: 0,
      explain: { de: 'Integral 27/3 = 9, geteilt durch die Länge 3 ergibt 3.', zh: '积分是 27/3 = 9，除以长度 3 得 3。', en: 'Integral 27/3 = 9, divided by the length 3 gives 3.' }
    },
    {
      q: {
        de: 'Ein Wert liegt lange niedrig und nur kurz sehr hoch. Wo liegt der Mittelwert, verglichen mit der Mitte zwischen kleinstem und größtem Wert?',
        zh: '某个量长时间很低，只在短时间内很高。与最小值和最大值的中点相比，平均值在哪里？',
        en: 'A quantity is low for a long time and very high only briefly. Where is the mean value compared with the midpoint between the smallest and the largest value?'
      },
      options: [{ de: 'darunter', zh: '在它下面', en: 'below it' }, { de: 'darüber', zh: '在它上面', en: 'above it' }, { de: 'genau dort', zh: '正好在那里', en: 'exactly there' }],
      answer: 0,
      explain: {
        de: 'Die lange Zeit mit niedrigen Werten zählt stärker, wie das breite Tal im Sand.',
        zh: '长时间的低值影响更大，就像沙子中间那个宽谷。',
        en: 'The long time with low values counts more, like the wide valley in the sand.'
      }
    },
    {
      q: {
        de: 'f hat auf dem Intervall von 1 bis 5 den Mittelwert 7. Wie groß ist das Integral von f von 1 bis 5?',
        zh: 'f 在 1 到 5 上的平均值是 7。f 从 1 到 5 的积分是多少？',
        en: 'f has the mean value 7 on the interval from 1 to 5. What is the integral of f from 1 to 5?'
      },
      options: [{ de: '28', zh: '28', en: '28' }, { de: '35', zh: '35', en: '35' }, { de: '7', zh: '7', en: '7' }],
      answer: 0,
      explain: { de: 'Integral = Mittelwert · Länge = 7 · 4 = 28.', zh: '积分 = 平均值 · 长度 = 7 · 4 = 28。', en: 'Integral = mean value · length = 7 · 4 = 28.' }
    }
  ],
  ledger: [
    {
      v: 3.82,
      calc: () => { let a = 0; for (let i = 0; i < 6000; i++) { const x = (i + 0.5) / 1000; a += Math.max(0, (x * x - 6 * x + 12) / 3 - 1.5) / 1000; } return a; },
      note: 'above 1.5'
    },
    {
      v: 0.82,
      calc: () => { let a = 0; for (let i = 0; i < 6000; i++) { const x = (i + 0.5) / 1000; a += Math.max(0, 1.5 - (x * x - 6 * x + 12) / 3) / 1000; } return a; },
      note: 'below 1.5'
    },
    { v: 2.31, calc: () => 4 / 9 * 3 ** 1.5, note: 'gaps at 2' },
    { v: 2.44, calc: () => (8 / 9 - 4 + 8) / 2, note: 'mean 0–2' },
    { v: 1.78, calc: () => (12 - (8 / 9 - 4 + 8)) / 4, note: 'mean 2–6' },
    { v: 2.11, calc: () => (44 / 18 + 64 / 36) / 2, note: 'plain average' },
    { v: 44, calc: () => (8 / 9 + 4) * 9, note: '44/9' },
    { v: 64, calc: () => 12 * 9 - 44, note: '64/9' },
    { v: 1.24, calc: () => 4 / 9 * 4.5 ** 1.5 - 3, note: 'above 2.5' },
    { v: 4.24, calc: () => 4 / 9 * 4.5 ** 1.5, note: 'below 2.5' },
    { v: 0.53, calc: () => 4 / 9 * 6 ** 1.5 - 6, note: 'above 3' },
    { v: 6.53, calc: () => 4 / 9 * 6 ** 1.5, note: 'below 3' },
    { v: 1.27, calc: () => 3 - Math.sqrt(3), note: 'x1' },
    { v: 4.73, calc: () => 3 + Math.sqrt(3), note: 'x2' },
    { v: 2.33, calc: () => (4 + 7 / 3 + 4 / 3 + 1 + 4 / 3 + 7 / 3 + 4) / 7, note: 'average of 7' },
    { v: 1.33, calc: () => 4 / 3, note: 'f(2)' },
    { v: 12, calc: () => 24 - 36 + 24, note: 'integral' },
    { v: 24, calc: () => 216 / 9, note: '' },
    { v: 28, calc: () => 7 * 4, note: 'quiz' },
    { v: 2.5, calc: () => (1 + 4) / 2, note: 'midpoint' },
    { v: 1.5, calc: () => 1.5, note: 'm' },
    { v: 36, calc: () => 36, note: '' },
    { v: 0.01, calc: () => 0.01, note: '' },
    { v: 27, calc: () => 27, note: '' },
    { v: 35, calc: () => 35, note: '' },
    { v: 230, calc: () => 230, note: 'given' },
    { v: 18, calc: () => 18, note: 'given' },
    { v: 20, calc: () => 20, note: 'given' },
    { v: 40, calc: () => 40, note: 'given' },
    { v: 30, calc: () => 30, note: 'given' },
    { v: 14, calc: () => 14, note: 'given' },
    { v: 21, calc: () => 21, note: 'given' },
    { v: 10, calc: () => 10, note: 'given' },
    { v: 4.5, calc: () => 4.5, note: 'quiz' }
  ]
});
