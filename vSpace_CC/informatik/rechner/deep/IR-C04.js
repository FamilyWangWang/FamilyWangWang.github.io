/* IR-C04 · Wissen: Der Prozessor */
Lab.deep({
  id: 'IR-C04',
  lead: {
    de: 'Ein Prozessor kann nur wenige winzige Dinge: laden, rechnen, speichern, springen. Er macht sie aber milliardenfach pro Sekunde. Alles, was ein Computer tut, ist daraus zusammengesetzt.',
    zh: '处理器只会几件很小的事：读入、计算、存储、跳转。可是它每秒能做几十亿次。计算机所做的一切都是由这些拼成的。',
    en: 'A processor can do only a few tiny things: load, calculate, store, jump. But it does them billions of times per second. Everything a computer does is put together from these.'
  },
  seen: {
    de: 'Das Programm für 12 + 30, drei Takte pro Befehl:\n\n<table><tr><th>Takte</th><th>Befehl</th><th>Akku danach</th><th>Zelle 8 danach</th></tr><tr><td>1–3</td><td>lade 6</td><td>12</td><td>0</td></tr><tr><td>4–6</td><td>addiere 7</td><td>42</td><td>0</td></tr><tr><td>7–9</td><td>speichere 8</td><td>42</td><td>42</td></tr><tr><td>10–12</td><td>halt</td><td>42</td><td>42</td></tr></table>\n\nMit „springe zu 0“ wuchs Zelle 6 in jeder Runde um 5: nach 36 Takten stand dort 15.',
    zh: '计算 12 + 30 的程序，每条指令三拍：\n\n<table><tr><th>拍</th><th>指令</th><th>之后的累加器</th><th>之后的 8 号单元</th></tr><tr><td>1–3</td><td>读入 6</td><td>12</td><td>0</td></tr><tr><td>4–6</td><td>加上 7</td><td>42</td><td>0</td></tr><tr><td>7–9</td><td>存到 8</td><td>42</td><td>42</td></tr><tr><td>10–12</td><td>停止</td><td>42</td><td>42</td></tr></table>\n\n有了“跳到 0”，6 号单元每圈增加 5：36 拍后是 15。',
    en: 'The program for 12 + 30, three beats per command:\n\n<table><tr><th>beats</th><th>command</th><th>accumulator afterwards</th><th>cell 8 afterwards</th></tr><tr><td>1–3</td><td>load 6</td><td>12</td><td>0</td></tr><tr><td>4–6</td><td>add 7</td><td>42</td><td>0</td></tr><tr><td>7–9</td><td>store 8</td><td>42</td><td>42</td></tr><tr><td>10–12</td><td>stop</td><td>42</td><td>42</td></tr></table>\n\nWith "jump to 0" cell 6 grew by 5 in every lap: after 36 beats it held 15.'
  },
  why: {
    de: '**Wie steht ein Befehl im Speicher?** Als Zahl, wie alles andere. Zum Beispiel könnte 1 „lade“ bedeuten und 2 „addiere“. Dann wäre 16 der Befehl „lade 6“ und 27 „addiere 7“. Beim Entschlüsseln schalten [[gatter|Gatter]] je nach Zahl den richtigen Weg frei.\n\n**Woher weiß der [[prozessor|Prozessor]], ob eine Zahl ein Befehl ist?** Er weiß es nicht. Steht der Befehlszähler auf einer Zelle, dann gilt ihr Inhalt als Befehl. Läuft er durch einen Fehler in die Daten hinein, führt er Unsinn aus. Hacker nutzen das: Sie schmuggeln Befehle als Daten ein und lenken den Zähler dorthin.\n\n**Warum ein eigener Akku? Der Speicher ist doch da.** Der Arbeitsspeicher ist weit weg und langsam. Ein Zugriff dauert so lange wie über 100 Takte. Darum hat ein echter Prozessor ein paar Dutzend **Register**, kleine Merkzettel direkt neben dem Rechenwerk. Der Akku ist so ein Register.\n\n**Wer gibt den Takt vor?** Ein kleiner Kristall aus Quarz, der unter Strom schwingt wie eine Stimmgabel. Bei jedem Schlag übernehmen alle [[flipflop|Flipflops]] gleichzeitig ihren neuen Wert. Dazwischen haben die Signale Zeit, durch die Gatter zu laufen.\n\n**Warum macht man den Takt nicht einfach schneller?** Bis etwa 2005 ging das. Dann wurden die Chips zu heiß, denn jedes Umschalten kostet Energie. Auf jedem Quadratzentimeter entsteht dort mehr Wärme als auf einer Herdplatte. Seitdem baut man lieber mehrere Prozessoren auf einen Chip, die **Kerne**.\n\n**Sind acht Kerne achtmal so schnell?** Nur, wenn sich die Arbeit aufteilen lässt. Acht Leute streichen einen Zaun achtmal so schnell. Aber neun Frauen bekommen nicht in einem Monat ein Kind. Manche Programme müssen eben eins nach dem anderen tun.\n\n**Muss jeder Befehl warten, bis der vorige fertig ist?** Nein. Während der erste ausgeführt wird, entschlüsselt der Prozessor schon den zweiten und holt den dritten. Das ist wie am Fließband. Man nennt es **Pipeline**, und sie macht den Prozessor hier fast dreimal so schnell.\n\n**Und bei einem Sprung?** Dann liegen die falschen Befehle auf dem Fließband. Deshalb **rät** der Prozessor, wohin es geht, und liegt in über 90 von 100 Fällen richtig. Hat er sich geirrt, wirft er die angefangene Arbeit weg.\n\n**Wie trifft er Entscheidungen?** Mit einem Sprung unter einer Bedingung: „Springe zu 9, wenn im Akku 0 steht.“ Sonst geht es normal weiter. Aus diesem einen Befehl entsteht jedes „wenn … dann“ und jede [[schleife|Schleife]], die irgendwann endet.\n\n**Wer schreibt solche Befehle?** Fast niemand mehr von Hand. Du schreibst in Python „c = a + b“. Ein anderes Programm, der **Compiler** oder **Interpreter**, macht daraus laden, addieren, speichern. Die ersten Compiler entwickelte um 1952 Grace Hopper. Viele glaubten damals nicht, dass ein Computer so etwas kann.\n\n**Warum läuft ein Windows-Programm nicht auf jedem Handy?** Weil verschiedene Prozessoren verschiedene Zahlen für ihre Befehle haben. Die 16 heißt beim einen „lade 6“ und beim anderen etwas ganz anderes. Auch das Betriebssystem muss passen.\n\n**Von wem stammt der Bauplan?** John von Neumann beschrieb ihn 1945 in einem Bericht. Die Ideen stammten auch von Eckert und Mauchly, die gerade den Rechner ENIAC bauten. In Berlin hatte Konrad Zuse schon 1941 einen Rechner fertig, der einem Programm auf Lochstreifen folgte.',
    zh: '**指令在存储器里是什么样的？** 是数字，和别的一样。比如 1 表示“读入”，2 表示“加上”。那么 16 就是“读入 6”，27 就是“加上 7”。译码时，[[gatter|逻辑门]]根据数字打开正确的通路。\n\n**[[prozessor|处理器]]怎么知道一个数是不是指令？** 它不知道。程序计数器指向哪个单元，哪个单元的内容就当作指令。如果因为出错跑进了数据区，它就会执行一堆胡话。黑客利用的正是这一点：把指令伪装成数据送进去，再把计数器引过去。\n\n**已经有存储器了，为什么还要累加器？** 内存离得远，又慢，访问一次相当于一百多拍。所以真正的处理器有几十个**寄存器**，就是紧挨着运算器的小便条。累加器就是其中之一。\n\n**节拍由谁来定？** 一小块石英晶体，通电后像音叉一样振动。每一拍，所有[[flipflop|触发器]]同时接收新的值。两拍之间，信号有时间穿过各个门。\n\n**为什么不干脆把节拍加快？** 大约到 2005 年都是这么做的。后来芯片太热了，因为每次开关都要消耗能量。每平方厘米的发热比电炉盘还多。从那以后，人们更愿意在一块芯片上放几个处理器，叫做**核**。\n\n**八核就快八倍吗？** 只有工作能分开时才行。八个人刷篱笆，速度是八倍。但九个孕妇也不能在一个月里生出一个孩子。有些程序只能一步接一步地做。\n\n**每条指令都要等前一条做完吗？** 不用。第一条正在执行时，处理器已经在给第二条译码，并取来第三条，就像流水线，所以也叫**流水线**（pipeline）。在这里，它让处理器快了将近三倍。\n\n**遇到跳转怎么办？** 这时流水线上放着错误的指令。所以处理器会**猜**往哪里跳，100 次里能猜对 90 次以上。猜错了，就把做了一半的工作扔掉。\n\n**它怎样做决定？** 靠带条件的跳转：“如果累加器是 0，就跳到 9。”否则照常继续。所有的“如果……就……”，以及所有会结束的[[schleife|循环]]，都来自这一条指令。\n\n**谁来写这些指令？** 几乎没有人再手写了。你用 Python 写“c = a + b”，另一个程序，也就是**编译器**或**解释器**，把它变成读入、相加、存储。最早的编译器是格蕾丝·霍珀在 1952 年前后开发的。当时许多人不相信计算机能做到这种事。\n\n**为什么 Windows 程序不能在每部手机上运行？** 因为不同的处理器用不同的数字表示指令。16 在这一种里是“读入 6”，在另一种里完全是别的意思。操作系统也要合适。\n\n**这个设计图是谁想出来的？** 约翰·冯·诺依曼 1945 年在一份报告里描述了它。其中的想法也来自正在建造 ENIAC 的埃克特和莫奇利。而在柏林，康拉德·楚泽早在 1941 年就造好了一台按穿孔带上的程序工作的计算机。',
    en: '**What does a command look like in memory?** Like a number, as everything else. For example 1 could mean "load" and 2 "add". Then 16 would be the command "load 6" and 27 "add 7". In decoding, [[gatter|gates]] open up the right path depending on the number.\n\n**How does the [[prozessor|processor]] know whether a number is a command?** It does not know. If the program counter is at a cell, its content counts as a command. If through an error it runs into the data, it carries out nonsense. Hackers use this: they smuggle in commands as data and steer the counter there.\n\n**Why an accumulator of its own? The memory is there, after all.** Working memory is far away and slow. One access takes as long as over 100 beats. That is why a real processor has a few dozen **registers**, little notes right next to the arithmetic unit. The accumulator is such a register.\n\n**Who sets the beat?** A small crystal of quartz that vibrates like a tuning fork when current is applied. At every beat all the [[flipflop|flip-flops]] take on their new value at the same time. In between, the signals have time to run through the gates.\n\n**Why not simply make the beat faster?** Until about 2005 that worked. Then the chips became too hot, because every switching costs energy. On every square centimetre more heat arises there than on a hotplate. Since then people prefer to build several processors onto one chip, the **cores**.\n\n**Are eight cores eight times as fast?** Only if the work can be divided up. Eight people paint a fence eight times as fast. But nine women cannot have a baby in one month. Some programs simply have to do one thing after another.\n\n**Must every command wait until the previous one is finished?** No. While the first is being executed, the processor is already decoding the second and fetching the third. It is like an assembly line. This is called a **pipeline**, and here it makes the processor almost three times as fast.\n\n**And at a jump?** Then the wrong commands are on the assembly line. That is why the processor **guesses** where it will go, and it is right in over 90 of 100 cases. If it was mistaken, it throws away the work it has started.\n\n**How does it make decisions?** With a jump under a condition: "Jump to 9 if the accumulator holds 0." Otherwise it goes on as normal. From this one command comes every "if … then" and every [[schleife|loop]] that ends at some point.\n\n**Who writes such commands?** Hardly anyone by hand any more. In Python you write "c = a + b". Another program, the **compiler** or **interpreter**, turns it into load, add, store. Grace Hopper developed the first compilers around 1952. At that time many people did not believe that a computer could do such a thing.\n\n**Why does a Windows program not run on every phone?** Because different processors have different numbers for their commands. To one, 16 means "load 6" and to another something quite different. The operating system has to match too.\n\n**Who came up with the building plan?** John von Neumann described it in a report in 1945. The ideas also came from Eckert and Mauchly, who were building the ENIAC computer at the time. In Berlin Konrad Zuse had finished a computer as early as 1941 that followed a program on punched tape.'
  },
  formula: {
    intro: { de: 'Wie lange dauert ein Programm?', zh: '一个程序要运行多久？', en: 'How long does a program take?' },
    eq: { de: 'Zeit = Befehle · Takte pro Befehl : Taktfrequenz', zh: '时间 = 指令数 · 每条指令的拍数 : 时钟频率', en: 'time = commands · beats per command : clock frequency' },
    read: {
      de: 'Zähl alle Takte und teile durch die Zahl der Takte pro Sekunde.',
      zh: '数出全部拍数，再除以每秒的拍数。',
      en: 'Count all the beats and divide by the number of beats per second.'
    },
    symbols: [
      [
        { de: 'Befehle', zh: '指令数', en: 'commands' },
        { de: 'so viele werden ausgeführt, Schleifen mehrfach gezählt', zh: '实际执行的条数，循环要重复计算', en: 'as many as are carried out, loops counted several times' }
      ],
      [
        { de: 'Taktfrequenz', zh: '时钟频率', en: 'clock frequency' },
        { de: 'Takte pro Sekunde, 1 GHz ist eine Milliarde', zh: '每秒的拍数，1 GHz 是十亿', en: 'beats per second, 1 GHz is a billion' }
      ]
    ],
    example: {
      de: 'Ein Programm macht 200 Millionen Runden einer Schleife mit 4 Befehlen. Der Prozessor hat 3 GHz und braucht 3 Takte pro Befehl.\n\n1. Befehle: 200 Millionen · 4 = 800 Millionen\n\n2. Takte: 800 Millionen · 3 = 2,4 Milliarden\n\n3. Zeit: 2,4 Milliarden : 3 Milliarden pro Sekunde = 0,8 Sekunden\n\nMit einer Pipeline wird fast jeden Takt ein Befehl fertig. Dann wären es nur etwa 0,27 Sekunden.',
      zh: '一个程序让 4 条指令的循环运行 2 亿圈。处理器 3 GHz，每条指令 3 拍。\n\n1. 指令数：2 亿 · 4 = 8 亿\n\n2. 拍数：8 亿 · 3 = 24 亿\n\n3. 时间：24 亿 : 每秒 30 亿 = 0.8 秒\n\n有了流水线，几乎每拍都能完成一条指令，那就只要约 0.27 秒。',
      en: 'A program makes 200 million laps of a loop with 4 commands. The processor has 3 GHz and needs 3 beats per command.\n\n1. Commands: 200 million · 4 = 800 million\n\n2. Beats: 800 million · 3 = 2.4 billion\n\n3. Time: 2.4 billion : 3 billion per second = 0.8 seconds\n\nWith a pipeline almost one command is finished every beat. Then it would be only about 0.27 seconds.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Prozessor speichert meine Fotos.“', zh: '“处理器存着我的照片。”', en: '"The processor stores my photos."' },
      fix: {
        de: 'Er merkt sich nur ein paar Zahlen für den Augenblick. Fotos liegen im Datenspeicher.',
        zh: '它只临时记住几个数。照片在存储空间里。',
        en: 'It remembers only a few numbers for the moment. Photos are in storage.'
      }
    },
    {
      claim: { de: '„Mehr GHz heißt immer schneller.“', zh: '“GHz 越高就一定越快。”', en: '"More GHz always means faster."' },
      fix: {
        de: 'Es kommt auch darauf an, wie viel er pro Takt schafft und wie schnell die Daten kommen.',
        zh: '还要看每拍能完成多少，以及数据来得多快。',
        en: 'It also depends on how much it gets done per beat and how quickly the data arrive.'
      }
    },
    {
      claim: {
        de: '„Laden holt die Zahl aus der Zelle heraus, danach ist sie leer.“',
        zh: '“读入会把数取走，单元就空了。”',
        en: '"Loading takes the number out of the cell, after that it is empty."'
      },
      fix: {
        de: 'Laden macht eine Kopie. Die Zelle behält ihren Wert, bis etwas Neues hineingespeichert wird.',
        zh: '读入只是复制。单元保留原值，直到存入新的内容。',
        en: 'Loading makes a copy. The cell keeps its value until something new is stored in it.'
      }
    },
    {
      claim: { de: '„Der Prozessor versteht das Programm.“', zh: '“处理器理解程序。”', en: '"The processor understands the program."' },
      fix: {
        de: 'Er kennt nur den einen Befehl, der gerade dran ist. Was das Ganze soll, weiß nur der Mensch, der es geschrieben hat.',
        zh: '它只认当前这一条指令。整个程序要做什么，只有写它的人知道。',
        en: 'It knows only the one command that is due. What it is all for is known only to the person who wrote it.'
      }
    }
  ],
  life: {
    de: '**Papiercomputer.** Male neun Kästchen, nimm einen Radiergummi als Befehlszähler und spiel das Programm aus dem Labor nach. Tausche dann „addiere“ gegen „ziehe ab“.\n\n**Warmes Handy.** Beim Spielen arbeiten alle Kerne, und das Gerät wird warm. Zum Schutz senkt es dann den Takt, und das Spiel ruckelt.\n\n**Sparsam in der Tasche.** Liegt das Handy still, laufen nur die kleinen, langsamen Kerne. Für jede Nachricht wachen sie kurz auf.\n\n**Überall versteckt.** In einem neuen Auto stecken oft über 50 kleine Prozessoren: für Bremsen, Fenster, Radio und Airbag.',
    zh: '**纸上计算机。** 画九个格子，用橡皮当程序计数器，把实验里的程序演一遍。再把“加上”换成“减去”试试。\n\n**发热的手机。** 玩游戏时所有的核都在工作，设备会变热。为了保护自己，它会降低时钟频率，游戏就变卡了。\n\n**口袋里省电。** 手机静静放着时，只有小而慢的核在运行。来一条消息，它们就短暂醒来。\n\n**无处不在。** 一辆新车里常常有 50 多个小处理器：刹车、车窗、收音机和安全气囊都有。',
    en: '**Paper computer.** Draw nine boxes, take a rubber as the program counter and act out the program from the lab. Then swap "add" for "subtract".\n\n**Warm phone.** When you play games all the cores are working and the device gets warm. To protect itself it then lowers the clock, and the game stutters.\n\n**Thrifty in your pocket.** When the phone is lying still, only the small, slow cores are running. For every message they wake up briefly.\n\n**Hidden everywhere.** In a new car there are often over 50 small processors: for brakes, windows, radio and airbag.'
  },
  quiz: [
    {
      q: {
        de: 'Zelle 4 enthält 9, Zelle 5 enthält 2. Programm: lade 4, addiere 5, addiere 5, speichere 4. Was steht danach in Zelle 4?',
        zh: '4 号单元是 9，5 号是 2。程序：读入 4，加上 5，加上 5，存到 4。之后 4 号单元是多少？',
        en: 'Cell 4 holds 9, cell 5 holds 2. Program: load 4, add 5, add 5, store 4. What does cell 4 hold afterwards?'
      },
      options: [{ de: '11', zh: '11', en: '11' }, { de: '19', zh: '19', en: '19' }, { de: '13', zh: '13', en: '13' }],
      answer: 2,
      explain: {
        de: '9 + 2 + 2. Die Zahlen hinter den Befehlen sind Zellen, keine Werte.',
        zh: '9 + 2 + 2。指令后面的数字是单元编号，不是数值。',
        en: '9 + 2 + 2. The numbers after the commands are cells, not values.'
      }
    },
    {
      q: {
        de: 'Ein Befehl braucht 3 Takte. Wie lange dauern 1000 Befehle nacheinander bei 1 GHz?',
        zh: '一条指令要 3 拍。在 1 GHz 下，依次执行 1000 条要多久？',
        en: 'One command needs 3 beats. How long do 1000 commands one after the other take at 1 GHz?'
      },
      options: [
        { de: '3 Millionstel Sekunden', zh: '百万分之三秒', en: '3 millionths of a second' },
        { de: '3 Sekunden', zh: '3 秒', en: '3 seconds' },
        { de: '3 Tausendstel Sekunden', zh: '千分之三秒', en: '3 thousandths of a second' }
      ],
      answer: 0,
      explain: { de: '3000 Takte bei einer Milliarde pro Sekunde.', zh: '3000 拍，每秒十亿拍。', en: '3000 beats at a billion per second.' }
    },
    {
      q: { de: 'Was ändert ein Sprungbefehl?', zh: '跳转指令改变什么？', en: 'What does a jump command change?' },
      options: [
        { de: 'die Zahl im Akku', zh: '累加器里的数', en: 'the number in the accumulator' },
        { de: 'den Befehlszähler', zh: '程序计数器', en: 'the program counter' },
        { de: 'die Taktfrequenz', zh: '时钟频率', en: 'the clock frequency' }
      ],
      answer: 1,
      explain: { de: 'Danach wird der Befehl aus der neuen Zelle geholt.', zh: '接着就从新的单元取指令。', en: 'After that the command is fetched from the new cell.' }
    }
  ],
  ledger: [
    { v: 42, calc: () => 12 + 30, note: '' },
    { v: 2.4, calc: () => 200e6 * 4 * 3 / 1e9, note: 'billion beats' },
    { v: 0.8, calc: () => 200e6 * 4 * 3 / 3e9, note: '' },
    { v: 0.27, calc: () => 200e6 * 4 / 3e9, note: '' },
    { v: 13, calc: () => 9 + 2 + 2, note: '' },
    { v: 0.000003, calc: () => 3000 / 1e9, note: '' },
    { v: 10, calc: () => 3e8 / 3e9 * 100, note: 'cm of light per beat' }
  ]
});
