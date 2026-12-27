/* P-C09 · Wissen: Wie viele Fische sind im Teich? */
Lab.deep({
  id: 'P-C09',
  lead: {
    de: 'Man kann eine Menge schätzen, ohne sie zu zählen. Es genügt, ein paar Tiere zu markieren, freizulassen und später nachzusehen, wie viele davon man wiederfindet.',
    zh: '不用数，也能估计总数。只要给一些动物做上标记、放走，以后再看能找回多少。',
    en: 'You can estimate a number without counting. It is enough to mark a few animals, release them and see later how many of them you find again.'
  },
  seen: {
    de: 'In einem trüben Teich waren 40 Fische rot markiert. Du hast mehrmals 50 Fische gefangen und jedes Mal die roten gezählt. Aus der Zahl der roten wurde ein Schätzwert.\n\n<table><tr><th>Fang</th><th>rote unter 50</th><th>Schätzwert für N</th></tr><tr><td>1</td><td>5</td><td>400</td></tr><tr><td>2</td><td>9</td><td>222</td></tr><tr><td>3</td><td>10</td><td>200</td></tr><tr><td>4</td><td>7</td><td>286</td></tr><tr><td>5</td><td>11</td><td>182</td></tr></table>\n\nMit 80 markierten Fischen und Fängen von je 100 lagen die ersten acht Schätzwerte viel enger zusammen, zwischen 229 und 296.\n\nAls das Wasser klar wurde, kam die Wahrheit heraus: Es waren 250 Fische.',
    zh: '在浑浊的池塘里，有 40 条鱼涂了红色标记。你几次各捞 50 条鱼，每次数出红色的条数，由此得到一个估计值。\n\n<table><tr><th>第几次</th><th>50 条中红色的</th><th>N 的估计值</th></tr><tr><td>1</td><td>5</td><td>400</td></tr><tr><td>2</td><td>9</td><td>222</td></tr><tr><td>3</td><td>10</td><td>200</td></tr><tr><td>4</td><td>7</td><td>286</td></tr><tr><td>5</td><td>11</td><td>182</td></tr></table>\n\n标记 80 条、每次捞 100 条时，前八个估计值集中得多，在 229 和 296 之间。\n\n水变清以后，真相出来了：一共 250 条鱼。',
    en: 'In a murky pond 40 fish were marked red. You caught 50 fish several times and counted the red ones each time. The number of red ones gave an estimate.\n\n<table><tr><th>catch</th><th>red among 50</th><th>estimate of N</th></tr><tr><td>1</td><td>5</td><td>400</td></tr><tr><td>2</td><td>9</td><td>222</td></tr><tr><td>3</td><td>10</td><td>200</td></tr><tr><td>4</td><td>7</td><td>286</td></tr><tr><td>5</td><td>11</td><td>182</td></tr></table>\n\nWith 80 marked fish and catches of 100 each, the first eight estimates were much closer together, between 229 and 296.\n\nWhen the water became clear, the truth came out: there were 250 fish.'
  },
  why: {
    de: '**Warum verrät ein kleiner Fang etwas über den ganzen Teich?** Haben sich die roten Fische gut verteilt, ist jeder Fang wie ein kleines Abbild des Teichs. Ist im Teich jeder sechste Fisch rot, dann ist auch im Netz ungefähr jeder sechste rot. Den Anteil im Netz kannst du zählen. Und wie viele rote es im Teich gibt, weißt du auch, denn du hast sie selbst markiert.\n\n**Wie wird daraus eine Zahl?** Sind im Netz 10 von 50 rot, ist das ein Fünftel. Dann sind die 40 markierten Fische ungefähr ein Fünftel aller Fische. Fünfmal 40 sind 200. Mehr steckt in der Formel nicht.\n\n**Ein Vergleich:** Du rührst eine Suppe um und probierst einen Löffel. Schmeckt er salzig, ist die ganze Suppe salzig. Du musst nicht den Topf leeren. Wichtig ist nur, dass vorher gut umgerührt wurde. Beim Teich übernimmt das Schwimmen der Fische das Umrühren.\n\n**Warum schwanken die Schätzwerte so stark?** Unter 50 Fischen sind im Durchschnitt 8 rote zu erwarten. Es können aber leicht 5 oder 11 sein, das ist Zufall. Weil durch r geteilt wird, macht eine kleine Änderung viel aus: 2000 : 5 = 400, aber 2000 : 11 ≈ 182. Fängst du nur sehr wenige rote, ist der Schätzwert fast wertlos. Findest du gar keinen, kannst du nichts ausrechnen. Du weißt dann nur: Es sind wohl viele Fische.\n\n**Warum helfen größere Zahlen?** Mit 80 markierten Fischen und einem Fang von 100 erwartet man 32 rote statt 8. Ein paar mehr oder weniger fallen dann kaum ins Gewicht: 28 statt 32 ist nur ein Achtel daneben. Bei 8 erwarteten sind 4 zu wenig schon die Hälfte.\n\n**Was kann schiefgehen?** Tiere, die einmal gefangen wurden, sind manchmal vorsichtiger. Dann findet man zu wenige rote und schätzt zu viele Fische. Manche Tiere gehen dagegen gern in die Falle, weil es dort Futter gab. Dann findet man zu viele rote und schätzt zu wenige. Auch darf niemand geboren werden, sterben oder wegschwimmen, während man wartet. Deshalb wartet man lange genug zum Mischen, aber nicht monatelang.\n\n**Warum fängt man nicht einfach alle Fische?** Das wäre genau, aber teuer und für die Tiere schlecht. Man müsste den Teich leeren. Eine Schätzung mit zwei Fängen kostet einen Vormittag, und danach schwimmen alle Fische wieder. Oft genügt es zu wissen, ob es eher 200 oder eher 2000 sind.\n\n**Wie viele Tiere sollte man markieren?** So viele, dass man beim zweiten Mal sicher einige davon wiederfindet. Als grobe Regel sollten es mindestens 10 markierte im zweiten Fang sein. In einem großen See mit einer Million Fischen reichen 40 markierte deshalb niemals aus.',
    zh: '**为什么一小网鱼能说明整个池塘？** 如果红鱼分布均匀，每一网就像池塘的缩影。如果池塘里每六条鱼有一条是红的，网里大约也是六分之一。网里的比例可以数出来。池塘里有多少条红鱼你也知道，因为是你自己标记的。\n\n**怎样由此得到一个数？** 网里 50 条中有 10 条红的，占五分之一。那么 40 条有标记的鱼大约是全部的五分之一。40 的五倍是 200。公式里就只有这点内容。\n\n**打个比方：** 把汤搅匀，尝一勺。这一勺咸，整锅就咸，不用把锅喝光。关键是事先要搅匀。在池塘里，鱼游来游去就等于搅拌。\n\n**为什么估计值波动这么大？** 50 条鱼里平均应有 8 条红的，但很容易出现 5 条或 11 条，这是偶然。因为要除以 r，小小的变化影响很大：2000 ÷ 5 = 400，而 2000 ÷ 11 ≈ 182。如果只捞到很少几条红鱼，估计值几乎没有意义。如果一条也没有，就什么也算不出，只知道鱼大概很多。\n\n**为什么数量大些更好？** 标记 80 条、捞 100 条时，预计有 32 条红的，而不是 8 条。多几条少几条就不太要紧：28 而不是 32，只差八分之一。而预计 8 条时，少 4 条就差了一半。\n\n**哪里会出错？** 被捉过一次的动物有时更小心，于是找到的红色太少，估计的总数偏大。有些动物反而喜欢进陷阱，因为那里有吃的，于是红色太多，估计偏小。等待期间也不能有出生、死亡或游走。所以要等足够久让它们混合，但不能等几个月。\n\n**为什么不干脆把鱼全捞上来？** 那样很准确，但成本高，对动物也不好，还得把池塘抽干。用两次捕捞来估计，只要一个上午，之后鱼都还在游。很多时候，只要知道大约是 200 条还是 2000 条就够了。\n\n**应该标记多少只？** 要多到第二次一定能找回一些。粗略的规则是，第二次捕捉中至少要有 10 只有标记的。所以在有一百万条鱼的大湖里，标记 40 条是远远不够的。',
    en: '**Why does a small catch reveal something about the whole pond?** If the red fish are well spread, every catch is like a small picture of the pond. If every sixth fish in the pond is red, then about every sixth in the net is red too. You can count the share in the net. And you also know how many red ones there are in the pond, because you marked them yourself.\n\n**How does this become a number?** If 10 of 50 in the net are red, that is a fifth. Then the 40 marked fish are about a fifth of all the fish. Five times 40 is 200. There is no more to the formula than that.\n\n**A comparison:** you stir a soup and taste a spoonful. If it is salty, the whole soup is salty. You do not have to empty the pot. All that matters is that it was stirred well beforehand. In the pond the swimming of the fish does the stirring.\n\n**Why do the estimates vary so much?** Among 50 fish you expect 8 red ones on average. But it can easily be 5 or 11, that is chance. Because you divide by r, a small change matters a lot: 2000 ÷ 5 = 400, but 2000 ÷ 11 ≈ 182. If you catch only very few red ones, the estimate is almost worthless. If you find none at all, you cannot calculate anything. Then you only know: there are probably many fish.\n\n**Why do larger numbers help?** With 80 marked fish and a catch of 100 you expect 32 red ones instead of 8. A few more or fewer hardly matter then: 28 instead of 32 is only an eighth off. With 8 expected, 4 too few is already half.\n\n**What can go wrong?** Animals that have been caught once are sometimes more careful. Then you find too few red ones and estimate too many fish. Some animals, on the other hand, like going into the trap because there was food in it. Then you find too many red ones and estimate too few. Also, none may be born, die or swim away while you wait. So you wait long enough for the mixing, but not for months.\n\n**Why not simply catch all the fish?** That would be exact, but expensive and bad for the animals. You would have to empty the pond. An estimate with two catches takes a morning, and afterwards all the fish are swimming again. Often it is enough to know whether there are rather 200 or rather 2000.\n\n**How many animals should you mark?** So many that you are sure to find some of them the second time. As a rough rule there should be at least 10 marked ones in the second catch. In a large lake with a million fish, 40 marked ones are therefore never enough.'
  },
  formula: {
    intro: {
      de: 'Der Anteil im Fang ist ungefähr gleich dem Anteil im Teich:',
      zh: '捞到的鱼中的比例约等于池塘中的比例：',
      en: 'The share in the catch is about equal to the share in the pond:'
    },
    eq: 'r / n ≈ M / N    ⇒    N ≈ M · n / r',
    read: { de: 'N ist ungefähr M mal n geteilt durch r.', zh: 'N 约等于 M 乘 n 除以 r。', en: 'N is about M times n divided by r.' },
    symbols: [
      ['N', { de: 'gesuchte Gesamtzahl', zh: '要求的总数', en: 'total number wanted' }],
      ['M', { de: 'Zahl der markierten Tiere', zh: '有标记的动物数', en: 'number of marked animals' }],
      ['n', { de: 'Größe des zweiten Fangs', zh: '第二次捕捉的数量', en: 'size of the second catch' }],
      ['r', { de: 'markierte im zweiten Fang', zh: '第二次捕捉中有标记的数量', en: 'marked ones in the second catch' }]
    ],
    example: {
      de: 'Auf einer Wiese werden 120 Grillen mit einem Farbpunkt markiert. Zwei Tage später fängt man 90 Grillen, davon tragen 18 einen Punkt.\n\n1. Anteil im Fang: 18 / 90 = 0,2, also ein Fünftel.\n\n2. Die 120 markierten sind ungefähr ein Fünftel aller Grillen.\n\n3. N ≈ 120 · 90 / 18 = **600 Grillen**.\n\n4. Wie sicher ist das? Mit 15 statt 18 markierten wären es 720, mit 21 nur etwa 514. Man sagt also besser: ungefähr 500 bis 700.',
      zh: '在草地上给 120 只蟋蟀点上颜色标记。两天后捉到 90 只，其中 18 只有标记。\n\n1. 捉到的蟋蟀中的比例：18 / 90 = 0.2，即五分之一。\n\n2. 120 只有标记的大约是全部蟋蟀的五分之一。\n\n3. N ≈ 120 · 90 / 18 = **600 只**。\n\n4. 有多可靠？如果有标记的是 15 只而不是 18 只，结果是 720；如果是 21 只，只有约 514。所以最好说：大约 500 到 700 只。',
      en: 'In a meadow 120 crickets are marked with a dot of colour. Two days later 90 crickets are caught, 18 of them with a dot.\n\n1. Share in the catch: 18 / 90 = 0.2, that is a fifth.\n\n2. The 120 marked ones are about a fifth of all the crickets.\n\n3. N ≈ 120 · 90 / 18 = **600 crickets**.\n\n4. How certain is that? With 15 instead of 18 marked ones it would be 720, with 21 only about 514. So it is better to say: about 500 to 700.'
    },
    deeper: {
      de: 'Bei kleinen Zahlen schätzt die einfache Formel im Durchschnitt etwas zu hoch, denn besonders kleine r treiben den Quotienten stark nach oben. Forscher rechnen deshalb oft mit N ≈ (M + 1)(n + 1)/(r + 1) − 1. Für M = 40, n = 50 und r = 9 ergibt das 41 · 51 / 10 − 1 ≈ 208 statt 222. Diese Formel hat noch einen Vorteil: Sie funktioniert auch, wenn kein einziges markiertes Tier im Netz ist.',
      zh: '数量较小时，这个简单公式平均来说略偏高，因为特别小的 r 会使商变得很大。所以研究人员常用 N ≈ (M + 1)(n + 1)/(r + 1) − 1。M = 40、n = 50、r = 9 时，得 41 · 51 / 10 − 1 ≈ 208，而不是 222。它还有一个好处：即使网里一条有标记的也没有，仍然能算。',
      en: 'For small numbers the simple formula estimates a little too high on average, because very small r drive the quotient up strongly. That is why researchers often use N ≈ (M + 1)(n + 1)/(r + 1) − 1. For M = 40, n = 50 and r = 9 this gives 41 · 51 / 10 − 1 ≈ 208 instead of 222. This formula has another advantage: it works even if there is not a single marked animal in the net.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Teich sind 40 + 50 = 90 Fische.“', zh: '“池塘里有 40 + 50 = 90 条鱼。”', en: '"There are 40 + 50 = 90 fish in the pond."' },
      fix: {
        de: 'Das zählt nur Fische, die man in der Hand hatte, manche sogar doppelt. Die nie gefangenen fehlen.',
        zh: '这样只数了到过手的鱼，有的还数了两次。从没捉到的没有算进去。',
        en: 'That counts only fish you held in your hand, some of them even twice. The ones never caught are missing.'
      }
    },
    {
      claim: { de: '„Mehr rote Fische im Fang heißt: mehr Fische im Teich.“', zh: '“捞到的红鱼越多，池塘里的鱼就越多。”', en: '"More red fish in the catch means more fish in the pond."' },
      fix: {
        de: 'Umgekehrt. Viele rote bedeuten, dass die 40 markierten einen großen Teil ausmachen. Dann sind es insgesamt wenige.',
        zh: '恰好相反。红的多，说明 40 条有标记的占很大一部分，那么总数就少。',
        en: 'The other way round. Many red ones mean that the 40 marked ones make up a large part. Then there are few in total.'
      }
    },
    {
      claim: { de: '„Ein Schätzwert von 222 bedeutet genau 222 Fische.“', zh: '“估计值 222 就是正好 222 条鱼。”', en: '"An estimate of 222 means exactly 222 fish."' },
      fix: {
        de: 'Ein anderer Fang hätte 200 oder 286 ergeben. Gib lieber einen Bereich an.',
        zh: '换一网可能得到 200 或 286。最好给出一个范围。',
        en: 'Another catch would have given 200 or 286. It is better to give a range.'
      }
    }
  ],
  life: {
    de: 'Mit diesem Verfahren schätzt man Bestände von Fischen, Vögeln, Käfern und sogar Walen. Statt Farbe benutzt man Ringe, kleine Chips oder Fotos: Schwertwale erkennt man an ihrer Rückenflosse, Tiger an ihren Streifen. Dann muss man kein Tier anfassen.\n\nDer dänische Fischereiforscher Carl Georg Johannes Petersen markierte schon in den 1890er-Jahren Schollen. Der Amerikaner Frederick Lincoln schätzte um 1930 mit beringten Enten, wie viele Enten es in Nordamerika gab.\n\nMit demselben Gedanken sucht man auch Fehler. Zwei Personen lesen unabhängig denselben Text. Die eine findet 20 Fehler, die andere 15, und 10 davon haben beide gefunden. Dann gibt es vermutlich ungefähr 20 · 15 / 10 = 30 Fehler, also noch einige unentdeckte.\n\nIn der nächsten Lektion **Das Galtonbrett: Binomialverteilung** lässt du Kugeln durch Stifte fallen und siehst, wie aus vielen Zufällen eine regelmäßige Form entsteht.',
    zh: '人们用这种方法估计鱼、鸟、甲虫甚至鲸的数量。除了颜色，还用脚环、小芯片或照片：虎鲸可以靠背鳍辨认，老虎靠条纹。这样就不用碰动物了。\n\n丹麦渔业研究者彼得森（Carl Georg Johannes Petersen）早在 19 世纪 90 年代就给鲽鱼做标记。美国人林肯（Frederick Lincoln）在 1930 年前后用戴脚环的野鸭估计北美有多少只鸭子。\n\n同样的想法也能用来找错误。两个人独立地读同一篇文章。一人找到 20 处错误，另一人找到 15 处，其中 10 处两人都找到了。那么大约共有 20 · 15 / 10 = 30 处错误，还有一些没被发现。\n\n在下一课**高尔顿板：二项分布**中，你将让小球穿过钉子落下，看看许多次随机怎样形成一个有规律的形状。',
    en: 'This method is used to estimate the numbers of fish, birds, beetles and even whales. Instead of colour people use rings, small chips or photos: killer whales are recognised by their dorsal fin, tigers by their stripes. Then you do not have to touch any animal.\n\nThe Danish fisheries researcher Carl Georg Johannes Petersen marked plaice as early as the 1890s. Around 1930 the American Frederick Lincoln used ringed ducks to estimate how many ducks there were in North America.\n\nThe same idea is used to look for mistakes. Two people read the same text independently. One finds 20 mistakes, the other 15, and 10 of them were found by both. Then there are probably about 20 · 15 / 10 = 30 mistakes, so some are still undiscovered.\n\nIn the next lesson, **The Galton board: binomial distribution**, you let balls fall through pins and see how many chance events build a regular shape.'
  },
  quiz: [
    {
      q: {
        de: '30 Vögel tragen einen Ring. Unter 60 beobachteten Vögeln haben 6 einen Ring. Wie viele Vögel sind es ungefähr?',
        zh: '30 只鸟戴了脚环。观察到的 60 只鸟中有 6 只戴环。大约有多少只鸟？',
        en: '30 birds wear a ring. Of 60 birds observed, 6 have a ring. About how many birds are there?'
      },
      options: [{ de: '360', zh: '360', en: '360' }, { de: '300', zh: '300', en: '300' }, { de: '90', zh: '90', en: '90' }],
      answer: 1,
      explain: { de: '30 · 60 / 6 = 300. Oder: Jeder zehnte hat einen Ring.', zh: '30 · 60 / 6 = 300。或者：每十只有一只戴环。', en: '30 · 60 / 6 = 300. Or: every tenth has a ring.' }
    },
    {
      q: {
        de: 'Markierte Mäuse gehen lieber in die Falle als andere, weil es dort Futter gab. Was passiert mit dem Schätzwert?',
        zh: '有标记的老鼠比别的更爱进笼子，因为那里有过吃的。估计值会怎样？',
        en: 'Marked mice prefer to go into the trap more than others, because there was food in it. What happens to the estimate?'
      },
      options: [
        { de: 'Er wird eher zu klein.', zh: '往往偏小。', en: 'It tends to be too small.' },
        { de: 'Er wird eher zu groß.', zh: '往往偏大。', en: 'It tends to be too large.' },
        { de: 'Er bleibt im Durchschnitt richtig.', zh: '平均来说仍然正确。', en: 'It stays right on average.' }
      ],
      answer: 0,
      explain: { de: 'r ist zu groß, also wird M · n / r zu klein.', zh: 'r 太大，所以 M · n / r 太小。', en: 'r is too large, so M · n / r is too small.' }
    },
    {
      q: {
        de: 'Im Teich sind 500 Fische, 100 davon markiert. Wie viele markierte erwartet man durchschnittlich in einem Fang von 25?',
        zh: '池塘里有 500 条鱼，其中 100 条有标记。捞 25 条，平均预计有几条有标记？',
        en: 'There are 500 fish in the pond, 100 of them marked. How many marked ones do you expect on average in a catch of 25?'
      },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
      answer: 2,
      explain: {
        de: 'Ein Fünftel aller Fische ist markiert, und ein Fünftel von 25 ist 5.',
        zh: '全部鱼的五分之一有标记，25 的五分之一是 5。',
        en: 'A fifth of all the fish are marked, and a fifth of 25 is 5.'
      }
    }
  ],
  ledger: [
    { v: 400, calc: () => 40 * 50 / 5, note: '' },
    { v: 222, calc: () => 40 * 50 / 9, note: '' },
    { v: 200, calc: () => 40 * 50 / 10, note: '' },
    { v: 286, calc: () => 40 * 50 / 7, note: '' },
    { v: 182, calc: () => 40 * 50 / 11, note: '' },
    { v: 229, calc: () => 80 * 100 / 35, note: '' },
    { v: 296, calc: () => 80 * 100 / 27, note: '' },
    { v: 2000, calc: () => 40 * 50, note: '' },
    { v: 8, calc: () => 50 * 40 / 250, note: 'expected' },
    { v: 32, calc: () => 100 * 80 / 250, note: 'expected' },
    { v: 28, calc: () => 32 - 4, note: '' },
    { v: 600, calc: () => 120 * 90 / 18, note: '' },
    { v: 720, calc: () => 120 * 90 / 15, note: '' },
    { v: 514, calc: () => 120 * 90 / 21, note: '' },
    { v: 0.2, calc: () => 18 / 90, note: '' },
    { v: 208, calc: () => 41 * 51 / 10 - 1, note: '' },
    { v: 30, calc: () => 20 * 15 / 10, note: '' },
    { v: 300, calc: () => 30 * 60 / 6, note: '' },
    { v: 5, calc: () => 25 / 5, note: '' },
    { v: 90, calc: () => 40 + 50, note: '' },
    { v: 250, calc: () => 250, note: 'given' }
  ]
});
