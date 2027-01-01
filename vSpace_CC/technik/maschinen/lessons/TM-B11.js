/* TM-B11 · Die Rolltreppe: Stufen, die immer waagerecht bleiben / 自动扶梯：始终水平的台阶 / The escalator: steps that always stay level */
Lab.lesson({
  id: 'TM-B11',
  requires: [{ src: 'sims/rolltreppe3d.js', module: true }],
  sim: () => Sims.rolltreppe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stufe', k: 2, locked: ['k'] },
      text: {
        de: 'Eine Rolltreppe ist ein endloses Band aus Stufen. Oben und unten liegen sie flach wie ein Fußboden, dazwischen werden sie zur Treppe.\n\nJede Stufe hat **zwei Paar Rollen**. Das gelbe Paar sitzt hinten an der Stufe und hängt an der Kette, die der Motor zieht. Das blaue Paar läuft nur mit. Die Seitenwand fehlt hier, damit du die Schienen siehst.',
        zh: '自动扶梯是一条由台阶组成的循环带。上下两端台阶平得像地板，中间才变成楼梯。\n\n每级台阶有**两对滚轮**。黄色的一对连在电动机拉动的链条上，蓝色的一对只是跟着走。这里去掉了侧板，好让你看到轨道。',
        en: 'An escalator is an endless belt of steps. At the top and bottom they lie flat like a floor, in between they become stairs.\n\nEvery step has **two pairs of rollers**. The yellow pair is attached to the chain that the motor pulls. The blue pair just runs along. The side wall is missing here so that you can see the rails.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stufe', k: 1, hide: true, locked: ['k'] },
      text: {
        de: 'Ein Bastler will sparen und lässt beide Rollenpaare auf **derselben** Schiene laufen, eines hinter dem anderen. Was passiert auf der Schräge?',
        zh: '有人想省事，让两对滚轮一前一后走在**同一条**轨道上。到了斜坡上会怎样？',
        en: 'A tinkerer wants to save money and lets both pairs of rollers run on the **same** rail, one behind the other. What happens on the slope?'
      },
      options: [
        { de: 'Die Stufe bleibt waagerecht.', zh: '台阶仍然水平。', en: 'The step stays level.' },
        { de: 'Die Stufe kippt so schräg wie die Schiene.', zh: '台阶会像轨道一样倾斜。', en: 'The step tilts as steeply as the rail.' },
        { de: 'Die Stufe bleibt stehen.', zh: '台阶停住不动。', en: 'The step stops moving.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stufe', k: 1, reset: true },
      text: {
        de: 'Lass die Treppe mit **derselben Schiene** laufen und dann mit **zwei Schienen**.',
        zh: '先让扶梯用**同一条轨道**运行，再用**两条轨道**。',
        en: 'Let the escalator run with **the same rail** and then with **two rails**.'
      },
      goal: s => s.seen.includes('k:1') && s.seen.includes('k:2'),
      done: {
        de: 'Zwei Punkte legen die Lage einer Stufe fest. Auf einer gemeinsamen Schiene liegt die Linie durch beide Punkte immer in Fahrtrichtung, auf der Schräge also 30° geneigt.\n\nDie zweite Schiene hat **dieselbe Form**, ist aber ein Stück verschoben. So behalten die Rollen überall denselben Abstand nach unten und zur Seite, und die Stufe dreht sich nie.',
        zh: '两个点就决定了台阶的姿态。走同一条轨道时，两点连线总是沿着运动方向，在斜坡上就倾斜 30°。\n\n第二条轨道**形状相同**，只是平移了一段。这样，两对滚轮之间的上下、左右距离处处不变，台阶就不会转动。',
        en: 'Two points fix the position of a step. On a common rail the line through both points always lies along the direction of travel, so on the slope it is tilted by 30°.\n\nThe second rail has **the same shape** but is shifted a little. So the rollers keep the same vertical and horizontal distance everywhere, and the step never turns.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'menge', a: 4, hide: true, locked: ['a'] },
      text: {
        de: 'Vor der Treppe drängt sich eine lange Schlange. **Entweder** stehen alle, auf jeder Stufe zwei Menschen. **Oder** rechts steht auf jeder Stufe einer und links gehen Leute, mit **4 Stufen Abstand** und doppelt so schnell. Wann kommen mehr Menschen nach oben?',
        zh: '扶梯前排着长队。**要么**所有人都站着，每级两人；**要么**右侧每级站一人，左侧的人走动，彼此**相隔 4 级**，速度是站着的两倍。哪种情况运送的人更多？',
        en: 'A long queue has formed in front of the escalator. **Either** everybody stands, two people on every step. **Or** one person stands on every step on the right and people walk on the left, **4 steps apart** and twice as fast. When do more people get up?'
      },
      options: [
        { de: 'wenn links gegangen wird', zh: '左侧有人走动时', en: 'when people walk on the left' },
        { de: 'beides gleich', zh: '一样多', en: 'both the same' },
        { de: 'wenn alle stehen', zh: '所有人都站着时', en: 'when everybody stands' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'menge', a: 4, reset: true },
      text: {
        de: 'Vergleiche **alle stehen**, **alle 4 Stufen** und **alle 2 Stufen**.',
        zh: '比较**都站着**、**每隔 4 级**和**每隔 2 级**。',
        en: 'Compare **all stand**, **every 4 steps** and **every 2 steps**.'
      },
      goal: s => ['a:0', 'a:4', 'a:2'].every(x => s.seen.includes(x)),
      done: {
        de: '150, 112,5 und wieder 150. Wer geht, ist selbst schneller oben. Aber Gehende brauchen Platz vor den Füßen. Erst bei nur 2 Stufen Abstand käme links genauso viel durch wie im Stehen.\n\nIn einer Londoner U-Bahn-Station wurde das Ende 2015 ausprobiert: etwa 150 Menschen in der Minute, wenn alle standen, sonst etwa 115. Das Modell trifft diese Zahlen gut. Auf kurzen, leeren Treppen ist Gehen natürlich schneller.',
        zh: '150、112.5，然后又是 150。走的人自己到得更快，但走路需要脚前有空位。只有相隔仅 2 级时，左侧通过的人数才与站着相同。\n\n2015 年底伦敦一个地铁站做过试验：全站着时每分钟约 150 人，否则约 115 人。模型与这些数字很接近。当然，扶梯短又空的时候，走动更快。',
        en: '150, 112.5 and 150 again. Those who walk are up faster themselves. But walkers need space in front of their feet. Only at a distance of 2 steps would as many get through on the left as when standing.\n\nThis was tried in a London Underground station at the end of 2015: about 150 people a minute when everybody stood, otherwise about 115. The model matches these numbers well. On short, empty escalators walking is of course faster.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'motor', r: 'ab', n: 20, hide: true, locked: ['r', 'n'] },
      text: {
        de: 'Leer braucht der Motor **1,4 kW**. Nun fährt die Treppe **abwärts**, auf der Schräge stehen 20 Menschen mit je 70 kg. Was tut der Motor?',
        zh: '空载时电动机需要 **1.4 kW**。现在扶梯**向下**运行，斜坡上站着 20 个人，每人 70 kg。电动机在做什么？',
        en: 'Empty, the motor needs **1.4 kW**. Now the escalator runs **downwards**, and 20 people of 70 kg each stand on the slope. What does the motor do?'
      },
      options: [
        { de: 'Er muss bremsen.', zh: '它必须制动。', en: 'It has to brake.' },
        { de: 'Er braucht mehr als 1,4 kW.', zh: '需要的功率超过 1.4 kW。', en: 'It needs more than 1.4 kW.' },
        { de: 'Er braucht genau 1,4 kW.', zh: '正好需要 1.4 kW。', en: 'It needs exactly 1.4 kW.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'motor', r: 'auf', n: 0, reset: true },
      text: {
        de: 'Miss **20 Menschen aufwärts**. Suche dann **abwärts** die Zahl, bei der der Motor gerade nichts zu tun hat.',
        zh: '测一测 **20 人向上**。再在**向下**时，找出电动机正好不用出力的人数。',
        en: 'Measure **20 people upwards**. Then look **downwards** for the number at which the motor has just nothing to do.'
      },
      goal: s => s.seen.includes('auf:20') && s.seen.includes('ab:8'),
      done: {
        de: 'Aufwärts 4,9 kW, abwärts bei 8 Menschen null. Jeder Mensch auf der Schräge wird mit 350 N nach unten gezogen. Bei 0,5 m/s sind das 175 W.\n\nAufwärts muss der Motor das zusätzlich leisten. Abwärts **hilft** es ihm: 8 · 175 W = 1400 W. Bei noch mehr Menschen wird der Motor zum **Generator**. Manche Rolltreppen speisen diesen Strom ins Netz zurück.',
        zh: '向上需要 4.9 kW；向下 8 个人时正好为零。斜坡上每个人受到沿斜坡向下 350 N 的力，以 0.5 m/s 运动就是 175 W。\n\n向上时，电动机要多出这部分功率；向下时，它反而**帮忙**：8 × 175 W = 1400 W。人更多时，电动机就变成**发电机**。有些扶梯会把这些电送回电网。',
        en: 'Upwards 4.9 kW, downwards zero with 8 people. Each person on the slope is pulled down it with 350 N. At 0.5 m/s this is 175 W.\n\nUpwards the motor has to provide this in addition. Downwards it **helps** the motor: 8 · 175 W = 1400 W. With even more people the motor becomes a **generator**. Some escalators feed this electricity back into the grid.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'menge', a: 0 },
      text: {
        de: '**Zum Beobachten:** Stoppe an einer langen Rolltreppe die Zeit von unten nach oben und zähle die Stufen, die du siehst. Sieh dir auch die Kanten an: Die feinen Rillen der Stufen greifen oben und unten in einen Kamm. So wird nichts eingeklemmt.\n\nHalte dich am Handlauf fest und steige mit großem Schritt über den Kamm. Offene Schnürsenkel gehören vorher gebunden.',
        zh: '**去观察：** 在一部长扶梯上计时，从底到顶要多久，数数能看到多少级台阶。再看台阶边缘：细细的凹槽在上下两端与梳齿板咬合，这样就不会夹住东西。\n\n扶好扶手，迈大步跨过梳齿板。鞋带松了要先系好。',
        en: '**To observe:** on a long escalator time the ride from bottom to top and count the steps you can see. Also look at the edges: the fine grooves of the steps mesh with a comb at the top and bottom. So nothing gets trapped.\n\nHold on to the handrail and take a big step over the comb. Loose shoelaces should be tied first.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was sorgt dafür, dass die Stufen waagerecht bleiben?', zh: '是什么让台阶保持水平？', en: 'What makes the steps stay level?' },
          options: [
            { de: 'ein Gewicht unter jeder Stufe', zh: '每级台阶下面的重物', en: 'a weight under each step' },
            {
              de: 'zwei gleich geformte, verschobene Schienen für die beiden Rollenpaare',
              zh: '两对滚轮各走一条形状相同、互相平移的轨道',
              en: 'two rails of the same shape, shifted, for the two pairs of rollers'
            },
            { de: 'ein Motor in jeder Stufe', zh: '每级台阶里的电动机', en: 'a motor in each step' }
          ],
          answer: 1,
          explain: {
            de: 'Der Abstand der Rollen bleibt überall gleich gerichtet.',
            zh: '两对滚轮的相对方位处处不变。',
            en: 'The position of the rollers relative to each other stays the same everywhere.'
          }
        },
        {
          q: {
            de: 'Eine Treppe fährt mit 0,5 m/s, die Stufen sind 0,4 m tief. Auf jeder Stufe steht **ein** Mensch. Wie viele kommen in 60 s oben an?',
            zh: '扶梯以 0.5 m/s 运行，台阶深 0.4 m，每级站**一个**人。60 s 内有多少人到达顶部？',
            en: 'An escalator moves at 0.5 m/s, the steps are 0.4 m deep. **One** person stands on each step. How many arrive at the top in 60 s?'
          },
          options: [{ de: '75', zh: '75', en: '75' }, { de: '30', zh: '30', en: '30' }, { de: '12', zh: '12', en: '12' }],
          answer: 0,
          explain: {
            de: '30 m in einer Minute, geteilt durch 0,4 m, sind 75 Stufen.',
            zh: '一分钟 30 m，除以 0.4 m，就是 75 级。',
            en: '30 m in one minute, divided by 0.4 m, is 75 steps.'
          }
        },
        {
          q: {
            de: 'Du stehst 40 s auf der Treppe. Nun gehst du auf ihr und bist dadurch doppelt so schnell. Wie lange dauert es?',
            zh: '站着乘扶梯要 40 s。现在你在上面走，速度变成两倍。需要多久？',
            en: 'Standing on the escalator takes 40 s. Now you walk on it and so are twice as fast. How long does it take?'
          },
          options: [{ de: '10 s', zh: '10 s', en: '10 s' }, { de: '30 s', zh: '30 s', en: '30 s' }, { de: '20 s', zh: '20 s', en: '20 s' }],
          answer: 2,
          explain: { de: 'Doppeltes Tempo, halbe Zeit.', zh: '速度加倍，时间减半。', en: 'Twice the speed, half the time.' }
        },
        {
          q: {
            de: 'Wann braucht dieselbe Rolltreppe am meisten elektrische Leistung?',
            zh: '同一部扶梯什么时候需要的电功率最大？',
            en: 'When does the same escalator need the most electrical power?'
          },
          options: [
            { de: 'abwärts und voll', zh: '向下，满载', en: 'downwards and full' },
            { de: 'aufwärts und voll', zh: '向上，满载', en: 'upwards and full' },
            { de: 'aufwärts und leer', zh: '向上，空载', en: 'upwards and empty' }
          ],
          answer: 1,
          explain: { de: 'Nur aufwärts müssen die Menschen gehoben werden.', zh: '只有向上时才需要把人抬高。', en: 'Only upwards do the people have to be lifted.' }
        }
      ]
    }
  ]
});
