/* O-D17 · Wissen: Blende und Schärfentiefe / 光圈与景深 / Aperture and depth of field */
Lab.deep({
  id: 'O-D17',
  lead: {
    de: 'Eine Kamera kann streng genommen nur **eine** Entfernung scharf abbilden. Alles davor und dahinter erzeugt auf dem Sensor kleine Scheibchen statt Punkte. Mit der Blende bestimmst du, wie groß diese Scheibchen sind: Kleine Öffnung heißt große [[schaerfentiefe|Schärfentiefe]], aber wenig Licht.',
    zh: '严格地说，相机只能把**一个**距离上的物体清晰成像。比它近或远的物体，在传感器上形成的是小圆斑而不是点。这些圆斑有多大，由光圈决定：开口小，[[schaerfentiefe]]就大，但进光少。',
    en: 'Strictly speaking, a camera can image only **one** distance sharply. Everything nearer or farther produces small discs on the sensor instead of points. The aperture determines how large these discs are: a small opening means a large [[schaerfentiefe|depth of field]], but little light.'
  },
  seen: {
    de: `Dein Objektiv hatte die [[brennweite|Brennweite]] f = 50 mm und war auf die grüne Figur in 2 m Entfernung scharf gestellt. Die rote Figur stand in 1,5 m, die blaue in 3 m. In der 3D-Ansicht laufen die Lichtkegel durch die Öffnung: Nur der grüne endet genau als Punkt auf dem Sensor. (Die Bildseite ist dort stark gedehnt gezeichnet.)

Zuerst hast du die Blende ganz geöffnet, auf f/1,4. Die roten und blauen Unschärfekreise waren dann je 305 µm groß, rund zehnmal so groß wie die erlaubten 30 µm. Nur 1 von 3 Figuren war scharf.

Dann hast du Stufe für Stufe geschlossen. Die Anzeige unter den Reglern zeigte:

<table><tr><th>Blendenzahl</th><th>Kreis bei 1,5 m und 3 m</th><th>Licht (von f/1,4)</th></tr><tr><td>f/1,4</td><td>305 µm</td><td>100 %</td></tr><tr><td>f/4</td><td>107 µm</td><td>12 %</td></tr><tr><td>f/8</td><td>53 µm</td><td>3 %</td></tr><tr><td>f/11</td><td>39 µm</td><td>1,6 %</td></tr><tr><td>f/16</td><td>27 µm</td><td>0,8 %</td></tr></table>

Die grüne Figur, auf die scharf gestellt ist, hatte bei jeder Blendenzahl 0 µm: Ihr Kegel läuft genau auf dem Sensor zusammen, egal wie breit er ist. Erst bei f/16 erschienen alle drei Figuren scharf.`,
    zh: `镜头的[[brennweite]] f = 50 mm，对焦在 2 m 远的绿色人偶上。红色人偶在 1.5 m 处，蓝色人偶在 3 m 处。3D 视图中光锥穿过开口：只有绿色光锥恰好在传感器上汇成一点。（图中像方被大幅拉伸。）

你先把光圈开到最大，即 f/1.4。这时红、蓝两个弥散圆各为 305 µm，约为允许值 30 µm 的十倍。3 个人偶中只有 1 个清晰。

接着你一级一级收小光圈。调节器下方的读数是：

<table><tr><th>光圈数</th><th>1.5 m 和 3 m 的弥散圆</th><th>进光量（相对 f/1.4）</th></tr><tr><td>f/1.4</td><td>305 µm</td><td>100 %</td></tr><tr><td>f/4</td><td>107 µm</td><td>12 %</td></tr><tr><td>f/8</td><td>53 µm</td><td>3 %</td></tr><tr><td>f/11</td><td>39 µm</td><td>1.6 %</td></tr><tr><td>f/16</td><td>27 µm</td><td>0.8 %</td></tr></table>

绿色人偶是对焦的那一个，在任何光圈数下都是 0 µm：它的光锥无论多宽，都恰好在传感器上汇聚。直到 f/16，三个人偶才都显得清晰。`,
    en: `Your lens had the [[brennweite|focal length]] f = 50 mm and was focused on the green figure 2 m away. The red figure stood at 1.5 m, the blue one at 3 m. In the 3D view the cones of light pass through the opening: only the green one ends exactly as a point on the sensor. (The image side is drawn strongly stretched there.)

First you opened the aperture fully, to f/1.4. The red and blue blur circles were then 305 µm each, about ten times the permitted 30 µm. Only 1 of 3 figures was sharp.

Then you closed it step by step. The readout below the controls showed:

<table><tr><th>f-number</th><th>circle at 1.5 m and 3 m</th><th>light (of f/1.4)</th></tr><tr><td>f/1.4</td><td>305 µm</td><td>100 %</td></tr><tr><td>f/4</td><td>107 µm</td><td>12 %</td></tr><tr><td>f/8</td><td>53 µm</td><td>3 %</td></tr><tr><td>f/11</td><td>39 µm</td><td>1.6 %</td></tr><tr><td>f/16</td><td>27 µm</td><td>0.8 %</td></tr></table>

The green figure, the one in focus, had 0 µm at every f-number: its cone meets exactly on the sensor, however wide it is. Only at f/16 did all three figures appear sharp.`
  },
  why: {
    de: `Die [[linsengleichung|Linsengleichung]] 1/f = 1/g + 1/v sagt: Zu jeder [[gegenstandsweite|Gegenstandsweite]] g gehört eine eigene [[bildweite|Bildweite]] v. Der Sensor kann aber nur an einer Stelle stehen. Er steht bei v₀ ≈ 51,28 mm, passend zu 2 m. Die nahe Figur hätte ihren Bildpunkt erst bei 51,72 mm, also **hinter** dem Sensor. Die ferne Figur hat ihn schon bei 50,85 mm, also **davor**.

Von einem Figurenpunkt geht ein Lichtkegel aus, der die ganze Öffnung füllt und hinter der Linse zum Bildpunkt zusammenläuft. Schneidet der Sensor diesen Kegel vor oder nach der Spitze, siehst du ein Scheibchen. Machst du die Öffnung enger, wird der Kegel schlanker und das Scheibchen kleiner. Der Bildpunkt selbst bleibt, wo er ist.

Stell dir eine Eistüte vor: Schneidest du nahe an der Spitze quer durch, entsteht ein Kreis. Eine schlankere Tüte gibt im selben Abstand einen kleineren Kreis.

Ein Punkt muss aber gar nicht perfekt sein. Kreise bis etwa 30 µm kann man auf einem Foto in üblicher Größe nicht von einem Punkt unterscheiden. So wird aus einer einzigen scharfen Entfernung ein ganzer scharfer **Bereich**: die Schärfentiefe.

Abblenden hat aber einen Preis. Wie viel Licht pro Sekunde auf den Sensor fällt, hängt von der **Fläche** der Öffnung ab. Die Blendenreihe 1,4 – 2 – 2,8 – 4 – 5,6 – 8 – 11 – 16 ist so gewählt, dass jeder Schritt diese Fläche ungefähr halbiert. Dafür muss die Blendenzahl jedes Mal etwa um den Faktor 1,4 wachsen, denn 1,4 · 1,4 ist fast 2. Damit das Foto gleich hell bleibt, muss der Verschluss dann länger offen bleiben. In dieser Zeit können sich Menschen bewegen oder die Hände zittern, und das Bild verwischt. Fotografieren heißt deshalb oft, zwischen Schärfentiefe und kurzer Belichtungszeit abzuwägen.`,
    zh: `[[linsengleichung]] 1/f = 1/g + 1/v 说明：每个[[gegenstandsweite]] g 对应自己的[[bildweite]] v。而传感器只能放在一个位置。它位于 v₀ ≈ 51.28 mm 处，正好对应 2 m。近处人偶的像点要到 51.72 mm 处才形成，即在传感器**后面**。远处人偶的像点在 50.85 mm 处就已形成，即在传感器**前面**。

人偶上的一点发出光锥，光锥充满整个开口，经透镜后汇聚到像点。如果传感器在锥尖之前或之后截过这个光锥，你看到的就是一个圆斑。开口收窄，光锥变细，圆斑变小。像点本身的位置并不改变。

想象一个蛋筒：在靠近尖端处横切，切面是一个圆。更细长的蛋筒在同样的距离处切出更小的圆。

其实像点并不需要完美。不超过约 30 µm 的圆斑，在通常大小的照片上与点无法区分。于是一个清晰的距离就扩展成了一段清晰的**范围**：景深。

不过收小光圈是有代价的。每秒落到传感器上的光有多少，取决于开口的**面积**。光圈系列 1.4 – 2 – 2.8 – 4 – 5.6 – 8 – 11 – 16 的选取，使每一级大约让这个面积减半。为此光圈数每次要增大约 1.4 倍，因为 1.4 · 1.4 差不多等于 2。要让照片亮度不变，快门就必须开得更久。在这段时间里，人可能会动，手可能会抖，画面就糊了。所以拍照常常要在景深和短曝光时间之间权衡。`,
    en: `The [[linsengleichung|lens equation]] 1/f = 1/g + 1/v says: every [[gegenstandsweite|object distance]] g has its own [[bildweite|image distance]] v. But the sensor can only sit in one place. It sits at v₀ ≈ 51.28 mm, matching 2 m. The near figure would have its image point only at 51.72 mm, that is **behind** the sensor. The far figure already has it at 50.85 mm, that is **in front**.

From a point of a figure a cone of light starts, fills the whole opening and converges behind the lens to the image point. If the sensor cuts this cone before or after the tip, you see a disc. Make the opening narrower and the cone becomes slimmer and the disc smaller. The image point itself stays where it is.

Picture an ice-cream cone: cut across it close to the tip and you get a circle. A slimmer cone gives a smaller circle at the same distance.

A point does not have to be perfect, though. Circles up to about 30 µm cannot be told apart from a point in a photo of the usual size. So a single sharp distance turns into a whole sharp **range**: the depth of field.

Stopping down has a price, however. How much light falls on the sensor each second depends on the **area** of the opening. The f-number series 1.4 – 2 – 2.8 – 4 – 5.6 – 8 – 11 – 16 is chosen so that each step roughly halves this area. For that, the f-number has to grow by a factor of about 1.4 each time, because 1.4 · 1.4 is almost 2. To keep the photo equally bright, the shutter then has to stay open longer. During that time people can move or your hands can shake, and the picture blurs. So taking a photo often means weighing depth of field against a short exposure time.`
  },
  formula: {
    intro: {
      de: 'Aus dem Lichtkegel folgt mit ähnlichen Dreiecken die Größe des Unschärfekreises:',
      zh: '由光锥中的相似三角形可得弥散圆的大小：',
      en: 'Similar triangles in the cone of light give the size of the blur circle:'
    },
    eq: 'D = f / k        b = D · |v − v₀| / v',
    read: {
      de: 'D gleich f durch k; b gleich D mal Betrag von v minus v null, durch v.',
      zh: 'D 等于 f 除以 k；b 等于 D 乘以 v 减 v₀ 的绝对值，再除以 v。',
      en: 'D equals f over k; b equals D times the absolute value of v minus v naught, over v.'
    },
    symbols: [
      ['f', { de: 'Brennweite, in mm', zh: '焦距，单位 mm', en: 'focal length, in mm' }],
      ['k', { de: '[[blendenzahl|Blendenzahl]], ohne Einheit', zh: '[[blendenzahl]]，无单位', en: '[[blendenzahl|f-number]], no unit' }],
      ['D', { de: 'Durchmesser der Öffnung, in mm', zh: '开口直径，单位 mm', en: 'diameter of the opening, in mm' }],
      ['v', { de: 'Bildweite des Gegenstands, in mm', zh: '物体的像距，单位 mm', en: 'image distance of the object, in mm' }],
      ['v₀', { de: 'Abstand des Sensors von der Linse, in mm', zh: '传感器到透镜的距离，单位 mm', en: 'distance of the sensor from the lens, in mm' }],
      ['b', { de: 'Durchmesser des Unschärfekreises, in mm (1 mm = 1000 µm)', zh: '弥散圆直径，单位 mm（1 mm = 1000 µm）', en: 'diameter of the blur circle, in mm (1 mm = 1000 µm)' }]
    ],
    example: {
      de: `Nahe Figur bei f/1,4: D = 50 mm / 1,4 ≈ 35,71 mm. Mit den genaueren Werten v = 51,724 mm und v₀ = 51,282 mm folgt b = 35,71 mm · (51,724 − 51,282) / 51,724 ≈ 0,305 mm = 305 µm.

Bei f/16: D ≈ 3,13 mm. Der Bruch bleibt gleich, also b ≈ 27 µm. Das ist kleiner als 30 µm: scharf.

Licht: Es ist proportional zur Fläche der Öffnung, also zu D² und damit zu 1/k². Von f/1,4 bis f/16 sind es sieben Stufen, jede halbiert das Licht: etwa 1/128. Wo bei f/1,4 eine Belichtung von 1/1000 s reicht, braucht man bei f/16 ungefähr 1/8 s.`,
      zh: `近处人偶在 f/1.4 时：D = 50 mm / 1.4 ≈ 35.71 mm。用更精确的值 v = 51.724 mm 和 v₀ = 51.282 mm，得 b = 35.71 mm · (51.724 − 51.282) / 51.724 ≈ 0.305 mm = 305 µm。

在 f/16 时：D ≈ 3.13 mm。那个分数不变，所以 b ≈ 27 µm。小于 30 µm：清晰。

进光量：它与开口面积成正比，即与 D² 成正比，因而与 1/k² 成正比。从 f/1.4 到 f/16 共七级，每级减半：约为 1/128。如果 f/1.4 时曝光 1/1000 s 就够了，f/16 时大约需要 1/8 s。`,
      en: `Near figure at f/1.4: D = 50 mm / 1.4 ≈ 35.71 mm. With the more precise values v = 51.724 mm and v₀ = 51.282 mm we get b = 35.71 mm · (51.724 − 51.282) / 51.724 ≈ 0.305 mm = 305 µm.

At f/16: D ≈ 3.13 mm. The fraction stays the same, so b ≈ 27 µm. That is less than 30 µm: sharp.

Light: it is proportional to the area of the opening, i.e. to D² and therefore to 1/k². From f/1.4 to f/16 there are seven steps, each halving the light: about 1/128. Where an exposure of 1/1000 s is enough at f/1.4, you need roughly 1/8 s at f/16.`
    },
    deeper: {
      de: `Warum sind die Kreise bei 1,5 m und 3 m gleich groß? Aus der Linsengleichung für g und für g₀ = 2 m folgt durch Subtrahieren 1/v₀ − 1/v = 1/g − 1/g₀. Damit wird b = D · v₀ · |1/g − 1/g₀|. Es zählt also der Unterschied der **Kehrwerte** der Entfernungen, und 1/1,5 − 1/2 = 1/2 − 1/3 = 1/6 (in 1/m).

Setzt man b = 30 µm bei f/16 ein und löst nach g auf, erhält man die Grenzen der Schärfentiefe: etwa 1,46 m bis 3,20 m. Nach hinten reicht sie weiter als nach vorn.`,
      zh: `为什么 1.5 m 和 3 m 处的弥散圆一样大？对 g 和 g₀ = 2 m 分别写出透镜成像公式，两式相减得 1/v₀ − 1/v = 1/g − 1/g₀。于是 b = D · v₀ · |1/g − 1/g₀|。起作用的是距离的**倒数**之差，而 1/1.5 − 1/2 = 1/2 − 1/3 = 1/6（单位 1/m）。

在 f/16 下代入 b = 30 µm 并解出 g，就得到景深的两个边界：大约从 1.46 m 到 3.20 m。它向后延伸得比向前远。`,
      en: `Why are the circles at 1.5 m and 3 m equally large? Writing the lens equation for g and for g₀ = 2 m and subtracting gives 1/v₀ − 1/v = 1/g − 1/g₀. So b = D · v₀ · |1/g − 1/g₀|. What counts is the difference of the **reciprocals** of the distances, and 1/1.5 − 1/2 = 1/2 − 1/3 = 1/6 (in 1/m).

Putting in b = 30 µm at f/16 and solving for g gives the limits of the depth of field: about 1.46 m to 3.20 m. It reaches farther back than forward.`
    }
  },
  mistakes: [
    {
      claim: { de: '„f/16 ist eine größere Blende als f/2, weil 16 größer als 2 ist.“', zh: '“f/16 的光圈比 f/2 大，因为 16 比 2 大。”', en: '"f/16 is a larger aperture than f/2 because 16 is larger than 2."' },
      fix: { de: 'Die Blendenzahl steht im Nenner: D = f/k. Bei f = 50 mm ist f/2 eine Öffnung von 25 mm, f/16 nur etwa 3 mm.', zh: '光圈数在分母上：D = f/k。f = 50 mm 时，f/2 的开口是 25 mm，f/16 只有约 3 mm。', en: 'The f-number is in the denominator: D = f/k. With f = 50 mm, f/2 is an opening of 25 mm, f/16 only about 3 mm.' }
    },
    {
      claim: { de: '„Abblenden verschiebt die Bildpunkte auf den Sensor.“', zh: '“收小光圈会把像点移到传感器上。”', en: '"Stopping down moves the image points onto the sensor."' },
      fix: { de: 'Die Bildweite hängt nur von f und g ab, nicht von der Öffnung. Nur der Lichtkegel wird schlanker, deshalb schrumpft der Fleck.', zh: '像距只取决于 f 和 g，与开口无关。只是光锥变细了，所以光斑缩小。', en: 'The image distance depends only on f and g, not on the opening. Only the cone of light becomes slimmer, so the spot shrinks.' }
    },
    {
      claim: { de: '„Halber Durchmesser der Öffnung bedeutet halb so viel Licht.“', zh: '“开口直径减半，进光量就减半。”', en: '"Half the diameter of the opening means half as much light."' },
      fix: { de: 'Das Licht geht mit der Fläche. Halber Durchmesser heißt ein Viertel der Fläche und des Lichts, also zwei Blendenstufen.', zh: '进光量随面积变化。直径减半，面积和进光量都只剩四分之一，即两级光圈。', en: 'Light goes with the area. Half the diameter means a quarter of the area and of the light, that is two stops.' }
    },
    {
      claim: { de: '„Je kleiner die Öffnung, desto schärfer das Foto – ohne Grenze.“', zh: '“开口越小，照片越清晰，没有限度。”', en: '"The smaller the opening, the sharper the photo – without limit."' },
      fix: { de: 'An einer sehr kleinen Öffnung wird das Licht merklich gebeugt; dann wird sogar die scharf gestellte Figur etwas weich. Diese Beugung berücksichtigt das Experiment nicht.', zh: '开口很小时，光的衍射变得明显，连对准焦的人偶也会略显发软。本实验没有考虑衍射。', en: 'At a very small opening light is noticeably diffracted; then even the figure in focus becomes slightly soft. The experiment does not take this diffraction into account.' }
    }
  ],
  life: {
    de: `Für ein Porträt öffnet man die Blende oft weit: Ist auf die Augen scharf gestellt, verschwimmt der Hintergrund. Für Landschaften oder Gruppenfotos blendet man ab. Smartphones haben sehr kurze Brennweiten und damit kleine Öffnungen. Deshalb ist bei normalem Aufnahmeabstand viel mehr scharf als bei einer großen Kamera; der „Porträtmodus“ berechnet die Unschärfe nachträglich. Auch eine Lochkamera nutzt eine winzige Öffnung: Ohne Linse bildet sie nahe und ferne Dinge ähnlich scharf ab, wenn auch nie gestochen scharf, und braucht lange Belichtungszeiten.

Auch in deinem Auge wirkt das: Bei hellem Licht wird die Pupille eng, und die Schärfentiefe wächst. Wer kurzsichtig ist und die Augen zusammenkneift, verkleinert ebenfalls die Öffnung und sieht Fernes etwas schärfer.

Als Nächstes folgt „Das Prisma: minimale Ablenkung“: Dort geht es darum, wie stark Glas einen Lichtstrahl ablenkt.`,
    zh: `拍人像时常把光圈开大：对焦在眼睛上，背景就虚化了。拍风景或合影时则收小光圈。智能手机的焦距很短，开口也就很小，所以在通常的拍摄距离上，清晰的范围比大相机大得多；“人像模式”的虚化是事后计算出来的。针孔相机也利用了极小的开口：它不用透镜，就能把远近物体成像得差不多同样清晰（尽管从来不会非常锐利），但需要很长的曝光时间。

你的眼睛里也是如此：光线明亮时瞳孔缩小，景深增大。近视的人眯起眼睛，同样是把开口变小了，看远处就清楚一些。

下一课是“棱镜：最小偏向角”：研究玻璃能把光线偏折多少。`,
    en: `For a portrait you often open the aperture wide: with the focus on the eyes, the background blurs. For landscapes or group photos you stop down. Smartphones have very short focal lengths and therefore small openings. So at normal shooting distances much more is sharp than with a large camera; the "portrait mode" computes the blur afterwards. A pinhole camera also uses a tiny opening: without any lens it images near and far things about equally sharply, though never crisply, and it needs long exposure times.

It works in your eye too: in bright light the pupil narrows and the depth of field grows. A short-sighted person who squints also makes the opening smaller and sees distant things a little more sharply.

Next comes "The prism: minimum deviation": it is about how strongly glass deflects a ray of light.`
  },
  quiz: [
    {
      q: { de: 'Ein Gegenstand, auf den nicht scharf gestellt ist, hat bei f/4 einen Unschärfekreis von 120 µm. Alles andere bleibt gleich. Wie groß ist er bei f/8?', zh: '一个未对准焦的物体在 f/4 时弥散圆为 120 µm。其他条件不变。在 f/8 时多大？', en: 'An object that is not in focus has a blur circle of 120 µm at f/4. Everything else stays the same. How large is it at f/8?' },
      options: [
        { de: '60 µm', zh: '60 µm', en: '60 µm' },
        { de: '30 µm', zh: '30 µm', en: '30 µm' },
        { de: '240 µm', zh: '240 µm', en: '240 µm' }
      ],
      answer: 0,
      explain: { de: 'b ist proportional zu D = f/k. Doppelte Blendenzahl, halber Durchmesser, halber Kreis. Nur das Licht sinkt auf ein Viertel.', zh: 'b 与 D = f/k 成正比。光圈数加倍，直径减半，弥散圆减半。降到四分之一的是进光量。', en: 'b is proportional to D = f/k. Twice the f-number, half the diameter, half the circle. It is the light that drops to a quarter.' }
    },
    {
      q: { de: 'Bei f/4 reicht eine Belichtungszeit von 1/400 s. Welche Zeit braucht man bei f/8, damit bei gleicher Szene gleich viel Licht auf den Sensor fällt?', zh: '在 f/4 时曝光时间 1/400 s 就够了。同一场景下，在 f/8 时需要多长时间，才能使传感器接收同样多的光？', en: 'At f/4 an exposure time of 1/400 s is enough. What time is needed at f/8 so that, for the same scene, the same amount of light falls on the sensor?' },
      options: [
        { de: '1/100 s', zh: '1/100 s', en: '1/100 s' },
        { de: '1/200 s', zh: '1/200 s', en: '1/200 s' },
        { de: '1/1600 s', zh: '1/1600 s', en: '1/1600 s' }
      ],
      answer: 0,
      explain: { de: 'Bei f/8 kommt nur ein Viertel des Lichts pro Zeit an, also muss man viermal so lange belichten: 4 · 1/400 s = 1/100 s.', zh: '在 f/8 时单位时间到达的光只有四分之一，所以曝光时间要变为四倍：4 · 1/400 s = 1/100 s。', en: 'At f/8 only a quarter of the light arrives per time, so the exposure must be four times as long: 4 · 1/400 s = 1/100 s.' }
    },
    {
      q: { de: 'Das Objektiv ist auf 2 m scharf gestellt. Wo liegt der Bildpunkt einer Figur in 3 m Entfernung?', zh: '镜头对焦在 2 m。3 m 远处人偶的像点在哪里？', en: 'The lens is focused on 2 m. Where is the image point of a figure 3 m away?' },
      options: [
        { de: 'Etwas vor dem Sensor, zwischen Linse und Sensor.', zh: '在传感器稍前面，位于透镜与传感器之间。', en: 'Slightly in front of the sensor, between lens and sensor.' },
        { de: 'Etwas hinter dem Sensor.', zh: '在传感器稍后面。', en: 'Slightly behind the sensor.' },
        { de: 'Genau auf dem Sensor.', zh: '正好在传感器上。', en: 'Exactly on the sensor.' }
      ],
      answer: 0,
      explain: { de: 'Ein fernerer Gegenstand hat eine kleinere Bildweite (Linsengleichung). Seine Lichtstrahlen treffen sich vor dem Sensor und laufen dann wieder auseinander.', zh: '物体越远，像距越小（透镜成像公式）。它的光线在传感器前相交，然后又散开。', en: 'A farther object has a smaller image distance (lens equation). Its rays meet in front of the sensor and then spread apart again.' }
    }
  ],
  ledger: [
    { v: 305, calc: () => blurUm(1500, 1.4), note: 'blur circle at f/1.4, µm' },
    { v: 107, calc: () => blurUm(1500, 4), note: 'f/4' },
    { v: 53, calc: () => blurUm(3000, 8), note: 'f/8' },
    { v: 39, calc: () => blurUm(3000, 11), note: 'f/11' },
    { v: 27, calc: () => blurUm(1500, 16), note: 'f/16' },
    { v: 12, calc: () => 196 / 16, note: 'light % at f/4' },
    { v: 3, calc: () => 196 / 64, note: 'light % at f/8' },
    { v: 1.6, calc: () => 196 / 121, note: 'light % at f/11' },
    { v: 0.8, calc: () => 196 / 256, note: 'light % at f/16' },
    { v: 51.28, calc: () => 1 / (1 / 50 - 1 / 2000), note: 'sensor distance v0, mm' },
    { v: 51.72, calc: () => 1 / (1 / 50 - 1 / 1500), note: 'v at 1.5 m' },
    { v: 50.85, calc: () => 1 / (1 / 50 - 1 / 3000), note: 'v at 3 m' },
    { v: 51.724, calc: () => 1 / (1 / 50 - 1 / 1500), note: 'v at 1.5 m, 3 decimals' },
    { v: 51.282, calc: () => 1 / (1 / 50 - 1 / 2000), note: 'v0, 3 decimals' },
    { v: 35.71, calc: () => 50 / 1.4, note: 'D at f/1.4' },
    { v: 0.305, calc: () => blurUm(1500, 1.4) / 1000, note: 'b in mm' },
    { v: 3.13, calc: () => 50 / 16, note: 'D at f/16' },
    { v: 128, calc: () => Math.pow(2, 7), note: 'seven stops' },
    { v: 25, calc: () => 50 / 2, note: 'D at f/2' },
    { v: 1.46, calc: () => 1 / (1 / 2 + 0.030 / ((50 / 16) * (1 / (1 / 50 - 1 / 2000))) * 1000) , note: 'near limit at f/16, m' },
    { v: 3.20, calc: () => 1 / (1 / 2 - 0.030 / ((50 / 16) * (1 / (1 / 50 - 1 / 2000))) * 1000), note: 'far limit at f/16, m' },
    { v: 60, calc: () => 120 / 2, note: 'quiz 1' },
    { v: 100, calc: () => 400 / 4, note: 'quiz 2: 1/100 s' }
  ]
});
function blurUm(g, k) { const v = x => 1 / (1 / 50 - 1 / x); return 50 / k * Math.abs(v(g) - v(2000)) / v(g) * 1000; }
