/* N-D07 · Wissen: Komplexe Funktionen als Flächen / 复变函数的曲面 / Complex functions as surfaces */
Lab.deep({
  id: 'N-D07',
  lead: {
    de: 'Eine Funktion einer [[komplexe_zahl|komplexen Zahl]] kann man nicht in einem einzigen Bild zeichnen, wohl aber ihren Realteil und ihren Imaginärteil. Ist f komplex differenzierbar, so schneiden die [[hoehenlinie|Höhenlinien]] der einen Fläche die der anderen überall dort **rechtwinklig**, wo die Ableitung f\'(z) nicht 0 ist: Dort ist f [[konforme_abbildung|winkeltreu]].',
    zh: '[[komplexe_zahl]]的函数无法画在一张图里，但可以分别画出它的实部和虚部。如果 f 复可导，那么在导数 f\'(z) 不为 0 的地方，一个曲面的[[hoehenlinie]]与另一个曲面的等高线处处**成直角**相交：f 在那里[[konforme_abbildung|保角]]。',
    en: 'A function of a [[komplexe_zahl|complex number]] cannot be drawn in one single picture, but its real part and its imaginary part can. If f is complex differentiable, the [[hoehenlinie|level lines]] of one surface cross those of the other **at right angles** wherever the derivative f\'(z) is not 0: there f is [[konforme_abbildung|angle-preserving]].'
  },
  seen: {
    de: `Zuerst sahst du f(z) = z². Mit z = x + y·i ist z² = (x² − y²) + 2xy·i. Die Fläche zeigte **Re f = x² − y²**: einen Sattel. Auf der Fläche bedeutet Rot positive Werte, Blau negative. Die Sonde stand bei z₀ = 1 + 0,5i, und darunter stand f(z₀) = 0,75 + i und f'(z₀) = 2 + i.

Dann hast du auf **Im f = 2xy** umgeschaltet. Es ist derselbe Sattel, um 45° gedreht: Die Berge liegen nun in den Quadranten I und III, die Täler in II und IV.

Mit den Höhenlinien erschien auf dem Boden ein Netz: rote Linien für Re f, blaue für Im f. Mit der Sonde hast du die eine Ausnahme gesucht und bei **z₀ = 0** gefunden. Dort ist f'(z₀) = 0, und die Anzeige meldet: nicht rechtwinklig. Die roten Linien durch 0 sind die Diagonalen y = ±x, die blauen die Achsen; Rot und Blau treffen sich unter 45°.

Bei **z³** zählte die Fläche Re f drei Berge und drei Täler, den „Affensattel“. Bei **eᶻ** hast du an mehreren Stellen geprüft, zum Beispiel bei z₀ = 1 + i mit f(z₀) = 1,47 + 2,29i. Überall schnitten sich die Linien rechtwinklig.

<table><tr><th>Sonde</th><th>f(z₀)</th><th>f'(z₀)</th><th>Schnittwinkel</th></tr><tr><td>z², 1 + 0,5i</td><td>0,75 + i</td><td>2 + i</td><td>rechtwinklig</td></tr><tr><td>z², 0</td><td>0</td><td>0</td><td>nicht rechtwinklig</td></tr><tr><td>eᶻ, 1 + i</td><td>1,47 + 2,29i</td><td>1,47 + 2,29i</td><td>rechtwinklig</td></tr></table>`,
    zh: `你先看到了 f(z) = z²。设 z = x + y·i，则 z² = (x² − y²) + 2xy·i。曲面显示的是 **Re f = x² − y²**：一个马鞍面。曲面上红色表示正值，蓝色表示负值。探针位于 z₀ = 1 + 0.5i，下方显示 f(z₀) = 0.75 + i，f'(z₀) = 2 + i。

然后你切换到 **Im f = 2xy**。这是同一个马鞍面，转了 45°：山峰现在位于第一和第三象限，山谷位于第二和第四象限。

打开等高线后，底面上出现了一张网：红线属于 Re f，蓝线属于 Im f。你用探针寻找唯一的例外，在 **z₀ = 0** 处找到了它。那里 f'(z₀) = 0，读数显示“不成直角”。经过 0 的红线是对角线 y = ±x，蓝线是坐标轴；红线和蓝线成 45° 相交。

对 **z³**，曲面 Re f 有三座山和三个谷，即“猴鞍面”。对 **eᶻ**，你在几个位置做了检验，例如 z₀ = 1 + i 处，f(z₀) = 1.47 + 2.29i。所有地方两族线都成直角相交。

<table><tr><th>探针</th><th>f(z₀)</th><th>f'(z₀)</th><th>交角</th></tr><tr><td>z²，1 + 0.5i</td><td>0.75 + i</td><td>2 + i</td><td>直角</td></tr><tr><td>z²，0</td><td>0</td><td>0</td><td>不是直角</td></tr><tr><td>eᶻ，1 + i</td><td>1.47 + 2.29i</td><td>1.47 + 2.29i</td><td>直角</td></tr></table>`,
    en: `First you saw f(z) = z². With z = x + y·i, z² = (x² − y²) + 2xy·i. The surface showed **Re f = x² − y²**: a saddle. On the surface red means positive values, blue negative ones. The probe was at z₀ = 1 + 0.5i, and below you read f(z₀) = 0.75 + i and f'(z₀) = 2 + i.

Then you switched to **Im f = 2xy**. It is the same saddle, turned by 45°: the hills now lie in quadrants I and III, the valleys in II and IV.

With the level lines a net appeared on the floor: red lines for Re f, blue ones for Im f. With the probe you searched for the one exception and found it at **z₀ = 0**. There f'(z₀) = 0, and the readout says: not at right angles. The red lines through 0 are the diagonals y = ±x, the blue ones are the axes; red and blue meet at 45°.

For **z³** the surface Re f had three hills and three valleys, the "monkey saddle". For **eᶻ** you checked several places, for example z₀ = 1 + i with f(z₀) = 1.47 + 2.29i. The lines crossed at right angles everywhere.

<table><tr><th>Probe</th><th>f(z₀)</th><th>f'(z₀)</th><th>Crossing</th></tr><tr><td>z², 1 + 0.5i</td><td>0.75 + i</td><td>2 + i</td><td>right angle</td></tr><tr><td>z², 0</td><td>0</td><td>0</td><td>not a right angle</td></tr><tr><td>eᶻ, 1 + i</td><td>1.47 + 2.29i</td><td>1.47 + 2.29i</td><td>right angle</td></tr></table>`
  },
  why: {
    de: `**Warum zwei Flächen?** Eingabe z und Ausgabe f(z) haben je zwei Koordinaten, zusammen vier. Zeichnen können wir nur drei. Also nimmt man die Ebene für z und als Höhe nur **eine** Zahl: Re f oder Im f.

**Warum Sattel und Affensattel?** In Polarform ist z = r·e^(iφ), also zⁿ = rⁿ·e^(inφ) und Re(zⁿ) = rⁿ·cos(nφ). Läufst du einmal um den Nullpunkt, durchläuft cos(nφ) n volle Schwingungen: n Berge und n Täler. Entsprechend ist Im(z²) = r²·sin 2φ = r²·cos 2(φ − 45°), also genau der um 45° gedrehte Sattel.

**Warum der rechte Winkel?** Die Ableitung sagt, was f in der Nähe von z₀ tut: f(z₀ + h) ≈ f(z₀) + f'(z₀)·h für kleine h. Eine Multiplikation mit der komplexen Zahl f'(z₀) ≠ 0 ist eine **Drehstreckung**: Alle kleinen Pfeile h werden um denselben Winkel gedreht und mit demselben Faktor gestreckt. Der Winkel zwischen zwei Pfeilen bleibt dabei gleich. Wie eine Lupe, die man leicht dreht: Das Bild wird größer und erscheint gedreht, aber nicht verzerrt.

Nun die Höhenlinien: Auf einer roten Linie ist Re f konstant, ihr Bild liegt also auf einer **senkrechten** Geraden. Das Bild einer blauen Linie (Im f konstant) liegt auf einer **waagrechten** Geraden. Die Bilder stehen senkrecht aufeinander. Weil f Winkel erhält, standen auch die Linien selbst senkrecht aufeinander.

**Und bei f'(z₀) = 0?** Dann fällt der lineare Anteil weg, und der nächste Term entscheidet. Bei z² um 0 verdoppelt sich jeder Winkel zum Nullpunkt: Aus den 45° zwischen roter und blauer Linie werden im Bild 90°. Bei z³ werden die Winkel verdreifacht: Rot und Blau treffen sich in 0 schon unter 30°.

**eᶻ** hat die Ableitung eᶻ. Ihr Betrag ist eˣ > 0, sie ist also nirgends 0. Darum ist eᶻ überall winkeltreu. Außerdem gilt e^(z+2πi) = eᶻ: Das Netz wiederholt sich in y-Richtung mit der Periode 2π. Im Labor ist der Ausschnitt nur 4 hoch, eine ganze Periode (etwa 6,28) passt nicht hinein.`,
    zh: `**为什么要两个曲面？** 输入 z 和输出 f(z) 各有两个坐标，一共四个，而我们只能画三维。所以用平面表示 z，高度只取**一个**数：Re f 或 Im f。

**为什么是马鞍面和猴鞍面？** 用极坐标形式 z = r·e^(iφ)，则 zⁿ = rⁿ·e^(inφ)，Re(zⁿ) = rⁿ·cos(nφ)。绕原点走一圈，cos(nφ) 完成 n 次完整的振荡：n 座山和 n 个谷。同样，Im(z²) = r²·sin 2φ = r²·cos 2(φ − 45°)，正是转了 45° 的马鞍面。

**为什么成直角？** 导数告诉我们 f 在 z₀ 附近做什么：当 h 很小时，f(z₀ + h) ≈ f(z₀) + f'(z₀)·h。乘以复数 f'(z₀) ≠ 0 是一个**旋转伸缩**：所有小箭头 h 都转过同样的角度、伸长同样的倍数，两个箭头之间的夹角保持不变。这就像把放大镜里的像稍微转一下：图变大了、转了一点，但没有扭曲。

再看等高线：在一条红线上 Re f 不变，所以它的像位于一条**竖直**直线上。一条蓝线（Im f 不变）的像位于一条**水平**直线上。两条像线互相垂直。因为 f 保持角度，原来的两条线本身也互相垂直。

**f'(z₀) = 0 时呢？** 这时一次项消失，由下一项决定。对 0 附近的 z²，以原点为顶点的每个角都加倍：红线和蓝线之间的 45° 在像中变成 90°。对 z³，角度变为三倍：红线和蓝线在 0 处只成 30° 相交。

**eᶻ** 的导数还是 eᶻ，它的模是 eˣ > 0，所以处处不为 0。因此 eᶻ 处处保角。另外 e^(z+2πi) = eᶻ：这张网在 y 方向以 2π 为周期重复。实验中的区域高度只有 4，放不下一个完整的周期（约 6.28）。`,
    en: `**Why two surfaces?** The input z and the output f(z) have two coordinates each, four in all. We can only draw three. So the plane stands for z and the height is just **one** number: Re f or Im f.

**Why saddle and monkey saddle?** In polar form z = r·e^(iφ), so zⁿ = rⁿ·e^(inφ) and Re(zⁿ) = rⁿ·cos(nφ). Walk once round the origin and cos(nφ) goes through n full oscillations: n hills and n valleys. Likewise Im(z²) = r²·sin 2φ = r²·cos 2(φ − 45°), exactly the saddle turned by 45°.

**Why the right angle?** The derivative tells what f does near z₀: f(z₀ + h) ≈ f(z₀) + f'(z₀)·h for small h. Multiplying by the complex number f'(z₀) ≠ 0 is a **rotation-and-stretch**: all small arrows h are turned by the same angle and stretched by the same factor. The angle between two arrows stays the same. Like a magnifying glass image turned a little: bigger and turned, but not distorted.

Now the level lines: on a red line Re f is constant, so its image lies on a **vertical** straight line. The image of a blue line (Im f constant) lies on a **horizontal** one. The images are perpendicular. Because f preserves angles, the lines themselves were perpendicular too.

**And where f'(z₀) = 0?** Then the linear part drops out and the next term decides. For z² around 0 every angle at the origin is doubled: the 45° between the red and the blue line become 90° in the image. For z³ angles are tripled: red and blue already meet at 30° at 0.

**eᶻ** has the derivative eᶻ. Its modulus is eˣ > 0, so it is never 0. That is why eᶻ preserves angles everywhere. Also e^(z+2πi) = eᶻ: the net repeats in the y direction with period 2π. The window in the lab is only 4 high, so a whole period (about 6.28) does not fit in.`
  },
  formula: {
    intro: {
      de: 'Ist f in z₀ komplex differenzierbar, so wirkt f dort im Kleinen wie eine Multiplikation mit der Ableitung.',
      zh: '如果 f 在 z₀ 处复可导，那么在局部 f 就像乘以它的导数。',
      en: 'If f is complex differentiable at z₀, then locally f acts like multiplication by the derivative.'
    },
    eq: 'f(z₀ + h) ≈ f(z₀) + f\'(z₀)·h',
    read: {
      de: 'Der Funktionswert in der Nähe ist der Wert bei z₀ plus Ableitung mal kleiner Schritt h.',
      zh: '附近的函数值 ≈ z₀ 处的值加上导数乘以小步长 h。',
      en: 'The value nearby is the value at z₀ plus the derivative times the small step h.'
    },
    symbols: [
      ['z₀', { de: 'Stelle, die betrachtet wird (im Labor: die Sonde)', zh: '所考察的点（实验中即探针）', en: 'point being studied (in the lab: the probe)' }],
      ['h', { de: 'kleiner komplexer Schritt', zh: '很小的复数步长', en: 'small complex step' }],
      ['f\'(z₀)', { de: 'Ableitung: ihr Betrag ist der Streckfaktor, ihr Winkel der Drehwinkel (falls nicht 0)', zh: '导数：它的模是伸缩倍数，辐角是旋转角（当它不为 0 时）', en: 'derivative: its modulus is the stretch factor, its angle the rotation angle (if not 0)' }]
    ],
    example: {
      de: `Für f(z) = z² ist f'(z) = 2z. Bei z₀ = 1 + 0,5i also f'(z₀) = 2 + i.

Betrag: |2 + i| = √(2² + 1²) = √5 ≈ 2,24. Winkel: tan α = 1/2, also α ≈ 26,6°.

Ein kleines Stück um z₀ wird also etwa 2,24-fach vergrößert und um etwa 26,6° gedreht. Winkel bleiben dabei erhalten.`,
      zh: `对 f(z) = z²，f'(z) = 2z。在 z₀ = 1 + 0.5i 处，f'(z₀) = 2 + i。

模：|2 + i| = √(2² + 1²) = √5 ≈ 2.24。辐角：tan α = 1/2，所以 α ≈ 26.6°。

也就是说，z₀ 附近的一小块图形大约放大到 2.24 倍，并旋转约 26.6°，角度保持不变。`,
      en: `For f(z) = z², f'(z) = 2z. At z₀ = 1 + 0.5i this gives f'(z₀) = 2 + i.

Modulus: |2 + i| = √(2² + 1²) = √5 ≈ 2.24. Angle: tan α = 1/2, so α ≈ 26.6°.

So a small piece around z₀ is enlarged about 2.24 times and turned by about 26.6°. Angles are preserved.`
    },
    deeper: {
      de: `Ein zweiter Beweis mit Gradienten: Schreibe f = u + i·v. Für komplex differenzierbare f gelten die Cauchy-Riemann-Gleichungen ∂u/∂x = ∂v/∂y und ∂u/∂y = −∂v/∂x. Ist f' = p + q·i, so ist grad u = (p, −q) und grad v = (q, p). Ihr Skalarprodukt ist p·q − q·p = 0. Gradienten stehen senkrecht auf den Höhenlinien, also schneiden sich die Höhenlinien rechtwinklig, solange p und q nicht beide 0 sind.

Außerdem folgt ∂²u/∂x² + ∂²u/∂y² = 0: u ist **harmonisch**. Darum hat weder Re f noch Im f einer solchen nicht konstanten Funktion im Inneren ein Maximum oder Minimum.`,
      zh: `用梯度的另一种证明：写成 f = u + i·v。复可导的 f 满足柯西-黎曼方程 ∂u/∂x = ∂v/∂y 和 ∂u/∂y = −∂v/∂x。若 f' = p + q·i，则 grad u = (p, −q)，grad v = (q, p)。它们的数量积为 p·q − q·p = 0。梯度垂直于等高线，所以只要 p 和 q 不同时为 0，两族等高线就成直角相交。

还可以推出 ∂²u/∂x² + ∂²u/∂y² = 0：u 是**调和函数**。因此这样的非常数函数，它的 Re f 和 Im f 在内部都没有极大值或极小值。`,
      en: `A second proof with gradients: write f = u + i·v. Complex differentiable f satisfy the Cauchy–Riemann equations ∂u/∂x = ∂v/∂y and ∂u/∂y = −∂v/∂x. If f' = p + q·i, then grad u = (p, −q) and grad v = (q, p). Their dot product is p·q − q·p = 0. Gradients are perpendicular to level lines, so the level lines cross at right angles as long as p and q are not both 0.

It also follows that ∂²u/∂x² + ∂²u/∂y² = 0: u is **harmonic**. So neither Re f nor Im f of such a non-constant function has a maximum or minimum inside.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Fläche Re f ist der Graph von f.“', zh: '“曲面 Re f 就是 f 的图像。”', en: '"The surface Re f is the graph of f."' },
      fix: {
        de: 'Sie zeigt nur die halbe Information. Zu z₀ = 1 + 0,5i gehört f(z₀) = 0,75 + i: Die Höhe auf Re f ist 0,75, der Imaginärteil 1 steht auf der anderen Fläche. Der ganze Graph von f braucht vier Dimensionen.',
        zh: '它只显示了一半信息。z₀ = 1 + 0.5i 对应 f(z₀) = 0.75 + i：Re f 曲面上的高度是 0.75，虚部 1 要到另一个曲面上去看。f 的完整图像需要四个维度。',
        en: 'It shows only half of the information. z₀ = 1 + 0.5i belongs to f(z₀) = 0.75 + i: the height on Re f is 0.75, the imaginary part 1 is on the other surface. The full graph of f needs four dimensions.'
      }
    },
    {
      claim: { de: '„Winkeltreu heißt: Formen und Größen bleiben gleich.“', zh: '“保角就是形状和大小都不变。”', en: '"Angle-preserving means shapes and sizes stay the same."' },
      fix: {
        de: 'Wo f\'(z) ≠ 0 ist, bleiben nur die Winkel zwischen Kurven erhalten, und zwar im Kleinen. Längen werden mit |f\'(z₀)| gestreckt, und dieser Faktor ist von Ort zu Ort verschieden. Große Figuren können stark verbogen werden.',
        zh: '在 f\'(z) ≠ 0 的地方，保持不变的只有曲线之间的夹角，而且是局部的。长度按 |f\'(z₀)| 伸缩，这个倍数因位置而异。大的图形可能被严重弯曲。',
        en: 'Where f\'(z) ≠ 0, only the angles between curves are preserved, and only locally. Lengths are stretched by |f\'(z₀)|, and this factor differs from place to place. Large figures can be strongly bent.'
      }
    },
    {
      claim: { de: '„Am Sattelpunkt z = 0 ist z² winkeltreu, denn die roten Linien schneiden sich dort unter 90°.“', zh: '“在鞍点 z = 0 处 z² 仍保角，因为红线在那里成 90° 相交。”', en: '"At the saddle point z = 0, z² preserves angles, since the red lines cross there at 90°."' },
      fix: {
        de: 'Winkeltreu müsste f für **jedes** Paar von Kurven sein. Die beiden roten Diagonalen landen aber beide auf der imaginären Achse: Die Halbgeraden bei 45° und 135°, die 90° einschließen, zeigen im Bild nach oben und unten, also 180°. Ebenso werden aus den 45° zwischen der Diagonale y = x und der x-Achse im Bild 90°.',
        zh: '保角要求**任何**一对曲线的夹角都不变。可是两条红色对角线都被映到虚轴上：45° 和 135° 方向的两条射线夹角是 90°，它们的像一条朝上、一条朝下，夹角是 180°。同样，对角线 y = x 与 x 轴之间的 45° 在像中变成 90°。',
        en: 'Preserving angles would have to work for **every** pair of curves. But the two red diagonals both land on the imaginary axis: the rays at 45° and 135°, which enclose 90°, point up and down in the image, that is 180°. Likewise the 45° between the diagonal y = x and the x axis become 90° in the image.'
      }
    },
    {
      claim: { de: '„eᶻ wächst immer, also wird sie nie wieder dieselben Werte annehmen.“', zh: '“eᶻ 一直在增大，所以不会再取到同样的值。”', en: '"eᶻ always grows, so it never takes the same values again."' },
      fix: {
        de: 'Das gilt nur auf der reellen Achse. In y-Richtung dreht sich der Wert nur: e^(x+iy) = eˣ·(cos y + i·sin y). Nach 2π ist derselbe Wert wieder da.',
        zh: '这只在实轴上成立。沿 y 方向函数值只是在旋转：e^(x+iy) = eˣ·(cos y + i·sin y)。走过 2π 后又回到同一个值。',
        en: 'That holds only on the real axis. In the y direction the value just rotates: e^(x+iy) = eˣ·(cos y + i·sin y). After 2π the same value is back.'
      }
    }
  ],
  life: {
    de: `**Felder in der Ebene:** Im ladungsfreien Gebiet einer ebenen Anordnung verhalten sich Äquipotentiallinien und Feldlinien wie die roten und blauen Linien: Wo das Feld nicht null ist, stehen sie senkrecht aufeinander. Dasselbe gilt für Linien gleicher Temperatur und die Wege des Wärmeflusses in einer gleichmäßig aufgebauten Platte im Gleichgewicht ohne Wärmequellen.

**Strömungen:** Klassische Aerodynamik nutzt die Joukowski-Abbildung. Sie verwandelt bestimmte Kreise in Profile, die wie Tragflügel aussehen, und überträgt dabei die leicht berechenbare Strömung um den Kreis auf das Profil.

**Karten:** Auch die Mercator-Karte ist [[winkeltreu]]: Kurswinkel stimmen, aber Flächen werden in Polnähe stark vergrößert.

Im nächsten Experiment, **Mandelbrot- und Julia-Mengen**, wendest du die Funktion z² + c immer wieder an und untersuchst, ob die Werte beschränkt bleiben.`,
    zh: `**平面中的场：** 在没有电荷的区域里，对平面问题，等势线和电场线就像红线和蓝线：在场强不为零的地方，它们互相垂直。在材质均匀、没有热源、达到稳定状态的平板中，等温线和热流路径也是如此。

**流动：** 经典空气动力学使用茹科夫斯基变换。它把某些圆变成类似机翼的剖面，同时把圆周围容易计算的流动搬到剖面周围。

**地图：** 墨卡托地图也是[[winkeltreu]]的：航向角是正确的，但靠近两极的面积被大大放大。

在下一个实验**曼德博集合与朱利亚集合**中，你将反复应用函数 z² + c，研究所得的值是否保持有界。`,
    en: `**Fields in the plane:** in a charge-free region of a flat arrangement, equipotential lines and field lines are like the red and blue lines: where the field is not zero, they are perpendicular. The same holds for lines of equal temperature and the paths of heat flow in a uniform plate in steady state without heat sources.

**Flows:** classical aerodynamics uses the Joukowski map. It turns certain circles into shapes that look like wing profiles and carries the easily computed flow round the circle over to the profile.

**Maps:** the Mercator map is also [[winkeltreu]]: compass directions are right, but areas near the poles are strongly enlarged.

In the next experiment, **Mandelbrot and Julia sets**, you apply the function z² + c again and again and study whether the values stay bounded.`
  },
  quiz: [
    {
      q: { de: 'Wie viele Berge hat die Fläche Re(z⁴) um den Nullpunkt?', zh: '曲面 Re(z⁴) 在原点周围有几座山？', en: 'How many hills does the surface Re(z⁴) have around the origin?' },
      options: [
        { de: 'vier', zh: '四座', en: 'four' },
        { de: 'zwei', zh: '两座', en: 'two' },
        { de: 'acht', zh: '八座', en: 'eight' }
      ],
      answer: 0,
      explain: { de: 'Re(z⁴) = r⁴·cos 4φ. Bei einem Umlauf schwingt cos 4φ viermal: vier Berge und vier Täler.', zh: 'Re(z⁴) = r⁴·cos 4φ。绕一圈 cos 4φ 振荡四次：四座山和四个谷。', en: 'Re(z⁴) = r⁴·cos 4φ. Going once round, cos 4φ oscillates four times: four hills and four valleys.' }
    },
    {
      q: { de: 'Wie wirkt f(z) = z² im Kleinen um z₀ = i?', zh: 'f(z) = z² 在 z₀ = i 附近的局部作用是什么？', en: 'How does f(z) = z² act locally around z₀ = i?' },
      options: [
        { de: 'Drehung um 90° und Streckung mit Faktor 2', zh: '旋转 90° 并伸长为 2 倍', en: 'rotation by 90° and stretching by factor 2' },
        { de: 'Drehung um 180° ohne Streckung', zh: '旋转 180°，不伸缩', en: 'rotation by 180° without stretching' },
        { de: 'Streckung mit Faktor 2 ohne Drehung', zh: '伸长为 2 倍，不旋转', en: 'stretching by factor 2 without rotation' }
      ],
      answer: 0,
      explain: { de: 'f\'(i) = 2i: Betrag 2, Winkel 90°.', zh: 'f\'(i) = 2i：模 2，辐角 90°。', en: 'f\'(i) = 2i: modulus 2, angle 90°.' }
    },
    {
      q: { de: 'An welcher Stelle ist f(z) = z² + 4z nicht winkeltreu?', zh: 'f(z) = z² + 4z 在哪一点不保角？', en: 'At which point does f(z) = z² + 4z fail to preserve angles?' },
      options: [
        { de: 'nur bei z = −2', zh: '只在 z = −2 处', en: 'only at z = −2' },
        { de: 'nur bei z = 0', zh: '只在 z = 0 处', en: 'only at z = 0' },
        { de: 'nirgends, sie ist überall winkeltreu', zh: '没有，它处处保角', en: 'nowhere, it preserves angles everywhere' }
      ],
      answer: 0,
      explain: { de: 'f\'(z) = 2z + 4 ist genau bei z = −2 gleich 0.', zh: 'f\'(z) = 2z + 4 恰好在 z = −2 处等于 0。', en: 'f\'(z) = 2z + 4 is 0 exactly at z = −2.' }
    }
  ],
  ledger: [
    { v: 0.75, calc: () => 1 * 1 - 0.5 * 0.5, note: 'Re z² at 1+0.5i' },
    { v: 0.5, calc: () => 0.5, note: 'probe y' },
    { v: 1, calc: () => 2 * 1 * 0.5, note: 'Im z² at 1+0.5i' },
    { v: 2, calc: () => 2 * 1, note: "Re f' at 1+0.5i" },
    { v: 45, calc: () => Math.atan2(1, 1) * 180 / Math.PI, note: 'angle diagonal/axis' },
    { v: 90, calc: () => 2 * 45, note: 'doubled angle' },
    { v: 180, calc: () => 2 * (135 - 45), note: 'image angle of the two diagonal rays' },
    { v: 30, calc: () => 90 / 3, note: 'angle red/blue at 0 for z³' },
    { v: 1.47, calc: () => Math.E * Math.cos(1), note: 'Re e^(1+i)' },
    { v: 2.29, calc: () => Math.E * Math.sin(1), note: 'Im e^(1+i)' },
    { v: 4, calc: () => 2 - (-2), note: 'window height' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 'period 2π' },
    { v: 2.24, calc: () => Math.hypot(2, 1), note: "|f'|" },
    { v: 5, calc: () => 2 * 2 + 1 * 1, note: '|2+i|²' },
    { v: 26.6, calc: () => Math.atan(0.5) * 180 / Math.PI, note: "arg f'" }
  ]
});
