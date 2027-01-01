/* IN-C13 · Zufall aus dem Rechner: Würfel mit Geheimplan / 计算机里的随机数：暗藏计划的骰子 / Chance from a computer: dice with a secret plan */
Lab.lesson({
  id: 'IN-C13',
  requires: [{ src: 'sims/zufall3d.js', module: true }],
  sim: () => Sims.zufall3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kreis', r: 'gut', s0: 1, n: 3, locked: ['r', 's0', 'n'] },
      text: {
        de: 'Ein Computer tut genau das, was im Programm steht. Wie soll er da würfeln? Er **rechnet** Zahlen aus, die nur zufällig aussehen: **Pseudozufall**.\n\nHier ein winziges Beispiel mit den Zahlen 0 bis 15. Regel: letzte Zahl **mal 5, plus 3**, dann den Rest beim Teilen durch 16 nehmen. Aus 1 wird 8, aus 8 wird 43, Rest 11.',
        zh: '计算机只会照程序做。它怎么掷骰子呢？它**算**出一些看上去随机的数：**伪随机数**。\n\n这里是一个小例子，只用 0 到 15。规则：上一个数**乘 5 加 3**，再取除以 16 的余数。1 变成 8，8 变成 43，余 11。',
        en: 'A computer does exactly what the program says. How is it supposed to roll dice? It **calculates** numbers that only look random: **pseudo-random numbers**.\n\nHere is a tiny example with the numbers 0 to 15. Rule: last number **times 5, plus 3**, then take the remainder after dividing by 16. 1 becomes 8, 8 becomes 43, remainder 11.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreis', r: 'kurz', s0: 1, n: 16, hide: true, locked: ['r', 's0', 'n'] },
      text: {
        de: 'Eine andere Regel: letzte Zahl **mal 3**, Rest beim Teilen durch 16. Start bei **1**. Nach wie vielen Schritten ist man wieder bei 1?',
        zh: '另一条规则：上一个数**乘 3**，取除以 16 的余数。从 **1** 开始。几步之后又回到 1？',
        en: 'Another rule: last number **times 3**, remainder after dividing by 16. Start at **1**. After how many steps are you back at 1?'
      },
      options: [{ de: 'nach 4', zh: '4 步', en: 'after 4' }, { de: 'nach 16', zh: '16 步', en: 'after 16' }, { de: 'nie', zh: '永远不会', en: 'never' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kreis', r: 'gut', s0: 1, n: 0, reset: true },
      text: { de: 'Lass **beide** Regeln **16 Schritte** laufen.', zh: '让**两条**规则都走 **16 步**。', en: 'Let **both** rules run for **16 steps**.' },
      goal: s => s.seen.includes('gut:16') && s.seen.includes('kurz:16'),
      done: {
        de: 'Mal 3: 1, 3, 9, 11 und wieder 1. Nur vier Zahlen! Mal 5 plus 3 besucht dagegen alle 16, bevor es von vorn losgeht.\n\nIrgendwann **muss** sich jede solche Folge wiederholen, denn es gibt nur endlich viele Zahlen. Gute Generatoren haben riesige Kreise. Und: Dieselbe Startzahl ergibt immer **dieselbe** Folge.',
        zh: '乘 3：1、3、9、11，又回到 1，只有四个数！而乘 5 加 3 会走遍全部 16 个数才重新开始。\n\n这样的数列迟早**必定**重复，因为数只有有限多个。好的发生器有极长的循环。而且：同一个起始数总是得到**同一个**数列。',
        en: 'Times 3: 1, 3, 9, 11 and 1 again. Only four numbers! Times 5 plus 3, in contrast, visits all 16 before it starts again.\n\nAt some time every such sequence **must** repeat, for there are only finitely many numbers. Good generators have gigantic circles. And: the same starting number always gives the **same** sequence.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', g: 'randu', b: 'kante', hide: true, locked: ['g', 'b'] },
      text: {
        de: '**RANDU** war ab den 1960er-Jahren ein viel benutzter Zufallsgenerator auf Großrechnern. Je drei Zahlen hintereinander ergeben einen Punkt im Würfel. Von vorn sieht alles zufällig aus. Was sieht man, wenn man den Würfel **dreht**?',
        zh: '**RANDU** 是 20 世纪 60 年代起大型计算机上常用的随机数发生器。每三个相邻的数构成立方体里的一个点。从正面看，一切都很随机。把立方体**转一转**，会看到什么？',
        en: '**RANDU** was a much-used random number generator on mainframes from the 1960s on. Every three numbers in a row give a point in the cube. From the front everything looks random. What do you see when you **turn** the cube?'
      },
      options: [
        { de: 'immer noch eine gleichmäßige Wolke', zh: '仍然是均匀的一团', en: 'still an even cloud' },
        { de: 'alle Punkte in einer Ecke', zh: '所有的点都在一个角上', en: 'all the points in one corner' },
        { de: 'lauter Streifen', zh: '一条条的带子', en: 'nothing but stripes' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', g: 'randu', b: 'schraeg', reset: true },
      text: {
        de: 'Drehe den RANDU-Würfel und dann zum Vergleich den **guten** Generator.',
        zh: '转动 RANDU 的立方体，再和**好的**发生器比较。',
        en: 'Turn the RANDU cube and then, for comparison, the **good** generator.'
      },
      goal: s => s.seen.includes('randu:kante') && s.seen.includes('gut:kante'),
      done: {
        de: 'Bei RANDU liegen alle Punkte auf nur **15 Ebenen**. Dazwischen ist nichts. Mit solchen „Zufallszahlen“ wurden jahrelang Versuche berechnet, und manche Ergebnisse waren dadurch verdächtig.\n\nDie Lehre: Zahlen können einzeln völlig zufällig wirken und trotzdem ein Muster haben. Man sieht es erst, wenn man in **drei Dimensionen** richtig hinschaut.',
        zh: 'RANDU 的点全都落在仅仅 **15 个平面**上，中间什么也没有。多年里，人们用这样的“随机数”做计算，有些结果因此变得可疑。\n\n教训是：数单个看完全随机，却仍可能有规律。只有在**三维**空间里从合适的方向看，才看得出来。',
        en: 'With RANDU all the points lie on only **15 planes**. There is nothing in between. For years experiments were calculated with such “random numbers”, and some results became doubtful because of this.\n\nThe lesson: numbers can look completely random one by one and still have a pattern. You only see it when you look the right way in **three dimensions**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'saat', q: 'tag', hide: true, locked: ['q'] },
      text: {
        de: 'Ein Spiel verschlüsselt mit Zufallszahlen. Als Startzahl nimmt es die **Uhrzeit in Sekunden**. Ein Angreifer weiß das und kann eine Million Startzahlen je Sekunde testen. Wie lange braucht er für alle Sekunden eines Tages?',
        zh: '某个游戏用随机数加密，起始数取**以秒计的时刻**。攻击者知道这一点，每秒能试一百万个起始数。试完一天里的所有秒要多久？',
        en: 'A game encrypts with random numbers. As the starting number it takes the **time of day in seconds**. An attacker knows this and can test one million starting numbers per second. How long do they need for all the seconds of a day?'
      },
      options: [
        { de: 'einen ganzen Tag', zh: '整整一天', en: 'a whole day' },
        { de: 'weniger als eine Sekunde', zh: '不到一秒', en: 'less than a second' },
        { de: 'etwa eine Stunde', zh: '大约一小时', en: 'about an hour' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'saat', q: 'tag', reset: true },
      text: { de: 'Vergleiche alle **drei** Quellen für die Startzahl.', zh: '比较起始数的**三种**来源。', en: 'Compare all **three** sources for the starting number.' },
      goal: s => ['q:tag', 'q:ms', 'q:hw'].every(x => s.seen.includes(x)),
      done: {
        de: 'Ein Tag hat nur 86 400 Sekunden, das ist in 0,09 s erledigt. Millisekunden helfen kaum: 86 Sekunden.\n\nSicher wird es erst, wenn die Startzahl aus **echtem Zufall** stammt: Rauschen im Chip, winzige Schwankungen bei Tastendrücken. 128 zufällige Bits ergeben eine Anzahl mit 39 Stellen. Alle zu testen, würde viel länger dauern, als es das Weltall gibt.',
        zh: '一天只有 86 400 秒，0.09 秒就试完了。用毫秒也帮不了多少：86 秒。\n\n只有起始数来自**真正的随机**才安全：芯片里的噪声、按键时间的微小波动。128 个随机比特有一个 39 位数那么多的可能，全部试完要比宇宙存在的时间长得多。',
        en: 'A day has only 86,400 seconds, which is done in 0.09 s. Milliseconds hardly help: 86 seconds.\n\nIt only becomes safe if the starting number comes from **real chance**: noise in the chip, tiny fluctuations when keys are pressed. 128 random bits give a number of possibilities with 39 digits. Testing them all would take far longer than the universe has existed.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kreis', r: 'gut', s0: 7, n: 5 },
      text: {
        de: 'Dass man Pseudozufall wiederholen kann, ist oft sogar ein **Vorteil**. In manchen Spielen entsteht aus einer Startzahl eine ganze Welt. Gibst du einem Freund dieselbe Zahl, bekommt er dieselbe Welt. Forscher können damit einen Versuch am Computer exakt wiederholen.\n\n**Zum Ausprobieren:** Rechne mit „mal 5, plus 3, Rest bei 16“ ab der Startzahl 7 fünf Schritte im Kopf und vergleiche mit dem Ring.',
        zh: '伪随机能够重复，往往还是个**优点**。有些游戏用一个起始数就生成整个世界。把同一个数告诉朋友，他会得到同样的世界。研究者也能用它在计算机上精确地重复一次试验。\n\n**动手试试：** 从 7 开始，用“乘 5 加 3，取除以 16 的余数”心算五步，再和圆环对照。',
        en: 'That pseudo-random numbers can be repeated is often even an **advantage**. In some games a whole world arises from one starting number. If you give a friend the same number, they get the same world. Researchers can use it to repeat a computer experiment exactly.\n\n**To try out:** with “times 5, plus 3, remainder at 16” do five steps in your head from the starting number 7 and compare with the ring.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Regel: mal 5, plus 3, Rest beim Teilen durch 16. Was folgt auf die 6?',
            zh: '规则：乘 5 加 3，取除以 16 的余数。6 的下一个数是？',
            en: 'Rule: times 5, plus 3, remainder after dividing by 16. What follows 6?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '33', zh: '33', en: '33' }, { de: '2', zh: '2', en: '2' }],
          answer: 0,
          explain: { de: '6 · 5 + 3 = 33, Rest 1.', zh: '6 × 5 + 3 = 33，余 1。', en: '6 · 5 + 3 = 33, remainder 1.' }
        },
        {
          q: {
            de: 'Zwei Computer benutzen denselben Generator mit derselben Startzahl. Was geschieht?',
            zh: '两台计算机用同样的发生器和同样的起始数。会怎样？',
            en: 'Two computers use the same generator with the same starting number. What happens?'
          },
          options: [
            { de: 'Sie liefern verschiedene Zahlen.', zh: '给出不同的数。', en: 'They give different numbers.' },
            { de: 'Sie liefern genau dieselben Zahlen.', zh: '给出完全相同的数。', en: 'They give exactly the same numbers.' },
            { de: 'Nur die erste Zahl ist gleich.', zh: '只有第一个数相同。', en: 'Only the first number is the same.' }
          ],
          answer: 1,
          explain: { de: 'Es ist eine feste Rechnung.', zh: '这是固定的计算。', en: 'It is a fixed calculation.' }
        },
        {
          q: { de: 'Was war das Problem bei RANDU?', zh: 'RANDU 的问题是什么？', en: 'What was the problem with RANDU?' },
          options: [
            { de: 'Es lieferte nur gerade Zahlen.', zh: '只产生偶数。', en: 'It gave only even numbers.' },
            { de: 'Es war zu langsam.', zh: '太慢。', en: 'It was too slow.' },
            {
              de: 'Drei Zahlen hintereinander hingen nach einer festen Regel zusammen.',
              zh: '三个相邻的数之间有固定的关系。',
              en: 'Three numbers in a row were linked by a fixed rule.'
            }
          ],
          answer: 2,
          explain: { de: 'Darum lagen die Punkte auf wenigen Ebenen.', zh: '所以点都落在少数几个平面上。', en: 'That is why the points lay on a few planes.' }
        },
        {
          q: { de: 'Wofür braucht man eine Startzahl aus echtem Zufall?', zh: '什么情况下需要真正随机的起始数？', en: 'For what do you need a starting number from real chance?' },
          options: [
            { de: 'um einen geheimen Schlüssel zu erzeugen', zh: '生成秘密钥匙', en: 'to create a secret key' },
            { de: 'um einen Versuch später genau zu wiederholen', zh: '以后精确地重复试验', en: 'to repeat an experiment exactly later' },
            { de: 'um Zahlen schneller auszugeben', zh: '更快地输出数字', en: 'to output numbers faster' }
          ],
          answer: 0,
          explain: {
            de: 'Ein Schlüssel darf sich nicht erraten lassen. Zum Wiederholen nimmt man dagegen eine bekannte Startzahl.',
            zh: '钥匙不能被猜中。要重复试验，则用已知的起始数。',
            en: 'A key must not be guessable. For repeating, in contrast, you take a known starting number.'
          }
        }
      ]
    }
  ]
});
