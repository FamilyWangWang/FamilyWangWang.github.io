/* MK-C15 · Wissen: Summen aus zwei Quadraten: mit Resten beweisen, dass etwas nicht geht */
Lab.deep({
  id: 'MK-C15',
  lead: {
    de: 'Ist 2027 die Summe von zwei Quadratzahlen? Man könnte lange suchen. Ein Blick auf den Rest beim Teilen durch 4 beantwortet die Frage in einer Zeile.',
    zh: '2027 是两个平方数之和吗？可以找很久。看一眼除以 4 的余数，一行就能回答。',
    en: 'Is 2027 the sum of two square numbers? You could search for a long time. One look at the remainder with 4 answers the question in a single line.'
  },
  seen: {
    de: '<table><tr><th>Rest bei 4</th><th>Zahlen bis 30</th><th>davon Summe aus zwei Quadraten</th></tr><tr><td>1</td><td>1, 5, 9, 13, 17, 21, 25, 29</td><td>alle außer 21</td></tr><tr><td>2</td><td>2, 6, 10, 14, 18, 22, 26, 30</td><td>2, 10, 18, 26</td></tr><tr><td>3</td><td>3, 7, 11, 15, 19, 23, 27</td><td>keine</td></tr><tr><td>0</td><td>4, 8, 12, 16, 20, 24, 28</td><td>4, 8, 16, 20</td></tr></table>',
    zh: '<table><tr><th>除以 4 的余数</th><th>30 以内的数</th><th>其中两个平方数之和</th></tr><tr><td>1</td><td>1、5、9、13、17、21、25、29</td><td>除 21 外全是</td></tr><tr><td>2</td><td>2、6、10、14、18、22、26、30</td><td>2、10、18、26</td></tr><tr><td>3</td><td>3、7、11、15、19、23、27</td><td>没有</td></tr><tr><td>0</td><td>4、8、12、16、20、24、28</td><td>4、8、16、20</td></tr></table>',
    en: '<table><tr><th>remainder with 4</th><th>numbers up to 30</th><th>of these, sums of two squares</th></tr><tr><td>1</td><td>1, 5, 9, 13, 17, 21, 25, 29</td><td>all except 21</td></tr><tr><td>2</td><td>2, 6, 10, 14, 18, 22, 26, 30</td><td>2, 10, 18, 26</td></tr><tr><td>3</td><td>3, 7, 11, 15, 19, 23, 27</td><td>none</td></tr><tr><td>0</td><td>4, 8, 12, 16, 20, 24, 28</td><td>4, 8, 16, 20</td></tr></table>'
  },
  why: {
    de: '**Warum hat ein Quadrat bei 4 nur den Rest 0 oder 1?** Eine gerade Zahl ist 2k, ihr Quadrat ist 4k², Rest 0. Eine ungerade Zahl ist 2k + 1, ihr Quadrat ist 4k² + 4k + 1, Rest 1. Andere Zahlen gibt es nicht.\n\n**Warum kommt die 3 nie vor?** Zwei Quadrate haben zusammen die Reste 0 + 0, 0 + 1 oder 1 + 1. Das ist 0, 1 oder 2. Jede Zahl mit Rest 3 ist damit ausgeschlossen, und zwar unendlich viele auf einen Schlag.\n\n**Warum gerade 4 und nicht 5?** Bei 5 haben Quadrate die Reste 0, 1 und 4. Die Summen ergeben jeden Rest, man erfährt also nichts. Ein Teiler hilft nur, wenn bei ihm **wenige** Reste vorkommen. Für Quadrate sind 3, 4 und 8 gute Kandidaten, für dritte Potenzen 7 und 9.\n\n**Warum ist die Umkehrung falsch?** Der Rest wirft viel Information weg. 21 und 29 sehen bei 4 gleich aus. 29 = 25 + 4, aber bei 21 bleiben nach Abzug von 0, 1, 4, 9 und 16 die Zahlen 21, 20, 17, 12 und 5 übrig. Keine davon ist ein Quadrat.\n\n**Warum verbietet der Faktor 3 so viel?** Ist a² + b² durch 3 teilbar, so sind a und b selbst durch 3 teilbar. Denn Quadrate haben bei 3 nur die Reste 0 und 1, und 1 + 0 und 1 + 1 sind nicht durch 3 teilbar. Also bleibt nur 0 + 0. Dann ist aber a² + b² gleich durch 9 teilbar. Eine Zahl wie 21, 30 oder 33, in der die 3 genau einmal steckt, kann darum keine Summe aus zwei Quadraten sein. Dasselbe gilt für 7, 11, 19 und jede andere Primzahl mit Rest 3 bei 4. Dort ist der Beweis etwas länger.\n\n**Warum sind Produkte erlaubt?** Sind zwei Zahlen Summen aus zwei Quadraten, so ist es auch ihr Produkt. Das zeigt eine Formel, die man durch Ausmultiplizieren prüft: (a² + b²) · (c² + d²) = (ac − bd)² + (ad + bc)². Aus 5 = 2² + 1² und 13 = 3² + 2² wird zum Beispiel 65 = 4² + 7².\n\n**Musterlösung: drei Quadrate.** „Zeige, dass 2031 nicht die Summe von drei Quadratzahlen ist. Ich betrachte Reste bei 8. Eine gerade Zahl hat als Quadrat den Rest 0 oder 4. Eine ungerade Zahl ist 2k + 1, ihr Quadrat ist 4k(k + 1) + 1. Da k(k + 1) gerade ist, ist der Rest 1. Drei Quadrate haben also Reste aus 0, 1 und 4. Für die Summe 7 oder 15 bräuchte man drei dieser Zahlen. Mit keiner 4 kommt man höchstens bis 3, mit einer 4 auf 4, 5 oder 6, mit zweien auf 8 oder 9 und mit dreien auf 12. Weder 7 noch 15 kommt vor. Aber 2031 = 253 · 8 + 7 hat den Rest 7. Also geht es nicht.“\n\n**Noch stärker: der Abstieg.** Gibt es positive ganze Zahlen mit a² + b² = 3c²? Die rechte Seite ist durch 3 teilbar, also sind a und b durch 3 teilbar, wie oben gezeigt. Dann ist die linke Seite durch 9 teilbar, somit c² durch 3 und auch c. Teilt man alle drei Zahlen durch 3, erhält man eine kleinere Lösung in positiven ganzen Zahlen. Mit ihr geht es genauso weiter, immer wieder. Positive ganze Zahlen können aber nicht endlos kleiner werden. Also gibt es keine Lösung. Diese Schlussweise heißt **unendlicher Abstieg** und war Fermats Lieblingswerkzeug.\n\n**Und bei Differenzen?** x² − 5y² = 2 sieht harmlos aus. Bei 5 fällt 5y² weg, x² müsste also den Rest 2 haben. Quadrate haben bei 5 nur die Reste 0, 1 und 4. Wieder ist die Gleichung in einer Zeile erledigt.\n\n**Wie geht man bei neuen Aufgaben vor?** Stehen in einer Gleichung mit ganzen Zahlen Quadrate, so notiere zuerst ihre Reste bei 3, 4 und 8. Passt ein Teiler nicht zusammen, ist die Gleichung unlösbar, und du bist fertig. Passen alle, so ist noch nichts bewiesen. Dann suchst du nach einer Lösung oder nach einem anderen Werkzeug.\n\nDen Satz über Primzahlen mit Rest 1 teilte Fermat 1640 in einem Brief an Mersenne mit, ohne Beweis. Den ersten bekannten Beweis fand Euler rund hundert Jahre später.',
    zh: '**为什么平方数除以 4 只余 0 或 1？** 偶数是 2k，平方是 4k²，余 0。奇数是 2k + 1，平方是 4k² + 4k + 1，余 1。没有别的数了。\n\n**为什么永远不会余 3？** 两个平方数的余数相加是 0 + 0、0 + 1 或 1 + 1，即 0、1 或 2。所以余 3 的数全被排除，一下子就是无穷多个。\n\n**为什么用 4，而不用 5？** 除以 5 时，平方数余 0、1、4。它们的和能得到每一种余数，什么也说明不了。只有出现的余数**很少**时，这个除数才有用。对平方数，3、4、8 是好的选择；对立方数，是 7 和 9。\n\n**为什么反过来不对？** 余数丢掉了很多信息。21 和 29 除以 4 看起来一样。29 = 25 + 4，而 21 减去 0、1、4、9、16 后，剩下 21、20、17、12、5，没有一个是平方数。\n\n**为什么因数 3 的限制这么强？** 如果 a² + b² 能被 3 整除，那么 a 和 b 本身都能被 3 整除。因为平方数除以 3 只余 0 或 1，而 1 + 0 和 1 + 1 都不能被 3 整除，只剩 0 + 0。但这时 a² + b² 就能被 9 整除。所以像 21、30、33 这样恰好含一个因数 3 的数，不可能是两个平方数之和。对 7、11、19 以及其他每个除以 4 余 3 的质数也一样，只是证明稍长一些。\n\n**为什么乘积可以？** 如果两个数都是两个平方数之和，那么它们的乘积也是。有一个公式可以说明，展开就能验证：(a² + b²) × (c² + d²) = (ac − bd)² + (ad + bc)²。例如由 5 = 2² + 1² 和 13 = 3² + 2² 得到 65 = 4² + 7²。\n\n**标准解答：三个平方数。** “证明 2031 不是三个平方数之和。考虑除以 8 的余数。偶数的平方余 0 或 4。奇数是 2k + 1，平方是 4k(k + 1) + 1。因为 k(k + 1) 是偶数，所以余 1。因此三个平方数的余数都取自 0、1、4。要使和为 7 或 15，需要三个这样的数。没有 4 时至多到 3，有一个 4 时是 4、5 或 6，有两个时是 8 或 9，有三个时是 12。7 和 15 都不出现。但是 2031 = 253 × 8 + 7，余 7。所以不可能。”\n\n**更强的办法：无穷递降。** 有没有正整数满足 a² + b² = 3c²？右边能被 3 整除，所以如上所述，a 和 b 都能被 3 整除。于是左边能被 9 整除，c² 就能被 3 整除，c 也能。把三个数都除以 3，就得到一组更小的正整数解。对它又可以同样做下去，一次又一次。但是正整数不可能无止境地变小。所以没有解。这种推理叫**无穷递降法**，是费马最喜欢的工具。\n\n**如果是差呢？** x² − 5y² = 2 看上去很普通。除以 5 时 5y² 消失，所以 x² 必须余 2。可是平方数除以 5 只余 0、1、4。这个方程又是一行就解决了。\n\n**遇到新题怎么办？** 如果整数方程里有平方数，先写出它们除以 3、4、8 的余数。只要有一个除数对不上，方程就无解，任务完成。如果都对得上，还什么都没有证明。这时就去找一个解，或者换别的工具。\n\n关于余 1 的质数的定理，费马在 1640 年写给梅森的信中提到过，没有给出证明。已知的第一个证明是欧拉在大约一百年后找到的。',
    en: '**Why does a square have only the remainder 0 or 1 with 4?** An even number is 2k, its square is 4k², remainder 0. An odd number is 2k + 1, its square is 4k² + 4k + 1, remainder 1. There are no other numbers.\n\n**Why does 3 never occur?** Two squares together have the remainders 0 + 0, 0 + 1 or 1 + 1. That is 0, 1 or 2. So every number with remainder 3 is excluded, infinitely many at one stroke.\n\n**Why 4 and not 5?** With 5, squares have the remainders 0, 1 and 4. The sums give every remainder, so you learn nothing. A divisor helps only if **few** remainders occur with it. For squares 3, 4 and 8 are good candidates, for cubes 7 and 9.\n\n**Why is the converse false?** The remainder throws away a lot of information. 21 and 29 look the same with 4. 29 = 25 + 4, but with 21, after subtracting 0, 1, 4, 9 and 16, the numbers 21, 20, 17, 12 and 5 are left. None of them is a square.\n\n**Why does the factor 3 forbid so much?** If a² + b² is divisible by 3, then a and b themselves are divisible by 3. For squares have only the remainders 0 and 1 with 3, and 1 + 0 and 1 + 1 are not divisible by 3. So only 0 + 0 is left. But then a² + b² is at once divisible by 9. A number such as 21, 30 or 33, which contains the 3 exactly once, can therefore be no sum of two squares. The same holds for 7, 11, 19 and every other prime with remainder 3 with 4. There the proof is a little longer.\n\n**Why are products allowed?** If two numbers are sums of two squares, so is their product. This is shown by a formula that you check by multiplying out: (a² + b²) · (c² + d²) = (ac − bd)² + (ad + bc)². From 5 = 2² + 1² and 13 = 3² + 2², for example, comes 65 = 4² + 7².\n\n**Model solution: three squares.** “Show that 2031 is not the sum of three square numbers. I look at remainders with 8. The square of an even number has the remainder 0 or 4. An odd number is 2k + 1, its square is 4k(k + 1) + 1. As k(k + 1) is even, the remainder is 1. So three squares have remainders out of 0, 1 and 4. For the sum 7 or 15 you would need three of these numbers. With no 4 you get at most to 3, with one 4 to 4, 5 or 6, with two to 8 or 9 and with three to 12. Neither 7 nor 15 occurs. But 2031 = 253 · 8 + 7 has the remainder 7. So it is impossible.”\n\n**Stronger still: the descent.** Are there positive whole numbers with a² + b² = 3c²? The right side is divisible by 3, so a and b are divisible by 3, as shown above. Then the left side is divisible by 9, hence c² by 3 and c too. If you divide all three numbers by 3, you get a smaller solution in positive whole numbers. With it you can go on in the same way, again and again. But positive whole numbers cannot get smaller without end. So there is no solution. This way of reasoning is called **infinite descent** and was Fermat’s favourite tool.\n\n**And with differences?** x² − 5y² = 2 looks harmless. With 5 the 5y² drops out, so x² would have to have the remainder 2. Squares have only the remainders 0, 1 and 4 with 5. Once more the equation is settled in one line.\n\n**How do you proceed with new problems?** If there are squares in an equation with whole numbers, first note their remainders with 3, 4 and 8. If one divisor does not fit, the equation has no solution, and you are finished. If all fit, nothing has been proved yet. Then you look for a solution or for another tool.\n\nThe theorem about primes with remainder 1 was stated by Fermat in a letter to Mersenne in 1640, without proof. Euler found the first known proof about a hundred years later.'
  },
  formula: {
    intro: { de: 'Für beliebige ganze Zahlen a und b:', zh: '对任意整数 a 和 b：', en: 'For any whole numbers a and b:' },
    eq: 'a² + b² ≠ 4k + 3',
    read: { de: 'Eine Summe aus zwei Quadraten lässt bei 4 nie den Rest 3.', zh: '两个平方数之和除以 4 永远不会余 3。', en: 'A sum of two squares never leaves the remainder 3 with 4.' },
    symbols: [
      ['a, b', { de: 'ganze Zahlen, 0 ist erlaubt', zh: '整数，可以是 0', en: 'whole numbers, 0 is allowed' }],
      ['k', { de: 'irgendeine ganze Zahl', zh: '任意整数', en: 'any whole number' }]
    ],
    example: {
      de: '2027 = 4 · 506 + 3, also unmöglich. 2029 = 4 · 507 + 1, und 2029 = 45² + 2².',
      zh: '2027 = 4 × 506 + 3，所以不可能。2029 = 4 × 507 + 1，而 2029 = 45² + 2²。',
      en: '2027 = 4 · 506 + 3, so impossible. 2029 = 4 · 507 + 1, and 2029 = 45² + 2².'
    },
    deeper: {
      de: 'Mit **vier** Quadraten geht es immer: Jede natürliche Zahl ist eine Summe aus vier Quadratzahlen, wenn 0 erlaubt ist. Das bewies Lagrange 1770. Mit drei Quadraten fehlen genau die Zahlen 7, 15, 23, 28, 31, … , nämlich alle mit Rest 7 bei 8 und deren Vielfache mit 4, 16, 64 und so weiter.',
      zh: '用**四个**平方数总是可以：如果允许 0，每个自然数都是四个平方数之和。拉格朗日在 1770 年证明了这一点。用三个平方数时，恰好缺少 7、15、23、28、31……，即除以 8 余 7 的数，以及它们乘以 4、16、64 等所得的数。',
      en: 'With **four** squares it always works: every natural number is a sum of four square numbers if 0 is allowed. Lagrange proved this in 1770. With three squares exactly the numbers 7, 15, 23, 28, 31, … are missing, namely all with remainder 7 with 8 and their multiples by 4, 16, 64 and so on.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Rest 1, also ist es eine Summe aus zwei Quadraten.“', zh: '“余 1，所以是两个平方数之和。”', en: '“Remainder 1, so it is a sum of two squares.”' },
      fix: {
        de: '21 hat Rest 1 und ist keine. Nur für **Primzahlen** mit Rest 1 stimmt es immer.',
        zh: '21 余 1，却不是。只有余 1 的**质数**才总是对的。',
        en: '21 has remainder 1 and is not. Only for **primes** with remainder 1 is it always true.'
      }
    },
    {
      claim: { de: '„Ich habe viele Fälle geprüft, also geht es nie.“', zh: '“我检查了很多情形，所以永远不行。”', en: '“I have checked many cases, so it never works.”' },
      fix: {
        de: 'Das beweist nichts. Die Reste dagegen behandeln alle Zahlen zugleich.',
        zh: '这不能证明什么。而余数一次处理了所有的数。',
        en: 'That proves nothing. Remainders, however, deal with all numbers at once.'
      }
    },
    {
      claim: { de: '„Passt es bei 4, dann passt es überall.“', zh: '“除以 4 对得上，就处处对得上。”', en: '“If it fits with 4, it fits everywhere.”' },
      fix: {
        de: 'Bei 12 passt der Rest 0, trotzdem geht es nicht. Die 3 steckt genau einmal darin.',
        zh: '12 余 0，对得上，却仍然不行，因为它恰好含一个因数 3。',
        en: 'With 12 the remainder 0 fits, yet it does not work. It contains the 3 exactly once.'
      }
    }
  ],
  life: {
    de: '**Prüfziffern:** Auch bei Kontonummern und Büchern entdeckt man Fehler über Reste. Passt der Rest nicht, ist die Nummer sicher falsch. Passt er, ist sie nur **wahrscheinlich** richtig. Das ist dieselbe Logik wie hier.\n\n**Abstände auf Karopapier:** Der Abstand zweier Gitterpunkte ist √(a² + b²). Abstände wie √3 oder √7 kommen auf Karopapier also nie vor. Auch ein gleichseitiges Dreieck mit allen Ecken auf Gitterpunkten gibt es dort nicht. Der Grund steckt wieder in der 3.\n\n**Zum Ausprobieren:** Färbe auf einer Tafel mit den Zahlen bis 100, in Reihen zu vier, alle Summen aus zwei Quadraten. Welche Spalte bleibt leer?\n\n**Aufgabe zum Weiterdenken:** Zeige, dass keine Zahl aus lauter Einsen mit mindestens zwei Stellen, also 11, 111, 1111 und so weiter, eine Quadratzahl ist. Welche Rolle spielen die letzten beiden Ziffern?',
    zh: '**校验码：** 账号和书号也用余数来发现错误。余数对不上，号码肯定是错的。对得上，也只是**很可能**正确。这与这里的逻辑一样。\n\n**方格纸上的距离：** 两个格点的距离是 √(a² + b²)。所以 √3 或 √7 这样的距离在方格纸上从不出现。三个顶点都在格点上的等边三角形也不存在，原因还是在这个 3。\n\n**动手试试：** 把 100 以内的数每行四个排成表，给所有两个平方数之和上色。哪一列是空的？\n\n**思考题：** 证明：至少两位、全由 1 组成的数，即 11、111、1111 等，都不是平方数。最后两位数字起什么作用？',
    en: '**Check digits:** with account numbers and books, too, errors are discovered by remainders. If the remainder does not fit, the number is certainly wrong. If it fits, it is only **probably** right. This is the same logic as here.\n\n**Distances on squared paper:** the distance between two grid points is √(a² + b²). So distances such as √3 or √7 never occur on squared paper. Nor is there an equilateral triangle with all corners on grid points. The reason lies in the 3 again.\n\n**Try it yourself:** on a table with the numbers up to 100, in rows of four, colour all sums of two squares. Which column stays empty?\n\n**A problem to think about:** show that no number made of ones only with at least two digits, so 11, 111, 1111 and so on, is a square number. What part do the last two digits play?'
  },
  quiz: [
    {
      q: {
        de: 'Welche dieser Zahlen ist **sicher** keine Summe aus zwei Quadraten, schon wegen des Restes bei 4?',
        zh: '哪个数仅凭除以 4 的余数就**一定**不是两个平方数之和？',
        en: 'Which of these numbers is **certainly** no sum of two squares, simply because of the remainder with 4?'
      },
      options: [{ de: '1001', zh: '1001', en: '1001' }, { de: '1003', zh: '1003', en: '1003' }, { de: '1000', zh: '1000', en: '1000' }],
      answer: 1,
      explain: { de: '1003 = 4 · 250 + 3.', zh: '1003 = 4 × 250 + 3。', en: '1003 = 4 · 250 + 3.' }
    },
    {
      q: { de: 'Warum ist 30 keine Summe aus zwei Quadraten?', zh: '为什么 30 不是两个平方数之和？', en: 'Why is 30 no sum of two squares?' },
      options: [
        { de: 'weil 30 gerade ist', zh: '因为 30 是偶数', en: 'because 30 is even' },
        { de: 'weil 30 bei 4 den Rest 3 hat', zh: '因为 30 除以 4 余 3', en: 'because 30 has remainder 3 with 4' },
        { de: 'weil 30 durch 3, aber nicht durch 9 teilbar ist', zh: '因为 30 能被 3 整除，却不能被 9 整除', en: 'because 30 is divisible by 3 but not by 9' }
      ],
      answer: 2,
      explain: {
        de: 'Ist die Summe durch 3 teilbar, so sind es beide Zahlen, und die Summe ist durch 9 teilbar.',
        zh: '如果和能被 3 整除，两个数就都能，于是和能被 9 整除。',
        en: 'If the sum is divisible by 3, both numbers are, and the sum is divisible by 9.'
      }
    },
    {
      q: { de: 'Welche Reste haben Quadratzahlen bei 8?', zh: '平方数除以 8 可能余几？', en: 'Which remainders do square numbers have with 8?' },
      options: [{ de: '0, 1 und 4', zh: '0、1 和 4', en: '0, 1 and 4' }, { de: '0 bis 7', zh: '0 到 7', en: '0 to 7' }, { de: 'nur 0 und 1', zh: '只有 0 和 1', en: 'only 0 and 1' }],
      answer: 0,
      explain: { de: 'Zum Beispiel 16, 9 und 4.', zh: '例如 16、9 和 4。', en: 'For example 16, 9 and 4.' }
    }
  ],
  ledger: [
    { v: 65, calc: () => 5 * 13, note: '' },
    { v: 29, calc: () => 25 + 4, note: '' },
    { v: 20, calc: () => 21 - 1, note: '' },
    { v: 17, calc: () => 21 - 4, note: '' },
    { v: 12, calc: () => 21 - 9, note: '' },
    { v: 2031, calc: () => 253 * 8 + 7, note: '' },
    { v: 2027, calc: () => 4 * 506 + 3, note: '' },
    { v: 2029, calc: () => 45 ** 2 + 4, note: '' },
    { v: 2029, calc: () => 4 * 507 + 1, note: '' },
    { v: 1003, calc: () => 4 * 250 + 3, note: '' }
  ]
});
