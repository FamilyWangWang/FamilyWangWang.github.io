/* IR-B02 · Wissen: Programmieren */
Lab.deep({
  id: 'IR-B02',
  lead: {
    de: 'Jedes Programm besteht aus nur drei Bausteinen: Sequenz, Schleife und Bedingung. Die Kunst ist, eine Aufgabe so genau zu beschreiben, dass auch eine Maschine sie ausführen kann, die nichts versteht.',
    zh: '所有程序都只由三块积木组成：顺序、循环和条件。难的是把任务描述得足够精确，让什么都不懂的机器也能执行。',
    en: 'Every program consists of only three building blocks: sequence, loop and condition. The art is to describe a task so precisely that even a machine that understands nothing can carry it out.'
  },
  seen: {
    de: 'Drei Programme, drei Bausteine:\n\n<table><tr><th>Baustein</th><th>geschrieben</th><th>ausgeführt</th></tr><tr><td>Sequenz: um die Kisten zur Fahne</td><td>mindestens 10 Befehle</td><td>genauso viele</td></tr><tr><td>Schleife: Treppe, 4 Mal</td><td>4 Befehle</td><td>16</td></tr><tr><td>Bedingung: am Rand entlang</td><td>1 Regel</td><td>beliebig viele, 24 pro Runde</td></tr></table>',
    zh: '三个程序，三块积木：\n\n<table><tr><th>积木</th><th>写下的</th><th>执行的</th></tr><tr><td>顺序：绕过箱子到红旗</td><td>至少 10 条命令</td><td>一样多</td></tr><tr><td>循环：楼梯，4 次</td><td>4 条命令</td><td>16</td></tr><tr><td>条件：沿着边缘走</td><td>1 条规则</td><td>任意多，每圈 24</td></tr></table>',
    en: 'Three programs, three building blocks:\n\n<table><tr><th>building block</th><th>written</th><th>carried out</th></tr><tr><td>sequence: round the crates to the flag</td><td>at least 10 commands</td><td>just as many</td></tr><tr><td>loop: staircase, 4 times</td><td>4 commands</td><td>16</td></tr><tr><td>condition: along the edge</td><td>1 rule</td><td>any number, 24 per lap</td></tr></table>'
  },
  why: {
    de: '**Warum macht der Roboter so dumme Fehler?** Er macht keine. Er tut genau, was dasteht. Sagst du einem Menschen „geh zur Tür“, weicht er dem Stuhl aus. Ein Computer läuft dagegen, wenn der Stuhl nicht im Programm vorkommt.\n\n**Warum heißt ein Programmfehler „Bug“?** Das englische Wort bedeutet Käfer. 1947 klebten Techniker eine echte Motte in ihr Logbuch, die in einem Rechner geklemmt hatte. Das Wort benutzten Ingenieure aber schon vorher für versteckte Fehler.\n\n**Wie findet man einen Fehler?** Man spielt selbst Computer. Geh das Programm Zeile für Zeile durch und schreib auf, wo der Roboter steht und wohin er schaut. An der Stelle, an der dein Zettel und die Wirklichkeit nicht mehr zusammenpassen, sitzt der Fehler.\n\n**Warum sind Schleifen so wertvoll?** Nicht nur, weil sie Schreibarbeit sparen. Willst du die Treppe mit 100 Stufen, änderst du eine einzige Zahl. Und einen Fehler musst du nur an einer Stelle ausbessern.\n\n**Was ist eine Variable?** Ein Kästchen mit einem Namen, in dem eine Zahl liegt. Eine Schleife merkt sich darin, das wievielte Mal sie läuft. „Punkte = Punkte + 1“ heißt: Nimm die Zahl heraus, zähl eins dazu, leg sie zurück.\n\n**Sind Endlosschleifen immer schlecht?** Nein. Eine Ampel, ein Thermostat und das Betriebssystem deines Handys sollen gerade nicht aufhören. Schlimm ist nur eine, die man nicht gewollt hat. Dann friert das Programm ein.\n\n**Kann ein Computer prüfen, ob ein Programm je fertig wird?** Nicht für alle Programme. Das bewies Alan Turing 1936, noch bevor es richtige Computer gab. Es ist eine der ersten Grenzen, die man für das Rechnen gefunden hat.\n\n**In welcher Sprache schreibt man?** Es gibt Hunderte, zum Beispiel Scratch zum Zusammenstecken, Python oder Java. Überall findest du [[schleife|Schleife]] und Bedingung wieder. Wer eine Sprache kann, lernt die nächste schnell.',
    zh: '**机器人为什么会犯这么傻的错误？** 它没有犯错，只是严格照做。你对人说“走到门口”，他会绕开椅子。计算机则会撞上去，如果程序里没有提到椅子。\n\n**程序错误为什么叫“bug”？** 这个英语词的意思是虫子。1947 年，技术人员把一只真的飞蛾贴进了日志，它卡在了计算机里。不过在那之前，工程师就已经用这个词指隐藏的毛病了。\n\n**怎样找出错误？** 自己来当计算机。一行一行地走程序，记下机器人在哪里、面朝哪边。当你的纸条和实际情况对不上时，错误就在那里。\n\n**循环为什么这么宝贵？** 不只是少写字。想要 100 级的楼梯，只需改一个数。发现错误，也只要在一个地方修改。\n\n**变量是什么？** 一个有名字的小盒子，里面放着一个数。循环用它记住自己是第几次。“分数 = 分数 + 1”的意思是：把数拿出来，加一，再放回去。\n\n**无限循环总是坏事吗？** 不是。红绿灯、恒温器和手机的操作系统本来就不应该停。糟糕的只是你没打算要的无限循环，那时程序就卡死了。\n\n**计算机能检查一个程序会不会结束吗？** 不能对所有程序都做到。艾伦·图灵 1936 年就证明了这一点，那时还没有真正的计算机。这是人们最早发现的计算的界限之一。\n\n**用什么语言写程序？** 有几百种，比如像拼积木的 Scratch，还有 Python 或 Java。处处都有[[schleife|循环]]和条件。会了一种，下一种就学得很快。',
    en: '**Why does the robot make such stupid mistakes?** It makes none. It does exactly what is written. If you tell a person "go to the door", they walk round the chair. A computer bumps into it if the chair does not occur in the program.\n\n**Why is a mistake in a program called a "bug"?** In 1947 technicians stuck a real moth into their logbook that had been jammed in a computer. But engineers had already used the word for hidden faults before that.\n\n**How do you find a mistake?** You play the computer yourself. Go through the program line by line and write down where the robot stands and which way it faces. At the point where your note and reality no longer match, there is the mistake.\n\n**Why are loops so valuable?** Not only because they save writing. If you want the staircase with 100 steps, you change a single number. And you have to correct a mistake in only one place.\n\n**What is a variable?** A little box with a name in which a number lies. A loop uses one to remember how many times it has run. "score = score + 1" means: take the number out, add one, put it back.\n\n**Are infinite loops always bad?** No. A traffic light, a thermostat and the operating system of your phone are precisely not supposed to stop. Only one that was not intended is bad. Then the program freezes.\n\n**Can a computer check whether a program will ever finish?** Not for all programs. Alan Turing proved this in 1936, before there were any proper computers. It is one of the first limits to be found for computing.\n\n**Which language do you write in?** There are hundreds, for example Scratch for clicking together, Python or Java. Everywhere you find the [[schleife|loop]] and the condition again. Anyone who knows one language learns the next one quickly.'
  },
  formula: {
    intro: {
      de: 'So sieht das Programm „vor, rechts, vor, links“ viermal in Python aus:',
      zh: '“前进、右转、前进、左转”重复四次，用 Python 写是这样：',
      en: 'This is what the program "forward, right, forward, left" four times looks like in Python:'
    },
    eq: {
      de: 'for i in range(4): vor(); rechts(); vor(); links()',
      zh: 'for i in range(4): vor(); rechts(); vor(); links()',
      en: 'for i in range(4): forward(); right(); forward(); left()'
    },
    read: {
      de: 'Für i von 0 bis 3 führe die vier Befehle aus.',
      zh: '让 i 从 0 到 3，每次执行这四条命令。（vor 前进，rechts 右转，links 左转）',
      en: 'For i from 0 to 3 carry out the four commands.'
    },
    symbols: [
      ['for', { de: 'Beginn der Schleife', zh: '循环开始', en: 'start of the loop' }],
      ['i', { de: 'Variable, die mitzählt', zh: '计数用的变量', en: 'variable that keeps count' }],
      ['range(4)', { de: 'die Zahlen 0, 1, 2, 3, also vier Durchgänge', zh: '数字 0、1、2、3，也就是四遍', en: 'the numbers 0, 1, 2, 3, that is four rounds' }]
    ],
    example: {
      de: 'Der Roboter soll ein Sechseck laufen. Wie weit muss er sich an jeder Ecke drehen?\n\n1. Einmal ganz herum sind es 360 Grad\n\n2. Sechs Ecken: 360 : 6 = 60 Grad\n\n3. Programm: Wiederhole 6 Mal: vor, 60 Grad rechts drehen\n\nMit 360 Wiederholungen und je 1 Grad sieht der Weg aus wie ein Kreis.',
      zh: '机器人要走一个正六边形。每个角要转多少度？\n\n1. 转一整圈是 360 度\n\n2. 六个角：360 : 6 = 60 度\n\n3. 程序：重复 6 次：前进，右转 60 度\n\n重复 360 次、每次 1 度，走出来的路看上去就像圆。',
      en: 'The robot is to walk a hexagon. How far must it turn at each corner?\n\n1. Once all the way round is 360 degrees\n\n2. Six corners: 360 : 6 = 60 degrees\n\n3. Program: repeat 6 times: forward, turn 60 degrees right\n\nWith 360 repeats of 1 degree each the path looks like a circle.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Rechts drehen heißt: ein Feld nach rechts gehen.“', zh: '“右转就是往右走一格。”', en: '"Turn right means: go one square to the right."' },
      fix: {
        de: 'Beim Drehen bleibt der Roboter stehen. Er schaut nur in eine neue Richtung.',
        zh: '转身时机器人留在原地，只是换了方向。',
        en: 'When turning the robot stays where it is. It only faces a new direction.'
      }
    },
    {
      claim: { de: '„Der Computer merkt schon, was ich meine.“', zh: '“计算机会明白我的意思。”', en: '"The computer will realise what I mean."' },
      fix: {
        de: 'Er kennt nur, was dasteht. Das gilt auch für die Reihenfolge: Erst drehen, dann gehen ist etwas anderes als umgekehrt.',
        zh: '它只认写下的内容。顺序也一样：先转再走和先走再转是两回事。',
        en: 'It knows only what is written. That goes for the order too: turning first and then walking is different from the other way round.'
      }
    },
    {
      claim: { de: '„Die Bedingung wird die ganze Zeit überwacht.“', zh: '“条件会一直被监视着。”', en: '"The condition is watched all the time."' },
      fix: {
        de: 'Sie wird nur in dem Augenblick geprüft, in dem das Programm an dieser Stelle ist. Darum steht sie meist in einer Schleife.',
        zh: '只有程序执行到那一行时才检查一次。所以条件通常放在循环里。',
        en: 'It is checked only at the moment when the program is at this place. That is why it is usually inside a loop.'
      }
    }
  ],
  life: {
    de: '**Menschlicher Roboter.** Verbinde jemandem die Augen und steuere ihn nur mit „vor“, „links“ und „rechts“ durchs Zimmer. Pass auf ihn auf!\n\n**Kochrezept.** Ein Rezept ist ein Programm: „Rühre, bis der Teig glatt ist“ ist eine Schleife mit Bedingung.\n\n**Selbst anfangen.** Auf scratch.mit.edu steckst du kostenlos Blöcke zusammen. Bau als Erstes eine Figur, die am Rand umkehrt.\n\n**Waschmaschine.** Wasser einlassen, **bis** voll. Heizen, **bis** 40 Grad. 10 Mal links und rechts drehen. Abpumpen.',
    zh: '**真人机器人。** 蒙上别人的眼睛，只用“前进”“左转”“右转”指挥他走过房间。注意安全！\n\n**菜谱。** 菜谱就是程序：“一直搅拌，直到面糊光滑”就是带条件的循环。\n\n**自己动手。** 在 scratch.mit.edu 上可以免费拼积木编程。先做一个碰到边缘就掉头的角色吧。\n\n**洗衣机。** 进水，**直到**满。加热，**直到** 40 度。左右转动 10 次。排水。',
    en: '**Human robot.** Blindfold someone and steer them through the room only with "forward", "left" and "right". Look after them!\n\n**Recipe.** A recipe is a program: "Stir until the dough is smooth" is a loop with a condition.\n\n**Start yourself.** At scratch.mit.edu you click blocks together for free. As your first project build a character that turns round at the edge.\n\n**Washing machine.** Let water in **until** full. Heat **until** 40 degrees. Turn left and right 10 times. Pump out.'
  },
  quiz: [
    {
      q: {
        de: 'Der Roboter soll ein gleichseitiges Dreieck laufen. Um wie viel Grad dreht er sich an jeder Ecke?',
        zh: '机器人要走一个等边三角形。每个角转多少度？',
        en: 'The robot is to walk an equilateral triangle. By how many degrees does it turn at each corner?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '90', zh: '90', en: '90' }, { de: '120', zh: '120', en: '120' }],
      answer: 2,
      explain: {
        de: '360 : 3 = 120. Der Winkel im Dreieck ist 60, aber gedreht wird außen herum.',
        zh: '360 : 3 = 120。三角形内角是 60 度，但机器人是绕着外面转。',
        en: '360 : 3 = 120. The angle inside the triangle is 60, but the turning goes round the outside.'
      }
    },
    {
      q: {
        de: '„x = 3. Wiederhole 4 Mal: x = x + 2.“ Welchen Wert hat x am Ende?',
        zh: '“x = 3。重复 4 次：x = x + 2。”最后 x 等于多少？',
        en: '"x = 3. Repeat 4 times: x = x + 2." What is the value of x at the end?'
      },
      options: [{ de: '11', zh: '11', en: '11' }, { de: '9', zh: '9', en: '9' }, { de: '20', zh: '20', en: '20' }],
      answer: 0,
      explain: { de: '3, 5, 7, 9, 11', zh: '3、5、7、9、11', en: '3, 5, 7, 9, 11' }
    },
    {
      q: {
        de: 'Eine Heizung soll einschalten, wenn es unter 19 Grad ist, und das den ganzen Tag. Was braucht das Programm?',
        zh: '暖气要在低于 19 度时打开，而且全天如此。程序需要什么？',
        en: 'A heater is to switch on when it is below 19 degrees, and do so all day. What does the program need?'
      },
      options: [
        { de: 'nur eine Bedingung', zh: '只要一个条件', en: 'only a condition' },
        { de: 'eine Schleife, in der eine Bedingung steht', zh: '一个里面有条件的循环', en: 'a loop with a condition inside' },
        { de: 'nur eine Sequenz', zh: '只要顺序', en: 'only a sequence' }
      ],
      answer: 1,
      explain: { de: 'Ohne Schleife würde nur ein einziges Mal nachgesehen.', zh: '没有循环，就只会检查一次。', en: 'Without a loop it would check only a single time.' }
    }
  ],
  ledger: [
    { v: 60, calc: () => 360 / 6, note: '' },
    { v: 120, calc: () => 360 / 3, note: '' },
    { v: 11, calc: () => 3 + 4 * 2, note: '' },
    { v: 16, calc: () => 4 * 4, note: '' }
  ]
});
