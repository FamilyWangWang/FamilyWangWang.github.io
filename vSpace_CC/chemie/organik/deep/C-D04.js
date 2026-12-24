/* C-D04 · Wissen: Seifen und Tenside / 肥皂与表面活性剂 / Soaps and surfactants */
Lab.deep({
  id: 'C-D04',
  lead: {
    de: 'Ein [[seife|Seifen-Anion]] hat zwei gegensätzliche Enden: einen **[[hydrophil|hydrophilen]] Kopf** und einen **[[hydrophob|hydrophoben]] Schwanz**. Deshalb sammelt es sich an Grenzflächen, bildet [[mizelle|Mizellen]] und kann Öl im Wasser verteilt halten.',
    zh: '一个[[seife]]阴离子有两个性质相反的末端：**[[hydrophil]]头部**和**[[hydrophob]]尾部**。因此它聚集在界面上，能形成[[mizelle]]，还能让油分散在水中。',
    en: 'A [[seife|soap]] anion has two opposite ends: a **[[hydrophil|hydrophilic]] head** and a **[[hydrophob|hydrophobic]] tail**. That is why it gathers at boundaries, forms [[mizelle|micelles]] and can keep oil spread through water.'
  },
  seen: {
    de: `Zuerst sahst du das Seifen-Anion: die lange, gelb hinterlegte Kohlenwasserstoff-Kette und die blau hinterlegte COO⁻-Gruppe, daneben das Gegenion Na⁺.

Dann hast du mit dem Regler „Seifenteilchen im Wasser“ in Schritten von 4 Seife zugegeben. Die ersten Teilchen gingen an die Oberfläche: Kopf im Wasser, Schwanz in der Luft. Bei **20** Teilchen zeigte die Anzeige „Oberfläche besetzt: 100 %“.

Von den weiteren Teilchen bildeten je 12 im Wasser eine Kugel, eine Mizelle; reichte der Rest noch nicht für eine neue, schwammen diese Teilchen einzeln. Bei **56** Teilchen waren es drei Mizellen mit je **12** Teilchen.

Ohne Ölfleck ergibt sich:

<table><tr><th>Seifenteilchen</th><th>an der Oberfläche</th><th>Mizellen</th></tr><tr><td>20</td><td>20</td><td>0</td></tr><tr><td>32</td><td>20</td><td>1</td></tr><tr><td>44</td><td>20</td><td>2</td></tr><tr><td>56</td><td>20</td><td>3</td></tr></table>

Beim Ölfleck steckten schon vor dem Waschen einige Teilchen ihre Schwänze in das Öl (sofern Seife im Wasser war). Du hast zuerst mit 0 Seifenteilchen auf „Waschen (schütteln)“ gedrückt: Das Öl blieb am Stoff. Mit genügend Seife, zum Beispiel 32 Teilchen, löste es sich als Tröpfchen ab, umhüllt von **14** Seifenteilchen.

Diese gebundenen Teilchen fehlen nun anderswo. Von 32 Teilchen bleiben 18 übrig. Sie gehen an die Oberfläche, die damit nur zu 90 % besetzt ist, und für eine Mizelle reicht es nicht mehr. Auch beim echten Waschen wird Seife verbraucht: Je mehr Schmutz im Wasser ist, desto weniger freie Teilchen bleiben.

Diese Zahlen sind Regeln des Modells. In Wirklichkeit sind es unvorstellbar viele Teilchen, und eine Mizelle enthält meist 50 bis 100 davon.`,
    zh: `首先你看到了肥皂阴离子：黄色底框里的长碳氢链和蓝色底框里的 COO⁻ 基团，旁边是反离子 Na⁺。

然后你用滑块“水中的肥皂粒子”每次 4 个地加入肥皂。最先加入的粒子到了水面：头在水中，尾在空气中。到 **20** 个粒子时，显示“水面被占据：100%”。

再加入的粒子在水中每 12 个聚成一个球，即胶束；还凑不够一个新球的粒子则单独漂浮。到 **56** 个粒子时，有三个胶束，每个含 **12** 个粒子。

没有油渍时的结果如下：

<table><tr><th>肥皂粒子</th><th>在水面</th><th>胶束</th></tr><tr><td>20</td><td>20</td><td>0</td></tr><tr><td>32</td><td>20</td><td>1</td></tr><tr><td>44</td><td>20</td><td>2</td></tr><tr><td>56</td><td>20</td><td>3</td></tr></table>

做油渍实验时，只要水里有肥皂，洗涤前就已有一些粒子把尾部插进油里。你先在 0 个肥皂粒子时按下“洗涤（振荡）”：油留在布上。加入足够的肥皂（例如 32 个粒子）后，油变成小油滴脱落，被 **14** 个肥皂粒子包围。

这些被占用的粒子在别处就没有了。32 个粒子中还剩 18 个。它们去了水面，水面因此只被占据 90%，也不够再形成胶束。实际洗涤时肥皂同样会被消耗：水中的污垢越多，剩下的自由粒子就越少。

这些数字只是模型的规则。实际上粒子多得难以想象，一个胶束通常含有 50 到 100 个粒子。`,
    en: `First you saw the soap anion: the long hydrocarbon chain on a yellow background and the COO⁻ group on a blue one, next to it the counter-ion Na⁺.

Then you added soap in steps of 4 with the slider "Soap particles in the water". The first particles went to the surface: head in the water, tail in the air. At **20** particles the display showed "surface covered: 100 %".

Of the further particles, every 12 formed a ball in the water, a micelle; those not yet enough for a new one floated singly. At **56** particles there were three micelles of **12** particles each.

Without an oil stain the result is:

<table><tr><th>soap particles</th><th>at the surface</th><th>micelles</th></tr><tr><td>20</td><td>20</td><td>0</td></tr><tr><td>32</td><td>20</td><td>1</td></tr><tr><td>44</td><td>20</td><td>2</td></tr><tr><td>56</td><td>20</td><td>3</td></tr></table>

With the oil stain, some particles stuck their tails into the oil even before washing (provided there was soap in the water). You first pressed "Wash (shake)" with 0 soap particles: the oil stayed on the fabric. With enough soap, for example 32 particles, it came off as a droplet wrapped in **14** soap particles.

These bound particles are now missing elsewhere. Of 32 particles, 18 are left. They go to the surface, which is then only 90 % covered, and there are not enough for a micelle. Real washing uses up soap too: the more dirt there is in the water, the fewer free particles remain.

These numbers are rules of the model. In reality there are unimaginably many particles, and a micelle usually contains 50 to 100 of them.`
  },
  why: {
    de: `**Herstellung.** Fette sind [[ester|Ester]] aus Glycerin und drei Fettsäuren. Heiße Natronlauge spaltet sie. Diese alkalische [[hydrolyse|Esterspaltung]] heißt **Verseifung**.

**Zwei Enden.** Die COO⁻-Gruppe ist geladen. Wasser-Dipole lagern sich um sie, das Teilchen wird dort gut hydratisiert. Die lange Kette ist unpolar und kann keine [[wasserstoffbruecke|Wasserstoffbrücken]] bilden.

**Oberfläche.** Im Inneren des Wassers ist jedes Molekül ringsum von Nachbarn angezogen. An der Oberfläche fehlen die Nachbarn oben, es bleibt ein Zug nach innen. Daher rührt die [[oberflaechenspannung|Oberflächenspannung]]. Setzen sich Seifenteilchen dazwischen, ziehen sich die Teilchen an der Oberfläche schwächer an. Die Spannung sinkt, Wasser breitet sich leichter aus und dringt ins Gewebe ein.

**Mizellen.** Ist die Oberfläche voll, bleibt den Teilchen das Wasserinnere. Um eine einzelne Kette müssen sich die Wassermoleküle besonders geordnet anordnen. Lagern sich die Ketten zusammen, werden viele Wassermoleküle wieder frei beweglich. Diese Zunahme der Entropie treibt die Bildung an (**hydrophober Effekt**). Im Inneren halten London-Kräfte die Ketten zusammen. Die geladenen Köpfe außen stoßen sich ab, werden aber durch Wasser und Na⁺-Ionen abgeschirmt. Mizellen entstehen erst oberhalb einer bestimmten Konzentration, der kritischen Mizellbildungskonzentration (KMK).

**Waschen.** Die Schwänze tauchen ins Öl, die Köpfe bleiben im Wasser. Bewegung reißt das Öl in Tröpfchen ab. Ihre Oberflächen sind negativ geladen, deshalb stoßen sie sich ab und fließen kaum wieder zusammen: Es entsteht eine **Emulsion**. Ein Vergleich: Jedes Tröpfchen trägt einen Mantel, der außen „wasserfreundlich“ ist.

**Grenzen der Seife.** Hartes Wasser enthält viele Ca²⁺- und Mg²⁺-Ionen. Sie bilden mit den Seifen-Anionen schwer lösliche Salze, die sich als grauer Belag absetzen. Diese Seifenteilchen fehlen dann beim Waschen, man braucht also mehr Seife. In saurer Lösung nehmen die Anionen Protonen auf und werden zu wasserunlöslichen Fettsäuren. Synthetische [[tensid|Tenside]] sind genauso aufgebaut, haben aber andere Köpfe und sind gegen Kalk und Säure viel unempfindlicher. Manche tragen eine negative Ladung, andere eine positive, wieder andere gar keine.`,
    zh: `**制备。**油脂是由甘油和三个脂肪酸形成的[[ester]]。热的氢氧化钠溶液能把它分解。这种碱性条件下的酯[[hydrolyse]]叫作**皂化**。

**两个末端。**COO⁻ 基团带电。水偶极分子聚在它周围，使粒子的这一端很好地水合。长链是非极性的，不能形成[[wasserstoffbruecke]]。

**水面。**在水的内部，每个分子四面八方都被邻居吸引。在水面上，上方没有邻居，剩下一个指向内部的拉力。[[oberflaechenspannung]]就由此而来。肥皂粒子插到中间后，表面粒子之间的吸引变弱。表面张力下降，水更容易铺开并渗进织物。

**胶束。**水面满了以后，粒子只能待在水的内部。单独一条链周围的水分子必须排得特别有序。链聚在一起后，许多水分子重新获得自由运动。这个熵增加推动了胶束形成（**疏水效应**）。胶束内部，伦敦力使链结合在一起。外面带电的头部相互排斥，但被水和 Na⁺ 离子屏蔽。只有超过某个浓度（临界胶束浓度，CMC）才会形成胶束。

**洗涤。**尾部插进油里，头部留在水中。晃动使油分成小油滴脱落。油滴表面带负电，因此互相排斥，很难再合并：形成**乳浊液**。打个比方：每个小油滴都穿着一件外面“亲水”的外套。

**肥皂的局限。**硬水含有大量 Ca²⁺ 和 Mg²⁺ 离子。它们与肥皂阴离子生成难溶的盐，沉积成灰色的垢。这些肥皂粒子就不能再参与洗涤，因此需要更多肥皂。在酸性溶液中，阴离子接受质子，变成不溶于水的脂肪酸。合成[[tensid]]的结构相同，但头部不同，对钙离子和酸要不敏感得多。有些带负电荷，有些带正电荷，还有些根本不带电。`,
    en: `**Making soap.** Fats are [[ester|esters]] of glycerol and three fatty acids. Hot sodium hydroxide solution splits them. This alkaline [[hydrolyse|ester hydrolysis]] is called **saponification**.

**Two ends.** The COO⁻ group is charged. Water dipoles gather around it, so this end is well hydrated. The long chain is non-polar and cannot form [[wasserstoffbruecke|hydrogen bonds]].

**The surface.** Inside the water every molecule is attracted by neighbours on all sides. At the surface the neighbours above are missing, leaving a pull inwards. This is the origin of [[oberflaechenspannung|surface tension]]. When soap particles squeeze in between, the particles at the surface attract each other more weakly. The tension drops, and water spreads more easily and gets into fabric.

**Micelles.** Once the surface is full, the particles are left with the inside of the water. Around a single chain the water molecules have to arrange themselves in a particularly ordered way. When chains cluster together, many water molecules can move freely again. This gain in entropy drives the formation (**hydrophobic effect**). Inside, London forces hold the chains together. The charged heads outside repel each other but are screened by water and Na⁺ ions. Micelles only form above a certain concentration, the critical micelle concentration (CMC).

**Washing.** The tails dip into the oil, the heads stay in the water. Agitation tears the oil off in droplets. Their surfaces are negatively charged, so they repel each other and hardly merge again: an **emulsion** forms. A comparison: each droplet wears a coat whose outside is "water-friendly".

**The limits of soap.** Hard water contains many Ca²⁺ and Mg²⁺ ions. With the soap anions they form poorly soluble salts that settle as a grey deposit. These soap particles are then missing for washing, so more soap is needed. In acidic solution the anions take up protons and become water-insoluble fatty acids. Synthetic [[tensid|surfactants]] are built the same way but have different heads and are much less sensitive to hardness and acid. Some carry a negative charge, others a positive one, and others none at all.`
  },
  formula: {
    intro: {
      de: 'Zwei Reaktionsgleichungen gehören zur Seife: ihre Herstellung aus dem Fett Tristearin und ihr Ausfallen in hartem Wasser.',
      zh: '与肥皂有关的两个反应方程式：用油脂（三硬脂酸甘油酯）制肥皂，以及肥皂在硬水中沉淀。',
      en: 'Two equations belong to soap: making it from the fat tristearin, and its precipitation in hard water.'
    },
    eq: '(C₁₇H₃₅COO)₃C₃H₅ + 3 NaOH → C₃H₅(OH)₃ + 3 C₁₇H₃₅COONa    2 C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca',
    read: {
      de: 'Ein Teil Fett und drei Teile Natriumhydroxid ergeben ein Teil Glycerin und drei Teile Natriumstearat. Zwei Stearat-Ionen und ein Calcium-Ion ergeben schwer lösliches Calciumstearat.',
      zh: '一份油脂和三份氢氧化钠生成一份甘油和三份硬脂酸钠。两个硬脂酸根离子和一个钙离子生成难溶的硬脂酸钙。',
      en: 'One part of fat and three parts of sodium hydroxide give one part of glycerol and three parts of sodium stearate. Two stearate ions and one calcium ion give poorly soluble calcium stearate.'
    },
    symbols: [
      ['(C₁₇H₃₅COO)₃C₃H₅', { de: 'Tristearin, ein Fett', zh: '三硬脂酸甘油酯，一种油脂', en: 'tristearin, a fat' }],
      ['C₃H₅(OH)₃', { de: 'Glycerin', zh: '甘油', en: 'glycerol' }],
      ['C₁₇H₃₅COONa', { de: 'Natriumstearat, eine Seife', zh: '硬脂酸钠，一种肥皂', en: 'sodium stearate, a soap' }],
      ['(C₁₇H₃₅COO)₂Ca', { de: 'Calciumstearat, eine Kalkseife', zh: '硬脂酸钙，一种钙皂', en: 'calcium stearate, a lime soap' }]
    ],
    example: {
      de: `Stell dir die 32 Seifenteilchen aus dem Versuch als Stearat-Ionen in hartem Wasser vor. Jedes Ca²⁺ bindet zwei davon:

32 : 2 = **16** Ca²⁺-Ionen könnten alle 32 ausfällen. Sie stünden dann weder an der Oberfläche noch in Mizellen zur Verfügung. (Das Modell im Labor zeigt kein hartes Wasser.)`,
      zh: `把实验中的 32 个肥皂粒子想象成硬水中的硬脂酸根离子。每个 Ca²⁺ 结合其中两个：

32 : 2 = **16** 个 Ca²⁺ 就能让全部 32 个沉淀。于是水面上和胶束里都不再有可用的肥皂。（实验室模型并不显示硬水。）`,
      en: `Imagine the 32 soap particles of the experiment as stearate ions in hard water. Each Ca²⁺ binds two of them:

32 : 2 = **16** Ca²⁺ ions could precipitate all 32. They would then be available neither at the surface nor in micelles. (The lab model does not show hard water.)`
    },
    deeper: {
      de: 'Warum ist Seifenlösung alkalisch? Das Carboxylat-Ion ist die korrespondierende Base einer schwachen Säure. Es nimmt teilweise Protonen vom Wasser auf: C₁₇H₃₅COO⁻ + H₂O ⇌ C₁₇H₃₅COOH + OH⁻. Gibt man dagegen eine starke Säure zu, entsteht in großer Menge die wasserunlösliche Stearinsäure, und die Waschwirkung geht verloren.',
      zh: '肥皂溶液为什么呈碱性？羧酸根离子是弱酸的共轭碱。它从水中夺取一部分质子：C₁₇H₃₅COO⁻ + H₂O ⇌ C₁₇H₃₅COOH + OH⁻。反之，如果加入强酸，就会大量生成不溶于水的硬脂酸，洗涤作用随之丧失。',
      en: 'Why is a soap solution alkaline? The carboxylate ion is the conjugate base of a weak acid. It takes some protons from water: C₁₇H₃₅COO⁻ + H₂O ⇌ C₁₇H₃₅COOH + OH⁻. If a strong acid is added instead, water-insoluble stearic acid forms in large amounts and the washing effect is lost.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Seife reagiert mit dem Öl und zersetzt es.“', zh: '“肥皂和油发生反应，把油分解掉。”', en: '"Soap reacts with the oil and breaks it down."' },
      fix: { de: 'Beim Waschen werden keine neuen Stoffe aus dem Öl gebildet. Die Seifenteilchen umhüllen Öltröpfchen, die dann mit dem Wasser weggespült werden.', zh: '洗涤时油并没有变成新物质。肥皂粒子把小油滴包住，油滴随水被冲走。', en: 'Washing does not turn the oil into new substances. Soap particles wrap up oil droplets, which are then rinsed away with the water.' }
    },
    {
      claim: { de: '„Wasser stößt die Kohlenwasserstoff-Ketten einfach weg.“', zh: '“水直接把碳氢链推开。”', en: '"Water simply pushes the hydrocarbon chains away."' },
      fix: { de: 'Auch zwischen Wasser und Kette wirken Anziehungskräfte. Aber die Wassermoleküle ziehen sich untereinander viel stärker an, und um die Kette sind sie in ihrer Anordnung eingeschränkt.', zh: '水和碳链之间也有吸引力。但水分子彼此之间的吸引强得多，而且在链周围它们的排列受到限制。', en: 'There are attractive forces between water and chain too. But water molecules attract each other much more strongly, and around the chain their arrangement is restricted.' }
    },
    {
      claim: { de: '„Je mehr Seife, desto kleiner wird die Oberflächenspannung, ohne Ende.“', zh: '“肥皂越多，表面张力就越小，没有止境。”', en: '"The more soap, the lower the surface tension, without end."' },
      fix: { de: 'Ist die Oberfläche besetzt, gehen zusätzliche Teilchen vor allem in Mizellen. Oberhalb der KMK ändert sich die Oberflächenspannung kaum noch.', zh: '水面占满后，多加的粒子主要进入胶束。超过 CMC 后，表面张力几乎不再变化。', en: 'Once the surface is occupied, additional particles mainly go into micelles. Above the CMC the surface tension hardly changes any more.' }
    },
    {
      claim: { de: '„In einer Mizelle zeigen die Köpfe nach innen.“', zh: '“胶束里头部朝内。”', en: '"In a micelle the heads point inwards."' },
      fix: { de: 'Im Wasser ist es umgekehrt: Die hydrophilen Köpfe liegen außen beim Wasser, die hydrophoben Schwänze innen.', zh: '在水中正好相反：亲水的头部在外面挨着水，疏水的尾部在里面。', en: 'In water it is the other way round: the hydrophilic heads lie outside next to the water, the hydrophobic tails inside.' }
    }
  ],
  life: {
    de: `[[tensid|Tenside]] stecken in Spülmittel, Shampoo und Waschmittel. Synthetische Tenside haben oft eine Sulfat- oder Sulfonatgruppe als Kopf. Ihre Calciumsalze fallen viel weniger leicht aus als Kalkseife. Waschmittel enthalten außerdem Enthärter, die Ca²⁺-Ionen binden.

Auch in der Küche arbeiten Stoffe nach diesem Prinzip: Das Lecithin im Eigelb hält in der Mayonnaise Öltröpfchen in der wässrigen Phase verteilt.

In der nächsten Lektion, „Aminosäuren und Proteine“, triffst du wieder auf wasserliebende und wassermeidende Gruppen: Sie bestimmen mit, wie sich Eiweiße falten.`,
    zh: `洗洁精、洗发水和洗衣剂里都有[[tensid]]。合成表面活性剂的头部常是硫酸酯基或磺酸基。它们的钙盐远不像钙皂那样容易沉淀。洗衣剂里还含有结合 Ca²⁺ 离子的软水剂。

厨房里也有按同样原理工作的物质：蛋黄中的卵磷脂让蛋黄酱里的小油滴分散在水相中。

在下一课“氨基酸与蛋白质”中，你会再次遇到亲水和疏水的基团：它们影响着蛋白质怎样折叠。`,
    en: `[[tensid|Surfactants]] are found in washing-up liquid, shampoo and laundry detergent. Synthetic surfactants often have a sulfate or sulfonate group as the head. Their calcium salts precipitate far less readily than lime soap. Laundry detergents also contain water softeners that bind Ca²⁺ ions.

In the kitchen, too, substances work on this principle: the lecithin in egg yolk keeps oil droplets spread through the watery phase of mayonnaise.

In the next lesson, "Amino acids and proteins", you will meet water-loving and water-avoiding groups again: they help to decide how proteins fold.`
  },
  quiz: [
    {
      q: { de: 'Im Modell (ohne Ölfleck) gehen die ersten 20 Teilchen an die Oberfläche, je 12 weitere bilden eine Mizelle. Wie viele Mizellen gibt es bei 44 Teilchen?', zh: '在模型中（没有油渍），最先的 20 个粒子到水面，之后每 12 个形成一个胶束。44 个粒子时有几个胶束？', en: 'In the model (no oil stain) the first 20 particles go to the surface and every further 12 form a micelle. How many micelles are there with 44 particles?' },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '1', zh: '1', en: '1' }],
      answer: 0,
      explain: { de: '44 − 20 = 24 Teilchen bleiben für das Wasserinnere, und 24 : 12 = 2.', zh: '44 − 20 = 24 个粒子留在水内部，24 : 12 = 2。', en: '44 − 20 = 24 particles are left for the inside of the water, and 24 : 12 = 2.' }
    },
    {
      q: { de: 'Wie viel Natriumhydroxid braucht man, um 2 mol Tristearin vollständig zu verseifen?', zh: '要使 2 mol 三硬脂酸甘油酯完全皂化，需要多少氢氧化钠？', en: 'How much sodium hydroxide is needed to saponify 2 mol of tristearin completely?' },
      options: [{ de: '6 mol', zh: '6 mol', en: '6 mol' }, { de: '2 mol', zh: '2 mol', en: '2 mol' }, { de: '3 mol', zh: '3 mol', en: '3 mol' }],
      answer: 0,
      explain: { de: 'Jedes Fettmolekül hat drei Estergruppen, jede braucht ein OH⁻: 2 · 3 mol = 6 mol.', zh: '每个油脂分子有三个酯基，每个需要一个 OH⁻：2 · 3 mol = 6 mol。', en: 'Each fat molecule has three ester groups and each needs one OH⁻: 2 · 3 mol = 6 mol.' }
    },
    {
      q: { de: 'Warum reagiert eine Seifenlösung schwach alkalisch?', zh: '肥皂溶液为什么呈弱碱性？', en: 'Why is a soap solution slightly alkaline?' },
      options: [
        { de: 'Carboxylat-Ionen nehmen teilweise Protonen vom Wasser auf, dabei entsteht OH⁻.', zh: '羧酸根离子从水中夺取部分质子，从而生成 OH⁻。', en: 'Carboxylate ions take some protons from water, which produces OH⁻.' },
        { de: 'Die Na⁺-Ionen geben OH⁻-Ionen ab.', zh: 'Na⁺ 离子放出 OH⁻ 离子。', en: 'The Na⁺ ions release OH⁻ ions.' },
        { de: 'Die Kohlenwasserstoff-Kette ist eine starke Base.', zh: '碳氢链是一种强碱。', en: 'The hydrocarbon chain is a strong base.' }
      ],
      answer: 0,
      explain: { de: 'Stearat ist die Base zur schwachen Stearinsäure. Na⁺ enthält kein OH, und die unpolare Kette nimmt keine Protonen auf.', zh: '硬脂酸根是弱酸硬脂酸对应的碱。Na⁺ 不含 OH，非极性链也不接受质子。', en: 'Stearate is the base belonging to the weak stearic acid. Na⁺ contains no OH, and the non-polar chain does not accept protons.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 20, note: 'SURF: particles at the surface' },
    { v: 12, calc: () => 12, note: 'MIC: particles per micelle' },
    { v: 56, calc: () => 20 + 3 * 12, note: 'three micelles' },
    { v: 32, calc: () => 20 + 12, note: 'one micelle / example' },
    { v: 44, calc: () => 20 + 2 * 12, note: 'two micelles' },
    { v: 14, calc: () => 14, note: 'COAT: particles around droplet' },
    { v: 16, calc: () => 32 / 2, note: 'Ca2+ ions for 32 stearate' },
    { v: 18, calc: () => 32 - 14, note: 'free particles after washing with 32' },
    { v: 90, calc: () => (32 - 14) / 20 * 100, note: 'surface covered in % after washing with 32' },
    { v: 24, calc: () => 44 - 20, note: 'quiz 1' },
    { v: 50, calc: () => 50, note: 'real micelle size, lower (lesson text)' },
    { v: 100, calc: () => 100, note: 'real micelle size, upper (lesson text)' },
    { v: 6, calc: () => 2 * 3, note: 'quiz 2, mol NaOH' }
  ]
});
