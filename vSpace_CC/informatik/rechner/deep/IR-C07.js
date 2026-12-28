/* IR-C07 · Wissen: Betriebssystem */
Lab.deep({
  id: 'IR-C07',
  lead: {
    de: 'Ein Betriebssystem ist wie ein Schiedsrichter: Es verteilt Rechenzeit und Geräte unter Programmen, die alle gleichzeitig dran sein wollen. Gutes Teilen macht alles flüssig. Schlechtes Teilen lässt alles stehen.',
    zh: '操作系统就像裁判：所有程序都想马上轮到自己，由它来分配计算时间和设备。分得好，一切流畅；分不好，全都停住。',
    en: 'An operating system is like a referee: it shares out computing time and devices among programs that all want their turn at once. Good sharing makes everything smooth. Bad sharing brings everything to a halt.'
  },
  seen: {
    de: 'Drei Programme auf einem Kern:\n\n<table><tr><th>fertig nach</th><th>nacheinander</th><th>reihum, je 10 ms</th></tr><tr><td>Video (80 ms)</td><td>80 ms</td><td>110 ms</td></tr><tr><td>Musik (20 ms)</td><td>100 ms</td><td>50 ms</td></tr><tr><td>Chat (10 ms)</td><td>110 ms</td><td>30 ms</td></tr></table>\n\nUnd am Tisch: Griffen alle zuerst nach links, aß niemand. Griff nur Nr. 5 zuerst nach rechts, aßen alle.',
    zh: '三个程序共用一个核心：\n\n<table><tr><th>完成时间</th><th>一个接一个</th><th>轮流，各 10 ms</th></tr><tr><td>视频（80 ms）</td><td>80 ms</td><td>110 ms</td></tr><tr><td>音乐（20 ms）</td><td>100 ms</td><td>50 ms</td></tr><tr><td>聊天（10 ms）</td><td>110 ms</td><td>30 ms</td></tr></table>\n\n餐桌上：所有人都先拿左边，谁也吃不上。只要 5 号先拿右边，大家就都吃上了。',
    en: 'Three programs on one core:\n\n<table><tr><th>finished after</th><th>one after the other</th><th>in turn, 10 ms each</th></tr><tr><td>video (80 ms)</td><td>80 ms</td><td>110 ms</td></tr><tr><td>music (20 ms)</td><td>100 ms</td><td>50 ms</td></tr><tr><td>chat (10 ms)</td><td>110 ms</td><td>30 ms</td></tr></table>\n\nAnd at the table: when all reached left first, nobody ate. When only no. 5 reached right first, everyone ate.'
  },
  why: {
    de: '**Wie nimmt man einem Programm den Kern wieder weg?** Freiwillig gäbe es ihn vielleicht nie her. Darum tickt im Prozessor eine Uhr. Nach jeder Zeitscheibe unterbricht sie das laufende Programm, und das [[betriebssystem|Betriebssystem]] übernimmt. Es entscheidet, wer als Nächstes darf.\n\n**Wie macht ein Programm später an der richtigen Stelle weiter?** Beim Wechsel schreibt das Betriebssystem alles auf, was der Prozessor gerade im Kopf hatte: die Zwischenergebnisse und die Nummer des nächsten Befehls. Kommt das Programm wieder dran, wird alles zurückgelegt. Es merkt nicht einmal, dass es Pause hatte.\n\n**Warum nimmt man nicht noch kürzere Zeitscheiben?** Weil jeder Wechsel selbst etwas kostet, einige Mikrosekunden. Wechselt man alle 10 Millisekunden, fällt das nicht auf. Wechselte man jede Mikrosekunde, wäre der Kern fast nur noch mit Umräumen beschäftigt.\n\n**Und warum nicht viel längere?** Dann ruckelt es. Drückst du eine Taste, soll innerhalb von etwa 50 ms etwas geschehen, sonst fühlt sich das Gerät träge an. Bei zehn Programmen mit je 100 ms wartete deine Taste im schlimmsten Fall fast eine ganze Sekunde.\n\n**Kommen alle gleich oft dran?** Nein. Es gibt Vorrang. Ton und Berührungen sind dringend, ein Virenscan kann warten. Wer lange übergangen wurde, rückt aber langsam nach vorne, damit niemand **verhungert**. So heißt das wirklich.\n\n**Heute haben Handys acht Kerne. Ist das Problem damit weg?** Nein. Auf einem Handy laufen oft mehrere Hundert Programmteile gleichzeitig. Die meisten schlafen allerdings und warten auf etwas: auf eine Nachricht, auf die Uhr, auf deinen Finger. Schlafende brauchen keine Zeit.\n\n**Wie entsteht eine [[verklemmung|Verklemmung]]?** Es müssen vier Dinge zusammenkommen. Erstens: Eine Sache kann nur einer zugleich benutzen. Zweitens: Wer eine hat, hält sie fest, während er auf eine zweite wartet. Drittens: Man kann sie ihm nicht wegnehmen. Viertens: Alle warten im Kreis aufeinander. Fehlt nur eines davon, kann nichts verklemmen.\n\n**Warum genügt es, dass eine Person anders greift?** Dann ist der Kreis gebrochen. Nr. 5 und Nr. 1 wollen nun **beide zuerst** die Gabel zwischen sich. Einer bekommt sie, der andere wartet mit leeren Händen. Deshalb bleibt die andere Gabel von Nr. 5 frei, und Nr. 4 kann essen.\n\n**Welche Regel benutzen Programmierer?** Sie nummerieren alle Dinge durch, und jedes Programm muss sie in aufsteigender Reihenfolge holen. Genau das tut unsere Runde: Nr. 5 sitzt zwischen Gabel 5 und Gabel 1. Mit der Regel „kleine Nummer zuerst“ muss Nr. 5 anders herum greifen als alle anderen.\n\n**Und wenn es trotzdem passiert?** Datenbanken suchen regelmäßig nach solchen Kreisen. Finden sie einen, brechen sie eine der Aufgaben ab und lassen sie später neu beginnen. Auf deinem Computer übernimmst du das selbst, wenn du ein eingefrorenes Programm beendest.\n\n**Was macht das Betriebssystem noch?** Es verteilt den Speicher, verwaltet die Dateien und sorgt dafür, dass kein Programm in den Daten eines anderen herumschnüffelt. Windows, Android, iOS und Linux sind solche Systeme.',
    zh: '**怎样把核心从一个程序手里收回来？** 它自己也许永远不肯交。所以处理器里有一个时钟在走。每过一个时间片，它就打断正在运行的程序，由[[betriebssystem|操作系统]]接手，决定下一个轮到谁。\n\n**程序之后怎样从正确的地方继续？** 切换时，操作系统把处理器当时“记在脑子里”的都写下来：中间结果，还有下一条指令的编号。再轮到它时，一切放回原处。它甚至不知道自己休息过。\n\n**时间片为什么不更短一点？** 因为每次切换本身也要花时间，几微秒。每 10 毫秒换一次，感觉不出来。如果每微秒都换，核心就几乎只在搬来搬去了。\n\n**那为什么不长得多？** 那样就会卡顿。你按下一个键，大约 50 ms 内就该有反应，否则会觉得设备很迟钝。十个程序各占 100 ms，最坏时你的按键要等将近一秒。\n\n**每个程序轮到的次数一样吗？** 不一样，有优先级。声音和触摸很紧急，杀毒扫描可以等。但被跳过很久的会慢慢往前排，免得有谁**饿死**。术语真的就这么叫。\n\n**现在的手机有八个核心，问题就没了吗？** 没有。手机上常有几百个程序部件同时存在。不过大多数在睡觉，等着什么：一条消息、一个时刻、你的手指。睡着的不占时间。\n\n**[[verklemmung|死锁]]是怎样产生的？** 要四个条件同时具备。第一，一样东西一次只能一个人用。第二，拿到一样的人，在等第二样时不放手。第三，别人不能从他手里抢走。第四，大家绕成一圈互相等待。只要缺一个，就不会卡死。\n\n**为什么只要一个人换个拿法就够了？** 这样圈就断了。5 号和 1 号现在**都先要**他们之间的那把叉子。一个拿到，另一个空着手等。所以 5 号的另一把叉子空着，4 号就能吃。\n\n**程序员用什么规则？** 给所有东西编号，每个程序都必须按从小到大的顺序去取。我们这桌正是这样：5 号坐在 5 号叉子和 1 号叉子之间。按“先拿小号”的规则，5 号的拿法就和其他人相反。\n\n**要是还是发生了呢？** 数据库会定期查找这样的圈。一旦发现，就中止其中一个任务，让它以后重新开始。在你的计算机上，由你自己来做：结束那个卡住的程序。\n\n**操作系统还做什么？** 它分配内存，管理文件，还保证没有哪个程序偷看别人的数据。Windows、Android、iOS 和 Linux 都是这样的系统。',
    en: '**How do you take the core away from a program again?** It would perhaps never give it up of its own accord. That is why a clock ticks in the processor. After every time slice it interrupts the running program, and the [[betriebssystem|operating system]] takes over. It decides who may go next.\n\n**How does a program later continue at the right place?** At the switch the operating system writes down everything the processor had in its head at that moment: the intermediate results and the number of the next instruction. When the program has its turn again, everything is put back. It does not even notice that it had a break.\n\n**Why not take even shorter time slices?** Because every switch itself costs something, a few microseconds. If you switch every 10 milliseconds, this is not noticeable. If you switched every microsecond, the core would be busy almost only with tidying things away.\n\n**And why not much longer ones?** Then it judders. If you press a key, something should happen within about 50 ms, otherwise the device feels sluggish. With ten programs of 100 ms each your key would wait almost a whole second in the worst case.\n\n**Does everyone get a turn equally often?** No. There is priority. Sound and touches are urgent, a virus scan can wait. But whoever has been passed over for long slowly moves up, so that nobody **starves**. That is really what it is called.\n\n**Today phones have eight cores. Is the problem gone then?** No. On a phone several hundred parts of programs often run at the same time. Most of them are asleep, however, and are waiting for something: a message, the clock, your finger. Sleepers need no time.\n\n**How does a [[verklemmung|deadlock]] arise?** Four things have to come together. First: a thing can be used by only one at a time. Second: whoever has one holds on to it while waiting for a second. Third: it cannot be taken away from them. Fourth: all wait for each other in a circle. If only one of these is missing, nothing can lock.\n\n**Why is it enough for one person to reach differently?** Then the circle is broken. No. 5 and no. 1 now **both first** want the fork between them. One gets it, the other waits with empty hands. So the other fork of no. 5 stays free, and no. 4 can eat.\n\n**Which rule do programmers use?** They number all the things, and every program has to fetch them in ascending order. This is exactly what our table does: no. 5 sits between fork 5 and fork 1. With the rule "small number first" no. 5 has to reach the other way round from all the others.\n\n**And if it happens all the same?** Databases regularly search for such circles. If they find one, they abort one of the tasks and let it start again later. On your computer you do this yourself when you end a frozen program.\n\n**What else does the operating system do?** It shares out the memory, manages the files and makes sure that no program snoops around in the data of another. Windows, Android, iOS and Linux are such systems.'
  },
  formula: {
    intro: { de: 'Wie lange wartet man höchstens, bis man wieder dran ist?', zh: '最多等多久才能再次轮到？', en: 'How long do you wait at most until it is your turn again?' },
    eq: { de: 'Wartezeit = (n − 1) · Zeitscheibe', zh: '等待时间 = (n − 1) · 时间片', en: 'waiting time = (n − 1) · time slice' },
    read: { de: 'Alle anderen dürfen einmal, dann kommst du.', zh: '其他人各轮一次，然后就到你。', en: 'All the others have one go, then it is your turn.' },
    symbols: [
      [
        { de: 'n', zh: 'n', en: 'n' },
        { de: 'Zahl der Programme, die gerade rechnen wollen', zh: '此刻想要计算的程序数', en: 'number of programs that want to compute at the moment' }
      ],
      [
        { de: 'Zeitscheibe', zh: '时间片', en: 'time slice' },
        { de: 'wie lange jeder am Stück rechnen darf', zh: '每个程序一次能连续计算多久', en: 'how long each may compute at a stretch' }
      ]
    ],
    example: {
      de: 'Vier Programme A, B, C, D brauchen 30, 10, 20 und 10 ms. Reihum mit je 10 ms, Umschalten kostet nichts.\n\n1. Runde 1: A, B, C, D rechnen bis 40 ms. B ist nach 20 ms fertig, D nach 40 ms\n\n2. Runde 2: A bis 50 ms, C bis 60 ms, C ist fertig\n\n3. Runde 3: A bis 70 ms, fertig\n\n4. Probe: 30 + 10 + 20 + 10 = 70 ms\n\nDie mittlere Zeit bis zum Ende ist (70 + 20 + 60 + 40) : 4 = 47,5 ms. Nacheinander wären es (30 + 40 + 60 + 70) : 4 = 50 ms.',
      zh: '四个程序 A、B、C、D 分别需要 30、10、20 和 10 ms。轮流，每次 10 ms，切换不花时间。\n\n1. 第 1 轮：A、B、C、D 算到 40 ms。B 在 20 ms 完成，D 在 40 ms 完成\n\n2. 第 2 轮：A 到 50 ms，C 到 60 ms，C 完成\n\n3. 第 3 轮：A 到 70 ms，完成\n\n4. 验算：30 + 10 + 20 + 10 = 70 ms\n\n平均完成时间是 (70 + 20 + 60 + 40) : 4 = 47.5 ms。一个接一个则是 (30 + 40 + 60 + 70) : 4 = 50 ms。',
      en: 'Four programs A, B, C, D need 30, 10, 20 and 10 ms. In turn with 10 ms each, switching costs nothing.\n\n1. Round 1: A, B, C, D compute until 40 ms. B is finished after 20 ms, D after 40 ms\n\n2. Round 2: A until 50 ms, C until 60 ms, C is finished\n\n3. Round 3: A until 70 ms, finished\n\n4. Check: 30 + 10 + 20 + 10 = 70 ms\n\nThe mean time to the end is (70 + 20 + 60 + 40) : 4 = 47.5 ms. One after the other it would be (30 + 40 + 60 + 70) : 4 = 50 ms.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Durch das Abwechseln wird die Arbeit schneller fertig.“', zh: '“轮流做，工作会更快完成。”', en: '"By taking turns the work is finished faster."' },
      fix: {
        de: 'Die ganze Arbeit dauert gleich lang, genau genommen sogar etwas länger. Nur die kurzen Aufgaben sind früher fertig.',
        zh: '全部工作时间一样，严格说还稍长一点。只是短任务完成得更早。',
        en: 'The whole work takes equally long, strictly speaking even a little longer. Only the short tasks are finished earlier.'
      }
    },
    {
      claim: { de: '„Bei einer Verklemmung ist ein Programm kaputt.“', zh: '“死锁说明有程序坏了。”', en: '"In a deadlock a program is broken."' },
      fix: {
        de: 'Jedes für sich arbeitet richtig. Erst zusammen warten sie im Kreis.',
        zh: '每个单独看都没问题，凑在一起才绕成圈互相等。',
        en: 'Each works correctly on its own. Only together do they wait in a circle.'
      }
    },
    {
      claim: { de: '„Man muss nur lange genug warten.“', zh: '“只要等得够久就行。”', en: '"You only have to wait long enough."' },
      fix: {
        de: 'Eine Verklemmung löst sich nie von selbst. Jemand muss etwas freigeben.',
        zh: '死锁永远不会自己解开，必须有人放手。',
        en: 'A deadlock never resolves itself. Someone has to release something.'
      }
    },
    {
      claim: { de: '„Alle offenen Programme bremsen den Kern gleich stark.“', zh: '“所有打开的程序都同样拖慢核心。”', en: '"All open programs slow down the core equally."' },
      fix: {
        de: 'Die meisten schlafen und warten auf ein Ereignis. Zeit kosten nur die, die gerade rechnen.',
        zh: '大多数在睡觉，等着某个事件。只有正在计算的才花时间。',
        en: 'Most of them are asleep and waiting for an event. Only those that are computing cost time.'
      }
    }
  ],
  life: {
    de: '**Nachsehen.** Öffne den Task-Manager (Strg + Umschalt + Esc) und zähle die Prozesse. Wie viele davon brauchen gerade mehr als 0 % des Prozessors?\n\n**Lehrkraft als Kern.** Alle melden sich gleichzeitig. Ist es besser, eine Person fertig zu beraten oder reihum kurz zu helfen? Wer hat wovon etwas?\n\n**Kreuzung.** An einer Kreuzung ohne Schilder kommen vier Autos gleichzeitig an. Jedes muss dem von rechts Vorrang lassen. Das ist eine Verklemmung! Im Alltag winkt einer den anderen durch.\n\n**Spielt es nach.** Fünf Leute, fünf Stifte, jeder braucht zwei zum Malen. Findet ihr eine zweite Regel, die immer klappt?',
    zh: '**看一看。** 打开任务管理器（Ctrl + Shift + Esc），数数有多少进程。其中有几个此刻占用的处理器超过 0 %？\n\n**老师就是核心。** 大家同时举手。是把一个人辅导完好，还是轮流各帮一小会儿好？对谁有好处？\n\n**十字路口。** 没有标志的路口，四辆车同时到达，每辆都要让右边的先行。这就是死锁！生活中会有人挥手让别人先走。\n\n**演一演。** 五个人，五支笔，每人画画要两支。你们能找到另一条总是管用的规则吗？',
    en: '**Look it up.** Open the task manager (Ctrl + Shift + Esc) and count the processes. How many of them need more than 0 % of the processor at the moment?\n\n**Teacher as a core.** Everyone puts up their hand at the same time. Is it better to finish advising one person or to help briefly in turn? Who benefits from what?\n\n**Crossroads.** At a crossroads without signs four cars arrive at the same time. Each has to give way to the one on the right. That is a deadlock! In everyday life someone waves the other one through.\n\n**Act it out.** Five people, five pens, everyone needs two to draw. Do you find a second rule that always works?'
  },
  quiz: [
    {
      q: {
        de: 'Fünf Programme wollen rechnen, die Zeitscheibe ist 20 ms. Wie lange wartet eines höchstens, bis es wieder dran ist?',
        zh: '五个程序都要计算，时间片是 20 ms。一个程序最多等多久才再次轮到？',
        en: 'Five programs want to compute, the time slice is 20 ms. How long does one wait at most until it has its turn again?'
      },
      options: [{ de: '100 ms', zh: '100 ms', en: '100 ms' }, { de: '20 ms', zh: '20 ms', en: '20 ms' }, { de: '80 ms', zh: '80 ms', en: '80 ms' }],
      answer: 2,
      explain: { de: 'Vier andere mit je 20 ms.', zh: '另外四个，各 20 ms。', en: 'Four others with 20 ms each.' }
    },
    {
      q: {
        de: 'Programm A hält die Kamera und will das Mikrofon. B hält das Mikrofon und will die Kamera. Welche Regel hätte das verhindert?',
        zh: '程序 A 占着摄像头，想要麦克风。B 占着麦克风，想要摄像头。哪条规则本可以避免这种情况？',
        en: 'Program A holds the camera and wants the microphone. B holds the microphone and wants the camera. Which rule would have prevented this?'
      },
      options: [
        { de: 'Jeder holt immer zuerst die Kamera, dann das Mikrofon.', zh: '每个程序都先取摄像头，再取麦克风。', en: 'Everyone always fetches the camera first, then the microphone.' },
        { de: 'Jeder wartet doppelt so lange.', zh: '每个程序都等两倍的时间。', en: 'Everyone waits twice as long.' },
        { de: 'Beide starten genau gleichzeitig.', zh: '两个程序恰好同时开始。', en: 'Both start at exactly the same time.' }
      ],
      answer: 0,
      explain: { de: 'Dann wartet einer mit leeren Händen, und der andere wird fertig.', zh: '那么一个空着手等，另一个就能完成。', en: 'Then one waits with empty hands, and the other finishes.' }
    },
    {
      q: {
        de: 'Was merkt sich das Betriebssystem, wenn es ein Programm unterbricht?',
        zh: '操作系统打断一个程序时，会记下什么？',
        en: 'What does the operating system remember when it interrupts a program?'
      },
      options: [
        { de: 'nur den Namen des Programms', zh: '只记程序的名字', en: 'only the name of the program' },
        { de: 'die Zwischenergebnisse und die Stelle, an der es weitergeht', zh: '中间结果和接着执行的位置', en: 'the intermediate results and the place where it continues' },
        { de: 'gar nichts, es beginnt von vorn', zh: '什么也不记，从头开始', en: 'nothing at all, it starts from the beginning' }
      ],
      answer: 1,
      explain: { de: 'So kann es später nahtlos weiterrechnen.', zh: '这样以后就能无缝地继续计算。', en: 'In this way it can go on computing seamlessly later.' }
    }
  ],
  ledger: [
    { v: 110, calc: () => 80 + 20 + 10, note: '' },
    { v: 70, calc: () => 30 + 10 + 20 + 10, note: '' },
    { v: 47.5, calc: () => (70 + 20 + 60 + 40) / 4, note: '' },
    { v: 50, calc: () => (30 + 40 + 60 + 70) / 4, note: '' },
    { v: 80, calc: () => 4 * 20, note: '' },
    { v: 900, calc: () => 9 * 100, note: 'text: almost a whole second' },
    { v: 100, calc: () => 80 + 20, note: '' }
  ]
});
