/* G-C01 · Zylinder: Oberfläche und Volumen / 圆柱：表面积和体积 / Cylinders: surface and volume */
Lab.lesson({
  id: 'G-C01',
  requires: ['sims/cyl.js', { src: 'sims/cyl3d.js', module: true }],
  sim: () => Sims.cyl3d({ r: 2, h: 5 }),
  steps: [
    {
      type: 'explain',
      sim: { r: 2, h: 5, t: 0, info: false, reset: true, locked: ['r', 'h', 'unroll'] },
      text: {
        de: 'Eine Dose ist ein [[zylinder]]: Boden und Deckel sind zwei gleich große Kreise, dazwischen liegt die gekrümmte [[mantelflaeche]]. Unser Zylinder aus Karton hat den Radius r = 2 cm und die Höhe h = 5 cm.',
        zh: '罐头盒就是一个[[zylinder]]：底面和顶面是两个一样大的圆，中间是弯曲的[[mantelflaeche]]。我们这个纸板圆柱的半径 r = 2 cm，高 h = 5 cm。',
        en: 'A tin is a [[zylinder]]: bottom and lid are two equal circles, and between them lies the curved [[mantelflaeche]]. Our card cylinder has radius r = 2 cm and height h = 5 cm.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man schneidet den Mantel an einer senkrechten Linie auf und rollt ihn flach ab. Welche Form hat er dann?',
        zh: '沿一条竖直的线把侧面剪开，再把它平铺展开。它是什么形状？',
        en: 'You cut the lateral surface along an upright line and unroll it flat. What shape is it then?'
      },
      options: [
        { de: 'ein Rechteck', zh: '长方形', en: 'a rectangle' },
        { de: 'ein Kreisring', zh: '圆环', en: 'a ring' },
        { de: 'ein Parallelogramm mit schrägen Seiten', zh: '两边斜着的平行四边形', en: 'a parallelogram with slanting sides' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['r', 'h'] },
      text: {
        de: 'Wickle den Zylinder ganz ab (Regler, Knopf oder Klick auf den Mantel).',
        zh: '把圆柱完全展开（用滑块、按钮，或点击侧面）。',
        en: 'Unroll the cylinder completely (slider, button or click on the lateral surface).'
      },
      goal: s => s.seen.includes('unrolled'),
      done: {
        de: 'Ein Rechteck! Seine Höhe ist h = 5 cm. Seine Breite ist der Kreisumfang, denn der Mantel lag einmal ganz um den Kreis herum: 2πr = 4π cm ≈ 12,57 cm. Also\n\n<span class="formula">M = 2πr · h = 4π cm · 5 cm = 20π cm² ≈ 62,83 cm²</span>',
        zh: '是长方形！它的高是 h = 5 cm。它的宽是圆的周长，因为侧面正好绕着圆一整圈：2πr = 4π cm ≈ 12.57 cm。所以\n\n<span class="formula">M = 2πr · h = 4π cm × 5 cm = 20π cm² ≈ 62.83 cm²</span>',
        en: 'A rectangle! Its height is h = 5 cm. Its width is the circumference, because the surface went once all round the circle: 2πr = 4π cm ≈ 12.57 cm. So\n\n<span class="formula">M = 2πr · h = 4π cm · 5 cm = 20π cm² ≈ 62.83 cm²</span>'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Dazu kommen die beiden Kreise mit je G = πr² = 4π cm² ≈ 12,57 cm². Die ganze [[oberflaeche]]:\n\n<span class="formula">O = 2 · πr² + 2πr · h = 8π cm² + 20π cm² = 28π cm² ≈ 87,96 cm²</span>\n\nDas Netz unten zeigt die drei Teile: oben und unten die Kreise, dazwischen das Rechteck.',
        zh: '再加上两个圆，每个 G = πr² = 4π cm² ≈ 12.57 cm²。整个[[oberflaeche]]：\n\n<span class="formula">O = 2 · πr² + 2πr · h = 8π cm² + 20π cm² = 28π cm² ≈ 87.96 cm²</span>\n\n下面的展开图显示了三部分：上下两个圆，中间是长方形。',
        en: 'Add the two circles with G = πr² = 4π cm² ≈ 12.57 cm² each. The whole [[oberflaeche]]:\n\n<span class="formula">S = 2 · πr² + 2πr · h = 8π cm² + 20π cm² = 28π cm² ≈ 87.96 cm²</span>\n\nThe net below shows the three parts: the circles at top and bottom, the rectangle in between.'
      }
    },
    {
      type: 'predict',
      sim: { t: 0, info: false, locked: ['r', 'h', 'unroll'] },
      text: {
        de: 'Zwei Dosen fassen beide 8π cm³ ≈ 25 cm³: eine schlanke (r = 1 cm, h = 8 cm) und eine breite (r = 2 cm, h = 2 cm). Für welche braucht man mehr Blech?',
        zh: '两个罐子的容积都是 8π cm³ ≈ 25 cm³：一个细高（r = 1 cm，h = 8 cm），一个矮胖（r = 2 cm，h = 2 cm）。哪个需要的铁皮更多？',
        en: 'Two tins both hold 8π cm³ ≈ 25 cm³: a slim one (r = 1 cm, h = 8 cm) and a wide one (r = 2 cm, h = 2 cm). Which needs more tin plate?'
      },
      options: [
        { de: 'für die breite', zh: '矮胖的', en: 'the wide one' },
        { de: 'für die schlanke', zh: '细高的', en: 'the slim one' },
        { de: 'für beide gleich viel – sie fassen ja gleich viel', zh: '一样多——它们装的东西一样多嘛', en: 'the same for both – they hold the same amount' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { info: true, locked: [] },
      text: {
        de: 'Stelle nacheinander beide Dosen ein (r = 1, h = 8 und r = 2, h = 2) und vergleiche ihre Oberflächen.',
        zh: '依次调出这两个罐子（r = 1，h = 8 和 r = 2，h = 2），比较它们的表面积。',
        en: 'Set up both tins in turn (r = 1, h = 8 and r = 2, h = 2) and compare their surface areas.'
      },
      goal: s => s.seen.includes('dims|1|8') && s.seen.includes('dims|2|2'),
      done: {
        de: 'Schlanke Dose: O = 2π + 16π = 18π cm² ≈ 56,5 cm². Breite Dose: O = 8π + 8π = 16π cm² ≈ 50,3 cm². Die schlanke braucht mehr Blech. Bei festem Volumen braucht eine Dose am wenigsten Material, wenn sie so hoch wie breit ist (h = 2r) – viele Dosen sind trotzdem schlanker, weil sie besser in der Hand liegen.',
        zh: '细高的罐子：O = 2π + 16π = 18π cm² ≈ 56.5 cm²。矮胖的罐子：O = 8π + 8π = 16π cm² ≈ 50.3 cm²。细高的需要更多铁皮。体积固定时，高和直径一样（h = 2r）的罐子最省材料——不过很多罐子还是做得细一些，因为拿在手里更方便。',
        en: 'Slim tin: S = 2π + 16π = 18π cm² ≈ 56.5 cm². Wide tin: S = 8π + 8π = 16π cm² ≈ 50.3 cm². The slim one needs more tin plate. For a fixed volume, a tin that is as high as it is wide (h = 2r) uses the least material – yet many tins are slimmer because they sit better in the hand.'
      }
    },
    {
      type: 'explain',
      sim: { r: 2, h: 5, t: 0, info: true, locked: [] },
      text: {
        de: 'Das Volumen bekommt man wie beim Prisma: Grundfläche mal Höhe – man stapelt h Schichten von je πr² cm³ übereinander:\n\n<span class="formula">V = πr² · h</span>\n\nFür unsere Dose: V = 4π cm² · 5 cm = 20π cm³ ≈ 62,83 cm³.',
        zh: '体积和棱柱一样求：底面积乘高——相当于把 h 层、每层 πr² cm³ 叠起来：\n\n<span class="formula">V = πr² · h</span>\n\n我们的罐子：V = 4π cm² × 5 cm = 20π cm³ ≈ 62.83 cm³。',
        en: 'The volume works as for a prism: base times height – you stack h layers of πr² cm³ each:\n\n<span class="formula">V = πr² · h</span>\n\nFor our tin: V = 4π cm² · 5 cm = 20π cm³ ≈ 62.83 cm³.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie groß ist die Mantelfläche eines Zylinders mit r = 3 cm und h = 10 cm?', zh: 'r = 3 cm、h = 10 cm 的圆柱，侧面积是多少？', en: 'What is the lateral surface of a cylinder with r = 3 cm and h = 10 cm?' },
          options: [{ de: '≈ 94,2 cm²', zh: '≈ 94.2 cm²', en: '≈ 94.2 cm²' }, { de: '≈ 282,7 cm²', zh: '≈ 282.7 cm²', en: '≈ 282.7 cm²' }, { de: '≈ 188,5 cm²', zh: '≈ 188.5 cm²', en: '≈ 188.5 cm²' }],
          answer: 2,
          explain: { de: 'M = 2π · 3 cm · 10 cm = 60π cm² ≈ 188,5 cm².', zh: 'M = 2π × 3 cm × 10 cm = 60π cm² ≈ 188.5 cm²。', en: 'M = 2π · 3 cm · 10 cm = 60π cm² ≈ 188.5 cm².' }
        },
        {
          q: { de: 'Und sein Volumen?', zh: '它的体积呢？', en: 'And its volume?' },
          options: [{ de: '≈ 282,7 cm³', zh: '≈ 282.7 cm³', en: '≈ 282.7 cm³' }, { de: '≈ 188,5 cm³', zh: '≈ 188.5 cm³', en: '≈ 188.5 cm³' }, { de: '≈ 94,2 cm³', zh: '≈ 94.2 cm³', en: '≈ 94.2 cm³' }],
          answer: 0,
          explain: { de: 'V = π · 9 cm² · 10 cm = 90π cm³ ≈ 282,7 cm³. (94,2 cm³ wäre der Kegel mit gleicher Grundfläche und Höhe.)', zh: 'V = π × 9 cm² × 10 cm = 90π cm³ ≈ 282.7 cm³。（94.2 cm³ 是同底等高的圆锥。）', en: 'V = π · 9 cm² · 10 cm = 90π cm³ ≈ 282.7 cm³. (94.2 cm³ would be the cone with the same base and height.)' }
        },
        {
          q: { de: 'Man verdoppelt den Radius einer Dose, die Höhe bleibt gleich. Was passiert mit dem Volumen?', zh: '把罐子的半径加倍，高不变。体积会怎样？', en: 'You double the radius of a tin and keep the height. What happens to the volume?' },
          options: [{ de: 'Es verdoppelt sich.', zh: '变成 2 倍。', en: 'It doubles.' }, { de: 'Es wird 4-mal so groß.', zh: '变成 4 倍。', en: 'It becomes 4 times as large.' }, { de: 'Es wird 8-mal so groß.', zh: '变成 8 倍。', en: 'It becomes 8 times as large.' }],
          answer: 1,
          explain: { de: 'Der Radius steht im Quadrat: π(2r)² · h = 4 · πr² · h.', zh: '半径是平方的：π(2r)² · h = 4 · πr² · h。', en: 'The radius is squared: π(2r)² · h = 4 · πr² · h.' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Abgewickelt ist die [[mantelflaeche]] ein Rechteck: Breite 2πr (Kreisumfang), Höhe h → M = 2πr · h.</li><li>Grund- und Deckfläche: je G = πr².</li><li>[[oberflaeche]]: O = 2πr² + 2πr · h.</li><li>Volumen: V = πr² · h.</li></ul>',
        zh: '**小结**\n\n<ul><li>展开后的[[mantelflaeche]]是长方形：宽 2πr（圆周长），高 h → M = 2πr · h。</li><li>底面和顶面：各为 G = πr²。</li><li>[[oberflaeche]]：O = 2πr² + 2πr · h。</li><li>体积：V = πr² · h。</li></ul>',
        en: '**Summary**\n\n<ul><li>Unrolled, the [[mantelflaeche]] is a rectangle: width 2πr (the circumference), height h → M = 2πr · h.</li><li>Bottom and lid: G = πr² each.</li><li>[[oberflaeche]]: S = 2πr² + 2πr · h.</li><li>Volume: V = πr² · h.</li></ul>'
      }
    }
  ]
});
