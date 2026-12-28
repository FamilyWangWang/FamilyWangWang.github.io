/* J-D01 · Der Weg zum Menschen: erst die Füße, dann der Kopf / 走向人类：先有脚，后有脑 / The way to humans: first the feet, then the head */
Lab.lesson({
  id: 'J-D01',
  requires: [{ src: 'sims/mensch3d.js', module: true }],
  sim: () => Sims.mensch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kopf', i: 0, reset: true, locked: ['i'] },
      text: {
        de: 'Schimpansen sind unsere nächsten lebenden Verwandten. Wir stammen aber nicht von ihnen ab: Beide Linien haben **gemeinsame Vorfahren**, die vor etwa 6 bis 7 Millionen Jahren lebten.\n\nHier siehst du den Schädel eines Schimpansen: kleines Gehirn, starke Augenwülste, vorspringendes Gebiss. Achte auf die Wirbelsäule. Sie setzt **weit hinten** am Schädel an, denn ein Schimpanse geht meist auf vier Beinen.',
        zh: '黑猩猩是我们现存最近的亲戚。但我们并不是由它们变来的：两条支系有**共同的祖先**，生活在大约 600 万到 700 万年前。\n\n这是黑猩猩的头骨：脑小，眉骨粗，嘴部前突。注意脊柱，它接在头骨**很靠后**的位置，因为黑猩猩多用四肢行走。',
        en: 'Chimpanzees are our closest living relatives. But we do not descend from them: both lines have **common ancestors** that lived about 6 to 7 million years ago.\n\nHere you see the skull of a chimpanzee: small brain, strong brow ridges, jutting jaws. Look at the spine. It joins the skull **far at the back**, because a chimpanzee mostly walks on all fours.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kopf', i: 0, hide: true, reset: true, locked: ['i'] },
      text: {
        de: 'Menschen haben zwei Besonderheiten: Sie gehen dauernd aufrecht, und ihr Gehirn ist etwa dreimal so groß wie das eines Schimpansen. Was zeigen die Fossilien: Was kam zuerst?',
        zh: '人类有两个特点：一直直立行走，脑容量约为黑猩猩的三倍。化石表明，哪一个先出现？',
        en: 'Humans have two special features: they walk upright all the time, and their brain is about three times as large as that of a chimpanzee. What do the fossils show: which came first?'
      },
      options: [
        { de: 'das große Gehirn', zh: '大脑先变大', en: 'the large brain' },
        { de: 'beides zur gleichen Zeit', zh: '两者同时', en: 'both at the same time' },
        { de: 'der aufrechte Gang', zh: '先直立行走', en: 'the upright walk' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kopf', i: 0, reset: true },
      text: {
        de: 'Untersuche alle fünf Schädel. Vergleiche das Gehirnvolumen und die Stelle, an der die Wirbelsäule ansetzt.',
        zh: '观察全部五个头骨，比较脑容量和脊柱连接的位置。',
        en: 'Examine all five skulls. Compare the brain volume and the place where the spine joins.'
      },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('a:' + i)),
      done: {
        de: 'Lucys Art ging schon vor über 3 Millionen Jahren aufrecht, mit einem Gehirn kaum größer als beim Schimpansen. Das Gehirn wuchs erst viel später. Das zeigen auch versteinerte **Fußspuren** in Laetoli in Tansania, 3,7 Millionen Jahre alt. Der Neandertaler hatte im Mittel sogar etwas mehr Gehirn als wir.',
        zh: '露西那个物种在 300 多万年前就已经直立行走，脑却几乎不比黑猩猩大。脑是很久以后才变大的。坦桑尼亚莱托里 370 万年前的**脚印化石**也说明了这一点。尼安德特人的平均脑容量甚至比我们略大。',
        en: 'Lucy’s species already walked upright more than 3 million years ago, with a brain hardly larger than that of a chimpanzee. The brain only grew much later. Fossil **footprints** at Laetoli in Tanzania, 3.7 million years old, show this too. On average the Neanderthal even had slightly more brain than we have.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hals', c: 6, hide: true, reset: true, locked: ['c'] },
      text: {
        de: 'Der Kopf liegt wie eine Wippe auf dem obersten Halswirbel. Er wiegt 45 N, sein Schwerpunkt liegt 6 cm vor dem Gelenk. Die Nackenmuskeln ziehen 5 cm hinter dem Gelenk nach unten. Welche Kraft brauchen sie?',
        zh: '头像跷跷板一样架在第一节颈椎上。它重 45 N，重心在关节前方 6 cm。颈部肌肉在关节后方 5 cm 处往下拉。需要多大的力？',
        en: 'The head rests on the top neck vertebra like a seesaw. It weighs 45 N, and its centre of mass is 6 cm in front of the joint. The neck muscles pull down 5 cm behind the joint. What force do they need?'
      },
      options: [{ de: '54 N', zh: '54 N', en: '54 N' }, { de: '45 N', zh: '45 N', en: '45 N' }, { de: '37,5 N', zh: '37.5 N', en: '37.5 N' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'hals', c: 6, reset: true },
      text: {
        de: 'Schiebe das Gelenk unter den Kopf, bis die Nackenmuskeln höchstens 20 N brauchen.',
        zh: '把关节移到头的下方，直到颈部肌肉最多只需 20 N。',
        en: 'Move the joint under the head until the neck muscles need at most 20 N.'
      },
      goal: s => s.seen.includes('c:2') || s.seen.includes('c:1.5') || s.seen.includes('c:1'),
      done: {
        de: '45 N · 2 cm = 18 N · 5 cm. Beim Menschen sitzt das **Hinterhauptsloch** fast in der Mitte unter dem Schädel. So lässt sich der Kopf mit wenig Kraft tragen. Findet man nur ein Schädelstück mit diesem Loch, verrät es schon, wie das Lebewesen ging.',
        zh: '45 N · 2 cm = 18 N · 5 cm。人的**枕骨大孔**几乎位于头骨底部正中，用很小的力就能托住头。哪怕只找到带这个孔的一块头骨，也能看出它怎样行走。',
        en: '45 N · 2 cm = 18 N · 5 cm. In humans the **hole for the spinal cord** is almost in the middle under the skull. So the head can be carried with little force. Even a single piece of skull with this hole reveals how the creature walked.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zeit', m: 4, reset: true },
      text: {
        de: 'Jetzt die ganze Verwandtschaft. Finde eine Zeit, in der **vier** der gezeigten Arten zugleich lebten. Geh dann bis heute.',
        zh: '现在看整个家族。找出图中有**四个**物种同时生活的时期，然后一直走到今天。',
        en: 'Now the whole family. Find a time when **four** of the species shown lived at once. Then go on to today.'
      },
      goal: s => s.seen.includes('z:4') && s.seen.includes('heute'),
      done: {
        de: 'Unsere Geschichte ist keine Leiter, sondern ein **Busch** mit vielen Zweigen. Fast immer lebten mehrere Menschenarten nebeneinander. Dass es nur noch eine gibt, ist eine Ausnahme: seit rund 40 000 bis 50 000 Jahren.',
        zh: '我们的历史不是一架梯子，而是一丛枝杈繁多的**灌木**。几乎任何时候都有几种人类并存。只剩一种反而是例外，这种情况只有大约 4 万到 5 万年。',
        en: 'Our history is not a ladder but a **bush** with many twigs. Almost always several human species lived side by side. That only one is left is an exception: for about 40,000 to 50,000 years.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zeit', m: 0.05 },
      text: {
        de: 'Vor 50 000 Jahren trafen Menschen aus Afrika in Europa und Asien auf Neandertaler. Sie bekamen miteinander Kinder. Woher man das weiß? Aus alten Knochen konnte man die [[dna|DNA]] der Neandertaler auslesen.\n\nMenschen, deren Vorfahren von außerhalb Afrikas stammen, tragen heute ungefähr **2 % Neandertaler-DNA** in sich. Svante Pääbo erhielt für diese Forschung 2022 den Nobelpreis.',
        zh: '大约 5 万年前，来自非洲的人在欧洲和亚洲遇到了尼安德特人，并和他们生育了后代。怎么知道的？人们从古老的骨头里读出了尼安德特人的 [[dna|DNA]]。\n\n祖先来自非洲以外的人，今天身上大约有 **2 % 的尼安德特人 DNA**。斯万特·佩博因这项研究获得 2022 年诺贝尔奖。',
        en: '50,000 years ago people from Africa met Neanderthals in Europe and Asia. They had children together. How do we know? The [[dna|DNA]] of Neanderthals could be read from old bones.\n\nPeople whose ancestors come from outside Africa carry about **2 % Neanderthal DNA** today. Svante Pääbo received the Nobel Prize for this research in 2022.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Woran erkennt man an einem Schädel, dass sein Besitzer aufrecht ging?',
            zh: '从头骨的什么特征能看出它的主人直立行走？',
            en: 'How can you tell from a skull that its owner walked upright?'
          },
          options: [
            {
              de: 'Das Loch für das Rückenmark liegt weit vorn unter dem Schädel.',
              zh: '脊髓通过的孔位于头骨底部较靠前的位置。',
              en: 'The hole for the spinal cord lies far forward under the skull.'
            },
            { de: 'Das Gehirn ist sehr groß.', zh: '脑很大。', en: 'The brain is very large.' },
            { de: 'Die Eckzähne sind lang.', zh: '犬齿很长。', en: 'The canine teeth are long.' }
          ],
          answer: 0,
          explain: { de: 'Dann balanciert der Kopf auf einer senkrechten Wirbelsäule.', zh: '这样头就平衡在竖直的脊柱上。', en: 'Then the head balances on a vertical spine.' }
        },
        {
          q: { de: 'Welcher Satz ist richtig?', zh: '哪句话正确？', en: 'Which sentence is correct?' },
          options: [
            { de: 'Der Mensch stammt vom Schimpansen ab.', zh: '人是由黑猩猩变来的。', en: 'Humans descend from chimpanzees.' },
            { de: 'Mensch und Schimpanse haben gemeinsame Vorfahren.', zh: '人和黑猩猩有共同的祖先。', en: 'Humans and chimpanzees have common ancestors.' },
            { de: 'Schimpansen sind Menschen, die sich langsamer entwickelt haben.', zh: '黑猩猩是发展得较慢的人。', en: 'Chimpanzees are humans that developed more slowly.' }
          ],
          answer: 1,
          explain: {
            de: 'Auch die Linie der Schimpansen hat sich seit der Trennung verändert.',
            zh: '分开之后，黑猩猩一支同样在变化。',
            en: 'The line of the chimpanzees has changed since the split, too.'
          }
        },
        {
          q: {
            de: 'Der Schwerpunkt eines Kopfes (45 N) liegt 3 cm vor dem Gelenk, die Muskeln ziehen 5 cm dahinter. Wie groß ist die Muskelkraft?',
            zh: '头重 45 N，重心在关节前方 3 cm，肌肉在后方 5 cm 处拉。肌肉的力有多大？',
            en: 'The centre of mass of a head (45 N) lies 3 cm in front of the joint, the muscles pull 5 cm behind it. How large is the force of the muscles?'
          },
          options: [{ de: '75 N', zh: '75 N', en: '75 N' }, { de: '45 N', zh: '45 N', en: '45 N' }, { de: '27 N', zh: '27 N', en: '27 N' }],
          answer: 2,
          explain: { de: '45 N · 3 cm / 5 cm = 27 N', zh: '45 N · 3 cm / 5 cm = 27 N', en: '45 N · 3 cm / 5 cm = 27 N' }
        }
      ]
    }
  ]
});
