/* MK-B10 · Wissen: Was Primsteine alles verraten */
Lab.deep({
  id: 'MK-B10',
  lead: {
    de: 'Kennt man die Primsteine einer Zahl, kann man Teiler, ggT, kgV und sogar die Anzahl der Teiler ablesen, ohne zu dividieren.',
    zh: '知道了一个数的质数积木，不用做除法就能看出它的因数、最大公因数、最小公倍数，甚至因数的个数。',
    en: 'If you know the prime bricks of a number, you can read off divisors, gcd, lcm and even the number of divisors without dividing.'
  },
  seen: {
    de: '<table><tr><th>Zahlen</th><th>Steine</th><th>ggT</th><th>kgV</th></tr><tr><td>24 und 36</td><td>2·2·2·3 und 2·2·3·3</td><td>12</td><td>72</td></tr><tr><td>60 und 84</td><td>2·2·3·5 und 2·2·3·7</td><td>12</td><td>420</td></tr><tr><td>16 und 45</td><td>2·2·2·2 und 3·3·5</td><td>1</td><td>720</td></tr></table>',
    zh: '<table><tr><th>数</th><th>积木</th><th>最大公因数</th><th>最小公倍数</th></tr><tr><td>24 和 36</td><td>2×2×2×3 和 2×2×3×3</td><td>12</td><td>72</td></tr><tr><td>60 和 84</td><td>2×2×3×5 和 2×2×3×7</td><td>12</td><td>420</td></tr><tr><td>16 和 45</td><td>2×2×2×2 和 3×3×5</td><td>1</td><td>720</td></tr></table>',
    en: '<table><tr><th>numbers</th><th>bricks</th><th>gcd</th><th>lcm</th></tr><tr><td>24 and 36</td><td>2·2·2·3 and 2·2·3·3</td><td>12</td><td>72</td></tr><tr><td>60 and 84</td><td>2·2·3·5 and 2·2·3·7</td><td>12</td><td>420</td></tr><tr><td>16 and 45</td><td>2·2·2·2 and 3·3·5</td><td>1</td><td>720</td></tr></table>'
  },
  why: {
    de: '**Warum gibt es für jede Zahl einen Turm?** Ist eine Zahl größer als 1 keine Primzahl, lässt sie sich in zwei kleinere Faktoren zerlegen. Mit denen macht man weiter. Die Faktoren werden immer kleiner, also muss das irgendwann enden. Dann sind nur noch Primzahlen übrig.\n\n**Warum gibt es nur einen Satz Steine?** Das ist nicht selbstverständlich, sondern ein Satz, der bewiesen werden muss. Entscheidend ist: Teilt eine Primzahl ein Produkt, dann teilt sie einen der Faktoren. Für 6 gilt das nicht: 6 teilt 4 · 9 = 36, aber weder 4 noch 9.\n\n**Warum zählt man 1 nicht zu den Primzahlen?** Mit Einsersteinen gäbe es viele Türme für dieselbe Zahl: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. Die schöne Eindeutigkeit wäre weg. Der leere Turm steht für die 1.\n\n**Wann ist eine Zahl ein Teiler?** d teilt n genau dann, wenn alle Steine von d auch im Turm von n vorkommen, und zwar mindestens so oft. Die übrigen Steine bilden den Partner n : d.\n\n**Woher kommt die Regel für die Anzahl der Teiler?** Ein Teiler entsteht, wenn man von jeder Sorte einige Steine nimmt. Bei drei Zweiern gibt es vier Möglichkeiten: keinen, einen, zwei oder drei. Die Wahl bei den Dreiern ist davon unabhängig, deshalb wird **multipliziert**. Für 72 sind das 4 · 3 = 12. In der Tabelle im Experiment ist jede Spalte eine Wahl der Zweier und jede Zeile eine Wahl der Dreier.\n\n**Warum gilt ggT · kgV = a · b?** Vergleiche eine Sorte. Hat a davon fünf und b zwei, bekommt der ggT zwei und das kgV fünf. Zusammen sind es sieben, genau wie bei a und b zusammen. Das gilt für jede Sorte.\n\n**Wie findet man die Steine schnell?** Teile so oft wie möglich durch 2, dann durch 3, dann durch 5 und so weiter. Was übrig bleibt, wird immer kleiner. Ist das Quadrat der nächsten Primzahl größer als der Rest, kannst du aufhören: Der Rest selbst ist dann eine Primzahl. Denn hätte er zwei echte Faktoren, müsste der kleinere schon aufgetaucht sein. Für 97 genügt es deshalb, 2, 3, 5 und 7 zu prüfen, denn 11 · 11 ist schon 121.\n\n**Musterlösung: Ist 360 · 75 eine Quadratzahl?** „360 = 2 · 2 · 2 · 3 · 3 · 5 und 75 = 3 · 5 · 5. Im Produkt kommt die 2 dreimal vor. In einer Quadratzahl kommt jede Primzahl geradzahlig oft vor, weil beide Faktoren denselben Turm haben. Also ist das Produkt keine Quadratzahl.“',
    zh: '**为什么每个数都有一座塔？** 大于 1 的数如果不是质数，就能分成两个更小的因数，再继续分。因数越来越小，总有结束的时候，这时剩下的全是质数。\n\n**为什么只有一组积木？** 这并非理所当然，而是需要证明的定理。关键在于：如果一个质数整除乘积，它就整除其中某个因数。6 就不行：6 整除 4 × 9 = 36，却既不整除 4 也不整除 9。\n\n**为什么 1 不算质数？** 有了写着 1 的积木，同一个数就有许多座塔：6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3，漂亮的唯一性就没有了。空的塔代表 1。\n\n**什么时候一个数是因数？** 当且仅当 d 的所有积木都出现在 n 的塔里，而且次数足够，d 就整除 n。剩下的积木组成搭档 n ÷ d。\n\n**因数个数的规则从哪来？** 从每种积木里各取几块，就得到一个因数。有三个 2 时有四种选择：取零个、一个、两个或三个。3 怎么选与此无关，所以要**相乘**。72 有 4 × 3 = 12 个。实验的表格里，每一列是一种 2 的选法，每一行是一种 3 的选法。\n\n**为什么最大公因数 × 最小公倍数 = a × b？** 只看一种积木。如果 a 有五块，b 有两块，那么最大公因数得两块，最小公倍数得五块，共七块，正好等于 a 和 b 合起来的块数。每种积木都是如此。\n\n**怎样快速找到积木？** 先尽量除以 2，再除以 3，再除以 5，依次下去。剩下的数越来越小。如果下一个质数的平方已经大于剩下的数，就可以停了：剩下的这个数本身就是质数。因为如果它有两个真正的因数，较小的那个早就该出现了。所以对 97，只要检查 2、3、5 和 7，因为 11 × 11 已经是 121。\n\n**标准解答：360 × 75 是平方数吗？** “360 = 2 × 2 × 2 × 3 × 3 × 5，75 = 3 × 5 × 5。乘积里 2 出现三次。平方数里每个质数都出现偶数次，因为两个因数的塔相同。所以这个乘积不是平方数。”',
    en: '**Why is there a tower for every number?** If a number larger than 1 is not prime, it can be split into two smaller factors. You go on with those. The factors keep getting smaller, so this must end at some point. Then only prime numbers are left.\n\n**Why is there only one set of bricks?** That is not self-evident but a theorem that has to be proved. The decisive point is: if a prime number divides a product, it divides one of the factors. This is not true for 6: 6 divides 4 · 9 = 36, but neither 4 nor 9.\n\n**Why is 1 not counted as a prime number?** With bricks of one there would be many towers for the same number: 6 = 2 · 3 = 1 · 2 · 3 = 1 · 1 · 2 · 3. The nice uniqueness would be gone. The empty tower stands for 1.\n\n**When is a number a divisor?** d divides n exactly when all bricks of d also occur in the tower of n, at least as often. The remaining bricks form the partner n : d.\n\n**Where does the rule for the number of divisors come from?** A divisor arises when you take some bricks of each kind. With three twos there are four possibilities: none, one, two or three. The choice of the threes is independent of that, so you **multiply**. For 72 this gives 4 · 3 = 12. In the table of the experiment every column is a choice of the twos and every row a choice of the threes.\n\n**Why is gcd · lcm = a · b?** Compare one kind. If a has five of them and b has two, the gcd gets two and the lcm five. Together that is seven, exactly as for a and b together. This holds for every kind.\n\n**How do you find the bricks quickly?** Divide by 2 as often as possible, then by 3, then by 5 and so on. What is left gets smaller and smaller. If the square of the next prime is larger than what is left, you can stop: what is left is then a prime number itself. For if it had two proper factors, the smaller one would have to have turned up already. So for 97 it is enough to check 2, 3, 5 and 7, because 11 · 11 is already 121.\n\n**Model solution: is 360 · 75 a square number?** “360 = 2 · 2 · 2 · 3 · 3 · 5 and 75 = 3 · 5 · 5. In the product 2 occurs three times. In a square number every prime occurs an even number of times, because both factors have the same tower. So the product is not a square number.”'
  },
  formula: {
    intro: { de: 'Anzahl der Teiler einer Zahl mit a Zweiern und b Dreiern:', zh: '含 a 个 2、b 个 3 的数，因数的个数：', en: 'Number of divisors of a number with a twos and b threes:' },
    eq: '(a + 1) · (b + 1)',
    read: { de: 'Für jede Sorte eine Möglichkeit mehr als Steine.', zh: '每种积木的选法比块数多一种。', en: 'For each kind one possibility more than bricks.' },
    symbols: [['a', { de: 'Zahl der Zweiersteine', zh: '2 的块数', en: 'number of twos' }], ['b', { de: 'Zahl der Dreiersteine', zh: '3 的块数', en: 'number of threes' }]],
    example: {
      de: '72 = 2 · 2 · 2 · 3 · 3: (3 + 1) · (2 + 1) = 12.',
      zh: '72 = 2 × 2 × 2 × 3 × 3：(3 + 1) × (2 + 1) = 12。',
      en: '72 = 2 · 2 · 2 · 3 · 3: (3 + 1) · (2 + 1) = 12.'
    },
    deeper: {
      de: 'Es gibt unendlich viele Primzahlen. Angenommen, es wären nur endlich viele. Multipliziere sie alle und addiere 1. Diese Zahl lässt bei jeder von ihnen den Rest 1, hat aber einen Primstein. Der fehlt also in der Liste: Widerspruch. Diesen Beweis kannte schon Euklid.',
      zh: '质数有无穷多个。假设只有有限个，把它们全部相乘再加 1。这个数除以其中每一个都余 1，可它总有一块质数积木，这块不在列表里：矛盾。这个证明欧几里得就已经知道了。',
      en: 'There are infinitely many prime numbers. Assume there were only finitely many. Multiply them all and add 1. This number leaves remainder 1 for each of them, but it has a prime brick. So that one is missing from the list: contradiction. Euclid already knew this proof.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Eine Zahl, die durch 4 und 6 teilbar ist, ist durch 24 teilbar.“',
        zh: '“能被 4 和 6 整除的数就能被 24 整除。”',
        en: '“A number divisible by 4 and 6 is divisible by 24.”'
      },
      fix: {
        de: 'Die Zwei in 6 kann dieselbe sein wie eine in 4. Sicher ist nur das kgV, also 12.',
        zh: '6 里的 2 可能就是 4 里的某个 2。能肯定的只有最小公倍数 12。',
        en: 'The two in 6 may be the same as one in 4. Only the lcm is certain, so 12.'
      }
    },
    {
      claim: { de: '„Die Teiler von 72 sind nur 2 und 3.“', zh: '“72 的因数只有 2 和 3。”', en: '“The divisors of 72 are only 2 and 3.”' },
      fix: {
        de: 'Das sind die Primteiler. Jede Auswahl der Steine ergibt einen Teiler, zusammen 12.',
        zh: '那是质因数。积木的每种取法都给出一个因数，共 12 个。',
        en: 'These are the prime divisors. Every choice of bricks gives a divisor, 12 altogether.'
      }
    },
    {
      claim: { de: '„51 und 91 sind Primzahlen.“', zh: '“51 和 91 是质数。”', en: '“51 and 91 are prime numbers.”' },
      fix: {
        de: '51 = 3 · 17 und 91 = 7 · 13. Prüfe der Reihe nach 2, 3, 5, 7 …, bis das Quadrat größer ist als die Zahl.',
        zh: '51 = 3 × 17，91 = 7 × 13。依次检查 2、3、5、7……，直到它的平方超过这个数。',
        en: '51 = 3 · 17 and 91 = 7 · 13. Check 2, 3, 5, 7 … in turn until the square is larger than the number.'
      }
    }
  ],
  life: {
    de: '**Zahnräder:** Greifen ein Rad mit 24 und eines mit 36 Zähnen ineinander, stehen beide nach 72 Zähnen wieder wie am Anfang. Das ist das kgV.\n\n**Gleiche Päckchen:** Aus 60 Stiften und 84 Karten lassen sich höchstens 12 gleiche Päckchen packen, ohne dass etwas übrig bleibt.\n\n**Zum Ausprobieren:** Zerlege die Jahreszahl deiner Geburt in Primsteine. Wie viele Teiler hat sie?\n\n**Aufgabe zum Weiterdenken:** Mit welcher kleinsten Zahl muss man 60 multiplizieren, damit eine Quadratzahl entsteht? (Tipp: Welche Steine kommen in 60 ungerade oft vor?)',
    zh: '**齿轮：** 24 齿和 36 齿的轮子啮合，转过 72 个齿后，两者又回到开始的位置。这就是最小公倍数。\n\n**一样的小包：** 60 支笔和 84 张卡片，最多能分成 12 个完全一样的小包，一件不剩。\n\n**动手试试：** 把你出生的年份分解成质数积木。它有几个因数？\n\n**思考题：** 60 至少要乘以几才能得到平方数？（提示：60 里哪些积木出现了奇数次？）',
    en: '**Gear wheels:** if a wheel with 24 teeth and one with 36 mesh, both stand as at the beginning again after 72 teeth. That is the lcm.\n\n**Equal packets:** from 60 pens and 84 cards you can make at most 12 equal packets with nothing left over.\n\n**Try it out:** split the year of your birth into prime bricks. How many divisors does it have?\n\n**A problem to think about:** what is the smallest number you have to multiply 60 by to get a square number? (Hint: which bricks occur an odd number of times in 60?)'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Zahlen haben den ggT 6 und das kgV 60. Eine ist 12. Wie heißt die andere?',
        zh: '两个数的最大公因数是 6，最小公倍数是 60。其中一个是 12，另一个是多少？',
        en: 'Two numbers have gcd 6 and lcm 60. One is 12. What is the other?'
      },
      options: [{ de: '30', zh: '30', en: '30' }, { de: '5', zh: '5', en: '5' }, { de: '18', zh: '18', en: '18' }],
      answer: 0,
      explain: { de: '6 · 60 = 360 = 12 · 30.', zh: '6 × 60 = 360 = 12 × 30。', en: '6 · 60 = 360 = 12 · 30.' }
    },
    {
      q: { de: 'Welche Zahl hat **genau sieben** Teiler?', zh: '哪个数**正好有七个**因数？', en: 'Which number has **exactly seven** divisors?' },
      options: [{ de: '49', zh: '49', en: '49' }, { de: '128', zh: '128', en: '128' }, { de: '64', zh: '64', en: '64' }],
      answer: 2,
      explain: {
        de: '64 besteht aus sechs Zweiern, also 6 + 1 = 7 Teiler. 128 hat acht, 49 hat drei.',
        zh: '64 由六个 2 组成，所以有 6 + 1 = 7 个因数。128 有八个，49 有三个。',
        en: '64 consists of six twos, so 6 + 1 = 7 divisors. 128 has eight, 49 has three.'
      }
    },
    {
      q: { de: 'Auf wie viele Nullen endet 1 · 2 · 3 · … · 10?', zh: '1 × 2 × 3 × … × 10 的末尾有几个零？', en: 'In how many zeros does 1 · 2 · 3 · … · 10 end?' },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }],
      answer: 1,
      explain: {
        de: 'Jede Null braucht einen Stein 2 und einen Stein 5. Fünfersteine gibt es nur in 5 und 10, also zwei. Zweier gibt es genug.',
        zh: '每个零需要一块 2 和一块 5。只有 5 和 10 里有 5，共两块。2 足够多。',
        en: 'Every zero needs one brick of 2 and one of 5. Fives occur only in 5 and 10, so two. There are enough twos.'
      }
    }
  ],
  ledger: [
    { v: 420, calc: () => 60 * 84 / 12, note: '' },
    { v: 720, calc: () => 16 * 45, note: '' },
    { v: 72, calc: () => 24 * 36 / 12, note: '' },
    { v: 15, calc: () => Math.sqrt(60 * 15) / 2, note: '' },
    { v: 7, calc: () => [1, 2, 4, 8, 16, 32, 64].length, note: '' },
    { v: 3628800, calc: () => 2 * 3 * 4 * 5 * 6 * 7 * 8 * 9 * 10, note: '' }
  ]
});
