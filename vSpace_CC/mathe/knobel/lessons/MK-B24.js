/* MK-B24 · Doppelt gezählt? Ein- und Ausschalten / 数重了吗？容斥原理 / Counted twice? Inclusion and exclusion */
Lab.lesson({
  id: 'MK-B24',
  requires: [{ src: 'sims/mengen3d.js', module: true }],
  sim: () => Sims.mengen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zwei' },
      text: {
        de: 'Die Zahlen **1 bis 30**. Wie viele davon sind durch 2 **oder** durch 3 teilbar? „Oder“ heißt hier: durch mindestens eine der beiden.\n\nDer Turm über einer Zahl zeigt, **wie oft** sie gezählt wurde. Schalte „+ durch 2 teilbare“ und danach „+ durch 3 teilbare“ ein.',
        zh: '从 **1 到 30** 的数，有几个能被 2 **或** 3 整除？这里的“或”指至少被其中一个整除。\n\n数字上方的塔表示它被数了**几次**。先打开“+ 2 的倍数”，再打开“+ 3 的倍数”。',
        en: 'The numbers **1 to 30**. How many of them are divisible by 2 **or** by 3? “Or” means here: by at least one of the two.\n\nThe tower above a number shows **how often** it has been counted. Switch on “+ divisible by 2” and then “+ divisible by 3”.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', za: true, zb: true, xab: false, hide: true, locked: ['za', 'zb', 'xab', 'weg'] },
      text: {
        de: '15 Zahlen sind durch 2 teilbar, 10 durch 3. Sind also 15 + 10 = 25 Zahlen durch 2 oder 3 teilbar?',
        zh: '15 个数能被 2 整除，10 个能被 3 整除。那么能被 2 或 3 整除的有 15 + 10 = 25 个吗？',
        en: '15 numbers are divisible by 2, 10 by 3. So are 15 + 10 = 25 numbers divisible by 2 or 3?'
      },
      options: [
        { de: 'Nein, es sind weniger.', zh: '不是，比这少。', en: 'No, there are fewer.' },
        { de: 'Ja, genau 25.', zh: '是，正好 25 个。', en: 'Yes, exactly 25.' },
        { de: 'Nein, es sind mehr.', zh: '不是，比这多。', en: 'No, there are more.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zwei', reset: true },
      text: {
        de: 'Schalte die Teile so, dass **jede** gesuchte Zahl genau einmal gezählt ist. Alle Türme sind dann grün und gleich hoch.',
        zh: '打开合适的部分，使**每个**要找的数恰好数一次。这时所有的塔都是绿色，而且一样高。',
        en: 'Switch the parts so that **every** wanted number is counted exactly once. Then all towers are green and equally high.'
      },
      goal: s => s.seen.includes('ok:zwei'),
      done: {
        de: '15 + 10 − 5 = **20**.\n\n6, 12, 18, 24 und 30 sind durch beides teilbar und wurden doppelt gezählt. Darum zieht man sie **einmal** wieder ab. Dann bleiben sie genau einmal übrig.',
        zh: '15 + 10 − 5 = **20**。\n\n6、12、18、24 和 30 两个都能整除，被数了两次，所以要**减去一次**，这样就恰好各数一次。',
        en: '15 + 10 − 5 = **20**.\n\n6, 12, 18, 24 and 30 are divisible by both and were counted twice. So you subtract them **once** again. Then they remain exactly once.'
      }
    },
    {
      type: 'predict',
      sim: {
        teil: 'drei',
        za: true,
        zb: true,
        zc: true,
        xab: true,
        xac: true,
        xbc: true,
        zabc: false,
        hide: true,
        locked: ['za', 'zb', 'zc', 'xab', 'xac', 'xbc', 'zabc', 'weg']
      },
      text: {
        de: 'Jetzt drei Arten: durch 2, 3 **oder** 5. Wir addieren die drei Arten und ziehen die drei **Überschneidungen zu zweit** ab. Wie oft ist dann die **30** gezählt?',
        zh: '现在有三类：能被 2、3 **或** 5 整除。把三类相加，再减去三个**两两重叠**。这时 **30** 被数了几次？',
        en: 'Now three kinds: by 2, 3 **or** 5. We add the three kinds and subtract the three **overlaps of two**. How often is the **30** counted then?'
      },
      options: [{ de: 'genau einmal', zh: '恰好一次', en: 'exactly once' }, { de: 'gar nicht', zh: '一次也没有', en: 'not at all' }, { de: 'zweimal', zh: '两次', en: 'twice' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'drei', reset: true },
      text: {
        de: 'Baue die richtige Rechnung für 2, 3 und 5. Achte am Ende besonders auf die **30**.',
        zh: '为 2、3、5 搭出正确的算式。最后特别注意 **30**。',
        en: 'Build the right calculation for 2, 3 and 5. Pay special attention to the **30** in the end.'
      },
      goal: s => s.seen.includes('ok:drei'),
      done: {
        de: '15 + 10 + 6 − 5 − 3 − 2 + 1 = **22**.\n\nDie 30 steckt in allen drei Arten: dreimal dazu, dreimal weg, also muss sie am Ende **einmal wieder dazu**.',
        zh: '15 + 10 + 6 − 5 − 3 − 2 + 1 = **22**。\n\n30 属于全部三类：加三次，减三次，所以最后要**再加一次**。',
        en: '15 + 10 + 6 − 5 − 3 − 2 + 1 = **22**.\n\nThe 30 is in all three kinds: added three times, taken away three times, so in the end it has to be **added once again**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'drei', za: true, zb: true, zc: true, xab: true, xac: true, xbc: true, zabc: true },
      text: {
        de: '**Das Prinzip von Ein- und Ausschalten** (Inklusion und Exklusion):\n\nalle einzeln **dazu**, alle Zweier-Überschneidungen **weg**, die Dreier-Überschneidung wieder **dazu**.\n\nBleiben von 30 Zahlen 30 − 22 = **8** übrig, die durch keine der drei teilbar sind: 1, 7, 11, 13, 17, 19, 23, 29. Oft ist gerade dieser Rest gefragt. Dann rechnet man zuerst das **Gegenteil** aus.',
        zh: '**容斥原理**：\n\n单独的全部**加上**，两两重叠全部**减去**，三者重叠再**加上**。\n\n30 个数中还剩 30 − 22 = **8** 个不能被三者中任何一个整除：1、7、11、13、17、19、23、29。题目常常问的正是剩下的部分，这时先算**反面**。',
        en: '**The principle of inclusion and exclusion**:\n\nall single ones **in**, all overlaps of two **out**, the overlap of three **in** again.\n\nOf 30 numbers 30 − 22 = **8** remain that are divisible by none of the three: 1, 7, 11, 13, 17, 19, 23, 29. Often it is this remainder that is asked for. Then you first calculate the **opposite**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einer Klasse mit 28 Kindern spielen 15 Fußball und 12 ein Instrument, 5 machen beides. Wie viele machen **keines** von beiden?',
            zh: '一个班 28 个孩子，15 个踢足球，12 个学乐器，5 个两样都做。**两样都不做**的有几个？',
            en: 'In a class of 28 children 15 play football and 12 an instrument, 5 do both. How many do **neither**?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '6', zh: '6', en: '6' }, { de: '22', zh: '22', en: '22' }],
          answer: 1,
          explain: {
            de: '15 + 12 − 5 = 22 machen mindestens eines. 28 − 22 = 6.',
            zh: '15 + 12 − 5 = 22 个至少做一样。28 − 22 = 6。',
            en: '15 + 12 − 5 = 22 do at least one. 28 − 22 = 6.'
          }
        },
        {
          q: {
            de: 'Warum zieht man die Zahlen ab, die durch 2 **und** 3 teilbar sind?',
            zh: '为什么要减去能同时被 2 **和** 3 整除的数？',
            en: 'Why are the numbers divisible by 2 **and** 3 subtracted?'
          },
          options: [
            { de: 'weil sie nicht gesucht sind', zh: '因为它们不是要找的', en: 'because they are not wanted' },
            { de: 'weil sie zu groß sind', zh: '因为它们太大', en: 'because they are too large' },
            { de: 'weil sie sonst doppelt gezählt wären', zh: '因为否则会被数两次', en: 'because otherwise they would be counted twice' }
          ],
          answer: 2,
          explain: { de: 'Sie gehören dazu, aber nur einmal.', zh: '它们应当算进去，但只算一次。', en: 'They belong to it, but only once.' }
        },
        {
          q: {
            de: 'Wie viele Zahlen von 1 bis 100 sind durch 2 oder durch 5 teilbar?',
            zh: '1 到 100 中，能被 2 或 5 整除的有几个？',
            en: 'How many numbers from 1 to 100 are divisible by 2 or by 5?'
          },
          options: [{ de: '70', zh: '70', en: '70' }, { de: '50', zh: '50', en: '50' }, { de: '60', zh: '60', en: '60' }],
          answer: 2,
          explain: { de: '50 + 20 − 10 = 60.', zh: '50 + 20 − 10 = 60。', en: '50 + 20 − 10 = 60.' }
        },
        {
          q: {
            de: 'Von 20 Kindern mögen 14 Äpfel und 11 Birnen. Wie viele mögen **mindestens** beides?',
            zh: '20 个孩子中 14 个喜欢苹果，11 个喜欢梨。**至少**有几个两样都喜欢？',
            en: 'Of 20 children 14 like apples and 11 like pears. How many like both **at least**?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '3', zh: '3', en: '3' }, { de: '0', zh: '0', en: '0' }],
          answer: 0,
          explain: {
            de: 'Höchstens 20 mögen wenigstens eines. Aus 14 + 11 − b ≤ 20 folgt b ≥ 5. Genau 5 ist möglich.',
            zh: '至少喜欢一样的最多 20 个。由 14 + 11 − b ≤ 20 得 b ≥ 5，正好 5 是可能的。',
            en: 'At most 20 like at least one. From 14 + 11 − b ≤ 20 it follows that b ≥ 5. Exactly 5 is possible.'
          }
        }
      ]
    }
  ]
});
