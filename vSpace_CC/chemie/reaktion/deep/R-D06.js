/* R-D06 · Wissen: Reaktionsenthalpie aus Bindungsenthalpien / 由键焓计算反应焓 / Enthalpy of reaction from bond enthalpies */
Lab.deep({
  id: 'R-D06',
  lead: {
    de: 'Bei einer Reaktion werden alte Bindungen gespalten und neue geknüpft. Das Spalten kostet Energie, das Knüpfen setzt Energie frei. Aus beiden Summen kannst du die [[reaktionsenthalpie]] ΔH abschätzen: **ΔH ≈ Σ(gespaltene Bindungen) − Σ(geknüpfte Bindungen)**.',
    zh: '反应时旧键断开，新键形成。断键需要能量，成键放出能量。由这两个总和就可以估算[[reaktionsenthalpie]] ΔH：**ΔH ≈ Σ（断开的键）− Σ（形成的键）**。',
    en: 'In a reaction old bonds are broken and new ones are formed. Breaking costs energy, forming gives energy off. From the two sums you can estimate the [[reaktionsenthalpie]] ΔH: **ΔH ≈ Σ(bonds broken) − Σ(bonds formed)**.'
  },
  seen: {
    de: `Zuerst hattest du H₂ und Cl₂ vor dir. Mit **Bindung spalten** hast du die H–H-Bindung (436 kJ/mol) und die Cl–Cl-Bindung (242 kJ/mol) getrennt. Jede gespaltene Bindung verschwand aus dem Modell, die Atome rückten auseinander, und im Diagramm stieg die Linie steil an: Bis zu den einzelnen Atomen hattest du 678 kJ/mol hineingesteckt.

Dann hast du vorhergesagt und mit **Bindung knüpfen** zwei H–Cl-Bindungen zu je 431 kJ/mol gebildet. Die Linie fiel um 862 kJ/mol, also tiefer, als sie begonnen hatte. Unter dem Modell stand: gespalten 2 von 2 (+678 kJ), geknüpft 2 von 2 (−862 kJ), Bilanz −184 kJ/mol.

Danach hast du Methan verbrannt und die Ammoniaksynthese durchgespielt:

<table><tr><th>Reaktion</th><th>gespalten</th><th>geknüpft</th><th>ΔH</th></tr><tr><td>H₂ + Cl₂ → 2 HCl</td><td>678</td><td>862</td><td>−184</td></tr><tr><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td><td>2648</td><td>3450</td><td>−802</td></tr><tr><td>N₂ + 3 H₂ → 2 NH₃</td><td>2253</td><td>2346</td><td>−93</td></tr></table>

(alle Werte in kJ/mol, bezogen auf die Reaktionsgleichung)

Alle drei Reaktionen enden unter dem Startniveau: Sie sind [[exotherm]]. Bei Methan liegen Start und Ende weit auseinander: Die neuen Bindungen in CO₂ und Wasser sind zusammen deutlich stärker als die alten. Die Ammoniaksynthese endet dagegen nur knapp unter dem Start, obwohl viele Bindungen beteiligt sind: Aufwand und Gewinn heben sich fast auf.`,
    zh: `一开始你面前是 H₂ 和 Cl₂。用**断开一个键**，你先后拆开了 H–H 键（436 kJ/mol）和 Cl–Cl 键（242 kJ/mol）。原子彼此分开，断开的键从模型中消失，图中的折线陡然上升：变成单个原子时，一共投入了 678 kJ/mol。

接着你做了预测，并用**形成一个键**生成了两个 H–Cl 键，每个 431 kJ/mol。折线下降了 862 kJ/mol，比起点还低。模型下方显示：已断开 2/2（+678 kJ），已形成 2/2（−862 kJ），合计 −184 kJ/mol。

之后你又做了甲烷燃烧和合成氨：

<table><tr><th>反应</th><th>断开</th><th>形成</th><th>ΔH</th></tr><tr><td>H₂ + Cl₂ → 2 HCl</td><td>678</td><td>862</td><td>−184</td></tr><tr><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td><td>2648</td><td>3450</td><td>−802</td></tr><tr><td>N₂ + 3 H₂ → 2 NH₃</td><td>2253</td><td>2346</td><td>−93</td></tr></table>

（数值单位均为 kJ/mol，按反应方程式计）

三个反应的终点都低于起点：它们都是[[exotherm]]反应。甲烷燃烧的起点和终点相差很大：CO₂ 和水中的新键合起来比旧键牢固得多。合成氨的终点则只比起点低一点点，尽管参与的键很多：投入和回报几乎相互抵消。`,
    en: `At first you had H₂ and Cl₂ in front of you. With **Break a bond** you split the H–H bond (436 kJ/mol) and the Cl–Cl bond (242 kJ/mol). The atoms moved apart, each broken bond vanished from the model, and in the diagram the line rose steeply: by the time you reached single atoms, you had put in 678 kJ/mol.

Then you made a prediction and, with **Form a bond**, built two H–Cl bonds of 431 kJ/mol each. The line fell by 862 kJ/mol, lower than where it had started. Below the model you read: broken 2 of 2 (+678 kJ), formed 2 of 2 (−862 kJ), balance −184 kJ/mol.

After that you burned methane and played through ammonia synthesis:

<table><tr><th>Reaction</th><th>broken</th><th>formed</th><th>ΔH</th></tr><tr><td>H₂ + Cl₂ → 2 HCl</td><td>678</td><td>862</td><td>−184</td></tr><tr><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td><td>2648</td><td>3450</td><td>−802</td></tr><tr><td>N₂ + 3 H₂ → 2 NH₃</td><td>2253</td><td>2346</td><td>−93</td></tr></table>

(all values in kJ/mol, for the equation as written)

All three reactions end below the starting level: they are [[exotherm|exothermic]]. For methane, start and end are far apart: the new bonds in CO₂ and water are together much stronger than the old ones. Ammonia synthesis, by contrast, ends only just below the start, even with many bonds involved: cost and gain nearly cancel.`
  },
  why: {
    de: `Zwei gebundene Atome haben zusammen weniger Energie als zwei getrennte Atome. Wer sie trennt, muss ihnen diesen Unterschied zuführen. Verbinden sie sich wieder, wird genau derselbe Betrag frei. Vergleiche es mit zwei Magneten: Sie auseinanderzuziehen, kostet Kraft und Arbeit; lässt du sie los, schnappen sie zusammen und geben die Energie wieder ab. (Die Kräfte in einer chemischen Bindung sind allerdings elektrischer Natur, nicht magnetisch.)

Die **Bindungsenthalpie** ist die Energie, die man braucht, um 1 mol Bindungen einer Art zu spalten, und zwar in Molekülen im Gaszustand. Eine große Zahl bedeutet eine starke Bindung: N≡N mit 945 kJ/mol ist viel stärker als Cl–Cl mit 242 kJ/mol.

Im Diagramm gehst du einen **Umweg**: erst alle Ausgangsbindungen spalten, bis nur Atome übrig sind, dann alle Produktbindungen knüpfen. Echte Moleküle reagieren meist anders, nämlich in mehreren Teilschritten, bei denen Spalten und Knüpfen ineinandergreifen. Trotzdem darfst du so rechnen, denn ΔH hängt nur vom Anfangs- und Endzustand ab, nicht vom Weg. Das ist der **Satz von Hess**.

Darum sagt der hohe Berg bei den Atomen auch nichts über die [[aktivierungsenergie]] aus. Der Umweg über die freien Atome ist nur ein Rechenweg. Die wirkliche Hürde ist meist kleiner.

Ob eine Reaktion Energie abgibt, entscheidet allein die Bilanz. Sind die neuen Bindungen zusammen stärker als die alten, ist ΔH negativ (exotherm). Sind sie schwächer, ist ΔH positiv ([[endotherm]]). Auf die Anzahl der Bindungen kommt es dabei nicht an.

Die Tabellenwerte für C–H, O–H oder N–H sind **Mittelwerte** aus vielen verschiedenen Molekülen. Eine C–H-Bindung ist nicht in jedem Molekül gleich stark. Deshalb liefert die Rechnung nur eine Abschätzung, die oft um einige Prozent vom Messwert abweicht.`,
    zh: `两个成键的原子，总能量比两个分开的原子低。要把它们分开，就得把这个差额补给它们；它们重新结合时，又放出同样多的能量。可以比作两块磁铁：把它们拉开要用力做功；一松手，它们又啪地吸在一起，把能量还回来。（不过化学键中的作用力是电性的，并不是磁力。）

**键焓**是指断开 1 mol 某种键所需的能量，针对气态分子。数值越大，键越牢固：N≡N 为 945 kJ/mol，比 242 kJ/mol 的 Cl–Cl 牢固得多。

在图中你走的是一条**绕行路线**：先断开反应物中所有的键，直到只剩原子，再形成生成物中所有的键。真实的分子通常不是这样反应的，而是分几步进行，断键和成键相互交织。尽管如此，仍然可以这样计算，因为 ΔH 只取决于始态和终态，与路径无关。这就是**盖斯定律**。

因此，原子处那座高高的“山峰”也不能说明[[aktivierungsenergie]]有多大。经过自由原子的路线只是一种算法，真正要越过的能垒通常低得多。

反应是否放出能量，只看收支。如果新键合起来比旧键牢固，ΔH 为负（放热）；如果较弱，ΔH 为正（[[endotherm]]）。键的数目并不起决定作用。

表中 C–H、O–H、N–H 的数值是由许多不同分子得出的**平均值**。C–H 键在不同分子中并不一样牢固。所以计算结果只是估计值，常常与实测值相差几个百分点。`,
    en: `Two bonded atoms together have less energy than two separate atoms. To pull them apart you must supply this difference. When they join again, exactly the same amount is given off. Compare two magnets: pulling them apart takes force and work; let go and they snap together and give the energy back. (The forces in a chemical bond are electric, though, not magnetic.)

The **bond enthalpy** is the energy needed to break 1 mol of bonds of one kind, in molecules in the gas state. A large number means a strong bond: N≡N at 945 kJ/mol is far stronger than Cl–Cl at 242 kJ/mol.

In the diagram you take a **detour**: first break all reactant bonds until only atoms are left, then form all product bonds. Real molecules usually react differently, in several partial steps in which breaking and forming interlock. You may still calculate this way, because ΔH depends only on the initial and final state, not on the path. This is **Hess's law**.

So the high peak at the atoms says nothing about the [[aktivierungsenergie]] either. The detour via free atoms is only a way of calculating. The real barrier is usually lower.

Whether a reaction gives off energy is decided by the balance alone. If the new bonds are together stronger than the old ones, ΔH is negative (exothermic). If they are weaker, ΔH is positive ([[endotherm|endothermic]]). The number of bonds does not decide it.

The table values for C–H, O–H or N–H are **averages** over many different molecules. A C–H bond is not equally strong in every molecule. So the calculation is only an estimate, often a few per cent off the measured value.`
  },
  formula: {
    intro: {
      de: 'Zähle zuerst mit der [[lewis_formel|Valenzstrichformel]] oder dem Modell jede Bindung, auch Doppel- und Dreifachbindungen, und beachte die Koeffizienten der Gleichung.',
      zh: '先借助[[lewis_formel]]或模型数清每一个键（包括双键和三键），并注意方程式中的系数。',
      en: 'First count every bond using the [[lewis_formel|Lewis structure]] or the model, including double and triple bonds, and mind the coefficients of the equation.'
    },
    eq: { de: 'ΔH ≈ Σ E(gespalten) − Σ E(geknüpft)', zh: 'ΔH ≈ Σ E（断开）− Σ E（形成）', en: 'ΔH ≈ Σ E(broken) − Σ E(formed)' },
    read: {
      de: 'Delta H ist ungefähr die Summe der gespaltenen minus die Summe der geknüpften Bindungsenthalpien.',
      zh: 'ΔH 约等于断开的键焓之和减去形成的键焓之和。',
      en: 'Delta H is about the sum of the bond enthalpies broken minus the sum of those formed.'
    },
    symbols: [
      ['ΔH', { de: 'Reaktionsenthalpie in kJ/mol (negativ = exotherm)', zh: '反应焓，单位 kJ/mol（负值表示放热）', en: 'enthalpy of reaction in kJ/mol (negative = exothermic)' }],
      [{ de: 'Σ E(gespalten)', zh: 'Σ E（断开）', en: 'Σ E(broken)' }, { de: 'Summe der Bindungsenthalpien in den Ausgangsstoffen, kJ/mol', zh: '反应物中各键键焓之和，kJ/mol', en: 'sum of the bond enthalpies in the reactants, kJ/mol' }],
      [{ de: 'Σ E(geknüpft)', zh: 'Σ E（形成）', en: 'Σ E(formed)' }, { de: 'Summe der Bindungsenthalpien in den Produkten, kJ/mol', zh: '生成物中各键键焓之和，kJ/mol', en: 'sum of the bond enthalpies in the products, kJ/mol' }]
    ],
    example: {
      de: `Methanverbrennung CH₄ + 2 O₂ → CO₂ + 2 H₂O(g):

Gespalten: 4 · 413 (C–H) + 2 · 498 (O=O) = 1652 + 996 = 2648 kJ/mol.

Geknüpft: 2 · 799 (C=O) + 4 · 463 (O–H) = 1598 + 1852 = 3450 kJ/mol.

ΔH ≈ 2648 − 3450 = **−802 kJ/mol**. Das passt sehr gut zum Messwert für Wasserdampf.`,
      zh: `甲烷燃烧 CH₄ + 2 O₂ → CO₂ + 2 H₂O(g)：

断开：4 · 413（C–H）+ 2 · 498（O=O）= 1652 + 996 = 2648 kJ/mol。

形成：2 · 799（C=O）+ 4 · 463（O–H）= 1598 + 1852 = 3450 kJ/mol。

ΔH ≈ 2648 − 3450 = **−802 kJ/mol**。这与生成水蒸气时的实测值非常吻合。`,
      en: `Combustion of methane CH₄ + 2 O₂ → CO₂ + 2 H₂O(g):

Broken: 4 · 413 (C–H) + 2 · 498 (O=O) = 1652 + 996 = 2648 kJ/mol.

Formed: 2 · 799 (C=O) + 4 · 463 (O–H) = 1598 + 1852 = 3450 kJ/mol.

ΔH ≈ 2648 − 3450 = **−802 kJ/mol**. This matches the measured value for steam very well.`
    },
    deeper: {
      de: 'Entsteht **flüssiges** Wasser, gilt die Bindungsrechnung allein nicht mehr: Beim Kondensieren werden zusätzlich rund 44 kJ pro Mol Wasser frei, weil sich die Wassermoleküle anziehen. Für 2 mol Wasser sind das rund 88 kJ, also ΔH ≈ −890 kJ/mol. Auch bei Ammoniak und Chlorwasserstoff liegen die Messwerte (−92 und −185 kJ/mol) nur knapp neben den Rechnungen (−93 und −184 kJ/mol).',
      zh: '如果生成的是**液态**水，只做键的计算就不够了：水分子之间相互吸引，凝结时每摩尔水还会额外放出约 44 kJ。2 mol 水约为 88 kJ，于是 ΔH ≈ −890 kJ/mol。对氨和氯化氢，实测值（−92 和 −185 kJ/mol）与计算值（−93 和 −184 kJ/mol）也只差一点。',
      en: 'If **liquid** water forms, the bond calculation alone is no longer enough: on condensing, about 44 kJ more per mole of water is given off because water molecules attract each other. For 2 mol of water that is about 88 kJ, so ΔH ≈ −890 kJ/mol. For ammonia and hydrogen chloride too, the measured values (−92 and −185 kJ/mol) are very close to the calculations (−93 and −184 kJ/mol).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Spalten einer Bindung wird Energie frei.“', zh: '“断开化学键会放出能量。”', en: '"Breaking a bond releases energy."' },
      fix: { de: 'Falsch: Spalten kostet immer Energie. Frei wird sie erst beim Knüpfen. Bei einer exothermen Reaktion stammt die Energie daraus, dass die neuen Bindungen mehr liefern, als das Spalten gekostet hat.', zh: '错误：断键总是需要能量，成键时才放出能量。放热反应的能量来自于：成键放出的比断键消耗的多。', en: 'Wrong: breaking always costs energy. It is given off only on forming. In an exothermic reaction the energy comes from the new bonds giving off more than breaking cost.' }
    },
    {
      claim: { de: '„Werden mehr Bindungen geknüpft als gespalten, ist die Reaktion immer exotherm.“', zh: '“形成的键比断开的键多，反应就一定放热。”', en: '"If more bonds are formed than broken, the reaction is always exothermic."' },
      fix: { de: 'Falsch: Es zählen die Summen der Bindungsenthalpien, nicht die Stückzahlen. Eine starke Bindung wie N≡N kann mehr kosten als mehrere schwächere zusammen.', zh: '错误：要比较的是键焓之和，而不是键的个数。像 N≡N 这样的强键，可能比几个弱键加起来还“贵”。', en: 'Wrong: the sums of the bond enthalpies count, not the number of bonds. One strong bond such as N≡N can cost more than several weaker ones together.' }
    },
    {
      claim: { de: '„Die Rechnung mit Bindungsenthalpien liefert den exakten Wert.“', zh: '“用键焓算出来的就是精确值。”', en: '"The bond enthalpy calculation gives the exact value."' },
      fix: { de: 'Falsch: Viele Tabellenwerte sind Mittelwerte, und sie gelten nur für gasförmige Stoffe. Sie geben eine gute Abschätzung; genauer rechnet man mit Bildungsenthalpien.', zh: '错误：表中很多数值是平均值，而且只适用于气体。它们给出的是较好的估计；要更准确，就用生成焓来计算。', en: 'Wrong: many table values are averages, and they apply only to gases. They give a good estimate; for more accuracy use enthalpies of formation.' }
    },
    {
      claim: { de: '„Vor der Reaktion müssen alle Bindungen zerbrechen, also muss man die ganze Energie zuerst zuführen.“', zh: '“反应前所有的键都得先断开，所以必须先投入全部能量。”', en: '"All bonds must break before reacting, so all that energy must be supplied first."' },
      fix: { de: 'Falsch: Die freien Atome sind nur ein Rechenumweg. In Wirklichkeit läuft die Reaktion meist in Teilschritten ab, und die Aktivierungsenergie ist meist deutlich kleiner.', zh: '错误：自由原子只是计算上的绕行路线。实际反应通常分步进行，活化能通常小得多。', en: 'Wrong: the free atoms are only a detour for calculating. In reality the reaction usually runs in steps, and the activation energy is usually much lower.' }
    }
  ],
  life: {
    de: `Erdgas besteht hauptsächlich aus Methan. Verbrennt es im Heizkessel, werden pro Mol Methan die rund 802 kJ frei, die du berechnet hast, solange das Wasser als Dampf durch den Schornstein geht. **Brennwertkessel** lassen den Dampf kondensieren und nutzen so auch die Kondensationswärme.

Bei Wasserstoff und Chlor genügt ein Blitz aus blauem oder ultraviolettem Licht, damit das Gemisch explosionsartig reagiert (Chlorknallgas): Das Licht spaltet erste Cl₂-Moleküle und startet eine Kettenreaktion.

Die Ammoniaksynthese nach **Haber und Bosch** liefert den Ausgangsstoff für Stickstoffdünger. Ein [[katalysator]] aus Eisen hilft, die starke N≡N-Bindung zu knacken; an der Energiebilanz ΔH ändert er nichts.

Ob eine Reaktion von selbst abläuft, verrät ΔH allein allerdings nicht. Dazu brauchst du die nächste Lektion: **Entropie**.`,
    zh: `天然气的主要成分是甲烷。它在锅炉中燃烧时，只要水以蒸汽形式从烟囱排出，每摩尔甲烷放出你算出的约 802 kJ。**冷凝式锅炉**让水蒸气凝结下来，从而把凝结热也利用起来。

氢气和氯气的混合气体（氯氢爆鸣气）只要受到蓝光或紫外光的强烈照射就会爆炸式反应：光先把一些 Cl₂ 分子打开，引发链反应。

**哈伯-博施法**合成氨，为氮肥提供原料。铁[[katalysator]]帮助打开牢固的 N≡N 键；它并不改变能量收支 ΔH。

不过，仅凭 ΔH 还不能判断反应能否自发进行。为此需要下一课：**熵**。`,
    en: `Natural gas is mainly methane. When it burns in a boiler, the roughly 802 kJ per mole of methane that you calculated are released, as long as the water leaves through the chimney as steam. **Condensing boilers** let the steam condense and so use the heat of condensation too.

A mixture of hydrogen and chlorine needs only a flash of blue or ultraviolet light to react explosively: the light splits some Cl₂ molecules and starts a chain reaction.

**Haber–Bosch** ammonia synthesis supplies the starting material for nitrogen fertiliser. An iron [[katalysator]] helps to crack the strong N≡N bond; it does not change the energy balance ΔH.

Whether a reaction runs by itself is not told by ΔH alone, though. For that you need the next lesson: **Entropy**.`
  },
  quiz: [
    {
      q: { de: 'H₂(g) + Br₂(g) → 2 HBr(g) mit H–H 436, Br–Br 193, H–Br 366 kJ/mol. Wie groß ist ΔH etwa?', zh: 'H₂(g) + Br₂(g) → 2 HBr(g)，H–H 436，Br–Br 193，H–Br 366 kJ/mol。ΔH 大约是多少？', en: 'H₂(g) + Br₂(g) → 2 HBr(g) with H–H 436, Br–Br 193, H–Br 366 kJ/mol. About how large is ΔH?' },
      options: [
        { de: '−103 kJ/mol', zh: '−103 kJ/mol', en: '−103 kJ/mol' },
        { de: '+103 kJ/mol', zh: '+103 kJ/mol', en: '+103 kJ/mol' },
        { de: '+263 kJ/mol', zh: '+263 kJ/mol', en: '+263 kJ/mol' }
      ],
      answer: 0,
      explain: { de: 'Gespalten: 436 + 193 = 629 kJ/mol. Geknüpft: 2 · 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol. Bei +263 wurde nur eine H–Br-Bindung gezählt.', zh: '断开：436 + 193 = 629 kJ/mol。形成：2 · 366 = 732 kJ/mol。ΔH = 629 − 732 = −103 kJ/mol。+263 是只算了一个 H–Br 键。', en: 'Broken: 436 + 193 = 629 kJ/mol. Formed: 2 · 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol. +263 counts only one H–Br bond.' }
    },
    {
      q: { de: 'Für H₂ + Cl₂ → 2 HCl (alles Gase) ergibt die Rechnung ΔH = −184 kJ/mol. Wie groß ist ΔH für die Rückreaktion 2 HCl → H₂ + Cl₂?', zh: '对 H₂ + Cl₂ → 2 HCl（均为气体），计算得 ΔH = −184 kJ/mol。逆反应 2 HCl → H₂ + Cl₂ 的 ΔH 是多少？', en: 'For H₂ + Cl₂ → 2 HCl (all gases) the calculation gives ΔH = −184 kJ/mol. What is ΔH for the reverse reaction 2 HCl → H₂ + Cl₂?' },
      options: [
        { de: '+184 kJ/mol', zh: '+184 kJ/mol', en: '+184 kJ/mol' },
        { de: '−184 kJ/mol', zh: '−184 kJ/mol', en: '−184 kJ/mol' },
        { de: '+92 kJ/mol', zh: '+92 kJ/mol', en: '+92 kJ/mol' }
      ],
      answer: 0,
      explain: { de: 'Gespaltene und geknüpfte Bindungen tauschen die Rollen: 862 − 678 = +184 kJ/mol. Die Rückreaktion ist endotherm.', zh: '断开与形成的键互换：862 − 678 = +184 kJ/mol。逆反应是吸热的。', en: 'Broken and formed bonds swap roles: 862 − 678 = +184 kJ/mol. The reverse reaction is endothermic.' }
    },
    {
      q: { de: 'Warum weicht die Rechnung mit mittleren Bindungsenthalpien oft etwas vom Messwert ab, auch wenn alle Stoffe Gase sind?', zh: '即使所有物质都是气体，为什么用平均键焓的计算常与实测值略有偏差？', en: 'Why is the calculation with mean bond enthalpies often a little off the measured value, even if all substances are gases?' },
      options: [
        { de: 'Dieselbe Bindungsart ist in verschiedenen Molekülen etwas unterschiedlich stark.', zh: '同一种键在不同分子中的强度略有不同。', en: 'The same kind of bond has a slightly different strength in different molecules.' },
        { de: 'Beim Spalten geht ein Teil der Energie verloren.', zh: '断键时有一部分能量丢失了。', en: 'Some energy is lost when bonds break.' },
        { de: 'Die Reaktion nimmt in Wirklichkeit einen anderen Weg.', zh: '实际反应走的是另一条路径。', en: 'The real reaction takes a different path.' }
      ],
      answer: 0,
      explain: { de: 'Die Tabellen enthalten Mittelwerte. Energie geht nicht verloren, und der Weg spielt nach dem Satz von Hess keine Rolle.', zh: '表中给的是平均值。能量不会丢失；按照盖斯定律，路径也不影响结果。', en: 'The tables contain averages. No energy is lost, and by Hess\'s law the path does not matter.' }
    }
  ],
  ledger: [
    { v: 678, calc: () => 436 + 242, note: 'H2 + Cl2 broken' },
    { v: 862, calc: () => 2 * 431, note: 'HCl formed' },
    { v: -184, calc: () => 436 + 242 - 2 * 431, note: 'ΔH HCl' },
    { v: 1652, calc: () => 4 * 413, note: 'C–H' },
    { v: 996, calc: () => 2 * 498, note: 'O=O' },
    { v: 2648, calc: () => 4 * 413 + 2 * 498, note: 'CH4 broken' },
    { v: 1598, calc: () => 2 * 799, note: 'C=O' },
    { v: 1852, calc: () => 4 * 463, note: 'O–H' },
    { v: 3450, calc: () => 2 * 799 + 4 * 463, note: 'CH4 formed' },
    { v: -802, calc: () => 2648 - 3450, note: 'ΔH CH4' },
    { v: 2253, calc: () => 945 + 3 * 436, note: 'NH3 broken' },
    { v: 2346, calc: () => 6 * 391, note: 'NH3 formed' },
    { v: -93, calc: () => 2253 - 2346, note: 'ΔH NH3' },
    { v: 88, calc: () => 2 * 44, note: 'condensation of 2 mol water' },
    { v: -890, calc: () => -802 - 2 * 44, note: 'ΔH with liquid water' },
    { v: -103, calc: () => 436 + 193 - 2 * 366, note: 'quiz HBr' },
    { v: 629, calc: () => 436 + 193, note: 'quiz broken' },
    { v: 732, calc: () => 2 * 366, note: 'quiz formed' },
    { v: 263, calc: () => 436 + 193 - 366, note: 'quiz distractor: one H–Br only' }
  ]
});
