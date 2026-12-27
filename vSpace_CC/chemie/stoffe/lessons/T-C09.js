/* T-C09 · Nano: kleine Teilchen, riesige Oberfläche / 纳米：微小的粒子，巨大的表面 / Nano: small particles, huge surface */
Lab.lesson({
  id: 'T-C09',
  requires: [{ src: 'sims/nano3d.js', module: true }],
  sim: () => Sims.nano3d({ mode: 'teilen' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'teilen', k: 0, reset: true, locked: ['k'] },
      text: {
        de: 'Ein Goldwürfel mit 1 cm Kantenlänge hat sechs Flächen zu je 1 cm². Seine [[oberflaeche]] beträgt 6 cm², so viel wie eine Briefmarke.\n\nNun zerschneiden wir ihn in Gedanken in immer kleinere Würfel. Gold geht dabei nicht verloren: Das Volumen bleibt zusammen 1 cm³.',
        zh: '一个棱长 1 cm 的金立方体有六个面，每个 1 cm²。它的[[oberflaeche]]是 6 cm²，和一张邮票差不多。\n\n现在我们在想象中把它切成越来越小的立方体。金不会减少：总体积始终是 1 cm³。',
        en: 'A gold cube with an edge of 1 cm has six faces of 1 cm² each. Its [[oberflaeche]] is 6 cm², as much as a postage stamp.\n\nNow in our minds we cut it into smaller and smaller cubes. No gold is lost: the volume stays 1 cm³ altogether.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'teilen', k: 0, hide: true, locked: ['k'] },
      text: {
        de: 'Man schneidet den Würfel in 1000 Würfel mit 1 mm Kantenlänge. Wie groß ist die gesamte Oberfläche?',
        zh: '把它切成 1000 个棱长 1 mm 的小立方体。总表面积是多少？',
        en: 'You cut the cube into 1000 cubes with an edge of 1 mm. How large is the total surface?'
      },
      options: [
        { de: '60 cm², das Zehnfache', zh: '60 cm²，十倍', en: '60 cm², ten times as much' },
        { de: '6 cm², denn es ist gleich viel Gold', zh: '6 cm²，因为金的量相同', en: '6 cm², because it is the same amount of gold' },
        { de: '6000 cm², das Tausendfache', zh: '6000 cm²，一千倍', en: '6000 cm², a thousand times as much' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'teilen', k: 0, reset: true, locked: [] },
      text: { de: 'Teile weiter, bis die Stücke nur noch 10 nm groß sind.', zh: '继续分割，直到每块只有 10 nm。', en: 'Go on dividing until the pieces are only 10 nm in size.' },
      goal: s => s.seen.includes('k:6'),
      done: {
        de: '600 m² aus einem einzigen Kubikzentimeter! Bei jedem Schritt wird die Kante zehnmal kleiner und die Oberfläche zehnmal größer.',
        zh: '仅仅一立方厘米就有 600 m²！每一步棱长缩小到十分之一，表面积增大到十倍。',
        en: '600 m² from a single cubic centimetre! At each step the edge gets ten times smaller and the surface ten times larger.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'atome', n: 10, locked: ['n'] },
      text: {
        de: 'Teilchen zwischen etwa 1 nm und 100 nm nennt man [[nanoteilchen|Nanoteilchen]]. Ein Nanometer ist ein Millionstel Millimeter.\n\nHier siehst du ein winziges Teilchen aus einzelnen Atomen, vorn aufgeschnitten. Rote Atome liegen außen, blaue innen. Nur die äußeren können mit anderen Stoffen in Berührung kommen.',
        zh: '大小在约 1 nm 到 100 nm 之间的粒子叫[[nanoteilchen]]。1 纳米是百万分之一毫米。\n\n这里是一个由单个原子组成的微小粒子，前面切开了一角。红色原子在表面，蓝色的在内部。只有表面的原子能接触别的物质。',
        en: 'Particles between about 1 nm and 100 nm are called [[nanoteilchen|nanoparticles]]. A nanometre is a millionth of a millimetre.\n\nHere you see a tiny particle made of single atoms, cut open at the front. Red atoms are outside, blue ones inside. Only the outer ones can touch other substances.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'atome', n: 20, hide: true, locked: ['n'] },
      text: {
        de: 'Bei 20 Atomen entlang der Kante liegen etwa 27 % der Atome an der Oberfläche. Wie ist es bei nur 3 Atomen entlang der Kante?',
        zh: '沿棱有 20 个原子时，约 27 % 的原子在表面。如果沿棱只有 3 个原子呢？',
        en: 'With 20 atoms along the edge about 27% of the atoms are at the surface. What about only 3 atoms along the edge?'
      },
      options: [
        { de: 'weniger als 27 %', zh: '少于 27 %', en: 'less than 27%' },
        { de: 'etwa die Hälfte', zh: '大约一半', en: 'about half' },
        { de: 'fast alle', zh: '几乎全部', en: 'almost all' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mode: 'atome', n: 20, reset: true, locked: [] },
      text: {
        de: 'Vergleiche die Teilchen mit 20, 10, 5 und 3 Atomen entlang der Kante.',
        zh: '比较沿棱有 20、10、5 和 3 个原子的粒子。',
        en: 'Compare the particles with 20, 10, 5 and 3 atoms along the edge.'
      },
      goal: s => [20, 10, 5, 3].every(n => s.seen.includes('n:' + n)),
      done: {
        de: '27 %, 49 %, 78 % und 96 %. Bei 3 · 3 · 3 = 27 Atomen liegt nur ein einziges innen.',
        zh: '27 %、49 %、78 % 和 96 %。3 · 3 · 3 = 27 个原子中，只有一个在内部。',
        en: '27%, 49%, 78% and 96%. Of 3 · 3 · 3 = 27 atoms only a single one is inside.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Man halbiert die Kantenlänge aller Würfel, die Gesamtmenge bleibt gleich. Die gesamte Oberfläche …',
            zh: '把所有小立方体的棱长减半，总量不变。总表面积……',
            en: 'You halve the edge length of all cubes, the total amount stays the same. The total surface …'
          },
          options: [
            { de: 'halbiert sich.', zh: '减半。', en: 'halves.' },
            { de: 'verdoppelt sich.', zh: '变成两倍。', en: 'doubles.' },
            { de: 'verachtfacht sich.', zh: '变成八倍。', en: 'becomes eight times as large.' }
          ],
          answer: 1,
          explain: {
            de: 'Achtmal so viele Würfel, jeder mit einem Viertel der Oberfläche: 8 : 4 = 2.',
            zh: '小立方体数是八倍，每个的表面积是四分之一：8 ÷ 4 = 2。',
            en: 'Eight times as many cubes, each with a quarter of the surface: 8 ÷ 4 = 2.'
          }
        },
        {
          q: {
            de: 'Warum glüht feine Stahlwolle in der Flamme durch, ein Nagel aber nicht?',
            zh: '为什么细钢丝绒在火焰中会烧起来，铁钉却不会？',
            en: 'Why does fine steel wool burn in a flame but a nail does not?'
          },
          options: [
            { de: 'Stahlwolle hat pro Gramm viel mehr Oberfläche.', zh: '每克钢丝绒的表面积大得多。', en: 'Steel wool has far more surface per gram.' },
            { de: 'Stahlwolle ist ein anderes Element.', zh: '钢丝绒是另一种元素。', en: 'Steel wool is a different element.' },
            { de: 'Der Nagel enthält keinen Brennstoff.', zh: '铁钉不含可燃物。', en: 'The nail contains no fuel.' }
          ],
          answer: 0,
          explain: {
            de: 'Sauerstoff erreicht viel mehr Atome zugleich, und die Wärme verteilt sich auf weniger Metall.',
            zh: '氧气能同时接触多得多的原子，而且热量只分给很少的金属。',
            en: 'Oxygen reaches many more atoms at once, and the heat is spread over less metal.'
          }
        },
        {
          q: { de: 'Ein Nanometer ist …', zh: '1 纳米是……', en: 'A nanometre is …' },
          options: [
            { de: 'ein Tausendstel Millimeter.', zh: '千分之一毫米。', en: 'a thousandth of a millimetre.' },
            { de: 'so groß wie ein einzelnes Atom.', zh: '和单个原子一样大。', en: 'the size of a single atom.' },
            { de: 'ein Milliardstel Meter.', zh: '十亿分之一米。', en: 'a billionth of a metre.' }
          ],
          answer: 2,
          explain: {
            de: 'Ein Tausendstel Millimeter ist ein Mikrometer. In einen Nanometer passen einige Atome nebeneinander.',
            zh: '千分之一毫米是微米。1 纳米里能并排放下几个原子。',
            en: 'A thousandth of a millimetre is a micrometre. A few atoms fit side by side into a nanometre.'
          }
        }
      ]
    }
  ]
});
