/* IN-C08 · Wissen: Suchbäume */
Lab.deep({
  id: 'IN-C08',
  lead: {
    de: 'Ein Suchbaum hält Daten geordnet, während ständig neue dazukommen. Solange er schön buschig bleibt, findet er jeden Eintrag nach wenigen Vergleichen.',
    zh: '搜索树在新数据不断到来的同时保持秩序。只要它长得茂盛，几次比较就能找到任何一项。',
    en: 'A search tree keeps data in order while new ones keep arriving. As long as it stays nice and bushy, it finds every entry after a few comparisons.'
  },
  seen: {
    de: 'Dieselben sieben Zahlen, zwei Reihenfolgen:\n\n<table><tr><th>Reihenfolge</th><th>Stockwerke</th><th>Vergleiche bis zur 7</th></tr><tr><td>4 2 6 1 3 5 7</td><td>3</td><td>3</td></tr><tr><td>1 2 3 4 5 6 7</td><td>7</td><td>7</td></tr></table>\n\nBeim Lesen nach der Regel „links, selbst, rechts“ kamen die Zahlen sortiert heraus.',
    zh: '同样的七个数，两种顺序：\n\n<table><tr><th>顺序</th><th>层数</th><th>找到 7 的比较次数</th></tr><tr><td>4 2 6 1 3 5 7</td><td>3</td><td>3</td></tr><tr><td>1 2 3 4 5 6 7</td><td>7</td><td>7</td></tr></table>\n\n按“左、自己、右”的规则读出来，数字是排好序的。',
    en: 'The same seven numbers, two orders:\n\n<table><tr><th>order</th><th>levels</th><th>comparisons to find 7</th></tr><tr><td>4 2 6 1 3 5 7</td><td>3</td><td>3</td></tr><tr><td>1 2 3 4 5 6 7</td><td>7</td><td>7</td></tr></table>\n\nWhen read by the rule "left, itself, right" the numbers came out sorted.'
  },
  why: {
    de: '**Warum nicht einfach eine sortierte Liste?** Finden geht dort mit [[binaersuche|binärer Suche]] genauso schnell. Das Problem ist das Einfügen: Kommt in eine Liste mit einer Million Namen vorne ein neuer dazu, müssen alle anderen einen Platz weiterrücken. Im Baum hängt man ihn an, und fertig.\n\n**Warum ist der Baum beim Suchen so schnell?** Bei jedem Vergleich entscheidest du dich für links oder rechts. Die andere Hälfte brauchst du nie mehr anzuschauen. Das ist derselbe Gedanke wie bei der binären Suche, nur ist er hier fest in die Form eingebaut. Der [[suchbaum|Suchbaum]] ist sozusagen eine eingefrorene binäre Suche.\n\n**Wie viel passt in einen Baum?** Jedes Stockwerk hat Platz für doppelt so viele Einträge wie das darüber: 1, 2, 4, 8 und so weiter. Mit 10 Stockwerken sind es schon 1023, mit 20 über eine Million. Ein Stockwerk mehr kostet nur einen Vergleich und verdoppelt den Platz.\n\n**Warum wird die sortierte Reihenfolge zum Problem?** Weil jede neue Zahl am rechten Rand landet. Kein Vergleich schließt dann noch die Hälfte aus, sondern immer nur eine einzige Zahl. Das passiert im echten Leben ständig: Rechnungsnummern und Datumsangaben kommen fast immer schon sortiert an.\n\n**Und wenn die Zahlen zufällig kommen?** Dann wird der Baum nicht perfekt, aber brauchbar. Im Mittel ist der Weg nur etwa 1,4-mal so lang wie im besten Fall. Manche Programme mischen die Daten deshalb vorher absichtlich.\n\n**Wie hält man den Baum im Gleichgewicht?** Durch **Drehen**. Hängen 1, 2 und 3 in einer Kette, nimmt man die 2 nach oben und hängt 1 links und 3 rechts daran. Die Ordnung bleibt erhalten, aber aus drei Stockwerken werden zwei. Kluge Bäume prüfen nach jedem Einfügen, ob sie irgendwo schief hängen, und drehen dann höchstens ein paar Stellen.\n\n**Warum kommen die Zahlen beim Lesen sortiert heraus?** Links von jeder Zahl steht nur Kleineres. Liest man also zuerst alles links, dann die Zahl, dann alles rechts, kommt jede genau an ihre Stelle. Dass es innerhalb der Teile auch stimmt, liegt daran, dass dort dieselbe Regel gilt. Das ist [[rekursion|Rekursion]].\n\n**Wie löscht man etwas?** Ein Blatt ohne Äste nimmt man einfach weg. Hat die Zahl nur einen Ast, rückt der nach oben. Schwierig wird es mit zwei Ästen: Dann holt man die nächstgrößere Zahl aus dem rechten Teil und setzt sie an die leere Stelle. So bleibt links kleiner und rechts größer.\n\n**Was ist mit gleichen Werten?** Zwei Leute heißen Müller. Dann muss man sich festlegen, zum Beispiel: Gleiches kommt immer nach rechts. Oder man vergleicht bei gleichem Nachnamen zusätzlich den Vornamen.\n\n**Warum haben Datenbanken Hunderte Äste pro Stelle?** Weil eine Datenbank auf der Festplatte liegt und jedes Nachsehen dort lange dauert. Ein Stück der Platte wird immer als Ganzes gelesen. Also packt man gleich viele Zahlen hinein. Mit 200 Ästen pro Stelle reichen 4 Stockwerke für über eine Milliarde Einträge.\n\n**Gibt es noch andere Bäume?** Viele. Der Ordnerbaum auf deinem Computer ist einer, der Stammbaum einer Familie auch. Ein Suchbaum ist nur ein Baum mit einer besonderen Regel dafür, was links und was rechts steht. Auch 3D-Spiele teilen den Raum mit Bäumen auf, um schnell zu finden, was gerade in der Nähe ist.',
    zh: '**为什么不用排好序的列表？** 在那里用[[binaersuche|二分查找]]找得一样快。问题在插入：一百万个名字的列表，前面加一个新名字，其他的全都要往后挪一格。在树里，挂上去就行了。\n\n**为什么在树里查找这么快？** 每比较一次，就决定往左还是往右，另一半再也不用看了。这和二分查找是同一个思路，只不过这里已经固定在形状里了。[[suchbaum|搜索树]]可以说是冻结起来的二分查找。\n\n**一棵树能放多少？** 每一层能放的数目是上一层的两倍：1、2、4、8，依此类推。10 层就有 1023 个，20 层超过一百万。多一层只多比较一次，容量却翻倍。\n\n**为什么排好序的数据会成问题？** 因为每个新数都落在最右边。这时每次比较不再排除一半，而只排除一个数。现实中这种情况很常见：发票号和日期几乎总是按顺序到来。\n\n**如果数字随机到来呢？** 树不会完美，但够用。平均下来，路径只有最好情况的大约 1.4 倍。所以有些程序会故意先把数据打乱。\n\n**怎样让树保持平衡？** 靠**旋转**。1、2、3 连成一串时，把 2 提到上面，左边挂 1，右边挂 3。秩序不变，三层却变成了两层。聪明的树每次插入后都会检查哪里歪了，最多转动几处。\n\n**为什么读出来是排好序的？** 每个数的左边都只有更小的数。先读完左边，再读它自己，再读右边，每个数就正好在自己的位置上。各部分内部也正确，因为那里用的是同一条规则。这就是[[rekursion|递归]]。\n\n**怎样删除？** 没有枝的叶子直接拿掉。只有一根枝时，把那根枝往上提。有两根枝就麻烦些：从右边部分取出仅比它大的那个数，放到空位上。这样仍然是左小右大。\n\n**相同的值怎么办？** 两个人都姓王。那就得定个规矩，比如相同的总往右放。或者姓相同时，再比较名字。\n\n**为什么数据库每处有几百根枝？** 因为数据库放在硬盘上，每查一次都很费时间。硬盘总是一次读一整块，所以干脆一次装进许多数。每处 200 根枝，4 层就能放十亿多条记录。\n\n**还有别的树吗？** 有很多。你计算机上的文件夹就是一棵树，家谱也是。搜索树只是多了一条规则，规定左边放什么、右边放什么。3D 游戏也用树来划分空间，好快速找出附近有什么。',
    en: '**Why not simply a sorted list?** Finding is just as fast there with [[binaersuche|binary search]]. The problem is inserting: if a new name is added at the front of a list with a million names, all the others have to move up one place. In the tree you attach it, and that is that.\n\n**Why is the tree so fast in searching?** At every comparison you decide for left or right. You never need to look at the other half again. This is the same idea as in binary search, only here it is firmly built into the shape. The [[suchbaum|search tree]] is, so to speak, a frozen binary search.\n\n**How much fits into a tree?** Every level has room for twice as many entries as the one above: 1, 2, 4, 8 and so on. With 10 levels it is already 1023, with 20 over a million. One more level costs only one comparison and doubles the room.\n\n**Why does the sorted order become a problem?** Because every new number lands at the right-hand edge. No comparison then rules out half any more, but only one single number each time. This happens constantly in real life: invoice numbers and dates almost always arrive already sorted.\n\n**And if the numbers come at random?** Then the tree does not become perfect, but usable. On average the path is only about 1.4 times as long as in the best case. Some programs therefore shuffle the data beforehand on purpose.\n\n**How do you keep the tree in balance?** By **rotating**. If 1, 2 and 3 hang in a chain, you take the 2 to the top and hang 1 on its left and 3 on its right. The order is kept, but three levels become two. Clever trees check after every insertion whether they are lopsided somewhere, and then rotate a few places at most.\n\n**Why do the numbers come out sorted when read?** To the left of every number there are only smaller ones. So if you first read everything on the left, then the number, then everything on the right, each comes exactly in its place. That it is also right inside the parts is because the same rule applies there. This is [[rekursion|recursion]].\n\n**How do you delete something?** A leaf without branches is simply taken away. If the number has only one branch, that moves up. It becomes difficult with two branches: then you fetch the next larger number from the right part and put it into the empty place. So smaller stays left and larger stays right.\n\n**What about equal values?** Two people are called Miller. Then you have to settle on something, for example: equal ones always go to the right. Or if the surnames are equal, you also compare the first names.\n\n**Why do databases have hundreds of branches per place?** Because a database lies on the hard disk, and every look there takes a long time. A piece of the disk is always read as a whole. So many numbers are packed into it straight away. With 200 branches per place 4 levels are enough for over a billion entries.\n\n**Are there other trees too?** Many. The folder tree on your computer is one, and so is the family tree. A search tree is only a tree with a special rule for what is on the left and what is on the right. 3D games also divide space with trees, so as to find quickly what is nearby.'
  },
  formula: {
    intro: { de: 'Wie viele Einträge passen in einen vollen Baum?', zh: '满树能放多少项？', en: 'How many entries fit into a full tree?' },
    eq: { de: 'Einträge = 2^h − 1', zh: '项数 = 2^h − 1', en: 'entries = 2^h − 1' },
    read: {
      de: 'Multipliziere so viele Zweien, wie es Stockwerke gibt, und zieh 1 ab.',
      zh: '有几层就把几个 2 相乘，再减 1。',
      en: 'Multiply as many twos as there are levels, and subtract 1.'
    },
    symbols: [
      [
        { de: 'h', zh: 'h', en: 'h' },
        {
          de: 'Zahl der Stockwerke, zugleich die größte Zahl der Vergleiche',
          zh: '层数，也是最多的比较次数',
          en: 'number of levels, at the same time the largest number of comparisons'
        }
      ]
    ],
    example: {
      de: 'Eine Schule hat 900 Schülerinnen und Schüler. Wie viele Vergleiche braucht ein ausgeglichener Suchbaum höchstens? Und wie viele eine Kette?\n\n1. 9 Stockwerke: 512 − 1 = 511, zu wenig\n\n2. 10 Stockwerke: 1024 − 1 = 1023, das reicht\n\n3. Also höchstens 10 Vergleiche\n\n4. In einer Kette sind es im schlechtesten Fall 900, im Mittel rund 450\n\nDer Baum ist hier im schlechtesten Fall 90-mal so schnell.',
      zh: '一所学校有 900 名学生。平衡的搜索树最多比较几次？链条呢？\n\n1. 9 层：512 − 1 = 511，不够\n\n2. 10 层：1024 − 1 = 1023，够了\n\n3. 所以最多 10 次\n\n4. 链条最坏要 900 次，平均约 450 次\n\n最坏情况下，树要快 90 倍。',
      en: 'A school has 900 pupils. How many comparisons does a balanced search tree need at most? And how many a chain?\n\n1. 9 levels: 512 − 1 = 511, too few\n\n2. 10 levels: 1024 − 1 = 1023, that is enough\n\n3. So at most 10 comparisons\n\n4. In a chain it is 900 in the worst case, about 450 on average\n\nHere the tree is 90 times as fast in the worst case.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Links steht die nächstkleinere Zahl.“', zh: '“左下方就是仅比它小的那个数。”', en: '"The next smaller number is on the left."' },
      fix: {
        de: 'Links steht irgendeine kleinere. Die nächstkleinere zur 4 war die 3, und die hing unter der 2.',
        zh: '左边是某个更小的数。仅比 4 小的是 3，它却挂在 2 下面。',
        en: 'On the left is some smaller number. The next smaller one to 4 was 3, and that hung under the 2.'
      }
    },
    {
      claim: { de: '„Sortierte Daten sind für jedes Verfahren gut.“', zh: '“排好序的数据对任何算法都好。”', en: '"Sorted data are good for every method."' },
      fix: {
        de: 'Für den einfachen Suchbaum sind sie das Schlimmste, was passieren kann.',
        zh: '对简单搜索树来说，这是最糟的情况。',
        en: 'For the simple search tree they are the worst that can happen.'
      }
    },
    {
      claim: {
        de: '„Es genügt, jede Zahl mit ihrem direkten Vorgänger zu vergleichen.“',
        zh: '“每个数只要和它正上方的比较就行。”',
        en: '"It is enough to compare every number with the one directly above it."'
      },
      fix: {
        de: 'Die Regel gilt für den **ganzen** Ast. Hängt unter der 6 links eine 3, ist sie kleiner als 6, steht aber rechts von der 4 falsch.',
        zh: '规则对**整根枝**都成立。在 6 的左下挂一个 3，虽然比 6 小，却在 4 的右边，位置就错了。',
        en: 'The rule applies to the **whole** branch. If a 3 hangs on the left under the 6, it is smaller than 6 but wrongly placed on the right of the 4.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Daten, doppelt so lange Suche.“', zh: '“数据加倍，查找时间也加倍。”', en: '"Twice as many data, twice as long a search."' },
      fix: { de: 'In einem ausgeglichenen Baum kommt nur ein Vergleich dazu.', zh: '在平衡的树里，只多比较一次。', en: 'In a balanced tree only one comparison is added.' }
    }
  ],
  life: {
    de: '**Zahlenraten.** Denk dir den Baum mit 4 oben auf 1 bis 100 erweitert: Oben steht 50, dann 25 und 75. Wer so fragt, läuft einen Suchbaum hinunter.\n\n**Karten legen.** Nimm Spielkarten einer Farbe, mische sie und lege sie nach der Regel auf den Tisch. Miss, wie viele Stockwerke du bekommst. Wiederhole es dreimal.\n\n**Turnierplan.** Auch ein K.-o.-Turnier ist ein Baum: 16 Mannschaften, 4 Runden. Doppelt so viele Mannschaften brauchen nur eine Runde mehr.\n\n**Kontakte im Handy.** Beim Tippen von „Ma“ bleiben sofort nur wenige Namen übrig. Dahinter steckt oft ein Baum, der nach Buchstaben verzweigt.',
    zh: '**猜数字。** 把顶上是 4 的树想象成 1 到 100：顶上是 50，然后是 25 和 75。这样提问，就是沿着搜索树往下走。\n\n**摆扑克牌。** 取同一花色的牌，洗乱，按规则摆在桌上。数数有几层。重复三次。\n\n**比赛对阵图。** 淘汰赛也是一棵树：16 支队，4 轮。队伍加倍，只多一轮。\n\n**手机通讯录。** 输入“Ma”，马上只剩几个名字。背后往往是一棵按字母分枝的树。',
    en: '**Guessing numbers.** Imagine the tree with 4 at the top extended to 1 to 100: at the top is 50, then 25 and 75. Whoever asks like this runs down a search tree.\n\n**Laying cards.** Take the playing cards of one suit, shuffle them and lay them on the table by the rule. Measure how many levels you get. Repeat it three times.\n\n**Tournament plan.** A knockout tournament is a tree too: 16 teams, 4 rounds. Twice as many teams need only one more round.\n\n**Contacts on your phone.** When you type "Ma" only a few names are left at once. Behind this there is often a tree that branches by letters.'
  },
  quiz: [
    {
      q: {
        de: 'In einen leeren Suchbaum kommen nacheinander 5, 8, 6. Wo hängt die 6?',
        zh: '空的搜索树里依次放入 5、8、6。6 挂在哪里？',
        en: 'Into an empty search tree come 5, 8, 6 one after the other. Where does the 6 hang?'
      },
      options: [
        { de: 'links unter der 8', zh: '8 的左下', en: 'on the left under the 8' },
        { de: 'links unter der 5', zh: '5 的左下', en: 'on the left under the 5' },
        { de: 'rechts unter der 8', zh: '8 的右下', en: 'on the right under the 8' }
      ],
      answer: 0,
      explain: {
        de: 'Größer als 5, also nach rechts zur 8. Kleiner als 8, also links.',
        zh: '比 5 大，往右到 8。比 8 小，所以在左边。',
        en: 'Larger than 5, so to the right to the 8. Smaller than 8, so left.'
      }
    },
    {
      q: {
        de: 'Wie viele Vergleiche braucht man höchstens in einem ausgeglichenen Baum mit 1 000 000 Einträgen?',
        zh: '平衡的树有 1 000 000 项，最多比较几次？',
        en: 'How many comparisons are needed at most in a balanced tree with 1,000,000 entries?'
      },
      options: [{ de: '1000', zh: '1000', en: '1000' }, { de: '500 000', zh: '500 000', en: '500,000' }, { de: '20', zh: '20', en: '20' }],
      answer: 2,
      explain: {
        de: '20 Stockwerke fassen 1 048 575 Einträge, 19 nur 524 287.',
        zh: '20 层能放 1 048 575 项，19 层只有 524 287 项。',
        en: '20 levels hold 1,048,575 entries, 19 only 524,287.'
      }
    },
    {
      q: {
        de: 'Mit welcher Reihenfolge bekommt ein einfacher Suchbaum aus 1, 2, 3 nur zwei Stockwerke?',
        zh: '用 1、2、3 建简单搜索树，哪种顺序只有两层？',
        en: 'With which order does a simple search tree of 1, 2, 3 get only two levels?'
      },
      options: [{ de: '1, 2, 3', zh: '1、2、3', en: '1, 2, 3' }, { de: '2, 3, 1', zh: '2、3、1', en: '2, 3, 1' }, { de: '3, 1, 2', zh: '3、1、2', en: '3, 1, 2' }],
      answer: 1,
      explain: { de: 'Die mittlere Zahl muss zuerst kommen.', zh: '中间的数必须最先来。', en: 'The middle number has to come first.' }
    }
  ],
  ledger: [
    { v: 1023, calc: () => 2 ** 10 - 1, note: '' },
    { v: 511, calc: () => 2 ** 9 - 1, note: '' },
    { v: 512, calc: () => 2 ** 9, note: '' },
    { v: 1024, calc: () => 2 ** 10, note: '' },
    { v: 450, calc: () => 901 / 2 - 0.5, note: 'mean, rounded' },
    { v: 90, calc: () => 900 / 10, note: '' },
    { v: 1048575, calc: () => 2 ** 20 - 1, note: '' },
    { v: 524287, calc: () => 2 ** 19 - 1, note: '' },
    { v: 1.4, calc: () => 2 * Math.log(2), note: 'random tree, 2 ln 2 = 1.39' },
    { v: 1600000000, calc: () => 200 ** 4, note: 'text: over a billion' },
    { v: 4, calc: () => Math.log2(16), note: 'rounds' }
  ]
});
