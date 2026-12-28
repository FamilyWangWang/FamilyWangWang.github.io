/* IN-C01 · Wissen: Verschlüsselung */
Lab.deep({
  id: 'IN-C01',
  lead: {
    de: 'Gute Verschlüsselung beruht nicht darauf, dass niemand das Verfahren kennt. Geheim ist nur der Schlüssel. Und davon muss es so viele geben, dass Durchprobieren aussichtslos ist.',
    zh: '好的加密并不依靠“没人知道方法”。保密的只有密钥，而且密钥必须多到无法逐个尝试。',
    en: 'Good encryption does not rely on nobody knowing the method. Only the key is secret. And there must be so many keys that trying them out is hopeless.'
  },
  seen: {
    de: 'Drei Ideen aus dem Labor:\n\n<table><tr><th>Versuch</th><th>Ergebnis</th></tr><tr><td>Caesar-Scheibe</td><td>QBWPALY war JUPITER, Schlüssel 7</td></tr><tr><td>Buchstaben zählen</td><td>P war am häufigsten, stand also für E: Schlüssel 11</td></tr><tr><td>Farben mischen</td><td>Anna und Ben erhielten dasselbe Braun, die Spionin nicht</td></tr></table>',
    zh: '实验室里的三个想法：\n\n<table><tr><th>实验</th><th>结果</th></tr><tr><td>恺撒圆盘</td><td>QBWPALY 就是 JUPITER，密钥 7</td></tr><tr><td>统计字母</td><td>P 最常见，所以代表 E：密钥 11</td></tr><tr><td>混合颜色</td><td>安娜和本得到同样的棕色，间谍没有</td></tr></table>',
    en: 'Three ideas from the lab:\n\n<table><tr><th>experiment</th><th>result</th></tr><tr><td>Caesar disc</td><td>QBWPALY was JUPITER, key 7</td></tr><tr><td>counting letters</td><td>P was the most frequent, so it stood for E: key 11</td></tr><tr><td>mixing colours</td><td>Anna and Ben got the same brown, the spy did not</td></tr></table>'
  },
  why: {
    de: '**Warum reichen 25 Schlüssel nicht?** Weil man sie alle ausprobieren kann. Das nennt man einen **Brute-Force-Angriff**. Dagegen hilft nur eines: so viele [[schluessel|Schlüssel]], dass auch der schnellste Computer nie fertig wird.\n\n**Hilft es, die Buchstaben wild durcheinander zu ersetzen?** A wird zu Q, B zu F und so weiter, ohne Regel. Dann gibt es unvorstellbar viele Schlüssel: 26 · 25 · 24 und so weiter, eine Zahl mit 27 Ziffern. Trotzdem ist auch das unsicher. E bleibt der häufigste Buchstabe, und auf ein seltenes Q folgt fast immer ein U. Solche Spuren verraten alles.\n\n**Wie verwischt man die Spuren?** Man wechselt den Schlüssel bei jedem Buchstaben. Im 16. Jahrhundert nahm man dafür ein Merkwort: der erste Buchstabe um L verschoben, der zweite um I, der dritte um E. Nach dem Ende des Wortes begann es von vorn. Das galt 300 Jahre lang als unknackbar, bis man auch darin ein Muster fand: Es wiederholt sich.\n\n**Gibt es ein perfektes Verfahren?** Ja. Der Schlüssel muss zufällig und so lang wie die Nachricht sein, und man darf ihn nur ein einziges Mal benutzen. Dann passt zu jedem denkbaren Text ein Schlüssel, und die Spionin kann nichts ausschließen. Unpraktisch ist nur, dass man den langen Schlüssel vorher sicher übergeben muss.\n\n**Was machte die Enigma?** Diese deutsche Maschine im Zweiten Weltkrieg drehte nach jedem Buchstaben Walzen weiter. Polnische Mathematiker und später das Team um Alan Turing in England knackten sie. Geholfen haben Fehler der Bediener und eine Schwäche: Kein Buchstabe wurde je zu sich selbst. Der Krieg wurde dadurch wohl deutlich kürzer.\n\n**Wie funktioniert der Farbentrick mit Zahlen?** Man nimmt eine Rechnung, die vorwärts leicht und rückwärts schwer ist. Zwei große Primzahlen malzunehmen, dauert einen Augenblick. Aus dem Ergebnis die beiden Primzahlen wiederzufinden, schafft bei 600 Stellen kein Computer. Seit 1976 kennt man Verfahren, die so etwas ausnutzen.\n\n**Woher weiß ich, dass ich mit der richtigen Seite rede?** Verschlüsselung allein genügt nicht. Die Spionin könnte sich als Ben ausgeben. Darum besitzt jede Webseite ein **Zertifikat**, eine Art Ausweis, den eine Prüfstelle unterschrieben hat. Der Browser kontrolliert ihn in Sekundenbruchteilen.\n\n**Warum veröffentlicht man die Verfahren?** Weil dann Tausende Fachleute nach Fehlern suchen können. Ein geheimes Verfahren wirkt nur so lange sicher, bis es jemand verrät. Diese Regel stammt schon von 1883.\n\n**Was ist mit Quantencomputern?** Große, die es noch nicht gibt, könnten die Rechnung mit den Primzahlen umkehren. Darum werden seit 2024 neue Verfahren eingeführt, die auch dagegen schützen sollen. Das eilt, denn verschlüsselte Nachrichten kann man heute speichern und in zwanzig Jahren öffnen. Für ein Urlaubsfoto ist das egal, für Krankenakten oder Staatsgeheimnisse nicht. Banken, Browser und Handys werden deshalb schon jetzt Schritt für Schritt umgestellt, meist ohne dass du etwas davon merkst.\n\n**Ist mein Chat sicher?** Bei vielen Messengern kann nur das Handy des Empfängers die Nachricht öffnen, nicht einmal die Firma dazwischen. Das heißt **Ende-zu-Ende-Verschlüsselung**. Sie schützt aber nicht, wenn jemand einen Screenshot macht oder dein Handy offen herumliegt.',
    zh: '**25 个密钥为什么不够？** 因为可以全部试一遍，这叫**暴力破解**。只有一个办法：[[schluessel|密钥]]多到最快的计算机也试不完。\n\n**把字母毫无规律地乱换有用吗？** A 换成 Q，B 换成 F，如此等等。这样密钥多得无法想象：26 · 25 · 24……是一个 27 位数。可是仍然不安全。E 依旧是最常见的字母，少见的 Q 后面几乎总跟着 U。这些痕迹会泄露一切。\n\n**怎样抹去痕迹？** 每个字母都换一个密钥。16 世纪的人用一个口令词：第一个字母按 L 移动，第二个按 I，第三个按 E，口令用完再从头开始。300 年里人们以为无法破解，直到发现其中也有规律：它会重复。\n\n**有完美的方法吗？** 有。密钥必须随机，和消息一样长，而且只能用一次。这样，任何可能的文本都有一个对应的密钥，间谍什么也排除不了。不方便的只是，必须事先安全地交付这个很长的密钥。\n\n**恩尼格玛机做了什么？** 二战中这种德国机器每打一个字母就转动转子。波兰数学家以及后来英国的艾伦·图灵团队破解了它。帮了忙的是操作员的失误和一个弱点：没有字母会变成它自己。战争大概因此缩短了不少。\n\n**颜色的把戏怎样用数字实现？** 用一种正着算容易、反着算困难的运算。把两个大质数相乘只需一瞬间；而从 600 位的结果找回这两个质数，没有计算机能做到。1976 年以来，人们知道了利用这类运算的方法。\n\n**我怎么知道对方是真的网站？** 光加密还不够，间谍可以冒充本。所以每个网站都有一个**证书**，就像由审核机构签名的身份证，浏览器在一瞬间就核对好。\n\n**为什么要公开方法？** 因为这样就有成千上万的专家来找漏洞。秘密的方法只有在没人泄露之前才显得安全。这条原则 1883 年就提出了。\n\n**量子计算机呢？** 大型量子计算机现在还没有，但它可能把质数的运算反过来。所以从 2024 年起，人们开始采用新的方法，希望也能抵御它。这件事很急，因为加密的消息现在就可以存下来，二十年后再打开。度假照片无所谓，病历或国家机密就不行了。所以银行、浏览器和手机现在就在一步步更换，你多半察觉不到。\n\n**我的聊天安全吗？** 许多聊天软件只有接收者的手机才能打开消息，连中间的公司也不行，这叫**端到端加密**。但如果有人截屏，或者你的手机没锁放在那里，它就保护不了你。',
    en: '**Why are 25 keys not enough?** Because you can try them all. This is called a **brute-force attack**. Only one thing helps: so many [[schluessel|keys]] that even the fastest computer never finishes.\n\n**Does it help to replace the letters in a wild jumble?** A becomes Q, B becomes F and so on, without a rule. Then there are unimaginably many keys: 26 · 25 · 24 and so on, a number with 27 digits. Even so this is not secure either. E remains the most common letter, and a rare Q is almost always followed by a U. Such traces give everything away.\n\n**How do you cover the traces?** You change the key with every letter. In the 16th century people used a keyword for this: the first letter shifted by L, the second by I, the third by E. When the word ended, it began again. For 300 years this was thought to be unbreakable, until a pattern was found in it too: it repeats itself.\n\n**Is there a perfect method?** Yes. The key must be random and as long as the message, and it may be used only once. Then there is a key that fits any conceivable text, and the spy can rule nothing out. The only inconvenience is that the long key must be handed over securely beforehand.\n\n**What did the Enigma do?** This German machine in the Second World War turned rotors on after every letter. Polish mathematicians and later the team around Alan Turing in England broke it. Mistakes by the operators helped, and a weakness: no letter ever became itself. The war was probably a good deal shorter as a result.\n\n**How does the colour trick work with numbers?** You take a calculation that is easy forwards and hard backwards. Multiplying two large prime numbers takes a moment. Finding the two primes again from the result is beyond any computer at 600 digits. Since 1976 methods have been known that make use of such things.\n\n**How do I know I am talking to the right site?** Encryption alone is not enough. The spy could pretend to be Ben. That is why every website has a **certificate**, a kind of identity card signed by a testing body. The browser checks it in a fraction of a second.\n\n**Why are the methods published?** Because then thousands of experts can look for flaws. A secret method seems secure only until someone gives it away. This rule dates from as early as 1883.\n\n**What about quantum computers?** Large ones, which do not exist yet, could reverse the calculation with the primes. That is why new methods have been introduced since 2024 that are meant to protect against them too. This is urgent, because encrypted messages can be stored today and opened in twenty years. For a holiday photo that does not matter, for medical records or state secrets it does. So banks, browsers and phones are already being changed over step by step, mostly without your noticing.\n\n**Is my chat secure?** With many messengers only the receiver’s phone can open the message, not even the company in between. This is called **end-to-end encryption**. But it does not protect you if someone takes a screenshot or your phone lies around unlocked.'
  },
  formula: {
    intro: { de: 'Wie viele Passwörter einer bestimmten Länge gibt es?', zh: '某个长度的密码有多少种？', en: 'How many passwords of a certain length are there?' },
    eq: { de: 'Zahl der Passwörter = Zeichen hoch Länge', zh: '密码数量 = 字符数的“长度”次方，例如 26⁸', en: 'number of passwords = characters to the power of length' },
    read: {
      de: 'Nimm die Zahl der möglichen Zeichen so oft mit sich selbst mal, wie das Passwort lang ist.',
      zh: '把可用字符的数量自乘，乘的次数等于密码长度。',
      en: 'Multiply the number of possible characters by itself as many times as the password is long.'
    },
    symbols: [
      [
        { de: 'Zeichen', zh: '字符数', en: 'characters' },
        {
          de: 'wie viele zur Auswahl stehen: 26 Kleinbuchstaben, mit Großbuchstaben und Ziffern 62',
          zh: '可选多少个：26 个小写字母；加上大写字母和数字共 62 个',
          en: 'how many there are to choose from: 26 small letters, 62 with capitals and digits'
        }
      ],
      [{ de: 'Länge', zh: '长度', en: 'length' }, { de: 'Zahl der Zeichen im Passwort', zh: '密码的字符个数', en: 'number of characters in the password' }]
    ],
    example: {
      de: 'Ein Angreifer testet 10 Milliarden Passwörter pro Sekunde. Du benutzt nur zufällige Kleinbuchstaben.\n\n1. Länge 8: 26⁸ ≈ 209 Milliarden\n\n2. Zeit: 209 : 10 ≈ 21 Sekunden\n\n3. Länge 12: 26¹² ≈ 95 Billiarden\n\n4. Zeit: 95 000 000 Milliarden Möglichkeiten : 10 Milliarden pro Sekunde ≈ 9,5 Millionen Sekunden ≈ 110 Tage\n\nNur vier Zeichen mehr machen aus Sekunden Monate. Mit 16 sind es schon 138 000 Jahre.',
      zh: '攻击者每秒测试 100 亿个密码。你只用随机的小写字母。\n\n1. 长度 8：26⁸ ≈ 2090 亿\n\n2. 时间：2090 : 100 ≈ 21 秒\n\n3. 长度 12：26¹² ≈ 9.5 亿亿\n\n4. 时间：9.5 亿亿 : 每秒 100 亿 ≈ 950 万秒 ≈ 110 天\n\n只多四个字符，几秒就变成几个月。16 个字符则要大约 13.8 万年。',
      en: 'An attacker tests 10 billion passwords per second. You use only random small letters.\n\n1. Length 8: 26⁸ ≈ 209 billion\n\n2. Time: 209 : 10 ≈ 21 seconds\n\n3. Length 12: 26¹² ≈ 95 million billion\n\n4. Time: 95,000,000 billion possibilities : 10 billion per second ≈ 9.5 million seconds ≈ 110 days\n\nJust four more characters turn seconds into months. With 16 it is already 138,000 years.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein geheimes Verfahren ist sicherer als ein bekanntes.“', zh: '“秘密的方法比公开的更安全。”', en: '"A secret method is safer than a known one."' },
      fix: {
        de: 'Selbst erfundene Verfahren haben fast immer Lücken. Geprüfte, öffentliche sind besser.',
        zh: '自己发明的方法几乎总有漏洞。经过检验的公开方法更好。',
        en: 'Home-made methods almost always have gaps. Tested, public ones are better.'
      }
    },
    {
      claim: {
        de: '„Passw0rt! ist sicher, weil Ziffer und Zeichen drin sind.“',
        zh: '“Passw0rt! 很安全，因为有数字和符号。”',
        en: '"Passw0rd! is secure because it has a digit and a symbol."'
      },
      fix: {
        de: 'Solche Tricks stehen in jeder Angriffsliste. Länge und Zufall zählen mehr.',
        zh: '这种花招每份攻击字典里都有。长度和随机性更重要。',
        en: 'Such tricks are in every attack list. Length and randomness count for more.'
      }
    },
    {
      claim: { de: '„Ein Schloss im Browser heißt: Die Seite ist ehrlich.“', zh: '“浏览器显示小锁就说明网站可信。”', en: '"A lock in the browser means: the site is honest."' },
      fix: {
        de: 'Es heißt nur, dass niemand mitliest. Auch Betrüger können eine verschlüsselte Seite haben.',
        zh: '它只表示没有人偷看。骗子也可以有加密的网站。',
        en: 'It only means that nobody is reading along. Fraudsters can have an encrypted site too.'
      }
    },
    {
      claim: { de: '„Ich habe nichts zu verbergen.“', zh: '“我没什么要隐瞒的。”', en: '"I have nothing to hide."' },
      fix: {
        de: 'Du schließt auch die Badezimmertür. Kontodaten, Gesundheit und Chats gehen Fremde nichts an.',
        zh: '你上厕所也会关门。账户、健康和聊天内容与外人无关。',
        en: 'You also close the bathroom door. Account data, health and chats are none of a stranger’s business.'
      }
    }
  ],
  life: {
    de: '**Gutes Passwort.** Würfle vier oder fünf Wörter: „Tulpe Kamin Zebra Montag Schraube“. Das ist lang, zufällig und leicht zu merken. Nimm für jede Seite ein anderes und lass sie dir von einem Passwortmanager merken.\n\n**Zwei Schlösser.** Die Zwei-Faktor-Anmeldung verlangt zusätzlich einen Code auf dem Handy. Ein gestohlenes Passwort allein nützt dann nichts.\n\n**Bastle eine Scheibe.** Zwei Pappkreise, eine Musterklammer, zweimal das Alphabet. Als Schlüssel eignet sich das Datum.\n\n**Bankkarte.** Beim Bezahlen beweist der Chip, dass er den Schlüssel kennt, ohne ihn zu verraten.',
    zh: '**好密码。** 随机抽四五个词：“郁金香 壁炉 斑马 星期一 螺丝”。又长、又随机、又好记。每个网站用不同的密码，让密码管理器替你记住。\n\n**两把锁。** 双重验证还要求输入手机上的验证码，这样光偷到密码也没用。\n\n**做一个密码盘。** 两个纸板圆盘、一枚两脚钉、写两遍字母表。日期可以当密钥。\n\n**银行卡。** 付款时，芯片能证明自己知道密钥，却不会把密钥说出来。',
    en: '**A good password.** Pick four or five words at random: "tulip chimney zebra Monday screw". That is long, random and easy to remember. Take a different one for each site and let a password manager remember them for you.\n\n**Two locks.** Two-factor login also asks for a code on your phone. A stolen password alone is then of no use.\n\n**Make a disc.** Two cardboard circles, a paper fastener, the alphabet twice. The date makes a good key.\n\n**Bank card.** When paying, the chip proves that it knows the key without giving it away.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Zahlenschloss hat 4 Räder mit den Ziffern 0 bis 9. Wie viele Einstellungen gibt es?',
        zh: '一把密码锁有 4 个转轮，每个有数字 0 到 9。共有多少种组合？',
        en: 'A combination lock has 4 wheels with the digits 0 to 9. How many settings are there?'
      },
      options: [{ de: '40', zh: '40', en: '40' }, { de: '10 000', zh: '10 000', en: '10,000' }, { de: '6561', zh: '6561', en: '6561' }],
      answer: 1,
      explain: { de: '10 · 10 · 10 · 10 = 10 000', zh: '10 · 10 · 10 · 10 = 10 000', en: '10 · 10 · 10 · 10 = 10,000' }
    },
    {
      q: {
        de: 'Was macht ein Passwort aus Kleinbuchstaben am wirksamsten sicherer?',
        zh: '怎样最有效地让一个小写字母密码更安全？',
        en: 'What makes a password of small letters more secure most effectively?'
      },
      options: [
        { de: 'einen Buchstaben durch eine Ziffer ersetzen', zh: '把一个字母换成数字', en: 'replacing one letter by a digit' },
        { de: 'es jeden Tag einmal laut sagen', zh: '每天大声念一遍', en: 'saying it aloud once a day' },
        { de: 'vier zufällige Buchstaben anhängen', zh: '再加四个随机字母', en: 'adding four random letters' }
      ],
      answer: 2,
      explain: { de: 'Jeder weitere Buchstabe vervielfacht die Möglichkeiten mit 26.', zh: '每多一个字母，可能性就乘以 26。', en: 'Each further letter multiplies the possibilities by 26.' }
    },
    {
      q: {
        de: 'In einem langen, nach Caesar verschlüsselten deutschen Text ist H der häufigste Buchstabe. Welcher Schlüssel ist am wahrscheinlichsten?',
        zh: '一篇用恺撒方法加密的长德语文本里，最常见的字母是 H。最可能的密钥是？',
        en: 'In a long German text encrypted by Caesar’s method, H is the most common letter. Which key is most likely?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '8', zh: '8', en: '8' }, { de: '7', zh: '7', en: '7' }],
      answer: 0,
      explain: { de: 'H steht wohl für E: E, F, G, H sind drei Schritte.', zh: 'H 很可能代表 E：从 E 到 F、G、H 是三步。', en: 'H probably stands for E: from E to F, G, H is three steps.' }
    }
  ],
  ledger: [
    { v: 208.8, calc: () => 26 ** 8 / 1e9, note: 'text: 209' },
    { v: 20.9, calc: () => 26 ** 8 / 1e10, note: 'text: 21' },
    { v: 110.45, calc: () => 26 ** 12 / 1e10 / 86400, note: 'text: 110' },
    { v: 9.54, calc: () => 26 ** 12 / 1e16, note: 'text: 9.5' },
    { v: 138188, calc: () => 26 ** 16 / 1e10 / 86400 / 365.25, note: 'text: 138 000' }
  ]
});
