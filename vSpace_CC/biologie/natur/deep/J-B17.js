/* J-B17 · Wissen: Tiere bestimmen mit einem Schlüssel */
Lab.deep({
  id: 'J-B17',
  lead: {
    de: 'Acht Tiere, sieben Fragen, ein Name. Ein Bestimmungsschlüssel führt mit lauter Ja-Nein-Fragen sicher ans Ziel, wenn man genau hinsieht.',
    zh: '八种动物，七个问题，一个名字。只要看得仔细，检索表就能用一连串是非题把你准确地带到终点。',
    en: 'Eight animals, seven questions, one name. An identification key leads safely to the goal with nothing but yes-no questions, if one looks closely.'
  },
  seen: {
    de: '- **Käfer:** Beine ja, genau 6 ja, Flügel ja, harte Decken ja.\n- **Spinne:** Beine ja, genau 6 nein, genau 8 ja.\n- **Assel:** Beine ja, genau 6 nein, genau 8 nein, mehr als 20 nein. Sie hat 14.\n- **Ameise:** Ein einziges falsches „nein“ bei der Zahl 6 führte zur Assel.\n- **Skorpion:** Der Schlüssel sagte „Spinne“, weil er Skorpione nicht kennt.',
    zh: '- **甲虫：** 有腿，正好 6 条，有翅膀，是硬鞘翅。\n- **蜘蛛：** 有腿，不是 6 条，正好 8 条。\n- **鼠妇：** 有腿，不是 6 条，不是 8 条，不超过 20 条。它有 14 条。\n- **蚂蚁：** 只在“6 条腿”那里答错一个“否”，就走到了鼠妇。\n- **蝎子：** 检索表说是“蜘蛛”，因为它不认识蝎子。',
    en: '- **Beetle:** legs yes, exactly 6 yes, wings yes, hard covers yes.\n- **Spider:** legs yes, exactly 6 no, exactly 8 yes.\n- **Woodlouse:** legs yes, exactly 6 no, exactly 8 no, more than 20 no. It has 14.\n- **Ant:** a single wrong "no" at the number 6 led to the woodlouse.\n- **Scorpion:** the key said "spider" because it does not know scorpions.'
  },
  why: {
    de: '**Warum immer nur zwei Antworten?** Weil man sich dann nicht verirren kann. Zwei Beschreibungen nebeneinander lassen sich gut vergleichen: „6 Beine“ oder „nicht 6 Beine“. Bei fünf Möglichkeiten müsste man alle fünf im Kopf behalten. Solche Schlüssel heißen **dichotom**, das ist griechisch für „zweigeteilt“.\n\n**Warum so wenige Fragen?** Jede gute Frage teilt die Gruppe in zwei Hälften. Aus 8 werden 4, dann 2, dann 1. Mit 10 solchen Fragen kommt man schon auf 1024 Arten. Unser Schlüssel teilt nicht ganz gleichmäßig, deshalb braucht der Käfer 4 Fragen und die Schnecke nur 2.\n\n**Was ist ein gutes Merkmal?** Drei Prüfungen helfen:\n\n- Sieht es **jeder gleich**? Beine zählen ja, „hübsch“ nein.\n- Ist es **bei allen Tieren der Art** so? Zahl der Beine ja, Größe nein, denn Junge sind kleiner.\n- Bleibt es **das ganze Jahr** so? Blattform ja, Blüte nein.\n\n**Warum zählen Farben oft nicht?** Marienkäfer derselben Art können rot mit schwarzen Punkten oder schwarz mit roten Punkten sein. Farbe hilft nur, wenn sie innerhalb der Art kaum schwankt.\n\n**Wie baut man selbst einen Schlüssel?** Schreibe zuerst eine Tabelle: Zeilen für die Tiere, Spalten für Merkmale. Suche ein Merkmal, das die Gruppe etwa halbiert, und schreibe es als erste Frage auf. Mach mit jeder Hälfte genauso weiter, bis überall nur noch ein Tier steht. Zum Schluss gibst du den Schlüssel jemandem, der die Tiere nicht kennt. Wo er oder sie zögert, ist die Frage nicht gut genug.\n\n**Was tun, wenn man unsicher ist?** Beide Wege ausprobieren. Meist passt auf dem falschen Weg bald eine Frage gar nicht mehr. Und am Ende immer Bild und Beschreibung mit dem Tier vergleichen, denn der Schlüssel selbst merkt keinen Fehler.\n\n**Sagt der Schlüssel etwas über Verwandtschaft?** Nicht unbedingt. Regenwurm und Schnecke stehen bei uns nebeneinander, weil beide keine Beine haben. Besonders nah verwandt sind sie deshalb nicht. Ein Schlüssel ordnet nach dem, was man gut sieht, ein Stammbaum nach gemeinsamen Vorfahren.',
    zh: '**为什么每次只有两种回答？** 因为这样不会迷路。两种描述放在一起很好比较：“6 条腿”或“不是 6 条腿”。如果有五种可能，就得同时记住五种。这种检索表叫作**二歧**检索表，意思是“一分为二”。\n\n**为什么只要这么少的问题？** 每个好问题都把这一组分成两半：8 变 4，再变 2，再变 1。10 个这样的问题，就能区分 1024 种。我们的检索表分得不太均匀，所以甲虫要问 4 次，蜗牛只要 2 次。\n\n**什么是好特征？** 用三条来检查：\n\n- **每个人看到的都一样**吗？数腿可以，“好看”不行。\n- **这一种的所有个体**都这样吗？腿的数目可以，大小不行，因为小的还没长大。\n- **一年四季**都这样吗？叶形可以，花不行。\n\n**为什么颜色常常不算数？** 同一种瓢虫可以是红底黑点，也可以是黑底红点。只有同种之内颜色几乎不变时，颜色才有用。\n\n**怎样自己编检索表？** 先列一张表：每行一种动物，每列一个特征。找出能把这一组大致分成两半的特征，写成第一个问题。对每一半照样做下去，直到每处只剩一种动物。最后把检索表交给不认识这些动物的人试用。他或她在哪里犹豫，哪里的问题就还不够好。\n\n**拿不准怎么办？** 两条路都试试。走错的那条上，往往很快就有一个问题完全对不上。最后一定要把图片和描述与动物比较，因为检索表自己发现不了错误。\n\n**检索表能说明亲缘关系吗？** 不一定。在我们的表里，蚯蚓和蜗牛排在一起，是因为它们都没有腿，并不说明它们的亲缘关系特别近。检索表按容易看到的特征来排，进化树按共同祖先来排。',
    en: '**Why always only two answers?** Because then one cannot get lost. Two descriptions side by side are easy to compare: "6 legs" or "not 6 legs". With five possibilities one would have to keep all five in mind. Such keys are called **dichotomous**, which is Greek for "divided in two".\n\n**Why so few questions?** Every good question splits the group into two halves. 8 become 4, then 2, then 1. With 10 such questions one already gets to 1024 species. Our key does not split quite evenly, that is why the beetle needs 4 questions and the snail only 2.\n\n**What is a good feature?** Three tests help:\n\n- Does **everyone see it the same**? Counting legs yes, "pretty" no.\n- Is it so **for all animals of the species**? Number of legs yes, size no, because young ones are smaller.\n- Does it stay so **all year**? Leaf shape yes, flower no.\n\n**Why do colours often not count?** Ladybirds of the same species can be red with black dots or black with red dots. Colour only helps if it hardly varies within the species.\n\n**How does one build a key oneself?** First write a table: rows for the animals, columns for features. Look for a feature that roughly halves the group and write it down as the first question. Go on in the same way with each half until only one animal is left everywhere. At the end give the key to someone who does not know the animals. Where they hesitate, the question is not good enough.\n\n**What to do if one is unsure?** Try both ways. Mostly on the wrong way a question soon does not fit at all. And at the end always compare picture and description with the animal, because the key itself does not notice a mistake.\n\n**Does the key say anything about relationship?** Not necessarily. Earthworm and snail stand side by side in ours because both have no legs. That does not make them especially close relatives. A key sorts by what is easy to see, a family tree by common ancestors.'
  },
  mistakes: [
    {
      claim: { de: '„Spinnen und Asseln sind Insekten.“', zh: '“蜘蛛和鼠妇是昆虫。”', en: '"Spiders and woodlice are insects."' },
      fix: {
        de: 'Insekten haben genau 6 Beine. Spinnen haben 8, Asseln 14.',
        zh: '昆虫正好 6 条腿。蜘蛛有 8 条，鼠妇有 14 条。',
        en: 'Insects have exactly 6 legs. Spiders have 8, woodlice 14.'
      }
    },
    {
      claim: { de: '„Der Schlüssel hat Käfer gesagt, also ist es einer.“', zh: '“检索表说是甲虫，那就一定是。”', en: '"The key said beetle, so it is one."' },
      fix: {
        de: 'Er kennt nur seine eigenen Arten. Zur Kontrolle vergleicht man mit Bild und Beschreibung.',
        zh: '它只认识表里的种类。要再用图片和描述核对一下。',
        en: 'It only knows its own species. As a check one compares with picture and description.'
      }
    },
    {
      claim: { de: '„Ein Hundertfüßer hat 100 Beine.“', zh: '“蜈蚣有 100 条腿。”', en: '"A centipede has 100 legs."' },
      fix: {
        de: 'Der Steinläufer hat 30, 15 Paare. Andere Arten haben mehr, aber bei erwachsenen Tieren ist die Zahl der Paare immer ungerade.',
        zh: '石蜈蚣有 30 条，15 对。别的种类更多，但成年蜈蚣的腿总是奇数对。',
        en: 'The stone centipede has 30, 15 pairs. Other species have more, but in adults the number of pairs is always odd.'
      }
    }
  ],
  life: {
    de: '**Pilze.** Hier kann ein Fehler lebensgefährlich sein. Pilzkundige prüfen viele Merkmale: Lamellen, Stiel, Geruch, Standort. Ein Schlüssel oder eine App allein reicht zum Essen nie.\n\n**Bäume im Winter.** Es gibt Schlüssel nur für Knospen und Rinde. Sie funktionieren, wenn alle Blätter weg sind.\n\n**Gewässer.** Welche Tierchen unter den Steinen eines Baches leben, verrät, wie sauber er ist. Mit einem einfachen Schlüssel messen Schulklassen so die Wasserqualität.\n\n**Technik.** Auch „Drucker geht nicht: Leuchtet die Lampe?“ ist ein Schlüssel. Ärztinnen und Ärzte denken bei einer Diagnose ähnlich.',
    zh: '**蘑菇。** 这里出错可能要命。懂蘑菇的人要检查许多特征：菌褶、菌柄、气味、生长地点。只靠一张检索表或一个应用，绝不能拿来吃。\n\n**冬天的树。** 有专门根据芽和树皮编的检索表，叶子掉光了也能用。\n\n**水体。** 小溪石头下面住着哪些小动物，能说明水有多干净。学校班级用一张简单的检索表就能这样测水质。\n\n**技术。** “打印机不工作：灯亮吗？”也是一种检索表。医生诊断时的思路也差不多。',
    en: '**Mushrooms.** Here a mistake can be deadly. Experts check many features: gills, stem, smell, place. A key or an app alone is never enough for eating.\n\n**Trees in winter.** There are keys just for buds and bark. They work when all the leaves are gone.\n\n**Streams.** Which small animals live under the stones of a stream tells how clean it is. With a simple key school classes measure the water quality in this way.\n\n**Technology.** "Printer does not work: is the light on?" is a key too. Doctors think in a similar way when making a diagnosis.'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Arten kann man mit 5 Ja-Nein-Fragen höchstens unterscheiden?',
        zh: '用 5 个是非问题，最多能区分多少种？',
        en: 'How many species can one tell apart at most with 5 yes-no questions?'
      },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '25', zh: '25', en: '25' }, { de: '32', zh: '32', en: '32' }],
      answer: 2,
      explain: { de: '2 · 2 · 2 · 2 · 2 = 32', zh: '2 × 2 × 2 × 2 × 2 = 32', en: '2 · 2 · 2 · 2 · 2 = 32' }
    },
    {
      q: {
        de: 'Welches Merkmal taugt am wenigsten für einen Schlüssel zu Laubbäumen?',
        zh: '编阔叶树的检索表时，哪个特征最不合适？',
        en: 'Which feature is least suitable for a key to broad-leaved trees?'
      },
      options: [
        { de: 'Blattrand glatt oder gezähnt', zh: '叶缘光滑还是有锯齿', en: 'leaf edge smooth or toothed' },
        { de: 'Baum hoch oder niedrig', zh: '树高还是矮', en: 'tree tall or short' },
        { de: 'Blätter gegenüber oder abwechselnd', zh: '叶子对生还是互生', en: 'leaves opposite or alternate' }
      ],
      answer: 1,
      explain: { de: 'Junge Bäume sind niedrig, egal welche Art es ist.', zh: '小树都矮，不管是哪一种。', en: 'Young trees are short, whatever the species.' }
    },
    {
      q: {
        de: 'Du kommst im Schlüssel zu einer Frage, die auf dein Tier gar nicht passt. Was ist wahrscheinlich?',
        zh: '你在检索表里走到一个完全不适合你那只动物的问题。最可能是怎么回事？',
        en: 'In the key you come to a question that does not fit your animal at all. What is likely?'
      },
      options: [
        {
          de: 'Weiter vorn war eine Antwort falsch, oder die Art fehlt im Schlüssel.',
          zh: '前面有一步答错了，或者表里没有这种动物。',
          en: 'An earlier answer was wrong, or the species is missing from the key.'
        },
        { de: 'Das Tier ist eine neue Art.', zh: '这是一个新物种。', en: 'The animal is a new species.' },
        { de: 'Man rät einfach und geht weiter.', zh: '随便猜一个继续走。', en: 'One simply guesses and goes on.' }
      ],
      answer: 0,
      explain: {
        de: 'Neue Arten gibt es, aber ein eigener Fehler ist viel wahrscheinlicher.',
        zh: '新物种是有的，但自己出错的可能性大得多。',
        en: 'New species exist, but one’s own mistake is much more likely.'
      }
    }
  ],
  ledger: [
    { v: 1024, calc: () => 2 ** 10, note: 'questions' },
    { v: 32, calc: () => 2 ** 5, note: 'quiz' },
    { v: 14, calc: () => 7 * 2, note: 'woodlouse' },
    { v: 30, calc: () => 15 * 2, note: 'centipede' },
    { v: 8, calc: () => 2 ** 3, note: 'animals' }
  ]
});
