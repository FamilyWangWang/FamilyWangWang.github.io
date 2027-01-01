/* MK-B08 · Wissen: Annehmen, folgern, verwerfen */
Lab.deep({
  id: 'MK-B08',
  lead: {
    de: 'Bei Ritter-und-Schurken-Rätseln hilft kein Raten. Man nimmt etwas an, zieht Schlüsse und schaut, ob die Annahme das übersteht. So arbeiten auch große Beweise.',
    zh: '骑士与无赖的谜题靠猜不行。要先假设，再推理，看假设能不能站得住。大的数学证明也是这样做的。',
    en: 'With knights-and-knaves riddles guessing does not help. You assume something, draw conclusions and see whether the assumption survives. Great proofs work like this too.'
  },
  seen: {
    de: '<table><tr><th>Rätsel</th><th>Aussagen</th><th>Lösung</th></tr><tr><td>1</td><td>A: „Wir sind beide Schurken.“</td><td>A Schurke, B Ritter</td></tr><tr><td>2</td><td>A: „Mindestens einer von uns ist ein Schurke.“</td><td>A Ritter, B Schurke</td></tr><tr><td>3</td><td>A: „B ist ein Schurke.“ B: „C ist ein Schurke.“ C: „A und B sind beide Schurken.“</td><td>A Schurke, B Ritter, C Schurke</td></tr></table>',
    zh: '<table><tr><th>谜题</th><th>说的话</th><th>答案</th></tr><tr><td>1</td><td>A：“我们俩都是无赖。”</td><td>A 无赖，B 骑士</td></tr><tr><td>2</td><td>A：“我们俩至少有一个是无赖。”</td><td>A 骑士，B 无赖</td></tr><tr><td>3</td><td>A：“B 是无赖。”B：“C 是无赖。”C：“A 和 B 都是无赖。”</td><td>A 无赖，B 骑士，C 无赖</td></tr></table>',
    en: '<table><tr><th>riddle</th><th>statements</th><th>solution</th></tr><tr><td>1</td><td>A: “We are both knaves.”</td><td>A knave, B knight</td></tr><tr><td>2</td><td>A: “At least one of us is a knave.”</td><td>A knight, B knave</td></tr><tr><td>3</td><td>A: “B is a knave.” B: “C is a knave.” C: “A and B are both knaves.”</td><td>A knave, B knight, C knave</td></tr></table>'
  },
  why: {
    de: '**Was bedeutet „passt zusammen“?** Ein Ritter sagt nur Wahres, ein Schurke nur Falsches. Eine Annahme passt, wenn bei jeder Person beides übereinstimmt: ihre Sorte und der Wahrheitswert ihres Satzes. Ritter und wahr, oder Schurke und falsch.\n\n**Warum sind alle Fälle durchzugehen ein Beweis?** Weil es nur endlich viele gibt. Jede Person ist Ritter oder Schurke, ein Drittes gibt es nicht. Bei zwei Personen sind das 2 · 2 = 4 Fälle, bei drei 8. Hat man sieben davon ausgeschlossen und der achte passt, ist die Lösung gesichert, und zwar als einzige.\n\n**Warum ist ein Widerspruch so nützlich?** Aus einer wahren Annahme folgt bei richtigem Schließen nie etwas Falsches. Kommt Unsinn heraus, war die Annahme falsch. Damit ist ihr **Gegenteil** bewiesen. Bei drei Personen erledigt die Annahme „A ist ein Ritter“ gleich vier Fälle auf einmal.\n\n**Was ist das Gegenteil eines Satzes?** Hier passieren die meisten Fehler. Lügt jemand mit „Wir sind beide Schurken“, folgt daraus nicht „Wir sind beide Ritter“. Es folgt nur: **Mindestens einer** ist ein Ritter. Aus „alle“ wird „nicht alle“, also „mindestens einer nicht“. Aus „mindestens einer“ wird „keiner“.\n\n**Warum kann dort niemand „Ich bin ein Schurke“ sagen?** Ein Ritter würde damit lügen, ein Schurke die Wahrheit sagen. Beides ist verboten. Umgekehrt können alle „Ich bin ein Ritter“ sagen. Dieser Satz verrät deshalb nichts.\n\n**Womit beginnt man am besten?** Mit der Person, über die am meisten gesagt wird, oder mit einem Satz, in dem jemand über sich selbst spricht. Solche Sätze schränken am stärksten ein.\n\n**Musterlösung zu Rätsel 3.** „Angenommen, A ist ein Ritter. Dann ist B ein Schurke, also ist die Aussage von B falsch und C ein Ritter. Dann stimmt die Aussage von C, und A wäre ein Schurke. Widerspruch. Also ist A ein Schurke. Dann ist seine Aussage falsch, B ist ein Ritter. Somit ist C ein Schurke. Probe: C sagt, A und B seien beide Schurken. Das ist falsch, denn B ist ein Ritter. Alles passt.“',
    zh: '**“说得通”是什么意思？** 骑士只说真话，无赖只说假话。一个假设说得通，就是每个人的身份都与他的话的真假相符：骑士配真话，无赖配假话。\n\n**为什么检查所有情况就是证明？** 因为情况只有有限多种。每个人不是骑士就是无赖，没有第三种。两个人有 2 × 2 = 4 种情况，三个人有 8 种。排除七种，第八种说得通，答案就确定了，而且是唯一的。\n\n**矛盾为什么这么有用？** 从真的假设出发，正确推理绝不会得出假的结论。如果得出荒谬的东西，假设就是错的，于是它的**反面**得到了证明。三个人时，“A 是骑士”这一个假设一下子就排除四种情况。\n\n**一句话的否定是什么？** 大多数错误出在这里。有人撒谎说“我们俩都是无赖”，并不能推出“我们俩都是骑士”，只能推出：**至少有一个**是骑士。“都是”的否定是“不都是”，即“至少有一个不是”。“至少有一个”的否定是“一个也没有”。\n\n**为什么岛上没人能说“我是无赖”？** 骑士说了就是撒谎，无赖说了就是说真话，两者都不允许。反过来，所有人都能说“我是骑士”，所以这句话什么也没透露。\n\n**从哪里开始最好？** 从被谈论最多的人开始，或者从某人谈论自己的那句话开始。这样的话限制最强。\n\n**谜题 3 的标准解答。** “假设 A 是骑士。那么 B 是无赖，B 的话是假的，所以 C 是骑士。那么 C 的话为真，A 就是无赖。矛盾。所以 A 是无赖。他的话是假的，所以 B 是骑士，于是 C 是无赖。检验：C 说 A 和 B 都是无赖，这是假话，因为 B 是骑士。全都说得通。”',
    en: '**What does “fits together” mean?** A knight says only true things, a knave only false ones. An assumption fits if for every person both agree: their kind and the truth of their statement. Knight and true, or knave and false.\n\n**Why is going through all cases a proof?** Because there are only finitely many. Every person is a knight or a knave, there is no third kind. With two people that makes 2 · 2 = 4 cases, with three 8. If you have ruled out seven of them and the eighth fits, the solution is certain, and it is the only one.\n\n**Why is a contradiction so useful?** With correct reasoning nothing false ever follows from a true assumption. If nonsense comes out, the assumption was wrong. This proves its **opposite**. With three people the assumption “A is a knight” deals with four cases at once.\n\n**What is the opposite of a sentence?** Most mistakes happen here. If somebody lies with “We are both knaves”, it does not follow that “We are both knights”. It only follows: **at least one** is a knight. “All” becomes “not all”, so “at least one is not”. “At least one” becomes “none”.\n\n**Why can nobody there say “I am a knave”?** A knight would be lying, a knave would be telling the truth. Both are forbidden. The other way round, everybody can say “I am a knight”. That is why this sentence reveals nothing.\n\n**Where is it best to begin?** With the person about whom most is said, or with a sentence in which somebody speaks about themselves. Such sentences restrict most strongly.\n\n**Model solution for riddle 3.** “Assume that A is a knight. Then B is a knave, so the statement of B is false and C is a knight. Then the statement of C is true, and A would be a knave. Contradiction. So A is a knave. Then the statement of A is false, B is a knight. Hence C is a knave. Check: C says that A and B are both knaves. That is false, because B is a knight. Everything fits.”'
  },
  formula: {
    intro: { de: 'Die Grundregel der Insel:', zh: '岛上的基本规则：', en: 'The basic rule of the island:' },
    eq: { de: 'Ritter ⇔ Aussage wahr', zh: '骑士 ⇔ 所说为真', en: 'knight ⇔ statement true' },
    read: { de: 'Genau die Ritter machen wahre Aussagen.', zh: '说真话的正好就是骑士。', en: 'Exactly the knights make true statements.' },
    symbols: [['⇔', { de: 'gilt in beide Richtungen: „genau dann, wenn“', zh: '双向成立：“当且仅当”', en: 'holds in both directions: “exactly when”' }]],
    example: {
      de: 'Sagt A „B ist ein Ritter“, haben A und B immer dieselbe Sorte. Sagt A „B ist ein Schurke“, sind sie verschieden.',
      zh: '如果 A 说“B 是骑士”，那么 A 和 B 身份总是相同。如果 A 说“B 是无赖”，两人身份就不同。',
      en: 'If A says “B is a knight”, A and B are always of the same kind. If A says “B is a knave”, they are different.'
    },
    deeper: {
      de: 'Manche Sätze lassen gar keine Lösung zu, andere mehrere. Sagt A „B ist ein Ritter“ und B „A ist ein Ritter“, können beide Ritter oder beide Schurken sein. Darum gehören in eine Lösung immer zwei Fragen: Gibt es eine? Und ist sie die einzige?',
      zh: '有些话根本没有解，有些有多个解。如果 A 说“B 是骑士”，B 说“A 是骑士”，两人可能都是骑士，也可能都是无赖。所以解答总要回答两个问题：有没有解？是不是唯一？',
      en: 'Some sentences allow no solution at all, others several. If A says “B is a knight” and B says “A is a knight”, both can be knights or both knaves. So a solution always answers two questions: is there one? And is it the only one?'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Wenn A lügt, ist das genaue Gegenteil wahr: alle statt keiner.“',
        zh: '“如果 A 说谎，那真相就是另一个极端：全是，而不是全不是。”',
        en: '“If A lies, the extreme opposite is true: all instead of none.”'
      },
      fix: {
        de: 'Wahr ist nur die Verneinung. „Nicht alle“ kann heißen: einer, zwei oder keiner.',
        zh: '真的只是它的否定。“不都是”可以是一个、两个，或一个也没有。',
        en: 'Only the negation is true. “Not all” can mean one, two or none.'
      }
    },
    {
      claim: { de: '„Ich habe eine passende Lösung, also bin ich fertig.“', zh: '“我找到一个说得通的答案，所以做完了。”', en: '“I have a fitting solution, so I am done.”' },
      fix: { de: 'Du musst auch zeigen, dass die anderen Fälle nicht passen.', zh: '你还要说明其他情况都说不通。', en: 'You also have to show that the other cases do not fit.' }
    },
    {
      claim: { de: '„Schurken sagen immer etwas Böses.“', zh: '“无赖总说坏话。”', en: '“Knaves always say something nasty.”' },
      fix: { de: 'Es kommt nur auf wahr oder falsch an, nicht auf den Inhalt.', zh: '只看真假，不看内容。', en: 'Only true or false counts, not the content.' }
    }
  ],
  life: {
    de: '**Fehlersuche:** „Angenommen, die Batterie ist leer. Dann dürfte auch das Licht nicht gehen. Es geht aber.“ So schließt man eine Ursache nach der anderen aus.\n\n**Programme:** Jede Bedingung in einem Programm ist wahr oder falsch. „nicht (A und B)“ bedeutet „nicht A oder nicht B“. Wer das verwechselt, baut einen Fehler ein.\n\n**Zum Ausprobieren:** Erfinde ein eigenes Rätsel mit drei Personen. Prüfe alle 8 Fälle. Passt genau einer, ist es gut.\n\n**Aufgabe zum Weiterdenken:** Du stehst an einer Gabelung. Ein Weg führt zum Dorf. Ein Inselbewohner unbekannter Sorte beantwortet **eine** Ja-Nein-Frage. Wie fragst du? (Tipp: Frage, was er auf eine andere Frage antworten würde. Zweimal gelogen hebt sich auf.)',
    zh: '**查找故障：** “假设电池没电了，那么灯也不该亮。可灯亮着。”就这样一个一个排除原因。\n\n**程序：** 程序里的每个条件不是真就是假。“非（A 且 B）”等于“非 A 或非 B”。弄混了，就会写出错误。\n\n**动手试试：** 自己编一道三个人的谜题，检查全部 8 种情况。恰好一种说得通，就是好题。\n\n**思考题：** 你站在岔路口，其中一条通往村庄。一个不知身份的岛民肯回答**一个**是非题。你怎么问？（提示：问他对另一个问题会怎么回答。说谎两次就抵消了。）',
    en: '**Finding faults:** “Assume that the battery is flat. Then the light should not work either. But it does.” In this way you rule out one cause after another.\n\n**Programs:** every condition in a program is true or false. “not (A and B)” means “not A or not B”. Whoever mixes this up builds in a mistake.\n\n**Try it out:** make up a riddle of your own with three people. Check all 8 cases. If exactly one fits, it is a good one.\n\n**A problem to think about:** you are standing at a fork in the road. One way leads to the village. An islander of unknown kind answers **one** yes-or-no question. How do you ask? (Hint: ask what they would answer to another question. Lying twice cancels out.)'
  },
  quiz: [
    {
      q: {
        de: 'A sagt: „B und ich sind von **verschiedener** Sorte.“ Was weiß man sicher?',
        zh: 'A 说：“B 和我身份**不同**。”可以肯定什么？',
        en: 'A says: “B and I are of **different** kinds.” What do you know for certain?'
      },
      options: [
        { de: 'A ist ein Ritter.', zh: 'A 是骑士。', en: 'A is a knight.' },
        { de: 'B ist ein Schurke.', zh: 'B 是无赖。', en: 'B is a knave.' },
        { de: 'B ist ein Ritter.', zh: 'B 是骑士。', en: 'B is a knight.' }
      ],
      answer: 1,
      explain: {
        de: 'Ist A ein Ritter, sind sie verschieden, B ist ein Schurke. Ist A ein Schurke, sind sie gleich, B ist auch ein Schurke.',
        zh: '如果 A 是骑士，两人不同，B 是无赖。如果 A 是无赖，两人相同，B 也是无赖。',
        en: 'If A is a knight, they are different, B is a knave. If A is a knave, they are the same, B is a knave too.'
      }
    },
    {
      q: {
        de: 'Wie lautet die Verneinung von „Mindestens zwei Kinder haben einen Hund“?',
        zh: '“至少两个孩子有狗”的否定是什么？',
        en: 'What is the negation of “At least two children have a dog”?'
      },
      options: [
        { de: 'Höchstens ein Kind hat einen Hund.', zh: '最多一个孩子有狗。', en: 'At most one child has a dog.' },
        { de: 'Kein Kind hat einen Hund.', zh: '没有孩子有狗。', en: 'No child has a dog.' },
        { de: 'Genau zwei Kinder haben keinen Hund.', zh: '正好两个孩子没有狗。', en: 'Exactly two children have no dog.' }
      ],
      answer: 0,
      explain: { de: 'Nicht „zwei oder mehr“ heißt „null oder eins“.', zh: '不是“两个或更多”，就是“零个或一个”。', en: 'Not “two or more” means “zero or one”.' }
    },
    {
      q: {
        de: 'Aus der Annahme „P stimmt“ folgt durch richtiges Schließen etwas Unmögliches. Was ist bewiesen?',
        zh: '从假设“P 成立”出发，正确推理得出不可能的结果。证明了什么？',
        en: 'From the assumption “P is true” something impossible follows by correct reasoning. What is proved?'
      },
      options: [
        { de: 'P stimmt manchmal.', zh: 'P 有时成立。', en: 'P is sometimes true.' },
        { de: 'Nichts, man muss neu anfangen.', zh: '什么也没证明，要重新开始。', en: 'Nothing, you have to start again.' },
        { de: 'P stimmt nicht.', zh: 'P 不成立。', en: 'P is not true.' }
      ],
      answer: 2,
      explain: { de: 'Das ist der Widerspruchsbeweis.', zh: '这就是反证法。', en: 'That is proof by contradiction.' }
    }
  ],
  ledger: [{ v: 4, calc: () => 2 * 2, note: '' }, { v: 8, calc: () => 2 ** 3, note: '' }]
});
