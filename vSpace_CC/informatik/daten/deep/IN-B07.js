/* IN-B07 · Wissen: Zahlen mit Minus */
Lab.deep({
  id: 'IN-B07',
  lead: {
    de: 'Ein Computer hat kein Zeichen für Minus. Er liest einfach die Hälfte aller Muster als negative Zahlen, und zwar so geschickt, dass das Rechnen von selbst stimmt.',
    zh: '计算机没有负号。它把一半的图案读成负数，而且安排得很巧妙，计算自然就对了。',
    en: 'A computer has no sign for minus. It simply reads half of all patterns as negative numbers, and so cleverly that the arithmetic comes out right by itself.'
  },
  seen: {
    de: 'Vier Bits, auf zwei Arten gelesen:\n\n<table><tr><th>Muster</th><th>ohne Vorzeichen</th><th>mit Vorzeichen</th></tr><tr><td>0101</td><td>5</td><td>5</td></tr><tr><td>0111</td><td>7</td><td>7</td></tr><tr><td>1000</td><td>8</td><td>−8</td></tr><tr><td>1101</td><td>13</td><td>−3</td></tr><tr><td>1111</td><td>15</td><td>−1</td></tr></table>\n\nUnd 5 plus 1101 landete auf 2, genau wie 5 − 3.',
    zh: '四个比特，两种读法：\n\n<table><tr><th>图案</th><th>无符号</th><th>有符号</th></tr><tr><td>0101</td><td>5</td><td>5</td></tr><tr><td>0111</td><td>7</td><td>7</td></tr><tr><td>1000</td><td>8</td><td>−8</td></tr><tr><td>1101</td><td>13</td><td>−3</td></tr><tr><td>1111</td><td>15</td><td>−1</td></tr></table>\n\n5 加上 1101 停在 2，正好等于 5 − 3。',
    en: 'Four bits, read in two ways:\n\n<table><tr><th>pattern</th><th>without a sign</th><th>with a sign</th></tr><tr><td>0101</td><td>5</td><td>5</td></tr><tr><td>0111</td><td>7</td><td>7</td></tr><tr><td>1000</td><td>8</td><td>−8</td></tr><tr><td>1101</td><td>13</td><td>−3</td></tr><tr><td>1111</td><td>15</td><td>−1</td></tr></table>\n\nAnd 5 plus 1101 landed on 2, just like 5 − 3.'
  },
  why: {
    de: '**Warum ein Ring und keine Zahlengerade?** Weil der Platz begrenzt ist. Nach dem letzten Muster kommt wieder das erste. Du kennst solche Ringe: Auf der Uhr sind 11 Stunden vor dasselbe wie 1 Stunde zurück. Die Zeiger stehen am selben Platz. Mit vier Bits hat der Ring 16 Plätze, mit acht Bits 256.\n\n**Warum nimmt man nicht ein Bit nur für das Vorzeichen?** Das hat man versucht: vorne 1 für Minus, dahinter die Zahl. Dann wäre −3 das Muster 1011. Aber 0101 + 1011 ergibt 1 0000, also 0 statt 2. Man bräuchte eigene Rechenregeln. Außerdem gäbe es zwei Nullen, +0 und −0.\n\n**Wie findet man das Muster einer Minuszahl schnell?** Drehe alle Bits um und zähle 1 dazu. Für −3: 0011, umgedreht 1100, plus 1 ist 1101. Diese Schreibweise heißt [[zweierkomplement|Zweierkomplement]].\n\n**Warum klappt der Trick?** Eine Zahl und ihr umgedrehtes Muster ergeben zusammen immer 1111. Noch 1 dazu, und es springt auf 0000. Umgedreht plus 1 ist also genau das, was zur Null fehlt. Und das ist ja gerade die Minuszahl.\n\n**Woher weiß der Computer, ob 1101 nun 13 oder −3 ist?** Vom Muster her gar nicht. Das legt das Programm fest, ähnlich wie „Gift“ auf Deutsch und auf Englisch etwas anderes bedeutet. Das Addieren läuft in beiden Fällen gleich.\n\n**Warum gibt es −8, aber keine +8?** 16 Muster, eines davon ist die Null. Bleiben 15, das lässt sich nicht gerecht teilen. Die Minusseite bekommt eines mehr.\n\n**Und wenn mehr Bits da sind?** Mit 8 Bits heißt −3 nicht mehr 1101, sondern 1111 1101. Vorne wird mit dem Vorzeichenbit aufgefüllt: bei Minuszahlen mit Einsen, bei Pluszahlen mit Nullen. So bleibt der Wert gleich. −1 besteht immer nur aus Einsen, egal wie viele es sind.\n\n**Was geschieht bei einem Überlauf?** Der Zeiger läuft über die Grenze, und aus einer großen positiven Zahl wird eine große negative. Der Computer meldet das oft nicht. Gute Programme prüfen deshalb vorher, ob genug Platz da ist.',
    zh: '**为什么是圆环而不是数轴？** 因为位置有限，最后一个图案之后又是第一个。这样的圆环你很熟悉：钟面上向前 11 小时和向后 1 小时是一样的，指针停在同一处。四个比特的环有 16 个位置，八个比特有 256 个。\n\n**为什么不专门用一个比特表示负号？** 有人试过：最前面的 1 表示负，后面是数字。那样 −3 就是 1011。可是 0101 + 1011 得 1 0000，也就是 0，而不是 2。就得另设一套计算规则。而且还会有两个零，+0 和 −0。\n\n**怎样快速找出负数的图案？** 把所有比特翻转，再加 1。求 −3：0011 翻转成 1100，加 1 得 1101。这种写法叫做[[zweierkomplement|补码]]。\n\n**这个窍门为什么管用？** 一个数和它翻转后的图案相加总是 1111，再加 1 就跳到 0000。所以“翻转加 1”正好就是凑成零所缺的数，也就是它的负数。\n\n**计算机怎么知道 1101 是 13 还是 −3？** 从图案上完全看不出来，由程序来规定。就像汉字“行”，在不同的词里意思不同。做加法时两种情况完全一样。\n\n**为什么有 −8 却没有 +8？** 16 种图案里有一个是零，剩下 15 个，没法平分，负数那边多得一个。\n\n**比特更多时呢？** 用 8 个比特，−3 就不再是 1101，而是 1111 1101。前面用符号位填满：负数填 1，正数填 0，这样数值不变。−1 不管有多少比特，总是全由 1 组成。\n\n**溢出时会怎样？** 指针越过边界，很大的正数变成很大的负数。计算机往往不会提醒。所以好的程序会事先检查位置够不够。',
    en: '**Why a ring and not a number line?** Because the room is limited. After the last pattern comes the first again. You know such rings: on the clock 11 hours forward are the same as 1 hour back. The hands are at the same place. With four bits the ring has 16 places, with eight bits 256.\n\n**Why not take one bit just for the sign?** People have tried this: at the front 1 for minus, behind it the number. Then −3 would be the pattern 1011. But 0101 + 1011 gives 1 0000, that is 0 instead of 2. You would need calculating rules of their own. Besides there would be two zeros, +0 and −0.\n\n**How do you find the pattern of a negative number quickly?** Flip all the bits and add 1. For −3: 0011, flipped 1100, plus 1 is 1101. This notation is called [[zweierkomplement|two’s complement]].\n\n**Why does the trick work?** A number and its flipped pattern always give 1111 together. One more, and it jumps to 0000. So flipped plus 1 is exactly what is missing to make zero. And that is just what the negative number is.\n\n**How does the computer know whether 1101 is 13 or −3?** Not from the pattern at all. The program decides this, much as "gift" means something different in English and in German. Adding works the same way in both cases.\n\n**Why is there −8 but no +8?** 16 patterns, one of them is zero. That leaves 15, which cannot be shared fairly. The minus side gets one more.\n\n**And if there are more bits?** With 8 bits −3 is no longer 1101 but 1111 1101. The front is filled up with the sign bit: with ones for negative numbers, with zeros for positive ones. In this way the value stays the same. −1 always consists of nothing but ones, however many there are.\n\n**What happens at an overflow?** The pointer runs across the border, and a large positive number becomes a large negative one. The computer often does not report this. Good programs therefore check beforehand whether there is enough room.'
  },
  formula: {
    intro: { de: 'So liest man vier Bits mit Vorzeichen:', zh: '四个比特按有符号数这样读：', en: 'This is how you read four bits with a sign:' },
    eq: { de: 'Zahl = −8 · a + 4 · b + 2 · c + 1 · d', zh: '数 = −8 · a + 4 · b + 2 · c + 1 · d', en: 'number = −8 · a + 4 · b + 2 · c + 1 · d' },
    read: {
      de: 'Nur das vorderste Bit zählt negativ, alle anderen wie gewohnt.',
      zh: '只有最前面的比特代表负值，其余照常。',
      en: 'Only the front bit counts negatively, all the others as usual.'
    },
    symbols: [
      [
        { de: 'a, b, c, d', zh: 'a、b、c、d', en: 'a, b, c, d' },
        { de: 'die vier Bits von links nach rechts, jedes 0 oder 1', zh: '从左到右的四个比特，每个是 0 或 1', en: 'the four bits from left to right, each 0 or 1' }
      ]
    ],
    example: {
      de: 'Rechne 6 − 4 so, wie es der Computer tut.\n\n1. Muster für 4: 0100\n\n2. Umdrehen: 1011, plus 1: 1100. Probe: −8 + 4 = −4\n\n3. Addieren: 0110 + 1100 = 1 0010\n\n4. Das fünfte Bit fällt weg: 0010 ist 2\n\nOhne Vorzeichen gelesen war es 6 + 12 = 18, und 18 − 16 = 2.',
      zh: '像计算机那样算 6 − 4。\n\n1. 4 的图案：0100\n\n2. 翻转：1011，加 1：1100。验算：−8 + 4 = −4\n\n3. 相加：0110 + 1100 = 1 0010\n\n4. 第五个比特丢掉：0010 就是 2\n\n按无符号数读，就是 6 + 12 = 18，而 18 − 16 = 2。',
      en: 'Work out 6 − 4 the way the computer does.\n\n1. Pattern for 4: 0100\n\n2. Flip: 1011, plus 1: 1100. Check: −8 + 4 = −4\n\n3. Add: 0110 + 1100 = 1 0010\n\n4. The fifth bit drops out: 0010 is 2\n\nRead without a sign it was 6 + 12 = 18, and 18 − 16 = 2.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„1011 ist −3, denn 011 ist 3 und vorne steht Minus.“',
        zh: '“1011 是 −3，因为 011 是 3，前面是负号。”',
        en: '"1011 is −3, because 011 is 3 and there is a minus in front."'
      },
      fix: { de: 'Das vorderste Bit zählt −8. Also −8 + 2 + 1 = −5.', zh: '最前面的比特代表 −8。所以是 −8 + 2 + 1 = −5。', en: 'The front bit counts −8. So −8 + 2 + 1 = −5.' }
    },
    {
      claim: { de: '„Wenn das fünfte Bit wegfällt, ist das Ergebnis falsch.“', zh: '“第五个比特丢掉了，结果就错了。”', en: '"If the fifth bit drops out, the result is wrong."' },
      fix: {
        de: 'Mit Vorzeichen gehört das Wegfallen dazu. Falsch wird es erst, wenn das wahre Ergebnis unter −8 oder über 7 liegt.',
        zh: '有符号时，丢掉它本来就是方法的一部分。只有真正的结果小于 −8 或大于 7 时才会出错。',
        en: 'With a sign, dropping it is part of the method. It only goes wrong if the true result lies below −8 or above 7.'
      }
    },
    {
      claim: { de: '„Zum Abziehen braucht man eine eigene Schaltung.“', zh: '“做减法需要专门的电路。”', en: '"For subtracting you need a circuit of its own."' },
      fix: { de: 'Umdrehen, 1 dazu, addieren. Das erledigt das Addierwerk mit.', zh: '翻转、加 1、相加，加法器就能完成。', en: 'Flip, add 1, add. The adder does this along the way.' }
    }
  ],
  life: {
    de: '**Uhr als Ring.** Es ist 5 Uhr. Wie spät war es vor 3 Stunden? Rechne es mit Plus: 5 + 9 = 14, und 14 ist auf der Uhr 2.\n\n**Kilometerzähler.** Bei alten Fahrradtachos kommt nach 9999 wieder 0000. Dreht man von 0000 einen Kilometer zurück, steht da 9999. Hier spielt 9999 die Rolle von −1.\n\n**Das Jahr 2038.** Viele Geräte zählen die Sekunden seit 1970 mit 32 Bits und Vorzeichen. Im Januar 2038 läuft dieser Zähler über. Neue Geräte nehmen 64 Bits.\n\n**Zahlenring basteln.** Schneide aus Pappe eine Scheibe mit 8 Feldern für drei Bits. Welche Zahlen von −4 bis 3 gehören wohin?',
    zh: '**钟面圆环。** 现在 5 点，3 小时前是几点？用加法算：5 + 9 = 14，14 在钟面上就是 2。\n\n**里程表。** 老式自行车码表 9999 之后又是 0000。从 0000 倒退一千米，就显示 9999。这里 9999 扮演的就是 −1。\n\n**2038 年。** 许多设备用 32 比特的有符号数，记录从 1970 年起的秒数。到 2038 年 1 月，这个计数器会溢出。新设备用 64 比特。\n\n**做一个数字环。** 用纸板剪一个有 8 格的圆盘，表示三个比特。−4 到 3 分别该放在哪里？',
    en: '**Clock as a ring.** It is 5 o’clock. What time was it 3 hours ago? Work it out with plus: 5 + 9 = 14, and on the clock 14 is 2.\n\n**Mileometer.** On old bicycle counters 9999 is followed by 0000. If you turn back one kilometre from 0000, it shows 9999. Here 9999 plays the part of −1.\n\n**The year 2038.** Many devices count the seconds since 1970 with 32 bits and a sign. In January 2038 this counter overflows. New devices take 64 bits.\n\n**Make a number ring.** Cut a disc of cardboard with 8 fields for three bits. Where do the numbers from −4 to 3 belong?'
  },
  quiz: [
    {
      q: { de: 'Welches Muster hat −5 bei vier Bits?', zh: '四个比特时，−5 的图案是什么？', en: 'Which pattern does −5 have with four bits?' },
      options: [{ de: '1101', zh: '1101', en: '1101' }, { de: '1011', zh: '1011', en: '1011' }, { de: '1010', zh: '1010', en: '1010' }],
      answer: 1,
      explain: { de: '0101 umdrehen: 1010, plus 1: 1011.', zh: '0101 翻转得 1010，加 1 得 1011。', en: 'Flip 0101: 1010, plus 1: 1011.' }
    },
    {
      q: { de: 'Welche Zahlen passen mit Vorzeichen in **8** Bits?', zh: '有符号时，**8** 个比特能表示哪些数？', en: 'Which numbers fit into **8** bits with a sign?' },
      options: [
        { de: '−128 bis 127', zh: '−128 到 127', en: '−128 to 127' },
        { de: '−256 bis 255', zh: '−256 到 255', en: '−256 to 255' },
        { de: '−127 bis 128', zh: '−127 到 128', en: '−127 to 128' }
      ],
      answer: 0,
      explain: {
        de: '256 Muster, die Hälfte negativ. Die Null gehört zur anderen Hälfte.',
        zh: '256 种图案，一半是负数，零属于另一半。',
        en: '256 patterns, half of them negative. Zero belongs to the other half.'
      }
    },
    {
      q: {
        de: 'Vier Bits mit Vorzeichen: Bei welcher Aufgabe gibt es einen Überlauf?',
        zh: '四个比特、有符号：哪道题会溢出？',
        en: 'Four bits with a sign: in which sum is there an overflow?'
      },
      options: [{ de: '7 + (−8)', zh: '7 + (−8)', en: '7 + (−8)' }, { de: '−3 + (−4)', zh: '−3 + (−4)', en: '−3 + (−4)' }, { de: '5 + 4', zh: '5 + 4', en: '5 + 4' }],
      answer: 2,
      explain: { de: '9 liegt über 7. Heraus käme −7.', zh: '9 超过了 7，结果会变成 −7。', en: '9 lies above 7. The result would be −7.' }
    }
  ],
  ledger: [
    { v: -4, calc: () => -8 + 4, note: '' },
    { v: -5, calc: () => -8 + 2 + 1, note: '' },
    { v: 18, calc: () => 6 + 12, note: '' },
    { v: 2, calc: () => 18 - 16, note: '' },
    { v: 14, calc: () => 5 + 9, note: '' },
    { v: 2, calc: () => 14 - 12, note: '' },
    { v: 15, calc: () => 16 - 1, note: '' },
    { v: -128, calc: () => -(2 ** 7), note: '' },
    { v: 127, calc: () => 2 ** 7 - 1, note: '' },
    { v: -7, calc: () => 9 - 16, note: '' },
    { v: 2038, calc: () => 1970 + 2 ** 31 / 86400 / 365.25, note: 'text: January 2038' }
  ]
});
