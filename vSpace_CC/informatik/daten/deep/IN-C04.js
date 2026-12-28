/* IN-C04 · Wissen: Kompression */
Lab.deep({
  id: 'IN-C04',
  lead: {
    de: 'Daten lassen sich verkleinern, weil fast alles, was Menschen aufschreiben, vorhersehbar ist. Was häufig vorkommt, bekommt einen kurzen Code. Was der Empfänger sich denken kann, lässt man weg.',
    zh: '数据能变小，是因为人写下的东西几乎都有规律可循。常出现的用短编码，接收者自己能推出来的就省掉。',
    en: 'Data can be made smaller because almost everything people write down is predictable. What occurs often gets a short code. What the receiver can work out is left out.'
  },
  seen: {
    de: 'Das Wort ANANASBANANE in zwei Codes:\n\n<table><tr><th>Buchstabe</th><th>kommt vor</th><th>fester Code</th><th>Huffman-Code</th></tr><tr><td>A</td><td>5-mal</td><td>3 Bit</td><td>1 Bit</td></tr><tr><td>N</td><td>4-mal</td><td>3 Bit</td><td>2 Bit</td></tr><tr><td>B</td><td>1-mal</td><td>3 Bit</td><td>3 Bit</td></tr><tr><td>E und S</td><td>je 1-mal</td><td>3 Bit</td><td>4 Bit</td></tr><tr><td><b>zusammen</b></td><td>12</td><td>36 Bit</td><td>24 Bit</td></tr></table>\n\nUnd 10010101 ließ sich ohne Lücken nur als ANAS lesen.',
    zh: 'ANANASBANANE 这个词的两种编码：\n\n<table><tr><th>字母</th><th>出现</th><th>定长编码</th><th>哈夫曼编码</th></tr><tr><td>A</td><td>5 次</td><td>3 比特</td><td>1 比特</td></tr><tr><td>N</td><td>4 次</td><td>3 比特</td><td>2 比特</td></tr><tr><td>B</td><td>1 次</td><td>3 比特</td><td>3 比特</td></tr><tr><td>E 和 S</td><td>各 1 次</td><td>3 比特</td><td>4 比特</td></tr><tr><td><b>合计</b></td><td>12</td><td>36 比特</td><td>24 比特</td></tr></table>\n\n而 10010101 即使没有间隔，也只能读成 ANAS。',
    en: 'The word ANANASBANANE in two codes:\n\n<table><tr><th>letter</th><th>occurs</th><th>fixed code</th><th>Huffman code</th></tr><tr><td>A</td><td>5 times</td><td>3 bits</td><td>1 bit</td></tr><tr><td>N</td><td>4 times</td><td>3 bits</td><td>2 bits</td></tr><tr><td>B</td><td>1 time</td><td>3 bits</td><td>3 bits</td></tr><tr><td>E and S</td><td>1 time each</td><td>3 bits</td><td>4 bits</td></tr><tr><td><b>together</b></td><td>12</td><td>36 bits</td><td>24 bits</td></tr></table>\n\nAnd 10010101 could be read without gaps only as ANAS.'
  },
  why: {
    de: '**Woher kommt die Idee mit den kurzen Codes?** Vom Telegrafen. Im Morsealphabet ist das häufige E nur ein Punkt, das seltene Q dagegen vier Zeichen lang. Samuel Morses Mitarbeiter soll dafür in einer Druckerei gezählt haben, wie viele Bleibuchstaben von jeder Sorte im Kasten lagen.\n\n**Warum braucht Morse Pausen und unser Code nicht?** Beim Morsen ist E (Punkt) der Anfang von A (Punkt, Strich). Ohne Pause wüsste man nicht, ob das E schon fertig ist. Im Baum sitzt jeder Buchstabe am Ende eines Astes. Unterwegs kommt man nie an einem anderen vorbei. Darum ist nach jedem Buchstaben von selbst klar, dass er zu Ende ist.\n\n**Warum verbindet man die seltensten zuerst?** Jede Verbindung macht die Codes aller Buchstaben darunter um 1 Bit länger. Diesen Schaden sollen möglichst wenige Buchstaben tragen. Also nimmt man jedes Mal die beiden Stücke mit der kleinsten Häufigkeit.\n\n**Ist das Ergebnis wirklich das beste?** Ja, wenn jeder Buchstabe eine ganze Zahl von Bits bekommt. David Huffman bewies es 1951 als Student. Sein Professor hatte ihm die Wahl gelassen: Prüfung schreiben oder dieses Rätsel lösen. Er wusste nicht, dass selbst der Professor daran gescheitert war.\n\n**Wie weiß der Empfänger, welcher Baum gilt?** Man muss ihn mitschicken oder vorher vereinbaren. Bei zwölf Buchstaben würde der Baum mehr Platz brauchen, als wir sparen. Bei einem ganzen Buch fällt er nicht ins Gewicht.\n\n**Was macht eine ZIP-Datei noch?** Sie sucht Wiederholungen. Statt ANAN schreibt sie „AN, und noch einmal die letzten 2“. In einem langen Text kommen Wörter wie „und“ oder „nicht“ hundertfach vor und werden zu kurzen Rückverweisen. Erst danach folgt der Huffman-Code. Ein Text schrumpft so etwa auf ein Drittel.\n\n**Kann man eine ZIP-Datei noch einmal zippen?** Man kann, aber es bringt nichts. In der ersten Runde sind alle Regelmäßigkeiten verschwunden. Was übrig bleibt, sieht aus wie gewürfelt, und Gewürfeltes lässt sich nicht verkleinern.\n\n**Gibt es ein Verfahren, das jede Datei kleiner macht?** Nein, das kann man sogar beweisen. Es gibt 8 verschiedene Dateien mit 3 Bit, aber nur 7 kürzere, wenn man die leere mitzählt. Mindestens zwei würden also zur selben kleinen Datei, und beim Auspacken wüsste niemand, welche gemeint war.\n\n**Was lässt MP3 weg?** Direkt nach einem lauten Paukenschlag hörst du leise Töne nicht. Neben einem kräftigen Ton geht ein schwacher mit fast gleicher Höhe unter. Solche Töne speichert MP3 nur grob oder gar nicht. Übrig bleibt etwa ein Zehntel der Daten.\n\n**Und Videos?** Zwei aufeinanderfolgende Bilder sind fast gleich. Also speichert man nur ab und zu ein ganzes Bild und dazwischen, was sich bewegt hat: „Dieses Stück ist 5 Pixel nach links gerutscht.“ Wenn die Übertragung stockt, siehst du manchmal, wie sich Klötzchen aus dem alten Bild über das neue schieben.\n\n**Gibt es eine Grenze?** Ja. Claude Shannon fand 1948 eine Formel dafür, wie viel [[bit|Bit]] echte Überraschung in einer Nachricht steckt. Er nannte sie **Entropie**. Weiter kann man ohne Verlust im Durchschnitt nicht zusammendrücken.\n\n**Was hat das mit KI zu tun?** Wer das nächste Wort gut vorhersagen kann, braucht wenige Bits, um es mitzuteilen. Gutes Vorhersagen und gute [[kompression|Kompression]] sind also dieselbe Fähigkeit.',
    zh: '**短编码的想法从哪里来？** 来自电报。莫尔斯电码里，常见的 E 只是一个点，少见的 Q 却有四个符号。据说莫尔斯的合作者为此到印刷厂去数过，字盘里每种铅字各有多少。\n\n**为什么莫尔斯电码需要停顿，我们的编码却不用？** 莫尔斯电码里，E（点）是 A（点、划）的开头。没有停顿，就不知道 E 是否已经结束。在树上，每个字母都在树枝的末端，路上不会经过别的字母。所以每个字母读完时，自然就知道它结束了。\n\n**为什么先合并最少见的？** 每合并一次，下面所有字母的编码都变长 1 比特。这个损失应当由出现最少的字母来承担。所以每次都取出现次数最小的两块。\n\n**结果真的最好吗？** 是的，只要每个字母用整数个比特。大卫·哈夫曼 1951 年做学生时证明了这一点。教授让大家选择：参加考试，或者解这道难题。他当时并不知道，连教授自己也没解出来。\n\n**接收者怎么知道用哪棵树？** 必须一起寄去，或者事先约好。对十二个字母来说，树占的地方比省下的还多。对整本书来说，它就微不足道了。\n\n**ZIP 文件还做了什么？** 它寻找重复。它不写 ANAN，而写“AN，再重复前面 2 个”。长文章里“和”“不是”这样的词会出现几百次，都变成短短的回指。之后才用哈夫曼编码。一篇文章大约能缩到三分之一。\n\n**ZIP 文件能再压缩一次吗？** 可以，但没有用。第一遍已经把所有规律用掉了。剩下的看起来像掷骰子掷出来的，而随机的东西是压不小的。\n\n**有没有能把每个文件都变小的方法？** 没有，这甚至可以证明。3 比特的文件有 8 种，而更短的文件连空文件在内只有 7 种。所以至少有两个文件会变成同一个小文件，解压时谁也不知道原来是哪个。\n\n**MP3 省掉了什么？** 响亮的鼓声刚过，你听不到轻的声音。强音旁边，音高相近的弱音会被淹没。这样的声音 MP3 只粗略地存，或者干脆不存。最后只剩大约十分之一的数据。\n\n**视频呢？** 相邻的两幅画面几乎一样。所以只偶尔存一幅完整的画面，中间只存哪里动了：“这一块向左移了 5 个像素。”传输卡住时，你有时会看到旧画面的小方块在新画面上移动。\n\n**有极限吗？** 有。克劳德·香农 1948 年找到一个公式，能算出一条消息里真正的“意外”有多少[[bit|比特]]，他称之为**信息熵**。平均来说，无损压缩不可能比它更小。\n\n**这和 AI 有什么关系？** 谁能很好地预测下一个词，谁就只需很少的比特来说明它。所以，善于预测和善于[[kompression|压缩]]是同一种本领。',
    en: '**Where does the idea of short codes come from?** From the telegraph. In Morse code the frequent E is just one dot, whereas the rare Q is four signs long. For this Samuel Morse’s colleague is said to have counted in a printing works how many lead letters of each kind lay in the case.\n\n**Why does Morse need pauses and our code does not?** In Morse, E (dot) is the beginning of A (dot, dash). Without a pause you would not know whether the E is already finished. In the tree every letter sits at the end of a branch. On the way you never pass another one. So after each letter it is clear of its own accord that it has ended.\n\n**Why are the rarest joined first?** Every joint makes the codes of all the letters below it 1 bit longer. As few letters as possible should bear this damage. So each time you take the two pieces with the smallest frequency.\n\n**Is the result really the best?** Yes, if every letter gets a whole number of bits. David Huffman proved it in 1951 as a student. His professor had given him the choice: sit an exam or solve this puzzle. He did not know that even the professor had failed at it.\n\n**How does the receiver know which tree applies?** It has to be sent along or agreed on beforehand. With twelve letters the tree would need more room than we save. With a whole book it makes no difference.\n\n**What else does a ZIP file do?** It looks for repeats. Instead of ANAN it writes "AN, and the last 2 once more". In a long text words like "and" or "not" occur hundreds of times and become short references back. Only then comes the Huffman code. In this way a text shrinks to about a third.\n\n**Can you zip a ZIP file again?** You can, but it is no use. In the first round all regularities have disappeared. What is left looks as if it had been rolled with dice, and dice rolls cannot be made smaller.\n\n**Is there a method that makes every file smaller?** No, and this can even be proved. There are 8 different files with 3 bits but only 7 shorter ones, counting the empty one. So at least two would become the same small file, and when unpacking nobody would know which was meant.\n\n**What does MP3 leave out?** Straight after a loud beat of a drum you do not hear quiet sounds. Next to a strong tone a weak one of almost the same pitch is drowned. MP3 stores such sounds only roughly or not at all. About a tenth of the data is left.\n\n**And videos?** Two successive pictures are almost the same. So a whole picture is stored only now and then, and in between what has moved: "This piece has slipped 5 pixels to the left." When the transmission stalls, you sometimes see little blocks of the old picture sliding over the new one.\n\n**Is there a limit?** Yes. In 1948 Claude Shannon found a formula for how many [[bit|bits]] of real surprise there are in a message. He called it **entropy**. On average you cannot compress any further without loss.\n\n**What has this to do with AI?** Anyone who can predict the next word well needs few bits to tell it. So good prediction and good [[kompression|compression]] are the same skill.'
  },
  formula: {
    intro: { de: 'Wie lang wird der ganze Text?', zh: '整段文字有多长？', en: 'How long will the whole text be?' },
    eq: { de: 'Bits = n₁ · l₁ + n₂ · l₂ + n₃ · l₃ + …', zh: '比特数 = n₁ · l₁ + n₂ · l₂ + n₃ · l₃ + …', en: 'bits = n₁ · l₁ + n₂ · l₂ + n₃ · l₃ + …' },
    read: {
      de: 'Nimm für jeden Buchstaben die Anzahl mal die Länge seines Codes und zähl alles zusammen.',
      zh: '每个字母的出现次数乘以编码长度，再全部相加。',
      en: 'For every letter take the number times the length of its code, and add everything up.'
    },
    symbols: [
      ['n₁', { de: 'wie oft der erste Buchstabe vorkommt', zh: '第一个字母出现的次数', en: 'how often the first letter occurs' }],
      ['l₁', { de: 'Länge seines Codes in Bit', zh: '它的编码长度（比特）', en: 'length of its code in bits' }]
    ],
    example: {
      de: 'Ein Text aus 100 Zeichen: 60 E, 20 R, 10 T, 10 S. Was spart der Huffman-Code?\n\n1. Fester Code: 4 Buchstaben, also je 2 Bit: 100 · 2 = 200 Bit\n\n2. Baum: T und S verbinden (20), dann mit R (40), dann mit E (100). Codelängen: E 1, R 2, T 3, S 3\n\n3. Länge: 60 · 1 + 20 · 2 + 10 · 3 + 10 · 3 = 160 Bit\n\n4. Gespart: 40 von 200, das sind 20 %\n\nKämen alle vier Buchstaben gleich oft vor, wäre nichts zu gewinnen.',
      zh: '一段 100 个字符的文字：60 个 E，20 个 R，10 个 T，10 个 S。哈夫曼编码能省多少？\n\n1. 定长编码：4 种字母，每个 2 比特：100 · 2 = 200 比特\n\n2. 建树：先合并 T 和 S（20），再加 R（40），再加 E（100）。编码长度：E 1，R 2，T 3，S 3\n\n3. 总长：60 · 1 + 20 · 2 + 10 · 3 + 10 · 3 = 160 比特\n\n4. 省了 200 中的 40，即 20 %\n\n如果四种字母出现得一样多，就省不了。',
      en: 'A text of 100 characters: 60 E, 20 R, 10 T, 10 S. What does the Huffman code save?\n\n1. Fixed code: 4 letters, so 2 bits each: 100 · 2 = 200 bits\n\n2. Tree: join T and S (20), then with R (40), then with E (100). Code lengths: E 1, R 2, T 3, S 3\n\n3. Length: 60 · 1 + 20 · 2 + 10 · 3 + 10 · 3 = 160 bits\n\n4. Saved: 40 of 200, that is 20 %\n\nIf all four letters occurred equally often, there would be nothing to gain.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Komprimieren geht immer etwas verloren.“', zh: '“压缩总会丢东西。”', en: '"Something is always lost in compression."' },
      fix: {
        de: 'Bei ZIP kommt jedes Bit wieder. Nur bei Fotos, Musik und Videos nimmt man Verluste in Kauf.',
        zh: 'ZIP 能恢复每一个比特。只有照片、音乐和视频才接受损失。',
        en: 'With ZIP every bit comes back. Only with photos, music and videos are losses accepted.'
      }
    },
    {
      claim: { de: '„Mit genug Rechenkraft wird jede Datei winzig.“', zh: '“算力够强，任何文件都能变得极小。”', en: '"With enough computing power every file becomes tiny."' },
      fix: { de: 'Zufällige Daten haben keine Regelmäßigkeit, die man ausnutzen könnte.', zh: '随机数据没有可利用的规律。', en: 'Random data have no regularity that could be used.' }
    },
    {
      claim: {
        de: '„Ein JPEG in höchster Qualität neu speichern macht es wieder scharf.“',
        zh: '“把 JPEG 用最高质量重新保存，就又清晰了。”',
        en: '"Saving a JPEG again at the highest quality makes it sharp again."'
      },
      fix: { de: 'Was einmal weg ist, bleibt weg. Die Datei wird nur größer.', zh: '丢掉的就回不来了，文件只会变大。', en: 'What is gone stays gone. The file only gets larger.' }
    },
    {
      claim: { de: '„Häufige Buchstaben haben in allen Sprachen denselben Code.“', zh: '“常见字母在所有语言里编码都一样。”', en: '"Frequent letters have the same code in all languages."' },
      fix: {
        de: 'Der Baum hängt vom Text ab. Im Polnischen ist das Z häufig, im Deutschen selten.',
        zh: '树取决于文字本身。Z 在波兰语里很常见，在德语里却少见。',
        en: 'The tree depends on the text. In Polish Z is frequent, in German it is rare.'
      }
    }
  ],
  life: {
    de: '**Selbst testen.** Leg eine Textdatei mit 10 000-mal dem Buchstaben A an und zippe sie. Zippe dann ein Foto. Vergleiche die Größen vorher und nachher.\n\n**Abkürzungen.** „LG“, „usw.“, „Kl. 8“: Häufiges kürzen wir auch in der Schrift ab. Alltagswörter wie „ich“ und „ist“ sind kurz, seltene wie „Wellensittich“ lang.\n\n**Musiknoten.** Das Wiederholungszeichen ist Kompression: Statt acht Takte noch einmal zu schreiben, reichen zwei Punkte und ein Strich.\n\n**Streaming.** Ohne Kompression bräuchte ein Film in Full HD über eine Milliarde Bit pro Sekunde. Mit ihr reichen etwa 5 Millionen.',
    zh: '**自己试试。** 建一个文本文件，里面写 10 000 个字母 A，压缩成 ZIP。再压缩一张照片。比较前后的大小。\n\n**缩写。** “北大”“奥运”：常用的说法我们也会缩短。日常用词往往短，少见的词往往长。\n\n**乐谱。** 反复记号就是压缩：不必把八小节再写一遍，两个点和一条线就够了。\n\n**在线视频。** 不压缩的话，全高清电影每秒要十亿多比特。压缩后大约 500 万就够了。',
    en: '**Test it yourself.** Create a text file with the letter A 10,000 times and zip it. Then zip a photo. Compare the sizes before and after.\n\n**Abbreviations.** "etc.", "Dr", "PE": we shorten what is frequent in writing as well. Everyday words like "I" and "is" are short, rare ones like "budgerigar" are long.\n\n**Sheet music.** The repeat sign is compression: instead of writing eight bars again, two dots and a line are enough.\n\n**Streaming.** Without compression a film in Full HD would need over a billion bits per second. With it about 5 million are enough.'
  },
  quiz: [
    {
      q: {
        de: 'Drei Buchstaben kommen vor: X 8-mal, Y 1-mal, Z 1-mal. Wie lang ist der Text im Huffman-Code?',
        zh: '有三种字母：X 8 次，Y 1 次，Z 1 次。用哈夫曼编码，文字有多长？',
        en: 'Three letters occur: X 8 times, Y once, Z once. How long is the text in the Huffman code?'
      },
      options: [{ de: '12 Bit', zh: '12 比特', en: '12 bits' }, { de: '10 Bit', zh: '10 比特', en: '10 bits' }, { de: '20 Bit', zh: '20 比特', en: '20 bits' }],
      answer: 0,
      explain: { de: 'X bekommt 1 Bit, Y und Z je 2: 8 + 2 + 2.', zh: 'X 用 1 比特，Y 和 Z 各 2 比特：8 + 2 + 2。', en: 'X gets 1 bit, Y and Z 2 each: 8 + 2 + 2.' }
    },
    {
      q: {
        de: 'Welcher Satz von Codes lässt sich **nicht** ohne Lücken eindeutig lesen?',
        zh: '哪一组编码没有间隔就**不能**唯一地读出来？',
        en: 'Which set of codes can **not** be read uniquely without gaps?'
      },
      options: [
        { de: 'A = 0, B = 10, C = 11', zh: 'A = 0，B = 10，C = 11', en: 'A = 0, B = 10, C = 11' },
        { de: 'A = 00, B = 01, C = 1', zh: 'A = 00，B = 01，C = 1', en: 'A = 00, B = 01, C = 1' },
        { de: 'A = 0, B = 1, C = 01', zh: 'A = 0，B = 1，C = 01', en: 'A = 0, B = 1, C = 01' }
      ],
      answer: 2,
      explain: { de: '01 könnte AB oder C heißen.', zh: '01 可以是 AB，也可以是 C。', en: '01 could mean AB or C.' }
    },
    {
      q: {
        de: 'Welche Datei lässt sich mit ZIP am stärksten verkleinern, wenn alle gleich groß sind?',
        zh: '文件大小都一样时，哪个用 ZIP 能压得最小？',
        en: 'Which file can be shrunk most with ZIP if all are the same size?'
      },
      options: [
        { de: 'ein MP3-Lied', zh: '一首 MP3 歌曲', en: 'an MP3 song' },
        { de: 'ein langer deutscher Text', zh: '一篇长长的德语文章', en: 'a long German text' },
        { de: 'ausgewürfelte Nullen und Einsen', zh: '掷骰子得到的 0 和 1', en: 'zeros and ones thrown with dice' }
      ],
      answer: 1,
      explain: { de: 'MP3 ist schon komprimiert, Zufall hat keine Regeln.', zh: 'MP3 已经压缩过了，随机数据没有规律。', en: 'MP3 is already compressed, chance has no rules.' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 5 * 1 + 4 * 2 + 3 + 4 + 4, note: '' },
    { v: 200, calc: () => 100 * 2, note: '' },
    { v: 160, calc: () => 60 + 40 + 30 + 30, note: '' },
    { v: 20, calc: () => 40 / 200 * 100, note: '' },
    { v: 12, calc: () => 8 + 2 + 2, note: '' },
    { v: 7, calc: () => 1 + 2 + 4, note: 'files shorter than 3 bits' },
    { v: 1244160000, calc: () => 1920 * 1080 * 3 * 8 * 25, note: 'bits per second, text: over a billion' }
  ]
});
