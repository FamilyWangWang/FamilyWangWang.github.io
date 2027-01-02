/* MK-B29 · Hören die Primzahlen irgendwann auf? / 质数会用完吗？ / Do the primes ever run out? */
Lab.lesson({
  id: 'MK-B29',
  requires: [{ src: 'sims/primzahl3d.js', module: true }],
  sim: () => Sims.primzahl3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'prod', wahl: [2, 3] },
      text: {
        de: 'Acht Teller, einer für jede Primzahl von 2 bis 19. Du wählst Teller aus. Daraus wird eine Zahl gebaut: Alle gewählten Primzahlen werden multipliziert, und dann kommt **1** dazu. Das ist N.\n\nDie roten Kugeln auf einem Teller zeigen den **Rest**, wenn man N durch diese Primzahl teilt.',
        zh: '八个盘子，从 2 到 19 每个质数一个。你来选盘子，用它们造一个数：把选中的质数全部相乘，再加 **1**，这就是 N。\n\n盘子上的红球表示 N 除以这个质数的**余数**。',
        en: 'Eight plates, one for every prime from 2 to 19. You choose plates. From them a number is built: all chosen primes are multiplied, and then **1** is added. That is N.\n\nThe red balls on a plate show the **remainder** when N is divided by this prime.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'prod', wahl: [], reset: true },
      text: {
        de: 'Wähle genau die drei Teller **2, 3 und 5**. Wie viele Kugeln liegen auf jedem gewählten Teller?',
        zh: '恰好选 **2、3、5** 三个盘子。每个选中的盘子上有几个球？',
        en: 'Choose exactly the three plates **2, 3 and 5**. How many balls lie on each chosen plate?'
      },
      goal: s => s.seen.includes('w:2,3,5'),
      done: {
        de: 'N = 2 · 3 · 5 + 1 = 31. Auf jedem gewählten Teller liegt genau **eine** Kugel.\n\nDas ist kein Zufall: 2 · 3 · 5 ist durch 2, durch 3 und durch 5 teilbar. Die 1 dahinter bleibt jedes Mal übrig.',
        zh: 'N = 2 × 3 × 5 + 1 = 31。每个选中的盘子上恰好有**一个**球。\n\n这不是巧合：2 × 3 × 5 能被 2、3、5 整除，后面加的 1 每次都剩下来。',
        en: 'N = 2 · 3 · 5 + 1 = 31. On every chosen plate there is exactly **one** ball.\n\nThat is no coincidence: 2 · 3 · 5 is divisible by 2, by 3 and by 5. The 1 after it is left over every time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'prod', wahl: [2, 3, 5, 7, 11, 13], hide: true, locked: ['tap', 'neu'] },
      text: {
        de: 'Jetzt sind sechs Primzahlen gewählt: N = 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031. Welchen Rest lässt N beim Teilen durch 13?',
        zh: '现在选了六个质数：N = 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031。N 除以 13 余几？',
        en: 'Now six primes are chosen: N = 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031. What remainder does N leave when divided by 13?'
      },
      options: [{ de: '0', zh: '0', en: '0' }, { de: '1', zh: '1', en: '1' }, { de: '12', zh: '12', en: '12' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'prod', wahl: [2, 3], reset: true },
      text: {
        de: 'Ist N immer selbst eine Primzahl? Suche eine Auswahl, bei der N **zusammengesetzt** ist. Achte darauf, welche Primzahlen in N stecken.',
        zh: 'N 本身总是质数吗？找一种选法，使 N 是**合数**。注意 N 里含有哪些质数。',
        en: 'Is N itself always a prime? Look for a selection for which N is **composite**. Watch which primes are contained in N.'
      },
      goal: s => s.seen.includes('zus'),
      done: {
        de: 'N muss keine Primzahl sein. Zum Beispiel ist 2 · 7 + 1 = 15 = 3 · 5.\n\nAber die Primfaktoren von N sind immer **neue**, also nicht gewählte. Ein gewählter Teller hat Rest 1, er kann N nicht teilen.',
        zh: 'N 不一定是质数，例如 2 × 7 + 1 = 15 = 3 × 5。\n\n但是 N 的质因数总是**新的**，即没有选过的。选中的盘子余数是 1，不可能整除 N。',
        en: 'N need not be a prime. For example 2 · 7 + 1 = 15 = 3 · 5.\n\nBut the prime factors of N are always **new**, not chosen ones. A chosen plate has the remainder 1, it cannot divide N.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'prod', wahl: [2, 3, 5, 7, 11, 13], hide: true, locked: ['tap', 'neu'] },
      text: {
        de: 'Jemand behauptet: „Hier ist eine Liste mit **allen** Primzahlen, mehr gibt es nicht.“ Wir multiplizieren alle Zahlen der Liste und addieren 1. Was folgt sicher?',
        zh: '有人说：“这张表里有**所有**质数，再没有别的了。”我们把表中的数全部相乘，再加 1。能确定得出什么？',
        en: 'Somebody claims: “Here is a list of **all** primes, there are no more.” We multiply all numbers of the list and add 1. What follows for certain?'
      },
      options: [
        { de: 'N ist selbst eine Primzahl.', zh: 'N 本身是质数。', en: 'N is a prime itself.' },
        { de: 'N ist durch jede Zahl der Liste teilbar.', zh: 'N 能被表中每个数整除。', en: 'N is divisible by every number of the list.' },
        { de: 'N hat einen Primfaktor, der nicht auf der Liste steht.', zh: 'N 有一个不在表中的质因数。', en: 'N has a prime factor that is not on the list.' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'prod', wahl: [2, 3, 5, 7, 11, 13] },
      text: {
        de: '**Der Beweis:**\n\n1. Nimm irgendeine endliche Liste von Primzahlen. Bilde N, das Produkt plus 1.\n2. N ist größer als 1, also hat N mindestens einen Primfaktor.\n3. Dieser steht nicht auf der Liste, denn jede Zahl der Liste lässt den Rest 1.\n\nAlso ist **jede** endliche Liste unvollständig: Die Primzahlen hören nie auf. Hier ist 30031 = 59 · 509, und beide Faktoren sind neu.',
        zh: '**证明：**\n\n1. 任取一张有限的质数表，作 N：全部乘积加 1。\n2. N 大于 1，所以 N 至少有一个质因数。\n3. 这个质因数不在表中，因为表中每个数除 N 都余 1。\n\n所以**任何**有限的表都不完整：质数永远不会用完。这里 30031 = 59 × 509，两个因数都是新的。',
        en: '**The proof:**\n\n1. Take any finite list of primes. Form N, the product plus 1.\n2. N is larger than 1, so N has at least one prime factor.\n3. It is not on the list, because every number of the list leaves the remainder 1.\n\nSo **every** finite list is incomplete: the primes never end. Here 30031 = 59 · 509, and both factors are new.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'luecke', k: 3, reset: true },
      text: {
        de: 'Die Primzahlen hören nie auf, aber sie können lange Pausen machen. Jeder Turm ist eine Zahl, zerlegt in gleiche Schichten.\n\nStelle k so ein, dass mindestens **fünf** aufeinanderfolgende Zahlen zusammengesetzt sind.',
        zh: '质数永远不会用完，但中间可以有很长的空档。每座塔是一个数，被切成一样的几层。\n\n调整 k，使至少**五个**连续的数都是合数。',
        en: 'The primes never end, but they can take long breaks. Every tower is a number, cut into equal layers.\n\nSet k so that at least **five** consecutive numbers are composite.'
      },
      goal: s => s.seen.includes('k:6') || s.seen.includes('k:7'),
      done: {
        de: '1 · 2 · 3 · 4 · 5 · 6 = 720 ist durch 2, 3, 4, 5 und 6 teilbar. Also ist 722 durch 2 teilbar, 723 durch 3, 724 durch 4, 725 durch 5 und 726 durch 6.\n\nMit größerem k wird die Pause **beliebig lang**. Trotzdem kommt danach wieder eine Primzahl.',
        zh: '1 × 2 × 3 × 4 × 5 × 6 = 720 能被 2、3、4、5、6 整除。所以 722 能被 2 整除，723 能被 3，724 能被 4，725 能被 5，726 能被 6。\n\nk 越大，空档就**想要多长有多长**。可是后面总还会出现质数。',
        en: '1 · 2 · 3 · 4 · 5 · 6 = 720 is divisible by 2, 3, 4, 5 and 6. So 722 is divisible by 2, 723 by 3, 724 by 4, 725 by 5 and 726 by 6.\n\nWith a larger k the break becomes **as long as you like**. Yet after it another prime comes.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Liste ist 3, 5, 11. Dann ist N = 166 = 2 · 83. Welche **neuen** Primzahlen hast du gefunden?',
            zh: '表中是 3、5、11。这时 N = 166 = 2 × 83。你找到了哪些**新的**质数？',
            en: 'The list is 3, 5, 11. Then N = 166 = 2 · 83. Which **new** primes have you found?'
          },
          options: [
            { de: 'nur 166', zh: '只有 166', en: 'only 166' },
            { de: '2 und 83', zh: '2 和 83', en: '2 and 83' },
            { de: 'nur 83, denn die 2 zählt nicht', zh: '只有 83，因为 2 不算', en: 'only 83, because 2 does not count' }
          ],
          answer: 1,
          explain: { de: 'Beide stehen nicht auf der Liste. Auch die 2 ist eine Primzahl.', zh: '两个都不在表中。2 也是质数。', en: 'Neither is on the list. The 2 is a prime too.' }
        },
        {
          q: { de: 'Warum addiert man die 1?', zh: '为什么要加 1？', en: 'Why is 1 added?' },
          options: [
            { de: 'damit N eine Primzahl wird', zh: '为了让 N 成为质数', en: 'so that N becomes a prime' },
            { de: 'damit N ungerade wird', zh: '为了让 N 成为奇数', en: 'so that N becomes odd' },
            { de: 'damit keine Zahl der Liste N teilt', zh: '为了让表中的数都不能整除 N', en: 'so that no number of the list divides N' }
          ],
          answer: 2,
          explain: {
            de: 'Ohne die 1 wäre das Produkt durch alle Zahlen der Liste teilbar.',
            zh: '不加 1 的话，乘积能被表中所有的数整除。',
            en: 'Without the 1 the product would be divisible by all numbers of the list.'
          }
        },
        {
          q: {
            de: '„Das Produkt der ersten n Primzahlen plus 1 ist immer eine Primzahl.“ Stimmt das?',
            zh: '“前 n 个质数的乘积加 1 总是质数。”对吗？',
            en: '“The product of the first n primes plus 1 is always a prime.” Is that right?'
          },
          options: [
            { de: 'Nein, 30031 = 59 · 509 ist ein Gegenbeispiel.', zh: '不对，30031 = 59 × 509 就是反例。', en: 'No, 30031 = 59 · 509 is a counterexample.' },
            { de: 'Ja, genau das wurde bewiesen.', zh: '对，证明的正是这一点。', en: 'Yes, exactly that was proved.' },
            { de: 'Ja, aber nur für ungerades n.', zh: '对，但只在 n 是奇数时。', en: 'Yes, but only for odd n.' }
          ],
          answer: 0,
          explain: { de: 'Für n = 1 bis 5 stimmt es, für n = 6 nicht mehr.', zh: 'n = 1 到 5 时对，n = 6 时就不对了。', en: 'It is right for n = 1 to 5, but no longer for n = 6.' }
        },
        {
          q: {
            de: 'Mit 10! ist das Produkt 1 · 2 · … · 10 gemeint. Welche Zahl ist **sicher** durch 7 teilbar?',
            zh: '10! 表示乘积 1 × 2 × … × 10。哪个数**一定**能被 7 整除？',
            en: '10! means the product 1 · 2 · … · 10. Which number is **certainly** divisible by 7?'
          },
          options: [{ de: '10! + 7', zh: '10! + 7', en: '10! + 7' }, { de: '10! + 1', zh: '10! + 1', en: '10! + 1' }, { de: '10! + 5', zh: '10! + 5', en: '10! + 5' }],
          answer: 0,
          explain: {
            de: '10! enthält den Faktor 7, und 7 dazu ändert den Rest nicht.',
            zh: '10! 含有因数 7，再加 7 余数不变。',
            en: '10! contains the factor 7, and adding 7 does not change the remainder.'
          }
        }
      ]
    }
  ]
});
