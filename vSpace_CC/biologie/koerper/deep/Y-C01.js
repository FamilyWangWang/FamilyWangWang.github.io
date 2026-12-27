/* Y-C01 · Wissen: Blutgruppen */
Lab.deep({
  id: 'Y-C01',
  lead: {
    de: 'Blut ist nicht gleich Blut. Welche [[antigen]]e auf den [[rote_blutkoerperchen|roten Blutkörperchen]] sitzen, bestimmt die [[blutgruppe]]. Mit zwei Tropfen Testflüssigkeit lässt sie sich in Minuten finden, und dieses Wissen rettet jeden Tag Leben.',
    zh: '血液并非都一样。[[rote_blutkoerperchen]]上有哪些[[antigen]]，决定了[[blutgruppe]]。用两滴测试液，几分钟就能测出来，而这项知识每天都在挽救生命。',
    en: 'Not all blood is the same. Which [[antigen]]s sit on the [[rote_blutkoerperchen]] decides the [[blutgruppe]]. With two drops of test liquid it can be found in minutes, and this knowledge saves lives every day.'
  },
  seen: {
    de: '**Der Test:**\n\n<table><tr><th>Blutgruppe</th><th>mit Anti-A</th><th>mit Anti-B</th><th>eigene Antikörper im Plasma</th></tr><tr><td>A</td><td>verklumpt</td><td>glatt</td><td>Anti-B</td></tr><tr><td>B</td><td>glatt</td><td>verklumpt</td><td>Anti-A</td></tr><tr><td>AB</td><td>verklumpt</td><td>verklumpt</td><td>keine</td></tr><tr><td>0</td><td>glatt</td><td>glatt</td><td>Anti-A und Anti-B</td></tr></table>\n\nDie unbekannte Probe verklumpte nur mit Anti-B, sie war also Gruppe B.\n\n**Die Spende roter Blutkörperchen:**\n\n<table><tr><th>Empfänger</th><th>verträgt Spenden von</th></tr><tr><td>A</td><td>A, 0</td></tr><tr><td>B</td><td>B, 0</td></tr><tr><td>AB</td><td>A, B, AB, 0</td></tr><tr><td>0</td><td>0</td></tr></table>',
    zh: '**测试：**\n\n<table><tr><th>血型</th><th>遇 Anti-A</th><th>遇 Anti-B</th><th>自己血浆中的抗体</th></tr><tr><td>A</td><td>凝集</td><td>不凝集</td><td>Anti-B</td></tr><tr><td>B</td><td>不凝集</td><td>凝集</td><td>Anti-A</td></tr><tr><td>AB</td><td>凝集</td><td>凝集</td><td>无</td></tr><tr><td>0</td><td>不凝集</td><td>不凝集</td><td>Anti-A 和 Anti-B</td></tr></table>\n\n未知样品只在 Anti-B 中凝集，所以是 B 型。\n\n**输红细胞：**\n\n<table><tr><th>受血者</th><th>能接受</th></tr><tr><td>A</td><td>A、0</td></tr><tr><td>B</td><td>B、0</td></tr><tr><td>AB</td><td>A、B、AB、0</td></tr><tr><td>0</td><td>0</td></tr></table>',
    en: '**The test:**\n\n<table><tr><th>blood group</th><th>with Anti-A</th><th>with Anti-B</th><th>own antibodies in the plasma</th></tr><tr><td>A</td><td>clumps</td><td>smooth</td><td>Anti-B</td></tr><tr><td>B</td><td>smooth</td><td>clumps</td><td>Anti-A</td></tr><tr><td>AB</td><td>clumps</td><td>clumps</td><td>none</td></tr><tr><td>0</td><td>smooth</td><td>smooth</td><td>Anti-A and Anti-B</td></tr></table>\n\nThe unknown sample clumped only with Anti-B, so it was group B.\n\n**Donating red blood cells:**\n\n<table><tr><th>recipient</th><th>tolerates donations from</th></tr><tr><td>A</td><td>A, 0</td></tr><tr><td>B</td><td>B, 0</td></tr><tr><td>AB</td><td>A, B, AB, 0</td></tr><tr><td>0</td><td>0</td></tr></table>'
  },
  why: {
    de: '**Was sind die Antigene A und B?** Es sind kurze Zuckerketten auf der Oberfläche der Zelle. Alle Menschen haben dieselbe Grundkette. Bei A hängt am Ende ein bestimmter Zucker mehr, bei B ein anderer, bei AB kommen beide Sorten vor. Bei 0 fehlt dieser letzte Zucker. Daher die Null: „ohne“. Ein so kleiner Unterschied genügt dem Immunsystem, um fremd von eigen zu unterscheiden.\n\n**Wie erkennt ein Antikörper sein Antigen?** Wie ein Schloss seinen Schlüssel. An den Spitzen seiner Arme hat er eine Mulde, in die nur eine Form passt. Anti-A greift A und lässt B in Ruhe.\n\n**Warum verklumpt das Blut?** Ein Antikörper hat mindestens zwei Arme, und auf jedem Blutkörperchen sitzen sehr viele Antigene. So hält ein Antikörper zwei Zellen fest, der nächste verbindet sie mit einer dritten. In kurzer Zeit entsteht ein Netz. Mit der normalen Blutgerinnung an einer Wunde hat das nichts zu tun.\n\n**Was wäre im Körper so gefährlich?** Die Antikörper des Empfängers greifen die fremden Zellen an. Klumpen können feine Adern verstopfen, und viele der fremden Zellen platzen. Ihr Inhalt belastet die Nieren, der Kreislauf kann versagen.\n\n**Und die Antikörper des Spenders?** Eine Konserve mit roten Blutkörperchen enthält fast kein Plasma. Deshalb kommt es auf die Antikörper des Spenders kaum an. Bei einer Spende von Plasma ist es genau umgekehrt: Dann muss man auf die Antikörper des Spenders achten, und AB-Plasma passt für alle.\n\n**Reicht A, B, AB, 0 aus?** Nein. Wichtig ist auch der Rhesusfaktor, das Antigen D. Wer es hat, ist Rh-positiv. „0 negativ“ hat weder A noch B noch D. Diese Konserven gibt man, wenn für einen Test keine Zeit bleibt. Sonst bekommt jeder möglichst seine eigene Gruppe, und vorher mischt man zur Sicherheit immer eine Probe von Spender und Empfänger.\n\n**Wie wird die Blutgruppe vererbt?** Du hast von Vater und Mutter je eine Anlage: A, B oder 0. A und B setzen sich gegen 0 durch. Treffen A und B zusammen, zeigen sich beide, und es entsteht AB. Gruppe 0 hat nur, wer zweimal 0 geerbt hat. Deshalb können Eltern mit A und B sogar ein Kind mit Gruppe 0 bekommen, wenn beide verdeckt eine 0 tragen.\n\n**Woher hat man die Antikörper?** Das ist erstaunlich, denn man hatte ja meist noch nie fremdes Blut im Körper. Auf manchen Darmbakterien sitzen Zuckerketten, die den Antigenen A und B sehr ähnlich sind. In den ersten Lebensmonaten lernt das Immunsystem diese Formen kennen. Es bildet Antikörper gegen alle, die nicht zum eigenen Körper gehören. Neugeborene haben deshalb noch kaum eigene Antikörper gegen A oder B. Bei ihnen bestimmt man die Blutgruppe allein mit dem Test aus dieser Lektion. Später prüft man zusätzlich das Plasma, und beide Ergebnisse müssen zusammenpassen.',
    zh: '**抗原 A 和 B 是什么？** 它们是细胞表面短短的糖链。所有人的基本链都相同。A 型在末端多一种特定的糖，B 型多另一种，AB 型两种都有。0 型缺少最后这个糖，所以叫“零”，意思是“没有”。这么小的差别，就足以让免疫系统区分自己和外来者。\n\n**抗体怎样认出抗原？** 就像锁认出钥匙。它的臂端有一个凹槽，只适合一种形状。Anti-A 抓住 A，不理会 B。\n\n**血液为什么凝集？** 抗体至少有两条臂，而每个红细胞上有非常多的抗原。于是一个抗体抓住两个细胞，下一个抗体又把它们和第三个连起来，很快就形成一张网。这和伤口处正常的凝血是两回事。\n\n**在体内为什么那么危险？** 受血者的抗体攻击外来的细胞。凝块可能堵塞细小的血管，许多外来细胞会破裂，流出的内容物加重肾脏的负担，血液循环可能衰竭。\n\n**供血者的抗体呢？** 一袋红细胞里几乎没有血浆，所以供血者的抗体基本不重要。输血浆时正好相反：必须注意供血者的抗体，而 AB 型血浆适合所有人。\n\n**只看 A、B、AB、0 就够了吗？** 不够。Rh 因子也很重要，也就是抗原 D。有它的人是 Rh 阳性。“0 型阴性”既没有 A、B，也没有 D。来不及检验时就用这种血。其他情况下，尽量给每个人输同型血，而且为了安全，事先总要把供血者和受血者的样品混合试验。\n\n**血型怎样遗传？** 你从父亲和母亲各得到一个基因：A、B 或 0。A 和 B 相对于 0 是显性的。A 和 B 相遇时，两者都表现出来，就是 AB 型。只有得到两个 0 的人才是 0 型。因此，A 型和 B 型的父母如果都带有隐藏的 0，甚至可以生出 0 型的孩子。\n\n**抗体是从哪里来的？** 这很令人惊讶，因为大多数人体内从没进过别人的血。某些肠道细菌表面的糖链与抗原 A 和 B 非常相似。在出生后的头几个月，免疫系统认识了这些形状，于是对所有不属于自己身体的形状产生抗体。所以新生儿几乎还没有自己的抗 A 或抗 B 抗体，只能用本课的测试来确定他们的血型。长大以后还要另外检验血浆，两个结果必须相符。',
    en: '**What are the antigens A and B?** They are short chains of sugars on the surface of the cell. All people have the same basic chain. In A one particular extra sugar hangs at the end, in B a different one, and in AB both kinds occur. In 0 this last sugar is missing. Hence the zero: "without". Such a small difference is enough for the immune system to tell foreign from own.\n\n**How does an antibody recognise its antigen?** As a lock recognises its key. At the tips of its arms it has a hollow into which only one shape fits. Anti-A grips A and leaves B alone.\n\n**Why does the blood clump?** An antibody has at least two arms, and on each blood cell there are very many antigens. So one antibody holds two cells, and the next joins them to a third. In a short time a network forms. This has nothing to do with the normal clotting of blood at a wound.\n\n**What would be so dangerous in the body?** The recipient’s antibodies attack the foreign cells. Clumps can block fine vessels, and many of the foreign cells burst. Their content strains the kidneys, and the circulation can fail.\n\n**And the donor’s antibodies?** A bag of red blood cells contains almost no plasma. So the donor’s antibodies hardly matter. When plasma is donated it is exactly the other way round: then you have to watch the donor’s antibodies, and AB plasma suits everyone.\n\n**Are A, B, AB and 0 enough?** No. The Rhesus factor, the antigen D, is important too. Whoever has it is Rh-positive. "0 negative" has neither A nor B nor D. These bags are given when there is no time for a test. Otherwise everyone gets their own group if possible, and to be safe a sample of donor and recipient is always mixed beforehand.\n\n**How is the blood group inherited?** You have one gene version each from your father and your mother: A, B or 0. A and B win over 0. If A and B meet, both show, and the result is AB. Only someone who has inherited 0 twice has group 0. That is why parents with A and B can even have a child with group 0, if both carry a hidden 0.\n\n**Where do the antibodies come from?** This is surprising, because most people have never had foreign blood in their body. On some gut bacteria there are sugar chains that are very similar to the antigens A and B. In the first months of life the immune system gets to know these shapes. It makes antibodies against all those that do not belong to its own body. So newborn babies hardly have any antibodies of their own against A or B yet. Their blood group is found with the test from this lesson alone. Later the plasma is tested as well, and the two results have to match.'
  },
  mistakes: [
    {
      claim: { de: '„Blutgruppe A hat Anti-A im Plasma.“', zh: '“A 型血的血浆里有 Anti-A。”', en: '"Blood group A has Anti-A in the plasma."' },
      fix: {
        de: 'Dann würde das eigene Blut verklumpen. Gruppe A hat Anti-B.',
        zh: '那样自己的血就会凝集。A 型血有的是 Anti-B。',
        en: 'Then one’s own blood would clump. Group A has Anti-B.'
      }
    },
    {
      claim: { de: '„Wer Gruppe 0 hat, verträgt auch Blut von allen.“', zh: '“0 型的人也能接受所有人的血。”', en: '"People with group 0 also tolerate blood from everyone."' },
      fix: {
        de: 'Umgekehrt: 0 kann seine roten Blutkörperchen allen geben, verträgt aber nur die von 0.',
        zh: '正好相反：0 型的红细胞可以给所有人，但自己只能接受 0 型的。',
        en: 'It is the other way round: 0 can give its red blood cells to everyone but tolerates only those of 0.'
      }
    },
    {
      claim: { de: '„Verklumpen ist dasselbe wie Gerinnen.“', zh: '“凝集和凝血是一回事。”', en: '"Clumping is the same as clotting."' },
      fix: {
        de: 'Beim Gerinnen bildet sich ein Netz aus Eiweißfäden und verschließt eine Wunde. Beim Verklumpen kleben Antikörper die Zellen aneinander.',
        zh: '凝血时，蛋白质细丝结成网，把伤口封住。凝集时，是抗体把细胞粘在一起。',
        en: 'In clotting a net of protein threads forms and closes a wound. In clumping antibodies stick the cells together.'
      }
    }
  ],
  life: {
    de: '**Wie häufig sind die Gruppen?** In Deutschland haben etwa 43 % der Menschen A, 41 % haben 0, 11 % haben B und 5 % haben AB. Für einen Empfänger mit A kommen also rund 84 % als Spender infrage, für einen mit 0 nur 41 %. In anderen Ländern ist die Verteilung anders. In China zum Beispiel kommt B deutlich häufiger vor.\n\n**Wer hat es entdeckt?** Karl Landsteiner mischte um 1900 in Wien das Blut seiner Kollegen und sah, dass es nur bei manchen Paaren verklumpte. Vorher war jede Blutübertragung ein Glücksspiel. Er bekam dafür den Nobelpreis.\n\n**Blut spenden** darf man in Deutschland ab 18 Jahren. Eine Spende ist etwa 500 mL. Rote Blutkörperchen sind gekühlt nur rund sechs Wochen haltbar, deshalb braucht man ständig Nachschub.\n\n**Am Krankenbett** prüft die Ärztin vor jeder Übertragung noch einmal mit einer kleinen Testkarte, ob die Gruppe stimmt. Sie sieht fast genauso aus wie die beiden Näpfe in dieser Lektion.',
    zh: '**各种血型有多常见？** 在德国，约 43 % 的人是 A 型，41 % 是 0 型，11 % 是 B 型，5 % 是 AB 型。所以对 A 型受血者来说，约 84 % 的人可以供血，对 0 型受血者只有 41 %。其他国家的分布不同，例如在中国，B 型明显更常见。\n\n**是谁发现的？** 1900 年前后，卡尔·兰德施泰纳在维也纳把同事们的血互相混合，发现只有某些组合会凝集。在此之前，每次输血都像赌博。他因此获得了诺贝尔奖。\n\n**献血**在德国要年满 18 岁。一次约献 500 mL。红细胞冷藏也只能保存六周左右，所以需要不断补充。\n\n**在病床旁**，每次输血前医生还要用一张小小的测试卡再检查一次血型。它看起来几乎和本课的两个小杯一样。',
    en: '**How common are the groups?** In Germany about 43 % of people have A, 41 % have 0, 11 % have B and 5 % have AB. So for a recipient with A about 84 % could be donors, for one with 0 only 41 %. In other countries the shares are different. In China, for example, B is clearly more common.\n\n**Who discovered it?** Around 1900 Karl Landsteiner mixed the blood of his colleagues in Vienna and saw that it clumped only for some pairs. Before that every blood transfusion was a gamble. He received the Nobel Prize for it.\n\n**Donating blood** is allowed in Germany from the age of 18. One donation is about 500 mL. Even when cooled, red blood cells keep only for about six weeks, so new supplies are always needed.\n\n**At the bedside** the doctor checks once more before every transfusion with a small test card whether the group is right. It looks almost exactly like the two wells in this lesson.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Patient hat Gruppe A. Welche roten Blutkörperchen würden in seinem Blut verklumpen?',
        zh: '一位患者是 A 型。哪些红细胞会在他的血液里凝集？',
        en: 'A patient has group A. Which red blood cells would clump in the patient’s blood?'
      },
      options: [
        { de: 'die von B und AB', zh: 'B 型和 AB 型的', en: 'those of B and AB' },
        { de: 'nur die von B', zh: '只有 B 型的', en: 'only those of B' },
        { de: 'die von B und 0', zh: 'B 型和 0 型的', en: 'those of B and 0' }
      ],
      answer: 0,
      explain: {
        de: 'Sein Anti-B greift alle Zellen mit dem Antigen B an, also B und AB.',
        zh: '他的 Anti-B 会攻击所有带抗原 B 的细胞，即 B 型和 AB 型。',
        en: 'The Anti-B attacks all cells with the antigen B, that is B and AB.'
      }
    },
    {
      q: {
        de: 'Eine Mutter hat Gruppe 0, der Vater hat AB. A und B setzen sich gegen 0 durch. Welche Gruppen sind bei den Kindern möglich?',
        zh: '母亲是 0 型，父亲是 AB 型。A 和 B 相对于 0 是显性的。孩子可能是什么血型？',
        en: 'A mother has group 0, the father has AB. A and B win over 0. Which groups are possible in the children?'
      },
      options: [{ de: 'A oder B', zh: 'A 型或 B 型', en: 'A or B' }, { de: '0 oder AB', zh: '0 型或 AB 型', en: '0 or AB' }, { de: 'nur AB', zh: '只有 AB 型', en: 'only AB' }],
      answer: 0,
      explain: {
        de: 'Von der Mutter kommt immer 0, vom Vater A oder B. A mit 0 ergibt A, B mit 0 ergibt B.',
        zh: '母亲总是给 0，父亲给 A 或 B。A 加 0 是 A 型，B 加 0 是 B 型。',
        en: 'From the mother there is always 0, from the father A or B. A with 0 gives A, B with 0 gives B.'
      }
    },
    {
      q: {
        de: 'Warum ist bei der Spende roter Blutkörperchen Gruppe AB der Empfänger, der alle A-, B- und 0-Zellen verträgt?',
        zh: '输红细胞时，为什么 AB 型受血者能接受 A、B、0 型的所有细胞？',
        en: 'When red blood cells are given, why is group AB the recipient that tolerates all A, B and 0 cells?'
      },
      options: [
        { de: 'Weil im Plasma weder Anti-A noch Anti-B ist.', zh: '因为血浆里既没有 Anti-A，也没有 Anti-B。', en: 'Because the plasma has neither Anti-A nor Anti-B.' },
        { de: 'Weil AB-Zellen keine Antigene tragen.', zh: '因为 AB 型细胞不带抗原。', en: 'Because AB cells carry no antigens.' },
        { de: 'Weil AB besonders viele Antikörper hat.', zh: '因为 AB 型的抗体特别多。', en: 'Because AB has especially many antibodies.' }
      ],
      answer: 0,
      explain: { de: 'Ohne passende Antikörper kann nichts verkleben.', zh: '没有对应的抗体，就不会粘在一起。', en: 'Without matching antibodies nothing can stick together.' }
    }
  ],
  ledger: [{ v: 84, calc: () => 43 + 41, note: '% possible donors for A' }, { v: 100, calc: () => 43 + 41 + 11 + 5, note: 'sum of the shares' }]
});
