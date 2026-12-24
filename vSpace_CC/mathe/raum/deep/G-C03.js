/* G-C03 · Wissen: Die Kugel / 球 / The sphere */
Lab.deep({
  id: 'G-C03',
  lead: {
    de: 'Eine [[kugel]] lässt sich nicht genau mit Einheitswürfeln ausfüllen. Trotzdem gibt es eine einfache Formel für ihr [[volumen]]. Der Schlüssel ist ein Vergleich: **Halbkugel und Kegel füllen zusammen genau einen Zylinder.** Daraus folgt V = 4/3 · π · r³.',
    zh: '[[kugel]]没法用单位正方体正好填满，但它的[[volumen]]却有一个简单的公式。关键在于一个比较：**半球和圆锥加在一起，正好装满一个圆柱。** 由此得到 V = 4/3 · π · r³。',
    en: 'A [[kugel]] cannot be filled exactly with unit cubes. Still, there is a simple formula for its [[volumen]]. The key is a comparison: **a hemisphere and a cone together fill exactly one cylinder.** From this follows V = 4/3 · π · r³.'
  },
  seen: {
    de: `Im Labor stand rechts ein gläserner [[zylinder]] mit dem Radius r = 3 cm und der Höhe h = 3 cm. Er ist also genau so hoch, wie sein Radius lang ist. Sein Volumen ist π · 9 cm² · 3 cm = 27π cm³ ≈ 84,8 cm³. Links hing im Halter eine hohle **Halbkugel** mit demselben Radius, die Öffnung nach oben.

Zuerst hast du geschätzt, welcher Teil des Zylinders voll wird. Dann hast du mit **Füllen** die Halbkugel randvoll gemacht und mit **Umschütten** in den Zylinder gegossen. Die Anzeige meldete 56,5 cm³ von 84,8 cm³. In der Vorderansicht reichte das Wasser genau bis zur zweiten der beiden Marken, also bis zu **zwei Dritteln** der Höhe. Weil der Zylinder überall gleich dick ist, sind zwei Drittel der Höhe auch zwei Drittel des Volumens.

Danach hing ein [[kegel]] mit r = 3 cm und h = 3 cm im Halter. Den Zylinder hast du dabei nicht geleert. Eine einzige Kegelfüllung füllte genau das fehlende Drittel: 84,8 cm³ von 84,8 cm³.

<table><tr><th>Gefäß (r = 3 cm)</th><th>Volumen</th><th>Teil des Zylinders</th></tr><tr><td>Halbkugel</td><td>18π cm³ ≈ 56,5 cm³</td><td>⅔</td></tr><tr><td>Kegel, h = 3 cm</td><td>9π cm³ ≈ 28,3 cm³</td><td>⅓</td></tr><tr><td>Zylinder, h = 3 cm</td><td>27π cm³ ≈ 84,8 cm³</td><td>1</td></tr></table>`,
    zh: `实验室里，右边是一个玻璃[[zylinder]]，半径 r = 3 cm，高 h = 3 cm，也就是说，它的高正好和半径一样长。它的体积是 π × 9 cm² × 3 cm = 27π cm³ ≈ 84.8 cm³。左边支架上挂着一个空心**半球**，半径相同，开口朝上。

你先猜圆柱会被装满多少，然后按**灌满**把半球装满，再按**倒进去**倒进圆柱。读数显示 84.8 cm³ 中有 56.5 cm³。在正视图里，水面正好到两条刻度线中的第二条，也就是高的**三分之二**。圆柱上下一样粗，所以高的三分之二也就是体积的三分之二。

接着支架上换成了一个 r = 3 cm、h = 3 cm 的[[kegel]]。圆柱里原来的水没有倒掉。只倒这一次圆锥，就正好补满了缺少的三分之一：84.8 cm³ 中有 84.8 cm³。

<table><tr><th>容器（r = 3 cm）</th><th>体积</th><th>占圆柱的几分之几</th></tr><tr><td>半球</td><td>18π cm³ ≈ 56.5 cm³</td><td>⅔</td></tr><tr><td>圆锥，h = 3 cm</td><td>9π cm³ ≈ 28.3 cm³</td><td>⅓</td></tr><tr><td>圆柱，h = 3 cm</td><td>27π cm³ ≈ 84.8 cm³</td><td>1</td></tr></table>`,
    en: `In the lab a glass [[zylinder]] stood on the right, with radius r = 3 cm and height h = 3 cm. So it is exactly as high as its radius is long. Its volume is π · 9 cm² · 3 cm = 27π cm³ ≈ 84.8 cm³. On the left a hollow **hemisphere** with the same radius hung in the holder, with the opening at the top.

First you guessed what fraction of the cylinder would become full. Then you used **Fill** to fill the hemisphere to the brim and **Pour in** to pour it into the cylinder. The readout showed 56.5 cm³ of 84.8 cm³. In the front view the water reached exactly the second of the two marks, that is **two thirds** of the height. Because the cylinder is equally wide everywhere, two thirds of the height are also two thirds of the volume.

Then a [[kegel]] with r = 3 cm and h = 3 cm hung in the holder. You did not empty the cylinder. A single filling of the cone added exactly the missing third: 84.8 cm³ of 84.8 cm³.

<table><tr><th>vessel (r = 3 cm)</th><th>volume</th><th>fraction of the cylinder</th></tr><tr><td>hemisphere</td><td>18π cm³ ≈ 56.5 cm³</td><td>⅔</td></tr><tr><td>cone, h = 3 cm</td><td>9π cm³ ≈ 28.3 cm³</td><td>⅓</td></tr><tr><td>cylinder, h = 3 cm</td><td>27π cm³ ≈ 84.8 cm³</td><td>1</td></tr></table>`
  },
  why: {
    de: `Das Umschütten prüft die Sache nur für r = 3 cm und nur so genau, wie man hinsehen kann. Warum sie für jede Kugel gilt, zeigt ein Vergleich Scheibe für Scheibe.

**Zwei Körper nebeneinander.** Stell eine Halbkugel mit dem Radius r auf ihre flache Seite, die Wölbung nach oben. Daneben steht ein Zylinder mit Radius r und Höhe r. Aus ihm wird ein Kegel herausgebohrt: Die Spitze liegt in der Mitte des Bodens, die Öffnung oben hat den Radius r. Beide Körper sind r hoch.

**Ein Schnitt in der Höhe y.** Schneide beide waagerecht durch, y über dem Boden.

Bei der Halbkugel entsteht ein Kreis. Sein Radius ρ, die Höhe y und der Kugelradius r bilden ein rechtwinkliges Dreieck mit r als Hypotenuse. Nach Pythagoras ist ρ² = r² − y², die Fläche also **π · (r² − y²)**.

Beim ausgebohrten Zylinder entsteht ein Ring. Außen hat er den Radius r. Der Kegel ist genauso hoch, wie sein Radius lang ist, deshalb hat sein Loch in der Höhe y genau den Radius y. Die Ringfläche ist π · r² − π · y², also **dieselbe Fläche**.

Für r = 3 cm sieht das so aus:

<table><tr><th>y</th><th>Kreis in der Halbkugel</th><th>Ring im Zylinder</th></tr><tr><td>0 cm</td><td>9π ≈ 28,3 cm²</td><td>9π − 0 = 9π cm²</td></tr><tr><td>1 cm</td><td>8π ≈ 25,1 cm²</td><td>9π − π = 8π cm²</td></tr><tr><td>2 cm</td><td>5π ≈ 15,7 cm²</td><td>9π − 4π = 5π cm²</td></tr><tr><td>3 cm</td><td>0 cm²</td><td>9π − 9π = 0 cm²</td></tr></table>

**Cavalieri.** Haben zwei gleich hohe Körper in jeder Höhe gleich große Schnittflächen, so haben sie das gleiche Volumen. Denk an zwei gleich hohe Stapel aus gleich dicken Plättchen. In jeder Lage haben beide Plättchen gleich viel Fläche, auch wenn das eine rund und das andere ein Ring ist: Beide Stapel enthalten gleich viel Metall.

Also ist die Halbkugel so groß wie „Zylinder ohne Kegel“: π · r³ − ⅓ · π · r³ = **⅔ · π · r³**. Zwei Halbkugeln ergeben die Kugel.

Umgestellt heißt das ⅔ · π · r³ + ⅓ · π · r³ = π · r³, also genau **Halbkugel + Kegel = Zylinder**, wie beim Umschütten. Dass die Halbkugel im Labor mit der Öffnung nach oben hing und im Vergleich auf der flachen Seite steht, ändert nichts: Beim Umdrehen bleibt das Volumen gleich. Entdeckt hat diesen Zusammenhang Archimedes vor mehr als 2000 Jahren.`,
    zh: `倒水实验只检验了 r = 3 cm 这一种情况，而且精确程度受限于眼睛。要说明它对任何球都成立，可以一层一层地比较。

**两个并排的立体。** 把一个半径为 r 的半球平面朝下放在桌上，圆顶朝上。旁边放一个半径为 r、高为 r 的圆柱，并从中挖掉一个圆锥：锥尖在底面中心，上面开口的半径是 r。两个立体的高都是 r。

**在高度 y 处切一刀。** 在距底面 y 的地方把两个立体水平切开。

半球的截面是一个圆。它的半径 ρ、高度 y 和球半径 r 组成一个直角三角形，r 是斜边。由勾股定理得 ρ² = r² − y²，所以面积是 **π · (r² − y²)**。

挖空的圆柱的截面是一个圆环。外半径是 r。这个圆锥的高和半径一样长，所以在高度 y 处，洞的半径正好是 y。圆环面积是 π · r² − π · y²，**面积完全相同**。

r = 3 cm 时是这样的：

<table><tr><th>y</th><th>半球中的圆</th><th>圆柱中的圆环</th></tr><tr><td>0 cm</td><td>9π ≈ 28.3 cm²</td><td>9π − 0 = 9π cm²</td></tr><tr><td>1 cm</td><td>8π ≈ 25.1 cm²</td><td>9π − π = 8π cm²</td></tr><tr><td>2 cm</td><td>5π ≈ 15.7 cm²</td><td>9π − 4π = 5π cm²</td></tr><tr><td>3 cm</td><td>0 cm²</td><td>9π − 9π = 0 cm²</td></tr></table>

**祖暅原理**（卡瓦列里原理）。两个等高的立体，如果在每一高度的截面积都相等，体积就相等。想象两摞同样高、由同样厚的薄片叠成的东西，每一层的面积都一样，即使一摞是圆片、另一摞是圆环：两摞用的材料一样多。

所以半球等于“圆柱去掉圆锥”：π · r³ − ⅓ · π · r³ = **⅔ · π · r³**。两个半球合起来就是球。

移项就是 ⅔ · π · r³ + ⅓ · π · r³ = π · r³，也就是**半球 + 圆锥 = 圆柱**，和倒水实验一致。实验里半球开口朝上挂着，比较时却是平面朝下放着，这没有关系：把立体翻过来，体积不变。这个关系是阿基米德在 2000 多年前发现的。`,
    en: `Pouring checks this only for r = 3 cm and only as precisely as your eyes can see. Why it holds for every sphere is shown by comparing slice by slice.

**Two solids side by side.** Put a hemisphere of radius r on its flat side, with the dome upwards. Next to it stands a cylinder with radius r and height r. A cone is drilled out of it: its tip is at the centre of the bottom, and the opening at the top has radius r. Both solids are r high.

**A cut at height y.** Cut both horizontally, y above the bottom.

In the hemisphere you get a circle. Its radius ρ, the height y and the sphere radius r form a right-angled triangle with r as the hypotenuse. By Pythagoras ρ² = r² − y², so the area is **π · (r² − y²)**.

In the drilled cylinder you get a ring. Its outer radius is r. The cone is as high as its radius is long, so at height y its hole has exactly the radius y. The ring area is π · r² − π · y², **the same area**.

For r = 3 cm it looks like this:

<table><tr><th>y</th><th>circle in the hemisphere</th><th>ring in the cylinder</th></tr><tr><td>0 cm</td><td>9π ≈ 28.3 cm²</td><td>9π − 0 = 9π cm²</td></tr><tr><td>1 cm</td><td>8π ≈ 25.1 cm²</td><td>9π − π = 8π cm²</td></tr><tr><td>2 cm</td><td>5π ≈ 15.7 cm²</td><td>9π − 4π = 5π cm²</td></tr><tr><td>3 cm</td><td>0 cm²</td><td>9π − 9π = 0 cm²</td></tr></table>

**Cavalieri.** If two solids of equal height have cross-sections of equal area at every height, they have the same volume. Think of two equally high stacks of equally thick plates with equal area in every layer, even if one is made of discs and the other of rings: both stacks contain the same amount of material.

So the hemisphere is as large as “cylinder without cone”: π · r³ − ⅓ · π · r³ = **⅔ · π · r³**. Two hemispheres make the sphere.

Rearranged, this says ⅔ · π · r³ + ⅓ · π · r³ = π · r³, which is exactly **hemisphere + cone = cylinder**, as in the pouring. In the lab the hemisphere hung with its opening upwards, while in the comparison it stands on its flat side; this makes no difference, because turning a solid over does not change its volume. Archimedes discovered this relationship more than 2000 years ago.`
  },
  formula: {
    intro: {
      de: 'Für jede Kugel mit dem Radius r gelten diese beiden Formeln:',
      zh: '对任何半径为 r 的球，都有下面两个公式：',
      en: 'These two formulas hold for every sphere with radius r:'
    },
    eq: { de: 'V = 4/3 · π · r³    O = 4 · π · r²', zh: 'V = 4/3 · π · r³    O = 4 · π · r²', en: 'V = 4/3 · π · r³    S = 4 · π · r²' },
    read: {
      de: 'V gleich vier Drittel mal Pi mal r hoch drei. O gleich vier mal Pi mal r Quadrat.',
      zh: 'V 等于三分之四乘 π 乘 r 的三次方。O 等于四乘 π 乘 r 的平方。',
      en: 'V equals four thirds times pi times r cubed. S equals four times pi times r squared.'
    },
    symbols: [
      ['r', { de: 'Radius: Abstand vom Mittelpunkt zur Oberfläche (cm), halb so groß wie der Durchmesser d', zh: '半径：球心到球面的距离（cm），是直径 d 的一半', en: 'radius: distance from the centre to the surface (cm), half of the diameter d' }],
      ['V', { de: 'Volumen (cm³)', zh: '体积（cm³）', en: 'volume (cm³)' }],
      [{ de: 'O', zh: 'O', en: 'S' }, { de: 'Oberfläche (cm²)', zh: '表面积（cm²），英文记作 S', en: 'surface area (cm²), written S in English' }]
    ],
    example: {
      de: `Die ganze Kugel zu unserer Halbkugel, r = 3 cm:

V = 4/3 · π · 27 cm³ = 36π cm³ ≈ 113,1 cm³

O = 4 · π · 9 cm² = 36π cm² ≈ 113,1 cm²

Dass beide Male 36π steht, liegt nur an r = 3 cm. Die Einheiten sind verschieden: cm³ misst Raum, cm² misst Fläche.

Archimedes fand auch: Die Oberfläche der Kugel ist so groß wie die [[mantelflaeche]] des Zylinders, der sie genau umschließt (Radius r, Höhe 2r): 2 · π · r · 2r = 4 · π · r².`,
      zh: `和我们的半球配套的整个球，r = 3 cm：

V = 4/3 × π × 27 cm³ = 36π cm³ ≈ 113.1 cm³

O = 4 × π × 9 cm² = 36π cm² ≈ 113.1 cm²

两次都是 36π，只是因为 r = 3 cm。单位并不相同：cm³ 量的是空间，cm² 量的是面积。

阿基米德还发现：球的表面积等于恰好包住它的圆柱（半径 r，高 2r）的[[mantelflaeche]]：2 · π · r · 2r = 4 · π · r²。`,
      en: `The whole sphere belonging to our hemisphere, r = 3 cm:

V = 4/3 · π · 27 cm³ = 36π cm³ ≈ 113.1 cm³

S = 4 · π · 9 cm² = 36π cm² ≈ 113.1 cm²

That both give 36π is only because r = 3 cm. The units differ: cm³ measures space, cm² measures area.

Archimedes also found: the surface area of the sphere equals the [[mantelflaeche]] of the cylinder that wraps exactly round it (radius r, height 2r): 2 · π · r · 2r = 4 · π · r².`
    },
    deeper: {
      de: 'Eine Beweisidee für die Oberfläche: Teile die Kugelfläche in sehr viele winzige Stücke und verbinde jedes mit dem Mittelpunkt. Es entstehen fast Pyramiden mit der Höhe r. Jede hat das Volumen ⅓ · Grundfläche · r. Zusammen ist das V = ⅓ · O · r. Setzt man V = 4/3 · π · r³ ein, folgt O = 4 · π · r². Je kleiner die Stücke, desto genauer stimmt es.',
      zh: '表面积公式的证明思路：把球面分成许许多多极小的小块，把每一块与球心连起来，就得到一个个近似的棱锥，高都是 r。每个的体积是 ⅓ · 底面积 · r，全部加起来就是 V = ⅓ · O · r。代入 V = 4/3 · π · r³，便得 O = 4 · π · r²。小块分得越小，就越精确。',
      en: 'An idea of proof for the surface area: split the surface of the sphere into very many tiny pieces and join each one to the centre. You get almost pyramids with height r. Each has the volume ⅓ · base area · r. Together this is V = ⅓ · S · r. Putting in V = 4/3 · π · r³ gives S = 4 · π · r². The smaller the pieces, the better it fits.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Halbkugel füllt den Zylinder mit r = h zur Hälfte.“', zh: '“半球能把 r = h 的圆柱装到一半。”', en: '"The hemisphere fills the cylinder with r = h halfway."' },
      fix: {
        de: 'Die Halbkugel ist zwar unten rund, aber im Vergleich zum Zylinder fehlt ihr viel weniger als dem Kegel. Sie fasst ⅔ des Zylinders, der Kegel nur ⅓. Das hat das Umschütten gezeigt: 56,5 cm³ von 84,8 cm³.',
        zh: '半球的底部虽然是圆的，但比起圆锥，它少掉的空间要少得多。半球能装圆柱的 ⅔，圆锥只能装 ⅓。倒水实验已经显示：84.8 cm³ 中有 56.5 cm³。',
        en: 'The hemisphere is round at the bottom, but it loses far less space than the cone. It holds ⅔ of the cylinder, the cone only ⅓. Pouring showed this: 56.5 cm³ of 84.8 cm³.'
      }
    },
    {
      claim: { de: '„Doppelter Radius, doppeltes Volumen.“', zh: '“半径加倍，体积也加倍。”', en: '"Twice the radius, twice the volume."' },
      fix: {
        de: 'Im Volumen steht r³. Aus (2r)³ = 8 · r³ folgt das achtfache Volumen. Die Oberfläche mit r² wird dabei viermal so groß.',
        zh: '体积公式里是 r³。(2r)³ = 8 · r³，所以体积变成八倍。表面积公式里是 r²，变成四倍。',
        en: 'The volume contains r³. Since (2r)³ = 8 · r³, the volume becomes eight times as large. The surface area, with r², becomes four times as large.'
      }
    },
    {
      claim: { de: '„Der Ball ist 6 cm dick, also setze ich r = 6 cm ein.“', zh: '“球宽 6 cm，所以代入 r = 6 cm。”', en: '"The ball is 6 cm across, so I put in r = 6 cm."' },
      fix: {
        de: 'Was man quer misst, ist der Durchmesser d. Der Radius ist die Hälfte, hier 3 cm. Mit 6 cm wäre das Volumen achtmal zu groß.',
        zh: '横着量出来的是直径 d。半径是它的一半，这里是 3 cm。用 6 cm 算出的体积会是正确值的八倍。',
        en: 'What you measure across is the diameter d. The radius is half of it, here 3 cm. With 6 cm the volume would be eight times too large.'
      }
    },
    {
      claim: { de: '„Eine massive Halbkugel hat die halbe Kugeloberfläche, mehr nicht.“', zh: '“实心半球的表面积就是球表面积的一半。”', en: '"A solid hemisphere has half the surface area of a sphere, nothing more."' },
      fix: {
        de: 'Die gewölbte Fläche ist 2 · π · r². Unten kommt aber die flache Kreisfläche π · r² dazu. Zusammen sind es 3 · π · r².',
        zh: '弯曲部分是 2 · π · r²，但下面还有一个平的圆面 π · r²。合起来是 3 · π · r²。',
        en: 'The curved surface is 2 · π · r². But there is also the flat circle π · r² underneath. Together that is 3 · π · r².'
      }
    }
  ],
  life: {
    de: `**Eiskugel:** Eine kugelrunde Portion Eis mit 5 cm Durchmesser hat r = 2,5 cm und damit etwa 65,4 cm³.

**Schüssel:** Eine innen halbkugelförmige Schüssel mit 24 cm Innendurchmesser fasst ⅔ · π · (12 cm)³ ≈ 3619 cm³, also etwa 3,6 Liter.

**Erde:** Sie ist fast eine Kugel mit r ≈ 6370 km. Mit O = 4 · π · r² ergibt das etwa 510 Millionen km².

**Gasbehälter:** Unter allen Körpern mit gleichem Volumen hat die Kugel die kleinste Oberfläche. Deshalb braucht man für sie wenig Material. Außerdem verteilt sich der Druck gleichmäßig auf die Wand. Darum sind manche Druckbehälter für Gas kugelförmig. Auch eine frei schwebende kleine Seifenblase ist rund, weil ihre Haut die Oberfläche möglichst klein macht.

Als Nächstes folgt **Zusammengesetzte Körper**: Dort zerlegst du ein Haus und ein Silo in einfache Teile und addierst ihre Volumen.`,
    zh: `**冰淇淋球：** 直径 5 cm 的正圆球形冰淇淋，r = 2.5 cm，体积约 65.4 cm³。

**碗：** 内壁是半球形、内直径 24 cm 的碗，能装 ⅔ · π · (12 cm)³ ≈ 3619 cm³，约 3.6 升。

**地球：** 它近似是一个 r ≈ 6370 km 的球。由 O = 4 · π · r² 得约 5.1 亿平方千米。

**储气罐：** 在体积相同的所有立体中，球的表面积最小。所以做球形容器省材料，而且压力均匀地分布在器壁上。因此有些压力储气罐做成球形。空中飘着的小肥皂泡也是圆的，因为它的膜会让表面积尽量小。

下一课是**组合体**：你会把房子和筒仓拆成简单的部分，再把各部分的体积相加。`,
    en: `**Scoop of ice cream:** a perfectly round scoop 5 cm across has r = 2.5 cm and so about 65.4 cm³.

**Bowl:** a bowl that is a hemisphere inside, with an inner diameter of 24 cm, holds ⅔ · π · (12 cm)³ ≈ 3619 cm³, about 3.6 litres.

**Earth:** it is almost a sphere with r ≈ 6370 km. S = 4 · π · r² gives about 510 million km².

**Gas tanks:** of all solids with the same volume, the sphere has the smallest surface area. So it needs little material, and the pressure spreads evenly over the wall. This is why some pressure tanks for gas are spherical. A small soap bubble floating freely is round too, because its film makes the surface as small as possible.

Next comes **Composite solids**: there you split a house and a silo into simple parts and add up their volumes.`
  },
  quiz: [
    {
      q: { de: 'Eine Kugel hat den Durchmesser d = 10 cm. Wie groß ist ihr Volumen?', zh: '一个球的直径 d = 10 cm。它的体积是多少？', en: 'A sphere has diameter d = 10 cm. What is its volume?' },
      options: [
        { de: '≈ 523,6 cm³', zh: '≈ 523.6 cm³', en: '≈ 523.6 cm³' },
        { de: '≈ 4188,8 cm³', zh: '≈ 4188.8 cm³', en: '≈ 4188.8 cm³' },
        { de: '≈ 314,2 cm³', zh: '≈ 314.2 cm³', en: '≈ 314.2 cm³' }
      ],
      answer: 0,
      explain: { de: 'r = 5 cm, also V = 4/3 · π · 125 cm³ ≈ 523,6 cm³. 4188,8 cm³ entsteht mit r = 10 cm. 314,2 ist die Oberfläche in cm².', zh: 'r = 5 cm，所以 V = 4/3 × π × 125 cm³ ≈ 523.6 cm³。4188.8 cm³ 是误用 r = 10 cm 得到的。314.2 是表面积（单位 cm²）。', en: 'r = 5 cm, so V = 4/3 · π · 125 cm³ ≈ 523.6 cm³. 4188.8 cm³ comes from r = 10 cm. 314.2 is the surface area in cm².' }
    },
    {
      q: { de: 'Eine randvolle Halbkugel mit r = 6 cm wird in einen leeren, hohen Zylinder mit demselben Radius gegossen (nichts geht daneben). Wie hoch steht das Wasser?', zh: '把装满水的半球（r = 6 cm）倒进一个半径相同、足够高的空圆柱（一滴不洒）。水面有多高？', en: 'A brimful hemisphere with r = 6 cm is poured into an empty, tall cylinder with the same radius (nothing is spilled). How high does the water stand?' },
      options: [
        { de: '4 cm', zh: '4 cm', en: '4 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '6 cm', zh: '6 cm', en: '6 cm' }
      ],
      answer: 0,
      explain: { de: 'π · (6 cm)² · h = ⅔ · π · (6 cm)³, also h = ⅔ · 6 cm = 4 cm.', zh: 'π · (6 cm)² · h = ⅔ · π · (6 cm)³，所以 h = ⅔ × 6 cm = 4 cm。', en: 'π · (6 cm)² · h = ⅔ · π · (6 cm)³, so h = ⅔ · 6 cm = 4 cm.' }
    },
    {
      q: { de: 'Eine Kugel aus Wachs mit r = 3 cm wird ohne Verlust eingeschmolzen. Daraus gießt man Kegel mit r = 3 cm und h = 3 cm. Wie viele werden es?', zh: '一个 r = 3 cm 的蜡球熔化后（没有损耗），浇铸成 r = 3 cm、h = 3 cm 的圆锥。能做几个？', en: 'A wax sphere with r = 3 cm is melted down without loss and cast into cones with r = 3 cm and h = 3 cm. How many cones do you get?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '2', zh: '2', en: '2' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0,
      explain: { de: 'Kugel: 36π cm³. Kegel: 9π cm³. 36π : 9π = 4. Eine Halbkugel entspricht zwei solchen Kegeln.', zh: '球：36π cm³。圆锥：9π cm³。36π ÷ 9π = 4。一个半球相当于两个这样的圆锥。', en: 'Sphere: 36π cm³. Cone: 9π cm³. 36π ÷ 9π = 4. One hemisphere equals two such cones.' }
    }
  ],
  ledger: [
    { v: 27, calc: () => 9 * 3, note: 'cylinder = 27π' },
    { v: 84.8, calc: () => 27 * Math.PI, note: 'cylinder volume' },
    { v: 56.5, calc: () => 18 * Math.PI, note: 'hemisphere' },
    { v: 18, calc: () => 2 / 3 * 27, note: 'hemisphere = 18π' },
    { v: 9, calc: () => 27 / 3, note: 'cone = 9π; also r²' },
    { v: 28.3, calc: () => 9 * Math.PI, note: 'cone volume; slice at y = 0' },
    { v: 25.1, calc: () => 8 * Math.PI, note: 'slice y = 1' },
    { v: 15.7, calc: () => 5 * Math.PI, note: 'slice y = 2' },
    { v: 8, calc: () => 9 - 1, note: 'slice y = 1' },
    { v: 5, calc: () => 9 - 4, note: 'slice y = 2' },
    { v: 36, calc: () => 4 / 3 * 27, note: 'sphere V = S = 36π' },
    { v: 113.1, calc: () => 36 * Math.PI, note: 'sphere r = 3' },
    { v: 65.4, calc: () => 4 / 3 * Math.PI * 2.5 ** 3, note: 'ice scoop' },
    { v: 3619, calc: () => 2 / 3 * Math.PI * 12 ** 3, note: 'bowl cm³' },
    { v: 3.6, calc: () => 2 / 3 * Math.PI * 12 ** 3 / 1000, note: 'bowl litres' },
    { v: 510000000, calc: () => Math.round(4 * Math.PI * 6370 ** 2 / 1e7) * 1e7, note: 'Earth, km², rounded to 10 million' },
    { v: 2.5, calc: () => 5 / 2, note: 'scoop radius' },
    { v: 125, calc: () => 5 ** 3, note: 'quiz 1' },
    { v: 523.6, calc: () => 4 / 3 * Math.PI * 125, note: 'quiz 1' },
    { v: 4188.8, calc: () => 4 / 3 * Math.PI * 1000, note: 'quiz 1 wrong r' },
    { v: 314.2, calc: () => 4 * Math.PI * 25, note: 'quiz 1 surface' },
    { v: 4, calc: () => 2 / 3 * 6, note: 'quiz 2 height' },
    { v: 4, calc: () => 36 / 9, note: 'quiz 3: sphere 36π / cone 9π' }
  ]
});
