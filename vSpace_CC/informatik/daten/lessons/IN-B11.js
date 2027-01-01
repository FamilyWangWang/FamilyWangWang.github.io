/* IN-B11 · Wer gewinnt die Wahl? Drei Regeln, drei Sieger / 谁赢得投票？三种规则，三个赢家 / Who wins the vote? Three rules, three winners */
Lab.lesson({
  id: 'IN-B11',
  requires: [{ src: 'sims/wahl3d.js', module: true }],
  sim: () => Sims.wahl3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'regel', r: 'mehr', locked: ['r'] },
      text: {
        de: '30 Kinder wählen ihr Ausflugsziel. Jedes hat eine ehrliche Rangliste im Kopf:\n\n**12** Kinder: Zoo, dann Museum, dann See.\n**10** Kinder: See, dann Museum, dann Zoo.\n**8** Kinder: Museum, dann See, dann Zoo.\n\nDie Farbe der Figuren zeigt den Lieblingsort. Gewinnt, wer die meisten Stimmen hat, ist es der **Zoo** mit 12.',
        zh: '30 个孩子投票决定郊游地点。每人心里都有真实的排序：\n\n**12** 人：动物园 > 博物馆 > 湖边。\n**10** 人：湖边 > 博物馆 > 动物园。\n**8** 人：博物馆 > 湖边 > 动物园。\n\n小人的颜色表示最喜欢的地方。如果得票最多者获胜，那就是 12 票的**动物园**。',
        en: '30 children vote for the destination of their trip. Each has an honest ranking in mind:\n\n**12** children: zoo, then museum, then lake.\n**10** children: lake, then museum, then zoo.\n**8** children: museum, then lake, then zoo.\n\nThe colour of the figures shows the favourite place. If whoever has the most votes wins, it is the **zoo** with 12.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regel', r: 'stich', hide: true, locked: ['r'] },
      text: {
        de: 'Andere Regel: Hat niemand mehr als die Hälfte, gibt es eine **Stichwahl** zwischen den beiden Besten, Zoo und See. Alle stimmen nach ihrer Rangliste ab. Wer gewinnt?',
        zh: '换一条规则：没有人过半时，票数最多的两个（动物园和湖边）进行**决选**。大家按自己的排序投票。谁赢？',
        en: 'Another rule: if nobody has more than half, there is a **run-off** between the top two, zoo and lake. Everyone votes by their ranking. Who wins?'
      },
      options: [
        { de: 'der Zoo mit 20 zu 10', zh: '动物园，20 比 10', en: 'the zoo by 20 to 10' },
        { de: 'der See mit 18 zu 12', zh: '湖边，18 比 12', en: 'the lake by 18 to 12' },
        { de: 'Gleichstand, 15 zu 15', zh: '平局，15 比 15', en: 'a tie, 15 to 15' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'regel', r: 'mehr', reset: true },
      text: {
        de: 'Probiere auch **alle Duelle** und die **Punkte**-Regel aus. Dort bekommt der erste Platz 2 Punkte, der zweite 1, der dritte 0.',
        zh: '再试试**两两对决**和**计分**规则：第一名 2 分，第二名 1 分，第三名 0 分。',
        en: 'Also try **all duels** and the **points** rule. There the first place gets 2 points, the second 1, the third 0.'
      },
      goal: s => ['r:stich', 'r:duell', 'r:punkte'].every(x => s.seen.includes(x)),
      done: {
        de: 'Meiste Stimmen: **Zoo**. Stichwahl: **See**. Duelle und Punkte: **Museum**! Es schlägt den Zoo mit 18 zu 12 und den See mit 20 zu 10.\n\nDabei hat niemand seine Meinung geändert. Das Museum ist für fast alle die zweitbeste Wahl. Die erste Regel sieht das nicht, weil sie nur nach dem Lieblingsort fragt.',
        zh: '得票最多：**动物园**。决选：**湖边**。对决和计分：**博物馆**！它以 18 比 12 胜动物园，以 20 比 10 胜湖边。\n\n而没有一个人改变过想法。对几乎所有人来说，博物馆都是第二好的选择。第一条规则看不到这一点，因为它只问最喜欢哪里。',
        en: 'Most votes: **zoo**. Run-off: **lake**. Duels and points: **museum**! It beats the zoo by 18 to 12 and the lake by 20 to 10.\n\nAnd nobody changed their mind. For almost everyone the museum is the second-best choice. The first rule does not see this because it only asks for the favourite place.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'taktik', m: 3, hide: true, locked: ['m'] },
      text: {
        de: 'Zurück zur Regel „meiste Stimmen“: Zoo 12, See 10, Museum 8. Die 8 Museumsfans mögen den Zoo am wenigsten. Wie viele von ihnen müssen „See“ ankreuzen, damit der See **allein** vorn liegt?',
        zh: '回到“得票最多”规则：动物园 12，湖边 10，博物馆 8。8 个博物馆迷最不喜欢动物园。他们中要有几人改投“湖边”，湖边才能**单独**领先？',
        en: 'Back to the rule “most votes”: zoo 12, lake 10, museum 8. The 8 museum fans like the zoo least. How many of them have to tick “lake” so that the lake is ahead **alone**?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '8', zh: '8', en: '8' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'taktik', m: 0, reset: true },
      text: {
        de: 'Erhöhe die Zahl langsam: zuerst auf **2**, dann auf **3**.',
        zh: '慢慢增加：先到 **2**，再到 **3**。',
        en: 'Increase the number slowly: first to **2**, then to **3**.'
      },
      goal: s => s.seen.includes('m:2') && s.seen.includes('m:3'),
      done: {
        de: 'Bei 2 steht es 12 zu 12, bei 3 gewinnt der See mit 13.\n\nDie Museumsfans bekommen so nicht ihren Lieblingsort, verhindern aber den schlechtesten. Man nennt das **taktisches Wählen**. Wer das Ergebnis liest, erfährt dann nicht mehr, was die Leute wirklich am liebsten hätten.',
        zh: '2 人时是 12 比 12，3 人时湖边以 13 票获胜。\n\n博物馆迷得不到最喜欢的地方，却避免了最差的。这叫**策略性投票**。这样一来，从结果就看不出大家真正最想要什么。',
        en: 'At 2 it is 12 to 12, at 3 the lake wins with 13.\n\nThe museum fans do not get their favourite place this way, but they prevent the worst one. This is called **tactical voting**. Whoever reads the result then no longer learns what people would really like best.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', d: 'SZ', hide: true, locked: ['d'] },
      text: {
        de: 'Eine andere Klasse mit neuen Ranglisten, je 10 Kinder:\nZoo > Museum > See, Museum > See > Zoo, See > Zoo > Museum.\n\nDer Zoo schlägt das Museum 20 zu 10. Das Museum schlägt den See 20 zu 10. Wie geht **See gegen Zoo** aus?',
        zh: '另一个班，新的排序，每种 10 人：\n动物园 > 博物馆 > 湖边，博物馆 > 湖边 > 动物园，湖边 > 动物园 > 博物馆。\n\n动物园以 20 比 10 胜博物馆，博物馆以 20 比 10 胜湖边。**湖边对动物园**结果如何？',
        en: 'Another class with new rankings, 10 children each:\nzoo > museum > lake, museum > lake > zoo, lake > zoo > museum.\n\nThe zoo beats the museum 20 to 10. The museum beats the lake 20 to 10. How does **lake against zoo** end?'
      },
      options: [
        { de: 'Der See gewinnt 20 zu 10.', zh: '湖边 20 比 10 获胜。', en: 'The lake wins 20 to 10.' },
        { de: 'Der Zoo gewinnt 20 zu 10.', zh: '动物园 20 比 10 获胜。', en: 'The zoo wins 20 to 10.' },
        { de: '15 zu 15', zh: '15 比 15', en: '15 to 15' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kreis', d: 'ZM', reset: true },
      text: { de: 'Sieh dir **alle drei Duelle** an.', zh: '看看**全部三场对决**。', en: 'Look at **all three duels**.' },
      goal: s => ['d:ZM', 'd:MS', 'd:SZ'].every(x => s.seen.includes(x)),
      done: {
        de: 'Zoo schlägt Museum, Museum schlägt See, See schlägt Zoo. Es geht im **Kreis**, wie bei Schere, Stein, Papier.\n\nJedes Kind hat eine klare Reihenfolge, die Klasse als Ganzes aber nicht. Entdeckt hat das der Franzose Condorcet im 18. Jahrhundert. Hier hilft die Duell-Regel nicht weiter, man braucht eine Zusatzregel.',
        zh: '动物园胜博物馆，博物馆胜湖边，湖边胜动物园。**循环**了，就像石头剪刀布。\n\n每个孩子都有明确的排序，整个班却没有。这是法国人孔多塞在 18 世纪发现的。这时对决规则无法决定，需要补充规则。',
        en: 'Zoo beats museum, museum beats lake, lake beats zoo. It goes round in a **circle**, as in rock, paper, scissors.\n\nEvery child has a clear order, but the class as a whole does not. The Frenchman Condorcet discovered this in the 18th century. Here the duel rule does not help, an additional rule is needed.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'regel', r: 'duell' },
      text: {
        de: 'Welche Regel ist die beste? Mathematiker haben bewiesen: Bei drei oder mehr Möglichkeiten erfüllt **keine** Regel mit Ranglisten alle vernünftigen Wünsche zugleich.\n\nDarum ist wichtig, dass die Regel **vor** der Wahl feststeht und alle sie kennen. Auch ein Programm, das Suchergebnisse oder Filme „nach Beliebtheit“ sortiert, benutzt so eine Regel. Jemand hat sie ausgesucht.\n\n**Zum Ausprobieren:** Lasst in der Familie drei Abendessen in eine Reihenfolge bringen und wertet nach allen vier Regeln aus.',
        zh: '哪条规则最好？数学家已经证明：有三个或更多选项时，**没有**任何排序规则能同时满足所有合理的要求。\n\n因此，重要的是规则在投票**之前**就定好，而且大家都知道。把搜索结果或电影“按受欢迎程度”排序的程序，也用了这样一条规则，是有人选定的。\n\n**动手试试：** 让全家人把三种晚餐排个顺序，再用四种规则分别计票。',
        en: 'Which rule is the best? Mathematicians have proved: with three or more options **no** rule based on rankings fulfils all reasonable wishes at the same time.\n\nSo it is important that the rule is fixed **before** the vote and that everyone knows it. A program that sorts search results or films “by popularity” also uses such a rule. Somebody chose it.\n\n**To try out:** in your family let everyone rank three dinners and count by all four rules.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '9 Stimmen: A 4, B 3, C 2. Die C-Wähler setzen B auf Platz 2. Wer gewinnt die Stichwahl zwischen A und B?',
            zh: '9 票：A 4、B 3、C 2。投 C 的人把 B 排第二。A 与 B 决选谁赢？',
            en: '9 votes: A 4, B 3, C 2. The C voters put B second. Who wins the run-off between A and B?'
          },
          options: [
            { de: 'A mit 4 zu 3', zh: 'A，4 比 3', en: 'A by 4 to 3' },
            { de: 'B mit 5 zu 4', zh: 'B，5 比 4', en: 'B by 5 to 4' },
            { de: 'A mit 6 zu 3', zh: 'A，6 比 3', en: 'A by 6 to 3' }
          ],
          answer: 1,
          explain: { de: '3 + 2 = 5 gegen 4.', zh: '3 + 2 = 5，对 4。', en: '3 + 2 = 5 against 4.' }
        },
        {
          q: {
            de: 'Punkte 2-1-0. Fünf Kinder: dreimal A > B > C, zweimal B > C > A. Wie viele Punkte hat B?',
            zh: '计分 2-1-0。五个孩子：三人 A > B > C，两人 B > C > A。B 得几分？',
            en: 'Points 2-1-0. Five children: three times A > B > C, twice B > C > A. How many points does B have?'
          },
          options: [{ de: '7', zh: '7', en: '7' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
          answer: 0,
          explain: { de: '3 · 1 + 2 · 2 = 7. A hat nur 6.', zh: '3 × 1 + 2 × 2 = 7。A 只有 6 分。', en: '3 · 1 + 2 · 2 = 7. A has only 6.' }
        },
        {
          q: {
            de: 'Zwei sehr ähnliche Ziele, „See Nord“ und „See Süd“, treten gegen den Zoo an. Bei der Regel „meiste Stimmen“ …',
            zh: '两个很相似的选项“北湖”和“南湖”与动物园竞争。在“得票最多”规则下……',
            en: 'Two very similar places, “lake north” and “lake south”, compete with the zoo. Under the rule “most votes” …'
          },
          options: [
            { de: 'gewinnt immer ein See.', zh: '总是某个湖获胜。', en: 'a lake always wins.' },
            { de: 'ändert sich dadurch nie etwas.', zh: '结果从不受影响。', en: 'nothing ever changes.' },
            { de: 'können sich die Seefans gegenseitig Stimmen wegnehmen.', zh: '喜欢湖的人可能互相分散选票。', en: 'the lake fans can take votes from each other.' }
          ],
          answer: 2,
          explain: {
            de: 'Ihre Stimmen teilen sich auf, und der Zoo kann gewinnen, obwohl die meisten an den See wollen.',
            zh: '票被分散，即使多数人想去湖边，动物园也可能赢。',
            en: 'Their votes are split, and the zoo can win although most want to go to the lake.'
          }
        },
        {
          q: { de: 'Was zeigt das Beispiel mit dem Kreis?', zh: '循环的例子说明什么？', en: 'What does the example with the circle show?' },
          options: [
            { de: 'Die Kinder haben sich verzählt.', zh: '孩子们数错了。', en: 'The children miscounted.' },
            {
              de: 'Aus lauter klaren Ranglisten muss keine klare Gruppenrangliste entstehen.',
              zh: '每个人的排序都清楚，群体的排序却不一定清楚。',
              en: 'Clear rankings of individuals need not give a clear ranking of the group.'
            },
            { de: 'Duelle gehen immer 15 zu 15 aus.', zh: '对决总是 15 比 15。', en: 'Duels always end 15 to 15.' }
          ],
          answer: 1,
          explain: {
            de: 'Jedes Duell hat ein klares Ergebnis, aber es gibt keinen Sieger über alle.',
            zh: '每场对决都有明确结果，却没有胜过所有人的赢家。',
            en: 'Every duel has a clear result, but there is no winner over all.'
          }
        }
      ]
    }
  ]
});
