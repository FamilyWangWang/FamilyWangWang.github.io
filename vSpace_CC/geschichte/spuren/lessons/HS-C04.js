/* HS-C04 · Der Kalender der Maya: zwei Räder, 52 Jahre / 玛雅历法：两个轮子，52 年 / The Maya calendar: two wheels, 52 years */
Lab.lesson({
  id: 'HS-C04',
  requires: [{ src: 'sims/maya3d.js', module: true }],
  sim: () => Sims.maya3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'klein', k: '46', n: 0, locked: ['k', 'n'] },
      text: {
        de: 'Die **Maya** in Mittelamerika zählten die Tage mit zwei Kalendern zugleich: dem **Haab** mit 365 Tagen, nach dem Jahr der Sonne, und dem **Tzolk’in** mit 260 Tagen für Feste und Zeremonien.\n\nBeide laufen nebeneinander wie zwei Zahnräder. Wir beginnen mit ganz kleinen Rädern: 4 und 6 Zähne. Die roten Marken berühren sich.',
        zh: '中美洲的**玛雅人**同时用两种历法计日：按太阳年的**哈布历**，365 天；用于节日和仪式的**卓尔金历**，260 天。\n\n两者像两个齿轮一样并排转动。我们先从很小的轮子开始：4 齿和 6 齿。两个红色标记正碰在一起。',
        en: 'The **Maya** in Central America counted the days with two calendars at once: the **Haab** with 365 days, after the year of the Sun, and the **Tzolk’in** with 260 days for festivals and ceremonies.\n\nBoth run side by side like two gear wheels. We start with very small wheels: 4 and 6 teeth. The red marks are touching.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'klein', k: '46', n: 0, hide: true, locked: ['k', 'n'] },
      text: {
        de: 'Ein Rad hat **4**, das andere **6** Zähne. Nach wie vielen Zähnen berühren sich die beiden roten Marken zum ersten Mal wieder?',
        zh: '一个轮子 **4** 齿，另一个 **6** 齿。转过多少齿后，两个红色标记第一次重新碰在一起？',
        en: 'One wheel has **4**, the other **6** teeth. After how many teeth do the two red marks touch again for the first time?'
      },
      options: [{ de: '24', zh: '24', en: '24' }, { de: '12', zh: '12', en: '12' }, { de: '10', zh: '10', en: '10' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'klein', k: '46', n: 0, reset: true },
      text: {
        de: 'Drehe, bis sich die Marken wieder treffen: erst bei **4 und 6**, dann bei **5 und 6** Zähnen.',
        zh: '转动到标记再次相遇：先是 **4 和 6** 齿，再是 **5 和 6** 齿。',
        en: 'Turn until the marks meet again: first with **4 and 6**, then with **5 and 6** teeth.'
      },
      goal: s => ['k:46:12', 'k:46:24'].some(x => s.seen.includes(x)) && s.seen.includes('k:56:30'),
      done: {
        de: '12 und 30. Gesucht ist die kleinste Zahl, die in **beiden** Reihen vorkommt: das **kleinste gemeinsame Vielfache**.\n\nBei 5 und 6 ist es das Produkt 30. Bei 4 und 6 ist es kleiner als 24, weil beide durch 2 teilbar sind.',
        zh: '12 和 30。要找的是**两个**数列里都出现的最小的数：**最小公倍数**。\n\n5 和 6 时，它就是乘积 30。4 和 6 时，它小于 24，因为两个数都能被 2 整除。',
        en: '12 and 30. We are looking for the smallest number that occurs in **both** sequences: the **least common multiple**.\n\nWith 5 and 6 it is the product 30. With 4 and 6 it is smaller than 24 because both are divisible by 2.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tag', d: 0, hide: true, locked: ['d'] },
      text: {
        de: 'Auch der Tzolk’in besteht aus zwei Reihen: den Zahlen **1 bis 13** und **20 Tagesnamen**. Jeden Tag rücken **beide** um eins weiter. Was kommt nach dem Tag „13 Ben“?',
        zh: '卓尔金历本身也由两列组成：数字 **1 到 13** 和 **20 个日名**。每过一天，**两者**都前进一位。“13 Ben”之后是哪一天？',
        en: 'The Tzolk’in too consists of two sequences: the numbers **1 to 13** and **20 day names**. Every day **both** move on by one. What comes after the day “13 Ben”?'
      },
      options: [
        { de: '1 Ix (der nächste Name)', zh: '1 Ix（下一个日名）', en: '1 Ix (the next name)' },
        { de: '14 Ben', zh: '14 Ben', en: '14 Ben' },
        { de: '1 Ben', zh: '1 Ben', en: '1 Ben' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tag', d: 0, reset: true },
      text: {
        de: 'Der Start heißt **1 Imix**. Sieh dir Tag **13** und Tag **20** an, und finde, wann **1 Imix** wiederkommt.',
        zh: '起点是 **1 Imix**。看看第 **13** 天和第 **20** 天，再找出 **1 Imix** 何时重现。',
        en: 'The start is called **1 Imix**. Look at day **13** and day **20**, and find when **1 Imix** comes back.'
      },
      goal: s => ['d:13', 'd:20', 'd:260'].every(x => s.seen.includes(x)),
      done: {
        de: 'Nach 13 Tagen ist die Zahl wieder 1, aber der Name ist ein anderer. Nach 20 Tagen stimmt der Name, aber die Zahl nicht. Erst nach 13 · 20 = **260** Tagen passt beides.\n\n13 und 20 haben keinen gemeinsamen Teiler. Deshalb hat jeder der 260 Tage einen eigenen Namen.',
        zh: '13 天后数字又是 1，但名称不同。20 天后名称对了，数字却不对。直到 13 × 20 = **260** 天，两者才都吻合。\n\n13 和 20 没有公因数，所以 260 天里每天的名字都不同。',
        en: 'After 13 days the number is 1 again, but the name is a different one. After 20 days the name is right, but the number is not. Only after 13 · 20 = **260** days do both fit.\n\n13 and 20 have no common divisor. That is why each of the 260 days has a name of its own.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'runde', y: 0, hide: true, locked: ['y'] },
      text: {
        de: 'Nun die großen Räder: **260** und **365**. Beide Zahlen sind durch 5 teilbar. Nach wie vielen Tagen stehen beide wieder am Anfang?',
        zh: '现在是大轮子：**260** 和 **365**。两个数都能被 5 整除。多少天后两者都回到起点？',
        en: 'Now the large wheels: **260** and **365**. Both numbers are divisible by 5. After how many days are both back at the start?'
      },
      options: [
        { de: '260 + 365 = 625', zh: '260 + 365 = 625', en: '260 + 365 = 625' },
        { de: '260 · 365 = 94 900', zh: '260 × 365 = 94 900', en: '260 · 365 = 94,900' },
        { de: '260 · 365 : 5 = 18 980', zh: '260 × 365 ÷ 5 = 18 980', en: '260 · 365 : 5 = 18,980' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'runde', y: 0, reset: true },
      text: {
        de: 'Lass die Jahre laufen, bis **beide** Räder wieder am Anfang stehen.',
        zh: '让年份走下去，直到**两个**轮子都回到起点。',
        en: 'Let the years run until **both** wheels are back at the start.'
      },
      goal: s => s.seen.includes('y:52'),
      done: {
        de: '**52 Jahre** sind 52 · 365 = 18 980 Tage, das sind 73 Runden des Tzolk’in. Diese Zeit heißt **Kalenderrunde**. Ein Datum mit beiden Namen kommt im Leben eines Menschen meist nur einmal wieder.\n\nDas 260er-Rad steht am Neujahrstag übrigens nur an 52 verschiedenen Stellen: immer 5 Tage auseinander.',
        zh: '**52 年**是 52 × 365 = 18 980 天，也就是卓尔金历的 73 圈。这段时间叫**历法循环**。带有两种名称的日期，在人的一生中多半只重现一次。\n\n顺便说，每逢新年，260 日轮只会停在 52 个不同的位置，彼此相隔 5 天。',
        en: '**52 years** are 52 · 365 = 18,980 days, which is 73 rounds of the Tzolk’in. This time is called the **Calendar Round**. A date with both names mostly comes back only once in a person’s life.\n\nOn New Year’s Day, by the way, the 260 wheel only ever stands at 52 different places: always 5 days apart.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'runde', y: 52 },
      text: {
        de: 'Für längere Zeiten zählten die Maya alle Tage seit einem Starttag durch: die **Lange Zählung**. Am **21. Dezember 2012** (nach der üblichen Umrechnung) war ein großer Abschnitt von 1 872 000 Tagen voll.\n\nEin Weltuntergang war das nicht. Es war wie ein Kilometerzähler, der umspringt: Danach wird weitergezählt.\n\n**Zum Ausprobieren:** Wann fällt dein Geburtstag wieder auf denselben Wochentag? Welche zwei Räder laufen da nebeneinander, und was bringt sie durcheinander?',
        zh: '对更长的时间，玛雅人从一个起始日开始连续数天数：**长历法**。按通常的换算，**2012 年 12 月 21 日**，一个 1 872 000 天的大周期满了。\n\n那不是世界末日，就像汽车里程表翻到新的一位：之后继续往下数。\n\n**动手试试：** 你的生日什么时候会再次落在同一个星期几？这里是哪两个轮子在并排转？又是什么打乱了它们？',
        en: 'For longer times the Maya counted all days since a starting day: the **Long Count**. On **21 December 2012** (by the usual conversion) a large section of 1,872,000 days was full.\n\nIt was not the end of the world. It was like a mileage counter turning over: after that the counting goes on.\n\n**Try it out:** when does your birthday fall on the same day of the week again? Which two wheels run side by side there, and what mixes them up?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Räder haben 6 und 9 Zähne. Nach wie vielen Zähnen treffen sich die Marken wieder?',
            zh: '两个轮子分别有 6 齿和 9 齿。多少齿后标记再次相遇？',
            en: 'Two wheels have 6 and 9 teeth. After how many teeth do the marks meet again?'
          },
          options: [{ de: '18', zh: '18', en: '18' }, { de: '54', zh: '54', en: '54' }, { de: '15', zh: '15', en: '15' }],
          answer: 0,
          explain: { de: '18 ist die kleinste Zahl in beiden Reihen.', zh: '18 是两个数列里共有的最小的数。', en: '18 is the smallest number in both sequences.' }
        },
        {
          q: {
            de: 'Ein Bus fährt alle 10 Minuten, ein anderer alle 12. Um 8 Uhr starten beide zugleich. Wann wieder?',
            zh: '一路公交每 10 分钟一班，另一路每 12 分钟一班，8 点同时发车。下次同时发车是几点？',
            en: 'One bus runs every 10 minutes, another every 12. At 8 o’clock both start together. When do they again?'
          },
          options: [{ de: '8:22 Uhr', zh: '8:22', en: '8:22' }, { de: '10:00 Uhr', zh: '10:00', en: '10:00' }, { de: '9:00 Uhr', zh: '9:00', en: '9:00' }],
          answer: 2,
          explain: { de: 'Das kleinste gemeinsame Vielfache von 10 und 12 ist 60.', zh: '10 和 12 的最小公倍数是 60。', en: 'The least common multiple of 10 and 12 is 60.' }
        },
        {
          q: {
            de: 'Heute ist 1 Imix. Welche Zahl trägt der Tag in 20 Tagen?',
            zh: '今天是 1 Imix。20 天后那天的数字是几？',
            en: 'Today is 1 Imix. Which number does the day in 20 days carry?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '8', zh: '8', en: '8' }, { de: '21', zh: '21', en: '21' }],
          answer: 1,
          explain: { de: '20 = 13 + 7, also sieben weiter als 1.', zh: '20 = 13 + 7，所以比 1 多七位。', en: '20 = 13 + 7, so seven further than 1.' }
        },
        {
          q: { de: 'Was geschah am 21. Dezember 2012 im Maya-Kalender?', zh: '2012 年 12 月 21 日，玛雅历法里发生了什么？', en: 'What happened in the Maya calendar on 21 December 2012?' },
          options: [
            { de: 'Der Kalender hörte für immer auf.', zh: '历法永远结束了。', en: 'The calendar stopped for ever.' },
            { de: 'Ein langer Zählabschnitt war voll, der nächste begann.', zh: '一个长周期满了，下一个开始了。', en: 'A long counting section was full, the next one began.' },
            { de: 'Die Maya sagten den Weltuntergang voraus.', zh: '玛雅人预言了世界末日。', en: 'The Maya predicted the end of the world.' }
          ],
          answer: 1,
          explain: { de: 'Wie beim Jahreswechsel, nur viel seltener.', zh: '就像跨年，只是罕见得多。', en: 'Like the turn of the year, only much rarer.' }
        }
      ]
    }
  ]
});
