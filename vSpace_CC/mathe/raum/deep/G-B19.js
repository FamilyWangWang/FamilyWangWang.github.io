/* G-B19 · Wissen: Die Vorgabe auf der Laufbahn / 跑道上的前伸距离 / The stagger on the running track */
Lab.deep({
  id: 'G-B19',
  lead: {
    de: 'In der Kurve läuft eine äußere Bahn auf einem größeren Halbkreis und ist deshalb länger. Die äußeren Bahnen starten darum weiter vorn. Überraschend: Wie viel pro Bahn dazukommt, hängt **nur von der Bahnbreite** ab, nicht vom Radius der Kurve.',
    zh: '在弯道上，外道跑的半圆更大，所以路程更长。因此外道的起跑点要靠前。出人意料的是：每往外一道增加多少，**只取决于跑道宽度**，与弯道半径无关。',
    en: 'In a curve an outer lane runs on a larger semicircle, so it is longer. That is why the outer lanes start further ahead. The surprise: how much is added per lane depends **only on the lane width**, not on the radius of the curve.'
  },
  seen: {
    de: `Im Labor siehst du die Kurve einer Laufbahn mit 8 Bahnen, jede 1,22 m breit. Die gewählte Bahn ist farbig hervorgehoben. Die Anzeige nennt ihren Kurvenradius und ihre **Vorgabe** gegenüber Bahn 1. Auf Bahn 1 ist der Radius 36,80 m, auf Bahn 5 schon 41,68 m.

Zuerst hast du geschätzt, wie weit Bahn 2 beim 400-m-Lauf vor Bahn 1 startet: etwa 7,7 m. Dann hast du unter **Strecke** 200 m oder 400 m gewählt und mit dem Regler **Bahn** die Werte verglichen:

<table><tr><th>Lauf</th><th>Bahn</th><th>Vorgabe</th></tr><tr><td>400 m</td><td>2</td><td>7,67 m</td></tr><tr><td>400 m</td><td>4</td><td>23,00 m</td></tr><tr><td>400 m</td><td>5</td><td>30,66 m</td></tr><tr><td>200 m</td><td>6</td><td>19,16 m</td></tr><tr><td>200 m</td><td>7</td><td>23,00 m</td></tr></table>

Beim 400-m-Lauf liegt die Vorgabe also ab Bahn 5 über 30 m, beim 200-m-Lauf ab Bahn 7 über 20 m.

Die Zeichnung ist vereinfacht: Sie zeigt nur eine Kurve und trägt dort die ganze Vorgabe ab, auch beim 400-m-Lauf mit zwei Kurven.`,
    zh: `实验室里画着跑道的一个弯道，共 8 条跑道，每条宽 1.22 m。选中的跑道用颜色突出显示。读数给出它的弯道半径和相对第 1 道的**前伸距离**。第 1 道的半径是 36.80 m，第 5 道已经是 41.68 m。

你先猜了 400 米跑时第 2 道比第 1 道靠前多少：约 7.7 m。然后在**距离**处选 200 m 或 400 m，并用**跑道**滑块比较各道的数值：

<table><tr><th>项目</th><th>道次</th><th>前伸距离</th></tr><tr><td>400 m</td><td>2</td><td>7.67 m</td></tr><tr><td>400 m</td><td>4</td><td>23.00 m</td></tr><tr><td>400 m</td><td>5</td><td>30.66 m</td></tr><tr><td>200 m</td><td>6</td><td>19.16 m</td></tr><tr><td>200 m</td><td>7</td><td>23.00 m</td></tr></table>

所以 400 米跑从第 5 道起前伸距离超过 30 m，200 米跑从第 7 道起超过 20 m。

图是简化的：它只画了一个弯道，整个前伸距离都标在这一个弯道上，有两个弯道的 400 米跑也是如此。`,
    en: `In the lab you see one curve of a running track with 8 lanes, each 1.22 m wide. The chosen lane is highlighted in colour. The readout gives its curve radius and its **head start** over lane 1. In lane 1 the radius is 36.80 m, in lane 5 it is already 41.68 m.

First you guessed how far lane 2 starts ahead of lane 1 in the 400 m race: about 7.7 m. Then you chose 200 m or 400 m under **Distance** and used the **Lane** slider to compare the values:

<table><tr><th>Race</th><th>Lane</th><th>Head start</th></tr><tr><td>400 m</td><td>2</td><td>7.67 m</td></tr><tr><td>400 m</td><td>4</td><td>23.00 m</td></tr><tr><td>400 m</td><td>5</td><td>30.66 m</td></tr><tr><td>200 m</td><td>6</td><td>19.16 m</td></tr><tr><td>200 m</td><td>7</td><td>23.00 m</td></tr></table>

So in the 400 m race the head start is more than 30 m from lane 5 on, and in the 200 m race more than 20 m from lane 7 on.

The drawing is simplified: it shows only one curve and marks the whole head start there, even for the 400 m race with its two curves.`
  },
  why: {
    de: `Die **geraden Stücke** sind für alle Bahnen gleich lang. Ein Unterschied entsteht nur in den **Kurven**, und das sind hier Halbkreise.

Ein Halbkreis mit Radius r ist π · r lang. Die nächste Bahn hat einen um die Breite b größeren Radius, also die Länge π · (r + b). Nun ziehen wir ab:

π · (r + b) − π · r = π · r + π · b − π · r = **π · b**

Das r hebt sich weg. Ob die Kurve eng oder weit ist: Pro Halbkreis kommt immer π · 1,22 m ≈ 3,83 m dazu.

Beim 400-m-Lauf gibt es zwei Kurven, zusammen ein ganzer Kreis: 7,67 m pro Bahn. Beim 200-m-Lauf ist es nur eine Kurve.

Von Bahn 1 zu Bahn k machst du k − 1 solche Schritte. Deshalb wächst die Vorgabe gleichmäßig: Jede Bahn nach außen bringt gleich viel dazu.`,
    zh: `**直道部分**对所有跑道一样长。差别只出现在**弯道**上，这里的弯道是半圆。

半径为 r 的半圆长 π · r。外面一道的半径大了一个道宽 b，所以长 π · (r + b)。两者相减：

π · (r + b) − π · r = π · r + π · b − π · r = **π · b**

r 被消掉了。不管弯道是急还是缓，每个半圆总是多 π · 1.22 m ≈ 3.83 m。

400 米跑有两个弯道，合起来是一个整圆：每道多 7.67 m。200 米跑只有一个弯道。

从第 1 道到第 k 道要走 k − 1 步这样的台阶。所以前伸距离均匀增加：每往外一道，增加的量都一样。`,
    en: `The **straight parts** are equally long for all lanes. A difference arises only in the **curves**, and here these are semicircles.

A semicircle with radius r has the length π · r. The next lane has a radius larger by the width b, so its length is π · (r + b). Now subtract:

π · (r + b) − π · r = π · r + π · b − π · r = **π · b**

The r cancels out. Whether the curve is tight or wide, each semicircle always adds π · 1.22 m ≈ 3.83 m.

The 400 m race has two curves, together a full circle: 7.67 m per lane. The 200 m race has only one curve.

From lane 1 to lane k you take k − 1 such steps. So the head start grows evenly: each lane further out adds the same amount.`
  },
  formula: {
    intro: {
      de: 'So berechnest du die Vorgabe einer Bahn gegenüber Bahn 1 im Modell des Labors:',
      zh: '在实验室的模型里，某一道相对第 1 道的前伸距离这样计算：',
      en: 'This is how you calculate the head start of a lane over lane 1 in the model of the lab:'
    },
    eq: { de: 'V = z · π · b · (k − 1)', zh: 'V = z · π · b · (k − 1)', en: 'V = z · π · b · (k − 1)' },
    read: {
      de: 'V gleich z mal Pi mal b mal, in Klammern, k minus 1.',
      zh: 'V 等于 z 乘 π 乘 b 乘括号 k 减 1。',
      en: 'V equals z times pi times b times, in brackets, k minus 1.'
    },
    symbols: [
      ['V', { de: 'Vorgabe in Metern (m)', zh: '前伸距离，单位米（m）', en: 'head start in metres (m)' }],
      ['z', { de: 'Anzahl der Kurven: 1 beim 200-m-Lauf, 2 beim 400-m-Lauf', zh: '弯道数：200 米跑是 1，400 米跑是 2', en: 'number of curves: 1 for the 200 m race, 2 for the 400 m race' }],
      ['b', { de: 'Bahnbreite, hier 1,22 m', zh: '跑道宽度，这里是 1.22 m', en: 'lane width, here 1.22 m' }],
      ['k', { de: 'Nummer der Bahn (1 bis 8)', zh: '道次（1 到 8）', en: 'lane number (1 to 8)' }]
    ],
    example: {
      de: `**Bahn 8, 400 m:** V = 2 · π · 1,22 m · 7 ≈ **53,66 m**.

**Bahn 3, 200 m:** V = 1 · π · 1,22 m · 2 ≈ **7,67 m**.`,
      zh: `**第 8 道，400 米：** V = 2 · π · 1.22 m · 7 ≈ **53.66 m**。

**第 3 道，200 米：** V = 1 · π · 1.22 m · 2 ≈ **7.67 m**。`,
      en: `**Lane 8, 400 m:** V = 2 · π · 1.22 m · 7 ≈ **53.66 m**.

**Lane 3, 200 m:** V = 1 · π · 1.22 m · 2 ≈ **7.67 m**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bahn 2 ist 1,22 m weiter außen, also startet sie 1,22 m weiter vorn.“', zh: '“第 2 道靠外 1.22 m，所以起点靠前 1.22 m。”', en: '"Lane 2 is 1.22 m further out, so it starts 1.22 m further ahead."' },
      fix: { de: '1,22 m ist der Zuwachs des Radius. Die Bogenlänge wächst um π mal so viel: 3,83 m pro Kurve.', zh: '1.22 m 是半径的增加量。弧长的增加量是它的 π 倍：每个弯道 3.83 m。', en: '1.22 m is how much the radius grows. The arc length grows by π times as much: 3.83 m per curve.' }
    },
    {
      claim: { de: '„In einer großen Kurve ist der Unterschied zwischen zwei Bahnen größer.“', zh: '“弯道越大，相邻两道的差距越大。”', en: '"In a large curve the difference between two lanes is larger."' },
      fix: { de: 'Beide Bögen werden länger, aber ihr **Unterschied** bleibt π · b. Der Radius fällt beim Subtrahieren weg.', zh: '两条弧都变长了，但它们的**差**始终是 π · b。相减时半径消掉了。', en: 'Both arcs get longer, but their **difference** stays π · b. The radius drops out when you subtract.' }
    },
    {
      claim: { de: '„Wer weiter vorn startet, muss weniger laufen.“', zh: '“起点靠前的人跑得比较少。”', en: '"Whoever starts further ahead has to run less."' },
      fix: { de: 'Die Vorgabe gleicht nur die längeren Kurven aus. Am Ende laufen alle gleich weit.', zh: '前伸距离只是抵消较长的弯道。最终大家跑的路程一样长。', en: 'The head start only makes up for the longer curves. In the end everyone runs the same distance.' }
    }
  ],
  life: {
    de: `**Im Stadion:** Deshalb stehen beim 200-m- und 400-m-Lauf die Startblöcke versetzt. Auf einer echten Bahn ist die Vorgabe etwas anders als im Labor: Die Länge wird bei Bahn 1 im Abstand von 30 cm von der Innenkante gemessen, bei den anderen Bahnen nur 20 cm von der inneren Linie. Bahn 2 bekommt beim 400-m-Lauf darum etwa 7,04 m statt 7,67 m.

**Seil um die Erde:** Verlängerst du ein straffes Seil um den Äquator um 1 m und hebst es überall gleich hoch, steht es etwa 16 cm über dem Boden. Es ist dieselbe Rechnung wie auf der Laufbahn.

Als Nächstes zersägst du einen außen angestrichenen Würfel in kleine Würfelchen: in der Lektion **Der bemalte Würfel**.`,
    zh: `**体育场里：** 所以 200 米和 400 米跑的起跑器是错开摆放的。真实跑道上的前伸距离和实验室里略有不同：第 1 道的长度是在离内沿 30 cm 处量的，其他道则在离内侧分道线 20 cm 处量。因此 400 米跑时第 2 道的前伸距离约为 7.04 m，而不是 7.67 m。

**绕地球的绳子：** 把紧贴赤道的绳子加长 1 m，并处处抬高同样的高度，它大约离地 16 cm。这和跑道上的计算是同一个道理。

下一课把一个外表面涂了色的正方体锯成小正方体：**涂色的正方体**。`,
    en: `**In the stadium:** this is why the starting blocks are staggered in the 200 m and 400 m races. On a real track the head start differs a little from the lab: the length of lane 1 is measured 30 cm from the inner kerb, that of the other lanes only 20 cm from their inner line. So in the 400 m race lane 2 gets about 7.04 m instead of 7.67 m.

**A rope around the Earth:** if you lengthen a tight rope around the equator by 1 m and raise it equally everywhere, it stands about 16 cm above the ground. It is the same calculation as on the track.

Next you will cut a cube that is painted on the outside into small cubes: in the lesson **The painted cube**.`
  },
  quiz: [
    {
      q: { de: 'Eine Bahn ist 1 m breit, die Kurve ein Halbkreis, und jede Bahn wird an derselben Stelle gemessen. Wie viel länger ist die Kurve auf Bahn 3 als auf Bahn 1?', zh: '跑道宽 1 m，弯道是半圆，每道在相同位置测量。第 3 道的弯道比第 1 道长多少？', en: 'A lane is 1 m wide, the curve is a semicircle, and every lane is measured at the same place. How much longer is the curve in lane 3 than in lane 1?' },
      options: [
        { de: 'etwa 6,28 m', zh: '约 6.28 m', en: 'about 6.28 m' },
        { de: 'etwa 3,14 m', zh: '约 3.14 m', en: 'about 3.14 m' },
        { de: '2 m', zh: '2 m', en: '2 m' }
      ],
      answer: 0,
      explain: { de: 'Zwei Schritte nach außen, je π · 1 m: zusammen 2 · π · 1 m ≈ 6,28 m.', zh: '往外两道，每道 π · 1 m：共 2 · π · 1 m ≈ 6.28 m。', en: 'Two steps outwards, π · 1 m each: together 2 · π · 1 m ≈ 6.28 m.' }
    },
    {
      q: { de: 'Wie weit startet im Labor beim 400-m-Lauf Bahn 6 vor Bahn 4?', zh: '在实验室里，400 米跑时第 6 道比第 4 道靠前多少？', en: 'In the lab, how far does lane 6 start ahead of lane 4 in the 400 m race?' },
      options: [
        { de: 'etwa 15,33 m', zh: '约 15.33 m', en: 'about 15.33 m' },
        { de: 'etwa 7,67 m', zh: '约 7.67 m', en: 'about 7.67 m' },
        { de: 'etwa 38,33 m', zh: '约 38.33 m', en: 'about 38.33 m' }
      ],
      answer: 0,
      explain: { de: 'Zwei Bahnen Unterschied: 2 · 2 · π · 1,22 m ≈ 15,33 m. 38,33 m wäre Bahn 6 gegenüber Bahn 1.', zh: '相差两道：2 · 2 · π · 1.22 m ≈ 15.33 m。38.33 m 是第 6 道相对第 1 道。', en: 'Two lanes apart: 2 · 2 · π · 1.22 m ≈ 15.33 m. 38.33 m would be lane 6 over lane 1.' }
    },
    {
      q: { de: 'Alle Kurvenradien werden um 10 m größer, die Bahnbreite bleibt gleich. Was passiert mit den Vorgaben?', zh: '所有弯道半径都增大 10 m，道宽不变。前伸距离会怎样？', en: 'All curve radii become 10 m larger, the lane width stays the same. What happens to the head starts?' },
      options: [
        { de: 'Sie bleiben gleich.', zh: '保持不变。', en: 'They stay the same.' },
        { de: 'Sie werden größer.', zh: '变大。', en: 'They get larger.' },
        { de: 'Sie werden kleiner.', zh: '变小。', en: 'They get smaller.' }
      ],
      answer: 0,
      explain: { de: 'In V = z · π · b · (k − 1) kommt kein Radius vor.', zh: 'V = z · π · b · (k − 1) 里没有半径。', en: 'There is no radius in V = z · π · b · (k − 1).' }
    }
  ],
  ledger: [
    { v: 36.8, calc: () => 36.8, note: 'radius lane 1' },
    { v: 41.68, calc: () => 36.8 + 1.22 * 4, note: 'radius lane 5' },
    { v: 7.7, calc: () => 2 * Math.PI * 1.22, note: 'lane 2, 400 m, rounded' },
    { v: 7.67, calc: () => 2 * Math.PI * 1.22, note: 'per lane 400 m; also lane 3 at 200 m' },
    { v: 23, calc: () => 2 * Math.PI * 1.22 * 3, note: 'lane 4 at 400 m = lane 7 at 200 m' },
    { v: 30.66, calc: () => 2 * Math.PI * 1.22 * 4, note: 'lane 5, 400 m' },
    { v: 19.16, calc: () => Math.PI * 1.22 * 5, note: 'lane 6, 200 m' },
    { v: 3.83, calc: () => Math.PI * 1.22, note: 'per semicircle' },
    { v: 53.66, calc: () => 2 * Math.PI * 1.22 * 7, note: 'lane 8, 400 m' },
    { v: 7.04, calc: () => 2 * Math.PI * (1.22 + 0.2 - 0.3), note: 'real track, lane 2, 400 m' },
    { v: 16, calc: () => 100 / (2 * Math.PI), note: 'rope height in cm' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 'quiz 1' },
    { v: 3.14, calc: () => Math.PI, note: 'quiz 1 wrong option' },
    { v: 15.33, calc: () => 4 * Math.PI * 1.22, note: 'quiz 2' },
    { v: 38.33, calc: () => 2 * Math.PI * 1.22 * 5, note: 'lane 6 over lane 1' }
  ]
});
