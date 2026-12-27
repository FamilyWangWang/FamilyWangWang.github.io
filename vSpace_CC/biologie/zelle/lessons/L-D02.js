/* L-D02 · ATP-Synthase / ATP 合酶 / ATP synthase */
Lab.lesson({
  id: 'L-D02',
  requires: [{ src: 'sims/atp3d.js', module: true }],
  sim: () => Sims.atp3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zaehl', c: 8, p: 0, reset: true, locked: ['c', 'p'] },
      text: {
        de: 'Zellen bezahlen fast jede Arbeit mit [[atp]]. Du stellst jeden Tag ungefähr so viel ATP her, wie du wiegst! Gebaut wird es von der **ATP-Synthase**, einem Motor von rund 20 Nanometern Höhe.\n\nEr sitzt in der inneren Membran der Mitochondrien. Unten sind viele Protonen (H⁺), oben wenige. Sie strömen durch den Motor und drehen den blauen **Rotor**. Im Kopf oben entsteht dabei ATP. Der violette Arm hält den Kopf fest.',
        zh: '细胞几乎所有的工作都用[[atp]]来支付。你每天制造的 ATP 大约和体重一样重！制造它的是 **ATP 合酶**，一台约 20 纳米高的马达。\n\n它位于线粒体的内膜上。下面质子（H⁺）多，上面少。质子流过马达，推动蓝色的**转子**旋转，上面的头部就生成 ATP。紫色的臂把头部固定住。',
        en: 'Cells pay for almost all work with [[atp]]. Every day you make about as much ATP as you weigh! It is built by **ATP synthase**, a motor about 20 nanometres high.\n\nIt sits in the inner membrane of the mitochondria. Below there are many protons (H⁺), above only a few. They flow through the motor and turn the blue **rotor**. In the head above ATP is made. The violet arm holds the head still.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zaehl', c: 8, p: 0, reset: true, locked: ['c'] },
      text: {
        de: 'Der Rotor hat hier 8 Untereinheiten. Jede trägt ein Proton. Lass 280 Protonen hindurch und beobachte: Wie viele ATP entstehen pro Umdrehung?',
        zh: '这个转子有 8 个亚基，每个带一个质子。让 280 个质子流过，观察每转一圈生成几个 ATP。',
        en: 'The rotor here has 8 subunits. Each carries one proton. Let 280 protons pass and watch: how many ATP are made per turn?'
      },
      goal: s => s.seen.includes('n:8'),
      done: {
        de: '280 Protonen sind 35 Umdrehungen und ergeben 105 ATP, also **3 pro Umdrehung**. Der Kopf hat nämlich drei gleiche Werkplätze.',
        zh: '280 个质子正好转 35 圈，生成 105 个 ATP，也就是**每圈 3 个**。因为头部有三个相同的工位。',
        en: '280 protons are 35 turns and give 105 ATP, so **3 per turn**. The head has three identical workplaces.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zaehl', c: 14, p: 0, hide: true, reset: true, locked: ['c', 'p'] },
      text: {
        de: 'In Chloroplasten von Spinat hat der Rotor 14 Untereinheiten. Auch hier bringt eine Umdrehung 3 ATP. Wie viel ATP liefern 280 Protonen, verglichen mit dem Achter-Rotor?',
        zh: '菠菜叶绿体里的转子有 14 个亚基，转一圈同样生成 3 个 ATP。与 8 个亚基的转子相比，280 个质子能生成多少 ATP？',
        en: 'In spinach chloroplasts the rotor has 14 subunits. Here too one turn yields 3 ATP. How much ATP do 280 protons give compared with the rotor of eight?'
      },
      options: [{ de: 'mehr', zh: '更多', en: 'more' }, { de: 'weniger', zh: '更少', en: 'less' }, { de: 'genauso viel', zh: '一样多', en: 'just as much' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zaehl', c: 14, p: 0, reset: true },
      text: {
        de: 'Zähle nach: Schicke 280 Protonen durch den Rotor mit 14 und durch den mit 10 Untereinheiten.',
        zh: '数一数：让 280 个质子分别流过 14 个亚基和 10 个亚基的转子。',
        en: 'Count: send 280 protons through the rotor with 14 and through the one with 10 subunits.'
      },
      goal: s => s.seen.includes('n:14') && s.seen.includes('n:10'),
      done: {
        de: 'Nur 60 und 84 statt 105 ATP. Ein großer Rotor braucht mehr Protonen für eine Runde, wie ein kleiner Gang am Fahrrad. Wozu das gut ist, zeigt der nächste Versuch.',
        zh: '只有 60 和 84 个，而不是 105 个。大转子转一圈需要更多质子，就像自行车的低速挡。这有什么好处，下一个实验会告诉你。',
        en: 'Only 60 and 84 instead of 105 ATP. A large rotor needs more protons for one turn, like a low gear on a bicycle. What this is good for is shown by the next experiment.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kraft', c: 8, pmf: 60, hide: true, reset: true, locked: ['c', 'pmf'] },
      text: {
        de: 'Das Protonengefälle treibt den Motor an. Man misst den Antrieb in Millivolt. Für die Herstellung von ATP braucht der Achter-Rotor mindestens etwa 171 mV. Nun sind es nur 60 mV, und auf der oberen Seite ist reichlich ATP vorhanden. Was macht der Motor ohne weitere Regelung?',
        zh: '质子梯度推动马达，推动力用毫伏表示。8 个亚基的转子要制造 ATP，至少需要约 171 mV。现在只有 60 mV，而上侧有充足的 ATP。没有其他调节时，马达会怎样？',
        en: 'The proton gradient drives the motor. The drive is measured in millivolts. To make ATP the rotor of eight needs at least about 171 mV. Now there are only 60 mV, and on the upper side there is plenty of ATP. What does the motor do without further control?'
      },
      options: [
        { de: 'Er läuft rückwärts und verbraucht ATP.', zh: '反转，并消耗 ATP。', en: 'It runs backwards and uses up ATP.' },
        { de: 'Er bleibt einfach stehen.', zh: '就停在那里。', en: 'It simply stops.' },
        { de: 'Er stellt langsamer ATP her.', zh: '较慢地制造 ATP。', en: 'It makes ATP more slowly.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kraft', c: 8, pmf: 60, reset: true },
      text: {
        de: 'Finde für den Rotor mit 8 und den mit 14 Untereinheiten jeweils den kleinsten einstellbaren Antrieb, bei dem ATP entsteht.',
        zh: '分别找出 8 个亚基和 14 个亚基的转子能生成 ATP 的最小可调推动力。',
        en: 'For the rotor with 8 and the one with 14 subunits find the smallest drive you can set at which ATP is made.'
      },
      goal: s => s.seen.includes('k:8:180') && s.seen.includes('k:14:100'),
      done: {
        de: 'Der Achter-Rotor braucht 180 mV, der Vierzehner schon ab 100 mV. Mehr Protonen pro ATP bedeuten: Jedes einzelne muss weniger Energie mitbringen. Der große Rotor ist sparsam bei der Kraft, der kleine sparsam bei der Zahl.',
        zh: '8 个亚基的转子需要 180 mV，14 个亚基的 100 mV 就够了。每个 ATP 用的质子越多，每个质子需要提供的能量就越少。大转子省力，小转子省质子。',
        en: 'The rotor of eight needs 180 mV, the rotor of fourteen works from 100 mV. More protons per ATP means: each one has to bring less energy. The large rotor saves force, the small one saves protons.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Woher kommt das Protonengefälle in den Mitochondrien?', zh: '线粒体中的质子梯度是怎样产生的？', en: 'Where does the proton gradient in the mitochondria come from?' },
          options: [
            { de: 'Es entsteht durch die Bewegung der Muskeln.', zh: '由肌肉运动产生。', en: 'It arises from the movement of the muscles.' },
            { de: 'Die Protonen kommen mit dem Blut.', zh: '质子随血液而来。', en: 'The protons come with the blood.' },
            {
              de: 'Die Atmungskette pumpt Protonen mit Energie aus der Nahrung.',
              zh: '呼吸链利用食物中的能量泵出质子。',
              en: 'The respiratory chain pumps protons with energy from food.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Elektronen aus der Nahrung wandern zum Sauerstoff, und ihre Energie treibt die Pumpen an.',
            zh: '来自食物的电子传给氧气，它们的能量推动质子泵。',
            en: 'Electrons from food travel to oxygen, and their energy drives the pumps.'
          }
        },
        {
          q: {
            de: 'Ein Rotor hat 9 Untereinheiten. Wie viele Protonen braucht er für ein ATP?',
            zh: '一个转子有 9 个亚基。生成一个 ATP 需要几个质子？',
            en: 'A rotor has 9 subunits. How many protons does it need for one ATP?'
          },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '3', zh: '3', en: '3' }, { de: '27', zh: '27', en: '27' }],
          answer: 1,
          explain: { de: '9 Protonen pro Umdrehung, geteilt durch 3 ATP.', zh: '每圈 9 个质子，除以 3 个 ATP。', en: '9 protons per turn, divided by 3 ATP.' }
        },
        {
          q: {
            de: 'Ein Stoff macht die Membran für Protonen durchlässig. Was folgt daraus?',
            zh: '某种物质使膜能让质子自由通过。结果是什么？',
            en: 'A substance makes the membrane leaky for protons. What follows?'
          },
          options: [
            { de: 'Das Gefälle bricht zusammen, und die Energie wird zu Wärme.', zh: '梯度消失，能量变成热量。', en: 'The gradient breaks down, and the energy turns into heat.' },
            { de: 'Es entsteht mehr ATP.', zh: '生成更多 ATP。', en: 'More ATP is made.' },
            { de: 'Der Rotor dreht sich schneller vorwärts.', zh: '转子正转得更快。', en: 'The rotor turns forwards faster.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Protonen nehmen die Abkürzung am Motor vorbei. Der Körper wird heiß, aber das ATP fehlt.',
            zh: '质子绕过马达走了捷径。身体发热，却缺少 ATP。',
            en: 'The protons take the short cut past the motor. The body gets hot, but ATP is missing.'
          }
        }
      ]
    }
  ]
});
