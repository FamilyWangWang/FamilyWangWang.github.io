/* I-C01 · Summen aus Bauklötzen / 积木搭出来的求和公式 / Sums built from blocks */
Lab.lesson({
  id: 'I-C01',
  requires: ['sims/sums.js', { src: 'sims/sums3d.js', module: true }],
  sim: () => Sims.sums3d({ mode: 'odd' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'odd', n: 4, join: 0, reset: true, locked: ['mode', 'n', 'join'] },
      text: {
        de: 'Manche Summen haben eine überraschend einfache Formel – und man kann sie bauen. Auf dem Tisch liegen Winkel aus Würfeln: 1, 3, 5 und 7 Würfel, also die ersten vier [[ungerade_zahl|ungeraden Zahlen]].',
        zh: '有些求和有出奇简单的公式——而且可以搭出来。桌上放着用小方块拼成的直角：1、3、5、7 块，也就是前四个[[ungerade_zahl]]。',
        en: 'Some sums have a surprisingly simple formula – and you can build them. On the table lie angles made of cubes: 1, 3, 5 and 7 cubes, the first four [[ungerade_zahl|odd numbers]].'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Die Winkel lassen sich ineinanderschieben. Welche Form entsteht?',
        zh: '这些直角可以互相套在一起。会拼成什么形状？',
        en: 'The angles slide into each other. Which shape do they make?'
      },
      options: [
        { de: 'ein Dreieck', zh: '一个三角形', en: 'a triangle' },
        { de: 'ein Quadrat', zh: '一个正方形', en: 'a square' },
        { de: 'ein Rechteck, doppelt so lang wie breit', zh: '一个长是宽两倍的长方形', en: 'a rectangle twice as long as it is wide' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n'] },
      text: {
        de: 'Setze die Winkel zusammen.',
        zh: '把这些直角拼起来。',
        en: 'Put the angles together.'
      },
      goal: s => s.mode === 'odd' && s.seen.includes('join-odd'),
      done: {
        de: 'Ein 4 × 4-Quadrat: 1 + 3 + 5 + 7 = 16 = 4². Jeder neue Winkel legt sich um das alte Quadrat herum und macht es um 1 breiter und um 1 höher – dafür braucht er genau 2 Würfel mehr als der vorige. Darum gilt für jedes n:\n\n<span class="formula">1 + 3 + 5 + … + (2n − 1) = n²</span>\n\nDie Summe der ersten n ungeraden Zahlen ist immer eine [[quadratzahl]].',
        zh: '一个 4 × 4 的正方形：1 + 3 + 5 + 7 = 16 = 4²。每个新的直角都绕在原来的正方形外面，使它宽 1、高 1——为此它正好比上一个多 2 块。所以对任意 n：\n\n<span class="formula">1 + 3 + 5 + … + (2n − 1) = n²</span>\n\n前 n 个奇数的和总是一个[[quadratzahl]]。',
        en: 'A 4 × 4 square: 1 + 3 + 5 + 7 = 16 = 4². Each new angle wraps around the old square and makes it 1 wider and 1 higher – for that it needs exactly 2 cubes more than the one before. So for every n:\n\n<span class="formula">1 + 3 + 5 + … + (2n − 1) = n²</span>\n\nThe sum of the first n odd numbers is always a [[quadratzahl]].'
      }
    },
    {
      type: 'task',
      sim: { mode: 'gauss', n: 6, join: 0, locked: ['mode', 'n'] },
      text: {
        de: 'Jetzt 1 + 2 + 3 + 4 + 5 + 6: eine Treppe aus Würfelsäulen. Daneben steht eine zweite, gleiche Treppe. Setze beide zusammen.',
        zh: '现在算 1 + 2 + 3 + 4 + 5 + 6：一个用方块柱搭成的台阶。旁边还有一个一模一样的台阶。把两个拼起来。',
        en: 'Now 1 + 2 + 3 + 4 + 5 + 6: a staircase of cube columns. Next to it stands a second, identical staircase. Put the two together.'
      },
      goal: s => s.mode === 'gauss' && s.seen.includes('join-gauss'),
      done: {
        de: 'Die zweite Treppe wird umgedreht und passt genau auf die erste: Es entsteht ein Rechteck aus 6 Spalten mit je 7 Würfeln, also 6 · 7 = 42 Würfel. Eine Treppe ist die Hälfte davon:\n\n<span class="formula">1 + 2 + … + n = n · (n + 1) / 2</span>\n\nSolche Summen heißen [[dreieckszahl]]en.',
        zh: '第二个台阶倒过来，正好扣在第一个上面：拼成一个 6 列、每列 7 块的长方形，共 6 × 7 = 42 块。一个台阶是它的一半：\n\n<span class="formula">1 + 2 + … + n = n · (n + 1) / 2</span>\n\n这样的和叫[[dreieckszahl]]。',
        en: 'The second staircase is turned over and fits exactly onto the first: a rectangle of 6 columns with 7 cubes each, so 6 · 7 = 42 cubes. One staircase is half of it:\n\n<span class="formula">1 + 2 + … + n = n · (n + 1) / 2</span>\n\nSuch sums are called [[dreieckszahl]]s.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der junge Carl Friedrich Gauß soll in der Schule alle Zahlen von 1 bis 100 in kürzester Zeit addiert haben. Was kommt heraus?',
        zh: '据说少年高斯在学校里很快就算出了从 1 加到 100 的和。结果是多少？',
        en: 'The young Carl Friedrich Gauss is said to have added all numbers from 1 to 100 in no time at school. What is the result?'
      },
      options: [
        { de: '5000', zh: '5000', en: '5000' },
        { de: '10 100', zh: '10 100', en: '10,100' },
        { de: '5050', zh: '5050', en: '5050' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      text: {
        de: 'Zwei Treppen bis 100 ergeben ein Rechteck 100 × 101 = 10 100 – eine Treppe ist die Hälfte: **5050**. Gauß rechnete genauso: 1 + 100, 2 + 99, 3 + 98, … sind 50 Paare mit der Summe 101.\n\nJetzt die Quadratzahlen 1² + 2² + 3² + …: Jede Zahl k² ist eine Schicht aus k × k Würfeln. Übereinandergestapelt ergeben sie eine Stufenpyramide.',
        zh: '两个到 100 的台阶拼成 100 × 101 = 10 100 的长方形——一个台阶是一半：**5050**。高斯也是这样算的：1 + 100、2 + 99、3 + 98……共 50 对，每对的和都是 101。\n\n现在看平方数 1² + 2² + 3² + …：每个 k² 是一层 k × k 的方块。叠起来就是一座阶梯金字塔。',
        en: 'Two staircases up to 100 make a rectangle 100 × 101 = 10,100 – one staircase is half of it: **5050**. Gauss did the same: 1 + 100, 2 + 99, 3 + 98, … are 50 pairs adding up to 101.\n\nNow the square numbers 1² + 2² + 3² + …: each k² is a layer of k × k cubes. Stacked up they make a stepped pyramid.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sq', n: 3, join: 0, locked: ['mode', 'n'] },
      text: {
        de: 'Auf dem Tisch stehen **sechs** gleiche Pyramiden aus 1² + 2² + 3² = 14 Würfeln. Setze sie zusammen und beobachte, was entsteht.',
        zh: '桌上有**六座**一样的金字塔，每座由 1² + 2² + 3² = 14 个方块组成。把它们拼起来，看看会变成什么。',
        en: 'On the table stand **six** identical pyramids of 1² + 2² + 3² = 14 cubes. Put them together and watch what appears.'
      },
      goal: s => s.mode === 'sq' && s.n === 3 && s.seen.includes('join-sq'),
      done: {
        de: 'Die sechs Pyramiden füllen lückenlos einen Quader mit den Kanten 3, 4 und 7. Also 6 · 14 = 3 · 4 · 7 = 84. Allgemein ist der Quader n × (n + 1) × (2n + 1) groß:\n\n<span class="formula">1² + 2² + … + n² = n · (n + 1) · (2n + 1) / 6</span>\n\nDrehe die Ansicht und sieh nach, wie die Pyramiden ineinandergreifen.',
        zh: '六座金字塔严丝合缝地填满了一个棱长为 3、4、7 的长方体。所以 6 × 14 = 3 × 4 × 7 = 84。一般地，这个长方体的大小是 n × (n + 1) × (2n + 1)：\n\n<span class="formula">1² + 2² + … + n² = n · (n + 1) · (2n + 1) / 6</span>\n\n转动视角，看看这些金字塔是怎样互相咬合的。',
        en: 'The six pyramids fill a cuboid with edges 3, 4 and 7 without gaps. So 6 · 14 = 3 · 4 · 7 = 84. In general the cuboid is n × (n + 1) × (2n + 1):\n\n<span class="formula">1² + 2² + … + n² = n · (n + 1) · (2n + 1) / 6</span>\n\nTurn the view and look at how the pyramids interlock.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode'] },
      text: {
        de: 'Funktioniert das auch für größere Pyramiden? Stelle n = 5 ein und setze die sechs Pyramiden zusammen.',
        zh: '更大的金字塔也行吗？把 n 设为 5，再把六座金字塔拼起来。',
        en: 'Does this work for larger pyramids too? Set n = 5 and put the six pyramids together.'
      },
      goal: s => s.mode === 'sq' && s.n === 5 && s.join >= 0.999 && s.target == null,
      done: {
        de: '1² + 2² + 3² + 4² + 5² = 55 und 6 · 55 = 330 = 5 · 6 · 11. Der Quader geht wieder genau auf – das Bauprinzip ist für jedes n dasselbe.',
        zh: '1² + 2² + 3² + 4² + 5² = 55，而 6 × 55 = 330 = 5 × 6 × 11。长方体又正好填满——拼法对任意 n 都一样。',
        en: '1² + 2² + 3² + 4² + 5² = 55 and 6 · 55 = 330 = 5 · 6 · 11. The cuboid fills exactly again – the way of building is the same for every n.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie groß ist 1 + 3 + 5 + … + 19 (die ersten 10 ungeraden Zahlen)?', zh: '1 + 3 + 5 + … + 19（前 10 个奇数）等于多少？', en: 'What is 1 + 3 + 5 + … + 19 (the first 10 odd numbers)?' },
          options: [{ de: '100', zh: '100', en: '100' }, { de: '190', zh: '190', en: '190' }, { de: '110', zh: '110', en: '110' }],
          answer: 0,
          explain: { de: 'Zehn Winkel ergeben ein 10 × 10-Quadrat: 10² = 100.', zh: '十个直角拼成 10 × 10 的正方形：10² = 100。', en: 'Ten angles make a 10 × 10 square: 10² = 100.' }
        },
        {
          q: { de: 'Wie groß ist 1 + 2 + 3 + … + 20?', zh: '1 + 2 + 3 + … + 20 等于多少？', en: 'What is 1 + 2 + 3 + … + 20?' },
          options: [{ de: '200', zh: '200', en: '200' }, { de: '210', zh: '210', en: '210' }, { de: '420', zh: '420', en: '420' }],
          answer: 1,
          explain: { de: 'Zwei Treppen ergeben 20 × 21 = 420; eine ist die Hälfte: 210.', zh: '两个台阶拼成 20 × 21 = 420；一个台阶是一半：210。', en: 'Two staircases make 20 × 21 = 420; one is half of it: 210.' }
        },
        {
          q: { de: 'Wie groß ist 1² + 2² + … + 10²?', zh: '1² + 2² + … + 10² 等于多少？', en: 'What is 1² + 2² + … + 10²?' },
          options: [{ de: '385', zh: '385', en: '385' }, { de: '550', zh: '550', en: '550' }, { de: '2310', zh: '2310', en: '2310' }],
          answer: 0,
          explain: { de: 'Sechs Pyramiden füllen 10 × 11 × 21 = 2310 Würfel; eine Pyramide hat davon ein Sechstel: 385. (550 wäre 10 · 55, also zehnmal die Summe 1 + … + 10.)', zh: '六座金字塔填满 10 × 11 × 21 = 2310 个方块；一座是其中的六分之一：385。（550 是 10 × 55，即 1 + … + 10 的十倍。）', en: 'Six pyramids fill 10 × 11 × 21 = 2310 cubes; one pyramid is a sixth of that: 385. (550 would be 10 · 55, ten times the sum 1 + … + 10.)' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ungerade Zahlen sind Winkel, die ein Quadrat wachsen lassen: 1 + 3 + … + (2n − 1) = n².</li><li>Zwei gleiche Treppen ergeben ein Rechteck: 1 + 2 + … + n = n(n + 1) / 2.</li><li>Sechs gleiche Stufenpyramiden ergeben einen Quader: 1² + … + n² = n(n + 1)(2n + 1) / 6.</li><li>Der Trick ist jedes Mal derselbe: mehrere Kopien so zusammenlegen, dass eine Form entsteht, deren Größe man sofort kennt.</li></ul>',
        zh: '**小结**\n\n<ul><li>奇数是让正方形长大的直角：1 + 3 + … + (2n − 1) = n²。</li><li>两个一样的台阶拼成长方形：1 + 2 + … + n = n(n + 1) / 2。</li><li>六座一样的阶梯金字塔拼成长方体：1² + … + n² = n(n + 1)(2n + 1) / 6。</li><li>每次的诀窍都一样：把几个副本拼成一个形状，而这个形状的大小一眼就知道。</li></ul>',
        en: '**Summary**\n\n<ul><li>Odd numbers are angles that make a square grow: 1 + 3 + … + (2n − 1) = n².</li><li>Two equal staircases make a rectangle: 1 + 2 + … + n = n(n + 1) / 2.</li><li>Six equal stepped pyramids make a cuboid: 1² + … + n² = n(n + 1)(2n + 1) / 6.</li><li>The trick is the same each time: put several copies together so that they form a shape whose size you know at once.</li></ul>'
      }
    }
  ]
});
