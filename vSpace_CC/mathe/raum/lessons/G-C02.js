/* G-C02 · Pyramide und Kegel: das Drittel / 棱锥和圆锥：三分之一 / Pyramid and cone: the one third */
const LOCK_ALL = ['mode', 'k', 'fill', 'pour', 'empty'];
Lab.lesson({
  id: 'G-C02',
  requires: ['sims/fill.js', { src: 'sims/fill3d.js', module: true }],
  sim: () => Sims.fill3d({ mode: 'pyr', modes: ['pyr'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'pyr', modes: ['pyr'], k: 1, ks: [1], reset: true, locked: LOCK_ALL },
      text: {
        de: 'Rechts steht ein gläsernes [[prisma_k]] mit quadratischer [[grundflaeche]]: 6 cm × 6 cm, also G = 36 cm², und der [[koerperhoehe]] h = 10 cm. Sein Volumen kennst du:\n\n<span class="formula">V = G · h = 36 cm² · 10 cm = 360 cm³</span>\n\nLinks hängt eine hohle [[pyramide]] mit **derselben Grundfläche und derselben Höhe**, unten offen. Damit man sie füllen kann, steht sie auf dem Kopf in einem Halter unter dem Wasserhahn.',
        zh: '右边是一个玻璃[[prisma_k]]，[[grundflaeche|底面]]是正方形：6 cm × 6 cm，即 G = 36 cm²，[[koerperhoehe]] h = 10 cm。它的体积你已经会算：\n\n<span class="formula">V = G · h = 36 cm² · 10 cm = 360 cm³</span>\n\n左边是一个空心的[[pyramide]]，**底面和高都与棱柱相同**，底面是敞开的。为了能往里灌水，它倒立在水龙头下的支架上。',
        en: 'On the right stands a glass [[prisma_k]] with a square [[grundflaeche]]: 6 cm × 6 cm, so G = 36 cm², and the [[koerperhoehe]] h = 10 cm. You know its volume:\n\n<span class="formula">V = G · h = 36 cm² · 10 cm = 360 cm³</span>\n\nOn the left hangs a hollow [[pyramide]] with **the same base and the same height**, open at the base. So that it can be filled, it stands upside down in a holder under the tap.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man füllt die Pyramide randvoll und schüttet das Wasser ins Prisma, immer wieder. Wie oft muss man umschütten, bis das Prisma genau voll ist?',
        zh: '把棱锥灌满水，再倒进棱柱里，一次又一次。要倒几次，棱柱才正好装满？',
        en: 'You fill the pyramid to the brim and pour the water into the prism, again and again. How many times must you pour until the prism is exactly full?'
      },
      options: [
        { de: '2-mal', zh: '2 次', en: '2 times' },
        { de: '3-mal', zh: '3 次', en: '3 times' },
        { de: '4-mal', zh: '4 次', en: '4 times' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'k'] },
      text: {
        de: 'Probiere es aus: **Füllen**, dann **Umschütten** – so lange, bis das Prisma voll ist.',
        zh: '试一试：先**灌满**，再**倒进去**——一直到棱柱装满为止。',
        en: 'Try it: **Fill**, then **Pour in** – until the prism is full.'
      },
      goal: s => s.seen.includes('full|pyr|1'),
      done: {
        de: 'Genau dreimal. Die Pyramide fasst also ein Drittel des Prismas: 360 cm³ : 3 = 120 cm³. Das gilt für jede Pyramide:\n\n<span class="formula">V<sub>Pyramide</sub> = ⅓ · G · h</span>',
        zh: '正好三次。所以棱锥的容积是棱柱的三分之一：360 cm³ ÷ 3 = 120 cm³。这对任何棱锥都成立：\n\n<span class="formula">V<sub>棱锥</sub> = ⅓ · G · h</span>',
        en: 'Exactly three times. So the pyramid holds one third of the prism: 360 cm³ ÷ 3 = 120 cm³. This holds for every pyramid:\n\n<span class="formula">V<sub>pyramid</sub> = ⅓ · G · h</span>'
      }
    },
    {
      type: 'task',
      sim: { mode: 'cone', modes: ['pyr', 'cone'], k: 1, ks: [1], locked: ['k'] },
      text: {
        de: 'Gilt das auch für runde Körper? Jetzt stehen da ein [[zylinder]] (Radius r = 3 cm, h = 10 cm) und ein [[kegel]] mit gleichem Radius und gleicher Höhe. Fülle den Zylinder mit dem Kegel.',
        zh: '圆形的立体也是这样吗？现在换成一个[[zylinder]]（半径 r = 3 cm，h = 10 cm）和一个半径、高都相同的[[kegel]]。用圆锥把圆柱灌满。',
        en: 'Does this also hold for round solids? Now there is a [[zylinder]] (radius r = 3 cm, h = 10 cm) and a [[kegel]] with the same radius and the same height. Fill the cylinder using the cone.'
      },
      goal: s => s.seen.includes('full|cone|1'),
      done: {
        de: 'Wieder genau dreimal. Der Zylinder fasst V = π · r² · h = π · 9 cm² · 10 cm ≈ 282,7 cm³, der Kegel ein Drittel davon, ≈ 94,2 cm³:\n\n<span class="formula">V<sub>Kegel</sub> = ⅓ · G · h = ⅓ · π · r² · h</span>',
        zh: '又是正好三次。圆柱的体积 V = π · r² · h = π · 9 cm² · 10 cm ≈ 282.7 cm³，圆锥是它的三分之一，约 94.2 cm³：\n\n<span class="formula">V<sub>圆锥</sub> = ⅓ · G · h = ⅓ · π · r² · h</span>',
        en: 'Again exactly three times. The cylinder holds V = π · r² · h = π · 9 cm² · 10 cm ≈ 282.7 cm³, the cone one third of that, ≈ 94.2 cm³:\n\n<span class="formula">V<sub>cone</sub> = ⅓ · G · h = ⅓ · π · r² · h</span>'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cone', modes: ['cone'], k: 0.5, ks: [1, 0.5], locked: LOCK_ALL },
      text: {
        de: 'Jetzt hängt dort ein Kegel mit **derselben Grundfläche**, aber nur **halb so hoch** (5 cm) wie der Zylinder. Wie oft muss man ihn umschütten, bis der Zylinder voll ist?',
        zh: '现在挂着的圆锥**底面相同**，但只有圆柱的**一半高**（5 cm）。要倒几次，圆柱才装满？',
        en: 'Now the cone has **the same base** but is only **half as high** (5 cm) as the cylinder. How many times must you pour it until the cylinder is full?'
      },
      options: [
        { de: '3-mal', zh: '3 次', en: '3 times' },
        { de: '9-mal', zh: '9 次', en: '9 times' },
        { de: '6-mal', zh: '6 次', en: '6 times' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['mode'] },
      text: {
        de: 'Prüfe es: Fülle den Zylinder mit dem halb so hohen Kegel.',
        zh: '检验一下：用一半高的圆锥把圆柱灌满。',
        en: 'Check it: fill the cylinder using the half-height cone.'
      },
      goal: s => s.seen.includes('full|cone|0.5'),
      done: {
        de: 'Sechsmal. Der halb so hohe Kegel hat V = ⅓ · G · (h/2) = ⅙ · G · h. Bei gleicher Grundfläche ist das Volumen proportional zur Höhe: halbe Höhe, halbes Volumen.',
        zh: '六次。一半高的圆锥体积 V = ⅓ · G · (h/2) = ⅙ · G · h。底面相同时，体积与高成正比：高减半，体积也减半。',
        en: 'Six times. The half-height cone has V = ⅓ · G · (h/2) = ⅙ · G · h. With the same base, the volume is proportional to the height: half the height, half the volume.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'pyr', modes: ['pyr', 'cone'], k: 1, ks: [1, 0.5], locked: [] },
      text: {
        de: 'Ein großes Beispiel: Die Cheops-Pyramide in Ägypten hat eine quadratische Grundfläche mit etwa 230 m Seitenlänge und war ursprünglich etwa 146 m hoch:\n\n<span class="formula">V ≈ ⅓ · (230 m)² · 146 m ≈ 2,6 Millionen m³</span>\n\nDas Umschütten zeigt das Drittel, beweist es aber nicht für jede Form. Einen Beweis lernst du später: Man zerlegt zum Beispiel einen Würfel in drei gleiche Pyramiden.',
        zh: '一个大例子：埃及的胡夫金字塔底面是边长约 230 m 的正方形，原来大约高 146 m：\n\n<span class="formula">V ≈ ⅓ · (230 m)² · 146 m ≈ 260 万 m³</span>\n\n倒水实验让我们看到了三分之一，但并不能对每一种形状都证明它。证明以后会学到：例如把一个正方体分成三个相同的棱锥。',
        en: 'A big example: the Great Pyramid of Giza has a square base with sides of about 230 m and was originally about 146 m high:\n\n<span class="formula">V ≈ ⅓ · (230 m)² · 146 m ≈ 2.6 million m³</span>\n\nPouring shows the one third, but does not prove it for every shape. You will meet a proof later: for example, a cube can be cut into three equal pyramids.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Pyramide hat eine quadratische Grundfläche mit 5 cm Seitenlänge und ist 12 cm hoch. Wie groß ist ihr Volumen?', zh: '一个棱锥的底面是边长 5 cm 的正方形，高 12 cm。它的体积是多少？', en: 'A pyramid has a square base with 5 cm sides and is 12 cm high. What is its volume?' },
          options: [{ de: '100 cm³', zh: '100 cm³', en: '100 cm³' }, { de: '300 cm³', zh: '300 cm³', en: '300 cm³' }, { de: '20 cm³', zh: '20 cm³', en: '20 cm³' }],
          answer: 0,
          explain: { de: 'G = 5 cm · 5 cm = 25 cm²; V = ⅓ · 25 cm² · 12 cm = 100 cm³. (300 cm³ wäre das Prisma.)', zh: 'G = 5 cm × 5 cm = 25 cm²；V = ⅓ × 25 cm² × 12 cm = 100 cm³。（300 cm³ 是棱柱的体积。）', en: 'G = 5 cm · 5 cm = 25 cm²; V = ⅓ · 25 cm² · 12 cm = 100 cm³. (300 cm³ would be the prism.)' }
        },
        {
          q: { de: 'Ein Kegel hat den Radius 3 cm und die Höhe 4 cm. Wie groß ist sein Volumen ungefähr?', zh: '一个圆锥的半径是 3 cm，高 4 cm。它的体积大约是多少？', en: 'A cone has radius 3 cm and height 4 cm. Roughly what is its volume?' },
          options: [{ de: '113 cm³', zh: '113 cm³', en: '113 cm³' }, { de: '37,7 cm³', zh: '37.7 cm³', en: '37.7 cm³' }, { de: '12,6 cm³', zh: '12.6 cm³', en: '12.6 cm³' }],
          answer: 1,
          explain: { de: 'V = ⅓ · π · (3 cm)² · 4 cm = 12π cm³ ≈ 37,7 cm³. (113 cm³ wäre der Zylinder.)', zh: 'V = ⅓ × π × (3 cm)² × 4 cm = 12π cm³ ≈ 37.7 cm³。（113 cm³ 是圆柱的体积。）', en: 'V = ⅓ · π · (3 cm)² · 4 cm = 12π cm³ ≈ 37.7 cm³. (113 cm³ would be the cylinder.)' }
        },
        {
          q: { de: 'Ein Würfel hat die Kantenlänge 6 cm. Eine Pyramide hat dieselbe Grundfläche (6 cm × 6 cm), ist aber 18 cm hoch. Welcher Körper hat das größere Volumen?', zh: '一个正方体的棱长是 6 cm。一个棱锥的底面与它相同（6 cm × 6 cm），但高 18 cm。哪个立体的体积更大？', en: 'A cube has edges of 6 cm. A pyramid has the same base (6 cm × 6 cm) but is 18 cm high. Which solid has the larger volume?' },
          options: [{ de: 'der Würfel', zh: '正方体', en: 'the cube' }, { de: 'die Pyramide', zh: '棱锥', en: 'the pyramid' }, { de: 'Beide sind gleich groß.', zh: '两个一样大。', en: 'Both are the same.' }],
          answer: 2,
          explain: { de: 'Würfel: 6 · 6 · 6 = 216 cm³. Pyramide: ⅓ · 36 cm² · 18 cm = 216 cm³. Dreifache Höhe gleicht das Drittel genau aus.', zh: '正方体：6 × 6 × 6 = 216 cm³。棱锥：⅓ × 36 cm² × 18 cm = 216 cm³。三倍的高正好抵消了三分之一。', en: 'Cube: 6 · 6 · 6 = 216 cm³. Pyramid: ⅓ · 36 cm² · 18 cm = 216 cm³. Three times the height exactly makes up for the one third.' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Prisma und Zylinder: V = G · h.</li><li>[[pyramide]] und [[kegel]] mit derselben [[grundflaeche]] G und derselben Höhe h fassen genau ein Drittel davon: V = ⅓ · G · h.</li><li>Kegel: G = π · r², also V = ⅓ · π · r² · h.</li><li>Bei gleicher Grundfläche ist das Volumen proportional zur Höhe.</li></ul>',
        zh: '**小结**\n\n<ul><li>棱柱和圆柱：V = G · h。</li><li>[[grundflaeche]] G 和高 h 都相同时，[[pyramide]]和[[kegel]]的容积正好是它们的三分之一：V = ⅓ · G · h。</li><li>圆锥：G = π · r²，所以 V = ⅓ · π · r² · h。</li><li>底面相同时，体积与高成正比。</li></ul>',
        en: '**Summary**\n\n<ul><li>Prism and cylinder: V = G · h.</li><li>A [[pyramide]] or [[kegel]] with the same [[grundflaeche]] G and the same height h holds exactly one third of that: V = ⅓ · G · h.</li><li>Cone: G = π · r², so V = ⅓ · π · r² · h.</li><li>With the same base, the volume is proportional to the height.</li></ul>'
      }
    }
  ]
});
