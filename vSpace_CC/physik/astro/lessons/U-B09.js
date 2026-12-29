/* U-B09 · Sonnenflecken: Die Sonne dreht sich / 太阳黑子：太阳在自转 / Sunspots: the Sun turns */
Lab.lesson({
  id: 'U-B09',
  requires: [{ src: 'sims/flecken3d.js', module: true }],
  sim: () => Sims.flecken3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fleck', nur: false, reset: true, locked: ['nur'] },
      text: {
        de: 'Auf der Sonne gibt es dunkle Flecken. Der Forscher Galileo Galilei hat sie schon um 1612 Tag für Tag gezeichnet.\n\n**Achtung:** Schau niemals ohne geprüften Sonnenfilter in die Sonne, erst recht nicht mit Fernglas oder Fernrohr. Du könntest sofort blind werden. Hier im Modell ist es ungefährlich.',
        zh: '太阳上有黑色的斑点。伽利略早在 1612 年前后就一天天地画下它们。\n\n**注意：**没有合格的太阳滤镜，绝不要看太阳，更不能用双筒镜或望远镜。你可能立刻失明。在这个模型里则没有危险。',
        en: 'There are dark spots on the Sun. The scientist Galileo Galilei drew them day by day as early as about 1612.\n\n**Warning:** Never look at the Sun without a tested solar filter, and certainly not with binoculars or a telescope. You could go blind at once. Here in the model it is safe.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fleck', nur: false, hide: true, locked: ['nur'] },
      text: {
        de: 'Ein Fleck ist rund 3700 °C heiß, die Oberfläche ringsum 5500 °C. Man deckt nun die ganze übrige Sonne ab. Wie sieht der Fleck aus?',
        zh: '黑子温度约 3700 °C，周围表面 5500 °C。现在把太阳的其余部分全遮住。黑子看起来怎样？',
        en: 'A spot is about 3700 °C hot, the surface around it 5500 °C. Now the whole rest of the Sun is covered. What does the spot look like?'
      },
      options: [{ de: 'schwarz', zh: '黑色', en: 'black' }, { de: 'hell leuchtend', zh: '明亮发光', en: 'shining brightly' }, { de: 'unsichtbar', zh: '看不见', en: 'invisible' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'fleck', nur: false, reset: true },
      text: { de: '**Decke** die übrige Sonne **ab**.', zh: '**遮住**太阳的其余部分。', en: '**Cover** the rest of the Sun.' },
      goal: s => s.seen.includes('n:1'),
      done: {
        de: 'Der Fleck ist heißer als der Glühdraht einer Lampe und leuchtet orange. Dunkel wirkt er nur **im Vergleich** zur noch helleren Umgebung. Starke Magnetfelder bremsen dort den Nachschub an Wärme.',
        zh: '黑子比灯丝还热，发出橙色的光。它显得黑，只是因为**对比**更亮的周围。那里强大的磁场阻碍了热量补充。',
        en: 'The spot is hotter than the filament of a bulb and shines orange. It looks dark only **compared** with the even brighter surroundings. Strong magnetic fields slow down the supply of heat there.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'drehen', tag: 0, reset: true, locked: ['tag'] },
      text: {
        de: 'Galilei sah: Die Flecken **wandern**. Also dreht sich die Sonne.\n\nHier markieren wir drei Stellen, die genau untereinander liegen: **rot** am Äquator, **blau** auf 30° Breite, **grün** auf 60° Breite.',
        zh: '伽利略发现：黑子会**移动**。所以太阳在自转。\n\n这里我们标出上下对齐的三个点：**红**点在赤道，**蓝**点在纬度 30°，**绿**点在纬度 60°。',
        en: 'Galilei saw: the spots **wander**. So the Sun turns.\n\nHere we mark three places that lie exactly one above the other: **red** at the equator, **blue** at latitude 30°, **green** at latitude 60°.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drehen', tag: 0, hide: true, locked: ['tag'] },
      text: {
        de: 'Liegen die drei Punkte nach **25 Tagen** wieder genau untereinander?',
        zh: '**25 天**后，三个点还会上下对齐吗？',
        en: 'After **25 days**, are the three points again exactly one above the other?'
      },
      options: [
        { de: 'Ja, wie auf der Erde.', zh: '会，像地球上一样。', en: 'Yes, as on the Earth.' },
        { de: 'Nein, der Punkt am Äquator ist voraus.', zh: '不会，赤道上的点跑在前面。', en: 'No, the point at the equator is ahead.' },
        { de: 'Nein, der Punkt auf 60° ist voraus.', zh: '不会，60° 的点跑在前面。', en: 'No, the point at 60° is ahead.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'drehen', tag: 0, reset: true },
      text: { de: 'Lass **25 Tage** vergehen.', zh: '让时间过去 **25 天**。', en: 'Let **25 days** pass.' },
      goal: s => s.seen.includes('t:25'),
      done: {
        de: 'Der Äquator hat die Runde schon geschafft, 60° Breite braucht 30 Tage. Das geht nur, weil die Sonne **kein fester Körper** ist, sondern eine Kugel aus heißem Gas.',
        zh: '赤道已经转完一圈，纬度 60° 要 30 天。这之所以可能，是因为太阳**不是固体**，而是一个炽热的气体球。',
        en: 'The equator has already finished its round, latitude 60° needs 30 days. That is only possible because the Sun is **not a solid body** but a ball of hot gas.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zyklus', jahr: 2000, reset: true },
      text: {
        de: 'Die Zahl der Flecken schwankt. Suche zwischen **2006 und 2022** ein Jahr mit wenigen und ein Jahr mit vielen Flecken: **2008** und **2014**.',
        zh: '黑子的数目会变化。在 **2006 到 2022** 年间，看一个少的年份和一个多的年份：**2008** 和 **2014**。',
        en: 'The number of spots varies. Between **2006 and 2022**, look at a year with few and a year with many spots: **2008** and **2014**.'
      },
      goal: s => s.seen.includes('j:2008') && s.seen.includes('j:2014'),
      done: {
        de: '4 gegen 113! Schau dir auch die anderen Jahre an: Etwa alle **11 Jahre** gibt es besonders viele Flecken. Dann sind auch Polarlichter häufiger.',
        zh: '4 对 113！再看看其他年份：大约每 **11 年**黑子特别多。那时极光也更常见。',
        en: '4 against 113! Have a look at the other years too: about every **11 years** there are especially many spots. Then northern lights are more frequent as well.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum sehen Sonnenflecken dunkel aus?', zh: '太阳黑子为什么看起来是黑的？', en: 'Why do sunspots look dark?' },
          options: [
            { de: 'Weil sie kühler sind als ihre Umgebung.', zh: '因为比周围温度低。', en: 'Because they are cooler than their surroundings.' },
            { de: 'Weil sie kalt sind wie Eis.', zh: '因为像冰一样冷。', en: 'Because they are as cold as ice.' },
            { de: 'Weil dort Planeten vor der Sonne stehen.', zh: '因为行星挡在太阳前面。', en: 'Because planets stand in front of the Sun there.' }
          ],
          answer: 0,
          explain: { de: 'Kühler heißt hier noch immer fast 4000 °C.', zh: '这里的“低”仍然将近 4000 °C。', en: 'Cooler here still means almost 4000 °C.' }
        },
        {
          q: { de: 'Woran erkennt man, dass die Sonne kein fester Körper ist?', zh: '怎么看出太阳不是固体？', en: 'How can you tell that the Sun is not a solid body?' },
          options: [
            { de: 'Sie ist rund.', zh: '它是圆的。', en: 'It is round.' },
            { de: 'Sie dreht sich überhaupt.', zh: '它会自转。', en: 'It turns at all.' },
            { de: 'Sie dreht sich am Äquator schneller als weiter oben.', zh: '赤道转得比高纬度快。', en: 'It turns faster at the equator than further up.' }
          ],
          answer: 2,
          explain: { de: 'Bei einem festen Körper dauert ein Umlauf überall gleich lang.', zh: '固体各处转一圈的时间都相同。', en: 'In a solid body one turn takes the same time everywhere.' }
        },
        {
          q: {
            de: '2014 war ein Jahr mit vielen Flecken. Wann war ungefähr das nächste zu erwarten?',
            zh: '2014 年黑子很多。下一次大约在什么时候？',
            en: '2014 was a year with many spots. About when was the next one to be expected?'
          },
          options: [{ de: '2016', zh: '2016 年', en: '2016' }, { de: '2025', zh: '2025 年', en: '2025' }, { de: '2040', zh: '2040 年', en: '2040' }],
          answer: 1,
          explain: { de: '2014 + 11 = 2025', zh: '2014 + 11 = 2025', en: '2014 + 11 = 2025' }
        }
      ]
    }
  ]
});
