/* M-C01 · Wissen: Geschwindigkeit / 速度 / Speed and velocity */
Lab.deep({
  id: 'M-C01',
  lead: {
    de: 'Wie schnell etwas ist, sagt die [[geschwindigkeit]] v: der zurückgelegte Weg s geteilt durch die dafür gebrauchte Zeit t, also **v = s / t**. Bei einer [[gleichfoermige_bewegung|gleichförmigen Bewegung]] ist dieser Quotient immer gleich – im Weg-Zeit-Diagramm ergibt das eine Gerade durch den Ursprung.',
    zh: '一个物体有多快，由[[geschwindigkeit]] v 表示：通过的路程 s 除以所用的时间 t，即 **v = s / t**。做[[gleichfoermige_bewegung]]时，这个商始终不变——在路程–时间图像中就是一条过原点的直线。',
    en: 'How fast something is moving is given by its [[geschwindigkeit]] v: the distance s covered divided by the time t it took, so **v = s / t**. In a [[gleichfoermige_bewegung]] this quotient never changes – in the distance–time graph it is a straight line through the origin.'
  },
  seen: {
    de: `Auf der Fahrbahn stand ein Wagen mit Motor. Lichtschranke 1 steht bei 10 cm, Lichtschranke 2 im Abstand s dahinter. Der Zeitmesser läuft, solange der Wagen von Lichtschranke 1 nach Lichtschranke 2 fährt.

Bei **Stufe 1** und s = 20 cm zeigte der Zeitmesser 1,000 s. Du solltest dann vorhersagen, was bei s = 40 cm passiert – und hast gemessen:

<table><tr><th>Stufe</th><th>s</th><th>t</th><th>v = s / t</th></tr><tr><td>1</td><td>20 cm</td><td>1,000 s</td><td>20,0 cm/s</td></tr><tr><td>1</td><td>40 cm</td><td>2,000 s</td><td>20,0 cm/s</td></tr><tr><td>1</td><td>60 cm</td><td>3,000 s</td><td>20,0 cm/s</td></tr><tr><td>1</td><td>80 cm</td><td>4,000 s</td><td>20,0 cm/s</td></tr><tr><td>2</td><td>40 cm</td><td>1,143 s</td><td>35,0 cm/s</td></tr></table>

Doppelter Weg – doppelte Zeit, dreifacher Weg – dreifache Zeit. In der letzten Zeile der Tabelle steht immer derselbe Wert. Im Diagramm lagen die vier Punkte der Stufe 1 auf einer Geraden durch den Ursprung.

Dann kam **Stufe 2**: Hier brauchte der Wagen für 40 cm nur 1,143 s, also v ≈ 35 cm/s. Seine Gerade im Diagramm ist steiler. Für 20 cm würde er nur 0,571 s brauchen – ein Wagen kommt in kürzerer Zeit weiter, wenn er schneller ist.`,
    zh: `轨道上有一辆装电机的小车。光电门 1 在 10 cm 处，光电门 2 在它后面距离 s 的地方。小车从光电门 1 跑到光电门 2 的这段时间，计时器一直在走。

在**第 1 挡**、s = 20 cm 时，计时器显示 1.000 s。接着你要预测 s = 40 cm 时会怎样——然后测量：

<table><tr><th>挡位</th><th>s</th><th>t</th><th>v = s / t</th></tr><tr><td>1</td><td>20 cm</td><td>1.000 s</td><td>20.0 cm/s</td></tr><tr><td>1</td><td>40 cm</td><td>2.000 s</td><td>20.0 cm/s</td></tr><tr><td>1</td><td>60 cm</td><td>3.000 s</td><td>20.0 cm/s</td></tr><tr><td>1</td><td>80 cm</td><td>4.000 s</td><td>20.0 cm/s</td></tr><tr><td>2</td><td>40 cm</td><td>1.143 s</td><td>35.0 cm/s</td></tr></table>

路程加倍，时间加倍；路程变成三倍，时间也变成三倍。表格最后一行总是同一个数。在图像中，第 1 挡的四个点在一条过原点的直线上。

接着是**第 2 挡**：小车走 40 cm 只用 1.143 s，即 v ≈ 35 cm/s。它在图像中的直线更陡。走 20 cm 只需 0.571 s——速度更大的小车，在更短的时间里就能走得更远。`,
    en: `A cart with a motor stood on the track. Gate 1 is at 10 cm, gate 2 a distance s behind it. The timer runs while the cart travels from gate 1 to gate 2.

At **level 1** and s = 20 cm the timer showed 1.000 s. Then you were asked to predict s = 40 cm – and measured:

<table><tr><th>Level</th><th>s</th><th>t</th><th>v = s / t</th></tr><tr><td>1</td><td>20 cm</td><td>1.000 s</td><td>20.0 cm/s</td></tr><tr><td>1</td><td>40 cm</td><td>2.000 s</td><td>20.0 cm/s</td></tr><tr><td>1</td><td>60 cm</td><td>3.000 s</td><td>20.0 cm/s</td></tr><tr><td>1</td><td>80 cm</td><td>4.000 s</td><td>20.0 cm/s</td></tr><tr><td>2</td><td>40 cm</td><td>1.143 s</td><td>35.0 cm/s</td></tr></table>

Double the distance – double the time; triple the distance – triple the time. The last row of the table always shows the same value. In the graph the four points of level 1 lay on a straight line through the origin.

Then came **level 2**: for 40 cm the cart needed only 1.143 s, so v ≈ 35 cm/s. Its line in the graph is steeper. For 20 cm it would need only 0.571 s – a faster cart gets further in less time.`
  },
  why: {
    de: `Warum ist s / t konstant? Weil der Wagen in **jeder Sekunde gleich weit** fährt: auf Stufe 1 jedes Mal 20 cm. Nach 2 s sind es 40 cm, nach 3 s 60 cm. Mehr Zeit bedeutet bei gleichbleibender Geschwindigkeit genau proportional mehr Weg: s = v · t. Das ist die Definition der gleichförmigen Bewegung.

Das Diagramm zeigt dasselbe als Bild. Auf der waagerechten Achse steht die Zeit, auf der senkrechten der Weg. Bei Stufe 1 geht die Gerade bei jeder Sekunde um 20 cm nach oben. Diese **Steigung** ist die Geschwindigkeit. Ein Wagen, der doppelt so schnell fährt, hat eine doppelt so steile Gerade.

Ein Alltagsbild: Du gehst gleichmäßig und machst jede Sekunde etwa einen Schritt. Nach 10 s hast du 10 Schritte gemacht, nach 20 s 20 Schritte. Die „Schritte pro Sekunde“ sind deine Geschwindigkeit, und sie ändern sich nicht, wenn du länger gehst.

Auch die Einheit verrät die Formel: „m/s“ heißt „Meter **pro** Sekunde“, also Meter geteilt durch Sekunden. Wer in km/h rechnet, teilt Kilometer durch Stunden. Wichtig ist nur, dass Weg- und Zeiteinheit zur Geschwindigkeitseinheit passen: 40 cm und 2 s ergeben cm/s, 6 km und 20 min besser erst 6 km und ⅓ h, also km/h.

Eine Einschränkung: v = s / t liefert die Geschwindigkeit nur dann für jeden Zeitpunkt, wenn die Bewegung gleichförmig ist – wie beim Motorwagen. Bei einem Auto, das anfährt und bremst, ist s / t nur die **Durchschnittsgeschwindigkeit** über die ganze Strecke; der Tacho zeigt dagegen die **Momentangeschwindigkeit**.

Eine Geschwindigkeit hat auch eine **Richtung**. Fährt der Wagen erst nach rechts und später mit gleichem Tempo nach links, so ist das Tempo (der Betrag) gleich, die Geschwindigkeit aber nicht. Im Versuch fährt der Wagen nur geradeaus in eine Richtung, darum genügt der Betrag.`,
    zh: `为什么 s / t 是常数？因为小车**每一秒都走同样远**：第 1 挡每秒 20 cm。2 s 后是 40 cm，3 s 后是 60 cm。速度不变时，时间越多，路程就按比例越多：s = v · t。这正是匀速直线运动的定义。

图像把同一件事画了出来。横轴是时间，纵轴是路程。第 1 挡时，直线每过 1 s 就上升 20 cm。这个**斜率**就是速度。速度加倍的小车，直线也加倍陡。

日常的比方：你匀速走路，每秒大约迈一步。10 s 后走了 10 步，20 s 后走了 20 步。“每秒几步”就是你的速度，走得更久它也不会变。

单位也透露了公式：“m/s”读作“米每秒”，就是米除以秒。用 km/h 计算时，就是千米除以小时。重要的是路程单位和时间单位要与速度单位对应：40 cm 和 2 s 得到 cm/s；6 km 和 20 min 最好先写成 6 km 和 ⅓ h，得到 km/h。

一个限制：只有运动是匀速的——像这辆电动小车——v = s / t 才对每个时刻都给出速度。对于起步又刹车的汽车，s / t 只是整段路程上的**平均速度**；速度表显示的则是**瞬时速度**。

速度还有**方向**。小车先向右运动，后来以同样的快慢向左运动，那么快慢（大小）相同，速度却不同。实验中的小车只沿直线朝一个方向运动，所以只看大小就够了。`,
    en: `Why is s / t constant? Because the cart travels **equally far in every second**: on level 1 it is 20 cm each time. After 2 s it is 40 cm, after 3 s 60 cm. At constant speed, more time means exactly proportionally more distance: s = v · t. That is the definition of a uniform motion.

The graph shows the same thing as a picture. Time is on the horizontal axis, distance on the vertical one. On level 1 the line climbs 20 cm with every second. This **slope** is the speed. A cart that moves twice as fast has a line twice as steep.

An everyday picture: you walk steadily, taking about one step each second. After 10 s you have taken 10 steps, after 20 s 20 steps. "Steps per second" is your speed, and it does not change if you walk for longer.

The unit gives away the formula too: "m/s" is read "metres **per** second", i.e. metres divided by seconds. In km/h you divide kilometres by hours. All that matters is that the distance and time units fit the speed unit: 40 cm and 2 s give cm/s; 6 km and 20 min are best written as 6 km and ⅓ h, which gives km/h.

One restriction: v = s / t gives the speed at every moment only if the motion is uniform – like the motor cart. For a car that starts and brakes, s / t is just the **average speed** over the whole stretch; the speedometer shows the **instantaneous speed**.

A velocity also has a **direction**. If the cart first moves to the right and later at the same pace to the left, its speed (the magnitude) is the same, but its velocity is not. In the experiment the cart only moves straight ahead in one direction, so the magnitude is enough.`
  },
  formula: {
    intro: {
      de: 'Die Geschwindigkeit sagt, wie viel Weg auf **eine Zeiteinheit** kommt. Darum teilt man den Weg durch die Zeit.',
      zh: '速度表示**每一个单位时间**里走过多少路程，所以用路程除以时间。',
      en: 'Speed tells how much distance falls on **one unit of time**. That is why you divide the distance by the time.'
    },
    eq: 'v = s / t',
    read: {
      de: 'Geschwindigkeit gleich Weg durch Zeit. Umgestellt: s = v · t und t = s / v.',
      zh: '速度等于路程除以时间。变形：s = v · t，t = s / v。',
      en: 'speed equals distance divided by time. Rearranged: s = v · t and t = s / v.'
    },
    symbols: [
      ['v', { de: 'Geschwindigkeit in m/s (auch cm/s oder km/h)', zh: '速度，单位 m/s（也可用 cm/s 或 km/h）', en: 'speed in m/s (also cm/s or km/h)' }],
      ['s', { de: 'zurückgelegter Weg in m (oder cm, km)', zh: '通过的路程，单位 m（或 cm、km）', en: 'distance covered in m (or cm, km)' }],
      ['t', { de: 'dafür gebrauchte Zeit in s (oder h)', zh: '所用的时间，单位 s（或 h）', en: 'time needed in s (or h)' }]
    ],
    example: {
      de: `Stufe 2, s = 40 cm, t = 1,143 s: v = 40 cm / 1,143 s ≈ **35 cm/s**. In Meter pro Sekunde sind das 0,35 m/s.

Wie lange braucht der Wagen auf Stufe 1 für 80 cm? Umstellen: t = s / v = 80 cm / 20 cm/s = **4 s** – das hast du gemessen.

**Umrechnen:** 1 m/s sind 3600 m in einer Stunde (3600 s), also 3,6 km/h. Der Wagen auf Stufe 1 fährt mit 20 cm/s = 0,2 m/s. Das sind 0,2 · 3,6 km/h = **0,72 km/h**. Umgekehrt: 36 km/h : 3,6 = 10 m/s. Die Richtung der Rechnung merkst du dir so: Die Zahl in m/s ist die kleinere.

**Durchschnitt:** Ein Auto fährt 90 km in 1,5 h. Dann ist v = 90 km / 1,5 h = 60 km/h, das sind 60 : 3,6 ≈ 16,7 m/s. Das ist nur der Durchschnitt; zwischendurch kann der Tacho viel mehr oder 0 zeigen.`,
      zh: `第 2 挡，s = 40 cm，t = 1.143 s：v = 40 cm / 1.143 s ≈ **35 cm/s**，即 0.35 m/s。

第 1 挡的小车走 80 cm 要多久？变形：t = s / v = 80 cm / 20 cm/s = **4 s**——这正是你测到的。

**换算：**1 m/s 就是一小时（3600 s）走 3600 m，即 3.6 km/h。第 1 挡的小车速度是 20 cm/s = 0.2 m/s，也就是 0.2 · 3.6 km/h = **0.72 km/h**。反过来：36 km/h ÷ 3.6 = 10 m/s。方向这样记：以 m/s 为单位的数值比较小。

**平均速度：**一辆汽车 1.5 h 行驶 90 km。那么 v = 90 km / 1.5 h = 60 km/h，即 60 ÷ 3.6 ≈ 16.7 m/s。这只是平均值；途中速度表可能显示大得多的数，也可能是 0。`,
      en: `Level 2, s = 40 cm, t = 1.143 s: v = 40 cm / 1.143 s ≈ **35 cm/s**. In metres per second that is 0.35 m/s.

How long does the cart need on level 1 for 80 cm? Rearrange: t = s / v = 80 cm / 20 cm/s = **4 s** – you measured that.

**Converting:** 1 m/s is 3600 m in one hour (3600 s), so 3.6 km/h. The cart on level 1 moves at 20 cm/s = 0.2 m/s. That is 0.2 · 3.6 km/h = **0.72 km/h**. The other way round: 36 km/h ÷ 3.6 = 10 m/s. To remember the direction: the number in m/s is the smaller one.

**Average:** a car drives 90 km in 1.5 h. Then v = 90 km / 1.5 h = 60 km/h, which is 60 ÷ 3.6 ≈ 16.7 m/s. This is only the average; on the way the speedometer may show much more, or 0.`
    },
    deeper: {
      de: 'Warum ist die Steigung im s-t-Diagramm genau v? Zwischen zwei Punkten der Geraden ist die Steigung „Höhenunterschied durch Breitenunterschied“ = Δs / Δt. Bei Stufe 1 liegen die Punkte (1 s | 20 cm) und (3 s | 60 cm) auf der Geraden: Δs / Δt = 40 cm / 2 s = 20 cm/s. Weil die Gerade überall gleich steil ist, bekommst du für jedes Punktepaar dasselbe Ergebnis – bei einer krummen Kurve wäre das nicht so.',
      zh: '为什么 s–t 图像中的斜率恰好是 v？直线上两点之间的斜率是“竖直变化量除以水平变化量”= Δs / Δt。第 1 挡时，点 (1 s | 20 cm) 和 (3 s | 60 cm) 都在直线上：Δs / Δt = 40 cm / 2 s = 20 cm/s。直线处处一样陡，所以任取两点得到的结果相同——曲线就不是这样了。',
      en: 'Why is the slope in the s–t graph exactly v? Between two points of the line the slope is "rise over run" = Δs / Δt. On level 1 the points (1 s | 20 cm) and (3 s | 60 cm) lie on the line: Δs / Δt = 40 cm / 2 s = 20 cm/s. Because the line is equally steep everywhere, any pair of points gives the same result – for a curve that would not be so.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei 80 cm braucht der Wagen länger, also ist er langsamer.“', zh: '“走 80 cm 用的时间更长，所以小车更慢。”', en: '"For 80 cm the cart needs longer, so it is slower."' },
      fix: {
        de: 'Länger dauert es nur, weil der Weg länger ist. Die Geschwindigkeit ist der Quotient s / t, und der bleibt auf Stufe 1 bei 20 cm/s: 80 cm / 4 s = 20 cm/s.',
        zh: '时间更长只是因为路程更长。速度是商 s / t，在第 1 挡始终是 20 cm/s：80 cm / 4 s = 20 cm/s。',
        en: 'It only takes longer because the distance is longer. The speed is the quotient s / t, and on level 1 it stays 20 cm/s: 80 cm / 4 s = 20 cm/s.'
      }
    },
    {
      claim: { de: '„Je weiter oben die Gerade im s-t-Diagramm endet, desto schneller ist der Wagen.“', zh: '“s–t 图像中直线的终点越高，小车就越快。”', en: '"The higher a line ends in the s–t graph, the faster the cart."' },
      fix: {
        de: 'Entscheidend ist die **Steigung**, nicht die Höhe des Endpunkts. Eine lange, flache Gerade kann zu einem langsamen Wagen gehören, der einfach lange gefahren ist. Vergleiche, wie viel Weg in gleicher Zeit dazukommt.',
        zh: '关键是**斜率**，而不是终点的高度。一条又长又平的直线，可能属于一辆很慢、只是跑了很久的小车。要比较的是相同时间内增加了多少路程。',
        en: 'What matters is the **slope**, not the height of the end point. A long, flat line can belong to a slow cart that has simply been running for a long time. Compare how much distance is added in the same time.'
      }
    },
    {
      claim: { de: '„Von m/s nach km/h teilt man durch 3,6.“', zh: '“从 m/s 换成 km/h，要除以 3.6。”', en: '"To go from m/s to km/h you divide by 3.6."' },
      fix: {
        de: 'Genau umgekehrt: Die Einheit km/h ist kleiner als m/s (1 km/h ≈ 0,28 m/s), darum braucht man mehr davon – die Zahl in km/h ist **größer**. 10 m/s = 10 · 3,6 km/h = 36 km/h. Von km/h nach m/s teilt man durch 3,6.',
        zh: '正好相反：km/h 这个单位比 m/s 小（1 km/h ≈ 0.28 m/s），所以需要的个数更多——以 km/h 为单位的数值**更大**。10 m/s = 10 · 3.6 km/h = 36 km/h。从 km/h 换成 m/s 才除以 3.6。',
        en: 'Exactly the other way round: the unit km/h is smaller than m/s (1 km/h ≈ 0.28 m/s), so you need more of it – the number in km/h is **larger**. 10 m/s = 10 · 3.6 km/h = 36 km/h. You divide by 3.6 to go from km/h to m/s.'
      }
    },
    {
      claim: { de: '„Der Tacho im Auto zeigt immer die Durchschnittsgeschwindigkeit.“', zh: '“汽车的速度表显示的永远是平均速度。”', en: '"A car\'s speedometer always shows the average speed."' },
      fix: {
        de: 'Der Tacho zeigt die Geschwindigkeit **in diesem Augenblick**. Der Durchschnitt s / t einer ganzen Fahrt kann ganz anders sein – er enthält auch Ampelstopps und Staus.',
        zh: '速度表显示的是**此刻**的速度。整段行程的平均值 s / t 可能很不一样——它还包括红灯停车和堵车的时间。',
        en: 'The speedometer shows the speed **at this moment**. The average s / t of a whole trip can be very different – it includes traffic-light stops and traffic jams.'
      }
    }
  ],
  life: {
    de: `**Gewitter:** Licht kommt praktisch sofort an, Schall legt etwa 340 m pro Sekunde zurück. Zählst du zwischen Blitz und Donner 3 s, ist das Gewitter ungefähr 1 km entfernt: s = 340 m/s · 3 s ≈ 1 km.

**Zu Fuß und auf dem Rad:** Ein zügiger Fußgänger schafft etwa 5 km/h ≈ 1,4 m/s, ein Radfahrer mit 18 km/h genau 5 m/s. Wer 6 km in 20 min fährt, hat 18 km/h im Durchschnitt.

**Tacho und Messen:** Der Tacho im Auto zeigt die Geschwindigkeit im Augenblick, die Verkehrsüberwachung misst oft nur eine kurze Strecke und deren Zeit – nach demselben Prinzip wie die Lichtschranken im Versuch.

**Weiter:** In der nächsten Lektion, „Überholen auf der Landstraße: Relativgeschwindigkeit“, überholst du ein anderes Auto. Dann zählt nicht allein dein v, sondern der Unterschied der beiden Geschwindigkeiten – die Relativgeschwindigkeit.`,
    zh: `**雷雨：**光几乎瞬间到达，声音每秒大约传播 340 m。如果闪电和雷声之间隔 3 s，雷雨大约在 1 km 外：s = 340 m/s · 3 s ≈ 1 km。

**步行和骑车：**快步行走的人约 5 km/h ≈ 1.4 m/s，骑车人以 18 km/h 行驶就是恰好 5 m/s。20 min 骑 6 km 的人，平均速度是 18 km/h。

**速度表与测量：**汽车的速度表显示此刻的速度；交通监控常常只测量一小段路程和所用的时间——原理和实验里的光电门一样。

**继续：**下一课《乡间公路上超车：相对速度》中，你要超过另一辆车。这时不只看你自己的 v，而要看两个速度之差——相对速度。`,
    en: `**Thunderstorm:** light arrives practically at once, sound covers about 340 m per second. If you count 3 s between lightning and thunder, the storm is about 1 km away: s = 340 m/s · 3 s ≈ 1 km.

**On foot and by bike:** a brisk pedestrian does about 5 km/h ≈ 1.4 m/s, a cyclist at 18 km/h exactly 5 m/s. Someone who rides 6 km in 20 min averages 18 km/h.

**Speedometer and measuring:** the speedometer of a car shows the speed at this moment; traffic enforcement often measures only a short stretch and its time – by the same principle as the light gates in the experiment.

**Next:** in the next lesson, “Overtaking on a country road: relative speed”, you overtake another car. Then your own v is not all that counts, but the difference between the two speeds – the relative speed.`
  },
  quiz: [
    {
      q: { de: 'Ein Auto fährt auf der Autobahn gleichmäßig mit 72 km/h. Wie groß ist seine Geschwindigkeit in m/s?', zh: '一辆汽车在高速公路上以 72 km/h 匀速行驶。它的速度是多少 m/s？', en: 'A car drives steadily on the motorway at 72 km/h. What is its speed in m/s?' },
      options: [
        { de: '20 m/s', zh: '20 m/s', en: '20 m/s' },
        { de: '259 m/s', zh: '259 m/s', en: '259 m/s' },
        { de: '72 m/s', zh: '72 m/s', en: '72 m/s' },
        { de: '2 m/s', zh: '2 m/s', en: '2 m/s' }
      ],
      answer: 0,
      explain: { de: 'Von km/h nach m/s teilt man durch 3,6: 72 : 3,6 = 20 m/s. 259 m/s entsteht, wenn man fälschlich mit 3,6 multipliziert.', zh: '从 km/h 换成 m/s 要除以 3.6：72 ÷ 3.6 = 20 m/s。得到 259 m/s 是因为错误地乘了 3.6。', en: 'To go from km/h to m/s you divide by 3.6: 72 ÷ 3.6 = 20 m/s. 259 m/s comes from wrongly multiplying by 3.6.' }
    },
    {
      q: { de: 'Der Motorwagen fährt auf Stufe 1 mit konstant 20 cm/s. Wie lange braucht er für 150 cm?', zh: '电动小车在第 1 挡以恒定的 20 cm/s 运动。走 150 cm 需要多久？', en: 'The motor cart moves at a constant 20 cm/s on level 1. How long does it need for 150 cm?' },
      options: [
        { de: '7,5 s', zh: '7.5 s', en: '7.5 s' },
        { de: '30 s', zh: '30 s', en: '30 s' },
        { de: '0,13 s', zh: '0.13 s', en: '0.13 s' },
        { de: '170 s', zh: '170 s', en: '170 s' }
      ],
      answer: 0,
      explain: { de: 't = s / v = 150 cm / 20 cm/s = 7,5 s. Die Zeit ergibt sich nur durch Teilen. Multiplizieren (150 · 20 = 3000) ergibt keine Zeit, und 30 entsteht, wenn man 20 mit 1,5 malnimmt.', zh: 't = s / v = 150 cm / 20 cm/s = 7.5 s。时间只能用除法得到。相乘（150 · 20 = 3000）得不到时间，而 30 是把 20 乘以 1.5 得来的。', en: 't = s / v = 150 cm / 20 cm/s = 7.5 s. The time comes only from dividing. Multiplying (150 · 20 = 3000) gives no time, and 30 comes from multiplying 20 by 1.5.' }
    },
    {
      q: { de: 'Zwei Wagen A und B fahren gleichförmig. Im s-t-Diagramm ist A nach 2 s bei 70 cm, B nach 2 s bei 40 cm (beide starten bei s = 0). Welche Geschwindigkeit hat A?', zh: '两辆小车 A 和 B 做匀速运动。在 s–t 图像中，2 s 后 A 在 70 cm，B 在 40 cm（二者都从 s = 0 出发）。A 的速度是多少？', en: 'Two carts A and B move uniformly. In the s–t graph, after 2 s A is at 70 cm and B at 40 cm (both start at s = 0). What is the speed of A?' },
      options: [
        { de: '35 cm/s', zh: '35 cm/s', en: '35 cm/s' },
        { de: '70 cm/s', zh: '70 cm/s', en: '70 cm/s' },
        { de: '140 cm/s', zh: '140 cm/s', en: '140 cm/s' },
        { de: '20 cm/s', zh: '20 cm/s', en: '20 cm/s' }
      ],
      answer: 0,
      explain: { de: 'v = s / t = 70 cm / 2 s = 35 cm/s. Die 70 cm sind der Weg nach 2 s, nicht der Weg in einer Sekunde. B hätte 40 cm / 2 s = 20 cm/s.', zh: 'v = s / t = 70 cm / 2 s = 35 cm/s。70 cm 是 2 s 后的路程，而不是一秒里的路程。B 的速度是 40 cm / 2 s = 20 cm/s。', en: 'v = s / t = 70 cm / 2 s = 35 cm/s. The 70 cm is the distance after 2 s, not the distance in one second. B would have 40 cm / 2 s = 20 cm/s.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 20 / 20, note: 'level 1, s = 20 cm: t in s' },
    { v: 2, calc: () => 40 / 20, note: 'level 1, 40 cm: t' },
    { v: 3, calc: () => 60 / 20, note: 'level 1, 60 cm: t' },
    { v: 4, calc: () => 80 / 20, note: 'level 1, 80 cm: t' },
    { v: 20, calc: () => 40 / 2, note: 'v level 1 from table, cm/s' },
    { v: 1.143, calc: () => Math.round(40 / 35 * 1000) / 1000, note: 'level 2 (35 cm/s), 40 cm: t' },
    { v: 35, calc: () => 40 / (Math.round(40 / 35 * 1000) / 1000), approx: true, note: 'level 2 speed ≈ 35 cm/s' },
    { v: 0.571, calc: () => Math.round(20 / 35 * 1000) / 1000, note: 'level 2, 20 cm: t' },
    { v: 0.35, calc: () => 35 / 100, note: 'level 2 in m/s' },
    { v: 0.2, calc: () => 20 / 100, note: 'level 1 in m/s' },
    { v: 0.72, calc: () => 0.2 * 3.6, note: 'level 1 in km/h' },
    { v: 3600, calc: () => 60 * 60, note: 's per hour' },
    { v: 3.6, calc: () => 3600 / 1000, note: 'km/h per m/s' },
    { v: 10, calc: () => 36 / 3.6, note: '36 km/h in m/s' },
    { v: 36, calc: () => 10 * 3.6, note: '10 m/s in km/h' },
    { v: 40, calc: () => 60 - 20, note: 'Δs between (1 s,20 cm) and (3 s,60 cm)' },
    { v: 2, calc: () => 3 - 1, note: 'Δt between 1 s and 3 s' },
    { v: 1, calc: () => 1000 / 1000, note: 'storm distance in km' , approx: true },
    { v: 1020, calc: () => 340 * 3, note: 'thunder distance in m, approx 1 km', approx: true },
    { v: 1.4, calc: () => 5 / 3.6, approx: true, note: 'pedestrian in m/s' },
    { v: 5, calc: () => 18 / 3.6, note: 'cyclist 18 km/h in m/s' },
    { v: 18, calc: () => 6 / (20 / 60), note: 'cyclist 6 km in 20 min, km/h' },
    { v: 20, calc: () => 72 / 3.6, note: 'quiz 1: 72 km/h in m/s' },
    { v: 259, calc: () => 72 * 3.6, approx: true, note: 'quiz 1 wrong option' },
    { v: 7.5, calc: () => 150 / 20, note: 'quiz 2' },
    { v: 3000, calc: () => 150 * 20, note: 'quiz 2 wrong product' },
    { v: 0.13, calc: () => 20 / 150, approx: true, note: 'quiz 2 wrong option' },
    { v: 170, calc: () => 150 + 20, note: 'quiz 2 wrong option (sum)' },
    { v: 35, calc: () => 70 / 2, note: 'quiz 3: A speed' },
    { v: 20, calc: () => 40 / 2, note: 'quiz 3: B speed' },
    { v: 30, calc: () => 20 * 1.5, note: 'quiz 2 wrong option' },
    { v: 140, calc: () => 70 * 2, note: 'quiz 3 wrong option' },
    { v: 60, calc: () => 90 / 1.5, note: 'average speed of the 90 km trip, km/h' },
    { v: 16.7, calc: () => Math.round(60 / 3.6 * 10) / 10, approx: true, note: '60 km/h in m/s' },
    { v: 0.28, calc: () => Math.round(1 / 3.6 * 100) / 100, approx: true, note: '1 km/h in m/s' }
  ]
});
