/* O-D15 · Wissen: Hohlspiegel und Parabolspiegel / 凹面镜与抛物面镜 / Concave and parabolic mirrors */
Lab.deep({
  id: 'O-D15',
  lead: {
    de: 'Ein Hohlspiegel lenkt Licht, das parallel zur [[optische_achse|optischen Achse]] ankommt, zur Achse hin. Ob sich dabei wirklich alle Strahlen in **einem** [[brennpunkt|Brennpunkt]] treffen, hängt von der Form ab: beim Kugelspiegel nur ungefähr und nur nahe der Achse, beim [[parabolspiegel|Parabolspiegel]] genau.',
    zh: '凹面镜把平行于[[optische_achse]]入射的光反射向光轴。所有光线是否真的会聚在**一个**[[brennpunkt]]上，取决于镜面形状：球面镜只在靠近光轴处近似成立，[[parabolspiegel]]则严格成立。',
    en: 'A concave mirror redirects light arriving parallel to the [[optische_achse|optical axis]] towards the axis. Whether all rays really meet at **one** [[brennpunkt|focal point]] depends on the shape: with a spherical mirror only roughly and only near the axis, with a [[parabolspiegel|parabolic mirror]] exactly.'
  },
  seen: {
    de: `Du hast einen Spiegel mit dem Radius R = 100 cm untersucht. Die Strahlen kamen parallel zur Achse, und der Regler **größte Strahlhöhe** bestimmte, wie weit außen die äußersten auf den Spiegel treffen. Die Anzeige und das Diagramm gaben an, in welchem Abstand vom Scheitel (der Spiegelmitte) diese Strahlen die Achse schneiden.

Am Anfang war der Kugelspiegel nur bis 20 cm Höhe beleuchtet. Die äußersten Strahlen schnitten die Achse bei 49,0 cm, fast genau bei den 50 cm der achsennahen Strahlen. Als du bis 80 cm geöffnet hast, rutschte der Schnittpunkt auf **16,7 cm**: ein Unterschied von 33,3 cm.

<table><tr><th>Strahlhöhe h</th><th>Kugelspiegel</th><th>Parabolspiegel</th></tr><tr><td>10 cm</td><td>49,7 cm</td><td>50 cm</td></tr><tr><td>20 cm</td><td>49,0 cm</td><td>50 cm</td></tr><tr><td>40 cm</td><td>45,4 cm</td><td>50 cm</td></tr><tr><td>60 cm</td><td>37,5 cm</td><td>50 cm</td></tr><tr><td>80 cm</td><td>16,7 cm</td><td>50 cm</td></tr></table>

Dann hast du vorhergesagt und geprüft, was ein Parabolspiegel mit gleichem Scheitelradius macht. Selbst in 80 cm Höhe liefen die Strahlen durch den Brennpunkt bei 50 cm. Im Diagramm wurde aus der gebogenen Kurve eine senkrechte Gerade.`,
    zh: `你研究的是一面半径 R = 100 cm 的镜子。光线平行于光轴射来，滑块**最大光线高度**决定最外侧的光线打在镜面上离轴多远。读数和图表给出这些光线在离顶点（镜面中心）多远处与光轴相交。

一开始球面镜只照到 20 cm 高。最外侧的光线在 49.0 cm 处与光轴相交，几乎就是近轴光线的 50 cm。当你把开口加大到 80 cm，交点移到了 **16.7 cm**：相差 33.3 cm。

<table><tr><th>光线高度 h</th><th>球面镜</th><th>抛物面镜</th></tr><tr><td>10 cm</td><td>49.7 cm</td><td>50 cm</td></tr><tr><td>20 cm</td><td>49.0 cm</td><td>50 cm</td></tr><tr><td>40 cm</td><td>45.4 cm</td><td>50 cm</td></tr><tr><td>60 cm</td><td>37.5 cm</td><td>50 cm</td></tr><tr><td>80 cm</td><td>16.7 cm</td><td>50 cm</td></tr></table>

接着你先预测、再验证了顶点曲率半径相同的抛物面镜会怎样。即使在 80 cm 高处，光线仍通过 50 cm 处的焦点。图表中弯曲的曲线变成了一条竖直线。`,
    en: `You studied a mirror with radius R = 100 cm. The rays arrived parallel to the axis, and the slider **Largest ray height** set how far out the outermost ones hit the mirror. The readout and the diagram told you at what distance from the vertex (the middle of the mirror) these rays cross the axis.

At first the spherical mirror was lit only up to 20 cm height. The outermost rays crossed the axis at 49.0 cm, almost at the 50 cm of the rays near the axis. When you opened up to 80 cm, the crossing point slid to **16.7 cm**: a difference of 33.3 cm.

<table><tr><th>ray height h</th><th>spherical</th><th>parabolic</th></tr><tr><td>10 cm</td><td>49.7 cm</td><td>50 cm</td></tr><tr><td>20 cm</td><td>49.0 cm</td><td>50 cm</td></tr><tr><td>40 cm</td><td>45.4 cm</td><td>50 cm</td></tr><tr><td>60 cm</td><td>37.5 cm</td><td>50 cm</td></tr><tr><td>80 cm</td><td>16.7 cm</td><td>50 cm</td></tr></table>

Then you predicted and checked what a parabolic mirror with the same vertex radius does. Even at 80 cm height the rays passed through the focus at 50 cm. In the diagram the bent curve became a vertical straight line.`
  },
  why: {
    de: `Für jeden einzelnen Strahl gilt das [[reflexionsgesetz|Reflexionsgesetz]]: Einfallswinkel gleich Reflexionswinkel, beide gemessen zum **Lot**, also zur Senkrechten auf der Spiegelfläche im Auftreffpunkt. Die Form des Spiegels legt fest, wie das Lot an jeder Stelle steht, und damit, wohin der Strahl läuft.

Beim **Kugelspiegel** ist das Lot besonders einfach: Es ist der Radius, der vom Auftreffpunkt zum Krümmungsmittelpunkt M führt. M liegt 100 cm vor dem Scheitel auf der Achse. Ein Strahl nahe der Achse trifft den Spiegel fast senkrecht, wird nur wenig geknickt und kreuzt die Achse etwa in der Mitte zwischen M und dem Spiegel. Je weiter außen er auftrifft, desto schräger steht das Lot, desto stärker wird er abgelenkt und desto näher am Spiegel kreuzt er die Achse. Deshalb entsteht kein scharfer Punkt, sondern ein verschmierter Lichtfleck: die [[sphaerische_aberration|sphärische Aberration]].

Der **Parabolspiegel** ist außen flacher gekrümmt als die Kugel. Genau diese kleine Abflachung sorgt dafür, dass auch die Randstrahlen den Brennpunkt treffen. Stell dir Läufer vor, die nebeneinander in einer Reihe starten, an einer gebogenen Bande wenden und zum selben Ziel laufen: Bei der Parabel ist für alle der Weg gleich lang, sie kommen gleichzeitig an. Bei Lichtwellen heißt das: Sie treffen im Brennpunkt im gleichen Takt ein und verstärken sich.`,
    zh: `每一条光线都遵守[[reflexionsgesetz]]：入射角等于反射角，两者都从**法线**量起，也就是从入射点处垂直于镜面的直线量起。镜面形状决定了各处法线的方向，也就决定了光线往哪里走。

**球面镜**的法线特别简单：它就是从入射点指向曲率中心 M 的半径。M 位于光轴上，在顶点前方 100 cm 处。靠近光轴的光线几乎垂直打在镜面上，只偏折一点点，大约在 M 和镜面的正中间与光轴相交。入射点越靠外，法线越倾斜，偏折越强，与光轴的交点就越靠近镜面。所以形成的不是清晰的一点，而是一片模糊的光斑：[[sphaerische_aberration]]。

**抛物面镜**的外侧比球面弯得平缓一些。正是这一点点平缓，使边缘光线也能打中焦点。想象一排并肩起跑的运动员，碰到一道弯曲的挡板后折返，跑向同一个终点：对抛物线来说，所有人的路程一样长，同时到达。对光波而言就是：它们以相同的步调到达焦点，互相加强。`,
    en: `Every single ray obeys the [[reflexionsgesetz|law of reflection]]: the angle of incidence equals the angle of reflection, both measured from the **normal**, the line perpendicular to the mirror surface at the point of impact. The shape of the mirror fixes the direction of the normal at each point, and so where the ray goes.

For a **spherical mirror** the normal is especially simple: it is the radius from the point of impact to the centre of curvature M. M lies on the axis, 100 cm in front of the vertex. A ray near the axis hits the mirror almost head-on, is bent only a little and crosses the axis about halfway between M and the mirror. The further out it hits, the more tilted the normal, the more strongly it is deflected and the closer to the mirror it crosses the axis. So there is no sharp point but a smeared patch of light: [[sphaerische_aberration|spherical aberration]].

The **parabolic mirror** is curved more gently towards the outside than the sphere. Exactly this slight flattening makes the marginal rays hit the focus too. Picture runners who start side by side in a row, turn at a curved barrier and run to the same finish: with a parabola the path is equally long for all, so they arrive together. For light waves this means they arrive at the focus in step and reinforce each other.`
  },
  formula: {
    intro: {
      de: `Den Schnittpunkt beim Kugelspiegel kannst du selbst herleiten. Ein achsenparalleler Strahl trifft in der Höhe h im Punkt P auf. Das Lot ist der Radius MP, der Einfallswinkel heißt θ. Es ist sin θ = h / R.

Der Winkel bei M zwischen Achse und MP ist ebenfalls θ (Wechselwinkel an Parallelen). Nach dem Reflexionsgesetz ist auch der Winkel bei P zwischen MP und dem reflektierten Strahl θ. Schneidet dieser die Achse in S, so ist das Dreieck MPS **gleichschenklig**. Das Lot von S auf MP halbiert die Grundseite, also gilt MS · cos θ = R / 2. Der Abstand vom Scheitel ist x = R − MS.`,
      zh: `球面镜的交点你可以自己推导。一条平行于光轴的光线在高度 h 处打在 P 点。法线就是半径 MP，入射角记作 θ，且 sin θ = h / R。

在 M 处，光轴与 MP 的夹角也是 θ（平行线的内错角）。根据反射定律，在 P 处 MP 与反射光线的夹角同样是 θ。设反射光线与光轴交于 S，则三角形 MPS 是**等腰三角形**。从 S 向 MP 作垂线会平分底边，所以 MS · cos θ = R / 2。到顶点的距离是 x = R − MS。`,
      en: `You can derive the crossing point for the spherical mirror yourself. A ray parallel to the axis hits at height h at the point P. The normal is the radius MP, and the angle of incidence is called θ. We have sin θ = h / R.

The angle at M between the axis and MP is also θ (alternate angles at parallel lines). By the law of reflection the angle at P between MP and the reflected ray is θ too. If this ray crosses the axis at S, the triangle MPS is **isosceles**. The perpendicular from S onto MP halves the base, so MS · cos θ = R / 2. The distance from the vertex is x = R − MS.`
    },
    eq: 'x = R − R / (2 · cos θ),  sin θ = h / R',
    read: {
      de: 'x gleich R minus R durch zwei mal Kosinus Theta; Sinus Theta gleich h durch R.',
      zh: 'x 等于 R 减去 R 除以二倍的余弦 θ；正弦 θ 等于 h 除以 R。',
      en: 'x equals R minus R over two times cosine theta; sine theta equals h over R.'
    },
    symbols: [
      ['x', { de: 'Abstand vom Scheitel, in dem der reflektierte Strahl die Achse schneidet (cm)', zh: '反射光线与光轴的交点到顶点的距离（cm）', en: 'distance from the vertex at which the reflected ray crosses the axis (cm)' }],
      ['R', { de: 'Krümmungsradius des Spiegels (cm)', zh: '镜面的曲率半径（cm）', en: 'radius of curvature of the mirror (cm)' }],
      ['h', { de: 'Strahlhöhe: Abstand des einfallenden Strahls von der Achse (cm)', zh: '光线高度：入射光线到光轴的距离（cm）', en: 'ray height: distance of the incoming ray from the axis (cm)' }],
      ['θ', { de: 'Einfallswinkel zum Lot', zh: '相对于法线的入射角', en: 'angle of incidence to the normal' }]
    ],
    example: {
      de: `Für h = 80 cm ist sin θ = 80 / 100 = 0,8, also cos θ = 0,6. Damit ist MS = 100 cm / 1,2 = 83,3 cm und x = 100 cm − 83,3 cm = **16,7 cm**, wie in der Anzeige.

Für h = 60 cm ist cos θ = 0,8 und x = 100 cm − 62,5 cm = **37,5 cm**.

Ganz nahe der Achse ist θ fast null und cos θ fast 1. Dann wird x = R − R / 2 = R / 2. Die bekannte Regel für die [[brennweite|Brennweite]], **f = R / 2 = 50 cm**, ist also der Grenzfall für achsennahe Strahlen.`,
      zh: `h = 80 cm 时，sin θ = 80 / 100 = 0.8，所以 cos θ = 0.6。于是 MS = 100 cm / 1.2 = 83.3 cm，x = 100 cm − 83.3 cm = **16.7 cm**，与读数一致。

h = 60 cm 时，cos θ = 0.8，x = 100 cm − 62.5 cm = **37.5 cm**。

非常靠近光轴时，θ 几乎为零，cos θ 几乎为 1。这时 x = R − R / 2 = R / 2。可见熟悉的[[brennweite]]公式 **f = R / 2 = 50 cm** 是近轴光线的极限情形。`,
      en: `For h = 80 cm, sin θ = 80 / 100 = 0.8, so cos θ = 0.6. Then MS = 100 cm / 1.2 = 83.3 cm and x = 100 cm − 83.3 cm = **16.7 cm**, as in the readout.

For h = 60 cm, cos θ = 0.8 and x = 100 cm − 62.5 cm = **37.5 cm**.

Very close to the axis θ is almost zero and cos θ almost 1. Then x = R − R / 2 = R / 2. So the familiar rule for the [[brennweite|focal length]], **f = R / 2 = 50 cm**, is the limiting case for rays near the axis.`
    },
    deeper: {
      de: 'Warum trifft die Parabel genau? Ihr Querschnitt ist x = h² / (2R), der Brennpunkt F liegt bei x = R / 2, die Leitgerade bei x = −R / 2. Jeder Punkt P der Parabel ist von F so weit entfernt wie von der Leitgeraden: PF = x + R / 2. Ein achsenparalleler Strahl, der bei x = L startet, legt bis P die Strecke L − x zurück und danach x + R / 2. Zusammen sind das L + R / 2, für jede Höhe gleich. Für h = 80 cm: x = 32 cm und PF = 82 cm.',
      zh: '抛物面为什么能严格会聚？它的截面是 x = h² / (2R)，焦点 F 在 x = R / 2，准线在 x = −R / 2。抛物线上每一点 P 到 F 的距离等于到准线的距离：PF = x + R / 2。一条从 x = L 出发、平行于光轴的光线，到达 P 走了 L − x，之后再走 x + R / 2。总路程是 L + R / 2，对任何高度都相同。h = 80 cm 时：x = 32 cm，PF = 82 cm。',
      en: 'Why is the parabola exact? Its cross-section is x = h² / (2R), the focus F is at x = R / 2 and the directrix at x = −R / 2. Every point P of the parabola is as far from F as from the directrix: PF = x + R / 2. A ray parallel to the axis starting at x = L travels L − x to reach P and then x + R / 2. Together that is L + R / 2, the same for every height. For h = 80 cm: x = 32 cm and PF = 82 cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Kugelspiegel laufen alle achsenparallelen Strahlen durch den Punkt bei R / 2.“', zh: '“球面镜把所有平行于光轴的光线都会聚到 R / 2 处。”', en: '"A spherical mirror sends all rays parallel to the axis through the point at R / 2."' },
      fix: {
        de: 'f = R / 2 ist eine Näherung für achsennahe Strahlen. In 20 cm Höhe fehlt nur 1,0 cm, in 80 cm Höhe sind es 33,3 cm.',
        zh: 'f = R / 2 只是近轴光线的近似。在 20 cm 高处只差 1.0 cm，在 80 cm 高处却差 33.3 cm。',
        en: 'f = R / 2 is an approximation for rays near the axis. At 20 cm height only 1.0 cm is missing, at 80 cm height it is 33.3 cm.'
      }
    },
    {
      claim: { de: '„Der Brennpunkt liegt im Krümmungsmittelpunkt M.“', zh: '“焦点就在曲率中心 M 处。”', en: '"The focal point is at the centre of curvature M."' },
      fix: {
        de: 'M ist vom Scheitel R entfernt, der Brennpunkt nur R / 2. Ein Strahl, der **von M kommt**, trifft den Kugelspiegel senkrecht und läuft denselben Weg zurück.',
        zh: 'M 到顶点的距离是 R，而焦点到顶点只有 R / 2。**从 M 发出**的光线垂直打在球面镜上，沿原路返回。',
        en: 'M is a distance R from the vertex, the focus only R / 2. A ray **coming from M** hits the spherical mirror head-on and goes back the way it came.'
      }
    },
    {
      claim: { de: '„Ein Parabolspiegel bündelt Licht aus jeder Richtung in seinem Brennpunkt.“', zh: '“抛物面镜能把任何方向来的光都会聚到焦点。”', en: '"A parabolic mirror focuses light from any direction at its focus."' },
      fix: {
        de: 'Das gilt nur für Strahlen **parallel zur Achse**. Kommt das Licht schräg, liegt der helle Fleck neben dem Brennpunkt und wird unscharf. Darum muss eine Satellitenschüssel genau ausgerichtet werden.',
        zh: '只有**平行于光轴**的光线才如此。斜着射来的光，亮斑会偏离焦点，而且变得模糊。所以卫星天线必须精确对准。',
        en: 'This holds only for rays **parallel to the axis**. If the light comes in at a slant, the bright spot lies beside the focus and becomes blurred. That is why a satellite dish has to be aligned precisely.'
      }
    },
    {
      claim: { de: '„Die Parabel ist immer die bessere Wahl.“', zh: '“抛物面总是更好的选择。”', en: '"The parabola is always the better choice."' },
      fix: {
        de: 'Ihr Vorteil zählt nur, wenn die Randstrahlen des Kugelspiegels für den Zweck merklich danebengehen. Bei schmalen Bündeln nahe der Achse sind Kugel und Parabel fast gleich, und der Kugelspiegel ist einfacher herzustellen.',
        zh: '只有当球面镜的边缘光线偏差大到影响使用时，抛物面的优势才有意义。对靠近光轴的细光束，球面和抛物面几乎一样，而球面镜更容易制造。',
        en: 'Its advantage only counts when the marginal rays of a spherical mirror would miss by too much for the purpose. For narrow beams near the axis, sphere and parabola are almost identical, and the spherical mirror is easier to make.'
      }
    }
  ],
  life: {
    de: `Eine **Satellitenschüssel** ist ein Stück eines Paraboloids: Die Funkwellen vom weit entfernten Satelliten kommen praktisch parallel an und werden auf den Empfänger im Brennpunkt gelenkt. Beim **Parabol-Solarkocher** steht dort der Topf.

Rückwärts funktioniert es auch: Eine kleine Lampe im Brennpunkt liefert ein fast paralleles Bündel, wie beim Suchscheinwerfer oder bei vielen Taschenlampen.

Viele **Spiegelteleskope**, etwa zahlreiche Newton-Teleskope von Hobbyastronomen, haben einen parabolischen Hauptspiegel. Viele große Forschungsteleskope verwenden eine leicht andere, hyperbolische Form zusammen mit einem zweiten Spiegel. Ein Vorteil aller Spiegel: Sie lenken jede Farbe gleich ab. Linsen tun das nicht; darum geht es in der nächsten Lektion, **Farbfehler und Achromat**.`,
    zh: `**卫星天线**是抛物面的一部分：来自遥远卫星的无线电波几乎平行地到达，被反射到焦点处的接收器上。**抛物面太阳灶**则把锅放在那里。

反过来也行得通：焦点处的一盏小灯会射出近似平行的光束，探照灯和许多手电筒就是如此。

许多**反射望远镜**，例如天文爱好者的不少牛顿望远镜，用的是抛物面主镜。许多大型科研望远镜则采用略有不同的双曲面，并配合第二面镜子。所有镜子都有一个优点：对各种颜色的光偏折相同。透镜做不到这一点，这正是下一课**色差与消色差透镜**的内容。`,
    en: `A **satellite dish** is a piece of a paraboloid: the radio waves from the distant satellite arrive practically parallel and are directed to the receiver at the focus. In a **parabolic solar cooker** the pot sits there.

It also works backwards: a small lamp at the focus gives an almost parallel beam, as in a searchlight or many torches.

Many **reflecting telescopes**, for example numerous Newtonian telescopes used by amateur astronomers, have a parabolic main mirror. Many large research telescopes use a slightly different, hyperbolic shape together with a second mirror. One advantage of all mirrors: they deflect every colour in the same way. Lenses do not; that is the topic of the next lesson, **Chromatic aberration and the achromat**.`
  },
  quiz: [
    {
      q: { de: 'Ein Kugelspiegel hat R = 100 cm. Wo schneidet ein achsenparalleler Strahl in 60 cm Höhe nach der Reflexion die Achse, gemessen vom Scheitel?', zh: '球面镜 R = 100 cm。一条高度为 60 cm、平行于光轴的光线反射后在何处与光轴相交（从顶点量起）？', en: 'A spherical mirror has R = 100 cm. Where does a ray parallel to the axis at 60 cm height cross the axis after reflection, measured from the vertex?' },
      options: [
        { de: '37,5 cm', zh: '37.5 cm', en: '37.5 cm' },
        { de: '50 cm', zh: '50 cm', en: '50 cm' },
        { de: '62,5 cm', zh: '62.5 cm', en: '62.5 cm' },
        { de: '30 cm', zh: '30 cm', en: '30 cm' }
      ],
      answer: 0,
      explain: { de: 'sin θ = 0,6, also cos θ = 0,8. x = 100 cm − 100 cm / 1,6 = 37,5 cm. 62,5 cm ist der Abstand von M, nicht vom Scheitel.', zh: 'sin θ = 0.6，所以 cos θ = 0.8。x = 100 cm − 100 cm / 1.6 = 37.5 cm。62.5 cm 是到 M 的距离，不是到顶点的距离。', en: 'sin θ = 0.6, so cos θ = 0.8. x = 100 cm − 100 cm / 1.6 = 37.5 cm. 62.5 cm is the distance from M, not from the vertex.' }
    },
    {
      q: { de: 'Ein Parabolspiegel hat den Scheitelradius R = 1,2 m. Achsenparallele Strahlen treffen ihn weit außen. Wo kreuzen sie die Achse?', zh: '抛物面镜的顶点曲率半径 R = 1.2 m。平行于光轴的光线打在它的外侧。它们在何处与光轴相交？', en: 'A parabolic mirror has vertex radius R = 1.2 m. Rays parallel to the axis hit it far out. Where do they cross the axis?' },
      options: [
        { de: '60 cm vor dem Scheitel', zh: '顶点前方 60 cm', en: '60 cm in front of the vertex' },
        { de: '1,2 m vor dem Scheitel', zh: '顶点前方 1.2 m', en: '1.2 m in front of the vertex' },
        { de: 'näher als 60 cm am Scheitel', zh: '距顶点不到 60 cm', en: 'closer than 60 cm to the vertex' }
      ],
      answer: 0,
      explain: { de: 'Beim Parabolspiegel gehen alle achsenparallelen Strahlen durch den Brennpunkt bei R / 2 = 60 cm, unabhängig von der Höhe.', zh: '抛物面镜让所有平行于光轴的光线都通过 R / 2 = 60 cm 处的焦点，与高度无关。', en: 'With a parabolic mirror all rays parallel to the axis pass through the focus at R / 2 = 60 cm, whatever their height.' }
    },
    {
      q: { de: 'Warum wird die Abbildung eines weit geöffneten Kugelspiegels schärfer, wenn man seinen Rand abdeckt?', zh: '把开口很大的球面镜的边缘遮住，成像为什么会变清晰？', en: 'Why does the image of a wide-open spherical mirror get sharper when its rim is covered?' },
      options: [
        { de: 'Es bleiben Strahlen nahe der Achse, deren Schnittpunkte dicht beieinander liegen.', zh: '剩下的是靠近光轴的光线，它们的交点彼此很接近。', en: 'Only rays near the axis remain, and their crossing points lie close together.' },
        { de: 'Es kommt mehr Licht auf den Spiegel.', zh: '照到镜面上的光变多了。', en: 'More light reaches the mirror.' },
        { de: 'Der Krümmungsradius wird dadurch größer.', zh: '曲率半径因此变大了。', en: 'This makes the radius of curvature larger.' }
      ],
      answer: 0,
      explain: { de: 'Die Randstrahlen weichen am stärksten ab. Ohne sie ist der Lichtfleck kleiner; allerdings wird das Bild auch dunkler.', zh: '边缘光线偏差最大。去掉它们，光斑就变小；不过像也会变暗。', en: 'The marginal rays deviate the most. Without them the patch of light is smaller; the image also gets dimmer, though.' }
    }
  ],
  ledger: [
    { v: 49.7, calc: () => 100 - 50 / Math.cos(Math.asin(0.1)), note: 'sphere h=10' },
    { v: 49.0, calc: () => 100 - 50 / Math.cos(Math.asin(0.2)), note: 'sphere h=20' },
    { v: 45.4, calc: () => 100 - 50 / Math.cos(Math.asin(0.4)), note: 'sphere h=40' },
    { v: 37.5, calc: () => 100 - 50 / Math.cos(Math.asin(0.6)), note: 'sphere h=60' },
    { v: 16.7, calc: () => 100 - 50 / Math.cos(Math.asin(0.8)), note: 'sphere h=80' },
    { v: 33.3, calc: () => 50 - (100 - 50 / Math.cos(Math.asin(0.8))), note: 'difference h=80' },
    { v: 1.0, calc: () => 50 - (100 - 50 / Math.cos(Math.asin(0.2))), note: 'difference h=20' },
    { v: 50, calc: () => 100 / 2, note: 'paraxial focus' },
    { v: 0.8, calc: () => 80 / 100, note: 'sin theta h=80' },
    { v: 0.6, calc: () => Math.cos(Math.asin(0.8)), note: 'cos theta h=80' },
    { v: 1.2, calc: () => 2 * 0.6, note: '2 cos theta' },
    { v: 83.3, calc: () => 100 / 1.2, note: 'MS h=80' },
    { v: 62.5, calc: () => 100 / (2 * 0.8), note: 'MS h=60' },
    { v: 1.6, calc: () => 2 * 0.8, note: 'quiz 1' },
    { v: 32, calc: () => 80 * 80 / 200, note: 'parabola x at h=80' },
    { v: 82, calc: () => Math.hypot(50 - 32, 80), note: 'PF at h=80' },
    { v: 60, calc: () => 120 / 2, note: 'quiz 2 focus in cm' }
  ]
});
