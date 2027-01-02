/* MK-C18 · Wissen: Abschätzen und Reste: wie man die Quersumme in den Griff bekommt */
Lab.deep({
  id: 'MK-C18',
  lead: {
    de: 'Die Quersumme springt: Von 499 auf 500 fällt sie von 22 auf 5. Mit Umformen allein kommt man ihr nicht bei. Zwei Eigenschaften machen sie trotzdem berechenbar: Sie ist klein, und sie hat denselben Neunerrest wie die Zahl.',
    zh: '数字和会跳：从 499 到 500，它从 22 掉到 5。光靠变形对付不了它。但有两个性质让它可以把握：它很小，而且除以 9 的余数与原数相同。',
    en: 'The digit sum jumps: from 499 to 500 it falls from 22 to 5. Rearranging alone does not get you anywhere. Two properties still make it manageable: it is small, and it has the same remainder with 9 as the number.'
  },
  seen: {
    de: '<table><tr><th>n + Q(n) = z</th><th>n mindestens</th><th>Rest von n bei 9</th><th>zu prüfen</th><th>Lösung</th></tr><tr><td>z = 500</td><td>478</td><td>7</td><td>484, 493</td><td>484</td></tr><tr><td>z = 400</td><td>379</td><td>2</td><td>380, 389, 398</td><td>–</td></tr><tr><td>z = 1000</td><td>973</td><td>5</td><td>977, 986, 995</td><td>977</td></tr></table>',
    zh: '<table><tr><th>n + Q(n) = z</th><th>n 至少</th><th>n 除以 9 的余数</th><th>要检查的数</th><th>解</th></tr><tr><td>z = 500</td><td>478</td><td>7</td><td>484, 493</td><td>484</td></tr><tr><td>z = 400</td><td>379</td><td>2</td><td>380, 389, 398</td><td>–</td></tr><tr><td>z = 1000</td><td>973</td><td>5</td><td>977, 986, 995</td><td>977</td></tr></table>',
    en: '<table><tr><th>n + Q(n) = z</th><th>n at least</th><th>remainder of n with 9</th><th>to be tested</th><th>solution</th></tr><tr><td>z = 500</td><td>478</td><td>7</td><td>484, 493</td><td>484</td></tr><tr><td>z = 400</td><td>379</td><td>2</td><td>380, 389, 398</td><td>–</td></tr><tr><td>z = 1000</td><td>973</td><td>5</td><td>977, 986, 995</td><td>977</td></tr></table>'
  },
  why: {
    de: '**Warum haben n und die Quersumme denselben Rest bei 9?** Eine 1 an der Zehnerstelle ist 10 wert, das sind 9 + 1. An der Hunderterstelle sind es 99 + 1, an der Tausenderstelle 999 + 1. Lässt man überall die Neunen weg, bleibt von jeder Ziffer nur ihr eigener Wert. Genau das ist die Quersumme. Weggelassen wurden nur Vielfache von 9. Der Unterschied n − Q(n) ist darum immer durch 9 teilbar.\n\n**Warum ist die Quersumme so viel kleiner als die Zahl?** Eine Zahl mit k Stellen hat höchstens die Quersumme 9 · k, sie selbst ist aber mindestens so groß wie eine 1 mit k − 1 Nullen. Kommt eine Stelle hinzu, steigt die eine Grenze um 9, die andere verzehnfacht sich. Ab einer bestimmten Stellenzahl kann eine Gleichung zwischen n und Q(n) also gar nicht mehr stimmen. Übrig bleiben endlich viele Fälle, und die lassen sich alle prüfen.\n\n**Warum ist die größte Quersumme unter 500 gleich 22?** Die Hunderterziffer ist höchstens 4, die beiden anderen höchstens 9. Zusammen ist das 4 + 9 + 9, und die Zahl 499 erreicht es. Vorsicht bei Grenzen wie 2000: Nicht 9 + 9 + 9 + 9, sondern 1 + 9 + 9 + 9 = 28 ist das Höchste.\n\n**Warum genügt es, nur jede neunte Zahl zu prüfen?** Ist n + Q(n) = 500, so lässt die linke Seite bei 9 denselben Rest wie 2n. 500 hat den Rest 5. Von den Resten 0 bis 8 ergibt nur die 7 verdoppelt den Rest 5, denn 14 = 9 + 5. Im Bereich von 478 bis 499 haben nur 484 und 493 den Rest 7. Aus 22 Kandidaten sind 2 geworden.\n\n**Warum reicht der Rest allein nicht?** Er ist eine notwendige Bedingung, keine hinreichende. 493 hat den richtigen Rest und ist trotzdem keine Lösung, denn 493 + 16 = 509. Jeder übrige Kandidat muss wirklich eingesetzt werden. Umgekehrt ist ein falscher Rest ein sicheres Ausschlusszeichen, ganz ohne Rechnung.\n\n**Warum gibt es manchmal gar keine Lösung?** Wächst n um 1, so wächst n + Q(n) meistens um 2. Bei einem Zehnerübergang fällt die Quersumme dagegen um 8 oder mehr. Die Werte laufen also nicht lückenlos durch: Manche werden doppelt getroffen, andere nie. 101 ergibt sich zum Beispiel aus 91 + 10 und aus 100 + 1. Dagegen ist 400 nicht erreichbar.\n\n**Warum rechnet man bei „m-mal so groß“ mit Ziffern?** Aus n = 7 · Q(n) wird für zweistellige Zahlen 10a + b = 7a + 7b, also a = 2b. Die Gleichung mit der Quersumme ist zu einer einfachen Beziehung zwischen zwei Ziffern geworden. Weil a höchstens 9 ist, kann b nur 1, 2, 3 oder 4 sein. So entstehen 21, 42, 63 und 84.\n\n**In welcher Reihenfolge geht man vor?** Zuerst die Schranke, denn sie macht aus unendlich vielen Zahlen endlich viele. Dann der Rest, denn er streicht die meisten davon. Zuletzt das Einsetzen. Wer mit dem Einsetzen beginnt, findet vielleicht eine Lösung, kann aber nicht begründen, dass es die einzige ist.\n\n**Musterlösung: elfmal die Quersumme.** „Gesucht sind alle positiven ganzen Zahlen n mit n = 11 · Q(n). *Stellenzahl:* Hat n genau k Stellen, so ist Q(n) ≤ 9k, also n ≤ 99k. Für k = 4 wäre n ≤ 396, aber n ≥ 1000. Für jede weitere Stelle wächst die rechte Grenze nur um 99, die kleinste k-stellige Zahl verzehnfacht sich. Also hat n höchstens drei Stellen. *Eine Stelle:* n = 11n ist für positive n unmöglich. *Zwei Stellen:* 10a + b = 11a + 11b verlangt 0 = a + 10b, unmöglich wegen a ≥ 1. *Drei Stellen:* 100a + 10b + c = 11a + 11b + 11c, also 89a = b + 10c. Die rechte Seite ist höchstens 99, also ist a = 1 und b + 10c = 89. Das geht nur mit c = 8 und b = 9. Probe: 198 = 11 · 18. Die einzige Lösung ist 198.“\n\nDie Lösung enthält alle drei Werkzeuge: eine Grenze für die Stellenzahl, eine Gleichung für die Ziffern und die Probe.',
    zh: '**为什么 n 与它的数字和除以 9 余数相同？** 十位上的 1 值 10，也就是 9 + 1。百位上是 99 + 1，千位上是 999 + 1。把所有的 9 都去掉，每个数字只剩下它自己的值，这正是数字和。去掉的都是 9 的倍数，所以 n − Q(n) 总能被 9 整除。\n\n**为什么数字和比原数小得多？** k 位数的数字和最多是 9 × k，而这个数本身至少是 1 后面跟 k − 1 个零。多一位，前一个界限只加 9，后一个却变成十倍。所以位数多到一定程度，n 与 Q(n) 之间的等式就不可能成立，只剩有限种情况，可以全部检查。\n\n**为什么 500 以下最大的数字和是 22？** 百位最大是 4，另外两位最大是 9，合起来 4 + 9 + 9，而 499 正好达到。遇到 2000 这样的界限要小心：最大值不是 9 + 9 + 9 + 9，而是 1 + 9 + 9 + 9 = 28。\n\n**为什么每九个数只要检查一个？** 如果 n + Q(n) = 500，左边除以 9 的余数与 2n 相同。500 的余数是 5。在 0 到 8 中，只有 7 加倍后余 5，因为 14 = 9 + 5。从 478 到 499，只有 484 和 493 的余数是 7。22 个候选变成了 2 个。\n\n**为什么光有余数不够？** 它是必要条件，不是充分条件。493 的余数对，却不是解，因为 493 + 16 = 509。剩下的每个候选都要真正代入检查。反过来，余数不对就一定可以排除，不必再算。\n\n**为什么有时根本没有解？** n 增加 1 时，n + Q(n) 多半增加 2。而遇到进位时，数字和至少减少 8。所以这些值并不是一个不漏地走过去：有的被碰到两次，有的永远碰不到。例如 101 既等于 91 + 10，又等于 100 + 1；而 400 达不到。\n\n**为什么“是数字和的 m 倍”要用数字来算？** 对两位数，n = 7 × Q(n) 变成 10a + b = 7a + 7b，即 a = 2b。含数字和的方程变成了两个数字之间的简单关系。因为 a 最大是 9，b 只能是 1、2、3、4，得到 21、42、63、84。\n\n**按什么顺序做？** 先用界限，它把无穷多个数变成有限个。再用余数，它划掉其中的大多数。最后代入检查。如果一开始就代入，也许能找到一个解，却说不清为什么它是唯一的。\n\n**标准解答：数字和的 11 倍。** “求所有满足 n = 11 × Q(n) 的正整数 n。*位数：* 若 n 恰有 k 位，则 Q(n) ≤ 9k，所以 n ≤ 99k。k = 4 时 n ≤ 396，但 n ≥ 1000。每多一位，右边的界限只加 99，而最小的 k 位数变成十倍。所以 n 最多三位。*一位：* n = 11n 对正数不可能。*两位：* 10a + b = 11a + 11b 要求 0 = a + 10b，因为 a ≥ 1 而不可能。*三位：* 100a + 10b + c = 11a + 11b + 11c，所以 89a = b + 10c。右边最多是 99，所以 a = 1，b + 10c = 89，只能是 c = 8，b = 9。验算：198 = 11 × 18。唯一的解是 198。”\n\n这个解答用到了全部三件工具：位数的界限、关于数字的方程、验算。',
    en: '**Why do n and its digit sum have the same remainder with 9?** A 1 in the tens place is worth 10, that is 9 + 1. In the hundreds place it is 99 + 1, in the thousands place 999 + 1. If you leave out the nines everywhere, only its own value remains of each digit. That is exactly the digit sum. Only multiples of 9 were left out. So the difference n − Q(n) is always divisible by 9.\n\n**Why is the digit sum so much smaller than the number?** A number with k digits has at most the digit sum 9 · k, but it is itself at least as large as a 1 with k − 1 zeros. With one more digit the first bound rises by 9, the other becomes ten times as large. So from a certain number of digits on, an equation between n and Q(n) can no longer hold. Finitely many cases remain, and all of them can be tested.\n\n**Why is the largest digit sum below 500 equal to 22?** The hundreds digit is at most 4, the two others at most 9. Together this is 4 + 9 + 9, and the number 499 reaches it. Be careful with bounds such as 2000: not 9 + 9 + 9 + 9 but 1 + 9 + 9 + 9 = 28 is the maximum.\n\n**Why is it enough to test only every ninth number?** If n + Q(n) = 500, the left side leaves the same remainder with 9 as 2n. 500 has the remainder 5. Of the remainders 0 to 8 only 7 gives the remainder 5 when doubled, because 14 = 9 + 5. In the range from 478 to 499 only 484 and 493 have the remainder 7. 22 candidates have become 2.\n\n**Why is the remainder alone not enough?** It is a necessary condition, not a sufficient one. 493 has the right remainder and is still no solution, because 493 + 16 = 509. Every remaining candidate must really be inserted. Conversely, a wrong remainder excludes a number for certain, without any calculation.\n\n**Why is there sometimes no solution at all?** When n grows by 1, n + Q(n) usually grows by 2. When a ten is passed, however, the digit sum falls by 8 or more. So the values do not run through without gaps: some are hit twice, others never. For example, 101 comes from 91 + 10 and from 100 + 1. In contrast, 400 cannot be reached.\n\n**Why do you calculate with digits for “m times as large”?** For two-digit numbers n = 7 · Q(n) becomes 10a + b = 7a + 7b, so a = 2b. The equation with the digit sum has become a simple relation between two digits. Because a is at most 9, b can only be 1, 2, 3 or 4. This gives 21, 42, 63 and 84.\n\n**In which order do you proceed?** First the bound, because it turns infinitely many numbers into finitely many. Then the remainder, because it crosses out most of them. Finally the insertion. If you start by inserting, you may find a solution, but you cannot explain why it is the only one.\n\n**Model solution: eleven times the digit sum.** “We look for all positive whole numbers n with n = 11 · Q(n). *Number of digits:* if n has exactly k digits, then Q(n) ≤ 9k, so n ≤ 99k. For k = 4 we would have n ≤ 396, but n ≥ 1000. For every further digit the right bound grows only by 99, while the smallest k-digit number becomes ten times as large. So n has at most three digits. *One digit:* n = 11n is impossible for positive n. *Two digits:* 10a + b = 11a + 11b requires 0 = a + 10b, impossible because a ≥ 1. *Three digits:* 100a + 10b + c = 11a + 11b + 11c, so 89a = b + 10c. The right side is at most 99, so a = 1 and b + 10c = 89. This only works with c = 8 and b = 9. Check: 198 = 11 · 18. The only solution is 198.”\n\nThe solution contains all three tools: a bound for the number of digits, an equation for the digits, and the check.'
  },
  formula: {
    intro: {
      de: 'Q(n) sei die Quersumme einer Zahl n mit k Stellen. Dann gilt:',
      zh: '设 Q(n) 是 k 位数 n 的数字和。那么：',
      en: 'Let Q(n) be the digit sum of a number n with k digits. Then:'
    },
    eq: 'Q(n) ≤ 9 · k,   9 | n − Q(n)',
    read: {
      de: 'Die Quersumme ist höchstens neunmal die Stellenzahl, und n − Q(n) ist durch 9 teilbar.',
      zh: '数字和最多是位数的九倍，而且 n − Q(n) 能被 9 整除。',
      en: 'The digit sum is at most nine times the number of digits, and n − Q(n) is divisible by 9.'
    },
    symbols: [
      ['n', { de: 'die Zahl', zh: '这个数', en: 'the number' }],
      ['Q(n)', { de: 'ihre Quersumme', zh: '它的数字和', en: 'its digit sum' }],
      ['k', { de: 'Anzahl der Stellen von n', zh: 'n 的位数', en: 'number of digits of n' }]
    ],
    example: {
      de: 'n = 484: Q(n) = 16 ≤ 27, und 484 − 16 = 468 = 9 · 52.',
      zh: 'n = 484：Q(n) = 16 ≤ 27，484 − 16 = 468 = 9 × 52。',
      en: 'n = 484: Q(n) = 16 ≤ 27, and 484 − 16 = 468 = 9 · 52.'
    }
  },
  mistakes: [
    {
      claim: { de: '„n hat bei 9 den richtigen Rest, also ist es eine Lösung.“', zh: '“n 除以 9 的余数对了，所以它是解。”', en: '“n has the right remainder with 9, so it is a solution.”' },
      fix: {
        de: 'Der Rest schließt nur aus. Ob eine übrige Zahl passt, zeigt erst das Einsetzen.',
        zh: '余数只能用来排除。剩下的数是否符合，要代入才知道。',
        en: 'The remainder only excludes. Whether a remaining number fits is shown only by inserting it.'
      }
    },
    {
      claim: { de: '„Die größte Quersumme bis 2000 ist 36.“', zh: '“2000 以内最大的数字和是 36。”', en: '“The largest digit sum up to 2000 is 36.”' },
      fix: {
        de: 'Dazu müsste die Tausenderziffer 9 sein. Mit 1999 erreicht man 28.',
        zh: '那样千位就得是 9。1999 的数字和是 28。',
        en: 'For that the thousands digit would have to be 9. With 1999 you reach 28.'
      }
    },
    {
      claim: { de: '„Quersumme verdoppelt sich, wenn man die Zahl verdoppelt.“', zh: '“数加倍，数字和也加倍。”', en: '“The digit sum doubles when the number is doubled.”' },
      fix: {
        de: 'Nur ohne Übertrag. 15 hat die Quersumme 6, 30 aber nur 3.',
        zh: '只有不进位时才这样。15 的数字和是 6，而 30 只有 3。',
        en: 'Only without a carry. 15 has the digit sum 6, but 30 only 3.'
      }
    }
  ],
  life: {
    de: '**Neunerprobe:** Früher prüfte man lange Rechnungen mit Quersummen. Stimmen die Neunerreste nicht, steckt sicher ein Fehler darin. Stimmen sie, kann trotzdem einer übrig sein, etwa vertauschte Ziffern.\n\n**Selbstzahlen:** Zahlen wie 400, die sich nicht als n + Q(n) schreiben lassen, haben einen eigenen Namen. Die ersten sind 1, 3, 5, 7, 9, 20, 31, 42 und 53. Der indische Mathematiker Kaprekar hat sie untersucht.\n\n**Informatik:** „Erst den Suchraum begrenzen, dann filtern, dann prüfen“ ist auch das Muster vieler schneller Programme.\n\n**Aufgabe zum Weiterdenken:** Für welche zweistelligen Zahlen ist n − Q(n) = 54? Schreibe n als 10a + b. Warum sind es gerade zehn Zahlen hintereinander?',
    zh: '**弃九验算：** 从前人们用数字和来检查冗长的计算。除以 9 的余数不对，就一定有错。余数对了，也可能还有错，例如两个数字写反了。\n\n**自我数：** 像 400 这样不能写成 n + Q(n) 的数有专门的名字，叫自我数。最前面几个是 1、3、5、7、9、20、31、42、53。印度数学家卡普雷卡研究过它们。\n\n**计算机科学：** “先限定搜索范围，再过滤，最后检查”，也是许多快速程序的套路。\n\n**思考题：** 对哪些两位数，n − Q(n) = 54？把 n 写成 10a + b。为什么恰好是连续的十个数？',
    en: '**Casting out nines:** in the past long calculations were checked with digit sums. If the remainders with 9 do not agree, there is certainly an error. If they agree, one can still be left, for example swapped digits.\n\n**Self numbers:** numbers such as 400 that cannot be written as n + Q(n) have a name of their own. The first ones are 1, 3, 5, 7, 9, 20, 31, 42 and 53. The Indian mathematician Kaprekar studied them.\n\n**Computer science:** “first limit the search space, then filter, then test” is also the pattern of many fast programs.\n\n**A problem to think about:** for which two-digit numbers is n − Q(n) = 54? Write n as 10a + b. Why are they exactly ten numbers in a row?'
  },
  quiz: [
    {
      q: { de: 'n + Q(n) = 1000. Welchen Bereich muss man untersuchen?', zh: 'n + Q(n) = 1000。要检查哪个范围？', en: 'n + Q(n) = 1000. Which range must you examine?' },
      options: [
        { de: '964 bis 999', zh: '964 到 999', en: '964 to 999' },
        { de: '973 bis 999', zh: '973 到 999', en: '973 to 999' },
        { de: '1 bis 999, kürzer geht es nicht', zh: '1 到 999，不能再缩小', en: '1 to 999, it cannot be shorter' }
      ],
      answer: 1,
      explain: {
        de: 'n ist höchstens dreistellig, also Q(n) ≤ 27 und n ≥ 1000 − 27 = 973.',
        zh: 'n 最多三位，所以 Q(n) ≤ 27，n ≥ 1000 − 27 = 973。',
        en: 'n has at most three digits, so Q(n) ≤ 27 and n ≥ 1000 − 27 = 973.'
      }
    },
    {
      q: {
        de: 'Welcher Ausdruck ist für jede positive ganze Zahl n durch 9 teilbar?',
        zh: '对任意正整数 n，哪个式子总能被 9 整除？',
        en: 'Which expression is divisible by 9 for every positive whole number n?'
      },
      options: [{ de: 'n − Q(n)', zh: 'n − Q(n)', en: 'n − Q(n)' }, { de: 'n + Q(n)', zh: 'n + Q(n)', en: 'n + Q(n)' }, { de: 'n · Q(n)', zh: 'n × Q(n)', en: 'n · Q(n)' }],
      answer: 0,
      explain: {
        de: 'Beide haben denselben Neunerrest. Beim Abziehen hebt er sich auf.',
        zh: '两者除以 9 的余数相同，相减就抵消了。',
        en: 'Both have the same remainder with 9. It cancels when you subtract.'
      }
    },
    {
      q: {
        de: 'Warum kann eine fünfstellige Zahl nicht 100-mal so groß wie ihre Quersumme sein?',
        zh: '为什么五位数不可能是自己数字和的 100 倍？',
        en: 'Why can a five-digit number not be 100 times its digit sum?'
      },
      options: [
        { de: 'weil sie dann auf 0 enden müsste', zh: '因为那样它得以 0 结尾', en: 'because it would then have to end in 0' },
        { de: 'weil 100 kein Vielfaches von 9 ist', zh: '因为 100 不是 9 的倍数', en: 'because 100 is not a multiple of 9' },
        { de: 'weil 100 · 45 = 4500 kleiner als 10 000 ist', zh: '因为 100 × 45 = 4500 小于 10 000', en: 'because 100 · 45 = 4500 is less than 10,000' }
      ],
      answer: 2,
      explain: {
        de: 'Die Quersumme ist höchstens 9 · 5 = 45. Die Schranke schließt alle fünfstelligen Zahlen auf einmal aus.',
        zh: '数字和最多是 9 × 5 = 45。这个界限一次排除了所有五位数。',
        en: 'The digit sum is at most 9 · 5 = 45. The bound excludes all five-digit numbers at once.'
      }
    }
  ],
  ledger: [
    { v: 22, calc: () => 4 + 9 + 9, note: '' },
    { v: 478, calc: () => 500 - 22, note: '' },
    { v: 500, calc: () => 484 + 4 + 8 + 4, note: '' },
    { v: 379, calc: () => 400 - 21, note: '' },
    { v: 973, calc: () => 1000 - 27, note: '' },
    { v: 1000, calc: () => 977 + 9 + 7 + 7, note: '' },
    { v: 28, calc: () => 1 + 9 + 9 + 9, note: '' },
    { v: 509, calc: () => 493 + 16, note: '' },
    { v: 101, calc: () => 91 + 10, note: '' },
    { v: 198, calc: () => 11 * (1 + 9 + 8), note: '' },
    { v: 396, calc: () => 99 * 4, note: '' },
    { v: 89, calc: () => 100 - 11, note: '' },
    { v: 468, calc: () => 9 * 52, note: '' },
    { v: 16, calc: () => 4 + 8 + 4, note: '' },
    { v: 45, calc: () => 9 * 5, note: '' },
    { v: 4500, calc: () => 100 * 45, note: '' },
    { v: 14, calc: () => 9 + 5, note: '' }
  ]
});
