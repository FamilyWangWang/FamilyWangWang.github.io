/* X-B04 · Einschlagkrater / 陨石坑 / Impact craters */
Lab.lesson({
  id: 'X-B04',
  requires: [{ src: 'sims/krater3d.js', module: true }],
  sim: () => Sims.krater3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'einschlag', winkel: 60, phase: 0, hide: true, reset: true, locked: ['phase', 'winkel'] },
      text: {
        de: 'Die Stadt Nördlingen in Bayern liegt in einer runden, flachen Mulde, etwa 24 km breit: dem **Nördlinger Ries**. Lange hielt man es für einen alten Vulkan. Erst 1960 bewiesen Forscher, was wirklich geschah.\n\nVor rund 15 Millionen Jahren schlug hier ein [[asteroid]] ein. Er war etwa einen Kilometer groß und rund 20 km pro Sekunde schnell. Ein Flugzeug braucht für 20 km mehr als eine Minute.',
        zh: '德国巴伐利亚的城市诺德林根，坐落在一个又圆又平的盆地里，宽约 24 km，叫**诺德林格里斯**。人们长期以为它是一座古老的火山。直到 1960 年，研究者才证明真正发生过什么。\n\n大约 1500 万年前，一颗[[asteroid]]撞在这里。它约有一公里大，速度约为每秒 20 km。飞机飞 20 km 要一分多钟。',
        en: 'The town of Nördlingen in Bavaria lies in a round, flat basin about 24 km wide: the **Nördlinger Ries**. For a long time people thought it was an old volcano. Only in 1960 did researchers prove what really happened.\n\nAbout 15 million years ago an [[asteroid]] hit the ground here. It was about one kilometre in size and travelled at about 20 km per second. A plane needs more than a minute for 20 km.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'einschlag', winkel: 30, phase: 0, hide: true, locked: ['phase', 'winkel'] },
      text: {
        de: 'Jetzt kommt der Asteroid schräg an, nur 30° über dem Boden. Welche Form hat der Krater von oben gesehen?',
        zh: '现在小行星斜着飞来，和地面只成 30°。从上面看，陨石坑是什么形状？',
        en: 'Now the asteroid comes in at a slant, only 30° above the ground. What shape does the crater have when seen from above?'
      },
      options: [
        { de: 'eine lange Rinne', zh: '一条长沟', en: 'a long groove' },
        { de: 'ein deutliches Oval', zh: '明显的椭圆', en: 'a clear oval' },
        { de: 'fast ein Kreis', zh: '几乎是圆形', en: 'almost a circle' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'einschlag', winkel: 60, phase: 0, reset: true },
      text: {
        de: 'Lass den Asteroiden unter **allen drei Winkeln** einschlagen. Schiebe die Zeit jeweils bis zum Ende.',
        zh: '让小行星以**三种角度**分别撞击，每次都把时间推到最后。',
        en: 'Let the asteroid hit at **all three angles**. Move the time to the end each time.'
      },
      goal: s => ['e:90', 'e:60', 'e:30'].every(x => s.seen.includes(x)),
      done: {
        de: 'Alle drei Krater sind rund. Der Asteroid gräbt sich nämlich nicht wie ein Spaten ein. Er wird in Sekundenbruchteilen gestoppt und verdampft. Das wirkt wie eine Explosion, und die drückt in alle Richtungen gleich stark. Erst bei sehr flachen Einschlägen unter etwa 15° wird der Krater länglich.',
        zh: '三个坑都是圆的。因为小行星不是像铁锹那样挖进去，而是在不到一秒内被挡住并汽化。这就像一次爆炸，向各个方向的推力都一样。只有角度非常小（约 15° 以下）时，坑才会变成长形。',
        en: 'All three craters are round. The asteroid does not dig in like a spade. It is stopped within a fraction of a second and vaporises. This works like an explosion, which pushes equally hard in all directions. Only at very flat angles below about 15° does the crater become elongated.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'einschlag', winkel: 60, phase: 2, locked: ['winkel'] },
      text: {
        de: 'Eine **Druckwelle** rast durch den Boden und schleudert Gestein in einem Trichter nach oben. Am Rand häuft es sich zu einem Wall auf. Bei großen Kratern ist das Loch zu steil und rutscht nach Minuten zusammen: Der Krater wird flacher und breiter.\n\nAm Ende blieb im Ries ein See. Er füllte sich in rund zwei Millionen Jahren mit Schlamm. Darum ist der Boden dort heute so eben und fruchtbar.',
        zh: '**冲击波**穿过地面，把岩石像漏斗一样向上抛出。石块堆在边上，形成一圈高墙。大的坑太陡，几分钟后就会滑塌，变得更浅、更宽。\n\n最后，里斯盆地里留下一个湖。大约两百万年里，它慢慢被泥填满。所以今天那里的地面又平又肥沃。',
        en: 'A **shock wave** races through the ground and throws rock upwards in a funnel. At the edge it piles up into a wall. In large craters the hole is too steep and slumps within minutes: the crater becomes flatter and wider.\n\nIn the end a lake remained in the Ries. In about two million years it filled up with mud. That is why the ground there is so flat and fertile today.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'groesse', d: 1000, hide: true, locked: ['d'] },
      text: {
        de: 'Ein Asteroid mit 1 km Durchmesser schlägt mit 20 km pro Sekunde ein. Wie breit wird der Krater ungefähr?',
        zh: '一颗直径 1 km 的小行星以每秒 20 km 的速度撞击。陨石坑大约有多宽？',
        en: 'An asteroid 1 km in diameter hits the ground at 20 km per second. Roughly how wide will the crater be?'
      },
      options: [
        { de: '1 km, genau so groß wie der Asteroid', zh: '1 km，和小行星一样大', en: '1 km, exactly as big as the asteroid' },
        { de: 'etwa 20 km', zh: '约 20 km', en: 'about 20 km' },
        { de: 'etwa 1000 km', zh: '约 1000 km', en: 'about 1000 km' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'groesse', d: 300, reset: true },
      text: {
        de: 'Das Nördlinger Ries ist etwa 24 km breit. Finde den Asteroiden, der so einen Krater schlägt.',
        zh: '诺德林格里斯陨石坑约 24 km 宽。找出能撞出这么大坑的小行星。',
        en: 'The Nördlinger Ries is about 24 km wide. Find the asteroid that makes such a crater.'
      },
      goal: s => s.seen.includes('g:1200'),
      done: {
        de: 'Etwa 1200 m! Der Krater ist rund 20-mal so breit wie der Asteroid. Die Energie steckt im Tempo: Bei 20 km pro Sekunde trägt jedes Kilogramm so viel Energie wie fast 50 kg Sprengstoff.',
        zh: '约 1200 m！陨石坑大约是小行星的 20 倍宽。能量藏在速度里：每秒 20 km 时，每千克所带的能量相当于将近 50 kg 炸药。',
        en: 'About 1200 m! The crater is roughly 20 times as wide as the asteroid. The energy lies in the speed: at 20 km per second every kilogram carries as much energy as almost 50 kg of explosive.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'alter', alter: 0, hide: true, locked: ['alter'] },
      text: {
        de: 'Auf dem Mond siehst du mit dem Fernglas unzählige große Krater. Auf der Erde kennt man nur etwa 200. Dabei wurde auch die Erde oft von großen Asteroiden getroffen. Warum sieht man hier so wenige?',
        zh: '用双筒望远镜就能看到月球上数不清的大陨石坑，地球上却只知道约 200 个。其实地球也常被大的小行星撞击。为什么这里看到的这么少？',
        en: 'With binoculars you can see countless large craters on the Moon. On Earth only about 200 are known. Yet the Earth, too, was often hit by large asteroids. Why do we see so few here?'
      },
      options: [
        {
          de: 'Die Krater werden abgetragen, zugeschüttet oder verschwinden mit den Platten.',
          zh: '它们被侵蚀、被掩埋，或随板块消失了。',
          en: 'The craters are worn down, buried or disappear with the plates.'
        },
        { de: 'Die Luft bremst auch die größten Asteroiden völlig ab.', zh: '空气连最大的小行星也能完全挡住。', en: 'The air stops even the largest asteroids completely.' },
        { de: 'Auf der Erde schließen sich Krater nach einem Tag wieder.', zh: '地球上的坑一天后就会自己合上。', en: 'On Earth craters close again after a day.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'alter', alter: 0, reset: true },
      text: {
        de: 'Zwei gleich große Krater, einer auf der Erde und einer auf dem Mond. Lass **100 Millionen Jahre** vergehen.',
        zh: '两个一样大的陨石坑，一个在地球，一个在月球。让时间过去 **1 亿年**。',
        en: 'Two craters of the same size, one on Earth and one on the Moon. Let **100 million years** pass.'
      },
      goal: s => s.seen.includes('a:100'),
      done: {
        de: 'Auf der Erde tragen Regen und Flüsse den Rand ab, Schlamm füllt die Mulde, Wald wächst darüber. Der Mond hat keine Luft, keinen Regen und keine wandernden Platten. Dort bleiben Krater Milliarden Jahre erhalten.',
        zh: '在地球上，雨水和河流削低坑缘，泥土填满坑底，上面长出森林。月球没有空气、没有雨，也没有移动的板块，陨石坑可以保存几十亿年。',
        en: 'On Earth rain and rivers wear the rim down, mud fills the bowl and forest grows over it. The Moon has no air, no rain and no moving plates. There craters last for billions of years.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist auch ein schräger Einschlag meist rund?', zh: '为什么斜着撞击，坑通常也是圆的？', en: 'Why is even a slanted impact mostly round?' },
          options: [
            { de: 'weil alle Asteroiden Kugeln sind', zh: '因为所有小行星都是球形', en: 'because all asteroids are spheres' },
            { de: 'weil die Erde sich unter dem Asteroiden dreht', zh: '因为地球在小行星下面转动', en: 'because the Earth turns below the asteroid' },
            {
              de: 'weil die Energie wie bei einer Explosion nach allen Seiten wirkt',
              zh: '因为能量像爆炸一样向四面八方释放',
              en: 'because the energy acts in all directions, as in an explosion'
            }
          ],
          answer: 2,
          explain: {
            de: 'Asteroiden sind oft sogar unregelmäßig geformt. Die Form spielt beim Einschlag fast keine Rolle.',
            zh: '小行星的形状其实常常不规则，但对撞击坑几乎没有影响。',
            en: 'Asteroids often even have irregular shapes. The shape hardly matters in an impact.'
          }
        },
        {
          q: {
            de: 'Ein Krater ist 4 km breit. Wie groß war der Asteroid nach der Faustregel?',
            zh: '一个陨石坑宽 4 km。按经验规则，小行星有多大？',
            en: 'A crater is 4 km wide. How big was the asteroid according to the rule of thumb?'
          },
          options: [
            { de: 'etwa 200 m', zh: '约 200 m', en: 'about 200 m' },
            { de: 'etwa 4 km', zh: '约 4 km', en: 'about 4 km' },
            { de: 'etwa 80 km', zh: '约 80 km', en: 'about 80 km' }
          ],
          answer: 0,
          explain: { de: '4000 m : 20 = 200 m.', zh: '4000 m : 20 = 200 m。', en: '4000 m : 20 = 200 m.' }
        },
        {
          q: {
            de: 'Woran erkannten Forscher, dass das Ries kein Vulkan ist?',
            zh: '研究者根据什么确认里斯盆地不是火山？',
            en: 'How did researchers recognise that the Ries is not a volcano?'
          },
          options: [
            { de: 'Es liegt zu weit vom Meer entfernt.', zh: '它离海太远。', en: 'It is too far from the sea.' },
            {
              de: 'Sie fanden Minerale, die nur unter dem enormen Druck eines Einschlags entstehen.',
              zh: '他们找到了只有在撞击的巨大压力下才会形成的矿物。',
              en: 'They found minerals that form only under the enormous pressure of an impact.'
            },
            { de: 'Es ist rund, und Vulkankrater sind nie rund.', zh: '它是圆的，而火山口从来不是圆的。', en: 'It is round, and volcanic craters are never round.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Quarz im Gestein war zu Coesit gepresst. An der Erdoberfläche schafft das nur ein Einschlag.',
            zh: '岩石中的石英被压成了柯石英。在地球表面，只有撞击才能做到。',
            en: 'The quartz in the rock had been pressed into coesite. At the Earth’s surface only an impact can do that.'
          }
        }
      ]
    }
  ]
});
