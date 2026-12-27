/* P-D11 · Warten auf den Bus: Wahrscheinlichkeit als Fläche / 等公交车：概率就是面积 / Waiting for the bus: probability as area */
Lab.lesson({
  id: 'P-D11',
  requires: [{ src: 'sims/daten3d.js', module: true }],
  sim: () => Sims.daten3d({ mode: 'stetig' }),
  steps: [
    {
      type: 'explain',
      sim: { d: 'gleich', a: 0, b: 10, mitte: false, reset: true, locked: ['d', 'mitte'] },
      text: {
        de: 'Der Bus fährt genau alle 10 Minuten. Du kommst zu einem zufälligen Zeitpunkt zur Haltestelle. Die Wartezeit X kann jeden Wert zwischen 0 und 10 Minuten haben, auch 3,1415 Minuten.\n\nDas Glasfeld hat die Breite 10 und die Höhe 1/10, also die Fläche 1. Der blaue Teil ist die Wahrscheinlichkeit, dass X zwischen a und b liegt. Verschiebe a und b.',
        zh: '公交车正好每 10 分钟一班。你在随机的时刻来到车站。等车时间 X 可以是 0 到 10 分钟之间的任何值，也可以是 3.1415 分钟。\n\n玻璃区域宽 10，高 1/10，所以面积是 1。蓝色部分就是 X 在 a 和 b 之间的概率。移动 a 和 b。',
        en: 'The bus runs exactly every 10 minutes. You come to the stop at a random time. The waiting time X can have any value between 0 and 10 minutes, even 3.1415 minutes.\n\nThe glass field has the width 10 and the height 1/10, so the area 1. The blue part is the probability that X lies between a and b. Move a and b.'
      }
    },
    {
      type: 'predict',
      sim: { d: 'gleich', a: 0, b: 10, mitte: false, hide: true, locked: ['d', 'a', 'b', 'mitte'] },
      text: {
        de: 'Wie groß ist in diesem Modell die Wahrscheinlichkeit, **exakt** 3 Minuten zu warten, also nicht 2,99999 und nicht 3,00001?',
        zh: '在这个模型中，**恰好**等 3 分钟（不是 2.99999，也不是 3.00001）的概率是多少？',
        en: 'In this model, what is the probability of waiting **exactly** 3 minutes, so not 2.99999 and not 3.00001?'
      },
      options: [{ de: '0,3', zh: '0.3', en: '0.3' }, { de: '0,1', zh: '0.1', en: '0.1' }, { de: '0', zh: '0', en: '0' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { d: 'gleich', a: 0, b: 10, mitte: false, locked: ['d', 'mitte'] },
      text: {
        de: 'Stelle zuerst 2 bis 5 Minuten ein. Schiebe danach beide Grenzen auf 3.',
        zh: '先调到 2 到 5 分钟。然后把两个界限都移到 3。',
        en: 'First set 2 to 5 minutes. Then move both limits to 3.'
      },
      goal: s => s.seen.includes('i:gleich:2:5') && s.seen.includes('i:gleich:3:3'),
      done: {
        de: '2 bis 5 Minuten: Breite 3 mal Höhe 0,1 ist 0,3. Bei a = b = 3 bleibt nur ein Strich ohne Breite, seine Fläche ist 0.\n\nWahrscheinlichkeiten gehören hier zu **Bereichen**, nicht zu einzelnen Werten.',
        zh: '2 到 5 分钟：宽 3 乘高 0.1，等于 0.3。a = b = 3 时，只剩一条没有宽度的线，面积是 0。\n\n在这里，概率属于**一段范围**，而不是单个值。',
        en: '2 to 5 minutes: width 3 times height 0.1 is 0.3. For a = b = 3 only a line without width is left, its area is 0.\n\nProbabilities belong to **ranges** here, not to single values.'
      }
    },
    {
      type: 'predict',
      sim: { d: 'gleich', a: 0, b: 10, mitte: false, hide: true, locked: ['d', 'a', 'b', 'mitte'] },
      text: {
        de: 'Zwei Freunde kommen unabhängig voneinander, jeder zu einem zufälligen Zeitpunkt innerhalb derselben 10 Minuten. Wie wahrscheinlich ist es, dass nach 5 Minuten schon **beide** da sind?',
        zh: '两位朋友互不影响，各自在同一段 10 分钟内的随机时刻到达。5 分钟后**两人都**已经到的概率是多少？',
        en: 'Two friends come independently of each other, each at a random time within the same 10 minutes. How likely is it that **both** are already there after 5 minutes?'
      },
      options: [{ de: '1/2', zh: '1/2', en: '1/2' }, { de: '1/4', zh: '1/4', en: '1/4' }, { de: '1/5', zh: '1/5', en: '1/5' }],
      answer: 1
    },
    {
      type: 'explain',
      sim: { d: 'drei', a: 0, b: 5, mitte: false, locked: ['d', 'mitte'] },
      text: {
        de: 'Jeder ist mit Wahrscheinlichkeit 1/2 in den ersten 5 Minuten da, beide also mit 1/2 · 1/2 = 1/4. Allgemein: P(X ≤ x) = (x/10)².\n\nDazu gehört die [[dichtefunktion]] f(x) = x/50. Sie steigt an: Dass erst spät beide da sind, ist wahrscheinlicher als früh. Das blaue Dreieck bis 5 hat die Fläche 5 · 0,1 / 2 = 0,25.',
        zh: '每个人在前 5 分钟内到达的概率是 1/2，两人都到的概率是 1/2 · 1/2 = 1/4。一般地：P(X ≤ x) = (x/10)²。\n\n对应的[[dichtefunktion]]是 f(x) = x/50。它是上升的：两人都到齐，较晚比较早更有可能。到 5 为止的蓝色三角形面积是 5 · 0.1 / 2 = 0.25。',
        en: 'Each is there within the first 5 minutes with probability 1/2, so both with 1/2 · 1/2 = 1/4. In general: P(X ≤ x) = (x/10)².\n\nThe [[dichtefunktion]] that goes with it is f(x) = x/50. It rises: it is more likely that both are there late than early. The blue triangle up to 5 has the area 5 · 0.1 / 2 = 0.25.'
      }
    },
    {
      type: 'task',
      sim: { d: 'drei', a: 0, b: 5, mitte: false, locked: ['d', 'mitte'] },
      text: {
        de: 'Lass a = 0. Finde das einstellbare b, bei dem die Wahrscheinlichkeit P(0 ≤ X ≤ b) möglichst nah an 1/2 liegt.',
        zh: '保持 a = 0。在滑块可选的值中，找出使 P(0 ≤ X ≤ b) 最接近 1/2 的 b。',
        en: 'Keep a = 0. Find the b you can set for which the probability P(0 ≤ X ≤ b) is as close as possible to 1/2.'
      },
      goal: s => s.d === 'drei' && s.a === 0 && s.b === 7,
      done: {
        de: 'b = 7 ergibt 0,49. Genau 1/2 wäre es bei b = √50 ≈ 7,07. Nach gut 7 Minuten sind also in der Hälfte der Fälle beide da. Dieser Wert heißt Median.',
        zh: 'b = 7 得 0.49。正好 1/2 是在 b = √50 ≈ 7.07 处。所以过了 7 分钟多一点，有一半的情况两人都到了。这个值叫中位数。',
        en: 'b = 7 gives 0.49. It would be exactly 1/2 at b = √50 ≈ 7.07. So after a good 7 minutes both are there in half of the cases. This value is called the median.'
      }
    },
    {
      type: 'task',
      sim: { d: 'gleich', a: 0, b: 10, mitte: false, locked: [] },
      text: {
        de: 'Schalte den Stützpunkt ein. Auf ihm wäre die Fläche im Gleichgewicht. Vergleiche beide Zufallsgrößen.',
        zh: '打开支点。把它放在下面，这块面积就能保持平衡。比较两个随机变量。',
        en: 'Switch on the support. The area would be balanced on it. Compare both random variables.'
      },
      goal: s => s.seen.includes('mitte:gleich') && s.seen.includes('mitte:drei'),
      done: {
        de: 'Bus: 5 Minuten, genau in der Mitte. Zwei Freunde: 6,67 Minuten, denn rechts liegt mehr Fläche. Der [[erwartungswert]] ist das Integral von x · f(x).',
        zh: '公交车：5 分钟，正好在中间。两位朋友：6.67 分钟，因为右边的面积更多。[[erwartungswert]]是 x · f(x) 的积分。',
        en: 'Bus: 5 minutes, exactly in the middle. Two friends: 6.67 minutes, because there is more area on the right. The [[erwartungswert]] is the integral of x · f(x).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'X hat auf [0; 4] die konstante Dichte f(x) = 0,25. Wie groß ist P(1 ≤ X ≤ 3)?',
            zh: 'X 在 [0; 4] 上的密度恒为 f(x) = 0.25。P(1 ≤ X ≤ 3) 是多少？',
            en: 'X has the constant density f(x) = 0.25 on [0; 4]. What is P(1 ≤ X ≤ 3)?'
          },
          options: [{ de: '0,5', zh: '0.5', en: '0.5' }, { de: '0,25', zh: '0.25', en: '0.25' }, { de: '0,75', zh: '0.75', en: '0.75' }],
          answer: 0,
          explain: { de: 'Breite 2 mal Höhe 0,25.', zh: '宽 2 乘高 0.25。', en: 'Width 2 times height 0.25.' }
        },
        {
          q: { de: 'Kann eine Dichte an einer Stelle größer als 1 sein?', zh: '密度在某处可以大于 1 吗？', en: 'Can a density be greater than 1 at some place?' },
          options: [
            { de: 'Nein, Wahrscheinlichkeiten sind höchstens 1.', zh: '不能，概率最大是 1。', en: 'No, probabilities are at most 1.' },
            { de: 'Ja, zum Beispiel f(x) = 2 auf [0; 0,5].', zh: '能，例如 [0; 0.5] 上的 f(x) = 2。', en: 'Yes, for example f(x) = 2 on [0; 0.5].' },
            { de: 'Nur wenn sie anderswo negativ ist.', zh: '只有在别处为负时才行。', en: 'Only if it is negative elsewhere.' }
          ],
          answer: 1,
          explain: {
            de: 'Nur die Gesamtfläche muss 1 sein: 0,5 · 2 = 1. Die Dichte selbst ist keine Wahrscheinlichkeit.',
            zh: '只要总面积是 1：0.5 · 2 = 1。密度本身不是概率。',
            en: 'Only the total area must be 1: 0.5 · 2 = 1. The density itself is not a probability.'
          }
        },
        {
          q: {
            de: 'X ist eine Zufallsgröße mit einer Dichte. Wie verhalten sich P(X ≤ 6) und P(X < 6)?',
            zh: 'X 是有密度的随机变量。P(X ≤ 6) 与 P(X < 6) 有什么关系？',
            en: 'X is a random variable with a density. How do P(X ≤ 6) and P(X < 6) compare?'
          },
          options: [
            { de: 'P(X ≤ 6) ist größer.', zh: 'P(X ≤ 6) 更大。', en: 'P(X ≤ 6) is greater.' },
            { de: 'P(X < 6) ist größer.', zh: 'P(X < 6) 更大。', en: 'P(X < 6) is greater.' },
            { de: 'Sie sind gleich.', zh: '相等。', en: 'They are equal.' }
          ],
          answer: 2,
          explain: { de: 'Der einzelne Wert 6 hat die Wahrscheinlichkeit 0.', zh: '单个值 6 的概率是 0。', en: 'The single value 6 has the probability 0.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { d: 'drei', a: 4, b: 8, mitte: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine stetige [[zufallsgroesse]] kann jeden Wert in einem Bereich annehmen. Einzelne Werte haben die Wahrscheinlichkeit 0.</li><li>P(a ≤ X ≤ b) ist die Fläche unter der [[dichtefunktion]] von a bis b, also ein Integral.</li><li>Eine Dichte ist nie negativ, und ihre gesamte Fläche ist 1.</li><li>Der [[erwartungswert]] ist die Stelle, an der die Fläche im Gleichgewicht wäre.</li></ul>',
        zh: '**小结**\n\n<ul><li>连续型[[zufallsgroesse]]可以取某个范围内的任何值。单个值的概率是 0。</li><li>P(a ≤ X ≤ b) 是[[dichtefunktion]]下从 a 到 b 的面积，也就是积分。</li><li>密度永远不为负，总面积是 1。</li><li>[[erwartungswert]]是这块面积保持平衡的位置。</li></ul>',
        en: '**Summary**\n\n<ul><li>A continuous [[zufallsgroesse]] can take any value in a range. Single values have the probability 0.</li><li>P(a ≤ X ≤ b) is the area under the [[dichtefunktion]] from a to b, that is an integral.</li><li>A density is never negative, and its whole area is 1.</li><li>The [[erwartungswert]] is the place where the area would balance.</li></ul>'
      }
    }
  ]
});
