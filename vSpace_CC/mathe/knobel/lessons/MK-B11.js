/* MK-B11 · Warum die Quersumme entscheidet / 为什么看数字之和 / Why the digit sum decides */
Lab.lesson({
  id: 'MK-B11',
  requires: [{ src: 'sims/quersumme3d.js', module: true }],
  sim: () => Sims.quersumme3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'neun', h: 2, z: 3, e: 4 },
      text: {
        de: '„Eine Zahl ist durch 9 teilbar, wenn ihre **Quersumme** durch 9 teilbar ist.“ Die Quersumme ist die Summe der Ziffern. Diese Regel kennst du vielleicht. Aber **warum** stimmt sie?\n\nHier liegt 234 aus Platten, Stangen und Würfeln. In jeder Hunderterplatte ist **ein** Würfel rot, in jeder Zehnerstange auch.',
        zh: '“如果各位**数字之和**能被 9 整除，这个数就能被 9 整除。”这条规则你也许学过。但**为什么**成立？\n\n这里用板、条和方块摆出了 234。每块百板里有**一个**红方块，每根十条里也有一个。',
        en: '“A number is divisible by 9 if its **digit sum** is divisible by 9.” The digit sum is the sum of the digits. You may know this rule. But **why** is it true?\n\nHere 234 is laid out with plates, rods and cubes. In every plate of a hundred **one** cube is red, in every rod of ten as well.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'neun', h: 2, z: 3, e: 4, hide: true, locked: ['h', 'z', 'e'] },
      text: {
        de: 'Eine Platte ist 99 + 1, eine Stange 9 + 1. Man legt alles, was blau ist, in Neunerpakete. Was bleibt bei **234** übrig?',
        zh: '一块板是 99 + 1，一根条是 9 + 1。把蓝色的都按九个一包装好。**234** 会剩下什么？',
        en: 'A plate is 99 + 1, a rod is 9 + 1. Everything that is blue is put into packets of nine. What is left over for **234**?'
      },
      options: [
        { de: '2 + 3 + 4 = 9 rote Würfel', zh: '2 + 3 + 4 = 9 个红方块', en: '2 + 3 + 4 = 9 red cubes' },
        { de: 'nur die 4 Einer', zh: '只有 4 个一', en: 'only the 4 ones' },
        { de: '20 + 3 = 23 rote Würfel', zh: '20 + 3 = 23 个红方块', en: '20 + 3 = 23 red cubes' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'neun', h: 2, z: 3, e: 4, reset: true },
      text: {
        de: 'Finde **drei verschiedene** dreistellige Zahlen (oder kleinere), die durch 9 teilbar sind. Der Rest muss 0 sein.',
        zh: '找出**三个不同**的、能被 9 整除的数（最多三位）。余数必须是 0。',
        en: 'Find **three different** numbers of up to three digits that are divisible by 9. The remainder must be 0.'
      },
      goal: s => s.seen.filter(x => x.startsWith('n:')).length >= 3,
      done: {
        de: 'Rot ist immer genau die Quersumme: aus jeder Platte 1, aus jeder Stange 1 und alle Einer. Der blaue Teil geht **immer** durch 9.\n\nDeshalb hat eine Zahl beim Teilen durch 9 **denselben Rest** wie ihre Quersumme. Das ist mehr, als die Regel sagt.',
        zh: '红色的总数正好就是数字之和：每块板 1 个，每根条 1 个，加上所有的一。蓝色部分**总能**被 9 整除。\n\n所以一个数除以 9 的余数，与它的数字之和除以 9 的**余数相同**。这比原来的规则说得更多。',
        en: 'Red is always exactly the digit sum: 1 from every plate, 1 from every rod and all the ones. The blue part is **always** divisible by 9.\n\nSo on division by 9 a number has **the same remainder** as its digit sum. That is more than the rule says.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'neun', h: 5, z: 1, e: 0, hide: true, locked: ['h', 'z', 'e'] },
      text: {
        de: 'Der blaue Teil besteht aus 99ern und 9ern. Für welche Zahl klappt **derselbe** Beweis auch?',
        zh: '蓝色部分由 99 和 9 组成。**同样的**证明对哪个数也成立？',
        en: 'The blue part consists of 99s and 9s. For which number does **the same** proof work too?'
      },
      options: [{ de: 'für 7', zh: '7', en: 'for 7' }, { de: 'für 3', zh: '3', en: 'for 3' }, { de: 'für 6', zh: '6', en: 'for 6' }],
      answer: 1
    },
    {
      type: 'predict',
      sim: { teil: 'mischen', m: 472, hide: true, locked: ['m'] },
      text: {
        de: 'Nimm 742 und stelle die Ziffern um, zum Beispiel zu 472. Was gilt für den **Unterschied** der beiden Zahlen?',
        zh: '把 742 的数字换个顺序，例如变成 472。两个数的**差**有什么特点？',
        en: 'Take 742 and rearrange the digits, for example to 472. What is true for the **difference** of the two numbers?'
      },
      options: [
        { de: 'Er ist immer 270.', zh: '总是 270。', en: 'It is always 270.' },
        { de: 'Er ist immer gerade.', zh: '总是偶数。', en: 'It is always even.' },
        { de: 'Er ist immer durch 9 teilbar.', zh: '总能被 9 整除。', en: 'It is always divisible by 9.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'mischen', m: 472, reset: true },
      text: { de: 'Probiere **alle fünf** anderen Reihenfolgen.', zh: '试试**全部五种**其他顺序。', en: 'Try **all five** other orders.' },
      goal: s => s.seen.filter(x => x.startsWith('m:')).length >= 5,
      done: {
        de: 'Beide Zahlen haben dieselbe Quersumme, also denselben Rest bei 9. Beim Abziehen hebt sich der Rest auf. Der Unterschied ist immer durch 9 teilbar.\n\nEin bekannter Trick im Rechnungswesen: Fehlt ein Betrag, der durch 9 teilbar ist, hat man vielleicht **zwei Ziffern vertauscht**.',
        zh: '两个数的数字之和相同，所以除以 9 的余数相同。相减时余数抵消，差总能被 9 整除。\n\n会计中有个著名的小窍门：如果账目的差额能被 9 整除，也许是**写反了两个数字**。',
        en: 'Both numbers have the same digit sum, so the same remainder for 9. When you subtract, the remainder cancels. The difference is always divisible by 9.\n\nA well-known trick in bookkeeping: if an amount divisible by 9 is missing, perhaps **two digits were swapped**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'elf', h: 3, z: 5, e: 2 },
      text: {
        de: '**Geht das auch mit 11?** 99 ist durch 11 teilbar, also bleibt von einer Platte wieder **1** übrig.\n\nEine Stange hat 10 Würfel, das ist **11 − 1**. Hier **fehlt** einer, gezeigt als durchsichtiger Würfel. Die Zehner zählen darum mit **minus**: 3 − 5 + 2 = 0.',
        zh: '**11 也能这样吗？** 99 能被 11 整除，所以一块板仍然剩下 **1**。\n\n一根条有 10 个方块，也就是 **11 − 1**。这里**缺**一个，用透明方块表示。所以十位要算**负**的：3 − 5 + 2 = 0。',
        en: '**Does it work with 11 too?** 99 is divisible by 11, so again **1** is left over from a plate.\n\nA rod has 10 cubes, that is **11 − 1**. Here one is **missing**, shown as a transparent cube. So the tens count with **minus**: 3 − 5 + 2 = 0.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'elf', h: 3, z: 5, e: 4, reset: true },
      text: {
        de: 'Finde **drei** dreistellige Zahlen, die durch 11 teilbar sind (Hunderter und Zehner nicht 0).',
        zh: '找出**三个**能被 11 整除的三位数（百位和十位不为 0）。',
        en: 'Find **three** three-digit numbers that are divisible by 11 (hundreds and tens not 0).'
      },
      goal: s => s.seen.filter(x => x.startsWith('e:')).length >= 3,
      done: {
        de: 'Rechne Hunderter − Zehner + Einer. Kommt 0 oder 11 heraus, ist die Zahl durch 11 teilbar. Ein Beispiel mit 11 ist 517: 5 − 1 + 7 = 11, und 517 = 47 · 11.\n\n**Die Idee dahinter:** Zerlege die Stellenwerte so, dass der größte Teil aufgeht, und betrachte nur den Rest.',
        zh: '计算 百位 − 十位 + 个位。如果得到 0 或 11，这个数就能被 11 整除。得到 11 的例子是 517：5 − 1 + 7 = 11，而 517 = 47 × 11。\n\n**背后的思想：** 把各个位值拆开，使大部分正好整除，只看剩下的部分。',
        en: 'Work out hundreds − tens + ones. If you get 0 or 11, the number is divisible by 11. An example with 11 is 517: 5 − 1 + 7 = 11, and 517 = 47 · 11.\n\n**The idea behind it:** split the place values so that the largest part works out, and look only at the rest.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen Rest lässt 1 000 007 beim Teilen durch 9?', zh: '1 000 007 除以 9 的余数是多少？', en: 'What remainder does 1 000 007 leave on division by 9?' },
          options: [{ de: '0', zh: '0', en: '0' }, { de: '7', zh: '7', en: '7' }, { de: '8', zh: '8', en: '8' }],
          answer: 2,
          explain: { de: 'Die Quersumme ist 1 + 7 = 8.', zh: '数字之和是 1 + 7 = 8。', en: 'The digit sum is 1 + 7 = 8.' }
        },
        {
          q: {
            de: 'Die Zahl 5▢4 soll durch 9 teilbar sein. Welche Ziffer fehlt?',
            zh: '5▢4 要能被 9 整除。缺的数字是几？',
            en: 'The number 5▢4 is to be divisible by 9. Which digit is missing?'
          },
          options: [{ de: '0 oder 9', zh: '0 或 9', en: '0 or 9' }, { de: 'nur 0', zh: '只能是 0', en: 'only 0' }, { de: '3', zh: '3', en: '3' }],
          answer: 0,
          explain: {
            de: '5 + 4 = 9. Mit 0 ist die Quersumme 9, mit 9 ist sie 18.',
            zh: '5 + 4 = 9。填 0 时数字和是 9，填 9 时是 18。',
            en: '5 + 4 = 9. With 0 the digit sum is 9, with 9 it is 18.'
          }
        },
        {
          q: {
            de: 'Aus den Ziffern 1, 2, 3, 4, 5 wird eine fünfstellige Zahl gebildet, jede kommt einmal vor. Was stimmt?',
            zh: '用数字 1、2、3、4、5 各一次组成五位数。哪句对？',
            en: 'A five-digit number is made from the digits 1, 2, 3, 4, 5, each used once. What is true?'
          },
          options: [
            { de: 'Manche dieser Zahlen sind durch 9 teilbar.', zh: '其中有些能被 9 整除。', en: 'Some of these numbers are divisible by 9.' },
            { de: 'Alle sind durch 3 teilbar.', zh: '全都能被 3 整除。', en: 'All are divisible by 3.' },
            { de: 'Es hängt von der Reihenfolge ab, ob 3 ein Teiler ist.', zh: '能否被 3 整除取决于顺序。', en: 'It depends on the order whether 3 is a divisor.' }
          ],
          answer: 1,
          explain: {
            de: 'Die Quersumme ist immer 15. Sie ist durch 3 teilbar, aber nicht durch 9.',
            zh: '数字之和总是 15，能被 3 整除，不能被 9 整除。',
            en: 'The digit sum is always 15. It is divisible by 3 but not by 9.'
          }
        },
        {
          q: {
            de: 'Warum entscheidet bei der **4** schon die Zahl aus den letzten zwei Ziffern?',
            zh: '为什么判断能否被 **4** 整除，只看最后两位数就够了？',
            en: 'Why do the last two digits already decide for **4**?'
          },
          options: [
            { de: 'weil 100 durch 4 teilbar ist', zh: '因为 100 能被 4 整除', en: 'because 100 is divisible by 4' },
            { de: 'weil 4 eine gerade Zahl ist', zh: '因为 4 是偶数', en: 'because 4 is an even number' },
            { de: 'weil 10 durch 4 teilbar ist', zh: '因为 10 能被 4 整除', en: 'because 10 is divisible by 4' }
          ],
          answer: 0,
          explain: { de: 'Alle Hunderter gehen auf, es bleiben nur Zehner und Einer.', zh: '所有的百都整除，只剩十位和个位。', en: 'All the hundreds work out, only tens and ones remain.' }
        }
      ]
    }
  ]
});
