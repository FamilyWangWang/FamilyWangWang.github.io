/* IR-C11 · Wissen: Wortvektoren und Sprachmodelle */
Lab.deep({
  id: 'IR-C11',
  lead: {
    de: 'Aus Wörtern werden Orte, aus Bedeutung wird Nähe, und aus vielen kleinen Vermutungen über das nächste Wort wird ein Text. Das Prinzip ist einfach. Erstaunlich ist, wie weit es trägt.',
    zh: '词变成位置，含义变成距离，许多次对下一个词的小小猜测，连成一篇文字。原理很简单，令人惊讶的是它能走这么远。',
    en: 'Words become places, meaning becomes nearness, and many small guesses about the next word become a text. The principle is simple. What is astonishing is how far it carries.'
  },
  seen: {
    de: 'Das nächste Wort im Raum: bei Katze der Hund, bei Apfel die Birne. Und gerechnet:\n\n<table><tr><th>Aufgabe</th><th>am nächsten liegt</th></tr><tr><td>König − Mann + Frau</td><td>Königin</td></tr><tr><td>Prinz − Junge + Mädchen</td><td>Prinzessin</td></tr></table>\n\nBeim Schreiben folgte im kleinen Text auf „die Katze“: jagt 3-mal, Punkt 2-mal, und 1-mal, schläft 1-mal. Immer das Häufigste zu nehmen führte nach 4 Wörtern im Kreis.',
    zh: '空间里最近的词：猫旁边是狗，苹果旁边是梨。计算的结果：\n\n<table><tr><th>题目</th><th>最近的词</th></tr><tr><td>国王 − 男人 + 女人</td><td>女王</td></tr><tr><td>王子 − 男孩 + 女孩</td><td>公主</td></tr></table>\n\n写作时，那段小文字里“猫”后面：追 3 次，句号 2 次，“而且”1 次，睡觉 1 次。总取最常见的，4 个词后就开始兜圈子。',
    en: 'The nearest word in space: next to cat the dog, next to apple the pear. And calculated:\n\n<table><tr><th>sum</th><th>nearest is</th></tr><tr><td>king − man + woman</td><td>queen</td></tr><tr><td>prince − boy + girl</td><td>princess</td></tr></table>\n\nIn writing, "the cat" was followed in the small text by: chases 3 times, full stop 2 times, and once, sleeps once. Always taking the most frequent led round in a circle after 4 words.'
  },
  why: {
    de: '**Woher kommen die Plätze der Wörter?** Niemand trägt sie ein. Ein Programm liest sehr viel Text und versucht, ein verdecktes Wort aus seinen Nachbarn zu erraten. Bei jedem Fehler schiebt es die Punkte ein wenig. Wörter, die in ähnliche Lücken passen, rücken so von selbst zusammen.\n\n**Warum genügt es, auf die Umgebung zu schauen?** Lies: „Er goss den Wampel in die Tasse und trank ihn heiß.“ Du hast das Wort nie gehört und weißt trotzdem ungefähr, was es ist. Die Nachbarn verraten viel über die Bedeutung.\n\n**Warum bedeuten Richtungen etwas?** „König“ und „Königin“ stehen in fast denselben Sätzen, nur mit „er“ statt „sie“. Bei „Mann“ und „Frau“ ist es genauso. Der Unterschied ist also in beiden Paaren ähnlich, und ein ähnlicher Unterschied ist im Raum ein ähnlicher Pfeil.\n\n**Warum braucht man Hunderte von Zahlen pro Wort?** Mit drei Zahlen kann man nur wenige Eigenschaften trennen. „Bank“ hat mit Geld zu tun und mit Parks, „Apfel“ mit Obst und mit Computern. Jede weitere Richtung schafft Platz für eine neue Art von Ähnlichkeit.\n\n**Warum schreibt unser kleines Programm so schlecht?** Es schaut nur auf das letzte Wort. Nach „sieht“ weiß es nicht mehr, wer da sieht. Mit den letzten zwei oder drei Wörtern würde es besser. Aber die Tabelle wächst rasend: Bei 10 000 Wörtern gibt es 100 Millionen Paare und eine Billion Dreiergruppen. Die meisten kommen in keinem Buch je vor.\n\n**Wie löst ein [[sprachmodell|Sprachmodell]] das?** Es hat keine Tabelle, sondern ein neuronales Netz. Weil ähnliche Wörter nahe beieinanderliegen, kann es übertragen: Hat es oft „Die Katze schläft“ gelesen, traut es auch dem Hamster das Schlafen zu, selbst wenn dieser Satz nie vorkam.\n\n**Und wie behält es den Überblick?** Für jedes Wort rechnet es aus, welche früheren Wörter gerade wichtig sind. Bei „Die Katze, die gestern so müde war, schläft“ gehört „schläft“ zur Katze, nicht zu gestern. Dieses Gewichten heißt **Aufmerksamkeit**. Es ist der Kern aller heutigen Modelle.\n\n**Warum würfelt man überhaupt?** Wer immer nur das Wahrscheinlichste sagt, klingt eintönig und dreht sich leicht im Kreis. Ein wenig Zufall macht den Text lebendig. Zu viel macht ihn wirr. Diese Einstellung heißt **Temperatur**. Deshalb bekommst du auf dieselbe Frage nicht jedes Mal dieselbe Antwort.\n\n**Warum behaupten solche Programme manchmal Falsches?** Beim Schreiben wählt das Modell, was gut in den Text passt. Meistens ist das Passende auch wahr, denn es hat viel Wahres gelesen. Fehlt ihm aber das Wissen, klingt eine erfundene Jahreszahl genauso passend wie die richtige. Man nennt das **Halluzination**.\n\n**Übernimmt es auch Vorurteile?** Ja. Steht in den gelesenen Texten „Arzt“ meist bei „er“ und „Pflege“ meist bei „sie“, dann zeigen die Pfeile im Raum genau das. Das Programm hat sich das nicht ausgedacht. Es ist ein Spiegel unserer Texte. Darum muss man prüfen, wofür man es einsetzt.\n\n**Versteht es nun, was es schreibt?** Darüber streiten auch Fachleute. Sicher ist: Es hat aus Texten sehr viele Zusammenhänge gelernt und kann damit neue Aufgaben lösen. Sicher ist auch: Es hat nie eine Katze gestreichelt. Beides zusammen erklärt, warum es oft verblüfft und manchmal bei Einfachem danebenliegt.',
    zh: '**词的位置从哪里来？** 没有人填写。程序读大量文字，根据邻居去猜被遮住的词。每猜错一次，就把点挪动一点。能放进相似空格的词，就这样自己靠到了一起。\n\n**为什么看周围就够了？** 读一读：“他把万破倒进杯子，趁热喝了。”这个词你从没听过，却大概知道是什么。邻居透露了很多含义。\n\n**为什么方向有意义？** “国王”和“女王”出现的句子几乎一样，只是“他”换成了“她”。“男人”和“女人”也是如此。两对词的差别相似，而相似的差别在空间里就是相似的箭头。\n\n**为什么每个词要几百个数？** 三个数只能区分很少的特点。“苹果”既和水果有关，又和计算机有关；“杜鹃”既是鸟，又是花。每多一个方向，就能容纳一种新的相似关系。\n\n**我们的小程序为什么写得这么差？** 它只看最后一个词。到了“看见”，就已经不知道是谁在看。如果看最后两三个词，会好一些。但表格会疯长：10 000 个词就有 1 亿个词对，1 万亿个三词组合，其中大多数在任何书里都没出现过。\n\n**[[sprachmodell|语言模型]]怎样解决？** 它没有表格，而是用神经网络。因为相似的词靠得近，它能举一反三：常读到“猫在睡觉”，也就相信仓鼠会睡觉，即使从没见过那句话。\n\n**它怎样把握全局？** 每写一个词，它都会算出前面哪些词此刻重要。在“昨天很累的那只猫睡着了”里，“睡着”属于猫，不属于昨天。这种加权叫做**注意力**，是如今所有模型的核心。\n\n**为什么还要掷骰子？** 总说最可能的词，听起来单调，还容易兜圈子。一点点随机让文字生动，太多就乱了。这个设置叫做**温度**。所以同一个问题，你每次得到的回答不一定相同。\n\n**这类程序为什么有时会说错？** 写作时，模型选的是适合放在文中的词。合适的多半也是真的，因为它读过很多真实的内容。但如果缺少相关知识，编出来的年份听上去和正确的一样合适。这叫做**幻觉**。\n\n**它也会继承偏见吗？** 会。如果读过的文字里，“医生”多半和“他”一起，“护士”多半和“她”一起，空间里的箭头就正是这样。这不是程序编造的，它是我们文字的一面镜子。所以用在什么地方，必须仔细检查。\n\n**那它理解自己写的东西吗？** 专家们也在争论。可以肯定的是：它从文字里学到了大量联系，能用来解决新问题。同样可以肯定：它从没抚摸过一只猫。两者合起来，就能说明它为什么常常令人惊叹，有时却在简单的事上出错。',
    en: '**Where do the places of the words come from?** Nobody enters them. A program reads a great deal of text and tries to guess a covered word from its neighbours. At every mistake it shifts the points a little. In this way words that fit into similar gaps move together by themselves.\n\n**Why is it enough to look at the surroundings?** Read: "They poured the wample into the cup and drank it hot." You have never heard the word and still know roughly what it is. The neighbours betray much about the meaning.\n\n**Why do directions mean something?** "King" and "queen" stand in almost the same sentences, only with "he" instead of "she". With "man" and "woman" it is just the same. So the difference is similar in both pairs, and a similar difference is a similar arrow in space.\n\n**Why do you need hundreds of numbers per word?** With three numbers you can separate only a few properties. "Bank" has to do with money and with rivers, "apple" with fruit and with computers. Every further direction makes room for a new kind of similarity.\n\n**Why does our little program write so badly?** It looks only at the last word. After "sees" it no longer knows who is seeing. With the last two or three words it would get better. But the table grows furiously: with 10,000 words there are 100 million pairs and a million million groups of three. Most of them never occur in any book.\n\n**How does a [[sprachmodell|language model]] solve this?** It has no table but a neural network. Because similar words lie close together, it can transfer: if it has often read "The cat is sleeping", it also believes the hamster capable of sleeping, even if that sentence never occurred.\n\n**And how does it keep track?** For every word it works out which earlier words are important at the moment. In "The cat that was so tired yesterday is sleeping", "sleeping" belongs to the cat, not to yesterday. This weighting is called **attention**. It is the core of all today’s models.\n\n**Why throw dice at all?** Whoever always says only the most probable thing sounds monotonous and easily goes round in circles. A little chance makes the text lively. Too much makes it confused. This setting is called **temperature**. That is why you do not get the same answer to the same question every time.\n\n**Why do such programs sometimes claim false things?** In writing the model chooses what fits well into the text. Mostly what fits is also true, because it has read much that is true. But if it lacks the knowledge, an invented year sounds just as fitting as the right one. This is called a **hallucination**.\n\n**Does it take over prejudices too?** Yes. If in the texts it has read "doctor" mostly stands with "he" and "nurse" mostly with "she", then the arrows in space show exactly that. The program has not made this up. It is a mirror of our texts. That is why you have to check what you use it for.\n\n**Does it understand then what it writes?** Even experts argue about this. What is certain: it has learned very many connections from texts and can solve new tasks with them. What is also certain: it has never stroked a cat. Both together explain why it often amazes and sometimes gets simple things wrong.'
  },
  formula: {
    intro: { de: 'Wie wahrscheinlich ist ein nächstes Wort in unserem Programm?', zh: '在我们的程序里，下一个词的概率是多少？', en: 'How probable is a next word in our program?' },
    eq: {
      de: 'Wahrscheinlichkeit = wie oft das Paar vorkam : wie oft das erste Wort ein Folgewort hatte',
      zh: '概率 = 这对词出现的次数 : 前一个词后面有词的次数',
      en: 'probability = how often the pair occurred : how often the first word had a next word'
    },
    read: {
      de: 'Zähle im Text, was nach dem Wort kam, und nimm den Anteil.',
      zh: '在文本里数这个词后面都是什么，再取比例。',
      en: 'Count in the text what came after the word, and take the share.'
    },
    symbols: [
      [
        { de: 'Paar', zh: '词对', en: 'pair' },
        { de: 'zwei Wörter, die direkt hintereinander stehen', zh: '紧挨着的两个词', en: 'two words that stand directly one after the other' }
      ]
    ],
    example: {
      de: 'Der Text: „ich mag tee . ich mag kuchen . ich trinke tee .“ Was folgt auf „ich“, und wie wahrscheinlich ist der Satz „ich mag tee“?\n\n1. Auf „ich“ folgt 2-mal „mag“ und 1-mal „trinke“: 2 : 3 und 1 : 3\n\n2. Auf „mag“ folgt 1-mal „tee“ und 1-mal „kuchen“: je 1 : 2\n\n3. „ich mag tee“, wenn „ich“ schon dasteht: 2/3 · 1/2 = 1/3\n\n4. „ich trinke kuchen“: „trinke kuchen“ kam nie vor, also 0\n\nDer letzte Satz ist für die Tabelle unmöglich. Ein Netz mit Wörtern als Punkten würde ihm eine kleine Chance geben.',
      zh: '文本：“我 喜欢 茶 。 我 喜欢 蛋糕 。 我 喝 茶 。” “我”后面跟着什么？“我喜欢茶”这句的概率是多少？\n\n1. “我”后面 2 次是“喜欢”，1 次是“喝”：2 : 3 和 1 : 3\n\n2. “喜欢”后面 1 次是“茶”，1 次是“蛋糕”：各 1 : 2\n\n3. 已经有“我”时，写出“我喜欢茶”：2/3 · 1/2 = 1/3\n\n4. “我喝蛋糕”：“喝蛋糕”从没出现过，所以是 0\n\n对表格来说，最后这句不可能出现。把词当作点的网络，则会给它一点点机会。',
      en: 'The text: "i like tea . i like cake . i drink tea ." What follows "i", and how probable is the sentence "i like tea"?\n\n1. "i" is followed 2 times by "like" and 1 time by "drink": 2 : 3 and 1 : 3\n\n2. "like" is followed 1 time by "tea" and 1 time by "cake": 1 : 2 each\n\n3. "i like tea", if "i" is already there: 2/3 · 1/2 = 1/3\n\n4. "i drink cake": "drink cake" never occurred, so 0\n\nFor the table the last sentence is impossible. A network with words as points would give it a small chance.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Programm sucht fertige Sätze aus dem Internet heraus.“', zh: '“程序是从网上找现成的句子。”', en: '"The program picks finished sentences from the internet."' },
      fix: {
        de: 'Es setzt den Text Stück für Stück neu zusammen. Manche Dienste können zusätzlich im Internet suchen, das ist ein eigener Schritt.',
        zh: '它是一段一段重新组成文字的。有些服务还能另外上网搜索，那是单独的一步。',
        en: 'It puts the text together anew piece by piece. Some services can also search the internet, that is a step of its own.'
      }
    },
    {
      claim: { de: '„Nah beieinander heißt gleiche Bedeutung.“', zh: '“靠得近就是意思相同。”', en: '"Close together means the same meaning."' },
      fix: {
        de: 'Auch „heiß“ und „kalt“ liegen nah beieinander, denn sie passen in dieselben Sätze.',
        zh: '“热”和“冷”也靠得很近，因为它们能放进同样的句子。',
        en: '"Hot" and "cold" also lie close together, because they fit into the same sentences.'
      }
    },
    {
      claim: { de: '„Wer sicher klingt, hat recht.“', zh: '“说得肯定就是对的。”', en: '"Whoever sounds certain is right."' },
      fix: {
        de: 'Der Tonfall kommt aus den gelesenen Texten. Er sagt wenig darüber, ob die Aussage stimmt.',
        zh: '语气来自读过的文字，几乎不能说明内容对不对。',
        en: 'The tone comes from the texts it has read. It says little about whether the statement is true.'
      }
    },
    {
      claim: { de: '„Mit Wörtern kann man immer so genau rechnen.“', zh: '“用词总能算得这么准。”', en: '"You can always calculate so precisely with words."' },
      fix: {
        de: 'Unsere Punkte sind dafür ausgesucht. Bei echten Daten klappt es nur bei manchen Paaren.',
        zh: '我们的点是特意选的。用真实数据时，只有一部分词对行得通。',
        en: 'Our points were chosen for it. With real data it works only for some pairs.'
      }
    }
  ],
  life: {
    de: '**Handytastatur.** Tippe „Ich“ und danach immer den mittleren Vorschlag. Nach wie vielen Wörtern dreht sich der Satz im Kreis?\n\n**Selbst zählen.** Nimm eine Seite aus einem Buch und zähle, was auf „der“ folgt. Schreibe die Wörter auf Zettel, so oft, wie sie vorkommen, und ziehe blind.\n\n**Übersetzen.** Die Punktwolken verschiedener Sprachen haben eine ähnliche Form, denn Hunde bellen überall. Übersetzungsprogramme nutzen das.\n\n**Prüfen üben.** Frag ein Sprachmodell nach deinem Heimatort oder deinem Lieblingsbuch. Such drei Aussagen heraus und prüfe sie mit einer anderen Quelle.',
    zh: '**手机输入法。** 输入“我”，然后一直点中间的候选词。多少个词以后句子开始兜圈子？\n\n**自己数。** 拿书中的一页，数数“的”后面都跟着什么。把这些词按出现次数写在纸条上，然后闭眼抽。\n\n**翻译。** 不同语言的点云形状相似，因为哪里的狗都会叫。翻译程序就利用了这一点。\n\n**练习核实。** 向语言模型问问你的家乡或最喜欢的书。挑出三条说法，用别的来源核对。',
    en: '**Phone keyboard.** Type "I" and after that always the middle suggestion. After how many words does the sentence go round in a circle?\n\n**Count yourself.** Take a page from a book and count what follows "the". Write the words on slips of paper as often as they occur, and draw blindly.\n\n**Translating.** The clouds of points of different languages have a similar shape, for dogs bark everywhere. Translation programs use this.\n\n**Practise checking.** Ask a language model about your home town or your favourite book. Pick out three statements and check them with another source.'
  },
  quiz: [
    {
      q: {
        de: 'In einem Text folgt auf „es“ 5-mal „regnet“, 3-mal „schneit“ und 2-mal „ist“. Mit welcher Wahrscheinlichkeit würfelt das Programm „schneit“?',
        zh: '某段文字里，“正在”后面 5 次是“下雨”，3 次是“下雪”，2 次是“刮风”。程序掷出“下雪”的概率是多少？',
        en: 'In a text "it" is followed 5 times by "rains", 3 times by "snows" and 2 times by "is". With which probability does the program throw "snows"?'
      },
      options: [{ de: '30 %', zh: '30 %', en: '30 %' }, { de: '60 %', zh: '60 %', en: '60 %' }, { de: '50 %', zh: '50 %', en: '50 %' }],
      answer: 0,
      explain: { de: '3 von 10 Fällen.', zh: '10 次中的 3 次。', en: '3 of 10 cases.' }
    },
    {
      q: { de: 'Warum liegen „heiß“ und „kalt“ im Raum nah beieinander?', zh: '“热”和“冷”在空间里为什么靠得近？', en: 'Why do "hot" and "cold" lie close together in space?' },
      options: [
        { de: 'Weil sie dasselbe bedeuten.', zh: '因为意思相同。', en: 'Because they mean the same.' },
        { de: 'Weil sie gleich lang sind.', zh: '因为一样长。', en: 'Because they are equally long.' },
        { de: 'Weil sie in ähnlichen Sätzen vorkommen.', zh: '因为出现在相似的句子里。', en: 'Because they occur in similar sentences.' }
      ],
      answer: 2,
      explain: { de: '„Die Suppe ist …“ passt zu beiden.', zh: '“汤很……”两个都能填。', en: '"The soup is …" fits both.' }
    },
    {
      q: {
        de: 'Du stellst einem Sprachmodell zweimal dieselbe Frage und bekommst verschiedene Antworten. Woran liegt das meistens?',
        zh: '你两次问语言模型同样的问题，得到不同的回答。多半是什么原因？',
        en: 'You ask a language model the same question twice and get different answers. What is usually the reason?'
      },
      options: [
        { de: 'Es hat dazwischen alles neu gelernt.', zh: '它中间把一切重新学了一遍。', en: 'It has learned everything anew in between.' },
        { de: 'Die Wörter werden mit etwas Zufall ausgewählt.', zh: '选词时带有一点随机。', en: 'The words are chosen with a little chance.' },
        { de: 'Es wollte dich testen.', zh: '它想考考你。', en: 'It wanted to test you.' }
      ],
      answer: 1,
      explain: { de: 'Wie stark der Zufall wirkt, regelt die Temperatur.', zh: '随机的强弱由温度来调节。', en: 'The temperature controls how strongly chance acts.' }
    }
  ],
  ledger: [
    { v: 100000000, calc: () => 10000 ** 2, note: 'text: 100 million' },
    { v: 1000000000000, calc: () => 10000 ** 3, note: 'text: a million million' },
    { v: 3, calc: () => 1 / (2 / 3 * 1 / 2), note: 'one third' },
    { v: 30, calc: () => 3 / (5 + 3 + 2) * 100, note: '' },
    { v: 7, calc: () => 3 + 2 + 1 + 1, note: 'words after the cat' }
  ]
});
