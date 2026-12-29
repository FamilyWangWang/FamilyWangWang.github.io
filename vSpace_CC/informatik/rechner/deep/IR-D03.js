/* IR-D03 · Wissen: Aufmerksamkeit in der Sprach-KI */
Lab.deep({
  id: 'IR-D03',
  lead: {
    de: 'Damit eine Sprach-KI ein Wort versteht, muss sie wissen, welche anderen Wörter dazu gehören. Beim Verfahren der [[aufmerksamkeit_ki|Aufmerksamkeit]] vergleicht jedes Wort seinen Frage-Pfeil mit den Schlüssel-Pfeilen aller Wörter. Aus den [[skalarprodukt|Skalarprodukten]] werden Prozente, und mit diesen Anteilen werden die Bedeutungen gemischt.',
    zh: '语言人工智能要理解一个词，就得知道哪些别的词与它有关。在[[aufmerksamkeit_ki]]方法中，每个词用自己的提问箭头去和所有词的钥匙箭头比较。[[skalarprodukt]]被换算成百分比，再按这些比例把含义混合起来。',
    en: 'To understand a word, a language AI has to know which other words belong to it. In the method of [[aufmerksamkeit_ki|attention]] every word compares its question arrow with the key arrows of all words. The [[skalarprodukt|dot products]] become percentages, and the meanings are mixed in these shares.'
  },
  seen: {
    de: 'Worauf „sie“ achtet (Zahlen des Modells):\n\n<table><tr><th>Satzende</th><th>Katze</th><th>jagt</th><th>Maus</th><th>weil</th><th>sie</th><th>letztes Wort</th></tr><tr><td>hungrig</td><td>72 %</td><td>4 %</td><td>5 %</td><td>1 %</td><td>3 %</td><td>15 %</td></tr><tr><td>lecker</td><td>4 %</td><td>4 %</td><td>72 %</td><td>1 %</td><td>3 %</td><td>15 %</td></tr></table>\n\nVergleiche in einem Text:\n\n<table><tr><th>Wörter</th><th>100</th><th>500</th><th>1000</th><th>2000</th></tr><tr><td>Vergleiche</td><td>10 000</td><td>250 000</td><td>1 Million</td><td>4 Millionen</td></tr></table>',
    zh: '“它”在注意谁（模型中的数字）：\n\n<table><tr><th>句尾</th><th>猫</th><th>追</th><th>老鼠</th><th>因为</th><th>它</th><th>最后的词</th></tr><tr><td>饿</td><td>72 %</td><td>4 %</td><td>5 %</td><td>1 %</td><td>3 %</td><td>15 %</td></tr><tr><td>好吃</td><td>4 %</td><td>4 %</td><td>72 %</td><td>1 %</td><td>3 %</td><td>15 %</td></tr></table>\n\n一篇文本中的比较次数：\n\n<table><tr><th>词数</th><th>100</th><th>500</th><th>1000</th><th>2000</th></tr><tr><td>比较</td><td>10 000</td><td>250 000</td><td>100 万</td><td>400 万</td></tr></table>',
    en: 'What “it” attends to (numbers of the model):\n\n<table><tr><th>end of sentence</th><th>cat</th><th>chases</th><th>mouse</th><th>because</th><th>it</th><th>last word</th></tr><tr><td>hungry</td><td>72 %</td><td>4 %</td><td>5 %</td><td>1 %</td><td>3 %</td><td>15 %</td></tr><tr><td>tasty</td><td>4 %</td><td>4 %</td><td>72 %</td><td>1 %</td><td>3 %</td><td>15 %</td></tr></table>\n\nComparisons in a text:\n\n<table><tr><th>words</th><th>100</th><th>500</th><th>1000</th><th>2000</th></tr><tr><td>comparisons</td><td>10,000</td><td>250,000</td><td>1 million</td><td>4 million</td></tr></table>'
  },
  why: {
    de: '**Warum hat jedes Wort drei verschiedene Pfeile?** Stell dir eine Bibliothek vor. Deine **Frage** ist das, was du suchst. Der **Schlüssel** steht auf dem Buchrücken und sagt, wovon das Buch handelt. Der **Wert** ist der Inhalt, den du am Ende mitnimmst. Ein Pronomen wie „sie“ sucht etwas anderes, als es selbst anzubieten hat. Darum braucht es getrennte Pfeile. Die KI berechnet sie aus der Zahlenliste des Wortes, und wie sie das tut, lernt sie durch [[gradient|Gradientenabstieg]].\n\n**Warum nimmt man die e-Funktion?** Skalarprodukte können negativ sein, Anteile nicht. Die [[exponentialfunktion|e-Funktion]] macht aus jeder Zahl eine positive und verstärkt zugleich die Unterschiede: Wer um 1 besser passt, bekommt das 2,7-Fache. Danach teilt man durch die Summe, und alles ergibt zusammen 100 %. Dieser Schritt heißt **Softmax**.\n\n**Warum genügt ein Durchgang nicht?** Ein Satz hat viele Beziehungen auf einmal: Wer tut etwas? Mit wem? Wann? Deshalb arbeiten in jeder Schicht viele Aufmerksamkeiten nebeneinander, die man **Köpfe** nennt. Darüber liegen weitere Schichten, oft Dutzende. Untere achten eher auf Nachbarwörter und Grammatik, obere auf Zusammenhänge über viele Sätze. So klar getrennt wie in einem Lehrbuch ist das aber nicht.\n\n**Woher weiß die KI, in welcher Reihenfolge die Wörter stehen?** Von allein gar nicht. Das Mischen kennt keine Reihenfolge. „Hund beißt Mann“ und „Mann beißt Hund“ wären gleich. Deshalb gibt man jedem Wort seine Platznummer als Zahlenmuster mit.\n\n**Wie entsteht daraus eine Antwort?** Das Modell berechnet für jedes mögliche nächste Wortstück eine Wahrscheinlichkeit. Eines wird ausgewählt und angehängt. Dann beginnt alles von vorn. Beim Schreiben darf jedes Wort nur auf frühere achten, denn spätere gibt es noch nicht.\n\n**Warum war das 2017 eine kleine Revolution?** Frühere Netze lasen einen Text Wort für Wort und vergaßen den Anfang. Mit Aufmerksamkeit ist jedes Wort von jedem anderen nur einen Schritt entfernt. Außerdem kann man alles gleichzeitig rechnen. Eine Gruppe von Forschern bei Google nannte ihren Bauplan **Transformer**. Das T in „GPT“ steht dafür.\n\n**Zeigt die Aufmerksamkeit, was die KI „denkt“?** Nur zum Teil. Man kann die Bögen sichtbar machen, und manche sind verblüffend sinnvoll. Andere hängen an Punkten oder Kommas, ohne dass ein Mensch einen Grund erkennt. Zu verstehen, was in großen Modellen wirklich vorgeht, ist ein eigenes Forschungsgebiet.\n\n**Warum erfindet eine Sprach-KI manchmal etwas?** Beim Training wurde sie dafür belohnt, das nächste Wort gut vorherzusagen. Ein Satz, der flüssig klingt, passt fast immer besser als eine Lücke. Fragt man nach einem Buch, das es nicht gibt, entstehen deshalb leicht ein glaubwürdiger Titel und ein erfundener Name. Man nennt das **Halluzination**. Neuere Systeme suchen vorher in echten Quellen und legen sich die Texte ins Textfenster. Dann kann die Aufmerksamkeit auf geprüfte Sätze zeigen. Das hilft, ist aber keine Garantie. Bei Hausaufgaben gilt also: nachrechnen und nachschlagen. Und wer den Weg selbst gegangen ist, merkt viel schneller, wenn eine Antwort nicht stimmen kann. Eine gute Gewohnheit ist es, die KI nach ihrer Quelle zu fragen und diese dann selbst zu öffnen. Findest du sie nicht, war sie vermutlich erfunden.',
    zh: '**为什么每个词有三支不同的箭头？** 想象一座图书馆。**提问**是你要找的东西。**钥匙**写在书脊上，说明这本书讲什么。**值**是你最后带走的内容。像“它”这样的代词，寻找的和自己能提供的并不一样，所以需要分开的箭头。人工智能由词的数字列表算出这些箭头，而怎样算，是通过[[gradient|梯度下降]]学来的。\n\n**为什么用 e 的指数函数？** 数量积可以是负数，比例却不行。[[exponentialfunktion|指数函数]]把每个数都变成正数，同时放大差别：匹配程度高出 1，得到的就是 2.7 倍。然后除以总和，加起来正好 100 %。这一步叫 **Softmax**。\n\n**为什么做一遍不够？** 一个句子里同时有许多关系：谁在做？和谁？什么时候？所以每一层都有许多注意力并排工作，叫做**头**。上面还有更多层，往往有几十层。较低的层多注意相邻的词和语法，较高的层注意跨越许多句子的联系。不过并不像教科书里分得那么清楚。\n\n**人工智能怎么知道词的顺序？** 它自己根本不知道。混合是不分先后的，“狗咬人”和“人咬狗”会一模一样。所以要把每个词的位置编号变成一组数字，一起交给它。\n\n**回答是怎样产生的？** 模型为每个可能的下一个词片算出概率，选出一个接在后面，然后从头再来。写作时，每个词只能注意前面的词，因为后面的还不存在。\n\n**为什么这在 2017 年是一场小革命？** 以前的网络逐词阅读，读到后面就忘了开头。有了注意力，任何两个词之间都只隔一步，而且一切可以同时计算。谷歌的一组研究者把他们的结构叫做 **Transformer**，“GPT”里的 T 就是它。\n\n**注意力能显示人工智能在“想”什么吗？** 只能显示一部分。这些弧线可以画出来，有些合理得惊人；另一些却连着句号或逗号，人看不出理由。弄清大型模型内部究竟发生了什么，是一个专门的研究领域。\n\n**语言人工智能为什么有时会编造内容？** 训练时，它因为能很好地预测下一个词而得到奖励。读起来流畅的句子，几乎总比留个空白更“合适”。所以如果问一本并不存在的书，就很容易冒出一个可信的书名和一个虚构的作者。这叫**幻觉**。较新的系统会先在真实来源中查找，把文本放进文本窗口，注意力就能指向核实过的句子。这有帮助，但不是保证。所以做作业时要自己验算、查证。自己走过解题过程的人，也更快发现哪个答案不可能对。一个好习惯是问人工智能出处，再亲自打开看看。如果找不到，那出处多半是编的。',
    en: '**Why does every word have three different arrows?** Imagine a library. Your **question** is what you are looking for. The **key** is on the spine of the book and says what the book is about. The **value** is the content that you take with you in the end. A pronoun like “it” is looking for something other than what it has to offer itself. That is why separate arrows are needed. The AI calculates them from the word’s list of numbers, and how it does this it learns by [[gradient|gradient descent]].\n\n**Why is the exponential function used?** Dot products can be negative, shares cannot. The [[exponentialfunktion|exponential function]] turns every number into a positive one and at the same time magnifies the differences: whoever fits better by 1 gets 2.7 times as much. Then one divides by the sum, and everything adds up to 100 %. This step is called **softmax**.\n\n**Why is one pass not enough?** A sentence has many relations at once: who does something? With whom? When? That is why in every layer many attentions work side by side, called **heads**. Above them lie further layers, often dozens. Lower ones attend more to neighbouring words and grammar, upper ones to connections across many sentences. But it is not as clearly separated as in a textbook.\n\n**How does the AI know in which order the words stand?** By itself not at all. Mixing knows no order. “Dog bites man” and “man bites dog” would be the same. That is why every word is given its place number as a pattern of numbers.\n\n**How does an answer arise from this?** The model calculates a probability for every possible next piece of a word. One is chosen and added. Then everything starts again. In writing, every word may attend only to earlier ones, because later ones do not exist yet.\n\n**Why was this a small revolution in 2017?** Earlier networks read a text word by word and forgot the beginning. With attention every word is only one step away from every other. Besides, everything can be calculated at the same time. A group of researchers at Google called their design the **transformer**. The T in “GPT” stands for it.\n\n**Does attention show what the AI is “thinking”?** Only in part. The arcs can be made visible, and some make astonishing sense. Others hang on full stops or commas without a human seeing a reason. Understanding what really goes on in large models is a research field of its own.\n\n**Why does a language AI sometimes make things up?** In training it was rewarded for predicting the next word well. A sentence that sounds fluent almost always fits better than a gap. So if you ask about a book that does not exist, a believable title and an invented name easily arise. This is called **hallucination**. Newer systems first search in real sources and put the texts into the text window. Then attention can point to checked sentences. This helps but is no guarantee. So for homework: recalculate and look things up. And whoever has gone the way themselves notices much sooner when an answer cannot be right. A good habit is to ask the AI for its source and then to open it yourself. If you cannot find it, it was probably made up.'
  },
  formula: {
    intro: { de: 'Vom Skalarprodukt zum Anteil', zh: '从数量积到比例', en: 'From the dot product to the share' },
    eq: { de: 'a = e^(q · k) / S', zh: 'a = e^(q · k) / S', en: 'a = e^(q · k) / S' },
    read: {
      de: 'Der Anteil eines Wortes ist e hoch Frage mal Schlüssel, geteilt durch die Summe dieser Werte für alle Wörter.',
      zh: '一个词的比例等于 e 的“提问乘钥匙”次方，除以所有词的这种值之和。',
      en: 'The share of a word is e to the power of question times key, divided by the sum of these values for all words.'
    },
    symbols: [
      ['a', { de: 'Anteil (Aufmerksamkeit)', zh: '比例（注意力）', en: 'share (attention)' }],
      ['q', { de: 'Frage-Pfeil', zh: '提问箭头', en: 'question arrow' }],
      ['k', { de: 'Schlüssel-Pfeil eines Wortes', zh: '某个词的钥匙箭头', en: 'key arrow of a word' }],
      ['S', { de: 'Summe aller e-Werte', zh: '所有 e 值之和', en: 'sum of all e values' }]
    ],
    example: {
      de: 'Frage q = (1 | 2). Drei Schlüssel: A = (1 | 1), B = (2 | 0), C = (0 | 0).\n\n1. Skalarprodukte: A: 1 + 2 = 3, B: 2 + 0 = 2, C: 0\n\n2. e-Werte: e³ ≈ 20,1, e² ≈ 7,4, e⁰ = 1\n\n3. Summe S ≈ 28,5\n\n4. Anteile: A ≈ 71 %, B ≈ 26 %, C ≈ 4 %\n\nWegen des Rundens ergeben die Anteile zusammen 101 %. Genau gerechnet sind es 100 %.',
      zh: '提问 q = (1 | 2)。三把钥匙：A = (1 | 1)，B = (2 | 0)，C = (0 | 0)。\n\n1. 数量积：A：1 + 2 = 3，B：2 + 0 = 2，C：0\n\n2. e 值：e³ ≈ 20.1，e² ≈ 7.4，e⁰ = 1\n\n3. 总和 S ≈ 28.5\n\n4. 比例：A ≈ 71 %，B ≈ 26 %，C ≈ 4 %\n\n由于四舍五入，加起来是 101 %。精确计算是 100 %。',
      en: 'Question q = (1 | 2). Three keys: A = (1 | 1), B = (2 | 0), C = (0 | 0).\n\n1. Dot products: A: 1 + 2 = 3, B: 2 + 0 = 2, C: 0\n\n2. e values: e³ ≈ 20.1, e² ≈ 7.4, e⁰ = 1\n\n3. Sum S ≈ 28.5\n\n4. Shares: A ≈ 71 %, B ≈ 26 %, C ≈ 4 %\n\nBecause of rounding the shares add up to 101 %. Calculated exactly it is 100 %.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die KI schlägt die Antwort in einer Datenbank nach.“', zh: '“人工智能在数据库里查答案。”', en: '"The AI looks up the answer in a database."' },
      fix: {
        de: 'Sie berechnet Wort für Wort, was wahrscheinlich folgt. Gelerntes steckt verteilt in Milliarden Zahlen.',
        zh: '它一个词一个词地计算接下来可能是什么。学到的东西分散在几十亿个数里。',
        en: 'It calculates word by word what probably follows. What it has learned is spread over billions of numbers.'
      }
    },
    {
      claim: { de: '„Programmierer haben festgelegt, worauf ‚sie‘ achtet.“', zh: '“程序员规定了‘它’该注意谁。”', en: '"Programmers have laid down what ‘it’ attends to."' },
      fix: {
        de: 'Festgelegt ist nur der Rechenweg. Die Pfeile entstehen beim Training aus riesigen Textmengen.',
        zh: '规定的只是计算方法。箭头是用海量文本训练出来的。',
        en: 'Only the way of calculating is laid down. The arrows arise in training on huge amounts of text.'
      }
    },
    {
      claim: {
        de: '„Aufmerksamkeit bedeutet, dass die KI sich konzentriert wie ein Mensch.“',
        zh: '“注意力说明人工智能像人一样在专心。”',
        en: '"Attention means that the AI concentrates like a human."'
      },
      fix: { de: 'Es ist nur ein Name für gewichtete Mittelwerte.', zh: '那只是加权平均的一个名字。', en: 'It is only a name for weighted averages.' }
    },
    {
      claim: { de: '„Die KI merkt sich jedes Gespräch für immer.“', zh: '“人工智能会永远记住每次对话。”', en: '"The AI remembers every conversation for ever."' },
      fix: {
        de: 'Beachten kann sie nur, was gerade in ihrem Textfenster steht. Passt etwas nicht mehr hinein, ist es für sie weg.',
        zh: '它只能注意当前文本窗口里的内容。放不下的，对它来说就不存在了。',
        en: 'It can attend only to what is in its text window at the moment. If something no longer fits in, it is gone for it.'
      }
    }
  ],
  life: {
    de: '**Übersetzen**: Dafür wurde die Aufmerksamkeit zuerst erfunden. Beim Schreiben jedes deutschen Wortes schaut das Programm auf die passenden Wörter im englischen Satz.\n\n**Bilder**: Auch Bilder lassen sich in Kästchen zerlegen, die einander beachten. So erkennen Programme, dass Rad und Lenker zum selben Fahrrad gehören.\n\n**Eiweiße**: Das Programm AlphaFold lässt die Bausteine eines Eiweißes aufeinander achten und sagt so seine räumliche Form voraus. Dafür gab es 2024 einen Nobelpreis.\n\n**Tipp**: Schreib einer KI wichtige Angaben genau hin. Was nicht im Text steht, kann sie nicht beachten.',
    zh: '**翻译**：注意力最初就是为此发明的。写出每个中文词时，程序都会看英文句子里对应的词。\n\n**图像**：图像也可以切成小方块，让它们互相注意。程序由此看出车轮和车把属于同一辆自行车。\n\n**蛋白质**：AlphaFold 让蛋白质的各个组成单元互相注意，从而预测它的立体形状。2024 年它获得了诺贝尔奖。\n\n**小建议**：给人工智能提问时，把重要信息写清楚。文本里没有的，它无法注意到。',
    en: '**Translating**: this is what attention was first invented for. When writing each word, the program looks at the fitting words in the foreign sentence.\n\n**Pictures**: pictures too can be cut into small squares that attend to each other. In this way programs recognise that wheel and handlebar belong to the same bicycle.\n\n**Proteins**: the program AlphaFold lets the building blocks of a protein attend to each other and so predicts its shape in space. There was a Nobel Prize for this in 2024.\n\n**Tip**: write important facts out exactly for an AI. What is not in the text it cannot attend to.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Text wird dreimal so lang. Wie ändert sich die Zahl der Vergleiche?',
        zh: '文本变成原来的三倍长。比较次数怎样变化？',
        en: 'A text becomes three times as long. How does the number of comparisons change?'
      },
      options: [
        { de: 'dreimal so viele', zh: '三倍', en: 'three times as many' },
        { de: 'sechsmal so viele', zh: '六倍', en: 'six times as many' },
        { de: 'neunmal so viele', zh: '九倍', en: 'nine times as many' }
      ],
      answer: 2,
      explain: { de: '3 · 3 = 9', zh: '3 · 3 = 9', en: '3 · 3 = 9' }
    },
    {
      q: {
        de: 'Alle Schlüssel haben mit der Frage dasselbe Skalarprodukt, und es gibt 5 Wörter. Wie viel bekommt jedes?',
        zh: '所有钥匙与提问箭头的数量积都相同，共有 5 个词。每个词得到多少？',
        en: 'All keys have the same dot product with the question, and there are 5 words. How much does each get?'
      },
      options: [{ de: '20 %', zh: '20 %', en: '20 %' }, { de: '100 %', zh: '100 %', en: '100 %' }, { de: '0 %', zh: '0 %', en: '0 %' }],
      answer: 0,
      explain: { de: 'Es wird gleichmäßig verteilt: 100 % / 5.', zh: '平均分配：100 % / 5。', en: 'It is shared out evenly: 100 % / 5.' }
    },
    {
      q: {
        de: 'Ohne Platznummern könnte das Mischen zwei Sätze nicht unterscheiden. Welche?',
        zh: '没有位置编号时，混合无法区分哪两个句子？',
        en: 'Without place numbers mixing could not tell two sentences apart. Which?'
      },
      options: [
        { de: '„Anna ruft Ben“ und „Anna sieht Ben“', zh: '“安娜叫本”和“安娜看见本”', en: '“Anna calls Ben” and “Anna sees Ben”' },
        { de: '„Anna ruft Ben“ und „Ben ruft Anna“', zh: '“安娜叫本”和“本叫安娜”', en: '“Anna calls Ben” and “Ben calls Anna”' },
        { de: '„Anna ruft“ und „Ben ruft“', zh: '“安娜叫”和“本叫”', en: '“Anna calls” and “Ben calls”' }
      ],
      answer: 1,
      explain: {
        de: 'Beide enthalten genau dieselben Wörter, nur in anderer Reihenfolge.',
        zh: '两句的词完全相同，只是顺序不同。',
        en: 'Both contain exactly the same words, only in a different order.'
      }
    }
  ],
  ledger: [
    { v: 72, calc: () => { const p = [4.2, 1.2, 1.6, 0.2, 1, 2.6].map(Math.exp); return 100 * p[0] / p.reduce((a, b) => a + b, 0); }, note: 'rounded' },
    { v: 15, calc: () => { const p = [4.2, 1.2, 1.6, 0.2, 1, 2.6].map(Math.exp); return 100 * p[5] / p.reduce((a, b) => a + b, 0); }, note: 'rounded' },
    { v: 250000, calc: () => 500 ** 2, note: undefined },
    { v: 2.7, calc: () => Math.E, note: 'rounded' },
    { v: 20.1, calc: () => Math.exp(3), note: 'rounded' },
    { v: 7.4, calc: () => Math.exp(2), note: 'rounded' },
    { v: 28.5, calc: () => Math.exp(3) + Math.exp(2) + 1, note: 'rounded' },
    { v: 71, calc: () => 100 * Math.exp(3) / (Math.exp(3) + Math.exp(2) + 1), note: 'rounded' },
    { v: 26, calc: () => 100 * Math.exp(2) / (Math.exp(3) + Math.exp(2) + 1), note: 'rounded' },
    { v: 4, calc: () => 100 / (Math.exp(3) + Math.exp(2) + 1), note: 'rounded' },
    { v: 20, calc: () => 100 / 5, note: undefined }
  ]
});
