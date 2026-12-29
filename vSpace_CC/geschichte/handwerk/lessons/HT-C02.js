/* HT-C02 · Der Telegraf: Nachrichten so schnell wie Strom / 电报：和电一样快的消息 / The telegraph: messages as fast as electricity */
Lab.lesson({
  id: 'HT-C02',
  requires: [{ src: 'sims/telegraf3d.js', module: true }],
  sim: () => Sims.telegraf3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'morse', c: 'a', hide: true, locked: ['c'] },
      text: {
        de: 'Jahrtausendelang war eine Nachricht nur so schnell wie ein Pferd oder ein Schiff. Am **24. Mai 1844** schickte **Samuel Morse** eine Botschaft über einen Draht von Washington nach Baltimore, rund 60 km weit. Sie war sofort da.\n\nDas Prinzip: Wer links die Taste drückt, schließt einen Stromkreis. Rechts zieht ein Elektromagnet einen Hebel an, und es klickt.',
        zh: '几千年来，消息最快也只能和马、船一样快。**1844 年 5 月 24 日**，**萨缪尔·莫尔斯**通过一根导线，把一句话从华盛顿发到约 60 km 外的巴尔的摩，立刻就到了。\n\n原理是：左边按下电键，电路接通；右边的电磁铁吸动小杠杆，发出“咔嗒”声。',
        en: 'For thousands of years a message was only as fast as a horse or a ship. On **24 May 1844** **Samuel Morse** sent a message through a wire from Washington to Baltimore, about 60 km away. It was there at once.\n\nThe principle: whoever presses the key on the left closes a circuit. On the right an electromagnet pulls a lever, and it clicks.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'morse', c: 'e', hide: true, locked: ['c'] },
      text: {
        de: 'Ein Draht kennt nur „Strom an“ und „Strom aus“. Jeder Buchstabe wird deshalb zu kurzen und langen Zeichen. Der Code soll englische Texte möglichst **schnell** übertragen. Welcher Buchstabe bekommt das kürzeste Zeichen?',
        zh: '导线只有“通电”和“断电”两种状态，所以每个字母都变成长短信号。这套编码要尽可能**快**地传送英文。哪个字母该用最短的信号？',
        en: 'A wire knows only "current on" and "current off". So every letter becomes short and long signs. The code is to send English texts as **quickly** as possible. Which letter gets the shortest sign?'
      },
      options: [
        { de: 'A, weil es im Alphabet vorn steht', zh: 'A，因为它排在字母表第一位', en: 'A, because it comes first in the alphabet' },
        { de: 'Q, weil es selten ist', zh: 'Q，因为它很少见', en: 'Q, because it is rare' },
        { de: 'E, weil es am häufigsten vorkommt', zh: 'E，因为它出现得最多', en: 'E, because it is the most frequent' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'morse', c: 't', reset: true },
      text: { de: 'Vergleiche **E** und **Q**.', zh: '比较 **E** 和 **Q**。', en: 'Compare **E** and **Q**.' },
      goal: s => s.seen.includes('m:e') && s.seen.includes('m:q'),
      done: {
        de: 'E dauert 1 Takt, Q dauert 13. Häufiges kurz, Seltenes lang: So wird der ganze Text kürzer. Mit derselben Idee packen Computer heute Dateien klein.',
        zh: 'E 只要 1 拍，Q 要 13 拍。常用的短，少用的长，整篇文字就变短了。今天电脑压缩文件，用的也是这个想法。',
        en: 'E takes 1 unit, Q takes 13. Frequent things short, rare things long: this makes the whole text shorter. Computers use the same idea today to pack files.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'leitung', l: 100, hide: true, locked: ['l'] },
      text: {
        de: 'Die Batterie bleibt gleich, aber die Leitung wird **länger**. Der Draht hat auf jedem Kilometer denselben Widerstand. Was geschieht mit dem Strom?',
        zh: '电池不变，线路变**长**。导线每一千米的电阻都相同。电流会怎样？',
        en: 'The battery stays the same but the line gets **longer**. The wire has the same resistance on every kilometre. What happens to the current?'
      },
      options: [
        { de: 'Er wird schwächer.', zh: '变弱。', en: 'It gets weaker.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird stärker.', zh: '变强。', en: 'It gets stronger.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'leitung', l: 60, reset: true },
      text: {
        de: 'Der Magnet braucht im Modell **20 mA**. Finde die **längste** Leitung, die noch klickt, und die erste, die still bleibt.',
        zh: '模型里，电磁铁需要 **20 mA**。找出还能“咔嗒”响的**最长**线路，以及第一条没动静的线路。',
        en: 'In the model the magnet needs **20 mA**. Find the **longest** line that still clicks and the first one that stays silent.'
      },
      goal: s => s.seen.includes('l:180') && s.seen.includes('l:200'),
      done: {
        de: '180 km klappt gerade noch, 200 km nicht mehr. Mehr Batterien helfen, aber nur begrenzt: Im echten Draht geht auf langen Strecken auch Strom durch nasse Masten und schlechte Isolierung verloren.',
        zh: '180 km 刚好可以，200 km 就不行了。多加电池有用，但有限：真实线路很长时，电流还会从潮湿的电线杆和不好的绝缘处漏掉。',
        en: '180 km just works, 200 km no longer does. More batteries help, but only up to a point: in a real wire current is also lost over long distances through wet poles and poor insulation.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'relais', k: 0, hide: true, locked: ['k'] },
      text: {
        de: 'Ein **Relais** ist ein Elektromagnet, der den Schalter für einen neuen Stromkreis mit eigener Batterie schließt. Die Strecke misst **600 km**, ein Abschnitt darf höchstens **180 km** lang sein. Wie viele Relais braucht man bei gleich langen Abschnitten mindestens?',
        zh: '**中继器**是一个电磁铁，它会接通一条带有自己电池的新电路。全程 **600 km**，每段最长 **180 km**。各段一样长，至少需要几个中继器？',
        en: 'A **relay** is an electromagnet that closes the switch of a new circuit with its own battery. The distance is **600 km**, a section may be **180 km** long at most. How many relays are needed at least if all sections are equally long?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'relais', k: 0, reset: true },
      text: { de: 'Baue so viele Relais ein, dass die Nachricht **ankommt**.', zh: '装上足够的中继器，让消息**送到**。', en: 'Add enough relays so that the message **arrives**.' },
      goal: s => s.seen.includes('r:3'),
      done: {
        de: '3 Relais teilen die Strecke in **4** Abschnitte von je 150 km. Jedes Relais gibt das Klicken mit frischer Kraft weiter. Aus dem Relais wurde später ein Bauteil der ersten Rechenmaschinen: ein Schalter, den ein anderer Strom bedient.',
        zh: '3 个中继器把全程分成 **4** 段，每段 150 km。每个中继器都用新的能量把“咔嗒”声传下去。后来，它还成了早期计算机的零件：一个由另一股电流控制的开关。',
        en: '3 relays divide the distance into **4** sections of 150 km each. Every relay passes the click on with fresh power. Later the relay became a part of the first computing machines: a switch operated by another current.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'relais', k: 3 },
      text: {
        de: 'Die Drähte liefen bald neben den Eisenbahnen her. Bahnhöfe meldeten einander Züge und stellten ihre Uhren gleich. Zeitungen druckten Nachrichten vom selben Tag.\n\nSogar durch den Atlantik legte man Kabel. Das von **1858** fiel nach wenigen Wochen aus, seit **1866** blieb die Verbindung bestehen. Eine Nachricht zwischen Europa und Amerika brauchte nun Minuten statt etwa zehn Tagen.\n\nMorse war nicht allein: Joseph Henry, Alfred Vail und in England Cooke und Wheatstone hatten großen Anteil.',
        zh: '电报线很快就沿着铁路延伸。车站互相通报列车，并对准时钟；报纸登出了当天的新闻。\n\n人们甚至把电缆铺过大西洋。**1858 年**的那条几周后就坏了，**1866 年**起联系才稳定下来。欧美之间的消息从大约十天缩短到几分钟。\n\n这不是莫尔斯一个人的功劳：约瑟夫·亨利、阿尔弗雷德·维尔，以及英国的库克和惠斯通，都贡献很大。',
        en: 'The wires soon ran alongside the railways. Stations announced trains to each other and set their clocks alike. Newspapers printed news of the same day.\n\nCables were even laid through the Atlantic. The one of **1858** failed after a few weeks, from **1866** on the connection lasted. A message between Europe and America now took minutes instead of about ten days.\n\nMorse was not alone: Joseph Henry, Alfred Vail and in England Cooke and Wheatstone had a large share.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Strecke wird mit 5 Relais in gleich lange Abschnitte geteilt. Wie viele Abschnitte sind es?',
            zh: '用 5 个中继器把线路等分，一共有几段？',
            en: 'A line is divided into equal sections by 5 relays. How many sections are there?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
          answer: 2,
          explain: { de: 'Es gibt immer einen Abschnitt mehr als Relais.', zh: '段数总比中继器多一。', en: 'There is always one section more than relays.' }
        },
        {
          q: {
            de: 'Woher nimmt ein Relais die Kraft für das weitergegebene Signal?',
            zh: '中继器转发信号的能量从哪里来？',
            en: 'Where does a relay get the power for the signal it passes on?'
          },
          options: [
            { de: 'aus einer eigenen Batterie', zh: '来自它自己的电池', en: 'from a battery of its own' },
            { de: 'aus dem ankommenden Strom allein', zh: '只来自传来的电流', en: 'from the arriving current alone' },
            { de: 'aus dem Klickgeräusch', zh: '来自咔嗒声', en: 'from the clicking sound' }
          ],
          answer: 0,
          explain: { de: 'Der schwache Strom bedient nur den Schalter.', zh: '微弱的电流只负责拨动开关。', en: 'The weak current only operates the switch.' }
        },
        {
          q: {
            de: 'Ein Code für eine Sprache, in der fast nur das X vorkommt: Welches Zeichen sollte X bekommen?',
            zh: '有一种语言几乎全是 X。为它设计编码，X 应该用什么信号？',
            en: 'A code for a language in which almost only X occurs: which sign should X get?'
          },
          options: [
            { de: 'ein besonders langes', zh: '特别长的', en: 'an especially long one' },
            { de: 'das kürzeste', zh: '最短的', en: 'the shortest one' },
            { de: 'Das ist für die Dauer egal.', zh: '对时长没有影响。', en: 'It makes no difference to the time.' }
          ],
          answer: 1,
          explain: { de: 'Häufige Zeichen müssen kurz sein.', zh: '常用的字符要短。', en: 'Frequent signs must be short.' }
        }
      ]
    }
  ]
});
