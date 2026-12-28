/* IN-C11 · Das billigste Netz: Kabel für sieben Dörfer / 最便宜的网络：给七个村庄铺电缆 / The cheapest network: cables for seven villages */
Lab.lesson({
  id: 'IN-C11',
  requires: [{ src: 'sims/kabel3d.js', module: true }],
  sim: () => Sims.kabel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'form', form: 'alle', hide: true, reset: true, locked: ['form'] },
      text: {
        de: 'Sieben Dörfer sollen schnelles Internet bekommen. Zwischen manchen kann man ein Kabel legen. Die Zahl an der Linie sagt, was es kostet, in **tausend Euro**.\n\nEs reicht, wenn jedes Dorf irgendwie mit jedem verbunden ist, auch über Umwege. Wie baut man das möglichst billig?',
        zh: '七个村庄要通高速互联网。有些村庄之间可以铺电缆，线上的数字是费用，单位是**千欧元**。\n\n只要每个村庄都能以某种方式连到别的村庄就行，绕路也可以。怎样建最便宜？',
        en: 'Seven villages are to get fast internet. Between some of them a cable can be laid. The number on the line says what it costs, in **thousand euros**.\n\nIt is enough if every village is somehow connected with every other, even by detours. How do you build this as cheaply as possible?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'form', form: 'alle', reset: true },
      text: {
        de: 'Vergleiche: **alle Kabel** bauen oder **nur einen Ring**.',
        zh: '比较一下：建**所有电缆**，还是**只建一个环**。',
        en: 'Compare: building **all the cables** or **only a ring**.'
      },
      goal: s => s.seen.includes('f:alle') && s.seen.includes('f:ring'),
      done: {
        de: 'Alle 11 Kabel kosten 439 000 €, der Ring mit 7 Kabeln nur 266 000 €. Und trotzdem ist jedes Dorf erreichbar. Geht es noch billiger?',
        zh: '全部 11 根要 439 000 欧元，7 根的环只要 266 000 欧元，而每个村庄照样能连上。还能更便宜吗？',
        en: 'All 11 cables cost €439,000, the ring with 7 cables only €266,000. And still every village can be reached. Can it be cheaper still?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regel', schritt: 0, hide: true, locked: ['schritt'] },
      text: {
        de: 'Wie viele Kabel braucht man **mindestens**, um sieben Dörfer zu verbinden?',
        zh: '要把七个村庄连起来，**至少**需要几根电缆？',
        en: 'How many cables do you need **at least** to connect seven villages?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '7', zh: '7', en: '7' }, { de: '12', zh: '12', en: '12' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'regel', schritt: 0, reset: true },
      text: {
        de: 'Eine einfache Regel: **Nimm immer das billigste Kabel, das übrig ist. Schließt es einen Ring, lass es weg.** Geh alle Kabel durch.',
        zh: '一条简单规则：**总是取剩下的最便宜的电缆。如果它会闭合成环，就不建。**把所有电缆都过一遍。',
        en: 'A simple rule: **Always take the cheapest cable that is left. If it closes a ring, leave it out.** Go through all the cables.'
      },
      goal: s => s.seen.includes('s:11'),
      done: {
        de: 'Sechs Kabel für **215 000 €**. Am Anfang gibt es 7 getrennte Teile, und jedes gebaute Kabel verbindet zwei davon. Nach 6 Kabeln ist alles ein Stück. Ein Kabel, das einen Ring schließt, verbindet nur, was schon verbunden ist.',
        zh: '六根电缆，**215 000 欧元**。一开始有 7 个分开的部分，每建一根就把两个部分连在一起，6 根之后全连成一片。会闭合成环的电缆，连接的是本来就连着的地方。',
        en: 'Six cables for **€215,000**. At the beginning there are 7 separate parts, and every cable that is built joins two of them. After 6 cables everything is one piece. A cable that closes a ring only connects what is already connected.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'alle', hide: true, reset: true, locked: ['pruef'] },
      text: {
        de: 'Die Regel ist **gierig**: Sie nimmt immer, was gerade am billigsten ist. Beim Rucksack ging das schief. Es gibt hier 144 verschiedene Netze mit 6 Kabeln. Ist eines davon billiger als 215 000 €?',
        zh: '这条规则是**贪心**的：总拿眼前最便宜的。装背包时它失败了。这里一共有 144 种不同的 6 根电缆的网络。其中有比 215 000 欧元更便宜的吗？',
        en: 'The rule is **greedy**: it always takes what is cheapest at the moment. With the rucksack that went wrong. Here there are 144 different networks with 6 cables. Is one of them cheaper than €215,000?'
      },
      options: [
        { de: 'Ja, viele', zh: '有，很多', en: 'Yes, many' },
        { de: 'Ja, genau eines', zh: '有，恰好一种', en: 'Yes, exactly one' },
        { de: 'Nein, keines', zh: '没有', en: 'No, none' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'alle', reset: true },
      text: { de: 'Lass den Computer **alle Netze durchrechnen**.', zh: '让计算机**把所有网络都算一遍**。', en: 'Let the computer **work out all the networks**.' },
      goal: s => s.seen.includes('pruef'),
      done: {
        de: 'Das billigste kostet wirklich 215 000 €, das teuerste 267 000 €. Bei dieser Aufgabe ist gierig **immer** das Beste, nicht nur hier. Das kann man beweisen.',
        zh: '最便宜的确实是 215 000 欧元，最贵的是 267 000 欧元。在这个问题里，贪心**总是**最好的，不只是这一次，而且可以证明。',
        en: 'The cheapest really costs €215,000, the most expensive €267,000. In this task greedy is **always** the best, not only here. This can be proved.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'regel', schritt: 11 },
      text: {
        de: 'Ein Netz ohne Ringe heißt **Baum**, und das billigste ist der **minimale Spannbaum**. Ein erstes Verfahren dafür fand man schon 1926, für Stromleitungen in Mähren.\n\nBillig hat aber einen Preis: Reißt im Baum **ein** Kabel, zerfällt das Netz in zwei Teile. Im Ring gibt es dann noch den Weg andersherum. Wichtige Netze bekommen deshalb ein paar Kabel mehr.',
        zh: '没有环的网络叫做**树**，最便宜的叫**最小生成树**。早在 1926 年，就有人为摩拉维亚的输电线路找到了第一种求法。\n\n便宜也有代价：树里只要断**一根**，网络就分成两半。而在环里，还能从另一边绕过去。所以重要的网络会多铺几根。',
        en: 'A network without rings is called a **tree**, and the cheapest one is the **minimum spanning tree**. A first method for it was found as early as 1926, for power lines in Moravia.\n\nBut cheapness has a price: if **one** cable breaks in the tree, the network falls into two parts. In a ring there is still the way round the other side. That is why important networks get a few more cables.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Kabel hat ein Baum mit 20 Dörfern?', zh: '有 20 个村庄的树有几根电缆？', en: 'How many cables does a tree with 20 villages have?' },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '19', zh: '19', en: '19' }, { de: '21', zh: '21', en: '21' }],
          answer: 1,
          explain: { de: 'Immer eines weniger als Dörfer.', zh: '总比村庄数少一。', en: 'Always one fewer than villages.' }
        },
        {
          q: { de: 'Wann lässt die Regel ein Kabel weg?', zh: '规则什么时候不建一根电缆？', en: 'When does the rule leave out a cable?' },
          options: [
            { de: 'wenn es teurer ist als das vorige', zh: '比前一根贵时', en: 'when it is more expensive than the previous one' },
            { de: 'wenn es ein anderes Kabel kreuzt', zh: '和另一根交叉时', en: 'when it crosses another cable' },
            { de: 'wenn seine beiden Dörfer schon verbunden sind', zh: '两端的村庄已经连通时', en: 'when its two villages are already connected' }
          ],
          answer: 2,
          explain: { de: 'Dann würde es einen Ring schließen.', zh: '那样会闭合成环。', en: 'Then it would close a ring.' }
        },
        {
          q: { de: 'In einem Baum reißt ein Kabel. Was passiert?', zh: '树形网络里断了一根电缆。会怎样？', en: 'In a tree one cable breaks. What happens?' },
          options: [
            { de: 'Das Netz zerfällt in genau zwei Teile.', zh: '网络正好分成两部分。', en: 'The network falls into exactly two parts.' },
            { de: 'Nichts, es gibt einen Umweg.', zh: '没事，可以绕路。', en: 'Nothing, there is a detour.' },
            { de: 'Alle Dörfer sind einzeln abgeschnitten.', zh: '所有村庄都各自孤立。', en: 'All the villages are cut off one by one.' }
          ],
          answer: 0,
          explain: { de: 'Umwege gibt es nur mit Ringen.', zh: '有环才有绕路。', en: 'There are detours only with rings.' }
        }
      ]
    }
  ]
});
