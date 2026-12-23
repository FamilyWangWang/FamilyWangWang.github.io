/* B-C03 · Wissen: Die räumliche Gestalt von Molekülen / 分子的空间构型 / The shape of molecules */
Lab.deep({
  id: 'B-C03',
  lead: {
    de: 'Moleküle sind räumliche Gebilde. Die Elektronenpaare um ein [[zentralatom]] stoßen sich ab und ordnen sich so an, dass sie möglichst weit voneinander entfernt sind. Wer diese Paare zählt, kann die Gestalt eines Moleküls vorhersagen – das ist das [[epa_modell]] (kurz: EPA-Modell).',
    zh: '分子是立体的。[[zentralatom]]周围的电子对互相排斥，并排布成彼此尽可能远离的样子。只要数清这些电子对，就能预测分子的形状——这就是[[epa_modell]]。',
    en: 'Molecules are three-dimensional. The electron pairs around a [[zentralatom]] repel each other and arrange themselves as far apart as possible. If you count these pairs, you can predict the shape of a molecule – this is the [[epa_modell]].'
  },
  seen: {
    de: `Begonnen hast du mit **Methan**, CH₄. Unten stand die [[lewis_formel|Valenzstrichformel]]: ein flaches Kreuz, in dem benachbarte Striche einen rechten Winkel bilden. Oben schwebte dasselbe Molekül als räumliches Modell: ein dunkles C-Atom in der Mitte, vier helle H-Atome außen herum.

Du hast **Bindungswinkel zeigen** eingeschaltet und das Molekül gedreht. Ein gelber Bogen erschien mit der Angabe **109,5°**. Schaust du genau von oben, sitzt ein H-Atom über dem C-Atom, und die drei anderen stehen wie ein dreizackiger Stern da, scheinbar unter 120°. Das ist nur die Ansicht von oben, so wie ein Schatten. Im Raum beträgt jeder [[bindungswinkel]] H–C–H 109,5°.

Dann kamen **Ammoniak**, NH₃, und **Wasser**, H₂O, dazu. Mit **freie Elektronenpaare zeigen** wurden blasse Wolken sichtbar: eine am N-Atom, zwei am O-Atom. Zum Schluss hast du **Kohlenstoffdioxid**, CO₂, gewählt: Hier liegen die drei Atome auf einer Geraden.

Die Anzeige unter dem Modell hat die Paare für dich gezählt. Zusammen mit den Winkeln ergibt sich:

<table><tr><th>Molekül</th><th>bindend / frei am Zentralatom</th><th>Richtungen</th><th>Winkel</th><th>Gestalt</th></tr><tr><td>CH₄</td><td>4 / 0</td><td>4</td><td>109,5°</td><td>Tetraeder</td></tr><tr><td>NH₃</td><td>3 / 1</td><td>4</td><td>107°</td><td>trigonale Pyramide</td></tr><tr><td>H₂O</td><td>2 / 2</td><td>4</td><td>104,5°</td><td>gewinkelt</td></tr><tr><td>CO₂</td><td>zwei Doppelbindungen / 0</td><td>2</td><td>180°</td><td>linear</td></tr></table>`,
    zh: `你从**甲烷** CH₄ 开始。下面画的是[[lewis_formel]]：一个平的十字，相邻的短线成直角。上面悬浮着同一个分子的立体模型：中间是深色的 C 原子，周围是四个浅色的 H 原子。

你打开了**显示键角**并转动分子。一条黄色的弧线出现，标着 **109.5°**。如果正对着从上往下看，一个 H 原子正好在 C 原子上方，另外三个像一颗三角星，看起来互成 120°。这只是俯视图，就像影子一样。在空间里，每个 H–C–H [[bindungswinkel]]都是 109.5°。

接着加入了**氨** NH₃ 和**水** H₂O。打开**显示孤电子对**后，出现了淡淡的云团：N 原子上一个，O 原子上两个。最后你选了**二氧化碳** CO₂：它的三个原子排在一条直线上。

模型下面的文字替你数好了电子对。再加上键角，就得到：

<table><tr><th>分子</th><th>中心原子上 成键 / 孤电子对</th><th>方向数</th><th>键角</th><th>构型</th></tr><tr><td>CH₄</td><td>4 / 0</td><td>4</td><td>109.5°</td><td>正四面体形</td></tr><tr><td>NH₃</td><td>3 / 1</td><td>4</td><td>107°</td><td>三角锥形</td></tr><tr><td>H₂O</td><td>2 / 2</td><td>4</td><td>104.5°</td><td>V 形</td></tr><tr><td>CO₂</td><td>两个双键 / 0</td><td>2</td><td>180°</td><td>直线形</td></tr></table>`,
    en: `You started with **methane**, CH₄. Below was the [[lewis_formel|Lewis structure]]: a flat cross in which neighbouring dashes form a right angle. Above floated the same molecule as a model in space: a dark C atom in the middle, four light H atoms around it.

You switched on **show bond angle** and turned the molecule. A yellow arc appeared, labelled **109.5°**. If you look straight from above, one H atom sits over the C atom, and the other three look like a three-pointed star, apparently at 120°. That is only the view from above, like a shadow. In space every [[bindungswinkel]] H–C–H is 109.5°.

Then **ammonia**, NH₃, and **water**, H₂O, joined in. With **show lone pairs** pale clouds appeared: one on the N atom, two on the O atom. Finally you chose **carbon dioxide**, CO₂: here the three atoms lie on a straight line.

The text under the model counted the pairs for you. Together with the angles this gives:

<table><tr><th>molecule</th><th>bonding / lone on central atom</th><th>directions</th><th>angle</th><th>shape</th></tr><tr><td>CH₄</td><td>4 / 0</td><td>4</td><td>109.5°</td><td>tetrahedral</td></tr><tr><td>NH₃</td><td>3 / 1</td><td>4</td><td>107°</td><td>trigonal pyramid</td></tr><tr><td>H₂O</td><td>2 / 2</td><td>4</td><td>104.5°</td><td>bent</td></tr><tr><td>CO₂</td><td>two double bonds / 0</td><td>2</td><td>180°</td><td>linear</td></tr></table>`
  },
  why: {
    de: `**Woher kommen die Paare?** Zähle die [[valenzelektron|Valenzelektronen]] des Zentralatoms. C hat vier: Jedes davon bildet mit dem Elektron eines H-Atoms ein [[bindendes_ep|bindendes Elektronenpaar]]. N hat fünf: Drei gehen in Bindungen, die übrigen zwei bilden ein [[freies_ep|freies Elektronenpaar]]. O hat sechs: zwei für Bindungen, vier in zwei freien Paaren. In allen drei Fällen sind am Ende acht Elektronen um das Zentralatom, also vier Paare. Das passt zur [[oktettregel]].

**Warum ein Tetraeder?** Alle Elektronenpaare sind negativ geladen und stoßen sich ab. In einer Ebene kämen vier Paare höchstens auf 90° Abstand. Im Raum geht mehr: Zeigen sie zu den vier Ecken eines [[tetraeder|Tetraeders]], liegen je zwei Richtungen 109,5° auseinander. Du kannst das mit vier gleich großen Luftballons ausprobieren: Knotet man sie zusammen, legen sie sich nicht flach hin, sondern zeigen in Tetraederrichtungen.

**Elektronenpaare zählen, Atome benennen.** Die Richtungen bestimmt man mit **allen** Paaren, auch den freien. Der Name der Gestalt beschreibt dagegen nur, wo die **Atome** sitzen. NH₃ hat vier Richtungen, aber in einer davon sitzt kein Atom. Übrig bleibt eine flache Pyramide mit dem N-Atom an der Spitze. Beim H₂O fehlen zwei Ecken, und die drei Atome bilden einen Knick.

**Warum werden die Winkel kleiner?** Ein bindendes Paar wird von zwei Atomkernen angezogen und ist zwischen ihnen schmal gebündelt. Ein freies Paar gehört nur zu einem Kern und breitet sich weiter aus. Es braucht mehr Platz und drückt die Bindungen zusammen: ein freies Paar von 109,5° auf 107°, zwei freie Paare auf 104,5°.

**Doppelbindungen:** Die zwei Elektronenpaare einer [[doppelbindung]] liegen beide zwischen denselben zwei Atomen. Sie können nicht in verschiedene Richtungen ausweichen und zählen deshalb als **eine** Richtung. Im CO₂ hat das C-Atom also nur zwei Richtungen, und die liegen sich genau gegenüber.

Das EPA-Modell ist ein Modell. Es sagt richtig voraus, dass die Winkel in NH₃ und H₂O kleiner als 109,5° sind. Die genauen Werte 107° und 104,5° stammen aber aus Messungen.`,
    zh: `**电子对从哪里来？** 数一数中心原子的[[valenzelektron]]。C 有四个：每个都和一个 H 原子的电子组成一对[[bindendes_ep]]。N 有五个：三个用来成键，剩下两个组成一对[[freies_ep]]。O 有六个：两个用来成键，四个组成两对孤电子对。三种情况下，中心原子周围最后都是八个电子，也就是四对。这符合[[oktettregel]]。

**为什么是正四面体？** 所有电子对都带负电，互相排斥。在平面上，四对电子最多只能相隔 90°。在空间里可以更远：如果它们指向[[tetraeder]]的四个顶点，任意两个方向都相隔 109.5°。你可以用四个一样大的气球试一试：把它们扎在一起，它们不会平摊开，而是指向正四面体的方向。

**数电子对，看原子起名字。** 确定方向时要算上**所有**电子对，包括孤电子对。构型的名称却只描述**原子**在哪里。NH₃ 有四个方向，但其中一个方向上没有原子，剩下的是一个扁的三角锥，N 原子在顶端。H₂O 缺了两个顶点，三个原子排成一个折角。

**为什么键角会变小？** 成键电子对受两个原子核吸引，集中在它们之间，比较细窄。孤电子对只属于一个原子核，分布得更开。它需要更大的地方，把键往一起挤：一对孤电子对使 109.5° 变成 107°，两对使它变成 104.5°。

**双键：** [[doppelbindung]]的两对电子都在同样的两个原子之间，不能分别躲向不同的方向，所以只算**一个**方向。因此 CO₂ 中的 C 原子只有两个方向，它们正好相反。

价层电子对互斥模型只是一个模型。它正确地预测出 NH₃ 和 H₂O 的键角小于 109.5°，但 107° 和 104.5° 这些具体数值来自测量。`,
    en: `**Where do the pairs come from?** Count the [[valenzelektron|valence electrons]] of the central atom. C has four: each forms a [[bindendes_ep|bonding pair]] with the electron of an H atom. N has five: three go into bonds, the other two form a [[freies_ep|lone pair]]. O has six: two for bonds, four in two lone pairs. In all three cases there are eight electrons around the central atom in the end, that is four pairs. This fits the [[oktettregel]].

**Why a tetrahedron?** All electron pairs are negatively charged and repel each other. In a plane four pairs could be at most 90° apart. In space there is more room: if they point to the four corners of a [[tetraeder|tetrahedron]], any two directions are 109.5° apart. You can try this with four balloons of equal size: tied together, they do not lie flat but point in tetrahedral directions.

**Count pairs, name by atoms.** The directions are found using **all** pairs, lone ones included. The name of the shape, however, only describes where the **atoms** are. NH₃ has four directions, but one of them holds no atom. What is left is a flat pyramid with the N atom at the top. In H₂O two corners are missing, and the three atoms form a bend.

**Why do the angles get smaller?** A bonding pair is attracted by two nuclei and is concentrated narrowly between them. A lone pair belongs to only one nucleus and spreads out more. It needs more room and squeezes the bonds together: one lone pair from 109.5° to 107°, two lone pairs to 104.5°.

**Double bonds:** the two electron pairs of a [[doppelbindung]] both lie between the same two atoms. They cannot move off in different directions, so they count as **one** direction. So the C atom in CO₂ has only two directions, and these are exactly opposite.

The electron-pair repulsion model is a model. It correctly predicts that the angles in NH₃ and H₂O are smaller than 109.5°. The exact values 107° and 104.5°, however, come from measurements.`
  },
  mistakes: [
    {
      claim: { de: '„In CH₄ sind die Bindungswinkel 90°, so steht es doch in der Formel.“', zh: '“CH₄ 的键角是 90°，结构式里就是这么画的。”', en: '"In CH₄ the bond angles are 90°, that is how the formula shows it."' },
      fix: {
        de: 'Die Valenzstrichformel zeigt, **welche** Atome verbunden sind und wo freie Paare hingehören, aber nicht die Form im Raum. Das Papier ist flach, das Molekül nicht: Der Winkel beträgt 109,5°.',
        zh: '路易斯结构式表示**哪些**原子相连、哪里有孤电子对，但不表示空间形状。纸是平的，分子不是：键角是 109.5°。',
        en: 'The Lewis structure shows **which** atoms are connected and where lone pairs belong, but not the shape in space. Paper is flat, the molecule is not: the angle is 109.5°.'
      }
    },
    {
      claim: { de: '„Im Wasser hat das Zentralatom zwei Nachbarn wie im CO₂, also ist H₂O auch linear.“', zh: '“水和 CO₂ 一样，中心原子连着两个原子，所以 H₂O 也是直线形。”', en: '"In water the central atom has two neighbours, as in CO₂, so H₂O is linear too."' },
      fix: {
        de: 'Entscheidend sind alle Richtungen am Zentralatom. Das O-Atom hat außer den zwei Bindungen noch zwei freie Paare, also vier Richtungen, und H₂O ist gewinkelt. Das C-Atom im CO₂ hat keine freien Paare, also nur zwei Richtungen.',
        zh: '关键是中心原子上所有的方向。O 原子除了两个键，还有两对孤电子对，共四个方向，所以 H₂O 是 V 形。CO₂ 中的 C 原子没有孤电子对，只有两个方向。',
        en: 'What matters are all the directions at the central atom. Besides its two bonds the O atom has two lone pairs, so four directions, and H₂O is bent. The C atom in CO₂ has no lone pairs, so only two directions.'
      }
    },
    {
      claim: { de: '„NH₃ ist ein Tetraeder, weil es vier Elektronenpaare hat.“', zh: '“NH₃ 有四对电子，所以它是正四面体形。”', en: '"NH₃ is tetrahedral because it has four electron pairs."' },
      fix: {
        de: 'Nur die **Elektronenpaare** zeigen ungefähr in Tetraederrichtungen. Der Name der Gestalt richtet sich nach den Atomen, und die bilden eine trigonale Pyramide.',
        zh: '只是**电子对**大致指向正四面体的四个方向。构型按原子来命名，而原子组成的是三角锥形。',
        en: 'Only the **electron pairs** point roughly in tetrahedral directions. The shape is named after the atoms, and these form a trigonal pyramid.'
      }
    },
    {
      claim: { de: '„Eine Doppelbindung zählt als zwei Richtungen, weil sie aus zwei Paaren besteht.“', zh: '“双键由两对电子组成，所以算两个方向。”', en: '"A double bond counts as two directions because it consists of two pairs."' },
      fix: {
        de: 'Beide Paare verbinden dieselben zwei Atome und zeigen deshalb zusammen in eine Richtung. Sonst müsste man bei CO₂ vier Richtungen zählen und käme nicht auf die gemessenen 180°.',
        zh: '两对电子连接的是同样的两个原子，所以一起指向同一个方向。否则 CO₂ 就要数出四个方向，得不到实际测得的 180°。',
        en: 'Both pairs connect the same two atoms and therefore point in one direction together. Otherwise you would count four directions in CO₂ and would not get the measured 180°.'
      }
    }
  ],
  life: {
    de: `**Diamant:** Jedes C-Atom im Inneren ist mit vier weiteren C-Atomen verbunden, in Tetraederrichtungen mit 109,5°. So entsteht ein starres räumliches Netz aus festen Bindungen, und das macht Diamant so hart.

**Erdgas:** Sein Hauptbestandteil Methan besteht aus lauter kleinen Tetraedern, auch wenn die Formel CH₄ das nicht verrät.

**Wasser in der Küche:** Das O-Atom zieht die Bindungselektronen stärker an als die H-Atome, und H₂O ist gewinkelt. Deshalb hat das Molekül eine negative und eine positive Seite. Darum kann Wasser Kochsalz so gut lösen, und darum lassen sich wasserhaltige Speisen in der Mikrowelle erwärmen. Wie diese beiden Seiten entstehen und wie sich Wassermoleküle gegenseitig festhalten, erfährst du in der nächsten Lektion **„Polare Bindungen und Wasserstoffbrücken“**.`,
    zh: `**金刚石：** 内部的每个 C 原子都和另外四个 C 原子相连，方向呈正四面体，夹角 109.5°。这样形成由牢固化学键组成的立体网络，所以金刚石非常硬。

**天然气：** 它的主要成分甲烷是一个个小小的正四面体，虽然从分子式 CH₄ 上看不出来。

**厨房里的水：** O 原子对成键电子的吸引比 H 原子强，而且 H₂O 是 V 形的。因此分子有带负电的一侧和带正电的一侧。所以水能很好地溶解食盐，含水的食物也能在微波炉里加热。这两侧是怎么形成的、水分子之间又怎样互相拉住，你将在下一课**“极性键和氢键”**中学到。`,
    en: `**Diamond:** every C atom inside is bonded to four other C atoms, in tetrahedral directions at 109.5°. This gives a rigid network of strong bonds in space, and that makes diamond so hard.

**Natural gas:** its main part, methane, consists of countless small tetrahedra, even though the formula CH₄ does not show it.

**Water in the kitchen:** the O atom attracts the bonding electrons more strongly than the H atoms do, and H₂O is bent. So the molecule has a negative and a positive side. That is why water dissolves table salt so well, and why food containing water can be heated in a microwave. How these two sides arise and how water molecules hold on to each other, you will learn in the next lesson **"Polar bonds and hydrogen bonds"**.`
  },
  quiz: [
    {
      q: { de: 'Schwefelwasserstoff H₂S: Das S-Atom hat zwei bindende und zwei freie Elektronenpaare. Welche Gestalt hat das Molekül?', zh: '硫化氢 H₂S：S 原子有两对成键电子对和两对孤电子对。这个分子是什么构型？', en: 'Hydrogen sulfide H₂S: the S atom has two bonding pairs and two lone pairs. What shape does the molecule have?' },
      options: [
        { de: 'gewinkelt', zh: 'V 形', en: 'bent' },
        { de: 'linear', zh: '直线形', en: 'linear' },
        { de: 'tetraedrisch', zh: '正四面体形', en: 'tetrahedral' }
      ],
      answer: 0,
      explain: { de: 'Vier Paare ergeben vier Richtungen. Nur in zwei davon sitzt ein H-Atom, die drei Atome bilden also einen Knick – wie beim Wasser.', zh: '四对电子占四个方向。只有两个方向上有 H 原子，所以三个原子排成折角——和水一样。', en: 'Four pairs give four directions. Only two of them hold an H atom, so the three atoms form a bend – as in water.' }
    },
    {
      q: { de: 'In CCl₄ sind vier gleiche Cl-Atome einfach an das C-Atom gebunden; am C gibt es keine freien Paare. Wie groß ist der Winkel Cl–C–Cl?', zh: 'CCl₄ 中，四个相同的 Cl 原子以单键连在 C 原子上，C 上没有孤电子对。Cl–C–Cl 键角是多少？', en: 'In CCl₄ four identical Cl atoms are singly bonded to the C atom; there are no lone pairs on C. How large is the angle Cl–C–Cl?' },
      options: [
        { de: '109,5°', zh: '109.5°', en: '109.5°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '120°', zh: '120°', en: '120°' }
      ],
      answer: 0,
      explain: { de: 'Am C-Atom gibt es vier gleiche Richtungen, wie beim Methan: ein Tetraeder mit 109,5°. Die freien Paare an den Cl-Atomen zählen hier nicht, denn sie sitzen nicht am Zentralatom.', zh: 'C 原子上有四个相同的方向，和甲烷一样：正四面体，109.5°。Cl 原子上的孤电子对在这里不算，因为它们不在中心原子上。', en: 'The C atom has four equal directions, as in methane: a tetrahedron with 109.5°. The lone pairs on the Cl atoms do not count here, because they are not on the central atom.' }
    },
    {
      q: { de: 'In HCN hat das C-Atom eine Einfachbindung zum H, eine Dreifachbindung zum N und keine freien Paare. Eine Mehrfachbindung zählt als eine Richtung. Welche Gestalt hat HCN?', zh: 'HCN 中，C 原子与 H 以单键相连，与 N 以三键相连，没有孤电子对。一个多重键算一个方向。HCN 是什么构型？', en: 'In HCN the C atom has a single bond to H, a triple bond to N and no lone pairs. A multiple bond counts as one direction. What shape is HCN?' },
      options: [
        { de: 'linear', zh: '直线形', en: 'linear' },
        { de: 'gewinkelt', zh: 'V 形', en: 'bent' },
        { de: 'trigonale Pyramide', zh: '三角锥形', en: 'trigonal pyramid' }
      ],
      answer: 0,
      explain: { de: 'Am C-Atom gibt es zwei Richtungen. Am weitesten auseinander sind sie, wenn sie sich genau gegenüberliegen: 180°, also linear.', zh: 'C 原子上有两个方向。正好相反时离得最远：180°，即直线形。', en: 'The C atom has two directions. They are farthest apart when exactly opposite: 180°, so linear.' }
    }
  ],
  ledger: [
    { v: 109.5, calc: () => Math.acos(-1 / 3) * 180 / Math.PI, note: 'tetrahedral angle (sim label CH4)' },
    { v: 107, calc: () => 107, note: 'H–N–H, sim DATA.NH3.angle (measured)' },
    { v: 104.5, calc: () => 104.5, note: 'H–O–H, sim DATA.H2O.angle (measured)' },
    { v: 180, calc: () => 360 / 2, note: 'linear CO2 / HCN' },
    { v: 90, calc: () => 360 / 4, note: 'four directions in a plane (flat drawing)' },
    { v: 120, calc: () => 360 / 3, note: 'CH4 seen from above; quiz distractor' }
  ]
});
