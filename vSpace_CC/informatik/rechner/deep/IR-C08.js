/* IR-C08 · Wissen: Cache */
Lab.deep({
  id: 'IR-C08',
  lead: {
    de: 'Rechnen geht heute fast umsonst. Teuer ist das Holen. Darum hebt ein Computer in seiner Nähe auf, was er gleich noch einmal brauchen könnte.',
    zh: '今天，计算几乎不花代价，贵的是取数据。所以计算机把可能马上还要用的东西存在手边。',
    en: 'Computing is almost free today. What is expensive is fetching. That is why a computer keeps close by what it might need again in a moment.'
  },
  seen: {
    de: '64 Zahlen gelesen, immer dieselben:\n\n<table><tr><th>Reihenfolge</th><th>Platz im Cache</th><th>Wege zum Speicher</th><th>Zeit</th></tr><tr><td>Zeile für Zeile</td><td>4 Blöcke</td><td>16</td><td>1648 ns</td></tr><tr><td>Spalte für Spalte</td><td>4 Blöcke</td><td>64</td><td>6400 ns</td></tr><tr><td>Spalte für Spalte</td><td>8 Blöcke</td><td>16</td><td>1648 ns</td></tr></table>\n\nUnd gedehnt auf 1 ns = 1 Sekunde: Cache 1 Sekunde, Arbeitsspeicher 1 Minute 40, SSD 28 Stunden, Festplatte 116 Tage.',
    zh: '读 64 个数，始终是同样的数：\n\n<table><tr><th>顺序</th><th>缓存容量</th><th>跑内存次数</th><th>时间</th></tr><tr><td>一行一行</td><td>4 块</td><td>16</td><td>1648 ns</td></tr><tr><td>一列一列</td><td>4 块</td><td>64</td><td>6400 ns</td></tr><tr><td>一列一列</td><td>8 块</td><td>16</td><td>1648 ns</td></tr></table>\n\n放大到 1 ns = 1 秒：缓存 1 秒，内存 1 分 40 秒，固态硬盘 28 小时，机械硬盘 116 天。',
    en: '64 numbers read, always the same ones:\n\n<table><tr><th>order</th><th>room in the cache</th><th>trips to memory</th><th>time</th></tr><tr><td>row by row</td><td>4 blocks</td><td>16</td><td>1648 ns</td></tr><tr><td>column by column</td><td>4 blocks</td><td>64</td><td>6400 ns</td></tr><tr><td>column by column</td><td>8 blocks</td><td>16</td><td>1648 ns</td></tr></table>\n\nAnd stretched to 1 ns = 1 second: cache 1 second, main memory 1 minute 40, SSD 28 hours, hard disk 116 days.'
  },
  why: {
    de: '**Warum ist der Arbeitsspeicher so langsam?** Zum Teil, weil er weiter weg ist. In einer Nanosekunde kommt selbst Licht nur 30 cm weit, und Signale im Kupfer sind langsamer. Der größere Grund ist die Bauart. Im Arbeitsspeicher steckt jedes Bit in einem winzigen Ladungsspeicher, der erst mühsam ausgelesen werden muss.\n\n**Und der Cache?** Dort hält eine kleine Schaltung aus meist sechs Transistoren jedes Bit fest. Sie antwortet sofort, braucht aber viel mehr Platz. Darum hat ein Laptop vielleicht 16 Gigabyte Arbeitsspeicher, aber nur einige Megabyte [[cache_info|Cache]].\n\n**Warum bringt er gleich einen ganzen Block mit?** Weil Programme meist der Reihe nach lesen: Musik, Texte, Bilder, Befehle. Der Weg ist das Teure, nicht die Menge. Wer schon im Keller ist, holt ja auch nicht nur eine Kartoffel.\n\n**Warum behält er Benutztes noch eine Weile?** Weil Programme sich wiederholen. In einer [[schleife|Schleife]] werden dieselben Befehle tausendmal gebraucht. Beide Gewohnheiten zusammen heißen **Lokalität**: Was nebenan liegt und was eben dran war, wird wahrscheinlich bald gebraucht.\n\n**Wie liegt eine Tabelle im Speicher?** Speicher ist eine einzige lange Reihe. Die Tabelle wird Zeile für Zeile hineingelegt. Zwei Zahlen nebeneinander sind also echte Nachbarn. Zwei Zahlen untereinander liegen 8 Plätze auseinander und damit in verschiedenen Blöcken.\n\n**Warum trifft beim Lesen in Spalten keine einzige Zahl?** Eine Spalte berührt 8 Blöcke, der Cache fasst aber nur 4. Beim fünften fliegt der erste hinaus. Wenn die zweite Spalte beginnt und den ersten Block noch einmal bräuchte, ist er längst weg. So geht es bei jeder Zahl: Der Cache wirft immer genau das weg, was als Nächstes dran wäre.\n\n**Warum hilft dann ein doppelt so großer Cache so gewaltig?** Weil jetzt gerade eine ganze Spalte hineinpasst. Solche Sprünge gibt es oft: Passt es knapp nicht, ist alles langsam. Passt es knapp, ist alles schnell. Deshalb zerlegen Programmierer große Tabellen in Kacheln, die in den Cache passen.\n\n**Woher weiß der Cache, was er wegwerfen soll?** Am besten das, was am spätesten wieder gebraucht wird. Aber die Zukunft kennt er nicht. Er nimmt das, was am längsten nicht benutzt wurde. Meistens ist das eine gute Vermutung.\n\n**Gibt es nur einen Cache?** Nein, meist drei Stufen. Die erste ist winzig und antwortet in etwa einer Nanosekunde. Die dritte ist hundertmal größer und braucht rund zehnmal so lange. Erst danach kommt der Arbeitsspeicher.\n\n**Merkt ein Programm, dass es den Cache gibt?** Das Ergebnis ist mit und ohne Cache gleich. Nur die Zeit unterscheidet sich. Wer schnelle Programme schreiben will, muss deshalb wissen, in welcher Reihenfolge er auf Daten zugreift, nicht nur, wie viele Rechenschritte er macht.\n\n**Und was passiert beim Schreiben?** Ändert der Prozessor eine Zahl, steht der neue Wert zuerst nur im Cache. Bei mehreren Kernen könnte ein anderer noch den alten haben. Darum melden sich die Caches gegenseitig: „Deine Kopie ist veraltet!“',
    zh: '**内存为什么这么慢？** 一部分是因为离得远。一纳秒里，连光也只能走 30 cm，铜线里的信号更慢。更主要的原因是构造：内存里每个比特存在一个极小的电荷存储单元里，要费一番工夫才能读出来。\n\n**那缓存呢？** 那里每个比特由一个小电路保持，通常是六个晶体管。它马上就能回答，但占的地方大得多。所以一台笔记本可能有 16 GB 内存，[[cache_info|缓存]]却只有几 MB。\n\n**为什么一次带来一整块？** 因为程序大多按顺序读：音乐、文字、图像、指令。贵的是跑这一趟，不是带多少。已经到了地窖，也不会只拿一个土豆上来。\n\n**用过的为什么还要留一会儿？** 因为程序会重复。在[[schleife|循环]]里，同样的指令要用上千次。这两种习惯合起来叫**局部性**：旁边的，和刚刚用过的，很可能马上又要用。\n\n**表格在内存里是怎样放的？** 内存是长长的一排。表格一行接一行地放进去。所以左右相邻的两个数是真正的邻居，上下相邻的两个数却隔着 8 个位置，也就在不同的块里。\n\n**按列读时为什么一个也没命中？** 一列会碰到 8 块，缓存却只放得下 4 块。来第五块时，第一块就被扔掉。等到第二列开始、又要用第一块时，它早就不在了。每个数都是如此：缓存扔掉的，总恰好是下一个要用的。\n\n**那么缓存加倍，为什么帮助这么大？** 因为现在正好放得下一整列。这样的跳变很常见：差一点放不下，全都慢；刚好放得下，全都快。所以程序员把大表格切成能放进缓存的小块。\n\n**缓存怎么知道该扔哪个？** 最好扔最晚才会再用的。但它不知道未来，于是扔掉最久没用过的。多数时候，这是个不错的猜测。\n\n**只有一个缓存吗？** 不，通常有三级。第一级极小，大约一纳秒就回答。第三级大一百倍，时间约为十倍。再往后才是内存。\n\n**程序能察觉缓存的存在吗？** 有没有缓存，结果都一样，只有时间不同。所以要写出快的程序，不只要知道有多少步计算，还要知道按什么顺序取数据。\n\n**写入时会怎样？** 处理器改了一个数，新值先只在缓存里。有好几个核心时，另一个核心手里可能还是旧值。所以各个缓存会互相通知：“你那份过期了！”',
    en: '**Why is main memory so slow?** Partly because it is further away. In a nanosecond even light gets only 30 cm far, and signals in copper are slower. The bigger reason is the way it is built. In main memory every bit sits in a tiny store of charge that first has to be read out laboriously.\n\n**And the cache?** There a small circuit, usually of six transistors, holds each bit. It answers at once but needs much more room. That is why a laptop perhaps has 16 gigabytes of main memory but only a few megabytes of [[cache_info|cache]].\n\n**Why does it bring a whole block along straight away?** Because programs mostly read in order: music, texts, pictures, instructions. The trip is the expensive part, not the amount. If you are in the cellar anyway, you do not fetch only one potato.\n\n**Why does it keep what has been used for a while?** Because programs repeat themselves. In a [[schleife|loop]] the same instructions are needed a thousand times. Both habits together are called **locality**: what lies next door and what was just used will probably be needed soon.\n\n**How does a table lie in memory?** Memory is one single long row. The table is put in row by row. So two numbers side by side are real neighbours. Two numbers one below the other lie 8 places apart and thus in different blocks.\n\n**Why is not a single number a hit when reading in columns?** A column touches 8 blocks, but the cache holds only 4. At the fifth the first is thrown out. When the second column begins and would need the first block again, it is long gone. It is like this with every number: the cache always throws away exactly what would be next.\n\n**Why does a cache twice as large help so enormously then?** Because now a whole column just fits in. There are often such jumps: if it just fails to fit, everything is slow. If it just fits, everything is fast. That is why programmers cut large tables into tiles that fit into the cache.\n\n**How does the cache know what to throw away?** Ideally what is needed again latest. But it does not know the future. It takes what has not been used for the longest time. Usually that is a good guess.\n\n**Is there only one cache?** No, there are usually three levels. The first is tiny and answers in about a nanosecond. The third is a hundred times larger and takes about ten times as long. Only after that comes main memory.\n\n**Does a program notice that there is a cache?** The result is the same with and without a cache. Only the time differs. So whoever wants to write fast programs has to know in which order they reach for data, not only how many steps of calculation they make.\n\n**And what happens when writing?** If the processor changes a number, the new value is at first only in the cache. With several cores another one could still have the old value. That is why the caches inform each other: "Your copy is out of date!"'
  },
  formula: {
    intro: { de: 'Wie lange dauert ein Zugriff im Durchschnitt?', zh: '平均一次访问要多久？', en: 'How long does an access take on average?' },
    eq: {
      de: 'mittlere Zeit = (Treffer · 1 ns + Fehlgriffe · 100 ns) : Zugriffe',
      zh: '平均时间 = (命中 · 1 ns + 未命中 · 100 ns) : 访问次数',
      en: 'mean time = (hits · 1 ns + misses · 100 ns) : accesses'
    },
    read: {
      de: 'Zähle Treffer und Fehlgriffe, multipliziere mit ihren Zeiten und teile durch die Zahl aller Zugriffe.',
      zh: '数出命中和未命中的次数，各乘上时间，再除以访问总次数。',
      en: 'Count hits and misses, multiply by their times and divide by the number of all accesses.'
    },
    symbols: [
      [{ de: 'Treffer', zh: '命中', en: 'hit' }, { de: 'die Zahl liegt schon im Cache', zh: '这个数已经在缓存里', en: 'the number is already in the cache' }],
      [{ de: 'Fehlgriff', zh: '未命中', en: 'miss' }, { de: 'sie muss aus dem Speicher geholt werden', zh: '必须到内存里去取', en: 'it has to be fetched from memory' }]
    ],
    example: {
      de: 'Ein Programm greift 1000-mal zu. 95 % sind Treffer.\n\n1. 950 Treffer · 1 ns = 950 ns\n\n2. 50 Fehlgriffe · 100 ns = 5000 ns\n\n3. Zusammen 5950 ns, im Mittel 5,95 ns\n\n4. Mit 99 % Treffern: 990 + 10 · 100 = 1990 ns, im Mittel 1,99 ns\n\nNur 4 Prozentpunkte mehr Treffer, und das Programm ist fast dreimal so schnell. Die wenigen Fehlgriffe bestimmen die Zeit.',
      zh: '一个程序访问 1000 次，95 % 命中。\n\n1. 950 次命中 · 1 ns = 950 ns\n\n2. 50 次未命中 · 100 ns = 5000 ns\n\n3. 一共 5950 ns，平均 5.95 ns\n\n4. 命中率 99 % 时：990 + 10 · 100 = 1990 ns，平均 1.99 ns\n\n命中率只多 4 个百分点，程序就快了将近三倍。决定时间的是那少数几次未命中。',
      en: 'A program makes 1000 accesses. 95 % are hits.\n\n1. 950 hits · 1 ns = 950 ns\n\n2. 50 misses · 100 ns = 5000 ns\n\n3. Together 5950 ns, on average 5.95 ns\n\n4. With 99 % hits: 990 + 10 · 100 = 1990 ns, on average 1.99 ns\n\nOnly 4 percentage points more hits, and the program is almost three times as fast. The few misses decide the time.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Gleich viele Zahlen lesen dauert immer gleich lang.“', zh: '“读同样多的数，时间总是一样。”', en: '"Reading equally many numbers always takes equally long."' },
      fix: {
        de: 'Es kommt auf die Reihenfolge an: 1648 oder 6400 ns für dieselben 64 Zahlen.',
        zh: '要看顺序：同样 64 个数，可能是 1648 ns，也可能是 6400 ns。',
        en: 'It depends on the order: 1648 or 6400 ns for the same 64 numbers.'
      }
    },
    {
      claim: { de: '„Mehr Arbeitsspeicher macht jedes Programm schneller.“', zh: '“内存越大，每个程序越快。”', en: '"More main memory makes every program faster."' },
      fix: {
        de: 'Nur wenn er vorher nicht gereicht hat. An der Zeit pro Zugriff ändert sich nichts.',
        zh: '只有原来不够用时才行。每次访问的时间并没有变。',
        en: 'Only if there was not enough before. The time per access does not change.'
      }
    },
    {
      claim: { de: '„Der Cache muss vom Programm gefüllt werden.“', zh: '“缓存要由程序来填。”', en: '"The cache has to be filled by the program."' },
      fix: { de: 'Der Prozessor macht das von selbst, bei jedem Zugriff.', zh: '处理器会自动完成，每次访问都这样。', en: 'The processor does this by itself, at every access.' }
    },
    {
      claim: { de: '„95 % Treffer sind fast so gut wie 100 %.“', zh: '“95 % 命中和 100 % 差不多。”', en: '"95 % hits are almost as good as 100 %."' },
      fix: {
        de: 'Im Beispiel wird daraus fast das Sechsfache der Zeit, weil jeder Fehlgriff so teuer ist.',
        zh: '在例子里，时间几乎是六倍，因为每次未命中都太贵了。',
        en: 'In the example this makes almost six times the time, because every miss is so expensive.'
      }
    }
  ],
  life: {
    de: '**Vokabeln.** Häufige Wörter hast du im Kopf, seltene schlägst du nach. Hast du eins nachgeschlagen, behältst du es eine Weile. Das ist ein Cache.\n\n**Kochen.** Leg vor dem Kochen alle Zutaten auf die Arbeitsfläche. Miss einmal, wie viele Gänge zum Kühlschrank du dadurch sparst.\n\n**Browser.** Öffne eine Webseite mit vielen Bildern zweimal und stoppe die Zeit. Lösche dann den Browser-Cache und versuche es noch einmal.\n\n**Aufräumen mit Köpfchen.** Was du täglich brauchst, kommt nach vorn. Was du ein Jahr nicht angefasst hast, darf in den Keller. Genau nach dieser Regel arbeitet der Cache.',
    zh: '**背单词。** 常用词在脑子里，少见的要查。查过之后会记住一阵子。这就是缓存。\n\n**做饭。** 做饭前把所有材料放到台面上，算算这样少跑了几趟冰箱。\n\n**浏览器。** 把一个图片很多的网页打开两次，记下时间。然后清空浏览器缓存，再试一次。\n\n**聪明地收拾。** 每天要用的放在前面，一年没碰过的可以放进地下室。缓存正是按这条规则工作的。',
    en: '**Vocabulary.** You have frequent words in your head, rare ones you look up. Once you have looked one up, you keep it for a while. That is a cache.\n\n**Cooking.** Before cooking put all the ingredients on the worktop. Measure for once how many trips to the fridge you save by this.\n\n**Browser.** Open a web page with many pictures twice and take the time. Then clear the browser cache and try it again.\n\n**Clever tidying.** What you need every day comes to the front. What you have not touched for a year may go to the cellar. The cache works by exactly this rule.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Programm macht 100 Zugriffe, 90 sind Treffer (1 ns), 10 Fehlgriffe (100 ns). Wie lange dauert es zusammen?',
        zh: '一个程序访问 100 次，90 次命中（1 ns），10 次未命中（100 ns）。一共多久？',
        en: 'A program makes 100 accesses, 90 are hits (1 ns), 10 misses (100 ns). How long does it take altogether?'
      },
      options: [{ de: '100 ns', zh: '100 ns', en: '100 ns' }, { de: '1090 ns', zh: '1090 ns', en: '1090 ns' }, { de: '10 000 ns', zh: '10 000 ns', en: '10,000 ns' }],
      answer: 1,
      explain: { de: '90 + 1000 = 1090', zh: '90 + 1000 = 1090', en: '90 + 1000 = 1090' }
    },
    {
      q: {
        de: 'Welche Gewohnheit von Programmen nutzt der Cache aus, wenn er ganze Blöcke holt?',
        zh: '缓存一次取一整块，利用了程序的什么习惯？',
        en: 'Which habit of programs does the cache use when it fetches whole blocks?'
      },
      options: [
        { de: 'Sie lesen oft Daten, die nebeneinanderliegen.', zh: '它们经常读相邻的数据。', en: 'They often read data that lie side by side.' },
        { de: 'Sie brauchen selten zweimal dasselbe.', zh: '它们很少两次用到同样的东西。', en: 'They seldom need the same thing twice.' },
        { de: 'Sie rechnen immer mit kleinen Zahlen.', zh: '它们总是用小的数计算。', en: 'They always calculate with small numbers.' }
      ],
      answer: 0,
      explain: { de: 'So sind die Nachbarn schon da, wenn sie gebraucht werden.', zh: '这样要用邻居时，它们已经在了。', en: 'So the neighbours are already there when they are needed.' }
    },
    {
      q: {
        de: 'Eine Spalte berührt 8 Blöcke. Wie viele muss der Cache mindestens fassen, damit das Lesen in Spalten schnell wird?',
        zh: '一列会碰到 8 块。缓存至少要放得下几块，按列读才会快？',
        en: 'A column touches 8 blocks. How many must the cache hold at least so that reading in columns becomes fast?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '7', zh: '7', en: '7' }, { de: '8', zh: '8', en: '8' }],
      answer: 2,
      explain: {
        de: 'Schon mit 7 fliegt immer genau der Block hinaus, der als Nächster dran ist.',
        zh: '就算有 7 块，被扔掉的也总恰好是下一个要用的。',
        en: 'Even with 7 it is always exactly the block that is next that gets thrown out.'
      }
    }
  ],
  ledger: [
    { v: 1648, calc: () => 16 * 100 + 48, note: '' },
    { v: 6400, calc: () => 64 * 100, note: '' },
    { v: 5000, calc: () => 50 * 100, note: '' },
    { v: 5950, calc: () => 950 + 5000, note: '' },
    { v: 5.95, calc: () => 5950 / 1000, note: '' },
    { v: 1990, calc: () => 990 + 1000, note: '' },
    { v: 1.99, calc: () => 1990 / 1000, note: '' },
    { v: 1090, calc: () => 90 + 1000, note: '' },
    { v: 30, calc: () => 299792458 * 1e-9 * 100, note: 'cm' },
    { v: 28, calc: () => 100000 / 3600, note: 'hours, rounded' },
    { v: 116, calc: () => 1e7 / 86400, note: 'days, rounded' },
    { v: 100, calc: () => 60 + 40, note: 's' }
  ]
});
