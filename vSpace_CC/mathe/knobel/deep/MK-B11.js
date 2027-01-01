/* MK-B11 · Wissen: Teilbarkeitsregeln selbst herleiten */
Lab.deep({
  id: 'MK-B11',
  lead: {
    de: 'Alle Regeln für Teilbarkeit folgen aus einer Idee: Zerlege 10, 100, 1000 in einen Teil, der aufgeht, und einen kleinen Rest. Wer das verstanden hat, muss keine Regel auswendig lernen.',
    zh: '所有整除规则都来自一个思想：把 10、100、1000 拆成能整除的部分和一点余数。懂了这一点，就不用死记任何规则。',
    en: 'All divisibility rules follow from one idea: split 10, 100, 1000 into a part that works out and a small remainder. Once you have understood this you need not learn any rule by heart.'
  },
  seen: {
    de: '<table><tr><th>Stelle</th><th>Zerlegung für 9</th><th>Rest</th><th>Zerlegung für 11</th><th>Rest</th></tr><tr><td>10</td><td>9 + 1</td><td>1</td><td>11 − 1</td><td>−1</td></tr><tr><td>100</td><td>99 + 1</td><td>1</td><td>99 + 1</td><td>1</td></tr><tr><td>1000</td><td>999 + 1</td><td>1</td><td>1001 − 1</td><td>−1</td></tr></table>',
    zh: '<table><tr><th>位值</th><th>对 9 的拆法</th><th>余</th><th>对 11 的拆法</th><th>余</th></tr><tr><td>10</td><td>9 + 1</td><td>1</td><td>11 − 1</td><td>−1</td></tr><tr><td>100</td><td>99 + 1</td><td>1</td><td>99 + 1</td><td>1</td></tr><tr><td>1000</td><td>999 + 1</td><td>1</td><td>1001 − 1</td><td>−1</td></tr></table>',
    en: '<table><tr><th>place</th><th>split for 9</th><th>rest</th><th>split for 11</th><th>rest</th></tr><tr><td>10</td><td>9 + 1</td><td>1</td><td>11 − 1</td><td>−1</td></tr><tr><td>100</td><td>99 + 1</td><td>1</td><td>99 + 1</td><td>1</td></tr><tr><td>1000</td><td>999 + 1</td><td>1</td><td>1001 − 1</td><td>−1</td></tr></table>'
  },
  why: {
    de: '**Warum bleibt von jeder Platte genau ein Würfel?** 100 = 11 · 9 + 1. Elf Neunerpakete sind weg, einer bleibt. Bei 10 und 1000 ist es genauso, denn 9, 99 und 999 bestehen nur aus Neunen und sind darum durch 9 teilbar.\n\n**Warum darf man die Pakete einfach vergessen?** Der Rest einer Summe hängt nur von den Resten der Teile ab. 234 besteht aus 2 · 99 + 3 · 9, was durch 9 geht, und aus 2 + 3 + 4. Über die Teilbarkeit entscheidet also allein die zweite Summe. Das gilt für **beliebig lange** Zahlen.\n\n**Warum wechselt bei 11 das Vorzeichen?** 10 ist um eins **kleiner** als 11. Das fehlende Stück zählt als −1. Zweimal hintereinander ergibt (−1) · (−1) = +1, darum hat 100 wieder den Rest 1. So entsteht von rechts gelesen das Muster + − + − …\n\n**Warum reicht bei 4 und 25 ein Blick auf zwei Ziffern?** 100 = 4 · 25. Alle Hunderter, Tausender und so weiter gehen schon auf. Bei 8 braucht man drei Ziffern, denn 1000 = 8 · 125. Bei 2, 5 und 10 genügt eine, denn 10 = 2 · 5.\n\n**Und für 6, 12 oder 15?** Zerlege in teilerfremde Faktoren. Durch 6 ist eine Zahl teilbar, wenn 2 **und** 3 sie teilen. Für 12 nimmt man 3 und 4. Falsch wäre 2 und 6, denn 18 ist durch beide teilbar, aber nicht durch 12.\n\n**Warum gibt es keine einfache Regel für 7?** 10 lässt bei 7 den Rest 3, 100 den Rest 2, 1000 den Rest 6. Die Reste sind alle verschieden. Man kann eine Regel bauen, doch Dividieren geht meist schneller.\n\n**Wie prüft man eine lange Zahl geschickt?** Beim Addieren der Ziffern darfst du jede 9 weglassen und auch Gruppen, die zusammen 9 ergeben. Bei 4 975 218 streichst du die 9, dann 4 und 5, dann 7 und 2, dann 1 und 8. Nichts bleibt übrig, also ist die Zahl durch 9 teilbar. Du rechnest dabei von Anfang an nur mit dem Rest. Für 3 streichst du genauso alle Dreien, Sechsen und Neunen.\n\n**Musterlösung.** „Behauptung: Vertauscht man die Ziffern einer zweistelligen Zahl, ist der Unterschied durch 9 teilbar. Die Zahl ist 10a + b, die vertauschte 10b + a. Der Unterschied ist 10a + b − 10b − a = 9a − 9b = 9 · (a − b). Er ist ein Vielfaches von 9.“ Buchstaben machen aus vielen Beispielen einen Beweis für **alle** Fälle.',
    zh: '**为什么每块板正好剩一个方块？** 100 = 11 × 9 + 1。拿走十一个九个一包，剩一个。10 和 1000 也一样，因为 9、99、999 全由 9 组成，所以能被 9 整除。\n\n**为什么可以不管那些包？** 和的余数只取决于各部分的余数。234 由能被 9 整除的 2 × 99 + 3 × 9 和 2 + 3 + 4 组成，所以能否整除只由第二个和决定。对**任意长**的数都成立。\n\n**为什么对 11 要变号？** 10 比 11 **少** 1，缺的那块算作 −1。连续两次得 (−1) × (−1) = +1，所以 100 的余数又是 1。于是从右往左就是 + − + − ……\n\n**为什么 4 和 25 只看两位？** 100 = 4 × 25，所有的百、千等都已整除。8 要看三位，因为 1000 = 8 × 125。2、5、10 只看一位，因为 10 = 2 × 5。\n\n**那么 6、12 或 15 呢？** 拆成互质的因数。能被 2 **又**能被 3 整除，就能被 6 整除。对 12 用 3 和 4。用 2 和 6 就错了，因为 18 能被这两个数整除，却不能被 12 整除。\n\n**为什么 7 没有简单的规则？** 10 除以 7 余 3，100 余 2，1000 余 6，余数各不相同。规则是能造出来的，但通常直接做除法更快。\n\n**怎样巧妙地检查很长的数？** 把数字相加时，每个 9 都可以划掉，凑成 9 的几个数字也可以一起划掉。4 975 218 中先划掉 9，再划掉 4 和 5，再是 7 和 2，再是 1 和 8。什么也不剩，所以能被 9 整除。这样从一开始就只在算余数。对 3 也一样，可以划掉所有的 3、6 和 9。\n\n**标准解答。** “命题：把两位数的数字对调，差能被 9 整除。原数是 10a + b，对调后是 10b + a。差为 10a + b − 10b − a = 9a − 9b = 9 × (a − b)，是 9 的倍数。”字母把许多例子变成对**所有**情况的证明。',
    en: '**Why does exactly one cube remain from every plate?** 100 = 11 · 9 + 1. Eleven packets of nine are gone, one remains. It is the same for 10 and 1000, because 9, 99 and 999 consist only of nines and so are divisible by 9.\n\n**Why may you simply forget the packets?** The remainder of a sum depends only on the remainders of the parts. 234 consists of 2 · 99 + 3 · 9, which is divisible by 9, and of 2 + 3 + 4. So the second sum alone decides about divisibility. This holds for numbers of **any length**.\n\n**Why does the sign change for 11?** 10 is one **less** than 11. The missing piece counts as −1. Twice in a row gives (−1) · (−1) = +1, so 100 has the remainder 1 again. Read from the right this makes the pattern + − + − …\n\n**Why is a look at two digits enough for 4 and 25?** 100 = 4 · 25. All hundreds, thousands and so on already work out. For 8 you need three digits, because 1000 = 8 · 125. For 2, 5 and 10 one is enough, because 10 = 2 · 5.\n\n**And for 6, 12 or 15?** Split into coprime factors. A number is divisible by 6 if 2 **and** 3 divide it. For 12 you take 3 and 4. 2 and 6 would be wrong, because 18 is divisible by both but not by 12.\n\n**Why is there no simple rule for 7?** For 7, 10 leaves the remainder 3, 100 the remainder 2, 1000 the remainder 6. The remainders are all different. You can build a rule, but dividing is usually faster.\n\n**How do you check a long number cleverly?** When adding the digits you may leave out every 9 and also groups that make 9 together. In 4 975 218 you cross out the 9, then 4 and 5, then 7 and 2, then 1 and 8. Nothing is left, so the number is divisible by 9. From the beginning you are calculating only with the remainder. For 3 you cross out all threes, sixes and nines in the same way.\n\n**Model solution.** “Claim: if you swap the digits of a two-digit number, the difference is divisible by 9. The number is 10a + b, the swapped one 10b + a. The difference is 10a + b − 10b − a = 9a − 9b = 9 · (a − b). It is a multiple of 9.” Letters turn many examples into a proof for **all** cases.'
  },
  formula: {
    intro: { de: 'Für eine dreistellige Zahl mit den Ziffern h, z, e:', zh: '对于百位 h、十位 z、个位 e 的三位数：', en: 'For a three-digit number with the digits h, z, e:' },
    eq: { de: '100h + 10z + e = 9 · (11h + z) + (h + z + e)', zh: '100h + 10z + e = 9 × (11h + z) + (h + z + e)', en: '100h + 10z + e = 9 · (11h + z) + (h + z + e)' },
    read: { de: 'Eine Zahl ist ein Vielfaches von 9 plus ihre Quersumme.', zh: '一个数等于 9 的倍数加上它的数字之和。', en: 'A number is a multiple of 9 plus its digit sum.' },
    symbols: [['h, z, e', { de: 'Hunderter-, Zehner- und Einerziffer', zh: '百位、十位、个位数字', en: 'digits of the hundreds, tens and ones' }]],
    example: { de: '234 = 9 · (22 + 3) + 9 = 225 + 9.', zh: '234 = 9 × (22 + 3) + 9 = 225 + 9。', en: '234 = 9 · (22 + 3) + 9 = 225 + 9.' },
    deeper: {
      de: 'Bildet man von der Quersumme wieder die Quersumme und so weiter, bleibt am Ende eine einzige Ziffer. Sie ist der Rest bei 9, wobei 9 für den Rest 0 steht. Früher prüfte man so Rechnungen („Neunerprobe“): Stimmen die Reste nicht überein, ist sicher ein Fehler drin. Stimmen sie überein, kann trotzdem einer drin sein.',
      zh: '对数字之和再求数字之和，这样下去，最后只剩一位数。它就是除以 9 的余数，其中 9 表示余 0。以前人们这样检验计算（“弃九法”）：余数不一致，肯定有错；一致，也仍可能有错。',
      en: 'If you take the digit sum of the digit sum and so on, one single digit remains in the end. It is the remainder for 9, where 9 stands for remainder 0. People used to check calculations this way (“casting out nines”): if the remainders do not agree, there is certainly a mistake. If they agree, there may still be one.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Endet eine Zahl auf 3, ist sie durch 3 teilbar.“', zh: '“末位是 3 的数能被 3 整除。”', en: '“If a number ends in 3, it is divisible by 3.”' },
      fix: {
        de: '13 und 23 zeigen das Gegenteil. Bei 3 zählen alle Ziffern.',
        zh: '13 和 23 就是反例。对 3 来说，所有数字都要看。',
        en: '13 and 23 show the opposite. For 3 all the digits count.'
      }
    },
    {
      claim: { de: '„Ist die Quersumme durch 7 teilbar, dann auch die Zahl.“', zh: '“数字之和能被 7 整除，这个数也能。”', en: '“If the digit sum is divisible by 7, so is the number.”' },
      fix: {
        de: '16 hat die Quersumme 7. Der Trick klappt nur, weil 10 bei 3 und 9 den Rest 1 lässt.',
        zh: '16 的数字和是 7。这个办法只因为 10 除以 3 和 9 余 1 才成立。',
        en: '16 has the digit sum 7. The trick works only because 10 leaves the remainder 1 for 3 and 9.'
      }
    },
    {
      claim: { de: '„Drei Beispiele beweisen die Regel.“', zh: '“三个例子就证明了规则。”', en: '“Three examples prove the rule.”' },
      fix: {
        de: 'Beispiele machen nur aufmerksam. Erst die Zerlegung 99 + 1 erklärt alle Fälle.',
        zh: '例子只能引起注意，拆成 99 + 1 才解释了所有情况。',
        en: 'Examples only draw attention. It is the split 99 + 1 that explains all cases.'
      }
    }
  ],
  life: {
    de: '**Prüfziffern:** Bei einer IBAN oder einer Buchnummer (ISBN) wird ein Rest mitgespeichert. Vertippt man sich, passt er meistens nicht mehr. So fällt der Fehler auf.\n\n**Zahlentrick:** Lass jemanden eine dreistellige Zahl mit verschiedenen Ziffern umdrehen und die kleinere von der größeren abziehen. Der Unterschied ist immer durch 99 teilbar.\n\n**Zum Ausprobieren:** Prüfe Hausnummern oder Kassenzettel im Kopf auf 3, 9 und 11.\n\n**Aufgabe zum Weiterdenken:** Finde die kleinste Zahl, die nur aus den Ziffern 0 und 1 besteht und durch 9 teilbar ist. (Tipp: Was muss die Quersumme sein?)',
    zh: '**校验码：** IBAN 账号或书号（ISBN）里都藏着一个余数。输错了，它多半就对不上，错误便暴露出来。\n\n**数字小魔术：** 让别人写一个各位不同的三位数，把它倒过来，用大的减小的。差总能被 99 整除。\n\n**动手试试：** 用心算检查门牌号或购物小票上的数能否被 3、9、11 整除。\n\n**思考题：** 求只由数字 0 和 1 组成、且能被 9 整除的最小正整数。（提示：数字之和必须是多少？）',
    en: '**Check digits:** an IBAN or a book number (ISBN) stores a remainder. If you mistype, it usually no longer fits. This is how the mistake is noticed.\n\n**Number trick:** have somebody reverse a three-digit number with different digits and subtract the smaller from the larger. The difference is always divisible by 99.\n\n**Try it out:** check house numbers or receipts in your head for 3, 9 and 11.\n\n**A problem to think about:** find the smallest number that consists only of the digits 0 and 1 and is divisible by 9. (Hint: what must the digit sum be?)'
  },
  quiz: [
    {
      q: { de: 'Welche Zahl ist durch 12 teilbar?', zh: '哪个数能被 12 整除？', en: 'Which number is divisible by 12?' },
      options: [{ de: '3 114', zh: '3 114', en: '3 114' }, { de: '5 122', zh: '5 122', en: '5 122' }, { de: '7 116', zh: '7 116', en: '7 116' }],
      answer: 2,
      explain: {
        de: '16 ist durch 4 teilbar, und 7 + 1 + 1 + 6 = 15 ist durch 3 teilbar. 14 und 22 sind nicht durch 4 teilbar.',
        zh: '16 能被 4 整除，7 + 1 + 1 + 6 = 15 能被 3 整除。14 和 22 不能被 4 整除。',
        en: '16 is divisible by 4, and 7 + 1 + 1 + 6 = 15 is divisible by 3. 14 and 22 are not divisible by 4.'
      }
    },
    {
      q: {
        de: 'Die vierstellige Zahl 2▢35 soll durch 11 teilbar sein. Welche Ziffer fehlt?',
        zh: '四位数 2▢35 要能被 11 整除。缺的数字是几？',
        en: 'The four-digit number 2▢35 is to be divisible by 11. Which digit is missing?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '0', zh: '0', en: '0' }, { de: '8', zh: '8', en: '8' }],
      answer: 1,
      explain: {
        de: 'Von rechts: 5 − 3 + x − 2 = x. Als Ziffer passt nur 0. Probe: 2035 = 185 · 11.',
        zh: '从右往左：5 − 3 + x − 2 = x。作为数字只有 0 合适。检验：2035 = 185 × 11。',
        en: 'From the right: 5 − 3 + x − 2 = x. As a digit only 0 fits. Check: 2035 = 185 · 11.'
      }
    },
    {
      q: {
        de: 'Du rechnest 47 · 38 und erhältst 1796. Was sagt die Neunerprobe?',
        zh: '你算 47 × 38，得到 1796。弃九法说明什么？',
        en: 'You work out 47 · 38 and get 1796. What does casting out nines say?'
      },
      options: [
        { de: 'Das Ergebnis ist sicher falsch.', zh: '结果肯定是错的。', en: 'The result is certainly wrong.' },
        { de: 'Das Ergebnis ist sicher richtig.', zh: '结果肯定是对的。', en: 'The result is certainly right.' },
        { de: 'Man kann nichts sagen.', zh: '什么也说明不了。', en: 'You cannot say anything.' }
      ],
      answer: 0,
      explain: {
        de: '47 hat den Rest 2, 38 den Rest 2, das Produkt also 4. Aber 1796 hat die Quersumme 23 und den Rest 5. Richtig ist 1786.',
        zh: '47 余 2，38 余 2，乘积应余 4。但 1796 的数字和是 23，余 5。正确答案是 1786。',
        en: '47 has remainder 2, 38 has remainder 2, so the product has 4. But 1796 has the digit sum 23 and the remainder 5. Correct is 1786.'
      }
    }
  ],
  ledger: [
    { v: 11, calc: () => (100 - 1) / 9, note: '' },
    { v: 0, calc: () => 4975218 % 9, note: '' },
    { v: 1786, calc: () => 47 * 38, note: '' },
    { v: 2035, calc: () => 185 * 11, note: '' },
    { v: 234, calc: () => 9 * 25 + 9, note: '' },
    { v: 5, calc: () => 1796 % 9, note: '' },
    { v: 3, calc: () => 10 % 7, note: '' },
    { v: 2, calc: () => 100 % 7, note: '' },
    { v: 6, calc: () => 1000 % 7, note: '' },
    { v: 0, calc: () => 7116 % 12, note: '' }
  ]
});
