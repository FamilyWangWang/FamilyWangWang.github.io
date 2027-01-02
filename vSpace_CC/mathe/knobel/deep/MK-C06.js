/* MK-C06 · Wissen: Falsche Münzen: wie viel verrät eine Waage? */
Lab.deep({
  id: 'MK-C06',
  lead: {
    de: 'Eine Balkenwaage gibt nur drei Antworten. Daraus kann man ausrechnen, wie viele Wägungen mindestens nötig sind, und einen Plan bauen, der genau mit dieser Zahl auskommt.',
    zh: '天平只有三种回答。由此能算出至少要称几次，还能设计出正好用这么多次的方案。',
    en: 'A beam balance gives only three answers. From this you can work out how many weighings are needed at least, and build a plan that manages with exactly this number.'
  },
  seen: {
    de: '<table><tr><th>Wägungen</th><th>mögliche Ergebnisse</th><th>Münzen, wenn eine schwerer ist</th><th>Münzen, wenn nur „falsch“ bekannt ist</th></tr><tr><td>1</td><td>3</td><td>bis 3</td><td>–</td></tr><tr><td>2</td><td>9</td><td>bis 9</td><td>3</td></tr><tr><td>3</td><td>27</td><td>bis 27</td><td>3 bis 12</td></tr></table>',
    zh: '<table><tr><th>称量次数</th><th>可能的结果</th><th>已知假币较重时的枚数</th><th>只知道“有假”时的枚数</th></tr><tr><td>1</td><td>3</td><td>最多 3</td><td>–</td></tr><tr><td>2</td><td>9</td><td>最多 9</td><td>3</td></tr><tr><td>3</td><td>27</td><td>最多 27</td><td>3 到 12</td></tr></table>',
    en: '<table><tr><th>weighings</th><th>possible results</th><th>coins if one is heavier</th><th>coins if only “false” is known</th></tr><tr><td>1</td><td>3</td><td>up to 3</td><td>–</td></tr><tr><td>2</td><td>9</td><td>up to 9</td><td>3</td></tr><tr><td>3</td><td>27</td><td>up to 27</td><td>3 to 12</td></tr></table>'
  },
  why: {
    de: '**Warum legt man nicht die Hälfte auf jede Seite?** Bei acht Münzen klingt 4 gegen 4 natürlich. Dann gibt es aber nie Gleichgewicht, und eine der drei Antworten bleibt ungenutzt. Übrig bleiben 4 Kandidaten. Bei 3 gegen 3 und 2 auf dem Tisch bleiben höchstens 3. Der Haufen **auf dem Tisch** ist genauso wichtig wie die Schalen.\n\n**Warum ist Dritteln das Beste?** Nach einer Wägung gehört jeder Kandidat zu genau einer der drei Antworten. Die Kandidaten werden also auf drei Gruppen verteilt. Die größte Gruppe enthält mindestens ein Drittel davon. Mit dieser Gruppe muss man im ungünstigsten Fall rechnen. Besser als ein Drittel geht es also nie.\n\n**Warum reichen n Wägungen höchstens für 3ⁿ Möglichkeiten?** Notiere die Antworten als Folge, zum Beispiel „links, gleich“. Bei zwei Wägungen gibt es 3 · 3 = 9 Folgen. Führen zwei verschiedene Möglichkeiten zur selben Folge, sieht man am Ende zweimal dasselbe und kann sie nicht unterscheiden. Man braucht also mindestens so viele Folgen wie Möglichkeiten.\n\n**Warum ist das nur die halbe Lösung?** Die Schranke sagt, was **nicht** geht. Ob die verbleibende Zahl wirklich ausreicht, zeigt erst ein Plan. Bei 9 Münzen passt beides zusammen: Zwei Wägungen sind nötig, und 3 gegen 3, dann 1 gegen 1 genügt.\n\n**Was ändert sich, wenn man nicht weiß, ob die Münze leichter oder schwerer ist?** Dann ist jede Münze auf zwei Arten verdächtig. Zwölf Münzen ergeben 24 Möglichkeiten. Liegt eine Münze links und sinkt die linke Schale, kann sie nur noch **zu schwer** sein. Liegt sie rechts, kann sie nur noch **zu leicht** sein. Eine Wägung streicht also oft eine der beiden Arten.\n\n**Warum muss man mit 4 gegen 4 beginnen?** Nach der ersten Wägung bleiben noch zwei, also dürfen höchstens 9 Möglichkeiten übrig sein. Legt man a Münzen auf jede Seite, bleiben bei Ausschlag a + a Möglichkeiten und bei Gleichgewicht 2 · (12 − 2a). Aus 2a ≤ 9 folgt a ≤ 4. Aus 24 − 4a ≤ 9 folgt a ≥ 4, denn a = 3 ergäbe noch 12. Es bleibt nur a = 4.\n\n**Musterlösung: zwölf Münzen, drei Wägungen.** „Wir wiegen 1, 2, 3, 4 gegen 5, 6, 7, 8.\n\n**Fall A, Gleichgewicht:** Die falsche ist unter 9 bis 12, und 1 bis 8 sind echt. Wir wiegen 9, 10, 11 gegen 1, 2, 3. Bei Gleichgewicht ist es die 12, und ein Vergleich mit der 1 zeigt, ob sie leichter oder schwerer ist. Bei Ausschlag wissen wir, ob die falsche zu schwer oder zu leicht ist. Dann genügt 9 gegen 10: Die passende ist falsch, bei Gleichgewicht ist es die 11.\n\n**Fall B, links sinkt:** Entweder ist eine von 1 bis 4 zu schwer oder eine von 5 bis 8 zu leicht. Wir wiegen 1, 2, 5 gegen 3, 4, 6.\n\n– Sinkt wieder links, bleiben „1 schwer“, „2 schwer“ oder „6 leicht“. Wir wiegen 1 gegen 2. Die schwerere ist falsch, bei Gleichgewicht die 6.\n– Sinkt rechts, bleiben „3 schwer“, „4 schwer“ oder „5 leicht“. Wir wiegen 3 gegen 4.\n– Bei Gleichgewicht ist die 7 oder die 8 zu leicht. Wir wiegen 7 gegen 8.\n\n**Fall C, rechts sinkt:** genauso mit vertauschten Rollen.“\n\n**Was ist der Trick im Fall B?** Münze 5 wechselt von rechts nach links, und 3 und 4 wechseln von links nach rechts. Münzen, die die Seite **tauschen**, verraten sich dadurch, dass die Waage kippt. Münzen, die man herausnimmt, verraten sich durch Gleichgewicht. Münzen, die liegen bleiben, durch dieselbe Antwort wie vorher. So entstehen wieder drei fast gleich große Gruppen: 3, 3 und 2.',
    zh: '**为什么不是每边放一半？** 八枚硬币时，4 对 4 看起来很自然。但那样永远不会平衡，三种回答中有一种白白浪费，最后剩 4 枚可疑的。如果 3 对 3，桌上留 2 枚，最多剩 3 枚。**桌上的那一堆**与两个盘子同样重要。\n\n**为什么分成三份最好？** 称一次之后，每枚可疑的硬币恰好对应三种回答中的一种。也就是把它们分成三组。最大的一组至少占三分之一。在最不利的情形下，就得面对这一组。所以不可能比三分之一更好。\n\n**为什么 n 次称量最多对付 3ⁿ 种可能？** 把回答记成一串，例如“左，平”。两次称量有 3 × 3 = 9 种串。如果两种不同的可能得到同一串，最后看到的一模一样，就分不开。所以串的数目至少要与可能的数目一样多。\n\n**为什么这只是解答的一半？** 界说明什么**做不到**。剩下的次数是否真的够，要靠方案说明。9 枚硬币时两者吻合：两次是必需的，而 3 对 3、再 1 对 1 就够。\n\n**如果不知道假币偏轻还是偏重，有什么变化？** 这时每枚硬币有两种可疑方式。十二枚就有 24 种可能。如果一枚在左盘而左盘下沉，它只可能**偏重**；在右盘的只可能**偏轻**。所以一次称量常常划掉两种方式中的一种。\n\n**为什么必须从 4 对 4 开始？** 第一次之后还剩两次，所以最多只能剩 9 种可能。如果每边放 a 枚，不平衡时剩 a + a 种，平衡时剩 2 × (12 − 2a) 种。由 2a ≤ 9 得 a ≤ 4。由 24 − 4a ≤ 9 得 a ≥ 4，因为 a = 3 时还剩 12 种。只能是 a = 4。\n\n**标准解答：十二枚硬币，称三次。** “用 1、2、3、4 对 5、6、7、8。\n\n**情形 A，平衡：** 假币在 9 到 12 中，1 到 8 都是真的。用 9、10、11 对 1、2、3。如果平衡，假币是 12，再与 1 比较就知道偏轻还是偏重。如果不平衡，就知道了假币是偏重还是偏轻，再用 9 对 10：符合的那枚是假的，平衡则是 11。\n\n**情形 B，左边下沉：** 要么 1 到 4 中有一枚偏重，要么 5 到 8 中有一枚偏轻。用 1、2、5 对 3、4、6。\n\n– 如果又是左边下沉，只剩‘1 重’、‘2 重’或‘6 轻’。用 1 对 2，较重的是假的，平衡则是 6。\n– 如果右边下沉，只剩‘3 重’、‘4 重’或‘5 轻’。用 3 对 4。\n– 如果平衡，7 或 8 偏轻。用 7 对 8。\n\n**情形 C，右边下沉：** 左右互换，做法相同。”\n\n**情形 B 的窍门在哪里？** 硬币 5 从右边换到左边，3 和 4 从左边换到右边。**换边**的硬币会使天平倒向另一边，从而暴露；拿走的硬币会因平衡而暴露；留在原处的硬币会因回答不变而暴露。这样又分成几乎一样大的三组：3、3 和 2。',
    en: '**Why do you not put half on each side?** With eight coins 4 against 4 sounds natural. But then there is never equilibrium, and one of the three answers stays unused. 4 candidates are left. With 3 against 3 and 2 on the table at most 3 are left. The pile **on the table** is just as important as the pans.\n\n**Why is dividing by three best?** After a weighing every candidate belongs to exactly one of the three answers. So the candidates are distributed among three groups. The largest group contains at least a third of them. In the worst case you have to reckon with this group. So it never gets better than a third.\n\n**Why are n weighings enough for at most 3ⁿ possibilities?** Note the answers as a sequence, for example “left, equal”. With two weighings there are 3 · 3 = 9 sequences. If two different possibilities lead to the same sequence, you see the same thing twice in the end and cannot tell them apart. So you need at least as many sequences as possibilities.\n\n**Why is this only half the solution?** The bound says what does **not** work. Whether the remaining number really is enough is shown only by a plan. With 9 coins both fit together: two weighings are necessary, and 3 against 3, then 1 against 1 is enough.\n\n**What changes if you do not know whether the coin is lighter or heavier?** Then every coin is suspicious in two ways. Twelve coins give 24 possibilities. If a coin is on the left and the left pan sinks, it can only be **too heavy**. If it is on the right, it can only be **too light**. So a weighing often crosses out one of the two ways.\n\n**Why do you have to begin with 4 against 4?** After the first weighing two remain, so at most 9 possibilities may be left. If you put a coins on each side, a + a possibilities are left if it tips and 2 · (12 − 2a) if it balances. From 2a ≤ 9 it follows that a ≤ 4. From 24 − 4a ≤ 9 it follows that a ≥ 4, because a = 3 would still give 12. Only a = 4 is left.\n\n**Model solution: twelve coins, three weighings.** “We weigh 1, 2, 3, 4 against 5, 6, 7, 8.\n\n**Case A, balanced:** the false one is among 9 to 12, and 1 to 8 are genuine. We weigh 9, 10, 11 against 1, 2, 3. If balanced it is the 12, and a comparison with the 1 shows whether it is lighter or heavier. If it tips, we know whether the false one is too heavy or too light. Then 9 against 10 is enough: the fitting one is false, if balanced it is the 11.\n\n**Case B, the left sinks:** either one of 1 to 4 is too heavy or one of 5 to 8 is too light. We weigh 1, 2, 5 against 3, 4, 6.\n\n– If the left sinks again, “1 heavy”, “2 heavy” or “6 light” are left. We weigh 1 against 2. The heavier one is false, if balanced the 6.\n– If the right sinks, “3 heavy”, “4 heavy” or “5 light” are left. We weigh 3 against 4.\n– If balanced, the 7 or the 8 is too light. We weigh 7 against 8.\n\n**Case C, the right sinks:** the same with the roles swapped.”\n\n**What is the trick in case B?** Coin 5 changes from right to left, and 3 and 4 change from left to right. Coins that **swap** sides give themselves away because the balance tips over. Coins that are taken out give themselves away by equilibrium. Coins that stay give themselves away by the same answer as before. In this way three groups of almost equal size arise again: 3, 3 and 2.'
  },
  formula: {
    intro: {
      de: 'Damit w Wägungen für M Möglichkeiten reichen können, muss gelten:',
      zh: '要用 w 次称量对付 M 种可能，必须有：',
      en: 'For w weighings to be able to suffice for M possibilities, this must hold:'
    },
    eq: { de: 'M ≤ 3ʷ', zh: 'M ≤ 3ʷ', en: 'M ≤ 3ʷ' },
    read: {
      de: 'Die Zahl der Möglichkeiten ist höchstens so groß wie die Zahl der Ergebnisfolgen.',
      zh: '可能的数目不超过结果串的数目。',
      en: 'The number of possibilities is at most as large as the number of sequences of results.'
    },
    symbols: [['M', { de: 'Zahl der Möglichkeiten', zh: '可能的数目', en: 'number of possibilities' }], ['w', { de: 'Zahl der Wägungen', zh: '称量次数', en: 'number of weighings' }]],
    example: {
      de: '12 Münzen, leichter oder schwerer: M = 24 ≤ 27 = 3 · 3 · 3.',
      zh: '12 枚，偏轻或偏重：M = 24 ≤ 27 = 3 × 3 × 3。',
      en: '12 coins, lighter or heavier: M = 24 ≤ 27 = 3 · 3 · 3.'
    },
    deeper: {
      de: 'Bei Ja-Nein-Fragen steht statt der 3 eine 2: Zehn Fragen unterscheiden höchstens 1024 Dinge, zwanzig schon mehr als eine Million. Die Informatik misst Information deshalb in **Bit**: Ein Bit ist die Antwort auf eine Ja-Nein-Frage. Die Bedingung ist notwendig, aber nicht immer ausreichend: 13 Münzen hätten 26 ≤ 27 Möglichkeiten. Trotzdem reichen drei Wägungen nicht, um die falsche zu finden **und** zu sagen, ob sie leichter oder schwerer ist. Schon die erste Wägung lässt immer mindestens 10 übrig.',
      zh: '是非题把 3 换成 2：十个问题最多区分 1024 样东西，二十个就超过一百万。所以信息学用**比特**来度量信息：一比特就是一个是非题的答案。这个条件是必要的，但不一定充分：13 枚硬币有 26 ≤ 27 种可能，可是三次称量不足以找出假币**并且**判断它偏轻还是偏重，因为第一次称完至少总剩 10 种。',
      en: 'With yes-no questions there is a 2 instead of the 3: ten questions distinguish at most 1024 things, twenty already more than a million. That is why computer science measures information in **bits**: one bit is the answer to a yes-no question. The condition is necessary but not always sufficient: 13 coins would have 26 ≤ 27 possibilities. Still three weighings are not enough to find the false one **and** to say whether it is lighter or heavier. Already the first weighing always leaves at least 10.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit Glück finde ich sie in einer Wägung, also reicht eine.“', zh: '“运气好一次就找到，所以一次够。”', en: '“With luck I find it in one weighing, so one is enough.”' },
      fix: { de: '„Reicht sicher“ heißt: auch im ungünstigsten Fall.', zh: '“一定够”指最不利时也够。', en: '“Certainly enough” means: even in the worst case.' }
    },
    {
      claim: { de: '„27 Ergebnisse, also schaffe ich auch 13 Münzen.“', zh: '“有 27 种结果，所以 13 枚也行。”', en: '“27 results, so I can manage 13 coins too.”' },
      fix: {
        de: 'Die Schranke verbietet nur. Ob es geht, muss ein Plan zeigen.',
        zh: '界只能禁止。做不做得到，要由方案来说明。',
        en: 'The bound only forbids. Whether it works has to be shown by a plan.'
      }
    },
    {
      claim: { de: '„Die Münzen auf dem Tisch erfahren nichts.“', zh: '“桌上的硬币什么信息也没得到。”', en: '“The coins on the table learn nothing.”' },
      fix: { de: 'Doch: Kippt die Waage, sind sie alle echt.', zh: '有的：天平一倾斜，它们就全是真的。', en: 'They do: if the balance tips, they are all genuine.' }
    }
  ],
  life: {
    de: '**Fehlersuche:** In einer Kette aus 16 Lichtern ist ein Kabel kaputt. Wer immer in der Mitte misst, braucht nur vier Messungen.\n\n**Medizin:** Mischt man Proben von vielen Menschen und testet sie gemeinsam, spart man Tests, wenn nur wenige krank sind. Auch hier plant man so, dass jede Antwort möglichst viel verrät.\n\n**Suchen im Computer:** In einer sortierten Liste mit einer Million Einträgen genügen 20 Vergleiche.\n\n**Zum Ausprobieren:** Baue aus einem Kleiderbügel und zwei Bechern eine Waage. Nimm neun gleiche Knöpfe und klebe unter einen ein Stück Knete. Lass jemanden mischen und finde ihn in zwei Wägungen.\n\n**Aufgabe zum Weiterdenken:** Du hast vier Münzen, **höchstens** eine ist falsch, sie kann leichter oder schwerer sein. Dazu hast du beliebig viele echte Münzen. Warum reichen zwei Wägungen vielleicht? Finde einen Plan, der die falsche findet, sagt, ob sie leichter oder schwerer ist, oder zeigt, dass alle echt sind. Tipp: Zähle zuerst die Möglichkeiten.',
    zh: '**查找故障：** 一串 16 盏灯中有一处电线断了。每次都在中间测量，只需四次。\n\n**医学：** 把许多人的样本混在一起检测，如果病人很少，就能省下很多次检测。这里也要设计得让每个回答透露尽可能多的信息。\n\n**计算机搜索：** 在一百万项的有序列表中，20 次比较就够。\n\n**动手试试：** 用衣架和两个杯子做一架天平。拿九颗一样的扣子，在一颗下面粘一小块橡皮泥。请别人打乱，再用两次称量找出来。\n\n**思考题：** 你有四枚硬币，**最多**一枚是假的，可能偏轻也可能偏重。另外有任意多枚真币。为什么称两次也许够？找一个方案：能找出假币并说出它偏轻还是偏重，或者说明全是真的。提示：先数可能。',
    en: '**Finding faults:** in a chain of 16 lights a cable is broken. Whoever always measures in the middle needs only four measurements.\n\n**Medicine:** if you mix samples of many people and test them together, you save tests when only few are ill. Here too you plan so that every answer reveals as much as possible.\n\n**Searching in a computer:** in a sorted list with a million entries 20 comparisons are enough.\n\n**Try it out:** build a balance from a clothes hanger and two cups. Take nine equal buttons and stick a bit of modelling clay under one. Let somebody mix them and find it in two weighings.\n\n**A problem to think about:** you have four coins, **at most** one is false, it can be lighter or heavier. In addition you have as many genuine coins as you like. Why are two weighings perhaps enough? Find a plan that finds the false one and says whether it is lighter or heavier, or shows that all are genuine. Hint: count the possibilities first.'
  },
  quiz: [
    {
      q: {
        de: 'Genau eine von **30** Münzen ist leichter. Wie viele Wägungen braucht man **mindestens**, damit es sicher klappt?',
        zh: '**30** 枚硬币中恰好一枚较轻。要保证成功，**至少**需要称几次？',
        en: 'Exactly one of **30** coins is lighter. How many weighings are needed **at least** so that it certainly works?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '10', zh: '10', en: '10' }],
      answer: 1,
      explain: {
        de: '30 > 27, also reichen drei nicht. Mit vier geht es: 10, 10, 10 und so weiter.',
        zh: '30 > 27，三次不够。四次可以：分成 10、10、10，依此类推。',
        en: '30 > 27, so three are not enough. With four it works: 10, 10, 10 and so on.'
      }
    },
    {
      q: {
        de: 'Im Fall B ist die zweite Wägung (1, 2, 5 gegen 3, 4, 6) im **Gleichgewicht**. Welche Münzen sind noch verdächtig?',
        zh: '在情形 B 中，第二次称量（1、2、5 对 3、4、6）**平衡**。还有哪些硬币可疑？',
        en: 'In case B the second weighing (1, 2, 5 against 3, 4, 6) is **balanced**. Which coins are still suspicious?'
      },
      options: [{ de: '7 und 8', zh: '7 和 8', en: '7 and 8' }, { de: '9 bis 12', zh: '9 到 12', en: '9 to 12' }, { de: '5 und 6', zh: '5 和 6', en: '5 and 6' }],
      answer: 0,
      explain: {
        de: '1 bis 6 sind jetzt echt, 9 bis 12 schon seit der ersten Wägung.',
        zh: '1 到 6 现在都是真的，9 到 12 在第一次称量后就已确定。',
        en: '1 to 6 are now genuine, 9 to 12 have been since the first weighing.'
      }
    },
    {
      q: {
        de: 'Sechs Münzen, eine ist schwerer. Welche erste Wägung lässt im schlechtesten Fall die **wenigsten** Kandidaten übrig?',
        zh: '六枚硬币，一枚较重。哪种首次称量在最坏情形下剩下的可疑硬币**最少**？',
        en: 'Six coins, one is heavier. Which first weighing leaves the **fewest** candidates in the worst case?'
      },
      options: [{ de: '1 gegen 1', zh: '1 对 1', en: '1 against 1' }, { de: '3 gegen 3', zh: '3 对 3', en: '3 against 3' }, { de: '2 gegen 2', zh: '2 对 2', en: '2 against 2' }],
      answer: 2,
      explain: {
        de: 'Es bleiben immer 2. Bei 3 gegen 3 sind es 3, bei 1 gegen 1 bis zu 4.',
        zh: '总是剩 2 枚。3 对 3 剩 3 枚，1 对 1 最多剩 4 枚。',
        en: '2 are always left. With 3 against 3 there are 3, with 1 against 1 up to 4.'
      }
    }
  ],
  ledger: [
    { v: 9, calc: () => 3 * 3, note: '' },
    { v: 27, calc: () => 3 ** 3, note: '' },
    { v: 24, calc: () => 12 * 2, note: '' },
    { v: 12, calc: () => 2 * (12 - 2 * 3), note: '' },
    { v: 8, calc: () => 2 * (12 - 2 * 4), note: '' },
    { v: 26, calc: () => 13 * 2, note: '' },
    { v: 1024, calc: () => 2 ** 10, note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' },
    { v: 20, calc: () => Math.ceil(Math.log2(1e6)), note: '' },
    { v: 10, calc: () => Math.min(...[1, 2, 3, 4, 5, 6].map(a => Math.max(2 * a, 2 * (13 - 2 * a)))), note: '' }
  ]
});
