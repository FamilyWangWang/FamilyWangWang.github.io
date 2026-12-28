/* IN-C09 · Wissen: Rucksackproblem */
Lab.deep({
  id: 'IN-C09',
  lead: {
    de: 'Begrenzter Platz, viele Wünsche: Was nimmt man mit? Die schnelle Antwort ist oft nicht die beste, und die beste zu finden kann sehr lange dauern.',
    zh: '空间有限，想要的很多：带什么？快速的答案往往不是最好的，而要找出最好的可能非常费时间。',
    en: 'Limited room, many wishes: what do you take with you? The quick answer is often not the best, and finding the best can take very long.'
  },
  seen: {
    de: 'Vier Dinge, ein Rucksack für 10 kg:\n\n<table><tr><th>Ding</th><th>kg</th><th>Wert</th><th>Wert pro kg</th></tr><tr><td>Kamera</td><td>6</td><td>30 €</td><td>5,0 €</td></tr><tr><td>Laptop</td><td>5</td><td>24 €</td><td>4,8 €</td></tr><tr><td>Werkzeug</td><td>5</td><td>23 €</td><td>4,6 €</td></tr><tr><td>Buch</td><td>3</td><td>9 €</td><td>3,0 €</td></tr></table>\n\nGierig gepackt: Kamera und Buch, 39 €. Das Beste aus allen 16 Auswahlen: Laptop und Werkzeug, 47 €.',
    zh: '四件物品，背包承重 10 kg：\n\n<table><tr><th>物品</th><th>kg</th><th>价值</th><th>每 kg 价值</th></tr><tr><td>相机</td><td>6</td><td>30 欧元</td><td>5.0 欧元</td></tr><tr><td>笔记本电脑</td><td>5</td><td>24 欧元</td><td>4.8 欧元</td></tr><tr><td>工具</td><td>5</td><td>23 欧元</td><td>4.6 欧元</td></tr><tr><td>书</td><td>3</td><td>9 欧元</td><td>3.0 欧元</td></tr></table>\n\n贪心装法：相机和书，39 欧元。16 种组合中最好的：笔记本和工具，47 欧元。',
    en: 'Four things, a rucksack for 10 kg:\n\n<table><tr><th>thing</th><th>kg</th><th>value</th><th>value per kg</th></tr><tr><td>camera</td><td>6</td><td>€30</td><td>€5.0</td></tr><tr><td>laptop</td><td>5</td><td>€24</td><td>€4.8</td></tr><tr><td>tools</td><td>5</td><td>€23</td><td>€4.6</td></tr><tr><td>book</td><td>3</td><td>€9</td><td>€3.0</td></tr></table>\n\nPacked greedily: camera and book, €39. The best of all 16 selections: laptop and tools, €47.'
  },
  why: {
    de: '**Warum scheitert das gierige Packen?** Es schaut nur auf den Wert pro Kilogramm. Die Kamera ist dort die beste, aber sie lässt eine Lücke von 4 kg, in die nichts Gutes mehr passt. Leerer Platz bringt nichts ein. Das [[gieriges_verfahren|gierige Verfahren]] sieht diese Lücke erst, wenn es zu spät ist, denn zurücknehmen darf es nichts.\n\n**Klappt es manchmal doch?** Ja, wenn man teilen darf. Verkaufte man statt Kamera und Laptop Reis und Nüsse, könnte man die Lücke mit dem Nächstbesten auffüllen. Dann ist gierig sogar **immer** das Beste. Erst das „ganz oder gar nicht“ macht die Aufgabe schwer.\n\n**Warum gibt es genau 16 Auswahlen?** Für jedes Ding gibt es zwei Antworten: drin oder draußen. Mit jedem Ding mehr verdoppelt sich die Zahl. Man kann jede Auswahl als Reihe aus Nullen und Einsen schreiben. 0110 heißt: Kamera nein, Laptop ja, Werkzeug ja, Buch nein. Die Auswahlen durchzählen heißt also einfach, binär zu zählen.\n\n**Wie schlimm ist das Verdoppeln?** Mit 30 Dingen ist es über eine Milliarde Auswahlen, das schafft ein Computer in Sekunden. Mit 60 Dingen dauert es bei einer Milliarde pro Sekunde rund 37 Jahre. Mit 100 Dingen reicht das Alter des Weltalls nicht.\n\n**Hilft ein schnellerer Computer?** Kaum. Ein doppelt so schneller schafft in derselben Zeit genau **ein** Ding mehr. Gegen das Verdoppeln kommt man nicht mit Kraft an, nur mit einer besseren Idee.\n\n**Wie geht es besser?** Man fragt nicht gleich nach 10 kg, sondern der Reihe nach: Was ist das Beste für 1 kg, für 2 kg, für 3 kg? Und zwar zuerst nur mit der Kamera, dann mit Kamera und Laptop und so weiter. Jede Antwort schreibt man in eine Tabelle. Für ein neues Ding muss man dann nur zwei Zahlen vergleichen: ohne das Ding oder mit ihm.\n\n**Warum ist das so viel schneller?** Weil nichts doppelt gerechnet wird. Für 100 Dinge und 1000 kg hat die Tabelle 100 000 Felder. Das ist in einem Augenblick erledigt. Diese Technik heißt **dynamische Programmierung**. Sie hilft immer, wenn sich eine große Aufgabe aus kleinen gleicher Art zusammensetzt.\n\n**Ist das Problem damit gelöst?** Nur, solange die Gewichte kleine ganze Zahlen sind. Wiegt man auf das Milligramm genau, wird die Tabelle riesig. Ein Verfahren, das für alle Fälle schnell ist, kennt bis heute niemand.\n\n**Was macht man in der Praxis?** Man packt gierig und verbessert dann: Tausche ein Ding gegen ein anderes, solange es sich lohnt. Oder man lässt beim Durchprobieren ganze Gruppen weg. Wenn selbst mit dem besten Rest höchstens 40 € herauskommen und man schon 47 € hat, braucht man dort nicht weiterzusuchen.\n\n**Hat das etwas mit Verschlüsselung zu tun?** Ja, 1978 baute man ein Geheimverfahren aus schweren Rucksäcken: Wer den Trick kannte, konnte leicht packen, alle anderen nicht. Wenige Jahre später wurde es geknackt. Nicht jede schwer aussehende Aufgabe ist auch wirklich schwer.',
    zh: '**贪心装法为什么失败？** 它只看每千克的价值。相机在这方面最好，却留下 4 kg 的空隙，再也装不进什么好东西。空着的地方不值钱。[[gieriges_verfahren|贪心算法]]发现这个空隙时已经太晚了，因为它不能把东西再拿出来。\n\n**它有时也行得通吗？** 行，只要允许分割。如果装的不是相机和笔记本，而是大米和坚果，就能用次好的东西把空隙填满。这时贪心**总是**最好的。正是“要么整件，要么不拿”让问题变难了。\n\n**为什么正好是 16 种组合？** 每件物品有两种答案：装或不装。每多一件，数目就翻倍。每种组合可以写成一串 0 和 1。0110 就是：相机不要，笔记本要，工具要，书不要。所以把组合逐一数过去，其实就是在用二进制数数。\n\n**翻倍有多可怕？** 30 件物品有十亿多种组合，计算机几秒就能算完。60 件时，每秒算十亿种也要大约 37 年。100 件时，宇宙的年龄都不够用。\n\n**更快的计算机有用吗？** 几乎没用。快一倍的计算机，在同样时间里只能多处理**一件**物品。对付翻倍，光靠力气不行，得靠更好的主意。\n\n**怎样做更好？** 不直接问 10 kg 怎么装，而是依次问：1 kg 最好怎么装？2 kg 呢？3 kg 呢？先只用相机，再用相机和笔记本，依此类推。每个答案都记进表里。来了一件新物品，只要比较两个数：不装它，或装它。\n\n**为什么快这么多？** 因为没有重复计算。100 件物品、1000 kg，表格有 100 000 格，一眨眼就填完了。这种技术叫**动态规划**。只要大问题能由同类的小问题拼成，它就有用。\n\n**问题就这样解决了吗？** 只有重量是不大的整数时才行。如果精确到毫克，表格就大得吓人。对所有情况都快的方法，至今没有人知道。\n\n**实际中怎么做？** 先贪心地装，再改进：只要划算，就用一件换另一件。或者在逐个尝试时整组跳过。如果某一组就算剩下的全选最好，也最多 40 欧元，而手里已经有 47 欧元，那里就不用再找了。\n\n**这和加密有关系吗？** 有。1978 年，有人用很难的背包问题设计了一种加密方法：知道窍门的人很容易装，别人都不行。没过几年它就被破解了。看起来很难的问题，不一定真的难。',
    en: '**Why does greedy packing fail?** It looks only at the value per kilogram. The camera is the best there, but it leaves a gap of 4 kg into which nothing good fits any more. Empty room earns nothing. The [[gieriges_verfahren|greedy method]] sees this gap only when it is too late, because it may not take anything back.\n\n**Does it work sometimes after all?** Yes, if you may divide things. If you packed rice and nuts instead of camera and laptop, you could fill the gap with the next best. Then greedy is even **always** the best. Only the "all or nothing" makes the task hard.\n\n**Why are there exactly 16 selections?** For every thing there are two answers: in or out. With every further thing the number doubles. You can write every selection as a row of zeros and ones. 0110 means: camera no, laptop yes, tools yes, book no. So counting through the selections simply means counting in binary.\n\n**How bad is the doubling?** With 30 things there are over a billion selections, a computer manages that in seconds. With 60 things it takes around 37 years at a billion per second. With 100 things the age of the universe is not enough.\n\n**Does a faster computer help?** Hardly. One that is twice as fast manages exactly **one** more thing in the same time. You cannot beat doubling with strength, only with a better idea.\n\n**How can it be done better?** You do not ask about 10 kg straight away but in turn: what is the best for 1 kg, for 2 kg, for 3 kg? And first only with the camera, then with camera and laptop, and so on. You write every answer into a table. For a new thing you then only need to compare two numbers: without the thing or with it.\n\n**Why is this so much faster?** Because nothing is calculated twice. For 100 things and 1000 kg the table has 100,000 fields. That is done in an instant. This technique is called **dynamic programming**. It helps whenever a large task is made up of small ones of the same kind.\n\n**Is the problem solved then?** Only as long as the weights are small whole numbers. If you weigh to the milligram, the table becomes huge. To this day nobody knows a method that is fast in all cases.\n\n**What do people do in practice?** They pack greedily and then improve: swap one thing for another as long as it pays. Or they leave out whole groups when trying things. If even with the best of the rest at most €40 comes out and you already have €47, you need not go on searching there.\n\n**Does this have anything to do with encryption?** Yes, in 1978 a secret method was built from hard rucksacks: whoever knew the trick could pack easily, all the others could not. A few years later it was cracked. Not every task that looks hard really is hard.'
  },
  formula: {
    intro: { de: 'Die Regel für jedes Feld der Tabelle:', zh: '表格中每一格的规则：', en: 'The rule for every field of the table:' },
    eq: {
      de: 'Bestes(G) = das Größere von: Bestes ohne das Ding(G)   und   Wert + Bestes ohne das Ding(G − Gewicht)',
      zh: '最好(G) = 两者中较大的：不含它的最好(G)   和   价值 + 不含它的最好(G − 重量)',
      en: 'best(W) = the larger of: best without the thing(W)   and   value + best without the thing(W − weight)'
    },
    read: {
      de: 'Entweder du lässt das Ding weg. Oder du nimmst es, bekommst seinen Wert und füllst den Rest so gut wie möglich.',
      zh: '要么不装它；要么装上，得到它的价值，再把剩下的空间装得尽量好。',
      en: 'Either you leave the thing out. Or you take it, get its value and fill the rest as well as possible.'
    },
    symbols: [
      [{ de: 'G', zh: 'G', en: 'W' }, { de: 'wie viel der Rucksack in diesem Feld tragen darf', zh: '这一格里背包允许的重量', en: 'how much the rucksack may carry in this field' }],
      [
        { de: 'Bestes ohne das Ding', zh: '不含它的最好', en: 'best without the thing' },
        { de: 'steht schon in der Zeile darüber', zh: '在上一行已经写好了', en: 'is already in the row above' }
      ]
    ],
    example: {
      de: 'Ein kleiner Rucksack für 5 kg. Es gibt A: 2 kg, 3 €. B: 3 kg, 4 €. C: 4 kg, 6 €.\n\n1. Nur A: ab 2 kg jeweils 3 €\n\n2. A und B, für 5 kg: ohne B 3 €, mit B 4 € plus Bestes für 2 kg, also 4 + 3 = 7 €\n\n3. Mit C, für 5 kg: ohne C 7 €, mit C 6 € plus Bestes für 1 kg, also 6 + 0 = 6 €\n\n4. Das Größere ist 7 €: A und B\n\nGierig wäre C mit 1,5 € pro kg gleichauf mit A gewesen. Wer mit C anfängt, bleibt bei 6 €.',
      zh: '一个 5 kg 的小背包。A：2 kg，3 欧元。B：3 kg，4 欧元。C：4 kg，6 欧元。\n\n1. 只有 A：从 2 kg 起都是 3 欧元\n\n2. A 和 B，5 kg：不装 B 是 3 欧元；装 B 是 4 欧元加上 2 kg 的最好值，即 4 + 3 = 7 欧元\n\n3. 加上 C，5 kg：不装 C 是 7 欧元；装 C 是 6 欧元加上 1 kg 的最好值，即 6 + 0 = 6 欧元\n\n4. 较大的是 7 欧元：A 和 B\n\n用贪心法，C 每 kg 1.5 欧元，和 A 并列第一。先拿 C 的话，就停在 6 欧元。',
      en: 'A small rucksack for 5 kg. There are A: 2 kg, €3. B: 3 kg, €4. C: 4 kg, €6.\n\n1. Only A: from 2 kg on €3 each time\n\n2. A and B, for 5 kg: without B €3, with B €4 plus the best for 2 kg, that is 4 + 3 = €7\n\n3. With C, for 5 kg: without C €7, with C €6 plus the best for 1 kg, that is 6 + 0 = €6\n\n4. The larger is €7: A and B\n\nGreedily, C with €1.5 per kg would have been level with A. Whoever starts with C stays at €6.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Wertvollste muss auf jeden Fall mit.“', zh: '“最值钱的一定要带上。”', en: '"The most valuable thing has to come in any case."' },
      fix: {
        de: 'Die Kamera war mit 30 € das wertvollste Stück und fehlte in der besten Auswahl.',
        zh: '相机值 30 欧元，是最值钱的，却不在最好的组合里。',
        en: 'The camera was the most valuable item at €30 and was missing from the best selection.'
      }
    },
    {
      claim: { de: '„Der vollste Rucksack ist der beste.“', zh: '“装得最满的背包最好。”', en: '"The fullest rucksack is the best."' },
      fix: {
        de: 'Es zählt der Wert. Manchmal ist es besser, etwas Platz leer zu lassen.',
        zh: '看的是价值。有时留点空位反而更好。',
        en: 'What counts is the value. Sometimes it is better to leave some room empty.'
      }
    },
    {
      claim: { de: '„Gierige Verfahren sind immer schlecht.“', zh: '“贪心算法总是不好。”', en: '"Greedy methods are always bad."' },
      fix: {
        de: 'Bei teilbaren Dingen oder beim Huffman-Code liefern sie sicher das Beste. Man muss es aber für jede Aufgabe beweisen.',
        zh: '物品可以分割时，或在哈夫曼编码里，它们一定给出最优结果。但每种问题都得另外证明。',
        en: 'With divisible things or with the Huffman code they certainly give the best. But it has to be proved for every task.'
      }
    },
    {
      claim: { de: '„20 Dinge sind doppelt so viel Arbeit wie 10.“', zh: '“20 件物品的工作量是 10 件的两倍。”', en: '"20 things are twice as much work as 10."' },
      fix: {
        de: 'Beim Durchprobieren sind es 1 048 576 statt 1024 Auswahlen, also 1024-mal so viel.',
        zh: '全部尝试时，是 1 048 576 种对 1024 种，也就是 1024 倍。',
        en: 'When trying everything it is 1,048,576 instead of 1024 selections, that is 1024 times as many.'
      }
    }
  ],
  life: {
    de: '**Koffer packen.** Mach eine Liste mit 8 Dingen, schätze Gewicht und Nutzen von 1 bis 10 und packe für 5 kg. Findet jemand aus der Familie eine bessere Auswahl?\n\n**Wechselgeld.** Gierig heißt hier: immer die größte Münze, die passt. Mit Euromünzen klappt das. Gäbe es nur 1, 3 und 4 Cent, bräuchte gierig für 6 Cent drei Münzen (4 + 1 + 1), besser sind zwei (3 + 3).\n\n**Zeit statt Kilogramm.** Du hast 2 Stunden für die Vorbereitung auf mehrere Tests. Die Zeit ist der Rucksack, die Punkte sind der Wert.\n\n**Werbepause.** Ein Sender hat 180 Sekunden und viele Spots mit verschiedener Länge und Bezahlung. Genau dieselbe Aufgabe.',
    zh: '**收拾行李。** 列出 8 样东西，估计重量，并给有用程度打 1 到 10 分，装满 5 kg。家里有人能找到更好的组合吗？\n\n**找零钱。** 这里的贪心就是：总拿放得下的最大硬币。用欧元硬币行得通。如果只有 1、3、4 分硬币，凑 6 分时贪心要三枚（4 + 1 + 1），更好的是两枚（3 + 3）。\n\n**用时间代替千克。** 你有 2 小时准备好几门测验。时间是背包，分数是价值。\n\n**广告时段。** 电视台有 180 秒，还有许多长短和报酬不同的广告。完全是同一个问题。',
    en: '**Packing a suitcase.** Make a list of 8 things, estimate weight and usefulness from 1 to 10 and pack for 5 kg. Does someone in the family find a better selection?\n\n**Change.** Greedy here means: always the largest coin that fits. With euro coins this works. If there were only 1, 3 and 4 cents, greedy would need three coins for 6 cents (4 + 1 + 1), two are better (3 + 3).\n\n**Time instead of kilograms.** You have 2 hours to prepare for several tests. The time is the rucksack, the marks are the value.\n\n**Commercial break.** A channel has 180 seconds and many spots of different length and pay. Exactly the same task.'
  },
  quiz: [
    {
      q: {
        de: 'Münzen zu 1, 5 und 8 Cent. Du sollst 10 Cent mit möglichst wenigen Münzen zahlen. Was ist am besten?',
        zh: '硬币有 1、5、8 分。要用最少的硬币付 10 分。怎样最好？',
        en: 'Coins of 1, 5 and 8 cents. You are to pay 10 cents with as few coins as possible. What is best?'
      },
      options: [
        { de: '8 + 1 + 1', zh: '8 + 1 + 1', en: '8 + 1 + 1' },
        { de: '5 + 5', zh: '5 + 5', en: '5 + 5' },
        { de: '5 + 1 + 1 + 1 + 1 + 1', zh: '5 + 1 + 1 + 1 + 1 + 1', en: '5 + 1 + 1 + 1 + 1 + 1' }
      ],
      answer: 1,
      explain: { de: 'Gierig nähme man die 8 und bräuchte drei Münzen.', zh: '贪心会先拿 8，就要三枚。', en: 'Greedily you would take the 8 and need three coins.' }
    },
    {
      q: {
        de: 'Du prüfst alle Auswahlen aus 12 Dingen. Ein 13. kommt dazu. Wie verändert sich die Arbeit?',
        zh: '你在检查 12 件物品的所有组合，又来了第 13 件。工作量怎样变化？',
        en: 'You check all selections from 12 things. A 13th is added. How does the work change?'
      },
      options: [
        { de: 'ein Zwölftel mehr', zh: '多十二分之一', en: 'one twelfth more' },
        { de: 'dreizehnmal so viel', zh: '变成十三倍', en: 'thirteen times as much' },
        { de: 'doppelt so viel', zh: '变成两倍', en: 'twice as much' }
      ],
      answer: 2,
      explain: {
        de: 'Jede bisherige Auswahl gibt es jetzt mit und ohne das neue Ding.',
        zh: '原来的每种组合，现在都有“带新物品”和“不带”两种。',
        en: 'Every previous selection now exists with and without the new thing.'
      }
    },
    {
      q: {
        de: 'Wann findet das gierige Packen nach Wert pro Kilogramm **sicher** das Beste?',
        zh: '按每千克价值贪心装包，什么时候**一定**能得到最好结果？',
        en: 'When does greedy packing by value per kilogram **certainly** find the best?'
      },
      options: [
        { de: 'wenn man von jedem Ding beliebige Teile nehmen darf', zh: '每件物品都可以任意取一部分时', en: 'if you may take any part of each thing' },
        { de: 'wenn alle Dinge gleich wertvoll sind', zh: '所有物品价值相同时', en: 'if all things are equally valuable' },
        { de: 'wenn es höchstens vier Dinge gibt', zh: '最多只有四件物品时', en: 'if there are at most four things' }
      ],
      answer: 0,
      explain: {
        de: 'Dann bleibt nie eine Lücke. Mit vier Dingen ging es ja schief.',
        zh: '这样就不会留空隙。四件物品时不是已经出错了吗。',
        en: 'Then no gap is ever left. With four things it did go wrong, after all.'
      }
    }
  ],
  ledger: [
    { v: 39, calc: () => 30 + 9, note: '' },
    { v: 47, calc: () => 24 + 23, note: '' },
    { v: 4.8, calc: () => 24 / 5, note: '' },
    { v: 4.6, calc: () => 23 / 5, note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' },
    { v: 37, calc: () => 2 ** 60 / 1e9 / 31557600, note: 'years, rounded' },
    { v: 1073741824, calc: () => 2 ** 30, note: 'text: over a billion' },
    { v: 100000, calc: () => 100 * 1000, note: '' },
    { v: 7, calc: () => 4 + 3, note: '' },
    { v: 1.5, calc: () => 6 / 4, note: '' },
    { v: 1.5, calc: () => 3 / 2, note: '' },
    { v: 1048576, calc: () => 2 ** 20, note: '' },
    { v: 1024, calc: () => 2 ** 10, note: '' }
  ]
});
