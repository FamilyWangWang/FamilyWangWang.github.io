/* IN-C13 · Wissen: Berechneter und echter Zufall */
Lab.deep({
  id: 'IN-C13',
  lead: {
    de: 'Pseudozufall ist eine feste Rechnung, die unordentlich aussieht. Gut ist sie, wenn man auch in mehreren Dimensionen kein Muster findet. Für Geheimnisse braucht man zusätzlich eine Startzahl, die niemand erraten kann.',
    zh: '伪随机是一种看上去杂乱的固定计算。好的伪随机，在多维空间里也找不出规律。要用于保密，还需要一个谁也猜不到的起始数。',
    en: 'Pseudo-randomness is a fixed calculation that looks untidy. It is good if you find no pattern even in several dimensions. For secrets you also need a starting number that nobody can guess.'
  },
  seen: {
    de: '<table><tr><th>Regel (Rest bei 16)</th><th>Folge ab 1</th><th>Länge des Kreises</th></tr><tr><td>mal 3</td><td>1, 3, 9, 11, 1 …</td><td>4</td></tr><tr><td>mal 5, plus 3</td><td>1, 8, 11, 10, 5, 12 …</td><td>16</td></tr></table>\n\nIm Würfel lagen die Punkte von RANDU auf nur 15 Ebenen, die eines guten Generators nirgends besonders. Alle Uhrzeiten eines Tages in Sekunden waren mit einer Million Versuchen je Sekunde in 0,09 s getestet, in Millisekunden in 86 s. Bei 128 zufälligen Bits reicht kein Rechner der Welt.',
    zh: '<table><tr><th>规则（除以 16 的余数）</th><th>从 1 开始的数列</th><th>循环长度</th></tr><tr><td>乘 3</td><td>1、3、9、11、1……</td><td>4</td></tr><tr><td>乘 5 加 3</td><td>1、8、11、10、5、12……</td><td>16</td></tr></table>\n\n在立方体里，RANDU 的点只落在 15 个平面上，好的发生器则没有特别的地方。每秒试一百万次，一天里以秒计的所有时刻 0.09 秒就试完，以毫秒计要 86 秒。对 128 个随机比特，世界上没有哪台计算机能做到。',
    en: '<table><tr><th>rule (remainder at 16)</th><th>sequence from 1</th><th>length of the circle</th></tr><tr><td>times 3</td><td>1, 3, 9, 11, 1 …</td><td>4</td></tr><tr><td>times 5, plus 3</td><td>1, 8, 11, 10, 5, 12 …</td><td>16</td></tr></table>\n\nIn the cube the points of RANDU lay on only 15 planes, those of a good generator nowhere in particular. All times of a day in seconds were tested in 0.09 s at one million tries per second, in milliseconds in 86 s. For 128 random bits no computer in the world is enough.'
  },
  why: {
    de: '**Warum muss sich jede Folge wiederholen?** Der nächste Wert hängt nur vom letzten ab. Es gibt aber nur 16 mögliche Werte. Spätestens nach 16 Schritten kommt einer zum zweiten Mal, und ab da läuft alles genauso ab wie vorher. Echte Generatoren merken sich viel mehr als eine kleine Zahl. Ein verbreiteter, der Mersenne-Twister, hat einen Kreis, dessen Länge eine Zahl mit etwa 6000 Stellen ist.\n\n**Warum ist der Kreis bei „mal 3“ so kurz?** 3 · 3 · 3 · 3 = 81, und 81 lässt beim Teilen durch 16 den Rest 1. Nach vier Schritten hat man also mit 1 malgenommen. Das „plus 3“ der anderen Regel verhindert das. Ob ein Kreis voll wird, lässt sich im Voraus beweisen. Gute Regeln werden nicht geraten, sondern berechnet.\n\n**Was ist bei RANDU schiefgegangen?** Die Regel lautete: mal 65 539, Rest beim Teilen durch 2 hoch 31. Die Zahl 65 539 ist 2 hoch 16 plus 3, und damit konnte man damals schnell rechnen. Leider folgt daraus eine feste Beziehung zwischen drei Nachbarn: der dritte ist 6-mal der zweite minus 9-mal der erste, bis auf ganze Vielfache. Im Würfel bedeutet das: 9x − 6y + z ist immer eine **ganze Zahl**. Zwischen −5 und 9 gibt es davon 15, und jede gehört zu einer Ebene.\n\n**Warum hat das lange niemand gemerkt?** Einzeln betrachtet sind die Zahlen gut verteilt. Auch Paare sehen ordentlich aus. Erst in drei Dimensionen und aus der richtigen Richtung zeigen sich die Ebenen. Heute lässt man neue Generatoren durch hunderte Tests laufen.\n\n**Wozu braucht man überhaupt so viele Zufallszahlen?** Wettervorhersagen werden mit leicht veränderten Anfangswerten viele Male berechnet. Ingenieure würfeln Materialfehler aus, Spiele ihre Landschaften. Dabei ist Wiederholbarkeit erwünscht: Nur so findet man einen Fehler im Programm wieder.\n\n**Warum reicht das für Geheimnisse nicht?** Wer die Regel und die Startzahl kennt, kennt alle Schlüssel. Die Regel ist meist öffentlich. Also muss die **Startzahl** unerratbar sein. Eine Uhrzeit ist es nicht, denn der Angreifer weiß ungefähr, wann du dich angemeldet hast. In den 1990er-Jahren wurde deshalb die Verschlüsselung eines bekannten Browsers geknackt.\n\n**Woher kommt echter Zufall?** Aus der Physik. Elektrisches Rauschen in einem Widerstand, der Zerfall von Atomkernen oder winzige Zeitunterschiede zwischen Tastendrücken lassen sich nicht vorhersagen. Das Betriebssystem sammelt solche Werte und rührt sie zusammen. Daraus entsteht eine Startzahl mit 128 oder 256 zufälligen Bits.\n\n**Wie viel sind 128 Bit?** Jedes Bit verdoppelt die Anzahl. 2 hoch 128 ist rund 3,4 mal 10 hoch 38. Selbst mit einer Milliarde Versuchen je Sekunde käme man auf etwa 10 hoch 22 Jahre. Das Weltall ist erst rund 14 Milliarden Jahre alt.\n\n**Wie rechnet man mit Zufall etwas Genaues aus?** Wirf 1000 zufällige Punkte in ein Quadrat und zähle, wie viele in einem Viertelkreis landen, der genau hineinpasst. Der Anteil liegt nahe bei 0,785, und viermal dieser Anteil ist ungefähr die Kreiszahl Pi. Der Fehler beträgt dabei typisch einige Hundertstel. Mit hundertmal so vielen Punkten wird er nur zehnmal kleiner. So eine Rechnung heißt **Monte-Carlo-Verfahren**. Sie lohnt sich, wenn der genaue Weg zu schwierig ist, zum Beispiel bei der Frage, wie viele Neutronen durch eine Betonwand kommen. Liegen die Punkte aber heimlich auf 15 Ebenen, kann das Ergebnis falsch sein, ohne dass es jemand merkt.\n\n**Darf man einen guten Start mehrfach benutzen?** Für ein Spiel ja, für Geheimnisse nie. Zwei Nachrichten mit derselben Zufallsfolge verraten beim Vergleich etwas über beide. Deshalb holen sich Programme für jeden neuen Schlüssel frischen Zufall vom Betriebssystem.\n\n**Kann man beweisen, dass eine Folge zufällig ist?** Nein. Tests können nur zeigen, dass sie **nicht** zufällig ist, weil sie ein Muster gefunden haben. Besteht eine Folge alle Tests, heißt das nur: Diese Tests haben nichts gefunden. Auch RANDU galt einmal als gut genug.',
    zh: '**为什么数列一定会重复？** 下一个值只取决于上一个。而可能的值只有 16 个。最迟 16 步后，某个值就会第二次出现，从那以后一切照旧重演。真正的发生器记住的远不止一个小数字。常用的梅森旋转算法，循环长度是一个约 6000 位的数。\n\n**“乘 3”的循环为什么这么短？** 3 × 3 × 3 × 3 = 81，除以 16 余 1。也就是说，四步之后等于乘了 1。另一条规则里的“加 3”避免了这种情况。循环能否走满，可以事先证明。好的规则不是猜的，而是算出来的。\n\n**RANDU 错在哪里？** 它的规则是：乘 65 539，取除以 2 的 31 次方的余数。65 539 是 2 的 16 次方加 3，当时这样算起来很快。可惜由此产生了三个相邻数之间的固定关系：第三个等于第二个的 6 倍减第一个的 9 倍（相差整数倍不计）。在立方体里就是：9x − 6y + z 总是**整数**。从 −5 到 9 共有 15 个，每个对应一个平面。\n\n**为什么很久没人发现？** 单个看，这些数分布得很好，两个两个地看也很正常。只有在三维空间里、从合适的方向看，平面才显现出来。如今新的发生器要通过几百项测试。\n\n**究竟为什么需要这么多随机数？** 天气预报要用稍稍改变的初始值计算许多遍。工程师用它模拟材料缺陷，游戏用它生成地形。这时人们希望能够重复：只有这样才能再次找到程序里的错误。\n\n**用于保密为什么不够？** 谁知道规则和起始数，就知道所有的钥匙。规则通常是公开的，所以**起始数**必须猜不到。时刻不行，因为攻击者大概知道你什么时候登录。20 世纪 90 年代，一个著名浏览器的加密就是这样被破解的。\n\n**真正的随机从哪里来？** 从物理中来。电阻里的电噪声、原子核的衰变、按键之间微小的时间差，都无法预测。操作系统收集这些数值并搅拌在一起，由此得到含 128 或 256 个随机比特的起始数。\n\n**128 比特有多少？** 每个比特使数目加倍。2 的 128 次方约为 3.4 乘 10 的 38 次方。即使每秒试十亿次，也要约 10 的 22 次方年。而宇宙的年龄只有约 140 亿年。\n\n**怎样用随机算出准确的东西？** 往正方形里随机投 1000 个点，数一数有多少落在恰好放进去的四分之一圆内。比例接近 0.785，它的四倍大约就是圆周率。误差通常是百分之几。点数变成一百倍，误差只缩小到十分之一。这样的计算叫**蒙特卡洛方法**。当精确的路太难走时，它就很有用，例如求有多少中子能穿过一堵混凝土墙。但如果这些点暗中落在 15 个平面上，结果就可能出错，而且没有人察觉。\n\n**好的起始数可以重复用吗？** 用于游戏可以，用于保密绝对不行。两条消息用了同一个随机数列，一比较就会泄露两者的内容。所以程序每次生成新钥匙，都要向操作系统要新鲜的随机数。\n\n**能证明一个数列是随机的吗？** 不能。检验只能说明它**不**随机，因为找到了规律。通过全部检验，只说明这些检验没有发现什么。RANDU 当年也曾被认为足够好。',
    en: '**Why must every sequence repeat?** The next value depends only on the last one. But there are only 16 possible values. After 16 steps at the latest one appears for the second time, and from then on everything runs as before. Real generators remember much more than one small number. A widespread one, the Mersenne Twister, has a circle whose length is a number with about 6000 digits.\n\n**Why is the circle for “times 3” so short?** 3 · 3 · 3 · 3 = 81, and 81 leaves the remainder 1 when divided by 16. So after four steps you have multiplied by 1. The “plus 3” of the other rule prevents this. Whether a circle gets full can be proved in advance. Good rules are not guessed but calculated.\n\n**What went wrong with RANDU?** The rule was: times 65,539, remainder after dividing by 2 to the power 31. The number 65,539 is 2 to the power 16 plus 3, with which one could calculate fast at the time. Unfortunately a fixed relation between three neighbours follows from it: the third is 6 times the second minus 9 times the first, apart from whole multiples. In the cube this means: 9x − 6y + z is always a **whole number**. Between −5 and 9 there are 15 of them, and each belongs to one plane.\n\n**Why did nobody notice for a long time?** Looked at singly the numbers are well spread. Pairs look fine too. Only in three dimensions and from the right direction do the planes show. Today new generators are put through hundreds of tests.\n\n**What do you need so many random numbers for at all?** Weather forecasts are calculated many times with slightly changed starting values. Engineers use them to simulate faults in material, games their landscapes. Here repeatability is wanted: only in this way do you find an error in the program again.\n\n**Why is that not enough for secrets?** Whoever knows the rule and the starting number knows all the keys. The rule is mostly public. So the **starting number** must be impossible to guess. A time of day is not, for the attacker knows roughly when you logged in. In the 1990s the encryption of a well-known browser was cracked because of this.\n\n**Where does real chance come from?** From physics. Electrical noise in a resistor, the decay of atomic nuclei or tiny time differences between key presses cannot be predicted. The operating system collects such values and stirs them together. This gives a starting number with 128 or 256 random bits.\n\n**How much is 128 bits?** Every bit doubles the number. 2 to the power 128 is about 3.4 times 10 to the power 38. Even with one billion tries per second it would take about 10 to the power 22 years. The universe is only about 14 billion years old.\n\n**How do you work out something precise with chance?** Throw 1000 random points into a square and count how many land in a quarter circle that just fits inside. The share is close to 0.785, and four times this share is roughly the number pi. The error is typically a few hundredths. With a hundred times as many points it only becomes ten times smaller. Such a calculation is called a **Monte Carlo method**. It is worthwhile when the exact way is too difficult, for example for the question how many neutrons get through a concrete wall. But if the points secretly lie on 15 planes, the result can be wrong without anyone noticing.\n\n**May you use a good start several times?** For a game yes, for secrets never. Two messages with the same random sequence reveal something about both when compared. So programs get fresh chance from the operating system for every new key.\n\n**Can you prove that a sequence is random?** No. Tests can only show that it is **not** random because they have found a pattern. If a sequence passes all the tests, this only means: these tests have found nothing. RANDU too was once considered good enough.'
  },
  formula: {
    intro: { de: 'Der einfachste Generator:', zh: '最简单的发生器：', en: 'The simplest generator:' },
    eq: { de: 'neu = (a · alt + c) mod m', zh: '新 = (a × 旧 + c) mod m', en: 'new = (a · old + c) mod m' },
    read: { de: 'Mal a, plus c, und dann den Rest beim Teilen durch m.', zh: '乘 a，加 c，再取除以 m 的余数。', en: 'Times a, plus c, and then the remainder after dividing by m.' },
    symbols: [
      ['a, c, m', { de: 'feste Zahlen der Regel', zh: '规则中的固定数', en: 'fixed numbers of the rule' }],
      ['mod', { de: 'Rest beim Teilen', zh: '取余数', en: 'remainder after dividing' }]
    ],
    example: {
      de: 'a = 5, c = 3, m = 16: Aus 11 wird 58, der Rest ist 10.',
      zh: 'a = 5，c = 3，m = 16：11 变成 58，余数 10。',
      en: 'a = 5, c = 3, m = 16: 11 becomes 58, the remainder is 10.'
    },
    deeper: {
      de: 'RANDU: x₃ = 65 539² · x₁ mod 2³¹. Wegen (2¹⁶ + 3)² = 2³² + 6 · 2¹⁶ + 9 = 2³² + 6 · (2¹⁶ + 3) − 9 und 2³² mod 2³¹ = 0 folgt x₃ = 6x₂ − 9x₁, bis auf Vielfache von 2³¹. Nach dem Teilen durch 2³¹ ist 9x − 6y + z eine ganze Zahl.',
      zh: 'RANDU：x₃ = 65 539² × x₁ mod 2³¹。因为 (2¹⁶ + 3)² = 2³² + 6 × 2¹⁶ + 9 = 2³² + 6 × (2¹⁶ + 3) − 9，且 2³² mod 2³¹ = 0，所以 x₃ = 6x₂ − 9x₁（相差 2³¹ 的倍数）。除以 2³¹ 后，9x − 6y + z 是整数。',
      en: 'RANDU: x₃ = 65,539² · x₁ mod 2³¹. Because (2¹⁶ + 3)² = 2³² + 6 · 2¹⁶ + 9 = 2³² + 6 · (2¹⁶ + 3) − 9 and 2³² mod 2³¹ = 0, x₃ = 6x₂ − 9x₁ follows, apart from multiples of 2³¹. After dividing by 2³¹, 9x − 6y + z is a whole number.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Zufällig heißt, dass jede Zahl gleich oft in kurzer Zeit kommt.“',
        zh: '“随机就是短时间内每个数出现得一样多。”',
        en: '“Random means that every number comes equally often in a short time.”'
      },
      fix: {
        de: 'Echter Zufall hat Häufungen und Lücken. Sechs Würfe ohne eine Sechs sind normal.',
        zh: '真正的随机会有扎堆和空缺。掷六次没有一个六，很正常。',
        en: 'Real chance has clusters and gaps. Six throws without a six are normal.'
      }
    },
    {
      claim: { de: '„Pseudozufall ist schlecht.“', zh: '“伪随机就是不好。”', en: '“Pseudo-randomness is bad.”' },
      fix: {
        de: 'Für Spiele und Berechnungen ist er genau richtig, weil man ihn wiederholen kann.',
        zh: '对游戏和计算来说正合适，因为可以重复。',
        en: 'For games and calculations it is just right because you can repeat it.'
      }
    },
    {
      claim: { de: '„Ein komplizierter Rechenweg macht Zahlen unvorhersagbar.“', zh: '“计算步骤复杂，数就无法预测。”', en: '“A complicated calculation makes numbers unpredictable.”' },
      fix: { de: 'Wer den Weg und den Start kennt, rechnet einfach mit.', zh: '知道方法和起始数的人，照着算就行了。', en: 'Whoever knows the way and the start simply calculates along.' }
    }
  ],
  life: {
    de: '**Spielwelten:** Eine Startzahl, oft „Seed“ genannt, erzeugt Berge, Höhlen und Schätze immer gleich.\n\n**Zufällige Wiedergabe:** Viele Musikprogramme vermeiden absichtlich, dass zwei Lieder derselben Band aufeinanderfolgen. Sie sind also weniger zufällig, wirken aber zufälliger.\n\n**Lotto:** Die Zahlen werden mit echten Kugeln gezogen, nicht mit einem Rechenprogramm.\n\n**Zum Ausprobieren:** Bitte jemanden, 50 „zufällige“ Münzwürfe nur auszudenken, und wirf selbst 50-mal. Wo sind die längeren Serien?',
    zh: '**游戏世界：** 一个起始数（常叫“种子”）总是生成同样的山、洞穴和宝藏。\n\n**随机播放：** 许多音乐软件故意避免同一乐队的两首歌连着放。所以它其实不那么随机，却让人觉得更随机。\n\n**彩票：** 号码用真正的球抽出，而不是用计算程序。\n\n**动手试试：** 请一个人凭空编出 50 次“随机”的抛硬币结果，你自己真抛 50 次。哪边的连续相同更长？',
    en: '**Game worlds:** a starting number, often called a “seed”, always creates the same mountains, caves and treasures.\n\n**Shuffle play:** many music programs deliberately avoid two songs by the same band in a row. So they are less random but seem more random.\n\n**Lottery:** the numbers are drawn with real balls, not with a calculating program.\n\n**Try it out:** ask someone to just make up 50 “random” coin tosses and toss 50 times yourself. Where are the longer runs?'
  },
  quiz: [
    {
      q: {
        de: 'Regel: mal 2, Rest beim Teilen durch 7, Start bei 1. Wie lang ist der Kreis?',
        zh: '规则：乘 2，取除以 7 的余数，从 1 开始。循环有多长？',
        en: 'Rule: times 2, remainder after dividing by 7, start at 1. How long is the circle?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }],
      answer: 2,
      explain: { de: '1, 2, 4, dann 8 mit Rest 1.', zh: '1、2、4，然后 8 余 1。', en: '1, 2, 4, then 8 with remainder 1.' }
    },
    {
      q: {
        de: 'Ein Gewinnspiel zieht seine Gewinner mit einem öffentlichen Generator und dem heutigen Datum als Startzahl. Was ist das Problem?',
        zh: '某抽奖用公开的发生器，以当天日期作起始数来抽取获奖者。问题在哪里？',
        en: 'A prize draw picks its winners with a public generator and today\'s date as the starting number. What is the problem?'
      },
      options: [
        { de: 'Jeder kann die Gewinner vorher berechnen.', zh: '谁都能事先算出获奖者。', en: 'Anyone can calculate the winners beforehand.' },
        { de: 'Es gewinnen immer dieselben Menschen.', zh: '总是同样的人获奖。', en: 'The same people always win.' },
        { de: 'Ein Datum ist keine Zahl.', zh: '日期不是数。', en: 'A date is not a number.' }
      ],
      answer: 0,
      explain: { de: 'Regel und Startzahl sind bekannt, also auch das Ergebnis.', zh: '规则和起始数都已知，结果也就已知。', en: 'Rule and starting number are known, so the result is too.' }
    },
    {
      q: {
        de: 'Ein Schlüssel hat 20 zufällige Bits. Wie viele Möglichkeiten sind das ungefähr?',
        zh: '一把钥匙有 20 个随机比特。大约有多少种可能？',
        en: 'A key has 20 random bits. About how many possibilities is that?'
      },
      options: [{ de: '40', zh: '40', en: '40' }, { de: '1 Million', zh: '100 万', en: '1 million' }, { de: '400', zh: '400', en: '400' }],
      answer: 1,
      explain: { de: '2 hoch 20 = 1 048 576.', zh: '2 的 20 次方 = 1 048 576。', en: '2 to the power 20 = 1,048,576.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => { let x = 1, n = 0; do { x = 3 * x % 16; n++; } while (x !== 1); return n; }, note: '' },
    { v: 16, calc: () => { let x = 1, n = 0; do { x = (5 * x + 3) % 16; n++; } while (x !== 1); return n; }, note: '' },
    { v: 15, calc: () => 9 + 5 + 1, note: '' },
    { v: 0.09, calc: () => 86400 / 1e6, note: 's' },
    { v: 86, calc: () => 86400000 / 1e6, note: 's' },
    { v: 81, calc: () => 3 ** 4, note: '' },
    { v: 65539, calc: () => 2 ** 16 + 3, note: '' },
    { v: 3.4, calc: () => 2 ** 128 / 1e38, note: '' },
    { v: 22, calc: () => Math.log10(2 ** 128 / 1e9 / 31557600), note: '' },
    { v: 58, calc: () => 5 * 11 + 3, note: '' },
    { v: 10, calc: () => 58 % 16, note: '' },
    { v: 1048576, calc: () => 2 ** 20, note: '' },
    { v: 0.785, calc: () => Math.PI / 4, note: '' },
    { v: 6000, calc: () => Math.round(19937 * Math.log10(2) / 1000) * 1000, note: '' }
  ]
});
