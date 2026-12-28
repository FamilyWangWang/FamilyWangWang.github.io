/* TM-B01 · Wissen: Schloss und Schlüssel */
Lab.deep({
  id: 'TM-B01',
  lead: {
    de: 'Ein Schlüssel ist eine Zahl, die man in die Hosentasche stecken kann. Das Schloss prüft sie, ganz ohne Strom, seit über 150 Jahren.',
    zh: '钥匙就是一个能放进口袋的号码。锁负责核对它，完全不用电，已经一百五十多年了。',
    en: 'A key is a number that you can put into your trouser pocket. The lock checks it, quite without electricity, and has done so for more than 150 years.'
  },
  seen: {
    de: 'Das Schloss mit fünf Stiften:\n\n<table><tr><th>Schlüssel</th><th>Ergebnis</th></tr><tr><td>3 5 2 4 1</td><td>dreht sich</td></tr><tr><td>eine Kerbe um 1 zu tief</td><td>gesperrt: Der Stahlstift ragt in den Zylinder</td></tr><tr><td>eine Kerbe um 1 zu hoch</td><td>gesperrt: Der Messingstift ragt ins Gehäuse</td></tr></table>\n\nMit zwei grünen Zusatzscheiben passten 4 verschiedene Schlüssel statt eines einzigen.',
    zh: '五根弹子的锁：\n\n<table><tr><th>钥匙</th><th>结果</th></tr><tr><td>3 5 2 4 1</td><td>转动</td></tr><tr><td>一个齿口低了 1 级</td><td>卡住：钢弹子伸进锁芯</td></tr><tr><td>一个齿口高了 1 级</td><td>卡住：黄铜弹子伸进锁体</td></tr></table>\n\n加了两片绿色垫片后，能开锁的钥匙从 1 种变成 4 种。',
    en: 'The lock with five pins:\n\n<table><tr><th>key</th><th>result</th></tr><tr><td>3 5 2 4 1</td><td>turns</td></tr><tr><td>one notch too deep by 1</td><td>blocked: the steel pin reaches into the plug</td></tr><tr><td>one notch too high by 1</td><td>blocked: the brass pin reaches into the housing</td></tr></table>\n\nWith two green extra discs 4 different keys fitted instead of a single one.'
  },
  why: {
    de: '**Warum müssen alle Stifte zugleich stimmen?** Jeder Stift ist ein Riegel für sich. Steckt auch nur einer quer durch die Trennlinie, hält er den ganzen Zylinder fest. Die Stifte sind durch ein UND verbunden: Stift 1 **und** 2 **und** 3 **und** 4 **und** 5 müssen passen.\n\n**Warum gibt es so viele verschiedene Schlüssel?** Jeder Stift kann 6 Höhen haben, unabhängig von den anderen. Mit jedem weiteren Stift vervielfacht sich die Zahl um 6. Darum bringt ein zusätzlicher Stift viel mehr als eine zusätzliche Höhe.\n\n**Sind wirklich alle 7776 brauchbar?** Nein. Liegt neben einer sehr hohen Stelle eine sehr tiefe, wird die Rampe zu steil, und die Stifte bleiben beim Hineinschieben hängen. Auch zu einfache Muster wie fünf gleiche Höhen lässt man weg. Es bleiben immer noch Tausende.\n\n**Wozu die Feder?** Sie drückt den Stift nach unten, sobald der Schlüssel fort ist. Dann rutscht der Stahlstift in den Zylinder, und das Schloss ist gesperrt, von ganz allein.\n\n**Warum hat der Schlüssel seitlich Rillen?** Der Schlüsselkanal ist krumm. Nur ein Schlüssel mit passenden Rillen lässt sich überhaupt hineinschieben. Das ist eine zweite Prüfung, noch bevor die Stifte an der Reihe sind.\n\n**Wie funktioniert ein Hauptschlüssel?** In einer [[schliessanlage|Schließanlage]] bekommt mancher Stift eine zusätzliche Scheibe und damit zwei Fugen. Die eine gehört zum Zimmerschlüssel, die andere zum Hauptschlüssel. In jedem Zimmer sitzt die erste Fuge woanders, die zweite überall gleich.\n\n**Warum macht das unsicherer?** Weil sich die Fugen mischen lassen. Mit zwei Fugen in jedem von fünf Stiften gäbe es 2 · 2 · 2 · 2 · 2 = 32 passende Schlüssel. Aus 7776 zu 1 wird dann 243 zu 1.\n\n**Wie genau muss ein Schlüssel sein?** Eine Stufe ist rund einen halben Millimeter hoch. Ist der Schlüssel nach Jahren abgewetzt, sitzen die Fugen nicht mehr genau, und du musst rütteln. Dann hilft ein neuer nach der Originalzahl, nicht nach dem alten Schlüssel.\n\n**Wer hat das erfunden?** Schon im alten Ägypten gab es Holzschlösser mit fallenden Stiften. Das heutige [[stiftschloss|Stiftschloss]] ließ sich Linus Yale in Amerika um 1861 patentieren.',
    zh: '**为什么所有弹子必须同时对上？** 每根弹子都是一道独立的插销。只要有一根横在分界线上，就会把整个锁芯卡住。弹子之间是“与”的关系：1 **并且** 2 **并且** 3 **并且** 4 **并且** 5 都得对。\n\n**为什么有这么多种钥匙？** 每根弹子可以有 6 种高度，互不影响。每多一根弹子，数量就乘以 6。所以加一根弹子，比多一种高度有用得多。\n\n**7776 种全都能用吗？** 不能。很高的地方紧挨着很低的地方，坡就太陡，插钥匙时弹子会卡住。太简单的图案，比如五个一样高，也不用。即便如此，还剩下好几千种。\n\n**弹簧有什么用？** 钥匙一拔出，它就把弹子往下压。钢弹子滑进锁芯，锁就自动锁上了。\n\n**钥匙侧面为什么有槽？** 钥匙孔是弯弯曲曲的。只有槽形吻合的钥匙才插得进去。这是轮到弹子之前的另一道检查。\n\n**总钥匙是怎么回事？** 在[[schliessanlage|总钥匙系统]]里，有些弹子多加一片垫片，于是有两个接缝。一个属于房间钥匙，另一个属于总钥匙。第一个接缝每个房间都不同，第二个处处一样。\n\n**为什么这样不太安全？** 因为接缝可以混着搭配。如果五根弹子每根都有两个接缝，能开的钥匙就有 2 · 2 · 2 · 2 · 2 = 32 种。7776 比 1 就变成了 243 比 1。\n\n**钥匙要做得多准？** 一级大约是半毫米。钥匙用了多年磨损了，接缝就对不准，你得晃一晃才能开。这时应按原来的号码配新的，而不是照着旧钥匙配。\n\n**是谁发明的？** 古埃及就有带落下式木栓的木锁。今天的[[stiftschloss|弹子锁]]是美国人莱纳斯·耶尔在 1861 年前后取得专利的。',
    en: '**Why do all the pins have to be right at the same time?** Every pin is a bolt of its own. If only one of them lies across the dividing line, it holds the whole plug fast. The pins are joined by an AND: pin 1 **and** 2 **and** 3 **and** 4 **and** 5 have to fit.\n\n**Why are there so many different keys?** Every pin can have 6 heights, independently of the others. With every further pin the number is multiplied by 6. That is why an additional pin achieves much more than an additional height.\n\n**Are all 7776 really usable?** No. If a very deep place lies next to a very high one, the ramp becomes too steep and the pins get caught when the key is pushed in. Patterns that are too simple, such as five equal heights, are left out too. Thousands still remain.\n\n**What is the spring for?** It pushes the pin down as soon as the key is gone. Then the steel pin slips into the plug, and the lock is blocked, all by itself.\n\n**Why does the key have grooves on its sides?** The keyway is crooked. Only a key with matching grooves can be pushed in at all. This is a second check, even before it is the pins’ turn.\n\n**How does a master key work?** In a [[schliessanlage|master key system]] some pins get an extra disc and thus two joints. One belongs to the room key, the other to the master key. In every room the first joint sits somewhere else, the second is the same everywhere.\n\n**Why does this make it less safe?** Because the joints can be mixed. With two joints in each of five pins there would be 2 · 2 · 2 · 2 · 2 = 32 keys that fit. 7776 to 1 then becomes 243 to 1.\n\n**How exact must a key be?** One step is about half a millimetre high. If the key is worn after years, the joints no longer sit exactly and you have to jiggle. Then a new one made from the original number helps, not one copied from the old key.\n\n**Who invented this?** Ancient Egypt already had wooden locks with falling pins. Today’s [[stiftschloss|pin tumbler lock]] was patented by Linus Yale in America around 1861.'
  },
  formula: {
    intro: { de: 'Wie viele verschiedene Schlüssel sind möglich?', zh: '可能有多少种不同的钥匙？', en: 'How many different keys are possible?' },
    eq: { de: 'Anzahl = Höhen · Höhen · … (einmal für jeden Stift)', zh: '数量 = 高度数 · 高度数 · …（每根弹子乘一次）', en: 'number = heights · heights · … (once for every pin)' },
    read: {
      de: 'Schreibe für jeden Stift die Zahl der möglichen Höhen auf und multipliziere alles.',
      zh: '为每根弹子写下可能的高度数，然后全部相乘。',
      en: 'Write down the number of possible heights for every pin and multiply everything.'
    },
    symbols: [[{ de: 'Höhen', zh: '高度数', en: 'heights' }, { de: 'so viele Stufen kann eine Kerbe haben', zh: '一个齿口可以有几级', en: 'how many steps a notch can have' }]],
    example: {
      de: 'Ein Fahrradschloss mit Zahlenringen: 4 Ringe mit je 10 Ziffern.\n\n1. Möglichkeiten: 10 · 10 · 10 · 10 = 10 000\n\n2. Jemand probiert jede Sekunde eine: 10 000 Sekunden, das sind 10 000 : 60 = 167 Minuten\n\n3. Ein fünfter Ring: 10 · 10 000 = 100 000 Möglichkeiten, also zehnmal so lange\n\nZwei Ziffern mehr auf jedem Ring brächten dagegen nur 12 · 12 · 12 · 12 = 20 736.',
      zh: '一把密码自行车锁：4 个转环，每个 10 个数字。\n\n1. 可能性：10 · 10 · 10 · 10 = 10 000\n\n2. 有人每秒试一个：要 10 000 秒，也就是 10 000 : 60 = 167 分钟\n\n3. 加第五个转环：10 · 10 000 = 100 000 种，时间是十倍\n\n如果只是每个转环多两个数字，只有 12 · 12 · 12 · 12 = 20 736 种。',
      en: 'A bicycle lock with number rings: 4 rings with 10 digits each.\n\n1. Possibilities: 10 · 10 · 10 · 10 = 10,000\n\n2. Someone tries one every second: 10,000 seconds, that is 10,000 : 60 = 167 minutes\n\n3. A fifth ring: 10 · 10,000 = 100,000 possibilities, so ten times as long\n\nTwo more digits on every ring, on the other hand, would give only 12 · 12 · 12 · 12 = 20,736.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Schlüssel schiebt den Riegel weg.“', zh: '“是钥匙把锁舌推开的。”', en: '"The key pushes the bolt away."' },
      fix: {
        de: 'Zuerst hebt er nur die Stifte. Erst der gedrehte Zylinder bewegt den Riegel.',
        zh: '它先只是把弹子顶起来，转动的锁芯才带动锁舌。',
        en: 'At first it only lifts the pins. Only the turned plug moves the bolt.'
      }
    },
    {
      claim: { de: '„Fast passend genügt.“', zh: '“差不多就行。”', en: '"Almost fitting is enough."' },
      fix: { de: 'Ein halber Millimeter an einer Stelle, und nichts dreht sich.', zh: '只要一处差半毫米，就转不动。', en: 'Half a millimetre in one place and nothing turns.' }
    },
    {
      claim: { de: '„Ein Hauptschlüssel hat mehr Kerben.“', zh: '“总钥匙的齿口更多。”', en: '"A master key has more notches."' },
      fix: {
        de: 'Er hat genauso viele, nur andere Höhen. Das Besondere steckt im Schloss.',
        zh: '数量一样，只是高度不同。特别的地方在锁里。',
        en: 'It has just as many, only different heights. The special part is in the lock.'
      }
    }
  ],
  life: {
    de: '**Schlüssel lesen.** Lege deinen Haustürschlüssel auf ein Blatt, fahre den Rand nach und nummeriere die Kerben. Kannst du die Höhen schätzen? Wirf das Blatt danach weg.\n\n**Kein Foto!** Ein scharfes Bild genügt, um die Höhen abzulesen. Zeige Schlüssel deshalb nie im Internet.\n\n**Fühlen.** Schiebe den Schlüssel ganz langsam ins Schloss. Du spürst jeden Stift, wie er über die Rampen klettert. Zähle mit.\n\n**Passwort.** Beim Passwort gilt dieselbe Rechnung: Ein Zeichen mehr vervielfacht die Möglichkeiten, ein paar neue Sonderzeichen vergrößern sie nur ein wenig.',
    zh: '**读钥匙。** 把家里的钥匙放在纸上，描出边缘，给齿口编号。你能估出高度吗？之后把纸扔掉。\n\n**别拍照！** 一张清楚的照片就足以读出高度。所以千万别把钥匙发到网上。\n\n**感觉一下。** 非常慢地把钥匙插进锁里，你能感觉到每根弹子爬过斜坡。数一数。\n\n**密码。** 密码也是同样的算法：多一位，可能性就成倍增加；多几个特殊符号，只增加一点点。',
    en: '**Reading keys.** Put your front door key on a sheet of paper, trace the edge and number the notches. Can you estimate the heights? Throw the sheet away afterwards.\n\n**No photo!** A sharp picture is enough to read off the heights. So never show keys on the internet.\n\n**Feeling.** Push the key into the lock very slowly. You feel every pin climbing over the ramps. Count along.\n\n**Password.** The same calculation holds for a password: one more character multiplies the possibilities, a few new special characters increase them only a little.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Schloss hat 5 Stifte mit je 6 Höhen. Ein sechster Stift kommt dazu. Die Zahl der Schlüssel …',
        zh: '一把锁有 5 根弹子，每根 6 种高度。再加第六根，钥匙的种数……',
        en: 'A lock has 5 pins with 6 heights each. A sixth pin is added. The number of keys …'
      },
      options: [
        { de: 'steigt um 6', zh: '增加 6', en: 'rises by 6' },
        { de: 'versechsfacht sich', zh: '变成六倍', en: 'is multiplied by six' },
        { de: 'verdoppelt sich', zh: '变成两倍', en: 'doubles' }
      ],
      answer: 1,
      explain: { de: 'Jeder alte Schlüssel lässt sich mit 6 neuen Höhen kombinieren.', zh: '每把旧钥匙都能配上 6 种新高度。', en: 'Every old key can be combined with 6 new heights.' }
    },
    {
      q: { de: 'Was sorgt dafür, dass das Schloss ohne Schlüssel gesperrt ist?', zh: '没有钥匙时，是什么让锁保持锁住？', en: 'What makes sure that the lock is blocked without a key?' },
      options: [
        { de: 'die Federn', zh: '弹簧', en: 'the springs' },
        { de: 'das Gewicht der Tür', zh: '门的重量', en: 'the weight of the door' },
        { de: 'ein Magnet', zh: '磁铁', en: 'a magnet' }
      ],
      answer: 0,
      explain: { de: 'Sie drücken die Stahlstifte in den Zylinder.', zh: '它们把钢弹子压进锁芯。', en: 'They push the steel pins into the plug.' }
    },
    {
      q: {
        de: 'In vier Stiften liegt je eine Zusatzscheibe. Wie viele Schlüssel öffnen das Schloss?',
        zh: '四根弹子里各有一片垫片。有几种钥匙能打开这把锁？',
        en: 'There is an extra disc in each of four pins. How many keys open the lock?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '5', zh: '5', en: '5' }, { de: '16', zh: '16', en: '16' }],
      answer: 2,
      explain: { de: '2 · 2 · 2 · 2 = 16', zh: '2 · 2 · 2 · 2 = 16', en: '2 · 2 · 2 · 2 = 16' }
    }
  ],
  ledger: [
    { v: 7776, calc: () => 6 ** 5, note: '' },
    { v: 32, calc: () => 2 ** 5, note: '' },
    { v: 243, calc: () => 6 ** 5 / 2 ** 5, note: '' },
    { v: 10000, calc: () => 10 ** 4, note: '' },
    { v: 167, calc: () => 10000 / 60, note: 'rounded' },
    { v: 100000, calc: () => 10 * 10000, note: '' },
    { v: 20736, calc: () => 12 ** 4, note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' },
    { v: 4, calc: () => 2 * 2, note: '' }
  ]
});
