/* IN-D05 · Wissen: Computertomografie: ein Bild aus Schatten */
Lab.deep({
  id: 'IN-D05',
  lead: {
    de: 'Ein [[computertomograf|Computertomograf]] durchleuchtet den Körper aus sehr vielen Richtungen. Jede Aufnahme ist nur ein Schatten, eine Summe aus allem, was hintereinander liegt. Ein Programm verschmiert die Schatten zurück über das Bild und schärft sie vorher. So entsteht ein Schnitt durch den Körper, ohne dass jemand schneiden muss.',
    zh: '[[computertomograf]]从许多方向透视身体。每次拍到的只是影子，是前后重叠的一切之和。程序先把影子锐化，再沿原方向涂抹回图像。这样不用动刀，就能得到身体的切面。',
    en: 'A [[computertomograf|CT scanner]] X-rays the body from very many directions. Every exposure is only a shadow, a sum of everything lying one behind the other. A program smears the shadows back across the picture and sharpens them beforehand. In this way a slice through the body arises without anybody having to cut.'
  },
  seen: {
    de: 'Zwei Muster aus neun Feldern, drei davon gefüllt:\n\n<table><tr><th>Schatten</th><th>Muster A</th><th>Muster B</th></tr><tr><td>drei Zeilen</td><td>1, 1, 1</td><td>1, 1, 1</td></tr><tr><td>drei Spalten</td><td>1, 1, 1</td><td>1, 1, 1</td></tr><tr><td>Diagonale</td><td>3</td><td>1</td></tr></table>\n\nBild aus Rückverschmieren:\n\n<table><tr><th>Richtungen</th><th>geschärft?</th><th>Ergebnis</th></tr><tr><td>4</td><td>nein</td><td>grobe Streifen</td></tr><tr><td>60</td><td>nein</td><td>erkennbar, aber neblig</td></tr><tr><td>60</td><td>ja</td><td>Knochen, Hohlraum und Fleck deutlich</td></tr></table>',
    zh: '两个九格图案，各有三格是满的：\n\n<table><tr><th>影子</th><th>图案 A</th><th>图案 B</th></tr><tr><td>三行</td><td>1、1、1</td><td>1、1、1</td></tr><tr><td>三列</td><td>1、1、1</td><td>1、1、1</td></tr><tr><td>对角线</td><td>3</td><td>1</td></tr></table>\n\n反投影得到的图像：\n\n<table><tr><th>方向数</th><th>锐化？</th><th>结果</th></tr><tr><td>4</td><td>否</td><td>粗条纹</td></tr><tr><td>60</td><td>否</td><td>能辨认，但有雾</td></tr><tr><td>60</td><td>是</td><td>骨头、空腔和斑点都很清楚</td></tr></table>',
    en: 'Two patterns of nine squares, three of them filled:\n\n<table><tr><th>shadow</th><th>pattern A</th><th>pattern B</th></tr><tr><td>three rows</td><td>1, 1, 1</td><td>1, 1, 1</td></tr><tr><td>three columns</td><td>1, 1, 1</td><td>1, 1, 1</td></tr><tr><td>diagonal</td><td>3</td><td>1</td></tr></table>\n\nPicture from smearing back:\n\n<table><tr><th>directions</th><th>sharpened?</th><th>result</th></tr><tr><td>4</td><td>no</td><td>coarse streaks</td></tr><tr><td>60</td><td>no</td><td>recognisable but foggy</td></tr><tr><td>60</td><td>yes</td><td>bone, hollow and spot clear</td></tr></table>'
  },
  why: {
    de: '**Warum kann man aus Schatten überhaupt ein Bild berechnen?** Jeder Messwert ist eine Gleichung: Die Dichten aller Kästchen auf diesem Strahl ergeben zusammen so und so viel. Eine Aufnahme liefert hunderte solcher Gleichungen, tausend Aufnahmen hunderttausende. Irgendwann sind es genug, um jedes Kästchen eindeutig zu bestimmen. Es ist wie ein Zahlenrätsel, bei dem nur die Summen am Rand stehen.\n\n**Wer hat das herausgefunden?** Der österreichische Mathematiker Johann Radon bewies schon 1917, dass alle Schatten zusammen das Bild festlegen. An Medizin dachte er nicht. Erst der Physiker Allan Cormack und der Ingenieur Godfrey Hounsfield machten daraus ein Gerät. 1971 wurde damit zum ersten Mal ein Mensch untersucht. Acht Jahre später bekamen beide den Nobelpreis für Medizin.\n\n**Was genau macht das Verschmieren?** Zeigt ein Schatten an einer Stelle viel, weiß man nur: Irgendwo auf diesem Strahl liegt etwas Dichtes. Also verteilt man den Verdacht auf den ganzen Strahl. Beim nächsten Winkel macht man es genauso. Wo sich viele Verdachtslinien kreuzen, wird es hell. Dort liegt der Knochen wirklich.\n\n**Warum bleibt ein Nebel?** Auch neben dem Knochen laufen verdächtige Linien vorbei. Je näher, desto mehr. So bekommt jeder Punkt einen Hof, der nach außen langsam schwächer wird.\n\n**Wie vertreibt man ihn?** Man verändert jeden Schatten vor dem Verschmieren. Kanten werden betont, und links und rechts neben einer Spitze stehen nun **negative** Werte. Beim Addieren ziehen sie genau so viel ab, wie der Hof zu viel hat. Das ist ein Filter wie in der Bildbearbeitung, nur in einer Dimension.\n\n**Warum nicht einfach immer mehr Strahlung?** Mehr Strahlung gibt ein Bild mit weniger Rauschen. [[roentgenstrahlung|Röntgenstrahlen]] können aber Zellen schädigen. Eine Aufnahme des Brustkorbs belastet ungefähr so stark wie zwei bis drei Jahre natürliche Strahlung. Für eine nötige Diagnose ist das vertretbar, zum Spaß nicht. Neue Programme füllen Lücken geschickt und kommen mit weniger aus.\n\n**Wie wird daraus ein 3D-Bild?** Der Patient liegt auf einem Tisch, der langsam durch den Ring fährt. Die Röhre kreist dabei drei- bis viermal pro Sekunde um ihn. Sie beschreibt also eine Schraubenlinie. Aus vielen Schnitten stapelt der Computer einen Körper, den man drehen und durchsichtig machen kann.\n\n**Ist ein MRT dasselbe?** Nein. Ein Kernspintomograf benutzt Magnetfelder und Radiowellen, keine Röntgenstrahlen. Er zeigt weiches Gewebe besser, braucht aber viel länger. Bei einem Unfall zählt jede Minute, darum nimmt man dort meist das CT.\n\n**Kann das Bild auch täuschen?** Ja. Eine Zahnfüllung oder ein künstliches Hüftgelenk aus Metall lässt fast keine Strahlung durch. An diesen Stellen fehlen die Messwerte, und über das ganze Bild ziehen sich helle und dunkle Streifen. Auch wer sich während der Aufnahme bewegt, bringt die Gleichungen durcheinander, denn sie gehören dann zu verschiedenen Lagen des Körpers. Deshalb heißt es: „Bitte einatmen und Luft anhalten!“ Ärztinnen und Ärzte lernen, solche **Artefakte** von echten Befunden zu unterscheiden.',
    zh: '**为什么用影子就能算出图像？** 每个测量值都是一个方程：这条射线上所有小格的密度加起来等于多少。一次拍摄给出几百个方程，一千次就有几十万个。总有一刻，方程多到足以唯一确定每个小格。这就像一道只给出边上总和的数字谜题。\n\n**是谁发现的？** 奥地利数学家约翰·拉东早在 1917 年就证明，所有影子合在一起能够确定图像，但他并没想到医学。后来物理学家阿伦·科马克和工程师戈弗雷·豪斯菲尔德才把它变成机器。1971 年第一次用它检查了病人。八年后两人获得诺贝尔医学奖。\n\n**涂抹究竟在做什么？** 影子某处的值很大，只说明这条射线上某个地方有致密的东西。于是把“嫌疑”分摊到整条射线上。换个角度再做一遍。许多嫌疑线相交的地方就变亮，骨头确实就在那里。\n\n**为什么会留下一层雾？** 骨头旁边也有嫌疑线经过，越近越多。所以每个点周围都有一圈光晕，向外慢慢变弱。\n\n**怎样去掉它？** 在涂抹之前先改变每个影子：突出边缘，使尖峰左右两侧出现**负值**。相加时，它们恰好减去光晕多出来的部分。这就是图像处理中的滤镜，只不过是一维的。\n\n**为什么不干脆多用些射线？** 射线多，图像的噪点就少。但[[roentgenstrahlung]]会损伤细胞。做一次胸部扫描，受到的辐射大约相当于两到三年的天然辐射。为了必要的诊断可以接受，为了好玩则不行。新的程序能巧妙地补上空缺，用更少的射线就够了。\n\n**怎样变成三维图像？** 病人躺在台子上，慢慢穿过圆环。射线管每秒绕他转三到四圈，走的是一条螺旋线。计算机把许多切面叠起来，组成一个可以旋转、可以变透明的身体。\n\n**磁共振（MRT）是一回事吗？** 不是。核磁共振用的是磁场和无线电波，不是 X 射线。它显示软组织更清楚，但时间长得多。发生事故时分秒必争，所以大多用 CT。\n\n**图像也会骗人吗？** 会。金属补牙或人工髋关节几乎不让射线通过，那里就缺少测量值，整幅图上会出现明暗条纹。拍摄时如果人动了，方程也会乱套，因为它们对应的是身体的不同位置。所以才会听到：“请吸气，憋住！”医生要学会把这种**伪影**和真正的病变区分开。',
    en: '**Why can a picture be calculated from shadows at all?** Every measured value is an equation: the densities of all the small squares on this ray add up to so and so much. One exposure gives hundreds of such equations, a thousand exposures hundreds of thousands. At some point there are enough to determine every small square uniquely. It is like a number puzzle in which only the sums at the edge are given.\n\n**Who found this out?** The Austrian mathematician Johann Radon proved as early as 1917 that all the shadows together determine the picture. He was not thinking of medicine. Only the physicist Allan Cormack and the engineer Godfrey Hounsfield made a device of it. In 1971 a person was examined with it for the first time. Eight years later both received the Nobel Prize in Medicine.\n\n**What exactly does the smearing do?** If a shadow shows a lot at one place, one knows only: somewhere on this ray lies something dense. So the suspicion is spread over the whole ray. At the next angle one does the same. Where many lines of suspicion cross, it becomes bright. There the bone really lies.\n\n**Why does a fog remain?** Lines of suspicion also run past beside the bone. The nearer, the more. So every point gets a halo that slowly becomes weaker outwards.\n\n**How is it driven away?** Every shadow is changed before the smearing. Edges are stressed, and to the left and right of a peak there are now **negative** values. In adding they take away exactly as much as the halo has too much. This is a filter as in picture editing, only in one dimension.\n\n**Why not simply more and more radiation?** More radiation gives a picture with less noise. But [[roentgenstrahlung|X-rays]] can damage cells. A scan of the chest is about as great a burden as two to three years of natural radiation. For a necessary diagnosis this is acceptable, for fun it is not. New programs fill gaps cleverly and manage with less.\n\n**How does it become a 3D picture?** The patient lies on a table that moves slowly through the ring. The tube meanwhile circles around them three to four times per second. So it describes a helix. From many slices the computer stacks a body that can be turned and made transparent.\n\n**Is an MRI the same?** No. An MRI scanner uses magnetic fields and radio waves, no X-rays. It shows soft tissue better but takes much longer. After an accident every minute counts, so CT is mostly used there.\n\n**Can the picture deceive too?** Yes. A tooth filling or an artificial hip joint of metal lets almost no radiation through. At these places the measured values are missing, and bright and dark streaks run across the whole picture. Whoever moves during the scan also muddles the equations, because they then belong to different positions of the body. That is why you hear: “Please breathe in and hold your breath!” Doctors learn to tell such **artefacts** from real findings.'
  },
  formula: {
    intro: { de: 'Vom gemessenen Licht zur Summe auf dem Strahl', zh: '从测得的射线到射线上的总和', en: 'From the measured radiation to the sum on the ray' },
    eq: { de: 'S = ln(I₀ / I)', zh: 'S = ln(I₀ / I)', en: 'S = ln(I₀ / I)' },
    read: {
      de: 'Die Summe der Schwächungen ist der natürliche Logarithmus aus ausgesandter durch angekommene Strahlung.',
      zh: '衰减的总和等于“发出的射线除以到达的射线”的自然对数。',
      en: 'The sum of the attenuations is the natural logarithm of radiation sent out divided by radiation arriving.'
    },
    symbols: [
      ['S', { de: 'Summe aus Schwächung mal Weg', zh: '衰减乘以路程之和', en: 'sum of attenuation times path' }],
      ['I₀', { de: 'ausgesandte Strahlung', zh: '发出的射线', en: 'radiation sent out' }],
      ['I', { de: 'angekommene Strahlung', zh: '到达的射线', en: 'radiation arriving' }]
    ],
    example: {
      de: 'Ein Strahl legt 12 cm im Körper zurück. Von 10 000 Teilchen kommen 500 an. Gewebe schwächt mit 0,2 je cm, Knochen mit 0,5 je cm. Wie viel Knochen liegt im Weg?\n\n1. S = ln(10 000 / 500) = ln 20 ≈ 3,0\n\n2. Nur Gewebe ergäbe 12 · 0,2 = 2,4. Es fehlen 0,6.\n\n3. Jeder cm Knochen statt Gewebe bringt 0,3 mehr. Also 0,6 / 0,3 = 2 cm Knochen.\n\n**Wo** er liegt, sagt dieser eine Strahl nicht. Dafür braucht man die anderen Richtungen.',
      zh: '一条射线在身体里走了 12 cm。10 000 个粒子中到达 500 个。软组织每 cm 衰减 0.2，骨头每 cm 衰减 0.5。途中有多少骨头？\n\n1. S = ln(10 000 / 500) = ln 20 ≈ 3.0\n\n2. 如果全是软组织，应为 12 · 0.2 = 2.4，还差 0.6。\n\n3. 每 1 cm 骨头代替软组织，就多 0.3。所以骨头有 0.6 / 0.3 = 2 cm。\n\n它**在哪里**，这一条射线说不出来，要靠其他方向。',
      en: 'A ray travels 12 cm in the body. Of 10,000 particles 500 arrive. Tissue attenuates by 0.2 per cm, bone by 0.5 per cm. How much bone lies in the way?\n\n1. S = ln(10,000 / 500) = ln 20 ≈ 3.0\n\n2. Tissue alone would give 12 · 0.2 = 2.4. There is 0.6 missing.\n\n3. Every cm of bone instead of tissue adds 0.3. So 0.6 / 0.3 = 2 cm of bone.\n\n**Where** it lies this one ray does not say. The other directions are needed for that.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das CT fotografiert den Schnitt direkt.“', zh: '“CT 是直接给切面拍照。”', en: '"The CT scanner photographs the slice directly."' },
      fix: {
        de: 'Gemessen werden nur Schatten. Das Schnittbild ist vollständig berechnet.',
        zh: '测到的只有影子，切面图完全是算出来的。',
        en: 'Only shadows are measured. The picture of the slice is entirely calculated.'
      }
    },
    {
      claim: { de: '„Zwei Aufnahmen, von vorn und von der Seite, genügen.“', zh: '“正面和侧面各拍一张就够了。”', en: '"Two exposures, from the front and the side, are enough."' },
      fix: {
        de: 'Verschiedene Körper können in beiden Richtungen gleiche Schatten werfen, wie Muster A und B.',
        zh: '不同的物体在两个方向上可以投出相同的影子，就像图案 A 和 B。',
        en: 'Different bodies can cast the same shadows in both directions, like patterns A and B.'
      }
    },
    {
      claim: { de: '„Nach dem CT ist man radioaktiv.“', zh: '“做完 CT 人会带有放射性。”', en: '"After a CT scan you are radioactive."' },
      fix: {
        de: 'Die Strahlung ist weg, sobald die Röhre aus ist. Zurück bleibt nichts.',
        zh: '射线管一关，射线就没有了，什么也不会留下。',
        en: 'The radiation is gone as soon as the tube is off. Nothing stays behind.'
      }
    },
    {
      claim: { de: '„Weiß bedeutet krank.“', zh: '“白色表示有病。”', en: '"White means ill."' },
      fix: {
        de: 'Weiß bedeutet nur: schwächt stark. Gesunde Knochen sind weiß, Luft ist schwarz.',
        zh: '白色只表示衰减强。健康的骨头是白的，空气是黑的。',
        en: 'White only means: attenuates strongly. Healthy bones are white, air is black.'
      }
    }
  ],
  life: {
    de: '**Mumien und Uhren**: Museen schauen in Särge und Fundstücke, ohne sie zu öffnen. Verkohlte Schriftrollen aus Herculaneum werden so virtuell entrollt.\n\n**Industrie**: Motorblöcke und Akkus werden auf Risse und Luftblasen geprüft.\n\n**Flughafen**: Moderne Scanner drehen das Bild deines Koffers im Raum. Deshalb darf der Laptop an manchen Orten drinbleiben.\n\n**Erdinneres**: Statt Röntgenstrahlen durchleuchten Erdbebenwellen die Erde. Das Rechenverfahren ist verwandt.',
    zh: '**木乃伊和钟表**：博物馆不用打开就能看到棺木和文物内部。赫库兰尼姆烧焦的古卷就是这样被虚拟展开的。\n\n**工业**：检查发动机缸体和电池里有没有裂缝和气泡。\n\n**机场**：新型扫描仪能把行李箱的图像立体旋转，所以有些地方笔记本电脑可以不用拿出来。\n\n**地球内部**：用地震波代替 X 射线来透视地球，计算方法与此相近。',
    en: '**Mummies and clocks**: museums look into coffins and finds without opening them. Charred scrolls from Herculaneum are unrolled virtually in this way.\n\n**Industry**: engine blocks and batteries are checked for cracks and air bubbles.\n\n**Airport**: modern scanners turn the picture of your suitcase in space. That is why the laptop may stay inside in some places.\n\n**Inside the Earth**: instead of X-rays, earthquake waves shine through the Earth. The method of calculation is related.'
  },
  quiz: [
    {
      q: {
        de: 'Von 800 Teilchen kommen 100 an. Eine Schicht von 1 cm hält jeweils die Hälfte auf. Wie dick ist der Körper?',
        zh: '800 个粒子中到达 100 个。每 1 cm 厚的一层挡住一半。物体有多厚？',
        en: 'Of 800 particles 100 arrive. Each layer of 1 cm stops half of them. How thick is the body?'
      },
      options: [{ de: '3 cm', zh: '3 cm', en: '3 cm' }, { de: '7 cm', zh: '7 cm', en: '7 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }],
      answer: 0,
      explain: { de: '800 → 400 → 200 → 100, also drei Halbierungen.', zh: '800 → 400 → 200 → 100，减半三次。', en: '800 → 400 → 200 → 100, so three halvings.' }
    },
    {
      q: {
        de: 'Ein runder, überall gleich dichter Teller wird in seiner Ebene aus vielen Richtungen durchleuchtet. Wie unterscheiden sich die Schatten?',
        zh: '一个圆形、处处密度相同的盘子，在它所在的平面内从许多方向照射。影子有什么不同？',
        en: 'A round plate of the same density everywhere is X-rayed in its plane from many directions. How do the shadows differ?'
      },
      options: [
        { de: 'Jeder ist anders.', zh: '每个都不同。', en: 'Each is different.' },
        { de: 'Nur vorn und hinten sind gleich.', zh: '只有前后相同。', en: 'Only front and back are the same.' },
        { de: 'Gar nicht.', zh: '完全没有不同。', en: 'Not at all.' }
      ],
      answer: 2,
      explain: { de: 'Ein Kreis sieht aus jeder Richtung gleich aus.', zh: '圆从哪个方向看都一样。', en: 'A circle looks the same from every direction.' }
    },
    {
      q: { de: 'Welche Rolle spielen die negativen Werte nach dem Schärfen?', zh: '锐化后的负值起什么作用？', en: 'What role do the negative values play after sharpening?' },
      options: [
        { de: 'Sie zeigen Luft im Körper an.', zh: '它们表示体内的空气。', en: 'They show air in the body.' },
        { de: 'Sie ziehen den Nebel ab, der beim Verschmieren entsteht.', zh: '它们减去涂抹时产生的雾。', en: 'They take away the fog that arises in smearing.' },
        { de: 'Sie sind Messfehler.', zh: '它们是测量误差。', en: 'They are measuring errors.' }
      ],
      answer: 1,
      explain: {
        de: 'Sie sind berechnet, nicht gemessen, und gleichen den Hof um jeden Punkt aus.',
        zh: '它们是算出来的，不是测出来的，用来抵消每个点周围的光晕。',
        en: 'They are calculated, not measured, and balance the halo around every point.'
      }
    }
  ],
  ledger: [
    { v: 3, calc: () => Math.log(10000 / 500), note: 'rounded' },
    { v: 2.4, calc: () => 12 * 0.2, note: undefined },
    { v: 2, calc: () => (3 - 2.4) / 0.3, note: undefined },
    { v: 100, calc: () => 800 / 2 ** 3, note: undefined },
    { v: 1979, calc: () => 1971 + 8, note: undefined }
  ]
});
