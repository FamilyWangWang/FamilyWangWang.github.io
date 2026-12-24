/* G-B11 · Wissen: Kongruenzsätze / 全等判定 / Congruence rules */
Lab.deep({
  id: 'G-B11',
  lead: {
    de: 'Zwei Dreiecke heißen **kongruent**, wenn sie genau aufeinanderpassen. Die **Kongruenzsätze** sagen, welche drei Angaben dafür genügen: Dann kann jeder nur dasselbe Dreieck zeichnen.',
    zh: '如果两个三角形能完全重合，就称它们**全等**。**全等判定**告诉我们哪三个条件就够了：按这些条件，每个人画出的只能是同一个三角形。',
    en: 'Two triangles are **congruent** if they fit exactly on top of each other. The **congruence rules** say which three pieces of data are enough: then everyone can only draw the same triangle.'
  },
  seen: {
    de: `Zuerst hast du **SSS** ausprobiert, mit a = 4 cm, b = 5 cm und c = 6 cm. In der 3D-Ansicht lag das Dreieck bei den Versuchen verschieden gedreht, beim vierten auch gespiegelt. Die Maße blieben immer gleich, auch die Winkel: α ≈ 41,4°, β ≈ 55,8°, γ ≈ 82,8°.

Dann kam **WWW** mit α = 50°, β = 60° und γ = 70°. Jetzt änderte sich die Größe:

<table><tr><th>Versuch</th><th>a</th><th>b</th><th>c</th></tr><tr><td>1</td><td>2,9 cm</td><td>3,3 cm</td><td>3,6 cm</td></tr><tr><td>4</td><td>5,9 cm</td><td>6,6 cm</td><td>7,2 cm</td></tr></table>

Bei **SSW** (c = 6 cm, a = 5 cm, α = 50°) fandest du zwei verschiedene Dreiecke: eines mit b ≈ 5,8 cm und eines mit b ≈ 1,9 cm.

Im Quiz ging es außerdem um **SWS** (b = 5 cm, c = 6 cm, α = 50°, also a ≈ 4,7 cm) und **WSW** (c = 6 cm, α = 50°, β = 60°).`,
    zh: `你先试了**边边边**：a = 4 cm，b = 5 cm，c = 6 cm。在 3D 视图里，各次尝试的三角形转到了不同的方向，第四次还翻了面。但尺寸始终一样，角也一样：α ≈ 41.4°，β ≈ 55.8°，γ ≈ 82.8°。

接着是**角角角**：α = 50°，β = 60°，γ = 70°。这次大小变了：

<table><tr><th>尝试</th><th>a</th><th>b</th><th>c</th></tr><tr><td>1</td><td>2.9 cm</td><td>3.3 cm</td><td>3.6 cm</td></tr><tr><td>4</td><td>5.9 cm</td><td>6.6 cm</td><td>7.2 cm</td></tr></table>

在**边边角**（c = 6 cm，a = 5 cm，α = 50°）中，你找到了两个不同的三角形：一个 b ≈ 5.8 cm，另一个 b ≈ 1.9 cm。

小测验里还讲到了**边角边**（b = 5 cm，c = 6 cm，α = 50°，于是 a ≈ 4.7 cm）和**角边角**（c = 6 cm，α = 50°，β = 60°）。`,
    en: `First you tried **SSS** with a = 4 cm, b = 5 cm and c = 6 cm. In the 3D view the triangle was turned differently from attempt to attempt, and in the fourth it was also flipped. Its measurements always stayed the same, and so did its angles: α ≈ 41.4°, β ≈ 55.8°, γ ≈ 82.8°.

Then came **AAA** with α = 50°, β = 60° and γ = 70°. Now the size changed:

<table><tr><th>Attempt</th><th>a</th><th>b</th><th>c</th></tr><tr><td>1</td><td>2.9 cm</td><td>3.3 cm</td><td>3.6 cm</td></tr><tr><td>4</td><td>5.9 cm</td><td>6.6 cm</td><td>7.2 cm</td></tr></table>

With **SSA** (c = 6 cm, a = 5 cm, α = 50°) you found two different triangles: one with b ≈ 5.8 cm and one with b ≈ 1.9 cm.

The quiz also dealt with **SAS** (b = 5 cm, c = 6 cm, α = 50°, so a ≈ 4.7 cm) and **ASA** (c = 6 cm, α = 50°, β = 60°).`
  },
  why: {
    de: `Die Begründung: Konstruiere das Dreieck und prüfe, ob du irgendwo wählen kannst. Beginne mit der Seite c von A nach B.

**SSS:** Der Punkt C muss 5 cm von A und 4 cm von B entfernt sein. Zeichne um A einen Kreis mit Radius 5 cm und um B einen mit Radius 4 cm. Die Kreise schneiden sich in zwei Punkten, einer über c und einer darunter. Beide Dreiecke sind Spiegelbilder, also kongruent.

**SWS:** Der Winkel α gibt die Richtung von A aus vor, die Länge b sagt, wie weit du gehst. So liegt C fest.

**WSW:** Von A und von B geht je ein Strahl in fester Richtung aus. Weil α + β kleiner als 180° ist, treffen sie sich auf derselben Seite von c in genau einem Punkt.

**SSW:** C liegt auf dem Strahl von A unter 50° und 5 cm von B entfernt. Der kürzeste Abstand von B zum Strahl ist etwa 4,6 cm. Der Radius 5 cm ist größer als dieser Abstand, aber kleiner als c. Darum schneidet der Kreis um B den Strahl **zweimal**. Ist a dagegen länger als c, dann liegt A innerhalb des Kreises. Ein Strahl, der innen beginnt, verlässt den Kreis genau **einmal**. Diesen Fall, in dem der Winkel der längeren Seite gegenüberliegt, schreibt man **SsW**: Er ist eindeutig.

**WWW:** Vergrößere ein Dreieck wie ein Foto. Alle Seiten wachsen, aber kein Winkel ändert sich. Die Dreiecke sind [[aehnlich|ähnlich]], aber nicht unbedingt kongruent. Der dritte Winkel ist wegen der [[winkelsumme]] 180° nicht einmal eine neue Information.`,
    zh: `理由是这样的：把三角形作出来，看看哪一步还能有别的选择。先画从 A 到 B 的边 c。

**边边边：** 点 C 必须离 A 5 cm、离 B 4 cm。以 A 为圆心画半径 5 cm 的圆，以 B 为圆心画半径 4 cm 的圆。两圆交于两点，一个在 c 的上方，一个在下方。两个三角形互为镜像，所以全等。

**边角边：** 角 α 规定了从 A 出发的方向，长度 b 规定了走多远。于是 C 就确定了。

**角边角：** 从 A 和 B 各发出一条方向确定的射线。因为 α + β 小于 180°，它们在 c 的同一侧恰好交于一点。

**边边角：** C 在从 A 出发、与 c 成 50° 的射线上，同时离 B 5 cm。B 到这条射线的最短距离约为 4.6 cm。半径 5 cm 比这个距离大，又比 c 小，所以以 B 为圆心的圆与射线交**两次**。如果 a 比 c 长，A 就在圆的内部。从圆内出发的射线只会穿出圆**一次**。所以角对着较长的边时，三角形是唯一的。

**角角角：** 像放大照片那样放大一个三角形。各边都变长了，角却一个也没变。这些三角形[[aehnlich]]，但不一定全等。而且因为[[winkelsumme]]是 180°，第三个角连新信息都算不上。`,
    en: `The reason: construct the triangle and check whether you have a choice anywhere. Start with side c from A to B.

**SSS:** Point C has to be 5 cm from A and 4 cm from B. Draw a circle of radius 5 cm around A and one of radius 4 cm around B. The circles meet in two points, one above c and one below. The two triangles are mirror images, so they are congruent.

**SAS:** The angle α gives the direction from A, the length b says how far to go. This fixes C.

**ASA:** A ray in a fixed direction starts at A and another at B. Because α + β is less than 180°, they meet in exactly one point on the same side of c.

**SSA:** C lies on the ray from A at 50° and 5 cm away from B. The shortest distance from B to the ray is about 4.6 cm. The radius of 5 cm is larger than this distance but smaller than c. So the circle around B cuts the ray **twice**. If a is longer than c, however, A lies inside the circle. A ray starting inside leaves the circle exactly **once**. That is why SSA is unique when the angle lies opposite the longer side.

**AAA:** Enlarge a triangle like a photo. All sides grow, but no angle changes. The triangles are [[aehnlich|similar]] but not necessarily congruent. And because the [[winkelsumme|angle sum]] is 180°, the third angle is not even new information.`
  },
  mistakes: [
    {
      claim: { de: '„Drei Angaben reichen immer, um ein Dreieck festzulegen.“', zh: '“只要有三个条件，就一定能确定三角形。”', en: '"Three pieces of data always fix a triangle."' },
      fix: {
        de: 'Es kommt darauf an, welche drei. WWW legt nur die Form fest, und bei SSW kann es zwei Lösungen geben. Manchmal gibt es auch gar kein Dreieck: Aus Stäben mit 2 cm, 3 cm und 6 cm lässt sich keines legen, weil die kurzen zusammen nicht über die lange reichen.',
        zh: '要看是哪三个。角角角只确定形状，边边角可能有两个解。有时甚至一个三角形也没有：2 cm、3 cm 和 6 cm 的三根木棍拼不成三角形，因为两根短的加起来还够不到长棍的长度。',
        en: 'It depends on which three. AAA only fixes the shape, and SSA can have two solutions. Sometimes there is no triangle at all: sticks of 2 cm, 3 cm and 6 cm cannot form one, because the short ones together do not span the long one.'
      }
    },
    {
      claim: { de: '„Das Dreieck ist gespiegelt, also ist es nicht kongruent.“', zh: '“三角形翻了面，所以就不全等了。”', en: '"The triangle is flipped, so it is not congruent."' },
      fix: {
        de: 'Drehen, Verschieben und Spiegeln ändern weder Längen noch Winkel. Ein ausgeschnittenes Dreieck darfst du umdrehen und dann auflegen.',
        zh: '旋转、平移和翻折都不改变长度，也不改变角度。剪下来的三角形可以翻个面再叠上去。',
        en: 'Turning, sliding and flipping change neither lengths nor angles. You may turn a cut-out triangle over and then lay it on top.'
      }
    },
    {
      claim: { de: '„Zwei Seiten und irgendein Winkel – das ist SWS.“', zh: '“两条边加随便一个角，就是边角边。”', en: '"Two sides and any angle – that is SAS."' },
      fix: {
        de: 'Bei SWS muss der Winkel **zwischen** den beiden Seiten liegen. Liegt er einer der Seiten gegenüber, prüfe, ob es die längere ist (SsW, eindeutig) oder die kürzere (dann kann es zwei, eine oder keine Lösung geben).',
        zh: '边角边要求角是两条边的**夹角**。如果角对着其中一条边，就要看它对着的是较长的边（唯一确定），还是较短的边（可能有两个解、一个解或没有解）。',
        en: 'For SAS the angle has to lie **between** the two sides. If it lies opposite one of them, check whether that is the longer side (unique) or the shorter one (then there can be two, one or no solutions).'
      }
    }
  ],
  life: {
    de: `**Fachwerk:** Kräne, Brücken und Dachstühle enthalten viele Dreiecke. Drei starre Stäbe mit festen Längen lassen nur eine Form zu (SSS), selbst wenn die Ecken wie Gelenke beweglich sind.

**Vermessung:** Um den Abstand zu einem unzugänglichen Punkt zu bestimmen, misst man eine Grundstrecke und an ihren beiden Enden die Winkel zum Ziel. Nach WSW liegt das Dreieck fest, und man kann es verkleinert zeichnen.

Und vier Stäbe? Das untersuchst du in der nächsten Lektion „Das Gelenkviereck: vom Quadrat zur Raute“.`,
    zh: `**桁架结构：** 起重机、桥梁和屋架里有很多三角形。三根长度固定的硬杆只能拼成一种形状（边边边），即使各个角是可以活动的铰链也是如此。

**测量：** 要知道到一个走不到的地方有多远，可以先量一段基线，再在它的两端测出指向目标的角。根据角边角，这个三角形就确定了，可以按比例缩小画出来。

那么四根杆呢？下一课“活动四边形：从正方形到菱形”就来研究它。`,
    en: `**Trusses:** cranes, bridges and roof frames contain many triangles. Three rigid rods of fixed lengths allow only one shape (SSS), even if the corners can move like hinges.

**Surveying:** to find the distance to a point you cannot reach, you measure a baseline and, at both of its ends, the angle towards the target. By ASA the triangle is fixed, and you can draw it to a smaller scale.

And four rods? You will explore that in the next lesson, "The hinged quadrilateral: from square to rhombus".`
  },
  quiz: [
    {
      q: { de: 'Gegeben sind c = 6 cm, a = 8 cm und α = 50° (α liegt gegenüber a). Wie viele nicht kongruente Dreiecke passen dazu?', zh: '已知 c = 6 cm，a = 8 cm，α = 50°（α 对着边 a）。有几个互不全等的三角形符合条件？', en: 'Given c = 6 cm, a = 8 cm and α = 50° (α lies opposite a). How many non-congruent triangles fit?' },
      options: [
        { de: 'genau eines', zh: '恰好一个', en: 'exactly one' },
        { de: 'genau zwei', zh: '恰好两个', en: 'exactly two' },
        { de: 'keines', zh: '一个也没有', en: 'none' },
        { de: 'unendlich viele', zh: '无穷多个', en: 'infinitely many' }
      ],
      answer: 0,
      explain: { de: 'Der Winkel liegt der längeren Seite gegenüber (SsW). Der Kreis um B mit Radius 8 cm schneidet den Strahl von A nur einmal.', zh: '角对着较长的边。以 B 为圆心、半径 8 cm 的圆与从 A 出发的射线只交一次。', en: 'The angle lies opposite the longer side. The circle of radius 8 cm around B cuts the ray from A only once.' }
    },
    {
      q: { de: 'Zwei Dreiecke haben beide die Winkel 50°, 60° und 70°. Was folgt sicher?', zh: '两个三角形的角都是 50°、60° 和 70°。一定能得出什么结论？', en: 'Two triangles both have the angles 50°, 60° and 70°. What follows for certain?' },
      options: [
        { de: 'Sie sind ähnlich.', zh: '它们相似。', en: 'They are similar.' },
        { de: 'Sie sind kongruent.', zh: '它们全等。', en: 'They are congruent.' },
        { de: 'Sie haben den gleichen Flächeninhalt.', zh: '它们面积相等。', en: 'They have the same area.' }
      ],
      answer: 0,
      explain: { de: 'Gleiche Winkel legen die Form fest, aber nicht die Größe. Kongruent sind sie erst, wenn auch ein Paar entsprechender Seiten (gegenüber gleichen Winkeln) gleich lang ist.', zh: '角相同只确定了形状，没有确定大小。再加上一条相等的对应边，它们才全等。', en: 'Equal angles fix the shape but not the size. Only an equal corresponding side makes them congruent.' }
    },
    {
      q: { de: 'Ein Dreieck hat a = 4 cm, b = 5 cm, c = 6 cm, ein zweites a = 6 cm, b = 4 cm, c = 5 cm. Sind sie kongruent?', zh: '一个三角形 a = 4 cm，b = 5 cm，c = 6 cm；另一个 a = 6 cm，b = 4 cm，c = 5 cm。它们全等吗？', en: 'One triangle has a = 4 cm, b = 5 cm, c = 6 cm, another a = 6 cm, b = 4 cm, c = 5 cm. Are they congruent?' },
      options: [
        { de: 'Ja, denn beide haben die Seitenlängen 4, 5 und 6 cm (SSS).', zh: '全等，因为两者的三边长都是 4、5、6 cm（边边边）。', en: 'Yes, because both have side lengths 4, 5 and 6 cm (SSS).' },
        { de: 'Nein, weil die Seiten anders heißen.', zh: '不全等，因为边的名称不同。', en: 'No, because the sides have different names.' },
        { de: 'Das hängt von den Winkeln ab, die man noch messen muss.', zh: '要看还需要测量的角是多少。', en: 'That depends on the angles, which still have to be measured.' }
      ],
      answer: 0,
      explain: { de: 'Die Namen sind nur Beschriftung. Gleiche drei Seitenlängen genügen; die Winkel stimmen dann von selbst überein.', zh: '名称只是标记。三边长度分别相等就够了，角自然也就相等。', en: 'The names are only labels. The same three side lengths are enough; the angles then agree automatically.' }
    }
  ],
  ledger: [
    { v: 41.4, calc: () => Math.acos((25 + 36 - 16) / 60) * 180 / Math.PI, note: 'sss alpha' },
    { v: 55.8, calc: () => Math.acos((16 + 36 - 25) / 48) * 180 / Math.PI, note: 'sss beta' },
    { v: 82.8, calc: () => 180 - Math.acos(45 / 60) * 180 / Math.PI - Math.acos(27 / 48) * 180 / Math.PI, note: 'sss gamma' },
    { v: 2.9, calc: () => 3.6 * Math.sin(50 * Math.PI / 180) / Math.sin(70 * Math.PI / 180), note: 'www attempt 1: a' },
    { v: 3.3, calc: () => 3.6 * Math.sin(60 * Math.PI / 180) / Math.sin(70 * Math.PI / 180), note: 'www attempt 1: b' },
    { v: 3.6, calc: () => 6 * 0.6, note: 'www attempt 1: c' },
    { v: 5.9, calc: () => 7.2 * Math.sin(50 * Math.PI / 180) / Math.sin(70 * Math.PI / 180), note: 'www attempt 4: a' },
    { v: 6.6, calc: () => 7.2 * Math.sin(60 * Math.PI / 180) / Math.sin(70 * Math.PI / 180), note: 'www attempt 4: b' },
    { v: 7.2, calc: () => 6 * 1.2, note: 'www attempt 4: c' },
    { v: 5.8, calc: () => { const p = 6 * Math.cos(50 * Math.PI / 180); return p + Math.sqrt(p * p - 11); }, note: 'ssw solution 1: b' },
    { v: 1.9, calc: () => { const p = 6 * Math.cos(50 * Math.PI / 180); return p - Math.sqrt(p * p - 11); }, note: 'ssw solution 2: b' },
    { v: 4.7, calc: () => Math.sqrt(61 - 60 * Math.cos(50 * Math.PI / 180)), note: 'sws: a' },
    { v: 4.6, calc: () => 6 * Math.sin(50 * Math.PI / 180), note: 'distance from B to the ray' }
  ]
});
