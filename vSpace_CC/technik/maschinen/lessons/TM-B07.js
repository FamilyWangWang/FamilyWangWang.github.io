/* TM-B07 · Der Baggerarm: drei Gelenke, drei Zylinder / 挖掘机的手臂：三个关节，三个油缸 / The excavator arm: three joints, three cylinders */
Lab.lesson({
  id: 'TM-B07',
  requires: [{ src: 'sims/bagger3d.js', module: true }],
  sim: () => Sims.bagger3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'arm', a: 40, b: 60, c: 30, reset: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Der Arm eines Baggers hat drei Teile: **Ausleger**, **Stiel** und **Löffel**. Das ist wie Oberarm, Unterarm und Hand.\n\nAn jedem Gelenk sitzt ein **Zylinder**. Öl drückt darin einen Kolben heraus, und der Kolben knickt oder streckt das Gelenk.',
        zh: '挖掘机的手臂有三段：**大臂**、**小臂**和**铲斗**，就像上臂、前臂和手。\n\n每个关节都有一个**油缸**。油把活塞顶出来，活塞就让关节弯曲或伸直。',
        en: 'The arm of an excavator has three parts: **boom**, **stick** and **bucket**. That is like upper arm, forearm and hand.\n\nAt every joint sits a **cylinder**. Oil presses a piston out of it, and the piston bends or straightens the joint.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'arm', a: 40, b: 60, c: 30, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Der Baggerfahrer bewegt **nur** den Zylinder des Auslegers. Welche Teile bewegen sich?',
        zh: '司机**只**动大臂的油缸。哪些部分会动？',
        en: 'The driver moves **only** the cylinder of the boom. Which parts move?'
      },
      options: [
        { de: 'nur der Ausleger', zh: '只有大臂', en: 'only the boom' },
        { de: 'Ausleger, Stiel und Löffel', zh: '大臂、小臂和铲斗', en: 'boom, stick and bucket' },
        { de: 'Ausleger und Stiel, der Löffel bleibt', zh: '大臂和小臂，铲斗不动', en: 'boom and stick, the bucket stays' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'arm', a: 40, b: 60, c: 30, reset: true },
      text: {
        de: 'Bringe die Zähne in den grünen Ring **in der Grube**: 5 m vor dem Bagger, 2 m tief.',
        zh: '把斗齿送进**坑里**的绿圈：挖掘机前 5 m，深 2 m。',
        en: 'Bring the teeth into the green ring **in the pit**: 5 m in front of the excavator, 2 m deep.'
      },
      goal: s => s.seen.includes('z:grube'),
      done: {
        de: 'Geschafft! Jedes Gelenk nimmt alles mit, was hinter ihm hängt. Darum ändert ein kleiner Dreh am Ausleger viel, einer am Löffel wenig. Profis bewegen alle drei Hebel gleichzeitig.',
        zh: '成功！每个关节都会带动它后面的所有部分。所以大臂动一点，变化就很大；铲斗动一点，变化就小。老手会同时操作三个动作。',
        en: 'Done! Every joint takes along everything that hangs behind it. That is why a small turn of the boom changes a lot, one of the bucket little. Professionals move all three at the same time.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'arm', a: 0, b: 70, c: 45, reset: true },
      text: { de: 'Nun hinauf zum **Lastwagen**: 6 m entfernt, 3,5 m hoch.', zh: '现在升到**卡车**上：6 m 远，3.5 m 高。', en: 'Now up to the **lorry**: 6 m away, 3.5 m high.' },
      goal: s => s.seen.includes('z:wagen'),
      done: {
        de: 'Mit drei Gelenken gibt es meist **viele** Stellungen für denselben Punkt. Das ist praktisch: So kann der Löffel zum Tragen waagerecht stehen und zum Ausleeren nach unten zeigen.',
        zh: '有三个关节，同一个点往往有**许多**种姿势。这很方便：铲斗运土时可以放平，倒土时可以朝下。',
        en: 'With three joints there are usually **many** positions for the same point. That is practical: the bucket can stand level for carrying and point down for emptying.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hebel', q: 1, hide: true, locked: ['q'] },
      text: {
        de: 'Der Zylinder greift **1 m** vom Gelenk entfernt an, die Schaufel hängt **5 m** entfernt. Der Kolben fährt **10 cm** aus. Wie weit steigt die Schaufel ungefähr?',
        zh: '油缸连接在离关节 **1 m** 处，铲斗在 **5 m** 处。活塞伸出 **10 cm**，铲斗大约升高多少？',
        en: 'The cylinder is attached **1 m** from the joint, the bucket hangs **5 m** away. The piston moves out **10 cm**. About how far does the bucket rise?'
      },
      options: [{ de: '2 cm', zh: '2 cm', en: '2 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '50 cm', zh: '50 cm', en: '50 cm' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'hebel', q: 1, reset: true },
      text: {
        de: 'Der Zylinder drückt immer mit 200 kN. Vergleiche den Abstand **0,5 m** mit **2 m**.',
        zh: '油缸始终以 200 kN 推。比较距离 **0.5 m** 和 **2 m**。',
        en: 'The cylinder always pushes with 200 kN. Compare the distance **0.5 m** with **2 m**.'
      },
      goal: s => s.seen.includes('q:0.5') && s.seen.includes('q:2'),
      done: {
        de: 'Nah am Gelenk: 100 cm Hub, aber nur 20 kN. Weiter weg: 25 cm Hub, dafür 80 kN. Weg mal Kraft bleibt gleich. Weil Öl gewaltig drücken kann, wählt man den Zylinder nah am Gelenk: Ein kurzer Kolben genügt für einen langen Arm.',
        zh: '靠近关节：升高 100 cm，但只有 20 kN。离得远：升高 25 cm，却有 80 kN。距离乘力不变。因为油的压力非常大，所以把油缸装在关节附近：短活塞就能带动长手臂。',
        en: 'Close to the joint: 100 cm of lift but only 20 kN. Further away: 25 cm of lift but 80 kN. Way times force stays the same. Because oil can push enormously, the cylinder is placed close to the joint: a short piston is enough for a long arm.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'arm', a: 45, b: 60, c: 60 },
      text: {
        de: 'Dein eigener Arm ist genauso gebaut: Der Bizeps setzt nur wenige Zentimeter hinter dem Ellbogen an. Er muss deshalb viel stärker ziehen, als das Gewicht in deiner Hand wiegt, aber dafür ist die Hand **schnell**.\n\nDie Pumpen am Motor versorgen alle Zylinder. Ventile verteilen das Öl.',
        zh: '你自己的手臂也是这样：二头肌连接在肘关节后面几厘米处。它拉的力必须比手里的重物大得多，换来的是手的**速度**。\n\n发动机带动的油泵供应所有油缸，由阀门分配油。',
        en: 'Your own arm is built in the same way: the biceps is attached only a few centimetres beyond the elbow. So it has to pull much more strongly than the weight in your hand, but in return the hand is **fast**.\n\nThe pumps on the engine supply all the cylinders. Valves share out the oil.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Zylinder greift 0,5 m vom Gelenk an. Die Last hängt 4 m entfernt. Der Zylinder drückt mit 80 kN. Welche Last hält er, wenn der Arm selbst nichts wiegt?',
            zh: '油缸在离关节 0.5 m 处，重物在 4 m 处，油缸推力 80 kN。不计手臂重量，能托住多大的重物？',
            en: 'A cylinder is attached 0.5 m from the joint. The load hangs 4 m away. The cylinder pushes with 80 kN. What load does it hold if the arm itself weighs nothing?'
          },
          options: [{ de: '10 kN', zh: '10 kN', en: '10 kN' }, { de: '80 kN', zh: '80 kN', en: '80 kN' }, { de: '640 kN', zh: '640 kN', en: '640 kN' }],
          answer: 0,
          explain: { de: '80 · 0,5 = 40 und 10 · 4 = 40', zh: '80 · 0.5 = 40，10 · 4 = 40', en: '80 · 0.5 = 40 and 10 · 4 = 40' }
        },
        {
          q: { de: 'Welcher Zylinder muss am meisten tragen?', zh: '哪个油缸承担的重量最大？', en: 'Which cylinder has to carry the most?' },
          options: [
            { de: 'der am Löffel', zh: '铲斗的', en: 'the one at the bucket' },
            { de: 'der am Stiel', zh: '小臂的', en: 'the one at the stick' },
            { de: 'der am Ausleger', zh: '大臂的', en: 'the one at the boom' }
          ],
          answer: 2,
          explain: { de: 'Hinter ihm hängt der ganze Rest.', zh: '后面的所有部分都挂在它上面。', en: 'All the rest hangs behind it.' }
        },
        {
          q: {
            de: 'Warum gräbt ein Bagger lieber nah bei sich als weit draußen?',
            zh: '为什么挖掘机喜欢在近处挖，而不是伸得很远？',
            en: 'Why does an excavator prefer to dig close to itself rather than far out?'
          },
          options: [
            { de: 'Weil die Erde dort weicher ist.', zh: '因为那里的土更软。', en: 'Because the soil is softer there.' },
            {
              de: 'Weil er dort mehr Kraft hat und nicht so leicht kippt.',
              zh: '因为那里力更大，也不容易翻倒。',
              en: 'Because it has more force there and does not tip over so easily.'
            },
            { de: 'Weil das Öl dort kürzere Wege hat.', zh: '因为油走的路更短。', en: 'Because the oil has shorter ways there.' }
          ],
          answer: 1,
          explain: { de: 'Kürzerer Hebelarm, größere Kraft.', zh: '力臂短，力就大。', en: 'Shorter lever arm, greater force.' }
        }
      ]
    }
  ]
});
