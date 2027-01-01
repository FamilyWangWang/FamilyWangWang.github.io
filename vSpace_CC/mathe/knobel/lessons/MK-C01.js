/* MK-C01 · Die größte Fliese: Euklids Verfahren / 最大的瓷砖：辗转相除法 / The largest tile: Euclid’s method */
Lab.lesson({
  id: 'MK-C01',
  requires: [{ src: 'sims/euklid3d.js', module: true }],
  sim: () => Sims.euklid3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fliesen', a: 30, b: 18, f: 4, locked: ['a', 'b'] },
      text: {
        de: 'Ein Boden ist 30 Einheiten lang und 18 breit. Er soll mit gleich großen **quadratischen** Fliesen belegt werden, ohne zu schneiden.\n\nMit Seite 4 klappt es nicht: Rot bleibt unbedeckt. Welche Größen passen?',
        zh: '一块地面长 30、宽 18 个单位，要用一样大的**正方形**瓷砖铺满，不切割。\n\n边长 4 不行：红色部分没铺上。哪些大小可以？',
        en: 'A floor is 30 units long and 18 wide. It is to be covered with **square** tiles of equal size, without cutting.\n\nSide 4 does not work: red stays uncovered. Which sizes fit?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fliesen', a: 30, b: 18, f: 4, reset: true, locked: ['a', 'b'] },
      text: { de: 'Finde **alle vier** passenden Fliesengrößen.', zh: '找出**全部四种**合适的瓷砖大小。', en: 'Find **all four** tile sizes that fit.' },
      goal: s => [1, 2, 3, 6].every(f => s.seen.includes('f:30:18:' + f)),
      done: {
        de: '1, 2, 3 und 6. Die Seite muss 30 **und** 18 teilen. Die größte passende Fliese hat die Seite des **größten gemeinsamen Teilers**, kurz ggT: 6.\n\nBei großen Zahlen ist Probieren mühsam. Es gibt einen schnelleren Weg, und er ist über 2000 Jahre alt.',
        zh: '1、2、3 和 6。边长必须既整除 30 **又**整除 18。最大的合适瓷砖，边长就是**最大公因数**：6。\n\n数大了，逐个试很费劲。有一个更快的办法，已有两千多年历史。',
        en: '1, 2, 3 and 6. The side has to divide 30 **and** 18. The largest tile that fits has the side of the **greatest common divisor**, gcd for short: 6.\n\nWith large numbers trying is tedious. There is a faster way, and it is more than 2000 years old.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'quadrate', a: 30, b: 18, z: 1, locked: ['a', 'b', 'weiter', 'neu'] },
      text: {
        de: 'Vom Boden 30 × 18 wird das größte Quadrat 18 × 18 abgeschnitten. Es bleibt ein Rest von 12 × 18. Was weiß man über die Fliesen, die in den **Rest** passen?',
        zh: '从 30 × 18 的地面切下最大的正方形 18 × 18，剩下 12 × 18。关于能铺满**剩余部分**的瓷砖，可以知道什么？',
        en: 'The largest square 18 × 18 is cut off the floor 30 × 18. A rest of 12 × 18 remains. What do you know about the tiles that fit into the **rest**?'
      },
      options: [
        { de: 'Es passen nur kleinere.', zh: '只能用更小的。', en: 'Only smaller ones fit.' },
        { de: 'Man muss neu anfangen zu suchen.', zh: '必须重新寻找。', en: 'You have to start searching again.' },
        { de: 'Es sind genau dieselben wie beim ganzen Boden.', zh: '与整块地面的完全相同。', en: 'They are exactly the same as for the whole floor.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'quadrate', a: 30, b: 18, z: 0, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Schneide immer wieder das **größte Quadrat** ab, bis nichts mehr übrig ist.',
        zh: '不断切下**最大的正方形**，直到什么也不剩。',
        en: 'Keep cutting off the **largest square** until nothing is left.'
      },
      goal: s => s.seen.includes('e:30:18'),
      done: {
        de: 'Die Seiten sind 18, 12, 6, 6. Das letzte Quadrat hat die Seite **6**, den ggT.\n\n**Warum?** Teilt f die Zahlen 30 und 18, dann auch ihre Differenz 12. Teilt f umgekehrt 12 und 18, dann auch die Summe 30. Beim Abschneiden gehen also keine gemeinsamen Teiler verloren, und es kommen keine dazu.',
        zh: '边长依次是 18、12、6、6。最后的正方形边长是 **6**，正是最大公因数。\n\n**为什么？** 如果 f 整除 30 和 18，也就整除它们的差 12。反过来，如果 f 整除 12 和 18，也就整除和 30。所以切掉正方形时，公因数既不会丢失，也不会增加。',
        en: 'The sides are 18, 12, 6, 6. The last square has side **6**, the gcd.\n\n**Why?** If f divides the numbers 30 and 18, it also divides their difference 12. If conversely f divides 12 and 18, it also divides the sum 30. So no common divisors are lost when cutting off, and none are added.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'quadrate', a: 34, b: 10, z: 0, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Schneide 34 × 10 ganz in Quadrate und lies rechts oder unten die **Rechnung** mit: Gleich große Quadrate fasst man in einer Zeile zusammen.',
        zh: '把 34 × 10 全部切成正方形，同时看二维图里的**算式**：一样大的正方形合写成一行。',
        en: 'Cut 34 × 10 completely into squares and follow the **calculation** in the 2D view: equal squares are combined in one line.'
      },
      goal: s => s.seen.includes('e:34:10'),
      done: {
        de: '34 = 3 · 10 + 4\n10 = 2 · 4 + 2\n4 = 2 · 2 + 0\n\nTeile immer die größere Zahl durch die kleinere und mache mit dem **Rest** weiter. Der letzte Rest vor der 0 ist der ggT: 2.',
        zh: '34 = 3 × 10 + 4\n10 = 2 × 4 + 2\n4 = 2 × 2 + 0\n\n总是用大数除以小数，再用**余数**接着做。0 之前的最后一个余数就是最大公因数：2。',
        en: '34 = 3 · 10 + 4\n10 = 2 · 4 + 2\n4 = 2 · 2 + 0\n\nAlways divide the larger number by the smaller one and go on with the **remainder**. The last remainder before 0 is the gcd: 2.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'quadrate', a: 34, b: 21, z: 0, hide: true, locked: ['a', 'b', 'weiter', 'neu'] },
      text: {
        de: 'Rechne im Kopf oder auf Papier: Welchen ggT haben **34 und 21**?',
        zh: '心算或笔算：**34 和 21** 的最大公因数是多少？',
        en: 'Work it out in your head or on paper: what is the gcd of **34 and 21**?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '3', zh: '3', en: '3' }, { de: '7', zh: '7', en: '7' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'quadrate', a: 34, b: 21, z: 0, reset: true, locked: ['a', 'b'] },
      text: { de: 'Zerlege 34 × 21 vollständig.', zh: '把 34 × 21 完全切开。', en: 'Cut up 34 × 21 completely.' },
      goal: s => s.seen.includes('e:34:21'),
      done: {
        de: 'Die Seiten sind 21, 13, 8, 5, 3, 2, 1, 1: lauter **Fibonacci-Zahlen**. Jedes Mal passt nur ein Quadrat hinein, darum braucht das Verfahren hier besonders viele Schritte.\n\nDer ggT ist 1, die Zahlen sind **teilerfremd**.',
        zh: '边长是 21、13、8、5、3、2、1、1：全是**斐波那契数**。每次只放得下一个正方形，所以这里步骤特别多。\n\n最大公因数是 1，两数**互质**。',
        en: 'The sides are 21, 13, 8, 5, 3, 2, 1, 1: all **Fibonacci numbers**. Only one square fits each time, so the method needs particularly many steps here.\n\nThe gcd is 1, the numbers are **coprime**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'quadrate', a: 40, b: 24, z: 9 },
      text: {
        de: 'Das Verfahren steht in den **„Elementen“ des Euklid**, geschrieben um 300 v. Chr. Computer benutzen es bis heute, zum Beispiel beim Verschlüsseln.\n\n**Für Wettbewerbe wichtig ist die Idee:** Der ggT zweier Zahlen teilt auch ihre Differenz. Damit zeigst du in einer Zeile, dass **benachbarte Zahlen** immer teilerfremd sind: Ein gemeinsamer Teiler von n und n + 1 teilt auch 1.',
        zh: '这个方法记载在**欧几里得的《几何原本》**中，约写于公元前 300 年。计算机至今还在用它，例如在加密时。\n\n**对竞赛重要的是这个思想：** 两个数的最大公因数也整除它们的差。由此一行就能证明**相邻的两个数**总是互质：n 和 n + 1 的公因数也整除 1。',
        en: 'The method is found in **Euclid’s “Elements”**, written around 300 BC. Computers still use it today, for example for encryption.\n\n**What matters for competitions is the idea:** the gcd of two numbers also divides their difference. With it you show in one line that **neighbouring numbers** are always coprime: a common divisor of n and n + 1 also divides 1.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen ggT haben 84 und 30?', zh: '84 和 30 的最大公因数是多少？', en: 'What is the gcd of 84 and 30?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '6', zh: '6', en: '6' }, { de: '12', zh: '12', en: '12' }],
          answer: 1,
          explain: {
            de: '84 = 2 · 30 + 24, 30 = 1 · 24 + 6, 24 = 4 · 6.',
            zh: '84 = 2 × 30 + 24，30 = 1 × 24 + 6，24 = 4 × 6。',
            en: '84 = 2 · 30 + 24, 30 = 1 · 24 + 6, 24 = 4 · 6.'
          }
        },
        {
          q: {
            de: 'n ist eine beliebige natürliche Zahl ab 1. Welche ggT können n und n + 6 haben?',
            zh: 'n 是任意正整数。n 和 n + 6 的最大公因数可能是哪些？',
            en: 'n is any natural number from 1 on. Which gcds can n and n + 6 have?'
          },
          options: [{ de: 'nur 1', zh: '只有 1', en: 'only 1' }, { de: 'jede Zahl', zh: '任何数', en: 'any number' }, { de: '1, 2, 3 oder 6', zh: '1、2、3 或 6', en: '1, 2, 3 or 6' }],
          answer: 2,
          explain: { de: 'Der ggT teilt auch die Differenz 6.', zh: '最大公因数也整除差 6。', en: 'The gcd also divides the difference 6.' }
        },
        {
          q: {
            de: 'Ein Rechteck 45 × 12 wird wie im Versuch in Quadrate zerlegt. Wie viele Quadrate sind es?',
            zh: '按实验中的方法把 45 × 12 的长方形切成正方形。共有几个？',
            en: 'A rectangle 45 × 12 is cut into squares as in the experiment. How many squares are there?'
          },
          options: [{ de: '7', zh: '7', en: '7' }, { de: '3', zh: '3', en: '3' }, { de: '12', zh: '12', en: '12' }],
          answer: 0,
          explain: {
            de: '45 = 3 · 12 + 9, 12 = 1 · 9 + 3, 9 = 3 · 3: 3 + 1 + 3 = 7.',
            zh: '45 = 3 × 12 + 9，12 = 1 × 9 + 3，9 = 3 × 3：3 + 1 + 3 = 7。',
            en: '45 = 3 · 12 + 9, 12 = 1 · 9 + 3, 9 = 3 · 3: 3 + 1 + 3 = 7.'
          }
        },
        {
          q: {
            de: 'Wie groß ist die größte quadratische Fliese für einen Boden von 360 cm × 210 cm, ohne zu schneiden?',
            zh: '360 cm × 210 cm 的地面，不切割，最大能用多大的正方形瓷砖？',
            en: 'How large is the largest square tile for a floor of 360 cm × 210 cm without cutting?'
          },
          options: [{ de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '60 cm', zh: '60 cm', en: '60 cm' }, { de: '30 cm', zh: '30 cm', en: '30 cm' }],
          answer: 2,
          explain: {
            de: '360 = 1 · 210 + 150, 210 = 1 · 150 + 60, 150 = 2 · 60 + 30, 60 = 2 · 30.',
            zh: '360 = 1 × 210 + 150，210 = 1 × 150 + 60，150 = 2 × 60 + 30，60 = 2 × 30。',
            en: '360 = 1 · 210 + 150, 210 = 1 · 150 + 60, 150 = 2 · 60 + 30, 60 = 2 · 30.'
          }
        }
      ]
    }
  ]
});
