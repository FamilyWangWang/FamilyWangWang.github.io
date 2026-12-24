/* C-D06 · Wissen: Kohlenhydrate: Glucose / 碳水化合物：葡萄糖 / Carbohydrates: glucose */
Lab.deep({
  id: 'C-D06',
  lead: {
    de: '**Glucose** (Traubenzucker, C₆H₁₂O₆) hat als offene Kette eine [[aldehyd|Aldehydgruppe]] und fünf OH-Gruppen. In Wasser liegt sie aber fast immer als Sechsring vor, und den gibt es in zwei Formen: α und β. Diese kleine Einzelheit entscheidet, ob aus Glucose Nahrung wie Stärke oder Baumaterial wie Cellulose wird.',
    zh: '**葡萄糖**（C₆H₁₂O₆）的开链形式带有一个[[aldehyd|醛基]]和五个 OH 基团。但在水中它几乎总是以六元环的形式存在，而且这种环有两种：α 和 β。正是这个小细节决定了葡萄糖变成淀粉这样的食物，还是纤维素这样的结构材料。',
    en: '**Glucose** (grape sugar, C₆H₁₂O₆) has an [[aldehyd|aldehyde group]] and five OH groups as an open chain. In water, however, it is almost always a six-membered ring, and there are two forms of it: α and β. This small detail decides whether glucose becomes food such as starch or building material such as cellulose.'
  },
  seen: {
    de: `Zuerst sahst du die **offene Kette**. Die Fischer-Projektion zeigt oben **CHO**, darunter vier C-Atome mit je einer OH-Gruppe (rechts, links, rechts, rechts) und unten CH₂OH. Im 3D-Modell ist das C1-Atom gelb markiert, Beschriftungen zeigen die **Aldehydgruppe** und die Gruppe O5–H.

Dann hast du auf **Ring schließen** gedrückt. Die OH-Gruppe am C5 bindet an das C1-Atom, und aus der Doppelbindung C=O wird eine neue OH-Gruppe am C1. Es entsteht ein Ring aus fünf C-Atomen und einem O-Atom (**Ring-O**) in der Sesselform. Die Formel darunter wechselt zur Haworth-Projektion.

Danach hast du unter **Form am C1-Atom** zwischen α und β gewechselt. Nur die Stellung am C1 ändert sich: Bei α steht die OH-Gruppe axial (nach unten), bei β äquatorial (zur Seite), in der Haworth-Formel also oben. Alles andere bleibt gleich.

Zum Schluss zeigte der Balken das Gleichgewicht in Wasser. Du konntest den Ring mit **Ring öffnen** aufbrechen, die andere Form wählen und ihn wieder schließen.

<table><tr><th>Form</th><th>OH am C1</th><th>Anteil in Wasser (25 °C)</th></tr><tr><td>α-D-Glucose (Ring)</td><td>axial</td><td>36 %</td></tr><tr><td>β-D-Glucose (Ring)</td><td>äquatorial</td><td>64 %</td></tr><tr><td>offene Kette</td><td>keine, dort sitzt CHO</td><td>unter 0,1 %</td></tr></table>`,
    zh: `你首先看到的是**开链形式**。费歇尔投影式最上面是 **CHO**，下面是四个各带一个 OH 基团的碳原子（依次在右、左、右、右），最下面是 CH₂OH。在 3D 模型里，C1 原子用黄色标出，文字标签指出**醛基**和 O5–H 基团。

然后你按下了**成环**。C5 上的 OH 基团与 C1 原子成键，C=O 双键变成 C1 上一个新的 OH 基团。生成了一个由五个碳原子和一个氧原子（**环上的 O**）组成的环，呈椅式构象。下面的结构式换成了哈沃斯投影式。

接着你在 **C1 原子上的构型** 处切换 α 和 β。只有 C1 上的位置改变：α 型的 OH 位于直立键（朝下），β 型位于平伏键（朝外侧），在哈沃斯式中就是朝上。其余部分完全不变。

最后，横条显示了在水中的平衡。你可以用**开环**打开环，选择另一种构型，再让它闭合。

<table><tr><th>形式</th><th>C1 上的 OH</th><th>在水中的比例（25 °C）</th></tr><tr><td>α-D-葡萄糖（环）</td><td>直立键</td><td>36 %</td></tr><tr><td>β-D-葡萄糖（环）</td><td>平伏键</td><td>64 %</td></tr><tr><td>开链形式</td><td>没有，该处是 CHO</td><td>不到 0.1 %</td></tr></table>`,
    en: `First you saw the **open chain**. The Fischer projection shows **CHO** at the top, below it four C atoms with one OH group each (right, left, right, right) and CH₂OH at the bottom. In the 3D model the C1 atom is marked yellow, and labels show the **aldehyde group** and the group O5–H.

Then you pressed **Close the ring**. The OH group at C5 bonds to the C1 atom, and the double bond C=O turns into a new OH group at C1. A ring of five C atoms and one O atom (**ring O**) forms, in the chair shape. The formula below changes to the Haworth projection.

Next you switched between α and β under **Form at C1**. Only the position at C1 changes: in α the OH group is axial (down), in β equatorial (sideways), which means up in the Haworth formula. Everything else stays the same.

Finally the bar showed the equilibrium in water. You could break the ring with **Open the ring**, choose the other form and close it again.

<table><tr><th>Form</th><th>OH at C1</th><th>share in water (25 °C)</th></tr><tr><td>α-D-glucose (ring)</td><td>axial</td><td>36 %</td></tr><tr><td>β-D-glucose (ring)</td><td>equatorial</td><td>64 %</td></tr><tr><td>open chain</td><td>none, CHO sits there</td><td>less than 0.1 %</td></tr></table>`
  },
  why: {
    de: `**Warum schließt sich die Kette?** In der Gruppe C=O zieht das O-Atom die Bindungselektronen zu sich. Das C1-Atom ist deshalb leicht positiv geladen. Das O-Atom der OH-Gruppe am C5 hat freie Elektronenpaare und kann dort angreifen. Weil die Kette biegsam ist, kommt es seinem eigenen C1 sehr nahe. Aus Alkohol und Aldehyd entsteht so ein [[halbacetal|Halbacetal]]. Stell dir ein Armband vor, dessen Verschluss am anderen Ende einhakt: Aus der Kette wird ein Ring, und man kann ihn auch wieder öffnen.

**Warum ein Sechsring?** In einem Sechsring können die Bindungswinkel nahe beim Tetraederwinkel bleiben. Er ist fast spannungsfrei, wenn er wie Cyclohexan die Sesselform annimmt. An jedem C-Atom des Rings zeigt dann eine Bindung **axial** (senkrecht nach oben oder unten) und eine **äquatorial** (nach außen). Große Gruppen haben außen mehr Platz.

**Warum zwei Formen?** Die Aldehydgruppe ist eben. Der Angriff kann von der einen oder von der anderen Seite erfolgen. Dabei wird C1 zu einem neuen [[stereozentrum|Stereozentrum]]: Es trägt vier verschiedene Nachbarn. α- und β-Glucose unterscheiden sich nur an diesem Atom. Solche Formen heißen **Anomere**. Sie sind keine Spiegelbilder voneinander, sondern [[diastereomer|Diastereomere]], und haben deshalb verschiedene Eigenschaften, zum Beispiel verschiedene Schmelzpunkte.

**Warum überwiegt β?** In der β-Form stehen CH₂OH und alle vier OH-Gruppen äquatorial. In der α-Form steht eine OH-Gruppe axial und kommt anderen axialen Atomen näher. Der Unterschied ist klein, deshalb bleibt α mit gut einem Drittel häufig.

**Warum wandelt sich die eine Form in die andere um?** Die Ringbildung ist umkehrbar. Ein Ring öffnet sich, die Kette dreht sich um ihre Einfachbindungen, und der Ring schließt sich neu, vielleicht auf der anderen Seite. Im Gleichgewicht geschieht das weiter, aber von jeder Form entstehen in gleicher Zeit genauso viele Moleküle neu, wie verschwinden.

**Warum ist das für Stärke und Cellulose wichtig?** Wird ein Ring über die OH-Gruppe am C1 mit einem zweiten Ring verbunden, ist die Form festgelegt: Der Ring kann sich am C1 nicht mehr öffnen. Aus α-Glucose entstehen gewundene Ketten (Stärke), aus β-Glucose gestreckte Ketten, die sich durch [[wasserstoffbruecke|Wasserstoffbrücken]] zu Fasern bündeln (Cellulose). Enzyme passen nur zu bestimmten Formen. Deshalb spalten unsere Enzyme Stärke, aber nicht Cellulose.`,
    zh: `**链为什么会闭合？** 在 C=O 基团中，氧原子把成键电子拉向自己，因此 C1 原子带少量正电。C5 上 OH 基团的氧原子有孤对电子，可以进攻这里。链是柔性的，所以它能非常靠近自己的 C1。醇和醛就这样生成了[[halbacetal|半缩醛]]。想象一条手链，搭扣扣到另一端：链变成了环，也可以再打开。

**为什么是六元环？** 在六元环中，键角可以保持接近四面体角。当它像环己烷一样呈椅式时，几乎没有张力。环上每个碳原子都有一个键是**直立键**（垂直向上或向下），一个是**平伏键**（朝外）。大基团在外侧空间更宽裕。

**为什么有两种形式？** 醛基是平面的，进攻可以来自一侧或另一侧。这样 C1 成为一个新的[[stereozentrum|手性中心]]：它连着四个不同的基团。α-葡萄糖和 β-葡萄糖只在这个原子上不同，这样的形式叫作**异头物**。它们不是互为镜像，而是[[diastereomer|非对映异构体]]，因此性质不同，例如熔点不同。

**为什么 β 型占多数？** 在 β 型中，CH₂OH 和四个 OH 基团全部位于平伏键。在 α 型中，有一个 OH 基团位于直立键，离其他直立键上的原子更近。差别很小，所以 α 型仍然占到三分之一多。

**一种形式为什么能变成另一种？** 成环反应是可逆的。环打开，链绕单键转动，环再重新闭合，也许从另一侧闭合。达到平衡后这个过程仍在继续，但在相同时间内，每一种形式新生成的分子数都与消失的一样多。

**这对淀粉和纤维素为什么重要？** 当一个环通过 C1 上的 OH 基团与另一个环相连后，构型就固定了：环不能再在 C1 处打开。α-葡萄糖形成盘绕的链（淀粉），β-葡萄糖形成伸展的链，并通过[[wasserstoffbruecke|氢键]]结合成纤维束（纤维素）。酶只适配特定的形状，所以我们的酶能分解淀粉，却不能分解纤维素。`,
    en: `**Why does the chain close?** In the C=O group the O atom pulls the bonding electrons towards itself. The C1 atom is therefore slightly positive. The O atom of the OH group at C5 has lone pairs and can attack there. Because the chain is flexible, it comes very close to its own C1. An alcohol and an aldehyde thus form a [[halbacetal|hemiacetal]]. Picture a bracelet whose clasp hooks into the other end: the chain becomes a ring, and you can open it again.

**Why a six-membered ring?** In a six-membered ring the bond angles can stay close to the tetrahedral angle. It is almost free of strain when it takes the chair shape like cyclohexane. On each C atom of the ring one bond then points **axially** (straight up or down) and one **equatorially** (outwards). Large groups have more room on the outside.

**Why two forms?** The aldehyde group is flat. The attack can come from one side or from the other. C1 thereby becomes a new [[stereozentrum|stereocentre]]: it has four different neighbours. α- and β-glucose differ only at this atom. Such forms are called **anomers**. They are not mirror images of each other but [[diastereomer|diastereomers]], so they have different properties, for example different melting points.

**Why does β predominate?** In the β form CH₂OH and all four OH groups are equatorial. In the α form one OH group is axial and comes closer to other axial atoms. The difference is small, so α is still common with over one third.

**Why does one form turn into the other?** Ring closure is reversible. A ring opens, the chain turns about its single bonds, and the ring closes again, perhaps from the other side. At equilibrium this goes on, but in the same time, for each form, just as many molecules are newly formed as disappear.

**Why does this matter for starch and cellulose?** Once a ring is joined to a second ring through the OH group at C1, the form is fixed: the ring can no longer open at C1. α-glucose gives coiled chains (starch), β-glucose gives stretched chains that bundle into fibres through [[wasserstoffbruecke|hydrogen bonds]] (cellulose). Enzymes fit only certain shapes. That is why our enzymes split starch but not cellulose.`
  },
  formula: {
    intro: {
      de: 'Aus den Anteilen lässt sich die Gleichgewichtskonstante für die Umwandlung α ⇌ β berechnen. Die offene Kette ist nur eine Zwischenstation und kommt darin nicht vor. Die Werte gelten für D-Glucose in Wasser bei 25 °C.',
      zh: '由两种形式的比例可以算出 α ⇌ β 转化的平衡常数。开链形式只是中间站，不出现在式中。数值适用于 25 °C 水溶液中的 D-葡萄糖。',
      en: 'From the shares you can calculate the equilibrium constant for the change α ⇌ β. The open chain is only a stopover and does not appear in it. The values hold for D-glucose in water at 25 °C.'
    },
    eq: 'K = c(β) / c(α)',
    read: {
      de: 'K gleich Konzentration der β-Glucose durch Konzentration der α-Glucose.',
      zh: 'K 等于 β-葡萄糖的浓度除以 α-葡萄糖的浓度。',
      en: 'K equals the concentration of β-glucose divided by the concentration of α-glucose.'
    },
    symbols: [
      ['K', { de: 'Gleichgewichtskonstante, ohne Einheit', zh: '平衡常数，无单位', en: 'equilibrium constant, no unit' }],
      ['c(β)', { de: 'Konzentration der β-Glucose im Gleichgewicht, in mol/L', zh: '平衡时 β-葡萄糖的浓度，单位 mol/L', en: 'concentration of β-glucose at equilibrium, in mol/L' }],
      ['c(α)', { de: 'Konzentration der α-Glucose im Gleichgewicht, in mol/L', zh: '平衡时 α-葡萄糖的浓度，单位 mol/L', en: 'concentration of α-glucose at equilibrium, in mol/L' }]
    ],
    example: {
      de: `Beide Formen sind im selben Volumen gelöst, also darf man die Anteile einsetzen:

K = 64 % / 36 % ≈ **1,8**

Auf 100 α-Moleküle kommen etwa 178 β-Moleküle.`,
      zh: `两种形式溶在同一体积中，所以可以直接代入比例：

K = 64 % / 36 % ≈ **1.8**

也就是说，每 100 个 α 分子对应约 178 个 β 分子。`,
      en: `Both forms are dissolved in the same volume, so you may insert the shares:

K = 64 % / 36 % ≈ **1.8**

So for every 100 α molecules there are about 178 β molecules.`
    },
    deeper: {
      de: 'Die Mutarotation kann man mit polarisiertem Licht verfolgen. Frisch gelöste α-Glucose hat den spezifischen Drehwert +112°, β-Glucose +19°. Die Mischung aus 36 % und 64 % ergibt 0,36 · 112° + 0,64 · 19° ≈ +52°. Gemessen werden im Gleichgewicht rund +53°; die kleine Abweichung kommt vom Runden. Der Energieunterschied ist gering: ΔG = −R · T · ln K ≈ −1,4 kJ/mol. Außerdem gibt es den „anomeren Effekt“: Er begünstigt die axiale Stellung am C1 etwas und ist ein Grund, warum der α-Anteil so groß bleibt.',
      zh: '变旋现象可以用偏振光来跟踪。刚溶解的 α-葡萄糖比旋光度为 +112°，β-葡萄糖为 +19°。36 % 与 64 % 的混合物给出 0.36 × 112° + 0.64 × 19° ≈ +52°。平衡时实测约 +53°，微小偏差来自四舍五入。能量差很小：ΔG = −R · T · ln K ≈ −1.4 kJ/mol。此外还有“异头效应”：它使 C1 上的直立键位置略为有利，这是 α 型比例仍然较大的原因之一。',
      en: 'Mutarotation can be followed with polarised light. Freshly dissolved α-glucose has the specific rotation +112°, β-glucose +19°. A mixture of 36 % and 64 % gives 0.36 · 112° + 0.64 · 19° ≈ +52°. About +53° is measured at equilibrium; the small difference comes from rounding. The energy difference is small: ΔG = −R · T · ln K ≈ −1.4 kJ/mol. There is also the "anomeric effect": it slightly favours the axial position at C1 and is one reason why the α share stays so large.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Glucose ist eine gerade Kette, so wie in der Fischer-Projektion.“', zh: '“葡萄糖就像费歇尔投影式那样是一条直链。”', en: '"Glucose is a straight chain, as in the Fischer projection."' },
      fix: {
        de: 'Die Fischer-Projektion ist eine Zeichenregel, keine Form im Raum. Die echte Kette ist gewinkelt und beweglich, und in Wasser liegt weniger als 0,1 % überhaupt offen vor. Fast alle Moleküle sind Ringe.',
        zh: '费歇尔投影式是一种画法规则，不是空间形状。真实的链是弯折而灵活的，而且在水中只有不到 0.1 % 处于开链状态。几乎所有分子都是环。',
        en: 'The Fischer projection is a drawing convention, not a shape in space. The real chain is zigzagged and mobile, and in water less than 0.1 % is open at all. Almost all molecules are rings.'
      }
    },
    {
      claim: { de: '„α- und β-Glucose sind zwei verschiedene Zucker, die sich nie ineinander umwandeln.“', zh: '“α-葡萄糖和 β-葡萄糖是两种不同的糖，永远不会互相转化。”', en: '"α- and β-glucose are two different sugars that never turn into each other."' },
      fix: {
        de: 'In Wasser wandeln sie sich über die offene Kette ständig ineinander um. Löst du reine α-Glucose, stellt sich dasselbe Gleichgewicht ein wie bei reiner β-Glucose. Fest (als Kristall) bleibt dagegen jede Form erhalten.',
        zh: '在水中，它们经过开链形式不断互相转化。溶解纯 α-葡萄糖，最终达到的平衡与溶解纯 β-葡萄糖完全相同。而在固态晶体中，每种形式都保持不变。',
        en: 'In water they keep turning into each other via the open chain. Dissolve pure α-glucose and you reach the same equilibrium as with pure β-glucose. As solid crystals, however, each form stays as it is.'
      }
    },
    {
      claim: { de: '„Bei β-Glucose zeigt die OH-Gruppe am C1 nach oben, also ist sie axial.“', zh: '“β-葡萄糖中 C1 上的 OH 朝上，所以它是直立键。”', en: '"In β-glucose the OH group at C1 points up, so it is axial."' },
      fix: {
        de: '„Oben“ in der Haworth-Formel heißt nur: auf der Seite der CH₂OH-Gruppe. Im Sessel zeigt diese OH-Gruppe nach außen, sie ist äquatorial. Axial nach unten steht sie in der α-Glucose.',
        zh: '哈沃斯式中的“朝上”只表示与 CH₂OH 基团在同一侧。在椅式构象中，这个 OH 基团伸向外侧，是平伏键。朝下的直立键出现在 α-葡萄糖中。',
        en: '"Up" in the Haworth formula only means: on the side of the CH₂OH group. In the chair this OH group points outwards; it is equatorial. The axial, downward one is in α-glucose.'
      }
    },
    {
      claim: { de: '„Stärke und Cellulose bestehen aus verschiedenen Zuckern.“', zh: '“淀粉和纤维素由不同的糖组成。”', en: '"Starch and cellulose are made of different sugars."' },
      fix: {
        de: 'Beide bestehen aus Glucose. Stärke ist aus α-Glucose aufgebaut, Cellulose aus β-Glucose. Die andere Stellung am C1 führt zu anderen Kettenformen und damit zu ganz anderen Eigenschaften.',
        zh: '两者都由葡萄糖组成。淀粉由 α-葡萄糖构成，纤维素由 β-葡萄糖构成。C1 上不同的构型导致链的形状不同，性质因此大不相同。',
        en: 'Both consist of glucose. Starch is built from α-glucose, cellulose from β-glucose. The different position at C1 gives different chain shapes and so very different properties.'
      }
    }
  ],
  life: {
    de: `**Im Blut:** Glucose ist der „Blutzucker“ und ein wichtiger Brennstoff für die Zellen, besonders für das Gehirn. Viele Blutzuckermessstreifen nutzen ein Enzym. Das Enzym Glucoseoxidase zum Beispiel reagiert praktisch nur mit β-D-Glucose; durch die Mutarotation wird β ständig nachgebildet.

**Beim Essen:** Kaust du lange auf Brot, schmeckt es leicht süß. Ein Enzym im Speichel spaltet Stärke in kleinere Zucker. Die Cellulose in Gemüse können unsere Enzyme dagegen nicht spalten; sie ist ein Ballaststoff.

**Kleidung und Papier:** Baumwolle besteht fast nur aus Cellulose, Papier zum großen Teil. Eine Jeans aus Baumwolle besteht also größtenteils aus Glucosebausteinen.

Im nächsten Thema, **Fette und Öle**, lernst du eine weitere große Gruppe von Nährstoffen kennen.`,
    zh: `**血液里：** 葡萄糖就是“血糖”，是细胞、尤其是大脑的重要燃料。许多血糖试纸利用酶。例如葡萄糖氧化酶几乎只与 β-D-葡萄糖反应；通过变旋现象，β 型会不断得到补充。

**吃饭时：** 面包嚼久了会有点甜。唾液中的一种酶把淀粉分解成较小的糖。蔬菜中的纤维素则无法被我们的酶分解，它是膳食纤维。

**衣服和纸张：** 棉花几乎全是纤维素，纸张大部分也是。也就是说，一条棉质牛仔裤大部分是由葡萄糖单元构成的。

在下一个主题**油脂**中，你将认识另一大类营养物质。`,
    en: `**In the blood:** glucose is the "blood sugar" and an important fuel for cells, especially for the brain. Many blood glucose test strips use an enzyme. The enzyme glucose oxidase, for example, reacts practically only with β-D-glucose; mutarotation keeps re-forming β.

**When eating:** if you chew bread for a long time it tastes slightly sweet. An enzyme in saliva splits starch into smaller sugars. The cellulose in vegetables, by contrast, our enzymes cannot split; it is dietary fibre.

**Clothes and paper:** cotton is almost pure cellulose, paper largely so. Cotton jeans therefore consist largely of glucose building blocks.

In the next topic, **Fats and oils**, you get to know another large group of nutrients.`
  },
  quiz: [
    {
      q: { de: 'Aus welchen Atomen besteht der Ring der Glucose, wenn er sich wie im Versuch zwischen C5 und C1 schließt?', zh: '葡萄糖像实验中那样在 C5 和 C1 之间成环时，环由哪些原子组成？', en: 'Which atoms make up the glucose ring when it closes between C5 and C1 as in the experiment?' },
      options: [
        { de: '5 C-Atome und 1 O-Atom', zh: '5 个碳原子和 1 个氧原子', en: '5 C atoms and 1 O atom' },
        { de: '6 C-Atome', zh: '6 个碳原子', en: '6 C atoms' },
        { de: '4 C-Atome und 1 O-Atom', zh: '4 个碳原子和 1 个氧原子', en: '4 C atoms and 1 O atom' }
      ],
      answer: 0,
      explain: { de: 'Im Ring liegen C1 bis C5 und das O-Atom vom C5. C6 gehört zur CH₂OH-Gruppe und hängt außen.', zh: '环中是 C1 到 C5 以及原来 C5 上的氧原子。C6 属于 CH₂OH 基团，在环外。', en: 'The ring contains C1 to C5 and the O atom from C5. C6 belongs to the CH₂OH group and hangs outside.' }
    },
    {
      q: { de: 'Du löst reine kristalline β-D-Glucose in Wasser und wartest bei 25 °C, bis das Gleichgewicht erreicht ist. Was liegt dann vor?', zh: '把纯的结晶 β-D-葡萄糖溶于水，在 25 °C 下等到平衡。此时的组成是什么？', en: 'You dissolve pure crystalline β-D-glucose in water and wait at 25 °C until equilibrium. What is present then?' },
      options: [
        { de: 'etwa 64 % β, 36 % α und eine winzige Menge offene Kette', zh: '约 64 % β 型、36 % α 型和极少量开链形式', en: 'about 64 % β, 36 % α and a tiny amount of open chain' },
        { de: 'weiterhin 100 % β', zh: '仍然是 100 % β 型', en: 'still 100 % β' },
        { de: 'je 50 % α und β', zh: 'α 型和 β 型各 50 %', en: '50 % α and 50 % β' }
      ],
      answer: 0,
      explain: { de: 'Das Gleichgewicht hängt nicht davon ab, mit welcher Form man startet. Die Anteile sind nicht gleich, weil die β-Form etwas stabiler ist.', zh: '平衡组成与起始形式无关。两种形式比例不相等，因为 β 型稍稳定。', en: 'The equilibrium does not depend on which form you start with. The shares are not equal because the β form is a little more stable.' }
    },
    {
      q: { de: 'Wie sind α-D-Glucose und β-D-Glucose miteinander verwandt?', zh: 'α-D-葡萄糖和 β-D-葡萄糖是什么关系？', en: 'How are α-D-glucose and β-D-glucose related?' },
      options: [
        { de: 'Sie sind Diastereomere, die sich nur am C1 unterscheiden.', zh: '它们是仅在 C1 上不同的非对映异构体。', en: 'They are diastereomers that differ only at C1.' },
        { de: 'Sie sind Spiegelbilder (Enantiomere).', zh: '它们互为镜像（对映异构体）。', en: 'They are mirror images (enantiomers).' },
        { de: 'Sie sind dasselbe Molekül in zwei Konformationen.', zh: '它们是同一分子的两种构象。', en: 'They are the same molecule in two conformations.' }
      ],
      answer: 0,
      explain: { de: 'Nur die Anordnung am C1 ist verschieden, alle anderen Stereozentren sind gleich; also keine Spiegelbilder. Drehen um Einfachbindungen macht aus α kein β, dafür muss die Bindung zum Ring-O geöffnet werden.', zh: '只有 C1 上的排列不同，其他手性中心都相同，所以不是镜像。仅靠单键旋转不能把 α 变成 β，必须先断开与环上氧的键。', en: 'Only the arrangement at C1 differs and all other stereocentres are the same, so they are not mirror images. Turning about single bonds cannot make α into β; the bond to the ring O has to open.' }
    }
  ],
  ledger: [
    { v: 36, calc: () => 36, note: 'share α (SHARE.a in sim)' },
    { v: 64, calc: () => 64, note: 'share β (SHARE.b in sim)' },
    { v: 0.1, calc: () => 0.1, note: 'open chain upper bound (sim)' },
    { v: 1.8, calc: () => 64 / 36, note: 'K = β/α' },
    { v: 178, calc: () => Math.round(100 * 64 / 36), note: 'β per 100 α' },
    { v: 112, calc: () => 112, note: 'literature specific rotation α' },
    { v: 19, calc: () => 19, note: 'literature specific rotation β' },
    { v: 52, calc: () => 0.36 * 112 + 0.64 * 19, approx: true, note: 'mixture rotation' },
    { v: 53, calc: () => 52.7, approx: true, note: 'measured equilibrium rotation' },
    { v: 1.4, calc: () => 8.314 * 298 * Math.log(64 / 36) / 1000, approx: true, note: '|ΔG| in kJ/mol' }
  ]
});
