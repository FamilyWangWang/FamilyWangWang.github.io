/* G-C24 · Wissen: Kathetensatz und Höhensatz / 直角三角形的射影定理 / Leg theorem and altitude theorem */
Lab.deep({
  id: 'G-C24',
  lead: {
    de: 'In einem rechtwinkligen Dreieck zerlegt die Höhe auf die [[hypotenuse]] diese in zwei Abschnitte p und q. Aus ihnen erhält man die Quadrate über den [[kathete|Katheten]] und über der Höhe: **a² = c · p**, **b² = c · q** und **h² = p · q**. So lassen sich aus zwei Längen weitere berechnen.',
    zh: '在直角三角形中，[[hypotenuse]]上的高把斜边分成 p 和 q 两段。用这两段可以得到[[kathete]]和高上的正方形面积：**a² = c · p**、**b² = c · q**、**h² = p · q**。这样，知道两个长度就能算出其他长度。',
    en: 'In a right triangle the height to the [[hypotenuse]] splits it into two segments p and q. They give the squares on the [[kathete|legs]] and on the height: **a² = c · p**, **b² = c · q** and **h² = p · q**. So from two lengths you can work out others.'
  },
  seen: {
    de: `Im Labor liegt ein rechtwinkliges Dreieck ABC mit dem rechten Winkel bei C. Die Hypotenuse AB ist c = 10 cm lang. Die gestrichelte Höhe h teilt sie in **p** (auf der Seite von B) und **q** = 10 cm − p (auf der Seite von A). Mit dem Regler **Abschnitt p** verschiebst du den Punkt C.

Beim **Kathetensatz** siehst du zwei blaue Flächen: das Quadrat über der Kathete a und ein Rechteck unter der Hypotenuse, p breit und 10 cm hoch. Zuerst stand p auf 4 cm: beide Flächen haben 40 cm². Dann hast du für p = 6 cm vorhergesagt, wie groß a² ist. Es sind 60 cm², denn 10 cm · 6 cm = 60 cm².

Danach solltest du a² = 70 cm² einstellen. Du hast bei p = 2 cm mit 20 cm² begonnen und den Regler bis p = 7 cm geschoben. Die Kathete ist dann a = √70 cm ≈ 8,4 cm lang.

Beim **Höhensatz** sind es zwei grüne Flächen: das Quadrat über der Höhe und ein Rechteck mit den Seiten p und q. Du hast die größte Höhe gesucht:

<table><tr><th>p</th><th>q</th><th>h² = p · q</th></tr><tr><td>2 cm</td><td>8 cm</td><td>16 cm²</td></tr><tr><td>4 cm</td><td>6 cm</td><td>24 cm²</td></tr><tr><td>5 cm</td><td>5 cm</td><td>25 cm²</td></tr><tr><td>8 cm</td><td>2 cm</td><td>16 cm²</td></tr></table>

Am höchsten liegt C bei p = q = 5 cm: h = 5 cm.

Die Anzeige rechnet die Flächen aus den Formeln aus. Sie zeigt also, **was** die Sätze behaupten. **Warum** das für jedes rechtwinklige Dreieck stimmt, muss man begründen.`,
    zh: `实验室里有一个直角三角形 ABC，直角在 C。斜边 AB 的长度 c = 10 cm。虚线画出的高 h 把它分成 **p**（靠近 B）和 **q** = 10 cm − p（靠近 A）。用滑块**射影 p** 可以移动点 C。

在**射影定理（直角边）**中，你看到两块蓝色面积：直角边 a 上的正方形，以及斜边下方宽为 p、高为 10 cm 的长方形。一开始 p = 4 cm：两块面积都是 40 cm²。然后你预测 p = 6 cm 时 a² 有多大。答案是 60 cm²，因为 10 cm · 6 cm = 60 cm²。

接下来要把 a² 调成 70 cm²。你从 p = 2 cm（20 cm²）开始，把滑块推到 p = 7 cm。这时直角边 a = √70 cm ≈ 8.4 cm。

在**射影定理（高）**中，是两块绿色面积：高上的正方形，以及边长为 p 和 q 的长方形。你寻找了最大的高：

<table><tr><th>p</th><th>q</th><th>h² = p · q</th></tr><tr><td>2 cm</td><td>8 cm</td><td>16 cm²</td></tr><tr><td>4 cm</td><td>6 cm</td><td>24 cm²</td></tr><tr><td>5 cm</td><td>5 cm</td><td>25 cm²</td></tr><tr><td>8 cm</td><td>2 cm</td><td>16 cm²</td></tr></table>

当 p = q = 5 cm 时，C 的位置最高：h = 5 cm。

读数中的面积是按公式算出来的。所以它显示的是定理**说了什么**。至于**为什么**对每个直角三角形都成立，还需要论证。`,
    en: `In the lab there is a right triangle ABC with the right angle at C. The hypotenuse AB has length c = 10 cm. The dashed height h splits it into **p** (on the side of B) and **q** = 10 cm − p (on the side of A). With the slider **Segment p** you move the point C.

With the **leg theorem** you see two blue areas: the square on leg a and a rectangle below the hypotenuse, p wide and 10 cm high. At first p was 4 cm: both areas are 40 cm². Then you predicted a² for p = 6 cm. It is 60 cm², because 10 cm · 6 cm = 60 cm².

Next you had to set a² to 70 cm². You started at p = 2 cm with 20 cm² and moved the slider to p = 7 cm. The leg is then a = √70 cm ≈ 8.4 cm long.

With the **altitude theorem** there are two green areas: the square on the height and a rectangle with sides p and q. You looked for the greatest height:

<table><tr><th>p</th><th>q</th><th>h² = p · q</th></tr><tr><td>2 cm</td><td>8 cm</td><td>16 cm²</td></tr><tr><td>4 cm</td><td>6 cm</td><td>24 cm²</td></tr><tr><td>5 cm</td><td>5 cm</td><td>25 cm²</td></tr><tr><td>8 cm</td><td>2 cm</td><td>16 cm²</td></tr></table>

C is highest at p = q = 5 cm: h = 5 cm.

The readout calculates the areas from the formulas. So it shows **what** the theorems claim. **Why** this is true for every right triangle still needs a reason.`
  },
  why: {
    de: `Der Schlüssel sind **ähnliche Dreiecke**. Zwei Dreiecke sind [[aehnlich|ähnlich]], wenn sie in den Winkeln übereinstimmen. Dann ist das eine eine Vergrößerung des anderen (vielleicht gedreht oder gespiegelt), und entsprechende Seiten stehen im gleichen Verhältnis. Das ist wie bei einem Foto in zwei Größen: Die Form bleibt, alle Längen werden mit derselben Zahl vervielfacht.

Die Höhe zerschneidet das große Dreieck ABC in zwei kleine: CHB und AHC. Dabei ist H der Fußpunkt der Höhe auf der Hypotenuse.

**Kathetensatz.** Das kleine Dreieck CHB hat einen rechten Winkel bei H und bei B denselben Winkel wie das große Dreieck. Dann stimmt auch der dritte Winkel überein, denn die Winkelsumme ist 180°. Also ist CHB ähnlich zu ABC. Vergleiche nun bei beiden die Kathete am Winkel bei B mit der Hypotenuse: Im kleinen Dreieck ist das p zu a, im großen a zu c. Also gilt p / a = a / c. Multipliziert man mit a und mit c, folgt **a² = c · p**. Mit dem Dreieck AHC bekommt man genauso **b² = c · q**.

**Höhensatz.** Der Winkel bei A ist im großen Dreieck 90° minus der Winkel bei B. Im kleinen Dreieck CHB ist der Winkel bei C ebenfalls 90° minus der Winkel bei B. Deshalb sind auch AHC und CHB zueinander ähnlich. Nenne die Größe des Winkels bei A α. Teile in beiden Dreiecken die Kathete, die am Winkel α anliegt, durch die Kathete gegenüber von α: q / h = h / p. Daraus folgt **h² = p · q**.

**Der Satz des Pythagoras fällt nebenbei ab.** Addiert man die beiden Kathetensätze, erhält man a² + b² = c · p + c · q = c · (p + q) = c². Anschaulich: Das Quadrat über der Hypotenuse wird durch die verlängerte Höhe in zwei Rechtecke zerlegt. Jedes ist so groß wie das Quadrat über der Kathete auf derselben Seite.`,
    zh: `关键是**相似三角形**。如果两个三角形的对应角相等，它们就[[aehnlich]]。这时一个是另一个的放大（可能还经过旋转或翻转），对应边的比相同。就像同一张照片印成两种尺寸：形状不变，所有长度都乘以同一个数。

高把大三角形 ABC 切成两个小三角形：CHB 和 AHC。其中 H 是斜边上高的垂足。

**射影定理（直角边）。** 小三角形 CHB 在 H 处是直角，在 B 处的角和大三角形相同。由于内角和是 180°，第三个角也相等。所以 CHB 与 ABC 相似。现在比较两个三角形中 B 角的邻直角边与斜边：小三角形里是 p 比 a，大三角形里是 a 比 c。所以 p / a = a / c。两边乘以 a 和 c，就得到 **a² = c · p**。用三角形 AHC 同样可得 **b² = c · q**。

**射影定理（高）。** 在大三角形中，A 处的角等于 90° 减去 B 处的角。在小三角形 CHB 中，C 处的角也等于 90° 减去 B 处的角。所以 AHC 和 CHB 也相似。把 A 处角的大小记作 α。在两个三角形中，都用 α 角的邻直角边除以它的对直角边：q / h = h / p。由此得到 **h² = p · q**。

**勾股定理也顺便得到了。** 把两个直角边射影定理相加：a² + b² = c · p + c · q = c · (p + q) = c²。从图形上看：高的延长线把斜边上的正方形分成两个长方形，每个长方形的面积等于同一侧直角边上的正方形。`,
    en: `The key is **similar triangles**. Two triangles are [[aehnlich|similar]] if they have the same angles. Then one is an enlargement of the other (perhaps rotated or flipped), and corresponding sides are in the same ratio. It is like a photo printed in two sizes: the shape stays, all lengths are multiplied by the same number.

The height cuts the big triangle ABC into two small ones: CHB and AHC. Here H is the foot of the height on the hypotenuse.

**Leg theorem.** The small triangle CHB has a right angle at H and at B the same angle as the big triangle. Then the third angle matches too, because the angle sum is 180°. So CHB is similar to ABC. Now compare in both the leg next to the angle at B with the hypotenuse: in the small triangle that is p to a, in the big one a to c. So p / a = a / c. Multiplying by a and by c gives **a² = c · p**. The triangle AHC gives **b² = c · q** in the same way.

**Altitude theorem.** In the big triangle the angle at A is 90° minus the angle at B. In the small triangle CHB the angle at C is also 90° minus the angle at B. So AHC and CHB are similar to each other. Call the size of the angle at A α. In both triangles divide the leg next to the angle α by the leg opposite it: q / h = h / p. This gives **h² = p · q**.

**Pythagoras’ theorem comes for free.** Adding the two leg theorems gives a² + b² = c · p + c · q = c · (p + q) = c². In a picture: the extended height cuts the square on the hypotenuse into two rectangles. Each is as large as the square on the leg on the same side.`
  },
  formula: {
    intro: {
      de: 'Alle drei Sätze gelten nur im **rechtwinkligen** Dreieck mit der Höhe auf die Hypotenuse. Zu jeder Kathete gehört der Abschnitt, der an ihr anliegt.',
      zh: '这三个定理只在**直角**三角形中成立，而且高是斜边上的高。每条直角边对应与它相邻的那一段射影。',
      en: 'All three theorems hold only in a **right** triangle with the height to the hypotenuse. Each leg goes with the segment next to it.'
    },
    eq: 'a² = c · p    b² = c · q    h² = p · q',
    read: {
      de: 'a Quadrat gleich c mal p; b Quadrat gleich c mal q; h Quadrat gleich p mal q.',
      zh: 'a 的平方等于 c 乘 p；b 的平方等于 c 乘 q；h 的平方等于 p 乘 q。',
      en: 'a squared equals c times p; b squared equals c times q; h squared equals p times q.'
    },
    symbols: [
      ['a, b', { de: 'Katheten in cm (a = BC, b = AC)', zh: '两条直角边，单位 cm（a = BC，b = AC）', en: 'legs in cm (a = BC, b = AC)' }],
      ['c', { de: 'Hypotenuse in cm, c = p + q', zh: '斜边，单位 cm，c = p + q', en: 'hypotenuse in cm, c = p + q' }],
      ['p, q', { de: 'Hypotenusenabschnitte in cm: p an der Seite a, q an der Seite b', zh: '斜边上的两段射影，单位 cm：p 与 a 相邻，q 与 b 相邻', en: 'hypotenuse segments in cm: p next to side a, q next to side b' }],
      ['h', { de: 'Höhe auf die Hypotenuse in cm', zh: '斜边上的高，单位 cm', en: 'height to the hypotenuse in cm' }]
    ],
    example: {
      de: `Nimm die Einstellung aus der Aufgabe: c = 10 cm, p = 7 cm, also q = 3 cm.

a² = 10 cm · 7 cm = 70 cm², also a ≈ 8,4 cm.

b² = 10 cm · 3 cm = 30 cm², also b ≈ 5,5 cm.

h² = 7 cm · 3 cm = 21 cm², also h ≈ 4,6 cm.

Probe mit Pythagoras: 70 cm² + 30 cm² = 100 cm² = c². Die Länge ist jeweils die [[quadratwurzel]] aus der Fläche.`,
      zh: `取任务中的设置：c = 10 cm，p = 7 cm，所以 q = 3 cm。

a² = 10 cm · 7 cm = 70 cm²，所以 a ≈ 8.4 cm。

b² = 10 cm · 3 cm = 30 cm²，所以 b ≈ 5.5 cm。

h² = 7 cm · 3 cm = 21 cm²，所以 h ≈ 4.6 cm。

用勾股定理检验：70 cm² + 30 cm² = 100 cm² = c²。每个长度都是相应面积的[[quadratwurzel]]。`,
      en: `Take the setting from the task: c = 10 cm, p = 7 cm, so q = 3 cm.

a² = 10 cm · 7 cm = 70 cm², so a ≈ 8.4 cm.

b² = 10 cm · 3 cm = 30 cm², so b ≈ 5.5 cm.

h² = 7 cm · 3 cm = 21 cm², so h ≈ 4.6 cm.

Check with Pythagoras: 70 cm² + 30 cm² = 100 cm² = c². Each length is the [[quadratwurzel]] of the area.`
    },
    deeper: {
      de: 'Warum ist h bei p = q am größten? Mit c = 10 cm (alle Längen in cm) ist h² = p · (10 − p) = 25 − (p − 5)². Von 25 wird immer ein Quadrat abgezogen, und das ist nie negativ. Am größten ist h² also, wenn p = 5 ist. Geometrisch: C liegt wegen des rechten Winkels nach der Umkehrung des Satzes des Thales auf dem Halbkreis über AB mit dem Radius 5 cm (im Labor nicht gezeichnet). Höher als der Radius kann C nicht liegen.',
      zh: '为什么 p = q 时 h 最大？当 c = 10 cm（长度单位都用 cm）时，h² = p · (10 − p) = 25 − (p − 5)²。从 25 中减去的总是一个平方数，它不会是负数。所以当 p = 5 时 h² 最大。从几何上看：因为 C 处是直角，根据泰勒斯定理的逆定理，C 在以 AB 为直径、半径为 5 cm 的半圆上（实验室里没有画出这个半圆），C 不可能高过半径。',
      en: 'Why is h greatest when p = q? With c = 10 cm (all lengths in cm), h² = p · (10 − p) = 25 − (p − 5)². A square is always subtracted from 25, and a square is never negative. So h² is greatest when p = 5. Geometrically: because of the right angle, the converse of Thales’ theorem says that C lies on the semicircle over AB with radius 5 cm (not drawn in the lab). C cannot be higher than the radius.'
    }
  },
  mistakes: [
    {
      claim: { de: '„a² = c · q, egal welchen Abschnitt ich nehme.“', zh: '“a² = c · q，取哪一段射影都一样。”', en: '"a² = c · q, it does not matter which segment I take."' },
      fix: {
        de: 'Zur Kathete a gehört der Abschnitt, der an ihr anliegt, also p am Punkt B. Bei p = 7 cm ist a² = 70 cm² und nicht 30 cm². Die 30 cm² gehören zu b².',
        zh: '直角边 a 对应与它相邻的那一段，即点 B 处的 p。当 p = 7 cm 时，a² = 70 cm²，而不是 30 cm²。30 cm² 是 b²。',
        en: 'Leg a goes with the segment next to it, that is p at point B. For p = 7 cm, a² = 70 cm², not 30 cm². The 30 cm² belong to b².'
      }
    },
    {
      claim: { de: '„Die Höhe ist h = p · q.“', zh: '“高就是 h = p · q。”', en: '"The height is h = p · q."' },
      fix: {
        de: 'p · q ist eine Fläche, nämlich h². Für die Länge muss man noch die Wurzel ziehen: Bei p = 4 cm und q = 6 cm ist h² = 24 cm², also h ≈ 4,9 cm und nicht 24 cm.',
        zh: 'p · q 是一个面积，等于 h²。要得到长度还需开平方：当 p = 4 cm、q = 6 cm 时，h² = 24 cm²，所以 h ≈ 4.9 cm，而不是 24 cm。',
        en: 'p · q is an area, namely h². To get the length you still have to take the root: for p = 4 cm and q = 6 cm, h² = 24 cm², so h ≈ 4.9 cm, not 24 cm.'
      }
    },
    {
      claim: { de: '„Die Sätze gelten in jedem Dreieck.“', zh: '“这些定理对任何三角形都成立。”', en: '"The theorems hold in every triangle."' },
      fix: {
        de: 'Sie brauchen den rechten Winkel bei C. Im gleichseitigen Dreieck mit c = 10 cm ist zum Beispiel p = 5 cm, aber a² = 100 cm² und c · p = 50 cm². Ohne rechten Winkel sind die kleinen Dreiecke nicht ähnlich zum großen.',
        zh: '它们要求 C 处是直角。例如在 c = 10 cm 的等边三角形中，p = 5 cm，但 a² = 100 cm²，而 c · p = 50 cm²。没有直角，小三角形就和大三角形不相似。',
        en: 'They need the right angle at C. For example, in an equilateral triangle with c = 10 cm, p = 5 cm, but a² = 100 cm² and c · p = 50 cm². Without the right angle the small triangles are not similar to the big one.'
      }
    },
    {
      claim: { de: '„Je größer p ist, desto höher ist das Dreieck.“', zh: '“p 越大，三角形就越高。”', en: '"The bigger p is, the taller the triangle."' },
      fix: {
        de: 'Nur bis p = 5 cm. Danach wird q so klein, dass h wieder abnimmt: Bei p = 8 cm ist h² = 16 cm², genau wie bei p = 2 cm. Die Kathete a wird dagegen mit p immer länger.',
        zh: '只到 p = 5 cm 为止。再往后 q 变得很小，h 又减小：p = 8 cm 时 h² = 16 cm²，和 p = 2 cm 时一样。而直角边 a 随 p 增大一直变长。',
        en: 'Only up to p = 5 cm. After that q gets so small that h decreases again: at p = 8 cm, h² = 16 cm², just as at p = 2 cm. Leg a, however, keeps getting longer as p grows.'
      }
    }
  ],
  life: {
    de: `**Ein Dach:** Stell dir einen Dachgiebel vor, der oben am First einen rechten Winkel hat und unten 10 m breit ist. Liegt der First 3,6 m vom linken Rand entfernt (waagerecht gemessen), dann ist die Höhe h² = 3,6 m · 6,4 m = 23,04 m², also h = 4,8 m. Die kürzere Dachschräge ist a² = 10 m · 3,6 m = 36 m², also a = 6 m lang, die längere 8 m.

**Konstruieren mit Zirkel und Lineal:** Der Höhensatz verwandelt ein Rechteck in ein gleich großes Quadrat. Man legt p und q hintereinander, zeichnet den Halbkreis über der ganzen Strecke und errichtet an der Nahtstelle die Senkrechte bis zum Kreis. Sie ist die Seite des Quadrats. Mit p = 1 cm und q = 2 cm erhält man so eine Strecke der Länge √2 cm.

**Weiter geht es** in der nächsten Lektion „Zylinder: Oberfläche und Volumen“: Dort kommen zu den ebenen Flächen die Körper dazu.`,
    zh: `**屋顶：** 想象一面山墙，屋脊处是直角，底部宽 10 m。如果屋脊到左边缘的水平距离是 3.6 m，那么高满足 h² = 3.6 m · 6.4 m = 23.04 m²，所以 h = 4.8 m。较短的屋面斜边满足 a² = 10 m · 3.6 m = 36 m²，即 a = 6 m，较长的一边是 8 m。

**用圆规和直尺作图：** 射影定理（高）可以把一个长方形变成面积相等的正方形。把 p 和 q 首尾相接，以整条线段为直径画半圆，在连接点处作垂线直到与圆相交。这段垂线就是正方形的边长。取 p = 1 cm、q = 2 cm，就得到长为 √2 cm 的线段。

**接下来**的一课是“圆柱：表面积和体积”：从平面图形的面积走向立体图形。`,
    en: `**A roof:** imagine a gable that has a right angle at the ridge and is 10 m wide at the bottom. If the ridge is 3.6 m from the left edge (measured horizontally), the height satisfies h² = 3.6 m · 6.4 m = 23.04 m², so h = 4.8 m. The shorter roof slope satisfies a² = 10 m · 3.6 m = 36 m², so a = 6 m; the longer one is 8 m.

**Constructing with compass and ruler:** the altitude theorem turns a rectangle into a square of the same area. Put p and q end to end, draw the semicircle over the whole segment and raise the perpendicular at the joint up to the circle. It is the side of the square. With p = 1 cm and q = 2 cm you get a segment of length √2 cm.

**Next** comes the lesson “Cylinders: surface and volume”: there we move from flat areas to solids.`
  },
  quiz: [
    {
      q: { de: 'In einem rechtwinkligen Dreieck ist die Hypotenuse c = 20 cm und der Abschnitt p (an der Kathete a) 5 cm. Wie lang ist a?', zh: '一个直角三角形的斜边 c = 20 cm，与直角边 a 相邻的射影 p = 5 cm。a 有多长？', en: 'In a right triangle the hypotenuse is c = 20 cm and the segment p (next to leg a) is 5 cm. How long is a?' },
      options: [
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '100 cm', zh: '100 cm', en: '100 cm' },
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '25 cm', zh: '25 cm', en: '25 cm' }
      ],
      answer: 0,
      explain: { de: 'a² = c · p = 20 cm · 5 cm = 100 cm², also a = 10 cm.', zh: 'a² = c · p = 20 cm · 5 cm = 100 cm²，所以 a = 10 cm。', en: 'a² = c · p = 20 cm · 5 cm = 100 cm², so a = 10 cm.' }
    },
    {
      q: { de: 'In einem rechtwinkligen Dreieck ist die Höhe auf die Hypotenuse h = 6 cm und p = 3 cm. Wie lang ist q?', zh: '一个直角三角形斜边上的高 h = 6 cm，p = 3 cm。q 有多长？', en: 'In a right triangle the height to the hypotenuse is h = 6 cm and p = 3 cm. How long is q?' },
      options: [
        { de: '12 cm', zh: '12 cm', en: '12 cm' },
        { de: '2 cm', zh: '2 cm', en: '2 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '18 cm', zh: '18 cm', en: '18 cm' }
      ],
      answer: 0,
      explain: { de: 'h² = p · q, also 36 cm² = 3 cm · q und q = 12 cm.', zh: 'h² = p · q，即 36 cm² = 3 cm · q，所以 q = 12 cm。', en: 'h² = p · q, so 36 cm² = 3 cm · q and q = 12 cm.' }
    },
    {
      q: { de: 'Im Dreieck ABC mit rechtem Winkel bei C ist H der Fußpunkt der Höhe auf c und p = HB. Warum gilt p / a = a / c?', zh: '三角形 ABC 的直角在 C，H 是 c 上的高的垂足，p = HB。为什么 p / a = a / c 成立？', en: 'In triangle ABC with a right angle at C, H is the foot of the height on c and p = HB. Why is p / a = a / c?' },
      options: [
        { de: 'Weil das Dreieck CHB ähnlich zum Dreieck ABC ist.', zh: '因为三角形 CHB 与三角形 ABC 相似。', en: 'Because triangle CHB is similar to triangle ABC.' },
        { de: 'Weil die beiden Dreiecke gleich groß sind.', zh: '因为这两个三角形一样大。', en: 'Because the two triangles are the same size.' },
        { de: 'Weil die Höhe die Hypotenuse immer halbiert.', zh: '因为高总是平分斜边。', en: 'Because the height always bisects the hypotenuse.' }
      ],
      answer: 0,
      explain: { de: 'Beide haben einen rechten Winkel und denselben Winkel bei B. Sie sind ähnlich, aber nicht gleich groß. Die Höhe halbiert die Hypotenuse nur, wenn a = b ist.', zh: '两者都有一个直角，B 处的角也相同。它们相似，但大小不同。只有当 a = b 时，高才平分斜边。', en: 'Both have a right angle and the same angle at B. They are similar, but not the same size. The height bisects the hypotenuse only if a = b.' }
    }
  ],
  ledger: [
    { v: 40, calc: () => 10 * 4, note: 'a² at p = 4' },
    { v: 60, calc: () => 10 * 6, note: 'a² at p = 6' },
    { v: 20, calc: () => 10 * 2, note: 'a² at p = 2' },
    { v: 70, calc: () => 10 * 7, note: 'a² at p = 7' },
    { v: 8.4, calc: () => Math.sqrt(70), note: 'a at p = 7' },
    { v: 16, calc: () => 2 * 8, note: 'h² at p = 2 and p = 8' },
    { v: 24, calc: () => 4 * 6, note: 'h² at p = 4' },
    { v: 25, calc: () => 5 * 5, note: 'h² at p = 5' },
    { v: 5, calc: () => Math.sqrt(25), note: 'h max' },
    { v: 30, calc: () => 10 * 3, note: 'b² at p = 7' },
    { v: 5.5, calc: () => Math.sqrt(30), note: 'b at p = 7' },
    { v: 21, calc: () => 7 * 3, note: 'h² at p = 7' },
    { v: 4.6, calc: () => Math.sqrt(21), note: 'h at p = 7' },
    { v: 100, calc: () => 70 + 30, note: 'Pythagoras check; also 10²' },
    { v: 4.9, calc: () => Math.sqrt(24), note: 'h at p = 4' },
    { v: 50, calc: () => 10 * 5, note: 'equilateral counterexample c·p' },
    { v: 23.04, calc: () => 3.6 * 6.4, note: 'roof h²' },
    { v: 4.8, calc: () => Math.sqrt(3.6 * 6.4), note: 'roof h' },
    { v: 6.4, calc: () => 10 - 3.6, note: 'roof q' },
    { v: 36, calc: () => 10 * 3.6, note: 'roof a²' },
    { v: 6, calc: () => Math.sqrt(36), note: 'roof a' },
    { v: 8, calc: () => Math.sqrt(10 * 6.4), note: 'roof b' },
    { v: 10, calc: () => Math.sqrt(20 * 5), note: 'quiz 1' },
    { v: 12, calc: () => 36 / 3, note: 'quiz 2' }
  ]
});
