/* IN-C12 · Wissen: Reserve aus Geraden und Kurven */
Lab.deep({
  id: 'IN-C12',
  lead: {
    de: 'Wer eine Nachricht als Gerade verschickt, sendet mehr Punkte als nötig. Aus dem Überschuss lassen sich Lücken füllen und sogar Fehler finden. QR-Codes, CDs und Raumsonden arbeiten nach diesem Prinzip.',
    zh: '把消息变成一条直线来发送，就是多发几个点。用多出来的点可以补缺，甚至找出错误。二维码、CD 和太空探测器都用这个原理。',
    en: 'Whoever sends a message as a line sends more points than necessary. With the surplus gaps can be filled and even mistakes found. QR codes, CDs and space probes work by this principle.'
  },
  seen: {
    de: 'Gesendet wurden 3, 5, 7, 9, 11, 13, also die Gerade mit Start 3 und Schritt 2.\n\n<table><tr><th>Schaden</th><th>Ergebnis</th></tr><tr><td>4 Lücken</td><td>Nachricht eindeutig</td></tr><tr><td>5 Lücken</td><td>nicht mehr bestimmbar</td></tr><tr><td>2 falsche Werte</td><td>4 Punkte gegen höchstens 2, lösbar</td></tr><tr><td>3 falsche Werte</td><td>3 gegen 3, unentschieden</td></tr></table>\n\nEin QR-Code der Stufe M (15 %) scheiterte bei 20 % Schaden, Stufe Q (25 %) nicht.',
    zh: '发送的是 3、5、7、9、11、13，即起点 3、步长 2 的直线。\n\n<table><tr><th>损坏</th><th>结果</th></tr><tr><td>缺 4 个</td><td>消息唯一确定</td></tr><tr><td>缺 5 个</td><td>无法确定</td></tr><tr><td>错 2 个</td><td>4 个点对最多 2 个，可以解决</td></tr><tr><td>错 3 个</td><td>3 对 3，无法判断</td></tr></table>\n\n损坏 20% 时，M 级（15%）的二维码读不出，Q 级（25%）可以。',
    en: '3, 5, 7, 9, 11, 13 were sent, so the line with start 3 and step 2.\n\n<table><tr><th>damage</th><th>result</th></tr><tr><td>4 gaps</td><td>message unique</td></tr><tr><td>5 gaps</td><td>can no longer be determined</td></tr><tr><td>2 wrong values</td><td>4 points against at most 2, solvable</td></tr><tr><td>3 wrong values</td><td>3 against 3, undecided</td></tr></table>\n\nA QR code of level M (15%) failed at 20% damage, level Q (25%) did not.'
  },
  why: {
    de: '**Warum genügen zwei Punkte?** Lege ein Lineal an zwei Nägel: Es kann sich nicht mehr bewegen. Rechnerisch liefern zwei Punkte erst den Schritt und dann den Start. Bei den Punkten (1 | 5) und (4 | 11) steigt der Wert auf 3 Schritten um 6, also um 2 je Schritt. Zurück bis x = 0 ergibt das 5 − 2 = 3.\n\n**Was macht man mit längeren Nachrichten?** Man nimmt Kurven mit mehr Freiheit. Eine Parabel y = a + b·x + c·x² hat drei Zahlen und wird durch drei Punkte festgelegt. Allgemein gilt: k Zahlen stecken in einer Kurve vom Grad k − 1, und beliebige k Punkte genügen. Sendet man n Punkte, dürfen n − k davon fehlen.\n\n**Warum kosten Fehler doppelt?** Bei einer Lücke weiß man, **wo** etwas fehlt. Bei einem Fehler muss man es erst herausfinden. Die falsche Gerade bekommt höchstens k − 1 richtige Punkte und dazu alle falschen. Damit die richtige sicher gewinnt, muss sie mehr haben. Bei 6 Punkten, k = 2 und 2 Fehlern steht es im schlimmsten Fall 4 gegen 1 + 2 = 3. Das reicht gerade noch.\n\n**Warum rechnet man nicht mit gewöhnlichen Zahlen?** Kurven höheren Grades liefern schnell riesige Werte. In einem QR-Code hat aber jedes Datenwort nur 8 Bit, also 256 Möglichkeiten. Deshalb benutzt man eine Rechenwelt mit genau 256 Zahlen, in der Plus, Minus, Mal und Geteilt nie hinausführen. Sie heißt **endlicher Körper**. Die Idee mit den Punkten bleibt dieselbe.\n\n**Warum heilt ein QR-Code gerade Flecken gut?** Er fasst je acht Kästchen zu einem Datenwort zusammen. Ein Kratzer, der acht benachbarte Kästchen trifft, zerstört oft nur ein oder zwei Datenwörter. Wären die acht kaputten Kästchen verstreut, könnten acht Datenwörter betroffen sein. Größere Codes verteilen die Wörter zusätzlich auf mehrere Gruppen, damit ein Fleck nicht eine Gruppe allein trifft.\n\n**Wozu sind die großen Quadrate da?** Sie gehören nicht zur Nachricht. Die Kamera sucht nach dem Muster dunkel, hell, dreifach dunkel, hell, dunkel. Aus drei solchen Ecken weiß sie, wo der Code liegt und wie er gedreht ist. Gegen den Verlust einer Ecke hilft keine Reserve.\n\n**Was kostet der Schutz?** Um einen Anteil von 30 % unbekannter Fehler zu heilen, braucht man rund doppelt so viel Reserve, also etwa 60 % aller Datenwörter. Nur der Rest trägt die Nachricht. Für ein Plakat im Regen lohnt sich das, für eine saubere Bildschirmanzeige genügt Stufe L.\n\n**Wie findet man die richtige Gerade, ohne alles zu probieren?** Bei sechs Punkten gibt es nur 15 Paare, die kann man einzeln prüfen. Bei einem QR-Code mit über hundert Datenwörtern wären es viel zu viele Kombinationen. Deshalb rechnet man anders herum: Aus den empfangenen Werten bildet man Prüfsummen, die bei einer fehlerfreien Nachricht alle null sind. Sind sie es nicht, verraten sie in zwei Schritten erst die **Stellen** der Fehler und dann die richtigen Werte. Dein Handy schafft das in wenigen Millisekunden.\n\n**Wer hatte die Idee?** Irving Reed und Gustave Solomon haben sie 1960 auf fünf Seiten beschrieben. Damals war sie reine Mathematik, denn die Rechner waren zu langsam. Erst als Chips schneller wurden, kam das Verfahren in Raumsonden, CDs und schließlich in die QR-Codes.\n\n**Kann man damit auch Geheimnisse teilen?** Ja, und zwar mit demselben Lineal. Lege das Geheimnis auf den Startwert einer Geraden und gib fünf Menschen je einen Punkt. Ein einzelner Punkt verrät nichts, denn durch ihn gehen Geraden mit jedem beliebigen Start. Zwei Menschen zusammen können das Geheimnis aber ausrechnen. Mit einer Parabel braucht man drei. So schützt man Schlüssel, die keiner allein benutzen soll.',
    zh: '**为什么两个点就够？** 把尺子靠在两颗钉子上，它就不能再动了。计算时，两个点先给出步长，再给出起点。由点 (1 | 5) 和 (4 | 11)，走 3 步数值增加 6，每步 2。退回到 x = 0，就是 5 − 2 = 3。\n\n**更长的消息怎么办？** 用自由度更多的曲线。抛物线 y = a + b·x + c·x² 有三个数，由三个点确定。一般来说，k 个数放进一条 k − 1 次曲线，任意 k 个点就够了。如果发送 n 个点，就允许缺 n − k 个。\n\n**为什么错误的代价是两倍？** 缺失时，你知道**哪里**缺了。出错时，还得先找出来。错误的直线最多得到 k − 1 个正确点，再加上所有错误点。要让正确的直线一定获胜，它的点必须更多。6 个点、k = 2、2 个错误时，最坏情况是 4 对 1 + 2 = 3，刚好够。\n\n**为什么不用普通的数来算？** 高次曲线很快就会得出巨大的数值。而二维码里每个码字只有 8 比特，即 256 种可能。所以人们使用一个恰好有 256 个数的运算世界，加、减、乘、除都不会跑出去，它叫**有限域**。用点来确定曲线的想法不变。\n\n**二维码为什么特别能修复污渍？** 它把每八个小格合成一个码字。一道划痕碰到八个相邻的小格，往往只毁掉一两个码字。如果这八个坏格是分散的，就可能影响八个码字。较大的码还把码字分配到几个组里，使一块污渍不至于全落在同一组。\n\n**大方块是做什么的？** 它们不属于消息。相机寻找“深、浅、三倍深、浅、深”的图案。找到三个这样的角，就知道码在哪里、转了多少角度。丢了一个角，再多的备用也没用。\n\n**保护要付出什么？** 要修复占 30% 的未知错误，大约需要两倍的备用，即全部码字的约 60%，只有剩下的才用来装消息。贴在雨中的海报值得这样做；显示在干净的屏幕上，L 级就够了。\n\n**不逐一尝试，怎样找到正确的直线？** 六个点只有 15 对，可以一对一对地检查。而二维码有一百多个码字，组合多得根本试不完。所以反过来算：由收到的数值构造一些校验和，消息没有错误时它们全为零。如果不为零，就能分两步得出：先是错误的**位置**，再是正确的数值。手机只要几毫秒。\n\n**这个想法是谁提出的？** 欧文·里德和古斯塔夫·所罗门在 1960 年用五页纸写了出来。当时这只是纯数学，因为计算机太慢。等芯片变快以后，这种方法才用到太空探测器、CD，最后用到二维码上。\n\n**也能用它来分享秘密吗？** 能，用的还是同一把尺子。把秘密放在直线的起点值上，给五个人每人一个点。单独一个点什么也泄露不了，因为过这个点的直线可以有任意的起点。但两个人合起来就能算出秘密。用抛物线就需要三个人。不该由一个人单独使用的钥匙，就这样保护。',
    en: '**Why are two points enough?** Put a ruler against two nails: it can no longer move. In calculation two points first give the step and then the start. For the points (1 | 5) and (4 | 11) the value rises by 6 over 3 steps, so by 2 per step. Back to x = 0 this gives 5 − 2 = 3.\n\n**What do you do with longer messages?** You take curves with more freedom. A parabola y = a + b·x + c·x² has three numbers and is fixed by three points. In general: k numbers fit into a curve of degree k − 1, and any k points are enough. If you send n points, n − k of them may be missing.\n\n**Why do mistakes cost double?** With a gap you know **where** something is missing. With a mistake you first have to find out. The wrong line gets at most k − 1 correct points plus all the wrong ones. For the correct one to win for sure, it must have more. With 6 points, k = 2 and 2 mistakes, in the worst case it is 4 against 1 + 2 = 3. That is just enough.\n\n**Why not calculate with ordinary numbers?** Curves of higher degree quickly give gigantic values. But in a QR code every code word has only 8 bits, so 256 possibilities. So people use a world of arithmetic with exactly 256 numbers in which plus, minus, times and divided by never lead outside. It is called a **finite field**. The idea with the points stays the same.\n\n**Why does a QR code heal stains especially well?** It combines eight little squares each into one code word. A scratch that hits eight neighbouring squares often destroys only one or two code words. If the eight broken squares were scattered, eight code words could be affected. Larger codes also spread the words over several groups so that a stain does not hit one group alone.\n\n**What are the large squares for?** They do not belong to the message. The camera looks for the pattern dark, light, triple dark, light, dark. From three such corners it knows where the code lies and how it is turned. No reserve helps against the loss of a corner.\n\n**What does protection cost?** To heal a share of 30% unknown mistakes you need about twice as much reserve, so about 60% of all code words. Only the rest carries the message. For a poster in the rain this is worthwhile, for a clean screen display level L is enough.\n\n**How do you find the correct line without trying everything?** With six points there are only 15 pairs, which can be checked one by one. With a QR code of over a hundred code words there would be far too many combinations. So you calculate the other way round: from the values received you form check sums that are all zero for a message without mistakes. If they are not, they reveal in two steps first the **places** of the mistakes and then the correct values. Your phone manages this in a few milliseconds.\n\n**Who had the idea?** Irving Reed and Gustave Solomon described it on five pages in 1960. At the time it was pure mathematics, for the computers were too slow. Only when chips became faster did the method get into space probes, CDs and finally QR codes.\n\n**Can you also share secrets with it?** Yes, and with the same ruler. Put the secret on the starting value of a line and give five people one point each. A single point reveals nothing, for lines with any start at all pass through it. But two people together can work out the secret. With a parabola you need three. In this way keys are protected that nobody should use alone.'
  },
  formula: {
    intro: { de: 'Für n gesendete Werte und eine Nachricht aus k Zahlen:', zh: '发送 n 个值、消息为 k 个数时：', en: 'For n values sent and a message of k numbers:' },
    eq: 'L + 2 · F ≤ n − k',
    read: {
      de: 'Lücken plus doppelte Fehlerzahl dürfen die Reserve nicht übersteigen.',
      zh: '缺失数加上错误数的两倍，不得超过备用数。',
      en: 'Gaps plus twice the number of mistakes must not exceed the reserve.'
    },
    symbols: [
      ['n', { de: 'gesendete Werte', zh: '发送的值的个数', en: 'values sent' }],
      ['k', { de: 'Zahlen in der Nachricht', zh: '消息中数的个数', en: 'numbers in the message' }],
      ['L', { de: 'bekannte Lücken', zh: '已知的缺失', en: 'known gaps' }],
      ['F', { de: 'Fehler an unbekannter Stelle', zh: '位置未知的错误', en: 'mistakes at unknown places' }]
    ],
    example: {
      de: 'n = 6, k = 2: Reserve 4. Erlaubt sind 4 Lücken oder 2 Fehler oder 2 Lücken und 1 Fehler.',
      zh: 'n = 6，k = 2：备用 4。允许缺 4 个，或错 2 个，或缺 2 个并错 1 个。',
      en: 'n = 6, k = 2: reserve 4. Allowed are 4 gaps or 2 mistakes or 2 gaps and 1 mistake.'
    },
    deeper: {
      de: 'Beweis für Fehler: Die richtige Kurve trifft n − F Punkte. Eine andere Kurve vom Grad höchstens k − 1 stimmt mit ihr an höchstens k − 1 Stellen überein und kann zusätzlich die F falschen treffen. Sicher ist es, wenn n − F größer als k − 1 + F ist, also 2F kleiner oder gleich n − k.',
      zh: '关于错误的证明：正确的曲线经过 n − F 个点。另一条不超过 k − 1 次的曲线，与它最多在 k − 1 处相同，另外还可能经过 F 个错误点。只要 n − F 大于 k − 1 + F，即 2F 不大于 n − k，就一定可靠。',
      en: 'Proof for mistakes: the correct curve hits n − F points. Another curve of degree at most k − 1 agrees with it in at most k − 1 places and can in addition hit the F wrong ones. It is safe if n − F is greater than k − 1 + F, so 2F is less than or equal to n − k.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der QR-Code speichert jedes Kästchen einfach mehrfach.“', zh: '“二维码只是把每个小格多存几遍。”', en: '“The QR code simply stores every little square several times.”' },
      fix: {
        de: 'Die Reserve wird berechnet. Jeder Reservewert hängt von der ganzen Nachricht ab und kann jede Lücke füllen helfen.',
        zh: '备用值是算出来的。每个备用值都与整条消息有关，能帮助填补任何缺失。',
        en: 'The reserve is calculated. Every reserve value depends on the whole message and can help to fill any gap.'
      }
    },
    {
      claim: {
        de: '„Stufe H hilft auch, wenn eine Ecke mit dem großen Quadrat fehlt.“',
        zh: '“H 级连大方块的角丢了也能救。”',
        en: '“Level H also helps if a corner with the large square is missing.”'
      },
      fix: {
        de: 'Die Reserve schützt nur die Datenwörter. Ohne die Suchmuster findet die Kamera den Code oft gar nicht.',
        zh: '备用只保护码字。没有定位图案，相机往往根本找不到二维码。',
        en: 'The reserve only protects the code words. Without the finder patterns the camera often does not find the code at all.'
      }
    },
    {
      claim: { de: '„Ein lesbarer QR-Code ist auch sicher.“', zh: '“能读出的二维码就是安全的。”', en: '“A readable QR code is also safe.”' },
      fix: {
        de: 'Die Fehlerkorrektur prüft nur, ob er richtig gelesen wurde. Wohin die Adresse führt, musst du selbst prüfen.',
        zh: '纠错只能保证读得正确。网址通向哪里，得你自己检查。',
        en: 'Error correction only checks whether it was read correctly. Where the address leads you have to check yourself.'
      }
    }
  ],
  life: {
    de: '**CD und Blu-ray:** Kleine Kratzer hörst du nicht, weil die fehlenden Werte aus der Reserve berechnet werden.\n\n**Raumsonden:** Die Voyager-Sonden benutzten an den äußeren Planeten Reed-Solomon-Codes. Nachfragen wäre sinnlos, denn die Antwort bräuchte Stunden.\n\n**Rechenzentren:** Große Speicher verteilen Dateien samt Reserve auf viele Festplatten. Fallen einige aus, geht nichts verloren.\n\n**Zum Ausprobieren:** Denke dir Start und Schritt aus und schreibe sechs Werte auf. Lass jemanden einen verfälschen. Findest du ihn mit Lineal und Karopapier?',
    zh: '**CD 和蓝光光盘：** 小划痕你听不出来，因为缺的值由备用值算了出来。\n\n**太空探测器：** 旅行者号在外行星处使用了里德–所罗门码。要求重发没有意义，因为回答要等几个小时。\n\n**数据中心：** 大型存储把文件连同备用分散到许多硬盘上。坏掉几个，什么也不会丢。\n\n**动手试试：** 想好起点和步长，写下六个值，让别人改错一个。你能用直尺和方格纸找出来吗？',
    en: '**CD and Blu-ray:** you do not hear small scratches because the missing values are calculated from the reserve.\n\n**Space probes:** the Voyager probes used Reed-Solomon codes at the outer planets. Asking back would be pointless, for the answer would take hours.\n\n**Data centres:** large stores spread files together with a reserve over many hard disks. If some fail, nothing is lost.\n\n**Try it out:** think of a start and a step and write down six values. Let someone falsify one. Do you find it with ruler and squared paper?'
  },
  quiz: [
    {
      q: {
        de: 'Eine Nachricht aus 3 Zahlen (Parabel) wird als 9 Punkte gesendet. Wie viele unbekannte Fehler sind sicher heilbar?',
        zh: '由 3 个数组成的消息（抛物线）用 9 个点发送。最多能保证改正几个位置未知的错误？',
        en: 'A message of 3 numbers (parabola) is sent as 9 points. How many unknown mistakes can surely be healed?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
      answer: 1,
      explain: { de: 'Reserve 9 − 3 = 6, je Fehler 2, also 3.', zh: '备用 9 − 3 = 6，每个错误用 2，所以 3 个。', en: 'Reserve 9 − 3 = 6, 2 per mistake, so 3.' }
    },
    {
      q: {
        de: 'Wieder 9 Punkte einer Parabel. 4 fehlen an bekannter Stelle. Wie viele Fehler darf es zusätzlich geben?',
        zh: '仍是抛物线的 9 个点，已知缺了 4 个。另外还允许几个错误？',
        en: 'Again 9 points of a parabola. 4 are missing at known places. How many mistakes may there be in addition?'
      },
      options: [{ de: '0', zh: '0', en: '0' }, { de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }],
      answer: 2,
      explain: { de: '4 + 2 · 1 = 6, damit ist die Reserve aufgebraucht.', zh: '4 + 2 × 1 = 6，备用正好用完。', en: '4 + 2 · 1 = 6, which uses up the reserve.' }
    },
    {
      q: {
        de: 'Punkte einer Geraden: (0 | 20), (1 | 17), (2 | 15), (3 | 11), (4 | 8). Einer ist falsch. Welcher?',
        zh: '一条直线上的点：(0 | 20)、(1 | 17)、(2 | 15)、(3 | 11)、(4 | 8)。有一个错了，是哪个？',
        en: 'Points of a line: (0 | 20), (1 | 17), (2 | 15), (3 | 11), (4 | 8). One is wrong. Which?'
      },
      options: [{ de: 'bei x = 2', zh: 'x = 2 处', en: 'at x = 2' }, { de: 'bei x = 1', zh: 'x = 1 处', en: 'at x = 1' }, { de: 'bei x = 4', zh: 'x = 4 处', en: 'at x = 4' }],
      answer: 0,
      explain: { de: 'Der Schritt ist −3: 20, 17, 14, 11, 8.', zh: '步长是 −3：20、17、14、11、8。', en: 'The step is −3: 20, 17, 14, 11, 8.' }
    }
  ],
  ledger: [
    { v: 13, calc: () => 3 + 2 * 5, note: '' },
    { v: 2, calc: () => (11 - 5) / 3, note: '' },
    { v: 3, calc: () => 5 - 2, note: '' },
    { v: 4, calc: () => 6 - 2, note: '' },
    { v: 256, calc: () => 2 ** 8, note: '' },
    { v: 60, calc: () => 2 * 30, note: '%' },
    { v: 6, calc: () => 9 - 3, note: '' },
    { v: 14, calc: () => 20 - 3 * 2, note: '' },
    { v: 1, calc: () => (6 - 4) / 2, note: '' },
    { v: 15, calc: () => 6 * 5 / 2, note: '' }
  ]
});
