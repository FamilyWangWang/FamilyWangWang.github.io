/* R-C09 · Wissen: CO₂ aus dem Tank / 油箱里的 CO₂ / CO₂ from the tank */
Lab.deep({
  id: 'R-C09',
  lead: {
    de: 'Aus **1 kg Benzin** entstehen beim Verbrennen rund **3 kg CO₂**. Das geht, weil nicht nur das Benzin im CO₂ steckt: Jedes Kohlenstoffatom holt sich zwei Sauerstoffatome aus der Luft. Und diese machen den größten Teil der Masse aus.',
    zh: '**1 kg 汽油**燃烧后生成约 **3 kg CO₂**。原因是 CO₂ 里不只有汽油的成分：每个碳原子还要从空气中取来两个氧原子，而这些氧原子占了质量的大部分。',
    en: 'Burning **1 kg of petrol** produces about **3 kg of CO₂**. This is possible because the CO₂ does not come from the petrol alone: every carbon atom takes two oxygen atoms from the air, and these make up most of the mass.'
  },
  seen: {
    de: `**Der Tank.** Im Labor steht ein Tank, daneben eine graue, durchsichtige Kugel für das CO₂. Je mehr CO₂ entsteht, desto größer ist die Kugel. Im Diagramm gehören zwei Geraden zu Benzin und Diesel, eine gestrichelte Linie markiert 100 kg CO₂.

**Deine Vorhersage.** Du hast geschätzt, wie viel CO₂ aus 1 kg Benzin (als Octan gerechnet) entsteht. Richtig sind etwa 3,09 kg.

**Was die Anzeige verrät.** Unter den Reglern steht zu jeder Menge, wie viel der Kraftstoff wiegt, wie viel CO₂ daraus wird und wie weit ein Auto damit bei einem Verbrauch von 6 L je 100 km käme. Mit 40 L wären das 667 km.

**Die 100-kg-Marke mit Benzin.** Du hast die getankte Menge in Schritten von 5 L verändert. Mit 40 L sind es noch 92,6 kg CO₂, mit 45 L schon 104,2 kg.

**Die 100-kg-Marke mit Diesel.** Nach dem Umschalten reichten weniger Liter:

<table><tr><th>Kraftstoff</th><th>Menge</th><th>Masse des Kraftstoffs</th><th>CO₂</th></tr><tr><td>Benzin</td><td>40 L</td><td>30,00 kg</td><td>92,6 kg</td></tr><tr><td>Benzin</td><td>45 L</td><td>33,75 kg</td><td>104,2 kg</td></tr><tr><td>Diesel</td><td>35 L</td><td>29,05 kg</td><td>90,5 kg</td></tr><tr><td>Diesel</td><td>40 L</td><td>33,20 kg</td><td>103,4 kg</td></tr></table>

In jeder Zeile ist das CO₂ viel schwerer als der Kraftstoff.`,
    zh: `**油箱。** 实验室里有一个油箱，旁边是一个代表 CO₂ 的灰色半透明球。生成的 CO₂ 越多，球越大。图表里两条直线分别表示汽油和柴油，一条虚线标出 100 kg CO₂。

**你的预测。** 你估计了 1 kg 汽油（按辛烷计）生成多少 CO₂。正确答案约为 3.09 kg。

**读数告诉你什么。** 滑块下方对每个加油量都显示燃料有多重、生成多少 CO₂，以及按每 100 km 耗油 6 L 能行驶多远。40 L 可以行驶 667 km。

**汽油的 100 kg 界线。** 你以 5 L 为一档改变加油量。40 L 时是 92.6 kg CO₂，45 L 时已经是 104.2 kg。

**柴油的 100 kg 界线。** 换成柴油后，需要的升数更少：

<table><tr><th>燃料</th><th>加油量</th><th>燃料质量</th><th>CO₂</th></tr><tr><td>汽油</td><td>40 L</td><td>30.00 kg</td><td>92.6 kg</td></tr><tr><td>汽油</td><td>45 L</td><td>33.75 kg</td><td>104.2 kg</td></tr><tr><td>柴油</td><td>35 L</td><td>29.05 kg</td><td>90.5 kg</td></tr><tr><td>柴油</td><td>40 L</td><td>33.20 kg</td><td>103.4 kg</td></tr></table>

每一行里，CO₂ 都比燃料重得多。`,
    en: `**The tank.** In the lab there is a tank, and next to it a grey, see-through sphere for the CO₂. The more CO₂ forms, the bigger the sphere. In the diagram two straight lines belong to petrol and diesel, and a dashed line marks 100 kg of CO₂.

**Your prediction.** You estimated how much CO₂ comes from 1 kg of petrol (calculated as octane). The right value is about 3.09 kg.

**What the readout tells you.** Below the controls it shows for every amount how much the fuel weighs, how much CO₂ it gives, and how far a car would get with it at 6 L per 100 km. With 40 L that would be 667 km.

**The 100 kg mark with petrol.** You changed the amount filled in steps of 5 L. With 40 L there are still only 92.6 kg of CO₂, with 45 L already 104.2 kg.

**The 100 kg mark with diesel.** After switching, fewer litres were enough:

<table><tr><th>Fuel</th><th>Amount</th><th>Mass of fuel</th><th>CO₂</th></tr><tr><td>Petrol</td><td>40 L</td><td>30.00 kg</td><td>92.6 kg</td></tr><tr><td>Petrol</td><td>45 L</td><td>33.75 kg</td><td>104.2 kg</td></tr><tr><td>Diesel</td><td>35 L</td><td>29.05 kg</td><td>90.5 kg</td></tr><tr><td>Diesel</td><td>40 L</td><td>33.20 kg</td><td>103.4 kg</td></tr></table>

In every row the CO₂ is far heavier than the fuel.`
  },
  why: {
    de: `**Woraus besteht Benzin?** Benzin ist ein Gemisch vieler [[kohlenwasserstoff|Kohlenwasserstoffe]]. Das sind Stoffe, deren Moleküle aus Kohlenstoff (C) und Wasserstoff (H) aufgebaut sind. Zum Rechnen nimmt man einen typischen Vertreter: Octan, C₈H₁₈. Ein Molekül hat also 8 C-Atome und 18 H-Atome.

**Was passiert bei der [[verbrennung]]?** Die Moleküle werden zerlegt, und die Atome ordnen sich neu. Sie verbinden sich mit Sauerstoff aus der Luft. Aus jedem C-Atom wird ein CO₂-Molekül, aus je zwei H-Atomen ein Wassermolekül:

2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O

Kein Atom geht verloren und keines entsteht neu. Links und rechts stehen 16 C-Atome, 36 H-Atome und 50 O-Atome.

**Warum wird es so schwer?** Ein C-Atom hat die Massenzahl 12, ein O-Atom 16. Im Benzin reist der Kohlenstoff fast ohne Gepäck: Die kleinen H-Atome wiegen sehr wenig. Im CO₂ hängen an jedem C-Atom zwei O-Atome mit zusammen 32. Aus 12 g Kohlenstoff werden so 44 g CO₂.

**Vergleich:** Du gehst mit einem leeren Korb zum Markt und kommst mit einem vollen zurück. Der Korb ist nicht „gewachsen“, du hast unterwegs etwas eingeladen. Der Kohlenstoff lädt Sauerstoff ein.

**Die Massenbilanz.** Für 114 g Octan braucht man 400 g Sauerstoff. Es entstehen 352 g CO₂ und 162 g Wasser. Vorher sind es 514 g, nachher auch. Die [[massenerhaltung]] gilt also. Man muss nur alle Stoffe mitzählen, auch die unsichtbaren Gase.

**Wie viel Gas ist das?** Kilogramm kann man sich bei einem Gas schwer vorstellen. Deshalb hilft das [[molares_volumen|molare Volumen]]: 1 mol Gas nimmt bei Zimmertemperatur und normalem Luftdruck etwa 24 L ein, und 1 mol CO₂ wiegt 44 g. Die 92,6 kg CO₂ aus 40 L Benzin sind rund 2 100 mol. Das sind etwa 50 Kubikmeter Gas, ungefähr so viel Luft, wie in ein Zimmer mit 20 m² Grundfläche passt. Die Kugel im Labor ist also nur ein Symbol: Ihre Größe zeigt, ob es mehr oder weniger ist, nicht das wahre Volumen.

**Modell und Wirklichkeit.** Das Labor rechnet mit vollständiger Verbrennung und mit nur einem Stoff je Kraftstoff: Octan für Benzin, C₁₆H₃₄ für Diesel. Echte Kraftstoffe sind Gemische und enthalten manchmal Biokraftstoff. Ein echter Motor bildet außerdem kleine Mengen Kohlenstoffmonooxid, Ruß und andere Stoffe. Die Zahlen sind deshalb gute Näherungen.`,
    zh: `**汽油由什么组成？** 汽油是多种[[kohlenwasserstoff]]的混合物。烃的分子由碳（C）和氢（H）组成。计算时取一个典型代表：辛烷 C₈H₁₈。一个分子有 8 个 C 原子和 18 个 H 原子。

**[[verbrennung]]时发生什么？** 分子被拆开，原子重新组合，与空气中的氧结合。每个 C 原子变成一个 CO₂ 分子，每两个 H 原子变成一个水分子：

2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O

没有原子消失，也没有原子凭空产生。左右两边都是 16 个 C 原子、36 个 H 原子和 50 个 O 原子。

**为什么变得这么重？** C 原子的质量数是 12，O 原子是 16。在汽油里，碳几乎是“轻装上路”：小小的 H 原子很轻。在 CO₂ 里，每个 C 原子带着两个 O 原子，合计 32。于是 12 g 碳变成了 44 g CO₂。

**比方：** 你提着空篮子去市场，回来时篮子是满的。篮子并没有“长大”，是你在路上装了东西。碳装上的就是氧。

**质量账。** 114 g 辛烷需要 400 g 氧气，生成 352 g CO₂ 和 162 g 水。反应前是 514 g，反应后也是。所以[[massenerhaltung]]成立，只是要把所有物质都算上，包括看不见的气体。

**这是多少气体？** 气体的千克数很难想象，这时[[molares_volumen]]就很有用：在室温和正常气压下，1 mol 气体约占 24 L，而 1 mol CO₂ 重 44 g。40 L 汽油产生的 92.6 kg CO₂ 约为 2 100 mol，也就是约 50 立方米气体，大致相当于一间 20 m² 房间的容积。所以实验室里的球只是示意：它的大小表示多与少，并不是真实体积。

**模型与现实。** 实验室按完全燃烧计算，每种燃料只用一种物质代表：汽油用辛烷，柴油用 C₁₆H₃₄。真实的燃料是混合物，有时还掺有生物燃料。真实的发动机还会产生少量一氧化碳、炭黑等物质。所以这些数值是很好的近似值。`,
    en: `**What is petrol made of?** Petrol is a mixture of many [[kohlenwasserstoff|hydrocarbons]]. These are substances whose molecules are built from carbon (C) and hydrogen (H). For calculations we take a typical member: octane, C₈H₁₈. So one molecule has 8 C atoms and 18 H atoms.

**What happens in [[verbrennung]]?** The molecules are taken apart and the atoms rearrange. They combine with oxygen from the air. Each C atom becomes one CO₂ molecule, and every two H atoms become one water molecule:

2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O

No atom is lost and none is newly created. Both sides have 16 C atoms, 36 H atoms and 50 O atoms.

**Why does it get so heavy?** A C atom has mass number 12, an O atom 16. In petrol the carbon travels almost without luggage: the small H atoms weigh very little. In CO₂ each C atom carries two O atoms, 32 together. In this way 12 g of carbon become 44 g of CO₂.

**Comparison:** you go to the market with an empty basket and come back with a full one. The basket has not "grown"; you loaded something on the way. The carbon loads oxygen.

**The mass balance.** 114 g of octane need 400 g of oxygen. They give 352 g of CO₂ and 162 g of water. Before there are 514 g, and afterwards too. So [[massenerhaltung]] holds. You just have to count all substances, including the invisible gases.

**How much gas is that?** Kilograms are hard to picture for a gas. Here the [[molares_volumen|molar volume]] helps: at room temperature and normal air pressure 1 mol of gas takes up about 24 L, and 1 mol of CO₂ weighs 44 g. The 92.6 kg of CO₂ from 40 L of petrol are about 2,100 mol. That is about 50 cubic metres of gas, roughly the space inside a room with 20 m² of floor. So the sphere in the lab is only a symbol: its size shows whether there is more or less, not the true volume.

**Model and reality.** The lab assumes complete combustion and only one substance per fuel: octane for petrol, C₁₆H₃₄ for diesel. Real fuels are mixtures and sometimes contain biofuel. A real engine also forms small amounts of carbon monoxide, soot and other substances. So the numbers are good approximations.`
  },
  formula: {
    intro: {
      de: 'So kommst du von Litern zu Kilogramm CO₂: erst die Masse des Kraftstoffs über die [[dichte]], dann mit dem Massenverhältnis aus der Reaktionsgleichung.',
      zh: '从升数算出 CO₂ 的千克数：先用[[dichte]]求燃料质量，再乘以由化学方程式得出的质量比。',
      en: 'This is how you get from litres to kilograms of CO₂: first the mass of the fuel using the [[dichte]], then the mass ratio from the chemical equation.'
    },
    eq: {
      de: 'm = ϱ · V    m(CO₂) = m · f',
      zh: 'm = ϱ · V    m(CO₂) = m · f',
      en: 'm = ϱ · V    m(CO₂) = m · f'
    },
    read: {
      de: '„Masse gleich Dichte mal Volumen; Masse des CO₂ gleich Masse des Kraftstoffs mal f.“',
      zh: '“质量等于密度乘以体积；CO₂ 的质量等于燃料质量乘以 f。”',
      en: '"Mass equals density times volume; mass of CO₂ equals mass of fuel times f."'
    },
    symbols: [
      ['V', { de: 'getankte Menge, in L', zh: '加油量，单位 L', en: 'amount filled, in L' }],
      ['ϱ', { de: 'Dichte: Benzin 0,75 kg/L, Diesel 0,83 kg/L', zh: '密度：汽油 0.75 kg/L，柴油 0.83 kg/L', en: 'density: petrol 0.75 kg/L, diesel 0.83 kg/L' }],
      ['m', { de: 'Masse des Kraftstoffs, in kg', zh: '燃料质量，单位 kg', en: 'mass of the fuel, in kg' }],
      ['f', { de: 'kg CO₂ je kg Kraftstoff: Benzin 352 : 114 ≈ 3,09, Diesel 704 : 226 ≈ 3,12', zh: '每 kg 燃料生成的 CO₂ 千克数：汽油 352 ÷ 114 ≈ 3.09，柴油 704 ÷ 226 ≈ 3.12', en: 'kg of CO₂ per kg of fuel: petrol 352 ÷ 114 ≈ 3.09, diesel 704 ÷ 226 ≈ 3.12' }],
      ['m(CO₂)', { de: 'Masse des Kohlenstoffdioxids, in kg', zh: '二氧化碳的质量，单位 kg', en: 'mass of the carbon dioxide, in kg' }]
    ],
    example: {
      de: '45 L Benzin: m = 0,75 kg/L · 45 L = 33,75 kg. Dann m(CO₂) = 33,75 kg · 352 : 114 ≈ 104,2 kg. Pro Liter sind das etwa 2,3 kg, beim Diesel etwa 2,6 kg.',
      zh: '45 L 汽油：m = 0.75 kg/L · 45 L = 33.75 kg。于是 m(CO₂) = 33.75 kg · 352 ÷ 114 ≈ 104.2 kg。每升约 2.3 kg，柴油每升约 2.6 kg。',
      en: '45 L of petrol: m = 0.75 kg/L · 45 L = 33.75 kg. Then m(CO₂) = 33.75 kg · 352 ÷ 114 ≈ 104.2 kg. That is about 2.3 kg per litre, and about 2.6 kg for diesel.'
    },
    deeper: {
      de: 'Woher kommen 352 und 114? Die [[molare_masse|molare Masse]] von Octan ist 8 · 12 + 18 · 1 = 114 g/mol, die von CO₂ ist 12 + 2 · 16 = 44 g/mol. 1 mol Octan liefert 8 mol CO₂, also 8 · 44 g = 352 g. Bei C₁₆H₃₄ sind es 16 · 44 g = 704 g aus 226 g. Diesel liefert je Liter vor allem deshalb mehr, weil er dichter ist. Je Kilogramm ist der Unterschied klein.',
      zh: '352 和 114 从哪里来？辛烷的[[molare_masse]]是 8 · 12 + 18 · 1 = 114 g/mol，CO₂ 是 12 + 2 · 16 = 44 g/mol。1 mol 辛烷生成 8 mol CO₂，即 8 · 44 g = 352 g。C₁₆H₃₄ 则是 226 g 生成 16 · 44 g = 704 g。柴油每升生成更多 CO₂，主要因为它密度大。按每千克算，差别很小。',
      en: 'Where do 352 and 114 come from? The [[molare_masse|molar mass]] of octane is 8 · 12 + 18 · 1 = 114 g/mol, that of CO₂ is 12 + 2 · 16 = 44 g/mol. 1 mol of octane gives 8 mol of CO₂, that is 8 · 44 g = 352 g. For C₁₆H₃₄ it is 16 · 44 g = 704 g from 226 g. Diesel gives more per litre mainly because it is denser. Per kilogram the difference is small.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Aus 1 kg Benzin kann höchstens 1 kg Abgas entstehen.“', zh: '“1 kg 汽油最多只能产生 1 kg 废气。”', en: '"1 kg of petrol can give at most 1 kg of exhaust gas."' },
      fix: { de: 'Der Sauerstoff aus der Luft kommt dazu. Die Masse der Produkte ist so groß wie die von Benzin und Sauerstoff zusammen.', zh: '还要加上空气中的氧。产物的质量等于汽油和氧气质量之和。', en: 'The oxygen from the air is added. The mass of the products equals that of petrol and oxygen together.' }
    },
    {
      claim: { de: '„CO₂ ist ein Gas und wiegt deshalb nichts.“', zh: '“CO₂ 是气体，所以没有质量。”', en: '"CO₂ is a gas, so it weighs nothing."' },
      fix: { de: 'Auch Gase bestehen aus Teilchen mit Masse. CO₂ ist sogar dichter als Luft. Man merkt es nur nicht, weil es unsichtbar ist und sich verteilt.', zh: '气体同样由有质量的粒子组成。CO₂ 的密度甚至比空气大。只是因为它看不见又会散开，我们察觉不到。', en: 'Gases also consist of particles with mass. CO₂ is even denser than air. You just do not notice it, because it is invisible and spreads out.' }
    },
    {
      claim: { de: '„Beim Verbrennen wird das Benzin vernichtet.“', zh: '“燃烧时汽油被消灭了。”', en: '"Burning destroys the petrol."' },
      fix: { de: 'Der Stoff Benzin ist danach weg, seine Atome aber nicht. Sie stecken jetzt in CO₂ und Wasser.', zh: '汽油这种物质确实不存在了，但它的原子还在，现在进入了 CO₂ 和水。', en: 'The substance petrol is gone afterwards, but its atoms are not. They are now part of CO₂ and water.' }
    },
    {
      claim: { de: '„Ein sauber eingestellter Motor stößt kein CO₂ aus.“', zh: '“调校良好的发动机不排放 CO₂。”', en: '"A well-tuned engine emits no CO₂."' },
      fix: { de: 'CO₂ ist das normale Produkt der vollständigen Verbrennung. Weniger CO₂ gibt es nur, wenn weniger kohlenstoffhaltiger Kraftstoff verbrannt wird.', zh: 'CO₂ 是完全燃烧的正常产物。只有少烧含碳燃料，CO₂ 才会减少。', en: 'CO₂ is the normal product of complete combustion. You only get less CO₂ by burning less carbon-containing fuel.' }
    }
  ],
  life: {
    de: `**Auto:** Braucht ein Auto 6 L Benzin auf 100 km, entstehen dabei rund 13,9 kg CO₂, also etwa 139 g je Kilometer. Bei 10 000 km im Jahr sind das ungefähr 1 390 kg. Wer kurze Wege zu Fuß geht oder mit dem Rad fährt, spart dieses CO₂.

**Klima:** CO₂ ist ein [[treibhausgas]]. Stammt der Kohlenstoff aus Erdöl, lag er Millionen Jahre unter der Erde und kommt jetzt zusätzlich in die Atmosphäre.

**Heizen:** Auch Heizöl und Erdgas enthalten Kohlenstoff. Beim Verbrennen entsteht daraus ebenfalls CO₂.

**Wie geht es weiter?** In der nächsten Lektion „Atemluft in der Raumkapsel: Lithiumhydroxid bindet CO₂“ siehst du, wie man CO₂ aus der Luft wieder einfängt.`,
    zh: `**汽车：** 一辆车每 100 km 耗 6 L 汽油，会产生约 13.9 kg CO₂，即每公里约 139 g。一年行驶 10 000 km，大约就是 1 390 kg。短途改为步行或骑车，就能少排放这部分 CO₂。

**气候：** CO₂ 是一种[[treibhausgas]]。来自石油的碳在地下埋了数百万年，现在额外进入了大气。

**取暖：** 取暖油和天然气也含碳，燃烧时同样生成 CO₂。

**接下来学什么？** 在下一课“太空舱里的呼吸空气：氢氧化锂吸收 CO₂”中，你会看到怎样把空气中的 CO₂ 重新捕捉起来。`,
    en: `**Cars:** If a car uses 6 L of petrol per 100 km, about 13.9 kg of CO₂ form, roughly 139 g per kilometre. At 10,000 km a year that is about 1,390 kg. Walking or cycling short distances avoids this CO₂.

**Climate:** CO₂ is a [[treibhausgas]]. Carbon from crude oil lay underground for millions of years and now enters the atmosphere in addition.

**Heating:** Heating oil and natural gas also contain carbon. Burning them produces CO₂ as well.

**What comes next?** In the next lesson, "Breathing air in the space capsule: lithium hydroxide binds CO₂", you will see how CO₂ can be captured from the air again.`
  },
  quiz: [
    {
      q: { de: '12 g reiner Kohlenstoff verbrennen vollständig zu CO₂ (C: 12, O: 16). Wie viel CO₂ entsteht?', zh: '12 g 纯碳完全燃烧生成 CO₂（C：12，O：16）。生成多少 CO₂？', en: '12 g of pure carbon burn completely to CO₂ (C: 12, O: 16). How much CO₂ forms?' },
      options: [
        { de: '44 g', zh: '44 g', en: '44 g' },
        { de: '12 g', zh: '12 g', en: '12 g' },
        { de: '28 g', zh: '28 g', en: '28 g' }
      ],
      answer: 0,
      explain: { de: 'Zu 12 g Kohlenstoff kommen 2 · 16 g = 32 g Sauerstoff, zusammen 44 g.', zh: '12 g 碳加上 2 · 16 g = 32 g 氧，共 44 g。', en: 'To 12 g of carbon, 2 · 16 g = 32 g of oxygen are added, 44 g in total.' }
    },
    {
      q: { de: 'Wohin gelangen die H-Atome des Octans bei vollständiger Verbrennung?', zh: '完全燃烧时，辛烷中的 H 原子到哪里去了？', en: 'In complete combustion, where do the H atoms of octane end up?' },
      options: [
        { de: 'in Wassermoleküle', zh: '进入水分子', en: 'in water molecules' },
        { de: 'in die CO₂-Moleküle', zh: '进入 CO₂ 分子', en: 'in the CO₂ molecules' },
        { de: 'sie verschwinden', zh: '它们消失了', en: 'they disappear' }
      ],
      answer: 0,
      explain: { de: 'Aus 18 H-Atomen werden 9 Wassermoleküle H₂O. CO₂ enthält keinen Wasserstoff.', zh: '18 个 H 原子组成 9 个 H₂O 分子。CO₂ 不含氢。', en: 'The 18 H atoms form 9 water molecules, H₂O. CO₂ contains no hydrogen.' }
    },
    {
      q: { de: 'Ein Tank wird mit 20 L Benzin gefüllt (0,75 kg/L, gerechnet als Octan). Wie viel CO₂ entsteht bei vollständiger Verbrennung ungefähr?', zh: '油箱加入 20 L 汽油（0.75 kg/L，按辛烷计）。完全燃烧大约生成多少 CO₂？', en: 'A tank is filled with 20 L of petrol (0.75 kg/L, calculated as octane). About how much CO₂ forms in complete combustion?' },
      options: [
        { de: 'etwa 46 kg', zh: '约 46 kg', en: 'about 46 kg' },
        { de: 'etwa 15 kg', zh: '约 15 kg', en: 'about 15 kg' },
        { de: 'etwa 62 kg', zh: '约 62 kg', en: 'about 62 kg' }
      ],
      answer: 0,
      explain: { de: '20 L wiegen 15 kg. 15 kg · 3,09 ≈ 46 kg. 62 kg erhält man, wenn man fälschlich die Liter als Kilogramm nimmt.', zh: '20 L 重 15 kg。15 kg · 3.09 ≈ 46 kg。如果错把升数当作千克数，就会得到 62 kg。', en: '20 L weigh 15 kg. 15 kg · 3.09 ≈ 46 kg. You get 62 kg if you wrongly treat the litres as kilograms.' }
    }
  ],
  ledger: [
    { v: 667, calc: () => 40 / 6 * 100, note: 'range km, 40 L' },
    { v: 2100, calc: () => Math.round(40 * 0.75 * 352 / 114 * 1000 / 44 / 100) * 100, note: 'mol CO2 from 40 L' },
    { v: 50, calc: () => Math.round(40 * 0.75 * 352 / 114 * 1000 / 44 * 24 / 1000 / 10) * 10, note: 'm3 CO2 from 40 L' },
    { v: 20, calc: () => 50 / 2.5, note: 'floor area m2 of a 50 m3 room, height 2.5 m' },
    { v: 3.09, calc: () => 352 / 114, note: 'kg CO2 per kg octane' },
    { v: 3.12, calc: () => 704 / 226, note: 'kg CO2 per kg cetane' },
    { v: 92.6, calc: () => 40 * 0.75 * 352 / 114, note: 'kg CO2, 40 L petrol' },
    { v: 104.2, calc: () => 45 * 0.75 * 352 / 114, note: 'kg CO2, 45 L petrol' },
    { v: 90.5, calc: () => 35 * 0.83 * 704 / 226, note: 'kg CO2, 35 L diesel' },
    { v: 103.4, calc: () => 40 * 0.83 * 704 / 226, note: 'kg CO2, 40 L diesel' },
    { v: 30.00, calc: () => 40 * 0.75, note: 'kg petrol in 40 L' },
    { v: 33.75, calc: () => 45 * 0.75, note: 'kg petrol in 45 L' },
    { v: 29.05, calc: () => 35 * 0.83, note: 'kg diesel in 35 L' },
    { v: 33.20, calc: () => 40 * 0.83, note: 'kg diesel in 40 L' },
    { v: 400, calc: () => 12.5 * 32, note: 'g O2 per 114 g octane' },
    { v: 352, calc: () => 8 * 44, note: 'g CO2 per mol octane' },
    { v: 162, calc: () => 9 * 18, note: 'g water per mol octane' },
    { v: 514, calc: () => 114 + 400, note: 'total mass, g' },
    { v: 704, calc: () => 16 * 44, note: 'g CO2 per mol cetane' },
    { v: 114, calc: () => 8 * 12 + 18, note: 'molar mass octane' },
    { v: 226, calc: () => 16 * 12 + 34, note: 'molar mass cetane' },
    { v: 44, calc: () => 12 + 32, note: 'molar mass CO2' },
    { v: 2.3, calc: () => 0.75 * 352 / 114, note: 'kg CO2 per L petrol' },
    { v: 2.6, calc: () => 0.83 * 704 / 226, note: 'kg CO2 per L diesel' },
    { v: 13.9, calc: () => 6 * 0.75 * 352 / 114, note: 'kg CO2 per 100 km' },
    { v: 139, calc: () => 6 * 0.75 * 352 / 114 * 10, note: 'g CO2 per km' },
    { v: 1390, calc: () => Math.round(600 * 0.75 * 352 / 114 / 10) * 10, note: 'kg CO2 for 10 000 km' },
    { v: 46, calc: () => 20 * 0.75 * 352 / 114, note: 'kg CO2 from 20 L' },
    { v: 62, calc: () => 20 * 352 / 114, note: 'wrong option, litres as kg' }
  ]
});
