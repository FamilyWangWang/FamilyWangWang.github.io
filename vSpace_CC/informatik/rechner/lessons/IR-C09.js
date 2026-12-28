/* IR-C09 · Gruppen finden ohne Lehrer / 没有老师，自己找出分组 / Finding groups without a teacher */
Lab.lesson({
  id: 'IR-C09',
  requires: [{ src: 'sims/gruppen3d.js', module: true }],
  sim: () => Sims.gruppen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'k', k: 1, hide: true, reset: true, locked: ['k'] },
      text: {
        de: 'Jeder Punkt ist ein **Lied**: rechts sind die schnellen, hinten die lauten. Niemand hat dem Computer gesagt, was Rock, Ballade oder Tanzmusik ist.\n\nKann er trotzdem Gruppen finden? Er stellt drei **Fahnen** auf und wiederholt zwei Schritte: 1. Jedes Lied geht zur nächsten Fahne. 2. Jede Fahne rückt in die Mitte ihrer Lieder.',
        zh: '每个点是一首**歌**：右边的快，后面的响。没有人告诉计算机什么是摇滚、抒情歌或舞曲。\n\n它还能找出分组吗？它插上三面**旗子**，重复两个步骤：1. 每首歌归到最近的旗子。2. 每面旗子移到自己那些歌的中心。',
        en: 'Every point is a **song**: on the right are the fast ones, at the back the loud ones. Nobody has told the computer what rock, a ballad or dance music is.\n\nCan it find groups all the same? It puts up three **flags** and repeats two steps: 1. Every song goes to the nearest flag. 2. Every flag moves to the middle of its songs.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lauf', start: 'a', schritt: 0, reset: true, locked: ['start'] },
      text: { de: 'Geh Runde für Runde weiter, bis sich keine Fahne mehr bewegt.', zh: '一轮一轮往下走，直到旗子都不再移动。', en: 'Go on round by round until no flag moves any more.' },
      goal: s => s.seen.includes('l:a:e'),
      done: {
        de: 'Nach 6 Runden steht in jeder Punktwolke eine Fahne. Die Summe der Abstandsquadrate ist von 251 auf **25** gefallen. Der Computer hat die Gruppen selbst gefunden. Wie sie heißen, weiß er nicht.',
        zh: '6 轮以后，每团点里各有一面旗子。距离平方之和从 251 降到 **25**。计算机自己找到了分组，但它不知道这些组叫什么。',
        en: 'After 6 rounds there is a flag in every cloud of points. The sum of the squared distances has fallen from 251 to **25**. The computer has found the groups by itself. It does not know what they are called.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lauf', start: 'b', schritt: 0, hide: true, reset: true, locked: ['start', 'schritt'] },
      text: {
        de: 'Dieselben Lieder, dieselben Schritte. Aber jetzt starten alle drei Fahnen **in derselben Wolke**, vorne links. Kommt am Ende sicher dasselbe heraus?',
        zh: '同样的歌，同样的步骤。但现在三面旗子都从左前方的**同一团**出发。最后一定得到同样的结果吗？',
        en: 'The same songs, the same steps. But now all three flags start **in the same cloud**, at the front left. Is the result certain to be the same in the end?'
      },
      options: [
        { de: 'Ja, der Start ist immer egal.', zh: '是的，起点总是无所谓。', en: 'Yes, the start never matters.' },
        { de: 'Nein, das Verfahren kann stecken bleiben.', zh: '不一定，这个方法可能会卡住。', en: 'No, the method can get stuck.' },
        { de: 'Nein, es hört dann nie auf.', zh: '不，它会永远停不下来。', en: 'No, it then never stops.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'lauf', start: 'b', schritt: 0, reset: true, locked: ['start'] },
      text: { de: 'Probiere es mit **Start 2** aus.', zh: '用**起点 2** 试试。', en: 'Try it out with **start 2**.' },
      goal: s => s.seen.includes('l:b:e'),
      done: {
        de: 'Es bleibt bei **127** stehen. Zwei Fahnen teilen sich eine Wolke, und die dritte steht einsam zwischen den beiden anderen Wolken. Jeder kleine Schritt würde es schlechter machen. Darum startet man in der Praxis viele Male und behält das beste Ergebnis.',
        zh: '它停在 **127**。两面旗子分了同一团，第三面孤零零地站在另外两团之间。每一小步都只会变糟。所以实际中要从不同起点试很多次，留下最好的结果。',
        en: 'It comes to a stop at **127**. Two flags share one cloud, and the third stands lonely between the two other clouds. Every small step would make it worse. That is why in practice people start many times and keep the best result.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'k', k: 1, hide: true, reset: true, locked: ['k'] },
      text: {
        de: 'Woher weiß man, dass es **drei** Gruppen sind? Man könnte einfach die Zahl der Fahnen nehmen, bei der die Summe am **kleinsten** ist. Bei wie vielen Fahnen wäre das, wenn man beliebig viele nehmen darf?',
        zh: '怎么知道是**三**组呢？也许可以取总和**最小**时的旗子数。如果旗子数量不限，总和最小时有几面旗子？',
        en: 'How do you know that there are **three** groups? You could simply take the number of flags at which the sum is **smallest**. At how many flags would that be if you may take any number?'
      },
      options: [
        { de: 'bei 3', zh: '3 面', en: 'at 3' },
        { de: 'bei 1', zh: '1 面', en: 'at 1' },
        { de: 'bei 24: eine für jedes Lied', zh: '24 面：每首歌一面', en: 'at 24: one for every song' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'k', k: 1, reset: true },
      text: {
        de: 'Erhöhe die Zahl der Fahnen von 1 bis **6** und beobachte die Säulen.',
        zh: '把旗子从 1 面逐个加到 **6** 面，观察柱子。',
        en: 'Raise the number of flags from 1 to **6** and watch the columns.'
      },
      goal: s => [1, 2, 3, 4, 5, 6].every(i => s.seen.includes('k:' + i)),
      done: {
        de: 'Die Summe sinkt immer weiter. Mit einer Fahne pro Lied wäre sie null, aber das sind keine Gruppen mehr. Achte auf den **Knick**: Bis 3 fällt sie steil, danach bringt jede weitere Fahne nur noch wenig. Also 3.',
        zh: '总和一直在下降。每首歌一面旗子时就是零，但那已经不算分组了。要看**拐点**：到 3 为止降得很快，之后每多一面只改善一点点。所以是 3。',
        en: 'The sum keeps falling. With one flag per song it would be zero, but those are no longer groups. Look for the **bend**: up to 3 it falls steeply, after that every further flag brings only little. So 3.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lauf', start: 'a', schritt: 6 },
      text: {
        de: 'Beim neuronalen Netz gab es einen Lehrer: Zu jedem Beispiel stand die richtige Antwort dabei. Hier gibt es keine. Das heißt **unüberwachtes Lernen**, und dieses Verfahren heißt **k-Means**.\n\nSo finden Läden Kunden mit ähnlichem Geschmack und Biologen verwandte Zellen. Was eine Gruppe bedeutet, muss ein Mensch entscheiden. Und Vorsicht: Das Verfahren liefert auch dann Gruppen, wenn es gar keine gibt.',
        zh: '训练神经网络时有老师：每个例子都附有正确答案。这里没有。这叫**无监督学习**，这种方法叫 **k 均值**。\n\n商店用它找出口味相似的顾客，生物学家用它找出相近的细胞。每组意味着什么，得由人来判断。还要小心：就算根本没有分组，这个方法也会给出分组。',
        en: 'With the neural network there was a teacher: the right answer came with every example. Here there is none. This is called **unsupervised learning**, and this method is called **k-means**.\n\nThis is how shops find customers with similar taste and biologists related cells. What a group means has to be decided by a person. And beware: the method delivers groups even when there are none at all.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Drei Lieder einer Gruppe haben das Tempo 2, 3 und 7. Bei welchem Tempo steht ihre Fahne nach dem nächsten Schritt?',
            zh: '一组里三首歌的速度是 2、3 和 7。下一步后，它们的旗子在哪个速度上？',
            en: 'Three songs of a group have the speeds 2, 3 and 7. At which speed is their flag after the next step?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '3', zh: '3', en: '3' }, { de: '7', zh: '7', en: '7' }],
          answer: 0,
          explain: { de: 'Mittelwert: (2 + 3 + 7) : 3 = 4', zh: '平均值：(2 + 3 + 7) : 3 = 4', en: 'Mean: (2 + 3 + 7) : 3 = 4' }
        },
        {
          q: {
            de: 'Was unterscheidet unüberwachtes Lernen vom Lernen mit Lehrer?',
            zh: '无监督学习和有老师的学习有什么不同？',
            en: 'What distinguishes unsupervised learning from learning with a teacher?'
          },
          options: [
            { de: 'Es braucht keine Daten.', zh: '不需要数据。', en: 'It needs no data.' },
            { de: 'Es ist immer genauer.', zh: '总是更准确。', en: 'It is always more precise.' },
            { de: 'Es gibt keine vorgegebenen richtigen Antworten.', zh: '没有预先给出的正确答案。', en: 'There are no given right answers.' }
          ],
          answer: 2,
          explain: { de: 'Nur die Punkte selbst sind bekannt.', zh: '已知的只有这些点。', en: 'Only the points themselves are known.' }
        },
        {
          q: {
            de: 'Warum startet man k-Means mehrmals mit verschiedenen Fahnen?',
            zh: '为什么 k 均值要用不同的旗子位置多次开始？',
            en: 'Why is k-means started several times with different flags?'
          },
          options: [
            { de: 'Damit es schneller geht.', zh: '为了更快。', en: 'So that it goes faster.' },
            { de: 'Weil ein schlechter Start in einer schlechten Lösung enden kann.', zh: '因为不好的起点可能得到不好的结果。', en: 'Because a bad start can end in a bad solution.' },
            { de: 'Weil sich die Lieder dabei ändern.', zh: '因为歌曲会改变。', en: 'Because the songs change.' }
          ],
          answer: 1,
          explain: { de: 'Behalten wird das Ergebnis mit der kleinsten Summe.', zh: '留下总和最小的结果。', en: 'The result with the smallest sum is kept.' }
        }
      ]
    }
  ]
});
