/* I-C08 · Wissen: Gabriels Horn / 加百利号角 / Gabriel's horn */
Lab.deep({
  id: 'I-C08',
  lead: {
    de: 'Ein Körper kann **unendlich lang** sein, ein **endliches [[volumen|Volumen]]** haben und trotzdem eine **unendlich große [[oberflaeche|Oberfläche]]**. Gabriels Horn ist so ein Körper: Mit etwa 3,14 Litern Farbe ist es gefüllt, aber keine Farbmenge reicht, um es außen gleichmäßig dick anzustreichen.',
    zh: '一个物体可以**无限长**，[[volumen|体积]]**有限**，而[[oberflaeche|表面积]]却**无穷大**。加百利号角就是这样的物体：大约 3.14 升颜料就能把它灌满，但再多的颜料也不够在外面刷上一层厚度均匀的漆。',
    en: 'A body can be **infinitely long**, have a **finite [[volumen|volume]]** and still have an **infinitely large [[oberflaeche|surface area]]**. Gabriel’s horn is such a body: about 3.14 litres of paint fill it, but no amount of paint is enough to coat its outside evenly.'
  },
  seen: {
    de: `Dreht man den Graphen y = 1/x (einen Ast der [[hyperbel|Hyperbel]]) ab x = 1 um die x-Achse, entsteht ein [[rotationskoerper|Rotationskörper]] in Trichterform. 1 Längeneinheit ist 1 dm: Am Anfang hat das Horn den Radius 1 dm, bei x = 32 nur noch 1/32 dm, also etwa 3 mm.

Das Horn war in Abschnitte geteilt, jeder doppelt so lang wie der vorige. Mit **▶ Nächster Abschnitt** hast du zuerst Farbe **hineingegossen** und später das Horn **außen angestrichen**. Tabelle und Zeile „zusammen“ zeigten nach und nach diese Werte (Volumen in dm³ = Liter, Oberfläche in dm², ohne die Kreisflächen an den Enden; beim ersten Gießen stand bei der Oberfläche noch „?“):

<table><tr><th>Abschnitt x</th><th>Volumen</th><th>Oberfläche</th><th>Volumen zusammen</th><th>Oberfläche zusammen</th></tr><tr><td>1–2</td><td>1,57</td><td>5,02</td><td>1,57</td><td>5,02</td></tr><tr><td>2–4</td><td>0,79</td><td>4,40</td><td>2,36</td><td>9,42</td></tr><tr><td>4–8</td><td>0,39</td><td>4,36</td><td>2,75</td><td>13,78</td></tr><tr><td>8–16</td><td>0,20</td><td>4,36</td><td>2,95</td><td>18,13</td></tr><tr><td>16–32</td><td>0,10</td><td>4,36</td><td>3,04</td><td>22,49</td></tr></table>

Nach dem fünften Abschnitt stand darunter: Das Volumen geht gegen π ≈ 3,14, die Oberfläche gegen ∞.`,
    zh: `把函数 y = 1/x 的图像（[[hyperbel|双曲线]]的一支）从 x = 1 起绕 x 轴旋转，就得到一个喇叭形的[[rotationskoerper|旋转体]]。1 个长度单位是 1 dm：号角开头的半径是 1 dm，到 x = 32 处只剩 1/32 dm，约 3 mm。

号角分成若干段，每段都是前一段的两倍长。你用**▶ 下一段**先把颜料**灌进去**，后来又在号角**外表面**刷漆。表格和“合计”一行陆续给出了下面这些数值（体积单位 dm³ = 升，表面积单位 dm²，不含两端的圆面；第一次灌颜料时，表面积一栏还是“?”）：

<table><tr><th>区间 x</th><th>体积</th><th>表面积</th><th>体积合计</th><th>表面积合计</th></tr><tr><td>1–2</td><td>1.57</td><td>5.02</td><td>1.57</td><td>5.02</td></tr><tr><td>2–4</td><td>0.79</td><td>4.40</td><td>2.36</td><td>9.42</td></tr><tr><td>4–8</td><td>0.39</td><td>4.36</td><td>2.75</td><td>13.78</td></tr><tr><td>8–16</td><td>0.20</td><td>4.36</td><td>2.95</td><td>18.13</td></tr><tr><td>16–32</td><td>0.10</td><td>4.36</td><td>3.04</td><td>22.49</td></tr></table>

第五段之后，下面写着：体积趋近于 π ≈ 3.14，表面积趋向 ∞。`,
    en: `Turning the graph y = 1/x (one branch of the [[hyperbel|hyperbola]]) about the x-axis from x = 1 on gives a funnel-shaped [[rotationskoerper|solid of revolution]]. 1 unit of length is 1 dm: at the start the horn has radius 1 dm, at x = 32 only 1/32 dm, about 3 mm.

The horn was cut into pieces, each twice as long as the one before. With **▶ Next piece** you first **poured in** paint and later **coated the outside**. Step by step the table and its “total” row showed these values (volume in dm³ = litres, surface in dm², without the circular faces at the ends; when you first poured, the surface still showed “?”):

<table><tr><th>piece x</th><th>volume</th><th>surface</th><th>total volume</th><th>total surface</th></tr><tr><td>1–2</td><td>1.57</td><td>5.02</td><td>1.57</td><td>5.02</td></tr><tr><td>2–4</td><td>0.79</td><td>4.40</td><td>2.36</td><td>9.42</td></tr><tr><td>4–8</td><td>0.39</td><td>4.36</td><td>2.75</td><td>13.78</td></tr><tr><td>8–16</td><td>0.20</td><td>4.36</td><td>2.95</td><td>18.13</td></tr><tr><td>16–32</td><td>0.10</td><td>4.36</td><td>3.04</td><td>22.49</td></tr></table>

After the fifth piece the line below said: the volume tends to π ≈ 3.14, the surface to ∞.`
  },
  why: {
    de: `**Der Trick: Jeder Abschnitt ist ein verzerrtes Abbild des vorigen.** Nimm einen Punkt des Graphen: bei x ist der Radius 1/x. Bei 2x ist er 1/(2x), also genau halb so groß. Den Abschnitt von 2a bis 4a erhält man deshalb aus dem Abschnitt von a bis 2a, indem man ihn **in der Länge mit 2** und **in beiden Querrichtungen mit ½** streckt. Das Volumen ändert sich dabei mit dem Produkt der drei Faktoren: 2 · ½ · ½ = **½**. Jeder Abschnitt fasst also genau halb so viel wie der vorige.

**Warum bleibt das Volumen endlich?** Die Volumen sind V₁, V₁/2, V₁/4, V₁/8 und so weiter. Alle zusammen ergeben nie mehr als 2 · V₁, denn jeder neue Abschnitt füllt nur die Hälfte von dem, was bis 2 · V₁ noch fehlt. Und V₁ ist kleiner als ein Zylinder mit Radius 1 und Länge 1, also kleiner als π. Damit ist das ganze Horn sicher endlich. Der genaue Wert V₁ = π/2 lässt sich mit Mitteln der Oberstufe berechnen; die Summe ist dann π.

**Warum wird die Oberfläche unendlich?** Schau auf einen Abschnitt von a bis 2a. Überall ist sein Radius mindestens 1/(2a). In ihm steckt also ein [[zylinder|Zylinder]] mit diesem Radius und der Länge a. Die Mantelfläche dieses Zylinders ist 2π · 1/(2a) · a = **π**. Die Wand des Horns ist überall weiter außen und außerdem schräg, also mindestens so groß. **Jeder** Abschnitt bringt daher mehr als π dm² mit, egal wie weit hinten er liegt. Nach 1000 Abschnitten sind es schon mehr als 3000 dm², und so kann man jede Grenze übertreffen.

In Worten: Der Radius halbiert sich, die Länge verdoppelt sich. Beim Volumen geht der Radius zweimal ein, deshalb gewinnt das Schrumpfen. Bei der Fläche geht er nur einmal ein, und beides hebt sich fast auf.

Ein Vergleich: Ein Knetstrang, den du immer dünner ausrollst, behält sein Volumen, aber seine Oberfläche wird immer größer. Beim Horn ist es noch extremer, weil es nie aufhört.

**Und die Farbe?** Eine Anstrichschicht fester Dicke d braucht auf jedem Abschnitt mindestens ungefähr π dm² mal d an Farbe. Bei unendlich vielen Abschnitten reicht kein Vorrat. Gefüllt wird das Horn dagegen nicht mit einer Schicht fester Dicke: Weit hinten ist es viel enger als d.`,
    zh: `**诀窍在于：每一段都是前一段经过拉伸得到的。** 取图像上的一点：在 x 处半径是 1/x，在 2x 处是 1/(2x)，正好一半。因此从 a 到 2a 的那一段，**长度方向放大 2 倍**、**两个横向都缩为 ½**，就得到从 2a 到 4a 的那一段。体积按三个倍数的乘积变化：2 · ½ · ½ = **½**。所以每一段装的颜料正好是前一段的一半。

**为什么体积有限？** 各段体积是 V₁、V₁/2、V₁/4、V₁/8……它们全部加起来永远不超过 2 · V₁，因为每新加一段只填掉离 2 · V₁ 还差部分的一半。而 V₁ 比半径 1、长 1 的圆柱小，即小于 π。所以整个号角的体积肯定是有限的。精确值 V₁ = π/2 要用高中的方法计算；于是总和是 π。

**为什么表面积无穷大？** 看从 a 到 2a 的一段。它处处半径至少是 1/(2a)，所以里面能放下一个这样半径、长为 a 的[[zylinder|圆柱]]。这个圆柱的侧面积是 2π · 1/(2a) · a = **π**。号角的壁处处更靠外，而且是倾斜的，所以面积至少有这么大。因此**每一段**都带来超过 π dm²，不管它多靠后。1000 段之后就超过 3000 dm²，任何界限都能超过。

用话说：半径减半，长度加倍。体积里半径要算两次，所以缩小占了上风；面积里半径只算一次，两者几乎抵消。

打个比方：一根橡皮泥条越搓越细，体积不变，表面积却越来越大。号角更极端，因为它永远没有尽头。

**那颜料呢？** 厚度固定为 d 的漆层，每一段大约至少要 π dm² 乘以 d 的颜料。段数无穷多，再多的存货也不够。而灌满号角并不需要固定厚度的一层：很靠后的地方，号角比 d 细得多。`,
    en: `**The trick: every piece is a stretched copy of the one before.** Take a point of the graph: at x the radius is 1/x. At 2x it is 1/(2x), exactly half. So you get the piece from 2a to 4a from the piece from a to 2a by stretching it **by 2 in length** and **by ½ in both crosswise directions**. The volume changes by the product of the three factors: 2 · ½ · ½ = **½**. So each piece holds exactly half as much as the one before.

**Why does the volume stay finite?** The volumes are V₁, V₁/2, V₁/4, V₁/8 and so on. All together they never exceed 2 · V₁, because each new piece fills only half of what is still missing up to 2 · V₁. And V₁ is smaller than a cylinder with radius 1 and length 1, so smaller than π. So the whole horn is certainly finite. The exact value V₁ = π/2 can be calculated with upper-school methods; the sum is then π.

**Why does the surface become infinite?** Look at a piece from a to 2a. Everywhere its radius is at least 1/(2a). So a [[zylinder|cylinder]] with this radius and length a fits inside it. The curved surface of this cylinder is 2π · 1/(2a) · a = **π**. The wall of the horn is everywhere further out and also slanted, so at least as large. **Every** piece therefore brings more than π dm², however far back it lies. After 1000 pieces that is already more than 3000 dm², and so every bound can be exceeded.

In words: the radius halves, the length doubles. In the volume the radius counts twice, so shrinking wins. In the area it counts only once, and the two almost cancel.

A comparison: a roll of modelling clay that you make ever thinner keeps its volume, but its surface grows and grows. The horn is even more extreme, because it never ends.

**And the paint?** A coat of fixed thickness d needs, on every piece, at least roughly π dm² times d of paint. With infinitely many pieces no supply is enough. Filling the horn, however, does not mean a layer of fixed thickness: far back it is much narrower than d.`
  },
  formula: {
    intro: {
      de: 'Für die Abschnitte [a, 2a] mit a = 1, 2, 4, 8, … gilt:',
      zh: '对 a = 1、2、4、8……的区间 [a, 2a]：',
      en: 'For the pieces [a, 2a] with a = 1, 2, 4, 8, …:'
    },
    eq: { de: 'V(a) = π / (2a)    V zusammen nach n Abschnitten = π · (1 − 1/2^n)    A(a) > π', zh: 'V(a) = π / (2a)    n 段的总体积 = π · (1 − 1/2^n)    A(a) > π', en: 'V(a) = π / (2a)    total V after n pieces = π · (1 − 1/2^n)    A(a) > π' },
    read: {
      de: '„V von a ist Pi durch zwei a. Nach n Abschnitten ist das Volumen Pi mal eins minus eins durch zwei hoch n. Jede Abschnittsfläche ist größer als Pi.“',
      zh: '“V(a) 等于二 a 分之 π。n 段之后总体积等于 π 乘以一减二的 n 次方分之一。每段的面积都大于 π。”',
      en: '"V of a equals pi over two a. After n pieces the volume is pi times one minus one over two to the n. Each piece’s area is greater than pi."'
    },
    symbols: [
      ['a', { de: 'Anfang des Abschnitts (dm)', zh: '这一段的起点（dm）', en: 'start of the piece (dm)' }],
      ['n', { de: 'Anzahl der Abschnitte (ohne Einheit)', zh: '段数（无单位）', en: 'number of pieces (no unit)' }],
      ['V', { de: 'Volumen (dm³ = Liter)', zh: '体积（dm³ = 升）', en: 'volume (dm³ = litres)' }],
      ['A', { de: 'Wandfläche eines Abschnitts (dm²)', zh: '一段的侧表面积（dm²）', en: 'wall area of one piece (dm²)' }]
    ],
    example: {
      de: 'Fünf Abschnitte (bis x = 32): V = π · (1 − 1/32) ≈ **3,04** Liter, wie in der Tabelle. Die Fläche ist sicher größer als 5 · π ≈ 15,7 dm²; die Tabelle zeigt sogar 22,49 dm².',
      zh: '五段（到 x = 32）：V = π · (1 − 1/32) ≈ **3.04** 升，和表格一致。面积肯定大于 5 · π ≈ 15.7 dm²；表格里实际是 22.49 dm²。',
      en: 'Five pieces (up to x = 32): V = π · (1 − 1/32) ≈ **3.04** litres, as in the table. The area is certainly more than 5 · π ≈ 15.7 dm²; the table even shows 22.49 dm².'
    },
    deeper: {
      de: 'Warum pendelt sich die Fläche bei etwa 4,36 dm² ein? Weit hinten ist die Wand fast parallel zur Achse. Dann ist ein dünner Ring ungefähr 2π · (1/x) · Δx groß. Zusammen ist das 2π mal die Fläche unter der Hyperbel zwischen a und 2a. Diese Fläche ist für jedes a gleich (doppelt so breit, halb so hoch), nämlich etwa 0,693. Also ist A ≈ 2π · 0,693 ≈ 4,36. Vorne ist die Wand schräg und damit länger, deshalb sind die ersten Werte 5,02 und 4,40 größer.',
      zh: '为什么面积稳定在约 4.36 dm²？很靠后时，管壁几乎与轴平行。这时一个细环的面积约为 2π · (1/x) · Δx。全部加起来就是 2π 乘以 a 到 2a 之间双曲线下方的面积。这块面积对任何 a 都相同（宽一倍、高一半），约为 0.693。所以 A ≈ 2π · 0.693 ≈ 4.36。前面的壁是斜的，因而更长，所以头两个值 5.02 和 4.40 偏大。',
      en: 'Why does the area settle at about 4.36 dm²? Far back the wall is almost parallel to the axis. Then a thin ring has area about 2π · (1/x) · Δx. All together that is 2π times the area under the hyperbola between a and 2a. This area is the same for every a (twice as wide, half as high), about 0.693. So A ≈ 2π · 0.693 ≈ 4.36. At the front the wall is slanted and therefore longer, so the first values 5.02 and 4.40 are larger.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein unendlich langes Horn muss unendlich viel Farbe fassen.“', zh: '“无限长的号角一定能装无穷多颜料。”', en: '"An infinitely long horn must hold infinitely much paint."' },
      fix: {
        de: 'Die Länge allein entscheidet nicht. Die Abschnitte fassen immer nur halb so viel wie der vorige, und ihre Summe bleibt unter π Litern.',
        zh: '光看长度不能决定。每一段装的只有前一段的一半，总和始终小于 π 升。',
        en: 'Length alone does not decide. Each piece holds only half as much as the one before, and their sum stays below π litres.'
      }
    },
    {
      claim: { de: '„Endliches Volumen bedeutet auch endliche Oberfläche.“', zh: '“体积有限，表面积也一定有限。”', en: '"Finite volume also means finite surface."' },
      fix: {
        de: 'Nein. Das Horn zeigt das Gegenteil: Volumen und Oberfläche sind zwei verschiedene Größen und schrumpfen unterschiedlich schnell.',
        zh: '不对。号角恰恰说明相反：体积和表面积是两个不同的量，缩小的快慢不同。',
        en: 'No. The horn shows the opposite: volume and surface are two different quantities and shrink at different rates.'
      }
    },
    {
      claim: { de: '„Die Fläche wächst nur langsam, also nähert sie sich irgendwann einer Zahl.“', zh: '“面积增长得慢，所以最终会趋近某个数。”', en: '"The area grows only slowly, so it eventually approaches a number."' },
      fix: {
        de: 'Langsames Wachstum reicht nicht. Jeder Abschnitt bringt mehr als π dm² dazu, und das hört nie auf. Also gibt es keinen [[grenzwert|Grenzwert]].',
        zh: '增长慢还不够。每一段都增加超过 π dm²，而且永不停止。所以没有[[grenzwert|极限]]。',
        en: 'Slow growth is not enough. Every piece adds more than π dm², and it never stops. So there is no [[grenzwert|limit]].'
      }
    },
    {
      claim: { de: '„Mit echter Farbe könnte man das Paradox nachbauen.“', zh: '“用真正的颜料就能把这个悖论做出来。”', en: '"With real paint you could rebuild the paradox."' },
      fix: {
        de: 'Ein echtes Horn kann nicht endlos dünner werden. Bei x = 100 000 000 (das wären 10 000 km Länge) wäre es innen nur noch 2 nm weit, dort passen selbst von den winzigen Wassermolekülen nur wenige nebeneinander, und Farbe enthält noch viel größere [[molekuel|Moleküle]]. Das unendliche Horn ist eine mathematische Idealisierung.',
        zh: '真正的号角无法无止境地变细。在 x = 100 000 000 处（那相当于 1 万千米长），内径只剩 2 nm，连很小的水分子也只能并排放下几个，而颜料里还有大得多的[[molekuel|分子]]。无限的号角是数学上的理想化。',
        en: 'A real horn cannot get thinner for ever. At x = 100,000,000 (that would be 10,000 km long) it would be only 2 nm wide inside, room for only a few tiny water molecules side by side, and paint contains much larger [[molekuel|molecules]]. The infinite horn is a mathematical idealisation.'
      }
    }
  ],
  life: {
    de: `**Viel Oberfläche auf wenig Raum** ist in der Technik oft gewollt: Die Rippen eines Kühlkörpers am Computerchip geben Wärme über eine große Fläche an die Luft ab. Und Puderzucker löst sich schneller auf als ein Kandisstück, weil viele kleine Körner zusammen viel mehr Oberfläche haben. In beiden Fällen ist die Fläche groß, aber endlich.

**Unendliche Summen** wie beim Volumen brauchst du überall, wo sich etwas immer wieder halbiert. Ob eine Summe endlich bleibt, hängt davon ab, wie schnell die Summanden schrumpfen.

**Weiter geht es** mit Flächen, die möglichst klein sein wollen: In der nächsten Lektion „Seifenhäute rechnen mit“ findet eine dünne Haut selbst die kleinste Fläche.`,
    zh: `**在小空间里获得大表面积**在技术上常常是有意为之：电脑芯片散热器的鳍片通过很大的面积把热量传给空气。糖粉比大块冰糖溶解得快，因为许多小颗粒加起来表面积大得多。这两种情况面积都很大，但仍是有限的。

像体积这样的**无穷多项的和**，在任何反复减半的地方都会用到。和是否有限，取决于加数缩小得有多快。

**接下来**研究想要尽可能小的曲面：在下一课“肥皂膜会算数”中，一层薄膜自己就能找到最小的面积。`,
    en: `**Lots of surface in little space** is often wanted in technology: the fins of a heat sink on a computer chip give off heat to the air over a large area. And icing sugar dissolves faster than a lump of rock sugar, because many small grains together have much more surface. In both cases the area is large but finite.

You need **infinite sums** like the one for the volume wherever something keeps halving. Whether a sum stays finite depends on how fast the terms shrink.

**Next** come surfaces that want to be as small as possible: in the next lesson, "Soap films do the maths", a thin film finds the smallest area by itself.`
  },
  quiz: [
    {
      q: { de: 'Wie viele Abschnitte (ab x = 1) braucht man mindestens, damit mehr als 3 Liter im Horn sind?', zh: '从 x = 1 起至少要灌几段，号角里的颜料才超过 3 升？', en: 'How many pieces (from x = 1) do you need at least for more than 3 litres in the horn?' },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }, { de: 'Das geht nie.', zh: '永远做不到。', en: 'It is never possible.' }],
      answer: 0,
      explain: { de: 'Nach 4 Abschnitten sind es 2,95 Liter, nach 5 Abschnitten 3,04 Liter. Die Grenze π ≈ 3,14 liegt über 3.', zh: '4 段是 2.95 升，5 段是 3.04 升。极限 π ≈ 3.14 大于 3。', en: 'After 4 pieces it is 2.95 litres, after 5 pieces 3.04 litres. The limit π ≈ 3.14 lies above 3.' }
    },
    {
      q: { de: 'Man streckt einen Körper in der Länge mit 2 und in beiden Querrichtungen mit ½. Was passiert mit seinem Volumen?', zh: '把一个物体长度方向放大 2 倍，两个横向都缩为 ½。它的体积怎样？', en: 'A body is stretched by 2 in length and by ½ in both crosswise directions. What happens to its volume?' },
      options: [{ de: 'Es halbiert sich.', zh: '减为一半。', en: 'It halves.' }, { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' }, { de: 'Es wird ein Viertel.', zh: '变为四分之一。', en: 'It becomes a quarter.' }],
      answer: 0,
      explain: { de: 'Das Volumen ändert sich mit 2 · ½ · ½ = ½. So entsteht jeder Abschnitt des Horns aus dem vorigen.', zh: '体积乘以 2 · ½ · ½ = ½。号角的每一段正是这样由前一段得到的。', en: 'The volume is multiplied by 2 · ½ · ½ = ½. This is how each piece of the horn comes from the one before.' }
    },
    {
      q: { de: 'Warum ist die Wandfläche jedes Abschnitts [a, 2a] größer als π?', zh: '为什么每一段 [a, 2a] 的侧面积都大于 π？', en: 'Why is the wall area of every piece [a, 2a] greater than π?' },
      options: [{ de: 'Weil in ihm ein Zylinder (Radius 1/(2a), Länge a, Mantelfläche π) steckt und die Hornwand weiter außen liegt.', zh: '因为里面能放下半径 1/(2a)、长 a、侧面积为 π 的圆柱，而号角的壁更靠外。', en: 'Because a cylinder with radius 1/(2a), length a and curved area π fits inside and the horn wall lies further out.' }, { de: 'Weil jeder Abschnitt das Volumen π hat.', zh: '因为每一段的体积都是 π。', en: 'Because every piece has volume π.' }, { de: 'Weil jeder Abschnitt gleich lang ist.', zh: '因为每一段一样长。', en: 'Because every piece has the same length.' }],
      answer: 0,
      explain: { de: 'Der Zylinder hat die Mantelfläche 2π · 1/(2a) · a = π. Die Hornwand liegt nirgends näher an der Achse.', zh: '圆柱的侧面积是 2π · 1/(2a) · a = π。号角的壁处处都不比它更靠近轴。', en: 'The cylinder has curved area 2π · 1/(2a) · a = π. The horn wall is nowhere closer to the axis.' }
    }
  ],
  ledger: [
    { v: 32, calc: () => 2 ** 5, note: 'x after 5 pieces' },
    { v: 16, calc: () => 2 ** 4, note: 'x after 4 pieces' },
    { v: 1000, calc: () => 10 ** 3, note: 'chosen piece count' },
    { v: 100000000, calc: () => 10 ** 8, note: 'chosen x' },
    { v: 3.14, calc: () => +Math.PI.toFixed(2), note: 'total volume π' },
    { v: 3, calc: () => Math.round(100 / 32), note: 'radius at x = 32 in mm' },
    { v: 1.57, calc: () => +(Math.PI / 2).toFixed(2), note: 'V piece 1' },
    { v: 0.79, calc: () => +(Math.PI / 4).toFixed(2), note: 'V piece 2' },
    { v: 0.39, calc: () => +(Math.PI / 8).toFixed(2), note: 'V piece 3' },
    { v: 0.20, calc: () => +(Math.PI / 16).toFixed(2), note: 'V piece 4' },
    { v: 0.10, calc: () => +(Math.PI / 32).toFixed(2), note: 'V piece 5' },
    { v: 2.36, calc: () => +(Math.PI * 3 / 4).toFixed(2), note: 'V total 2' },
    { v: 2.75, calc: () => +(Math.PI * 7 / 8).toFixed(2), note: 'V total 3' },
    { v: 2.95, calc: () => +(Math.PI * 15 / 16).toFixed(2), note: 'V total 4' },
    { v: 3.04, calc: () => +(Math.PI * 31 / 32).toFixed(2), note: 'V total 5' },
    ...[[5.02, 1, 1], [4.40, 2, 2], [4.36, 3, 3], [9.42, 1, 2], [13.78, 1, 3], [18.13, 1, 4], [22.49, 1, 5]].map(([v, from, to]) => ({
      v, note: 'surface pieces ' + from + '…' + to,
      calc: () => { const f = x => 2 * Math.PI / x * Math.sqrt(1 + x ** -4); let s = 0; for (let j = from; j <= to; j++) { const a = 2 ** (j - 1), h = a / 400; let r = f(a) + f(2 * a); for (let i = 1; i < 400; i++) r += f(a + i * h) * (i % 2 ? 4 : 2); s += r * h / 3; } return +s.toFixed(2); }
    })),
    { v: 3000, calc: () => Math.floor(1000 * Math.PI / 1000) * 1000, note: '1000 pieces × π' },
    { v: 15.7, calc: () => +(5 * Math.PI).toFixed(1), note: '5π' },
    { v: 0.693, calc: () => +Math.LN2.toFixed(3), note: 'area under 1/x from a to 2a' },
    { v: 4.36, calc: () => +(2 * Math.PI * Math.LN2).toFixed(2), note: '2π ln 2' },
    { v: 10000, calc: () => 1e8 * 0.1 / 1000, note: 'length in km for x = 1e8' },
    { v: 2, calc: () => Math.round(2 * 0.1 / 1e8 * 1e9), note: 'inner width in nm at x = 1e8' }
  ]
});
