/* HT-B10 · Der Suanpan: Rechnen mit Perlen / 算盘：用珠子计算 / The suanpan: calculating with beads */
Lab.lesson({
  id: 'HT-B10',
  requires: [{ src: 'sims/suanpan3d.js', module: true }],
  sim: () => Sims.suanpan3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stab', o: 1, u: 2, locked: ['o', 'u'] },
      text: {
        de: 'Vor der Kasse aus Plastik gab es die Kasse aus Holz: den **Suanpan**, den chinesischen Abakus. Kaufleute rechneten damit so schnell, dass man die Finger kaum sah.\n\nJeder Stab ist eine Stelle: Einer, Zehner, Hunderter. Ein **Balken** teilt ihn. Gezählt werden nur die Perlen, die **am Balken** liegen: Jede obere zählt **5**, jede untere **1**. Hier steht also eine 7.',
        zh: '在塑料收银机之前，有木头做的“收银机”：**算盘**。商人打得飞快，几乎看不清手指。\n\n每一档是一个数位：个位、十位、百位。中间有一根**横梁**。只有**靠着横梁**的珠子才算数：上面每颗算 **5**，下面每颗算 **1**。所以这里是 7。',
        en: 'Before the till of plastic there was a till of wood: the **suanpan**, the Chinese abacus. Merchants calculated with it so fast that you could hardly see their fingers.\n\nEach rod is a place: ones, tens, hundreds. A **beam** divides it. Only beads lying **at the beam** count: each upper one counts **5**, each lower one **1**. So this shows a 7.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stab', o: 1, u: 3, hide: true, locked: ['o', 'u'] },
      text: {
        de: 'Am Balken liegen jetzt **eine** Perle von oben und **drei** von unten (rot). Welche Zahl zeigt der Stab?',
        zh: '现在靠着横梁的有上面**一颗**、下面**三颗**（红色）。这一档是几？',
        en: 'Now **one** bead from above and **three** from below lie at the beam (red). Which number does the rod show?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }, { de: '13', zh: '13', en: '13' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stab', o: 0, u: 0, reset: true },
      text: {
        de: 'Die Zahl **10** lässt sich auf einem einzigen Stab auf **zwei** Arten zeigen. Finde beide.',
        zh: '在同一档上，数字 **10** 有**两种**拨法。把两种都找出来。',
        en: 'The number **10** can be shown on a single rod in **two** ways. Find both.'
      },
      goal: s => s.seen.includes('w:2:0') && s.seen.includes('w:1:5'),
      done: {
        de: 'Zwei obere Perlen sind 10, eine obere und fünf untere auch. Dieser Bautyp mit 2 + 5 Perlen reicht pro Stab bis **15**. Für Ziffern bis 9 braucht man das nicht. Es war aber praktisch, denn früher hatte ein **Jin** (Pfund) in China 16 **Liang**: Von 0 bis 15 Liang passte alles auf einen Stab. Dazu lassen sich Überträge kurz „parken“.',
        zh: '两颗上珠是 10，一颗上珠加五颗下珠也是 10。这种上二下五的算盘，每档最多能表示 **15**。表示 0～9 用不着这么多，但很方便：旧时一**斤**是十六**两**，0 到 15 两正好放在一档上。进位也可以先“存”在这里。',
        en: 'Two upper beads are 10, one upper and five lower ones too. This type with 2 + 5 beads reaches **15** on each rod. For digits up to 9 that is not needed. But it was handy, because a **jin** (pound) in China used to have 16 **liang**: everything from 0 to 15 liang fitted on one rod. Carries can also be “parked” for a moment.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zahl', reset: true },
      text: {
        de: '1592 veröffentlichte **Cheng Dawei** sein berühmtes Rechenbuch für den Suanpan. Stelle die Jahreszahl **1592** ein.',
        zh: '1592 年，**程大位**出版了著名的珠算书《算法统宗》。请拨出 **1592**。',
        en: 'In 1592 **Cheng Dawei** published his famous arithmetic book for the suanpan. Set the year **1592**.'
      },
      goal: s => s.seen.includes('z:1592'),
      done: {
        de: 'Vier Stäbe, vier Ziffern. Der Suanpan benutzt ein **Stellenwertsystem** wie unsere Zahlen: Dieselbe Perle zählt ganz links 1000 und ganz rechts 1. Eine Null braucht kein Zeichen, dort bleibt der Stab einfach leer.',
        zh: '四档，四个数字。算盘用的是**位值制**，和我们写数一样：同一颗珠子，在最左边算 1000，在最右边算 1。零不需要符号，那一档空着就行。',
        en: 'Four rods, four digits. The suanpan uses a **place-value system** like our numbers: the same bead counts 1000 on the far left and 1 on the far right. A zero needs no sign, the rod simply stays empty.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'plus', e: 7, p: 8, nach: false, hide: true, locked: ['e', 'p', 'nach'] },
      text: {
        de: 'Auf dem Einerstab steht **7**. Du willst **8** addieren, dabei soll jeder Stab am Ende nur eine Ziffer von 0 bis 9 zeigen. Mit welchem Griff geht das?',
        zh: '个位上是 **7**，要加 **8**，而且最后每一档只能是 0～9 的一个数字。应该怎么拨？',
        en: 'The ones rod shows **7**. You want to add **8**, and in the end each rod is to show just one digit from 0 to 9. Which move does it?'
      },
      options: [
        { de: 'bei den Einern 2 wegnehmen, bei den Zehnern 1 dazu', zh: '个位减 2，十位加 1', en: 'take away 2 at the ones, add 1 at the tens' },
        { de: 'bei den Einern 8 wegnehmen, bei den Zehnern 1 dazu', zh: '个位减 8，十位加 1', en: 'take away 8 at the ones, add 1 at the tens' },
        { de: 'bei den Einern 2 dazu, bei den Zehnern 1 dazu', zh: '个位加 2，十位加 1', en: 'add 2 at the ones, add 1 at the tens' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'plus', e: 1, p: 1, nach: false, reset: true },
      text: {
        de: 'Finde eine Aufgabe, bei der man **direkt** schieben kann, eine mit dem **Fünfer-Trick** und eine mit dem **Zehner-Trick**. Schalte jedes Mal das Verschieben ein.',
        zh: '找出三道题：一道可以**直接拨**，一道要用**凑五**，一道要用**凑十**。每次都打开“拨珠”。',
        en: 'Find a sum where you can push **directly**, one with the **five trick** and one with the **ten trick**. Switch on the move each time.'
      },
      goal: s => ['direkt', 'fuenf', 'zehn'].every(x => s.seen.includes('p:' + x)),
      done: {
        de: '+8 ist dasselbe wie **+10 − 2**, und +4 ist dasselbe wie **+5 − 1**. Geübte Rechner denken darüber nicht nach. Sie lernten Merkverse, zu jeder Zahl einen Griff. Das Rechnen steckt dann in den Fingern: Ein **Algorithmus**, der mit der Hand ausgeführt wird.',
        zh: '+8 等于 **+10 − 2**，+4 等于 **+5 − 1**。熟练的人不用想，因为背过口诀，例如“八去二进一”“四下五去一”，每个数都有一个手法。计算就到了手指上：这是用手执行的**算法**。',
        en: '+8 is the same as **+10 − 2**, and +4 is the same as **+5 − 1**. Trained users do not think about it. They learned rhymes, one move for each number. The calculation then sits in the fingers: an **algorithm** carried out by hand.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zahl', a: 1, b: 9, c: 4, d: 6, locked: ['a', 'b', 'c', 'd'] },
      text: {
        de: '**1946** trat in Tokio ein Mann mit einem japanischen Abakus gegen einen Soldaten mit einer elektrischen Rechenmaschine an. Der Abakus gewann **4 : 1**, nur beim Multiplizieren war die Maschine besser.\n\n**Wie alt ist der Suanpan?** Ein Buch, das Xu Yue zugeschrieben wird (um 200 n. Chr.), beschreibt Rechnen mit Perlen, aber das Gerät sah wohl noch anders aus. Auf der berühmten Bildrolle „Am Fluss während des Qingming-Festes“ aus der Song-Zeit wollen manche einen Suanpan erkennen, andere bestreiten das. Sicher abgebildet ist er in Büchern des 16. Jahrhunderts.\n\nAuch die **Römer** hatten einen kleinen Abakus mit Fünfer- und Einerperlen. Ob einer vom anderen abstammt, weiß man nicht. Zwei Hände mit je fünf Fingern hat schließlich jeder.',
        zh: '**1946 年**，东京举行了一场比赛：一人用日本算盘，对手是一名用电动计算机的美国士兵。算盘以 **4 : 1** 获胜，只在乘法上输给了机器。\n\n**算盘有多古老？** 相传为徐岳所著的书（约公元 200 年）记载了“珠算”，但那时的器具大概还不是这个样子。宋代的《清明上河图》里，有人认为画着一把算盘，也有人不同意。可以确定的是，16 世纪的书里已经有算盘的图。\n\n**罗马人**也有带“五珠”和“一珠”的小算盘。两者有没有渊源，没人知道。毕竟，人人都有两只手，每只手五根手指。',
        en: 'In **1946** a man with a Japanese abacus competed in Tokyo against a soldier with an electric calculating machine. The abacus won **4 : 1**, only at multiplication was the machine better.\n\n**How old is the suanpan?** A book attributed to Xu Yue (around AD 200) describes calculating with beads, but the device probably still looked different. In the famous scroll “Along the River During the Qingming Festival” from the Song period some believe they can see a suanpan, others deny it. It is certainly pictured in books of the 16th century.\n\nThe **Romans** too had a small abacus with beads for fives and ones. Whether one descends from the other is not known. After all, everybody has two hands with five fingers each.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Perlen zählen beim Suanpan?', zh: '算盘上哪些珠子算数？', en: 'Which beads count on the suanpan?' },
          options: [
            { de: 'die am Balken', zh: '靠着横梁的', en: 'those at the beam' },
            { de: 'die am äußeren Rahmen', zh: '靠着外框的', en: 'those at the outer frame' },
            { de: 'alle', zh: '全部', en: 'all of them' }
          ],
          answer: 0,
          explain: { de: 'Perlen am Rahmen bedeuten null.', zh: '靠框的珠子表示零。', en: 'Beads at the frame mean zero.' }
        },
        {
          q: {
            de: 'Am Zehnerstab liegen eine obere und eine untere Perle am Balken, die anderen Stäbe sind leer. Welche Zahl ist das?',
            zh: '十位上有一颗上珠和一颗下珠靠梁，其他档都是空的。这是多少？',
            en: 'On the tens rod one upper and one lower bead lie at the beam, the other rods are empty. Which number is this?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '11', zh: '11', en: '11' }, { de: '60', zh: '60', en: '60' }],
          answer: 2,
          explain: { de: '5 + 1 = 6, und sechs Zehner sind 60.', zh: '5 + 1 = 6，六个十就是 60。', en: '5 + 1 = 6, and six tens are 60.' }
        },
        {
          q: {
            de: 'Du rechnest +9 mit dem Zehner-Trick. Was tust du bei den Einern?',
            zh: '用“凑十”来加 9，个位上怎么拨？',
            en: 'You add 9 with the ten trick. What do you do at the ones?'
          },
          options: [{ de: '9 wegnehmen', zh: '减 9', en: 'take away 9' }, { de: '1 wegnehmen', zh: '减 1', en: 'take away 1' }, { de: '1 dazugeben', zh: '加 1', en: 'add 1' }],
          answer: 1,
          explain: { de: '+9 = +10 − 1.', zh: '+9 = +10 − 1，即“九去一进一”。', en: '+9 = +10 − 1.' }
        },
        {
          q: { de: 'Wie zeigt der Suanpan die Zahl 305?', zh: '算盘怎样表示 305？', en: 'How does the suanpan show the number 305?' },
          options: [
            { de: 'Er kann es nicht, weil es keine Null gibt.', zh: '表示不了，因为没有零。', en: 'It cannot, because there is no zero.' },
            { de: 'mit einer besonderen Null-Perle', zh: '用一颗专门的零珠', en: 'with a special zero bead' },
            { de: 'Der Zehnerstab bleibt leer.', zh: '十位那一档空着。', en: 'The tens rod stays empty.' }
          ],
          answer: 2,
          explain: { de: 'Eine leere Stelle ist die Null.', zh: '空档就是零。', en: 'An empty place is the zero.' }
        }
      ]
    }
  ]
});
