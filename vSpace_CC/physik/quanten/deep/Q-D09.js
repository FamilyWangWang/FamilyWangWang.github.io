/* Q-D09 · Wissen: Der zweidimensionale Kasten / 二维势阱 / The two-dimensional box */
Lab.deep({
  id: 'Q-D09',
  lead: {
    de: 'Ein Elektron, das in einer kleinen rechteckigen Fläche eingesperrt ist, kann nur ganz bestimmte Zustände annehmen. Jeden beschreiben **zwei** [[quantenzahl|Quantenzahlen]] n_x und n_y. In einem Quadrat haben verschiedene Zustände oft dieselbe Energie: Sie sind **entartet**.',
    zh: '被关在一小块长方形区域里的电子，只能处于某些特定的状态。每个状态由**两个**[[quantenzahl|量子数]] n_x 和 n_y 描述。在正方形中，不同的状态常常能量相同：它们是**简并**的。',
    en: 'An electron trapped in a small rectangular area can only take on certain states. Each one is described by **two** [[quantenzahl|quantum numbers]] n_x and n_y. In a square, different states often have the same energy: they are **degenerate**.'
  },
  seen: {
    de: `Zuerst war das Elektron in einem Quadrat von 1 nm × 1 nm eingesperrt. Die 3D-Fläche zeigt die [[wellenfunktion|Wellenfunktion]] ψ: blau positiv, rot negativ, am Rand überall null.

Dann hast du (n_x, n_y) = (2, 1) eingestellt. Eine [[knotenlinie|Knotenlinie]] teilt das Quadrat in zwei Hälften, und die Energie stieg von 0,75 eV für (1, 1) auf 1,88 eV. Bei (1, 2) kam wieder 1,88 eV heraus, nur die Knotenlinie war um 90° gedreht.

Danach hast du die Seite b auf 1,5 nm verlängert. Nun trennen sich die Werte:

<table><tr><th>Zustand</th><th>b = 1 nm</th><th>b = 1,5 nm</th></tr><tr><td>(1, 1)</td><td>0,75 eV</td><td>0,54 eV</td></tr><tr><td>(2, 1)</td><td>1,88 eV</td><td>1,67 eV</td></tr><tr><td>(1, 2)</td><td>1,88 eV</td><td>1,04 eV</td></tr><tr><td>(2, 2)</td><td>3,01 eV</td><td>2,17 eV</td></tr></table>

Zuletzt hast du im Quadrat (2, 2) gewählt und |ψ|² eingeschaltet. Aus dem Schachbrett von Plus und Minus wurden vier gleich hohe Hügel.

Unter der 3D-Ansicht rechnet das Labor die Energie mit deinen Werten vor und nennt die Zahl der senkrechten und waagerechten Knotenlinien. Im Schema der [[energieniveau|Energieniveaus]] ist der gewählte Zustand rot markiert. Zustände mit gleicher Energie stehen dort auf **einer** gemeinsamen Linie. Im Rechteck rücken sie auf getrennte Linien auseinander.`,
    zh: `开始时电子被关在 1 nm × 1 nm 的正方形里。3D 曲面表示[[wellenfunktion]] ψ：蓝色为正，红色为负，在边界上处处为零。

接着你设定了 (n_x, n_y) = (2, 1)。一条[[knotenlinie]]把正方形分成两半，能量从 (1, 1) 的 0.75 eV 升到 1.88 eV。在 (1, 2) 时又得到 1.88 eV，只是节线旋转了 90°。

然后你把边长 b 拉长到 1.5 nm。现在数值分开了：

<table><tr><th>状态</th><th>b = 1 nm</th><th>b = 1.5 nm</th></tr><tr><td>(1, 1)</td><td>0.75 eV</td><td>0.54 eV</td></tr><tr><td>(2, 1)</td><td>1.88 eV</td><td>1.67 eV</td></tr><tr><td>(1, 2)</td><td>1.88 eV</td><td>1.04 eV</td></tr><tr><td>(2, 2)</td><td>3.01 eV</td><td>2.17 eV</td></tr></table>

最后你在正方形中选了 (2, 2) 并打开 |ψ|²。正负相间的“棋盘”变成了四个一样高的“小山”。

在 3D 视图下方，实验室用你设定的数值算出能量，并给出竖直和水平节线的条数。在[[energieniveau]]示意图中，所选状态用红色标出。能量相同的状态画在**同一条**线上。换成长方形后，它们分开到不同的线上。`,
    en: `At first the electron was trapped in a square of 1 nm × 1 nm. The 3D surface shows the [[wellenfunktion]] ψ: blue positive, red negative, zero everywhere on the edge.

Then you set (n_x, n_y) = (2, 1). A [[knotenlinie]] divides the square into two halves, and the energy rose from 0.75 eV for (1, 1) to 1.88 eV. For (1, 2) you got 1.88 eV again, only the nodal line was rotated by 90°.

After that you lengthened side b to 1.5 nm. Now the values separate:

<table><tr><th>State</th><th>b = 1 nm</th><th>b = 1.5 nm</th></tr><tr><td>(1, 1)</td><td>0.75 eV</td><td>0.54 eV</td></tr><tr><td>(2, 1)</td><td>1.88 eV</td><td>1.67 eV</td></tr><tr><td>(1, 2)</td><td>1.88 eV</td><td>1.04 eV</td></tr><tr><td>(2, 2)</td><td>3.01 eV</td><td>2.17 eV</td></tr></table>

Finally you chose (2, 2) in the square and switched on |ψ|². The chessboard of plus and minus turned into four equally high hills.

Below the 3D view the lab works out the energy with your values and states the number of vertical and horizontal nodal lines. In the diagram of the [[energieniveau|energy levels]] the chosen state is marked in red. States with equal energy share **one** line there. In the rectangle they move apart onto separate lines.`
  },
  why: {
    de: `In unserem Modell sind die Wände unendlich hoch. Das Elektron kann nicht hinaus, also muss ψ am ganzen Rand null sein. Wie bei einer eingespannten Saite passen dann nur [[stehende_welle|stehende Wellen]] hinein: in x-Richtung n_x halbe Wellenlängen auf der Seite a, in y-Richtung n_y halbe Wellenlängen auf der Seite b.

Die Wellenfunktion ist das **Produkt** dieser beiden Wellen. Ein Produkt ist null, wenn einer der Faktoren null ist. Deshalb laufen die Knotenlinien gerade von Rand zu Rand: n_x − 1 quer zur Seite a und n_y − 1 quer zur Seite b.

Mehr halbe Wellen auf derselben Länge bedeuten eine kürzere Wellenlänge, also einen größeren Impuls und mehr Bewegungsenergie. Beide Richtungen tragen ihren Anteil bei, und die Anteile werden einfach addiert.

Die kleinste mögliche Quantenzahl ist in jeder Richtung 1. Mit n = 0 wäre der Sinus überall null, und dann gäbe es kein Elektron im Kasten. Deshalb kann die Energie des eingesperrten Elektrons nie null sein: Selbst der Grundzustand (1, 1) hat im Quadrat 0,75 eV.

Misst man den Ort an vielen gleich vorbereiteten Elektronen, häufen sich die Treffer dort, wo |ψ|² groß ist. Bei (2, 2) sind das die Mitten der vier Teilquadrate.

Im Quadrat kommt es nicht darauf an, welche Richtung die 2 bekommt: (2, 1) und (1, 2) gehen durch eine Drehung um 90° ineinander über. Diese **Symmetrie** erzwingt die gleiche Energie. Im Rechteck ist die Drehung nicht mehr möglich. Die 2 in der langen Richtung hat mehr Platz, die Welle dort ist länger, und (1, 2) liegt tiefer als (2, 1). Die Entartung ist aufgehoben.

Ein Vergleich: Auch eine quadratisch gespannte, ideale Trommelhaut schwingt in solchen Mustern mit ruhenden Linien. Dort gehört zu jedem Muster eine Tonfrequenz statt einer Energie, und die Formel dafür ist eine andere.`,
    zh: `在我们的模型中，势阱壁无限高。电子出不去，所以 ψ 在整个边界上必须为零。就像两端固定的弦一样，里面只容得下[[stehende_welle]]：x 方向上边长 a 内有 n_x 个半波长，y 方向上边长 b 内有 n_y 个半波长。

波函数是这两个波的**乘积**。只要有一个因子为零，乘积就为零。所以节线是从一边直通到另一边的直线：n_x − 1 条横穿边 a，n_y − 1 条横穿边 b。

同样的长度上半波越多，波长就越短，动量越大，动能也越大。两个方向各贡献一部分能量，两部分直接相加。

每个方向上最小的量子数都是 1。如果 n = 0，正弦处处为零，势阱里就没有电子了。所以被关住的电子能量永远不可能为零：在正方形中连基态 (1, 1) 也有 0.75 eV。

对许多以同样方式制备的电子测量位置，结果会集中在 |ψ|² 大的地方。对 (2, 2) 来说，就是四个小正方形的中心。

在正方形中，“2”给哪个方向都一样：(2, 1) 和 (1, 2) 旋转 90° 就能互相变换。这种**对称性**迫使它们能量相同。在长方形中不能再这样旋转了。“2”放在长方向上空间更大，那里的波长更长，所以 (1, 2) 比 (2, 1) 低。简并被解除了。

打个比方：一张绷成正方形的理想鼓面，振动时也会出现这种带静止线的图样。不过那里每个图样对应的是一个声音频率而不是能量，公式也不同。`,
    en: `In our model the walls are infinitely high. The electron cannot get out, so ψ must be zero along the whole edge. As with a string fixed at both ends, only [[stehende_welle|standing waves]] fit inside: in the x direction n_x half wavelengths on side a, in the y direction n_y half wavelengths on side b.

The wave function is the **product** of these two waves. A product is zero when one of its factors is zero. So the nodal lines run straight from edge to edge: n_x − 1 across side a and n_y − 1 across side b.

More half waves on the same length mean a shorter wavelength, so a larger momentum and more kinetic energy. Each direction contributes its share, and the shares are simply added.

The smallest possible quantum number in each direction is 1. With n = 0 the sine would be zero everywhere, and there would be no electron in the box. So the energy of the trapped electron can never be zero: even the ground state (1, 1) has 0.75 eV in the square.

If you measure the position of many identically prepared electrons, the hits pile up where |ψ|² is large. For (2, 2) these are the centres of the four small squares.

In the square it does not matter which direction gets the 2: (2, 1) and (1, 2) turn into each other by a rotation through 90°. This **symmetry** forces the energy to be the same. In the rectangle that rotation is no longer possible. The 2 in the long direction has more room, the wave there is longer, and (1, 2) lies lower than (2, 1). The degeneracy is lifted.

A comparison: an ideal drum skin stretched as a square also vibrates in such patterns with lines at rest. There each pattern has a sound frequency instead of an energy, and the formula for it is different.`
  },
  formula: {
    intro: {
      de: 'Für das Elektron im Rechteck mit unendlich hohen Wänden gilt, mit ψ als Produkt zweier Sinuswellen:',
      zh: '对于势阱壁无限高的长方形中的电子，ψ 是两个正弦波的乘积，并且有：',
      en: 'For the electron in a rectangle with infinitely high walls, with ψ a product of two sine waves:'
    },
    eq: {
      de: 'ψ = sin(n_x π x/a) · sin(n_y π y/b)    E = h²/(8 m_e) · (n_x²/a² + n_y²/b²)    h²/(8 m_e) = 0,376 eV·nm²',
      zh: 'ψ = sin(n_x π x/a) · sin(n_y π y/b)    E = h²/(8 m_e) · (n_x²/a² + n_y²/b²)    h²/(8 m_e) = 0.376 eV·nm²',
      en: 'ψ = sin(n_x π x/a) · sin(n_y π y/b)    E = h²/(8 m_e) · (n_x²/a² + n_y²/b²)    h²/(8 m_e) = 0.376 eV·nm²'
    },
    read: {
      de: 'E gleich h Quadrat durch acht m e, mal die Summe aus n x Quadrat durch a Quadrat und n y Quadrat durch b Quadrat.',
      zh: 'E 等于 h 的平方除以八倍电子质量，再乘以 n_x 平方除以 a 平方与 n_y 平方除以 b 平方之和。',
      en: 'E equals h squared over eight m e, times the sum of n x squared over a squared and n y squared over b squared.'
    },
    symbols: [
      ['ψ', { de: 'Wellenfunktion, hier ohne Vorfaktor', zh: '波函数，这里省略了归一化系数', en: 'wave function, here without the prefactor' }],
      ['n_x, n_y', { de: 'Quantenzahlen 1, 2, 3, …', zh: '量子数 1、2、3……', en: 'quantum numbers 1, 2, 3, …' }],
      ['a, b', { de: 'Seitenlängen des Kastens in nm', zh: '势阱的边长，单位 nm', en: 'side lengths of the box in nm' }],
      ['h', { de: 'Plancksches Wirkungsquantum in J·s', zh: '普朗克常量，单位 J·s', en: 'Planck constant in J·s' }],
      ['m_e', { de: 'Masse des Elektrons in kg', zh: '电子质量，单位 kg', en: 'mass of the electron in kg' }],
      ['E', { de: 'Energie, hier in eV', zh: '能量，这里单位为 eV', en: 'energy, here in eV' }]
    ],
    example: {
      de: `**Quadrat**, a = b = 1 nm, Zustand (2, 1):

E = 0,376 eV · (4/1 + 1/1) = 0,376 eV · 5 = **1,88 eV**

**Rechteck**, b = 1,5 nm, Zustand (1, 2):

E = 0,376 eV · (1/1 + 4/2,25) = 0,376 eV · 2,778 ≈ **1,04 eV**`,
      zh: `**正方形**，a = b = 1 nm，状态 (2, 1)：

E = 0.376 eV × (4/1 + 1/1) = 0.376 eV × 5 = **1.88 eV**

**长方形**，b = 1.5 nm，状态 (1, 2)：

E = 0.376 eV × (1/1 + 4/2.25) = 0.376 eV × 2.778 ≈ **1.04 eV**`,
      en: `**Square**, a = b = 1 nm, state (2, 1):

E = 0.376 eV · (4/1 + 1/1) = 0.376 eV · 5 = **1.88 eV**

**Rectangle**, b = 1.5 nm, state (1, 2):

E = 0.376 eV · (1/1 + 4/2.25) = 0.376 eV · 2.778 ≈ **1.04 eV**`
    },
    deeper: {
      de: 'Im Quadrat hat auch jede Summe aus den Wellenfunktionen von (2, 1) und (1, 2) dieselbe Energie. Addiert man beide zu gleichen Teilen, liegt die Knotenlinie auf einer Diagonale. Die Knotenlinien eines entarteten Niveaus sind also nicht festgelegt. Die Regel „n_x − 1 und n_y − 1“ gilt für die Produktzustände, die das Labor zeigt.',
      zh: '在正方形中，(2, 1) 与 (1, 2) 的波函数相加得到的任何组合，能量也相同。两者等量相加时，节线落在一条对角线上。可见简并能级的节线并不是固定的。“n_x − 1 和 n_y − 1”这条规则适用于实验室中显示的乘积态。',
      en: 'In the square every sum of the wave functions of (2, 1) and (1, 2) has the same energy too. Adding both in equal parts puts the nodal line on a diagonal. So the nodal lines of a degenerate level are not fixed. The rule "n_x − 1 and n_y − 1" holds for the product states the lab shows.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(2, 1) und (1, 2) haben dieselbe Energie, also sind sie derselbe Zustand.“', zh: '“(2, 1) 和 (1, 2) 能量相同，所以是同一个状态。”', en: '"(2, 1) and (1, 2) have the same energy, so they are the same state."' },
      fix: {
        de: 'Es sind zwei verschiedene Wellenfunktionen: Bei der einen liegt das Elektron bevorzugt links und rechts, bei der anderen „oben und unten“. Gleiche Energie bei verschiedenen Zuständen heißt gerade Entartung.',
        zh: '它们是两个不同的波函数：一个状态中电子偏向左右两侧，另一个偏向“上下”两侧。不同的状态能量相同，这正是简并的含义。',
        en: 'They are two different wave functions: in one the electron tends to be on the left and right, in the other "at the top and bottom". Different states with equal energy is exactly what degeneracy means.'
      }
    },
    {
      claim: { de: '„In den roten Bereichen ist die Wahrscheinlichkeit negativ oder das Elektron seltener.“', zh: '“红色区域的概率是负的，或者电子较少出现在那里。”', en: '"In the red regions the probability is negative, or the electron is found there less often."' },
      fix: {
        de: 'Rot ist nur das Vorzeichen von ψ. Die [[wellenfunktion|Wellenfunktion]] ist keine Wahrscheinlichkeit; die Wahrscheinlichkeitsdichte ist |ψ|², und die ist nie negativ. Bei (2, 2) sind alle vier Hügel gleich hoch.',
        zh: '红色只表示 ψ 的符号。波函数本身不是概率；概率密度是 |ψ|²，它永远不为负。在 (2, 2) 中四个“小山”一样高。',
        en: 'Red is only the sign of ψ. The [[wellenfunktion]] is not a probability; the probability density is |ψ|², and that is never negative. For (2, 2) all four hills are equally high.'
      }
    },
    {
      claim: { de: '„Gleich viele Knotenlinien bedeuten gleiche Energie.“', zh: '“节线数目相同，能量就相同。”', en: '"The same number of nodal lines means the same energy."' },
      fix: {
        de: 'Entscheidend ist, wie die Knotenlinien verteilt sind. Im Quadrat haben (3, 1) und (2, 2) je zwei Linien, aber 3,76 eV und 3,01 eV.',
        zh: '关键在于节线怎样分配。在正方形中，(3, 1) 和 (2, 2) 都有两条节线，能量却是 3.76 eV 和 3.01 eV。',
        en: 'What matters is how the nodal lines are shared out. In the square (3, 1) and (2, 2) have two lines each, but 3.76 eV and 3.01 eV.'
      }
    }
    ,
    {
      claim: { de: '„Die Höhe der Fläche zeigt, wo sich das Elektron im Raum nach oben bewegt.“', zh: '“曲面的高度表示电子在空间中向上运动到哪里。”', en: '"The height of the surface shows where the electron moves upwards in space."' },
      fix: {
        de: 'Das Elektron ist in unserem Modell auf eine ebene Fläche beschränkt. Die Höhe im 3D-Bild ist keine Ortskoordinate, sondern der Wert von ψ oder, mit eingeschaltetem Schalter, von |ψ|² an dieser Stelle. Auch die Berge sind also keine Gegenstände im Kasten, sondern ein Diagramm über der Fläche.',
        zh: '在我们的模型中，电子只限于一个平面内。3D 图中的高度不是空间坐标，而是该处 ψ 的值；打开开关后则是 |ψ|² 的值。所以那些“小山”并不是势阱里的实物，而是画在平面上方的函数图。',
        en: 'In our model the electron is confined to a flat area. The height in the 3D picture is not a position coordinate but the value of ψ or, with the switch on, of |ψ|² at that spot. So the hills are not objects in the box but a graph drawn above the area.'
      }
    }
  ],
  life: {
    de: `**Quantenpunkte** sind winzige Halbleiterkristalle. Je kleiner sie bei gleichem Material sind, desto weiter liegen ihre [[energieniveau|Energieniveaus]] auseinander und desto kurzwelliger ist ihr Leuchten. In manchen Fernsehbildschirmen erzeugen sie aus blauem Licht reines Grün und Rot. Unser flacher Kasten ist nur ein Modell dafür: Echte Quantenpunkte sind dreidimensional, ihre Wände sind nicht unendlich hoch, und ihre Zahlenwerte weichen ab.

**Symmetrie brechen:** Auch bei Atomen können entartete Niveaus aufspalten, zum Beispiel in einem äußeren Magnetfeld. Das sieht man an aufgespaltenen Spektrallinien.

Im nächsten Thema, **Das Wasserstoffatom**, ist das Elektron in drei Dimensionen gebunden, und du triffst drei Quantenzahlen.`,
    zh: `**量子点**是极小的半导体晶体。对同一种材料来说，它们越小，[[energieniveau]]的间距就越大，发出的光波长越短。在一些电视屏幕里，它们把蓝光变成纯正的绿光和红光。我们的扁平势阱只是它的一个模型：真实的量子点是三维的，势阱壁也不是无限高，数值会有差别。

**破坏对称性：** 原子的简并能级也会分裂，例如在外加磁场中。从分裂的光谱线上就能看出来。

在下一个主题**氢原子**中，电子在三维空间里被束缚，你会遇到三个量子数。`,
    en: `**Quantum dots** are tiny semiconductor crystals. For the same material, the smaller they are, the further apart their [[energieniveau|energy levels]] lie and the shorter the wavelength of their glow. In some television screens they turn blue light into pure green and red. Our flat box is only a model for them: real quantum dots are three-dimensional, their walls are not infinitely high, and their values differ.

**Breaking symmetry:** degenerate levels of atoms can split too, for example in an external magnetic field. You see this as split spectral lines.

In the next topic, **The hydrogen atom**, the electron is bound in three dimensions, and you will meet three quantum numbers.`
  },
  quiz: [
    {
      q: { de: 'Ein Kasten hat a = b = 2 nm statt 1 nm. Wie ändern sich alle Energien?', zh: '势阱的边长改为 a = b = 2 nm（原来 1 nm）。所有能量怎样变化？', en: 'A box has a = b = 2 nm instead of 1 nm. How do all energies change?' },
      options: [
        { de: 'Sie sinken auf ein Viertel.', zh: '降为原来的四分之一。', en: 'They fall to a quarter.' },
        { de: 'Sie sinken auf die Hälfte.', zh: '降为原来的一半。', en: 'They fall to a half.' },
        { de: 'Sie vervierfachen sich.', zh: '变为原来的四倍。', en: 'They become four times as large.' }
      ],
      answer: 0,
      explain: { de: 'Die Seitenlängen stehen quadratisch im Nenner: Jeder Beitrag sinkt auf ein Viertel, in beiden Richtungen.', zh: '边长以平方形式出现在分母中：两个方向的每一项都变为原来的四分之一。', en: 'The side lengths appear squared in the denominator: each term falls to a quarter, in both directions.' }
    },
    {
      q: { de: 'Welcher Zustand hat im Quadrat dieselbe Energie wie (1, 3), ist aber ein anderer Produktzustand?', zh: '在正方形中，哪个乘积态与 (1, 3) 能量相同但不是同一个状态？', en: 'Which other product state in the square has the same energy as (1, 3)?' },
      options: [
        { de: '(3, 1)', zh: '(3, 1)', en: '(3, 1)' },
        { de: '(2, 2)', zh: '(2, 2)', en: '(2, 2)' },
        { de: '(2, 3)', zh: '(2, 3)', en: '(2, 3)' }
      ],
      answer: 0,
      explain: { de: '1 + 9 = 9 + 1 = 10. Dagegen ist 4 + 4 = 8 und 4 + 9 = 13.', zh: '1 + 9 = 9 + 1 = 10。而 4 + 4 = 8，4 + 9 = 13。', en: '1 + 9 = 9 + 1 = 10. By contrast 4 + 4 = 8 and 4 + 9 = 13.' }
    },
    {
      q: { de: 'Wo findet man das Elektron im Produktzustand (2, 1) nie (Seite a in x-Richtung)?', zh: '在乘积态 (2, 1) 中，在哪里永远找不到电子（边 a 沿 x 方向）？', en: 'Where is the electron never found in the product state (2, 1) (side a along x)?' },
      options: [
        { de: 'auf der Linie x = a/2', zh: '在直线 x = a/2 上', en: 'on the line x = a/2' },
        { de: 'auf der Linie y = b/2', zh: '在直线 y = b/2 上', en: 'on the line y = b/2' },
        { de: 'in der ganzen roten Hälfte', zh: '在整个红色的一半里', en: 'in the whole red half' }
      ],
      answer: 0,
      explain: { de: 'Dort ist sin(2π x/a) = sin π = 0, also auch |ψ|² = 0. In der roten Hälfte ist |ψ|² positiv.', zh: '那里 sin(2π x/a) = sin π = 0，所以 |ψ|² = 0。在红色的一半里 |ψ|² 为正。', en: 'There sin(2π x/a) = sin π = 0, so |ψ|² = 0 too. In the red half |ψ|² is positive.' }
    }
  ],
  ledger: [
    { v: 0.376, calc: () => 6.62607e-34 ** 2 / (8 * 9.10938e-31) / 1.602177e-19 * 1e18, note: 'h²/(8 m_e) in eV nm²' },
    { v: 0.75, calc: () => 0.376 * 2, note: '(1,1) square' },
    { v: 1.88, calc: () => 0.376 * 5, note: '(2,1) square' },
    { v: 3.01, calc: () => 0.376 * 8, note: '(2,2) square' },
    { v: 3.76, calc: () => 0.376 * 10, note: '(3,1) square' },
    { v: 0.54, calc: () => 0.376 * (1 + 1 / 2.25), note: '(1,1) b=1.5' },
    { v: 1.67, calc: () => 0.376 * (4 + 1 / 2.25), note: '(2,1) b=1.5' },
    { v: 1.04, calc: () => 0.376 * (1 + 4 / 2.25), note: '(1,2) b=1.5' },
    { v: 2.17, calc: () => 0.376 * (4 + 4 / 2.25), note: '(2,2) b=1.5' },
    { v: 2.25, calc: () => 1.5 ** 2, note: 'b²' },
    { v: 13, calc: () => 4 + 9, note: 'quiz: 2²+3²' },
    { v: 2.778, calc: () => 1 + 4 / 2.25, note: 'bracket (1,2)' }
  ]
});
