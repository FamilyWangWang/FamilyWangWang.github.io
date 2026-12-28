/* IN-B02 · Wissen: Sortieren */
Lab.deep({
  id: 'IN-B02',
  lead: {
    de: 'Zwei Algorithmen lösen dieselbe Aufgabe, aber der eine braucht viel weniger Vergleiche. Bei acht Zahlen merkt man den Unterschied kaum. Bei einer Million entscheidet er zwischen Sekunden und Stunden.',
    zh: '两种算法解决同一个问题，但其中一种比较次数少得多。八个数时几乎看不出差别，一百万个数时就是几秒与几小时的区别。',
    en: 'Two algorithms solve the same task, but one needs far fewer comparisons. With eight numbers you hardly notice the difference. With a million it decides between seconds and hours.'
  },
  seen: {
    de: 'So viele Vergleiche brauchten die beiden Verfahren:\n\n<table><tr><th>Zahlen</th><th>Bubblesort</th><th>Mergesort (höchstens)</th></tr><tr><td>8</td><td>28</td><td>17</td></tr><tr><td>64</td><td>2016</td><td>321</td></tr><tr><td>1024</td><td>523 776</td><td>9217</td></tr></table>',
    zh: '两种方法需要的比较次数：\n\n<table><tr><th>数的个数</th><th>冒泡排序</th><th>归并排序（最多）</th></tr><tr><td>8</td><td>28</td><td>17</td></tr><tr><td>64</td><td>2016</td><td>321</td></tr><tr><td>1024</td><td>523 776</td><td>9217</td></tr></table>',
    en: 'This is how many comparisons the two methods needed:\n\n<table><tr><th>numbers</th><th>bubble sort</th><th>merge sort (at most)</th></tr><tr><td>8</td><td>28</td><td>17</td></tr><tr><td>64</td><td>2016</td><td>321</td></tr><tr><td>1024</td><td>523,776</td><td>9217</td></tr></table>'
  },
  why: {
    de: '**Warum zählt man Vergleiche und nicht Sekunden?** Sekunden hängen vom Computer ab. Die Zahl der Vergleiche gehört zum [[algorithmus|Algorithmus]] selbst. So kann man Verfahren fair vergleichen, ohne eine Maschine zu bauen.\n\n**Warum ist Bubblesort so langsam?** Er vergleicht am Ende jede Zahl mit jeder anderen. Verdoppelt man die Zahlen, gibt es ungefähr viermal so viele Paare. Außerdem vergisst er viel: Dass 2 kleiner als 5 und 5 kleiner als 8 ist, nutzt er nicht aus.\n\n**Warum ist Mergesort so schnell?** Er macht aus einem großen Problem viele kleine. In jeder Runde wird jede Zahl höchstens einmal angefasst. Und es sind wenige Runden: Bei 1024 Zahlen verdoppelt sich die Stapelgröße nur zehnmal, 1, 2, 4 und so weiter bis 1024.\n\n**Hat Mergesort auch einen Nachteil?** Ja, er braucht Platz für die neuen Stapel. Bubblesort tauscht an Ort und Stelle. Für eine Handvoll Zahlen ist ein einfaches Verfahren oft sogar besser.\n\n**Was benutzen echte Programme?** Meist eine Mischung. Kleine Stücke sortieren sie einfach, große mischen sie. Schon sortierte Abschnitte erkennen sie und lassen sie in Ruhe.\n\n**Woher weiß man, dass ein Algorithmus immer stimmt?** Ausprobieren reicht nicht, denn man kann nie alle Reihen testen. Man überlegt stattdessen: Nach dem ersten Durchgang steht die größte Zahl rechts, nach dem zweiten die zweitgrößte daneben und so weiter. Also ist nach dem letzten Durchgang alles in Ordnung, egal, wie es begann. Das ist ein richtiger Beweis.\n\n**Geht es noch schneller?** Wer nur zwei Zahlen auf einmal vergleichen darf, kommt an ungefähr dieser Zahl von Vergleichen nicht vorbei. Das lässt sich beweisen. Weiß man mehr über die Daten, geht es ohne Vergleiche: Briefe wirft die Post einfach in Fächer, nach Postleitzahlen.',
    zh: '**为什么数比较次数，而不是数秒？** 秒数取决于计算机，比较次数则属于[[algorithmus|算法]]本身。这样不用造机器就能公平地比较各种方法。\n\n**冒泡排序为什么这么慢？** 到最后，它把每个数都和其他每个数比较了一遍。数的个数加倍，数对大约变成四倍。而且它很健忘：2 小于 5，5 小于 8，它并不利用这些信息。\n\n**归并排序为什么这么快？** 它把一个大问题变成许多小问题。每一轮里，每个数最多被碰一次，而且轮数很少：1024 个数时，每堆的大小只需翻倍十次，1、2、4……直到 1024。\n\n**归并排序也有缺点吗？** 有，它需要额外的空间放新的堆，冒泡排序则在原地交换。如果只有几个数，简单的方法往往更好。\n\n**真正的程序用什么？** 大多是混合的：小段用简单方法排，大段用归并。已经排好的部分，它们能认出来，不去动它。\n\n**怎么知道一个算法总是正确？** 光试不够，因为永远试不完所有的排列。可以这样想：第一遍之后，最大的数在最右边；第二遍之后，第二大的在它旁边，依此类推。所以走完最后一遍，不管开始时怎样，一切都排好了。这就是真正的证明。\n\n**还能更快吗？** 如果每次只允许比较两个数，那么大致就需要这么多次比较，这是可以证明的。如果对数据了解更多，就可以不比较：邮局按邮政编码直接把信扔进格子里。',
    en: '**Why count comparisons and not seconds?** Seconds depend on the computer. The number of comparisons belongs to the [[algorithmus|algorithm]] itself. So methods can be compared fairly without building a machine.\n\n**Why is bubble sort so slow?** In the end it compares every number with every other. If you double the numbers, there are about four times as many pairs. It also forgets a lot: it does not make use of the fact that 2 is smaller than 5 and 5 smaller than 8.\n\n**Why is merge sort so fast?** It turns one big problem into many small ones. In each round every number is touched at most once. And there are few rounds: with 1024 numbers the size of the piles doubles only ten times, 1, 2, 4 and so on up to 1024.\n\n**Does merge sort have a drawback too?** Yes, it needs space for the new piles. Bubble sort swaps on the spot. For a handful of numbers a simple method is often even better.\n\n**What do real programs use?** Mostly a mixture. They sort small pieces simply and merge large ones. They recognise sections that are already sorted and leave them alone.\n\n**How do we know that an algorithm is always right?** Trying it out is not enough, because you can never test all possible rows. Instead you think: after the first pass the largest number is on the right, after the second the second largest is next to it, and so on. So after the last pass everything is in order, no matter how it began. That is a real proof.\n\n**Can it be faster still?** Anyone allowed to compare only two numbers at a time cannot get by with much fewer comparisons than this. That can be proved. If you know more about the data, it works without comparisons: the post office simply throws letters into boxes by postcode.'
  },
  formula: {
    intro: { de: 'Bubblesort vergleicht jedes Paar einmal:', zh: '冒泡排序把每一对都比较一次：', en: 'Bubble sort compares every pair once:' },
    eq: { de: 'Vergleiche = Anzahl · (Anzahl − 1) : 2', zh: '比较次数 = 个数 · (个数 − 1) : 2', en: 'comparisons = count · (count − 1) : 2' },
    read: {
      de: 'Jede Zahl trifft alle anderen. Weil so jedes Paar doppelt gezählt ist, teilt man durch 2.',
      zh: '每个数都遇到其他所有数。这样每一对被数了两次，所以除以 2。',
      en: 'Every number meets all the others. Because every pair is counted twice this way, you divide by 2.'
    },
    symbols: [[{ de: 'Anzahl', zh: '个数', en: 'count' }, { de: 'wie viele Zahlen sortiert werden', zh: '要排序的数有多少个', en: 'how many numbers are sorted' }]],
    example: {
      de: 'Eine Lehrerin sortiert 30 Hefte nach dem Alphabet, so wie Bubblesort.\n\n1. Vergleiche: 30 · 29 : 2 = 435\n\n2. Bei 4 Sekunden pro Vergleich: 435 · 4 = 1740 Sekunden = 29 Minuten\n\nMit Mergesort wären es bei 30 Heften höchstens 119 Vergleiche:\n\n3. 119 · 4 = 476 Sekunden, also knapp 8 Minuten',
      zh: '老师按字母顺序整理 30 本作业本，像冒泡排序那样。\n\n1. 比较次数：30 · 29 : 2 = 435\n\n2. 每次比较 4 秒：435 · 4 = 1740 秒 = 29 分钟\n\n用归并排序，30 本最多只需 119 次比较：\n\n3. 119 · 4 = 476 秒，不到 8 分钟',
      en: 'A teacher sorts 30 exercise books alphabetically, the way bubble sort does.\n\n1. Comparisons: 30 · 29 : 2 = 435\n\n2. At 4 seconds per comparison: 435 · 4 = 1740 seconds = 29 minutes\n\nWith merge sort 30 books would need at most 119 comparisons:\n\n3. 119 · 4 = 476 seconds, just under 8 minutes'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Computer sieht doch, welche Zahl die größte ist.“', zh: '“计算机不是能看出哪个数最大吗？”', en: '"But the computer sees which number is the largest."' },
      fix: {
        de: 'Er sieht nie die ganze Reihe. Er holt sich zwei Zahlen aus dem Speicher und vergleicht sie.',
        zh: '它从来看不到整排数，只能从存储器里取出两个数来比较。',
        en: 'It never sees the whole row. It fetches two numbers from memory and compares them.'
      }
    },
    {
      claim: { de: '„Ein schnellerer Computer macht den Algorithmus egal.“', zh: '“计算机够快，用什么算法都无所谓。”', en: '"A faster computer makes the algorithm irrelevant."' },
      fix: {
        de: 'Zehnmal so schnell hilft Bubblesort nur für etwa dreimal so viele Zahlen.',
        zh: '快十倍，冒泡排序也只能多处理大约三倍的数。',
        en: 'Ten times as fast helps bubble sort with only about three times as many numbers.'
      }
    },
    {
      claim: { de: '„Nach einem Durchgang ist alles sortiert.“', zh: '“走一遍就全部排好了。”', en: '"After one pass everything is sorted."' },
      fix: {
        de: 'Sicher ist nur die größte Zahl an ihrem Platz. Die nächste folgt im nächsten Durchgang.',
        zh: '只有最大的数一定到位，下一个要等下一遍。',
        en: 'Only the largest number is certain to be in its place. The next one follows in the next pass.'
      }
    }
  ],
  life: {
    de: '**Probier es mit Karten.** Nimm acht Spielkarten und sortiere sie einmal nach jedem Verfahren. Lass jemanden die Vergleiche zählen.\n\n**Kartenspieler.** Viele nehmen Karte für Karte auf und stecken sie gleich an die richtige Stelle. Auch das ist ein Algorithmus: **Insertionsort**.\n\n**Bücherei.** Weil die Bücher geordnet stehen, findest du eines unter Tausenden in einer Minute.\n\n**Warteschlangen.** In der Notaufnahme sortiert man nicht nach Ankunft, sondern nach Dringlichkeit. Welche Reihenfolge gerecht ist, entscheiden Menschen, nicht der Algorithmus.',
    zh: '**用扑克牌试试。** 拿八张牌，用两种方法各排一次，请别人数比较次数。\n\n**打牌的人。** 很多人一张一张地拿牌，马上插到正确的位置。这也是一种算法：**插入排序**。\n\n**图书馆。** 因为书是按顺序摆的，你一分钟就能在几千本里找到一本。\n\n**排队。** 急诊室不是按到达先后，而是按紧急程度排序。哪种顺序公平，由人决定，而不是算法。',
    en: '**Try it with cards.** Take eight playing cards and sort them once by each method. Have someone count the comparisons.\n\n**Card players.** Many pick up card after card and put each straight into the right place. That is an algorithm too: **insertion sort**.\n\n**Library.** Because the books stand in order, you find one among thousands in a minute.\n\n**Queues.** In an emergency department people are not sorted by arrival but by urgency. Which order is fair is decided by humans, not by the algorithm.'
  },
  quiz: [
    {
      q: { de: 'Wie viele Vergleiche braucht Bubblesort für 10 Zahlen?', zh: '冒泡排序处理 10 个数需要多少次比较？', en: 'How many comparisons does bubble sort need for 10 numbers?' },
      options: [{ de: '45', zh: '45', en: '45' }, { de: '100', zh: '100', en: '100' }, { de: '20', zh: '20', en: '20' }],
      answer: 0,
      explain: { de: '10 · 9 : 2 = 45', zh: '10 · 9 : 2 = 45', en: '10 · 9 : 2 = 45' }
    },
    {
      q: {
        de: 'Mergesort beginnt mit 32 einzelnen Zahlen. Wie viele Runden braucht er?',
        zh: '归并排序从 32 个单独的数开始，需要多少轮？',
        en: 'Merge sort starts with 32 single numbers. How many rounds does it need?'
      },
      options: [{ de: '32', zh: '32', en: '32' }, { de: '16', zh: '16', en: '16' }, { de: '5', zh: '5', en: '5' }],
      answer: 2,
      explain: { de: 'Die Stapel wachsen: 2, 4, 8, 16, 32. Das sind fünf Runden.', zh: '每堆大小依次是 2、4、8、16、32，一共五轮。', en: 'The piles grow: 2, 4, 8, 16, 32. That is five rounds.' }
    },
    {
      q: {
        de: 'Du rätst eine Zahl von 1 bis 100 und erfährst jedes Mal „größer“, „kleiner“ oder „richtig“. Womit fängst du am besten an?',
        zh: '猜 1 到 100 之间的数，每次会告诉你“大了”“小了”或“对了”。最好从哪个数开始？',
        en: 'You guess a number from 1 to 100 and are told "larger", "smaller" or "right" each time. What is the best number to start with?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '50', zh: '50', en: '50' }, { de: '99', zh: '99', en: '99' }],
      answer: 1,
      explain: { de: 'So fällt mit jeder Antwort ungefähr die Hälfte weg.', zh: '这样每个回答大约能排除一半。', en: 'This way about half drops out with every answer.' }
    }
  ],
  ledger: [
    { v: 2016, calc: () => 64 * 63 / 2, note: '' },
    { v: 523776, calc: () => 1024 * 1023 / 2, note: '' },
    { v: 9217, calc: () => 1024 * 10 - 1023, note: '' },
    { v: 435, calc: () => 30 * 29 / 2, note: '' },
    { v: 119, calc: () => { let s = 0; for (let i = 1; i <= 30; i++) s += Math.ceil(Math.log2(i)); return s; }, note: 'worst case of merge sort, balanced split' },
    { v: 476, calc: () => 119 * 4, note: '' },
    { v: 45, calc: () => 10 * 9 / 2, note: '' }
  ]
});
