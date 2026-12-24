/* C-D13 · Wissen: Substitution oder Eliminierung? / 取代还是消除？ / Substitution or elimination? */
Lab.deep({
  id: 'C-D13',
  lead: {
    de: 'Halogenalkane können mit dem Hydroxid-Ion zwei Wege gehen: [[substitution|Substitution]] zum [[alkohol|Alkohol]] oder [[eliminierung|Eliminierung]] zum [[alken|Alken]]. Beide Wege konkurrieren miteinander. Vor allem der **Bau des Halogenalkans** entscheidet, welcher gewinnt, außerdem die Base, das Lösungsmittel und die Temperatur.',
    zh: '卤代烷与氢氧根离子可以走两条路：[[substitution|取代]]生成[[alkohol|醇]]，或者[[eliminierung|消除]]生成[[alken|烯烃]]。两条途径互相竞争。哪一条占优势，主要取决于**卤代烷的结构**，此外还取决于碱、溶剂和温度。',
    en: 'With the hydroxide ion, halogenoalkanes can take two routes: [[substitution|substitution]] to an [[alkohol|alcohol]] or [[eliminierung|elimination]] to an [[alken|alkene]]. The two routes compete. Which one wins depends above all on **how the halogenoalkane is built**, and also on the base, the solvent and the temperature.'
  },
  seen: {
    de: `In der Lektion reagierte jedes Halogenalkan in Gedanken mit KOH in Ethanol unter Erwärmen. Du konntest das **Halogenalkan** und den **Weg** wählen, die Schritte mit **Weiter ▶** durchschalten und das Modell drehen.

Bei Bromethan liefen beide Wege bis zum Ende. Bei der Substitution griff das OH⁻ das C-Atom mit dem Br an, und am Ende standen Ethanol und Br⁻. Bei der Eliminierung holte es ein H⁺ vom Nachbar-C-Atom: Es entstanden Wasser, Ethen und Br⁻. Die Anzeige nannte die Substitution den **Hauptweg** und die Eliminierung den **Nebenweg**.

Dann solltest du für tert-Butylbromid selbst vorhersagen, welches Hauptprodukt entsteht. Dabei half ein Blick auf das gedrehte Modell: Die Rückseite ist zugebaut, außen liegen aber viele H-Atome.

Im Modell ergab die E2-Reaktion dann 2-Methylpropen. Für die Substitution meldete das Labor „Kaum möglich“, weil drei Methylgruppen die Rückseite versperren. Bei Brommethan meldete es für die Eliminierung „Nicht möglich“. Dort fehlt ein Nachbar-C-Atom, und ohne dieses kann keine C=C-Doppelbindung entstehen.

<table><tr><th>Halogenalkan</th><th>H-Atome an Nachbar-C-Atomen</th><th>Substitution</th><th>Eliminierung</th></tr><tr><td>CH₃Br</td><td>0</td><td>Hauptweg (SN2)</td><td>nicht möglich</td></tr><tr><td>CH₃CH₂Br</td><td>3</td><td>Hauptweg (SN2)</td><td>Nebenweg (E2)</td></tr><tr><td>(CH₃)₃CBr</td><td>9</td><td>kaum möglich (kein SN2)</td><td>Hauptweg (E2)</td></tr></table>`,
    zh: `本课中设想每种卤代烷都与 KOH 的乙醇溶液在加热下反应。你可以选择**卤代烷**和**途径**，用 **下一步 ▶** 逐步点下去，并旋转模型。

溴乙烷的两条途径都进行到了底。取代时，OH⁻ 进攻连着 Br 的 C 原子，最后得到乙醇和 Br⁻。消除时，它从相邻 C 原子上夺走一个 H⁺：生成水、乙烯和 Br⁻。显示中把取代称为**主要途径**，把消除称为**次要途径**。

接着，你要自己预测叔丁基溴的主要产物。观察旋转后的模型会有帮助：背面被占满，而外侧有很多 H 原子。

随后在模型中，叔丁基溴经 E2 反应生成 2-甲基丙烯。对于取代，实验室显示“几乎不可能”，因为三个甲基挡住了背面。对于溴甲烷的消除，它显示“不可能”。那里没有相邻的 C 原子，没有它就无法形成 C=C 双键。

<table><tr><th>卤代烷</th><th>相邻 C 原子上的 H 原子数</th><th>取代</th><th>消除</th></tr><tr><td>CH₃Br</td><td>0</td><td>主要途径（SN2）</td><td>不可能</td></tr><tr><td>CH₃CH₂Br</td><td>3</td><td>主要途径（SN2）</td><td>次要途径（E2）</td></tr><tr><td>(CH₃)₃CBr</td><td>9</td><td>几乎不可能（无 SN2）</td><td>主要途径（E2）</td></tr></table>`,
    en: `In the lesson each halogenoalkane was taken to react with KOH in ethanol on warming. You could choose the **halogenoalkane** and the **route**, step through with **Next ▶** and turn the model.

For bromoethane both routes ran to the end. In substitution the OH⁻ attacked the C atom carrying the Br, and at the end there were ethanol and Br⁻. In elimination it took an H⁺ from the neighbouring C atom: water, ethene and Br⁻ formed. The display called substitution the **main route** and elimination the **minor route**.

Next you had to predict the main product for tert-butyl bromide yourself. A look at the turned model helped: the back side is built up, but many H atoms lie on the outside.

In the model the E2 reaction of tert-butyl bromide then gave 2-methylpropene. For substitution the lab reported "Hardly possible", because three methyl groups block the back side. For the elimination of bromomethane it reported "Not possible". There is no neighbouring C atom there, and without one no C=C double bond can form.

<table><tr><th>Halogenoalkane</th><th>H atoms on neighbouring C atoms</th><th>Substitution</th><th>Elimination</th></tr><tr><td>CH₃Br</td><td>0</td><td>main route (SN2)</td><td>not possible</td></tr><tr><td>CH₃CH₂Br</td><td>3</td><td>main route (SN2)</td><td>minor route (E2)</td></tr><tr><td>(CH₃)₃CBr</td><td>9</td><td>hardly possible (no SN2)</td><td>main route (E2)</td></tr></table>`
  },
  why: {
    de: `**Ein Ion, zwei Rollen.** OH⁻ hat freie Elektronenpaare. Bindet es mit einem davon an ein C-Atom, wirkt es als [[nukleophil|Nukleophil]]. Bindet es damit ein H⁺, wirkt es als **Base**.

**Zugang zum C-Atom.** Bei SN2 muss das OH⁻ genau von der Rückseite an das C-Atom heran, gegenüber vom Br. Bei CH₃Br stehen dort nur kleine H-Atome. Je mehr Alkylgruppen an diesem C-Atom sitzen, desto enger wird der Weg. Beim tertiären Halogenalkan ist er praktisch zu.

**Zugang zu den H-Atomen.** Für die E2-Reaktion muss die Base nur ein H-Atom am Nachbar-C-Atom erreichen, und diese liegen außen. Bei tert-Butylbromid gibt es dafür neun. Wird der eine Weg versperrt, bleibt der andere offen.

Stell dir ein Haus vor: Die Hintertür (Rückseite des C-Atoms) ist mit Möbeln zugestellt, aber die Fenstergriffe (H-Atome) sind von außen leicht zu fassen.

**Temperatur.** Die Eliminierung braucht meist eine höhere Aktivierungsenergie als die Substitution. Beim Erwärmen wird sie deshalb stärker beschleunigt, und ihr Anteil steigt. Außerdem werden bei ihr aus zwei Teilchen drei. Diese Zunahme der Unordnung (Entropie) macht die Produkte bei hoher Temperatur energetisch noch günstiger. Für die Anteile zählt hier aber vor allem, welche Reaktion schneller ist.

**Base und Lösungsmittel.** Eine **sperrige Base** wie das tert-Butanolat-Ion kommt schlecht an ein C-Atom heran, aber gut an ein außen liegendes H-Atom. Sie begünstigt die Eliminierung. Ohne starke Base, etwa nur in Wasser, reagiert ein tertiäres Halogenalkan über ein Carbokation: vor allem SN1, daneben E1.

**Das Modell vereinfacht.** Es zeigt nur OH⁻ und keine Anteile. In Ethanol entsteht aus OH⁻ teilweise auch das Ethanolat-Ion C₂H₅O⁻. Deshalb bildet Bromethan dort zu einem großen Teil den Ether Ethoxyethan, ebenfalls durch Substitution. Will man vor allem Ethanol, nimmt man wässrige Kalilauge. Die Schulregel „wässrig: eher Substitution, ethanolisch: eher Eliminierung“ beschreibt diesen Einfluss des Lösungsmittels. Am Bau des Moleküls ändert sie nichts: Ein primäres Halogenalkan wird mit dieser kleinen Base trotzdem überwiegend substituiert.`,
    zh: `**一个离子，两种角色。** OH⁻ 带有孤对电子。把一对电子给 C 原子时，它起[[nukleophil]]的作用；用这对电子接受 H⁺ 时，它起**碱**的作用。

**接近 C 原子。** SN2 中 OH⁻ 必须正好从背面、即 Br 的对侧接近 C 原子。CH₃Br 那里只有很小的 H 原子。这个 C 原子上连的烷基越多，通道就越窄。叔卤代烷的通道几乎是封死的。

**接近 H 原子。** E2 反应中，碱只需接触到相邻 C 原子上的一个 H 原子，而这些 H 原子都在外侧。叔丁基溴有九个这样的 H。一条路被堵住，另一条仍然畅通。

可以想象一座房子：后门（C 原子背面）被家具堵住了，但窗户把手（H 原子）从外面很容易抓到。

**温度。** 消除通常比取代需要更高的活化能。因此加热时它被加速得更多，所占比例上升。此外，消除中两个粒子变成三个，这种混乱度（熵）的增加使产物在高温下在能量上更为有利。不过这里决定比例的主要是哪个反应更快。

**碱和溶剂。** 像叔丁醇根离子这样**体积大的碱**很难接近 C 原子，却容易接近外侧的 H 原子，所以它有利于消除。没有强碱时，例如只在水中，叔卤代烷经由碳正离子反应：主要是 SN1，同时有 E1。

**模型做了简化。** 它只画出 OH⁻，也不给出比例。在乙醇中，一部分 OH⁻ 会转化为乙醇根离子 C₂H₅O⁻。因此溴乙烷在那里有很大一部分生成醚，即乙氧基乙烷，这同样是取代。如果主要想得到乙醇，应使用氢氧化钾水溶液。中学里的规则“水溶液偏向取代，乙醇溶液偏向消除”描述的就是溶剂的这种影响。它不改变分子结构的作用：用这种小体积的碱，伯卤代烷仍以取代为主。`,
    en: `**One ion, two roles.** OH⁻ has lone electron pairs. If it gives one to a C atom, it acts as a [[nukleophil|nucleophile]]. If it uses it to take up an H⁺, it acts as a **base**.

**Access to the C atom.** In SN2 the OH⁻ has to reach the C atom exactly from the back, opposite the Br. In CH₃Br only small H atoms are there. The more alkyl groups sit on this C atom, the narrower the path gets. In a tertiary halogenoalkane it is practically closed.

**Access to the H atoms.** For the E2 reaction the base only has to reach an H atom on a neighbouring C atom, and these lie on the outside. tert-Butyl bromide offers nine of them. When one route is blocked, the other stays open.

Picture a house: the back door (the back side of the C atom) is blocked by furniture, but the window handles (the H atoms) are easy to grab from outside.

**Temperature.** Elimination usually needs a higher activation energy than substitution. Heating therefore speeds it up more, and its share rises. In addition, two particles become three in elimination. This gain in disorder (entropy) makes the products energetically even more favourable at high temperature. Here, though, the proportions depend mainly on which reaction is faster.

**Base and solvent.** A **bulky base** such as the tert-butoxide ion gets to a C atom only with difficulty, but reaches an outer H atom easily. It favours elimination. Without a strong base, for example in water alone, a tertiary halogenoalkane reacts via a carbocation: mainly SN1, with some E1.

**The model simplifies.** It shows only OH⁻ and no proportions. In ethanol, part of the OH⁻ also turns into the ethoxide ion C₂H₅O⁻. That is why bromoethane there forms the ether ethoxyethane to a large extent, again by substitution. If you mainly want ethanol, you use aqueous potassium hydroxide. The school rule "aqueous: rather substitution, ethanolic: rather elimination" describes this influence of the solvent. It does not cancel the role of the molecule's structure: with this small base a primary halogenoalkane is still mostly substituted.`
  },
  mistakes: [
    {
      claim: { de: '„Die Base entscheidet allein, ob substituiert oder eliminiert wird.“', zh: '“是取代还是消除，只由碱决定。”', en: '"The base alone decides whether substitution or elimination happens."' },
      fix: { de: 'Mit demselben OH⁻ reagiert Bromethan vor allem durch Substitution, tert-Butylbromid vor allem durch Eliminierung. Bau des Halogenalkans, Base, Lösungsmittel und Temperatur wirken zusammen.', zh: '用同样的 OH⁻，溴乙烷主要发生取代，叔丁基溴主要发生消除。卤代烷结构、碱、溶剂和温度共同起作用。', en: 'With the same OH⁻, bromoethane reacts mainly by substitution and tert-butyl bromide mainly by elimination. The structure of the halogenoalkane, the base, the solvent and the temperature act together.' }
    },
    {
      claim: { de: '„Hauptweg heißt: Der andere Weg findet gar nicht statt.“', zh: '“主要途径就是说另一条途径根本不发生。”', en: '"Main route means the other route does not happen at all."' },
      fix: { de: 'Meist entsteht ein Gemisch. Bei Bromethan bildet sich neben dem Substitutionsprodukt auch etwas Ethen. Von den drei Beispielen ist nur bei CH₃Br die Eliminierung wirklich unmöglich.', zh: '通常得到混合物。溴乙烷除取代产物外还生成少量乙烯。三个例子中，只有 CH₃Br 的消除是真正不可能的。', en: 'Usually a mixture forms. With bromoethane some ethene forms besides the substitution product. Of the three examples, only CH₃Br truly cannot eliminate.' }
    },
    {
      claim: { de: '„Tertiäre Halogenalkane können nicht substituiert werden.“', zh: '“叔卤代烷不能发生取代。”', en: '"Tertiary halogenoalkanes cannot be substituted."' },
      fix: { de: 'Versperrt ist nur der SN2-Weg. Über ein Carbokation (SN1) geht die Substitution sehr wohl, zum Beispiel in Wasser ohne starke Base: Dann entsteht überwiegend tert-Butanol.', zh: '被挡住的只是 SN2 途径。经过碳正离子（SN1）完全可以取代，例如在没有强碱的水中：主要生成叔丁醇。', en: 'Only the SN2 route is blocked. Substitution does work via a carbocation (SN1), for example in water without a strong base: then mostly tert-butanol forms.' }
    }
  ],
  life: {
    de: `Wer Stoffe herstellt, muss diese Konkurrenz mitdenken. Ein Beispiel ist die **Ethersynthese nach Williamson**: Ein Alkoholat-Ion ersetzt das Halogen in einem Halogenalkan. Für den Ether tert-Butylmethylether kombiniert man das tert-Butanolat-Ion mit Brommethan, das nicht eliminieren kann. Die umgekehrte Wahl, Methanolat mit tert-Butylbromid, würde vor allem 2-Methylpropen liefern.

Will man im Labor gezielt ein Alken aus einem Halogenalkan gewinnen, nimmt man oft eine sperrige Base und erwärmt.

So lässt sich eine Vorhersage in drei Fragen fassen: Gibt es ein H-Atom am Nachbar-C-Atom? Ist die Rückseite des C-Atoms mit dem Halogen frei? Wie stark und wie sperrig ist die Base?

In der nächsten Lektion, „Enzyme: Biokatalysatoren“, begegnest du Katalysatoren der Natur, bei denen ebenfalls die passende Form entscheidet.`,
    zh: `制造物质的人必须考虑这种竞争。一个例子是**威廉姆逊醚合成法**：醇根离子取代卤代烷中的卤素。要制得叔丁基甲基醚，应让叔丁醇根离子与不能发生消除的溴甲烷反应。反过来，用甲醇根和叔丁基溴，主要得到的会是 2-甲基丙烯。

在实验室里想从卤代烷有目的地制取烯烃，常常使用体积大的碱并加热。

因此预测时可以问三个问题：相邻 C 原子上有没有 H 原子？连卤素的 C 原子背面是否空着？碱有多强、体积有多大？

下一课“酶：生物催化剂”中，你将认识自然界的催化剂，在那里形状是否合适同样起决定作用。`,
    en: `Anyone making substances has to allow for this competition. One example is the **Williamson ether synthesis**: an alkoxide ion replaces the halogen in a halogenoalkane. To make the ether tert-butyl methyl ether, you combine the tert-butoxide ion with bromomethane, which cannot eliminate. The reverse choice, methoxide with tert-butyl bromide, would give mainly 2-methylpropene.

To obtain an alkene from a halogenoalkane on purpose in the lab, chemists often use a bulky base and heat.

So a prediction can be put as three questions: is there an H atom on a neighbouring C atom? Is the back side of the C atom carrying the halogen free? How strong and how bulky is the base?

In the next lesson, "Enzymes: biological catalysts", you will meet nature's catalysts, where a fitting shape also decides.`
  },
  quiz: [
    {
      q: { de: '1-Brombutan wird bei gleicher Temperatur mit einer Base umgesetzt. Mit welcher ist der Anteil des Alkens am größten?', zh: '1-溴丁烷在相同温度下与碱反应。用哪一种碱时烯烃的比例最大？', en: '1-bromobutane is treated with a base at the same temperature. With which one is the share of alkene largest?' },
      options: [
        { de: 'Kalium-tert-butanolat in tert-Butanol', zh: '叔丁醇钾的叔丁醇溶液', en: 'potassium tert-butoxide in tert-butanol' },
        { de: 'verdünnte wässrige Natronlauge', zh: '稀氢氧化钠水溶液', en: 'dilute aqueous sodium hydroxide' },
        { de: 'wässrige Kalilauge', zh: '氢氧化钾水溶液', en: 'aqueous potassium hydroxide' }
      ],
      answer: 0,
      explain: { de: 'Die sperrige Base kommt schlecht an das C-Atom, aber gut an ein H-Atom am Nachbar-C-Atom. Die wässrigen Laugen liefern bei einem primären Halogenalkan vor allem den Alkohol.', zh: '体积大的碱很难接近 C 原子，却容易接近相邻 C 原子上的 H。水溶液中的碱与伯卤代烷反应主要生成醇。', en: 'The bulky base gets to the C atom only with difficulty, but easily to an H atom on the neighbouring C atom. With a primary halogenoalkane the aqueous alkalis give mainly the alcohol.' }
    },
    {
      q: { de: '2-Brom-2-methylpropan steht in Wasser ohne zugesetzte Base. Was läuft hauptsächlich ab?', zh: '2-溴-2-甲基丙烷放在水中，不加任何碱。主要发生什么反应？', en: '2-bromo-2-methylpropane is left in water with no added base. What mainly happens?' },
      options: [
        { de: 'SN1: Es entsteht überwiegend tert-Butanol, daneben etwas 2-Methylpropen (E1).', zh: 'SN1：主要生成叔丁醇，同时有少量 2-甲基丙烯（E1）。', en: 'SN1: mostly tert-butanol forms, with some 2-methylpropene (E1).' },
        { de: 'SN2: Wasser greift direkt von der Rückseite an.', zh: 'SN2：水直接从背面进攻。', en: 'SN2: water attacks directly from the back.' },
        { de: 'E2: Wasser ist eine sehr starke Base und bildet fast nur das Alken.', zh: 'E2：水是很强的碱，几乎只生成烯烃。', en: 'E2: water is a very strong base and forms almost only the alkene.' }
      ],
      answer: 0,
      explain: { de: 'Die Rückseite ist versperrt, und Wasser ist eine schwache Base. Zuerst geht das Br⁻, dann reagiert das Carbokation überwiegend mit Wasser zum Alkohol.', zh: '背面被挡住，而水是弱碱。先是 Br⁻ 离开，然后碳正离子主要与水反应生成醇。', en: 'The back side is blocked, and water is a weak base. First the Br⁻ leaves, then the carbocation reacts mainly with water to give the alcohol.' }
    },
    {
      q: { de: 'Warum steigt beim Erwärmen meist der Anteil der Eliminierung?', zh: '为什么加热时消除的比例通常会上升？', en: 'Why does the share of elimination usually rise on heating?' },
      options: [
        { de: 'Sie hat meist die höhere Aktivierungsenergie, ihre Geschwindigkeit wächst deshalb stärker.', zh: '它的活化能通常较高，因此速率增加得更多。', en: 'It usually has the higher activation energy, so its rate grows more strongly.' },
        { de: 'Die Substitution kommt oberhalb der Raumtemperatur ganz zum Stillstand.', zh: '室温以上取代反应完全停止。', en: 'Above room temperature substitution stops completely.' },
        { de: 'Erst beim Erwärmen bekommt das OH⁻ ein freies Elektronenpaar.', zh: '只有加热时 OH⁻ 才有孤对电子。', en: 'Only on heating does OH⁻ get a lone electron pair.' }
      ],
      answer: 0,
      explain: { de: 'Beide Reaktionen werden schneller, die mit der höheren Aktivierungsenergie aber in stärkerem Maß. Die Substitution läuft weiter, ihr Anteil sinkt nur.', zh: '两个反应都变快，但活化能较高的那个加快得更多。取代反应仍在进行，只是比例下降。', en: 'Both reactions get faster, but the one with the higher activation energy more so. Substitution carries on; only its share falls.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => 0, note: 'beta H atoms in CH3Br (no neighbouring C)' },
    { v: 3, calc: () => 1 * 3, note: 'beta H atoms in bromoethane (one CH3 neighbour)' },
    { v: 9, calc: () => 3 * 3, note: 'beta H atoms in tert-butyl bromide' }
  ]
});
