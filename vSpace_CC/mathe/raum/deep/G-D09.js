/* G-D09 · Wissen: Der Schwerpunkt von Kegel und Pyramide / 圆锥与棱锥的重心 / The centre of mass of a cone and a pyramid */
Lab.deep({
  id: 'G-D09',
  lead: {
    de: 'Die Höhe des [[schwerpunkt|Schwerpunkts]] eines Körpers aus gleichmäßigem Material ist ein **gewichteter Mittelwert**: Jede Höhe zählt so stark, wie groß dort die Querschnittsfläche ist. Darum liegt er bei Kegel und Pyramide schon auf **einem Viertel der Höhe** – gemessen von der Grundfläche aus.',
    zh: '由均匀材料制成的立体，其[[schwerpunkt]]的高度是一个**加权平均值**：每个高度按照该处截面积的大小来计算分量。因此圆锥和棱锥的重心只在**高度的四分之一**处（从底面算起）。',
    en: 'The height of the [[schwerpunkt|centre of mass]] of a solid of uniform material is a **weighted average**: each height counts as much as the cross-sectional area there is large. That is why for a cone and a pyramid it lies at only **a quarter of the height**, measured from the base.'
  },
  seen: {
    de: `Im Labor lag ein Vollkörper waagerecht auf einer Drehachse. Mit dem Regler hast du die Lage der Achse eingestellt, als Anteil der Höhe ab der Grundfläche, in Schritten von 0,025.

Beim [[kegel|Kegel]] stand die Achse zuerst bei 0,500, also in der Mitte. Die Anzeige meldete: **kippt zur Grundfläche hin**. Die Grundflächenseite ist also die schwerere. Schiebst du die Achse zu weit, unter 0,250, kippt er zur Spitze hin. Genau bei 0,250 bleibt er waagerecht: im Gleichgewicht. Im Modell siehst du dann den Schwerpunkt als roten Punkt.

Vor dem Versuch mit der [[pyramide|Pyramide]] solltest du vorhersagen, wo ihr Schwerpunkt liegt. Die Messung ergab wieder 0,250. Bei der Halbkugel (Höhe = Radius) war es dagegen 0,375.

<table><tr><th>Körper</th><th>Achse im Gleichgewicht</th><th>als Bruch</th></tr><tr><td>Kegel</td><td>0,250</td><td>1/4</td></tr><tr><td>Pyramide</td><td>0,250</td><td>1/4</td></tr><tr><td>Halbkugel</td><td>0,375</td><td>3/8</td></tr></table>

Das Diagramm daneben zeigt die Querschnittsfläche A(z) längs der Achse. Die gestrichelte graue Linie ist deine Drehachse. Im Gleichgewicht erscheint zusätzlich eine rote Linie: die Höhe des Schwerpunkts.`,
    zh: `实验室里，一个实心立体水平地支在一根转轴上。你用滑块调节转轴的位置——以从底面算起占高度的比例表示，每格 0.025。

对[[kegel]]，转轴起初在 0.500 处，也就是正中间。读数显示：**向底面一侧倾倒**。可见底面那一侧更重。如果把转轴移过头，低于 0.250，圆锥就向尖端一侧倾倒。恰好在 0.250 时它保持水平：平衡。这时模型里重心显示为一个红点。

在做[[pyramide]]的实验之前，你要先预测它的重心在哪里。测量结果又是 0.250。而半球（高 = 半径）的结果是 0.375。

<table><tr><th>立体</th><th>平衡时的转轴位置</th><th>分数</th></tr><tr><td>圆锥</td><td>0.250</td><td>1/4</td></tr><tr><td>棱锥</td><td>0.250</td><td>1/4</td></tr><tr><td>半球</td><td>0.375</td><td>3/8</td></tr></table>

旁边的图表给出沿轴的截面积 A(z)。灰色虚线是你的转轴。平衡时还会出现一条红线，表示重心的高度。`,
    en: `In the lab a solid lay horizontally on an axle. With the slider you set the position of the axle, as a fraction of the height from the base, in steps of 0.025.

For the [[kegel|cone]] the axle was first at 0.500, in the middle. The display said: **tips towards the base**. So the base side is the heavier one. If you move the axle too far, below 0.250, the cone tips towards the apex. Exactly at 0.250 it stays level: in balance. The model then shows the centre of mass as a red dot.

Before the experiment with the [[pyramide|pyramid]] you had to predict where its centre of mass lies. The measurement gave 0.250 again. For the hemisphere (height = radius), however, it was 0.375.

<table><tr><th>Solid</th><th>Axle in balance</th><th>as a fraction</th></tr><tr><td>cone</td><td>0.250</td><td>1/4</td></tr><tr><td>pyramid</td><td>0.250</td><td>1/4</td></tr><tr><td>hemisphere</td><td>0.375</td><td>3/8</td></tr></table>

The diagram beside it shows the cross-sectional area A(z) along the axis. The dashed grey line is your axle. In balance a red line appears as well: the height of the centre of mass.`
  },
  why: {
    de: `**Schritt 1: in Scheiben schneiden.** Zerlege den Körper parallel zur Grundfläche in dünne Scheiben der Dicke dz. Eine Scheibe in der Höhe z hat ungefähr das Volumen A(z)·dz. Bei gleichmäßigem Material ist ihre Masse dazu proportional.

**Schritt 2: Drehmomente.** Liegt die Achse bei der Höhe a, dreht jede Scheibe mit einem [[drehmoment|Drehmoment]], das proportional zu A(z)·dz·(z − a) ist. Scheiben oberhalb der Achse (z > a) drehen in die eine Richtung, Scheiben darunter in die andere. Gleichgewicht heißt: Die Summe ist null, also ∫ (z − a)·A(z) dz = 0. Nach a aufgelöst: a = ∫ z·A(z) dz / ∫ A(z) dz. Das ist genau z_s.

Das ist wie bei einer Durchschnittsnote, bei der manche Arbeiten mehrfach zählen: Jede Höhe z geht mit dem Gewicht A(z) ein.

**Schritt 3: die Flächen.** Beim Kegel und bei der Pyramide ist der Schnitt in der Höhe z eine verkleinerte Kopie der Grundfläche. Sein Abstand zur Spitze ist u = H − z. Alle Längen sind mit dem Faktor u/H verkleinert ([[strahlensatz|Strahlensatz]]), Flächen also mit dem Quadrat: A(z) = A₀·(u/H)². Ob A₀ ein Kreis oder ein Quadrat ist, kürzt sich im Bruch heraus.

**Schritt 4: ein Muster.** Wächst die Querschnittsfläche mit u⁰ (Zylinder, Prisma), mit u¹ (Dreieck, hier zählt die Breite) oder mit u² (Kegel, Pyramide), so liegt der Schwerpunkt bei 1/2, 1/3 oder 1/4 der Höhe. Je stärker das Material zur Grundfläche hin gehäuft ist, desto tiefer liegt er.`,
    zh: `**第 1 步：切成薄片。** 平行于底面把立体切成厚度为 dz 的薄片。高度 z 处的薄片体积约为 A(z)·dz。材料均匀时，它的质量与体积成正比。

**第 2 步：力矩。** 设转轴位于高度 a 处，每一片产生的[[drehmoment]]与 A(z)·dz·(z − a) 成正比。转轴上方的薄片（z > a）使立体向一个方向转，下方的向另一个方向转。平衡就是总和为零：∫ (z − a)·A(z) dz = 0。解出 a：a = ∫ z·A(z) dz / ∫ A(z) dz。这正是 z_s。

这就像算平均成绩时有些考试按多倍计分：每个高度 z 以权重 A(z) 计入。

**第 3 步：面积。** 对圆锥和棱锥，高度 z 处的截面是底面的缩小复制品。它到顶点的距离为 u = H − z。所有长度都按因子 u/H 缩小（[[strahlensatz]]），所以面积按它的平方缩小：A(z) = A₀·(u/H)²。A₀ 是圆还是正方形，在分式里会约掉。

**第 4 步：一个规律。** 截面积按 u⁰（圆柱、棱柱）、u¹（三角形，这里看的是宽度）或 u²（圆锥、棱锥）增大时，重心分别在高度的 1/2、1/3 或 1/4 处。材料越向底面集中，重心就越低。`,
    en: `**Step 1: cut into slices.** Cut the solid parallel to the base into thin slices of thickness dz. A slice at height z has roughly the volume A(z)·dz. With uniform material its mass is proportional to that.

**Step 2: torques.** If the axle is at height a, each slice turns with a [[drehmoment|torque]] proportional to A(z)·dz·(z − a). Slices above the axle (z > a) turn one way, slices below it the other way. Balance means that the sum is zero: ∫ (z − a)·A(z) dz = 0. Solved for a: a = ∫ z·A(z) dz / ∫ A(z) dz. That is exactly z_s.

It is like an average mark in which some tests count several times: each height z enters with the weight A(z).

**Step 3: the areas.** In a cone and a pyramid the section at height z is a scaled-down copy of the base. Its distance from the apex is u = H − z. All lengths are shrunk by the factor u/H ([[strahlensatz|intercept theorem]]), so areas by its square: A(z) = A₀·(u/H)². Whether A₀ is a circle or a square cancels out in the fraction.

**Step 4: a pattern.** If the cross-section grows like u⁰ (cylinder, prism), u¹ (triangle, where the width counts) or u² (cone, pyramid), the centre of mass lies at 1/2, 1/3 or 1/4 of the height. The more the material is piled up towards the base, the lower it lies.`
  },
  formula: {
    intro: {
      de: 'Aus der Gleichgewichtsbedingung der Drehmomente folgt der gewichtete Mittelwert. Die Höhe z wird von der Grundfläche aus gemessen.',
      zh: '由力矩平衡条件得到这个加权平均值。高度 z 从底面算起。',
      en: 'The weighted average follows from the balance of the torques. The height z is measured from the base.'
    },
    eq: 'z_s = ∫₀ᴴ z·A(z) dz / ∫₀ᴴ A(z) dz',
    read: {
      de: 'z s gleich Integral von 0 bis H über z mal A von z, geteilt durch das Integral von 0 bis H über A von z.',
      zh: 'z s 等于 z 乘以 A(z) 从 0 到 H 的积分，除以 A(z) 从 0 到 H 的积分。',
      en: 'z s equals the integral from 0 to H of z times A of z, divided by the integral from 0 to H of A of z.'
    },
    symbols: [
      ['z_s', { de: 'Höhe des Schwerpunkts über der Grundfläche (in m oder cm)', zh: '重心在底面上方的高度（单位 m 或 cm）', en: 'height of the centre of mass above the base (in m or cm)' }],
      ['z', { de: 'Höhe einer Scheibe über der Grundfläche', zh: '薄片在底面上方的高度', en: 'height of a slice above the base' }],
      ['A(z)', { de: 'Querschnittsfläche in der Höhe z (in m² oder cm²)', zh: '高度 z 处的截面积（单位 m² 或 cm²）', en: 'cross-sectional area at height z (in m² or cm²)' }],
      ['H', { de: 'Höhe des Körpers', zh: '立体的高', en: 'height of the solid' }]
    ],
    example: {
      de: `**Kegel und Pyramide**, mit H = 1: A(z) = A₀·(1 − z)². Setze u = 1 − z, dann ist z = 1 − u, und u läuft von 0 bis 1.

Nenner: ∫ u² du = 1/3.

Zähler: ∫ (1 − u)·u² du = 1/3 − 1/4 = 1/12.

Also z_s = (1/12) / (1/3) = **1/4** – dein Messwert 0,250. Von der Spitze aus sind das 3/4 der Höhe.

**Halbkugel**, mit Radius 1: Nach Pythagoras hat der Schnittkreis in der Höhe z den Radius √(1 − z²), also A(z) = π·(1 − z²). Nenner ohne π: 1 − 1/3 = 2/3. Zähler ohne π: 1/2 − 1/4 = 1/4. Also z_s = (1/4) / (2/3) = **3/8** – dein Messwert 0,375.`,
      zh: `**圆锥和棱锥**，取 H = 1：A(z) = A₀·(1 − z)²。令 u = 1 − z，则 z = 1 − u，u 从 0 变到 1。

分母：∫ u² du = 1/3。

分子：∫ (1 − u)·u² du = 1/3 − 1/4 = 1/12。

所以 z_s = (1/12) / (1/3) = **1/4**——正是你测到的 0.250。从顶点算起则是高度的 3/4。

**半球**，取半径为 1：由勾股定理，高度 z 处截面圆的半径为 √(1 − z²)，所以 A(z) = π·(1 − z²)。分母（不计 π）：1 − 1/3 = 2/3。分子（不计 π）：1/2 − 1/4 = 1/4。所以 z_s = (1/4) / (2/3) = **3/8**——正是你测到的 0.375。`,
      en: `**Cone and pyramid**, with H = 1: A(z) = A₀·(1 − z)². Put u = 1 − z; then z = 1 − u, and u runs from 0 to 1.

Denominator: ∫ u² du = 1/3.

Numerator: ∫ (1 − u)·u² du = 1/3 − 1/4 = 1/12.

So z_s = (1/12) / (1/3) = **1/4** – your measured 0.250. From the apex that is 3/4 of the height.

**Hemisphere**, with radius 1: by Pythagoras the circular section at height z has the radius √(1 − z²), so A(z) = π·(1 − z²). Denominator without π: 1 − 1/3 = 2/3. Numerator without π: 1/2 − 1/4 = 1/4. So z_s = (1/4) / (2/3) = **3/8** – your measured 0.375.`
    },
    deeper: {
      de: `Für jedes n = 0, 1, 2, … gilt: Ist A proportional zu uⁿ, so ist der mittlere Abstand zur Spitze (mit H = 1) gleich ∫ uⁿ⁺¹ du / ∫ uⁿ du = (n + 1)/(n + 2). Von der Grundfläche aus bleibt z_s = 1/(n + 2).

Die Rechnung benutzt nur A(z). Auch bei einem schiefen Kegel liegt der Schwerpunkt deshalb in der Höhe H/4. Er liegt dann aber nicht senkrecht über der Mitte der Grundfläche, sondern auf der Strecke von dieser Mitte zur Spitze.`,
      zh: `对每个 n = 0, 1, 2, …：如果 A 与 uⁿ 成正比，那么到顶点的平均距离（取 H = 1）为 ∫ uⁿ⁺¹ du / ∫ uⁿ du = (n + 1)/(n + 2)。从底面算起就是 z_s = 1/(n + 2)。

这个计算只用到 A(z)。因此斜圆锥的重心高度同样是 H/4。不过它不在底面中心的正上方，而在从底面中心到顶点的线段上。`,
      en: `For every n = 0, 1, 2, …: if A is proportional to uⁿ, the mean distance from the apex (with H = 1) is ∫ uⁿ⁺¹ du / ∫ uⁿ du = (n + 1)/(n + 2). From the base this leaves z_s = 1/(n + 2).

The calculation uses only A(z). So in an oblique cone, too, the centre of mass is at the height H/4. It is then not vertically above the centre of the base, but on the segment from that centre to the apex.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Unter und über dem Schwerpunkt liegt gleich viel Material.“', zh: '“重心的上下两部分材料一样多。”', en: '"There is equal material below and above the centre of mass."' },
      fix: {
        de: 'Gleich sein müssen die **Drehmomente**, nicht die Massen. Beim Kegel liegt über z = H/4 ein kleiner Kegel mit dem Volumenanteil (3/4)³ = 27/64. Unter dem Schwerpunkt liegen also 37/64 des Materials, über ihm weniger, dafür im Mittel weiter von der Achse entfernt.',
        zh: '必须相等的是**力矩**，而不是质量。对圆锥，z = H/4 以上是一个小圆锥，体积占 (3/4)³ = 27/64。所以重心下方有 37/64 的材料；上方的材料较少，但平均离转轴更远。',
        en: 'What must be equal are the **torques**, not the masses. In a cone, above z = H/4 there is a small cone with the volume share (3/4)³ = 27/64. So 37/64 of the material lies below the centre of mass; above it there is less, but on average farther from the axle.'
      }
    },
    {
      claim: { de: '„Der Kegel sieht von der Seite wie ein Dreieck aus, also liegt sein Schwerpunkt bei 1/3 der Höhe.“', zh: '“圆锥从侧面看像个三角形，所以重心在高度的 1/3 处。”', en: '"Seen from the side the cone looks like a triangle, so its centre of mass is at 1/3 of the height."' },
      fix: {
        de: 'Ein flaches Dreieck hat Querschnitte, die nur in der Breite schrumpfen: Sie wachsen mit u. Die Kreise im Kegel schrumpfen in zwei Richtungen: Sie wachsen mit u². Darum liegt beim Kegel das Material stärker unten, und es gilt 1/4.',
        zh: '平面三角形的截线只在宽度上缩小：它按 u 增大。圆锥里的圆在两个方向上缩小：按 u² 增大。所以圆锥的材料更集中在下部，结果是 1/4。',
        en: 'In a flat triangle the sections shrink only in width: they grow like u. The circles in a cone shrink in two directions: they grow like u². So the cone has more of its material low down, and the answer is 1/4.'
      }
    },
    {
      claim: { de: '„Ein breiterer Kegel hat seinen Schwerpunkt tiefer als ein schmaler gleicher Höhe.“', zh: '“同样高的圆锥，越胖重心越低。”', en: '"A wider cone has its centre of mass lower than a slim one of the same height."' },
      fix: {
        de: 'Die Grundfläche A₀ steht im Zähler und im Nenner und kürzt sich. Bei gleicher Höhe H liegt der Schwerpunkt immer bei H/4. Der breitere Kegel kippt trotzdem schwerer um, weil seine Standfläche größer ist.',
        zh: '底面积 A₀ 在分子和分母中都出现，会约掉。只要高 H 相同，重心总在 H/4 处。胖圆锥更不容易翻倒，是因为它的支承面更大。',
        en: 'The base area A₀ appears in numerator and denominator and cancels. For the same height H the centre of mass is always at H/4. The wider cone is still harder to knock over, because its base of support is larger.'
      }
    }
  ],
  life: {
    de: `**Standfestigkeit:** Ein Körper auf einer schiefen Unterlage kippt, sobald das Lot durch den Schwerpunkt außerhalb der Standfläche verläuft – vorausgesetzt, er rutscht nicht vorher. Ein massiver Kegel mit Höhe 20 cm und Radius 5 cm hat seinen Schwerpunkt 5 cm über der Standfläche. Er kippt erst, wenn die Unterlage steiler als 45° ist.

**Rückkehr von selbst:** Eine massive Halbkugel, mit der gewölbten Seite nach unten gelegt, hat ihren Schwerpunkt unter dem Mittelpunkt der Kugel. Schiebst du sie schief, richtet sie sich wieder auf. Nach demselben Gedanken ist ein Stehaufmännchen gebaut: Ein Gewicht im runden Boden hält den Schwerpunkt tief.

**Technik:** Konstruktionsprogramme (CAD) berechnen Schwerpunkte von Bauteilen mit derselben Idee: Sie zerlegen den Körper in viele kleine Teile und mitteln deren Lage, gewichtet mit der Masse.`,
    zh: `**稳定性：** 放在斜面上的物体，一旦过重心的铅垂线落到支承面之外就会翻倒——前提是它没有先滑动。一个高 20 cm、半径 5 cm 的实心圆锥，重心在支承面上方 5 cm。斜面坡度超过 45° 时它才翻倒。

**自己扶正：** 把实心半球曲面朝下放置，它的重心低于球心。把它推歪，它会自己摆正。不倒翁利用的是同样的道理：圆底里的重物让重心保持很低。

**技术：** 设计软件（CAD）用同样的思路计算零件的重心：把物体分成许多小块，按质量加权求它们位置的平均值。`,
    en: `**Stability:** a body on a sloping surface tips over as soon as the vertical line through its centre of mass falls outside its base of support – provided it does not slide first. A solid cone 20 cm tall with radius 5 cm has its centre of mass 5 cm above its base. It tips only when the slope is steeper than 45°.

**Righting itself:** a solid hemisphere placed with its curved side down has its centre of mass below the centre of the sphere. If you push it askew, it rights itself again. A roly-poly toy uses the same idea: a weight in its round bottom keeps the centre of mass low.

**Technology:** design programs (CAD) calculate the centres of mass of parts with the same idea: they split the body into many small pieces and average their positions, weighted by mass.`
  },
  quiz: [
    {
      q: { de: 'Eine massive, gerade Pyramide aus gleichmäßigem Material ist 20 cm hoch. Wie weit **unter der Spitze** liegt ihr Schwerpunkt?', zh: '一个均匀材料制成的实心正棱锥高 20 cm。它的重心在**顶点下方**多远？', en: 'A solid right pyramid of uniform material is 20 cm tall. How far **below the apex** is its centre of mass?' },
      options: [
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' }
      ],
      answer: 0,
      explain: { de: 'Über der Grundfläche sind es 20 cm / 4 = 5 cm, von der Spitze aus also 20 cm − 5 cm = 15 cm.', zh: '在底面上方是 20 cm / 4 = 5 cm，所以从顶点算起是 20 cm − 5 cm = 15 cm。', en: 'It is 20 cm / 4 = 5 cm above the base, so 20 cm − 5 cm = 15 cm from the apex.' }
    },
    {
      q: { de: 'Welcher Anteil des Volumens eines Kegels liegt **unterhalb** der halben Höhe (auf der Seite der Grundfläche)?', zh: '圆锥体积中有多大部分位于半高处**以下**（底面一侧）？', en: 'What fraction of the volume of a cone lies **below** half its height (on the side of the base)?' },
      options: [
        { de: '7/8', zh: '7/8', en: '7/8' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '3/4', zh: '3/4', en: '3/4' },
        { de: '1/8', zh: '1/8', en: '1/8' }
      ],
      answer: 0,
      explain: { de: 'Oben sitzt ein ähnlicher Kegel mit halben Längen, also mit (1/2)³ = 1/8 des Volumens. Unten bleiben 7/8.', zh: '上部是一个长度减半的相似圆锥，体积为原来的 (1/2)³ = 1/8。下部剩下 7/8。', en: 'At the top sits a similar cone with half the lengths, so with (1/2)³ = 1/8 of the volume. That leaves 7/8 below.' }
    },
    {
      q: { de: 'Ein Körper aus gleichmäßigem Material hat die Höhe H und die Querschnittsfläche A(z) = A₀·(1 − z/H). Wo liegt sein Schwerpunkt über der Grundfläche?', zh: '一个均匀材料制成的立体高为 H，截面积 A(z) = A₀·(1 − z/H)。它的重心在底面上方何处？', en: 'A solid of uniform material has height H and cross-sectional area A(z) = A₀·(1 − z/H). Where above the base is its centre of mass?' },
      options: [
        { de: 'bei H/3', zh: 'H/3 处', en: 'at H/3' },
        { de: 'bei H/4', zh: 'H/4 处', en: 'at H/4' },
        { de: 'bei H/2', zh: 'H/2 处', en: 'at H/2' }
      ],
      answer: 0,
      explain: { de: 'Mit H = 1: Zähler ∫ z·(1 − z) dz = 1/2 − 1/3 = 1/6, Nenner ∫ (1 − z) dz = 1/2. Also z_s = 1/3.', zh: '取 H = 1：分子 ∫ z·(1 − z) dz = 1/2 − 1/3 = 1/6，分母 ∫ (1 − z) dz = 1/2。所以 z_s = 1/3。', en: 'With H = 1: numerator ∫ z·(1 − z) dz = 1/2 − 1/3 = 1/6, denominator ∫ (1 − z) dz = 1/2. So z_s = 1/3.' }
    }
  ],
  ledger: [
    { v: 0.025, calc: () => 0.025, note: 'slider step' },
    { v: 0.500, calc: () => 0.5, note: 'start position of the axle' },
    { v: 0.250, calc: () => (1 / 12) / (1 / 3), note: 'centroid cone/pyramid' },
    { v: 0.375, calc: () => (1 / 4) / (2 / 3), note: 'centroid hemisphere' },
    { v: 5, calc: () => 20 / 4, note: 'cone 20 cm: centroid above base in cm' },
    { v: 45, calc: () => Math.atan(5 / (20 / 4)) * 180 / Math.PI, note: 'tipping angle in degrees' },
    { v: 15, calc: () => 20 - 20 / 4, note: 'quiz 1' },
    { v: 20, calc: () => 20, note: 'given height 20 cm' },
    { v: 27, calc: () => 3 ** 3, note: '(3/4)^3 numerator' },
    { v: 64, calc: () => 4 ** 3, note: '(3/4)^3 denominator' },
    { v: 37, calc: () => 64 - 27, note: 'share below centroid, 37/64' }
  ]
});
