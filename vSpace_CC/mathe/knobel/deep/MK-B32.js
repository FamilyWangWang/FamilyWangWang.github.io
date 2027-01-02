/* MK-B32 · Wissen: Schiebepuzzle und Fehlstände: gerade bleibt gerade */
Lab.deep({
  id: 'MK-B32',
  lead: {
    de: 'Um 1880 wollten viele Menschen ein Schiebepuzzle lösen, das nicht lösbar ist. Eine einzige kleine Zahl verrät, warum alle scheitern mussten.',
    zh: '1880 年前后，许多人想解开一个无解的滑块拼图。只要一个小小的数，就能说明为什么谁都注定失败。',
    en: 'Around 1880 many people wanted to solve a sliding puzzle that cannot be solved. One small number reveals why everybody had to fail.'
  },
  seen: {
    de: '<table><tr><th>Zug auf dem Brett mit 3 × 3 Feldern</th><th>übersprungene Steine</th><th>Änderung der Fehlstände</th></tr><tr><td>zur Seite</td><td>0</td><td>0</td></tr><tr><td>senkrecht, beide kleiner oder beide größer</td><td>2</td><td>+2 oder −2</td></tr><tr><td>senkrecht, einer kleiner, einer größer</td><td>2</td><td>0</td></tr></table>',
    zh: '<table><tr><th>3 × 3 拼图上的一步</th><th>跳过的方块</th><th>逆序数的变化</th></tr><tr><td>横移</td><td>0</td><td>0</td></tr><tr><td>竖移，两个都更小或都更大</td><td>2</td><td>+2 或 −2</td></tr><tr><td>竖移，一个更小，一个更大</td><td>2</td><td>0</td></tr></table>',
    en: '<table><tr><th>move on the board with 3 × 3 fields</th><th>tiles jumped over</th><th>change of the disorder</th></tr><tr><td>sideways</td><td>0</td><td>0</td></tr><tr><td>up or down, both smaller or both larger</td><td>2</td><td>+2 or −2</td></tr><tr><td>up or down, one smaller, one larger</td><td>2</td><td>0</td></tr></table>'
  },
  why: {
    de: '**Warum liest man die Steine in einer Reihe?** Ein Brett ist unübersichtlich. In einer Reihe lässt sich Unordnung zählen: Ein Fehlstand ist ein Paar, bei dem die größere Zahl vorn steht. Am Ziel gibt es keinen. Die Lücke wird beim Lesen übersprungen, denn sie ist kein Stein. Darum zählt ein Zug zur Seite nicht.\n\n**Warum ändert sich senkrecht immer etwas Gerades?** Rutscht ein Stein eine Zeile nach unten, so überspringt er in der Reihe genau die zwei Steine, die dazwischen stehen. Alle anderen Paare bleiben, wie sie waren. Bei jedem der zwei Paare dreht sich die Reihenfolge um. Ein Fehlstand verschwindet oder einer entsteht, also −1 oder +1. Die Summe aus zwei solchen Zahlen ist −2, 0 oder +2.\n\n**Warum folgt daraus etwas für alle Zugfolgen?** Jeder einzelne Zug ändert die Fehlstände um eine gerade Zahl. Dann tun das auch tausend Züge. „Gerade“ oder „ungerade“ ist eine **Invariante**, sie gehört zur Stellung und nicht zum Weg.\n\n**Musterlösung: nur zwei Steine vertauscht.** „Auf dem Brett mit 3 · 3 Feldern sind in der Zielstellung nur 7 und 8 vertauscht. Zeige, dass man das Ziel nicht erreicht. In der Reihe 1, 2, 3, 4, 5, 6, 8, 7 gibt es genau einen Fehlstand, das Paar 8, 7. Ein Zug zur Seite ändert die Reihe nicht. Ein senkrechter Zug ändert die Fehlstände um −2, 0 oder 2. Also bleibt ihre Zahl immer ungerade. Das Ziel hat 0 Fehlstände. 0 ist gerade, also ist es unerreichbar.“\n\n**Sind alle geraden Stellungen lösbar?** Ja. Man beweist es mit einem Verfahren: erst die obere Zeile richtig legen, dann die linke Spalte, dann den Rest drehen. Genau die Hälfte aller Stellungen ist gerade. Bei 9 Feldern sind das 181 440 von 362 880.\n\nWilliam Johnson und William Story veröffentlichten die beiden Hälften des Beweises 1879, für das Brett mit 15 Steinen.',
    zh: '**为什么把方块读成一行？** 棋盘看起来很乱。排成一行，就能数出混乱的程度：大数排在前面的一对叫一个逆序。目标状态没有逆序。读的时候跳过空位，因为它不是方块。所以横移不起作用。\n\n**为什么竖移的变化总是偶数？** 一个方块向下滑一行时，在这一行数里恰好跳过中间的两个方块。其他各对保持不变。这两对的先后都反过来：要么少一个逆序，要么多一个，即 −1 或 +1。两个这样的数相加，是 −2、0 或 +2。\n\n**为什么由此能推出所有走法的结论？** 每一步都使逆序数改变一个偶数，那么一千步也是如此。“偶”或“奇”是一个**不变量**，它属于局面，而不属于走法。\n\n**标准解答：只有两块对调。** “在 3 × 3 格的拼图上，目标状态中只有 7 和 8 对调。证明无法到达目标。序列 1、2、3、4、5、6、8、7 恰好有一个逆序，即 8、7。横移不改变序列。竖移使逆序数改变 −2、0 或 2。所以它始终是奇数。目标有 0 个逆序，0 是偶数，所以到不了。”\n\n**偶的局面都能解开吗？** 能。用一套方法来证明：先摆好最上面一行，再摆好左边一列，最后转动其余的。所有局面中恰好一半是偶的。9 格时是 362 880 个中的 181 440 个。\n\n威廉·约翰逊和威廉·斯托里在 1879 年分别发表了证明的两半，针对的是 15 块的拼图。',
    en: '**Why are the tiles read in one line?** A board is confusing. In a line disorder can be counted: a disorder is a pair in which the larger number comes first. At the goal there is none. The gap is skipped in reading, because it is not a tile. That is why a move sideways does not count.\n\n**Why is the change up or down always even?** If a tile slides down by one row, it jumps in the line over exactly the two tiles in between. All other pairs stay as they were. For each of the two pairs the order is reversed. One disorder disappears or one arises, so −1 or +1. The sum of two such numbers is −2, 0 or +2.\n\n**Why does something follow from this for all sequences of moves?** Every single move changes the disorder by an even number. Then a thousand moves do so too. “Even” or “odd” is an **invariant**; it belongs to the position and not to the way.\n\n**Model solution: only two tiles swapped.** “On the board with 3 · 3 fields only 7 and 8 are swapped in the goal position. Show that the goal cannot be reached. In the line 1, 2, 3, 4, 5, 6, 8, 7 there is exactly one disorder, the pair 8, 7. A move sideways does not change the line. A move up or down changes the disorder by −2, 0 or 2. So its number always stays odd. The goal has 0 disorders. 0 is even, so it cannot be reached.”\n\n**Can all even positions be solved?** Yes. It is proved with a procedure: first lay the top row correctly, then the left column, then turn the rest. Exactly half of all positions are even. With 9 fields these are 181,440 out of 362,880.\n\nWilliam Johnson and William Story published the two halves of the proof in 1879, for the board with 15 tiles.'
  },
  formula: {
    intro: {
      de: 'Auf dem Brett mit 3 Spalten gilt für jeden Zug, mit F als Zahl der Fehlstände:',
      zh: '在 3 列的拼图上，设 F 为逆序数，每一步都满足：',
      en: 'On the board with 3 columns this holds for every move, with F as the number of disorders:'
    },
    eq: { de: 'F nachher − F vorher ∈ {−2, 0, 2}', zh: '之后的 F − 之前的 F ∈ {−2, 0, 2}', en: 'F after − F before ∈ {−2, 0, 2}' },
    read: { de: 'Gerade bleibt gerade, ungerade bleibt ungerade.', zh: '偶的还是偶的，奇的还是奇的。', en: 'Even stays even, odd stays odd.' },
    symbols: [['F', { de: 'Zahl der Fehlstände in der gelesenen Reihe', zh: '读成一行后的逆序数', en: 'number of disorders in the line that is read' }]],
    example: {
      de: '3, 1, 2, 4, 5, 8, 7, 6: F = 2 + 3 = 5, also nie lösbar.',
      zh: '3、1、2、4、5、8、7、6：F = 2 + 3 = 5，所以永远解不开。',
      en: '3, 1, 2, 4, 5, 8, 7, 6: F = 2 + 3 = 5, so never solvable.'
    },
    deeper: {
      de: 'Auf dem Brett mit 4 Spalten überspringt ein senkrechter Zug **drei** Steine, dort wechselt gerade und ungerade jedes Mal. Dafür ändert sich auch die Zeile der Lücke um eins. Die Summe aus Fehlständen und Zeilennummer der Lücke behält dann ihre Parität.',
      zh: '在 4 列的拼图上，竖移跳过**三个**方块，奇偶性每次都变。同时空位所在的行也变一行。这时，逆序数加上空位行号之和的奇偶性保持不变。',
      en: 'On the board with 4 columns a move up or down jumps over **three** tiles, and even and odd change every time. But the row of the gap changes by one as well. The sum of the disorder and the row number of the gap then keeps its parity.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man hat nur nicht lange genug probiert.“', zh: '“只是试得不够久。”', en: '“People have just not tried long enough.”' },
      fix: {
        de: 'Bei ungeraden Fehlständen hilft auch eine Million Züge nicht. Das ist bewiesen und keine Erfahrung.',
        zh: '逆序数是奇数时，走一百万步也没用。这是证明过的，而不是经验。',
        en: 'With an odd disorder even a million moves do not help. That is proved, it is not experience.'
      }
    },
    {
      claim: { de: '„Weniger Fehlstände heißt näher am Ziel.“', zh: '“逆序越少离目标越近。”', en: '“Fewer disorders means closer to the goal.”' },
      fix: {
        de: 'Die Zahl kann unterwegs steigen. Sicher ist nur, dass gerade und ungerade bleiben.',
        zh: '途中逆序数可能上升。能肯定的只是奇偶性不变。',
        en: 'The number can rise on the way. Only even and odd are certain to stay.'
      }
    },
    {
      claim: {
        de: '„Gerade Fehlstände, also ist die Lösbarkeit durch die Invariante bewiesen.“',
        zh: '“逆序数是偶数，所以不变量证明了能解开。”',
        en: '“An even disorder, so the invariant proves that it can be solved.”'
      },
      fix: {
        de: 'Die Invariante verbietet nur. Dass es geht, zeigt erst ein Verfahren.',
        zh: '不变量只能说明不行。能行要靠一套方法来证明。',
        en: 'The invariant only forbids. That it works is shown only by a procedure.'
      }
    }
  ],
  life: {
    de: '**Ein Preis ohne Gefahr:** Der Rätselerfinder Sam Loyd versprach viel Geld für die Lösung, bei der nur 14 und 15 vertauscht sind. Er musste nie zahlen. Das Puzzle selbst stammt wohl nicht von ihm, sondern von dem Postmeister Noyes Chapman.\n\n**Beim Zauberwürfel:** Auch dort gibt es solche Invarianten. Baut man ihn auseinander und beliebig wieder zusammen, ist er meist nicht mehr lösbar.\n\n**Aufgabe zum Weiterdenken:** Acht Kinder stehen in einer Reihe. Bei jedem Schritt tauschen zwei **benachbarte** Kinder die Plätze. Kann nach genau 15 Schritten wieder die Anfangsreihe entstehen?',
    zh: '**没有风险的奖金：** 谜题作家萨姆·劳埃德悬赏重金，征求只有 14 和 15 对调的那一局的解法。他从来不用付钱。这个拼图大概也不是他发明的，而是邮政局长诺伊斯·查普曼。\n\n**魔方：** 那里也有这样的不变量。把它拆开再随意装回去，多半就解不开了。\n\n**思考题：** 八个孩子排成一行。每一步，两个**相邻的**孩子交换位置。恰好 15 步之后，能回到最初的顺序吗？',
    en: '**A prize without risk:** the puzzle maker Sam Loyd promised a lot of money for the solution in which only 14 and 15 are swapped. He never had to pay. The puzzle itself is probably not his but the postmaster Noyes Chapman’s.\n\n**With the magic cube:** there are such invariants there too. If you take it apart and put it together again at random, it can usually no longer be solved.\n\n**A problem to think about:** eight children stand in a row. At every step two **neighbouring** children swap places. Can the original row arise again after exactly 15 steps?'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Fehlstände hat die Reihe 8, 1, 2, 3, 4, 5, 6, 7?',
        zh: '序列 8、1、2、3、4、5、6、7 有几个逆序？',
        en: 'How many disorders does the line 8, 1, 2, 3, 4, 5, 6, 7 have?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '1', zh: '1', en: '1' }, { de: '8', zh: '8', en: '8' }],
      answer: 0,
      explain: { de: 'Die 8 steht vor allen sieben kleineren.', zh: '8 排在七个更小的数前面。', en: 'The 8 comes before all seven smaller ones.' }
    },
    {
      q: {
        de: 'Ist diese Stellung auf dem Brett mit 3 · 3 Feldern lösbar: 8, 1, 2, 3, 4, 5, 6, 7, Lücke?',
        zh: '3 × 3 格的拼图上，局面 8、1、2、3、4、5、6、7、空位能解开吗？',
        en: 'Can this position on the board with 3 · 3 fields be solved: 8, 1, 2, 3, 4, 5, 6, 7, gap?'
      },
      options: [{ de: 'ja', zh: '能', en: 'yes' }, { de: 'nein', zh: '不能', en: 'no' }, { de: 'Das hängt vom Geschick ab.', zh: '取决于技巧。', en: 'That depends on skill.' }],
      answer: 1,
      explain: { de: '7 Fehlstände sind ungerade.', zh: '7 个逆序，是奇数。', en: '7 disorders are odd.' }
    },
    {
      q: { de: 'Was ist eine Invariante?', zh: '什么是不变量？', en: 'What is an invariant?' },
      options: [
        { de: 'der kürzeste Lösungsweg', zh: '最短的解法', en: 'the shortest solution' },
        { de: 'eine Größe, die immer kleiner wird', zh: '不断变小的量', en: 'a quantity that always gets smaller' },
        { de: 'etwas, das bei jedem erlaubten Zug gleich bleibt', zh: '在每个允许的步骤中都保持不变的东西', en: 'something that stays the same in every allowed move' }
      ],
      answer: 2,
      explain: { de: 'Hier ist es „gerade oder ungerade“.', zh: '这里就是“奇或偶”。', en: 'Here it is “even or odd”.' }
    }
  ],
  ledger: [
    { v: 362880, calc: () => 9 * 8 * 7 * 6 * 5 * 4 * 3 * 2, note: '' },
    { v: 181440, calc: () => 362880 / 2, note: '' },
    { v: 5, calc: () => 2 + 3, note: '' },
    { v: 7, calc: () => 8 - 1, note: '' }
  ]
});
