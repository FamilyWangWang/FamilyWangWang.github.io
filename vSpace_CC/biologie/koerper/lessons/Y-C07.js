/* Y-C07 · Der Muskel: Fäden, die gleiten / 肌肉：会滑动的细丝 / The muscle: filaments that slide */
Lab.lesson({
  id: 'Y-C07',
  requires: [{ src: 'sims/muskel3d.js', module: true }],
  sim: () => Sims.muskel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'gleiten', signal: 0, atp: true, reset: true, locked: ['signal', 'atp'] },
      text: {
        de: 'Tief im Inneren einer Muskelfaser liegt ein winziger Abschnitt neben dem anderen, jeder nur gut 2 µm lang: das **Sarkomer**. Etwa 30 davon wären so lang, wie ein Haar dick ist.\n\nIn der Mitte liegen dicke Fäden aus **Myosin** mit vielen Köpfchen. Von beiden Seiten ragen dünne Fäden aus **Aktin** dazwischen.',
        zh: '肌纤维深处，一段段微小的结构首尾相连，每段只有 2 µm 多一点：这就是**肌节**。大约 30 段连起来，才有一根头发的粗细那么长。\n\n中间是带有许多小头的粗丝，由**肌球蛋白**构成；两边伸进来的是细丝，由**肌动蛋白**构成。',
        en: 'Deep inside a muscle fibre tiny sections lie one after another, each just over 2 µm long: the **sarcomere**. About 30 of them would be as long as a hair is thick.\n\nIn the middle there are thick filaments of **myosin** with many heads. From both sides thin filaments of **actin** reach in between.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'gleiten', signal: 0, atp: true, reset: true, locked: ['atp'] },
      text: {
        de: 'Verstärke das Signal vom Nerv bis zum Ende. Achte auf die Länge der **Fäden** und die Länge des **Abschnitts**.',
        zh: '把神经信号加到最强。注意**细丝**的长度和**肌节**的长度。',
        en: 'Increase the signal from the nerve to the end. Watch the length of the **filaments** and the length of the **section**.'
      },
      goal: s => s.seen.includes('g:0:1') && s.seen.includes('g:4:1'),
      done: {
        de: 'Der Abschnitt wird kürzer, von 2,6 auf 1,8 µm. Die Fäden selbst bleiben **gleich lang**: Sie schieben sich nur ineinander, wie die Rohre eines Teleskops. Die Köpfchen greifen zu, knicken ab, lassen los und greifen weiter vorn wieder zu.',
        zh: '肌节变短，从 2.6 µm 变成 1.8 µm。细丝本身的长度**不变**，只是互相滑入，就像伸缩望远镜的管子。小头抓住、弯折、松开，再在前面一点抓住。',
        en: 'The section gets shorter, from 2.6 to 1.8 µm. The filaments themselves stay **the same length**: they only slide into each other, like the tubes of a telescope. The heads grip, bend, let go and grip again further along.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gleiten', signal: 4, atp: false, hide: true, locked: ['signal', 'atp'] },
      text: {
        de: 'Die Köpfchen brauchen **ATP**, den Energieträger der Zelle, um **loszulassen**. Mitten im Zug geht das ATP aus. Was passiert mit dem Muskel?',
        zh: '小头需要 **ATP**（细胞的能量载体）才能**松开**。正在拉的时候，ATP 用完了。肌肉会怎样？',
        en: 'The heads need **ATP**, the energy carrier of the cell, in order to **let go**. In the middle of pulling the ATP runs out. What happens to the muscle?'
      },
      options: [
        { de: 'Er wird schlaff.', zh: '变得松软。', en: 'It goes limp.' },
        { de: 'Er bleibt steif stehen.', zh: '僵硬地停在那里。', en: 'It stays stiff.' },
        { de: 'Er zieht sich weiter zusammen.', zh: '继续收缩。', en: 'It keeps contracting.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gleiten', signal: 0, atp: true, reset: true },
      text: {
        de: 'Probiere das **stärkste** Signal einmal mit und einmal ohne Energie.',
        zh: '用**最强**的信号试一次有能量、一次没有能量的情况。',
        en: 'Try the **strongest** signal once with and once without energy.'
      },
      goal: s => s.seen.includes('g:4:1') && s.seen.includes('g:4:0'),
      done: {
        de: 'Ohne ATP hängen alle Köpfchen fest. Genau das ist die **Totenstarre**: Wenige Stunden nach dem Tod ist das ATP verbraucht, und alle Muskeln werden steif. Im Leben geht das ATP nie ganz aus, der Muskel wird vorher müde.',
        zh: '没有 ATP，所有小头都卡住了。这正是**尸僵**：死后几小时 ATP 耗尽，全身肌肉变硬。活着的时候 ATP 不会完全用光，肌肉会先疲劳。',
        en: 'Without ATP all the heads are stuck. This is exactly **rigor mortis**: a few hours after death the ATP is used up, and all muscles become stiff. In life the ATP never runs out completely, the muscle tires first.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kraft', laenge: 3.6, hide: true, locked: ['laenge'] },
      text: {
        de: 'Ein Muskelabschnitt wird **sehr weit** gedehnt, auf 3,6 µm. Erst dann kommt das Signal. Wie stark zieht er?',
        zh: '把一段肌节拉得**很长**，到 3.6 µm，然后才给信号。它的拉力有多大？',
        en: 'A muscle section is stretched **very far**, to 3.6 µm. Only then does the signal come. How strongly does it pull?'
      },
      options: [
        { de: 'besonders stark, wie ein gespanntes Gummiband', zh: '特别强，像绷紧的橡皮筋', en: 'especially strongly, like a stretched rubber band' },
        { de: 'so stark wie immer', zh: '和平时一样强', en: 'as strongly as ever' },
        { de: 'kaum noch', zh: '几乎没有力气', en: 'hardly at all' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kraft', laenge: 2.8, reset: true },
      text: {
        de: 'Bei welcher Länge ist der Muskel **am stärksten**? Prüfe auch die beiden Enden.',
        zh: '在什么长度时肌肉**最有力**？也试试两端。',
        en: 'At what length is the muscle **strongest**? Test both ends as well.'
      },
      goal: s => ['k:16', 'k:20', 'k:24', 'k:36'].every(x => s.seen.includes(x)),
      done: {
        de: 'Am besten sind etwa 2,0 µm: Dann erreichen alle Köpfchen einen dünnen Faden. Sind die Fäden fast auseinandergezogen, greifen die meisten Köpfchen ins Leere. Ist der Abschnitt zu kurz, stoßen die Fäden aneinander. Darum hebst du am meisten mit halb gebeugtem Arm.',
        zh: '最好的长度约 2.0 µm：这时所有小头都够得到细丝。如果细丝几乎被拉开，大多数小头就抓空了；如果肌节太短，细丝会互相顶住。所以手臂半弯时你能举起的重量最大。',
        en: 'About 2.0 µm is best: then all the heads reach a thin filament. If the filaments are almost pulled apart, most heads grip nothing. If the section is too short, the filaments bump into each other. That is why you lift most with your arm half bent.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'gleiten', signal: 3, atp: true, locked: ['signal', 'atp'] },
      text: {
        de: 'Ein Muskel kann nur **ziehen**, nie schieben. Deshalb gibt es für fast jede Bewegung einen Gegenspieler: Der Bizeps beugt den Arm, der Trizeps streckt ihn.\n\nWächst ein Muskel durch Training, entstehen kaum neue Fasern. Die vorhandenen werden dicker, weil mehr Fäden nebeneinander liegen.',
        zh: '肌肉只会**拉**，不会推。所以几乎每个动作都有一对相反的肌肉：肱二头肌弯曲手臂，肱三头肌伸直手臂。\n\n锻炼使肌肉变大时，几乎不会长出新的肌纤维，而是原有的纤维变粗，因为里面并排的细丝更多了。',
        en: 'A muscle can only **pull**, never push. So for almost every movement there is an opponent: the biceps bends the arm, the triceps straightens it.\n\nWhen a muscle grows through training, hardly any new fibres form. The existing ones become thicker because more filaments lie side by side.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was geschieht beim Zusammenziehen mit den Aktin- und Myosinfäden?',
            zh: '肌肉收缩时，肌动蛋白丝和肌球蛋白丝会怎样？',
            en: 'What happens to the actin and myosin filaments during contraction?'
          },
          options: [
            { de: 'Sie gleiten ineinander und bleiben gleich lang.', zh: '互相滑入，长度不变。', en: 'They slide into each other and stay the same length.' },
            { de: 'Sie rollen sich auf.', zh: '卷起来。', en: 'They roll up.' },
            { de: 'Sie werden kürzer wie eine Feder.', zh: '像弹簧一样变短。', en: 'They get shorter like a spring.' }
          ],
          answer: 0,
          explain: { de: 'Nur die Überlappung wird größer.', zh: '只是重叠部分变大了。', en: 'Only the overlap gets larger.' }
        },
        {
          q: {
            de: 'Wofür brauchen die Köpfchen ATP zuerst, wenn sie am Faden festhängen?',
            zh: '小头抓在细丝上时，首先需要 ATP 来做什么？',
            en: 'What do the heads first need ATP for when they are attached to the filament?'
          },
          options: [{ de: 'zum Festhalten', zh: '抓紧', en: 'to hold on' }, { de: 'zum Loslassen', zh: '松开', en: 'to let go' }, { de: 'zum Wachsen', zh: '生长', en: 'to grow' }],
          answer: 1,
          explain: { de: 'Ohne ATP bleiben sie hängen: Der Muskel ist starr.', zh: '没有 ATP 就一直卡着：肌肉僵硬。', en: 'Without ATP they stay attached: the muscle is rigid.' }
        },
        {
          q: { de: 'Warum braucht der Bizeps einen Gegenspieler?', zh: '肱二头肌为什么需要一个“对手”？', en: 'Why does the biceps need an opponent?' },
          options: [
            { de: 'Er wäre sonst zu schwach.', zh: '否则它太弱。', en: 'Otherwise it would be too weak.' },
            { de: 'Damit er mehr Blut bekommt.', zh: '为了得到更多血液。', en: 'So that it gets more blood.' },
            { de: 'Er kann sich nicht selbst wieder in die Länge ziehen.', zh: '它不能自己把自己拉长。', en: 'It cannot pull itself long again.' }
          ],
          answer: 2,
          explain: {
            de: 'Muskeln ziehen nur. Strecken muss ein anderer, hier der Trizeps.',
            zh: '肌肉只会拉。伸直要靠另一块肌肉，这里是肱三头肌。',
            en: 'Muscles only pull. Another one must do the straightening, here the triceps.'
          }
        }
      ]
    }
  ]
});
