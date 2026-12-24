/* F-C06 · Wissen: Die Wurzelfunktion – Sichtweite vom Turm / 平方根函数——从塔上能看多远 / The square root function – seeing from a tower */
Lab.deep({
  id: 'F-C06',
  lead: {
    de: 'Wie weit man über das Meer bis zum Horizont sieht, hängt von der Höhe der Augen ab: **d ≈ √(2Rh)**. Das ist eine Wurzelfunktion. Sie wächst immer langsamer: Für die doppelte Sichtweite muss man viermal so hoch steigen.',
    zh: '在海面上能看到多远的地平线，取决于眼睛的高度：**d ≈ √(2Rh)**。这是一个平方根函数。它增长得越来越慢：要看到两倍远，就得爬到四倍高。',
    en: 'How far you can see across the sea to the horizon depends on the height of your eyes: **d ≈ √(2Rh)**. This is a square root function. It grows more and more slowly: to see twice as far, you have to climb four times as high.'
  },
  seen: {
    de: `Im Labor steht ein Turm auf einer gekrümmten Meeresoberfläche. Die Krümmung ist stark übertrieben, sonst würde man sie auf dem kleinen Bild gar nicht erkennen. Eine rote Linie läuft von der Turmspitze bis zu dem Punkt, an dem sie das Wasser gerade berührt: Dort liegt der Horizont. Was dahinter liegt, verdeckt die Erdkugel.

Zuerst stand der Turm auf **100 m**: Die Sichtweite war etwa **35,7 km**. Dann solltest du vorhersagen, was bei doppelter Höhe passiert. Bei **200 m** sind es etwa **50,5 km** – mehr, aber längst nicht doppelt so viel. Der Faktor ist ungefähr 1,4.

In der ersten Aufgabe hast du mit dem Regler „Augenhöhe über dem Meer“ die niedrigste Höhe für mindestens 50 km gesucht: Von **190 m** sind es erst 49,2 km, von **200 m** schon 50,5 km. In der zweiten Aufgabe wolltest du doppelt so weit sehen wie von 100 m: Das gelingt erst bei **400 m** mit 71,4 km.

Im Diagramm unter dem 3D-Bild siehst du den Graphen: Er steigt am Anfang steil an und wird dann immer flacher.

<table><tr><th>h</th><th>d</th></tr><tr><td>50 m</td><td>25,2 km</td></tr><tr><td>100 m</td><td>35,7 km</td></tr><tr><td>200 m</td><td>50,5 km</td></tr><tr><td>300 m</td><td>61,8 km</td></tr><tr><td>400 m</td><td>71,4 km</td></tr><tr><td>500 m</td><td>79,8 km</td></tr></table>`,
    zh: `实验室里，一座塔立在弯曲的海面上。图中的弯曲被大大夸大了，否则在小图上根本看不出来。一条红线从塔顶出发，一直到它刚好碰到水面的那一点：那里就是地平线。再往后的东西被地球挡住了。

起初塔高 **100 m**：视距大约是 **35.7 km**。接着要你预测：高度加倍会怎样？在 **200 m** 处大约是 **50.5 km**——变远了，但远远不到两倍。倍数大约是 1.4。

第一个任务中，你用滑块“眼睛离海面的高度”寻找至少能看 50 km 的最低高度：**190 m** 时只有 49.2 km，**200 m** 时已经有 50.5 km。第二个任务中，你要看到比 100 m 处远一倍：到 **400 m** 才做到，视距是 71.4 km。

在 3D 图下方的图表里可以看到函数图像：开始时上升很陡，后来越来越平。

<table><tr><th>h</th><th>d</th></tr><tr><td>50 m</td><td>25.2 km</td></tr><tr><td>100 m</td><td>35.7 km</td></tr><tr><td>200 m</td><td>50.5 km</td></tr><tr><td>300 m</td><td>61.8 km</td></tr><tr><td>400 m</td><td>71.4 km</td></tr><tr><td>500 m</td><td>79.8 km</td></tr></table>`,
    en: `In the lab a tower stands on a curved sea surface. The curvature is greatly exaggerated, otherwise you could not make it out in the small picture. A red line runs from the top of the tower to the point where it just touches the water: that is the horizon. Whatever lies beyond is hidden by the Earth.

At first the tower was **100 m** high: the sight distance was about **35.7 km**. Then you had to predict what happens at double the height. At **200 m** it is about **50.5 km** – more, but far from double. The factor is about 1.4.

In the first task you used the slider "Eye height above the sea" to find the lowest height for at least 50 km: from **190 m** it is only 49.2 km, from **200 m** already 50.5 km. In the second task you wanted to see twice as far as from 100 m: that works only at **400 m**, with 71.4 km.

In the diagram below the 3D picture you can see the graph: it rises steeply at first and then gets flatter and flatter.

<table><tr><th>h</th><th>d</th></tr><tr><td>50 m</td><td>25.2 km</td></tr><tr><td>100 m</td><td>35.7 km</td></tr><tr><td>200 m</td><td>50.5 km</td></tr><tr><td>300 m</td><td>61.8 km</td></tr><tr><td>400 m</td><td>71.4 km</td></tr><tr><td>500 m</td><td>79.8 km</td></tr></table>`
  },
  why: {
    de: `**Schritt 1: der rechte Winkel.** Stell dir den Schnitt durch die Erde als Kreis mit dem Radius R vor. Deine Sichtlinie zum Horizont berührt den Kreis in genau einem Punkt: Sie ist eine [[tangente]]. Alle anderen Punkte dieser Linie liegen außerhalb des Kreises, also weiter als R vom Mittelpunkt entfernt. Der Berührpunkt ist damit der Punkt der Linie, der dem Mittelpunkt am nächsten liegt. Die kürzeste Strecke von einem Punkt zu einer Geraden steht immer senkrecht auf ihr. Also steht der Radius senkrecht auf der Sichtlinie.

**Schritt 2: Pythagoras.** Mittelpunkt, Berührpunkt und dein Auge bilden ein rechtwinkliges Dreieck. Die beiden kurzen Seiten sind R und d. Die lange Seite, die Hypotenuse, ist R + h. Nach dem [[satz_des_pythagoras|Satz des Pythagoras]] gilt (R + h)² = R² + d². Links ausmultipliziert: R² + 2Rh + h². Auf beiden Seiten fällt R² weg, und es bleibt d² = 2Rh + h².

**Schritt 3: vereinfachen.** Die Höhe h ist winzig gegen R = 6371 km. Deshalb ist h² winzig gegen 2Rh, und wir lassen es weg: d² ≈ 2Rh. Zieht man die [[quadratwurzel]], bekommt man d ≈ √(2Rh).

**Warum wird der Graph immer flacher?** Lies die Formel rückwärts: h ≈ d² : (2R). Die nötige Höhe wächst mit dem Quadrat der Sichtweite, also wie eine [[parabel]]. Je weiter du schon siehst, desto mehr Höhe kostet jeder weitere Kilometer. Umgekehrt bringt jeder weitere Meter Höhe immer weniger. Für x ≥ 0 ist die Wurzelfunktion die [[umkehrfunktion]] der Quadratfunktion: Ihr Graph ist eine halbe Parabel, an der Geraden y = x gespiegelt. (In unserem Fall ist noch der Faktor 2R dabei.)

Ein Vergleich aus dem Alltag: Ein quadratisches Feld mit vierfacher Fläche hat nur doppelt so lange Seiten. Die Seitenlänge ist die Wurzel der Fläche.`,
    zh: `**第 1 步：直角。** 把地球的截面想象成半径为 R 的圆。通向地平线的视线与圆只在一点接触：它是一条[[tangente]]。这条线上的其他点都在圆外，离圆心比 R 远。所以切点是这条线上离圆心最近的点。从一点到一条直线的最短线段总是与直线垂直。因此半径垂直于视线。

**第 2 步：勾股定理。** 圆心、切点和你的眼睛组成一个直角三角形。两条直角边是 R 和 d，斜边是 R + h。由[[satz_des_pythagoras]]得 (R + h)² = R² + d²。左边展开是 R² + 2Rh + h²。两边消去 R²，剩下 d² = 2Rh + h²。

**第 3 步：化简。** 高度 h 与 R = 6371 km 相比极小，所以 h² 与 2Rh 相比也极小，可以略去：d² ≈ 2Rh。开[[quadratwurzel]]就得到 d ≈ √(2Rh)。

**为什么图像越来越平？** 把公式倒过来读：h ≈ d² ÷ (2R)。所需高度随视距的平方增长，就像[[parabel]]。已经看得越远，再多看一公里要增加的高度就越多；反过来，每多爬一米带来的好处就越来越小。当 x ≥ 0 时，平方根函数是平方函数的[[umkehrfunktion]]：它的图像是半条抛物线关于直线 y = x 的镜像。（在这里还多了因数 2R。）

生活中的比喻：一块正方形地的面积变为四倍，边长只变为两倍。边长就是面积的平方根。`,
    en: `**Step 1: the right angle.** Picture a cross-section of the Earth as a circle with radius R. Your line of sight to the horizon touches the circle at exactly one point: it is a [[tangente]]. All other points of this line lie outside the circle, so farther than R from the centre. The point of contact is therefore the point of the line closest to the centre. The shortest segment from a point to a line is always perpendicular to the line. So the radius is perpendicular to the line of sight.

**Step 2: Pythagoras.** The centre, the point of contact and your eye form a right-angled triangle. The two short sides are R and d. The long side, the hypotenuse, is R + h. By [[satz_des_pythagoras]], (R + h)² = R² + d². Multiplying out the left side gives R² + 2Rh + h². R² cancels on both sides, leaving d² = 2Rh + h².

**Step 3: simplify.** The height h is tiny compared with R = 6371 km. So h² is tiny compared with 2Rh, and we drop it: d² ≈ 2Rh. Taking the [[quadratwurzel]] gives d ≈ √(2Rh).

**Why does the graph get flatter and flatter?** Read the formula backwards: h ≈ d² : (2R). The height you need grows with the square of the sight distance, like a [[parabel]]. The farther you can already see, the more height each extra kilometre costs. The other way round, each extra metre of height brings less and less. For x ≥ 0 the square root function is the [[umkehrfunktion]] of the squaring function: its graph is half a parabola reflected in the line y = x. (In our case there is also the factor 2R.)

An everyday comparison: a square field with four times the area has sides only twice as long. The side length is the square root of the area.`
  },
  formula: {
    intro: {
      de: 'Rechnet man R in Kilometern fest ein und h in Metern, wird die Formel besonders kurz.',
      zh: '把以千米为单位的 R 代进去，h 用米，公式就特别简短。',
      en: 'If you build R in kilometres into the formula and take h in metres, it becomes very short.'
    },
    eq: { de: 'd ≈ √(2Rh)    d ≈ 3,57 · √h', zh: 'd ≈ √(2Rh)    d ≈ 3.57 · √h', en: 'd ≈ √(2Rh)    d ≈ 3.57 · √h' },
    read: {
      de: 'd ist ungefähr die Wurzel aus zwei R mal h. Kurzform: 3,57 mal Wurzel aus h, dabei h in Metern und d in Kilometern.',
      zh: 'd 约等于二倍 R 乘 h 的平方根。简写：3.57 乘以根号 h，其中 h 用米，d 用千米。',
      en: 'd is approximately the square root of two R times h. Short form: 3.57 times the square root of h, with h in metres and d in kilometres.'
    },
    symbols: [
      ['d', { de: 'Sichtweite bis zum Horizont in km', zh: '到地平线的视距，单位 km', en: 'sight distance to the horizon in km' }],
      ['h', { de: 'Höhe der Augen über dem Meer (in der ersten Formel in km, in der Kurzform in m)', zh: '眼睛离海面的高度（第一个公式用 km，简写公式用 m）', en: 'height of the eyes above the sea (in km in the first formula, in m in the short form)' }],
      ['R', { de: 'Erdradius, 6371 km', zh: '地球半径，6371 km', en: 'radius of the Earth, 6371 km' }]
    ],
    example: {
      de: `**Von 100 m:** h = 0,1 km, also d ≈ √(2 · 6371 km · 0,1 km) = √1274,2 km² ≈ **35,7 km**.

**Rückwärts, für 50 km:** h ≈ d² : (2R) = 2500 km² : 12 742 km ≈ 0,196 km, also etwa 196 m. Weil der Regler nur 10-m-Schritte hat, braucht man **200 m**.

**Vierfache Höhe:** √(4h) = √4 · √h = 2 · √h. Darum gehören zu 100 m und 400 m die Werte 35,7 km und 71,4 km.`,
      zh: `**从 100 m 处：** h = 0.1 km，所以 d ≈ √(2 · 6371 km · 0.1 km) = √1274.2 km² ≈ **35.7 km**。

**反过来，要看 50 km：** h ≈ d² ÷ (2R) = 2500 km² ÷ 12 742 km ≈ 0.196 km，即约 196 m。滑块每档 10 m，所以需要 **200 m**。

**高度变为四倍：** √(4h) = √4 · √h = 2 · √h。所以 100 m 和 400 m 对应 35.7 km 和 71.4 km。`,
      en: `**From 100 m:** h = 0.1 km, so d ≈ √(2 · 6371 km · 0.1 km) = √1274.2 km² ≈ **35.7 km**.

**Backwards, for 50 km:** h ≈ d² : (2R) = 2500 km² : 12,742 km ≈ 0.196 km, so about 196 m. The slider moves in steps of 10 m, so you need **200 m**.

**Four times the height:** √(4h) = √4 · √h = 2 · √h. That is why 100 m and 400 m go with 35.7 km and 71.4 km.`
    },
    deeper: {
      de: 'Wie groß ist der Fehler, wenn man h² weglässt? Für h = 0,5 km ist h² = 0,25 km², während 2Rh = 6371 km² ist. Das sind weit weniger als ein Tausendstel. Auch die Wurzel ändert sich daher praktisch nicht. Für einen Satelliten in einigen hundert Kilometern Höhe wäre h nicht mehr winzig gegen R, dann müsste man d = √(2Rh + h²) rechnen.',
      zh: '略去 h² 带来的误差有多大？h = 0.5 km 时 h² = 0.25 km²，而 2Rh = 6371 km²。两者相差远超过一千倍，所以开方结果几乎不变。但对高度几百千米的卫星来说，h 与 R 相比就不再极小，必须用 d = √(2Rh + h²) 计算。',
      en: 'How big is the error from dropping h²? For h = 0.5 km, h² = 0.25 km², while 2Rh = 6371 km². That is far less than one part in a thousand, so the root practically does not change either. For a satellite a few hundred kilometres up, h would no longer be tiny compared with R, and you would have to use d = √(2Rh + h²).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so hoch heißt doppelt so weit sehen.“', zh: '“爬高一倍，就能看远一倍。”', en: '"Twice as high means seeing twice as far."' },
      fix: {
        de: 'Das wäre bei einer proportionalen Funktion so. Die Wurzelfunktion wächst langsamer: Doppelte Höhe gibt nur √2 ≈ 1,4-fache Sichtweite (35,7 km auf 50,5 km). Erst die vierfache Höhe verdoppelt sie.',
        zh: '正比例函数才是这样。平方根函数增长得慢：高度加倍，视距只变为 √2 ≈ 1.4 倍（35.7 km 变为 50.5 km）。高度变为四倍，视距才加倍。',
        en: 'That would be true for a proportional function. The square root function grows more slowly: double height gives only √2 ≈ 1.4 times the sight distance (35.7 km to 50.5 km). Only four times the height doubles it.'
      }
    },
    {
      claim: { de: '„√(a + b) ist dasselbe wie √a + √b.“', zh: '“√(a + b) 和 √a + √b 是一回事。”', en: '"√(a + b) is the same as √a + √b."' },
      fix: {
        de: 'Die Wurzel darf man nicht auf eine Summe verteilen: √(9 + 16) = √25 = 5, aber √9 + √16 = 7. Beim Produkt geht es dagegen: √(4h) = √4 · √h.',
        zh: '平方根不能分配到和上：√(9 + 16) = √25 = 5，而 √9 + √16 = 7。但对乘积可以：√(4h) = √4 · √h。',
        en: 'You may not split a root over a sum: √(9 + 16) = √25 = 5, but √9 + √16 = 7. For a product it works: √(4h) = √4 · √h.'
      }
    },
    {
      claim: { de: '„In d ≈ 3,57 · √h setzt man h in Kilometern ein.“', zh: '“d ≈ 3.57 · √h 里的 h 用千米代入。”', en: '"In d ≈ 3.57 · √h you put h in kilometres."' },
      fix: {
        de: 'Die Kurzform verlangt h in **Metern**, das Ergebnis ist in Kilometern. Die Zahl 3,57 enthält schon den Erdradius und die Umrechnung. In d ≈ √(2Rh) dagegen müssen R und h dieselbe Einheit haben.',
        zh: '简写公式要求 h 用**米**，结果是千米。数字 3.57 已经包含了地球半径和单位换算。而在 d ≈ √(2Rh) 里，R 和 h 必须用同一单位。',
        en: 'The short form needs h in **metres**, and gives kilometres. The number 3.57 already contains the radius of the Earth and the unit conversion. In d ≈ √(2Rh), on the other hand, R and h must have the same unit.'
      }
    }
  ],
  life: {
    de: `**Leuchtturm und Schiff:** Je höher das Licht sitzt, desto weiter draußen kann man es sehen, wenn es hell genug und die Luft klar ist. Steht ein Licht 50 m über dem Meer und deine Augen sind 8 m hoch, addieren sich die beiden Horizontweiten: 25,2 km + 10,1 km = 35,3 km. Weiter draußen verdeckt die Erdkugel das Licht.

**Am Strand:** Ein Segelschiff, das davonfährt, verschwindet von unten nach oben: zuerst der Rumpf, zuletzt die Mastspitze. Darum saß früher ein Ausguck oben am Mast.

**Modell und Wirklichkeit:** Die Formel rechnet mit einer glatten Kugel und geraden Lichtstrahlen. In der Luft werden die Strahlen meist leicht nach unten gebogen, deshalb sieht man oft etwas weiter. Berge, Wellen und Dunst ändern das Ergebnis ebenfalls.

In der nächsten Lektion, „Federschwingung als Funktion“, lernst du eine Funktion kennen, die nicht immer weiter wächst, sondern sich regelmäßig wiederholt.`,
    zh: `**灯塔与船：** 只要灯足够亮、空气清澈，灯放得越高，在越远的地方就能看见它。灯高出海面 50 m、你的眼睛高 8 m 时，两段地平线视距相加：25.2 km + 10.1 km = 35.3 km。再远，地球就把灯光挡住了。

**海滩上：** 驶远的帆船是从下往上消失的：先是船身，最后是桅杆顶。所以从前要有瞭望员爬到桅杆高处。

**模型与现实：** 公式假设地球是光滑的球，光线是直的。在空气中光线通常稍微向下弯，所以往往能看得再远一点。山、波浪和雾霾也会改变结果。

在下一课“弹簧振动的函数”中，你会认识一种函数：它不是一直增长，而是有规律地重复。`,
    en: `**Lighthouse and ship:** the higher the light, the farther away it can be seen, provided it is bright enough and the air is clear. If a light is 50 m above the sea and your eyes are 8 m up, the two horizon distances add: 25.2 km + 10.1 km = 35.3 km. Farther out the Earth hides the light.

**On the beach:** a sailing ship moving away disappears from the bottom up: first the hull, last the top of the mast. That is why a lookout used to sit high up on the mast.

**Model and reality:** the formula assumes a smooth sphere and straight light rays. In air the rays are usually bent slightly downwards, so you often see a little farther. Mountains, waves and haze change the result too.

In the next lesson, "A spring oscillation as a function", you will meet a function that does not keep growing but repeats regularly.`
  },
  quiz: [
    {
      q: { de: 'Von 100 m Höhe sieht man 35,7 km weit. Wie weit sieht man nach der Formel von 900 m Höhe?', zh: '从 100 m 高处能看到 35.7 km。按公式，从 900 m 高处能看多远？', en: 'From 100 m you can see 35.7 km. According to the formula, how far can you see from 900 m?' },
      options: [
        { de: 'etwa 107 km', zh: '约 107 km', en: 'about 107 km' },
        { de: 'etwa 321 km', zh: '约 321 km', en: 'about 321 km' },
        { de: 'etwa 71 km', zh: '约 71 km', en: 'about 71 km' }
      ],
      answer: 0,
      explain: { de: '900 m ist die neunfache Höhe, und √9 = 3. Also dreimal so weit: etwa 107 km. 321 km wäre neunmal so weit.', zh: '900 m 是 9 倍高度，而 √9 = 3。所以远 3 倍：约 107 km。321 km 是按 9 倍算的。', en: '900 m is nine times the height, and √9 = 3. So three times as far: about 107 km. 321 km would be nine times as far.' }
    },
    {
      q: { de: 'Wie hoch müssen deine Augen nach der Formel sein, damit du 20 km weit bis zum Horizont siehst (R = 6371 km)?', zh: '按公式（R = 6371 km），眼睛要多高才能看到 20 km 外的地平线？', en: 'According to the formula (R = 6371 km), how high must your eyes be so that the horizon is 20 km away?' },
      options: [
        { de: 'etwa 31 m', zh: '约 31 m', en: 'about 31 m' },
        { de: 'etwa 310 m', zh: '约 310 m', en: 'about 310 m' },
        { de: 'etwa 3 m', zh: '约 3 m', en: 'about 3 m' }
      ],
      answer: 0,
      explain: { de: 'h ≈ d² : (2R) = 400 km² : 12 742 km ≈ 0,031 km, also etwa 31 m.', zh: 'h ≈ d² ÷ (2R) = 400 km² ÷ 12 742 km ≈ 0.031 km，即约 31 m。', en: 'h ≈ d² : (2R) = 400 km² : 12,742 km ≈ 0.031 km, so about 31 m.' }
    },
    {
      q: { de: 'Bei y = √x wächst x um 1. In welchem Fall wächst y am stärksten?', zh: '对 y = √x，当 x 增加 1 时，下面哪一处 y 增加得最多？', en: 'For y = √x, where does y increase most when x grows by 1?' },
      options: [
        { de: 'von x = 0 auf x = 1', zh: '从 x = 0 到 x = 1', en: 'from x = 0 to x = 1' },
        { de: 'von x = 4 auf x = 5', zh: '从 x = 4 到 x = 5', en: 'from x = 4 to x = 5' },
        { de: 'von x = 100 auf x = 101', zh: '从 x = 100 到 x = 101', en: 'from x = 100 to x = 101' }
      ],
      answer: 0,
      explain: { de: '√1 − √0 = 1, √5 − √4 ≈ 0,24, √101 − √100 ≈ 0,05. Der Graph wird immer flacher.', zh: '√1 − √0 = 1，√5 − √4 ≈ 0.24，√101 − √100 ≈ 0.05。图像越来越平。', en: '√1 − √0 = 1, √5 − √4 ≈ 0.24, √101 − √100 ≈ 0.05. The graph gets flatter and flatter.' }
    }
  ],
  ledger: [
    { v: 35.7, calc: () => Math.sqrt(2 * 6371 * 0.1), note: 'd from 100 m in km' },
    { v: 50.5, calc: () => Math.sqrt(2 * 6371 * 0.2), note: 'd from 200 m' },
    { v: 1.4, calc: () => Math.SQRT2, note: 'factor for double height' },
    { v: 49.2, calc: () => Math.sqrt(2 * 6371 * 0.19), note: 'd from 190 m' },
    { v: 71.4, calc: () => Math.sqrt(2 * 6371 * 0.4), note: 'd from 400 m' },
    { v: 25.2, calc: () => Math.sqrt(2 * 6371 * 0.05), note: 'd from 50 m' },
    { v: 61.8, calc: () => Math.sqrt(2 * 6371 * 0.3), note: 'd from 300 m' },
    { v: 79.8, calc: () => Math.sqrt(2 * 6371 * 0.5), note: 'd from 500 m' },
    { v: 3.57, calc: () => Math.sqrt(2 * 6371 / 1000), note: 'short formula constant' },
    { v: 1274.2, calc: () => 2 * 6371 * 0.1, note: '2Rh at 100 m in km²' },
    { v: 2500, calc: () => 50 * 50, note: '50² km²' },
    { v: 12742, calc: () => 2 * 6371, note: '2R in km' },
    { v: 0.196, calc: () => 2500 / 12742, note: 'h for 50 km in km' },
    { v: 196, calc: () => 2500 / 12742 * 1000, note: 'h for 50 km in m' },
    { v: 0.25, calc: () => 0.5 * 0.5, note: 'h² at 0.5 km' },
    { v: 6371, calc: () => 2 * 6371 * 0.5, note: '2Rh at 0.5 km in km²' },
    { v: 5, calc: () => Math.sqrt(9 + 16), note: 'root of sum example' },
    { v: 7, calc: () => Math.sqrt(9) + Math.sqrt(16), note: 'sum of roots example' },
    { v: 10.1, calc: () => Math.sqrt(2 * 6371 * 0.008), note: 'horizon from 8 m' },
    { v: 35.3, calc: () => 25.2 + 10.1, note: 'light 50 m plus eye 8 m' },
    { v: 107, calc: () => Math.sqrt(2 * 6371 * 0.9), note: 'quiz 1: d from 900 m' },
    { v: 321, calc: () => 9 * 35.7, approx: true, note: 'quiz 1 wrong option' },
    { v: 31, calc: () => 400 / 12742 * 1000, note: 'quiz 2: h in m' },
    { v: 0.031, calc: () => 400 / 12742, note: 'quiz 2: h in km' },
    { v: 0.24, calc: () => Math.sqrt(5) - 2, note: 'quiz 3' },
    { v: 0.05, calc: () => Math.sqrt(101) - 10, note: 'quiz 3' }
  ]
});
