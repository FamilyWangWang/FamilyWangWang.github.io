/* MK-B36 · Wie viele Zahlen gibt es? Stelle für Stelle zählen / 这样的数有几个？一位一位地数 / How many numbers are there? Counting place by place */
Lab.lesson({
  id: 'MK-B36',
  requires: [{ src: 'sims/stellen3d.js', module: true }],
  sim: () => Sims.stellen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wuerfel', f: 'alle', h: 0 },
      text: {
        de: 'Jeder kleine Würfel ist eine dreistellige Zahl von 100 bis 999. Nach oben wächst die Hunderterziffer, nach rechts die Zehnerziffer, nach vorn die Einerziffer.\n\n9 Schichten mit je 10 · 10 Zahlen: Das sind **9 · 10 · 10 = 900**. Vorn steht keine 0.',
        zh: '每个小方块是 100 到 999 中的一个三位数。向上是百位增大，向右是十位增大，向前是个位增大。\n\n9 层，每层 10 × 10 个数：一共 **9 × 10 × 10 = 900** 个。最高位不能是 0。',
        en: 'Every small cube is a three-digit number from 100 to 999. Upwards the hundreds digit grows, to the right the tens digit, to the front the ones digit.\n\n9 layers with 10 · 10 numbers each: that is **9 · 10 · 10 = 900**. There is no 0 in front.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', f: 'alle', h: 0, hide: true, locked: ['f', 'h'] },
      text: {
        de: 'Wie viele dieser Zahlen haben **drei verschiedene** Ziffern?',
        zh: '其中有多少个数的**三个数字互不相同**？',
        en: 'How many of these numbers have **three different** digits?'
      },
      options: [{ de: '720', zh: '720', en: '720' }, { de: '648', zh: '648', en: '648' }, { de: '729', zh: '729', en: '729' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', f: 'versch', h: 0, locked: ['f'], reset: true },
      text: {
        de: 'Prüfe es mit **einer** Schicht: Wähle eine Hunderterziffer. Wie viele Würfel bleiben in dieser Schicht?',
        zh: '用**一层**来检验：选一个百位数字。这一层剩下多少个方块？',
        en: 'Check it with **one** layer: choose a hundreds digit. How many cubes remain in this layer?'
      },
      goal: s => s.seen.some(x => x.startsWith('h:versch:')),
      done: {
        de: 'In jeder Schicht bleiben 72 Zahlen. Für die Zehner sind noch 9 Ziffern frei, für die Einer dann 8.\n\nZusammen: 9 · 9 · 8 = 648. Die 0 darf ab der zweiten Stelle mitspielen, darum stehen vorn zweimal 9 Möglichkeiten.',
        zh: '每一层剩 72 个数。十位还有 9 个数字可选，个位还有 8 个。\n\n合起来：9 × 9 × 8 = 648。从第二位起可以用 0，所以前两位都有 9 种选择。',
        en: 'In every layer 72 numbers remain. For the tens 9 digits are still free, for the ones then 8.\n\nTogether: 9 · 9 · 8 = 648. From the second place on the 0 may join in, so there are 9 choices twice at the front.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', f: 'alle', h: 0, hide: true, locked: ['f', 'h'] },
      text: {
        de: 'Wie viele Zahlen enthalten **mindestens eine 7**? Die 7 kann an einer, zwei oder allen drei Stellen stehen. Welcher Weg ist am kürzesten?',
        zh: '有多少个数**至少含有一个 7**？7 可能出现在一位、两位或全部三位。哪种办法最快？',
        en: 'How many numbers contain **at least one 7**? The 7 can stand in one, two or all three places. Which way is the shortest?'
      },
      options: [
        { de: 'die Zahlen ohne 7 zählen und von 900 abziehen', zh: '数出没有 7 的数，再从 900 里减去', en: 'count the numbers without a 7 and subtract them from 900' },
        { de: '100 + 90 + 90 rechnen', zh: '计算 100 + 90 + 90', en: 'calculate 100 + 90 + 90' },
        { de: '900 durch 10 teilen', zh: '900 除以 10', en: 'divide 900 by 10' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', f: 'alle', h: 0, locked: ['h'], reset: true },
      text: {
        de: 'Sieh dir beide Bilder an: die Zahlen **ohne 7** und die Zahlen **mit mindestens einer 7**.',
        zh: '看两幅图：**没有 7** 的数，和**至少有一个 7** 的数。',
        en: 'Look at both pictures: the numbers **without a 7** and the numbers **with at least one 7**.'
      },
      goal: s => s.seen.includes('f:ohne') && s.seen.includes('f:mit'),
      done: {
        de: 'Ohne 7: 8 · 9 · 9 = 648. Mit mindestens einer 7: 900 − 648 = **252**.\n\nDie Zahlen mit 7 bilden drei Platten, die sich durchdringen. 100 + 90 + 90 = 280 zählt die Kreuzungen mehrfach. Bei „mindestens“ hilft fast immer das **Gegenteil**.',
        zh: '没有 7：8 × 9 × 9 = 648。至少有一个 7：900 − 648 = **252**。\n\n含 7 的数形成三块互相穿插的板。100 + 90 + 90 = 280 把交叉处数了好几次。遇到“至少”，几乎总是数**反面**更方便。',
        en: 'Without a 7: 8 · 9 · 9 = 648. With at least one 7: 900 − 648 = **252**.\n\nThe numbers with a 7 form three plates that run through each other. 100 + 90 + 90 = 280 counts the crossings several times. With “at least” it almost always helps to count the **opposite**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', f: 'versch', h: 0, hide: true, locked: ['f', 'h'] },
      text: {
        de: '648 Zahlen haben drei verschiedene Ziffern. Wie viele davon sind **gerade**?',
        zh: '648 个数的三个数字互不相同。其中有多少个是**偶数**？',
        en: '648 numbers have three different digits. How many of them are **even**?'
      },
      options: [
        { de: 'genau die Hälfte, 324', zh: '恰好一半，324', en: 'exactly half, 324' },
        { de: 'etwas weniger als die Hälfte', zh: '比一半少一点', en: 'a little less than half' },
        { de: 'etwas mehr als die Hälfte', zh: '比一半多一点', en: 'a little more than half' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', f: 'gerade', h: 0, locked: ['f'], reset: true },
      text: {
        de: 'Vergleiche die Schicht mit der Hunderterziffer **1** und die mit der Hunderterziffer **2**.',
        zh: '比较百位是 **1** 的那一层和百位是 **2** 的那一层。',
        en: 'Compare the layer with the hundreds digit **1** and the one with the hundreds digit **2**.'
      },
      goal: s => s.seen.includes('h:gerade:1') && s.seen.includes('h:gerade:2'),
      done: {
        de: 'Schicht 1: fünf gerade Einerziffern, je 8 Zehner, also 40. Schicht 2: Die 2 ist vergeben, es bleiben vier, also 32.\n\nEs gibt 5 ungerade und nur 4 gerade Hunderterziffern: 5 · 40 + 4 · 32 = **328**. Hängt die Auswahl von der vorigen Stelle ab, muss man Fälle unterscheiden.',
        zh: '第 1 层：个位有五个偶数可选，每个对应 8 个十位，共 40 个。第 2 层：2 已经用掉，只剩四个，共 32 个。\n\n百位有 5 个奇数，只有 4 个偶数：5 × 40 + 4 × 32 = **328**。如果选择取决于前面的位，就要分情况。',
        en: 'Layer 1: five even ones digits with 8 tens each, so 40. Layer 2: the 2 is taken, four remain, so 32.\n\nThere are 5 odd but only 4 even hundreds digits: 5 · 40 + 4 · 32 = **328**. If the choice depends on the place before, you must distinguish cases.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'platz', p: 'alle', n: 3, reset: true },
      text: {
        de: 'Für mehr Stellen gibt es keinen Würfel mehr, aber die Rechnung bleibt. Wie viele **fünfstellige** Zahlen haben lauter **verschiedene** Ziffern?',
        zh: '位数更多时就没有方块图了，但算法不变。有多少个**五位数**的数字**互不相同**？',
        en: 'For more places there is no cube any more, but the calculation stays. How many **five-digit** numbers have only **different** digits?'
      },
      goal: s => s.seen.includes('p:versch:5'),
      done: {
        de: '9 · 9 · 8 · 7 · 6 = 27 216. Insgesamt gibt es 90 000 fünfstellige Zahlen. Also haben weniger als ein Drittel lauter verschiedene Ziffern.',
        zh: '9 × 9 × 8 × 7 × 6 = 27 216。五位数一共有 90 000 个。所以数字互不相同的不到三分之一。',
        en: '9 · 9 · 8 · 7 · 6 = 27,216. In total there are 90,000 five-digit numbers. So fewer than a third have only different digits.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele vierstellige Zahlen sind ungerade?', zh: '四位数中有多少个奇数？', en: 'How many four-digit numbers are odd?' },
          options: [{ de: '5000', zh: '5000', en: '5000' }, { de: '4050', zh: '4050', en: '4050' }, { de: '4500', zh: '4500', en: '4500' }],
          answer: 2,
          explain: { de: '9 · 10 · 10 · 5 = 4500.', zh: '9 × 10 × 10 × 5 = 4500。', en: '9 · 10 · 10 · 5 = 4500.' }
        },
        {
          q: { de: 'Wie viele vierstellige Zahlen enthalten mindestens eine 0?', zh: '有多少个四位数至少含有一个 0？', en: 'How many four-digit numbers contain at least one 0?' },
          options: [{ de: '2439', zh: '2439', en: '2439' }, { de: '6561', zh: '6561', en: '6561' }, { de: '3000', zh: '3000', en: '3000' }],
          answer: 0,
          explain: {
            de: 'Ohne 0 gibt es 9 · 9 · 9 · 9 = 6561. 9000 − 6561 = 2439.',
            zh: '没有 0 的有 9 × 9 × 9 × 9 = 6561 个。9000 − 6561 = 2439。',
            en: 'Without a 0 there are 9 · 9 · 9 · 9 = 6561. 9000 − 6561 = 2439.'
          }
        },
        {
          q: { de: 'Wie viele zweistellige Zahlen haben zwei ungerade Ziffern?', zh: '有多少个两位数的两个数字都是奇数？', en: 'How many two-digit numbers have two odd digits?' },
          options: [{ de: '45', zh: '45', en: '45' }, { de: '25', zh: '25', en: '25' }, { de: '20', zh: '20', en: '20' }],
          answer: 1,
          explain: {
            de: 'An beiden Stellen gibt es 5 Möglichkeiten: 5 · 5 = 25. Gleiche Ziffern wie bei 33 sind erlaubt.',
            zh: '两个位置各有 5 种选择：5 × 5 = 25。允许像 33 这样数字相同。',
            en: 'There are 5 choices in both places: 5 · 5 = 25. Equal digits as in 33 are allowed.'
          }
        },
        {
          q: {
            de: 'Wie viele dreistellige Zahlen kann man aus den Ziffern 1, 2, 3, 4 bilden, wenn die Ziffern von links nach rechts **größer** werden müssen?',
            zh: '用数字 1、2、3、4 组成三位数，要求从左到右数字**递增**，有多少个？',
            en: 'How many three-digit numbers can be made from the digits 1, 2, 3, 4 if the digits must get **larger** from left to right?'
          },
          options: [{ de: '24', zh: '24', en: '24' }, { de: '4', zh: '4', en: '4' }, { de: '12', zh: '12', en: '12' }],
          answer: 1,
          explain: {
            de: 'Man wählt nur aus, welche Ziffer fehlt. Die Reihenfolge liegt dann fest: 123, 124, 134, 234.',
            zh: '只要选出缺少哪个数字，顺序就确定了：123、124、134、234。',
            en: 'You only choose which digit is missing. Then the order is fixed: 123, 124, 134, 234.'
          }
        }
      ]
    }
  ]
});
