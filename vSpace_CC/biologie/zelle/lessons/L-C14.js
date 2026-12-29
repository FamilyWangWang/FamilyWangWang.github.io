/* L-C14 · Stammbäume lesen: Wer trägt das Merkmal weiter? / 读家系图：谁把性状传下去？ / Reading family trees: who passes the trait on? */
Lab.lesson({
  id: 'L-C14',
  requires: [{ src: 'sims/stammbaum3d.js', module: true }],
  sim: () => Sims.stammbaum3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { fall: 'A', hyp: '', tipp: '', reset: true, locked: ['hyp', 'tipp'] },
      text: {
        de: 'Ein **Stammbaum** zeigt, wer in einer Familie ein Merkmal hat. Quadrate sind Männer, Kreise Frauen. **Dunkel** heißt: hat das Merkmal. Ein Strich verbindet ein Paar, darunter stehen die Kinder.\n\nPerson 5 hat eingeheiratet. Sieh dir die drei Familien A, B und C an.',
        zh: '**家系图**显示家里谁有某个性状。方形是男，圆形是女。**深色**表示有该性状。横线连接一对夫妻，下面是他们的孩子。\n\n5 号是通过结婚加入的。看看 A、B、C 三个家庭。',
        en: 'A **family tree** shows who in a family has a trait. Squares are men, circles women. **Dark** means: has the trait. A line joins a couple, the children stand below.\n\nPerson 5 has married in. Look at the three families A, B and C.'
      }
    },
    {
      type: 'predict',
      sim: { fall: 'A', hyp: '', tipp: '', hide: false, reset: true, locked: ['fall', 'hyp', 'tipp'] },
      text: {
        de: '**Familie A**: Die Eltern 3 und 5 haben das Merkmal nicht, ihre Tochter 7 hat es. Kann das Merkmal **dominant** sein? Bei „dominant“ genügt schon eine Anlage, damit es sichtbar wird.',
        zh: '**家庭 A**：父母 3 和 5 没有该性状，女儿 7 却有。这个性状可能是**显性**的吗？“显性”是指只要有一个相应基因就会表现出来。',
        en: '**Family A**: parents 3 and 5 do not have the trait, their daughter 7 has it. Can the trait be **dominant**? “Dominant” means that a single copy is enough to make it visible.'
      },
      options: [
        { de: 'Ja, es hat nur eine Generation übersprungen.', zh: '可能，只是隔了一代。', en: 'Yes, it has only skipped a generation.' },
        { de: 'Nein, sonst müsste ein Elternteil es zeigen.', zh: '不可能，否则父母中必有一人表现出来。', en: 'No, otherwise one parent would have to show it.' },
        { de: 'Ja, Töchter bekommen es öfter.', zh: '可能，女儿更容易得到。', en: 'Yes, daughters get it more often.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { fall: 'A', hyp: '', tipp: '', reset: true, locked: ['fall', 'tipp'] },
      text: {
        de: 'Der Computer probiert für jede Annahme alle möglichen Anlagen durch. Teste bei Familie A **alle drei** Annahmen.',
        zh: '计算机会对每个假设试遍所有可能的基因组合。对家庭 A 检验**三个**假设。',
        en: 'For each assumption the computer tries all possible genes. Test **all three** assumptions for family A.'
      },
      goal: s => ['dom', 'rez', 'x'].every(h => s.seen.includes('h:A:' + h)),
      done: {
        de: 'Nur **rezessiv** passt: Tochter 7 hat zwei Anlagen, aa. Eine kam von 3, eine von 5. Beide sind gesunde **Überträger** (Aa). X-chromosomal scheidet aus, denn dann müsste ihr Vater das Merkmal selbst zeigen.',
        zh: '只有**隐性**说得通：女儿 7 有两个隐性基因 aa，一个来自 3，一个来自 5。两人都是不表现的**携带者**（Aa）。X 染色体隐性不行，因为那样父亲自己就会表现出来。',
        en: 'Only **recessive** fits: daughter 7 has two copies, aa. One came from 3, one from 5. Both are healthy **carriers** (Aa). X-linked is ruled out, because then her father would have to show the trait himself.'
      }
    },
    {
      type: 'predict',
      sim: { fall: 'A', hyp: 'rez', tipp: '', reset: true, locked: ['fall', 'hyp', 'tipp'] },
      text: {
        de: '3 und 5 sind beide Aa und erwarten ein weiteres Kind. Wie wahrscheinlich ist es, dass es das Merkmal zeigt?',
        zh: '3 和 5 都是 Aa，又要有一个孩子。这个孩子表现该性状的可能性有多大？',
        en: '3 and 5 are both Aa and expect another child. How likely is it to show the trait?'
      },
      options: [
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '0, denn eines der drei Kinder hat es schon', zh: '0，因为三个孩子中已有一个', en: '0, since one of the three children already has it' },
        { de: '1/4', zh: '1/4', en: '1/4' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { fall: 'B', hyp: '', tipp: '', reset: true, locked: ['fall'] },
      text: {
        de: '**Familie B**: 1 und 2 haben beide das Merkmal, ihr Sohn 4 nicht. Teste die Annahmen und wähle deinen Befund.',
        zh: '**家庭 B**：1 和 2 都有该性状，儿子 4 却没有。检验假设，选出你的判断。',
        en: '**Family B**: 1 and 2 both have the trait, their son 4 does not. Test the assumptions and choose your finding.'
      },
      goal: s => s.seen.includes('ok:B') && ['dom', 'rez'].every(h => s.seen.includes('h:B:' + h)),
      done: {
        de: '**Dominant**. Wäre es rezessiv, hätten 1 und 2 nur a-Anlagen (aa) und könnten kein A weitergeben. Bei „dominant“ sind beide Aa, und Sohn 4 hat von beiden ein a bekommen.',
        zh: '**显性**。如果是隐性，1 和 2 都只有 a（aa），不可能传下 A。若是显性，两人都是 Aa，儿子 4 从两边各得到一个 a。',
        en: '**Dominant**. If it were recessive, 1 and 2 would have only a copies (aa) and could not pass on an A. With “dominant” both are Aa, and son 4 received an a from each.'
      }
    },
    {
      type: 'task',
      sim: { fall: 'C', hyp: '', tipp: '', reset: true, locked: ['fall', 'tipp'] },
      text: {
        de: '**Familie C**: Nur zwei Männer zeigen das Merkmal, Großvater 1 und Enkel 6. Teste **alle drei** Annahmen.',
        zh: '**家庭 C**：只有两位男性有该性状，外祖父 1 和外孙 6。检验**三个**假设。',
        en: '**Family C**: only two men show the trait, grandfather 1 and grandson 6. Test **all three** assumptions.'
      },
      goal: s => ['dom', 'rez', 'x'].every(h => s.seen.includes('h:C:' + h)),
      done: {
        de: 'Dominant scheidet aus. **Zwei** Annahmen bleiben möglich: rezessiv und X-chromosomal rezessiv. Ein kleiner Stammbaum beweist nicht immer eine einzige Lösung.',
        zh: '显性被排除。还有**两个**假设都可能：隐性和 X 染色体隐性。小小的家系图不一定能证明唯一的答案。',
        en: 'Dominant is ruled out. **Two** assumptions remain possible: recessive and X-linked recessive. A small family tree does not always prove a single solution.'
      }
    },
    {
      type: 'predict',
      sim: { fall: 'C', hyp: '', tipp: '', reset: true, seen: ['h:C:dom', 'h:C:rez', 'h:C:x'], locked: ['fall', 'hyp', 'tipp'] },
      text: {
        de: 'Zusatzinformation: Die Anlage ist in der Bevölkerung **sehr selten**. Bei „rezessiv“ müsste auch der eingeheiratete Mann 5 Überträger sein, bei „X-chromosomal“ nicht. Was ist wahrscheinlicher?',
        zh: '补充信息：这个基因在人群中**非常少见**。如果是普通隐性，通过结婚加入的 5 号也必须是携带者；如果在 X 染色体上则不必。哪个更有可能？',
        en: 'Extra information: the gene is **very rare** in the population. With “recessive” the man 5 who married in would have to be a carrier too, with “X-linked” not. Which is more likely?'
      },
      options: [
        { de: 'X-chromosomal rezessiv', zh: 'X 染色体隐性', en: 'X-linked recessive' },
        { de: 'rezessiv auf einem anderen Chromosom', zh: '其他染色体上的隐性', en: 'recessive on another chromosome' },
        { de: 'beides genau gleich', zh: '两者完全一样', en: 'both exactly the same' }
      ],
      answer: 0
    },
    {
      type: 'predict',
      sim: { fall: 'C', hyp: 'x', tipp: '', reset: true, locked: ['fall', 'hyp', 'tipp'] },
      text: {
        de: 'Nimm an, die Anlage liegt auf dem X. Frau 3 hat ein X mit und ein X ohne die Anlage, Mann 5 hat sie nicht. Welche ihrer Kinder können das Merkmal zeigen?',
        zh: '假设基因在 X 上。女性 3 有一条带该基因的 X 和一条不带的 X，男性 5 没有这个基因。他们的哪些孩子可能表现该性状？',
        en: 'Assume the gene lies on the X. Woman 3 has one X with and one X without it, man 5 does not have it. Which of their children can show the trait?'
      },
      options: [
        { de: 'nur Töchter', zh: '只有女儿', en: 'only daughters' },
        { de: 'nur Söhne, jeder mit der Wahrscheinlichkeit 1/2', zh: '只有儿子，每个的可能性为 1/2', en: 'only sons, each with probability 1/2' },
        { de: 'alle Kinder', zh: '所有孩子', en: 'all children' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Welche Beobachtung beweist, dass ein Merkmal nicht dominant ist?',
            zh: '哪种情况能证明某性状不是显性的？',
            en: 'Which observation proves that a trait is not dominant?'
          },
          options: [
            { de: 'Zwei Eltern ohne das Merkmal haben ein Kind mit dem Merkmal.', zh: '父母都没有该性状，孩子却有。', en: 'Two parents without the trait have a child with it.' },
            { de: 'Nur wenige Personen haben es.', zh: '有该性状的人很少。', en: 'Only few people have it.' },
            { de: 'Es kommt bei Männern vor.', zh: '男性中有该性状。', en: 'It occurs in men.' }
          ],
          answer: 0,
          explain: { de: 'Neue Mutationen, die sehr selten sind, lassen wir dabei außer Acht.', zh: '这里不考虑极少见的新突变。', en: 'We leave aside new mutations, which are very rare.' }
        },
        {
          q: {
            de: 'Ein Vater hat ein Merkmal, dessen Anlage auf dem X liegt. An wen gibt er sie weiter?',
            zh: '某父亲有 X 染色体上的性状基因。他会传给谁？',
            en: 'A father has a trait whose gene lies on the X. To whom does he pass it on?'
          },
          options: [
            { de: 'an alle Söhne', zh: '所有儿子', en: 'to all sons' },
            { de: 'an die Hälfte aller Kinder', zh: '一半的孩子', en: 'to half of all children' },
            { de: 'an alle Töchter und keinen Sohn', zh: '所有女儿，不传给儿子', en: 'to all daughters and no son' }
          ],
          answer: 2,
          explain: { de: 'Söhne bekommen von ihm das Y, Töchter sein einziges X.', zh: '儿子得到他的 Y，女儿得到他唯一的 X。', en: 'Sons get the Y from him, daughters his only X.' }
        },
        {
          q: {
            de: 'Eltern Aa und Aa haben schon drei Kinder ohne das rezessive Merkmal. Wie groß ist die Wahrscheinlichkeit für das vierte, es zu zeigen?',
            zh: '父母都是 Aa，已有三个孩子都没有该隐性性状。第四个孩子表现它的可能性是多少？',
            en: 'Parents Aa and Aa already have three children without the recessive trait. What is the probability that the fourth shows it?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '1/4', zh: '1/4', en: '1/4' }, { de: '3/4', zh: '3/4', en: '3/4' }],
          answer: 1,
          explain: { de: 'Jedes Kind ist ein neues Los. Der Zufall hat kein Gedächtnis.', zh: '每个孩子都是重新抽签，偶然没有记忆。', en: 'Every child is a new draw. Chance has no memory.' }
        }
      ]
    }
  ]
});
