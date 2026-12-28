/* IN-B03 · Wissen: Binäre Suche */
Lab.deep({
  id: 'IN-B03',
  lead: {
    de: 'Wer in geordneten Daten sucht, kann mit jedem Blick die Hälfte wegwerfen. Darum genügen 20 Blicke für eine Million Einträge und 30 für eine Milliarde.',
    zh: '在排好序的数据里查找，每看一次就能排除一半。所以一百万条数据只要看 20 次，十亿条只要 30 次。',
    en: 'Anyone searching in ordered data can throw away half with every look. That is why 20 looks are enough for a million entries and 30 for a billion.'
  },
  seen: {
    de: 'Gesucht war die 71 in Kiste 23 von 31:\n\n<table><tr><th>Verfahren</th><th>geöffnete Kisten</th><th>höchstens</th></tr><tr><td>der Reihe nach</td><td>23</td><td>31</td></tr><tr><td>halbieren</td><td>5</td><td>5</td></tr></table>\n\nBeim Halbieren kamen die Kisten 16, 24, 20, 22 und 23 dran.',
    zh: '要找的 71 在 31 个箱子中的第 23 个：\n\n<table><tr><th>方法</th><th>打开的箱子</th><th>最多</th></tr><tr><td>一个接一个</td><td>23</td><td>31</td></tr><tr><td>折半</td><td>5</td><td>5</td></tr></table>\n\n折半时依次打开了第 16、24、20、22、23 个箱子。',
    en: 'The wanted number 71 was in box 23 of 31:\n\n<table><tr><th>method</th><th>opened boxes</th><th>at most</th></tr><tr><td>one by one</td><td>23</td><td>31</td></tr><tr><td>halving</td><td>5</td><td>5</td></tr></table>\n\nWhen halving, boxes 16, 24, 20, 22 and 23 were opened.'
  },
  why: {
    de: '**Warum gerade die Mitte?** Öffnest du eine Kiste weiter links, fällt im Glücksfall viel weg, im Pechfall aber fast nichts. Die Mitte ist die einzige Wahl, bei der auch im Pechfall die Hälfte verschwindet.\n\n**Warum wächst die Zahl der Schritte so langsam?** Dreh den Film um: Mit 1 Kiste reicht 1 Blick. Ein weiterer Blick erlaubt links und rechts davon je eine Kiste, also 3. Dann 7, 15, 31. Jeder Blick mehr verdoppelt die Zahl der Kisten und legt eine drauf.\n\n**Was, wenn die Zahl gar nicht da ist?** Dann bleibt am Ende keine Kiste übrig. Auch das weiß man nach höchstens 5 Blicken. Beim Suchen der Reihe nach müsste man alle 31 öffnen, um sicher zu sein.\n\n**Warum sortiert man dann nicht immer?** Weil Sortieren Zeit kostet. Suchst du nur ein einziges Mal, bist du der Reihe nach schneller fertig. Suchst du tausendmal, lohnt es sich.\n\n**Wie sucht eine Suchmaschine?** Nicht im Internet selbst! Sie hat vorher alle Seiten gelesen und eine riesige geordnete Liste der Wörter gebaut, wie das Register hinten im Schulbuch. Bei deiner Frage schaut sie nur noch dort nach.\n\n**Geht es noch schneller?** Manchmal. Beim Namen „Zimmermann“ schlägst du ein Telefonbuch gleich hinten auf. Computer rechnen sich aus dem Wort sogar direkt eine Platznummer aus. Das nennt man **Hashing**, und es braucht im besten Fall nur einen Blick.\n\n**Machen Profis dabei Fehler?** Ja, oft an den Rändern: Zählt die Mitte noch mit oder nicht? In einer bekannten Programmbibliothek steckte neun Jahre lang ein Fehler in genau diesem [[algorithmus|Algorithmus]], ohne dass es jemand merkte.',
    zh: '**为什么偏偏选中间？** 如果打开偏左的箱子，运气好能排除很多，运气不好几乎什么也排除不了。只有选中间，即使运气不好也能去掉一半。\n\n**步数为什么增长得这么慢？** 倒过来想：1 个箱子只要看 1 次。多看一次，左右就可以各多一个，变成 3 个。然后是 7、15、31。每多看一次，箱子数就翻倍再加一。\n\n**如果要找的数根本不在呢？** 最后一个箱子也不剩。这同样最多看 5 次就知道了。一个接一个找的话，必须把 31 个全打开才能确定。\n\n**那为什么不总是先排序？** 因为排序也花时间。如果只找一次，一个接一个反而更快。如果要找一千次，排序就很值得。\n\n**搜索引擎怎样查找？** 它不是在互联网上现找！它事先读完所有网页，做好一份巨大的有序词表，就像课本后面的索引。你提问时，它只在那里查。\n\n**还能更快吗？** 有时可以。查电话簿找姓氏“Zimmermann”，你会直接翻到最后。计算机甚至能从这个词直接算出它的位置编号，这叫**哈希**，最好的情况下只要看一次。\n\n**专业人士也会出错吗？** 会，常常错在边界上：中间那个还算不算？某个著名的程序库里，正是这个[[algorithmus|算法]]藏了一个错误，九年都没有人发现。',
    en: '**Why the middle of all places?** If you open a box further to the left, a lot drops out if you are lucky, but almost nothing if you are unlucky. The middle is the only choice where half disappears even if you are unlucky.\n\n**Why does the number of steps grow so slowly?** Run the film backwards: with 1 box 1 look is enough. A further look allows one box each to the left and right of it, that is 3. Then 7, 15, 31. Each further look doubles the number of boxes and adds one.\n\n**What if the number is not there at all?** Then no box is left in the end. You know that too after 5 looks at most. Searching one by one you would have to open all 31 to be certain.\n\n**Why do we not always sort then?** Because sorting takes time. If you search only a single time, you are finished sooner going one by one. If you search a thousand times, it pays off.\n\n**How does a search engine search?** Not in the internet itself! It has read all the pages beforehand and built a huge ordered list of words, like the index at the back of a schoolbook. For your question it only looks there.\n\n**Can it be faster still?** Sometimes. For the name "Zimmermann" you open a phone book near the end straight away. Computers even work out a place number directly from the word. This is called **hashing**, and at best it needs only one look.\n\n**Do professionals make mistakes with it?** Yes, often at the edges: does the middle still count or not? In a well-known program library there was a mistake in exactly this [[algorithmus|algorithm]] for nine years without anyone noticing.'
  },
  formula: {
    intro: {
      de: 'Wie viele Kisten schafft man mit einer bestimmten Zahl von Blicken?',
      zh: '看一定次数，最多能对付多少个箱子？',
      en: 'How many boxes can you manage with a given number of looks?'
    },
    eq: { de: 'Kisten = 2 · 2 · … · 2 − 1  (eine 2 für jeden Blick)', zh: '箱子数 = 2 · 2 · … · 2 − 1（每看一次乘一个 2）', en: 'boxes = 2 · 2 · … · 2 − 1  (one 2 for each look)' },
    read: {
      de: 'Nimm die 2 so oft mit sich selbst mal, wie du schauen darfst, und zieh 1 ab.',
      zh: '允许看几次，就把几个 2 相乘，再减 1。',
      en: 'Multiply 2 by itself as many times as you may look, and subtract 1.'
    },
    symbols: [
      [{ de: 'Blick', zh: '看一次', en: 'look' }, { de: 'eine Kiste öffnen und vergleichen', zh: '打开一个箱子并比较', en: 'open a box and compare' }],
      [
        { de: 'Kisten', zh: '箱子数', en: 'boxes' },
        { de: 'so viele geordnete Einträge sind sicher zu schaffen', zh: '保证能查完的有序条目数', en: 'so many ordered entries can be managed for certain' }
      ]
    ],
    example: {
      de: 'Ein Wörterbuch hat 60 000 geordnete Wörter. Wie oft musst du höchstens nachsehen?\n\n1. 15 Blicke: 2¹⁵ − 1 = 32 767, das ist zu wenig\n\n2. 16 Blicke: 2¹⁶ − 1 = 65 535, das reicht\n\nAlso höchstens 16-mal. Der Reihe nach wären es im schlimmsten Fall 60 000.',
      zh: '一本词典有 60 000 个排好序的词。最多要查看几次？\n\n1. 看 15 次：2¹⁵ − 1 = 32 767，不够\n\n2. 看 16 次：2¹⁶ − 1 = 65 535，够了\n\n所以最多 16 次。一个接一个的话，最坏要 60 000 次。',
      en: 'A dictionary has 60,000 ordered words. How often must you look at most?\n\n1. 15 looks: 2¹⁵ − 1 = 32,767, that is too few\n\n2. 16 looks: 2¹⁶ − 1 = 65,535, that is enough\n\nSo 16 times at most. One by one it would be 60,000 in the worst case.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Halbieren klappt bei jeder Liste.“', zh: '“折半法对任何列表都管用。”', en: '"Halving works with every list."' },
      fix: {
        de: 'Nur bei geordneten. Sonst sagt „zu klein“ nichts über die Richtung.',
        zh: '只对有序的列表管用。否则“太小”说明不了方向。',
        en: 'Only with ordered ones. Otherwise "too small" says nothing about the direction.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Daten, doppelt so viel Arbeit.“', zh: '“数据翻倍，工作也翻倍。”', en: '"Twice as much data, twice as much work."' },
      fix: {
        de: 'Das gilt beim Suchen der Reihe nach. Beim Halbieren ist es ein einziger Blick mehr.',
        zh: '那是一个接一个查找时的情况。折半时只多看一次。',
        en: 'That holds when searching one by one. When halving it is a single look more.'
      }
    },
    {
      claim: { de: '„Halbieren ist immer schneller.“', zh: '“折半总是更快。”', en: '"Halving is always faster."' },
      fix: {
        de: 'Liegt die Zahl zufällig ganz vorn, gewinnt die Suche der Reihe nach. Im Durchschnitt und im schlimmsten Fall gewinnt das Halbieren.',
        zh: '如果数恰好在最前面，一个接一个反而先找到。从平均和最坏情况看，折半获胜。',
        en: 'If the number happens to be at the very front, searching one by one wins. On average and in the worst case halving wins.'
      }
    }
  ],
  life: {
    de: '**Zahlenraten.** Wette, dass du jede Zahl von 1 bis 100 in höchstens 7 Versuchen errätst, wenn du nach jedem „größer“ oder „kleiner“ hörst.\n\n**Fehlersuche.** Eine Lichterkette mit einem Defekt: Prüfe in der Mitte, ob dort noch Strom ankommt. So findest du die Stelle auch bei 100 Lämpchen mit wenigen Messungen.\n\n**Programme reparieren.** Seit welcher von 1000 Versionen stürzt das Spiel ab? Programmierer testen die mittlere, dann die Mitte vom Rest. Nach 10 Tests wissen sie es.',
    zh: '**猜数字。** 打个赌：1 到 100 的任何数，只要每次告诉你“大了”还是“小了”，你最多 7 次就能猜中。\n\n**查找故障。** 一串彩灯有一处坏了：在中间测一测还有没有电。这样即使有 100 个小灯，测几次就能找到。\n\n**修程序。** 1000 个版本里，从哪一版开始游戏会崩溃？程序员测试中间的版本，再测剩下部分的中间。10 次测试就知道了。',
    en: '**Guessing numbers.** Bet that you can guess any number from 1 to 100 in at most 7 tries if you are told "larger" or "smaller" after each one.\n\n**Finding faults.** A string of lights with one defect: check in the middle whether current still arrives there. In this way you find the spot with a few measurements even among 100 bulbs.\n\n**Repairing programs.** Since which of 1000 versions has the game been crashing? Programmers test the middle one, then the middle of the rest. After 10 tests they know.'
  },
  quiz: [
    {
      q: {
        de: 'Mit 6 Blicken: Wie viele geordnete Kisten kann man höchstens sicher durchsuchen?',
        zh: '看 6 次，最多能保证查完多少个有序的箱子？',
        en: 'With 6 looks: how many ordered boxes can be searched for certain at most?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '36', zh: '36', en: '36' }, { de: '63', zh: '63', en: '63' }],
      answer: 2,
      explain: { de: '2 · 2 · 2 · 2 · 2 · 2 = 64, minus 1.', zh: '2 · 2 · 2 · 2 · 2 · 2 = 64，减 1。', en: '2 · 2 · 2 · 2 · 2 · 2 = 64, minus 1.' }
    },
    {
      q: {
        de: 'Du brauchst aus einem ungeordneten Stapel von 500 Zetteln genau einen, und nur heute. Was ist klug?',
        zh: '一堆没有顺序的 500 张纸条里，你今天只需要找一张，以后不再用。怎样做聪明？',
        en: 'From an unordered pile of 500 slips you need exactly one, and only today. What is clever?'
      },
      options: [
        { de: 'erst alle sortieren, dann halbieren', zh: '先全部排序，再折半', en: 'sort them all first, then halve' },
        { de: 'einfach der Reihe nach durchsehen', zh: '直接一张张看', en: 'simply look through them one by one' },
        { de: 'gleich in der Mitte anfangen und halbieren', zh: '直接从中间开始折半', en: 'start in the middle straight away and halve' }
      ],
      answer: 1,
      explain: { de: 'Sortieren würde länger dauern als die eine Suche.', zh: '排序花的时间比找这一次还长。', en: 'Sorting would take longer than the one search.' }
    },
    {
      q: {
        de: 'Du hast unter 31 geordneten Kisten Nummer 16 geöffnet. Die Zahl ist zu groß. Welche öffnest du als Nächstes?',
        zh: '31 个有序箱子里，你打开了第 16 个，里面的数太大。下一个打开哪个？',
        en: 'Among 31 ordered boxes you opened number 16. The number is too large. Which do you open next?'
      },
      options: [{ de: 'Nummer 8', zh: '第 8 个', en: 'number 8' }, { de: 'Nummer 24', zh: '第 24 个', en: 'number 24' }, { de: 'Nummer 15', zh: '第 15 个', en: 'number 15' }],
      answer: 0,
      explain: { de: 'Es bleiben 1 bis 15, und 8 liegt in der Mitte.', zh: '剩下 1 到 15，中间是 8。', en: '1 to 15 remain, and 8 is in the middle.' }
    }
  ],
  ledger: [
    { v: 32767, calc: () => 2 ** 15 - 1, note: '' },
    { v: 65535, calc: () => 2 ** 16 - 1, note: '' },
    { v: 63, calc: () => 2 ** 6 - 1, note: '' },
    { v: 7, calc: () => Math.floor(Math.log2(100)) + 1, note: '' },
    { v: 10, calc: () => Math.floor(Math.log2(1000)) + 1, note: '' }
  ]
});
