/* IN-B12 · Wissen: Jede Tatsache nur einmal */
Lab.deep({
  id: 'IN-B12',
  lead: {
    de: 'Gute Datenbanken speichern jede Tatsache an genau einer Stelle und verbinden Tabellen über eindeutige Nummern. Mit UND, ODER und NICHT findet man darin genau das, was man sucht.',
    zh: '好的数据库把每个事实只存在一处，并用唯一的编号把表格连起来。用“且”“或”“非”就能准确找到想要的内容。',
    en: 'Good databases store every fact in exactly one place and connect tables through unique numbers. With AND, OR and NOT you find in them exactly what you are looking for.'
  },
  seen: {
    de: 'Mia wechselte die Klasse. Mit 6 ausgeliehenen Büchern mussten in der großen Liste 6 Zellen geändert werden, in getrennten Tabellen nur 1.\n\nDer Weg zum Buch „Robotik“: Nummer 2 → Kind 11 → Mia, 7a.\n\n<table><tr><th>Abfrage unter 12 Kindern</th><th>Treffer</th></tr><tr><td>7a</td><td>7</td></tr><tr><td>Schach</td><td>5</td></tr><tr><td>7a UND Schach</td><td>3</td></tr><tr><td>7a ODER Schach</td><td>9</td></tr><tr><td>7a UND NICHT Schach</td><td>4</td></tr></table>',
    zh: 'Mia 换了班级。她借了 6 本书时，大表里要改 6 个格子，分开的表只改 1 个。\n\n找《机器人》的路：编号 2 → 11 号孩子 → Mia，7a。\n\n<table><tr><th>在 12 个孩子中查询</th><th>结果</th></tr><tr><td>7a</td><td>7</td></tr><tr><td>象棋</td><td>5</td></tr><tr><td>7a 且 象棋</td><td>3</td></tr><tr><td>7a 或 象棋</td><td>9</td></tr><tr><td>7a 且非 象棋</td><td>4</td></tr></table>',
    en: 'Mia changed her class. With 6 borrowed books 6 cells had to be changed in the big list, in separate tables only 1.\n\nThe way to the book “Robotics”: number 2 → child 11 → Mia, 7a.\n\n<table><tr><th>query among 12 children</th><th>hits</th></tr><tr><td>7a</td><td>7</td></tr><tr><td>chess</td><td>5</td></tr><tr><td>7a AND chess</td><td>3</td></tr><tr><td>7a OR chess</td><td>9</td></tr><tr><td>7a AND NOT chess</td><td>4</td></tr></table>'
  },
  why: {
    de: '**Was ist an der großen Liste so schlimm?** Sie wiederholt Tatsachen. Wird eine davon vergessen, widerspricht sich die Liste: Einmal steht Mia in der 7a, einmal in der 7b. Der Rechner kann nicht wissen, was stimmt. Und gibt Mia alle Bücher zurück, verschwindet mit der letzten Zeile auch ihre Klasse. Niemand hat sie gelöscht, aber sie ist weg.\n\n**Wie teilt man richtig auf?** Man fragt bei jeder Angabe: Wovon hängt sie ab? Die Klasse hängt vom Kind ab, nicht vom Buch. Also gehört sie zur Tabelle der Kinder. Der Titel hängt vom Buch ab. Für „wer hat was“ gibt es eine eigene Tabelle, die nur Nummern enthält.\n\n**Warum Nummern und nicht Namen?** Zwei Kinder können gleich heißen, und Namen ändern sich. Eine Nummer, die jedes Kind nur einmal bekommt, heißt **Schlüssel**. Steht dieselbe Nummer in einer anderen Tabelle, dient sie dort als Verweis. Gute Datenbanken weigern sich, eine Ausleihe für Kind 99 einzutragen, wenn es kein Kind 99 gibt.\n\n**Kostet das Verknüpfen nicht viel Zeit?** Man muss tatsächlich öfter nachsehen. Dafür legt die Datenbank ein sortiertes Verzeichnis an, einen **Index**. In einer Million sortierter Nummern findet man die richtige nach etwa 20 Vergleichen, weil sich die Suche jedes Mal halbiert.\n\n**Wie rechnet man ODER aus?** Addiert man 7 und 5, sind die drei Kinder aus beiden Gruppen doppelt gezählt. Einmal muss man sie also wieder abziehen: 7 + 5 − 3 = 9. In der Zeichnung mit zwei Kreisen siehst du das sofort: Die Linse in der Mitte gehört zu beiden.\n\n**Warum ist NICHT so tückisch?** „Nicht 7a oder Schach“ kann zweierlei heißen. Bezieht sich das Nicht nur auf 7a oder auf alles? Deshalb setzt man Klammern. Auch „nicht 7a und nicht Schach“ ist etwas anderes als „nicht beides zugleich“. Beim ersten bleiben 3 Kinder übrig, beim zweiten 9.\n\n**Wie fragt man in der Praxis?** Mit einer Sprache wie SQL. Der Satz SELECT name FROM kinder WHERE klasse = \'7a\' bedeutet: Zeige die Namen aus der Tabelle Kinder, bei denen die Klasse 7a ist. Man beschreibt, **was** man will. Den Weg dorthin sucht die Datenbank selbst.\n\n**Was passiert, wenn zwei gleichzeitig zugreifen?** Will jemand das letzte Exemplar ausleihen, während ein anderer dasselbe tut, darf nur einer Erfolg haben. Datenbanken führen zusammengehörige Schritte deshalb ganz oder gar nicht aus.',
    zh: '**大表有什么不好？** 它重复记录事实。漏改一处，表格就自相矛盾：一处写 Mia 在 7a，另一处写在 7b。计算机无从知道哪个对。而且，如果 Mia 把书全还了，她的班级也随最后一行消失。没有人删它，它却没了。\n\n**怎样拆分才对？** 对每条信息都问：它取决于什么？班级取决于孩子，而不是书，所以属于学生表。书名取决于书。“谁借了什么”另有一张表，里面只有编号。\n\n**为什么用编号而不用名字？** 两个孩子可能同名，名字也会改。每个孩子只有一个的编号叫作**主键**。同一个编号出现在另一张表里，就起到指引的作用。如果没有 99 号孩子，好的数据库会拒绝登记 99 号的借阅。\n\n**连接表格不费时间吗？** 确实要多查几次。为此，数据库会建立一个排好序的目录，叫**索引**。在一百万个排好序的编号里，大约比较 20 次就能找到，因为每次都把范围减半。\n\n**“或”怎么算？** 7 加 5，两组都有的三个孩子被数了两次，所以要减去一次：7 + 5 − 3 = 9。看两个圆的图就一目了然：中间的重叠部分同属两边。\n\n**“非”为什么容易出错？** “非 7a 或 象棋”可以有两种意思：非只管 7a，还是管全部？所以要加括号。“非 7a 且 非 象棋”和“不是两者都满足”也不同：前者剩 3 个孩子，后者剩 9 个。\n\n**实际中怎样提问？** 用 SQL 这样的语言。SELECT name FROM kinder WHERE klasse = \'7a\' 的意思是：从 kinder（学生）表中，列出班级为 7a 的人的姓名。你只描述**要什么**，怎样去找由数据库自己决定。\n\n**两个人同时操作会怎样？** 如果两人同时要借最后一本，只能有一人成功。所以数据库对属于一体的几个步骤，要么全部执行，要么一个也不执行。',
    en: '**What is so bad about the big list?** It repeats facts. If one of them is forgotten, the list contradicts itself: in one place Mia is in 7a, in another in 7b. The computer cannot know what is right. And if Mia returns all her books, her class disappears with the last row. Nobody deleted it, but it is gone.\n\n**How do you split correctly?** For every piece of information you ask: what does it depend on? The class depends on the child, not on the book. So it belongs in the table of children. The title depends on the book. For “who has what” there is a table of its own that contains only numbers.\n\n**Why numbers and not names?** Two children can have the same name, and names change. A number that every child gets only once is called a **key**. If the same number stands in another table, it serves as a reference there. Good databases refuse to enter a loan for child 99 if there is no child 99.\n\n**Does linking not cost a lot of time?** You do have to look things up more often. For this the database creates a sorted directory, an **index**. In a million sorted numbers you find the right one after about 20 comparisons because the search is halved each time.\n\n**How do you calculate OR?** If you add 7 and 5, the three children from both groups are counted twice. So you have to subtract them once: 7 + 5 − 3 = 9. In the drawing with two circles you see this at once: the lens in the middle belongs to both.\n\n**Why is NOT so tricky?** “Not 7a or chess” can mean two things. Does the not refer only to 7a or to everything? That is why you use brackets. Also “not 7a and not chess” is different from “not both at once”. In the first case 3 children are left, in the second 9.\n\n**How do you ask in practice?** With a language like SQL. The sentence SELECT name FROM kinder WHERE klasse = \'7a\' means: show the names from the table kinder (children) whose class is 7a. You describe **what** you want. The database finds the way there itself.\n\n**What happens if two people access it at the same time?** If someone wants to borrow the last copy while another does the same, only one may succeed. So databases carry out steps that belong together completely or not at all.'
  },
  formula: {
    intro: { de: 'Treffer bei ODER:', zh: '“或”的结果个数：', en: 'Hits with OR:' },
    eq: { de: 'n(A ODER B) = n(A) + n(B) − n(A UND B)', zh: 'n(A 或 B) = n(A) + n(B) − n(A 且 B)', en: 'n(A OR B) = n(A) + n(B) − n(A AND B)' },
    read: {
      de: 'Beide Gruppen zusammenzählen und die doppelt gezählten einmal abziehen.',
      zh: '两组相加，再减去重复数的部分。',
      en: 'Add both groups and subtract those counted twice once.'
    },
    symbols: [['n(A)', { de: 'Anzahl der Treffer für Bedingung A', zh: '满足条件 A 的个数', en: 'number of hits for condition A' }]],
    example: {
      de: '7 + 5 − 3 = 9 Kinder. Keine der beiden Bedingungen erfüllen 12 − 9 = 3.',
      zh: '7 + 5 − 3 = 9 个孩子。两个条件都不满足的有 12 − 9 = 3 个。',
      en: '7 + 5 − 3 = 9 children. 12 − 9 = 3 fulfil neither condition.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Alles in einer Liste ist übersichtlicher.“', zh: '“全放在一张表里更清楚。”', en: '“Everything in one list is clearer.”' },
      fix: {
        de: 'Zum Ansehen ja. Zum Speichern nicht, weil Wiederholungen früher oder später auseinanderlaufen.',
        zh: '看起来是。但用来存储就不行，因为重复的内容迟早会不一致。',
        en: 'For looking at, yes. For storing, no, because repetitions sooner or later drift apart.'
      }
    },
    {
      claim: { de: '„ODER heißt: das eine oder das andere, aber nicht beides.“', zh: '“或的意思是两者选一，不能都要。”', en: '“OR means one or the other, but not both.”' },
      fix: {
        de: 'In der Informatik gehört beides dazu. Das ausschließende Oder hat einen eigenen Namen: XOR.',
        zh: '在信息学里包括两者都满足。“只能满足一个”另有名称：异或（XOR）。',
        en: 'In computing both is included. The exclusive or has a name of its own: XOR.'
      }
    },
    {
      claim: { de: '„Gelöscht ist gelöscht.“', zh: '“删了就是没了。”', en: '“Deleted is deleted.”' },
      fix: {
        de: 'Oft wird eine Zeile nur als gelöscht markiert, oder es gibt Sicherungskopien.',
        zh: '常常只是做了“已删除”的标记，或者还有备份。',
        en: 'Often a row is only marked as deleted, or there are backup copies.'
      }
    }
  ],
  life: {
    de: '**Online-Laden:** Kunde, Bestellung, Artikel und Lager sind getrennte Tabellen. Darum ändert sich der Preis überall zugleich.\n\n**Suche mit Filtern:** „Schuhe UND Größe 38 UND NICHT rot“ ist eine Datenbankabfrage zum Anklicken.\n\n**Dein Recht:** In der EU darfst du fragen, welche Daten eine Firma über dich hat, und falsche berichtigen lassen.\n\n**Zum Ausprobieren:** Zeichne Tabellen für eine Fußballliga: Mannschaften, Spieler, Spiele. Wohin gehören die Tore?',
    zh: '**网店：** 顾客、订单、商品和库存分在不同的表里，所以改一次价格，各处同时更新。\n\n**带筛选的搜索：** “鞋 且 38 码 且非 红色”，就是用鼠标点出来的数据库查询。\n\n**你的权利：** 在欧盟，你可以询问公司存了你哪些数据，并要求改正错误的内容。\n\n**动手试试：** 为足球联赛画几张表：球队、球员、比赛。进球应该放在哪里？',
    en: '**Online shop:** customer, order, article and stock are separate tables. That is why the price changes everywhere at once.\n\n**Search with filters:** “shoes AND size 38 AND NOT red” is a database query by clicking.\n\n**Your right:** in the EU you may ask which data a company has about you and have wrong ones corrected.\n\n**Try it out:** draw tables for a football league: teams, players, matches. Where do the goals belong?'
  },
  quiz: [
    {
      q: {
        de: '30 Kinder: 18 haben ein Haustier, 12 spielen ein Instrument, 7 beides. Wie viele haben **weder** Haustier **noch** Instrument?',
        zh: '30 个孩子：18 个有宠物，12 个玩乐器，7 个两样都有。**两样都没有**的有几个？',
        en: '30 children: 18 have a pet, 12 play an instrument, 7 both. How many have **neither** a pet **nor** an instrument?'
      },
      options: [{ de: '0', zh: '0', en: '0' }, { de: '7', zh: '7', en: '7' }, { de: '23', zh: '23', en: '23' }],
      answer: 1,
      explain: {
        de: '18 + 12 − 7 = 23 haben mindestens eins, 30 − 23 = 7 nichts davon.',
        zh: '18 + 12 − 7 = 23 个至少有一样，30 − 23 = 7 个一样也没有。',
        en: '18 + 12 − 7 = 23 have at least one, 30 − 23 = 7 none of them.'
      }
    },
    {
      q: { de: 'In welche Tabelle gehört das Rückgabedatum einer Ausleihe?', zh: '一次借阅的归还日期应放在哪张表？', en: 'To which table does the return date of a loan belong?' },
      options: [
        { de: 'zu den Kindern', zh: '学生表', en: 'to the children' },
        { de: 'zu den Büchern', zh: '图书表', en: 'to the books' },
        { de: 'zu den Ausleihen', zh: '借阅表', en: 'to the loans' }
      ],
      answer: 2,
      explain: {
        de: 'Es hängt weder nur vom Kind noch nur vom Buch ab, sondern von dieser einen Ausleihe.',
        zh: '它既不只取决于孩子，也不只取决于书，而是取决于这一次借阅。',
        en: 'It depends neither on the child alone nor on the book alone but on this one loan.'
      }
    },
    {
      q: {
        de: 'Du suchst Filme: „Komödie UND (2025 ODER 2026)“. Welcher passt?',
        zh: '你在找电影：“喜剧 且（2025 或 2026）”。哪一部符合？',
        en: 'You are looking for films: “comedy AND (2025 OR 2026)”. Which one fits?'
      },
      options: [
        { de: 'Komödie von 2026', zh: '2026 年的喜剧', en: 'comedy from 2026' },
        { de: 'Krimi von 2025', zh: '2025 年的侦探片', en: 'crime film from 2025' },
        { de: 'Komödie von 2019', zh: '2019 年的喜剧', en: 'comedy from 2019' }
      ],
      answer: 0,
      explain: {
        de: 'Beide Bedingungen müssen stimmen, und bei den Jahren genügt eines.',
        zh: '两个条件都要满足，年份满足一个即可。',
        en: 'Both conditions must hold, and for the years one is enough.'
      }
    }
  ],
  ledger: [
    { v: 9, calc: () => 7 + 5 - 3, note: '' },
    { v: 4, calc: () => 7 - 3, note: '' },
    { v: 3, calc: () => 12 - 9, note: '' },
    { v: 20, calc: () => Math.ceil(Math.log2(1e6)), note: '' },
    { v: 23, calc: () => 18 + 12 - 7, note: '' },
    { v: 7, calc: () => 30 - 23, note: '' }
  ]
});
