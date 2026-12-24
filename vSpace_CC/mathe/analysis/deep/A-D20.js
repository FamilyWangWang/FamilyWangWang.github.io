/* A-D20 · Wissen: Geodäten – kürzeste Wege auf Flächen / 测地线 / Geodesics */
Lab.deep({
  id: 'A-D20',
  lead: {
    de: 'Eine [[geodaete|Geodäte]] ist ein Weg auf einer Fläche, der nie nach links oder rechts abbiegt. Auf kurzen Stücken ist sie der kürzeste Weg. Lässt sich die Fläche abwickeln, wird die Geodäte dabei zu einer Geraden.',
    zh: '[[geodaete|测地线]]是曲面上从不向左或向右拐弯的路径。在较短的一段上，它是最短路径。如果曲面可以展开，展开后测地线就变成直线。',
    en: 'A [[geodaete|geodesic]] is a path on a surface that never turns left or right. Over short stretches it is the shortest path. If the surface can be unrolled, the geodesic becomes a straight line.'
  },
  seen: {
    de: `Zuerst lief die Ameise auf dem [[zylinder|Zylinder]] (Radius 1, Höhe 3) von A unten los. B liegt genau über A am oberen Rand. Ihr Weg war eine **Schraubenlinie**. Du hast den Startwinkel β verändert, bis sie nach genau einer Windung in B ankam. Die Anzeige nannte die Höhe nach einer Umrundung:

<table><tr><th>β</th><th>Höhe nach einer Umrundung</th><th>Ergebnis</th></tr><tr><td>20°</td><td>2,29</td><td>unter B</td></tr><tr><td>25,5°</td><td>3,00</td><td>trifft B</td></tr></table>

Dann hast du den Zylinder **abgewickelt**. Aus der Fläche wurde ein Rechteck, 2π breit und 3 hoch, und aus der Schraubenlinie seine gerade Diagonale.

Auf dem schmalen [[kegel|Kegel]] (halber Öffnungswinkel α = 15°) startete die Ameise bei A, 2,6 Einheiten von der Spitze entfernt. β ist hier der Winkel zwischen dem Weg und dem Kreis durch A, zur Spitze hin. Bei β = 20° meldete die Anzeige „keine Selbstkreuzung“, ab β = 47° dagegen „die Geodäte kreuzt sich selbst“. Nur ganz nahe bei 90°, wo der Weg fast in die Spitze läuft, meldete sie wieder keine. Abgewickelt ist der Kegel ein [[kreisausschnitt|Kreisausschnitt]] mit 93°. Das Diagramm legte mehrere Kopien davon nebeneinander, und darin war der Weg eine Gerade.

Auf der Kugel startete ein [[grosskreis|Großkreis]] am Äquator nach Nordosten. Bei β = 60° reichte er bis 60° nördlicher Breite. Auf der Weltkarte daneben sah er wie eine Welle aus.`,
    zh: `首先，蚂蚁在[[zylinder|圆柱面]]（半径 1，高 3）上从下边缘的 A 出发。B 位于上边缘，正好在 A 的上方。它的路径是一条**螺旋线**。你改变出发角 β，直到它正好绕一圈后到达 B。读数给出了绕一圈后的高度：

<table><tr><th>β</th><th>绕一圈后的高度</th><th>结果</th></tr><tr><td>20°</td><td>2.29</td><td>在 B 下方</td></tr><tr><td>25.5°</td><td>3.00</td><td>到达 B</td></tr></table>

然后你把圆柱面**展开**。曲面变成了宽 2π、高 3 的矩形，螺旋线变成了它的直对角线。

在窄[[kegel|圆锥面]]（半顶角 α = 15°）上，蚂蚁从 A 出发，A 距顶点 2.6 个单位。这里 β 是路径与过 A 的圆周之间的夹角，朝顶点方向。β = 20° 时读数显示“没有自交”，而从 β = 47° 起显示“测地线与自身相交”。只有非常接近 90°、路径几乎撞上顶点时，读数又显示没有自交。圆锥面展开后是一个 93° 的[[kreisausschnitt|扇形]]。图表把几个这样的副本拼在一起，在其中路径是一条直线。

在球面上，一个[[grosskreis|大圆]]从赤道出发向东北方向延伸。β = 60° 时它到达北纬 60°。在旁边的世界地图上，它看起来像一条波浪线。`,
    en: `First the ant started on the [[zylinder|cylinder]] (radius 1, height 3) at A at the bottom. B lies at the top edge exactly above A. Its path was a **helix**. You changed the launch angle β until the ant arrived at B after exactly one turn. The readout gave the height after one turn:

<table><tr><th>β</th><th>Height after one turn</th><th>Result</th></tr><tr><td>20°</td><td>2.29</td><td>below B</td></tr><tr><td>25.5°</td><td>3.00</td><td>reaches B</td></tr></table>

Then you **unrolled** the cylinder. The surface became a rectangle 2π wide and 3 high, and the helix became its straight diagonal.

On the narrow [[kegel|cone]] (half opening angle α = 15°) the ant started at A, 2.6 units away from the apex. Here β is the angle between the path and the circle through A, towards the apex. At β = 20° the readout said "no self-crossing", but from β = 47° it said "the geodesic crosses itself". Only very close to 90°, where the path runs almost into the apex, did it report none again. Unrolled, the cone is a [[kreisausschnitt|sector]] of 93°. The diagram placed several copies of it side by side, and in them the path was a straight line.

On the sphere a [[grosskreis|great circle]] started at the equator towards the north-east. At β = 60° it reached 60° north. On the world map beside it, it looked like a wave.`
  },
  why: {
    de: `**Was heißt „geradeaus“ auf einer krummen Fläche?** Durchlaufe den Weg mit konstantem Tempo und betrachte den Beschleunigungsvektor γ''(t). Ein Teil davon, der in der Tangentialebene liegt, wäre ein Lenken nach links oder rechts. Bei einer Geodäte fehlt dieser Teil: **γ'' steht überall senkrecht auf der Fläche.** Die Ameise wird nur so stark gekrümmt, wie die Fläche selbst sie dazu zwingt.

**Probe am Zylinder:** Die Schraubenlinie ist γ(t) = (cos t | sin t | m · t) mit m = tan β. Zweimal ableiten ergibt γ''(t) = (−cos t | −sin t | 0). Dieser Vektor zeigt waagerecht zur Achse, also genau senkrecht zur Zylinderfläche. Die Schraubenlinie ist eine Geodäte, für jedes β unter 90°. Bei 90° ist der Weg eine senkrechte Gerade, ebenfalls eine Geodäte.

**Warum hilft das Abwickeln?** Du kannst ein Blatt Papier zu einem Zylinder oder Kegel rollen, ohne es zu dehnen. Alle Längen auf dem Blatt bleiben gleich. Ein kurzes Wegstück ist deshalb auf der Rolle genau dann am kürzesten, wenn es auf dem flachen Blatt am kürzesten ist, und dort ist das eine gerade Strecke.

**Warum kreuzt sich die Gerade auf dem Kegel?** Im abgewickelten Bild ist die Gerade symmetrisch zu ihrem Punkt F, der der Spitze am nächsten liegt. F liegt um den Winkel β von A aus gedreht. Geh von F aus um den halben Ausschnittwinkel Θ/2 nach beiden Seiten: Du triffst zwei Punkte der Geraden, die gleich weit von der Spitze entfernt sind und sich um genau einen ganzen Ausschnitt Θ unterscheiden. Auf dem Kegel ist das **derselbe Punkt**. Das geht, wenn Θ/2 kleiner als 90° ist und β mindestens Θ/2 beträgt, sonst läge der erste Punkt vor dem Start. Bei β = 90° dagegen läuft die Gerade genau in die Spitze und endet dort. Außerdem muss der Treffpunkt noch auf dem Kegel liegen.

**Und die Kugel?** Sie lässt sich nicht abwickeln, denn ihre [[gauss_kruemmung|Gaußsche Krümmung]] ist nicht null. Die Bedingung mit γ'' gilt aber trotzdem: Bei einem Großkreis zeigt γ'' zum Kugelmittelpunkt, also senkrecht zur Fläche. Bei einem Breitenkreis, der nicht der Äquator ist, zeigt γ'' zur Erdachse und steht schief zur Fläche. Wer ihm folgt, muss ständig lenken.`,
    zh: `**在弯曲的曲面上什么叫“笔直向前”？** 以恒定的速率走完路径，考察加速度向量 γ''(t)。它在切平面内的分量表示向左或向右“打方向”。测地线没有这个分量：**γ'' 处处垂直于曲面。** 蚂蚁的路径只弯到曲面本身迫使它弯的程度。

**在圆柱面上验证：** 螺旋线是 γ(t) = (cos t | sin t | m · t)，其中 m = tan β。求两次导数得 γ''(t) = (−cos t | −sin t | 0)。这个向量水平指向轴，也就是正好垂直于圆柱面。所以对任意小于 90° 的 β，螺旋线都是测地线。β = 90° 时路径是竖直直线，同样是测地线。

**展开为什么有用？** 你可以把一张纸卷成圆柱或圆锥而不拉伸它。纸上所有长度都不变。因此一小段路径在纸卷上最短，当且仅当它在平纸上最短，而在平面上那就是一条线段。

**为什么圆锥面上的直线会自交？** 在展开图中，这条直线关于它离顶点最近的点 F 对称。从 A 转过角 β 就到达 F 所在的方向。从 F 的方向向两侧各转半个扇形角 Θ/2：你会在直线上找到两个点，它们到顶点的距离相等，方向正好相差一整个扇形角 Θ。在圆锥面上这就是**同一个点**。条件是 Θ/2 小于 90°，并且 β 至少为 Θ/2，否则第一个点会出现在出发之前。而 β = 90° 时，直线正好走进顶点并在那里终止。此外交点还必须在圆锥面上。

**球面呢？** 它无法展开，因为它的[[gauss_kruemmung|高斯曲率]]不为零。但关于 γ'' 的条件仍然成立：沿大圆时 γ'' 指向球心，即垂直于曲面。沿赤道以外的纬线圈时，γ'' 指向地轴，与曲面斜交。要沿着它走，就必须不停地打方向。`,
    en: `**What does "straight ahead" mean on a curved surface?** Travel along the path at constant speed and look at the acceleration vector γ''(t). A part of it lying in the tangent plane would be steering to the left or right. A geodesic has no such part: **γ'' is perpendicular to the surface everywhere.** The ant's path is only bent as much as the surface itself forces it to.

**Check on the cylinder:** The helix is γ(t) = (cos t | sin t | m · t) with m = tan β. Differentiating twice gives γ''(t) = (−cos t | −sin t | 0). This vector points horizontally towards the axis, so it is exactly perpendicular to the cylinder. The helix is a geodesic for every β below 90°. At 90° the path is a vertical line, also a geodesic.

**Why does unrolling help?** You can roll a sheet of paper into a cylinder or cone without stretching it. All lengths on the sheet stay the same. So a short piece of path is shortest on the roll exactly when it is shortest on the flat sheet, and there that is a straight segment.

**Why does the line cross itself on the cone?** In the unrolled picture the line is symmetric about its point F closest to the apex. F lies at the angle β turned from A. Go from the direction of F by half the sector angle Θ/2 to both sides: you meet two points of the line that are equally far from the apex and differ by exactly one whole sector Θ. On the cone that is **the same point**. This works if Θ/2 is less than 90° and β is at least Θ/2, otherwise the first point would lie before the start. At β = 90°, however, the line runs exactly into the apex and ends there. The meeting point must also still be on the cone.

**And the sphere?** It cannot be unrolled, because its [[gauss_kruemmung|Gaussian curvature]] is not zero. The condition on γ'' still holds: on a great circle γ'' points to the centre of the sphere, so it is perpendicular to the surface. On a circle of latitude other than the equator, γ'' points to the Earth's axis and is slanted to the surface. To follow it you have to steer all the time.`
  },
  formula: {
    intro: {
      de: 'Aus der abgewickelten Fläche folgen Winkel und Länge. Für eine Schraubenlinie mit n vollen Windungen auf dem Zylinder und für den Sektorwinkel des Kegels gilt:',
      zh: '由展开图可以得到角度和长度。圆柱面上绕 n 整圈的螺旋线以及圆锥展开的扇形角满足：',
      en: 'The unrolled surface gives angle and length. For a helix with n full turns on the cylinder and for the sector angle of the cone:'
    },
    eq: 'tan β = h / (2π · r · n)    L = √((2π · r · n)² + h²)    Θ = 360° · sin α',
    read: {
      de: '„Tangens Beta ist h durch zwei Pi r n. L ist die Wurzel aus zwei Pi r n zum Quadrat plus h Quadrat. Theta ist 360 Grad mal Sinus Alpha.“',
      zh: '“tan β 等于 h 除以二πrn。L 等于根号下（二πrn 的平方加 h 的平方）。Θ 等于 360 度乘 sin α。”',
      en: '"Tan beta is h over two pi r n. L is the square root of two pi r n squared plus h squared. Theta is 360 degrees times sine alpha."'
    },
    symbols: [
      ['β', { de: 'Startwinkel zur Waagerechten in Grad (auf dem Zylinder)', zh: '与水平方向所成的出发角（度，圆柱面上）', en: 'launch angle to the horizontal in degrees (on the cylinder)' }],
      ['h, r', { de: 'Höhe und Radius des Zylinders in Längeneinheiten', zh: '圆柱的高和半径，以长度单位计', en: 'height and radius of the cylinder in length units' }],
      ['n', { de: 'Zahl der vollen Windungen (1, 2, 3, …)', zh: '整圈数（1、2、3……）', en: 'number of full turns (1, 2, 3, …)' }],
      ['L', { de: 'Länge der Schraubenlinie in Längeneinheiten', zh: '螺旋线的长度，以长度单位计', en: 'length of the helix in length units' }],
      ['α, Θ', { de: 'halber Öffnungswinkel des Kegels und Winkel des abgewickelten Ausschnitts in Grad', zh: '圆锥的半顶角和展开扇形的圆心角（度）', en: 'half opening angle of the cone and angle of the unrolled sector in degrees' }]
    ],
    example: {
      de: `Zylinder mit r = 1, h = 3, eine Windung: tan β = 3 / (2π), also β ≈ 25,5°. Die Länge ist L = √((2π)² + 3²) ≈ 6,96.

Zwei Windungen: tan β = 3 / (4π), also β ≈ 13,4°, und L ≈ 12,92.

Kegel mit α = 15°: Θ = 360° · sin 15° ≈ 93°. Selbstkreuzung ist ab Θ/2 ≈ 46,6° möglich. Bei β = 60° hat F den Abstand 2,6 · cos 60° = 1,30 von der Spitze, und der Kreuzungspunkt liegt 1,30 / cos 46,6° ≈ 1,89 von der Spitze entfernt.`,
      zh: `圆柱面 r = 1，h = 3，绕一圈：tan β = 3 / (2π)，所以 β ≈ 25.5°。长度 L = √((2π)² + 3²) ≈ 6.96。

绕两圈：tan β = 3 / (4π)，所以 β ≈ 13.4°，L ≈ 12.92。

圆锥 α = 15°：Θ = 360° · sin 15° ≈ 93°。从 Θ/2 ≈ 46.6° 起可以自交。β = 60° 时 F 到顶点的距离为 2.6 · cos 60° = 1.30，交点到顶点的距离为 1.30 / cos 46.6° ≈ 1.89。`,
      en: `Cylinder with r = 1, h = 3, one turn: tan β = 3 / (2π), so β ≈ 25.5°. The length is L = √((2π)² + 3²) ≈ 6.96.

Two turns: tan β = 3 / (4π), so β ≈ 13.4°, and L ≈ 12.92.

Cone with α = 15°: Θ = 360° · sin 15° ≈ 93°. A self-crossing is possible from Θ/2 ≈ 46.6°. At β = 60° the point F is 2.6 · cos 60° = 1.30 from the apex, and the crossing point lies 1.30 / cos 46.6° ≈ 1.89 from the apex.`
    },
    deeper: {
      de: `**Woher kommt Θ = 360° · sin α?** Ein Punkt im Abstand s von der Spitze liegt auf einem Kreis mit Radius s · sin α und Umfang 2π · s · sin α. Abgewickelt wird dieser Kreis zu einem Bogen mit Radius s. Seine Länge ist s · Θ (Θ im Bogenmaß). Gleichsetzen ergibt Θ = 2π · sin α. Ein Sektor unter 180°, also eine mögliche Selbstkreuzung, braucht sin α kleiner als 1/2, also α kleiner als 30°.`,
      zh: `**Θ = 360° · sin α 从何而来？** 到顶点距离为 s 的点位于半径 s · sin α、周长 2π · s · sin α 的圆上。展开后这个圆变成半径为 s 的一段弧，弧长为 s · Θ（Θ 用弧度）。两者相等得 Θ = 2π · sin α。要让扇形小于 180°（即可能自交），需要 sin α 小于 1/2，即 α 小于 30°。`,
      en: `**Where does Θ = 360° · sin α come from?** A point at distance s from the apex lies on a circle of radius s · sin α and circumference 2π · s · sin α. Unrolled, this circle becomes an arc of radius s. Its length is s · Θ (Θ in radians). Equating gives Θ = 2π · sin α. A sector under 180°, and so a possible self-crossing, needs sin α less than 1/2, that is α less than 30°.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Geodäte ist immer der kürzeste Weg zwischen zwei Punkten.“', zh: '“测地线总是两点间的最短路径。”', en: '"A geodesic is always the shortest path between two points."' },
      fix: { de: 'Nur auf kurzen Stücken. Von A nach B auf dem Zylinder ist die senkrechte Strecke mit Länge 3 die kürzeste. Die Schraubenlinie mit einer Windung ist auch eine Geodäte, aber etwa 6,96 lang. Sie ist der kürzeste Weg unter allen, die genau einmal herumlaufen.', zh: '只在较短的段上如此。在圆柱面上从 A 到 B，长度为 3 的竖直线段最短。绕一圈的螺旋线也是测地线，但长约 6.96。它只是所有恰好绕一圈的路径中最短的。', en: 'Only over short stretches. From A to B on the cylinder the vertical segment of length 3 is the shortest. The helix with one turn is also a geodesic, but about 6.96 long. It is the shortest among all paths that go around exactly once.' }
    },
    {
      claim: { de: '„Die Schraubenlinie biegt ständig ab, also ist sie nicht gerade.“', zh: '“螺旋线一直在拐弯，所以不算直。”', en: '"The helix keeps turning, so it is not straight."' },
      fix: { de: 'Von außen im Raum ist sie gekrümmt. Diese Krümmung zeigt aber nur senkrecht zur Fläche. Innerhalb der Fläche biegt die Ameise weder nach links noch nach rechts, und abgewickelt siehst du eine Gerade.', zh: '从外部空间看它确实是弯的。但这种弯曲只沿曲面的法线方向。在曲面内蚂蚁既不向左也不向右拐，展开后你看到的是一条直线。', en: 'Seen from outside in space it is curved. But this curvature points only perpendicular to the surface. Within the surface the ant turns neither left nor right, and unrolled you see a straight line.' }
    },
    {
      claim: { de: '„Gerade Wege können sich nie selbst kreuzen.“', zh: '“直的路径永远不会自交。”', en: '"Straight paths can never cross themselves."' },
      fix: { de: 'In der Ebene stimmt das. Auf dem schmalen Kegel führt der Weg aber um die Spitze herum und kann seine eigene Spur treffen. In dem Modell mit α = 15° geschieht das ab β = 47°.', zh: '在平面上确实如此。但在窄圆锥面上，路径绕过顶点，可能碰到自己走过的地方。在 α = 15° 的模型中，从 β = 47° 起就会发生。', en: 'This is true in the plane. On the narrow cone, however, the path leads around the apex and can meet its own track. In the model with α = 15° this happens from β = 47°.' }
    },
    {
      claim: { de: '„Die kürzeste Flugroute ist die gerade Linie auf der Weltkarte.“', zh: '“世界地图上的直线就是最短航线。”', en: '"The shortest flight route is the straight line on the world map."' },
      fix: { de: 'Der kürzeste Weg auf der Kugel ist ein Großkreisbogen. Jede ebene Karte verzerrt Längen, darum erscheint er auf den üblichen Weltkarten meist als Bogen. Ausnahmen wie der Äquator bleiben gerade.', zh: '球面上的最短路径是大圆弧。任何平面地图都会使长度失真，所以在常见的世界地图上它多半呈现为弧线。赤道等例外情况仍是直线。', en: 'The shortest path on the sphere is an arc of a great circle. Every flat map distorts lengths, so on common world maps it mostly appears as an arc. Exceptions such as the equator stay straight.' }
    }
  ],
  life: {
    de: `Ein schmaler Klebestreifen, den du ohne Falten und ohne Zerren auf eine Fläche drückst, folgt ungefähr einer Geodäte, denn seitlich in der Fläche biegen kann er sich kaum. Auf Papprollen, etwa im Toilettenpapier, siehst du oft eine schräge Naht: Sie ist eine Schraubenlinie und damit eine Geodäte des Zylinders.

In der Luftfahrt plant man mit Großkreisen. Der kürzeste Weg von Frankfurt nach Vancouver führt über Grönland. Die tatsächliche Route weicht je nach Wind und Luftraum davon ab. In der allgemeinen Relativitätstheorie folgt Licht Geodäten der gekrümmten Raumzeit.

In der nächsten Lektion **Krümmung und Torsion: das begleitende Dreibein** untersuchst du Raumkurven selbst: wie stark sie sich biegen und wie sie sich aus ihrer Ebene herauswinden.`,
    zh: `把一条窄胶带不起皱、不硬拉地按在曲面上，它大致沿一条测地线走，因为它很难在曲面内向侧面弯曲。在纸筒（例如卫生纸的纸芯）上常能看到一条斜接缝：它是螺旋线，因而是圆柱面的测地线。

航空中用大圆来规划航线。从法兰克福到温哥华的最短路径经过格陵兰。实际航线会因风和空域而有所偏离。在广义相对论中，光沿弯曲时空的测地线传播。

在下一课**曲率与挠率：弗勒内标架**中，你将研究空间曲线本身：它弯得多厉害，又怎样扭出自己所在的平面。`,
    en: `A narrow strip of sticky tape pressed onto a surface without creases and without pulling follows roughly a geodesic, because it can hardly bend sideways within the surface. On cardboard tubes, for instance in toilet rolls, you often see a slanted seam: it is a helix and therefore a geodesic of the cylinder.

In aviation, routes are planned with great circles. The shortest path from Frankfurt to Vancouver leads over Greenland. The actual route deviates depending on wind and airspace. In general relativity, light follows geodesics of curved spacetime.

In the next lesson, **Curvature and torsion: the moving frame**, you will study space curves themselves: how strongly they bend and how they twist out of their plane.`
  },
  quiz: [
    {
      q: { de: 'Ein Zylinder hat den Umfang 8 cm und die Höhe 6 cm. B liegt genau über A (A unten, B oben). Wie lang ist der kürzeste Weg auf dem Mantel, der genau einmal um den Zylinder läuft?', zh: '一个圆柱周长 8 cm、高 6 cm。B 在 A 的正上方（A 在下边缘，B 在上边缘）。在侧面上恰好绕圆柱一圈的最短路径有多长？', en: 'A cylinder has circumference 8 cm and height 6 cm. B lies exactly above A (A at the bottom, B at the top). How long is the shortest path on the curved surface that goes around the cylinder exactly once?' },
      options: [
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '14 cm', zh: '14 cm', en: '14 cm' },
        { de: '6 cm', zh: '6 cm', en: '6 cm' }
      ],
      answer: 0,
      explain: { de: 'Abgewickelt ist es die Diagonale eines Rechtecks 8 cm × 6 cm: √(8² + 6²) = 10 cm. 6 cm wäre die senkrechte Strecke ohne Umrundung.', zh: '展开后是 8 cm × 6 cm 矩形的对角线：√(8² + 6²) = 10 cm。6 cm 是不绕圈的竖直线段。', en: 'Unrolled it is the diagonal of an 8 cm × 6 cm rectangle: √(8² + 6²) = 10 cm. 6 cm would be the vertical segment without going around.' }
    },
    {
      q: { de: 'Ein Kegel hat den halben Öffnungswinkel α = 30°. Welchen Winkel hat sein abgewickelter Mantel?', zh: '圆锥的半顶角 α = 30°。它的侧面展开图的圆心角是多少？', en: 'A cone has half opening angle α = 30°. What angle does its unrolled curved surface have?' },
      options: [
        { de: '180°', zh: '180°', en: '180°' },
        { de: '60°', zh: '60°', en: '60°' },
        { de: 'etwa 312°', zh: '约 312°', en: 'about 312°' }
      ],
      answer: 0,
      explain: { de: 'Θ = 360° · sin 30° = 180°, ein Halbkreis. 60° ist nur der ganze Öffnungswinkel 2α, und 312° käme von cos statt sin.', zh: 'Θ = 360° · sin 30° = 180°，是一个半圆。60° 只是整个顶角 2α，312° 则是把 sin 错用成 cos。', en: 'Θ = 360° · sin 30° = 180°, a semicircle. 60° is just the full opening angle 2α, and 312° would come from using cos instead of sin.' }
    },
    {
      q: { de: 'Welche dieser Kurven auf der Kugel ist **keine** Geodäte?', zh: '球面上的下列曲线中，哪一条**不是**测地线？', en: 'Which of these curves on the sphere is **not** a geodesic?' },
      options: [
        { de: 'der Breitenkreis 60° Nord', zh: '北纬 60° 的纬线圈', en: 'the circle of latitude 60° north' },
        { de: 'der Äquator', zh: '赤道', en: 'the equator' },
        { de: 'ein Längenhalbkreis vom Nordpol zum Südpol', zh: '从北极到南极的一条经线', en: 'a meridian from the north pole to the south pole' },
        { de: 'ein Großkreis, der den Äquator unter 30° schneidet', zh: '与赤道成 30° 角的大圆', en: 'a great circle crossing the equator at 30°' }
      ],
      answer: 0,
      explain: { de: 'Der Mittelpunkt des Breitenkreises 60° ist nicht der Kugelmittelpunkt. Er ist kein Großkreis, sein γ\'\' steht schief zur Fläche.', zh: '北纬 60° 纬线圈的圆心不是球心。它不是大圆，它的 γ\'\' 与曲面斜交。', en: 'The centre of the circle of latitude 60° is not the centre of the sphere. It is not a great circle, and its γ\'\' is slanted to the surface.' }
    }
  ],
  ledger: [
    { v: 2.29, calc: () => 2 * Math.PI * Math.tan(20 * Math.PI / 180), note: 'height after one turn at β = 20°' },
    { v: 3.00, calc: () => 2 * Math.PI * Math.tan(25.5 * Math.PI / 180), note: 'height after one turn at β = 25.5°' },
    { v: 25.5, calc: () => Math.atan(3 / (2 * Math.PI)) * 180 / Math.PI, note: 'angle for one turn' },
    { v: 13.4, calc: () => Math.atan(3 / (4 * Math.PI)) * 180 / Math.PI, note: 'angle for two turns' },
    { v: 6.96, calc: () => Math.hypot(2 * Math.PI, 3), note: 'helix length, one turn' },
    { v: 12.92, calc: () => Math.hypot(4 * Math.PI, 3), note: 'helix length, two turns' },
    { v: 93, calc: () => 360 * Math.sin(15 * Math.PI / 180), note: 'sector angle at α = 15°' },
    { v: 46.6, calc: () => 180 * Math.sin(15 * Math.PI / 180), note: 'half sector angle' },
    { v: 47, calc: () => Math.ceil(2 * 180 * Math.sin(15 * Math.PI / 180)) / 2, note: 'first slider value (step 0.5) with self-crossing' },
    { v: 1.30, calc: () => 2.6 * Math.cos(60 * Math.PI / 180), note: 'closest distance to apex at β = 60°' },
    { v: 1.89, calc: () => 2.6 * Math.cos(60 * Math.PI / 180) / Math.cos(180 * Math.sin(15 * Math.PI / 180) * Math.PI / 180), note: 'distance of crossing point from apex' },
    { v: 10, calc: () => Math.hypot(8, 6), note: 'quiz 1 path length' },
    { v: 180, calc: () => 360 * Math.sin(30 * Math.PI / 180), note: 'quiz 2 sector angle' },
    { v: 312, calc: () => 360 * Math.cos(30 * Math.PI / 180), note: 'quiz 2 distractor' }
  ]
});
