/* HS-B07 · Wissen: Ein Zahlensystem zum Anfassen */
Lab.deep({
  id: 'HS-B07',
  lead: {
    de: 'Auf dem Quipu hängt der Wert eines Knotens davon ab, wo er sitzt. Das ist dieselbe Idee wie in unseren Zahlen, nur aus Schnur. Mit Summenschnüren konnte man Fehler sogar entdecken.',
    zh: '在奇普上，一个结的值取决于它的位置。这和我们数字的想法一样，只不过用的是绳子。有了总数绳，还能发现错误。',
    en: 'On the quipu the value of a knot depends on where it sits. This is the same idea as in our numbers, only made of cord. With top cords one could even discover mistakes.'
  },
  seen: {
    de: 'Oben Hunderter, in der Mitte Zehner, unten Einer. Eine leere Stelle bedeutet null.\n\n<table><tr><th>Zahl</th><th>oben</th><th>Mitte</th><th>unten</th></tr><tr><td>47</td><td>leer</td><td>4</td><td>7</td></tr><tr><td>407</td><td>4</td><td>leer</td><td>7</td></tr><tr><td>470</td><td>4</td><td>7</td><td>leer</td></tr></table>\n\nDie Summenschnur zeigte 359. Mit 120, 35 und 204 stimmte das, mit 214 statt 204 ergab sich 369.',
    zh: '上面是百，中间是十，下面是一。空着表示零。\n\n<table><tr><th>数</th><th>上</th><th>中</th><th>下</th></tr><tr><td>47</td><td>空</td><td>4</td><td>7</td></tr><tr><td>407</td><td>4</td><td>空</td><td>7</td></tr><tr><td>470</td><td>4</td><td>7</td><td>空</td></tr></table>\n\n总数绳上是 359。120、35 和 204 相加正好相符；如果 204 换成 214，就得 369。',
    en: 'Hundreds at the top, tens in the middle, ones at the bottom. An empty place means zero.\n\n<table><tr><th>number</th><th>top</th><th>middle</th><th>bottom</th></tr><tr><td>47</td><td>empty</td><td>4</td><td>7</td></tr><tr><td>407</td><td>4</td><td>empty</td><td>7</td></tr><tr><td>470</td><td>4</td><td>7</td><td>empty</td></tr></table>\n\nThe top cord showed 359. With 120, 35 and 204 this was right, with 214 instead of 204 the result was 369.'
  },
  why: {
    de: '**Warum Schnüre statt Papier?** Schnüre aus Baumwolle oder Lamawolle gab es überall. Sie sind leicht, gehen nicht kaputt, wenn sie herunterfallen, und lassen sich zusammenrollen. Läufer trugen sie im Gebirge von Station zu Station, und der nächste übernahm die Nachricht.\n\n**Warum gerade Zehnerschritte?** Vermutlich, weil Menschen zehn Finger haben. Andere Völker zählten anders: die Maya in Zwanzigern, die Babylonier in Sechzigern. Zehn ist also eine gute Wahl, aber keine notwendige.\n\n**Was ist so stark am Stellenwert?** Mit höchstens neun Knoten je Stelle kommt man beliebig weit. Für 999 braucht man 27 Knoten oder Windungen statt 999 Striche. Mit einer Stelle mehr geht es bis 9999. Römische Zahlen brauchen dagegen für jede neue Größe ein neues Zeichen.\n\n**Warum ist die Null hier leicht, aber auch gefährlich?** Eine Lücke kostet keinen Knoten. Man muss sie nur erkennen. Deshalb sitzen die Zehner auf allen Schnüren gleich hoch. Hängt eine Schnur allein, kann man sich leicht irren. Unser Zeichen 0 löst dasselbe Problem: Es hält den Platz frei.\n\n**Wozu besondere Knoten bei den Einern?** Ein langer Knoten sagt: Hier endet die Zahl. So weiß man, ob vier Knotengruppen eine große Zahl bilden oder zwei kleine. Bei uns übernimmt das die Lücke oder das Komma zwischen zwei Zahlen.\n\n**Wofür die Farben?** Viele Quipus haben braune, weiße, blaue oder gemischte Schnüre. Wahrscheinlich bedeuten sie, **was** gezählt wurde oder aus welchem Dorf es kam. Ein allgemeines Farbwörterbuch hat aber niemand gefunden. Vielleicht kannte es nur, wer das Quipu geknüpft hatte.\n\n**Wer konnte das lesen?** Dafür gab es ausgebildete Fachleute, die Quipucamayocs, „Hüter der Knoten“. Spanische Berichte erzählen, dass sie Abgaben, Vorräte und Menschen erstaunlich genau angeben konnten. In manchen Fällen verglich man vor Gericht ihre Zahlen mit spanischen Büchern.\n\n**Wie konnte Locke sie entziffern, ohne jemanden zu fragen?** Er suchte nach Regeln, die immer gelten. An jeder Stelle fanden sich nie mehr als neun Knoten, lange Knoten nur ganz unten. Den besten Beleg lieferten die Summen: Wenn seine Lesart drei Schnüre zu genau der vierten addiert, und das immer wieder, kann das kaum Zufall sein.\n\n**Sind Quipus auch eine Schrift?** Das ist offen. Bei einem Teil der erhaltenen Stücke gehen die Zahlenregeln nicht auf. Manche Forscher vermuten dort Namen, Orte oder Erzählungen. Um das zu prüfen, bräuchte man eine Art Stein von Rosette: dasselbe als Quipu und als lesbaren Text.\n\n**Warum sind so wenige übrig?** Viele wurden nach der spanischen Eroberung zerstört oder gingen verloren, weil sie niemand mehr brauchte. Die meisten erhaltenen stammen aus Gräbern an der trockenen Küste. In feuchter Erde verrotten Schnüre.',
    zh: '**为什么用绳子而不是纸？** 棉绳和驼毛绳到处都有，又轻，掉在地上也不会坏，还能卷起来。信使在山间一站一站地传递，由下一个人接过消息。\n\n**为什么逢十进一？** 可能因为人有十根手指。别的民族用别的方法：玛雅人逢二十进一，巴比伦人逢六十进一。所以十是个好选择，但并非唯一。\n\n**位值厉害在哪里？** 每一位最多九个结，就能表示任意大的数。999 只需 27 个结或圈，而不是 999 条线。多一位，就能到 9999。而罗马数字每到一个新的量级，就需要新的符号。\n\n**为什么零在这里既容易又危险？** 空缺不用打结，只是要看得出来。所以所有绳上的十位都在同样的高度。单独一根绳就容易看错。我们的符号 0 解决的是同样的问题：把位置占住。\n\n**个位为什么用特别的结？** 长结的意思是：这个数到此结束。这样就知道四组结是一个大数，还是两个小数。我们用数与数之间的空格或逗号来做到这一点。\n\n**颜色有什么用？** 许多奇普有棕色、白色、蓝色或混色的绳。颜色很可能表示数的是**什么**，或者来自哪个村子。但没有人找到过通用的颜色词典。也许只有打结的人自己知道。\n\n**谁看得懂？** 有受过训练的专家，叫“奇普卡马约克”，意思是“结的守护者”。西班牙人的记载说，他们能非常准确地报出贡赋、库存和人口。有时在法庭上，人们还拿他们的数字与西班牙人的账本对照。\n\n**洛克没有人可问，怎么破译的？** 他寻找始终成立的规则。每一位上从不超过九个结，长结只出现在最下面。最好的证据是总数：按他的读法，三根绳加起来正好等于第四根，而且一再如此，那就几乎不可能是碰巧。\n\n**奇普也是文字吗？** 还没有定论。现存的奇普有一部分不符合数字规则。有些研究者猜想，那里记的是名字、地点或故事。要检验，就需要一块“罗塞塔石碑”：同样的内容既有奇普，又有能读懂的文字。\n\n**为什么留下来的那么少？** 西班牙征服之后，许多被毁掉，或者因为没人再用而失传。保存下来的多半来自干燥海岸的墓葬。在潮湿的土里，绳子会腐烂。',
    en: '**Why cords instead of paper?** Cords of cotton or llama wool were available everywhere. They are light, do not break when they fall, and can be rolled up. Runners carried them from station to station in the mountains, and the next one took over the message.\n\n**Why steps of ten?** Probably because people have ten fingers. Other peoples counted differently: the Maya in twenties, the Babylonians in sixties. So ten is a good choice but not a necessary one.\n\n**What is so powerful about place value?** With at most nine knots per place you get as far as you like. For 999 you need 27 knots or turns instead of 999 strokes. With one more place it goes up to 9999. Roman numerals, in contrast, need a new sign for every new size.\n\n**Why is zero easy here but also dangerous?** A gap costs no knot. You only have to recognise it. That is why the tens sit equally high on all cords. If a cord hangs alone, it is easy to be wrong. Our sign 0 solves the same problem: it keeps the place free.\n\n**Why special knots for the ones?** A long knot says: here the number ends. So you know whether four groups of knots form one large number or two small ones. With us the gap or the comma between two numbers does this.\n\n**What are the colours for?** Many quipus have brown, white, blue or mixed cords. They probably mean **what** was counted or from which village it came. But nobody has found a general dictionary of colours. Perhaps only the person who had knotted the quipu knew it.\n\n**Who could read this?** There were trained experts for it, the quipucamayocs, “keepers of the knots”. Spanish reports tell that they could state taxes, stocks and people with amazing accuracy. In some cases their numbers were compared with Spanish books in court.\n\n**How could Locke decipher them without asking anyone?** He looked for rules that always hold. In each place there were never more than nine knots, long knots only at the very bottom. The sums gave the best evidence: if his reading adds three cords to exactly the fourth, and does so again and again, this can hardly be chance.\n\n**Are quipus a script as well?** That is open. In some of the surviving pieces the number rules do not work out. Some researchers suspect names, places or stories there. To test this one would need a kind of Rosetta stone: the same content as a quipu and as a readable text.\n\n**Why are so few left?** Many were destroyed after the Spanish conquest or were lost because nobody needed them any more. Most of the surviving ones come from graves on the dry coast. In damp soil cords rot.'
  },
  formula: {
    intro: { de: 'So liest man eine Schnur:', zh: '这样读一根绳：', en: 'How to read a cord:' },
    eq: { de: 'Zahl = oben · 100 + Mitte · 10 + unten', zh: '数 = 上 × 100 + 中 × 10 + 下', en: 'number = top · 100 + middle · 10 + bottom' },
    read: { de: 'Jede Stelle nach oben ist zehnmal so viel wert.', zh: '每往上一位，值就大十倍。', en: 'Each place further up is worth ten times as much.' },
    symbols: [
      [{ de: 'oben', zh: '上', en: 'top' }, { de: 'Knoten nahe der Hauptschnur', zh: '靠近主绳的结', en: 'knots near the main cord' }],
      [{ de: 'unten', zh: '下', en: 'bottom' }, { de: 'Windungen des langen Knotens', zh: '长结的圈数', en: 'turns of the long knot' }]
    ],
    example: { de: '3, 5 und 9: 300 + 50 + 9 = 359.', zh: '3、5、9：300 + 50 + 9 = 359。', en: '3, 5 and 9: 300 + 50 + 9 = 359.' },
    deeper: {
      de: 'Eine Prüfsumme findet nicht jeden Fehler. Hat jemand auf einer Schnur 10 zu viel und auf einer anderen 10 zu wenig geknüpft, stimmt die Summe trotzdem. Strichcodes und Kontonummern benutzen deshalb Prüfziffern, bei denen jede Stelle anders zählt.',
      zh: '核对总数并不能发现所有错误。如果一根绳上多打了 10，另一根少打了 10，总数照样相符。所以条形码和账号使用的校验码，让每一位的权重不同。',
      en: 'A check sum does not find every mistake. If someone has knotted 10 too many on one cord and 10 too few on another, the sum is still right. That is why bar codes and account numbers use check digits in which every place counts differently.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man zählt einfach alle Knoten zusammen.“', zh: '“把所有的结加起来就行。”', en: '“You simply add up all the knots.”' },
      fix: { de: 'Dann wären 47 und 74 gleich. Der Platz entscheidet.', zh: '那样 47 和 74 就一样了。关键是位置。', en: 'Then 47 and 74 would be the same. The place decides.' }
    },
    {
      claim: { de: '„Ohne Schrift kann man kein Reich verwalten.“', zh: '“没有文字就管理不了帝国。”', en: '“Without writing you cannot run an empire.”' },
      fix: { de: 'Die Inka verwalteten Millionen Menschen mit Quipus.', zh: '印加人用奇普管理了几百万人。', en: 'The Inca administered millions of people with quipus.' }
    },
    {
      claim: { de: '„Alle Quipus sind entziffert.“', zh: '“所有的奇普都已破译。”', en: '“All quipus have been deciphered.”' },
      fix: {
        de: 'Zahlen kann man oft lesen. Was gezählt wurde, bleibt meist unbekannt.',
        zh: '数字常常能读出来，数的是什么却多半不知道。',
        en: 'Numbers can often be read. What was counted mostly remains unknown.'
      }
    }
  ],
  life: {
    de: '**Kassenzettel:** Die Summe unten ist eine Summenschnur aus Papier. Rechne einmal nach.\n\n**Strichliste:** Fünfergruppen machen das Zählen schneller, aber einen Stellenwert hat sie nicht.\n\n**Uhr:** 1:05 und 1:50 haben dieselben Ziffern. Auch hier entscheidet der Platz.\n\n**Zum Ausprobieren:** Nimm drei Schnüre und knüpfe die Schülerzahlen von drei Klassen. Eine vierte Schnur trägt die Summe. Lass jemanden einen Fehler einbauen und suche ihn.',
    zh: '**购物小票：** 最下面的合计就是纸做的总数绳。自己算一遍试试。\n\n**画“正”字：** 每五笔一组，数起来更快，但它没有位值。\n\n**钟表：** 1:05 和 1:50 数字相同，也是位置说了算。\n\n**动手试试：** 用三根绳打出三个班的人数，第四根打总数。让别人故意弄错一处，你来找。',
    en: '**Till receipt:** the total at the bottom is a top cord made of paper. Check it once.\n\n**Tally:** groups of five make counting faster, but it has no place value.\n\n**Clock:** 1:05 and 1:50 have the same digits. Here too the place decides.\n\n**Try it out:** take three cords and knot the numbers of pupils of three classes. A fourth cord carries the sum. Let someone build in a mistake and look for it.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Schnur mit vier Stellen zeigt von oben: 2, leer, leer, 5. Welche Zahl ist das?',
        zh: '一根有四位的绳，从上往下是：2、空、空、5。是哪个数？',
        en: 'A cord with four places shows from the top: 2, empty, empty, 5. Which number is this?'
      },
      options: [{ de: '25', zh: '25', en: '25' }, { de: '2005', zh: '2005', en: '2005' }, { de: '250', zh: '250', en: '250' }],
      answer: 1,
      explain: { de: '2 Tausender und 5 Einer.', zh: '2 个千和 5 个一。', en: '2 thousands and 5 ones.' }
    },
    {
      q: { de: 'Welcher Fehler fällt mit einer Summenschnur **nicht** auf?', zh: '哪种错误用总数绳**发现不了**？', en: 'Which mistake is **not** noticed with a top cord?' },
      options: [
        { de: 'zwei Schnüre wurden in der Reihenfolge vertauscht', zh: '两根绳的次序颠倒了', en: 'two cords were swapped in their order' },
        { de: 'ein Zehner zu viel auf einer Schnur', zh: '一根绳上多了一个十', en: 'one ten too many on a cord' },
        { de: 'eine Schnur ist abgerissen', zh: '断掉了一根绳', en: 'a cord has been torn off' }
      ],
      answer: 0,
      explain: { de: 'Die Reihenfolge ändert die Summe nicht.', zh: '次序不影响总和。', en: 'The order does not change the sum.' }
    },
    {
      q: {
        de: 'Was überzeugt am meisten, dass eine Lesart der Knoten richtig ist?',
        zh: '什么最能说明对绳结的一种读法是正确的？',
        en: 'What is most convincing that a reading of the knots is correct?'
      },
      options: [
        { de: 'Sie klingt schön.', zh: '听起来很美。', en: 'It sounds nice.' },
        { de: 'Sie passt zu einer einzigen Schnur.', zh: '它符合某一根绳。', en: 'It fits one single cord.' },
        { de: 'Sie ergibt auf vielen Quipus stimmige Summen.', zh: '它在许多奇普上都得出相符的总数。', en: 'It gives matching sums on many quipus.' }
      ],
      answer: 2,
      explain: {
        de: 'Je öfter eine Vorhersage eintrifft, desto unwahrscheinlicher ist Zufall.',
        zh: '预言应验的次数越多，碰巧的可能就越小。',
        en: 'The more often a prediction comes true, the less likely is chance.'
      }
    }
  ],
  ledger: [
    { v: 359, calc: () => 120 + 35 + 204, note: '' },
    { v: 369, calc: () => 120 + 35 + 214, note: '' },
    { v: 27, calc: () => 9 * 3, note: '' },
    { v: 9999, calc: () => 10 ** 4 - 1, note: '' }
  ]
});
