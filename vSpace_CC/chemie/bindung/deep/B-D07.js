/* B-D07 · Wissen: Ligandenaustausch und Komplexstabilität / 配体交换与配合物稳定性 / Ligand exchange and complex stability */
Lab.deep({
  id: 'B-D07',
  lead: {
    de: 'In einem Komplex können Liganden gegen andere ausgetauscht werden. Dieser **Ligandenaustausch** ist eine Gleichgewichtsreaktion, und die **Stabilitätskonstante** sagt, welcher Komplex am Ende überwiegt. Beim Kupfer siehst du das sofort an der Farbe.',
    zh: '配合物中的配体可以被别的配体换下来。这种**配体交换**是一个平衡反应，**稳定常数**说明最后哪种配合物占优势。对铜来说，从颜色上一眼就能看出来。',
    en: 'In a complex, ligands can be exchanged for others. This **ligand exchange** is an equilibrium reaction, and the **stability constant** tells which complex dominates in the end. With copper you see it at once from the colour.'
  },
  seen: {
    de: `Am Anfang hast du das Ion [Cu(H₂O)₆]²⁺ gesehen. Sechs Wasser-Moleküle umgeben das Kupfer: vier in einer Ebene (**äquatorial**) und zwei weiter entfernt oben und unten (**axial**). Die Lösung im Glas war hellblau.

Dann hast du mit dem Knopf **NH₃ zugeben** viermal nacheinander Ammoniak dazugegeben. Jedes Mal wurde ein äquatoriales Wasser-Molekül ersetzt, und die Farbe wurde kräftiger:

<table><tr><th>NH₃-Liganden</th><th>Teilchen</th><th>Farbe</th></tr><tr><td>0</td><td>[Cu(H₂O)₆]²⁺</td><td>hellblau</td></tr><tr><td>1</td><td>[Cu(NH₃)(H₂O)₅]²⁺</td><td>blau</td></tr><tr><td>2</td><td>[Cu(NH₃)₂(H₂O)₄]²⁺</td><td>blau</td></tr><tr><td>3</td><td>[Cu(NH₃)₃(H₂O)₃]²⁺</td><td>blau</td></tr><tr><td>4</td><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>tiefblau</td></tr></table>

Danach solltest du vorhersagen, was EDTA bewirkt, und hast **EDTA zugeben** gedrückt. Ein einziges edta⁴⁻-Ion verdrängte alle Liganden. Die Anzeige nannte lg K ≈ 18,8 für [Cu(edta)]²⁻ und lg β₄ ≈ 13 für den Kupfer-Tetrammin-Komplex. Die Lösung wurde wieder heller: blau statt tiefblau.`,
    zh: `一开始你看到的是 [Cu(H₂O)₆]²⁺ 离子。六个水分子围着铜：四个在同一平面内（**赤道位置**），另外两个在上下方，离得较远（**轴向位置**）。试管里的溶液呈浅蓝色。

接着你用按钮**加入 NH₃**先后四次加入氨。每次都有一个赤道位置的水分子被换掉，颜色也变得更浓：

<table><tr><th>NH₃ 配体数</th><th>粒子</th><th>颜色</th></tr><tr><td>0</td><td>[Cu(H₂O)₆]²⁺</td><td>浅蓝色</td></tr><tr><td>1</td><td>[Cu(NH₃)(H₂O)₅]²⁺</td><td>蓝色</td></tr><tr><td>2</td><td>[Cu(NH₃)₂(H₂O)₄]²⁺</td><td>蓝色</td></tr><tr><td>3</td><td>[Cu(NH₃)₃(H₂O)₃]²⁺</td><td>蓝色</td></tr><tr><td>4</td><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>深蓝色</td></tr></table>

然后你要预测 EDTA 会起什么作用，再按下**加入 EDTA**。仅仅一个 edta⁴⁻ 离子就取代了所有配体。读数给出：[Cu(edta)]²⁻ 的 lg K ≈ 18.8，四氨合铜配合物的 lg β₄ ≈ 13。溶液颜色又变浅了：从深蓝色变为蓝色。`,
    en: `At first you saw the ion [Cu(H₂O)₆]²⁺. Six water molecules surround the copper: four in one plane (**equatorial**) and two further away above and below (**axial**). The solution in the tube was light blue.

Then you added ammonia four times in a row with the button **Add NH₃**. Each time one equatorial water molecule was replaced, and the colour grew stronger:

<table><tr><th>NH₃ ligands</th><th>particle</th><th>colour</th></tr><tr><td>0</td><td>[Cu(H₂O)₆]²⁺</td><td>light blue</td></tr><tr><td>1</td><td>[Cu(NH₃)(H₂O)₅]²⁺</td><td>blue</td></tr><tr><td>2</td><td>[Cu(NH₃)₂(H₂O)₄]²⁺</td><td>blue</td></tr><tr><td>3</td><td>[Cu(NH₃)₃(H₂O)₃]²⁺</td><td>blue</td></tr><tr><td>4</td><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>deep blue</td></tr></table>

After that you had to predict what EDTA does, and pressed **Add EDTA**. A single edta⁴⁻ ion pushed out all the ligands. The readout gave lg K ≈ 18.8 for [Cu(edta)]²⁻ and lg β₄ ≈ 13 for the copper tetrammine complex. The solution became lighter again: blue instead of deep blue.`
  },
  why: {
    de: `**Was passiert beim Austausch?** Ein Ligand bindet, indem er ein freies Elektronenpaar für eine koordinative Bindung zur Verfügung stellt. Wasser, Ammoniak und EDTA können das alle. Die Bindungen werden ständig gelöst und neu geknüpft. Deshalb stellt sich ein [[gleichgewicht_chem|chemisches Gleichgewicht]] ein: Hin- und Rückreaktion laufen gleich schnell ab.

Stell dir Plätze in einer vollen Tanzfläche vor, auf der Paare ständig wechseln: Am Ende tanzen am häufigsten die, die am liebsten zusammenbleiben. Die Stärke dieser „Vorliebe“ gibt die Stabilitätskonstante an.

**Warum ändert sich die Farbe?** Die Liganden spalten die d-Orbitale des Cu²⁺-Ions energetisch auf. Ammoniak spaltet stärker als Wasser. Das absorbierte Licht wird energiereicher: Das Absorptionsmaximum wandert von etwa 800 nm zu etwa 600 nm. Man sieht die Komplementärfarbe, also ein kräftiges Blau.

**Warum gewinnt EDTA?** EDTA ist sechszähnig: Ein Teilchen besetzt alle sechs Plätze. Aus 2 Teilchen (Komplex und edta⁴⁻) werden 7 Teilchen (neuer Komplex, 4 NH₃ und 2 H₂O). Die Unordnung, also die Entropie, nimmt stark zu. Das heißt **Chelateffekt**. Löst sich ein „Greifarm“ kurz, hält EDTA mit den anderen noch fest und kann ihn leicht wieder schließen.

**Modell und Wirklichkeit:** Im Labor fügt jeder Klick genau ein NH₃ ein. In einer echten Lösung liegen mehrere dieser Komplexe gleichzeitig vor, und ihre Anteile hängen von der Ammoniak-Konzentration ab. Im Reagenzglas fällt außerdem bei wenig Ammoniak zuerst hellblaues Kupferhydroxid aus, das sich im Überschuss wieder löst.`,
    zh: `**交换时发生了什么？** 配体提供一对孤对电子形成配位键。水、氨和 EDTA 都能做到。这些键不断断开又重新形成，因此会建立[[gleichgewicht_chem|化学平衡]]：正反应和逆反应速率相等。

可以想象一个挤满人的舞池，舞伴不停地交换：最后最常一起跳舞的，是最愿意待在一起的那些组合。这种“偏爱”的强弱就用稳定常数表示。

**颜色为什么改变？** 配体使 Cu²⁺ 离子的 d 轨道发生能级分裂。氨造成的分裂比水大。被吸收的光能量更高：吸收峰从约 800 nm 移到约 600 nm。我们看到的是互补色，也就是浓浓的蓝色。

**为什么 EDTA 会胜出？** EDTA 是六齿配体：一个粒子就占满六个位置。2 个粒子（配合物和 edta⁴⁻）变成 7 个粒子（新配合物、4 个 NH₃ 和 2 个 H₂O）。混乱度即熵大大增加。这叫做**螯合效应**。如果某一只“爪子”暂时松开，EDTA 还靠其他爪子抓着，很容易再扣回去。

**模型与实际：** 实验室里每点一次正好加上一个 NH₃。真实溶液中这几种配合物同时存在，它们所占的比例取决于氨的浓度。另外，在试管中氨水少量时会先析出浅蓝色的氢氧化铜沉淀，氨水过量时沉淀又溶解。`,
    en: `**What happens in the exchange?** A ligand binds by offering a lone pair for a coordinate bond. Water, ammonia and EDTA can all do this. The bonds are constantly broken and formed again. So a [[gleichgewicht_chem|chemical equilibrium]] sets in: the forward and reverse reactions run at the same speed.

Picture a crowded dance floor where partners keep changing: in the end the pairs you see dancing most often are those that like to stay together. The stability constant measures how strong this "preference" is.

**Why does the colour change?** The ligands split the energy of the d orbitals of the Cu²⁺ ion. Ammonia splits them more strongly than water. The absorbed light has more energy: the absorption maximum moves from about 800 nm to about 600 nm. You see the complementary colour, a strong blue.

**Why does EDTA win?** EDTA is hexadentate: one particle fills all six sites. 2 particles (complex and edta⁴⁻) become 7 particles (new complex, 4 NH₃ and 2 H₂O). The disorder, that is the entropy, rises sharply. This is called the **chelate effect**. If one "claw" lets go for a moment, EDTA still holds on with the others and can easily close it again.

**Model and reality:** In the lab each click adds exactly one NH₃. In a real solution several of these complexes exist at the same time, and their shares depend on the ammonia concentration. In the test tube a little ammonia also first precipitates light-blue copper hydroxide, which dissolves again in excess.`
  },
  formula: {
    intro: {
      de: 'Für das Gesamtgleichgewicht [Cu(H₂O)₆]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4 H₂O gilt das [[massenwirkungsgesetz|Massenwirkungsgesetz]]. Die Produkte stehen oben, die Ausgangsstoffe unten, die Vorzahl 4 wird zum Exponenten. Wasser ist Lösungsmittel und wird nicht mitgeschrieben.',
      zh: '总平衡 [Cu(H₂O)₆]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4 H₂O 遵循[[massenwirkungsgesetz|质量作用定律]]。生成物写在分子上，反应物写在分母上，系数 4 变成指数。水是溶剂，不写进去。',
      en: 'The overall equilibrium [Cu(H₂O)₆]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4 H₂O follows the [[massenwirkungsgesetz|law of mass action]]. Products go on top, starting materials below, and the coefficient 4 becomes an exponent. Water is the solvent and is not written.'
    },
    eq: 'β₄ = c([Cu(NH₃)₄]²⁺) / ( c(Cu²⁺) · c⁴(NH₃) )',
    read: {
      de: 'Beta vier gleich Konzentration des Tetrammin-Komplexes durch Konzentration von Cu²⁺ mal Ammoniak-Konzentration hoch vier.',
      zh: 'β 四等于四氨合铜配合物的浓度除以 Cu²⁺ 浓度与氨浓度四次方的乘积。',
      en: 'Beta four equals the concentration of the tetrammine complex divided by the concentration of Cu²⁺ times the ammonia concentration to the fourth power.'
    },
    symbols: [
      ['β₄', { de: 'Stabilitätskonstante (Gesamtkonstante), hier in L⁴/mol⁴', zh: '稳定常数（累积常数），此处单位 L⁴/mol⁴', en: 'stability constant (overall constant), here in L⁴/mol⁴' }],
      ['c(…)', { de: 'Konzentration im Gleichgewicht in mol/L; c(Cu²⁺) meint das Aqua-Ion', zh: '平衡浓度，单位 mol/L；c(Cu²⁺) 指水合离子', en: 'equilibrium concentration in mol/L; c(Cu²⁺) means the aqua ion' }],
      ['c⁴(NH₃)', { de: 'Konzentration des freien Ammoniaks hoch vier', zh: '游离氨浓度的四次方', en: 'concentration of free ammonia to the fourth power' }]
    ],
    example: {
      de: 'Mit β₄ ≈ 10¹³ L⁴/mol⁴ rechnest du aus, wie stark der Komplex überwiegt: c(Komplex) / c(Cu²⁺) = β₄ · c⁴(NH₃).\n\nBei c(NH₃) = 1 mol/L ist das Verhältnis 10¹³ · 1⁴ = 10¹³. Bei c(NH₃) = 0,01 mol/L ist es 10¹³ · (10⁻²)⁴ = 10⁵. Die Konzentration wurde nur 100-mal kleiner, das Verhältnis aber 10⁸-mal. Beide Male gibt es viel mehr Komplex als freie Cu²⁺-Aqua-Ionen. (Gerechnet ist nur dieses eine Gleichgewicht. Die Zwischenstufen sind weggelassen; bei 0,01 mol/L liegen sie in einer echten Lösung in merklicher Menge vor.)',
      zh: '用 β₄ ≈ 10¹³ L⁴/mol⁴ 可以算出配合物占多大优势：c(配合物) / c(Cu²⁺) = β₄ · c⁴(NH₃)。\n\n当 c(NH₃) = 1 mol/L 时，比值为 10¹³ · 1⁴ = 10¹³。当 c(NH₃) = 0.01 mol/L 时，比值为 10¹³ · (10⁻²)⁴ = 10⁵。浓度只缩小到原来的 1/100，比值却缩小到 1/10⁸。两种情况下，配合物都远多于游离的 Cu²⁺ 水合离子。（这里只计算这一个平衡。中间产物被忽略了；在 0.01 mol/L 时，真实溶液中它们的量相当可观。）',
      en: 'With β₄ ≈ 10¹³ L⁴/mol⁴ you can calculate how strongly the complex dominates: c(complex) / c(Cu²⁺) = β₄ · c⁴(NH₃).\n\nAt c(NH₃) = 1 mol/L the ratio is 10¹³ · 1⁴ = 10¹³. At c(NH₃) = 0.01 mol/L it is 10¹³ · (10⁻²)⁴ = 10⁵. The concentration became only 100 times smaller, but the ratio 10⁸ times smaller. In both cases there is far more complex than free aqua Cu²⁺ ions. (Only this one equilibrium is calculated. The intermediate complexes are left out; at 0.01 mol/L a real solution contains noticeable amounts of them.)'
    },
    deeper: {
      de: 'Jeder einzelne Schritt hat eine eigene Konstante, und das Produkt ist β₄ = K₁ · K₂ · K₃ · K₄. Darum ist lg β₄ die Summe lg K₁ + lg K₂ + lg K₃ + lg K₄.\n\nFür den Austausch mit EDTA, [Cu(NH₃)₄]²⁺ + edta⁴⁻ ⇌ [Cu(edta)]²⁻ + 4 NH₃, gilt K = K(edta) / β₄. Mit den Werten der Anzeige: 10^(18,8 − 13) = 10^5,8, also ungefähr 6 · 10⁵ mol³/L³. Die Konstanten haben verschiedene Einheiten, weil verschieden viele Teilchen reagieren. Der einfache Vergleich „größere Konstante gewinnt“ gilt deshalb streng für Konzentrationen um 1 mol/L. In verdünnten Lösungen ist EDTA sogar noch stärker im Vorteil.',
      zh: '每一步都有自己的常数，乘起来就是 β₄ = K₁ · K₂ · K₃ · K₄。因此 lg β₄ 等于 lg K₁ + lg K₂ + lg K₃ + lg K₄。\n\n对于与 EDTA 的交换 [Cu(NH₃)₄]²⁺ + edta⁴⁻ ⇌ [Cu(edta)]²⁻ + 4 NH₃，有 K = K(edta) / β₄。代入读数中的数值：10^(18.8 − 13) = 10^5.8，约为 6 · 10⁵ mol³/L³。由于参加反应的粒子数不同，这些常数的单位也不同。所以“常数大者胜出”的简单比较严格说来只适用于 1 mol/L 左右的浓度。在稀溶液中 EDTA 的优势还更大。',
      en: 'Each single step has its own constant, and their product is β₄ = K₁ · K₂ · K₃ · K₄. So lg β₄ is the sum lg K₁ + lg K₂ + lg K₃ + lg K₄.\n\nFor the exchange with EDTA, [Cu(NH₃)₄]²⁺ + edta⁴⁻ ⇌ [Cu(edta)]²⁻ + 4 NH₃, we have K = K(edta) / β₄. With the values of the readout: 10^(18.8 − 13) = 10^5.8, about 6 · 10⁵ mol³/L³. The constants have different units because different numbers of particles react. The simple comparison "the larger constant wins" therefore holds strictly for concentrations around 1 mol/L. In dilute solutions EDTA has an even bigger advantage.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ammoniak lagert sich einfach an das nackte Cu²⁺-Ion an.“', zh: '“氨只是直接加到光秃秃的 Cu²⁺ 离子上。”', en: '"Ammonia simply attaches to the bare Cu²⁺ ion."' },
      fix: { de: 'In Wasser gibt es kein nacktes Cu²⁺. Es ist schon von Wasser-Liganden umgeben. NH₃ muss Wasser verdrängen: Es ist ein Austausch.', zh: '水中不存在光秃秃的 Cu²⁺，它早已被水配体包围。NH₃ 必须把水换下来：这是一种交换。', en: 'There is no bare Cu²⁺ in water. It is already surrounded by water ligands. NH₃ has to displace water: it is an exchange.' }
    },
    {
      claim: { de: '„Mit genug Ammoniak werden in wässriger Lösung einfach alle sechs Wasser-Moleküle ersetzt, so wie die ersten vier.“', zh: '“只要氨足够多，水溶液中六个水分子都会像前四个那样被换掉。”', en: '"With enough ammonia, all six water molecules in aqueous solution are simply replaced, just like the first four."' },
      fix: { de: 'Die vier äquatorialen werden leicht ersetzt. Auf den beiden axialen Plätzen mit den längeren Bindungen bindet NH₃ viel schwächer: Selbst ein fünftes NH₃ wird erst in sehr konzentrierter Ammoniaklösung merklich gebunden. Meist entsteht im Wesentlichen nur der Tetrammin-Komplex.', zh: '赤道位置的四个很容易被换掉。两个轴向位置的键较长，NH₃ 在那里结合得弱得多：就连第五个 NH₃ 也要在很浓的氨水中才会明显结合。通常基本上只生成四氨合铜配合物。', en: 'The four equatorial ones are replaced easily. On the two axial sites with their longer bonds NH₃ binds much more weakly: even a fifth NH₃ is bound noticeably only in very concentrated ammonia solution. Usually essentially only the tetrammine complex forms.' }
    },
    {
      claim: { de: '„Eine große Stabilitätskonstante heißt, dass die Reaktion schnell ist.“', zh: '“稳定常数大就说明反应快。”', en: '"A large stability constant means the reaction is fast."' },
      fix: { de: 'Nein. Die Konstante beschreibt nur die Lage des Gleichgewichts. Wie schnell es erreicht wird, ist eine andere Frage; manche sehr stabile Komplexe tauschen ihre Liganden nur langsam.', zh: '不对。常数只描述平衡的位置。多快达到平衡是另一回事；有些很稳定的配合物交换配体很慢。', en: 'No. The constant only describes the position of the equilibrium. How fast it is reached is another question; some very stable complexes exchange their ligands only slowly.' }
    },
    {
      claim: { de: '„Ist der tiefblaue Komplex einmal gebildet, bleibt er für immer.“', zh: '“深蓝色配合物一旦生成就永远不变。”', en: '"Once the deep-blue complex has formed, it stays for ever."' },
      fix: { de: 'Er steht im Gleichgewicht. Gibt man verdünnte Schwefelsäure dazu, wird NH₃ zu NH₄⁺, das kein freies Elektronenpaar mehr hat. Das Gleichgewicht verschiebt sich zurück, die Lösung wird wieder hellblau.', zh: '它处于平衡之中。加入稀硫酸后，NH₃ 变成 NH₄⁺，后者不再有孤对电子。平衡向回移动，溶液又变为浅蓝色。', en: 'It is in equilibrium. If dilute sulfuric acid is added, NH₃ turns into NH₄⁺, which has no lone pair left. The equilibrium shifts back and the solution turns light blue again.' }
    }
  ],
  life: {
    de: `**Blut:** Im Hämoglobin trägt ein Eisen-Ion den Sauerstoff als Ligand. Kohlenstoffmonooxid bindet dort etwa 200-mal stärker und verdrängt den Sauerstoff. Deshalb ist es so gefährlich. Ein großer Überschuss an Sauerstoff kann das Gleichgewicht wieder zurückschieben.

**Wasserhärte:** Im Labor bestimmt man Ca²⁺ und Mg²⁺ durch Titration mit EDTA. Ein Farbstoff als zweiter Ligand zeigt durch seinen Farbumschlag an, wann alle Ionen gebunden sind.

**Medizin:** Bei einer Bleivergiftung kann man eine EDTA-Verbindung geben. Sie bindet die Blei-Ionen, die dann mit dem Urin ausgeschieden werden.

**Foto:** Beim klassischen Fixieren löst Thiosulfat das restliche Silberbromid als Silberkomplex heraus.

In der nächsten Lektion, **Orbitale: Formen und Knotenflächen**, schaust du dir an, wie die Orbitale aussehen, zu denen auch die d-Orbitale des Kupfers gehören.`,
    zh: `**血液：** 血红蛋白中的铁离子把氧气作为配体来运输。一氧化碳与它的结合强约 200 倍，会把氧气挤下来，因此十分危险。大量过量的氧气能把平衡再推回去。

**水的硬度：** 实验室里用 EDTA 滴定来测定 Ca²⁺ 和 Mg²⁺。一种染料作为第二种配体，通过变色指示离子何时已全部被结合。

**医学：** 铅中毒时可以使用一种 EDTA 化合物。它结合铅离子，铅随后随尿液排出。

**照相：** 在传统定影中，硫代硫酸根把剩余的溴化银以银配合物的形式溶解掉。

下一课**原子轨道：形状与节面**将带你看看轨道是什么样子，铜的 d 轨道也在其中。`,
    en: `**Blood:** In haemoglobin an iron ion carries oxygen as a ligand. Carbon monoxide binds there about 200 times more strongly and pushes the oxygen out. That is why it is so dangerous. A large excess of oxygen can shift the equilibrium back.

**Water hardness:** In the lab Ca²⁺ and Mg²⁺ are determined by titration with EDTA. A dye as a second ligand shows by its colour change when all ions are bound.

**Medicine:** For lead poisoning an EDTA compound can be given. It binds the lead ions, which then leave the body in the urine.

**Photography:** In classic fixing, thiosulfate dissolves the leftover silver bromide as a silver complex.

In the next lesson, **Orbitals: shapes and nodes**, you will look at what orbitals are like, including the d orbitals of copper.`
  },
  quiz: [
    {
      q: { de: 'Welche Plätze am Cu²⁺ besetzen die ersten vier NH₃-Moleküle?', zh: '前四个 NH₃ 分子占据 Cu²⁺ 上的哪些位置？', en: 'Which sites on Cu²⁺ do the first four NH₃ molecules take?' },
      options: [
        { de: 'die vier äquatorialen Plätze', zh: '四个赤道位置', en: 'the four equatorial sites' },
        { de: 'die zwei axialen und zwei äquatoriale', zh: '两个轴向位置和两个赤道位置', en: 'the two axial and two equatorial ones' },
        { de: 'vier neue Plätze zusätzlich zu den sechs Wasser-Molekülen', zh: '在六个水分子之外的四个新位置', en: 'four new sites in addition to the six water molecules' }
      ],
      answer: 0,
      explain: { de: 'NH₃ ersetzt nacheinander die äquatorialen Wasser-Moleküle. Die beiden axialen bleiben, die Koordinationszahl bleibt 6.', zh: 'NH₃ 依次换下赤道位置的水分子。两个轴向水分子保留，配位数仍为 6。', en: 'NH₃ replaces the equatorial water molecules one by one. The two axial ones remain, and the coordination number stays 6.' }
    },
    {
      q: { de: 'β₄ = 10¹³ L⁴/mol⁴, freies Ammoniak c(NH₃) = 0,1 mol/L. Nur dieses Gleichgewicht wird betrachtet. Wie groß ist c(Komplex) / c(Cu²⁺)?', zh: 'β₄ = 10¹³ L⁴/mol⁴，游离氨 c(NH₃) = 0.1 mol/L。只考虑这一个平衡。c(配合物) / c(Cu²⁺) 是多少？', en: 'β₄ = 10¹³ L⁴/mol⁴, free ammonia c(NH₃) = 0.1 mol/L. Only this equilibrium is considered. What is c(complex) / c(Cu²⁺)?' },
      options: [
        { de: '10⁹', zh: '10⁹', en: '10⁹' },
        { de: '10¹²', zh: '10¹²', en: '10¹²' },
        { de: '10¹³', zh: '10¹³', en: '10¹³' },
        { de: '10¹⁷', zh: '10¹⁷', en: '10¹⁷' }
      ],
      answer: 0,
      explain: { de: 'c(Komplex) / c(Cu²⁺) = β₄ · c⁴(NH₃) = 10¹³ · (10⁻¹)⁴ = 10⁹. Der Exponent 4 darf nicht vergessen werden.', zh: 'c(配合物) / c(Cu²⁺) = β₄ · c⁴(NH₃) = 10¹³ · (10⁻¹)⁴ = 10⁹。不能忘记指数 4。', en: 'c(complex) / c(Cu²⁺) = β₄ · c⁴(NH₃) = 10¹³ · (10⁻¹)⁴ = 10⁹. Do not forget the exponent 4.' }
    },
    {
      q: { de: 'Zur tiefblauen Lösung mit etwas überschüssigem Ammoniak gibt man reichlich verdünnte Schwefelsäure. Das Tiefblau verschwindet. Warum?', zh: '向含少量过量氨的深蓝色溶液中加入足量稀硫酸。深蓝色消失。为什么？', en: 'Plenty of dilute sulfuric acid is added to the deep-blue solution with a little excess ammonia. The deep blue disappears. Why?' },
      options: [
        { de: 'NH₃ wird zu NH₄⁺, und das Gleichgewicht verschiebt sich weg vom Tetrammin-Komplex.', zh: 'NH₃ 变成 NH₄⁺，平衡朝远离四氨合铜配合物的方向移动。', en: 'NH₃ becomes NH₄⁺, and the equilibrium shifts away from the tetrammine complex.' },
        { de: 'Die Säure macht die Stabilitätskonstante β₄ größer.', zh: '酸使稳定常数 β₄ 变大。', en: 'The acid makes the stability constant β₄ larger.' },
        { de: 'Das Cu²⁺-Ion wird zu metallischem Kupfer.', zh: 'Cu²⁺ 离子变成金属铜。', en: 'The Cu²⁺ ion turns into copper metal.' }
      ],
      answer: 0,
      explain: { de: 'Die Säure fängt das freie NH₃ ab. NH₄⁺ hat kein freies Elektronenpaar. Nach Le Chatelier zerfällt der Komplex; β₄ selbst ändert sich bei gleicher Temperatur nicht.', zh: '酸把游离的 NH₃ 结合掉。NH₄⁺ 没有孤对电子。根据勒夏特列原理，配合物分解；温度不变时 β₄ 本身并不改变。', en: 'The acid captures the free NH₃. NH₄⁺ has no lone pair. By Le Chatelier the complex breaks up; β₄ itself does not change at constant temperature.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => 0, note: 'NH3 ligands at start' },
    { v: 1, calc: () => 1, note: 'first NH3 / c = 1 mol/L' },
    { v: 2, calc: () => 2, note: 'axial waters / particles before EDTA' },
    { v: 3, calc: () => 3, note: 'third NH3' },
    { v: 4, calc: () => 4, note: 'equatorial NH3' },
    { v: 7, calc: () => 1 + 4 + 2, note: 'particles after EDTA' },
    { v: 18.8, calc: () => 18.8, note: 'lg K Cu-edta, sim readout' },
    { v: 13, calc: () => 13, note: 'lg beta4, sim readout' },
    { v: 800, calc: () => 800, note: 'lambda max aqua complex, sim' },
    { v: 600, calc: () => 600, note: 'lambda max tetrammine, sim' },
    { v: 0.01, calc: () => 1 / 100, note: 'example c(NH3) in mol/L' },
    { v: 100, calc: () => 1 / 0.01, note: 'factor of concentration' },
    { v: 5.8, calc: () => 18.8 - 13, note: 'lg K of EDTA exchange' },
    { v: 6, calc: () => Math.round(10 ** 5.8 / 1e5), note: '10^5.8 = 6.3e5' },
    { v: 5, calc: () => 13 - 2 * 4, note: 'exponent: ratio at 0.01 mol/L' },
    { v: 8, calc: () => 13 - 5, note: 'exponent: drop of the ratio' },
    { v: 9, calc: () => 13 - 4, note: 'quiz: exponent of ratio at 0.1 mol/L' },
    { v: 0.1, calc: () => 0.1, note: 'quiz: c(NH3)' },
    { v: 200, calc: () => 200, note: 'CO vs O2 affinity of haemoglobin, approx.' }
  ]
});
