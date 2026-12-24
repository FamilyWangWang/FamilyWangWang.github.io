/* G-D01 · Wissen: Kegelschnitte und Dandelin-Kugeln / 圆锥曲线与丹德林球 / Conic sections and Dandelin spheres */
Lab.deep({
  id: 'G-D01',
  lead: {
    de: 'Schneidet man einen Doppelkegel mit einer [[ebene|Ebene]], die nicht durch die Spitze geht, entsteht ein [[kegelschnitt|Kegelschnitt]]: Kreis, [[ellipse|Ellipse]], [[parabel|Parabel]] oder [[hyperbel|Hyperbel]]. Bei einem festen Kegel hängt die Art der Kurve nur von der Neigung der Ebene ab. Zwei eingepasste Kugeln zeigen, warum die Ellipse zwei [[brennpunkt|Brennpunkte]] mit fester Abstandssumme hat.',
    zh: '用一个不经过顶点的[[ebene|平面]]去截双圆锥，得到[[kegelschnitt|圆锥曲线]]：圆、[[ellipse|椭圆]]、[[parabel|抛物线]]或[[hyperbel|双曲线]]。对给定的圆锥，得到哪一种曲线只取决于平面的倾角。两个嵌进圆锥的球能说明：椭圆为什么有两个[[brennpunkt|焦点]]，而且到它们的距离之和不变。',
    en: 'If you cut a double cone with a [[ebene|plane]] that does not pass through the apex, you get a [[kegelschnitt|conic section]]: circle, [[ellipse|ellipse]], [[parabel|parabola]] or [[hyperbel|hyperbola]]. For a given cone, the type of curve depends only on the tilt of the plane. Two spheres fitted into the cone show why the ellipse has two [[brennpunkt|foci]] with a fixed sum of distances.'
  },
  seen: {
    de: `Im Labor stand ein Doppelkegel, dessen Mantellinien mit der Achse 30° bilden. Die Neigung β der Ebene wird gegen die Waagrechte gemessen. Am Anfang war β = 0° und der Abstand von der Spitze 20 cm: Der Schnitt war ein Kreis. Bei β = 20° hast du vorhergesagt, was passiert: Es entsteht eine Ellipse.

Dann hast du die Ebene immer weiter gekippt. Die Anzeige nannte jedes Mal den Namen der Kurve:

<table><tr><th>Neigung β</th><th>Kurve</th></tr><tr><td>0°</td><td>Kreis</td></tr><tr><td>5° bis 55°</td><td>Ellipse</td></tr><tr><td>60°</td><td>Parabel</td></tr><tr><td>65° bis 90°</td><td>Hyperbel</td></tr></table>

Bei der Hyperbel rückt das Labor die Ebene, wenn nötig, näher an die Spitze, damit beide Äste auf dem gezeichneten Kegel sichtbar bleiben.

In der Ansicht **Dandelin-Kugeln** (β = 30°, Abstand 12 cm) lagen zwei Kugeln im unteren Kegel. Du hast den Punkt P auf der Ellipse wandern lassen und dabei die Längen abgelesen:

<table><tr><th>Stellung von P</th><th>PF₁</th><th>PF₂</th><th>Summe</th></tr><tr><td>0°</td><td>8,4 cm</td><td>12,4 cm</td><td>20,8 cm</td></tr><tr><td>30°</td><td>11,6 cm</td><td>9,2 cm</td><td>20,8 cm</td></tr><tr><td>90°</td><td>16,4 cm</td><td>4,4 cm</td><td>20,8 cm</td></tr><tr><td>270°</td><td>4,4 cm</td><td>16,4 cm</td><td>20,8 cm</td></tr></table>

Die beiden Strecken ändern sich stark, ihre Summe gar nicht. Bei 90° und 270° liegt P an den Enden der langen Achse.`,
    zh: `实验室里有一个双圆锥，母线与轴成 30°。平面的倾角 β 是相对水平面量的。开始时 β = 0°，到顶点的距离是 20 cm：截线是圆。在 β = 20° 时你预测了结果：得到椭圆。

接着你把平面越倾越斜。读数每次都给出曲线的名称：

<table><tr><th>倾角 β</th><th>曲线</th></tr><tr><td>0°</td><td>圆</td></tr><tr><td>5° 到 55°</td><td>椭圆</td></tr><tr><td>60°</td><td>抛物线</td></tr><tr><td>65° 到 90°</td><td>双曲线</td></tr></table>

截出双曲线时，如有需要，实验室会把平面移近顶点，使两支曲线在画出的圆锥上都看得见。

在**丹德林球**视图中（β = 30°，距离 12 cm），下面的圆锥里嵌着两个球。你让点 P 在椭圆上移动，并读出长度：

<table><tr><th>P 的位置</th><th>PF₁</th><th>PF₂</th><th>和</th></tr><tr><td>0°</td><td>8.4 cm</td><td>12.4 cm</td><td>20.8 cm</td></tr><tr><td>30°</td><td>11.6 cm</td><td>9.2 cm</td><td>20.8 cm</td></tr><tr><td>90°</td><td>16.4 cm</td><td>4.4 cm</td><td>20.8 cm</td></tr><tr><td>270°</td><td>4.4 cm</td><td>16.4 cm</td><td>20.8 cm</td></tr></table>

两条线段的长度变化很大，它们的和却完全不变。在 90° 和 270° 处，P 位于长轴的两端。`,
    en: `In the lab there was a double cone whose generators make 30° with the axis. The tilt β of the plane is measured against the horizontal. At the start β = 0° and the distance from the apex was 20 cm: the section was a circle. At β = 20° you predicted what happens: you get an ellipse.

Then you tilted the plane further and further. The readout named the curve each time:

<table><tr><th>tilt β</th><th>curve</th></tr><tr><td>0°</td><td>circle</td></tr><tr><td>5° to 55°</td><td>ellipse</td></tr><tr><td>60°</td><td>parabola</td></tr><tr><td>65° to 90°</td><td>hyperbola</td></tr></table>

For a hyperbola the lab moves the plane closer to the apex if necessary, so that both branches stay visible on the cone as drawn.

In the view **Dandelin spheres** (β = 30°, distance 12 cm) two spheres sat in the lower cone. You let the point P travel along the ellipse and read off the lengths:

<table><tr><th>position of P</th><th>PF₁</th><th>PF₂</th><th>sum</th></tr><tr><td>0°</td><td>8.4 cm</td><td>12.4 cm</td><td>20.8 cm</td></tr><tr><td>30°</td><td>11.6 cm</td><td>9.2 cm</td><td>20.8 cm</td></tr><tr><td>90°</td><td>16.4 cm</td><td>4.4 cm</td><td>20.8 cm</td></tr><tr><td>270°</td><td>4.4 cm</td><td>16.4 cm</td><td>20.8 cm</td></tr></table>

The two segments change a lot, their sum not at all. At 90° and 270° P is at the ends of the long axis.`
  },
  why: {
    de: `**Warum gerade 60° die Grenze ist.** Die Mantellinien sind um 60° gegen die Waagrechte geneigt. Stell dir vor, du läufst auf jeder Mantellinie von der Spitze aus und suchst den Treffpunkt mit der Ebene.

<ul><li>Ist die Ebene flacher als 60°, trifft jede Mantellinie sie im unteren Kegel. Die Treffpunkte bilden eine geschlossene Kurve. Dass sie wirklich eine Ellipse ist, zeigt der Beweis unten.</li><li>Bei genau 60° ist eine Mantellinie parallel zur Ebene und trifft sie nie. Nahe dieser Richtung liegt der Treffpunkt beliebig weit weg: Die Kurve bleibt offen.</li><li>Ist die Ebene steiler, treffen manche Mantellinien sie erst in der Verlängerung über die Spitze hinaus, also im oberen Kegel. So entstehen zwei Äste.</li></ul>

**Zwei Kugeln im Kegel.** Jede Dandelin-[[kugel|Kugel]] berührt den Kegelmantel längs eines Kreises und die Ebene in einem Punkt: F₁ beziehungsweise F₂. Eine Kugel liegt oberhalb, die andere unterhalb der Ebene.

**Der Schlüsselsatz.** Von einem Punkt P außerhalb einer Kugel sind alle [[tangente|Tangentenabschnitte]] gleich lang. Denn jeder bildet mit dem Kugelradius ρ und der Strecke von P zum Mittelpunkt M ein rechtwinkliges Dreieck, seine Länge ist also √(PM² − ρ²). Anschaulich: Spannt man von einem Nagel aus Fäden straff an einen Ball, sind sie bis zum Berührpunkt alle gleich lang.

**Der Beweis.** P sei ein Punkt der Ellipse. Die Strecke PF₁ liegt in der Ebene, und die Ebene berührt die Kugel nur in F₁: PF₁ ist also ein Tangentenabschnitt. Die Mantellinie durch P berührt dieselbe Kugel in einem Punkt Q₁ des roten Kreises, also ist auch PQ₁ ein Tangentenabschnitt. Deshalb gilt PF₁ = PQ₁. Genauso folgt PF₂ = PQ₂ mit Q₂ auf dem blauen Kreis. P liegt zwischen Q₁ und Q₂ auf derselben Mantellinie, also ist PF₁ + PF₂ = Q₁Q₂. Weil der Kegel drehsymmetrisch ist, hat der Abstand der beiden Kreise auf jeder Mantellinie dieselbe Länge. Die Summe hängt daher nicht davon ab, wo P liegt.`,
    zh: `**为什么界限恰好是 60°。** 母线与水平面成 60°。想象你从顶点出发沿每一条母线走，寻找它和平面的交点。

<ul><li>平面比 60° 平缓时，每条母线都在下面的圆锥上与它相交。交点连成一条闭合曲线。它确实是椭圆，下面的证明会说明。</li><li>恰好 60° 时，有一条母线与平面平行，永远不相交。靠近这个方向时，交点可以任意远：曲线不闭合。</li><li>平面更陡时，有些母线要越过顶点向另一侧延长才碰到它，也就是在上面的圆锥上。于是出现两支。</li></ul>

**圆锥里的两个球。** 每个丹德林[[kugel|球]]沿一个圆与圆锥侧面相切，又在一点与平面相切：分别是 F₁ 和 F₂。一个球在平面上方，另一个在下方。

**关键定理。** 从球外一点 P 引出的所有[[tangente|切线段]]一样长。因为每条切线段都和球半径 ρ、P 到球心 M 的线段组成一个直角三角形，所以长度是 √(PM² − ρ²)。直观地说：从一颗钉子把几根细线绷紧、刚好贴到球上，它们到切点的长度都相同。

**证明。** 设 P 是椭圆上的一点。线段 PF₁ 在平面内，而平面与球只在 F₁ 相切：所以 PF₁ 是切线段。过 P 的母线与同一个球相切于红色圆上的点 Q₁，所以 PQ₁ 也是切线段。因此 PF₁ = PQ₁。同理 PF₂ = PQ₂，Q₂ 在蓝色圆上。P 在同一条母线上位于 Q₁ 和 Q₂ 之间，所以 PF₁ + PF₂ = Q₁Q₂。圆锥是旋转对称的，两个圆在每条母线上相距同样远。因此这个和与 P 的位置无关。`,
    en: `**Why exactly 60° is the limit.** The generators are tilted by 60° against the horizontal. Imagine walking from the apex along each generator and looking for the point where it meets the plane.

<ul><li>If the plane is flatter than 60°, every generator meets it on the lower cone. The meeting points form a closed curve. The proof below shows that it really is an ellipse.</li><li>At exactly 60° one generator is parallel to the plane and never meets it. Near this direction the meeting point is arbitrarily far away: the curve stays open.</li><li>If the plane is steeper, some generators meet it only when extended beyond the apex, that is, on the upper cone. So there are two branches.</li></ul>

**Two spheres in the cone.** Each Dandelin [[kugel|sphere]] touches the cone along a circle and the plane at one point: F₁ or F₂. One sphere lies above the plane, the other below it.

**The key theorem.** From a point P outside a sphere all [[tangente|tangent segments]] are equally long. For each forms a right-angled triangle with the sphere's radius ρ and the segment from P to the centre M, so its length is √(PM² − ρ²). Picture threads stretched taut from one nail so that they just touch a ball: up to the point of contact they are all equally long.

**The proof.** Let P be a point of the ellipse. The segment PF₁ lies in the plane, and the plane touches the sphere only at F₁: so PF₁ is a tangent segment. The generator through P touches the same sphere at a point Q₁ of the red circle, so PQ₁ is a tangent segment too. Therefore PF₁ = PQ₁. In the same way PF₂ = PQ₂ with Q₂ on the blue circle. P lies between Q₁ and Q₂ on the same generator, so PF₁ + PF₂ = Q₁Q₂. Since the cone is rotationally symmetric, the two circles are the same distance apart on every generator. So the sum does not depend on where P is.`
  },
  formula: {
    intro: {
      de: 'α ist der Winkel zwischen Mantellinie und Achse (hier 30°), e der Abstand der Ebene von der Spitze, β ihre Neigung. Für die Ellipse (β < 90° − α) gilt:',
      zh: 'α 是母线与轴的夹角（这里是 30°），e 是平面到顶点的距离，β 是平面的倾角。对椭圆（β < 90° − α）有：',
      en: 'α is the angle between generator and axis (here 30°), e the distance of the plane from the apex, β its tilt. For the ellipse (β < 90° − α):'
    },
    eq: 'PF₁ + PF₂ = L₂ − L₁ = 2a    t = e / (cos β ± sin α)    L = t · cos α',
    read: {
      de: 'PF eins plus PF zwei ist L zwei minus L eins, gleich zwei a. t ist e geteilt durch Kosinus beta plus oder minus Sinus alpha. L ist t mal Kosinus alpha.',
      zh: 'PF 一加 PF 二等于 L 二减 L 一，等于二 a。t 等于 e 除以余弦贝塔加减正弦阿尔法的结果。L 等于 t 乘以余弦阿尔法。',
      en: 'PF one plus PF two equals L two minus L one, equals two a. t is e divided by cosine beta plus or minus sine alpha. L is t times cosine alpha.'
    },
    symbols: [
      ['PF₁, PF₂', { de: 'Abstände des Kurvenpunkts P zu den Brennpunkten (cm)', zh: '曲线上的点 P 到两个焦点的距离（cm）', en: 'distances of the curve point P from the foci (cm)' }],
      ['a', { de: 'große Halbachse der Ellipse (cm)', zh: '椭圆的半长轴（cm）', en: 'semi-major axis of the ellipse (cm)' }],
      ['t', { de: 'Abstand eines Kugelmittelpunkts von der Spitze: + für die kleine, − für die große Kugel (cm)', zh: '球心到顶点的距离：小球取 +，大球取 −（cm）', en: 'distance of a sphere centre from the apex: + for the small sphere, − for the large one (cm)' }],
      ['L₁, L₂', { de: 'Länge der Mantellinie von der Spitze bis zum Berührkreis (cm)', zh: '母线上从顶点到切圆的长度（cm）', en: 'length of the generator from the apex to the circle of contact (cm)' }]
    ],
    example: {
      de: `**β = 30°, α = 30°, e = 12 cm:** Kleine Kugel: t = 12 / (cos 30° + sin 30°) ≈ 8,8 cm, L₁ ≈ 7,6 cm. Große Kugel: t = 12 / (cos 30° − sin 30°) ≈ 32,8 cm, L₂ ≈ 28,4 cm. Also PF₁ + PF₂ = L₂ − L₁ ≈ 20,8 cm, genau wie im Labor.

**Die Brennpunkte:** An einem Ende der langen Achse misst man 16,4 cm und 4,4 cm. Die Brennpunkte liegen also 16,4 cm − 4,4 cm = 12,0 cm voneinander entfernt.`,
      zh: `**β = 30°，α = 30°，e = 12 cm：** 小球：t = 12 / (cos 30° + sin 30°) ≈ 8.8 cm，L₁ ≈ 7.6 cm。大球：t = 12 / (cos 30° − sin 30°) ≈ 32.8 cm，L₂ ≈ 28.4 cm。所以 PF₁ + PF₂ = L₂ − L₁ ≈ 20.8 cm，与实验室完全一致。

**两个焦点：** 在长轴的一端量得 16.4 cm 和 4.4 cm。所以两个焦点相距 16.4 cm − 4.4 cm = 12.0 cm。`,
      en: `**β = 30°, α = 30°, e = 12 cm:** Small sphere: t = 12 / (cos 30° + sin 30°) ≈ 8.8 cm, L₁ ≈ 7.6 cm. Large sphere: t = 12 / (cos 30° − sin 30°) ≈ 32.8 cm, L₂ ≈ 28.4 cm. So PF₁ + PF₂ = L₂ − L₁ ≈ 20.8 cm, just as in the lab.

**The foci:** at one end of the long axis you measure 16.4 cm and 4.4 cm. So the foci are 16.4 cm − 4.4 cm = 12.0 cm apart.`
    },
    deeper: {
      de: `**Die Grenze als Rechnung.** Der Punkt, an dem die Mantellinie mit dem Drehwinkel θ die Ebene trifft, hat von der Spitze den gerichteten Abstand s = e / (cos β · cos α − sin β · sin α · sin θ). Der kleinste Wert des Nenners ist nach dem Additionstheorem cos(β + α). Ist β + α < 90°, bleibt der Nenner immer positiv (Ellipse). Bei β + α = 90° wird er einmal null (Parabel). Darüber wechselt er das Vorzeichen: s < 0 bedeutet oberer Kegel (Hyperbel).

**Woher t kommt.** Der Mittelpunkt liegt auf der Achse. Sein Abstand zum Kegelmantel ist t · sin α, sein Abstand zur Ebene |e − t · cos β|. Für eine Kugel, die beide berührt, sind sie gleich.`,
      zh: `**用计算表示界限。** 转角为 θ 的母线与平面的交点到顶点的有向距离是 s = e / (cos β · cos α − sin β · sin α · sin θ)。由两角和公式，分母的最小值是 cos(β + α)。β + α < 90° 时分母恒为正（椭圆）。β + α = 90° 时它有一处为零（抛物线）。再大时它会变号：s < 0 表示交点在上面的圆锥上（双曲线）。

**t 是怎么来的。** 球心在轴上。它到圆锥侧面的距离是 t · sin α，到平面的距离是 |e − t · cos β|。球要同时与两者相切，这两个距离就相等。`,
      en: `**The limit as a calculation.** The point where the generator with rotation angle θ meets the plane has the directed distance s = e / (cos β · cos α − sin β · sin α · sin θ) from the apex. By the addition theorem the smallest value of the denominator is cos(β + α). If β + α < 90°, the denominator is always positive (ellipse). At β + α = 90° it is zero once (parabola). Beyond that it changes sign: s < 0 means the upper cone (hyperbola).

**Where t comes from.** The centre lies on the axis. Its distance from the cone surface is t · sin α, its distance from the plane |e − t · cos β|. For a sphere touching both, they are equal.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine gekippte Ebene gibt eine Eiform, weil der Kegel unten breiter ist.“', zh: '“平面倾斜后截出的是蛋形，因为圆锥下面更宽。”', en: '"A tilted plane gives an egg shape, because the cone is wider at the bottom."' },
      fix: {
        de: 'Die Kurve ist eine echte Ellipse mit zwei Symmetrieachsen. In PF₁ + PF₂ = konstant kann man F₁ und F₂ vertauschen: Deshalb sind beide Enden gleich geformt, keines ist spitzer. Nur liegt die Mitte der Ellipse nicht auf der Kegelachse.',
        zh: '截线是真正的椭圆，有两条对称轴。在 PF₁ + PF₂ = 常数中，F₁ 和 F₂ 可以互换：所以两端形状相同，没有哪一端更尖。只是椭圆的中心不在圆锥的轴上。',
        en: 'The curve is a true ellipse with two axes of symmetry. In PF₁ + PF₂ = constant you can swap F₁ and F₂: so both ends have the same shape, neither is sharper. Only the centre of the ellipse does not lie on the axis of the cone.'
      }
    },
    {
      claim: { de: '„Die Brennpunkte sind die Mittelpunkte der Kugeln oder die Punkte, an denen die Achse die Ebene trifft.“', zh: '“焦点是两个球的球心，或者轴与平面的交点。”', en: '"The foci are the centres of the spheres, or the point where the axis meets the plane."' },
      fix: {
        de: 'Die Brennpunkte sind die Berührpunkte der Kugeln mit der Ebene. Die Mittelpunkte liegen nicht in der Ebene. Die Achse schneidet die Ebene nur in einem Punkt, und bei einer gekippten Ebene ist er keiner der Brennpunkte.',
        zh: '焦点是球与平面的切点。球心不在平面内。轴与平面只交于一点，平面倾斜时它不是任何一个焦点。',
        en: 'The foci are the points where the spheres touch the plane. The centres do not lie in the plane. The axis meets the plane at only one point, and for a tilted plane it is neither focus.'
      }
    },
    {
      claim: { de: '„Eine Parabel ist ein Ast einer Hyperbel.“', zh: '“抛物线就是双曲线的一支。”', en: '"A parabola is one branch of a hyperbola."' },
      fix: {
        de: 'Die Parabel entsteht nur, wenn die Ebene genau parallel zu einer Mantellinie ist, und trifft nur einen Kegel. Ein Hyperbelast nähert sich im Unendlichen zwei Geraden (Asymptoten), eine Parabel hat keine.',
        zh: '只有当平面恰好平行于一条母线时才出现抛物线，它只截到一个圆锥。双曲线的每一支在无穷远处趋近两条直线（渐近线），抛物线没有渐近线。',
        en: 'A parabola arises only when the plane is exactly parallel to a generator, and it meets only one cone. A hyperbola branch approaches two straight lines (asymptotes) far away, a parabola has none.'
      }
    },
    {
      claim: { de: '„PF₁ + PF₂ ist für jede Ellipse aus diesem Kegel gleich.“', zh: '“这个圆锥截出的所有椭圆，PF₁ + PF₂ 都相同。”', en: '"PF₁ + PF₂ is the same for every ellipse from this cone."' },
      fix: {
        de: 'Konstant ist die Summe nur auf einer festen Ellipse. Änderst du nur die Neigung oder nur den Abstand der Ebene, entstehen andere Kugeln und eine andere Summe.',
        zh: '只有在同一个固定的椭圆上，这个和才不变。只改变平面的倾角，或只改变它的距离，球就不同，和也随之不同。',
        en: 'The sum is constant only on one fixed ellipse. If you change only the tilt or only the distance of the plane, you get different spheres and a different sum.'
      }
    }
  ],
  life: {
    de: `**Gärtnerkonstruktion:** Zwei Pflöcke, eine an beiden befestigte Schnur, die länger ist als der Abstand der Pflöcke, und ein Stab, der sie straff hält, zeichnen eine Ellipse.

**Himmel:** Planeten laufen nach Keplers erstem Gesetz in guter Näherung auf Ellipsen, die Sonne steht in einem Brennpunkt.

**Licht:** Eine Lampe mit rundem, oben und unten offenem Schirm wirft an die Wand helle Flächen mit Hyperbelrändern, wenn die Wand parallel zur Schirmachse steht und die kleine Lichtquelle auf dieser Achse sitzt.

**Spiegel:** Eine Satellitenschüssel ist ein Ausschnitt aus der Fläche, die eine um ihre Achse gedrehte Parabel bildet. Strahlen, die parallel zur Achse einfallen, werden in ihrem Brennpunkt gesammelt.

Als Nächstes erforschst du neue Körper: in der Lektion **Archimedische Körper: Ecken abschneiden**.`,
    zh: `**园丁画法：** 两根木桩、一根两端系在桩上且长于两桩间距的绳子和一根把绳子绷紧的棍子，就能画出椭圆。

**天空：** 按开普勒第一定律，行星很好地近似沿椭圆运动，太阳位于一个焦点上。

**灯光：** 上下开口的圆形灯罩，如果墙面平行于灯罩的轴，很小的光源又位于这条轴上，它在墙上投出的亮区边缘就是双曲线。

**反射镜：** 卫星天线的形状是旋转抛物面的一部分。平行于轴射来的射线被汇聚到它的焦点。

接下来你将认识新的立体：课程**阿基米德立体：截去顶点**。`,
    en: `**Gardener's construction:** two pegs, a string fixed to both that is longer than the distance between them, and a stick that keeps it taut draw an ellipse.

**Sky:** by Kepler's first law planets move to a good approximation on ellipses, with the Sun at one focus.

**Light:** a lamp with a round shade open at the top and bottom throws bright areas with hyperbolic edges on the wall, if the wall is parallel to the axis of the shade and the small light source sits on that axis.

**Mirrors:** a satellite dish is a piece of the surface formed by rotating a parabola about its axis. Rays arriving parallel to the axis are collected at its focus.

Next you explore new solids: in the lesson **Archimedean solids: cutting off corners**.`
  },
  quiz: [
    {
      q: { de: 'Bei einem anderen Doppelkegel bilden die Mantellinien mit der Achse 40°. Eine Ebene, die nicht durch die Spitze geht, ist um 55° gegen die Waagrechte geneigt (die Achse steht senkrecht). Welche Kurve entsteht?', zh: '另一个双圆锥的母线与轴成 40°。一个不经过顶点的平面与水平面成 55°（轴是竖直的）。得到什么曲线？', en: 'On another double cone the generators make 40° with the axis. A plane not through the apex is tilted by 55° against the horizontal (the axis is vertical). What curve results?' },
      options: [
        { de: 'Eine Hyperbel', zh: '双曲线', en: 'A hyperbola' },
        { de: 'Eine Parabel', zh: '抛物线', en: 'A parabola' },
        { de: 'Eine Ellipse', zh: '椭圆', en: 'An ellipse' }
      ],
      answer: 0,
      explain: { de: 'Die Mantellinien sind um 90° − 40° = 50° gegen die Waagrechte geneigt. Die Ebene ist mit 55° steiler, sie trifft beide Kegel.', zh: '母线与水平面成 90° − 40° = 50°。平面为 55°，更陡，会截到两个圆锥。', en: 'The generators are tilted by 90° − 40° = 50° against the horizontal. At 55° the plane is steeper and meets both cones.' }
    },
    {
      q: { de: 'Für eine Ellipse mit den Brennpunkten F₁ und F₂ gilt PF₁ + PF₂ = 10 cm. Ein Punkt P der Ellipse hat PF₁ = 3 cm. Wie lang ist PF₂?', zh: '一个以 F₁、F₂ 为焦点的椭圆满足 PF₁ + PF₂ = 10 cm。椭圆上某点 P 有 PF₁ = 3 cm。PF₂ 是多长？', en: 'An ellipse with foci F₁ and F₂ has PF₁ + PF₂ = 10 cm. A point P of the ellipse has PF₁ = 3 cm. How long is PF₂?' },
      options: [
        { de: '7 cm', zh: '7 cm', en: '7 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '13 cm', zh: '13 cm', en: '13 cm' }
      ],
      answer: 0,
      explain: { de: 'Die Summe ist auf der ganzen Ellipse gleich: PF₂ = 10 cm − 3 cm = 7 cm.', zh: '整个椭圆上的和都相同：PF₂ = 10 cm − 3 cm = 7 cm。', en: 'The sum is the same on the whole ellipse: PF₂ = 10 cm − 3 cm = 7 cm.' }
    },
    {
      q: { de: 'Warum ist im Dandelin-Beweis PF₁ genauso lang wie PQ₁?', zh: '在丹德林的证明中，为什么 PF₁ 和 PQ₁ 一样长？', en: 'Why is PF₁ as long as PQ₁ in Dandelin\'s proof?' },
      options: [
        { de: 'Beide sind Tangentenabschnitte von P an dieselbe Kugel.', zh: '两者都是从 P 到同一个球的切线段。', en: 'Both are tangent segments from P to the same sphere.' },
        { de: 'Beide sind Radien derselben Kugel.', zh: '两者都是同一个球的半径。', en: 'Both are radii of the same sphere.' },
        { de: 'F₁ und Q₁ sind derselbe Punkt.', zh: 'F₁ 和 Q₁ 是同一个点。', en: 'F₁ and Q₁ are the same point.' }
      ],
      answer: 0,
      explain: { de: 'PF₁ berührt die Kugel in F₁, die Mantellinie PQ₁ in Q₁. Von einem Punkt aus sind alle Tangentenabschnitte an eine Kugel gleich lang.', zh: 'PF₁ 在 F₁ 处与球相切，母线上的 PQ₁ 在 Q₁ 处与球相切。从同一点到一个球的所有切线段一样长。', en: 'PF₁ touches the sphere at F₁, the generator segment PQ₁ at Q₁. From one point all tangent segments to a sphere are equally long.' }
    }
  ],
  ledger: [
    { v: 8.4, calc: () => 100 * (0.12 / 0.75 - 0.12 / (Math.cos(Math.PI / 6) + 0.5) * Math.cos(Math.PI / 6)), note: 'PF1 at 0°' },
    { v: 12.4, calc: () => 100 * (0.12 / (Math.cos(Math.PI / 6) - 0.5) * Math.cos(Math.PI / 6) - 0.12 / 0.75), note: 'PF2 at 0°' },
    { v: 11.6, calc: () => 100 * (0.12 / 0.625 - 0.12 / (Math.cos(Math.PI / 6) + 0.5) * Math.cos(Math.PI / 6)), note: 'PF1 at 30°' },
    { v: 9.2, calc: () => 100 * (0.12 / (Math.cos(Math.PI / 6) - 0.5) * Math.cos(Math.PI / 6) - 0.12 / 0.625), note: 'PF2 at 30°' },
    { v: 16.4, calc: () => 100 * (0.24 - 0.12 / (Math.cos(Math.PI / 6) + 0.5) * Math.cos(Math.PI / 6)), note: 'PF1 at 90°' },
    { v: 4.4, calc: () => 100 * (0.12 / (Math.cos(Math.PI / 6) - 0.5) * Math.cos(Math.PI / 6) - 0.24), note: 'PF2 at 90°' },
    { v: 20.8, calc: () => 12 * Math.cos(Math.PI / 6) * (1 / (Math.cos(Math.PI / 6) - 0.5) - 1 / (Math.cos(Math.PI / 6) + 0.5)), note: 'sum' },
    { v: 8.8, calc: () => 12 / (Math.cos(Math.PI / 6) + 0.5), note: 't small' },
    { v: 7.6, calc: () => 12 / (Math.cos(Math.PI / 6) + 0.5) * Math.cos(Math.PI / 6), note: 'L1' },
    { v: 32.8, calc: () => 12 / (Math.cos(Math.PI / 6) - 0.5), note: 't large' },
    { v: 28.4, calc: () => 12 / (Math.cos(Math.PI / 6) - 0.5) * Math.cos(Math.PI / 6), note: 'L2' },
    { v: 12.0, calc: () => 16.4 - 4.4, note: 'focal distance' },
    { v: 50, calc: () => 90 - 40, note: 'quiz 1 generator slope' },
    { v: 7, calc: () => 10 - 3, note: 'quiz 2' }
  ]
});
