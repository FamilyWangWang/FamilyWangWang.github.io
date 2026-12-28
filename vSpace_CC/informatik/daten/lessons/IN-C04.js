/* IN-C04 · Kompression: Buchstaben mit kurzen Namen / 压缩：给字母起短名字 / Compression: letters with short names */
Lab.lesson({
  id: 'IN-C04',
  requires: [{ src: 'sims/huff3d.js', module: true }],
  sim: () => Sims.huff3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'text', code: 'f', locked: ['code'] },
      text: {
        de: 'Wie passen tausend Fotos auf ein Handy? Die Daten werden **zusammengedrückt**, ohne dass etwas fehlt. Wir üben an dem Wort ANANASBANANE.\n\nEs hat 12 Buchstaben, aber nur 5 verschiedene: A, N, S, B, E. Mit 2 Bit könnte man nur 4 unterscheiden. Also bekommt jeder **3 Bit**, das macht 12 · 3 = **36 Bit**. Geht es kürzer?',
        zh: '一千张照片怎样装进手机？把数据**压紧**，而且什么都不丢。我们用 ANANASBANANE 这个词来练习。\n\n它有 12 个字母，但只有 5 种：A、N、S、B、E。用 2 比特只能区分 4 种。所以每个字母用 **3 比特**，一共 12 · 3 = **36 比特**。能更短吗？',
        en: 'How do a thousand photos fit on a phone? The data are **squeezed together** without anything going missing. We practise on the word ANANASBANANE.\n\nIt has 12 letters but only 5 different ones: A, N, S, B, E. With 2 bits you could tell only 4 apart. So each gets **3 bits**, which makes 12 · 3 = **36 bits**. Can it be shorter?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'baum', schritt: 0, reset: true },
      text: {
        de: 'Die Idee: Häufige Buchstaben bekommen kurze Codes, seltene lange. Verbinde dazu immer die **zwei seltensten** Stücke, bis ein einziger Baum entsteht.',
        zh: '办法是：常见的字母用短编码，少见的用长编码。为此，每次把**最少见的两块**合并，直到只剩一棵树。',
        en: 'The idea: frequent letters get short codes, rare ones long codes. To do this, always join the **two rarest** pieces until there is a single tree.'
      },
      goal: s => s.seen.includes('b:4'),
      done: {
        de: 'Der Weg von oben nach unten ist der Code: links heißt 0, rechts heißt 1. Zum häufigen A ist es nur **ein** Schritt. Zu E und S sind es **vier**, denn sie wurden zuerst verbunden und liegen deshalb ganz unten.',
        zh: '从上到下的路就是编码：向左是 0，向右是 1。常见的 A 只要**一**步。E 和 S 要**四**步，因为它们最先被合并，所以在最下面。',
        en: 'The way from top to bottom is the code: left means 0, right means 1. To the frequent A it is only **one** step. To E and S it is **four**, because they were joined first and therefore lie at the very bottom.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'text', code: 'h', hide: true, locked: ['code'] },
      text: {
        de: 'Das A braucht nun 1 Bit, das N 2, das B 3, E und S brauchen je 4. Im Wort gibt es 5 A, 4 N und je ein B, E und S. Wie viele Bits braucht das ganze Wort?',
        zh: '现在 A 用 1 比特，N 用 2，B 用 3，E 和 S 各用 4。词里有 5 个 A、4 个 N，B、E、S 各一个。整个词需要多少比特？',
        en: 'The A now needs 1 bit, the N 2, the B 3, E and S 4 each. In the word there are 5 A, 4 N and one each of B, E and S. How many bits does the whole word need?'
      },
      options: [
        { de: '14 Bit', zh: '14 比特', en: '14 bits' },
        { de: '36 Bit, denn E und S sind ja länger geworden', zh: '36 比特，因为 E 和 S 变长了', en: '36 bits, because E and S have become longer' },
        { de: '24 Bit', zh: '24 比特', en: '24 bits' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'text', code: 'f', reset: true },
      text: {
        de: 'Vergleiche: erst **immer 3 Bit**, dann **nach dem Baum**.',
        zh: '比较一下：先是**一律 3 比特**，再**按照树**编码。',
        en: 'Compare: first **always 3 bits**, then **from the tree**.'
      },
      goal: s => s.seen.includes('t:f') && s.seen.includes('t:h'),
      done: {
        de: '5 · 1 + 4 · 2 + 3 + 4 + 4 = **24 Bit** statt 36. Ein Drittel ist gespart. E und S sind zwar länger geworden, aber sie kommen nur einmal vor.',
        zh: '5 · 1 + 4 · 2 + 3 + 4 + 4 = **24 比特**，而不是 36。省了三分之一。E 和 S 虽然变长了，但只出现一次。',
        en: '5 · 1 + 4 · 2 + 3 + 4 + 4 = **24 bits** instead of 36. A third is saved. E and S have become longer, but they occur only once.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lesen', p: 0, hide: true, locked: ['p'] },
      text: {
        de: 'Der Empfänger bekommt 1 0 0 1 0 1 0 1, ganz **ohne Lücken**. Am Baum sieht man: A = 1, N = 00, B = 011, E = 0100, S = 0101. Welches Wort ist das?',
        zh: '接收者得到 1 0 0 1 0 1 0 1，中间**没有间隔**。从树上可以看出：A = 1，N = 00，B = 011，E = 0100，S = 0101。这是哪个词？',
        en: 'The receiver gets 1 0 0 1 0 1 0 1, entirely **without gaps**. From the tree you can see: A = 1, N = 00, B = 011, E = 0100, S = 0101. Which word is it?'
      },
      options: [
        { de: 'ANAS', zh: 'ANAS', en: 'ANAS' },
        { de: 'Ohne Lücken kann man es nicht wissen.', zh: '没有间隔就无法知道。', en: 'Without gaps you cannot know.' },
        { de: 'ANNA', zh: 'ANNA', en: 'ANNA' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'lesen', p: 0, reset: true },
      text: {
        de: 'Lies Bit für Bit. Die Kugel läuft den Baum hinunter und springt nach jedem Buchstaben wieder nach oben.',
        zh: '一个比特一个比特地读。小球沿着树往下走，每读出一个字母就回到顶端。',
        en: 'Read bit by bit. The ball runs down the tree and jumps back to the top after every letter.'
      },
      goal: s => s.seen.includes('l:8'),
      done: {
        de: 'Es gibt nur **eine** Möglichkeit: ANAS, das ist der lateinische Name der Ente. Weil alle Buchstaben an den Enden der Äste sitzen, ist nie ein Code der Anfang eines anderen. Darum braucht man keine Lücken.',
        zh: '只有**一种**可能：ANAS，这是鸭子的拉丁语名字。因为所有字母都在树枝的末端，没有哪个编码是另一个的开头，所以不需要间隔。',
        en: 'There is only **one** possibility: ANAS, the Latin name of the duck. Because all the letters sit at the ends of the branches, no code is ever the beginning of another. That is why no gaps are needed.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'baum', schritt: 4, locked: ['schritt'] },
      text: {
        de: 'Das ist der **Huffman-Code** von 1952. Er steckt bis heute in ZIP-Dateien, in JPEG-Bildern und in MP3-Musik.\n\nHier geht nichts verloren, man nennt das **verlustfrei**. Fotos und Musik drückt man zusätzlich **verlustbehaftet** zusammen: Einzelheiten, die Auge und Ohr kaum merken, lässt man weg. Deshalb lassen sich Fotos viel stärker zusammendrücken als Texte.',
        zh: '这就是 1952 年的**哈夫曼编码**。直到今天，ZIP 文件、JPEG 图片和 MP3 音乐里都用着它。\n\n这里什么都没有丢，叫做**无损压缩**。照片和音乐还会再做**有损压缩**：眼睛和耳朵几乎察觉不到的细节就去掉。所以照片能比文字压缩得更厉害。',
        en: 'This is the **Huffman code** of 1952. It is still used today in ZIP files, in JPEG pictures and in MP3 music.\n\nNothing is lost here; this is called **lossless**. Photos and music are additionally compressed in a **lossy** way: details that eye and ear hardly notice are left out. That is why photos can be compressed much more strongly than texts.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welcher Buchstabe bekommt beim Huffman-Code den kürzesten Code?',
            zh: '哈夫曼编码中，哪个字母的编码最短？',
            en: 'Which letter gets the shortest code in the Huffman code?'
          },
          options: [
            { de: 'der erste im Alphabet', zh: '字母表里的第一个', en: 'the first in the alphabet' },
            { de: 'der häufigste', zh: '出现最多的', en: 'the most frequent' },
            { de: 'der seltenste', zh: '出现最少的', en: 'the rarest' }
          ],
          answer: 1,
          explain: { de: 'So spart man am meisten.', zh: '这样省得最多。', en: 'That saves the most.' }
        },
        {
          q: {
            de: 'Codes: X = 0, Y = 10, Z = 11. Was bedeutet 0 1 1 1 0?',
            zh: '编码：X = 0，Y = 10，Z = 11。0 1 1 1 0 是什么意思？',
            en: 'Codes: X = 0, Y = 10, Z = 11. What does 0 1 1 1 0 mean?'
          },
          options: [{ de: 'XYZ', zh: 'XYZ', en: 'XYZ' }, { de: 'XZZ', zh: 'XZZ', en: 'XZZ' }, { de: 'XZY', zh: 'XZY', en: 'XZY' }],
          answer: 2,
          explain: { de: '0 | 11 | 10', zh: '0 | 11 | 10', en: '0 | 11 | 10' }
        },
        {
          q: { de: 'Bei welcher Datei darf man **nur verlustfrei** komprimieren?', zh: '哪种文件**只能**无损压缩？', en: 'With which file may you **only** compress losslessly?' },
          options: [
            { de: 'bei einem Programm', zh: '程序', en: 'with a program' },
            { de: 'bei einem Urlaubsfoto', zh: '度假照片', en: 'with a holiday photo' },
            { de: 'bei einem Lied', zh: '歌曲', en: 'with a song' }
          ],
          answer: 0,
          explain: { de: 'Schon ein falsches Bit kann ein Programm abstürzen lassen.', zh: '错一个比特，程序就可能崩溃。', en: 'Even one wrong bit can make a program crash.' }
        }
      ]
    }
  ]
});
