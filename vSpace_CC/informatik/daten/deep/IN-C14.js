/* IN-C14 · Wissen: Rechnen im Kreis, hin und zurück */
Lab.deep({
  id: 'IN-C14',
  lead: {
    de: 'RSA macht aus einer Zahl durch Potenzieren mit Rest eine andere. Der Rückweg ist leicht, wenn man zwei geheime Primzahlen kennt, und praktisch unmöglich, wenn man sie nicht kennt.',
    zh: 'RSA 用“乘方再取余数”把一个数变成另一个。如果知道两个秘密的质数，回去很容易；不知道，就几乎不可能。',
    en: 'RSA turns one number into another by taking powers with remainder. The way back is easy if you know two secret primes, and practically impossible if you do not.'
  },
  seen: {
    de: '<table><tr><th>Menschen</th><th>Geheimschlüssel für alle Paare</th><th>Schlüssel bei Paaren aus öffentlich und geheim</th></tr><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>5</td><td>10</td><td>10</td></tr><tr><td>10</td><td>45</td><td>20</td></tr></table>\n\nMit Rest bei 33 wurde aus 5 das Geheimnis 26 und mit dem geheimen Exponenten 7 wieder 5. Mit dem falschen Exponenten 5 kam 23 heraus. Das Zerlegen durch bloßes Probieren dauerte bei 20 Stellen 10 s, bei 30 Stellen 12 Tage, bei 40 Stellen rund 3200 Jahre (Modell: eine Milliarde Teilungen je Sekunde).',
    zh: '<table><tr><th>人数</th><th>每两人一把的密钥</th><th>公开加秘密的钥匙对，共几把</th></tr><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>5</td><td>10</td><td>10</td></tr><tr><td>10</td><td>45</td><td>20</td></tr></table>\n\n取除以 33 的余数，5 变成密文 26，用秘密指数 7 又变回 5。用错误的指数 5，得到 23。靠逐个试除来分解，20 位要 10 秒，30 位要 12 天，40 位约 3200 年（模型：每秒十亿次除法）。',
    en: '<table><tr><th>people</th><th>secret keys for all pairs</th><th>keys with pairs of public and secret</th></tr><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>5</td><td>10</td><td>10</td></tr><tr><td>10</td><td>45</td><td>20</td></tr></table>\n\nWith the remainder at 33, 5 became the secret 26 and with the secret exponent 7 it became 5 again. With the wrong exponent 5, 23 came out. Splitting by mere trying took 10 s for 20 digits, 12 days for 30 digits, about 3200 years for 40 digits (model: one billion divisions per second).'
  },
  why: {
    de: '**Warum ist das Verteilen von Schlüsseln so schwer?** Bevor man geheim schreiben kann, muss der Schlüssel zum Partner. Schickt man ihn offen, kann ihn jeder mitlesen. Früher reisten Boten mit Koffern. Das öffentliche Schloss dreht den Gedanken um: Verschickt wird nur etwas, das jeder sehen darf.\n\n**Warum rechnet man mit Resten?** Ohne Reste könnte man die Nachricht leicht zurückholen: Wer 64 sieht, zieht die dritte Wurzel und hat 4. Mit Rest bei 33 steht da aber 31. Die Werte springen scheinbar wild im Kreis herum, und eine Wurzel hilft nicht weiter.\n\n**Warum kommt man mit hoch 7 zurück?** Erst hoch 3, dann hoch 7 ist zusammen hoch 21. Bei Resten durch 33 wiederholen sich die Potenzen jeder Zahl nach höchstens 20 Schritten. Hoch 21 ist also dasselbe wie hoch 1, und das ist die Nachricht selbst. Die 20 erhält man aus den Primfaktoren: (3 − 1) · (11 − 1).\n\n**Wo steckt das Geheimnis?** Öffentlich sind 33 und 3. Wer die 20 kennt, findet die 7 sofort: Welche Zahl mal 3 lässt beim Teilen durch 20 den Rest 1? Für die 20 braucht man aber die Faktoren 3 und 11. Alles hängt daran, dass niemand die große Zahl **zerlegen** kann.\n\n**Warum ist Zerlegen so viel schwerer als Malnehmen?** Zwei Zahlen mit je 20 Stellen malzunehmen, schafft man mit rund 400 kleinen Rechnungen. Für den Rückweg kennt niemand ein ähnlich schnelles Verfahren. Bloßes Probieren muss bis zur Wurzel der Zahl laufen. Bei 40 Stellen sind das 10 hoch 20 Versuche.\n\n**Wie groß sind echte Schlüssel?** Es gibt klügere Methoden als Probieren. Damit wurde 2020 eine Zahl mit 250 Stellen zerlegt, mit gewaltigem Rechenaufwand. Üblich sind heute Schlüssel mit 617 Stellen oder mehr. Jede weitere Stelle macht es dem Angreifer schwerer, den Benutzer kostet sie fast nichts.\n\n**Wird eine ganze Datei so verschlüsselt?** Nein, das wäre zu langsam. Man würfelt einen kurzen gewöhnlichen Schlüssel aus, schickt nur diesen mit dem öffentlichen Verfahren und benutzt ihn für den Rest. Außerdem mischt man vorher Zufall in die Nachricht. Sonst könnte jemand einfach alle kurzen Nachrichten selbst verschlüsseln und vergleichen.\n\n**Woher weiß ich, wessen Schloss ich benutze?** Das ist die schwache Stelle. Ein Betrüger könnte sein eigenes Schloss hinhängen und behaupten, es sei das der Bank. Deshalb bestätigen vertrauenswürdige Stellen mit einer digitalen Unterschrift, welcher öffentliche Schlüssel zu welcher Internetadresse gehört. Der Browser prüft dieses Zertifikat bei jedem Aufruf mit https.\n\n**Wie funktioniert so eine Unterschrift?** Man dreht die Reihenfolge um. Die Firma rechnet mit ihrem **geheimen** Exponenten, und jeder kann mit dem öffentlichen nachprüfen. Bei unserem kleinen Beispiel: Aus 5 wird mit hoch 7 die 14, denn 5 hoch 7 ist 78 125 und lässt bei 33 den Rest 14. Wer 14 hoch 3 rechnet, bekommt 2744 mit Rest 5. Das passt, also muss der Absender die 7 gekannt haben. Unterschrieben wird nicht der ganze Text, sondern sein kurzer Fingerabdruck.\n\n**Wer hat es erfunden?** Ronald Rivest, Adi Shamir und Leonard Adleman veröffentlichten es 1977, ihre Anfangsbuchstaben ergeben den Namen. Später kam heraus, dass der britische Mathematiker Clifford Cocks schon 1973 auf dieselbe Idee gekommen war. Er arbeitete für einen Geheimdienst und durfte bis 1997 nichts davon erzählen.\n\n**Bleibt RSA sicher?** Für einen großen Quantencomputer gibt es seit 1994 ein schnelles Verfahren zum Zerlegen. Solche Maschinen sind bisher viel zu klein dafür. Man stellt trotzdem schon um, denn heute abgehörte Nachrichten könnten später geöffnet werden. Die ersten Normen für neue Verfahren, die auch Quantencomputern widerstehen sollen, erschienen 2024 in den USA.',
    zh: '**分发钥匙为什么这么难？** 秘密通信之前，钥匙得先送到对方手里。公开寄送，谁都能看到。从前要靠信使提着箱子跑。公开的锁把思路倒了过来：寄出去的只是人人都可以看的东西。\n\n**为什么用余数来计算？** 不取余数，消息很容易还原：看到 64，开三次方就是 4。取除以 33 的余数，看到的却是 31。数值似乎在圆圈上乱跳，开方帮不上忙。\n\n**为什么 7 次方能回来？** 先 3 次方再 7 次方，合起来是 21 次方。对 33 取余数时，每个数的乘方最多 20 步就重复。所以 21 次方与 1 次方一样，也就是消息本身。20 由质因数得来：(3 − 1) × (11 − 1)。\n\n**秘密藏在哪里？** 公开的是 33 和 3。知道 20 的人马上能找到 7：哪个数乘 3，除以 20 余 1？但要得到 20，就需要因数 3 和 11。一切都取决于没有人能把那个大数**分解**。\n\n**分解为什么比相乘难得多？** 两个 20 位数相乘，约 400 次小运算就够了。反过来，没有人知道同样快的方法。单纯试除要一直试到这个数的平方根。40 位时就是 10 的 20 次方次。\n\n**真正的钥匙有多大？** 有比试除更聪明的方法。2020 年，人们花费巨大的计算量分解了一个 250 位的数。如今常用的钥匙有 617 位或更多。每多一位，攻击者就更难，而使用者几乎不费什么力。\n\n**整个文件都这样加密吗？** 不，那太慢。先随机生成一把短的普通钥匙，只把它用公开方法寄出，其余内容就用这把钥匙加密。而且事先还要在消息里掺入随机数。否则别人只要把所有短消息自己加密一遍，再对照就行了。\n\n**我怎么知道用的是谁的锁？** 这是薄弱之处。骗子可以挂上自己的锁，说那是银行的。所以由可信机构用数字签名来证明哪把公开钥匙属于哪个网址。每次访问 https 网页时，浏览器都会检查这份证书。\n\n**这样的签名是怎么做的？** 把顺序倒过来。公司用自己的**秘密**指数计算，任何人都能用公开指数检验。在我们的小例子里：5 的 7 次方是 78 125，除以 33 余 14，所以 5 变成 14。再算 14 的 3 次方，得 2744，余 5。对得上，说明发送者一定知道那个 7。签的不是整篇文字，而是它的简短指纹。\n\n**是谁发明的？** 罗纳德·李维斯特、阿迪·萨莫尔和伦纳德·阿德曼在 1977 年公布，名称由三人姓氏的首字母组成。后来人们才知道，英国数学家克利福德·科克斯早在 1973 年就想到了同样的办法。他为情报机构工作，直到 1997 年才获准公开。\n\n**RSA 会一直安全吗？** 对大型量子计算机来说，1994 年就有了快速分解的方法。目前的这类机器还小得远远不够。但人们已经开始更换，因为今天被截获的消息，以后可能被打开。2024 年美国发布了第一批新方法的标准，它们应当也能抵御量子计算机。',
    en: '**Why is distributing keys so hard?** Before you can write in secret, the key has to get to your partner. If you send it openly, anyone can read it. In former times messengers travelled with cases. The public lock turns the idea round: only something that everyone may see is sent.\n\n**Why calculate with remainders?** Without remainders you could easily get the message back: whoever sees 64 takes the cube root and has 4. With the remainder at 33, however, there is 31. The values seem to jump wildly around the circle, and a root does not help.\n\n**Why does the power 7 lead back?** First to the power 3, then to the power 7 is together to the power 21. With remainders at 33 the powers of every number repeat after at most 20 steps. So the power 21 is the same as the power 1, and that is the message itself. You get the 20 from the prime factors: (3 − 1) · (11 − 1).\n\n**Where is the secret?** Public are 33 and 3. Whoever knows the 20 finds the 7 at once: which number times 3 leaves the remainder 1 when divided by 20? But for the 20 you need the factors 3 and 11. Everything depends on nobody being able to **split** the large number.\n\n**Why is splitting so much harder than multiplying?** Multiplying two numbers of 20 digits each takes about 400 small calculations. For the way back nobody knows a similarly fast method. Mere trying has to run up to the square root of the number. For 40 digits that is 10 to the power 20 tries.\n\n**How large are real keys?** There are cleverer methods than trying. With them a number of 250 digits was split in 2020, with an enormous amount of computing. Keys with 617 digits or more are usual today. Every further digit makes it harder for the attacker, while it costs the user almost nothing.\n\n**Is a whole file encrypted like this?** No, that would be too slow. You make up a short ordinary key at random, send only this with the public method and use it for the rest. Besides, chance is mixed into the message beforehand. Otherwise someone could simply encrypt all short messages themselves and compare.\n\n**How do I know whose lock I am using?** This is the weak spot. A fraudster could hang up their own lock and claim that it is the bank\'s. So trustworthy bodies confirm with a digital signature which public key belongs to which internet address. The browser checks this certificate every time you open a page with https.\n\n**How does such a signature work?** You turn the order round. The company calculates with its **secret** exponent, and anyone can check with the public one. In our small example: to the power 7, 5 becomes 14, for 5 to the power 7 is 78,125 and leaves the remainder 14 at 33. Whoever calculates 14 to the power 3 gets 2744 with remainder 5. That fits, so the sender must have known the 7. Not the whole text is signed but its short fingerprint.\n\n**Who invented it?** Ronald Rivest, Adi Shamir and Leonard Adleman published it in 1977, their initials make up the name. Later it came out that the British mathematician Clifford Cocks had already had the same idea in 1973. He worked for an intelligence service and was not allowed to tell anyone until 1997.\n\n**Will RSA stay safe?** For a large quantum computer there has been a fast method of splitting since 1994. So far such machines are much too small for it. People are switching over all the same, for messages tapped today could be opened later. The first standards for new methods that are meant to withstand quantum computers too appeared in the USA in 2024.'
  },
  formula: {
    intro: { de: 'Mit n = p · q und φ = (p − 1) · (q − 1):', zh: '设 n = p × q，φ = (p − 1) × (q − 1)：', en: 'With n = p · q and φ = (p − 1) · (q − 1):' },
    eq: 'c = mᵉ mod n ,   m = cᵈ mod n ,   e · d mod φ = 1',
    read: {
      de: 'Hoch e verschlüsselt, hoch d entschlüsselt. e mal d ist eins mehr als ein Vielfaches von φ.',
      zh: 'e 次方加密，d 次方解密。e 乘 d 比 φ 的某个倍数大一。',
      en: 'To the power e encrypts, to the power d decrypts. e times d is one more than a multiple of φ.'
    },
    symbols: [
      ['n, e', { de: 'öffentlicher Schlüssel, hier 33 und 3', zh: '公开钥匙，这里是 33 和 3', en: 'public key, here 33 and 3' }],
      ['d', { de: 'geheimer Schlüssel, hier 7', zh: '秘密钥匙，这里是 7', en: 'secret key, here 7' }],
      ['m, c', { de: 'Nachricht und Geheimnis', zh: '消息和密文', en: 'message and secret' }],
      ['p, q', { de: 'geheime Primzahlen, hier 3 und 11', zh: '秘密质数，这里是 3 和 11', en: 'secret primes, here 3 and 11' }]
    ],
    example: {
      de: 'm = 5: 125 = 3 · 33 + 26, also c = 26. Und 3 · 7 = 21 = 20 + 1.',
      zh: 'm = 5：125 = 3 × 33 + 26，所以 c = 26。而 3 × 7 = 21 = 20 + 1。',
      en: 'm = 5: 125 = 3 · 33 + 26, so c = 26. And 3 · 7 = 21 = 20 + 1.'
    },
    deeper: {
      de: 'Große Potenzen berechnet man durch fortgesetztes Quadrieren. Für 26⁷ mod 33: 26² = 676, Rest 16; 16² = 256, Rest 25, das ist 26⁴. Dann 26⁷ = 26⁴ · 26² · 26, also 25 · 16 = 400, Rest 4, und 4 · 26 = 104, Rest 5. So genügen auch für Exponenten mit hunderten Stellen wenige tausend Schritte.',
      zh: '大的乘方用反复平方来算。求 26⁷ mod 33：26² = 676，余 16；16² = 256，余 25，即 26⁴。于是 26⁷ = 26⁴ × 26² × 26：25 × 16 = 400，余 4；4 × 26 = 104，余 5。这样，即使指数有几百位，几千步也就够了。',
      en: 'Large powers are calculated by repeated squaring. For 26⁷ mod 33: 26² = 676, remainder 16; 16² = 256, remainder 25, that is 26⁴. Then 26⁷ = 26⁴ · 26² · 26, so 25 · 16 = 400, remainder 4, and 4 · 26 = 104, remainder 5. So even for exponents with hundreds of digits a few thousand steps are enough.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit dem öffentlichen Schlüssel kann man auch wieder entschlüsseln.“', zh: '“用公开钥匙也能解密。”', en: '“You can also decrypt with the public key.”' },
      fix: {
        de: 'Nein. Er schließt nur ab. Selbst der Absender kann seine verschlüsselte Nachricht nicht mehr öffnen.',
        zh: '不能，它只能锁上。连发送者自己也打不开加密后的消息。',
        en: 'No. It only locks. Even the sender can no longer open their encrypted message.'
      }
    },
    {
      claim: { de: '„RSA ist bewiesen unknackbar.“', zh: '“RSA 已被证明无法破解。”', en: '“RSA is proved to be unbreakable.”' },
      fix: {
        de: 'Bewiesen ist das nicht. Es kennt nur niemand ein schnelles Verfahren für gewöhnliche Computer.',
        zh: '并没有被证明，只是没有人知道普通计算机上的快速方法。',
        en: 'That is not proved. It is just that nobody knows a fast method for ordinary computers.'
      }
    },
    {
      claim: { de: '„Das Schloss im Browser heißt: Diese Seite ist ehrlich.“', zh: '“浏览器里的小锁说明网站是诚实的。”', en: '“The lock in the browser means: this page is honest.”' },
      fix: {
        de: 'Es heißt nur, dass die Verbindung verschlüsselt ist und zur angezeigten Adresse gehört. Auch Betrüger können so eine Adresse haben.',
        zh: '它只说明连接已加密，并且属于所显示的网址。骗子也可以有这样的网址。',
        en: 'It only means that the connection is encrypted and belongs to the address shown. Fraudsters can have such an address too.'
      }
    }
  ],
  life: {
    de: '**Online-Banking und Messenger:** Öffentliche Schlüssel stehen am Anfang fast jeder geschützten Verbindung. Heute nimmt man oft Verfahren mit Kurven statt RSA, das Prinzip ist gleich.\n\n**Updates:** Dein Handy prüft mit dem öffentlichen Schlüssel des Herstellers, ob ein Update wirklich von ihm stammt.\n\n**Reisepass:** Der Chip trägt eine digitale Unterschrift des Staates. Ändert jemand die Daten, passt sie nicht mehr.\n\n**Zum Ausprobieren:** Nimm p = 2 und q = 7, also n = 14 und φ = 6. Zu e = 5 passt d = 5, denn 25 = 4 · 6 + 1. Verschlüssele die 3 und hole sie zurück.',
    zh: '**网上银行和聊天软件：** 几乎每个受保护的连接一开始都用公开钥匙。如今常用基于曲线的方法代替 RSA，原理相同。\n\n**软件更新：** 手机用厂商的公开钥匙检查更新是否真的来自厂商。\n\n**护照：** 芯片里有国家的数字签名。有人改动数据，签名就对不上了。\n\n**动手试试：** 取 p = 2、q = 7，则 n = 14，φ = 6。e = 5 配 d = 5，因为 25 = 4 × 6 + 1。加密 3，再把它还原。',
    en: '**Online banking and messengers:** public keys stand at the beginning of almost every protected connection. Today methods with curves are often used instead of RSA, the principle is the same.\n\n**Updates:** your phone checks with the manufacturer\'s public key whether an update really comes from them.\n\n**Passport:** the chip carries a digital signature of the state. If someone changes the data, it no longer fits.\n\n**Try it out:** take p = 2 and q = 7, so n = 14 and φ = 6. d = 5 goes with e = 5, because 25 = 4 · 6 + 1. Encrypt the 3 and get it back.'
  },
  quiz: [
    {
      q: {
        de: 'p = 3, q = 5, also n = 15 und φ = 8. Öffentlich ist e = 3. Welches d passt?',
        zh: 'p = 3，q = 5，所以 n = 15，φ = 8。公开的 e = 3。哪个 d 合适？',
        en: 'p = 3, q = 5, so n = 15 and φ = 8. Public is e = 3. Which d fits?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '3', zh: '3', en: '3' }, { de: '8', zh: '8', en: '8' }],
      answer: 1,
      explain: { de: '3 · 3 = 9 = 8 + 1.', zh: '3 × 3 = 9 = 8 + 1。', en: '3 · 3 = 9 = 8 + 1.' }
    },
    {
      q: { de: 'Mit n = 15 und e = 3: Was wird aus der Nachricht 2?', zh: '用 n = 15、e = 3：消息 2 变成什么？', en: 'With n = 15 and e = 3: what does the message 2 become?' },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '5', zh: '5', en: '5' }, { de: '8', zh: '8', en: '8' }],
      answer: 2,
      explain: { de: '2 · 2 · 2 = 8.', zh: '2 × 2 × 2 = 8。', en: '2 · 2 · 2 = 8.' }
    },
    {
      q: {
        de: 'Eine Firma will beweisen, dass ein Programm von ihr stammt. Womit erzeugt sie die Unterschrift?',
        zh: '公司要证明某个程序出自自己之手。它用什么来生成签名？',
        en: 'A company wants to prove that a program comes from it. What does it create the signature with?'
      },
      options: [
        { de: 'mit ihrem geheimen Schlüssel', zh: '用自己的秘密钥匙', en: 'with its secret key' },
        { de: 'mit ihrem öffentlichen Schlüssel', zh: '用自己的公开钥匙', en: 'with its public key' },
        { de: 'mit dem Schlüssel des Käufers', zh: '用买家的钥匙', en: 'with the buyer\'s key' }
      ],
      answer: 0,
      explain: {
        de: 'Nur sie besitzt ihn. Prüfen kann jeder mit dem öffentlichen.',
        zh: '只有它持有这把钥匙。任何人都能用公开钥匙检验。',
        en: 'Only it owns this key. Anyone can check with the public one.'
      }
    }
  ],
  ledger: [
    { v: 45, calc: () => 10 * 9 / 2, note: '' },
    { v: 26, calc: () => 125 % 33, note: '' },
    { v: 5, calc: () => { let r = 1; for (let i = 0; i < 7; i++) r = r * 26 % 33; return r; }, note: '' },
    { v: 23, calc: () => { let r = 1; for (let i = 0; i < 5; i++) r = r * 26 % 33; return r; }, note: '' },
    { v: 20, calc: () => 2 * 10, note: '' },
    { v: 31, calc: () => 64 % 33, note: '' },
    { v: 12, calc: () => 1e15 / 1e9 / 86400, note: 'd' },
    { v: 3200, calc: () => Math.round(1e20 / 1e9 / 31557600 / 100) * 100, note: 'a' },
    { v: 400, calc: () => 20 * 20, note: '' },
    { v: 617, calc: () => Math.ceil(2048 * Math.log10(2)), note: '' },
    { v: 16, calc: () => 676 % 33, note: '' },
    { v: 25, calc: () => 256 % 33, note: '' },
    { v: 4, calc: () => 400 % 33, note: '' },
    { v: 78125, calc: () => 5 ** 7, note: '' },
    { v: 14, calc: () => 78125 % 33, note: '' },
    { v: 2744, calc: () => 14 ** 3, note: '' },
    { v: 5, calc: () => 2744 % 33, note: '' },
    { v: 6, calc: () => 1 * 6, note: '' },
    { v: 8, calc: () => 2 * 4, note: '' }
  ]
});
