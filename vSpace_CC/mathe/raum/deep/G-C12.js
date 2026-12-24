/* G-C12 · Wissen: Strahlensätze – Schatten unter der Laterne / 截线定理：路灯下的影子 / Intercept theorems */
Lab.deep({
  id: 'G-C12',
  lead: {
    de: 'Wie lang ein Schatten unter einer Laterne ist, kannst du ausrechnen, ohne ihn zu messen. Lichtstrahl und Boden gehen von der Schattenspitze aus, und Person und Mast stehen parallel. Dann sagt der [[strahlensatz|Strahlensatz]]: **Die Längen stehen im selben Verhältnis.**',
    zh: '路灯下的影子有多长，不用量就能算出来。光线和地面从影子末端出发，人和灯柱互相平行。这时[[strahlensatz]]告诉我们：**这些长度成比例。**',
    en: 'You can work out how long a shadow under a street lamp is without measuring it. The light ray and the ground start at the tip of the shadow, and the person and the post are parallel. Then the [[strahlensatz|intercept theorem]] says: **the lengths are in the same ratio.**'
  },
  seen: {
    de: `Im Labor leuchtet eine Laterne in **5 m** Höhe. Zuerst stand ein **1,25 m** großes Kind **3 m** vom Mast entfernt. Der Lichtstrahl, der gerade noch über den Kopf streift, traf **1 m** hinter dem Kind auf den Boden. So lang war der Schatten.

Dann hast du mit dem Regler **Abstand vom Laternenmast (m)** das Kind weiter weggeschoben. Bei **6 m** war der Schatten 2 m lang, bei **9 m** war er 3 m lang.

Danach kam eine **2 m** große Person, wieder 3 m vom Mast. Du hast zuerst vorhergesagt und dann nachgeprüft: Ihr Schatten ist **2 m** lang. Bei 6 m Abstand sind es 4 m.

Die letzte Spalte zählt den ganzen Weg vom Mast bis zur Schattenspitze, also Abstand plus Schatten:

<table><tr><th>Person</th><th>Abstand d</th><th>Schatten s</th><th>d + s</th></tr><tr><td>1,25 m</td><td>3 m</td><td>1 m</td><td>4 m</td></tr><tr><td>1,25 m</td><td>6 m</td><td>2 m</td><td>8 m</td></tr><tr><td>1,25 m</td><td>9 m</td><td>3 m</td><td>12 m</td></tr><tr><td>2 m</td><td>3 m</td><td>2 m</td><td>5 m</td></tr><tr><td>2 m</td><td>6 m</td><td>4 m</td><td>10 m</td></tr></table>

In jeder Zeile ist s geteilt durch d + s beim Kind **1/4** und bei der erwachsenen Person **2/5**. Genauso groß ist der Anteil der Person an der Laternenhöhe: 1,25 m von 5 m sind 1/4, und 2 m von 5 m sind 2/5.`,
    zh: `实验室里，一盏路灯在 **5 m** 高处发光。开始时，一个 **1.25 m** 高的孩子站在离灯柱 **3 m** 处。恰好擦过头顶的光线落在孩子身后 **1 m** 处的地面上。影子就这么长。

接着你拖动滑块**与灯柱的距离（m）**，让孩子走远。**6 m** 时影长 2 m，**9 m** 时影长 3 m。

然后换成一个 **2 m** 高的成人，仍在离灯柱 3 m 处。你先预测，再验证：影子长 **2 m**。距离 6 m 时影长 4 m。

最后一列是从灯柱到影子末端的全部距离，也就是距离加影长：

<table><tr><th>人高</th><th>距离 d</th><th>影长 s</th><th>d + s</th></tr><tr><td>1.25 m</td><td>3 m</td><td>1 m</td><td>4 m</td></tr><tr><td>1.25 m</td><td>6 m</td><td>2 m</td><td>8 m</td></tr><tr><td>1.25 m</td><td>9 m</td><td>3 m</td><td>12 m</td></tr><tr><td>2 m</td><td>3 m</td><td>2 m</td><td>5 m</td></tr><tr><td>2 m</td><td>6 m</td><td>4 m</td><td>10 m</td></tr></table>

每一行里，s 除以 d + s，孩子总是 **1/4**，成人总是 **2/5**。人高占灯高的份额恰好一样：1.25 m 是 5 m 的 1/4，2 m 是 5 m 的 2/5。`,
    en: `In the lab a lamp shines at a height of **5 m**. First a child **1.25 m** tall stood **3 m** from the post. The light ray that just grazes the head reached the ground **1 m** behind the child. That was the length of the shadow.

Then you used the slider **Distance from the lamp post (m)** to move the child away. At **6 m** the shadow was 2 m long, at **9 m** it was 3 m long.

Next came an adult **2 m** tall, again 3 m from the post. You predicted first and then checked: the shadow is **2 m** long. At a distance of 6 m it is 4 m.

The last column is the whole way from the post to the tip of the shadow, that is, distance plus shadow:

<table><tr><th>person</th><th>distance d</th><th>shadow s</th><th>d + s</th></tr><tr><td>1.25 m</td><td>3 m</td><td>1 m</td><td>4 m</td></tr><tr><td>1.25 m</td><td>6 m</td><td>2 m</td><td>8 m</td></tr><tr><td>1.25 m</td><td>9 m</td><td>3 m</td><td>12 m</td></tr><tr><td>2 m</td><td>3 m</td><td>2 m</td><td>5 m</td></tr><tr><td>2 m</td><td>6 m</td><td>4 m</td><td>10 m</td></tr></table>

In every row, s divided by d + s is **1/4** for the child and **2/5** for the adult. The person's share of the lamp height is exactly the same: 1.25 m out of 5 m is 1/4, and 2 m out of 5 m is 2/5.`
  },
  why: {
    de: `Warum sind diese Verhältnisse gleich? Schau auf die Seitenansicht. Dort siehst du **zwei Dreiecke** mit derselben Spitze S, dem Ende des Schattens.

Das **kleine Dreieck** besteht aus der Person, dem Schatten und dem Stück Lichtstrahl vom Kopf bis S. Das **große Dreieck** besteht aus dem Mast, dem ganzen Weg am Boden vom Mast bis S und dem Lichtstrahl von der Lampe bis S.

Vergleiche die Winkel:

<ul><li>Bei S haben beide Dreiecke **denselben** Winkel, denn Boden und Lichtstrahl sind für beide dieselben.</li><li>Person und Mast stehen senkrecht auf dem Boden. Beide haben also dort einen **rechten Winkel**.</li><li>Die Winkelsumme im Dreieck ist 180°. Also stimmt auch der dritte Winkel überein.</li></ul>

Dreiecke mit gleichen Winkeln sind [[aehnlich|ähnlich]]. Das bedeutet: Das große Dreieck ist eine **Vergrößerung** des kleinen. Jede Seite wird mit demselben Faktor k malgenommen. Bei der 2 m großen Person ist der Mast 5 m hoch, also ist k = 5 : 2 = 2,5. Deshalb ist auch der ganze Weg am Boden 2,5-mal so lang wie der Schatten: Bei 2 m Schatten sind das 5 m.

Es ist also Mast = k · Person und ganzer Weg = k · Schatten. Beide Verhältnisse „klein : groß“ sind deshalb 1 : k. Darum gilt: Person : Mast = Schatten : (Abstand + Schatten). Das ist der Beweis in Kurzform.

**Vergleich aus dem Alltag:** Wenn du ein Foto am Bildschirm gleichmäßig größer ziehst, werden alle Strecken um denselben Faktor länger, und die Winkel bleiben. Das große Dreieck ist so ein vergrößertes Bild des kleinen.

Die Rechnung gilt für ein Modell: ebener Boden, Person und Mast genau senkrecht, die Lampe fast ein Punkt. Eine echte Lampe ist ausgedehnt, darum ist der Rand eines echten Schattens etwas unscharf.`,
    zh: `为什么这些比相等？请看侧视图。那里有**两个三角形**，它们有同一个顶点 S，也就是影子的末端。

**小三角形**由人、影子和从头顶到 S 的那段光线组成。**大三角形**由灯柱、地面上从灯柱到 S 的全部距离和从灯到 S 的光线组成。

比较它们的角：

<ul><li>在 S 处，两个三角形的角是**同一个**角，因为地面和光线对两者都一样。</li><li>人和灯柱都垂直于地面，所以两者在地面处都是**直角**。</li><li>三角形内角和是 180°，所以第三个角也相等。</li></ul>

角都相等的三角形是[[aehnlich]]的。这就是说：大三角形是小三角形的**放大**，每条边都乘以同一个倍数 k。对 2 m 高的成人来说，灯柱高 5 m，所以 k = 5 : 2 = 2.5。所以地面上的全部距离也是影长的 2.5 倍：影长 2 m 时就是 5 m。

也就是说：灯高 = k · 人高，全部距离 = k · 影长。所以两个“小 : 大”的比都是 1 : k。因此：人高 : 灯高 = 影长 : （距离 + 影长）。这就是简短的证明。

**生活中的比较：** 在屏幕上把照片按比例拉大时，所有线段都乘以同一个倍数，角度不变。大三角形就像是小三角形放大后的图。

这个计算针对的是一个模型：地面平坦，人和灯柱完全竖直，灯几乎是一个点。真实的灯有一定大小，所以真实影子的边缘有些模糊。`,
    en: `Why are these ratios equal? Look at the side view. There you see **two triangles** with the same vertex S, the end of the shadow.

The **small triangle** is made of the person, the shadow and the piece of light ray from the head to S. The **large triangle** is made of the post, the whole way on the ground from the post to S, and the light ray from the lamp to S.

Compare the angles:

<ul><li>At S both triangles have **the same** angle, because ground and light ray are the same for both.</li><li>Person and post stand at right angles to the ground. So both have a **right angle** there.</li><li>The angles of a triangle add up to 180°. So the third angle agrees as well.</li></ul>

Triangles with equal angles are [[aehnlich|similar]]. This means: the large triangle is an **enlargement** of the small one. Every side is multiplied by the same factor k. For the adult 2 m tall the post is 5 m high, so k = 5 : 2 = 2.5. That is why the whole way on the ground is also 2.5 times as long as the shadow: with a 2 m shadow that is 5 m.

So post = k · person and whole way = k · shadow. Both ratios "small : large" are therefore 1 : k. So: person : post = shadow : (distance + shadow). That is the proof in short.

**Everyday comparison:** when you drag a photo on a screen to make it bigger in proportion, all lengths grow by the same factor and the angles stay. The large triangle is such an enlarged picture of the small one.

The calculation holds for a model: level ground, person and post exactly vertical, the lamp almost a point. A real lamp has some size, so the edge of a real shadow is a little blurred.`
  },
  formula: {
    intro: {
      de: 'Aus dem Verhältnis wird eine Gleichung mit einer Unbekannten, dem Schatten s. Löse sie so auf: über Kreuz malnehmen, alle s auf eine Seite bringen, dann teilen.',
      zh: '由比例得到一个方程，未知数是影长 s。解法：交叉相乘，把含 s 的项移到同一边，再相除。',
      en: 'The ratio becomes an equation with one unknown, the shadow s. Solve it like this: cross-multiply, bring all terms with s to one side, then divide.'
    },
    eq: { de: 'p : H = s : (d + s)    s = p · d / (H − p)', zh: 'p : H = s : (d + s)    s = p · d / (H − p)', en: 'p : H = s : (d + s)    s = p · d / (H − p)' },
    read: {
      de: 'p zu H wie s zu d plus s. Daraus folgt: s gleich p mal d, geteilt durch H minus p.',
      zh: 'p 比 H 等于 s 比 (d + s)。由此得到：s 等于 p 乘以 d，再除以 (H − p)。',
      en: 'p is to H as s is to d plus s. It follows: s equals p times d, divided by H minus p.'
    },
    symbols: [
      ['p', { de: 'Größe der Person in Metern (m)', zh: '人的身高，单位米（m）', en: 'height of the person in metres (m)' }],
      ['H', { de: 'Höhe der Lampe in Metern (m), hier 5 m', zh: '灯的高度，单位米（m），这里是 5 m', en: 'height of the lamp in metres (m), here 5 m' }],
      ['d', { de: 'Abstand der Person vom Mast (m)', zh: '人与灯柱的距离（m）', en: 'distance of the person from the post (m)' }],
      ['s', { de: 'Länge des Schattens (m)', zh: '影长（m）', en: 'length of the shadow (m)' }]
    ],
    example: {
      de: `Erwachsene Person, 6 m vom Mast: 2 : 5 = s : (6 + s).

Über Kreuz: 2 · (6 + s) = 5 · s, also 12 + 2s = 5s. Daraus folgt 3s = 12 und **s = 4 m**.

Mit der fertigen Formel: s = 2 · 6 / (5 − 2) = 4 m. Beim Kind ist H − p = 3,75 m, also s = 1,25 · d / 3,75 = **d / 3**. Bei der erwachsenen Person ist s = **2d / 3**.

Für d = 4 m zeigt das Labor beim Kind 1,33 m, gerundet aus 4/3 m.`,
      zh: `成人，离灯柱 6 m：2 : 5 = s : (6 + s)。

交叉相乘：2 · (6 + s) = 5 · s，即 12 + 2s = 5s。所以 3s = 12，**s = 4 m**。

用现成公式：s = 2 · 6 / (5 − 2) = 4 m。对孩子来说 H − p = 3.75 m，所以 s = 1.25 · d / 3.75 = **d / 3**。成人则是 s = **2d / 3**。

当 d = 4 m 时，实验室里孩子的影长显示为 1.33 m，这是 4/3 m 的近似值。`,
      en: `Adult, 6 m from the post: 2 : 5 = s : (6 + s).

Cross-multiply: 2 · (6 + s) = 5 · s, that is 12 + 2s = 5s. So 3s = 12 and **s = 4 m**.

With the finished formula: s = 2 · 6 / (5 − 2) = 4 m. For the child H − p = 3.75 m, so s = 1.25 · d / 3.75 = **d / 3**. For the adult s = **2d / 3**.

For d = 4 m the lab shows 1.33 m for the child, rounded from 4/3 m.`
    },
    deeper: {
      de: 'Wie schnell wandert die Schattenspitze? Ihr Abstand vom Mast ist d + s. Beim Kind ist das d + d/3 = 4d/3. Geht das Kind 3 m vom Mast weg, rückt die Spitze also um 4 m weiter. Die Spitze ist schneller als das Kind, und zwar immer um denselben Faktor. Allgemein gilt d + s = d · H / (H − p). Je näher p an H kommt, desto kleiner wird H − p und desto länger der Schatten. Ist die Person so groß wie die Lampe, verläuft der Lichtstrahl über den Kopf waagerecht und trifft den Boden gar nicht.',
      zh: '影子末端移动得多快？它到灯柱的距离是 d + s。对孩子来说是 d + d/3 = 4d/3。孩子离灯柱再走远 3 m，影子末端就向外移动 4 m。末端比孩子快，而且总是同一个倍数。一般地，d + s = d · H / (H − p)。p 越接近 H，H − p 越小，影子越长。如果人和灯一样高，擦过头顶的光线是水平的，根本不会落到地面上。',
      en: 'How fast does the tip of the shadow move? Its distance from the post is d + s. For the child that is d + d/3 = 4d/3. If the child walks 3 m further from the post, the tip moves 4 m further. The tip is faster than the child, always by the same factor. In general d + s = d · H / (H − p). The closer p gets to H, the smaller H − p and the longer the shadow. If the person were as tall as the lamp, the ray over the head would be horizontal and would never reach the ground.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Person zu Mast ist wie Schatten zu Abstand.“', zh: '“人高比灯高，等于影长比距离。”', en: '"Person to post is like shadow to distance."' },
      fix: {
        de: 'Das große Dreieck beginnt an der Schattenspitze. Seine Bodenseite ist Abstand **plus** Schatten, nicht nur der Abstand. Beim Kind in 3 m Abstand gilt 1,25 : 5 = 1 : 4, aber Schatten : Abstand = 1 : 3.',
        zh: '大三角形从影子末端开始。它在地面上的边是距离**加**影长，而不只是距离。孩子离灯柱 3 m 时，1.25 : 5 = 1 : 4，但影长 : 距离 = 1 : 3。',
        en: 'The large triangle starts at the tip of the shadow. Its side on the ground is distance **plus** shadow, not just the distance. For the child at 3 m, 1.25 : 5 = 1 : 4, but shadow : distance = 1 : 3.'
      }
    },
    {
      claim: { de: '„Der Schatten ist proportional zur Körpergröße.“', zh: '“影长与身高成正比。”', en: '"The shadow is proportional to body height."' },
      fix: {
        de: 'Am selben Platz (3 m) ist die erwachsene Person 1,6-mal so groß wie das Kind, ihr Schatten aber 2-mal so lang. In der Formel s = p · d / (H − p) steht p auch im Nenner. Proportional ist der Schatten hier zum **Abstand**, nicht zur Größe.',
        zh: '在同一位置（3 m），成人的身高是孩子的 1.6 倍，影子却是 2 倍长。公式 s = p · d / (H − p) 中，p 也出现在分母里。这里影长与**距离**成正比，而不是与身高成正比。',
        en: 'At the same spot (3 m) the adult is 1.6 times as tall as the child, but the shadow is 2 times as long. In the formula s = p · d / (H − p), p is also in the denominator. Here the shadow is proportional to the **distance**, not to the height.'
      }
    },
    {
      claim: { de: '„Der Schatten ist immer ein Drittel des Abstands.“', zh: '“影长总是距离的三分之一。”', en: '"The shadow is always a third of the distance."' },
      fix: {
        de: 'Das gilt nur für das 1,25 m große Kind unter der 5-m-Lampe. Bei der 2 m großen Person sind es zwei Drittel. Eine andere Lampenhöhe ändert die Zahl auch.',
        zh: '这只适用于 5 m 路灯下 1.25 m 高的孩子。2 m 高的人则是三分之二。灯的高度改变，这个数也会变。',
        en: 'That holds only for the child 1.25 m tall under the 5 m lamp. For the person 2 m tall it is two thirds. A different lamp height changes the number too.'
      }
    },
    {
      claim: { de: '„Ich darf irgendwelche Seiten ins Verhältnis setzen.“', zh: '“任意几条边都可以拿来组成比例。”', en: '"I may put any sides into the ratio."' },
      fix: {
        de: 'Nur **entsprechende** Seiten passen zusammen: Person gehört zu Mast, Schatten zum ganzen Weg am Boden. Schreibe auf beiden Seiten in derselben Reihenfolge „klein : groß“.',
        zh: '只有**对应**的边才能配对：人对应灯柱，影子对应地面上的全部距离。等号两边都要按同样的顺序写“小 : 大”。',
        en: 'Only **corresponding** sides belong together: person goes with post, shadow with the whole way on the ground. Write both sides in the same order "small : large".'
      }
    }
  ],
  life: {
    de: `**Baumhöhe mit dem Schatten:** Sonnenstrahlen sind praktisch parallel. Miss auf ebenem Boden zur selben Zeit die Schatten eines senkrechten Stabs und eines gerade gewachsenen Baums, beim Baum von der Mitte des Stamms aus. Ist der Baumschatten 8-mal so lang wie der Stabschatten, dann ist der Baum 8-mal so hoch wie der Stab.

**Schattenspiele:** Hältst du die Hand näher an eine kleine Lampe, wird ihr Schatten an der Wand größer. Lampe und Wand bleiben dabei stehen, nur der Abstand der Hand ändert sich.

**Beamer:** Lässt du den Zoom unverändert, wird das Bild bei doppeltem Abstand zur Leinwand doppelt so breit und doppelt so hoch.

Nicht immer gibt es einen Schatten, den man messen kann, zum Beispiel ohne Sonne. Dann hilft ein Winkel: In der nächsten Lektion **Höhen messen mit dem Tangens** bestimmst du Höhen aus Abstand und Blickwinkel.`,
    zh: `**用影子测树高：** 太阳光线几乎是平行的。在平地上，同一时刻测量一根竖直的木棒和一棵长得笔直的树的影长，树影要从树干中心量起。如果树影是棒影的 8 倍长，那么树就是木棒的 8 倍高。

**手影游戏：** 把手靠近一盏小灯，墙上的影子就变大。灯和墙不动，只有手的位置在变。

**投影仪：** 不改变变焦时，投影仪到幕布的距离加倍，画面的宽和高都加倍。

并不是总有可以测量的影子，比如没有太阳的时候。这时可以借助角度：在下一课**用正切测量高度**中，你将用距离和视角求高度。`,
    en: `**Tree height from a shadow:** the sun's rays are practically parallel. On level ground, measure at the same time the shadows of an upright stick and of a tree that has grown straight, for the tree starting at the middle of the trunk. If the tree's shadow is 8 times as long as the stick's, the tree is 8 times as high as the stick.

**Shadow play:** move your hand closer to a small lamp and its shadow on the wall gets bigger. Lamp and wall stay put, only the position of the hand changes.

**Projector:** if you leave the zoom unchanged, at twice the distance from the screen the picture is twice as wide and twice as high.

There is not always a shadow you can measure, for example without sun. Then an angle helps: in the next lesson, **Measuring heights with the tangent**, you find heights from a distance and a viewing angle.`
  },
  quiz: [
    {
      q: { de: 'Die 2 m große Person steht 9 m vom Mast (Lampe in 5 m Höhe, ebener Boden). Wie lang ist ihr Schatten?', zh: '2 m 高的人站在离灯柱 9 m 处（灯高 5 m，地面平坦）。影子有多长？', en: 'The person 2 m tall stands 9 m from the post (lamp at 5 m, level ground). How long is the shadow?' },
      options: [
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '3,6 m', zh: '3.6 m', en: '3.6 m' },
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '4,5 m', zh: '4.5 m', en: '4.5 m' }
      ],
      answer: 0,
      explain: { de: '2 : 5 = s : (9 + s) ergibt 18 + 2s = 5s, also s = 6 m. 3,6 m entsteht, wenn man nur 2 : 5 = s : 9 rechnet.', zh: '2 : 5 = s : (9 + s)，得 18 + 2s = 5s，所以 s = 6 m。如果只算 2 : 5 = s : 9，就会得到 3.6 m。', en: '2 : 5 = s : (9 + s) gives 18 + 2s = 5s, so s = 6 m. 3.6 m comes from calculating only 2 : 5 = s : 9.' }
    },
    {
      q: { de: 'Der Schatten des 1,25 m großen Kindes ist 1,5 m lang (Lampe in 5 m Höhe, ebener Boden). Wie weit steht es vom Mast entfernt?', zh: '1.25 m 高的孩子影长 1.5 m（灯高 5 m，地面平坦）。孩子离灯柱多远？', en: 'The shadow of the child 1.25 m tall is 1.5 m long (lamp at 5 m, level ground). How far from the post is the child?' },
      options: [
        { de: '4,5 m', zh: '4.5 m', en: '4.5 m' },
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '0,5 m', zh: '0.5 m', en: '0.5 m' },
        { de: '3 m', zh: '3 m', en: '3 m' }
      ],
      answer: 0,
      explain: { de: 'Beim Kind ist s = d / 3, also d = 3 · 1,5 m = 4,5 m. 6 m ist der ganze Weg bis zur Schattenspitze, nicht der Abstand.', zh: '孩子的影长 s = d / 3，所以 d = 3 · 1.5 m = 4.5 m。6 m 是到影子末端的全部距离，不是人与灯柱的距离。', en: 'For the child s = d / 3, so d = 3 · 1.5 m = 4.5 m. 6 m is the whole way to the tip of the shadow, not the distance.' }
    },
    {
      q: { de: 'Eine andere Laterne ist 6 m hoch. Eine 1,5 m große Person steht 9 m vom Mast entfernt auf ebenem Boden. Wie lang ist ihr Schatten?', zh: '另一盏路灯高 6 m。一个 1.5 m 高的人站在离灯柱 9 m 处，地面平坦。影子有多长？', en: 'Another lamp is 6 m high. A person 1.5 m tall stands 9 m from the post on level ground. How long is the shadow?' },
      options: [
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '2,25 m', zh: '2.25 m', en: '2.25 m' },
        { de: '4 m', zh: '4 m', en: '4 m' }
      ],
      answer: 0,
      explain: { de: '1,5 : 6 = s : (9 + s). Also 1,5 · (9 + s) = 6s, das heißt 13,5 = 4,5s und s = 3 m.', zh: '1.5 : 6 = s : (9 + s)。即 1.5 · (9 + s) = 6s，13.5 = 4.5s，s = 3 m。', en: '1.5 : 6 = s : (9 + s). So 1.5 · (9 + s) = 6s, that is 13.5 = 4.5s and s = 3 m.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 1.25 * 3 / 3.75, note: 'child d=3' },
    { v: 2, calc: () => 1.25 * 6 / 3.75, note: 'child d=6' },
    { v: 3, calc: () => 1.25 * 9 / 3.75, note: 'child d=9' },
    { v: 2, calc: () => 2 * 3 / 3, note: 'adult d=3' },
    { v: 4, calc: () => 2 * 6 / 3, note: 'adult d=6' },
    { v: 4, calc: () => 3 + 1, note: 'd+s' },
    { v: 8, calc: () => 6 + 2, note: 'd+s' },
    { v: 12, calc: () => 9 + 3, note: 'd+s' },
    { v: 5, calc: () => 3 + 2, note: 'd+s adult' },
    { v: 10, calc: () => 6 + 4, note: 'd+s adult' },
    { v: 2.5, calc: () => 5 / 2, note: 'factor k' },
    { v: 3.75, calc: () => 5 - 1.25, note: 'H - p child' },
    { v: 1.33, calc: () => 1.25 * 4 / 3.75, approx: true, note: 'child d=4' },
    { v: 1.6, calc: () => 2 / 1.25, note: 'height factor' },
    { v: 6, calc: () => 2 * 9 / 3, note: 'quiz 1' },
    { v: 3.6, calc: () => 2 / 5 * 9, note: 'quiz 1 wrong' },
    { v: 18, calc: () => 2 * 9, note: 'quiz 1' },
    { v: 4.5, calc: () => 3 * 1.5, note: 'quiz 2' },
    { v: 6, calc: () => 4.5 + 1.5, note: 'quiz 2: d+s' },
    { v: 3, calc: () => 1.5 * 9 / 4.5, note: 'quiz 3' },
    { v: 13.5, calc: () => 1.5 * 9, note: 'quiz 3' },
    { v: 4.5, calc: () => 6 - 1.5, note: 'quiz 3: H - p' }
  ]
});
