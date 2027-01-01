/* MK-B05 · Wissen: Gewinnplätze und Verlustplätze */
Lab.deep({
  id: 'MK-B05',
  lead: {
    de: 'Spiele ohne Zufall lassen sich vom Ende her aufrollen. Jede Stellung ist entweder ein Gewinnplatz oder ein Verlustplatz, und mit zwei einfachen Regeln findet man heraus, welcher.',
    zh: '没有运气成分的游戏可以从结局倒推。每个局面要么必胜，要么必败，用两条简单规则就能判断。',
    en: 'Games without chance can be rolled up from the end. Every position is either a winning or a losing one, and two simple rules tell you which.'
  },
  seen: {
    de: '<table><tr><th>Regel</th><th>Verlustplätze</th><th>bester Start</th></tr><tr><td>10 Hölzchen, 1 bis 3 nehmen</td><td>4, 8</td><td>2 nehmen</td></tr><tr><td>17 Hölzchen, 1 bis 4 nehmen</td><td>5, 10, 15</td><td>2 nehmen</td></tr></table>\n\nWer das letzte Hölzchen nahm, gewann. Auf einem Verlustplatz half kein Zug: Der Computer konnte immer antworten.',
    zh: '<table><tr><th>规则</th><th>必败位置</th><th>最佳开局</th></tr><tr><td>10 根，每次拿 1 到 3 根</td><td>4、8</td><td>拿 2 根</td></tr><tr><td>17 根，每次拿 1 到 4 根</td><td>5、10、15</td><td>拿 2 根</td></tr></table>\n\n拿到最后一根者赢。在必败位置上，怎么走都没用：电脑总能应对。',
    en: '<table><tr><th>rule</th><th>losing positions</th><th>best start</th></tr><tr><td>10 sticks, take 1 to 3</td><td>4, 8</td><td>take 2</td></tr><tr><td>17 sticks, take 1 to 4</td><td>5, 10, 15</td><td>take 2</td></tr></table>\n\nWhoever took the last stick won. On a losing position no move helped: the computer could always answer.'
  },
  why: {
    de: '**Welche zwei Regeln gelten?** Ein Platz ist ein **Gewinnplatz**, wenn mindestens ein Zug auf einen Verlustplatz führt. Ein Platz ist ein **Verlustplatz**, wenn jeder mögliche Zug auf einen Gewinnplatz führt. Betrachtet wird immer der Spieler, der gerade am Zug ist.\n\n**Womit fängt man an?** Mit dem Ende. Liegt kein Hölzchen mehr da, hat der andere das letzte genommen, und du hast verloren. 0 ist also ein Verlustplatz. Von 1, 2 und 3 kommt man in einem Zug zur 0: Gewinnplätze. Von 4 kommt man nur zu 3, 2 und 1: Verlustplatz. So füllt sich die Liste von unten nach oben, und jeder Eintrag braucht nur die vorigen.\n\n**Warum wiederholt sich das Muster?** Nach jedem Verlustplatz folgen genau drei Gewinnplätze, weil man höchstens drei Hölzchen nehmen darf. Dann kommt der nächste Verlustplatz. Daher der Schritt 3 + 1 = 4.\n\n**Warum kann man immer auf 4 ergänzen?** Der andere nimmt x, und x ist 1, 2 oder 3. Dann ist 4 − x ebenfalls 1, 2 oder 3, also erlaubt. Genau das macht die Strategie sicher. Bei höchstens 4 Hölzchen pro Zug ergänzt man auf 5.\n\n**Was nützt der Rest?** Teile die Zahl der Hölzchen durch 4. Bleibt ein Rest, nimm genau so viele. Bei 10 ist der Rest 2. Bleibt kein Rest, stehst du schlecht. Dann hilft nur, dass der andere die Strategie nicht kennt.\n\n**Gibt es bei jedem Spiel eine Gewinnstrategie?** Ja, wenn vier Dinge stimmen: zwei Spieler, kein Zufall, nichts ist verborgen, und das Spiel endet sicher mit Sieg oder Niederlage. Dann kann man im Prinzip jede Stellung einfärben. Bei großen Spielen ist das nur zu viel Arbeit. Ist auch ein Unentschieden möglich, gibt es drei statt zwei Farben.\n\n**Musterlösung für 10 Hölzchen.** „Der erste Spieler gewinnt. Er nimmt zuerst 2, es bleiben 8. Nimmt der zweite danach x Hölzchen (x = 1, 2 oder 3), nimmt der erste 4 − x. Nach jeder solchen Runde sind es 4 weniger: 8, 4, 0. Der erste Spieler macht also den letzten Zug.“ Zur vollständigen Lösung gehören: wer gewinnt, was er tut, und warum seine Antwort immer erlaubt ist.',
    zh: '**是哪两条规则？** 如果至少有一步能走到必败位置，这个位置就是**必胜位置**。如果每一步都只能走到必胜位置，这个位置就是**必败位置**。说的总是此刻轮到走的人。\n\n**从哪里开始？** 从结局开始。一根都不剩，说明最后一根是对方拿的，你输了，所以 0 是必败位置。从 1、2、3 一步就能到 0：必胜。从 4 只能到 3、2、1：必败。这样从小到大把表填下去，每一格只用到前面的结果。\n\n**规律为什么会重复？** 每个必败位置之后恰好有三个必胜位置，因为一次最多拿三根。然后又是一个必败位置。所以间隔是 3 + 1 = 4。\n\n**为什么总能凑成 4？** 对方拿 x 根，x 是 1、2 或 3。那么 4 − x 也是 1、2 或 3，是允许的。策略之所以可靠，就靠这一点。如果每次最多拿 4 根，就凑成 5。\n\n**余数有什么用？** 把火柴数除以 4。有余数，就正好拿这么多。10 的余数是 2。没有余数，你的处境就不妙，只能指望对方不懂策略。\n\n**每个游戏都有必胜策略吗？** 有，只要满足四点：两个玩家、没有运气、没有隐藏的信息、游戏一定以胜负结束。那么原则上每个局面都能标出颜色。大型游戏只是工作量太大。如果还可能平局，就要三种颜色而不是两种。\n\n**10 根火柴的标准解答。** “先走的人赢。他先拿 2 根，剩 8 根。后走的人拿 x 根（x = 1、2 或 3），先走的人就拿 4 − x 根。每轮之后少 4 根：8、4、0。所以最后一步由先走的人完成。”完整的解答要写出：谁赢、他怎么走、为什么他的应对总是允许的。',
    en: '**Which two rules hold?** A position is a **winning position** if at least one move leads to a losing position. A position is a **losing position** if every possible move leads to a winning position. What counts is always the player who is on the move.\n\n**Where do you begin?** At the end. If no stick is left, the other one has taken the last, and you have lost. So 0 is a losing position. From 1, 2 and 3 you get to 0 in one move: winning positions. From 4 you only get to 3, 2 and 1: a losing position. So the list fills from the bottom up, and each entry needs only the previous ones.\n\n**Why does the pattern repeat?** After each losing position there follow exactly three winning positions, because at most three sticks may be taken. Then comes the next losing position. Hence the step 3 + 1 = 4.\n\n**Why can you always make 4?** The other one takes x, and x is 1, 2 or 3. Then 4 − x is also 1, 2 or 3, so allowed. Exactly this makes the strategy safe. With at most 4 sticks per move you make 5.\n\n**What is the remainder good for?** Divide the number of sticks by 4. If there is a remainder, take exactly that many. With 10 the remainder is 2. If there is no remainder, you are in a bad position. Then it only helps if the other one does not know the strategy.\n\n**Does every game have a winning strategy?** Yes, if four things are right: two players, no chance, nothing is hidden, and the game certainly ends with a win or a loss. Then in principle every position can be coloured. With large games it is just too much work. If a draw is possible too, there are three colours instead of two.\n\n**Model solution for 10 sticks.** “The first player wins. They take 2 first, 8 are left. If the second player then takes x sticks (x = 1, 2 or 3), the first takes 4 − x. After each such round there are 4 fewer: 8, 4, 0. So the first player makes the last move.” A complete solution includes: who wins, what they do, and why their answer is always allowed.'
  },
  formula: {
    intro: { de: 'Erlaubt sind 1 bis g Hölzchen, das letzte gewinnt:', zh: '每次可拿 1 到 g 根，拿最后一根者赢：', en: '1 to g sticks are allowed, the last one wins:' },
    eq: { de: 'erster Zug = Rest von n beim Teilen durch g + 1', zh: '第一步 = n 除以 g + 1 的余数', en: 'first move = remainder of n on division by g + 1' },
    read: { de: 'Nimm so viele, dass ein Vielfaches von g + 1 übrig bleibt.', zh: '拿走若干根，使剩下的是 g + 1 的倍数。', en: 'Take so many that a multiple of g + 1 is left.' },
    symbols: [['n', { de: 'Hölzchen am Anfang', zh: '开始时的火柴数', en: 'sticks at the start' }], ['g', { de: 'größter erlaubter Zug', zh: '一次最多拿的根数', en: 'largest allowed move' }]],
    example: {
      de: 'n = 30, g = 6: Beim Teilen durch 7 bleibt Rest 2. Nimm 2, dann sind es 28 = 4 · 7.',
      zh: 'n = 30，g = 6：除以 7 余 2。拿 2 根，剩 28 = 4 × 7。',
      en: 'n = 30, g = 6: on division by 7 the remainder is 2. Take 2, then 28 = 4 · 7 are left.'
    },
    deeper: {
      de: 'Verliert dagegen, wer das letzte nehmen muss, verschiebt sich alles um eins: Verlustplätze sind dann 1, 5, 9, … (bei höchstens 3 pro Zug). Man lässt dem anderen also am Ende genau ein Hölzchen.',
      zh: '如果规则改成拿最后一根的人**输**，一切就错开一位：必败位置变成 1、5、9……（每次最多 3 根）。也就是最后正好给对方留一根。',
      en: 'If, in contrast, whoever has to take the last one loses, everything shifts by one: losing positions are then 1, 5, 9, … (with at most 3 per move). So at the end you leave the other one exactly one stick.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wer anfängt, gewinnt.“', zh: '“先走的人赢。”', en: '“Whoever begins wins.”' },
      fix: {
        de: 'Das gilt nur auf Gewinnplätzen. Bei 12 Hölzchen gewinnt der Zweite, wenn er richtig spielt.',
        zh: '只有在必胜位置上才对。12 根时，后走的人走对就赢。',
        en: 'That only holds on winning positions. With 12 sticks the second player wins with correct play.'
      }
    },
    {
      claim: { de: '„Ein Gewinnplatz bedeutet, dass jeder Zug gewinnt.“', zh: '“必胜位置就是随便怎么走都赢。”', en: '“A winning position means that every move wins.”' },
      fix: {
        de: 'Nur mindestens ein Zug ist gut. Bei 10 Hölzchen ist allein die 2 richtig.',
        zh: '只是至少有一步好棋。10 根时，只有拿 2 根才对。',
        en: 'Only at least one move is good. With 10 sticks only taking 2 is right.'
      }
    },
    {
      claim: { de: '„In der Lösung reicht ein gespieltes Beispiel.“', zh: '“解答里写一局例子就够了。”', en: '“One example game is enough in the solution.”' },
      fix: {
        de: 'Die Strategie muss gegen jede Antwort des anderen funktionieren. Darum rechnet man mit x.',
        zh: '策略必须能应付对方的任何走法，所以要用 x 来讨论。',
        en: 'The strategy must work against every answer of the other one. That is why you calculate with x.'
      }
    }
  ],
  life: {
    de: '**Rückwärts planen:** Wann muss ich aufstehen, um den Bus um 7:20 Uhr zu erreichen? Auch hier beginnt man am Ziel und rechnet zurück.\n\n**Schachcomputer:** Für Endspiele mit wenigen Figuren sind alle Stellungen vom Matt aus rückwärts berechnet und gespeichert. Dort spielt der Computer fehlerlos.\n\n**Zum Ausprobieren:** Spielt zu zweit „Wer zuerst 30 sagt“: Abwechselnd darf jeder zur letzten Zahl 1, 2, 3, 4 oder 5 addieren. Finde die Zahlen, auf denen du landen willst.\n\n**Aufgabe zum Weiterdenken:** 20 Hölzchen, erlaubt sind nur **1, 2 oder 4**. Das letzte gewinnt. Lege die Liste von 0 bis 10 an. Welches Muster haben die Verlustplätze?',
    zh: '**倒着计划：** 要赶 7:20 的公交车，我得几点起床？这也是从目标出发往回算。\n\n**国际象棋电脑：** 棋子很少的残局，所有局面都已从将死倒推算好并存起来。在那里电脑下得毫无差错。\n\n**动手试试：** 两人玩“谁先说 30”：轮流在上一个数上加 1、2、3、4 或 5。找出你想落在哪些数上。\n\n**思考题：** 20 根火柴，每次只能拿 **1、2 或 4** 根。拿最后一根者赢。列出 0 到 10 的表。必败位置有什么规律？',
    en: '**Planning backwards:** when do I have to get up to catch the bus at 7:20? Here too you begin at the goal and calculate back.\n\n**Chess computers:** for endgames with few pieces all positions have been calculated backwards from checkmate and stored. There the computer plays without mistakes.\n\n**Try it out:** play “who says 30 first” in pairs: in turn each may add 1, 2, 3, 4 or 5 to the last number. Find the numbers on which you want to land.\n\n**A problem to think about:** 20 sticks, only **1, 2 or 4** are allowed. The last one wins. Make the list from 0 to 10. Which pattern do the losing positions have?'
  },
  quiz: [
    {
      q: {
        de: 'Beim Spiel „Wer zuerst 30 sagt“ darf man 1 bis 5 addieren und beginnt bei 0. Welche Zahl sagst du als Erstes, wenn du anfangen musst?',
        zh: '“谁先说 30”的游戏从 0 开始，每次加 1 到 5。如果你必须先走，第一个说什么数能稳赢？',
        en: 'In “who says 30 first” you may add 1 to 5, starting from 0. Which number do you say first if you have to begin?'
      },
      options: [
        { de: 'Keine Zahl ist sicher, denn 30 ist durch 6 teilbar.', zh: '没有稳赢的数，因为 30 能被 6 整除。', en: 'No number is safe, because 30 is divisible by 6.' },
        { de: '5', zh: '5', en: '5' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0,
      explain: {
        de: 'Die Zielzahlen sind 6, 12, 18, 24, 30. Der Zweite kann sie alle treffen.',
        zh: '目标数是 6、12、18、24、30，后走的人全都能说到。',
        en: 'The target numbers are 6, 12, 18, 24, 30. The second player can hit them all.'
      }
    },
    {
      q: {
        de: 'Ein Platz, von dem aus man auf zwei Gewinnplätze und einen Verlustplatz ziehen kann, ist …',
        zh: '从某个位置可以走到两个必胜位置和一个必败位置，它是……',
        en: 'A position from which you can move to two winning positions and one losing position is …'
      },
      options: [
        { de: 'unentschieden', zh: '平局', en: 'a draw' },
        { de: 'ein Verlustplatz', zh: '必败位置', en: 'a losing position' },
        { de: 'ein Gewinnplatz', zh: '必胜位置', en: 'a winning position' }
      ],
      answer: 2,
      explain: { de: 'Ein einziger Zug auf einen Verlustplatz genügt.', zh: '只要有一步能到必败位置就够了。', en: 'A single move to a losing position is enough.' }
    },
    {
      q: {
        de: 'Es liegen 9 Hölzchen da, erlaubt sind 1 bis 3. Wer das letzte nehmen muss, **verliert**. Du bist am Zug. Wie steht es?',
        zh: '有 9 根，每次拿 1 到 3 根。必须拿最后一根的人**输**。轮到你走。形势如何？',
        en: 'There are 9 sticks, 1 to 3 are allowed. Whoever has to take the last one **loses**. It is your turn. How do things stand?'
      },
      options: [
        { de: 'Gewinnplatz: 1 nehmen', zh: '必胜：拿 1 根', en: 'winning position: take 1' },
        { de: 'Verlustplatz', zh: '必败位置', en: 'losing position' },
        { de: 'Gewinnplatz: 3 nehmen', zh: '必胜：拿 3 根', en: 'winning position: take 3' }
      ],
      answer: 1,
      explain: { de: 'Hier sind 1, 5 und 9 die Verlustplätze.', zh: '这时必败位置是 1、5、9。', en: 'Here 1, 5 and 9 are the losing positions.' }
    }
  ],
  ledger: [
    { v: 2, calc: () => 10 % 4, note: '' },
    { v: 2, calc: () => 17 % 5, note: '' },
    { v: 2, calc: () => 30 % 7, note: '' },
    { v: 28, calc: () => 4 * 7, note: '' },
    { v: 0, calc: () => 30 % 6, note: '' },
    { v: 0, calc: () => 12 % 4, note: '' }
  ]
});
