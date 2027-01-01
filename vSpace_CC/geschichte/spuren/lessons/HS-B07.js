/* HS-B07 · Quipu: Zahlen aus Knoten / 结绳记数：用绳结写数字 / Quipu: numbers made of knots */
Lab.lesson({
  id: 'HS-B07',
  requires: [{ src: 'sims/quipu3d.js', module: true }],
  sim: () => Sims.quipu3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lesen', a: 2, b: 3, c: 4, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Um 1500 reichte das Reich der **Inka** über Tausende Kilometer entlang der Anden. Es hatte Straßen, Lagerhäuser und Steuern, aber keine Schrift, wie wir sie kennen.\n\nDie Beamten notierten mit **Quipus**: An einer dicken Hauptschnur hängen viele dünne Schnüre, und in jeder sitzen Knoten. 1912 zeigte Leland Locke, wie man daraus Zahlen liest.',
        zh: '1500 年前后，**印加**帝国沿安第斯山脉绵延几千公里。它有道路、仓库和税收，却没有我们所熟悉的文字。\n\n官员用**奇普**（结绳）记录：一根粗主绳上挂着许多细绳，每根上都打着结。1912 年，利兰·洛克说明了怎样从中读出数字。',
        en: 'Around 1500 the empire of the **Inca** stretched over thousands of kilometres along the Andes. It had roads, storehouses and taxes but no writing as we know it.\n\nThe officials took notes with **quipus**: from a thick main cord hang many thin cords, and in each there are knots. In 1912 Leland Locke showed how numbers can be read from them.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lesen', a: 2, b: 3, c: 4, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Auf dieser Schnur sitzen oben 2, in der Mitte 3 und unten 4. Gezählt wird wie bei uns in **Zehnerschritten**, und der größte Stellenwert ist oben. Welche Zahl ist das?',
        zh: '这根绳上，上面是 2，中间是 3，下面是 4。和我们一样**逢十进一**，最大的数位在最上面。这是哪个数？',
        en: 'On this cord there are 2 at the top, 3 in the middle and 4 at the bottom. Counting goes in **steps of ten** as with us, and the largest place is at the top. Which number is this?'
      },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '432', zh: '432', en: '432' }, { de: '234', zh: '234', en: '234' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lesen', a: 0, b: 0, c: 0, reset: true },
      text: { de: 'Knüpfe die Zahl **158** und danach die Zahl **301**.', zh: '打出数字 **158**，再打出 **301**。', en: 'Knot the number **158** and then the number **301**.' },
      goal: s => s.seen.includes('n:158') && s.seen.includes('n:301'),
      done: {
        de: 'Unten, bei den Einern, sind die Knoten **anders**: Ein einziger langer Knoten mit 8 Windungen bedeutet 8. Für die Eins nimmt man einen Achterknoten, denn ein langer Knoten braucht mindestens zwei Windungen.\n\nDarum sieht man sofort, wo eine Zahl **endet**. So passen sogar mehrere Zahlen auf eine Schnur.',
        zh: '最下面的个位，结的样子**不同**：一个绕 8 圈的长结表示 8。1 用八字结表示，因为长结至少要绕两圈。\n\n所以一眼就能看出一个数在哪里**结束**，甚至一根绳上可以放几个数。',
        en: 'At the bottom, for the ones, the knots are **different**: a single long knot with 8 turns means 8. For one a figure-eight knot is used, because a long knot needs at least two turns.\n\nSo you see at once where a number **ends**. Even several numbers fit on one cord this way.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'null', z: '407', hide: true, locked: ['z'] },
      text: {
        de: 'Auf einer der drei Schnüre steht **407**. Woran erkennt man sie?',
        zh: '三根绳中有一根是 **407**。怎样认出它？',
        en: 'One of the three cords shows **407**. How do you recognise it?'
      },
      options: [
        { de: 'an einer leeren Stelle in der Mitte', zh: '中间空着', en: 'by an empty place in the middle' },
        { de: 'an einem besonderen Knoten für die Null', zh: '有一个表示零的特别的结', en: 'by a special knot for zero' },
        { de: 'an einer roten Schnur', zh: '是红色的绳', en: 'by a red cord' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'null', z: '47', reset: true },
      text: { de: 'Sieh dir **alle drei** Schnüre an.', zh: '看看**全部三根**绳。', en: 'Look at **all three** cords.' },
      goal: s => ['47', '407', '470'].every(x => s.seen.includes('z:' + x)),
      done: {
        de: '47, 407 und 470 haben dieselben Knotengruppen, aber an **anderen Stellen**. Die Null ist eine Lücke. Das geht nur, weil die Höhen auf allen Schnüren gleich sind: Man vergleicht mit der Nachbarschnur.\n\nGenau diese Idee, der **Stellenwert**, steckt auch in unseren Zahlen.',
        zh: '47、407 和 470 的结组相同，但**位置不同**。零就是空缺。这之所以可行，是因为所有绳上的高度一致，可以与旁边的绳对照。\n\n我们的数字用的正是这个想法：**位值**。',
        en: '47, 407 and 470 have the same groups of knots but in **different places**. Zero is a gap. This only works because the heights are the same on all cords: you compare with the neighbouring cord.\n\nExactly this idea, **place value**, is in our numbers too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', f: 0, hide: true, locked: ['f'] },
      text: {
        de: 'Manche Quipus haben zusätzlich eine **Summenschnur**. Darauf steht, was alle Schnüre der Gruppe zusammen ergeben. Wozu ist das gut?',
        zh: '有些奇普还多一根**总数绳**，上面是这一组所有绳子的总和。它有什么用？',
        en: 'Some quipus also have a **top cord**. It shows what all cords of the group make together. What is this good for?'
      },
      options: [
        { de: 'als Schmuck', zh: '作装饰', en: 'as decoration' },
        { de: 'Man kann prüfen, ob sich jemand verzählt hat.', zh: '可以检查有没有人算错。', en: 'You can check whether someone has miscounted.' },
        { de: 'damit die Schnüre nicht abfallen', zh: '防止绳子掉下来', en: 'so that the cords do not fall off' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'summe', f: 0, reset: true },
      text: {
        de: 'Prüfe die Summe mit der **richtigen** und mit der **falsch geknüpften** dritten Schnur.',
        zh: '分别用**正确的**和**打错的**第三根绳核对总数。',
        en: 'Check the sum with the **correct** and with the **wrongly knotted** third cord.'
      },
      goal: s => s.seen.includes('f:0') && s.seen.includes('f:1'),
      done: {
        de: '120 + 35 + 204 = 359, das passt. Mit 214 kommen 369 heraus. Ein einziger Knoten zu viel fällt also auf.\n\nGerade solche Summen überzeugten Locke, dass die Knoten wirklich Zahlen sind: Zufällig wäre das kaum möglich.',
        zh: '120 + 35 + 204 = 359，相符。若是 214，就得 369。多打一个结就会露馅。\n\n正是这样的总和使洛克确信，绳结真的是数字：靠碰巧几乎不可能。',
        en: '120 + 35 + 204 = 359, that fits. With 214 it makes 369. So a single knot too many is noticed.\n\nIt was sums like these that convinced Locke that the knots really are numbers: by chance this would hardly be possible.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lesen', a: 3, b: 5, c: 9 },
      text: {
        de: 'Viele Rätsel sind offen. Was wurde gezählt: Menschen, Mais, Lamas? Oft weiß man es nicht. Manche Quipus passen gar nicht zum Zahlensystem. Vielleicht erzählen sie Namen oder Geschichten. Daran forschen Mathematiker und Archäologen heute mit großen Datenbanken.\n\n**Zum Ausprobieren:** Knüpfe deinen Geburtstag in drei Schnüre: Tag, Monat, Jahr. Lass jemand anderen lesen. Lasst bei einer Null genug Platz.',
        zh: '还有许多谜团。数的是什么：人、玉米还是羊驼？往往不清楚。有些奇普根本不符合数字规则，也许记的是名字或故事。数学家和考古学家如今用大型数据库进行研究。\n\n**动手试试：** 用三根绳打出你的生日：日、月、年，让别人来读。遇到零要留够空位。',
        en: 'Many riddles are open. What was counted: people, maize, llamas? Often nobody knows. Some quipus do not fit the number system at all. Perhaps they tell names or stories. Mathematicians and archaeologists are researching this today with large databases.\n\n**Try it out:** knot your birthday into three cords: day, month, year. Let someone else read it. Leave enough room for a zero.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Schnur hat oben 5 Knoten, in der Mitte nichts, unten einen langen Knoten mit 2 Windungen. Welche Zahl?',
            zh: '一根绳上面 5 个结，中间没有，下面一个绕 2 圈的长结。是哪个数？',
            en: 'A cord has 5 knots at the top, nothing in the middle, a long knot with 2 turns at the bottom. Which number?'
          },
          options: [{ de: '52', zh: '52', en: '52' }, { de: '502', zh: '502', en: '502' }, { de: '520', zh: '520', en: '520' }],
          answer: 1,
          explain: { de: '5 Hunderter, 0 Zehner, 2 Einer.', zh: '5 个百，0 个十，2 个一。', en: '5 hundreds, 0 tens, 2 ones.' }
        },
        {
          q: { de: 'Wie viele Knotengruppen hat die Zahl 300?', zh: '300 有几组结？', en: 'How many groups of knots does the number 300 have?' },
          options: [{ de: 'eine', zh: '一组', en: 'one' }, { de: 'drei', zh: '三组', en: 'three' }, { de: 'zwei', zh: '两组', en: 'two' }],
          answer: 0,
          explain: { de: 'Nur eine Gruppe aus drei Knoten bei den Hundertern.', zh: '只有百位上的一组，共三个结。', en: 'Only one group of three knots at the hundreds.' }
        },
        {
          q: {
            de: 'Drei Schnüre: 40, 105 und 60. Was steht auf der Summenschnur?',
            zh: '三根绳：40、105 和 60。总数绳上是多少？',
            en: 'Three cords: 40, 105 and 60. What is on the top cord?'
          },
          options: [{ de: '1015', zh: '1015', en: '1015' }, { de: '195', zh: '195', en: '195' }, { de: '205', zh: '205', en: '205' }],
          answer: 2,
          explain: { de: '40 + 105 + 60.', zh: '40 + 105 + 60。', en: '40 + 105 + 60.' }
        },
        {
          q: {
            de: 'Warum sind römische Zahlen wie XXIII anders gebaut als Quipu-Zahlen?',
            zh: '罗马数字（如 XXIII）与奇普数字的构造有什么不同？',
            en: 'How are Roman numerals such as XXIII built differently from quipu numbers?'
          },
          options: [
            { de: 'Sie sind immer kürzer.', zh: '它们总是更短。', en: 'They are always shorter.' },
            { de: 'Ein X bedeutet immer 10, egal wo es steht.', zh: 'X 在哪里都表示 10。', en: 'An X always means 10, wherever it stands.' },
            { de: 'Sie zählen in Fünfzigerschritten.', zh: '它们逢五十进一。', en: 'They count in steps of fifty.' }
          ],
          answer: 1,
          explain: { de: 'Beim Quipu hängt der Wert eines Knotens von der Höhe ab.', zh: '奇普上，结的值取决于高度。', en: 'On the quipu the value of a knot depends on its height.' }
        }
      ]
    }
  ]
});
