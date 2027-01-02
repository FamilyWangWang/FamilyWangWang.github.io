/* MK-B23 · Wissen: Turniere: Ketten und Könige */
Lab.deep({
  id: 'MK-B23',
  lead: {
    de: 'Ein Turnier kann so verworren sein, dass es keinen klaren Sieger gibt. Trotzdem findet man in jedem eine Kette und einen König. Beides lässt sich mit einer guten Idee beweisen.',
    zh: '循环赛的结果可以乱得分不出谁最强。尽管如此，每场比赛里都有一条链和一个王者。两件事都能用一个好想法证明。',
    en: 'A tournament can be so tangled that there is no clear winner. Still you find a chain and a king in each. Both can be proved with one good idea.'
  },
  seen: {
    de: '<table><tr><th>Turnier 1</th><th>schlägt</th><th>Siege</th><th>König?</th></tr><tr><td>A</td><td>C, D</td><td>2</td><td>ja</td></tr><tr><td>B</td><td>A, C, E</td><td>3</td><td>ja</td></tr><tr><td>C</td><td>D</td><td>1</td><td>nein</td></tr><tr><td>D</td><td>B, E</td><td>2</td><td>ja</td></tr><tr><td>E</td><td>A, C</td><td>2</td><td>nein</td></tr></table>',
    zh: '<table><tr><th>第 1 场</th><th>战胜</th><th>胜场</th><th>王者？</th></tr><tr><td>A</td><td>C、D</td><td>2</td><td>是</td></tr><tr><td>B</td><td>A、C、E</td><td>3</td><td>是</td></tr><tr><td>C</td><td>D</td><td>1</td><td>否</td></tr><tr><td>D</td><td>B、E</td><td>2</td><td>是</td></tr><tr><td>E</td><td>A、C</td><td>2</td><td>否</td></tr></table>',
    en: '<table><tr><th>tournament 1</th><th>beats</th><th>wins</th><th>king?</th></tr><tr><td>A</td><td>C, D</td><td>2</td><td>yes</td></tr><tr><td>B</td><td>A, C, E</td><td>3</td><td>yes</td></tr><tr><td>C</td><td>D</td><td>1</td><td>no</td></tr><tr><td>D</td><td>B, E</td><td>2</td><td>yes</td></tr><tr><td>E</td><td>A, C</td><td>2</td><td>no</td></tr></table>'
  },
  why: {
    de: '**Warum ist die Rangliste nach Siegen oft unklar?** Siege sind nicht *übertragbar*: Aus „A schlägt C“ und „C schlägt D“ folgt nicht, dass A auch D schlägt. Es gibt Kreise wie bei Schere, Stein, Papier. Darum fragt man nach schwächeren Dingen, die **immer** existieren.\n\n**Warum gibt es immer eine Kette?** Wir bauen sie Team für Team. Ein einzelnes Team ist schon eine Kette. Nun steht eine Kette da, und ein neues Team N kommt dazu. Wir gehen die Kette von vorn durch und suchen das erste Team Y, das N geschlagen hat.\n\n**Warum passt N genau vor Y?** Steht vor Y ein Team X, dann hat N gegen X verloren, sonst hätten wir schon bei X angehalten. Also gilt X schlägt N und N schlägt Y. Steht Y ganz vorn, kommt N an den Anfang. Hat N gegen alle verloren, dann auch gegen das letzte Team, und N passt ans Ende. Jeder Fall ist erledigt.\n\n**Warum gilt das für beliebig viele Teams?** Aus einer Kette mit 5 Teams wird eine mit 6, daraus eine mit 7 und so weiter. Dieser Schluss heißt *vollständige Induktion*. Man braucht dafür einen Anfang und einen Schritt, der immer klappt.\n\n**Warum ist das Team mit den meisten Siegen ein König?** Sei X so ein Team mit s Siegen. Angenommen, X erreicht Y weder direkt noch über ein anderes Team. Dann hat Y gegen X gewonnen. Außerdem hat kein Team, das X geschlagen hat, gegen Y gewonnen, also hat Y sie alle geschlagen. Y hätte mindestens s + 1 Siege. Das widerspricht der Wahl von X.\n\n**Musterlösung: zwei Könige sind nicht genug?** „Kann es in einem Turnier genau **zwei** Könige geben? Nein. Hat ein Team alle geschlagen, ist es der einzige König. Andernfalls wurde jedes Team mindestens einmal geschlagen. Sei X ein König. Unter den Teams, die X geschlagen haben, betrachten wir nur die Spiele untereinander. Dort gibt es wieder einen König Z. Z erreicht alle Teams dieser Gruppe in höchstens zwei Schritten, X direkt und die von X geschlagenen Teams über X. Also ist Z ein König des ganzen Turniers, und Z hat X geschlagen. Zu jedem König gibt es also einen König, der ihn geschlagen hat. Bei genau zwei Königen müsste jeder den anderen geschlagen haben. Das ist unmöglich.“\n\nEs gibt also entweder genau einen König oder mindestens drei.',
    zh: '**为什么按胜场排名常常说不清？** 胜负没有*传递性*：由“A 胜 C”和“C 胜 D”不能推出 A 胜 D。会出现像石头剪刀布那样的循环。所以人们去问那些较弱、但**一定**存在的东西。\n\n**为什么总有一条链？** 我们一队一队地搭。一支队伍本身就是一条链。现在已有一条链，新来一支队伍 N。从前往后看，找第一支被 N 战胜的队伍 Y。\n\n**为什么 N 正好排在 Y 前面？** 如果 Y 前面有队伍 X，那么 N 输给了 X，否则我们在 X 处就停下了。所以 X 胜 N，N 胜 Y。如果 Y 在最前面，N 就排到开头。如果 N 输给了所有队，也就输给了最后一队，N 就排到最后。所有情形都解决了。\n\n**为什么对任意多支队伍都成立？** 从 5 队的链得到 6 队的，再得到 7 队的，依此类推。这种推理叫做*数学归纳法*。需要一个起点，和一个永远可行的步骤。\n\n**为什么胜场最多的队是王者？** 设 X 是这样的队，有 s 场胜利。假设 X 既不能直接到达 Y，也不能经过另一队到达。那么 Y 战胜了 X。而且被 X 战胜的队没有一支战胜 Y，所以 Y 战胜了它们全部。Y 至少有 s + 1 场胜利，这与 X 的取法矛盾。\n\n**标准解答：会恰好有两个王者吗？** “一场循环赛中能恰好有**两个**王者吗？不能。如果某队战胜了所有队，它就是唯一的王者。否则每队都至少输过一次。设 X 是王者。在战胜过 X 的队伍中，只看它们之间的比赛，那里也有一个王者 Z。Z 最多两步到达这一组的所有队，直接到达 X，并经过 X 到达被 X 战胜的队。所以 Z 是整场比赛的王者，而且 Z 战胜了 X。也就是说，每个王者都有一个战胜它的王者。如果恰好有两个，它们就得互相战胜，这不可能。”\n\n所以王者要么恰好一个，要么至少三个。',
    en: '**Why is the ranking by wins often unclear?** Wins are not *transitive*: from “A beats C” and “C beats D” it does not follow that A also beats D. There are circles as in rock, paper, scissors. So you ask for weaker things that **always** exist.\n\n**Why is there always a chain?** We build it team by team. A single team is already a chain. Now a chain stands there and a new team N is added. We go through the chain from the front and look for the first team Y that N has beaten.\n\n**Why does N fit exactly before Y?** If a team X stands before Y, then N has lost against X, otherwise we would have stopped at X already. So X beats N and N beats Y. If Y is at the very front, N goes to the beginning. If N has lost against all, then against the last team too, and N fits at the end. Every case is settled.\n\n**Why does this hold for any number of teams?** A chain with 5 teams becomes one with 6, that becomes one with 7 and so on. This conclusion is called *mathematical induction*. You need a beginning and a step that always works.\n\n**Why is the team with the most wins a king?** Let X be such a team with s wins. Suppose X reaches Y neither directly nor over another team. Then Y has won against X. Moreover, no team that X has beaten has won against Y, so Y has beaten them all. Y would have at least s + 1 wins. That contradicts the choice of X.\n\n**Model solution: can there be exactly two kings?** “Can there be exactly **two** kings in a tournament? No. If one team has beaten everybody, it is the only king. Otherwise every team has been beaten at least once. Let X be a king. Among the teams that have beaten X we look only at the matches between them. There is a king Z there again. Z reaches all teams of this group in at most two steps, X directly and the teams beaten by X over X. So Z is a king of the whole tournament, and Z has beaten X. So for every king there is a king that has beaten it. With exactly two kings each would have to have beaten the other. That is impossible.”\n\nSo there is either exactly one king or at least three.'
  },
  formula: {
    intro: { de: 'Die Siege aller Teams zusammen:', zh: '所有队伍的胜场总数：', en: 'The wins of all teams together:' },
    eq: { de: 'S = n · (n − 1) : 2', zh: 'S = n × (n − 1) ÷ 2', en: 'S = n · (n − 1) : 2' },
    read: {
      de: 'Jedes Spiel liefert genau einen Sieg. Darum gibt es so viele Siege wie Spiele.',
      zh: '每场比赛恰好产生一次胜利，所以胜场数等于比赛场数。',
      en: 'Every match gives exactly one win. So there are as many wins as matches.'
    },
    symbols: [['S', { de: 'Siege aller Teams zusammen', zh: '所有队伍的胜场总数', en: 'wins of all teams together' }], ['n', { de: 'Zahl der Teams', zh: '队伍数', en: 'number of teams' }]],
    example: {
      de: '5 Teams: 5 · 4 : 2 = 10, und 2 + 3 + 1 + 2 + 2 = 10.',
      zh: '5 支队伍：5 × 4 ÷ 2 = 10，而 2 + 3 + 1 + 2 + 2 = 10。',
      en: '5 teams: 5 · 4 : 2 = 10, and 2 + 3 + 1 + 2 + 2 = 10.'
    },
    deeper: {
      de: 'Der Durchschnitt liegt bei (n − 1) : 2 Siegen. Mindestens ein Team erreicht ihn oder übertrifft ihn. Die Zahl der Ketten in einem Turnier ist immer **ungerade**, das bewies der Ungar László Rédei 1934. Im ersten Turnier der Lektion sind es 11, im zweiten 3.',
      zh: '平均每队有 (n − 1) ÷ 2 场胜利，至少有一队达到或超过它。一场循环赛中链的条数总是**奇数**，匈牙利数学家雷代伊（László Rédei）在 1934 年证明了这一点。课中第一场有 11 条，第二场有 3 条。',
      en: 'The average is (n − 1) : 2 wins. At least one team reaches or exceeds it. The number of chains in a tournament is always **odd**, as the Hungarian László Rédei proved in 1934. In the first tournament of the lesson there are 11, in the second 3.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Kette ist die Rangliste.“', zh: '“链就是排名。”', en: '“The chain is the ranking.”' },
      fix: {
        de: 'In der Kette B → E → A → C → D hat D gewonnen, als es gegen B spielte. Nur Nachbarn zählen.',
        zh: '在链 B → E → A → C → D 中，D 其实战胜了 B。只有相邻的才算数。',
        en: 'In the chain B → E → A → C → D, D has in fact beaten B. Only neighbours count.'
      }
    },
    {
      claim: { de: '„König ist, wer die meisten Siege hat, und nur der.“', zh: '“王者就是胜场最多的，只有它。”', en: '“The king is the team with the most wins, and only that.”' },
      fix: {
        de: 'Das Team mit den meisten Siegen ist sicher König. Andere können es auch sein.',
        zh: '胜场最多的一定是王者，但别的队也可能是。',
        en: 'The team with the most wins certainly is a king. Others can be too.'
      }
    },
    {
      claim: { de: '„Ich füge das neue Team irgendwo ein, wo es gewonnen hat.“', zh: '“新队只要插到它赢过的队前面就行。”', en: '“I insert the new team anywhere before a team it has beaten.”' },
      fix: {
        de: 'Auch der Vorgänger muss stimmen. Das klappt sicher beim **ersten** geschlagenen Team.',
        zh: '前一支队伍也得对。选**第一支**被它战胜的队才保证可行。',
        en: 'The team before must fit as well. That certainly works at the **first** beaten team.'
      }
    }
  ],
  life: {
    de: '**Ranglisten im Sport:** Im Schach und im Tennis berechnet man Wertungszahlen statt einfacher Siege. Ein Sieg gegen einen starken Gegner zählt mehr. Auch die Idee des Königs belohnt Siege über Sieger.\n\n**Umfragen:** Stimmt man paarweise ab, kann A gegen B gewinnen, B gegen C und C gegen A. Die Reihenfolge der Abstimmungen entscheidet dann mit.\n\n**Zum Ausprobieren:** Spielt zu fünft Schere, Stein, Papier, jeder einmal gegen jeden und bei Gleichstand noch einmal. Sucht danach eine Kette und alle Könige.\n\n**Aufgabe zum Weiterdenken:** Gibt es ein Turnier mit vier Teams, in dem **jedes** Team König ist? Und eines mit drei Teams? Zeichne oder beweise, dass es nicht geht.',
    zh: '**体育排名：** 国际象棋和网球用等级分，而不是简单地数胜场。战胜强手得分更多。“王者”的想法也奖励战胜了胜者的队伍。\n\n**投票：** 两两表决时，可能 A 胜 B，B 胜 C，而 C 又胜 A。这时表决的先后顺序也会影响结果。\n\n**动手试试：** 五个人玩石头剪刀布，每两人一局，打平就重来。然后找出一条链和所有王者。\n\n**思考题：** 有没有四支队伍的循环赛，使**每一队**都是王者？三支队伍呢？画出来，或者证明不可能。',
    en: '**Rankings in sport:** in chess and tennis rating numbers are calculated instead of simple wins. A win against a strong opponent counts more. The idea of the king also rewards wins over winners.\n\n**Votes:** if you vote in pairs, A can win against B, B against C and C against A. The order of the votes then helps to decide.\n\n**Try it out:** play rock, paper, scissors with five people, everybody once against everybody and again if it is a tie. Then look for a chain and all kings.\n\n**A problem to think about:** is there a tournament with four teams in which **every** team is a king? And one with three teams? Draw it or prove that it is impossible.'
  },
  quiz: [
    {
      q: {
        de: 'Sieben Teams spielen jeder gegen jeden. Warum hat mindestens ein Team drei oder mehr Siege?',
        zh: '七支队伍循环赛。为什么至少有一队胜三场或更多？',
        en: 'Seven teams play everybody against everybody. Why does at least one team have three or more wins?'
      },
      options: [
        { de: 'weil jedes Team drei Heimspiele hat', zh: '因为每队有三个主场', en: 'because every team has three home matches' },
        { de: 'weil 21 Siege auf 7 Teams im Schnitt 3 ergeben', zh: '因为 21 场胜利分给 7 队，平均 3 场', en: 'because 21 wins for 7 teams make 3 on average' },
        { de: 'weil der König drei Siege braucht', zh: '因为王者需要三胜', en: 'because the king needs three wins' }
      ],
      answer: 1,
      explain: {
        de: '7 · 6 : 2 = 21. Hätten alle höchstens 2, wären es höchstens 14.',
        zh: '7 × 6 ÷ 2 = 21。如果每队最多 2 胜，总数最多 14。',
        en: '7 · 6 : 2 = 21. If all had at most 2, there would be at most 14.'
      }
    },
    {
      q: {
        de: 'N hat gegen alle Teams der Kette P → Q → R verloren. Wohin kommt N?',
        zh: 'N 输给了链 P → Q → R 中的所有队。N 排在哪里？',
        en: 'N has lost against all teams of the chain P → Q → R. Where does N go?'
      },
      options: [
        { de: 'ganz nach vorn', zh: '最前面', en: 'to the very front' },
        { de: 'Es gibt dann keine Kette.', zh: '那就没有链了。', en: 'Then there is no chain.' },
        { de: 'ganz nach hinten', zh: '最后面', en: 'to the very end' }
      ],
      answer: 2,
      explain: { de: 'R hat N geschlagen, also passt N direkt hinter R.', zh: 'R 战胜了 N，所以 N 正好排在 R 后面。', en: 'R has beaten N, so N fits directly behind R.' }
    },
    {
      q: {
        de: 'Jemand behauptet, sein Turnier habe genau zwei Könige. Was folgt?',
        zh: '有人说他的循环赛恰好有两个王者。由此可知什么？',
        en: 'Somebody claims that their tournament has exactly two kings. What follows?'
      },
      options: [
        { de: 'Er hat sich verzählt.', zh: '他数错了。', en: 'They have miscounted.' },
        { de: 'Beide haben gleich viele Siege.', zh: '两者胜场一样多。', en: 'Both have equally many wins.' },
        { de: 'Es gab ein Unentschieden.', zh: '有一场平局。', en: 'There was a draw.' }
      ],
      answer: 0,
      explain: {
        de: 'Genau zwei sind unmöglich, wenn jeder gegen jeden ohne Unentschieden gespielt hat.',
        zh: '在没有平局的循环赛中，恰好两个是不可能的。',
        en: 'Exactly two are impossible if everybody has played everybody without draws.'
      }
    }
  ],
  ledger: [
    { v: 10, calc: () => 5 * 4 / 2, note: '' },
    { v: 21, calc: () => 7 * 6 / 2, note: '' },
    { v: 14, calc: () => 7 * 2, note: '' },
    { v: 3, calc: () => 21 / 7, note: '' }
  ]
});
