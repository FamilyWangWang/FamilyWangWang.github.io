/* X-C01 · Hotspot / 热点 / Hotspot */
Lab.lesson({
  id: 'X-C01',
  requires: [{ src: 'sims/hotspot3d.js', module: true }],
  sim: () => Sims.hotspot3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'insel', zeit: 0, hide: true, reset: true, locked: ['zeit'] },
      text: {
        de: 'Die meisten Vulkane stehen dort, wo zwei Platten aneinandergrenzen. Hawaii ist anders: Es liegt mitten auf der Pazifischen Platte, Tausende Kilometer vom Plattenrand entfernt. Trotzdem fließt dort Lava.\n\nDer Grund ist ein **[[hotspot]]**. Hier steigt besonders heißes Gestein aus dem [[erdmantel]] auf und schmilzt dicht unter der Platte. Die Platte wandert darüber hinweg, der Hotspot bleibt fast an seinem Platz.',
        zh: '大多数火山位于两块板块的交界处。夏威夷不一样：它在太平洋板块的中间，离板块边界有几千公里，那里却仍有熔岩流出。\n\n原因是**[[hotspot]]**。特别热的岩石从[[erdmantel]]里升上来，在板块正下方熔化。板块从上面移过，热点几乎留在原地。',
        en: 'Most volcanoes stand where two plates meet. Hawaii is different: it lies in the middle of the Pacific Plate, thousands of kilometres from the plate boundary. Still, lava flows there.\n\nThe reason is a **[[hotspot]]**. Here especially hot rock rises from the [[erdmantel]] and melts just below the plate. The plate moves across it, while the hotspot almost stays in its place.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'insel', zeit: 0, hide: true, locked: ['zeit'] },
      text: {
        de: 'Die Platte wandert nach links, über dem Hotspot entstehen nacheinander neue Vulkane. Wo steht nach einigen Millionen Jahren der **älteste** Vulkan?',
        zh: '板块向左移动，热点上方不断有新火山诞生。几百万年后，**最老**的火山在哪里？',
        en: 'The plate moves to the left, and new volcanoes form one after another above the hotspot. Where does the **oldest** volcano stand after some million years?'
      },
      options: [
        { de: 'am weitesten links', zh: '在最左边', en: 'furthest to the left' },
        { de: 'genau über dem Hotspot', zh: '在热点正上方', en: 'exactly above the hotspot' },
        { de: 'in der Mitte der Kette', zh: '在岛链中间', en: 'in the middle of the chain' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'insel', zeit: 0, reset: true },
      text: {
        de: 'Lass die Zeit laufen, bis Vulkan 1 wieder **unter dem Meeresspiegel** liegt. Achte darauf, wie sich seine Höhe verändert.',
        zh: '让时间前进，直到火山 1 重新沉到**海面以下**。注意它的高度怎样变化。',
        en: 'Let time run until volcano 1 is **below sea level** again. Watch how its height changes.'
      },
      goal: s => s.seen.includes('weg'),
      done: {
        de: 'Im Modell wächst Vulkan 1 gut eine Million Jahre lang. Dann hat ihn die Platte vom Hotspot weggetragen, und der Nachschub fehlt. Nach rund 8 Millionen Jahren und mehr als 700 km Weg ist die Insel verschwunden. Über dem Hotspot steht längst ein neuer Vulkan.',
        zh: '在模型里，火山 1 长了一百多万年。之后板块把它带离热点，再没有新的岩浆补充。大约 800 万年后，移动了 700 多公里，这座岛就消失了。热点上方早就有了新的火山。',
        en: 'In the model volcano 1 grows for a little more than a million years. Then the plate has carried it away from the hotspot and the supply is cut off. After about 8 million years and more than 700 km the island has disappeared. A new volcano has long been standing above the hotspot.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'insel', zeit: 8.5 },
      text: {
        de: 'Warum versinkt eine Insel? Regen, Flüsse und Wellen tragen sie ab, das ist die [[erosion]]. Außerdem drückt ihr Gewicht die Platte nach unten, und die Platte selbst wird beim Abkühlen dichter und sinkt langsam ab.\n\nIm warmen Wasser wachsen um die sinkende Insel Korallen nach oben. Ist der Berg verschwunden, bleibt ein Ring übrig: ein **[[atoll]]**. Midway ist so ein Ring, fast 28 Millionen Jahre alt.',
        zh: '岛为什么会下沉？雨水、河流和海浪不断削低它，这就是[[erosion]]。它的重量还把板块往下压，而板块冷却后变得更密，也会慢慢下沉。\n\n在温暖的海水里，珊瑚围着下沉的岛向上生长。山消失后，留下一个圆环，叫**[[atoll]]**。中途岛就是这样的环，已有将近 2800 万年。',
        en: 'Why does an island sink? Rain, rivers and waves wear it down; this is [[erosion]]. In addition its weight pushes the plate down, and the plate itself becomes denser as it cools and slowly sinks.\n\nIn warm water corals grow upwards around the sinking island. When the mountain has gone, a ring remains: an **[[atoll]]**. Midway is such a ring, almost 28 million years old.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'tempo', v: 4, reset: true },
      text: {
        de: 'Forscher haben Alter und Entfernung der echten Inseln gemessen (blaue Punkte). Stelle das Tempo der Platte so ein, dass die rote Gerade zu den Messpunkten passt.',
        zh: '研究者测出了真实岛屿的年龄和距离（蓝点）。调节板块的速度，让红色直线与测量点吻合。',
        en: 'Researchers have measured the age and distance of the real islands (blue dots). Set the speed of the plate so that the red line fits the measured points.'
      },
      goal: s => s.seen.includes('passt'),
      done: {
        de: 'Etwa 9 cm pro Jahr, ungefähr so schnell wie Haare in acht Monaten wachsen. Die Inselkette ist wie ein Fahrtenschreiber: Sie zeichnet auf, wie schnell und wohin die Platte gewandert ist.',
        zh: '每年约 9 cm，大约相当于头发八个月的生长量。岛链就像一台行车记录仪，记下板块移动的速度和方向。',
        en: 'About 9 cm per year, roughly as much as hair grows in eight months. The island chain is like a trip recorder: it notes how fast and in which direction the plate has moved.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'knick', lauf: 80, hide: true, locked: ['lauf'] },
      text: {
        de: 'Die ganze Kette ist fast 6000 km lang, die meisten Vulkane liegen unter Wasser. Bei etwa 47 Millionen Jahren hat sie einen deutlichen **Knick**. Was sagt er aus?',
        zh: '整条岛链将近 6000 km 长，大部分火山在水下。在约 4700 万年的地方，它有一个明显的**转折**。这说明什么？',
        en: 'The whole chain is almost 6000 km long, and most of its volcanoes are under water. At about 47 million years it has a clear **bend**. What does it tell us?'
      },
      options: [
        { de: 'Ein Seebeben hat die Kette zerbrochen und verschoben.', zh: '一次海底地震把岛链震断并错开了。', en: 'A seaquake broke the chain and shifted it.' },
        { de: 'Meeresströmungen haben die Vulkane verschoben.', zh: '洋流把火山推歪了。', en: 'Ocean currents pushed the volcanoes aside.' },
        {
          de: 'Damals änderte sich die Richtung, in der sich Platte und Hotspot gegeneinander bewegen.',
          zh: '那时板块与热点之间的相对移动方向改变了。',
          en: 'At that time the direction in which plate and hotspot move relative to each other changed.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'knick', lauf: 0, reset: true },
      text: {
        de: 'Beginne vor 80 Millionen Jahren und lass die Kette bis **heute** wachsen. Beobachte den weißen Pfeil: Er zeigt, wohin die Platte wandert.',
        zh: '从 8000 万年前开始，让岛链一直长到**今天**。观察白色箭头，它表示板块移动的方向。',
        en: 'Start 80 million years ago and let the chain grow until **today**. Watch the white arrow: it shows where the plate is moving.'
      },
      goal: s => s.seen.includes('l:80'),
      done: {
        de: 'Zuerst wächst die Kette nach Norden, dann nach Westnordwesten. So entsteht der Knick. Im Modell steht der Hotspot ganz still. Messungen zeigen: In der frühen Zeit ist wohl auch er ein Stück gewandert. Beides zusammen erklärt den Knick am besten.',
        zh: '岛链先向北生长，然后转向西北偏西，转折就这样出现了。模型里的热点完全不动。测量表明，早期热点自己可能也移动过一段。两者合起来最能解释这个转折。',
        en: 'First the chain grows towards the north, then towards the west-north-west. This creates the bend. In the model the hotspot stands completely still. Measurements show that in the early period it probably moved a little as well. Both together explain the bend best.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf welcher Insel der Hawaii-Kette erwartest du heute tätige Vulkane?',
            zh: '你认为今天夏威夷岛链的哪座岛上有活火山？',
            en: 'On which island of the Hawaiian chain do you expect active volcanoes today?'
          },
          options: [
            { de: 'auf der ältesten Insel', zh: '最老的岛', en: 'on the oldest island' },
            { de: 'auf der jüngsten Insel, nahe am Hotspot', zh: '最年轻、靠近热点的岛', en: 'on the youngest island, close to the hotspot' },
            { de: 'auf allen Inseln gleich', zh: '所有岛都一样', en: 'on all islands equally' }
          ],
          answer: 1,
          explain: {
            de: 'Nur dort kommt noch Magma nach. Die älteren Inseln sind abgeschnitten.',
            zh: '只有那里还有岩浆补充，较老的岛已经被切断了。',
            en: 'Only there does magma still arrive. The older islands are cut off.'
          }
        },
        {
          q: {
            de: 'Eine Platte wandert 5 cm pro Jahr. Wie weit kommt eine Insel in 2 Millionen Jahren?',
            zh: '一块板块每年移动 5 cm。一座岛在 200 万年里移动多远？',
            en: 'A plate moves 5 cm per year. How far does an island get in 2 million years?'
          },
          options: [{ de: '10 km', zh: '10 km', en: '10 km' }, { de: '1000 km', zh: '1000 km', en: '1000 km' }, { de: '100 km', zh: '100 km', en: '100 km' }],
          answer: 2,
          explain: {
            de: '5 cm · 2 000 000 = 10 000 000 cm = 100 000 m = 100 km.',
            zh: '5 cm · 2 000 000 = 10 000 000 cm = 100 000 m = 100 km。',
            en: '5 cm · 2,000,000 = 10,000,000 cm = 100,000 m = 100 km.'
          }
        },
        {
          q: { de: 'Worin unterscheidet sich Hawaii von den Vulkanen Japans?', zh: '夏威夷和日本的火山有什么不同？', en: 'How does Hawaii differ from the volcanoes of Japan?' },
          options: [
            {
              de: 'Hawaii liegt mitten auf einer Platte, Japan an einem Plattenrand.',
              zh: '夏威夷在板块中间，日本在板块边缘。',
              en: 'Hawaii lies in the middle of a plate, Japan at a plate boundary.'
            },
            { de: 'In Japan gibt es keine Erdbeben.', zh: '日本没有地震。', en: 'There are no earthquakes in Japan.' },
            { de: 'Hawaii besteht aus Granit.', zh: '夏威夷由花岗岩构成。', en: 'Hawaii is made of granite.' }
          ],
          answer: 0,
          explain: {
            de: 'Unter Japan taucht eine Platte ab. Unter Hawaii steigt heißes Mantelgestein auf.',
            zh: '日本下面有板块俯冲；夏威夷下面是炽热的地幔岩石上升。',
            en: 'Below Japan a plate dives down. Below Hawaii hot mantle rock rises.'
          }
        }
      ]
    }
  ]
});
