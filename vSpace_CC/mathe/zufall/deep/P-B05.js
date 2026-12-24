/* P-B05 · Wissen: Zählprinzip am Zahlenschloss / 计数原理与密码锁 / The counting principle */
Lab.deep({
  id: 'P-B05',
  lead: {
    de: 'Wie viele Einstellungen hat ein Zahlenschloss? Du musst sie nicht einzeln aufschreiben: Nach dem [[zaehlprinzip|Zählprinzip]] **multiplizierst** du, wie viele Möglichkeiten jeder Ring hat.',
    zh: '一把密码锁有多少种位置？不用一个一个写下来：根据[[zaehlprinzip]]，把每个转轮的可能数**相乘**就行了。',
    en: 'How many settings does a combination lock have? You do not have to write them all down: by the [[zaehlprinzip|counting principle]] you **multiply** the numbers of possibilities of the rings.'
  },
  seen: {
    de: `An einem kleinen Schloss sieht man die Regel am besten. Am Anfang hatte das Schloss 2 Ringe mit je 4 Zeichen. Das Diagramm zeigte ein [[baumdiagramm]]: oben 4 Äste für den ersten Ring, an jedem davon wieder 4 Äste für den zweiten. Darunter stand 4 · 4 = 16.

Dann hast du 3 Ringe mit den Ziffern 0 bis 9 eingestellt: 1000 Kombinationen, von 000 bis 999. Bei der Vorhersage kam ein vierter Ring dazu. Danach hast du zwei Schlösser verglichen: 4 Ringe mit je 6 Symbolen und 3 Ringe mit je 10 Ziffern.

Die Anzeige im Labor nennt auch die Zeit, um alle Kombinationen auszuprobieren (2 s je Versuch):

<table><tr><th>Ringe</th><th>Zeichen je Ring</th><th>Kombinationen</th><th>Zeit für alle</th></tr><tr><td>2</td><td>4</td><td>16</td><td>32 s</td></tr><tr><td>3</td><td>10</td><td>1000</td><td>33 min</td></tr><tr><td>4</td><td>6</td><td>1296</td><td>43 min</td></tr><tr><td>4</td><td>10</td><td>10 000</td><td>5,6 h</td></tr></table>

Das ist die Zeit für **alle** Versuche. Mit Glück geht das Schloss schon viel früher auf, mit Pech erst beim letzten Versuch. An der Tabelle siehst du auch: Mehr Kombinationen bedeuten beim Durchprobieren mehr Zeit, das Schloss ist also sicherer.`,
    zh: `小锁最容易看出规律。一开始，锁有 2 个转轮，每个有 4 个字符。图里画的是一个[[baumdiagramm]]：上面 4 个分支表示第一个转轮，每个分支下面又有 4 个分支表示第二个转轮。下方写着 4 · 4 = 16。

接着你设置了一把锁：3 个转轮，数字 0 到 9，共 1000 种组合，从 000 到 999。在预测题里又加了第四个转轮。然后你比较了两把锁：4 个各有 6 个符号的转轮，和 3 个各有 10 个数字的转轮。

实验室的读数还给出了把所有组合都试一遍需要的时间（每次 2 s）：

<table><tr><th>转轮</th><th>每轮字符数</th><th>组合数</th><th>全部试完</th></tr><tr><td>2</td><td>4</td><td>16</td><td>32 s</td></tr><tr><td>3</td><td>10</td><td>1000</td><td>33 min</td></tr><tr><td>4</td><td>6</td><td>1296</td><td>43 min</td></tr><tr><td>4</td><td>10</td><td>10 000</td><td>5.6 h</td></tr></table>

这是把**全部**组合试完的时间。运气好的话，锁早就打开了；运气不好的话，要试到最后一次。从表里还能看出：组合越多，挨个试花的时间就越长，锁也就越安全。`,
    en: `A small lock shows the rule best. At the start the lock had 2 rings with 4 symbols each. The diagram showed a [[baumdiagramm]]: 4 branches at the top for the first ring, and on each of them again 4 branches for the second. Below it stood 4 · 4 = 16.

Then you set up 3 rings with the digits 0 to 9: 1000 combinations, from 000 to 999. In the prediction a fourth ring was added. After that you compared two locks: 4 rings with 6 symbols each and 3 rings with 10 digits each.

The readout in the lab also gives the time needed to try all combinations (2 s per try):

<table><tr><th>Rings</th><th>Symbols per ring</th><th>Combinations</th><th>Time for all</th></tr><tr><td>2</td><td>4</td><td>16</td><td>32 s</td></tr><tr><td>3</td><td>10</td><td>1000</td><td>33 min</td></tr><tr><td>4</td><td>6</td><td>1296</td><td>43 min</td></tr><tr><td>4</td><td>10</td><td>10,000</td><td>5.6 h</td></tr></table>

This is the time for **all** tries. With luck the lock opens much earlier, with bad luck only at the last try. The table also shows: more combinations mean more time for trying them out, so the lock is safer.`
  },
  why: {
    de: `Warum wird multipliziert? Nimm 2 Ringe mit den Zeichen 0 bis 3. Schreibe alle Einstellungen in eine Tabelle: Für jede Stellung des ersten Rings gibt es eine Zeile, für jede Stellung des zweiten eine Spalte.

<table><tr><td>00</td><td>01</td><td>02</td><td>03</td></tr><tr><td>10</td><td>11</td><td>12</td><td>13</td></tr><tr><td>20</td><td>21</td><td>22</td><td>23</td></tr><tr><td>30</td><td>31</td><td>32</td><td>33</td></tr></table>

Das sind 4 Zeilen mit je 4 Einträgen, also 4 · 4 = 16. Keine Einstellung fehlt und keine kommt doppelt vor.

Ein dritter Ring macht daraus nicht nur ein paar mehr: Jede der 16 Einstellungen lässt sich mit 4 neuen Zeichen fortsetzen. Es entstehen 16 · 4 = 64. Im Baumdiagramm heißt das: An jedem Astende wachsen wieder gleich viele Äste. Das Labor zeichnet nur die ersten zwei Stufen, denn der ganze Baum würde schnell riesig.

Genauso ist es bei den Ziffern: Von 3 auf 4 Ringe wird jede der 1000 Kombinationen mit 10 Ziffern fortgesetzt. Es sind dann **zehnmal so viele**.

Wichtig ist: Egal, wie der erste Ring steht, für den zweiten bleiben immer gleich viele Möglichkeiten. Nur dann sind alle Zeilen der Tabelle gleich lang, und du darfst malnehmen. Beim Schloss ist das so, denn ein Ring schränkt die anderen nicht ein.`,
    zh: `为什么要相乘？拿 2 个转轮、字符 0 到 3 来看。把所有位置写成一张表：第一个转轮的每个位置占一行，第二个转轮的每个位置占一列。

<table><tr><td>00</td><td>01</td><td>02</td><td>03</td></tr><tr><td>10</td><td>11</td><td>12</td><td>13</td></tr><tr><td>20</td><td>21</td><td>22</td><td>23</td></tr><tr><td>30</td><td>31</td><td>32</td><td>33</td></tr></table>

一共 4 行，每行 4 个，也就是 4 · 4 = 16。没有漏掉任何一种，也没有重复的。

加上第三个转轮，并不只是多出几种：这 16 种里的每一种，后面都可以接 4 个新字符，于是得到 16 · 4 = 64。在树状图里就是：每个分支的末端又长出同样多的分支。实验室只画了前两层，因为整棵树很快就会大得画不下。

数字锁也一样：从 3 个转轮到 4 个，1000 种组合中的每一种都可以接上 10 个数字中的任何一个，所以变成原来的**十倍**。

重要的是：不管第一个转轮停在哪里，第二个转轮的可能数总是一样多。只有这样，表里每一行才一样长，才能相乘。密码锁正是如此，因为一个转轮不会限制别的转轮。`,
    en: `Why do you multiply? Take 2 rings with the symbols 0 to 3. Write all settings in a table: one row for each position of the first ring, one column for each position of the second.

<table><tr><td>00</td><td>01</td><td>02</td><td>03</td></tr><tr><td>10</td><td>11</td><td>12</td><td>13</td></tr><tr><td>20</td><td>21</td><td>22</td><td>23</td></tr><tr><td>30</td><td>31</td><td>32</td><td>33</td></tr></table>

That is 4 rows with 4 entries each, so 4 · 4 = 16. No setting is missing and none appears twice.

A third ring does not just add a few more: each of the 16 settings can be continued with 4 new symbols. This gives 16 · 4 = 64. In the tree diagram this means: at the end of every branch the same number of branches grows again. The lab draws only the first two levels, because the whole tree would soon become huge.

It is the same with the digits: going from 3 to 4 rings, each of the 1000 combinations is continued with 10 digits. There are then **ten times as many**.

It is important that, whatever the first ring shows, there are always equally many possibilities for the second. Only then are all rows of the table equally long, and you may multiply. This holds for the lock, because one ring does not restrict the others.`
  },
  formula: {
    intro: {
      de: 'Haben alle n Ringe gleich viele Zeichen, kommt derselbe Faktor n-mal vor. Dafür schreibt man eine Potenz.',
      zh: '如果 n 个转轮的字符数都相同，同一个因数就出现 n 次，可以写成乘方（幂）。',
      en: 'If all n rings have the same number of symbols, the same factor appears n times. This is written as a power.'
    },
    eq: 'N = k · k · … · k = kⁿ',
    read: {
      de: 'N ist gleich k hoch n: k wird n-mal mit sich selbst malgenommen.',
      zh: 'N 等于 k 的 n 次方：n 个 k 相乘。',
      en: 'N equals k to the power of n: n factors k are multiplied together.'
    },
    symbols: [
      ['N', { de: 'Anzahl der Kombinationen', zh: '组合的总数', en: 'number of combinations' }],
      ['k', { de: 'Zeichen pro Ring', zh: '每个转轮的字符数', en: 'symbols per ring' }],
      ['n', { de: 'Anzahl der Ringe', zh: '转轮个数', en: 'number of rings' }]
    ],
    example: {
      de: `3 Ringe mit 10 Ziffern: N = 10³ = 10 · 10 · 10 = 1000.

4 Ringe mit 6 Symbolen: N = 6⁴ = 6 · 6 · 6 · 6 = 1296. Das sind 1296 − 1000 = 296 Kombinationen mehr, obwohl jeder Ring weniger Zeichen hat.`,
      zh: `3 个转轮、10 个数字：N = 10³ = 10 · 10 · 10 = 1000。

4 个转轮、6 个符号：N = 6⁴ = 6 · 6 · 6 · 6 = 1296。虽然每个转轮的字符更少，组合却多了 1296 − 1000 = 296 种。`,
      en: `3 rings with 10 digits: N = 10³ = 10 · 10 · 10 = 1000.

4 rings with 6 symbols: N = 6⁴ = 6 · 6 · 6 · 6 = 1296. That is 1296 − 1000 = 296 more combinations, although each ring has fewer symbols.`
    },
    deeper: {
      de: 'Die Schritte dürfen auch verschieden viele Möglichkeiten haben. Dann multiplizierst du die verschiedenen Zahlen, zum Beispiel 3 Hosen und 4 T-Shirts: 3 · 4 = 12. Darf eine Ziffer nicht zweimal vorkommen, bleiben bei 3 Stellen nur 10 · 9 · 8 = 720 Möglichkeiten, weil nach jeder Wahl eine Ziffer weniger übrig ist.',
      zh: '各步的可能数也可以不一样，这时就把这些不同的数相乘，例如 3 条裤子和 4 件 T 恤：3 · 4 = 12。如果数字不允许重复，3 位数就只有 10 · 9 · 8 = 720 种可能，因为每选一次，剩下的数字就少一个。',
      en: 'The steps may also have different numbers of possibilities. Then you multiply the different numbers, for example 3 pairs of trousers and 4 T-shirts: 3 · 4 = 12. If no digit may appear twice, 3 places give only 10 · 9 · 8 = 720 possibilities, because after each choice one digit fewer is left.'
    }
  },
  mistakes: [
    {
      claim: { de: '„2 Ringe mit je 4 Zeichen ergeben 4 + 4 = 8 Möglichkeiten.“', zh: '“2 个各有 4 个字符的转轮共有 4 + 4 = 8 种可能。”', en: '"2 rings with 4 symbols each give 4 + 4 = 8 possibilities."' },
      fix: {
        de: '8 ist nur die Zahl der Zeichen auf beiden Ringen. Eine Einstellung ist aber ein Paar: Zu jedem der 4 Zeichen vorn passen 4 Zeichen hinten, also 16.',
        zh: '8 只是两个转轮上字符的总个数。而一种位置是一对字符：前面 4 个字符中的每一个，后面都可以配 4 个字符，所以是 16。',
        en: '8 is only the number of symbols on both rings. But a setting is a pair: each of the 4 symbols in front goes with 4 symbols behind, so 16.'
      }
    },
    {
      claim: { de: '„Ein vierter Ring mit Ziffern bringt 10 Kombinationen mehr.“', zh: '“加第四个数字转轮，只多 10 种组合。”', en: '"A fourth ring with digits adds 10 combinations."' },
      fix: {
        de: 'Jede der 1000 alten Kombinationen wird 10-mal fortgesetzt. Es sind 10 000, also 9000 mehr.',
        zh: '原来的 1000 种组合，每一种都能接上 10 个数字。一共 10 000 种，多了 9000 种。',
        en: 'Each of the 1000 old combinations is continued in 10 ways. There are 10,000, so 9000 more.'
      }
    },
    {
      claim: { de: '„10³ ist 10 · 3 = 30.“', zh: '“10³ 就是 10 · 3 = 30。”', en: '"10³ is 10 · 3 = 30."' },
      fix: {
        de: 'Die Hochzahl sagt, wie oft die 10 als Faktor vorkommt: 10 · 10 · 10 = 1000.',
        zh: '指数表示有几个 10 相乘：10 · 10 · 10 = 1000。',
        en: 'The exponent says how many times 10 appears as a factor: 10 · 10 · 10 = 1000.'
      }
    },
    {
      claim: { de: '„Von 000 bis 999 sind es 999 Kombinationen.“', zh: '“从 000 到 999 共有 999 种组合。”', en: '"From 000 to 999 there are 999 combinations."' },
      fix: {
        de: 'Die 000 zählt auch mit. Von 1 bis 999 sind es 999, mit der 000 zusammen 1000.',
        zh: '000 也要算上。从 1 到 999 是 999 个，加上 000 一共 1000 个。',
        en: '000 counts too. From 1 to 999 there are 999, and together with 000 that makes 1000.'
      }
    }
  ],
  life: {
    de: `Das Zählprinzip steckt hinter vielen Codes. Eine PIN aus vier Ziffern hat 10 000 Möglichkeiten. Ohne Schutz könnte man sie alle durchprobieren. Deshalb wird eine Bankkarte schon nach wenigen falschen Versuchen gesperrt. Bei einem Passwort vervielfacht jedes zusätzliche beliebig wählbare Zeichen die Zahl der Möglichkeiten.

Auch beim Essen kannst du so zählen: Bei 2 Vorspeisen, 3 Hauptgerichten und 2 Nachspeisen gibt es 2 · 3 · 2 = 12 verschiedene Menüs, wenn man je eines wählt.

In der nächsten Lektion „Händeschütteln: wie viele Paare?“ zählst du Paare. Dabei musst du aufpassen, kein Paar doppelt zu zählen.`,
    zh: `很多密码背后都是计数原理。四位数字的 PIN 码有 10 000 种可能。如果没有保护，是可以全部试一遍的，所以银行卡输错几次就会被锁住。设置密码时，每多一个可以任意选择的字符，可能的密码数就成倍增加。

点菜也可以这样数：有 2 种前菜、3 种主菜和 2 种甜点，每样各选一种，就有 2 · 3 · 2 = 12 种不同的套餐。

下一课《握手：有多少对？》要数的是“对”，那时要注意同一对不能数两次。`,
    en: `The counting principle is behind many codes. A four-digit PIN has 10,000 possibilities. Without protection one could try them all. That is why a bank card is blocked after only a few wrong tries. In a password every additional freely chosen character multiplies the number of possibilities.

You can count meals this way too: with 2 starters, 3 main courses and 2 desserts there are 2 · 3 · 2 = 12 different menus if you choose one of each.

In the next lesson, “Handshakes: how many pairs?”, you count pairs. There you must take care not to count any pair twice.`
  },
  quiz: [
    {
      q: { de: 'Ein Schloss hat 3 Ringe. Jeder Ring zeigt die Buchstaben A bis F. Wie viele Einstellungen gibt es?', zh: '一把锁有 3 个转轮，每个转轮上是字母 A 到 F。一共有多少种位置？', en: 'A lock has 3 rings. Each ring shows the letters A to F. How many settings are there?' },
      options: [
        { de: '216', zh: '216', en: '216' },
        { de: '18', zh: '18', en: '18' },
        { de: '729', zh: '729', en: '729' },
        { de: '36', zh: '36', en: '36' }
      ],
      answer: 0,
      explain: { de: 'A bis F sind 6 Buchstaben: 6 · 6 · 6 = 216. Die 729 wäre 3⁶, also Basis und Hochzahl vertauscht.', zh: 'A 到 F 是 6 个字母：6 · 6 · 6 = 216。729 是 3⁶，把底数和指数弄反了。', en: 'A to F are 6 letters: 6 · 6 · 6 = 216. 729 would be 3⁶, with base and exponent swapped.' }
    },
    {
      q: { de: 'Ein Schloss hat 2 Ringe mit je 10 Ziffern. Es bekommt einen dritten Ring mit 4 Zeichen. Wie ändert sich die Zahl der Kombinationen?', zh: '一把锁有 2 个各有 10 个数字的转轮，又加了第三个有 4 个字符的转轮。组合数怎样变化？', en: 'A lock has 2 rings with 10 digits each. It gets a third ring with 4 symbols. How does the number of combinations change?' },
      options: [
        { de: 'Sie wird 4-mal so groß.', zh: '变成原来的 4 倍。', en: 'It becomes 4 times as large.' },
        { de: 'Es kommen 4 dazu.', zh: '增加 4 种。', en: '4 are added.' },
        { de: 'Sie wird 10-mal so groß.', zh: '变成原来的 10 倍。', en: 'It becomes 10 times as large.' }
      ],
      answer: 0,
      explain: { de: 'Jede der 100 Kombinationen wird mit 4 Zeichen fortgesetzt: 100 · 4 = 400.', zh: '100 种组合中的每一种都可以接 4 个字符：100 · 4 = 400。', en: 'Each of the 100 combinations is continued with 4 symbols: 100 · 4 = 400.' }
    },
    {
      q: { de: 'Beim Eisstand wählst du genau eine von 2 Waffeln, eine von 5 Sorten und eine von 3 Soßen. Wie viele verschiedene Bestellungen gibt es?', zh: '在冰淇淋摊，你要从 2 种蛋筒中选一种、5 种口味中选一种、3 种酱汁中选一种。有多少种不同的点法？', en: 'At an ice cream stall you choose exactly one of 2 cones, one of 5 flavours and one of 3 sauces. How many different orders are there?' },
      options: [
        { de: '30', zh: '30', en: '30' },
        { de: '10', zh: '10', en: '10' },
        { de: '13', zh: '13', en: '13' }
      ],
      answer: 0,
      explain: { de: 'Drei Schritte, jede Wahl passt zu jeder: 2 · 5 · 3 = 30.', zh: '分三步，每种选择都能互相搭配：2 · 5 · 3 = 30。', en: 'Three steps, every choice goes with every other: 2 · 5 · 3 = 30.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 4 ** 2, note: '2 rings, 4 symbols' },
    { v: 1000, calc: () => 10 ** 3, note: '3 rings, 10 digits' },
    { v: 1296, calc: () => 6 ** 4, note: '4 rings, 6 symbols' },
    { v: 10000, calc: () => 10 ** 4, note: '4 rings, 10 digits' },
    { v: 999, calc: () => 10 ** 3 - 1, note: 'largest setting' },
    { v: 32, calc: () => 2 * 4 ** 2, note: 'seconds for all, 16' },
    { v: 33, calc: () => Math.round(2 * 10 ** 3 / 60), note: 'minutes, 1000' },
    { v: 43, calc: () => Math.round(2 * 6 ** 4 / 60), note: 'minutes, 1296' },
    { v: 5.6, calc: () => Math.round(2 * 10 ** 4 / 3600 * 10) / 10, note: 'hours, 10000' },
    { v: 64, calc: () => 4 ** 3, note: '3 rings, 4 symbols' },
    { v: 296, calc: () => 6 ** 4 - 10 ** 3, note: 'difference of the two locks' },
    { v: 720, calc: () => 10 * 9 * 8, note: 'no repeated digit' },
    { v: 12, calc: () => 2 * 3 * 2, note: 'menus; also 3*4 wardrobe' },
    { v: 30, calc: () => 10 * 3, note: 'wrong power claim' },
    { v: 9000, calc: () => 10 ** 4 - 10 ** 3, note: 'increase with 4th ring' },
    { v: 216, calc: () => 6 ** 3, note: 'quiz 1' },
    { v: 729, calc: () => 3 ** 6, note: 'quiz 1 distractor' },
    { v: 400, calc: () => 10 * 10 * 4, note: 'quiz 2' }
  ]
});
