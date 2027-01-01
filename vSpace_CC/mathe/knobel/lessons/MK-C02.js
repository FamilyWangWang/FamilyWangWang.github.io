/* MK-C02 · Messen mit zwei Krügen / 用两个水壶量水 / Measuring with two jugs */
Lab.lesson({
  id: 'MK-C02',
  requires: [{ src: 'sims/umfuellen3d.js', module: true }],
  sim: () => Sims.umfuellen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'spiel', p: 0, u: 0, v: 0, zuege: 0, weg: '0,0', locked: ['p'] },
      text: {
        de: 'Du hast einen Krug für **3 Liter** und einen für **5 Liter**, dazu beliebig viel Wasser. Die Krüge haben hier Striche nur zum Ablesen. Beim Umfüllen darfst du nur:\n\n– einen Krug ganz füllen,\n– einen Krug ganz leeren,\n– umgießen, bis der eine leer **oder** der andere voll ist.',
        zh: '你有一个 **3 升**的壶和一个 **5 升**的壶，水要多少有多少。壶上的刻度只供读数。倒水时只允许：\n\n– 把一个壶灌满；\n– 把一个壶倒空；\n– 从一个倒进另一个，直到这个空了**或**那个满了。',
        en: 'You have a jug for **3 litres** and one for **5 litres**, and as much water as you like. The marks on the jugs are only for reading. When moving water you may only:\n\n– fill a jug completely,\n– empty a jug completely,\n– pour until one is empty **or** the other is full.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'spiel', p: 0, reset: true, locked: ['p'] },
      text: {
        de: 'Schaffe genau **4 Liter** in einem der Krüge. Die Knöpfe findest du unter dem Bild. Ein voller Krug gießt auch beim Antippen um.',
        zh: '在其中一个壶里正好量出 **4 升**。按钮在图下方。点一下有水的壶也会倒水。',
        en: 'Get exactly **4 litres** into one of the jugs. You find the buttons under the picture. A jug with water also pours when you tap it.'
      },
      goal: s => s.seen.includes('l:0:4'),
      done: {
        de: 'Ein kurzer Weg hat 6 Züge: großen füllen, in den kleinen gießen (2 bleiben), kleinen leeren, die 2 umgießen, großen füllen, den kleinen auffüllen. Dabei geht genau 1 Liter weg, und **4** bleiben.\n\nIm Plan läuft der Punkt nur am **Rand** entlang: Nach jedem Zug ist immer ein Krug leer oder voll.',
        zh: '一条短的路线有 6 步：灌满大壶，倒进小壶（剩 2 升），倒空小壶，把 2 升倒过去，再灌满大壶，把小壶加满。这时正好倒走 1 升，剩下 **4** 升。\n\n在图上，点只沿着**边缘**移动：每一步之后，总有一个壶是空的或满的。',
        en: 'A short way has 6 moves: fill the large one, pour into the small one (2 remain), empty the small one, pour over the 2, fill the large one, top up the small one. Exactly 1 litre goes away, and **4** remain.\n\nIn the plan the point only runs along the **edge**: after every move one jug is always empty or full.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plan', p: 0, k: 0, hide: true, locked: ['p', 'k'] },
      text: {
        de: 'Neue Strategie ohne Nachdenken: Immer den **kleinen** Krug füllen und in den großen gießen. Ist der große voll, leeren und weitermachen. Welche Mengen stehen nach und nach im großen Krug?',
        zh: '一个不用动脑的策略：总是灌满**小**壶倒进大壶。大壶满了就倒空，接着倒。大壶里会依次出现哪些水量？',
        en: 'A new strategy without thinking: always fill the **small** jug and pour it into the large one. When the large one is full, empty it and go on. Which amounts appear in the large jug one after another?'
      },
      options: [
        { de: 'nur 3 und 1', zh: '只有 3 和 1', en: 'only 3 and 1' },
        { de: 'alle von 0 bis 4', zh: '从 0 到 4 全都有', en: 'all from 0 to 4' },
        { de: 'nur ungerade', zh: '只有奇数', en: 'only odd ones' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'plan', p: 0, k: 0, reset: true, locked: ['p'] },
      text: {
        de: 'Fülle den kleinen Krug **fünfmal** und lies nach jedem Mal ab.',
        zh: '灌小壶**五次**，每次之后读数。',
        en: 'Fill the small jug **five times** and read off after each time.'
      },
      goal: s => [1, 2, 3, 4, 5].every(k => s.seen.includes('k:0:' + k)),
      done: {
        de: '3, 1, 4, 2, 0: Das sind die **Reste** von 3, 6, 9, 12, 15 beim Teilen durch 5. Denn hinein kommen immer 3 Liter, weg gehen immer 5.\n\nNach zwei Füllungen ist 2 · 3 − 1 · 5 = **1** Liter da. Wer 1 Liter hat, kann jede Literzahl bis 5 erreichen.',
        zh: '3、1、4、2、0：正是 3、6、9、12、15 除以 5 的**余数**。因为每次倒进 3 升，倒掉的总是 5 升。\n\n灌两次后有 2 × 3 − 1 × 5 = **1** 升。能得到 1 升，就能得到 5 以内的任何整数升。',
        en: '3, 1, 4, 2, 0: these are the **remainders** of 3, 6, 9, 12, 15 on division by 5. For 3 litres always go in, 5 always go away.\n\nAfter two fillings 2 · 3 − 1 · 5 = **1** litre is there. Whoever has 1 litre can reach every number of litres up to 5.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spiel', p: 1, hide: true, locked: ['p', 'fa', 'fb', 'la', 'lb', 'ab', 'ba', 'neu'] },
      text: {
        de: 'Jetzt fassen die Krüge **4 und 6 Liter**. Kann man genau 5 Liter abmessen?',
        zh: '现在两个壶是 **4 升和 6 升**。能正好量出 5 升吗？',
        en: 'Now the jugs hold **4 and 6 litres**. Can you measure exactly 5 litres?'
      },
      options: [
        { de: 'Nein, nie.', zh: '不能，永远不能。', en: 'No, never.' },
        { de: 'Ja, mit mindestens 8 Zügen.', zh: '能，至少 8 步。', en: 'Yes, with at least 8 moves.' },
        { de: 'Ja, aber nur im kleinen Krug.', zh: '能，但只能在小壶里。', en: 'Yes, but only in the small jug.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spiel', p: 1, reset: true, locked: ['p'] },
      text: {
        de: 'Probiere mit 4 und 6 Litern mindestens **6 Züge**. Welche Mengen kommen vor?',
        zh: '用 4 升和 6 升的壶至少试 **6 步**。会出现哪些水量？',
        en: 'Try at least **6 moves** with 4 and 6 litres. Which amounts occur?'
      },
      goal: s => s.seen.includes('versuch:1'),
      done: {
        de: 'Nur 0, 2, 4 und 6. Am Anfang sind beide Füllstände durch 2 teilbar. Füllen, Leeren und Umgießen addieren oder subtrahieren nur gerade Mengen. „Gerade“ ist also eine **Invariante**, und 5 ist ungerade.',
        zh: '只有 0、2、4 和 6。开始时两个水量都能被 2 整除。灌满、倒空、互倒都只是加减偶数。所以“偶数”是一个**不变量**，而 5 是奇数。',
        en: 'Only 0, 2, 4 and 6. At the beginning both levels are divisible by 2. Filling, emptying and pouring only add or subtract even amounts. So “even” is an **invariant**, and 5 is odd.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'plan', p: 2, k: 0, reset: true },
      text: {
        de: 'Finde mit den Krügen **4 l und 7 l** heraus, nach wie vielen Füllungen genau **1 Liter** und genau **6 Liter** im großen stehen.',
        zh: '用 **4 升和 7 升**的壶，找出灌几次小壶后，大壶里正好有 **1 升**，几次后正好有 **6 升**。',
        en: 'With the jugs **4 l and 7 l** find out after how many fillings there are exactly **1 litre** and exactly **6 litres** in the large one.'
      },
      goal: s => s.seen.includes('k:2:2') && s.seen.includes('k:2:5'),
      done: {
        de: '2 · 4 − 1 · 7 = **1** und 5 · 4 − 2 · 7 = **6**. Bei 7 Füllungen kommt jeder Rest von 0 bis 6 genau einmal vor.\n\n**Regel:** Messbar sind genau die Vielfachen des **ggT** der beiden Krüge, bis zur Größe des großen Krugs.',
        zh: '2 × 4 − 1 × 7 = **1**，5 × 4 − 2 × 7 = **6**。灌 7 次，0 到 6 的每个余数恰好出现一次。\n\n**规律：** 能量出的正好是两壶容量**最大公因数**的倍数，最多到大壶的容量。',
        en: '2 · 4 − 1 · 7 = **1** and 5 · 4 − 2 · 7 = **6**. In 7 fillings every remainder from 0 to 6 occurs exactly once.\n\n**Rule:** exactly the multiples of the **gcd** of the two jugs can be measured, up to the size of the large jug.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'plan', p: 1, k: 3 },
      text: {
        de: '**Zwei Hälften eines Beweises.**\n\n„Nur Vielfache des ggT“: Jeder Zug erhält die Teilbarkeit. Das ist ein **Invariantenargument**.\n\n„Alle Vielfachen“: Die Strategie mit dem kleinen Krug erreicht sie wirklich. Das ist eine **Konstruktion**.\n\nBei „Was ist alles möglich?“ brauchst du immer beides.',
        zh: '**证明的两个部分。**\n\n“只能是最大公因数的倍数”：每一步都保持整除性。这是**不变量论证**。\n\n“所有的倍数都行”：用小壶的策略确实能得到它们。这是**构造**。\n\n遇到“哪些是可能的？”，两部分都不能少。',
        en: '**Two halves of a proof.**\n\n“Only multiples of the gcd”: every move preserves the divisibility. That is an **invariant argument**.\n\n“All the multiples”: the strategy with the small jug really reaches them. That is a **construction**.\n\nFor “What is possible at all?” you always need both.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Krüge mit 6 l und 9 l: Welche Menge kann man in **einem** Krug genau abmessen?',
            zh: '6 升和 9 升的壶：**一个**壶里能正好量出哪个量？',
            en: 'Jugs of 6 l and 9 l: which amount can be measured exactly in **one** jug?'
          },
          options: [{ de: '4 l', zh: '4 升', en: '4 l' }, { de: '5 l', zh: '5 升', en: '5 l' }, { de: '3 l', zh: '3 升', en: '3 l' }],
          answer: 2,
          explain: {
            de: 'Der ggT ist 3: großen füllen, in den kleinen gießen, 3 l bleiben.',
            zh: '最大公因数是 3：灌满大壶倒进小壶，剩 3 升。',
            en: 'The gcd is 3: fill the large one, pour into the small one, 3 l remain.'
          }
        },
        {
          q: {
            de: 'Krüge 5 l und 8 l, immer den kleinen in den großen gießen, den vollen großen leeren. Was steht nach der **zweiten** Füllung im großen?',
            zh: '5 升和 8 升的壶，总是把小壶倒进大壶，大壶满了就倒空。灌**第二次**后大壶里有多少？',
            en: 'Jugs 5 l and 8 l, always pour the small one into the large one, empty the full large one. What is in the large one after the **second** filling?'
          },
          options: [{ de: '2 l', zh: '2 升', en: '2 l' }, { de: '5 l', zh: '5 升', en: '5 l' }, { de: '3 l', zh: '3 升', en: '3 l' }],
          answer: 0,
          explain: { de: '2 · 5 − 1 · 8 = 2.', zh: '2 × 5 − 1 × 8 = 2。', en: '2 · 5 − 1 · 8 = 2.' }
        },
        {
          q: {
            de: 'Mit 10-l- und 15-l-Eimern soll man 7 l abmessen. Wie begründest du am kürzesten, dass es nicht geht?',
            zh: '要用 10 升和 15 升的桶量出 7 升。怎样最简短地说明做不到？',
            en: 'With buckets of 10 l and 15 l you are to measure 7 l. What is the shortest way to explain that it is impossible?'
          },
          options: [
            { de: 'Ich habe 20 Züge probiert.', zh: '我试了 20 步。', en: 'I tried 20 moves.' },
            { de: 'Alle Mengen bleiben durch 5 teilbar, 7 ist es nicht.', zh: '所有的量始终能被 5 整除，7 不能。', en: 'All amounts stay divisible by 5, 7 is not.' },
            { de: '7 ist kleiner als 10.', zh: '7 比 10 小。', en: '7 is smaller than 10.' }
          ],
          answer: 1,
          explain: { de: 'Die Invariante erledigt alle Zugfolgen auf einmal.', zh: '不变量一次解决了所有走法。', en: 'The invariant deals with all sequences of moves at once.' }
        },
        {
          q: {
            de: 'Für welche Krüge kann man **jede** ganze Literzahl bis zur Größe des großen abmessen?',
            zh: '用哪两个壶能量出直到大壶容量的**每一个**整数升？',
            en: 'For which jugs can you measure **every** whole number of litres up to the size of the large one?'
          },
          options: [
            { de: '8 l und 12 l', zh: '8 升和 12 升', en: '8 l and 12 l' },
            { de: '9 l und 14 l', zh: '9 升和 14 升', en: '9 l and 14 l' },
            { de: '6 l und 15 l', zh: '6 升和 15 升', en: '6 l and 15 l' }
          ],
          answer: 1,
          explain: { de: 'Nur 9 und 14 sind teilerfremd.', zh: '只有 9 和 14 互质。', en: 'Only 9 and 14 are coprime.' }
        }
      ]
    }
  ]
});
