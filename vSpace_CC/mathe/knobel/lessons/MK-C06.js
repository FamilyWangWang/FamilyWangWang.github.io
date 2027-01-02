/* MK-C06 · Die falsche Münze / 找出假硬币 / The false coin */
Lab.lesson({
  id: 'MK-C06',
  requires: [{ src: 'sims/waage3d.js', module: true }],
  sim: () => Sims.waage3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { N: 3, art: 's', W: 1 },
      text: {
        de: 'Drei Münzen sehen gleich aus, aber **eine ist schwerer**. Du hast nur eine Balkenwaage ohne Gewichte.\n\nTippe eine Münze an: Sie wandert auf die linke Schale, dann auf die rechte, dann zurück auf den Tisch. Lege auf beide Seiten gleich viele und drücke „wiegen“.',
        zh: '三枚硬币看起来一样，但**有一枚较重**。你只有一架没有砝码的天平。\n\n点一枚硬币：它先到左盘，再到右盘，再回到桌上。两边放一样多，然后按“称量”。',
        en: 'Three coins look the same, but **one is heavier**. You only have a beam balance without weights.\n\nTap a coin: it moves to the left pan, then to the right, then back to the table. Put equally many on both sides and press “weigh”.'
      }
    },
    {
      type: 'task',
      sim: { N: 3, art: 's', W: 1, reset: true },
      text: { de: 'Finde die schwere Münze mit **einer** Wägung.', zh: '用**一次**称量找出较重的硬币。', en: 'Find the heavy coin with **one** weighing.' },
      goal: s => s.seen.includes('sieg:3:s:1'),
      done: {
        de: 'Eine links, eine rechts, eine bleibt liegen. Die Waage hat **drei** mögliche Antworten: links schwerer, rechts schwerer, gleich. Jede zeigt auf genau eine Münze.',
        zh: '左边一枚，右边一枚，桌上留一枚。天平有**三种**可能的回答：左重、右重、平衡。每种都恰好指向一枚硬币。',
        en: 'One left, one right, one stays on the table. The balance has **three** possible answers: left heavier, right heavier, equal. Each points to exactly one coin.'
      }
    },
    {
      type: 'predict',
      sim: { N: 9, art: 's', W: 2, hide: true, locked: ['wiegen', 'ab', 'neu'] },
      text: {
        de: 'Wie viele Münzen darfst du höchstens haben, damit **zwei** Wägungen sicher reichen? Wieder ist genau eine schwerer.',
        zh: '要保证称**两次**一定够，最多可以有几枚硬币？仍然恰好有一枚较重。',
        en: 'How many coins may you have at most so that **two** weighings are certain to be enough? Again exactly one is heavier.'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '9', zh: '9', en: '9' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { N: 9, art: 's', W: 2, reset: true },
      text: {
        de: 'Neun Münzen, zwei Wägungen. Achtung: Die Waage antwortet immer so **ungünstig** wie möglich. Glück hilft hier nicht.',
        zh: '九枚硬币，称两次。注意：天平总是给出对你最**不利**的回答，碰运气没有用。',
        en: 'Nine coins, two weighings. Careful: the balance always answers as **unfavourably** as possible. Luck does not help here.'
      },
      goal: s => s.seen.includes('sieg:9:s:2'),
      done: {
        de: 'Teile in **drei gleich große** Haufen: 3 gegen 3, 3 bleiben liegen. Egal was die Waage sagt, es bleiben nur 3 Kandidaten. Danach 1 gegen 1.\n\n9 → 3 → 1: Jede Wägung **drittelt** die Möglichkeiten.',
        zh: '分成**同样大的三堆**：3 枚对 3 枚，3 枚留着。不管天平怎么回答，都只剩 3 枚可疑的。再用 1 枚对 1 枚。\n\n9 → 3 → 1：每次称量把可能性变成**三分之一**。',
        en: 'Divide into **three equal** piles: 3 against 3, 3 stay on the table. Whatever the balance says, only 3 candidates remain. Then 1 against 1.\n\n9 → 3 → 1: every weighing **divides the possibilities by three**.'
      }
    },
    {
      type: 'explain',
      sim: { N: 10, art: 's', W: 2 },
      text: {
        de: '**Warum reichen zwei Wägungen nicht für zehn Münzen?** Zwei Wägungen haben zusammen höchstens 3 · 3 = **9** verschiedene Ergebnisse. Zehn Münzen sind zehn Möglichkeiten. Nach dem Schubfachprinzip gehören zwei Münzen zum selben Ergebnis, und die kann man dann nicht unterscheiden.\n\nProbiere es aus: Selbst die beste erste Wägung lässt 4 Kandidaten übrig.',
        zh: '**为什么十枚硬币称两次不够？** 两次称量最多有 3 × 3 = **9** 种不同结果。十枚硬币就有十种可能。由抽屉原理，有两枚硬币对应同一结果，就分不开了。\n\n试一试：即使第一次称得最好，也会剩下 4 枚可疑的。',
        en: '**Why are two weighings not enough for ten coins?** Two weighings together have at most 3 · 3 = **9** different results. Ten coins are ten possibilities. By the pigeonhole principle two coins belong to the same result, and then they cannot be told apart.\n\nTry it: even the best first weighing leaves 4 candidates.'
      }
    },
    {
      type: 'predict',
      sim: { N: 12, art: 'u', W: 3, hide: true, locked: ['wiegen', 'ab', 'neu'] },
      text: {
        de: 'Der Klassiker: **zwölf** Münzen, eine ist falsch, aber du weißt **nicht**, ob sie schwerer oder leichter ist. Wie viele Möglichkeiten gibt es am Anfang?',
        zh: '经典题：**十二枚**硬币，一枚是假的，但你**不知道**它偏重还是偏轻。开始时有几种可能？',
        en: 'The classic: **twelve** coins, one is false, but you do **not** know whether it is heavier or lighter. How many possibilities are there at the beginning?'
      },
      options: [{ de: '24', zh: '24', en: '24' }, { de: '12', zh: '12', en: '12' }, { de: '27', zh: '27', en: '27' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { N: 12, art: 'u', W: 3, reset: true },
      text: {
        de: 'Drei Wägungen haben 3 · 3 · 3 = 27 Ergebnisse, das reicht vielleicht für 24 Möglichkeiten. Nach der ersten Wägung dürfen höchstens **9** übrig sein.\n\nStelle eine erste Wägung auf, die das **in jedem Fall** schafft. Die Zahlen unter der Waage helfen dir. Du musst noch nicht wiegen.',
        zh: '三次称量有 3 × 3 × 3 = 27 种结果，对 24 种可能也许够用。第一次称完，最多只能剩 **9** 种。\n\n摆出一种**无论如何**都能做到这一点的第一次称量。下方的数字会帮你。暂时不用称。',
        en: 'Three weighings have 3 · 3 · 3 = 27 results, perhaps enough for 24 possibilities. After the first weighing at most **9** may be left.\n\nSet up a first weighing that manages this **in every case**. The numbers below the balance help you. You need not weigh yet.'
      },
      goal: s => s.seen.includes('plan:12:u:8'),
      done: {
        de: 'Nur **4 gegen 4** klappt: Es bleiben immer genau 8 Möglichkeiten. Bei 3 gegen 3 blieben im Gleichgewicht 12, bei 5 gegen 5 blieben sonst 10.\n\nMit der richtigen Fortsetzung findet man die Münze tatsächlich in drei Wägungen. Wenn du magst, versuche es. Der ganze Weg steht auf der Wissensseite.',
        zh: '只有 **4 枚对 4 枚**可行：总是恰好剩下 8 种可能。如果 3 对 3，平衡时剩 12 种；如果 5 对 5，不平衡时剩 10 种。\n\n接着正确地称，确实三次就能找到。愿意的话可以试试，完整做法在知识页上。',
        en: 'Only **4 against 4** works: exactly 8 possibilities are always left. With 3 against 3 there would be 12 left if balanced, with 5 against 5 there would be 10 otherwise.\n\nWith the right continuation the coin really is found in three weighings. Try it if you like. The whole way is on the knowledge page.'
      }
    },
    {
      type: 'explain',
      sim: { N: 12, art: 'u', W: 3 },
      text: {
        de: '**Ein Rezept für viele Aufgaben:**\n\n1. Zähle die **Möglichkeiten**.\n2. Zähle die **Antworten**, die ein Versuch geben kann (Waage 3, Ja-Nein-Frage 2).\n3. Plane jeden Schritt so, dass auch der **schlechteste** Fall klein bleibt.\n\nDie Zahl der Ergebnisse gibt eine Schranke, die Strategie gibt das Beispiel. Erst beides zusammen ist ein vollständiger Beweis.',
        zh: '**适用于许多题目的步骤：**\n\n1. 数一数有多少种**可能**。\n2. 数一数一次试验能给出几种**回答**（天平 3 种，是非题 2 种）。\n3. 规划每一步，使**最坏**的情况也尽量小。\n\n结果的种数给出界，策略给出例子。两者合起来才是完整的证明。',
        en: '**A recipe for many problems:**\n\n1. Count the **possibilities**.\n2. Count the **answers** one trial can give (balance 3, yes-no question 2).\n3. Plan every step so that even the **worst** case stays small.\n\nThe number of results gives a bound, the strategy gives the example. Only both together are a complete proof.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Genau eine von **27** Münzen ist schwerer. Wie viele Wägungen reichen sicher?',
            zh: '**27** 枚硬币中恰好一枚较重。称几次一定够？',
            en: 'Exactly one of **27** coins is heavier. How many weighings are certain to be enough?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '9', zh: '9', en: '9' }, { de: '5', zh: '5', en: '5' }],
          answer: 0,
          explain: {
            de: '27 → 9 → 3 → 1. Weniger geht nicht, denn zwei Wägungen haben nur 9 Ergebnisse.',
            zh: '27 → 9 → 3 → 1。不能更少，因为两次只有 9 种结果。',
            en: '27 → 9 → 3 → 1. Fewer is impossible, because two weighings have only 9 results.'
          }
        },
        {
          q: {
            de: 'Ich denke mir eine Zahl von 1 bis 16. Wie viele **Ja-Nein-Fragen** brauchst du sicher höchstens, wenn du geschickt fragst?',
            zh: '我想一个 1 到 16 的数。你问得巧的话，最多用几个**是非题**就一定能猜到？',
            en: 'I think of a number from 1 to 16. How many **yes-no questions** do you need at most for certain if you ask cleverly?'
          },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '15', zh: '15', en: '15' }, { de: '4', zh: '4', en: '4' }],
          answer: 2,
          explain: { de: 'Jede Frage halbiert: 16 → 8 → 4 → 2 → 1.', zh: '每个问题减半：16 → 8 → 4 → 2 → 1。', en: 'Every question halves: 16 → 8 → 4 → 2 → 1.' }
        },
        {
          q: {
            de: 'Acht Münzen, eine ist schwerer. Du wiegst **3 gegen 3**, es ist Gleichgewicht. Wie geht es weiter?',
            zh: '八枚硬币，一枚较重。你用 **3 枚对 3 枚**，平衡。接下来怎么办？',
            en: 'Eight coins, one is heavier. You weigh **3 against 3**, it is balanced. How does it go on?'
          },
          options: [
            { de: 'Alle acht sind noch möglich.', zh: '八枚都还有可能。', en: 'All eight are still possible.' },
            { de: 'Die beiden übrigen gegeneinander wiegen.', zh: '把剩下的两枚互相比较。', en: 'Weigh the two remaining ones against each other.' },
            { de: 'Man braucht noch zwei Wägungen.', zh: '还需要称两次。', en: 'Two more weighings are needed.' }
          ],
          answer: 1,
          explain: {
            de: 'Die schwere liegt unter den zwei übrigen. Eine Wägung entscheidet.',
            zh: '较重的在剩下的两枚中，再称一次就知道。',
            en: 'The heavy one is among the two remaining. One weighing decides.'
          }
        },
        {
          q: { de: 'Warum darf man bei der Planung nicht auf Glück hoffen?', zh: '规划时为什么不能指望运气？', en: 'Why must you not hope for luck when planning?' },
          options: [
            { de: 'weil die Waage ungenau ist', zh: '因为天平不准', en: 'because the balance is inexact' },
            { de: 'weil die Strategie auch im ungünstigsten Fall klappen muss', zh: '因为策略在最不利的情况下也必须成功', en: 'because the strategy must work even in the worst case' },
            { de: 'weil man sonst mehr Münzen braucht', zh: '因为否则需要更多硬币', en: 'because otherwise you need more coins' }
          ],
          answer: 1,
          explain: {
            de: '„Sicher“ heißt: bei jeder möglichen Antwort der Waage.',
            zh: '“一定”指的是：无论天平怎样回答。',
            en: '“For certain” means: with every possible answer of the balance.'
          }
        }
      ]
    }
  ]
});
