/* J-B16 · Die Ameisenstraße: ein Weg ohne Chef / 蚂蚁之路：没有指挥的路线 / The ant trail: a route without a boss */
Lab.lesson({
  id: 'J-B16',
  requires: [{ src: 'sims/ameise3d.js', module: true }],
  sim: () => Sims.ameise3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'strasse', min: 0, reset: true, locked: ['min'] },
      text: {
        de: 'Vom Nest zum Futter führen zwei Wege. Einer ist **doppelt so lang** wie der andere.\n\nAmeisen sehen das nicht. Aber jede hinterlässt beim Laufen eine Spur aus **Duftstoff**, und sie folgt am liebsten dem stärksten Duft.',
        zh: '从蚁巢到食物有两条路，一条是另一条的**两倍长**。\n\n蚂蚁看不出来。但每只蚂蚁走过都会留下**气味**，而且最爱跟着最浓的气味走。',
        en: 'Two ways lead from the nest to the food. One is **twice as long** as the other.\n\nAnts cannot see that. But each one leaves a trail of **scent** as it walks, and it prefers to follow the strongest scent.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strasse', min: 0, hide: true, locked: ['min'] },
      text: {
        de: 'Am Anfang nimmt die Hälfte der Ameisen den kurzen Weg. Wie sieht es nach 30 Minuten aus?',
        zh: '一开始有一半蚂蚁走短路。30 分钟后会怎样？',
        en: 'At the start half of the ants take the short way. What does it look like after 30 minutes?'
      },
      options: [
        { de: 'immer noch halb und halb', zh: '仍然一半一半', en: 'still half and half' },
        { de: 'fast alle auf dem kurzen Weg', zh: '几乎都走短路', en: 'almost all on the short way' },
        { de: 'fast alle auf dem langen Weg', zh: '几乎都走长路', en: 'almost all on the long way' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'strasse', min: 0, reset: true },
      text: { de: 'Lass **30 Minuten** vergehen.', zh: '让 **30 分钟**过去。', en: 'Let **30 minutes** pass.' },
      goal: s => s.seen.includes('m:30'),
      done: {
        de: '92 %! Eine Straße ist entstanden, und keine einzige Ameise hat die Wege verglichen.',
        zh: '92 %！一条“马路”形成了，而没有一只蚂蚁比较过这两条路。',
        en: '92 %! A trail has formed, and not a single ant has compared the ways.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strasse', min: 30, hide: true, locked: ['min'] },
      text: { de: 'Wodurch gewinnt der kurze Weg?', zh: '短路为什么会胜出？', en: 'What makes the short way win?' },
      options: [
        { de: 'Eine Anführerin misst die Wege ab.', zh: '有只领头蚂蚁测量了路程。', en: 'A leader measures the ways.' },
        { de: 'Die Königin gibt den Befehl.', zh: '蚁后下了命令。', en: 'The queen gives the order.' },
        {
          de: 'Dort laufen die Ameisen schneller hin und zurück, also sammelt sich mehr Duft.',
          zh: '蚂蚁在那里往返更快，气味积得更多。',
          en: 'There the ants go to and fro faster, so more scent collects.'
        }
      ],
      answer: 2
    },
    {
      type: 'predict',
      sim: { teil: 'neu', min: 20, verdunst: false, hide: true, locked: ['min', 'verdunst'] },
      text: {
        de: 'Jetzt ist zuerst nur der lange Weg offen. Nach 20 Minuten wird eine Abkürzung frei. Angenommen, der Duft **verfliegt nie**: Was tun die Ameisen?',
        zh: '现在一开始只有长路可走，20 分钟后近路开放。假设气味**永不消散**，蚂蚁会怎么做？',
        en: 'Now only the long way is open at first. After 20 minutes a shortcut opens. Suppose the scent **never evaporates**: what do the ants do?'
      },
      options: [
        { de: 'Sie bleiben auf dem langen Weg.', zh: '它们仍走长路。', en: 'They stay on the long way.' },
        { de: 'Sie wechseln sofort alle.', zh: '它们立刻全部改道。', en: 'They all change at once.' },
        { de: 'Sie bleiben im Nest.', zh: '它们待在巢里。', en: 'They stay in the nest.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'neu', min: 20, verdunst: false, reset: true },
      text: {
        de: 'Fahre bis **60 Minuten**. Schalte dann um auf **„Duft verfliegt“** und vergleiche.',
        zh: '拖到 **60 分钟**。然后打开**“气味会消散”**，作比较。',
        en: 'Go on to **60 minutes**. Then switch on **"Scent evaporates"** and compare.'
      },
      goal: s => s.seen.includes('n:0:60') && s.seen.includes('n:1:60'),
      done: {
        de: 'Ohne Verdunsten hängen sie im Alten fest: nur 6 % nehmen die Abkürzung. Verfliegt der Duft, sind es 92 %. **Vergessen** hilft ihnen, Besseres zu finden.',
        zh: '气味不散，它们就困在老路上：只有 6 % 走近路。气味会散，则有 92 %。**遗忘**帮助它们找到更好的路。',
        en: 'Without evaporation they are stuck with the old way: only 6 % take the shortcut. If the scent evaporates, it is 92 %. **Forgetting** helps them to find something better.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'last', gr: 1, hide: true, locked: ['gr'] },
      text: {
        de: 'Eine Ameise trägt das 20-Fache ihres Gewichts. Könnte eine Ameise, die genauso gebaut, aber **1 Meter lang** ist, das auch?',
        zh: '一只蚂蚁能搬起自身体重的 20 倍。如果一只构造完全相同的蚂蚁有 **1 米长**，它也能吗？',
        en: 'An ant carries 20 times its own weight. Could an ant of exactly the same build but **1 metre long** do that too?'
      },
      options: [
        { de: 'Ja, auch das 20-Fache.', zh: '能，也是 20 倍。', en: 'Yes, 20 times as well.' },
        { de: 'Sie könnte noch viel mehr tragen, im Vergleich zu ihrem Gewicht.', zh: '与体重相比，它能搬得更多。', en: 'It could carry far more, compared with its weight.' },
        { de: 'Nein, sie könnte sich kaum selbst tragen.', zh: '不能，它几乎撑不起自己。', en: 'No, it could hardly carry itself.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'last', gr: 1, reset: true },
      text: { de: 'Vergrößere die Ameise **20-fach** und **200-fach**.', zh: '把蚂蚁放大 **20 倍**和 **200 倍**。', en: 'Enlarge the ant **20 times** and **200 times**.' },
      goal: s => s.seen.includes('g:20') && s.seen.includes('g:200'),
      done: {
        de: 'Bei doppelter Länge wird die Kraft 4-mal, das Gewicht aber 8-mal so groß. Kleine Tiere sind im Verhältnis stark, weil sie klein sind, nicht weil ihre Muskeln besser wären.',
        zh: '长度变为 2 倍，力量变为 4 倍，体重却变为 8 倍。小动物相对有力，是因为小，而不是肌肉更好。',
        en: 'With double the length the force becomes 4 times, but the weight 8 times as large. Small animals are strong in proportion because they are small, not because their muscles are better.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du wischst mit einem feuchten Tuch quer über eine Ameisenstraße. Was passiert zuerst?',
            zh: '你用湿布横着擦过一条蚂蚁路线。首先会发生什么？',
            en: 'You wipe across an ant trail with a damp cloth. What happens first?'
          },
          options: [
            { de: 'Die Ameisen suchen an dieser Stelle herum.', zh: '蚂蚁在那里四处寻找。', en: 'The ants search about at this spot.' },
            { de: 'Sie laufen einfach gerade weiter.', zh: '它们照样直走。', en: 'They simply walk straight on.' },
            { de: 'Sie werden schneller.', zh: '它们走得更快。', en: 'They get faster.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Duft fehlt dort. Erst nach einiger Zeit entsteht eine neue Spur.',
            zh: '那里没有气味了，过一段时间才形成新的路线。',
            en: 'The scent is missing there. Only after some time does a new trail form.'
          }
        },
        {
          q: {
            de: 'Navigationsprogramme ahmen Ameisen nach und lassen den „Duft“ alter Wege verblassen. Wozu?',
            zh: '导航程序模仿蚂蚁，让旧路线的“气味”渐渐变淡。为什么？',
            en: 'Route planning programs imitate ants and let the "scent" of old routes fade. What for?'
          },
          options: [
            { de: 'Um Speicherplatz zu sparen.', zh: '为了节省内存。', en: 'To save memory.' },
            { de: 'Damit neue, bessere Wege eine Chance haben.', zh: '让新的、更好的路线有机会。', en: 'So that new, better routes have a chance.' },
            { de: 'Damit alle Wege gleich oft genommen werden.', zh: '让所有路线被走的次数一样多。', en: 'So that all routes are taken equally often.' }
          ],
          answer: 1,
          explain: { de: 'Genau wie bei der Abkürzung nach 20 Minuten.', zh: '就像 20 分钟后出现的近路一样。', en: 'Just like the shortcut after 20 minutes.' }
        },
        {
          q: {
            de: 'Ein Tier wird bei gleicher Form dreimal so lang. Wie ändern sich Muskelkraft und Gewicht?',
            zh: '一种动物形状不变，长度变为 3 倍。肌肉力量和体重怎样变化？',
            en: 'An animal of the same shape becomes three times as long. How do muscle force and weight change?'
          },
          options: [
            { de: 'beide 3-mal', zh: '都是 3 倍', en: 'both 3 times' },
            { de: 'Kraft 27-mal, Gewicht 9-mal', zh: '力量 27 倍，体重 9 倍', en: 'force 27 times, weight 9 times' },
            { de: 'Kraft 9-mal, Gewicht 27-mal', zh: '力量 9 倍，体重 27 倍', en: 'force 9 times, weight 27 times' }
          ],
          answer: 2,
          explain: {
            de: 'Kraft hängt vom Querschnitt ab (3 · 3), Gewicht vom Volumen (3 · 3 · 3).',
            zh: '力量取决于横截面（3 · 3），体重取决于体积（3 · 3 · 3）。',
            en: 'Force depends on the cross-section (3 · 3), weight on the volume (3 · 3 · 3).'
          }
        }
      ]
    }
  ]
});
