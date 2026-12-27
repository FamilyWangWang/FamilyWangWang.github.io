/* M-C08 · Schweredruck in Flüssigkeiten / 液体压强 / Pressure in liquids */
Lab.lesson({
  id: 'M-C08',
  requires: ['sims/liqpress.js', { src: 'sims/liqpress3d.js', module: true }],
  sim: () => Sims.liqpress3d({ liq: 'water', h: 5, dir: 'down' }),
  steps: [
    {
      type: 'explain',
      sim: { liq: 'water', h: 5, dir: 'down', records: [], locked: ['liq', 'h', 'dir', 'record'] },
      text: {
        de: 'Wer im Schwimmbad tief taucht, spürt einen Druck auf den Ohren. Woher kommt er? Das Wasser über dir hat ein Gewicht – es drückt auf alles darunter. Diesen Druck nennt man [[schweredruck]].\n\nGemessen wird er mit einer [[drucksonde]]: einem Trichter, der mit einer roten Gummihaut verschlossen ist. Drückt das Wasser auf die Haut, wird die Luft im Schlauch zusammengedrückt, und das gefärbte Wasser im [[u_rohr]] verschiebt sich. Der **Höhenunterschied Δh** der beiden Wassersäulen ist ein Maß für den Druck.',
        zh: '在游泳池里潜得很深时，耳朵会感到有压力。这压力是从哪里来的？你上方的水有重量——它压在下面的一切东西上。这种压强叫做[[schweredruck]]。\n\n用[[drucksonde]]来测量它：一个用红色橡皮膜封住的漏斗。水压在橡皮膜上，软管里的空气就被压缩，[[u_rohr]]中染色的水便会移动。两边水柱的**高度差 Δh** 就表示压强的大小。',
        en: 'If you dive deep in the swimming pool, you feel a pressure on your ears. Where does it come from? The water above you has a weight – it presses on everything below. This pressure is called the [[schweredruck]].\n\nIt is measured with a [[drucksonde]]: a funnel closed with a red rubber membrane. When the water presses on the membrane, the air in the hose is compressed and the coloured water in the [[u_rohr]] moves. The **height difference Δh** between the two water columns is a measure of the pressure.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['liq', 'dir'] },
      text: {
        de: 'Tauche die Sonde (Öffnung nach unten) auf **h = 5 cm, 10 cm und 20 cm** und trage jedes Mal die Messwerte ein.',
        zh: '把探头（开口向下）分别放到 **h = 5 cm、10 cm 和 20 cm** 深处，每次都记录数据。',
        en: 'Lower the probe (opening down) to **h = 5 cm, 10 cm and 20 cm** and record the values each time.'
      },
      goal: s => [5, 10, 20].every(h => s.records.some(r => r.liq === 'water' && r.h === h && r.dir === 'down')),
      done: {
        de: 'Δh = 5,0 cm, 10,0 cm und 20,0 cm: Doppelte Tiefe – doppelter Druck. Im Diagramm liegen die Punkte auf einer Geraden durch den Ursprung: **p ~ h**. In 10 cm Wassertiefe ist p ≈ 9,8 hPa = 981 Pa.',
        zh: 'Δh = 5.0 cm、10.0 cm 和 20.0 cm：深度加倍，压强也加倍。图像中的点落在一条过原点的直线上：**p ∝ h**。在 10 cm 深的水中，p ≈ 9.8 hPa = 981 Pa。',
        en: 'Δh = 5.0 cm, 10.0 cm and 20.0 cm: twice the depth – twice the pressure. In the graph the points lie on a straight line through the origin: **p ∝ h**. At a depth of 10 cm of water p ≈ 9.8 hPa = 981 Pa.'
      }
    },
    {
      type: 'predict',
      sim: { h: 10, dir: 'down', locked: ['liq', 'h', 'dir', 'record'] },
      text: {
        de: 'Die Sonde bleibt in 10 cm Tiefe, aber ihre Öffnung wird gleich zur Seite (oder nach oben) gedreht. Was zeigt das U-Rohr dann?',
        zh: '探头仍在 10 cm 深处，但接下来要把开口转向侧面（或向上）。那时 U 形管会显示什么？',
        en: 'The probe stays at a depth of 10 cm, but its opening is about to be turned sideways (or up). What will the U-tube show?'
      },
      options: [
        { de: 'Denselben Wert wie nach unten', zh: '和开口向下时的值相同', en: 'The same value as facing down' },
        { de: 'Weniger, weil das Wasser nur nach unten drückt', zh: '更小，因为水只向下压', en: 'Less, because water only presses downwards' },
        { de: 'Nach oben gar nichts', zh: '开口向上时为零', en: 'Nothing at all when facing up' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['liq', 'h'] },
      text: {
        de: 'Miss in 10 cm Tiefe mit der Öffnung **zur Seite** und **nach oben** (Schalter oder Klick auf die Sonde) und trage beide Werte ein.',
        zh: '在 10 cm 深处，分别让开口**朝向侧面**和**向上**测量（用按钮或点击探头），记录两次的数据。',
        en: 'At a depth of 10 cm, measure with the opening **sideways** and **up** (buttons or click the probe) and record both values.'
      },
      goal: s => ['side', 'up'].every(d => s.records.some(r => r.liq === 'water' && r.h === 10 && r.dir === d)),
      done: {
        de: 'Jedes Mal Δh = 10,0 cm. Der Schweredruck wirkt in einer bestimmten Tiefe **in alle Richtungen gleich stark** – auch nach oben. (Im Diagramm: Quadrat = zur Seite, Dreieck = nach oben.)',
        zh: '每次都是 Δh = 10.0 cm。在同一深度，液体压强**向各个方向都相等**——向上也一样。（图中：方块 = 侧面，三角 = 向上。）',
        en: 'Each time Δh = 10.0 cm. At a given depth the pressure acts **equally in all directions** – upwards too. (In the graph: square = sideways, triangle = up.)'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['record'] },
      text: {
        de: 'Eine Wassersäule der Höhe h über einer Fläche A hat das Volumen V = A · h und die Gewichtskraft G = ρ · A · h · g. Sie drückt auf die Fläche A mit dem Druck p = G / A, also\n\n<span class="formula">p = ρ · g · h</span>\n\nDer Schweredruck hängt nur von der **Dichte der Flüssigkeit** und der **Tiefe** ab.\n\nIn 10 m Wassertiefe ist p = 1000 kg/m³ · 9,81 N/kg · 10 m ≈ 98 000 Pa ≈ 1 bar – etwa so viel wie der ganze Luftdruck. Taucher spüren das deutlich in den Ohren. Beim Auftauchen nimmt der Druck schnell ab; deshalb müssen sie langsam aufsteigen, sonst bilden die Gase, die sich unter hohem Druck im Blut gelöst haben, Bläschen.',
        zh: '面积 A 上方高为 h 的水柱，体积 V = A · h，重力 G = ρ · A · h · g。它对面积 A 产生的压强 p = G / A，所以\n\n<span class="formula">p = ρ · g · h</span>\n\n液体压强只与**液体的密度**和**深度**有关。\n\n在 10 m 深的水中，p = 1000 kg/m³ × 9.81 N/kg × 10 m ≈ 98 000 Pa ≈ 1 bar——大约等于整个大气压。潜水员的耳朵能明显感觉到。上浮时压强迅速减小，所以潜水员必须慢慢上浮，否则在高压下溶解在血液中的气体会形成气泡。',
        en: 'A column of water of height h above an area A has the volume V = A · h and the weight G = ρ · A · h · g. It presses on the area A with the pressure p = G / A, so\n\n<span class="formula">p = ρ · g · h</span>\n\nThe pressure depends only on the **density of the liquid** and the **depth**.\n\nAt a depth of 10 m of water p = 1000 kg/m³ · 9.81 N/kg · 10 m ≈ 98,000 Pa ≈ 1 bar – about as much as the whole air pressure. Divers feel it clearly in their ears. When they come up, the pressure drops quickly, so they have to rise slowly – otherwise gases that dissolved in the blood under high pressure form bubbles.'
      }
    },
    {
      type: 'predict',
      sim: { liq: 'water', h: 10, dir: 'down', locked: ['liq', 'h', 'dir', 'record'] },
      text: {
        de: 'Gleich wird die Wanne mit Salzwasser gefüllt (ρ = 1,2 g/cm³). Was zeigt das U-Rohr dann in 10 cm Tiefe?',
        zh: '接下来水槽里要换成盐水（ρ = 1.2 g/cm³）。那时在 10 cm 深处，U 形管会显示什么？',
        en: 'The tank is about to be filled with salt water (ρ = 1.2 g/cm³). What will the U-tube then show at a depth of 10 cm?'
      },
      options: [
        { de: 'Mehr als 10 cm', zh: '大于 10 cm', en: 'More than 10 cm' },
        { de: 'Genau 10 cm', zh: '正好 10 cm', en: 'Exactly 10 cm' },
        { de: 'Weniger als 10 cm', zh: '小于 10 cm', en: 'Less than 10 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['h', 'dir'] },
      text: {
        de: 'Miss in 10 cm Tiefe in **Salzwasser** und in **Spiritus** und trage beide Werte ein.',
        zh: '在 10 cm 深处，分别在**盐水**和**酒精**中测量，记录两次的数据。',
        en: 'Measure at a depth of 10 cm in **salt water** and in **spirit** and record both values.'
      },
      goal: s => ['salt', 'spirit'].every(l => s.records.some(r => r.liq === l && r.h === 10)),
      done: {
        de: 'Salzwasser: Δh = 12,0 cm (11,8 hPa), Spiritus: Δh = 8,0 cm (7,8 hPa). Der Druck ist proportional zur Dichte der Flüssigkeit – das U-Rohr mit Wasser zeigt gerade h · ρ / ρ<sub>Wasser</sub>.',
        zh: '盐水：Δh = 12.0 cm（11.8 hPa），酒精：Δh = 8.0 cm（7.8 hPa）。压强与液体的密度成正比——装水的 U 形管显示的正是 h · ρ / ρ<sub>水</sub>。',
        en: 'Salt water: Δh = 12.0 cm (11.8 hPa), spirit: Δh = 8.0 cm (7.8 hPa). The pressure is proportional to the density of the liquid – the U-tube with water shows exactly h · ρ / ρ<sub>water</sub>.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Erstaunliche Folgen**\n\n<ul><li>**Form egal:** Der Druck am Boden hängt nur von der Höhe der Flüssigkeit ab, nicht von der Form oder Breite des Gefäßes (hydrostatisches Paradoxon). In einem schmalen hohen Rohr ist der Druck am Boden größer als in einer breiten flachen Wanne mit niedrigerem Wasserstand.</li><li>**Verbundene Gefäße:** In einer Gießkanne steht das Wasser im Ausguss genauso hoch wie in der Kanne – sonst wäre der Druck unten nicht gleich.</li><li>**Staudämme** sind unten viel dicker als oben, weil der Druck mit der Tiefe wächst.</li></ul>',
        zh: '**令人惊讶的结论**\n\n<ul><li>**与形状无关：** 容器底部的压强只取决于液体的高度，与容器的形状和宽窄无关（液体压强佯谬）。细高的管子底部的压强，比水面较低的宽而浅的水槽底部更大。</li><li>**连通器：** 浇花壶壶嘴里的水面和壶身里的一样高——否则底部的压强就不相等了。</li><li>**水坝**下部比上部厚得多，因为压强随深度增大。</li></ul>',
        en: '**Surprising consequences**\n\n<ul><li>**Shape does not matter:** the pressure on the bottom depends only on the height of the liquid, not on the shape or width of the vessel (hydrostatic paradox). In a narrow tall tube the pressure at the bottom is greater than in a wide shallow tank with a lower water level.</li><li>**Connected vessels:** in a watering can the water in the spout stands as high as in the can – otherwise the pressure at the bottom would not be the same.</li><li>**Dams** are much thicker at the bottom than at the top, because the pressure grows with depth.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**So entsteht der Auftrieb:** Denk an den Aluminiumzylinder aus der Lektion zum Auftrieb (Grundfläche A = 12,5 cm², 8 cm hoch), ganz eingetaucht: Oberseite in 2 cm Tiefe, Unterseite in 10 cm Tiefe.\n\n<ul><li>Oben drückt das Wasser nach unten: p = 196 Pa, F = p · A = 0,25 N.</li><li>Unten drückt es nach oben: p = 981 Pa, F = 1,23 N.</li><li>Die seitlichen Kräfte heben sich auf.</li></ul>\n\nÜbrig bleiben **1,23 N − 0,25 N = 0,98 N nach oben** – genau der gemessene Auftrieb. Weil die Differenz nur von der Höhe des Körpers abhängt, ist der Auftrieb in jeder Tiefe gleich.',
        zh: '**浮力是这样产生的：** 想想“浮力”一课中的铝圆柱（底面积 A = 12.5 cm²，高 8 cm），完全浸没时：顶面在 2 cm 深处，底面在 10 cm 深处。\n\n<ul><li>水在顶面向下压：p = 196 Pa，F = p · A = 0.25 N。</li><li>水在底面向上压：p = 981 Pa，F = 1.23 N。</li><li>侧面受到的力互相抵消。</li></ul>\n\n剩下的是 **1.23 N − 0.25 N = 0.98 N，方向向上**——正好是测得的浮力。因为这个差值只与物体的高度有关，所以浮力在任何深度都相同。',
        en: '**This is how buoyancy arises:** think of the aluminium cylinder from the buoyancy lesson (base area A = 12.5 cm², 8 cm high), fully under water: its top at a depth of 2 cm, its underside at 10 cm.\n\n<ul><li>On top the water presses down: p = 196 Pa, F = p · A = 0.25 N.</li><li>Underneath it presses up: p = 981 Pa, F = 1.23 N.</li><li>The sideways forces cancel.</li></ul>\n\nWhat is left is **1.23 N − 0.25 N = 0.98 N upwards** – exactly the measured buoyancy. Because the difference depends only on the height of the body, the buoyancy is the same at every depth.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[schweredruck]]: **p = ρ · g · h** – er wächst mit der Tiefe h und der Dichte ρ der Flüssigkeit.</li><li>In einer bestimmten Tiefe wirkt er in alle Richtungen gleich stark.</li><li>Die Form des Gefäßes spielt keine Rolle.</li><li>Etwa alle 10 m Wassertiefe kommt 1 bar dazu.</li><li>Der Druckunterschied zwischen Unter- und Oberseite eines Körpers ist die Ursache des [[auftrieb]]s.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[schweredruck]]：**p = ρ · g · h**——随深度 h 和液体密度 ρ 的增大而增大。</li><li>在同一深度，液体向各个方向的压强都相等。</li><li>容器的形状没有影响。</li><li>水深每增加约 10 m，压强增加约 1 bar。</li><li>物体上下表面的压强差是产生[[auftrieb]]的原因。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[schweredruck]]: **p = ρ · g · h** – it grows with the depth h and the density ρ of the liquid.</li><li>At a given depth it acts equally in all directions.</li><li>The shape of the vessel does not matter.</li><li>About every 10 m of water depth adds 1 bar.</li><li>The pressure difference between the underside and the top of a body causes the [[auftrieb]].</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie groß ist der Schweredruck des Wassers in 2 m Tiefe (ohne den Luftdruck darüber; ρ = 1000 kg/m³, g ≈ 10 N/kg)?', zh: '水深 2 m 处由水产生的压强是多少（不计水面上的大气压；ρ = 1000 kg/m³，g ≈ 10 N/kg）？', en: 'How large is the pressure due to the water at a depth of 2 m (not counting the air pressure above it; ρ = 1000 kg/m³, g ≈ 10 N/kg)?' },
          options: [{ de: '20 000 Pa', zh: '20 000 Pa', en: '20,000 Pa' }, { de: '2000 Pa', zh: '2000 Pa', en: '2000 Pa' }, { de: '200 Pa', zh: '200 Pa', en: '200 Pa' }],
          answer: 0,
          explain: { de: 'p = ρ · g · h = 1000 kg/m³ · 10 N/kg · 2 m = 20 000 Pa (das sind 0,2 bar).', zh: 'p = ρ · g · h = 1000 kg/m³ × 10 N/kg × 2 m = 20 000 Pa（即 0.2 bar）。', en: 'p = ρ · g · h = 1000 kg/m³ × 10 N/kg × 2 m = 20 000 Pa (that is 0.2 bar).' }
        },
        {
          q: { de: 'In welche Richtung wirkt der Schweredruck in einer Flüssigkeit?', zh: '液体压强朝哪个方向？', en: 'In which direction does the pressure in a liquid act?' },
          options: [{ de: 'In alle Richtungen gleich stark', zh: '向各个方向，大小相等', en: 'Equally in all directions' }, { de: 'Nur nach unten', zh: '只向下', en: 'Only downwards' }, { de: 'Nur zur Seite', zh: '只向侧面', en: 'Only sideways' }],
          answer: 0,
          explain: { de: 'Die Teilchen einer Flüssigkeit sind frei verschiebbar und geben den Druck in alle Richtungen weiter. In einer bestimmten Tiefe drückt das Wasser nach unten, nach oben und zur Seite gleich stark – deshalb spritzt es aus einem Loch in der Seitenwand.', zh: '液体的粒子可以自由移动，会把压强向各个方向传递。在某一深度，水向下、向上和向侧面的压强一样大——所以水会从侧壁上的孔喷出来。', en: 'The particles of a liquid can move freely and pass the pressure on in all directions. At a given depth the water pushes down, up and sideways equally hard – that is why it spurts out of a hole in the side wall.' }
        },
        {
          q: { de: 'Zwei Gefäße – ein schmales und ein breites – sind gleich hoch mit Wasser gefüllt. Wo ist der Druck am Boden größer?', zh: '两个容器——一个细、一个粗——装的水一样高。哪个底部的压强更大？', en: 'Two vessels – a narrow one and a wide one – are filled with water to the same height. Where is the pressure on the bottom greater?' },
          options: [{ de: 'Er ist in beiden gleich.', zh: '两个一样大。', en: 'It is the same in both.' }, { de: 'Im breiten Gefäß', zh: '粗的容器', en: 'In the wide vessel' }, { de: 'Im schmalen Gefäß', zh: '细的容器', en: 'In the narrow vessel' }],
          answer: 0,
          explain: { de: 'p = ρ · g · h hängt nur von der Tiefe und der Flüssigkeit ab, nicht von der Form oder Breite des Gefäßes. Gleiche Füllhöhe – gleicher Bodendruck (hydrostatisches Paradoxon).', zh: 'p = ρ · g · h 只取决于深度和液体种类，与容器的形状或宽窄无关。液面高度相同——底部压强就相同（流体静力学佯谬）。', en: 'p = ρ · g · h depends only on the depth and the liquid, not on the shape or width of the container. Same filling height – same pressure at the bottom (hydrostatic paradox).' }
        },
        {
          q: { de: 'Warum ist ein Staudamm unten dicker als oben?', zh: '水坝为什么下部比上部厚？', en: 'Why is a dam thicker at the bottom than at the top?' },
          options: [{ de: 'Weil der Wasserdruck mit der Tiefe zunimmt', zh: '因为水的压强随深度增大', en: 'Because the water pressure increases with depth' }, { de: 'Weil oben mehr Wasser ist', zh: '因为上面的水更多', en: 'Because there is more water at the top' }, { de: 'Damit er schöner aussieht', zh: '为了更好看', en: 'So that it looks nicer' }],
          answer: 0,
          explain: { de: 'Der Schweredruck wächst mit der Tiefe: p = ρ · g · h. Unten drückt das Wasser am stärksten gegen die Mauer, darum muss sie dort am dicksten sein.', zh: '液体压强随深度增大：p = ρ · g · h。水在下面对坝体的压强最大，所以大坝在底部必须最厚。', en: 'The pressure increases with depth: p = ρ · g · h. At the bottom the water pushes hardest against the wall, so it must be thickest there.' }
        }
      ]
    }
  ]
});
