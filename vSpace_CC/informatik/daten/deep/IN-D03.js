/* IN-D03 · Wissen: Fehler reparieren mit dem Hamming-Code */
Lab.deep({
  id: 'IN-D03',
  lead: {
    de: 'Ein fehlerkorrigierender Code benutzt nur einen Teil aller möglichen Wörter. Sind die gültigen weit genug voneinander entfernt, erkennt man nach einem Fehler noch, welches gemeint war. Dieser Abstand heißt [[hamming_abstand|Hamming-Abstand]]. Der Hamming-Code schützt vier Datenbits mit nur drei Prüfbits.',
    zh: '纠错码只使用所有可能词中的一部分。只要有效的词彼此离得足够远，出错之后仍能认出原来是哪一个。这个距离叫[[hamming_abstand]]。汉明码只用三个校验位就能保护四个数据位。',
    en: 'An error-correcting code uses only some of all possible words. If the valid ones are far enough apart, one can still tell after an error which one was meant. This distance is called the [[hamming_abstand|Hamming distance]]. The Hamming code protects four data bits with only three check bits.'
  },
  seen: {
    de: 'Welche Ringe klagen, wenn eine Stelle falsch ist (A = 1, B = 2, C = 4):\n\n<table><tr><th>falsche Stelle</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>Ringe</td><td>A</td><td>B</td><td>A, B</td><td>C</td><td>A, C</td><td>B, C</td><td>A, B, C</td></tr></table>\n\nWie oft kommen vier Datenbits falsch an?\n\n<table><tr><th>Fehler pro Bit</th><th>ohne Schutz (4 Bit)</th><th>dreifach (12 Bit)</th><th>Hamming (7 Bit)</th></tr><tr><td>1 %</td><td>3,9 %</td><td>0,12 %</td><td>0,20 %</td></tr><tr><td>5 %</td><td>18,5 %</td><td>2,9 %</td><td>4,4 %</td></tr><tr><td>10 %</td><td>34,4 %</td><td>10,7 %</td><td>15,0 %</td></tr></table>',
    zh: '某一位出错时哪些环报错（A = 1，B = 2，C = 4）：\n\n<table><tr><th>出错的位置</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>环</td><td>A</td><td>B</td><td>A、B</td><td>C</td><td>A、C</td><td>B、C</td><td>A、B、C</td></tr></table>\n\n四个数据位传错的频率：\n\n<table><tr><th>每位出错概率</th><th>无保护（4 位）</th><th>三倍重复（12 位）</th><th>汉明码（7 位）</th></tr><tr><td>1 %</td><td>3.9 %</td><td>0.12 %</td><td>0.20 %</td></tr><tr><td>5 %</td><td>18.5 %</td><td>2.9 %</td><td>4.4 %</td></tr><tr><td>10 %</td><td>34.4 %</td><td>10.7 %</td><td>15.0 %</td></tr></table>',
    en: 'Which rings complain if one place is wrong (A = 1, B = 2, C = 4):\n\n<table><tr><th>wrong place</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>rings</td><td>A</td><td>B</td><td>A, B</td><td>C</td><td>A, C</td><td>B, C</td><td>A, B, C</td></tr></table>\n\nHow often do four data bits arrive wrong?\n\n<table><tr><th>errors per bit</th><th>bare (4 bits)</th><th>three times (12 bits)</th><th>Hamming (7 bits)</th></tr><tr><td>1 %</td><td>3.9 %</td><td>0.12 %</td><td>0.20 %</td></tr><tr><td>5 %</td><td>18.5 %</td><td>2.9 %</td><td>4.4 %</td></tr><tr><td>10 %</td><td>34.4 %</td><td>10.7 %</td><td>15.0 %</td></tr></table>'
  },
  why: {
    de: '**Warum hilft der Würfel beim Denken?** Drei Bits haben acht Möglichkeiten, so viele wie der Würfel Ecken. Ein gekipptes Bit ist ein Schritt entlang einer Kante. „Ähnlich“ und „weit weg“ werden damit zu echten Entfernungen. Um jede gültige Ecke denkt man sich eine Kugel. Solange sich die Kugeln nicht berühren, lässt sich jeder Fehler eindeutig zurückverfolgen.\n\n**Wie viele Fehler verträgt ein Code?** Das bestimmt der kleinste Abstand d. Bei d = 2 bemerkt man einen Fehler, kann ihn aber nicht zuordnen. Das leistet schon eine einfache Prüfziffer. Bei d = 3 repariert man einen, bei d = 5 zwei. Man muss sich entscheiden: Mit d = 3 kann man auch zwei Fehler **erkennen**, wenn man darauf verzichtet, etwas zu reparieren.\n\n**Wie kam Hamming darauf?** Er arbeitete Ende der 1940er-Jahre in den Bell Labs mit einem Rechner, der am Wochenende unbeaufsichtigt lief. Fand die Maschine einen Fehler, brach sie die Aufgabe ab, und am Montag war nichts fertig. Er ärgerte sich: Wenn sie merkt, **dass** ein Fehler da ist, warum findet sie dann nicht heraus, **wo**?\n\n**Warum liegen die Prüfbits an den Stellen 1, 2 und 4?** Schreibe die Nummern der Stellen binär: 5 ist 101, also 4 + 1. Darum gehört Stelle 5 zu den Ringen C und A. Kippt sie, klagen genau diese beiden, und die Klagen selbst sind die Nummer 101. Die Stellen 1, 2 und 4 haben nur eine einzige Eins und gehören deshalb zu nur einem Ring. Dort stören die Prüfbits einander nicht.\n\n**Warum heißt der Code perfekt?** Mit 7 Bits gibt es 2⁷ = 128 Wörter. Gültig sind 2⁴ = 16. Um jedes liegt eine Kugel aus dem Wort selbst und seinen sieben Nachbarn, also 8 Wörter. 16 · 8 = 128: Die Kugeln füllen den ganzen Raum lückenlos und ohne Überschneidung. Besser kann man es mit sieben Bits nicht machen. Solche perfekten Packungen sind sehr selten.\n\n**Was tut man, wenn viele Fehler auf einmal kommen?** Ein Kratzer auf einer CD zerstört Tausende Bits hintereinander. Dagegen **mischt** man die Reihenfolge vor dem Schreiben. Nach dem Zurückmischen verteilt sich der Schaden auf viele Wörter, und jedes hat nur einen kleinen Fehler. Zusätzlich rechnet man statt mit einzelnen Bits mit ganzen Bytes. Diese Reed-Solomon-Codes stecken auch in jedem QR-Code.\n\n**Gibt es eine Grenze?** Ja. Claude Shannon bewies 1948: Für jeden gestörten Kanal gibt es eine Höchstmenge an Information, die sich fast fehlerfrei übertragen lässt. Darüber geht es nicht, darunter immer, wenn man lange genug nach einem guten Code sucht. Die Codes im Mobilfunk kommen dieser Grenze heute sehr nahe.\n\n**Kennst du solche Codes schon aus dem Alltag?** Ja, aber meist nur solche, die Fehler **finden**. Bei einem Buch ist die letzte Ziffer der ISBN so gewählt, dass eine bestimmte Summe durch 10 teilbar ist. Vertippt man sich, geht die Rechnung nicht auf, und die Kasse piept. Reparieren kann sie nichts, sie bittet um eine neue Eingabe. Das genügt, solange man nachfragen kann. Bei einer Raumsonde, einer zerkratzten Scheibe oder einer Live-Übertragung geht das nicht, dort muss der Empfänger sich selbst helfen. Auch unsere Sprache arbeitet so: Du verstehst „Fahrrxd“ sofort, weil kein anderes Wort so nahe liegt.',
    zh: '**立方体对思考有什么帮助？** 三个比特有八种可能，正好是立方体的顶点数。翻转一个比特，就是沿一条棱走一步。“相近”和“很远”于是变成了真正的距离。想象每个有效顶点周围有一个球。只要这些球不接触，每个错误都能唯一地追溯回去。\n\n**一种码能承受几个错误？** 由最小距离 d 决定。d = 2 时能发现一个错误，但不知道在哪里，普通的校验数字就能做到。d = 3 时能修复一个，d = 5 时能修复两个。你得做选择：d = 3 时，如果放弃修复，也可以**发现**两个错误。\n\n**汉明是怎么想到的？** 20 世纪 40 年代末，他在贝尔实验室使用一台周末无人看管的计算机。机器一发现错误就中止任务，到了星期一什么也没算完。他很恼火：既然它能发现**有**错，为什么不能找出错在**哪里**？\n\n**校验位为什么放在 1、2、4 号位？** 把位置编号写成二进制：5 是 101，即 4 + 1。所以第 5 位属于 C 环和 A 环。它一翻转，恰好这两个环报错，而报错本身就是编号 101。1、2、4 号位只含一个 1，所以各只属于一个环，校验位在那里互不干扰。\n\n**为什么说这种码是完美的？** 7 个比特有 2⁷ = 128 个词，有效的是 2⁴ = 16 个。每个周围有一个球，包含它自己和七个邻居，共 8 个词。16 · 8 = 128：这些球不留空隙、也不重叠地填满了整个空间。用七个比特不可能做得更好。这种完美的填充非常罕见。\n\n**一下子来许多错误怎么办？** CD 上的一道划痕会毁掉连续几千个比特。对策是写入前先把顺序**打乱**。读出后再复原，损坏就分散到许多词里，每个词只有小错误。另外还用整个字节代替单个比特来计算。这种里德–所罗门码也藏在每个二维码里。\n\n**有极限吗？** 有。克劳德·香农在 1948 年证明：每条有噪声的信道都有一个几乎无错传输的最大信息量。超过它做不到，低于它总能做到，只要花足够功夫寻找好的编码。如今移动通信用的编码已经非常接近这个极限。\n\n**日常生活中你见过这样的码吗？** 见过，但大多只能**发现**错误。书的 ISBN 最后一位是这样选的：某个和数恰好能被 10 整除。输错了，算式就不成立，收款机便会报警。它什么也修不了，只能请你重新输入。只要能再问一次，这就够了。但对太空探测器、划伤的光盘或直播来说做不到，接收方只能靠自己。我们的语言也是这样工作的：把“自行车”错写成“自形车”，你一看就懂，因为没有别的词离得这样近。',
    en: '**Why does the cube help with thinking?** Three bits have eight possibilities, as many as the cube has corners. A flipped bit is one step along an edge. “Similar” and “far away” thus become real distances. Imagine a ball around every valid corner. As long as the balls do not touch, every error can be traced back without doubt.\n\n**How many errors can a code take?** This is determined by the smallest distance d. With d = 2 you notice one error but cannot say where it is. A simple check digit already does that. With d = 3 you repair one, with d = 5 two. You have to decide: with d = 3 you can also **detect** two errors if you give up repairing anything.\n\n**How did Hamming hit on it?** At the end of the 1940s he worked at Bell Labs with a computer that ran unattended at the weekend. If the machine found an error, it broke off the task, and on Monday nothing was finished. He was annoyed: if it notices **that** there is an error, why does it not find out **where**?\n\n**Why are the check bits at places 1, 2 and 4?** Write the numbers of the places in binary: 5 is 101, that is 4 + 1. So place 5 belongs to rings C and A. If it flips, exactly these two complain, and the complaints themselves are the number 101. Places 1, 2 and 4 have only a single one and so belong to only one ring. There the check bits do not get in each other’s way.\n\n**Why is the code called perfect?** With 7 bits there are 2⁷ = 128 words. 2⁴ = 16 are valid. Around each lies a ball made of the word itself and its seven neighbours, that is 8 words. 16 · 8 = 128: the balls fill the whole space without gaps and without overlap. It cannot be done better with seven bits. Such perfect packings are very rare.\n\n**What do you do if many errors come at once?** A scratch on a CD destroys thousands of bits in a row. Against this the order is **shuffled** before writing. After shuffling back the damage is spread over many words, and each has only a small error. In addition one calculates with whole bytes instead of single bits. These Reed–Solomon codes are also in every QR code.\n\n**Is there a limit?** Yes. Claude Shannon proved in 1948: for every noisy channel there is a maximum amount of information that can be sent almost without errors. Above it, it cannot be done, below it always, if you search long enough for a good code. The codes in mobile phones today come very close to this limit.\n\n**Do you know such codes from everyday life already?** Yes, but mostly ones that only **find** errors. In a book the last digit of the ISBN is chosen so that a certain sum can be divided by 10. If somebody mistypes it, the calculation does not work out, and the till beeps. It cannot repair anything, it asks for a new entry. That is enough as long as one can ask again. With a space probe, a scratched disc or a live broadcast this is impossible, there the receiver has to help itself. Our language works in this way too: you understand “bicyxle” at once, because no other word lies so near.'
  },
  formula: {
    intro: { de: 'Wie viele Prüfbits braucht man?', zh: '需要多少个校验位？', en: 'How many check bits are needed?' },
    eq: { de: '2ʳ ≥ m + r + 1', zh: '2ʳ ≥ m + r + 1', en: '2ʳ ≥ m + r + 1' },
    read: {
      de: 'Zwei hoch die Zahl der Prüfbits muss mindestens so groß sein wie Datenbits plus Prüfbits plus eins.',
      zh: '2 的校验位数次方，至少要等于数据位数加校验位数再加 1。',
      en: 'Two to the power of the number of check bits must be at least data bits plus check bits plus one.'
    },
    symbols: [
      ['m', { de: 'Zahl der Datenbits', zh: '数据位数', en: 'number of data bits' }],
      ['r', { de: 'Zahl der Prüfbits', zh: '校验位数', en: 'number of check bits' }],
      ['+ 1', { de: 'für den Fall „kein Fehler“', zh: '表示“没有错误”的情况', en: 'for the case “no error”' }]
    ],
    example: {
      de: 'Für 64 Datenbits, wie im Arbeitsspeicher:\n\n1. r = 6: 2⁶ = 64, nötig wären 64 + 6 + 1 = 71. Reicht nicht.\n\n2. r = 7: 2⁷ = 128, nötig sind 64 + 7 + 1 = 72. Reicht.\n\n3. Zusatzaufwand: 7 / 64 ≈ 11 %. Beim kleinen Code mit 4 Datenbits waren es 3 / 4 = 75 %.\n\nLange Wörter sind also sparsamer. Dafür darf in ihnen nur ein Fehler auf mehr Bits kommen.',
      zh: '对于 64 个数据位，如内存中：\n\n1. r = 6：2⁶ = 64，需要 64 + 6 + 1 = 71，不够。\n\n2. r = 7：2⁷ = 128，需要 64 + 7 + 1 = 72，够了。\n\n3. 额外开销：7 / 64 ≈ 11 %。4 个数据位的小码则是 3 / 4 = 75 %。\n\n所以长词更节省，代价是更多的位里只允许出一个错。',
      en: 'For 64 data bits, as in main memory:\n\n1. r = 6: 2⁶ = 64, needed would be 64 + 6 + 1 = 71. Not enough.\n\n2. r = 7: 2⁷ = 128, needed are 64 + 7 + 1 = 72. Enough.\n\n3. Extra effort: 7 / 64 ≈ 11 %. In the small code with 4 data bits it was 3 / 4 = 75 %.\n\nSo long words are more economical. In return only one error is allowed in more bits.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Fehlercode verhindert Fehler.“', zh: '“纠错码能防止出错。”', en: '"An error code prevents errors."' },
      fix: {
        de: 'Die Störungen kommen weiterhin. Man kann sie nur hinterher finden und beheben.',
        zh: '干扰照样会来，只是事后能找出并改正。',
        en: 'The disturbances still come. You can only find and mend them afterwards.'
      }
    },
    {
      claim: { de: '„Wer dreimal sendet, ist immer am besten dran.“', zh: '“发三遍总是最好的。”', en: '"Sending three times is always best."' },
      fix: {
        de: 'Es kostet 200 % mehr Bits. Bei gleich vielen Bits schützen kluge Codes viel besser.',
        zh: '那要多花 200 % 的比特。同样多的比特，巧妙的编码保护得好得多。',
        en: 'It costs 200 % more bits. With the same number of bits clever codes protect much better.'
      }
    },
    {
      claim: { de: '„Zwei Fehler repariert der Hamming-Code halt langsamer.“', zh: '“两个错误，汉明码只是修得慢些。”', en: '"The Hamming code just repairs two errors more slowly."' },
      fix: {
        de: 'Er „repariert“ dann eine dritte, heile Stelle und macht es schlimmer.',
        zh: '那时它会去“修”第三个本来正确的位置，结果更糟。',
        en: 'It then “repairs” a third, intact place and makes it worse.'
      }
    },
    {
      claim: { de: '„Fehlercodes machen Nachrichten geheim.“', zh: '“纠错码能让消息保密。”', en: '"Error codes make messages secret."' },
      fix: {
        de: 'Jeder kann sie lesen. Sie schützen vor Rauschen, nicht vor Lauschern.',
        zh: '谁都能读懂。它们防的是噪声，不是偷听者。',
        en: 'Everybody can read them. They protect against noise, not against eavesdroppers.'
      }
    }
  ],
  life: {
    de: '**QR-Code**: In der höchsten Stufe dürfen etwa 30 % verdeckt sein, und er lässt sich trotzdem lesen. Darum passt ein Logo in die Mitte.\n\n**Voyager**: Die Raumsonden funken aus über 20 Milliarden Kilometern mit nur 23 Watt. Ohne Fehlercodes käme nichts Lesbares an.\n\n**Server**: Kosmische Strahlung kippt ab und zu ein Bit im Speicher. Große Rechner nutzen deshalb Speicher mit genau diesem Prinzip, genannt ECC.\n\n**DNA als Speicher**: Forschende schreiben Daten in künstliche DNA. Beim Lesen gehen Stücke verloren, darum werden auch dort Fehlercodes eingebaut.',
    zh: '**二维码**：最高等级下，遮住约 30 % 仍能读出，所以中间可以放标志。\n\n**旅行者号**：探测器在 200 多亿千米外，只用 23 瓦发射信号。没有纠错码，就收不到任何能看懂的内容。\n\n**服务器**：宇宙射线偶尔会翻转内存中的一个比特。所以大型计算机使用的正是采用这一原理的内存，叫 ECC。\n\n**用 DNA 存储**：研究人员把数据写进人工 DNA。读取时会丢失片段，因此那里同样加入了纠错码。',
    en: '**QR code**: at the highest level about 30 % may be covered, and it can still be read. That is why a logo fits in the middle.\n\n**Voyager**: the space probes radio from more than 20 billion kilometres with only 23 watts. Without error codes nothing readable would arrive.\n\n**Servers**: cosmic radiation flips a bit in memory now and then. So large computers use memory with exactly this principle, called ECC.\n\n**DNA as storage**: researchers write data into artificial DNA. Pieces get lost in reading, so error codes are built in there too.'
  },
  quiz: [
    {
      q: {
        de: 'Wie groß ist der Hamming-Abstand zwischen den Wörtern 1 0 1 1 0 und 1 1 1 0 0?',
        zh: '1 0 1 1 0 和 1 1 1 0 0 这两个词的汉明距离是多少？',
        en: 'What is the Hamming distance between the words 1 0 1 1 0 and 1 1 1 0 0?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }],
      answer: 1,
      explain: { de: 'Sie unterscheiden sich an der zweiten und an der vierten Stelle.', zh: '它们在第二位和第四位不同。', en: 'They differ in the second and in the fourth place.' }
    },
    {
      q: {
        de: 'Wie viele Prüfbits braucht ein Hamming-Code für 11 Datenbits?',
        zh: '11 个数据位的汉明码需要几个校验位？',
        en: 'How many check bits does a Hamming code need for 11 data bits?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '11', zh: '11', en: '11' }, { de: '4', zh: '4', en: '4' }],
      answer: 2,
      explain: { de: '2⁴ = 16 ≥ 11 + 4 + 1 = 16. Mit 3 wären es nur 8.', zh: '2⁴ = 16 ≥ 11 + 4 + 1 = 16。3 个的话只有 8。', en: '2⁴ = 16 ≥ 11 + 4 + 1 = 16. With 3 it would be only 8.' }
    },
    {
      q: {
        de: 'Beim Empfang klagt nur Ring B, und höchstens ein Bit ist falsch. Was ist passiert?',
        zh: '接收时只有 B 环报错，且最多错一位。发生了什么？',
        en: 'On arrival only ring B complains, and at most one bit is wrong. What has happened?'
      },
      options: [
        {
          de: 'Das Prüfbit an Stelle 2 wurde gestört, die Daten sind heil.',
          zh: '第 2 位的校验位被干扰，数据完好。',
          en: 'The check bit at place 2 was disturbed, the data are intact.'
        },
        { de: 'Alle Datenbits sind falsch.', zh: '所有数据位都错了。', en: 'All data bits are wrong.' },
        { de: 'Das Bit in der Mitte ist falsch.', zh: '正中间的那一位错了。', en: 'The bit in the middle is wrong.' }
      ],
      answer: 0,
      explain: {
        de: 'Nur Stelle 2 gehört allein zu Ring B. Auch Prüfbits können kippen.',
        zh: '只有第 2 位单独属于 B 环。校验位也可能翻转。',
        en: 'Only place 2 belongs to ring B alone. Check bits can flip too.'
      }
    }
  ],
  ledger: [
    { v: 3.9, calc: () => 100 * (1 - 0.99 ** 4), note: 'rounded' },
    { v: 0.12, calc: () => 100 * (1 - (1 - 3e-4 + 2e-6) ** 4), note: 'rounded' },
    { v: 0.2, calc: () => 100 * (1 - 0.99 ** 7 - 7 * 0.01 * 0.99 ** 6), note: 'rounded' },
    { v: 18.5, calc: () => 100 * (1 - 0.95 ** 4), note: 'rounded' },
    { v: 4.4, calc: () => 100 * (1 - 0.95 ** 7 - 0.35 * 0.95 ** 6), note: 'rounded' },
    { v: 34.4, calc: () => 100 * (1 - 0.9 ** 4), note: 'rounded' },
    { v: 15, calc: () => 100 * (1 - 0.9 ** 7 - 0.7 * 0.9 ** 6), note: 'rounded' },
    { v: 128, calc: () => 16 * 8, note: undefined },
    { v: 71, calc: () => 64 + 6 + 1, note: undefined },
    { v: 72, calc: () => 64 + 7 + 1, note: undefined },
    { v: 11, calc: () => 100 * 7 / 64, note: 'rounded' },
    { v: 75, calc: () => 100 * 3 / 4, note: undefined }
  ]
});
