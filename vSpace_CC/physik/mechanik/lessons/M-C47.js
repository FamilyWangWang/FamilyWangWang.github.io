/* M-C47 · Der Turm im Maßstab 1 : 100: Wie schwer, wie viel Druck? / 1:100 的铁塔：多重，压强多大？ / The tower on a scale of 1 : 100: how heavy, how much pressure? */
Lab.lesson({
  id: 'M-C47',
  requires: [{ src: 'sims/massstab3d.js', module: true }],
  sim: () => Sims.massstab3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'turm', k: 1 },
      text: {
        de: 'Ein Stahlturm ist **300 m** hoch und hat **8000 t** Masse. Seine Füße stehen zusammen auf **400 m²**. Der Druck darunter ist 200 kPa, das Doppelte des normalen Luftdrucks. (Modellwerte)\n\nWir bauen ihn genau nach, aus demselben Stahl, nur kleiner. Die Person ist immer 1,7 m groß.',
        zh: '一座钢塔高 **300 m**，质量 **8000 t**，塔脚一共占 **400 m²**。脚下的压强是 200 kPa，约为正常气压的两倍。（模型数值）\n\n我们用同样的钢，按比例缩小，一模一样地造一座。图中的人身高总是 1.7 m。',
        en: 'A steel tower is **300 m** high and has a mass of **8000 t**. Its feet together stand on **400 m²**. The pressure below is 200 kPa, twice the normal air pressure. (Model values)\n\nWe build an exact copy, from the same steel, only smaller. The person is always 1.7 m tall.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'turm', k: 100, hide: true, locked: ['k'] },
      text: {
        de: 'Das Modell im Maßstab **1 : 100** ist 3 m hoch. Wie viel wiegt es ungefähr?',
        zh: '**1 : 100** 的模型高 3 m。它大约多重？',
        en: 'The model on a scale of **1 : 100** is 3 m high. What is its mass, roughly?'
      },
      options: [{ de: '80 t', zh: '80 t', en: '80 t' }, { de: '800 kg', zh: '800 kg', en: '800 kg' }, { de: '8 kg', zh: '8 kg', en: '8 kg' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'turm', k: 1, reset: true },
      text: {
        de: 'Vergleiche die Maßstäbe **1 : 2**, **1 : 10** und **1 : 100**. Achte auf die rechte Spalte.',
        zh: '比较 **1 : 2**、**1 : 10** 和 **1 : 100**。注意右边一列。',
        en: 'Compare the scales **1 : 2**, **1 : 10** and **1 : 100**. Watch the right-hand column.'
      },
      goal: s => s.seen.includes('t:2') && s.seen.includes('t:10') && s.seen.includes('t:100'),
      done: {
        de: 'Schon bei 1 : 2 ist die Masse nur noch ein **Achtel**. Länge, Breite und Höhe schrumpfen alle drei, also teilt man durch 2 · 2 · 2.\n\nBei 1 : 100 sind es 8000 t : 1 000 000 = **8 kg**. Die Fläche schrumpft auf ein Zehntausendstel.',
        zh: '1 : 2 时质量就只有**八分之一**了。长、宽、高都缩小，所以要除以 2 × 2 × 2。\n\n1 : 100 时是 8000 t ÷ 1 000 000 = **8 kg**。面积缩小到万分之一。',
        en: 'Already at 1 : 2 the mass is only **one eighth**. Length, width and height all shrink, so you divide by 2 · 2 · 2.\n\nAt 1 : 100 it is 8000 t : 1,000,000 = **8 kg**. The area shrinks to one ten-thousandth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wuerfel', n: 3, hide: true, locked: ['n'] },
      text: {
        de: 'Jetzt umgekehrt: Ein Würfel wird mit **dreimal** so langer Kante aus demselben Stoff gebaut. Wie ändert sich der Druck unter ihm?',
        zh: '反过来：用同样的材料造一个棱长 **3 倍**的正方体。它下面的压强怎样变？',
        en: 'Now the other way round: a cube is built with edges **three times** as long from the same material. How does the pressure below it change?'
      },
      options: [
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er wird dreimal so groß.', zh: '变成 3 倍。', en: 'It becomes three times as large.' },
        { de: 'Er wird 27-mal so groß.', zh: '变成 27 倍。', en: 'It becomes 27 times as large.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wuerfel', n: 1, reset: true },
      text: {
        de: 'Baue die Würfel mit Kante **2**, **3** und **4**. Grün ist die unterste Schicht.',
        zh: '搭棱长为 **2**、**3**、**4** 的正方体。绿色是最底层。',
        en: 'Build the cubes with edge **2**, **3** and **4**. Green is the bottom layer.'
      },
      goal: s => s.seen.includes('n:2') && s.seen.includes('n:3') && s.seen.includes('n:4'),
      done: {
        de: 'Gewicht 8, 27, 64. Grundfläche 4, 9, 16. Über jedem Fleck am Boden stehen 2, 3, 4 Steine übereinander.\n\n**Gewicht wächst mit der dritten Potenz, tragende Fläche nur mit der zweiten.** Darum wird Großes von seinem eigenen Gewicht bedroht und Kleines nicht.',
        zh: '重量 8、27、64；底面积 4、9、16。地面每一格上都叠着 2、3、4 个方块。\n\n**重量按三次方增长，承重面积只按二次方增长。** 所以大东西会被自己的重量威胁，小东西不会。',
        en: 'Weight 8, 27, 64. Base area 4, 9, 16. Above every spot on the ground there are 2, 3, 4 bricks on top of each other.\n\n**Weight grows with the third power, the carrying area only with the second.** That is why large things are threatened by their own weight and small ones are not.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'saeule', stoff: 0, h: 500, dick: 1, hide: true, locked: ['stoff', 'h', 'dick'] },
      text: {
        de: 'Eine Säule aus Ziegeln ist **500 m** hoch. Man macht sie **viermal so dick**, bei gleicher Höhe. Was passiert mit dem Druck am Fuß?',
        zh: '一根砖柱高 **500 m**。高度不变，把横截面变成**四倍**。底部压强怎样变？',
        en: 'A column of bricks is **500 m** high. You make its cross-section **four times as large**, at the same height. What happens to the pressure at the foot?'
      },
      options: [
        { de: 'Er wird viermal so groß.', zh: '变成四倍。', en: 'It becomes four times as large.' },
        { de: 'Er wird ein Viertel.', zh: '变成四分之一。', en: 'It becomes one quarter.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'saeule', stoff: 0, h: 500, dick: 1, reset: true },
      text: {
        de: 'Finde die größte Höhe, die eine Säule aus **Ziegeln** gerade noch aushält, und dann die für **Beton**.',
        zh: '找出**砖**柱刚好还能承受的最大高度，再找**混凝土**的。',
        en: 'Find the greatest height a column of **bricks** can just stand, and then the one for **concrete**.'
      },
      goal: s => s.seen.includes('s:0:600') && s.seen.includes('s:1:1500'),
      done: {
        de: '**600 m** und **1500 m**. Dicker bauen hilft nicht, denn mehr Fläche trägt auch mehr Gewicht.\n\nDer Druck am Fuß ist **Dichte · g · Höhe**. Höher kommt man nur mit einem anderen Stoff oder mit einer Form, die nach oben **schlanker** wird, wie beim Turm.',
        zh: '**600 m** 和 **1500 m**。加粗没有用，因为面积大了，重量也大了。\n\n底部压强 = **密度 × g × 高度**。要更高，只能换材料，或者让形状越往上越**细**，就像铁塔那样。',
        en: '**600 m** and **1500 m**. Building thicker does not help, because more area also carries more weight.\n\nThe pressure at the foot is **density · g · height**. You only get higher with another material or with a shape that becomes **slimmer** towards the top, like the tower.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Denkmal aus Bronze ist 2 m hoch und wiegt 400 kg. Wie schwer ist eine 20 cm hohe Nachbildung aus massiver Bronze, wenn das Original auch massiv ist?',
            zh: '一座实心铜像高 2 m，重 400 kg。高 20 cm 的实心铜复制品有多重？',
            en: 'A solid bronze monument is 2 m high and has a mass of 400 kg. What is the mass of a solid bronze copy 20 cm high?'
          },
          options: [{ de: '40 kg', zh: '40 kg', en: '40 kg' }, { de: '400 g', zh: '400 g', en: '400 g' }, { de: '4 kg', zh: '4 kg', en: '4 kg' }],
          answer: 1,
          explain: { de: 'Maßstab 1 : 10, also 400 kg : 1000 = 0,4 kg.', zh: '比例 1 : 10，所以 400 kg ÷ 1000 = 0.4 kg。', en: 'Scale 1 : 10, so 400 kg : 1000 = 0.4 kg.' }
        },
        {
          q: {
            de: 'Ein Tier wird in Gedanken auf die dreifache Größe gebracht, gleiche Form, gleicher Stoff. Um wie viel stärker werden die Knochen auf Druck belastet?',
            zh: '设想一只动物放大到三倍，形状和材料都不变。骨头受到的压强变成几倍？',
            en: 'In your mind an animal is enlarged to three times its size, same shape, same material. By how much does the pressure on its bones grow?'
          },
          options: [
            { de: 'auf das Dreifache', zh: '3 倍', en: 'to three times' },
            { de: 'auf das Neunfache', zh: '9 倍', en: 'to nine times' },
            { de: 'gar nicht', zh: '不变', en: 'not at all' }
          ],
          answer: 0,
          explain: {
            de: 'Gewicht 27-fach, Querschnitt der Knochen 9-fach: 27 : 9 = 3.',
            zh: '重量 27 倍，骨头横截面 9 倍：27 ÷ 9 = 3。',
            en: 'Weight 27 times, cross-section of the bones 9 times: 27 : 9 = 3.'
          }
        },
        {
          q: {
            de: 'Für die Nachbildung im Maßstab 1 : 50 braucht man Farbe. Wie viel, verglichen mit dem Original bei gleicher Schichtdicke?',
            zh: '1 : 50 的模型要刷漆，漆层厚度相同。用漆是原来的多少？',
            en: 'The copy on a scale of 1 : 50 needs paint. How much, compared with the original at the same thickness of the layer?'
          },
          options: [
            { de: 'ein Fünfzigstel', zh: '五十分之一', en: 'one fiftieth' },
            { de: 'ein Hundertfünfundzwanzigtausendstel', zh: '十二万五千分之一', en: 'one hundred-and-twenty-five-thousandth' },
            { de: 'ein Zweitausendfünfhundertstel', zh: '两千五百分之一', en: 'one two-thousand-five-hundredth' }
          ],
          answer: 2,
          explain: { de: 'Farbe richtet sich nach der Oberfläche: 50 · 50 = 2500.', zh: '漆由表面积决定：50 × 50 = 2500。', en: 'Paint goes by the surface: 50 · 50 = 2500.' }
        },
        {
          q: {
            de: 'Warum können Ameisen auf so dünnen Beinen stehen und Elefanten nicht?',
            zh: '为什么蚂蚁的腿可以那么细，大象却不行？',
            en: 'Why can ants stand on such thin legs and elephants cannot?'
          },
          options: [
            { de: 'Weil Ameisenbeine aus festerem Stoff sind.', zh: '因为蚂蚁腿的材料更结实。', en: 'Because ant legs are made of a stronger material.' },
            {
              de: 'Weil bei kleinen Körpern das Gewicht im Verhältnis zum Querschnitt klein ist.',
              zh: '因为小身体的重量相对于横截面来说很小。',
              en: 'Because for small bodies the weight is small in relation to the cross-section.'
            },
            { de: 'Weil Ameisen sechs Beine haben.', zh: '因为蚂蚁有六条腿。', en: 'Because ants have six legs.' }
          ],
          answer: 1,
          explain: {
            de: 'Beim Verkleinern schrumpft das Gewicht schneller als der Querschnitt der Beine.',
            zh: '缩小时，重量比腿的横截面减小得更快。',
            en: 'When shrinking, the weight falls faster than the cross-section of the legs.'
          }
        }
      ]
    }
  ]
});
