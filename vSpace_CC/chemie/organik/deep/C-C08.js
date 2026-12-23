/* C-C08 · Wissen: Vom Erdöl zum Benzin / 从石油到汽油 / From crude oil to petrol */
Lab.deep({
  id: 'C-C08',
  lead: {
    de: 'Erdöl ist ein [[gemisch|Gemisch]] aus sehr vielen [[kohlenwasserstoff|Kohlenwasserstoffen]]. Die [[destillation|Destillation]] **trennt** sie nur nach ihrer [[siedetemperatur|Siedetemperatur]]. Erst das **Cracken** **verändert** sie: Aus langen Molekülen werden kurze – und damit mehr Benzin.',
    zh: '石油是由非常多种[[kohlenwasserstoff]]组成的[[gemisch]]。[[destillation]]只是按[[siedetemperatur]]把它们**分开**。**裂化**才能**改变**它们：长分子变成短分子，从而得到更多汽油。',
    en: 'Crude oil is a [[gemisch|mixture]] of very many [[kohlenwasserstoff|hydrocarbons]]. [[destillation|Distillation]] only **separates** them by [[siedetemperatur|boiling point]]. It is **cracking** that **changes** them: long molecules become short ones – and that gives more petrol.'
  },
  seen: {
    de: `Am Anfang standen **100 t Rohöl** in der Raffinerie, und noch nichts wurde gecrackt. Das Diagramm zeigte zwei Säulen: **20 t Benzin** und **38 t Rückstand**. Die gestrichelte Linie liegt bei 40 t. Die übrigen 42 t sind andere Produkte, die das Modell nicht einzeln zeigt.

Dann hast du vorhergesagt, was beim Cracken mit den [[molekuel|Molekülen]] passiert: Die langen werden in kürzere zerbrochen.

In der ersten Aufgabe hast du den Anteil des Rückstands, der gecrackt wird, in 10-%-Schritten verändert. Gesucht waren mindestens 40 t Benzin:

<table><tr><th>gecrackt</th><th>Benzin</th><th>davon aus dem Cracken</th><th>Rückstand übrig</th></tr><tr><td>0 %</td><td>20,00 t</td><td>0,00 t</td><td>38,0 t</td></tr><tr><td>70 %</td><td>38,62 t</td><td>18,62 t</td><td>11,4 t</td></tr><tr><td>80 %</td><td>41,28 t</td><td>21,28 t</td><td>7,6 t</td></tr></table>

Mit 70 % reicht es noch nicht, man braucht **80 %**. Zum Vergleich: Ohne Cracken bräuchte man für dieselben 40 t Benzin doppelt so viel Erdöl, nämlich 200 t. Cracken holt also aus jeder Tonne Erdöl mehr von dem heraus, was besonders gefragt ist, und lässt weniger zähen Rückstand übrig.

In der zweiten Aufgabe wurde der ganze Rückstand gecrackt, und du hast die Menge Erdöl verändert. Mit 170 t Erdöl gibt es 79,22 t Benzin, mit **180 t** sind es 83,88 t. Für 80 t Benzin braucht man also in 10-t-Schritten mindestens 180 t Erdöl.`,
    zh: `一开始炼油厂里有 **100 t 原油**，还没有进行裂化。图表上有两根柱子：**20 t 汽油**和 **38 t 渣油**。虚线在 40 t 处。其余 42 t 是模型没有单独画出的其他产品。

接着你预测了裂化时[[molekuel]]会怎样：长分子断裂成较短的分子。

在第一个任务里，你以每档 10 % 改变渣油的裂化比例。目标是至少 40 t 汽油：

<table><tr><th>裂化比例</th><th>汽油</th><th>其中来自裂化</th><th>剩余渣油</th></tr><tr><td>0 %</td><td>20.00 t</td><td>0.00 t</td><td>38.0 t</td></tr><tr><td>70 %</td><td>38.62 t</td><td>18.62 t</td><td>11.4 t</td></tr><tr><td>80 %</td><td>41.28 t</td><td>21.28 t</td><td>7.6 t</td></tr></table>

70 % 还不够，需要 **80 %**。作个比较：如果不裂化，要得到同样的 40 t 汽油，需要两倍的石油，即 200 t。也就是说，裂化让每一吨石油产出更多紧缺的产品，同时剩下更少的粘稠渣油。

在第二个任务里，全部渣油都被裂化，你改变石油的用量。170 t 石油得到 79.22 t 汽油，**180 t** 得到 83.88 t。所以按每档 10 t，要得到 80 t 汽油至少需要 180 t 石油。`,
    en: `At the start the refinery had **100 t of crude oil**, and nothing was cracked yet. The chart showed two bars: **20 t of petrol** and **38 t of residue**. The dashed line is at 40 t. The other 42 t are other products that the model does not show separately.

Then you predicted what happens to the [[molekuel|molecules]] in cracking: the long ones are broken into shorter ones.

In the first task you changed the share of the residue that is cracked, in 10 % steps. The aim was at least 40 t of petrol:

<table><tr><th>cracked</th><th>petrol</th><th>of which from cracking</th><th>residue left</th></tr><tr><td>0 %</td><td>20.00 t</td><td>0.00 t</td><td>38.0 t</td></tr><tr><td>70 %</td><td>38.62 t</td><td>18.62 t</td><td>11.4 t</td></tr><tr><td>80 %</td><td>41.28 t</td><td>21.28 t</td><td>7.6 t</td></tr></table>

With 70 % it is not yet enough; you need **80 %**. For comparison: without cracking, the same 40 t of petrol would need twice as much crude oil, namely 200 t. So cracking gets more of what is most in demand out of every tonne of crude oil and leaves less viscous residue.

In the second task all of the residue was cracked, and you changed the amount of crude oil. 170 t of crude oil give 79.22 t of petrol, **180 t** give 83.88 t. So in 10 t steps you need at least 180 t of crude oil for 80 t of petrol.`
  },
  why: {
    de: `**Warum kann man Erdöl durch Sieden trennen?** Die meisten Bestandteile sind Kohlenwasserstoffe, viele davon [[alkan|Alkane]]. Zwischen den Molekülen wirken [[van_der_waals|Van-der-Waals-Kräfte]]. Je länger die Kette, desto größer ist die Berührungsfläche, desto stärker halten die Moleküle zusammen – und desto höher ist die Siedetemperatur. Methan CH₄ siedet schon bei etwa −162 °C, Octan C₈H₁₈ bei etwa 126 °C, Hexadecan C₁₆H₃₄ erst bei etwa 287 °C.

**Im Destillationsturm:** Das Erdöl wird auf etwa 350 bis 400 °C erhitzt. Der größte Teil verdampft und steigt im Turm auf, der nach oben immer kühler wird. Jeder Stoff wird dort flüssig, wo es für ihn kühl genug ist, und wird auf diesem Boden abgezogen. So entstehen **Fraktionen**. Entscheidend ist also der Temperaturunterschied zwischen unten und oben: Stoffe mit hoher Siedetemperatur werden schon weit unten flüssig, Stoffe mit niedriger Siedetemperatur erst weit oben. Jede Fraktion ist noch immer ein Gemisch, aber aus Molekülen mit ähnlichen Siedetemperaturen. Ganz oben kommen Gase heraus, weiter unten folgen nacheinander Benzin, Kerosin und Diesel. Unten bleibt der zähe Rückstand. Stell dir Murmeln vor, die nach der Größe sortiert werden: Beim Sortieren wird keine Murmel kleiner.

**Warum dann cracken?** Von den kurzen Molekülen wird viel mehr gebraucht, als die Destillation liefert. Beim Cracken werden bei hoher Temperatur, meist mit einem [[katalysator|Katalysator]], **C–C-Bindungen gebrochen**. Das ist eine chemische Reaktion: Es entstehen neue Stoffe. Ein Beispiel:

**C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆**

Links und rechts stehen 16 C- und 34 H-Atome. Die H-Atome reichen aber nicht für zwei Alkane. Darum entsteht neben dem Alkan auch ein [[alken|Alken]], ein Molekül mit einer [[doppelbindung|Doppelbindung]].

**Modell und Wirklichkeit:** Die Anteile 20 %, 38 % und 70 % sind feste Werte dieses Modells. In echten Raffinerien hängen sie von der Erdölsorte und vom Verfahren ab. Meist wird auch nicht der ganze Rückstand direkt gecrackt: Er wird erst noch bei vermindertem Druck destilliert.`,
    zh: `**为什么可以靠沸腾把石油分开？** 石油的主要成分是烃，其中很多是[[alkan]]。分子之间有[[van_der_waals]]。碳链越长，分子相互接触的面积越大，吸引得越牢，沸点也就越高。甲烷 CH₄ 在约 −162 °C 就沸腾，辛烷 C₈H₁₈ 约 126 °C，十六烷 C₁₆H₃₄ 要到约 287 °C。

**在蒸馏塔里：** 石油被加热到约 350 到 400 °C。大部分汽化并在塔内上升，而塔越往上越冷。每种物质在对它来说足够冷的地方变成液体，从那一层塔板引出。这样就得到了各个**馏分**。关键就在于塔底和塔顶的温度差：沸点高的物质在很低的位置就液化了，沸点低的物质要到很高处才液化。每个馏分仍然是混合物，只是其中分子的沸点相近。塔顶出来的是气体，往下是汽油、煤油和柴油。底部剩下粘稠的渣油。可以想象按大小分拣弹珠：分拣的时候，没有一颗弹珠会变小。

**那为什么还要裂化？** 对短分子的需求远远超过蒸馏所能提供的量。裂化时，在高温下（通常还借助[[katalysator]]）**C–C 键被打断**。这是化学反应：生成了新的物质。例如：

**C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆**

左右两边都是 16 个 C 原子和 34 个 H 原子。但是这些 H 原子不够组成两个烷烃。所以除了烷烃，还生成一个[[alken]]，也就是带[[doppelbindung]]的分子。

**模型与现实：** 20 %、38 % 和 70 % 是本模型设定的固定值。在真实的炼油厂里，它们取决于石油种类和工艺。通常也不是把全部渣油直接拿去裂化：它要先在减压条件下再蒸馏一次。`,
    en: `**Why can crude oil be separated by boiling?** Most of its components are hydrocarbons, many of them [[alkan|alkanes]]. [[van_der_waals|Van der Waals forces]] act between the molecules. The longer the chain, the larger the contact area, the more strongly the molecules hold together – and the higher the boiling point. Methane CH₄ boils at about −162 °C, octane C₈H₁₈ at about 126 °C, hexadecane C₁₆H₃₄ only at about 287 °C.

**In the distillation tower:** the crude oil is heated to about 350 to 400 °C. Most of it evaporates and rises in the tower, which gets cooler towards the top. Each substance turns liquid where it is cool enough for it and is drawn off from that tray. This gives the **fractions**. What matters is the temperature difference between bottom and top: substances with a high boiling point turn liquid low down, substances with a low boiling point only high up. Each fraction is still a mixture, but of molecules with similar boiling points. Gases come out at the very top, below them petrol, kerosene and diesel. The viscous residue stays at the bottom. Picture marbles being sorted by size: no marble gets smaller by being sorted.

**Why crack, then?** Far more short molecules are needed than distillation provides. In cracking, **C–C bonds are broken** at high temperature, usually with a [[katalysator|catalyst]]. This is a chemical reaction: new substances form. An example:

**C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆**

Both sides have 16 C and 34 H atoms. But the H atoms are not enough for two alkanes. So besides the alkane an [[alken|alkene]] forms, a molecule with a [[doppelbindung|double bond]].

**Model and reality:** the shares 20 %, 38 % and 70 % are fixed values of this model. In real refineries they depend on the type of crude oil and on the process. Usually the whole residue is not cracked directly either: it is first distilled again under reduced pressure.`
  },
  formula: {
    intro: {
      de: 'Die Benzinmenge des Modells setzt sich aus zwei Teilen zusammen: dem Benzin aus der Destillation und dem Benzin aus dem Cracken.',
      zh: '模型中的汽油量由两部分组成：蒸馏得到的汽油和裂化得到的汽油。',
      en: 'The amount of petrol in the model has two parts: petrol from distillation and petrol from cracking.'
    },
    eq: { de: 'B = 0,20 · M + 0,70 · 0,38 · M · c', zh: 'B = 0.20 · M + 0.70 · 0.38 · M · c', en: 'B = 0.20 · M + 0.70 · 0.38 · M · c' },
    read: {
      de: 'Benzin gleich 20 Prozent vom Erdöl plus 70 Prozent vom gecrackten Teil des Rückstands.',
      zh: '汽油等于石油的 20 % 加上被裂化那部分渣油的 70 %。',
      en: 'Petrol equals 20 percent of the crude oil plus 70 percent of the cracked part of the residue.'
    },
    symbols: [
      ['B', { de: 'Masse des Benzins in t', zh: '汽油的质量，单位 t', en: 'mass of petrol in t' }],
      ['M', { de: 'Masse des Erdöls in t', zh: '石油的质量，单位 t', en: 'mass of crude oil in t' }],
      ['c', { de: 'Anteil des Rückstands, der gecrackt wird (80 % = 0,8)', zh: '渣油的裂化比例（80 % = 0.8）', en: 'share of the residue that is cracked (80 % = 0.8)' }]
    ],
    example: {
      de: `M = 100 t, c = 0,8:

Rückstand: 0,38 · 100 t = 38 t. Davon gecrackt: 0,8 · 38 t = 30,4 t.

B = 20 t + 0,70 · 30,4 t = 20 t + 21,28 t = **41,28 t**.

Die anderen 30 % des gecrackten Teils, also 9,12 t, werden zu Gas und Koks.`,
      zh: `M = 100 t，c = 0.8：

渣油：0.38 · 100 t = 38 t。其中裂化：0.8 · 38 t = 30.4 t。

B = 20 t + 0.70 · 30.4 t = 20 t + 21.28 t = **41.28 t**。

裂化部分的另外 30 %，即 9.12 t，变成气体和焦炭。`,
      en: `M = 100 t, c = 0.8:

Residue: 0.38 · 100 t = 38 t. Cracked: 0.8 · 38 t = 30.4 t.

B = 20 t + 0.70 · 30.4 t = 20 t + 21.28 t = **41.28 t**.

The other 30 % of the cracked part, that is 9.12 t, becomes gas and coke.`
    },
    deeper: {
      de: 'Wie viel Benzin kommt höchstens aus 100 t Erdöl? Mit c = 1: 20 t + 0,70 · 38 t = 46,6 t. Mehr geht in diesem Modell nicht. Für 80 t Benzin braucht man mit c = 1 rechnerisch 80 t / 0,466 ≈ 171,7 t Erdöl. In 10-t-Schritten ist der erste ausreichende Wert 180 t.',
      zh: '100 t 石油最多能得到多少汽油？取 c = 1：20 t + 0.70 · 38 t = 46.6 t。在本模型中无法更多。要得到 80 t 汽油，在 c = 1 时计算上需要 80 t ÷ 0.466 ≈ 171.7 t 石油。按每档 10 t，第一个够用的值是 180 t。',
      en: 'What is the most petrol that 100 t of crude oil can give? With c = 1: 20 t + 0.70 · 38 t = 46.6 t. More is not possible in this model. For 80 t of petrol with c = 1 you need, by calculation, 80 t / 0.466 ≈ 171.7 t of crude oil. In 10 t steps the first value that is enough is 180 t.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Cracken ist dasselbe wie Destillieren.“', zh: '“裂化和蒸馏是一回事。”', en: '"Cracking is the same as distilling."' },
      fix: {
        de: 'Beim Destillieren bleiben die Moleküle, wie sie sind; sie werden nur getrennt. Das ist ein physikalischer Vorgang. Beim Cracken brechen Bindungen, es entstehen neue Stoffe. Das ist eine chemische Reaktion.',
        zh: '蒸馏时分子保持原样，只是被分开，这是物理过程。裂化时化学键断裂，生成新物质，这是化学反应。',
        en: 'In distillation the molecules stay as they are; they are only separated. That is a physical process. In cracking, bonds break and new substances form. That is a chemical reaction.'
      }
    },
    {
      claim: { de: '„Durch Cracken entsteht zusätzliche Masse.“', zh: '“裂化能多产生一些质量。”', en: '"Cracking creates extra mass."' },
      fix: {
        de: 'Die Masse bleibt erhalten. Bei 100 t Erdöl und 80 % sind es 41,28 t Benzin, 9,12 t Gas und Koks, 7,6 t Rückstand und 42 t übrige Produkte – zusammen wieder 100 t. Das Benzin wird nur mehr, weil der Rückstand weniger wird.',
        zh: '质量守恒。100 t 石油、裂化 80 % 时：41.28 t 汽油、9.12 t 气体和焦炭、7.6 t 渣油、42 t 其他产品——加起来还是 100 t。汽油变多，只是因为渣油变少了。',
        en: 'Mass is conserved. With 100 t of crude oil and 80 % there are 41.28 t of petrol, 9.12 t of gas and coke, 7.6 t of residue and 42 t of other products – 100 t again in total. There is only more petrol because there is less residue.'
      }
    },
    {
      claim: { de: '„Wenn man alles crackt, wird der ganze Rückstand zu Benzin.“', zh: '“只要全部裂化，渣油就全变成汽油。”', en: '"If you crack everything, the whole residue becomes petrol."' },
      fix: {
        de: 'Die Ketten brechen nicht immer an der gewünschten Stelle. Es entstehen auch sehr kurze Moleküle (Gase), und ein Teil wird zu fast reinem Kohlenstoff (Koks). Im Modell werden nur 70 % des gecrackten Rückstands zu Benzin.',
        zh: '碳链并不总是在想要的位置断开。也会生成很短的分子（气体），还有一部分变成几乎纯的碳（焦炭）。在模型中，被裂化的渣油只有 70 % 变成汽油。',
        en: 'The chains do not always break where you want. Very short molecules (gases) form too, and some turns into almost pure carbon (coke). In the model only 70 % of the cracked residue becomes petrol.'
      }
    },
    {
      claim: { de: '„Benzin ist ein einziger Stoff.“', zh: '“汽油是一种单一的物质。”', en: '"Petrol is a single substance."' },
      fix: {
        de: 'Benzin ist ein Gemisch aus vielen Kohlenwasserstoffen mit etwa 5 bis 10 C-Atomen. Darum hat es keine feste Siedetemperatur, sondern einen Siedebereich.',
        zh: '汽油是由很多种约含 5 到 10 个碳原子的烃组成的混合物。所以它没有固定的沸点，而是有一个沸程。',
        en: 'Petrol is a mixture of many hydrocarbons with about 5 to 10 C atoms. So it has no single boiling point but a boiling range.'
      }
    }
  ],
  life: {
    de: `**Im Verkehr:** Aus den Fraktionen der Raffinerie stammen Benzin für Autos, Kerosin für Flugzeuge und Diesel für Lastwagen.

**Auf der Straße:** Bitumen ist ein zäher Stoff, der aus dem Rückstand der Destillation gewonnen wird. Er hält im Asphalt die Steine zusammen.

**Für Kunststoffe:** Beim Cracken mit heißem Wasserdampf (Steamcracken) entstehen vor allem kurze Alkene wie Ethen und Propen. Daraus werden zum Beispiel Polyethylen und Polypropylen hergestellt.

Was an Molekülen wie Ethen besonders ist, zeigt die nächste Lektion **Alkene: die starre Doppelbindung**.`,
    zh: `**交通：** 汽车用的汽油、飞机用的煤油、卡车用的柴油，都来自炼油厂的馏分。

**道路：** 沥青是从蒸馏渣油中得到的粘稠物质。在沥青路面里，它把石子粘在一起。

**塑料：** 用高温水蒸气进行裂化（蒸汽裂解）时，主要生成乙烯、丙烯等短链烯烃。用它们可以制造聚乙烯、聚丙烯等塑料。

乙烯这样的分子有什么特别之处，下一课**烯烃：不能转动的双键**会告诉你。`,
    en: `**Transport:** petrol for cars, kerosene for aircraft and diesel for lorries come from the fractions of the refinery.

**On the road:** bitumen is a viscous material obtained from the distillation residue. In asphalt it holds the stones together.

**For plastics:** cracking with hot steam (steam cracking) produces mainly short alkenes such as ethene and propene. They are used to make, for example, polyethylene and polypropylene.

What is special about molecules like ethene is shown in the next lesson **Alkenes: the rigid double bond**.`
  },
  quiz: [
    {
      q: { de: 'Welche Gleichung beschreibt das Cracken eines Alkans richtig?', zh: '下面哪个方程式正确描述了一种烷烃的裂化？', en: 'Which equation correctly describes the cracking of an alkane?' },
      options: [
        { de: 'C₁₂H₂₆ → C₈H₁₈ + C₄H₈', zh: 'C₁₂H₂₆ → C₈H₁₈ + C₄H₈', en: 'C₁₂H₂₆ → C₈H₁₈ + C₄H₈' },
        { de: 'C₁₂H₂₆ → C₈H₁₈ + C₄H₁₀', zh: 'C₁₂H₂₆ → C₈H₁₈ + C₄H₁₀', en: 'C₁₂H₂₆ → C₈H₁₈ + C₄H₁₀' },
        { de: 'C₈H₁₈ + C₄H₈ → C₁₂H₂₆', zh: 'C₈H₁₈ + C₄H₈ → C₁₂H₂₆', en: 'C₈H₁₈ + C₄H₈ → C₁₂H₂₆' }
      ],
      answer: 0,
      explain: { de: 'Beim Cracken wird ein langes Molekül in kürzere zerlegt, und die Atome müssen aufgehen: 12 C und 26 H auf beiden Seiten. C₈H₁₈ + C₄H₁₀ hätte 28 H-Atome. Die dritte Gleichung verbindet zwei Moleküle zu einem langen – das ist kein Cracken.', zh: '裂化是把一个长分子分成较短的分子，而且原子数必须守恒：两边都是 12 个 C、26 个 H。C₈H₁₈ + C₄H₁₀ 有 28 个 H 原子。第三个方程式是把两个分子连成一个长分子，不是裂化。', en: 'Cracking splits a long molecule into shorter ones, and the atoms must balance: 12 C and 26 H on both sides. C₈H₁₈ + C₄H₁₀ would have 28 H atoms. The third equation joins two molecules into a long one – that is not cracking.' }
    },
    {
      q: { de: 'Im Modell werden aus 100 t Erdöl 50 % des Rückstands gecrackt. Wie viel Benzin entsteht insgesamt?', zh: '在模型中，100 t 石油的渣油有 50 % 被裂化。一共得到多少汽油？', en: 'In the model, 50 % of the residue from 100 t of crude oil is cracked. How much petrol is produced in total?' },
      options: [
        { de: '33,3 t', zh: '33.3 t', en: '33.3 t' },
        { de: '39 t', zh: '39 t', en: '39 t' },
        { de: '13,3 t', zh: '13.3 t', en: '13.3 t' },
        { de: '55 t', zh: '55 t', en: '55 t' }
      ],
      answer: 0,
      explain: { de: 'Gecrackt werden 19 t, davon 70 % zu Benzin: 13,3 t. Dazu kommen 20 t aus der Destillation: 33,3 t.', zh: '裂化 19 t，其中 70 % 变成汽油：13.3 t。再加上蒸馏得到的 20 t：33.3 t。', en: '19 t are cracked, 70 % of it becomes petrol: 13.3 t. Add the 20 t from distillation: 33.3 t.' }
    },
    {
      q: { de: 'Warum hat Hexadecan C₁₆H₃₄ eine höhere Siedetemperatur als Octan C₈H₁₈ (beide unverzweigt)?', zh: '为什么十六烷 C₁₆H₃₄ 的沸点比辛烷 C₈H₁₈ 高（两者都是直链）？', en: 'Why does hexadecane C₁₆H₃₄ have a higher boiling point than octane C₈H₁₈ (both unbranched)?' },
      options: [
        { de: 'Zwischen den längeren Molekülen wirken stärkere Van-der-Waals-Kräfte.', zh: '较长的分子之间范德华力更强。', en: 'Stronger van der Waals forces act between the longer molecules.' },
        { de: 'Beim Sieden müssen die C–C-Bindungen brechen, und Hexadecan hat mehr davon.', zh: '沸腾时要打断 C–C 键，而十六烷的 C–C 键更多。', en: 'Boiling has to break the C–C bonds, and hexadecane has more of them.' },
        { de: 'Hexadecan hat Doppelbindungen, Octan nicht.', zh: '十六烷有双键，辛烷没有。', en: 'Hexadecane has double bonds, octane does not.' }
      ],
      answer: 0,
      explain: { de: 'Beim Sieden trennen sich ganze Moleküle voneinander; die Bindungen im Molekül bleiben erhalten. Beide Stoffe sind Alkane ohne Doppelbindung.', zh: '沸腾时是整个分子彼此分开，分子内部的键保持不变。两种物质都是没有双键的烷烃。', en: 'Boiling separates whole molecules from each other; the bonds inside them stay. Both substances are alkanes without double bonds.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 0.2 * 100, note: 'petrol from distillation, M 100' },
    { v: 38, calc: () => 0.38 * 100, note: 'residue, M 100' },
    { v: 42, calc: () => 100 - 20 - 38, note: 'other products' },
    { v: 38.62, calc: () => 0.2 * 100 + 0.38 * 100 * 0.7 * 0.7, note: 'petrol c 70' },
    { v: 18.62, calc: () => 0.38 * 100 * 0.7 * 0.7, note: 'cracked petrol c 70' },
    { v: 11.4, calc: () => 0.38 * 100 * 0.3, note: 'residue left c 70' },
    { v: 41.28, calc: () => 0.2 * 100 + 0.38 * 100 * 0.8 * 0.7, note: 'petrol c 80' },
    { v: 21.28, calc: () => 0.38 * 100 * 0.8 * 0.7, note: 'cracked petrol c 80' },
    { v: 7.6, calc: () => 0.38 * 100 * 0.2, note: 'residue left c 80' },
    { v: 79.22, calc: () => 0.2 * 170 + 0.38 * 170 * 0.7, note: 'M 170, c 100' },
    { v: 83.88, calc: () => 0.2 * 180 + 0.38 * 180 * 0.7, note: 'M 180, c 100' },
    { v: 30.4, calc: () => 0.38 * 100 * 0.8, note: 'cracked mass c 80' },
    { v: 9.12, calc: () => 0.38 * 100 * 0.8 * 0.3, note: 'gas and coke c 80' },
    { v: 200, calc: () => 40 / 0.2, note: 'crude needed for 40 t without cracking' },
    { v: 46.6, calc: () => 20 + 0.7 * 38, note: 'maximum petrol per 100 t' },
    { v: 171.7, calc: () => 80 / (0.2 + 0.38 * 0.7), approx: true, note: 'crude needed for 80 t' },
    { v: 19, calc: () => 0.38 * 100 * 0.5, note: 'quiz 2 cracked' },
    { v: 13.3, calc: () => 19 * 0.7, note: 'quiz 2 cracked petrol' },
    { v: 33.3, calc: () => 20 + 19 * 0.7, note: 'quiz 2 total' },
    { v: 39, calc: () => 20 + 19, note: 'quiz 2 wrong option' },
    { v: 55, calc: () => 20 + 0.7 * 50, note: 'quiz 2 wrong option' }
  ]
});
