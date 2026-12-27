/* L-D01 · Wissen: PCR */
Lab.deep({
  id: 'L-D01',
  lead: {
    de: 'Die [[pcr]] (Polymerase-Kettenreaktion) kopiert ein bestimmtes DNA-Stück immer wieder. Weil jede Kopie selbst zur Vorlage wird, wächst die Zahl wie 2ⁿ. So werden in etwa einer Stunde aus einem Molekül Milliarden.',
    zh: '[[pcr]]（聚合酶链式反应）反复复制某一段 DNA。每个拷贝又成为模板，所以数目按 2ⁿ 增长。大约一小时，一个分子就变成几十亿个。',
    en: '[[pcr]] (polymerase chain reaction) copies a certain piece of DNA again and again. Because every copy becomes a template itself, the number grows like 2ⁿ. So in about an hour one molecule becomes billions.'
  },
  seen: {
    de: '**Ein Zyklus**\n\n<table><tr><th>Temperatur</th><th>was passiert</th></tr><tr><td>95 °C</td><td>Die Stränge trennen sich.</td></tr><tr><td>60 °C</td><td>Die Primer lagern sich an.</td></tr><tr><td>72 °C</td><td>Die Polymerase ergänzt die Stränge.</td></tr></table>\n\n**Viele Zyklen.** Sichtbar wird das Leuchten im Modell ab 10¹⁰ Kopien.\n\n<table><tr><th>Kopien am Anfang</th><th>leuchtet nach</th></tr><tr><td>1</td><td>34 Zyklen</td></tr><tr><td>100</td><td>27 Zyklen</td></tr><tr><td>10 000</td><td>20 Zyklen</td></tr></table>\n\nDas Modell verdoppelt perfekt. In echten Proben gelingt meist etwas weniger als eine Verdopplung, und nach 35 bis 40 Zyklen gehen die Zutaten zur Neige. Auch die ersten Kopien sind in Wirklichkeit etwas länger als das gesuchte Stück.',
    zh: '**一个循环**\n\n<table><tr><th>温度</th><th>发生什么</th></tr><tr><td>95 °C</td><td>两条链分开。</td></tr><tr><td>60 °C</td><td>引物结合。</td></tr><tr><td>72 °C</td><td>聚合酶补齐链。</td></tr></table>\n\n**许多循环。** 模型中达到 10¹⁰ 个拷贝时能看到荧光。\n\n<table><tr><th>开始时的拷贝数</th><th>几个循环后发光</th></tr><tr><td>1</td><td>34 个循环</td></tr><tr><td>100</td><td>27 个循环</td></tr><tr><td>10 000</td><td>20 个循环</td></tr></table>\n\n模型里每次都完美翻倍。真实样品通常达不到完全翻倍，而且 35 到 40 个循环后原料快用完了。实际上，最初的几个拷贝也比目标片段稍长。',
    en: '**One cycle**\n\n<table><tr><th>temperature</th><th>what happens</th></tr><tr><td>95 °C</td><td>The strands separate.</td></tr><tr><td>60 °C</td><td>The primers attach.</td></tr><tr><td>72 °C</td><td>The polymerase completes the strands.</td></tr></table>\n\n**Many cycles.** In the model the glow becomes visible from 10¹⁰ copies.\n\n<table><tr><th>copies at the start</th><th>glows after</th></tr><tr><td>1</td><td>34 cycles</td></tr><tr><td>100</td><td>27 cycles</td></tr><tr><td>10 000</td><td>20 cycles</td></tr></table>\n\nThe model doubles perfectly. In real samples a little less than a doubling is usually achieved, and after 35 to 40 cycles the ingredients run low. In reality the first copies are also somewhat longer than the wanted piece.'
  },
  why: {
    de: '**Warum trennt Hitze die Stränge, ohne die DNA zu zerstören?** Die beiden Stränge hängen nur über Wasserstoffbrücken zusammen. Diese sind schwach und brechen bei 95 °C. Innerhalb eines Strangs sind die Bausteine dagegen durch feste Elektronenpaarbindungen verknüpft. Die halten.\n\n**Warum finden die Primer ihre Stelle?** Ein [[primer]] ist rund 20 Basen lang. Er paart nur dort dauerhaft, wo die Reihenfolge passt: A mit T und G mit C. Für 20 Plätze gibt es 4²⁰, also etwa eine Billion Möglichkeiten. Das menschliche Erbgut hat rund 3 Milliarden Basenpaare. Eine zufällige zweite passende Stelle ist daher unwahrscheinlich.\n\n**Warum gewinnt der Primer gegen den alten Partnerstrang?** Beim Abkühlen könnten sich die langen Stränge auch wieder zusammenlagern. Primer sind aber millionenfach in der Überzahl und klein, also beweglich. Sie sind fast immer zuerst da.\n\n**Warum braucht man zwei verschiedene Primer?** Die beiden Stränge der DNA laufen gegeneinander. Die Polymerase baut nur in eine Richtung, nämlich vom 5′- zum 3′-Ende des neuen Strangs. Ein Primer startet deshalb am linken Rand des Abschnitts, der andere am rechten. Nur so wird jede Kopie wieder zur Vorlage für den anderen Primer. Mit einem einzigen Primer käme pro Zyklus nur eine Kopie je Ausgangsstrang dazu. Aus der Verdopplung würde langsames, gleichmäßiges Wachstum.\n\n**Woher kommt das hitzefeste Enzym?** Aus dem Bakterium *Thermus aquaticus*, das in den heißen Quellen des Yellowstone-Parks lebt. Seine Polymerase arbeitet bei 72 °C am schnellsten und hält kurze Zeit 95 °C aus. Erst damit konnte man alle Zyklen in einem geschlossenen Gefäß automatisch ablaufen lassen.\n\n**Wie wird gemessen?** Dem Ansatz gibt man einen Farbstoff zu, der nur zusammen mit doppelsträngiger DNA leuchtet. Oder man nimmt kurze Sonden, die beim Kopieren ein Signal freisetzen. Eine Kamera misst nach jedem Zyklus. Der Zyklus, in dem die Schwelle erreicht wird, heißt Ct-Wert. Ein kleiner Ct-Wert bedeutet viel DNA am Anfang.\n\n**Und wenn das Virus RNA hat?** Dann schreibt ein anderes Enzym, die Reverse Transkriptase, die RNA zuerst in DNA um. So arbeiten die Tests auf Grippe- und Coronaviren.\n\n**Wie sieht man, ob das richtige Stück kopiert wurde?** DNA ist negativ geladen. In einem Gel wandert sie im elektrischen Feld zum Pluspol, kurze Stücke schneller als lange. Liegt die Bande auf der erwarteten Höhe, stimmt die Länge. Beim quantitativen Verfahren erhitzt man am Ende langsam: Jedes Stück trennt sich bei seiner eigenen Temperatur, abhängig von Länge und Basen.\n\n**Warum gerade 60 °C?** Der Wert ist ein Kompromiss. Ist es zu kalt, bleiben die Primer auch an halbwegs passenden Stellen hängen, und man kopiert das Falsche. Ist es zu warm, haften sie gar nicht. G und C sind durch drei Wasserstoffbrücken verbunden, A und T nur durch zwei. Primer mit viel G und C vertragen deshalb höhere Temperaturen. Für jedes Primerpaar muss man die beste Temperatur neu bestimmen.',
    zh: '**高温为什么能分开两条链，却不破坏 DNA？** 两条链之间只靠氢键相连。氢键很弱，95 °C 时就断开。而每条链内部的单元由牢固的共价键相连，不会断。\n\n**引物怎样找到自己的位置？** [[primer]]长约 20 个碱基，只有在顺序匹配的地方才能稳定配对：A 配 T，G 配 C。20 个位置有 4²⁰ 种组合，约一万亿种。人类基因组约有 30 亿个碱基对，所以碰巧还有第二处匹配的可能性很小。\n\n**引物为什么能抢在原来的互补链前面？** 降温时，两条长链也可能重新结合。但引物的数量多出几百万倍，而且很小，移动灵活，几乎总是先到。\n\n**为什么需要两种不同的引物？** DNA 的两条链方向相反。聚合酶只能朝一个方向合成，也就是新链从 5′ 端到 3′ 端。所以一种引物从片段左端开始，另一种从右端开始。只有这样，每个拷贝才能又成为另一种引物的模板。如果只有一种引物，每个循环中每条原始链只增加一个拷贝，翻倍就变成了缓慢的匀速增长。\n\n**耐热的酶从哪里来？** 来自水生栖热菌（*Thermus aquaticus*），它生活在黄石公园的热泉里。它的聚合酶在 72 °C 时工作最快，还能短时间承受 95 °C。有了它，所有循环才能在一支密闭的管里自动进行。\n\n**怎样测量？** 在反应液中加入一种染料，它只有与双链 DNA 结合时才发光。也可以用短探针，在复制时释放信号。每个循环后由相机测量。达到阈值时的循环数叫 Ct 值。Ct 值小，说明开始时的 DNA 多。\n\n**如果病毒含的是 RNA 呢？** 那就先由另一种酶，逆转录酶，把 RNA 转写成 DNA。流感病毒和冠状病毒的检测就是这样做的。\n\n**怎样知道复制的是正确的片段？** DNA 带负电。在凝胶中，它在电场里向正极移动，短的片段比长的快。条带出现在预期的位置，长度就对了。定量方法则在最后慢慢升温：每种片段在自己的温度下分开，取决于长度和碱基。\n\n**为什么偏偏是 60 °C？** 这是折中的数值。太冷，引物也会粘在大致匹配的地方，就会复制错误的片段。太热，引物根本结合不上。G 和 C 之间有三个氢键，A 和 T 之间只有两个，所以含 G 和 C 多的引物能承受更高的温度。每一对引物都要重新确定最佳温度。',
    en: '**Why does heat separate the strands without destroying the DNA?** The two strands are held together only by hydrogen bonds. These are weak and break at 95 °C. Within a strand, however, the building blocks are joined by firm covalent bonds. These hold.\n\n**Why do the primers find their place?** A [[primer]] is about 20 bases long. It pairs permanently only where the order fits: A with T and G with C. For 20 places there are 4²⁰, about a trillion possibilities. The human genome has about 3 billion base pairs. A second matching place by chance is therefore unlikely.\n\n**Why does the primer win against the old partner strand?** On cooling, the long strands could also join up again. But primers are millions of times more numerous, and they are small and therefore mobile. They are almost always there first.\n\n**Why are two different primers needed?** The two strands of DNA run in opposite directions. The polymerase builds in one direction only, from the 5′ to the 3′ end of the new strand. So one primer starts at the left edge of the section, the other at the right. Only in this way does every copy become a template for the other primer. With a single primer only one copy per original strand would be added in each cycle. The doubling would turn into slow, steady growth.\n\n**Where does the heat-resistant enzyme come from?** From the bacterium *Thermus aquaticus*, which lives in the hot springs of Yellowstone Park. Its polymerase works fastest at 72 °C and survives 95 °C for a short time. Only with it could all cycles run automatically in one closed tube.\n\n**How is it measured?** A dye is added that glows only together with double-stranded DNA. Or short probes are used that release a signal during copying. A camera measures after every cycle. The cycle in which the threshold is reached is called the Ct value. A small Ct value means a lot of DNA at the start.\n\n**And if the virus has RNA?** Then another enzyme, reverse transcriptase, first rewrites the RNA into DNA. This is how tests for flu viruses and coronaviruses work.\n\n**How can you see whether the right piece was copied?** DNA is negatively charged. In a gel it moves in the electric field to the positive pole, short pieces faster than long ones. If the band lies at the expected height, the length is right. In the quantitative method the sample is slowly heated at the end: each piece separates at its own temperature, depending on length and bases.\n\n**Why 60 °C of all temperatures?** The value is a compromise. If it is too cold, the primers also stick to places that match only roughly, and the wrong piece is copied. If it is too warm, they do not stick at all. G and C are joined by three hydrogen bonds, A and T by only two. Primers with a lot of G and C therefore stand higher temperatures. For each pair of primers the best temperature has to be found anew.'
  },
  formula: {
    intro: { de: 'Wie viele Kopien sind es nach n Zyklen?', zh: 'n 个循环后有多少拷贝？', en: 'How many copies are there after n cycles?' },
    eq: { de: 'N = N₀ · 2ⁿ', zh: 'N = N₀ · 2ⁿ', en: 'N = N₀ · 2ⁿ' },
    read: { de: 'Die Startzahl wird n-mal verdoppelt.', zh: '起始数翻倍 n 次。', en: 'The starting number is doubled n times.' },
    symbols: [
      ['N₀', { de: 'Kopien am Anfang', zh: '开始时的拷贝数', en: 'copies at the start' }],
      ['n', { de: 'Zahl der Zyklen', zh: '循环次数', en: 'number of cycles' }],
      ['N', { de: 'Kopien danach', zh: '之后的拷贝数', en: 'copies afterwards' }]
    ],
    example: {
      de: '50 Kopien, 30 Zyklen.\n\n1. 2³⁰ ≈ 1,07 · 10⁹\n\n2. N = 50 · 1,07 · 10⁹ ≈ 5,4 · 10¹⁰\n\nRückwärts braucht man den Logarithmus: n = log₂(N : N₀). Von 100 bis 10¹⁰ sind es log₂(10⁸) ≈ 26,6, also 27 Zyklen.',
      zh: '50 个拷贝，30 个循环。\n\n1. 2³⁰ ≈ 1.07 · 10⁹\n\n2. N = 50 · 1.07 · 10⁹ ≈ 5.4 · 10¹⁰\n\n反过来要用对数：n = log₂(N ÷ N₀)。从 100 到 10¹⁰ 是 log₂(10⁸) ≈ 26.6，也就是 27 个循环。',
      en: '50 copies, 30 cycles.\n\n1. 2³⁰ ≈ 1.07 · 10⁹\n\n2. N = 50 · 1.07 · 10⁹ ≈ 5.4 · 10¹⁰\n\nBackwards you need the logarithm: n = log₂(N ÷ N₀). From 100 to 10¹⁰ it is log₂(10⁸) ≈ 26.6, so 27 cycles.'
    }
  },
  mistakes: [
    {
      claim: { de: '„PCR vermehrt das ganze Erbgut.“', zh: '“PCR 会扩增整个基因组。”', en: '"PCR multiplies the whole genome."' },
      fix: {
        de: 'Vermehrt wird nur der Abschnitt zwischen den beiden Primern, meist 100 bis einige Tausend Basenpaare.',
        zh: '扩增的只是两种引物之间的一段，通常是 100 到几千个碱基对。',
        en: 'Only the section between the two primers is multiplied, usually 100 to a few thousand base pairs.'
      }
    },
    {
      claim: {
        de: '„Doppelt so viel DNA am Anfang halbiert die Zahl der Zyklen.“',
        zh: '“起始 DNA 加倍，循环数就减半。”',
        en: '"Twice as much DNA at the start halves the number of cycles."'
      },
      fix: {
        de: 'Es spart genau einen Zyklus, denn ein Zyklus ist eine Verdopplung.',
        zh: '只省一个循环，因为一个循环就是一次翻倍。',
        en: 'It saves exactly one cycle, because one cycle is one doubling.'
      }
    },
    {
      claim: {
        de: '„Ein positiver PCR-Test beweist, dass jemand gerade ansteckend ist.“',
        zh: '“PCR 阳性就证明这个人正在传染别人。”',
        en: '"A positive PCR test proves that someone is infectious right now."'
      },
      fix: {
        de: 'Er beweist nur, dass Erbgut des Erregers in der Probe war. Auch Reste nach der Krankheit können nachgewiesen werden.',
        zh: '它只证明样品里有病原体的遗传物质。病后残留的片段也能检测出来。',
        en: 'It only proves that genetic material of the germ was in the sample. Remains after the illness can also be detected.'
      }
    }
  ],
  life: {
    de: '**Spuren am Tatort.** Untersucht werden Stellen, an denen sich kurze Abschnitte wiederholen. Wie oft, ist von Mensch zu Mensch verschieden. Rund 16 solcher Stellen zusammen ergeben ein Muster, das praktisch einmalig ist.\n\n**Sauberkeit ist alles.** Weil schon ein Molekül genügt, kann eine Hautschuppe des Laborpersonals das Ergebnis verfälschen. Jeder Test läuft deshalb mit einer Leerprobe ohne DNA.\n\n**Uralte DNA.** Aus Knochen von Neandertalern wurden winzige Reste vermehrt und gelesen. Dadurch weiß man, dass viele heutige Menschen ein wenig Neandertaler-Erbgut in sich tragen.\n\n**Nobelpreis.** Kary Mullis hatte die Idee 1983 und bekam dafür 1993 den Nobelpreis für Chemie.',
    zh: '**案发现场的痕迹。** 检测的是一些短片段重复出现的位置，重复多少次因人而异。约 16 个这样的位置合在一起，图谱几乎独一无二。\n\n**洁净最重要。** 因为一个分子就够了，实验人员的一片皮屑都可能造成错误结果。所以每次检测都同时做一份不含 DNA 的空白对照。\n\n**远古的 DNA。** 人们从尼安德特人的骨头中扩增并读出了极微量的残留 DNA，由此知道许多现代人身上带有少量尼安德特人的基因。\n\n**诺贝尔奖。** 凯利·穆利斯在 1983 年想到这个方法，并因此获得 1993 年诺贝尔化学奖。',
    en: '**Traces at the crime scene.** Places are examined where short sections are repeated. How often differs from person to person. About 16 such places together give a pattern that is practically unique.\n\n**Cleanliness is everything.** Because one molecule is enough, a flake of skin from the laboratory staff can falsify the result. So every test runs with a blank sample without DNA.\n\n**Ancient DNA.** Tiny remains from Neanderthal bones were multiplied and read. This is how we know that many people today carry a little Neanderthal DNA.\n\n**Nobel Prize.** Kary Mullis had the idea in 1983 and received the Nobel Prize in Chemistry for it in 1993.'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Doppelstränge entstehen im Modell aus einem einzigen nach 10 Zyklen?',
        zh: '模型中，一个双链经过 10 个循环变成多少个？',
        en: 'How many double strands arise from a single one after 10 cycles in the model?'
      },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '100', zh: '100', en: '100' }, { de: '1024', zh: '1024', en: '1024' }],
      answer: 2,
      explain: { de: '2¹⁰ = 1024.', zh: '2¹⁰ = 1024。', en: '2¹⁰ = 1024.' }
    },
    {
      q: {
        de: 'Die Leerprobe ohne DNA beginnt nach 36 Zyklen zu leuchten. Was ist die wahrscheinlichste Erklärung?',
        zh: '不含 DNA 的空白对照在 36 个循环后开始发光。最可能的解释是什么？',
        en: 'The blank sample without DNA begins to glow after 36 cycles. What is the most likely explanation?'
      },
      options: [
        { de: 'Einzelne DNA-Moleküle sind als Verunreinigung hineingeraten.', zh: '有个别 DNA 分子作为污染混了进去。', en: 'Single DNA molecules have got in as contamination.' },
        { de: 'Die Polymerase hat sich selbst kopiert.', zh: '聚合酶复制了自己。', en: 'The polymerase has copied itself.' },
        { de: 'In der Probe war sehr viel DNA.', zh: '样品里有大量 DNA。', en: 'There was a great deal of DNA in the sample.' }
      ],
      answer: 0,
      explain: {
        de: 'Ein so später Zyklus bedeutet nur wenige Moleküle am Anfang.',
        zh: '这么晚才发光，说明开始时只有极少的分子。',
        en: 'Such a late cycle means only a few molecules at the start.'
      }
    },
    {
      q: { de: 'Was geschieht, wenn man nur einen der beiden Primer zugibt?', zh: '只加两种引物中的一种会怎样？', en: 'What happens if only one of the two primers is added?' },
      options: [
        { de: 'Es läuft doppelt so schnell.', zh: '快一倍。', en: 'It runs twice as fast.' },
        {
          de: 'Pro Zyklus kommt je Ausgangsstrang nur eine Kopie dazu, es verdoppelt sich nichts.',
          zh: '每个循环中每条原始链只增加一个拷贝，不会翻倍。',
          en: 'Only one copy per original strand is added in each cycle; nothing doubles.'
        },
        { de: 'Es wird das ganze Erbgut kopiert.', zh: '整个基因组都被复制。', en: 'The whole genome is copied.' }
      ],
      answer: 1,
      explain: {
        de: 'Die neuen Stränge haben dann keinen passenden Primer und dienen nicht als Vorlage.',
        zh: '这样，新链没有匹配的引物，不能当模板。',
        en: 'The new strands then have no matching primer and do not serve as templates.'
      }
    }
  ],
  ledger: [
    { v: 34, calc: () => Math.ceil(Math.log2(1e10)), note: '' },
    { v: 27, calc: () => Math.ceil(Math.log2(1e8)), note: '' },
    { v: 20, calc: () => Math.ceil(Math.log2(1e6)), note: '' },
    { v: 26.6, calc: () => Math.log2(1e8), note: '' },
    { v: 1.07, calc: () => 2 ** 30 / 1e9, note: 'e9' },
    { v: 5.4, calc: () => 50 * 2 ** 30 / 1e10, note: 'e10' },
    { v: 1024, calc: () => 2 ** 10, note: '' },
    { v: 128, calc: () => 2 ** 7, note: '' }
  ]
});
