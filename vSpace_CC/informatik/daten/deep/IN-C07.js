/* IN-C07 · Wissen: Hashwerte und Blockketten */
Lab.deep({
  id: 'IN-C07',
  lead: {
    de: 'Ein digitaler Fingerabdruck verrät jede Änderung, aber nicht den Inhalt. Hängt man solche Abdrücke aneinander, entsteht eine Liste, die man nicht heimlich umschreiben kann.',
    zh: '数字指纹能揭露任何改动，却不透露内容。把指纹一个接一个串起来，就得到一份无法偷偷改写的清单。',
    en: 'A digital fingerprint betrays every change, but not the content. If you string such fingerprints together, you get a list that cannot be rewritten secretly.'
  },
  seen: {
    de: 'Die Fingerabdrücke mit 16 Bits, verglichen mit HAUS:\n\n<table><tr><th>Text</th><th>Abdruck</th><th>andere Bits</th></tr><tr><td>HAUS</td><td>A953</td><td>0</td></tr><tr><td>MAUS</td><td>7D94</td><td>9</td></tr><tr><td>HAUS!</td><td>2A1D</td><td>7</td></tr><tr><td>HAUSBOOTE</td><td>AD65</td><td>5</td></tr></table>\n\nIn der Kette war nach der Fälschung von Block 2 die Verbindung zu Block 3 gebrochen. Jede Reparatur schob den Bruch um einen Block weiter.',
    zh: '16 比特的指纹，和 HAUS 比较：\n\n<table><tr><th>文字</th><th>指纹</th><th>不同的比特</th></tr><tr><td>HAUS</td><td>A953</td><td>0</td></tr><tr><td>MAUS</td><td>7D94</td><td>9</td></tr><tr><td>HAUS!</td><td>2A1D</td><td>7</td></tr><tr><td>HAUSBOOTE</td><td>AD65</td><td>5</td></tr></table>\n\n链条里，篡改第 2 块后，它和第 3 块之间断开了。每修一次，断口就往后移一块。',
    en: 'The fingerprints with 16 bits, compared with HAUS:\n\n<table><tr><th>text</th><th>fingerprint</th><th>different bits</th></tr><tr><td>HAUS</td><td>A953</td><td>0</td></tr><tr><td>MAUS</td><td>7D94</td><td>9</td></tr><tr><td>HAUS!</td><td>2A1D</td><td>7</td></tr><tr><td>HAUSBOOTE</td><td>AD65</td><td>5</td></tr></table>\n\nIn the chain the link to block 3 was broken after block 2 had been forged. Every repair pushed the break one block further.'
  },
  why: {
    de: '**Was macht die Rechnung mit dem Text?** Sie nimmt Buchstabe für Buchstabe, verknüpft ihn mit dem bisherigen Zwischenergebnis, multipliziert mit einer großen Zahl und schneidet vorne ab, was zu lang wird. So wirkt sich jeder Buchstabe auf alle späteren Schritte aus. Heraus kommt der [[hashwert|Hashwert]].\n\n**Warum ändern sich etwa die Hälfte der Bits?** Eine gute Rechnung verrührt so gründlich, dass das Ergebnis wie ausgewürfelt aussieht. Bei zwei gewürfelten Folgen stimmt jedes Bit mit der [[wahrscheinlichkeit|Wahrscheinlichkeit]] ein halb überein. Im Mittel sind also 8 von 16 verschieden. 5, 7 und 9 liegen gut in diesem Bereich.\n\n**Warum kann man nicht zurückrechnen?** Es gibt unendlich viele Texte, aber nur 65 536 Abdrücke. Zu jedem Abdruck gehören also sehr viele Texte, und nichts verrät, welcher es war. Das ist wie bei einer Quersumme: Von 12 kommst du nicht auf 57 zurück, es könnte auch 93 sein.\n\n**Dann haben ja verschiedene Texte denselben Abdruck!** Stimmt, das nennt man **Kollision**. Verhindern lässt sie sich nicht, nur unwahrscheinlich machen. Mit 16 Bits findet man nach ein paar Hundert Versuchen eine. Mit 256 Bits gibt es so viele Abdrücke, dass alle Computer der Welt zusammen keine Chance hätten.\n\n**Warum schon nach ein paar Hundert Versuchen, wenn es 65 536 Abdrücke gibt?** Weil jeder neue Text mit **allen** bisherigen zusammenfallen kann. In einer Klasse mit 23 Leuten haben aus demselben Grund mit über 50 Prozent zwei am selben Tag Geburtstag, obwohl das Jahr 365 Tage hat.\n\n**Warum schützt die Kette besser als einzelne Abdrücke?** Stünde neben jedem Block nur sein eigener Abdruck, könnte ein Fälscher beides zusammen austauschen, und niemand merkte es. In der Kette steckt der Abdruck von Block 2 aber in Block 3, dessen Abdruck in Block 4, und so weiter. Der letzte Abdruck fasst die ganze Geschichte zusammen.\n\n**Warum gibt der Fälscher nicht einfach die reparierte Kette aus?** Das kann er tun. Sie ist in sich stimmig. Nur endet sie anders als die Ketten aller anderen. Der Schutz entsteht also aus zwei Dingen zusammen: aus den Abdrücken **und** daraus, dass viele Leute eine Kopie haben.\n\n**Was ist dann das „Schürfen“ bei Bitcoin?** Dort gilt ein Block nur, wenn sein Abdruck mit vielen Nullen beginnt. Das kann man nicht ausrechnen, man muss Zusatzzahlen durchprobieren, bis es zufällig klappt. Wer einen alten Block ändert, müsste dieses Glücksspiel für alle folgenden Blöcke wiederholen, schneller als alle anderen zusammen.\n\n**Was kostet das?** Sehr viel Strom. Das Netz von Bitcoin verbraucht im Jahr mehr als manche Länder. Andere Blockketten losen stattdessen aus, wer den nächsten Block schreiben darf, und kommen mit einem winzigen Bruchteil aus.\n\n**Braucht man für eine sichere Liste immer eine Blockchain?** Nein. Wenn es eine Stelle gibt, der alle vertrauen, etwa eine Bank oder ein Amt, genügt eine normale Datenbank. Die ist schneller und billiger. Interessant wird die Kette, wenn sich die Beteiligten gegenseitig nicht vertrauen.\n\n**Und die Passwörter?** Die Webseite speichert nur Abdrücke. Beim Anmelden berechnet sie den Abdruck deiner Eingabe und vergleicht. Diebe können aber häufige Passwörter durchprobieren. Darum mischen gute Seiten noch eine zufällige Zeichenfolge dazu, das **Salz**, und nehmen eine absichtlich langsame Rechnung.',
    zh: '**计算对文字做了什么？** 它逐个取字母，和之前的中间结果混合，乘上一个大数，再把前面过长的部分截掉。这样每个字母都会影响后面的所有步骤。最后得到[[hashwert|哈希值]]。\n\n**为什么大约一半的比特会变？** 好的计算搅得非常彻底，结果看上去像掷骰子掷出来的。两串随机的比特，每一位相同的[[wahrscheinlichkeit|概率]]是一半，所以平均 16 个里有 8 个不同。5、7、9 都在这个范围里。\n\n**为什么不能倒推？** 文字有无穷多种，指纹却只有 65 536 种。每个指纹都对应很多很多文字，没有任何线索说明是哪一个。这就像各位数字之和：知道是 12，推不出原来是 57，也可能是 93。\n\n**那不同的文字就会有相同的指纹！** 没错，这叫**碰撞**。它无法避免，只能让它极不可能发生。16 比特时，试几百次就能碰到一个。256 比特时，指纹多到全世界的计算机加起来也毫无希望。\n\n**有 65 536 种指纹，为什么几百次就够了？** 因为每段新文字都可能和**所有**以前的撞上。同样的道理，一个 23 人的班里，有两人同一天生日的概率超过 50%，尽管一年有 365 天。\n\n**为什么链条比单个指纹更安全？** 如果每个区块旁边只放自己的指纹，造假者把两样一起换掉，谁也看不出来。而在链条里，第 2 块的指纹在第 3 块里，第 3 块的指纹在第 4 块里，依此类推。最后一个指纹概括了整段历史。\n\n**造假者为什么不干脆拿出修好的链条？** 他可以这么做，链条本身是一致的，只是末端和别人的都不一样。所以保护来自两样东西：指纹，**以及**许多人都有副本。\n\n**那比特币的“挖矿”是什么？** 那里规定，指纹开头要有很多个零，区块才有效。这算不出来，只能不断试不同的附加数字，直到碰巧成功。谁要改一个旧区块，就得为后面所有区块重新碰一遍运气，还要比其他所有人加起来都快。\n\n**代价是什么？** 非常多的电。比特币网络一年的用电量超过一些国家。另一些区块链改用抽签决定谁写下一块，用电只是极小的一部分。\n\n**安全的清单一定要用区块链吗？** 不一定。如果有一个大家都信任的机构，比如银行或政府部门，普通的数据库就够了，更快也更便宜。只有参与者彼此不信任时，区块链才有意义。\n\n**那密码呢？** 网站只存指纹。登录时，它计算你输入内容的指纹，再作比较。但小偷可以把常见密码一个个试过去。所以好的网站会再混入一串随机字符，叫做**盐**，并且故意使用很慢的计算。',
    en: '**What does the calculation do with the text?** It takes letter by letter, combines it with the intermediate result so far, multiplies by a large number and cuts off at the front what becomes too long. So every letter affects all the later steps. The result is the [[hashwert|hash value]].\n\n**Why do about half of the bits change?** A good calculation stirs so thoroughly that the result looks as if thrown with dice. With two thrown sequences every bit agrees with [[wahrscheinlichkeit|probability]] one half. So on average 8 of 16 are different. 5, 7 and 9 lie well within this range.\n\n**Why can you not work backwards?** There are infinitely many texts, but only 65,536 fingerprints. So very many texts belong to every fingerprint, and nothing betrays which one it was. It is like the sum of the digits: from 12 you do not get back to 57, it could just as well be 93.\n\n**But then different texts have the same fingerprint!** True, this is called a **collision**. It cannot be prevented, only made unlikely. With 16 bits you find one after a few hundred attempts. With 256 bits there are so many fingerprints that all the computers of the world together would have no chance.\n\n**Why after only a few hundred attempts if there are 65,536 fingerprints?** Because every new text can coincide with **all** the previous ones. For the same reason, in a class of 23 people two have their birthday on the same day with a chance of over 50 per cent, although the year has 365 days.\n\n**Why does the chain protect better than single fingerprints?** If only its own fingerprint stood next to each block, a forger could exchange both together, and nobody would notice. In the chain, however, the fingerprint of block 2 is inside block 3, whose fingerprint is in block 4, and so on. The last fingerprint sums up the whole history.\n\n**Why does the forger not simply hand out the repaired chain?** They can do that. It is consistent in itself. Only it ends differently from the chains of everyone else. So the protection arises from two things together: from the fingerprints **and** from the fact that many people have a copy.\n\n**What is "mining" with Bitcoin then?** There a block is only valid if its fingerprint begins with many zeros. This cannot be calculated, you have to try extra numbers until it works by chance. Whoever changes an old block would have to repeat this game of luck for all the following blocks, faster than all the others together.\n\n**What does this cost?** A great deal of electricity. The Bitcoin network uses more in a year than some countries. Other block chains instead draw lots for who may write the next block, and get by with a tiny fraction.\n\n**Do you always need a block chain for a secure list?** No. If there is a place that everyone trusts, such as a bank or a public office, an ordinary database is enough. It is faster and cheaper. The chain becomes interesting when the people involved do not trust each other.\n\n**And the passwords?** The website stores only fingerprints. When you log in, it calculates the fingerprint of what you typed and compares. But thieves can try out frequent passwords. That is why good sites also mix in a random string of characters, the **salt**, and take a calculation that is slow on purpose.'
  },
  formula: {
    intro: { de: 'So hängt jeder Block am vorigen:', zh: '每个区块这样连着前一个：', en: 'This is how every block hangs on the previous one:' },
    eq: { de: 'Abdruck(n) = Hash(Daten(n) und Abdruck(n − 1))', zh: '指纹(n) = Hash(数据(n) 与 指纹(n − 1))', en: 'fingerprint(n) = hash(data(n) and fingerprint(n − 1))' },
    read: {
      de: 'Der Abdruck eines Blocks wird aus seinen Daten und dem Abdruck des vorigen Blocks zusammen berechnet.',
      zh: '一个区块的指纹由它的数据和前一块的指纹一起算出来。',
      en: 'The fingerprint of a block is calculated from its data and the fingerprint of the previous block together.'
    },
    symbols: [
      [{ de: 'n', zh: 'n', en: 'n' }, { de: 'Nummer des Blocks', zh: '区块的编号', en: 'number of the block' }],
      [{ de: 'Hash', zh: 'Hash', en: 'hash' }, { de: 'die feste Rechnung, die alle kennen', zh: '大家都知道的固定计算', en: 'the fixed calculation that everyone knows' }]
    ],
    example: {
      de: 'Ein Spielzeug-Hash zum Selberrechnen: Addiere alle Zahlen des Blocks und den alten Abdruck, nimm davon das Siebenfache und behalte nur die letzten zwei Stellen. Der erste Block beginnt mit 0.\n\n1. Block 1 enthält 5: (5 + 0) · 7 = 35, Abdruck 35\n\n2. Block 2 enthält 3: (3 + 35) · 7 = 266, Abdruck 66\n\n3. Block 3 enthält 2: (2 + 66) · 7 = 476, Abdruck 76\n\n4. Fälschung in Block 2, aus 3 wird 9: (9 + 35) · 7 = 308, Abdruck 08\n\nIn Block 3 steht aber noch 66. Der Betrug fliegt auf.',
      zh: '一个可以自己算的玩具哈希：把区块里的数和旧指纹相加，乘以 7，只留最后两位。第一块从 0 开始。\n\n1. 第 1 块是 5：(5 + 0) · 7 = 35，指纹 35\n\n2. 第 2 块是 3：(3 + 35) · 7 = 266，指纹 66\n\n3. 第 3 块是 2：(2 + 66) · 7 = 476，指纹 76\n\n4. 篡改第 2 块，3 变成 9：(9 + 35) · 7 = 308，指纹 08\n\n可是第 3 块里记的还是 66，骗局就暴露了。',
      en: 'A toy hash to work out yourself: add all the numbers of the block and the old fingerprint, take seven times that and keep only the last two digits. The first block starts with 0.\n\n1. Block 1 contains 5: (5 + 0) · 7 = 35, fingerprint 35\n\n2. Block 2 contains 3: (3 + 35) · 7 = 266, fingerprint 66\n\n3. Block 3 contains 2: (2 + 66) · 7 = 476, fingerprint 76\n\n4. Forgery in block 2, 3 becomes 9: (9 + 35) · 7 = 308, fingerprint 08\n\nBut block 3 still contains 66. The fraud is exposed.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Hashwert ist eine Verschlüsselung.“', zh: '“哈希就是加密。”', en: '"A hash value is an encryption."' },
      fix: {
        de: 'Verschlüsseltes kann man mit dem Schlüssel wieder lesen. Aus einem Hashwert holt niemand den Text zurück.',
        zh: '加密的内容用钥匙还能读出来。从哈希值谁也取不回原文。',
        en: 'With the key you can read what is encrypted again. Nobody gets the text back from a hash value.'
      }
    },
    {
      claim: { de: '„Gleicher Abdruck beweist, dass die Texte gleich sind.“', zh: '“指纹相同，就证明文字相同。”', en: '"The same fingerprint proves that the texts are the same."' },
      fix: {
        de: 'Bei kurzen Abdrücken kann es Zufall sein. Erst bei 256 Bits darf man sich praktisch darauf verlassen.',
        zh: '指纹很短时可能是碰巧。到 256 比特，实际上才可以放心。',
        en: 'With short fingerprints it can be chance. Only with 256 bits may you rely on it in practice.'
      }
    },
    {
      claim: { de: '„Was in einer Blockchain steht, ist wahr.“', zh: '“写在区块链上的就是真的。”', en: '"What is in a block chain is true."' },
      fix: {
        de: 'Sie verhindert nur, dass man es später heimlich ändert. Wer Unsinn hineinschreibt, hat für immer Unsinn drin.',
        zh: '它只防止事后偷偷修改。写进去的是胡话，就永远是胡话。',
        en: 'It only prevents it from being changed secretly later. Whoever writes nonsense into it has nonsense in it forever.'
      }
    },
    {
      claim: { de: '„Ähnliche Texte haben ähnliche Abdrücke.“', zh: '“相似的文字，指纹也相似。”', en: '"Similar texts have similar fingerprints."' },
      fix: {
        de: 'Gerade nicht. Sonst könnte man sich dem richtigen Text Schritt für Schritt nähern.',
        zh: '恰恰相反。否则就能一步步逼近正确的原文。',
        en: 'Precisely not. Otherwise you could approach the right text step by step.'
      }
    }
  ],
  life: {
    de: '**Selbst berechnen.** Öffne unter Windows ein Terminal und gib „Get-FileHash“ und einen Dateinamen ein. Ändere einen Buchstaben in der Datei und wiederhole es.\n\n**Downloads prüfen.** Neben großen Programmen steht oft eine lange Zeichenfolge, „SHA-256“. Stimmt sie mit deiner Datei überein, ist unterwegs nichts verändert worden.\n\n**ISBN und IBAN.** Auch ihre Prüfziffern sind winzige Abdrücke. Sie erkennen Tippfehler, aber keine absichtliche Fälschung, denn die Prüfziffer kann jeder passend ausrechnen.\n\n**Cloud-Speicher.** Lädst du ein Foto hoch, das schon da ist, erkennt der Dienst das am gleichen Abdruck und speichert es kein zweites Mal.',
    zh: '**自己算一算。** 在 Windows 里打开终端，输入 “Get-FileHash” 和一个文件名。改动文件里的一个字母，再来一次。\n\n**检查下载。** 大型软件旁边常有一长串字符，叫 “SHA-256”。如果和你的文件一致，说明途中没有被改动。\n\n**ISBN 和 IBAN。** 它们的校验位也是很小的指纹，能发现打错字，但防不了故意造假，因为谁都能算出合适的校验位。\n\n**云存储。** 你上传一张已经存在的照片，服务器凭相同的指纹认出它，不会再存第二份。',
    en: '**Calculate it yourself.** On Windows open a terminal and type "Get-FileHash" and a file name. Change one letter in the file and repeat it.\n\n**Check downloads.** Next to large programs there is often a long string of characters, "SHA-256". If it agrees with your file, nothing was changed on the way.\n\n**ISBN and IBAN.** Their check digits are tiny fingerprints too. They detect typing errors but no deliberate forgery, because anyone can work out a matching check digit.\n\n**Cloud storage.** If you upload a photo that is already there, the service recognises this by the same fingerprint and does not store it a second time.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Abdruck hat nur 1 Hexziffer, also 16 Möglichkeiten. Du hast 17 verschiedene Texte. Was ist sicher?',
        zh: '一个指纹只有 1 位十六进制数，也就是 16 种可能。你有 17 段不同的文字。什么是肯定的？',
        en: 'A fingerprint has only 1 hex digit, that is 16 possibilities. You have 17 different texts. What is certain?'
      },
      options: [
        { de: 'Alle Abdrücke sind verschieden.', zh: '所有指纹都不同。', en: 'All the fingerprints are different.' },
        { de: 'Mindestens zwei Texte haben denselben Abdruck.', zh: '至少有两段文字的指纹相同。', en: 'At least two texts have the same fingerprint.' },
        { de: 'Jeder Abdruck kommt mindestens einmal vor.', zh: '每种指纹至少出现一次。', en: 'Every fingerprint occurs at least once.' }
      ],
      answer: 1,
      explain: { de: 'Mehr Texte als Abdrücke, da muss einer doppelt vorkommen.', zh: '文字比指纹多，必然有一个重复。', en: 'More texts than fingerprints, so one has to occur twice.' }
    },
    {
      q: {
        de: 'Eine Kette hat 100 Blöcke. Jemand ändert Block 40. Wie viele Blöcke **danach** muss er anpassen, bis die Kette wieder in sich stimmt?',
        zh: '一条链有 100 块。有人改了第 40 块。为了让链条重新一致，他要修改**后面**多少块？',
        en: 'A chain has 100 blocks. Someone changes block 40. How many blocks **after it** do they have to adjust until the chain is consistent again?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '1', zh: '1', en: '1' }, { de: '100', zh: '100', en: '100' }],
      answer: 0,
      explain: { de: 'Alle von 41 bis 100.', zh: '从 41 到 100 全部。', en: 'All from 41 to 100.' }
    },
    {
      q: { de: 'Wozu dient das „Salz“ bei gespeicherten Passwörtern?', zh: '存密码时加“盐”有什么用？', en: 'What is the "salt" for with stored passwords?' },
      options: [
        { de: 'Das Passwort wird dadurch kürzer.', zh: '密码会变短。', en: 'The password becomes shorter.' },
        { de: 'Man kann das Passwort später wieder lesen.', zh: '以后可以重新读出密码。', en: 'The password can be read again later.' },
        {
          de: 'Zwei Leute mit gleichem Passwort haben verschiedene Abdrücke.',
          zh: '两个人密码相同，指纹也不同。',
          en: 'Two people with the same password have different fingerprints.'
        }
      ],
      answer: 2,
      explain: {
        de: 'Ein Dieb kann dann nicht alle auf einmal mit einer fertigen Liste vergleichen.',
        zh: '小偷就不能拿现成的表一次比对所有人。',
        en: 'A thief then cannot compare all of them at once with a ready-made list.'
      }
    }
  ],
  ledger: [
    { v: 65536, calc: () => 2 ** 16, note: '' },
    { v: 35, calc: () => 5 * 7, note: '' },
    { v: 266, calc: () => (3 + 35) * 7, note: '' },
    { v: 66, calc: () => 266 % 100, note: '' },
    { v: 476, calc: () => (2 + 66) * 7, note: '' },
    { v: 76, calc: () => 476 % 100, note: '' },
    { v: 308, calc: () => (9 + 35) * 7, note: '' },
    { v: 8, calc: () => 308 % 100, note: '' },
    { v: 60, calc: () => 100 - 40, note: '' },
    { v: 12, calc: () => 5 + 7, note: 'digit sum of 57' },
    { v: 12, calc: () => 9 + 3, note: 'digit sum of 93' },
    { v: 50.7, calc: () => { let p = 1; for (let i = 0; i < 23; i++) p *= (365 - i) / 365; return 100 * (1 - p); }, note: 'text: over 50 per cent' }
  ]
});
