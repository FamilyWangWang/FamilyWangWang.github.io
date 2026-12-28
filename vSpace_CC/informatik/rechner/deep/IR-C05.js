/* IR-C05 · Wissen: Lernen durch Belohnung */
Lab.deep({
  id: 'IR-C05',
  lead: {
    de: 'Beim bestärkenden Lernen bekommt eine Maschine keine richtigen Antworten, nur Punkte. Aus vielen Versuchen baut sie sich eine Tabelle, wie viel jeder Schritt am Ende einbringt.',
    zh: '在强化学习中，机器得不到正确答案，只得到分数。它通过许多次尝试，建立一张表，记下每一步最终能带来多少好处。',
    en: 'In reinforcement learning a machine gets no right answers, only points. From many attempts it builds a table of how much each step brings in the end.'
  },
  seen: {
    de: 'Der Weg, den der Roboter nach dem Üben für den besten hielt:\n\n<table><tr><th>Versuche</th><th>Käse oben rechts</th></tr><tr><td>5</td><td>findet ihn nicht</td></tr><tr><td>20</td><td>7 Schritte</td></tr><tr><td>100</td><td>7 Schritte</td></tr></table>\n\nDann lag der Käse unten rechts:\n\n<table><tr><th>weitere Versuche</th><th>was er tat</th></tr><tr><td>0</td><td>lief am Käse vorbei zum alten Platz</td></tr><tr><td>5</td><td>irrte herum</td></tr><tr><td>20</td><td>4 Schritte zum Käse</td></tr></table>',
    zh: '练习之后，机器人认为最好的路线：\n\n<table><tr><th>尝试次数</th><th>奶酪在右上角</th></tr><tr><td>5</td><td>找不到</td></tr><tr><td>20</td><td>7 步</td></tr><tr><td>100</td><td>7 步</td></tr></table>\n\n后来奶酪移到右下角：\n\n<table><tr><th>又尝试</th><th>它的行为</th></tr><tr><td>0</td><td>从奶酪旁走过，去了老地方</td></tr><tr><td>5</td><td>四处乱走</td></tr><tr><td>20</td><td>4 步走到奶酪</td></tr></table>',
    en: 'The way the robot thought was best after practising:\n\n<table><tr><th>attempts</th><th>cheese top right</th></tr><tr><td>5</td><td>does not find it</td></tr><tr><td>20</td><td>7 steps</td></tr><tr><td>100</td><td>7 steps</td></tr></table>\n\nThen the cheese was at the bottom right:\n\n<table><tr><th>further attempts</th><th>what it did</th></tr><tr><td>0</td><td>walked past the cheese to the old place</td></tr><tr><td>5</td><td>wandered around</td></tr><tr><td>20</td><td>4 steps to the cheese</td></tr></table>'
  },
  why: {
    de: '**Wie erfährt ein Feld weit weg vom Käse, dass es gut ist?** Durch seine Nachbarn. Beim ersten Fund merkt sich nur das letzte Feld vor dem Käse: „Von hier nach oben, das war toll.“ Beim nächsten Mal kommt der Roboter auf das vorletzte Feld und sieht, dass nebenan ein gutes liegt. So sickert der Wert Versuch für Versuch zurück bis zum Start.\n\n**Warum wird das Grün mit der Entfernung blasser?** Eine Belohnung in ferner Zukunft zählt weniger als eine sofort. Bei jedem Schritt bleiben nur 90 % vom Wert übrig. Darum lohnt sich der kürzere Weg mehr als der lange, obwohl an beiden Enden derselbe Käse liegt.\n\n**Warum muss er manchmal Unsinn machen?** Stell dir vor, du isst immer im selben Restaurant, weil es beim ersten Mal gut war. Vielleicht ist das um die Ecke viel besser, aber du erfährst es nie. Fachleute nennen das den Streit zwischen **Erkunden** und **Ausnutzen**. Unser Roboter macht am Anfang jeden zweiten Schritt zufällig, später immer weniger.\n\n**Woher kennt man diese Art zu lernen?** Von Tieren. Ein Hund setzt sich, bekommt ein Leckerli und setzt sich öfter. Auch in deinem Gehirn melden Zellen mit dem Botenstoff **Dopamin**, wenn etwas besser ausgeht als erwartet. Genau diese Überraschung steht auch in der Formel des Roboters.\n\n**Was ist anders als beim neuronalen Netz mit Beispielen?** Dort sagt ein Lehrer zu jedem Bild die richtige Antwort. Hier sagt niemand, welcher Schritt falsch war. Nach 20 Schritten kommt eine Falle, und der Roboter muss selbst herausfinden, woran es lag.\n\n**Geht das auch bei Schach oder Go?** Mit einer Tabelle nicht. Go hat mehr Stellungen, als es Atome im Weltall gibt. Deshalb ersetzt man die Tabelle durch ein neuronales Netz, das die Werte **schätzt**, auch für Stellungen, die es nie gesehen hat. AlphaGo schlug damit 2016 den Koreaner Lee Sedol mit 4 zu 1.\n\n**Woher kamen die vielen Partien?** Das Programm spielte gegen sich selbst. Am Anfang waren beide Seiten gleich schlecht, dann wurden sie gemeinsam besser. Der Nachfolger AlphaZero lernte so in wenigen Stunden Schach, ohne eine einzige Partie von Menschen zu kennen.\n\n**Warum lernen Roboter so langsam laufen?** Weil jeder Sturz Zeit und Teile kostet. Deshalb übt man in einer simulierten Welt, tausendfach gleichzeitig. Danach kommt der echte Boden, und der ist rutschiger als gedacht. Diese Lücke zu schließen ist schwer.\n\n**Was, wenn die Belohnung falsch gewählt ist?** Dann bekommt man genau das, wofür man bezahlt hat. Im Indien der Kolonialzeit soll es Geld für tote Kobras gegeben haben. Da begannen Leute, Kobras zu züchten. Maschinen sind noch wörtlicher als Menschen.\n\n**Steckt das auch in Chatbots?** Ja. Erst lernen sie aus Texten, das nächste Wort vorherzusagen. Danach bewerten Menschen viele Antworten, und mit [[bestaerkendes_lernen|bestärkendem Lernen]] übt das Programm, solche zu geben, die gut ankommen. Das hat auch eine Schattenseite: „Klingt gut“ ist nicht dasselbe wie „stimmt“.\n\n**Versteht der Roboter, was er tut?** In unserem Labor sicher nicht. Er lief am Käse vorbei, weil er keinen Begriff von Käse hat, nur 20 Felder mit je vier Zahlen. Wie viel große Systeme verstehen, darüber streiten Fachleute.',
    zh: '**离奶酪很远的格子怎么知道自己是好的？** 靠邻居。第一次找到奶酪时，只有它前面的那一格记住：“从这里往上走，很棒。”下一次，机器人走到倒数第二格，发现旁边有一个好格子。就这样，好处的数值一次次往回渗透，直到起点。\n\n**为什么离得越远，绿色越淡？** 遥远将来的奖励不如马上到手的值钱。每走一步，数值只剩 90 %。所以短的路比长的路更划算，尽管终点是同一块奶酪。\n\n**为什么它有时要乱走？** 想象你总在同一家餐馆吃饭，因为第一次觉得不错。也许拐角那家好得多，可你永远不会知道。专家把这叫做**探索**与**利用**之间的矛盾。我们的机器人开始时每两步就随机走一步，以后越来越少。\n\n**这种学习方式是从哪里来的？** 来自动物。狗坐下，得到零食，就会更常坐下。在你的大脑里，当结果比预期好时，也有细胞用**多巴胺**这种信使物质报告。机器人的公式里，算的正是这种“意外”。\n\n**和用例子训练的神经网络有什么不同？** 那里有老师给每张图片标出正确答案。这里没有人说哪一步错了。走了 20 步后掉进陷阱，机器人必须自己弄清问题出在哪里。\n\n**象棋或围棋也能这样学吗？** 用表格不行。围棋的局面比宇宙中的原子还多。所以人们用神经网络代替表格，让它**估计**数值，连从没见过的局面也能估计。AlphaGo 就这样在 2016 年以 4 比 1 战胜了韩国棋手李世石。\n\n**那么多棋局从哪里来？** 程序自己和自己下。开始时双方一样差，然后一起进步。后来的 AlphaZero 就这样在几小时内学会了国际象棋，没有看过一盘人类的棋。\n\n**机器人为什么学走路这么慢？** 因为每次摔倒都要花时间、损坏零件。所以先在模拟世界里练，几千个同时练。然后才到真实的地面，而真实的地面比想象的更滑。弥补这个差距很难。\n\n**奖励定错了会怎样？** 那你得到的，正好就是你付钱买的。据说殖民时期的印度曾悬赏收购死眼镜蛇，于是有人开始养眼镜蛇。机器比人更会“按字面意思”办事。\n\n**聊天机器人里也有它吗？** 有。它们先从文字中学习预测下一个词。然后由人给许多回答打分，程序再通过[[bestaerkendes_lernen|强化学习]]练习给出受欢迎的回答。这也有坏处：“听起来好”和“正确”不是一回事。\n\n**机器人明白自己在做什么吗？** 在我们的实验里肯定不明白。它从奶酪旁边走过，因为它根本没有奶酪的概念，只有 20 个格子，每格四个数。大型系统理解多少，专家们还在争论。',
    en: '**How does a square far away from the cheese learn that it is good?** Through its neighbours. At the first find only the last square before the cheese remembers: "Up from here, that was great." Next time the robot comes to the last square but one and sees that there is a good one next door. In this way the value seeps back to the start, attempt by attempt.\n\n**Why does the green get paler with distance?** A reward in the distant future counts less than one right away. With every step only 90 % of the value remains. That is why the shorter way pays more than the long one, although the same cheese lies at both ends.\n\n**Why does it have to do silly things sometimes?** Imagine you always eat at the same restaurant because it was good the first time. Perhaps the one round the corner is much better, but you never find out. Experts call this the conflict between **exploring** and **exploiting**. At the beginning our robot takes every second step at random, later fewer and fewer.\n\n**Where is this way of learning known from?** From animals. A dog sits down, gets a treat and sits down more often. In your brain too, cells use the messenger substance **dopamine** to report when something turns out better than expected. Exactly this surprise is in the robot’s formula as well.\n\n**What is different from the neural network with examples?** There a teacher tells the right answer for every picture. Here nobody says which step was wrong. After 20 steps comes a trap, and the robot has to find out for itself what caused it.\n\n**Does this work for chess or Go too?** Not with a table. Go has more positions than there are atoms in the universe. So the table is replaced by a neural network that **estimates** the values, even for positions it has never seen. With this AlphaGo beat the Korean Lee Sedol by 4 to 1 in 2016.\n\n**Where did all the games come from?** The program played against itself. At the beginning both sides were equally bad, then they got better together. In this way its successor AlphaZero learned chess in a few hours without knowing a single game played by humans.\n\n**Why do robots learn to walk so slowly?** Because every fall costs time and parts. So they practise in a simulated world, thousands at the same time. After that comes the real floor, and it is more slippery than expected. Closing this gap is hard.\n\n**What if the reward is badly chosen?** Then you get exactly what you paid for. In India in colonial times there is said to have been money for dead cobras. So people began to breed cobras. Machines take things even more literally than people.\n\n**Is this in chatbots too?** Yes. First they learn from texts to predict the next word. After that people rate many answers, and with [[bestaerkendes_lernen|reinforcement learning]] the program practises giving ones that go down well. This also has a dark side: "sounds good" is not the same as "is right".\n\n**Does the robot understand what it is doing?** In our lab certainly not. It walked past the cheese because it has no concept of cheese, only 20 squares with four numbers each. How much large systems understand is something experts argue about.'
  },
  formula: {
    intro: { de: 'Nach jedem Schritt wird eine Zahl in der Tabelle verbessert:', zh: '每走一步，表里就有一个数得到改进：', en: 'After every step one number in the table is improved:' },
    eq: {
      de: 'neu = alt + 0,5 · (Lohn + 0,9 · bester Nachbarwert − alt)',
      zh: '新 = 旧 + 0.5 ·（奖励 + 0.9 · 下一格的最大值 − 旧）',
      en: 'new = old + 0.5 · (reward + 0.9 · best value next door − old)'
    },
    read: {
      de: 'In der Klammer steht die Überraschung: Wie viel besser war es als gedacht? Die Hälfte davon wird übernommen.',
      zh: '括号里是“意外”：比原先想的好了多少？取其中一半来修正。',
      en: 'In the brackets is the surprise: how much better was it than expected? Half of it is taken over.'
    },
    symbols: [
      [{ de: 'alt, neu', zh: '旧、新', en: 'old, new' }, { de: 'Wert dieses Schritts von diesem Feld aus', zh: '从这一格走这一步的数值', en: 'value of this step from this square' }],
      ['0,5', { de: 'Lernrate: wie stark man sich umstimmen lässt', zh: '学习率：多大程度上改变看法', en: 'learning rate: how far you let yourself be persuaded' }],
      ['0,9', { de: 'so viel ist eine Belohnung einen Schritt später noch wert', zh: '晚一步得到的奖励还值多少', en: 'how much a reward one step later is still worth' }]
    ],
    example: {
      de: 'Das Feld direkt vor dem Käse, die Tabelle ist noch leer (alt = 0). Der Schritt zum Käse bringt 10.\n\n1. Erster Fund: 0 + 0,5 · (10 − 0) = 5\n\n2. Zweiter Fund: 5 + 0,5 · (10 − 5) = 7,5\n\n3. Dritter Fund: 7,5 + 0,5 · (10 − 7,5) = 8,75\n\nDer Wert nähert sich der 10. Ein Feld weiter zurück ist das Ziel −0,1 + 0,9 · 10 = 8,9, noch eins zurück −0,1 + 0,9 · 8,9 = 7,91.',
      zh: '紧挨奶酪的那一格，表还是空的（旧 = 0）。走向奶酪得 10 分。\n\n1. 第一次找到：0 + 0.5 ·（10 − 0）= 5\n\n2. 第二次：5 + 0.5 ·（10 − 5）= 7.5\n\n3. 第三次：7.5 + 0.5 ·（10 − 7.5）= 8.75\n\n数值逐渐接近 10。再往回一格，目标值是 −0.1 + 0.9 · 10 = 8.9，再往回一格是 −0.1 + 0.9 · 8.9 = 7.91。',
      en: 'The square right before the cheese, the table is still empty (old = 0). The step to the cheese brings 10.\n\n1. First find: 0 + 0.5 · (10 − 0) = 5\n\n2. Second find: 5 + 0.5 · (10 − 5) = 7.5\n\n3. Third find: 7.5 + 0.5 · (10 − 7.5) = 8.75\n\nThe value approaches 10. One square further back the target is −0.1 + 0.9 · 10 = 8.9, one more back −0.1 + 0.9 · 8.9 = 7.91.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Roboter freut sich über den Käse.“', zh: '“机器人得到奶酪会高兴。”', en: '"The robot is pleased about the cheese."' },
      fix: { de: '„Belohnung“ ist nur eine Zahl, die in eine Rechnung eingeht.', zh: '“奖励”只是计算中用到的一个数。', en: '"Reward" is only a number that goes into a calculation.' }
    },
    {
      claim: { de: '„Nach 100 Versuchen kennt er das Labyrinth.“', zh: '“尝试 100 次后，它就认识这个地方了。”', en: '"After 100 attempts it knows the field."' },
      fix: {
        de: 'Er kennt nur, was sich lohnte. Liegt das Ziel woanders, muss er neu lernen.',
        zh: '它只知道什么曾经有好处。目标换了地方，就得重新学。',
        en: 'It knows only what paid off. If the goal is somewhere else, it has to learn anew.'
      }
    },
    {
      claim: { de: '„Zufällige Schritte sind ein Fehler im Programm.“', zh: '“随机走是程序出错。”', en: '"Random steps are a mistake in the program."' },
      fix: {
        de: 'Sie sind Absicht. Ohne sie bleibt er beim ersten halbwegs guten Weg.',
        zh: '那是故意的。没有它们，机器人就会停在第一条还凑合的路上。',
        en: 'They are intended. Without them it sticks to the first halfway good way.'
      }
    },
    {
      claim: { de: '„Mehr Belohnung macht immer klüger.“', zh: '“奖励越多就越聪明。”', en: '"More reward always makes it cleverer."' },
      fix: {
        de: 'Es kommt darauf an, **wofür** es sie gibt. Falsch gesetzte Punkte erziehen zu Tricks.',
        zh: '关键在于**为什么**给奖励。分数设错了，学会的就是耍花招。',
        en: 'What matters is **what** it is given for. Badly placed points teach it to cheat.'
      }
    }
  ],
  life: {
    de: '**Trainiere deine Familie.** Eine Person geht hinaus, die anderen vereinbaren eine Aufgabe, etwa „Licht ausschalten“. Kommt sie der Lösung näher, wird geklatscht. Mehr Hinweise gibt es nicht!\n\n**Lernkarten.** Karten, die du falsch hattest, kommen öfter dran. Auch das ist Lernen aus Erfolg und Misserfolg.\n\n**Videoportale.** Manche Programme bekommen Punkte dafür, dass du lange zusiehst. Nicht dafür, dass es dir danach gut geht. Frag dich, wofür die Maschine belohnt wird.\n\n**Klimaanlagen.** Google ließ eine KI die Kühlung seiner Rechenzentren steuern und sparte dabei rund 40 % der Energie für die Kühlung.',
    zh: '**训练家人。** 一个人出去，其他人商量一个任务，比如“把灯关掉”。那个人越接近答案，大家就越鼓掌。没有别的提示！\n\n**单词卡片。** 答错的卡片更常出现。这也是从成功和失败中学习。\n\n**视频网站。** 有些程序得分的依据是你看了多久，而不是你看完后感觉好不好。问问自己：这台机器是因为什么得到奖励的？\n\n**空调。** 谷歌让 AI 控制数据中心的冷却，节省了大约 40 % 的冷却能耗。',
    en: '**Train your family.** One person goes out, the others agree on a task, such as "switch off the light". When the person gets closer to the solution, everyone claps. There are no further hints!\n\n**Flash cards.** Cards you got wrong come up more often. That too is learning from success and failure.\n\n**Video sites.** Some programs get points for your watching for a long time. Not for your feeling good afterwards. Ask yourself what the machine is rewarded for.\n\n**Air conditioning.** Google let an AI control the cooling of its data centres and saved around 40 % of the energy for cooling.'
  },
  quiz: [
    {
      q: {
        de: 'In der Tabelle steht für einen Schritt der Wert 4. Er bringt den Roboter zum Ziel mit Lohn 10, dort endet der Versuch. Wie lautet der neue Wert bei der Lernrate 0,5?',
        zh: '表里某一步的数值是 4。这一步到达终点，奖励 10，尝试结束。学习率为 0.5 时，新值是多少？',
        en: 'The table gives the value 4 for a step. It takes the robot to the goal with reward 10, where the attempt ends. What is the new value at a learning rate of 0.5?'
      },
      options: [{ de: '14', zh: '14', en: '14' }, { de: '7', zh: '7', en: '7' }, { de: '10', zh: '10', en: '10' }],
      answer: 1,
      explain: { de: '4 + 0,5 · (10 − 4) = 7', zh: '4 + 0.5 ·（10 − 4）= 7', en: '4 + 0.5 · (10 − 4) = 7' }
    },
    {
      q: {
        de: 'Ein Staubsauger-Roboter probiert nie etwas Neues aus. Er hat einmal einen umständlichen Weg zur Ladestation gefunden. Was ist die Folge?',
        zh: '一台扫地机器人从不尝试新东西。它曾经找到一条绕远的路去充电座。结果会怎样？',
        en: 'A robot vacuum cleaner never tries anything new. It once found a roundabout way to the charging station. What is the result?'
      },
      options: [
        { de: 'Er benutzt den umständlichen Weg immer weiter.', zh: '它会一直走那条绕远的路。', en: 'It goes on using the roundabout way.' },
        { de: 'Er findet bald den kürzesten.', zh: '它很快会找到最短的路。', en: 'It soon finds the shortest one.' },
        { de: 'Er vergisst den Weg.', zh: '它会忘记这条路。', en: 'It forgets the way.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Erkunden gibt es keine Verbesserung.', zh: '不探索就不会改进。', en: 'Without exploring there is no improvement.' }
    },
    {
      q: { de: 'Welche Aufgabe passt am besten zum bestärkenden Lernen?', zh: '哪个任务最适合强化学习？', en: 'Which task suits reinforcement learning best?' },
      options: [
        { de: 'alphabetisch sortieren', zh: '按字母顺序排序', en: 'sorting alphabetically' },
        { de: 'zwei Zahlen addieren', zh: '把两个数相加', en: 'adding two numbers' },
        { de: 'lernen, einen Stab auf der Hand zu balancieren', zh: '学会用手掌平衡一根棍子', en: 'learning to balance a stick on a hand' }
      ],
      answer: 2,
      explain: {
        de: 'Man merkt nur am Ende, ob es geklappt hat. Für die anderen beiden kennt man fertige Verfahren.',
        zh: '只有到最后才知道成没成功。另外两个已经有现成的方法。',
        en: 'You only notice in the end whether it worked. For the other two there are ready-made methods.'
      }
    }
  ],
  ledger: [
    { v: 7.5, calc: () => 5 + 0.5 * 5, note: '' },
    { v: 8.75, calc: () => 7.5 + 0.5 * 2.5, note: '' },
    { v: 8.9, calc: () => -0.1 + 0.9 * 10, note: '' },
    { v: 7.91, calc: () => -0.1 + 0.9 * 8.9, note: '' },
    { v: 7, calc: () => 4 + 0.5 * 6, note: '' }
  ]
});
