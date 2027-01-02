/* MK-B23 · Das Turnier: eine Kette findet sich immer / 循环赛：总能排成一条链 / The tournament: there is always a chain */
Lab.lesson({
  id: 'MK-B23',
  requires: [{ src: 'sims/turnier3d.js', module: true }],
  sim: () => Sims.turnier3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kette', z: 0 },
      text: {
        de: 'Fünf Teams, **jedes** spielt genau einmal gegen **jedes** andere, ohne Unentschieden. Ein Pfeil zeigt vom Sieger zum Verlierer.\n\nWir suchen eine **Kette**: eine Reihenfolge aller Teams, in der jedes das **nächste** geschlagen hat. Tippe die Teams nacheinander an.',
        zh: '五支队伍，**每两队**恰好比一场，没有平局。箭头从胜者指向败者。\n\n我们要找一条**链**：把所有队伍排成一列，每队都战胜了**后面那一队**。依次点击队伍。',
        en: 'Five teams, **everybody** plays exactly once against **everybody** else, without draws. An arrow points from the winner to the loser.\n\nWe are looking for a **chain**: an order of all teams in which each has beaten the **next** one. Tap the teams one after the other.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kette', z: 0, reset: true },
      text: {
        de: 'Baue eine Kette aus allen fünf Teams. Noch einmal auf das letzte Team tippen nimmt es wieder heraus.',
        zh: '排出一条包含五支队伍的链。再点一次最后那支队伍，就把它取回。',
        en: 'Build a chain of all five teams. Tapping the last team again takes it out.'
      },
      goal: s => s.seen.includes('kette:0'),
      done: {
        de: 'In diesem Turnier gibt es sogar **elf** verschiedene Ketten.\n\nDie Kette ist keine Rangliste: Ein Team weiter hinten darf ein Team weiter vorn geschlagen haben, nur nicht gleich das vorige.',
        zh: '这场比赛中甚至有**十一条**不同的链。\n\n链并不是排名：后面的队可以战胜过前面的队，只是不能战胜紧挨在前面的那一队。',
        en: 'In this tournament there are even **eleven** different chains.\n\nThe chain is not a ranking: a team further back may have beaten a team further in front, only not the one directly before it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kette', z: 1, hide: true, locked: ['tap', 'zufall', 'neu'] },
      text: {
        de: 'Ein anderes Turnier mit ganz anderen Ergebnissen. Gibt es **immer** eine solche Kette?',
        zh: '另一场比赛，结果完全不同。**总是**有这样的链吗？',
        en: 'Another tournament with quite different results. Is there **always** such a chain?'
      },
      options: [
        { de: 'ja, bei jedem Ergebnis', zh: '有，不管结果如何', en: 'yes, whatever the results' },
        { de: 'nur, wenn ein Team alles gewinnt', zh: '只有某队全胜时才有', en: 'only if one team wins everything' },
        { de: 'nur bei ungerader Teamzahl', zh: '只有队伍数是奇数时才有', en: 'only with an odd number of teams' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'einf', z: 1, m: 1, reset: true },
      text: {
        de: 'So findet man sie ohne Probieren: Füge die Teams **nacheinander** ein. Schiebe den Regler langsam bis 5 und lies die Begründung.',
        zh: '不用试就能找到：把队伍**一支一支**插进去。慢慢把滑块拖到 5，读一读理由。',
        en: 'This is how to find it without trying: put in the teams **one after the other**. Move the slider slowly to 5 and read the reason.'
      },
      goal: s => [2, 3, 4, 5].every(m => s.seen.includes('m:' + m)),
      done: {
        de: 'Die Regel: Das neue Team kommt **direkt vor das erste** Team der Kette, das es geschlagen hat. Gibt es keines, kommt es ans Ende.\n\nWarum passt das? Gegen das Team davor hat es **verloren**, sonst wäre jenes ja das erste gewesen. Also stimmen beide Nachbarn.',
        zh: '规则：新队插到链中**第一支**被它战胜的队伍**正前面**。如果没有，就排到最后。\n\n为什么对？它对前面那支队**输了**，否则那支才是第一支。所以两边的邻居都对。',
        en: 'The rule: the new team goes **directly before the first** team in the chain that it has beaten. If there is none, it goes to the end.\n\nWhy does that fit? Against the team before it has **lost**, otherwise that one would have been the first. So both neighbours are right.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'koenig', z: 0, t: 2 },
      text: {
        de: '**Wer ist der Beste?** Das ist bei fünf Teams oft unklar: A schlägt B, B schlägt C, aber C schlägt A.\n\nWir nennen ein Team *König*, wenn es jedes andere entweder **direkt** geschlagen hat oder **über ein anderes** Team erreicht: Es hat jemanden geschlagen, der dieses Team geschlagen hat.\n\nTippe Teams an. Grün: direkt. Blau: über eins. Rot: nicht erreicht.',
        zh: '**谁最强？** 五支队伍时往往说不清：A 胜 B，B 胜 C，可 C 又胜 A。\n\n如果一支队伍对每支别的队伍，要么**直接**战胜过，要么能**经过另一队**到达（它战胜了某队，而那队战胜了这支队），我们就叫它*王者*。\n\n点击队伍。绿色：直接；蓝色：经过一队；红色：到不了。',
        en: '**Who is the best?** With five teams this is often unclear: A beats B, B beats C, but C beats A.\n\nWe call a team a *king* if it has either beaten every other team **directly** or reaches it **over another** team: it has beaten somebody who has beaten this team.\n\nTap teams. Green: directly. Blue: over one. Red: not reached.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'koenig', z: 0, t: 1, hide: true, locked: ['tap', 'zufall'] },
      text: {
        de: 'B hat in diesem Turnier die **meisten** Siege, nämlich drei. Ist B ein König?',
        zh: '这场比赛中 B 的胜场**最多**，有三场。B 是王者吗？',
        en: 'In this tournament B has the **most** wins, namely three. Is B a king?'
      },
      options: [
        { de: 'nein, B hat ja einmal verloren', zh: '不是，B 毕竟输过一场', en: 'no, B has lost once after all' },
        { de: 'ja, das gilt immer für das Team mit den meisten Siegen', zh: '是，胜场最多的队伍总是王者', en: 'yes, this always holds for the team with the most wins' },
        { de: 'das kann man nicht sagen', zh: '说不准', en: 'one cannot tell' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'koenig', z: 0, t: 2, reset: true },
      text: { de: 'Finde in **zwei** verschiedenen Turnieren einen König.', zh: '在**两场**不同的比赛中各找出一个王者。', en: 'Find a king in **two** different tournaments.' },
      goal: s => s.seen.filter(x => x.startsWith('koenig:')).length >= 2,
      done: {
        de: 'Angenommen, das Team X mit den meisten Siegen erreicht Y nicht. Dann hat Y gegen X gewonnen **und** gegen alle, die X geschlagen hat. Y hätte also mindestens einen Sieg **mehr** als X. Das ist ein Widerspruch.\n\nAuch andere Teams können König sein. Im ersten Turnier sind es drei.',
        zh: '假设胜场最多的 X 到不了 Y。那么 Y 战胜了 X，**也**战胜了 X 战胜过的所有队。这样 Y 至少比 X **多**一场胜利，矛盾。\n\n别的队伍也可能是王者。第一场比赛中有三个。',
        en: 'Suppose the team X with the most wins does not reach Y. Then Y has won against X **and** against all whom X has beaten. So Y would have at least one win **more** than X. That is a contradiction.\n\nOther teams can be kings too. In the first tournament there are three.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'einf', z: 2, m: 5 },
      text: {
        de: '**Werkzeuge für Wettbewerbe:**\n\n1. **Schritt für Schritt aufbauen**: Klappt es für 4 Teams, dann auch für 5. Genauso geht es von 5 zu 6 und immer weiter.\n2. **Das Größte nehmen**: Betrachte das Team mit den meisten Siegen und zeige, dass es sonst ein noch größeres gäbe.\n3. **Alle zusammenzählen**: Bei fünf Teams gibt es 10 Spiele, also zusammen genau 10 Siege.',
        zh: '**竞赛工具：**\n\n1. **一步一步搭建**：4 支队伍能行，5 支也就能行。同样从 5 到 6，一直下去。\n2. **取最大的**：看胜场最多的队，说明否则会有更多的。\n3. **全部相加**：五支队伍有 10 场比赛，所以胜场总数正好是 10。',
        en: '**Tools for competitions:**\n\n1. **Build up step by step**: if it works for 4 teams, it works for 5. In the same way it goes from 5 to 6 and on and on.\n2. **Take the largest**: look at the team with the most wins and show that otherwise there would be an even larger one.\n3. **Add up everything**: with five teams there are 10 matches, so exactly 10 wins altogether.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Sechs Teams, jeder gegen jeden, kein Unentschieden. Wie viele Siege gibt es **insgesamt**?',
            zh: '六支队伍循环赛，没有平局。**总共**有几场胜利？',
            en: 'Six teams, everybody against everybody, no draws. How many wins are there **altogether**?'
          },
          options: [
            { de: '30', zh: '30', en: '30' },
            { de: '15', zh: '15', en: '15' },
            { de: 'Das hängt von den Ergebnissen ab.', zh: '取决于比赛结果。', en: 'That depends on the results.' }
          ],
          answer: 1,
          explain: { de: 'Jedes Spiel bringt genau einen Sieg: 6 · 5 : 2 = 15.', zh: '每场恰好产生一次胜利：6 × 5 ÷ 2 = 15。', en: 'Every match gives exactly one win: 6 · 5 : 2 = 15.' }
        },
        {
          q: {
            de: 'Die Kette heißt bisher P → Q → R. Das neue Team N hat gegen P verloren und Q geschlagen. Wohin **gehört** N nach der Regel?',
            zh: '现在的链是 P → Q → R。新队 N 输给 P，战胜 Q。按规则 N **应当**排在哪里？',
            en: 'So far the chain is P → Q → R. The new team N has lost against P and beaten Q. Where does N **belong** by the rule?'
          },
          options: [
            { de: 'ganz nach vorn', zh: '最前面', en: 'to the very front' },
            { de: 'ans Ende', zh: '最后', en: 'to the end' },
            { de: 'zwischen P und Q', zh: 'P 和 Q 之间', en: 'between P and Q' }
          ],
          answer: 2,
          explain: {
            de: 'Q ist das erste Team in der Kette, das N geschlagen hat. P hat N geschlagen, N hat Q geschlagen.',
            zh: 'Q 是链中第一支被 N 战胜的队。P 胜 N，N 胜 Q。',
            en: 'Q is the first team in the chain that N has beaten. P has beaten N, N has beaten Q.'
          }
        },
        {
          q: {
            de: 'Ein Team hat **alle** Spiele gewonnen. Wie viele Könige gibt es dann?',
            zh: '有一支队伍**全胜**。这时有几个王者？',
            en: 'One team has won **all** its matches. How many kings are there then?'
          },
          options: [{ de: 'genau einen', zh: '恰好一个', en: 'exactly one' }, { de: 'alle Teams', zh: '所有队伍', en: 'all teams' }, { de: 'keinen', zh: '没有', en: 'none' }],
          answer: 0,
          explain: {
            de: 'Das Team erreicht jeden direkt. Niemand hat es geschlagen, also erreicht es auch niemand auf Umwegen.',
            zh: '它直接战胜所有队。没有人战胜过它，所以也没有人能绕道到达它。',
            en: 'The team reaches everybody directly. Nobody has beaten it, so nobody reaches it by detours either.'
          }
        },
        {
          q: {
            de: 'Warum genügt es für den Beweis, das Einfügen **eines** Teams zu erklären?',
            zh: '为什么只要说明怎样插入**一支**队伍，就足以证明？',
            en: 'Why is it enough for the proof to explain how to insert **one** team?'
          },
          options: [
            { de: 'weil immer nur ein Team verliert', zh: '因为每次只有一支队输', en: 'because only one team ever loses' },
            { de: 'weil fünf Teams die größte Zahl sind', zh: '因为五支是最多的', en: 'because five teams are the largest number' },
            { de: 'weil man so Team für Team jede Anzahl erreicht', zh: '因为这样一支一支加，就能到任意多支', en: 'because in this way, team by team, you reach any number' }
          ],
          answer: 2,
          explain: {
            de: 'Mit einem Team beginnt man, und jeder Schritt vergrößert die Kette um eins. Dieses Verfahren heißt vollständige Induktion.',
            zh: '从一支队伍开始，每步把链加长一。这种方法叫做数学归纳法。',
            en: 'You begin with one team, and every step makes the chain longer by one. This method is called mathematical induction.'
          }
        }
      ]
    }
  ]
});
