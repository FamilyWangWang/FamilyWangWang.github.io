/* I-C07 · Wissen: Geometrie auf der Kugel / 球面上的几何 / Geometry on the sphere */
Lab.deep({
  id: 'I-C07',
  lead: {
    de: 'Auf der Kugel gelten andere Regeln als im Heft. Die kürzesten Wege sind Bögen von [[grosskreis|Großkreisen]], und die [[winkelsumme]] eines Dreiecks aus solchen Bögen ist **immer größer als 180°**. Wie viel größer, verrät, wie groß das Dreieck ist.',
    zh: '球面上的规则和作业本上的不一样。最短的路是[[grosskreis]]上的弧，由这样的弧组成的三角形，[[winkelsumme]]**总是大于 180°**。大出多少，就说明三角形有多大。',
    en: 'On a sphere the rules differ from those in your exercise book. The shortest paths are arcs of [[grosskreis|great circles]], and the [[winkelsumme]] of a triangle made of such arcs is **always larger than 180°**. How much larger tells you how big the triangle is.'
  },
  seen: {
    de: `Du hast einen Globus mit einem orangefarbenen Dreieck gesehen. Eine Ecke lag am Nordpol, die drei Seiten waren gleich lange Bögen von Großkreisen. Die Seitenlänge a ist als Winkel am Kugelmittelpunkt angegeben. Zuerst hast du vermutet, wie groß die Winkelsumme beim Dreieck mit a = 90° ist. Danach hat die Anzeige die Winkel verraten, und du hast a verändert.

<table><tr><th>Seite a</th><th>jeder Winkel</th><th>Winkelsumme</th><th>Überschuss</th><th>Anteil der Kugel</th></tr><tr><td>10°</td><td>60,3°</td><td>180,8°</td><td>0,8°</td><td>0,11 %</td></tr><tr><td>40°</td><td>64,3°</td><td>192,9°</td><td>12,9°</td><td>1,8 %</td></tr><tr><td>60°</td><td>70,5°</td><td>211,6°</td><td>31,6°</td><td>4,4 %</td></tr><tr><td>90°</td><td>90,0°</td><td>270,0°</td><td>90,0°</td><td>12,5 %</td></tr></table>

Neben dem Globus zeigte ein Bild zum Vergleich ein ebenes Dreieck mit dreimal 60° und daneben das Kugeldreieck mit nach außen gewölbten Seiten.

In der Ansicht **Flugroute** lagen zwei Orte auf 50° Nord, 120° Länge auseinander. Entlang des Breitenkreises (orange) sind es 8 577 km. Mit **Großkreis zeigen** erschien ein blauer Bogen, der nach Norden ausholt: nur 7 523 km. Bei 180° Längenunterschied führte er genau über den Nordpol: 8 896 km statt 12 865 km.`,
    zh: `你看到了一个带橙色三角形的地球仪。三角形的一个顶点在北极，三条边一样长，都是大圆上的弧。边长 a 用球心角来表示。你先猜了 a = 90° 的三角形内角和是多少，然后读数显示出角度，你又改变了 a。

<table><tr><th>边长 a</th><th>每个角</th><th>内角和</th><th>超出量</th><th>占球面的比例</th></tr><tr><td>10°</td><td>60.3°</td><td>180.8°</td><td>0.8°</td><td>0.11 %</td></tr><tr><td>40°</td><td>64.3°</td><td>192.9°</td><td>12.9°</td><td>1.8 %</td></tr><tr><td>60°</td><td>70.5°</td><td>211.6°</td><td>31.6°</td><td>4.4 %</td></tr><tr><td>90°</td><td>90.0°</td><td>270.0°</td><td>90.0°</td><td>12.5 %</td></tr></table>

地球仪旁边有一幅对比图：一个三个角都是 60° 的平面三角形，旁边是边向外鼓起的球面三角形。

在**航线**视图中，两个地点都在北纬 50°，经度相差 120°。沿纬线（橙色）是 8 577 km。打开**显示大圆**后，出现一条向北绕出去的蓝色弧线：只有 7 523 km。当经度差为 180° 时，它正好经过北极：8 896 km，而沿纬线是 12 865 km。`,
    en: `You saw a globe with an orange triangle. One corner was at the North Pole, and the three sides were equally long arcs of great circles. The side length a is given as an angle at the centre of the sphere. First you guessed the angle sum of the triangle with a = 90°. Then the readout revealed the angles, and you changed a.

<table><tr><th>Side a</th><th>each angle</th><th>angle sum</th><th>excess</th><th>share of the sphere</th></tr><tr><td>10°</td><td>60.3°</td><td>180.8°</td><td>0.8°</td><td>0.11 %</td></tr><tr><td>40°</td><td>64.3°</td><td>192.9°</td><td>12.9°</td><td>1.8 %</td></tr><tr><td>60°</td><td>70.5°</td><td>211.6°</td><td>31.6°</td><td>4.4 %</td></tr><tr><td>90°</td><td>90.0°</td><td>270.0°</td><td>90.0°</td><td>12.5 %</td></tr></table>

Next to the globe a picture compared a flat triangle with three angles of 60° with the spherical triangle, drawn with sides bulging outwards.

In the **flight route** view two places lay at 50° North, 120° of longitude apart. Along the parallel (orange) it is 8,577 km. With **Show the great circle** a blue arc appeared that swings north: only 7,523 km. At 180° difference in longitude it ran right over the North Pole: 8,896 km instead of 12,865 km.`
  },
  why: {
    de: `**Was ist auf der Kugel „gerade“?** Eine Ameise, die auf der Kugel läuft und weder nach links noch nach rechts abbiegt, läuft auf einem Großkreis. Der Mittelpunkt dieses Kreises ist der Kugelmittelpunkt. Ein Kreis auf der Kugel mit einem anderen Mittelpunkt ist kleiner, und wer ihm folgt, muss ständig zur Seite lenken.

**Warum ist der Großkreisbogen kürzer?** Stell dir zwei Punkte A und B vor und verschiedene Kreisbögen, die sie verbinden. Die Strecke von A nach B quer durch die Kugel ist für alle gleich. Je größer der Radius eines Kreises ist, desto flacher ist sein Bogen über dieser Strecke, und desto weniger Umweg macht er (verglichen wird immer der kürzere Teil des Kreises). Den größten Radius, den es auf der Kugel gibt, hat der Großkreis: den Kugelradius. Beim Breitenkreis 50° Nord ist der Radius nur etwa 4 095 km statt 6 371 km. Deshalb verliert er. Dass auch keine andere gekrümmte Linie kürzer ist, lässt sich mit höherer Mathematik beweisen.

**Warum ist die Winkelsumme größer als 180°?** Das zeigt ein schöner Beweis mit **Kugelzweiecken**. Zwei Großkreise, die sich unter dem Winkel α schneiden, begrenzen ein Stück wie eine Orangenspalte. Es reicht vom Schnittpunkt bis zum gegenüberliegenden Punkt und bedeckt den Anteil α/360° der Kugel.

Verlängert man die drei Seiten eines Dreiecks zu ganzen Großkreisen, entsteht auf der Rückseite ein gleich großes Gegendreieck. An jeder Ecke gibt es zwei gegenüberliegende Spalten, zusammen also sechs. Diese sechs Spalten bedecken die ganze Kugel. Dabei werden das Dreieck und das Gegendreieck **dreimal** bedeckt, alles andere nur einmal.

Ist T der Anteil des Dreiecks an der Kugel, dann ergibt das Zusammenzählen:

2 · (α + β + γ)/360° = 1 + 4 · T

Die 1 steht für die ganze Kugel, die 4 · T für die zweimal zu viel gezählten beiden Dreiecke. Umgestellt folgt T = (α + β + γ − 180°)/720°. Weil jedes Dreieck eine Fläche größer als 0 hat, ist die Winkelsumme größer als 180°.

**Probe mit dem Achteldreieck:** Alle drei Winkel sind 90°. Links steht 2 · 270°/360° = 1,5. Rechts steht 1 + 4 · 1/8 = 1,5. Beide Seiten stimmen überein. Stell dir dazu eine Orange vor, die du mit drei zueinander senkrechten Schnitten durch die Mitte in acht gleiche Stücke teilst: Jedes Stück Schale ist so ein Dreieck mit drei rechten Winkeln.

**Und kleine Dreiecke?** Ihr Anteil T ist winzig, also ist auch der Überschuss winzig. Ein kleines Stück der Kugel sieht fast eben aus. Deshalb merkst du im Alltag nichts davon, obwohl die Erde gekrümmt ist. Ganz verschwindet der Überschuss aber nie.`,
    zh: `**球面上什么叫“直”？** 一只在球面上爬行、既不向左也不向右拐的蚂蚁，走的就是大圆。这个圆的圆心就是球心。球面上圆心不在球心的圆都更小，沿着它走就必须不停地向一侧转向。

**为什么大圆弧更短？** 设想两个点 A 和 B，以及连接它们的几种圆弧。从 A 穿过球体内部到 B 的线段对它们都一样。圆的半径越大，跨在这条线段上的弧就越平，绕的弯路就越少（这里比较的总是圆上较短的那一段）。球面上最大的半径就是大圆的半径，也就是球的半径。北纬 50° 纬线的半径只有约 4 095 km，而不是 6 371 km，所以它输了。其他弯曲的线也不会更短，这需要用更高等的数学来证明。

**为什么内角和大于 180°？** 用**球面月牙形**可以漂亮地证明。两个大圆以角 α 相交，会围出一块像橙子瓣的区域。它从一个交点延伸到对面的点，占球面的 α/360°。

把三角形的三条边延长成完整的大圆，球的背面就出现一个同样大小的对顶三角形。每个顶点处有两个相对的“橙子瓣”，一共六个。这六个瓣盖满了整个球面。其中三角形和对顶三角形被盖了**三次**，其他地方只盖一次。

设 T 是三角形占球面的比例，把面积加起来就得到：

2 · (α + β + γ)/360° = 1 + 4 · T

1 表示整个球面，4 · T 表示那两个三角形多算了两次的部分。整理得 T = (α + β + γ − 180°)/720°。因为三角形的面积大于 0，所以内角和大于 180°。

**用八分之一三角形检验：** 三个角都是 90°。左边是 2 · 270°/360° = 1.5，右边是 1 + 4 · 1/8 = 1.5，两边相等。想象用三刀（都过中心、两两垂直）把一个橙子切成八个相同的块：每块果皮就是这样一个有三个直角的三角形。

**那小三角形呢？** 它的占比 T 非常小，超出量也就非常小。球面的一小块看起来几乎是平的。所以尽管地球是弯的，你在日常生活中却察觉不到。不过超出量永远不会完全消失。`,
    en: `**What is "straight" on a sphere?** An ant walking on a sphere without turning left or right walks along a great circle. The centre of this circle is the centre of the sphere. A circle on the sphere with a different centre is smaller, and to follow it you have to keep steering to one side.

**Why is the great circle arc shorter?** Imagine two points A and B and several circular arcs joining them. The straight segment from A to B through the inside of the sphere is the same for all of them. The larger the radius of a circle, the flatter its arc over this segment, and the smaller the detour (we always compare the shorter part of the circle). The largest radius that exists on the sphere belongs to the great circle: the radius of the sphere. The parallel at 50° North has a radius of only about 4,095 km instead of 6,371 km. That is why it loses. That no other curved line is shorter either can be proved with more advanced mathematics.

**Why is the angle sum larger than 180°?** A neat proof uses **lunes**. Two great circles meeting at the angle α enclose a piece like a slice of an orange. It reaches from one intersection point to the opposite one and covers the share α/360° of the sphere.

Extend the three sides of a triangle to full great circles. On the back of the sphere an equally large opposite triangle appears. At each corner there are two opposite slices, six in all. These six slices cover the whole sphere. The triangle and the opposite triangle are covered **three times**, everything else only once.

If T is the share of the sphere taken by the triangle, adding up gives:

2 · (α + β + γ)/360° = 1 + 4 · T

The 1 stands for the whole sphere, the 4 · T for the two triangles counted twice too often. Rearranging gives T = (α + β + γ − 180°)/720°. Since every triangle has an area larger than 0, the angle sum is larger than 180°.

**Check with the one-eighth triangle:** all three angles are 90°. On the left, 2 · 270°/360° = 1.5. On the right, 1 + 4 · 1/8 = 1.5. Both sides agree. Picture an orange cut into eight equal pieces with three cuts through the centre, each at right angles to the others: each piece of peel is such a triangle with three right angles.

**And small triangles?** Their share T is tiny, so the excess is tiny too. A small piece of the sphere looks almost flat. That is why you notice nothing of it in everyday life, although the Earth is curved. The excess never vanishes completely, though.`
  },
  formula: {
    intro: {
      de: 'Aus dem Beweis folgt der Satz von Girard: Der Überschuss über 180° legt die Fläche des Kugeldreiecks fest.',
      zh: '由这个证明得到吉拉尔定理：超出 180° 的量决定了球面三角形的面积。',
      en: 'The proof gives Girard’s theorem: the excess over 180° fixes the area of the spherical triangle.'
    },
    eq: 'E = α + β + γ − 180°    F = E / 720° · 4πR²',
    read: {
      de: '„E ist Alpha plus Beta plus Gamma minus hundertachtzig Grad. F ist E durch siebenhundertzwanzig Grad mal vier Pi R Quadrat.“',
      zh: '“E 等于 α 加 β 加 γ 减一百八十度。F 等于七百二十度分之 E 乘以四派 R 的平方。”',
      en: '"E equals alpha plus beta plus gamma minus one hundred and eighty degrees. F equals E over seven hundred and twenty degrees times four pi R squared."'
    },
    symbols: [
      ['α, β, γ', { de: 'Winkel des Kugeldreiecks (°)', zh: '球面三角形的三个角（°）', en: 'angles of the spherical triangle (°)' }],
      ['E', { de: 'Überschuss (°)', zh: '超出量（°）', en: 'excess (°)' }],
      ['F', { de: 'Fläche des Dreiecks (z. B. km²)', zh: '三角形的面积（如 km²）', en: 'area of the triangle (e.g. km²)' }],
      ['R', { de: 'Kugelradius (z. B. km)', zh: '球的半径（如 km）', en: 'radius of the sphere (e.g. km)' }]
    ],
    example: {
      de: 'Achteldreieck auf der Erde (R = 6 371 km): E = 270° − 180° = 90°, also F = 90°/720° = 1/8 der Oberfläche 4πR². Das sind etwa 64 Millionen km².',
      zh: '地球上的八分之一三角形（R = 6 371 km）：E = 270° − 180° = 90°，所以 F = 90°/720° = 球面积 4πR² 的 1/8。约为 6400 万 km²。',
      en: 'The one-eighth triangle on the Earth (R = 6,371 km): E = 270° − 180° = 90°, so F = 90°/720° = 1/8 of the surface 4πR². That is about 64 million km².'
    },
    deeper: {
      de: 'Für ein Dreieck auf der Erde mit 10 000 km² Fläche ist E nur etwa 0,014°. Je kleiner das Dreieck im Vergleich zur Kugel, desto näher liegt die Winkelsumme bei 180°. Deshalb passt die ebene Geometrie auf einem Schulhof so gut.',
      zh: '地球上面积为 10 000 km² 的三角形，E 只有约 0.014°。三角形相对于球越小，内角和就越接近 180°。所以平面几何在操场上非常适用。',
      en: 'For a triangle on the Earth with an area of 10,000 km², E is only about 0.014°. The smaller the triangle compared with the sphere, the closer the angle sum is to 180°. That is why plane geometry fits a school playground so well.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Winkelsumme ist in jedem Dreieck 180°.“', zh: '“任何三角形的内角和都是 180°。”', en: '"The angle sum is 180° in every triangle."' },
      fix: {
        de: 'Der Satz gilt in der Ebene. Sein Beweis benutzt Parallelen, und die gibt es auf der Kugel nicht: Zwei Großkreise schneiden sich immer. Im Kugeldreieck ist die Summe größer als 180°.',
        zh: '这个定理在平面上成立。它的证明用到了平行线，而球面上没有：任意两个大圆总是相交。球面三角形的内角和大于 180°。',
        en: 'The theorem holds in the plane. Its proof uses parallel lines, and there are none on a sphere: two great circles always intersect. In a spherical triangle the sum is larger than 180°.'
      }
    },
    {
      claim: { de: '„Der Breitenkreis ist der kürzeste Weg zwischen zwei Orten gleicher Breite.“', zh: '“同一纬度的两地之间，沿纬线走最短。”', en: '"The parallel is the shortest path between two places at the same latitude."' },
      fix: {
        de: 'Das gilt nur am Äquator, denn er ist selbst ein Großkreis. Sonst ist der Großkreisbogen kürzer, bei 50° Nord und 120° Abstand um gut 1 000 km. Auf der Karte sieht er nur gebogen aus, weil die Karte die Kugel verzerrt.',
        zh: '只有在赤道上才对，因为赤道本身就是大圆。其他情况下大圆弧更短：北纬 50°、经度差 120° 时短 1 000 km 多。它在地图上看起来弯曲，只是因为地图把球面变形了。',
        en: 'This is true only at the equator, because the equator is itself a great circle. Otherwise the great circle arc is shorter, at 50° North and 120° apart by more than 1,000 km. It only looks curved on the map because the map distorts the sphere.'
      }
    },
    {
      claim: { de: '„Halbiert man die Seite eines Dreiecks, halbiert sich auch der Überschuss.“', zh: '“把三角形的边长减半，超出量也减半。”', en: '"If you halve the side of a triangle, the excess is halved too."' },
      fix: {
        de: 'Der Überschuss richtet sich nach der Fläche, nicht nach der Seitenlänge. Bei a = 90° ist er 90°, bei a = 45° nur etwa 16,6°. Bei kleinen Dreiecken viertelt sich die Fläche ungefähr, wenn man die Seiten halbiert.',
        zh: '超出量取决于面积，而不是边长。a = 90° 时它是 90°，a = 45° 时只有约 16.6°。对小三角形来说，边长减半，面积大约变为四分之一。',
        en: 'The excess follows the area, not the side length. At a = 90° it is 90°, at a = 45° only about 16.6°. For small triangles, halving the sides roughly quarters the area.'
      }
    }
  ],
  life: {
    de: `**Langstreckenflüge** folgen ungefähr Großkreisen. Die tatsächliche Route weicht aber ab, zum Beispiel wegen Wind, Wetter oder gesperrter Lufträume.

**Karten:** Auf den üblichen Weltkarten sehen Großkreise meist gebogen aus. Ein Faden, den du auf einem Globus zwischen zwei Städten straff spannst, zeigt dir den kurzen Weg.

**Landvermessung:** Bei großen Dreiecken rechnen Vermesser den Überschuss mit ein. Schon Carl Friedrich Gauß beschäftigte sich bei seiner Landvermessung mit solchen Fragen.

**Weiter geht es** mit einem erstaunlichen Körper: In der nächsten Lektion „Gabriels Horn“ untersuchst du, wie ein endliches Volumen und eine unendliche Oberfläche zusammenpassen.`,
    zh: `**远程航班**大致沿大圆飞行。不过实际航线会有偏离，例如因为风、天气或禁飞空域。

**地图：** 在常见的世界地图上，大圆通常看起来是弯的。在地球仪上把一根线在两座城市之间拉紧，就能看出最短的路。

**大地测量：** 测量很大的三角形时，测量员要把超出量算进去。高斯在他的大地测量工作中就研究过这类问题。

**接下来**看一个奇妙的立体：在下一课“加百利号角”中，你会研究有限的体积和无限大的表面积怎么能同时出现。`,
    en: `**Long-haul flights** follow great circles roughly. The actual route differs, for example because of wind, weather or closed airspace.

**Maps:** on common world maps great circles usually look curved. A string pulled tight between two cities on a globe shows you the short way.

**Land surveying:** for large triangles surveyors include the excess in their calculations. Carl Friedrich Gauss already dealt with such questions in his land survey.

**Next** comes an amazing solid: in the next lesson, "Gabriel’s horn", you examine how a finite volume and an infinite surface area can go together.`
  },
  quiz: [
    {
      q: { de: 'Ein Kugeldreieck bedeckt 1/16 der Kugeloberfläche. Wie groß ist seine Winkelsumme?', zh: '一个球面三角形占球面的 1/16。它的内角和是多少？', en: 'A spherical triangle covers 1/16 of the sphere’s surface. What is its angle sum?' },
      options: [{ de: '225°', zh: '225°', en: '225°' }, { de: '202,5°', zh: '202.5°', en: '202.5°' }, { de: '191,25°', zh: '191.25°', en: '191.25°' }],
      answer: 0,
      explain: { de: 'Der Überschuss ist 720°/16 = 45°, also die Summe 180° + 45° = 225°.', zh: '超出量是 720°/16 = 45°，所以内角和是 180° + 45° = 225°。', en: 'The excess is 720°/16 = 45°, so the sum is 180° + 45° = 225°.' }
    },
    {
      q: { de: 'Zwei Orte liegen auf dem Äquator, 90° Länge auseinander. Welcher Weg auf der Kugel ist der kürzeste?', zh: '两个地点都在赤道上，经度相差 90°。球面上哪条路最短？', en: 'Two places lie on the equator, 90° of longitude apart. Which path on the sphere is the shortest?' },
      options: [{ de: 'entlang des Äquators', zh: '沿赤道走', en: 'along the equator' }, { de: 'ein Bogen, der nach Norden ausholt', zh: '向北绕出去的弧线', en: 'an arc that swings north' }, { de: 'ein Bogen, der nach Süden ausholt', zh: '向南绕出去的弧线', en: 'an arc that swings south' }],
      answer: 0,
      explain: { de: 'Der Äquator ist selbst ein Großkreis, und sein kürzerer Bogen zwischen den Orten ist der kürzeste Weg.', zh: '赤道本身就是大圆，两地之间较短的那段弧就是最短的路。', en: 'The equator is itself a great circle, and its shorter arc between the places is the shortest path.' }
    },
    {
      q: { de: 'Ein Dreieck hat eine Ecke am Nordpol und zwei Ecken auf dem Äquator, 40° Länge auseinander. Die Seiten sind Großkreisbögen. Wie groß ist die Winkelsumme?', zh: '一个三角形的一个顶点在北极，另外两个在赤道上，经度相差 40°。三条边都是大圆弧。内角和是多少？', en: 'A triangle has one corner at the North Pole and two on the equator, 40° of longitude apart. Its sides are great circle arcs. What is the angle sum?' },
      options: [{ de: '220°', zh: '220°', en: '220°' }, { de: '180°', zh: '180°', en: '180°' }, { de: '140°', zh: '140°', en: '140°' }],
      answer: 0,
      explain: { de: 'Am Äquator sind es zweimal 90°, am Pol 40°: zusammen 220°.', zh: '赤道上的两个角各是 90°，北极处是 40°：一共 220°。', en: 'The two angles at the equator are 90° each, the one at the pole is 40°: 220° in total.' }
    }
  ],
  ledger: [
    { v: 60.3, calc: () => +(Math.acos(Math.cos(Math.PI / 18) / (1 + Math.cos(Math.PI / 18))) * 180 / Math.PI).toFixed(1), note: 'angle at a = 10°' },
    { v: 180.8, calc: () => +(3 * Math.acos(Math.cos(Math.PI / 18) / (1 + Math.cos(Math.PI / 18))) * 180 / Math.PI).toFixed(1), note: 'sum at a = 10°' },
    { v: 0.8, calc: () => +(3 * Math.acos(Math.cos(Math.PI / 18) / (1 + Math.cos(Math.PI / 18))) * 180 / Math.PI - 180).toFixed(1), note: 'excess at a = 10°' },
    { v: 0.11, calc: () => +((3 * Math.acos(Math.cos(Math.PI / 18) / (1 + Math.cos(Math.PI / 18))) * 180 / Math.PI - 180) / 7.2).toFixed(2), note: 'share at a = 10°' },
    { v: 64.3, calc: () => +(Math.acos(Math.cos(40 * Math.PI / 180) / (1 + Math.cos(40 * Math.PI / 180))) * 180 / Math.PI).toFixed(1), note: 'angle at a = 40°' },
    { v: 192.9, calc: () => +(3 * Math.acos(Math.cos(40 * Math.PI / 180) / (1 + Math.cos(40 * Math.PI / 180))) * 180 / Math.PI).toFixed(1), note: 'sum at a = 40°' },
    { v: 12.9, calc: () => +(3 * Math.acos(Math.cos(40 * Math.PI / 180) / (1 + Math.cos(40 * Math.PI / 180))) * 180 / Math.PI - 180).toFixed(1), note: 'excess at a = 40°' },
    { v: 1.8, calc: () => +((3 * Math.acos(Math.cos(40 * Math.PI / 180) / (1 + Math.cos(40 * Math.PI / 180))) * 180 / Math.PI - 180) / 7.2).toFixed(1), note: 'share at a = 40°' },
    { v: 70.5, calc: () => +(Math.acos(1 / 3) * 180 / Math.PI).toFixed(1), note: 'angle at a = 60°' },
    { v: 211.6, calc: () => +(3 * Math.acos(1 / 3) * 180 / Math.PI).toFixed(1), note: 'sum at a = 60°' },
    { v: 31.6, calc: () => +(3 * Math.acos(1 / 3) * 180 / Math.PI - 180).toFixed(1), note: 'excess at a = 60°' },
    { v: 4.4, calc: () => +((3 * Math.acos(1 / 3) * 180 / Math.PI - 180) / 7.2).toFixed(1), note: 'share at a = 60°' },
    { v: 270, calc: () => 3 * 90, note: 'sum at a = 90°' },
    { v: 12.5, calc: () => 90 / 7.2, note: 'share at a = 90°' },
    { v: 8577, calc: () => Math.round(6371 * Math.cos(50 * Math.PI / 180) * 120 * Math.PI / 180), note: 'parallel, 120°' },
    { v: 7523, calc: () => Math.round(6371 * Math.acos(Math.sin(50 * Math.PI / 180) ** 2 + Math.cos(50 * Math.PI / 180) ** 2 * Math.cos(120 * Math.PI / 180))), note: 'great circle, 120°' },
    { v: 8896, calc: () => Math.round(6371 * 80 * Math.PI / 180), note: 'great circle over the pole' },
    { v: 12865, calc: () => Math.round(6371 * Math.cos(50 * Math.PI / 180) * Math.PI), note: 'parallel, 180°' },
    { v: 4095, calc: () => Math.round(6371 * Math.cos(50 * Math.PI / 180)), note: 'radius of parallel 50°' },
    { v: 64000000, calc: () => Math.round(4 * Math.PI * 6371 ** 2 / 8 / 1e6) * 1e6, note: 'area of octant in km²' },
    { v: 0.014, calc: () => +(10000 / 6371 ** 2 * 180 / Math.PI).toFixed(3), note: 'excess for 10 000 km²' },
    { v: 1.5, calc: () => 2 * 270 / 360, note: 'lune check for the octant' },
    { v: 1000, calc: () => Math.floor((Math.round(6371 * Math.cos(50 * Math.PI / 180) * 120 * Math.PI / 180) - 7523) / 1000) * 1000, note: 'difference parallel − great circle, more than' },
    { v: 16.6, calc: () => +(3 * Math.acos(Math.SQRT1_2 / (1 + Math.SQRT1_2)) * 180 / Math.PI - 180).toFixed(1), note: 'excess at a = 45°' }
  ]
});
