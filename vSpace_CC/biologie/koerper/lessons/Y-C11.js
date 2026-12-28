/* Y-C11 · Das Gehirn: Wer macht was? / 大脑：谁负责什么？ / The brain: who does what? */
Lab.lesson({
  id: 'Y-C11',
  requires: [{ src: 'sims/gehirn3d.js', module: true }],
  sim: () => Sims.gehirn3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'felder', tat: '', reset: true, locked: ['tat'] },
      text: {
        de: 'Dein Gehirn wiegt etwa **1,4 kg** und ist zerfurcht wie eine Walnuss. Außen liegt die **Großhirnrinde**, nur 2 bis 4 mm dick. Durch die Falten passt viel davon in den Schädel: ausgebreitet so viel wie eine große Zeitungsseite.\n\nHinten unten sitzt das **Kleinhirn**, in der Mitte führt der **Hirnstamm** zum Rückenmark.',
        zh: '你的大脑重约 **1.4 kg**，满是沟回，像一颗核桃。最外层是**大脑皮层**，只有 2 到 4 mm 厚。有了褶皱，头骨里才装得下这么多：摊开来有一大张报纸那么大。\n\n后下方是**小脑**，中间的**脑干**通向脊髓。',
        en: 'Your brain weighs about **1.4 kg** and is furrowed like a walnut. On the outside lies the **cerebral cortex**, only 2 to 4 mm thick. Thanks to the folds a lot of it fits into the skull: spread out, as much as a large newspaper page.\n\nAt the back below sits the **cerebellum**, in the middle the **brain stem** leads to the spinal cord.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'felder', tat: '', reset: true },
      text: {
        de: 'Das Modell zeigt den Kopf von links. Probiere **alle sechs Tätigkeiten** aus. Welche Aufgabe liegt am weitesten vom Auge entfernt?',
        zh: '模型从左侧展示头部。试试**全部六种活动**。哪项任务的位置离眼睛最远？',
        en: 'The model shows the head from the left. Try out **all six activities**. Which task lies farthest from the eyes?'
      },
      goal: s => ['sehen', 'hoeren', 'sprechen', 'bewegen', 'planen', 'balance'].every(x => s.seen.includes('t:' + x)),
      done: {
        de: 'Ausgerechnet das **Sehen**: Sein Zentrum liegt ganz hinten. Deshalb „sieht man Sterne“, wenn man auf den Hinterkopf fällt. Die gefärbten Felder sind Schwerpunkte. Beim Lesen arbeiten auch viele andere Teile mit.',
        zh: '偏偏是**视觉**：它的中枢在最后面。所以后脑勺着地时会“眼冒金星”。着色的区域只是重点，阅读时还有许多别的部分一起工作。',
        en: 'Seeing, of all things: its centre lies right at the back. That is why you "see stars" when you fall on the back of your head. The coloured areas are the main places. When you read, many other parts work too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kreuz', seite: '', hide: true, locked: ['seite'] },
      text: {
        de: 'Jetzt siehst du den Menschen **von hinten**. Ein Schlaganfall zerstört den Bewegungsstreifen in der **linken** Hirnhälfte. Was ist dann gelähmt?',
        zh: '现在你从**背后**看这个人。中风破坏了**左**半球的运动条带。哪里会瘫痪？',
        en: 'Now you see the person **from behind**. A stroke destroys the motor strip in the **left** half of the brain. What is paralysed then?'
      },
      options: [
        { de: 'die linke Hand', zh: '左手', en: 'the left hand' },
        { de: 'die rechte Hand', zh: '右手', en: 'the right hand' },
        { de: 'beide Hände ein wenig', zh: '两只手都有一点', en: 'both hands a little' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kreuz', seite: '', reset: true },
      text: {
        de: 'Reize erst die **eine**, dann die **andere** Hirnhälfte mit einem schwachen Strom. Verfolge die Nervenbahn.',
        zh: '用微弱的电流先刺激**一个**半球，再刺激**另一个**。沿着神经通路看下去。',
        en: 'Stimulate first **one**, then the **other** half of the brain with a weak current. Follow the nerve path.'
      },
      goal: s => s.seen.includes('k:l') && s.seen.includes('k:r'),
      done: {
        de: 'Die Bahnen **kreuzen** sich am unteren Ende des Hirnstamms. Die linke Hälfte bewegt die rechte Hand und umgekehrt. Ärzte können so aus der gelähmten Seite schließen, wo der Schaden sitzt.',
        zh: '神经通路在脑干下端**交叉**。左半球指挥右手，右半球指挥左手。所以医生能从瘫痪的一侧推断损伤在哪里。',
        en: 'The paths **cross** at the lower end of the brain stem. The left half moves the right hand and vice versa. From the paralysed side doctors can thus tell where the damage is.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'streifen', pos: 0, hide: true, locked: ['pos'] },
      text: {
        de: 'Der Bewegungsstreifen läuft vom Scheitel zum Ohr und ist rund 10 cm lang. Jeder Körperteil hat dort seinen Abschnitt. Welcher dieser drei bekommt den **längsten**?',
        zh: '运动条带从头顶一直延伸到耳朵附近，长约 10 cm。身体的每个部分在上面都有一段。这三个中谁占的**最长**？',
        en: 'The motor strip runs from the top of the head to the ear and is about 10 cm long. Every part of the body has its section there. Which of these three gets the **longest**?'
      },
      options: [
        { de: 'der Rumpf, er ist am größten', zh: '躯干，因为它最大', en: 'the trunk, it is the largest' },
        { de: 'Bein und Fuß, sie haben die stärksten Muskeln', zh: '腿和脚，因为肌肉最强', en: 'leg and foot, they have the strongest muscles' },
        { de: 'die Hand, sie bewegt sich am feinsten', zh: '手，因为动作最精细', en: 'the hand, it moves most finely' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'streifen', pos: 0, reset: true },
      text: {
        de: 'Fahre mit der Elektrode den Streifen entlang. Finde den **Rumpf** sowie den **ersten und den letzten** Punkt der **Hand**.',
        zh: '用电极沿着条带移动。找出**躯干**，以及**手**的**第一个和最后一个**点。',
        en: 'Move the electrode along the strip. Find the **trunk** and the **first and the last** point of the **hand**.'
      },
      goal: s => s.seen.includes('p:4') && s.seen.includes('p:6.5') && s.seen.includes('s:rumpf'),
      done: {
        de: 'Der Rumpf bekommt **ein** Kästchen, die Hand **sechs**, also 3 cm. Nicht die Größe des Körperteils zählt, sondern wie fein er sich bewegen lässt. Hand, Gesicht und Zunge belegen zusammen mehr als die Hälfte.',
        zh: '躯干只有**一**格，手有**六**格，也就是 3 cm。起作用的不是身体部位的大小，而是动作有多精细。手、脸和舌头合起来占了一半以上。',
        en: 'The trunk gets **one** box, the hand **six**, that is 3 cm. It is not the size of the body part that counts but how finely it can be moved. Hand, face and tongue together take up more than half.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'streifen', pos: 5, locked: ['pos'] },
      text: {
        de: 'Diese Karte ist nicht für immer fest. Wer jahrelang Geige spielt, hat für die Finger der linken Hand ein **größeres** Feld als andere. Nach einem Schlaganfall können benachbarte Bereiche durch viel Üben einen Teil der Aufgaben übernehmen.\n\nLernen verändert also dein Gehirn, und zwar messbar.',
        zh: '这张地图并不是永远不变的。拉了多年小提琴的人，左手手指对应的区域比别人**更大**。中风以后，经过大量练习，旁边的区域能接手一部分任务。\n\n所以，学习确实会改变你的大脑，而且测得出来。',
        en: 'This map is not fixed for ever. Whoever plays the violin for years has a **larger** area for the fingers of the left hand than others. After a stroke, neighbouring areas can take over part of the tasks through a lot of practice.\n\nSo learning changes your brain, and measurably so.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Nach einem Unfall sieht jemand schlecht, obwohl beide Augen gesund sind. Welche Stelle ist wohl verletzt?',
            zh: '一个人出了事故后看不清东西，但两只眼睛都完好。受伤的很可能是哪里？',
            en: 'After an accident somebody sees badly although both eyes are healthy. Which place is probably injured?'
          },
          options: [
            { de: 'die Stirn', zh: '额头', en: 'the forehead' },
            { de: 'der Hinterkopf', zh: '后脑勺', en: 'the back of the head' },
            { de: 'das Ohr', zh: '耳朵', en: 'the ear' }
          ],
          answer: 1,
          explain: { de: 'Das Sehzentrum liegt ganz hinten in der Großhirnrinde.', zh: '视觉中枢在大脑皮层的最后面。', en: 'The visual centre lies right at the back of the cerebral cortex.' }
        },
        {
          q: {
            de: 'Jemand kann nach einem Schlaganfall das linke Bein nicht mehr bewegen. Wo sitzt der Schaden im Großhirn?',
            zh: '有人中风后左腿不能动了。大脑里的损伤在哪里？',
            en: 'After a stroke somebody can no longer move the left leg. Where is the damage in the cerebrum?'
          },
          options: [
            { de: 'rechts, nahe am Scheitel', zh: '右侧，靠近头顶', en: 'on the right, near the top' },
            { de: 'links, nahe am Scheitel', zh: '左侧，靠近头顶', en: 'on the left, near the top' },
            { de: 'rechts, nahe am Ohr', zh: '右侧，靠近耳朵', en: 'on the right, near the ear' }
          ],
          answer: 0,
          explain: {
            de: 'Die Bahnen kreuzen sich, und das Bein liegt oben auf dem Streifen.',
            zh: '通路是交叉的，而腿的位置在条带最上面。',
            en: 'The paths cross, and the leg lies at the top of the strip.'
          }
        },
        {
          q: {
            de: 'Ein Tier tastet und greift vor allem mit der Schnauze. Was erwartest du?',
            zh: '有一种动物主要用嘴来触摸和抓取。你预计会怎样？',
            en: 'An animal feels and grasps mainly with its snout. What do you expect?'
          },
          options: [
            { de: 'Der Rumpf hat das größte Feld.', zh: '躯干的区域最大。', en: 'The trunk has the largest area.' },
            { de: 'Alle Felder sind gleich groß.', zh: '所有区域一样大。', en: 'All areas are equally large.' },
            { de: 'Die Schnauze hat ein sehr großes Feld.', zh: '嘴部的区域特别大。', en: 'The snout has a very large area.' }
          ],
          answer: 2,
          explain: { de: 'Wer viel und fein arbeitet, bekommt viel Hirnrinde.', zh: '用得多、动作细，占的皮层就多。', en: 'Whatever works a lot and finely gets a lot of cortex.' }
        }
      ]
    }
  ]
});
