/* MK-C15 · Summen aus zwei Quadraten: Was ein Rest verrät / 两个平方数之和：余数透露了什么 / Sums of two squares: what a remainder reveals */
Lab.lesson({
  id: 'MK-C15',
  requires: [{ src: 'sims/quadratsumme3d.js', module: true }],
  sim: () => Sims.quadratsumme3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 5, rest: false },
      text: {
        de: 'Ein Wald aus Stäben: Am Platz (a | b) steht ein Stab der Höhe a² + b². Auch 0 ist erlaubt.\n\nDie Glasplatte liegt in der Höhe n. Endet ein Stab genau dort, leuchtet er: Dann ist n eine **Summe aus zwei Quadraten**. Hier ist 5 = 1² + 2².',
        zh: '一片柱子林：在位置 (a | b) 立着高 a² + b² 的柱子。0 也允许。\n\n玻璃板在高度 n 处。正好到那里的柱子会亮起来：这时 n 是**两个平方数之和**。这里 5 = 1² + 2²。',
        en: 'A forest of posts: at the place (a | b) stands a post of height a² + b². 0 is allowed too.\n\nThe glass plate lies at the height n. If a post ends exactly there, it lights up: then n is a **sum of two squares**. Here 5 = 1² + 2².'
      }
    },
    {
      type: 'task',
      sim: { n: 5, rest: false, locked: ['rest'], reset: true },
      text: {
        de: 'Finde eine Zahl bis 50, die sich auf **zwei wirklich verschiedene** Arten schreiben lässt. 1² + 2² und 2² + 1² zählen als eine.',
        zh: '找一个不超过 50 的数，能用**两种真正不同**的方式写出。1² + 2² 和 2² + 1² 算同一种。',
        en: 'Find a number up to 50 that can be written in **two really different** ways. 1² + 2² and 2² + 1² count as one.'
      },
      goal: s => s.seen.includes('n:25') || s.seen.includes('n:50'),
      done: {
        de: 'Es gibt genau zwei solche Zahlen bis 50:\n\n25 = 5² + 0² = 4² + 3²\n50 = 7² + 1² = 5² + 5²',
        zh: '50 以内恰好有两个这样的数：\n\n25 = 5² + 0² = 4² + 3²\n50 = 7² + 1² = 5² + 5²',
        en: 'There are exactly two such numbers up to 50:\n\n25 = 5² + 0² = 4² + 3²\n50 = 7² + 1² = 5² + 5²'
      }
    },
    {
      type: 'predict',
      sim: { n: 49, rest: false, hide: true, locked: ['n', 'rest'] },
      text: {
        de: 'Teile Quadratzahlen durch 4: 0, 1, 4, 9, 16, 25, 36, 49, … Welche Reste kommen vor?',
        zh: '把平方数除以 4：0、1、4、9、16、25、36、49……会出现哪些余数？',
        en: 'Divide square numbers by 4: 0, 1, 4, 9, 16, 25, 36, 49, … Which remainders occur?'
      },
      options: [
        { de: '0, 1, 2 und 3', zh: '0、1、2 和 3', en: '0, 1, 2 and 3' },
        { de: 'nur 0 und 1', zh: '只有 0 和 1', en: 'only 0 and 1' },
        { de: 'nur 1 und 3', zh: '只有 1 和 3', en: 'only 1 and 3' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 3, rest: true, locked: ['rest'], reset: true },
      text: {
        de: 'Jetzt haben die Stäbe Farben nach ihrem Rest bei 4. Blau ist Rest 1, gelb Rest 2, grau Rest 0. Rot wäre Rest 3.\n\nProbiere mindestens **vier** Zahlen mit Rest 3, also 3, 7, 11, 15, …',
        zh: '现在柱子按除以 4 的余数上色。蓝色余 1，黄色余 2，灰色余 0，红色是余 3。\n\n至少试**四个**余 3 的数，即 3、7、11、15……',
        en: 'Now the posts are coloured by their remainder with 4. Blue is remainder 1, yellow 2, grey 0. Red would be 3.\n\nTry at least **four** numbers with remainder 3, so 3, 7, 11, 15, …'
      },
      goal: s => s.seen.filter(x => x.startsWith('n:') && +x.slice(2) % 4 === 3).length >= 4,
      done: {
        de: 'Keine leuchtet, und es gibt im ganzen Wald **keinen roten Stab**.\n\nDer Grund: Ein Quadrat hat Rest 0 oder 1. Zwei davon zusammen haben Rest 0, 1 oder 2, aber **nie 3**.',
        zh: '没有一个亮，而且整片林子里**没有红柱子**。\n\n原因：平方数余 0 或 1。两个加起来余 0、1 或 2，**绝不会是 3**。',
        en: 'None lights up, and in the whole forest there is **no red post**.\n\nThe reason: a square has remainder 0 or 1. Two of them together have remainder 0, 1 or 2, but **never 3**.'
      }
    },
    {
      type: 'predict',
      sim: { n: 27, rest: true, hide: true, locked: ['n', 'rest'] },
      text: { de: 'Ist **2027** eine Summe aus zwei Quadraten?', zh: '**2027** 是两个平方数之和吗？', en: 'Is **2027** a sum of two squares?' },
      options: [
        { de: 'Nein, das ist sicher.', zh: '不是，这是肯定的。', en: 'No, that is certain.' },
        { de: 'Ja, das ist sicher.', zh: '是，这是肯定的。', en: 'Yes, that is certain.' },
        { de: 'Dafür müsste man alle Quadrate bis 2027 durchprobieren.', zh: '要把 2027 以内的平方数都试一遍才知道。', en: 'For that you would have to try all squares up to 2027.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { n: 1, rest: true, locked: ['rest'], reset: true },
      text: {
        de: 'Gilt auch die Umkehrung: Ist jede Zahl **ohne** Rest 3 eine Summe aus zwei Quadraten? Suche ein Gegenbeispiel.',
        zh: '反过来也对吗：每个**不**余 3 的数都是两个平方数之和？找一个反例。',
        en: 'Does the converse hold as well: is every number **without** remainder 3 a sum of two squares? Look for a counterexample.'
      },
      goal: s => s.seen.some(x => x.startsWith('nein:') && +x.slice(5) % 4 !== 3),
      done: {
        de: 'Die Umkehrung ist **falsch**. Zum Beispiel haben 6, 12 und 21 einen anderen Rest und sind trotzdem keine Summen aus zwei Quadraten.\n\nDer Rest 3 ist also ein sicheres **Verbot**. Ein anderer Rest ist aber noch keine Erlaubnis.',
        zh: '反过来**不对**。例如 6、12、21 的余数不是 3，却仍然不是两个平方数之和。\n\n所以余 3 是可靠的**禁令**，而别的余数并不等于许可。',
        en: 'The converse is **false**. For example 6, 12 and 21 have another remainder and are still no sums of two squares.\n\nSo the remainder 3 is a sure **ban**. But another remainder is not yet a permission.'
      }
    },
    {
      type: 'explain',
      sim: { n: 45, rest: true },
      text: {
        de: '**Die ganze Wahrheit** (hier ohne Beweis): Zerlege n in Primfaktoren. n ist genau dann eine Summe aus zwei Quadraten, wenn jede Primzahl mit Rest 3 bei 4 darin **gerade oft** vorkommt.\n\n– 45 = 3 · 3 · 5: Die 3 kommt zweimal vor. 45 = 6² + 3².\n– 21 = 3 · 7: Die 3 kommt einmal vor. Es geht nicht.\n\n**Das Werkzeug zum Merken:** Bei Quadraten lohnt es sich, Reste bei 4 oder bei 8 zu betrachten.',
        zh: '**完整的结论**（这里不证明）：把 n 分解质因数。n 是两个平方数之和，当且仅当其中每个除以 4 余 3 的质数都出现**偶数次**。\n\n– 45 = 3 × 3 × 5：3 出现两次，45 = 6² + 3²。\n– 21 = 3 × 7：3 出现一次，不行。\n\n**要记住的工具：**遇到平方数，看看除以 4 或除以 8 的余数。',
        en: '**The whole truth** (without proof here): split n into prime factors. n is a sum of two squares exactly if every prime with remainder 3 with 4 occurs in it **an even number of times**.\n\n– 45 = 3 · 3 · 5: the 3 occurs twice. 45 = 6² + 3².\n– 21 = 3 · 7: the 3 occurs once. It does not work.\n\n**The tool to remember:** with squares it pays to look at remainders with 4 or with 8.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welchen Rest lässt das Quadrat einer **ungeraden** Zahl beim Teilen durch 4?',
            zh: '**奇数**的平方除以 4 余几？',
            en: 'What remainder does the square of an **odd** number leave when divided by 4?'
          },
          options: [{ de: 'immer 1', zh: '总是 1', en: 'always 1' }, { de: 'immer 3', zh: '总是 3', en: 'always 3' }, { de: '1 oder 3', zh: '1 或 3', en: '1 or 3' }],
          answer: 0,
          explain: { de: '(2k + 1)² = 4k² + 4k + 1.', zh: '(2k + 1)² = 4k² + 4k + 1。', en: '(2k + 1)² = 4k² + 4k + 1.' }
        },
        {
          q: { de: 'Welche Zahl ist eine Summe aus zwei Quadraten?', zh: '哪个数是两个平方数之和？', en: 'Which number is a sum of two squares?' },
          options: [{ de: '23', zh: '23', en: '23' }, { de: '31', zh: '31', en: '31' }, { de: '29', zh: '29', en: '29' }],
          answer: 2,
          explain: { de: '29 = 5² + 2². 23 und 31 haben Rest 3.', zh: '29 = 5² + 2²。23 和 31 余 3。', en: '29 = 5² + 2². 23 and 31 have remainder 3.' }
        },
        {
          q: { de: 'Eine Zahl hat bei 4 den Rest 1. Was weißt du?', zh: '某数除以 4 余 1。你知道什么？', en: 'A number has remainder 1 with 4. What do you know?' },
          options: [
            { de: 'Sie ist sicher eine Summe aus zwei Quadraten.', zh: '它一定是两个平方数之和。', en: 'It is certainly a sum of two squares.' },
            { de: 'Nichts Sicheres, man muss weiter prüfen.', zh: '还不能确定，要继续检查。', en: 'Nothing certain, you have to check further.' },
            { de: 'Sie ist sicher keine.', zh: '它一定不是。', en: 'It certainly is not.' }
          ],
          answer: 1,
          explain: { de: '5 geht, 21 geht nicht. Beide haben Rest 1.', zh: '5 可以，21 不行，两个都余 1。', en: '5 works, 21 does not. Both have remainder 1.' }
        },
        {
          q: {
            de: 'Kann die Summe zweier **ungerader** Quadratzahlen selbst eine Quadratzahl sein?',
            zh: '两个**奇**平方数的和，本身能是平方数吗？',
            en: 'Can the sum of two **odd** square numbers be a square number itself?'
          },
          options: [
            { de: 'ja, zum Beispiel 9 + 25', zh: '能，例如 9 + 25', en: 'yes, for example 9 + 25' },
            { de: 'nur bei großen Zahlen', zh: '只在数很大时', en: 'only for large numbers' },
            { de: 'nein, die Summe hat bei 4 den Rest 2', zh: '不能，和除以 4 余 2', en: 'no, the sum has remainder 2 with 4' }
          ],
          answer: 2,
          explain: { de: '1 + 1 = 2, und den Rest 2 hat kein Quadrat.', zh: '1 + 1 = 2，而没有平方数余 2。', en: '1 + 1 = 2, and no square has remainder 2.' }
        }
      ]
    }
  ]
});
