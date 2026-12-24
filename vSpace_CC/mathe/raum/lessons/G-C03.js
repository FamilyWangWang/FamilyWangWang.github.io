/* G-C03 · Die Kugel / 球 / The sphere */
const LOCK_ALL = ['mode', 'k', 'vessel', 'fill', 'pour', 'empty'];
Lab.lesson({
  id: 'G-C03',
  requires: ['sims/fill.js', { src: 'sims/fill3d.js', module: true }],
  sim: () => Sims.fill3d({ mode: 'sph', modes: ['sph'], vessel: 'half', vessels: ['half'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'sph', modes: ['sph'], vessel: 'half', vessels: ['half'], reset: true, locked: LOCK_ALL },
      text: {
        de: 'Für das Volumen einer [[kugel]] gibt es keine Einheitswürfel, die genau hineinpassen. Archimedes hat einen Trick gefunden: Er hat sie mit einem Zylinder verglichen.\n\nRechts steht ein gläserner [[zylinder]] mit dem Radius r = 3 cm und der Höhe h = 3 cm – so hoch, wie der Radius lang ist:\n\n<span class="formula">V = π · r² · h = π · 9 cm² · 3 cm = 27π cm³ ≈ 84,8 cm³</span>\n\nLinks hängt eine hohle **Halbkugel** mit demselben Radius 3 cm.',
        zh: '[[kugel]]的体积没法用正好放得进去的单位正方体来量。阿基米德找到了一个窍门：把它和圆柱比较。\n\n右边是一个玻璃[[zylinder]]，半径 r = 3 cm，高 h = 3 cm——高和半径一样长：\n\n<span class="formula">V = π · r² · h = π × 9 cm² × 3 cm = 27π cm³ ≈ 84.8 cm³</span>\n\n左边挂着一个空心的**半球**，半径也是 3 cm。',
        en: 'For the volume of a [[kugel]] there are no unit cubes that fit exactly. Archimedes found a trick: he compared it with a cylinder.\n\nOn the right stands a glass [[zylinder]] with radius r = 3 cm and height h = 3 cm – as high as the radius is long:\n\n<span class="formula">V = π · r² · h = π · 9 cm² · 3 cm = 27π cm³ ≈ 84.8 cm³</span>\n\nOn the left hangs a hollow **hemisphere** with the same radius of 3 cm.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man füllt die Halbkugel randvoll und gießt sie in den Zylinder. Welcher Teil des Zylinders wird voll?',
        zh: '把半球灌满水，再倒进圆柱。圆柱会被装满多少？',
        en: 'You fill the hemisphere to the brim and pour it into the cylinder. What fraction of the cylinder becomes full?'
      },
      options: [
        { de: 'die Hälfte', zh: '一半', en: 'half' },
        { de: 'drei Viertel', zh: '四分之三', en: 'three quarters' },
        { de: 'zwei Drittel', zh: '三分之二', en: 'two thirds' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'k', 'vessel'] },
      text: {
        de: 'Probiere es aus: Halbkugel füllen und umschütten.',
        zh: '试一试：把半球灌满，再倒进去。',
        en: 'Try it: fill the hemisphere and pour it in.'
      },
      goal: s => s.seen.includes('pour|sph|half'),
      done: {
        de: 'Der Zylinder ist genau zu **zwei Dritteln** voll (bis zur zweiten Marke). Die Halbkugel fasst also ⅔ von π · r² · r:\n\n<span class="formula">V<sub>Halbkugel</sub> = ⅔ · π · r³ = ⅔ · 27π cm³ = 18π cm³ ≈ 56,5 cm³</span>',
        zh: '圆柱正好装满了**三分之二**（到第二条刻度线）。所以半球的容积是 π · r² · r 的 ⅔：\n\n<span class="formula">V<sub>半球</sub> = ⅔ · π · r³ = ⅔ × 27π cm³ = 18π cm³ ≈ 56.5 cm³</span>',
        en: 'The cylinder is exactly **two thirds** full (up to the second mark). So the hemisphere holds ⅔ of π · r² · r:\n\n<span class="formula">V<sub>hemisphere</sub> = ⅔ · π · r³ = ⅔ · 27π cm³ = 18π cm³ ≈ 56.5 cm³</span>'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Das letzte Drittel des Zylinders ist noch leer. Welches Gefäß mit demselben Radius (3 cm) füllt es mit einer einzigen Füllung genau auf?',
        zh: '圆柱最后三分之一还空着。哪个半径同为 3 cm 的容器，只倒一次就能正好把它装满？',
        en: 'The last third of the cylinder is still empty. Which vessel with the same radius (3 cm) fills it exactly with a single filling?'
      },
      options: [
        { de: 'ein Kegel mit der Höhe 3 cm', zh: '高 3 cm 的圆锥', en: 'a cone with height 3 cm' },
        { de: 'noch eine Halbkugel', zh: '再一个半球', en: 'another hemisphere' },
        { de: 'ein Zylinder mit der Höhe 3 cm', zh: '高 3 cm 的圆柱', en: 'a cylinder with height 3 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { vessel: 'cone', vessels: ['half', 'cone'], locked: ['mode', 'k', 'empty'] },
      text: {
        de: 'Jetzt hängt ein Kegel (r = 3 cm, h = 3 cm) im Halter. Fülle ihn und gieße ihn in den Zylinder.',
        zh: '现在支架上挂的是一个圆锥（r = 3 cm，h = 3 cm）。把它灌满，倒进圆柱。',
        en: 'Now a cone (r = 3 cm, h = 3 cm) hangs in the holder. Fill it and pour it into the cylinder.'
      },
      goal: s => s.seen.includes('full|sph|1') && s.seen.includes('pour|sph|cone'),
      done: {
        de: 'Genau voll! Ein Kegel fasst ein Drittel des Zylinders mit gleicher Grundfläche und Höhe (das kennst du aus G-C02). Also:\n\n<span class="formula">Halbkugel + Kegel = Zylinder</span>\n\nDer Zusammenhang zwischen Kugel und Zylinder war Archimedes so wichtig, dass er sich Kugel und Zylinder auf seinen Grabstein wünschte.',
        zh: '正好装满！底面和高都相同时，圆锥的容积是圆柱的三分之一（G-C02 里学过）。所以：\n\n<span class="formula">半球 + 圆锥 = 圆柱</span>\n\n阿基米德认为球和圆柱之间的关系非常重要，他希望在自己的墓碑上刻上球和圆柱。',
        en: 'Exactly full! A cone holds one third of the cylinder with the same base and height (you know that from G-C02). So:\n\n<span class="formula">hemisphere + cone = cylinder</span>\n\nArchimedes found the link between sphere and cylinder so important that he wanted a sphere and a cylinder on his tombstone.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Eine ganze Kugel besteht aus zwei Halbkugeln:\n\n<span class="formula">V<sub>Kugel</sub> = 2 · ⅔ · π · r³ = <b>4/3 · π · r³</b></span>\n\nFür r = 3 cm: V = 4/3 · π · 27 cm³ = 36π cm³ ≈ 113,1 cm³. Ihre Oberfläche ist übrigens O = 4 · π · r² – genau so groß wie die Mantelfläche des Zylinders, der die Kugel umschließt (r, h = 2r). Auch das hat Archimedes entdeckt.',
        zh: '一个完整的球由两个半球组成：\n\n<span class="formula">V<sub>球</sub> = 2 · ⅔ · π · r³ = <b>4/3 · π · r³</b></span>\n\nr = 3 cm 时：V = 4/3 × π × 27 cm³ = 36π cm³ ≈ 113.1 cm³。顺便说一句，球的表面积是 O = 4 · π · r²——正好等于把球包住的那个圆柱（半径 r，高 2r）的侧面积。这也是阿基米德发现的。',
        en: 'A whole sphere is made of two hemispheres:\n\n<span class="formula">V<sub>sphere</sub> = 2 · ⅔ · π · r³ = <b>4/3 · π · r³</b></span>\n\nFor r = 3 cm: V = 4/3 · π · 27 cm³ = 36π cm³ ≈ 113.1 cm³. By the way, its surface area is S = 4 · π · r² – exactly the lateral area of the cylinder that wraps round the sphere (r, h = 2r). Archimedes discovered that too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie groß ist das Volumen einer Kugel mit r = 6 cm?', zh: '半径 r = 6 cm 的球，体积是多少？', en: 'What is the volume of a sphere with r = 6 cm?' },
          options: [{ de: '≈ 905 cm³', zh: '≈ 905 cm³', en: '≈ 905 cm³' }, { de: '≈ 452 cm³', zh: '≈ 452 cm³', en: '≈ 452 cm³' }, { de: '≈ 113 cm³', zh: '≈ 113 cm³', en: '≈ 113 cm³' }],
          answer: 0,
          explain: { de: '4/3 · π · 216 cm³ = 288π cm³ ≈ 904,8 cm³. (452 cm³ wäre die Halbkugel.)', zh: '4/3 × π × 216 cm³ = 288π cm³ ≈ 904.8 cm³。（452 cm³ 是半球。）', en: '4/3 · π · 216 cm³ = 288π cm³ ≈ 904.8 cm³. (452 cm³ would be the hemisphere.)' }
        },
        {
          q: { de: 'Ein Ball hat den doppelten Radius eines anderen. Wie viel Luft passt hinein?', zh: '一个球的半径是另一个的 2 倍。它能装多少空气？', en: 'One ball has twice the radius of another. How much air does it hold?' },
          options: [{ de: 'doppelt so viel', zh: '2 倍', en: 'twice as much' }, { de: '4-mal so viel', zh: '4 倍', en: '4 times as much' }, { de: '8-mal so viel', zh: '8 倍', en: '8 times as much' }],
          answer: 2,
          explain: { de: 'r³ wird (2r)³ = 8r³ – wie beim Würfel mit doppelter Kante.', zh: 'r³ 变成 (2r)³ = 8r³——就像棱长加倍的正方体。', en: 'r³ becomes (2r)³ = 8r³ – just like a cube with doubled edges.' }
        },
        {
          q: { de: 'In einen Zylinder (r = 3 cm, h = 6 cm) wird eine Kugel mit r = 3 cm gelegt, die genau hineinpasst. Welcher Teil des Zylinders ist dann von der Kugel ausgefüllt?', zh: '一个圆柱（r = 3 cm，h = 6 cm）里放进一个正好装得下的球（r = 3 cm）。球占了圆柱的多少？', en: 'A sphere with r = 3 cm is placed in a cylinder (r = 3 cm, h = 6 cm) that it fits exactly. What fraction of the cylinder does the sphere fill?' },
          options: [{ de: 'die Hälfte', zh: '一半', en: 'half' }, { de: 'zwei Drittel', zh: '三分之二', en: 'two thirds' }, { de: 'drei Viertel', zh: '四分之三', en: 'three quarters' }],
          answer: 1,
          explain: { de: 'Zylinder: π · 9 · 6 = 54π cm³, Kugel: 36π cm³. 36π : 54π = 2/3 – derselbe Anteil wie bei der Halbkugel.', zh: '圆柱：π × 9 × 6 = 54π cm³，球：36π cm³。36π : 54π = 2/3——和半球的比例一样。', en: 'Cylinder: π · 9 · 6 = 54π cm³, sphere: 36π cm³. 36π : 54π = 2/3 – the same fraction as with the hemisphere.' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Halbkugel + Kegel = Zylinder (gleicher Radius r, Höhe r) – Archimedes.</li><li>Halbkugel: ⅔ π r³. [[kugel]]: V = 4/3 · π · r³.</li><li>Oberfläche der Kugel: O = 4 · π · r².</li><li>Doppelter Radius → achtfaches Volumen.</li></ul>',
        zh: '**小结**\n\n<ul><li>半球 + 圆锥 = 圆柱（半径都是 r，高都是 r）——阿基米德。</li><li>半球：⅔ π r³。[[kugel]]：V = 4/3 · π · r³。</li><li>球的表面积：O = 4 · π · r²。</li><li>半径加倍 → 体积变成 8 倍。</li></ul>',
        en: '**Summary**\n\n<ul><li>hemisphere + cone = cylinder (same radius r, height r) – Archimedes.</li><li>Hemisphere: ⅔ π r³. [[kugel]]: V = 4/3 · π · r³.</li><li>Surface area of the sphere: S = 4 · π · r².</li><li>Twice the radius → eight times the volume.</li></ul>'
      }
    }
  ]
});
