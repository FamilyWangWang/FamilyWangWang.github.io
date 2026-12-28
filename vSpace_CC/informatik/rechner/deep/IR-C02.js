/* IR-C02 · Wissen: Neuronale Netze */
Lab.deep({
  id: 'IR-C02',
  lead: {
    de: 'Ein künstliches Neuron rechnet nur eine gewichtete Summe aus. Verbindet man viele davon und lässt sie aus Beispielen lernen, entsteht künstliche Intelligenz. Verstehen im menschlichen Sinn ist das nicht.',
    zh: '一个人工神经元只是算一个加权和。把许多神经元连起来，让它们从例子中学习，就产生了人工智能。但这并不是人类意义上的理解。',
    en: 'An artificial neuron only works out a weighted sum. If you connect many of them and let them learn from examples, artificial intelligence arises. It is not understanding in the human sense.'
  },
  seen: {
    de: '28 Früchte sollten sortiert werden. So lernte das einzelne Neuron:\n\n<table><tr><th>Lernrunden</th><th>Fehler</th></tr><tr><td>0</td><td>18</td></tr><tr><td>1</td><td>15</td></tr><tr><td>5</td><td>8</td></tr><tr><td>10</td><td>0</td></tr></table>\n\nBeim Muster „grün in der Mitte“ mit 44 Punkten blieb ein Neuron immer bei 16 Fehlern. Zwei kamen auf 7, vier Neuronen auf 0.',
    zh: '要分拣 28 个水果。单个神经元的学习过程：\n\n<table><tr><th>学习轮数</th><th>错误数</th></tr><tr><td>0</td><td>18</td></tr><tr><td>1</td><td>15</td></tr><tr><td>5</td><td>8</td></tr><tr><td>10</td><td>0</td></tr></table>\n\n在有 44 个点的“绿色在中间”图案中，一个神经元始终错 16 个，两个神经元错 7 个，四个神经元错 0 个。',
    en: '28 fruits were to be sorted. This is how the single neuron learned:\n\n<table><tr><th>learning rounds</th><th>mistakes</th></tr><tr><td>0</td><td>18</td></tr><tr><td>1</td><td>15</td></tr><tr><td>5</td><td>8</td></tr><tr><td>10</td><td>0</td></tr></table>\n\nWith the pattern "green in the middle" of 44 dots, one neuron always stayed at 16 mistakes. Two got to 7, four neurons to 0.'
  },
  why: {
    de: '**Was hat das mit dem Gehirn zu tun?** Eine Nervenzelle sammelt Signale von vielen anderen. Werden es genug, feuert sie. Das künstliche [[neuron_ki|Neuron]] ahmt diese Idee nach, mehr aber nicht. Es ist eine Rechenvorschrift und keine Zelle.\n\n**Was bedeutet ein Gewicht?** Es sagt, wie wichtig ein Eingang ist. Ein großes Gewicht: Dieser Wert zählt viel. Null: Er ist egal. Negativ: Er spricht dagegen. Bei den Birnen zählte die Höhe dafür und die Breite dagegen.\n\n**Wie lernt das Netz genau?** Es macht eine Vorhersage und vergleicht sie mit der richtigen Antwort. Dann fragt es für jedes Gewicht: Würde der Fehler kleiner, wenn ich es ein wenig vergrößere oder verkleinere? In diese Richtung geht es einen kleinen Schritt. Das ist, als tastest du dich im Nebel einen Berg hinunter: immer dorthin, wo es bergab geht.\n\n**Warum nur kleine Schritte?** Mit zu großen Schritten springt man über das Tal hinweg, und der Fehler wird wieder größer. Mit winzigen dauert es ewig.\n\n**Warum reicht ein Neuron oft nicht?** Es teilt die Welt mit einer geraden Linie. Viele Aufgaben sind krumm: Ein Gesicht erkennt man nicht an einer einzigen Grenze. Neuronen in der Mitte ziehen mehrere Linien, und das letzte fügt sie zusammen.\n\n**Wie erkennt ein Netz eine Katze?** Man hat keine Regel dafür geschrieben. Man zeigt Tausende Bilder. Die ersten Schichten lernen Kanten und Farbflecken, die nächsten Ohren und Augen, die letzten ganze Tiere. Niemand hat das vorher festgelegt.\n\n**Was ist ein Sprachmodell wie ein Chatbot?** Ein riesiges Netz, das gelernt hat, welches Wort-Stück wahrscheinlich als Nächstes kommt. Dafür las es große Teile des Internets. Weil es **wahrscheinliche** Sätze bildet, klingt es auch dann überzeugend, wenn etwas falsch ist.\n\n**Kann man zu viel üben?** Ja. Hat ein Netz wenige Beispiele und viele Neuronen, lernt es sie auswendig. Bei neuen Früchten versagt es dann. Darum prüft man es immer mit Beispielen, die es noch nie gesehen hat. Bei dir ist es ähnlich: Wer nur die Lösungen auswendig lernt, scheitert an der neuen Aufgabe.\n\n**Wer ist schuld, wenn eine KI unfair ist?** Sie übernimmt, was in den Daten steckt. Wurden früher vor allem Männer eingestellt, schlägt sie wieder Männer vor. Menschen wählen die Daten aus und entscheiden, wofür das Netz benutzt wird. Sie bleiben verantwortlich.\n\n**Warum kam der Durchbruch erst um 2012?** Die Idee stammt schon aus den 1950er Jahren. Es fehlten aber viele Beispiele und schnelle Rechner. Grafikkarten für Computerspiele erwiesen sich als ideal, denn sie rechnen Tausende Summen gleichzeitig.\n\n**Was kostet das?** Das Training eines großen Modells braucht so viel Strom wie Tausende Haushalte in einem Jahr. Eine einzelne Antwort braucht dagegen nur wenig.',
    zh: '**这和大脑有什么关系？** 神经细胞从许多别的细胞收集信号，够多了就放电。人工[[neuron_ki|神经元]]只是模仿了这个想法。它是一条计算规则，不是细胞。\n\n**权重是什么意思？** 它表示一个输入有多重要。权重大：这个值很重要。零：无所谓。负数：它是反对的理由。对梨来说，高度是支持，宽度是反对。\n\n**网络究竟怎样学习？** 它先做预测，和正确答案比较。然后对每个权重问：把它调大一点还是调小一点，误差会变小？就朝那个方向走一小步。就像你在雾中摸索着下山：总往低处走。\n\n**为什么只走小步？** 步子太大会跨过山谷，误差又变大；步子太小则永远走不完。\n\n**为什么一个神经元常常不够？** 它用一条直线划分世界。许多任务是弯曲的：靠一条界线认不出一张脸。中间的神经元画出几条线，最后一个把它们拼起来。\n\n**网络怎样认出猫？** 没有人为此写规则，而是给它看成千上万张图片。最前面的几层学会边缘和色块，接下来学会耳朵和眼睛，最后学会整个动物。这些都不是事先规定的。\n\n**聊天机器人那样的语言模型是什么？** 一个巨大的网络，学会了接下来最可能出现哪个词块。为此它读了互联网的很大一部分。因为它造的是**可能性大**的句子，所以即使内容错了，听起来也很有说服力。\n\n**会练习过度吗？** 会。例子少、神经元多，网络就会死记硬背，遇到新水果就不行了。所以总要用它从未见过的例子来检验。你也一样：只背答案的人，碰到新题就做不出来。\n\n**AI 不公平，是谁的错？** 它照搬数据里的东西。如果过去主要录用男性，它就会再次推荐男性。选择数据、决定网络用途的是人，责任仍在人。\n\n**突破为什么到 2012 年左右才出现？** 这个想法 20 世纪 50 年代就有了，但缺少大量例子和快速的计算机。玩游戏用的显卡恰好非常合适，因为它们能同时计算几千个和。\n\n**代价是什么？** 训练一个大模型耗费的电相当于几千户家庭一年的用电。而单独一次回答用电很少。',
    en: '**What does this have to do with the brain?** A nerve cell collects signals from many others. If there are enough, it fires. The artificial [[neuron_ki|neuron]] imitates this idea, but no more than that. It is a rule for calculating and not a cell.\n\n**What does a weight mean?** It says how important an input is. A large weight: this value counts for a lot. Zero: it does not matter. Negative: it speaks against. With the pears, height counted in favour and width against.\n\n**How exactly does the network learn?** It makes a prediction and compares it with the right answer. Then it asks for every weight: would the error get smaller if I made it a little larger or a little smaller? It takes a small step in that direction. It is as if you were feeling your way down a mountain in fog: always to where it goes downhill.\n\n**Why only small steps?** With steps that are too large you jump across the valley, and the error grows again. With tiny ones it takes for ever.\n\n**Why is one neuron often not enough?** It divides the world with a straight line. Many tasks are crooked: you do not recognise a face by a single border. Neurons in the middle draw several lines, and the last one puts them together.\n\n**How does a network recognise a cat?** Nobody has written a rule for it. It is shown thousands of pictures. The first layers learn edges and patches of colour, the next ones ears and eyes, the last ones whole animals. Nobody laid this down beforehand.\n\n**What is a language model such as a chatbot?** A huge network that has learned which piece of a word probably comes next. For this it read large parts of the internet. Because it forms **probable** sentences, it sounds convincing even when something is wrong.\n\n**Can you practise too much?** Yes. If a network has few examples and many neurons, it learns them by heart. Then it fails with new fruits. That is why it is always tested with examples it has never seen. It is similar with you: anyone who only learns the solutions by heart fails at the new problem.\n\n**Who is to blame if an AI is unfair?** It takes over what is in the data. If mainly men were hired in the past, it will suggest men again. People choose the data and decide what the network is used for. They remain responsible.\n\n**Why did the breakthrough come only around 2012?** The idea dates from the 1950s. But many examples and fast computers were lacking. Graphics cards for computer games proved ideal, because they calculate thousands of sums at the same time.\n\n**What does it cost?** Training a large model needs as much electricity as thousands of households in a year. A single answer, by contrast, needs only a little.'
  },
  formula: {
    intro: { de: 'Was ein Neuron rechnet:', zh: '一个神经元计算的是：', en: 'What a neuron calculates:' },
    eq: { de: 'Summe = Gewicht₁ · Eingang₁ + Gewicht₂ · Eingang₂', zh: '总和 = 权重₁ · 输入₁ + 权重₂ · 输入₂', en: 'sum = weight₁ · input₁ + weight₂ · input₂' },
    read: {
      de: 'Multipliziere jeden Eingang mit seinem Gewicht und addiere. Ist die Summe größer als die Schwelle, lautet die Antwort Ja.',
      zh: '把每个输入乘以它的权重再相加。总和大于阈值，回答就是“是”。',
      en: 'Multiply each input by its weight and add. If the sum is larger than the threshold, the answer is yes.'
    },
    symbols: [
      [
        { de: 'Eingang', zh: '输入', en: 'input' },
        { de: 'gemessener Wert, hier Höhe und Breite in cm', zh: '测量值，这里是高度和宽度，单位 cm', en: 'measured value, here height and width in cm' }
      ],
      [{ de: 'Gewicht', zh: '权重', en: 'weight' }, { de: 'Wichtigkeit des Eingangs, wird gelernt', zh: '输入的重要程度，通过学习得到', en: 'importance of the input, is learned' }],
      [
        { de: 'Schwelle', zh: '阈值', en: 'threshold' },
        { de: 'Grenze zwischen Ja und Nein, wird auch gelernt', zh: '“是”与“否”的界线，也通过学习得到', en: 'border between yes and no, is learned too' }
      ]
    ],
    example: {
      de: 'Gewicht der Höhe 1, Gewicht der Breite −1, Schwelle 1. Ja bedeutet Birne.\n\n1. Frucht A: 10 cm hoch, 7 cm breit: 1 · 10 + (−1) · 7 = 3. Das ist größer als 1: Birne.\n\n2. Frucht B: 8 cm hoch, 9 cm breit: 1 · 8 + (−1) · 9 = −1. Das ist kleiner als 1: Apfel.\n\n3. Eine Banane, 18 cm lang und aufrecht gestellt, 4 cm breit: 18 − 4 = 14. Das Neuron ruft: Birne!\n\nDas letzte Beispiel zeigt, warum man einer KI nur bei Dingen trauen darf, die sie gelernt hat.',
      zh: '高度的权重 1，宽度的权重 −1，阈值 1。“是”表示梨。\n\n1. 水果 A：高 10 cm，宽 7 cm：1 · 10 + (−1) · 7 = 3，大于 1：梨。\n\n2. 水果 B：高 8 cm，宽 9 cm：1 · 8 + (−1) · 9 = −1，小于 1：苹果。\n\n3. 一根竖起来的香蕉，高 18 cm，宽 4 cm：18 − 4 = 14。神经元喊道：梨！\n\n最后一个例子说明，为什么只能在 AI 学过的事情上信任它。',
      en: 'Weight of the height 1, weight of the width −1, threshold 1. Yes means pear.\n\n1. Fruit A: 10 cm tall, 7 cm wide: 1 · 10 + (−1) · 7 = 3. That is larger than 1: pear.\n\n2. Fruit B: 8 cm tall, 9 cm wide: 1 · 8 + (−1) · 9 = −1. That is smaller than 1: apple.\n\n3. A banana, 18 cm long and stood upright, 4 cm wide: 18 − 4 = 14. The neuron calls out: pear!\n\nThe last example shows why you may trust an AI only with things it has learned.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die KI hat gesagt, dass es stimmt, also stimmt es.“', zh: '“AI 说是对的，那就是对的。”', en: '"The AI said it is right, so it is right."' },
      fix: {
        de: 'Sie kann sich irren und erfindet manchmal sogar Quellen. Prüfe Wichtiges in einem Buch oder auf einer verlässlichen Seite.',
        zh: '它会出错，有时甚至编造来源。重要的事情要查书或可靠的网站。',
        en: 'It can be mistaken and sometimes even invents sources. Check important things in a book or on a reliable site.'
      }
    },
    {
      claim: { de: '„Ein neuronales Netz wird Zeile für Zeile programmiert.“', zh: '“神经网络是一行一行编程出来的。”', en: '"A neural network is programmed line by line."' },
      fix: {
        de: 'Programmiert wird nur das Lernen. Die Gewichte findet das Netz selbst.',
        zh: '编程的只是学习过程，权重由网络自己找到。',
        en: 'Only the learning is programmed. The network finds the weights itself.'
      }
    },
    {
      claim: { de: '„Mehr Neuronen sind immer besser.“', zh: '“神经元越多越好。”', en: '"More neurons are always better."' },
      fix: { de: 'Ohne genug Beispiele lernt ein großes Netz nur auswendig.', zh: '例子不够时，大网络只会死记硬背。', en: 'Without enough examples a large network only learns by heart.' }
    },
    {
      claim: {
        de: '„Künstliche Intelligenz hat Gefühle, sie schreibt ja so nett.“',
        zh: '“人工智能有感情，它写得那么亲切。”',
        en: '"Artificial intelligence has feelings, after all it writes so nicely."'
      },
      fix: {
        de: 'Freundliche Sätze kamen in den Texten vor, aus denen sie lernte. Ein Hinweis auf Gefühle ist das nicht.',
        zh: '它学习的文本里有友好的句子，这并不能说明它有感情。',
        en: 'Friendly sentences occurred in the texts it learned from. That is no evidence of feelings.'
      }
    }
  ],
  life: {
    de: '**KI um dich herum.** Gesichtserkennung am Handy, Übersetzer, Spamfilter, Videovorschläge: Überall arbeiten gelernte Gewichte.\n\n**Selbst trainieren.** Mit der kostenlosen Seite „Teachable Machine“ kannst du deiner Webcam Handzeichen beibringen. Frag deine Eltern und teste, wann sie sich täuschen lässt.\n\n**Hausaufgaben.** Lass dir von einem Chatbot etwas erklären oder dich abfragen, statt ihn schreiben zu lassen. Sonst lernt nur einer von euch beiden.\n\n**Private Daten.** Schreib keine Namen, Adressen oder Fotos von anderen hinein. Du weißt nicht, wo sie gespeichert werden.',
    zh: '**身边的 AI。** 手机人脸识别、翻译、垃圾邮件过滤、视频推荐：到处都有学来的权重在工作。\n\n**自己训练。** 用免费网站 “Teachable Machine”，你可以教摄像头认手势。先问问父母，再试试它什么时候会上当。\n\n**家庭作业。** 让聊天机器人给你讲解或考考你，而不是替你写。不然你们两个里只有一个在学习。\n\n**个人信息。** 不要输入别人的姓名、地址或照片。你不知道它们会存到哪里。',
    en: '**AI around you.** Face recognition on the phone, translators, spam filters, video suggestions: learned weights are at work everywhere.\n\n**Train one yourself.** With the free site "Teachable Machine" you can teach your webcam hand signs. Ask your parents and test when it can be fooled.\n\n**Homework.** Let a chatbot explain something to you or quiz you instead of having it write. Otherwise only one of you two is learning.\n\n**Private data.** Do not enter names, addresses or photos of other people. You do not know where they are stored.'
  },
  quiz: [
    {
      q: {
        de: 'Gewicht der Höhe 1, Gewicht der Breite −1, Schwelle 1. Eine Frucht ist 7 cm hoch und 7 cm breit. Was sagt das Neuron?',
        zh: '高度的权重 1，宽度的权重 −1，阈值 1。一个水果高 7 cm、宽 7 cm。神经元怎么说？',
        en: 'Weight of the height 1, weight of the width −1, threshold 1. A fruit is 7 cm tall and 7 cm wide. What does the neuron say?'
      },
      options: [{ de: 'Apfel', zh: '苹果', en: 'apple' }, { de: 'Birne', zh: '梨', en: 'pear' }, { de: 'Banane', zh: '香蕉', en: 'banana' }],
      answer: 0,
      explain: { de: '7 − 7 = 0, und 0 ist nicht größer als 1.', zh: '7 − 7 = 0，0 不大于 1。', en: '7 − 7 = 0, and 0 is not larger than 1.' }
    },
    {
      q: {
        de: 'Ein Netz erkennt alle 100 Übungsbilder richtig, aber von 100 neuen nur 55. Was ist passiert?',
        zh: '一个网络把 100 张练习图片全部认对，但 100 张新图片只认对 55 张。发生了什么？',
        en: 'A network recognises all 100 practice pictures correctly but only 55 of 100 new ones. What has happened?'
      },
      options: [
        { de: 'Es hat zu wenig Strom bekommen.', zh: '供电不足。', en: 'It got too little electricity.' },
        { de: 'Die neuen Bilder sind falsch.', zh: '新图片是错的。', en: 'The new pictures are wrong.' },
        { de: 'Es hat die Übungsbilder auswendig gelernt.', zh: '它把练习图片死记硬背了。', en: 'It has learned the practice pictures by heart.' }
      ],
      answer: 2,
      explain: { de: 'Mehr und vielfältigere Beispiele helfen dagegen.', zh: '更多、更多样的例子可以改善这种情况。', en: 'More and more varied examples help against this.' }
    },
    {
      q: {
        de: 'Warum kann ein einzelnes Neuron das Muster „grün in der Mitte, rot rundherum“ nicht lernen?',
        zh: '为什么单个神经元学不会“中间绿、四周红”的图案？',
        en: 'Why can a single neuron not learn the pattern "green in the middle, red all around"?'
      },
      options: [
        { de: 'Es kennt keine Farben.', zh: '它不认识颜色。', en: 'It does not know colours.' },
        { de: 'Es kann nur eine gerade Grenze ziehen.', zh: '它只能画一条直的界线。', en: 'It can draw only one straight border.' },
        { de: 'Es sind zu viele Punkte.', zh: '点太多了。', en: 'There are too many dots.' }
      ],
      answer: 1,
      explain: {
        de: 'Eine einzige gerade Linie kann die Mitte nicht vom Rand trennen.',
        zh: '一条直线无法把中间和四周分开。',
        en: 'A single straight line cannot separate the middle from the edge.'
      }
    }
  ],
  ledger: [{ v: 3, calc: () => 10 - 7, note: '' }, { v: -1, calc: () => 8 - 9, note: '' }, { v: 14, calc: () => 18 - 4, note: '' }]
});
