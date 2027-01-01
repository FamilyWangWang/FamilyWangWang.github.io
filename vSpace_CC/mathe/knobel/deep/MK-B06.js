/* MK-B06 · Wissen: Nachmachen als Strategie */
Lab.deep({
  id: 'MK-B06',
  lead: {
    de: 'Wer das Spielfeld einmal symmetrisch gemacht hat, muss nicht mehr nachdenken. Er antwortet auf jeden Zug mit dessen Spiegelbild und gewinnt.',
    zh: '一旦把局面变得对称，就不用再动脑筋了。对方走什么，就走它的镜像，这样就能赢。',
    en: 'Whoever has once made the playing field symmetric no longer has to think. They answer every move with its mirror image and win.'
  },
  seen: {
    de: '<table><tr><th>Spiel</th><th>erster Zug</th><th>danach</th></tr><tr><td>Stapel 7 und 4</td><td>3 vom größeren</td><td>dasselbe auf dem anderen Stapel</td></tr><tr><td>Reihe mit 8 Plätzen</td><td>Plätze 4 und 5</td><td>Spiegelbild auf der anderen Seite</td></tr><tr><td>runder Tisch</td><td>genau in die Mitte</td><td>genau gegenüber</td></tr></table>',
    zh: '<table><tr><th>游戏</th><th>第一步</th><th>以后</th></tr><tr><td>两摞 7 和 4</td><td>从多的拿 3 枚</td><td>在另一摞上照做</td></tr><tr><td>一排 8 格</td><td>第 4 和 5 格</td><td>另一边的镜像位置</td></tr><tr><td>圆桌</td><td>正中心</td><td>正对面</td></tr></table>',
    en: '<table><tr><th>game</th><th>first move</th><th>after that</th></tr><tr><td>stacks of 7 and 4</td><td>3 from the larger one</td><td>the same on the other stack</td></tr><tr><td>row of 8 places</td><td>places 4 and 5</td><td>mirror image on the other side</td></tr><tr><td>round table</td><td>exactly in the middle</td><td>exactly opposite</td></tr></table>'
  },
  why: {
    de: '**Warum gewinnt man durch Nachmachen?** Nach jedem deiner Züge ist die Lage symmetrisch. Findet der andere noch einen Zug, gibt es das Gegenstück auch noch. Du hast also immer eine Antwort. Weil das Spiel irgendwann endet, trifft es den anderen: Er ist der Erste, der nicht mehr ziehen kann.\n\n**Was muss man dafür prüfen?** Drei Dinge. Erstens: Gibt es einen ersten Zug, der Symmetrie herstellt, oder ist sie schon da? Zweitens: Ist das Spiegelbild eines erlaubten Zuges immer erlaubt? Drittens: Kann ein Zug seinem eigenen Spiegelbild **im Weg** stehen? An der dritten Frage scheitern viele Lösungen.\n\n**Wie ist das bei der Reihe?** Zwei Plätze, die zueinander symmetrisch liegen, sind 1 und 8, 2 und 7, 3 und 6, 4 und 5. Nur ein Stein auf 4 und 5 ist sein eigenes Spiegelbild. Genau den legst du selbst zuerst. Jeder andere Stein liegt ganz links oder ganz rechts der Mitte und stört sein Gegenstück nicht.\n\n**Und bei 9 Plätzen und Zweiersteinen?** Dann gibt es einen einzelnen Platz in der Mitte und keinen symmetrischen ersten Zug. Auch der zweite Spieler kann nicht einfach spiegeln: Ein Stein auf 5 und 6 hätte das Spiegelbild 4 und 5, und Platz 5 ist schon belegt. Hier braucht man andere Mittel.\n\n**Warum muss beim Tisch die Mitte zuerst weg?** Jeder Punkt des runden Tisches hat einen Gegenpunkt auf der anderen Seite. Nur die Mitte ist ihr eigener Gegenpunkt. Liegt dort eine Münze, sind alle übrigen Münzen mindestens einen Durchmesser von der Mitte entfernt. Eine Münze und ihr Gegenstück können sich dann nicht überdecken.\n\n**Wann spiegelt der Zweite?** Wenn die Lage schon am Anfang symmetrisch ist. Bei zwei Stapeln mit je 5 Münzen gewinnt der Zweite, denn jeder Zug des Ersten zerstört die Gleichheit, und der Zweite stellt sie wieder her.\n\n**Musterlösung zum runden Tisch.** „Der erste Spieler gewinnt. Er legt die erste Münze in die Mitte und danach jede Münze punktsymmetrisch zur letzten des Gegners. Vor jedem Zug des Gegners ist die Anordnung punktsymmetrisch. War dessen Platz frei, so auch der Gegenplatz, und wegen der Münze in der Mitte überlappen sich beide nicht. Der erste Spieler kann also immer antworten. Da der Tisch endlich groß ist, endet das Spiel, und der Gegner findet als Erster keinen Platz.“',
    zh: '**为什么照着做就能赢？** 你每走一步，局面都是对称的。如果对方还能走，那么对应的一步也还在。所以你总有应对。游戏总会结束，于是先走不了的是对方。\n\n**需要检查什么？** 三件事。第一：有没有一步开局能造成对称，或者开始时就已经对称？第二：一步允许的棋，它的镜像是否总是允许？第三：一步棋会不会**妨碍**自己的镜像？许多解答就败在第三点上。\n\n**在一排格子里是怎样的？** 互相对称的格子是 1 和 8、2 和 7、3 和 6、4 和 5。只有盖住 4 和 5 的那块是自己的镜像，而你第一步就把它放下了。其他任何一块都完全在中线左边或右边，不会妨碍它的镜像。\n\n**如果是 9 格、每步盖两格呢？** 这时中间是单独一格，没有对称的开局。后走的人也不能简单照搬：盖住 5 和 6 的镜像是 4 和 5，而第 5 格已被占。这里需要别的办法。\n\n**圆桌上为什么要先占中心？** 圆桌上每个点在对面都有一个对称点，只有中心的对称点是它自己。如果中心放了一枚，其余硬币离中心至少一个直径远，一枚硬币和它的对面就不会重叠。\n\n**什么时候由后走的人来对称？** 当局面一开始就对称时。两摞各 5 枚，后走的人赢：先走的人每一步都破坏相等，后走的人再恢复它。\n\n**圆桌游戏的标准解答。** “先走的人赢。他把第一枚放在中心，以后每枚都放在对方上一枚的中心对称位置。对方每次走之前，局面都是中心对称的。如果对方的位置是空的，对称的位置也是空的；而且由于中心已有硬币，两枚不会重叠。所以先走的人总能应对。桌子大小有限，游戏必会结束，先找不到位置的是对方。”',
    en: '**Why do you win by copying?** After each of your moves the position is symmetric. If the other one still finds a move, its counterpart still exists too. So you always have an answer. Because the game ends at some point, it hits the other one: they are the first who cannot move.\n\n**What do you have to check for this?** Three things. First: is there a first move that creates symmetry, or is it there already? Second: is the mirror image of an allowed move always allowed? Third: can a move be **in the way** of its own mirror image? Many solutions fail on the third question.\n\n**How is it with the row?** Places that lie symmetrically to each other are 1 and 8, 2 and 7, 3 and 6, 4 and 5. Only a piece on 4 and 5 is its own mirror image. Exactly this one you lay first yourself. Every other piece lies completely to the left or to the right of the middle and does not disturb its counterpart.\n\n**And with 9 places and pieces of two?** Then there is a single place in the middle and no symmetric first move. Nor can the second player simply mirror: a piece on 5 and 6 would have the mirror image 4 and 5, and place 5 is already taken. Here other means are needed.\n\n**Why does the middle of the table have to go first?** Every point of the round table has an opposite point on the other side. Only the middle is its own opposite point. If a coin lies there, all other coins are at least one diameter away from the middle. A coin and its counterpart can then not overlap.\n\n**When does the second player mirror?** When the position is symmetric from the start. With two stacks of 5 coins each the second player wins, because every move of the first destroys the equality, and the second restores it.\n\n**Model solution for the round table.** “The first player wins. They put the first coin in the middle and after that every coin point-symmetrically to the opponent’s last one. Before every move of the opponent the arrangement is point-symmetric. If the opponent’s place was free, so was the opposite place, and because of the coin in the middle the two do not overlap. So the first player can always answer. As the table is finite, the game ends, and the opponent is the first to find no place.”'
  },
  formula: {
    intro: { de: 'Zwei Stapel mit a und b Münzen, die letzte gewinnt:', zh: '两摞硬币 a 和 b，拿最后一枚者赢：', en: 'Two stacks with a and b coins, the last one wins:' },
    eq: { de: 'Verlustplatz: a = b', zh: '必败位置：a = b', en: 'losing position: a = b' },
    read: {
      de: 'Sind die Stapel gleich hoch, verliert, wer am Zug ist. Sonst nimmt man den Unterschied weg.',
      zh: '两摞一样高时，轮到谁走谁输。否则就拿走相差的部分。',
      en: 'If the stacks are equally high, whoever is on the move loses. Otherwise you take away the difference.'
    },
    symbols: [['a, b', { de: 'Münzen auf den Stapeln', zh: '两摞的硬币数', en: 'coins on the stacks' }]],
    example: { de: '9 und 6: Nimm 9 − 6 = 3 vom größeren Stapel.', zh: '9 和 6：从多的一摞拿 9 − 6 = 3 枚。', en: '9 and 6: take 9 − 6 = 3 from the larger stack.' },
    deeper: {
      de: 'Mit drei oder mehr Stapeln heißt das Spiel Nim. Auch dafür gibt es eine vollständige Strategie. Man schreibt die Höhen als Summen verschiedener Zweierpotenzen und sorgt dafür, dass jede Zweierpotenz gerade oft vorkommt. Zum Beispiel ist 1, 2, 3 ein Verlustplatz, denn 3 = 2 + 1: Die 1 und die 2 kommen je zweimal vor.',
      zh: '有三摞或更多时，这个游戏叫尼姆（Nim），也有完整的策略：把每摞的数目写成不同的 2 的幂之和，使每个 2 的幂都出现偶数次。例如 1、2、3 是必败位置，因为 3 = 2 + 1：1 和 2 各出现两次。',
      en: 'With three or more stacks the game is called Nim. There is a complete strategy for it too. You write the heights as sums of different powers of two and make sure that every power of two occurs an even number of times. For example 1, 2, 3 is a losing position, because 3 = 2 + 1: the 1 and the 2 each occur twice.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Spiegeln klappt bei jedem symmetrischen Spielfeld.“', zh: '“只要场地对称，就能用镜像策略。”', en: '“Mirroring works on every symmetric playing field.”' },
      fix: {
        de: 'Nur wenn kein Zug sein eigenes Spiegelbild blockiert. Sonst nimmt dir der andere genau diesen Zug.',
        zh: '只有当没有一步会挡住自己的镜像时才行。否则对方就走那一步。',
        en: 'Only if no move blocks its own mirror image. Otherwise the other one makes exactly that move.'
      }
    },
    {
      claim: { de: '„Man muss berechnen, wie viele Münzen auf den Tisch passen.“', zh: '“必须算出桌上能放多少枚硬币。”', en: '“You have to work out how many coins fit on the table.”' },
      fix: {
        de: 'Die Strategie kommt ohne diese Zahl aus. Das macht sie so stark.',
        zh: '策略根本不需要这个数，这正是它的厉害之处。',
        en: 'The strategy does without this number. That is what makes it so strong.'
      }
    },
    {
      claim: { de: '„Bei gleichen Stapeln sollte ich anfangen.“', zh: '“两摞相等时我应该先走。”', en: '“With equal stacks I should begin.”' },
      fix: { de: 'Im Gegenteil: Überlass dem anderen den ersten Zug.', zh: '恰恰相反：把第一步让给对方。', en: 'On the contrary: leave the first move to the other one.' }
    }
  ],
  life: {
    de: '**Gerecht teilen:** Zwei Personen teilen einen Kuchen. Eine schneidet, die andere wählt. Wer schneidet, stellt freiwillig Gleichheit her.\n\n**Brücken und Flugzeuge:** Sie werden oft symmetrisch gebaut. Man berechnet die eine Hälfte und kennt damit die andere.\n\n**Zum Ausprobieren:** Spielt das Münzspiel auf einem Teller mit gleich großen Münzen. Beginne selbst in der Mitte. Spielt danach auf einem rechteckigen Brett. Klappt die Strategie auch dort?\n\n**Aufgabe zum Weiterdenken:** Eine Tafel Schokolade hat 6 · 4 Stücke. Abwechselnd bricht jeder ein vorhandenes Teil entlang einer Rille in zwei. Wer nicht mehr brechen kann, verliert. Wer gewinnt? (Vorsicht: Hier braucht man gar keine Strategie. Zähle die Teile.)',
    zh: '**公平分配：** 两个人分一块蛋糕，一人切，另一人先选。切的人会自愿切得一样大。\n\n**桥梁和飞机：** 它们常常做成对称的。算好一半，另一半也就知道了。\n\n**动手试试：** 用同样大的硬币在盘子上玩放硬币游戏。你先走，放在中心。然后换成长方形的板。策略还管用吗？\n\n**思考题：** 一块巧克力有 6 × 4 小块。两人轮流把现有的某一块沿凹槽掰成两块。掰不了的人输。谁赢？（注意：这里根本不需要策略，数一数块数。）',
    en: '**Sharing fairly:** two people share a cake. One cuts, the other chooses. Whoever cuts creates equality voluntarily.\n\n**Bridges and aeroplanes:** they are often built symmetrically. You calculate one half and then know the other.\n\n**Try it out:** play the coin game on a plate with coins of equal size. Begin yourself in the middle. Then play on a rectangular board. Does the strategy work there too?\n\n**A problem to think about:** a bar of chocolate has 6 · 4 pieces. In turn each breaks one of the existing parts along a groove into two. Whoever cannot break any more loses. Who wins? (Careful: here you need no strategy at all. Count the parts.)'
  },
  quiz: [
    {
      q: {
        de: 'Drei Stapel: 5, 5 und 3. Man nimmt beliebig viele von einem Stapel, die letzte Münze gewinnt. Welcher erste Zug ist gut?',
        zh: '三摞：5、5、3。从一摞拿任意多枚，拿最后一枚者赢。哪一步开局好？',
        en: 'Three stacks: 5, 5 and 3. You take any number from one stack, the last coin wins. Which first move is good?'
      },
      options: [
        { de: 'einen 5er-Stapel wegnehmen', zh: '拿光一摞 5 枚的', en: 'take away one stack of 5' },
        { de: 'den 3er-Stapel ganz wegnehmen', zh: '把 3 枚的那摞全拿走', en: 'take away the whole stack of 3' },
        { de: 'von jedem Stapel eine', zh: '每摞各拿一枚', en: 'one from each stack' }
      ],
      answer: 1,
      explain: { de: 'Dann bleiben zwei gleiche Stapel, und du spiegelst.', zh: '剩下两摞相等的，你就可以照做了。', en: 'Then two equal stacks remain, and you mirror.' }
    },
    {
      q: {
        de: 'Das Münzspiel wird auf einem **rechteckigen** Tisch gespielt. Wer kann gewinnen?',
        zh: '放硬币游戏改在**长方形**桌子上玩。谁能赢？',
        en: 'The coin game is played on a **rectangular** table. Who can win?'
      },
      options: [
        { de: 'wieder der Erste, das Rechteck ist auch punktsymmetrisch', zh: '还是先走的人，长方形也是中心对称的', en: 'the first again, a rectangle is point-symmetric too' },
        { de: 'der Zweite, weil der Tisch Ecken hat', zh: '后走的人，因为桌子有角', en: 'the second, because the table has corners' },
        { de: 'Das hängt vom Glück ab.', zh: '看运气。', en: 'It depends on luck.' }
      ],
      answer: 0,
      explain: {
        de: 'Wichtig ist nur ein Mittelpunkt, zu dem alles symmetrisch liegt.',
        zh: '重要的只是有一个中心，使一切都关于它对称。',
        en: 'All that matters is a centre to which everything lies symmetrically.'
      }
    },
    {
      q: { de: 'Warum endet jedes dieser Spiele sicher?', zh: '为什么这些游戏都一定会结束？', en: 'Why does each of these games certainly end?' },
      options: [
        { de: 'weil man müde wird', zh: '因为会累', en: 'because people get tired' },
        { de: 'weil die Züge immer kleiner werden', zh: '因为每步越来越小', en: 'because the moves get smaller and smaller' },
        { de: 'weil mit jedem Zug Münzen oder freie Plätze verbraucht werden', zh: '因为每一步都用掉硬币或空位', en: 'because every move uses up coins or free places' }
      ],
      answer: 2,
      explain: {
        de: 'Ein endlicher Vorrat ist irgendwann aufgebraucht. Das gehört in die Lösung.',
        zh: '有限的储备总会用完。这一点要写进解答。',
        en: 'A finite supply is used up at some point. That belongs in the solution.'
      }
    }
  ],
  ledger: [{ v: 3, calc: () => 7 - 4, note: '' }, { v: 3, calc: () => 9 - 6, note: '' }, { v: 23, calc: () => 6 * 4 - 1, note: '' }]
});
