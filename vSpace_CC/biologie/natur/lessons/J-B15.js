/* J-B15 · Vom Ei zum Frosch: ein Umbau bei vollem Betrieb / 从卵到青蛙：边运转边改造 / From egg to frog: rebuilding while running */
Lab.lesson({
  id: 'J-B15',
  requires: [{ src: 'sims/frosch3d.js', module: true }],
  sim: () => Sims.frosch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zeit', f: 0, reset: true, locked: ['f'] },
      text: {
        de: 'Im März liegen im Teich Klumpen aus Gallerte mit dunklen Punkten: **Froschlaich**. Aus jedem Punkt kann ein Frosch werden.\n\nDazwischen liegt ein völlig anderes Leben: das einer **Kaulquappe** im Wasser.',
        zh: '三月，池塘里有一团团带黑点的胶质：**蛙卵**。每个黑点都可能变成一只青蛙。\n\n中间还有一段完全不同的生活：水里的**蝌蚪**。',
        en: 'In March there are lumps of jelly with dark dots in the pond: **frogspawn**. Each dot can become a frog.\n\nIn between lies a completely different life: that of a **tadpole** in the water.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', f: 25, hide: true, locked: ['f'] },
      text: {
        de: 'Ein erwachsener Frosch atmet mit Lunge und Haut. Womit atmet eine junge Kaulquappe vor allem?',
        zh: '成年青蛙用肺和皮肤呼吸。小蝌蚪主要用什么呼吸？',
        en: 'A grown frog breathes with lungs and skin. What does a young tadpole mainly breathe with?'
      },
      options: [
        { de: 'auch schon mit der Lunge', zh: '也已经用肺', en: 'with its lungs already' },
        { de: 'mit Kiemen, wie ein Fisch', zh: '用鳃，像鱼一样', en: 'with gills, like a fish' },
        { de: 'gar nicht, der Dotter reicht', zh: '不呼吸，卵黄就够了', en: 'not at all, the yolk is enough' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeit', f: 0, reset: true },
      text: {
        de: 'Begleite das Tier vom Ei **bis zum fertigen Frosch**. Achte auf Atmung und Nahrung.',
        zh: '陪它从卵一直长到**小青蛙**。注意呼吸和食物的变化。',
        en: 'Follow the animal from the egg **to the finished frog**. Watch its breathing and its food.'
      },
      goal: s => ['f:1', 'f:2', 'f:3', 'f:4', 'f:6'].every(x => s.seen.includes(x)),
      done: {
        de: 'Erst Kiemen, dann Lunge. Erst Algen, dann Insekten. Zuerst wachsen die Hinterbeine, danach brechen die Vorderbeine durch. Dieser Umbau heißt **Metamorphose**.',
        zh: '先用鳃，后用肺；先吃藻类，后吃昆虫。先长后腿，再冒出前腿。这种改造叫**变态发育**。',
        en: 'First gills, then lungs. First algae, then insects. The hind legs grow first, then the front legs break through. This rebuilding is called **metamorphosis**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', f: 75, hide: true, locked: ['f'] },
      text: {
        de: 'Ein fertiger Frosch hat keinen Schwanz mehr. Was geschieht mit dem Schwanz der Kaulquappe?',
        zh: '青蛙没有尾巴。蝌蚪的尾巴到哪里去了？',
        en: 'A finished frog has no tail. What happens to the tail of the tadpole?'
      },
      options: [
        { de: 'Der Körper baut ihn ab und nutzt die Stoffe.', zh: '身体把它分解，利用里面的物质。', en: 'The body breaks it down and uses the material.' },
        { de: 'Er fällt ab.', zh: '它会掉下来。', en: 'It falls off.' },
        { de: 'Er teilt sich und wird zu den Hinterbeinen.', zh: '它分开变成后腿。', en: 'It splits and becomes the hind legs.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zeit', f: 70, reset: true },
      text: {
        de: 'Finde den Abschnitt, in dem der **Schwanz verschwindet**. Was frisst das Tier dann?',
        zh: '找到**尾巴消失**的阶段。这时它吃什么？',
        en: 'Find the stage in which the **tail disappears**. What does the animal eat then?'
      },
      goal: s => s.seen.includes('f:5'),
      done: {
        de: 'Es frisst nichts! Sein Maul wird gerade umgebaut. In diesen Tagen lebt es von dem, was der abgebaute Schwanz liefert.',
        zh: '什么也不吃！它的嘴正在改造。这几天它靠分解尾巴得到的养分生活。',
        en: 'It eats nothing! Its mouth is just being rebuilt. During these days it lives on what the broken-down tail supplies.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'warm', T: 20, hide: true, locked: ['T'] },
      text: {
        de: 'In 20 °C warmem Wasser braucht die Entwicklung in unserem Modell 80 Tage. Wie lange dauert sie in 10 °C kaltem Wasser?',
        zh: '在我们的模型里，水温 20 °C 时发育需要 80 天。10 °C 的冷水里要多久？',
        en: 'In our model the development takes 80 days in water of 20 °C. How long does it take in cold water of 10 °C?'
      },
      options: [{ de: 'kürzer', zh: '更短', en: 'shorter' }, { de: 'gleich lang', zh: '一样长', en: 'just as long' }, { de: 'viel länger', zh: '长得多', en: 'much longer' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'warm', T: 12, reset: true },
      text: {
        de: 'Unser Tümpel trocknet nach **90 Tagen** aus. Bei welcher Wassertemperatur werden die Frösche rechtzeitig fertig?',
        zh: '我们的水塘 **90 天**后就干涸。水温多高，青蛙才来得及长成？',
        en: 'Our pond dries up after **90 days**. At which water temperature are the frogs finished in time?'
      },
      goal: s => s.seen.some(x => x.startsWith('T:') && +x.slice(2) >= 19),
      done: {
        de: 'Ab 19 °C klappt es. Kaulquappen können ihren Körper nicht selbst heizen. In warmem Wasser läuft alles schneller ab. Flache, sonnige Tümpel sind also gut, solange sie nicht zu früh austrocknen.',
        zh: '19 °C 以上就行。蝌蚪不能自己产热保温，水暖一切就快。所以浅而向阳的水塘很好，只要别干得太早。',
        en: 'From 19 °C on it works. Tadpoles cannot heat their own bodies. In warm water everything runs faster. So shallow, sunny ponds are good, as long as they do not dry up too early.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zahl', st: 0, hide: true, locked: ['st'] },
      text: {
        de: 'Ein Weibchen legt 2000 Eier. Die Zahl der Frösche im Teich bleibt über viele Jahre etwa gleich. Wie viele der 2000 werden ungefähr erwachsen?',
        zh: '一只雌蛙产 2000 粒卵。池塘里青蛙的数量多年大致不变。这 2000 粒里大约有多少能长到成年？',
        en: 'A female lays 2000 eggs. The number of frogs in the pond stays about the same over many years. About how many of the 2000 grow up?'
      },
      options: [
        { de: 'nur eine Handvoll', zh: '只有几只', en: 'only a handful' },
        { de: 'etwa die Hälfte', zh: '大约一半', en: 'about half' },
        { de: 'fast alle', zh: '几乎全部', en: 'almost all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zahl', st: 0, reset: true },
      text: { de: 'Verfolge die 2000 Eier **bis zu den erwachsenen Fröschen**.', zh: '跟踪这 2000 粒卵，**直到成年蛙**。', en: 'Follow the 2000 eggs **up to the grown frogs**.' },
      goal: s => s.seen.includes('n:4'),
      done: {
        de: 'Vier von 2000. Fische, Molche, Libellenlarven und Vögel fressen die anderen. Von so vielen Eiern lebt der halbe Teich.',
        zh: '2000 粒里剩 4 只。其余被鱼、蝾螈、蜻蜓幼虫和鸟吃掉。半个池塘都靠这些卵生活。',
        en: 'Four out of 2000. Fish, newts, dragonfly larvae and birds eat the others. Half the pond lives on so many eggs.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Kaulquappe hat Hinterbeine, aber noch keine Vorderbeine. Welcher Umbau kommt als Nächstes?',
            zh: '一只蝌蚪有后腿，还没有前腿。接下来发生什么？',
            en: 'A tadpole has hind legs but no front legs yet. Which change comes next?'
          },
          options: [
            { de: 'Die äußeren Kiemen wachsen.', zh: '长出外鳃。', en: 'The outer gills grow.' },
            { de: 'Der Schwanz verschwindet.', zh: '尾巴消失。', en: 'The tail disappears.' },
            { de: 'Die Vorderbeine brechen durch.', zh: '前腿冒出来。', en: 'The front legs break through.' }
          ],
          answer: 2,
          explain: { de: 'Erst danach wird der Schwanz abgebaut.', zh: '在这之后尾巴才被分解。', en: 'Only after that is the tail broken down.' }
        },
        {
          q: {
            de: 'Warum steigt ein Tier mit fast fertiger Lunge oft an die Wasseroberfläche?',
            zh: '肺快长成的蝌蚪为什么常游到水面？',
            en: 'Why does an animal with nearly finished lungs often rise to the surface of the water?'
          },
          options: [
            { de: 'Es holt dort Luft.', zh: '它在那里吸气。', en: 'It takes in air there.' },
            { de: 'Es sucht dort Schlamm.', zh: '它在那里找泥。', en: 'It looks for mud there.' },
            { de: 'Es legt dort Eier.', zh: '它在那里产卵。', en: 'It lays eggs there.' }
          ],
          answer: 0,
          explain: { de: 'Lungen brauchen Luft, Kiemen brauchen Wasser.', zh: '肺需要空气，鳃需要水。', en: 'Lungs need air, gills need water.' }
        },
        {
          q: {
            de: 'Ein Jahr lang würden aus 2000 Eiern 400 erwachsene Frösche statt 4, und das bei jedem Weibchen. Was wäre die Folge?',
            zh: '如果某一年每只雌蛙的 2000 粒卵里长成的不是 4 只，而是 400 只，会怎样？',
            en: 'Suppose in one year 2000 eggs became 400 grown frogs instead of 4, and this for every female. What would follow?'
          },
          options: [
            { de: 'Es gäbe weniger Frösche.', zh: '青蛙会变少。', en: 'There would be fewer frogs.' },
            { de: 'Es gäbe plötzlich sehr viele Frösche.', zh: '青蛙会突然变得非常多。', en: 'There would suddenly be very many frogs.' },
            { de: 'Die Zahl bliebe gleich.', zh: '数量不变。', en: 'The number would stay the same.' }
          ],
          answer: 1,
          explain: {
            de: 'Nur weil die meisten gefressen werden, bleibt die Zahl etwa gleich.',
            zh: '正因为大多数被吃掉，数量才大致不变。',
            en: 'Only because most are eaten does the number stay about the same.'
          }
        }
      ]
    }
  ]
});
