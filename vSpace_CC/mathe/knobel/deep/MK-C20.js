/* MK-C20 · Wissen: Fakultäten: riesige Zahlen mit berechenbarem Ende */
Lab.deep({
  id: 'MK-C20',
  lead: {
    de: '100! hat 158 Ziffern. Trotzdem weiß man in einer halben Minute, wie viele Nullen am Ende stehen. Man muss nur wissen, welcher Primfaktor knapp ist.',
    zh: '100! 有 158 位。可是半分钟就能知道它末尾有几个零。只要知道哪个质因数紧缺。',
    en: '100! has 158 digits. Yet in half a minute you know how many zeros stand at its end. You only need to know which prime factor is scarce.'
  },
  seen: {
    de: '<table><tr><th>n!</th><th>Vielfache von 5</th><th>Vielfache von 25</th><th>Vielfache von 125</th><th>Nullen am Ende</th></tr><tr><td>10!</td><td>2</td><td>0</td><td>0</td><td>2</td></tr><tr><td>24!</td><td>4</td><td>0</td><td>0</td><td>4</td></tr><tr><td>25!</td><td>5</td><td>1</td><td>0</td><td>6</td></tr><tr><td>50!</td><td>10</td><td>2</td><td>0</td><td>12</td></tr><tr><td>100!</td><td>20</td><td>4</td><td>0</td><td>24</td></tr><tr><td>125!</td><td>25</td><td>5</td><td>1</td><td>31</td></tr></table>',
    zh: '<table><tr><th>n!</th><th>5 的倍数</th><th>25 的倍数</th><th>125 的倍数</th><th>末尾的零</th></tr><tr><td>10!</td><td>2</td><td>0</td><td>0</td><td>2</td></tr><tr><td>24!</td><td>4</td><td>0</td><td>0</td><td>4</td></tr><tr><td>25!</td><td>5</td><td>1</td><td>0</td><td>6</td></tr><tr><td>50!</td><td>10</td><td>2</td><td>0</td><td>12</td></tr><tr><td>100!</td><td>20</td><td>4</td><td>0</td><td>24</td></tr><tr><td>125!</td><td>25</td><td>5</td><td>1</td><td>31</td></tr></table>',
    en: '<table><tr><th>n!</th><th>multiples of 5</th><th>multiples of 25</th><th>multiples of 125</th><th>zeros at the end</th></tr><tr><td>10!</td><td>2</td><td>0</td><td>0</td><td>2</td></tr><tr><td>24!</td><td>4</td><td>0</td><td>0</td><td>4</td></tr><tr><td>25!</td><td>5</td><td>1</td><td>0</td><td>6</td></tr><tr><td>50!</td><td>10</td><td>2</td><td>0</td><td>12</td></tr><tr><td>100!</td><td>20</td><td>4</td><td>0</td><td>24</td></tr><tr><td>125!</td><td>25</td><td>5</td><td>1</td><td>31</td></tr></table>'
  },
  why: {
    de: '**Warum entscheidet das Paar aus 2 und 5?** Jede Null am Ende bedeutet einen Faktor 10, und 10 ist 2 · 5. Die Anzahl der Nullen ist also die Anzahl der Paare, die man aus den Primfaktoren bilden kann. Ist eine der beiden Sorten aufgebraucht, hört es auf.\n\n**Warum sind immer die Fünfen knapp?** Unter den Zahlen von 1 bis n ist jede zweite gerade, aber nur jede fünfte durch 5 teilbar. Auch bei den höheren Potenzen gewinnt die 2: Jede vierte Zahl liefert eine zweite 2, aber erst jede fünfundzwanzigste eine zweite 5. In 30! stecken 26 Zweien und nur 7 Fünfen.\n\n**Warum zählt man die 25 zweimal?** Beim ersten Durchgang gibt jedes Vielfache von 5 eine Fünf ab. Die 25, 50, 75 und 100 enthalten danach noch eine weitere. Der zweite Durchgang holt sie ab. Ab 125 gibt es Zahlen mit drei Fünfen, und ein dritter Durchgang kommt dazu. So wird jede Fünf genau einmal gezählt.\n\n**Warum überspringt die Anzahl manche Werte?** Von 24! zu 25! kommen zwei Fünfen auf einmal dazu. Die Anzahl springt von 4 auf 6, die 5 kommt nie vor. Bei 125 sind es sogar drei: von 28 auf 31. Fragen wie „Gibt es eine Fakultät mit genau 30 Nullen?“ zielen auf diese Sprünge.\n\n**Warum darf man beim Teilen abrunden?** Bis 124 gibt es 24 Vielfache von 5, denn 124 : 5 = 24,8. Das nächste Vielfache wäre 125 und liegt schon außerhalb. Gezählt werden nur volle Schritte, also gilt der ganzzahlige Anteil. Beim zweiten Durchgang ist es genauso: 124 : 25 = 4,96, und es zählen nur die vier Zahlen 25, 50, 75 und 100. Aufrunden wäre hier falsch.\n\n**Warum bleibt die letzte Ziffer einer Fakultätensumme stehen?** Ab 5! endet jeder Summand auf 0. Addiert man ihn, ändert sich an der Einerstelle nichts mehr. Deshalb endet 1! + 2! + … + m! für jedes m ab 4 auf 3, genau wie 33. Bei Hundertern wirkt dasselbe ab 10!, denn 10! endet auf zwei Nullen.\n\n**Warum ist das ein Beweis für unendlich viele Fälle?** Die Behauptung „keine Quadratzahl“ betrifft jedes m ab 4. Man prüft nicht jedes einzeln, sondern eine Eigenschaft, die alle gemeinsam haben. Die Endziffer 3 kommt bei Quadratzahlen nie vor. Das zeigt eine kurze Liste der Quadrate von 0 bis 9. Übrig bleiben m = 1, 2 und 3, und die prüft man von Hand.\n\n**Warum darf man nicht von 10! auf 20! schließen?** 10! hat zwei Nullen, 20! hat vier. Hier verdoppelt sich die Anzahl, aber das ist Zufall. 40! hat neun und nicht acht, weil die 25 dazwischen liegt. Bei solchen Aufgaben führt Zählen zum Ziel, Hochrechnen nicht. Nur eine Faustregel bleibt: Es sind immer etwas weniger als ein Viertel von n.\n\n**Funktioniert das auch mit anderen Zahlen als 10?** Ja, wenn man zuerst in Primfaktoren zerlegt. Wie oft ist 30! durch 6 teilbar? Ein Paar besteht hier aus einer 2 und einer 3. Knapp sind die Dreien: 10 Vielfache von 3, dazu 3 Vielfache von 9 und 1 Vielfaches von 27, zusammen 14. Also lässt sich 30! genau 14-mal nacheinander durch 6 teilen. Vorsicht bei Zahlen wie 12 = 2 · 2 · 3: Dort braucht jedes Paket zwei Zweien, und man muss beide Sorten vergleichen.\n\n**Woher kennt man die kleinste passende Zahl n?** Soll n! mindestens 7 Nullen haben, beginnt man mit der Schätzung n : 4, denn im Ganzen kommt auf je vier Zahlen ungefähr eine Null. 4 · 7 = 28 liefert erst 6 Nullen, das nächste Vielfache von 5 ist 30 und liefert 7. Die Anzahl ändert sich nur bei Vielfachen von 5, also genügt es, diese zu prüfen.\n\n**Musterlösung: genau dreißig Nullen?** „Gibt es eine positive ganze Zahl n, für die n! auf genau 30 Nullen endet? Die Anzahl der Nullen ist die Anzahl der Faktoren 5 in n!, denn es gibt mindestens so viele Faktoren 2. Sie wird nie kleiner, wenn n wächst. Für n = 124 sind es 24 + 4 = 28, denn bis 124 gibt es 24 Vielfache von 5 und 4 Vielfache von 25. Für n = 125 kommen drei dazu, weil 125 = 5 · 5 · 5 ist, also sind es 31. Für alle n bis 124 sind es demnach höchstens 28, für alle n ab 125 mindestens 31. Die Zahl 30 kommt nicht vor. Die Antwort ist nein.“\n\nEntscheidend ist der Satz „wird nie kleiner“. Ohne ihn hätte man nur zwei Werte von n untersucht.',
    zh: '**为什么由 2 和 5 配成的对来决定？** 末尾每个零都意味着一个因数 10，而 10 = 2 × 5。所以零的个数就是用质因数能配成的对数。其中一种用完了，就到头了。\n\n**为什么紧缺的总是 5？** 从 1 到 n，每两个数有一个偶数，而每五个数才有一个能被 5 整除。在更高的幂上，2 也占优势：每四个数就多出第二个 2，而每二十五个数才多出第二个 5。30! 里有 26 个 2，只有 7 个 5。\n\n**为什么 25 要数两次？** 第一轮里，5 的每个倍数交出一个 5。这之后，25、50、75、100 里还各有一个。第二轮把它们取出来。从 125 起，有些数含三个 5，就要加第三轮。这样每个 5 恰好数一次。\n\n**为什么有些个数被跳过？** 从 24! 到 25!，一下子多了两个 5。个数从 4 跳到 6，永远不会是 5。到 125 时甚至多三个：从 28 到 31。“有没有阶乘恰好以 30 个零结尾”这类题，考的就是这些跳跃。\n\n**为什么除的时候可以舍去小数？** 124 以内有 24 个 5 的倍数，因为 124 ÷ 5 = 24.8。下一个倍数是 125，已经在外面了。只数完整的步数，所以取整数部分。第二轮也一样：124 ÷ 25 = 4.96，只算 25、50、75、100 这四个数。这里进位就错了。\n\n**为什么阶乘之和的末位数字不再变化？** 从 5! 起，每一项都以 0 结尾，加上去个位不会改变。所以当 m 不小于 4 时，1! + 2! + … + m! 总以 3 结尾，和 33 一样。对后两位数字，从 10! 起也是如此，因为 10! 以两个零结尾。\n\n**为什么这就证明了无穷多种情况？** “不是平方数”这个断言涉及从 4 起的每一个 m。我们不逐个检查，而是检查它们共有的一个性质。平方数的末位永远不是 3，把 0 到 9 的平方列出来就能看出。剩下 m = 1、2、3，手工检查。\n\n**为什么不能从 10! 推到 20!？** 10! 有两个零，20! 有四个。这里个数翻了一倍，但只是巧合。40! 有九个，不是八个，因为中间有 25。这类题要靠数，不能靠推算。只有一条粗略的规律：个数总是比 n 的四分之一少一点。\n\n**换成 10 以外的数也行吗？** 行，只要先分解质因数。30! 能被 6 除几次？这里一对由一个 2 和一个 3 组成。紧缺的是 3：3 的倍数有 10 个，9 的倍数有 3 个，27 的倍数有 1 个，一共 14。所以 30! 恰好能连续被 6 除 14 次。遇到 12 = 2 × 2 × 3 这样的数要小心：每一组需要两个 2，必须比较两种质因数。\n\n**怎样找到符合条件的最小的 n？** 如果要 n! 至少有 7 个零，可以先用 n ÷ 4 估计，因为总体上大约每四个数带来一个零。4 × 7 = 28 只有 6 个零，下一个 5 的倍数是 30，有 7 个。个数只在 5 的倍数处变化，所以只要检查这些数。\n\n**标准解答：恰好三十个零？** “有没有正整数 n，使 n! 恰好以 30 个零结尾？零的个数等于 n! 中因数 5 的个数，因为因数 2 至少有同样多。n 增大时，这个个数不会减少。n = 124 时是 24 + 4 = 28，因为 124 以内有 24 个 5 的倍数和 4 个 25 的倍数。n = 125 时多三个，因为 125 = 5 × 5 × 5，所以是 31。因此对 124 及以下的所有 n，最多 28 个；对 125 及以上的所有 n，至少 31 个。30 不会出现。答案是没有。”\n\n关键是“不会减少”这句话。没有它，就只检查了 n 的两个值。',
    en: '**Why does the pair of 2 and 5 decide?** Every zero at the end means a factor 10, and 10 is 2 · 5. So the number of zeros is the number of pairs you can form from the prime factors. When one of the two kinds is used up, it stops.\n\n**Why are the fives always scarce?** Among the numbers from 1 to n every second one is even, but only every fifth is divisible by 5. The 2 also wins with the higher powers: every fourth number supplies a second 2, but only every twenty-fifth a second 5. 30! contains 26 twos and only 7 fives.\n\n**Why do we count the 25 twice?** In the first round every multiple of 5 gives one five. After that, 25, 50, 75 and 100 still contain another one. The second round collects them. From 125 on there are numbers with three fives, and a third round is added. In this way every five is counted exactly once.\n\n**Why does the number skip some values?** From 24! to 25! two fives are added at once. The number jumps from 4 to 6, the 5 never occurs. At 125 there are even three: from 28 to 31. Questions such as “Is there a factorial with exactly 30 zeros?” aim at these jumps.\n\n**Why may we round down when dividing?** Up to 124 there are 24 multiples of 5, because 124 : 5 = 24.8. The next multiple would be 125 and is already outside. Only full steps are counted, so the whole-number part holds. The second round is the same: 124 : 25 = 4.96, and only the four numbers 25, 50, 75 and 100 count. Rounding up would be wrong here.\n\n**Why does the last digit of a sum of factorials stay the same?** From 5! on every summand ends in 0. Adding it changes nothing in the ones place. So 1! + 2! + … + m! ends in 3 for every m from 4 on, just like 33. For the last two digits the same happens from 10! on, because 10! ends in two zeros.\n\n**Why is this a proof for infinitely many cases?** The claim “not a square number” concerns every m from 4 on. You do not test each one but a property they all share. The last digit 3 never occurs with square numbers. A short list of the squares of 0 to 9 shows this. m = 1, 2 and 3 are left, and these you test by hand.\n\n**Why must you not conclude from 10! to 20!?** 10! has two zeros, 20! has four. Here the number doubles, but that is a coincidence. 40! has nine and not eight, because 25 lies in between. In such problems counting leads to the goal, scaling up does not. Only a rule of thumb remains: it is always a little less than a quarter of n.\n\n**Does this work with numbers other than 10 too?** Yes, if you first split into prime factors. How often is 30! divisible by 6? Here a pair consists of a 2 and a 3. The threes are scarce: 10 multiples of 3, plus 3 multiples of 9 and 1 multiple of 27, together 14. So 30! can be divided by 6 exactly 14 times in a row. Be careful with numbers such as 12 = 2 · 2 · 3: there every packet needs two twos, and you must compare both kinds.\n\n**How do you find the smallest suitable number n?** If n! is to have at least 7 zeros, begin with the estimate n : 4, because on the whole about one zero comes with every four numbers. 4 · 7 = 28 only gives 6 zeros, the next multiple of 5 is 30 and gives 7. The number only changes at multiples of 5, so it is enough to test these.\n\n**Model solution: exactly thirty zeros?** “Is there a positive whole number n for which n! ends in exactly 30 zeros? The number of zeros is the number of factors 5 in n!, because there are at least as many factors 2. It never becomes smaller when n grows. For n = 124 there are 24 + 4 = 28, because up to 124 there are 24 multiples of 5 and 4 multiples of 25. For n = 125 three are added, because 125 = 5 · 5 · 5, so there are 31. Hence for all n up to 124 there are at most 28, and for all n from 125 on at least 31. The number 30 does not occur. The answer is no.”\n\nThe sentence “never becomes smaller” is decisive. Without it only two values of n would have been examined.'
  },
  formula: {
    intro: { de: 'Die Anzahl der Nullen am Ende von n! ist:', zh: 'n! 末尾零的个数是：', en: 'The number of zeros at the end of n! is:' },
    eq: 'z(n) = ⌊n / 5⌋ + ⌊n / 25⌋ + ⌊n / 125⌋ + …',
    read: {
      de: 'Zähle die Vielfachen von 5, dann die von 25, dann die von 125 und so weiter.',
      zh: '数 5 的倍数，再数 25 的倍数，再数 125 的倍数，依此类推。',
      en: 'Count the multiples of 5, then those of 25, then those of 125, and so on.'
    },
    symbols: [
      ['n!', { de: 'das Produkt 1 · 2 · 3 · … · n', zh: '乘积 1 × 2 × 3 × … × n', en: 'the product 1 · 2 · 3 · … · n' }],
      ['⌊x⌋', { de: 'x auf die nächste ganze Zahl abgerundet', zh: 'x 向下取整', en: 'x rounded down to a whole number' }],
      ['z(n)', { de: 'Zahl der Nullen am Ende', zh: '末尾零的个数', en: 'number of zeros at the end' }]
    ],
    example: { de: 'z(1000) = 200 + 40 + 8 + 1 = 249.', zh: 'z(1000) = 200 + 40 + 8 + 1 = 249。', en: 'z(1000) = 200 + 40 + 8 + 1 = 249.' }
  },
  mistakes: [
    {
      claim: { de: '„100! hat 20 Nullen, denn 100 : 5 = 20.“', zh: '“100! 有 20 个零，因为 100 ÷ 5 = 20。”', en: '“100! has 20 zeros, because 100 : 5 = 20.”' },
      fix: {
        de: 'Die Zahlen 25, 50, 75 und 100 enthalten je zwei Fünfen. Es sind 24.',
        zh: '25、50、75、100 各含两个 5，所以是 24 个。',
        en: 'The numbers 25, 50, 75 and 100 each contain two fives. There are 24.'
      }
    },
    {
      claim: { de: '„Man zählt die Zahlen, die auf 0 enden.“', zh: '“数一数以 0 结尾的数就行。”', en: '“You count the numbers that end in 0.”' },
      fix: {
        de: 'Auch 5, 15 oder 35 liefern eine Null, zusammen mit einer geraden Zahl.',
        zh: '5、15、35 与某个偶数一起，也会产生零。',
        en: '5, 15 or 35 also supply a zero, together with an even number.'
      }
    },
    {
      claim: { de: '„In n! kommt jede Ziffer 0 vom Ende.“', zh: '“n! 里的 0 都在末尾。”', en: '“In n! every digit 0 comes from the end.”' },
      fix: {
        de: '10! = 3 628 800 hat zwei Nullen am Ende. 7! = 5040 hat dagegen auch eine in der Mitte, und die zählt hier nicht.',
        zh: '10! = 3 628 800 末尾有两个零。而 7! = 5040 中间也有一个零，这里不算。',
        en: '10! = 3,628,800 has two zeros at the end. But 7! = 5040 also has one in the middle, and that does not count here.'
      }
    }
  ],
  life: {
    de: '**Reihenfolgen:** n! zählt, auf wie viele Arten man n Dinge anordnen kann. Ein gut gemischtes Kartenspiel mit 52 Karten hat 52! mögliche Reihenfolgen, eine Zahl mit 68 Ziffern.\n\n**Rechnergrenzen:** Viele Taschenrechner zeigen bei 70! einen Fehler, denn 69! hat 99 Ziffern und 70! schon 101. Die Nullen am Ende findet man trotzdem mit Papier und Stift.\n\n**Aufgabe zum Weiterdenken:** Auf wie viele Nullen endet das Produkt 101 · 102 · 103 · … · 200? Schreibe es als Bruch aus zwei Fakultäten. Hier darf man die Fünfen abziehen, weil es auch in diesem Produkt genug Zweien gibt.',
    zh: '**排列：** n! 表示 n 件东西有多少种排法。一副洗好的 52 张牌有 52! 种可能的顺序，这是一个 68 位数。\n\n**计算器的极限：** 许多计算器算 70! 时显示错误，因为 69! 有 99 位，70! 已经有 101 位。末尾的零却用纸笔就能求出来。\n\n**思考题：** 乘积 101 × 102 × 103 × … × 200 末尾有几个零？把它写成两个阶乘之比。这里可以把 5 的个数相减，因为这个乘积里 2 也足够多。',
    en: '**Orders:** n! counts in how many ways n things can be arranged. A well shuffled pack of 52 cards has 52! possible orders, a number with 68 digits.\n\n**Calculator limits:** many pocket calculators show an error at 70!, because 69! has 99 digits and 70! already 101. Yet the zeros at the end are found with pencil and paper.\n\n**A problem to think about:** in how many zeros does the product 101 · 102 · 103 · … · 200 end? Write it as a fraction of two factorials. Here you may subtract the fives, because there are enough twos in this product too.'
  },
  quiz: [
    {
      q: { de: 'Wie viele Nullen stehen am Ende von 200!?', zh: '200! 末尾有几个零？', en: 'How many zeros are at the end of 200!?' },
      options: [{ de: '40', zh: '40', en: '40' }, { de: '49', zh: '49', en: '49' }, { de: '48', zh: '48', en: '48' }],
      answer: 1,
      explain: { de: '40 + 8 + 1 = 49. Die 125 liefert noch eine dritte Fünf.', zh: '40 + 8 + 1 = 49。125 还提供第三个 5。', en: '40 + 8 + 1 = 49. The 125 supplies a third five.' }
    },
    {
      q: { de: 'Für wie viele Zahlen n endet n! auf genau 24 Nullen?', zh: '有多少个 n，使 n! 恰好以 24 个零结尾？', en: 'For how many numbers n does n! end in exactly 24 zeros?' },
      options: [{ de: 'für 1', zh: '1 个', en: 'for 1' }, { de: 'für 10', zh: '10 个', en: 'for 10' }, { de: 'für 5', zh: '5 个', en: 'for 5' }],
      answer: 2,
      explain: {
        de: 'Für n = 100, 101, 102, 103 und 104. Ab 105 sind es mindestens 25.',
        zh: 'n = 100、101、102、103、104。从 105 起至少有 25 个。',
        en: 'For n = 100, 101, 102, 103 and 104. From 105 on there are at least 25.'
      }
    },
    {
      q: {
        de: 'Auf welche Ziffer endet 2 + 1! + 2! + 3! + 4! + 5! + … + 50!?',
        zh: '2 + 1! + 2! + 3! + 4! + 5! + … + 50! 的末位数字是几？',
        en: 'In which digit does 2 + 1! + 2! + 3! + 4! + 5! + … + 50! end?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }],
      answer: 0,
      explain: {
        de: 'Die Fakultäten bis 50! enden zusammen auf 3, und 3 + 2 = 5.',
        zh: '到 50! 为止的阶乘之和以 3 结尾，3 + 2 = 5。',
        en: 'The factorials up to 50! together end in 3, and 3 + 2 = 5.'
      }
    }
  ],
  ledger: [
    { v: 24, calc: () => 20 + 4, note: '' },
    { v: 12, calc: () => 10 + 2, note: '' },
    { v: 31, calc: () => 25 + 5 + 1, note: '' },
    { v: 28, calc: () => 24 + 4, note: '' },
    { v: 26, calc: () => 15 + 7 + 3 + 1, note: '' },
    { v: 7, calc: () => 6 + 1, note: '' },
    { v: 24.8, calc: () => 124 / 5, note: '' },
    { v: 4.96, calc: () => 124 / 25, note: '' },
    { v: 33, calc: () => 1 + 2 + 6 + 24, note: '' },
    { v: 249, calc: () => 200 + 40 + 8 + 1, note: '' },
    { v: 49, calc: () => 40 + 8 + 1, note: '' },
    { v: 3628800, calc: () => 5040 * 720, note: '' },
    { v: 5040, calc: () => 7 * 720, note: '' },
    { v: 125, calc: () => 5 * 5 * 5, note: '' },
    { v: 14, calc: () => 10 + 3 + 1, note: '' }
  ]
});
