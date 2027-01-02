/* MK-C18 · Die Quersumme als Maßstab: erst eingrenzen, dann prüfen / 数字和当尺子：先缩小范围，再检查 / The digit sum as a ruler: first narrow down, then test */
Lab.lesson({
  id: 'MK-C18',
  requires: [{ src: 'sims/schranke3d.js', module: true }],
  sim: () => Sims.schranke3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'summe', ziel: 500, d: -30, f: '' },
      text: {
        de: 'Gesucht ist eine Zahl n, die zusammen mit ihrer **Quersumme** genau **500** ergibt. Die Quersumme ist die Summe der Ziffern.\n\nBlau ist n, gelb darauf die Quersumme. Die rote Linie liegt bei 500. Die gelben Stücke springen auf und ab, darum hilft einfaches Rechnen nicht.',
        zh: '要找一个数 n，它与自己的**数字和**相加恰好是 **500**。数字和就是各位数字之和。\n\n蓝色是 n，上面黄色是数字和。红线在 500。黄色部分忽高忽低，所以不能直接算出来。',
        en: 'We look for a number n that together with its **digit sum** gives exactly **500**. The digit sum is the sum of the digits.\n\nBlue is n, yellow on top is the digit sum. The red line is at 500. The yellow pieces jump up and down, so simple calculating does not help.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', ziel: 500, d: -30, f: '', hide: true, locked: ['d', 'f'] },
      text: {
        de: 'n ist kleiner als 500. Wie groß kann die Quersumme von n **höchstens** sein?',
        zh: 'n 小于 500。n 的数字和**最大**能是多少？',
        en: 'n is less than 500. What is the **largest** possible digit sum of n?'
      },
      options: [{ de: '27', zh: '27', en: '27' }, { de: '22', zh: '22', en: '22' }, { de: '14', zh: '14', en: '14' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'summe', ziel: 500, d: -30, f: '', reset: true },
      text: {
        de: '4 + 9 + 9 = 22. Also fehlen von n bis 500 höchstens 22. Schalte die **Schranke** ein.',
        zh: '4 + 9 + 9 = 22。所以 n 到 500 最多差 22。打开**界限**。',
        en: '4 + 9 + 9 = 22. So n is at most 22 below 500. Switch on the **bound**.'
      },
      goal: s => s.seen.includes('f:grenze'),
      done: {
        de: 'n liegt zwischen 478 und 499. Aus unendlich vielen Zahlen sind 22 geworden. Die könnte man schon alle prüfen.',
        zh: 'n 在 478 到 499 之间。从无穷多个数变成了 22 个。这些已经可以逐个检查了。',
        en: 'n lies between 478 and 499. Infinitely many numbers have become 22. You could already test them all.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'summe', ziel: 500, d: -30, f: 'grenze', reset: true },
      text: {
        de: 'Es geht noch schneller: n und die Quersumme von n haben bei 9 **denselben Rest**. Also muss 2n bei 9 den Rest 5 haben, wie 500. Das gilt nur für n mit dem Rest 7.\n\nSchalte auch den Rest ein und finde n.',
        zh: '还能更快：n 与它的数字和除以 9 的**余数相同**。所以 2n 除以 9 要余 5，和 500 一样。只有余数为 7 的 n 才行。\n\n再打开余数条件，找出 n。',
        en: 'It can be even faster: n and the digit sum of n leave the **same remainder** with 9. So 2n must leave the remainder 5 with 9, just like 500. That is only true for n with the remainder 7.\n\nSwitch on the remainder too and find n.'
      },
      goal: s => s.seen.includes('f:rest') && s.seen.includes('n:500:484'),
      done: {
        de: 'Übrig sind nur 484 und 493.\n\n484 + 16 = 500 ✓ und 493 + 16 = 509. Also ist **484** die einzige Lösung, und das ist zugleich der Beweis.',
        zh: '只剩 484 和 493。\n\n484 + 16 = 500 ✓，493 + 16 = 509。所以 **484** 是唯一的解，这同时就是证明。',
        en: 'Only 484 and 493 are left.\n\n484 + 16 = 500 ✓ and 493 + 16 = 509. So **484** is the only solution, and this is the proof at the same time.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'summe', ziel: 400, d: -30, f: '', reset: true },
      text: {
        de: 'Jetzt soll n plus Quersumme **400** sein. Nutze Schranke und Rest und prüfe die Zahlen, die übrig bleiben.',
        zh: '现在要 n 加数字和等于 **400**。用界限和余数，检查剩下的数。',
        en: 'Now n plus digit sum is to be **400**. Use bound and remainder and test the numbers that are left.'
      },
      goal: s => s.seen.includes('f:rest'),
      done: {
        de: 'Übrig bleiben 380, 389 und 398. Sie ergeben 391, 409 und 418. Keine trifft 400.\n\nEs gibt also **keine** Lösung. Auch das ist ein vollständiges Ergebnis, denn alle anderen Zahlen waren schon ausgeschlossen.',
        zh: '剩下 380、389、398。它们得到 391、409、418。都不是 400。\n\n所以**没有**解。这也是完整的结论，因为其他数都已经排除了。',
        en: '380, 389 and 398 are left. They give 391, 409 and 418. None of them hits 400.\n\nSo there is **no** solution. This is a complete result too, because all other numbers were already excluded.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mal', m: 2 },
      text: {
        de: 'Andere Frage: Wann ist eine zweistellige Zahl genau **m-mal** so groß wie ihre Quersumme? Jeder Turm zeigt n geteilt durch die Quersumme. Die Zeile ist die Zehnerziffer, die Spalte die Einerziffer.\n\nBei m = 2 leuchtet nur die 18, denn 18 = 2 · 9.',
        zh: '另一个问题：两位数什么时候恰好是自己数字和的 **m 倍**？每座塔表示 n 除以数字和。行是十位，列是个位。\n\nm = 2 时只有 18 亮起，因为 18 = 2 × 9。',
        en: 'Another question: when is a two-digit number exactly **m times** its digit sum? Every tower shows n divided by the digit sum. The row is the tens digit, the column the ones digit.\n\nFor m = 2 only 18 lights up, because 18 = 2 · 9.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mal', m: 2, reset: true },
      text: {
        de: 'Finde die beiden Werte von m, bei denen genau **vier** Zahlen leuchten.',
        zh: '找出使恰好**四个**数亮起的两个 m 值。',
        en: 'Find the two values of m for which exactly **four** numbers light up.'
      },
      goal: s => s.seen.includes('m:4') && s.seen.includes('m:7'),
      done: {
        de: 'm = 4: 12, 24, 36, 48. Und m = 7: 21, 42, 63, 84, also dieselben Zahlen rückwärts.\n\nFür m = 7: 10a + b = 7a + 7b, also 3a = 6b und a = 2b. Für m = 4: 6a = 3b, also b = 2a.',
        zh: 'm = 4：12、24、36、48。m = 7：21、42、63、84，正好是前面的数倒过来。\n\nm = 7 时：10a + b = 7a + 7b，所以 3a = 6b，a = 2b。m = 4 时：6a = 3b，所以 b = 2a。',
        en: 'm = 4: 12, 24, 36, 48. And m = 7: 21, 42, 63, 84, the same numbers backwards.\n\nFor m = 7: 10a + b = 7a + 7b, so 3a = 6b and a = 2b. For m = 4: 6a = 3b, so b = 2a.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mal', m: 2, hide: true, locked: ['m'] },
      text: {
        de: 'Eine **dreistellige** Zahl ist 11-mal so groß wie ihre Quersumme. Welche Schranke folgt sofort, weil die Quersumme höchstens 27 ist?',
        zh: '一个**三位数**是自己数字和的 11 倍。因为数字和最大是 27，马上能得到什么范围？',
        en: 'A **three-digit** number is 11 times its digit sum. Which bound follows at once, because the digit sum is at most 27?'
      },
      options: [
        { de: 'n ist höchstens 297.', zh: 'n 最大是 297。', en: 'n is at most 297.' },
        { de: 'n ist mindestens 297.', zh: 'n 至少是 297。', en: 'n is at least 297.' },
        { de: 'n ist höchstens 270.', zh: 'n 最大是 270。', en: 'n is at most 270.' }
      ],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche ist die größte Quersumme einer Zahl bis 2000?', zh: '不超过 2000 的数，数字和最大是多少？', en: 'What is the largest digit sum of a number up to 2000?' },
          options: [{ de: '36', zh: '36', en: '36' }, { de: '29', zh: '29', en: '29' }, { de: '28', zh: '28', en: '28' }],
          answer: 2,
          explain: { de: '1999 hat die Quersumme 1 + 9 + 9 + 9 = 28.', zh: '1999 的数字和是 1 + 9 + 9 + 9 = 28。', en: '1999 has the digit sum 1 + 9 + 9 + 9 = 28.' }
        },
        {
          q: {
            de: 'n lässt bei 9 den Rest 4. Welchen Rest lässt n plus Quersumme von n?',
            zh: 'n 除以 9 余 4。n 加上它的数字和，除以 9 余几？',
            en: 'n leaves the remainder 4 with 9. Which remainder does n plus the digit sum of n leave?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }, { de: '0', zh: '0', en: '0' }],
          answer: 1,
          explain: { de: 'Beide haben den Rest 4, zusammen 8.', zh: '两者都余 4，合起来余 8。', en: 'Both have the remainder 4, together 8.' }
        },
        {
          q: { de: 'n plus Quersumme von n ist 50. Welches n passt?', zh: 'n 加上它的数字和等于 50。哪个 n 符合？', en: 'n plus the digit sum of n is 50. Which n fits?' },
          options: [{ de: '43', zh: '43', en: '43' }, { de: '41', zh: '41', en: '41' }, { de: '46', zh: '46', en: '46' }],
          answer: 0,
          explain: { de: '43 + 7 = 50. Die anderen geben 46 und 56.', zh: '43 + 7 = 50。另外两个得到 46 和 56。', en: '43 + 7 = 50. The others give 46 and 56.' }
        },
        {
          q: { de: 'Wozu dient die Schranke in einem solchen Beweis?', zh: '在这样的证明里，界限有什么用？', en: 'What is the bound for in such a proof?' },
          options: [
            { de: 'Sie liefert sofort die Lösung.', zh: '它立刻给出解。', en: 'It gives the solution at once.' },
            { de: 'Sie zeigt, dass es unendlich viele Lösungen gibt.', zh: '它说明有无穷多个解。', en: 'It shows that there are infinitely many solutions.' },
            {
              de: 'Sie lässt nur endlich viele Zahlen übrig, die man alle prüfen kann.',
              zh: '它只留下有限个数，可以全部检查。',
              en: 'It leaves only finitely many numbers, which you can all test.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Erst wenn alle übrigen Zahlen ausgeschlossen sind, ist die Lösung vollständig.',
            zh: '只有排除了其余所有的数，解答才完整。',
            en: 'Only when all other numbers are excluded is the solution complete.'
          }
        }
      ]
    }
  ]
});
