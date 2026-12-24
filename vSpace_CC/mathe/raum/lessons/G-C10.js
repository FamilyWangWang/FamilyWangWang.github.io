/* G-C10 · Die Oberfläche der Kugel / 球的表面积 / The surface of a sphere */
Lab.lesson({
  id: 'G-C10',
  requires: [{ src: 'sims/hatbox3d.js', module: true }],
  sim: () => Sims.hatbox3d({ mode: 'zone' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'zone', a: -0.3, h: 0.6, hide: true, reset: true, locked: ['mode', 'a', 'h'] },
      text: {
        de: 'Eine Kugel mit Radius r steckt genau in einem Zylinder: gleicher Radius r, Höhe 2r. Diese Figur soll sich Archimedes für seinen Grabstein gewünscht haben.\n\nWir schneiden beide mit zwei waagrechten Ebenen im Abstand h. Aus der Kugel wird eine **Kugelzone** (orange), aus dem Zylinder ein **Band** (blau).',
        zh: '一个半径为 r 的球正好装在一个圆柱里：半径同为 r，高 2r。据说阿基米德希望把这个图形刻在自己的墓碑上。\n\n我们用两个相距 h 的水平面同时去截它们。从球上截下一条**球带**（橙色），从圆柱上截下一条**圆柱带**（蓝色）。',
        en: 'A sphere of radius r fits exactly inside a cylinder: same radius r, height 2r. Archimedes is said to have wished for this figure on his tombstone.\n\nWe cut both with two horizontal planes a distance h apart. From the sphere we get a **spherical zone** (orange), from the cylinder a **band** (blue).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'zone', a: -0.3, h: 0.6, hide: true, locked: ['mode', 'a', 'h'] },
      text: {
        de: 'Wir lassen die Höhe h gleich und schieben den Streifen einmal an den Äquator und einmal ganz nach oben an den Pol. Wo ist die Fläche der Kugelzone größer?',
        zh: '保持高度 h 不变，把这条带一次放在赤道，一次推到最上面的极点处。哪里的球带面积更大？',
        en: 'We keep the height h the same and move the slab once to the equator and once right up to the pole. Where is the area of the spherical zone larger?'
      },
      options: [
        { de: 'Am Äquator – dort ist die Kugel am breitesten.', zh: '赤道处——那里球最宽。', en: 'At the equator – that is where the sphere is widest.' },
        { de: 'Am Pol – dort ist die Kugel am steilsten gekrümmt.', zh: '极点处——那里球面弯得最厉害。', en: 'At the pole – that is where the sphere curves most steeply.' },
        { de: 'Beide sind gleich groß.', zh: '两个一样大。', en: 'Both are equally large.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mode: 'zone', a: -0.3, h: 0.6, hide: false, locked: ['mode', 'h'] },
      text: {
        de: 'Schiebe den Streifen an mindestens drei verschiedene Stellen – auch ganz nach oben. Vergleiche Kugelzone und Zylinderband.',
        zh: '把这条带推到至少三个不同的位置——也推到最上面。比较球带和圆柱带。',
        en: 'Move the slab to at least three different places – including right to the top. Compare the spherical zone and the cylinder band.'
      },
      goal: s => s.seen.includes('same-h'),
      done: {
        de: 'Erstaunlich: Die Kugelzone hat **überall** dieselbe Fläche – und genau so viel wie das Zylinderband: **2π · r · h**. Am Pol sind die Kreise kleiner, dafür liegt die Kugelfläche dort flacher: Bei gleicher Höhe h ist die Zone, entlang der Kugel gemessen, breiter.',
        zh: '真奇妙：球带在**任何位置**面积都一样——而且正好等于圆柱带：**2π · r · h**。在极点附近圆更小，但那里的球面更平缓：高度 h 相同时，沿球面量，球带更宽。',
        en: 'Amazing: the spherical zone has the same area **everywhere** – exactly as much as the cylinder band: **2π · r · h**. Near the pole the circles are smaller, but the surface is less steep there: for the same height h the zone is wider when measured along the sphere.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'patch', lat: 0, hide: false, locked: ['mode'] },
      text: {
        de: 'Warum ist das so? Ein kleiner Fleck auf der Kugel wird waagrecht nach außen auf den Zylinder projiziert. Vergleiche jeweils den Fleck auf der Kugel mit seinem Bild auf dem Zylinder: einmal am Äquator und einmal weit oben (φ ≥ 60°).',
        zh: '为什么会这样？把球面上的一小块沿水平方向向外投影到圆柱面上。把球面上的小块和它在圆柱面上的像作比较：先在赤道处，再在很高处（φ ≥ 60°）。',
        en: 'Why is that? A small patch on the sphere is projected horizontally outwards onto the cylinder. Compare the patch on the sphere with its image on the cylinder: once at the equator and once far up (φ ≥ 60°).'
      },
      goal: s => s.seen.includes('patch-eq') && s.seen.includes('patch-high'),
      done: {
        de: 'Weit oben ist der Kugelfleck **schmaler** (die Breitenkreise werden kürzer, Faktor cos φ), aber auf dem Zylinder wird er **flacher** (die Kugel ist dort schräg, Faktor cos φ). Beide Effekte heben sich genau auf – der Fleck und sein Bild sind gleich groß.',
        zh: '在高处，球面上的小块变**窄**了（纬线圈变短，乘以 cos φ），但投到圆柱面上它变**矮**了（那里球面是斜的，也乘以 cos φ）。两个效应正好抵消——小块和它的像面积相等。',
        en: 'Far up the sphere patch is **narrower** (the circles of latitude get shorter, factor cos φ), but on the cylinder it becomes **lower** (the sphere is slanted there, factor cos φ). The two effects cancel exactly – the patch and its image have equal areas.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'zone', a: -0.3, h: 0.6, hide: true, locked: ['mode', 'a', 'h'] },
      text: {
        de: 'Jetzt soll der Streifen die ganze Kugel umfassen: h = 2r. Wie groß ist also die Oberfläche der Kugel?',
        zh: '现在让这条带包住整个球：h = 2r。那么球的表面积是多少？',
        en: 'Now the slab is to cover the whole sphere: h = 2r. So how large is the surface of the sphere?'
      },
      options: [
        { de: '2 · π · r²', zh: '2 · π · r²', en: '2 · π · r²' },
        { de: '4 · π · r²', zh: '4 · π · r²', en: '4 · π · r²' },
        { de: '4/3 · π · r²', zh: '4/3 · π · r²', en: '4/3 · π · r²' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'zone', a: -0.3, h: 0.6, hide: false, locked: ['mode'] },
      text: {
        de: 'Mach den Streifen so hoch wie die ganze Kugel.',
        zh: '把这条带拉到和整个球一样高。',
        en: 'Make the slab as high as the whole sphere.'
      },
      goal: s => s.seen.includes('whole'),
      done: {
        de: 'O = 2π · r · 2r = **4 · π · r²** – genau so groß wie der Mantel des Zylinders, und genau **4 Kreisflächen** π r². Schält man eine Orange, bedeckt die Schale tatsächlich etwa vier Kreise vom Radius der Orange.',
        zh: 'O = 2π · r · 2r = **4 · π · r²**——正好等于圆柱的侧面积，也正好是 **4 个圆面积** π r²。剥一个橙子，橙子皮真的大约能铺满四个和橙子半径一样的圆。',
        en: 'A = 2π · r · 2r = **4 · π · r²** – exactly as large as the curved surface of the cylinder, and exactly **4 circle areas** π r². If you peel an orange, the peel really covers about four circles with the radius of the orange.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Die Erde ist ungefähr eine Kugel mit r ≈ 6370 km. Wie groß ist ihre Oberfläche ungefähr?', zh: '地球大约是一个半径 r ≈ 6370 km 的球。它的表面积大约是多少？', en: 'The Earth is roughly a sphere with r ≈ 6370 km. About how large is its surface?' },
          options: [{ de: 'etwa 127 Millionen km²', zh: '约 1.27 亿 km²', en: 'about 127 million km²' }, { de: 'etwa 255 Millionen km²', zh: '约 2.55 亿 km²', en: 'about 255 million km²' }, { de: 'etwa 510 Millionen km²', zh: '约 5.1 亿 km²', en: 'about 510 million km²' }],
          answer: 2,
          explain: { de: '4 · π · 6370² ≈ 4 · 3,14 · 40,6 Mio. ≈ 510 Mio. km². (127 Mio. wäre nur ein Großkreis π r², 255 Mio. die halbe Kugel.)', zh: '4 × π × 6370² ≈ 4 × 3.14 × 4060 万 ≈ 5.1 亿 km²。（1.27 亿只是一个大圆 π r²，2.55 亿是半个球面。）', en: '4 · π · 6370² ≈ 4 · 3.14 · 40.6 million ≈ 510 million km². (127 million would be just one great circle π r², 255 million half the sphere.)' }
        },
        {
          q: { de: 'Welcher Anteil der Erdoberfläche liegt nördlich des 30. Breitengrads Nord?', zh: '地球表面有多大比例位于北纬 30° 以北？', en: 'What fraction of the Earth’s surface lies north of latitude 30° N?' },
          options: [{ de: '1/6', zh: '1/6', en: '1/6' }, { de: '1/4', zh: '1/4', en: '1/4' }, { de: '1/3', zh: '1/3', en: '1/3' }],
          answer: 1,
          explain: { de: 'Der 30. Breitengrad liegt in der Höhe r · sin 30° = r/2. Die Kappe darüber ist also h = r/2 hoch: 2π · r · r/2 = π r² – ein Viertel von 4π r².', zh: '北纬 30° 的高度是 r · sin 30° = r/2。所以上面那顶"帽子"高 h = r/2：2π · r · r/2 = π r²——是 4π r² 的四分之一。', en: 'Latitude 30° lies at height r · sin 30° = r/2. So the cap above it is h = r/2 high: 2π · r · r/2 = π r² – a quarter of 4π r².' }
        },
        {
          q: { de: 'Ein Ball hat den doppelten Radius eines anderen. Wie viel Leder braucht man für seine Hülle?', zh: '一个球的半径是另一个的两倍。做它的外皮需要多少皮革？', en: 'One ball has twice the radius of another. How much leather is needed for its cover?' },
          options: [{ de: 'doppelt so viel', zh: '两倍', en: 'twice as much' }, { de: 'viermal so viel', zh: '四倍', en: 'four times as much' }, { de: 'achtmal so viel', zh: '八倍', en: 'eight times as much' }],
          answer: 1,
          explain: { de: '4π · (2r)² = 4 · 4π r² – die Oberfläche wächst mit dem Quadrat des Radius.', zh: '4π · (2r)² = 4 × 4π r²——表面积随半径的平方增长。', en: '4π · (2r)² = 4 · 4π r² – the surface grows with the square of the radius.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'zone', a: -1, h: 2, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Kugelzone der Höhe h: A = 2π · r · h – egal, wo sie liegt (Archimedes).</li><li>Grund: Weiter oben ist ein Fleck auf der Kugel schmaler und sein Bild auf dem Zylinder flacher, beides um denselben Faktor.</li><li>Ganze [[kugel]]: O = 4 · π · r² = Mantel des umhüllenden Zylinders = 4 Kreisflächen.</li></ul>',
        zh: '**小结**\n\n<ul><li>高为 h 的球带：A = 2π · r · h——不管它在哪里（阿基米德）。</li><li>原因：越往上，球面上的小块越窄，它在圆柱面上的像越矮，两者的倍数相同。</li><li>整个[[kugel]]：O = 4 · π · r² = 外切圆柱的侧面积 = 4 个圆面积。</li></ul>',
        en: '**Summary**\n\n<ul><li>Spherical zone of height h: A = 2π · r · h – no matter where it lies (Archimedes).</li><li>Reason: further up a patch on the sphere is narrower and its image on the cylinder is lower, both by the same factor.</li><li>Whole [[kugel]]: A = 4 · π · r² = curved surface of the enclosing cylinder = 4 circle areas.</li></ul>'
      }
    }
  ]
});
