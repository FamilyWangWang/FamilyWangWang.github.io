/* G-A03 · Wissen: Quader: Volumen und Oberfläche / 长方体：体积和表面积 / Cuboids: volume and surface area */
Lab.deep({
  id: 'G-A03',
  lead: {
    de: 'Das [[volumen]] sagt, wie viel Platz in einem Körper ist. Die [[oberflaeche]] sagt, wie groß seine „Haut“ ist. Beim [[quader]] kannst du beides ausrechnen.',
    zh: '[[volumen]]说的是一个立体里有多大的空间。[[oberflaeche]]说的是它的“外皮”有多大。对于[[quader]]，这两样都能算出来。',
    en: 'The [[volumen]] tells you how much room there is in a solid. The [[oberflaeche]] tells you how big its "skin" is. For a [[quader]] you can calculate both.'
  },
  seen: {
    de: `Auf dem Tisch stand ein leerer Glasquader: 4 cm lang, 3 cm breit, 2 cm hoch. Du hast ihn Schicht für Schicht mit [[einheitswuerfel]]n gefüllt. Eine Schicht hatte 12 Würfel. Nach 2 Schichten war er voll: 24 Würfel, also 24 cm³.

Dann hast du selbst einen Quader mit 36 cm³ gebaut.

Danach hast du den Quader 4 × 3 × 2 aufgeklappt. So entsteht sein [[netz]]: sechs Rechtecke, je zwei in derselben Farbe.

<table><tr><th>Flächen</th><th>eine Fläche</th><th>beide zusammen</th></tr><tr><td>Boden und Deckel</td><td>12 cm²</td><td>24 cm²</td></tr><tr><td>vorne und hinten</td><td>8 cm²</td><td>16 cm²</td></tr><tr><td>links und rechts</td><td>6 cm²</td><td>12 cm²</td></tr></table>

Zusammen sind das 52 cm². Der flache Quader 6 × 4 × 1 hat auch 24 cm³, aber 68 cm² Oberfläche.`,
    zh: `桌上放着一个空的玻璃长方体：长 4 cm，宽 3 cm，高 2 cm。你用[[einheitswuerfel]]一层一层地把它装满。一层有 12 个。放了 2 层就满了：24 个小正方体，也就是 24 cm³。

然后你自己搭了一个 36 cm³ 的长方体。

接着你把 4 × 3 × 2 的长方体展开。这样就得到它的[[netz]]：六个长方形，每两个颜色相同。

<table><tr><th>面</th><th>一个面</th><th>两个面合起来</th></tr><tr><td>底面和顶面</td><td>12 cm²</td><td>24 cm²</td></tr><tr><td>前面和后面</td><td>8 cm²</td><td>16 cm²</td></tr><tr><td>左面和右面</td><td>6 cm²</td><td>12 cm²</td></tr></table>

加起来是 52 cm²。扁平的 6 × 4 × 1 长方体体积也是 24 cm³，表面积却是 68 cm²。`,
    en: `An empty glass cuboid stood on the table: 4 cm long, 3 cm wide, 2 cm high. You filled it layer by layer with [[einheitswuerfel]]s. One layer had 12 cubes. After 2 layers it was full: 24 cubes, so 24 cm³.

Then you built a cuboid of 36 cm³ yourself.

After that you unfolded the cuboid 4 × 3 × 2. This gives its [[netz]]: six rectangles, two of each colour.

<table><tr><th>Faces</th><th>one face</th><th>both together</th></tr><tr><td>bottom and lid</td><td>12 cm²</td><td>24 cm²</td></tr><tr><td>front and back</td><td>8 cm²</td><td>16 cm²</td></tr><tr><td>left and right</td><td>6 cm²</td><td>12 cm²</td></tr></table>

Together that is 52 cm². The flat cuboid 6 × 4 × 1 also has 24 cm³, but 68 cm² of surface.`
  },
  why: {
    de: `**Warum malnehmen?** In einer Schicht liegen 3 Reihen mit je 4 Würfeln. Das sind 3 · 4 = 12 Würfel. Jede Schicht darüber sieht genau gleich aus. Du musst also nicht alle einzeln zählen.

**Warum sind gegenüberliegende Flächen gleich?** Alle Ecken eines Quaders sind rechtwinklig. Deshalb ist der Deckel genauso lang und breit wie der Boden. Bei den anderen Paaren ist es ebenso.

**Warum hat der flache Quader mehr Oberfläche?** Beide bestehen aus 24 Würfeln. Einzeln hätten diese zusammen 24 · 6 = 144 kleine Quadrate. Legst du zwei Würfel aneinander, verschwinden 2 Quadrate im Inneren. Im Quader 4 × 3 × 2 berühren sich Würfel an 46 Stellen: 144 − 2 · 46 = 52. Im flachen Quader gibt es nur 38 solche Stellen: 144 − 2 · 38 = 68. Weniger wird versteckt, also bleibt mehr außen. Das liegt an der flachen Form: Alle 24 Würfel liegen in einer Schicht. Jeder zeigt oben und unten nach außen.

Denk an Schokolade: Eine ganze Tafel hat weniger Außenfläche als alle ihre Stücke einzeln.`,
    zh: `**为什么用乘法？**一层里有 3 排，每排 4 个小正方体，就是 3 × 4 = 12 个。上面的每一层都完全一样。所以不用一个一个地数。

**为什么相对的面一样大？**长方体的角都是直角。所以顶面和底面一样长、一样宽。另外两对面也是这样。

**为什么扁平的长方体表面积更大？**两个长方体都由 24 个小正方体组成。如果把它们分开放，一共有 24 × 6 = 144 个小正方形。把两个小正方体靠在一起，就有 2 个正方形藏到里面去了。在 4 × 3 × 2 的长方体里，小正方体有 46 处互相贴着：144 − 2 × 46 = 52。扁平的长方体里只有 38 处：144 − 2 × 38 = 68。藏起来的少，露在外面的就多。原因在于它很扁：24 个小正方体都在同一层，每一个的上面和下面都露在外面。

想想巧克力：一整板的外表面，比掰开的所有小块加起来要小。`,
    en: `**Why multiply?** One layer has 3 rows of 4 cubes each. That is 3 · 4 = 12 cubes. Every layer above looks exactly the same. So you do not have to count them one by one.

**Why are opposite faces equal?** All corners of a cuboid are right angles. So the lid is just as long and as wide as the bottom. The same holds for the other pairs.

**Why does the flat cuboid have more surface?** Both are made of 24 cubes. Taken separately, these would have 24 · 6 = 144 small squares together. Put two cubes side by side and 2 squares disappear inside. In the cuboid 4 × 3 × 2 cubes touch in 46 places: 144 − 2 · 46 = 52. In the flat cuboid there are only 38 such places: 144 − 2 · 38 = 68. Less is hidden, so more stays outside. This comes from the flat shape: all 24 cubes lie in one layer. Each one shows its top and its bottom to the outside.

Think of chocolate: a whole bar has less outer surface than all its pieces taken separately.`
  },
  formula: {
    intro: {
      de: 'Nenne die Länge a, die Breite b und die Höhe c.',
      zh: '用 a 表示长，b 表示宽，c 表示高。',
      en: 'Call the length a, the width b and the height c.'
    },
    eq: { de: 'V = a · b · c    O = 2 · (a·b + a·c + b·c)', zh: 'V = a · b · c    O = 2 · (a·b + a·c + b·c)', en: 'V = a · b · c    S = 2 · (a·b + a·c + b·c)' },
    read: {
      de: 'Volumen gleich Länge mal Breite mal Höhe. Oberfläche gleich zweimal die Summe der drei verschiedenen Flächen.',
      zh: '体积等于长乘宽乘高。表面积等于三个不同面的面积之和的两倍。',
      en: 'Volume equals length times width times height. Surface area equals twice the sum of the three different faces.'
    },
    symbols: [
      ['a, b, c', { de: 'Länge, Breite, Höhe in cm', zh: '长、宽、高，单位 cm', en: 'length, width, height in cm' }],
      ['V', { de: 'Volumen in cm³ (Kubikzentimeter)', zh: '体积，单位 cm³（立方厘米）', en: 'volume in cm³ (cubic centimetres)' }],
      [{ de: 'O', zh: 'O', en: 'S' }, { de: 'Oberfläche in cm² (Quadratzentimeter)', zh: '表面积，单位 cm²（平方厘米）', en: 'surface area in cm² (square centimetres)' }]
    ],
    example: {
      de: `Für den Quader 4 × 3 × 2:

V = 4 cm · 3 cm · 2 cm = **24 cm³**

O = 2 · (12 + 8 + 6) cm² = **52 cm²**`,
      zh: `对于 4 × 3 × 2 的长方体：

V = 4 cm × 3 cm × 2 cm = **24 cm³**

O = 2 × (12 + 8 + 6) cm² = **52 cm²**`,
      en: `For the cuboid 4 × 3 × 2:

V = 4 cm · 3 cm · 2 cm = **24 cm³**

S = 2 · (12 + 8 + 6) cm² = **52 cm²**`
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Volumen ist Länge plus Breite plus Höhe.“', zh: '“体积就是长加宽加高。”', en: '"Volume is length plus width plus height."' },
      fix: {
        de: '4 + 3 + 2 = 9. Aber in den Quader passen 24 Würfel. Du zählst Reihen und Schichten, darum musst du malnehmen.',
        zh: '4 + 3 + 2 = 9。可是这个长方体里能放 24 个小正方体。数的是一排排、一层层，所以要用乘法。',
        en: '4 + 3 + 2 = 9. But 24 cubes fit into the cuboid. You are counting rows and layers, so you have to multiply.'
      }
    },
    {
      claim: { de: '„Gleiches Volumen, also auch gleiche Oberfläche.“', zh: '“体积相同，表面积也就相同。”', en: '"Same volume, so same surface area too."' },
      fix: {
        de: '4 × 3 × 2 und 6 × 4 × 1 haben beide 24 cm³. Die Oberflächen sind aber 52 cm² und 68 cm².',
        zh: '4 × 3 × 2 和 6 × 4 × 1 的体积都是 24 cm³，表面积却分别是 52 cm² 和 68 cm²。',
        en: '4 × 3 × 2 and 6 × 4 × 1 both have 24 cm³. But their surface areas are 52 cm² and 68 cm².'
      }
    },
    {
      claim: { de: '„Die Oberfläche besteht nur aus den drei Flächen, die ich sehe.“', zh: '“表面积只算我看得见的那三个面。”', en: '"The surface is just the three faces I can see."' },
      fix: {
        de: 'Ein Quader hat sechs Flächen. Hinten, unten und an einer Seite liegt je eine verdeckte Fläche. Darum steht in der Formel die 2.',
        zh: '长方体有六个面。后面、下面和另一侧还各有一个被挡住的面。所以公式里有个 2。',
        en: 'A cuboid has six faces. There is a hidden one at the back, one underneath and one on the other side. That is why the formula has the 2.'
      }
    }
  ],
  life: {
    de: `**Verpackungen:** Für eine Schachtel braucht man mindestens so viel Karton wie ihre Oberfläche, dazu kommen Klebelaschen. Beim Geschenkpapier rechnet man etwas für das Überlappen dazu.

**Tiere:** Wenn es kalt ist, rollen sich viele Tiere zusammen. So ist ihre Oberfläche kleiner, und sie verlieren weniger Wärme.

In der nächsten Lektion „Schrägbilder und Ansichten“ geht es darum, wie man Körper auf flaches Papier zeichnet.`,
    zh: `**包装：**做一个盒子，需要的纸板至少和它的表面积一样多，另外还要有粘贴用的边。用包装纸包礼物时，还要多算一点重叠的部分。

**动物：**天冷时，很多动物会蜷成一团。这样表面积变小，散失的热量就少。

下一课《斜二测画法和三视图》讲的是怎样把立体画在平面的纸上。`,
    en: `**Packaging:** a box needs at least as much cardboard as its surface area, plus flaps for gluing. With wrapping paper you add a bit for the overlap.

**Animals:** when it is cold, many animals curl up. Their surface is then smaller, and they lose less heat.

The next lesson, "Oblique drawings and views", is about how to draw solids on flat paper.`
  },
  quiz: [
    {
      q: { de: 'Ein Quader ist 5 cm lang, 2 cm breit und 4 cm hoch. Wie viele Würfel mit 1 cm Kantenlänge passen hinein?', zh: '一个长方体长 5 cm、宽 2 cm、高 4 cm。里面能放多少个棱长 1 cm 的小正方体？', en: 'A cuboid is 5 cm long, 2 cm wide and 4 cm high. How many cubes with 1 cm edges fit inside?' },
      options: [{ de: '40', zh: '40', en: '40' }, { de: '11', zh: '11', en: '11' }, { de: '76', zh: '76', en: '76' }],
      answer: 0,
      explain: { de: 'Eine Schicht hat 5 · 2 = 10 Würfel, und es gibt 4 Schichten: 40 Würfel.', zh: '一层有 5 × 2 = 10 个，一共 4 层：40 个。', en: 'One layer has 5 · 2 = 10 cubes, and there are 4 layers: 40 cubes.' }
    },
    {
      q: { de: 'Wie groß ist die Oberfläche eines Quaders, der 3 cm lang, 2 cm breit und 1 cm hoch ist?', zh: '一个长 3 cm、宽 2 cm、高 1 cm 的长方体，表面积是多少？', en: 'What is the surface area of a cuboid 3 cm long, 2 cm wide and 1 cm high?' },
      options: [{ de: '22 cm²', zh: '22 cm²', en: '22 cm²' }, { de: '11 cm²', zh: '11 cm²', en: '11 cm²' }, { de: '6 cm²', zh: '6 cm²', en: '6 cm²' }],
      answer: 0,
      explain: { de: 'Die drei verschiedenen Flächen sind 6, 3 und 2 cm² groß. Jede gibt es zweimal: 2 · 11 = 22 cm².', zh: '三个不同的面分别是 6、3 和 2 cm²。每种有两个：2 × 11 = 22 cm²。', en: 'The three different faces are 6, 3 and 2 cm². There are two of each: 2 · 11 = 22 cm².' }
    },
    {
      q: { de: 'Du klebst zwei Würfel mit 1 cm Kantenlänge an einer ganzen Fläche zusammen. Wie groß ist die Oberfläche des neuen Körpers?', zh: '把两个棱长 1 cm 的小正方体的一个面完全对齐粘在一起。新立体的表面积是多少？', en: 'You glue two cubes with 1 cm edges together along a whole face. What is the surface area of the new solid?' },
      options: [{ de: '10 cm²', zh: '10 cm²', en: '10 cm²' }, { de: '12 cm²', zh: '12 cm²', en: '12 cm²' }, { de: '11 cm²', zh: '11 cm²', en: '11 cm²' }],
      answer: 0,
      explain: { de: 'Einzeln sind es 2 · 6 = 12 cm². An der Klebestelle verschwinden 2 Flächen zu je 1 cm²: 12 − 2 = 10 cm².', zh: '分开时是 2 × 6 = 12 cm²。粘合处有 2 个 1 cm² 的面被藏起来：12 − 2 = 10 cm²。', en: 'Separately that is 2 · 6 = 12 cm². At the glued spot 2 faces of 1 cm² each disappear: 12 − 2 = 10 cm².' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 4 * 3, note: 'cubes per layer / bottom area' },
    { v: 24, calc: () => 4 * 3 * 2, note: 'volume 4x3x2' },
    { v: 36, calc: () => 6 * 3 * 2, note: 'volume asked in task' },
    { v: 8, calc: () => 4 * 2, note: 'front face' },
    { v: 6, calc: () => 3 * 2, note: 'side face / faces of a cube' },
    { v: 16, calc: () => 2 * 4 * 2, note: 'front + back' },
    { v: 52, calc: () => 2 * (12 + 8 + 6), note: 'surface 4x3x2' },
    { v: 68, calc: () => 2 * (6 * 4 + 6 * 1 + 4 * 1), note: 'surface 6x4x1' },
    { v: 144, calc: () => 24 * 6, note: 'faces of 24 single cubes' },
    { v: 46, calc: () => 3 * 3 * 2 + 4 * 2 * 2 + 4 * 3 * 1, note: 'contacts in 4x3x2' },
    { v: 38, calc: () => 5 * 4 * 1 + 6 * 3 * 1, note: 'contacts in 6x4x1' },
    { v: 9, calc: () => 4 + 3 + 2, note: 'sum of edges (mistake)' },
    { v: 40, calc: () => 5 * 2 * 4, note: 'quiz 1' },
    { v: 11, calc: () => 5 + 2 + 4, note: 'quiz 1 distractor / quiz 2 half surface' },
    { v: 76, calc: () => 2 * (5 * 2 + 5 * 4 + 2 * 4), note: 'quiz 1 distractor' },
    { v: 10, calc: () => 5 * 2, note: 'quiz 1 layer / quiz 3 answer' },
    { v: 22, calc: () => 2 * (3 * 2 + 3 * 1 + 2 * 1), note: 'quiz 2' }
  ]
});
