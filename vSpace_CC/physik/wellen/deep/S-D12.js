/* S-D12 · Wissen: Ein Erdbeben orten / 确定地震位置 / Locating an earthquake */
Lab.deep({
  id: 'S-D12',
  lead: {
    de: 'Bei einem Erdbeben laufen zwei Wellen gleichzeitig los, aber verschieden schnell. Aus dem Zeitabstand, mit dem sie an einer Messstation ankommen, folgt die Entfernung zum Beben. Drei Stationen zusammen verraten dann den Ort: das [[epizentrum|Epizentrum]].',
    zh: '地震发生时，两种波同时出发，但快慢不同。由它们到达台站的时间差，可以算出台站到地震的距离。三个台站合在一起，就能找出地震的位置：[[epizentrum]]。',
    en: 'In an earthquake two waves set off at the same moment, but at different speeds. The time gap between their arrivals at a station gives the distance to the quake. Three stations together then reveal the place: the [[epizentrum|epicentre]].'
  },
  seen: {
    de: `Du hattest drei Messstationen S1, S2 und S3 und im Diagramm ihre Seismogramme. Jede Kurve ist zuerst fast ruhig. Dann setzt die schnelle **P-Welle** ein (blaue Marke), später die langsamere **S-Welle** mit größeren Ausschlägen (rote Marke). Beim Beben A kommt die P-Welle bei S1 etwa 30,0 s nach Bebenbeginn an, die S-Welle nach 51,5 s. Dazwischen liegen **21,5 s**. Bei S2 sind es 18,8 s, bei S3 19,4 s.

Dann hast du den ersten Entfernungskreis um S1 gezeichnet: Radius 180 km. Vor dem zweiten Kreis solltest du vorhersagen, wie viele Stationen man braucht. Danach kamen der Kreis um S2 (158 km) und der um S3 (163 km). Beim dritten Kreis erschien die Marke **Erdbeben** dort, wo sich alle drei treffen.

Zum Schluss hast du auch die Beben B und C geortet:

<table><tr><th>Beben</th><th>S1</th><th>S2</th><th>S3</th></tr><tr><td>A</td><td>21,5 s → 180 km</td><td>18,8 s → 158 km</td><td>19,4 s → 163 km</td></tr><tr><td>B</td><td>24,9 s → 209 km</td><td>33,7 s → 283 km</td><td>10,1 s → 85 km</td></tr><tr><td>C</td><td>39,6 s → 333 km</td><td>21,1 s → 177 km</td><td>16,2 s → 136 km</td></tr></table>

Je länger die Zeit zwischen P und S, desto weiter ist die Station vom Beben entfernt.`,
    zh: `你有三个台站 S1、S2 和 S3，图表里是它们的地震图。每条曲线起初几乎是平静的。接着较快的 **P 波**到达（蓝色标记），然后是较慢、振幅更大的 **S 波**（红色标记）。地震 A 发生后约 30.0 s，P 波到达 S1；51.5 s 时 S 波到达。两者相隔 **21.5 s**。S2 处相隔 18.8 s，S3 处相隔 19.4 s。

然后你画出了以 S1 为圆心的第一个距离圆：半径 180 km。在画第二个圆之前，你要先预测需要几个台站。之后画出了 S2 的圆（158 km）和 S3 的圆（163 km）。画到第三个圆时，三个圆相交的地方出现了标记**地震**。

最后你还确定了地震 B 和 C 的位置：

<table><tr><th>地震</th><th>S1</th><th>S2</th><th>S3</th></tr><tr><td>A</td><td>21.5 s → 180 km</td><td>18.8 s → 158 km</td><td>19.4 s → 163 km</td></tr><tr><td>B</td><td>24.9 s → 209 km</td><td>33.7 s → 283 km</td><td>10.1 s → 85 km</td></tr><tr><td>C</td><td>39.6 s → 333 km</td><td>21.1 s → 177 km</td><td>16.2 s → 136 km</td></tr></table>

时间差越大，台站离地震越远。`,
    en: `You had three stations S1, S2 and S3 and their seismograms in the diagram. Each curve is almost calm at first. Then the fast **P wave** arrives (blue mark), later the slower **S wave** with larger swings (red mark). For quake A the P wave reaches S1 about 30.0 s after the quake begins, the S wave after 51.5 s. Between them lie **21.5 s**. At S2 the gap is 18.8 s, at S3 19.4 s.

Then you drew the first distance circle around S1: radius 180 km. Before the second circle you had to predict how many stations are needed. After that came the circle around S2 (158 km) and the one around S3 (163 km). With the third circle the marker **earthquake** appeared where all three meet.

Finally you located quakes B and C as well:

<table><tr><th>Quake</th><th>S1</th><th>S2</th><th>S3</th></tr><tr><td>A</td><td>21.5 s → 180 km</td><td>18.8 s → 158 km</td><td>19.4 s → 163 km</td></tr><tr><td>B</td><td>24.9 s → 209 km</td><td>33.7 s → 283 km</td><td>10.1 s → 85 km</td></tr><tr><td>C</td><td>39.6 s → 333 km</td><td>21.1 s → 177 km</td><td>16.2 s → 136 km</td></tr></table>

The longer the time gap, the farther the station is from the quake.`
  },
  why: {
    de: `Ein Beben entsteht meist, wenn Gestein in der Tiefe plötzlich bricht oder verrutscht. Die Stelle, an der das beginnt, heißt **Hypozentrum** (Erdbebenherd). Das **Epizentrum** ist der Punkt an der Erdoberfläche senkrecht darüber. Vom Herd breiten sich Wellen aus. Die **P-Welle** ist eine [[longitudinalwelle|Longitudinalwelle]]: Das Gestein wird in Laufrichtung zusammengedrückt und gedehnt. Die **S-Welle** ist eine [[transversalwelle|Transversalwelle]]: Das Gestein schwingt quer zur Laufrichtung. In der Erdkruste rechnen wir mit 6 km/s für P und 3,5 km/s für S.

Stell dir zwei Läufer vor, die gemeinsam starten, aber verschieden schnell sind. Nach kurzer Strecke liegt nur ein kleiner Abstand zwischen ihnen, nach langer Strecke ein großer. Wer im Ziel nur die Pause zwischen beiden stoppt, kann daraus die Streckenlänge ausrechnen – auch ohne den Startschuss gehört zu haben. Genau so arbeitet die Station: Sie weiß nicht, wann das Beben begonnen hat, aber sie misst die Pause zwischen P und S.

Die Entfernung allein sagt nichts über die Richtung. Alle Orte mit 180 km Abstand zu S1 bilden einen **Kreis** um S1. Eine zweite Station liefert einen zweiten Kreis. Zwei Kreise schneiden sich hier in zwei Punkten, die spiegelbildlich zur Verbindungslinie der beiden Stationen liegen. Erst eine dritte Station, die **nicht** auf dieser Linie liegt, entscheidet: Ihr Kreis geht nur durch einen der beiden Punkte.

Das Modell ist vereinfacht: Die Wellen laufen überall gleich schnell, das Beben liegt nahe an der Oberfläche, und die Zeiten sind genau. In Wirklichkeit treffen sich die Kreise meist nicht genau in einem Punkt. Deshalb wertet man viele Stationen aus und sucht den Ort, der zu allen Messungen am besten passt.`,
    zh: `地震大多是地下深处的岩石突然断裂或错动引起的。断裂开始的地方叫**震源**，震源正上方的地表点叫**震中**。波从震源向外传播。**P 波**是[[longitudinalwelle]]：岩石沿传播方向被压紧和拉开。**S 波**是[[transversalwelle]]：岩石的振动方向与传播方向垂直。在地壳中，我们取 P 波 6 km/s、S 波 3.5 km/s。

想象两个同时起跑、速度不同的跑步者。跑了一小段，两人相距很近；跑了很长一段，差距就很大。终点处的人只要测出两人先后到达的时间差，就能算出赛程有多长——即使没听到发令枪。台站正是这样工作的：它不知道地震何时开始，却能测出 P 波与 S 波之间的间隔。

单凭距离并不能知道方向。所有与 S1 相距 180 km 的地点，组成一个以 S1 为圆心的**圆**。第二个台站给出第二个圆。这里两个圆相交于两点，这两点关于两台站的连线对称。要靠第三个**不在**这条连线上的台站来判断：它的圆只通过两点中的一个。

这个模型是简化的：波在各处速度相同，震源靠近地表，时间测得完全准确。实际上各个圆通常不会恰好交于一点。因此人们会分析许多台站的数据，寻找与所有测量最吻合的位置。`,
    en: `A quake usually happens when rock deep down suddenly breaks or slips. The place where this starts is called the **focus** (hypocentre). The **epicentre** is the point on the Earth's surface directly above it. Waves spread out from the focus. The **P wave** is a [[longitudinalwelle|longitudinal wave]]: the rock is squeezed and stretched along the direction of travel. The **S wave** is a [[transversalwelle|transverse wave]]: the rock vibrates across the direction of travel. In the Earth's crust we use 6 km/s for P and 3.5 km/s for S.

Picture two runners who start together but run at different speeds. After a short distance there is only a small gap between them, after a long distance a large one. Someone at the finish who times just the pause between the two can work out the length of the course – even without having heard the starting gun. A station works exactly like this: it does not know when the quake began, but it measures the pause between P and S.

A distance alone says nothing about the direction. All places 180 km from S1 form a **circle** around S1. A second station gives a second circle. Here two circles cross at two points, which mirror each other across the line joining the two stations. Only a third station that is **not** on this line decides: its circle passes through just one of the two points.

The model is simplified: the waves travel equally fast everywhere, the quake lies close to the surface, and the times are exact. In reality the circles usually do not meet in exactly one point. That is why many stations are analysed to find the place that fits all the measurements best.`
  },
  formula: {
    intro: {
      de: `Die P-Welle braucht für die Entfernung d die Zeit d / vP, die S-Welle die längere Zeit d / vS. Der Unterschied ist

Δt = d / vS − d / vP = d · (vP − vS) / (vP · vS).

Nach d aufgelöst ergibt das die Formel.`,
      zh: `走过距离 d，P 波需要的时间是 d / vP，S 波需要更长的时间 d / vS。两者之差为

Δt = d / vS − d / vP = d · (vP − vS) / (vP · vS)。

解出 d，就得到公式。`,
      en: `To cover the distance d the P wave needs the time d / vP, the S wave the longer time d / vS. The difference is

Δt = d / vS − d / vP = d · (vP − vS) / (vP · vS).

Solving for d gives the formula.`
    },
    eq: 'd = Δt · vP · vS / (vP − vS)',
    read: {
      de: 'd gleich Delta t mal v-P mal v-S, geteilt durch v-P minus v-S.',
      zh: 'd 等于 Δt 乘 vP 乘 vS，再除以 vP 减 vS 的差。',
      en: 'd equals delta t times v-P times v-S, divided by v-P minus v-S.'
    },
    symbols: [
      ['d', { de: 'Entfernung der Station vom Beben in km', zh: '台站到地震的距离，单位 km', en: 'distance from the station to the quake in km' }],
      ['Δt', { de: 'Zeit zwischen der Ankunft von P- und S-Welle in s', zh: 'P 波与 S 波到达的时间差，单位 s', en: 'time between the arrivals of the P and S waves in s' }],
      ['vP', { de: 'Geschwindigkeit der P-Welle, hier 6 km/s', zh: 'P 波速度，这里是 6 km/s', en: 'speed of the P wave, here 6 km/s' }],
      ['vS', { de: 'Geschwindigkeit der S-Welle, hier 3,5 km/s', zh: 'S 波速度，这里是 3.5 km/s', en: 'speed of the S wave, here 3.5 km/s' }]
    ],
    example: {
      de: `Der Faktor ist 6 · 3,5 / (6 − 3,5) km/s = 21 / 2,5 km/s = **8,4 km/s**.

Station S1, Beben A: d = 8,4 km/s · 21,5 s ≈ **180 km**.

Station S3, Beben B: d = 8,4 km/s · 10,1 s ≈ **85 km**.`,
      zh: `系数为 6 · 3.5 / (6 − 3.5) km/s = 21 / 2.5 km/s = **8.4 km/s**。

台站 S1，地震 A：d = 8.4 km/s · 21.5 s ≈ **180 km**。

台站 S3，地震 B：d = 8.4 km/s · 10.1 s ≈ **85 km**。`,
      en: `The factor is 6 · 3.5 / (6 − 3.5) km/s = 21 / 2.5 km/s = **8.4 km/s**.

Station S1, quake A: d = 8.4 km/s · 21.5 s ≈ **180 km**.

Station S3, quake B: d = 8.4 km/s · 10.1 s ≈ **85 km**.`
    },
    deeper: {
      de: 'Der Herd (Hypozentrum) liegt in Wahrheit in einer Tiefe h. Aus Δt folgt dann der schräge Abstand d dorthin. Auf der Karte ist der Abstand zum Epizentrum dann nach Pythagoras √(d² − h²). Bei d = 180 km und h = 10 km sind das 179,7 km, fast kein Unterschied. Bei h = 100 km wären es (mit denselben Geschwindigkeiten gerechnet) nur 149,7 km. Deshalb bestimmt man die Tiefe mit.',
      zh: '实际上，震源位于深度 h 处。由 Δt 得出的是到震源的斜向距离 d。根据勾股定理，地图上到震中的距离是 √(d² − h²)。当 d = 180 km、h = 10 km 时为 179.7 km，几乎没有差别。若 h = 100 km（仍按同样的波速计算），就只有 149.7 km。所以深度也要一起确定。',
      en: 'In truth the focus lies at a depth h. Δt then gives the slant distance d to it. On the map the distance to the epicentre is then √(d² − h²) by Pythagoras. For d = 180 km and h = 10 km that is 179.7 km, hardly any difference. For h = 100 km it would be only 149.7 km (calculated with the same speeds). That is why the depth is determined as well.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Entfernung ist Δt mal Wellengeschwindigkeit.“', zh: '“距离就是 Δt 乘以波速。”', en: '"The distance is Δt times the wave speed."' },
      fix: {
        de: 'Δt ist nicht die Laufzeit einer Welle, sondern der Unterschied zweier Laufzeiten. 21,5 s mal 6 km/s ergäbe 129 km, mal 3,5 km/s nur 75 km. Richtig ist der Faktor 8,4 km/s, also 180 km.',
        zh: 'Δt 不是某一种波的传播时间，而是两个传播时间之差。21.5 s 乘 6 km/s 得 129 km，乘 3.5 km/s 只有 75 km。正确的系数是 8.4 km/s，结果是 180 km。',
        en: 'Δt is not the travel time of one wave but the difference of two travel times. 21.5 s times 6 km/s would give 129 km, times 3.5 km/s only 75 km. The correct factor is 8.4 km/s, giving 180 km.'
      }
    },
    {
      claim: { de: '„Zwei Stationen reichen, ihre Kreise schneiden sich ja.“', zh: '“两个台站就够了，它们的圆不是相交了吗。”', en: '"Two stations are enough, their circles cross after all."' },
      fix: {
        de: 'Sie schneiden sich im Allgemeinen an zwei Stellen. Beide passen zu beiden Messungen. Erst der dritte Kreis schließt eine davon aus.',
        zh: '两个圆一般有两个交点，这两处都符合两个台站的测量结果。要靠第三个圆排除其中一个。',
        en: 'In general they cross in two places. Both fit both measurements. Only the third circle rules one of them out.'
      }
    },
    {
      claim: { de: '„Das Beben beginnt in dem Moment, in dem die Station die P-Welle misst.“', zh: '“台站测到 P 波的那一刻，就是地震开始的时刻。”', en: '"The quake starts at the moment the station records the P wave."' },
      fix: {
        de: 'Die Welle war schon unterwegs. Beim Beben A kam sie bei S1 erst rund 30,0 s nach dem Bruch an. Den Startzeitpunkt braucht man zum Orten aber nicht zu kennen.',
        zh: '波在路上已经走了一段时间。地震 A 中，断裂发生约 30.0 s 之后，波才到达 S1。不过定位时并不需要知道发震时刻。',
        en: 'The wave had already been travelling. For quake A it reached S1 only about 30.0 s after the break. But you do not need to know the starting time to locate the quake.'
      }
    },
    {
      claim: { de: '„Das Epizentrum ist die Stelle, an der das Gestein bricht.“', zh: '“震中就是岩石断裂的地方。”', en: '"The epicentre is the place where the rock breaks."' },
      fix: {
        de: 'Der Bruch beginnt in der Tiefe, im Hypozentrum. Das Epizentrum ist nur der Punkt an der Oberfläche darüber – der Punkt, den man auf einer Karte einzeichnet.',
        zh: '断裂从地下深处的震源开始。震中只是震源正上方的地表点，也就是地图上标出的那个点。',
        en: 'The break starts deep down, at the focus. The epicentre is only the point on the surface above it – the point that is marked on a map.'
      }
    }
  ],
  life: {
    de: `**Gewitter:** Du siehst den Blitz fast sofort, der Donner kommt später. Aus der Pause schätzt du die Entfernung: ungefähr 3 s pro Kilometer.

**Frühwarnung:** Die P-Welle kommt zuerst und ist meist schwächer. Warnsysteme, etwa in Japan, erkennen sie und melden das Beben, bevor in weiter entfernten Orten die stärkeren Wellen eintreffen. Oft bleiben nur Sekunden – genug, um Züge abzubremsen. Vorhersagen kann ein solches System nichts: Es meldet nur ein Beben, das schon begonnen hat. Ganz nah am Epizentrum kommt die Warnung oft zu spät.

**Satellitenortung:** Auch GPS bestimmt deinen Ort aus Entfernungen, nämlich zu Satelliten. Im Raum und mit der ungenauen Uhr des Empfängers braucht man dafür mindestens vier.

Ein starkes Beben unter dem Meer, das den Meeresboden ruckartig hebt oder senkt, kann eine riesige Welle auslösen. Darum geht es in der nächsten Lektion **„Tsunami: Flachwasserwellen“**.`,
    zh: `**雷雨：** 闪电几乎立刻就能看到，雷声却来得晚。根据间隔可以估计距离：大约每千米 3 s。

**地震预警：** P 波最先到达，通常也较弱。预警系统（例如日本的系统）识别出它，在更强的波到达较远地区之前发出警报。往往只有几秒钟——但足以让列车开始刹车。这种系统并不能预测地震：它只能报告已经开始的地震。在震中附近，警报常常来不及。

**卫星定位：** GPS 也是靠距离确定你的位置，只是测到卫星的距离。由于要在三维空间中定位，接收机的时钟又不够准，至少需要四颗卫星。

海底下的强烈地震如果使海床突然抬升或下沉，可能激起巨大的波浪。这就是下一课**“海啸：浅水波”**的内容。`,
    en: `**Thunderstorms:** you see the lightning almost at once, the thunder comes later. From the pause you estimate the distance: about 3 s per kilometre.

**Early warning:** the P wave arrives first and is usually weaker. Warning systems, for example in Japan, detect it and announce the quake before the stronger waves reach places farther away. Often only seconds remain – enough to start braking trains. Such a system predicts nothing: it only reports a quake that has already begun. Very close to the epicentre the warning often comes too late.

**Satellite positioning:** GPS also finds your position from distances, in this case to satellites. In three dimensions and with the receiver's inaccurate clock, at least four are needed.

A strong quake under the sea that suddenly lifts or lowers the sea floor can set off a huge wave. That is the topic of the next lesson, **"Tsunami: shallow-water waves"**.`
  },
  quiz: [
    {
      q: { de: 'Eine Station misst 15 s zwischen P und S (vP = 6 km/s, vS = 3,5 km/s, Beben nahe der Oberfläche). Wie weit ist das Beben entfernt?', zh: '某台站测得 P 波与 S 波相隔 15 s（vP = 6 km/s，vS = 3.5 km/s，震源靠近地表）。地震有多远？', en: 'A station measures 15 s between P and S (vP = 6 km/s, vS = 3.5 km/s, quake near the surface). How far away is the quake?' },
      options: [
        { de: '126 km', zh: '126 km', en: '126 km' },
        { de: '90 km', zh: '90 km', en: '90 km' },
        { de: '52,5 km', zh: '52.5 km', en: '52.5 km' }
      ],
      answer: 0,
      explain: { de: 'd = 8,4 km/s · 15 s = 126 km. 90 km und 52,5 km entstehen, wenn man nur mit einer Wellengeschwindigkeit multipliziert.', zh: 'd = 8.4 km/s · 15 s = 126 km。只乘某一种波速，才会得到 90 km 或 52.5 km。', en: 'd = 8.4 km/s · 15 s = 126 km. 90 km and 52.5 km come from multiplying by just one wave speed.' }
    },
    {
      q: { de: 'Du hast nur die Zeit zwischen P und S von einer einzigen Station (Beben nahe der Oberfläche, Geschwindigkeiten bekannt). Was weißt du über das Epizentrum?', zh: '你只有一个台站的 P–S 时间差（震源靠近地表，波速已知）。关于震中你能知道什么？', en: 'You only have the P–S time from a single station (quake near the surface, speeds known). What do you know about the epicentre?' },
      options: [
        { de: 'Es liegt irgendwo auf einem Kreis um die Station.', zh: '它在以该台站为圆心的圆上某处。', en: 'It lies somewhere on a circle around the station.' },
        { de: 'Sein genauer Ort steht fest.', zh: '它的确切位置已经确定。', en: 'Its exact position is fixed.' },
        { de: 'Es liegt an einem von genau zwei Punkten.', zh: '它在恰好两个点中的一个。', en: 'It is at one of exactly two points.' }
      ],
      answer: 0,
      explain: { de: 'Die Zeit liefert nur die Entfernung, nicht die Richtung. Zwei Punkte bleiben erst übrig, wenn ein zweiter Kreis dazukommt.', zh: '时间差只给出距离，不给出方向。要加上第二个圆，才会只剩两个点。', en: 'The time gives only the distance, not the direction. Two points remain only once a second circle is added.' }
    },
    {
      q: { de: 'Station X misst Δt = 10 s, Station Y Δt = 20 s, für dasselbe Beben (gleiche Geschwindigkeiten überall, Beben nahe der Oberfläche). Was folgt?', zh: '同一次地震，台站 X 测得 Δt = 10 s，台站 Y 测得 Δt = 20 s（各处波速相同，震源靠近地表）。可得出什么结论？', en: 'Station X measures Δt = 10 s, station Y Δt = 20 s, for the same quake (same speeds everywhere, quake near the surface). What follows?' },
      options: [
        { de: 'Y ist doppelt so weit vom Epizentrum entfernt wie X.', zh: 'Y 到震中的距离是 X 的两倍。', en: 'Y is twice as far from the epicentre as X.' },
        { de: 'X ist doppelt so weit entfernt wie Y.', zh: 'X 的距离是 Y 的两倍。', en: 'X is twice as far away as Y.' },
        { de: 'Bei Y hat das Beben 10 s später begonnen.', zh: '对 Y 来说，地震晚开始了 10 s。', en: 'For Y the quake started 10 s later.' }
      ],
      answer: 0,
      explain: { de: 'd ist proportional zu Δt: 84 km für X und 168 km für Y. Das Beben beginnt für alle Stationen im selben Augenblick.', zh: 'd 与 Δt 成正比：X 为 84 km，Y 为 168 km。对所有台站来说，地震都在同一时刻开始。', en: 'd is proportional to Δt: 84 km for X and 168 km for Y. The quake starts at the same instant for every station.' }
    }
  ],
  ledger: [
    { v: 30.0, calc: () => Math.hypot(150, 100) / 6, note: 'P arrival S1, quake A' },
    { v: 51.5, calc: () => Math.hypot(150, 100) / 3.5, note: 'S arrival S1, quake A' },
    { v: 21.5, calc: () => Math.hypot(150, 100) / 8.4, note: 'S-P S1 A' },
    { v: 18.8, calc: () => Math.hypot(150, 50) / 8.4, note: 'S-P S2 A' },
    { v: 19.4, calc: () => Math.hypot(30, 160) / 8.4, note: 'S-P S3 A' },
    { v: 180, calc: () => Math.hypot(150, 100), note: 'S1 A km' },
    { v: 158, calc: () => Math.hypot(150, 50), note: 'S2 A km' },
    { v: 163, calc: () => Math.hypot(30, 160), note: 'S3 A km' },
    { v: 24.9, calc: () => Math.hypot(60, 200) / 8.4, note: 'S-P S1 B' },
    { v: 33.7, calc: () => Math.hypot(240, 150) / 8.4, note: 'S-P S2 B' },
    { v: 10.1, calc: () => Math.hypot(60, 60) / 8.4, note: 'S-P S3 B' },
    { v: 209, calc: () => Math.hypot(60, 200), note: 'S1 B km' },
    { v: 283, calc: () => Math.hypot(240, 150), note: 'S2 B km' },
    { v: 85, calc: () => Math.hypot(60, 60), note: 'S3 B km' },
    { v: 39.6, calc: () => Math.hypot(250, 220) / 8.4, note: 'S-P S1 C' },
    { v: 21.1, calc: () => Math.hypot(50, 170) / 8.4, note: 'S-P S2 C' },
    { v: 16.2, calc: () => Math.hypot(130, 40) / 8.4, note: 'S-P S3 C' },
    { v: 333, calc: () => Math.hypot(250, 220), note: 'S1 C km' },
    { v: 177, calc: () => Math.hypot(50, 170), note: 'S2 C km' },
    { v: 136, calc: () => Math.hypot(130, 40), note: 'S3 C km' },
    { v: 8.4, calc: () => 6 * 3.5 / (6 - 3.5), note: 'factor km/s' },
    { v: 21, calc: () => 6 * 3.5, note: 'numerator' },
    { v: 2.5, calc: () => 6 - 3.5, note: 'denominator' },
    { v: 179.7, calc: () => Math.sqrt(180 * 180 - 10 * 10), note: 'epicentral distance, depth 10 km' },
    { v: 149.7, calc: () => Math.sqrt(180 * 180 - 100 * 100), note: 'epicentral distance, depth 100 km' },
    { v: 129, calc: () => 21.5 * 6, note: 'wrong: dt*vP' },
    { v: 75, calc: () => 21.5 * 3.5, note: 'wrong: dt*vS' },
    { v: 3, calc: () => 1000 / 340, note: 'thunder s per km' },
    { v: 126, calc: () => 8.4 * 15, note: 'quiz 1' },
    { v: 90, calc: () => 6 * 15, note: 'quiz 1 wrong' },
    { v: 52.5, calc: () => 3.5 * 15, note: 'quiz 1 wrong' },
    { v: 84, calc: () => 8.4 * 10, note: 'quiz 3 X' },
    { v: 168, calc: () => 8.4 * 20, note: 'quiz 3 Y' }
  ]
});
