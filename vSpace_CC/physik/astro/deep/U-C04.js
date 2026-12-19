/* U-C04 · Wissen: Funkkontakt zum Mars – Auch Licht braucht Zeit / 与火星通信 / Radio contact with Mars */
Lab.deep({
  id: 'U-C04',
  lead: {
    de: 'Funksignale sind elektromagnetische Wellen und laufen im Vakuum genau wie Licht mit etwa **300 000 km pro Sekunde**. Das ist schnell, aber nicht unendlich schnell: Über die riesigen Entfernungen im Weltraum vergehen Minuten. Die Laufzeit berechnest du mit **t = s : c**.',
    zh: '无线电信号是电磁波，和光一样在真空中以约**每秒 300 000 km** 的速度传播。这很快，但并不是无限快：在宇宙中的巨大距离上，信号要走好几分钟。传播时间用 **t = s ÷ c** 计算。',
    en: 'Radio signals are electromagnetic waves and, just like light, travel in a vacuum at about **300,000 km per second**. That is fast, but not infinitely fast: over the huge distances in space, minutes go by. You calculate the travel time with **t = s ÷ c**.'
  },
  seen: {
    de: `In der Simulation siehst du Erde und Mars mit einem Funksignal dazwischen. Mit dem Regler **Entfernung Erde–Mars** stellst du den Abstand in Schritten von 25 Millionen km ein (75 Millionen bis 400 Millionen km; am Regler steht „Mio. km“). Die Anzeige nennt die Laufzeit zum Mars (einfacher Weg) und die Zeit „hin und zurück“; im 3D-Bild steht die einfache Laufzeit zwischen den Planeten (eine Nachkommastelle).

Zuerst solltest du vorhersagen: Ein Rover sieht bei 100 Millionen km ein Hindernis – kann man ihn live steuern? Die Simulation zeigt: Das Signal braucht 5,56 min (einfach), Bild hin und Befehl zurück zusammen 11,11 min. Der Rover wäre längst in das Hindernis gefahren.

Dann hast du den Regler durchgeschaltet. So sehen die Werte aus:

<table><tr><th>Entfernung</th><th>einfach</th><th>hin und zurück</th></tr><tr><td>100 Mio. km</td><td>5,56 min</td><td>11,11 min</td></tr><tr><td>175 Mio. km</td><td>9,72 min</td><td>19,44 min</td></tr><tr><td>200 Mio. km</td><td>11,11 min</td><td>22,22 min</td></tr><tr><td>250 Mio. km</td><td>13,89 min</td><td>27,78 min</td></tr><tr><td>275 Mio. km</td><td>15,28 min</td><td>30,56 min</td></tr><tr><td>400 Mio. km</td><td>22,22 min</td><td>44,44 min</td></tr></table>

Aufgabe 1: Mehr als 10 Minuten (einfach) braucht das Signal ab 200 Millionen km; bei 175 Millionen km sind es noch 9,72 min. Die Grenze liegt dazwischen, bei 600 s · 300 000 km/s = 180 Millionen km. Aufgabe 2: Mehr als 30 Minuten hin und zurück ab 275 Millionen km (30,56 min); bei 250 Millionen km sind es 27,78 min.

Zum Vergleich steht in der Anzeige: Mond 1,3 s, Sonne 8,3 min. Und die blaue Kurve in der Simulation ist eine **gerade Linie**: doppelte Entfernung, doppelte Laufzeit.`,
    zh: `在模拟中你能看到地球、火星，以及它们之间的一个无线电信号。用**地球到火星的距离**滑块可以每档 2500 万千米地调节距离（7500 万千米到 4 亿千米；滑块上写的是“Mio. km”，即百万千米）。显示栏给出到火星的单程传播时间和“往返”时间；3D 图里两颗行星之间标的是单程传播时间，保留一位小数。

一开始你要先预测：火星车在 1 亿千米外看到一个障碍物——能实时遥控吗？模拟显示：信号单程要 5.56 min，图像传回来再把指令发过去共 11.11 min。火星车早就撞上障碍物了。

然后你把滑块逐档调过去。数值如下：

<table><tr><th>距离</th><th>单程</th><th>往返</th></tr><tr><td>1 亿千米</td><td>5.56 min</td><td>11.11 min</td></tr><tr><td>1.75 亿千米</td><td>9.72 min</td><td>19.44 min</td></tr><tr><td>2 亿千米</td><td>11.11 min</td><td>22.22 min</td></tr><tr><td>2.5 亿千米</td><td>13.89 min</td><td>27.78 min</td></tr><tr><td>2.75 亿千米</td><td>15.28 min</td><td>30.56 min</td></tr><tr><td>4 亿千米</td><td>22.22 min</td><td>44.44 min</td></tr></table>

任务 1：单程超过 10 分钟，要从 2 亿千米起；1.75 亿千米时还是 9.72 min。界限在两者之间，是 600 s · 300 000 km/s = 1.8 亿千米。任务 2：往返超过 30 分钟，要从 2.75 亿千米起（30.56 min）；2.5 亿千米时是 27.78 min。

显示栏里还有对比：月球 1.3 s，太阳 8.3 min。模拟里的蓝色曲线是一条**直线**：距离加倍，传播时间也加倍。`,
    en: `In the simulation you see Earth and Mars with a radio signal between them. With the **Earth–Mars distance** control you set the distance in steps of 25 million km (75 million to 400 million km; the control is labelled "Mio. km"). The display gives the travel time to Mars (one way) and the time "there and back"; the 3D picture shows the one-way time between the planets, rounded to one decimal.

First you had to predict: a rover sees an obstacle 100 million km away – can it be steered live? The simulation shows: the signal takes 5.56 min one way, picture there and command back together 11.11 min. The rover would long since have driven into the obstacle.

Then you stepped through the control. The values look like this:

<table><tr><th>Distance</th><th>one way</th><th>there and back</th></tr><tr><td>100 million km</td><td>5.56 min</td><td>11.11 min</td></tr><tr><td>175 million km</td><td>9.72 min</td><td>19.44 min</td></tr><tr><td>200 million km</td><td>11.11 min</td><td>22.22 min</td></tr><tr><td>250 million km</td><td>13.89 min</td><td>27.78 min</td></tr><tr><td>275 million km</td><td>15.28 min</td><td>30.56 min</td></tr><tr><td>400 million km</td><td>22.22 min</td><td>44.44 min</td></tr></table>

Task 1: more than 10 minutes one way from 200 million km on; at 175 million km it is still 9.72 min. The limit lies in between, at 600 s · 300,000 km/s = 180 million km. Task 2: more than 30 minutes there and back from 275 million km on (30.56 min); at 250 million km it is 27.78 min.

For comparison the display says: Moon 1.3 s, Sun 8.3 min. And the blue curve in the simulation is a **straight line**: double the distance, double the travel time.`
  },
  why: {
    de: `Funkwellen und sichtbares Licht sind beide elektromagnetische Wellen, nur mit verschiedener Wellenlänge. Im leeren Weltraum (Vakuum) laufen sie alle mit derselben Geschwindigkeit, der Lichtgeschwindigkeit c ≈ 300 000 km/s (gerundet). Kein Signal ist schneller; kräftigeres Senden macht es nicht schneller, ein ferner Empfänger nicht langsamer.

Weil die Geschwindigkeit immer gleich ist, hängt die Laufzeit nur vom Weg ab: Doppelt so weit heißt doppelt so lange. Auf der Erde merkst du davon nichts: Ein Signal um die halbe Erde braucht nur Bruchteile einer Sekunde. Beim Mond sind es 384 400 km : 300 000 km/s ≈ 1,3 s – im Funkverkehr mit den Astronauten gab es deshalb eine kleine Pause vor jeder Antwort. Bis zur Sonne sind es 150 Millionen km, also 500 s ≈ 8,3 min.

Das hat eine verblüffende Folge: Du siehst die Sonne immer so, wie sie vor 8,3 Minuten war, denn so lange war ihr Licht unterwegs. Jeder Blick ins All ist ein Blick in die Vergangenheit. Es ist ähnlich wie beim Gewitter: Du siehst den Blitz sofort und hörst den Donner erst später – nur dass beim Licht der Weg so lang sein muss, damit die Verspätung auffällt.

Warum schwankt die Entfernung zum Mars so stark? Erde und Mars umkreisen die Sonne mit verschiedener Geschwindigkeit. Mal stehen sie auf derselben Seite der Sonne und sind nur etwa 55 Millionen km auseinander (3,06 min einfach), mal auf entgegengesetzten Seiten, dann sind es etwa 400 Millionen km (22,22 min einfach). Die Simulation lässt dich den Abstand nur von 75 Millionen bis 400 Millionen km wählen; die 3,06 min stellst du dort nicht ein. Die Lichtgeschwindigkeit bleibt dabei gleich – nur der Weg ändert sich.

Und weil man nach einer Frage erst die Antwort abwarten muss, zählt bei einem Gespräch der **Hin-und-zurück-Weg**: Das Signal läuft hin und die Antwort läuft zurück, also zweimal die einfache Zeit.`,
    zh: `无线电波和可见光都是电磁波，只是波长不同。在空旷的太空（真空）里，它们全都以同一个速度传播，即光速 c ≈ 300 000 km/s（取整）。没有信号能比它更快；发射得更用力，它不会变快；接收器离得远，它也不会变慢。

速度始终相同，所以传播时间只取决于路程：路程加倍，时间加倍。在地球上你几乎感觉不到：信号绕半个地球只要不到一秒的一小部分。到月球是 384 400 km ÷ 300 000 km/s ≈ 1.3 s——所以和宇航员通话时，每次回答前都有一小段停顿。到太阳是 1.5 亿千米，即 500 s ≈ 8.3 min。

这带来一个惊人的结果：你看到的太阳永远是它 8.3 分钟前的样子，因为光在路上走了这么久。每次看向太空，都是在看过去。这有点像雷雨：你立刻看到闪电，过一会儿才听到雷声——只不过光要走很长的路，延迟才会被注意到。

为什么到火星的距离变化这么大？地球和火星绕太阳的快慢不同。有时它们在太阳的同一侧，只相距约 5500 万千米（单程 3.06 min）；有时在太阳的两侧，相距约 4 亿千米（单程 22.22 min）。这是真实的变化范围。而模拟里只能在 7500 万千米到 4 亿千米之间选择距离，3.06 min 在那里调不出来。光速始终不变——变的只是路程。

另外，提问之后要等到回答，所以对话时要看**往返的路程**：信号去，回答回来，一共是单程时间的两倍。`,
    en: `Radio waves and visible light are both electromagnetic waves, just with different wavelengths. In empty space (a vacuum) they all travel at the same speed, the speed of light c ≈ 300,000 km/s (rounded). No signal is faster, and it does not get faster when you transmit harder or slower when the receiver is far away.

Because the speed is always the same, the travel time depends only on the path: twice as far means twice as long. On Earth you notice nothing of this: a signal halfway around the world takes only a fraction of a second. To the Moon it is 384,400 km ÷ 300,000 km/s ≈ 1.3 s – which is why radio talks with the astronauts had a small pause before every answer. To the Sun it is 150 million km, so 500 s ≈ 8.3 min.

That has a surprising consequence: you always see the Sun as it was 8.3 minutes ago, because that is how long its light was on the way. Every look into space is a look into the past. It is like a thunderstorm: you see the flash at once and hear the thunder later – only the light's path has to be this long for the delay to show.

Why does the distance to Mars vary so much? Earth and Mars orbit the Sun at different speeds. Sometimes they are on the same side of the Sun and only about 55 million km apart (3.06 min one way), sometimes on opposite sides, and then it is about 400 million km (22.22 min one way). That is the real range. The simulation, however, lets you choose the distance only from 75 million to 400 million km; you cannot set the 3.06 min there. The speed of light stays the same – only the path changes.

And because after a question you have to wait for the answer, in a conversation the **there-and-back path** counts: the signal goes out and the answer comes back, so twice the one-way time.`
  },
  formula: {
    intro: {
      de: 'Bei gleichbleibender Geschwindigkeit gilt: Zeit gleich Weg durch Geschwindigkeit. Für Funk und Licht ist die Geschwindigkeit die Lichtgeschwindigkeit c.',
      zh: '速度不变时：时间等于路程除以速度。对无线电和光来说，这个速度就是光速 c。',
      en: 'At constant speed: time equals path divided by speed. For radio and light that speed is the speed of light c.'
    },
    eq: 't = s / c',
    read: {
      de: 'Laufzeit gleich Strecke durch Lichtgeschwindigkeit. Umgekehrt: s = c · t.',
      zh: '传播时间等于距离除以光速。反过来：s = c · t。',
      en: 'travel time equals distance divided by the speed of light. The other way round: s = c · t.'
    },
    symbols: [
      ['t', { de: 'Laufzeit in Sekunden (s)', zh: '传播时间，单位秒（s）', en: 'travel time in seconds (s)' }],
      ['s', { de: 'Strecke in Kilometern (km)', zh: '距离，单位千米（km）', en: 'distance in kilometres (km)' }],
      ['c', { de: 'Lichtgeschwindigkeit, gerundet 300 000 km/s', zh: '光速，取整为 300 000 km/s', en: 'speed of light, rounded 300,000 km/s' }]
    ],
    example: {
      de: `Mars bei 100 Millionen km: t = 100 000 000 km : 300 000 km/s = 333,3 s. Durch 60 geteilt sind das **5,56 min** – wie in der Simulation. Hin und zurück: 2 · 5,56 min = **11,11 min**.

Umgekehrt: Wie weit kommt das Signal in 10 Minuten? 10 min = 600 s, also s = 300 000 km/s · 600 s = **180 Millionen km**. Genau deshalb kippt die Anzeige zwischen 175 Millionen und 200 Millionen km über die 10-Minuten-Marke (einfacher Weg).

Wichtig: Rechne in einer Einheit. Wenn c in km/s steht, muss s in km und t in s herauskommen; erst danach in Minuten umrechnen.`,
      zh: `火星在 1 亿千米时：t = 100 000 000 km ÷ 300 000 km/s = 333.3 s。除以 60 就是 **5.56 min**——和模拟一致。往返：2 · 5.56 min = **11.11 min**。

反过来：信号 10 分钟能走多远？10 min = 600 s，所以 s = 300 000 km/s · 600 s = **1.8 亿千米**。正因如此，显示的单程时间在 1.75 亿千米到 2 亿千米之间越过 10 分钟这条线。

注意：要统一单位。c 用 km/s，那么 s 要用 km，得到的 t 是秒；最后再换算成分钟。`,
      en: `Mars at 100 million km: t = 100,000,000 km ÷ 300,000 km/s = 333.3 s. Divided by 60 that is **5.56 min** – as in the simulation. There and back: 2 · 5.56 min = **11.11 min**.

The other way round: how far does the signal get in 10 minutes? 10 min = 600 s, so s = 300,000 km/s · 600 s = **180 million km**. That is exactly why the display crosses the 10-minute mark (one way) between 175 million and 200 million km.

Important: calculate in one set of units. If c is in km/s, s must be in km and t comes out in s; only then convert to minutes.`
    },
    deeper: {
      de: 'Astronomen messen Entfernungen auch in Lichtminuten und [[lichtjahr|Lichtjahren]]. Eine Lichtminute ist die Strecke, die das Licht in 60 s zurücklegt: 300 000 km/s · 60 s = 18 Millionen km. Darum kannst du die einfache Laufzeit in Minuten schnell so schätzen: Entfernung in Millionen km geteilt durch 18. Bei 250 Millionen km: 250 : 18 ≈ 13,9 min.',
      zh: '天文学家也用光分和[[lichtjahr|光年]]来量距离。一光分是光在 60 s 里走的路程：300 000 km/s · 60 s = 1800 万千米。所以估算以分钟计的单程传播时间很简单：用“百万千米”的数值除以 18。2.5 亿千米（250 百万千米）时：250 ÷ 18 ≈ 13.9 min。',
      en: 'Astronomers also measure distances in light minutes and [[lichtjahr|light years]]. One light minute is the distance light covers in 60 s: 300,000 km/s · 60 s = 18 million km. So you can estimate the one-way travel time in minutes quickly: distance in million km divided by 18. At 250 million km: 250 ÷ 18 ≈ 13.9 min.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Funk ist sofort da – er ist ja unsichtbar.“', zh: '“无线电是瞬间到达的——它又看不见。”', en: '"Radio arrives instantly – it is invisible after all."' },
      fix: {
        de: 'Auch Funkwellen brauchen Zeit. Sie sind dasselbe wie Licht, nur nicht sichtbar, und laufen mit 300 000 km/s. Auf der Erde ist das so schnell, dass wir es nicht merken; zum Mars dauert es 3 bis 22 Minuten.',
        zh: '无线电波同样需要时间。它和光是同一类东西，只是看不见，速度也是 300 000 km/s。在地球上它快到我们感觉不到；到火星则要 3 到 22 分钟。',
        en: 'Radio waves take time too. They are the same kind of thing as light, just not visible, and travel at 300,000 km/s. On Earth that is so fast we do not notice it; to Mars it takes 3 to 22 minutes.'
      }
    },
    {
      claim: { de: '„Je weiter der Mars weg ist, desto langsamer ist das Signal.“', zh: '“火星越远，信号就越慢。”', en: '"The farther Mars is, the slower the signal."' },
      fix: {
        de: 'Die Geschwindigkeit bleibt immer c. Nur der Weg wird länger, deshalb dauert es länger. Weil t proportional zu s ist, ist die Kurve in der Simulation eine gerade Linie.',
        zh: '速度始终是 c。只是路程变长了，所以用的时间变长。因为 t 与 s 成正比，模拟里的曲线是一条直线。',
        en: 'The speed is always c. Only the path gets longer, so it takes longer. Because t is proportional to s, the curve in the simulation is a straight line.'
      }
    },
    {
      claim: { de: '„Die Anzeige sagt 15,28 min, also dauert ein Gespräch mit Frage und Antwort auch 15,28 min.“', zh: '“显示 15.28 min，所以一问一答也只要 15.28 min。”', en: '"The display says 15.28 min, so a conversation with question and answer also takes 15.28 min."' },
      fix: {
        de: 'Die 15,28 min gelten für **einen** Weg. Die Frage läuft zum Mars, die Antwort zurück – das sind 2 · 15,28 min = 30,56 min, wenn die Antwort sofort abgeschickt wird.',
        zh: '15.28 min 只是**一个**方向的时间。问题发往火星，回答再传回来——如果回答立刻发出，就是 2 · 15.28 min = 30.56 min。',
        en: 'The 15.28 min are for **one** way. The question goes to Mars, the answer comes back – that is 2 · 15.28 min = 30.56 min if the answer is sent at once.'
      }
    },
    {
      claim: { de: '„Ein Lichtjahr ist eine Zeitspanne.“', zh: '“光年是一段时间。”', en: '"A light year is a span of time."' },
      fix: {
        de: 'Ein Lichtjahr ist eine **Strecke**: der Weg, den Licht in einem Jahr zurücklegt. Das Jahr steckt nur im Namen, so wie die Lichtminute eine Strecke von 18 Millionen km ist.',
        zh: '光年是一段**距离**：光在一年里走过的路程。“年”只是在名字里，就像光分是 1800 万千米的距离一样。',
        en: 'A light year is a **distance**: the path light covers in one year. The year is only in the name, just as the light minute is a distance of 18 million km.'
      }
    }
  ],
  life: {
    de: `**Raumfahrt:** Bei 275 Millionen km braucht ein Funkspruch hin und zurück mehr als 30 Minuten. Darum fahren Mars-Rover weitgehend selbstständig: Die Bodenstation schickt ein Ziel, das Fahrzeug sucht sich den Weg selbst.

**Mondflüge:** Mit 1,3 s einfach, also etwa 2,6 s hin und zurück, hatten Gespräche zwischen Erde und Mond eine kleine, aber hörbare Pause vor jeder Antwort.

**Der Himmel über dir:** Das Sonnenlicht ist 8,3 min alt, das Licht ferner Sterne oft Jahre bis Jahrtausende. Astronomen nutzen das: Je weiter weg ein Objekt ist, desto weiter in die Vergangenheit blicken sie.

Im nächsten Thema, „Die Schleifenbewegung der Planeten“, geht es darum, wie sich Planeten am Himmel bewegen – und warum der Abstand zwischen Erde und Mars sich überhaupt ändert.`,
    zh: `**航天：** 在 2.75 亿千米时，一条无线电指令往返要 30 多分钟。所以火星车大多是自主行驶的：地面站发去一个目标，车辆自己找路。

**登月飞行：** 单程 1.3 s，往返约 2.6 s，所以地球和月球之间的通话里，每次回答前都有一小段能听出来的停顿。

**你头顶的天空：** 阳光是 8.3 min 前的，远处恒星的光往往是几年到几千年前的。天文学家利用这一点：天体越远，他们看到的过去就越久远。

下一课《行星的逆行》会讲行星在天空中怎样运动——以及地球与火星之间的距离为什么会变化。`,
    en: `**Spaceflight:** at 275 million km a radio message there and back takes more than 30 minutes. That is why Mars rovers drive largely on their own: the ground station sends a goal and the vehicle finds its own way.

**Moon flights:** with 1.3 s one way, so about 2.6 s there and back, conversations between Earth and Moon had a small but audible pause before every answer.

**The sky above you:** sunlight is 8.3 min old, the light of distant stars often years to millennia. Astronomers use that: the farther away an object is, the farther into the past they look.

The next topic, “The retrograde motion of the planets”, is about how planets move across the sky – and why the distance between Earth and Mars changes at all.`
  },
  quiz: [
    {
      q: { de: 'Der Mars ist 150 Millionen km entfernt. Wie lange braucht ein Funksignal (einfacher Weg, Vakuum, 300 000 km/s)?', zh: '火星距离 1.5 亿千米。无线电信号（单程，真空中 300 000 km/s）要多长时间？', en: 'Mars is 150 million km away. How long does a radio signal take (one way, vacuum, 300,000 km/s)?' },
      options: [
        { de: 'etwa 8,3 min', zh: '约 8.3 min', en: 'about 8.3 min' },
        { de: 'etwa 16,7 min', zh: '约 16.7 min', en: 'about 16.7 min' },
        { de: 'etwa 0,5 min', zh: '约 0.5 min', en: 'about 0.5 min' },
        { de: 'etwa 83 min', zh: '约 83 min', en: 'about 83 min' }
      ],
      answer: 0,
      explain: { de: '150 000 000 km : 300 000 km/s = 500 s ≈ 8,3 min. 16,7 min wäre der Weg hin und zurück.', zh: '150 000 000 km ÷ 300 000 km/s = 500 s ≈ 8.3 min。16.7 min 是往返的时间。', en: '150,000,000 km ÷ 300,000 km/s = 500 s ≈ 8.3 min. 16.7 min would be there and back.' }
    },
    {
      q: { de: 'Der Mars ist 225 Millionen km entfernt, Funk läuft mit 300 000 km/s. Du schickst eine Frage; die Antwort wird sofort abgeschickt. Nach welcher Zeit hast du sie frühestens?', zh: '火星距离 2.25 亿千米。无线电信号速度 300 000 km/s。你发出一个问题，回答立刻发回。你最早多久能收到回答？', en: 'Mars is 225 million km away, radio travels at 300,000 km/s. You send a question; the answer is sent back at once. After what time do you have it at the earliest?' },
      options: [
        { de: '25 min', zh: '25 min', en: '25 min' },
        { de: '12,5 min', zh: '12.5 min', en: '12.5 min' },
        { de: '50 min', zh: '50 min', en: '50 min' },
        { de: '6,25 min', zh: '6.25 min', en: '6.25 min' }
      ],
      answer: 0,
      explain: { de: 'Einfach: 225 : 18 = 12,5 min. Hin und zurück: 2 · 12,5 min = 25 min. Die 12,5 min wären nur ein Weg.', zh: '单程：225 ÷ 18 = 12.5 min。往返：2 · 12.5 min = 25 min。12.5 min 只是一个方向。', en: 'One way: 225 ÷ 18 = 12.5 min. There and back: 2 · 12.5 min = 25 min. The 12.5 min would be only one way.' }
    },
    {
      q: { de: 'Der Abstand Erde–Mars wächst von 100 Millionen auf 200 Millionen km. Was passiert mit der Laufzeit des Funksignals?', zh: '地球到火星的距离从 1 亿千米增加到 2 亿千米。无线电信号的传播时间怎样变化？', en: 'The Earth–Mars distance grows from 100 million to 200 million km. What happens to the travel time of the radio signal?' },
      options: [
        { de: 'Sie verdoppelt sich, von 5,56 min auf 11,11 min.', zh: '加倍，从 5.56 min 变成 11.11 min。', en: 'It doubles, from 5.56 min to 11.11 min.' },
        { de: 'Sie bleibt gleich, weil die Lichtgeschwindigkeit konstant ist.', zh: '不变，因为光速恒定。', en: 'It stays the same, because the speed of light is constant.' },
        { de: 'Sie halbiert sich, weil das Signal Schwung holt.', zh: '减半，因为信号越走越快。', en: 'It halves, because the signal picks up speed.' }
      ],
      answer: 0,
      explain: { de: 'Die Geschwindigkeit bleibt c, die Strecke verdoppelt sich, also auch t = s : c. Die Simulation zeigt 5,56 min und 11,11 min.', zh: '速度仍是 c，路程加倍，所以 t = s ÷ c 也加倍。模拟显示 5.56 min 和 11.11 min。', en: 'The speed stays c, the distance doubles, so t = s ÷ c does too. The simulation shows 5.56 min and 11.11 min.' }
    }
  ],
  ledger: [
    { v: 5.56, calc: () => 100 / 18, note: 'one-way time at 100 Mio km in min' },
    { v: 11.11, calc: () => 2 * 100 / 18, note: 'round trip at 100 Mio km' },
    { v: 9.72, calc: () => 175 / 18, note: 'one way at 175' },
    { v: 19.44, calc: () => 2 * 175 / 18, note: 'round trip at 175' },
    { v: 11.11, calc: () => 200 / 18, note: 'one way at 200' },
    { v: 22.22, calc: () => 2 * 200 / 18, note: 'round trip at 200' },
    { v: 13.89, calc: () => 250 / 18, note: 'one way at 250' },
    { v: 27.78, calc: () => 2 * 250 / 18, note: 'round trip at 250' },
    { v: 15.28, calc: () => 275 / 18, note: 'one way at 275' },
    { v: 30.56, calc: () => 2 * 275 / 18, note: 'round trip at 275' },
    { v: 22.22, calc: () => 400 / 18, note: 'one way at 400' },
    { v: 44.44, calc: () => 2 * 400 / 18, note: 'round trip at 400' },
    { v: 180, calc: () => 600 * 300000 / 1e6, note: 'Mio km in 10 min' },
    { v: 1.3, calc: () => 384400 / 300000, approx: true, note: 'Moon, s' },
    { v: 2.6, calc: () => 2 * 384400 / 300000, approx: true, note: 'Moon round trip, s' },
    { v: 500, calc: () => 150e6 / 3e5, note: 'Sun, s' },
    { v: 8.3, calc: () => 500 / 60, approx: true, note: 'Sun, min' },
    { v: 3.06, calc: () => 55 / 18, note: 'Mars at 55 Mio km, min' },
    { v: 333.3, calc: () => 100e6 / 3e5, approx: true, note: 'Mars at 100 Mio km in s' },
    { v: 600, calc: () => 10 * 60, note: '10 min in s' },
    { v: 18, calc: () => 3e5 * 60 / 1e6, note: 'light minute in Mio km' },
    { v: 13.9, calc: () => 250 / 18, approx: true, note: '250 Mio km in min' },
    { v: 16.7, calc: () => 2 * 150 / 18, approx: true, note: 'quiz 1 round trip' },
    { v: 12.5, calc: () => 225 / 18, note: 'quiz 2 one way' },
    { v: 25, calc: () => 2 * 225 / 18, note: 'quiz 2 round trip' },
    { v: 50, calc: () => 4 * 225 / 18, note: 'quiz 2 wrong (double doubling)' },
    { v: 6.25, calc: () => 225 / 18 / 2, note: 'quiz 2 wrong (half)' },
    { v: 0.5, calc: () => 500 / 1000, note: 'quiz 1 wrong' },
    { v: 83, calc: () => 5000 / 60, approx: true, note: 'quiz 1 wrong' }
  ]
});
