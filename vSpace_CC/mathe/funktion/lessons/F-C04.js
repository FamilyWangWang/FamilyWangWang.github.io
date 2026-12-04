/* F-C04 · Würfelzerfall und Exponentialfunktion / 掷骰子"衰变"与指数函数 / Dice decay and the exponential function */
Lab.lesson({
  id: 'F-C04',
  requires: [{ src: 'sims/decay3d.js', module: true }],
  sim: () => Sims.decay3d({ N0: 100 }),
  steps: [
    {
      type: 'explain',
      sim: { N0: 100, fresh: true, model: false, reset: true, locked: ['roll', 'N0', 'model'] },
      text: {
        de: 'Auf dem Tisch liegen 100 Würfel. Die Regel: Alle Würfel werden geworfen, und **jeder Würfel, der eine Sechs zeigt, wird weggenommen**. Mit den übrigen geht es in die nächste Runde.\n\nWie viele Würfel N sind nach k Runden noch übrig?',
        zh: '桌上有 100 个骰子。规则：把所有骰子掷一次，**掷出六点的骰子都拿走**。剩下的骰子进入下一轮。\n\nk 轮之后还剩下多少个骰子 N？',
        en: 'There are 100 dice on the table. The rule: all dice are thrown, and **every die that shows a six is taken away**. The others go on to the next round.\n\nHow many dice N are left after k rounds?'
      }
    },
    {
      type: 'task',
      sim: { N0: 100, model: false, locked: ['N0', 'model'] },
      text: {
        de: 'Würfle Runde für Runde, bis höchstens noch die Hälfte der Würfel (50) übrig ist.',
        zh: '一轮一轮地掷，直到剩下的骰子最多只有一半（50 个）。',
        en: 'Throw round by round until at most half of the dice (50) are left.'
      },
      goal: s => s.seen.includes('half:100'),
      done: {
        de: 'Meist ist das nach **etwa 4 Runden** so weit. Achte auf die Zahl der weggenommenen Würfel: Am Anfang sind es viele (um 17), später immer weniger – denn es fällt immer etwa **ein Sechstel der noch vorhandenen** Würfel weg, nicht eine feste Anzahl.',
        zh: '通常大约 **4 轮**就到了。注意每轮被拿走的骰子数：一开始很多（17 个左右），后来越来越少——因为每次拿走的大约是**剩下骰子的六分之一**，而不是一个固定的数。',
        en: 'Usually this takes **about 4 rounds**. Watch the number of dice taken away: many at first (around 17), then fewer and fewer – because each time about **one sixth of the remaining** dice go, not a fixed number.'
      }
    },
    {
      type: 'predict',
      sim: { N0: 100, model: false, locked: ['roll', 'N0', 'model'] },
      text: {
        de: 'Nach etwa 4 Runden ist die Hälfte der Würfel weg. Nach wie vielen Runden (von Anfang an gezählt) ist nur noch etwa ein **Viertel** übrig?',
        zh: '大约 4 轮之后，一半的骰子被拿走了。从头算起，大约多少轮之后只剩下约**四分之一**？',
        en: 'After about 4 rounds half of the dice are gone. After how many rounds (counted from the start) is only about a **quarter** left?'
      },
      options: [
        { de: 'nach etwa 6 Runden', zh: '约 6 轮之后', en: 'after about 6 rounds' },
        { de: 'nach etwa 8 Runden', zh: '约 8 轮之后', en: 'after about 8 rounds' },
        { de: 'nach etwa 16 Runden', zh: '约 16 轮之后', en: 'after about 16 rounds' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { N0: 100, locked: ['N0'] },
      text: {
        de: 'Würfle weiter bis mindestens Runde 12 (mit „+5 Runden“ geht es schneller) und schalte dann das Modell ein.',
        zh: '继续掷，至少到第 12 轮（用“+5 轮”更快），然后打开模型。',
        en: 'Keep throwing until at least round 12 (“+5 rounds” is faster), then switch on the model.'
      },
      goal: s => s.seen.includes('k:12') && s.seen.includes('model'),
      done: {
        de: 'Nach etwa 8 Runden ist noch ein Viertel da, nach etwa 12 Runden ein Achtel: **In je etwa 4 Runden halbiert sich die Anzahl** – egal, wie viele es gerade sind. Die Punkte streuen zufällig um die Modellkurve N₀ · (5/6)^k.',
        zh: '大约 8 轮后还剩四分之一，大约 12 轮后剩八分之一：**每过大约 4 轮，数量就减半**——不管当时还有多少个。这些点随机地散布在模型曲线 N₀ · (5/6)^k 周围。',
        en: 'After about 8 rounds a quarter is left, after about 12 rounds an eighth: **every 4 rounds or so the number halves** – no matter how many there are at the moment. The points scatter randomly around the model curve N₀ · (5/6)^k.'
      }
    },
    {
      type: 'explain',
      sim: { N0: 100, model: true, locked: ['N0'] },
      text: {
        de: 'Pro Runde bleiben im Mittel 5/6 der Würfel übrig. Nach k Runden wurde also k-mal mit 5/6 multipliziert:\n\n**N(k) = N₀ · (5/6)<sup>k</sup>**\n\nDie Variable k steht im **Exponenten** – das ist eine [[exponentialfunktion]]. Bei einer linearen Funktion käme pro Schritt immer **gleich viel** dazu oder weg; hier wird pro Schritt mit dem **gleichen Faktor** multipliziert. Die Zeit, nach der sich die Anzahl halbiert, heißt [[halbwertszeit]]: (5/6)<sup>3,8</sup> ≈ 0,5, also etwa 3,8 Runden. Genauso zerfallen radioaktive Atomkerne.',
        zh: '每轮平均剩下 5/6 的骰子。k 轮之后，就是乘了 k 次 5/6：\n\n**N(k) = N₀ · (5/6)<sup>k</sup>**\n\n变量 k 在**指数**上——这是一个[[exponentialfunktion]]。线性函数每一步总是增加或减少**同样多**；这里每一步都乘以**同一个因数**。数量减半所需的时间叫[[halbwertszeit]]：(5/6)<sup>3.8</sup> ≈ 0.5，也就是大约 3.8 轮。放射性原子核的衰变也是这样。',
        en: 'Each round, on average 5/6 of the dice remain. After k rounds we have multiplied by 5/6 k times:\n\n**N(k) = N₀ · (5/6)<sup>k</sup>**\n\nThe variable k is in the **exponent** – this is an [[exponentialfunktion]]. With a linear function the **same amount** would be added or taken away each step; here each step multiplies by the **same factor**. The time after which the number halves is the [[halbwertszeit]]: (5/6)<sup>3.8</sup> ≈ 0.5, i.e. about 3.8 rounds. Radioactive nuclei decay in exactly the same way.'
      }
    },
    {
      type: 'task',
      sim: { N0: 200, fresh: true, model: true, locked: [] },
      text: {
        de: 'Jetzt mit 200 Würfeln: Würfle, bis höchstens die Hälfte (100) übrig ist. Dauert es doppelt so lange?',
        zh: '现在用 200 个骰子：一直掷到最多剩一半（100 个）。会花两倍的时间吗？',
        en: 'Now with 200 dice: throw until at most half (100) are left. Does it take twice as long?'
      },
      goal: s => s.seen.includes('half:200'),
      done: {
        de: 'Nein – wieder nach etwa 4 Runden. Die [[halbwertszeit]] hängt nicht davon ab, wie viele Würfel man am Anfang hat: Mit mehr Würfeln fallen pro Runde auch entsprechend mehr weg.',
        zh: '不会——还是大约 4 轮。[[halbwertszeit]]与开始时有多少骰子无关：骰子越多，每轮拿走的也相应越多。',
        en: 'No – again after about 4 rounds. The [[halbwertszeit]] does not depend on how many dice you start with: with more dice, correspondingly more are taken away each round.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Neue Regel: Jeder Würfel, der eine 5 oder eine 6 zeigt, wird weggenommen. Mit welchem Faktor wird pro Runde im Mittel multipliziert?', zh: '新规则：掷出 5 点或 6 点的骰子都拿走。平均每轮乘以哪个因数？', en: 'New rule: every die showing a 5 or a 6 is taken away. By which factor is the number multiplied each round on average?' },
          options: [{ de: '1/3', zh: '1/3', en: '1/3' }, { de: '2/3', zh: '2/3', en: '2/3' }, { de: '5/6', zh: '5/6', en: '5/6' }],
          answer: 1,
          explain: { de: '2 von 6 Augenzahlen fallen weg, 4 von 6 bleiben: 4/6 = 2/3.', zh: '6 个点数中有 2 个被拿走，4 个留下：4/6 = 2/3。', en: '2 of the 6 faces go, 4 of 6 stay: 4/6 = 2/3.' }
        },
        {
          q: { de: 'Mit der Sechser-Regel und 100 Würfeln: Wie viele sind nach 6 Runden im Mittel noch da?', zh: '按“六点拿走”的规则，从 100 个骰子开始：6 轮后平均还剩多少个？', en: 'With the six rule and 100 dice: how many are left on average after 6 rounds?' },
          options: [{ de: 'keiner – jede Runde geht ein Sechstel weg', zh: '一个也不剩——每轮拿走六分之一', en: 'none – a sixth goes each round' }, { de: 'etwa 33', zh: '约 33 个', en: 'about 33' }, { de: 'etwa 50', zh: '约 50 个', en: 'about 50' }],
          answer: 1,
          explain: { de: '100 · (5/6)⁶ ≈ 33. Es geht jedes Mal ein Sechstel der **übrigen** Würfel weg, nicht ein Sechstel der ursprünglichen 100.', zh: '100 × (5/6)⁶ ≈ 33。每次拿走的是**剩下**骰子的六分之一，而不是最初 100 个的六分之一。', en: '100 · (5/6)⁶ ≈ 33. Each time a sixth of the **remaining** dice goes, not a sixth of the original 100.' }
        },
        {
          q: { de: 'Mit 1000 Würfeln (Sechser-Regel): Nach wie vielen Runden ist etwa die Hälfte übrig?', zh: '用 1000 个骰子（六点拿走）：大约多少轮后剩一半？', en: 'With 1000 dice (six rule): after how many rounds is about half left?' },
          options: [{ de: 'nach etwa 4 Runden', zh: '约 4 轮后', en: 'after about 4 rounds' }, { de: 'nach etwa 40 Runden', zh: '约 40 轮后', en: 'after about 40 rounds' }, { de: 'nach etwa 400 Runden', zh: '约 400 轮后', en: 'after about 400 rounds' }],
          answer: 0,
          explain: { de: 'Die Halbwertszeit hängt nur vom Faktor 5/6 ab, nicht von der Anfangszahl: (5/6)<sup>k</sup> ≈ 1/2 für k ≈ 3,8.', zh: '半衰期只取决于因数 5/6，与开始的数量无关：k ≈ 3.8 时 (5/6)<sup>k</sup> ≈ 1/2。', en: 'The half-life depends only on the factor 5/6, not on the starting number: (5/6)<sup>k</sup> ≈ 1/2 for k ≈ 3.8.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { N0: 100, model: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Fällt pro Schritt immer derselbe **Anteil** weg, wird mit einem festen Faktor multipliziert: N(k) = N₀ · q<sup>k</sup> – eine [[exponentialfunktion]].</li><li>Beim Würfeln mit der Sechser-Regel ist q = 5/6.</li><li>Die [[halbwertszeit]] ist immer gleich lang (hier etwa 3,8 Runden), egal wie groß N gerade ist.</li><li>Einzelne Versuche streuen zufällig um das Modell.</li></ul>',
        zh: '**小结**\n\n<ul><li>如果每一步都去掉同样的**比例**，就是乘以一个固定的因数：N(k) = N₀ · q<sup>k</sup>——一个[[exponentialfunktion]]。</li><li>按“六点拿走”的规则掷骰子，q = 5/6。</li><li>[[halbwertszeit]]总是一样长（这里约 3.8 轮），不管 N 当时有多大。</li><li>单次实验的结果随机地散布在模型周围。</li></ul>',
        en: '**Summary**\n\n<ul><li>If the same **share** goes away in every step, we multiply by a fixed factor: N(k) = N₀ · q<sup>k</sup> – an [[exponentialfunktion]].</li><li>For the dice with the six rule, q = 5/6.</li><li>The [[halbwertszeit]] is always equally long (here about 3.8 rounds), however large N is at the moment.</li><li>Single experiments scatter randomly around the model.</li></ul>'
      }
    }
  ]
});
