/* IR-C07 · Ein Kern, viele Programme: teilen und sich blockieren / 一个核心，许多程序：分享与卡死 / One core, many programs: sharing and blocking */
Lab.lesson({
  id: 'IR-C07',
  requires: [{ src: 'sims/teilen3d.js', module: true }],
  sim: () => Sims.teilen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kern', art: 'nach', zeit: 0, reset: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Auf deinem Handy laufen Musik, Chat und Video gleichzeitig. Aber ein Rechenkern kann immer nur **eine** Sache auf einmal.\n\nHier warten drei Programme auf denselben Kern. Das Video braucht 80 ms Rechenzeit, die Musik 20 ms, der Chat 10 ms. Eine Millisekunde (ms) ist eine tausendstel Sekunde. Wer kommt wann dran? Das entscheidet das **Betriebssystem**.',
        zh: '你的手机上，音乐、聊天和视频同时在运行。但一个计算核心一次只能做**一件**事。\n\n这里有三个程序在等同一个核心。视频要 80 ms，音乐要 20 ms，聊天要 10 ms。1 毫秒（ms）是千分之一秒。谁什么时候轮到？由**操作系统**决定。',
        en: 'On your phone music, chat and video run at the same time. But a computing core can only do **one** thing at a time.\n\nHere three programs are waiting for the same core. The video needs 80 ms of computing time, the music 20 ms, the chat 10 ms. A millisecond (ms) is a thousandth of a second. Who gets its turn when? The **operating system** decides.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kern', art: 'nach', zeit: 0, reset: true, locked: ['art'] },
      text: {
        de: 'Lass den Kern alles **nacheinander** erledigen. Wann ist der Chat fertig?',
        zh: '让核心**一个接一个**地完成。聊天什么时候完成？',
        en: 'Let the core do everything **one after the other**. When is the chat finished?'
      },
      goal: s => s.seen.includes('k:nach'),
      done: {
        de: 'Der Chat braucht nur 10 ms und ist trotzdem erst nach **110 ms** fertig. Er steht hinter dem langen Video in der Schlange. Ein Handy, das so arbeitet, würde ständig hängen.',
        zh: '聊天只需要 10 ms，却到 **110 ms** 才完成。它排在长长的视频后面。这样工作的手机会一直卡顿。',
        en: 'The chat needs only 10 ms and yet is finished only after **110 ms**. It stands in the queue behind the long video. A phone that worked like this would freeze all the time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kern', art: 'wechsel', zeit: 0, hide: true, locked: ['art', 'zeit'] },
      text: {
        de: 'Nun geht es **reihum**: Jedes Programm bekommt 10 ms, dann ist das nächste dran. Das Umschalten selbst soll keine Zeit kosten. Wann ist die **ganze** Arbeit erledigt?',
        zh: '现在**轮流**来：每个程序得到 10 ms，然后换下一个。假设切换本身不花时间。**全部**工作什么时候完成？',
        en: 'Now it goes **in turn**: every program gets 10 ms, then the next one has its turn. Switching itself is to cost no time. When is the **whole** work done?'
      },
      options: [
        { de: 'viel früher', zh: '早得多', en: 'much earlier' },
        { de: 'auch nach 110 ms', zh: '同样是 110 ms', en: 'also after 110 ms' },
        { de: 'viel später', zh: '晚得多', en: 'much later' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kern', art: 'wechsel', zeit: 0, reset: true, locked: ['art'] },
      text: { de: 'Prüfe es. Achte darauf, wann Chat und Musik fertig sind.', zh: '检验一下。注意聊天和音乐什么时候完成。', en: 'Check it. Watch when chat and music are finished.' },
      goal: s => s.seen.includes('k:wechsel'),
      done: {
        de: 'Die Arbeit bleibt 80 + 20 + 10 = 110 ms. Aber der Chat ist schon nach **30 ms** fertig, die Musik nach 50. Nur das Video wartet etwas länger. Der Kern wechselt so schnell, dass für dich alles gleichzeitig läuft.',
        zh: '总工作量仍是 80 + 20 + 10 = 110 ms。但聊天 **30 ms** 就完成了，音乐 50 ms，只有视频多等一会儿。核心切换得这么快，在你看来就像同时进行。',
        en: 'The work stays 80 + 20 + 10 = 110 ms. But the chat is finished after only **30 ms**, the music after 50. Only the video waits a little longer. The core switches so fast that for you everything runs at the same time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tisch', regel: 'gleich', schritt: 0, hide: true, locked: ['regel', 'schritt'] },
      text: {
        de: 'Teilen kann auch schiefgehen. Fünf Leute sitzen um einen Tisch, zwischen ihnen liegt je **eine** Gabel. Zum Essen braucht jeder **zwei**. Alle greifen gleichzeitig zuerst nach der linken. Wer eine hat, gibt sie erst nach dem Essen her. Was passiert?',
        zh: '分享也可能出问题。五个人围坐一桌，每两人之间放**一把**叉子。吃饭时每人需要**两把**。所有人同时先拿左边的。拿到的人要吃完才放下。会怎样？',
        en: 'Sharing can also go wrong. Five people sit round a table, between each two of them lies **one** fork. To eat, everyone needs **two**. All of them reach for the left one first at the same time. Whoever has one gives it back only after eating. What happens?'
      },
      options: [
        { de: 'Niemand kann je essen.', zh: '谁也永远吃不上。', en: 'Nobody can ever eat.' },
        { de: 'Zwei essen, dann die anderen.', zh: '两个人先吃，然后其他人吃。', en: 'Two eat, then the others.' },
        { de: 'Sie essen der Reihe nach.', zh: '他们一个接一个地吃。', en: 'They eat in turn.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tisch', regel: 'gleich', schritt: 0, reset: true },
      text: {
        de: 'Sieh dir das bis Schritt 7 an. Ändere dann eine Kleinigkeit: **Nr. 5 greift zuerst nach rechts.**',
        zh: '一直看到第 7 步。然后改一点点：**5 号先拿右边的。**',
        en: 'Watch this up to step 7. Then change one small thing: **no. 5 reaches for the right one first.**'
      },
      goal: s => s.seen.includes('t:gleich:7') && s.seen.includes('t:anders:7'),
      done: {
        de: 'Mit derselben Regel für alle hat jeder eine Gabel und wartet auf den Nachbarn, immer im Kreis herum. Greift Nr. 5 andersherum, bleibt eine Gabel frei. Nr. 4 kann essen, dann 3, 2, 1 und zuletzt 5.',
        zh: '所有人规则相同时，每人都拿着一把叉子等邻座，正好绕成一圈。5 号反过来拿，就会空出一把。4 号可以吃，然后是 3、2、1，最后是 5。',
        en: 'With the same rule for all, everyone has one fork and waits for their neighbour, all the way round in a circle. If no. 5 reaches the other way round, one fork stays free. No. 4 can eat, then 3, 2, 1 and finally 5.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tisch', regel: 'gleich', schritt: 1 },
      text: {
        de: 'So etwas heißt **Verklemmung** (englisch deadlock). Im Computer sind die Leute Programme und die Gabeln Dinge, die nur einer zugleich benutzen darf: eine Datei, ein Drucker, die Kamera.\n\nProgramm A hält die Datei und wartet auf den Drucker. B hält den Drucker und wartet auf die Datei. Keines ist kaputt, und doch geht nichts mehr. Dann hilft nur: eines beenden.',
        zh: '这叫做**死锁**。在计算机里，人就是程序，叉子就是一次只能由一个程序使用的东西：文件、打印机、摄像头。\n\n程序 A 占着文件，等打印机；B 占着打印机，等文件。哪个都没坏，却什么也动不了。这时只能结束其中一个。',
        en: 'This is called a **deadlock**. In the computer the people are programs and the forks are things that only one may use at a time: a file, a printer, the camera.\n\nProgram A holds the file and waits for the printer. B holds the printer and waits for the file. Neither is broken, and yet nothing moves any more. Then only one thing helps: ending one of them.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Drei Programme brauchen je 30 ms. Der Kern arbeitet reihum mit 10 ms. Wann ist das **erste** fertig?',
            zh: '三个程序各需要 30 ms，核心轮流，每次 10 ms。**第一个**什么时候完成？',
            en: 'Three programs need 30 ms each. The core works in turn with 10 ms. When is the **first** one finished?'
          },
          options: [
            { de: 'nach 30 ms', zh: '30 ms 后', en: 'after 30 ms' },
            { de: 'nach 90 ms', zh: '90 ms 后', en: 'after 90 ms' },
            { de: 'nach 70 ms', zh: '70 ms 后', en: 'after 70 ms' }
          ],
          answer: 2,
          explain: { de: 'Zwei volle Runden sind 60 ms, dann noch seine letzten 10.', zh: '两整轮是 60 ms，再加它最后的 10 ms。', en: 'Two full rounds are 60 ms, then its last 10.' }
        },
        {
          q: {
            de: 'Warum laufen auf einem Kern scheinbar viele Programme gleichzeitig?',
            zh: '为什么一个核心上好像同时运行许多程序？',
            en: 'Why do many programs seem to run at the same time on one core?'
          },
          options: [
            { de: 'Er rechnet alle in einem Schritt.', zh: '它一步算完所有程序。', en: 'It calculates all of them in one step.' },
            { de: 'Er wechselt sehr schnell zwischen ihnen.', zh: '它在程序之间切换得很快。', en: 'It switches between them very fast.' },
            { de: 'Die Programme teilen sich auf mehrere Handys auf.', zh: '程序分到了几部手机上。', en: 'The programs are spread over several phones.' }
          ],
          answer: 1,
          explain: { de: 'Viele Male in der Sekunde.', zh: '每秒很多次。', en: 'Many times a second.' }
        },
        {
          q: {
            de: 'Zwei Autos stehen sich in einer engen Gasse gegenüber, beide warten. Wie löst man die Verklemmung?',
            zh: '两辆车在窄巷里迎面停住，互相等待。怎样解开死锁？',
            en: 'Two cars face each other in a narrow lane, both are waiting. How do you resolve the deadlock?'
          },
          options: [
            { de: 'Eines gibt nach und fährt zurück.', zh: '一辆让步，倒回去。', en: 'One gives way and backs up.' },
            { de: 'Beide warten länger.', zh: '两辆都再等久一点。', en: 'Both wait longer.' },
            { de: 'Beide fahren schneller.', zh: '两辆都开快一点。', en: 'Both drive faster.' }
          ],
          answer: 0,
          explain: { de: 'Jemand muss freigeben, was der andere braucht.', zh: '必须有人放开对方需要的东西。', en: 'Someone has to release what the other needs.' }
        }
      ]
    }
  ]
});
