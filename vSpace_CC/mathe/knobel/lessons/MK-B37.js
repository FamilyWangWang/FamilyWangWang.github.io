/* MK-B37 · Wie viele Dreiecke mit ganzen Seiten? / 边长是整数的三角形有几个？ / How many triangles with whole-number sides? */
Lab.lesson({
  id: 'MK-B37',
  requires: [{ src: 'sims/ganzdreieck3d.js', module: true }],
  sim: () => Sims.ganzdreieck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'laengste', a: 3, b: 4, c: 5 },
      text: {
        de: 'Alle Seiten sollen **ganze Zahlen** sein. Die längste Seite heißt c, und es gilt a ≤ b ≤ c.\n\nLinks steht jedes Paar (a, b) als Platte. **Grün** heißt: Daraus wird ein Dreieck. Rechts liegt das gewählte Paar, hier 3, 4 und 5.',
        zh: '所有边长都是**整数**。最长边叫 c，并且 a ≤ b ≤ c。\n\n左边每一块代表一对 (a, b)。**绿色**表示能成三角形。右边摆着选中的一对，这里是 3、4、5。',
        en: 'All sides are to be **whole numbers**. The longest side is called c, and a ≤ b ≤ c.\n\nOn the left every pair (a, b) stands as a plate. **Green** means: it gives a triangle. On the right lies the chosen pair, here 3, 4 and 5.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'laengste', a: 1, b: 4, c: 5, reset: true, locked: ['c', 'b'] },
      text: {
        de: 'Es bleibt c = 5 und b = 4. Finde **alle** Werte für a, die ein Dreieck ergeben.',
        zh: 'c = 5、b = 4 不变。找出能成三角形的**所有** a。',
        en: 'c = 5 and b = 4 stay. Find **all** values of a that give a triangle.'
      },
      goal: s => s.seen.includes('g:2:4:5') && s.seen.includes('g:3:4:5') && s.seen.includes('g:4:4:5'),
      done: {
        de: 'a = 2, 3 und 4. Bei a = 1 reichen die beiden kurzen Seiten gerade bis zueinander, liegen aber flach auf c.\n\nEs muss **a + b > c** gelten. Die anderen beiden Ungleichungen stimmen von allein, weil c die längste Seite ist.',
        zh: 'a = 2、3、4。a = 1 时，两条短边刚好碰到，却平躺在 c 上。\n\n必须 **a + b > c**。另外两个不等式自动成立，因为 c 是最长边。',
        en: 'a = 2, 3 and 4. With a = 1 the two short sides just reach each other but lie flat on c.\n\nIt must hold that **a + b > c**. The other two inequalities are true by themselves, because c is the longest side.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'laengste', a: 1, b: 1, c: 3, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Mit längster Seite 3 gibt es 4 Dreiecke. Wie viele gibt es mit längster Seite **5**?',
        zh: '最长边为 3 的三角形有 4 个。最长边为 **5** 的有几个？',
        en: 'With the longest side 3 there are 4 triangles. How many are there with the longest side **5**?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }, { de: '9', zh: '9', en: '9' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'laengste', a: 3, b: 3, c: 3, reset: true },
      text: {
        de: 'Vergleiche c = **3**, **5** und **7**. Achte auf die Anzahl und auf die Form der grünen Fläche.',
        zh: '比较 c = **3**、**5**、**7**。注意个数和绿色部分的形状。',
        en: 'Compare c = **3**, **5** and **7**. Watch the number and the shape of the green area.'
      },
      goal: s => s.seen.includes('l:3') && s.seen.includes('l:5') && s.seen.includes('l:7'),
      done: {
        de: '4, 9 und 16: lauter **Quadratzahlen**!\n\nSpaltenweise gezählt sind es bei c = 7: 7 + 5 + 3 + 1 = 16. Ungerade Zahlen von 1 an ergeben immer ein Quadrat. Bei geradem c, etwa 6, sind es 6 + 4 + 2 = 12.',
        zh: '4、9、16：都是**平方数**！\n\n按列来数，c = 7 时是 7 + 5 + 3 + 1 = 16。从 1 开始的连续奇数之和总是平方数。c 是偶数时，例如 6，是 6 + 4 + 2 = 12。',
        en: '4, 9 and 16: all **square numbers**!\n\nCounted by columns, for c = 7 it is 7 + 5 + 3 + 1 = 16. Odd numbers from 1 on always add up to a square. For even c, such as 6, it is 6 + 4 + 2 = 12.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'umfang', u: 12, hide: true, locked: ['u'] },
      text: {
        de: 'Jetzt ist der **Umfang** gegeben. Zu welchem Umfang gibt es mehr Dreiecke mit ganzen Seiten: zu 11 oder zu 12?',
        zh: '现在给定**周长**。周长 11 和周长 12，哪个对应的整数边三角形更多？',
        en: 'Now the **perimeter** is given. Which perimeter has more triangles with whole sides: 11 or 12?'
      },
      options: [{ de: 'zu 11', zh: '11', en: '11' }, { de: 'zu 12', zh: '12', en: '12' }, { de: 'gleich viele', zh: '一样多', en: 'equally many' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'umfang', u: 6, reset: true },
      text: {
        de: 'Prüfe es. Finde außerdem **beide** Umfänge, zu denen es genau **4** Dreiecke gibt.',
        zh: '检验一下，并找出恰好有 **4** 个三角形的**两个**周长。',
        en: 'Check it. Also find **both** perimeters that have exactly **4** triangles.'
      },
      goal: s => s.seen.includes('u:11') && s.seen.includes('u:12') && s.seen.includes('u:14'),
      done: {
        de: 'Umfang 11 und Umfang 14. Zu 12 gibt es nur 3.\n\nVergrößert man in den vier Dreiecken mit Umfang 11 **jede** Seite um 1, entstehen genau die vier mit Umfang 14.',
        zh: '周长 11 和 14。周长 12 只有 3 个。\n\n把周长 11 的四个三角形的**每条**边都加 1，恰好得到周长 14 的四个。',
        en: 'Perimeter 11 and perimeter 14. For 12 there are only 3.\n\nIf you enlarge **every** side by 1 in the four triangles with perimeter 11, you get exactly the four with perimeter 14.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'umfang', u: 15 },
      text: {
        de: '**So findet man alle, ohne eines zu vergessen:** Beginne mit der längsten Seite c.\n\n- c ist **kleiner als der halbe Umfang**, denn a + b > c.\n- c ist **mindestens ein Drittel**, denn c ist die längste Seite.\n\nBei Umfang 15 bleibt nur c = 5, 6 oder 7. Das sind 1 + 2 + 4 = 7 Dreiecke.',
        zh: '**怎样一个不漏地全找出来：**从最长边 c 开始。\n\n- c **小于周长的一半**，因为 a + b > c。\n- c **至少是周长的三分之一**，因为它最长。\n\n周长 15 时，c 只能是 5、6、7，分别有 1 + 2 + 4 = 7 个三角形。',
        en: '**How to find them all without forgetting one:** begin with the longest side c.\n\n- c is **less than half the perimeter**, because a + b > c.\n- c is **at least one third**, because c is the longest side.\n\nFor the perimeter 15 only c = 5, 6 or 7 remain. That is 1 + 2 + 4 = 7 triangles.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Seiten sind 4 und 9 lang, die dritte ist ganzzahlig. Wie viele Möglichkeiten gibt es für sie?',
            zh: '两边长 4 和 9，第三边是整数。它有几种可能？',
            en: 'Two sides are 4 and 9 long, the third is a whole number. How many possibilities are there for it?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '7', zh: '7', en: '7' }, { de: '8', zh: '8', en: '8' }],
          answer: 1,
          explain: {
            de: 'Sie muss größer als 5 und kleiner als 13 sein: 6, 7, …, 12.',
            zh: '它要大于 5、小于 13：6、7、……、12。',
            en: 'It must be greater than 5 and less than 13: 6, 7, …, 12.'
          }
        },
        {
          q: {
            de: 'Umfang 20, alle Seiten ganz. Wie lang kann die längste Seite höchstens sein?',
            zh: '周长 20，边长都是整数。最长边最大是多少？',
            en: 'Perimeter 20, all sides whole. How long can the longest side be at most?'
          },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '10', zh: '10', en: '10' }, { de: '18', zh: '18', en: '18' }],
          answer: 0,
          explain: { de: 'Sie muss kleiner als 10 sein.', zh: '它必须小于 10。', en: 'It must be less than 10.' }
        },
        {
          q: {
            de: 'Wie viele Dreiecke mit ganzen Seiten haben die längste Seite 9?',
            zh: '边长为整数、最长边为 9 的三角形有几个？',
            en: 'How many triangles with whole sides have the longest side 9?'
          },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '36', zh: '36', en: '36' }, { de: '25', zh: '25', en: '25' }],
          answer: 2,
          explain: { de: '9 + 7 + 5 + 3 + 1 = 25.', zh: '9 + 7 + 5 + 3 + 1 = 25。', en: '9 + 7 + 5 + 3 + 1 = 25.' }
        },
        {
          q: {
            de: 'Ein gleichschenkliges Dreieck hat ganze Seiten und Umfang 10. Welche Seiten sind möglich?',
            zh: '等腰三角形边长为整数，周长 10。可能是哪些边长？',
            en: 'An isosceles triangle has whole sides and perimeter 10. Which sides are possible?'
          },
          options: [
            { de: 'nur 4, 4, 2', zh: '只有 4、4、2', en: 'only 4, 4, 2' },
            { de: '4, 4, 2 und 3, 3, 4', zh: '4、4、2 和 3、3、4', en: '4, 4, 2 and 3, 3, 4' },
            { de: '4, 4, 2 und 3, 3, 4 und 2, 2, 6', zh: '4、4、2，3、3、4 和 2、2、6', en: '4, 4, 2 and 3, 3, 4 and 2, 2, 6' }
          ],
          answer: 1,
          explain: { de: '2, 2, 6 ist kein Dreieck, denn 2 + 2 < 6.', zh: '2、2、6 不能成三角形，因为 2 + 2 < 6。', en: '2, 2, 6 is no triangle, because 2 + 2 < 6.' }
        }
      ]
    }
  ]
});
