/* J-D02 · Wissen: Molekularer Stammbaum */
Lab.deep({
  id: 'J-D02',
  lead: {
    de: 'Nach der Trennung zweier Arten sammeln sich in beiden Linien verschiedene Kopierfehler der [[dna|DNA]]. Aus der Zahl der Unterschiede lässt sich ablesen, wer mit wem näher verwandt ist. Mit einem Fossil als Eichpunkt verrät sie sogar ungefähr, wann sich die Linien trennten.',
    zh: '两个物种分开以后，各自的 [[dna|DNA]] 会积累不同的复制差错。由差异的数目可以看出谁和谁更亲。再用一块化石校准，甚至能大致推算出分开的时间。',
    en: 'After two species have separated, different copying mistakes in the [[dna|DNA]] collect in both lines. The number of differences shows who is more closely related to whom. With a fossil as a calibration point it even tells roughly when the lines split.'
  },
  seen: {
    de: 'Unterschiede in den Modellstücken (24 Buchstaben):\n\n<table><tr><th></th><th>Flusspferd</th><th>Kuh</th><th>Schwein</th><th>Pferd</th></tr><tr><td>Delfin</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><td>Flusspferd</td><td>–</td><td>6</td><td>8</td><td>10</td></tr><tr><td>Kuh</td><td></td><td>–</td><td>8</td><td>10</td></tr><tr><td>Schwein</td><td></td><td></td><td>–</td><td>10</td></tr></table>\n\nDie molekulare Uhr mit 0,22 % je Million Jahre (gemessene Unterschiede zum Menschen):\n\n<table><tr><th>Art</th><th>Unterschied</th><th>Trennung laut Uhr</th></tr><tr><td>Schimpanse</td><td>1,2 %</td><td>5,5 Mio. Jahre</td></tr><tr><td>Gorilla</td><td>1,6 %</td><td>7,3 Mio. Jahre</td></tr><tr><td>Orang-Utan</td><td>3,1 %</td><td>14,1 Mio. Jahre (Eichpunkt)</td></tr><tr><td>Rhesusaffe</td><td>6,5 %</td><td>29,5 Mio. Jahre</td></tr></table>',
    zh: '模型片段（24 个字母）的差异：\n\n<table><tr><th></th><th>河马</th><th>牛</th><th>猪</th><th>马</th></tr><tr><td>海豚</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><td>河马</td><td>–</td><td>6</td><td>8</td><td>10</td></tr><tr><td>牛</td><td></td><td>–</td><td>8</td><td>10</td></tr><tr><td>猪</td><td></td><td></td><td>–</td><td>10</td></tr></table>\n\n分子钟，每百万年 0.22 %（与人类的实测差异）：\n\n<table><tr><th>物种</th><th>差异</th><th>按分子钟的分开时间</th></tr><tr><td>黑猩猩</td><td>1.2 %</td><td>5.5 百万年</td></tr><tr><td>大猩猩</td><td>1.6 %</td><td>7.3 百万年</td></tr><tr><td>红毛猩猩</td><td>3.1 %</td><td>14.1 百万年（校准点）</td></tr><tr><td>猕猴</td><td>6.5 %</td><td>29.5 百万年</td></tr></table>',
    en: 'Differences in the model pieces (24 letters):\n\n<table><tr><th></th><th>hippo</th><th>cow</th><th>pig</th><th>horse</th></tr><tr><td>dolphin</td><td>4</td><td>6</td><td>8</td><td>10</td></tr><tr><td>hippo</td><td>–</td><td>6</td><td>8</td><td>10</td></tr><tr><td>cow</td><td></td><td>–</td><td>8</td><td>10</td></tr><tr><td>pig</td><td></td><td></td><td>–</td><td>10</td></tr></table>\n\nThe molecular clock at 0.22 % per million years (measured differences from humans):\n\n<table><tr><th>species</th><th>difference</th><th>split by the clock</th></tr><tr><td>chimpanzee</td><td>1.2 %</td><td>5.5 million years</td></tr><tr><td>gorilla</td><td>1.6 %</td><td>7.3 million years</td></tr><tr><td>orang-utan</td><td>3.1 %</td><td>14.1 million years (calibration point)</td></tr><tr><td>rhesus monkey</td><td>6.5 %</td><td>29.5 million years</td></tr></table>'
  },
  why: {
    de: '**Warum tickt die Uhr überhaupt?** Beim Kopieren der DNA bleiben ab und zu Fehler stehen. Die meisten liegen in Abschnitten, die keine Aufgabe haben. Dort nützen sie nicht und schaden nicht, also siebt die Auslese sie nicht aus. Sie sammeln sich fast gleichmäßig an, so wie Sandkörner in einer Sanduhr. Motoo Kimura beschrieb das 1968.\n\n**Warum zählt man beide Linien?** Nach der Trennung verändern sich beide Arten, nicht nur eine. Der gemessene Unterschied enthält die Schritte der einen und der anderen Linie. Deshalb ist die Änderung je Linie nur halb so groß, hier 0,11 % pro Million Jahre.\n\n**Wie baut man daraus einen Baum?** Man sucht das Paar mit dem kleinsten Unterschied und verbindet es. Dieses Paar gilt nun als eine Gruppe. Dann sucht man wieder den kleinsten Abstand, bis alles verbunden ist. Dieses einfache Verfahren setzt voraus, dass die Uhr in allen Linien gleich schnell geht. Forscher nutzen heute Programme, die viele Bäume durchrechnen und den wahrscheinlichsten auswählen.\n\n**Warum geht die Uhr nicht genau?** Mäuse bekommen schon nach wenigen Monaten Junge, Menschen erst nach Jahrzehnten. In kurzen Generationen wird die DNA öfter kopiert, deshalb tickt die Uhr der Mäuse schneller. Außerdem kann sich derselbe Buchstabe zweimal ändern. Dann sieht man nur einen Unterschied oder gar keinen. Bei sehr alten Trennungen zählt man deshalb zu wenig und muss nachrechnen.\n\n**Woher weiß man, dass der Wal zum Flusspferd gehört?** Neben den Unterschieden gibt es eine noch stärkere Spur. Im Erbgut sitzen springende Stücke, die sich irgendwann an einer Stelle eingefügt haben. Einige davon stehen bei Walen und Flusspferden an genau derselben Stelle, bei Kuh und Schwein fehlen sie dort. Dass so etwas zweimal unabhängig passiert, ist äußerst unwahrscheinlich.\n\n**Passen die Fossilien dazu?** Ja. In Pakistan fand man rund 50 Millionen Jahre alte Wale mit Beinen. Ihre Fußknöchel haben eine besondere Form, eine doppelte Rolle. Die gibt es sonst nur bei Paarhufern wie Kuh, Schwein und Flusspferd. Knochen und DNA erzählen dieselbe Geschichte.\n\n**Was bedeutet 1,2 % zum Schimpansen?** Von 1000 vergleichbaren Buchstaben sind im Schnitt 12 verschieden. Bei drei Milliarden Buchstaben sind das 36 Millionen Stellen. Dazu kommen eingefügte und verlorene Abschnitte. Auf welche Stellen es ankommt, wird noch erforscht.\n\n**Kann man so jeden Stammbaum lösen?** Meistens, aber nicht immer. Trennen sich drei Linien kurz nacheinander, passt ein Teil der Gene zu einem anderen Baum als der Rest. So ähneln wir in manchen Genen dem Gorilla mehr als dem Schimpansen. Bakterien tauschen Gene sogar quer zwischen Arten aus. Ihr Stammbaum gleicht deshalb eher einem Netz. Man vergleicht darum viele Gene und lässt sozusagen die Mehrheit entscheiden.',
    zh: '**分子钟为什么会走？** 复制 DNA 时偶尔会留下差错。它们多数落在没有功能的区段，既无益也无害，选择不会把它们筛掉。于是它们几乎均匀地积累，像沙漏里的沙粒。木村资生 1968 年描述了这一点。\n\n**为什么要算两条支系？** 分开之后，两个物种都在变，而不只是其中一个。测得的差异包含了两边的变化。所以每条支系的变化只有一半，这里是每百万年 0.11 %。\n\n**怎样由此搭出一棵树？** 找出差异最小的一对，把它们连起来，此后当作一组。再找下一个最小的距离，直到全部连上。这种简单方法假定所有支系的钟走得一样快。研究人员如今用程序计算许多棵树，选出可能性最大的一棵。\n\n**钟为什么不准？** 老鼠几个月就生育，人要二三十年。世代短，DNA 复制得更频繁，所以老鼠的钟走得更快。此外，同一个字母可能改变两次，这时只能看到一处差异，甚至一处也看不到。对于非常古老的分离，数出来的就偏少，需要修正。\n\n**怎么知道鲸和河马是一家？** 除了差异数目，还有更有力的线索。基因组里有一些“跳跃”片段，在某个时候插入了某个位置。其中几个在鲸和河马身上位于完全相同的位置，而牛和猪在那里没有。这种事独立发生两次，可能性极小。\n\n**化石吻合吗？** 吻合。在巴基斯坦发现了约 5000 万年前有腿的鲸。它们的踝骨形状特别，有两个滑轮面，除此之外只有牛、猪、河马这类偶蹄动物才有。骨头和 DNA 讲的是同一个故事。\n\n**与黑猩猩相差 1.2 % 是什么意思？** 平均每 1000 个可比较的字母中有 12 个不同。总共三十亿个字母，就是 3600 万处。另外还有插入和丢失的片段。哪些位置真正重要，仍在研究中。\n\n**每棵族谱都能这样解开吗？** 大多可以，但并非总行。如果三条支系接连很快分开，一部分基因会指向另一棵树。例如我们有些基因更像大猩猩，而不是黑猩猩。细菌甚至会跨物种交换基因，它们的族谱更像一张网。所以要比较许多基因，可以说是由多数来决定。',
    en: '**Why does the clock tick at all?** When DNA is copied, mistakes remain now and then. Most lie in sections that have no task. There they do no good and no harm, so selection does not sift them out. They collect almost evenly, like grains of sand in an hourglass. Motoo Kimura described this in 1968.\n\n**Why are both lines counted?** After the split both species change, not just one. The measured difference contains the steps of the one line and of the other. So the change per line is only half as large, here 0.11 % per million years.\n\n**How is a tree built from this?** You look for the pair with the smallest difference and join it. This pair now counts as one group. Then you look for the smallest distance again until everything is joined. This simple method assumes that the clock runs equally fast in all lines. Today researchers use programs that calculate many trees and choose the most probable one.\n\n**Why is the clock not exact?** Mice have young after only a few months, humans only after decades. With short generations the DNA is copied more often, so the clock of mice ticks faster. Besides, the same letter can change twice. Then you see only one difference or none at all. For very old splits you therefore count too few and have to correct.\n\n**How do we know that the whale belongs with the hippo?** Besides the differences there is an even stronger clue. In the genome there are jumping pieces that inserted themselves somewhere at some time. Some of them stand at exactly the same place in whales and hippos, while cow and pig lack them there. That such a thing happens twice independently is extremely unlikely.\n\n**Do the fossils fit?** Yes. In Pakistan whales with legs were found that are about 50 million years old. Their ankle bones have a special shape, a double pulley. Otherwise only even-toed animals such as cow, pig and hippo have it. Bones and DNA tell the same story.\n\n**What does 1.2 % to the chimpanzee mean?** Of 1000 comparable letters 12 differ on average. With three billion letters that makes 36 million places. Inserted and lost sections come on top. Which places matter is still being studied.\n\n**Can every family tree be solved like this?** Mostly, but not always. If three lines split shortly after one another, some of the genes fit a different tree from the rest. In some genes we resemble the gorilla more than the chimpanzee. Bacteria even swap genes across species. Their family tree is more like a net. So people compare many genes and let the majority decide, so to speak.'
  },
  formula: {
    intro: { de: 'Wann trennten sich zwei Linien?', zh: '两条支系是什么时候分开的？', en: 'When did two lines split?' },
    eq: { de: 't = p / r', zh: 't = p / r', en: 't = p / r' },
    read: {
      de: 'Die Zeit seit der Trennung ist der gemessene Unterschied, geteilt durch die Änderung beider Linien zusammen pro Million Jahre.',
      zh: '分开至今的时间，等于测得的差异除以两条支系每百万年合计的变化。',
      en: 'The time since the split is the measured difference divided by the change of both lines together per million years.'
    },
    symbols: [
      ['t', { de: 'Zeit seit der Trennung in Millionen Jahren', zh: '分开至今的时间，单位百万年', en: 'time since the split in million years' }],
      ['p', { de: 'gemessener Unterschied in Prozent', zh: '测得的差异，百分数', en: 'measured difference in per cent' }],
      [
        'r',
        { de: 'Änderung beider Linien zusammen in Prozent je Million Jahre', zh: '两条支系合计每百万年的变化，百分数', en: 'change of both lines together in per cent per million years' }
      ]
    ],
    example: {
      de: 'Uhr stellen und ablesen:\n\n1. Eichung: Orang-Utan 3,1 %, Fossilien 14 Millionen Jahre. r = 3,1 / 14 ≈ 0,22\n\n2. Schimpanse: t = 1,2 / 0,22 ≈ 5,5 Millionen Jahre\n\n3. Wäre die Linie der Orang-Utans schon vor 16 Millionen Jahren abgezweigt, käme r ≈ 0,19 heraus und für den Schimpansen 6,3 Millionen Jahre.\n\nDie Uhr ist also nur so gut wie das Fossil, nach dem man sie stellt.',
      zh: '校准并读数：\n\n1. 校准：红毛猩猩 3.1 %，化石 14 百万年。r = 3.1 / 14 ≈ 0.22\n\n2. 黑猩猩：t = 1.2 / 0.22 ≈ 5.5 百万年\n\n3. 如果红毛猩猩那一支 16 百万年前就已分出，则 r ≈ 0.19，黑猩猩为 6.3 百万年。\n\n所以这只钟的好坏，取决于用来校准的化石。',
      en: 'Setting and reading the clock:\n\n1. Calibration: orang-utan 3.1 %, fossils 14 million years. r = 3.1 / 14 ≈ 0.22\n\n2. Chimpanzee: t = 1.2 / 0.22 ≈ 5.5 million years\n\n3. If the line of the orang-utans had already branched off 16 million years ago, r ≈ 0.19 would result, and 6.3 million years for the chimpanzee.\n\nSo the clock is only as good as the fossil by which it is set.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Was im Stammbaum nebeneinandersteht, ist nah verwandt.“', zh: '“族谱里挨着的就是近亲。”', en: '"What stands side by side in a family tree is closely related."' },
      fix: {
        de: 'Nur der letzte gemeinsame Vorfahre zählt. Äste lassen sich um jeden Knoten drehen.',
        zh: '只看最近的共同祖先。每个节点上的分枝都可以转动。',
        en: 'Only the last common ancestor counts. Branches can be turned around every node.'
      }
    },
    {
      claim: { de: '„Der Delfin ist ein Fisch.“', zh: '“海豚是鱼。”', en: '"The dolphin is a fish."' },
      fix: {
        de: 'Er atmet Luft, säugt seine Jungen und ist mit dem Flusspferd verwandt. Die Form ist an das Wasser angepasst.',
        zh: '它呼吸空气，给幼崽喂奶，和河马是亲戚。体形只是适应了水中生活。',
        en: 'It breathes air, suckles its young and is related to the hippo. Its shape is adapted to water.'
      }
    },
    {
      claim: {
        de: '„Rechts im Stammbaum stehen die höher entwickelten Arten.“',
        zh: '“族谱右边的是更高级的物种。”',
        en: '"The species on the right of a family tree are more highly developed."'
      },
      fix: {
        de: 'Alle heutigen Arten sind gleich lange unterwegs. Es gibt kein Oben und Unten.',
        zh: '今天所有物种走过的时间一样长，没有高低之分。',
        en: 'All species of today have been on their way for equally long. There is no higher and lower.'
      }
    },
    {
      claim: { de: '„50 % gemeinsame Gene mit der Banane heißt: halb Banane.“', zh: '“和香蕉有 50 % 相同的基因，就是半个香蕉。”', en: '"50 % shared genes with a banana means half a banana."' },
      fix: {
        de: 'Gemeint sind ähnliche Gene für Grundaufgaben jeder Zelle. Sie stammen von sehr alten gemeinsamen Vorfahren.',
        zh: '指的是每个细胞基本功能所需的相似基因，来自非常古老的共同祖先。',
        en: 'What is meant are similar genes for the basic tasks of every cell. They come from very old common ancestors.'
      }
    }
  ],
  life: {
    de: '**Viren verfolgen**: Bei Grippe und Corona liest man Tausende Virusproben. Der Stammbaum zeigt, woher ein Ausbruch kam und wie er sich ausbreitete.\n\n**Lebensmittel prüfen**: Ist im Döner wirklich Kalb? Ein kurzer DNA-Abschnitt verrät die Tierart, sogar nach dem Braten.\n\n**Artenschutz**: Afrikas Elefanten sind zwei Arten, Savannen- und Waldelefant. Erst die DNA machte das sicher.\n\n**Sprachen**: Auch Sprachen lassen sich so ordnen. Zählt man gemeinsame Wörter, entsteht ein Stammbaum von Deutsch, Englisch und Schwedisch.',
    zh: '**追踪病毒**：流感和新冠流行时，人们测定几千份病毒样本。族谱显示疫情从哪里来、怎样传播。\n\n**食品检验**：土耳其烤肉里真的是牛肉吗？一小段 DNA 就能说出是哪种动物，烤熟了也行。\n\n**物种保护**：非洲象其实是两个物种：草原象和森林象。靠 DNA 才最终确定。\n\n**语言**：语言也能这样归类。统计共有的词，就能画出德语、英语和瑞典语的族谱。',
    en: '**Tracking viruses**: with flu and corona thousands of virus samples are read. The family tree shows where an outbreak came from and how it spread.\n\n**Checking food**: is there really veal in the kebab? A short section of DNA reveals the animal species, even after frying.\n\n**Species protection**: Africa’s elephants are two species, savanna and forest elephant. Only DNA made this certain.\n\n**Languages**: languages can be sorted in this way, too. If you count shared words, a family tree of German, English and Swedish appears.'
  },
  quiz: [
    {
      q: {
        de: 'Drei Arten: A–B 12 Unterschiede, A–C 5, B–C 12. Welche beiden verbindet man zuerst?',
        zh: '三个物种：A–B 有 12 处差异，A–C 5 处，B–C 12 处。先连哪两个？',
        en: 'Three species: A–B 12 differences, A–C 5, B–C 12. Which two are joined first?'
      },
      options: [{ de: 'A und B', zh: 'A 和 B', en: 'A and B' }, { de: 'B und C', zh: 'B 和 C', en: 'B and C' }, { de: 'A und C', zh: 'A 和 C', en: 'A and C' }],
      answer: 2,
      explain: { de: 'Der kleinste Unterschied gehört zur jüngsten Trennung.', zh: '差异最小的一对分开得最晚。', en: 'The smallest difference belongs to the most recent split.' }
    },
    {
      q: {
        de: 'Zwei Arten trennten sich vor 40 Millionen Jahren und unterscheiden sich um 12 %. Wie stark änderte sich jede einzelne Linie pro Million Jahre?',
        zh: '两个物种 4000 万年前分开，相差 12 %。每条支系每百万年改变多少？',
        en: 'Two species split 40 million years ago and differ by 12 %. How much did each single line change per million years?'
      },
      options: [{ de: '0,30 %', zh: '0.30 %', en: '0.30 %' }, { de: '0,15 %', zh: '0.15 %', en: '0.15 %' }, { de: '0,60 %', zh: '0.60 %', en: '0.60 %' }],
      answer: 1,
      explain: {
        de: '12 % / 40 = 0,30 % für beide Linien zusammen, je Linie die Hälfte.',
        zh: '12 % / 40 = 0.30 %，是两条支系合计，每条是一半。',
        en: '12 % / 40 = 0.30 % for both lines together, half of it per line.'
      }
    },
    {
      q: {
        de: 'Warum eignen sich Abschnitte ohne Aufgabe besonders gut als Uhr?',
        zh: '为什么没有功能的区段特别适合当钟？',
        en: 'Why are sections without a task especially suitable as a clock?'
      },
      options: [
        { de: 'Dort sammeln sich Fehler an, ohne dass die Auslese eingreift.', zh: '那里的差错不断积累，不受选择干预。', en: 'Mistakes collect there without selection stepping in.' },
        { de: 'Dort gibt es keine Kopierfehler.', zh: '那里没有复制差错。', en: 'There are no copying mistakes there.' },
        { de: 'Sie sind bei allen Arten gleich.', zh: '它们在所有物种中都相同。', en: 'They are the same in all species.' }
      ],
      answer: 0,
      explain: {
        de: 'In wichtigen Genen verschwinden viele Änderungen wieder, weil sie schaden.',
        zh: '重要基因中的许多改变因为有害而又消失。',
        en: 'In important genes many changes vanish again because they do harm.'
      }
    }
  ],
  ledger: [
    { v: 5.5, calc: () => 1.2 / 0.22, note: 'rounded' },
    { v: 7.3, calc: () => 1.6 / 0.22, note: 'rounded' },
    { v: 14.1, calc: () => 3.1 / 0.22, note: 'rounded' },
    { v: 29.5, calc: () => 6.5 / 0.22, note: 'rounded' },
    { v: 0.22, calc: () => 3.1 / 14, note: 'rounded' },
    { v: 0.11, calc: () => 0.22 / 2, note: undefined },
    { v: 0.19, calc: () => 3.1 / 16, note: 'rounded' },
    { v: 6.3, calc: () => 1.2 / 0.19, note: 'rounded' },
    { v: 12, calc: () => 1000 * 0.012, note: undefined },
    { v: 36, calc: () => 3000 * 0.012, note: undefined },
    { v: 0.3, calc: () => 12 / 40, note: undefined },
    { v: 0.15, calc: () => 0.3 / 2, note: undefined }
  ]
});
