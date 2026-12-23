/* C-C07 · Wissen: Alkoholische Gärung / 酒精发酵 / Alcoholic fermentation */
Lab.deep({
  id: 'C-C07',
  lead: {
    de: 'Bei der [[alkoholische_gaerung|alkoholischen Gärung]] zerlegt Hefe ohne Sauerstoff Traubenzucker in Ethanol und Kohlenstoffdioxid. Wie schnell das geht, hängt stark von der Temperatur ab – und die Masse bleibt dabei erhalten.',
    zh: '在[[alkoholische_gaerung|酒精发酵]]中，酵母在无氧条件下把葡萄糖分解成乙醇和二氧化碳。反应的快慢与温度关系很大——而整个过程中质量守恒。',
    en: 'In [[alkoholische_gaerung|alcoholic fermentation]] yeast breaks glucose down into ethanol and carbon dioxide without oxygen. How fast this happens depends strongly on the temperature – and mass is conserved throughout.'
  },
  seen: {
    de: `Im Labor steht ein Kolben mit **1 L Wasser und 100 g Traubenzucker**, oben darauf sitzt ein Luftballon. Du konntest die Hefe zugeben oder weglassen, die Temperatur wählen und die Zeit bis 7 Tage vorstellen. Das Diagramm zeigt, wie viel von den 100 g Zucker schon vergoren ist.

Zuerst hast du nach **3 Tagen** verschiedene Temperaturen verglichen:

<table><tr><th>Temperatur</th><th>Zucker vergoren</th><th>Ethanol</th><th>CO₂</th><th>Gas etwa</th></tr><tr><td>5 °C</td><td>0 g</td><td>0 g</td><td>0 g</td><td>0,0 L</td></tr><tr><td>20 °C</td><td>22 g</td><td>11 g</td><td>11 g</td><td>6,0 L</td></tr><tr><td>30 °C</td><td>64 g</td><td>32 g</td><td>31 g</td><td>17,3 L</td></tr><tr><td>60 °C</td><td>0 g</td><td>0 g</td><td>0 g</td><td>0,0 L</td></tr></table>

Zwei Zeilen zeigen „0 g“, aber aus verschiedenen Gründen. Bei 5 °C ist die Hefe nur extrem langsam: Die Menge ist so klein, dass sie auf 0 g gerundet wird. Bei 60 °C ist die Hefe tot.

Dann blieb die Lösung bei 30 °C **7 Tage** stehen. Ohne Hefe passierte nichts, es entstand kein Gas. Mit Hefe waren 91 g Zucker vergoren: 46 g Ethanol und 44 g CO₂, etwa 24,6 L Gas. Dass 46 g und 44 g zusammen nur 90 g ergeben, liegt am Runden: Das Labor rundet jede Zahl einzeln.

Die Zahlen stammen aus einem vereinfachten Modell, und der Ballon ist nicht maßstäblich gezeichnet.`,
    zh: `实验室里有一个烧瓶，装着 **1 L 水和 100 g 葡萄糖**，瓶口套着一个气球。你可以加酵母或不加，选择温度，并把时间调到最多 7 天。图表显示这 100 g 糖里已经发酵了多少。

首先你在 **3 天**时比较了不同的温度：

<table><tr><th>温度</th><th>已发酵的糖</th><th>乙醇</th><th>CO₂</th><th>气体约</th></tr><tr><td>5 °C</td><td>0 g</td><td>0 g</td><td>0 g</td><td>0.0 L</td></tr><tr><td>20 °C</td><td>22 g</td><td>11 g</td><td>11 g</td><td>6.0 L</td></tr><tr><td>30 °C</td><td>64 g</td><td>32 g</td><td>31 g</td><td>17.3 L</td></tr><tr><td>60 °C</td><td>0 g</td><td>0 g</td><td>0 g</td><td>0.0 L</td></tr></table>

有两行都是“0 g”，但原因不同。5 °C 时酵母只是工作得极其缓慢：发酵的量太小，四舍五入后就是 0 g。60 °C 时酵母已经死了。

接着让溶液在 30 °C 下放置 **7 天**。不加酵母时什么也没发生，没有气体产生。加了酵母时，91 g 糖发酵了：生成 46 g 乙醇和 44 g CO₂，约 24.6 L 气体。46 g 加 44 g 只有 90 g，这是舍入造成的：实验室对每个数分别四舍五入。

这些数字来自一个简化的模型，气球也不是按比例画的。`,
    en: `In the lab there is a flask with **1 L of water and 100 g of glucose**, with a balloon on top. You could add yeast or leave it out, choose the temperature and move the time forward up to 7 days. The diagram shows how much of the 100 g of sugar has fermented.

First you compared different temperatures after **3 days**:

<table><tr><th>Temperature</th><th>Sugar fermented</th><th>Ethanol</th><th>CO₂</th><th>Gas about</th></tr><tr><td>5 °C</td><td>0 g</td><td>0 g</td><td>0 g</td><td>0.0 L</td></tr><tr><td>20 °C</td><td>22 g</td><td>11 g</td><td>11 g</td><td>6.0 L</td></tr><tr><td>30 °C</td><td>64 g</td><td>32 g</td><td>31 g</td><td>17.3 L</td></tr><tr><td>60 °C</td><td>0 g</td><td>0 g</td><td>0 g</td><td>0.0 L</td></tr></table>

Two rows show "0 g", but for different reasons. At 5 °C the yeast is just extremely slow: the amount is so small that it rounds to 0 g. At 60 °C the yeast is dead.

Then the solution stood at 30 °C for **7 days**. Without yeast nothing happened, no gas formed. With yeast 91 g of sugar had fermented: 46 g of ethanol and 44 g of CO₂, about 24.6 L of gas. That 46 g and 44 g add up to only 90 g is due to rounding: the lab rounds each number separately.

The numbers come from a simplified model, and the balloon is not drawn to scale.`
  },
  why: {
    de: `Hefen sind winzige einzellige Pilze. Wie du brauchen sie Energie zum Leben. Mit Sauerstoff können sie atmen und Zucker vollständig zu CO₂ und Wasser abbauen. Fehlt der Sauerstoff, können sie den Zucker nur teilweise abbauen. Das liefert viel weniger Energie, reicht aber zum Überleben. Übrig bleibt Ethanol, ein [[alkohol]], in dem noch viel Energie steckt – deshalb brennt er.

Die Arbeit erledigen **Enzyme**. Das sind [[protein|Proteine]], die als [[katalysator|Katalysatoren]] wirken: Sie beschleunigen eine Reaktion und werden dabei nicht verbraucht. Der Zucker wird in vielen kleinen Schritten umgebaut, für jeden Schritt gibt es ein eigenes Enzym. Stell dir ein Fließband vor, an dem jede Station nur einen Handgriff macht.

**Warum die Temperatur so wichtig ist:** In der Wärme bewegen sich die Teilchen schneller. Zucker und Enzym treffen öfter und heftiger aufeinander, die Gärung wird schneller. Wird es aber zu heiß, verlieren die Enzyme ihre Form. Man sagt, sie **denaturieren** – wie das Eiklar, das beim Braten fest wird. Ein so verformtes Enzym passt nicht mehr zum Zucker. Abkühlen hilft dann nicht: Die Hefe ist abgestorben. In der Kälte dagegen ist sie nur gebremst und wird in der Wärme wieder aktiv.

**Warum die Gärung aufhört:**
<ul><li>Der Zucker ist verbraucht. Die Kurve im Diagramm wird immer flacher, weil immer weniger Zucker übrig ist.</li><li>Das Ethanol reichert sich an. Es ist ein Zellgift und hemmt ab einer gewissen Menge die Hefe selbst.</li><li>Die Hefe wird zu stark erhitzt und stirbt.</li></ul>

In deinem Versuch begrenzen der Zuckervorrat und die Temperatur die Gärung. Die Hemmung durch Ethanol berücksichtigt das Modell nicht.`,
    zh: `酵母是很小的单细胞真菌。和你一样，它们需要能量才能生存。有氧气时，它们可以进行呼吸，把糖彻底分解为 CO₂ 和水。没有氧气时，它们只能把糖部分分解。这样得到的能量少得多，但足以维持生存。剩下的是乙醇，一种[[alkohol]]，里面还储存着很多能量——所以它能燃烧。

这些工作由**酶**完成。酶是起[[katalysator|催化剂]]作用的[[protein|蛋白质]]：它们加快反应，本身却不被消耗。糖要经过许多小步骤才能转化，每一步都有专门的酶。可以把它想象成一条流水线，每个工位只做一个动作。

**为什么温度这么重要：** 温度高时，粒子运动得更快。糖和酶相遇得更频繁、更剧烈，发酵就更快。但如果太热，酶就会失去原来的形状，这叫作**变性**——就像蛋清煎过以后凝固一样。变了形的酶和糖就对不上了。这时再降温也没有用：酵母已经死了。低温则只是让它放慢，回到温暖处又会活跃起来。

**发酵为什么会停下来：**
<ul><li>糖用完了。图表里的曲线越来越平，因为剩下的糖越来越少。</li><li>乙醇越积越多。它对细胞有毒，达到一定量后会抑制酵母自己。</li><li>酵母受热过度而死亡。</li></ul>

在你的实验里，限制发酵的是糖的存量和温度。这个模型没有考虑乙醇的抑制作用。`,
    en: `Yeasts are tiny single-celled fungi. Like you, they need energy to live. With oxygen they can respire and break sugar down completely into CO₂ and water. Without oxygen they can only break it down partly. This gives much less energy but is enough to survive. What is left over is ethanol, an [[alkohol]] that still holds a lot of energy – which is why it burns.

The work is done by **enzymes**. These are [[protein|proteins]] that act as [[katalysator|catalysts]]: they speed up a reaction and are not used up. The sugar is converted in many small steps, each with its own enzyme. Picture an assembly line where every station does just one move.

**Why temperature matters so much:** when it is warm, particles move faster. Sugar and enzyme meet more often and harder, so fermentation speeds up. But if it gets too hot, the enzymes lose their shape. We say they **denature** – like egg white turning solid in the pan. An enzyme that has lost its shape no longer fits the sugar. Cooling down does not help then: the yeast has died. In the cold, by contrast, it is only slowed and becomes active again in the warmth.

**Why fermentation stops:**
<ul><li>The sugar is used up. The curve in the diagram gets flatter because less and less sugar is left.</li><li>Ethanol builds up. It is toxic to cells and, above a certain amount, inhibits the yeast itself.</li><li>The yeast is heated too strongly and dies.</li></ul>

In your experiment the sugar supply and the temperature limit the fermentation. The model leaves out the inhibition by ethanol.`
  },
  formula: {
    intro: {
      de: 'Eine Reaktionsgleichung zählt die Teilchen: Links und rechts stehen gleich viele Atome jeder Sorte, nämlich 6 C, 12 H und 6 O. Mit den [[molare_masse|molaren Massen]] wird daraus eine Massenbilanz.',
      zh: '化学方程式是在数粒子：左右两边每种原子的个数相同，都是 6 个 C、12 个 H 和 6 个 O。再用上[[molare_masse|摩尔质量]]，就能得到质量的账目。',
      en: 'A chemical equation counts particles: both sides have the same number of atoms of each kind, namely 6 C, 12 H and 6 O. With the [[molare_masse|molar masses]] it becomes a mass balance.'
    },
    eq: 'C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂',
    read: {
      de: 'Ein Molekül Traubenzucker reagiert zu zwei Molekülen Ethanol und zwei Molekülen Kohlenstoffdioxid.',
      zh: '一个葡萄糖分子反应生成两个乙醇分子和两个二氧化碳分子。',
      en: 'One molecule of glucose reacts to give two molecules of ethanol and two molecules of carbon dioxide.'
    },
    symbols: [
      ['C₆H₁₂O₆', { de: 'Traubenzucker (Glucose), M = 180 g/mol', zh: '葡萄糖，M = 180 g/mol', en: 'glucose, M = 180 g/mol' }],
      ['C₂H₅OH', { de: 'Ethanol, M = 46 g/mol', zh: '乙醇，M = 46 g/mol', en: 'ethanol, M = 46 g/mol' }],
      ['CO₂', { de: 'Kohlenstoffdioxid, M = 44 g/mol', zh: '二氧化碳，M = 44 g/mol', en: 'carbon dioxide, M = 44 g/mol' }]
    ],
    example: {
      de: `Aus 180 g Zucker entstehen 2 · 46 g = 92 g Ethanol und 2 · 44 g = 88 g CO₂. Zusammen sind das wieder 180 g ([[massenerhaltung]]).

Nach 7 Tagen bei 30 °C sind ungerundet 90,5 g Zucker vergoren (angezeigt: 91 g). Dreisatz:

Ethanol: 90,5 g · 92 / 180 ≈ **46 g**

CO₂: 90,5 g · 88 / 180 ≈ **44 g**

44 g CO₂ sind etwa 1 mol. Bei Zimmerbedingungen nimmt 1 mol Gas ungefähr 24 L ein. Das passt zu den etwa 24,6 L im Labor.`,
      zh: `180 g 糖生成 2 × 46 g = 92 g 乙醇和 2 × 44 g = 88 g CO₂。加起来又是 180 g（[[massenerhaltung]]）。

30 °C 下 7 天后，未舍入的发酵糖量是 90.5 g（显示为 91 g）。按比例计算：

乙醇：90.5 g × 92 / 180 ≈ **46 g**

CO₂：90.5 g × 88 / 180 ≈ **44 g**

44 g CO₂ 大约是 1 mol。在室温常压下，1 mol 气体约占 24 L。这和实验室里的约 24.6 L 相符。`,
      en: `180 g of sugar gives 2 × 46 g = 92 g of ethanol and 2 × 44 g = 88 g of CO₂. Together that is 180 g again ([[massenerhaltung]]).

After 7 days at 30 °C the unrounded amount of fermented sugar is 90.5 g (shown: 91 g). By proportion:

Ethanol: 90.5 g × 92 / 180 ≈ **46 g**

CO₂: 90.5 g × 88 / 180 ≈ **44 g**

44 g of CO₂ is about 1 mol. At room conditions 1 mol of gas takes up roughly 24 L. This matches the about 24.6 L in the lab.`
    },
    deeper: {
      de: 'Das Modell rechnet so, als ob das ganze CO₂ als Gas aus der Flüssigkeit entweicht. In Wirklichkeit bleibt ein Teil im Wasser gelöst, wie im Sprudel. Außerdem verbraucht die Hefe etwas Zucker, um zu wachsen, und es entstehen kleine Mengen Nebenprodukte. Die echte Ausbeute liegt darum etwas unter der berechneten.',
      zh: '这个模型假定全部 CO₂ 都以气体形式从液体中逸出。实际上有一部分仍溶解在水里，就像汽水那样。另外，酵母要用掉一些糖来生长，还会生成少量副产物。所以实际产量比计算值稍低。',
      en: 'The model assumes that all the CO₂ leaves the liquid as gas. In reality part of it stays dissolved in the water, as in fizzy water. The yeast also uses some sugar to grow, and small amounts of by-products form. The real yield is therefore somewhat below the calculated one.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zucker wird von allein zu Alkohol, wenn man lange genug wartet.“', zh: '“只要等得够久，糖自己就会变成酒精。”', en: '"Sugar turns into alcohol by itself if you wait long enough."' },
      fix: {
        de: 'Ohne Hefe blieb die Zuckerlösung in deinem Versuch auch nach 7 Tagen unverändert. Es braucht die Enzyme von Lebewesen. Gärt ein offen stehender Fruchtsaft scheinbar „von selbst“, dann sind Hefen aus der Umgebung hineingeraten.',
        zh: '在你的实验里，不加酵母的糖溶液放了 7 天也没有变化。这个反应需要生物的酶。敞口的果汁看上去“自己”发酵了，其实是环境中的酵母进到了里面。',
        en: 'Without yeast the sugar solution in your experiment was unchanged even after 7 days. It takes the enzymes of living things. When an open fruit juice seems to ferment "by itself", yeasts from the surroundings have got into it.'
      }
    },
    {
      claim: { de: '„Je heißer, desto schneller gärt es.“', zh: '“温度越高，发酵越快。”', en: '"The hotter, the faster it ferments."' },
      fix: {
        de: 'Das gilt nur bis zu einer günstigsten Temperatur, im Modell etwa 30 bis 35 °C. Darüber wird die Gärung wieder langsamer, und bei 60 °C entstand gar nichts: Die Enzyme sind zerstört.',
        zh: '这只在最适温度以下成立，模型里最适温度大约是 30 到 35 °C。超过以后发酵又变慢，到 60 °C 时什么也没生成：酶已经被破坏了。',
        en: 'This holds only up to a best temperature, about 30 to 35 °C in the model. Above it fermentation slows again, and at 60 °C nothing formed at all: the enzymes are destroyed.'
      }
    },
    {
      claim: { de: '„Beim Gären verschwindet Masse, denn es ist weniger Zucker da.“', zh: '“发酵时质量消失了，因为糖变少了。”', en: '"Mass disappears during fermentation, because there is less sugar."' },
      fix: {
        de: 'Der Zucker wird nur umgebaut. Seine Atome stecken jetzt in Ethanol und CO₂. Entweicht das Gas aus einem offenen Gefäß, zeigt die Waage zwar weniger an – das CO₂ ist aber nur in die Luft gegangen.',
        zh: '糖只是被改组了，它的原子现在在乙醇和 CO₂ 里。如果气体从敞口容器里跑掉，天平的读数确实会变小——但 CO₂ 只是进到了空气里。',
        en: 'The sugar is only rearranged. Its atoms are now in ethanol and CO₂. If the gas escapes from an open vessel, the balance does read less – but the CO₂ has only gone into the air.'
      }
    },
    {
      claim: { de: '„Die Hefe braucht zum Gären Sauerstoff.“', zh: '“酵母发酵需要氧气。”', en: '"Yeast needs oxygen to ferment."' },
      fix: {
        de: 'Gärung läuft gerade **ohne** Sauerstoff ab. In der Gleichung steht links kein O₂. Bei viel Sauerstoff und wenig Zucker atmet die Hefe und wächst kräftig, statt viel Ethanol zu bilden.',
        zh: '发酵恰恰是在**没有**氧气时进行的。方程式左边没有 O₂。当氧气充足而糖很少时，酵母进行呼吸并大量生长，而不是生成很多乙醇。',
        en: 'Fermentation is precisely what happens **without** oxygen. There is no O₂ on the left of the equation. With plenty of oxygen and only a little sugar, yeast respires and grows strongly instead of making a lot of ethanol.'
      }
    }
  ],
  life: {
    de: `**Brot:** Mehl enthält vor allem Stärke. Enzyme im Mehl spalten einen Teil davon in Zucker, die Hefe vergärt ihn. Das CO₂ bleibt im zähen Teig gefangen und bläht ihn auf. Im Ofen dehnen sich die Gasblasen weiter aus, die Hefe stirbt, der Teig wird fest – die Löcher bleiben. Das Ethanol verdampft beim Backen größtenteils.

**Bioethanol:** In großen Anlagen wird Zucker aus Zuckerrüben oder aus der Stärke von Getreide vergoren. Das Ethanol wird durch [[destillation]] und weitere Schritte abgetrennt und dem Benzin beigemischt. E10 enthält bis zu 10 Volumenprozent Ethanol.

**Biogas:** Auch in der Biogasanlage arbeiten Kleinstlebewesen ohne Sauerstoff, allerdings andere als Hefen. Verschiedene Bakterien und sogenannte Archaeen bauen Gülle, Bioabfall oder Pflanzen schrittweise ab. Es entsteht ein Gasgemisch vor allem aus Methan und CO₂. Das Methan wird verbrannt, um Strom und Wärme zu gewinnen.

Ethanol ist übrigens ein Zellgift – auch für den Menschen und besonders für Kinder und Jugendliche.

In der nächsten Lektion, **Oxidation der Alkohole**, erfährst du, was aus Ethanol bei einer [[oxidation]] entstehen kann.`,
    zh: `**面包：** 面粉的主要成分是淀粉。面粉里的酶把一部分淀粉分解成糖，酵母再让糖发酵。CO₂ 被有黏性的面团包住，使面团膨胀。在烤箱里气泡继续胀大，酵母死亡，面团定型——气孔就留下了。乙醇在烘烤时大部分蒸发掉。

**生物乙醇：** 在大型工厂里，人们让甜菜里的糖或由谷物淀粉得到的糖发酵。乙醇经过[[destillation]]和进一步处理分离出来，掺进汽油。E10 汽油最多含体积分数 10% 的乙醇。

**沼气：** 沼气池里同样是微生物在无氧条件下工作，不过不是酵母。多种细菌和所谓的古菌一步步分解粪便、厨余垃圾或植物，生成主要由甲烷和 CO₂ 组成的混合气体。燃烧其中的甲烷可以发电和供热。

顺便提醒：乙醇对细胞有毒——对人也一样，对儿童和青少年危害尤其大。

下一课**醇的氧化**中，你会了解乙醇发生[[oxidation]]时能变成什么。`,
    en: `**Bread:** flour consists mainly of starch. Enzymes in the flour split some of it into sugar, and the yeast ferments it. The CO₂ is trapped in the stretchy dough and makes it rise. In the oven the gas bubbles expand further, the yeast dies and the dough sets – the holes remain. Most of the ethanol evaporates during baking.

**Bioethanol:** in large plants, sugar from sugar beet or from the starch of cereals is fermented. The ethanol is separated by [[destillation]] and further steps and blended into petrol. E10 contains up to 10 per cent ethanol by volume.

**Biogas:** a biogas plant also relies on microorganisms working without oxygen, though not yeasts. Various bacteria and so-called archaea break down slurry, organic waste or plants step by step. The result is a gas mixture mainly of methane and CO₂. The methane is burnt to produce electricity and heat.

By the way, ethanol is toxic to cells – in humans too, and especially for children and teenagers.

In the next lesson, **Oxidation of alcohols**, you will find out what ethanol can turn into through [[oxidation]].`
  },
  quiz: [
    {
      q: { de: 'Hefe mit Zuckerlösung stand einige Stunden im Kühlschrank und gärte kaum. Nun steht sie bei 30 °C, Zucker ist noch genug da. Was passiert?', zh: '酵母和糖溶液在冰箱里放了几小时，几乎没有发酵。现在放到 30 °C，糖还很充足。会发生什么？', en: 'Yeast in sugar solution stood in the fridge for a few hours and hardly fermented. Now it is at 30 °C and there is still plenty of sugar. What happens?' },
      options: [
        { de: 'Die Hefe wird wieder aktiv und gärt deutlich schneller.', zh: '酵母重新活跃起来，发酵明显加快。', en: 'The yeast becomes active again and ferments much faster.' },
        { de: 'Nichts, denn die Kälte hat die Enzyme zerstört.', zh: '什么也不发生，因为低温破坏了酶。', en: 'Nothing, because the cold destroyed the enzymes.' },
        { de: 'Das Ethanol wird wieder zu Zucker.', zh: '乙醇又变回糖。', en: 'The ethanol turns back into sugar.' }
      ],
      answer: 0,
      explain: { de: 'Kälte bremst die Hefe nur. Erst starke Hitze zerstört die Enzyme dauerhaft.', zh: '低温只是让酵母变慢。只有高温才会永久破坏酶。', en: 'Cold only slows the yeast down. Only strong heat destroys the enzymes for good.' }
    },
    {
      q: { de: '90 g Traubenzucker vergären vollständig nach C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. Wie viel Ethanol entsteht?', zh: '90 g 葡萄糖按 C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂ 完全发酵。生成多少乙醇？', en: '90 g of glucose ferments completely according to C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. How much ethanol forms?' },
      options: [
        { de: '46 g', zh: '46 g', en: '46 g' },
        { de: '92 g', zh: '92 g', en: '92 g' },
        { de: '23 g', zh: '23 g', en: '23 g' },
        { de: '90 g', zh: '90 g', en: '90 g' }
      ],
      answer: 0,
      explain: { de: '90 g sind 0,5 mol Glucose (M = 180 g/mol). Daraus entsteht 1 mol Ethanol, also 46 g.', zh: '90 g 葡萄糖是 0.5 mol（M = 180 g/mol），生成 1 mol 乙醇，即 46 g。', en: '90 g is 0.5 mol of glucose (M = 180 g/mol). It gives 1 mol of ethanol, which is 46 g.' }
    },
    {
      q: { de: 'Warum hat fertig gebackenes Hefebrot Löcher?', zh: '烤好的发酵面包里为什么有气孔？', en: 'Why does baked yeast bread have holes?' },
      options: [
        { de: 'Die Hefe hat CO₂ gebildet; die Gasblasen blieben im fest gewordenen Teig zurück.', zh: '酵母产生了 CO₂；气泡留在了定型的面团里。', en: 'The yeast made CO₂; the gas bubbles were left behind in the set dough.' },
        { de: 'Die Hefe frisst Löcher in das fertig gebackene Brot.', zh: '酵母在烤好的面包里啃出了洞。', en: 'The yeast eats holes into the baked bread.' },
        { de: 'Beim Backen wird Sauerstoff aus dem Zucker frei.', zh: '烘烤时糖释放出氧气。', en: 'Oxygen is released from the sugar during baking.' }
      ],
      answer: 0,
      explain: { de: 'Das Gas entsteht durch die Gärung vor und zu Beginn des Backens. Im heißen Ofen stirbt die Hefe, der Teig erstarrt um die Blasen.', zh: '气体是在烘烤之前和刚开始烘烤时由发酵产生的。在高温烤箱里酵母死亡，面团在气泡周围定型。', en: 'The gas comes from fermentation before and at the start of baking. In the hot oven the yeast dies and the dough sets around the bubbles.' }
    }
  ],
  ledger: [
    { v: 22, calc: () => 100 * (1 - Math.exp(-0.35 * Math.exp(-(((20 - 32) / 10) ** 2)) * 3)), approx: true, note: 'sugar 20 °C, 3 d' },
    { v: 11, calc: () => 22.02 * 92 / 180, approx: true, note: 'ethanol 20 °C, 3 d' },
    { v: 6.0, calc: () => 22.02 * 88 / 180 / 1.8, approx: true, note: 'gas 20 °C, 3 d' },
    { v: 64, calc: () => 100 * (1 - Math.exp(-0.35 * Math.exp(-(((30 - 32) / 10) ** 2)) * 3)), approx: true, note: 'sugar 30 °C, 3 d' },
    { v: 32, calc: () => 63.54 * 92 / 180, approx: true, note: 'ethanol 30 °C, 3 d' },
    { v: 31, calc: () => 63.54 * 88 / 180, approx: true, note: 'CO2 30 °C, 3 d' },
    { v: 17.3, calc: () => 63.54 * 88 / 180 / 1.8, approx: true, note: 'gas 30 °C, 3 d' },
    { v: 91, calc: () => 100 * (1 - Math.exp(-0.35 * Math.exp(-(((30 - 32) / 10) ** 2)) * 7)), approx: true, note: 'sugar 30 °C, 7 d' },
    { v: 90.5, calc: () => 100 * (1 - Math.exp(-0.35 * Math.exp(-0.04) * 7)), note: 'unrounded sugar 30 °C, 7 d' },
    { v: 46, calc: () => 90.5 * 92 / 180, approx: true, note: 'ethanol 7 d' },
    { v: 44, calc: () => 90.5 * 88 / 180, approx: true, note: 'CO2 7 d' },
    { v: 90, calc: () => 46 + 44, note: 'sum of rounded values' },
    { v: 24.6, calc: () => 90.5 * 88 / 180 / 1.8, approx: true, note: 'gas 7 d' },
    { v: 92, calc: () => 2 * 46, note: 'ethanol from 180 g' },
    { v: 88, calc: () => 2 * 44, note: 'CO2 from 180 g' },
    { v: 180, calc: () => 92 + 88, note: 'mass balance' },
    { v: 0.5, calc: () => 90 / 180, note: 'quiz 2 mol' },
    { v: 24, calc: () => 24, note: 'molar gas volume at room conditions, L/mol' },
    { v: 23, calc: () => 46 / 2, note: 'quiz 2 wrong option' }
  ]
});
