/* IN-D02 · Wissen: Schlüsseltausch nach Diffie und Hellman */
Lab.deep({
  id: 'IN-D02',
  lead: {
    de: 'Zwei Menschen, die sich nie getroffen haben, vereinbaren öffentlich einen geheimen Schlüssel. Beide verschicken nur das Ergebnis einer [[einwegfunktion|Einwegfunktion]]: Potenzieren auf einer Uhr. Vorwärts ist das leicht, rückwärts praktisch unmöglich. Darauf beruht fast jede sichere Verbindung im Internet.',
    zh: '两个从未见过面的人公开地约定一个秘密密钥。双方只发送一个[[einwegfunktion]]的结果：在钟面上求幂。正着算容易，倒着算实际上不可能。互联网上几乎每条安全连接都以此为基础。',
    en: 'Two people who have never met agree publicly on a secret key. Both send only the result of a [[einwegfunktion|one-way function]]: raising to a power on a clock. Forwards this is easy, backwards practically impossible. Almost every secure connection on the internet rests on this.'
  },
  seen: {
    de: 'Potenzen von 5 auf der 23er-Uhr:\n\n<table><tr><th>x</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>15</th><th>22</th></tr><tr><td>5ˣ</td><td>5</td><td>2</td><td>10</td><td>4</td><td>20</td><td>8</td><td>17</td><td>19</td><td>1</td></tr></table>\n\nAufwand bei einer Billion Versuchen pro Sekunde:\n\n<table><tr><th>Länge</th><th>vorwärts, höchstens</th><th>durchprobieren</th></tr><tr><td>40 Bit</td><td>80 Schritte</td><td>1,1 Sekunden</td></tr><tr><td>64 Bit</td><td>128 Schritte</td><td>214 Tage</td></tr><tr><td>99 Bit</td><td>198 Schritte</td><td>länger, als das Weltall alt ist</td></tr></table>',
    zh: '23 小时钟上 5 的各次幂：\n\n<table><tr><th>x</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>15</th><th>22</th></tr><tr><td>5ˣ</td><td>5</td><td>2</td><td>10</td><td>4</td><td>20</td><td>8</td><td>17</td><td>19</td><td>1</td></tr></table>\n\n每秒试一万亿次时的工作量：\n\n<table><tr><th>长度</th><th>正着算，最多</th><th>逐个试</th></tr><tr><td>40 比特</td><td>80 步</td><td>1.1 秒</td></tr><tr><td>64 比特</td><td>128 步</td><td>214 天</td></tr><tr><td>99 比特</td><td>198 步</td><td>比宇宙的年龄还长</td></tr></table>',
    en: 'Powers of 5 on the 23-hour clock:\n\n<table><tr><th>x</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>15</th><th>22</th></tr><tr><td>5ˣ</td><td>5</td><td>2</td><td>10</td><td>4</td><td>20</td><td>8</td><td>17</td><td>19</td><td>1</td></tr></table>\n\nEffort at a trillion attempts per second:\n\n<table><tr><th>length</th><th>forwards, at most</th><th>trying out</th></tr><tr><td>40 bits</td><td>80 steps</td><td>1.1 seconds</td></tr><tr><td>64 bits</td><td>128 steps</td><td>214 days</td></tr><tr><td>99 bits</td><td>198 steps</td><td>longer than the age of the universe</td></tr></table>'
  },
  why: {
    de: '**Welches Problem löst das?** Bei jeder klassischen Verschlüsselung, von Caesar bis zur modernen, brauchen beide Seiten denselben Schlüssel. Früher brachten ihn Kuriere in versiegelten Koffern. Für Milliarden Verbindungen am Tag geht das nicht. Diffie und Hellman zeigten, dass man gar keinen Kurier braucht.\n\n**Warum bekommen beide dasselbe heraus?** Weil es beim Potenzieren nicht auf die Reihenfolge ankommt: erst a-mal, dann b-mal malnehmen oder umgekehrt. Beides ergibt a · b Faktoren. Der Rest auf der Uhr ändert daran nichts, denn man darf bei jedem Zwischenschritt 23 abziehen, ohne das Endergebnis zu verfälschen.\n\n**Warum ist vorwärts so leicht?** Für 5¹⁰⁰ muss man nicht hundertmal malnehmen. Man quadriert: 5², 5⁴, 5⁸, 5¹⁶, 5³², 5⁶⁴. Dann nimmt man die passenden zusammen, denn 100 = 64 + 32 + 4. Das sind nur acht Rechnungen. Bei jedem zusätzlichen Bit kommen höchstens zwei dazu.\n\n**Warum ist rückwärts so schwer?** Auf einer normalen Zahlengeraden wächst 5ˣ gleichmäßig, da könnte man sich herantasten: zu groß, zu klein, dazwischen. Auf der Uhr springen die Werte wild umher. Dass 8 neben 9 liegt, sagt nichts darüber, ob ihre Exponenten nahe beieinander sind. Niemand kennt dafür ein schnelles Verfahren. Bewiesen ist allerdings nicht, dass es keines gibt.\n\n**Warum gerade 23 und 5?** 23 ist eine Primzahl, und die 5 besucht alle Stunden von 1 bis 22, bevor sie wieder bei 1 landet. Eine 2 würde nur die Hälfte erreichen. Dann hätte der Lauscher weniger zu durchsuchen.\n\n**Kann jemand trotzdem betrügen?** Ja, wer nicht nur zuhört, sondern sich **dazwischensetzt**. Er spielt für Anna den Ben und für Ben die Anna und vereinbart mit jedem einen eigenen Schlüssel. Dagegen helfen digitale Unterschriften. Eine vertrauenswürdige Stelle bestätigt im **Zertifikat**, dass die Zahl wirklich vom richtigen Server stammt. Fehlt es, warnt dich der Browser.\n\n**Und wenn Quantencomputer kommen?** Ein großer Quantencomputer könnte die Uhr rückwärts laufen lassen. Peter Shor fand das Verfahren dafür schon 1994. Heutige Geräte sind viel zu klein. Trotzdem stellen Browser und Messenger bereits auf neue Verfahren um, die auf anderen Rechenproblemen beruhen. Denn wer heute verschlüsselte Daten speichert, könnte sie später öffnen.\n\n**Kann man sich das auch ohne Zahlen vorstellen?** Ja, mit Farbe. Anna und Ben einigen sich offen auf Gelb. Anna mischt heimlich ihr Rot dazu, Ben heimlich sein Blau. Sie tauschen die Töpfe: Jeder sieht Orange und Grün. Nun gibt Anna ihr Rot in Bens Grün und Ben sein Blau in Annas Orange. Beide haben dasselbe Braun, und niemand sonst kann es mischen. Zusammenmischen ist leicht, Trennen fast unmöglich. Genau das leistet die Uhr mit Zahlen.\n\n**Was ist der Unterschied zu RSA?** Ein Jahr später veröffentlichten Ron Rivest, Adi Shamir und Leonard Adleman ein verwandtes Verfahren. Dort hat eine Person zwei zusammengehörige Schlüssel: einen öffentlichen zum Abschließen und einen privaten zum Aufschließen. Jeder kann ihr etwas schicken, nur sie kann es lesen. Die Sicherheit beruht darauf, dass man eine sehr große Zahl kaum in ihre beiden Primfaktoren zerlegen kann. Umgekehrt benutzt, dient dasselbe Verfahren als Unterschrift: Mit dem privaten Schlüssel erzeugt, mit dem öffentlichen von jedem überprüfbar. In der Praxis arbeiten beide Ideen zusammen: Der Server unterschreibt seine Zahl aus dem Schlüsseltausch, und dein Browser prüft die Unterschrift. Erst dann vertraut er dem gemeinsamen Schlüssel.',
    zh: '**这解决了什么问题？** 从恺撒到现代，任何传统加密都要求双方拥有相同的密钥。过去由信使装在封好的箱子里送去。每天几十亿次连接，这行不通。迪菲和赫尔曼证明了根本不需要信使。\n\n**为什么双方得到的结果相同？** 因为求幂与顺序无关：先乘 a 次再乘 b 次，或者反过来，都是 a · b 个因子。钟面上的余数也不影响，因为每一步都可以减去 23，而不改变最终结果。\n\n**为什么正着算这么容易？** 算 5¹⁰⁰ 不必乘一百次。只要不断平方：5²、5⁴、5⁸、5¹⁶、5³²、5⁶⁴，再把合适的乘起来，因为 100 = 64 + 32 + 4。一共只要八次运算。每多一个比特，最多多两次。\n\n**为什么倒着算这么难？** 在普通数轴上，5ˣ 均匀增长，可以慢慢逼近：大了，小了，取中间。在钟面上，数值到处乱跳。8 和 9 挨着，并不说明它们的指数也接近。没有人知道快速的办法。不过，也没有证明这样的办法不存在。\n\n**为什么偏偏是 23 和 5？** 23 是质数，而 5 会走遍 1 到 22 的所有小时，才回到 1。换成 2 就只能走到一半，偷听者要查找的就少了。\n\n**还有人能作弊吗？** 有，如果他不只是偷听，而是**插在中间**。他对安娜冒充本，对本冒充安娜，和两人各约定一个密钥。对付的办法是数字签名。由可信的机构在**证书**中确认，这个数确实来自正确的服务器。没有证书，浏览器就会警告你。\n\n**量子计算机来了怎么办？** 大型量子计算机能让这只钟倒着走。彼得·肖尔早在 1994 年就找到了方法。如今的设备还太小。尽管如此，浏览器和聊天软件已经在换用基于其他数学难题的新方法。因为有人今天存下加密数据，将来就可能打开。\n\n**不用数字也能想象吗？** 能，用颜料。安娜和本公开约定黄色。安娜偷偷掺进自己的红色，本偷偷掺进自己的蓝色，然后交换罐子：大家只看到橙色和绿色。接着安娜把红色加进本的绿色，本把蓝色加进安娜的橙色。两人得到同样的棕色，别人却调不出来。混合容易，分开几乎不可能。钟面用数字做的正是这件事。\n\n**它和 RSA 有什么区别？** 一年后，罗恩·里维斯特、阿迪·沙米尔和伦纳德·阿德曼发表了一种相近的方法。那里一个人有一对相配的钥匙：公开的用来上锁，私人的用来开锁。谁都可以给他寄东西，只有他能读。其安全性在于，一个非常大的数几乎无法分解成它的两个质因数。反过来用，同样的方法就成了签名：用私钥生成，任何人都能用公钥检验。实际应用中两种想法一起工作：服务器给密钥交换中自己的那个数签名，浏览器检验签名，之后才信任共同的密钥。',
    en: '**What problem does this solve?** In every classical encryption, from Caesar to modern ones, both sides need the same key. In the past couriers brought it in sealed cases. For billions of connections a day this does not work. Diffie and Hellman showed that no courier is needed at all.\n\n**Why do both get the same result?** Because in raising to powers the order does not matter: first multiply a times, then b times, or the other way round. Both give a · b factors. The remainder on the clock does not change this, because at every step you may subtract 23 without falsifying the final result.\n\n**Why is forwards so easy?** For 5¹⁰⁰ you do not have to multiply a hundred times. You square: 5², 5⁴, 5⁸, 5¹⁶, 5³², 5⁶⁴. Then you put the right ones together, because 100 = 64 + 32 + 4. That is only eight calculations. With every additional bit at most two are added.\n\n**Why is backwards so hard?** On an ordinary number line 5ˣ grows steadily, so you could feel your way: too large, too small, in between. On the clock the values jump about wildly. That 8 lies next to 9 says nothing about whether their exponents are close together. Nobody knows a fast method for it. But it has not been proved that there is none.\n\n**Why 23 and 5 of all numbers?** 23 is a prime number, and 5 visits all hours from 1 to 22 before it lands on 1 again. A 2 would reach only half of them. Then the eavesdropper would have less to search.\n\n**Can somebody cheat after all?** Yes, someone who does not only listen but sits **in between**. They play Ben for Anna and Anna for Ben and agree on a separate key with each. Digital signatures help against this. In a **certificate** a trusted authority confirms that the number really comes from the right server. If it is missing, the browser warns you.\n\n**And when quantum computers come?** A large quantum computer could make the clock run backwards. Peter Shor found the method for this as early as 1994. Today’s devices are far too small. Yet browsers and messengers are already changing to new methods that rest on other mathematical problems. For whoever stores encrypted data today might open it later.\n\n**Can this be pictured without numbers?** Yes, with paint. Anna and Ben agree openly on yellow. Anna secretly mixes in her red, Ben secretly his blue. They swap the pots: everybody sees orange and green. Now Anna puts her red into Ben’s green and Ben his blue into Anna’s orange. Both have the same brown, and nobody else can mix it. Mixing is easy, separating almost impossible. This is exactly what the clock does with numbers.\n\n**What is the difference from RSA?** A year later Ron Rivest, Adi Shamir and Leonard Adleman published a related method. There one person has two keys that belong together: a public one for locking and a private one for unlocking. Everybody can send them something, only they can read it. The security rests on the fact that a very large number can hardly be split into its two prime factors. Used the other way round, the same method serves as a signature: made with the private key, and anybody can check it with the public one. In practice both ideas work together: the server signs its number from the key exchange, and your browser checks the signature. Only then does it trust the common key.'
  },
  formula: {
    intro: { de: 'Der gemeinsame Schlüssel', zh: '共同的密钥', en: 'The common key' },
    eq: { de: 'K = Bᵃ mod p = Aᵇ mod p', zh: 'K = Bᵃ mod p = Aᵇ mod p', en: 'K = Bᵃ mod p = Aᵇ mod p' },
    read: {
      de: 'Der Schlüssel ist die Zahl des anderen hoch die eigene Geheimzahl, und davon der Rest beim Teilen durch p.',
      zh: '密钥等于对方的数的自己秘密数次方，再取除以 p 的余数。',
      en: 'The key is the other person’s number to the power of your own secret number, and of that the remainder of division by p.'
    },
    symbols: [
      ['p', { de: 'Größe der Uhr, eine Primzahl', zh: '钟的大小，一个质数', en: 'size of the clock, a prime number' }],
      ['a, b', { de: 'geheime Zahlen von Anna und Ben', zh: '安娜和本的秘密数', en: 'secret numbers of Anna and Ben' }],
      ['A, B', { de: 'öffentliche Zahlen: A = gᵃ mod p und B = gᵇ mod p', zh: '公开的数：A = gᵃ mod p，B = gᵇ mod p', en: 'public numbers: A = gᵃ mod p and B = gᵇ mod p' }],
      ['mod', { de: 'Rest beim Teilen', zh: '除法的余数', en: 'remainder of division' }]
    ],
    example: {
      de: 'Annas Rechnung mit B = 19, a = 6, p = 23:\n\n1. 19² = 361 = 15 · 23 + 16, also 16\n\n2. 19⁴ = 16² = 256 = 11 · 23 + 3, also 3\n\n3. 19⁶ = 19⁴ · 19² = 3 · 16 = 48 = 2 · 23 + 2, also **2**\n\nBen kommt mit 8¹⁵ auf dieselbe 2. Keiner musste mit Zahlen über 361 rechnen, obwohl 19⁶ schon 47 045 881 ist.',
      zh: '安娜的计算，B = 19，a = 6，p = 23：\n\n1. 19² = 361 = 15 · 23 + 16，得 16\n\n2. 19⁴ = 16² = 256 = 11 · 23 + 3，得 3\n\n3. 19⁶ = 19⁴ · 19² = 3 · 16 = 48 = 2 · 23 + 2，得 **2**\n\n本用 8¹⁵ 也得到同样的 2。尽管 19⁶ 是 47 045 881，计算中却没有出现过大于 361 的数。',
      en: 'Anna’s calculation with B = 19, a = 6, p = 23:\n\n1. 19² = 361 = 15 · 23 + 16, so 16\n\n2. 19⁴ = 16² = 256 = 11 · 23 + 3, so 3\n\n3. 19⁶ = 19⁴ · 19² = 3 · 16 = 48 = 2 · 23 + 2, so **2**\n\nBen gets the same 2 with 8¹⁵. Nobody had to calculate with numbers above 361, although 19⁶ is 47,045,881.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Schlüssel wird heimlich mitgeschickt.“', zh: '“密钥是偷偷一起发送的。”', en: '"The key is secretly sent along."' },
      fix: { de: 'Er wird nie verschickt. Beide rechnen ihn getrennt aus.', zh: '它从不发送，双方各自算出来。', en: 'It is never sent. Both work it out separately.' }
    },
    {
      claim: { de: '„Damit wird die Nachricht verschlüsselt.“', zh: '“消息就是用它加密的。”', en: '"This encrypts the message."' },
      fix: {
        de: 'Der Tausch liefert nur den Schlüssel. Die Nachricht verschlüsselt danach ein schnelles Verfahren wie AES.',
        zh: '交换只提供密钥。之后由 AES 这类快速方法加密消息。',
        en: 'The exchange only supplies the key. The message is then encrypted by a fast method such as AES.'
      }
    },
    {
      claim: { de: '„Das Schloss im Browser heißt: Die Seite ist ehrlich.“', zh: '“浏览器里的小锁表示网站是诚实的。”', en: '"The padlock in the browser means the site is honest."' },
      fix: {
        de: 'Es heißt nur: Niemand liest unterwegs mit. Auch Betrüger können verschlüsselte Seiten betreiben.',
        zh: '它只表示途中没人偷看。骗子也可以开设加密网站。',
        en: 'It only means that nobody reads along on the way. Fraudsters can run encrypted sites too.'
      }
    },
    {
      claim: { de: '„Geheime Verfahren sind sicherer.“', zh: '“方法保密才更安全。”', en: '"Secret methods are safer."' },
      fix: {
        de: 'Umgekehrt: Dieses Verfahren kennt jeder, und Tausende haben es geprüft. Geheim ist nur die Zahl.',
        zh: '恰恰相反：这种方法人人皆知，成千上万的人检验过。保密的只有那个数。',
        en: 'The other way round: everybody knows this method, and thousands have tested it. Only the number is secret.'
      }
    }
  ],
  life: {
    de: '**https**: Bei jedem Aufruf einer Webseite findet ein solcher Tausch statt, heute meist auf einer Kurve statt auf einer Uhr. Dann genügen 256 Bit.\n\n**Messenger**: WhatsApp und Signal tauschen ständig neue Schlüssel aus. Wird einer gestohlen, bleiben ältere Nachrichten geschützt.\n\n**Sicherheitsnummer vergleichen**: Im Messenger kannst du mit einem Freund einen Code abgleichen. Stimmt er überein, sitzt niemand dazwischen.\n\n**Geheim entdeckt**: Schon einige Jahre vor 1976 fanden Mathematiker beim britischen Geheimdienst dasselbe Verfahren. Sie durften es erst 1997 erzählen.',
    zh: '**https**：每次打开网页都会进行这样的交换，如今多半用曲线代替钟面，256 比特就够了。\n\n**聊天软件**：WhatsApp 和 Signal 不断更换新密钥。即使有一个被盗，更早的消息仍受保护。\n\n**核对安全码**：在聊天软件里，你可以和朋友核对一串代码。一致就说明没有人插在中间。\n\n**秘密的发现**：早在 1976 年之前几年，英国情报机构的数学家就找到了同样的方法，直到 1997 年才获准公开。',
    en: '**https**: such an exchange takes place whenever a web page is opened, today mostly on a curve instead of a clock. Then 256 bits are enough.\n\n**Messengers**: WhatsApp and Signal keep exchanging new keys. If one is stolen, older messages stay protected.\n\n**Comparing the safety number**: in a messenger you can compare a code with a friend. If it matches, nobody sits in between.\n\n**Discovered in secret**: some years before 1976 mathematicians at the British secret service had found the same method. They were allowed to tell only in 1997.'
  },
  quiz: [
    {
      q: {
        de: 'Uhr mit 11 Stunden, Startzahl 2. Anna wählt a = 3, Ben schickt 5. Wie heißt der gemeinsame Schlüssel?',
        zh: '11 小时的钟，底数 2。安娜选 a = 3，本发来 5。共同密钥是多少？',
        en: 'A clock with 11 hours, start number 2. Anna chooses a = 3, Ben sends 5. What is the common key?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }, { de: '10', zh: '10', en: '10' }],
      answer: 0,
      explain: { de: '5³ = 125 = 11 · 11 + 4', zh: '5³ = 125 = 11 · 11 + 4', en: '5³ = 125 = 11 · 11 + 4' }
    },
    {
      q: { de: 'Wie viele Multiplikationen braucht man mit Quadrieren für 5⁶⁴?', zh: '用平方的办法算 5⁶⁴ 需要几次乘法？', en: 'How many multiplications does 5⁶⁴ need with squaring?' },
      options: [{ de: '32', zh: '32', en: '32' }, { de: '6', zh: '6', en: '6' }, { de: '63', zh: '63', en: '63' }],
      answer: 1,
      explain: { de: 'Sechsmal quadrieren: 2, 4, 8, 16, 32, 64.', zh: '平方六次：2、4、8、16、32、64。', en: 'Square six times: 2, 4, 8, 16, 32, 64.' }
    },
    {
      q: {
        de: 'Du öffnest die Seite deiner Bank, und der Browser meldet ein ungültiges Zertifikat. Was ist die sicherste Reaktion?',
        zh: '你打开银行网页，浏览器提示证书无效。最安全的做法是什么？',
        en: 'You open your bank’s page and the browser reports an invalid certificate. What is the safest reaction?'
      },
      options: [
        { de: 'Schnell einloggen und dann abmelden.', zh: '快速登录再退出。', en: 'Log in quickly and then log out.' },
        { de: 'Die Warnung wegklicken, die Verbindung ist ja verschlüsselt.', zh: '点掉警告，反正连接是加密的。', en: 'Click the warning away, the connection is encrypted anyway.' },
        { de: 'Nichts eingeben und die Seite schließen.', zh: '什么也不输入，关闭页面。', en: 'Enter nothing and close the page.' }
      ],
      answer: 2,
      explain: {
        de: 'Verschlüsselt vielleicht, aber womöglich mit jemandem, der dazwischensitzt.',
        zh: '也许是加密的，但对方可能是插在中间的人。',
        en: 'Encrypted perhaps, but possibly with somebody sitting in between.'
      }
    }
  ],
  ledger: [
    { v: 8, calc: () => 5 ** 6 % 23, note: undefined },
    { v: 80, calc: () => 2 * 40, note: undefined },
    { v: 1.1, calc: () => 2 ** 40 / 1e12, note: 'rounded' },
    { v: 128, calc: () => 2 * 64, note: undefined },
    { v: 214, calc: () => 2 ** 64 / 1e12 / 86400, note: 'rounded' },
    { v: 198, calc: () => 2 * 99, note: undefined },
    { v: 361, calc: () => 19 ** 2, note: undefined },
    { v: 16, calc: () => 361 % 23, note: undefined },
    { v: 3, calc: () => 256 % 23, note: undefined },
    { v: 2, calc: () => 48 % 23, note: undefined },
    { v: 47045881, calc: () => 19 ** 6, note: undefined },
    { v: 4, calc: () => 125 % 11, note: undefined }
  ]
});
