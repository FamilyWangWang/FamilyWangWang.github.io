/* IN-D01 · Die Turingmaschine: der einfachste Computer / 图灵机：最简单的计算机 / The Turing machine: the simplest computer */
Lab.lesson({
  id: 'IN-D01',
  requires: [{ src: 'sims/turing3d.js', module: true }],
  sim: () => Sims.turing3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'plus', w: '1011', n: 0, reset: true, locked: ['w', 'n1', 'n0'] },
      text: {
        de: '1936 fragte sich Alan Turing: Was heißt es überhaupt, zu **rechnen**? Er dachte sich eine Maschine aus, die fast nichts kann. Sie steht auf einem endlosen Band und liest **ein** Feld. Dann schreibt sie ein Zeichen, rückt ein Feld weiter und merkt sich einen **Zustand**.\n\nWas sie tut, steht in einer kleinen Tabelle. Diese hier addiert 1 zu einer [[binaer|Binärzahl]]. Sie beginnt ganz rechts.',
        zh: '1936 年，艾伦·图灵自问：**计算**到底是什么意思？他设想了一台几乎什么都不会的机器。它站在一条无限长的带子上，只读**一个**格子，然后写一个符号，移动一格，并记住一个**状态**。\n\n它该做什么，全写在一张小表里。这一台给[[binaer|二进制数]]加 1，从最右边开始。',
        en: 'In 1936 Alan Turing asked himself: what does it actually mean to **calculate**? He thought up a machine that can do almost nothing. It stands on an endless tape and reads **one** square. Then it writes a symbol, moves one square and remembers a **state**.\n\nWhat it does is written in a small table. This one adds 1 to a [[binaer|binary number]]. It starts at the far right.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'plus', w: '1011', n: 0, reset: true, locked: ['w'] },
      text: { de: 'Lass die Maschine Schritt für Schritt laufen, bis sie anhält.', zh: '让机器一步一步运行，直到停机。', en: 'Let the machine run step by step until it halts.' },
      goal: s => s.seen.includes('p:1011'),
      done: {
        de: 'Aus 1011 (11) wurde 1100 (12), in drei Schritten. Die Maschine weiß nichts von Zahlen. Sie macht nur aus jeder 1 eine 0 und geht nach links, bis sie eine 0 findet. Das ist genau der **Übertrag**, den du vom schriftlichen Addieren kennst.',
        zh: '1011（11）变成了 1100（12），用了三步。机器并不知道什么是数，它只是把每个 1 变成 0，向左走，直到遇见 0。这正是你在竖式加法里学过的**进位**。',
        en: '1011 (11) became 1100 (12), in three steps. The machine knows nothing about numbers. It just turns every 1 into a 0 and goes left until it finds a 0. This is exactly the **carry** you know from written addition.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plus', w: '1111', n: 0, hide: true, reset: true, locked: ['w', 'n1', 'n0'] },
      text: {
        de: 'Jetzt steht 1111 (15) auf dem Band. Links davon ist alles leer. Was steht am Ende da?',
        zh: '现在带子上是 1111（15），左边全是空格。最后会是什么？',
        en: 'Now 1111 (15) is on the tape. Everything to the left of it is blank. What will be there in the end?'
      },
      options: [{ de: '0000', zh: '0000', en: '0000' }, { de: '10000', zh: '10000', en: '10000' }, { de: '11111', zh: '11111', en: '11111' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bau', a: '0', b: '1', r: 'L', q: 0, reset: true },
      text: {
        de: 'Jetzt programmierst du. Auf dem Band steht **0110**, die Maschine beginnt links. Sie soll jede Ziffer umdrehen, sodass **1001** herauskommt. Stelle die Regeln ein und lass sie bis zum Halt laufen.',
        zh: '现在由你编程。带子上是 **0110**，机器从左端开始。让它把每个数字翻转，得到 **1001**。设好规则，运行到停机。',
        en: 'Now you do the programming. The tape reads **0110**, the machine starts at the left. It is to flip every digit so that **1001** comes out. Set the rules and let it run until it halts.'
      },
      goal: s => s.seen.includes('gut'),
      done: {
        de: 'Drei Einstellungen genügen: 0 wird 1, 1 wird 0, immer nach rechts. Jedes Programm der Welt lässt sich in solche Regeln zerlegen, auch ein Spiel oder ein Browser. Es würde nur unvorstellbar lange dauern.',
        zh: '三个设定就够了：0 变 1，1 变 0，一直向右。世界上任何程序都能拆成这样的规则，连游戏和浏览器也不例外，只是会慢得难以想象。',
        en: 'Three settings are enough: 0 becomes 1, 1 becomes 0, always to the right. Every program in the world can be broken down into such rules, even a game or a browser. It would just take unimaginably long.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lauf', m: 'ewig', n: 0, hide: true, reset: true, locked: ['m', 'n'] },
      text: {
        de: 'Eine unbekannte Maschine läuft auf leerem Band los (überall 0). Nach **100 Schritten** hat sie noch nicht angehalten. Was folgt daraus?',
        zh: '一台未知的机器在空带子（全是 0）上开始运行。**100 步**之后还没有停。由此能得出什么？',
        en: 'An unknown machine starts on an empty tape (0 everywhere). After **100 steps** it has not halted yet. What follows from this?'
      },
      options: [
        { de: 'Sie hält nie an.', zh: '它永远不会停。', en: 'It never halts.' },
        { de: 'Sie hält bald an.', zh: '它很快就会停。', en: 'It will halt soon.' },
        { de: 'Beides ist noch möglich.', zh: '两种情况都有可能。', en: 'Both are still possible.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lauf', m: '2', n: 0, reset: true },
      text: {
        de: 'Vergleiche die Maschine mit **4 Zuständen** und die **Maschine X**, beide auf leerem Band. Sieh bei 100 Schritten nach und dann bei 120.',
        zh: '比较 **4 个状态**的机器和**机器 X**，都从空带子开始。先看 100 步时，再看 120 步时。',
        en: 'Compare the machine with **4 states** and **machine X**, both on an empty tape. Look at 100 steps and then at 120.'
      },
      goal: s => s.seen.includes('h:4') && s.seen.includes('l:ewig'),
      done: {
        de: 'Bei 100 liefen beide noch. Die eine hält nach **107** Schritten, die andere läuft ewig hin und her und wird an jedem Rand ein Feld länger. Turing bewies: Kein Programm kann für **jede** Maschine vorhersagen, ob sie anhält. Das ist das **Halteproblem**, eine Grenze für alle Computer.',
        zh: '100 步时两台都还在运行。一台在第 **107** 步停下，另一台则永远来回走，每到一头就多一格。图灵证明了：没有任何程序能对**每一台**机器都预言它会不会停。这就是**停机问题**，是所有计算机的极限。',
        en: 'At 100 both were still running. One halts after **107** steps, the other goes back and forth for ever and gets one square longer at each end. Turing proved: no program can predict for **every** machine whether it halts. This is the **halting problem**, a limit for all computers.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Schritte braucht die +1-Maschine für 10111?', zh: '+1 机器处理 10111 需要几步？', en: 'How many steps does the +1 machine need for 10111?' },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '1', zh: '1', en: '1' }],
          answer: 0,
          explain: {
            de: 'Drei Einsen werden zu Nullen, dann wird die erste 0 zur 1: 3 + 1 = 4. Ergebnis 11000.',
            zh: '三个 1 变成 0，然后第一个 0 变成 1：3 + 1 = 4。结果是 11000。',
            en: 'Three ones become zeros, then the first 0 becomes 1: 3 + 1 = 4. The result is 11000.'
          }
        },
        {
          q: {
            de: 'Was kann ein moderner Computer grundsätzlich berechnen, was eine Turingmaschine mit genug Band und Zeit nicht kann?',
            zh: '有什么是现代计算机原则上能算，而带子和时间都足够的图灵机不能算的？',
            en: 'What can a modern computer in principle calculate that a Turing machine with enough tape and time cannot?'
          },
          options: [{ de: 'Kommazahlen', zh: '小数', en: 'decimal numbers' }, { de: '3D-Grafik', zh: '三维图形', en: '3D graphics' }, { de: 'nichts', zh: '没有', en: 'nothing' }],
          answer: 2,
          explain: { de: 'Er ist nur viel schneller und bequemer.', zh: '它只是快得多、方便得多。', en: 'It is just much faster and more convenient.' }
        },
        {
          q: { de: 'Was sagt das Halteproblem?', zh: '停机问题说的是什么？', en: 'What does the halting problem say?' },
          options: [
            { de: 'Jedes Programm hält irgendwann an.', zh: '每个程序总会停。', en: 'Every program halts at some time.' },
            {
              de: 'Kein Verfahren entscheidet für alle Programme, ob sie anhalten.',
              zh: '没有一种方法能对所有程序判定它们会不会停。',
              en: 'No procedure decides for all programs whether they halt.'
            },
            { de: 'Man kann bei keinem Programm wissen, ob es anhält.', zh: '对任何程序都无法知道它会不会停。', en: 'For no program can one know whether it halts.' }
          ],
          answer: 1,
          explain: {
            de: 'Bei vielen einzelnen Programmen kann man es durchaus beweisen, nur nicht mit einem Verfahren für alle.',
            zh: '对许多具体程序完全可以证明，只是没有一种通用的方法。',
            en: 'For many single programs it can well be proved, just not with one procedure for all.'
          }
        }
      ]
    }
  ]
});
