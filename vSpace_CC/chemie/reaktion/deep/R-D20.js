/* R-D20 · Wissen: Kinetische und thermodynamische Kontrolle / 动力学控制与热力学控制 / Kinetic and thermodynamic control */
{
// fraction of the 1,⁠2-product and time constant, as in sims/stoss3d.js
const rates = Tc => { const RT = 8.314 * (Tc + 273.15), r = E => 1e13 * Math.exp(-E / RT), k1 = r(40000), k2 = r(42200), f1 = k1 / (k1 + k2), kf = r(95000) * (1 - f1), kb = r(101700) * f1; return { f1, eq: kb / (kf + kb), k: kf + kb }; };
const ratio = (Tc, th) => { const q = rates(Tc); return q.eq + (q.f1 - q.eq) * Math.exp(-q.k * th * 3600); };
const tau = Tc => 1 / rates(Tc).k;

Lab.deep({
  id: 'R-D20',
  lead: {
    de: 'Aus einer [[addition|Addition]] von Bromwasserstoff an 1,⁠3-Butadien können zwei Produkte entstehen. Welches überwiegt, hängt davon ab, ob die Produkte wieder zurückreagieren können: **Ohne Rückreaktion** gewinnt der schnellere Weg, **mit Rückreaktion** auf Dauer das stabilere Produkt.',
    zh: '溴化氢与 1,⁠3-丁二烯发生[[addition]]，可以生成两种产物。哪一种占优，取决于产物能否逆向反应：**没有逆反应时**，较快的路径胜出；**有逆反应时**，时间一长，更稳定的产物胜出。',
    en: 'The [[addition|addition]] of hydrogen bromide to 1,⁠3-butadiene can give two products. Which one predominates depends on whether the products can react back: **without back reaction** the faster route wins, **with back reaction** the more stable product wins in the long run.'
  },
  seen: {
    de: `Zuerst hast du das Energieprofil kennengelernt. Von der gemeinsamen Zwischenstufe führt ein Weg zum **1,⁠2-Produkt** (3-Brombut-1-en) mit der [[aktivierungsenergie]] 40 kJ/mol, der andere zum **1,⁠4-Produkt** (1-Brombut-2-en) mit 42,2 kJ/mol. Das 1,⁠4-Produkt liegt 4,5 kJ/mol tiefer. Die Anzeige zeigte bei −80 °C und 1 h: 80 % 1,⁠2-Produkt und 20 % 1,⁠4-Produkt.

Dann hast du vorhergesagt, was nach zehn Stunden passiert, und es geprüft: **gar nichts**. Das Verhältnis bleibt 80 : 20.

Danach hast du nach einer Stunde Reaktionszeit die niedrigste Temperatur gesucht, bei der mindestens 75 % 1,⁠4-Produkt vorliegen:

<table><tr><th>Temperatur</th><th>1,⁠4-Produkt nach 1 h</th><th>nach 10 h</th></tr><tr><td>−80 °C</td><td>20 %</td><td>20 %</td></tr><tr><td>0 °C</td><td>28 %</td><td>32 %</td></tr><tr><td>20 °C</td><td>36 %</td><td>72 %</td></tr><tr><td>40 °C</td><td>76 %</td><td>85 %</td></tr></table>

Erst bei 40 °C reicht eine Stunde. Zum Schluss hast du gesehen: Auch bei 40 °C entstehen direkt nach dem Mischen zunächst 70 % 1,⁠2-Produkt. Erst danach wandert das Gemisch zum Verhältnis 15 : 85.`,
    zh: `首先你认识了能量图。从共同的中间体出发，一条路径通向 **1,⁠2-产物**（3-溴-1-丁烯），[[aktivierungsenergie]]为 40 kJ/mol；另一条通向 **1,⁠4-产物**（1-溴-2-丁烯），为 42.2 kJ/mol。1,⁠4-产物的能量低 4.5 kJ/mol。在 −80 °C、1 h 时显示：1,⁠2-产物 80 %，1,⁠4-产物 20 %。

接着你预测十小时后会怎样，并作了验证：**什么也没变**。比例仍是 80 : 20。

然后你在反应时间一小时的条件下，寻找 1,⁠4-产物至少达到 75 % 的最低温度：

<table><tr><th>温度</th><th>1 h 后 1,⁠4-产物</th><th>10 h 后</th></tr><tr><td>−80 °C</td><td>20 %</td><td>20 %</td></tr><tr><td>0 °C</td><td>28 %</td><td>32 %</td></tr><tr><td>20 °C</td><td>36 %</td><td>72 %</td></tr><tr><td>40 °C</td><td>76 %</td><td>85 %</td></tr></table>

直到 40 °C，一小时才够用。最后你看到：即使在 40 °C，刚混合时也先生成 70 % 的 1,⁠2-产物，之后混合物才逐渐移向 15 : 85。`,
    en: `First you got to know the energy profile. From the common intermediate one route leads to the **1,⁠2-product** (3-bromobut-1-ene) with an [[aktivierungsenergie]] of 40 kJ/mol, the other to the **1,⁠4-product** (1-bromobut-2-ene) with 42.2 kJ/mol. The 1,⁠4-product lies 4.5 kJ/mol lower. At −80 °C and 1 h the display showed 80 % 1,⁠2-product and 20 % 1,⁠4-product.

Then you predicted what happens after ten hours and checked it: **nothing at all**. The ratio stays 80 : 20.

Next, with a reaction time of one hour, you looked for the lowest temperature with at least 75 % 1,⁠4-product:

<table><tr><th>Temperature</th><th>1,⁠4-product after 1 h</th><th>after 10 h</th></tr><tr><td>−80 °C</td><td>20 %</td><td>20 %</td></tr><tr><td>0 °C</td><td>28 %</td><td>32 %</td></tr><tr><td>20 °C</td><td>36 %</td><td>72 %</td></tr><tr><td>40 °C</td><td>76 %</td><td>85 %</td></tr></table>

Only at 40 °C is one hour enough. Finally you saw: even at 40 °C, 70 % 1,⁠2-product forms at first, right after mixing. Only afterwards does the mixture move towards the ratio 15 : 85.`
  },
  why: {
    de: `Zuerst lagert sich ein H⁺ an ein Ende des Butadiens an. Es entsteht ein Allyl-Kation: Seine positive Ladung ist durch [[mesomerie|Mesomerie]] auf zwei Kohlenstoffatome verteilt, auf C2 und C4. Deshalb kann das Br⁻ an zwei Stellen angreifen, und aus **einer** Zwischenstufe entstehen **zwei** Produkte.

Das 1,⁠4-Produkt ist stabiler, weil seine Doppelbindung in der Mitte der Kette liegt und zwei Gruppen trägt (CH₃ und CH₂Br). Beim 1,⁠2-Produkt liegt sie am Kettenende und trägt nur eine. Mehr Gruppen an der Doppelbindung bedeuten meist mehr Stabilität. Schneller entsteht im Modell trotzdem das 1,⁠2-Produkt, denn sein Energieberg ist etwas niedriger. Schnell und stabil sind also **zwei verschiedene Eigenschaften**.

Ob das Produkt wieder zurück zur Zwischenstufe kann, hängt an einem viel höheren Berg. Vom Produkt aus muss das Molekül erst die Energie bis zum Niveau der Zwischenstufe aufbringen und dann noch den Berg überwinden: im Modell 95 kJ/mol beim 1,⁠2-Produkt und 101,7 kJ/mol beim 1,⁠4-Produkt.

Vergleiche es mit zwei Tälern: Von einer kleinen Hochfläche rollt eine Kugel entweder in eine weniger tiefe Mulde hinter einer etwas niedrigeren Schwelle oder in ein tieferes Tal hinter einer etwas höheren. Rüttelt niemand kräftig, bleibt sie dort, wo sie zuerst gelandet ist. Wird kräftig gerüttelt, springt sie immer wieder zurück und sammelt sich am Ende vor allem im tiefen Tal. Die Temperatur ist dieses Rütteln, und die Reaktionszeit sagt, wie lange gerüttelt wird.

Bei −80 °C ist die Rückreaktion praktisch eingefroren. Das Gemisch ist dann nicht im [[gleichgewicht_chem|Gleichgewicht]], sondern zeigt nur, welcher Weg schneller war: **kinetische Kontrolle**. Bei 40 °C laufen Hin- und Rückreaktionen schnell genug, und nach einiger Zeit stellt sich das Gleichgewicht ein: **thermodynamische Kontrolle**.

Dazwischen liegt ein Übergangsbereich. Bei 20 °C zeigt die Anzeige nach einer Stunde noch 64 % 1,⁠2-Produkt, nach zehn Stunden nur noch 28 %. Dort hängt das Ergebnis also stark davon ab, wann man das Gemisch untersucht.`,
    zh: `首先，一个 H⁺ 加到丁二烯的一端，生成烯丙基型正离子：它的正电荷通过[[mesomerie]]分布在 C2 和 C4 两个碳原子上。因此 Br⁻ 可以进攻两个位置，**一个**中间体生成**两种**产物。

1,⁠4-产物更稳定，因为它的双键位于链的中间，并连有两个基团（CH₃ 和 CH₂Br）；1,⁠2-产物的双键在链端，只连有一个基团。双键上的基团越多，通常越稳定。但在模型中仍是 1,⁠2-产物生成得更快，因为它要翻的能垒略低。所以“生成快”和“稳定”是**两个不同的性质**。

产物能否回到中间体，取决于一座高得多的“山”。从产物出发，分子先要升高到中间体的能量水平，再翻过能垒：模型中 1,⁠2-产物需要 95 kJ/mol，1,⁠4-产物需要 101.7 kJ/mol。

打个比方：一个球从一小块高地滚下，要么落进一个较浅的洼地（门槛略低），要么落进一个更深的山谷（门槛略高）。如果没有人用力摇晃，它就停在最先落到的地方；如果用力摇晃，它会一次次跳回去，最终大多聚集在深谷里。温度就是这种摇晃，反应时间则是摇晃持续多久。

在 −80 °C，逆反应几乎被“冻结”。混合物并未达到[[gleichgewicht_chem]]，只反映出哪条路径更快：这就是**动力学控制**。在 40 °C，正反应和逆反应都足够快，经过一段时间建立平衡：这就是**热力学控制**。

两者之间是过渡区域。在 20 °C，一小时后显示 1,⁠2-产物仍占 64 %，十小时后只剩 28 %。因此在这里，结果很大程度上取决于什么时候去分析混合物。`,
    en: `First an H⁺ adds to one end of the butadiene. This gives an allyl cation: its positive charge is spread by [[mesomerie|resonance]] over two carbon atoms, C2 and C4. So Br⁻ can attack at two places, and **one** intermediate gives **two** products.

The 1,⁠4-product is more stable because its double bond sits in the middle of the chain and carries two groups (CH₃ and CH₂Br). In the 1,⁠2-product it sits at the end of the chain and carries only one. More groups on a double bond usually mean more stability. In the model the 1,⁠2-product still forms faster, because its energy hill is slightly lower. So fast and stable are **two different properties**.

Whether a product can return to the intermediate depends on a much higher hill. Starting from the product, the molecule must first climb to the level of the intermediate and then still pass the hill: in the model 95 kJ/mol for the 1,⁠2-product and 101.7 kJ/mol for the 1,⁠4-product.

Compare two valleys: from a small plateau, a ball rolls either into a less deep hollow behind a slightly lower threshold or into a deeper valley behind a slightly higher one. If nobody shakes hard, it stays where it landed first. If there is strong shaking, it keeps jumping back and ends up mostly in the deep valley. Temperature is this shaking, and the reaction time says how long the shaking lasts.

At −80 °C the back reaction is practically frozen. The mixture is then not at [[gleichgewicht_chem|equilibrium]]; it only shows which route was faster: **kinetic control**. At 40 °C the forward and back reactions are fast enough, and after some time equilibrium sets in: **thermodynamic control**.

In between lies a transition range. At 20 °C the display still shows 64 % 1,⁠2-product after one hour, but only 28 % after ten hours. There the result depends strongly on when you analyse the mixture.`
  },
  formula: {
    intro: {
      de: 'Beide Regime lassen sich berechnen. Sind die Stoßfaktoren beider Wege gleich (wie im Modell), hängt das kinetische Verhältnis bei gegebener Temperatur nur vom Unterschied ΔEₐ der Aktivierungsenergien ab. Das Gleichgewicht hängt dagegen nur vom Energieunterschied ΔG der beiden Produkte (und von der Temperatur) ab. Im Modell ist ΔG = 4,5 kJ/mol bei jeder Temperatur.',
      zh: '两种情况都可以计算。如果两条路径的指前因子相同（模型中就是这样），在给定温度下，动力学比例只取决于活化能之差 ΔEₐ；而平衡只取决于两种产物的能量差 ΔG（以及温度）。在模型中，任何温度下 ΔG = 4.5 kJ/mol。',
      en: 'Both regimes can be calculated. If the pre-exponential factors of the two routes are equal (as in the model), the kinetic ratio at a given temperature depends only on the difference ΔEₐ of the activation energies. Equilibrium depends only on the energy difference ΔG between the two products (and on the temperature). In the model ΔG = 4.5 kJ/mol at every temperature.'
    },
    eq: { de: 'kinetisch: n(1,⁠2) / n(1,⁠4) = k₁ / k₂ = e^(ΔEₐ / (R·T))    Gleichgewicht: n(1,⁠4) / n(1,⁠2) = e^(ΔG / (R·T))', zh: '动力学：n(1,⁠2) / n(1,⁠4) = k₁ / k₂ = e^(ΔEₐ / (R·T))    平衡：n(1,⁠4) / n(1,⁠2) = e^(ΔG / (R·T))', en: 'kinetic: n(1,⁠2) / n(1,⁠4) = k₁ / k₂ = e^(ΔEₐ / (R·T))    equilibrium: n(1,⁠4) / n(1,⁠2) = e^(ΔG / (R·T))' },
    read: {
      de: 'Das Verhältnis ist e hoch Energieunterschied durch R mal T.',
      zh: '比例等于 e 的“能量差除以 R 乘 T”次方。',
      en: 'The ratio is e to the power of the energy difference over R times T.'
    },
    symbols: [
      ['n(1,⁠2), n(1,⁠4)', { de: 'Stoffmengen der beiden Produkte', zh: '两种产物的物质的量', en: 'amounts of the two products' }],
      ['k₁, k₂', { de: 'Geschwindigkeitskonstanten der Wege zum 1,⁠2- und zum 1,⁠4-Produkt', zh: '生成 1,⁠2-和 1,⁠4-产物两条路径的速率常数', en: 'rate constants of the routes to the 1,⁠2- and the 1,⁠4-product' }],
      ['ΔEₐ', { de: 'Unterschied der Aktivierungsenergien: 42,2 − 40 = 2,2 kJ/mol', zh: '活化能之差：42.2 − 40 = 2.2 kJ/mol', en: 'difference of the activation energies: 42.2 − 40 = 2.2 kJ/mol' }],
      ['ΔG', { de: 'so viel tiefer liegt das 1,⁠4-Produkt: 4,5 kJ/mol', zh: '1,⁠4-产物低出的能量：4.5 kJ/mol', en: 'how much lower the 1,⁠4-product lies: 4.5 kJ/mol' }],
      ['R', { de: 'Gaskonstante 8,314 J/(mol·K)', zh: '气体常数 8.314 J/(mol·K)', en: 'gas constant 8.314 J/(mol·K)' }],
      ['T', { de: 'Temperatur in Kelvin', zh: '热力学温度（K）', en: 'temperature in kelvin' }]
    ],
    example: {
      de: `**Kinetisch bei −80 °C** (T = 193,15 K): k₁/k₂ = e^(2200 / (8,314 · 193,15)) ≈ 3,94. Von 4,94 Teilen sind 3,94 das 1,⁠2-Produkt: 3,94 / 4,94 ≈ **80 %**.

**Gleichgewicht bei 40 °C** (T = 313,15 K): n(1,⁠4)/n(1,⁠2) = e^(4500 / (8,314 · 313,15)) ≈ 5,63, also 5,63 / 6,63 ≈ **85 %** 1,⁠4-Produkt.

Wichtig: ΔEₐ und ΔG in J/mol einsetzen und T in Kelvin.`,
      zh: `**−80 °C 的动力学控制**（T = 193.15 K）：k₁/k₂ = e^(2200 / (8.314 · 193.15)) ≈ 3.94。总共 4.94 份中 3.94 份是 1,⁠2-产物：3.94 / 4.94 ≈ **80 %**。

**40 °C 的平衡**（T = 313.15 K）：n(1,⁠4)/n(1,⁠2) = e^(4500 / (8.314 · 313.15)) ≈ 5.63，即 1,⁠4-产物占 5.63 / 6.63 ≈ **85 %**。

注意：ΔEₐ 和 ΔG 要用 J/mol，T 要用开尔文。`,
      en: `**Kinetic at −80 °C** (T = 193.15 K): k₁/k₂ = e^(2200 / (8.314 · 193.15)) ≈ 3.94. Of 4.94 parts, 3.94 are the 1,⁠2-product: 3.94 / 4.94 ≈ **80 %**.

**Equilibrium at 40 °C** (T = 313.15 K): n(1,⁠4)/n(1,⁠2) = e^(4500 / (8.314 · 313.15)) ≈ 5.63, so 5.63 / 6.63 ≈ **85 %** 1,⁠4-product.

Important: put in ΔEₐ and ΔG in J/mol and T in kelvin.`
    },
    deeper: {
      de: 'Wie schnell das Gleichgewicht kommt, zeigt die Zeitkonstante τ, nach der der Abstand zum Gleichgewicht auf 1/e gesunken ist. Im Modell ist τ bei 40 °C etwa 33 min, bei 20 °C etwa 7 h und bei −80 °C rund 730 000 Jahre. Deshalb ändert sich in zehn Stunden bei −80 °C nichts, das man messen könnte.',
      zh: '平衡建立得多快，可用时间常数 τ 表示：经过 τ，与平衡的差距降到原来的 1/e。模型中，40 °C 时 τ 约 33 min，20 °C 时约 7 h，−80 °C 时约 73 万年。所以在 −80 °C 放置十小时，测不到任何变化。',
      en: 'How fast equilibrium comes is shown by the time constant τ, after which the distance from equilibrium has fallen to 1/e. In the model τ is about 33 min at 40 °C, about 7 h at 20 °C and about 730,000 years at −80 °C. That is why nothing measurable changes in ten hours at −80 °C.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das stabilste Produkt entsteht immer am meisten.“', zh: '“最稳定的产物总是生成得最多。”', en: '"The most stable product always forms in the largest amount."' },
      fix: {
        de: 'Nur wenn sich das Gleichgewicht einstellen kann. Bei −80 °C entsteht zu 80 % das weniger stabile 1,⁠2-Produkt, weil es schneller gebildet wird und nicht zurückkann.',
        zh: '只有当平衡能够建立时才如此。在 −80 °C，80 % 生成的是较不稳定的 1,⁠2-产物，因为它生成得快，又回不去。',
        en: 'Only if equilibrium can set in. At −80 °C, 80 % is the less stable 1,⁠2-product, because it forms faster and cannot go back.'
      }
    },
    {
      claim: { de: '„80 : 20 bei −80 °C ist das Gleichgewicht.“', zh: '“−80 °C 时的 80 : 20 就是平衡。”', en: '"The 80 : 20 at −80 °C is the equilibrium."' },
      fix: {
        de: 'Nein. Das Gleichgewicht läge im Modell bei −80 °C bei etwa 6 : 94. Es wird nur nicht erreicht, weil die Rückreaktion viel zu langsam ist. Ein Verhältnis, das sich nicht ändert, muss kein Gleichgewicht sein.',
        zh: '不是。模型中 −80 °C 的平衡比例约为 6 : 94。只是逆反应太慢，达不到平衡。比例不再变化，并不一定意味着处于平衡。',
        en: 'No. In the model the equilibrium at −80 °C would be about 6 : 94. It is just never reached, because the back reaction is far too slow. A ratio that does not change need not be an equilibrium.'
      }
    },
    {
      claim: { de: '„Bei 40 °C ist der Weg zum 1,⁠4-Produkt der schnellere.“', zh: '“在 40 °C，生成 1,⁠4-产物的路径更快。”', en: '"At 40 °C the route to the 1,⁠4-product is the faster one."' },
      fix: {
        de: 'Auch bei 40 °C ist der 1,⁠2-Weg schneller: Gleich nach dem Mischen sind es 70 % 1,⁠2-Produkt. Dass am Ende 85 % 1,⁠4-Produkt vorliegen, liegt an der Rückreaktion.',
        zh: '即使在 40 °C，1,⁠2-路径仍然更快：刚混合时 1,⁠2-产物占 70 %。最后有 85 % 的 1,⁠4-产物，是因为有逆反应。',
        en: 'Even at 40 °C the 1,⁠2-route is faster: right after mixing there is 70 % 1,⁠2-product. That 85 % 1,⁠4-product is present in the end is due to the back reaction.'
      }
    },
    {
      claim: { de: '„Ein Katalysator macht am Ende mehr vom stabileren Produkt.“', zh: '“催化剂能使最终生成更多稳定产物。”', en: '"A catalyst gives more of the stable product in the end."' },
      fix: {
        de: 'Ein [[katalysator]] beschleunigt Hin- und Rückreaktion gleichermaßen. Er bringt das Gemisch schneller ins Gleichgewicht, ändert aber dessen Lage nicht.',
        zh: '[[katalysator]]同样加快正反应和逆反应。它使混合物更快达到平衡，但不改变平衡的位置。',
        en: 'A [[katalysator|catalyst]] speeds up the forward and back reaction alike. It brings the mixture to equilibrium faster but does not change where the equilibrium lies.'
      }
    }
  ],
  life: {
    de: `**Sulfonierung von Naphthalin:** Bei etwa 80 °C entsteht vor allem Naphthalin-1-sulfonsäure, weil sie schneller gebildet wird. Bei etwa 160 °C entsteht vor allem die stabilere Naphthalin-2-sulfonsäure, weil die Reaktion dann umkehrbar ist.

**Diels-Alder-Reaktionen:** Reagiert Cyclopentadien bei mäßiger Temperatur mit Maleinsäureanhydrid, entsteht überwiegend das sogenannte endo-Produkt, obwohl das exo-Produkt stabiler ist. Auch hier entscheidet die Geschwindigkeit.

**In der Synthese** wählen Chemiker deshalb Temperatur und Reaktionszeit gezielt: kalt und kurz für das schnelle Produkt, warm und lang für das stabile.`,
    zh: `**萘的磺化：** 约 80 °C 时主要生成 1-萘磺酸，因为它生成得快；约 160 °C 时主要生成更稳定的 2-萘磺酸，因为此时反应可逆。

**Diels-Alder 反应：** 环戊二烯与顺丁烯二酸酐在温和温度下反应，主要生成所谓的内型（endo）产物，尽管外型（exo）产物更稳定。这里同样由速率决定。

**在有机合成中**，化学家因此有意选择温度和反应时间：低温、短时间得到生成快的产物，加热、长时间得到稳定的产物。`,
    en: `**Sulfonation of naphthalene:** at about 80 °C mainly naphthalene-1-sulfonic acid forms, because it is formed faster. At about 160 °C mainly the more stable naphthalene-2-sulfonic acid forms, because the reaction is then reversible.

**Diels–Alder reactions:** when cyclopentadiene reacts with maleic anhydride at moderate temperature, mainly the so-called endo product forms, although the exo product is more stable. Here too speed decides.

**In synthesis** chemists therefore choose temperature and reaction time on purpose: cold and short for the fast product, warm and long for the stable one.`
  },
  quiz: [
    {
      q: { de: 'Im Modell wird das bei −80 °C entstandene 80 : 20-Gemisch auf 40 °C erwärmt und sehr lange stehen gelassen. Die Rückreaktionen können ablaufen. Was findet man?', zh: '在模型中，把 −80 °C 时生成的 80 : 20 混合物升温到 40 °C，长时间放置，逆反应可以进行。结果如何？', en: 'In the model the 80 : 20 mixture made at −80 °C is warmed to 40 °C and left for a very long time. The back reactions can take place. What do you find?' },
      options: [
        { de: 'etwa 15 % 1,⁠2- und 85 % 1,⁠4-Produkt', zh: '约 15 % 1,⁠2-产物和 85 % 1,⁠4-产物', en: 'about 15 % 1,⁠2- and 85 % 1,⁠4-product' },
        { de: 'weiter 80 % 1,⁠2- und 20 % 1,⁠4-Produkt', zh: '仍是 80 % 1,⁠2-和 20 % 1,⁠4-产物', en: 'still 80 % 1,⁠2- and 20 % 1,⁠4-product' },
        { de: '70 % 1,⁠2- und 30 % 1,⁠4-Produkt', zh: '70 % 1,⁠2-和 30 % 1,⁠4-产物', en: '70 % 1,⁠2- and 30 % 1,⁠4-product' }
      ],
      answer: 0,
      explain: { de: 'Das Gleichgewicht hängt nur von der Temperatur ab, nicht davon, mit welchem Gemisch man startet. Bei 40 °C sind das 15 : 85. Die 70 : 30 sind nur das Verhältnis direkt nach der Bildung aus der Zwischenstufe.', zh: '平衡只取决于温度，与起始混合物无关。40 °C 时为 15 : 85。70 : 30 只是由中间体刚生成时的比例。', en: 'Equilibrium depends only on temperature, not on the starting mixture. At 40 °C it is 15 : 85. The 70 : 30 is only the ratio right after formation from the intermediate.' }
    },
    {
      q: { de: 'Angenommen, beide Wege hätten dieselbe Aktivierungsenergie (und denselben Stoßfaktor), die Produkte lägen aber wie bisher. Welches Verhältnis entsteht unter kinetischer Kontrolle?', zh: '假设两条路径的活化能（及指前因子）相同，但两种产物的能量仍与原来一样。动力学控制下的比例是多少？', en: 'Suppose both routes had the same activation energy (and pre-exponential factor), but the products lay as before. What ratio forms under kinetic control?' },
      options: [
        { de: '50 : 50', zh: '50 : 50', en: '50 : 50' },
        { de: '15 : 85', zh: '15 : 85', en: '15 : 85' },
        { de: '80 : 20', zh: '80 : 20', en: '80 : 20' }
      ],
      answer: 0,
      explain: { de: 'Mit ΔEₐ = 0 ist k₁/k₂ = e⁰ = 1, also gleich viel von beiden, bei jeder Temperatur. Die Stabilität zählt erst, wenn sich das Gleichgewicht einstellt.', zh: 'ΔEₐ = 0 时 k₁/k₂ = e⁰ = 1，任何温度下两者一样多。只有建立平衡时，稳定性才起作用。', en: 'With ΔEₐ = 0, k₁/k₂ = e⁰ = 1, so equal amounts at any temperature. Stability only counts once equilibrium sets in.' }
    },
    {
      q: { de: 'Bei welcher Temperatur läge im Modell der Anteil des 1,⁠4-Produkts im Gleichgewicht höher?', zh: '在模型中，哪个温度下平衡时 1,⁠4-产物的比例更高？', en: 'At which temperature would the equilibrium fraction of the 1,⁠4-product be higher in the model?' },
      options: [
        { de: 'bei −80 °C, auch wenn man es dort praktisch nie erreicht', zh: '−80 °C，尽管那里实际上几乎达不到平衡', en: 'at −80 °C, even though you practically never reach it there' },
        { de: 'bei 40 °C', zh: '40 °C', en: 'at 40 °C' },
        { de: 'bei beiden gleich', zh: '两个温度一样', en: 'the same at both' }
      ],
      answer: 0,
      explain: { de: 'e^(ΔG/(R·T)) wird bei kleinerem T größer: Bei −80 °C wären es etwa 94 %, bei 40 °C etwa 85 %. Die Wärme brauchst du nicht für die Lage des Gleichgewichts, sondern damit es überhaupt erreicht wird.', zh: 'T 越小，e^(ΔG/(R·T)) 越大：−80 °C 时约 94 %，40 °C 时约 85 %。加热不是为了让平衡位置更有利，而是为了让平衡能够达到。', en: 'e^(ΔG/(R·T)) grows as T falls: about 94 % at −80 °C, about 85 % at 40 °C. You need warmth not for where the equilibrium lies, but so that it is reached at all.' }
    }
  ],
  ledger: [
    { v: 40, calc: () => 40000 / 1000, note: 'Ea 1,2 kJ/mol' },
    { v: 42.2, calc: () => 42200 / 1000, note: 'Ea 1,4 kJ/mol' },
    { v: 75, calc: () => 100 - 25, note: 'task threshold' },
    { v: 4.5, calc: () => 4500 / 1000, note: 'ΔG in kJ/mol' },
    { v: 80, calc: () => Math.round(ratio(-80, 1) * 100), note: '1,⁠2 % at -80 °C' },
    { v: 20, calc: () => 100 - Math.round(ratio(-80, 1) * 100), note: '1,⁠4 % at -80 °C' },
    { v: 28, calc: () => 100 - Math.round(ratio(0, 1) * 100), note: '0 °C 1 h' },
    { v: 32, calc: () => 100 - Math.round(ratio(0, 10) * 100), note: '0 °C 10 h' },
    { v: 36, calc: () => 100 - Math.round(ratio(20, 1) * 100), note: '20 °C 1 h' },
    { v: 64, calc: () => Math.round(ratio(20, 1) * 100), note: '1,2 % at 20 °C, 1 h' },
    { v: 28, calc: () => Math.round(ratio(20, 10) * 100), note: '1,2 % at 20 °C, 10 h' },
    { v: 72, calc: () => 100 - Math.round(ratio(20, 10) * 100), note: '20 °C 10 h' },
    { v: 76, calc: () => 100 - Math.round(ratio(40, 1) * 100), note: '40 °C 1 h' },
    { v: 85, calc: () => 100 - Math.round(ratio(40, 10) * 100), note: '40 °C 10 h' },
    { v: 70, calc: () => Math.round(ratio(40, 0) * 100), note: '40 °C, t = 0' },
    { v: 30, calc: () => 100 - Math.round(ratio(40, 0) * 100), note: '40 °C, t = 0, 1,⁠4' },
    { v: 15, calc: () => Math.round(ratio(40, 10) * 100), note: '1,⁠2 % equilibrium 40 °C' },
    { v: 95, calc: () => 40 + 55, note: 'back barrier 1,⁠2 kJ/mol' },
    { v: 101.7, calc: () => 42.2 + 55 + 4.5, note: 'back barrier 1,⁠4 kJ/mol' },
    { v: 2.2, calc: () => 42.2 - 40, note: 'ΔEa' },
    { v: 193.15, calc: () => -80 + 273.15, note: 'K' },
    { v: 313.15, calc: () => 40 + 273.15, note: 'K' },
    { v: 2200, calc: () => 42200 - 40000, note: 'ΔEa J/mol' },
    { v: 4500, calc: () => 4.5 * 1000, note: 'ΔG J/mol' },
    { v: 3.94, calc: () => Math.exp(2200 / (8.314 * 193.15)), note: 'k1/k2 at -80' },
    { v: 4.94, calc: () => 1 + Math.exp(2200 / (8.314 * 193.15)), note: 'parts' },
    { v: 5.63, calc: () => Math.exp(4500 / (8.314 * 313.15)), note: 'equilibrium ratio 40 °C' },
    { v: 6.63, calc: () => 1 + Math.exp(4500 / (8.314 * 313.15)), note: 'parts' },
    { v: 6, calc: () => 100 / (1 + Math.exp(4500 / (8.314 * 193.15))), approx: true, note: '1,⁠2 % equilibrium -80' },
    { v: 94, calc: () => 100 - 100 / (1 + Math.exp(4500 / (8.314 * 193.15))), approx: true, note: '1,⁠4 % equilibrium -80' },
    { v: 33, calc: () => tau(40) / 60, approx: true, note: 'tau 40 °C, min' },
    { v: 7, calc: () => tau(20) / 3600, approx: true, note: 'tau 20 °C, h' },
    { v: 730000, calc: () => tau(-80) / 3.156e7, approx: true, note: 'tau -80 °C, years' }
  ]
});
}
