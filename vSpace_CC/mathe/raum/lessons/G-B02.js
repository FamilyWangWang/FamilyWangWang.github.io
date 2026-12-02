/* G-B02 · Prismen: Netz, Oberfläche, Volumen / 棱柱：展开图、表面积、体积 / Prisms: net, surface, volume */
const LOCK_ALL = ['h', 'layer', 'unfold'];
Lab.lesson({
  id: 'G-B02',
  requires: ['sims/prism.js', { src: 'sims/prism3d.js', module: true }],
  sim: () => Sims.prism3d({ mode: 'build', h: 6 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'build', h: 6, layers: 0, t: 0, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Rechts steht ein gläsernes [[prisma_k]]: Boden und Deckel sind gleiche Dreiecke, die Seitenwände stehen senkrecht darauf (ein **gerades** Prisma). Das Dreieck hat einen rechten Winkel, die Seiten daneben sind 3 cm und 4 cm lang, die dritte Seite 5 cm. Die [[koerperhoehe]] des Prismas ist h = 6 cm.\n\nDas Dreieck ist genau ein halbes Rechteck 3 cm × 4 cm. Seine Fläche, die [[grundflaeche]], ist also\n\n<span class="formula">G = 3 cm · 4 cm : 2 = 6 cm²</span>',
        zh: '右边是一个玻璃[[prisma_k]]：底面和顶面是一样的三角形，侧面垂直立在上面（**直**棱柱）。这个三角形有一个直角，夹着直角的两条边长 3 cm 和 4 cm，第三条边长 5 cm。棱柱的[[koerperhoehe]] h = 6 cm。\n\n这个三角形正好是 3 cm × 4 cm 长方形的一半。所以它的面积，也就是[[grundflaeche]]，是\n\n<span class="formula">G = 3 cm × 4 cm ÷ 2 = 6 cm²</span>',
        en: 'On the right stands a glass [[prisma_k]]: bottom and top are equal triangles, the side walls stand upright on them (a **right** prism). The triangle has a right angle; the two sides next to it are 3 cm and 4 cm long, the third side is 5 cm. The prism\'s [[koerperhoehe]] is h = 6 cm.\n\nThe triangle is exactly half of a 3 cm × 4 cm rectangle. So its area, the [[grundflaeche]], is\n\n<span class="formula">G = 3 cm · 4 cm ÷ 2 = 6 cm²</span>'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Ein Quader 3 cm × 4 cm × 6 cm hat das Volumen 72 cm³. Wie groß ist das Volumen des Prismas?',
        zh: '一个 3 cm × 4 cm × 6 cm 的长方体体积是 72 cm³。这个棱柱的体积是多少？',
        en: 'A cuboid 3 cm × 4 cm × 6 cm has a volume of 72 cm³. What is the volume of the prism?'
      },
      options: [
        { de: '72 cm³', zh: '72 cm³', en: '72 cm³' },
        { de: '36 cm³', zh: '36 cm³', en: '36 cm³' },
        { de: '24 cm³', zh: '24 cm³', en: '24 cm³' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'build', h: 6, layers: 0, reset: true, locked: ['h', 'unfold'] },
      text: {
        de: 'Fülle das Prisma mit dreieckigen Scheiben, jede 1 cm dick: **＋ Scheibe legen** (oder auf das Prisma klicken), bis es voll ist.',
        zh: '用 1 cm 厚的三角形薄片把棱柱装满：点**＋ 放一片**（或者点棱柱），直到装满为止。',
        en: 'Fill the prism with triangular slices, each 1 cm thick: **＋ Add a slice** (or click the prism) until it is full.'
      },
      goal: s => s.seen.includes('full'),
      done: {
        de: 'Jede Scheibe hat 6 cm² · 1 cm = 6 cm³, und 6 Scheiben passen hinein: 36 cm³ – genau die Hälfte des Quaders. Allgemein für jedes gerade Prisma:\n\n<span class="formula">V = G · h</span>',
        zh: '每一片的体积是 6 cm² × 1 cm = 6 cm³，一共放得下 6 片：36 cm³——正好是长方体的一半。对任何直棱柱都成立：\n\n<span class="formula">V = G · h</span>',
        en: 'Each slice holds 6 cm² · 1 cm = 6 cm³, and 6 slices fit in: 36 cm³ – exactly half of the cuboid. In general, for every right prism:\n\n<span class="formula">V = G · h</span>'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'net', h: 6, t: 0, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Jetzt geht es um die [[oberflaeche]], also darum, wie viel Pappe man braucht. Das Prisma aus Pappe liegt auf seiner Seitenfläche 3 cm × 6 cm.\n\nEs hat fünf Flächen: zwei Dreiecke (je 6 cm²) und drei Rechtecke, alle 6 cm hoch und 3 cm, 4 cm und 5 cm breit. Die drei Rechtecke zusammen heißen [[mantel_prisma]] M.',
        zh: '现在要算的是[[oberflaeche]]，也就是需要多少纸板。纸板做的棱柱躺在它 3 cm × 6 cm 的那个侧面上。\n\n它有五个面：两个三角形（各 6 cm²）和三个长方形，都是 6 cm 高，宽分别是 3 cm、4 cm 和 5 cm。三个长方形合起来叫[[mantel_prisma]] M。',
        en: 'Now it is about the [[oberflaeche]], that is, how much cardboard you need. The cardboard prism lies on its 3 cm × 6 cm side face.\n\nIt has five faces: two triangles (6 cm² each) and three rectangles, all 6 cm high and 3 cm, 4 cm and 5 cm wide. The three rectangles together are called the [[mantel_prisma]] M.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Klappt man das Prisma auf, liegen die drei Rechtecke nebeneinander und bilden **ein** langes Rechteck, 6 cm hoch. Wie breit ist es?',
        zh: '把棱柱展开，三个长方形并排连在一起，组成**一个**长长的长方形，高 6 cm。它有多宽？',
        en: 'If you unfold the prism, the three rectangles lie side by side and form **one** long rectangle, 6 cm high. How wide is it?'
      },
      options: [
        { de: '7 cm', zh: '7 cm', en: '7 cm' },
        { de: '12 cm', zh: '12 cm', en: '12 cm' },
        { de: '6 cm', zh: '6 cm', en: '6 cm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'net', h: 6, t: 0, reset: true, locked: ['h', 'layer'] },
      text: {
        de: 'Klappe das Prisma ganz auf: **◀ Aufklappen** oder den Regler ganz nach rechts.',
        zh: '把棱柱完全展开：点**◀ 展开**，或者把滑块拉到最右边。',
        en: 'Unfold the prism completely: **◀ Unfold** or move the slider all the way to the right.'
      },
      goal: s => s.seen.includes('unfolded'),
      done: {
        de: 'Der Streifen ist 3 cm + 5 cm + 4 cm = 12 cm breit – so lang wie der Umfang u des Dreiecks. Also\n\n<span class="formula">M = u · h = 12 cm · 6 cm = 72 cm²</span>\n\nDazu kommen die beiden Dreiecke:\n\n<span class="formula">O = 2 · G + M = 2 · 6 cm² + 72 cm² = 84 cm²</span>',
        zh: '这个长条宽 3 cm + 5 cm + 4 cm = 12 cm——正好等于三角形的周长 u。所以\n\n<span class="formula">M = u · h = 12 cm × 6 cm = 72 cm²</span>\n\n再加上两个三角形：\n\n<span class="formula">O = 2 · G + M = 2 × 6 cm² + 72 cm² = 84 cm²</span>',
        en: 'The strip is 3 cm + 5 cm + 4 cm = 12 cm wide – as long as the perimeter u of the triangle. So\n\n<span class="formula">M = u · h = 12 cm · 6 cm = 72 cm²</span>\n\nAdd the two triangles:\n\n<span class="formula">S = 2 · G + M = 2 · 6 cm² + 72 cm² = 84 cm²</span>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein gerades Prisma hat die Grundfläche G = 10 cm² und die Höhe h = 7 cm. Wie groß ist sein Volumen?', zh: '一个直棱柱的底面积 G = 10 cm²，高 h = 7 cm。它的体积是多少？', en: 'A right prism has base area G = 10 cm² and height h = 7 cm. What is its volume?' },
          options: [{ de: '70 cm³', zh: '70 cm³', en: '70 cm³' }, { de: '35 cm³', zh: '35 cm³', en: '35 cm³' }, { de: '140 cm³', zh: '140 cm³', en: '140 cm³' }],
          answer: 0,
          explain: { de: 'V = G · h = 10 cm² · 7 cm = 70 cm³ – ganz gleich, welche Form die Grundfläche hat.', zh: 'V = G · h = 10 cm² × 7 cm = 70 cm³——不管底面是什么形状。', en: 'V = G · h = 10 cm² · 7 cm = 70 cm³ – whatever shape the base has.' }
        },
        {
          q: { de: 'Ein gerades Prisma hat als Grundfläche ein Quadrat mit 4 cm Seitenlänge und ist 5 cm hoch. Wie groß ist seine Mantelfläche M (ohne Boden und Deckel)?', zh: '一个直棱柱的底面是边长 4 cm 的正方形，高 5 cm。它的侧面积 M（不算底面和顶面）是多少？', en: 'A right prism has a square base with 4 cm sides and is 5 cm high. What is its lateral area M (without bottom and top)?' },
          options: [{ de: '80 cm²', zh: '80 cm²', en: '80 cm²' }, { de: '112 cm²', zh: '112 cm²', en: '112 cm²' }, { de: '20 cm²', zh: '20 cm²', en: '20 cm²' }],
          answer: 0,
          explain: { de: 'u = 4 · 4 cm = 16 cm, M = u · h = 16 cm · 5 cm = 80 cm². (112 cm² wäre die ganze Oberfläche mit Boden und Deckel: 80 + 2 · 16.)', zh: 'u = 4 × 4 cm = 16 cm，M = u · h = 16 cm × 5 cm = 80 cm²。（112 cm² 是包括底面和顶面的整个表面积：80 + 2 × 16。）', en: 'u = 4 · 4 cm = 16 cm, M = u · h = 16 cm · 5 cm = 80 cm². (112 cm² would be the whole surface area with bottom and top: 80 + 2 · 16.)' }
        },
        {
          q: { de: 'Man macht unser Prisma doppelt so hoch (12 cm statt 6 cm), das Dreieck bleibt gleich. Was passiert mit der Oberfläche O?', zh: '把我们的棱柱加高一倍（12 cm 而不是 6 cm），三角形不变。表面积 O 会怎样？', en: 'Our prism is made twice as high (12 cm instead of 6 cm); the triangle stays the same. What happens to the surface area S?' },
          options: [{ de: 'Sie verdoppelt sich.', zh: '变成原来的 2 倍。', en: 'It doubles.' }, { de: 'Sie wird größer, aber weniger als doppelt so groß.', zh: '变大了，但不到原来的 2 倍。', en: 'It grows, but to less than double.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 1,
          explain: { de: 'Nur der Mantel wächst mit: O = 2 · 6 cm² + 12 cm · 12 cm = 156 cm², weniger als 2 · 84 cm² = 168 cm². Die beiden Dreiecke bleiben gleich groß. (Das Volumen dagegen verdoppelt sich: 72 cm³.)', zh: '只有侧面跟着变大：O = 2 × 6 cm² + 12 cm × 12 cm = 156 cm²，比 2 × 84 cm² = 168 cm² 小。两个三角形大小不变。（体积倒是正好变成 2 倍：72 cm³。）', en: 'Only the lateral surface grows: S = 2 · 6 cm² + 12 cm · 12 cm = 156 cm², less than 2 · 84 cm² = 168 cm². The two triangles stay the same. (The volume, on the other hand, doubles: 72 cm³.)' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein gerades [[prisma_k]] hat zwei gleiche Grundflächen und senkrechte rechteckige Seitenflächen.</li><li>Volumen: V = G · h – man stapelt die Grundfläche h-mal (in 1-cm-Scheiben).</li><li>Aufgeklappt bilden die Seitenflächen ein Rechteck: [[mantel_prisma]] M = u · h, u = Umfang der Grundfläche.</li><li>[[oberflaeche]]: O = 2 · G + M.</li></ul>',
        zh: '**小结**\n\n<ul><li>直[[prisma_k]]有两个相同的底面，侧面是垂直的长方形。</li><li>体积：V = G · h——把底面一层层叠 h 次（每片 1 cm 厚）。</li><li>展开后侧面拼成一个长方形：[[mantel_prisma]] M = u · h，u 是底面的周长。</li><li>[[oberflaeche]]：O = 2 · G + M。</li></ul>',
        en: '**Summary**\n\n<ul><li>A right [[prisma_k]] has two equal bases and upright rectangular side faces.</li><li>Volume: V = G · h – the base is stacked h times (in 1 cm slices).</li><li>Unfolded, the side faces form one rectangle: [[mantel_prisma]] M = u · h, u = perimeter of the base.</li><li>[[oberflaeche]]: S = 2 · G + M.</li></ul>'
      }
    }
  ]
});
