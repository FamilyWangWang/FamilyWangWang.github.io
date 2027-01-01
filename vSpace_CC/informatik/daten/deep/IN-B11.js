/* IN-B11 · Wissen: Regeln machen Sieger */
Lab.deep({
  id: 'IN-B11',
  lead: {
    de: 'Dieselben 30 Ranglisten ergeben je nach Regel drei verschiedene Gewinner. Wählen heißt also auch: vorher überlegen, was die Regel mit den Stimmen macht.',
    zh: '同样 30 份排序，按不同规则得出三个不同的赢家。所以投票也意味着：事先想清楚规则会怎样处理选票。',
    en: 'The same 30 rankings give three different winners depending on the rule. So voting also means: think beforehand about what the rule does with the votes.'
  },
  seen: {
    de: '12 Kinder: Zoo > Museum > See, 10 Kinder: See > Museum > Zoo, 8 Kinder: Museum > See > Zoo.\n\n<table><tr><th>Regel</th><th>Ergebnis</th><th>Sieger</th></tr><tr><td>meiste Stimmen</td><td>12 : 10 : 8</td><td>Zoo</td></tr><tr><td>Stichwahl</td><td>See 18, Zoo 12</td><td>See</td></tr><tr><td>alle Duelle</td><td>Museum 18 : 12 und 20 : 10</td><td>Museum</td></tr><tr><td>Punkte 2-1-0</td><td>Museum 38, See 28, Zoo 24</td><td>Museum</td></tr></table>\n\nStimmten 3 Museumsfans taktisch für den See, gewann er mit 13 zu 12. In der zweiten Klasse ging jedes Duell 20 zu 10 aus, aber im Kreis.',
    zh: '12 人：动物园 > 博物馆 > 湖边；10 人：湖边 > 博物馆 > 动物园；8 人：博物馆 > 湖边 > 动物园。\n\n<table><tr><th>规则</th><th>结果</th><th>赢家</th></tr><tr><td>得票最多</td><td>12 : 10 : 8</td><td>动物园</td></tr><tr><td>决选</td><td>湖边 18，动物园 12</td><td>湖边</td></tr><tr><td>两两对决</td><td>博物馆 18 : 12 和 20 : 10</td><td>博物馆</td></tr><tr><td>计分 2-1-0</td><td>博物馆 38，湖边 28，动物园 24</td><td>博物馆</td></tr></table>\n\n如果 3 个博物馆迷策略性地改投湖边，湖边就以 13 比 12 获胜。在第二个班里，每场对决都是 20 比 10，却形成循环。',
    en: '12 children: zoo > museum > lake, 10 children: lake > museum > zoo, 8 children: museum > lake > zoo.\n\n<table><tr><th>rule</th><th>result</th><th>winner</th></tr><tr><td>most votes</td><td>12 : 10 : 8</td><td>zoo</td></tr><tr><td>run-off</td><td>lake 18, zoo 12</td><td>lake</td></tr><tr><td>all duels</td><td>museum 18 : 12 and 20 : 10</td><td>museum</td></tr><tr><td>points 2-1-0</td><td>museum 38, lake 28, zoo 24</td><td>museum</td></tr></table>\n\nIf 3 museum fans voted tactically for the lake, it won by 13 to 12. In the second class every duel ended 20 to 10, but in a circle.'
  },
  why: {
    de: '**Warum kann jemand mit 12 von 30 Stimmen gewinnen?** Die Regel „meiste Stimmen“ verlangt keine Mehrheit über die Hälfte. 18 Kinder haben etwas anderes gewählt, und alle 18 finden den Zoo sogar am schlechtesten. Ihre Stimmen haben sich auf zwei Ziele verteilt. Je mehr ähnliche Angebote es gibt, desto stärker ist dieser Effekt.\n\n**Was leistet die Stichwahl?** Sie sorgt dafür, dass der Sieger am Ende mehr als die Hälfte hinter sich hat. Aber nur die zwei Ersten kommen hinein. Das Museum scheidet aus, obwohl es jeden einzelnen Gegner schlagen würde. In Deutschland werden viele Bürgermeister so gewählt.\n\n**Was sieht die Duell-Regel?** Sie fragt für jedes Paar: Wer wird lieber gesehen? Dafür braucht sie die ganze Rangliste. Wer alle Duelle gewinnt, heißt nach ihrem Erfinder **Condorcet-Sieger**. Hier ist das das Museum: Kaum jemand liebt es am meisten, aber niemand lehnt es ab.\n\n**Was machen die Punkte?** Sie zählen auch zweite Plätze. 12 Kinder geben dem Museum je 1 Punkt, 10 weitere auch, 8 Kinder je 2. Das macht 12 + 10 + 16 = 38. Beim Eurovision Song Contest und bei der Wahl zum Fußballer des Jahres wird ähnlich gezählt. Mit anderen Punktzahlen, etwa 5-1-0, kann wieder jemand anderes vorn liegen.\n\n**Warum wählen manche taktisch?** Wer merkt, dass sein Liebling keine Chance hat, hilft lieber dem Zweitbesten. Das ist nicht verboten und oft vernünftig. Es hat aber einen Preis: Ein Vorschlag, den viele mögen, sieht im Ergebnis schwächer aus, als er ist.\n\n**Wie kann ein Kreis entstehen?** Jedes Kind ordnet die Ziele klar von oben nach unten. In jedem Duell ist aber eine **andere** Mehrheit am Werk. Zoo vor Museum sagen die Gruppen 1 und 3, Museum vor See die Gruppen 1 und 2, See vor Zoo die Gruppen 2 und 3. Weil es nie dieselben 20 Kinder sind, dürfen sich die Ergebnisse widersprechen.\n\n**Gibt es die perfekte Regel?** Der Ökonom Kenneth Arrow hat 1951 bewiesen: Ab drei Möglichkeiten kann keine Regel mit Ranglisten alle vernünftigen Forderungen zugleich erfüllen. Irgendetwas muss man aufgeben. Das heißt nicht, dass alles egal ist. Man sollte eine Regel wählen, deren Schwäche in der jeweiligen Lage am wenigsten stört.\n\n**Was hat das mit Informatik zu tun?** Suchmaschinen, Filmportale und Sprachprogramme fassen viele Meinungen zu **einer** Reihenfolge zusammen. Dahinter steckt immer eine Regel. Ob ein Film mit einer einzigen Fünf-Sterne-Wertung vor einem mit tausend guten steht, entscheidet jemand, der die Regel programmiert.',
    zh: '**30 票里只有 12 票，为什么能赢？** “得票最多”并不要求过半。有 18 个孩子选了别的，而且这 18 人都觉得动物园最差。他们的票分散到了两个地方。相似的选项越多，这种效应越强。\n\n**决选有什么作用？** 它保证最后的赢家得到一半以上的支持。但只有前两名能进入决选。博物馆被淘汰，虽然它能赢任何一个对手。德国许多市长就是这样选出来的。\n\n**对决规则看到了什么？** 它对每一对都问：大家更喜欢哪个？这就需要完整的排序。赢下所有对决的，按发明者的名字称为**孔多塞赢家**。这里是博物馆：很少有人最爱它，但也没有人反对它。\n\n**计分有什么作用？** 它把第二名也算进去。12 个孩子各给博物馆 1 分，另外 10 个也是，8 个孩子各给 2 分，共 12 + 10 + 16 = 38。欧洲歌唱大赛和年度足球先生的评选也用类似办法。换一种分值，比如 5-1-0，领先的又可能是别人。\n\n**为什么有人策略性投票？** 发现自己的最爱没有机会时，就去帮第二喜欢的。这并不违规，常常也很合理。但有代价：一个受很多人喜欢的建议，在结果里看起来比实际更弱。\n\n**循环是怎么产生的？** 每个孩子都把地点排得清清楚楚。但每场对决里起作用的是**不同的**多数。说动物园优于博物馆的是第 1、3 组，博物馆优于湖边的是第 1、2 组，湖边优于动物园的是第 2、3 组。因为从来不是同样的 20 个孩子，所以结果可以互相矛盾。\n\n**有完美的规则吗？** 经济学家肯尼斯·阿罗在 1951 年证明：有三个或更多选项时，任何基于排序的规则都不能同时满足所有合理的要求，总得放弃点什么。但这不等于怎样都行。应当选一条缺点在当时情况下影响最小的规则。\n\n**这和信息学有什么关系？** 搜索引擎、电影网站和语言程序都把许多意见汇总成**一个**顺序，背后总有一条规则。只有一个五星评价的电影，是否排在有一千个好评的电影前面，由编写规则的人决定。',
    en: '**Why can someone win with 12 out of 30 votes?** The rule “most votes” does not demand a majority of more than half. 18 children chose something else, and all 18 even find the zoo the worst. Their votes were spread over two places. The more similar options there are, the stronger this effect.\n\n**What does the run-off achieve?** It makes sure that the winner has more than half behind them in the end. But only the first two get in. The museum drops out although it would beat every single opponent. In Germany many mayors are elected in this way.\n\n**What does the duel rule see?** It asks for every pair: which is preferred? For this it needs the whole ranking. Whoever wins all the duels is called a **Condorcet winner** after the inventor. Here this is the museum: hardly anyone loves it most, but nobody rejects it.\n\n**What do the points do?** They count second places too. 12 children give the museum 1 point each, 10 others too, 8 children 2 each. That makes 12 + 10 + 16 = 38. The Eurovision Song Contest and the vote for the footballer of the year count in a similar way. With other points, say 5-1-0, someone else may again be ahead.\n\n**Why do some vote tactically?** Whoever notices that their favourite has no chance prefers to help the second best. This is not forbidden and often sensible. But it has a price: a suggestion that many like looks weaker in the result than it is.\n\n**How can a circle arise?** Every child orders the places clearly from top to bottom. But in every duel a **different** majority is at work. Zoo before museum say groups 1 and 3, museum before lake groups 1 and 2, lake before zoo groups 2 and 3. Because it is never the same 20 children, the results may contradict each other.\n\n**Is there a perfect rule?** The economist Kenneth Arrow proved in 1951: from three options on, no rule based on rankings can meet all reasonable demands at the same time. You have to give up something. This does not mean that it does not matter. You should choose a rule whose weakness disturbs least in the situation at hand.\n\n**What has this to do with computing?** Search engines, film portals and language programs combine many opinions into **one** order. Behind this there is always a rule. Whether a film with a single five-star rating stands before one with a thousand good ones is decided by whoever programs the rule.'
  },
  formula: {
    intro: { de: 'Punkte einer Möglichkeit:', zh: '某个选项的得分：', en: 'Points of an option:' },
    eq: { de: 'P = 2 · (erste Plätze) + 1 · (zweite Plätze)', zh: 'P = 2 ×（第一名次数）+ 1 ×（第二名次数）', en: 'P = 2 · (first places) + 1 · (second places)' },
    read: { de: 'Dritte Plätze zählen null.', zh: '第三名计零分。', en: 'Third places count zero.' },
    symbols: [['P', { de: 'Punktzahl', zh: '得分', en: 'number of points' }]],
    example: { de: 'See: 10 erste und 8 zweite Plätze, 2 · 10 + 8 = 28.', zh: '湖边：10 次第一、8 次第二，2 × 10 + 8 = 28。', en: 'Lake: 10 first and 8 second places, 2 · 10 + 8 = 28.' }
  },
  mistakes: [
    {
      claim: { de: '„Wer die meisten Stimmen hat, den will die Mehrheit.“', zh: '“得票最多的就是多数人想要的。”', en: '“Whoever has the most votes is wanted by the majority.”' },
      fix: { de: 'Hier wollten 18 von 30 den Zoo gerade nicht.', zh: '这里 30 人中有 18 人恰恰不想去动物园。', en: 'Here 18 out of 30 did not want the zoo at all.' }
    },
    {
      claim: { de: '„Wenn A gegen B gewinnt und B gegen C, dann auch A gegen C.“', zh: '“A 胜 B，B 胜 C，那么 A 一定胜 C。”', en: '“If A beats B and B beats C, then A beats C too.”' },
      fix: {
        de: 'Für eine einzelne Rangliste stimmt das, für Mehrheiten nicht immer.',
        zh: '对一个人的排序成立，对多数人的结果却不一定。',
        en: 'For a single ranking this is true, for majorities not always.'
      }
    },
    {
      claim: { de: '„Mathematik kann entscheiden, welche Regel gerecht ist.“', zh: '“数学能决定哪条规则公平。”', en: '“Mathematics can decide which rule is fair.”' },
      fix: {
        de: 'Sie zeigt, welche Folgen eine Regel hat. Was uns wichtiger ist, müssen wir selbst entscheiden.',
        zh: '它能说明每条规则的后果。更看重什么，得由我们自己决定。',
        en: 'It shows what consequences a rule has. What matters more to us we have to decide ourselves.'
      }
    }
  ],
  life: {
    de: '**Klassensprecherwahl:** Oft gilt „meiste Stimmen“. Fragt vorher, was bei Gleichstand passiert.\n\n**Sterne im Netz:** Eine Durchschnittsnote sagt wenig, wenn nur drei Menschen abgestimmt haben.\n\n**Sportligen:** Drei Punkte für einen Sieg und einer für ein Unentschieden sind auch nur eine Regel. Früher gab es zwei Punkte für den Sieg, und manche Tabelle hätte anders ausgesehen.\n\n**Zum Ausprobieren:** Lass fünf Freunde drei Eissorten ordnen. Findest du zwei Regeln mit verschiedenen Siegern?',
    zh: '**选班长：** 常用“得票最多”。事先问清楚：平票怎么办？\n\n**网上的星级：** 只有三个人打分时，平均分说明不了什么。\n\n**体育联赛：** 胜一场得三分、平一场得一分，也只是一条规则。以前胜一场得两分，有些积分榜就会不一样。\n\n**动手试试：** 让五个朋友给三种冰淇淋排序。你能找到两条规则得出不同赢家吗？',
    en: '**Electing a class representative:** often “most votes” applies. Ask beforehand what happens in a tie.\n\n**Stars on the net:** an average mark says little if only three people voted.\n\n**Sports leagues:** three points for a win and one for a draw are also just a rule. There used to be two points for a win, and some tables would have looked different.\n\n**Try it out:** let five friends rank three kinds of ice cream. Can you find two rules with different winners?'
  },
  quiz: [
    {
      q: {
        de: '11 Stimmen: 5 × A > B > C, 4 × C > B > A, 2 × B > C > A. Wer gewinnt jedes Duell?',
        zh: '11 票：5 × A > B > C，4 × C > B > A，2 × B > C > A。谁赢得每一场对决？',
        en: '11 votes: 5 × A > B > C, 4 × C > B > A, 2 × B > C > A. Who wins every duel?'
      },
      options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'C', zh: 'C', en: 'C' }],
      answer: 1,
      explain: { de: 'B gegen A: 6 zu 5. B gegen C: 7 zu 4.', zh: 'B 对 A：6 比 5。B 对 C：7 比 4。', en: 'B against A: 6 to 5. B against C: 7 to 4.' }
    },
    {
      q: {
        de: 'Dieselben 11 Ranglisten mit der Regel „meiste Stimmen“: Wer gewinnt?',
        zh: '同样 11 份排序，用“得票最多”规则：谁赢？',
        en: 'The same 11 rankings with the rule “most votes”: who wins?'
      },
      options: [{ de: 'A mit 5', zh: 'A，5 票', en: 'A with 5' }, { de: 'C mit 4', zh: 'C，4 票', en: 'C with 4' }, { de: 'B mit 7', zh: 'B，7 票', en: 'B with 7' }],
      answer: 0,
      explain: { de: 'Es zählen nur die ersten Plätze: 5, 2, 4.', zh: '只算第一名：5、2、4。', en: 'Only first places count: 5, 2, 4.' }
    },
    {
      q: {
        de: 'Eine App will den „beliebtesten“ Song anzeigen. Was muss man zuerst wissen?',
        zh: '某应用要显示“最受欢迎”的歌曲。首先要弄清什么？',
        en: 'An app wants to show the “most popular” song. What do you have to know first?'
      },
      options: [
        { de: 'wie lang die Songs sind', zh: '歌曲有多长', en: 'how long the songs are' },
        { de: 'wer die App bezahlt hat', zh: '谁为应用付了钱', en: 'who paid for the app' },
        { de: 'nach welcher Regel gezählt wird', zh: '按什么规则计数', en: 'by which rule it counts' }
      ],
      answer: 2,
      explain: {
        de: 'Meiste Aufrufe, beste Durchschnittsnote oder meiste Wiederholungen ergeben verschiedene Listen.',
        zh: '播放最多、平均分最高、重复收听最多，会得出不同的榜单。',
        en: 'Most plays, best average mark or most repeats give different lists.'
      }
    }
  ],
  ledger: [
    { v: 18, calc: () => 10 + 8, note: '' },
    { v: 20, calc: () => 12 + 8, note: '' },
    { v: 38, calc: () => 12 + 10 + 16, note: '' },
    { v: 28, calc: () => 2 * 10 + 8, note: '' },
    { v: 24, calc: () => 2 * 12, note: '' },
    { v: 13, calc: () => 10 + 3, note: '' },
    { v: 30, calc: () => 12 + 10 + 8, note: '' },
    { v: 16, calc: () => 8 * 2, note: '' },
    { v: 6, calc: () => 4 + 2, note: '' },
    { v: 7, calc: () => 5 + 2, note: '' }
  ]
});
