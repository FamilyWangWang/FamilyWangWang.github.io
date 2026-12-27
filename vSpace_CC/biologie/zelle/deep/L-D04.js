/* L-D04 · Wissen: Gendrift */
Lab.deep({
  id: 'L-D04',
  lead: {
    de: 'Nicht jede Veränderung in der Evolution ist eine Anpassung. In kleinen Gruppen schwanken die Anteile der [[allel|Allele]] durch reinen Zufall, bis eine Variante verschwindet. Diese [[gendrift]] ist umso stärker, je weniger Tiere es gibt.',
    zh: '进化中的变化并不都是适应。在小群体中，[[allel|等位基因]]的比例纯粹因偶然而波动，直到某种变体消失。动物越少，这种[[gendrift]]就越强。',
    en: 'Not every change in evolution is an adaptation. In small groups the shares of the [[allel|alleles]] fluctuate by pure chance until one variant disappears. This [[gendrift]] is the stronger, the fewer animals there are.'
  },
  seen: {
    de: 'Anteil der blauen Variante nach 60 Generationen auf den acht Inseln (erster Zufallsversuch):\n\n<table><tr><th>Tiere je Insel</th><th>Anteile in %</th><th>nur eine Farbe</th></tr><tr><td>10</td><td>100, 0, 100, 0, 100, 0, 0, 0</td><td>8 Inseln</td></tr><tr><td>100</td><td>89, 48, 79, 84, 58, 35, 12, 13</td><td>keine</td></tr><tr><td>1000</td><td>49, 59, 64, 50, 60, 51, 57, 48</td><td>keine</td></tr></table>\n\nAndere Versuche liefern andere Zahlen, aber dasselbe Bild. Bei 10 Tieren ist in fünf Versuchen auf 37 von 40 Inseln eine Farbe verschwunden.\n\nDas Modell nimmt an, dass sich alle zufällig paaren, die Gruppen gleich groß bleiben und niemand von Insel zu Insel wandert.',
    zh: '60 代后，八个岛上蓝色变体的比例（第一次随机实验）：\n\n<table><tr><th>每岛动物数</th><th>比例（%）</th><th>只剩一种颜色</th></tr><tr><td>10</td><td>100、0、100、0、100、0、0、0</td><td>8 个岛</td></tr><tr><td>100</td><td>89、48、79、84、58、35、12、13</td><td>没有</td></tr><tr><td>1000</td><td>49、59、64、50、60、51、57、48</td><td>没有</td></tr></table>\n\n别的实验会得到不同的数字，但情形相同。每岛 10 只时，五次实验共 40 个岛，有 37 个岛失去了一种颜色。\n\n模型假设：所有动物随机交配，群体大小不变，没有动物在岛之间迁移。',
    en: 'Share of the blue variant after 60 generations on the eight islands (first random experiment):\n\n<table><tr><th>animals per island</th><th>shares in %</th><th>only one colour</th></tr><tr><td>10</td><td>100, 0, 100, 0, 100, 0, 0, 0</td><td>8 islands</td></tr><tr><td>100</td><td>89, 48, 79, 84, 58, 35, 12, 13</td><td>none</td></tr><tr><td>1000</td><td>49, 59, 64, 50, 60, 51, 57, 48</td><td>none</td></tr></table>\n\nOther experiments give different numbers but the same picture. With 10 animals one colour has disappeared on 37 of 40 islands in five experiments.\n\nThe model assumes that all mate at random, that the groups keep their size and that nobody moves from island to island.'
  },
  why: {
    de: '**Wo steckt der Zufall?** An drei Stellen. Erstens gibt jedes Elternteil nur eine seiner zwei Genkopien weiter, und welche, entscheidet die Meiose. Zweitens haben manche Tiere viele Nachkommen und andere keine, oft ohne besonderen Grund. Drittens trifft ein Blitz oder ein Hochwasser nicht die „Schlechteren“, sondern wen es eben trifft.\n\n**Warum hört das Schwanken bei 0 oder 100 % auf?** Dazwischen kann der Anteil steigen oder fallen. Bei 0 % ist aber niemand mehr da, der die Variante vererben könnte. Bei 100 % gibt es keine Alternative mehr. Beides sind Endpunkte. Man sagt, das [[allel|Allel]] ist verloren oder fixiert. Nur eine Mutation oder ein Zuwanderer bringt wieder Vielfalt.\n\n**Wie groß ist die Chance zu gewinnen?** Für eine Variante ohne Vorteil ist sie genau so groß wie ihr Anteil am Anfang. Bei 50 % gewinnt sie auf rund der Hälfte der Inseln. Eine neue Mutation gibt es zunächst nur ein einziges Mal. In einer Gruppe von 10 Tieren hat sie die Chance 1 : 20, denn dort gibt es 20 Genkopien. Meistens geht sie also wieder verloren.\n\n**Drift gegen Auslese: Wer ist stärker?** Das hängt von der Größe der Gruppe ab. In sehr großen Gruppen setzt sich schon ein winziger Vorteil durch. In sehr kleinen geht selbst eine nützliche Variante oft unter, und eine leicht schädliche kann sich durchsetzen. Als Faustregel gilt: Ein Vorteil, der viel kleiner ist als 1 : (2N), wird vom Zufall überdeckt.\n\n**Was ist der Gründereffekt?** Besiedeln wenige Tiere eine neue Insel, nehmen sie nur einen zufälligen Teil der Varianten mit. Das wirkt wie ein [[flaschenhals]]. Seltene Merkmale können dadurch in der neuen Gruppe plötzlich häufig sein.\n\n**Warum zählt nicht jedes Tier gleich?** Entscheidend ist, wie viele sich wirklich fortpflanzen. Bei See-Elefanten hat ein einziger Bulle viele Kühe, und die meisten Männchen gehen leer aus. Für die Drift verhält sich die Gruppe dann, als wäre sie viel kleiner, als die Zählung ergibt.\n\n**Hat Drift auch einen Nutzen für die Forschung?** Ja. Viele Änderungen in der DNA haben keine Wirkung. Sie sammeln sich mit einigermaßen gleichmäßigem Tempo an. Vergleicht man zwei Arten, lässt sich abschätzen, wann ihr letzter gemeinsamer Vorfahr lebte. Das nennt man molekulare Uhr.\n\n**Was hilft gegen Drift?** Schon wenige Zuwanderer. Kommt pro Generation im Mittel ein Tier von einer anderen Insel dazu und pflanzt sich fort, gleichen sich die Inseln deutlich an. Deshalb baut man Grünbrücken über Autobahnen. Sie verbinden kleine Bestände von Wildkatzen oder Hirschen zu einem großen.\n\n**Warum ist wenig Vielfalt gefährlich?** Verwandte Tiere tragen oft dieselben schädlichen Allele. Bei ihren Nachkommen treffen zwei davon zusammen, und Krankheiten häufen sich. Außerdem fehlt die Reserve: Taucht ein neuer Erreger auf, gibt es vielleicht kein einziges Tier, das ihm widersteht.\n\n**Woher weiß man das alles?** Peter Buri hielt 1956 über hundert kleine Fliegengruppen im Labor, mit je acht Männchen und acht Weibchen. Nach 19 Generationen war in mehr als der Hälfte der Gruppen eine Variante verschwunden, etwa gleich oft die eine wie die andere.',
    zh: '**偶然藏在哪里？** 有三处。第一，每个亲代只传下两份基因拷贝中的一份，是哪一份由减数分裂决定。第二，有的动物后代很多，有的没有，往往没有特别的原因。第三，雷电或洪水不会专挑“较差的”，碰上谁就是谁。\n\n**为什么到 0 或 100 % 就不再波动？** 在两者之间，比例可升可降。到 0 % 时，已经没有个体能遗传这种变体。到 100 % 时，也没有别的选择了。两者都是终点。人们说，这个[[allel|等位基因]]丢失了或固定了。只有突变或外来的个体才能重新带来多样性。\n\n**胜出的机会有多大？** 对没有优势的变体来说，正好等于它开始时的比例。比例为 50 % 时，大约在一半的岛上胜出。新的突变最初只有一份。在 10 只动物的群体中，共有 20 份基因拷贝，它的机会是 1 : 20。所以它多半会再次消失。\n\n**漂变和选择，谁更强？** 取决于群体大小。在很大的群体中，极小的优势也能胜出。在很小的群体中，有用的变体也常常消失，稍微有害的反而可能胜出。经验规则：如果优势远小于 1 : (2N)，就会被偶然掩盖。\n\n**什么是奠基者效应？** 少数动物到新岛上定居时，只随机带去一部分变体，效果就像[[flaschenhals]]。稀有的特征因此可能在新群体中突然变得常见。\n\n**为什么不是每只动物都同样重要？** 关键是有多少只真正繁殖。象海豹中，一头雄性拥有许多雌性，大多数雄性没有机会。对漂变来说，这个群体就好像比清点的数量小得多。\n\n**漂变对研究也有用吗？** 有。DNA 中的许多变化没有任何影响，它们以大致均匀的速度积累。比较两个物种，就能估计它们最近的共同祖先生活在什么时候。这叫分子钟。\n\n**什么能减弱漂变？** 只要少数外来个体。如果每代平均有一只动物从别的岛过来并繁殖，各岛就会明显趋于相同。所以人们在高速公路上建生态桥，把欧洲野猫或鹿的小种群连成一个大种群。\n\n**多样性少为什么危险？** 有亲缘关系的动物常常带有相同的有害等位基因。它们的后代可能同时得到两份，疾病就会增多。而且没有储备：出现新的病原体时，也许没有一只动物能抵抗。\n\n**这些是怎么知道的？** 1956 年，彼得·布里在实验室里饲养了一百多个小果蝇群，每群八雄八雌。19 代以后，一半以上的群失去了一种变体，两种变体消失的次数差不多。',
    en: '**Where is the chance?** In three places. First, each parent passes on only one of its two gene copies, and which one is decided by meiosis. Second, some animals have many offspring and others none, often for no particular reason. Third, a flash of lightning or a flood does not hit the “worse” ones but whoever happens to be there.\n\n**Why does the fluctuation stop at 0 or 100 %?** In between the share can rise or fall. But at 0 % nobody is left who could pass on the variant. At 100 % there is no alternative any more. Both are end points. People say the [[allel|allele]] is lost or fixed. Only a mutation or a newcomer brings diversity again.\n\n**How large is the chance of winning?** For a variant without an advantage it is exactly as large as its share at the start. With 50 % it wins on about half of the islands. A new mutation exists only once at first. In a group of 10 animals it has a chance of 1 : 20, because there are 20 gene copies. So mostly it is lost again.\n\n**Drift against selection: which is stronger?** That depends on the size of the group. In very large groups even a tiny advantage prevails. In very small ones even a useful variant often dies out, and a slightly harmful one can prevail. As a rule of thumb: an advantage much smaller than 1 : (2N) is hidden by chance.\n\n**What is the founder effect?** If a few animals settle on a new island, they take only a random part of the variants with them. This acts like a [[flaschenhals]]. Rare features can suddenly be common in the new group.\n\n**Why does not every animal count equally?** What matters is how many really reproduce. Among elephant seals a single bull has many cows, and most males go without. For drift the group then behaves as if it were much smaller than the count says.\n\n**Is drift also useful for research?** Yes. Many changes in DNA have no effect. They accumulate at a fairly even pace. If you compare two species, you can estimate when their last common ancestor lived. This is called the molecular clock.\n\n**What helps against drift?** Just a few newcomers. If on average one animal per generation comes from another island and reproduces, the islands become clearly more alike. That is why green bridges are built over motorways. They join small populations of wildcats or deer into one large one.\n\n**Why is little diversity dangerous?** Related animals often carry the same harmful alleles. In their offspring two of them meet, and diseases become more frequent. The reserve is missing too: if a new germ appears, there may not be a single animal that resists it.\n\n**How do we know all this?** In 1956 Peter Buri kept more than a hundred small groups of flies in the laboratory, each with eight males and eight females. After 19 generations one variant had disappeared in more than half of the groups, the one about as often as the other.'
  },
  formula: {
    intro: { de: 'Wie schnell schwindet die Vielfalt?', zh: '多样性减少得多快？', en: 'How fast does diversity fade?' },
    eq: { de: 'Hₜ = H₀ · (1 − 1/(2N))ᵗ', zh: 'Hₜ = H₀ · (1 − 1/(2N))ᵗ', en: 'Hₜ = H₀ · (1 − 1/(2N))ᵗ' },
    read: {
      de: 'In jeder Generation geht im Mittel der Bruchteil 1/(2N) der Vielfalt verloren.',
      zh: '每一代平均失去 1/(2N) 的多样性。',
      en: 'In every generation the fraction 1/(2N) of the diversity is lost on average.'
    },
    symbols: [
      ['H', { de: 'Wahrscheinlichkeit, dass zwei zufällige Genkopien verschieden sind', zh: '随机取两份基因拷贝，它们不同的概率', en: 'probability that two random gene copies differ' }],
      ['N', { de: 'Zahl der Tiere, die sich fortpflanzen', zh: '参与繁殖的动物数', en: 'number of animals that reproduce' }],
      ['t', { de: 'Zahl der Generationen', zh: '代数', en: 'number of generations' }]
    ],
    example: {
      de: 'N = 10 und t = 60, am Anfang H₀ = 0,5:\n\n1. 1 − 1/20 = 0,95\n\n2. 0,95⁶⁰ ≈ 0,046\n\n3. H = 0,5 · 0,046 ≈ 0,023\n\nFast alle Vielfalt ist verschwunden. Bei N = 1000 wären noch rund 97 % davon übrig.',
      zh: 'N = 10，t = 60，开始时 H₀ = 0.5：\n\n1. 1 − 1/20 = 0.95\n\n2. 0.95⁶⁰ ≈ 0.046\n\n3. H = 0.5 · 0.046 ≈ 0.023\n\n多样性几乎全部消失。如果 N = 1000，还会剩下约 97 %。',
      en: 'N = 10 and t = 60, at the start H₀ = 0.5:\n\n1. 1 − 1/20 = 0.95\n\n2. 0.95⁶⁰ ≈ 0.046\n\n3. H = 0.5 · 0.046 ≈ 0.023\n\nAlmost all diversity has disappeared. With N = 1000 about 97 % of it would still be left.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Evolution bedeutet immer Verbesserung.“', zh: '“进化总是意味着改进。”', en: '"Evolution always means improvement."' },
      fix: {
        de: 'Evolution heißt, dass sich die Anteile der Allele ändern. Durch Drift geschieht das ohne jede Richtung.',
        zh: '进化是指等位基因的比例发生改变。漂变造成的改变没有任何方向。',
        en: 'Evolution means that the shares of the alleles change. Through drift this happens without any direction.'
      }
    },
    {
      claim: { de: '„Der Zufall gleicht sich mit der Zeit wieder aus.“', zh: '“时间一长，偶然会互相抵消。”', en: '"Chance evens out again over time."' },
      fix: {
        de: 'Es gibt keine Kraft, die zu 50 % zurückführt. Jede Generation startet dort, wo die letzte aufgehört hat.',
        zh: '没有任何力量会把比例拉回 50 %。每一代都从上一代结束的地方开始。',
        en: 'There is no force leading back to 50 %. Every generation starts where the last one stopped.'
      }
    },
    {
      claim: { de: '„Seltene Allele sind schlecht, sonst wären sie häufiger.“', zh: '“稀有的等位基因不好，否则会更常见。”', en: '"Rare alleles are bad, otherwise they would be more common."' },
      fix: {
        de: 'Selten kann auch ein neues oder ein durch Zufall zurückgedrängtes Allel sein.',
        zh: '稀有的也可能是新产生的，或者因偶然而减少的等位基因。',
        en: 'A rare allele can also be a new one or one pushed back by chance.'
      }
    }
  ],
  life: {
    de: '**Geparden** haben vor rund 10 000 Jahren wahrscheinlich einen Engpass durchgemacht. Sie sind sich bis heute so ähnlich, dass Hautstücke zwischen fremden Tieren oft gar nicht abgestoßen wurden.\n\n**Nördliche See-Elefanten** wurden im 19. Jahrhundert bis auf wenige Dutzend gejagt. Heute sind es wieder über 100 000, aber ihre genetische Vielfalt ist winzig.\n\n**Pingelap** ist eine kleine Insel im Pazifik. Nach einem Taifun um 1775 überlebten nur etwa 20 Menschen, einer davon trug ein Allel für völlige Farbenblindheit. Heute sind dort mehrere Prozent farbenblind, anderswo ist es ungefähr einer von 30 000.\n\n**Zoos** führen Zuchtbücher und tauschen Tiere aus. So bleiben möglichst viele Varianten erhalten.',
    zh: '**猎豹**约 10 000 年前可能经历过一次瓶颈。它们至今彼此非常相似，以至于没有亲缘关系的个体之间移植皮肤，常常不会被排斥。\n\n**北象海豹**在 19 世纪被猎杀到只剩几十头。今天又超过 100 000 头，但遗传多样性极低。\n\n**平格拉普**是太平洋上的一个小岛。1775 年前后的一次台风之后，只有约 20 人幸存，其中一人带有全色盲的等位基因。今天那里有百分之几的人是全色盲，别处大约 30 000 人中才有一人。\n\n**动物园**有谱系登记，并互相交换动物，以便尽可能保留更多变体。',
    en: '**Cheetahs** probably went through a bottleneck about 10 000 years ago. To this day they are so similar that pieces of skin exchanged between unrelated animals were often not rejected at all.\n\n**Northern elephant seals** were hunted down to a few dozen in the 19th century. Today there are more than 100 000 again, but their genetic diversity is tiny.\n\n**Pingelap** is a small island in the Pacific. After a typhoon around 1775 only about 20 people survived, one of whom carried an allele for complete colour blindness. Today several per cent are colour-blind there; elsewhere it is about one in 30 000.\n\n**Zoos** keep breeding records and exchange animals. In this way as many variants as possible are preserved.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Variante ohne Vorteil hat auf 100 gleichen kleinen Inseln anfangs den Anteil 20 %. Auf wie vielen Inseln setzt sie sich am Ende ungefähr durch?',
        zh: '一种没有优势的变体，在 100 个相同的小岛上开始时都占 20 %。最后大约在多少个岛上胜出？',
        en: 'A variant without an advantage starts with a share of 20 % on 100 identical small islands. On roughly how many islands does it prevail in the end?'
      },
      options: [{ de: 'auf keiner', zh: '没有', en: 'on none' }, { de: 'auf etwa 20', zh: '约 20 个', en: 'on about 20' }, { de: 'auf etwa 50', zh: '约 50 个', en: 'on about 50' }],
      answer: 1,
      explain: { de: 'Die Chance entspricht dem Anteil am Anfang.', zh: '机会等于开始时的比例。', en: 'The chance equals the share at the start.' }
    },
    {
      q: {
        de: 'Wie groß ist der mittlere Verlust an Vielfalt pro Generation bei 50 Tieren, die sich alle fortpflanzen?',
        zh: '50 只动物全都参与繁殖时，每代平均失去多少多样性？',
        en: 'What is the average loss of diversity per generation with 50 animals that all reproduce?'
      },
      options: [{ de: '1 %', zh: '1 %', en: '1 %' }, { de: '2 %', zh: '2 %', en: '2 %' }, { de: '50 %', zh: '50 %', en: '50 %' }],
      answer: 0,
      explain: { de: '1/(2 · 50) = 1/100.', zh: '1/(2 · 50) = 1/100。', en: '1/(2 · 50) = 1/100.' }
    },
    {
      q: { de: 'Welche Beobachtung spricht eher für Drift als für Auslese?', zh: '哪种现象更像是漂变，而不是选择？', en: 'Which observation points to drift rather than selection?' },
      options: [
        { de: 'Auf allen Inseln mit dunklem Boden werden die Käfer dunkel.', zh: '所有土壤颜色深的岛上，甲虫都变深了。', en: 'On all islands with dark soil the beetles become dark.' },
        {
          de: 'Nach dem Einsatz eines Gifts überleben überall die widerstandsfähigen.',
          zh: '使用毒药后，各地幸存的都是有抗性的。',
          en: 'After a poison is used, the resistant ones survive everywhere.'
        },
        {
          de: 'Auf gleichartigen kleinen Inseln setzen sich verschiedene Farben durch.',
          zh: '在条件相同的小岛上，胜出的颜色各不相同。',
          en: 'On similar small islands different colours prevail.'
        }
      ],
      answer: 2,
      explain: {
        de: 'Auslese würde bei gleichen Bedingungen dieselbe Farbe bevorzugen.',
        zh: '条件相同时，选择会偏向同一种颜色。',
        en: 'Under equal conditions selection would favour the same colour.'
      }
    }
  ],
  ledger: [
    { v: 0.95, calc: () => 1 - 1 / 20, note: '' },
    { v: 0.046, calc: () => 0.95 ** 60, note: '' },
    { v: 0.023, calc: () => 0.5 * 0.95 ** 60, note: '' },
    { v: 97, calc: () => 100 * (1 - 1 / 2000) ** 60, note: '%' },
    { v: 37, calc: () => 8 + 7 + 7 + 7 + 8, note: '' },
    { v: 1, calc: () => 100 / (2 * 50), note: '%' }
  ]
});
