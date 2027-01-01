/* TG-B05 · Wissen: Helligkeit, Muster, Prüfziffer */
Lab.deep({
  id: 'TG-B05',
  lead: {
    de: 'Ein Strichcode wird dreimal geprüft: Der Scanner braucht einen kräftigen Unterschied zwischen hell und dunkel, jede Ziffer muss ein erlaubtes Muster haben, und am Ende muss die Rechnung mit der Prüfziffer aufgehen.',
    zh: '条形码要过三关：扫描器需要足够大的明暗差别；每个数字必须是允许的图案；最后，校验码的计算还要对得上。',
    en: 'A bar code is checked three times: the scanner needs a strong difference between light and dark, every digit must have an allowed pattern, and at the end the sum with the check digit must work out.'
  },
  seen: {
    de: 'Rotes Scannerlicht, das zurückkommt (Modellwerte):\n\n<table><tr><th>Farbe</th><th>zurückgeworfen</th></tr><tr><td>weißes Papier</td><td>90 %</td></tr><tr><td>schwarze Striche</td><td>5 %</td></tr><tr><td>blaue Striche</td><td>10 %</td></tr><tr><td>rote Striche</td><td>85 %</td></tr></table>\n\nZiffern in der linken Hälfte hatten 3 oder 5 dunkle Felder, in der rechten 4 oder 2. Die Zahl 4016 3529 ergab die Summe 50. Mit 8 statt 3 waren es 65, mit vertauschter 3 und 5 waren es 54. Nach dem Tausch von 1 und 6 kam 60 heraus, und die Kasse merkte nichts.',
    zh: '返回的红色扫描光（模型值）：\n\n<table><tr><th>颜色</th><th>反射</th></tr><tr><td>白纸</td><td>90%</td></tr><tr><td>黑条</td><td>5%</td></tr><tr><td>蓝条</td><td>10%</td></tr><tr><td>红条</td><td>85%</td></tr></table>\n\n左半边的数字有 3 或 5 个深色格，右半边有 4 或 2 个。号码 4016 3529 的总和是 50。把 3 打成 8，得 65；3 和 5 颠倒，得 54。1 和 6 颠倒后得 60，收银机没有发现。',
    en: 'Red scanner light that comes back (model values):\n\n<table><tr><th>colour</th><th>thrown back</th></tr><tr><td>white paper</td><td>90%</td></tr><tr><td>black bars</td><td>5%</td></tr><tr><td>blue bars</td><td>10%</td></tr><tr><td>red bars</td><td>85%</td></tr></table>\n\nDigits in the left half had 3 or 5 dark fields, in the right half 4 or 2. The number 4016 3529 gave the sum 50. With 8 instead of 3 it was 65, with 3 and 5 swapped it was 54. After swapping 1 and 6 the result was 60, and the till noticed nothing.'
  },
  why: {
    de: '**Warum ist Rot für den Scanner weiß?** Weißes Licht enthält alle Farben. Rote Druckfarbe verschluckt Grün und Blau und wirft Rot zurück. Der Scanner schickt aber nur Rot los. Davon verschluckt die rote Farbe fast nichts. Für ihn gibt es keine Farben, nur viel oder wenig zurückkommendes Licht.\n\n**Woher weiß er, wie breit ein Feld ist?** Der Abstand zwischen Packung und Scanner ist jedes Mal anders. Deshalb beginnt und endet der Code mit einem festen Muster: dunkel, hell, dunkel, jeweils ein Feld breit. Diese zwei dünnen Striche ragen oft etwas nach unten heraus. Der Scanner misst sie und kennt damit den Maßstab. In der Mitte steht noch ein solches Hilfsmuster.\n\n**Wie wird aus Feldern eine Ziffer?** Jede Ziffer ist 7 Felder breit und besteht aus genau zwei dunklen und zwei hellen Streifen. Die 3 auf der linken Seite heißt zum Beispiel hell, vier dunkel, hell, dunkel. Von den 128 möglichen Mustern aus 7 Feldern wird nur ein kleiner Teil benutzt. Kommt etwas Unbekanntes heraus, verwirft der Scanner den Versuch und tastet noch einmal ab.\n\n**Warum kann man ihn auf den Kopf stellen?** Links sind alle Anzahlen ungerade, rechts gerade. Liest der Scanner von der falschen Seite, begegnen ihm zuerst gerade Anzahlen. Dann dreht er die Reihenfolge um. Ohne diesen Trick müsste man jede Packung vorher richtig hinlegen.\n\n**Wie findet man die Prüfziffer?** Man multipliziert die Ziffern abwechselnd mit 3 und 1 und zählt alles zusammen. Dann ergänzt man bis zum nächsten Zehner. Für 4016 352 sind das 12 + 0 + 3 + 6 + 9 + 5 + 6 = 41. Bis 50 fehlt 9, also ist die letzte Ziffer 9.\n\n**Warum fällt ein einzelner Fehler immer auf?** Ist eine Ziffer um eine Zahl zwischen 1 und 9 falsch, ändert sich die Summe um diese Zahl oder um ihr Dreifaches. Weder das eine noch das andere ist je durch 10 teilbar. Die Summe trifft also nie wieder einen Zehner. Darum hat man mit 3 multipliziert und nicht etwa mit 2 oder 5: 5 mal 2 wäre schon 10.\n\n**Warum nicht alle mit 1?** Dann würde das Vertauschen von Nachbarn **nie** bemerkt, weil die Reihenfolge beim Addieren egal ist. Mit den Gewichten 3 und 1 ändert ein Tausch die Summe um das Doppelte des Unterschieds. Nur bei einem Unterschied von 5 sind das genau 10. Solche Paare sind 0 und 5, 1 und 6, 2 und 7, 3 und 8, 4 und 9.\n\n**Was sagt die Nummer aus?** Sie ist nur ein Name für ein Produkt, ohne Preis und ohne Haltbarkeitsdatum. Die ersten Ziffern verraten, in welchem Land die Nummer vergeben wurde, nicht, wo die Ware herkommt.',
    zh: '**对扫描器来说，红色为什么是白的？** 白光包含所有颜色。红色油墨吸收绿光和蓝光，反射红光。而扫描器只发出红光，红色油墨几乎不吸收它。扫描器不认颜色，只认反射回来的光多还是少。\n\n**它怎么知道一格有多宽？** 包装与扫描器的距离每次都不同。所以条码的开头和结尾是固定图案：深、浅、深，各占一格。这两条细线往往向下多伸出一点。扫描器量一量它们，就知道比例尺。中间还有一个这样的辅助图案。\n\n**格子怎样变成数字？** 每个数字宽 7 格，正好由两条深、两条浅组成。例如左侧的 3 是：浅、四格深、浅、深。7 格一共有 128 种图案，只用了其中一小部分。如果读出不认识的图案，扫描器就放弃这次结果，重新再扫。\n\n**为什么可以倒着放？** 左边的数目都是奇数，右边的都是偶数。扫描器从错误的一侧读起，先遇到的就是偶数，于是把顺序反过来。没有这一招，每件商品都得先摆正。\n\n**校验码怎样得出？** 把各位数字轮流乘 3 和 1，全部加起来，再补足到下一个整十数。4016 352 是 12 + 0 + 3 + 6 + 9 + 5 + 6 = 41。到 50 还差 9，所以最后一位是 9。\n\n**为什么错一位总能发现？** 如果某一位错了 1 到 9 之间的某个数，总和就变化这个数或它的三倍。两者都不可能被 10 整除，所以总和不会再落到整十数上。这就是为什么乘 3，而不乘 2 或 5：5 乘 2 就是 10 了。\n\n**为什么不全部乘 1？** 那样相邻两位颠倒就**永远**发现不了，因为相加与顺序无关。用 3 和 1 作权重，颠倒会使总和变化两数之差的两倍。只有相差 5 时正好是 10。这样的数对有 0 和 5、1 和 6、2 和 7、3 和 8、4 和 9。\n\n**这个号码说明什么？** 它只是一种商品的名字，不含价格，也不含保质期。开头几位说明号码是在哪个国家分配的，而不是商品来自哪里。',
    en: '**Why is red white for the scanner?** White light contains all colours. Red ink swallows green and blue and throws back red. But the scanner only sends out red. The red ink swallows almost nothing of it. For the scanner there are no colours, only much or little light coming back.\n\n**How does it know how wide a field is?** The distance between pack and scanner is different every time. So the code begins and ends with a fixed pattern: dark, light, dark, each one field wide. These two thin bars often stick out a little at the bottom. The scanner measures them and thus knows the scale. In the middle there is another such helper pattern.\n\n**How do fields become a digit?** Each digit is 7 fields wide and consists of exactly two dark and two light stripes. The 3 on the left side, for example, reads light, four dark, light, dark. Of the 128 possible patterns of 7 fields only a small part is used. If something unknown comes out, the scanner discards the attempt and sweeps again.\n\n**Why can it be turned upside down?** On the left all the numbers are odd, on the right even. If the scanner reads from the wrong side, it meets even numbers first. Then it reverses the order. Without this trick every pack would have to be placed the right way round first.\n\n**How do you find the check digit?** You multiply the digits alternately by 3 and 1 and add everything up. Then you fill up to the next ten. For 4016 352 this is 12 + 0 + 3 + 6 + 9 + 5 + 6 = 41. 9 are missing to 50, so the last digit is 9.\n\n**Why is a single mistake always noticed?** If a digit is wrong by a number between 1 and 9, the sum changes by this number or by three times it. Neither is ever divisible by 10. So the sum never hits a ten again. That is why the digits are multiplied by 3 and not by 2 or 5: 5 times 2 would already be 10.\n\n**Why not all by 1?** Then swapping neighbours would **never** be noticed because the order does not matter when adding. With the weights 3 and 1 a swap changes the sum by twice the difference. Only with a difference of 5 is this exactly 10. Such pairs are 0 and 5, 1 and 6, 2 and 7, 3 and 8, 4 and 9.\n\n**What does the number say?** It is only a name for a product, without a price and without a best-before date. The first digits reveal in which country the number was issued, not where the goods come from.'
  },
  formula: {
    intro: { de: 'Regel für den kurzen Code mit acht Ziffern:', zh: '八位短码的规则：', en: 'Rule for the short code with eight digits:' },
    eq: '3 · (a + c + e + g) + (b + d + f + p) = Vielfaches von 10',
    read: {
      de: 'Dreimal die Ziffern an den Stellen 1, 3, 5, 7 plus die übrigen muss durch 10 teilbar sein.',
      zh: '第 1、3、5、7 位之和的三倍，加上其余各位，必须能被 10 整除。',
      en: 'Three times the digits in places 1, 3, 5, 7 plus the others must be divisible by 10.'
    },
    symbols: [['a … g', { de: 'die ersten sieben Ziffern', zh: '前七位数字', en: 'the first seven digits' }], ['p', { de: 'Prüfziffer', zh: '校验码', en: 'check digit' }]],
    example: {
      de: '4016 3529: 3 · (4 + 1 + 3 + 2) + (0 + 6 + 5 + 9) = 30 + 20 = 50.',
      zh: '4016 3529：3 × (4 + 1 + 3 + 2) + (0 + 6 + 5 + 9) = 30 + 20 = 50。',
      en: '4016 3529: 3 · (4 + 1 + 3 + 2) + (0 + 6 + 5 + 9) = 30 + 20 = 50.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Strichcode steht der Preis.“', zh: '“条形码里写着价格。”', en: '“The bar code contains the price.”' },
      fix: {
        de: 'Er enthält nur eine Nummer. Den Preis holt die Kasse aus ihrer Datenbank.',
        zh: '里面只有一个号码。价格是收银机从数据库里查到的。',
        en: 'It contains only a number. The till fetches the price from its database.'
      }
    },
    {
      claim: { de: '„Die Prüfziffer verbessert Fehler.“', zh: '“校验码能改正错误。”', en: '“The check digit corrects errors.”' },
      fix: {
        de: 'Sie meldet nur, dass etwas nicht stimmt. Welche Ziffer falsch ist, verrät sie nicht.',
        zh: '它只能报告有错，却不能说出是哪一位错了。',
        en: 'It only reports that something is wrong. It does not reveal which digit is wrong.'
      }
    },
    {
      claim: { de: '„Der Scanner liest die Ziffern unter den Strichen.“', zh: '“扫描器读的是条纹下面的数字。”', en: '“The scanner reads the digits below the bars.”' },
      fix: { de: 'Die sind für Menschen gedacht, falls der Code beschädigt ist.', zh: '那是给人看的，以防条码损坏。', en: 'They are meant for people in case the code is damaged.' }
    }
  ],
  life: {
    de: '**Bücher:** Auch die ISBN auf der Rückseite hat 13 Ziffern und dieselbe Prüfregel.\n\n**Bankkonten:** In der IBAN stecken hinter dem Ländercode zwei Prüfziffern. Ein Tippfehler fällt so meist auf, bevor Geld unterwegs ist.\n\n**QR-Codes:** Sie speichern in zwei Richtungen und enthalten so viel Zusatzinformation, dass sie Schäden sogar ausgleichen können.\n\n**Zum Ausprobieren:** Decke auf einer Packung mit 13 Ziffern die letzte ab. Rechne von vorn abwechselnd mal 1 und mal 3, zähle zusammen und ergänze bis zum nächsten Zehner. Stimmt es?',
    zh: '**书：** 封底的 ISBN 也是 13 位，用同样的校验规则。\n\n**银行账号：** IBAN 在国家代码后面有两位校验码。这样，打错字多半在钱转出去之前就被发现。\n\n**二维码：** 它在两个方向上存储信息，还带有大量附加信息，甚至可以补救损坏的部分。\n\n**动手试试：** 找一件有 13 位数的包装，遮住最后一位。从前往后轮流乘 1 和乘 3，加起来，补足到下一个整十数。对吗？',
    en: '**Books:** the ISBN on the back also has 13 digits and the same checking rule.\n\n**Bank accounts:** in the IBAN there are two check digits behind the country code. So a typing error is usually noticed before money is on its way.\n\n**QR codes:** they store in two directions and contain so much extra information that they can even make up for damage.\n\n**Try it out:** cover the last digit on a pack with 13 digits. From the front multiply alternately by 1 and by 3, add up and fill up to the next ten. Is it right?'
  },
  quiz: [
    {
      q: {
        de: 'Die ersten sieben Ziffern eines kurzen Codes (mal 3, mal 1, mal 3 …) sind 2 0 0 0 1 0 0. Welche Prüfziffer fehlt?',
        zh: '某短码（乘 3、乘 1、乘 3……）的前七位是 2 0 0 0 1 0 0。缺的校验码是几？',
        en: 'The first seven digits of a short code (times 3, times 1, times 3 …) are 2 0 0 0 1 0 0. Which check digit is missing?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '9', zh: '9', en: '9' }, { de: '1', zh: '1', en: '1' }],
      answer: 2,
      explain: { de: '6 + 3 = 9, bis 10 fehlt 1.', zh: '6 + 3 = 9，到 10 还差 1。', en: '6 + 3 = 9, 1 is missing to 10.' }
    },
    {
      q: {
        de: 'Ein grünes Logo wirft grünes Licht gut zurück, rotes kaum. Wie sieht es für einen Scanner mit rotem Licht auf weißem Papier aus?',
        zh: '绿色标志很能反射绿光，几乎不反射红光。在用红光的扫描器看来，它在白纸上是什么样？',
        en: 'A green logo throws back green light well, red light hardly. How does it look on white paper to a scanner with red light?'
      },
      options: [
        { de: 'dunkel auf hell', zh: '亮底上的深色', en: 'dark on light' },
        { de: 'unsichtbar', zh: '看不见', en: 'invisible' },
        { de: 'heller als das Papier', zh: '比纸还亮', en: 'brighter than the paper' }
      ],
      answer: 0,
      explain: { de: 'Was rotes Licht verschluckt, ist für ihn dunkel.', zh: '吸收红光的东西，在它看来就是暗的。', en: 'What swallows red light is dark to it.' }
    },
    {
      q: {
        de: 'Jemand multipliziert **alle** Ziffern nur mit 1. Welcher Fehler bliebe dann immer unbemerkt?',
        zh: '如果**所有**数字都只乘 1，哪种错误就总是发现不了？',
        en: 'Someone multiplies **all** digits only by 1. Which mistake would then always go unnoticed?'
      },
      options: [
        { de: 'eine falsche Ziffer', zh: '错一位', en: 'one wrong digit' },
        { de: 'zwei vertauschte Nachbarn', zh: '相邻两位颠倒', en: 'two swapped neighbours' },
        { de: 'eine fehlende 7', zh: '漏掉一个 7', en: 'a missing 7' }
      ],
      answer: 1,
      explain: { de: 'Beim Addieren ist die Reihenfolge egal.', zh: '加法与顺序无关。', en: 'The order does not matter when adding.' }
    }
  ],
  ledger: [
    { v: 50, calc: () => 3 * (4 + 1 + 3 + 2) + 0 + 6 + 5 + 9, note: '' },
    { v: 65, calc: () => 3 * (4 + 1 + 8 + 2) + 20, note: '' },
    { v: 54, calc: () => 3 * (4 + 1 + 5 + 2) + 0 + 6 + 3 + 9, note: '' },
    { v: 60, calc: () => 3 * (4 + 6 + 3 + 2) + 0 + 1 + 5 + 9, note: '' },
    { v: 41, calc: () => 12 + 0 + 3 + 6 + 9 + 5 + 6, note: '' },
    { v: 9, calc: () => 50 - 41, note: '' },
    { v: 128, calc: () => 2 ** 7, note: '' },
    { v: 30, calc: () => 3 * 10, note: '' },
    { v: 20, calc: () => 0 + 6 + 5 + 9, note: '' },
    { v: 1, calc: () => 10 - 9, note: '' }
  ]
});
