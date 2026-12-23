/* R-C07 · Wissen: Die Photosynthese in Zahlen / 光合作用的定量计算 / Photosynthesis in numbers */
Lab.deep({
  id: 'R-C07',
  lead: {
    de: 'Grüne Pflanzen bauen mit Lichtenergie aus Kohlenstoffdioxid und Wasser Traubenzucker auf und geben Sauerstoff ab. Mit der Reaktionsgleichung und den [[molare_masse|molaren Massen]] kannst du genau ausrechnen, wie viel Gramm von jedem Stoff dabei umgesetzt werden.',
    zh: '绿色植物利用光能，把二氧化碳和水合成葡萄糖，并放出氧气。借助化学方程式和[[molare_masse]]，你可以准确算出其中每种物质转化了多少克。',
    en: 'Green plants use light energy to build glucose from carbon dioxide and water, and they release oxygen. With the chemical equation and the [[molare_masse|molar masses]] you can work out exactly how many grams of each substance are converted.'
  },
  seen: {
    de: `**Die Bilanz am Start.** Zuerst standen im Labor 180 g Traubenzucker, also 1 mol. Das Diagramm „Massenbilanz der Photosynthese“ zeigte vier Balken: links, was verbraucht wird (CO₂ und Wasser), rechts, was entsteht (Traubenzucker und O₂).

**Die Vorhersagefrage.** Für ein einziges Traubenzuckermolekül werden 6 Sauerstoffmoleküle frei.

**Mindestens 1 kg Sauerstoff.** Den Regler „Gebildeter Traubenzucker“ kannst du in Schritten von 180 g verstellen, also immer um 1 mol. Bei 900 g war es noch zu wenig, bei 1080 g hat es gereicht.

**Mindestens 2 kg CO₂ binden.** Hier brauchtest du mehr: 1260 g reichten nicht, 1440 g reichten.

<table><tr><th>Traubenzucker</th><th>Stoffmenge</th><th>CO₂ verbraucht</th><th>Wasser verbraucht</th><th>O₂ frei</th></tr><tr><td>180 g</td><td>1 mol</td><td>264 g</td><td>108 g</td><td>192 g</td></tr><tr><td>900 g</td><td>5 mol</td><td>1320 g</td><td>540 g</td><td>960 g</td></tr><tr><td>1080 g</td><td>6 mol</td><td>1584 g</td><td>648 g</td><td>1152 g</td></tr><tr><td>1260 g</td><td>7 mol</td><td>1848 g</td><td>756 g</td><td>1344 g</td></tr><tr><td>1440 g</td><td>8 mol</td><td>2112 g</td><td>864 g</td><td>1536 g</td></tr></table>

Alle Zahlen wachsen gleichmäßig: Doppelt so viel Zucker braucht doppelt so viel CO₂ und Wasser und liefert doppelt so viel Sauerstoff.`,
    zh: `**起点的账目。** 一开始实验室里是 180 g 葡萄糖，也就是 1 mol。图表“光合作用的质量平衡”有四根柱子：左边是消耗掉的物质（CO₂ 和水），右边是生成的物质（葡萄糖和 O₂）。

**预测题。** 生成一个葡萄糖分子，会放出 6 个氧分子。

**至少 1 kg 氧气。** “生成的葡萄糖”滑块每档是 180 g，也就是每次变化 1 mol。900 g 时还不够，1080 g 时就够了。

**至少吸收 2 kg CO₂。** 这次需要得更多：1260 g 不够，1440 g 够了。

<table><tr><th>葡萄糖</th><th>物质的量</th><th>消耗 CO₂</th><th>消耗水</th><th>放出 O₂</th></tr><tr><td>180 g</td><td>1 mol</td><td>264 g</td><td>108 g</td><td>192 g</td></tr><tr><td>900 g</td><td>5 mol</td><td>1320 g</td><td>540 g</td><td>960 g</td></tr><tr><td>1080 g</td><td>6 mol</td><td>1584 g</td><td>648 g</td><td>1152 g</td></tr><tr><td>1260 g</td><td>7 mol</td><td>1848 g</td><td>756 g</td><td>1344 g</td></tr><tr><td>1440 g</td><td>8 mol</td><td>2112 g</td><td>864 g</td><td>1536 g</td></tr></table>

所有数值按同样的比例增长：葡萄糖加倍，需要的 CO₂ 和水加倍，放出的氧气也加倍。`,
    en: `**The balance at the start.** At first the lab showed 180 g of glucose, that is 1 mol. The diagram "Mass balance of photosynthesis" had four bars: on the left what is used up (CO₂ and water), on the right what is formed (glucose and O₂).

**The prediction question.** For a single glucose molecule, 6 oxygen molecules are released.

**At least 1 kg of oxygen.** The slider "Glucose formed" moves in steps of 180 g, so always by 1 mol. At 900 g it was still too little, at 1080 g it was enough.

**Taking up at least 2 kg of CO₂.** Here you needed more: 1260 g were not enough, 1440 g were.

<table><tr><th>Glucose</th><th>Amount</th><th>CO₂ used</th><th>Water used</th><th>O₂ released</th></tr><tr><td>180 g</td><td>1 mol</td><td>264 g</td><td>108 g</td><td>192 g</td></tr><tr><td>900 g</td><td>5 mol</td><td>1320 g</td><td>540 g</td><td>960 g</td></tr><tr><td>1080 g</td><td>6 mol</td><td>1584 g</td><td>648 g</td><td>1152 g</td></tr><tr><td>1260 g</td><td>7 mol</td><td>1848 g</td><td>756 g</td><td>1344 g</td></tr><tr><td>1440 g</td><td>8 mol</td><td>2112 g</td><td>864 g</td><td>1536 g</td></tr></table>

All numbers grow in the same proportion: twice as much sugar needs twice as much CO₂ and water and gives twice as much oxygen.`
  },
  why: {
    de: `**Die Atome werden nur neu sortiert.** In der Gleichung 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ stehen links die [[edukt|Edukte]] und rechts die [[produkt_chem|Produkte]]. Zähle nach: Auf jeder Seite gibt es 6 Kohlenstoffatome, 12 Wasserstoffatome und 18 Sauerstoffatome. Kein Atom geht verloren und keines entsteht neu. Darum bleibt auch die Masse gleich: Das ist die [[massenerhaltung|Massenerhaltung]].

**Warum gerade 6?** Ein Traubenzuckermolekül enthält 6 Kohlenstoffatome. Die Pflanze bekommt Kohlenstoff hier nur aus CO₂, und jedes CO₂-Molekül bringt genau eines mit. Also braucht sie 6 CO₂. Für die 12 Wasserstoffatome braucht sie 6 H₂O.

**Vergleich:** Aus einem Kasten Bausteine baust du ein neues Modell. Die Steine bleiben dieselben, nur ihre Anordnung ändert sich. Übrig gebliebene Steine sind hier der Sauerstoff.

**Wozu das Licht?** CO₂ und Wasser sind energiearm, Traubenzucker und Sauerstoff zusammen energiereich. Die Differenz liefert das Licht. Es wird in den grünen Blättern vom Farbstoff Chlorophyll aufgefangen. Licht ist kein Stoff, darum taucht es in der Massenbilanz nicht als Summand auf.

**Woher kommt der Sauerstoff?** Versuche mit dem schwereren [[isotop|Isotop]] ¹⁸O zeigen: Das freie O₂ stammt aus dem Wasser. Die Gleichung oben ist eine Gesamtbilanz. In Wirklichkeit läuft die Photosynthese in vielen Schritten ab, in denen Wasser sowohl gespalten als auch neu gebildet wird.

**Rechnen in drei Schritten.** Erstens: Rechne die gegebene Masse in Mol um. Zweitens: Lies aus der Gleichung ab, wie viel Mol des gesuchten Stoffes dazugehören. Drittens: Rechne wieder in Gramm um. Gramm darfst du nie direkt mit den Zahlen der Gleichung vergleichen, denn jeder Stoff hat eine andere molare Masse.

**Die Rückrichtung.** In der Zellatmung läuft die Bilanz umgekehrt: Traubenzucker und Sauerstoff werden zu CO₂ und Wasser, und Energie wird frei. Davon leben Pflanzen, Tiere und auch du. Die Massen sind dieselben wie oben, nur Verbrauch und Entstehung sind vertauscht.

**Was das Labor nicht zeigt.** Es rechnet nur Massen aus. Wie schnell ein Blatt arbeitet, hängt von Licht, Temperatur, CO₂-Gehalt und Wasserversorgung ab. Die Kugeln im 3D-Bild sind stark vergrößerte Zeichen und geben nicht das Zahlenverhältnis der Gleichung wieder: In 1 mol stecken unvorstellbar viele Moleküle.`,
    zh: `**原子只是重新组合。** 在方程式 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ 中，左边是[[edukt]]，右边是[[produkt_chem]]。数一数：两边都有 6 个碳原子、12 个氢原子和 18 个氧原子。没有原子消失，也没有原子凭空出现。所以总质量也不变，这就是[[massenerhaltung]]。

**为什么偏偏是 6？** 一个葡萄糖分子含 6 个碳原子。在这里植物只能从 CO₂ 中得到碳，而每个 CO₂ 分子正好带来一个。所以需要 6 个 CO₂。为了得到 12 个氢原子，需要 6 个 H₂O。

**比方：** 你用一盒积木拼一个新模型。积木还是那些积木，只是摆法变了。这里剩下的积木就是氧气。

**为什么需要光？** CO₂ 和水能量低，葡萄糖和氧气合在一起能量高。差额由光提供。绿叶中的色素叶绿素负责捕获光。光不是物质，所以在质量平衡中不会作为一项出现。

**氧气从哪里来？** 用较重的[[isotop]] ¹⁸O 做的实验表明：放出的 O₂ 来自水。上面的方程式是总账。实际的光合作用分很多步进行，其中水既被分解，也重新生成。

**三步计算法。** 第一步：把已知质量换算成物质的量。第二步：从方程式读出所求物质对应多少摩尔。第三步：再换算回克数。绝不能把克数直接和方程式中的数字相比，因为每种物质的摩尔质量不同。

**反方向。** 细胞呼吸的账目正好相反：葡萄糖和氧气变成 CO₂ 和水，并释放能量。植物、动物和你都靠它生存。各项质量与上面相同，只是消耗和生成对调了。

**实验室没有显示的内容。** 它只计算质量。叶子工作得多快，取决于光照、温度、CO₂ 含量和供水。3D 画面中的小球是放大了很多倍的记号，并不反映方程式中的个数比：1 mol 里的分子多得难以想象。`,
    en: `**The atoms are only rearranged.** In the equation 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ the [[edukt|reactants]] are on the left and the [[produkt_chem|products]] on the right. Count them: each side has 6 carbon atoms, 12 hydrogen atoms and 18 oxygen atoms. No atom is lost and none appears from nowhere. So the mass stays the same too: this is [[massenerhaltung|conservation of mass]].

**Why exactly 6?** A glucose molecule contains 6 carbon atoms. Here the plant gets carbon only from CO₂, and each CO₂ molecule brings exactly one. So it needs 6 CO₂. For the 12 hydrogen atoms it needs 6 H₂O.

**Comparison:** from a box of building bricks you build a new model. The bricks stay the same, only their arrangement changes. The bricks left over here are the oxygen.

**What is the light for?** CO₂ and water are low in energy, glucose and oxygen together are rich in energy. Light supplies the difference. In green leaves it is captured by the pigment chlorophyll. Light is not a substance, so it does not appear as a term in the mass balance.

**Where does the oxygen come from?** Experiments with the heavier [[isotop|isotope]] ¹⁸O show: the released O₂ comes from the water. The equation above is an overall balance. In reality photosynthesis runs in many steps, in which water is both split and newly formed.

**Calculating in three steps.** First: convert the given mass into moles. Second: read from the equation how many moles of the wanted substance belong to it. Third: convert back into grams. Never compare grams directly with the numbers in the equation, because each substance has a different molar mass.

**The reverse direction.** In cellular respiration the balance runs the other way: glucose and oxygen become CO₂ and water, and energy is released. Plants, animals and you live on it. The masses are the same as above, only what is used up and what is formed are swapped.

**What the lab does not show.** It only calculates masses. How fast a leaf works depends on light, temperature, CO₂ level and water supply. The little balls in the 3D picture are greatly enlarged symbols and do not show the number ratio of the equation: 1 mol holds an unimaginably large number of molecules.`
  },
  formula: {
    intro: {
      de: 'Die Zahlen vor den Formeln geben das Verhältnis der [[stoffmenge|Stoffmengen]] an: 1 mol Traubenzucker entspricht 6 mol CO₂, 6 mol Wasser und 6 mol O₂. Aus Mol wird Gramm, wenn du mit der molaren Masse malnimmst. Diese findest du, indem du die Atommassen in der Formel addierst, für Traubenzucker also 6 · 12 g/mol für Kohlenstoff, 12 · 1 g/mol für Wasserstoff und 6 · 16 g/mol für Sauerstoff.',
      zh: '化学式前面的数字给出[[stoffmenge]]之比：1 mol 葡萄糖对应 6 mol CO₂、6 mol 水和 6 mol O₂。用物质的量乘以摩尔质量，就得到克数。摩尔质量由化学式中各原子的摩尔质量相加得到，对葡萄糖就是：碳 6 · 12 g/mol，氢 12 · 1 g/mol，氧 6 · 16 g/mol。',
      en: 'The numbers in front of the formulas give the ratio of the [[stoffmenge|amounts of substance]]: 1 mol of glucose corresponds to 6 mol of CO₂, 6 mol of water and 6 mol of O₂. To turn moles into grams, multiply by the molar mass. You find it by adding up the atomic masses in the formula, for glucose 6 · 12 g/mol for carbon, 12 · 1 g/mol for hydrogen and 6 · 16 g/mol for oxygen.'
    },
    eq: {
      de: 'm = n · M    m(O₂) = 6 · n(Zucker) · 32 g/mol',
      zh: 'm = n · M    m(O₂) = 6 · n(葡萄糖) · 32 g/mol',
      en: 'm = n · M    m(O₂) = 6 · n(glucose) · 32 g/mol'
    },
    read: {
      de: '„Masse gleich Stoffmenge mal molare Masse. Die Sauerstoffmasse ist sechsmal die Stoffmenge des Zuckers mal 32 Gramm pro Mol.“',
      zh: '“质量等于物质的量乘以摩尔质量。氧气质量等于葡萄糖物质的量的六倍乘以每摩尔 32 克。”',
      en: '"Mass equals amount of substance times molar mass. The mass of oxygen is six times the amount of sugar times 32 grams per mole."'
    },
    symbols: [
      ['m', { de: 'Masse, in g', zh: '质量，单位 g', en: 'mass, in g' }],
      ['n', { de: '[[stoffmenge]], in mol', zh: '[[stoffmenge]]，单位 mol', en: '[[stoffmenge]], in mol' }],
      ['M', { de: '[[molare_masse|molare Masse]]: CO₂ 44, H₂O 18, Traubenzucker 180, O₂ 32 g/mol', zh: '[[molare_masse]]：CO₂ 44、H₂O 18、葡萄糖 180、O₂ 32 g/mol', en: '[[molare_masse]]: CO₂ 44, H₂O 18, glucose 180, O₂ 32 g/mol' }]
    ],
    example: {
      de: 'Für 1 kg Sauerstoff: Zu 1 mol Zucker gehören 6 · 32 g = 192 g O₂. 1000 g : 192 g ≈ 5,21. Mit ganzen Mol muss man aufrunden: 6 mol, also 1080 g Zucker.\n\nFür 2 kg CO₂: Zu 1 mol Zucker gehören 6 · 44 g = 264 g CO₂. 2000 g : 264 g ≈ 7,58, also 8 mol oder 1440 g Zucker.',
      zh: '要得到 1 kg 氧气：1 mol 葡萄糖对应 6 · 32 g = 192 g O₂。1000 g ÷ 192 g ≈ 5.21。按整摩尔计算必须向上取整：6 mol，即 1080 g 葡萄糖。\n\n要吸收 2 kg CO₂：1 mol 葡萄糖对应 6 · 44 g = 264 g CO₂。2000 g ÷ 264 g ≈ 7.58，所以是 8 mol，即 1440 g 葡萄糖。',
      en: 'For 1 kg of oxygen: 1 mol of sugar goes with 6 · 32 g = 192 g of O₂. 1000 g ÷ 192 g ≈ 5.21. With whole moles you have to round up: 6 mol, that is 1080 g of sugar.\n\nFor 2 kg of CO₂: 1 mol of sugar goes with 6 · 44 g = 264 g of CO₂. 2000 g ÷ 264 g ≈ 7.58, so 8 mol or 1440 g of sugar.'
    },
    deeper: {
      de: 'Probe für 1 mol: links 264 g + 108 g = 372 g, rechts 180 g + 192 g = 372 g. Pro Gramm Traubenzucker werden etwa 1,47 g CO₂ gebunden und etwa 1,07 g Sauerstoff frei.',
      zh: '1 mol 时验算：左边 264 g + 108 g = 372 g，右边 180 g + 192 g = 372 g。每生成 1 g 葡萄糖，约吸收 1.47 g CO₂，放出约 1.07 g 氧气。',
      en: 'Check for 1 mol: left 264 g + 108 g = 372 g, right 180 g + 192 g = 372 g. Per gram of glucose about 1.47 g of CO₂ are taken up and about 1.07 g of oxygen are released.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Pflanze baut ihre Masse vor allem aus Erde auf.“', zh: '“植物的质量主要来自土壤。”', en: '"A plant builds its mass mainly from soil."' },
      fix: { de: 'Der Kohlenstoff im Zucker und im Holz stammt aus dem CO₂ der Luft, der Wasserstoff aus dem Wasser. Aus dem Boden kommen Wasser und Mineralstoffe; die Mineralstoffe machen nur einen kleinen Teil der Masse aus.', zh: '糖和木材中的碳来自空气中的 CO₂，氢来自水。土壤提供水和矿物质，而矿物质只占质量的一小部分。', en: 'The carbon in sugar and wood comes from the CO₂ in the air, the hydrogen from water. The soil provides water and minerals, and the minerals make up only a small part of the mass.' }
    },
    {
      claim: { de: '„Pflanzen machen Photosynthese, atmen aber nicht.“', zh: '“植物进行光合作用，但不呼吸。”', en: '"Plants photosynthesise but do not respire."' },
      fix: { de: 'Auch Pflanzen betreiben Zellatmung, Tag und Nacht. Dabei verbrauchen sie einen Teil ihres Zuckers und Sauerstoff. Bei genügend Licht ist die Photosynthese aber stärker.', zh: '植物也进行细胞呼吸，白天黑夜都在进行，消耗一部分自己的糖和氧气。不过在光照充足时，光合作用更强。', en: 'Plants carry out cellular respiration too, day and night, using up part of their sugar as well as oxygen. In enough light, however, photosynthesis is stronger.' }
    },
    {
      claim: { de: '„Die Pflanze spaltet CO₂ und gibt dessen Sauerstoff ab.“', zh: '“植物把 CO₂ 分解，放出其中的氧。”', en: '"The plant splits CO₂ and releases its oxygen."' },
      fix: { de: 'Das freie O₂ stammt aus dem Wasser. Der Sauerstoff des CO₂ landet im Zucker und in neu gebildetem Wasser.', zh: '放出的 O₂ 来自水。CO₂ 中的氧进入糖和新生成的水中。', en: 'The released O₂ comes from the water. The oxygen of the CO₂ ends up in the sugar and in newly formed water.' }
    }
  ],
  life: {
    de: `**Nahrung und Holz:** Aus Traubenzucker bauen Pflanzen zum Beispiel Stärke in Kartoffeln und Getreide sowie Cellulose im Holz auf.

**Gewächshaus:** Manche Gärtnereien leiten zusätzliches CO₂ in ihre Gewächshäuser. Bei genügend Licht wachsen die Pflanzen dann schneller.

**Sauerstoff:** Nicht nur Wälder liefern ihn. Winzige Algen und Bakterien im Meer erzeugen ungefähr die Hälfte des durch Photosynthese gebildeten Sauerstoffs.

**Selbst beobachten:** Eine Wasserpflanze wie die Wasserpest gibt im hellen Licht sichtbare Gasbläschen ab.

**Wie geht es weiter?** In der nächsten Lektion „Der Kohlenstoffkreislauf: Wohin geht unser CO₂?“ verfolgst du den Kohlenstoff zwischen Luft, Pflanzen und Meer.`,
    zh: `**食物和木材：** 植物用葡萄糖合成别的物质，例如土豆和谷物中的淀粉，以及木材中的纤维素。

**温室：** 有些园艺场向温室里额外通入 CO₂。在光照充足时，植物会长得更快。

**氧气：** 提供氧气的不只是森林。在光合作用产生的氧气中，大约一半来自海洋里微小的藻类和细菌。

**亲自观察：** 水蕴草这类水生植物在强光下会放出看得见的气泡。

**接下来学什么？** 在下一课“碳循环：我们的 CO₂ 去了哪里？”中，你会追踪碳在空气、植物和海洋之间的去向。`,
    en: `**Food and wood:** From glucose, plants build for example the starch in potatoes and cereals and the cellulose in wood.

**Greenhouses:** Some growers feed extra CO₂ into their greenhouses. With enough light the plants then grow faster.

**Oxygen:** Forests are not the only source. Tiny algae and bacteria in the sea produce about half of the oxygen made by photosynthesis.

**See for yourself:** A water plant such as waterweed gives off visible gas bubbles in bright light.

**What comes next?** In the next lesson, "The carbon cycle: where does our CO₂ go?", you follow carbon between the air, plants and the sea.`
  },
  quiz: [
    {
      q: { de: 'Eine Pflanze bildet 3 mol Traubenzucker durch Photosynthese. Wie viel CO₂ verbraucht sie dafür?', zh: '一株植物通过光合作用生成 3 mol 葡萄糖。它要消耗多少 CO₂？', en: 'A plant forms 3 mol of glucose by photosynthesis. How much CO₂ does it use for this?' },
      options: [
        { de: '792 g', zh: '792 g', en: '792 g' },
        { de: '132 g', zh: '132 g', en: '132 g' },
        { de: '576 g', zh: '576 g', en: '576 g' }
      ],
      answer: 0,
      explain: { de: 'Pro Mol Zucker sind es 6 mol CO₂, also 264 g. 3 · 264 g = 792 g.', zh: '每摩尔葡萄糖需要 6 mol CO₂，即 264 g。3 · 264 g = 792 g。', en: 'Each mole of sugar needs 6 mol of CO₂, that is 264 g. 3 · 264 g = 792 g.' }
    },
    {
      q: { de: 'Eine lebende Bohnenpflanze steht in völliger Dunkelheit. Welcher Gasaustausch überwiegt?', zh: '一株活的菜豆植株处在完全黑暗中。主要发生哪种气体交换？', en: 'A living bean plant stands in complete darkness. Which gas exchange predominates?' },
      options: [
        { de: 'Sie nimmt O₂ auf und gibt CO₂ ab.', zh: '吸收 O₂，放出 CO₂。', en: 'It takes up O₂ and gives off CO₂.' },
        { de: 'Sie nimmt CO₂ auf und gibt O₂ ab.', zh: '吸收 CO₂，放出 O₂。', en: 'It takes up CO₂ and gives off O₂.' },
        { de: 'Sie tauscht überhaupt keine Gase aus.', zh: '完全不交换气体。', en: 'It exchanges no gases at all.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Licht gibt es keine Photosynthese, die Zellatmung läuft aber weiter.', zh: '没有光就没有光合作用，但细胞呼吸仍在继续。', en: 'Without light there is no photosynthesis, but cellular respiration goes on.' }
    },
    {
      q: { de: 'Wie viele O₂-Moleküle werden bei der Photosynthese laut Gesamtgleichung pro verbrauchtem CO₂-Molekül frei?', zh: '按照光合作用的总方程式，每消耗一个 CO₂ 分子放出几个 O₂ 分子？', en: 'According to the overall equation of photosynthesis, how many O₂ molecules are released per CO₂ molecule used?' },
      options: [
        { de: '1', zh: '1', en: '1' },
        { de: '6', zh: '6', en: '6' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 0,
      explain: { de: '6 CO₂ ergeben 6 O₂, das Verhältnis ist also 1 zu 1.', zh: '6 个 CO₂ 对应 6 个 O₂，比例是 1 比 1。', en: '6 CO₂ give 6 O₂, so the ratio is 1 to 1.' }
    }
  ],
  ledger: [
    { v: 264, calc: () => 6 * 44, note: 'g CO2 per mol glucose' },
    { v: 108, calc: () => 6 * 18, note: 'g water per mol glucose' },
    { v: 192, calc: () => 6 * 32, note: 'g O2 per mol glucose' },
    { v: 900, calc: () => 5 * 180, note: 'g glucose, 5 mol' },
    { v: 1080, calc: () => 6 * 180, note: 'g glucose, 6 mol' },
    { v: 1260, calc: () => 7 * 180, note: 'g glucose, 7 mol' },
    { v: 1440, calc: () => 8 * 180, note: 'g glucose, 8 mol' },
    { v: 1320, calc: () => 5 * 264, note: 'g CO2, 5 mol' },
    { v: 540, calc: () => 5 * 108, note: 'g water, 5 mol' },
    { v: 960, calc: () => 5 * 192, note: 'g O2, 5 mol' },
    { v: 1584, calc: () => 6 * 264, note: 'g CO2, 6 mol' },
    { v: 648, calc: () => 6 * 108, note: 'g water, 6 mol' },
    { v: 1152, calc: () => 6 * 192, note: 'g O2, 6 mol' },
    { v: 1848, calc: () => 7 * 264, note: 'g CO2, 7 mol' },
    { v: 756, calc: () => 7 * 108, note: 'g water, 7 mol' },
    { v: 1344, calc: () => 7 * 192, note: 'g O2, 7 mol' },
    { v: 2112, calc: () => 8 * 264, note: 'g CO2, 8 mol' },
    { v: 864, calc: () => 8 * 108, note: 'g water, 8 mol' },
    { v: 1536, calc: () => 8 * 192, note: 'g O2, 8 mol' },
    { v: 18, calc: () => 6 * 2 + 6, note: 'O atoms per side' },
    { v: 5.21, calc: () => 1000 / 192, note: 'mol glucose for 1 kg O2' },
    { v: 7.58, calc: () => 2000 / 264, note: 'mol glucose for 2 kg CO2' },
    { v: 372, calc: () => 264 + 108, note: 'g per side, 1 mol' },
    { v: 1.47, calc: () => 264 / 180, note: 'g CO2 per g glucose' },
    { v: 1.07, calc: () => 192 / 180, note: 'g O2 per g glucose' },
    { v: 792, calc: () => 3 * 264, note: 'g CO2 for 3 mol' },
    { v: 132, calc: () => 3 * 44, note: 'quiz distractor' },
    { v: 576, calc: () => 3 * 192, note: 'quiz distractor' }
  ]
});
