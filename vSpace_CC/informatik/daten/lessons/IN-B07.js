/* IN-B07 · Minuszahlen aus Nullen und Einsen / 用 0 和 1 表示负数 / Negative numbers from zeros and ones */
Lab.lesson({
  id: 'IN-B07',
  requires: [{ src: 'sims/ring3d.js', module: true }],
  sim: () => Sims.ring3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { z: 0, vz: false, reset: true, locked: ['plus', 'minus', 'add', 'vz'] },
      text: {
        de: 'Mit vier Bits gibt es 16 Muster, von 0000 bis 1111. Das sind die Zahlen 0 bis 15. Wir legen sie auf einen **Ring**.\n\nAber wie schreibt ein Computer −3? Ein Minuszeichen hat er nicht, nur 0 und 1.',
        zh: '四个比特有 16 种图案，从 0000 到 1111，也就是 0 到 15。我们把它们摆成一个**圆环**。\n\n可是计算机怎样写 −3？它没有负号，只有 0 和 1。',
        en: 'With four bits there are 16 patterns, from 0000 to 1111. These are the numbers 0 to 15. We put them onto a **ring**.\n\nBut how does a computer write −3? It has no minus sign, only 0 and 1.'
      }
    },
    {
      type: 'task',
      sim: { z: 13, vz: false, reset: true, locked: ['minus', 'add', 'vz'] },
      text: {
        de: 'Der Zeiger steht auf 13. Zähle mit **+ 1** weiter. Was kommt nach 1111?',
        zh: '指针在 13。用 **+ 1** 继续数。1111 之后是什么？',
        en: 'The pointer is at 13. Go on counting with **+ 1**. What comes after 1111?'
      },
      goal: s => s.seen.includes('plus:15'),
      done: {
        de: 'Nach 15 kommt wieder **0**. Eigentlich wäre es 10000, aber für das fünfte Bit ist kein Platz. Es fällt weg, wie beim alten Kilometerzähler, der von 999999 auf 000000 springt.',
        zh: '15 之后又回到 **0**。本来应该是 10000，但第五个比特没有地方放，就丢掉了。就像老式里程表从 999999 跳回 000000。',
        en: 'After 15 comes **0** again. It should really be 10000, but there is no room for the fifth bit. It drops out, like in an old mileometer that jumps from 999999 to 000000.'
      }
    },
    {
      type: 'predict',
      sim: { z: 15, vz: false, hide: true, reset: true, locked: ['plus', 'minus', 'add', 'vz'] },
      text: {
        de: '1111 plus 1 ergibt 0000. Welche Zahl ergibt mit 1 zusammen null? Wenn 1111 eine **Minuszahl** sein soll, dann welche?',
        zh: '1111 加 1 得 0000。哪个数加 1 等于零？如果让 1111 表示一个**负数**，应该是哪个？',
        en: '1111 plus 1 gives 0000. Which number gives zero together with 1? If 1111 is to be a **negative number**, then which?'
      },
      options: [{ de: '−1', zh: '−1', en: '−1' }, { de: '−15', zh: '−15', en: '−15' }, { de: '−7', zh: '−7', en: '−7' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { z: 0, vz: true, reset: true, locked: ['plus', 'add', 'vz'] },
      text: {
        de: 'Jetzt lesen wir mit Vorzeichen. Geh von 0 aus rückwärts bis zur **−3**. Welches Muster hat sie?',
        zh: '现在按有符号数来读。从 0 往回走到 **−3**。它的图案是什么？',
        en: 'Now we read with a sign. Go backwards from 0 to **−3**. Which pattern does it have?'
      },
      goal: s => s.seen.includes('z:13:1'),
      done: {
        de: '−3 ist **1101**. Alle Muster, die mit 1 beginnen, sind jetzt Minuszahlen: von −8 bis −1. Das vorderste Bit zählt also −8 statt 8: −8 + 4 + 1 = −3.',
        zh: '−3 是 **1101**。所有以 1 开头的图案现在都是负数：从 −8 到 −1。最前面的比特代表 −8，而不是 8：−8 + 4 + 1 = −3。',
        en: '−3 is **1101**. All patterns that begin with 1 are now negative numbers: from −8 to −1. So the front bit counts −8 instead of 8: −8 + 4 + 1 = −3.'
      }
    },
    {
      type: 'predict',
      sim: { z: 5, vz: true, hide: true, reset: true, locked: ['plus', 'minus', 'add', 'vz'] },
      text: {
        de: 'Der Computer rechnet 0101 + 1101 ganz normal: Das gibt 1 0010. Das fünfte Bit fällt weg. Mit Vorzeichen gelesen, welche Aufgabe hat er gelöst?',
        zh: '计算机照常计算 0101 + 1101，得到 1 0010，第五个比特丢掉。按有符号数来读，它算的是哪道题？',
        en: 'The computer adds 0101 + 1101 quite normally: that gives 1 0010. The fifth bit drops out. Read with a sign, which sum has it solved?'
      },
      options: [
        { de: '5 + 13 = 18', zh: '5 + 13 = 18', en: '5 + 13 = 18' },
        { de: '5 + 5 = 10', zh: '5 + 5 = 10', en: '5 + 5 = 10' },
        { de: '5 + (−3) = 2', zh: '5 + (−3) = 2', en: '5 + (−3) = 2' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { z: 5, vz: true, reset: true, locked: ['plus', 'minus', 'vz'] },
      text: {
        de: 'Der Zeiger steht auf 5. Drücke **1101 addieren**: Das sind 13 Schritte vorwärts.',
        zh: '指针在 5。按下**加上 1101**：也就是向前走 13 步。',
        en: 'The pointer is at 5. Press **add 1101**: that is 13 steps forward.'
      },
      goal: s => s.seen.includes('add:5'),
      done: {
        de: 'Er landet auf **2**. Auf einem Ring mit 16 Plätzen sind 13 Schritte vor dasselbe wie 3 zurück. Der Computer braucht zum Abziehen also kein eigenes Rechenwerk: Er **addiert** einfach die Minuszahl.',
        zh: '它停在 **2**。在有 16 个位置的圆环上，向前 13 步和向后 3 步是一样的。所以计算机做减法不需要专门的电路：只要**加上**负数就行。',
        en: 'It lands on **2**. On a ring with 16 places, 13 steps forward are the same as 3 back. So the computer needs no arithmetic unit of its own for subtracting: it simply **adds** the negative number.'
      }
    },
    {
      type: 'explain',
      sim: { z: 7, vz: true, reset: true, locked: ['add'] },
      text: {
        de: 'Der Ring hat eine gefährliche Stelle, die gelbe Linie. Drücke **+ 1**, wenn der Zeiger auf 7 steht: Es kommt **−8**! Das nennt man **Überlauf**.\n\nEchte Computer haben 32 oder 64 Bits, da liegt die Stelle weit draußen. Aber 1996 ist die Rakete Ariane 5 abgestürzt, weil eine Zahl nicht mehr in 16 Bits passte.',
        zh: '圆环上有一个危险的地方，就是黄线。指针在 7 时按 **+ 1**：得到 **−8**！这叫**溢出**。\n\n真正的计算机用 32 或 64 个比特，这个位置离得很远。但在 1996 年，阿丽亚娜 5 型火箭坠毁，就是因为一个数在 16 个比特里放不下了。',
        en: 'The ring has a dangerous place, the yellow line. Press **+ 1** when the pointer is at 7: **−8** comes out! This is called **overflow**.\n\nReal computers have 32 or 64 bits, there the place lies far out. But in 1996 the rocket Ariane 5 crashed because a number no longer fitted into 16 bits.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Zahl ist 1110, mit Vorzeichen gelesen?', zh: '1110 按有符号数来读是多少？', en: 'Which number is 1110, read with a sign?' },
          options: [{ de: '14', zh: '14', en: '14' }, { de: '−2', zh: '−2', en: '−2' }, { de: '−6', zh: '−6', en: '−6' }],
          answer: 1,
          explain: { de: '−8 + 4 + 2 = −2', zh: '−8 + 4 + 2 = −2', en: '−8 + 4 + 2 = −2' }
        },
        {
          q: { de: 'Woran erkennt man in dieser Schreibweise eine Minuszahl?', zh: '在这种写法里，怎样认出负数？', en: 'How do you recognise a negative number in this notation?' },
          options: [
            { de: 'Sie hat mehr Einsen als Nullen.', zh: '1 比 0 多。', en: 'It has more ones than zeros.' },
            { de: 'Sie endet mit 1.', zh: '以 1 结尾。', en: 'It ends in 1.' },
            { de: 'Sie beginnt mit 1.', zh: '以 1 开头。', en: 'It begins with 1.' }
          ],
          answer: 2,
          explain: { de: 'Nur das vorderste Bit zählt negativ.', zh: '只有最前面的比特代表负值。', en: 'Only the front bit counts negatively.' }
        },
        {
          q: { de: 'Was ist 7 + 1 bei vier Bits mit Vorzeichen?', zh: '四个比特、有符号时，7 + 1 等于多少？', en: 'What is 7 + 1 with four bits and a sign?' },
          options: [{ de: '−8', zh: '−8', en: '−8' }, { de: '8', zh: '8', en: '8' }, { de: '0', zh: '0', en: '0' }],
          answer: 0,
          explain: { de: '0111 + 1 = 1000. Eine 8 gibt es hier nicht.', zh: '0111 + 1 = 1000。这里没有 8。', en: '0111 + 1 = 1000. There is no 8 here.' }
        }
      ]
    }
  ]
});
