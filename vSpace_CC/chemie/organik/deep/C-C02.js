/* C-C02 · Wissen: Alkene: die starre Doppelbindung / 烯烃：不能转动的双键 / Alkenes: the rigid double bond */
Lab.deep({
  id: 'C-C02',
  lead: {
    de: '[[alken]]e sind Kohlenwasserstoffe mit einer C=C-[[doppelbindung]]. Diese Bindung lässt sich nicht drehen, deshalb kann es zwei verschiedene Formen desselben Moleküls geben. Und sie lässt sich öffnen: Darum reagieren Alkene viel leichter als [[alkan]]e.',
    zh: '[[alken]]是含有 C=C [[doppelbindung]]的碳氢化合物。这个键不能转动，所以同一个分子可能有两种不同的形式。它又可以打开，因此烯烃比[[alkan]]容易反应得多。',
    en: '[[alken]]s are hydrocarbons with a C=C [[doppelbindung]]. This bond cannot be turned, so there can be two different forms of the same molecule. And it can be opened: that is why alkenes react much more easily than [[alkan]]es.'
  },
  seen: {
    de: `Du hast **But-2-en**, CH₃–CH=CH–CH₃, betrachtet. An den beiden C-Atomen der Doppelbindung liegen alle Nachbaratome in einer Ebene, im Winkel von 120°. Oberhalb und unterhalb der Bindung siehst du blau die [[pi_bindung|π-Bindung]].

Dann hast du mit dem Regler „Verdrehung φ der hinteren Hälfte“ Gewalt angewendet. Die Anzeige unter dem Regler nannte, wie viel von der π-Bindung noch erhalten ist, und die Energie:

<table><tr><th>φ</th><th>π-Bindung noch</th><th>Energie</th></tr><tr><td>0°</td><td>100 %</td><td>0 kJ/mol</td></tr><tr><td>30°</td><td>75 %</td><td>66 kJ/mol</td></tr><tr><td>60°</td><td>25 %</td><td>199 kJ/mol</td></tr><tr><td>90°</td><td>0 %</td><td>265 kJ/mol</td></tr></table>

Bei 90° war die π-Bindung verschwunden. Die gestrichelte Linie „Ethan: 12“ im Diagramm zeigte zum Vergleich, wie winzig die Drehhürde einer Einfachbindung ist.

Danach hast du zwischen **cis** und **trans** umgeschaltet: cis-But-2-en siedet bei 3,7 °C, trans-But-2-en bei 0,9 °C.

Zum Schluss hast du auf **Br₂ zugeben** geklickt. Ein Brommolekül kam von oben, die π-Bindung öffnete sich, und es entstand 2,<wbr>3-Dibrombutan. Das braune Bromwasser im Reagenzglas wurde farblos, und die hintere Hälfte ließ sich nun frei drehen.`,
    zh: `你观察了**2-丁烯** CH₃–CH=CH–CH₃。双键两个碳原子上的所有相邻原子都在同一个平面内，彼此成 120°。键的上方和下方是蓝色的[[pi_bindung|π 键]]。

接着你用滑块“后半部分的扭转角 φ”强行扭转分子。滑块下方的读数给出 π 键还剩多少，以及能量：

<table><tr><th>φ</th><th>π 键还剩</th><th>能量</th></tr><tr><td>0°</td><td>100%</td><td>0 kJ/mol</td></tr><tr><td>30°</td><td>75%</td><td>66 kJ/mol</td></tr><tr><td>60°</td><td>25%</td><td>199 kJ/mol</td></tr><tr><td>90°</td><td>0%</td><td>265 kJ/mol</td></tr></table>

到 90° 时 π 键消失了。图中的虚线“乙烷：12”作为对比，说明单键的转动能垒有多么小。

然后你在**顺式**和**反式**之间切换：顺-2-丁烯的沸点是 3.7 °C，反-2-丁烯是 0.9 °C。

最后你点击了**加入 Br₂**。一个溴分子从上方靠近，π 键打开，生成了 2,<wbr>3-二溴丁烷。试管里棕色的溴水变成无色，后半部分现在也可以自由转动了。`,
    en: `You looked at **but-2-ene**, CH₃–CH=CH–CH₃. At the two C atoms of the double bond all neighbouring atoms lie in one plane, at angles of 120°. Above and below the bond you see the [[pi_bindung|π bond]] in blue.

Then you used force with the slider "Twist φ of the back half". The readout under the slider showed how much of the π bond is still intact, and the energy:

<table><tr><th>φ</th><th>π bond left</th><th>energy</th></tr><tr><td>0°</td><td>100 %</td><td>0 kJ/mol</td></tr><tr><td>30°</td><td>75 %</td><td>66 kJ/mol</td></tr><tr><td>60°</td><td>25 %</td><td>199 kJ/mol</td></tr><tr><td>90°</td><td>0 %</td><td>265 kJ/mol</td></tr></table>

At 90° the π bond had vanished. For comparison, the dashed line "ethane: 12" in the diagram showed how tiny the turning hurdle of a single bond is.

Next you switched between **cis** and **trans**: cis-but-2-ene boils at 3.7 °C, trans-but-2-ene at 0.9 °C.

Finally you clicked **Add Br₂**. A bromine molecule came down from above, the π bond opened, and 2,<wbr>3-dibromobutane formed. The brown bromine water in the test tube turned colourless, and the back half could now turn freely.`
  },
  why: {
    de: `**Zwei Bindungen, aber nicht zwei gleiche.** In einer Doppelbindung teilen sich die beiden C-Atome zwei Elektronenpaare. Das erste liegt genau auf der Verbindungslinie der Kerne. Diese Bindung heißt σ-Bindung; auch jede Einfachbindung ist so gebaut. Sie sieht rundherum gleich aus, darum stört eine Drehung sie nicht.

Das zweite Elektronenpaar hat auf dieser Linie keinen Platz mehr. Jedes der beiden C-Atome hat noch ein hantelförmiges p-[[orbital|Orbital]], das senkrecht auf der Ebene des Moleküls steht. Stehen beide Hanteln parallel, überlappen sie seitlich: oben und unten zugleich. So entsteht die π-Bindung.

**Darum ist die Bindung starr.** Drehst du eine Hälfte, kippt auch ihre Hantel. Die Überlappung wird kleiner, bei 90° ist sie ganz weg. Vergleiche es mit zwei Brettern: Hält sie nur ein einziger Nagel zusammen, kann man eines um den Nagel drehen. Mit einem zweiten Nagel geht das nicht mehr, ohne dass etwas ausreißt.

Die dafür nötige Energie, etwa 265 kJ/mol, ist rund 22-mal so groß wie die 12 kJ/mol beim Ethan. Die Wärmebewegung bei Zimmertemperatur reicht dafür praktisch nie. Die [[konformation|Konformationen]] des Ethans wechseln dagegen ständig.

**cis und trans.** Weil nichts dreht, bleibt jede CH₃-Gruppe auf ihrer Seite. cis- und trans-But-2-en haben dieselbe Summenformel C₄H₈ und dieselbe Reihenfolge der Atome, aber eine andere Anordnung im Raum. Sie sind verschiedene [[isomer|Isomere]] mit eigenen Eigenschaften. Beim cis-Molekül liegen beide CH₃-Gruppen auf einer Seite, dadurch ist es ein ganz schwacher Dipol. Seine Moleküle ziehen sich etwas stärker an, und es siedet etwas höher.

Die Voraussetzung: **Jedes** der beiden C-Atome der Doppelbindung muss zwei verschiedene Partner tragen. Sitzen an einem C-Atom zwei H-Atome, ergibt Vertauschen nichts Neues.

**Warum Alkene reagieren.** Die π-Elektronen liegen außen, oben und unten, und sind schwächer gebunden als die der σ-Bindung. Ein Brommolekül kommt leicht an sie heran. Die π-Bindung öffnet sich, und an jedes der beiden C-Atome bindet ein Br-Atom. Nichts wird dabei abgespalten: Aus zwei Teilchen wird eines. Das ist eine [[addition]].`,
    zh: `**两个键，但并不相同。** 在双键中，两个碳原子共用两对电子。第一对正好位于两个原子核的连线上。这种键叫 σ 键，每个单键也是这样构成的。它绕连线一圈看上去都一样，所以转动不会破坏它。

第二对电子在这条连线上已经没有位置了。两个碳原子各还有一个哑铃形的 p [[orbital|轨道]]，垂直于分子平面。当两个“哑铃”平行时，它们从侧面重叠：上面和下面同时重叠。这样就形成了 π 键。

**所以这个键不能转动。** 转动一半分子，它上面的哑铃也跟着倾斜。重叠变小，到 90° 时完全消失。可以比作两块木板：如果只用一颗钉子钉在一起，其中一块能绕着钉子转动；再钉上第二颗钉子，不弄坏什么就转不动了。

为此需要的能量约为 265 kJ/mol，大约是乙烷 12 kJ/mol 的 22 倍。室温下分子的热运动几乎永远达不到。相反，乙烷的[[konformation]]在不停地变换。

**顺式和反式。** 因为不能转动，每个 CH₃ 基团都留在自己那一侧。顺-2-丁烯和反-2-丁烯的分子式都是 C₄H₈，原子连接顺序也相同，但在空间中的排列不同。它们是不同的[[isomer]]，各有自己的性质。顺式分子的两个 CH₃ 在同一侧，因此它是一个很弱的偶极子。它的分子之间吸引稍强，沸点也稍高。

前提条件是：双键的**每个**碳原子都必须连有两个不同的基团。如果某个碳原子上是两个 H，交换它们不会得到任何新东西。

**烯烃为什么容易反应。** π 电子位于外侧的上方和下方，比 σ 键的电子结合得松。溴分子很容易接触到它们。π 键打开，两个碳原子上各连上一个 Br 原子。没有任何部分脱落：两个粒子变成一个。这就是[[addition]]。`,
    en: `**Two bonds, but not two equal ones.** In a double bond the two C atoms share two electron pairs. The first lies exactly on the line joining the nuclei. This bond is called a σ bond; every single bond is built this way too. It looks the same all the way round, so turning does not disturb it.

The second electron pair has no room left on that line. Each of the two C atoms still has a dumbbell-shaped p [[orbital]] standing at right angles to the plane of the molecule. When both dumbbells are parallel, they overlap side by side: above and below at once. This makes the π bond.

**That is why the bond is rigid.** Turn one half and its dumbbell tilts too. The overlap shrinks, and at 90° it is gone. Compare two boards: if only a single nail holds them together, you can turn one of them about the nail. With a second nail that no longer works without tearing something out.

The energy needed, about 265 kJ/mol, is roughly 22 times the 12 kJ/mol in ethane. Thermal motion at room temperature practically never supplies that. The [[konformation|conformations]] of ethane, on the other hand, change all the time.

**cis and trans.** Since nothing turns, each CH₃ group stays on its side. cis- and trans-but-2-ene have the same molecular formula C₄H₈ and the same order of atoms, but a different arrangement in space. They are different [[isomer]]s with their own properties. In the cis molecule both CH₃ groups are on one side, which makes it a very weak dipole. Its molecules attract each other a little more, and it boils a little higher.

The condition: **each** of the two C atoms of the double bond must carry two different partners. If one C atom carries two H atoms, swapping them gives nothing new.

**Why alkenes react.** The π electrons lie on the outside, above and below, and are held less tightly than those of the σ bond. A bromine molecule reaches them easily. The π bond opens, and one Br atom bonds to each of the two C atoms. Nothing is split off: two particles become one. This is an [[addition]].`
  },
  formula: {
    intro: {
      de: 'Offenkettige Alkene mit **einer** Doppelbindung haben alle dieselbe allgemeine Formel. Sie haben zwei H-Atome weniger als das Alkan mit gleich vielen C-Atomen. Bei der Addition kommt ein Molekül dazu.',
      zh: '只含**一个**双键的链状烯烃都符合同一个通式。它比碳原子数相同的烷烃少两个 H 原子。发生加成反应时，会多接上一个分子。',
      en: 'Open-chain alkenes with **one** double bond all have the same general formula. They have two H atoms fewer than the alkane with the same number of C atoms. In an addition, one molecule joins on.'
    },
    eq: 'CₙH₂ₙ    C₄H₈ + Br₂ → C₄H₈Br₂',
    read: {
      de: 'C n H zwei n. But-2-en plus Brom ergibt 2,<wbr>3-Dibrombutan.',
      zh: 'C n H 二 n。2-丁烯加溴生成 2,<wbr>3-二溴丁烷。',
      en: 'C n H two n. But-2-ene plus bromine gives 2,<wbr>3-dibromobutane.'
    },
    symbols: [
      ['n', { de: 'Zahl der C-Atome, mindestens 2 (ohne Einheit)', zh: '碳原子数，至少为 2（没有单位）', en: 'number of C atoms, at least 2 (no unit)' }],
      ['C₄H₈', { de: 'Summenformel von But-2-en', zh: '2-丁烯的分子式', en: 'molecular formula of but-2-ene' }],
      ['C₄H₈Br₂', { de: 'Summenformel von 2,<wbr>3-Dibrombutan', zh: '2,<wbr>3-二溴丁烷的分子式', en: 'molecular formula of 2,<wbr>3-dibromobutane' }]
    ],
    example: {
      de: `But-2-en hat n = 4 C-Atome, also 2 · 4 = 8 H-Atome: C₄H₈. Das Alkan Butan hat C₄H₁₀.

Bei der Addition gehen keine Atome verloren. Links stehen 4 C, 8 H und 2 Br, rechts ebenso.

In echtem Bromwasser mischt auch das Wasser mit: Es entsteht dort sogar überwiegend ein Stoff, der ein Br-Atom und eine OH-Gruppe trägt. Das Labor zeigt die vereinfachte Reaktion mit Br₂ allein. Farblos wird die Lösung in beiden Fällen.`,
      zh: `2-丁烯有 n = 4 个碳原子，所以有 2 · 4 = 8 个氢原子：C₄H₈。烷烃丁烷则是 C₄H₁₀。

加成反应中没有原子丢失。左边有 4 个 C、8 个 H 和 2 个 Br，右边也一样。

在真正的溴水里，水也会参与反应：生成的主要反而是一种带有一个 Br 原子和一个 OH 基团的物质。实验室展示的是只有 Br₂ 参加的简化反应。两种情况下溶液都会褪色。`,
      en: `But-2-ene has n = 4 C atoms, so 2 · 4 = 8 H atoms: C₄H₈. The alkane butane is C₄H₁₀.

No atoms get lost in an addition. On the left there are 4 C, 8 H and 2 Br, and the same on the right.

In real bromine water the water joins in as well: there the main product is in fact a substance carrying one Br atom and one OH group. The lab shows the simplified reaction with Br₂ alone. The solution turns colourless in both cases.`
    },
    deeper: {
      de: 'Das Labor rechnet mit einem Modell: Die nötige Energie ist E = 265 kJ/mol · sin²φ, der erhaltene Anteil der π-Bindung cos²φ. Weil sin²φ + cos²φ = 1 gilt, steigt die Energie genau so, wie dieser Anteil abnimmt. Bei 180° ist die π-Bindung wieder vollständig, aber die CH₃-Gruppe sitzt jetzt auf der anderen Seite: Aus cis ist trans geworden.',
      zh: '实验室用一个模型来计算：所需能量为 E = 265 kJ/mol · sin²φ，π 键剩下的比例为 cos²φ。因为 sin²φ + cos²φ = 1，这个比例减少多少，能量就相应升高多少。到 180° 时 π 键又完全恢复，但 CH₃ 基团已经到了另一侧：顺式变成了反式。',
      en: 'The lab uses a model: the energy needed is E = 265 kJ/mol · sin²φ, the share of the π bond left is cos²φ. Since sin²φ + cos²φ = 1, the energy rises exactly as this share falls. At 180° the π bond is complete again, but the CH₃ group now sits on the other side: cis has become trans.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Doppelbindung ist einfach zweimal dieselbe Bindung, also auch doppelt so fest.“', zh: '“双键就是两个一样的键，所以牢固程度正好加倍。”', en: '"A double bond is just the same bond twice, so it is twice as strong."' },
      fix: {
        de: 'Die beiden Teile sind verschieden gebaut: eine σ-Bindung und eine π-Bindung. Die π-Bindung ist schwächer. Eine C=C-Bindung ist zwar fester als eine C–C-Bindung, aber nicht doppelt so fest.',
        zh: '两部分的构造不同：一个 σ 键和一个 π 键。π 键比较弱。C=C 键虽然比 C–C 键牢固，但达不到两倍。',
        en: 'The two parts are built differently: a σ bond and a π bond. The π bond is weaker. A C=C bond is stronger than a C–C bond, but not twice as strong.'
      }
    },
    {
      claim: { de: '„Alkene reagieren schlechter als Alkane, weil die Doppelbindung stärker ist.“', zh: '“双键更牢固，所以烯烃比烷烃更难反应。”', en: '"Alkenes react less than alkanes because the double bond is stronger."' },
      fix: {
        de: 'Es ist umgekehrt. Bei der Addition muss nicht die ganze Doppelbindung brechen, sondern nur der schwächere π-Teil, und dessen Elektronen liegen gut erreichbar außen.',
        zh: '恰恰相反。加成时并不需要断开整个双键，只需断开较弱的 π 键部分，而它的电子位于外侧，很容易接触到。',
        en: 'It is the other way round. In an addition not the whole double bond has to break, only the weaker π part, and its electrons lie on the outside where they are easy to reach.'
      }
    },
    {
      claim: { de: '„Jedes Alken hat eine cis- und eine trans-Form.“', zh: '“每种烯烃都有顺式和反式。”', en: '"Every alkene has a cis and a trans form."' },
      fix: {
        de: 'Nur wenn an jedem C-Atom der Doppelbindung zwei verschiedene Partner sitzen. But-1-en CH₂=CH–CH₂–CH₃ hat an einem Ende zwei H-Atome und damit nur eine Form.',
        zh: '只有当双键的每个碳原子都连有两个不同的基团时才有。1-丁烯 CH₂=CH–CH₂–CH₃ 的一端是两个 H 原子，所以只有一种形式。',
        en: 'Only if each C atom of the double bond carries two different partners. But-1-ene CH₂=CH–CH₂–CH₃ has two H atoms at one end and so only one form.'
      }
    },
    {
      claim: { de: '„cis und trans sind nur zwei Stellungen desselben Moleküls, das sich gerade gedreht hat.“', zh: '“顺式和反式只是同一个分子转动后的两种姿态。”', en: '"cis and trans are just two positions of one molecule that has happened to turn."' },
      fix: {
        de: 'Bei Zimmertemperatur dreht sich die Doppelbindung praktisch nie. Es sind zwei Stoffe, die man trennen und in verschiedene Flaschen füllen kann. Zum Umwandeln muss die π-Bindung kurz aufbrechen.',
        zh: '室温下双键几乎从不转动。它们是两种物质，可以分离开来，装进不同的瓶子。要互相转化，π 键必须短暂断开。',
        en: 'At room temperature the double bond practically never turns. They are two substances that can be separated and put into different bottles. To convert one into the other the π bond has to break briefly.'
      }
    }
  ],
  life: {
    de: `**Sehen:** In deiner Netzhaut steckt das Molekül Retinal mit einem cis-Knick an einer Doppelbindung. Trifft Licht darauf, klappt es in die trans-Form um. Diese Formänderung startet das Nervensignal.

**Obst:** Ethen, das kleinste Alken, ist ein Reifehormon der Pflanzen. Reife Äpfel geben es ab, darum reifen Bananen neben ihnen schneller.

**Kunststoff:** Viele Ethenmoleküle können ihre π-Bindungen öffnen und sich zu langen Ketten verbinden. So entsteht Polyethylen, zum Beispiel für Tüten; der Vorgang heißt [[polymerisation]].

**Fette:** Pflanzenöle enthalten viele Doppelbindungen, meist in cis-Form. Die Knicke stören das dichte Packen, deshalb sind die Öle flüssig. Bei der Fetthärtung addiert man Wasserstoff; dabei können als Nebenprodukt trans-Fette entstehen.

In der nächsten Lektion **Alkohole** lernst du Moleküle mit einer [[hydroxygruppe]] kennen.`,
    zh: `**视觉：** 你的视网膜里有一种叫视黄醛的分子，它的一个双键处是顺式的弯折。光照到它时，它会翻成反式。这个形状变化启动了神经信号。

**水果：** 最小的烯烃乙烯是植物的催熟激素。成熟的苹果会释放乙烯，所以香蕉放在苹果旁边熟得更快。

**塑料：** 许多乙烯分子可以打开 π 键，连成长链。这样就得到聚乙烯，例如用来做塑料袋；这个过程叫作[[polymerisation]]。

**油脂：** 植物油含有很多双键，大多是顺式。弯折使分子不能紧密排列，所以植物油是液体。油脂硬化时要加成氢气，过程中可能生成副产物反式脂肪。

下一课**醇**，你将认识带有[[hydroxygruppe]]的分子。`,
    en: `**Seeing:** your retina contains the molecule retinal with a cis kink at one double bond. When light hits it, it flips into the trans form. This change of shape starts the nerve signal.

**Fruit:** ethene, the smallest alkene, is a ripening hormone of plants. Ripe apples give it off, so bananas ripen faster next to them.

**Plastics:** many ethene molecules can open their π bonds and join into long chains. This gives polyethylene, used for bags, for example; the process is called [[polymerisation]].

**Fats:** plant oils contain many double bonds, mostly in the cis form. The kinks stop the molecules packing closely, so the oils are liquid. In fat hardening hydrogen is added; trans fats can form as a by-product.

In the next lesson, **Alcohols**, you meet molecules with a [[hydroxygruppe]].`
  },
  quiz: [
    {
      q: { de: 'Welche Summenformel kann ein offenkettiges Alken mit genau einer Doppelbindung haben?', zh: '只含一个双键的链状烯烃，分子式可能是下面哪一个？', en: 'Which molecular formula can an open-chain alkene with exactly one double bond have?' },
      options: [
        { de: 'C₅H₁₀', zh: 'C₅H₁₀', en: 'C₅H₁₀' },
        { de: 'C₅H₁₂', zh: 'C₅H₁₂', en: 'C₅H₁₂' },
        { de: 'C₅H₈', zh: 'C₅H₈', en: 'C₅H₈' }
      ],
      answer: 0,
      explain: { de: 'Es gilt CₙH₂ₙ: bei n = 5 also 10 H-Atome. C₅H₁₂ ist ein Alkan; bei C₅H₈ fehlen weitere zwei H-Atome.', zh: '通式是 CₙH₂ₙ：n = 5 时有 10 个 H。C₅H₁₂ 是烷烃；C₅H₈ 又少了两个 H。', en: 'The rule is CₙH₂ₙ: for n = 5 that is 10 H atoms. C₅H₁₂ is an alkane; C₅H₈ is short of another two H atoms.' }
    },
    {
      q: { de: 'Wodurch geht die π-Bindung verloren, wenn man im Modell eine Hälfte des But-2-ens um 90° verdreht?', zh: '在模型中把 2-丁烯的一半扭转 90°，π 键为什么会消失？', en: 'Why is the π bond lost when one half of but-2-ene is twisted by 90° in the model?' },
      options: [
        { de: 'Die beiden p-Orbitale stehen senkrecht zueinander und überlappen nicht mehr.', zh: '两个 p 轨道互相垂直，不再重叠。', en: 'The two p orbitals are perpendicular and no longer overlap.' },
        { de: 'Die beiden C-Atome entfernen sich so weit, dass das Molekül zerfällt.', zh: '两个碳原子离得太远，分子散开了。', en: 'The two C atoms move so far apart that the molecule falls apart.' },
        { de: 'Die H-Atome nehmen die Elektronen der π-Bindung auf.', zh: 'H 原子吸收了 π 键的电子。', en: 'The H atoms take up the electrons of the π bond.' }
      ],
      answer: 0,
      explain: { de: 'Die π-Bindung lebt von der seitlichen Überlappung. Bei 90° ist sie null. Die σ-Bindung hält die C-Atome weiter zusammen.', zh: 'π 键靠的是侧面重叠，在 90° 时重叠为零。σ 键仍然把两个碳原子连在一起。', en: 'The π bond depends on side-by-side overlap. At 90° it is zero. The σ bond still holds the C atoms together.' }
    },
    {
      q: { de: 'Ethen reagiert in einem Lösungsmittel, das selbst nicht mitreagiert, mit Br₂ durch Addition. Wie viele Produktmoleküle entstehen aus einem Molekül Ethen und einem Molekül Br₂?', zh: '在本身不参加反应的溶剂中，乙烯与 Br₂ 发生加成。一个乙烯分子和一个 Br₂ 分子生成几个产物分子？', en: 'In a solvent that does not react itself, ethene reacts with Br₂ by addition. How many product molecules form from one molecule of ethene and one of Br₂?' },
      options: [
        { de: 'eines', zh: '一个', en: 'one' },
        { de: 'zwei', zh: '两个', en: 'two' },
        { de: 'drei', zh: '三个', en: 'three' }
      ],
      answer: 0,
      explain: { de: 'Bei einer Addition lagern sich die Teile zusammen, nichts wird abgespalten: C₂H₄ + Br₂ → C₂H₄Br₂.', zh: '加成时各部分结合在一起，没有任何东西脱落：C₂H₄ + Br₂ → C₂H₄Br₂。', en: 'In an addition the parts join together and nothing is split off: C₂H₄ + Br₂ → C₂H₄Br₂.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => Math.round(Math.cos(0) ** 2 * 100), note: 'π bond left at 0°' },
    { v: 75, calc: () => Math.round(Math.cos(30 * Math.PI / 180) ** 2 * 100), note: 'π bond left at 30°' },
    { v: 25, calc: () => Math.round(Math.cos(60 * Math.PI / 180) ** 2 * 100), note: 'π bond left at 60°' },
    { v: 66, calc: () => Math.round(265 * Math.sin(30 * Math.PI / 180) ** 2), note: 'energy at 30°' },
    { v: 199, calc: () => Math.round(265 * Math.sin(60 * Math.PI / 180) ** 2), note: 'energy at 60°' },
    { v: 265, calc: () => Math.round(265 * Math.sin(90 * Math.PI / 180) ** 2), note: 'energy at 90°' },
    { v: 22, calc: () => Math.round(265 / 12), note: 'ratio to ethane barrier' },
    { v: 8, calc: () => 2 * 4, note: 'H atoms in butene' }
  ]
});
