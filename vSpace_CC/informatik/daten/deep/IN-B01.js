/* IN-B01 · Wissen: Binärzahlen */
Lab.deep({
  id: 'IN-B01',
  lead: {
    de: 'Computer rechnen im Zweiersystem, weil sich „an“ und „aus“ besonders sicher unterscheiden lassen. Mit jeder weiteren Stelle verdoppelt sich, was man damit ausdrücken kann.',
    zh: '计算机使用二进制，因为“开”和“关”特别容易可靠地区分。每多一位，能表达的东西就翻一倍。',
    en: 'Computers calculate in the binary system because "on" and "off" are especially easy to tell apart. With each additional place, what you can express with it doubles.'
  },
  seen: {
    de: 'Die Lampen hatten die Werte 16, 8, 4, 2 und 1. So viele Muster gibt es:\n\n<table><tr><th>Lampen (Bit)</th><th>Muster</th><th>größte Zahl</th></tr><tr><td>1</td><td>2</td><td>1</td></tr><tr><td>4</td><td>16</td><td>15</td></tr><tr><td>5</td><td>32</td><td>31</td></tr><tr><td>8</td><td>256</td><td>255</td></tr></table>',
    zh: '这些灯的值是 16、8、4、2 和 1。图案的数量：\n\n<table><tr><th>灯（比特）</th><th>图案数</th><th>最大的数</th></tr><tr><td>1</td><td>2</td><td>1</td></tr><tr><td>4</td><td>16</td><td>15</td></tr><tr><td>5</td><td>32</td><td>31</td></tr><tr><td>8</td><td>256</td><td>255</td></tr></table>',
    en: 'The lamps had the values 16, 8, 4, 2 and 1. This is how many patterns there are:\n\n<table><tr><th>lamps (bits)</th><th>patterns</th><th>largest number</th></tr><tr><td>1</td><td>2</td><td>1</td></tr><tr><td>4</td><td>16</td><td>15</td></tr><tr><td>5</td><td>32</td><td>31</td></tr><tr><td>8</td><td>256</td><td>255</td></tr></table>'
  },
  why: {
    de: '**Warum nehmen wir sonst zehn Ziffern?** Weil wir zehn Finger haben. In 352 ist die 5 fünfzig wert, denn jede Stelle zählt zehnmal so viel wie die rechts daneben. Im Zweiersystem ist es genauso, nur mit zwei statt zehn: 1, 2, 4, 8, 16.\n\n**Warum baut man keinen Computer mit zehn Stufen?** Man hat es versucht. Zehn verschiedene Spannungen verwechselt ein Schalter aber leicht, wenn er warm wird oder ein Kabel stört. „Viel“ und „fast nichts“ verwechselt er nicht.\n\n**Wie werden Zahlen übersetzt?** Such die größte Lampe, die in die Zahl passt, zieh sie ab und mach mit dem Rest weiter. Bei 21: 16 passt, Rest 5. 8 passt nicht. 4 passt, Rest 1. 2 passt nicht. 1 passt. Ergebnis: 10101.\n\n**Wie speichert man ein Foto?** Es besteht aus Millionen Punkten. Für jeden Punkt merkt sich das Handy drei Zahlen von 0 bis 255: wie viel Rot, Grün und Blau. Das ist je ein [[byte|Byte]].\n\n**Und Buchstaben?** Dafür gibt es eine Liste, auf die sich die ganze Welt geeinigt hat: **Unicode**. A hat die Nummer 65, das chinesische Zeichen 中 die Nummer 20 013, und auch jedes Emoji hat eine. Ein Handy verschickt also nie ein Bild vom lachenden Gesicht, sondern nur dessen Nummer. Darum sieht dasselbe Emoji auf zwei Handys verschieden aus.\n\n**Wie speichert man Musik?** Man misst 44 100-mal pro Sekunde, wie weit die Membran des Mikrofons ausgelenkt ist, und schreibt jedes Mal eine Zahl auf. Beim Abspielen bewegt der Lautsprecher sich nach diesen Zahlen. Eine Minute Musik in Stereo braucht so etwa 10 Megabyte, als MP3 nur rund 1 Megabyte, weil man Unhörbares weglässt.\n\n**Wer hat das erfunden?** Der Gelehrte Leibniz beschrieb 1703 in Hannover das Rechnen mit 0 und 1. Begeistert entdeckte er, dass die uralten Zeichen des chinesischen Yijing ähnlich gebaut sind: aus ganzen und unterbrochenen Strichen.\n\n**Was bedeuten Kilo, Mega und Giga?** Ein Kilobyte sind 1000 Byte, ein Megabyte eine Million, ein Gigabyte eine Milliarde. Eine Seite Text braucht etwa 2 Kilobyte, ein Handyfoto rund 3 Megabyte.',
    zh: '**我们平时为什么用十个数字？** 因为我们有十根手指。在 352 里，5 代表五十，因为每一位都是右边一位的十倍。二进制也一样，只是用二代替十：1、2、4、8、16。\n\n**为什么不造用十个等级的计算机？** 有人试过。可是如果开关发热或线路受干扰，十种不同的电压很容易弄混，而“很多”和“几乎没有”不会弄混。\n\n**怎样换算？** 找出能放进这个数的最大的灯，减去它，再用余数继续。以 21 为例：16 放得下，余 5；8 放不下；4 放得下，余 1；2 放不下；1 放得下。结果：10101。\n\n**怎样存储一张照片？** 照片由几百万个点组成。对每个点，手机记住三个 0 到 255 之间的数：红、绿、蓝各多少，每个就是一个[[byte|字节]]。\n\n**字母呢？** 有一份全世界约定好的清单：**Unicode**。A 的编号是 65，汉字“中”的编号是 20 013，每个表情符号也有编号。所以手机发送的从来不是笑脸的图片，只是它的编号。因此同一个表情在两部手机上看起来会不一样。\n\n**怎样存储音乐？** 每秒测量 44 100 次话筒的膜偏离了多少，每次记下一个数。播放时，扬声器就按这些数来振动。一分钟立体声音乐大约需要 10 MB，MP3 只要 1 MB 左右，因为去掉了听不见的部分。\n\n**这是谁发明的？** 学者莱布尼茨 1703 年在汉诺威描述了用 0 和 1 计算的方法。他惊喜地发现，中国古老的《易经》符号结构很相似：由完整的和断开的线组成。\n\n**千、兆、吉是什么意思？** 1 KB 是 1000 字节，1 MB 是一百万字节，1 GB 是十亿字节。一页文字大约 2 KB，一张手机照片大约 3 MB。',
    en: '**Why do we normally use ten digits?** Because we have ten fingers. In 352 the 5 is worth fifty, because each place counts ten times as much as the one to its right. In the binary system it is the same, only with two instead of ten: 1, 2, 4, 8, 16.\n\n**Why not build a computer with ten levels?** People have tried. But a switch easily confuses ten different voltages when it gets warm or a cable causes interference. It does not confuse "a lot" and "almost nothing".\n\n**How are numbers translated?** Find the largest lamp that fits into the number, subtract it and go on with the rest. For 21: 16 fits, 5 left. 8 does not fit. 4 fits, 1 left. 2 does not fit. 1 fits. Result: 10101.\n\n**How do you store a photo?** It consists of millions of dots. For each dot the phone remembers three numbers from 0 to 255: how much red, green and blue. Each of these is one [[byte|byte]].\n\n**And letters?** For these there is a list the whole world has agreed on: **Unicode**. A has the number 65, the Chinese character 中 the number 20,013, and every emoji has one too. So a phone never sends a picture of the laughing face, only its number. That is why the same emoji looks different on two phones.\n\n**How do you store music?** 44,100 times a second you measure how far the membrane of the microphone is displaced, and each time you write down a number. On playback the loudspeaker moves according to these numbers. A minute of music in stereo needs about 10 megabytes this way, as an MP3 only around 1 megabyte, because what cannot be heard is left out.\n\n**Who invented this?** The scholar Leibniz described calculating with 0 and 1 in Hanover in 1703. He was delighted to discover that the ancient signs of the Chinese Yijing are built in a similar way: from whole and broken lines.\n\n**What do kilo, mega and giga mean?** A kilobyte is 1000 bytes, a megabyte a million, a gigabyte a billion. A page of text needs about 2 kilobytes, a phone photo around 3 megabytes.'
  },
  formula: {
    intro: { de: 'Wie viel ist eine Binärzahl wert?', zh: '一个二进制数等于多少？', en: 'How much is a binary number worth?' },
    eq: { de: 'Zahl = Summe der Stellenwerte mit einer 1', zh: '数值 = 所有写着 1 的数位的值之和', en: 'number = sum of the place values with a 1' },
    read: {
      de: 'Schreib von rechts die Werte 1, 2, 4, 8, … unter die Ziffern und addiere die, über denen eine 1 steht.',
      zh: '从右边起在各位下面写上 1、2、4、8……，把上面是 1 的加起来。',
      en: 'Starting from the right, write the values 1, 2, 4, 8, … below the digits and add those with a 1 above them.'
    },
    symbols: [
      [
        { de: 'Stellenwert', zh: '位值', en: 'place value' },
        { de: 'ganz rechts 1, nach links immer doppelt so viel', zh: '最右边是 1，向左每次翻倍', en: '1 at the far right, twice as much with each step to the left' }
      ]
    ],
    example: {
      de: 'Was ist 101101?\n\n1. Stellenwerte: 32, 16, 8, 4, 2, 1\n\n2. Mit einer 1: 32, 8, 4, 1\n\n3. Summe: 32 + 8 + 4 + 1 = 45\n\nProbe rückwärts: 45 − 32 = 13, 13 − 8 = 5, 5 − 4 = 1, 1 − 1 = 0. Stimmt.',
      zh: '101101 是多少？\n\n1. 位值：32、16、8、4、2、1\n\n2. 写着 1 的：32、8、4、1\n\n3. 求和：32 + 8 + 4 + 1 = 45\n\n反过来检验：45 − 32 = 13，13 − 8 = 5，5 − 4 = 1，1 − 1 = 0。正确。',
      en: 'What is 101101?\n\n1. Place values: 32, 16, 8, 4, 2, 1\n\n2. With a 1: 32, 8, 4, 1\n\n3. Sum: 32 + 8 + 4 + 1 = 45\n\nChecking backwards: 45 − 32 = 13, 13 − 8 = 5, 5 − 4 = 1, 1 − 1 = 0. Correct.'
    }
  },
  mistakes: [
    {
      claim: { de: '„10 ist immer zehn.“', zh: '“10 总是十。”', en: '"10 is always ten."' },
      fix: {
        de: 'Im Zweiersystem bedeutet 10 zwei. Man muss dazusagen, welches System gemeint ist.',
        zh: '在二进制里 10 表示二。必须说明用的是哪种进制。',
        en: 'In the binary system 10 means two. You have to say which system is meant.'
      }
    },
    {
      claim: { de: '„Mit 8 Bit ist die größte Zahl 256.“', zh: '“8 个比特最大能表示 256。”', en: '"With 8 bits the largest number is 256."' },
      fix: {
        de: 'Es gibt 256 Muster, aber eines davon ist die 0. Die größte Zahl ist 255.',
        zh: '有 256 种图案，但其中一种是 0，所以最大的数是 255。',
        en: 'There are 256 patterns, but one of them is 0. The largest number is 255.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Bit, doppelt so viele Muster.“', zh: '“比特数加倍，图案数也加倍。”', en: '"Twice as many bits, twice as many patterns."' },
      fix: {
        de: 'Schon ein Bit mehr verdoppelt. Von 4 auf 8 Bit wächst die Zahl von 16 auf 256.',
        zh: '只要多一个比特就翻倍了。从 4 个到 8 个比特，数量从 16 增加到 256。',
        en: 'Just one bit more doubles it. From 4 to 8 bits the number grows from 16 to 256.'
      }
    }
  ],
  life: {
    de: '**Mit Fingern zählen.** Gib dem Daumen den Wert 1, dem Zeigefinger 2, dann 4, 8 und 16. Mit einer Hand kommst du bis 31, mit beiden bis 1023.\n\n**Geheimnachricht.** Zwei Taschenlampen, an und aus: Mit fünf Bit pro Buchstabe könnt ihr euch das ganze Alphabet zublinken.\n\n**Strichcodes.** Auch der QR-Code ist binär: Schwarz ist 1, Weiß ist 0.\n\n**Warum 64, 128, 256 Gigabyte?** Speicher wird in Verdopplungen gebaut. Deshalb begegnen dir diese Zahlen in jedem Handyladen.',
    zh: '**用手指数数。** 拇指是 1，食指是 2，然后是 4、8、16。一只手能数到 31，两只手能数到 1023。\n\n**秘密信号。** 两支手电筒，开和关：每个字母用五个比特，你们就能闪出整个字母表。\n\n**条码。** 二维码也是二进制：黑色是 1，白色是 0。\n\n**为什么是 64、128、256 GB？** 存储器按翻倍来制造，所以每家手机店里都能见到这些数字。',
    en: '**Counting with fingers.** Give the thumb the value 1, the index finger 2, then 4, 8 and 16. With one hand you get to 31, with both to 1023.\n\n**Secret message.** Two torches, on and off: with five bits per letter you can blink the whole alphabet to each other.\n\n**Barcodes.** The QR code is binary too: black is 1, white is 0.\n\n**Why 64, 128, 256 gigabytes?** Memory is built in doublings. That is why you meet these numbers in every phone shop.'
  },
  quiz: [
    {
      q: { de: 'Wie schreibt man 19 im Zweiersystem?', zh: '19 用二进制怎么写？', en: 'How do you write 19 in binary?' },
      options: [{ de: '11001', zh: '11001', en: '11001' }, { de: '10011', zh: '10011', en: '10011' }, { de: '10101', zh: '10101', en: '10101' }],
      answer: 1,
      explain: { de: '16 + 2 + 1 = 19, also 1 0 0 1 1.', zh: '16 + 2 + 1 = 19，即 1 0 0 1 1。', en: '16 + 2 + 1 = 19, that is 1 0 0 1 1.' }
    },
    {
      q: { de: 'Hängt man an eine Binärzahl rechts eine 0 an, wird sie …', zh: '在一个二进制数右边添一个 0，它会……', en: 'If you add a 0 at the right of a binary number, it becomes …' },
      options: [
        { de: 'doppelt so groß', zh: '变成两倍', en: 'twice as large' },
        { de: 'zehnmal so groß', zh: '变成十倍', en: 'ten times as large' },
        { de: 'um 1 größer', zh: '增加 1', en: 'larger by 1' }
      ],
      answer: 0,
      explain: {
        de: 'Jede 1 rückt um eine Stelle nach links. Beispiel: 11 ist 3, 110 ist 6.',
        zh: '每个 1 都向左移一位。例：11 是 3，110 是 6。',
        en: 'Every 1 moves one place to the left. Example: 11 is 3, 110 is 6.'
      }
    },
    {
      q: {
        de: 'Ein Bild hat 1000 Bildpunkte mit je 3 Byte. Wie viel Speicher braucht es ohne Tricks?',
        zh: '一张图有 1000 个像素，每个 3 字节。不做压缩需要多少存储空间？',
        en: 'A picture has 1000 pixels with 3 bytes each. How much memory does it need without any tricks?'
      },
      options: [{ de: '1003 Byte', zh: '1003 字节', en: '1003 bytes' }, { de: '333 Byte', zh: '333 字节', en: '333 bytes' }, { de: '3000 Byte', zh: '3000 字节', en: '3000 bytes' }],
      answer: 2,
      explain: { de: '1000 · 3 = 3000 Byte, also 3 Kilobyte.', zh: '1000 · 3 = 3000 字节，即 3 KB。', en: '1000 · 3 = 3000 bytes, that is 3 kilobytes.' }
    }
  ],
  ledger: [
    { v: 45, calc: () => parseInt('101101', 2), note: '' },
    { v: 21, calc: () => parseInt('10101', 2), note: '' },
    { v: 19, calc: () => parseInt('10011', 2), note: '' },
    { v: 1023, calc: () => 2 ** 10 - 1, note: '' },
    { v: 20013, calc: () => '中'.codePointAt(0), note: '' },
    { v: 10.6, calc: () => 44100 * 2 * 2 * 60 / 1e6, note: 'text: about 10' }
  ]
});
