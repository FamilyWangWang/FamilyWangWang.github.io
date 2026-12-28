/* IR-C01 · Logikgatter: wie ein Computer addiert / 逻辑门：计算机怎样做加法 / Logic gates: how a computer adds */
Lab.lesson({
  id: 'IR-C01',
  requires: [{ src: 'sims/gatter3d.js', module: true }],
  sim: () => Sims.gatter3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gatter', typ: 'u', a: true, b: false, reset: true, locked: ['typ', 'a', 'b'] },
      text: {
        de: 'In einem Prozessor stecken Milliarden winziger Schalter, die **Transistoren**. Ein paar davon zusammen bilden ein **Gatter**. Es bekommt zwei Signale, 0 oder 1, und gibt eins heraus.\n\nMehr als diese einfachen Bausteine braucht es nicht, um zu rechnen. Heute baust du daraus eine Rechenmaschine.',
        zh: '处理器里有几十亿个微小的开关——**晶体管**。几个晶体管组成一个**逻辑门**。它接收两个信号（0 或 1），输出一个。\n\n要计算，只需要这些简单的积木。今天你就用它们搭一台计算器。',
        en: 'In a processor there are billions of tiny switches, the **transistors**. A few of them together form a **gate**. It receives two signals, 0 or 1, and puts out one.\n\nNothing more than these simple building blocks is needed to calculate. Today you will build a calculating machine from them.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'gatter', typ: 'x', a: false, b: false, reset: true, locked: ['typ'] },
      text: {
        de: 'UND und ODER kennst du vielleicht schon. Neu ist **XOR**. Prüfe alle **vier** Kombinationen. Wann leuchtet die Lampe?',
        zh: '“与”和“或”你也许已经认识，新的是 **XOR（异或）**。检查全部**四种**组合。灯什么时候亮？',
        en: 'You may already know AND and OR. New is **XOR**. Check all **four** combinations. When does the lamp light up?'
      },
      goal: s => ['00', '01', '10', '11'].every(x => s.seen.includes('g:x:' + x)),
      done: {
        de: 'Nur wenn die Eingänge **verschieden** sind. XOR heißt „entweder oder“: genau einer, nicht beide.',
        zh: '只有两个输入**不同**时才亮。XOR 的意思是“要么……要么”：恰好一个，而不是两个都是。',
        en: 'Only when the inputs are **different**. XOR means "either or": exactly one, not both.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'halb', a: true, b: true, hide: true, locked: ['a', 'b'] },
      text: {
        de: 'Jetzt addieren wir. Im Zweiersystem gibt es nur 0 und 1. Was ist dort **1 + 1**?',
        zh: '现在来做加法。二进制里只有 0 和 1。那么 **1 + 1** 等于多少？',
        en: 'Now we add. In the binary system there are only 0 and 1. What is **1 + 1** there?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '11', zh: '11', en: '11' }, { de: '10', zh: '10', en: '10' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'halb', a: false, b: false, reset: true },
      text: {
        de: 'Rechne alle vier Aufgaben: 0 + 0, 0 + 1, 1 + 0 und **1 + 1**. Welches Gatter liefert welche Stelle?',
        zh: '算完四道题：0 + 0、0 + 1、1 + 0 和 **1 + 1**。哪个门给出哪一位？',
        en: 'Work out all four sums: 0 + 0, 0 + 1, 1 + 0 and **1 + 1**. Which gate supplies which place?'
      },
      goal: s => ['00', '01', '10', '11'].every(x => s.seen.includes('h:' + x)),
      done: {
        de: 'XOR liefert die Einerstelle, UND den **Übertrag** in die Zweierstelle. 1 + 1 = 10 heißt: ein Zweier, kein Einer. Diese Schaltung aus nur zwei Gattern heißt **Halbaddierer**.',
        zh: 'XOR 给出个位，“与”给出向高位的**进位**。1 + 1 = 10 意思是：一个 2，没有 1。这个只有两个门的电路叫**半加器**。',
        en: 'XOR supplies the ones place, AND the **carry** into the twos place. 1 + 1 = 10 means: one two, no ones. This circuit of only two gates is called a **half adder**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vier', x: 7, y: 1, hide: true, locked: ['x', 'y'] },
      text: {
        de: 'Vier Addierer nebeneinander rechnen mit vier Stellen. Jeder reicht seinen Übertrag nach links weiter. Bei **7 + 1**, also 0111 + 0001: Wie oft entsteht ein Übertrag?',
        zh: '四个加法器并排，计算四位数，每个都把进位传给左边。算 **7 + 1**，即 0111 + 0001：会产生几次进位？',
        en: 'Four adders side by side calculate with four places. Each passes its carry on to the left. For **7 + 1**, that is 0111 + 0001: how many times does a carry arise?'
      },
      options: [{ de: 'gar nicht', zh: '没有', en: 'not at all' }, { de: 'dreimal', zh: '三次', en: 'three times' }, { de: 'einmal', zh: '一次', en: 'once' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'vier', x: 0, y: 0, reset: true },
      text: {
        de: 'Prüfe **7 + 1**. Rechne danach die größte Aufgabe, die diese Maschine kann: **15 + 15**.',
        zh: '验证 **7 + 1**。然后算这台机器能做的最大的题：**15 + 15**。',
        en: 'Check **7 + 1**. Then work out the largest sum this machine can do: **15 + 15**.'
      },
      goal: s => (s.seen.includes('v:7:1') || s.seen.includes('v:1:7')) && s.seen.includes('v:15:15'),
      done: {
        de: 'Bei 7 + 1 läuft der Übertrag wie eine Reihe Dominosteine durch die Einer, Zweier und Vierer. Genauso wie bei 999 + 1. Und 15 + 15 = 30 passt nur, weil links eine fünfte Lampe wartet.',
        zh: '算 7 + 1 时，进位像多米诺骨牌一样依次穿过 1 位、2 位和 4 位，就像 999 + 1 一样。15 + 15 = 30 之所以放得下，是因为左边有第五盏灯。',
        en: 'With 7 + 1 the carry runs through the ones, twos and fours like a row of dominoes. Just as with 999 + 1. And 15 + 15 = 30 fits only because a fifth lamp is waiting on the left.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'vier', x: 11, y: 6, locked: ['x', 'y'] },
      text: {
        de: 'Dein Handy rechnet mit **64** Stellen statt mit vier, und das Milliarden Mal in der Sekunde. Subtrahieren, Malnehmen und Vergleichen lassen sich ebenfalls aus Gattern bauen.\n\nEin Computer versteht dabei nichts. Er lässt Strom durch Schalter laufen, und wir haben sie so angeordnet, dass am Ende die richtige Zahl leuchtet.',
        zh: '你的手机不是用四位，而是用 **64** 位计算，每秒几十亿次。减法、乘法和比较同样可以用逻辑门搭出来。\n\n计算机其实什么都不懂。它只是让电流通过开关，而我们把开关排列得恰到好处，最后亮起来的正是正确的数。',
        en: 'Your phone calculates with **64** places instead of four, and billions of times a second. Subtracting, multiplying and comparing can also be built from gates.\n\nA computer understands nothing while doing so. It lets current run through switches, and we have arranged them so that in the end the right number lights up.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Beide Eingänge sind 1. Welches Gatter gibt 0 aus?', zh: '两个输入都是 1。哪个门输出 0？', en: 'Both inputs are 1. Which gate puts out 0?' },
          options: [{ de: 'XOR', zh: 'XOR（异或）', en: 'XOR' }, { de: 'UND', zh: '与', en: 'AND' }, { de: 'ODER', zh: '或', en: 'OR' }],
          answer: 0,
          explain: { de: 'XOR will genau eine 1.', zh: 'XOR 要求恰好一个 1。', en: 'XOR wants exactly one 1.' }
        },
        {
          q: { de: 'Was ist binär 0101 + 0011?', zh: '二进制 0101 + 0011 等于多少？', en: 'What is 0101 + 0011 in binary?' },
          options: [{ de: '0112', zh: '0112', en: '0112' }, { de: '1000', zh: '1000', en: '1000' }, { de: '0110', zh: '0110', en: '0110' }],
          answer: 1,
          explain: { de: '5 + 3 = 8, und 8 ist binär 1000.', zh: '5 + 3 = 8，8 的二进制是 1000。', en: '5 + 3 = 8, and 8 is 1000 in binary.' }
        },
        {
          q: {
            de: 'Warum genügt für die Einerstelle ein Halbaddierer, für die Zweierstelle aber nicht?',
            zh: '为什么个位用半加器就够，而 2 位却不够？',
            en: 'Why is a half adder enough for the ones place but not for the twos place?'
          },
          options: [
            { de: 'Zweier sind schwerer als Einer.', zh: '2 比 1 重。', en: 'Twos are heavier than ones.' },
            { de: 'Die Zweierstelle ist öfter 0.', zh: '2 位更常为 0。', en: 'The twos place is 0 more often.' },
            {
              de: 'Dort kann ein dritter Wert dazukommen: der Übertrag von rechts.',
              zh: '那里可能还有第三个数：右边来的进位。',
              en: 'A third value can be added there: the carry from the right.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Der Baustein dafür heißt Volladdierer und hat drei Eingänge.',
            zh: '为此要用有三个输入的全加器。',
            en: 'The building block for this is called a full adder and has three inputs.'
          }
        }
      ]
    }
  ]
});
