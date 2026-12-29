/* HA-B06 · Der Tretradkran: Ein Mensch hebt 400 kg / 踏轮起重机：一个人吊起 400 kg / The treadwheel crane: one person lifts 400 kg */
Lab.lesson({
  id: 'HA-B06',
  requires: [{ src: 'sims/laufrad3d.js', module: true }],
  sim: () => Sims.laufrad3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stand', th: 0, reset: true, locked: ['th'] },
      text: {
        de: 'So hob man im Mittelalter Steine auf die Mauern der Kathedralen: Ein Mensch läuft in einem großen Holzrad wie ein Hamster. Das Rad dreht eine dünne **Achse**, und das Seil wickelt sich darum auf.\n\nIm Modell wiegt die Person 70 kg, die Achse hat 20 cm Radius, und Reibung lassen wir weg.',
        zh: '中世纪的人就这样把石头吊上大教堂的墙：一个人像仓鼠一样在大木轮里走，轮子带动一根细**轴**，绳子就绕在轴上。\n\n模型里，人重 70 kg，轴的半径是 20 cm，不计摩擦。',
        en: 'This is how stones were lifted onto the walls of cathedrals in the Middle Ages: a person walks in a large wooden wheel like a hamster. The wheel turns a thin **axle**, and the rope winds around it.\n\nIn the model the person weighs 70 kg, the axle has a radius of 20 cm, and we leave out friction.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stand', th: 0, hide: true, locked: ['th'] },
      text: {
        de: 'Am Seil hängt ein Stein. Die Person steht still am **tiefsten Punkt** des Rads. Hält ihr Gewicht den Stein fest?',
        zh: '绳上吊着一块石头。人静静地站在轮子的**最低点**。他的体重能稳住石头吗？',
        en: 'A stone hangs on the rope. The person stands still at the **lowest point** of the wheel. Does this weight hold the stone?'
      },
      options: [
        { de: 'Ja, bis 70 kg.', zh: '能，最多 70 kg。', en: 'Yes, up to 70 kg.' },
        { de: 'Nein, dort wirkt kein Hebel.', zh: '不能，在那里没有力臂。', en: 'No, there is no lever there.' },
        { de: 'Ja, jeden Stein.', zh: '能，多重都行。', en: 'Yes, any stone.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stand', th: 0, reset: true },
      text: {
        de: 'Lass die Person im Rad **hinaufsteigen**. Ab welchem Winkel hält sie mehr als 400 kg?',
        zh: '让人在轮子里**往上走**。从多大角度起，能稳住 400 kg 以上？',
        en: 'Let the person **climb** in the wheel. From which angle on does this hold more than 400 kg?'
      },
      goal: s => s.seen.includes('s:40'),
      done: {
        de: 'Bei 40° sind es 450 kg. Es zählt nur, wie weit die Person **seitlich** von der Achse steht: Das ist ihr Hebelarm. Sie steht 1,29 m daneben, das Seil nur 0,2 m. Ihr Gewicht wirkt also gut sechsmal so stark.',
        zh: '40° 时是 450 kg。只看人在**水平方向**离轴有多远：这就是力臂。人离轴 1.29 m，绳子只有 0.2 m，所以体重的作用放大了六倍多。',
        en: 'At 40° it is 450 kg. What counts is only how far the person stands **sideways** from the axle: that is the lever arm. The person stands 1.29 m away, the rope only 0.2 m. So the weight acts a good six times as strongly.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rad', R: '1.5', p: '1', hide: true, locked: ['R', 'p'] },
      text: {
        de: 'Beim Laufen steigt man ständig etwa **30°** hinauf. Was hebt mehr: ein Mensch im Rad mit **2,5 m** Radius oder zwei im Rad mit **1,5 m**? Alle wiegen gleich viel.',
        zh: '走动时，人始终保持在大约 **30°** 的位置。哪种吊得更重：一个人在半径 **2.5 m** 的轮子里，还是两个人在半径 **1.5 m** 的轮子里？每人体重相同。',
        en: 'While walking one always climbs about **30°**. Which lifts more: one person in a wheel of **2.5 m** radius or two in a wheel of **1.5 m**? All weigh the same.'
      },
      options: [
        { de: 'einer im großen Rad', zh: '一个人在大轮里', en: 'one in the large wheel' },
        { de: 'beides gleich', zh: '一样', en: 'both the same' },
        { de: 'zwei im kleinen Rad', zh: '两个人在小轮里', en: 'two in the small wheel' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rad', R: '1.5', p: '1', reset: true },
      text: {
        de: 'Prüfe beides. Finde dann die Einstellung, die **am meisten** hebt.',
        zh: '两种都试试。然后找出能吊**最重**的组合。',
        en: 'Check both. Then find the setting that lifts the **most**.'
      },
      goal: s => s.seen.includes('r:2.5:1') && s.seen.includes('r:1.5:2') && s.seen.includes('r:2.5:2'),
      done: {
        de: '438 kg gegen 525 kg. Zwei Menschen im großen Rad halten sogar 875 kg. In einer echten Maschine geht ein Teil davon durch Reibung verloren. Hafenkräne hatten oft zwei Räder nebeneinander.',
        zh: '438 kg 对 525 kg。两个人在大轮里能平衡 875 kg。真正的机器里，一部分会损失在摩擦上。港口的起重机常常并排装两个轮子。',
        en: '438 kg against 525 kg. Two people in the large wheel even hold 875 kg. In a real machine a part of this is lost to friction. Harbour cranes often had two wheels side by side.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', R: '2', hub: 10, hide: true, locked: ['R', 'hub'] },
      text: {
        de: 'Das Rad hat **2 m** Radius, die Achse **0,2 m**. Der Stein soll **10 m** steigen. Wie weit muss die Person im Rad laufen?',
        zh: '轮子半径 **2 m**，轴半径 **0.2 m**。石块要升高 **10 m**。人在轮子里要走多远？',
        en: 'The wheel has a radius of **2 m**, the axle **0.2 m**. The stone is to rise by **10 m**. How far must the person walk in the wheel?'
      },
      options: [{ de: '10 m', zh: '10 m', en: '10 m' }, { de: '20 m', zh: '20 m', en: '20 m' }, { de: '100 m', zh: '100 m', en: '100 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'weg', R: '1.5', hub: 10, reset: true },
      text: { de: 'Hebe den Stein mit jedem der **drei** Räder um 10 m.', zh: '用**三**种轮子分别把石块升高 10 m。', en: 'Lift the stone by 10 m with each of the **three** wheels.' },
      goal: s => ['w:1.5:10', 'w:2:10', 'w:2.5:10'].every(x => s.seen.includes(x)),
      done: {
        de: '75 m, 100 m und 125 m. Das große Rad hebt mehr, aber dafür läuft man weiter. Geschenkt bekommt man nichts: Was man an **Kraft** spart, zahlt man mit **Weg**.',
        zh: '75 m、100 m 和 125 m。大轮吊得更重，可是要走得更远。天下没有白得的便宜：省了**力**，就要多走**路**。',
        en: '75 m, 100 m and 125 m. The large wheel lifts more, but you walk further for it. Nothing comes for free: what you save in **force** you pay in **distance**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'rad', R: '2.5', p: '2' },
      text: {
        de: 'Solche Kräne kannten schon die Römer. Auf der Baustelle des Kölner Doms stand ein Kran über 400 Jahre lang auf dem unfertigen Turm und wurde zum Wahrzeichen der Stadt.\n\nDas Laufen war gefährlich: Wurde die Last zu schwer oder rutschte jemand aus, riss der fallende Stein das Rad herum. Eine Bremse hatten viele Kräne nicht.',
        zh: '罗马人就已经会用这种起重机。科隆大教堂的工地上，一台起重机在没建完的塔楼上立了 400 多年，成了城市的标志。\n\n在轮子里走很危险：如果石头太重，或者有人滑倒，下落的石头会带着轮子猛转。许多起重机没有刹车。',
        en: 'The Romans already knew such cranes. On the building site of Cologne Cathedral a crane stood on the unfinished tower for more than 400 years and became the landmark of the city.\n\nWalking was dangerous: if the load became too heavy or somebody slipped, the falling stone spun the wheel around. Many cranes had no brake.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum hebt ein größeres Laufrad schwerere Steine?', zh: '为什么更大的踏轮能吊更重的石头？', en: 'Why does a larger treadwheel lift heavier stones?' },
          options: [
            { de: 'Weil der Hebelarm der Person länger ist.', zh: '因为人的力臂更长。', en: 'Because the lever arm of the person is longer.' },
            { de: 'Weil große Räder von selbst laufen.', zh: '因为大轮会自己转。', en: 'Because large wheels run by themselves.' },
            { de: 'Weil der Stein langsamer schwerer wird.', zh: '因为石头变重得更慢。', en: 'Because the stone gets heavier more slowly.' }
          ],
          answer: 0,
          explain: { de: 'Das Seil zieht weiter am kurzen Arm der Achse.', zh: '绳子仍拉在轴的短臂上。', en: 'The rope still pulls on the short arm of the axle.' }
        },
        {
          q: {
            de: 'Rad 2 m, Achse 0,25 m Radius. Man läuft 40 m. Wie hoch steigt der Stein?',
            zh: '轮半径 2 m，轴半径 0.25 m。人走了 40 m。石头升高多少？',
            en: 'Wheel 2 m, axle 0.25 m in radius. Someone walks 40 m. How high does the stone rise?'
          },
          options: [{ de: '5 m', zh: '5 m', en: '5 m' }, { de: '8 m', zh: '8 m', en: '8 m' }, { de: '20 m', zh: '20 m', en: '20 m' }],
          answer: 0,
          explain: {
            de: 'Achtmal kleinerer Radius, achtmal kürzerer Weg: 40 : 8 = 5.',
            zh: '半径小八倍，路程短八倍：40 ÷ 8 = 5。',
            en: 'A radius eight times smaller, a way eight times shorter: 40 : 8 = 5.'
          }
        },
        {
          q: {
            de: 'Jemand steht 1 m seitlich der Achse und wiegt 60 kg. Die Achse hat 0,2 m Radius. Welche Last hält das ohne Reibung im Gleichgewicht?',
            zh: '一人站在离轴水平 1 m 处，重 60 kg。轴半径 0.2 m。不计摩擦，能平衡多重的物体？',
            en: 'Someone stands 1 m to the side of the axle and weighs 60 kg. The axle has a radius of 0.2 m. Which load does this balance without friction?'
          },
          options: [{ de: '60 kg', zh: '60 kg', en: '60 kg' }, { de: '300 kg', zh: '300 kg', en: '300 kg' }, { de: '12 kg', zh: '12 kg', en: '12 kg' }],
          answer: 1,
          explain: { de: '60 · 1 : 0,2 = 300', zh: '60 × 1 ÷ 0.2 = 300', en: '60 · 1 : 0.2 = 300' }
        }
      ]
    }
  ]
});
