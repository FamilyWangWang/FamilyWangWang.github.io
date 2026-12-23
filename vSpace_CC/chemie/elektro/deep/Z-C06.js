/* Z-C06 · Wissen: Verkupfern: Galvanisieren / 镀铜：电镀 / Copper plating: electroplating */
Lab.deep({
  id: 'Z-C06',
  lead: {
    de: 'Beim [[galvanisieren|Galvanisieren]] legt elektrischer Strom eine dünne Metallschicht auf einen Gegenstand. Der Gegenstand kommt an den [[minuspol|Minuspol]] und taucht in eine Salzlösung des gewünschten Metalls. Wie viel Metall sich abscheidet, hängt davon ab, wie viel [[ladung|elektrische Ladung]] geflossen ist.',
    zh: '[[galvanisieren]]就是利用电流在物体表面覆盖一层薄金属。物体接[[minuspol]]，浸在所需金属的盐溶液中。析出多少金属，取决于通过了多少[[ladung]]。',
    en: 'In [[galvanisieren|electroplating]] an electric current puts a thin layer of metal on an object. The object is connected to the [[minuspol|minus pole]] and dipped into a salt solution of the metal you want. How much metal is deposited depends on how much [[ladung|electric charge]] has flowed.'
  },
  seen: {
    de: `Im Labor steht ein Becherglas mit blauer Kupfersulfatlösung. Darin hängen ein Eisennagel (Fe) und eine Kupferplatte (Cu), beide sind an eine Stromquelle angeschlossen. Der Nagel war zuerst am Minuspol, die Platte am [[pluspol|Pluspol]].

Du hast vorhergesagt, was in der doppelten Zeit passiert, und es dann mit dem Regler **Zeit** geprüft. Unter dem Bild steht jeweils die Stromstärke, die Zeit, die Ladung in Coulomb (C) und die abgeschiedene Masse. Im Diagramm wandert der Punkt auf einer Geraden durch den Ursprung. Bei 1,0 A zeigt das Labor:

<table><tr><th>Zeit</th><th>Ladung</th><th>Kupfer</th></tr><tr><td>5 min</td><td>300 C</td><td>0,10 g</td></tr><tr><td>10 min</td><td>600 C</td><td>0,20 g</td></tr><tr><td>20 min</td><td>1200 C</td><td>0,39 g</td></tr></table>

Doppelte Zeit ergibt also die doppelte Masse. Dass bei 20 min 0,39 g statt 0,40 g steht, kommt nur vom Runden: Genauer sind es bei 10 min etwas weniger als 0,20 g, nämlich rund 0,197 g, und das Doppelte davon ist rund 0,395 g.

Danach hast du den Schalter **Nagel am Minuspol** ausgeschaltet, also die Pole vertauscht. Bei 10 min und 1,0 A steht dann: Der Nagel löst sich auf, 0,20 g Kupfer werden auf der Kupferplatte abgeschieden.

In der Zusammenfassung sind 1,5 A und 25 min eingestellt. Dann fließen 2250 C, und das Labor zeigt 0,74 g Kupfer.`,
    zh: `实验室里有一只盛着蓝色硫酸铜溶液的烧杯，里面挂着一枚铁钉（Fe）和一块铜片（Cu），两者都接在电源上。起初钉子接负极，铜片接[[pluspol]]。

你先预测了时间加倍会怎样，然后用**时间**滑块验证。画面下方每次显示电流、时间、以库仑（C）为单位的电荷量和析出的质量。图表中的点沿着一条过原点的直线移动。在 1.0 A 时实验室显示：

<table><tr><th>时间</th><th>电荷量</th><th>铜</th></tr><tr><td>5 min</td><td>300 C</td><td>0.10 g</td></tr><tr><td>10 min</td><td>600 C</td><td>0.20 g</td></tr><tr><td>20 min</td><td>1200 C</td><td>0.39 g</td></tr></table>

可见时间加倍，质量也加倍。20 min 时显示 0.39 g 而不是 0.40 g，只是舍入造成的：更精确地说，10 min 析出的铜略少于 0.20 g，约为 0.197 g，它的两倍约为 0.395 g。

之后你关掉了**钉子接负极**开关，也就是把两极接反。在 10 min、1.0 A 时，画面显示：钉子溶解，0.20 g 铜析出在铜片上。

小结步骤中设定的是 1.5 A、25 min。这时通过的电荷量是 2250 C，实验室显示 0.74 g 铜。`,
    en: `In the lab there is a beaker of blue copper sulfate solution. An iron nail (Fe) and a copper plate (Cu) hang in it, both connected to a power supply. At first the nail was at the minus pole and the plate at the [[pluspol|plus pole]].

You predicted what happens in twice the time and then checked it with the **Time** slider. Below the picture you can read the current, the time, the charge in coulombs (C) and the deposited mass. In the diagram the point moves along a straight line through the origin. At 1.0 A the lab shows:

<table><tr><th>Time</th><th>Charge</th><th>Copper</th></tr><tr><td>5 min</td><td>300 C</td><td>0.10 g</td></tr><tr><td>10 min</td><td>600 C</td><td>0.20 g</td></tr><tr><td>20 min</td><td>1200 C</td><td>0.39 g</td></tr></table>

So twice the time gives twice the mass. The reading of 0.39 g instead of 0.40 g at 20 min is only due to rounding: more precisely, 10 min give slightly less than 0.20 g, about 0.197 g, and twice that is about 0.395 g.

Then you switched off **Nail at the minus pole**, which swaps the poles. At 10 min and 1.0 A the lab then says: the nail dissolves, and 0.20 g of copper is deposited on the copper plate.

In the summary step 1.5 A and 25 min are set. Then 2250 C flow, and the lab shows 0.74 g of copper.`
  },
  why: {
    de: `In der Kupfersulfatlösung schwimmen frei bewegliche [[ion|Ionen]]: positiv geladene Kupferionen Cu²⁺ (sie färben die Lösung blau) und negativ geladene Sulfationen SO₄²⁻. Die Stromquelle arbeitet wie eine Pumpe für Elektronen: Sie zieht Elektronen aus der Platte am Pluspol ab und drückt sie durch den Draht zum Gegenstand am Minuspol.

**Am Nagel (Minuspol)** herrscht Elektronenüberschuss. Die positiven Kupferionen wandern dorthin, nehmen je zwei Elektronen auf und werden zu neutralen Kupferatomen: Cu²⁺ + 2 e⁻ → Cu. Atom für Atom entsteht eine Kupferschicht. Aufnahme von Elektronen heißt [[reduktion|Reduktion]].

**An der Kupferplatte (Pluspol)** passiert das Gegenteil: Kupferatome geben je zwei Elektronen ab und gehen als Ionen in die Lösung: Cu → Cu²⁺ + 2 e⁻. Das ist eine [[oxidation|Oxidation]]. Für jedes Ion, das am Nagel verschwindet, kommt an der Platte ein neues hinzu. So bleibt die Lösung etwa gleich blau.

Es ist wie bei einem Umzug: Die Kupferteilchen ziehen von der Platte zum Nagel um, und die Lösung ist nur die Straße dazwischen. Jedes Teilchen „kostet“ genau zwei Elektronen. Schickt die Stromquelle doppelt so viele Elektronen, ziehen doppelt so viele Teilchen um.

**Vertauschte Pole:** Nun ist der Nagel am Pluspol und muss Elektronen abgeben. Eisen tut das leicht und löst sich auf: Fe → Fe²⁺ + 2 e⁻. Die Kupferionen wandern jetzt zur Platte und scheiden sich dort ab.

**Modell und Wirklichkeit:** Das Labor rechnet nur mit der Wirkung des Stroms und nimmt an, dass alle Elektronen, die am Minuspol ankommen, zum Abscheiden von Kupfer dienen. Echtes Eisen überzieht sich in Kupfersulfatlösung auch ganz ohne Strom mit Kupfer, weil Eisen Elektronen an die Kupferionen abgibt. Diese Schicht haftet aber oft schlecht. In der Technik bekommt Eisen deshalb vor dem sauren Kupferbad meist eine dünne Zwischenschicht. Gute Überzüge entstehen auf sauberen, fettfreien Oberflächen und bei nicht zu großer Stromstärke.`,
    zh: `硫酸铜溶液中有可以自由移动的[[ion]]：带正电的铜离子 Cu²⁺（它们使溶液呈蓝色）和带负电的硫酸根离子 SO₄²⁻。电源就像一台电子泵：它从正极的铜片中抽走电子，再经导线把电子压到负极的物体上。

**在钉子（负极）上**电子过剩。带正电的铜离子移向那里，每个离子得到两个电子，变成电中性的铜原子：Cu²⁺ + 2 e⁻ → Cu。铜层就这样一个原子一个原子地长出来。得到电子叫做[[reduktion]]。

**在铜片（正极）上**发生相反的过程：每个铜原子失去两个电子，变成离子进入溶液：Cu → Cu²⁺ + 2 e⁻。这是[[oxidation]]。钉子上每消失一个离子，铜片处就补充一个新离子。所以溶液的蓝色基本不变。

这就像搬家：铜粒子从铜片搬到钉子上，溶液只是中间的道路。每个粒子的“车费”正好是两个电子。电源送出的电子加倍，搬家的粒子也就加倍。

**两极接反：** 这时钉子接正极，必须失去电子。铁很容易做到，于是溶解：Fe → Fe²⁺ + 2 e⁻。铜离子现在移向铜片，并在那里析出。

**模型与现实：** 实验室只计算电流的作用，并假定到达负极的电子全部用于析出铜。真实的铁放进硫酸铜溶液，即使完全不通电也会覆上一层铜，因为铁把电子给了铜离子。但这层铜往往粘得不牢。因此在工业上，铁进入酸性铜镀液之前通常先镀一层很薄的中间层。好的镀层需要干净、无油的表面，电流也不能太大。`,
    en: `The copper sulfate solution contains [[ion|ions]] that can move freely: positively charged copper ions Cu²⁺ (they make the solution blue) and negatively charged sulfate ions SO₄²⁻. The power supply works like a pump for electrons: it pulls electrons out of the plate at the plus pole and pushes them through the wire to the object at the minus pole.

**At the nail (minus pole)** there is a surplus of electrons. The positive copper ions move there, take up two electrons each and become neutral copper atoms: Cu²⁺ + 2 e⁻ → Cu. Atom by atom a copper layer grows. Gaining electrons is called [[reduktion|reduction]].

**At the copper plate (plus pole)** the opposite happens: copper atoms give off two electrons each and go into the solution as ions: Cu → Cu²⁺ + 2 e⁻. This is an [[oxidation|oxidation]]. For every ion that disappears at the nail, a new one is added at the plate. So the solution stays about equally blue.

It is like moving house: the copper particles move from the plate to the nail, and the solution is just the road in between. Each particle "costs" exactly two electrons. If the power supply sends twice as many electrons, twice as many particles move.

**Swapped poles:** now the nail is at the plus pole and has to give off electrons. Iron does this easily and dissolves: Fe → Fe²⁺ + 2 e⁻. The copper ions now move to the plate and are deposited there.

**Model and reality:** the lab only calculates the effect of the current and assumes that all electrons arriving at the minus pole are used to deposit copper. Real iron in copper sulfate solution gets coated with copper even without any current, because iron gives electrons to the copper ions. But this layer often sticks badly. That is why in industry iron usually gets a thin intermediate layer before it goes into an acidic copper bath. Good coatings form on clean, grease-free surfaces and at a current that is not too large.`
  },
  formula: {
    intro: {
      de: 'Die Ladung sagt, wie viele Elektronen durch den Draht geflossen sind. Sie ergibt sich aus Stromstärke und Zeit. Die abgeschiedene Masse ist zur Ladung [[proportional]].',
      zh: '电荷量表示有多少电子流过了导线。它由电流和时间决定。析出的质量与电荷量[[proportional]]。',
      en: 'The charge tells you how many electrons have flowed through the wire. It follows from current and time. The deposited mass is [[proportional]] to the charge.'
    },
    eq: 'Q = I · t    m ~ Q',
    read: {
      de: 'Ladung gleich Stromstärke mal Zeit; die Masse ist proportional zur Ladung.',
      zh: '电荷量等于电流乘以时间；质量与电荷量成正比。',
      en: 'Charge equals current times time; the mass is proportional to the charge.'
    },
    symbols: [
      ['Q', { de: 'elektrische Ladung in Coulomb (C); 1 C = 1 A · 1 s', zh: '电荷量，单位库仑（C）；1 C = 1 A · 1 s', en: 'electric charge in coulombs (C); 1 C = 1 A · 1 s' }],
      ['I', { de: '[[stromstaerke|Stromstärke]] in Ampere (A)', zh: '[[stromstaerke]]，单位安培（A）', en: '[[stromstaerke|current]] in amperes (A)' }],
      ['t', { de: 'Zeit in Sekunden (s)', zh: '时间，单位秒（s）', en: 'time in seconds (s)' }],
      ['m', { de: 'abgeschiedene Kupfermasse in Gramm (g)', zh: '析出铜的质量，单位克（g）', en: 'mass of deposited copper in grams (g)' }]
    ],
    example: {
      de: `1,0 A für 10 min: Zuerst in Sekunden umrechnen, t = 10 · 60 s = 600 s. Dann Q = 1,0 A · 600 s = **600 C**. Das Labor zeigt dazu 0,20 g.

2,0 A für 10 min: Q = 2,0 A · 600 s = **1200 C**. Das ist die doppelte Ladung, also auch die doppelte Masse: 0,39 g. Genauso viel liefern 1,0 A in 20 min.`,
      zh: `1.0 A 通电 10 min：先换算成秒，t = 10 · 60 s = 600 s。于是 Q = 1.0 A · 600 s = **600 C**。实验室显示 0.20 g。

2.0 A 通电 10 min：Q = 2.0 A · 600 s = **1200 C**。电荷量加倍，质量也加倍：0.39 g。1.0 A 通电 20 min 得到的也是这么多。`,
      en: `1.0 A for 10 min: first convert into seconds, t = 10 · 60 s = 600 s. Then Q = 1.0 A · 600 s = **600 C**. The lab shows 0.20 g for this.

2.0 A for 10 min: Q = 2.0 A · 600 s = **1200 C**. That is twice the charge, so twice the mass: 0.39 g. 1.0 A for 20 min gives just as much.`
    },
    deeper: {
      de: `So rechnet das Labor: m = M · Q / (2 · F). M = 63,5 g/mol ist die [[molare_masse|molare Masse]] von Kupfer, F = 96 485 C/mol ist die Ladung von 1 mol Elektronen. Die 2 steht für die zwei Elektronen je Kupferion. Für Q = 600 C: m = 63,5 · 600 / (2 · 96 485) g ≈ 0,197 g.`,
      zh: `实验室的算法是：m = M · Q / (2 · F)。M = 63.5 g/mol 是铜的[[molare_masse]]，F = 96 485 C/mol 是 1 mol 电子的电荷量。2 表示每个铜离子需要两个电子。当 Q = 600 C 时：m = 63.5 · 600 / (2 · 96 485) g ≈ 0.197 g。`,
      en: `This is how the lab calculates: m = M · Q / (2 · F). M = 63.5 g/mol is the [[molare_masse|molar mass]] of copper, F = 96,485 C/mol is the charge of 1 mol of electrons. The 2 stands for the two electrons per copper ion. For Q = 600 C: m = 63.5 · 600 / (2 · 96,485) g ≈ 0.197 g.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Elektronen fließen durch die Lösung vom Pluspol zum Minuspol.“', zh: '“电子从正极穿过溶液流到负极。”', en: '"The electrons flow through the solution from the plus pole to the minus pole."' },
      fix: {
        de: 'Elektronen bewegen sich in den Drähten und im Metall. In der Lösung transportieren Ionen die Ladung: Kupferionen wandern zum Minuspol, Sulfationen in Richtung Pluspol.',
        zh: '电子在导线和金属中移动。在溶液里，电荷是由离子输送的：铜离子移向负极，硫酸根离子朝正极方向移动。',
        en: 'Electrons move in the wires and in the metal. In the solution ions carry the charge: copper ions move to the minus pole, sulfate ions towards the plus pole.'
      }
    },
    {
      claim: { de: '„Es ist egal, an welchen Pol der Gegenstand kommt, Hauptsache, es fließt Strom.“', zh: '“物体接哪个极都行，只要有电流。”', en: '"It does not matter which pole the object goes to, as long as a current flows."' },
      fix: {
        de: 'Nur am Minuspol nehmen die Kupferionen Elektronen auf. Am Pluspol gibt das Metall des Gegenstands Elektronen ab: Der Nagel löst sich auf.',
        zh: '铜离子只在负极得到电子。在正极，物体本身的金属失去电子：钉子会溶解。',
        en: 'Copper ions take up electrons only at the minus pole. At the plus pole the metal of the object gives off electrons: the nail dissolves.'
      }
    },
    {
      claim: { de: '„Der Strom erzeugt das Kupfer.“', zh: '“铜是电流造出来的。”', en: '"The current creates the copper."' },
      fix: {
        de: 'Kupferatome entstehen nicht neu. Sie waren als Ionen in der Lösung, und die Platte liefert neue Ionen nach. Der Strom sorgt nur dafür, dass sie den Ort wechseln und Elektronen aufnehmen oder abgeben.',
        zh: '铜原子不会凭空产生。它们原本以离子形式存在于溶液中，铜片又不断补充新离子。电流只是让它们换了位置，并得到或失去电子。',
        en: 'Copper atoms are not newly created. They were in the solution as ions, and the plate supplies new ions. The current only makes them change place and take up or give off electrons.'
      }
    },
    {
      claim: { de: '„Wenn man länger galvanisiert, ändert sich nach ein paar Minuten nichts mehr.“', zh: '“电镀几分钟后，时间再长也没有变化了。”', en: '"After a few minutes of plating nothing changes any more, however long you go on."' },
      fix: {
        de: 'Solange Strom fließt und die Platte Kupfer liefert, wächst die Schicht weiter. Bei gleicher Stromstärke ergibt die doppelte Zeit die doppelte Masse.',
        zh: '只要有电流通过，铜片还能提供铜，镀层就继续变厚。电流相同时，时间加倍，质量也加倍。',
        en: 'As long as a current flows and the plate supplies copper, the layer keeps growing. At the same current, twice the time gives twice the mass.'
      }
    }
  ],
  life: {
    de: `**Verchromte Armaturen:** Viele glänzende Wasserhähne tragen galvanisch aufgebrachte Schichten, meist zuerst Nickel und darüber eine sehr dünne Chromschicht.

**Schutz vor Rost:** Viele Schrauben sind galvanisch verzinkt. Das Zink schützt das Eisen.

**Elektronik:** In Leiterplatten werden die Wände der Bohrlöcher mit Kupfer verstärkt, damit die Lagen leitend verbunden sind. Steckkontakte sind oft dünn vergoldet, weil Gold nicht anläuft.

**Schmuck:** Vergoldeter Schmuck besteht innen aus einem billigeren Metall und trägt außen nur eine dünne Goldschicht. Er kann sich deshalb mit der Zeit abnutzen.

In der nächsten Lektion „Silber putzen mit Alufolie“ erfährst du, wie man eine dunkle Schicht auf Silber mit einer Redoxreaktion wieder entfernt.`,
    zh: `**镀铬的水龙头：** 许多闪亮的水龙头带有电镀层，通常先镀镍，上面再镀一层极薄的铬。

**防锈：** 许多螺丝是电镀锌的。锌保护着里面的铁。

**电子产品：** 电路板上钻孔的孔壁要用铜加厚，使各层电路导通。插接触点常常镀一层薄金，因为金不会氧化发暗。

**首饰：** 镀金首饰里面是较便宜的金属，外面只有薄薄一层金。因此时间久了可能磨掉。

在下一课“用铝箔清洁银器”中，你会了解怎样用氧化还原反应除去银器上发暗的那层物质。`,
    en: `**Chrome-plated fittings:** many shiny taps carry electroplated layers, usually nickel first and a very thin chromium layer on top.

**Protection against rust:** many screws are electroplated with zinc. The zinc protects the iron.

**Electronics:** in circuit boards the walls of the drilled holes are built up with copper so that the layers are electrically connected. Plug contacts are often thinly gold-plated because gold does not tarnish.

**Jewellery:** gold-plated jewellery is made of a cheaper metal inside and has only a thin layer of gold outside. That is why it can wear off over time.

In the next lesson, "Cleaning silver with aluminium foil", you will find out how a redox reaction removes a dark layer from silver.`
  },
  quiz: [
    {
      q: { de: 'Mit 1,0 A wurden in 20 min 0,39 g Kupfer abgeschieden. Mit welcher Einstellung erhält man im Labor dieselbe Masse?', zh: '用 1.0 A 通电 20 min 析出了 0.39 g 铜。在实验室中哪种设定能得到相同的质量？', en: 'At 1.0 A, 0.39 g of copper was deposited in 20 min. Which setting gives the same mass in the lab?' },
      options: [
        { de: '2,0 A für 10 min', zh: '2.0 A，10 min', en: '2.0 A for 10 min' },
        { de: '2,0 A für 20 min', zh: '2.0 A，20 min', en: '2.0 A for 20 min' },
        { de: '0,5 A für 10 min', zh: '0.5 A，10 min', en: '0.5 A for 10 min' }
      ],
      answer: 0,
      explain: { de: 'Entscheidend ist die Ladung Q = I · t. 2,0 A · 600 s = 1200 C, genau wie 1,0 A · 1200 s.', zh: '起决定作用的是电荷量 Q = I · t。2.0 A · 600 s = 1200 C，与 1.0 A · 1200 s 相同。', en: 'What counts is the charge Q = I · t. 2.0 A · 600 s = 1200 C, just like 1.0 A · 1200 s.' }
    },
    {
      q: { de: 'Der Nagel ist am Minuspol, die Kupferplatte am Pluspol. Was passiert an der Platte?', zh: '钉子接负极，铜片接正极。铜片上发生什么？', en: 'The nail is at the minus pole and the copper plate at the plus pole. What happens at the plate?' },
      options: [
        { de: 'Kupferatome geben Elektronen ab und gehen als Ionen in die Lösung.', zh: '铜原子失去电子，变成离子进入溶液。', en: 'Copper atoms give off electrons and go into the solution as ions.' },
        { de: 'Kupferionen nehmen Elektronen auf und setzen sich ab.', zh: '铜离子得到电子并沉积下来。', en: 'Copper ions take up electrons and are deposited.' },
        { de: 'Nichts, die Platte leitet nur den Strom.', zh: '什么也不发生，铜片只是导电。', en: 'Nothing, the plate only conducts the current.' }
      ],
      answer: 0,
      explain: { de: 'Am Pluspol findet die Oxidation statt: Cu → Cu²⁺ + 2 e⁻. Die Platte löst sich langsam auf.', zh: '正极发生氧化：Cu → Cu²⁺ + 2 e⁻。铜片慢慢溶解。', en: 'Oxidation takes place at the plus pole: Cu → Cu²⁺ + 2 e⁻. The plate slowly dissolves.' }
    },
    {
      q: { de: 'Ein Löffel soll versilbert werden. Wie baut man den Versuch auf?', zh: '要给一把勺子镀银，实验应该怎样装置？', en: 'A spoon is to be silver-plated. How do you set up the experiment?' },
      options: [
        { de: 'Löffel am Minuspol, Silberplatte am Pluspol, Lösung mit Silberionen', zh: '勺子接负极，银片接正极，溶液含银离子', en: 'spoon at the minus pole, silver plate at the plus pole, solution with silver ions' },
        { de: 'Löffel am Pluspol, Silberplatte am Minuspol, Lösung mit Silberionen', zh: '勺子接正极，银片接负极，溶液含银离子', en: 'spoon at the plus pole, silver plate at the minus pole, solution with silver ions' },
        { de: 'Löffel am Minuspol, Kupferplatte am Pluspol, Kupfersulfatlösung', zh: '勺子接负极，铜片接正极，硫酸铜溶液', en: 'spoon at the minus pole, copper plate at the plus pole, copper sulfate solution' }
      ],
      answer: 0,
      explain: { de: 'Der Gegenstand kommt immer an den Minuspol. Die Lösung muss Ionen des Metalls enthalten, das aufgebracht werden soll, und die Platte am Pluspol liefert sie nach.', zh: '要镀的物体总是接负极。溶液必须含有镀层金属的离子，正极的金属片负责补充。', en: 'The object is always the minus pole. The solution must contain ions of the metal to be applied, and the plate at the plus pole supplies more of them.' }
    }
  ],
  ledger: [
    { v: 300, calc: () => 1 * 5 * 60, note: 'charge 1 A, 5 min' },
    { v: 600, calc: () => 1 * 10 * 60, note: 'charge 1 A, 10 min' },
    { v: 1200, calc: () => 2 * 10 * 60, note: 'charge 1 A 20 min or 2 A 10 min' },
    { v: 2250, calc: () => 1.5 * 25 * 60, note: 'charge 1.5 A, 25 min' },
    { v: 0.10, calc: () => 300 * 63.5 / (2 * 96485), note: 'mass 1 A, 5 min' },
    { v: 0.20, calc: () => 600 * 63.5 / (2 * 96485), note: 'mass 1 A, 10 min' },
    { v: 0.39, calc: () => 1200 * 63.5 / (2 * 96485), note: 'mass 1200 C' },
    { v: 0.74, calc: () => 2250 * 63.5 / (2 * 96485), note: 'mass 1.5 A, 25 min' },
    { v: 0.197, calc: () => 600 * 63.5 / (2 * 96485), note: 'mass 10 min, more digits' },
    { v: 0.395, calc: () => 1200 * 63.5 / (2 * 96485), note: 'mass 20 min, more digits' },
    { v: 0.40, calc: () => 2 * 0.20, note: 'doubled rounded value, lesson predict' },
    { v: 63.5, calc: () => 63.5, note: 'molar mass Cu as in sim' },
    { v: 96485, calc: () => 96485, note: 'Faraday constant as in sim' }
  ]
});
