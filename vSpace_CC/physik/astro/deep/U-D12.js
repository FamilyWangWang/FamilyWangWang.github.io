/* U-D12 · Wissen: Die Roche-Grenze: warum Saturn Ringe hat / 洛希极限 / The Roche limit */
Lab.deep({
  id: 'U-D12',
  lead: {
    de: 'Ein Planet zieht an der nahen Seite eines Mondes stärker als an der fernen. Kommt der Mond näher als die [[roche_grenze|Roche-Grenze]], ist dieser Unterschied stärker als die Schwerkraft, die den Mond zusammenhält: Ein loser Mond zerfällt. Deshalb kann aus den Brocken in Saturns Hauptringen kein großer Mond werden.',
    zh: '行星对卫星近侧的吸引比对远侧的强。如果卫星比[[roche_grenze]]还靠近行星，这个差就超过了把卫星聚在一起的自身引力：松散的卫星会瓦解。因此土星主环里的碎块无法长成一颗大卫星。',
    en: 'A planet pulls harder on the near side of a moon than on the far side. If the moon comes closer than the [[roche_grenze|Roche limit]], this difference is stronger than the gravity holding the moon together: a loose moon falls apart. That is why the chunks in Saturn\'s main rings cannot grow into a large moon.'
  },
  seen: {
    de: `Am Anfang hast du Saturn mit seinen Ringen und einen Eismond bei 3,0 Saturnradien gesehen. Der rote gestrichelte Kreis markiert die Roche-Grenze. Im Diagramm ist das Verhältnis **Gezeitenkraft : Eigengravitation** über dem Abstand aufgetragen. Solange es unter 1 liegt, hält der Mond zusammen; er ist dann nur etwas in die Länge gezogen (stark übertrieben gezeichnet).

Dann hast du den Eismond näher herangeschoben, später auch den dichteren Gesteinsmond. Die Anzeige unter dem Regler nennt Abstand, Roche-Grenze und das Verhältnis:

<table><tr><th>Mond aus</th><th>Abstand (Saturnradien)</th><th>Verhältnis</th><th>Ergebnis</th></tr><tr><td>Eis</td><td>3,0</td><td>0,41</td><td>hält zusammen</td></tr><tr><td>Eis</td><td>2,3</td><td>0,91</td><td>hält zusammen</td></tr><tr><td>Eis</td><td>2,2</td><td>1,04</td><td>wird zerrissen</td></tr><tr><td>Gestein</td><td>2,0</td><td>0,42</td><td>hält zusammen</td></tr><tr><td>Gestein</td><td>1,5</td><td>0,99</td><td>hält zusammen</td></tr><tr><td>Gestein</td><td>1,4</td><td>1,21</td><td>wird zerrissen</td></tr></table>

Sobald das Verhältnis 1 überschreitet, wird aus dem Mond ein Bogen aus vielen Brocken. Für Eis (0,9 g/cm³) liegt die Grenze bei **2,23** Saturnradien, für Gestein (3,0 g/cm³) bei **1,49**.`,
    zh: `一开始你看到土星和它的光环，还有一颗位于 3.0 个土星半径处的冰卫星。红色虚线圆标出洛希极限。图中画的是**潮汐力 : 自身引力**这个比值随距离的变化。只要它小于 1，卫星就保持完整，只是被略微拉长（画得很夸张）。

然后你把冰卫星向里移动，后来又移动密度更大的岩石卫星。滑块下方的读数给出距离、洛希极限和比值：

<table><tr><th>卫星材料</th><th>距离（土星半径）</th><th>比值</th><th>结果</th></tr><tr><td>冰</td><td>3.0</td><td>0.41</td><td>保持完整</td></tr><tr><td>冰</td><td>2.3</td><td>0.91</td><td>保持完整</td></tr><tr><td>冰</td><td>2.2</td><td>1.04</td><td>被撕碎</td></tr><tr><td>岩石</td><td>2.0</td><td>0.42</td><td>保持完整</td></tr><tr><td>岩石</td><td>1.5</td><td>0.99</td><td>保持完整</td></tr><tr><td>岩石</td><td>1.4</td><td>1.21</td><td>被撕碎</td></tr></table>

比值一超过 1，卫星就变成由许多碎块组成的一段弧。对冰（0.9 g/cm³）来说，极限在 **2.23** 个土星半径处；对岩石（3.0 g/cm³）来说在 **1.49** 处。`,
    en: `At the start you saw Saturn with its rings and an ice moon at 3.0 Saturn radii. The red dashed circle marks the Roche limit. The diagram plots the ratio **tidal force : self-gravity** against distance. As long as it is below 1 the moon holds together; it is only stretched a little (drawn greatly exaggerated).

Then you pushed the ice moon inwards, and later the denser rock moon too. The readout below the slider gives distance, Roche limit and ratio:

<table><tr><th>moon made of</th><th>distance (Saturn radii)</th><th>ratio</th><th>result</th></tr><tr><td>ice</td><td>3.0</td><td>0.41</td><td>holds together</td></tr><tr><td>ice</td><td>2.3</td><td>0.91</td><td>holds together</td></tr><tr><td>ice</td><td>2.2</td><td>1.04</td><td>torn apart</td></tr><tr><td>rock</td><td>2.0</td><td>0.42</td><td>holds together</td></tr><tr><td>rock</td><td>1.5</td><td>0.99</td><td>holds together</td></tr><tr><td>rock</td><td>1.4</td><td>1.21</td><td>torn apart</td></tr></table>

As soon as the ratio exceeds 1, the moon turns into an arc of many chunks. For ice (0.9 g/cm³) the limit is at **2.23** Saturn radii, for rock (3.0 g/cm³) at **1.49**.`
  },
  why: {
    de: `Die [[gravitation|Gravitation]] des Planeten nimmt mit dem Abstand ab. Ein Mond ist kein Punkt: Seine nahe Seite wird stärker angezogen als sein Mittelpunkt, seine ferne Seite schwächer. Der Mond als Ganzes fällt auf seiner Bahn mit der Beschleunigung des Mittelpunkts. Vom Mond aus gesehen bleibt nur der **Unterschied** übrig, und der zieht beide Seiten vom Mittelpunkt weg. Das ist dieselbe [[gezeiten|Gezeitenwirkung]], die auf der Erde zwei Flutberge erzeugt.

Dagegen steht die Eigengravitation: Jedes Stück an der Oberfläche wird vom Mond selbst nach innen gezogen. Nähert sich der Mond dem Planeten, wächst die Gezeitenwirkung mit 1/d³, die Eigengravitation bleibt gleich. Irgendwann gewinnt der Planet.

Stell dir zwei Personen vor, die sich an den Händen halten, während zwei andere an ihnen in entgegengesetzte Richtungen ziehen. Entscheidend ist nicht, wie stark beide insgesamt gezogen werden, sondern wie sehr sich die Züge unterscheiden. Übersteigt dieser Unterschied den Griff, sind sie getrennt.

Warum entscheidet die [[dichte|Dichte]]? Ein größerer Mond hat mehr Masse und damit mehr Eigengravitation, aber er ist auch breiter, sodass der Unterschied über ihn größer wird. Beides hebt sich auf, wenn die Dichte gleich bleibt. Ein dichter Mond dagegen packt mehr Masse in denselben Raum und hält besser zusammen.

In Saturns Hauptringen kreisen unzählige Eisbrocken. Weiter innen als die Roche-Grenze können sie sich zwar zu kurzlebigen Klumpen sammeln, die aber wieder auseinandergezogen werden. Ein einzelner Brocken bleibt trotzdem ganz: Ihn hält nicht die Schwerkraft zusammen, sondern die Festigkeit des Eises.

**Modell und Wirklichkeit:** Das Labor betrachtet einen Mond ohne innere Festigkeit, der sich wie eine Flüssigkeit verformen kann. Echte Geröllhaufen haben etwas Reibung und können etwas näher herankommen. Die Grenze ist also keine scharfe Wand. Das angezeigte Verhältnis ist im Modell so festgelegt, dass es genau an der Roche-Grenze den Wert 1 hat.`,
    zh: `行星的[[gravitation]]随距离增大而减弱。卫星并不是一个点：它的近侧受到的吸引比中心强，远侧比中心弱。整个卫星在轨道上以中心处的加速度下落。从卫星上看，剩下的只是这个**差**，它把两侧都从中心向外拉。这和在地球上造成两个潮峰的[[gezeiten]]作用是同一回事。

与之对抗的是自身引力：表面的每一块都被卫星自己向内拉。卫星靠近行星时，潮汐作用按 1/d³ 增大，自身引力却保持不变。到了某个距离，行星就占了上风。

设想两个人手拉着手，另外两个人分别朝相反方向拉他们。关键不在于两人总共受到多大的拉力，而在于两边的拉力相差多少。这个差一超过握力，两人就分开了。

为什么起决定作用的是[[dichte]]？卫星越大，质量越大，自身引力越强，但它也越宽，两端的引力差也越大。如果密度不变，两者正好抵消。而密度大的卫星在同样的空间里塞进了更多质量，结合得更牢。

土星主环里有数不清的冰块在绕转。在洛希极限以内，它们虽然能聚成短暂的团块，但很快又被拉散。单个冰块却依然完整：维系它的不是引力，而是冰本身的强度。

**模型与现实：** 实验室考虑的是一颗没有内部强度、能像液体一样变形的卫星。真实的碎石堆有一些摩擦力，能再靠近行星一些。所以这个极限并不是一堵分明的墙。模型中显示的比值是这样规定的：它恰好在洛希极限处等于 1。`,
    en: `The planet's [[gravitation|gravity]] decreases with distance. A moon is not a point: its near side is pulled more strongly than its centre, its far side less strongly. The moon as a whole falls along its orbit with the acceleration of its centre. Seen from the moon, only the **difference** remains, and it pulls both sides away from the centre. This is the same [[gezeiten|tidal effect]] that raises two bulges of water on the Earth.

Against it stands self-gravity: every piece at the surface is pulled inwards by the moon itself. As the moon approaches the planet, the tidal effect grows as 1/d³ while self-gravity stays the same. At some point the planet wins.

Picture two people holding hands while two others pull them in opposite directions. What matters is not how hard the two are pulled altogether, but how much the pulls differ. Once this difference exceeds their grip, they are separated.

Why does [[dichte|density]] decide? A larger moon has more mass and so more self-gravity, but it is also wider, so the difference across it is larger. The two cancel if the density stays the same. A dense moon, however, packs more mass into the same space and holds together better.

Countless chunks of ice orbit in Saturn's main rings. Inside the Roche limit they can gather into short-lived clumps, but these are pulled apart again. A single chunk still stays whole: it is held not by gravity but by the strength of the ice.

**Model and reality:** the lab considers a moon without internal strength that can deform like a liquid. Real rubble piles have some friction and can come somewhat closer. So the limit is not a sharp wall. The ratio shown is defined in the model so that it equals 1 exactly at the Roche limit.`
  },
  formula: {
    intro: {
      de: `Eine grobe Abschätzung kannst du selbst herleiten. Planet: Masse M, Radius R. Mond: Masse m, Radius r, Abstand d. Ein kleines Stück auf der nahen Seite des Mondes spürt pro Kilogramm ungefähr

Gezeitenbeschleunigung 2·G·M·r / d³ und Eigengravitation G·m / r².

An der Grenze sind beide gleich: d³ = 2·M·r³ / m. Setze M = ρ_P · (4/3)·π·R³ und m = ρ_M · (4/3)·π·r³ ein. Der Mondradius r fällt heraus, und es bleibt d = R · (2·ρ_P/ρ_M)^(1/3) ≈ 1,26 · R · (ρ_P/ρ_M)^(1/3).

Diese Rechnung behandelt den Mond als starre Kugel und lässt seine Drehung weg. Ein flüssiger Mond wird aber länglich: Die Enden rücken weiter auseinander und werden schwächer festgehalten. Rechnet man Verformung und Drehung genau mit, wird aus 1,26 der Faktor **2,44**. Diese Rechnung ist deutlich schwieriger; das Ergebnis verwendet das Labor.`,
      zh: `一个粗略的估算你可以自己推导。行星：质量 M，半径 R。卫星：质量 m，半径 r，距离 d。卫星近侧的一小块物质，每千克大约受到

潮汐加速度 2·G·M·r / d³ 和自身引力 G·m / r²。

在极限处两者相等：d³ = 2·M·r³ / m。代入 M = ρ_P · (4/3)·π·R³ 和 m = ρ_M · (4/3)·π·r³。卫星半径 r 被消去，剩下 d = R · (2·ρ_P/ρ_M)^(1/3) ≈ 1.26 · R · (ρ_P/ρ_M)^(1/3)。

这个计算把卫星当作刚性球，也没有考虑它的自转。但液态卫星会变长：两端离得更远，被拉住得更弱。把形变和自转精确地算进去，1.26 就变成系数 **2.44**。那个计算要难得多；实验室用的是它的结果。`,
      en: `You can derive a rough estimate yourself. Planet: mass M, radius R. Moon: mass m, radius r, distance d. A small piece on the near side of the moon feels, per kilogram, roughly

tidal acceleration 2·G·M·r / d³ and self-gravity G·m / r².

At the limit the two are equal: d³ = 2·M·r³ / m. Insert M = ρ_P · (4/3)·π·R³ and m = ρ_M · (4/3)·π·r³. The moon's radius r cancels, leaving d = R · (2·ρ_P/ρ_M)^(1/3) ≈ 1.26 · R · (ρ_P/ρ_M)^(1/3).

This calculation treats the moon as a rigid sphere and leaves out its rotation. A liquid moon, however, becomes elongated: its ends move farther apart and are held more weakly. Including deformation and rotation exactly, 1.26 turns into the factor **2.44**. That calculation is much harder; the lab uses its result.`
    },
    eq: { de: 'd_R = 2,44 · R · (ρ_P / ρ_M)^(1/3)    q = (d_R / d)³', zh: 'd_R = 2.44 · R · (ρ_P / ρ_M)^(1/3)    q = (d_R / d)³', en: 'd_R = 2.44 · R · (ρ_P / ρ_M)^(1/3)    q = (d_R / d)³' },
    read: {
      de: 'Die Roche-Grenze ist 2,44 Planetenradien mal die dritte Wurzel aus dem Dichteverhältnis Planet zu Mond. Das Verhältnis q wächst mit der dritten Potenz, wenn der Abstand sinkt.',
      zh: '洛希极限等于 2.44 倍行星半径乘以行星与卫星密度比的立方根。距离减小时，比值 q 按三次方增大。',
      en: 'The Roche limit is 2.44 planet radii times the cube root of the density ratio of planet to moon. The ratio q grows with the third power as the distance shrinks.'
    },
    symbols: [
      ['d_R', { de: 'Roche-Grenze, vom Planetenmittelpunkt aus (in m oder Planetenradien)', zh: '洛希极限，从行星中心量起（m 或行星半径）', en: 'Roche limit, measured from the planet\'s centre (in m or planet radii)' }],
      ['R', { de: 'Radius des Planeten', zh: '行星半径', en: 'radius of the planet' }],
      ['ρ_P, ρ_M', { de: 'mittlere Dichte von Planet und Mond (g/cm³); Saturn: 0,687', zh: '行星和卫星的平均密度（g/cm³）；土星：0.687', en: 'mean density of planet and moon (g/cm³); Saturn: 0.687' }],
      ['d', { de: 'Abstand des Mondes vom Planetenmittelpunkt', zh: '卫星到行星中心的距离', en: 'distance of the moon from the planet\'s centre' }],
      ['q', { de: 'Anzeige „Gezeitenkraft : Eigengravitation“ (ohne Einheit)', zh: '读数“潮汐力 : 自身引力”（无单位）', en: 'readout "tidal force : self-gravity" (no unit)' }]
    ],
    example: {
      de: `Eismond: ρ_P/ρ_M = 0,687 / 0,9 = 0,763. Die dritte Wurzel ist 0,914, also d_R = 2,44 · 0,914 · R ≈ **2,23 R**.

Gesteinsmond: 0,687 / 3,0 = 0,229, dritte Wurzel 0,612, also d_R ≈ **1,49 R**.

Verhältnis bei 2,0 Saturnradien für Gestein: q = (1,49 / 2,0)³ ≈ **0,42**.

Zum Vergleich: Die grobe Abschätzung mit 1,26 gäbe für Eis nur 1,15 R. Saturns Hauptringe reichen bis etwa 2,27 R, passend zum Faktor 2,44.`,
      zh: `冰卫星：ρ_P/ρ_M = 0.687 / 0.9 = 0.763。立方根是 0.914，所以 d_R = 2.44 · 0.914 · R ≈ **2.23 R**。

岩石卫星：0.687 / 3.0 = 0.229，立方根 0.612，所以 d_R ≈ **1.49 R**。

岩石卫星在 2.0 个土星半径处的比值：q = (1.49 / 2.0)³ ≈ **0.42**。

作为比较：用 1.26 的粗略估算，冰卫星只得到 1.15 R。土星主环延伸到约 2.27 R，与系数 2.44 相符。`,
      en: `Ice moon: ρ_P/ρ_M = 0.687 / 0.9 = 0.763. The cube root is 0.914, so d_R = 2.44 · 0.914 · R ≈ **2.23 R**.

Rock moon: 0.687 / 3.0 = 0.229, cube root 0.612, so d_R ≈ **1.49 R**.

Ratio for rock at 2.0 Saturn radii: q = (1.49 / 2.0)³ ≈ **0.42**.

For comparison: the rough estimate with 1.26 would give only 1.15 R for ice. Saturn's main rings reach to about 2.27 R, in line with the factor 2.44.`
    }
  },
  mistakes: [
    {
      claim: { de: '„An der Roche-Grenze zieht der Planet stärker an einem Brocken als der Mond, deshalb zerfällt der Mond.“', zh: '“到了洛希极限，行星对一块物质的吸引超过了卫星，所以卫星瓦解。”', en: '"At the Roche limit the planet pulls harder on a chunk than the moon does, so the moon falls apart."' },
      fix: {
        de: 'Verglichen wird nicht die ganze Anziehung des Planeten, sondern nur ihr Unterschied über den Mond hinweg. Die ganze Anziehung ist viel größer, wirkt aber auf den gesamten Mond und hält ihn auf seiner Bahn.',
        zh: '要比较的不是行星的全部引力，而只是它在卫星两端的差。全部引力大得多，但它作用在整个卫星上，使卫星保持在轨道上。',
        en: 'What is compared is not the planet\'s whole pull but only its difference across the moon. The whole pull is much larger, but it acts on the entire moon and keeps it in its orbit.'
      }
    },
    {
      claim: { de: '„Innerhalb der Roche-Grenze wird alles zerrissen.“', zh: '“在洛希极限以内，一切都会被撕碎。”', en: '"Inside the Roche limit everything is torn apart."' },
      fix: {
        de: 'Die Formel gilt nur für Körper, die allein von ihrer Schwerkraft zusammengehalten werden. Feste Körper halten durch inneren Zusammenhalt: Das gilt für einen einzelnen Eisbrocken in den Ringen ebenso wie für einen Satelliten um die Erde.',
        zh: '这个公式只适用于仅靠自身引力聚在一起的天体。固体靠内部结合力维系：主环里的单个冰块是这样，绕地球的人造卫星也是这样。',
        en: 'The formula holds only for bodies held together by their gravity alone. Solid bodies hold by internal cohesion: this is true of a single chunk of ice in the rings and of a satellite around the Earth.'
      }
    },
    {
      claim: { de: '„Ein großer Mond ist schwerer und hat deshalb eine kleinere Roche-Grenze.“', zh: '“大卫星更重，所以它的洛希极限更小。”', en: '"A large moon is heavier and therefore has a smaller Roche limit."' },
      fix: {
        de: 'Bei gleicher Dichte ändert die Größe nichts: Mit dem Radius wachsen Eigengravitation und Gezeitenwirkung im gleichen Maß. In der Formel kommt nur die Dichte des Mondes vor.',
        zh: '密度相同时，大小没有影响：半径增大时，自身引力和潮汐作用按同样的比例增大。公式里只出现卫星的密度。',
        en: 'At equal density, size changes nothing: self-gravity and tidal effect grow in the same proportion with the radius. Only the moon\'s density appears in the formula.'
      }
    }
  ],
  life: {
    de: `**Erde und Mond:** Für einen Mond von der Dichte unseres Mondes (3,34 g/cm³) läge die Roche-Grenze der Erde (5,51 g/cm³) bei etwa 2,9 Erdradien. Der Mond ist rund 60 Erdradien entfernt, also weit außerhalb.

**Kometen:** Shoemaker-Levy 9 zeigte, dass das Zerreißen wirklich passiert: Jupiter zerlegte den Kometen 1992 in eine Kette von Bruchstücken.

**Mars:** Sein Mond Phobos rückt langsam näher. Nach heutigen Modellen wird er in einigen zehn Millionen Jahren zerbrechen und vielleicht einen Ring bilden.

**Raumfahrt:** Die Internationale Raumstation kreist weit innerhalb der Roche-Grenze der Erde. Sie hält, weil Schrauben und Material sie verbinden, nicht ihre Schwerkraft.`,
    zh: `**地球和月球：** 对一颗密度与月球相同（3.34 g/cm³）的卫星来说，地球（5.51 g/cm³）的洛希极限约在 2.9 个地球半径处。月球远在约 60 个地球半径之外，离极限很远。

**彗星：** 舒梅克-列维 9 号彗星表明撕裂确实会发生：1992 年木星把它扯成了一串碎块。

**火星：** 火星的卫星火卫一正在慢慢靠近。按照现在的模型，它将在几千万年后碎裂，也许会形成一个环。

**航天：** 国际空间站在远小于地球洛希极限的距离上绕转。它不散架，靠的是螺栓和材料强度，而不是自身引力。`,
    en: `**Earth and Moon:** for a moon with the density of our Moon (3.34 g/cm³), the Earth's (5.51 g/cm³) Roche limit would be at about 2.9 Earth radii. The Moon is about 60 Earth radii away, so far outside.

**Comets:** Shoemaker–Levy 9 showed that tearing apart really happens: in 1992 Jupiter pulled the comet into a chain of fragments.

**Mars:** its moon Phobos is slowly coming closer. According to present models it will break up in some tens of millions of years and perhaps form a ring.

**Spaceflight:** the International Space Station orbits far inside the Earth's Roche limit. It stays together because bolts and material connect it, not its gravity.`
  },
  quiz: [
    {
      q: { de: 'Zwei Monde ohne innere Festigkeit haben dieselbe Dichte, einer hat den doppelten Radius. Wie liegen ihre Roche-Grenzen am selben Planeten?', zh: '两颗没有内部强度的卫星密度相同，其中一颗半径是另一颗的两倍。对同一颗行星，它们的洛希极限如何？', en: 'Two moons without internal strength have the same density; one has twice the radius. How do their Roche limits at the same planet compare?' },
      options: [
        { de: 'Sie sind gleich.', zh: '相同。', en: 'They are equal.' },
        { de: 'Die des großen Mondes ist doppelt so weit außen.', zh: '大卫星的极限远一倍。', en: 'That of the large moon is twice as far out.' },
        { de: 'Die des großen Mondes ist halb so weit außen.', zh: '大卫星的极限近一半。', en: 'That of the large moon is half as far out.' }
      ],
      answer: 0,
      explain: { de: 'Der Mondradius kürzt sich heraus: d_R hängt vom Planetenradius und vom Verhältnis der Dichten ab.', zh: '卫星半径会被消去：d_R 取决于行星半径和密度比。', en: 'The moon\'s radius cancels: d_R depends on the planet\'s radius and the density ratio.' }
    },
    {
      q: { de: 'Mond A hat die achtfache Dichte von Mond B; beide haben keine innere Festigkeit und kreisen um denselben Planeten. Wie groß ist die Roche-Grenze von A im Vergleich zu der von B?', zh: '卫星 A 的密度是卫星 B 的八倍；两者都没有内部强度，绕同一颗行星。A 的洛希极限与 B 的相比如何？', en: 'Moon A has eight times the density of moon B; neither has internal strength and both orbit the same planet. How does A\'s Roche limit compare with B\'s?' },
      options: [
        { de: 'halb so groß', zh: '一半', en: 'half as large' },
        { de: 'ein Achtel so groß', zh: '八分之一', en: 'one eighth as large' },
        { de: 'doppelt so groß', zh: '两倍', en: 'twice as large' }
      ],
      answer: 0,
      explain: { de: 'd_R ist proportional zu 1/ρ_M^(1/3), und ∛8 = 2. Der dichtere Mond darf also näher herankommen.', zh: 'd_R 与 1/ρ_M^(1/3) 成正比，而 ∛8 = 2。所以密度大的卫星可以靠得更近。', en: 'd_R is proportional to 1/ρ_M^(1/3), and ∛8 = 2. So the denser moon may come closer.' }
    },
    {
      q: { de: 'Im Modell steht ein Mond genau bei der halben Roche-Grenze. Welchen Wert hätte das Verhältnis q?', zh: '模型中一颗卫星恰好位于洛希极限一半的距离处。比值 q 会是多少？', en: 'In the model a moon is at exactly half the Roche limit. What would the ratio q be?' },
      options: [
        { de: '8', zh: '8', en: '8' },
        { de: '4', zh: '4', en: '4' },
        { de: '2', zh: '2', en: '2' },
        { de: '0,125', zh: '0.125', en: '0.125' }
      ],
      answer: 0,
      explain: { de: 'q = (d_R/d)³ = 2³ = 8. Die Gezeitenwirkung wäre achtmal so stark wie an der Grenze.', zh: 'q = (d_R/d)³ = 2³ = 8。潮汐作用是极限处的八倍。', en: 'q = (d_R/d)³ = 2³ = 8. The tidal effect would be eight times as strong as at the limit.' }
    }
  ],
  ledger: [
    { v: 2.23, calc: () => 2.44 * Math.cbrt(0.687 / 0.9), note: 'Roche ice' },
    { v: 1.49, calc: () => 2.44 * Math.cbrt(0.687 / 3.0), note: 'Roche rock' },
    { v: 0.41, calc: () => (2.44 * Math.cbrt(0.687 / 0.9) / 3) ** 3, note: 'q ice 3.0' },
    { v: 0.91, calc: () => (2.44 * Math.cbrt(0.687 / 0.9) / 2.3) ** 3, note: 'q ice 2.3' },
    { v: 1.04, calc: () => (2.44 * Math.cbrt(0.687 / 0.9) / 2.2) ** 3, note: 'q ice 2.2' },
    { v: 0.42, calc: () => (2.44 * Math.cbrt(0.687 / 3) / 2) ** 3, note: 'q rock 2.0' },
    { v: 0.99, calc: () => (2.44 * Math.cbrt(0.687 / 3) / 1.5) ** 3, note: 'q rock 1.5' },
    { v: 1.21, calc: () => (2.44 * Math.cbrt(0.687 / 3) / 1.4) ** 3, note: 'q rock 1.4' },
    { v: 1.26, calc: () => Math.cbrt(2), note: 'rigid estimate factor' },
    { v: 0.763, calc: () => 0.687 / 0.9, note: 'density ratio ice' },
    { v: 0.914, calc: () => Math.cbrt(0.687 / 0.9), note: 'cube root ice' },
    { v: 0.229, calc: () => 0.687 / 3, note: 'density ratio rock' },
    { v: 0.612, calc: () => Math.cbrt(0.687 / 3), note: 'cube root rock' },
    { v: 1.15, calc: () => Math.cbrt(2 * 0.687 / 0.9), note: 'rigid estimate ice' },
    { v: 2.27, calc: () => 2.27, note: 'outer edge of main rings (lesson value)' },
    { v: 2.9, calc: () => 2.44 * Math.cbrt(5.51 / 3.34), note: 'Earth Roche limit for Moon density' },
    { v: 60, calc: () => Math.round(384400 / 6371), note: 'Moon distance in Earth radii' },
    { v: 0.125, calc: () => 0.5 ** 3, note: 'quiz distractor' }
  ]
});
