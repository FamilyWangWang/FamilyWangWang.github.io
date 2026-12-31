/* HS-B06 · Der Stein von Rosette: drei Schriften, ein Text / 罗塞塔石碑：三种文字，一篇文章 / The Rosetta stone: three scripts, one text */
Lab.lesson({
  id: 'HS-B06',
  requires: [{ src: 'sims/rosetta3d.js', module: true }],
  sim: () => Sims.rosetta3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stein', feld: 'hiero', locked: ['feld'] },
      text: {
        de: 'Im Juli **1799** reißen französische Soldaten in Ägypten eine alte Mauer ab. Darin steckt ein dunkler Stein voller Zeichen, 112 cm hoch und etwa 760 kg schwer. Leutnant Bouchard erkennt: Das ist etwas Besonderes.\n\nDenn seit rund **1400 Jahren** kann kein Mensch mehr Hieroglyphen lesen. Und hier stehen **drei verschiedene Schriften** untereinander.',
        zh: '**1799 年** 7 月，法国士兵在埃及拆一堵旧墙，墙里露出一块刻满字的深色石头，高 112 cm，重约 760 kg。军官布夏尔看出，这不是普通的石头。\n\n因为大约 **1400 年**来，世上已经没有人能读懂圣书体了。而这块石头上，从上到下刻着**三种不同的文字**。',
        en: 'In July **1799** French soldiers in Egypt pull down an old wall. In it is a dark stone full of signs, 112 cm high and weighing about 760 kg. Lieutenant Bouchard sees that this is something special.\n\nFor about **1400 years** nobody has been able to read hieroglyphs. And here **three different scripts** stand one below the other.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stein', feld: 'hiero', hide: true, locked: ['feld'] },
      text: {
        de: 'Welche der drei Schriften konnten Gelehrte in Europa **1799** schon lesen?',
        zh: '**1799 年**时，欧洲学者已经能读懂三种文字中的哪一种？',
        en: 'Which of the three scripts could scholars in Europe already read in **1799**?'
      },
      options: [
        { de: 'die Hieroglyphen', zh: '圣书体', en: 'the hieroglyphs' },
        { de: 'die demotische Schrift', zh: '世俗体', en: 'the Demotic script' },
        { de: 'die griechische Schrift', zh: '希腊文', en: 'the Greek script' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stein', feld: 'hiero', reset: true },
      text: { de: 'Sieh dir **alle drei** Schriftfelder an.', zh: '把**三个**文字区都看一遍。', en: 'Look at **all three** fields of writing.' },
      goal: s => ['hiero', 'demo', 'grie'].every(x => s.seen.includes('f:' + x)),
      done: {
        de: 'Der griechische Text verrät den Inhalt: Priester ehren im Jahr **196 v. Chr.** den jungen König **Ptolemaios V.** Und er sagt am Ende, dass derselbe Beschluss in allen drei Schriften aufgeschrieben werden soll. Damit hatte man eine Übersetzung in der Hand. Leider ist ausgerechnet der Teil mit den Hieroglyphen am stärksten zerstört.',
        zh: '希腊文说出了内容：**公元前 196 年**，祭司们颂扬年轻的国王**托勒密五世**。文末还写明，这项决议要用三种文字刻下来。这就等于有了一份译文。可惜，偏偏圣书体那部分损坏得最厉害。',
        en: 'The Greek text gives away the content: in the year **196 BC** priests honour the young king **Ptolemy V**. And at the end it says that the same decree is to be written down in all three scripts. So people had a translation in their hands. Unfortunately the part with the hieroglyphs is the most damaged.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zaehl', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Viele glaubten: Jede Hieroglyphe ist ein Bild für ein **ganzes Wort**. **Champollion** zählte nach: im griechischen Text **486 Wörter**, in dem, was von den Hieroglyphen übrig ist, **1419 Zeichen**. Was folgt daraus?',
        zh: '许多人以为：每个圣书体符号是一幅画，代表**一个完整的词**。**商博良**数了数：希腊文有 **486 个词**，而残存的圣书体就有 **1419 个符号**。这说明什么？',
        en: 'Many believed: each hieroglyph is a picture for a **whole word**. **Champollion** counted: **486 words** in the Greek text, **1419 signs** in what is left of the hieroglyphs. What follows from this?'
      },
      options: [
        { de: 'Die Texte haben nichts miteinander zu tun.', zh: '两篇文章毫无关系。', en: 'The texts have nothing to do with each other.' },
        { de: 'Meistens braucht ein Wort mehrere Zeichen.', zh: '一个词大多要用好几个符号。', en: 'Mostly a word needs several signs.' },
        { de: 'Jedes Zeichen steht für einen ganzen Satz.', zh: '每个符号代表一整句话。', en: 'Each sign stands for a whole sentence.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zaehl', n: 1, reset: true },
      text: {
        de: 'Wie viele Zeichen kommen im Durchschnitt auf ein griechisches Wort? Finde die Annahme, die am besten passt.',
        zh: '平均几个符号对应一个希腊文的词？找出最符合的假设。',
        en: 'How many signs come to one Greek word on average? Find the assumption that fits best.'
      },
      goal: s => s.seen.includes('n:3'),
      done: {
        de: 'Rund **drei** Zeichen pro Wort. Also können viele Zeichen keine ganzen Wörter sein. Vielleicht stehen sie für **Laute**, wie unsere Buchstaben? Das muss man prüfen, und am besten geht das mit **Namen**: Ein Name klingt in jeder Sprache ähnlich.',
        zh: '每个词大约**三个**符号。所以很多符号不可能是完整的词。也许它们代表**读音**，像字母一样？这需要检验，最好的办法是用**人名**：同一个名字在各种语言里读音都差不多。',
        en: 'About **three** signs per word. So many signs cannot be whole words. Perhaps they stand for **sounds**, like our letters? That has to be tested, and the best way is with **names**: a name sounds similar in every language.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'name', z: 'l', hide: true, locked: ['z'] },
      text: {
        de: 'Königsnamen stehen in einem Oval, der **Kartusche**. In **P-T-O-L-M-E-S** (Ptolemaios) ist das vierte Zeichen ein liegender **Löwe** (rot). Angenommen, jedes Zeichen steht für einen Laut. An welcher Stelle muss der Löwe dann in **K-L-E-O-P-A-T-R-A** stehen?',
        zh: '国王的名字写在椭圆形的**王名圈**里。在 **P-T-O-L-M-E-S**（托勒密）中，第四个符号是一头趴着的**狮子**（红色）。假设每个符号代表一个音，那么在 **K-L-E-O-P-A-T-R-A**（克娄巴特拉）中，狮子应该在第几个？',
        en: 'Royal names stand in an oval, the **cartouche**. In **P-T-O-L-M-E-S** (Ptolemaios) the fourth sign is a lying **lion** (red). Suppose each sign stands for one sound. At which place must the lion then stand in **K-L-E-O-P-A-T-R-A**?'
      },
      options: [
        { de: 'an der zweiten', zh: '第二个', en: 'the second' },
        { de: 'an der vierten', zh: '第四个', en: 'the fourth' },
        { de: 'an der letzten', zh: '最后一个', en: 'the last' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'name', z: 'm', reset: true },
      text: {
        de: 'Mach die Probe: Finde **drei Zeichen**, die in **beiden** Namen vorkommen.',
        zh: '来检验一下：找出**两个**名字里都有的**三个符号**。',
        en: 'Do the test: find **three signs** that occur in **both** names.'
      },
      goal: s => ['p', 'o', 'l', 'e'].filter(x => s.seen.includes('z:' + x)).length >= 3,
      done: {
        de: 'P, O und L sitzen genau dort, wo man sie erwartet, das E auch, einmal doppelt und einmal einfach. Das kann kein Zufall sein. Nur das **T** passt nicht: Es sind zwei verschiedene Zeichen. Champollion schloss, dass man denselben Laut verschieden schreiben konnte, so wie im Deutschen F und V in „Fisch“ und „Vogel“.',
        zh: 'P、O、L 正好在该在的位置，E 也是，只是一处写两片、一处写一片。这不会是巧合。只有 **T** 对不上：用的是两个不同的符号。商博良推断，同一个音可以有不同的写法，就像汉字里“他”和“她”读音相同。',
        en: 'P, O and L sit exactly where you expect them, the E too, once doubled and once single. That cannot be chance. Only the **T** does not fit: there are two different signs. Champollion concluded that the same sound could be written in different ways, like F and PH in “fish” and “phone”.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'name', z: 'p' },
      text: {
        de: 'Der Name Kleopatra stand nicht auf dem Stein von Rosette, sondern auf einem **Obelisken aus Philae**. Der Brite **Thomas Young** hatte schon vorher Zeichen im Namen Ptolemaios richtig gedeutet. Am 27. September **1822** stellte **Jean-François Champollion** seine Entzifferung in Paris vor. Wie viel er Young verdankte, darüber wird bis heute gestritten.\n\nDie ganze Wahrheit war verwickelter: Hieroglyphen sind eine **Mischung**. Manche Zeichen stehen für Laute, andere für ganze Wörter, wieder andere zeigen nur, worum es geht.\n\nBritische Truppen nahmen den Stein 1801 den Franzosen ab. Seit 1802 steht er im **British Museum**. Ägyptische Fachleute fordern ihn zurück.',
        zh: '“克娄巴特拉”这个名字并不在罗塞塔石碑上，而是在**菲莱岛的一座方尖碑**上。英国人**托马斯·杨**此前已经正确解读了“托勒密”中的一些符号。**1822 年** 9 月 27 日，**让-弗朗索瓦·商博良**在巴黎公布了他的破译。他从杨那里得到多少启发，至今仍有争论。\n\n实际情况更复杂：圣书体是一种**混合**文字。有的符号表音，有的代表整个词，还有的只提示意思的类别。这和汉字的形声字有几分相似。\n\n1801 年，英军从法军手里拿走了石碑。1802 年起，它一直在**大英博物馆**。埃及的学者要求归还。',
        en: 'The name Kleopatra was not on the Rosetta stone but on an **obelisk from Philae**. The Briton **Thomas Young** had already interpreted signs in the name Ptolemaios correctly. On 27 September **1822** **Jean-François Champollion** presented his decipherment in Paris. How much he owed to Young is disputed to this day.\n\nThe whole truth was more complicated: hieroglyphs are a **mixture**. Some signs stand for sounds, others for whole words, and others again only show what kind of thing is meant.\n\nIn 1801 British troops took the stone from the French. Since 1802 it has been in the **British Museum**. Egyptian experts demand its return.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum war der Stein von Rosette so wertvoll für die Forschung?', zh: '罗塞塔石碑为什么对研究这么宝贵？', en: 'Why was the Rosetta stone so valuable for research?' },
          options: [
            { de: 'Er ist aus Gold.', zh: '它是金子做的。', en: 'It is made of gold.' },
            { de: 'Er trägt denselben Inhalt auch in einer lesbaren Schrift.', zh: '同样的内容还有一种能读懂的文字。', en: 'It carries the same content also in a readable script.' },
            { de: 'Er ist der älteste Text der Welt.', zh: '它是世界上最古老的文字。', en: 'It is the oldest text in the world.' }
          ],
          answer: 1,
          explain: { de: 'Der griechische Text war die bekannte Seite des Rätsels.', zh: '希腊文就是谜题中已知的那一半。', en: 'The Greek text was the known side of the puzzle.' }
        },
        {
          q: { de: 'Warum eignen sich Königsnamen besonders gut als Einstieg?', zh: '为什么从国王的名字入手特别合适？', en: 'Why are royal names especially good as a way in?' },
          options: [
            {
              de: 'Sie klingen in verschiedenen Sprachen ähnlich und stehen in einer Kartusche.',
              zh: '它们在不同语言里读音相近，还写在王名圈里。',
              en: 'They sound similar in different languages and stand in a cartouche.'
            },
            { de: 'Sie sind immer die längsten Wörter.', zh: '它们总是最长的词。', en: 'They are always the longest words.' },
            { de: 'Sie werden nie abgekürzt.', zh: '它们从不缩写。', en: 'They are never shortened.' }
          ],
          answer: 0,
          explain: { de: 'Man weiß, wo man suchen muss, und welche Laute zu erwarten sind.', zh: '知道该看哪里，也知道该有哪些音。', en: 'You know where to look and which sounds to expect.' }
        },
        {
          q: {
            de: 'Ein Zeichen steht in PTOLMES an erster Stelle. Jedes Zeichen soll einen Laut bedeuten. Wo steht es in KLEOPATRA?',
            zh: '某个符号在 PTOLMES 里排第一。假设每个符号表示一个音，它在 KLEOPATRA 里排第几？',
            en: 'A sign stands at the first place in PTOLMES. Each sign is supposed to mean one sound. Where does it stand in KLEOPATRA?'
          },
          options: [
            { de: 'an erster Stelle', zh: '第一', en: 'at the first place' },
            { de: 'an siebter Stelle', zh: '第七', en: 'at the seventh place' },
            { de: 'an fünfter Stelle', zh: '第五', en: 'at the fifth place' }
          ],
          answer: 2,
          explain: { de: 'Es ist das P: K-L-E-O-P.', zh: '它是 P：K-L-E-O-P。', en: 'It is the P: K-L-E-O-P.' }
        },
        {
          q: { de: 'Was sind Hieroglyphen nach heutigem Wissen?', zh: '按今天的认识，圣书体是什么样的文字？', en: 'What are hieroglyphs according to today’s knowledge?' },
          options: [
            { de: 'eine reine Bilderschrift, ein Bild pro Wort', zh: '纯图画文字，一幅画一个词', en: 'a pure picture script, one picture per word' },
            { de: 'ein reines Alphabet', zh: '纯字母文字', en: 'a pure alphabet' },
            { de: 'eine Mischung aus Laut-, Wort- und Deutzeichen', zh: '表音、表词和表意类别的符号混合在一起', en: 'a mixture of signs for sounds, words and categories' }
          ],
          answer: 2,
          explain: { de: 'Beide einfachen Vermutungen waren nur ein Teil der Wahrheit.', zh: '两种简单的猜想都只说对了一部分。', en: 'Both simple guesses were only part of the truth.' }
        }
      ]
    }
  ]
});
