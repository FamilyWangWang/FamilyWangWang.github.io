/* Z-D04 · Wissen: Die Nernst-Gleichung und Konzentrationszellen / 能斯特方程与浓差电池 / The Nernst equation and concentration cells */
Lab.deep({
  id: 'Z-D04',
  lead: {
    de: 'Das Potential einer [[halbzelle|Halbzelle]] hängt von der [[konzentration|Konzentration]] ihrer Ionen ab. Die **Nernst-Gleichung** sagt, wie stark. Deshalb liefern schon zwei gleiche Halbzellen mit verschieden konzentrierten Lösungen eine Spannung: eine **Konzentrationszelle**.',
    zh: '[[halbzelle]]的电势与其中离子的[[konzentration]]有关。**能斯特方程**告诉我们影响有多大。因此，两个相同的半电池只要溶液浓度不同，就能提供电压：这就是**浓差电池**。',
    en: 'The potential of a [[halbzelle|half-cell]] depends on the [[konzentration|concentration]] of its ions. The **Nernst equation** says by how much. That is why even two identical half-cells with solutions of different concentration supply a voltage: a **concentration cell**.'
  },
  seen: {
    de: `Im Labor standen zwei Kupfer-Halbzellen nebeneinander, verbunden durch eine [[salzbruecke|Salzbrücke]] und ein [[voltmeter|Voltmeter]]. Rechts war die Kupfersulfat-Lösung immer 1 mol/L. Links hast du mit dem Regler „c(Mⁿ⁺) links“ die Konzentration Schritt für Schritt auf ein Zehntel verringert. Bei gleichen Lösungen zeigte das Voltmeter 0,000 V. Danach wuchs die Spannung mit jedem Schritt:

<table><tr><th>c links (mol/L)</th><th>E links (V)</th><th>U (V)</th></tr><tr><td>1</td><td>0,340</td><td>0,000</td></tr><tr><td>10⁻¹</td><td>0,311</td><td>0,030</td></tr><tr><td>10⁻²</td><td>0,281</td><td>0,059</td></tr><tr><td>10⁻³</td><td>0,252</td><td>0,088</td></tr><tr><td>10⁻⁴</td><td>0,222</td><td>0,118</td></tr></table>

Die rechte Halbzelle blieb bei 0,340 V. Die Spannung U ist der Abstand der beiden Potentiale. Weil das Labor jeden Wert einzeln rundet, kann die letzte Stelle um 1 abweichen: 0,340 − 0,311 ergibt 0,029, angezeigt wird U = 0,030 V. Sobald links verdünnt war, meldete das Labor: „Minuspol: links (verdünnt)“. Im Diagramm liegen alle Werte für E über lg c auf einer **Geraden**.

Dann hast du zu Silber gewechselt und links auf 10⁻¹ mol/L verdünnt. Das Potential sank von 0,800 V auf 0,741 V, also um 0,059 V. Das ist doppelt so viel wie beim selben Schritt mit Kupfer.`,
    zh: `实验室里有两个并排的铜半电池，用[[salzbruecke]]和[[voltmeter]]连接。右边的硫酸铜溶液一直是 1 mol/L。左边，你用滑块“左边 c(Mⁿ⁺)”把浓度一步步降到原来的十分之一。两边溶液相同时，电压表显示 0.000 V。之后每降一步，电压都变大：

<table><tr><th>左边 c（mol/L）</th><th>左边 E（V）</th><th>U（V）</th></tr><tr><td>1</td><td>0.340</td><td>0.000</td></tr><tr><td>10⁻¹</td><td>0.311</td><td>0.030</td></tr><tr><td>10⁻²</td><td>0.281</td><td>0.059</td></tr><tr><td>10⁻³</td><td>0.252</td><td>0.088</td></tr><tr><td>10⁻⁴</td><td>0.222</td><td>0.118</td></tr></table>

右边半电池一直是 0.340 V。电压 U 就是两个电势之差。由于实验室对每个数值分别舍入，最后一位可能相差 1：0.340 − 0.311 得 0.029，而显示的 U = 0.030 V。左边一稀释，实验室就显示：“负极：左边（稀溶液）”。在图中，E 对 lg c 的所有数值都落在一条**直线**上。

然后你换成了银，把左边稀释到 10⁻¹ mol/L。电势从 0.800 V 降到 0.741 V，即降低 0.059 V。这是铜做同样一步时的两倍。`,
    en: `The lab had two copper half-cells side by side, connected by a [[salzbruecke|salt bridge]] and a [[voltmeter]]. On the right, the copper sulfate solution was always 1 mol/L. On the left, you used the slider "c(Mⁿ⁺) left" to lower the concentration step by step, each time to a tenth. With equal solutions the voltmeter showed 0.000 V. After that the voltage grew with every step:

<table><tr><th>c left (mol/L)</th><th>E left (V)</th><th>U (V)</th></tr><tr><td>1</td><td>0.340</td><td>0.000</td></tr><tr><td>10⁻¹</td><td>0.311</td><td>0.030</td></tr><tr><td>10⁻²</td><td>0.281</td><td>0.059</td></tr><tr><td>10⁻³</td><td>0.252</td><td>0.088</td></tr><tr><td>10⁻⁴</td><td>0.222</td><td>0.118</td></tr></table>

The right half-cell stayed at 0.340 V. The voltage U is the gap between the two potentials. Because the lab rounds each value separately, the last digit can differ by 1: 0.340 − 0.311 gives 0.029, but the display shows U = 0.030 V. As soon as the left side was diluted, the lab reported: "negative pole: left (dilute)". In the diagram all values of E against lg c lie on a **straight line**.

Then you switched to silver and diluted the left side to 10⁻¹ mol/L. The potential fell from 0.800 V to 0.741 V, that is by 0.059 V. This is twice as much as for the same step with copper.`
  },
  why: {
    de: `An der Metalloberfläche laufen ständig zwei Vorgänge ab. Metallatome gehen als [[ion|Ionen]] in Lösung und lassen [[elektron_chem|Elektronen]] im Metall zurück. Umgekehrt nehmen Ionen aus der Lösung Elektronen auf und werden zu Metall. Es stellt sich ein Gleichgewicht ein: Mᶻ⁺ + z e⁻ ⇌ M.

Verdünnst du die Lösung, treffen seltener Ionen auf das Metall. Die Abscheidung wird seltener, das Auflösen läuft zunächst gleich weiter. Das Gleichgewicht verschiebt sich zu den Ionen (Prinzip von Le Chatelier). Im Metall bleiben mehr Elektronen zurück, das Potential wird **niedriger**.

Verbindet man nun beide Halbzellen leitend, gleichen sie den Unterschied aus. Auf der verdünnten Seite geht Kupfer in Lösung ([[oxidation|Oxidation]]). Die Elektronen wandern durch den Draht zur konzentrierten Seite, dort werden Cu²⁺-Ionen zu Kupfer ([[reduktion|Reduktion]]). Durch die Salzbrücke wandern Ionen und halten beide Lösungen elektrisch neutral.

Ohne die Salzbrücke ginge das nicht: Auf der verdünnten Seite kämen ständig positive Ionen hinzu, auf der anderen verschwänden sie. Negative Ionen aus der Brücke wandern deshalb zur verdünnten Seite, positive zur konzentrierten. So bleibt der Stromkreis geschlossen.

Dasselbe gilt für die Wasserstoffelektrode, deren Potential von c(H⁺) abhängt. Mit z = 1 und E⁰ = 0 V wird daraus bei 25 °C und 1013 hPa: E = 0,059 V · lg c(H⁺). Weil der [[ph_wert|pH-Wert]] gleich −lg c(H⁺) ist, folgt E = −0,059 V · pH. Jede pH-Einheit mehr senkt das Potential um 0,059 V.

Warum steht z im Nenner? Dieselbe Verdünnung ändert die Energie je Ion bei Kupfer und Silber gleich stark. Spannung ist aber Energie je Ladung. Beim Cu²⁺-Ion verteilt sich die Energie auf zwei Elektronen, beim Ag⁺-Ion nur auf eines. Deshalb ist die Änderung bei Kupfer halb so groß.

Ein Vergleich: Zwei Wasserbecken mit verschieden hohem Wasserstand, unten durch ein Rohr verbunden. Das Wasser fließt, bis beide Stände gleich sind. So „fließt“ auch die Zelle, bis beide Konzentrationen gleich sind.`,
    zh: `金属表面一直同时进行着两个过程。金属原子变成[[ion]]进入溶液，把[[elektron_chem]]留在金属里。反过来，溶液中的离子得到电子变成金属。最后建立起平衡：Mᶻ⁺ + z e⁻ ⇌ M。

把溶液稀释后，离子碰到金属的次数变少。析出变少，而溶解起初照常进行。平衡向离子一侧移动（勒夏特列原理）。金属里留下更多电子，电势就**降低**。

如果用导线把两个半电池连起来，它们就会消除这个差别。稀的一边铜溶解（[[oxidation]]）。电子经导线到浓的一边，在那里 Cu²⁺ 变成铜（[[reduktion]]）。离子在盐桥中移动，使两边溶液保持电中性。

没有盐桥就不行：稀的一边不断多出正离子，另一边的正离子不断减少。因此盐桥中的负离子移向稀的一边，正离子移向浓的一边。这样电路才是闭合的。

氢电极也是如此，它的电势与 c(H⁺) 有关。由于 z = 1、E⁰ = 0 V，在 25 °C、1013 hPa 时得到：E = 0.059 V · lg c(H⁺)。因为 [[ph_wert]]等于 −lg c(H⁺)，所以 E = −0.059 V · pH。pH 每升高一个单位，电势降低 0.059 V。

为什么 z 出现在分母里？同样的稀释，对铜和银来说每个离子的能量变化相同。但电压是单位电荷的能量。Cu²⁺ 的这份能量分给两个电子，Ag⁺ 只给一个电子。所以铜的变化只有一半。

打个比方：两个水位不同的水池，底部用管子相连。水一直流到两边水位相同。浓差电池也一样“流动”，直到两边浓度相等。`,
    en: `Two processes run all the time at the metal surface. Metal atoms go into solution as [[ion|ions]] and leave [[elektron_chem|electrons]] behind in the metal. The other way round, ions from the solution take up electrons and become metal. An equilibrium is set up: Mᶻ⁺ + z e⁻ ⇌ M.

If you dilute the solution, ions reach the metal less often. Deposition becomes rarer, while dissolving at first goes on as before. The equilibrium shifts towards the ions (Le Chatelier's principle). More electrons stay behind in the metal, so the potential becomes **lower**.

If the two half-cells are now joined by a conductor, they even out the difference. On the dilute side copper dissolves ([[oxidation|oxidation]]). The electrons travel through the wire to the concentrated side, where Cu²⁺ ions become copper ([[reduktion|reduction]]). Ions move through the salt bridge and keep both solutions electrically neutral.

Without the salt bridge this would not work: on the dilute side positive ions would keep being added, on the other side they would keep disappearing. So negative ions from the bridge move towards the dilute side and positive ones towards the concentrated side. This closes the circuit.

The same holds for the hydrogen electrode, whose potential depends on c(H⁺). With z = 1 and E⁰ = 0 V, at 25 °C and 1013 hPa this gives: E = 0.059 V · lg c(H⁺). Because the [[ph_wert|pH]] equals −lg c(H⁺), it follows that E = −0.059 V · pH. Each pH unit more lowers the potential by 0.059 V.

Why is z in the denominator? The same dilution changes the energy per ion by the same amount for copper and silver. But voltage is energy per charge. For a Cu²⁺ ion this energy is shared between two electrons, for an Ag⁺ ion it goes to only one. So the change for copper is half as large.

A comparison: two water tanks with different water levels, joined by a pipe at the bottom. Water flows until both levels are equal. In the same way the cell "flows" until both concentrations are equal.`
  },
  formula: {
    intro: {
      de: 'Für eine Metall-Halbzelle M/Mᶻ⁺ bei 25 °C gilt die Nernst-Gleichung. Zieht man die Potentiale zweier gleicher Halbzellen voneinander ab, fällt das [[standardpotential|Standardpotential]] E⁰ heraus: U = E₂ − E₁ = (0,059 V / z) · (lg c₂ − lg c₁). Wegen lg c₂ − lg c₁ = lg(c₂ / c₁) entsteht die zweite Formel.',
      zh: '对于 25 °C 时的金属半电池 M/Mᶻ⁺，能斯特方程成立。把两个相同半电池的电势相减，[[standardpotential]] E⁰ 就消掉了：U = E₂ − E₁ = (0.059 V / z) · (lg c₂ − lg c₁)。由于 lg c₂ − lg c₁ = lg(c₂ / c₁)，就得到第二个公式。',
      en: 'For a metal half-cell M/Mᶻ⁺ at 25 °C the Nernst equation holds. If you subtract the potentials of two identical half-cells, the [[standardpotential|standard potential]] E⁰ drops out: U = E₂ − E₁ = (0.059 V / z) · (lg c₂ − lg c₁). Since lg c₂ − lg c₁ = lg(c₂ / c₁), this gives the second formula.'
    },
    eq: {
      de: 'E = E⁰ + (0,059 V / z) · lg c    U = (0,059 V / z) · lg(c₂ / c₁)',
      zh: 'E = E⁰ + (0.059 V / z) · lg c    U = (0.059 V / z) · lg(c₂ / c₁)',
      en: 'E = E⁰ + (0.059 V / z) · lg c    U = (0.059 V / z) · lg(c₂ / c₁)'
    },
    read: {
      de: 'E ist E null plus 0,059 Volt durch z mal Zehnerlogarithmus von c. U ist 0,059 Volt durch z mal Zehnerlogarithmus von c zwei durch c eins.',
      zh: 'E 等于 E 零加上 0.059 伏除以 z 乘以 c 的常用对数。U 等于 0.059 伏除以 z 乘以 c 二比 c 一的常用对数。',
      en: 'E equals E nought plus 0.059 volts over z times the base-ten logarithm of c. U equals 0.059 volts over z times the base-ten logarithm of c two over c one.'
    },
    symbols: [
      ['E', { de: 'Potential der Halbzelle in V', zh: '半电池的电势，单位 V', en: 'potential of the half-cell in V' }],
      ['E⁰', { de: 'Standardpotential (c = 1 mol/L) in V', zh: '标准电极电势（c = 1 mol/L），单位 V', en: 'standard potential (c = 1 mol/L) in V' }],
      ['z', { de: 'Zahl der übertragenen Elektronen (Cu: 2, Ag: 1)', zh: '转移的电子数（Cu：2，Ag：1）', en: 'number of electrons transferred (Cu: 2, Ag: 1)' }],
      ['c', { de: 'Zahlenwert der Ionenkonzentration in mol/L', zh: '以 mol/L 为单位的离子浓度数值', en: 'numerical value of the ion concentration in mol/L' }],
      ['c₁, c₂', { de: 'verdünnte und konzentrierte Seite in mol/L', zh: '稀的一边和浓的一边，单位 mol/L', en: 'dilute and concentrated side in mol/L' }],
      ['U', { de: 'Spannung der Konzentrationszelle in V', zh: '浓差电池的电压，单位 V', en: 'voltage of the concentration cell in V' }]
    ],
    example: {
      de: `Kupfer, links 10⁻⁴ mol/L: lg 10⁻⁴ = −4 und z = 2.

E = 0,34 V + (0,059 V / 2) · (−4) = 0,34 V − 0,118 V = 0,222 V.

Die Spannung gegen die rechte Seite: U = (0,059 V / 2) · lg(1 / 10⁻⁴) = 0,0295 V · 4 = 0,118 V.

Silber, links 10⁻¹ mol/L: E = 0,80 V + 0,059 V · (−1) = 0,741 V.

Hinweis: Bei 10⁻³ mol/L Kupfer ist U = 0,0885 V, also genau die Mitte zwischen zwei Rundungen. Das Labor zeigt 0,088 V, von Hand rundet man oft auf 0,089 V.`,
      zh: `铜，左边 10⁻⁴ mol/L：lg 10⁻⁴ = −4，z = 2。

E = 0.34 V + (0.059 V / 2) · (−4) = 0.34 V − 0.118 V = 0.222 V。

与右边之间的电压：U = (0.059 V / 2) · lg(1 / 10⁻⁴) = 0.0295 V · 4 = 0.118 V。

银，左边 10⁻¹ mol/L：E = 0.80 V + 0.059 V · (−1) = 0.741 V。

提示：铜在 10⁻³ mol/L 时 U = 0.0885 V，正好处在两种舍入结果中间。实验室显示 0.088 V，手算时常舍入为 0.089 V。`,
      en: `Copper, left side 10⁻⁴ mol/L: lg 10⁻⁴ = −4 and z = 2.

E = 0.34 V + (0.059 V / 2) · (−4) = 0.34 V − 0.118 V = 0.222 V.

The voltage against the right side: U = (0.059 V / 2) · lg(1 / 10⁻⁴) = 0.0295 V · 4 = 0.118 V.

Silver, left side 10⁻¹ mol/L: E = 0.80 V + 0.059 V · (−1) = 0.741 V.

Note: for copper at 10⁻³ mol/L, U = 0.0885 V, exactly halfway between two rounded values. The lab shows 0.088 V; by hand one often rounds to 0.089 V.`
    },
    deeper: {
      de: 'Allgemein lautet die Gleichung E = E⁰ + (R · T / (z · F)) · ln(c(Ox) / c(Red)). Bei T = 298 K fasst man R · T · ln 10 / F zu rund 0,059 V zusammen. Ein festes Metall hat eine konstante „Konzentration“ und taucht deshalb nicht auf. Genau genommen rechnet man mit Aktivitäten statt Konzentrationen; in konzentrierten Lösungen gibt es merkliche Abweichungen. Das Labor nutzt die einfache Form mit Konzentrationen.',
      zh: '一般形式为 E = E⁰ + (R · T / (z · F)) · ln(c(Ox) / c(Red))。T = 298 K 时，R · T · ln 10 / F 约等于 0.059 V。固体金属的“浓度”是常数，所以不出现在式中。严格地说应当用活度代替浓度；在浓溶液中偏差明显。实验室用的是以浓度表示的简单形式。',
      en: 'In general the equation reads E = E⁰ + (R · T / (z · F)) · ln(c(Ox) / c(Red)). At T = 298 K the term R · T · ln 10 / F is about 0.059 V. A solid metal has a constant "concentration" and therefore does not appear. Strictly, one uses activities instead of concentrations; in concentrated solutions the deviations are noticeable. The lab uses the simple form with concentrations.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei gleiche Metalle können nie eine Spannung liefern.“', zh: '“两种相同的金属永远得不到电压。”', en: '"Two identical metals can never supply a voltage."' },
      fix: {
        de: 'Sie können es, wenn die Lösungen verschieden konzentriert sind. Im Labor waren es bei 10⁻⁴ mol/L gegen 1 mol/L immerhin 0,118 V. Nur bei gleichen Konzentrationen ist U = 0.',
        zh: '只要两边溶液浓度不同就可以。实验中 10⁻⁴ mol/L 对 1 mol/L 时有 0.118 V。只有浓度相同时 U = 0。',
        en: 'They can if the solutions have different concentrations. In the lab, 10⁻⁴ mol/L against 1 mol/L gave 0.118 V. Only with equal concentrations is U = 0.'
      }
    },
    {
      claim: { de: '„Die konzentrierte Seite ist der Minuspol, weil dort mehr ist.“', zh: '“浓的一边是负极，因为那里东西多。”', en: '"The concentrated side is the negative pole because there is more there."' },
      fix: {
        de: 'Umgekehrt: Der [[minuspol|Minuspol]] ist die **verdünnte** Seite, dort geht Metall in Lösung und liefert Elektronen. An der konzentrierten Seite ([[pluspol|Pluspol]]) werden Ionen abgeschieden.',
        zh: '正好相反：[[minuspol]]是**稀**的一边，那里金属溶解并提供电子。浓的一边（[[pluspol]]）有离子析出。',
        en: 'The other way round: the [[minuspol|negative terminal]] is the **dilute** side, where metal dissolves and supplies electrons. On the concentrated side (the [[pluspol|positive terminal]]) ions are deposited.'
      }
    },
    {
      claim: { de: '„Zehnmal verdünnter heißt: Potential zehnmal kleiner.“', zh: '“稀释十倍，电势就变为十分之一。”', en: '"Ten times more dilute means a potential ten times smaller."' },
      fix: {
        de: 'Die Konzentration steckt im **Logarithmus**. Jede Verdünnung auf ein Zehntel zieht immer denselben Betrag ab: 0,059 V / z, bei Silber 0,059 V, bei Kupfer rund 0,030 V.',
        zh: '浓度出现在**对数**里。每稀释到十分之一，总是减去同样的数值 0.059 V / z：银为 0.059 V，铜约为 0.030 V。',
        en: 'The concentration sits inside the **logarithm**. Each dilution to a tenth always subtracts the same amount, 0.059 V / z: 0.059 V for silver, about 0.030 V for copper.'
      }
    },
    {
      claim: { de: '„Die Konzentrationszelle liefert immer gleich viel Spannung.“', zh: '“浓差电池的电压永远不变。”', en: '"A concentration cell always gives the same voltage."' },
      fix: {
        de: 'Fließt Strom, steigt die kleine Konzentration und die große sinkt. Die Spannung nimmt ab, bis sie 0 V erreicht. Im Modell fließt kein Strom, nur das Voltmeter misst.',
        zh: '一旦有电流，低浓度升高，高浓度降低。电压逐渐下降，直到 0 V。模型中没有电流，只是电压表在测量。',
        en: 'When current flows, the low concentration rises and the high one falls. The voltage drops until it reaches 0 V. In the model no current flows; only the voltmeter measures.'
      }
    }
  ],
  life: {
    de: `**pH-Meter:** Es misst mit einer Glaselektrode eine Spannung, die von c(H⁺) abhängt, und rechnet sie in den [[ph_wert|pH-Wert]] um. Bei 25 °C entspricht eine pH-Einheit im Idealfall etwa 0,059 V.

**Lambdasonde:** Im Abgasrohr vieler Benzinautos sitzt eine Sonde, die als Konzentrationszelle für Sauerstoff arbeitet. Eine heiße Keramik aus Zirconiumdioxid trennt Luft und Abgas und leitet Oxid-Ionen. Enthält das Abgas fast keinen Sauerstoff, ist die Spannung deutlich höher als bei Sauerstoffüberschuss.

**Nervenzellen:** Innen und außen sind die Ionenkonzentrationen verschieden. Mit der Nernst-Gleichung kann man abschätzen, welche Spannung das für eine Ionensorte bedeutet.

Als Nächstes: **Der Lithium-Ionen-Akku**, bei dem Lithium-Ionen zwischen zwei Elektroden hin- und herwandern.`,
    zh: `**pH 计：**它用玻璃电极测量一个与 c(H⁺) 有关的电压，再换算成[[ph_wert]]。25 °C 时，理想情况下 pH 每变化一个单位大约对应 0.059 V。

**氧传感器（λ 传感器）：**许多汽油车的排气管里装有一种传感器，它作为氧的浓差电池工作。一层灼热的二氧化锆陶瓷把空气和废气隔开，并能传导氧离子。废气中几乎没有氧时，电压明显高于氧过量时。

**神经细胞：**细胞内外的离子浓度不同。用能斯特方程可以估算某一种离子由此产生的电压。

下一课：**锂离子电池**，锂离子在两个电极之间来回移动。`,
    en: `**pH meter:** With a glass electrode it measures a voltage that depends on c(H⁺) and converts it into the [[ph_wert|pH]]. At 25 °C one pH unit corresponds ideally to about 0.059 V.

**Lambda sensor:** In the exhaust pipe of many petrol cars sits a sensor that works as a concentration cell for oxygen. A hot zirconium dioxide ceramic separates air from exhaust gas and conducts oxide ions. When the exhaust contains almost no oxygen, the voltage is much higher than with excess oxygen.

**Nerve cells:** The ion concentrations inside and outside are different. With the Nernst equation one can estimate what voltage this means for one kind of ion.

Next: **The lithium-ion battery**, in which lithium ions move back and forth between two electrodes.`
  },
  quiz: [
    {
      q: { de: 'Silber-Konzentrationszelle bei 25 °C: links c(Ag⁺) = 0,01 mol/L, rechts 1 mol/L. Welche Spannung berechnet man mit der Nernst-Gleichung?', zh: '25 °C 的银浓差电池：左边 c(Ag⁺) = 0.01 mol/L，右边 1 mol/L。用能斯特方程算出的电压是多少？', en: 'Silver concentration cell at 25 °C: left c(Ag⁺) = 0.01 mol/L, right 1 mol/L. What voltage does the Nernst equation give?' },
      options: [
        { de: '0,118 V', zh: '0.118 V', en: '0.118 V' },
        { de: '0,059 V', zh: '0.059 V', en: '0.059 V' },
        { de: '0,236 V', zh: '0.236 V', en: '0.236 V' }
      ],
      answer: 0,
      explain: { de: 'z = 1 und lg(1 / 0,01) = 2, also U = 0,059 V · 2 = 0,118 V.', zh: 'z = 1，lg(1 / 0.01) = 2，所以 U = 0.059 V · 2 = 0.118 V。', en: 'z = 1 and lg(1 / 0.01) = 2, so U = 0.059 V · 2 = 0.118 V.' }
    },
    {
      q: { de: 'Zwei Kupfer-Halbzellen: c(Cu²⁺) = 0,1 mol/L und 0,001 mol/L. Welche ist der Minuspol?', zh: '两个铜半电池：c(Cu²⁺) 分别为 0.1 mol/L 和 0.001 mol/L。哪个是负极？', en: 'Two copper half-cells with c(Cu²⁺) = 0.1 mol/L and 0.001 mol/L. Which is the negative pole?' },
      options: [
        { de: 'die mit 0,001 mol/L', zh: '0.001 mol/L 的那个', en: 'the one with 0.001 mol/L' },
        { de: 'die mit 0,1 mol/L', zh: '0.1 mol/L 的那个', en: 'the one with 0.1 mol/L' },
        { de: 'keine, die Spannung ist 0', zh: '都不是，电压为 0', en: 'neither, the voltage is 0' }
      ],
      answer: 0,
      explain: { de: 'Die verdünntere Seite hat das niedrigere Potential. Dort geht Kupfer in Lösung und gibt Elektronen ab.', zh: '较稀的一边电势较低。那里铜溶解并放出电子。', en: 'The more dilute side has the lower potential. Copper dissolves there and gives off electrons.' }
    },
    {
      q: { de: 'Beide Halbzellen einer Kupfer-Konzentrationszelle enthalten c(Cu²⁺) = 0,01 mol/L. Was zeigt das Voltmeter?', zh: '铜浓差电池的两个半电池中 c(Cu²⁺) 都是 0.01 mol/L。电压表显示多少？', en: 'Both half-cells of a copper concentration cell contain c(Cu²⁺) = 0.01 mol/L. What does the voltmeter show?' },
      options: [
        { de: '0 V', zh: '0 V', en: '0 V' },
        { de: '0,059 V', zh: '0.059 V', en: '0.059 V' },
        { de: '0,281 V', zh: '0.281 V', en: '0.281 V' }
      ],
      answer: 0,
      explain: { de: 'Beide Potentiale sind 0,281 V. Die Spannung ist ihre Differenz, also 0 V.', zh: '两个电势都是 0.281 V。电压是它们之差，即 0 V。', en: 'Both potentials are 0.281 V. The voltage is their difference, that is 0 V.' }
    }
  ],
  ledger: [
    { v: 0.34, calc: () => 0.34, note: 'E0 Cu' },
    { v: 0.80, calc: () => 0.80, note: 'E0 Ag' },
    { v: 0.340, calc: () => 0.34 + 0.059 / 2 * 0, note: 'E Cu at 1 mol/L' },
    { v: 0.311, calc: () => 0.34 + 0.059 / 2 * -1, note: 'E Cu lg c = -1' },
    { v: 0.281, calc: () => 0.34 + 0.059 / 2 * -2, note: 'E Cu lg c = -2' },
    { v: 0.252, calc: () => 0.34 + 0.059 / 2 * -3, note: 'E Cu lg c = -3' },
    { v: 0.222, calc: () => 0.34 + 0.059 / 2 * -4, note: 'E Cu lg c = -4' },
    { v: 0.000, calc: () => 0, note: 'U at equal concentrations' },
    { v: 0.030, calc: () => 0.059 / 2, note: 'U Cu lg c = -1' },
    { v: 0.029, calc: () => 0.340 - 0.311, note: 'difference of the rounded values' },
    { v: 0.059, calc: () => 0.059 / 2 * 2, note: 'U Cu lg c = -2 / Ag step' },
    { v: 0.088, calc: () => 0.34 - (0.34 + 0.059 / 2 * -3), note: 'U Cu lg c = -3 as shown' },
    { v: 0.0885, calc: () => 0.059 / 2 * 3, note: 'U Cu lg c = -3 exact' },
    { v: 0.089, calc: () => 0.059 / 2 * 3, note: 'hand rounding' },
    { v: 0.118, calc: () => 0.059 / 2 * 4, note: 'U Cu lg c = -4' },
    { v: 0.0295, calc: () => 0.059 / 2, note: 'slope Cu' },
    { v: 0.800, calc: () => 0.80, note: 'E Ag at 1 mol/L' },
    { v: 0.741, calc: () => 0.80 - 0.059, note: 'E Ag lg c = -1' },
    { v: 0.236, calc: () => 0.059 * 4, note: 'quiz distractor' }
  ]
});
