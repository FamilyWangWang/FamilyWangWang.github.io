/* IN-D03 · Der Würfel, der Fehler repariert / 会修复错误的立方体 / The cube that repairs errors */
Lab.lesson({
  id: 'IN-D03',
  requires: [{ src: 'sims/hamming3d.js', module: true }],
  sim: () => Sims.hamming3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wuerfel', x: false, y: false, z: false, hide: true, reset: true, locked: ['x', 'y', 'z'] },
      text: {
        de: 'Eine Raumsonde funkt ein [[bit|Bit]], und Rauschen kippt es manchmal um. Nachfragen dauert Stunden. Besser wäre eine Nachricht, die sich **selbst repariert**.\n\nIdee: Schicke jedes Bit dreimal. Statt 0 sendest du **000**, statt 1 sendest du **111**. Jedes Wort aus drei Bits ist eine Ecke dieses Würfels. Kippt ein Bit um, wandert das Wort eine Kante weiter.',
        zh: '太空探测器用无线电发送一个[[bit|比特]]，噪声有时会把它翻转。再问一次要好几个小时。最好是消息能**自我修复**。\n\n办法：每个比特发三遍。0 发成 **000**，1 发成 **111**。每个三位的词就是这个立方体的一个顶点。翻转一位，词就沿一条棱移动一步。',
        en: 'A space probe radios a [[bit|bit]], and noise sometimes flips it. Asking again takes hours. A message that **repairs itself** would be better.\n\nIdea: send every bit three times. Instead of 0 you send **000**, instead of 1 you send **111**. Every word of three bits is a corner of this cube. If one bit flips, the word moves along one edge.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', x: false, y: false, z: false, reset: true },
      text: {
        de: 'Der Empfänger wählt immer die **nähere** gültige Ecke. Besuche alle sechs ungültigen Wörter und sieh, wohin sie gehören.',
        zh: '接收方总是选**更近的**有效顶点。走遍六个无效的词，看看它们各归哪边。',
        en: 'The receiver always chooses the **nearer** valid corner. Visit all six invalid words and see where they belong.'
      },
      goal: s => ['001', '010', '100', '110', '101', '011'].every(w => s.seen.includes('w:' + w)),
      done: {
        de: 'Jede gültige Ecke hat drei Nachbarn, und keiner gehört beiden. 000 und 111 liegen **drei** Kanten auseinander. Diesen Abstand nennt man **Hamming-Abstand**. Ein einzelner Fehler wird so immer richtig repariert.',
        zh: '每个有效顶点有三个邻居，没有一个同时属于两边。000 和 111 相距**三**条棱，这个距离叫**汉明距离**。所以单个错误总能被正确修复。',
        en: 'Every valid corner has three neighbours, and none belongs to both. 000 and 111 lie **three** edges apart. This is called the **Hamming distance**. So a single error is always repaired correctly.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', x: true, y: true, z: true, hide: true, reset: true, locked: ['x', 'y', 'z'] },
      text: {
        de: 'Gesendet wird 111, aber **zwei** Bits kippen um. Was macht der Empfänger?',
        zh: '发送的是 111，但有**两**位翻转了。接收方会怎样？',
        en: '111 is sent, but **two** bits flip. What does the receiver do?'
      },
      options: [
        { de: 'Er repariert richtig zu 111.', zh: '正确修复成 111。', en: 'It repairs correctly to 111.' },
        { de: 'Er merkt, dass zwei Fehler passiert sind.', zh: '发现出了两个错。', en: 'It notices that two errors have happened.' },
        { de: 'Er „repariert“ falsch zu 000.', zh: '错误地“修复”成 000。', en: 'It wrongly “repairs” to 000.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'ringe', f: 0, reset: true, locked: ['f'] },
      text: {
        de: 'Dreimal senden ist teuer. Richard Hamming fand 1950 etwas Besseres: **vier** Datenbits und nur **drei** Prüfbits.\n\nLege die Bits in drei Ringe A, B und C. Die Datenbits liegen dort, wo sich Ringe überschneiden, die Prüfbits (schwarzer Rand) jeweils in nur einem Ring. Sie werden so gewählt, dass in **jedem Ring die Zahl der Einsen gerade** ist.',
        zh: '发三遍太费了。1950 年，理查德·汉明想出更好的办法：**四**个数据位只配**三**个校验位。\n\n把各位放进 A、B、C 三个环。数据位在环的重叠处，校验位（黑边）各只在一个环里。它们的取值要使**每个环里 1 的个数都是偶数**。',
        en: 'Sending three times is expensive. In 1950 Richard Hamming found something better: **four** data bits and only **three** check bits.\n\nPut the bits into three rings A, B and C. The data bits lie where rings overlap, the check bits (black rim) in only one ring each. They are chosen so that **in every ring the number of ones is even**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ringe', f: 0, hide: true, reset: true, locked: ['f'] },
      text: {
        de: 'Genau ein Bit wurde gestört. Beim Empfänger ist die Zahl der Einsen in **allen drei** Ringen ungerade. Welches Bit ist falsch?',
        zh: '恰好有一位出错。接收方发现**三个**环里 1 的个数都是奇数。哪一位错了？',
        en: 'Exactly one bit was disturbed. At the receiver the number of ones is odd in **all three** rings. Which bit is wrong?'
      },
      options: [
        { de: 'das in der Mitte, das in allen Ringen liegt', zh: '正中间那一位，它在三个环里', en: 'the one in the middle, which lies in all rings' },
        { de: 'eines der drei Prüfbits', zh: '三个校验位之一', en: 'one of the three check bits' },
        { de: 'Das lässt sich nicht sagen.', zh: '无法判断。', en: 'That cannot be said.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ringe', f: 0, reset: true },
      text: {
        de: 'Störe nacheinander alle sieben Stellen. Achte darauf, welche Ringe klagen.',
        zh: '依次弄错七个位置，注意哪些环会报错。',
        en: 'Disturb all seven places one after the other. Watch which rings complain.'
      },
      goal: s => [1, 2, 3, 4, 5, 6, 7].every(i => s.seen.includes('f:' + i)),
      done: {
        de: 'Jede Stelle löst ein anderes Muster aus. Drei Ringe können 2³ = 8 Muster zeigen: sieben Fehlerstellen und „alles gut“. Kein Muster bleibt ungenutzt! Zählt man A als 1, B als 2 und C als 4 und addiert die klagenden Ringe, erhält man sogar direkt die **Nummer** der falschen Stelle.',
        zh: '每个位置引起的图案都不同。三个环能显示 2³ = 8 种图案：七个出错位置加上“一切正常”，一种也没浪费！把 A 算作 1、B 算作 2、C 算作 4，将报错的环相加，甚至直接得到出错位置的**编号**。',
        en: 'Every place triggers a different pattern. Three rings can show 2³ = 8 patterns: seven places of error and “all is well”. No pattern is left unused! If you count A as 1, B as 2 and C as 4 and add the complaining rings, you even get the **number** of the wrong place directly.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rate', p: 5, reset: true },
      text: {
        de: 'Was bringt das? Vergleiche bei **1 %** und bei **10 %** Fehlern pro Bit, wie oft vier Datenbits falsch ankommen.',
        zh: '效果如何？比较每位出错概率为 **1 %** 和 **10 %** 时，四个数据位传错的频率。',
        en: 'What good is it? Compare how often four data bits arrive wrong at **1 %** and at **10 %** errors per bit.'
      },
      goal: s => s.seen.includes('p:1') && s.seen.includes('p:10'),
      done: {
        de: 'Bei 1 % fällt die Fehlerquote von 3,9 % auf 0,2 %, mit nur 7 statt 12 Bits. Dreifaches Senden ist noch etwas sicherer, braucht aber viel mehr Platz. Bei 10 % hilft Hamming nur noch wenig, denn dann treten oft zwei Fehler auf einmal auf.',
        zh: '1 % 时，错误率从 3.9 % 降到 0.2 %，只用 7 位而不是 12 位。发三遍还要更安全一点，但占的位置多得多。10 % 时汉明码帮助不大，因为常常同时出两个错。',
        en: 'At 1 % the error rate falls from 3.9 % to 0.2 %, with only 7 instead of 12 bits. Sending three times is a little safer still but needs much more room. At 10 % Hamming helps only a little, because then two errors often happen at once.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei gültige Wörter unterscheiden sich in mindestens fünf Bits. Wie viele Fehler kann man dann sicher reparieren?',
            zh: '任意两个有效词至少相差五位。能可靠地修复几个错误？',
            en: 'Any two valid words differ in at least five bits. How many errors can then be repaired for certain?'
          },
          options: [{ de: 'einen', zh: '一个', en: 'one' }, { de: 'zwei', zh: '两个', en: 'two' }, { de: 'fünf', zh: '五个', en: 'five' }],
          answer: 1,
          explain: {
            de: 'Nach zwei Fehlern liegt das Wort noch näher am Original (2) als an jedem anderen (3).',
            zh: '出两个错后，词离原词（2）仍比离其他任何词（3）更近。',
            en: 'After two errors the word is still nearer to the original (2) than to any other (3).'
          }
        },
        {
          q: {
            de: 'Beim Hamming-Code klagen nur die Ringe A und C (Werte 1 und 4), und es ist höchstens ein Bit falsch. Welche Stelle ist es?',
            zh: '汉明码中只有 A 环和 C 环（值为 1 和 4）报错，且最多错一位。是第几位？',
            en: 'In the Hamming code only rings A and C (values 1 and 4) complain, and at most one bit is wrong. Which place is it?'
          },
          options: [{ de: 'Stelle 3', zh: '第 3 位', en: 'place 3' }, { de: 'Stelle 4', zh: '第 4 位', en: 'place 4' }, { de: 'Stelle 5', zh: '第 5 位', en: 'place 5' }],
          answer: 2,
          explain: { de: '1 + 4 = 5', zh: '1 + 4 = 5', en: '1 + 4 = 5' }
        },
        {
          q: {
            de: 'Mit vier Prüfbits: Wie viele Bits kann ein Wort insgesamt höchstens haben, damit jeder Einzelfehler gefunden wird?',
            zh: '用四个校验位时，一个词最多总共有多少位，才能找出每一个单独的错误？',
            en: 'With four check bits: how many bits in total can a word have at most so that every single error is found?'
          },
          options: [{ de: '15', zh: '15', en: '15' }, { de: '8', zh: '8', en: '8' }, { de: '31', zh: '31', en: '31' }],
          answer: 0,
          explain: {
            de: '2⁴ = 16 Muster, eines davon heißt „kein Fehler“. Es bleiben 15 Stellen, davon 11 für Daten.',
            zh: '2⁴ = 16 种图案，其中一种表示“没有错误”。剩下 15 个位置，其中 11 个放数据。',
            en: '2⁴ = 16 patterns, one of them means “no error”. That leaves 15 places, 11 of them for data.'
          }
        }
      ]
    }
  ]
});
