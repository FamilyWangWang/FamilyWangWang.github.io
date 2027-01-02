/* MK-C20 · Wie viele Nullen hat 30!? Fünfen zählen / 30! 末尾有几个零？数一数 5 / How many zeros does 30! have? Counting fives */
Lab.lesson({
  id: 'MK-C20',
  requires: [{ src: 'sims/fakultaet3d.js', module: true }],
  sim: () => Sims.fakultaet3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'nullen', n: 4 },
      text: {
        de: '**4!** (lies: 4 Fakultät) bedeutet 1 · 2 · 3 · 4 = 24. Fakultäten wachsen gewaltig, trotzdem kann man ihr Ende genau vorhersagen.\n\nAuf jedem Faktor stehen seine Bausteine: blau für jede **2**, gelb für jede **5**.',
        zh: '**4!**（读作 4 的阶乘）表示 1 × 2 × 3 × 4 = 24。阶乘增长得非常快，但它的末尾可以准确预言。\n\n每个因数上放着它的积木：每个 **2** 是蓝色，每个 **5** 是黄色。',
        en: '**4!** (read: 4 factorial) means 1 · 2 · 3 · 4 = 24. Factorials grow enormously, yet their end can be predicted exactly.\n\nOn every factor stand its bricks: blue for every **2**, yellow for every **5**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'nullen', n: 4, reset: true },
      text: {
        de: 'Erhöhe n, bis n! zum ersten Mal auf **0** endet, und dann weiter, bis zwei Nullen da sind.',
        zh: '增大 n，直到 n! 第一次以 **0** 结尾，再继续到有两个零。',
        en: 'Increase n until n! ends in **0** for the first time, and then further until there are two zeros.'
      },
      goal: s => s.seen.includes('z:1') && s.seen.includes('z:2'),
      done: {
        de: '5! = 120 und 10! = 3 628 800. Eine Null am Ende heißt: Die Zahl ist durch 10 teilbar. Dafür braucht man ein Paar aus einer **2** und einer **5**.\n\nZweien gibt es reichlich. Also entscheiden allein die Fünfen.',
        zh: '5! = 120，10! = 3 628 800。末尾有一个零，就是能被 10 整除。这需要一个 **2** 和一个 **5** 配成一对。\n\n2 多得很。所以只由 5 来决定。',
        en: '5! = 120 and 10! = 3,628,800. A zero at the end means: the number is divisible by 10. For this you need a pair of one **2** and one **5**.\n\nThere are plenty of twos. So the fives alone decide.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'nullen', n: 12, hide: true, locked: ['n'] },
      text: { de: 'Wie viele Nullen stehen am Ende von **20!**?', zh: '**20!** 末尾有几个零？', en: 'How many zeros are at the end of **20!**?' },
      options: [
        { de: '2, denn nur 10 und 20 enden auf 0', zh: '2 个，因为只有 10 和 20 以 0 结尾', en: '2, because only 10 and 20 end in 0' },
        { de: '4, denn 5, 10, 15 und 20 enthalten eine 5', zh: '4 个，因为 5、10、15、20 各含一个 5', en: '4, because 5, 10, 15 and 20 contain a 5' },
        { de: '18, denn so viele Zweien gibt es', zh: '18 个，因为有这么多个 2', en: '18, because there are that many twos' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'nullen', n: 20, reset: true },
      text: {
        de: 'Gehe jetzt von 20 bis 25 und achte auf die Anzahl der Nullen. Eine Anzahl wird **übersprungen**.',
        zh: '现在从 20 走到 25，注意零的个数。有一个数目被**跳过**了。',
        en: 'Now go from 20 to 25 and watch the number of zeros. One number is **skipped**.'
      },
      goal: s => s.seen.includes('n:24') && s.seen.includes('n:25'),
      done: {
        de: '24! hat 4 Nullen, 25! hat 6. Denn 25 = 5 · 5 bringt **zwei** Fünfen mit.\n\nKeine Fakultät hat genau fünf Nullen am Ende. Beim Zählen muss man also erst alle Vielfachen von 5 nehmen und dann die Vielfachen von 25 **noch einmal**.',
        zh: '24! 有 4 个零，25! 有 6 个。因为 25 = 5 × 5，带来**两个** 5。\n\n没有哪个阶乘末尾恰好有五个零。所以要先数 5 的倍数，再把 25 的倍数**多数一次**。',
        en: '24! has 4 zeros, 25! has 6. Because 25 = 5 · 5 brings **two** fives.\n\nNo factorial has exactly five zeros at the end. So you must first count all multiples of 5 and then the multiples of 25 **once more**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'nullen', n: 30, hide: true, locked: ['n'] },
      text: { de: 'Wie viele Nullen hat **100!** am Ende?', zh: '**100!** 末尾有几个零？', en: 'How many zeros does **100!** have at the end?' },
      options: [{ de: '24', zh: '24', en: '24' }, { de: '20', zh: '20', en: '20' }, { de: '25', zh: '25', en: '25' }],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'nullen', n: 30 },
      text: {
        de: '100 : 5 = 20 Vielfache von 5 und 100 : 25 = 4 Vielfache von 25. Zusammen **24** Nullen.\n\nAb 125 = 5 · 5 · 5 käme noch eine dritte Runde dazu. So zählt man die Nullen von 1000!, ohne die Zahl je auszurechnen.',
        zh: '100 ÷ 5 = 20 个 5 的倍数，100 ÷ 25 = 4 个 25 的倍数。一共 **24** 个零。\n\n从 125 = 5 × 5 × 5 起，还要再数第三轮。这样不必算出 1000!，就能数出它的零。',
        en: '100 : 5 = 20 multiples of 5 and 100 : 25 = 4 multiples of 25. Together **24** zeros.\n\nFrom 125 = 5 · 5 · 5 on a third round would be added. In this way you count the zeros of 1000! without ever working out the number.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'summe', m: 1, reset: true },
      text: {
        de: 'Jetzt werden Fakultäten **addiert**: 1! + 2! + 3! + … Gehe mindestens bis 6! und achte auf die letzte Ziffer der Summe.',
        zh: '现在把阶乘**加起来**：1! + 2! + 3! + … 至少加到 6!，注意和的末位数字。',
        en: 'Now factorials are **added**: 1! + 2! + 3! + … Go at least up to 6! and watch the last digit of the sum.'
      },
      goal: s => s.seen.includes('s:4') && s.seen.includes('s:5') && s.seen.includes('s:6'),
      done: {
        de: 'Ab 4! bleibt die letzte Ziffer **3**. Denn 5!, 6!, 7! und alle weiteren enden auf 0 und ändern die Einer nicht mehr.\n\n1 + 2 + 6 + 24 = 33.',
        zh: '从 4! 起，末位数字一直是 **3**。因为 5!、6!、7! 以及以后的都以 0 结尾，不再改变个位。\n\n1 + 2 + 6 + 24 = 33。',
        en: 'From 4! on the last digit stays **3**. Because 5!, 6!, 7! and all further ones end in 0 and no longer change the ones.\n\n1 + 2 + 6 + 24 = 33.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', m: 4, locked: ['m'] },
      text: {
        de: 'Quadratzahlen enden immer auf 0, 1, 4, 5, 6 oder 9. Kann 1! + 2! + … + m! für ein m ab 4 eine **Quadratzahl** sein?',
        zh: '平方数的末位总是 0、1、4、5、6 或 9。当 m 不小于 4 时，1! + 2! + … + m! 能是**平方数**吗？',
        en: 'Square numbers always end in 0, 1, 4, 5, 6 or 9. Can 1! + 2! + … + m! be a **square number** for some m from 4 on?'
      },
      options: [
        { de: 'ja, aber erst bei sehr großem m', zh: '能，但要 m 非常大', en: 'yes, but only for very large m' },
        { de: 'ja, für jedes gerade m', zh: '能，当 m 是偶数时', en: 'yes, for every even m' },
        { de: 'nein, niemals', zh: '不能，永远不能', en: 'no, never' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'summe', m: 4, reset: true },
      text: {
        de: 'Bleiben die kleinen Fälle. Für welche **zwei** Werte von m ist die Summe doch eine Quadratzahl?',
        zh: '还剩小的情况。对哪**两个** m，和确实是平方数？',
        en: 'The small cases remain. For which **two** values of m is the sum a square number after all?'
      },
      goal: s => s.seen.includes('s:1') && s.seen.includes('s:3'),
      done: {
        de: 'm = 1 gibt 1 = 1² und m = 3 gibt 1 + 2 + 6 = 9 = 3². Bei m = 2 ist die Summe 3.\n\nDie Antwort ist vollständig: kleine Fälle einzeln, alle großen auf einmal mit der letzten Ziffer.',
        zh: 'm = 1 得 1 = 1²，m = 3 得 1 + 2 + 6 = 9 = 3²。m = 2 时和是 3。\n\n这样答案就完整了：小的情况逐个检查，大的情况用末位数字一次解决。',
        en: 'm = 1 gives 1 = 1² and m = 3 gives 1 + 2 + 6 = 9 = 3². For m = 2 the sum is 3.\n\nThe answer is complete: small cases one by one, all large ones at once with the last digit.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Nullen stehen am Ende von 50!?', zh: '50! 末尾有几个零？', en: 'How many zeros are at the end of 50!?' },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '12', zh: '12', en: '12' }, { de: '5', zh: '5', en: '5' }],
          answer: 1,
          explain: { de: '10 Vielfache von 5 und 2 Vielfache von 25.', zh: '5 的倍数有 10 个，25 的倍数有 2 个。', en: '10 multiples of 5 and 2 multiples of 25.' }
        },
        {
          q: {
            de: 'Auf welche Ziffer endet das Produkt 1 · 3 · 5 · 7 · … · 19 aller ungeraden Zahlen bis 19?',
            zh: '19 以内所有奇数的积 1 × 3 × 5 × 7 × … × 19，末位数字是几？',
            en: 'In which digit does the product 1 · 3 · 5 · 7 · … · 19 of all odd numbers up to 19 end?'
          },
          options: [{ de: '0', zh: '0', en: '0' }, { de: '1', zh: '1', en: '1' }, { de: '5', zh: '5', en: '5' }],
          answer: 2,
          explain: {
            de: 'Es ist durch 5 teilbar, aber ungerade. Ohne eine 2 entsteht keine Null.',
            zh: '它能被 5 整除，但是奇数。没有 2 就不会出现零。',
            en: 'It is divisible by 5 but odd. Without a 2 no zero arises.'
          }
        },
        {
          q: {
            de: 'Was ist die kleinste Zahl n, für die n! auf mindestens drei Nullen endet?',
            zh: '使 n! 末尾至少有三个零的最小的 n 是多少？',
            en: 'What is the smallest number n for which n! ends in at least three zeros?'
          },
          options: [{ de: '15', zh: '15', en: '15' }, { de: '20', zh: '20', en: '20' }, { de: '30', zh: '30', en: '30' }],
          answer: 0,
          explain: { de: '5, 10 und 15 liefern je eine Fünf.', zh: '5、10、15 各提供一个 5。', en: '5, 10 and 15 give one five each.' }
        },
        {
          q: { de: 'Warum genügt es, die Fünfen zu zählen und nicht die Zweien?', zh: '为什么只数 5 就够了，不用数 2？', en: 'Why is it enough to count the fives and not the twos?' },
          options: [
            {
              de: 'Weil in n! immer mindestens so viele Zweien wie Fünfen stecken.',
              zh: '因为 n! 里 2 的个数总不少于 5 的个数。',
              en: 'Because n! always contains at least as many twos as fives.'
            },
            { de: 'Weil 5 größer ist als 2.', zh: '因为 5 比 2 大。', en: 'Because 5 is greater than 2.' },
            { de: 'Weil n! gar keine Zweien enthält.', zh: '因为 n! 里根本没有 2。', en: 'Because n! contains no twos at all.' }
          ],
          answer: 0,
          explain: {
            de: 'Jede zweite Zahl ist gerade, aber nur jede fünfte ist durch 5 teilbar.',
            zh: '每两个数就有一个偶数，而每五个数才有一个能被 5 整除。',
            en: 'Every second number is even, but only every fifth is divisible by 5.'
          }
        }
      ]
    }
  ]
});
