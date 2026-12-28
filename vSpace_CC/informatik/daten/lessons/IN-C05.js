/* IN-C05 · Raus aus dem Labyrinth: zwei Suchen / 走出迷宫：两种搜索 / Out of the maze: two searches */
Lab.lesson({
  id: 'IN-C05',
  requires: [{ src: 'sims/laby3d.js', module: true }],
  sim: () => Sims.laby3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { art: 't', n: 0, zu: false, hide: true, locked: ['art', 'n', 'zu'] },
      text: {
        de: 'Von oben siehst du den Weg vielleicht gleich. Der Computer sieht ihn nicht. Er kennt immer nur das Feld, auf dem er steht, und dessen Nachbarn.\n\nZwei Verfahren führen ihn sicher ans Ziel. Das erste kennst du vielleicht aus dem Maislabyrinth: **Geh immer weiter, bis es nicht mehr geht. Dann geh zurück bis zur letzten Abzweigung.**',
        zh: '从上面看，你也许一眼就看出了路。计算机却看不见。它只知道自己所在的格子和相邻的格子。\n\n有两种方法能保证它到达终点。第一种你在玉米地迷宫里可能用过：**一直往前走，走不通了就退回到上一个岔路口。**',
        en: 'From above you may see the way at once. The computer does not see it. It only ever knows the cell it is standing on and its neighbours.\n\nTwo methods lead it safely to the goal. You may know the first from a maize maze: **Keep going until you can go no further. Then go back to the last fork.**'
      }
    },
    {
      type: 'task',
      sim: { art: 't', n: 0, zu: false, reset: true, locked: ['art', 'zu'] },
      text: {
        de: 'Lass den Computer **bis zur Sackgasse** laufen, bis er das Ziel gefunden hat.',
        zh: '让计算机用**走到死路为止**的方法一直走，直到找到终点。',
        en: 'Let the computer run **to the dead end** until it has found the goal.'
      },
      goal: s => s.seen.includes('t:0:ende'),
      done: {
        de: 'Nach 27 Feldern ist er da. Der gefundene Weg hat **24 Schritte**. Dieses Verfahren heißt **Tiefensuche**: Es bohrt sich in einen Gang hinein, bevor es einen anderen probiert.',
        zh: '走过 27 格后到达。找到的路线长 **24 步**。这种方法叫**深度优先搜索**：它先钻到一条通道的最深处，再试别的。',
        en: 'After 27 cells it is there. The way it found has **24 steps**. This method is called **depth-first search**: it burrows into one passage before it tries another.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'b', n: 0, zu: false, hide: true, locked: ['art', 'n', 'zu'] },
      text: {
        de: 'Das zweite Verfahren geht **überall zugleich** voran: erst alle Felder, die 1 Schritt vom Start entfernt sind, dann alle mit 2 Schritten, dann mit 3 und so weiter. Was für einen Weg findet es?',
        zh: '第二种方法**向各处同时**推进：先是离起点 1 步的所有格子，然后是 2 步的，再是 3 步的，依此类推。它找到的是什么样的路？',
        en: 'The second method moves on **everywhere at once**: first all the cells 1 step away from the start, then all those with 2 steps, then with 3 and so on. What kind of way does it find?'
      },
      options: [
        { de: 'immer denselben wie die Tiefensuche', zh: '总和深度优先一样', en: 'always the same as depth-first search' },
        { de: 'immer einen kürzesten', zh: '总是最短的', en: 'always a shortest one' },
        { de: 'irgendeinen, das ist Zufall', zh: '随便一条，全凭运气', en: 'any one, it is chance' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { art: 'b', n: 0, zu: false, reset: true, locked: ['art', 'zu'] },
      text: { de: 'Lass das zweite Verfahren bis zum Ziel laufen.', zh: '让第二种方法一直走到终点。', en: 'Let the second method run to the goal.' },
      goal: s => s.seen.includes('b:0:ende'),
      done: {
        de: 'Nur **16 Schritte**, kürzer geht es nicht. Denn kürzere Wege wären schon vorher angekommen. Dafür musste diese **Breitensuche** 47 Felder besuchen, fast das ganze Labyrinth.',
        zh: '只有 **16 步**，不可能更短了，因为更短的路早就先到了。但这种**广度优先搜索**要走过 47 格，几乎是整个迷宫。',
        en: 'Only **16 steps**, it cannot be shorter. After all, shorter ways would have arrived earlier. In return this **breadth-first search** had to visit 47 cells, almost the whole maze.'
      }
    },
    {
      type: 'predict',
      sim: { art: 't', n: 0, zu: true, hide: true, locked: ['art', 'n', 'zu'] },
      text: {
        de: 'Jetzt mauern wir das Ziel zu. Der Computer merkt sich jedes besuchte Feld und betritt keines zweimal. Was passiert?',
        zh: '现在把终点用墙封死。计算机记得每个走过的格子，不会重复进入。会怎样？',
        en: 'Now we wall in the goal. The computer remembers every visited cell and enters none twice. What happens?'
      },
      options: [
        { de: 'Er läuft für immer im Kreis.', zh: '它永远转圈。', en: 'It runs round in circles for ever.' },
        { de: 'Er hört nach 27 Feldern auf wie vorher.', zh: '像之前一样走 27 格就停。', en: 'It stops after 27 cells as before.' },
        {
          de: 'Er besucht alle erreichbaren Felder und weiß dann sicher: Es gibt keinen Weg.',
          zh: '它走遍所有能到的格子，然后确定：没有路。',
          en: 'It visits all the cells it can reach and then knows for certain: there is no way.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { art: 't', n: 0, zu: true, reset: true, locked: ['zu'] },
      text: { de: 'Prüfe es. Lass die Suche laufen, bis kein Feld mehr übrig ist.', zh: '检验一下。让搜索一直进行，直到没有剩下的格子。', en: 'Check it. Let the search run until no cell is left.' },
      goal: s => s.seen.includes('t:1:ende') || s.seen.includes('b:1:ende'),
      done: {
        de: 'Alle **48** erreichbaren Felder sind besucht, dann ist Schluss. Auch „es geht nicht“ ist eine richtige Antwort. Möglich ist das nur, weil sich der Computer merkt, wo er schon war.',
        zh: '能到的 **48** 格都走过了，于是结束。“不可能”也是正确答案。这全靠计算机记住了自己去过哪里。',
        en: 'All **48** cells that can be reached have been visited, then it is over. "It is impossible" is a correct answer too. This only works because the computer remembers where it has already been.'
      }
    },
    {
      type: 'explain',
      sim: { art: 'b', n: 47, zu: false, locked: ['n', 'zu', 'art'] },
      text: {
        de: 'Der Unterschied steckt in der Liste der Felder, die noch warten. Die Breitensuche nimmt immer das **älteste**, wie bei einer Schlange an der Kasse. Die Tiefensuche nimmt das **neueste**, wie bei einem Tellerstapel. Sonst sind beide Programme gleich!\n\nSuchmaschinen durchwandern so die Links im Internet, und Schachprogramme probieren damit Züge aus.',
        zh: '区别在于等待的格子排成的清单。广度优先总取**最早**放进去的，像收银台前排队。深度优先总取**最新**放进去的，像一叠盘子。除此以外，两个程序完全一样！\n\n搜索引擎就这样沿着链接走遍互联网，下棋程序也用它来尝试各种走法。',
        en: 'The difference lies in the list of cells that are still waiting. Breadth-first search always takes the **oldest**, as in a queue at the till. Depth-first search takes the **newest**, as with a pile of plates. Otherwise the two programs are identical!\n\nSearch engines wander through the links of the internet in this way, and chess programs use it to try out moves.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du suchst den Weg mit den **wenigsten** Schritten. Welche Suche nimmst du?',
            zh: '你要找步数**最少**的路。用哪种搜索？',
            en: 'You are looking for the way with the **fewest** steps. Which search do you use?'
          },
          options: [
            { de: 'die Breitensuche', zh: '广度优先搜索', en: 'breadth-first search' },
            { de: 'die Tiefensuche', zh: '深度优先搜索', en: 'depth-first search' },
            { de: 'Das ist egal.', zh: '都一样。', en: 'It makes no difference.' }
          ],
          answer: 0,
          explain: { de: 'Sie kommt an jedem Feld zuerst auf dem kürzesten Weg an.', zh: '它到达每个格子时，走的都是最短的路。', en: 'It reaches every cell first by the shortest way.' }
        },
        {
          q: { de: 'Was macht die Tiefensuche in einer Sackgasse?', zh: '深度优先搜索遇到死路时怎么办？', en: 'What does depth-first search do in a dead end?' },
          options: [
            { de: 'Sie gibt auf.', zh: '放弃。', en: 'It gives up.' },
            { de: 'Sie fängt ganz von vorn an.', zh: '从头开始。', en: 'It starts again from the very beginning.' },
            { de: 'Sie geht zur letzten offenen Abzweigung zurück.', zh: '退回到最近一个还没走完的岔路口。', en: 'It goes back to the last open fork.' }
          ],
          answer: 2,
          explain: { de: 'Das nennt man **Backtracking**.', zh: '这叫**回溯**。', en: 'This is called **backtracking**.' }
        },
        {
          q: { de: 'Warum muss sich der Computer besuchte Felder merken?', zh: '计算机为什么必须记住走过的格子？', en: 'Why must the computer remember visited cells?' },
          options: [
            { de: 'damit der Weg schöner aussieht', zh: '为了让路线好看', en: 'so that the way looks nicer' },
            { de: 'sonst könnte er endlos im Kreis laufen', zh: '否则可能永远转圈', en: 'otherwise it could run round in circles for ever' },
            { de: 'damit er schneller laufen kann', zh: '为了跑得更快', en: 'so that it can run faster' }
          ],
          answer: 1,
          explain: { de: 'Früher nahm man dafür Kreide oder einen Faden.', zh: '从前人们用粉笔或线团来做记号。', en: 'In the past people used chalk or a thread for this.' }
        }
      ]
    }
  ]
});
