/* HT-C03 · Wissen: Die Enigma und ihre Schwäche */
Lab.deep({
  id: 'HT-C03',
  lead: {
    de: 'Mehr Einstellungen als Sandkörner an vielen Stränden, und trotzdem geknackt: Die Enigma zeigt, dass eine riesige Zahl allein noch keine Sicherheit ist.',
    zh: '设置多得像许多沙滩上的沙粒，却还是被破解了：恩尼格玛机告诉我们，光有巨大的数字，并不等于安全。',
    en: 'More settings than grains of sand on many beaches, and broken all the same: the Enigma shows that a huge number alone is no security.'
  },
  seen: {
    de: 'Mit den Walzen I, II, III, der Umkehrwalze B und der Stellung AAA:\n\n<table><tr><th>getippt</th><th>Stellung</th><th>Lampen</th></tr><tr><td>AAAAA</td><td>AAA</td><td>BDZGO</td></tr><tr><td>BDZGO</td><td>AAA</td><td>AAAAA</td></tr><tr><td>BDZGO</td><td>BAA</td><td>Unsinn</td></tr></table>\n\nDas vermutete Wort WETTERBERICHT passte an 9 von 10 Stellen nicht, weil dort ein Buchstabe unter sich selbst stand.',
    zh: '使用转子 I、II、III，反射器 B，起始位置 AAA：\n\n<table><tr><th>输入</th><th>位置</th><th>灯</th></tr><tr><td>AAAAA</td><td>AAA</td><td>BDZGO</td></tr><tr><td>BDZGO</td><td>AAA</td><td>AAAAA</td></tr><tr><td>BDZGO</td><td>BAA</td><td>乱码</td></tr></table>\n\n猜测的词 WETTERBERICHT，在 10 个位置中有 9 个放不进去，因为那里有字母正对着自己。',
    en: 'With the rotors I, II, III, the reflector B and the position AAA:\n\n<table><tr><th>typed</th><th>position</th><th>lamps</th></tr><tr><td>AAAAA</td><td>AAA</td><td>BDZGO</td></tr><tr><td>BDZGO</td><td>AAA</td><td>AAAAA</td></tr><tr><td>BDZGO</td><td>BAA</td><td>nonsense</td></tr></table>\n\nThe guessed word WETTERBERICHT did not fit at 9 of 10 places, because there a letter stood below itself.'
  },
  why: {
    de: '**Was macht eine Walze?** Sie ist eine Scheibe mit 26 Kontakten auf jeder Seite. Innen verbinden 26 Drähte sie kreuz und quer. Eine einzelne Walze wäre leicht zu knacken: Sie ersetzt jeden Buchstaben immer gleich. Erst weil sie sich nach jedem Tastendruck dreht, wechselt die Ersetzung ständig.\n\n**Warum gleich drei?** Die rechte Walze dreht sich bei jedem Buchstaben, die mittlere etwa alle 26 Buchstaben, die linke noch viel seltener. Das ist wie beim Kilometerzähler im Auto: Hat das eine Rad eine Runde geschafft, schiebt es das nächste um einen Schritt weiter. Wann das geschieht, bestimmt eine Kerbe am Rand, und sie sitzt bei jeder Walze an einer anderen Stelle. Erst nach fast 17 000 Buchstaben wiederholt sich die Folge. Kein Funkspruch war so lang.\n\n**Wozu die Umkehrwalze?** Sie schickt den Strom ein zweites Mal durch die Walzen. Dadurch ist Verschlüsseln und Entschlüsseln derselbe Vorgang, und man braucht keinen Umschalter. Der Preis dafür: Sie verbindet die Kontakte **paarweise**, ein Buchstabe kann nie zu sich selbst zurückkehren. Eine Bequemlichkeit wurde zur Schwäche.\n\n**Was tat das Steckerbrett?** Vorn am Gerät vertauschten Kabel meist 10 Paare von Buchstaben. Daher stammt der größte Teil der riesigen Zahl von Einstellungen. Unser Modell lässt es weg. An der Schwäche ändert es nichts.\n\n**Wie gelang der erste Einbruch?** Die Deutschen sendeten anfangs den Spruchschlüssel zweimal hintereinander. Der Mathematiker **Marian Rejewski** erkannte, dass sich daraus Gleichungen über Vertauschungen ergeben. Ein Verräter hatte dem französischen Geheimdienst Unterlagen verkauft, die halfen. So berechnete Rejewski Ende 1932 die Verdrahtung von Walzen, die er nie gesehen hatte.\n\n**Was machte die Bombe?** Ein vermutetes Textstück, ein **Crib**, liefert eine Kette von Paaren: Klartext und Geheimtext. Die Maschine probierte alle Walzenstellungen durch und verwarf jede, die zu einem Widerspruch führte. Übrig blieben wenige Kandidaten für die Prüfung von Hand. Es wurde also nicht der Schlüssel geraten. Es wurde alles **ausgeschlossen**, was nicht sein konnte.\n\n**Warum gab es überhaupt Cribs?** Weil Menschen Gewohnheiten haben. Wetterstationen meldeten jeden Morgen zur gleichen Zeit mit den gleichen Wörtern, und manche Offiziere begannen jeden Brief gleich. Ein gutes Verfahren muss auch dann halten, wenn der Gegner einen Teil des Textes kennt.\n\n**Wer arbeitete in Bletchley Park?** Gegen Ende des Krieges rund 9000 Menschen, etwa drei Viertel davon Frauen. Sie bedienten Maschinen, übersetzten und ordneten Karteien. Alle mussten schweigen, viele taten es bis in die 1970er-Jahre. Turing wurde nach dem Krieg wegen seiner Homosexualität verurteilt. Erst 2009 entschuldigte sich die britische Regierung.\n\n**Woher kannte der Empfänger den Schlüssel?** Aus gedruckten Listen, die für einen ganzen Monat galten. Für jeden Tag stand darin, welche Walzen in welcher Reihenfolge und welche Stecker zu verwenden waren. Um Mitternacht wurde umgestellt, und die Arbeit in Bletchley begann von vorn. Solche Listen auf Schiffen und U-Booten waren mit wasserlöslicher Tinte gedruckt. Trotzdem gelang es mehrmals, welche zu erbeuten.\n\n**Warum war die Marine schwerer zu knacken?** Sie hatte mehr Walzen zur Auswahl und strengere Regeln. 1942 bekamen die U-Boote zusätzlich eine vierte Walze. Fast das ganze Jahr lang konnten die Alliierten ihre Funksprüche nicht lesen, und viele Schiffe im Atlantik gingen verloren. Erst erbeutete Unterlagen öffneten den Weg wieder.\n\n**Was machen heutige Verfahren anders?** Sie mischen nicht Buchstabe für Buchstabe, sondern ganze Blöcke in vielen Runden. Ändert sich ein einziges Zeichen, sieht der ganze Geheimtext anders aus. Sie dürfen auch dann nichts verraten, wenn der Gegner Klartext und Geheimtext nebeneinander sieht. Und man veröffentlicht sie, damit möglichst viele Fachleute nach Schwächen suchen.',
    zh: '**转子起什么作用？** 它是一个圆盘，两面各有 26 个触点，里面用 26 根导线杂乱地连接。单独一个转子很容易破解：它总把同一个字母换成同一个字母。只有每按一次键就转动一格，替换才会不断变化。\n\n**为什么要三个？** 右边的转子每个字母转一格，中间的大约每 26 个字母转一格，左边的还要慢得多，就像汽车的里程表：一个轮子转完一圈，就把下一个推动一格。什么时候推，由边上的一个缺口决定，每个转子的缺口位置都不同。要过将近 17 000 个字母，序列才会重复。没有哪封电文有这么长。\n\n**反射器有什么用？** 它让电流再次穿过转子。于是加密和解密是同一个过程，不需要切换开关。代价是：它把触点**两两**相连，任何字母都不可能回到自己。方便变成了弱点。\n\n**插线板做什么？** 机器前面的插线，通常把 10 对字母互换。设置数量之所以巨大，主要就来自这里。我们的模型省略了它，但它改变不了那个弱点。\n\n**第一次突破是怎么实现的？** 起初，德军把每封电文的密钥连发两遍。数学家**马里安·雷耶夫斯基**看出，由此可以列出关于置换的方程。有个叛徒把资料卖给了法国情报机构，也帮了忙。1932 年底，雷耶夫斯基算出了他从未见过的转子的接线。\n\n**“炸弹机”做什么？** 一段猜出来的文字，叫**对照文**，提供了一串明文与密文的配对。机器逐一尝试所有转子位置，凡是导致矛盾的就排除，只剩下少数候选，再用手工检查。所以并不是猜出了密钥，而是把不可能的全部**排除**掉。\n\n**为什么会有对照文？** 因为人有习惯。气象站每天早上同一时间，用同样的词发报；有些军官每封信的开头都一样。好的加密方法，即使对手知道一部分内容，也必须顶得住。\n\n**谁在布莱切利园工作？** 战争末期大约有 9000 人，其中约四分之三是女性。她们操作机器、翻译、整理卡片。所有人都必须保密，许多人一直沉默到 1970 年代。战后，图灵因为是同性恋而被判罪。直到 2009 年，英国政府才为此道歉。\n\n**收信方怎么知道密钥？** 靠印好的表，一张管一个月。上面写着每一天用哪些转子、按什么顺序、插哪些线。午夜一到就换，布莱切利园的工作又得从头开始。军舰和潜艇上的表用遇水即溶的墨水印刷，尽管如此，还是有几次被缴获。\n\n**海军的为什么更难破解？** 他们可选的转子更多，规定也更严。1942 年，潜艇又增加了第四个转子。几乎整整一年，盟军读不懂他们的电文，大西洋上损失了许多船只。直到缴获了新的文件，路才重新打通。\n\n**今天的方法有什么不同？** 它们不是一个字母一个字母地换，而是把整块数据反复混合许多轮。只要改动一个字符，整段密文就完全变样。即使对手同时看到明文和密文，也不能泄露任何东西。而且这些方法是公开的，好让尽可能多的专家来寻找弱点。',
    en: '**What does a rotor do?** It is a disc with 26 contacts on each side. Inside, 26 wires connect them criss-cross. A single rotor would be easy to break: it always replaces every letter in the same way. Only because it turns after every key press does the replacement keep changing.\n\n**Why three of them?** The right rotor turns with every letter, the middle one about every 26 letters, the left one far more rarely still. It is like the mileage counter in a car: when one wheel has completed a round, it pushes the next one on by a step. When this happens is set by a notch at the rim, and it sits in a different place on every rotor. Only after almost 17,000 letters does the sequence repeat. No radio message was that long.\n\n**What is the reflector for?** It sends the current through the rotors a second time. So encoding and decoding are the same process, and no switch is needed. The price: it connects the contacts in **pairs**, a letter can never return to itself. A convenience became a weakness.\n\n**What did the plugboard do?** At the front of the device cables usually swapped 10 pairs of letters. Most of the huge number of settings comes from there. Our model leaves it out. It changes nothing about the weakness.\n\n**How was the first break achieved?** At first the Germans sent the message key twice in a row. The mathematician **Marian Rejewski** saw that this gives equations about permutations. A traitor had sold papers to the French secret service that helped. So at the end of 1932 Rejewski calculated the wiring of rotors never seen before.\n\n**What did the bombe do?** A guessed piece of text, a **crib**, gives a chain of pairs: plain text and secret text. The machine tried all rotor positions and discarded every one that led to a contradiction. A few candidates remained to be checked by hand. So the key was not guessed. Everything that could not be was **ruled out**.\n\n**Why were there cribs at all?** Because people have habits. Weather stations reported every morning at the same time with the same words, and some officers began every letter in the same way. A good method must hold even if the opponent knows a part of the text.\n\n**Who worked at Bletchley Park?** Towards the end of the war about 9000 people, roughly three quarters of them women. They operated machines, translated and kept card indexes. All had to keep silent, many did so into the 1970s. After the war Turing was convicted for being homosexual. Only in 2009 did the British government apologise.\n\n**How did the receiver know the key?** From printed lists that were valid for a whole month. For every day they gave the rotors, their order and the plugs to be used. At midnight everything was changed, and the work at Bletchley began anew. Such lists on ships and submarines were printed in ink that dissolves in water. All the same some were captured several times.\n\n**Why was the navy harder to break?** It had more rotors to choose from and stricter rules. In 1942 the submarines also got a fourth rotor. For almost the whole year the Allies could not read their messages, and many ships were lost in the Atlantic. Only captured papers opened the way again.\n\n**What do today’s methods do differently?** They do not mix letter by letter but whole blocks in many rounds. If a single character changes, the whole secret text looks different. They must give nothing away even if the opponent sees plain text and secret text side by side. And they are published so that as many experts as possible look for weaknesses.'
  },
  formula: {
    intro: { de: 'Unabhängige Wahlmöglichkeiten werden malgenommen:', zh: '互相独立的选择，数目要相乘：', en: 'Independent choices are multiplied:' },
    eq: { de: 'Einstellungen = Walzenlagen · Stellungen · Steckerbilder', zh: '设置数 = 转子排列 × 起始位置 × 插线方式', en: 'settings = rotor orders · positions · plug patterns' },
    read: {
      de: 'Zu jeder Walzenlage gehören alle Stellungen, und zu jeder davon alle Steckerbilder.',
      zh: '每种转子排列都配所有起始位置，每个起始位置又配所有插线方式。',
      en: 'To every rotor order belong all positions, and to each of these all plug patterns.'
    },
    symbols: [
      [
        { de: 'Walzenlagen', zh: '转子排列', en: 'rotor orders' },
        { de: '3 aus 5 Walzen in einer Reihenfolge: 5 · 4 · 3 = 60', zh: '从 5 个转子中取 3 个并排序：5 × 4 × 3 = 60', en: '3 of 5 rotors in an order: 5 · 4 · 3 = 60' }
      ],
      [{ de: 'Stellungen', zh: '起始位置', en: 'positions' }, { de: '26 · 26 · 26 = 17 576', zh: '26 × 26 × 26 = 17 576', en: '26 · 26 · 26 = 17,576' }],
      [
        { de: 'Steckerbilder', zh: '插线方式', en: 'plug patterns' },
        {
          de: '10 Buchstabenpaare aus 26 Buchstaben: 150 738 274 937 250',
          zh: '从 26 个字母中配 10 对：150 738 274 937 250',
          en: '10 pairs of letters from 26 letters: 150,738,274,937,250'
        }
      ]
    ],
    example: {
      de: 'Wie viele Einstellungen sind das?\n\n1. Nur die Walzen: 60 · 17 576 = 1 054 560. Das schafft eine Maschine in Stunden.\n\n2. Mit Steckern: rund 159 Trillionen, eine Zahl mit 21 Stellen\n\n3. Bei einer Million Versuchen je Sekunde bräuchte man rund 5 Millionen Jahre.',
      zh: '一共有多少种设置？\n\n1. 只算转子：60 × 17 576 = 1 054 560。机器几个小时就能试完。\n\n2. 加上插线：约 1.59 × 10²⁰，也就是一个 21 位数\n\n3. 每秒试一百万次，也要大约 500 万年。',
      en: 'How many settings are that?\n\n1. The rotors alone: 60 · 17,576 = 1,054,560. A machine manages that in hours.\n\n2. With plugs: about 159 quintillion, a number with 21 digits\n\n3. At one million trials per second it would take about 5 million years.'
    },
    deeper: {
      de: 'Wie viel hilft die Schwäche? Bei einem zufälligen Geheimtext stimmt ein Buchstabe mit Wahrscheinlichkeit 25/26 **nicht** mit dem darüber überein. Für ein Wort mit 13 Buchstaben ist die Wahrscheinlichkeit, dass eine falsche Stelle trotzdem passt, 25/26 hoch 13, also rund 0,60. Im Mittel fallen damit etwa 40 % der Stellen weg. In unserem Beispiel sind es mehr, denn der Spruch wurde passend ausgesucht. Je länger das vermutete Wort, desto mehr scheidet aus.',
      zh: '这个弱点有多大帮助？如果密文是随机的，一个字母与上面的字母**不**相同的概率是 25/26。一个 13 个字母的词，放在错误的位置却仍然合适，概率是 25/26 的 13 次方，约 0.60。平均下来，大约 40 % 的位置会被排除。我们的例子排除得更多，因为电文是特意挑选的。猜的词越长，排除得越多。',
      en: 'How much does the weakness help? With a random secret text a letter does **not** agree with the one above it with probability 25/26. For a word of 13 letters the probability that a wrong place fits all the same is 25/26 to the power of 13, about 0.60. On average about 40% of the places drop out. In our example it is more, for the message was chosen to suit. The longer the guessed word, the more is ruled out.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Turing hat die Enigma allein geknackt.“', zh: '“图灵一个人破解了恩尼格玛机。”', en: '"Turing broke the Enigma alone."' },
      fix: {
        de: 'Die Polen waren Jahre vorher am Ziel, und in Bletchley arbeiteten Tausende.',
        zh: '波兰人早几年就成功了，而布莱切利园里有几千人在工作。',
        en: 'The Poles were there years earlier, and thousands worked at Bletchley.'
      }
    },
    {
      claim: { de: '„Viele Einstellungen bedeuten Sicherheit.“', zh: '“设置多，就安全。”', en: '"Many settings mean security."' },
      fix: {
        de: 'Nur wenn es keinen Weg gibt, große Mengen davon auf einmal auszuschließen.',
        zh: '只有当没有办法一次排除一大批时，才是这样。',
        en: 'Only if there is no way to rule out large amounts of them at once.'
      }
    },
    {
      claim: { de: '„Wer die Maschine kennt, kann alles lesen.“', zh: '“知道机器构造，就什么都能读懂。”', en: '"Whoever knows the machine can read everything."' },
      fix: {
        de: 'Man braucht den Schlüssel. Moderne Verfahren sind sogar öffentlich bekannt.',
        zh: '还需要密钥。现代加密方法甚至是公开的。',
        en: 'The key is needed. Modern methods are even publicly known.'
      }
    }
  ],
  life: {
    de: '**Passwörter.** Ein langes Passwort hat viele Möglichkeiten. Heißt es aber „Sommer2027“, probieren Angreifer es zuerst. Das ist die gleiche Falle wie der Wetterbericht.\n\n**Im Browser.** Das Schloss neben der Adresse steht für Verfahren, bei denen bekannter Text nicht weiterhilft.\n\n**Spiele es.** Verschlüssle mit einer Freundin oder einem Freund einen Satz und verrate ein Wort daraus. Wie viel schneller geht das Knacken?',
    zh: '**密码。** 长密码有很多可能。但如果它是“Sommer2027”，攻击者会最先试它。这和天气预报是同样的陷阱。\n\n**浏览器里。** 网址旁边的小锁，代表即使知道部分原文也没有用的加密方法。\n\n**玩一玩。** 和朋友一起加密一句话，再透露其中一个词。破解会快多少？',
    en: '**Passwords.** A long password has many possibilities. But if it is "Sommer2027", attackers try it first. This is the same trap as the weather report.\n\n**In the browser.** The padlock next to the address stands for methods in which known text does not help.\n\n**Play it.** Encode a sentence with a friend and give away one word of it. How much faster is the breaking?'
  },
  quiz: [
    {
      q: {
        de: 'Unter dem Geheimtext QWERT vermutet jemand ein Wort mit 5 Buchstaben. Welches scheidet sicher aus?',
        zh: '有人猜测密文 QWERT 对应一个 5 个字母的词。哪个肯定不可能？',
        en: 'Below the secret text QWERT someone suspects a word of 5 letters. Which one is certainly ruled out?'
      },
      options: [{ de: 'HAFEN', zh: 'HAFEN', en: 'HAFEN' }, { de: 'START', zh: 'START', en: 'START' }, { de: 'SONNE', zh: 'SONNE', en: 'SONNE' }],
      answer: 1,
      explain: { de: 'Bei START stünden R und T unter sich selbst.', zh: 'START 中的 R 和 T 会正对着自己。', en: 'With START, R and T would stand below themselves.' }
    },
    {
      q: {
        de: 'Eine kleine Maschine hat 2 Walzen mit je 10 Stellungen und 3 mögliche Steckerbilder. Wie viele Einstellungen gibt es?',
        zh: '一台小机器有 2 个转子，每个 10 个位置，还有 3 种插线方式。共有多少种设置？',
        en: 'A small machine has 2 rotors with 10 positions each and 3 possible plug patterns. How many settings are there?'
      },
      options: [{ de: '300', zh: '300', en: '300' }, { de: '23', zh: '23', en: '23' }, { de: '60', zh: '60', en: '60' }],
      answer: 0,
      explain: { de: '10 · 10 · 3 = 300', zh: '10 × 10 × 3 = 300', en: '10 · 10 · 3 = 300' }
    },
    {
      q: { de: 'Welche Eigenschaft hing mit der Umkehrwalze zusammen?', zh: '哪个特点与反射器有关？', en: 'Which property was connected with the reflector?' },
      options: [
        { de: 'Die Walzen drehten sich schneller.', zh: '转子转得更快。', en: 'The rotors turned faster.' },
        { de: 'Nachrichten wurden kürzer.', zh: '电文变短了。', en: 'Messages became shorter.' },
        { de: 'Ver- und Entschlüsseln gingen mit derselben Einstellung.', zh: '加密和解密可以用同样的设置。', en: 'Encoding and decoding worked with the same setting.' }
      ],
      answer: 2,
      explain: { de: 'Dafür konnte kein Buchstabe zu sich selbst werden.', zh: '代价是任何字母都不能变成自己。', en: 'In return no letter could become itself.' }
    }
  ],
  ledger: [
    { v: 60, calc: () => 5 * 4 * 3, note: '' },
    { v: 17576, calc: () => 26 ** 3, note: '' },
    { v: 150738274937250, calc: () => { let f = 1; for (let i = 7; i <= 26; i++) f *= i; for (let i = 2; i <= 10; i++) f /= i; return Math.round(f / 1024); }, note: '' },
    { v: 1054560, calc: () => 60 * 17576, note: '' },
    { v: 159, calc: () => 60 * 17576 * 150738274937250 / 1e18, note: '' },
    { v: 5, calc: () => Math.round(60 * 17576 * 150738274937250 / 1e6 / 3.156e7 / 1e6), note: '' },
    { v: 0.6, calc: () => (25 / 26) ** 13, note: '' },
    { v: 40, calc: () => Math.round((1 - (25 / 26) ** 13) * 100), note: '' },
    { v: 300, calc: () => 10 * 10 * 3, note: '' }
  ]
});
