/* MK-B25 · Wissen: Stäbe statt Bonbons zählen */
Lab.deep({
  id: 'MK-B25',
  lead: {
    de: 'Gleiche Dinge zu verteilen klingt leicht, doch beim Aufzählen verliert man schnell den Überblick. Zwei Trennstäbe machen daraus eine Frage, die man in einer Zeile beantwortet.',
    zh: '分一样的东西听起来简单，可一一列举很快就会乱。两块隔板把它变成一个一行就能回答的问题。',
    en: 'Sharing equal things sounds easy, but when listing the ways you quickly lose track. Two dividers turn it into a question that is answered in one line.'
  },
  seen: {
    de: '<table><tr><th>gleiche Bonbons</th><th>drei Kinder, leer erlaubt</th><th>drei Kinder, jedes mindestens 1</th></tr><tr><td>2</td><td>6</td><td>0</td></tr><tr><td>3</td><td>10</td><td>1</td></tr><tr><td>4</td><td>15</td><td>3</td></tr><tr><td>5</td><td>21</td><td>6</td></tr><tr><td>6</td><td>28</td><td>10</td></tr></table>',
    zh: '<table><tr><th>一样的糖果</th><th>三个孩子，可以没有</th><th>三个孩子，每人至少 1 颗</th></tr><tr><td>2</td><td>6</td><td>0</td></tr><tr><td>3</td><td>10</td><td>1</td></tr><tr><td>4</td><td>15</td><td>3</td></tr><tr><td>5</td><td>21</td><td>6</td></tr><tr><td>6</td><td>28</td><td>10</td></tr></table>',
    en: '<table><tr><th>equal sweets</th><th>three children, nothing allowed</th><th>three children, each at least 1</th></tr><tr><td>2</td><td>6</td><td>0</td></tr><tr><td>3</td><td>10</td><td>1</td></tr><tr><td>4</td><td>15</td><td>3</td></tr><tr><td>5</td><td>21</td><td>6</td></tr><tr><td>6</td><td>28</td><td>10</td></tr></table>'
  },
  why: {
    de: '**Warum kommt es nur auf die Anzahlen an?** Die Bonbons sind gleich. Ob Ada das linke oder das rechte bekommt, macht keinen Unterschied. Eine Verteilung ist also dasselbe wie drei Zahlen x, y und z mit x + y + z = 5. Die Kinder sind dagegen verschieden: 2, 2, 1 ist nicht dasselbe wie 1, 2, 2.\n\n**Warum genügen zwei Stäbe für drei Kinder?** Zwei Schnitte zerlegen eine Reihe in drei Stücke. Das erste Stück gehört Ada, das mittlere Ben, das letzte Cem. Die Reihenfolge der Kinder legt man vorher fest. Stehen beide Stäbe direkt nebeneinander, ist das mittlere Stück leer und Ben geht leer aus.\n\n**Warum passt alles genau zusammen?** Aus jeder Verteilung entsteht genau ein Bild aus fünf Bonbons und zwei Stäben. Aus jedem solchen Bild liest man genau eine Verteilung ab. Keine bleibt übrig, keine kommt doppelt vor. Es gibt also gleich viele Verteilungen wie Bilder.\n\n**Wie zählt man die Bilder?** Ein Bild hat 5 + 2 = 7 Plätze. Sobald man weiß, auf welchen beiden die Stäbe stehen, ist es fertig. Für den ersten Stab gibt es 7 Plätze, für den zweiten noch 6. Weil beide Stäbe gleich aussehen, wurde jedes Bild zweimal gezählt: 7 · 6 : 2 = 21.\n\n**Was ändert sich, wenn jeder mindestens eines bekommt?** Zwei Stäbe dürfen nicht nebeneinander und nicht am Rand stehen. Sie gehören also in verschiedene **Lücken** zwischen den Bonbons. Sechs Bonbons haben fünf Lücken: 5 · 4 : 2 = 10.\n\n**Warum hängen beide Fälle zusammen?** Gib jedem Kind vorab ein Bonbon. Dann bleiben 6 − 3 = 3 übrig, ohne jede Bedingung. Das sind 5 · 4 : 2 = 10 Verteilungen, wie in der Tabelle in der Zeile mit 3 Bonbons. Mindestmengen lassen sich immer so wegschaffen.\n\n**Musterlösung: Blumenstrauß.** „Ein Strauß besteht aus 12 Blumen: Rosen, Tulpen und Nelken. Blumen derselben Sorte sind gleich, und es zählt nur, wie viele von jeder Sorte dabei sind. Es sollen mindestens 3 Rosen, 2 Tulpen und 1 Nelke sein. Wie viele Sträuße gibt es? Wir legen die Pflichtblumen zuerst hinein, das sind 3 + 2 + 1 = 6. Die restlichen 6 Blumen verteilen wir frei auf drei Sorten. Dafür gibt es 6 + 2 = 8 Plätze und zwei Stäbe: 8 · 7 : 2 = **28** Sträuße. Umgekehrt enthält jeder erlaubte Strauß die Pflichtblumen, also fehlt keiner.“',
    zh: '**为什么只看数量？** 糖果都一样，Ada 拿左边还是右边那颗没有区别。所以一种分法就是满足 x + y + z = 5 的三个数 x、y、z。而孩子是不同的：2、2、1 与 1、2、2 不一样。\n\n**为什么三个孩子只要两块隔板？** 切两刀把一行分成三段。第一段给 Ada，中间给 Ben，最后给 Cem，孩子的次序事先定好。如果两块隔板紧挨着，中间一段是空的，Ben 就没有糖。\n\n**为什么一切恰好对应？** 每种分法恰好得到一张由五颗糖果和两块隔板组成的图。从每张这样的图恰好读出一种分法。没有遗漏，也没有重复。所以分法和图一样多。\n\n**怎样数这些图？** 一张图有 5 + 2 = 7 个位置。只要知道隔板在哪两个位置，图就定了。第一块有 7 个位置可选，第二块还有 6 个。两块隔板看起来一样，所以每张图数了两次：7 × 6 ÷ 2 = 21。\n\n**如果每人至少一颗，会有什么变化？** 两块隔板不能紧挨，也不能在两端。所以它们要放在糖果之间的不同**空隙**里。六颗糖果有五个空隙：5 × 4 ÷ 2 = 10。\n\n**两种情形有什么联系？** 先给每个孩子一颗，剩下 6 − 3 = 3 颗，再没有任何条件。这是 5 × 4 ÷ 2 = 10 种分法，与表中 3 颗糖果那一行相同。最低数量的要求总能这样去掉。\n\n**标准解答：花束。** “一束花有 12 枝，由玫瑰、郁金香和康乃馨组成。同种的花都一样，只看每种有几枝。要求至少 3 枝玫瑰、2 枝郁金香、1 枝康乃馨。有几种花束？先放进必需的花，共 3 + 2 + 1 = 6 枝。剩下 6 枝自由分给三个种类，有 6 + 2 = 8 个位置和两块隔板：8 × 7 ÷ 2 = **28** 种。反过来，每束合格的花都含有这些必需的花，所以没有遗漏。”',
    en: '**Why do only the amounts count?** The sweets are equal. Whether Ada gets the left or the right one makes no difference. So a distribution is the same as three numbers x, y and z with x + y + z = 5. The children, however, are different: 2, 2, 1 is not the same as 1, 2, 2.\n\n**Why are two dividers enough for three children?** Two cuts divide a row into three pieces. The first piece belongs to Ada, the middle one to Ben, the last to Cem. The order of the children is fixed beforehand. If both dividers stand directly next to each other, the middle piece is empty and Ben gets nothing.\n\n**Why does everything fit exactly?** Every distribution gives exactly one picture of five sweets and two dividers. From every such picture you read exactly one distribution. None is left over, none occurs twice. So there are as many distributions as pictures.\n\n**How are the pictures counted?** A picture has 5 + 2 = 7 places. As soon as you know on which two the dividers stand, it is complete. There are 7 places for the first divider and then 6 for the second. Because both dividers look the same, every picture was counted twice: 7 · 6 : 2 = 21.\n\n**What changes if everybody gets at least one?** Two dividers must not stand next to each other and not at the edge. So they belong in different **gaps** between the sweets. Six sweets have five gaps: 5 · 4 : 2 = 10.\n\n**How are the two cases connected?** Give every child one sweet in advance. Then 6 − 3 = 3 are left, without any condition. That makes 5 · 4 : 2 = 10 distributions, as in the table in the row with 3 sweets. Minimum amounts can always be removed in this way.\n\n**Model solution: a bunch of flowers.** “A bunch consists of 12 flowers: roses, tulips and carnations. Flowers of the same kind are equal, and the only thing that counts is how many of each kind there are. There are to be at least 3 roses, 2 tulips and 1 carnation. How many bunches are there? We first put in the compulsory flowers, that is 3 + 2 + 1 = 6. The remaining 6 flowers are shared freely among three kinds. For this there are 6 + 2 = 8 places and two dividers: 8 · 7 : 2 = **28** bunches. Conversely every permitted bunch contains the compulsory flowers, so none is missing.”'
  },
  formula: {
    intro: {
      de: 'n gleiche Dinge auf drei Personen verteilt, auch leer ausgehen ist erlaubt:',
      zh: '把 n 个一样的东西分给三个人，允许有人没有：',
      en: 'n equal things shared among three people, getting nothing is allowed:'
    },
    eq: { de: 'V = (n + 2) · (n + 1) : 2', zh: 'V = (n + 2) × (n + 1) ÷ 2', en: 'V = (n + 2) · (n + 1) : 2' },
    read: { de: 'Aus n + 2 Plätzen wählt man zwei für die Stäbe.', zh: '从 n + 2 个位置中选两个放隔板。', en: 'From n + 2 places two are chosen for the dividers.' },
    symbols: [
      ['V', { de: 'Zahl der Verteilungen', zh: '分法数', en: 'number of distributions' }],
      ['n', { de: 'Zahl der gleichen Dinge', zh: '一样的东西的个数', en: 'number of equal things' }]
    ],
    example: { de: 'n = 5: 7 · 6 : 2 = 21.', zh: 'n = 5：7 × 6 ÷ 2 = 21。', en: 'n = 5: 7 · 6 : 2 = 21.' },
    deeper: {
      de: 'Bei vier Personen braucht man drei Stäbe. Dann wählt man drei aus n + 3 Plätzen: (n + 3) · (n + 2) · (n + 1) : 6. Für fünf Bonbons sind das 8 · 7 · 6 : 6 = 56. Diese Zahlen stehen alle im pascalschen Dreieck.',
      zh: '四个人需要三块隔板，要从 n + 3 个位置中选三个：(n + 3) × (n + 2) × (n + 1) ÷ 6。五颗糖果时是 8 × 7 × 6 ÷ 6 = 56。这些数都在帕斯卡三角形里。',
      en: 'With four people you need three dividers. Then you choose three out of n + 3 places: (n + 3) · (n + 2) · (n + 1) : 6. For five sweets that is 8 · 7 · 6 : 6 = 56. All these numbers stand in Pascal’s triangle.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Jedes Bonbon hat 3 Möglichkeiten, also 3 · 3 · 3 · 3 · 3 = 243.“',
        zh: '“每颗糖有 3 种去处，所以 3 × 3 × 3 × 3 × 3 = 243。”',
        en: '“Every sweet has 3 possibilities, so 3 · 3 · 3 · 3 · 3 = 243.”'
      },
      fix: {
        de: 'Das gilt für fünf **verschiedene** Bonbons. Bei gleichen zählt man damit dieselbe Verteilung oft mehrfach.',
        zh: '那是五颗**不同**的糖果。对一样的糖果，这样会把同一种分法数很多次。',
        en: 'That holds for five **different** sweets. With equal ones the same distribution is often counted several times.'
      }
    },
    {
      claim: { de: '„Drei Kinder, also drei Stäbe.“', zh: '“三个孩子，所以三块隔板。”', en: '“Three children, so three dividers.”' },
      fix: { de: 'Zwei Schnitte ergeben drei Stücke. Es ist immer einer weniger.', zh: '切两刀得到三段，总是少一。', en: 'Two cuts give three pieces. It is always one fewer.' }
    },
    {
      claim: {
        de: '„Auch bei mindestens einem Bonbon wähle ich aus allen Plätzen.“',
        zh: '“每人至少一颗时，我也从所有位置里选。”',
        en: '“With at least one sweet each I also choose from all places.”'
      },
      fix: {
        de: 'Dann könnten die Stäbe nebeneinander stehen. Hier zählen nur die Lücken.',
        zh: '那样隔板可能紧挨着。这时只能选空隙。',
        en: 'Then the dividers could stand next to each other. Here only the gaps count.'
      }
    }
  ],
  life: {
    de: '**Münzen sortieren:** Wer wissen will, wie viele Kombinationen aus zehn Münzen dreier Sorten möglich sind, zählt genauso: 12 · 11 : 2 = 66.\n\n**Farben mischen:** Ein Mischautomat gibt zehn Tropfen aus drei Grundfarben ab. Auch hier gibt es 66 Mischungen, wenn es nur auf die Tropfenzahlen ankommt.\n\n**Zum Ausprobieren:** Lege sieben gleiche Knöpfe in eine Reihe und zwei Streichhölzer dazwischen. Notiere zu jeder Stellung die drei Zahlen.\n\n**Aufgabe zum Weiterdenken:** Zehn gleiche Bonbons, drei Kinder, und **keines** soll mehr als fünf bekommen. Wie viele Verteilungen gibt es? Tipp: Zähle zuerst die verbotenen. Kann es sein, dass zwei Kinder zugleich mehr als fünf haben?',
    zh: '**分拣硬币：** 想知道三种硬币共十枚有几种组合，数法一样：12 × 11 ÷ 2 = 66。\n\n**调颜色：** 调色机用三种基本色滴出十滴。如果只看滴数，也有 66 种混合。\n\n**动手试试：** 把七颗一样的扣子排成一行，中间放两根火柴。对每种摆法记下三个数。\n\n**思考题：** 十颗一样的糖果，三个孩子，**谁都不**超过五颗。有几种分法？提示：先数不允许的。两个孩子可能同时超过五颗吗？',
    en: '**Sorting coins:** whoever wants to know how many combinations of ten coins of three kinds are possible counts in the same way: 12 · 11 : 2 = 66.\n\n**Mixing colours:** a mixing machine gives out ten drops of three basic colours. Here too there are 66 mixtures if only the numbers of drops count.\n\n**Try it out:** lay seven equal buttons in a row and two matches in between. Note the three numbers for every position.\n\n**A problem to think about:** ten equal sweets, three children, and **none** is to get more than five. How many distributions are there? Hint: first count the forbidden ones. Can two children have more than five at the same time?'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Lösungen hat x + y + z = 7, wenn x, y, z natürliche Zahlen **ab 0** sind?',
        zh: 'x + y + z = 7，其中 x、y、z 是**从 0 起**的自然数。有几组解？',
        en: 'How many solutions does x + y + z = 7 have if x, y, z are natural numbers **from 0 on**?'
      },
      options: [{ de: '21', zh: '21', en: '21' }, { de: '36', zh: '36', en: '36' }, { de: '15', zh: '15', en: '15' }],
      answer: 1,
      explain: { de: '9 · 8 : 2 = 36.', zh: '9 × 8 ÷ 2 = 36。', en: '9 · 8 : 2 = 36.' }
    },
    {
      q: { de: 'Und wie viele, wenn alle drei **mindestens 1** sein müssen?', zh: '如果三个都**至少是 1**，有几组？', en: 'And how many if all three have to be **at least 1**?' },
      options: [{ de: '15', zh: '15', en: '15' }, { de: '28', zh: '28', en: '28' }, { de: '21', zh: '21', en: '21' }],
      answer: 0,
      explain: { de: 'Sechs Lücken, zwei Stäbe: 6 · 5 : 2 = 15.', zh: '六个空隙，两块隔板：6 × 5 ÷ 2 = 15。', en: 'Six gaps, two dividers: 6 · 5 : 2 = 15.' }
    },
    {
      q: {
        de: 'Die Stäbe stehen auf den Plätzen 1 und 2 von sieben. Wer bekommt Bonbons?',
        zh: '隔板在七个位置中的第 1 和第 2 个。谁得到糖果？',
        en: 'The dividers stand on places 1 and 2 of seven. Who gets sweets?'
      },
      options: [{ de: 'nur Ada', zh: '只有 Ada', en: 'only Ada' }, { de: 'Ada und Ben', zh: 'Ada 和 Ben', en: 'Ada and Ben' }, { de: 'nur Cem', zh: '只有 Cem', en: 'only Cem' }],
      answer: 2,
      explain: { de: 'Links vom ersten und zwischen den Stäben liegt nichts.', zh: '第一块左边和两块之间都没有糖果。', en: 'There is nothing left of the first and between the dividers.' }
    }
  ],
  ledger: [
    { v: 21, calc: () => 7 * 6 / 2, note: '' },
    { v: 10, calc: () => 5 * 4 / 2, note: '' },
    { v: 28, calc: () => 8 * 7 / 2, note: '' },
    { v: 243, calc: () => 3 ** 5, note: '' },
    { v: 56, calc: () => 8 * 7 * 6 / 6, note: '' },
    { v: 66, calc: () => 12 * 11 / 2, note: '' },
    { v: 36, calc: () => 9 * 8 / 2, note: '' },
    { v: 15, calc: () => 6 * 5 / 2, note: '' },
    { v: 6, calc: () => 3 + 2 + 1, note: '' }
  ]
});
