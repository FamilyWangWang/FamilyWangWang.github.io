/* H-C04 · Wissen: Kalk und Säure: Entkalken / 石灰与酸：除水垢 / Lime and acid: descaling */
Lab.deep({
  id: 'H-C04',
  lead: {
    de: 'Der weiße Belag im Wasserkocher ist vor allem Kalk, also [[calciumcarbonat|Calciumcarbonat]] CaCO₃. Säuren lösen ihn auf, dabei sprudelt Kohlenstoffdioxid. Wie viel Säure man braucht und wie viel Gas entsteht, lässt sich **genau berechnen**.',
    zh: '水壶里的白色沉积物主要是水垢，也就是[[calciumcarbonat|碳酸钙]] CaCO₃。酸能把它溶解，同时冒出二氧化碳。需要多少酸、生成多少气体，都可以**精确算出来**。',
    en: 'The white deposit in a kettle is mainly limescale, that is [[calciumcarbonat|calcium carbonate]] CaCO₃. Acids dissolve it, and carbon dioxide fizzes off. How much acid you need and how much gas forms can be **calculated exactly**.'
  },
  seen: {
    de: `Im Becherglas lag ein heller Kalkbrocken mit 10 g, das sind 0,1 mol. Du hast Säure mit c = 1 mol/L zugegeben. Das Labor zeigt jeweils den Endzustand nach der Reaktion: am Becherglas den Restkalk und das Volumen CO₂, im Diagramm die Gaskurve.

Zuerst solltest du **gerade so viel** [[salzsaeure|Salzsäure]] zugeben, dass sich der Kalk vollständig löst. Den Regler verstellst du dabei in Schritten von 25 mL. Das gesuchte Volumen war 200 mL. So verändern sich die Werte in diesem Modell:

<table><tr><th>Säure</th><th>gelöster Kalk</th><th>Kohlenstoffdioxid</th><th>Kalk übrig</th></tr><tr><td>50 mL</td><td>0,025 mol</td><td>0,6 L</td><td>7,5 g</td></tr><tr><td>100 mL</td><td>0,05 mol</td><td>1,2 L</td><td>5 g</td></tr><tr><td>150 mL</td><td>0,075 mol</td><td>1,8 L</td><td>2,5 g</td></tr><tr><td>200 mL</td><td>0,1 mol</td><td>2,4 L</td><td>0 g</td></tr><tr><td>250 mL</td><td>0,1 mol</td><td>2,4 L</td><td>0 g</td></tr></table>

Bis 200 mL steigt die Kurve gleichmäßig, danach bleibt sie waagerecht: Der Kalk ist aufgebraucht.

Dann hast du vorausgesagt, was 200 mL **Essigsäure** bewirken, und anschließend 100 mL und 200 mL verglichen. Es entstanden wieder 1,2 L und 2,4 L Gas. Solange noch Kalk da war, stiegen die Blasen bei Essigsäure aber sichtbar langsamer auf als bei Salzsäure.`,
    zh: `烧杯里有一块浅色的石灰石，10 g，即 0.1 mol。你加入了 c = 1 mol/L 的酸。实验室显示的是反应结束后的状态：烧杯旁是剩余石灰石和 CO₂ 体积，图表里是气体曲线。

首先你要加入**刚好**能让石灰石完全溶解的[[salzsaeure]]，滑块每步 25 mL，要找的体积是 200 mL。这个模型里的数值这样变化：

<table><tr><th>酸</th><th>溶解的石灰石</th><th>二氧化碳</th><th>剩余石灰石</th></tr><tr><td>50 mL</td><td>0.025 mol</td><td>0.6 L</td><td>7.5 g</td></tr><tr><td>100 mL</td><td>0.05 mol</td><td>1.2 L</td><td>5 g</td></tr><tr><td>150 mL</td><td>0.075 mol</td><td>1.8 L</td><td>2.5 g</td></tr><tr><td>200 mL</td><td>0.1 mol</td><td>2.4 L</td><td>0 g</td></tr><tr><td>250 mL</td><td>0.1 mol</td><td>2.4 L</td><td>0 g</td></tr></table>

到 200 mL 为止曲线均匀上升，之后变成水平线：石灰石用完了。

接着你预测了 200 mL **醋酸**的结果，然后比较了 100 mL 和 200 mL。生成的气体同样是 1.2 L 和 2.4 L。不过在还有石灰石剩下时，醋酸里的气泡上升得明显比盐酸里慢。`,
    en: `A pale lump of limestone of 10 g, which is 0.1 mol, lay in the beaker. You added acid with c = 1 mol/L. The lab shows the end state after the reaction: at the beaker the remaining lime and the volume of CO₂, in the diagram the gas curve.

First you were to add **just enough** [[salzsaeure|hydrochloric acid]] to dissolve the lime completely. You move the slider in steps of 25 mL. The volume you were looking for was 200 mL. This is how the values change in this model:

<table><tr><th>Acid</th><th>lime dissolved</th><th>carbon dioxide</th><th>lime left</th></tr><tr><td>50 mL</td><td>0.025 mol</td><td>0.6 L</td><td>7.5 g</td></tr><tr><td>100 mL</td><td>0.05 mol</td><td>1.2 L</td><td>5 g</td></tr><tr><td>150 mL</td><td>0.075 mol</td><td>1.8 L</td><td>2.5 g</td></tr><tr><td>200 mL</td><td>0.1 mol</td><td>2.4 L</td><td>0 g</td></tr><tr><td>250 mL</td><td>0.1 mol</td><td>2.4 L</td><td>0 g</td></tr></table>

Up to 200 mL the curve rises evenly, after that it stays flat: the lime is used up.

Then you predicted what 200 mL of **acetic acid** would do, and afterwards compared 100 mL and 200 mL. Again 1.2 L and 2.4 L of gas formed. But while lime was still left, the bubbles rose visibly more slowly in acetic acid than in hydrochloric acid.`
  },
  why: {
    de: `Kalk besteht aus Calcium-Ionen Ca²⁺ und Carbonat-Ionen CO₃²⁻, die fest in einem Gitter sitzen. In Wasser löst er sich kaum. Eine Säure ändert das: Sie liefert [[proton|Protonen]] H⁺, die in Wasser als [[oxonium|Oxonium-Ionen]] H₃O⁺ vorliegen.

Ein Carbonat-Ion nimmt **zwei** Protonen auf. Dabei entsteht Kohlensäure H₂CO₃. Sie ist unbeständig und zerfällt großenteils in Wasser und Kohlenstoffdioxid:

CO₃²⁻ + 2 H⁺ → H₂CO₃ → H₂O + CO₂

Das Gas entweicht in Blasen. Deshalb kann die Reaktion vollständig ablaufen: Was als Gas das Becherglas verlässt, steht für eine Rückreaktion nicht mehr zur Verfügung. Zurück bleiben die Calcium-Ionen, gelöst neben den Ionen aus der Säure. Mit Salzsäure ist das eine Calciumchlorid-Lösung:

CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂

**Essigsäure** CH₃COOH gibt pro Teilchen, wie HCl, höchstens ein Proton ab:

CaCO₃ + 2 CH₃COOH → Ca(CH₃COO)₂ + H₂O + CO₂

Sie ist aber eine [[schwache_saeure|schwache Säure]]: Nur ein kleiner Teil ihrer Teilchen hat das Proton gerade abgegeben. Deshalb sind weniger H₃O⁺ unterwegs, und die Reaktion läuft langsamer. Werden aber Protonen verbraucht, geben weitere Essigsäure-Teilchen ihr Proton ab. Stell dir eine Kasse mit nur einem offenen Schalter vor: Die Schlange kommt langsam voran, doch am Ende kommen alle dran. So liefert die schwache Säure bei gleicher Konzentration, gleichem Volumen und genug Zeit so viel Gas wie die starke.

**Nachweis des Gases:** Leitet man es in Kalkwasser, wird dieses trüb, weil sich wieder festes Calciumcarbonat bildet. Das ist die [[kalkwasserprobe|Kalkwasserprobe]].`,
    zh: `石灰石由钙离子 Ca²⁺ 和碳酸根离子 CO₃²⁻ 组成，它们牢固地排在晶格里。它在水里几乎不溶。酸改变了这一点：酸提供[[proton]] H⁺，在水中以[[oxonium]] H₃O⁺ 的形式存在。

一个碳酸根离子结合**两个**质子，生成碳酸 H₂CO₃。碳酸不稳定，大部分分解成水和二氧化碳：

CO₃²⁻ + 2 H⁺ → H₂CO₃ → H₂O + CO₂

气体以气泡形式逸出。因此反应能够进行到底：离开烧杯的气体无法再参与逆反应。钙离子留下来，和酸带来的离子一起溶在水里。用盐酸时得到的是氯化钙溶液：

CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂

**醋酸** CH₃COOH 每个分子和 HCl 一样，最多给出一个质子：

CaCO₃ + 2 CH₃COOH → Ca(CH₃COO)₂ + H₂O + CO₂

但它是一种[[schwache_saeure]]：同一时刻只有一小部分分子给出了质子。因此 H₃O⁺ 较少，反应较慢。不过质子一旦被消耗，就会有更多醋酸分子给出质子。好比收银处只开了一个窗口：队伍走得慢，但最后每个人都轮得到。所以在浓度和体积相同、时间足够时，弱酸产生的气体和强酸一样多。

**气体的检验：** 把它通入石灰水，石灰水会变浑浊，因为又生成了固体碳酸钙。这就是[[kalkwasserprobe]]。`,
    en: `Limestone consists of calcium ions Ca²⁺ and carbonate ions CO₃²⁻ held firmly in a lattice. It hardly dissolves in water. An acid changes that: it supplies [[proton|protons]] H⁺, which in water exist as [[oxonium|hydronium ions]] H₃O⁺.

A carbonate ion takes up **two** protons. This gives carbonic acid H₂CO₃. It is unstable and largely breaks down into water and carbon dioxide:

CO₃²⁻ + 2 H⁺ → H₂CO₃ → H₂O + CO₂

The gas escapes in bubbles. That is why the reaction can go to completion: what leaves the beaker as a gas is no longer available for a reverse reaction. The calcium ions stay behind, dissolved together with the ions from the acid. With hydrochloric acid this is a calcium chloride solution:

CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂

**Acetic acid** CH₃COOH gives off at most one proton per molecule, like HCl:

CaCO₃ + 2 CH₃COOH → Ca(CH₃COO)₂ + H₂O + CO₂

But it is a [[schwache_saeure|weak acid]]: only a small part of its molecules has given off the proton at any moment. So fewer H₃O⁺ are around, and the reaction runs more slowly. However, when protons are used up, further acetic acid molecules give off theirs. Imagine a shop with only one checkout open: the queue moves slowly, but in the end everyone gets served. So, at equal concentration and volume and given enough time, the weak acid delivers as much gas as the strong one.

**Testing the gas:** if you lead it into limewater, the water turns cloudy because solid calcium carbonate forms again. This is the [[kalkwasserprobe|limewater test]].`
  },
  formula: {
    intro: {
      de: 'Die Reaktionsgleichung sagt, in welchem Verhältnis die Teilchen reagieren. Gezählt wird mit der [[stoffmenge|Stoffmenge]] n in mol. Auf 1 CaCO₃ kommen 2 HCl und es entsteht 1 CO₂. Die Rechnung gilt, solange genug Kalk da ist.',
      zh: '化学方程式告诉我们粒子按什么比例反应。粒子用[[stoffmenge]] n（单位 mol）来计数。1 个 CaCO₃ 对应 2 个 HCl，生成 1 个 CO₂。只要石灰石足够，这个计算就成立。',
      en: 'The equation tells in which ratio the particles react. They are counted with the [[stoffmenge|amount of substance]] n in mol. For 1 CaCO₃ there are 2 HCl, and 1 CO₂ forms. The calculation holds as long as there is enough lime.'
    },
    eq: { de: 'n(HCl) = c · V(Säure)    n(CO₂) = n(HCl) / 2    V(CO₂) = n(CO₂) · Vm', zh: 'n(HCl) = c · V(酸)    n(CO₂) = n(HCl) / 2    V(CO₂) = n(CO₂) · Vm', en: 'n(HCl) = c · V(acid)    n(CO₂) = n(HCl) / 2    V(CO₂) = n(CO₂) · Vm' },
    read: {
      de: 'Stoffmenge der Säure gleich Konzentration mal Volumen. Halb so viel Mol Kohlenstoffdioxid. Gasvolumen gleich Stoffmenge mal molares Volumen.',
      zh: '酸的物质的量等于浓度乘体积。二氧化碳的物质的量是它的一半。气体体积等于物质的量乘摩尔体积。',
      en: 'Amount of acid equals concentration times volume. Half as many moles of carbon dioxide. Gas volume equals amount times molar volume.'
    },
    symbols: [
      ['n', { de: 'Stoffmenge in mol', zh: '物质的量，单位 mol', en: 'amount of substance in mol' }],
      ['c', { de: '[[stoffmengenkonzentration|Stoffmengenkonzentration]] der Säure in mol/L', zh: '酸的[[stoffmengenkonzentration]]，单位 mol/L', en: '[[stoffmengenkonzentration|amount concentration]] of the acid in mol/L' }],
      ['V', { de: 'Volumen in L (200 mL = 0,2 L)', zh: '体积，单位 L（200 mL = 0.2 L）', en: 'volume in L (200 mL = 0.2 L)' }],
      ['Vm', { de: '[[molares_volumen|molares Volumen]] eines Gases, bei Raumtemperatur etwa 24 L/mol', zh: '气体的[[molares_volumen]]，室温下约 24 L/mol', en: '[[molares_volumen|molar volume]] of a gas, about 24 L/mol at room temperature' }]
    ],
    example: {
      de: `**100 mL Salzsäure:** n(HCl) = 1 mol/L · 0,1 L = 0,1 mol. Daraus n(CO₂) = 0,05 mol und V(CO₂) = 0,05 mol · 24 L/mol = **1,2 L**.

**Rückwärts für 10 g Kalk:** Ein Mol CaCO₃ wiegt 100 g, also sind 10 g = 0,1 mol. Nötig sind 0,2 mol HCl, also V = 0,2 mol : 1 mol/L = **0,2 L = 200 mL**.`,
      zh: `**100 mL 盐酸：** n(HCl) = 1 mol/L · 0.1 L = 0.1 mol。于是 n(CO₂) = 0.05 mol，V(CO₂) = 0.05 mol · 24 L/mol = **1.2 L**。

**由 10 g 石灰石反过来算：** 1 mol CaCO₃ 质量为 100 g，所以 10 g = 0.1 mol。需要 0.2 mol HCl，即 V = 0.2 mol ÷ 1 mol/L = **0.2 L = 200 mL**。`,
      en: `**100 mL of hydrochloric acid:** n(HCl) = 1 mol/L · 0.1 L = 0.1 mol. Hence n(CO₂) = 0.05 mol and V(CO₂) = 0.05 mol · 24 L/mol = **1.2 L**.

**Backwards for 10 g of lime:** one mole of CaCO₃ has a mass of 100 g, so 10 g = 0.1 mol. You need 0.2 mol of HCl, so V = 0.2 mol ÷ 1 mol/L = **0.2 L = 200 mL**.`
    },
    deeper: {
      de: 'Wiegt man ein offenes Becherglas, wird es beim Sprudeln leichter. Für 0,1 mol CO₂ mit 44 g/mol wären das 4,4 g, wenn alles Gas entweicht. In Wirklichkeit bleibt ein Teil des Kohlenstoffdioxids in der Flüssigkeit gelöst. Dann misst man etwas weniger Gewichtsverlust und auch weniger Gasvolumen, als das Modell angibt.',
      zh: '如果给敞口烧杯称重，冒气泡时它会变轻。0.1 mol CO₂、摩尔质量 44 g/mol，若气体全部逸出，就是 4.4 g。实际上有一部分二氧化碳溶在液体里，所以测到的失重和气体体积都会比模型给出的略小。',
      en: 'If you weigh an open beaker, it gets lighter while it fizzes. For 0.1 mol of CO₂ with 44 g/mol that would be 4.4 g if all the gas escaped. In reality part of the carbon dioxide stays dissolved in the liquid. Then you measure a little less loss of mass, and less gas volume, than the model states.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je mehr Säure man zugibt, desto mehr Gas entsteht immer.“', zh: '“加的酸越多，生成的气体总是越多。”', en: '"The more acid you add, the more gas always forms."' },
      fix: {
        de: 'Das gilt nur, solange noch Kalk da ist. Bei 10 g Kalk ist nach 200 mL Schluss. Mit 250 mL entstehen weiterhin 2,4 L, die überschüssige Säure bleibt im Becherglas.',
        zh: '只有还剩石灰石时才成立。10 g 石灰石到 200 mL 就反应完了。加 250 mL 仍然是 2.4 L，多余的酸留在烧杯里。',
        en: 'That holds only while lime is left. With 10 g of lime, 200 mL is the end. With 250 mL there are still 2.4 L, and the surplus acid stays in the beaker.'
      }
    },
    {
      claim: { de: '„Eine schwache Säure liefert weniger Gas als eine starke.“', zh: '“弱酸产生的气体比强酸少。”', en: '"A weak acid gives less gas than a strong one."' },
      fix: {
        de: '„Schwach“ beschreibt, wie leicht die Säure Protonen abgibt, nicht wie viele sie insgesamt liefern kann. Bei gleicher Konzentration und gleichem Volumen liefern Essigsäure und Salzsäure hier gleich viel CO₂, nur verschieden schnell.',
        zh: '“弱”说的是酸给出质子的难易程度，而不是它总共能给出多少。在浓度和体积相同时，醋酸和盐酸在这里产生同样多的 CO₂，只是快慢不同。',
        en: '"Weak" describes how readily the acid gives off protons, not how many it can supply in total. At equal concentration and volume, acetic and hydrochloric acid give the same amount of CO₂ here, only at different speeds.'
      }
    },
    {
      claim: { de: '„Der Kalk verschwindet einfach.“', zh: '“石灰石就这样消失了。”', en: '"The lime simply vanishes."' },
      fix: {
        de: 'Kein Atom geht verloren. Die Calcium-Ionen sind in der Lösung, der Kohlenstoff entweicht als CO₂. Verdampft man die Flüssigkeit nach der Reaktion mit Salzsäure, bleibt ein Calciumsalz zurück.',
        zh: '没有任何原子丢失。钙离子在溶液里，碳以 CO₂ 的形式逸出。把与盐酸反应后的液体蒸干，会留下钙盐。',
        en: 'No atom is lost. The calcium ions are in the solution, the carbon escapes as CO₂. If you evaporate the liquid after the reaction with hydrochloric acid, a calcium salt remains.'
      }
    },
    {
      claim: { de: '„Die Blasen sind Wasserstoff, weil eine Säure im Spiel ist.“', zh: '“有酸参加，所以气泡是氢气。”', en: '"The bubbles are hydrogen because an acid is involved."' },
      fix: {
        de: 'Wasserstoff entsteht, wenn Säuren mit unedlen Metallen wie Zink reagieren. Bei Kalk werden die Protonen im Wasser gebunden, das Gas ist Kohlenstoffdioxid und trübt Kalkwasser.',
        zh: '酸与锌等活泼金属反应时才生成氢气。与石灰石反应时，质子结合成了水，气体是二氧化碳，能使石灰水变浑浊。',
        en: 'Hydrogen forms when acids react with reactive metals such as zinc. With lime the protons end up bound in water; the gas is carbon dioxide and turns limewater cloudy.'
      }
    }
  ],
  life: {
    de: `**Entkalken:** Wasserkocher und Kaffeemaschinen entkalkt man oft mit Essigsäure oder Zitronensäure. Beachte dabei die Anleitung des Geräts, denn nicht jedes Material verträgt jede Säure, und spüle gut mit Wasser nach. Säuren gehören nicht in die Augen, und Entkalker mischt man nicht mit anderen Reinigern.

**Stein und Schale:** Auch Marmor und Kalkstein bestehen hauptsächlich aus Calciumcarbonat. Zitronensaft oder Essig können eine Marmorplatte stumpf machen, und saurer Regen greift Denkmäler aus Kalkstein an. Legt man ein Ei in Essig, löst sich nach und nach die Schale.

**Medizin:** Manche Mittel gegen Sodbrennen enthalten Calciumcarbonat, das einen Teil der Magensäure neutralisiert.

Warum man von „Protonen abgeben und aufnehmen“ spricht, zeigt die nächste Lektion „Säuren und Basen nach Brønsted“.`,
    zh: `**除水垢：** 水壶和咖啡机常用醋酸或柠檬酸除垢。要按照电器说明书操作，因为不是每种材料都耐每种酸，之后要用水冲洗干净。酸不能进眼睛，除垢剂也不要和其他清洁剂混用。

**石头和蛋壳：** 大理石和石灰岩的主要成分同样是碳酸钙。柠檬汁或醋会让大理石台面失去光泽，酸雨会侵蚀石灰岩纪念物。把鸡蛋泡在醋里，蛋壳会慢慢溶解。

**医药：** 有些治胃灼热的药含有碳酸钙，能中和一部分胃酸。

为什么说酸“给出质子”、碱“接受质子”，下一课“布朗斯特酸碱理论”会讲清楚。`,
    en: `**Descaling:** kettles and coffee machines are often descaled with acetic acid or citric acid. Follow the appliance's instructions, because not every material tolerates every acid, and rinse well with water afterwards. Keep acids out of your eyes, and do not mix descalers with other cleaners.

**Stone and shell:** marble and limestone also consist mainly of calcium carbonate. Lemon juice or vinegar can dull a marble worktop, and acid rain attacks limestone monuments. Put an egg into vinegar and its shell gradually dissolves.

**Medicine:** some remedies against heartburn contain calcium carbonate, which neutralises part of the stomach acid.

Why we speak of "giving off and taking up protons" is shown in the next lesson, "Brønsted acids and bases".`
  },
  quiz: [
    {
      q: { de: 'Zu 10 g Kalk gibt man 60 mL Salzsäure (1 mol/L) und wartet bis zum Ende. Wie viel CO₂ entsteht im Modell (24 L/mol)?', zh: '向 10 g 石灰石中加入 60 mL 盐酸（1 mol/L），等反应结束。按模型（24 L/mol）生成多少 CO₂？', en: 'You add 60 mL of hydrochloric acid (1 mol/L) to 10 g of lime and wait until the end. How much CO₂ forms in the model (24 L/mol)?' },
      options: [
        { de: '0,72 L', zh: '0.72 L', en: '0.72 L' },
        { de: '1,44 L', zh: '1.44 L', en: '1.44 L' },
        { de: '2,4 L', zh: '2.4 L', en: '2.4 L' }
      ],
      answer: 0,
      explain: { de: 'n(HCl) = 0,06 mol, halb so viel CO₂, also 0,03 mol. 0,03 mol · 24 L/mol = 0,72 L. Der Kalk reicht dafür leicht.', zh: 'n(HCl) = 0.06 mol，CO₂ 是一半，即 0.03 mol。0.03 mol · 24 L/mol = 0.72 L。石灰石绰绰有余。', en: 'n(HCl) = 0.06 mol, half as much CO₂, so 0.03 mol. 0.03 mol · 24 L/mol = 0.72 L. There is easily enough lime.' }
    },
    {
      q: { de: 'Warum sprudelt es mit Essigsäure langsamer als mit Salzsäure (gleiche Konzentration, gleiche Temperatur, gleicher Kalkbrocken)?', zh: '浓度、温度和石灰石块都相同时，为什么用醋酸比用盐酸冒泡慢？', en: 'Why does it fizz more slowly with acetic acid than with hydrochloric acid (same concentration, same temperature, same lump)?' },
      options: [
        { de: 'In der Essigsäure liegen weniger H₃O⁺-Ionen gleichzeitig vor.', zh: '醋酸溶液里同一时刻的 H₃O⁺ 较少。', en: 'In acetic acid fewer H₃O⁺ ions are present at any one time.' },
        { de: 'Essigsäure liefert pro Teilchen nur halb so viele Protonen.', zh: '醋酸每个分子提供的质子只有一半。', en: 'Acetic acid supplies only half as many protons per molecule.' },
        { de: 'Mit Essigsäure entsteht ein anderes Gas, das schwerer aufsteigt.', zh: '用醋酸会生成另一种较难上升的气体。', en: 'With acetic acid a different gas forms that rises less easily.' }
      ],
      answer: 0,
      explain: { de: 'Als schwache Säure hat nur ein kleiner Teil der Teilchen das Proton abgegeben. Jedes Teilchen kann höchstens eines abgeben, genau wie HCl, und es entsteht auch CO₂.', zh: '醋酸是弱酸，只有一小部分分子给出了质子。每个分子最多给出一个，和 HCl 一样，生成的也是 CO₂。', en: 'As a weak acid, only a small part of its molecules has given off the proton. Each can give off at most one, just like HCl, and the gas is CO₂ too.' }
    },
    {
      q: { de: 'Wie viel Salzsäure (1 mol/L) braucht man mindestens, um 2 g Kalk (0,02 mol) vollständig zu lösen?', zh: '要把 2 g 石灰石（0.02 mol）完全溶解，至少需要多少盐酸（1 mol/L）？', en: 'What is the smallest volume of hydrochloric acid (1 mol/L) that dissolves 2 g of lime (0.02 mol) completely?' },
      options: [
        { de: '40 mL', zh: '40 mL', en: '40 mL' },
        { de: '20 mL', zh: '20 mL', en: '20 mL' },
        { de: '80 mL', zh: '80 mL', en: '80 mL' }
      ],
      answer: 0,
      explain: { de: 'Man braucht 2 · 0,02 mol = 0,04 mol HCl. Bei 1 mol/L sind das 40 mL.', zh: '需要 2 · 0.02 mol = 0.04 mol HCl。浓度 1 mol/L 时就是 40 mL。', en: 'You need 2 · 0.02 mol = 0.04 mol of HCl. At 1 mol/L that is 40 mL.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 0.1 * 100, note: 'g lime' },
    { v: 0.1, calc: () => 10 / 100, note: 'mol lime' },
    { v: 200, calc: () => 2 * 0.1 / 1 * 1000, note: 'mL acid needed' },
    { v: 0.025, calc: () => Math.min(0.1, 50 / 2000), note: 'mol at 50 mL' },
    { v: 0.05, calc: () => Math.min(0.1, 100 / 2000), note: 'mol at 100 mL' },
    { v: 0.075, calc: () => Math.min(0.1, 150 / 2000), note: 'mol at 150 mL' },
    { v: 0.6, calc: () => 0.025 * 24, note: 'L at 50 mL' },
    { v: 1.2, calc: () => 0.05 * 24, note: 'L at 100 mL' },
    { v: 1.8, calc: () => 0.075 * 24, note: 'L at 150 mL' },
    { v: 2.4, calc: () => Math.min(0.1, 250 / 2000) * 24, note: 'L at 200/250 mL' },
    { v: 7.5, calc: () => 10 - 100 * 0.025, note: 'g left at 50 mL' },
    { v: 5, calc: () => 10 - 100 * 0.05, note: 'g left at 100 mL' },
    { v: 2.5, calc: () => 10 - 100 * 0.075, note: 'g left at 150 mL' },
    { v: 0.2, calc: () => 2 * 0.1, note: 'mol HCl for 10 g' },
    { v: 4.4, calc: () => 0.1 * 44, note: 'g CO2' },
    { v: 0.72, calc: () => 0.06 / 2 * 24, note: 'quiz 60 mL' },
    { v: 40, calc: () => 2 * 0.02 * 1000, note: 'quiz mL' },
    { v: 0.03, calc: () => 0.06 / 2, note: 'quiz mol CO2' },
    { v: 0.04, calc: () => 2 * 0.02, note: 'quiz mol HCl' },
    { v: 0.06, calc: () => 60 / 1000 * 1, note: 'quiz mol HCl' }
  ]
});
