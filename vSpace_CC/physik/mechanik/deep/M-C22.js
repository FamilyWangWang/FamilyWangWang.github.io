/* M-C22 · Wissen: Überholen und Relativgeschwindigkeit / 超车与相对速度 / Overtaking and relative speed */
Lab.deep({
  id: 'M-C22',
  lead: {
    de: 'Beim Überholen kommt es nicht darauf an, wie schnell das Auto ist, sondern **wie viel schneller als der Lkw**. Dieser Unterschied ist die Relativgeschwindigkeit. Je kleiner er ist, desto länger dauert das Überholen – und desto weiter muss man auf der Landstraße vorausschauen.',
    zh: '超车时，关键不在于汽车有多快，而在于**比卡车快多少**。这个速度差就是相对速度。它越小，超车花的时间就越长，在乡间公路上需要看得越远。',
    en: 'When overtaking, what matters is not how fast the car is, but **how much faster than the lorry**. That difference is the relative speed. The smaller it is, the longer the overtaking takes – and the further ahead you must be able to see on a country road.'
  },
  seen: {
    de: `Im Labor fährt ein Auto mit 100 km/h an einem Lkw (18 m lang) vorbei. Du hast nur die Geschwindigkeit des Lkw verändert. Das Auto startet 20 m hinter dem Lkw, muss den Lkw (18 m) und die eigene Länge (4,5 m) hinter sich bringen und noch 20 m Sicherheitsabstand vor dem Lkw gewinnen. Zusammen sind das 62,5 m – **relativ zum Lkw**.

Das Labor zeigt dir zu jeder Lkw-Geschwindigkeit drei Werte: Überholzeit, Überholweg und die nötige freie Sicht bei Gegenverkehr mit 100 km/h. Eine kleine Tabelle:

<table><tr><th>Lkw</th><th>Unterschied</th><th>Zeit</th><th>Überholweg</th><th>nötige Sicht</th></tr><tr><td>50 km/h</td><td>50 km/h</td><td>4,50 s</td><td>125 m</td><td>250 m</td></tr><tr><td>60 km/h</td><td>40 km/h</td><td>5,63 s</td><td>156 m</td><td>313 m</td></tr><tr><td>70 km/h</td><td>30 km/h</td><td>7,50 s</td><td>208 m</td><td>417 m</td></tr><tr><td>80 km/h</td><td>20 km/h</td><td>11,25 s</td><td>313 m</td><td>625 m</td></tr></table>

Beim Wechsel von 60 auf 80 km/h hat sich der Unterschied halbiert – und Zeit und Überholweg haben sich **verdoppelt**. Das war die Vorhersage. Bei 50 km/h dauerte das Überholen genau 4,50 s. Und bei 400 m freier Sicht war 60 km/h die letzte Stufe, die reichte (313 m); bei 70 km/h wären 417 m nötig gewesen.

Die Anzeige rundet die Zeit auf Hundertstel (daher „5,63 s“, genauer 5,625 s) und die Wege auf ganze Meter. Gerechnet wird mit konstanten Geschwindigkeiten: Das Auto fährt immer genau 100 km/h, der Lkw gleichmäßig mit der eingestellten Geschwindigkeit. Echter Verkehr ist weniger glatt; das Labor ist ein vereinfachtes Modell.`,
    zh: `实验室里，一辆 100 km/h 的汽车超过一辆卡车（长 18 m）。你只改变了卡车的速度。汽车从卡车后 20 m 处出发，要越过卡车（18 m）和自己的车长（4.5 m），还要在卡车前方再留出 20 m 的安全距离。合起来是 62.5 m——这是**相对于卡车**的路程。

对每一个卡车速度，实验室显示三个数值：超车时间、超车距离，以及有 100 km/h 对向来车时所需的无遮挡视距。一张小表：

<table><tr><th>卡车</th><th>速度差</th><th>时间</th><th>超车距离</th><th>所需视距</th></tr><tr><td>50 km/h</td><td>50 km/h</td><td>4.50 s</td><td>125 m</td><td>250 m</td></tr><tr><td>60 km/h</td><td>40 km/h</td><td>5.63 s</td><td>156 m</td><td>313 m</td></tr><tr><td>70 km/h</td><td>30 km/h</td><td>7.50 s</td><td>208 m</td><td>417 m</td></tr><tr><td>80 km/h</td><td>20 km/h</td><td>11.25 s</td><td>313 m</td><td>625 m</td></tr></table>

从 60 变到 80 km/h，速度差减半——时间和超车距离**加倍**。这正是那道预测题的答案。卡车 50 km/h 时，超车恰好用 4.50 s。视距 400 m 时，最高 60 km/h 还够用（313 m）；70 km/h 就需要 417 m 了。

显示时，时间取到百分位（所以显示“5.63 s”，更精确是 5.625 s），距离取整米。计算时假设速度恒定：汽车始终恰好 100 km/h，卡车以设定的速度匀速行驶。真实交通没有这么理想；实验室是一个简化模型。`,
    en: `In the lab a car at 100 km/h passes a lorry (18 m long). You only changed the lorry's speed. The car starts 20 m behind the lorry, must get past the lorry (18 m) and its own length (4.5 m), and gain a further 20 m safety gap in front of the lorry. Together that is 62.5 m – **relative to the lorry**.

For every lorry speed the lab shows three values: overtaking time, overtaking distance and the clear view needed with oncoming traffic at 100 km/h. A small table:

<table><tr><th>lorry</th><th>difference</th><th>time</th><th>overtaking distance</th><th>view needed</th></tr><tr><td>50 km/h</td><td>50 km/h</td><td>4.50 s</td><td>125 m</td><td>250 m</td></tr><tr><td>60 km/h</td><td>40 km/h</td><td>5.63 s</td><td>156 m</td><td>313 m</td></tr><tr><td>70 km/h</td><td>30 km/h</td><td>7.50 s</td><td>208 m</td><td>417 m</td></tr><tr><td>80 km/h</td><td>20 km/h</td><td>11.25 s</td><td>313 m</td><td>625 m</td></tr></table>

From 60 to 80 km/h the difference halved – and time and overtaking distance **doubled**. That was the prediction. At 50 km/h overtaking took exactly 4.50 s. And with 400 m of clear view, 60 km/h was the last step that was enough (313 m); at 70 km/h you would have needed 417 m.

The display rounds the time to hundredths (hence "5.63 s", more precisely 5.625 s) and the distances to whole metres. The calculation assumes constant speeds: the car always drives exactly 100 km/h, the lorry uniformly at the set speed. Real traffic is less tidy; the lab is a simplified model.`
  },
  why: {
    de: `Stell dir vor, du sitzt im Auto und der Lkw neben dir fährt fast genauso schnell. Aus deiner Sicht kriecht er nur langsam nach hinten. Dass beide mit 80 oder 100 km/h über die Straße rasen, spielt für diesen Eindruck keine Rolle. Für die Bewegung **gegeneinander** zählt allein, wie sich die Abstände ändern.

Diese Änderung beschreibt die **Relativgeschwindigkeit**. Fahren zwei Fahrzeuge in dieselbe Richtung, ziehst du die [[geschwindigkeit|Geschwindigkeiten]] voneinander ab. Fahren sie aufeinander zu, nimmt der Abstand schneller ab, und du addierst sie. Voraussetzung ist hier immer: Beide fahren gleichmäßig, also mit gleichbleibender Geschwindigkeit, geradeaus.

Die 62,5 m sind ein Weg im Bezug auf den Lkw. Die Straße sieht etwas anderes: Während das Auto sich relativ zum Lkw 62,5 m nach vorn schiebt, fährt der Lkw selbst auch weiter. Der Überholweg auf der Straße ist deshalb viel länger – bei 60 km/h für den Lkw sind es 156 m. Man berechnet ihn mit der Zeit: Das Auto ist so lange unterwegs, bis es die 62,5 m relativ geschafft hat, und legt in dieser Zeit mit 100 km/h seinen Straßenweg zurück.

Warum ist die nötige Sicht doppelt so groß? Auf der Gegenspur kommt ein Auto mit 100 km/h entgegen. In der Überholzeit fährt es genauso weit wie das überholende Auto. Damit nichts passiert, muss die freie Strecke vor dir beide Wege umfassen: Überholweg plus Weg des Gegenverkehrs, also etwa das Doppelte. Das ist vereinfacht: Das Labor rechnet ohne Reaktionszeit und ohne Reserve; im Straßenverkehr braucht man mehr Sicht.

Der Zusammenhang ist nicht linear: Ein kleiner Unterschied macht das Überholen extrem lang. Bei 20 km/h Unterschied sind es 11,25 s, bei 10 km/h wären es schon 22,5 s. Die Zeit ist umgekehrt proportional zum Unterschied.`,
    zh: `想象你坐在车里，旁边的卡车几乎和你一样快。在你看来，它只是慢慢地向后移动。两辆车相对公路是 80 还是 100 km/h，对这个印象毫无影响。对它们**彼此**的运动来说，只有距离怎样变化才重要。

这种变化就是**相对速度**。两辆车同向行驶时，把[[geschwindigkeit|速度]]相减。相向行驶时，距离缩短得更快，所以要相加。这里始终有个前提：两辆车都在直线上匀速行驶。

62.5 m 是相对于卡车的路程。公路看到的则不同：汽车相对卡车向前移动 62.5 m 的同时，卡车自己也在往前开。所以公路上的超车距离要长得多——卡车 60 km/h 时是 156 m。它通过时间来计算：汽车一直开到相对路程达到 62.5 m 为止，这段时间里它以 100 km/h 走过自己的公路路程。

为什么所需视距是两倍？对向车道上有一辆车以 100 km/h 驶来。在超车时间内，它走的路和超车的汽车一样长。为了安全，你前方的空路必须容纳这两段路程：超车距离加上对向来车的路程，也就是大约两倍。这是简化的算法：实验室没有计入反应时间和余量，真实道路需要更长的视距。

这种关系不是线性的：速度差稍小一点，超车就会变得极长。速度差 20 km/h 时用 11.25 s，10 km/h 时就要 22.5 s。时间与速度差成反比。`,
    en: `Imagine sitting in the car with the lorry beside you going almost as fast. From your seat it only creeps slowly backwards. Whether both race over the road at 80 or at 100 km/h makes no difference to that impression. For the motion **against each other** only the change of the gap counts.

This change is the **relative speed**. If two vehicles drive in the same direction, you subtract the [[geschwindigkeit|speeds]]. If they drive towards each other, the gap shrinks faster, so you add them. The condition is always: both drive uniformly, at constant speed, in a straight line.

The 62.5 m is a distance with respect to the lorry. The road sees something different: while the car moves 62.5 m ahead relative to the lorry, the lorry itself keeps moving too. So the overtaking distance on the road is much longer – 156 m with the lorry at 60 km/h. You get it from the time: the car is on its way until it has managed 62.5 m relative to the lorry, and in that time it covers its road distance at 100 km/h.

Why is the view needed twice as long? On the opposite lane a car approaches at 100 km/h. In the overtaking time it travels as far as the overtaking car. To be safe, the free stretch ahead of you must hold both distances: overtaking distance plus the distance of the oncoming car, so about double. This is simplified: the lab ignores reaction time and any reserve; on a real road you need more view.

The relation is non-linear: a smaller difference makes overtaking extremely long. With a 20 km/h difference it is 11.25 s, with 10 km/h it would already be 22.5 s. The time is inversely proportional to the difference.`
  },
  formula: {
    intro: {
      de: 'Zwei Schritte: Erst den Unterschied der Geschwindigkeiten bilden und in m/s umrechnen, dann den Relativweg durch diesen Unterschied teilen.',
      zh: '分两步：先求速度差并换算成 m/s，再用相对路程除以这个速度差。',
      en: 'Two steps: first form the difference of the speeds and convert it to m/s, then divide the relative distance by this difference.'
    },
    eq: 'v_rel = v₁ − v₂   und   t = s_rel / v_rel',
    read: {
      de: 'Relativgeschwindigkeit gleich Geschwindigkeit des Autos minus Geschwindigkeit des Lkw (gleiche Richtung). Zeit gleich Relativweg durch Relativgeschwindigkeit. Umrechnen: km/h geteilt durch 3,6 ergibt m/s.',
      zh: '相对速度等于汽车速度减去卡车速度（同向）。时间等于相对路程除以相对速度。换算：km/h 除以 3.6 得到 m/s。',
      en: 'relative speed equals speed of the car minus speed of the lorry (same direction). Time equals relative distance divided by relative speed. Conversion: km/h divided by 3.6 gives m/s.'
    },
    symbols: [
      ['v₁, v₂', { de: 'Geschwindigkeit von Auto und Lkw in m/s (oder km/h)', zh: '汽车和卡车的速度，单位 m/s（或 km/h）', en: 'speed of car and lorry in m/s (or km/h)' }],
      ['v_rel', { de: 'Relativgeschwindigkeit in m/s', zh: '相对速度，单位 m/s', en: 'relative speed in m/s' }],
      ['s_rel', { de: 'Weg relativ zum Lkw in m (hier 62,5 m)', zh: '相对于卡车的路程，单位 m（这里是 62.5 m）', en: 'distance relative to the lorry in m (here 62.5 m)' }],
      ['t', { de: 'Überholzeit in s', zh: '超车时间，单位 s', en: 'overtaking time in s' }]
    ],
    example: {
      de: `Der Lkw fährt 70 km/h, das Auto 100 km/h.

Unterschied: 100 km/h − 70 km/h = 30 km/h = 30 : 3,6 m/s ≈ 8,33 m/s.

Zeit: t = 62,5 m : 8,33 m/s ≈ **7,5 s** (das Labor zeigt 7,50 s).

Auto auf der Straße: 100 km/h ≈ 27,78 m/s, also s = 27,78 m/s · 7,5 s ≈ **208 m**.

Gegenverkehr mit 100 km/h legt dieselben 208 m zurück. Zusammen sind es etwa 417 m freie Sicht.`,
      zh: `卡车 70 km/h，汽车 100 km/h。

速度差：100 km/h − 70 km/h = 30 km/h = 30 ÷ 3.6 m/s ≈ 8.33 m/s。

时间：t = 62.5 m ÷ 8.33 m/s ≈ **7.5 s**（实验室显示 7.50 s）。

汽车在公路上的路程：100 km/h ≈ 27.78 m/s，所以 s = 27.78 m/s · 7.5 s ≈ **208 m**。

以 100 km/h 驶来的对向车同样走 208 m。合起来约需 417 m 的无遮挡视距。`,
      en: `The lorry drives at 70 km/h, the car at 100 km/h.

Difference: 100 km/h − 70 km/h = 30 km/h = 30 : 3.6 m/s ≈ 8.33 m/s.

Time: t = 62.5 m : 8.33 m/s ≈ **7.5 s** (the lab shows 7.50 s).

Car on the road: 100 km/h ≈ 27.78 m/s, so s = 27.78 m/s · 7.5 s ≈ **208 m**.

Oncoming traffic at 100 km/h covers the same 208 m. Together that is about 417 m of clear view.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Auto fährt beim Überholen 62,5 m weit.“', zh: '“汽车超车时只开了 62.5 m。”', en: '"The car only travels 62.5 m while overtaking."' },
      fix: {
        de: 'Die 62,5 m gelten **relativ zum Lkw**. Die Straße sieht das Auto in der Überholzeit viel weiter fahren: bei 60 km/h für den Lkw 156 m, bei 80 km/h sogar 313 m.',
        zh: '62.5 m 是**相对于卡车**的路程。从公路看，汽车在超车时间里走得远得多：卡车 60 km/h 时是 156 m，80 km/h 时甚至是 313 m。',
        en: 'The 62.5 m are **relative to the lorry**. The road sees the car travel much further in the overtaking time: 156 m with the lorry at 60 km/h, even 313 m at 80 km/h.'
      }
    },
    {
      claim: { de: '„Fährt der Lkw 80 statt 60 km/h, dauert das Überholen nur ein bisschen länger.“', zh: '“卡车从 60 变成 80 km/h，超车只会稍微久一点。”', en: '"If the lorry drives 80 instead of 60 km/h, overtaking takes only a little longer."' },
      fix: {
        de: 'Der Unterschied sinkt von 40 auf 20 km/h, also auf die Hälfte. Die Zeit ist umgekehrt proportional zum Unterschied und verdoppelt sich: von 5,63 s auf 11,25 s.',
        zh: '速度差从 40 降到 20 km/h，只剩一半。时间与速度差成反比，因此加倍：从 5.63 s 变成 11.25 s。',
        en: 'The difference falls from 40 to 20 km/h, to half. The time is inversely proportional to the difference and doubles: from 5.63 s to 11.25 s.'
      }
    },
    {
      claim: { de: '„Bei Gegenverkehr rechnet man auch den Unterschied der Geschwindigkeiten.“', zh: '“对向行驶时也要算速度差。”', en: '"With oncoming traffic you also use the difference of the speeds."' },
      fix: {
        de: 'Nur bei **gleicher** Richtung. Fahren zwei Autos mit je 100 km/h aufeinander zu, nimmt ihr Abstand mit 200 km/h ab: Die Geschwindigkeiten addieren sich.',
        zh: '只有**同向**时才算差。两辆车各以 100 km/h 相向行驶，距离以 200 km/h 缩短：速度相加。',
        en: 'Only for the **same** direction. If two cars drive towards each other at 100 km/h each, their gap shrinks at 200 km/h: the speeds add up.'
      }
    },
    {
      claim: { de: '„Der Lkw fährt langsam, also ist Überholen ungefährlich.“', zh: '“卡车开得慢，所以超车没有危险。”', en: '"The lorry is slow, so overtaking is not dangerous."' },
      fix: {
        de: 'Entscheidend ist nicht, wie langsam der Lkw ist, sondern wie klein der Unterschied zu deinem Tempo ist. Im Modell des Labors ist ein Lkw mit 80 km/h bei 100 km/h gefährlicher zu überholen (625 m Sicht) als einer mit 50 km/h (250 m).',
        zh: '关键不是卡车有多慢，而是它与你的速度差有多小。在实验室的模型里，你 100 km/h 时，超 80 km/h 的卡车（需要 625 m 视距）比超 50 km/h 的（250 m）更危险。',
        en: 'What matters is not how slow the lorry is, but how small the difference to your speed is. In the lab’s model, at 100 km/h, overtaking a lorry at 80 km/h (625 m of view) is more dangerous than one at 50 km/h (250 m).'
      }
    }
  ],
  life: {
    de: `**Überholverbot:** Auf Landstraßen sind Überholverbote oft vor Kuppen und Kurven eingerichtet. Dort ist die freie Sicht kürzer als der Überholweg samt Gegenverkehr – genau die Rechnung aus dem Labor.

**Zug neben Zug:** Fährt dein Zug fast genauso schnell wie der Zug daneben, scheint er fast stillzustehen, solange beide gleichmäßig fahren. Nur der Unterschied ist zu sehen.

**Rollender Verkehr:** Auf einer Autobahn nähert sich ein Auto mit 130 km/h einem Auto mit 100 km/h mit 30 km/h – das heißt, 8,3 m pro Sekunde. Darum hilft früh abbremsen und Abstand halten.

**Weiter:** In der nächsten Lektion, **Der Elfmeter: Flugzeit gegen Reaktionszeit**, geht es um zwei Zeiten, die sich ebenfalls mit Geschwindigkeit und Weg berechnen lassen.`,
    zh: `**禁止超车：** 乡间公路上，坡顶和弯道前常设禁止超车标志。那里的无遮挡视距比超车距离加对向来车路程还短——正是实验室里的那道计算。

**列车并行：** 如果你的火车和旁边的火车几乎一样快，只要两者都匀速行驶，旁边那列看起来几乎不动。能看到的只有速度差。

**高速路上的车流：** 在高速公路上，130 km/h 的车以 30 km/h 的速度接近 100 km/h 的车——也就是每秒 8.3 m。所以要早点减速、保持车距。

**继续学：** 下一课是**点球：飞行时间与反应时间**，同样要用速度和路程来计算两个时间。`,
    en: `**No-overtaking signs:** on country roads, no-overtaking zones are often set before crests and bends. There the clear view is shorter than the overtaking distance plus oncoming traffic – exactly the calculation from the lab.

**Train beside train:** if your train goes almost as fast as the train beside it, that train looks almost still as long as both run uniformly. Only the difference is visible.

**Flowing traffic:** on a motorway a car at 130 km/h approaches a car at 100 km/h at 30 km/h – that is 8.3 m every second. So it helps to brake early and keep your distance.

**Next:** the next lesson, **The penalty kick: flight time against reaction time**, is about two times that can also be calculated from speed and distance.`
  },
  quiz: [
    {
      q: { de: 'Zwei Autos fahren auf derselben Spur hintereinander, gleichmäßig mit 108 km/h und 90 km/h. Mit welcher Geschwindigkeit nähert sich das schnellere dem langsameren?', zh: '两辆车在同一车道上前后匀速行驶，速度分别为 108 km/h 和 90 km/h。快车以多大速度接近慢车？', en: 'Two cars drive one behind the other in the same lane, uniformly at 108 km/h and 90 km/h. At what speed does the faster one approach the slower?' },
      options: [
        { de: '18 km/h, also 5 m/s', zh: '18 km/h，即 5 m/s', en: '18 km/h, that is 5 m/s' },
        { de: '198 km/h', zh: '198 km/h', en: '198 km/h' },
        { de: '99 km/h', zh: '99 km/h', en: '99 km/h' },
        { de: '18 m/s', zh: '18 m/s', en: '18 m/s' }
      ],
      answer: 0,
      explain: { de: 'Gleiche Richtung: 108 − 90 = 18 km/h. Geteilt durch 3,6 sind das 5 m/s.', zh: '同向：108 − 90 = 18 km/h，除以 3.6 得 5 m/s。', en: 'Same direction: 108 − 90 = 18 km/h. Divided by 3.6 that is 5 m/s.' }
    },
    {
      q: { de: 'Ein Auto überholt mit gleichbleibenden 100 km/h einen Lkw, der gleichmäßig 90 km/h fährt. Der Relativweg beträgt 62,5 m. Wie lange dauert das Überholen etwa?', zh: '一辆汽车以不变的 100 km/h 超过一辆匀速 90 km/h 的卡车。相对路程为 62.5 m。超车大约用多长时间？', en: 'A car overtakes a lorry driving uniformly at 90 km/h while keeping a constant 100 km/h. The relative distance is 62.5 m. About how long does overtaking take?' },
      options: [
        { de: '22,5 s', zh: '22.5 s', en: '22.5 s' },
        { de: '2,25 s', zh: '2.25 s', en: '2.25 s' },
        { de: '11,25 s', zh: '11.25 s', en: '11.25 s' },
        { de: '0,63 s', zh: '0.63 s', en: '0.63 s' }
      ],
      answer: 0,
      explain: { de: 'Unterschied 10 km/h ≈ 2,78 m/s; 62,5 m : 2,78 m/s = 22,5 s.', zh: '速度差 10 km/h ≈ 2.78 m/s；62.5 m ÷ 2.78 m/s = 22.5 s。', en: 'Difference 10 km/h ≈ 2.78 m/s; 62.5 m : 2.78 m/s = 22.5 s.' }
    },
    {
      q: { de: 'Zwei Autos fahren auf einer geraden Straße gleichmäßig mit je 90 km/h aufeinander zu. Wie weit sind sie 10 s vor dem Zusammentreffen voneinander entfernt?', zh: '两辆车在笔直的公路上各以 90 km/h 匀速相向行驶。它们在相遇前 10 s 时相距多远？', en: 'Two cars drive uniformly towards each other on a straight road at 90 km/h each. How far apart are they 10 s before they meet?' },
      options: [
        { de: '500 m', zh: '500 m', en: '500 m' },
        { de: '250 m', zh: '250 m', en: '250 m' },
        { de: '0 m', zh: '0 m', en: '0 m' },
        { de: '1800 m', zh: '1800 m', en: '1800 m' }
      ],
      answer: 0,
      explain: { de: 'Gegenverkehr: 90 + 90 = 180 km/h = 50 m/s. In 10 s: 500 m.', zh: '相向行驶：90 + 90 = 180 km/h = 50 m/s。10 s 内：500 m。', en: 'Opposite directions: 90 + 90 = 180 km/h = 50 m/s. In 10 s: 500 m.' }
    }
  ],
  ledger: [
    { v: 62.5, calc: () => 20 + 18 + 4.5 + 20, note: 'relative distance in m (gaps 20 + lorry 18 + car 4.5 + 20)' },
    { v: 4.5, calc: () => 62.5 / (50 / 3.6), note: 'time at lorry 50 km/h in s' },
    { v: 125, calc: () => 100 / 3.6 * 4.5, note: 'distance at lorry 50 km/h in m' },
    { v: 250, calc: () => 2 * 100 / 3.6 * 4.5, note: 'view at lorry 50 km/h in m' },
    { v: 5.6, calc: () => 62.5 / (40 / 3.6), approx: true, note: 'time at lorry 60 km/h in s (5.625)' },
    { v: 156, calc: () => 100 / 3.6 * 62.5 / (40 / 3.6), approx: true, note: 'distance at lorry 60 km/h' },
    { v: 313, calc: () => 2 * 100 / 3.6 * 62.5 / (40 / 3.6), approx: true, note: 'view at lorry 60 km/h (312.5)' },
    { v: 7.5, calc: () => 62.5 / (30 / 3.6), note: 'time at lorry 70 km/h' },
    { v: 208, calc: () => 100 / 3.6 * 7.5, approx: true, note: 'distance at lorry 70 km/h' },
    { v: 417, calc: () => 2 * 100 / 3.6 * 7.5, approx: true, note: 'view at lorry 70 km/h' },
    { v: 11.25, calc: () => 62.5 / (20 / 3.6), note: 'time at lorry 80 km/h' },
    { v: 313, calc: () => 100 / 3.6 * 11.25, approx: true, note: 'distance at lorry 80 km/h (312.5)' },
    { v: 625, calc: () => 2 * 100 / 3.6 * 11.25, note: 'view at lorry 80 km/h' },
    { v: 22.5, calc: () => 62.5 / (10 / 3.6), note: 'time at 10 km/h difference' },
    { v: 8.33, calc: () => 30 / 3.6, approx: true, note: '30 km/h in m/s' },
    { v: 27.78, calc: () => 100 / 3.6, approx: true, note: '100 km/h in m/s' },
    { v: 5.63, calc: () => 62.5 / (40 / 3.6), approx: true, note: 'time at lorry 60 km/h as the lab displays it (5.625 -> 5.63)' },
    { v: 5.625, calc: () => 62.5 / (40 / 3.6), note: 'exact time at lorry 60 km/h' },
    { v: 8.3, calc: () => 30 / 3.6, approx: true, note: '30 km/h in m/s (motorway)' },
    { v: 5, calc: () => 18 / 3.6, note: 'quiz 1: 18 km/h in m/s' },
    { v: 2.78, calc: () => 10 / 3.6, approx: true, note: 'quiz 2: 10 km/h in m/s' },
    { v: 50, calc: () => 180 / 3.6, note: 'quiz 3: 180 km/h in m/s' },
    { v: 500, calc: () => 180 / 3.6 * 10, note: 'quiz 3: distance in m' }
  ]
});
