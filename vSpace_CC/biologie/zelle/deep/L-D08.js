/* L-D08 · Wissen: Genregulation */
Lab.deep({
  id: 'L-D08',
  lead: {
    de: 'Eine Zelle liest nie alle Gene zugleich ab. Proteine setzen sich auf Schaltstellen der DNA und bremsen oder fördern das Ablesen. Der Schalter für den Abbau von Milchzucker beim Darmbakterium war der erste, den man verstand. Er arbeitet mit einem [[repressor|Repressor]] als Bremse und mit CAP als Gaspedal.',
    zh: '细胞从不同时读取所有基因。蛋白质坐到 DNA 的开关位点上，抑制或促进读取。肠道细菌分解乳糖的开关是人类最早弄懂的一个：[[repressor]]当刹车，CAP 当油门。',
    en: 'A cell never reads all its genes at once. Proteins sit down on switching sites of the DNA and slow down or promote reading. The switch for breaking down milk sugar in the gut bacterium was the first one to be understood. It works with a [[repressor]] as a brake and with CAP as an accelerator.'
  },
  seen: {
    de: 'Enzymmenge beim gesunden Bakterium (volle Leistung = 100, Modellwerte):\n\n<table><tr><th>Milchzucker</th><th>Traubenzucker</th><th>Repressor</th><th>CAP</th><th>Enzym</th></tr><tr><td>nein</td><td>nein</td><td>sitzt</td><td>hilft</td><td>0</td></tr><tr><td>nein</td><td>ja</td><td>sitzt</td><td>fehlt</td><td>0</td></tr><tr><td>ja</td><td>ja</td><td>gelöst</td><td>fehlt</td><td>5</td></tr><tr><td>ja</td><td>nein</td><td>gelöst</td><td>hilft</td><td>100</td></tr></table>\n\nOhne beide Zucker, mit einem Defekt:\n\n<table><tr><th>Defekt</th><th>allein</th><th>mit gesunder Repressor-Kopie</th></tr><tr><td>Repressor-Gen</td><td>100</td><td>0</td></tr><tr><td>Operator</td><td>100</td><td>100</td></tr></table>',
    zh: '正常细菌的酶量（满负荷 = 100，模型值）：\n\n<table><tr><th>乳糖</th><th>葡萄糖</th><th>阻遏蛋白</th><th>CAP</th><th>酶</th></tr><tr><td>无</td><td>无</td><td>坐着</td><td>帮忙</td><td>0</td></tr><tr><td>无</td><td>有</td><td>坐着</td><td>缺席</td><td>0</td></tr><tr><td>有</td><td>有</td><td>松开</td><td>缺席</td><td>5</td></tr><tr><td>有</td><td>无</td><td>松开</td><td>帮忙</td><td>100</td></tr></table>\n\n两种糖都没有，并带有一种缺陷：\n\n<table><tr><th>缺陷</th><th>单独</th><th>加入正常的阻遏蛋白基因</th></tr><tr><td>阻遏蛋白基因</td><td>100</td><td>0</td></tr><tr><td>操纵序列</td><td>100</td><td>100</td></tr></table>',
    en: 'Amount of enzyme in the healthy bacterium (full power = 100, model values):\n\n<table><tr><th>milk sugar</th><th>glucose</th><th>repressor</th><th>CAP</th><th>enzyme</th></tr><tr><td>no</td><td>no</td><td>sits</td><td>helps</td><td>0</td></tr><tr><td>no</td><td>yes</td><td>sits</td><td>absent</td><td>0</td></tr><tr><td>yes</td><td>yes</td><td>released</td><td>absent</td><td>5</td></tr><tr><td>yes</td><td>no</td><td>released</td><td>helps</td><td>100</td></tr></table>\n\nWithout either sugar, with one defect:\n\n<table><tr><th>defect</th><th>alone</th><th>with a healthy repressor copy</th></tr><tr><td>repressor gene</td><td>100</td><td>0</td></tr><tr><td>operator</td><td>100</td><td>100</td></tr></table>'
  },
  why: {
    de: '**Wie erkennt ein Protein seine Stelle auf der DNA?** Es muss die Helix nicht öffnen. Am Rand der Basenpaare schauen in den Furchen verschiedene Atomgruppen heraus. Der Repressor legt zwei Greifarme in benachbarte Furchen und ertastet so rund 20 Basenpaare. Nur an der richtigen Folge passt alles, und er haftet fest.\n\n**Wie löst der Zucker den Repressor?** Er bindet weit weg von den Greifarmen in einer Tasche. Dabei verschieben sich die Teile des Proteins gegeneinander, und die Arme passen nicht mehr in die Furchen. Solche Formänderungen aus der Ferne heißen allosterisch. Genau genommen bindet nicht der Milchzucker selbst, sondern Allolactose, die aus ihm entsteht.\n\n**Wie kommt der erste Zucker hinein?** Um Milchzucker aufzunehmen und umzubauen, braucht das Bakterium ja schon die Enzyme. Das klappt, weil die Bremse nicht ganz dicht ist. Ab und zu löst sich der Repressor kurz, und einige wenige Enzyme entstehen. Diese genügen, um den ersten Zucker zu bemerken. Danach verstärkt sich der Vorgang selbst.\n\n**Wie meldet sich fehlender Traubenzucker?** Ist er knapp, stellt das Bakterium einen kleinen Botenstoff her, das cAMP. Es bindet an CAP, und nun kann CAP vor der Startstelle andocken. Dort knickt es die DNA und bietet der Polymerase zusätzlichen Halt. Ohne diese Hilfe startet sie nur selten, denn die [[promotor|Startstelle]] ist von Natur aus schwach.\n\n**Warum liegen drei Gene hintereinander?** Das erste spaltet den Zucker, das zweite holt ihn durch die Membran, das dritte entsorgt wohl Nebenprodukte. Alle drei werden zusammen in einer einzigen langen mRNA abgelesen. So eine Gruppe mit gemeinsamem Schalter heißt Operon. Ein Handgriff genügt für alle.\n\n**Warum bewies die zweite DNA so viel?** Ein Protein kann durch die Zelle wandern und wirkt deshalb auch auf fremde DNA. Man sagt, es wirkt **in trans**. Ein Operator ist dagegen nur eine Folge von Buchstaben und beeinflusst allein die Gene, die an ihm hängen, also **in cis**. Aus dem Verhalten der Bakterien konnte man damit auf Moleküle schließen, die noch niemand gesehen hatte.\n\n**Geht es beim Menschen genauso?** Das Prinzip ist gleich, der Aufwand viel größer. Unsere DNA ist um Proteine gewickelt und muss erst gelockert werden. Oft entscheiden Dutzende Proteine gemeinsam über ein Gen. Manche ihrer Schaltstellen liegen Hunderttausende Basenpaare entfernt. Die DNA bildet dann eine Schleife, damit sie das Gen berühren. Deshalb können eine Nervenzelle und eine Leberzelle dieselbe DNA besitzen und trotzdem ganz verschieden aussehen.',
    zh: '**蛋白质怎样认出 DNA 上的位置？** 它不需要打开双螺旋。碱基对的边缘在沟里露出不同的原子团。阻遏蛋白把两只“手”伸进相邻的沟里，摸出大约 20 个碱基对。只有序列正确，才处处吻合，牢牢粘住。\n\n**糖怎样让阻遏蛋白松开？** 糖结合在离“手”很远的一个口袋里。蛋白质的各部分因此错开，“手”就不再适合沟槽。这种从远处引起的形状改变叫别构效应。严格说来，结合的不是乳糖本身，而是由它转变成的别乳糖。\n\n**第一个糖是怎么进去的？** 要吸收和转化乳糖，细菌本来就需要这些酶。之所以可行，是因为刹车并不完全严密。阻遏蛋白偶尔会短暂松开，产生极少量的酶，足以察觉到第一批糖。之后这个过程就会自我加强。\n\n**缺少葡萄糖的消息怎样传递？** 葡萄糖不足时，细菌制造一种小信使 cAMP。它与 CAP 结合，CAP 才能停靠在启动子前面。它把 DNA 弄弯，给聚合酶提供额外的支撑。没有这种帮助，聚合酶很少启动，因为这个[[promotor]]天生就弱。\n\n**为什么三个基因排在一起？** 第一个负责分解糖，第二个把糖运过细胞膜，第三个大概负责清除副产物。三个基因一起读成一条长长的 mRNA。这样共用一个开关的一组基因叫操纵子。一个动作就管住全部。\n\n**第二份 DNA 为什么这么有说服力？** 蛋白质能在细胞里游走，所以对别的 DNA 也起作用，这叫**反式**作用。操纵序列只是一串字母，只影响与它相连的基因，这叫**顺式**作用。于是从细菌的表现就能推断出当时谁也没见过的分子。\n\n**人类也是这样吗？** 原理相同，但复杂得多。我们的 DNA 缠绕在蛋白质上，得先松开。常常要几十种蛋白质共同决定一个基因。有些开关位点离基因几十万个碱基对，这时 DNA 会弯成一个环，让它们碰到基因。所以神经细胞和肝细胞虽然拥有相同的 DNA，看起来却完全不同。',
    en: '**How does a protein recognise its site on the DNA?** It does not have to open the helix. At the edges of the base pairs different groups of atoms show in the grooves. The repressor lays two gripping arms into neighbouring grooves and in this way feels about 20 base pairs. Only at the right sequence does everything fit, and it sticks firmly.\n\n**How does the sugar release the repressor?** It binds in a pocket far away from the gripping arms. The parts of the protein shift against each other, and the arms no longer fit into the grooves. Such changes of shape from a distance are called allosteric. Strictly speaking it is not the milk sugar itself that binds but allolactose, which is made from it.\n\n**How does the first sugar get in?** To take up and convert milk sugar the bacterium already needs the enzymes. This works because the brake is not completely tight. Now and then the repressor comes off briefly, and a very few enzymes are made. They are enough to notice the first sugar. After that the process strengthens itself.\n\n**How is missing glucose reported?** When it is scarce, the bacterium makes a small messenger, cAMP. It binds to CAP, and now CAP can dock in front of the promoter. There it bends the DNA and offers the polymerase extra hold. Without this help the polymerase rarely starts, because the [[promotor]] is weak by nature.\n\n**Why do three genes lie one behind the other?** The first splits the sugar, the second brings it through the membrane, the third probably disposes of by-products. All three are read together in one single long mRNA. Such a group with a common switch is called an operon. One move is enough for all of them.\n\n**Why did the second DNA prove so much?** A protein can travel through the cell and therefore also acts on other DNA. It is said to act **in trans**. An operator, on the other hand, is only a sequence of letters and influences only the genes attached to it, that is **in cis**. From the behaviour of the bacteria one could thus infer molecules that nobody had yet seen.\n\n**Is it the same in humans?** The principle is the same, the effort much greater. Our DNA is wound around proteins and first has to be loosened. Often dozens of proteins decide together about one gene. Some of their switching sites lie hundreds of thousands of base pairs away. The DNA then forms a loop so that they touch the gene. That is why a nerve cell and a liver cell can have the same DNA and still look quite different.'
  },
  formula: {
    intro: { de: 'Wie dicht hält die Bremse?', zh: '刹车有多严？', en: 'How tight is the brake?' },
    eq: { de: 'frei = K / (K + R)', zh: '空闲 = K / (K + R)', en: 'free = K / (K + R)' },
    read: {
      de: 'Der Anteil der Zeit, in der der Operator frei ist, wächst mit K. Er sinkt, je mehr Repressor es gibt.',
      zh: '操纵序列空闲的时间比例随 K 增大，随阻遏蛋白增多而减小。',
      en: 'The share of time in which the operator is free grows with K. It falls the more repressor there is.'
    },
    symbols: [
      ['R', { de: 'Konzentration des Repressors in nM', zh: '阻遏蛋白的浓度，单位 nM', en: 'concentration of the repressor in nM' }],
      [
        'K',
        {
          de: 'Konzentration, bei der der Operator zur Hälfte besetzt ist; je kleiner, desto fester haftet der Repressor',
          zh: '操纵序列有一半时间被占据时的浓度；越小，粘得越牢',
          en: 'concentration at which the operator is occupied half of the time; the smaller, the more firmly the repressor sticks'
        }
      ]
    ],
    example: {
      de: 'In einem Bakterium schwimmen nur etwa 10 Repressoren. Das entspricht R = 10 nM. (Vereinfachte Werte)\n\n1. Ohne Zucker ist K = 0,01 nM. Frei: 0,01 / 10,01 ≈ 0,001, also 0,1 % der Zeit.\n\n2. Mit Zucker haftet der Repressor tausendmal schwächer, K = 10 nM. Frei: 10 / 20 = 0,5, also 50 %.\n\nZehn Moleküle genügen, um ein Gen fünfhundertfach zu regeln.',
      zh: '一个细菌里只有大约 10 个阻遏蛋白，相当于 R = 10 nM。（简化数值）\n\n1. 没有糖时 K = 0.01 nM。空闲：0.01 / 10.01 ≈ 0.001，即 0.1 % 的时间。\n\n2. 有糖时粘性弱一千倍，K = 10 nM。空闲：10 / 20 = 0.5，即 50 %。\n\n十个分子就能让一个基因的活性相差五百倍。',
      en: 'Only about 10 repressors swim in a bacterium. This corresponds to R = 10 nM. (Simplified values)\n\n1. Without sugar K = 0.01 nM. Free: 0.01 / 10.01 ≈ 0.001, that is 0.1 % of the time.\n\n2. With sugar the repressor sticks a thousand times less firmly, K = 10 nM. Free: 10 / 20 = 0.5, that is 50 %.\n\nTen molecules are enough to regulate a gene five-hundredfold.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein abgeschaltetes Gen ist verschwunden.“', zh: '“关掉的基因就消失了。”', en: '"A gene that is switched off is gone."' },
      fix: {
        de: 'Die DNA bleibt unverändert. Das Gen kann jederzeit wieder abgelesen werden.',
        zh: 'DNA 没有改变，这个基因随时可以再被读取。',
        en: 'The DNA stays unchanged. The gene can be read again at any time.'
      }
    },
    {
      claim: { de: '„Das Bakterium entscheidet, welchen Zucker es will.“', zh: '“细菌决定要吃哪种糖。”', en: '"The bacterium decides which sugar it wants."' },
      fix: {
        de: 'Niemand entscheidet. Zuckermoleküle stoßen zufällig an Proteine und ändern deren Form.',
        zh: '没有谁在做决定。糖分子只是偶然碰到蛋白质，改变了它们的形状。',
        en: 'Nobody decides. Sugar molecules bump into proteins by chance and change their shape.'
      }
    },
    {
      claim: { de: '„Milchzucker im Futter bedeutet immer volle Leistung.“', zh: '“只要有乳糖就满负荷。”', en: '"Milk sugar in the food always means full power."' },
      fix: {
        de: 'Nur wenn zugleich Traubenzucker fehlt. Sonst bleibt es bei wenig Enzym.',
        zh: '只有同时没有葡萄糖才行，否则酶仍然很少。',
        en: 'Only if glucose is missing at the same time. Otherwise there is little enzyme.'
      }
    },
    {
      claim: { de: '„Operator und Repressor sind beides Proteine.“', zh: '“操纵序列和阻遏蛋白都是蛋白质。”', en: '"Operator and repressor are both proteins."' },
      fix: {
        de: 'Der Operator ist ein Stück DNA. Der Repressor ist das Protein, das daran haftet.',
        zh: '操纵序列是一段 DNA，阻遏蛋白是粘在上面的蛋白质。',
        en: 'The operator is a piece of DNA. The repressor is the protein that sticks to it.'
      }
    }
  ],
  life: {
    de: '**Milch vertragen**: Säuglinge haben das Enzym Lactase. Bei den meisten Menschen auf der Welt wird das Gen nach der Kindheit gedrosselt. In Europa verbreitete sich eine Veränderung an seiner Schaltstelle, die es lebenslang angeschaltet lässt.\n\n**Insulin aus Bakterien**: In der Biotechnik setzt man den lac-Schalter vor das Insulin-Gen. Erst wenn die Bakterien dicht gewachsen sind, gibt man einen Zuckerersatz dazu, und die Herstellung beginnt.\n\n**Bauplan der Tiere**: Beine, Augen und Flügel entstehen, weil Schaltproteine in der richtigen Gegend des Embryos zur richtigen Zeit bestimmte Gene einschalten.\n\n**Krebs**: Oft ist nicht ein Gen selbst zerstört, sondern sein Schalter. Dann teilt sich die Zelle, obwohl sie es nicht soll.',
    zh: '**喝牛奶**：婴儿有乳糖酶。世界上大多数人童年之后，这个基因会被调低。在欧洲，它的开关位点上有一种变异传播开来，使它终身保持打开。\n\n**细菌生产胰岛素**：生物技术把 lac 开关放在胰岛素基因前面。等细菌长得足够密，再加入一种糖的替代物，生产才开始。\n\n**动物的身体蓝图**：腿、眼睛和翅膀的形成，是因为开关蛋白在胚胎的正确位置、正确时间打开了某些基因。\n\n**癌症**：坏掉的往往不是基因本身，而是它的开关。细胞于是在不该分裂时分裂。',
    en: '**Tolerating milk**: babies have the enzyme lactase. In most people in the world the gene is turned down after childhood. In Europe a change at its switching site spread that leaves it on for life.\n\n**Insulin from bacteria**: in biotechnology the lac switch is put in front of the insulin gene. Only when the bacteria have grown densely is a sugar substitute added, and production begins.\n\n**Body plan of animals**: legs, eyes and wings form because switching proteins turn on certain genes in the right region of the embryo at the right time.\n\n**Cancer**: often it is not a gene itself that is destroyed but its switch. Then the cell divides although it should not.'
  },
  quiz: [
    {
      q: {
        de: 'Bei einem Bakterium fehlt CAP. Beide Schaltstellen und der Repressor sind gesund. Wie viel Enzym entsteht mit Milchzucker und ohne Traubenzucker?',
        zh: '一个细菌缺少 CAP，两个开关位点和阻遏蛋白都正常。有乳糖、没有葡萄糖时产生多少酶？',
        en: 'A bacterium lacks CAP. Both switching sites and the repressor are healthy. How much enzyme is made with milk sugar and without glucose?'
      },
      options: [{ de: 'volle Leistung', zh: '满负荷', en: 'full power' }, { de: 'wenig', zh: '很少', en: 'little' }, { de: 'genau null', zh: '正好为零', en: 'exactly zero' }],
      answer: 1,
      explain: { de: 'Der Weg ist frei, aber die Hilfe beim Start fehlt.', zh: '道路畅通，但缺少启动时的帮助。', en: 'The way is clear, but the help with the start is missing.' }
    },
    {
      q: {
        de: 'Ein veränderter Repressor kann keinen Zucker mehr binden, haftet aber gut an der DNA. Was ist die Folge?',
        zh: '一种变异的阻遏蛋白不能再结合糖，但能牢牢粘在 DNA 上。结果是什么？',
        en: 'An altered repressor can no longer bind sugar but sticks well to the DNA. What is the consequence?'
      },
      options: [
        { de: 'Das Enzym entsteht ständig.', zh: '酶一直在产生。', en: 'The enzyme is made all the time.' },
        { de: 'Es ändert sich nichts.', zh: '没有变化。', en: 'Nothing changes.' },
        { de: 'Milchzucker kann die Gene nicht mehr einschalten.', zh: '乳糖再也打不开这些基因。', en: 'Milk sugar can no longer switch the genes on.' }
      ],
      answer: 2,
      explain: {
        de: 'Die Bremse lässt sich nicht mehr lösen. Hier hilft auch eine gesunde Kopie nicht, denn der kranke Repressor sitzt weiter auf der DNA.',
        zh: '刹车再也松不开。即使加入正常拷贝也没用，因为变异的阻遏蛋白仍坐在 DNA 上。',
        en: 'The brake can no longer be released. A healthy copy does not help here either, because the faulty repressor still sits on the DNA.'
      }
    },
    {
      q: { de: 'Was gehört zu einem Operon?', zh: '操纵子包括什么？', en: 'What belongs to an operon?' },
      options: [
        { de: 'mehrere Gene mit einem gemeinsamen Schalter', zh: '共用一个开关的几个基因', en: 'several genes with a common switch' },
        { de: 'alle Gene eines Bakteriums', zh: '细菌的全部基因', en: 'all the genes of a bacterium' },
        { de: 'ein Repressor und ein Zucker', zh: '一个阻遏蛋白和一个糖', en: 'a repressor and a sugar' }
      ],
      answer: 0,
      explain: { de: 'Sie werden zusammen in einer mRNA abgelesen.', zh: '它们一起被读成一条 mRNA。', en: 'They are read together in one mRNA.' }
    }
  ],
  ledger: [
    { v: 0.1, calc: () => 100 * 0.01 / 10.01, note: 'rounded' },
    { v: 0.001, calc: () => 0.01 / 10.01, note: 'rounded' },
    { v: 0.5, calc: () => 10 / 20, note: undefined },
    { v: 50, calc: () => 100 * 10 / 20, note: undefined },
    { v: 500, calc: () => 0.5 / 0.001, note: 'text: fünfhundertfach' },
    { v: 10, calc: () => 0.01 * 1000, note: undefined }
  ]
});
