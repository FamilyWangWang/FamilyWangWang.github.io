/* HT-B06 · Der Jacquard-Webstuhl: ein Programm aus Pappe / 雅卡尔提花织机：硬纸板写的程序 / The Jacquard loom: a program of cardboard */
Lab.lesson({
  id: 'HT-B06',
  requires: [{ src: 'sims/jacquard3d.js', module: true }],
  sim: () => Sims.jacquard3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'karte', k: 'e', reset: true, locked: ['k'] },
      text: {
        de: 'Weben heißt: Einige **Kettfäden** heben, den **Schussfaden** hindurchschieben, wieder senken. Reihe für Reihe.\n\nFür Blumen aus Seide musste früher jemand in jeder Reihe Hunderte Fäden einzeln ziehen. 1804/05 stellte Joseph-Marie **Jacquard** in Frankreich einen Webstuhl vor, der das allein kann. Seine Anweisungen stehen auf **Lochkarten**.',
        zh: '织布就是：提起一部分**经线**，把**纬线**穿过去，再放下。一行接一行。\n\n要织出丝绸花朵，过去得有人在每一行里把几百根线一根根拉起来。1804/05 年，法国的约瑟夫-玛丽·**雅卡尔**推出了一种能自动完成这件事的织机，它的指令写在**打孔卡**上。',
        en: 'Weaving means: lift some **warp threads**, pass the **weft thread** through, lower them again. Row by row.\n\nFor flowers of silk somebody once had to pull hundreds of threads one by one in every row. In 1804/05 Joseph-Marie **Jacquard** presented a loom in France that does this alone. Its instructions are written on **punched cards**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'karte', k: 'a', hide: true, locked: ['k'] },
      text: {
        de: 'Zu jedem Kettfaden gehört eine Nadel. Trifft sie auf ein **Loch**, bleibt ihr Haken stehen und wird mitgehoben. Trifft sie auf **Pappe**, wird der Haken weggedrückt. Auf der Karte wechseln sich Loch und Pappe ab. Was geschieht?',
        zh: '每根经线对应一根针。针碰到**孔**，挂钩就留在原位，被一起提起；针碰到**纸板**，挂钩就被推开。这张卡上，孔和纸板交替出现。结果怎样？',
        en: 'A needle belongs to every warp thread. If it meets a **hole**, its hook stays in place and is lifted too. If it meets **cardboard**, the hook is pushed away. On the card hole and cardboard alternate. What happens?'
      },
      options: [
        { de: 'Alle Fäden werden gehoben.', zh: '所有的线都被提起。', en: 'All threads are lifted.' },
        { de: 'Jeder zweite Faden wird gehoben.', zh: '每隔一根提起一根。', en: 'Every second thread is lifted.' },
        { de: 'Kein Faden wird gehoben.', zh: '一根也不提起。', en: 'No thread is lifted.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'karte', k: 'e', reset: true },
      text: {
        de: 'Lege die Karte ein, die nur die **linke Hälfte** der Fäden hebt.',
        zh: '放入只提起**左半边**经线的那张卡。',
        en: 'Insert the card that lifts only the **left half** of the threads.'
      },
      goal: s => s.seen.includes('k:d'),
      done: {
        de: '●●●●○○○○. Loch heißt heben, Pappe heißt liegen lassen. Mehr „versteht“ die Maschine nicht. Aber mit dieser einen Regel kann sie jedes Muster weben.',
        zh: '●●●●○○○○。有孔就提起，没孔就不动。机器“懂得”的只有这些。但凭这一条规则，它能织出任何花纹。',
        en: '●●●●○○○○. A hole means lift, cardboard means leave it. The machine "understands" nothing more. But with this one rule it can weave any pattern.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoff', art: 'herz', r: 0, hide: true, locked: ['art', 'r'] },
      text: {
        de: 'Für jede Reihe des Musters gibt es eine Karte. Ein Herz ist **16 Reihen** hoch. Es soll auf einem langen Band **10-mal** untereinander erscheinen. Wie viele Karten braucht man mindestens?',
        zh: '花纹的每一行要一张卡。一个心形高 **16 行**。要在一条长带子上从上到下重复 **10 次**，最少需要几张卡？',
        en: 'There is one card for every row of the pattern. A heart is **16 rows** high. On a long ribbon it is to appear **10 times** one below the other. How many cards are needed at least?'
      },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '16', zh: '16', en: '16' }, { de: '160', zh: '160', en: '160' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stoff', art: 'leinwand', r: 0, reset: true },
      text: {
        de: 'Webe das **Herz** zweimal, also **32 Reihen**. Achte auf die Zahl der Karten.',
        zh: '把**心形**织两遍，也就是 **32 行**。注意卡片的张数。',
        en: 'Weave the **heart** twice, so **32 rows**. Watch the number of cards.'
      },
      goal: s => s.seen.includes('s:herz:32'),
      done: {
        de: 'Es bleiben 16 Karten. Man näht sie zu einer **Kette ohne Ende** zusammen, nach der letzten kommt wieder die erste. In der Informatik heißt so etwas **Schleife**. Ein neues Muster braucht nur neue Karten, der Webstuhl bleibt derselbe.',
        zh: '还是 16 张。把它们缝成**首尾相连的长链**，最后一张之后又是第一张。在计算机里，这叫**循环**。换花纹只要换卡片，织机不用动。',
        en: 'It stays at 16 cards. They are sewn together into an **endless chain**, after the last one comes the first again. In computing this is called a **loop**. A new pattern only needs new cards, the loom stays the same.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bit', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Eine Karte hat **8 Stellen**. An jeder ist ein Loch oder keines. Wie viele **verschiedene** Karten gibt es?',
        zh: '一张卡有 **8 个位置**，每个位置有孔或没孔。一共有多少种**不同**的卡？',
        en: 'A card has **8 places**. At each there is a hole or none. How many **different** cards are there?'
      },
      options: [{ de: '16', zh: '16', en: '16' }, { de: '64', zh: '64', en: '64' }, { de: '256', zh: '256', en: '256' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bit', n: 1, reset: true },
      text: {
        de: 'Beginne bei 1 Stelle und gehe bis **8**. Wie ändert sich die Zahl mit jeder Stelle?',
        zh: '从 1 个位置开始，加到 **8** 个。每多一个位置，数目怎样变化？',
        en: 'Start with 1 place and go up to **8**. How does the number change with every place?'
      },
      goal: s => s.seen.includes('b:8'),
      done: {
        de: 'Sie **verdoppelt** sich jedes Mal: 2, 4, 8, … 256. Eine Stelle mit zwei Möglichkeiten nennt man heute **Bit**, acht davon sind ein **Byte**. Die Zahlen von 0 bis 255 passen genau hinein.',
        zh: '每次都**翻倍**：2、4、8……256。有两种可能的一个位置，今天叫**比特**，八个是一**字节**，正好能存 0 到 255 的数。',
        en: 'It **doubles** every time: 2, 4, 8, … 256. A place with two possibilities is called a **bit** today, eight of them are a **byte**. The numbers from 0 to 255 fit exactly into it.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stoff', art: 'herz', r: 32 },
      text: {
        de: '1839 webte man in Lyon ein Porträt von Jacquard aus Seide, so fein wie ein Kupferstich. Dafür brauchte man **24 000 Karten**. Eines davon besaß der Engländer **Charles Babbage**. Er wollte seine Rechenmaschine ebenfalls mit Lochkarten steuern.\n\nViele Weber hassten die neuen Maschinen. Sie fürchteten um ihre Arbeit und ihren Lohn. Die Frage, wem eine neue Technik nützt und wem sie schadet, ist bis heute aktuell.\n\nGanz neu war die Idee übrigens nicht: Schon um 1725 steuerten in Lyon gelochte Papierbänder einen Webstuhl.',
        zh: '1839 年，里昂用丝线织出了雅卡尔的肖像，精细得像铜版画，用了 **24 000 张卡片**。英国人**查尔斯·巴贝奇**就有一幅。他也想用打孔卡来控制自己的计算机器。\n\n许多织工痛恨新机器，怕丢掉工作、工钱变少。新技术对谁有利、对谁有害，这个问题今天依然存在。\n\n顺便说一句，这个想法并不是全新的：大约 1725 年，里昂就已经有人用打孔纸带控制织机。',
        en: 'In 1839 a portrait of Jacquard was woven from silk in Lyon, as fine as an engraving. It needed **24,000 cards**. The Englishman **Charles Babbage** owned one of them. He wanted to control his calculating machine with punched cards too.\n\nMany weavers hated the new machines. They feared for their work and their wages. The question whom a new technology helps and whom it harms is still with us today.\n\nBy the way, the idea was not completely new: around 1725 punched paper tapes already controlled a loom in Lyon.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was muss man am Jacquard-Webstuhl ändern, um ein anderes Muster zu weben?',
            zh: '要在雅卡尔织机上织另一种花纹，得换什么？',
            en: 'What must be changed on a Jacquard loom to weave a different pattern?'
          },
          options: [
            { de: 'nur die Karten', zh: '只换卡片', en: 'only the cards' },
            { de: 'alle Kettfäden', zh: '所有经线', en: 'all the warp threads' },
            { de: 'den ganzen Webstuhl', zh: '整台织机', en: 'the whole loom' }
          ],
          answer: 0,
          explain: { de: 'Das Programm ist von der Maschine getrennt.', zh: '程序和机器是分开的。', en: 'The program is separate from the machine.' }
        },
        {
          q: { de: 'Eine Karte mit 5 Stellen: Wie viele verschiedene gibt es?', zh: '卡片有 5 个位置，共有多少种不同的卡？', en: 'A card with 5 places: how many different ones are there?' },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '25', zh: '25', en: '25' }, { de: '32', zh: '32', en: '32' }],
          answer: 2,
          explain: { de: '2 · 2 · 2 · 2 · 2 = 32', zh: '2 × 2 × 2 × 2 × 2 = 32', en: '2 · 2 · 2 · 2 · 2 = 32' }
        },
        {
          q: {
            de: 'Eine Karte ohne ein einziges Loch wird eingelegt. Was geschieht in dieser Reihe?',
            zh: '放入一张一个孔也没有的卡。这一行会怎样？',
            en: 'A card without a single hole is inserted. What happens in this row?'
          },
          options: [
            { de: 'Alle Kettfäden werden gehoben.', zh: '所有经线都被提起。', en: 'All warp threads are lifted.' },
            { de: 'Kein Kettfaden wird gehoben.', zh: '没有经线被提起。', en: 'No warp thread is lifted.' },
            { de: 'Der Webstuhl wiederholt die letzte Reihe.', zh: '织机重复上一行。', en: 'The loom repeats the last row.' }
          ],
          answer: 1,
          explain: { de: 'Überall trifft die Nadel auf Pappe.', zh: '每根针都碰到纸板。', en: 'The needle meets cardboard everywhere.' }
        }
      ]
    }
  ]
});
