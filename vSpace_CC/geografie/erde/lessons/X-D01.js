/* X-D01 · Der Takt der Eiszeiten: Milanković / 冰期的节拍：米兰科维奇 / The rhythm of the ice ages: Milanković */
Lab.lesson({
  id: 'X-D01',
  requires: [{ src: 'sims/takt3d.js', module: true }],
  sim: () => Sims.takt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kern', t: 430, reset: true, locked: ['t'] },
      text: {
        de: 'In der Antarktis hat man über 3 km tief ins Eis gebohrt. Jede Schicht ist gefallener Schnee, und in ihr steckt die Temperatur ihrer Zeit.\n\nSo kennen wir das Klima der letzten 800 000 Jahre. Wir schauen auf die letzten 430 000.',
        zh: '人们在南极冰层里钻了 3 km 多深。每一层都是当年落下的雪，里面藏着那个时代的温度。\n\n于是我们知道了过去 80 万年的气候。这里看最近的 43 万年。',
        en: 'In Antarctica people have drilled over 3 km deep into the ice. Every layer is fallen snow, and it holds the temperature of its time.\n\nThis is how we know the climate of the last 800,000 years. We look at the last 430,000.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kern', t: 430, reset: true },
      text: {
        de: 'Reise durch die Zeit. Finde den **Höhepunkt einer Eiszeit** und eine frühere **Warmzeit**.',
        zh: '穿越时间。找出一次**冰期最盛时**和一个更早的**间冰期**。',
        en: 'Travel through time. Find the **height of an ice age** and an earlier **warm period**.'
      },
      goal: s => s.seen.includes('k:eis') && s.seen.includes('k:warm'),
      done: {
        de: 'Etwa alle 100 000 Jahre kam eine Eiszeit: langsam hinein, schnell hinaus. Die Warmzeiten dazwischen waren kurz. Seit rund 11 000 Jahren leben wir in einer.',
        zh: '大约每 10 万年来一次冰期：慢慢进入，迅速结束。中间的间冰期很短。最近约 1.1 万年，我们就生活在一个间冰期里。',
        en: 'About every 100,000 years an ice age came: slowly in, quickly out. The warm periods in between were short. For about 11,000 years we have been living in one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bahn', e: 0.03, eps: 23.3, nah: false, hide: true, locked: ['e', 'eps', 'nah'] },
      text: {
        de: 'Im Norden fällt jeden Winter Schnee. Wann kann daraus über Jahrtausende ein Eisschild wachsen?',
        zh: '北方每个冬天都下雪。什么时候它能在几千年里长成冰盖？',
        en: 'In the north snow falls every winter. When can this grow into an ice sheet over thousands of years?'
      },
      options: [
        { de: 'wenn die Winter besonders kalt sind', zh: '冬天特别冷的时候', en: 'when the winters are especially cold' },
        { de: 'wenn die Sommer kühl bleiben', zh: '夏天一直凉爽的时候', en: 'when the summers stay cool' },
        { de: 'wenn es im Sommer viel regnet', zh: '夏天多雨的时候', en: 'when it rains a lot in summer' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bahn', e: 0, eps: 23.3, nah: false, reset: true },
      text: {
        de: 'Drei Größen ändern sich langsam: Form der Bahn, Neigung der Achse, Sonnennähe im Juni. Stelle sie so ein, dass der **Schnee liegen bleibt**.',
        zh: '有三个量在缓慢变化：轨道形状、地轴倾角、6 月离太阳的远近。调节它们，让**雪留下来**。',
        en: 'Three things change slowly: the shape of the orbit, the tilt of the axis, nearness to the Sun in June. Set them so that the **snow stays**.'
      },
      goal: s => s.seen.includes('q:kalt'),
      done: {
        de: 'Eine gestreckte Bahn, eine steile Achse und der Juni in Sonnenferne: Dann bekommt der Norden im Sommer am wenigsten Licht. Bleibt Schnee liegen, wirft er Sonnenlicht zurück, und es wird noch kälter.',
        zh: '轨道拉长、地轴较直、6 月远离太阳：这时北方夏天得到的阳光最少。雪留下来，又把阳光反射回去，于是更冷。',
        en: 'A stretched orbit, an upright axis and June far from the Sun: then the north gets least light in summer. If snow stays, it throws sunlight back, and it gets still colder.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bahn', e: 0, eps: 23.3, nah: false, hide: true, locked: ['e', 'eps', 'nah'] },
      text: {
        de: 'Angenommen, die Erdbahn wäre ein **genauer Kreis**. Welche Größe hätte dann keinen Einfluss auf den Sommer im Norden mehr?',
        zh: '假设地球轨道是**精确的圆**。哪个量就不再影响北方的夏天？',
        en: 'Suppose the orbit of the Earth were an **exact circle**. Which quantity would then no longer influence the summer in the north?'
      },
      options: [
        { de: 'ob die Erde im Juni nah oder fern ist', zh: '6 月离太阳近还是远', en: 'whether the Earth is near or far in June' },
        { de: 'die Neigung der Achse', zh: '地轴倾角', en: 'the tilt of the axis' },
        { de: 'beide nicht mehr', zh: '两者都不再影响', en: 'neither of them any more' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bahn', e: 0, eps: 23.3, nah: false, reset: true },
      text: {
        de: 'Prüfe es: Schalte die Sonnennähe bei **e = 0** um und dann bei **e = 0,05**.',
        zh: '验证一下：先在 **e = 0** 时切换远近，再在 **e = 0.05** 时切换。',
        en: 'Check it: switch the nearness at **e = 0** and then at **e = 0.05**.'
      },
      goal: s => ['e:0:0', 'e:0:1', 'e:0.05:0', 'e:0.05:1'].every(x => s.seen.includes(x)),
      done: {
        de: 'Beim Kreis ändert sich nichts. Bei der gestreckten Bahn macht es über 90 Watt je Quadratmeter aus. Die drei Größen wirken also nicht einzeln, sondern zusammen.',
        zh: '圆轨道时毫无变化。轨道拉长时，每平方米相差 90 多瓦。所以这三个量不是单独起作用，而是合在一起。',
        en: 'With the circle nothing changes. With the stretched orbit it makes over 90 watts per square metre. So the three quantities do not act singly but together.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bahn', e: 0.05, eps: 22.1, nah: false, reset: true },
      text: {
        de: 'Beende die Eiszeit: Sorge für einen **warmen Sommer** im Norden.',
        zh: '结束冰期：让北方有一个**温暖的夏天**。',
        en: 'End the ice age: make a **warm summer** in the north.'
      },
      goal: s => s.seen.includes('q:warm'),
      done: {
        de: 'Mehr Neigung und Sonnennähe im Juni: Das Eis schmilzt. Milutin Milanković berechnete diese Kurven ab 1912 von Hand. Bestätigt wurden sie erst 1976 durch Schlamm vom Meeresgrund.',
        zh: '倾角更大，6 月离太阳近：冰就融化。米卢廷·米兰科维奇从 1912 年起用手算出了这些曲线，直到 1976 年才由海底泥芯证实。',
        en: 'More tilt and nearness to the Sun in June: the ice melts. Milutin Milanković calculated these curves by hand from 1912 on. They were confirmed only in 1976 by mud from the sea floor.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Erde ist heute Anfang Januar der Sonne am nächsten. Warum ist es bei uns trotzdem Winter?',
            zh: '如今地球在一月初离太阳最近。为什么我们这里却是冬天？',
            en: 'Today the Earth is nearest to the Sun at the beginning of January. Why is it winter here all the same?'
          },
          options: [
            { de: 'Weil die Sonne im Winter schwächer brennt.', zh: '因为冬天太阳燃烧得较弱。', en: 'Because the Sun burns more weakly in winter.' },
            { de: 'Weil die Bahn ein genauer Kreis ist.', zh: '因为轨道是精确的圆。', en: 'Because the orbit is an exact circle.' },
            {
              de: 'Weil die Nordhalbkugel dann von der Sonne weg geneigt ist.',
              zh: '因为那时北半球背着太阳倾斜。',
              en: 'Because the northern hemisphere is then tilted away from the Sun.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Der Abstand schwankt heute nur um 3 %. Die Neigung wirkt viel stärker.',
            zh: '如今距离只变化约 3 %，倾角的影响大得多。',
            en: 'Today the distance varies by only 3 %. The tilt has a much stronger effect.'
          }
        },
        {
          q: {
            de: 'Warum kommt es auf den Sommer im Norden an und nicht auf den im Süden?',
            zh: '为什么关键是北方的夏天，而不是南方的？',
            en: 'Why does the summer in the north matter and not that in the south?'
          },
          options: [
            { de: 'Bei 65° Nord liegt viel Land, auf dem Eis wachsen kann.', zh: '北纬 65° 有大片陆地，冰可以在上面生长。', en: 'At 65° north there is much land on which ice can grow.' },
            { de: 'Im Süden gibt es keinen Sommer.', zh: '南方没有夏天。', en: 'There is no summer in the south.' },
            { de: 'Der Süden ist weiter von der Sonne entfernt.', zh: '南方离太阳更远。', en: 'The south is further from the Sun.' }
          ],
          answer: 0,
          explain: { de: 'Bei 65° Süd ist fast nur Meer.', zh: '南纬 65° 几乎全是海洋。', en: 'At 65° south there is almost only sea.' }
        },
        {
          q: {
            de: 'Die Erwärmung seit 1900 beträgt gut 1 °C. Können die Bahnänderungen sie erklären?',
            zh: '1900 年以来升温 1 °C 多。轨道变化能解释吗？',
            en: 'The warming since 1900 is a good 1 °C. Can the changes of the orbit explain it?'
          },
          options: [
            { de: 'Ja, die Erde rückt gerade näher an die Sonne.', zh: '能，地球正在靠近太阳。', en: 'Yes, the Earth is moving closer to the Sun.' },
            {
              de: 'Nein, sie wirken über Jahrtausende und würden eher langsam abkühlen.',
              zh: '不能，它们以千年计起作用，而且现在应是缓慢变冷。',
              en: 'No, they act over thousands of years and would rather cool slowly.'
            },
            { de: 'Ja, die Achse kippt gerade um.', zh: '能，地轴正在翻倒。', en: 'Yes, the axis is just tipping over.' }
          ],
          answer: 1,
          explain: { de: 'Ursache ist das zusätzliche Treibhausgas der Menschen.', zh: '原因是人类排放的额外温室气体。', en: 'The cause is the additional greenhouse gas from humans.' }
        }
      ]
    }
  ]
});
