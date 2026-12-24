/* F-B02 · Wissen: Proportional und antiproportional / 正比例与反比例 / Proportional and inversely proportional */
Lab.deep({
  id: 'F-B02',
  lead: {
    de: 'Wie hoch Wasser in einem quaderförmigen Gefäß steht, hängt von zwei Dingen ab: von der Wassermenge und von der [[grundflaeche|Grundfläche]]. Bei gleicher Grundfläche ist die Höhe [[proportional]] zur Wassermenge, bei gleicher Wassermenge ist sie [[antiproportional]] zur Grundfläche.',
    zh: '长方体容器里的水有多高，取决于两件事：水量和[[grundflaeche]]。底面积一定时，高度与水量[[proportional]]；水量一定时，高度与底面积[[antiproportional]]。',
    en: 'How high water stands in a box-shaped container depends on two things: the amount of water and the [[grundflaeche|base area]]. For a fixed base area the height is [[proportional]] to the amount; for a fixed amount it is [[antiproportional]] to the base area.'
  },
  seen: {
    de: `Zuerst hattest du ein Aquarium mit 20 cm × 10 cm = 200 cm² Grundfläche. **1 L** Wasser sind 1000 cm³, sie stehen 1000 : 200 = **5 cm** hoch. Dann hast du mit dem Regler „Wassermenge“ 2 L und 4 L eingefüllt: 10 cm und 20 cm. Der Punkt im Diagramm lief auf einer geraden Linie durch den Nullpunkt.

Danach blieb die Wassermenge bei **2 L**, und du hast die Grundfläche verändert. Erst hast du geschätzt, wie hoch das Wasser bei 400 cm² steht, dann hast du es geprüft. Deine Werte:

<table><tr><th>Versuch</th><th>fest</th><th>verändert</th><th>Höhe h</th></tr><tr><td rowspan="3">Wasser nachfüllen</td><td rowspan="3">A = 200 cm²</td><td>V = 1 L</td><td>5 cm</td></tr><tr><td>V = 2 L</td><td>10 cm</td></tr><tr><td>V = 4 L</td><td>20 cm</td></tr><tr><td rowspan="3">Gefäß wechseln</td><td rowspan="3">V = 2 L</td><td>A = 100 cm²</td><td>20 cm</td></tr><tr><td>A = 200 cm²</td><td>10 cm</td></tr><tr><td>A = 400 cm²</td><td>5 cm</td></tr></table>

Beim zweiten Versuch ist das Diagramm keine Gerade, sondern eine gebogene Kurve: die [[hyperbel|Hyperbel]].`,
    zh: `一开始是一个底面积 20 cm × 10 cm = 200 cm² 的鱼缸。**1 L** 水是 1000 cm³，水深 1000 ÷ 200 = **5 cm**。然后你用“水量”滑块加到 2 L 和 4 L：水深 10 cm 和 20 cm。图上的点沿着一条过原点的直线移动。

接着水量保持 **2 L**，你改变底面积。先猜底面积为 400 cm² 时水有多高，再验证。你得到的数值：

<table><tr><th>实验</th><th>不变</th><th>改变</th><th>高度 h</th></tr><tr><td rowspan="3">加水</td><td rowspan="3">A = 200 cm²</td><td>V = 1 L</td><td>5 cm</td></tr><tr><td>V = 2 L</td><td>10 cm</td></tr><tr><td>V = 4 L</td><td>20 cm</td></tr><tr><td rowspan="3">换容器</td><td rowspan="3">V = 2 L</td><td>A = 100 cm²</td><td>20 cm</td></tr><tr><td>A = 200 cm²</td><td>10 cm</td></tr><tr><td>A = 400 cm²</td><td>5 cm</td></tr></table>

第二个实验的图像不是直线，而是一条弯曲的线：[[hyperbel]]。`,
    en: `First you had an aquarium with a base of 20 cm × 10 cm = 200 cm². **1 L** of water is 1000 cm³, and it stands 1000 ÷ 200 = **5 cm** high. Then you used the slider "Amount of water" to fill in 2 L and 4 L: 10 cm and 20 cm. The point in the diagram moved along a straight line through the origin.

After that the amount stayed at **2 L** and you changed the base area. First you guessed how high the water stands at 400 cm², then you checked it. Your values:

<table><tr><th>Experiment</th><th>fixed</th><th>changed</th><th>height h</th></tr><tr><td rowspan="3">Add water</td><td rowspan="3">A = 200 cm²</td><td>V = 1 L</td><td>5 cm</td></tr><tr><td>V = 2 L</td><td>10 cm</td></tr><tr><td>V = 4 L</td><td>20 cm</td></tr><tr><td rowspan="3">Change container</td><td rowspan="3">V = 2 L</td><td>A = 100 cm²</td><td>20 cm</td></tr><tr><td>A = 200 cm²</td><td>10 cm</td></tr><tr><td>A = 400 cm²</td><td>5 cm</td></tr></table>

In the second experiment the diagram is not a straight line but a bent curve: the [[hyperbel|hyperbola]].`
  },
  why: {
    de: `Alles folgt aus einer Regel für Quader: **[[volumen|Volumen]] = Grundfläche · Höhe**, kurz V = A · h.

**Warum proportional?** Die Wände stehen senkrecht, das Gefäß ist also überall gleich breit. Jeder Liter bildet eine gleich dicke Schicht, im Aquarium 5 cm. Zwei Liter sind zwei Schichten übereinander, vier Liter sind vier Schichten. Doppelte Menge heißt darum doppelte Höhe. Ohne Wasser ist die Höhe 0, deshalb beginnt die Gerade im Nullpunkt.

**Warum antiproportional?** Stell dir zwei gleiche Aquarien direkt nebeneinander vor: Im linken stehen 2 L Wasser 10 cm hoch, das rechte ist leer. Nimm die Trennwand weg. Die Grundfläche ist jetzt doppelt so groß, das Wasser verteilt sich auf beide Hälften und steht nur noch 5 cm hoch. Die Wassermenge ändert sich dabei nicht: Das Produkt A · h bleibt 2000 cm³.

**Warum berührt die Kurve die Achsen nie?** A · h soll 2000 cm³ ergeben. Wäre h = 0 oder A = 0, so wäre das Produkt 0. Auch bei riesiger Grundfläche bleibt also eine (sehr kleine) Höhe übrig.`,
    zh: `一切都来自长方体的一条规则：**[[volumen]] = 底面积 · 高**，简写为 V = A · h。

**为什么是正比例？** 容器壁是竖直的，所以容器处处一样宽。每一升水形成同样厚的一层，在这个鱼缸里是 5 cm。两升就是叠起来的两层，四升就是四层。所以水量加倍，高度就加倍。没有水时高度是 0，所以直线从原点出发。

**为什么是反比例？** 想象两个一样的鱼缸紧挨着并排放着：左边装有 2 L 水，水深 10 cm，右边是空的。抽掉中间的隔板，底面积就变成原来的两倍，水分到两半，深度只剩 5 cm。水量并没有变：乘积 A · h 仍是 2000 cm³。

**为什么曲线永远碰不到坐标轴？** A · h 必须等于 2000 cm³。如果 h = 0 或 A = 0，乘积就是 0 了。所以即使底面积非常大，水仍然有（很小的）高度。`,
    en: `Everything follows from one rule for boxes: **[[volumen|volume]] = base area · height**, in short V = A · h.

**Why proportional?** The walls are vertical, so the container is equally wide everywhere. Each litre forms a layer of the same thickness, 5 cm in the aquarium. Two litres are two layers on top of each other, four litres are four layers. So double the amount means double the height. With no water the height is 0, so the line starts at the origin.

**Why inversely proportional?** Picture two equal aquariums right next to each other: the left one holds 2 L of water, 10 cm high, the right one is empty. Take the wall between them away. The base area is now twice as large, the water spreads over both halves and stands only 5 cm high. The amount of water does not change: the product A · h stays 2000 cm³.

**Why does the curve never touch the axes?** A · h has to give 2000 cm³. If h or A were 0, the product would be 0. So even with a huge base area a (very small) height remains.`
  },
  formula: {
    intro: {
      de: 'Aus V = A · h bekommst du die Höhe. Daneben stehen die beiden allgemeinen Erkennungsregeln für Wertepaare x und y.',
      zh: '由 V = A · h 可以求出高度。旁边是判断 x、y 两个量关系的两条通用规则。',
      en: 'From V = A · h you get the height. Next to it are the two general tests for pairs of values x and y.'
    },
    eq: { de: 'h = V : A    y : x = k    x · y = p', zh: 'h = V ÷ A    y ÷ x = k    x · y = p', en: 'h = V ÷ A    y ÷ x = k    x · y = p' },
    read: {
      de: 'Höhe gleich Volumen durch Grundfläche. Proportional: Der Quotient y : x ist immer k. Antiproportional: Das Produkt x · y ist immer p.',
      zh: '高等于体积除以底面积。正比例：商 y ÷ x 总是 k。反比例：乘积 x · y 总是 p。',
      en: 'Height equals volume divided by base area. Proportional: the quotient y ÷ x is always k. Inversely proportional: the product x · y is always p.'
    },
    symbols: [
      ['h', { de: 'Höhe des Wassers in cm', zh: '水的高度，单位 cm', en: 'height of the water in cm' }],
      ['V', { de: 'Wassermenge (Volumen) in cm³; 1 L = 1000 cm³', zh: '水量（体积），单位 cm³；1 L = 1000 cm³', en: 'amount of water (volume) in cm³; 1 L = 1000 cm³' }],
      ['A', { de: 'Grundfläche in cm²', zh: '底面积，单位 cm²', en: 'base area in cm²' }],
      ['x, y', { de: 'zwei zusammengehörige Werte, z. B. V und h oder A und h', zh: '两个相对应的量值，如 V 和 h，或 A 和 h', en: 'two values that belong together, e.g. V and h, or A and h' }],
      ['k, p', { de: 'feste Zahlen (mit Einheit), die sich beim Versuch nicht ändern', zh: '实验中保持不变的数（带单位）', en: 'fixed numbers (with units) that do not change during the experiment' }]
    ],
    example: {
      de: `**Wasser nachfüllen:** h : V = 10 cm : 2 L = 20 cm : 4 L = **5 cm pro Liter**.

**Gefäß wechseln:** A · h = 100 cm² · 20 cm = 400 cm² · 5 cm = **2000 cm³**, also 2 L.

Rückwärts: Bei welcher Grundfläche stehen 2 L genau 20 cm hoch? A = 2000 cm³ : 20 cm = **100 cm²**.`,
      zh: `**加水：** h ÷ V = 10 cm ÷ 2 L = 20 cm ÷ 4 L = **每升 5 cm**。

**换容器：** A · h = 100 cm² · 20 cm = 400 cm² · 5 cm = **2000 cm³**，也就是 2 L。

反过来求：底面积多大时，2 L 水正好高 20 cm？A = 2000 cm³ ÷ 20 cm = **100 cm²**。`,
      en: `**Add water:** h ÷ V = 10 cm ÷ 2 L = 20 cm ÷ 4 L = **5 cm per litre**.

**Change container:** A · h = 100 cm² · 20 cm = 400 cm² · 5 cm = **2000 cm³**, which is 2 L.

Backwards: for which base area do 2 L stand exactly 20 cm high? A = 2000 cm³ ÷ 20 cm = **100 cm²**.`
    },
    deeper: {
      de: 'Allgemein gilt: Wird x mit 3 multipliziert, so wird y bei proportionaler Zuordnung auch mit 3 multipliziert, denn y = k · x. Bei antiproportionaler Zuordnung wird y durch 3 geteilt, denn y = p : x. Beispiel: 100 cm² ergeben 20 cm, also ergeben 300 cm² nur 20 cm : 3, etwa 6,7 cm.',
      zh: '一般规律：x 乘以 3 时，正比例中的 y 也乘以 3，因为 y = k · x；反比例中的 y 则除以 3，因为 y = p ÷ x。例如：100 cm² 时高 20 cm，所以 300 cm² 时只有 20 cm ÷ 3，约 6.7 cm。',
      en: 'In general: if x is multiplied by 3, then y is also multiplied by 3 for a proportional relation, because y = k · x. For an inversely proportional one y is divided by 3, because y = p ÷ x. Example: 100 cm² gives 20 cm, so 300 cm² gives only 20 cm ÷ 3, about 6.7 cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je mehr, desto mehr – also ist es proportional.“', zh: '“一个越大另一个也越大，所以就是正比例。”', en: '"The more, the more – so it is proportional."' },
      fix: {
        de: 'Das reicht nicht. Zum doppelten Wert muss genau der doppelte gehören. Stehen schon 3 cm Wasser im Aquarium und du gießt 1 L dazu, sind es 8 cm; mit 2 L sind es 13 cm, nicht 16 cm. Mehr Wasser gibt mehr Höhe, aber nicht proportional zur nachgegossenen Menge.',
        zh: '这还不够。一个量变为两倍时，另一个量必须正好也变为两倍。如果鱼缸里原来就有 3 cm 深的水，再倒 1 L 就是 8 cm，倒 2 L 是 13 cm，而不是 16 cm。水越多水越深，但高度与后倒的水量不成正比。',
        en: 'That is not enough. Twice the one value must give exactly twice the other. If 3 cm of water are already in the aquarium and you add 1 L, you get 8 cm; with 2 L you get 13 cm, not 16 cm. More water means more height, but not proportional to the amount you added.'
      }
    },
    {
      claim: { de: '„Je mehr, desto weniger – also ist es antiproportional.“', zh: '“一个越大另一个越小，所以就是反比例。”', en: '"The more, the less – so it is inversely proportional."' },
      fix: {
        de: 'Auch das reicht nicht. Entscheidend ist, dass das Produkt gleich bleibt. Eine 20 cm lange Kerze, die jede Stunde 2 cm kürzer wird, hat nach 2 Stunden 16 cm, nach 4 Stunden 12 cm. Die Produkte 32 und 48 sind verschieden.',
        zh: '这也不够。关键是乘积保持不变。一根 20 cm 长的蜡烛每小时缩短 2 cm，2 小时后剩 16 cm，4 小时后剩 12 cm。乘积 32 和 48 并不相同。',
        en: 'That is not enough either. What counts is that the product stays the same. A 20 cm candle that gets 2 cm shorter every hour is 16 cm long after 2 hours and 12 cm after 4 hours. The products 32 and 48 differ.'
      }
    },
    {
      claim: { de: '„Doppelte Grundfläche, also doppelte Höhe.“', zh: '“底面积加倍，高度也加倍。”', en: '"Double the base area, so double the height."' },
      fix: {
        de: 'Die Wassermenge bleibt gleich. Auf der größeren Fläche verteilt sie sich breiter, das Wasser steht **halb** so hoch: 5 cm bei 400 cm² statt 10 cm bei 200 cm².',
        zh: '水量没有变。在更大的底面上水摊得更开，高度只有**一半**：200 cm² 时是 10 cm，400 cm² 时是 5 cm。',
        en: 'The amount of water stays the same. On the larger area it spreads out more and stands **half** as high: 5 cm at 400 cm² instead of 10 cm at 200 cm².'
      }
    }
  ],
  life: {
    de: `**Messbecher:** Bei einem Messbecher mit senkrechten Wänden haben die Striche für jeweils 100 mL den gleichen Abstand, weil die Höhe proportional zur Menge ist. Wird der Becher nach oben weiter, rücken die Striche oben enger zusammen.

**Regenmesser:** Fällt 1 L Regen auf 1 m² ebenen Boden und läuft nichts ab, steht das Wasser dort 1 mm hoch. Darum gibt der Wetterbericht Regen in Millimetern an.

**Unterwegs:** Bei gleichem Tempo ist der Weg proportional zur Zeit. Bei fester Strecke sind Tempo und Fahrzeit antiproportional.

In der nächsten Lektion, „Die Kerze brennt ab: lineare Funktionen“, untersuchst du Geraden, die nicht durch den Nullpunkt gehen müssen.`,
    zh: `**量杯：** 在直壁量杯上，每 100 mL 的刻度线间距相等，因为高度与水量成正比。如果杯子越往上越宽，上面的刻度线就靠得更近。

**雨量计：** 1 L 雨水落在 1 m² 的平地上，如果水不流走，就会积 1 mm 深。所以天气预报用毫米表示降雨量。

**出行：** 速度不变时，路程与时间成正比。路程一定时，速度与行驶时间成反比。

在下一课“蜡烛燃烧：一次函数”中，你会研究不一定经过原点的直线。`,
    en: `**Measuring jug:** on a jug with vertical walls the marks for every 100 mL are equally spaced, because the height is proportional to the amount. If the jug gets wider towards the top, the marks move closer together up there.

**Rain gauge:** if 1 L of rain falls on 1 m² of level ground and none runs off, the water stands 1 mm high there. That is why weather reports give rain in millimetres.

**On the road:** at a constant speed the distance is proportional to the time. For a fixed distance, speed and travel time are inversely proportional.

In the next lesson, "The burning candle: linear functions", you will study straight lines that need not pass through the origin.`
  },
  quiz: [
    {
      q: { de: 'In das Aquarium (Grundfläche 200 cm², hoch genug) werden 3 L Wasser gegossen. Es war vorher leer. Wie hoch steht das Wasser?', zh: '向原来空着的鱼缸（底面积 200 cm²，缸足够高）里倒入 3 L 水。水有多高？', en: 'You pour 3 L of water into the empty aquarium (base area 200 cm², tall enough). How high does the water stand?' },
      options: [
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '8 cm', zh: '8 cm', en: '8 cm' },
        { de: '60 cm', zh: '60 cm', en: '60 cm' }
      ],
      answer: 0,
      explain: { de: 'Jeder Liter gibt 5 cm, also 3 · 5 cm = 15 cm. Oder: 3000 cm³ : 200 cm² = 15 cm.', zh: '每升对应 5 cm，所以 3 · 5 cm = 15 cm。或者：3000 cm³ ÷ 200 cm² = 15 cm。', en: 'Each litre gives 5 cm, so 3 · 5 cm = 15 cm. Or: 3000 cm³ ÷ 200 cm² = 15 cm.' }
    },
    {
      q: { de: '2 L Wasser stehen in einem quaderförmigen Gefäß mit 250 cm² Grundfläche. Wie hoch stehen sie?', zh: '2 L 水装在底面积 250 cm² 的长方体容器里。水有多高？', en: '2 L of water are in a box-shaped container with a base area of 250 cm². How high do they stand?' },
      options: [
        { de: '8 cm', zh: '8 cm', en: '8 cm' },
        { de: '12,5 cm', zh: '12.5 cm', en: '12.5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' }
      ],
      answer: 0,
      explain: { de: 'h = 2000 cm³ : 250 cm² = 8 cm. Probe: 250 cm² · 8 cm = 2000 cm³.', zh: 'h = 2000 cm³ ÷ 250 cm² = 8 cm。验算：250 cm² · 8 cm = 2000 cm³。', en: 'h = 2000 cm³ ÷ 250 cm² = 8 cm. Check: 250 cm² · 8 cm = 2000 cm³.' }
    },
    {
      q: { de: 'Welche Zuordnung ist antiproportional?', zh: '下面哪种关系是反比例？', en: 'Which relation is inversely proportional?' },
      options: [
        { de: 'Anzahl der Kinder → Stücke pro Kind, wenn 24 Kekse gerecht und ganz verteilt werden', zh: '孩子人数 → 每人分到的块数（24 块饼干整块平均分完）', en: 'Number of children → biscuits per child, when 24 whole biscuits are shared out equally' },
        { de: 'Brenndauer → Restlänge einer Kerze, die gleichmäßig abbrennt', zh: '燃烧时间 → 均匀燃烧的蜡烛剩下的长度', en: 'Burning time → remaining length of a candle burning at a steady rate' },
        { de: 'Anzahl der Brötchen → Preis, wenn jedes gleich viel kostet', zh: '面包个数 → 价钱（每个价格相同）', en: 'Number of bread rolls → price, when each costs the same' }
      ],
      answer: 0,
      explain: { de: 'Bei den Keksen ist Kinder · Stücke pro Kind immer 24. Die Kerze nimmt gleichmäßig ab, ihr Produkt bleibt nicht gleich. Der Brötchenpreis ist proportional.', zh: '分饼干时，人数 · 每人块数总是 24。蜡烛均匀变短，乘积并不保持不变。面包价钱是正比例。', en: 'For the biscuits, children · biscuits per child is always 24. The candle shrinks steadily, its product does not stay the same. The price of the rolls is proportional.' }
    }
  ],
  ledger: [
    { v: 200, calc: () => 20 * 10, note: 'base area of aquarium in cm²' },
    { v: 5, calc: () => 1000 / 200, note: 'h at 1 L; also cm per litre' },
    { v: 10, calc: () => 2000 / 200, note: 'h at 2 L / A = 200' },
    { v: 20, calc: () => 4000 / 200, note: 'h at 4 L' },
    { v: 20, calc: () => 2000 / 100, note: 'h at A = 100' },
    { v: 5, calc: () => 2000 / 400, note: 'h at A = 400' },
    { v: 2000, calc: () => 100 * 20, note: 'A · h in cm³' },
    { v: 100, calc: () => 2000 / 20, note: 'base for h = 20 cm' },
    { v: 6.7, calc: () => 20 / 3, note: 'h at 300 cm² (≈)', approx: true },
    { v: 8, calc: () => 3 + 1000 / 200, note: 'preexisting 3 cm plus 1 L' },
    { v: 13, calc: () => 3 + 2000 / 200, note: 'preexisting 3 cm plus 2 L' },
    { v: 16, calc: () => 2 * 8, note: 'wrong doubling' },
    { v: 16, calc: () => 20 - 2 * 2, note: 'candle after 2 h' },
    { v: 12, calc: () => 20 - 2 * 4, note: 'candle after 4 h' },
    { v: 32, calc: () => 2 * 16, note: 'candle product 1' },
    { v: 48, calc: () => 4 * 12, note: 'candle product 2' },
    { v: 1, calc: () => 1000000 / 1000000, note: '1 L = 10^6 mm³ on 10^6 mm² gives 1 mm' },
    { v: 15, calc: () => 3000 / 200, note: 'quiz 1' },
    { v: 8, calc: () => 2000 / 250, note: 'quiz 2' }
  ]
});
