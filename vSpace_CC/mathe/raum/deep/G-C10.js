/* G-C10 · Wissen: Die Oberfläche der Kugel / 球的表面积 / The surface of a sphere */
Lab.deep({
  id: 'G-C10',
  lead: {
    de: 'Schneidet man eine [[kugel|Kugel]] mit Radius r mit zwei parallelen Ebenen im Abstand h, so hat das Stück Kugelfläche dazwischen den Inhalt **A = 2π · r · h** – egal, wo die Ebenen liegen, solange beide die Kugel schneiden oder berühren. Nimmt man die ganze Kugel (h = 2r), folgt ihre [[oberflaeche|Oberfläche]]: **O = 4π · r²**.',
    zh: '用两个相距 h 的平行平面去截一个半径为 r 的[[kugel]]，两平面之间那部分球面的面积是 **A = 2π · r · h**——只要两个平面都与球相交或相切，具体在什么位置都没关系。取整个球（h = 2r），就得到它的[[oberflaeche]]：**O = 4π · r²**。',
    en: 'Cut a [[kugel]] of radius r with two parallel planes a distance h apart: the piece of the sphere between them has area **A = 2π · r · h** – wherever the planes are, as long as both cut or touch the sphere. Take the whole sphere (h = 2r) and you get its [[oberflaeche]]: **A = 4π · r²**.'
  },
  seen: {
    de: `Im Labor steckt eine Kugel genau in einem [[zylinder|Zylinder]] mit demselben Radius r und der Höhe 2r. Ein waagrechter **Streifen** der Höhe h schneidet aus der Kugel eine **Kugelzone** (orange) und aus dem Zylinder ein **Zylinderband** (blau).

Zuerst hast du geschätzt, wo die Kugelzone bei gleichem h größer ist: am Äquator oder am Pol. Dann hast du den Streifen mit h = 0,6 r verschoben. Die „Lage des Streifens“ gibt die Höhe seiner unteren Kante an, gemessen vom Kugelmittelpunkt:

<table><tr><th>Lage</th><th>wo?</th><th>Kugelzone</th><th>Zylinderband</th></tr><tr><td>−0,3 r</td><td>um den Äquator</td><td>1,2 π r²</td><td>1,2 π r²</td></tr><tr><td>0,1 r</td><td>oberhalb</td><td>1,2 π r²</td><td>1,2 π r²</td></tr><tr><td>0,4 r</td><td>bis zum Pol</td><td>1,2 π r²</td><td>1,2 π r²</td></tr></table>

In der Ansicht „Kleiner Fleck“ hast du ein Stückchen der Kugel waagrecht nach außen auf den Zylinder projiziert. Der Fleck ist immer 12 Breitengrade hoch, φ ist seine Unterkante. Am Äquator (φ = 0°) zeigt das Labor auf Kugel und Zylinder je 0,104 r², der Faktor ist 0,99. Weit oben, bei φ = 60°, sind es je 0,043 r² mit dem Faktor 0,41: Auf der Kugel ist der Fleck schmaler geworden, auf dem Zylinder flacher.

Zum Schluss hast du h = 2r eingestellt. Jetzt umfasst der Streifen die ganze Kugel, und das Labor zeigt zweimal 4 π r².`,
    zh: `实验室里，一个球正好装在一个[[zylinder]]里，圆柱的半径同为 r，高为 2r。一条高为 h 的水平**带子**，从球上截出一条**球带**（橙色），从圆柱上截出一条**圆柱带**（蓝色）。

你先猜了猜：h 相同时，球带在赤道处大还是在极点处大。然后把 h = 0.6 r 的带子上下移动。“带的位置”表示带子下边缘的高度，从球心量起：

<table><tr><th>位置</th><th>在哪里</th><th>球带</th><th>圆柱带</th></tr><tr><td>−0.3 r</td><td>赤道附近</td><td>1.2 π r²</td><td>1.2 π r²</td></tr><tr><td>0.1 r</td><td>赤道以上</td><td>1.2 π r²</td><td>1.2 π r²</td></tr><tr><td>0.4 r</td><td>一直到极点</td><td>1.2 π r²</td><td>1.2 π r²</td></tr></table>

在“一小块”里，你把球面上的一小块沿水平方向向外投影到圆柱面上。这一小块总是跨 12 个纬度，φ 是它的下边缘。在赤道（φ = 0°），实验室显示球面和圆柱面上都是 0.104 r²，因子是 0.99。在很高处 φ = 60° 时，两边都是 0.043 r²，因子是 0.41：球面上的小块变窄了，圆柱面上的小块变矮了。

最后你把高度调到 h = 2r。带子包住了整个球，实验室两处都显示 4 π r²。`,
    en: `In the lab a sphere sits exactly inside a [[zylinder]] with the same radius r and height 2r. A horizontal **slab** of height h cuts a **spherical zone** (orange) out of the sphere and a **cylinder band** (blue) out of the cylinder.

First you guessed where the zone is larger for the same h: at the equator or at the pole. Then you moved the slab with h = 0.6 r. The "Position of the slab" is the height of its lower edge, measured from the centre of the sphere:

<table><tr><th>Position</th><th>where?</th><th>spherical zone</th><th>cylinder band</th></tr><tr><td>−0.3 r</td><td>around the equator</td><td>1.2 π r²</td><td>1.2 π r²</td></tr><tr><td>0.1 r</td><td>above it</td><td>1.2 π r²</td><td>1.2 π r²</td></tr><tr><td>0.4 r</td><td>up to the pole</td><td>1.2 π r²</td><td>1.2 π r²</td></tr></table>

Under "Small patch" you projected a little piece of the sphere horizontally outwards onto the cylinder. The patch always spans 12 degrees of latitude, and φ is its lower edge. At the equator (φ = 0°) the lab shows 0.104 r² on both sphere and cylinder, with the factor 0.99. Far up, at φ = 60°, both are 0.043 r² with the factor 0.41: on the sphere the patch has become narrower, on the cylinder lower.

Finally you set h = 2r. Now the slab covers the whole sphere, and the lab shows 4 π r² twice.`
  },
  why: {
    de: `**Beweisidee: dünne Streifen.** Zerlege die Kugelzone in viele sehr dünne waagrechte Ringe. Jeder Ring liegt zwischen zwei Ebenen mit dem winzigen Abstand d. Er ist fast wie ein schmales, schräg stehendes Band. Sein Inhalt ist darum ungefähr **Umfang mal Breite**.

**Der Umfang.** In der Höhe y über dem Mittelpunkt hat der Schnittkreis den Radius ρ. Nach Pythagoras ist ρ² = r² − y². Der Umfang 2π · ρ wird nach oben immer kleiner.

**Die Breite.** Gemessen wird sie schräg an der Kugel entlang; nenne sie s. Von der Seite gesehen ist das fast ein Stück der Tangente, und die steht senkrecht auf dem Radius. Der Radius ist um den Winkel φ (den Breitengrad) gegen die Waagrechte geneigt, also ist die Tangente um denselben Winkel gegen die Senkrechte geneigt. Darum ist das winzige Dreieck aus s (schräg) und d (senkrecht) ähnlich zum großen Dreieck aus r, ρ und y: Beide haben einen rechten Winkel und den Winkel φ. Also gilt **s : d = r : ρ**, das heißt s = d · r / ρ.

**Zusammensetzen.** Inhalt ≈ 2π · ρ · s = 2π · ρ · d · r / ρ = **2π · r · d**. Der Radius ρ kürzt sich weg! Jeder dünne Ring ist also so groß wie das Zylinderband gleicher Höhe. Zählt man alle Ringe zusammen, addieren sich die d zu h. Die Näherung wird beliebig genau, wenn man die Ringe immer dünner macht.

**Dasselbe beim Fleck.** Es ist cos φ = ρ / r (siehe [[kosinus]]). Ein sehr kleiner Fleck ist auf der Kugel um den Faktor cos φ schmaler als auf dem Zylinder, dafür ist er auf dem Zylinder um denselben Faktor flacher. Das Labor nimmt cos φ für die Mitte des Flecks: bei φ = 60° also für 66°.

**Zum Vergleich:** Ein Rechteck, das man halb so breit, aber doppelt so hoch macht, behält seinen Inhalt. So ist es auch hier: Was der Ring nach oben hin an Umfang verliert, gewinnt er an Breite.`,
    zh: `**证明思路：切成细条。** 把球带分成许多很薄的水平圆环。每个圆环夹在两个相距很小距离 d 的平面之间，几乎就像一条斜放着的窄带子。所以它的面积大约等于**周长乘以宽度**。

**周长。** 在球心上方高度 y 处，截面圆的半径是 ρ。由勾股定理，ρ² = r² − y²。周长 2π · ρ 越往上越小。

**宽度。** 宽度要沿着球面斜着量，记作 s。从侧面看，这几乎是切线上的一小段，而切线垂直于半径。半径与水平方向成角 φ（纬度），所以切线与竖直方向也成角 φ。因此由 s（斜的）和 d（竖直的）组成的小三角形，与由 r、ρ、y 组成的大三角形相似：两者都有一个直角和角 φ。所以 **s : d = r : ρ**，即 s = d · r / ρ。

**合起来。** 面积 ≈ 2π · ρ · s = 2π · ρ · d · r / ρ = **2π · r · d**。半径 ρ 约掉了！所以每个细圆环都和同样高度的圆柱带一样大。把所有圆环加起来，这些 d 加成 h。圆环切得越薄，这个近似就可以精确到任意程度。

**小块也是一样。** cos φ = ρ / r（见[[kosinus]]）。一个很小的小块在球面上比在圆柱面上窄，相差一个因子 cos φ；而在圆柱面上它又矮了同样的因子。实验室用小块中间纬度的 cos φ：φ = 60° 时就是 66° 的余弦。

**打个比方：** 一个长方形宽度减半、高度加倍，面积不变。这里也一样：圆环越靠上周长越短，但宽度按同样的比例变大。`,
    en: `**Proof idea: thin strips.** Split the zone into many very thin horizontal rings. Each ring lies between two planes a tiny distance d apart. It is almost like a narrow band set at a slant. So its area is roughly **circumference times width**.

**The circumference.** At height y above the centre, the cross-section circle has radius ρ. By Pythagoras ρ² = r² − y². The circumference 2π · ρ gets smaller towards the top.

**The width.** It is measured on a slant along the sphere; call it s. Seen from the side this is almost a piece of the tangent, and the tangent is perpendicular to the radius. The radius is tilted by the angle φ (the latitude) against the horizontal, so the tangent is tilted by the same angle against the vertical. So the tiny triangle made of s (slanted) and d (vertical) is similar to the big triangle made of r, ρ and y: both have a right angle and the angle φ. Hence **s : d = r : ρ**, which means s = d · r / ρ.

**Putting it together.** Area ≈ 2π · ρ · s = 2π · ρ · d · r / ρ = **2π · r · d**. The radius ρ cancels! So every thin ring is as large as the cylinder band of the same height. Add up all the rings and the d's add up to h. The approximation becomes as accurate as you like when the rings are made thinner and thinner.

**The same for the patch.** We have cos φ = ρ / r (see [[kosinus]]). A very small patch is narrower on the sphere than on the cylinder by the factor cos φ, but on the cylinder it is lower by the same factor. The lab takes cos φ for the middle of the patch: at φ = 60° that is for 66°.

**As a comparison:** a rectangle made half as wide but twice as tall keeps its area. It is the same here: what a ring loses in circumference towards the top, it gains in width.`
  },
  formula: {
    intro: {
      de: 'Aus den dünnen Ringen folgt die Formel für die Kugelzone. Die ganze Kugel ist die Zone mit h = 2r: O = 2π · r · 2r = 4π · r². Liegt eine Ebene so, dass sie die Kugel nur im Pol berührt, heißt die Zone auch Kugelkappe – die Formel bleibt dieselbe.',
      zh: '由细圆环就得到球带的公式。整个球就是 h = 2r 的球带：O = 2π · r · 2r = 4π · r²。如果其中一个平面只在极点处与球相切，这条球带也叫球冠——公式不变。',
      en: 'The thin rings give the formula for the zone. The whole sphere is the zone with h = 2r: A = 2π · r · 2r = 4π · r². If one plane only touches the sphere at the pole, the zone is also called a spherical cap – the formula stays the same.'
    },
    eq: { de: 'A = 2π · r · h    O = 4π · r²', zh: 'A = 2π · r · h    O = 4π · r²', en: 'A = 2π · r · h    A = 4π · r²' },
    read: {
      de: 'Zone: zwei Pi mal r mal h. Ganze Kugel: vier Pi mal r Quadrat.',
      zh: '球带面积等于两倍 π 乘 r 乘 h；整个球面积等于四倍 π 乘 r 的平方。',
      en: 'Zone: two pi times r times h. Whole sphere: four pi times r squared.'
    },
    symbols: [
      ['r', { de: 'Radius der Kugel (z. B. in cm)', zh: '球的半径（例如用 cm）', en: 'radius of the sphere (e.g. in cm)' }],
      ['h', { de: 'Höhe der Zone: senkrechter Abstand der beiden Ebenen, höchstens 2r', zh: '球带的高：两个平面之间的垂直距离，最大为 2r', en: 'height of the zone: perpendicular distance of the two planes, at most 2r' }],
      ['A', { de: 'Inhalt der gekrümmten Fläche (z. B. in cm²); O ist dieser Inhalt für die ganze Kugel', zh: '弯曲部分的面积（例如用 cm²）；O 表示整个球的这个面积', en: 'area of the curved surface (e.g. in cm²)' }]
    ],
    example: {
      de: `Im Labor war h = 0,6 r: A = 2π · r · 0,6 r = **1,2 π r²**.

Nimm eine Kugel mit r = 10 cm, dann ist h = 6 cm: A = 2π · 10 cm · 6 cm = 120 π cm² ≈ **377 cm²**. Die ganze Kugel hat O = 4π · (10 cm)² = 400 π cm² ≈ 1257 cm².`,
      zh: `实验室里 h = 0.6 r：A = 2π · r · 0.6 r = **1.2 π r²**。

取半径 r = 10 cm 的球，则 h = 6 cm：A = 2π · 10 cm · 6 cm = 120 π cm² ≈ **377 cm²**。整个球的表面积是 O = 4π · (10 cm)² = 400 π cm² ≈ 1257 cm²。`,
      en: `In the lab h = 0.6 r: A = 2π · r · 0.6 r = **1.2 π r²**.

Take a sphere with r = 10 cm, then h = 6 cm: A = 2π · 10 cm · 6 cm = 120 π cm² ≈ **377 cm²**. The whole sphere has A = 4π · (10 cm)² = 400 π cm² ≈ 1257 cm².`
    },
    deeper: {
      de: 'Archimedes verglich die Kugel mit dem umhüllenden Zylinder samt Deckel und Boden: Der Zylinder hat 4π r² + 2 · π r² = 6π r², die Kugel 4π r². Das Verhältnis ist 2 : 3. Dasselbe Verhältnis gilt für die Volumen. Er soll sich gewünscht haben, dass diese Figur auf sein Grab kommt. Cicero berichtet, dass er selbst das vergessene Grab später wiedergefunden hat.',
      zh: '阿基米德把球与外切的圆柱（连同上下两个底面）作比较：圆柱的面积是 4π r² + 2 · π r² = 6π r²，球是 4π r²，比是 2 : 3。体积之比也是 2 : 3。据说他希望把这个图形刻在自己的墓上。西塞罗记述说，他本人后来找到了这座早已被人遗忘的墓。',
      en: 'Archimedes compared the sphere with the enclosing cylinder including lid and base: the cylinder has 4π r² + 2 · π r² = 6π r², the sphere 4π r². The ratio is 2 : 3. The volumes have the same ratio. He is said to have wished for this figure to be put on his grave. Cicero reports that he himself later found the forgotten grave again.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Äquator ist die Kugel am breitesten, also ist die Zone dort am größten.“', zh: '“赤道处球最宽，所以那里的球带最大。”', en: '"The sphere is widest at the equator, so the zone is largest there."' },
      fix: {
        de: 'Am Äquator ist der Umfang zwar am größten, aber die Zone ist dort schmal: Bei h = 0,6 r um den Äquator misst sie entlang der Kugel nur etwa 0,61 r. Als Kappe am Pol sind es etwa 1,16 r, dafür ist der Umfang klein. Beides gleicht sich aus.',
        zh: '赤道处周长确实最大，但那里的球带很窄：h = 0.6 r 且位于赤道处时，沿球面量只有约 0.61 r。移到极点成为球冠时约有 1.16 r，但周长小。两者正好抵消。',
        en: 'The circumference is largest at the equator, but the zone is narrow there: with h = 0.6 r around the equator it measures only about 0.61 r along the sphere. As a cap at the pole it is about 1.16 r, but the circumference is small. The two balance out.'
      }
    },
    {
      claim: { de: '„h ist die Breite der Zone auf der Kugel.“', zh: '“h 就是球带沿球面量出的宽度。”', en: '"h is the width of the zone measured on the sphere."' },
      fix: {
        de: 'h ist der **senkrechte** Abstand der beiden Ebenen. Die Breite entlang der Kugel ist schräg gemessen und größer. Nur mit dem senkrechten h stimmt die Formel.',
        zh: 'h 是两个平面之间的**垂直**距离。沿球面量的宽度是斜着量的，更大。只有用垂直的 h，公式才成立。',
        en: 'h is the **perpendicular** distance between the two planes. The width along the sphere is measured on a slant and is larger. Only with the perpendicular h is the formula right.'
      }
    },
    {
      claim: { de: '„Die Flecken am Äquator und bei 60° müssten gleich groß sein.“', zh: '“赤道处和 60° 处的小块应该一样大。”', en: '"The patches at the equator and at 60° should be equally large."' },
      fix: {
        de: 'Nein: Sie haben gleich viele Breitengrade, aber nicht dieselbe Höhe h. Das Labor zeigt 0,104 r² und 0,043 r². Gleich groß sind immer nur ein Fleck auf der Kugel und **sein** Bild auf dem Zylinder.',
        zh: '不对：它们跨的纬度数相同，但高度 h 并不相同。实验室显示 0.104 r² 和 0.043 r²。始终相等的只是球面上的一小块和**它自己**在圆柱面上的投影。',
        en: 'No: they span the same number of degrees, but not the same height h. The lab shows 0.104 r² and 0.043 r². What is always equal is a patch on the sphere and **its own** image on the cylinder.'
      }
    }
  ],
  life: {
    de: `**Orangenschale:** Eine Orange ist fast eine Kugel. Ihre Schale ist darum etwa so groß wie 4 Kreise mit dem Radius der Orange. Beim Schälen kannst du das ungefähr nachprüfen.

**Brot:** Schneidest du ein ideal kugelrundes Brot in gleich dicke Scheiben, hat jede Scheibe gleich viel Kruste – die Endstücke genauso wie die Scheiben aus der Mitte.

**Landkarten:** Projiziert man die Erdkugel waagrecht auf einen Zylinder und rollt ihn ab, entsteht eine **flächentreue** Karte. Die Flächen stimmen (im Maßstab), aber die Formen werden nahe den Polen stark verzerrt: in die Breite gezogen und flach gedrückt.

In der nächsten Lektion „Kegelschnitte und Dandelin-Kugeln“ steckst du Kugeln in einen Kegel und findest mit ihrer Hilfe die Eigenschaften der Schnittkurven.`,
    zh: `**橙子皮：** 橙子近似是一个球，所以橙子皮的面积大约相当于 4 个半径与橙子相同的圆。剥皮时你可以大致验证一下。

**面包：** 把一个理想的球形面包切成同样厚的片，每一片带的面包皮一样多——两端的那两片和中间的片一样。

**地图：** 把地球沿水平方向投影到圆柱面上，再把圆柱面展开，就得到一张**等面积**地图。面积是准确的（按比例尺），但两极附近形状严重变形：横向被拉宽，纵向被压扁。

下一课“圆锥曲线与丹德林球”里，你会把球放进圆锥，借助它们发现截线的性质。`,
    en: `**Orange peel:** an orange is nearly a sphere, so its peel has about the area of 4 circles with the radius of the orange. You can check this roughly when you peel one.

**Bread:** if you cut a perfectly spherical loaf into slices of equal thickness, every slice has the same amount of crust – the end pieces just like the slices from the middle.

**Maps:** project the globe horizontally onto a cylinder and unroll it, and you get an **equal-area** map. The areas are right (to scale), but near the poles the shapes are badly distorted: stretched sideways and squashed flat.

In the next lesson "Conic sections and Dandelin spheres" you put spheres inside a cone and use them to find the properties of the cut curves.`
  },
  quiz: [
    {
      q: { de: 'Eine Kugel hat r = 10 cm. Zwei parallele Ebenen im Abstand 5 cm schneiden sie beide. Wie groß ist die Kugelfläche zwischen ihnen?', zh: '一个球 r = 10 cm。两个相距 5 cm 的平行平面都与球相交。两平面之间的球面面积是多少？', en: 'A sphere has r = 10 cm. Two parallel planes 5 cm apart both cut it. How large is the part of the sphere between them?' },
      options: [
        { de: 'etwa 314 cm²', zh: '约 314 cm²', en: 'about 314 cm²' },
        { de: 'etwa 157 cm²', zh: '约 157 cm²', en: 'about 157 cm²' },
        { de: 'etwa 628 cm²', zh: '约 628 cm²', en: 'about 628 cm²' },
        { de: 'Das hängt davon ab, wo die Ebenen liegen.', zh: '要看两个平面在什么位置。', en: 'It depends on where the planes are.' }
      ],
      answer: 0,
      explain: { de: 'A = 2π · 10 cm · 5 cm = 100 π cm² ≈ 314 cm². Die Lage spielt keine Rolle.', zh: 'A = 2π · 10 cm · 5 cm = 100 π cm² ≈ 314 cm²。位置无关。', en: 'A = 2π · 10 cm · 5 cm = 100 π cm² ≈ 314 cm². The position does not matter.' }
    },
    {
      q: { de: 'Eine massive Halbkugel mit r = 5 cm soll rundum lackiert werden, auch die ebene Unterseite. Wie groß ist die Fläche?', zh: '一个 r = 5 cm 的实心半球要整个上漆，连平的底面也要涂。需要涂的面积是多少？', en: 'A solid hemisphere with r = 5 cm is to be painted all over, including the flat base. How large is the area?' },
      options: [
        { de: 'etwa 236 cm²', zh: '约 236 cm²', en: 'about 236 cm²' },
        { de: 'etwa 157 cm²', zh: '约 157 cm²', en: 'about 157 cm²' },
        { de: 'etwa 314 cm²', zh: '约 314 cm²', en: 'about 314 cm²' }
      ],
      answer: 0,
      explain: { de: 'Gewölbter Teil: 2π · r² = 50 π cm², dazu die Kreisfläche π r² = 25 π cm². Zusammen 75 π cm² ≈ 236 cm².', zh: '弯曲部分：2π · r² = 50 π cm²，再加上圆面 π r² = 25 π cm²，共 75 π cm² ≈ 236 cm²。', en: 'Curved part: 2π · r² = 50 π cm², plus the circle π r² = 25 π cm². Together 75 π cm² ≈ 236 cm².' }
    },
    {
      q: { de: 'Ein sehr kleiner Fleck auf der Kugel bei 60° Breite wird waagrecht von der Achse weg auf den Zylinder projiziert. Was passiert?', zh: '球面上纬度 60° 处一个很小的小块，沿水平方向背离轴线投影到圆柱面上。结果怎样？', en: 'A very small patch on the sphere at latitude 60° is projected horizontally away from the axis onto the cylinder. What happens?' },
      options: [
        { de: 'Er wird etwa doppelt so breit und halb so hoch; der Inhalt bleibt fast gleich.', zh: '宽度约变为两倍，高度约减半；面积几乎不变。', en: 'It becomes about twice as wide and half as high; the area stays almost the same.' },
        { de: 'Er wird etwa doppelt so breit, die Höhe bleibt; der Inhalt verdoppelt sich.', zh: '宽度约变为两倍，高度不变；面积加倍。', en: 'It becomes about twice as wide with the same height; the area doubles.' },
        { de: 'Er behält Breite und Höhe.', zh: '宽度和高度都不变。', en: 'It keeps its width and height.' }
      ],
      answer: 0,
      explain: { de: 'cos 60° = 0,5: Die Breite wächst um den Faktor 1 / 0,5 = 2, die Höhe schrumpft auf das 0,5-Fache.', zh: 'cos 60° = 0.5：宽度乘以 1 / 0.5 = 2，高度变为原来的 0.5 倍。', en: 'cos 60° = 0.5: the width grows by the factor 1 / 0.5 = 2, the height shrinks to 0.5 times.' }
    }
  ],
  ledger: [
    { v: 0.3, calc: () => 0.6 / 2, note: 'half slab height: position at equator is -0.3 r' },
    { v: 60, calc: () => 60, note: 'patch latitude chosen in the task' },
    { v: 0.6, calc: () => 0.6, note: 'slab height in the lesson (in r)' },
    { v: 1.2, calc: () => 2 * 0.6, note: 'zone area / (π r²) for h = 0.6' },
    { v: -0.3, calc: () => -0.3, note: 'slab position at equator' },
    { v: 0.1, calc: () => 0.1, note: 'slab position above' },
    { v: 0.4, calc: () => 1 - 0.6, note: 'highest position for h = 0.6' },
    { v: 4, calc: () => 2 * 2, note: 'zone area / (π r²) for h = 2' },
    { v: 0.104, calc: () => 0.5 * Math.sin(12 * Math.PI / 180), note: 'patch area at 0°' },
    { v: 0.043, calc: () => 0.5 * (Math.sin(72 * Math.PI / 180) - Math.sin(60 * Math.PI / 180)), note: 'patch area at 60°' },
    { v: 0.99, calc: () => Math.cos(6 * Math.PI / 180), note: 'factor shown at 0°' },
    { v: 0.41, calc: () => Math.cos(66 * Math.PI / 180), note: 'factor shown at 60°' },
    { v: 66, calc: () => 60 + 12 / 2, note: 'middle latitude of the patch' },
    { v: 0.61, calc: () => 2 * Math.asin(0.3), note: 'arc width of zone at equator (in r)' },
    { v: 1.16, calc: () => Math.acos(0.4), note: 'arc width of cap (in r)' },
    { v: 120, calc: () => 2 * 10 * 6, note: 'example A / π' },
    { v: 377, calc: () => 120 * Math.PI, note: 'example A in cm²' },
    { v: 400, calc: () => 4 * 10 * 10, note: 'sphere / π' },
    { v: 1257, calc: () => 400 * Math.PI, note: 'sphere area' },
    { v: 100, calc: () => 2 * 10 * 5, note: 'quiz 1 / π' },
    { v: 314, calc: () => 100 * Math.PI, note: 'quiz 1' },
    { v: 157, calc: () => 50 * Math.PI, note: 'wrong option' },
    { v: 628, calc: () => 200 * Math.PI, note: 'wrong option' },
    { v: 50, calc: () => 2 * 25, note: 'curved part / π' },
    { v: 25, calc: () => 5 * 5, note: 'base circle / π' },
    { v: 75, calc: () => 3 * 25, note: 'total / π' },
    { v: 236, calc: () => 75 * Math.PI, note: 'quiz 2' },
    { v: 0.5, calc: () => Math.cos(Math.PI / 3), note: 'cos 60°' }
  ]
});
