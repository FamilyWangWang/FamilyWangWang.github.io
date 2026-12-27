/* M-B08 · Wissen: Reibung / 摩擦力 / Friction */
Lab.deep({
  id: 'M-B08',
  lead: {
    de: 'Reibung entsteht, wenn sich zwei Oberflächen berühren und aufeinander verschoben werden sollen. Die [[reibungskraft]] wirkt immer **gegen das Rutschen** der beiden Flächen aneinander. Auf waagerechter Unterlage gilt für die Gleitreibung trockener, fester Flächen: **F<sub>R</sub> = μ · F<sub>N</sub>** – sie hängt vom Andruck und von den Oberflächen ab, nicht von der Größe der Auflagefläche.',
    zh: '两个相互接触的表面要相对滑动时，就会产生摩擦。[[reibungskraft]]总是**阻碍**两个表面之间的相对滑动。在水平面上，干燥、坚硬的表面之间的滑动摩擦力满足 **F<sub>R</sub> = μ · F<sub>N</sub>**——它取决于压力和接触面的材料，而与接触面积的大小无关。',
    en: 'Friction arises when two surfaces touch and are supposed to slide over each other. The [[reibungskraft]] always acts **against the sliding** of the two surfaces over each other. On a level surface the sliding friction between dry, solid surfaces obeys **F<sub>R</sub> = μ · F<sub>N</sub>** – it depends on the pressing force and on the surfaces, not on the size of the contact area.'
  },
  seen: {
    de: `Ein Holzklotz (200 g) lag auf einem Holzbrett. Seine Gewichtskraft beträgt G = 1,96 N; sie drückt ihn auf das Brett, also ist F<sub>N</sub> = 1,96 N. Du hast ihn mit dem Kraftmesser langsam nach rechts gezogen. Die Anzeige stieg bis **0,98 N**, und der Klotz bewegte sich keinen Millimeter: Die [[haftreibung]] hielt gegen. Dann riss er los, und die Anzeige fiel auf **0,69 N**. Das ist die [[gleitreibung]].

Danach hast du Größen verändert und jedes Mal gemessen. So könnte deine Tabelle aussehen (Holz auf Holz):

<table><tr><th>Zusatzmassen</th><th>F<sub>N</sub></th><th>Haftreibung (max.)</th><th>Gleitreibung</th><th>F<sub>Gl</sub> / F<sub>N</sub></th></tr><tr><td>0</td><td>1,96 N</td><td>0,98 N</td><td>0,69 N</td><td>0,35</td></tr><tr><td>1 (je 200 g)</td><td>3,92 N</td><td>1,96 N</td><td>1,37 N</td><td>0,35</td></tr><tr><td>2 (je 200 g)</td><td>5,89 N</td><td>2,94 N</td><td>2,06 N</td><td>0,35</td></tr></table>

Hochkant, also auf der kleinen Fläche (40 cm² statt 60 cm²), zeigte der Kraftmesser beim Gleiten wieder 0,69 N. Auf anderen Unterlagen gleitete der Klotz mit 1,28 N (Schmirgelpapier) und 0,39 N (glatter Kunststoff). Auf Rundstäben genügten etwa 0,04 N.`,
    zh: `一个木块（200 g）放在木板上。它的重力是 G = 1.96 N，压在木板上，所以 F<sub>N</sub> = 1.96 N。你用测力计慢慢地向右拉。读数上升到 **0.98 N**，木块一动不动：[[haftreibung]]在抵抗。然后它突然开始滑动，读数降到 **0.69 N**。这就是[[gleitreibung]]。

接着你改变了几个条件，每次都测量。你的表格大概是这样的（木头在木头上）：

<table><tr><th>加放的砝码</th><th>F<sub>N</sub></th><th>最大静摩擦力</th><th>滑动摩擦力</th><th>F<sub>Gl</sub> / F<sub>N</sub></th></tr><tr><td>0</td><td>1.96 N</td><td>0.98 N</td><td>0.69 N</td><td>0.35</td></tr><tr><td>1 个（每个 200 g）</td><td>3.92 N</td><td>1.96 N</td><td>1.37 N</td><td>0.35</td></tr><tr><td>2 个（每个 200 g）</td><td>5.89 N</td><td>2.94 N</td><td>2.06 N</td><td>0.35</td></tr></table>

侧立，也就是用小面着地（40 cm²，而不是 60 cm²）时，滑动时测力计的读数仍是 0.69 N。在别的接触面上，滑动摩擦力在砂纸上是 1.28 N，在光滑塑料板上是 0.39 N。垫上圆棍后，只需要大约 0.04 N。`,
    en: `A wooden block (200 g) lay on a wooden board. Its weight is G = 1.96 N; it presses the block onto the board, so F<sub>N</sub> = 1.96 N. You pulled it slowly to the right with the spring balance. The reading rose to **0.98 N**, and the block did not move at all: [[haftreibung]] held it back. Then it broke loose and the reading dropped to **0.69 N**. That is the [[gleitreibung]].

Then you changed conditions and measured each time. Your table could look like this (wood on wood):

<table><tr><th>Extra weights</th><th>F<sub>N</sub></th><th>Static friction (max.)</th><th>Sliding friction</th><th>F<sub>Gl</sub> / F<sub>N</sub></th></tr><tr><td>0</td><td>1.96 N</td><td>0.98 N</td><td>0.69 N</td><td>0.35</td></tr><tr><td>1 (200 g each)</td><td>3.92 N</td><td>1.96 N</td><td>1.37 N</td><td>0.35</td></tr><tr><td>2 (200 g each)</td><td>5.89 N</td><td>2.94 N</td><td>2.06 N</td><td>0.35</td></tr></table>

On its side, on the small face (40 cm² instead of 60 cm²), the spring balance again showed 0.69 N while sliding. On other surfaces the sliding friction was 1.28 N (sandpaper) and 0.39 N (smooth plastic). On round rods about 0.04 N was enough.`
  },
  why: {
    de: `Unter dem Mikroskop ist jede Oberfläche rau, auch ein glattes Brett. Die kleinen Spitzen und Mulden der beiden Flächen haken ineinander. Wer den Klotz schieben will, muss diese Verhakungen lösen oder abscheren.

**Warum steigt die Anzeige, ohne dass sich etwas bewegt?** Solange der Klotz ruht, ist die Summe der Kräfte null. Die Haftreibung ist genau so groß wie deine Zugkraft und zeigt in die Gegenrichtung. Sie passt sich an – bis zu einem Höchstwert, hier 0,98 N. Zieht man stärker, rutscht der Klotz los.

**Warum ist Gleiten leichter?** Nach dem einfachen Bild haben die Spitzen beim Gleiten kaum Zeit, sich ineinander zu verhaken. Beim gleichmäßigen Gleiten ist die Zugkraft genauso groß wie die Gleitreibung, und die ist hier kleiner als der Höchstwert der Haftreibung: 0,69 N gegen 0,98 N.

**Warum zählt die Fläche nicht?** Drückt der Klotz stärker auf die Unterlage, pressen sich die Spitzen fester ineinander, und die Reibung wächst – deshalb ist sie zur Normalkraft proportional: doppelte Last, doppelte Reibung. Steht der Klotz auf der kleinen Fläche, verteilt sich dasselbe Gewicht auf weniger Fläche: Jeder Quadratzentimeter drückt stärker, aber es berühren sich weniger. Das gleicht sich bei trockenen, harten Flächen wie hier in guter Näherung aus.`,
    zh: `在显微镜下，每个表面都是粗糙的，光滑的木板也一样。两个表面上的小凸起和小凹坑互相“咬住”。想推动木块，就得把这些咬合处分开或剪断。

**为什么读数在上升而木块却没动？** 木块静止时，受力的合力为零。静摩擦力和你的拉力恰好一样大，方向相反。它会自动调整——直到一个最大值，这里是 0.98 N。再用力拉，木块就滑动起来。

**为什么滑动时更省力？** 按这个简单的图像，表面在滑动时，凸起几乎来不及互相咬合。匀速滑动时，拉力和滑动摩擦力一样大，而它比最大静摩擦力小：0.69 N 对 0.98 N。

**为什么接触面积不起作用？** 木块压得越紧，凸起咬得越深，摩擦力就越大——所以它与压力成正比：压力加倍，摩擦力加倍。木块用小面着地时，同样的重量分摊在更小的面积上：每平方厘米压得更紧，但接触的平方厘米数更少。对干燥、坚硬的表面（如这里）来说，两者在很好的近似下互相抵消。`,
    en: `Under a microscope every surface is rough, even a smooth board. The tiny peaks and dips of the two surfaces catch in each other. To push the block you have to free or shear off these links.

**Why does the reading rise although nothing moves?** While the block is at rest, the forces add up to zero. Static friction is exactly as large as your pull and points the opposite way. It adapts – up to a maximum, here 0.98 N. Pull harder and the block breaks loose.

**Why is sliding easier?** In this simple picture, the peaks hardly have time to catch while the surfaces slide. During steady sliding the pull equals the sliding friction, and that is smaller than the maximum static friction: 0.69 N against 0.98 N.

**Why does the area not matter?** The harder the block presses on the surface, the tighter the peaks are pressed together and the larger the friction – that is why it is proportional to the normal force: double the load, double the friction. On the small face the same weight is spread over less area: each square centimetre presses harder, but fewer touch. For dry, hard surfaces like these, this cancels to a good approximation.`
  },
  formula: {
    intro: {
      de: 'Aus der Tabelle: Beim Verdoppeln von F<sub>N</sub> verdoppelt sich die Gleitreibung, beim Verdreifachen verdreifacht sie sich. Der Quotient aus beiden bleibt gleich. Diesen festen Faktor nennt man [[reibungszahl]] μ.',
      zh: '从表格看：F<sub>N</sub> 加倍，滑动摩擦力也加倍；变成三倍，摩擦力也变成三倍。两者的比值保持不变。这个固定的因数叫[[reibungszahl]] μ。',
      en: 'From the table: when F<sub>N</sub> doubles, the sliding friction doubles; when it triples, so does the friction. Their quotient stays the same. This fixed factor is the [[reibungszahl]] μ.'
    },
    eq: 'F_R = μ · F_N',
    read: {
      de: 'Reibungskraft gleich Reibungszahl mal Normalkraft. Umgestellt: μ = F<sub>R</sub> / F<sub>N</sub>.',
      zh: '摩擦力等于摩擦因数乘以压力。变形：μ = F<sub>R</sub> / F<sub>N</sub>。',
      en: 'friction force equals friction coefficient times normal force. Rearranged: μ = F<sub>R</sub> / F<sub>N</sub>.'
    },
    symbols: [
      ['F_R', { de: 'Reibungskraft in Newton (N)', zh: '摩擦力，单位牛顿（N）', en: 'friction force in newtons (N)' }],
      ['μ', { de: 'Reibungszahl, ohne Einheit; hängt von beiden Oberflächen ab und ist für Haften, Gleiten und Rollen verschieden', zh: '摩擦因数，没有单位；取决于两个接触面，静摩擦、滑动摩擦和滚动摩擦各不相同', en: 'friction coefficient, no unit; depends on both surfaces and differs for static, sliding and rolling friction' }],
      ['F_N', { de: 'Normalkraft in Newton (N): die Kraft, mit der der Körper senkrecht auf die Unterlage drückt; auf waagerechter Unterlage ist sie gleich der Gewichtskraft', zh: '压力（法向力），单位牛顿（N）：物体垂直压在接触面上的力；在水平面上等于重力', en: 'normal force in newtons (N): the force with which the body presses perpendicular on the surface; on a level surface it equals the weight' }]
    ],
    example: {
      de: `Holz auf Holz, ohne Zusatzmasse: μ = 0,69 N / 1,96 N ≈ **0,35**.

Mit einer Zusatzmasse ist F<sub>N</sub> = 3,92 N. Die Vorhersage: F<sub>R</sub> = 0,35 · 3,92 N ≈ **1,37 N** – genau das zeigt die Tabelle. Mit zwei Zusatzmassen: F<sub>R</sub> = 0,35 · 5,89 N ≈ **2,06 N**.

Auf Schmirgelpapier ist F<sub>Gl</sub> = 1,28 N, also μ = 1,28 N / 1,96 N ≈ **0,65**; auf Kunststoff 0,39 N / 1,96 N ≈ **0,20**.`,
      zh: `木头在木头上，没有加砝码：μ = 0.69 N / 1.96 N ≈ **0.35**。

加一个砝码时 F<sub>N</sub> = 3.92 N。预测：F<sub>R</sub> = 0.35 · 3.92 N ≈ **1.37 N**——表格里正是这个数。加两个砝码：F<sub>R</sub> = 0.35 · 5.89 N ≈ **2.06 N**。

在砂纸上 F<sub>Gl</sub> = 1.28 N，所以 μ = 1.28 N / 1.96 N ≈ **0.65**；在塑料板上 0.39 N / 1.96 N ≈ **0.20**。`,
      en: `Wood on wood, no extra weight: μ = 0.69 N / 1.96 N ≈ **0.35**.

With one extra weight F<sub>N</sub> = 3.92 N. Prediction: F<sub>R</sub> = 0.35 · 3.92 N ≈ **1.37 N** – exactly what the table shows. With two extra weights: F<sub>R</sub> = 0.35 · 5.89 N ≈ **2.06 N**.

On sandpaper F<sub>Gl</sub> = 1.28 N, so μ = 1.28 N / 1.96 N ≈ **0.65**; on plastic 0.39 N / 1.96 N ≈ **0.20**.`
    },
    deeper: {
      de: 'Auch die Haftreibung hat so einen Höchstwert: F<sub>H,max</sub> = μ<sub>H</sub> · F<sub>N</sub>. Für Holz auf Holz ist μ<sub>H</sub> = 0,98 N / 1,96 N = 0,50 – größer als μ = 0,35 beim Gleiten. Die Formel liefert nur den Höchstwert. Wird weniger stark gezogen, ist die Haftreibung kleiner (genau gleich der Zugkraft).',
      zh: '静摩擦力也有这样一个最大值：F<sub>H,max</sub> = μ<sub>H</sub> · F<sub>N</sub>。木头在木头上 μ<sub>H</sub> = 0.98 N / 1.96 N = 0.50，比滑动时的 μ = 0.35 大。这个公式只给出最大值。拉得没那么用力时，静摩擦力就更小（恰好等于拉力）。',
      en: 'Static friction has such a maximum too: F<sub>H,max</sub> = μ<sub>H</sub> · F<sub>N</sub>. For wood on wood μ<sub>H</sub> = 0.98 N / 1.96 N = 0.50 – larger than μ = 0.35 for sliding. The formula gives only the maximum. If you pull less hard, static friction is smaller (exactly equal to the pull).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein breiter Klotz hat mehr Reibung als ein schmaler.“', zh: '“宽的木块比窄的摩擦力大。”', en: '"A wide block has more friction than a narrow one."' },
      fix: {
        de: 'In deinem Versuch war es beide Male 0,69 N. Die Fläche ist größer, aber der Druck pro Quadratzentimeter kleiner – das hebt sich auf. Entscheidend sind F<sub>N</sub> und die Oberflächen.',
        zh: '你的实验里两次都是 0.69 N。面积更大，但每平方厘米上的压力更小——两者抵消。起决定作用的是 F<sub>N</sub> 和接触面的材料。',
        en: 'In your experiment it was 0.69 N both times. The area is larger, but the pressure per square centimetre is smaller – the two cancel. What counts are F<sub>N</sub> and the surfaces.'
      }
    },
    {
      claim: { de: '„Die Haftreibung ist immer 0,98 N.“', zh: '“静摩擦力总是 0.98 N。”', en: '"Static friction is always 0.98 N."' },
      fix: {
        de: '0,98 N ist nur der **Höchstwert**. Ziehst du mit 0,5 N und der Klotz bleibt liegen, ist die Haftreibung genau 0,5 N. Sie passt sich der Zugkraft an, bis der Höchstwert erreicht ist.',
        zh: '0.98 N 只是**最大值**。如果你用 0.5 N 拉而木块不动，静摩擦力就恰好是 0.5 N。它随拉力而变化，直到达到最大值。',
        en: '0.98 N is only the **maximum**. If you pull with 0.5 N and the block stays put, static friction is exactly 0.5 N. It adapts to the pull until the maximum is reached.'
      }
    },
    {
      claim: { de: '„Reibung gibt es nur, wenn sich etwas bewegt.“', zh: '“只有物体在运动时才有摩擦。”', en: '"Friction exists only when something moves."' },
      fix: {
        de: 'Die Haftreibung wirkt gerade bei Ruhe: Sie verhindert das Losrutschen. Ohne sie würde der Klotz schon bei der kleinsten Zugkraft losgleiten.',
        zh: '静摩擦恰恰在静止时起作用：它阻止物体开始滑动。没有它，再小的拉力也能让木块滑动起来。',
        en: 'Static friction acts precisely at rest: it prevents the block from starting to slide. Without it the block would slide at the slightest pull.'
      }
    }
  ],
  life: {
    de: `**Auto und Fahrrad:** Beim Anfahren und Bremsen wirkt zwischen Reifen und Straße Haftreibung, solange der Reifen nicht rutscht. Der Gummi sorgt für eine große Reibungszahl, das Profil leitet Wasser ab; auf nassem Laub oder Eis ist μ viel kleiner, und der Bremsweg wird länger.

**Reibung verkleinern:** Kugellager und Rollen ersetzen Gleiten durch Rollen. Öl und Fett trennen die Flächen.

Als Nächstes lernst du, was passiert, wenn eine Kraft auf eine kleine oder große Fläche wirkt: den **Druck**.`,
    zh: `**汽车和自行车：** 起步和刹车时，只要轮胎没有打滑，轮胎和路面之间就是静摩擦。橡胶使摩擦因数很大，花纹则把水排开；在湿树叶或冰上 μ 小得多，刹车距离就变长。

**减小摩擦：** 滚珠轴承和滚轮用滚动代替滑动。机油和润滑脂把两个表面隔开。

下一课你会学到：当力作用在小面积或大面积上会发生什么——**压强**。`,
    en: `**Cars and bicycles:** when starting and braking, static friction acts between tyre and road as long as the tyre does not skid. The rubber gives a large coefficient and the tread channels water away; on wet leaves or ice μ is much smaller and the braking distance grows.

**Reducing friction:** ball bearings and rollers replace sliding with rolling. Oil and grease separate the surfaces.

Next you learn what happens when a force acts on a small or a large area: **pressure**.`
  },
  quiz: [
    {
      q: { de: 'Ein Klotz drückt mit F<sub>N</sub> = 20 N auf einen waagerechten Tisch. Für Gleiten gilt auf diesem Tisch μ = 0,4. Wie groß ist die Gleitreibung?', zh: '一个木块以 F<sub>N</sub> = 20 N 压在水平桌面上。在这张桌子上滑动时 μ = 0.4。滑动摩擦力有多大？', en: 'A block presses on a level table with F<sub>N</sub> = 20 N. For sliding on this table μ = 0.4. How large is the sliding friction?' },
      options: [
        { de: '8 N', zh: '8 N', en: '8 N' },
        { de: '50 N', zh: '50 N', en: '50 N' },
        { de: '20,4 N', zh: '20.4 N', en: '20.4 N' },
        { de: '0,02 N', zh: '0.02 N', en: '0.02 N' }
      ],
      answer: 0,
      explain: { de: 'F<sub>R</sub> = μ · F<sub>N</sub> = 0,4 · 20 N = 8 N. 50 N entsteht, wenn man statt zu multiplizieren durch μ teilt.', zh: 'F<sub>R</sub> = μ · F<sub>N</sub> = 0.4 · 20 N = 8 N。50 N 是把乘以 μ 错成了除以 μ。', en: 'F<sub>R</sub> = μ · F<sub>N</sub> = 0.4 · 20 N = 8 N. 50 N comes from dividing by μ instead of multiplying.' }
    },
    {
      q: { de: 'Der Holzklotz (200 g) liegt auf dem Holzbrett. Die Haftreibung kann höchstens 0,98 N erreichen. Du ziehst waagerecht mit 0,5 N, und der Klotz bleibt in Ruhe. Wie groß ist die Haftreibung?', zh: '200 g 的木块放在木板上，最大静摩擦力最多为 0.98 N。你用 0.5 N 水平拉，木块保持静止。静摩擦力有多大？', en: 'The wooden block (200 g) lies on the wooden board. Static friction can reach at most 0.98 N. You pull horizontally with 0.5 N and the block stays at rest. How large is the static friction?' },
      options: [
        { de: '0,5 N', zh: '0.5 N', en: '0.5 N' },
        { de: '0,98 N', zh: '0.98 N', en: '0.98 N' },
        { de: '0,69 N', zh: '0.69 N', en: '0.69 N' },
        { de: '0 N', zh: '0 N', en: '0 N' }
      ],
      answer: 0,
      explain: { de: 'Der Klotz ruht, also sind die Kräfte im Gleichgewicht: Die Haftreibung ist genauso groß wie die Zugkraft, 0,5 N. Sie liegt unter dem Höchstwert von 0,98 N.', zh: '木块静止，所以受力平衡：静摩擦力与拉力一样大，即 0.5 N。它小于最大值 0.98 N。', en: 'The block is at rest, so the forces balance: static friction equals the pull, 0.5 N. It is below the maximum of 0.98 N.' }
    },
    {
      q: { de: 'Derselbe Klotz wird auf demselben Brett waagerecht und gleichmäßig gezogen, einmal gleitend, einmal auf Rundstäben. Was zeigt der Kraftmesser?', zh: '同一个木块在同一块木板上被水平匀速拉动，一次滑动、一次垫着圆棍。测力计读数怎样？', en: 'The same block is pulled horizontally and steadily on the same board, once sliding and once on round rods. What does the spring balance show?' },
      options: [
        { de: 'Auf den Rundstäben deutlich weniger: 0,04 N statt 0,69 N.', zh: '垫圆棍时小得多：0.04 N，而不是 0.69 N。', en: 'On the rods much less: 0.04 N instead of 0.69 N.' },
        { de: 'Auf den Rundstäben mehr, weil sich die Stäbe drehen müssen.', zh: '垫圆棍时更大，因为圆棍要转动。', en: 'On the rods more, because the rods have to turn.' },
        { de: 'Beide Male gleich viel.', zh: '两次一样大。', en: 'The same both times.' }
      ],
      answer: 0,
      explain: { de: 'Rollreibung ist viel kleiner als Gleitreibung. Darum ersetzt man in Lagern das Gleiten durch Rollen.', zh: '滚动摩擦比滑动摩擦小得多。所以在轴承里用滚动代替滑动。', en: 'Rolling friction is much smaller than sliding friction. That is why bearings replace sliding with rolling.' }
    }
  ],
  ledger: [
    { v: 1.96, calc: () => 0.2 * 9.81, note: 'G of 200 g block in N = F_N' },
    { v: 0.98, calc: () => 0.5 * 0.2 * 9.81, note: 'max static friction wood' },
    { v: 0.69, calc: () => 0.35 * 0.2 * 9.81, note: 'sliding friction wood' },
    { v: 0.35, calc: () => 0.35, note: 'mu sliding wood' },
    { v: 3.92, calc: () => 0.4 * 9.81, note: 'F_N with 1 extra weight' },
    { v: 5.89, calc: () => 0.6 * 9.81, note: 'F_N with 2 extra weights' },
    { v: 2.94, calc: () => 0.5 * 0.6 * 9.81, note: 'static max with 2 weights' },
    { v: 1.37, calc: () => 0.35 * 0.4 * 9.81, note: 'sliding friction with 1 weight' },
    { v: 2.06, calc: () => 0.35 * 0.6 * 9.81, note: 'sliding friction with 2 weights' },
    { v: 1.28, calc: () => 0.65 * 0.2 * 9.81, note: 'sliding friction sandpaper' },
    { v: 0.39, calc: () => 0.2 * 0.2 * 9.81, note: 'sliding friction plastic' },
    { v: 0.04, calc: () => 0.02 * 0.2 * 9.81, note: 'rolling friction on rods' },
    { v: 0.65, calc: () => 1.28 / 1.96, approx: true, note: 'mu sandpaper from table values' },
    { v: 0.2, calc: () => 0.39 / 1.96, approx: true, note: 'mu plastic from table values' },
    { v: 0.5, calc: () => 0.98 / 1.96, note: 'mu static wood' },
    { v: 60, calc: () => 10 * 6, note: 'large face cm2 (10 cm x 6 cm)' },
    { v: 40, calc: () => 10 * 4, note: 'small face cm2 (10 cm x 4 cm)' },
    { v: 8, calc: () => 0.4 * 20, note: 'quiz 1' },
    { v: 50, calc: () => 20 / 0.4, note: 'quiz 1 wrong option' },
    { v: 20.4, calc: () => 20 + 0.4, note: 'quiz 1 wrong option' },
    { v: 0.02, calc: () => 0.4 / 20, note: 'quiz 1 wrong option' }
  ]
});
