/* IN-B02 · Sortieren: Wer braucht weniger Vergleiche? / 排序：谁比较的次数更少？ / Sorting: who needs fewer comparisons? */
Lab.lesson({
  id: 'IN-B02',
  requires: [{ src: 'sims/sort3d.js', module: true }],
  sim: () => Sims.sort3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'blasen', schritt: 0, reset: true, locked: ['schritt'] },
      text: {
        de: 'Acht Säulen stehen durcheinander. Du siehst mit einem Blick, wie sie hingehören. Ein Computer kann das nicht: Er kann immer nur **zwei** Zahlen vergleichen und fragen, welche größer ist.\n\nEr braucht eine genaue Anleitung, Schritt für Schritt. So eine Anleitung heißt **Algorithmus**.',
        zh: '八根柱子乱七八糟地站着。你一眼就能看出该怎么排，计算机却不行：它每次只能比较**两个**数，问哪个更大。\n\n它需要一份一步一步的精确说明。这样的说明叫**算法**。',
        en: 'Eight columns stand in a jumble. You see at a glance where they belong. A computer cannot: it can only ever compare **two** numbers and ask which is larger.\n\nIt needs exact instructions, step by step. Such instructions are called an **algorithm**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'blasen', schritt: 0, hide: true, locked: ['schritt'] },
      text: {
        de: 'Die Anleitung lautet: Geh von links nach rechts, vergleiche immer zwei **Nachbarn** und tausche sie, wenn der linke größer ist. Was steht nach **einem** Durchgang ganz sicher richtig?',
        zh: '说明是：从左到右，每次比较两个**相邻**的数，如果左边更大就交换。走完**一遍**后，什么一定在正确的位置？',
        en: 'The instructions say: go from left to right, always compare two **neighbours** and swap them if the left one is larger. After **one** pass, what is certainly in the right place?'
      },
      options: [
        { de: 'die kleinste Zahl ganz links', zh: '最小的数在最左边', en: 'the smallest number at the far left' },
        { de: 'die größte Zahl ganz rechts', zh: '最大的数在最右边', en: 'the largest number at the far right' },
        { de: 'schon alle Zahlen', zh: '所有的数', en: 'all the numbers already' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'blasen', schritt: 0, reset: true },
      text: {
        de: 'Mach die ersten **7 Vergleiche** einzeln. Lauf dann weiter, bis alles sortiert ist.',
        zh: '一步一步做完前 **7 次比较**，然后继续，直到全部排好。',
        en: 'Do the first **7 comparisons** one by one. Then go on until everything is sorted.'
      },
      goal: s => s.seen.includes('b:7') && s.seen.includes('b:28'),
      done: {
        de: 'Die 8 wird wie eine Luftblase nach rechts getragen. Darum heißt das Verfahren **Bubblesort**. Die 1 rückt aber in jedem Durchgang nur einen Platz nach links. Im Ganzen sind es 28 Vergleiche.',
        zh: '8 像气泡一样被带到右边，所以这个方法叫**冒泡排序**。而 1 每一遍只向左挪一位。总共要比较 28 次。',
        en: 'The 8 is carried to the right like an air bubble. That is why the method is called **bubble sort**. But the 1 moves only one place to the left in each pass. Altogether it takes 28 comparisons.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mischen', runde: 0, reset: true },
      text: {
        de: 'Eine andere Idee: Mach aus je **zwei** sortierten Stapeln **einen**. Führe alle drei Runden aus und zähl die Vergleiche.',
        zh: '换个主意：把每**两堆**排好的合并成**一堆**。完成三轮，数一数比较次数。',
        en: 'Another idea: turn every **two** sorted piles into **one**. Carry out all three rounds and count the comparisons.'
      },
      goal: s => [1, 2, 3].every(i => s.seen.includes('m:' + i)),
      done: {
        de: 'Nur 17 statt 28. Beim Mischen sortierter Stapel musst du immer nur die beiden **vordersten** Zahlen vergleichen und die kleinere nehmen. Dieses Verfahren heißt **Mergesort**.',
        zh: '只要 17 次，而不是 28 次。合并两堆排好的数时，只需比较两堆**最前面**的数，拿走较小的那个。这个方法叫**归并排序**。',
        en: 'Only 17 instead of 28. When merging sorted piles you only ever have to compare the two numbers **at the front** and take the smaller one. This method is called **merge sort**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rennen', n: 8, hide: true, locked: ['n'] },
      text: {
        de: 'Statt 8 Zahlen sollen es **64** sein, also 8-mal so viele. Wie viele Vergleiche braucht Bubblesort ungefähr?',
        zh: '把 8 个数换成 **64** 个，也就是 8 倍。冒泡排序大约需要多少次比较？',
        en: 'Instead of 8 numbers there are to be **64**, that is 8 times as many. About how many comparisons does bubble sort need?'
      },
      options: [
        { de: 'auch 8-mal so viele: gut 200', zh: '也是 8 倍：200 多次', en: '8 times as many too: just over 200' },
        { de: 'ungefähr gleich viele: knapp 30', zh: '差不多一样：不到 30 次', en: 'about the same number: just under 30' },
        { de: 'etwa 70-mal so viele: gut 2000', zh: '大约 70 倍：2000 多次', en: 'about 70 times as many: just over 2000' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rennen', n: 8, reset: true },
      text: {
        de: 'Vergleiche beide Verfahren bei **64** und bei **1024** Zahlen.',
        zh: '比较两种方法在 **64** 个数和 **1024** 个数时的情况。',
        en: 'Compare both methods for **64** and for **1024** numbers.'
      },
      goal: s => s.seen.includes('r:64') && s.seen.includes('r:1024'),
      done: {
        de: 'Bei 1024 Zahlen braucht Bubblesort über eine halbe Million Vergleiche, Mergesort höchstens 9217. Je mehr Daten, desto größer der Vorsprung. Ein guter Algorithmus schlägt auf Dauer jeden schnelleren Computer.',
        zh: '1024 个数时，冒泡排序需要 50 多万次比较，归并排序最多 9217 次。数据越多，优势越大。从长远看，好的算法胜过任何更快的计算机。',
        en: 'For 1024 numbers bubble sort needs more than half a million comparisons, merge sort at most 9217. The more data, the greater the lead. In the long run a good algorithm beats any faster computer.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mischen', runde: 3, locked: ['runde'] },
      text: {
        de: 'Sortiert wird überall: Suchergebnisse, Musiklisten, Kontakte. In einer **sortierten** Liste findet man nämlich viel schneller etwas.\n\nBeim Raten einer Zahl von 1 bis 1000 fragst du ja auch: „Größer als 500?“ Mit jeder Antwort fällt die Hälfte weg. Nach höchstens zehn Fragen hast du sie. Das klappt nur, weil die Zahlen der Reihe nach liegen.',
        zh: '排序无处不在：搜索结果、歌单、联系人。因为在**排好序**的列表里找东西快得多。\n\n猜 1 到 1000 之间的数时，你也会问：“比 500 大吗？”每个回答都排除一半，最多十个问题就能猜到。之所以行得通，是因为这些数按顺序排列。',
        en: 'Sorting happens everywhere: search results, music lists, contacts. In a **sorted** list you find things much faster.\n\nWhen guessing a number from 1 to 1000 you also ask: "Larger than 500?" With every answer half drops out. After at most ten questions you have it. That works only because the numbers lie in order.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist ein Algorithmus?', zh: '什么是算法？', en: 'What is an algorithm?' },
          options: [
            { de: 'eine genaue Anleitung in Schritten', zh: '一份分步骤的精确说明', en: 'exact instructions in steps' },
            { de: 'ein besonders schneller Computer', zh: '一台特别快的计算机', en: 'an especially fast computer' },
            { de: 'eine Zahl mit vielen Stellen', zh: '一个位数很多的数', en: 'a number with many digits' }
          ],
          answer: 0,
          explain: { de: 'Auch ein Kochrezept ist im Grunde einer.', zh: '菜谱其实也是一种算法。', en: 'A cooking recipe is basically one too.' }
        },
        {
          q: {
            de: 'Zwei sortierte Stapel: 2, 6, 9 und 3, 4, 8. Welche beiden Zahlen vergleicht Mergesort zuerst?',
            zh: '两堆排好的数：2、6、9 和 3、4、8。归并排序先比较哪两个？',
            en: 'Two sorted piles: 2, 6, 9 and 3, 4, 8. Which two numbers does merge sort compare first?'
          },
          options: [{ de: '9 und 8', zh: '9 和 8', en: '9 and 8' }, { de: '2 und 3', zh: '2 和 3', en: '2 and 3' }, { de: '2 und 6', zh: '2 和 6', en: '2 and 6' }],
          answer: 1,
          explain: {
            de: 'Die kleinste Zahl von allen muss vorne auf einem der Stapel liegen.',
            zh: '所有数中最小的一定在某一堆的最前面。',
            en: 'The smallest number of all must lie at the front of one of the piles.'
          }
        },
        {
          q: {
            de: 'Bubblesort, vier Zahlen 4 3 2 1. Wie sieht die Reihe nach dem ersten Durchgang aus?',
            zh: '用冒泡排序处理 4 3 2 1，走完第一遍后是什么样？',
            en: 'Bubble sort, four numbers 4 3 2 1. What does the row look like after the first pass?'
          },
          options: [{ de: '1 2 3 4', zh: '1 2 3 4', en: '1 2 3 4' }, { de: '1 4 3 2', zh: '1 4 3 2', en: '1 4 3 2' }, { de: '3 2 1 4', zh: '3 2 1 4', en: '3 2 1 4' }],
          answer: 2,
          explain: {
            de: 'Die 4 wandert dreimal weiter, die anderen rücken einen Platz nach links.',
            zh: '4 向右移动三次，其他数各向左挪一位。',
            en: 'The 4 moves on three times, the others shift one place to the left.'
          }
        }
      ]
    }
  ]
});
