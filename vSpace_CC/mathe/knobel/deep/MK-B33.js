/* MK-B33 · Wissen: Weniger Gleichungen als Unbekannte: warum es trotzdem klappt */
Lab.deep({
  id: 'MK-B33',
  lead: {
    de: 'Drei Unbekannte und nur zwei Gleichungen: Das sieht nach zu wenig aus. Doch Tiere und Figuren gibt es nur ganz und nicht negativ. Diese stille Bedingung macht aus unendlich vielen Möglichkeiten eine Handvoll.',
    zh: '三个未知数，却只有两个方程，看起来条件不够。但是动物和雕像只能是整数，也不能是负数。这个没有明说的条件，把无穷多种可能变成了寥寥几种。',
    en: 'Three unknowns and only two equations: that looks like too little. But animals and figures only come whole and not negative. This silent condition turns infinitely many possibilities into a handful.'
  },
  seen: {
    de: '<table><tr><th>Hühner</th><th>Schafe</th><th>Käfer</th><th>Köpfe</th><th>Beine</th></tr><tr><td>2</td><td>8</td><td>0</td><td>10</td><td>4 + 32 + 0 = 36</td></tr><tr><td>3</td><td>6</td><td>1</td><td>10</td><td>6 + 24 + 6 = 36</td></tr><tr><td>4</td><td>4</td><td>2</td><td>10</td><td>8 + 16 + 12 = 36</td></tr><tr><td>5</td><td>2</td><td>3</td><td>10</td><td>10 + 8 + 18 = 36</td></tr><tr><td>6</td><td>0</td><td>4</td><td>10</td><td>12 + 0 + 24 = 36</td></tr></table>',
    zh: '<table><tr><th>鸡</th><th>羊</th><th>甲虫</th><th>头</th><th>腿</th></tr><tr><td>2</td><td>8</td><td>0</td><td>10</td><td>4 + 32 + 0 = 36</td></tr><tr><td>3</td><td>6</td><td>1</td><td>10</td><td>6 + 24 + 6 = 36</td></tr><tr><td>4</td><td>4</td><td>2</td><td>10</td><td>8 + 16 + 12 = 36</td></tr><tr><td>5</td><td>2</td><td>3</td><td>10</td><td>10 + 8 + 18 = 36</td></tr><tr><td>6</td><td>0</td><td>4</td><td>10</td><td>12 + 0 + 24 = 36</td></tr></table>',
    en: '<table><tr><th>hens</th><th>sheep</th><th>beetles</th><th>heads</th><th>legs</th></tr><tr><td>2</td><td>8</td><td>0</td><td>10</td><td>4 + 32 + 0 = 36</td></tr><tr><td>3</td><td>6</td><td>1</td><td>10</td><td>6 + 24 + 6 = 36</td></tr><tr><td>4</td><td>4</td><td>2</td><td>10</td><td>8 + 16 + 12 = 36</td></tr><tr><td>5</td><td>2</td><td>3</td><td>10</td><td>10 + 8 + 18 = 36</td></tr><tr><td>6</td><td>0</td><td>4</td><td>10</td><td>12 + 0 + 24 = 36</td></tr></table>'
  },
  why: {
    de: '**Warum zieht man die Köpfe zweimal ab?** Jedes Tier hat mindestens 2 Beine. Nimmt man sie allen weg, verschwinden die Hühner aus der Rechnung, denn sie haben dann 0 Beine übrig. Aus 2h + 4s + 6k = 36 und h + s + k = 10 wird 2s + 4k = 16, kurz s + 2k = 8. Statt drei Unbekannter stehen dort nur noch zwei.\n\n**Warum sind es nur wenige Lösungen?** Aus s + 2k = 8 folgt, dass k höchstens 4 ist, denn s darf nicht negativ werden. k hat also nur die Werte 0, 1, 2, 3 und 4. Zu jedem gehört genau ein s und ein h. Mehr als diese fünf Zeilen kann es nicht geben, und die Tabelle ist damit ein vollständiger Beweis.\n\n**Warum ändern sich die Zeilen so regelmäßig?** Von Zeile zu Zeile verschwinden zwei Schafe, dafür kommen ein Huhn und ein Käfer. Köpfe: 2 weg, 2 dazu. Beine: 8 weg, 2 + 6 = 8 dazu. Hat man eine Lösung gefunden, erhält man durch diesen Tausch alle anderen.\n\n**Warum wählt man zuerst die Unbekannte mit der größten Zahl?** Bei 5 €, 2 € und 1 € begrenzt das Geld die teuren Figuren am stärksten. Aus 4x + y = 18 folgt sofort, dass x höchstens 4 ist. Hätte man mit den kleinen Figuren begonnen, müsste man viel mehr Fälle prüfen.\n\n**Warum hilft oft die Teilbarkeit?** In 3x + 7y = 20 kann y nur 0, 1 oder 2 sein. Übrig bleiben 20, 13 und 6 für 3x. Nur 6 ist durch 3 teilbar. Ein Blick auf den Rest spart das Ausprobieren von x.\n\n**Musterlösung: Eintritt.** „Karten kosten 7 € für Erwachsene und 4 € für Kinder. Eine Gruppe zahlt 50 €. Wie viele Personen sind es? Es sei 7e + 4k = 50. Weil 4k und 50 gerade sind, ist auch 7e gerade, also ist e gerade. Außerdem ist e höchstens 7. Für e = 0 bleibt 50, für e = 2 bleibt 36, für e = 4 bleibt 22, für e = 6 bleibt 8. Nur 36 und 8 sind durch 4 teilbar. Also sind es 2 Erwachsene und 9 Kinder oder 6 Erwachsene und 2 Kinder, das heißt 11 oder 8 Personen.“\n\nZur vollen Punktzahl gehört die Begründung, warum kein weiterer Fall übrig ist, und die Antwort auf die gestellte Frage. Gefragt war nach Personen, nicht nach e und k.',
    zh: '**为什么要减去头数的两倍？** 每只动物至少有 2 条腿。把这两条都去掉，鸡就从计算里消失了，因为它们剩 0 条。由 2h + 4s + 6k = 36 和 h + s + k = 10 得到 2s + 4k = 16，即 s + 2k = 8。三个未知数变成了两个。\n\n**为什么只有几个解？** 由 s + 2k = 8 可知 k 最多是 4，因为 s 不能是负数。所以 k 只能是 0、1、2、3、4。每个 k 恰好对应一个 s 和一个 h。不可能比这五行更多，因此这张表就是完整的证明。\n\n**为什么各行的变化这样有规律？** 从一行到下一行，少两只羊，多一只鸡和一只甲虫。头：少 2，多 2。腿：少 8，多 2 + 6 = 8。只要找到一个解，用这种交换就能得到所有其他的解。\n\n**为什么先选系数最大的未知数？** 价格是 5、2、1 欧元时，钱对贵的雕像限制最强。由 4x + y = 18 马上知道 x 最多是 4。如果从小雕像开始，要检查的情况就多得多。\n\n**为什么整除性常常有用？** 在 3x + 7y = 20 中，y 只能是 0、1、2。留给 3x 的是 20、13、6。只有 6 能被 3 整除。看一眼余数，就不用逐个试 x 了。\n\n**标准解答：门票。** “成人票 7 欧元，儿童票 4 欧元。一组人付了 50 欧元。一共几人？设 7e + 4k = 50。因为 4k 和 50 都是偶数，7e 也是偶数，所以 e 是偶数。并且 e 最多是 7。e = 0 时剩 50，e = 2 时剩 36，e = 4 时剩 22，e = 6 时剩 8。只有 36 和 8 能被 4 整除。所以是 2 个成人和 9 个儿童，或者 6 个成人和 2 个儿童，即 11 人或 8 人。”\n\n要得满分，还必须说明为什么没有其他情况，并且回答题目所问。题目问的是人数，不是 e 和 k。',
    en: '**Why do we subtract the heads twice?** Every animal has at least 2 legs. If you take these away from all of them, the hens vanish from the calculation, because they have 0 legs left. From 2h + 4s + 6k = 36 and h + s + k = 10 we get 2s + 4k = 16, in short s + 2k = 8. Instead of three unknowns there are only two.\n\n**Why are there only a few solutions?** From s + 2k = 8 it follows that k is at most 4, because s must not be negative. So k only has the values 0, 1, 2, 3 and 4. Exactly one s and one h belong to each. There cannot be more than these five rows, and so the table is a complete proof.\n\n**Why do the rows change so regularly?** From row to row two sheep disappear, and one hen and one beetle come instead. Heads: 2 gone, 2 added. Legs: 8 gone, 2 + 6 = 8 added. Once you have found one solution, this swap gives you all the others.\n\n**Why choose the unknown with the largest number first?** With 5 €, 2 € and 1 € the money limits the expensive figures most strongly. From 4x + y = 18 it follows at once that x is at most 4. If you had started with the small figures, you would have to check many more cases.\n\n**Why does divisibility often help?** In 3x + 7y = 20, y can only be 0, 1 or 2. This leaves 20, 13 and 6 for 3x. Only 6 is divisible by 3. One look at the remainder saves trying out x.\n\n**Model solution: tickets.** “Tickets cost 7 € for adults and 4 € for children. A group pays 50 €. How many people are there? Let 7e + 4k = 50. Because 4k and 50 are even, 7e is even too, so e is even. Besides, e is at most 7. For e = 0, 50 is left, for e = 2, 36 is left, for e = 4, 22 is left, for e = 6, 8 is left. Only 36 and 8 are divisible by 4. So there are 2 adults and 9 children or 6 adults and 2 children, which means 11 or 8 people.”\n\nFull marks need the reason why no further case is left, and the answer to the question that was asked. It asked for people, not for e and k.'
  },
  formula: {
    intro: {
      de: 'Für h Hühner, s Schafe und k Käfer mit K Köpfen und B Beinen gilt:',
      zh: '设有 h 只鸡、s 只羊、k 只甲虫，头数为 K，腿数为 B：',
      en: 'For h hens, s sheep and k beetles with K heads and B legs:'
    },
    eq: 'B − 2 · K = 2 · s + 4 · k',
    read: {
      de: 'Was über zwei Beine je Kopf hinausgeht, verteilt sich auf Schafe und Käfer.',
      zh: '超出每头两条腿的部分，由羊和甲虫分担。',
      en: 'What goes beyond two legs per head is shared by sheep and beetles.'
    },
    symbols: [
      ['K, B', { de: 'Zahl der Köpfe und der Beine', zh: '头数和腿数', en: 'number of heads and of legs' }],
      [
        'h, s, k',
        { de: 'Zahl der Hühner, Schafe und Käfer, ganz und nicht negativ', zh: '鸡、羊、甲虫的只数，是非负整数', en: 'number of hens, sheep and beetles, whole and not negative' }
      ]
    ],
    example: { de: '36 − 2 · 10 = 16, also s + 2k = 8.', zh: '36 − 2 × 10 = 16，所以 s + 2k = 8。', en: '36 − 2 · 10 = 16, so s + 2k = 8.' }
  },
  mistakes: [
    {
      claim: { de: '„Eine Lösung gefunden, also fertig.“', zh: '“找到一个解，就做完了。”', en: '“Found one solution, so I am done.”' },
      fix: {
        de: 'Gefragt sind meist alle Lösungen. Erst die Begründung, dass keine weitere existiert, macht die Antwort vollständig.',
        zh: '题目通常要求全部的解。只有说明没有别的解，答案才完整。',
        en: 'Usually all solutions are wanted. Only the reason why no other exists makes the answer complete.'
      }
    },
    {
      claim: {
        de: '„Zwei Gleichungen mit drei Unbekannten haben immer unendlich viele Lösungen.“',
        zh: '“两个方程三个未知数，总有无穷多个解。”',
        en: '“Two equations with three unknowns always have infinitely many solutions.”'
      },
      fix: {
        de: 'Das gilt für beliebige Zahlen. Bei ganzen Zahlen ab 0 und begrenzter Summe sind es endlich viele, manchmal gar keine.',
        zh: '对任意实数是这样。对和有限的非负整数，只有有限多个，有时一个也没有。',
        en: 'That holds for arbitrary numbers. For whole numbers from 0 on with a limited sum there are finitely many, sometimes none at all.'
      }
    },
    {
      claim: {
        de: '„Null Käfer ist auch eine Lösung“, obwohl die Aufgabe jede Art verlangt.',
        zh: '题目要求每种都有，却写“0 只甲虫也是解”。',
        en: '“Zero beetles is also a solution”, although the problem asks for every kind.'
      },
      fix: {
        de: 'Lies genau nach, ob 0 erlaubt ist, und schreibe es in die Lösung.',
        zh: '仔细看题目是否允许 0，并写进解答里。',
        en: 'Read carefully whether 0 is allowed, and write it into the solution.'
      }
    }
  ],
  life: {
    de: '**Kasse:** Wer einen Betrag mit wenigen Sorten von Münzen legen will, löst dieselbe Art von Gleichung.\n\n**Chemie:** Beim Ausgleichen einer Reaktionsgleichung sucht man ganze Zahlen, sodass von jeder Atomsorte links und rechts gleich viele stehen.\n\n**Geschichte:** Solche Gleichungen heißen nach dem griechischen Mathematiker Diophant diophantische Gleichungen.\n\n**Aufgabe zum Weiterdenken:** Ein Zug hat Wagen mit 40, 60 und 90 Plätzen, von jeder Sorte mindestens einen. Zusammen sind es 8 Wagen mit 500 Plätzen. Wie viele Wagen jeder Sorte können es sein? Ziehe zuerst 40 Plätze je Wagen ab.',
    zh: '**收银台：** 想用少数几种硬币凑出一个金额，解的就是这类方程。\n\n**化学：** 配平化学方程式时，要找一些整数，使每种原子左右两边一样多。\n\n**历史：** 这类方程以古希腊数学家丢番图命名，叫丢番图方程。\n\n**思考题：** 一列火车有 40 座、60 座和 90 座的车厢，每种至少一节。一共 8 节，500 个座位。各种车厢可能有几节？先从每节里减去 40 个座位。',
    en: '**At the till:** anyone who wants to pay an amount with a few kinds of coins solves the same type of equation.\n\n**Chemistry:** when balancing a reaction equation you look for whole numbers so that there are equally many atoms of every kind on both sides.\n\n**History:** such equations are called Diophantine equations after the Greek mathematician Diophantus.\n\n**A problem to think about:** a train has carriages with 40, 60 and 90 seats, at least one of each kind. Together there are 8 carriages with 500 seats. How many carriages of each kind can there be? First subtract 40 seats per carriage.'
  },
  quiz: [
    {
      q: {
        de: 'Aus x + y + z = 9 und x + 3y + 5z = 21 zieht man die erste Gleichung ab. Was bleibt?',
        zh: '从 x + 3y + 5z = 21 中减去 x + y + z = 9，剩下什么？',
        en: 'From x + y + z = 9 and x + 3y + 5z = 21 you subtract the first equation. What remains?'
      },
      options: [
        { de: '2y + 4z = 12', zh: '2y + 4z = 12', en: '2y + 4z = 12' },
        { de: '3y + 5z = 12', zh: '3y + 5z = 12', en: '3y + 5z = 12' },
        { de: '2y + 4z = 30', zh: '2y + 4z = 30', en: '2y + 4z = 30' }
      ],
      answer: 0,
      explain: { de: '21 − 9 = 12, und x fällt weg. Halbiert: y + 2z = 6.', zh: '21 − 9 = 12，x 消去了。除以 2：y + 2z = 6。', en: '21 − 9 = 12, and x drops out. Halved: y + 2z = 6.' }
    },
    {
      q: {
        de: 'Wie viele Lösungen in ganzen Zahlen ab 0 hat y + 2z = 6?',
        zh: 'y + 2z = 6 有几个非负整数解？',
        en: 'How many solutions in whole numbers from 0 on does y + 2z = 6 have?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }],
      answer: 2,
      explain: { de: 'z kann 0, 1, 2 oder 3 sein, und y ist dann festgelegt.', zh: 'z 可以是 0、1、2、3，y 随之确定。', en: 'z can be 0, 1, 2 or 3, and y is then fixed.' }
    },
    {
      q: {
        de: '5a + 10b = 48 mit ganzen Zahlen: Was erkennt man sofort?',
        zh: '5a + 10b = 48，a、b 是整数：马上能看出什么？',
        en: '5a + 10b = 48 with whole numbers: what do you see at once?'
      },
      options: [
        { de: 'Es gibt genau eine Lösung.', zh: '恰好一个解。', en: 'There is exactly one solution.' },
        { de: 'Es gibt keine Lösung, denn 48 ist nicht durch 5 teilbar.', zh: '没有解，因为 48 不能被 5 整除。', en: 'There is no solution, because 48 is not divisible by 5.' },
        { de: 'a muss gerade sein.', zh: 'a 一定是偶数。', en: 'a must be even.' }
      ],
      answer: 1,
      explain: { de: 'Die linke Seite ist immer durch 5 teilbar.', zh: '左边总能被 5 整除。', en: 'The left side is always divisible by 5.' }
    }
  ],
  ledger: [
    { v: 36, calc: () => 2 * 4 + 4 * 4 + 6 * 2, note: '' },
    { v: 16, calc: () => 36 - 20, note: '' },
    { v: 32, calc: () => 8 * 4, note: '' },
    { v: 24, calc: () => 6 * 4, note: '' },
    { v: 18, calc: () => 30 - 12, note: '' },
    { v: 20, calc: () => 2 * 7 + 3 * 2, note: '' },
    { v: 13, calc: () => 20 - 7, note: '' },
    { v: 50, calc: () => 7 * 2 + 4 * 9, note: '' },
    { v: 22, calc: () => 50 - 28, note: '' },
    { v: 21, calc: () => 12 + 9, note: '' },
    { v: 30, calc: () => 21 + 9, note: '' },
    { v: 48, calc: () => 50 - 2, note: '' }
  ]
});
