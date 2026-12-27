/* L-C05 · Wissen: Vom Gen zum Protein */
Lab.deep({
  id: 'L-C05',
  lead: {
    de: 'Ein [[gen]] ist ein Rezept für ein [[protein]]. Die Zelle schreibt es in [[mrna]] ab und übersetzt es am [[ribosom]] in eine Kette aus Aminosäuren. Schon ein vertauschter Buchstabe kann alles oder nichts ändern.',
    zh: '[[gen]]就像制造[[protein]]的配方。细胞把它抄成[[mrna]]，再在[[ribosom]]上翻译成氨基酸链。换错一个字母，可能毫无影响，也可能后果严重。',
    en: 'A [[gen]] is a recipe for a [[protein]]. The cell copies it into [[mrna]] and translates it at the [[ribosom]] into a chain of amino acids. A single exchanged letter can change everything or nothing.'
  },
  seen: {
    de: '**Abschreiben:** Aus der Vorlage TAC CAC GTA wurde AUG GUG CAU.\n\n**Übersetzen:** Die ersten acht Codons der echten Anleitung für Beta-Globin, einen Teil des roten Blutfarbstoffs:\n\n<table><tr><th>Codon</th><td>AUG</td><td>GUG</td><td>CAU</td><td>CUG</td><td>ACU</td><td>CCU</td><td>GAG</td><td>GAG</td></tr><tr><th>Aminosäure</th><td>Met</td><td>Val</td><td>His</td><td>Leu</td><td>Thr</td><td>Pro</td><td>Glu</td><td>Glu</td></tr></table>\n\n**Ein Buchstabe im 7. Codon vertauscht:**\n\n<table><tr><th>aus GAG wird</th><th>Aminosäure</th><th>Folge</th></tr><tr><td>GAA</td><td>Glu</td><td>keine</td></tr><tr><td>GUG</td><td>Val</td><td>Sichelzell-Hämoglobin</td></tr><tr><td>UAG</td><td>Stopp</td><td>Kette endet nach 6 Aminosäuren</td></tr></table>',
    zh: '**抄写：** 模板 TAC CAC GTA 变成 AUG GUG CAU。\n\n**翻译：** 下面是 β-珠蛋白（血红蛋白的一部分）真实说明中的前八个密码子：\n\n<table><tr><th>密码子</th><td>AUG</td><td>GUG</td><td>CAU</td><td>CUG</td><td>ACU</td><td>CCU</td><td>GAG</td><td>GAG</td></tr><tr><th>氨基酸</th><td>Met</td><td>Val</td><td>His</td><td>Leu</td><td>Thr</td><td>Pro</td><td>Glu</td><td>Glu</td></tr></table>\n\n**第 7 个密码子换了一个字母：**\n\n<table><tr><th>GAG 变成</th><th>氨基酸</th><th>后果</th></tr><tr><td>GAA</td><td>Glu</td><td>无</td></tr><tr><td>GUG</td><td>Val</td><td>镰状血红蛋白</td></tr><tr><td>UAG</td><td>停止</td><td>链在 6 个氨基酸后结束</td></tr></table>',
    en: '**Copying:** The template TAC CAC GTA became AUG GUG CAU.\n\n**Translating:** The first eight codons of the real instructions for beta-globin, a part of the red blood pigment:\n\n<table><tr><th>codon</th><td>AUG</td><td>GUG</td><td>CAU</td><td>CUG</td><td>ACU</td><td>CCU</td><td>GAG</td><td>GAG</td></tr><tr><th>amino acid</th><td>Met</td><td>Val</td><td>His</td><td>Leu</td><td>Thr</td><td>Pro</td><td>Glu</td><td>Glu</td></tr></table>\n\n**One letter changed in the 7th codon:**\n\n<table><tr><th>GAG becomes</th><th>amino acid</th><th>effect</th></tr><tr><td>GAA</td><td>Glu</td><td>none</td></tr><tr><td>GUG</td><td>Val</td><td>sickle cell haemoglobin</td></tr><tr><td>UAG</td><td>stop</td><td>chain ends after 6 amino acids</td></tr></table>'
  },
  why: {
    de: '**Warum zwei Schritte?** Ein Gen gibt es in der Zelle nur ein- oder zweimal. Von einer aktiven Vorlage kann sie aber Hunderte Kopien ziehen, und jede Kopie wird von vielen Ribosomen zugleich gelesen. So entstehen in kurzer Zeit sehr viele Proteine. Wird das Protein nicht mehr gebraucht, baut die Zelle die mRNA einfach ab.\n\n**Warum drei Buchstaben pro Wort?** Mit einem Buchstaben ließen sich 4 Aminosäuren benennen, mit zwei 4 · 4 = 16. Gebraucht werden aber 20. Erst mit drei Buchstaben reicht es: 4 · 4 · 4 = 64 Codons. Das sind sogar zu viele. Deshalb haben die meisten Aminosäuren mehrere Codons, zum Beispiel GAG und GAA für Glu. Das macht den Code robust gegen Fehler.\n\n**Wer übersetzt?** Kleine RNA-Moleküle, die tRNA. Jede hat an einem Ende drei Buchstaben, die zu einem Codon passen, und trägt am anderen Ende die zugehörige [[aminosaeure]]. Das Ribosom hält alles in der richtigen Lage und verknüpft die Aminosäuren. In menschlichen Zellen schafft es etwa fünf pro Sekunde.\n\n**Wo fängt es an und wo hört es auf?** AUG ist das Startzeichen und steht zugleich für Met. UAA, UAG und UGA sind Stoppzeichen. Zu ihnen passt keine tRNA, also löst sich die Kette ab. Das Met am Anfang wird bei vielen Proteinen später abgeschnitten. In Büchern heißt die Stelle der Sichelzell-Mutation deshalb Position 6, obwohl es das 7. Codon ist.\n\n**Warum ist die Form so wichtig?** Die Kette faltet sich, weil manche Aminosäuren Wasser mögen und andere es meiden. Nur in der richtigen Form kann das Protein arbeiten. Glu trägt eine negative Ladung und liegt beim Hämoglobin außen im Wasser. Val meidet Wasser. Steht es an derselben Stelle, haften die Moleküle ohne Sauerstoff aneinander und bilden lange Stäbe. Sie verbiegen das rote Blutkörperchen zu einer Sichel.\n\n**Und wenn ein Buchstabe fehlt?** Dann verschiebt sich das Leseraster: Aus AUG GUG CAU wird ohne das erste G nach AUG plötzlich AUG UGC AU… Alle folgenden Wörter sind anders. Solche Fehler sind meist schlimmer als ein Tausch.\n\n**Gilt der Code überall?** Fast. Bakterien, Pflanzen und Menschen lesen dieselben Wörter mit derselben Bedeutung, mit wenigen kleinen Ausnahmen. Das ist ein starker Hinweis darauf, dass alle Lebewesen gemeinsame Vorfahren haben.\n\n**Ist jeder Abschnitt der DNA ein Gen für ein Protein?** Nein. Beim Menschen gibt es rund 20 000 solche Gene, und ihre eigentlichen Bauanleitungen machen nur etwa 1 bis 2 % der DNA aus. Andere Abschnitte regeln, wann und wo ein Gen abgelesen wird. Bei vielen weiteren Abschnitten weiß man bis heute noch nicht, ob sie überhaupt eine Aufgabe haben. Außerdem wird die mRNA in unseren Zellen vor dem Export noch zugeschnitten: Teile ohne Bauanleitung werden entfernt und die übrigen zusammengefügt.',
    zh: '**为什么分两步？** 细胞里一个基因只有一两份，但从一个活跃的模板可以抄出几百份副本，每份副本又能同时被许多核糖体读取。这样短时间内就能造出大量蛋白质。不再需要时，细胞把 mRNA 分解掉就行了。\n\n**为什么每个词三个字母？** 用一个字母能表示 4 种氨基酸，两个字母能表示 4 · 4 = 16 种，但需要 20 种。三个字母才够：4 · 4 · 4 = 64 个密码子。这又太多了，所以大多数氨基酸有几个密码子，例如 GAG 和 GAA 都表示 Glu。这使密码不怕小错误。\n\n**谁来翻译？** 是一种小的 RNA 分子，叫 tRNA。它的一端有三个与密码子配对的字母，另一端带着对应的[[aminosaeure]]。核糖体把一切固定在正确的位置，并把氨基酸连起来。在人的细胞里，每秒约连五个。\n\n**从哪里开始，到哪里结束？** AUG 是起始信号，同时表示 Met。UAA、UAG 和 UGA 是终止信号。没有 tRNA 与它们配对，于是链就脱落下来。许多蛋白质开头的 Met 后来会被切掉。所以书上说镰状细胞突变在第 6 位，虽然它是第 7 个密码子。\n\n**形状为什么这么重要？** 有些氨基酸喜欢水，有些避开水，所以链会折叠起来。只有形状正确，蛋白质才能工作。Glu 带负电荷，在血红蛋白中位于外侧，与水接触。Val 则避开水。如果这个位置换成 Val，没有结合氧气的分子就会彼此粘在一起，形成长棒，把红细胞撑成镰刀形。\n\n**如果少了一个字母呢？** 那么阅读的分组就会错位：AUG GUG CAU 中，去掉 AUG 后面的第一个 G，就成了 AUG UGC AU……后面所有的词都变了。这种错误通常比替换更严重。\n\n**密码到处通用吗？** 几乎是。细菌、植物和人读的是同样的词，意思也相同，只有少数小例外。这有力地说明，所有生物都有共同的祖先。\n\n**DNA 的每一段都是制造蛋白质的基因吗？** 不是。人大约有 20 000 个这样的基因，其中真正的制造说明只占 DNA 的 1 到 2 % 左右。另一些片段控制基因在什么时候、什么地方被读取。还有许多片段，人们还不知道有没有作用。此外，在我们的细胞里，mRNA 送出细胞核之前还要剪裁：去掉不含说明的部分，把其余部分接起来。',
    en: '**Why two steps?** A cell has a gene only once or twice. But it can make hundreds of copies from one active template, and each copy is read by many ribosomes at once. In this way a great many proteins are formed in a short time. When the protein is no longer needed, the cell simply breaks down the mRNA.\n\n**Why three letters per word?** With one letter 4 amino acids could be named, with two 4 · 4 = 16. But 20 are needed. Only three letters are enough: 4 · 4 · 4 = 64 codons. That is even too many. So most amino acids have several codons, for example GAG and GAA for Glu. This makes the code robust against errors.\n\n**Who translates?** Small RNA molecules, the tRNA. Each has three letters at one end that match a codon and carries the corresponding [[aminosaeure]] at the other end. The ribosome holds everything in the right position and links the amino acids. In human cells it manages about five per second.\n\n**Where does it start and where does it stop?** AUG is the start signal and at the same time stands for Met. UAA, UAG and UGA are stop signals. No tRNA matches them, so the chain comes off. In many proteins the Met at the start is cut off later. That is why books call the place of the sickle cell mutation position 6, although it is the 7th codon.\n\n**Why is the shape so important?** The chain folds because some amino acids like water and others avoid it. Only in the right shape can the protein work. Glu carries a negative charge and lies on the outside of haemoglobin, in the water. Val avoids water. If it sits in the same place, molecules without oxygen stick to each other and form long rods. They bend the red blood cell into a sickle.\n\n**And if a letter is missing?** Then the reading frame shifts: AUG GUG CAU without the first G after AUG suddenly becomes AUG UGC AU… All following words are different. Such errors are usually worse than an exchange.\n\n**Is the code the same everywhere?** Almost. Bacteria, plants and people read the same words with the same meaning, with a few small exceptions. This is strong evidence that all living things have common ancestors.\n\n**Is every section of the DNA a gene for a protein?** No. Humans have about 20,000 such genes, and their actual building instructions make up only about 1 to 2 % of the DNA. Other sections control when and where a gene is read. For many more it is not yet known whether they have a task. Besides, in our cells the mRNA is trimmed before it is sent out: parts without instructions are removed and the rest joined together.'
  },
  formula: {
    intro: {
      de: 'Wie viele Wörter gibt es mit n Buchstaben aus einem Alphabet von 4?',
      zh: '字母表有 4 个字母，n 个字母能组成多少个词？',
      en: 'How many words of n letters are there with an alphabet of 4?'
    },
    eq: { de: 'Anzahl = 4ⁿ', zh: '数目 = 4ⁿ', en: 'number = 4ⁿ' },
    read: {
      de: 'Für jede Stelle gibt es 4 Möglichkeiten, und alle werden multipliziert.',
      zh: '每个位置有 4 种可能，全部相乘。',
      en: 'There are 4 possibilities for each place, and all are multiplied.'
    },
    symbols: [['n', { de: 'Buchstaben pro Wort, beim genetischen Code 3', zh: '每个词的字母数，遗传密码为 3', en: 'letters per word, 3 in the genetic code' }]],
    example: {
      de: 'Beta-Globin entsteht zunächst als Kette aus 147 Aminosäuren.\n\n1. Codons: 147 für die Kette und 1 Stopp-Codon, zusammen 148\n\n2. Buchstaben: 148 · 3 = 444\n\n3. Bauzeit bei etwa 5 Aminosäuren pro Sekunde: 147 : 5 ≈ 29 s',
      zh: 'β-珠蛋白最初是由 147 个氨基酸组成的链。\n\n1. 密码子：链需要 147 个，再加 1 个终止密码子，共 148 个\n\n2. 字母：148 · 3 = 444\n\n3. 每秒约连 5 个氨基酸，需要的时间：147 ÷ 5 ≈ 29 s',
      en: 'Beta-globin is first formed as a chain of 147 amino acids.\n\n1. Codons: 147 for the chain and 1 stop codon, 148 in all\n\n2. Letters: 148 · 3 = 444\n\n3. Building time at about 5 amino acids per second: 147 ÷ 5 ≈ 29 s'
    }
  },
  mistakes: [
    {
      claim: { de: '„Jede Mutation ist schädlich.“', zh: '“所有突变都有害。”', en: '"Every mutation is harmful."' },
      fix: {
        de: 'Viele haben keine Folge, wie GAA statt GAG. Manche schaden, wenige bringen einen Vorteil.',
        zh: '许多没有影响，例如 GAG 变成 GAA。有些有害，少数带来好处。',
        en: 'Many have no effect, like GAA instead of GAG. Some do harm, a few bring an advantage.'
      }
    },
    {
      claim: { de: '„Die DNA wandert zum Ribosom.“', zh: '“DNA 会移动到核糖体。”', en: '"The DNA travels to the ribosome."' },
      fix: {
        de: 'Bei Pflanzen, Tieren und Pilzen bleibt sie im Zellkern. Nur die mRNA geht hinaus.',
        zh: '在植物、动物和真菌中，它留在细胞核里。出去的只有 mRNA。',
        en: 'In plants, animals and fungi it stays in the nucleus. Only the mRNA goes out.'
      }
    },
    {
      claim: { de: '„In der mRNA paart sich A mit T.“', zh: '“在 mRNA 中 A 与 T 配对。”', en: '"In mRNA A pairs with T."' },
      fix: {
        de: 'RNA hat kein T, sondern U. Zu einem A der Vorlage kommt also ein U.',
        zh: 'RNA 没有 T，只有 U。所以模板上的 A 对应 U。',
        en: 'RNA has no T but U. So an A on the template gets a U.'
      }
    }
  ],
  life: {
    de: '**Sichelzellkrankheit.** Krank wird, wer die veränderte Anlage von beiden Eltern geerbt hat. Wer sie nur einmal trägt, ist meist gesund und besser vor schwerer Malaria geschützt. Darum ist sie in Teilen Afrikas häufig, wo Malaria vorkommt.\n\n**mRNA-Impfstoffe** bringen eine Kopie des Rezepts für ein Virus-Protein in einige Körperzellen. Die Ribosomen bauen es nach, und das Immunsystem lernt es kennen. Die DNA im Zellkern wird dabei nicht verändert, und die mRNA ist nach kurzer Zeit abgebaut.\n\n**Insulin aus Bakterien.** Weil alle Lebewesen denselben Code lesen, kann man Bakterien das menschliche Gen für Insulin geben. Sie stellen dann das Hormon her, das viele Menschen mit Diabetes brauchen.\n\n**Manche Antibiotika** blockieren nur die Ribosomen von Bakterien. Unsere sind etwas anders gebaut und arbeiten weiter.',
    zh: '**镰状细胞病。** 从父母双方都得到变异基因的人会患病。只有一份的人通常健康，而且更不容易得重症疟疾。所以在有疟疾的非洲部分地区，这种基因很常见。\n\n**mRNA 疫苗**把制造某种病毒蛋白的配方副本送进一些身体细胞。核糖体照着制造，免疫系统就认识了它。细胞核里的 DNA 不会改变，mRNA 不久就被分解。\n\n**用细菌生产胰岛素。** 因为所有生物读同样的密码，可以把人的胰岛素基因交给细菌。细菌就会制造许多糖尿病患者需要的这种激素。\n\n**有些抗生素**只阻断细菌的核糖体。我们的核糖体结构稍有不同，仍能继续工作。',
    en: '**Sickle cell disease.** Those who have inherited the changed gene from both parents become ill. Those who carry it only once are usually healthy and better protected against severe malaria. That is why it is common in parts of Africa where malaria occurs.\n\n**mRNA vaccines** bring a copy of the recipe for a virus protein into some body cells. The ribosomes build it, and the immune system gets to know it. The DNA in the nucleus is not changed, and the mRNA is broken down after a short time.\n\n**Insulin from bacteria.** Because all living things read the same code, one can give bacteria the human gene for insulin. They then produce the hormone that many people with diabetes need.\n\n**Some antibiotics** block only the ribosomes of bacteria. Ours are built a little differently and go on working.'
  },
  quiz: [
    {
      q: {
        de: 'Wie viele Wörter aus 3 Buchstaben gäbe es, wenn das Alphabet nur 2 Buchstaben hätte?',
        zh: '如果字母表只有 2 个字母，能组成多少个 3 个字母的词？',
        en: 'How many words of 3 letters would there be if the alphabet had only 2 letters?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '6', zh: '6', en: '6' }, { de: '9', zh: '9', en: '9' }],
      answer: 0,
      explain: { de: '2 · 2 · 2 = 8. Für 20 Aminosäuren wäre das zu wenig.', zh: '2 · 2 · 2 = 8。对 20 种氨基酸来说不够。', en: '2 · 2 · 2 = 8. For 20 amino acids that would be too few.' }
    },
    {
      q: {
        de: 'In der Mitte eines langen Gens geht ein einzelner Buchstabe verloren. Warum ist das meist schlimmer als ein vertauschter?',
        zh: '一个长基因的中间丢了一个字母。为什么这通常比换错一个字母更严重？',
        en: 'In the middle of a long gene a single letter is lost. Why is this usually worse than an exchanged one?'
      },
      options: [
        { de: 'Weil sich alle folgenden Dreiergruppen verschieben.', zh: '因为后面所有的三字母组都会错位。', en: 'Because all following groups of three are shifted.' },
        { de: 'Weil die DNA dadurch auseinanderfällt.', zh: '因为 DNA 会因此散开。', en: 'Because the DNA falls apart.' },
        { de: 'Weil dann kein Ribosom mehr arbeiten kann.', zh: '因为所有核糖体都不能工作了。', en: 'Because then no ribosome can work any more.' }
      ],
      answer: 0,
      explain: {
        de: 'Ein Tausch ändert höchstens ein Wort, ein Verlust verändert fast alle danach.',
        zh: '替换最多改变一个词，丢失则几乎改变后面所有的词。',
        en: 'An exchange changes one word at most, a loss changes almost all that follow.'
      }
    },
    {
      q: { de: 'Welche Reihenfolge stimmt bei der Herstellung eines Proteins?', zh: '制造蛋白质的正确顺序是什么？', en: 'Which order is right when a protein is made?' },
      options: [
        { de: 'Gen – mRNA – Kette aus Aminosäuren – gefaltetes Protein', zh: '基因 – mRNA – 氨基酸链 – 折叠好的蛋白质', en: 'gene – mRNA – chain of amino acids – folded protein' },
        { de: 'mRNA – Gen – gefaltetes Protein – Kette aus Aminosäuren', zh: 'mRNA – 基因 – 折叠好的蛋白质 – 氨基酸链', en: 'mRNA – gene – folded protein – chain of amino acids' },
        { de: 'Gen – Kette aus Aminosäuren – mRNA – gefaltetes Protein', zh: '基因 – 氨基酸链 – mRNA – 折叠好的蛋白质', en: 'gene – chain of amino acids – mRNA – folded protein' }
      ],
      answer: 0,
      explain: { de: 'Abschreiben, übersetzen, falten.', zh: '抄写、翻译、折叠。', en: 'Copy, translate, fold.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 4 ** 2, note: 'words' },
    { v: 64, calc: () => 4 ** 3, note: 'codons' },
    { v: 148, calc: () => 147 + 1, note: 'codons' },
    { v: 444, calc: () => 148 * 3, note: 'letters' },
    { v: 29, calc: () => 147 / 5, note: 's (29.4)' },
    { v: 10, calc: () => 30 / 3, note: 'quiz' },
    { v: 8, calc: () => 2 ** 3, note: 'quiz' }
  ]
});
