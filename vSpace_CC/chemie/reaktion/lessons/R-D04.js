/* R-D04 · Das Löslichkeitsprodukt / 溶度积 / The solubility product */
Lab.lesson({
  id: 'R-D04',
  requires: [{ src: 'sims/ksp3d.js', module: true }],
  sim: () => Sims.ksp3d({}),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'dissolve', mg: 0, nacl: false, reset: true, locked: ['agcl', 'nacl', 'mix'] },
      text: {
        de: 'Silberchlorid AgCl ist ein weißes Salz, das in Wasser als „unlöslich“ gilt. Ganz unlöslich ist es aber nicht: Ein kleiner Teil zerfällt in Ionen.\n\n<span class="formula">AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)</span>\n\nIm Becherglas ist 1 L Wasser bei 25 °C. Die Kugeln stehen für gelöste Ionen. Weil die Konzentrationen hier über viele Zehnerpotenzen reichen, ist ihre Zahl logarithmisch dargestellt – deshalb auch das Diagramm mit logarithmischen Achsen.',
        zh: '氯化银 AgCl 是一种白色的盐，通常被认为“不溶于”水。但它并不是完全不溶：有一小部分会解离成离子。\n\n<span class="formula">AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)</span>\n\n烧杯中是 25 °C 的 1 L 水。小球代表溶解的离子。由于这里的浓度跨越许多个数量级，离子的数目按对数比例表示——所以图表的坐标轴也是对数刻度。',
        en: 'Silver chloride AgCl is a white salt that counts as “insoluble” in water. But it is not completely insoluble: a small part splits into ions.\n\n<span class="formula">AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)</span>\n\nThe beaker holds 1 L of water at 25 °C. The spheres stand for dissolved ions. Because the concentrations here span many powers of ten, their number is shown on a log scale – that is also why the chart has logarithmic axes.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'dissolve', mg: 0, nacl: false, locked: ['nacl', 'mix'] },
      text: {
        de: 'Gib AgCl in Portionen von 1 mg hinzu, bis ein Rest ungelöst am Boden liegen bleibt.',
        zh: '每次加入 1 mg AgCl，直到有一部分不再溶解而留在杯底。',
        en: 'Add AgCl in portions of 1 mg until some stays undissolved at the bottom.'
      },
      goal: s => s.seen.includes('sat'),
      done: {
        de: 'In 1 L Wasser lösen sich nur 1,9 mg AgCl. Jetzt ist die Lösung **gesättigt**: Es bleibt ein Bodenkörper. Zwischen ihm und der Lösung herrscht ein dynamisches Gleichgewicht – Ionen gehen ständig in Lösung und lagern sich wieder an, gleich oft.\n\nIm Massenwirkungsgesetz steht der Feststoff nicht (seine „Konzentration“ ändert sich nicht). Übrig bleibt das **[[loeslichkeitsprodukt]]**\n\n<span class="formula">K<sub>L</sub> = c(Ag⁺) · c(Cl⁻) = 1,8 · 10⁻¹⁰ mol²/L²</span>\n\nDer Punkt im Diagramm liegt jetzt genau auf der K<sub>L</sub>-Linie: c(Ag⁺) = c(Cl⁻) = 1,3 · 10⁻⁵ mol/L.',
        zh: '1 L 水中只能溶解 1.9 mg AgCl。现在溶液已经**饱和**：杯底留有固体。固体和溶液之间存在动态平衡——离子不断进入溶液又不断重新附着，两者次数相等。\n\n固体不出现在质量作用定律中（它的“浓度”不变）。剩下的就是**[[loeslichkeitsprodukt]]**\n\n<span class="formula">K<sub>L</sub> = c(Ag⁺) · c(Cl⁻) = 1.8 · 10⁻¹⁰ mol²/L²</span>\n\n图中的点现在正好位于 K<sub>L</sub> 线上：c(Ag⁺) = c(Cl⁻) = 1.3 · 10⁻⁵ mol/L。',
        en: 'Only 1.9 mg of AgCl dissolves in 1 L of water. Now the solution is **saturated**: some solid remains. Between it and the solution there is a dynamic equilibrium – ions keep going into solution and settling back, equally often.\n\nThe solid does not appear in the law of mass action (its “concentration” does not change). What is left is the **[[loeslichkeitsprodukt]]**\n\n<span class="formula">K<sub>L</sub> = c(Ag⁺) · c(Cl⁻) = 1.8 · 10⁻¹⁰ mol²/L²</span>\n\nThe point in the chart now lies exactly on the K<sub>L</sub> line: c(Ag⁺) = c(Cl⁻) = 1.3 · 10⁻⁵ mol/L.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'dissolve', mg: 2, nacl: false, locked: ['agcl', 'nacl', 'mix'] },
      text: {
        de: 'Zur gesättigten Lösung mit Bodenkörper gibt man 0,01 mol Kochsalz NaCl, das sich vollständig löst. Was geschieht mit der Konzentration der Ag⁺-Ionen?',
        zh: '向含有固体的饱和溶液中加入 0.01 mol 食盐 NaCl，它完全溶解。Ag⁺ 离子的浓度会怎样变化？',
        en: 'To the saturated solution with solid you add 0.01 mol of table salt NaCl, which dissolves completely. What happens to the concentration of Ag⁺ ions?'
      },
      options: [
        { de: 'Sie bleibt gleich – NaCl enthält kein Silber.', zh: '不变——NaCl 中不含银。', en: 'It stays the same – NaCl contains no silver.' },
        { de: 'Sie steigt – Salz löst Salz.', zh: '升高——盐能溶解盐。', en: 'It rises – salt dissolves salt.' },
        { de: 'Sie sinkt stark – AgCl fällt zusätzlich aus.', zh: '大幅降低——更多的 AgCl 沉淀出来。', en: 'It falls sharply – more AgCl precipitates.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mode: 'dissolve', mg: 2, nacl: false, locked: ['agcl', 'mix'] },
      text: {
        de: 'Gib die 0,01 mol NaCl hinzu und beobachte Bodenkörper, Ionen und den Punkt im Diagramm.',
        zh: '加入 0.01 mol NaCl，观察沉淀、离子和图中的点。',
        en: 'Add the 0.01 mol NaCl and watch the solid, the ions and the point in the chart.'
      },
      goal: s => s.seen.includes('nacl'),
      done: {
        de: 'c(Cl⁻) ist jetzt 0,01 mol/L. Damit das Produkt K<sub>L</sub> bleibt, muss c(Ag⁺) auf 1,8 · 10⁻¹⁰ / 0,01 = **1,8 · 10⁻⁸ mol/L** fallen – rund 750-mal weniger. Fast alles gelöste Silber fällt als AgCl aus; der Punkt rutscht an der K<sub>L</sub>-Linie entlang.\n\nDas ist der **gleichionige Zusatz**: Ein Salz mit einem gemeinsamen Ion senkt die Löslichkeit. In der Analytik nutzt man das, um Ionen praktisch vollständig auszufällen.',
        zh: '现在 c(Cl⁻) 为 0.01 mol/L。为了使乘积保持为 K<sub>L</sub>，c(Ag⁺) 必须降到 1.8 · 10⁻¹⁰ / 0.01 = **1.8 · 10⁻⁸ mol/L**——大约少了 750 倍。几乎所有溶解的银都以 AgCl 的形式沉淀出来；图中的点沿着 K<sub>L</sub> 线滑动。\n\n这就是**同离子效应**：加入含有相同离子的盐会降低溶解度。分析化学中利用这一点使离子几乎完全沉淀。',
        en: 'c(Cl⁻) is now 0.01 mol/L. For the product to stay K<sub>L</sub>, c(Ag⁺) must fall to 1.8 · 10⁻¹⁰ / 0.01 = **1.8 · 10⁻⁸ mol/L** – about 750 times less. Almost all dissolved silver precipitates as AgCl; the point slides along the K<sub>L</sub> line.\n\nThis is the **common-ion effect**: a salt with an ion in common lowers the solubility. Analytical chemistry uses it to precipitate ions practically completely.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'mix', eAg: -6, eCl: -6, locked: ['agcl', 'nacl'] },
      text: {
        de: 'Jetzt mischt man eine Silbernitrat-Lösung (Ag⁺) mit einer Kochsalz-Lösung (Cl⁻). Eingestellt werden die Konzentrationen direkt nach dem Mischen, bevor etwas ausfällt.\n\nErzeuge einen Niederschlag. Finde danach eine Mischung, in der eine der beiden Konzentrationen 10⁻⁴ mol/L ist und trotzdem nichts ausfällt.',
        zh: '现在把硝酸银溶液（Ag⁺）和食盐溶液（Cl⁻）混合。调节的是刚混合后、尚未沉淀时的浓度。\n\n产生一次沉淀。然后找出这样一种混合：其中一种浓度为 10⁻⁴ mol/L，却仍然没有沉淀。',
        en: 'Now a silver nitrate solution (Ag⁺) is mixed with a salt solution (Cl⁻). You set the concentrations right after mixing, before anything precipitates.\n\nProduce a precipitate. Then find a mixture in which one of the two concentrations is 10⁻⁴ mol/L and still nothing precipitates.'
      },
      goal: s => s.seen.includes('mix:yes') && (s.seen.includes('mix:-4:-6') || s.seen.includes('mix:-6:-4')),
      done: {
        de: 'Entscheidend ist das **Ionenprodukt Q = c(Ag⁺) · c(Cl⁻)**:\n\n• Q > K<sub>L</sub>: Die Lösung ist übersättigt, AgCl fällt aus, bis Q = K<sub>L</sub>.\n• Q ≤ K<sub>L</sub>: Alles bleibt gelöst.\n\n10⁻⁴ · 10⁻⁶ = 10⁻¹⁰ mol²/L² liegt noch unter 1,8 · 10⁻¹⁰ – kein Niederschlag, obwohl eine Lösung recht konzentriert ist. Im Diagramm: Nur Punkte oberhalb der K<sub>L</sub>-Linie liegen im Fällungsbereich.',
        zh: '关键是**离子积 Q = c(Ag⁺) · c(Cl⁻)**：\n\n• Q > K<sub>L</sub>：溶液过饱和，AgCl 沉淀，直到 Q = K<sub>L</sub>。\n• Q ≤ K<sub>L</sub>：全部保持溶解。\n\n10⁻⁴ · 10⁻⁶ = 10⁻¹⁰ mol²/L² 仍低于 1.8 · 10⁻¹⁰——即使其中一种溶液相当浓，也没有沉淀。在图中：只有 K<sub>L</sub> 线上方的点才处于沉淀区域。',
        en: 'What matters is the **ion product Q = c(Ag⁺) · c(Cl⁻)**:\n\n• Q > K<sub>L</sub>: the solution is supersaturated, AgCl precipitates until Q = K<sub>L</sub>.\n• Q ≤ K<sub>L</sub>: everything stays dissolved.\n\n10⁻⁴ · 10⁻⁶ = 10⁻¹⁰ mol²/L² is still below 1.8 · 10⁻¹⁰ – no precipitate, although one solution is fairly concentrated. In the chart only points above the K<sub>L</sub> line lie in the precipitation region.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie lautet das Löslichkeitsprodukt von Bleiiodid, PbI₂(s) ⇌ Pb²⁺ + 2 I⁻?', zh: '碘化铅 PbI₂(s) ⇌ Pb²⁺ + 2 I⁻ 的溶度积表达式是什么？', en: 'What is the solubility product of lead iodide, PbI₂(s) ⇌ Pb²⁺ + 2 I⁻?' },
          options: [{ de: 'K<sub>L</sub> = c(Pb²⁺) · c(I⁻)', zh: 'K<sub>L</sub> = c(Pb²⁺) · c(I⁻)', en: 'K<sub>L</sub> = c(Pb²⁺) · c(I⁻)' }, { de: 'K<sub>L</sub> = c(Pb²⁺) · c²(I⁻)', zh: 'K<sub>L</sub> = c(Pb²⁺) · c²(I⁻)', en: 'K<sub>L</sub> = c(Pb²⁺) · c²(I⁻)' }, { de: 'K<sub>L</sub> = c(Pb²⁺) · c²(I⁻) / c(PbI₂)', zh: 'K<sub>L</sub> = c(Pb²⁺) · c²(I⁻) / c(PbI₂)', en: 'K<sub>L</sub> = c(Pb²⁺) · c²(I⁻) / c(PbI₂)' }],
          answer: 1,
          explain: { de: 'Der Koeffizient 2 wird zum Exponenten; der Feststoff erscheint nicht.', zh: '化学计量数 2 变为指数；固体不出现在表达式中。', en: 'The coefficient 2 becomes an exponent; the solid does not appear.' }
        },
        {
          q: { de: 'Zu einer gesättigten AgCl-Lösung mit Bodenkörper gibt man reines Wasser; es bleibt noch Bodenkörper übrig. Wie ist c(Ag⁺), wenn sich das Gleichgewicht wieder eingestellt hat (gleiche Temperatur)?', zh: '向含有固体的饱和 AgCl 溶液中加入纯水；仍有固体剩余。重新达到平衡后（温度不变），c(Ag⁺) 如何？', en: 'Pure water is added to a saturated AgCl solution with solid; some solid is still left. What is c(Ag⁺) once equilibrium is reached again (same temperature)?' },
          options: [{ de: 'kleiner als vorher', zh: '比之前小', en: 'smaller than before' }, { de: 'größer als vorher', zh: '比之前大', en: 'larger than before' }, { de: 'gleich wie vorher', zh: '和之前相同', en: 'the same as before' }],
          answer: 2,
          explain: { de: 'Es löst sich so viel AgCl nach, bis wieder c(Ag⁺) = c(Cl⁻) = √K<sub>L</sub> gilt. Solange Bodenkörper da ist, bleibt die gesättigte Lösung gleich konzentriert.', zh: '会有更多 AgCl 溶解，直到再次满足 c(Ag⁺) = c(Cl⁻) = √K<sub>L</sub>。只要还有固体，饱和溶液的浓度就保持不变。', en: 'More AgCl dissolves until c(Ag⁺) = c(Cl⁻) = √K<sub>L</sub> again. As long as solid is present, the saturated solution keeps the same concentration.' }
        },
        {
          q: { de: 'Nach dem Mischen ist c(Ag⁺) = 2 · 10⁻⁵ mol/L und c(Cl⁻) = 2 · 10⁻⁵ mol/L. Fällt AgCl aus (K<sub>L</sub> = 1,8 · 10⁻¹⁰ mol²/L²)?', zh: '混合后 c(Ag⁺) = 2 · 10⁻⁵ mol/L，c(Cl⁻) = 2 · 10⁻⁵ mol/L。AgCl 会沉淀吗（K<sub>L</sub> = 1.8 · 10⁻¹⁰ mol²/L²）？', en: 'After mixing c(Ag⁺) = 2 · 10⁻⁵ mol/L and c(Cl⁻) = 2 · 10⁻⁵ mol/L. Does AgCl precipitate (K<sub>L</sub> = 1.8 · 10⁻¹⁰ mol²/L²)?' },
          options: [{ de: 'Ja, denn Q = 4 · 10⁻¹⁰ mol²/L² ist größer als das Löslichkeitsprodukt.', zh: '会，因为 Q = 4 · 10⁻¹⁰ mol²/L² 大于溶度积。', en: 'Yes, because Q = 4 · 10⁻¹⁰ mol²/L² is larger than the solubility product.' }, { de: 'Nein, denn beide Konzentrationen sind kleiner als 10⁻⁴ mol/L.', zh: '不会，因为两种浓度都小于 10⁻⁴ mol/L。', en: 'No, because both concentrations are below 10⁻⁴ mol/L.' }, { de: 'Nein, denn 2 · 10⁻⁵ mol/L ist kleiner als das Löslichkeitsprodukt.', zh: '不会，因为 2 · 10⁻⁵ mol/L 小于溶度积。', en: 'No, because 2 · 10⁻⁵ mol/L is smaller than the solubility product.' }],
          answer: 0,
          explain: { de: 'Q = 2 · 10⁻⁵ · 2 · 10⁻⁵ = 4 · 10⁻¹⁰ mol²/L² ist größer als K<sub>L</sub> – es fällt AgCl aus, bis Q auf K<sub>L</sub> gesunken ist.', zh: 'Q = 2 · 10⁻⁵ · 2 · 10⁻⁵ = 4 · 10⁻¹⁰ mol²/L²，大于 K<sub>L</sub>——AgCl 会沉淀，直到 Q 降到 K<sub>L</sub>。', en: 'Q = 2 · 10⁻⁵ · 2 · 10⁻⁵ = 4 · 10⁻¹⁰ mol²/L² is larger than K<sub>L</sub> – AgCl precipitates until Q has fallen to K<sub>L</sub>.' }
        }
      ]
    }
  ]
});
