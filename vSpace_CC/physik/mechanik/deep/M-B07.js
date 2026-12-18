/* M-B07 · Wissen: Die schiefe Ebene / 斜面 / The inclined plane */
Lab.deep({
  id: 'M-B07',
  lead: {
    de: 'Auf einer [[schiefe_ebene|schiefen Ebene]] musst du den Wagen nicht mit seiner ganzen [[gewichtskraft|Gewichtskraft]] hochziehen, sondern nur mit einem Teil davon: **F = G · h / l**. Dafür ist der Weg länger. Kraft sparst du, Arbeit nicht.',
    zh: '在[[schiefe_ebene]]上，你不必用小车的整个[[gewichtskraft]]去拉它，只需要其中的一部分：**F = G · h / l**。代价是路程变长。省的是力，不是功。',
    en: 'On an [[schiefe_ebene|inclined plane]] you do not have to pull the cart with its whole [[gewichtskraft|weight]], only with a part of it: **F = G · h / l**. In return the path is longer. You save force, not work.'
  },
  seen: {
    de: `Der Wagen (m = 200 g) hatte die Gewichtskraft G = 1,96 N. Der Weg von A nach B war immer l = 50 cm lang, B lag h = 25 cm höher als A. Der Kraftmesser zog parallel zum Brett, und der Wagen rollte fast ohne Reibung.

Auf dem ganzen Weg zeigte der Kraftmesser **0,98 N** – genau die Hälfte von G, denn h / l = 0,5. Danach hast du drei Höhen eingestellt und eingetragen. In der Messtabelle sieht das zum Beispiel so aus:

<table><tr><th>h</th><th>h / l</th><th>F</th><th>F / G</th></tr><tr><td>10 cm</td><td>0,20</td><td>0,39 N</td><td>0,20</td></tr><tr><td>25 cm</td><td>0,50</td><td>0,98 N</td><td>0,50</td></tr></table>

In jeder Zeile sind **h / l** und **F / G** gleich (im Versuch stehen sie als Zeilen untereinander).

Dann hast du m = 400 g aufgelegt (G = 3,92 N) und bei h = 10 cm gemessen: F = **0,78 N**, also doppelt so viel wie bei 200 g. Die letzten beiden Zeilen der Tabelle, **F · l** und **G · h**, waren immer gleich, bei h = 10 cm und 200 g zum Beispiel beide 19,6 N·cm.

Zum Schluss hast du **„Kraftzerlegung zeigen“** eingeschaltet. Bei h = 30 cm zeigte die Anzeige 1,18 N für die [[hangabtriebskraft|Hangabtriebskraft]] und 1,57 N für die [[normalkraft|Normalkraft]], bei h = 5 cm nur 0,20 N und 1,95 N.`,
    zh: `小车（m = 200 g）的重力是 G = 1.96 N。从 A 到 B 的路程始终是 l = 50 cm，B 比 A 高 h = 25 cm。测力计沿木板方向拉，小车几乎没有摩擦。

整个过程中测力计显示 **0.98 N**，正好是 G 的一半，因为 h / l = 0.5。接着你调了三个高度并做了记录。测量表格里大致是这样：

<table><tr><th>h</th><th>h / l</th><th>F</th><th>F / G</th></tr><tr><td>10 cm</td><td>0.20</td><td>0.39 N</td><td>0.20</td></tr><tr><td>25 cm</td><td>0.50</td><td>0.98 N</td><td>0.50</td></tr></table>

每一行里，**h / l** 和 **F / G** 都相等（实验里它们是上下两行）。

然后你加到 m = 400 g（G = 3.92 N），在 h = 10 cm 时测得 F = **0.78 N**，是 200 g 时的两倍。表格最后两行 **F · l** 和 **G · h** 总是相等，例如 h = 10 cm、200 g 时都是 19.6 N·cm。

最后你打开了**“显示力的分解”**。h = 30 cm 时，读数是：[[hangabtriebskraft|下滑分力]] 1.18 N，[[normalkraft|垂直分力]] 1.57 N；h = 5 cm 时只有 0.20 N 和 1.95 N。`,
    en: `The cart (m = 200 g) had the weight G = 1.96 N. The path from A to B was always l = 50 cm long, and B was h = 25 cm higher than A. The spring balance pulled parallel to the board, and the cart rolled almost without friction.

All the way the spring balance showed **0.98 N** – exactly half of G, because h / l = 0.5. Then you set three heights and recorded them. In the table it looks like this, for example:

<table><tr><th>h</th><th>h / l</th><th>F</th><th>F / G</th></tr><tr><td>10 cm</td><td>0.20</td><td>0.39 N</td><td>0.20</td></tr><tr><td>25 cm</td><td>0.50</td><td>0.98 N</td><td>0.50</td></tr></table>

In every row **h / l** and **F / G** are equal (in the experiment they are rows one above the other).

Then you put on m = 400 g (G = 3.92 N) and measured at h = 10 cm: F = **0.78 N**, twice as much as with 200 g. The last two rows of the table, **F · l** and **G · h**, were always equal, for example both 19.6 N·cm at h = 10 cm and 200 g.

Finally you switched on **"Show force components"**. At h = 30 cm the display showed 1.18 N for the [[hangabtriebskraft|downhill force]] and 1.57 N for the [[normalkraft|normal force]], at h = 5 cm only 0.20 N and 1.95 N.`
  },
  why: {
    de: `Die Gewichtskraft zeigt immer senkrecht nach unten. Auf der schiefen Ebene stützt das Brett den Wagen aber nur senkrecht zu seiner Oberfläche. Deshalb teilt man G in zwei Teile: einen **senkrecht zum Brett** (Normalkraft F<sub>N</sub>), den das Brett aufnimmt, und einen **parallel zum Brett** (Hangabtriebskraft F<sub>H</sub>), der den Wagen hinunterzieht. Nur gegen diesen zweiten Teil musst du ziehen.

Wie groß er ist, zeigt ein Dreieck: Das Dreieck aus Brett (l), Höhe (h) und Waagerechter hat dieselbe Form wie das Kräftedreieck aus G, F<sub>H</sub> und F<sub>N</sub>. Darum verhalten sich F<sub>H</sub> und G wie h und l.

Je steiler das Brett, desto größer wird F<sub>H</sub> und desto kleiner F<sub>N</sub>. Bei h = 30 cm ist das Brett um etwa 37° geneigt. Beim waagerechten Brett wäre F<sub>H</sub> null und F<sub>N</sub> = G.`,
    zh: `重力总是竖直向下。但在斜面上，木板只能垂直于自己的表面去支撑小车。所以我们把 G 分成两部分：一部分**垂直于木板**（垂直分力 F<sub>N</sub>），由木板承担；另一部分**平行于木板**（下滑分力 F<sub>H</sub>），它把小车往下拉。你只需要对抗第二部分。

它有多大，可以由一个三角形看出：木板（l）、高度（h）和水平线组成的三角形，与 G、F<sub>H</sub>、F<sub>N</sub> 组成的力三角形形状相同。所以 F<sub>H</sub> 与 G 的比等于 h 与 l 的比。

木板越陡，F<sub>H</sub> 越大，F<sub>N</sub> 越小。h = 30 cm 时，木板的倾角约为 37°。木板水平时，F<sub>H</sub> 为零，F<sub>N</sub> = G。`,
    en: `The weight always points straight down. On an inclined plane, however, the board supports the cart only perpendicular to its surface. So we split G into two parts: one **perpendicular to the board** (normal force F<sub>N</sub>), which the board takes up, and one **parallel to the board** (downhill force F<sub>H</sub>), which pulls the cart down. You only have to pull against this second part.

How large it is shows in a triangle: the triangle made of the board (l), the height (h) and the horizontal has the same shape as the force triangle made of G, F<sub>H</sub> and F<sub>N</sub>. So F<sub>H</sub> and G are in the same ratio as h and l.

The steeper the board, the larger F<sub>H</sub> and the smaller F<sub>N</sub>. At h = 30 cm the board is tilted by about 37°. With a level board F<sub>H</sub> would be zero and F<sub>N</sub> = G.`
  },
  formula: {
    intro: {
      de: 'Die Kraft verhält sich zum Gewicht wie die Höhe zur Länge der Ebene. Das gilt, wenn die Zugkraft parallel zur Ebene wirkt, der Wagen langsam (ohne Beschleunigung) hochgezogen wird und keine Reibung da ist.',
      zh: '力与重力之比等于斜面高度与长度之比。条件是拉力平行于斜面，小车被缓慢（不加速）拉上去，并且没有摩擦。',
      en: 'The force is to the weight as the height is to the length of the plane. This holds if the pull is parallel to the plane, the cart is pulled up slowly (without accelerating) and there is no friction.'
    },
    eq: 'F = G · h / l',
    read: {
      de: 'F gleich G mal h durch l. Umgestellt: F · l = G · h.',
      zh: 'F 等于 G 乘 h 除以 l。变形：F · l = G · h。',
      en: 'F equals G times h over l. Rearranged: F · l = G · h.'
    },
    symbols: [
      ['F', { de: 'Zugkraft parallel zur Ebene (= Hangabtriebskraft F<sub>H</sub>) in Newton (N)', zh: '平行于斜面的拉力（= 下滑分力 F<sub>H</sub>），单位牛顿（N）', en: 'pull parallel to the plane (= downhill force F<sub>H</sub>) in newtons (N)' }],
      ['G', { de: 'Gewichtskraft des Wagens in Newton (N)', zh: '小车的重力，单位牛顿（N）', en: 'weight of the cart in newtons (N)' }],
      ['h', { de: 'Höhe, die der Wagen gewinnt, in cm (oder m)', zh: '小车升高的高度，单位 cm（或 m）', en: 'height the cart gains, in cm (or m)' }],
      ['l', { de: 'Länge der Ebene (Weg) in cm (oder m) – in derselben Einheit wie h', zh: '斜面长度（路程），单位 cm（或 m），与 h 的单位相同', en: 'length of the plane (path) in cm (or m) – in the same unit as h' }]
    ],
    example: {
      de: `Mit den Zahlen aus dem Versuch: m = 400 g, G = 3,92 N, h = 10 cm, l = 50 cm.

F = 3,92 N · 10 cm / 50 cm = 3,92 N · 0,2 = **0,78 N**.

Bei der steilsten Ebene (h = 30 cm) und 200 g: F = 1,96 N · 30 cm / 50 cm = 1,96 N · 0,6 = **1,18 N**.`,
      zh: `用实验里的数据：m = 400 g，G = 3.92 N，h = 10 cm，l = 50 cm。

F = 3.92 N × 10 cm ÷ 50 cm = 3.92 N × 0.2 = **0.78 N**。

最陡的斜面（h = 30 cm）、200 g 时：F = 1.96 N × 30 cm ÷ 50 cm = 1.96 N × 0.6 = **1.18 N**。`,
      en: `With the numbers from the experiment: m = 400 g, G = 3.92 N, h = 10 cm, l = 50 cm.

F = 3.92 N · 10 cm / 50 cm = 3.92 N · 0.2 = **0.78 N**.

On the steepest plane (h = 30 cm) with 200 g: F = 1.96 N · 30 cm / 50 cm = 1.96 N · 0.6 = **1.18 N**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die schiefe Ebene spart Arbeit.“', zh: '“斜面能省功。”', en: '"The inclined plane saves work."' },
      fix: {
        de: 'Sie spart nur Kraft. Die kleinere Kraft wirkt auf dem längeren Weg, und F · l ist genau so groß wie G · h, die Arbeit beim senkrechten Heben.',
        zh: '它只省力。较小的力作用在较长的路程上，F · l 与竖直提升时的 G · h 恰好相等。',
        en: 'It saves only force. The smaller force acts over the longer path, and F · l is exactly as large as G · h, the work of lifting straight up.'
      }
    },
    {
      claim: { de: '„1,18 N + 1,57 N = 1,96 N, die Teilkräfte ergeben zusammen G.“', zh: '“1.18 N + 1.57 N = 1.96 N，分力加起来就是 G。”', en: '"1.18 N + 1.57 N = 1.96 N, the components add up to G."' },
      fix: {
        de: 'Die Teilkräfte zeigen in verschiedene Richtungen (senkrecht zueinander). Sie addieren sich als Pfeile, und 1,18 N + 1,57 N = 2,75 N ist größer als G.',
        zh: '两个分力方向不同（互相垂直），要按箭头相加。1.18 N + 1.57 N = 2.75 N，比 G 大。',
        en: 'The components point in different directions (perpendicular to each other). They add as arrows, and 1.18 N + 1.57 N = 2.75 N is larger than G.'
      }
    },
    {
      claim: { de: '„Die Normalkraft ist so groß wie die Gewichtskraft.“', zh: '“垂直分力等于重力。”', en: '"The normal force is as large as the weight."' },
      fix: {
        de: 'Nur auf dem waagerechten Tisch. Auf der geneigten Ebene trägt das Brett nur den Teil F<sub>N</sub> = 1,57 N von G = 1,96 N (bei h = 30 cm), je steiler, desto weniger.',
        zh: '只有在水平桌面上才成立。在倾斜的斜面上，木板只承担 G 的一部分：h = 30 cm 时 F<sub>N</sub> = 1.57 N，而 G = 1.96 N。越陡，承担得越少。',
        en: 'Only on a level table. On the tilted plane the board carries only a part of G: F<sub>N</sub> = 1.57 N of G = 1.96 N (at h = 30 cm), and the steeper it is, the less.'
      }
    }
  ],
  life: {
    de: `**Rampen und Serpentinen:** Rollstuhlrampen, Ladeklappen von Lastwagen und Bergstraßen mit Kehren sind schiefe Ebenen. Sie machen den Weg länger und die Steigung kleiner.

**Verkehrsschild:** „10 %“ heißt 10 m Höhe auf 100 m waagerechter Strecke.

Im Versuch wurde die Reibung vernachlässigt. In Wirklichkeit gibt es sie aber: Die nächste Lektion „Reibung“ zeigt, was sie ändert.`,
    zh: `**坡道与盘山路：** 轮椅坡道、货车的尾板和带弯道的山路都是斜面。它们把路变长、把坡度变小。

**交通标志：** “10 %”表示水平方向 100 m 升高 10 m。

实验里忽略了摩擦。现实中摩擦是存在的：下一课“摩擦力”会讲它带来什么变化。`,
    en: `**Ramps and hairpin roads:** wheelchair ramps, tail lifts of lorries and mountain roads with bends are inclined planes. They make the way longer and the gradient smaller.

**Road sign:** "10 %" means 10 m of height for 100 m of horizontal distance.

In the experiment friction was neglected. In reality it exists: the next lesson, "Friction", shows what it changes.`
  },
  quiz: [
    {
      q: { de: 'Ein Wagen mit G = 3,00 N wird ohne Reibung, mit der Kraft parallel zur Ebene, eine 60 cm lange Ebene hochgezogen. B liegt 15 cm höher als A. Welche Kraft ist nötig?', zh: '一辆 G = 3.00 N 的小车沿 60 cm 长的斜面被拉上去，不计摩擦，拉力平行于斜面。B 比 A 高 15 cm。需要多大的力？', en: 'A cart with G = 3.00 N is pulled up a 60 cm long plane without friction, the force parallel to the plane. B is 15 cm higher than A. What force is needed?' },
      options: [
        { de: '0,75 N', zh: '0.75 N', en: '0.75 N' },
        { de: '3,00 N', zh: '3.00 N', en: '3.00 N' },
        { de: '1,50 N', zh: '1.50 N', en: '1.50 N' },
        { de: '12 N', zh: '12 N', en: '12 N' }
      ],
      answer: 0,
      explain: { de: 'F = G · h / l = 3,00 N · 15 cm / 60 cm = 3,00 N · 0,25 = 0,75 N.', zh: 'F = G · h / l = 3.00 N × 15 cm ÷ 60 cm = 3.00 N × 0.25 = 0.75 N。', en: 'F = G · h / l = 3.00 N · 15 cm / 60 cm = 3.00 N · 0.25 = 0.75 N.' }
    },
    {
      q: { de: 'Ohne Reibung: Dieselbe Last wird einmal über eine kurze steile und einmal über eine lange flache Rampe auf dieselbe Höhe gebracht. Was gilt?', zh: '不计摩擦：同一重物分别沿一个短而陡、一个长而缓的斜板升到同样的高度。哪个说法正确？', en: 'Without friction: the same load is brought to the same height once over a short steep ramp and once over a long flat ramp. What is true?' },
      options: [
        { de: 'Die flache Rampe braucht die kleinere Kraft, aber den längeren Weg; F · l ist gleich.', zh: '缓的斜板需要的力更小，但路程更长；F · l 相同。', en: 'The flat ramp needs the smaller force but the longer path; F · l is the same.' },
        { de: 'Die flache Rampe braucht die kleinere Kraft und weniger Arbeit.', zh: '缓的斜板需要的力更小，做的功也更少。', en: 'The flat ramp needs the smaller force and less work.' },
        { de: 'Beide Rampen brauchen dieselbe Kraft.', zh: '两个斜板需要同样大的力。', en: 'Both ramps need the same force.' }
      ],
      answer: 0,
      explain: { de: 'F = G · h / l: Bei gleichem G und h ist F umso kleiner, je größer l ist. F · l = G · h bleibt gleich, die Arbeit also auch.', zh: 'F = G · h / l：G 和 h 相同时，l 越大，F 越小。F · l = G · h 不变，所以功也不变。', en: 'F = G · h / l: for the same G and h, the larger l is, the smaller F is. F · l = G · h stays the same, so the work does too.' }
    },
    {
      q: { de: 'Ein Wagen liegt auf einem Brett, das schrittweise steiler gestellt wird. Die Masse bleibt gleich. Was passiert mit F<sub>N</sub> und F<sub>H</sub>?', zh: '小车放在一块木板上，木板被逐步调陡，质量不变。F<sub>N</sub> 和 F<sub>H</sub> 怎样变化？', en: 'A cart lies on a board that is tilted steeper step by step. The mass stays the same. What happens to F<sub>N</sub> and F<sub>H</sub>?' },
      options: [
        { de: 'F<sub>N</sub> sinkt, F<sub>H</sub> steigt.', zh: 'F<sub>N</sub> 减小，F<sub>H</sub> 增大。', en: 'F<sub>N</sub> falls, F<sub>H</sub> rises.' },
        { de: 'F<sub>N</sub> steigt, F<sub>H</sub> sinkt.', zh: 'F<sub>N</sub> 增大，F<sub>H</sub> 减小。', en: 'F<sub>N</sub> rises, F<sub>H</sub> falls.' },
        { de: 'Beide steigen.', zh: '两者都增大。', en: 'Both rise.' }
      ],
      answer: 0,
      explain: { de: 'G bleibt gleich und wird nur anders aufgeteilt: Bei h = 5 cm war F<sub>N</sub> = 1,95 N und F<sub>H</sub> = 0,20 N, bei h = 30 cm F<sub>N</sub> = 1,57 N und F<sub>H</sub> = 1,18 N.', zh: 'G 不变，只是分解方式不同：h = 5 cm 时 F<sub>N</sub> = 1.95 N、F<sub>H</sub> = 0.20 N；h = 30 cm 时 F<sub>N</sub> = 1.57 N、F<sub>H</sub> = 1.18 N。', en: 'G stays the same and is only split differently: at h = 5 cm F<sub>N</sub> = 1.95 N and F<sub>H</sub> = 0.20 N, at h = 30 cm F<sub>N</sub> = 1.57 N and F<sub>H</sub> = 1.18 N.' }
    }
  ],
  ledger: [
    { v: 1.96, calc: () => 0.2 * 9.81, note: 'G at 200 g' },
    { v: 0.98, calc: () => 0.2 * 9.81 * 25 / 50, note: 'F at h = 25' },
    { v: 0.5, calc: () => 25 / 50, note: 'h/l at 25' },
    { v: 0.2, calc: () => 10 / 50, note: 'h/l at 10, F/G at 10' },
    { v: 0.39, calc: () => 0.2 * 9.81 * 10 / 50, note: 'F at h = 10, 200 g' },
    { v: 3.92, calc: () => 0.4 * 9.81, note: 'G at 400 g' },
    { v: 0.78, calc: () => 0.4 * 9.81 * 10 / 50, note: 'F at 400 g, h = 10' },
    { v: 19.6, calc: () => 0.2 * 9.81 * 10, note: 'G·h at 200 g, h = 10 (N·cm, = F·l)' },
    { v: 1.18, calc: () => 0.2 * 9.81 * 30 / 50, note: 'FH at h = 30' },
    { v: 1.57, calc: () => 0.2 * 9.81 * Math.sqrt(1 - 0.36), note: 'FN at h = 30' },
    { v: 0.2, calc: () => 0.2 * 9.81 * 5 / 50, note: 'FH at h = 5' },
    { v: 1.95, calc: () => 0.2 * 9.81 * Math.sqrt(1 - 0.01), note: 'FN at h = 5' },
    { v: 37, calc: () => Math.asin(0.6) * 180 / Math.PI, note: 'angle at h = 30 (deg)' },
    { v: 0.6, calc: () => 30 / 50, note: 'h/l at 30' },
    { v: 2.75, calc: () => 1.18 + 1.57, note: 'wrong sum of components' },
    { v: 0.25, calc: () => 15 / 60, note: 'quiz h/l' },
    { v: 0.75, calc: () => 3 * 15 / 60, note: 'quiz F' }
  ]
});
