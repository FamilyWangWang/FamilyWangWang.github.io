/* MK-B09 · Teiler und das Rätsel der 30 Spinde / 因数与 30 个储物柜之谜 / Divisors and the puzzle of the 30 lockers */
Lab.lesson({
  id: 'MK-B09',
  requires: [{ src: 'sims/spinde3d.js', module: true }],
  sim: () => Sims.spinde3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rechteck', n: 12, b: 4, locked: ['n'] },
      text: {
        de: '12 Würfel passen genau in Reihen zu je 4. Nichts bleibt übrig, also ist **4 ein Teiler von 12**.\n\nÄndere die Breite der Reihen. Blaue Würfel stehen in vollen Reihen, rote sind übrig.',
        zh: '12 个方块正好排成每排 4 个，一个不剩，所以 **4 是 12 的因数**。\n\n改变每排的个数。蓝色方块在满的排里，红色是剩下的。',
        en: '12 cubes fit exactly into rows of 4. Nothing is left over, so **4 is a divisor of 12**.\n\nChange the width of the rows. Blue cubes stand in full rows, red ones are left over.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rechteck', n: 12, b: 5, reset: true, locked: ['n'] },
      text: { de: 'Finde **alle** Breiten, bei denen die 12 Würfel aufgehen.', zh: '找出使 12 个方块正好排满的**所有**宽度。', en: 'Find **all** widths for which the 12 cubes work out.' },
      goal: s => [1, 2, 3, 4, 6, 12].every(b => s.seen.includes('r:12:' + b)),
      done: {
        de: '1, 2, 3, 4, 6 und 12. Zahlen ohne Lücke abzusuchen lohnt sich nur bis 3. Denn jeder kleine Teiler hat einen großen Partner: **1 · 12, 2 · 6, 3 · 4**.',
        zh: '1、2、3、4、6 和 12。其实只要逐个试到 3 就够了，因为每个小因数都有一个大的搭档：**1 × 12、2 × 6、3 × 4**。',
        en: '1, 2, 3, 4, 6 and 12. Searching number by number is only needed up to 3. For every small divisor has a large partner: **1 · 12, 2 · 6, 3 · 4**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'paare', n: 16, hide: true, locked: ['n'] },
      text: { de: 'Teiler kommen in Paaren. Wie ist das bei **16**?', zh: '因数总是成对出现。**16** 的情况怎样？', en: 'Divisors come in pairs. What about **16**?' },
      options: [
        { de: '16 hat eine gerade Zahl von Teilern.', zh: '16 有偶数个因数。', en: '16 has an even number of divisors.' },
        { de: '16 hat nur die Teiler 1 und 16.', zh: '16 只有因数 1 和 16。', en: '16 has only the divisors 1 and 16.' },
        { de: '16 hat eine ungerade Zahl von Teilern.', zh: '16 有奇数个因数。', en: '16 has an odd number of divisors.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'paare', n: 16, reset: true },
      text: {
        de: 'Suche zwischen 1 und 36 mindestens **vier Zahlen** mit einer ungeraden Zahl von Teilern. Sie haben einen roten Teiler ohne Partner.',
        zh: '在 1 到 36 之间找出至少**四个**因数个数为奇数的数。它们有一个没有搭档的红色因数。',
        en: 'Find at least **four numbers** between 1 and 36 with an odd number of divisors. They have a red divisor without a partner.'
      },
      goal: s => s.seen.filter(x => x.startsWith('u:')).length >= 4,
      done: {
        de: '1, 4, 9, 16, 25, 36: Das sind genau die **Quadratzahlen**. Bei 16 ist 4 · 4 das mittlere Paar, und die beiden Partner sind dieselbe Zahl. Bei allen anderen Zahlen hat jeder Teiler einen **anderen** Partner.',
        zh: '1、4、9、16、25、36：正好是**平方数**。16 的中间一对是 4 × 4，两个搭档是同一个数。其他的数，每个因数都有一个**不同的**搭档。',
        en: '1, 4, 9, 16, 25, 36: these are exactly the **square numbers**. For 16 the middle pair is 4 · 4, and the two partners are the same number. For all other numbers every divisor has a **different** partner.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'spinde', k: 3, locked: [] },
      text: {
        de: '**Das Spind-Rätsel.** In einem Flur stehen 30 geschlossene Spinde. 30 Kinder gehen nacheinander vorbei.\n\nKind 1 verändert jede Tür, Kind 2 jede zweite, Kind 3 jede dritte und so weiter. **Verändern** heißt: offene Türen schließen, geschlossene öffnen.\n\nDie Türen des letzten Kindes haben einen goldenen Rand. Probiere ein paar Kinder aus.',
        zh: '**储物柜之谜。** 走廊里有 30 个关着的储物柜。30 个孩子依次走过。\n\n第 1 个孩子改变每一扇门，第 2 个改变每第二扇，第 3 个改变每第三扇，以此类推。**改变**就是：开的关上，关的打开。\n\n刚走过的孩子动过的门有金色边框。试几个孩子看看。',
        en: '**The locker puzzle.** There are 30 closed lockers in a corridor. 30 children walk past one after another.\n\nChild 1 changes every door, child 2 every second one, child 3 every third one and so on. **Changing** means: closing open doors, opening closed ones.\n\nThe doors of the last child have a golden border. Try a few children.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spinde', k: 0, hide: true, locked: ['k'] },
      text: { de: 'Alle 30 Kinder sind vorbeigegangen. Welche Türen stehen offen?', zh: '30 个孩子都走过了。哪些门是开着的？', en: 'All 30 children have walked past. Which doors are open?' },
      options: [
        { de: 'die mit Quadratzahlen', zh: '编号是平方数的', en: 'those with square numbers' },
        { de: 'die mit ungeraden Zahlen', zh: '编号是奇数的', en: 'those with odd numbers' },
        { de: 'die mit Primzahlen', zh: '编号是质数的', en: 'those with prime numbers' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spinde', k: 0, reset: true },
      text: { de: 'Lass **alle 30** Kinder vorbeigehen.', zh: '让**全部 30 个**孩子走过。', en: 'Let **all 30** children walk past.' },
      goal: s => s.seen.includes('k:30'),
      done: {
        de: 'Offen sind 1, 4, 9, 16 und 25.\n\n**Warum?** Kind k verändert Tür n genau dann, wenn k ein **Teiler** von n ist. Tür 12 wird also 6-mal verändert und ist am Ende wieder zu. Offen bleibt eine Tür nur bei einer ungeraden Zahl von Teilern, also bei einer Quadratzahl.',
        zh: '开着的是 1、4、9、16 和 25。\n\n**为什么？** 当且仅当 k 是 n 的**因数**时，第 k 个孩子才改变第 n 扇门。所以第 12 扇门被改变 6 次，最后又关上了。只有因数个数为奇数时门才开着，也就是平方数。',
        en: 'Open are 1, 4, 9, 16 and 25.\n\n**Why?** Child k changes door n exactly when k is a **divisor** of n. So door 12 is changed 6 times and is closed again in the end. A door stays open only with an odd number of divisors, so for a square number.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'paare', n: 36 },
      text: {
        de: '**Was du für Aufgaben mitnimmst:**\n\n1. Suche Teiler immer **paarweise**: 36 = 1 · 36 = 2 · 18 = 3 · 12 = 4 · 9 = 6 · 6.\n2. Übersetze die Geschichte in Mathematik. „Jede k-te Tür“ heißt „k teilt die Nummer“.\n3. Nach dem „Wie oft?“ kommt oft die Frage **gerade oder ungerade**.',
        zh: '**做题时要记住：**\n\n1. 找因数总要**成对**地找：36 = 1 × 36 = 2 × 18 = 3 × 12 = 4 × 9 = 6 × 6。\n2. 把故事翻译成数学。“每第 k 扇门”就是“k 整除编号”。\n3. 问完“多少次”，常常就要问**奇数还是偶数**。',
        en: '**What to take along for problems:**\n\n1. Always look for divisors **in pairs**: 36 = 1 · 36 = 2 · 18 = 3 · 12 = 4 · 9 = 6 · 6.\n2. Translate the story into mathematics. “Every k-th door” means “k divides the number”.\n3. After “how often?” there often comes the question **even or odd**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Teiler hat 20?', zh: '20 有几个因数？', en: 'How many divisors does 20 have?' },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '5', zh: '5', en: '5' }],
          answer: 1,
          explain: { de: '1 · 20, 2 · 10 und 4 · 5, also 6.', zh: '1 × 20、2 × 10、4 × 5，共 6 个。', en: '1 · 20, 2 · 10 and 4 · 5, so 6.' }
        },
        {
          q: {
            de: 'Statt 30 gibt es jetzt 100 Spinde und 100 Kinder. Wie viele Türen sind am Ende offen?',
            zh: '现在有 100 个储物柜和 100 个孩子。最后有几扇门开着？',
            en: 'Now there are 100 lockers and 100 children instead of 30. How many doors are open in the end?'
          },
          options: [{ de: '50', zh: '50', en: '50' }, { de: '25', zh: '25', en: '25' }, { de: '10', zh: '10', en: '10' }],
          answer: 2,
          explain: { de: 'Die Quadratzahlen 1, 4, 9, …, 100 sind 10 Stück.', zh: '平方数 1、4、9、……、100，共 10 个。', en: 'There are 10 square numbers 1, 4, 9, …, 100.' }
        },
        {
          q: {
            de: 'Wie oft wird Tür 18 verändert, wenn alle 30 Kinder vorbeigehen?',
            zh: '30 个孩子都走过时，第 18 扇门被改变几次？',
            en: 'How often is door 18 changed when all 30 children walk past?'
          },
          options: [{ de: '6-mal', zh: '6 次', en: '6 times' }, { de: '18-mal', zh: '18 次', en: '18 times' }, { de: '2-mal', zh: '2 次', en: 'twice' }],
          answer: 0,
          explain: { de: '18 hat die Teiler 1, 2, 3, 6, 9 und 18.', zh: '18 的因数是 1、2、3、6、9 和 18。', en: '18 has the divisors 1, 2, 3, 6, 9 and 18.' }
        },
        {
          q: {
            de: 'Eine Zahl hat **genau drei** Teiler. Was weiß man über sie?',
            zh: '某个数**正好有三个**因数。可以知道什么？',
            en: 'A number has **exactly three** divisors. What do you know about it?'
          },
          options: [
            { de: 'Sie ist durch 3 teilbar.', zh: '它能被 3 整除。', en: 'It is divisible by 3.' },
            { de: 'Sie ist ungerade.', zh: '它是奇数。', en: 'It is odd.' },
            { de: 'Sie ist eine Quadratzahl.', zh: '它是平方数。', en: 'It is a square number.' }
          ],
          answer: 2,
          explain: {
            de: 'Drei ist ungerade. Beispiele sind 4 und 25: Sie sind nicht durch 3 teilbar, und 4 ist gerade.',
            zh: '3 是奇数。例如 4 和 25：它们不能被 3 整除，而且 4 是偶数。',
            en: 'Three is odd. Examples are 4 and 25: they are not divisible by 3, and 4 is even.'
          }
        }
      ]
    }
  ]
});
