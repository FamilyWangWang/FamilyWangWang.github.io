/* IN-B09 · Wissen: Länge, Zufall und die Rechnung des Angreifers */
Lab.deep({
  id: 'IN-B09',
  lead: {
    de: 'Ein Passwort ist so stark, wie viele andere es hätte sein können. Jedes zusätzliche Zeichen vervielfacht diese Zahl. Das gilt aber nur, wenn wirklich der Zufall gewählt hat.',
    zh: '密码有多强，取决于它本来还可能是多少种别的样子。每多一个字符，这个数就成倍增加。但前提是，它真的是随机选出来的。',
    en: 'A password is as strong as the number of others it could have been. Every additional sign multiplies this number. But this only holds if it was really chosen by chance.'
  },
  seen: {
    de: 'Angenommen waren eine Milliarde Versuche je Sekunde (Modellwert) und rein zufällige Passwörter.\n\n<table><tr><th>Passwort</th><th>Zeit für alle Möglichkeiten</th></tr><tr><td>8 Kleinbuchstaben</td><td>3,5 Minuten</td></tr><tr><td>8 Zeichen mit Sonderzeichen</td><td>77 Tage</td></tr><tr><td>12 Kleinbuchstaben</td><td>3 Jahre</td></tr><tr><td>14 Kleinbuchstaben</td><td>2044 Jahre</td></tr><tr><td>4 Würfelwörter</td><td>42 Tage</td></tr><tr><td>5 Würfelwörter</td><td>901 Jahre</td></tr></table>',
    zh: '假设每秒试十亿次（模型值），密码完全随机。\n\n<table><tr><th>密码</th><th>试完所有可能的时间</th></tr><tr><td>8 个小写字母</td><td>3.5 分钟</td></tr><tr><td>8 个字符，含特殊符号</td><td>77 天</td></tr><tr><td>12 个小写字母</td><td>3 年</td></tr><tr><td>14 个小写字母</td><td>2044 年</td></tr><tr><td>4 个骰子单词</td><td>42 天</td></tr><tr><td>5 个骰子单词</td><td>901 年</td></tr></table>',
    en: 'One billion tries per second (model value) and purely random passwords were assumed.\n\n<table><tr><th>password</th><th>time for all possibilities</th></tr><tr><td>8 small letters</td><td>3.5 minutes</td></tr><tr><td>8 signs with symbols</td><td>77 days</td></tr><tr><td>12 small letters</td><td>3 years</td></tr><tr><td>14 small letters</td><td>2044 years</td></tr><tr><td>4 dice words</td><td>42 days</td></tr><tr><td>5 dice words</td><td>901 years</td></tr></table>'
  },
  why: {
    de: '**Warum wird multipliziert und nicht addiert?** Zu jedem Anfang passt jedes Ende. Hast du 26 mögliche Anfangsbuchstaben, gibt es zu jedem davon wieder 26 zweite Buchstaben. Das sind 26 Gruppen zu je 26, also 676. Beim dritten Buchstaben geht das Spiel weiter.\n\n**Warum schlägt Länge die Sonderzeichen?** Sonderzeichen vergrößern die **Basis**, zum Beispiel von 26 auf 95. Das ist je Stelle ein Faktor von knapp 4. Ein zusätzlicher Kleinbuchstabe bringt dagegen einen Faktor 26. Vier weitere Buchstaben ergeben 26 · 26 · 26 · 26 = 456 976. Die Sonderzeichen auf acht Stellen kommen nur auf etwa 32 000. Am besten ist natürlich beides zusammen.\n\n**Woher hat ein Angreifer so viele Versuche?** An der Anmeldeseite hat er sie nicht, denn dort wird nach einigen Fehlern gesperrt. Gefährlich wird es, wenn jemand die Datenbank eines Dienstes stiehlt. Darin stehen hoffentlich keine Passwörter, sondern nur ihre Fingerabdrücke. Damit kann er zu Hause in Ruhe vergleichen, so schnell seine Rechner es schaffen. Gute Dienste benutzen absichtlich **langsame** Verfahren, die nur wenige Versuche je Sekunde erlauben.\n\n**Warum hilft ein Muster dem Angreifer?** Er probiert nicht von aaaaaaaa bis zzzzzzzz. Zuerst kommen Listen mit Millionen gestohlener Passwörter, dann Wörterbücher, dann Abwandlungen: großer Anfangsbuchstabe, Jahreszahl, Ausrufezeichen. „Fußball2026!“ sieht kompliziert aus, steht aber weit vorn in der Reihe. Unsere Rechnung mit allen Möglichkeiten gilt für solche Passwörter nicht.\n\n**Warum sind gewürfelte Wörter trotz Wörterbuch sicher?** Der Angreifer darf die Liste sogar kennen. Er weiß nur nicht, welche Wörter gefallen sind. Fünf Würfel zeigen eines von 6 · 6 · 6 · 6 · 6 = 7776 Ergebnissen. Fünf Wörter hintereinander ergeben über 28 Trillionen Möglichkeiten. Merken kannst du sie dir mit einer verrückten Geschichte.\n\n**Warum überhaupt den Zufall würfeln lassen?** Menschen sind schlechte Zufallsgeneratoren. Sie nehmen gern Wörter, die zusammenpassen, und meiden Doppelungen. Würfel haben keine Vorlieben.\n\n**Was bringt der zweite Schritt?** Selbst das beste Passwort kann jemand auf einer gefälschten Seite abfangen. Wird zusätzlich eine Bestätigung am Handy verlangt, fehlt ihm noch etwas, das du **besitzt**. Das ist ein ganz anderes Hindernis als mehr Rechenzeit.',
    zh: '**为什么是乘而不是加？** 每一个开头都可以配任何结尾。有 26 个可能的首字母，每个后面又有 26 个第二字母，就是 26 组、每组 26 个，共 676 个。到第三个字母也照此继续。\n\n**为什么长度胜过特殊符号？** 特殊符号增大的是**底数**，例如从 26 到 95，每一位只多出不到 4 倍。而多一个小写字母就是 26 倍。多四个字母是 26 × 26 × 26 × 26 = 456 976 倍。八位都用特殊符号，也只有约 32 000 倍。当然，两者都用最好。\n\n**攻击者哪来那么多次机会？** 在登录页面上没有，因为错几次就会被锁定。危险的是有人偷走了网站的数据库。里面存的但愿不是密码，而只是密码的指纹。这样他就能在家里慢慢比对，计算机有多快就试多快。好的网站故意使用**很慢的**方法，每秒只能试很少几次。\n\n**为什么有规律会帮到攻击者？** 他不会从 aaaaaaaa 试到 zzzzzzzz。先试几百万个被盗过的密码，再试词典，再试各种变形：首字母大写、年份、感叹号。“Fussball2026!”看着复杂，却排在很前面。我们按所有可能来计算的方法，对这样的密码不成立。\n\n**掷骰子选的词明明在词典里，为什么安全？** 攻击者甚至可以知道这张词表，只是不知道掷出了哪些词。五颗骰子有 6 × 6 × 6 × 6 × 6 = 7776 种结果。连续五个词就有 28 × 10¹⁸ 以上种可能。你可以编一个荒唐的故事来记住它们。\n\n**为什么要让骰子来决定？** 人不擅长随机。人喜欢选搭配得上的词，还会避开重复。骰子没有偏好。\n\n**第二步验证有什么用？** 再好的密码，也可能在假网站上被人骗走。如果还要在手机上确认，他就还缺一样**你持有的**东西。这和增加计算时间是完全不同的障碍。',
    en: '**Why multiply and not add?** Every ending fits every beginning. If you have 26 possible first letters, there are again 26 second letters for each of them. That makes 26 groups of 26, so 676. With the third letter the game goes on.\n\n**Why does length beat symbols?** Symbols enlarge the **base**, for example from 26 to 95. Per place this is a factor of just under 4. An additional small letter, in contrast, brings a factor of 26. Four more letters make 26 · 26 · 26 · 26 = 456,976. Symbols on eight places only come to about 32,000. Both together is best, of course.\n\n**Where does an attacker get so many tries?** Not at the login page, because there it locks after a few mistakes. It becomes dangerous when someone steals a service\'s database. Hopefully it does not contain passwords but only their fingerprints. With these they can compare at home in peace, as fast as their computers manage. Good services deliberately use **slow** methods that allow only few tries per second.\n\n**Why does a pattern help the attacker?** They do not try from aaaaaaaa to zzzzzzzz. First come lists of millions of stolen passwords, then dictionaries, then variations: capital first letter, year, exclamation mark. “Football2026!” looks complicated but is far ahead in the queue. Our calculation with all possibilities does not hold for such passwords.\n\n**Why are words chosen by dice safe in spite of a dictionary?** The attacker may even know the list. They just do not know which words came up. Five dice show one of 6 · 6 · 6 · 6 · 6 = 7776 results. Five words in a row make more than 28 quintillion possibilities. You can remember them with a crazy story.\n\n**Why let dice decide at all?** People are poor random generators. They like to take words that go together and avoid repetitions. Dice have no preferences.\n\n**What does the second step bring?** Even the best password can be caught on a fake page. If a confirmation on the phone is required as well, the attacker still lacks something that you **own**. That is quite a different obstacle from more computing time.'
  },
  formula: {
    intro: { de: 'Anzahl der zufälligen Passwörter:', zh: '随机密码的个数：', en: 'Number of random passwords:' },
    eq: 'N = a^L',
    read: { de: 'Zahl der erlaubten Zeichen hoch Länge.', zh: '允许的字符数的“长度”次方。', en: 'Number of allowed signs to the power of the length.' },
    symbols: [
      ['N', { de: 'Anzahl der Möglichkeiten', zh: '可能的个数', en: 'number of possibilities' }],
      ['a', { de: 'Anzahl der erlaubten Zeichen', zh: '允许的字符数', en: 'number of allowed signs' }],
      ['L', { de: 'Länge des Passworts', zh: '密码长度', en: 'length of the password' }]
    ],
    example: {
      de: '8 Kleinbuchstaben: 26 hoch 8 sind rund 209 Milliarden. Bei einer Milliarde Versuchen je Sekunde: 209 Sekunden.',
      zh: '8 个小写字母：26 的 8 次方约 2090 亿。每秒试十亿次：209 秒。',
      en: '8 small letters: 26 to the power 8 is about 209 billion. At one billion tries per second: 209 seconds.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein a durch @ zu ersetzen macht das Passwort viel sicherer.“', zh: '“把 a 换成 @ 会安全得多。”', en: '“Replacing an a by @ makes the password much safer.”' },
      fix: {
        de: 'Solche Ersetzungen probieren Programme gleich mit. Ein paar zufällige Zeichen mehr helfen weit mehr.',
        zh: '程序会顺带试这些替换。多几个随机字符有用得多。',
        en: 'Programs try such replacements along the way. A few more random signs help far more.'
      }
    },
    {
      claim: { de: '„Man muss Passwörter jeden Monat ändern.“', zh: '“密码必须每月更换。”', en: '“You have to change passwords every month.”' },
      fix: {
        de: 'Ein starkes, eigenes Passwort darf bleiben. Ändern musst du es sofort, wenn es vielleicht jemand kennt.',
        zh: '强而独立的密码可以一直用。如果可能已经泄露，就要马上改。',
        en: 'A strong password of its own may stay. You have to change it at once if somebody may know it.'
      }
    },
    {
      claim: { de: '„Mich hackt niemand, ich bin nicht wichtig.“', zh: '“没人会黑我，我又不重要。”', en: '“Nobody hacks me, I am not important.”' },
      fix: {
        de: 'Programme probieren gestohlene Zugänge bei Millionen Menschen aus, ohne jemanden auszusuchen.',
        zh: '程序会对几百万人逐一试用偷来的账号，并不挑选对象。',
        en: 'Programs try stolen logins on millions of people without picking anyone.'
      }
    }
  ],
  life: {
    de: '**Fahrradschloss:** Vier Rädchen mit je zehn Ziffern haben 10 000 Stellungen. Wer alle zwei Sekunden eine probiert, braucht dafür höchstens etwa fünfeinhalb Stunden.\n\n**Handy-Code:** Sechs Ziffern sind nur eine Million Möglichkeiten. Sicher ist er, weil das Gerät nach Fehlern immer länger wartet.\n\n**Kennzeichen und Seriennummern:** Auch dort rechnet man so aus, ob genug Kombinationen da sind.\n\n**Zum Ausprobieren:** Würfle fünfmal mit je fünf Würfeln und schlage die Wörter in einer „Diceware“-Liste nach. Haben andere deinen Zettel gesehen, würfle für ein echtes Passwort neu.',
    zh: '**自行车锁：** 四个转轮，每个十个数字，共 10 000 种。两秒试一种，最多约五个半小时。\n\n**手机锁屏码：** 六位数字只有一百万种可能。它之所以安全，是因为输错后手机会让你越等越久。\n\n**车牌和序列号：** 也是这样计算组合够不够用。\n\n**动手试试：** 每次掷五颗骰子，掷五次，在“Diceware”词表里查出单词。如果别人看过你的纸条，真正要用的密码就重新掷。',
    en: '**Bicycle lock:** four wheels with ten digits each have 10,000 positions. Whoever tries one every two seconds needs at most about five and a half hours.\n\n**Phone code:** six digits are only one million possibilities. It is safe because the phone waits longer and longer after mistakes.\n\n**Number plates and serial numbers:** there too you work out in this way whether there are enough combinations.\n\n**Try it out:** roll five dice five times and look up the words in a “Diceware” list. If others have seen your slip of paper, roll again for a real password.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Code hat 3 zufällige Zeichen: erst ein Kleinbuchstabe (26), dann zwei Ziffern. Wie viele Codes gibt es?',
        zh: '一个代码由 3 个随机字符组成：先一个小写字母（26 种），再两位数字。共有多少种？',
        en: 'A code has 3 random signs: first a small letter (26), then two digits. How many codes are there?'
      },
      options: [{ de: '46', zh: '46', en: '46' }, { de: '2600', zh: '2600', en: '2600' }, { de: '520', zh: '520', en: '520' }],
      answer: 1,
      explain: { de: '26 · 10 · 10 = 2600.', zh: '26 × 10 × 10 = 2600。', en: '26 · 10 · 10 = 2600.' }
    },
    {
      q: {
        de: 'Ein zufälliges Passwort aus Kleinbuchstaben wird von 10 auf 12 Zeichen verlängert. Wievielmal so viele Möglichkeiten gibt es?',
        zh: '一个随机的小写字母密码从 10 位加长到 12 位。可能数变为几倍？',
        en: 'A random password of small letters is lengthened from 10 to 12 signs. How many times as many possibilities are there?'
      },
      options: [{ de: '2-mal', zh: '2 倍', en: '2 times' }, { de: '52-mal', zh: '52 倍', en: '52 times' }, { de: '676-mal', zh: '676 倍', en: '676 times' }],
      answer: 2,
      explain: { de: '26 · 26 = 676.', zh: '26 × 26 = 676。', en: '26 · 26 = 676.' }
    },
    {
      q: {
        de: 'Der Angreifer kauft einen zehnmal schnelleren Rechner. Was gleicht das bei einem zufälligen Ziffernpasswort genau aus?',
        zh: '攻击者买了快十倍的计算机。随机数字密码怎样正好抵消？',
        en: 'The attacker buys a computer ten times as fast. What exactly makes up for this in a random password of digits?'
      },
      options: [
        { de: 'eine Ziffer mehr', zh: '多一位数字', en: 'one more digit' },
        { de: 'zehn Ziffern mehr', zh: '多十位数字', en: 'ten more digits' },
        { de: 'doppelte Länge', zh: '长度加倍', en: 'twice the length' }
      ],
      answer: 0,
      explain: { de: 'Jede Ziffer bringt den Faktor 10.', zh: '每一位数字带来 10 倍。', en: 'Every digit brings the factor 10.' }
    }
  ],
  ledger: [
    { v: 3.5, calc: () => 26 ** 8 / 1e9 / 60, note: 'min' },
    { v: 77, calc: () => 95 ** 8 / 1e9 / 86400, note: 'd' },
    { v: 3, calc: () => 26 ** 12 / 1e9 / 31557600, note: 'a' },
    { v: 2044, calc: () => 26 ** 14 / 1e9 / 31557600, note: 'a' },
    { v: 42, calc: () => 7776 ** 4 / 1e9 / 86400, note: 'd' },
    { v: 901, calc: () => 7776 ** 5 / 1e9 / 31557600, note: 'a' },
    { v: 676, calc: () => 26 * 26, note: '' },
    { v: 456976, calc: () => 26 ** 4, note: '' },
    { v: 32000, calc: () => Math.round((95 / 26) ** 8 / 1000) * 1000, note: '' },
    { v: 7776, calc: () => 6 ** 5, note: '' },
    { v: 28, calc: () => 7776 ** 5 / 1e18, note: 'e18' },
    { v: 209, calc: () => 26 ** 8 / 1e9, note: 's' },
    { v: 10000, calc: () => 10 ** 4, note: '' },
    { v: 2600, calc: () => 26 * 100, note: '' }
  ]
});
