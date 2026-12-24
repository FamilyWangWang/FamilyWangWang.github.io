/* C-D10 · Wissen: Nukleophile Substitution: SN1 und SN2 / 亲核取代：SN1 与 SN2 / Nucleophilic substitution: SN1 and SN2 */
Lab.deep({
  id: 'C-D10',
  lead: {
    de: 'Bei der nukleophilen [[substitution]] an Halogenalkanen ersetzt ein Teilchen mit freiem Elektronenpaar ein Halogen-Atom an einem C-Atom. Das geht auf zwei Wegen: in **einem** Schritt mit Angriff von hinten (**SN2**) oder in **zwei** Stufen über ein ebenes Kation (**SN1**). Welcher Weg überwiegt, hängt vor allem davon ab, wie das C-Atom gebaut ist.',
    zh: '在卤代烷的亲核[[substitution]]中，带孤对电子的粒子取代碳原子上的卤素原子。这有两条途径：**一步**完成、从背面进攻（**SN2**），或者经过一个平面形阳离子、分**两个**阶段完成（**SN1**）。哪条途径占优势，主要取决于这个碳原子周围的结构。',
    en: 'In the nucleophilic [[substitution]] of halogenoalkanes a particle with a lone pair replaces a halogen atom on a C atom. There are two routes: in **one** step with attack from behind (**SN2**), or in **two** stages via a flat cation (**SN1**). Which route wins depends mainly on how the C atom is built.'
  },
  seen: {
    de: `Das 3D-Modell zeigte zuerst Brommethan CH₃Br und ein Hydroxid-Ion OH⁻. Darunter stand der **Ablauf** als Liste. Mit **Weiter ▶** bist du Schritt für Schritt gegangen; die orangen Pfeile mit voller Spitze zeigen, wohin ein Elektronenpaar wandert.

<table><tr><th>Schritt</th><th>SN2 · CH₃Br</th><th>SN1 · (CH₃)₃CBr</th></tr><tr><td>1</td><td>Ausgangsstoffe</td><td>Ausgangsstoffe</td></tr><tr><td>2</td><td>Übergangszustand</td><td>Carbokation (langsam)</td></tr><tr><td>3</td><td>Produkte</td><td>Angriff des Wassers</td></tr><tr><td>4</td><td>–</td><td>Oxonium-Ion</td></tr><tr><td>5</td><td>–</td><td>Produkt</td></tr></table>

Bei **SN2** näherte sich das OH⁻ genau gegenüber dem Br. Anfangs zeigten die drei H-Atome schräg zur Seite des OH⁻, also weg vom Br. Im Übergangszustand lagen sie in einer Ebene, die O–C- und die C–Br-Bindung waren gestrichelt. Am Ende zeigten die H-Atome schräg zur Seite, auf der das Br⁻ davonflog: Das Gerüst ist umgeklappt.

Bei **SN1** ging mit tert-Butylbromid zuerst das Br⁻ weg. Die drei Methylgruppen stellten sich eben um das C⁺. Erst dann kam das Wasser-Molekül, verband sich mit dem C-Atom zum Oxonium-Ion und gab zuletzt ein H⁺ ab: tert-Butanol war fertig. Zum Vergleich hast du zwischen beiden Mechanismen gewechselt.`,
    zh: `3D 模型首先展示了溴甲烷 CH₃Br 和一个氢氧根离子 OH⁻。下方以列表形式写着**步骤**。你用**下一步 ▶**一步步往下走；橙色的全箭头表示电子对移向哪里。

<table><tr><th>步</th><th>SN2 · CH₃Br</th><th>SN1 · (CH₃)₃CBr</th></tr><tr><td>1</td><td>反应物</td><td>反应物</td></tr><tr><td>2</td><td>过渡态</td><td>碳正离子（慢）</td></tr><tr><td>3</td><td>产物</td><td>水分子进攻</td></tr><tr><td>4</td><td>–</td><td>氧鎓离子</td></tr><tr><td>5</td><td>–</td><td>产物</td></tr></table>

在 **SN2** 中，OH⁻ 正好从 Br 的对面靠近。一开始三个 H 原子斜向 OH⁻ 一侧，也就是背离 Br。在过渡态中它们位于同一平面，O–C 键和 C–Br 键画成虚线。最后 H 原子斜向 Br⁻ 飞走的那一侧：整个骨架翻转过去了。

在 **SN1** 中，叔丁基溴的 Br⁻ 先离开。三个甲基在 C⁺ 周围排成平面。这之后水分子才过来，与该碳原子结合成氧鎓离子，最后放出一个 H⁺：叔丁醇就生成了。为了比较，你还在两种机理之间来回切换过。`,
    en: `The 3D model first showed bromomethane CH₃Br and a hydroxide ion OH⁻. Below it the **Steps** were listed. With **Next ▶** you went through them one by one; the orange arrows with a full head show where an electron pair moves.

<table><tr><th>Step</th><th>SN2 · CH₃Br</th><th>SN1 · (CH₃)₃CBr</th></tr><tr><td>1</td><td>Starting materials</td><td>Starting materials</td></tr><tr><td>2</td><td>Transition state</td><td>Carbocation (slow)</td></tr><tr><td>3</td><td>Products</td><td>Water attacks</td></tr><tr><td>4</td><td>–</td><td>Oxonium ion</td></tr><tr><td>5</td><td>–</td><td>Product</td></tr></table>

In **SN2** the OH⁻ approached exactly opposite the Br. At first the three H atoms leaned towards the side of the OH⁻, that is, away from the Br. In the transition state they lay in one plane, and the O–C and C–Br bonds were dashed. At the end the H atoms leaned towards the side where the Br⁻ flew off: the framework had flipped over.

In **SN1** the Br⁻ of tert-butyl bromide left first. The three methyl groups arranged themselves flat around the C⁺. Only then did the water molecule come, join the C atom to give the oxonium ion, and finally give off an H⁺: tert-butanol was complete. To compare, you switched between the two mechanisms.`
  },
  why: {
    de: `**Wo greift das Teilchen an?** Brom ist [[elektronegativitaet|elektronegativer]] als Kohlenstoff. Es zieht das bindende [[elektronenpaar|Elektronenpaar]] zu sich, das C-Atom wird leicht positiv (δ+). Ein [[nukleophil|Nukleophil]] wie OH⁻ oder H₂O hat ein freies Elektronenpaar und kann daraus eine neue Bindung zu diesem C-Atom bilden. Gleichzeitig oder vorher nimmt das Br beide Elektronen der alten Bindung mit und geht als Br⁻.

**SN2: alles auf einmal.** Die Rückseite ist der günstigste Weg: Dort stört das große Br-Atom nicht, und dort kann das Elektronenpaar des OH⁻ in die C–Br-Bindung „hineinschieben“ und sie lockern. Im Übergangszustand ist das C-Atom mit fünf Partnern halb oder ganz verbunden. Dieser Zustand liegt auf dem Gipfel der Energie und ist kein Stoff, den man abfüllen könnte. Die drei H-Atome klappen um wie ein Regenschirm im Sturm: die Walden-Umkehr. Weil OH⁻ und CH₃Br im entscheidenden Moment zusammentreffen müssen, zählen beide Konzentrationen.

**SN1: erst gehen, dann kommen.** Beim tert-Butylbromid versperren drei Methylgruppen die Rückseite, SN2 ist praktisch nicht möglich. Dafür kann das Br⁻ allein gehen. Zurück bleibt ein Carbokation mit nur drei Bindungspartnern: Sie weichen einander so weit wie möglich aus und liegen in einer Ebene (Winkel 120° statt etwa 109,5°). Die Methylgruppen schieben etwas Elektronendichte zum C⁺, verteilen so die Ladung und machen das Kation stabiler. Ein Methyl-Kation CH₃⁺ hätte diese Hilfe nicht.

Das Ablösen des Br⁻ braucht viel [[aktivierungsenergie|Aktivierungsenergie]] und ist darum der langsame Schritt. Das Wasser reagiert danach sehr schnell. Ein Vergleich: An einer Kasse, an der das Bezahlen lange dauert und das Einpacken blitzschnell geht, bestimmt nur das Bezahlen, wie viele Kunden pro Stunde fertig werden. Ein zweiter Einpacker hilft nicht.

**Modell und Wirklichkeit:** Das Modell zeigt je ein Teilchen und eine glatte Bewegung. In der Wirklichkeit stoßen unzählige Teilchen im Lösungsmittel ungeordnet zusammen. Das Lösungsmittel hilft bei SN1 sehr, weil es die entstehenden Ionen umhüllt; im Bild fehlt es. Auch das abgegebene H⁺ schwirrt nicht allein umher, ein weiteres Wasser-Molekül nimmt es auf.`,
    zh: `**粒子进攻哪里？** 溴的[[elektronegativitaet|电负性]]比碳大。它把成键[[elektronenpaar|电子对]]拉向自己，使 C 原子带少量正电（δ+）。像 OH⁻ 或 H₂O 这样的[[nukleophil]]有孤对电子，可以用它与这个 C 原子形成新键。与此同时（或在这之前），Br 带走旧键的两个电子，以 Br⁻ 的形式离开。

**SN2：一气呵成。** 背面是最有利的路线：那里不受体积大的 Br 原子妨碍，而且 OH⁻ 的电子对可以从那里“顶进” C–Br 键，使它松动。在过渡态中，C 原子与五个原子或完全、或半成键地连接着。这个状态处在能量的最高点，并不是能装进瓶子的物质。三个 H 原子像大风中的雨伞一样翻过去：这就是瓦尔登翻转。由于 OH⁻ 和 CH₃Br 必须在关键时刻相遇，两者的浓度都有影响。

**SN1：先走后到。** 在叔丁基溴中，三个甲基挡住了背面，SN2 实际上不可能发生。但 Br⁻ 可以自己离开，留下只有三个成键原子团的碳正离子：它们尽量彼此远离，位于同一平面内（键角 120°，而不是约 109.5°）。甲基向 C⁺ 推送一些电子密度，使电荷分散，阳离子因而更稳定。甲基阳离子 CH₃⁺ 就得不到这种帮助。

Br⁻ 的离去需要很大的[[aktivierungsenergie]]，所以是慢步骤。之后水反应得很快。打个比方：收银台付款很慢、装袋飞快，那么每小时能结账多少顾客只由付款决定，多来一个装袋员也没有用。

**模型与现实：** 模型里每种只有一个粒子，运动很平滑。现实中无数粒子在溶剂里杂乱地碰撞。溶剂对 SN1 帮助很大，因为它把生成的离子包围起来，而图中没有画出溶剂。放出的 H⁺ 也不会单独乱飞，另一个水分子会接住它。`,
    en: `**Where does the particle attack?** Bromine is more [[elektronegativitaet|electronegative]] than carbon. It pulls the bonding [[elektronenpaar|electron pair]] towards itself, so the C atom becomes slightly positive (δ+). A [[nukleophil|nucleophile]] such as OH⁻ or H₂O has a lone pair and can use it to form a new bond to this C atom. At the same time, or before that, the Br takes both electrons of the old bond with it and leaves as Br⁻.

**SN2: all at once.** The back side is the most favourable route: the big Br atom is not in the way there, and from there the electron pair of OH⁻ can “push into” the C–Br bond and loosen it. In the transition state the C atom is joined, fully or half, to five partners. This state sits at the top of the energy hill and is not a substance you could put in a bottle. The three H atoms flip over like an umbrella in a storm: the Walden inversion. Because OH⁻ and CH₃Br have to meet at the decisive moment, both concentrations count.

**SN1: first leave, then arrive.** In tert-butyl bromide three methyl groups block the back side, so SN2 is practically impossible. But the Br⁻ can leave on its own. A carbocation with only three bonding partners is left: they keep as far apart as possible and lie in one plane (angle 120° instead of about 109.5°). The methyl groups push some electron density towards the C⁺, which spreads the charge and makes the cation more stable. A methyl cation CH₃⁺ would not get this help.

Losing the Br⁻ needs a lot of [[aktivierungsenergie|activation energy]], so it is the slow step. The water reacts very quickly afterwards. A comparison: at a checkout where paying takes long and packing is lightning fast, only the paying decides how many customers are served per hour. A second packer does not help.

**Model and reality:** the model shows one particle of each kind and a smooth motion. In reality countless particles collide at random in the solvent. The solvent helps SN1 a lot because it surrounds the ions that form; the picture leaves it out. The released H⁺ does not fly around alone either; another water molecule takes it up.`
  },
  formula: {
    intro: {
      de: 'Die Geschwindigkeit zeigt, wie viele Teilchen am langsamsten Schritt beteiligt sind. Die Gesetze gelten bei fester Temperatur und für den reinen Mechanismus.',
      zh: '反应速率能反映最慢的一步有几个粒子参与。下面的规律适用于温度不变、只按单一机理进行的情况。',
      en: 'The rate shows how many particles take part in the slowest step. The laws hold at a fixed temperature and for the pure mechanism.'
    },
    eq: { de: 'SN2: v = k · c(R–Br) · c(Nu)    SN1: v = k · c(R–Br)', zh: 'SN2: v = k · c(R–Br) · c(Nu)    SN1: v = k · c(R–Br)', en: 'SN2: v = k · c(R–Br) · c(Nu)    SN1: v = k · c(R–Br)' },
    read: {
      de: 'Bei SN2 ist v gleich k mal die Konzentration des Halogenalkans mal die Konzentration des Nukleophils; bei SN1 ist v gleich k mal die Konzentration des Halogenalkans.',
      zh: 'SN2 中，v 等于 k 乘以卤代烷浓度乘以亲核试剂浓度；SN1 中，v 等于 k 乘以卤代烷浓度。',
      en: 'For SN2, v equals k times the concentration of the halogenoalkane times the concentration of the nucleophile; for SN1, v equals k times the concentration of the halogenoalkane.'
    },
    symbols: [
      ['v', { de: '[[reaktionsgeschwindigkeit|Reaktionsgeschwindigkeit]] in mol/(L·s)', zh: '[[reaktionsgeschwindigkeit]]，单位 mol/(L·s)', en: '[[reaktionsgeschwindigkeit|rate of reaction]] in mol/(L·s)' }],
      ['k', { de: 'Geschwindigkeitskonstante (bei SN2 in L/(mol·s), bei SN1 in 1/s)', zh: '速率常数（SN2 单位 L/(mol·s)，SN1 单位 1/s）', en: 'rate constant (for SN2 in L/(mol·s), for SN1 in 1/s)' }],
      ['c(R–Br)', { de: 'Konzentration des Bromalkans in mol/L', zh: '溴代烷的浓度，单位 mol/L', en: 'concentration of the bromoalkane in mol/L' }],
      ['c(Nu)', { de: 'Konzentration des Nukleophils in mol/L', zh: '亲核试剂的浓度，单位 mol/L', en: 'concentration of the nucleophile in mol/L' }]
    ],
    example: {
      de: 'Du verdoppelst c(R–Br) und verdreifachst c(Nu). Bei SN2 gilt: v wird 2 · 3 = 6-mal so groß. Bei SN1 wird v nur 2-mal so groß, weil das Nukleophil im langsamen Schritt fehlt.',
      zh: '把 c(R–Br) 变为 2 倍、c(Nu) 变为 3 倍。SN2：v 变为 2 · 3 = 6 倍。SN1：v 只变为 2 倍，因为亲核试剂不参与慢步骤。',
      en: 'You double c(R–Br) and triple c(Nu). For SN2, v becomes 2 · 3 = 6 times as large. For SN1, v only becomes 2 times as large, because the nucleophile is absent from the slow step.'
    },
    deeper: {
      de: `**Stereochemie.** Ist das angegriffene C-Atom ein [[stereozentrum|Stereozentrum]], kehrt SN2 die räumliche Anordnung um. Bei SN1 ist das Kation eben, das Nukleophil kann von beiden Seiten kommen: Im Idealfall entsteht ein [[racemat|Racemat]]. In Wirklichkeit überwiegt oft leicht das umgekehrte Produkt, weil das Br⁻ kurz noch eine Seite abschirmt.

**Zwischen den Extremen.** Sekundäre Halogenalkane können auf beiden Wegen reagieren. Außerdem konkurriert die Eliminierung, bei der ein Alken entsteht.`,
      zh: `**立体化学。** 如果被进攻的 C 原子是[[stereozentrum]]，SN2 会使空间排列反转。SN1 中阳离子是平面的，亲核试剂可以从两侧进攻：理想情况下得到[[racemat]]。实际上构型反转的产物常常略多，因为 Br⁻ 在短时间内还挡着一侧。

**介于两者之间。** 仲卤代烷两条途径都可能走。此外还有生成烯烃的消除反应与之竞争。`,
      en: `**Stereochemistry.** If the attacked C atom is a [[stereozentrum|stereocentre]], SN2 inverts the arrangement in space. In SN1 the cation is flat and the nucleophile can come from either side: ideally a [[racemat|racemate]] forms. In reality the inverted product often slightly predominates, because the Br⁻ still shields one side for a moment.

**Between the extremes.** Secondary halogenoalkanes can react by both routes. Elimination, which gives an alkene, also competes.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Das OH⁻ setzt sich genau an den Platz, den das Br hatte.“', zh: '“OH⁻ 正好坐到 Br 原来的位置上。”', en: '“The OH⁻ takes exactly the place where the Br was.”' },
      fix: {
        de: 'Bei SN2 kommt das OH⁻ von der gegenüberliegenden Seite, und die anderen drei Partner klappen um. Darum ist das Produkt an einem Stereozentrum räumlich umgekehrt gebaut.',
        zh: '在 SN2 中，OH⁻ 从对面一侧进来，另外三个原子或基团随之翻转。所以在手性中心上，产物的空间结构是反转的。',
        en: 'In SN2 the OH⁻ comes from the opposite side and the other three partners flip over. That is why at a stereocentre the product is built the other way round in space.'
      }
    },
    {
      claim: { de: '„Die 1 in SN1 heißt: Die Reaktion hat nur einen Schritt.“', zh: '“SN1 里的 1 表示反应只有一步。”', en: '“The 1 in SN1 means the reaction has only one step.”' },
      fix: {
        de: 'Die Ziffer zählt die Teilchen im langsamsten Schritt. SN1 hat mehrere Schritte, aber nur ein Teilchen ist am langsamen beteiligt. SN2 läuft dagegen in einem Schritt ab, mit zwei Teilchen.',
        zh: '数字表示最慢一步里参与的粒子数。SN1 有好几步，只是慢步骤里只有一个粒子。SN2 反而是一步完成的，有两个粒子参与。',
        en: 'The digit counts the particles in the slowest step. SN1 has several steps, but only one particle takes part in the slow one. SN2, by contrast, happens in one step with two particles.'
      }
    },
    {
      claim: { de: '„Das Carbokation und der Übergangszustand sind dasselbe.“', zh: '“碳正离子和过渡态是一回事。”', en: '“The carbocation and the transition state are the same thing.”' },
      fix: {
        de: 'Der Übergangszustand ist ein Energiegipfel: Er zerfällt sofort. Das Carbokation ist eine Zwischenstufe: Es liegt in einer kleinen Energiemulde zwischen zwei Gipfeln und existiert für sehr kurze Zeit als eigenes Teilchen.',
        zh: '过渡态是能量的峰顶，立即分解。碳正离子是中间体：它处在两个能量峰之间的浅谷里，作为独立的粒子存在极短的时间。',
        en: 'A transition state is an energy peak: it falls apart at once. The carbocation is an intermediate: it sits in a small energy dip between two peaks and exists for a very short time as a particle of its own.'
      }
    },
    {
      claim: { de: '„Ein stärkeres oder häufigeres Nukleophil beschleunigt jede Substitution.“', zh: '“更强或更多的亲核试剂能加快任何取代反应。”', en: '“A stronger or more concentrated nucleophile speeds up every substitution.”' },
      fix: {
        de: 'Das stimmt für SN2. Bei SN1 wartet das Nukleophil auf das Carbokation und ändert die Geschwindigkeit praktisch nicht.',
        zh: '这对 SN2 成立。在 SN1 中亲核试剂只是在等碳正离子生成，几乎不改变反应速率。',
        en: 'That is true for SN2. In SN1 the nucleophile waits for the carbocation and hardly changes the rate.'
      }
    }
  ],
  life: {
    de: `In deinem Körper überträgt der Stoff S-Adenosylmethionin Methylgruppen nach dem SN2-Muster, zum Beispiel wenn aus Noradrenalin das Adrenalin entsteht. In der Medizin setzt man alkylierende Wirkstoffe gegen Krebs ein: Sie knüpfen Kohlenstoffgruppen (Alkylgruppen) an die DNA, an Stellen mit freien Elektronenpaaren. Im Labor baut man mit SN2 gezielt Ether auf (Williamson-Synthese).

Als Nächstes geht es um **Elektrophile Substitution am Aromaten**: Dort sucht das angreifende Teilchen Elektronen, statt sie mitzubringen.`,
    zh: `在你体内，S-腺苷甲硫氨酸按 SN2 方式传递甲基，例如去甲肾上腺素变为肾上腺素时。医学上用烷化剂类药物治疗癌症：它们把含碳基团（烷基）接到 DNA 上带孤对电子的位置。实验室里用 SN2 有目的地合成醚（威廉姆逊合成法）。

下一课是**芳香族亲电取代**：那里进攻的粒子不是带来电子，而是寻找电子。`,
    en: `In your body the compound S-adenosylmethionine transfers methyl groups in the SN2 manner, for example when noradrenaline is turned into adrenaline. In medicine, alkylating drugs are used against cancer: they attach carbon groups (alkyl groups) to DNA at places with lone pairs. In the lab, SN2 is used to build ethers on purpose (Williamson synthesis).

Next comes **Electrophilic aromatic substitution**: there the attacking particle looks for electrons instead of bringing them.`
  },
  quiz: [
    {
      q: {
        de: 'CH₃Br reagiert rein nach SN2 mit OH⁻. Bei gleicher Temperatur halbiert man nur c(OH⁻). Wie ändert sich die Anfangsgeschwindigkeit?',
        zh: 'CH₃Br 与 OH⁻ 只按 SN2 反应。温度不变，只把 c(OH⁻) 减半。初始速率如何变化？',
        en: 'CH₃Br reacts with OH⁻ purely by SN2. At the same temperature only c(OH⁻) is halved. How does the initial rate change?'
      },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie sinkt auf ein Viertel.', zh: '降为四分之一。', en: 'It drops to a quarter.' }
      ],
      answer: 0,
      explain: {
        de: 'v = k · c(CH₃Br) · c(OH⁻) ist proportional zu c(OH⁻).',
        zh: 'v = k · c(CH₃Br) · c(OH⁻)，与 c(OH⁻) 成正比。',
        en: 'v = k · c(CH₃Br) · c(OH⁻) is proportional to c(OH⁻).'
      }
    },
    {
      q: {
        de: 'Welches Bromalkan reagiert unter gleichen Bedingungen am schnellsten nach SN2 mit OH⁻?',
        zh: '在相同条件下，哪种溴代烷与 OH⁻ 按 SN2 反应最快？',
        en: 'Under the same conditions, which bromoalkane reacts fastest with OH⁻ by SN2?'
      },
      options: [
        { de: 'CH₃Br', zh: 'CH₃Br', en: 'CH₃Br' },
        { de: '(CH₃)₂CHBr', zh: '(CH₃)₂CHBr', en: '(CH₃)₂CHBr' },
        { de: '(CH₃)₃CBr', zh: '(CH₃)₃CBr', en: '(CH₃)₃CBr' }
      ],
      answer: 0,
      explain: {
        de: 'SN2 braucht eine freie Rückseite. Je mehr Methylgruppen am C-Atom sitzen, desto stärker ist sie versperrt.',
        zh: 'SN2 需要背面空着。碳原子上的甲基越多，背面就挡得越严。',
        en: 'SN2 needs a free back side. The more methyl groups sit on the C atom, the more it is blocked.'
      }
    },
    {
      q: {
        de: 'Warum ist (CH₃)₃C⁺ stabiler als CH₃⁺?',
        zh: '为什么 (CH₃)₃C⁺ 比 CH₃⁺ 稳定？',
        en: 'Why is (CH₃)₃C⁺ more stable than CH₃⁺?'
      },
      options: [
        { de: 'Die Methylgruppen schieben Elektronendichte zum positiven C-Atom.', zh: '甲基向带正电的 C 原子推送电子密度。', en: 'The methyl groups push electron density towards the positive C atom.' },
        { de: 'Das C⁺ hat vier Bindungen.', zh: 'C⁺ 有四个键。', en: 'The C⁺ has four bonds.' },
        { de: 'Das Kation ist tetraedrisch gebaut.', zh: '该阳离子是四面体结构。', en: 'The cation is tetrahedral.' }
      ],
      answer: 0,
      explain: {
        de: 'Dadurch verteilt sich die positive Ladung. Das C⁺ hat nur drei Bindungspartner und ist eben gebaut.',
        zh: '这样正电荷得到分散。C⁺ 只与三个基团相连，结构是平面的。',
        en: 'This spreads out the positive charge. The C⁺ has only three bonding partners and is flat.'
      }
    }
  ],
  ledger: [
    { v: 120, calc: () => 360 / 3, note: 'bond angle in the flat carbocation (sim flatDirs: 0/120/240°)' },
    { v: 109.5, calc: () => Math.acos(-1 / 3) * 180 / Math.PI, note: 'tetrahedral angle (sim umb)' },
    { v: 6, calc: () => 2 * 3, note: 'SN2 rate factor for c(R–Br) ×2, c(Nu) ×3' }
  ]
});
