/* IN-B01 · Binärzahlen: zählen mit Nullen und Einsen / 二进制：用 0 和 1 数数 / Binary numbers: counting with zeros and ones */
Lab.lesson({
  id: 'IN-B01',
  requires: [{ src: 'sims/bin3d.js', module: true }],
  sim: () => Sims.bin3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lampen', b16: false, b8: false, b4: true, b2: false, b1: true, reset: true, locked: ['b16', 'b8', 'b4', 'b2', 'b1'] },
      text: {
        de: 'Ein Computer kennt nur zwei Zustände: Strom **aus** oder Strom **an**. Trotzdem rechnet er mit jeder Zahl.\n\nHier siehst du fünf Lampen. Jede hat einen festen Wert: 16, 8, 4, 2, 1. An bedeutet **1** und zählt mit, aus bedeutet **0**. Gerade leuchten 4 und 1, zusammen also 5.',
        zh: '计算机只认识两种状态：**断电**或**通电**。可是它能算任何数。\n\n这里有五盏灯，每盏都有固定的值：16、8、4、2、1。亮表示 **1**，算进去；灭表示 **0**。现在亮的是 4 和 1，合起来是 5。',
        en: 'A computer knows only two states: current **off** or current **on**. Even so, it calculates with any number.\n\nHere you see five lamps. Each has a fixed value: 16, 8, 4, 2, 1. On means **1** and counts, off means **0**. Right now 4 and 1 are lit, together that is 5.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lampen', b16: false, b8: false, b4: false, b2: false, b1: false, reset: true },
      text: { de: 'Stelle die Zahl **13** ein.', zh: '把数字 **13** 调出来。', en: 'Set the number **13**.' },
      goal: s => s.seen.includes('z:13'),
      done: {
        de: '8 + 4 + 1 = 13, geschrieben 0 1 1 0 1. Es gibt nur diese eine Möglichkeit. Jede Zahl hat genau ein Muster.',
        zh: '8 + 4 + 1 = 13，写作 0 1 1 0 1。只有这一种方法：每个数正好对应一种图案。',
        en: '8 + 4 + 1 = 13, written 0 1 1 0 1. This is the only way. Every number has exactly one pattern.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lampen', b16: false, b8: false, b4: false, b2: false, b1: false, hide: true, locked: ['b16', 'b8', 'b4', 'b2', 'b1'] },
      text: { de: 'Was ist die **größte** Zahl, die fünf Lampen zeigen können?', zh: '五盏灯能表示的**最大**的数是多少？', en: 'What is the **largest** number that five lamps can show?' },
      options: [{ de: '16', zh: '16', en: '16' }, { de: '31', zh: '31', en: '31' }, { de: '32', zh: '32', en: '32' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'lampen', b16: false, b8: false, b4: false, b2: false, b1: false, reset: true },
      text: { de: 'Prüfe es: Schalte **alle** Lampen ein.', zh: '检验一下：把**所有**灯都打开。', en: 'Check it: switch **all** the lamps on.' },
      goal: s => s.seen.includes('z:31'),
      done: {
        de: '16 + 8 + 4 + 2 + 1 = 31. Mit der 0 sind das 32 verschiedene Zahlen. Für die 32 bräuchtest du eine sechste Lampe mit dem Wert 32, denn jede neue Stelle ist doppelt so viel wert.',
        zh: '16 + 8 + 4 + 2 + 1 = 31。加上 0，一共 32 个不同的数。要表示 32，就需要第六盏灯，它的值是 32，因为每个新数位的值都翻倍。',
        en: '16 + 8 + 4 + 2 + 1 = 31. Together with 0 that makes 32 different numbers. For 32 you would need a sixth lamp worth 32, because each new place is worth twice as much.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'muster', bits: 5, hide: true, locked: ['bits'] },
      text: {
        de: 'Fünf Lampen zeigen 32 verschiedene Muster. Du stellst **eine** Lampe dazu. Wie viele Muster sind es dann?',
        zh: '五盏灯能显示 32 种图案。你再加**一盏**灯，现在有多少种？',
        en: 'Five lamps show 32 different patterns. You add **one** lamp. How many patterns are there then?'
      },
      options: [{ de: '33', zh: '33', en: '33' }, { de: '37', zh: '37', en: '37' }, { de: '64', zh: '64', en: '64' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'muster', bits: 5, reset: true },
      text: { de: 'Prüfe 6 Lampen und gehe dann bis **8 Lampen**.', zh: '试试 6 盏灯，然后一直到 **8 盏灯**。', en: 'Check 6 lamps and then go up to **8 lamps**.' },
      goal: s => s.seen.includes('m:6') && s.seen.includes('m:8'),
      done: {
        de: 'Alle alten Muster gibt es zweimal: einmal mit der neuen Lampe aus (blau) und einmal mit ihr an (gelb). Eine Lampe heißt in der Informatik **Bit**, acht Bit heißen **Byte**. Ein Byte kann 256 verschiedene Dinge bedeuten.',
        zh: '所有旧图案都出现两次：一次新灯灭（蓝色），一次新灯亮（黄色）。在信息学里，一盏灯叫**比特（位）**，八个比特叫一个**字节**。一个字节可以表示 256 种不同的东西。',
        en: 'All the old patterns appear twice: once with the new lamp off (blue) and once with it on (yellow). In computing a lamp is called a **bit**, eight bits are called a **byte**. One byte can mean 256 different things.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'muster', bits: 8, locked: ['bits'] },
      text: {
        de: 'Mit Bytes kann man alles speichern, wenn man vorher vereinbart, was sie bedeuten. **Buchstaben**: 65 steht für A, 66 für B. **Farben**: Jeder Bildpunkt hat ein Byte für Rot, eins für Grün und eins für Blau. Das ergibt über 16 Millionen Farben.\n\nDie 0 und 1 allein sagen also nichts. Erst die Vereinbarung macht daraus ein Foto, ein Lied oder diese Seite.',
        zh: '只要事先约定好意思，字节就能存储一切。**字母**：65 代表 A，66 代表 B。**颜色**：每个像素用一个字节表示红，一个表示绿，一个表示蓝，这样就有 1600 多万种颜色。\n\n所以 0 和 1 本身什么也不说明，有了约定，它们才成为照片、歌曲或这个页面。',
        en: 'With bytes you can store everything, provided you agree beforehand what they mean. **Letters**: 65 stands for A, 66 for B. **Colours**: every pixel has one byte for red, one for green and one for blue. That makes more than 16 million colours.\n\nSo 0 and 1 alone say nothing. Only the agreement turns them into a photo, a song or this page.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Zahl ist binär 1 0 1 0?', zh: '二进制 1 0 1 0 是哪个数？', en: 'Which number is 1 0 1 0 in binary?' },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '5', zh: '5', en: '5' }, { de: '1010', zh: '1010', en: '1010' }],
          answer: 0,
          explain: { de: 'Die Stellen sind 8, 4, 2, 1: 8 + 2 = 10.', zh: '各位的值是 8、4、2、1：8 + 2 = 10。', en: 'The places are 8, 4, 2, 1: 8 + 2 = 10.' }
        },
        {
          q: {
            de: 'Woran erkennst du bei einer Binärzahl sofort, dass sie ungerade ist?',
            zh: '怎样一眼看出一个二进制数是奇数？',
            en: 'How can you see at once that a binary number is odd?'
          },
          options: [
            { de: 'Sie hat eine ungerade Zahl von Stellen.', zh: '它的位数是奇数。', en: 'It has an odd number of places.' },
            { de: 'Sie beginnt mit 1.', zh: '它以 1 开头。', en: 'It begins with 1.' },
            { de: 'Sie endet mit 1.', zh: '它以 1 结尾。', en: 'It ends with 1.' }
          ],
          answer: 2,
          explain: {
            de: 'Nur die letzte Stelle ist 1 wert, alle anderen sind gerade.',
            zh: '只有最后一位的值是 1，其他各位都是偶数。',
            en: 'Only the last place is worth 1, all the others are even.'
          }
        },
        {
          q: {
            de: 'Du willst 100 verschiedene Zeichen speichern. Wie viele Bit brauchst du mindestens für jedes?',
            zh: '你想存储 100 种不同的符号，每个至少需要几个比特？',
            en: 'You want to store 100 different characters. How many bits do you need at least for each?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '7', zh: '7', en: '7' }, { de: '100', zh: '100', en: '100' }],
          answer: 1,
          explain: { de: '6 Bit reichen nur für 64 Zeichen, 7 Bit für 128.', zh: '6 个比特只够 64 种，7 个比特够 128 种。', en: '6 bits are enough for only 64 characters, 7 bits for 128.' }
        }
      ]
    }
  ]
});
