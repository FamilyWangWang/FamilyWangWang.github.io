/* R-B03 · Wissen: Reaktionsgleichungen ausgleichen / 配平化学方程式 / Balancing chemical equations */
Lab.deep({
  id: 'R-B03',
  lead: {
    de: 'Bei einer Reaktion werden die [[atom]]e nur neu verbunden. Darum muss in der Reaktionsgleichung jede Atomsorte links und rechts **gleich oft** vorkommen.',
    zh: '在化学反应中，[[atom]]只是重新组合。所以在化学方程式里，每种原子在左右两边的个数必须**相同**。',
    en: 'In a reaction [[atom]]s are only joined up differently. So in the chemical equation every kind of atom must occur **equally often** on the left and on the right.'
  },
  seen: {
    de: `**Wasser.** Vor dem Pfeil standen die Ausgangsstoffe ([[edukt]]e), dahinter blass das [[produkt_chem]]. Weiße Kugeln waren H-Atome, rote O-Atome. Zuerst hatte jeder Stoff die Anzahl 1. Die Tabelle zeigte bei O links 2, rechts 1. Mit 2 H₂, 1 O₂ und 2 H₂O stimmte sie. Dann hast du auf „▶ Reagieren lassen“ gedrückt: Die Atome flogen im Bogen von links nach rechts und bildeten dort die neuen [[molekuel|Moleküle]]. Erst dann waren die Produkte kräftig zu sehen; kein Atom blieb übrig.

**Ammoniak und Methan.** Danach hast du zwei weitere Gleichungen ausgeglichen:

<table><tr><th>Gleichung</th><th>Atome links und rechts</th></tr><tr><td>2 H₂ + O₂ → 2 H₂O</td><td>4 H, 2 O</td></tr><tr><td>N₂ + 3 H₂ → 2 NH₃</td><td>2 N, 6 H</td></tr><tr><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td><td>1 C, 4 H, 4 O</td></tr></table>`,
    zh: `**水。** 箭头前面是[[edukt]]，后面是颜色很淡的[[produkt_chem]]。白球是 H 原子，红球是 O 原子。一开始每种物质的个数都是 1。表格显示 O 左边 2 个，右边 1 个。取 2 个 H₂、1 个 O₂ 和 2 个 H₂O 时，两边就一致了。然后你点了“▶ 让它反应”：原子沿弧线从左边飞到右边，在那里组成新的[[molekuel]]。这时生成物才清晰显示出来；没有一个原子剩下。

**氨和甲烷。** 接着你又配平了两个方程式：

<table><tr><th>方程式</th><th>左右两边的原子</th></tr><tr><td>2 H₂ + O₂ → 2 H₂O</td><td>4 个 H，2 个 O</td></tr><tr><td>N₂ + 3 H₂ → 2 NH₃</td><td>2 个 N，6 个 H</td></tr><tr><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td><td>1 个 C，4 个 H，4 个 O</td></tr></table>`,
    en: `**Water.** Before the arrow stood the starting substances ([[edukt]]s), after it the [[produkt_chem]], still pale. White balls were H atoms, red ones O atoms. At first every substance had the number 1. The table showed O: 2 on the left, 1 on the right. With 2 H₂, 1 O₂ and 2 H₂O it matched. Then you pressed "▶ Let it react": the atoms flew in arcs from left to right and formed the new [[molekuel|molecules]] there. Only then did the products appear solid; no atom was left over.

**Ammonia and methane.** After that you balanced two more equations:

<table><tr><th>Equation</th><th>atoms on the left and right</th></tr><tr><td>2 H₂ + O₂ → 2 H₂O</td><td>4 H, 2 O</td></tr><tr><td>N₂ + 3 H₂ → 2 NH₃</td><td>2 N, 6 H</td></tr><tr><td>CH₄ + 2 O₂ → CO₂ + 2 H₂O</td><td>1 C, 4 H, 4 O</td></tr></table>`
  },
  why: {
    de: `**Atome gehen nicht verloren.** Bei einer chemischen Reaktion trennen sich Atome und verbinden sich neu. Keines verschwindet, keines entsteht, und aus Sauerstoff wird nicht plötzlich Kohlenstoff. Deshalb bleibt auch die Gesamtmasse gleich ([[massenerhaltung]]), wenn nichts entweichen oder dazukommen kann.

**Vergleich:** Du baust ein Modell aus Bausteinen auseinander und setzt aus denselben Steinen etwas Neues zusammen. Am Ende darf kein Stein fehlen und keiner übrig sein.

**Zwei Arten von Zahlen.** Die kleine Zahl in der Formel (der Index) sagt, wie viele Atome in **einem** Teilchen stecken. Sie gehört zum Stoff: H₂O ist Wasser, H₂O₂ ist Wasserstoffperoxid. Die große Zahl davor (der [[koeffizient]]) sagt, **wie viele** Teilchen man nimmt. Nur sie darfst du ändern.

**So gehst du vor:**
<ul><li>Schreibe die richtigen Formeln auf und ändere sie nicht mehr.</li><li>Zähle jede Atomsorte links und rechts.</li><li>Beginne mit einer Atomsorte, die links und rechts in nur je einem Stoff steckt. Atomsorten, die in mehreren Stoffen vorkommen, kommen zuletzt.</li><li>Zähle am Ende alles noch einmal und prüfe, ob sich alle Koeffizienten durch dieselbe Zahl teilen lassen.</li></ul>`,
    zh: `**原子不会丢失。** 化学反应时，原子彼此分开，再重新结合。没有原子消失，也没有原子凭空产生，氧也不会突然变成碳。因此，只要没有东西能跑掉或进来，总质量也保持不变（[[massenerhaltung]]）。

**比方：** 你把一个积木模型拆开，再用同样的积木拼出新的东西。最后不能少一块，也不能多一块。

**两种数字。** 化学式里的小数字（下标）表示**一个**粒子里有几个原子。它属于这种物质本身：H₂O 是水，H₂O₂ 是过氧化氢。前面的大数字（[[koeffizient]]）表示取**多少个**粒子。只有它可以改。

**配平步骤：**
<ul><li>写出正确的化学式，之后不再改动。</li><li>分别数出左右两边每种原子的个数。</li><li>先从左右两边都只出现在一种物质里的原子开始。在好几种物质里出现的原子最后再配。</li><li>最后全部再数一遍，并检查所有系数能否被同一个数整除。</li></ul>`,
    en: `**Atoms do not get lost.** In a chemical reaction atoms separate and join up anew. None disappears, none appears, and oxygen does not suddenly turn into carbon. So the total mass also stays the same ([[massenerhaltung]]) if nothing can escape or be added.

**Comparison:** you take a model made of building bricks apart and build something new from the same bricks. In the end no brick may be missing and none left over.

**Two kinds of numbers.** The small number in a formula (the subscript) says how many atoms are in **one** particle. It belongs to the substance: H₂O is water, H₂O₂ is hydrogen peroxide. The big number in front (the [[koeffizient]]) says **how many** particles you take. Only this one may you change.

**How to proceed:**
<ul><li>Write down the correct formulas and do not change them any more.</li><li>Count every kind of atom on the left and on the right.</li><li>Start with a kind of atom that is in only one substance on each side. Kinds of atoms that occur in several substances come last.</li><li>At the end count everything again and check whether all coefficients can be divided by the same number.</li></ul>`
  },
  formula: {
    intro: {
      de: 'In einer ausgeglichenen Gleichung gilt für jede Atomsorte einzeln: links so viele wie rechts.',
      zh: '在配平的方程式中，对每一种原子分别都有：左边的个数等于右边的个数。',
      en: 'In a balanced equation this holds for each kind of atom separately: as many on the left as on the right.'
    },
    eq: {
      de: 'Atome einer Sorte in einem Stoff = Koeffizient · Index    CH₄ + 2 O₂ → CO₂ + 2 H₂O',
      zh: '一种物质中某种原子的个数 = 系数 × 下标    CH₄ + 2 O₂ → CO₂ + 2 H₂O',
      en: 'atoms of one kind in one substance = coefficient · subscript    CH₄ + 2 O₂ → CO₂ + 2 H₂O'
    },
    read: {
      de: '„Ein Methanmolekül und zwei Sauerstoffmoleküle reagieren zu einem Kohlenstoffdioxidmolekül und zwei Wassermolekülen.“',
      zh: '“一个甲烷分子和两个氧分子反应，生成一个二氧化碳分子和两个水分子。”',
      en: '"One methane molecule and two oxygen molecules react to form one carbon dioxide molecule and two water molecules."'
    },
    symbols: [
      [{ de: 'Koeffizient', zh: '系数', en: 'coefficient' }, { de: 'Anzahl der Teilchen; eine 1 schreibt man nicht', zh: '粒子的个数；1 省略不写', en: 'number of particles; a 1 is not written' }],
      [{ de: 'Index', zh: '下标', en: 'subscript' }, { de: 'Anzahl der Atome dieser Sorte in einem Teilchen', zh: '一个粒子里这种原子的个数', en: 'number of atoms of this kind in one particle' }],
      ['→', { de: '„reagieren zu“', zh: '“反应生成”', en: '"react to form"' }]
    ],
    example: {
      de: 'Sauerstoff bei Methan: links 2 · 2 = 4 O-Atome. Rechts 2 im CO₂ und 2 · 1 = 2 in den beiden H₂O, zusammen 4.',
      zh: '甲烷燃烧中的氧：左边 2 × 2 = 4 个 O 原子。右边 CO₂ 里有 2 个，两个 H₂O 里有 2 × 1 = 2 个，一共 4 个。',
      en: 'Oxygen with methane: on the left 2 · 2 = 4 O atoms. On the right 2 in CO₂ and 2 · 1 = 2 in the two H₂O, 4 altogether.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ich kann auch den Index ändern, damit es passt.“', zh: '“为了配平，也可以改下标。”', en: '"I can also change the subscript to make it fit."' },
      fix: { de: 'Dann beschreibst du einen anderen Stoff. Ändern darfst du nur die Koeffizienten.', zh: '那样写的就是另一种物质了。只能改系数。', en: 'Then you are describing a different substance. You may only change the coefficients.' }
    },
    {
      claim: { de: '„Links und rechts müssen gleich viele Moleküle stehen.“', zh: '“左右两边的分子数必须相同。”', en: '"There must be the same number of molecules on the left and right."' },
      fix: { de: 'Gleich sein müssen die Atome. Bei N₂ + 3 H₂ → 2 NH₃ werden aus 4 Molekülen 2 Moleküle.', zh: '必须相等的是原子数。在 N₂ + 3 H₂ → 2 NH₃ 中，4 个分子变成了 2 个分子。', en: 'What must be equal are the atoms. In N₂ + 3 H₂ → 2 NH₃, 4 molecules become 2 molecules.' }
    },
    {
      claim: { de: '„In 2 H₂O gilt die große 2 nur für den Wasserstoff.“', zh: '“2 H₂O 中前面的大 2 只管氢。”', en: '"In 2 H₂O the big 2 counts only for the hydrogen."' },
      fix: { de: 'Sie gilt für das ganze Molekül: 2 H₂O enthält 4 H-Atome und 2 O-Atome.', zh: '它管整个分子：2 H₂O 含有 4 个 H 原子和 2 个 O 原子。', en: 'It counts for the whole molecule: 2 H₂O contains 4 H atoms and 2 O atoms.' }
    }
  ],
  life: {
    de: `**Erdgasheizung und Gasherd:** Erdgas besteht vor allem aus Methan. Verbrennt Methan vollständig, braucht jedes Molekül zwei Sauerstoffmoleküle. Darum brauchen Gasgeräte genug Luftzufuhr.

**Brennstoffzelle:** In ihr reagieren Wasserstoff und Sauerstoff ebenfalls nach 2 H₂ + O₂ → 2 H₂O und liefern dabei elektrische Energie und Wärme.

**Dünger:** Ammoniak wird in großen Anlagen nach N₂ + 3 H₂ → 2 NH₃ hergestellt. Mit der Gleichung kann man planen, wie viel Wasserstoff gebraucht wird.

**Wie geht es weiter?** Einzelne Moleküle kann man nicht abzählen. In der nächsten Lektion „Stoffmenge und Mol“ lernst du, wie man sehr viele Teilchen auf einmal zählt.`,
    zh: `**天然气取暖和煤气灶：** 天然气的主要成分是甲烷。甲烷完全燃烧时，每个分子需要两个氧分子。所以燃气设备需要足够的空气。

**燃料电池：** 在燃料电池里，氢气和氧气同样按 2 H₂ + O₂ → 2 H₂O 反应，同时提供电能和热量。

**化肥：** 工厂里按 N₂ + 3 H₂ → 2 NH₃ 大量生产氨。根据这个方程式可以算出需要多少氢气。

**接下来学什么？** 分子没法一个一个地数。在下一课“物质的量和摩尔”中，你会学到怎样一次数清非常多的粒子。`,
    en: `**Gas heating and gas cooker:** Natural gas consists mainly of methane. When methane burns completely, each molecule needs two oxygen molecules. That is why gas appliances need enough air supply.

**Fuel cell:** In it hydrogen and oxygen also react according to 2 H₂ + O₂ → 2 H₂O and supply electrical energy and heat.

**Fertiliser:** Ammonia is made in large plants according to N₂ + 3 H₂ → 2 NH₃. With the equation one can plan how much hydrogen is needed.

**What comes next?** Single molecules cannot be counted off one by one. In the next lesson, "Amount of substance and the mole", you learn how to count very many particles at once.`
  },
  quiz: [
    {
      q: { de: 'Wie viele O-Atome stecken in 3 CO₂?', zh: '3 CO₂ 中有几个 O 原子？', en: 'How many O atoms are there in 3 CO₂?' },
      options: [{ de: '6', zh: '6 个', en: '6' }, { de: '5', zh: '5 个', en: '5' }, { de: '2', zh: '2 个', en: '2' }],
      answer: 0,
      explain: { de: 'Koeffizient mal Index: 3 · 2 = 6.', zh: '系数乘下标：3 × 2 = 6。', en: 'Coefficient times subscript: 3 · 2 = 6.' }
    },
    {
      q: { de: 'H₂ + Cl₂ → HCl soll mit den kleinsten ganzen Zahlen ausgeglichen werden. Was ist richtig?', zh: '要用最小的整数配平 H₂ + Cl₂ → HCl。哪个正确？', en: 'H₂ + Cl₂ → HCl is to be balanced with the smallest whole numbers. Which is right?' },
      options: [{ de: 'H₂ + Cl₂ → 2 HCl', zh: 'H₂ + Cl₂ → 2 HCl', en: 'H₂ + Cl₂ → 2 HCl' }, { de: '2 H₂ + 2 Cl₂ → 4 HCl', zh: '2 H₂ + 2 Cl₂ → 4 HCl', en: '2 H₂ + 2 Cl₂ → 4 HCl' }, { de: 'H₂ + Cl₂ → H₂Cl₂', zh: 'H₂ + Cl₂ → H₂Cl₂', en: 'H₂ + Cl₂ → H₂Cl₂' }],
      answer: 0,
      explain: { de: 'Links 2 H und 2 Cl, rechts in 2 HCl ebenso. 4 HCl stimmt zwar, aber alle Zahlen lassen sich durch 2 teilen. H₂Cl₂ ändert die Formel.', zh: '左边 2 个 H、2 个 Cl，右边 2 个 HCl 也一样。4 HCl 虽然两边相等，但所有系数都能被 2 整除。H₂Cl₂ 改动了化学式。', en: 'Left 2 H and 2 Cl, the same in 2 HCl on the right. 4 HCl is balanced, but all numbers can be divided by 2. H₂Cl₂ changes the formula.' }
    },
    {
      q: { de: 'Magnesium verbrennt zu Magnesiumoxid MgO. Welche Gleichung ist richtig?', zh: '镁燃烧生成氧化镁 MgO。哪个方程式正确？', en: 'Magnesium burns to magnesium oxide MgO. Which equation is right?' },
      options: [{ de: '2 Mg + O₂ → 2 MgO', zh: '2 Mg + O₂ → 2 MgO', en: '2 Mg + O₂ → 2 MgO' }, { de: 'Mg + O₂ → MgO₂', zh: 'Mg + O₂ → MgO₂', en: 'Mg + O₂ → MgO₂' }, { de: 'Mg + O₂ → MgO', zh: 'Mg + O₂ → MgO', en: 'Mg + O₂ → MgO' }],
      answer: 0,
      explain: { de: 'Links und rechts je 2 Mg und 2 O. MgO₂ wäre nicht der genannte Stoff, und bei Mg + O₂ → MgO fehlt rechts ein O-Atom.', zh: '左右两边都是 2 个 Mg、2 个 O。MgO₂ 不是题目说的物质；Mg + O₂ → MgO 右边少一个 O 原子。', en: '2 Mg and 2 O on each side. MgO₂ would not be the substance named, and in Mg + O₂ → MgO one O atom is missing on the right.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 2 * 2, note: 'H atoms in 2 H2; O atoms in 2 O2' },
    { v: 2, calc: () => 1 * 2, note: 'O atoms in 1 O2; N atoms in N2' },
    { v: 6, calc: () => 3 * 2, note: 'H atoms in 3 H2; O atoms in 3 CO2' },
    { v: 1, calc: () => 1, note: 'C atoms in CH4' },
    { v: 4, calc: () => 1 + 3, note: 'molecules on the left of the ammonia equation' },
    { v: 4, calc: () => 2 + 2 * 1, note: 'O atoms on the right of the methane equation' }
  ]
});
