/* IN-D01 · Wissen: Turingmaschine */
Lab.deep({
  id: 'IN-D01',
  lead: {
    de: 'Eine [[turingmaschine|Turingmaschine]] besteht aus einem endlosen Band, einem Lesekopf und einer kleinen Tabelle mit Regeln. Trotzdem kann sie alles berechnen, was irgendein Computer berechnen kann. Alan Turing zeigte mit ihr auch eine Grenze: Kein Programm kann für alle Programme entscheiden, ob sie anhalten.',
    zh: '[[turingmaschine]]由一条无限长的带子、一个读写头和一张小规则表组成。尽管如此，任何计算机能算的，它都能算。艾伦·图灵还用它证明了一个极限：没有一个程序能对所有程序判定它们是否会停。',
    en: 'A [[turingmaschine|Turing machine]] consists of an endless tape, a reading head and a small table of rules. Yet it can calculate everything that any computer can calculate. With it Alan Turing also showed a limit: no program can decide for all programs whether they halt.'
  },
  seen: {
    de: 'Die +1-Maschine auf 1011, Schritt für Schritt (gelesen wird das fett gedruckte Feld):\n\n<table><tr><th>Schritt</th><th>Band</th><th>liest</th><th>schreibt</th></tr><tr><td>1</td><td>101<b>1</b></td><td>1</td><td>0</td></tr><tr><td>2</td><td>10<b>1</b>0</td><td>1</td><td>0</td></tr><tr><td>3</td><td>1<b>0</b>00</td><td>0</td><td>1</td></tr><tr><td>Halt</td><td>1100</td><td></td><td></td></tr></table>\n\nMaschinen auf leerem Band:\n\n<table><tr><th>Zustände</th><th>Regeln</th><th>Schritte bis zum Halt</th><th>Einsen am Ende</th></tr><tr><td>2</td><td>4</td><td>6</td><td>4</td></tr><tr><td>3</td><td>6</td><td>14</td><td>6</td></tr><tr><td>4</td><td>8</td><td>107</td><td>13</td></tr></table>',
    zh: '+1 机器处理 1011 的每一步（粗体是正在读的格子）：\n\n<table><tr><th>步</th><th>带子</th><th>读</th><th>写</th></tr><tr><td>1</td><td>101<b>1</b></td><td>1</td><td>0</td></tr><tr><td>2</td><td>10<b>1</b>0</td><td>1</td><td>0</td></tr><tr><td>3</td><td>1<b>0</b>00</td><td>0</td><td>1</td></tr><tr><td>停机</td><td>1100</td><td></td><td></td></tr></table>\n\n从空带子开始的机器：\n\n<table><tr><th>状态数</th><th>规则数</th><th>停机前的步数</th><th>最后有几个 1</th></tr><tr><td>2</td><td>4</td><td>6</td><td>4</td></tr><tr><td>3</td><td>6</td><td>14</td><td>6</td></tr><tr><td>4</td><td>8</td><td>107</td><td>13</td></tr></table>',
    en: 'The +1 machine on 1011, step by step (the square in bold is being read):\n\n<table><tr><th>step</th><th>tape</th><th>reads</th><th>writes</th></tr><tr><td>1</td><td>101<b>1</b></td><td>1</td><td>0</td></tr><tr><td>2</td><td>10<b>1</b>0</td><td>1</td><td>0</td></tr><tr><td>3</td><td>1<b>0</b>00</td><td>0</td><td>1</td></tr><tr><td>halt</td><td>1100</td><td></td><td></td></tr></table>\n\nMachines on an empty tape:\n\n<table><tr><th>states</th><th>rules</th><th>steps until the halt</th><th>ones at the end</th></tr><tr><td>2</td><td>4</td><td>6</td><td>4</td></tr><tr><td>3</td><td>6</td><td>14</td><td>6</td></tr><tr><td>4</td><td>8</td><td>107</td><td>13</td></tr></table>'
  },
  why: {
    de: '**Warum dachte sich Turing so etwas Einfaches aus?** Er wollte beweisen, dass es Aufgaben gibt, die **kein** Rechenverfahren löst. Dafür musste er sagen, was ein Verfahren überhaupt ist. Also beobachtete er in Gedanken einen Menschen beim Rechnen auf Kästchenpapier: Er sieht auf ein Zeichen, merkt sich etwas, schreibt, geht weiter. Mehr steckt nicht dahinter. Echte Computer gab es 1936 noch nicht.\n\n**Warum genügt das für alles?** Text, Bilder und Programme lassen sich als Folge von Zeichen schreiben. Rechenschritte sind Umformungen solcher Folgen. Bis heute hat niemand ein Rechenverfahren gefunden, das eine Turingmaschine nicht nachmachen könnte. Diese Überzeugung heißt **Church-Turing-These**. Beweisen kann man sie nicht, denn „jedes denkbare Verfahren“ ist kein mathematischer Begriff.\n\n**Was ist eine universelle Maschine?** Turing baute eine Maschine, die von ihrem Band zuerst die **Tabelle** einer anderen Maschine liest und diese dann nachspielt. Damit war die Idee des Programms geboren: ein Gerät, viele Aufgaben. Dein Handy ist so eine universelle Maschine, nur mit begrenztem Speicher.\n\n**Warum ist das Halteproblem unlösbar?** Angenommen, es gäbe ein Programm H, das immer richtig antwortet, ob ein Programm anhält. Dann baue ich ein Programm Z: Es fragt H nach sich selbst. Sagt H „hält an“, läuft Z absichtlich ewig. Sagt H „läuft ewig“, hält Z sofort an. In beiden Fällen hat H sich geirrt. Also kann es H nicht geben.\n\n**Was sind fleißige Biber?** So nennt man die Maschinen, die möglichst viele Einsen schreiben und dann doch anhalten. Mit fünf Zuständen läuft der Rekordhalter 47 176 870 Schritte. Dass es nicht mehr sein können, wurde erst 2024 bewiesen, von einer Gruppe, die sich im Internet gefunden hatte. Bei sechs Zuständen ist die Zahl so groß, dass man sie nicht mehr ausschreiben kann.\n\n**Wie schnell wäre so eine Maschine?** Sehr langsam. Um zwei Zahlen zu vergleichen, muss der Kopf ständig hin und her laufen. Für die Frage, **ob** etwas berechenbar ist, spielt das keine Rolle. Für die Frage, wie lange es dauert, erstaunlich wenig: Aus n Schritten eines gewöhnlichen Computers werden auf dem Band höchstens etwa so viele wie eine feste Potenz von n. Darum benutzt man die Turingmaschine bis heute, um Aufgaben in leichte und schwere einzuteilen.\n\n**Was hat das mit Zuständen zu tun, die du schon kennst?** Ein Fahrkartenautomat oder eine Ampel hat auch Zustände und Regeln, aber kein Band. Er kann sich nur merken, in welchem Zustand er gerade ist. Darum scheitert er schon an einer einfachen Frage: Kommen in einer beliebig langen Folge gleich viele Nullen wie Einsen vor? Dafür müsste er unbegrenzt weit zählen, und seine Zustände gehen ihm aus. Das Band macht den Unterschied, denn darauf darf die Maschine Notizen machen, so viele sie will. Jeder echte Computer liegt dazwischen: Sein Speicher ist riesig, aber endlich. Beim Programmieren tut man so, als wäre er unendlich, und meistens geht das gut.',
    zh: '**图灵为什么要设想这么简单的东西？** 他想证明有些问题**任何**计算方法都解决不了。为此他得先说清楚什么叫“方法”。于是他在脑中观察一个人在方格纸上计算：看一个符号，记住点什么，写下来，再往前走。仅此而已。1936 年还没有真正的计算机。\n\n**为什么这就够做一切？** 文字、图像和程序都能写成一串符号，计算步骤就是对这串符号的改写。至今没有人找到图灵机模仿不了的计算方法。这个信念叫**丘奇–图灵论题**。它无法证明，因为“一切可以想到的方法”不是数学概念。\n\n**什么是通用机器？** 图灵造出一台机器，它先从带子上读入另一台机器的**规则表**，再模仿它运行。程序的概念由此诞生：一台设备，多种任务。你的手机就是这样的通用机器，只是存储有限。\n\n**停机问题为什么无解？** 假设有一个程序 H，总能正确回答某个程序会不会停。那我就造一个程序 Z：它向 H 询问自己。H 说“会停”，Z 就故意永远运行；H 说“永远运行”，Z 就立刻停下。两种情况下 H 都错了。所以 H 不可能存在。\n\n**什么是忙碌的海狸？** 指写下尽可能多的 1、最后还能停下来的机器。五个状态的纪录保持者运行 47 176 870 步。直到 2024 年，才由一群在网上结识的人证明这已是极限。六个状态时，这个数大得根本写不出来。\n\n**这样的机器有多快？** 非常慢。光是比较两个数，读写头就得不停地来回跑。对于**能不能**算这个问题，这无关紧要。对于要算多久，影响也出奇地小：普通计算机的 n 步，在带子上最多变成 n 的某个固定次幂那么多。所以人们至今仍用图灵机把问题分成容易的和困难的。\n\n**这和你已经认识的“状态”有什么关系？** 售票机和红绿灯也有状态和规则，但没有带子，只能记住自己正处于哪个状态。所以一个简单的问题就能难倒它们：在任意长的一串数字里，0 和 1 是否一样多？为此得能无限地数下去，而它们的状态会用完。区别就在带子上，机器可以在上面随便做笔记。真正的计算机介于两者之间：存储巨大，但有限。编程时我们假装它是无限的，多数情况下也行得通。',
    en: '**Why did Turing think up something so simple?** He wanted to prove that there are tasks that **no** method of calculation can solve. For this he had to say what a method is in the first place. So in his mind he watched a person calculating on squared paper: they look at a symbol, remember something, write, move on. There is nothing more to it. Real computers did not exist yet in 1936.\n\n**Why is this enough for everything?** Text, pictures and programs can be written as a sequence of symbols. Steps of calculation are transformations of such sequences. To this day nobody has found a method of calculation that a Turing machine could not imitate. This conviction is called the **Church–Turing thesis**. It cannot be proved, because “every conceivable method” is not a mathematical term.\n\n**What is a universal machine?** Turing built a machine that first reads from its tape the **table** of another machine and then acts it out. This was the birth of the idea of a program: one device, many tasks. Your phone is such a universal machine, only with limited memory.\n\n**Why can the halting problem not be solved?** Suppose there were a program H that always answers correctly whether a program halts. Then I build a program Z: it asks H about itself. If H says “halts”, Z runs for ever on purpose. If H says “runs for ever”, Z halts at once. In both cases H was wrong. So H cannot exist.\n\n**What are busy beavers?** This is the name for machines that write as many ones as possible and then halt after all. With five states the record holder runs for 47,176,870 steps. That it cannot be more was proved only in 2024, by a group who had found each other on the internet. With six states the number is so large that it can no longer be written out.\n\n**How fast would such a machine be?** Very slow. Just to compare two numbers the head has to run back and forth all the time. For the question **whether** something can be calculated this does not matter. For the question of how long it takes it matters surprisingly little: n steps of an ordinary computer become on the tape at most about as many as a fixed power of n. That is why the Turing machine is still used today to divide tasks into easy and hard ones.\n\n**What does this have to do with states you already know?** A ticket machine or a traffic light has states and rules too, but no tape. It can only remember which state it is in at the moment. That is why it fails at a simple question: are there as many zeros as ones in a sequence of any length? For this it would have to count without limit, and it runs out of states. The tape makes the difference, because on it the machine may take as many notes as it likes. Every real computer lies in between: its memory is huge but finite. In programming one pretends that it is infinite, and mostly this works out well.'
  },
  formula: {
    intro: { de: 'Wie viele verschiedene Maschinen gibt es?', zh: '一共有多少种不同的机器？', en: 'How many different machines are there?' },
    eq: { de: 'N = (4 · (n + 1))²ⁿ', zh: 'N = (4 · (n + 1))²ⁿ', en: 'N = (4 · (n + 1))²ⁿ' },
    read: {
      de: 'Die Zahl der Maschinen ist vier mal Zustände plus eins, hoch zwei mal Zustände.',
      zh: '机器的数目等于 4 乘以（状态数加 1）的 2n 次方。',
      en: 'The number of machines is four times (states plus one), to the power of two times the states.'
    },
    symbols: [
      ['n', { de: 'Zahl der Zustände, ohne Halt', zh: '状态数，不含停机', en: 'number of states without halt' }],
      ['2n', { de: 'Zahl der Regeln: je Zustand eine für 0 und eine für 1', zh: '规则数：每个状态对 0 和 1 各一条', en: 'number of rules: for each state one for 0 and one for 1' }],
      [
        '4 · (n + 1)',
        {
          de: 'Möglichkeiten je Regel: 2 Zeichen, 2 Richtungen, n + 1 nächste Zustände',
          zh: '每条规则的可能：2 种符号、2 个方向、n + 1 个下一状态',
          en: 'possibilities per rule: 2 symbols, 2 directions, n + 1 next states'
        }
      ]
    ],
    example: {
      de: 'Zwei Zustände, also 4 Regeln:\n\n1. Möglichkeiten je Regel: 4 · (2 + 1) = 12\n\n2. Maschinen: 12⁴ = 20 736\n\nBei drei Zuständen sind es 16⁶ = 16 777 216, bei vier schon 20⁸ = 25 600 000 000. Alle auszuprobieren hilft nicht weiter, denn bei manchen weiß man nicht, ob sie je anhalten.',
      zh: '两个状态，即 4 条规则：\n\n1. 每条规则的可能：4 · (2 + 1) = 12\n\n2. 机器数：12⁴ = 20 736\n\n三个状态时是 16⁶ = 16 777 216，四个状态时已有 20⁸ = 25 600 000 000。全部试一遍也无济于事，因为有些机器你不知道它究竟会不会停。',
      en: 'Two states, that is 4 rules:\n\n1. Possibilities per rule: 4 · (2 + 1) = 12\n\n2. Machines: 12⁴ = 20,736\n\nWith three states there are 16⁶ = 16,777,216, with four already 20⁸ = 25,600,000,000. Trying them all does not help, because for some of them one does not know whether they ever halt.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Turingmaschine ist ein altes Gerät im Museum.“', zh: '“图灵机是博物馆里的老设备。”', en: '"The Turing machine is an old device in a museum."' },
      fix: {
        de: 'Sie ist ein Gedankenmodell. Turings Maschine gegen den Enigma-Code war etwas anderes, sie hieß Bombe.',
        zh: '它是一个思想模型。图灵用来破解恩尼格玛密码的机器是另一回事，叫“炸弹机”。',
        en: 'It is a model in thought. Turing’s machine against the Enigma code was something else, it was called the Bombe.'
      }
    },
    {
      claim: {
        de: '„Mit einem schnelleren Computer löst man auch das Halteproblem.“',
        zh: '“换更快的计算机就能解决停机问题。”',
        en: '"With a faster computer the halting problem can be solved."'
      },
      fix: {
        de: 'Es ist keine Frage der Zeit. Der Widerspruch gilt für jede Rechengeschwindigkeit, auch für Quantencomputer.',
        zh: '这不是时间的问题。这个矛盾对任何速度都成立，量子计算机也一样。',
        en: 'It is not a question of time. The contradiction holds for every speed, for quantum computers too.'
      }
    },
    {
      claim: { de: '„Man kann bei keinem Programm sagen, ob es anhält.“', zh: '“对任何程序都说不准会不会停。”', en: '"For no program can one say whether it halts."' },
      fix: {
        de: 'Doch, bei sehr vielen. Es gibt nur kein Verfahren, das bei **allen** funktioniert.',
        zh: '很多程序都能说准。只是没有一种方法对**所有**程序都管用。',
        en: 'One can, for very many. There is just no procedure that works for **all** of them.'
      }
    },
    {
      claim: { de: '„Die Maschine versteht, was sie rechnet.“', zh: '“机器懂得自己在算什么。”', en: '"The machine understands what it calculates."' },
      fix: {
        de: 'Sie folgt nur der Tabelle. Dass 1100 „zwölf“ bedeutet, legen wir fest.',
        zh: '它只是照表执行。1100 表示“十二”，是我们规定的。',
        en: 'It only follows the table. That 1100 means “twelve” is something we decide.'
      }
    }
  ],
  life: {
    de: '**Virenscanner**: Kein Programm kann alle Schadprogramme sicher erkennen. Das folgt aus dem Halteproblem. Scanner suchen darum nach bekannten Mustern und verdächtigem Verhalten.\n\n**„Programm reagiert nicht“**: Das Betriebssystem weiß nicht, ob ein Programm hängt oder nur lange rechnet. Es wartet eine Weile und fragt dann dich.\n\n**Minecraft und Excel**: In beiden lässt sich eine Turingmaschine nachbauen. Grundsätzlich kann man damit also alles berechnen.\n\n**Der Turing-Preis**: Er gilt als Nobelpreis der Informatik. Turing selbst wurde wegen seiner Homosexualität verurteilt und starb 1954 mit 41 Jahren. 2013 wurde er begnadigt.',
    zh: '**杀毒软件**：没有任何程序能可靠地识别所有恶意软件，这是停机问题的推论。所以它们只能查找已知特征和可疑行为。\n\n**“程序未响应”**：操作系统不知道程序是卡死了还是只是算得久，它等一会儿，然后问你。\n\n**我的世界和 Excel**：两者里都能搭出图灵机，所以原则上可以用它们计算一切。\n\n**图灵奖**：被称为计算机界的诺贝尔奖。图灵本人因同性恋被判罪，1954 年去世，年仅 41 岁，2013 年获得赦免。',
    en: '**Virus scanners**: no program can recognise all malware for certain. This follows from the halting problem. So scanners look for known patterns and suspicious behaviour.\n\n**“Program not responding”**: the operating system does not know whether a program is stuck or just calculating for long. It waits a while and then asks you.\n\n**Minecraft and Excel**: in both a Turing machine can be rebuilt. So in principle everything can be calculated with them.\n\n**The Turing Award**: it is regarded as the Nobel Prize of computing. Turing himself was convicted because of his homosexuality and died in 1954 aged 41. In 2013 he was pardoned.'
  },
  quiz: [
    {
      q: { de: 'Was macht die +1-Maschine aus 1001?', zh: '+1 机器把 1001 变成什么？', en: 'What does the +1 machine turn 1001 into?' },
      options: [{ de: '1002', zh: '1002', en: '1002' }, { de: '1010', zh: '1010', en: '1010' }, { de: '1101', zh: '1101', en: '1101' }],
      answer: 1,
      explain: {
        de: 'Die letzte 1 wird 0, die 0 davor wird 1. Aus 9 wird 10.',
        zh: '最后的 1 变成 0，前面的 0 变成 1。9 变成 10。',
        en: 'The last 1 becomes 0, the 0 before it becomes 1. 9 becomes 10.'
      }
    },
    {
      q: {
        de: 'Eine Maschine mit fünf Zuständen liest nur 0 und 1. Wie viele Regeln hat ihre Tabelle?',
        zh: '一台机器有五个状态，只读 0 和 1。它的表里有几条规则？',
        en: 'A machine with five states reads only 0 and 1. How many rules does its table have?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '7', zh: '7', en: '7' }, { de: '10', zh: '10', en: '10' }],
      answer: 2,
      explain: {
        de: 'Für jeden Zustand eine Regel bei 0 und eine bei 1: 5 · 2 = 10.',
        zh: '每个状态读到 0 和 1 各一条：5 · 2 = 10。',
        en: 'For every state one rule for 0 and one for 1: 5 · 2 = 10.'
      }
    },
    {
      q: {
        de: 'Jemand verkauft ein Programm, das „bei jedem Programm immer richtig vorhersagt, ob es abstürzt oder endlos läuft“. Was ist davon zu halten?',
        zh: '有人卖一个程序，说它“对任何程序都能正确预言会不会崩溃或无限运行”。该怎么看？',
        en: 'Somebody sells a program that “always correctly predicts for every program whether it crashes or runs endlessly”. What do you make of it?'
      },
      options: [
        { de: 'Das Versprechen kann nicht stimmen.', zh: '这个承诺不可能是真的。', en: 'The promise cannot be true.' },
        { de: 'Es braucht nur genug Speicher.', zh: '只要内存足够就行。', en: 'It just needs enough memory.' },
        { de: 'Auf Quantencomputern ginge es.', zh: '在量子计算机上就可以。', en: 'It would work on quantum computers.' }
      ],
      answer: 0,
      explain: {
        de: 'Es müsste das Halteproblem lösen, und das ist bewiesenermaßen unmöglich.',
        zh: '那就得解决停机问题，而这已被证明不可能。',
        en: 'It would have to solve the halting problem, and this is proved to be impossible.'
      }
    }
  ],
  ledger: [
    { v: 12, calc: () => 4 * (2 + 1), note: undefined },
    { v: 20736, calc: () => 12 ** 4, note: undefined },
    { v: 16777216, calc: () => 16 ** 6, note: undefined },
    { v: 25600000000, calc: () => 20 ** 8, note: undefined },
    { v: 10, calc: () => 5 * 2, note: undefined },
    { v: 41, calc: () => 1954 - 1912 - 1, note: undefined }
  ]
});
