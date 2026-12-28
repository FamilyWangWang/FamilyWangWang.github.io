/* IR-C01 · Wissen: Logikgatter */
Lab.deep({
  id: 'IR-C01',
  lead: {
    de: 'UND, ODER und XOR sind winzige Entscheidungen aus Strom. Aus zwei davon wird ein Addierer, aus vielen Addierern ein Rechenwerk. So entsteht aus sehr einfachen Teilen etwas sehr Mächtiges.',
    zh: '与、或、异或是用电做出的微小决定。两个门就能组成一个加法器，许多加法器组成运算器。非常简单的零件就这样构成了非常强大的东西。',
    en: 'AND, OR and XOR are tiny decisions made of current. Two of them make an adder, many adders an arithmetic unit. So something very powerful arises from very simple parts.'
  },
  seen: {
    de: 'Alle Ergebnisse auf einen Blick:\n\n<table><tr><th>A</th><th>B</th><th>UND</th><th>ODER</th><th>XOR</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>\n\nBeim Halbaddierer lieferte XOR die Summe und UND den Übertrag. Vier Stellen schafften Aufgaben bis 15 + 15 = 30.',
    zh: '所有结果一览：\n\n<table><tr><th>A</th><th>B</th><th>与</th><th>或</th><th>异或</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>\n\n在半加器中，异或给出和，与给出进位。四位最多能算到 15 + 15 = 30。',
    en: 'All the results at a glance:\n\n<table><tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>\n\nIn the half adder XOR supplied the sum and AND the carry. Four places managed sums up to 15 + 15 = 30.'
  },
  why: {
    de: '**Woraus besteht ein [[gatter|Gatter]]?** Aus Transistoren, winzigen Schaltern ohne bewegliche Teile. Eine Spannung am Steueranschluss öffnet oder schließt den Weg für den Strom. Zwei hintereinander: Strom fließt nur, wenn beide offen sind, das ist die Idee von UND. Zwei nebeneinander: Einer genügt, das ist ODER.\n\n**Warum gibt es noch NICHT?** Dieses Gatter hat nur einen Eingang und dreht ihn um: Aus 0 wird 1, aus 1 wird 0. Ohne Umdrehen könnte man nie sagen „wenn A, aber nicht B“. Genau das braucht XOR.\n\n**Gibt es ein Gatter für alles?** Ja. NAND bedeutet „nicht beide“. Verbindet man genug davon, kann man jede andere Schaltung nachbauen, sogar einen ganzen Computer. Der Rechner der Apollo-Mondlandung bestand aus rund 5600 gleichen Bausteinen dieser Art, und zwar NOR-Gattern.\n\n**Wie funktioniert ein Volladdierer?** Ab der zweiten Stelle kommen drei Werte zusammen: A, B und der [[uebertrag|Übertrag]] von rechts. Ein Volladdierer besteht aus zwei Halbaddierern und einem ODER. Der erste addiert A und B, der zweite nimmt den Übertrag dazu.\n\n**Warum ist die Übertragskette ein Problem?** Die linke Stelle muss warten, bis alle rechten fertig sind. Bei 64 Stellen dauert das zu lange. Darum berechnen echte Prozessoren die Überträge in Gruppen voraus. Das kostet mehr Gatter, spart aber Zeit.\n\n**Und wenn das Ergebnis zu groß wird?** Hat die Maschine nur vier Lampen, wird aus 15 + 1 plötzlich 0. Das heißt **Überlauf**. 1996 stürzte die Rakete Ariane 5 ab, weil eine Zahl nicht mehr in ihren Speicherplatz passte.\n\n**Wie subtrahiert ein Computer?** Er addiert! Statt 7 − 3 rechnet er 7 + (−3). Eine negative Zahl schreibt er so: alle Bits umdrehen und 1 dazuzählen. Aus 0011 wird 1100 und dann 1101. Nun ist 0111 + 1101 = 1 0100. Lässt man die fünfte Stelle weg, bleibt 0100, also 4.\n\n**Wie multipliziert er?** Durch Verschieben und Addieren, wie du beim schriftlichen Malnehmen. Im Zweiersystem ist das Einmaleins winzig: 1 mal 1 ist 1, alles andere ist 0. Auch das ist ein UND-Gatter.\n\n**Was macht der Takt?** Damit sich alle Gatter einig sind, schlägt eine Uhr. Bei 4 Gigahertz sind es vier Milliarden Schläge pro Sekunde. In dieser Zeitspanne kommt Licht nur 7,5 cm weit. Auch deshalb müssen Chips klein sein.\n\n**Wie merkt sich ein Computer etwas?** Man führt den Ausgang eines Gatters zurück auf seinen Eingang. Dann hält sich der Zustand selbst, wie ein Lichtschalter, der in seiner Stellung bleibt. Zwei solche Gatter speichern ein Bit.\n\n**Wer kam auf die Idee?** Der Engländer George Boole zeigte 1854, dass man mit „wahr“ und „falsch“ rechnen kann wie mit Zahlen. Das galt lange als Spielerei. 1937 bemerkte der Student Claude Shannon, dass Schaltungen aus Relais genau diesen Regeln folgen. Seitdem kann man Schaltungen ausrechnen, statt sie auszuprobieren. Oft lassen sich dabei sogar Gatter einsparen, weil zwei verschieden gebaute Schaltungen genau dieselbe Tabelle haben. Dann nimmt man natürlich die kleinere von beiden.\n\n**Wie prüft man eine Schaltung?** Bei zwei Eingängen schreibt man alle vier Fälle in eine Tabelle. Bei zweimal 64 Stellen gäbe es mehr Fälle, als man je testen könnte. Darum beweisen Ingenieure mit Computerprogrammen, dass der Entwurf stimmt. Ein Fehler von 1994 im Pentium-Prozessor kostete die Firma Intel fast eine halbe Milliarde Dollar.\n\n**Wie groß ist ein Transistor heute?** Etwa 50 Milliardstel Meter breit. Auf einen Chip von der Größe eines Fingernagels passen über zehn Milliarden. Der Prozessor von 1971 hatte 2300.',
    zh: '**[[gatter|逻辑门]]由什么组成？** 由晶体管组成，那是没有活动部件的微小开关。控制端上的电压打开或关闭电流的通路。两个串联：两个都打开电流才能通过，这就是“与”的思想。两个并联：一个就够，这就是“或”。\n\n**为什么还有“非”？** 这个门只有一个输入，把它反过来：0 变 1，1 变 0。没有取反，就永远说不出“有 A，但没有 B”，而异或正需要这个。\n\n**有万能的门吗？** 有。NAND 的意思是“不是两个都”。把足够多的 NAND 连起来，就能搭出任何电路，甚至整台计算机。阿波罗登月计算机由大约 5600 个相同的这类元件组成，不过是 NOR 门。\n\n**全加器怎样工作？** 从第二位起，要把三个值加在一起：A、B 和右边来的[[uebertrag|进位]]。全加器由两个半加器和一个“或”组成。第一个加 A 和 B，第二个再加上进位。\n\n**进位链为什么是个问题？** 左边的位必须等右边全部算完。64 位就太慢了。所以真正的处理器会分组提前算出进位。这要用更多的门，但能节省时间。\n\n**结果太大怎么办？** 如果机器只有四盏灯，15 + 1 会突然变成 0，这叫**溢出**。1996 年，阿丽亚娜 5 号火箭坠毁，就是因为一个数放不进它的存储位置。\n\n**计算机怎样做减法？** 它用加法！它不算 7 − 3，而是算 7 + (−3)。负数这样写：所有位取反，再加 1。0011 变成 1100，再变成 1101。于是 0111 + 1101 = 1 0100。去掉第五位，剩下 0100，即 4。\n\n**怎样做乘法？** 移位再相加，就像你列竖式。二进制的乘法表非常小：1 乘 1 等于 1，其他都是 0。这也正是“与”门。\n\n**时钟做什么？** 为了让所有的门步调一致，有一个时钟在打拍子。4 GHz 就是每秒四十亿拍。在一拍的时间里，光只能走 7.5 cm。这也是芯片必须很小的原因之一。\n\n**计算机怎样记住东西？** 把门的输出接回输入，状态就会自己保持，像停在某个位置的电灯开关。两个这样的门就能存一个比特。\n\n**这是谁想到的？** 1854 年，英国人乔治·布尔证明，“真”和“假”可以像数一样计算。很长时间里，人们只当它是游戏。1937 年，大学生克劳德·香农发现，继电器电路恰好遵循这些规则。从此电路可以算出来，而不必靠试。常常还能省下一些门，因为两个结构不同的电路，真值表可能完全相同，那当然选小的那个。\n\n**怎样检验一个电路？** 两个输入时，把四种情况列成表就行。两个 64 位的数，情况多到永远测不完。所以工程师用计算机程序来证明设计是正确的。1994 年奔腾处理器的一个错误，让英特尔公司损失了将近五亿美元。\n\n**今天的晶体管有多大？** 大约 50 纳米宽，也就是十亿分之五十米。指甲大小的芯片上能放一百多亿个。1971 年的处理器只有 2300 个。',
    en: '**What is a [[gatter|gate]] made of?** Of transistors, tiny switches without moving parts. A voltage at the control terminal opens or closes the way for the current. Two in a row: current flows only if both are open, that is the idea of AND. Two side by side: one is enough, that is OR.\n\n**Why is there NOT as well?** This gate has only one input and turns it round: 0 becomes 1, 1 becomes 0. Without turning round you could never say "if A but not B". That is exactly what XOR needs.\n\n**Is there one gate for everything?** Yes. NAND means "not both". If you connect enough of them, you can copy any other circuit, even a whole computer. The computer of the Apollo Moon landing consisted of around 5600 identical building blocks of this kind, namely NOR gates.\n\n**How does a full adder work?** From the second place on, three values come together: A, B and the [[uebertrag|carry]] from the right. A full adder consists of two half adders and an OR. The first adds A and B, the second takes in the carry.\n\n**Why is the chain of carries a problem?** The left place has to wait until all the right ones are finished. With 64 places that takes too long. So real processors work out the carries in groups in advance. That costs more gates but saves time.\n\n**And if the result gets too large?** If the machine has only four lamps, 15 + 1 suddenly becomes 0. This is called **overflow**. In 1996 the rocket Ariane 5 crashed because a number no longer fitted into its place in memory.\n\n**How does a computer subtract?** It adds! Instead of 7 − 3 it calculates 7 + (−3). It writes a negative number like this: turn all the bits round and add 1. 0011 becomes 1100 and then 1101. Now 0111 + 1101 = 1 0100. If you leave out the fifth place, 0100 remains, that is 4.\n\n**How does it multiply?** By shifting and adding, as you do in long multiplication. In binary the times table is tiny: 1 times 1 is 1, everything else is 0. That too is an AND gate.\n\n**What does the clock do?** So that all the gates agree, a clock ticks. At 4 gigahertz there are four billion ticks per second. In this span light travels only 7.5 cm. That is one more reason why chips have to be small.\n\n**How does a computer remember something?** The output of a gate is led back to its input. Then the state holds itself, like a light switch that stays in its position. Two such gates store one bit.\n\n**Who had the idea?** In 1854 the Englishman George Boole showed that you can calculate with "true" and "false" as you do with numbers. For a long time this was regarded as a game. In 1937 the student Claude Shannon noticed that circuits made of relays follow exactly these rules. Since then circuits can be worked out instead of tried out. Often gates can even be saved, because two circuits built differently have exactly the same table. Then of course you take the smaller one.\n\n**How do you check a circuit?** With two inputs you write all four cases in a table. With two times 64 places there would be more cases than could ever be tested. So engineers prove with computer programs that the design is right. A mistake in the Pentium processor in 1994 cost the company Intel almost half a billion dollars.\n\n**How big is a transistor today?** About 50 billionths of a metre wide. More than ten billion fit on a chip the size of a fingernail. The processor of 1971 had 2300.'
  },
  formula: {
    intro: { de: 'Der Halbaddierer in zwei Zeilen:', zh: '两行写出半加器：', en: 'The half adder in two lines:' },
    eq: { de: 'Summe = A XOR B,  Übertrag = A UND B', zh: '和 = A XOR B，进位 = A 与 B', en: 'sum = A XOR B,  carry = A AND B' },
    read: {
      de: 'Die Einerstelle ist 1, wenn genau ein Eingang 1 ist. Der Übertrag ist 1, wenn beide 1 sind.',
      zh: '恰好一个输入为 1 时，本位是 1；两个都为 1 时，进位是 1。',
      en: 'The ones place is 1 if exactly one input is 1. The carry is 1 if both are 1.'
    },
    symbols: [
      ['A, B', { de: 'die beiden Bits, die addiert werden', zh: '要相加的两个比特', en: 'the two bits that are added' }],
      [{ de: 'Summe', zh: '和', en: 'sum' }, { de: 'Ergebnis an dieser Stelle', zh: '这一位的结果', en: 'result in this place' }],
      [{ de: 'Übertrag', zh: '进位', en: 'carry' }, { de: 'wandert in die nächste Stelle links', zh: '传到左边的下一位', en: 'moves to the next place on the left' }]
    ],
    example: {
      de: 'Rechne 3 + 6, also 0011 + 0110, von rechts nach links.\n\n1. Einer: 1 + 0 = 1, kein Übertrag\n\n2. Zweier: 1 + 1 = 10, also 0 und Übertrag 1\n\n3. Vierer: 0 + 1 + Übertrag 1 = 10, also 0 und Übertrag 1\n\n4. Achter: 0 + 0 + Übertrag 1 = 1\n\nErgebnis: 1001, das ist 8 + 1 = 9. Stimmt.',
      zh: '从右到左计算 3 + 6，即 0011 + 0110。\n\n1. 1 位：1 + 0 = 1，没有进位\n\n2. 2 位：1 + 1 = 10，写 0 进 1\n\n3. 4 位：0 + 1 + 进位 1 = 10，写 0 进 1\n\n4. 8 位：0 + 0 + 进位 1 = 1\n\n结果：1001，即 8 + 1 = 9。正确。',
      en: 'Calculate 3 + 6, that is 0011 + 0110, from right to left.\n\n1. Ones: 1 + 0 = 1, no carry\n\n2. Twos: 1 + 1 = 10, that is 0 and carry 1\n\n3. Fours: 0 + 1 + carry 1 = 10, that is 0 and carry 1\n\n4. Eights: 0 + 0 + carry 1 = 1\n\nResult: 1001, which is 8 + 1 = 9. Correct.'
    }
  },
  mistakes: [
    {
      claim: { de: '„ODER heißt: das eine oder das andere, aber nicht beides.“', zh: '“‘或’表示二者之一，但不能两个都是。”', en: '"OR means: one or the other, but not both."' },
      fix: {
        de: 'In der Informatik gilt ODER auch, wenn beides wahr ist. „Nur eines“ heißt XOR.',
        zh: '在信息学里，两个都成立时“或”也成立。“只有一个”叫 XOR。',
        en: 'In computing OR also holds when both are true. "Only one" is called XOR.'
      }
    },
    {
      claim: { de: '„0 bedeutet: kein Signal, also nichts.“', zh: '“0 表示没有信号，也就是什么都没有。”', en: '"0 means: no signal, so nothing."' },
      fix: {
        de: '0 ist eine ebenso wichtige Nachricht wie 1. Ein NICHT-Gatter macht daraus sogar eine 1.',
        zh: '0 和 1 是同样重要的信息，“非”门甚至能把它变成 1。',
        en: '0 is just as important a message as 1. A NOT gate even turns it into a 1.'
      }
    },
    {
      claim: { de: '„Der Computer weiß, was er rechnet.“', zh: '“计算机知道自己在算什么。”', en: '"The computer knows what it is calculating."' },
      fix: {
        de: 'Gatter schalten nach festen Regeln. Die Bedeutung geben wir den Zahlen.',
        zh: '逻辑门按固定规则开关，数字的意义是我们赋予的。',
        en: 'Gates switch by fixed rules. It is we who give the numbers meaning.'
      }
    },
    {
      claim: { de: '„1 + 1 = 1, weil UND 1 ergibt.“', zh: '“1 + 1 = 1，因为‘与’得 1。”', en: '"1 + 1 = 1 because AND gives 1."' },
      fix: {
        de: 'Das UND liefert nur den Übertrag. Zusammen mit der Summe 0 heißt es 10, also zwei.',
        zh: '“与”只给出进位。和本位的 0 合起来是 10，也就是二。',
        en: 'The AND supplies only the carry. Together with the sum 0 it reads 10, that is two.'
      }
    }
  ],
  life: {
    de: '**Logik im Haus.** Die Waschmaschine startet nur, wenn die Tür zu ist UND der Startknopf gedrückt wurde. Das Treppenlicht mit zwei Schaltern ist ein XOR: Jeder Schalter dreht den Zustand um.\n\n**Dominosteine.** Man kann Gatter auch aus Dominosteinen bauen. 2012 addierten Freiwillige in Manchester damit zwei kleine Zahlen, mit rund 10 000 Steinen.\n\n**Minecraft.** Mit Redstone bauen Spieler Addierer, Taschenrechner und sogar ganze Computer. Die Fackel ist dort das NICHT-Gatter.\n\n**Suchmaschinen.** Setzt du zwei Wörter hintereinander, sucht sie meist nach beiden. Ein Minus vor einem Wort bedeutet NICHT.',
    zh: '**家里的逻辑。** 只有门关上“与”按下启动键，洗衣机才会启动。用两个开关控制的楼梯灯是异或：每按一次任何一个开关，状态就反过来。\n\n**多米诺骨牌。** 用骨牌也能搭逻辑门。2012 年，曼彻斯特的志愿者用大约 10 000 块骨牌把两个很小的数加了起来。\n\n**《我的世界》。** 玩家用红石搭出加法器、计算器，甚至整台计算机。红石火把就是“非”门。\n\n**搜索引擎。** 连着输入两个词，它通常会同时找这两个。在词前面加减号表示“非”。',
    en: '**Logic at home.** The washing machine starts only if the door is closed AND the start button has been pressed. The stairwell light with two switches is an XOR: each switch reverses the state.\n\n**Dominoes.** Gates can also be built from dominoes. In 2012 volunteers in Manchester added two small numbers this way, with around 10,000 dominoes.\n\n**Minecraft.** With redstone, players build adders, calculators and even whole computers. The torch is the NOT gate there.\n\n**Search engines.** If you put two words one after the other, it usually searches for both. A minus in front of a word means NOT.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Alarmanlage soll klingeln, wenn das Fenster ODER die Tür offen ist, aber nur, wenn sie eingeschaltet ist. Welche Schaltung passt?',
        zh: '报警器要在窗“或”门打开时响，但只有在启用时才响。哪种电路合适？',
        en: 'An alarm is to ring if the window OR the door is open, but only if it is switched on. Which circuit fits?'
      },
      options: [
        { de: 'Fenster UND Tür UND eingeschaltet', zh: '窗 与 门 与 启用', en: 'window AND door AND switched on' },
        { de: 'Fenster ODER Tür ODER eingeschaltet', zh: '窗 或 门 或 启用', en: 'window OR door OR switched on' },
        { de: '(Fenster ODER Tür) UND eingeschaltet', zh: '（窗 或 门）与 启用', en: '(window OR door) AND switched on' }
      ],
      answer: 2,
      explain: { de: 'Erst das ODER, dann entscheidet das UND, ob es zählt.', zh: '先算“或”，再由“与”决定是否有效。', en: 'First the OR, then the AND decides whether it counts.' }
    },
    {
      q: { de: 'Was ergibt binär 0110 + 0111?', zh: '二进制 0110 + 0111 等于多少？', en: 'What is 0110 + 0111 in binary?' },
      options: [{ de: '1101', zh: '1101', en: '1101' }, { de: '0221', zh: '0221', en: '0221' }, { de: '1011', zh: '1011', en: '1011' }],
      answer: 0,
      explain: { de: '6 + 7 = 13 = 8 + 4 + 1', zh: '6 + 7 = 13 = 8 + 4 + 1', en: '6 + 7 = 13 = 8 + 4 + 1' }
    },
    {
      q: {
        de: 'Eine Maschine mit nur 4 Ergebnislampen rechnet 9 + 9. Was zeigt sie an?',
        zh: '一台只有 4 盏结果灯的机器计算 9 + 9，会显示什么？',
        en: 'A machine with only 4 result lamps calculates 9 + 9. What does it show?'
      },
      options: [{ de: '18', zh: '18', en: '18' }, { de: '2', zh: '2', en: '2' }, { de: '9', zh: '9', en: '9' }],
      answer: 1,
      explain: {
        de: '18 ist binär 10010. Die linke 1 fehlt, übrig bleibt 0010, also 2.',
        zh: '18 的二进制是 10010。左边的 1 丢了，剩下 0010，即 2。',
        en: '18 is 10010 in binary. The 1 on the left is missing, 0010 remains, that is 2.'
      }
    }
  ],
  ledger: [
    { v: 7.5, calc: () => 3e10 / 4e9, note: 'cm' },
    { v: 13, calc: () => 0b0110 + 0b0111, note: '' },
    { v: 2, calc: () => (9 + 9) % 16, note: '' },
    { v: 4, calc: () => (0b0111 + 0b1101) % 16, note: '' },
    { v: 9, calc: () => 0b1001, note: '' }
  ]
});
