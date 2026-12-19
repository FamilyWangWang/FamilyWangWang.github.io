/* M-C07 · Wissen: Auftrieb und Schwimmen / 浮力与沉浮 / Buoyancy and floating */
Lab.deep({
  id: 'M-C07',
  lead: {
    de: 'Jeder Körper in einer Flüssigkeit wird von ihr nach oben gedrückt. Diese Kraft heißt [[auftrieb]]. Nach Archimedes ist sie so groß wie die Gewichtskraft der **verdrängten Flüssigkeit**: **F<sub>A</sub> = ρ<sub>Fl</sub> · V · g**. Ob ein Körper sinkt, schwebt oder schwimmt, entscheidet der Vergleich von Auftrieb und eigener Gewichtskraft.',
    zh: '液体中的每个物体都会被液体向上托。这个力叫做[[auftrieb]]。按阿基米德的发现，它的大小等于**排开的液体**所受的重力：**F<sub>A</sub> = ρ<sub>液</sub> · V · g**。物体是下沉、悬浮还是漂浮，取决于浮力和自身重力的比较。',
    en: 'Every body in a liquid is pushed upwards by it. This force is called [[auftrieb]]. According to Archimedes it equals the weight of the **displaced liquid**: **F<sub>A</sub> = ρ<sub>liquid</sub> · V · g**. Whether a body sinks, hovers or floats depends on comparing the buoyancy with its own weight.'
  },
  seen: {
    de: `Am Kraftmesser hing ein Aluminiumzylinder mit **V = 100 cm³** und 8 cm Höhe. In Luft zeigte der Kraftmesser seine Gewichtskraft **G = 2,65 N**. Dann hast du das Becherglas mit Wasser angehoben und die Eintauchtiefe d verändert. Die Auftriebskraft rechnest du aus der Anzeige F: **F<sub>A</sub> = G − F**.

<table><tr><th>d</th><th>Anzeige F</th><th>F<sub>A</sub></th></tr><tr><td>0 (in Luft)</td><td>2,65 N</td><td>0 N</td></tr><tr><td>4 cm</td><td>2,16 N</td><td>0,49 N</td></tr><tr><td>8 cm</td><td>1,67 N</td><td>0,98 N</td></tr><tr><td>10 cm</td><td>1,67 N</td><td>0,98 N</td></tr></table>

Bis d = 8 cm wächst der Auftrieb mit dem eingetauchten Teil des Zylinders. Danach ist er ganz unter Wasser, und der Auftrieb bleibt bei 0,98 N: Die Tiefe spielt dann keine Rolle mehr. Die ml-Skala am Becherglas zeigte dasselbe: Das Wasser stieg um 100 ml, der Zylinder verdrängt also 100 cm³ Wasser. Deren Gewichtskraft ist 0,98 N – genau der Auftrieb.

Dann kam der Eisenzylinder mit demselben Volumen: G = 7,75 N, ganz eingetaucht 6,77 N, also wieder F<sub>A</sub> = 0,98 N, obwohl er fast dreimal so schwer ist. In **Salzwasser** (1,2 g/cm³) war der Auftrieb des Aluminiumzylinders 1,18 N, in **Spiritus** (0,8 g/cm³) nur 0,79 N (angezeigt 1,86 N, also 2,65 N − 1,86 N).

Zuletzt der Holzzylinder (100 cm³, G = 0,59 N): Beim Anheben des Bechers wurde die Anzeige kleiner: bei d = 4,5 cm zeigte sie noch 0,04 N, ab d = 5 cm 0 N. Das Holz trägt sich dann selbst – es **schwimmt**. Es taucht dabei nur 4,8 cm tief ein (der Regler geht in 0,5-cm-Schritten) und verdrängt 60 cm³ Wasser.`,
    zh: `测力计下挂着一个铝圆柱：**V = 100 cm³**，高 8 cm。在空气中测力计显示它的重力 **G = 2.65 N**。然后你升高盛水的烧杯，改变浸入深度 d。浮力由读数 F 算出：**F<sub>A</sub> = G − F**。

<table><tr><th>d</th><th>读数 F</th><th>F<sub>A</sub></th></tr><tr><td>0（在空气中）</td><td>2.65 N</td><td>0 N</td></tr><tr><td>4 cm</td><td>2.16 N</td><td>0.49 N</td></tr><tr><td>8 cm</td><td>1.67 N</td><td>0.98 N</td></tr><tr><td>10 cm</td><td>1.67 N</td><td>0.98 N</td></tr></table>

到 d = 8 cm 为止，浮力随浸入部分的增大而增大。之后圆柱完全在水下，浮力保持 0.98 N：此时深度不再起作用。烧杯上的毫升刻度也说明了这一点：水面升高了 100 ml，所以圆柱排开了 100 cm³ 的水。这些水的重力是 0.98 N——正好就是浮力。

接着是体积相同的铁圆柱：G = 7.75 N，完全浸没后 6.77 N，浮力仍然是 F<sub>A</sub> = 0.98 N，尽管它几乎是铝圆柱的三倍重。在**盐水**（1.2 g/cm³）中，铝圆柱的浮力是 1.18 N；在**酒精**（0.8 g/cm³）中只有 0.79 N（读数 1.86 N，即 2.65 N − 1.86 N）。

最后是木圆柱（100 cm³，G = 0.59 N）：升高烧杯时读数不断变小：d = 4.5 cm 时还有 0.04 N，从 d = 5 cm 起为 0 N。这时木块自己托住了自己——它**漂浮**了。它只浸入 4.8 cm（滑块以 0.5 cm 为步长），排开 60 cm³ 的水。`,
    en: `An aluminium cylinder with **V = 100 cm³** and 8 cm height hung on the spring balance. In air the balance showed its weight **G = 2.65 N**. Then you raised the beaker of water and changed the depth d. You calculate the buoyant force from the reading F: **F<sub>A</sub> = G − F**.

<table><tr><th>d</th><th>reading F</th><th>F<sub>A</sub></th></tr><tr><td>0 (in air)</td><td>2.65 N</td><td>0 N</td></tr><tr><td>4 cm</td><td>2.16 N</td><td>0.49 N</td></tr><tr><td>8 cm</td><td>1.67 N</td><td>0.98 N</td></tr><tr><td>10 cm</td><td>1.67 N</td><td>0.98 N</td></tr></table>

Up to d = 8 cm the buoyancy grows with the part of the cylinder under water. After that it is completely under water and the buoyancy stays at 0.98 N: the depth no longer matters. The ml scale on the beaker showed the same: the water rose by 100 ml, so the cylinder displaces 100 cm³ of water. Its weight is 0.98 N – exactly the buoyancy.

Then came the iron cylinder of the same volume: G = 7.75 N, fully under water 6.77 N, so again F<sub>A</sub> = 0.98 N, although it is almost three times as heavy. In **salt water** (1.2 g/cm³) the buoyancy on the aluminium cylinder was 1.18 N, in **spirit** (0.8 g/cm³) only 0.79 N (reading 1.86 N, i.e. 2.65 N − 1.86 N).

Finally the wooden cylinder (100 cm³, G = 0.59 N): as you raised the beaker the reading got smaller: at d = 4.5 cm it still showed 0.04 N, from d = 5 cm on 0 N. The wood then carries itself – it **floats**. It sinks in only 4.8 cm (the slider moves in 0.5 cm steps) and displaces 60 cm³ of water.`
  },
  why: {
    de: `Warum drückt Wasser nach oben? Der Druck in einer Flüssigkeit wächst mit der Tiefe. Auf die Unterseite des Zylinders drückt das Wasser deshalb stärker nach oben als auf die Oberseite nach unten. Der Unterschied ist der Auftrieb. Wie tief der ganz eingetauchte Zylinder hängt, ändert ihn nicht: In größerer Tiefe wächst der Druck oben und unten um gleich viel.

Stell dir vor, du ersetzt den Zylinder durch ein Stück Wasser derselben Form. Es würde in dem Wasser ruhig schweben. Also trägt das umgebende Wasser genau seine Gewichtskraft. Diese Kraft hängt nur von der Form des Raumes ab, nicht vom Stoff darin. Darum hat jeder Körper desselben Volumens in derselben Flüssigkeit denselben Auftrieb – Aluminium, Eisen oder Holz.

Entscheidend ist dann nur, ob der Auftrieb größer oder kleiner als die eigene Gewichtskraft ist. Bei einem ganz eingetauchten Körper mit gleichem Volumen läuft das auf die Dichten hinaus:

<ul><li>ρ<sub>K</sub> > ρ<sub>Fl</sub>: F<sub>A</sub> < G, der Körper **sinkt** (Aluminium 2,7 g/cm³, Eisen 7,9 g/cm³ in Wasser).</li><li>ρ<sub>K</sub> = ρ<sub>Fl</sub>: F<sub>A</sub> = G, er **schwebt**.</li><li>ρ<sub>K</sub> < ρ<sub>Fl</sub>: F<sub>A</sub> > G, er steigt auf und **schwimmt**, Holz mit 0,6 g/cm³ zum Beispiel.</li></ul>

Beim schwimmenden Körper taucht nur so viel ein, bis der Auftrieb seine Gewichtskraft ausgleicht. Dein Holz (60 g) verdrängt 60 cm³ Wasser, also 60 % seines Volumens – und genau so viel, nämlich 4,8 cm von den 8 cm, taucht es ein.`,
    zh: `水为什么向上推？液体中的压强随深度增大。所以水向上压圆柱底面的力，比向下压顶面的力更大。这个差就是浮力。完全浸没的圆柱挂得多深，不会改变它：在更深处，上下两面的压强增加的量相同。

想象把圆柱换成同样形状的一块“水”。它会在水中静止悬浮。所以周围的水恰好托住了它的重力。这个力只取决于这块空间的形状，与里面的物质无关。因此体积相同的物体在同一种液体中受到的浮力相同——不管是铝、铁还是木头。

于是关键只在于：浮力比物体自身的重力大还是小。对完全浸没、体积相同的物体来说，这归结为密度的比较：

<ul><li>ρ<sub>物</sub> > ρ<sub>液</sub>：F<sub>A</sub> < G，物体**下沉**（水中的铝 2.7 g/cm³、铁 7.9 g/cm³）。</li><li>ρ<sub>物</sub> = ρ<sub>液</sub>：F<sub>A</sub> = G，物体**悬浮**。</li><li>ρ<sub>物</sub> < ρ<sub>液</sub>：F<sub>A</sub> > G，物体上浮，最后**漂浮**，例如密度 0.6 g/cm³ 的木头。</li></ul>

漂浮的物体只浸入到浮力和它的重力平衡为止。你的木块（60 g）排开 60 cm³ 的水，也就是它体积的 60 %——8 cm 高的圆柱正好浸入 4.8 cm。`,
    en: `Why does water push upwards? The pressure in a liquid grows with depth. So the water pushes up on the underside of the cylinder more strongly than it pushes down on the top. The difference is the buoyancy. How deep the fully submerged cylinder hangs does not change it: deeper down, the pressure at the top and at the bottom grows by the same amount.

Imagine replacing the cylinder with a piece of water of the same shape. It would hover calmly in the water. So the surrounding water carries exactly its weight. This force depends only on the shape of the space, not on the material in it. That is why every body of the same volume has the same buoyancy in the same liquid – aluminium, iron or wood.

What matters then is only whether the buoyancy is larger or smaller than the body's own weight. For a fully submerged body this comes down to comparing densities:

<ul><li>ρ<sub>body</sub> > ρ<sub>liquid</sub>: F<sub>A</sub> < G, the body **sinks** (aluminium 2.7 g/cm³, iron 7.9 g/cm³ in water).</li><li>ρ<sub>body</sub> = ρ<sub>liquid</sub>: F<sub>A</sub> = G, it **hovers**.</li><li>ρ<sub>body</sub> < ρ<sub>liquid</sub>: F<sub>A</sub> > G, it rises and **floats**, wood with 0.6 g/cm³ for example.</li></ul>

A floating body sinks in only until the buoyancy balances its weight. Your wood (60 g) displaces 60 cm³ of water, which is 60 % of its volume – and that is exactly how much of the 8 cm, namely 4.8 cm, is under water.`
  },
  formula: {
    intro: {
      de: 'Das Gesetz des Archimedes sagt: Der Auftrieb ist die Gewichtskraft der verdrängten Flüssigkeit. Ihre Masse ist Dichte mal Volumen, ihre Gewichtskraft Masse mal Ortsfaktor.',
      zh: '阿基米德原理说：浮力等于排开液体的重力。它的质量是密度乘体积，重力是质量乘 g。',
      en: 'Archimedes\' principle says: the buoyancy is the weight of the displaced liquid. Its mass is density times volume, its weight is mass times g.'
    },
    eq: 'F_A = ρ_Fl · V · g',
    read: {
      de: 'Auftriebskraft gleich Dichte der Flüssigkeit mal verdrängtes Volumen mal Ortsfaktor.',
      zh: '浮力等于液体密度乘以排开的体积再乘以 g。',
      en: 'buoyant force equals density of the liquid times displaced volume times g.'
    },
    symbols: [
      ['F_A', { de: 'Auftriebskraft in Newton (N)', zh: '浮力，单位牛顿（N）', en: 'buoyant force in newtons (N)' }],
      ['ρ_Fl', { de: 'Dichte der Flüssigkeit in kg/m³ (Wasser: 1000 kg/m³ = 1 g/cm³)', zh: '液体的密度，单位 kg/m³（水：1000 kg/m³ = 1 g/cm³）', en: 'density of the liquid in kg/m³ (water: 1000 kg/m³ = 1 g/cm³)' }],
      ['V', { de: 'verdrängtes Volumen in m³ (= eingetauchter Teil des Körpers)', zh: '排开的体积，单位 m³（= 物体浸入的部分）', en: 'displaced volume in m³ (= the part of the body under the surface)' }],
      ['g', { de: 'Ortsfaktor, hier 9,81 N/kg', zh: 'g，这里取 9.81 N/kg', en: 'gravitational field strength, here 9.81 N/kg' }]
    ],
    example: {
      de: `Aluminiumzylinder ganz in Wasser: V = 100 cm³ = 0,0001 m³. Dann ist F<sub>A</sub> = 1000 kg/m³ · 0,0001 m³ · 9,81 N/kg = **0,98 N** – wie gemessen.

In Salzwasser mit 1200 kg/m³: F<sub>A</sub> = 1200 kg/m³ · 0,0001 m³ · 9,81 N/kg = **1,18 N**.

Halb eingetaucht ist V = 50 cm³ = 0,00005 m³ und F<sub>A</sub> = **0,49 N**. Die Anzeige ist dann F = G − F<sub>A</sub> = 2,65 N − 0,49 N = 2,16 N.

Wichtig: Das Volumen muss in m³ eingesetzt werden, wenn die Dichte in kg/m³ steht.`,
      zh: `铝圆柱完全浸入水中：V = 100 cm³ = 0.0001 m³。于是 F<sub>A</sub> = 1000 kg/m³ · 0.0001 m³ · 9.81 N/kg = **0.98 N**——与测量值一致。

在密度 1200 kg/m³ 的盐水中：F<sub>A</sub> = 1200 kg/m³ · 0.0001 m³ · 9.81 N/kg = **1.18 N**。

浸入一半时 V = 50 cm³ = 0.00005 m³，F<sub>A</sub> = **0.49 N**。读数是 F = G − F<sub>A</sub> = 2.65 N − 0.49 N = 2.16 N。

注意：密度用 kg/m³ 时，体积必须代入 m³。`,
      en: `Aluminium cylinder fully in water: V = 100 cm³ = 0.0001 m³. Then F<sub>A</sub> = 1000 kg/m³ · 0.0001 m³ · 9.81 N/kg = **0.98 N** – as measured.

In salt water with 1200 kg/m³: F<sub>A</sub> = 1200 kg/m³ · 0.0001 m³ · 9.81 N/kg = **1.18 N**.

Half under water, V = 50 cm³ = 0.00005 m³ and F<sub>A</sub> = **0.49 N**. The reading is then F = G − F<sub>A</sub> = 2.65 N − 0.49 N = 2.16 N.

Important: put the volume in m³ when the density is in kg/m³.`
    },
    deeper: {
      de: 'Ein schwimmender Körper taucht so tief ein, dass ρ<sub>Fl</sub> · V<sub>eingetaucht</sub> = ρ<sub>K</sub> · V<sub>K</sub> gilt (die Gewichtskräfte kürzen sich um g). Der eingetauchte Bruchteil ist also V<sub>eingetaucht</sub> / V<sub>K</sub> = ρ<sub>K</sub> / ρ<sub>Fl</sub>. Beim Holz: 0,6 g/cm³ / 1 g/cm³ = 0,6.',
      zh: '漂浮的物体浸入的深度满足 ρ<sub>液</sub> · V<sub>浸</sub> = ρ<sub>物</sub> · V<sub>物</sub>（两边的 g 约掉）。浸入的比例就是 V<sub>浸</sub> / V<sub>物</sub> = ρ<sub>物</sub> / ρ<sub>液</sub>。木块：0.6 g/cm³ / 1 g/cm³ = 0.6。',
      en: 'A floating body sinks in until ρ<sub>liquid</sub> · V<sub>submerged</sub> = ρ<sub>body</sub> · V<sub>body</sub> (g cancels). So the submerged fraction is V<sub>submerged</sub> / V<sub>body</sub> = ρ<sub>body</sub> / ρ<sub>liquid</sub>. For the wood: 0.6 g/cm³ / 1 g/cm³ = 0.6.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Schwere Körper sinken, leichte schwimmen.“', zh: '“重的物体下沉，轻的物体漂浮。”', en: '"Heavy bodies sink, light ones float."' },
      fix: {
        de: 'Nicht die Gewichtskraft entscheidet, sondern die Dichte. Ein riesiges Schiff aus Stahl wiegt Tausende Tonnen und schwimmt, eine kleine Stahlschraube sinkt. Ein Körper schwimmt, wenn seine mittlere Dichte kleiner ist als die der Flüssigkeit.',
        zh: '起决定作用的不是重力，而是密度。一艘巨大的钢铁轮船重达几千吨却能漂浮，一颗小钢螺丝却会下沉。物体的平均密度比液体小，它才会漂浮。',
        en: 'It is not the weight that decides, but the density. A huge steel ship weighs thousands of tonnes and floats, a small steel screw sinks. A body floats if its average density is smaller than that of the liquid.'
      }
    },
    {
      claim: { de: '„Je tiefer ein Körper taucht, desto größer ist der Auftrieb.“', zh: '“物体浸得越深，浮力越大。”', en: '"The deeper a body goes, the greater the buoyancy."' },
      fix: {
        de: 'Nur solange er noch nicht ganz untergetaucht ist. Dann wächst das verdrängte Volumen. Ab d = 8 cm war der Zylinder ganz unter Wasser, und der Auftrieb blieb bei 0,98 N, auch bei d = 10 cm.',
        zh: '只有在物体还没有完全浸没时才是这样，那时排开的体积在增大。从 d = 8 cm 起圆柱完全在水下，浮力保持 0.98 N，d = 10 cm 时也一样。',
        en: 'Only as long as it is not yet completely under water, because then the displaced volume grows. From d = 8 cm the cylinder was fully under water and the buoyancy stayed at 0.98 N, also at d = 10 cm.'
      }
    },
    {
      claim: { de: '„Der Eisenzylinder hat mehr Auftrieb, weil er schwerer ist.“', zh: '“铁圆柱更重，所以浮力更大。”', en: '"The iron cylinder has more buoyancy because it is heavier."' },
      fix: {
        de: 'Der Auftrieb hängt vom verdrängten Volumen und von der Flüssigkeit ab, nicht vom Material. Beide Zylinder haben 100 cm³ und erfahren in Wasser 0,98 N. Der Eisenzylinder sinkt nur, weil seine Gewichtskraft viel größer ist als dieser Auftrieb.',
        zh: '浮力取决于排开的体积和液体，而不取决于材料。两个圆柱都是 100 cm³，在水中都受到 0.98 N 的浮力。铁圆柱下沉，只是因为它的重力比这个浮力大得多。',
        en: 'The buoyancy depends on the displaced volume and on the liquid, not on the material. Both cylinders have 100 cm³ and feel 0.98 N in water. The iron cylinder sinks only because its weight is much larger than this buoyancy.'
      }
    },
    {
      claim: { de: '„Der Kraftmesser zeigt 0 N, also wirkt keine Kraft mehr auf das Holz.“', zh: '“测力计读数为 0 N，所以木块不再受力。”', en: '"The balance shows 0 N, so no force acts on the wood any more."' },
      fix: {
        de: 'Es wirken zwei Kräfte: die Gewichtskraft 0,59 N nach unten und der Auftrieb 0,59 N nach oben. Sie heben sich auf, deshalb zieht der Faden nicht mehr.',
        zh: '木块受到两个力：向下的重力 0.59 N 和向上的浮力 0.59 N。它们互相抵消，所以细线不再受拉力。',
        en: 'Two forces act: the weight 0.59 N downwards and the buoyancy 0.59 N upwards. They cancel, so the thread no longer pulls.'
      }
    }
  ],
  life: {
    de: `**Schiffe:** Ein Stahlschiff ist hohl und verdrängt so viel Wasser, dass dessen Gewichtskraft so groß ist wie die des ganzen Schiffs mit Ladung. Deshalb liegt es tiefer im Wasser, wenn es beladen ist.

**U-Boote:** Sie fluten Tanks mit Wasser, um schwerer zu werden und zu sinken, und blasen sie mit Pressluft leer, um aufzusteigen. Im Schwebezustand ist ihre mittlere Dichte gleich der des Wassers.

**Totes Meer:** Das Wasser dort ist sehr salzig und dichter als Badewasser. Darum ist der Auftrieb größer, und man liegt oben.

**Schwimmen und Tauchen:** Der menschliche Körper hat ungefähr die Dichte von Wasser. Mit Luft in der Lunge schwimmt man leichter. Tauchern kann der Auftrieb ihres Körpers zum Problem werden, darum tragen sie Bleigürtel.

Wie man den Auftrieb eines kleinen Tauchers in der Flasche gezielt steuert, siehst du in der nächsten Lektion: **Der Flaschentaucher**.`,
    zh: `**轮船：** 钢铁轮船是空心的，排开的水的重力和整艘船连同货物的重力一样大。所以装了货的船在水中吃水更深。

**潜水艇：** 它向水舱里注水，变重而下沉；用压缩空气把水排出，就上浮。悬浮时它的平均密度与水相同。

**死海：** 那里的水很咸，密度比普通的水大。所以浮力更大，人可以躺在水面上。

**游泳和潜水：** 人体的密度和水差不多。肺里有空气时更容易浮起来。潜水员有时会被身体的浮力困扰，所以要带铅带。

怎样有目的地控制瓶中小潜水员的浮力，你会在下一课看到：**浮沉子**。`,
    en: `**Ships:** a steel ship is hollow and displaces so much water that its weight equals the weight of the whole ship with its cargo. That is why it sits lower in the water when loaded.

**Submarines:** they flood tanks with water to get heavier and sink, and blow them empty with compressed air to rise. When hovering, their average density equals that of water.

**Dead Sea:** the water there is very salty and denser than bathing water. So the buoyancy is larger and you lie on top.

**Swimming and diving:** the human body has about the density of water. With air in the lungs it is easier to float. Divers can have trouble with their body's buoyancy, so they wear weight belts.

How to control the buoyancy of a small diver in a bottle on purpose, you will see in the next lesson: **The Cartesian diver**.`
  },
  quiz: [
    {
      q: { de: 'Ein Körper mit 200 cm³ taucht ganz in Wasser (1 g/cm³; g = 10 N/kg). Wie groß ist sein Auftrieb?', zh: '一个 200 cm³ 的物体完全浸没在水中（1 g/cm³；g = 10 N/kg）。它受到的浮力是多少？', en: 'A body of 200 cm³ is completely under water (1 g/cm³; g = 10 N/kg). How large is its buoyancy?' },
      options: [
        { de: '2 N', zh: '2 N', en: '2 N' },
        { de: '20 N', zh: '20 N', en: '20 N' },
        { de: '0,2 N', zh: '0.2 N', en: '0.2 N' },
        { de: '200 N', zh: '200 N', en: '200 N' }
      ],
      answer: 0,
      explain: { de: '200 cm³ Wasser haben 200 g = 0,2 kg, also F<sub>A</sub> = 0,2 kg · 10 N/kg = 2 N. Die anderen Werte entstehen durch falsche Umrechnung von cm³ nach m³ oder kg.', zh: '200 cm³ 水的质量是 200 g = 0.2 kg，所以 F<sub>A</sub> = 0.2 kg · 10 N/kg = 2 N。其他数值来自把 cm³ 换算成 m³ 或 kg 时的错误。', en: '200 cm³ of water has 200 g = 0.2 kg, so F<sub>A</sub> = 0.2 kg · 10 N/kg = 2 N. The other values come from converting cm³ to m³ or kg wrongly.' }
    },
    {
      q: { de: 'Ein Körper mit ρ = 0,9 g/cm³ schwimmt ruhig in Wasser (1 g/cm³). Welcher Bruchteil seines Volumens liegt unter der Oberfläche?', zh: '一个密度为 0.9 g/cm³ 的物体静止地漂浮在水（1 g/cm³）中。它体积的多大部分在水面以下？', en: 'A body with ρ = 0.9 g/cm³ floats at rest in water (1 g/cm³). What fraction of its volume is below the surface?' },
      options: [
        { de: '90 %', zh: '90 %', en: '90 %' },
        { de: '10 %', zh: '10 %', en: '10 %' },
        { de: '100 %', zh: '100 %', en: '100 %' },
        { de: '50 %', zh: '50 %', en: '50 %' }
      ],
      answer: 0,
      explain: { de: 'Auftrieb = Gewichtskraft heißt ρ<sub>Fl</sub> · V<sub>eingetaucht</sub> = ρ<sub>K</sub> · V<sub>K</sub>. Der Bruchteil ist 0,9 / 1 = 90 %.', zh: '浮力 = 重力，即 ρ<sub>液</sub> · V<sub>浸</sub> = ρ<sub>物</sub> · V<sub>物</sub>。比例为 0.9 / 1 = 90 %。', en: 'Buoyancy = weight means ρ<sub>liquid</sub> · V<sub>submerged</sub> = ρ<sub>body</sub> · V<sub>body</sub>. The fraction is 0.9 / 1 = 90 %.' }
    },
    {
      q: { de: 'Ein Stein hängt ganz unter Wasser am Kraftmesser. Man senkt ihn 20 cm tiefer, ohne ihn aus dem Wasser zu holen und ohne den Boden des Gefäßes zu berühren. Wie ändert sich die Anzeige?', zh: '一块石头完全浸没在水中，挂在测力计上。把它再往下放 20 cm，既不离开水面也不碰到容器底。读数怎样变化？', en: 'A stone hangs fully under water on a spring balance. It is lowered by another 20 cm, without leaving the water or touching the bottom. How does the reading change?' },
      options: [
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Sie wird größer.', zh: '变大。', en: 'It gets larger.' }
      ],
      answer: 0,
      explain: { de: 'Der Stein ist schon ganz untergetaucht, also bleibt das verdrängte Volumen gleich. Damit bleibt der Auftrieb und mit ihm die Anzeige gleich (so wie bei d = 8 cm und d = 10 cm).', zh: '石头已完全浸没，排开的体积不变，所以浮力和读数都不变（就像 d = 8 cm 和 d = 10 cm 时那样）。', en: 'The stone is already fully under water, so the displaced volume stays the same. So the buoyancy and the reading stay the same (as at d = 8 cm and d = 10 cm).' }
    }
  ],
  ledger: [
    { v: 0.04, calc: () => Math.round((0.06 * 9.81 - 56.25 / 1000 * 9.81) * 100) / 100, note: 'wood reading at d = 4.5 cm' },
    { v: 1.86, calc: () => Math.round((2.7 * 100 / 1000 * 9.81 - 0.8 * 100 / 1000 * 9.81) * 100) / 100, note: 'reading in spirit' },
    { v: 5, calc: () => 0.5 * 10, note: 'wood: first slider step with reading 0 (cm)' },
    { v: 2.65, calc: () => 2.7 * 100 / 1000 * 9.81, note: 'weight of Al cylinder in N' },
    { v: 100, calc: () => 8 * 12.5, note: 'V in cm3 (8 cm x 12.5 cm2)' },
    { v: 2.16, calc: () => 2.7 * 100 / 1000 * 9.81 - 50 / 1000 * 9.81, note: 'reading at d = 4 cm' },
    { v: 1.67, calc: () => 2.7 * 100 / 1000 * 9.81 - 100 / 1000 * 9.81, note: 'reading fully under' },
    { v: 0.49, calc: () => 50 / 1000 * 9.81, note: 'buoyancy at d = 4 cm' },
    { v: 0.98, calc: () => 100 / 1000 * 9.81, note: 'buoyancy fully under in water' },
    { v: 7.75, calc: () => 7.9 * 100 / 1000 * 9.81, note: 'weight of Fe cylinder' },
    { v: 6.77, calc: () => 7.9 * 100 / 1000 * 9.81 - 100 / 1000 * 9.81, note: 'Fe reading under water' },
    { v: 1.18, calc: () => 1.2 * 100 / 1000 * 9.81, note: 'buoyancy in salt water' },
    { v: 0.59, calc: () => 0.6 * 100 / 1000 * 9.81, note: 'weight of wood' },
    { v: 4.8, calc: () => 60 / 12.5, note: 'depth at which wood floats in cm' },
    { v: 60, calc: () => 0.6 * 100, note: 'displaced volume of floating wood in cm3' },
    { v: 0.0001, calc: () => 100 / 1e6, note: '100 cm3 in m3' },
    { v: 0.00005, calc: () => 50 / 1e6, note: '50 cm3 in m3' },
    { v: 0.6, calc: () => 0.6 / 1, note: 'submerged fraction of wood' },
    { v: 2, calc: () => 0.2 * 10, note: 'quiz 1' },
    { v: 0.2, calc: () => 200 / 1000, note: 'quiz 1 mass in kg' },
    { v: 90, calc: () => 0.9 / 1 * 100, note: 'quiz 2 percent' },
    { v: 0.79, calc: () => 2.65 - Math.round((2.7 * 100 / 1000 * 9.81 - 0.8 * 100 / 1000 * 9.81) * 100) / 100, note: 'buoyancy in spirit from rounded readings' },
    { v: 1.2, calc: () => 1200 / 1000, note: 'salt water density g/cm3' },
    { v: 0.8, calc: () => 800 / 1000, note: 'spirit density g/cm3' },
    { v: 1000, calc: () => 1 * 1000, note: 'water density kg/m3' },
    { v: 1200, calc: () => 1.2 * 1000, note: 'salt water density kg/m3' },
    { v: 9.81, calc: () => 9.81, note: 'g' },
    { v: 50, calc: () => 0.5 * 100, note: 'half-immersed volume cm3' },
    { v: 200, calc: () => 2 * 100, note: 'quiz 1 volume cm3' },
    { v: 20, calc: () => 0.2 * 100, note: 'quiz 3 depth change cm' }
  ]
});
