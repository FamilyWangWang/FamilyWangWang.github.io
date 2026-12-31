/* HT-B10 · Wissen: Der Suanpan */
Lab.deep({
  id: 'HT-B10',
  lead: {
    de: 'Der Suanpan speichert Zahlen als Lage von Perlen. Mit wenigen festen Griffen rechnet man darauf sehr schnell, ganz ohne Schrift und Strom.',
    zh: '算盘用珠子的位置来存数。靠几种固定的手法，不用纸笔也不用电，就能算得飞快。',
    en: 'The suanpan stores numbers as positions of beads. With a few fixed moves you calculate on it very fast, without writing or electricity.'
  },
  seen: {
    de: 'Jede obere Perle am Balken zählt 5, jede untere 1.\n\n<table><tr><th>oben</th><th>unten</th><th>Wert</th></tr><tr><td>1</td><td>3</td><td>8</td></tr><tr><td>2</td><td>0</td><td>10</td></tr><tr><td>1</td><td>5</td><td>10</td></tr><tr><td>2</td><td>5</td><td>15</td></tr></table>\n\n7 + 8 geht mit zwei Griffen: 2 Einer weg, 1 Zehner dazu.',
    zh: '靠梁的上珠每颗算 5，下珠每颗算 1。\n\n<table><tr><th>上珠</th><th>下珠</th><th>数值</th></tr><tr><td>1</td><td>3</td><td>8</td></tr><tr><td>2</td><td>0</td><td>10</td></tr><tr><td>1</td><td>5</td><td>10</td></tr><tr><td>2</td><td>5</td><td>15</td></tr></table>\n\n7 + 8 只要拨 2 下：个位去 2，十位进 1。',
    en: 'Each upper bead at the beam counts 5, each lower one 1.\n\n<table><tr><th>above</th><th>below</th><th>value</th></tr><tr><td>1</td><td>3</td><td>8</td></tr><tr><td>2</td><td>0</td><td>10</td></tr><tr><td>1</td><td>5</td><td>10</td></tr><tr><td>2</td><td>5</td><td>15</td></tr></table>\n\n7 + 8 takes 2 moves: 2 ones away, 1 ten added.'
  },
  why: {
    de: '**Warum überhaupt eine Fünf?** Mit einem Blick erkennt man höchstens etwa vier Dinge, ohne zu zählen. Neun gleiche Perlen müsste man abzählen. Eine Fünferperle und vier Einer sieht man sofort. Auch römische Zahlen und Strichlisten bündeln deshalb zu fünft.\n\n**Warum funktioniert der Zehner-Trick?** Wer 8 addieren will, kann ebenso gut 10 addieren und 2 wegnehmen. Das Ergebnis ist gleich. Eine 10 ist auf dem Suanpan leicht: eine einzige Perle auf dem Stab links daneben. Zu jeder Zahl gehört ein Partner, der sie zu 10 ergänzt: 9 und 1, 8 und 2, 7 und 3, 6 und 4, 5 und 5.\n\n**Und der Fünfer-Trick?** Er ist derselbe Gedanke eine Stufe kleiner. +4 heißt: die Fünferperle dazu, eine Einerperle weg.\n\n**Was, wenn der Nachbar schon 9 zeigt?** Dann geht der Übertrag weiter. Bei 97 + 8 nimmt man 2 Einer weg, am Zehnerstab wird aus +1 wieder ein Zehner-Trick: 9 weg, 1 Hunderter dazu. Heraus kommt 105.\n\n**Warum beginnt man links?** Auf Papier rechnet man von rechts. Auf dem Suanpan kann man links anfangen, so wie man eine Zahl spricht. Ein späterer Übertrag verschiebt nur eine Perle, durchstreichen muss man nichts.\n\n**Wo sind die Zwischenergebnisse?** Verschwunden. Auf den Stäben steht immer nur der aktuelle Stand. Das spart Zeit, aber einen Fehler findet man nur durch Nachrechnen. Händler rechneten deshalb oft zweimal.\n\n**Was weiß man über die Herkunft?** Vorher rechnete man in China mit **Rechenstäbchen** auf einer Fläche, ebenfalls mit Stellenwerten und leerem Platz als Null. Der Suanpan könnte daraus entstanden sein. Ein Rechenbuch von 1573 zeigt ihn als Bild, das von Cheng Dawei aus dem Jahr 1592 wurde ein großer Erfolg. In Japan entwickelte sich daraus der **Soroban**, der heute eine Perle oben und vier unten hat. Mehr braucht man für Ziffern nicht.',
    zh: '**为什么要有“五”？** 一眼不用数就能看出的东西，大约最多四个。九颗一样的珠子得慢慢数，而一颗五珠加四颗一珠，一看就明白。罗马数字和“正”字计数也是五个一组。\n\n**凑十为什么行得通？** 要加 8，也可以加 10 再减 2，结果一样。在算盘上加 10 很容易：左边一档拨一颗珠子就行。每个数都有凑成 10 的伙伴：9 和 1，8 和 2，7 和 3，6 和 4，5 和 5。\n\n**凑五呢？** 是同样的想法，只是小一级。+4 就是：拨下一颗五珠，去掉一颗一珠。\n\n**左边一档已经是 9 怎么办？** 进位就继续往左走。算 97 + 8 时，个位去 2，十位的 +1 又要凑十：去 9，百位进 1。得到 105。\n\n**为什么从左边开始？** 笔算从右边开始。打算盘可以从左边开始，就像读数的顺序。后来有进位，只要再拨一颗珠子，不用涂改。\n\n**中间结果在哪里？** 不见了。档上永远只有当前的结果。这样省时间，但算错了只能重算一遍才能发现，所以商人常常打两遍。\n\n**关于起源知道些什么？** 在此之前，中国人用**算筹**在平面上摆数，同样是位值制，用空位表示零。算盘可能由此而来。1573 年的一本珠算书里有它的图，程大位 1592 年的书则大为流行。传到日本后，演变成今天上一珠、下四珠的**日本算盘**。表示一位数字，这些就够了。',
    en: '**Why a five at all?** At a glance you can recognise at most about four things without counting. Nine equal beads would have to be counted. One five-bead and four ones are seen at once. Roman numerals and tally marks bundle in fives for the same reason.\n\n**Why does the ten trick work?** If you want to add 8 you may just as well add 10 and take away 2. The result is the same. A 10 is easy on the suanpan: one single bead on the next rod to the left. Every number has a partner that makes it up to 10: 9 and 1, 8 and 2, 7 and 3, 6 and 4, 5 and 5.\n\n**And the five trick?** It is the same idea one size smaller. +4 means: add the five-bead, take away a one-bead.\n\n**What if the neighbour already shows 9?** Then the carry moves on. For 97 + 8 you take away 2 ones, and at the tens rod the +1 becomes another ten trick: 9 away, 1 hundred added. The result is 105.\n\n**Why do you start on the left?** On paper you calculate from the right. On the suanpan you can start on the left, in the order in which you say a number. A later carry only moves a bead, nothing has to be crossed out.\n\n**Where are the intermediate results?** Gone. The rods always show only the current state. That saves time, but a mistake is found only by calculating again. So merchants often calculated twice.\n\n**What is known about the origin?** Before that people in China calculated with **counting rods** on a surface, also with place values and an empty space as zero. The suanpan may have grown out of this. An arithmetic book of 1573 shows it in a picture, and the one by Cheng Dawei from 1592 was a great success. In Japan it developed into the **soroban**, which today has one bead above and four below. More is not needed for digits.'
  },
  formula: {
    intro: { de: 'Der Wert einer Einstellung mit vier Stäben:', zh: '四档算盘上的数值：', en: 'The value of a setting with four rods:' },
    eq: 'Z = 1000·a + 100·b + 10·c + d',
    read: { de: 'Jede Ziffer mal ihren Stellenwert, alles zusammengezählt.', zh: '每个数字乘它的位值，再加起来。', en: 'Each digit times its place value, all added up.' },
    symbols: [
      [
        'a, b, c, d',
        { de: 'Ziffern der vier Stäbe, jeweils 5 · obere + untere Perlen', zh: '四档上的数字，各等于 5 × 上珠 + 下珠', en: 'digits of the four rods, each 5 · upper + lower beads' }
      ]
    ],
    example: {
      de: '1592: 1 · 1000 + 5 · 100 + 9 · 10 + 2. Für die 9 liegen eine obere und 4 untere Perlen am Balken.',
      zh: '1592：1 × 1000 + 5 × 100 + 9 × 10 + 2。数字 9 要一颗上珠和 4 颗下珠靠梁。',
      en: '1592: 1 · 1000 + 5 · 100 + 9 · 10 + 2. For the 9 one upper and 4 lower beads lie at the beam.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Suanpan rechnet für mich.“', zh: '“算盘会替我算。”', en: '“The suanpan calculates for me.”' },
      fix: {
        de: 'Er ist nur ein Speicher. Den Rechenweg führt der Mensch aus, mit gelernten Griffen.',
        zh: '它只是存数的工具。怎么算，要靠人按学会的手法来拨。',
        en: 'It is only a memory. The calculation is carried out by the person, with moves learned by heart.'
      }
    },
    {
      claim: {
        de: '„Mit 2 + 5 Perlen rechnet man auf jedem Stab bis 15, also im 16er-System.“',
        zh: '“上二下五，每档能到 15，所以算盘是十六进制。”',
        en: '“With 2 + 5 beads each rod goes up to 15, so it uses base 16.”'
      },
      fix: {
        de: 'Normalerweise ist jeder Stab eine Zehnerstelle. Bis 15 zu gehen half nur bei Gewichten mit 16 Liang und beim Zwischenspeichern.',
        zh: '平时每一档都是十进制的一位。能到 15，只是在 16 两一斤的重量计算和暂存进位时有用。',
        en: 'Normally each rod is a decimal place. Going up to 15 only helped with weights of 16 liang and for parking carries.'
      }
    },
    {
      claim: {
        de: '„Der Suanpan ist auf den Tag genau so alt wie das Buch von Xu Yue.“',
        zh: '“徐岳的书有多老，今天的算盘就有多老。”',
        en: '“The suanpan is exactly as old as the book of Xu Yue.”'
      },
      fix: {
        de: 'Das Buch erwähnt Rechnen mit Perlen. Wie das Gerät aussah, ist unbekannt. Sichere Bilder der heutigen Form sind viel jünger.',
        zh: '书里提到了珠算，但那时的器具是什么样子并不清楚。现代样式的可靠图像要晚得多。',
        en: 'The book mentions calculating with beads. What the device looked like is unknown. Certain pictures of today’s form are much younger.'
      }
    }
  ],
  life: {
    de: '**Weltkulturerbe:** Seit 2013 steht das chinesische Perlenrechnen Zhusuan auf der UNESCO-Liste des immateriellen Kulturerbes.\n\n**Im Kopf:** Wer lange übt, braucht das Gerät irgendwann nicht mehr. Man stellt sich die Perlen vor und bewegt die Finger in der Luft. Bei Wettbewerben rechnen Kinder so mehrstellige Zahlen.\n\n**Im Computer:** Auch ein Prozessor addiert mit Übertrag, nur hat jede Stelle dort bloß zwei Zustände statt zehn Ziffern.\n\n**Zum Ausprobieren:** Lege für jede Stelle einen Zettel hin, dazu Münzen: 5-Cent-Stücke als obere und 1-Cent-Stücke als untere Perlen. Rechne 47 + 38 ohne Papier.',
    zh: '**世界遗产：** 2013 年，中国珠算被列入联合国教科文组织人类非物质文化遗产名录。\n\n**心算：** 练得久了，就不再需要算盘。脑子里想着珠子，手指在空中拨动就行。比赛中，孩子们就这样算多位数。\n\n**在计算机里：** 处理器做加法也要进位，只是每一位只有两种状态，而不是十个数字。\n\n**动手试试：** 每个数位放一张纸条，用 5 分硬币当上珠，1 分硬币当下珠。不用纸笔，算一算 47 + 38。',
    en: '**World heritage:** since 2013 the Chinese bead calculation zhusuan has been on the UNESCO list of intangible cultural heritage.\n\n**In the head:** those who practise for a long time no longer need the device. They imagine the beads and move their fingers in the air. At competitions children calculate with numbers of several digits in this way.\n\n**In the computer:** a processor also adds with a carry, only each place there has just two states instead of ten digits.\n\n**Try it out:** lay out a slip of paper for each place, and coins: 5-cent coins as upper and 1-cent coins as lower beads. Calculate 47 + 38 without paper.'
  },
  quiz: [
    {
      q: {
        de: 'Auf dem Einerstab steht 3. Du addierst 4. Welcher Griff ist richtig?',
        zh: '个位上是 3，要加 4。哪种拨法对？',
        en: 'The ones rod shows 3. You add 4. Which move is correct?'
      },
      options: [
        { de: 'Fünferperle dazu, eine Einerperle weg', zh: '拨下五珠，去一颗一珠', en: 'five-bead on, one one-bead off' },
        { de: 'Fünferperle dazu, vier Einerperlen weg', zh: '拨下五珠，去四颗一珠', en: 'five-bead on, four one-beads off' },
        { de: 'Fünferperle dazu, eine Einerperle dazu', zh: '拨下五珠，再加一颗一珠', en: 'five-bead on, one one-bead on' }
      ],
      answer: 0,
      explain: { de: '3 + 5 − 1 = 7.', zh: '3 + 5 − 1 = 7。', en: '3 + 5 − 1 = 7.' }
    },
    {
      q: {
        de: 'Was ist 47 + 38, und wie viele Einerperlen und Fünferperlen liegen am Ende auf dem Einerstab am Balken, wenn jeder Stab eine Ziffer zeigt und man mit so wenigen Perlen wie möglich auskommt?',
        zh: '47 + 38 等于多少？如果每档只表示一个数字，并且用的珠子尽量少，最后个位上靠梁的是哪些珠子？',
        en: 'What is 47 + 38, and which beads lie at the beam of the ones rod in the end, if each rod shows one digit and as few beads as possible are used?'
      },
      options: [
        { de: '85, fünf Einerperlen', zh: '85，五颗一珠', en: '85, five one-beads' },
        { de: '75, eine Fünferperle', zh: '75，一颗五珠', en: '75, one five-bead' },
        { de: '85, eine Fünferperle', zh: '85，一颗五珠', en: '85, one five-bead' }
      ],
      answer: 2,
      explain: {
        de: '7 + 8 = 15: Die 5 bleibt, der Zehner wandert nach links. 4 + 3 + 1 = 8.',
        zh: '7 + 8 = 15：留下 5，十进到左边。4 + 3 + 1 = 8。',
        en: '7 + 8 = 15: the 5 stays, the ten moves left. 4 + 3 + 1 = 8.'
      }
    },
    {
      q: {
        de: 'Warum ist der japanische Soroban mit 1 + 4 Perlen nicht schlechter für Dezimalzahlen?',
        zh: '日本算盘只有上一下四，为什么算十进制数并不差？',
        en: 'Why is the Japanese soroban with 1 + 4 beads no worse for decimal numbers?'
      },
      options: [
        { de: 'Er hat mehr Stäbe.', zh: '它的档更多。', en: 'It has more rods.' },
        { de: 'Eine Ziffer ist höchstens 9, und 5 + 4 = 9.', zh: '一位数字最大是 9，而 5 + 4 = 9。', en: 'A digit is at most 9, and 5 + 4 = 9.' },
        { de: 'Er rechnet ohne Übertrag.', zh: '它不用进位。', en: 'It works without a carry.' }
      ],
      answer: 1,
      explain: { de: 'Mehr Perlen braucht keine Dezimalstelle.', zh: '十进制的一位用不着更多珠子。', en: 'No decimal place needs more beads.' }
    }
  ],
  ledger: [
    { v: 8, calc: () => 5 * 1 + 3, note: '' },
    { v: 10, calc: () => 5 * 2, note: '' },
    { v: 15, calc: () => 5 * 2 + 5, note: '' },
    { v: 105, calc: () => 97 + 8, note: '' },
    { v: 1592, calc: () => 1000 + 500 + 90 + 2, note: '' },
    { v: 85, calc: () => 47 + 38, note: '' },
    { v: 7, calc: () => 3 + 5 - 1, note: '' },
    { v: 9, calc: () => 5 + 4, note: '' }
  ]
});
