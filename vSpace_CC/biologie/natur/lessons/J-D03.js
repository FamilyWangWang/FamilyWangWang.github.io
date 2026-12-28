/* J-D03 · Aus eins mach zwei: Wie Arten entstehen / 一分为二：物种怎样形成 / One becomes two: how species arise */
Lab.lesson({
  id: 'J-D03',
  requires: [{ src: 'sims/art3d.js', module: true }],
  sim: () => Sims.art3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tal', m: '0', t: 0, reset: true, locked: ['m', 't'] },
      text: {
        de: 'Eine Käferart lebt auf einer großen Ebene. Dann hebt sich ein Gebirge und teilt sie in zwei Hälften. Links bleibt es grün, rechts wird es trocken und sandig.\n\nTiere gehören zur selben **Art**, wenn sie sich in der Natur miteinander paaren und fruchtbare Nachkommen haben. Die Käfer sind auf beiden Seiten noch gleich. Bleibt das so?',
        zh: '一种甲虫生活在一大片平原上。后来山脉隆起，把它们分成两半。左边仍然青绿，右边变得干燥多沙。\n\n如果动物在自然界中能互相交配，并生下可育的后代，它们就属于同一个**物种**。现在两边的甲虫还一样。会一直这样吗？',
        en: 'A species of beetle lives on a large plain. Then mountains rise and divide it into two halves. On the left it stays green, on the right it becomes dry and sandy.\n\nAnimals belong to the same **species** if they mate with each other in nature and have fertile offspring. The beetles are still the same on both sides. Will it stay like that?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'tal', m: '0', t: 0, reset: true, locked: ['m'] },
      text: {
        de: 'Lass 200 Generationen vergehen. Auf jeder Seite überleben die besser getarnten Käfer öfter.',
        zh: '让 200 代过去。每一边都是伪装更好的甲虫更容易活下来。',
        en: 'Let 200 generations pass. On each side the better camouflaged beetles survive more often.'
      },
      goal: s => s.seen.includes('m0:200'),
      done: {
        de: 'Auslese und Zufall wirken auf beiden Seiten verschieden. Der Unterschied wächst auf 98. Im Modell gilt: Ab **80** erkennen sich die Käfer nicht mehr als Partner. Dann sind es zwei Arten.',
        zh: '两边的选择和偶然各不相同，差异增大到 98。模型规定：达到 **80** 以后，甲虫不再把对方当作配偶，这时就是两个物种了。',
        en: 'Selection and chance act differently on the two sides. The difference grows to 98. In the model: from **80** on the beetles no longer recognise each other as mates. Then there are two species.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tal', m: '100', t: 0, hide: true, reset: true, locked: ['m', 't'] },
      text: {
        de: 'Nun ohne Gebirge: In jeder Generation wandern 10 % der Käfer auf die andere Seite und paaren sich dort. Die Umwelt ist weiterhin links grün und rechts sandig. Was geschieht?',
        zh: '现在没有山脉：每一代有 10 % 的甲虫迁到另一边，并在那里交配。环境仍是左绿右沙。会怎样？',
        en: 'Now without mountains: in every generation 10 % of the beetles move to the other side and mate there. The surroundings are still green on the left and sandy on the right. What happens?'
      },
      options: [
        { de: 'Die beiden Hälften bleiben sich sehr ähnlich.', zh: '两边始终很相似。', en: 'The two halves stay very similar.' },
        { de: 'Es entstehen trotzdem zwei Arten, nur langsamer.', zh: '仍会形成两个物种，只是慢一些。', en: 'Two species still arise, only more slowly.' },
        { de: 'Es entstehen zwei Arten, sogar schneller.', zh: '会形成两个物种，甚至更快。', en: 'Two species arise, even faster.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tal', m: '100', t: 0, reset: true },
      text: {
        de: 'Prüfe es: Lass bei **10 %** und auch bei **0,5 %** jeweils 200 Generationen vergehen.',
        zh: '验证一下：在 **10 %** 和 **0.5 %** 两种情况下，各让 200 代过去。',
        en: 'Check it: let 200 generations pass at **10 %** and also at **0.5 %**.'
      },
      goal: s => s.seen.includes('m100:200') && s.seen.includes('m5:200'),
      done: {
        de: 'Bei 10 % bleibt der Unterschied bei 9, bei nur 0,5 % bei 67. Wanderer bringen fremde Gene mit und gleichen aus. Das nennt man **Genfluss**. Erst eine wirksame Trennung lässt Arten entstehen: ein Gebirge, ein Meer oder eine Wüste.',
        zh: '10 % 时差异停在 9，只有 0.5 % 时停在 67。迁移者带来另一边的基因，起到拉平作用，这叫**基因流**。只有有效的隔离，如山脉、海洋或沙漠，才能让物种形成。',
        en: 'At 10 % the difference stays at 9, at only 0.5 % at 67. Migrants bring foreign genes with them and even things out. This is called **gene flow**. Only an effective separation lets species arise: mountains, a sea or a desert.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kon', t: 40, reset: true },
      text: {
        de: 'Das Gebirge trägt sich nach einer Weile wieder ab. Finde die **kürzeste** Trennung, nach der zwei Arten übrig bleiben. Prüfe auch die Einstellung direkt davor.',
        zh: '一段时间后，山脉又被磨平。找出**最短**的隔离时间，使两个物种得以保留。也试一下比它短一格的情况。',
        en: 'After a while the mountains wear down again. Find the **shortest** separation after which two species remain. Check the setting just before it as well.'
      },
      goal: s => s.seen.includes('k:80') && s.seen.includes('k:70'),
      done: {
        de: '80 Generationen. Nach 70 vermischen sich die Käfer wieder, und die Unterschiede verschwinden. Danach leben beide Arten nebeneinander, auch wenn die Trennung aufgehoben ist. In der Natur dauert es meist viel länger, oft Hunderttausende Jahre.',
        zh: '80 代。隔离 70 代时，甲虫会重新混合，差异消失。超过之后，即使隔离解除，两个物种也能并存。自然界通常要久得多，常常是几十万年。',
        en: '80 generations. After 70 the beetles mix again, and the differences disappear. After that both species live side by side even when the separation has ended. In nature it mostly takes much longer, often hundreds of thousands of years.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ring', p: 1, reset: true },
      text: {
        de: 'Ein echter Fall aus Kalifornien: Der Salamander Ensatina lebt in den Bergen rund um ein heißes Tal. Geh von Bestand zu Bestand rund um das Tal, bis zum letzten Treffen im Süden (Nummer 7).',
        zh: '加利福尼亚的真实例子：剑螈 Ensatina 生活在炎热谷地周围的山里。沿着山谷一个种群一个种群地走，直到南端最后一次相遇（第 7 处）。',
        en: 'A real case from California: the salamander Ensatina lives in the mountains around a hot valley. Go from population to population around the valley, up to the last meeting in the south (number 7).'
      },
      goal: s => [1, 2, 3, 4, 5, 6, 7].every(i => s.seen.includes('r:' + i)),
      done: {
        de: 'Nachbarn paaren sich überall. Die beiden Enden aber, einfarbig und gefleckt, verhalten sich wie zwei Arten. Wo hört die eine auf, wo beginnt die andere? Eine scharfe Grenze gibt es nicht. Man spricht von einer **Ringart**.',
        zh: '相邻的种群处处都能交配。但两端的种群，一个纯色，一个带斑，表现得像两个物种。一个在哪里结束，另一个从哪里开始？没有清晰的界线。这叫**环物种**。',
        en: 'Neighbours mate everywhere. But the two ends, one plain and one blotched, behave like two species. Where does one end and the other begin? There is no sharp border. This is called a **ring species**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was verhindert am ehesten, dass aus einer Art zwei werden?',
            zh: '什么最能阻止一个物种分成两个？',
            en: 'What is most likely to prevent one species from becoming two?'
          },
          options: [
            { de: 'verschiedene Umwelt auf beiden Seiten', zh: '两边环境不同', en: 'different surroundings on the two sides' },
            { de: 'eine lange Zeit', zh: '时间很长', en: 'a long time' },
            { de: 'ständiger Austausch von Tieren zwischen beiden Gebieten', zh: '两地之间不断有个体往来', en: 'constant exchange of animals between both areas' }
          ],
          answer: 2,
          explain: { de: 'Genfluss gleicht die Unterschiede immer wieder aus.', zh: '基因流不断把差异拉平。', en: 'Gene flow keeps evening out the differences.' }
        },
        {
          q: {
            de: 'Pferd und Esel können ein Maultier bekommen. Maultiere sind fast immer unfruchtbar. Gehören Pferd und Esel zur selben Art?',
            zh: '马和驴能生出骡子，骡子几乎都不育。马和驴属于同一个物种吗？',
            en: 'A horse and a donkey can have a mule. Mules are almost always infertile. Do horse and donkey belong to the same species?'
          },
          options: [
            { de: 'Ja, denn sie haben Nachkommen.', zh: '是，因为它们有后代。', en: 'Yes, because they have offspring.' },
            { de: 'Nein, denn die Nachkommen sind nicht fruchtbar.', zh: '不是，因为后代不育。', en: 'No, because the offspring are not fertile.' },
            { de: 'Ja, denn sie sehen sich ähnlich.', zh: '是，因为它们长得像。', en: 'Yes, because they look alike.' }
          ],
          answer: 1,
          explain: {
            de: 'Zur Art gehört, dass auch die Kinder wieder Kinder bekommen können.',
            zh: '同一物种还要求后代自己也能生育。',
            en: 'Belonging to one species includes that the children can have children, too.'
          }
        },
        {
          q: {
            de: 'Auf einer Insel und dem Festland leben zwei Vogelbestände, seit 10 000 Jahren getrennt. Wie prüft man am besten, ob es schon zwei Arten sind?',
            zh: '一个岛和大陆上各有一个鸟类种群，已隔离一万年。怎样最好地检验它们是否已成为两个物种？',
            en: 'Two bird populations, one on an island and one on the mainland, have been separated for 10,000 years. What is the best way to check whether they are already two species?'
          },
          options: [
            {
              de: 'Man prüft, ob sie sich bei einem Treffen miteinander paaren und fruchtbare Junge haben.',
              zh: '看它们相遇时是否互相交配，并有可育的后代。',
              en: 'Check whether they mate when they meet and have fertile young.'
            },
            { de: 'Man vergleicht die Größe der beiden Gebiete.', zh: '比较两个地区的面积。', en: 'Compare the size of the two areas.' },
            { de: 'Man zählt, wie viele Tiere es sind.', zh: '数一数各有多少只。', en: 'Count how many animals there are.' }
          ],
          answer: 0,
          explain: {
            de: 'Genau das ist die Bedeutung von „Art“. Zeit allein genügt nicht.',
            zh: '这正是“物种”的含义。只看时间是不够的。',
            en: 'That is exactly what “species” means. Time alone is not enough.'
          }
        }
      ]
    }
  ]
});
