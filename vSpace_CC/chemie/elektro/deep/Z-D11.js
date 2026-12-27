/* Z-D11 · Wissen: Redoxtitration mit Permanganat */
Lab.deep({
  id: 'Z-D11',
  lead: {
    de: 'Bei einer Redoxtitration zählt man Elektronen. Permanganat nimmt fünf auf, Eisen(II) gibt eines ab. Weil Permanganat selbst violett ist, zeigt es das Ende ohne fremden Indikator an.',
    zh: '氧化还原滴定其实是在数电子。高锰酸根得到五个，亚铁离子给出一个。因为高锰酸根本身是紫色的，不需要别的指示剂就能显示终点。',
    en: 'In a redox titration you count electrons. Permanganate takes up five, iron(II) gives one away. Because permanganate itself is violet, it shows the end without any other indicator.'
  },
  seen: {
    de: 'Zwei Proben mit je 20,0 mL Fe²⁺-Lösung, titriert mit KMnO₄-Lösung der Konzentration 0,020 mol/L:\n\n<table><tr><th>Probe</th><th>Verbrauch</th><th>n(MnO₄⁻)</th><th>n(Fe²⁺)</th><th>c(Fe²⁺)</th></tr><tr><td>A</td><td>20,0 mL</td><td>0,40 mmol</td><td>2,0 mmol</td><td>0,10 mol/L</td></tr><tr><td>B</td><td>12,0 mL</td><td>0,24 mmol</td><td>1,2 mmol</td><td>0,060 mol/L</td></tr></table>\n\nIm Diagramm fiel die grüne Linie (Fe²⁺) gleichmäßig auf null. Genau dort begann die violette (MnO₄⁻) zu steigen. Dieser Knick ist der Äquivalenzpunkt.',
    zh: '两份各 20.0 mL 的 Fe²⁺ 溶液，用 0.020 mol/L 的 KMnO₄ 溶液滴定：\n\n<table><tr><th>样品</th><th>用量</th><th>n(MnO₄⁻)</th><th>n(Fe²⁺)</th><th>c(Fe²⁺)</th></tr><tr><td>A</td><td>20.0 mL</td><td>0.40 mmol</td><td>2.0 mmol</td><td>0.10 mol/L</td></tr><tr><td>B</td><td>12.0 mL</td><td>0.24 mmol</td><td>1.2 mmol</td><td>0.060 mol/L</td></tr></table>\n\n图中绿线（Fe²⁺）均匀地降到零，正是在那里紫线（MnO₄⁻）开始上升。这个转折点就是化学计量点。',
    en: 'Two samples of 20.0 mL of Fe²⁺ solution each, titrated with KMnO₄ solution of concentration 0.020 mol/L:\n\n<table><tr><th>sample</th><th>volume used</th><th>n(MnO₄⁻)</th><th>n(Fe²⁺)</th><th>c(Fe²⁺)</th></tr><tr><td>A</td><td>20.0 mL</td><td>0.40 mmol</td><td>2.0 mmol</td><td>0.10 mol/L</td></tr><tr><td>B</td><td>12.0 mL</td><td>0.24 mmol</td><td>1.2 mmol</td><td>0.060 mol/L</td></tr></table>\n\nIn the diagram the green line (Fe²⁺) fell steadily to zero. Exactly there the violet one (MnO₄⁻) began to rise. This kink is the equivalence point.'
  },
  why: {
    de: '**Woher kommt die Gleichung?** Man stellt zuerst beide Hälften getrennt auf.\n\nAufnahme: Mangan geht von +7 auf +2, das sind 5 Elektronen. Die vier O-Atome des MnO₄⁻ werden zu Wasser, dafür braucht man 8 H⁺:\n\nMnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O\n\nAbgabe: Fe²⁺ → Fe³⁺ + e⁻\n\nElektronen dürfen nicht übrig bleiben. Also nimmt man die zweite Gleichung fünfmal und zählt zusammen. Zur Probe die Ladungen: links −1 + 10 + 8 = +17, rechts +2 + 15 = +17.\n\n**Warum verschwindet die Farbe zuerst?** Solange Fe²⁺ da ist, überlebt kein MnO₄⁻. Jeder violette Tropfen trifft beim Umschwenken sofort auf Eisen-Ionen und wird zu Mn²⁺, das in dieser Verdünnung farblos aussieht. Erst wenn kein Fe²⁺ mehr da ist, bleibt der nächste Tropfen unverbraucht. Schon etwa ein Hunderttausendstel Mol pro Liter ist als Rosa zu sehen. Darum ist der Fehler sehr klein.\n\n**Warum läuft die Reaktion praktisch vollständig ab?** Die Standardpotentiale liegen weit auseinander: 1,51 V für MnO₄⁻/Mn²⁺ und 0,77 V für Fe³⁺/Fe²⁺. Mit fünf Elektronen und 0,74 V Unterschied liegt das Gleichgewicht ganz auf der rechten Seite. Das ist für jede Titration nötig, sonst gäbe es keinen scharfen Endpunkt.\n\n**Welche Säure nimmt man?** Schwefelsäure. Salzsäure würde stören, denn MnO₄⁻ kann auch Chlorid zu Chlor oxidieren. Dann verbraucht man mehr Lösung, als zum Eisen gehört. Salpetersäure ist selbst ein Oxidationsmittel und könnte Fe²⁺ vorher umwandeln.\n\n**Warum ist das Verhältnis gerade 1 zu 5?** Man kann es sich wie Bezahlen vorstellen. Mangan verlangt fünf Münzen, jedes Eisen-Ion hat nur eine. Also müssen fünf Eisen-Ionen zusammenlegen. Bei einem anderen Stoff ändert sich nur die Zahl der Münzen pro Teilchen: Oxalat und Wasserstoffperoxid geben je zwei, deshalb reagieren fünf davon mit zwei MnO₄⁻.\n\n**Warum misst man nicht gleich das Eisen selbst?** Fe²⁺-Lösungen sind fast farblos, ihnen sieht man den Gehalt nicht an. Permanganat dagegen lässt sich genau herstellen, und seine Farbe ist so kräftig, dass es zugleich Reagenz und Anzeige ist. Man wiegt also gewissermaßen das Unsichtbare mit dem Sichtbaren auf.\n\n**Warum liest man die Bürette am oberen Rand ab?** Bei farblosen Lösungen schaut man auf den tiefsten Punkt des gewölbten Flüssigkeitsspiegels. Die Permanganat-Lösung ist aber so dunkel, dass man diesen Punkt nicht erkennt. Man nimmt darum am Anfang **und** am Ende den oberen Rand. Weil nur der Unterschied zählt, fällt die Abweichung heraus.\n\n**Warum gibt man manchmal Phosphorsäure dazu?** Das entstehende Fe³⁺ färbt die Lösung schwach gelb. Am Ende stört das, denn Gelb und ein Hauch Rosa ergeben zusammen einen Orangeton, den man schlecht erkennt. Phosphat bindet Fe³⁺ in einem farblosen Komplex. Dann hebt sich das erste Rosa klar vom Untergrund ab. Ein weißes Blatt Papier unter dem Kolben hilft zusätzlich. Und man schwenkt nach jedem Tropfen um, denn dort, wo er einfällt, ist kurz zu viel Permanganat, auch wenn der Endpunkt noch gar nicht erreicht ist.',
    zh: '**方程式从哪里来？** 先分别写出两个半反应。\n\n得电子：锰从 +7 降到 +2，得 5 个电子。MnO₄⁻ 的四个 O 原子变成水，需要 8 个 H⁺：\n\nMnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O\n\n失电子：Fe²⁺ → Fe³⁺ + e⁻\n\n电子不能有剩余，所以把第二个式子乘以五，再相加。检验电荷：左边 −1 + 10 + 8 = +17，右边 +2 + 15 = +17。\n\n**为什么颜色开始时会褪去？** 只要还有 Fe²⁺，MnO₄⁻ 就留不住。摇动时，每一滴紫色溶液都立刻遇到亚铁离子，变成 Mn²⁺，它在这样稀的溶液里看起来无色。等到没有 Fe²⁺ 了，下一滴才会留下来。大约十万分之一摩尔每升就能看出粉红色，所以误差很小。\n\n**为什么反应几乎完全进行？** 标准电极电势相差很大：MnO₄⁻/Mn²⁺ 为 1.51 V，Fe³⁺/Fe²⁺ 为 0.77 V。转移五个电子，相差 0.74 V，平衡完全偏向右边。任何滴定都需要这一点，否则就没有清晰的终点。\n\n**用哪种酸？** 硫酸。盐酸会造成干扰，因为 MnO₄⁻ 也能把氯离子氧化成氯气，用去的溶液就会多于铁所需要的。硝酸本身是氧化剂，可能事先就把 Fe²⁺ 氧化了。\n\n**为什么比例正好是 1 比 5？** 可以把它想成付钱。锰要五枚硬币，而每个亚铁离子只有一枚，所以要五个亚铁离子一起凑。换成别的物质，变的只是每个粒子有几枚硬币：草酸根和过氧化氢各给两枚，所以五个与两个 MnO₄⁻ 反应。\n\n**为什么不直接测铁本身？** Fe²⁺ 溶液几乎无色，看不出含量。而高锰酸钾溶液可以准确配制，颜色又非常深，既是试剂又是指示剂。可以说，我们用看得见的东西去称量看不见的东西。\n\n**为什么读滴定管时看液面的上沿？** 对无色溶液，要看弯曲液面的最低点。但高锰酸钾溶液颜色太深，看不到那一点。所以开始**和**结束时都读上沿。因为只用到差值，偏差就抵消了。\n\n**为什么有时要加磷酸？** 生成的 Fe³⁺ 使溶液呈浅黄色。到终点时这会造成干扰，因为黄色加上一点粉红就成了橙色，不容易辨认。磷酸根与 Fe³⁺ 结合成无色的配合物，这样最初的粉红色就很清楚。在锥形瓶下垫一张白纸也有帮助。每滴一滴都要摇匀，因为液滴落下的地方，高锰酸钾会短暂过量，尽管终点还没到。',
    en: '**Where does the equation come from?** First you set up the two halves separately.\n\nUptake: manganese goes from +7 to +2, that is 5 electrons. The four O atoms of MnO₄⁻ become water, which needs 8 H⁺:\n\nMnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O\n\nRelease: Fe²⁺ → Fe³⁺ + e⁻\n\nNo electrons may be left over. So you take the second equation five times and add them up. Check with the charges: left −1 + 10 + 8 = +17, right +2 + 15 = +17.\n\n**Why does the colour vanish at first?** As long as there is Fe²⁺, no MnO₄⁻ survives. On swirling, every violet drop meets iron ions at once and turns into Mn²⁺, which looks colourless at this dilution. Only when no Fe²⁺ is left does the next drop remain unused. As little as about a hundred-thousandth of a mole per litre can be seen as pink. So the error is very small.\n\n**Why does the reaction run practically to completion?** The standard potentials lie far apart: 1.51 V for MnO₄⁻/Mn²⁺ and 0.77 V for Fe³⁺/Fe²⁺. With five electrons and a difference of 0.74 V the equilibrium lies completely on the right-hand side. Every titration needs this, otherwise there would be no sharp end point.\n\n**Which acid do you use?** Sulfuric acid. Hydrochloric acid would interfere, because MnO₄⁻ can also oxidise chloride to chlorine. Then you use more solution than belongs to the iron. Nitric acid is itself an oxidising agent and could convert Fe²⁺ beforehand.\n\n**Why is the ratio exactly 1 to 5?** You can think of it as paying. Manganese demands five coins, each iron ion has only one. So five iron ions have to club together. With another substance only the number of coins per particle changes: oxalate and hydrogen peroxide give two each, so five of them react with two MnO₄⁻.\n\n**Why not measure the iron itself?** Fe²⁺ solutions are almost colourless, you cannot see their content. Permanganate, however, can be made up accurately, and its colour is so strong that it is reagent and indicator at the same time. In a way you weigh the invisible against the visible.\n\n**Why do you read the burette at the upper edge?** With colourless solutions you look at the lowest point of the curved surface. But the permanganate solution is so dark that you cannot see this point. So you take the upper edge at the start **and** at the end. Because only the difference counts, the deviation cancels out.\n\n**Why is phosphoric acid sometimes added?** The Fe³⁺ that forms colours the solution pale yellow. At the end this is a nuisance, because yellow and a touch of pink together give an orange shade that is hard to recognise. Phosphate binds Fe³⁺ in a colourless complex. Then the first pink stands out clearly. A white sheet of paper under the flask helps as well. And you swirl after every drop, because where it falls in there is briefly too much permanganate, even though the end point has not been reached yet.'
  },
  formula: {
    intro: { de: 'Auswertung am Äquivalenzpunkt:', zh: '在化学计量点的计算：', en: 'Evaluation at the equivalence point:' },
    eq: 'n(Fe²⁺) = 5 · c(MnO₄⁻) · V(MnO₄⁻)',
    read: {
      de: 'Stoffmenge an Eisen(II) gleich fünfmal Konzentration mal verbrauchtes Volumen der Permanganat-Lösung.',
      zh: '亚铁离子的物质的量等于五倍的高锰酸盐浓度乘以用去的体积。',
      en: 'Amount of iron(II) equals five times concentration times volume used of the permanganate solution.'
    },
    symbols: [
      ['n', { de: 'Stoffmenge in mol', zh: '物质的量，单位 mol', en: 'amount of substance in mol' }],
      ['c', { de: 'Konzentration in mol/L', zh: '浓度，单位 mol/L', en: 'concentration in mol/L' }],
      ['V', { de: 'verbrauchtes Volumen in L', zh: '用去的体积，单位 L', en: 'volume used in L' }]
    ],
    example: {
      de: 'Eine Eisentablette wird in verdünnter Schwefelsäure gelöst. Bis zum bleibenden Rosa braucht man 17,9 mL KMnO₄-Lösung mit 0,0200 mol/L. Wie viel Eisen enthält sie? M(Fe) = 55,85 g/mol.\n\n1. n(MnO₄⁻) = 0,0200 mol/L · 0,0179 L = 3,58 · 10⁻⁴ mol.\n\n2. n(Fe²⁺) = 5 · 3,58 · 10⁻⁴ mol = 1,79 · 10⁻³ mol.\n\n3. m = 1,79 · 10⁻³ mol · 55,85 g/mol ≈ 0,100 g = **100 mg**.\n\nDas passt zur Angabe auf vielen Packungen.',
      zh: '把一片补铁药片溶于稀硫酸。滴到粉红色不褪，用去 17.9 mL、0.0200 mol/L 的 KMnO₄ 溶液。药片含多少铁？M(Fe) = 55.85 g/mol。\n\n1. n(MnO₄⁻) = 0.0200 mol/L · 0.0179 L = 3.58 · 10⁻⁴ mol。\n\n2. n(Fe²⁺) = 5 · 3.58 · 10⁻⁴ mol = 1.79 · 10⁻³ mol。\n\n3. m = 1.79 · 10⁻³ mol · 55.85 g/mol ≈ 0.100 g = **100 mg**。\n\n这与许多药盒上的标示相符。',
      en: 'An iron tablet is dissolved in dilute sulfuric acid. Until the pink stays, 17.9 mL of KMnO₄ solution with 0.0200 mol/L is needed. How much iron does it contain? M(Fe) = 55.85 g/mol.\n\n1. n(MnO₄⁻) = 0.0200 mol/L · 0.0179 L = 3.58 · 10⁻⁴ mol.\n\n2. n(Fe²⁺) = 5 · 3.58 · 10⁻⁴ mol = 1.79 · 10⁻³ mol.\n\n3. m = 1.79 · 10⁻³ mol · 55.85 g/mol ≈ 0.100 g = **100 mg**.\n\nThis agrees with what many packets say.'
    },
    deeper: {
      de: 'Wie genau ist das Ergebnis? Eine Bürette liest man auf etwa 0,05 mL ab. Bei 20,0 mL sind das 0,25 %, bei nur 2,0 mL schon 2,5 %. Man wählt Probe und Konzentration deshalb so, dass der Verbrauch zwischen 10 und 25 mL liegt. Außerdem titriert man mindestens dreimal und bildet den Mittelwert. Die erste, schnelle Titration dient nur zur Orientierung.',
      zh: '结果有多准？滴定管大约能读到 0.05 mL。用量 20.0 mL 时，相当于 0.25 %；只有 2.0 mL 时，就是 2.5 %。所以选择样品和浓度时，要使用量在 10 到 25 mL 之间。另外，至少要滴定三次并取平均值。第一次快速滴定只是为了心中有数。',
      en: 'How accurate is the result? You read a burette to about 0.05 mL. With 20.0 mL that is 0.25%, with only 2.0 mL it is already 2.5%. So sample and concentration are chosen such that the volume used lies between 10 and 25 mL. Besides, you titrate at least three times and take the mean. The first, quick titration serves only for orientation.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Äquivalenzpunkt ist n(MnO₄⁻) = n(Fe²⁺).“', zh: '“在化学计量点，n(MnO₄⁻) = n(Fe²⁺)。”', en: '"At the equivalence point n(MnO₄⁻) = n(Fe²⁺)."' },
      fix: {
        de: 'Gleich ist die Zahl der abgegebenen und aufgenommenen Elektronen. Die Stoffmengen stehen im Verhältnis 1 zu 5.',
        zh: '相等的是失去和得到的电子数。物质的量之比是 1 比 5。',
        en: 'What is equal is the number of electrons given and taken. The amounts are in the ratio 1 to 5.'
      }
    },
    {
      claim: {
        de: '„Das Volumen im Kolben muss ich genau kennen, also darf kein Wasser hinein.“',
        zh: '“瓶中的体积必须精确，所以不能加水。”',
        en: '"I must know the volume in the flask exactly, so no water may get in."'
      },
      fix: {
        de: 'Zusätzliches Wasser ändert die Stoffmenge an Fe²⁺ nicht. Genau sein müssen die abgemessenen 20,0 mL Probe.',
        zh: '多加的水不会改变 Fe²⁺ 的物质的量。需要精确的是量取的 20.0 mL 样品。',
        en: 'Extra water does not change the amount of Fe²⁺. What must be exact is the 20.0 mL of sample measured out.'
      }
    },
    {
      claim: { de: '„Bleibt das Rosa nur kurz, bin ich fertig.“', zh: '“粉红色只要出现一下就到终点了。”', en: '"If the pink appears briefly, I am done."' },
      fix: { de: 'Es soll nach dem Umschwenken etwa eine halbe Minute bestehen bleiben.', zh: '摇匀后应当保持约半分钟不褪。', en: 'It should last for about half a minute after swirling.' }
    }
  ],
  life: {
    de: 'Mit Permanganat misst man, wie viel oxidierbarer Schmutz im Wasser steckt. Der Verbrauch ist ein altes, schnelles Maß für organische Stoffe in Trink- und Badewasser.\n\nApotheken und Labore prüfen damit Wasserstoffperoxid. Hier ist das Peroxid der Spender: Sauerstoff steigt von −1 auf 0, und es sprudelt. Zwei MnO₄⁻ reagieren mit fünf H₂O₂.\n\nAuch Oxalat, das in Rhabarber vorkommt, lässt sich so bestimmen. Die ersten Tropfen entfärben sich dabei nur zögernd. Das gebildete Mn²⁺ beschleunigt die Reaktion dann selbst, eine **Autokatalyse**.\n\nWeil sich KMnO₄-Lösungen langsam zersetzen, prüft man ihre Konzentration regelmäßig mit einem genau abgewogenen Stoff, zum Beispiel mit Natriumoxalat.\n\nKMnO₄ färbt Haut und Kleidung braun, denn dabei entsteht MnO₂. Trage Handschuhe und Schutzbrille.',
    zh: '用高锰酸盐可以测定水中有多少可被氧化的污物。它的消耗量是衡量饮用水和泳池水中有机物的一种老而快速的指标。\n\n药房和实验室用它检验过氧化氢。这时给出电子的是过氧化物：氧从 −1 升到 0，并且冒泡。两个 MnO₄⁻ 与五个 H₂O₂ 反应。\n\n大黄里的草酸盐也能这样测定。最初几滴褪色很慢，随后生成的 Mn²⁺ 自己加快了反应，这就是**自催化**。\n\nKMnO₄ 溶液会慢慢分解，所以要定期用准确称量的物质（例如草酸钠）来标定浓度。\n\nKMnO₄ 会把皮肤和衣服染成棕色，因为生成了 MnO₂。要戴手套和护目镜。',
    en: 'With permanganate you can measure how much oxidisable dirt there is in water. The amount used is an old, quick measure for organic substances in drinking and swimming-pool water.\n\nPharmacies and laboratories use it to test hydrogen peroxide. Here the peroxide is the donor: oxygen rises from −1 to 0, and it fizzes. Two MnO₄⁻ react with five H₂O₂.\n\nOxalate, which occurs in rhubarb, can be determined in this way too. The first drops lose their colour only hesitantly. Then the Mn²⁺ that has formed speeds up the reaction itself, an **autocatalysis**.\n\nBecause KMnO₄ solutions slowly decompose, their concentration is checked regularly with an exactly weighed substance, for example sodium oxalate.\n\nKMnO₄ stains skin and clothes brown, because MnO₂ forms. Wear gloves and safety goggles.'
  },
  quiz: [
    {
      q: {
        de: 'In saurer Lösung gilt 2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O. Es werden 0,40 mmol MnO₄⁻ verbraucht. Wie viel H₂O₂ war da?',
        zh: '酸性溶液中 2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O。用去 0.40 mmol MnO₄⁻。原有多少 H₂O₂？',
        en: 'In acidic solution 2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O. 0.40 mmol of MnO₄⁻ is used. How much H₂O₂ was there?'
      },
      options: [{ de: '0,16 mmol', zh: '0.16 mmol', en: '0.16 mmol' }, { de: '1,0 mmol', zh: '1.0 mmol', en: '1.0 mmol' }, { de: '2,0 mmol', zh: '2.0 mmol', en: '2.0 mmol' }],
      answer: 1,
      explain: {
        de: '0,40 mmol · 5 / 2 = 1,0 mmol. Jedes H₂O₂ gibt 2 Elektronen ab.',
        zh: '0.40 mmol · 5 / 2 = 1.0 mmol。每个 H₂O₂ 给出 2 个电子。',
        en: '0.40 mmol · 5 / 2 = 1.0 mmol. Each H₂O₂ gives 2 electrons.'
      }
    },
    {
      q: {
        de: 'Die Fe²⁺-Lösung stand vor dem Titrieren tagelang offen an der Luft. Das Ergebnis ist danach …',
        zh: 'Fe²⁺ 溶液在滴定前敞口放置了几天。结果会……',
        en: 'The Fe²⁺ solution stood open to the air for days before the titration. The result is then …'
      },
      options: [
        {
          de: 'zu niedrig, denn Luftsauerstoff hat Fe²⁺ schon oxidiert',
          zh: '偏低，因为空气中的氧已经氧化了一部分 Fe²⁺',
          en: 'too low, because oxygen from the air has already oxidised Fe²⁺'
        },
        { de: 'zu hoch, denn Sauerstoff kommt dazu', zh: '偏高，因为增加了氧', en: 'too high, because oxygen is added' },
        { de: 'unverändert', zh: '不变', en: 'unchanged' }
      ],
      answer: 0,
      explain: {
        de: 'Fe³⁺ kann kein Elektron mehr an MnO₄⁻ abgeben und wird nicht miterfasst.',
        zh: 'Fe³⁺ 不能再给 MnO₄⁻ 电子，所以测不出来。',
        en: 'Fe³⁺ can no longer give an electron to MnO₄⁻ and is not counted.'
      }
    },
    {
      q: {
        de: 'Eine Probe braucht 15,0 mL KMnO₄-Lösung (0,020 mol/L). Wie viel Fe²⁺ enthält sie?',
        zh: '一份样品用去 15.0 mL KMnO₄ 溶液（0.020 mol/L）。含有多少 Fe²⁺？',
        en: 'A sample needs 15.0 mL of KMnO₄ solution (0.020 mol/L). How much Fe²⁺ does it contain?'
      },
      options: [
        { de: '0,30 mmol', zh: '0.30 mmol', en: '0.30 mmol' },
        { de: '0,060 mmol', zh: '0.060 mmol', en: '0.060 mmol' },
        { de: '1,5 mmol', zh: '1.5 mmol', en: '1.5 mmol' }
      ],
      answer: 2,
      explain: {
        de: '0,020 · 15,0 = 0,30 mmol MnO₄⁻, mal 5 sind 1,5 mmol.',
        zh: '0.020 · 15.0 = 0.30 mmol MnO₄⁻，乘以 5 得 1.5 mmol。',
        en: '0.020 · 15.0 = 0.30 mmol of MnO₄⁻, times 5 is 1.5 mmol.'
      }
    }
  ],
  ledger: [
    { v: 0.4, calc: () => 0.02 * 20, note: '' },
    { v: 2, calc: () => 5 * 0.4, note: '' },
    { v: 0.1, calc: () => 2 / 20, note: '' },
    { v: 0.24, calc: () => 0.02 * 12, note: '' },
    { v: 1.2, calc: () => 5 * 0.24, note: '' },
    { v: 0.06, calc: () => 1.2 / 20, note: '' },
    { v: 17, calc: () => -1 + 10 + 8, note: 'charge' },
    { v: 15, calc: () => 5 * 3, note: '' },
    { v: 0.74, calc: () => 1.51 - 0.77, note: '' },
    { v: 3.58, calc: () => 0.02 * 0.0179 * 1e4, note: '' },
    { v: 1.79, calc: () => 5 * 0.358, note: '' },
    { v: 0.1, calc: () => 1.79e-3 * 55.85, note: '' },
    { v: 100, calc: () => 1.79e-3 * 55.85 * 1000, note: '' },
    { v: 1, calc: () => 0.4 * 5 / 2, note: '' },
    { v: 0.3, calc: () => 0.02 * 15, note: '' },
    { v: 1.5, calc: () => 0.3 * 5, note: '' },
    { v: 0.02, calc: () => 0.02, note: '' },
    { v: 20, calc: () => 20, note: '' },
    { v: 12, calc: () => 12, note: '' }
  ]
});
