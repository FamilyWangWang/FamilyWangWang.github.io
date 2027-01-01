/* MK-B12 · Mit Resten rechnen: Wochentage und letzte Ziffern / 用余数计算：星期与末位数字 / Calculating with remainders: weekdays and last digits */
Lab.lesson({
  id: 'MK-B12',
  requires: [{ src: 'sims/reste3d.js', module: true }],
  sim: () => Sims.reste3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'woche', d: 10 },
      text: {
        de: 'Heute ist Freitag. Welcher Wochentag ist in 10 Tagen?\n\nNach 7 Tagen ist wieder Freitag. Es zählt also nur, was **nach ganzen Wochen übrig bleibt**: 10 = 1 · 7 + 3. Drei Tage nach Freitag ist Montag.\n\nDie 3 heißt **Rest** von 10 beim Teilen durch 7.',
        zh: '今天是周五。10 天后是星期几？\n\n7 天后又是周五。所以只需看**除去整周后剩下多少**：10 = 1 × 7 + 3。周五过三天是周一。\n\n3 叫作 10 除以 7 的**余数**。',
        en: 'Today is Friday. Which weekday is it in 10 days?\n\nAfter 7 days it is Friday again. So only what is **left over after full weeks** counts: 10 = 1 · 7 + 3. Three days after Friday is Monday.\n\nThe 3 is called the **remainder** of 10 on division by 7.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'woche', d: 0, hide: true, locked: ['d'] },
      text: { de: 'Heute ist Freitag. Welcher Tag ist in **100 Tagen**?', zh: '今天是周五。**100 天**后是星期几？', en: 'Today is Friday. Which day is it in **100 days**?' },
      options: [{ de: 'Samstag', zh: '周六', en: 'Saturday' }, { de: 'Sonntag', zh: '周日', en: 'Sunday' }, { de: 'Freitag', zh: '周五', en: 'Friday' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'woche', d: 10, reset: true },
      text: {
        de: 'Gehe **100 Tage** weiter. Finde danach zwei weitere Zahlen von Tagen, nach denen **Sonntag** ist.',
        zh: '往后走 **100 天**。再找出另外两个天数，到那天也是**周日**。',
        en: 'Go on **100 days**. Then find two other numbers of days after which it is **Sunday**.'
      },
      goal: s => s.seen.includes('d:100') && s.seen.filter(x => x.startsWith('d:') && +x.slice(2) % 7 === 2 && x !== 'd:100').length >= 2,
      done: {
        de: '100 = 14 · 7 + 2, also Sonntag. Auch 2, 9, 16, 23 … führen dorthin. Alle diese Zahlen haben bei 7 **denselben Rest** 2.\n\nBeim Rechnen mit Resten darf man sie füreinander einsetzen.',
        zh: '100 = 14 × 7 + 2，所以是周日。2、9、16、23……也都是周日。这些数除以 7 的**余数都是** 2。\n\n用余数计算时，它们可以互相替换。',
        en: '100 = 14 · 7 + 2, so Sunday. 2, 9, 16, 23 … lead there too. All these numbers have **the same remainder** 2 for 7.\n\nWhen calculating with remainders you may replace one by another.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ziffer', b: 7, n: 1, hide: true, locked: ['b', 'n'] },
      text: {
        de: '7 · 7 = 49, 7 · 7 · 7 = 343. Auf welche Ziffer endet das Produkt aus **acht** Siebenen?',
        zh: '7 × 7 = 49，7 × 7 × 7 = 343。**八个** 7 相乘，末位是几？',
        en: '7 · 7 = 49, 7 · 7 · 7 = 343. In which digit does the product of **eight** sevens end?'
      },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '7', zh: '7', en: '7' }, { de: '1', zh: '1', en: '1' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ziffer', b: 7, n: 1, reset: true, locked: ['b'] },
      text: { de: 'Erhöhe n von 1 **bis 8** und beobachte die letzte Ziffer.', zh: '把 n 从 1 增加**到 8**，观察末位数字。', en: 'Increase n from 1 **to 8** and watch the last digit.' },
      goal: s => [1, 2, 3, 4, 5, 6, 7, 8].every(n => s.seen.includes('z:7:' + n)),
      done: {
        de: '7, 9, 3, 1, 7, 9, 3, 1: Nach vier Schritten beginnt alles von vorn. Für die nächste letzte Ziffer zählt nur die vorige, deshalb **muss** sich die Folge wiederholen.\n\nDie letzte Ziffer ist nichts anderes als der **Rest bei 10**.',
        zh: '7、9、3、1、7、9、3、1：四步之后从头开始。下一个末位数字只取决于前一个，所以这个数列**必然**重复。\n\n末位数字其实就是**除以 10 的余数**。',
        en: '7, 9, 3, 1, 7, 9, 3, 1: after four steps everything starts again. Only the previous last digit counts for the next one, so the sequence **must** repeat.\n\nThe last digit is nothing but the **remainder for 10**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ziffer', b: 2, n: 1, reset: true },
      text: {
        de: 'Auch 2 und 3 haben einen Viererkreis. Stelle **2 hoch 10** und **3 hoch 10** ein.',
        zh: '2 和 3 也是四个一循环。调出 **2 的 10 次方**和 **3 的 10 次方**。',
        en: '2 and 3 have a circle of four as well. Set **2 to the power of 10** and **3 to the power of 10**.'
      },
      goal: s => s.seen.includes('z:2:10') && s.seen.includes('z:3:10'),
      done: {
        de: '10 = 2 · 4 + 2, also zählt jeweils der **zweite** Platz im Kreis: 4 und 9.\n\nSo löst du auch „3 hoch 2026“: 2026 = 506 · 4 + 2, die letzte Ziffer ist wieder 9. Niemand muss die Zahl ausrechnen.',
        zh: '10 = 2 × 4 + 2，所以都看循环里的**第二个**位置：4 和 9。\n\n“3 的 2026 次方”也这样解：2026 = 506 × 4 + 2，末位又是 9。谁也不用把这个数算出来。',
        en: '10 = 2 · 4 + 2, so the **second** place in the circle counts each time: 4 and 9.\n\nThis is how you solve “3 to the power of 2026” too: 2026 = 506 · 4 + 2, the last digit is 9 again. Nobody has to work out the number.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'quadrat', n: 5, hide: true, locked: ['n'] },
      text: {
        de: 'Quadratzahlen werden durch **4** geteilt. Welche Reste kommen vor?',
        zh: '平方数除以 **4**，可能出现哪些余数？',
        en: 'Square numbers are divided by **4**. Which remainders occur?'
      },
      options: [
        { de: 'nur 0 und 1', zh: '只有 0 和 1', en: 'only 0 and 1' },
        { de: '0, 1, 2 und 3', zh: '0、1、2 和 3', en: '0, 1, 2 and 3' },
        { de: 'nur 0 und 2', zh: '只有 0 和 2', en: 'only 0 and 2' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'quadrat', n: 2, reset: true },
      text: { de: 'Prüfe zwei **gerade** und zwei **ungerade** Zahlen n.', zh: '检查两个**偶数** n 和两个**奇数** n。', en: 'Check two **even** and two **odd** numbers n.' },
      goal: s => [0, 1].every(r => s.seen.filter(x => x.startsWith('q:') && +x.slice(2) % 2 === r).length >= 2),
      done: {
        de: 'Ist n gerade, zerfällt das Quadrat in 2-mal-2-Blöcke, Rest 0. Ist n ungerade, bleibt genau **ein roter Würfel** übrig. Die beiden Randstreifen sind gleich lang und liefern zusammen wieder Viererpakete.\n\n**Folgerung:** 2026 = 506 · 4 + 2 ist keine Quadratzahl. 2027 auch nicht, denn der Rest ist 3.',
        zh: '如果 n 是偶数，正方形分成 2 × 2 的小块，余 0。如果 n 是奇数，正好剩下**一个红方块**。两条边条一样长，合起来又能凑成四个一包。\n\n**推论：** 2026 = 506 × 4 + 2 不是平方数。2027 也不是，因为余数是 3。',
        en: 'If n is even, the square splits into 2-by-2 blocks, remainder 0. If n is odd, exactly **one red cube** is left over. The two border strips are equally long and together give packets of four again.\n\n**Conclusion:** 2026 = 506 · 4 + 2 is not a square number. Neither is 2027, because the remainder is 3.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Es ist jetzt 9 Uhr. Welche Uhrzeit ist es in 100 Stunden?',
            zh: '现在是 9 点。100 小时后是几点？',
            en: 'It is 9 o’clock in the morning now. What time is it in 100 hours?'
          },
          options: [{ de: '9 Uhr', zh: '9 点', en: '9 a.m.' }, { de: '13 Uhr', zh: '13 点', en: '1 p.m.' }, { de: '19 Uhr', zh: '19 点', en: '7 p.m.' }],
          answer: 1,
          explain: { de: '100 = 4 · 24 + 4, also vier Stunden später als jetzt.', zh: '100 = 4 × 24 + 4，即比现在晚四小时。', en: '100 = 4 · 24 + 4, so four hours later than now.' }
        },
        {
          q: {
            de: 'a lässt bei 5 den Rest 2, b den Rest 4. Welchen Rest lässt a + b?',
            zh: 'a 除以 5 余 2，b 除以 5 余 4。a + b 除以 5 余几？',
            en: 'a leaves the remainder 2 for 5, b the remainder 4. What remainder does a + b leave?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '1', zh: '1', en: '1' }, { de: 'Das hängt von a und b ab.', zh: '取决于 a 和 b。', en: 'That depends on a and b.' }],
          answer: 1,
          explain: { de: '2 + 4 = 6 = 5 + 1. Beispiel: 7 + 9 = 16.', zh: '2 + 4 = 6 = 5 + 1。例如 7 + 9 = 16。', en: '2 + 4 = 6 = 5 + 1. Example: 7 + 9 = 16.' }
        },
        {
          q: { de: 'Auf welche Ziffer endet 2 hoch 12?', zh: '2 的 12 次方末位是几？', en: 'In which digit does 2 to the power of 12 end?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: {
            de: '12 ist durch 4 teilbar, also letzter Platz im Kreis 2, 4, 8, 6. Probe: 4096.',
            zh: '12 能被 4 整除，所以是循环 2、4、8、6 的最后一个。检验：4096。',
            en: '12 is divisible by 4, so the last place in the circle 2, 4, 8, 6. Check: 4096.'
          }
        },
        {
          q: {
            de: 'Welche Zahl kann **keine** Quadratzahl sein? Entscheide mit dem Rest bei 4.',
            zh: '哪个数**不可能**是平方数？用除以 4 的余数判断。',
            en: 'Which number can **not** be a square number? Decide with the remainder for 4.'
          },
          options: [{ de: '1444', zh: '1444', en: '1444' }, { de: '1521', zh: '1521', en: '1521' }, { de: '1683', zh: '1683', en: '1683' }],
          answer: 2,
          explain: {
            de: '83 = 20 · 4 + 3, und 100 ist durch 4 teilbar: Rest 3. Die anderen sind 38 · 38 und 39 · 39.',
            zh: '83 = 20 × 4 + 3，而 100 能被 4 整除：余 3。另外两个是 38 × 38 和 39 × 39。',
            en: '83 = 20 · 4 + 3, and 100 is divisible by 4: remainder 3. The others are 38 · 38 and 39 · 39.'
          }
        }
      ]
    }
  ]
});
