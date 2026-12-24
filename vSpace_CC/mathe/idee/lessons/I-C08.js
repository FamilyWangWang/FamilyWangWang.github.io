/* I-C08 · Gabriels Horn / 加百利号角 / Gabriel's horn */
Lab.lesson({
  id: 'I-C08',
  requires: [{ src: 'sims/horn3d.js', module: true }],
  sim: () => Sims.horn3d({ mode: 'fill' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'fill', k: 0, hide: ['V', 'A'], reset: true, locked: ['mode', 'k'] },
      text: {
        de: 'Dreht man die Kurve y = 1/x (ab x = 1) um die x-Achse, entsteht ein Trichter, der immer enger wird, aber **nie aufhört** – Gabriels Horn. Das Bild ist maßstabsgetreu bis x = 32; dahinter geht es endlos weiter.\n\nWir teilen das Horn in Abschnitte, die jeweils doppelt so lang sind wie der vorige: von 1 bis 2, von 2 bis 4, von 4 bis 8 …',
        zh: '把曲线 y = 1/x（从 x = 1 开始）绕 x 轴旋转，得到一个越来越细、却**永远没有尽头**的喇叭——加百利号角。图在 x = 32 之前是按比例画的；再往后它无限延伸下去。\n\n我们把号角分成若干段，每一段都是前一段的两倍长：从 1 到 2，从 2 到 4，从 4 到 8……',
        en: 'Turn the curve y = 1/x (from x = 1) about the x-axis and you get a funnel that gets ever narrower but **never ends** – Gabriel’s horn. The picture is to scale up to x = 32; beyond that it goes on for ever.\n\nWe cut the horn into pieces, each twice as long as the one before: from 1 to 2, from 2 to 4, from 4 to 8 …'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'fill', k: 0, hide: ['V', 'A'], locked: ['mode', 'k'] },
      text: {
        de: 'Das Horn ist unendlich lang. Wie viel Farbe passt hinein (1 Längeneinheit = 1 dm, also Volumen in Litern)?',
        zh: '号角无限长。里面能装多少颜料（1 个长度单位 = 1 dm，所以体积单位是升）？',
        en: 'The horn is infinitely long. How much paint fits inside (1 unit of length = 1 dm, so volume in litres)?'
      },
      options: [
        { de: 'Unendlich viel – es ist ja unendlich lang.', zh: '无穷多——它毕竟无限长。', en: 'Infinitely much – after all, it is infinitely long.' },
        { de: 'Weniger als 4 Liter.', zh: '不到 4 升。', en: 'Less than 4 litres.' },
        { de: 'Endlich viel, aber mehr als 100 Liter.', zh: '有限，但超过 100 升。', en: 'A finite amount, but more than 100 litres.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'fill', k: 0, hide: ['A'], locked: ['mode'] },
      text: {
        de: 'Gieße Farbe hinein, Abschnitt für Abschnitt, bis alle 5 Abschnitte (bis x = 32) gefüllt sind. Beobachte die Spalte „Volumen“.',
        zh: '一段一段地灌入颜料，直到 5 段（到 x = 32）都灌满。观察"体积"一栏。',
        en: 'Pour in paint piece by piece until all 5 pieces (up to x = 32) are full. Watch the column “volume”.'
      },
      goal: s => s.mode === 'fill' && s.seen.includes('fill-5'),
      done: {
        de: 'Jeder Abschnitt ist doppelt so lang, aber nur halb so dick im Querschnitt-Radius – sein Volumen ist **die Hälfte** des vorigen: π/2, π/4, π/8 … Wie beim halbierten Würfel (siehe [[unendliche_summe]]) wächst die Summe nie über π ≈ 3,14 Liter hinaus.',
        zh: '每一段长度翻倍，截面半径却只有一半——体积是前一段的**一半**：π/2、π/4、π/8……就像对半切的正方体那样（见[[unendliche_summe]]），总和永远不会超过 π ≈ 3.14 升。',
        en: 'Each piece is twice as long, but its cross-section radius is only half – its volume is **half** the previous one: π/2, π/4, π/8 … As with the halved cube (see [[unendliche_summe]]), the total never grows beyond π ≈ 3.14 litres.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'coat', k: 0, hide: ['A'], locked: ['mode', 'k'] },
      text: {
        de: 'Jetzt soll das Horn **außen** angestrichen werden. Wie groß ist seine Oberfläche?',
        zh: '现在要把号角的**外表面**刷上颜料。它的表面积有多大？',
        en: 'Now the horn is to be painted on the **outside**. How large is its surface area?'
      },
      options: [
        { de: 'Endlich – weil auch das Volumen endlich ist.', zh: '有限——因为体积也是有限的。', en: 'Finite – because the volume is finite too.' },
        { de: 'Unendlich groß.', zh: '无穷大。', en: 'Infinitely large.' },
        { de: 'Genau 2π.', zh: '正好 2π。', en: 'Exactly 2π.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'coat', k: 0, hide: [], locked: ['mode'] },
      text: {
        de: 'Streiche das Horn Abschnitt für Abschnitt an, bis x = 32. Beobachte jetzt die Spalte „Oberfläche“.',
        zh: '一段一段地刷，一直刷到 x = 32。现在观察"表面积"一栏。',
        en: 'Paint the horn piece by piece, up to x = 32. Now watch the column “surface”.'
      },
      goal: s => s.mode === 'coat' && s.seen.includes('coat-5'),
      done: {
        de: 'Jeder Abschnitt hat fast dieselbe Oberfläche, etwa 4,36 dm² (nur die ersten etwas mehr): Er ist halb so dünn, aber doppelt so lang. Weil es unendlich viele Abschnitte gibt und keiner weniger als etwa 4,36 dm² beiträgt, wächst die Oberfläche **über jede Grenze**.',
        zh: '每一段的表面积几乎一样，大约 4.36 dm²（只有最前面几段多一点）：它细了一半，却长了一倍。因为有无穷多段，而每一段都至少贡献约 4.36 dm²，表面积会**超过任何界限**。',
        en: 'Every piece has almost the same surface, about 4.36 dm² (only the first few a bit more): it is half as thin but twice as long. Since there are infinitely many pieces and none adds less than about 4.36 dm², the surface grows **beyond every bound**.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'coat', k: 5, hide: [], locked: [] },
      text: {
        de: 'Das ist das berühmte **Maler-Paradox**: Weniger als 3,15 Liter Farbe füllen das Horn – aber keine noch so große Menge reicht, um es außen mit einer gleichmäßig dicken Schicht anzustreichen.\n\nKein Widerspruch: Eine Farbschicht der Dicke d braucht ungefähr Fläche · d an Farbe – bei unendlicher Fläche unendlich viel. Gießt man die Farbe dagegen hinein, wird die Schicht, die die Innenwand berührt, nach hinten immer dünner – irgendwann ist das Horn enger als jede feste Schichtdicke. Beim echten Malen ginge das nicht: Farbe besteht aus Molekülen, das mathematische Horn ist eine Idealisierung.',
        zh: '这就是著名的**油漆匠悖论**：不到 3.15 升颜料就能把号角灌满——可是再多的颜料也不够把它的外表面刷上一层厚度均匀的漆。\n\n这并不矛盾：厚度为 d 的漆层大约需要"面积 × d"的颜料——面积无穷大，就需要无穷多。而把颜料灌进去时，贴着内壁的那层越往后越薄——到某处号角已经比任何固定的漆层厚度还细。真正刷漆时做不到这一点：颜料由分子组成，数学上的号角是一种理想化。',
        en: 'This is the famous **painter’s paradox**: less than 3.15 litres of paint fill the horn – yet no amount at all is enough to paint its outside with an evenly thick layer.\n\nNo contradiction: a layer of thickness d needs roughly area · d of paint – infinitely much for an infinite area. When the paint is poured in, however, the layer touching the inner wall gets ever thinner further back – at some point the horn is narrower than any fixed layer thickness. Real painting could not do this: paint consists of molecules; the mathematical horn is an idealisation.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Volumen hat der Abschnitt von x = 64 bis x = 128?', zh: '从 x = 64 到 x = 128 这一段的体积是多少？', en: 'What is the volume of the piece from x = 64 to x = 128?' },
          options: [{ de: 'π/64', zh: 'π/64', en: 'π/64' }, { de: 'π/128', zh: 'π/128', en: 'π/128' }, { de: 'π/256', zh: 'π/256', en: 'π/256' }],
          answer: 1,
          explain: { de: 'Die Abschnitte haben π/2, π/4, π/8, π/16, π/32, π/64, π/128 – der von 64 bis 128 ist der siebte.', zh: '各段体积依次是 π/2、π/4、π/8、π/16、π/32、π/64、π/128——64 到 128 是第七段。', en: 'The pieces have π/2, π/4, π/8, π/16, π/32, π/64, π/128 – the one from 64 to 128 is the seventh.' }
        },
        {
          q: { de: 'Ein Horn geht nur von x = 1 bis x = 1 000 000. Wie groß ist sein Volumen?', zh: '一个号角只从 x = 1 到 x = 1 000 000。它的体积是多少？', en: 'A horn only goes from x = 1 to x = 1,000,000. What is its volume?' },
          options: [{ de: 'etwas weniger als π', zh: '比 π 小一点', en: 'a little less than π' }, { de: 'genau π', zh: '正好 π', en: 'exactly π' }, { de: 'mehr als π', zh: '大于 π', en: 'more than π' }],
          answer: 0,
          explain: { de: 'Erst das ganze, unendlich lange Horn hat das Volumen π. Jedes endliche Stück hat weniger (hier π · (1 − 1/1 000 000)).', zh: '只有整个无限长的号角体积才是 π。任何有限的一段都小于它（这里是 π · (1 − 1/1 000 000)）。', en: 'Only the whole, infinitely long horn has volume π. Every finite part has less (here π · (1 − 1/1,000,000)).' }
        },
        {
          q: { de: 'Warum wird die Oberfläche unendlich groß?', zh: '为什么表面积会变成无穷大？', en: 'Why does the surface area become infinite?' },
          options: [{ de: 'Weil das Volumen unendlich groß ist.', zh: '因为体积是无穷大。', en: 'Because the volume is infinite.' }, { de: 'Weil jeder der unendlich vielen Abschnitte mindestens etwa 4,36 dm² beiträgt.', zh: '因为无穷多段中的每一段都至少贡献约 4.36 dm²。', en: 'Because each of the infinitely many pieces adds at least about 4.36 dm².' }, { de: 'Weil das Horn am Anfang sehr weit ist.', zh: '因为号角开头很宽。', en: 'Because the horn is very wide at the start.' }],
          answer: 1,
          explain: { de: 'Halb so dünn, doppelt so lang: Die Fläche jedes Abschnitts bleibt fast gleich. Unendlich oft etwa 4,36 – das ist unendlich.', zh: '细一半，长一倍：每段面积几乎不变。无穷多次约 4.36 相加——就是无穷大。', en: 'Half as thin, twice as long: the area of each piece stays almost the same. About 4.36 infinitely often – that is infinite.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'fill', k: 5, hide: [], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Gabriels Horn: y = 1/x ab x = 1 um die x-Achse gedreht, unendlich lang.</li><li>Abschnitt [a, 2a]: Volumen π/(2a) – halbiert sich jedes Mal, Summe → π.</li><li>Oberfläche jedes Abschnitts ≈ 4,36 – Summe → ∞.</li><li>Endliches Volumen und unendliche Oberfläche schließen sich nicht aus (Maler-Paradox).</li></ul>',
        zh: '**小结**\n\n<ul><li>加百利号角：y = 1/x 从 x = 1 起绕 x 轴旋转，无限长。</li><li>区间 [a, 2a] 这一段的体积为 π/(2a)——每次减半，总和 → π。</li><li>每段表面积 ≈ 4.36——总和 → ∞。</li><li>有限的体积和无穷大的表面积可以同时成立（油漆匠悖论）。</li></ul>',
        en: '**Summary**\n\n<ul><li>Gabriel’s horn: y = 1/x from x = 1 turned about the x-axis, infinitely long.</li><li>Piece [a, 2a]: volume π/(2a) – halves every time, total → π.</li><li>Surface of each piece ≈ 4.36 – total → ∞.</li><li>A finite volume and an infinite surface do not exclude each other (painter’s paradox).</li></ul>'
      }
    }
  ]
});
