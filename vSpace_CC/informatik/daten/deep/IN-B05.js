/* IN-B05 · Wissen: Fehler finden */
Lab.deep({
  id: 'IN-B05',
  lead: {
    de: 'Ein paar zusätzliche Bits verraten, dass unterwegs etwas kaputtging. Mit etwas mehr davon kann der Empfänger den Fehler sogar selbst reparieren.',
    zh: '多加几个比特，就能暴露途中出了错。再多一些，接收者甚至能自己修复。',
    en: 'A few extra bits reveal that something broke on the way. With some more of them the receiver can even repair the error alone.'
  },
  seen: {
    de: 'Acht Karten in einer Reihe, davon eine Prüfkarte:\n\n<table><tr><th>umgedreht</th><th>schwarze Karten</th><th>bemerkt?</th></tr><tr><td>0</td><td>4</td><td>alles gut</td></tr><tr><td>1</td><td>5</td><td>ja</td></tr><tr><td>2</td><td>6</td><td>nein</td></tr><tr><td>3</td><td>5</td><td>ja</td></tr><tr><td>4</td><td>4</td><td>nein</td></tr></table>\n\nIm Quadrat zeigten Zeile 4 und Spalte 2 gemeinsam auf die falsche Karte.',
    zh: '一行八张牌，其中一张是校验牌：\n\n<table><tr><th>被翻的牌</th><th>黑牌数</th><th>发现了吗？</th></tr><tr><td>0</td><td>4</td><td>一切正常</td></tr><tr><td>1</td><td>5</td><td>发现</td></tr><tr><td>2</td><td>6</td><td>没有</td></tr><tr><td>3</td><td>5</td><td>发现</td></tr><tr><td>4</td><td>4</td><td>没有</td></tr></table>\n\n在方阵里，第 4 行和第 2 列一起指出了错误的那张牌。',
    en: 'Eight cards in a row, one of them a check card:\n\n<table><tr><th>flipped</th><th>black cards</th><th>noticed?</th></tr><tr><td>0</td><td>4</td><td>all is well</td></tr><tr><td>1</td><td>5</td><td>yes</td></tr><tr><td>2</td><td>6</td><td>no</td></tr><tr><td>3</td><td>5</td><td>yes</td></tr><tr><td>4</td><td>4</td><td>no</td></tr></table>\n\nIn the square, row 4 and column 2 together pointed to the wrong card.'
  },
  why: {
    de: '**Warum kippen Bits überhaupt um?** Ein Blitz, ein alter Stecker oder ein anderer Funksender stört das Signal. Selbst Teilchen aus dem Weltall können in einem Speicherchip ein [[bit|Bit]] umwerfen. Bei Milliarden Bits pro Sekunde passiert auch Seltenes ständig.\n\n**Warum zählt man gerade und ungerade?** Weil jedes Umdrehen die Zahl der schwarzen Karten um genau eins ändert, nach oben oder nach unten. Aus gerade wird also immer ungerade. Dafür genügt ein einziges [[pruefbit|Prüfbit]].\n\n**Warum nicht einfach alles doppelt schicken?** Dann sieht man zwar, dass zwei Kopien verschieden sind, aber nicht, welche stimmt. Dreimal schicken und abstimmen lassen, das geht. Es kostet aber das Dreifache. Das Quadrat aus 25 Karten braucht nur 11 zusätzliche.\n\n**Was, wenn im Quadrat zwei Karten kippen?** Dann bemerkt man es noch, denn mindestens zwei Zeilen oder zwei Spalten sind ungerade. Reparieren kann man es aber nicht mehr sicher, weil mehrere Paare von Karten infrage kommen.\n\n**Was, wenn die Prüfkarte selbst umkippt?** Auch das fällt auf. Sie liegt ja in einer Zeile und einer Spalte, die beide ungerade werden.\n\n**Wie prüft man Zahlen, die Menschen abtippen?** Da kippen keine Bits, da vertauscht man Ziffern. Deshalb haben Bücher, Bankkonten und Strichcodes eine **Prüfziffer**. Man rechnet sie so aus, dass auch die meisten Zahlendreher auffallen.\n\n**Wer kam darauf, Fehler zu reparieren?** Richard Hamming ärgerte sich um 1950, weil sein Computer am Wochenende bei jedem Fehler die Arbeit einfach abbrach. „Wenn die Maschine einen Fehler findet, warum behebt sie ihn nicht?“, dachte er sich. Daraus wurde ein eigenes Fachgebiet.',
    zh: '**比特为什么会翻转？** 闪电、老旧的插头或别的无线电台都会干扰信号。连来自太空的粒子也能让存储芯片里的一个[[bit|比特]]翻转。每秒几十亿个比特，再罕见的事也时时发生。\n\n**为什么数奇偶？** 因为每翻一张牌，黑牌数正好变化一，不是多一就是少一，所以偶数一定变成奇数。这只需要一个[[pruefbit|校验位]]。\n\n**为什么不干脆发两遍？** 那样只能看出两份不一样，却不知道哪份对。发三遍再“投票”就可以，但代价是三倍。25 张牌的方阵只多用 11 张。\n\n**方阵里有两张牌翻转呢？** 仍然能发现，因为至少有两行或两列是奇数。但无法可靠地修复了，因为有好几对牌都可能是错的。\n\n**校验牌自己翻转了呢？** 也看得出来。它也在某一行、某一列里，这两者都会变成奇数。\n\n**人工输入的数字怎样检查？** 这时不是比特翻转，而是数字写错或写颠倒。所以图书、银行账户和条码都有**校验码**，它的算法使大多数颠倒错误也能被发现。\n\n**是谁想到要修复错误的？** 1950 年前后，理查德·汉明很恼火：周末他的计算机一遇到错误就直接中止任务。他想：“机器既然能发现错误，为什么不把它改正？”由此诞生了一个专门的学科。',
    en: '**Why do bits flip at all?** Lightning, an old plug or another radio transmitter disturbs the signal. Even particles from space can knock over a [[bit|bit]] in a memory chip. With billions of bits per second even rare things happen all the time.\n\n**Why do we count even and odd?** Because every flip changes the number of black cards by exactly one, up or down. So even always becomes odd. A single [[pruefbit|check bit]] is enough for this.\n\n**Why not simply send everything twice?** Then you see that two copies are different, but not which one is right. Sending three times and taking a vote works. But it costs three times as much. The square of 25 cards needs only 11 extra ones.\n\n**What if two cards flip in the square?** You still notice it, because at least two rows or two columns are odd. But it can no longer be repaired reliably, because several pairs of cards are possible.\n\n**What if the check card itself flips?** That shows up too. After all, it lies in a row and a column that both become odd.\n\n**How do you check numbers that people type in?** There no bits flip, there digits get mixed up. That is why books, bank accounts and barcodes have a **check digit**. It is worked out in such a way that most swapped digits show up as well.\n\n**Who had the idea of repairing errors?** Around 1950 Richard Hamming was annoyed because at weekends his computer simply broke off the work at every error. "If the machine finds an error, why does it not correct it?" he thought. This grew into a field of its own.'
  },
  formula: {
    intro: {
      de: 'Die Prüfziffer auf jeder Packung im Supermarkt (13 Ziffern):',
      zh: '超市里每个包装上的校验码（13 位数）：',
      en: 'The check digit on every packet in the supermarket (13 digits):'
    },
    eq: {
      de: '1. + 3 · 2. + 3. + 3 · 4. + … + 13. = Zehnerzahl',
      zh: '第1 + 3 · 第2 + 第3 + 3 · 第4 + … + 第13 = 整十数',
      en: '1st + 3 · 2nd + 3rd + 3 · 4th + … + 13th = multiple of ten'
    },
    read: {
      de: 'Zähle die Ziffern abwechselnd einfach und dreifach. Mit der letzten Ziffer muss eine Zahl herauskommen, die auf 0 endet.',
      zh: '各位数字交替乘 1 和乘 3 再相加。加上最后一位，结果必须以 0 结尾。',
      en: 'Count the digits once and three times in turn. Together with the last digit the result must be a number ending in 0.'
    },
    symbols: [
      [
        { de: '1., 2., 3. …', zh: '第1、第2、第3……', en: '1st, 2nd, 3rd …' },
        { de: 'die Ziffern unter dem Strichcode von links', zh: '条码下面从左数的各位数字', en: 'the digits below the barcode from the left' }
      ],
      [{ de: '13.', zh: '第13', en: '13th' }, { de: 'die Prüfziffer', zh: '校验码', en: 'the check digit' }]
    ],
    example: {
      de: 'Die ersten zwölf Ziffern lauten 4 0 0 6 3 8 1 3 3 3 9 3. Welche Prüfziffer gehört dazu?\n\n1. Einfach: 4 + 0 + 3 + 1 + 3 + 9 = 20\n\n2. Dreifach: 3 · (0 + 6 + 8 + 3 + 3 + 3) = 69\n\n3. Zusammen: 20 + 69 = 89\n\n4. Bis zur nächsten Zehnerzahl 90 fehlt 1. Die Prüfziffer ist 1.',
      zh: '前十二位是 4 0 0 6 3 8 1 3 3 3 9 3。校验码是多少？\n\n1. 乘 1 的：4 + 0 + 3 + 1 + 3 + 9 = 20\n\n2. 乘 3 的：3 ·（0 + 6 + 8 + 3 + 3 + 3）= 69\n\n3. 合计：20 + 69 = 89\n\n4. 到下一个整十数 90 还差 1，所以校验码是 1。',
      en: 'The first twelve digits are 4 0 0 6 3 8 1 3 3 3 9 3. Which check digit goes with them?\n\n1. Once: 4 + 0 + 3 + 1 + 3 + 9 = 20\n\n2. Three times: 3 · (0 + 6 + 8 + 3 + 3 + 3) = 69\n\n3. Together: 20 + 69 = 89\n\n4. 1 is missing to the next multiple of ten, 90. The check digit is 1.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Stimmt die Prüfung, ist alles richtig.“', zh: '“校验通过，就一定全对。”', en: '"If the check is right, everything is right."' },
      fix: {
        de: 'Zwei Fehler können sich gegenseitig verstecken. Die Prüfung macht Fehler nur unwahrscheinlich.',
        zh: '两个错误可能互相掩盖。校验只是让错误变得不太可能。',
        en: 'Two errors can hide each other. The check only makes errors unlikely.'
      }
    },
    {
      claim: { de: '„Ein Prüfbit sagt, wo der Fehler ist.“', zh: '“一个校验位能告诉你错在哪里。”', en: '"A check bit says where the error is."' },
      fix: {
        de: 'Ein einzelnes sagt nur „irgendwo“. Für den Ort braucht man mehrere, die sich überkreuzen.',
        zh: '一个只能说“某处有错”。要定位，需要几个互相交叉的校验位。',
        en: 'A single one says only "somewhere". For the place you need several that cross.'
      }
    },
    {
      claim: { de: '„Prüfbits schützen vor Hackern.“', zh: '“校验位能防黑客。”', en: '"Check bits protect against hackers."' },
      fix: {
        de: 'Sie helfen gegen Zufall. Ein Angreifer würde das Prüfbit einfach mit ändern. Dagegen helfen digitale Unterschriften.',
        zh: '它们只对付偶然错误。攻击者会把校验位一起改掉。那需要数字签名来防。',
        en: 'They help against chance. An attacker would simply change the check bit too. Digital signatures help against that.'
      }
    }
  ],
  life: {
    de: '**Teste eine Packung.** Rechne die Prüfziffer eines Strichcodes nach. Tippe dann an der Kasse in Gedanken eine Ziffer falsch: Das Ergebnis endet nicht mehr auf 0.\n\n**QR-Code abdecken.** Halte den Daumen über eine Ecke ohne großes Quadrat. Meist klappt das Lesen trotzdem, je nach Code dürfen bis zu 30 % fehlen.\n\n**Zerkratzte CD.** Auch sie spielt oft weiter, weil die fehlenden Stücke aus dem Rest berechnet werden.\n\n**Am Telefon.** „Berta, nicht Paula“: Auch wir fügen etwas hinzu, damit ein Fehler auffällt.',
    zh: '**检查一个包装。** 验算条码的校验码。再假想输错一位数字：结果就不再以 0 结尾。\n\n**遮住二维码。** 用拇指盖住没有大方块的那个角，多半还能读出来。根据类型不同，最多可以缺 30 %。\n\n**划伤的光盘。** 常常还能继续播放，因为缺失的部分能由其余部分算出来。\n\n**打电话时。** “是‘章’，立早章，不是弓长张”：我们也会多加一些信息，好让错误暴露出来。',
    en: '**Test a packet.** Check the check digit of a barcode by calculation. Then imagine typing one digit wrongly: the result no longer ends in 0.\n\n**Cover a QR code.** Hold your thumb over a corner without a large square. Reading usually still works; depending on the code up to 30 % may be missing.\n\n**Scratched CD.** It often plays on as well, because the missing pieces are calculated from the rest.\n\n**On the phone.** "B for Bravo, not P for Papa": we too add something so that an error shows up.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Bit wird dreimal gesendet, die Mehrheit entscheidet. Es kommt 1 0 1 an. Was wurde wohl gesendet?',
        zh: '一个比特发三遍，由多数决定。收到 1 0 1。原来发的多半是什么？',
        en: 'A bit is sent three times, the majority decides. 1 0 1 arrives. What was probably sent?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '0', zh: '0', en: '0' }, { de: 'Das ist nicht zu sagen.', zh: '无法判断。', en: 'It is impossible to say.' }],
      answer: 0,
      explain: { de: 'Ein einzelner Fehler ist wahrscheinlicher als zwei.', zh: '出一个错比出两个错更有可能。', en: 'A single error is more likely than two.' }
    },
    {
      q: {
        de: 'Ein Quadrat aus 10 × 10 Karten bekommt eine Prüfzeile und eine Prüfspalte mit Ecke. Wie viele Karten kommen dazu?',
        zh: '10 × 10 的方阵加上一个校验行、一个校验列和角上那张。一共加多少张牌？',
        en: 'A square of 10 × 10 cards gets a check row and a check column with a corner. How many cards are added?'
      },
      options: [{ de: '100', zh: '100', en: '100' }, { de: '11', zh: '11', en: '11' }, { de: '21', zh: '21', en: '21' }],
      answer: 2,
      explain: {
        de: '10 + 10 + 1. Je größer das Quadrat, desto billiger ist der Schutz pro Karte.',
        zh: '10 + 10 + 1。方阵越大，平均每张牌的保护成本越低。',
        en: '10 + 10 + 1. The larger the square, the cheaper the protection per card.'
      }
    },
    {
      q: {
        de: 'Im Quadrat sind alle Zeilen gerade, aber zwei Spalten ungerade. Was ist passiert?',
        zh: '方阵里所有行都是偶数，但有两列是奇数。发生了什么？',
        en: 'In the square all rows are even, but two columns are odd. What has happened?'
      },
      options: [
        { de: 'Es gibt keinen Fehler.', zh: '没有错误。', en: 'There is no error.' },
        { de: 'Zwei Karten derselben Zeile sind umgekippt.', zh: '同一行里有两张牌翻转了。', en: 'Two cards in the same row have flipped.' },
        { de: 'Eine Karte ist umgekippt.', zh: '有一张牌翻转了。', en: 'One card has flipped.' }
      ],
      answer: 1,
      explain: {
        de: 'In der Zeile heben sich die beiden auf, in den Spalten nicht. (Auch vier oder mehr Fehler wären möglich, sind aber viel seltener.)',
        zh: '两个错误在行里互相抵消，在列里则不会。（更多错误也有可能，但罕见得多。）',
        en: 'In the row the two cancel out, in the columns they do not. (More errors would also be possible but are much rarer.)'
      }
    }
  ],
  ledger: [
    { v: 69, calc: () => 3 * (0 + 6 + 8 + 3 + 3 + 3), note: '' },
    { v: 89, calc: () => 20 + 69, note: '' },
    { v: 1, calc: () => 90 - 89, note: '' },
    { v: 11, calc: () => 36 - 25, note: '' },
    { v: 21, calc: () => 121 - 100, note: '' }
  ]
});
