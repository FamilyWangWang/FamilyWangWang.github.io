/* G-A03 · Quader: Volumen und Oberfläche / 长方体：体积和表面积 / Cuboids: volume and surface area */
Lab.lesson({
  id: 'G-A03',
  requires: ['sims/blocks.js', { src: 'sims/blocks3d.js', module: true }],
  sim: () => Sims.blocks3d({ mode: 'build' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'build', a: 4, b: 3, c: 2, layers: 0, fold: 1, reset: true, locked: ['a', 'b', 'c', 'layer'] },
      text: {
        de: 'Das [[volumen]] eines Körpers sagt, wie viel Raum er einnimmt. Man misst es mit [[einheitswuerfel]]n: Würfeln mit 1 cm Kantenlänge. Jeder hat das Volumen **1 cm³** (ein Kubikzentimeter).\n\nAuf dem Tisch steht ein leerer gläserner [[quader]]: 4 cm lang, 3 cm breit und 2 cm hoch.',
        zh: '一个立体的[[volumen]]表示它占了多大的空间。用[[einheitswuerfel]]来量：棱长 1 cm 的小正方体。每个的体积是 **1 cm³**（1 立方厘米）。\n\n桌上放着一个空的玻璃[[quader]]：长 4 cm，宽 3 cm，高 2 cm。',
        en: 'The [[volumen]] of a solid tells you how much space it takes up. It is measured in [[einheitswuerfel]]s: cubes with 1 cm edges. Each has a volume of **1 cm³** (one cubic centimetre).\n\nAn empty glass [[quader]] stands on the table: 4 cm long, 3 cm wide and 2 cm high.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie viele Einheitswürfel passen genau in den Quader?',
        zh: '这个长方体里正好能放多少个单位正方体？',
        en: 'How many unit cubes fit exactly into the cuboid?'
      },
      options: [
        { de: '24', zh: '24', en: '24' },
        { de: '9', zh: '9', en: '9' },
        { de: '26', zh: '26', en: '26' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['a', 'b', 'c'] },
      text: {
        de: 'Fülle den Quader Schicht für Schicht mit Einheitswürfeln.',
        zh: '一层一层地往长方体里放单位正方体。',
        en: 'Fill the cuboid with unit cubes, layer by layer.'
      },
      goal: s => s.mode === 'build' && s.a === 4 && s.b === 3 && s.c === 2 && s.layers === 2,
      done: {
        de: 'Eine Schicht besteht aus 4 · 3 = 12 Würfeln (Länge mal Breite). Es passen 2 Schichten hinein: 2 · 12 = 24 Würfel. Also:\n\n<span class="formula">V = a · b · c = 4 cm · 3 cm · 2 cm = 24 cm³</span>',
        zh: '一层是 4 × 3 = 12 个小正方体（长乘宽）。能放 2 层：2 × 12 = 24 个。所以：\n\n<span class="formula">V = a · b · c = 4 cm × 3 cm × 2 cm = 24 cm³</span>',
        en: 'One layer is 4 · 3 = 12 cubes (length times width). 2 layers fit in: 2 · 12 = 24 cubes. So:\n\n<span class="formula">V = a · b · c = 4 cm · 3 cm · 2 cm = 24 cm³</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Jetzt baust du selbst: Stelle Länge, Breite und Höhe so ein, dass der Quader das Volumen **36 cm³** hat, und fülle ihn ganz.',
        zh: '现在你自己来：调节长、宽、高，使长方体的体积是 **36 cm³**，再把它装满。',
        en: 'Now build your own: set length, width and height so that the cuboid has a volume of **36 cm³**, and fill it completely.'
      },
      goal: s => s.mode === 'build' && s.a * s.b * s.c === 36 && s.layers === s.c,
      done: {
        de: 'Mit Kantenlängen bis 6 cm gibt es drei verschiedene Formen: 6 × 6 × 1, 6 × 3 × 2 und 4 × 3 × 3 (in irgendeiner Reihenfolge). Gleiches Volumen – ganz verschiedene Quader.',
        zh: '棱长不超过 6 cm 时，有三种不同的形状：6 × 6 × 1、6 × 3 × 2 和 4 × 3 × 3（顺序可以任意）。体积相同——长方体却很不一样。',
        en: 'With edges up to 6 cm there are three different shapes: 6 × 6 × 1, 6 × 3 × 2 and 4 × 3 × 3 (in any order). Same volume – very different cuboids.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'surface', a: 4, b: 3, c: 2, fold: 1, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Nun zur [[oberflaeche]]: Das ist der Flächeninhalt aller sechs Begrenzungsflächen zusammen – so viel Karton braucht man für die Schachtel. Klappe den Quader (4 × 3 × 2) auf.',
        zh: '现在来看[[oberflaeche]]：它是六个面的面积之和——做这个盒子需要这么多纸板。把这个长方体（4 × 3 × 2）展开。',
        en: 'Now the [[oberflaeche]]: the area of all six faces together – that is how much cardboard you need for the box. Unfold the cuboid (4 × 3 × 2).'
      },
      goal: s => s.mode === 'surface' && s.seen.includes('unfold'),
      done: {
        de: 'Je zwei gegenüberliegende Flächen sind gleich groß (gleiche Farbe): Boden und Deckel 4 · 3 = 12 cm², vorne und hinten 4 · 2 = 8 cm², links und rechts 3 · 2 = 6 cm².\n\n<span class="formula">O = 2 · (a·b + a·c + b·c) = 2 · (12 + 8 + 6) cm² = 52 cm²</span>',
        zh: '每两个相对的面一样大（颜色相同）：底面和顶面 4 × 3 = 12 cm²，前面和后面 4 × 2 = 8 cm²，左面和右面 3 × 2 = 6 cm²。\n\n<span class="formula">O = 2 · (a·b + a·c + b·c) = 2 × (12 + 8 + 6) cm² = 52 cm²</span>',
        en: 'Opposite faces are the same size (same colour): bottom and lid 4 · 3 = 12 cm², front and back 4 · 2 = 8 cm², left and right 3 · 2 = 6 cm².\n\n<span class="formula">S = 2 · (a·b + a·c + b·c) = 2 · (12 + 8 + 6) cm² = 52 cm²</span>'
      }
    },
    {
      type: 'predict',
      sim: { fold: 1, locked: ['a', 'b', 'c', 'fold'] },
      text: {
        de: 'Ein zweiter Quader ist 6 cm lang, 4 cm breit und nur 1 cm hoch. Er hat dasselbe Volumen wie unserer (24 cm³). Welcher der beiden hat die größere Oberfläche?',
        zh: '第二个长方体长 6 cm、宽 4 cm，只有 1 cm 高。它和我们的长方体体积相同（24 cm³）。两个中哪一个的表面积更大？',
        en: 'A second cuboid is 6 cm long, 4 cm wide and only 1 cm high. It has the same volume as ours (24 cm³). Which of the two has the larger surface area?'
      },
      options: [
        { de: 'der Quader 4 × 3 × 2', zh: '4 × 3 × 2 的长方体', en: 'the cuboid 4 × 3 × 2' },
        { de: 'Beide gleich – sie haben ja dasselbe Volumen.', zh: '一样大——它们的体积相同嘛。', en: 'Both the same – they have the same volume, after all.' },
        { de: 'der flache Quader 6 × 4 × 1', zh: '扁平的 6 × 4 × 1 长方体', en: 'the flat cuboid 6 × 4 × 1' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Stelle den flachen Quader ein (Länge 6, Breite 4, Höhe 1) und klappe ihn auf.',
        zh: '调出那个扁平的长方体（长 6、宽 4、高 1），再把它展开。',
        en: 'Set up the flat cuboid (length 6, width 4, height 1) and unfold it.'
      },
      goal: s => s.mode === 'surface' && s.a === 6 && s.b === 4 && s.c === 1 && s.fold <= 0.001,
      done: {
        de: 'O = 2 · (6·4 + 6·1 + 4·1) = 2 · (24 + 6 + 4) = 68 cm² – deutlich mehr als 52 cm². Gleiches Volumen heißt also nicht gleiche Oberfläche: Flache, lange Körper haben viel Oberfläche, würfelähnliche wenig. Deshalb rollen sich Tiere bei Kälte zusammen – sie verlieren über eine kleinere Oberfläche weniger Wärme.',
        zh: 'O = 2 × (6×4 + 6×1 + 4×1) = 2 × (24 + 6 + 4) = 68 cm²——比 52 cm² 大得多。体积相同并不意味着表面积相同：又扁又长的立体表面积大，接近正方体的表面积小。所以动物冷的时候会蜷成一团——表面积小，散失的热量就少。',
        en: 'S = 2 · (6·4 + 6·1 + 4·1) = 2 · (24 + 6 + 4) = 68 cm² – clearly more than 52 cm². So the same volume does not mean the same surface area: flat, long solids have a lot of surface, cube-like ones little. That is why animals curl up in the cold – a smaller surface loses less heat.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Quader ist 5 cm lang, 4 cm breit und 3 cm hoch. Wie groß ist sein Volumen?', zh: '一个长方体长 5 cm、宽 4 cm、高 3 cm。它的体积是多少？', en: 'A cuboid is 5 cm long, 4 cm wide and 3 cm high. What is its volume?' },
          options: [{ de: '12 cm³', zh: '12 cm³', en: '12 cm³' }, { de: '60 cm³', zh: '60 cm³', en: '60 cm³' }, { de: '94 cm³', zh: '94 cm³', en: '94 cm³' }],
          answer: 1,
          explain: { de: 'V = 5 · 4 · 3 = 60 cm³. (12 wäre die Summe der Kanten a + b + c, 94 die Oberfläche in cm².)', zh: 'V = 5 × 4 × 3 = 60 cm³。（12 是 a + b + c 的和，94 是以 cm² 为单位的表面积。）', en: 'V = 5 · 4 · 3 = 60 cm³. (12 would be the sum a + b + c, 94 the surface area in cm².)' }
        },
        {
          q: { de: 'Ein Würfel hat die Kantenlänge 3 cm. Wie groß ist seine Oberfläche?', zh: '一个正方体的棱长是 3 cm。它的表面积是多少？', en: 'A cube has edges of 3 cm. What is its surface area?' },
          options: [{ de: '27 cm²', zh: '27 cm²', en: '27 cm²' }, { de: '36 cm²', zh: '36 cm²', en: '36 cm²' }, { de: '54 cm²', zh: '54 cm²', en: '54 cm²' }],
          answer: 2,
          explain: { de: '6 gleiche Quadrate zu je 3 · 3 = 9 cm²: O = 6 · 9 = 54 cm². (27 cm³ ist sein Volumen.)', zh: '6 个相同的正方形，每个 3 × 3 = 9 cm²：O = 6 × 9 = 54 cm²。（27 cm³ 是它的体积。）', en: '6 equal squares of 3 · 3 = 9 cm² each: S = 6 · 9 = 54 cm². (27 cm³ is its volume.)' }
        },
        {
          q: { de: 'Man verdoppelt Länge, Breite und Höhe eines Quaders. Was passiert mit dem Volumen?', zh: '把一个长方体的长、宽、高都变成原来的 2 倍。体积会怎样？', en: 'You double the length, width and height of a cuboid. What happens to the volume?' },
          options: [{ de: 'Es wird 8-mal so groß.', zh: '变成原来的 8 倍。', en: 'It becomes 8 times as large.' }, { de: 'Es verdoppelt sich.', zh: '变成原来的 2 倍。', en: 'It doubles.' }, { de: 'Es wird 6-mal so groß.', zh: '变成原来的 6 倍。', en: 'It becomes 6 times as large.' }],
          answer: 0,
          explain: { de: '(2a) · (2b) · (2c) = 8 · a · b · c. Die Oberfläche wird dabei nur 4-mal so groß.', zh: '(2a) × (2b) × (2c) = 8 × a × b × c。而表面积只变成原来的 4 倍。', en: '(2a) · (2b) · (2c) = 8 · a · b · c. The surface area only becomes 4 times as large.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'build', a: 4, b: 3, c: 2, layers: 2, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Volumen misst man in [[einheitswuerfel]]n: 1 cm³ ist ein Würfel mit 1 cm Kantenlänge.</li><li>Quader: V = a · b · c (Schichten zu a · b Würfeln, c Schichten übereinander).</li><li>[[oberflaeche]]: O = 2 · (a·b + a·c + b·c), weil je zwei gegenüberliegende Flächen gleich sind.</li><li>Gleiches Volumen bedeutet nicht gleiche Oberfläche.</li></ul>',
        zh: '**小结**\n\n<ul><li>体积用[[einheitswuerfel]]来量：1 cm³ 就是棱长 1 cm 的正方体。</li><li>长方体：V = a · b · c（每层 a · b 个，叠 c 层）。</li><li>[[oberflaeche]]：O = 2 · (a·b + a·c + b·c)，因为每两个相对的面一样大。</li><li>体积相同，表面积不一定相同。</li></ul>',
        en: '**Summary**\n\n<ul><li>Volume is measured in [[einheitswuerfel]]s: 1 cm³ is a cube with 1 cm edges.</li><li>Cuboid: V = a · b · c (layers of a · b cubes, c layers on top of each other).</li><li>[[oberflaeche]]: S = 2 · (a·b + a·c + b·c), because opposite faces are equal.</li><li>The same volume does not mean the same surface area.</li></ul>'
      }
    }
  ]
});
