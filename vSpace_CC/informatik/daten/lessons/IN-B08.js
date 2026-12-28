/* IN-B08 · Landkarten färben: Wie viele Farben reichen? / 给地图上色：几种颜色够用？ / Colouring maps: how many colours are enough? */
Lab.lesson({
  id: 'IN-B08',
  requires: [{ src: 'sims/farben3d.js', module: true }],
  sim: () => Sims.farben3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'karte', karte: 'sechs', reset: true, locked: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
      text: {
        de: 'Auf einer Landkarte sollen Nachbarländer **verschiedene Farben** haben. Länder, die sich nur an einer Ecke berühren, zählen nicht als Nachbarn.\n\nDer Computer sieht keine Karte. Er sieht wieder nur Punkte und Linien: Punkt gleich Land, Linie gleich gemeinsame Grenze.',
        zh: '地图上相邻的国家要用**不同的颜色**。只在一个角上碰到的不算相邻。\n\n计算机看不见地图，它看到的又只是点和线：点是国家，线是共同的边界。',
        en: 'On a map neighbouring countries should have **different colours**. Countries that touch only at a corner do not count as neighbours.\n\nThe computer does not see a map. Again it sees only points and lines: point means country, line means shared border.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'karte', karte: 'sechs', reset: true },
      text: {
        de: 'Sechs Länder liegen im Ring um die Mitte. Jeder Knopf wechselt die Farbe eines Landes. Schaffst du es mit nur **3 Farben**?',
        zh: '六个国家围着中间那个。每个按钮切换一个国家的颜色。你能只用 **3 种颜色**完成吗？',
        en: 'Six countries lie in a ring round the middle. Every button changes the colour of a country. Can you manage it with only **3 colours**?'
      },
      goal: s => s.seen.includes('ok:sechs:3'),
      done: {
        de: 'Die Mitte bekommt eine Farbe für sich allein, denn sie berührt alle. Im Ring wechseln sich zwei andere ab. Weniger als 3 geht nicht: Mitte und zwei Nachbarn im Ring berühren sich alle gegenseitig.',
        zh: '中间的国家和所有国家相邻，所以独占一种颜色。环上的两种颜色交替。少于 3 种不行：中间和环上相邻的两个国家彼此都相邻。',
        en: 'The middle gets a colour all of its own, because it touches all of them. In the ring two others alternate. Fewer than 3 is impossible: the middle and two neighbours in the ring all touch each other.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'karte', karte: 'fuenf', hide: true, reset: true, locked: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'] },
      text: {
        de: 'Jetzt liegen nur **fünf** Länder im Ring um die Mitte. Ein Land weniger! Wie viele Farben braucht man mindestens?',
        zh: '现在环上只有**五个**国家，少了一个！最少需要几种颜色？',
        en: 'Now only **five** countries lie in the ring round the middle. One country fewer! How many colours do you need at least?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'karte', karte: 'fuenf', reset: true },
      text: { de: 'Färbe die Karte. Versuch es ruhig zuerst mit drei Farben.', zh: '给地图上色。不妨先试试三种颜色。', en: 'Colour the map. Feel free to try three colours first.' },
      goal: s => s.seen.includes('ok:fuenf:4'),
      done: {
        de: 'Bei fünf Ländern geht das Abwechseln nicht auf: Rot, Blau, Rot, Blau, und das fünfte liegt neben Blau **und** Rot. Der Ring braucht 3 Farben, die Mitte eine vierte.',
        zh: '五个国家没法交替：红、蓝、红、蓝，第五个既挨着蓝**又**挨着红。环上要 3 种颜色，中间要第四种。',
        en: 'With five countries alternating does not work out: red, blue, red, blue, and the fifth lies next to blue **and** red. The ring needs 3 colours, the middle a fourth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reihe', folge: 'b', schritt: 0, hide: true, locked: ['folge', 'schritt'] },
      text: {
        de: 'Vier Länder liegen in einer Reihe: 1, 2, 3, 4. Der Computer hat eine einfache Regel: **Nimm die erste Farbe, die kein Nachbar hat.** Er malt in der Reihenfolge **1, 4, 2, 3**. Wie viele Farben verbraucht er?',
        zh: '四个国家排成一行：1、2、3、4。计算机的规则很简单：**用第一种邻居没用过的颜色。**它按 **1、4、2、3** 的顺序上色。会用掉几种颜色？',
        en: 'Four countries lie in a row: 1, 2, 3, 4. The computer has a simple rule: **Take the first colour that no neighbour has.** It paints in the order **1, 4, 2, 3**. How many colours does it use?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'reihe', folge: 'b', schritt: 0, reset: true },
      text: {
        de: 'Sieh dem Computer zu. Lass ihn danach in der Reihenfolge **1 2 3 4** malen.',
        zh: '看看计算机怎么做。然后让它按 **1 2 3 4** 的顺序上色。',
        en: 'Watch the computer. Then let it paint in the order **1 2 3 4**.'
      },
      goal: s => s.seen.includes('r:b:4') && s.seen.includes('r:a:4'),
      done: {
        de: 'In der ungünstigen Reihenfolge bekommen 1 und 4 beide Rot. Land 2 wird Blau, und Land 3 liegt zwischen Blau und Rot. Es braucht eine **dritte** Farbe. In der Reihenfolge 1 2 3 4 reichen zwei. Einfache Regeln sind schnell, aber nicht immer die besten.',
        zh: '顺序不好时，1 和 4 都是红色，2 是蓝色，3 夹在蓝和红之间，就需要**第三种**颜色。按 1 2 3 4 的顺序，两种就够了。简单的规则很快，但不一定最好。',
        en: 'In the unfavourable order 1 and 4 both get red. Country 2 turns blue, and country 3 lies between blue and red. It needs a **third** colour. In the order 1 2 3 4 two are enough. Simple rules are fast, but not always the best.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'karte', karte: 'fuenf', reset: true },
      text: {
        de: 'Braucht irgendeine Karte fünf Farben? Nein: **Vier reichen immer.** Vermutet hat man das 1852, bewiesen erst 1976. Es war der erste berühmte Beweis, bei dem ein Computer über tausend Fälle prüfte.\n\nFärben hilft auch ohne Karten: Punkte sind Prüfungen, Linien heißen „jemand muss zu beiden“. Jede Farbe ist ein Termin.',
        zh: '有没有哪张地图需要五种颜色？没有：**四种总是够的。**人们在 1852 年就这样猜想，直到 1976 年才证明。这是第一个由计算机检查上千种情况的著名证明。\n\n上色的方法不只用于地图：点是考试，线表示“有人两门都要考”。每种颜色就是一个考试时间。',
        en: 'Does any map need five colours? No: **four are always enough.** People suspected this in 1852 but proved it only in 1976. It was the first famous proof in which a computer checked over a thousand cases.\n\nColouring helps without maps too: points are exams, lines mean "someone has to sit both". Each colour is a time slot.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Drei Länder berühren sich alle gegenseitig. Wie viele Farben braucht man?',
            zh: '三个国家彼此都相邻。需要几种颜色？',
            en: 'Three countries all touch each other. How many colours do you need?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: 'Jedes braucht eine eigene.', zh: '每个都要一种自己的颜色。', en: 'Each needs one of its own.' }
        },
        {
          q: {
            de: 'Acht Länder liegen im Ring um ein mittleres. Wie viele Farben reichen?',
            zh: '八个国家围着中间一个。几种颜色就够？',
            en: 'Eight countries lie in a ring round a middle one. How many colours are enough?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '9', zh: '9', en: '9' }],
          answer: 0,
          explain: {
            de: 'Acht ist gerade, also klappt das Abwechseln: 2 im Ring und 1 in der Mitte.',
            zh: '八是偶数，可以交替：环上 2 种，中间 1 种。',
            en: 'Eight is even, so alternating works: 2 in the ring and 1 in the middle.'
          }
        },
        {
          q: {
            de: 'Beim Stundenplan sind die Punkte Kurse. Was bedeutet eine Linie?',
            zh: '排课表时，点是课程。线表示什么？',
            en: 'In a timetable the points are courses. What does a line mean?'
          },
          options: [
            { de: 'Die Kurse finden im selben Raum statt.', zh: '两门课在同一个教室。', en: 'The courses take place in the same room.' },
            { de: 'Die Kurse sind gleich lang.', zh: '两门课一样长。', en: 'The courses are equally long.' },
            { de: 'Die Kurse dürfen nicht gleichzeitig sein.', zh: '两门课不能同时上。', en: 'The courses must not be at the same time.' }
          ],
          answer: 2,
          explain: { de: 'Gleiche Farbe heißt gleiche Zeit.', zh: '颜色相同就是时间相同。', en: 'The same colour means the same time.' }
        }
      ]
    }
  ]
});
