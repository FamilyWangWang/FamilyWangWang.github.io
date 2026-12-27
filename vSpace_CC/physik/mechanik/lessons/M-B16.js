/* M-B16 · Wie genau ist meine Messung? / 我的测量有多准？ / How accurate is my measurement? */
Lab.lesson({
  id: 'M-B16',
  requires: [{ src: 'sims/messen3d.js', module: true }],
  sim: () => Sims.messen3d({ mode: 'pendel' }),
  steps: [
    {
      type: 'explain',
      sim: { m: 1, falsch: false, cnt: 0, tor: false, reset: true, locked: ['m', 'falsch', 'tor'] },
      text: {
        de: 'Eine Kugel hängt an einem Faden und schwingt hin und her. Du willst wissen, wie lange **eine** Schwingung dauert, also einmal hin und wieder zurück.\n\nDu startest und stoppst die Uhr von Hand. Drücke auf „Mit der Stoppuhr messen“ und merke dir den Wert.',
        zh: '一个小球挂在线上，来回摆动。你想知道摆动**一次**要多久，也就是过去再回来一次的时间。\n\n秒表由你用手按开始和停止。按“用秒表测量”，记住得到的数值。',
        en: 'A ball hangs on a thread and swings to and fro. You want to know how long **one** swing takes, that is once there and back again.\n\nYou start and stop the watch by hand. Press "Measure with the stopwatch" and remember the value.'
      }
    },
    {
      type: 'predict',
      sim: { m: 1, falsch: false, cnt: 0, tor: false, hide: true, locked: ['m', 'falsch', 'tor', 'messen'] },
      text: {
        de: 'Du misst dieselbe Schwingung zehnmal mit der Stoppuhr, jedes Mal so sorgfältig wie möglich. Was kommt heraus?',
        zh: '你用秒表把同样的摆动测十次，每次都尽量仔细。结果会怎样？',
        en: 'You measure the same swing ten times with the stopwatch, as carefully as possible each time. What do you get?'
      },
      options: [
        { de: 'zehnmal genau derselbe Wert', zh: '十次完全一样', en: 'exactly the same value ten times' },
        { de: 'zehn Werte, die immer größer werden', zh: '十个越来越大的数值', en: 'ten values that get larger and larger' },
        { de: 'zehn Werte, die ein wenig verschieden sind', zh: '十个略有不同的数值', en: 'ten values that differ a little' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { m: 1, falsch: false, cnt: 0, tor: false, locked: ['m', 'falsch', 'tor'] },
      text: {
        de: 'Probiere es aus: Miss mindestens zehnmal. Achte auf die Punkte im Diagramm und auf den Mittelwert.',
        zh: '试一试：至少测十次。注意图中的点和平均值。',
        en: 'Try it: measure at least ten times. Watch the dots in the diagram and the mean.'
      },
      goal: s => s.m === 1 && s.cnt >= 10,
      done: {
        de: 'Die ersten zehn Werte liegen zwischen 1,28 s und 1,56 s. Keiner davon ist „der richtige“. Der Mittelwert, 1,42 s, ändert sich aber kaum noch.',
        zh: '前十个数值在 1.28 s 和 1.56 s 之间，没有哪一个是“正确的”。但平均值 1.42 s 已经几乎不再变化。',
        en: 'The first ten values lie between 1.28 s and 1.56 s. None of them is "the right one". But the mean, 1.42 s, hardly changes any more.'
      }
    },
    {
      type: 'explain',
      sim: { m: 1, falsch: false, cnt: 10, tor: false, locked: ['m', 'falsch', 'tor', 'messen'] },
      text: {
        de: 'Du drückst mal ein wenig zu früh und mal ein wenig zu spät. Das ist kein Pfusch, es lässt sich nicht vermeiden. Man nennt es eine **zufällige Abweichung**.\n\nFrüh und spät gleichen sich zum Teil aus, wenn man viele Werte zusammenzählt und durch ihre Anzahl teilt. So entsteht der [[mittelwert]]. Dazu gibt man an, wie weit die Werte streuen.',
        zh: '你有时按早了一点，有时按晚了一点。这不是马虎，而是无法避免的，叫做**随机误差**。\n\n把许多数值加起来，再除以个数，偏早和偏晚就会部分抵消。这样得到[[mittelwert]]。另外还要说明数值分散到什么程度。',
        en: 'Sometimes you press a little too early and sometimes a little too late. That is not sloppy work, it cannot be avoided. It is called a **random error**.\n\nToo early and too late partly cancel out when you add up many values and divide by how many there are. This gives the [[mittelwert]]. You also state how far the values scatter.'
      }
    },
    {
      type: 'predict',
      sim: { m: 10, falsch: false, cnt: 0, tor: false, hide: true, locked: ['m', 'falsch', 'tor', 'messen'] },
      text: {
        de: 'Jetzt stoppst du **zehn** Schwingungen am Stück und teilst die Zeit durch 10. Was geschieht mit der Streuung der Werte für eine Schwingung?',
        zh: '现在你一口气测**十次**摆动的总时间，再除以 10。一次摆动时间的分散程度会怎样？',
        en: 'Now you time **ten** swings in a row and divide the time by 10. What happens to the scatter of the values for one swing?'
      },
      options: [
        { de: 'Sie wird etwa zehnmal so groß.', zh: '大约变成十倍。', en: 'It becomes about ten times as large.' },
        { de: 'Sie wird etwa zehnmal kleiner.', zh: '大约变成十分之一。', en: 'It becomes about ten times smaller.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 10, falsch: false, cnt: 0, tor: false, locked: ['m', 'falsch', 'tor'] },
      text: { de: 'Miss mindestens fünfmal zehn Schwingungen.', zh: '至少测五次，每次十个摆动。', en: 'Measure ten swings at least five times.' },
      goal: s => s.m === 10 && !s.falsch && s.cnt >= 5,
      done: {
        de: 'Nun liegen die Werte zwischen 1,407 s und 1,431 s. Beim Drücken bist du genauso ungenau wie vorher. Aber diese Ungenauigkeit verteilt sich jetzt auf zehn Schwingungen.',
        zh: '现在数值在 1.407 s 和 1.431 s 之间。你按表的误差和以前一样大，但现在分摊到了十次摆动上。',
        en: 'Now the values lie between 1.407 s and 1.431 s. You press just as inaccurately as before. But this inaccuracy is now shared among ten swings.'
      }
    },
    {
      type: 'task',
      sim: { m: 10, falsch: false, cnt: 0, tor: false, locked: ['m'] },
      text: {
        de: 'Ein häufiger Fehler: Man lässt los und zählt dabei schon „eins“. Schalte das ein, miss mindestens fünfmal und vergleiche dann mit der Lichtschranke.',
        zh: '一个常见的错误：放手的同时就数“一”。打开这个选项，至少测五次，然后与光电门比较。',
        en: 'A common mistake: you let go and count "one" at the same moment. Switch this on, measure at least five times and then compare with the light gate.'
      },
      goal: s => s.falsch && s.cnt >= 5 && s.tor,
      done: {
        de: 'Alle Werte liegen dicht beieinander, bei 1,28 s. Und alle sind falsch! In Wahrheit sind es 1,42 s, denn du hast nur neun Schwingungen gestoppt. So etwas heißt **systematische Abweichung**. Dagegen hilft kein Mittelwert.',
        zh: '所有数值都很接近，约 1.28 s，但全都错了！真实值是 1.42 s，因为你只测了九次摆动。这叫**系统误差**，求平均值也没有用。',
        en: 'All the values lie close together, at 1.28 s. And all of them are wrong! In truth it is 1.42 s, because you timed only nine swings. This is called a **systematic error**. No mean value helps against it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was kann man durch häufiges Messen und einen Mittelwert verkleinern?',
            zh: '多次测量并取平均值，可以减小什么？',
            en: 'What can you reduce by measuring often and taking the mean?'
          },
          options: [
            { de: 'den Einfluss zufälliger Abweichungen', zh: '随机误差的影响', en: 'the influence of random errors' },
            { de: 'den Fehler einer falsch eingestellten Waage', zh: '没有调好的秤带来的误差', en: 'the error of scales that are set wrongly' },
            { de: 'jeden Messfehler', zh: '任何测量误差', en: 'every kind of error' }
          ],
          answer: 0,
          explain: {
            de: 'Eine falsch eingestellte Waage zeigt jedes Mal gleich falsch an. Das mittelt sich nicht heraus.',
            zh: '没有调好的秤每次都错得一样，取平均消除不了。',
            en: 'Scales that are set wrongly are wrong in the same way every time. That does not average out.'
          }
        },
        {
          q: {
            de: '20 Schwingungen dauern zusammen 30,0 s. Wie lange dauert eine?',
            zh: '20 次摆动一共 30.0 s。一次是多久？',
            en: '20 swings take 30.0 s together. How long does one take?'
          },
          options: [{ de: '0,67 s', zh: '0.67 s', en: '0.67 s' }, { de: '1,50 s', zh: '1.50 s', en: '1.50 s' }, { de: '3,0 s', zh: '3.0 s', en: '3.0 s' }],
          answer: 1,
          explain: { de: '30,0 s : 20 = 1,50 s.', zh: '30.0 s ÷ 20 = 1.50 s。', en: '30.0 s ÷ 20 = 1.50 s.' }
        },
        {
          q: {
            de: 'Jemand stoppt mit der Hand und schreibt „1,4273 s“ auf. Was ist daran nicht sinnvoll?',
            zh: '有人用手按秒表，写下“1.4273 s”。哪里不合理？',
            en: 'Someone times by hand and writes down "1.4273 s". What is not sensible about it?'
          },
          options: [
            { de: 'Zeiten darf man nur in ganzen Sekunden angeben.', zh: '时间只能用整秒表示。', en: 'Times may be given only in whole seconds.' },
            { de: 'Der Wert ist zu klein.', zh: '这个数值太小。', en: 'The value is too small.' },
            {
              de: 'So viele Stellen täuschen eine Genauigkeit vor, die von Hand nicht erreichbar ist.',
              zh: '这么多位数假装有很高的精度，用手按表达不到。',
              en: 'So many digits pretend an accuracy that cannot be reached by hand.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Von Hand schwanken die Werte schon um etwa eine Zehntelsekunde.',
            zh: '用手按表，数值本身就会相差约十分之一秒。',
            en: 'By hand the values already vary by about a tenth of a second.'
          }
        }
      ]
    }
  ]
});
