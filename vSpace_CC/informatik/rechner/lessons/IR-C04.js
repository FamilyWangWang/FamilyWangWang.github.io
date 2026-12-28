/* IR-C04 · Der Prozessor: holen, entschlüsseln, ausführen / 处理器：取指令、译码、执行 / The processor: fetch, decode, execute */
Lab.lesson({
  id: 'IR-C04',
  requires: [{ src: 'sims/prozessor3d.js', module: true }],
  sim: () => Sims.prozessor3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'addiere', n: 0, locked: ['n'] },
      text: {
        de: 'Rechts liegt der **Speicher** mit nummerierten Zellen. In den Zellen 0 bis 3 steht das Programm, in 6 und 7 stehen die Zahlen 12 und 30.\n\nLinks ist der **Prozessor**. Er hat nur drei kleine Merkzettel: Der **Befehlszähler** sagt, welche Zelle als nächste dran ist. Daneben gibt es Platz für **einen Befehl** und im **Akku** für **eine Zahl**.',
        zh: '右边是**存储器**，单元都有编号。0 到 3 号单元里是程序，6 号和 7 号里是数字 12 和 30。\n\n左边是**处理器**。它只有三张小便条：**程序计数器**说明接下来轮到哪个单元；另外有地方放**一条指令**；**累加器**里放**一个数**。',
        en: 'On the right is the **memory** with numbered cells. Cells 0 to 3 hold the program, 6 and 7 hold the numbers 12 and 30.\n\nOn the left is the **processor**. It has only three little notes: the **program counter** says which cell comes next. Besides that there is room for **one command** and, in the **accumulator**, for **one number**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'addiere', n: 0, reset: true },
      text: {
        de: 'Führe den ersten Befehl aus: Geh Takt für Takt bis **3** und lies jedes Mal mit.',
        zh: '执行第一条指令：一拍一拍走到 **3**，每次都读一读说明。',
        en: 'Carry out the first command: go beat by beat to **3** and read along each time.'
      },
      goal: s => ['1', '2', '3'].every(n => s.seen.includes('addiere:' + n)),
      done: {
        de: 'Drei Schritte für einen Befehl. **Holen:** „lade 6“ kommt aus Zelle 0, der Zähler rückt auf 1. **Entschlüsseln:** Was ist zu tun? **Ausführen:** Die 12 aus Zelle 6 wandert in den Akku.',
        zh: '一条指令三步。**取指令**：“读入 6”从 0 号单元取来，计数器走到 1。**译码**：要做什么？**执行**：把 6 号单元里的 12 送进累加器。',
        en: 'Three steps for one command. **Fetch:** "load 6" comes from cell 0, the counter moves on to 1. **Decode:** what is to be done? **Execute:** the 12 from cell 6 travels into the accumulator.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'addiere', n: 3, hide: true, locked: ['n'] },
      text: {
        de: 'Im Akku steht 12. Der nächste Befehl heißt „**addiere 7**“, und in Zelle 7 steht die 30. Wo findet man das Ergebnis 42, gleich nachdem dieser Befehl ausgeführt wurde?',
        zh: '累加器里是 12。下一条指令是“**加上 7**”，7 号单元里是 30。这条指令刚执行完时，结果 42 在哪里？',
        en: 'The accumulator holds 12. The next command is "**add 7**", and cell 7 holds 30. Where do you find the result 42 right after this command has been carried out?'
      },
      options: [
        { de: 'in Zelle 7', zh: '在 7 号单元', en: 'in cell 7' },
        { de: 'in Zelle 8', zh: '在 8 号单元', en: 'in cell 8' },
        { de: 'nur im Akku', zh: '只在累加器里', en: 'only in the accumulator' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'addiere', n: 3, reset: true },
      text: {
        de: 'Geh weiter bis **Takt 12**. Wann kommt die 42 im Speicher an?',
        zh: '继续走到第 **12 拍**。42 什么时候进入存储器？',
        en: 'Go on to **beat 12**. When does the 42 arrive in the memory?'
      },
      goal: s => s.seen.includes('addiere:6') && s.seen.includes('addiere:12'),
      done: {
        de: 'Nach Takt 6 steht die 42 im Akku, Zelle 8 ist noch 0. Erst „speichere 8“ bringt sie in Takt 9 in den Speicher. Dann kommt „halt“. Für eine Addition also **4 Befehle und 12 Takte**.',
        zh: '第 6 拍后，42 在累加器里，8 号单元仍是 0。到第 9 拍，“存到 8”才把它送进存储器。然后是“停止”。所以做一次加法用了 **4 条指令、12 拍**。',
        en: 'After beat 6 the 42 is in the accumulator, cell 8 is still 0. Only "store 8" brings it into the memory in beat 9. Then comes "stop". So for one addition **4 commands and 12 beats**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'sprung', n: 0, m: 0, hide: true, locked: ['m'] },
      text: {
        de: 'Neues Programm: „lade 6, addiere 7, speichere 6, **springe zu 0**“. In Zelle 6 steht anfangs 0, in Zelle 7 steht 5. Springen heißt: Der Befehlszähler wird auf 0 gesetzt. Was passiert mit Zelle 6?',
        zh: '新程序：“读入 6，加上 7，存到 6，**跳到 0**”。6 号单元开始是 0，7 号是 5。跳转的意思是：把程序计数器设为 0。6 号单元会怎样？',
        en: 'New program: "load 6, add 7, store 6, **jump to 0**". Cell 6 holds 0 at first, cell 7 holds 5. Jumping means: the program counter is set to 0. What happens to cell 6?'
      },
      options: [
        { de: 'Sie wächst immer weiter: 5, 10, 15 …', zh: '不断增大：5、10、15……', en: 'It keeps growing: 5, 10, 15 …' },
        { de: 'Sie wird jedes Mal wieder 0.', zh: '每次又变回 0。', en: 'It becomes 0 again every time.' },
        { de: 'Sie bleibt bei 5 stehen.', zh: '停在 5。', en: 'It stays at 5.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'sprung', n: 0, m: 0, reset: true },
      text: {
        de: 'Lass das Programm **36 Takte** laufen und beobachte Zelle 6.',
        zh: '让程序运行 **36 拍**，观察 6 号单元。',
        en: 'Let the program run for **36 beats** and watch cell 6.'
      },
      goal: s => s.seen.includes('sprung:36'),
      done: {
        de: 'Dreimal herum, und in Zelle 6 steht **15**. Der Sprung setzt nur den Zähler zurück, nicht die Zahlen. So entsteht eine **Schleife**: In jeder Schleife deiner Programme steckt innen ein Sprung.',
        zh: '转了三圈，6 号单元是 **15**。跳转只改变计数器，不改变数字。这样就有了**循环**：你写的每个循环，内部都是一次跳转。',
        en: 'Three times round, and cell 6 holds **15**. The jump only resets the counter, not the numbers. This is how a **loop** comes about: inside every loop in your programs there is a jump.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'sprung', n: 12, m: 12 },
      text: {
        de: 'Programm und Zahlen liegen im selben Speicher. Diese Idee nennt man **Von-Neumann-Rechner**. Deshalb ist ein Handy mal Kamera, mal Spiel: Man lädt nur andere Befehle.\n\nEin echter Prozessor macht genau dasselbe, aber mit rund **3 Milliarden Takten pro Sekunde** (3 GHz). In der Zeit zwischen zwei Takten kommt sogar das Licht nur 10 Zentimeter weit.',
        zh: '程序和数字放在同一个存储器里。这个想法叫**冯·诺依曼结构**。所以手机一会儿是相机，一会儿是游戏机：只要装入别的指令就行。\n\n真正的处理器做的完全一样，只是每秒大约 **30 亿拍**（3 GHz）。在两拍之间，连光也只能走 10 厘米。',
        en: 'Program and numbers lie in the same memory. This idea is called a **von Neumann computer**. That is why a phone is sometimes a camera, sometimes a game: you simply load other commands.\n\nA real processor does exactly the same, but with around **3 billion beats per second** (3 GHz). In the time between two beats even light gets only 10 centimetres far.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was steht im Befehlszähler?', zh: '程序计数器里存的是什么？', en: 'What does the program counter hold?' },
          options: [
            { de: 'wie viele Befehle das Programm hat', zh: '程序共有多少条指令', en: 'how many commands the program has' },
            { de: 'die Nummer der Zelle mit dem nächsten Befehl', zh: '下一条指令所在单元的编号', en: 'the number of the cell with the next command' },
            { de: 'das Ergebnis der Rechnung', zh: '计算结果', en: 'the result of the calculation' }
          ],
          answer: 1,
          explain: { de: 'Nach jedem Holen rückt er um eins weiter.', zh: '每取一条指令，它就前进一格。', en: 'After every fetch it moves on by one.' }
        },
        {
          q: { de: 'In welcher Reihenfolge arbeitet der Prozessor?', zh: '处理器按什么顺序工作？', en: 'In which order does the processor work?' },
          options: [
            { de: 'ausführen, holen, entschlüsseln', zh: '执行、取指令、译码', en: 'execute, fetch, decode' },
            { de: 'entschlüsseln, ausführen, holen', zh: '译码、执行、取指令', en: 'decode, execute, fetch' },
            { de: 'holen, entschlüsseln, ausführen', zh: '取指令、译码、执行', en: 'fetch, decode, execute' }
          ],
          answer: 2,
          explain: { de: 'Und dann wieder von vorn, Milliarden Mal.', zh: '然后从头再来，几十亿次。', en: 'And then from the beginning again, billions of times.' }
        },
        {
          q: { de: 'Wie macht ein Prozessor eine Schleife?', zh: '处理器怎样实现循环？', en: 'How does a processor make a loop?' },
          options: [
            { de: 'Ein Befehl setzt den Zähler auf eine frühere Zelle.', zh: '一条指令把计数器设回前面的单元。', en: 'A command sets the counter to an earlier cell.' },
            { de: 'Er kopiert die Befehle viele Male.', zh: '把指令复制很多遍。', en: 'It copies the commands many times.' },
            { de: 'Er läuft rückwärts.', zh: '倒着运行。', en: 'It runs backwards.' }
          ],
          answer: 0,
          explain: { de: 'Das ist der Sprungbefehl.', zh: '这就是跳转指令。', en: 'That is the jump command.' }
        }
      ]
    }
  ]
});
