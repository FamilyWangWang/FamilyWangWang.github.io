/* C-D07 · Wissen: Fette und Öle / 油脂 / Fats and oils */
Lab.deep({
  id: 'C-D07',
  lead: {
    de: 'Ein [[fett|Fett]] ist ein [[ester|Ester]] aus **Glycerin** und **drei Fettsäuren**. Ob es bei Raumtemperatur fest oder flüssig ist, hängt vor allem von der Form der Fettsäureketten ab: Gerade Ketten packen sich dicht, geknickte nicht.',
    zh: '[[fett]]是由**甘油**和**三个脂肪酸**形成的[[ester]]。它在室温下是固体还是液体，主要取决于脂肪酸碳链的形状：直链能紧密堆积，弯折的链则不能。',
    en: 'A [[fett|fat]] is an [[ester]] of **glycerol** and **three fatty acids**. Whether it is solid or liquid at room temperature depends mainly on the shape of the fatty-acid chains: straight chains pack closely, kinked ones do not.'
  },
  seen: {
    de: `Zuerst hast du ein Fettmolekül betrachtet: links den **Glycerin-Teil** mit drei C-Atomen, daran über drei **Estergruppen** drei lange Reste der Stearinsäure. Unter dem 3D-Modell zeigt das Feld „Formel“ das Molekül als Strukturformel.

Dann hast du die **Fettsäure** gewechselt. Die Anzeige unterscheidet drei Fälle, alle mit 18 C-Atomen je Kette:

<table><tr><th>Fettsäure</th><th>Kurzzeichen</th><th>C=C je Kette</th><th>Schmelztemperatur der freien Säure</th></tr><tr><td>Stearinsäure</td><td>C18:0</td><td>0</td><td>69 °C</td></tr><tr><td>Ölsäure</td><td>C18:1</td><td>1 (cis)</td><td>13 °C</td></tr><tr><td>Linolsäure</td><td>C18:2</td><td>2 (cis)</td><td>unter 0 °C</td></tr></table>

Im Kurzzeichen steht vor dem Doppelpunkt die Zahl der C-Atome, dahinter die Zahl der [[doppelbindung|Doppelbindungen]]. Im Modell sind die C=C-Doppelbindungen gelb markiert, dort knickt die Kette.

In der Ansicht **Packung** lagen vier freie Fettsäure-Moleküle nebeneinander. Die geraden Stearinsäureketten rücken eng zusammen, die geknickten Ketten der Ölsäure brauchen mehr Platz. Die Schmelztemperaturen in der Tabelle sind gemessene Literaturwerte, nicht vom Modell berechnet. Sie gelten für die freien Säuren, nicht für die Fette.

Am Ende hast du mit **Wasserstoff anlagern** die Doppelbindungen verschwinden lassen: Aus den Ölsäureresten wurden Stearinsäurereste, und die Ketten streckten sich.`,
    zh: `首先你观察了一个油脂分子：左边是含三个碳原子的**甘油部分**，它通过三个**酯基**连着三条长长的硬脂酸残基。3D 模型下方的“结构式”框用结构式表示同一个分子。

接着你切换了**脂肪酸**。读数区分三种情况，每条链都有 18 个碳原子：

<table><tr><th>脂肪酸</th><th>简写</th><th>每条链的 C=C</th><th>游离酸的熔点</th></tr><tr><td>硬脂酸</td><td>C18:0</td><td>0</td><td>69 °C</td></tr><tr><td>油酸</td><td>C18:1</td><td>1（顺式）</td><td>13 °C</td></tr><tr><td>亚油酸</td><td>C18:2</td><td>2（顺式）</td><td>低于 0 °C</td></tr></table>

简写中冒号前是碳原子数，冒号后是[[doppelbindung]]数。模型里 C=C 双键用黄色标出，链就在那里弯折。

在**堆积**视图中，四个游离脂肪酸分子并排排列。笔直的硬脂酸链靠得很紧，弯折的油酸链需要更多空间。表中的熔点是实测的文献值，不是模型算出来的。它们指的是游离酸，不是油脂。

最后，你点击**加氢**让双键消失：油酸残基变成了硬脂酸残基，碳链随之伸直。`,
    en: `First you looked at a fat molecule: on the left the **glycerol part** with three C atoms, and joined to it through three **ester groups** three long residues of stearic acid. Below the 3D model, the panel "Formula" shows the molecule as a structural formula.

Then you changed the **fatty acid**. The readout distinguishes three cases, all with 18 C atoms per chain:

<table><tr><th>Fatty acid</th><th>Short code</th><th>C=C per chain</th><th>Melting point of the free acid</th></tr><tr><td>stearic acid</td><td>C18:0</td><td>0</td><td>69 °C</td></tr><tr><td>oleic acid</td><td>C18:1</td><td>1 (cis)</td><td>13 °C</td></tr><tr><td>linoleic acid</td><td>C18:2</td><td>2 (cis)</td><td>below 0 °C</td></tr></table>

In the short code, the number before the colon is the number of C atoms, the number after it the number of [[doppelbindung|double bonds]]. In the model the C=C double bonds are marked yellow; that is where the chain kinks.

In the **Packing** view four free fatty-acid molecules lay side by side. The straight stearic-acid chains move close together, the kinked oleic-acid chains need more room. The melting points in the table are measured literature values, not calculated by the model. They apply to the free acids, not to the fats.

Finally you used **Add hydrogen** to make the double bonds disappear: the oleic-acid residues became stearic-acid residues, and the chains stretched out.`
  },
  why: {
    de: `**Wie ein Fett entsteht.** Glycerin (Propantriol) hat drei OH-Gruppen. Jede kann mit der Carboxylgruppe −COOH einer [[carbonsaeure|Carbonsäure]] eine Estergruppe −COO− bilden. Bei jeder [[veresterung|Veresterung]] wird ein Molekül Wasser frei, insgesamt also drei. Das Produkt heißt Triglycerid. Im Körper übernehmen Enzyme diese Aufgabe. Umgekehrt spalten Enzyme bei der Verdauung die Estergruppen mit Wasser wieder auf; das ist eine [[hydrolyse|Hydrolyse]].

**Warum die Form so wichtig ist.** Die langen Kohlenwasserstoffketten sind fast unpolar. Zwischen ihnen wirken vor allem [[van_der_waals|Van-der-Waals-Kräfte]]. Jede einzelne Berührung ist schwach, aber entlang einer langen Kette summieren sich viele davon. Das gelingt nur, wenn die Ketten eng aneinanderliegen.

Stell dir eine Schachtel Spaghetti vor: Gerade Nudeln liegen dicht gebündelt. Verbogene Stücke lassen Lücken, und das Bündel fällt leicht auseinander. Genauso stört der cis-Knick die Ordnung. Zum Schmelzen muss dann weniger Energie zugeführt werden, also liegt die Schmelztemperatur niedriger.

**Warum der Knick bleibt.** Um eine C–C-Einfachbindung kann sich eine Kette drehen. Um die C=C-Doppelbindung geht das nicht. Bei [[cis_trans|cis]] liegen die beiden Kettenteile auf derselben Seite der Doppelbindung, deshalb entsteht ein Knick. Bei trans liegen sie auf gegenüberliegenden Seiten, die Kette bleibt fast gerade und ähnelt einer gesättigten.

**Fette sind Gemische.** In natürlichen Fetten sind meist verschiedene Fettsäuren im selben Molekül verestert, und viele verschiedene Moleküle liegen nebeneinander. Deshalb wird Butter beim Erwärmen allmählich weich, statt bei einer festen Temperatur zu schmelzen.

**Die Härtung** ist eine [[addition|Addition]]: Wasserstoff lagert sich an die C=C-Doppelbindung an. Ein [[katalysator|Katalysator]] wie Nickel macht die Reaktion schnell genug, ohne dabei verbraucht zu werden. Nach der Reaktion lässt sich das feste Nickel aus dem noch heißen, flüssigen Fett wieder abfiltrieren.`,
    zh: `**油脂是怎样生成的。** 甘油（丙三醇）有三个 OH 基团。每一个都能与[[carbonsaeure]]的羧基 −COOH 形成一个酯基 −COO−。每次[[veresterung]]放出一分子水，一共三分子。产物叫甘油三酯。在生物体内，这项工作由酶来完成。反过来，消化时酶又借助水把酯基分解开，这就是[[hydrolyse]]。

**为什么形状如此重要。** 长长的烃链几乎是非极性的。它们之间主要靠[[van_der_waals]]相吸。每一处接触都很弱，但沿着一条长链，许多处加在一起就很可观。只有链与链紧挨在一起，才能做到这一点。

想象一盒意大利面：直的面条能紧紧捆在一起。弯曲的面条之间留有空隙，整捆容易散开。顺式弯折同样打乱了秩序。熔化时需要提供的能量较少，所以熔点较低。

**为什么弯折一直保持。** 碳链可以绕 C–C 单键旋转，但不能绕 C=C 双键旋转。在[[cis_trans|顺式]]结构中，两段碳链位于双键的同一侧，因此出现弯折。在反式结构中，它们位于相对的两侧，链几乎保持笔直，很像饱和链。

**油脂是混合物。** 天然油脂中，同一个分子里往往酯化着不同的脂肪酸，而且许多不同的分子混在一起。所以黄油受热时是逐渐变软，而不是在某一固定温度熔化。

**氢化**是一种[[addition]]：氢气加到 C=C 双键上。镍这样的[[katalysator]]使反应足够快，自身却不被消耗。反应结束后，固体镍可以从尚热的液态油脂中过滤出来。`,
    en: `**How a fat forms.** Glycerol (propanetriol) has three OH groups. Each can form an ester group −COO− with the carboxyl group −COOH of a [[carbonsaeure|carboxylic acid]]. Every [[veresterung|esterification]] releases one molecule of water, three in total. The product is called a triglyceride. In living things enzymes do this job. Conversely, during digestion enzymes split the ester groups again with water; this is a [[hydrolyse|hydrolysis]].

**Why the shape matters so much.** The long hydrocarbon chains are almost non-polar. Mainly [[van_der_waals|van der Waals forces]] act between them. Each single contact is weak, but along a long chain many of them add up. This only works if the chains lie close together.

Picture a box of spaghetti: straight noodles lie tightly bundled. Bent pieces leave gaps, and the bundle falls apart easily. In the same way the cis kink disturbs the order. Less energy has to be supplied for melting, so the melting point is lower.

**Why the kink stays.** A chain can rotate about a C–C single bond. It cannot rotate about the C=C double bond. In the [[cis_trans|cis]] form the two parts of the chain are on the same side of the double bond, so a kink appears. In the trans form they are on opposite sides, the chain stays almost straight and resembles a saturated one.

**Fats are mixtures.** In natural fats different fatty acids are usually esterified in the same molecule, and many different molecules lie side by side. So butter softens gradually when warmed instead of melting at one fixed temperature.

**Hardening** is an [[addition|addition reaction]]: hydrogen adds to the C=C double bond. A [[katalysator|catalyst]] such as nickel makes the reaction fast enough without being used up. After the reaction the solid nickel can be filtered out of the still hot, liquid fat.`
  },
  formula: {
    intro: {
      de: 'Zwei Reaktionsgleichungen fassen die Lektion zusammen: die Bildung eines Fetts aus Glycerin und Stearinsäure und die Härtung eines Öls, das nur Ölsäurereste enthält.',
      zh: '两个反应方程式概括了本课：由甘油和硬脂酸生成油脂，以及只含油酸残基的油的氢化。',
      en: 'Two reaction equations sum up the lesson: the formation of a fat from glycerol and stearic acid, and the hardening of an oil that contains only oleic-acid residues.'
    },
    eq: 'C₃H₅(OH)₃ + 3 C₁₇H₃₅COOH → C₅₇H₁₁₀O₆ + 3 H₂O    C₅₇H₁₀₄O₆ + 3 H₂ → C₅₇H₁₁₀O₆',
    read: {
      de: 'Ein Glycerin plus drei Stearinsäure ergibt ein Tristearin plus drei Wasser. Ein Triolein plus drei Wasserstoff ergibt ein Tristearin.',
      zh: '一分子甘油加三分子硬脂酸，生成一分子三硬脂酸甘油酯和三分子水。一分子三油酸甘油酯加三分子氢气，生成一分子三硬脂酸甘油酯。',
      en: 'One glycerol plus three stearic acid gives one tristearin plus three water. One triolein plus three hydrogen gives one tristearin.'
    },
    symbols: [
      ['C₃H₅(OH)₃', { de: 'Glycerin', zh: '甘油', en: 'glycerol' }],
      ['C₁₇H₃₅COOH', { de: 'Stearinsäure', zh: '硬脂酸', en: 'stearic acid' }],
      ['C₅₇H₁₁₀O₆', { de: 'Tristearin (Fett aus drei Stearinsäureresten)', zh: '三硬脂酸甘油酯（含三个硬脂酸残基的油脂）', en: 'tristearin (fat with three stearic-acid residues)' }],
      ['C₅₇H₁₀₄O₆', { de: 'Triolein (Fett aus drei Ölsäureresten)', zh: '三油酸甘油酯（含三个油酸残基的油脂）', en: 'triolein (fat with three oleic-acid residues)' }]
    ],
    example: {
      de: `Wie viel Wasserstoff braucht man, um 1 kg Triolein (M = 885 g/mol) vollständig zu härten?

n(Triolein) = 1000 g / 885 g/mol = 1,13 mol

n(H₂) = 3 · 1,13 mol = **3,39 mol**

m(H₂) = 3,39 mol · 2,02 g/mol ≈ **6,8 g**

Bei 25 °C und 1013 hPa (24,5 l/mol) sind das etwa **83 l** Gas.`,
      zh: `把 1 kg 三油酸甘油酯（M = 885 g/mol）完全氢化，需要多少氢气？

n（三油酸甘油酯）= 1000 g ÷ 885 g/mol = 1.13 mol

n(H₂) = 3 × 1.13 mol = **3.39 mol**

m(H₂) = 3.39 mol × 2.02 g/mol ≈ **6.8 g**

在 25 °C、1013 hPa 下（24.5 L/mol），约为 **83 L** 气体。`,
      en: `How much hydrogen is needed to harden 1 kg of triolein (M = 885 g/mol) completely?

n(triolein) = 1000 g / 885 g/mol = 1.13 mol

n(H₂) = 3 · 1.13 mol = **3.39 mol**

m(H₂) = 3.39 mol · 2.02 g/mol ≈ **6.8 g**

At 25 °C and 1013 hPa (24.5 L/mol) that is about **83 L** of gas.`
    },
    deeper: {
      de: 'Bei Linolsäureresten hat jede Kette zwei C=C-Doppelbindungen, ein solches Fettmolekül also sechs. Zur vollständigen Härtung braucht es 6 H₂: C₅₇H₉₈O₆ + 6 H₂ → C₅₇H₁₁₀O₆. Das Produkt ist wieder Tristearin, denn alle drei Säuren haben 18 C-Atome.',
      zh: '亚油酸残基的每条链有两个 C=C 双键，这样的油脂分子共有六个。完全氢化需要 6 个 H₂：C₅₇H₉₈O₆ + 6 H₂ → C₅₇H₁₁₀O₆。产物又是三硬脂酸甘油酯，因为三种酸都有 18 个碳原子。',
      en: 'With linoleic-acid residues each chain has two C=C double bonds, so such a fat molecule has six. Complete hardening needs 6 H₂: C₅₇H₉₈O₆ + 6 H₂ → C₅₇H₁₁₀O₆. The product is tristearin again, because all three acids have 18 C atoms.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Schmelzen eines Fetts brechen die C–C-Bindungen der Ketten.“', zh: '“油脂熔化时，碳链中的 C–C 键断裂。”', en: '"When a fat melts, the C–C bonds of the chains break."' },
      fix: {
        de: 'Die Moleküle bleiben ganz. Überwunden werden nur die Anziehungskräfte zwischen den Molekülen, vor allem die Van-der-Waals-Kräfte.',
        zh: '分子保持完整。被克服的只是分子之间的吸引力，主要是范德华力。',
        en: 'The molecules stay whole. Only the forces of attraction between the molecules are overcome, mainly van der Waals forces.'
      }
    },
    {
      claim: { de: '„Öle sind chemisch eine ganz andere Stoffklasse als feste Fette.“', zh: '“油和固态脂肪在化学上属于完全不同的物质类别。”', en: '"Oils are chemically a completely different class of substances from solid fats."' },
      fix: {
        de: 'Beide sind Triglyceride. Bei Speisefetten heißt „Öl“ nur, dass das Fett bei Raumtemperatur flüssig ist. (Mineralöl ist dagegen kein Fett, sondern ein Gemisch von Kohlenwasserstoffen.)',
        zh: '两者都是甘油三酯。在食用油脂中，“油”只表示这种油脂在室温下是液体。（矿物油则不是油脂，而是烃的混合物。）',
        en: 'Both are triglycerides. For edible fats, "oil" only means that the fat is liquid at room temperature. (Mineral oil, by contrast, is not a fat but a mixture of hydrocarbons.)'
      }
    },
    {
      claim: { de: '„Jede Doppelbindung sorgt für einen starken Knick in der Kette.“', zh: '“任何双键都会让碳链明显弯折。”', en: '"Every double bond produces a sharp kink in the chain."' },
      fix: {
        de: 'Entscheidend ist die Anordnung. Eine cis-Doppelbindung knickt die Kette deutlich, eine trans-Doppelbindung lässt sie fast gerade.',
        zh: '关键在于构型。顺式双键使链明显弯折，反式双键则让链几乎保持笔直。',
        en: 'What counts is the arrangement. A cis double bond kinks the chain clearly, a trans double bond leaves it almost straight.'
      }
    },
    {
      claim: { de: '„Beim Härten werden die Ketten länger, deshalb wird das Fett fest.“', zh: '“氢化使碳链变长，所以油脂变硬。”', en: '"Hardening makes the chains longer, so the fat becomes solid."' },
      fix: {
        de: 'Die Zahl der C-Atome bleibt 18. Es kommen nur H-Atome dazu. Die Ketten werden gerade, packen sich dichter und ziehen sich stärker an.',
        zh: '碳原子数仍是 18，只是增加了氢原子。碳链变直，堆积更紧密，相互吸引更强。',
        en: 'The number of C atoms stays 18. Only H atoms are added. The chains become straight, pack more closely and attract each other more strongly.'
      }
    }
  ],
  life: {
    de: `**Kühlschrank:** Olivenöl kann dort trüb oder teilweise fest werden, weil einige seiner Triglyceride zuerst kristallisieren. Bei Raumtemperatur wird es wieder klar.

**Seife:** Kocht man Fett mit Natronlauge, werden die Estergruppen gespalten. Es entstehen Glycerin und die Natriumsalze der Fettsäuren, also Seife. Diese Reaktion heißt Verseifung.

**Biodiesel:** Aus Rapsöl und Methanol stellt man mit einem Katalysator Fettsäuremethylester her. Nebenbei fällt Glycerin an.

**Ernährung:** Fette liefern viel Energie und bestimmte mehrfach ungesättigte Fettsäuren wie die Linolsäure, die der Körper nicht selbst herstellen kann.

**Ranzig werden:** Ungesättigte Fette reagieren langsam mit Luftsauerstoff. Daran sind [[radikal|Radikale]] beteiligt, Teilchen mit einem ungepaarten Elektron. Im nächsten Thema, **Radikalische Substitution**, lernst du, wie Radikale Reaktionen in Gang halten.`,
    zh: `**冰箱：** 橄榄油放在里面可能变浑浊或部分凝固，因为其中一些甘油三酯先结晶。回到室温后又变澄清。

**肥皂：** 油脂与氢氧化钠溶液一起煮沸，酯基被分解，生成甘油和脂肪酸的钠盐，也就是肥皂。这个反应叫皂化反应。

**生物柴油：** 用菜籽油和甲醇在催化剂作用下制得脂肪酸甲酯，同时得到副产物甘油。

**营养：** 油脂提供大量能量，还提供某些多不饱和脂肪酸，例如人体自身无法合成的亚油酸。

**哈喇味：** 不饱和油脂会缓慢地与空气中的氧气反应。其中有[[radikal]]参与，也就是带有未成对电子的粒子。在下一个主题**自由基取代反应**里，你会学到自由基怎样使反应持续进行下去。`,
    en: `**Refrigerator:** olive oil can turn cloudy or partly solid there, because some of its triglycerides crystallise first. At room temperature it becomes clear again.

**Soap:** boiling fat with sodium hydroxide solution splits the ester groups. This gives glycerol and the sodium salts of the fatty acids, which are soap. The reaction is called saponification.

**Biodiesel:** fatty acid methyl esters are made from rapeseed oil and methanol with a catalyst. Glycerol is obtained as a by-product.

**Nutrition:** fats provide a lot of energy and certain polyunsaturated fatty acids such as linoleic acid, which the body cannot make itself.

**Turning rancid:** unsaturated fats react slowly with oxygen from the air. [[radikal|Radicals]], particles with an unpaired electron, take part in this. In the next topic, **Radical substitution**, you learn how radicals keep reactions going.`
  },
  quiz: [
    {
      q: { de: 'Welche Fettsäure mit 18 C-Atomen hat die höchste Schmelztemperatur?', zh: '下列含 18 个碳原子的脂肪酸中，哪一种熔点最高？', en: 'Which fatty acid with 18 C atoms has the highest melting point?' },
      options: [
        { de: 'Stearinsäure (C18:0)', zh: '硬脂酸（C18:0）', en: 'stearic acid (C18:0)' },
        { de: 'Ölsäure (C18:1, cis)', zh: '油酸（C18:1，顺式）', en: 'oleic acid (C18:1, cis)' },
        { de: 'Linolsäure (C18:2, cis, cis)', zh: '亚油酸（C18:2，顺，顺）', en: 'linoleic acid (C18:2, cis, cis)' }
      ],
      answer: 0,
      explain: { de: 'Ihre gesättigten, geraden Ketten liegen am dichtesten aneinander, die Van-der-Waals-Kräfte sind am stärksten.', zh: '它的饱和直链彼此贴得最紧，范德华力最强。', en: 'Its saturated, straight chains lie closest together, so the van der Waals forces are strongest.' }
    },
    {
      q: { de: 'Ein Fettmolekül enthält drei Ölsäurereste. Wie viele H₂-Moleküle nimmt es bei vollständiger Härtung auf?', zh: '一个油脂分子含三个油酸残基。完全氢化时它吸收多少个 H₂ 分子？', en: 'A fat molecule contains three oleic-acid residues. How many H₂ molecules does it take up in complete hardening?' },
      options: [
        { de: '3', zh: '3 个', en: '3' },
        { de: '1', zh: '1 个', en: '1' },
        { de: '6', zh: '6 个', en: '6' }
      ],
      answer: 0,
      explain: { de: 'Jeder Ölsäurerest hat eine C=C-Doppelbindung, und jede nimmt ein H₂ auf: 3 · 1 = 3.', zh: '每个油酸残基有一个 C=C 双键，每个双键加一个 H₂：3 × 1 = 3。', en: 'Each oleic-acid residue has one C=C double bond, and each takes up one H₂: 3 · 1 = 3.' }
    },
    {
      q: { de: 'Warum hat Butter keine scharfe Schmelztemperatur?', zh: '为什么黄油没有固定的熔点？', en: 'Why does butter have no sharp melting point?' },
      options: [
        { de: 'Butterfett ist ein Gemisch verschiedener Triglyceride.', zh: '黄油脂肪是多种甘油三酯的混合物。', en: 'Butterfat is a mixture of different triglycerides.' },
        { de: 'Die Estergruppen brechen beim Erwärmen nacheinander.', zh: '酯基在加热时依次断裂。', en: 'The ester groups break one after another on heating.' },
        { de: 'Fettmoleküle werden durch Ionenbindungen zusammengehalten.', zh: '油脂分子靠离子键结合在一起。', en: 'Fat molecules are held together by ionic bonds.' }
      ],
      answer: 0,
      explain: { de: 'Die verschiedenen Bestandteile werden bei unterschiedlichen Temperaturen flüssig, deshalb erweicht Butter über einen Bereich.', zh: '不同成分在不同温度下变成液体，所以黄油在一个温度范围内逐渐变软。', en: 'The different components become liquid at different temperatures, so butter softens over a range.' }
    }
  ],
  ledger: [
    { v: 1000, calc: () => 1000, note: '1 kg in g' },
    { v: 25, calc: () => 25, note: 'temperature' },
    { v: 1013, calc: () => 1013, note: 'pressure hPa' },
    { v: 18, calc: () => 18, note: 'C atoms per chain' },
    { v: 69, calc: () => 69, note: 'mp stearic acid (sim)' },
    { v: 13, calc: () => 13, note: 'mp oleic acid (sim)' },
    { v: 885, calc: () => Math.round(57 * 12.011 + 104 * 1.008 + 6 * 15.999), note: 'M triolein' },
    { v: 1.13, calc: () => 1000 / 885.45, approx: true, note: 'n triolein in 1 kg' },
    { v: 3.39, calc: () => 3 * 1000 / 885.45, approx: true, note: 'n H2' },
    { v: 2.02, calc: () => 2 * 1.008, approx: true, note: 'M H2' },
    { v: 6.8, calc: () => 3 * 1000 / 885.45 * 2.016, approx: true, note: 'mass H2' },
    { v: 83, calc: () => Math.round(3 * 1000 / 885.45 * 24.5), note: 'volume H2' },
    { v: 24.5, calc: () => 8.314 * 298.15 / 101300 * 1000, approx: true, note: 'molar volume at 25 °C' }
  ]
});
