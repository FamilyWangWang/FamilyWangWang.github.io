/* TG-C05 · Der Mikrowellenherd: heiße Flecken im Abstand einer halben Welle / 微波炉：相隔半个波长的热点 / The microwave oven: hot spots half a wave apart */
Lab.lesson({
  id: 'TG-C05',
  requires: [{ src: 'sims/mikro3d.js', module: true }],
  sim: () => Sims.mikro3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fleck', a: 40, dr: false, locked: ['a', 'dr'] },
      text: {
        de: 'Ein Mikrowellenherd füllt seinen Garraum mit elektromagnetischen Wellen. Sie schwingen **2,45 Milliarden Mal** in der Sekunde (2,45 GHz). Die Wände aus Metall werfen sie zurück.\n\nHin- und rücklaufende Wellen überlagern sich zu einer **stehenden Welle**: An manchen Stellen schwingt sie kräftig, an anderen gar nicht. Auf dem Teller liegt eine Tafel Schokolade. Helle Stellen schmelzen zuerst. Das Muster ist vereinfacht, in echten Geräten ist es unregelmäßiger.',
        zh: '微波炉在炉腔里充满电磁波，每秒振动 **24.5 亿次**（2.45 GHz）。金属内壁把波反射回来。\n\n来回的波叠加成**驻波**：有些地方振动强烈，有些地方完全不振动。盘子上放着巧克力。亮的地方先融化。图案是简化的，真实的微波炉里更不规则。',
        en: 'A microwave oven fills its cooking space with electromagnetic waves. They oscillate **2.45 billion times** a second (2.45 GHz). The metal walls throw them back.\n\nWaves running to and fro superpose to form a **standing wave**: in some places it oscillates strongly, in others not at all. On the plate lies chocolate. Bright places melt first. The pattern is simplified, in real ovens it is less regular.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fleck', dr: true, hide: true, locked: ['a', 'dr'] },
      text: {
        de: 'Bisher stand der Teller still. Was ändert sich, wenn er sich **dreht**?',
        zh: '刚才盘子是不动的。如果盘子**转动**，会有什么变化？',
        en: 'So far the plate stood still. What changes when it **turns**?'
      },
      options: [
        { de: 'Die heißen Stellen des Wellenmusters drehen sich mit.', zh: '波的热点跟着一起转。', en: 'The hot places of the wave pattern turn with it.' },
        { de: 'Die Wellen werden stärker.', zh: '波变得更强。', en: 'The waves become stronger.' },
        { de: 'Das Muster bleibt stehen, und das Essen wandert hindurch.', zh: '图案不动，食物从中穿过。', en: 'The pattern stays put, and the food moves through it.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'fleck', a: 40, dr: false, reset: true },
      text: {
        de: 'Schalte den **Drehteller** ein und wieder aus. Miss dann mit dem **Messschieber** den Abstand von Fleck zu Fleck, von Mitte zu Mitte.',
        zh: '打开**转盘**，再关掉。然后用**卡尺**测量相邻两个热点中心之间的距离。',
        en: 'Switch the **turntable** on and off again. Then use the **calliper** to measure the distance from spot to spot, from centre to centre.'
      },
      goal: s => s.seen.includes('dr') && s.seen.includes('a:61'),
      done: {
        de: '61 mm. Zwischen zwei heißen Stellen liegt immer eine **halbe** Wellenlänge, die ganze ist also 122 mm.\n\nDamit kannst du die Lichtgeschwindigkeit ausrechnen: 0,122 m · 2 450 000 000 je Sekunde ≈ 299 Millionen m/s. Der Drehteller führt jede Stelle abwechselnd durch heiße und kalte Zonen. Nur die Mitte bleibt, wo sie ist.',
        zh: '61 mm。两个热点之间总是**半个**波长，所以整个波长是 122 mm。\n\n由此可以算出光速：0.122 m × 每秒 2 450 000 000 次 ≈ 2.99 亿 m/s。转盘让每个位置轮流经过热区和冷区。只有中心点留在原处。',
        en: '61 mm. Between two hot places there is always **half** a wavelength, so the whole one is 122 mm.\n\nWith this you can calculate the speed of light: 0.122 m · 2,450,000,000 per second ≈ 299 million m/s. The turntable leads every spot through hot and cold zones in turn. Only the centre stays where it is.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tassen', n: 2, hide: true, locked: ['n'] },
      text: {
        de: 'Eine Tasse mit 200 g Wasser braucht von 20 °C auf 80 °C **72 Sekunden**. Das Wasser nimmt dabei stets insgesamt 700 W auf. Nun stehen **zwei** solche Tassen im Gerät. Wie lange dauert es, bis beide 80 °C haben?',
        zh: '一杯 200 g 的水从 20 °C 加热到 80 °C 需要 **72 秒**。水总共吸收的功率始终是 700 W。现在放进**两杯**这样的水。两杯都到 80 °C 要多久？',
        en: 'A cup with 200 g of water needs **72 seconds** from 20 °C to 80 °C. The water always takes up 700 W in total. Now there are **two** such cups in the oven. How long does it take until both are at 80 °C?'
      },
      options: [{ de: '144 s', zh: '144 秒', en: '144 s' }, { de: '72 s', zh: '72 秒', en: '72 s' }, { de: '36 s', zh: '36 秒', en: '36 s' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tassen', n: 1, reset: true },
      text: { de: 'Miss **zwei** und **vier** Tassen.', zh: '测**两杯**和**四杯**。', en: 'Measure **two** and **four** cups.' },
      goal: s => s.seen.includes('n:2') && s.seen.includes('n:4'),
      done: {
        de: '144 s und 288 s. Die Leistung des Geräts verteilt sich auf alles, was darin steht. Eine Tasse braucht 4,2 J/(g · K) · 200 g · 60 K = 50 400 J, und 50 400 J : 700 W = 72 s.\n\nIm Backofen ist das anders: Dort hält ein Regler die Temperatur, und ein zweites Blech verlängert die Zeit nur wenig. Für eine einzelne Tasse ist die Mikrowelle gut, für einen großen Topf nicht.',
        zh: '144 秒和 288 秒。微波炉的功率分给了里面所有的东西。一杯水需要 4.2 J/(g·K) × 200 g × 60 K = 50 400 J，50 400 J ÷ 700 W = 72 秒。\n\n烤箱不一样：那里由温控器保持温度，多放一盘只会稍微延长时间。加热一杯水用微波炉很合适，一大锅就不合适了。',
        en: '144 s and 288 s. The power of the oven is shared among everything inside. One cup needs 4.2 J/(g · K) · 200 g · 60 K = 50,400 J, and 50,400 J : 700 W = 72 s.\n\nIn a baking oven it is different: there a controller keeps the temperature, and a second tray lengthens the time only a little. For a single cup the microwave is good, for a large pot it is not.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gitter', g: 'mikro', hide: true, locked: ['g'] },
      text: {
        de: 'In der Tür steckt ein Lochblech mit Löchern von 1,5 mm. Du siehst hindurch, also kommt **Licht** heraus. Was ist mit den **Mikrowellen**?',
        zh: '炉门里有一层金属网，孔径 1.5 mm。你能看到里面，说明**光**能出来。**微波**呢？',
        en: 'In the door there is a perforated metal sheet with holes of 1.5 mm. You can see through it, so **light** comes out. What about the **microwaves**?'
      },
      options: [
        { de: 'Sie kommen genauso gut heraus wie das Licht.', zh: '和光一样容易出来。', en: 'They come out just as well as the light.' },
        { de: 'Sie kommen praktisch nicht heraus.', zh: '几乎出不来。', en: 'They practically do not come out.' },
        { de: 'Sie kommen sogar besser heraus, weil sie länger sind.', zh: '因为波长更长，反而更容易出来。', en: 'They come out even better because they are longer.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'gitter', g: 'mikro', reset: true },
      text: { de: 'Vergleiche die **Mikrowelle** mit dem **sichtbaren Licht**.', zh: '比较**微波**和**可见光**。', en: 'Compare the **microwave** with **visible light**.' },
      goal: s => s.seen.includes('g:mikro') && s.seen.includes('g:licht'),
      done: {
        de: 'Die Mikrowelle ist mit 122 mm rund 80-mal so lang wie das Loch breit ist. Für sie wirkt das Blech fast wie eine geschlossene Metallwand, sie wird zurückgeworfen.\n\nGrünes Licht hat 0,0005 mm Wellenlänge. Das Loch ist 3000-mal so groß, und das Licht geht einfach hindurch. Ob ein Gitter dicht ist, hängt also vom Vergleich zwischen **Lochgröße und Wellenlänge** ab.',
        zh: '微波波长 122 mm，约是孔径的 80 倍。对它来说，这层网几乎就是一整块金属板，波被反射回去。\n\n绿光的波长是 0.0005 mm，孔是它的 3000 倍，光直接穿过。所以网能不能挡住波，要看**孔的大小与波长**的比较。',
        en: 'At 122 mm the microwave is about 80 times as long as the hole is wide. For it the sheet works almost like a closed metal wall, and it is thrown back.\n\nGreen light has a wavelength of 0.0005 mm. The hole is 3000 times as large, and the light simply passes through. So whether a mesh is tight depends on the comparison between **hole size and wavelength**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fleck', a: 61, dr: false },
      text: {
        de: '**Versuch mit Erwachsenen:** Nimm den Drehteller samt Antrieb heraus und stelle einen flachen, mikrowellenfesten Teller mit Schokolade umgekehrt auf eine Schale, sodass nichts dreht. Erwärme etwa 20 Sekunden, bis die ersten Flecken schmelzen. Miss den Abstand der Flecken und verdopple ihn. Auf dem Typenschild steht die Frequenz.\n\nMetall, Alufolie und leere Geräte sind tabu. Wasser kann über 100 °C heiß werden, ohne zu sprudeln, und dann plötzlich überkochen: Stelle einen Holzstab mit hinein.',
        zh: '**和大人一起做的实验：** 取下转盘和转动支架，在炉里放一个倒扣的碗，上面放一个平的、可用于微波炉的盘子，盘里放巧克力，使它不转动。加热约 20 秒，直到出现第一批融化的斑点。测量斑点间距，再乘以 2。铭牌上写着频率。\n\n不能放金属、铝箔，也不能空转。水有可能超过 100 °C 却不冒泡，然后突然喷溅：可以在里面放一根木棒。',
        en: '**Experiment with adults:** take out the turntable with its drive and place a flat microwave-safe plate with chocolate on an upturned bowl so that nothing turns. Heat for about 20 seconds until the first spots melt. Measure the distance between the spots and double it. The frequency is on the type plate.\n\nMetal, aluminium foil and empty ovens are taboo. Water can get hotter than 100 °C without bubbling and then suddenly boil over: put a wooden stick in it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine stehende Welle hat eine Wellenlänge von 8 cm. Wie weit liegen zwei benachbarte Stellen mit stärkster Schwingung auseinander?',
            zh: '一个驻波的波长是 8 cm。相邻两个振动最强的位置相距多远？',
            en: 'A standing wave has a wavelength of 8 cm. How far apart are two neighbouring places of strongest oscillation?'
          },
          options: [{ de: '8 cm', zh: '8 cm', en: '8 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }, { de: '2 cm', zh: '2 cm', en: '2 cm' }],
          answer: 1,
          explain: { de: 'Immer eine halbe Wellenlänge.', zh: '总是半个波长。', en: 'Always half a wavelength.' }
        },
        {
          q: {
            de: 'Eine Welle hat 0,5 m Wellenlänge und 600 Millionen Schwingungen je Sekunde. Wie schnell läuft sie?',
            zh: '一种波的波长是 0.5 m，每秒振动 6 亿次。它传播得多快？',
            en: 'A wave has a wavelength of 0.5 m and 600 million oscillations per second. How fast does it travel?'
          },
          options: [
            { de: '300 Millionen m/s', zh: '3 亿 m/s', en: '300 million m/s' },
            { de: '1200 Millionen m/s', zh: '12 亿 m/s', en: '1200 million m/s' },
            { de: '600 Millionen m/s', zh: '6 亿 m/s', en: '600 million m/s' }
          ],
          answer: 0,
          explain: { de: 'Wellenlänge mal Frequenz.', zh: '波长乘频率。', en: 'Wavelength times frequency.' }
        },
        {
          q: {
            de: 'In einem Gerät, das stets 700 W ins Essen bringt, dauert eine Portion Suppe 2 min. Wie lange dauern drei gleiche Portionen zusammen, bis sie gleich heiß sind?',
            zh: '某微波炉送入食物的功率始终为 700 W，热一份汤要 2 分钟。三份同样的汤一起热到同样温度要多久？',
            en: 'In an oven that always brings 700 W into the food, one portion of soup takes 2 min. How long do three equal portions take together until they are equally hot?'
          },
          options: [{ de: '2 min', zh: '2 分钟', en: '2 min' }, { de: '4 min', zh: '4 分钟', en: '4 min' }, { de: '6 min', zh: '6 分钟', en: '6 min' }],
          answer: 2,
          explain: { de: 'Dreifache Masse braucht dreifache Energie.', zh: '质量三倍，所需能量三倍。', en: 'Three times the mass needs three times the energy.' }
        },
        {
          q: {
            de: 'Welches Gitter hält eine Welle mit 10 cm Wellenlänge am besten auf?',
            zh: '哪种金属网最能挡住波长 10 cm 的波？',
            en: 'Which mesh best stops a wave with a wavelength of 10 cm?'
          },
          options: [
            { de: 'Löcher mit 2 mm', zh: '孔径 2 mm', en: 'holes of 2 mm' },
            { de: 'Löcher mit 10 cm', zh: '孔径 10 cm', en: 'holes of 10 cm' },
            { de: 'Löcher mit 50 cm', zh: '孔径 50 cm', en: 'holes of 50 cm' }
          ],
          answer: 0,
          explain: { de: 'Die Löcher müssen viel kleiner sein als die Wellenlänge.', zh: '孔要比波长小得多。', en: 'The holes have to be much smaller than the wavelength.' }
        }
      ]
    }
  ]
});
