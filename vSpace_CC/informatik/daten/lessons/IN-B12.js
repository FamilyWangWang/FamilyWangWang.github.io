/* IN-B12 · Datenbanken: Tabellen, die zusammenarbeiten / 数据库：互相配合的表格 / Databases: tables that work together */
Lab.lesson({
  id: 'IN-B12',
  requires: [{ src: 'sims/daten3d.js', module: true }],
  sim: () => Sims.daten3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'eine', art: 'eine', n: 4, locked: ['art', 'n'] },
      text: {
        de: 'Eine Schulbücherei schreibt alle Ausleihen in **eine große Liste**: Buch, Kind, Klasse. Mia hat vier Bücher. Also steht viermal „Mia, 7a“ da.\n\nDas sieht einfach aus. Ärger gibt es, sobald sich etwas **ändert**. Alle Namen und Daten hier sind erfunden.',
        zh: '学校图书馆把所有借阅都记在**一张大表**里：书、孩子、班级。Mia 借了四本书，于是“Mia，7a”出现四次。\n\n看起来很简单。可是一旦有什么**变了**，麻烦就来了。这里的名字和数据都是虚构的。',
        en: 'A school library writes all loans into **one big list**: book, child, class. Mia has four books. So “Mia, 7a” is there four times.\n\nThis looks simple. Trouble comes as soon as something **changes**. All names and data here are made up.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'eine', art: 'eine', n: 6, hide: true, locked: ['art', 'n'] },
      text: {
        de: 'Mia hat **6** Bücher und wechselt von der 7a in die 7b. Wie viele Zellen muss man in der großen Liste ändern?',
        zh: 'Mia 借了 **6** 本书，从 7a 转到 7b。大表里要改多少个格子？',
        en: 'Mia has **6** books and moves from class 7a to 7b. How many cells must be changed in the big list?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '6', zh: '6', en: '6' }, { de: '12', zh: '12', en: '12' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'eine', art: 'eine', n: 6, reset: true },
      text: {
        de: 'Prüfe das und schalte dann auf **getrennte Tabellen** um, wieder mit 6 Büchern.',
        zh: '验证一下，再切换到**分开的表**，仍然是 6 本书。',
        en: 'Check this and then switch to **separate tables**, again with 6 books.'
      },
      goal: s => s.seen.includes('eine:6') && s.seen.includes('drei:6'),
      done: {
        de: 'In der großen Liste sind es 6 Änderungen, in getrennten Tabellen nur **eine**.\n\nDort steht bei jedem Buch nur Mias **Nummer** 11. Ihre Klasse steht genau einmal, in der Tabelle der Kinder. Vergisst man in der großen Liste eine Zelle, ist Mia plötzlich in zwei Klassen zugleich. Regel: **Jede Tatsache nur an einem Ort speichern.**',
        zh: '大表要改 6 处，分开的表只要改**一处**。\n\n在那里，每本书旁只写 Mia 的**编号** 11，她的班级只在学生表里出现一次。如果在大表里漏改了一格，Mia 就突然同时在两个班。规则：**每个事实只存一处。**',
        en: 'In the big list there are 6 changes, in separate tables only **one**.\n\nThere each book only carries Mia\'s **number** 11. Her class appears exactly once, in the table of children. If you forget a cell in the big list, Mia is suddenly in two classes at once. Rule: **store every fact in one place only.**'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'join', b: 2, t: 0, hide: true, locked: ['b', 't'] },
      text: {
        de: 'Jetzt ist alles auf drei Tabellen verteilt. Gesucht: In welcher **Klasse** ist das Buch „Robotik“? Welcher Weg führt zum Ziel?',
        zh: '现在数据分在三张表里。要查：《机器人》这本书在哪个**班**？哪条路能走通？',
        en: 'Now everything is spread over three tables. Wanted: in which **class** is the book “Robotics”? Which way leads to the goal?'
      },
      options: [
        { de: 'Kinder → Bücher → Ausleihe', zh: '学生 → 图书 → 借阅', en: 'children → books → loans' },
        { de: 'Bücher → Kinder', zh: '图书 → 学生', en: 'books → children' },
        { de: 'Bücher → Ausleihe → Kinder', zh: '图书 → 借阅 → 学生', en: 'books → loans → children' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'join', b: 2, t: 0, reset: true },
      text: {
        de: 'Folge dem Weg für „**Robotik**“ bis Schritt 3, danach für ein **anderes** Buch.',
        zh: '沿着《**机器人**》走到第 3 步，然后换**另一本**书。',
        en: 'Follow the way for “**Robotics**” up to step 3, then for **another** book.'
      },
      goal: s => s.seen.includes('b:2') && ['b:1', 'b:3', 'b:4'].some(x => s.seen.includes(x)),
      done: {
        de: 'Robotik: Nummer 2 → Kind 11 → Mia, 7a.\n\nDie Nummern verbinden die Tabellen wie Fäden. Darum muss jede Nummer **eindeutig** sein. Namen taugen dafür nicht: An einer großen Schule gibt es vielleicht drei Mias. Eine Datenbank macht solche Verknüpfungen in Sekundenbruchteilen, auch bei Millionen Zeilen.',
        zh: '《机器人》：编号 2 → 11 号孩子 → Mia，7a。\n\n编号像线一样把表连在一起。所以每个编号必须**唯一**。名字不行：大学校里也许有三个 Mia。即使有几百万行，数据库也能在一眨眼间完成这样的连接。',
        en: 'Robotics: number 2 → child 11 → Mia, 7a.\n\nThe numbers connect the tables like threads. That is why every number must be **unique**. Names are no good for this: at a big school there may be three Mias. A database makes such links in fractions of a second, even with millions of rows.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'filter', f: 'oder', hide: true, locked: ['f'] },
      text: {
        de: 'Von 12 Kindern sind 7 in der 7a und 5 in der Schach-AG, **3 davon beides**. Die Abfrage lautet: „7a **ODER** Schach“. Wie viele Kinder kommen heraus?',
        zh: '12 个孩子中，7 个在 7a，5 个在象棋社，**其中 3 个两者都是**。查询条件是“7a **或** 象棋”。会选出几个？',
        en: 'Of 12 children 7 are in class 7a and 5 in the chess club, **3 of them both**. The query is: “7a **OR** chess”. How many children come out?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '9', zh: '9', en: '9' }, { de: '3', zh: '3', en: '3' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'filter', f: 'kl', reset: true },
      text: { de: 'Probiere **UND**, **ODER** und **UND NICHT**.', zh: '试试**且**、**或**、**且非**。', en: 'Try **AND**, **OR** and **AND NOT**.' },
      goal: s => ['f:und', 'f:oder', 'f:nicht'].every(x => s.seen.includes(x)),
      done: {
        de: 'UND: 3. ODER: 7 + 5 − 3 = 9. Die drei doppelten darf man nur einmal zählen. UND NICHT: 7 − 3 = 4.\n\nIm Alltag ist „oder“ oft anders gemeint: „Eis oder Kuchen“ heißt meist nur eins. In der Informatik schließt ODER **beides** mit ein.',
        zh: '且：3。或：7 + 5 − 3 = 9，重复的三个只能数一次。且非：7 − 3 = 4。\n\n日常说“冰淇淋或蛋糕”，往往只能选一样。在信息学里，“或”**包括**两者都满足的情况。',
        en: 'AND: 3. OR: 7 + 5 − 3 = 9. The three double ones may be counted only once. AND NOT: 7 − 3 = 4.\n\nIn everyday life “or” is often meant differently: “ice cream or cake” mostly means only one. In computing OR **includes** both.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'join', b: 1, t: 3 },
      text: {
        de: 'Hinter fast jeder App steckt so eine Datenbank: Fahrpläne, Online-Läden, Spielstände. Fragen stellt man in einer eigenen Sprache, meist **SQL**.\n\n**Mitdenken:** Weil sich Tabellen so leicht verknüpfen lassen, können auch viele harmlose Angaben zusammen viel über dich verraten. Darum darf eine Firma in der EU nur Daten sammeln, die sie für einen bestimmten Zweck braucht, und du darfst Auskunft verlangen.\n\n**Zum Ausprobieren:** Plane Tabellen für eure Filmsammlung. Welche Tatsache steht wo?',
        zh: '几乎每个应用背后都有这样的数据库：时刻表、网店、游戏存档。提问要用专门的语言，通常是 **SQL**。\n\n**想一想：** 正因为表格很容易连接，许多无害的信息合起来就可能透露你的很多事情。所以在欧盟，公司只能收集为特定目的所需的数据，你也有权要求查看。\n\n**动手试试：** 为家里收藏的电影设计几张表。哪个事实放在哪里？',
        en: 'Behind almost every app there is such a database: timetables, online shops, saved games. Questions are asked in a language of its own, usually **SQL**.\n\n**Think about it:** because tables are so easy to link, many harmless pieces of information together can reveal a lot about you. That is why in the EU a company may only collect data that it needs for a certain purpose, and you may ask for information.\n\n**To try out:** plan tables for your film collection. Which fact goes where?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Laden speichert bei jeder Bestellung die volle Adresse des Kunden. Ein Kunde mit 9 Bestellungen zieht um, alle Einträge sollen stimmen. Wie viele Adressen sind zu ändern?',
            zh: '商店在每笔订单里都存完整地址。一位有 9 笔订单的顾客搬家，所有记录都要改对。要改几个地址？',
            en: 'A shop stores the customer\'s full address with every order. A customer with 9 orders moves, all entries are to be correct. How many addresses must be changed?'
          },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '1', zh: '1', en: '1' }, { de: '18', zh: '18', en: '18' }],
          answer: 0,
          explain: { de: 'Mit einer eigenen Kundentabelle wäre es nur eine.', zh: '如果有单独的顾客表，只需改一个。', en: 'With a separate customer table it would be only one.' }
        },
        {
          q: {
            de: 'Was eignet sich am besten, um Kinder einer Schule in Tabellen eindeutig zu verknüpfen?',
            zh: '要在表格中唯一地标识学校里的孩子，用什么最合适？',
            en: 'What is best suited to link the children of a school uniquely in tables?'
          },
          options: [
            { de: 'der Vorname', zh: '名字', en: 'the first name' },
            { de: 'der Geburtstag', zh: '生日', en: 'the birthday' },
            { de: 'eine eigene Schülernummer', zh: '专门的学号', en: 'a student number of their own' }
          ],
          answer: 2,
          explain: { de: 'Vornamen und Geburtstage können mehrfach vorkommen.', zh: '名字和生日都可能重复。', en: 'First names and birthdays can occur several times.' }
        },
        {
          q: {
            de: '20 Kinder: 11 spielen Fußball, 8 ein Instrument, 4 beides. Wie viele passen zu „Fußball ODER Instrument“?',
            zh: '20 个孩子：11 个踢足球，8 个玩乐器，4 个两样都会。符合“足球 或 乐器”的有几个？',
            en: '20 children: 11 play football, 8 an instrument, 4 both. How many match “football OR instrument”?'
          },
          options: [{ de: '19', zh: '19', en: '19' }, { de: '15', zh: '15', en: '15' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: '11 + 8 − 4 = 15.', zh: '11 + 8 − 4 = 15。', en: '11 + 8 − 4 = 15.' }
        },
        {
          q: {
            de: 'Mit denselben 20 Kindern: Wie viele passen zu „Instrument UND NICHT Fußball“?',
            zh: '同样的 20 个孩子：符合“乐器 且非 足球”的有几个？',
            en: 'With the same 20 children: how many match “instrument AND NOT football”?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }, { de: '12', zh: '12', en: '12' }],
          answer: 0,
          explain: { de: '8 − 4 = 4.', zh: '8 − 4 = 4。', en: '8 − 4 = 4.' }
        }
      ]
    }
  ]
});
