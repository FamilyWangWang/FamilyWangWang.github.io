/* MK-B24 · Wissen: Inklusion und Exklusion: richtig zählen trotz Überschneidung */
Lab.deep({
  id: 'MK-B24',
  lead: {
    de: 'Addieren zählt zu viel, Abziehen zu wenig, und erst der dritte Schritt stimmt. Warum dieses Hin und Her immer genau aufgeht, zeigt der Blick auf eine einzelne Zahl.',
    zh: '相加数多了，相减又数少了，第三步才正好。为什么这样来回总能恰好对上？只要盯住一个数就明白了。',
    en: 'Adding counts too much, subtracting too little, and only the third step is right. Why this back and forth always works out exactly is shown by looking at a single number.'
  },
  seen: {
    de: '<table><tr><th>Zahl</th><th>teilbar durch</th><th>dazu</th><th>weg</th><th>wieder dazu</th><th>gezählt</th></tr><tr><td>4</td><td>2</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>12</td><td>2, 3</td><td>2</td><td>1</td><td>0</td><td>1</td></tr><tr><td>30</td><td>2, 3, 5</td><td>3</td><td>3</td><td>1</td><td>1</td></tr><tr><td>7</td><td>keine davon</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>',
    zh: '<table><tr><th>数</th><th>能被整除</th><th>加</th><th>减</th><th>再加</th><th>共数</th></tr><tr><td>4</td><td>2</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>12</td><td>2、3</td><td>2</td><td>1</td><td>0</td><td>1</td></tr><tr><td>30</td><td>2、3、5</td><td>3</td><td>3</td><td>1</td><td>1</td></tr><tr><td>7</td><td>都不能</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>',
    en: '<table><tr><th>number</th><th>divisible by</th><th>in</th><th>out</th><th>in again</th><th>counted</th></tr><tr><td>4</td><td>2</td><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>12</td><td>2, 3</td><td>2</td><td>1</td><td>0</td><td>1</td></tr><tr><td>30</td><td>2, 3, 5</td><td>3</td><td>3</td><td>1</td><td>1</td></tr><tr><td>7</td><td>none of them</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></table>'
  },
  why: {
    de: '**Wie viele Zahlen bis 30 sind durch 3 teilbar?** Jede dritte, also 30 : 3 = 10. Geht die Division nicht auf, rundet man ab: Bis 32 sind es ebenfalls 10.\n\n**Warum überschneiden sich 2 und 3 genau bei der 6?** Wer durch 2 und durch 3 teilbar ist, enthält beide Primfaktoren und ist durch 6 teilbar. Umgekehrt ist jedes Vielfache von 6 durch beide teilbar. Bei 4 und 6 muss man aufpassen: Dort ist das kleinste gemeinsame Vielfache 12 und nicht 24.\n\n**Warum genügt es, jede Zahl einzeln anzuschauen?** Eine Anzahl stimmt genau dann, wenn jedes gesuchte Ding **einmal** und jedes andere **keinmal** gezählt wird. Man muss also nicht die Summe prüfen, sondern nur ein Ding von jeder Sorte verfolgen.\n\n**Was passiert mit einer Zahl in genau zwei Mengen?** Sie wird zweimal addiert und einmal abgezogen: 2 − 1 = 1. Die Überschneidung aller drei betrifft sie nicht.\n\n**Und mit einer Zahl in allen drei Mengen?** Sie kommt in drei einzelnen Mengen und in drei Zweier-Überschneidungen vor: 3 − 3 = 0. Sie ist verschwunden, obwohl sie gesucht ist. Der letzte Schritt holt sie zurück: 0 + 1 = 1. Damit ist die Formel für jede Art von Zahl geprüft und also bewiesen.\n\n**Warum rechnet man oft lieber das Gegenteil aus?** „Durch keine der drei teilbar“ ist schwer direkt zu zählen. „Durch mindestens eine“ liefert die Formel. Der Rest ist die Antwort: 30 − 22 = 8.\n\n**Musterlösung: Teilnahme am Sportfest.** „Von 50 Kindern laufen 30, springen 25 und werfen 20. Genau 12 laufen und springen, 10 laufen und werfen, 8 springen und werfen. In jeder dieser drei Zahlen sind die Kinder mitgezählt, die alles machen. Jedes Kind macht mindestens etwas. Wie viele machen alles? Sei x diese Zahl. Nach der Formel gilt 30 + 25 + 20 − 12 − 10 − 8 + x = 50, also 45 + x = 50 und x = **5**. Probe: Nur laufen 30 − 12 − 10 + 5 = 13, nur springen 25 − 12 − 8 + 5 = 10, nur werfen 20 − 10 − 8 + 5 = 7. Dazu kommen 7 + 5 + 3 mit genau zwei Sportarten und 5 mit allen: 13 + 10 + 7 + 15 + 5 = 50.“\n\nDie Probe mit allen sieben Gebieten deckt fast jeden Rechenfehler auf.',
    zh: '**30 以内有几个数能被 3 整除？** 每三个一个，所以 30 ÷ 3 = 10。除不尽时向下取整：到 32 为止也是 10 个。\n\n**为什么 2 和 3 的重叠正好是 6 的倍数？** 能被 2 和 3 整除的数含有这两个质因数，所以能被 6 整除。反过来，6 的倍数都能被两者整除。换成 4 和 6 就要小心：最小公倍数是 12，不是 24。\n\n**为什么只要逐个看数就够了？** 数目正确，当且仅当每个要找的东西恰好数**一次**，其他的**一次也不**数。所以不必检查总和，只要对每一类跟踪一个代表。\n\n**恰好属于两个集合的数会怎样？** 加两次，减一次：2 − 1 = 1。三者的重叠与它无关。\n\n**属于全部三个集合的数呢？** 它在三个单独的集合里，也在三个两两重叠里：3 − 3 = 0。它明明要找，却消失了。最后一步把它找回来：0 + 1 = 1。这样，对每一类数都检查过，公式就证明了。\n\n**为什么常常宁可算反面？** “都不能整除”很难直接数。“至少被一个整除”可以用公式。剩下的就是答案：30 − 22 = 8。\n\n**标准解答：运动会报名。** “50 个孩子中，30 个跑步，25 个跳远，20 个投掷。跑步并跳远的恰好 12 个，跑步并投掷的 10 个，跳远并投掷的 8 个。这三个数里都包含三项全报的孩子。每个孩子至少报一项。三项全报的有几个？设为 x。由公式，30 + 25 + 20 − 12 − 10 − 8 + x = 50，即 45 + x = 50，x = **5**。验算：只跑步 30 − 12 − 10 + 5 = 13，只跳远 25 − 12 − 8 + 5 = 10，只投掷 20 − 10 − 8 + 5 = 7。恰好两项的有 7 + 5 + 3 个，全报的 5 个：13 + 10 + 7 + 15 + 5 = 50。”\n\n用全部七个区域验算，几乎能发现任何计算错误。',
    en: '**How many numbers up to 30 are divisible by 3?** Every third one, so 30 : 3 = 10. If the division does not come out evenly, you round down: up to 32 there are 10 as well.\n\n**Why do 2 and 3 overlap exactly at the 6?** A number divisible by 2 and by 3 contains both prime factors and is divisible by 6. Conversely every multiple of 6 is divisible by both. With 4 and 6 you have to be careful: there the least common multiple is 12 and not 24.\n\n**Why is it enough to look at each number by itself?** A count is right exactly if every wanted thing is counted **once** and every other **not at all**. So you need not check the sum but only follow one thing of every kind.\n\n**What happens to a number in exactly two sets?** It is added twice and subtracted once: 2 − 1 = 1. The overlap of all three does not concern it.\n\n**And to a number in all three sets?** It occurs in three single sets and in three overlaps of two: 3 − 3 = 0. It has disappeared although it is wanted. The last step brings it back: 0 + 1 = 1. So the formula has been checked for every kind of number and is thereby proved.\n\n**Why is the opposite often calculated instead?** “Divisible by none of the three” is hard to count directly. “By at least one” is given by the formula. The remainder is the answer: 30 − 22 = 8.\n\n**Model solution: taking part in the sports day.** “Of 50 children 30 run, 25 jump and 20 throw. Exactly 12 run and jump, 10 run and throw, 8 jump and throw. Each of these three numbers includes the children who do everything. Every child does at least something. How many do everything? Let x be this number. By the formula 30 + 25 + 20 − 12 − 10 − 8 + x = 50, so 45 + x = 50 and x = **5**. Check: running only 30 − 12 − 10 + 5 = 13, jumping only 25 − 12 − 8 + 5 = 10, throwing only 20 − 10 − 8 + 5 = 7. In addition there are 7 + 5 + 3 with exactly two sports and 5 with all: 13 + 10 + 7 + 15 + 5 = 50.”\n\nThe check with all seven regions uncovers almost every mistake of calculation.'
  },
  formula: {
    intro: {
      de: 'Für drei Mengen A, B und C, mit |A| als Zahl der Dinge in A:',
      zh: '对三个集合 A、B、C，|A| 表示 A 中元素的个数：',
      en: 'For three sets A, B and C, with |A| as the number of things in A:'
    },
    eq: {
      de: '|A∪B∪C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|',
      zh: '|A∪B∪C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|',
      en: '|A∪B∪C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|'
    },
    read: { de: 'Alle einzeln dazu, alle Paare weg, das Dreifache wieder dazu.', zh: '单个全加，两两全减，三重再加。', en: 'All single ones in, all pairs out, the triple in again.' },
    symbols: [
      ['∪', { de: 'vereinigt: in mindestens einer der Mengen', zh: '并：至少属于其中一个集合', en: 'union: in at least one of the sets' }],
      ['∩', { de: 'geschnitten: in beiden oder allen zugleich', zh: '交：同时属于两个或全部', en: 'intersection: in both or all at the same time' }]
    ],
    example: { de: '15 + 10 + 6 − 5 − 3 − 2 + 1 = 22 Zahlen bis 30.', zh: '30 以内：15 + 10 + 6 − 5 − 3 − 2 + 1 = 22 个。', en: '15 + 10 + 6 − 5 − 3 − 2 + 1 = 22 numbers up to 30.' },
    deeper: {
      de: 'Bei vier Mengen geht es genauso weiter: einzeln dazu, zu zweit weg, zu dritt dazu, alle vier weg. Die Zahl der Terme verdoppelt sich mit jeder Menge, es sind 1, 3, 7, 15 Terme. Das Prinzip löst auch die Aufgabe mit den vertauschten Jacken: Wie oft bekommt niemand seine eigene zurück? Bei vier Personen in 9 von 24 Fällen.',
      zh: '四个集合也一样继续：单个加，两两减，三三加，四个一起减。每多一个集合，项数差不多翻倍：1、3、7、15 项。这个原理还能解决“拿错外套”问题：有多少种情形是谁也没拿到自己的？四个人时，24 种中有 9 种。',
      en: 'With four sets it goes on in the same way: single ones in, pairs out, triples in, all four out. With each set the number of terms about doubles, there are 1, 3, 7, 15 terms. The principle also solves the problem of the mixed-up coats: how often does nobody get their own back? With four people in 9 of 24 cases.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Durch 4 und 6 teilbar heißt durch 24 teilbar.“', zh: '“能被 4 和 6 整除，就能被 24 整除。”', en: '“Divisible by 4 and 6 means divisible by 24.”' },
      fix: {
        de: '12 ist ein Gegenbeispiel. Man braucht das kleinste gemeinsame Vielfache.',
        zh: '12 就是反例。应当用最小公倍数。',
        en: '12 is a counterexample. You need the least common multiple.'
      }
    },
    {
      claim: { de: '„Oder heißt: nur eines von beiden.“', zh: '“‘或’就是只属于其中一个。”', en: '“Or means: only one of the two.”' },
      fix: {
        de: 'In der Mathematik schließt „oder“ beides mit ein, wenn nichts anderes dasteht.',
        zh: '在数学里，如果没有特别说明，“或”包括两者都是的情形。',
        en: 'In mathematics “or” includes both, unless something else is stated.'
      }
    },
    {
      claim: { de: '„Zum Schluss ziehe ich die Dreier-Überschneidung noch ab.“', zh: '“最后还要减去三重重叠。”', en: '“In the end I also subtract the overlap of three.”' },
      fix: {
        de: 'Sie ist nach den ersten beiden Schritten gar nicht mehr gezählt. Darum muss sie dazu.',
        zh: '经过前两步，它已经一次也没数，所以要加上。',
        en: 'After the first two steps it is no longer counted at all. So it has to be added.'
      }
    }
  ],
  life: {
    de: '**Suchmaschinen:** Wer nach „Hund oder Katze“ sucht, soll jede Seite nur einmal sehen, auch wenn beide Wörter vorkommen.\n\n**Umfragen:** „60 % hören Musik, 50 % Podcasts“ ergibt nicht 110 %. Mindestens 10 % hören beides.\n\n**Zum Ausprobieren:** Frage in deiner Klasse nach drei Hobbys und zeichne drei Kreise mit sieben Gebieten. Prüfe die Formel an deinen Zahlen.\n\n**Aufgabe zum Weiterdenken:** Wie viele Zahlen von 1 bis 100 sind durch **keine** der Zahlen 2, 3 und 5 teilbar? Und warum sind unter diesen Zahlen nicht nur Primzahlen?',
    zh: '**搜索引擎：** 搜“狗或猫”时，即使一个网页两个词都有，也只应当出现一次。\n\n**调查：** “60 % 听音乐，50 % 听播客”加起来不是 110 %。至少有 10 % 两样都听。\n\n**动手试试：** 在班里调查三种爱好，画三个圆，分出七个区域。用你的数据检验公式。\n\n**思考题：** 1 到 100 中有几个数**不**能被 2、3、5 中任何一个整除？为什么这些数里不只有质数？',
    en: '**Search engines:** whoever searches for “dog or cat” should see every page only once, even if both words occur.\n\n**Surveys:** “60 % listen to music, 50 % to podcasts” does not make 110 %. At least 10 % listen to both.\n\n**Try it out:** ask in your class about three hobbies and draw three circles with seven regions. Check the formula with your numbers.\n\n**A problem to think about:** how many numbers from 1 to 100 are divisible by **none** of the numbers 2, 3 and 5? And why are these numbers not all primes?'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Zahlen von 1 bis 60 sind durch 4 oder durch 6 teilbar?',
        zh: '1 到 60 中能被 4 或 6 整除的有几个？',
        en: 'How many numbers from 1 to 60 are divisible by 4 or by 6?'
      },
      options: [{ de: '25', zh: '25', en: '25' }, { de: '20', zh: '20', en: '20' }, { de: '23', zh: '23', en: '23' }],
      answer: 1,
      explain: {
        de: '15 + 10 − 5 = 20, denn gemeinsame Vielfache sind die von 12.',
        zh: '15 + 10 − 5 = 20，因为公倍数是 12 的倍数。',
        en: '15 + 10 − 5 = 20, because the common multiples are those of 12.'
      }
    },
    {
      q: {
        de: 'Ein Ding liegt in genau zwei von drei Mengen. Wie oft ist es nach dem Schritt „alle einzeln dazu“ gezählt?',
        zh: '一个东西恰好属于三个集合中的两个。在“单个全加”之后，它被数了几次？',
        en: 'A thing lies in exactly two of three sets. How often is it counted after the step “all single ones in”?'
      },
      options: [{ de: 'zweimal', zh: '两次', en: 'twice' }, { de: 'einmal', zh: '一次', en: 'once' }, { de: 'dreimal', zh: '三次', en: 'three times' }],
      answer: 0,
      explain: { de: 'Es kommt in zwei der drei Summanden vor.', zh: '它出现在三个加数中的两个里。', en: 'It occurs in two of the three summands.' }
    },
    {
      q: {
        de: '80 % eines Jahrgangs können schwimmen, 70 % können Ski fahren. Wie viel Prozent können **mindestens** beides?',
        zh: '某年级 80 % 会游泳，70 % 会滑雪。**至少**百分之几两样都会？',
        en: '80 % of a year group can swim, 70 % can ski. What percentage can do both **at least**?'
      },
      options: [{ de: '10 %', zh: '10 %', en: '10 %' }, { de: '70 %', zh: '70 %', en: '70 %' }, { de: '50 %', zh: '50 %', en: '50 %' }],
      answer: 2,
      explain: {
        de: '80 + 70 − 100 = 50. Mehr als 100 % kann es nicht geben.',
        zh: '80 + 70 − 100 = 50。总数不可能超过 100 %。',
        en: '80 + 70 − 100 = 50. There cannot be more than 100 %.'
      }
    }
  ],
  ledger: [
    { v: 22, calc: () => 15 + 10 + 6 - 5 - 3 - 2 + 1, note: '' },
    { v: 8, calc: () => 30 - 22, note: '' },
    { v: 45, calc: () => 30 + 25 + 20 - 12 - 10 - 8, note: '' },
    { v: 5, calc: () => 50 - 45, note: '' },
    { v: 13, calc: () => 30 - 12 - 10 + 5, note: '' },
    { v: 7, calc: () => 20 - 10 - 8 + 5, note: '' },
    { v: 50, calc: () => 13 + 10 + 7 + 15 + 5, note: '' },
    { v: 20, calc: () => 15 + 10 - 5, note: '' },
    { v: 10, calc: () => 60 + 50 - 100, note: '' }
  ]
});
