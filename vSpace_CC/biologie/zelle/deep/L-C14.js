/* L-C14 · Wissen: Stammbäume lesen: Wer trägt das Merkmal weiter? */
Lab.deep({
  id: 'L-C14',
  lead: {
    de: 'Aus ein paar Quadraten und Kreisen kann man mehr herauslesen, als man denkt. Der Trick: nicht raten, welcher Erbgang passt, sondern ausschließen, welcher **nicht** passt.',
    zh: '从几个方块和圆圈里，能读出比想象中多的东西。诀窍是：不去猜哪种遗传方式对，而是排除哪种**不可能**。',
    en: 'From a few squares and circles one can read more than one thinks. The trick: do not guess which kind of inheritance fits, but rule out which does **not** fit.'
  },
  seen: {
    de: 'Was der Computer beim Durchprobieren fand:\n\n<table><tr><th>Familie</th><th>Merkmal bei</th><th>dominant</th><th>rezessiv</th><th>X-chromosomal rezessiv</th></tr><tr><td>A</td><td>7</td><td>unmöglich</td><td>möglich</td><td>unmöglich</td></tr><tr><td>B</td><td>1, 2, 3, 6, 8</td><td>möglich</td><td>unmöglich</td><td>unmöglich</td></tr><tr><td>C</td><td>1, 6</td><td>unmöglich</td><td>möglich</td><td>möglich</td></tr></table>',
    zh: '计算机逐一尝试的结果：\n\n<table><tr><th>家庭</th><th>有该性状的人</th><th>显性</th><th>隐性</th><th>X 染色体隐性</th></tr><tr><td>A</td><td>7</td><td>不可能</td><td>可能</td><td>不可能</td></tr><tr><td>B</td><td>1、2、3、6、8</td><td>可能</td><td>不可能</td><td>不可能</td></tr><tr><td>C</td><td>1、6</td><td>不可能</td><td>可能</td><td>可能</td></tr></table>',
    en: 'What the computer found by trying everything:\n\n<table><tr><th>family</th><th>trait in</th><th>dominant</th><th>recessive</th><th>X-linked recessive</th></tr><tr><td>A</td><td>7</td><td>impossible</td><td>possible</td><td>impossible</td></tr><tr><td>B</td><td>1, 2, 3, 6, 8</td><td>possible</td><td>impossible</td><td>impossible</td></tr><tr><td>C</td><td>1, 6</td><td>impossible</td><td>possible</td><td>possible</td></tr></table>'
  },
  why: {
    de: '**Was heißt dominant und rezessiv?** Jeder Mensch hat fast jedes Gen zweimal, einmal von der Mutter und einmal vom Vater. Die Ausführungen heißen [[allel|Allele]]. Ein dominantes Allel (A) zeigt sich schon, wenn es einmal da ist. Ein rezessives (a) zeigt sich nur, wenn beide Allele a sind. Wer Aa ist, trägt a unsichtbar weiter, er ist **Überträger**.\n\n**Mit welcher Frage beginnt man?** Suche ein Elternpaar, das gleich ist, und ein Kind, das anders ist. Haben beide Eltern das Merkmal **nicht**, das Kind aber doch, dann ist es rezessiv. Es muss ja verborgen in beiden Eltern gesteckt haben. Haben **beide** Eltern das Merkmal und ein Kind nicht, dann ist es dominant. Diese beiden Muster entscheiden fast jede Aufgabe. In Familie A ist es Kind 7, in Familie B Sohn 4.\n\n**Wann liegt das Gen auf dem X?** Frauen haben zwei X, Männer nur eines. Ein einziges a auf dem X genügt beim Mann, denn das Y hat kein Gegenstück. Darum trifft es viel mehr Männer als Frauen. Der Vater gibt sein X nur an Töchter weiter, der Sohn bekommt das Y. Eine Vererbung vom Vater auf den Sohn ist also über das X ausgeschlossen.\n\n**Wie schließt man das X bei Familie A aus?** Tochter 7 zeigt das Merkmal, bräuchte also ein a auf beiden X. Eines davon käme vom Vater 5. Der hat nur ein X, und trüge es das a, müsste er das Merkmal selbst zeigen. Das tut er nicht. Widerspruch! So eine Begründung verlangen Prüfer.\n\n**Warum bleibt Familie C offen?** Der Großvater 1 und der Enkel 6 zeigen das Merkmal, die Mutter 3 dazwischen nicht. Beim X-Erbgang ist sie Überträgerin, und 5 kann ganz ohne a sein. Beim gewöhnlichen rezessiven Erbgang müsste auch 5, der nicht verwandt ist, zufällig Überträger sein. Ist das Allel selten, etwa bei jedem hundertsten Menschen, dann ist das ziemlich unwahrscheinlich. Bewiesen ist damit nichts, aber man kennt die bessere Vermutung.\n\n**Was bedeutet ein Viertel?** Zwei Überträger Aa geben jeweils zur Hälfte A und zur Hälfte a weiter. Das Kind bekommt mit der Wahrscheinlichkeit 1/2 · 1/2 = 1/4 zweimal a. Das gilt bei **jedem** Kind neu. Drei gesunde Kinder ändern nichts am vierten, denn der Zufall hat kein Gedächtnis.\n\n**Darf man so über Menschen rechnen?** Wahrscheinlichkeiten helfen Familien, Entscheidungen zu treffen. Genau dafür gibt es die humangenetische Beratung. Viele Merkmale hängen aber an vielen Genen und an der Umwelt. Größe, Begabung oder Augenfarbe folgen nicht diesen einfachen Regeln, auch wenn es in älteren Büchern so steht.\n\n**Wie schreibt man die Lösung sauber auf?** In vier Schritten. Erstens das entscheidende Elternpaar mit Kind nennen. Zweitens den Erbgang ausschließen, der dort zum Widerspruch führt. Drittens die Anlagen eintragen, die sicher sind: Wer ein rezessives Merkmal zeigt, ist aa, also haben seine Eltern und alle seine Kinder mindestens ein a. Viertens bei allen, die offen bleiben, ein Fragezeichen setzen, zum Beispiel „A?“ für AA oder Aa. In Familie A bleibt so bei 1, 2, 4, 6 und 8 jeweils eine Stelle offen. Trotzdem muss wenigstens einer der Großeltern 1 und 2 ein a tragen, denn 3 hat es von dort bekommen.',
    zh: '**什么是显性和隐性？** 几乎每个基因，每个人都有两份，一份来自母亲，一份来自父亲。它的不同版本叫[[allel|等位基因]]。显性的（A）只要有一份就表现出来；隐性的（a）只有两份都是 a 时才表现。Aa 的人把 a 不露痕迹地传下去，叫**携带者**。\n\n**先问哪个问题？** 找一对情况相同的父母，和一个与他们不同的孩子。如果父母都**没有**该性状，孩子却有，就是隐性，因为它一定隐藏在父母双方身上。如果父母**都有**，孩子却没有，就是显性。这两种情形几乎能解决所有题目。家庭 A 中是孩子 7，家庭 B 中是儿子 4。\n\n**什么时候基因在 X 上？** 女性有两条 X，男性只有一条。男性的 X 上只要有一个 a 就够了，因为 Y 上没有对应的基因。所以男性患者比女性多得多。父亲的 X 只传给女儿，儿子得到的是 Y。因此通过 X 由父亲传给儿子是不可能的。\n\n**家庭 A 怎样排除 X？** 女儿 7 表现出该性状，所以两条 X 上都要有 a，其中一条来自父亲 5。他只有一条 X，如果上面有 a，他自己就应当表现出来，可他没有。矛盾！阅卷老师要的正是这样的论证。\n\n**为什么家庭 C 没有定论？** 外祖父 1 和外孙 6 有该性状，中间的母亲 3 没有。如果在 X 上，她是携带者，5 可以完全没有 a。如果是普通隐性，没有血缘关系的 5 也必须碰巧是携带者。如果这个基因很少见，比如一百人中才有一个携带者，这就相当不可能。这并没有证明什么，但我们知道哪种推测更好。\n\n**四分之一是什么意思？** 两个 Aa 携带者，各以一半的可能传下 A，一半传下 a。孩子得到两个 a 的可能性是 1/2 · 1/2 = 1/4。对**每个**孩子都重新计算。前三个孩子健康，并不影响第四个，因为偶然没有记忆。\n\n**可以这样计算人的事情吗？** 可能性能帮助家庭作决定，遗传咨询就是为此而设的。但许多特征取决于许多基因和环境。身高、才能或眼睛颜色并不遵循这些简单规律，尽管旧书上这么写。\n\n**怎样把解答写清楚？** 分四步。第一，指出起决定作用的那对父母和孩子。第二，排除在那里出现矛盾的遗传方式。第三，填上能确定的基因型：表现隐性性状的人是 aa，所以他的父母和所有孩子都至少有一个 a。第四，不能确定的地方打问号，例如用“A?”表示 AA 或 Aa。在家庭 A 中，1、2、4、6、8 号各有一处不能确定。尽管如此，1 和 2 这两位长辈中至少有一人带有 a，因为 3 的 a 就是从那里来的。',
    en: '**What do dominant and recessive mean?** Every person has almost every gene twice, once from the mother and once from the father. The versions are called [[allel|alleles]]. A dominant allele (A) already shows if it is there once. A recessive one (a) shows only if both alleles are a. Whoever is Aa passes a on invisibly, that person is a **carrier**.\n\n**With which question does one begin?** Look for a pair of parents who are alike and a child who is different. If both parents do **not** have the trait but the child does, it is recessive. After all it must have been hidden in both parents. If **both** parents have the trait and a child does not, it is dominant. These two patterns decide almost every task. In family A it is child 7, in family B son 4.\n\n**When does the gene lie on the X?** Women have two X, men only one. A single a on the X is enough in a man, because the Y has no counterpart. That is why it affects many more men than women. The father passes his X only to daughters, the son gets the Y. So inheritance from father to son by way of the X is ruled out.\n\n**How does one rule out the X in family A?** Daughter 7 shows the trait, so she would need an a on both X. One of them would come from father 5. He has only one X, and if it carried the a, he would have to show the trait himself. He does not. Contradiction! Examiners ask for just such an argument.\n\n**Why does family C stay open?** Grandfather 1 and grandson 6 show the trait, mother 3 in between does not. With X-linked inheritance she is a carrier, and 5 can be entirely without a. With ordinary recessive inheritance 5, who is not related, would have to be a carrier by chance too. If the allele is rare, say carried by one person in a hundred, this is rather unlikely. That proves nothing, but one knows the better guess.\n\n**What does one quarter mean?** Two carriers Aa each pass on A half of the time and a half of the time. The child gets a twice with the probability 1/2 · 1/2 = 1/4. This holds afresh for **every** child. Three healthy children change nothing for the fourth, because chance has no memory.\n\n**May one calculate about people like this?** Probabilities help families to make decisions. Genetic counselling exists for exactly this. But many traits depend on many genes and on the environment. Height, talent or eye colour do not follow these simple rules, even if older books say so.\n\n**How does one write down the solution neatly?** In four steps. First name the decisive pair of parents with their child. Second rule out the kind of inheritance that leads to a contradiction there. Third enter the genes that are certain: whoever shows a recessive trait is aa, so the parents and all children of that person have at least one a. Fourth put a question mark for everything that stays open, for example "A?" for AA or Aa. In family A one place stays open like this for each of 1, 2, 4, 6 and 8. Still, at least one of the grandparents 1 and 2 must carry an a, because 3 got it from there.'
  },
  formula: {
    intro: {
      de: 'Zwei gesunde Überträger Aa. Unabhängige Ereignisse werden malgenommen:',
      zh: '两个不表现的携带者 Aa。互相独立的事件，可能性相乘：',
      en: 'Two healthy carriers Aa. Independent events are multiplied:'
    },
    eq: 'P(aa) = 1/2 · 1/2 = 1/4',
    read: {
      de: 'Wahrscheinlichkeit für zweimal a gleich ein halb mal ein halb, also ein Viertel.',
      zh: '得到两个 a 的概率等于二分之一乘二分之一，即四分之一。',
      en: 'Probability of a twice equals one half times one half, that is one quarter.'
    },
    symbols: [
      ['P(aa)', { de: 'Wahrscheinlichkeit, dass das Kind das rezessive Merkmal zeigt', zh: '孩子表现隐性性状的概率', en: 'probability that the child shows the recessive trait' }],
      ['1/2', { de: 'Wahrscheinlichkeit, dass ein Elternteil sein a weitergibt', zh: '父母一方传下 a 的概率', en: 'probability that one parent passes on the a' }]
    ],
    example: {
      de: 'Mindestens eines von zwei Kindern betroffen: 1 − 3/4 · 3/4 = 1 − 9/16 = 7/16, also etwa 44 %.',
      zh: '两个孩子中至少一个表现的概率：1 − 3/4 · 3/4 = 1 − 9/16 = 7/16，约 44 %。',
      en: 'At least one of two children affected: 1 − 3/4 · 3/4 = 1 − 9/16 = 7/16, that is about 44 %.'
    },
    deeper: {
      de: 'Eine beliebte Zusatzfrage: Kind 6 in Familie A ist gesund. Wie wahrscheinlich ist es Überträger? Man möchte 1/2 sagen, das ist aber falsch. Von den vier gleich wahrscheinlichen Fällen AA, Aa, aA, aa fällt aa weg, denn 6 ist ja gesund. Es bleiben drei Fälle, und zwei davon sind Überträger: 2/3. Heiratet 6 eine Frau, die sicher Überträgerin ist, dann ist ein Kind mit 2/3 · 1/4 = 1/6 betroffen. In Wettbewerben verrät genau dieser Schritt, wer nur Regeln kennt und wer sie versteht.',
      zh: '常见的附加题：家庭 A 的孩子 6 不表现该性状。他是携带者的概率是多少？人们会想说 1/2，但这是错的。AA、Aa、aA、aa 四种情况可能性相同，而 6 不表现，所以排除 aa。剩下三种，其中两种是携带者：2/3。如果 6 与一位确定是携带者的女性结婚，孩子表现的概率是 2/3 · 1/4 = 1/6。竞赛中正是这一步，能看出谁只背规则，谁真正理解。',
      en: 'A popular extra question: child 6 in family A is healthy. How likely is he a carrier? One would like to say 1/2, but that is wrong. Of the four equally likely cases AA, Aa, aA, aa the case aa drops out, since 6 is healthy. Three cases remain, and two of them are carriers: 2/3. If 6 marries a woman who is certainly a carrier, a child is affected with 2/3 · 1/4 = 1/6. In competitions exactly this step shows who only knows rules and who understands them.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Dominant heißt häufig.“', zh: '“显性就是常见。”', en: '"Dominant means frequent."' },
      fix: {
        de: 'Es sagt nur, dass ein Allel genügt. Ein sechster Finger wird oft dominant vererbt und ist trotzdem selten.',
        zh: '它只表示一份就够。多指常是显性遗传，却很少见。',
        en: 'It only says that one allele is enough. A sixth finger is often inherited as dominant and is still rare.'
      }
    },
    {
      claim: {
        de: '„Ein Viertel heißt: Von vier Kindern ist genau eines betroffen.“',
        zh: '“四分之一就是四个孩子里正好有一个。”',
        en: '"One quarter means: of four children exactly one is affected."'
      },
      fix: {
        de: 'Das ist nur der Durchschnitt über viele Familien. Mit der Wahrscheinlichkeit 0,32 ist es bei vier Kindern keines.',
        zh: '那只是许多家庭的平均值。四个孩子都不表现的概率是 0.32。',
        en: 'That is only the average over many families. With the probability 0.32 it is none of four children.'
      }
    },
    {
      claim: { de: '„Nur Männer betroffen, also liegt es sicher auf dem X.“', zh: '“只有男性有，所以一定在 X 上。”', en: '"Only men affected, so it certainly lies on the X."' },
      fix: {
        de: 'In einer kleinen Familie kann das Zufall sein. Sicher wird es erst durch einen Widerspruch bei den anderen Erbgängen.',
        zh: '在小家庭里，这可能只是巧合。只有其他遗传方式出现矛盾，才能确定。',
        en: 'In a small family this can be chance. It becomes certain only through a contradiction in the other kinds of inheritance.'
      }
    }
  ],
  life: {
    de: '**Rot-Grün-Schwäche.** Das Gen liegt auf dem X. Etwa 8 % der Männer, aber nur rund 0,6 % der Frauen in Europa sind betroffen.\n\n**Bluterkrankheit.** Sie wanderte über Töchter der Königin Victoria in mehrere Fürstenhäuser. Die Töchter selbst waren gesund.\n\n**Hundezucht.** Züchter führen Stammbäume, um zu verhindern, dass zwei Überträger derselben Krankheit Junge bekommen.\n\n**Gentest.** Er kann Überträger direkt erkennen. Der Stammbaum sagt, bei wem sich die Frage überhaupt stellt.',
    zh: '**红绿色弱。** 基因在 X 上。欧洲约有 8 % 的男性、但只有约 0.6 % 的女性有色弱。\n\n**血友病。** 它通过维多利亚女王的女儿们传入好几个王室，而女儿们自己并没有发病。\n\n**养狗。** 育种者记录家系图，以防同一种病的两个携带者生育后代。\n\n**基因检测。** 它能直接查出携带者。家系图则告诉我们，谁才需要考虑这个问题。',
    en: '**Red-green weakness.** The gene lies on the X. About 8 % of men but only about 0.6 % of women in Europe are affected.\n\n**Haemophilia.** It travelled through daughters of Queen Victoria into several royal houses. The daughters themselves were healthy.\n\n**Dog breeding.** Breeders keep family trees to prevent two carriers of the same disease from having young.\n\n**Genetic test.** It can detect carriers directly. The family tree tells for whom the question arises at all.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Vater mit einem dominanten Merkmal (Aa, nicht auf dem X) und eine Mutter ohne das Merkmal (aa) bekommen ein Kind. Mit welcher Wahrscheinlichkeit zeigt es das Merkmal?',
        zh: '父亲有显性性状（Aa，不在 X 上），母亲没有（aa）。他们的孩子表现该性状的概率是多少？',
        en: 'A father with a dominant trait (Aa, not on the X) and a mother without the trait (aa) have a child. With what probability does it show the trait?'
      },
      options: [{ de: '1/4', zh: '1/4', en: '1/4' }, { de: '3/4', zh: '3/4', en: '3/4' }, { de: '1/2', zh: '1/2', en: '1/2' }],
      answer: 2,
      explain: { de: 'Es kommt nur darauf an, ob der Vater A oder a weitergibt.', zh: '只看父亲传下 A 还是 a。', en: 'It depends only on whether the father passes on A or a.' }
    },
    {
      q: {
        de: 'Ein Merkmal wird vom Vater an den Sohn vererbt, die Mutter trägt das Allel sicher nicht. Was ist damit ausgeschlossen?',
        zh: '某性状由父亲传给儿子，而母亲确定没有这个基因。这排除了什么？',
        en: 'A trait is passed from father to son, the mother certainly does not carry the allele. What is ruled out by this?'
      },
      options: [
        { de: 'dass das Gen auf dem X liegt', zh: '基因在 X 上', en: 'that the gene lies on the X' },
        { de: 'dass es dominant ist', zh: '它是显性', en: 'that it is dominant' },
        { de: 'dass es erblich ist', zh: '它能遗传', en: 'that it is hereditary' }
      ],
      answer: 0,
      explain: { de: 'Der Sohn bekommt vom Vater das Y, nicht das X.', zh: '儿子从父亲那里得到 Y，而不是 X。', en: 'The son gets the Y from the father, not the X.' }
    },
    {
      q: {
        de: 'Beide Eltern sind Aa. Wie wahrscheinlich sind zwei Kinder nacheinander beide aa?',
        zh: '父母都是 Aa。连续两个孩子都是 aa 的概率是多少？',
        en: 'Both parents are Aa. How likely are two children in a row both aa?'
      },
      options: [{ de: '1/8', zh: '1/8', en: '1/8' }, { de: '1/16', zh: '1/16', en: '1/16' }, { de: '1/2', zh: '1/2', en: '1/2' }],
      answer: 1,
      explain: { de: '1/4 · 1/4 = 1/16.', zh: '1/4 · 1/4 = 1/16。', en: '1/4 · 1/4 = 1/16.' }
    },
    {
      q: {
        de: 'Eine Frau ohne das Merkmal hat einen Vater mit Rot-Grün-Schwäche. Ihr Mann sieht normal. Wie wahrscheinlich ist ein Sohn betroffen?',
        zh: '一位女性没有色弱，她的父亲有红绿色弱，丈夫视觉正常。她的一个儿子有色弱的概率是多少？',
        en: 'A woman without the trait has a father with red-green weakness. Her husband sees normally. How likely is a son to be affected?'
      },
      options: [{ de: 'sicher', zh: '一定', en: 'certain' }, { de: 'unmöglich', zh: '不可能', en: 'impossible' }, { de: '1/2', zh: '1/2', en: '1/2' }],
      answer: 2,
      explain: {
        de: 'Sie hat vom Vater das X mit dem Allel bekommen und gibt es zur Hälfte weiter.',
        zh: '她从父亲那里得到带该基因的 X，以一半的可能传下去。',
        en: 'She received the X with the allele from her father and passes it on half of the time.'
      }
    }
  ],
  ledger: [
    { v: 0.25, calc: () => 0.5 * 0.5, note: '' },
    { v: 44, calc: () => 100 * (1 - 9 / 16), note: '%' },
    { v: 0.32, calc: () => 0.75 ** 4, note: '' },
    { v: 0.667, calc: () => 2 / 3, note: '' },
    { v: 0.1667, calc: () => 2 / 3 / 4, note: '' },
    { v: 0.0625, calc: () => 1 / 16, note: '' },
    { v: 0.6, calc: () => 100 * 0.08 ** 2, note: '%' }
  ]
});
