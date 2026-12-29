/* IN-D02 · Ein Geheimnis vor aller Ohren vereinbaren / 当着所有人约定一个秘密 / Agreeing on a secret in front of everybody */
Lab.lesson({
  id: 'IN-D02',
  requires: [{ src: 'sims/schluessel3d.js', module: true }],
  sim: () => Sims.schluessel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'uhr', x: 0, reset: true, locked: ['x'] },
      text: {
        de: 'Dein Browser spricht mit einem Server, den er noch nie gesehen hat. Jeder unterwegs kann mithören. Trotzdem haben beide nach Millisekunden einen gemeinsamen geheimen Schlüssel. Wie geht das?\n\nMit einer **Uhr**. Diese hat 23 Stunden, von 0 bis 22. Wir starten bei 1 und nehmen immer wieder **mal 5**. Was über 22 hinausgeht, läuft auf der Uhr weiter. Es zählt nur der Rest beim Teilen durch 23.',
        zh: '你的浏览器和一台从未见过的服务器通话，途中谁都能偷听。可是几毫秒后，双方就有了共同的秘密密钥。这怎么可能？\n\n靠一只**钟**。这只钟有 23 个小时，从 0 到 22。从 1 开始，反复**乘以 5**。超过 22 的部分在钟上接着转，只看除以 23 的余数。',
        en: 'Your browser talks to a server it has never seen before. Everybody on the way can listen in. Yet after milliseconds both have a common secret key. How does this work?\n\nWith a **clock**. This one has 23 hours, from 0 to 22. We start at 1 and keep multiplying **by 5**. Whatever goes beyond 22 runs on around the clock. Only the remainder of division by 23 counts.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'uhr', x: 0, reset: true },
      text: {
        de: 'Geh mindestens bis 5⁶. Finde dann heraus, bei welchem Exponenten der Zeiger auf **19** steht.',
        zh: '至少走到 5⁶。然后找出指数是几时指针指向 **19**。',
        en: 'Go at least up to 5⁶. Then find out at which exponent the hand points to **19**.'
      },
      goal: s => s.seen.includes('x:6') && s.seen.includes('x:15'),
      done: {
        de: '5¹⁵ landet auf 19. Vorwärts zu rechnen ist leicht. Rückwärts, von 19 zur 15, gibt es kein Muster: Du musstest suchen. So etwas heißt **Einwegfunktion**.',
        zh: '5¹⁵ 落在 19 上。正着算很容易。倒过来，从 19 求 15，却没有规律：你只能去找。这叫**单向函数**。',
        en: '5¹⁵ lands on 19. Calculating forwards is easy. Backwards, from 19 to 15, there is no pattern: you had to search. This is called a **one-way function**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tausch', a: 6, b: 15, hide: true, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Anna denkt sich **a = 6** und schickt 5⁶ = **8**. Ben denkt sich **b = 15** und schickt 5¹⁵ = **19**. Alle hören 5, 23, 8 und 19.\n\nNun nimmt Anna Bens 19 und rechnet **19⁶**. Ben nimmt Annas 8 und rechnet **8¹⁵**, alles auf der 23er-Uhr.',
        zh: '安娜想好 **a = 6**，发送 5⁶ = **8**。本想好 **b = 15**，发送 5¹⁵ = **19**。所有人都听到 5、23、8 和 19。\n\n接着安娜用本的 19 计算 **19⁶**，本用安娜的 8 计算 **8¹⁵**，全都在 23 小时的钟上。',
        en: 'Anna thinks of **a = 6** and sends 5⁶ = **8**. Ben thinks of **b = 15** and sends 5¹⁵ = **19**. Everybody hears 5, 23, 8 and 19.\n\nNow Anna takes Ben’s 19 and calculates **19⁶**. Ben takes Anna’s 8 and calculates **8¹⁵**, all on the 23-hour clock.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tausch', a: 6, b: 15, hide: true, reset: true, locked: ['a', 'b'] },
      text: { de: 'Wie verhalten sich die beiden Ergebnisse 19⁶ und 8¹⁵ zueinander?', zh: '19⁶ 和 8¹⁵ 这两个结果是什么关系？', en: 'How do the two results 19⁶ and 8¹⁵ compare?' },
      options: [
        { de: 'Sie sind gleich.', zh: '相等。', en: 'They are equal.' },
        { de: '8¹⁵ ist größer, weil 15 größer ist als 6.', zh: '8¹⁵ 更大，因为 15 比 6 大。', en: '8¹⁵ is larger because 15 is larger than 6.' },
        { de: 'Sie sind verschieden, erst zusammen ergeben sie den Schlüssel.', zh: '不相等，合起来才是密钥。', en: 'They are different, only together do they give the key.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tausch', a: 6, b: 15, reset: true },
      text: {
        de: 'Verstelle beide Geheimzahlen. Finde ein Paar, bei dem der gemeinsame Schlüssel **2** ist, aber ein anderes als 6 und 15.',
        zh: '改变两个秘密数。找出一对使共同密钥为 **2** 的数，但不能是 6 和 15。',
        en: 'Change both secret numbers. Find a pair for which the common key is **2**, but not 6 and 15.'
      },
      goal: s => s.seen.some(x => x.startsWith('k:') && x.endsWith(',2') && x !== 'k:6,15,2'),
      done: {
        de: 'Beide erhalten immer dieselbe Zahl, denn (5ᵃ)ᵇ = (5ᵇ)ᵃ = 5ᵃᵇ. Zum Beispiel ergibt a = 1, b = 2 genau 5² = 25, also 2. Wer nur zuhört, kennt weder a noch b. Diesen **Schlüsseltausch** veröffentlichten Whitfield Diffie und Martin Hellman 1976.',
        zh: '双方得到的数总是相同，因为 (5ᵃ)ᵇ = (5ᵇ)ᵃ = 5ᵃᵇ。例如 a = 1、b = 2 得到 5² = 25，也就是 2。只在旁边偷听的人既不知道 a 也不知道 b。这种**密钥交换**由惠特菲尔德·迪菲和马丁·赫尔曼在 1976 年发表。',
        en: 'Both always get the same number, because (5ᵃ)ᵇ = (5ᵇ)ᵃ = 5ᵃᵇ. For example a = 1, b = 2 gives exactly 5² = 25, that is 2. Whoever only listens knows neither a nor b. Whitfield Diffie and Martin Hellman published this **key exchange** in 1976.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mauer', n: 8, reset: true },
      text: {
        de: 'Bei 23 probiert man schnell alles durch. Echte Uhren sind riesig. Ein Lauscher testet **eine Billion** Zahlen pro Sekunde. Finde die kleinste Länge, bei der er länger braucht, als das Weltall alt ist (violette Linie, rund 1,4 · 10¹⁰ Jahre).',
        zh: '只有 23 个小时，很快就能全试一遍。真正的钟非常巨大。偷听者每秒试**一万亿**个数。找出最短的长度，使他需要的时间超过宇宙的年龄（紫线，约 1.4 · 10¹⁰ 年）。',
        en: 'With 23 everything is soon tried out. Real clocks are huge. An eavesdropper tests **a trillion** numbers per second. Find the smallest length at which they need longer than the age of the universe (violet line, about 1.4 · 10¹⁰ years).'
      },
      goal: s => s.seen.includes('n:99'),
      done: {
        de: 'Schon bei **99 Bit**. Anna und Ben brauchen dafür höchstens 198 Rechenschritte. Jedes weitere Bit verdoppelt die Arbeit des Lauschers und kostet die beiden nur zwei Schritte. In Wirklichkeit gibt es schlauere Angriffe als Durchprobieren. Deshalb benutzt man bei dieser Art von Uhr mindestens 2048 Bit.',
        zh: '只要 **99 比特**。安娜和本为此最多只需 198 步。每多一个比特，偷听者的工作量就翻一倍，而他们俩只多两步。实际上存在比逐个试更聪明的攻击，所以这种钟至少要用 2048 比特。',
        en: 'As little as **99 bits**. Anna and Ben need at most 198 steps for this. Every further bit doubles the eavesdropper’s work and costs the two of them only two steps. In reality there are cleverer attacks than trying everything out. That is why at least 2048 bits are used with this kind of clock.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was zeigt eine 7-Stunden-Uhr (0 bis 6) für 3⁴?', zh: '在 7 小时的钟（0 到 6）上，3⁴ 指向几？', en: 'What does a 7-hour clock (0 to 6) show for 3⁴?' },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
          answer: 1,
          explain: { de: '3⁴ = 81 = 11 · 7 + 4', zh: '3⁴ = 81 = 11 · 7 + 4', en: '3⁴ = 81 = 11 · 7 + 4' }
        },
        {
          q: { de: 'Was darf ein Lauscher auf keinen Fall erfahren?', zh: '哪一样绝不能让偷听者知道？', en: 'What must an eavesdropper never learn?' },
          options: [
            { de: 'Annas Zahl a', zh: '安娜的数 a', en: 'Anna’s number a' },
            { de: 'die Größe der Uhr', zh: '钟的大小', en: 'the size of the clock' },
            { de: 'Bens verschickte Zahl 5ᵇ', zh: '本发出的数 5ᵇ', en: 'the number 5ᵇ Ben sends' }
          ],
          answer: 0,
          explain: {
            de: 'Mit a und dem öffentlichen 5ᵇ könnte er den Schlüssel selbst ausrechnen.',
            zh: '有了 a 和公开的 5ᵇ，他就能自己算出密钥。',
            en: 'With a and the public 5ᵇ they could work out the key themselves.'
          }
        },
        {
          q: {
            de: 'Die Geheimzahl wird um 10 Bit länger. Wie viel mehr Arbeit macht das Durchprobieren?',
            zh: '秘密数加长 10 比特。逐个试的工作量增加到多少倍？',
            en: 'The secret number gets 10 bits longer. How much more work is trying everything out?'
          },
          options: [
            { de: '10-mal so viel', zh: '10 倍', en: '10 times as much' },
            { de: '20-mal so viel', zh: '20 倍', en: '20 times as much' },
            { de: 'rund 1000-mal so viel', zh: '约 1000 倍', en: 'about 1000 times as much' }
          ],
          answer: 2,
          explain: { de: '2¹⁰ = 1024', zh: '2¹⁰ = 1024', en: '2¹⁰ = 1024' }
        }
      ]
    }
  ]
});
