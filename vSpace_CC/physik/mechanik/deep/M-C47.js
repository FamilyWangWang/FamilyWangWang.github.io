/* M-C47 · Wissen: Maßstab: Warum Modelle stabiler sind als ihre Vorbilder */
Lab.deep({
  id: 'M-C47',
  lead: {
    de: 'Ein Modell im Maßstab 1 : 100 ist nicht hundertmal leichter, sondern eine Million Mal. Hinter dieser einen Beobachtung steckt, warum Ameisen dünne Beine haben und warum kein Turm beliebig hoch werden kann.',
    zh: '1 : 100 的模型不是轻一百倍，而是轻一百万倍。这一点就能解释，为什么蚂蚁的腿可以那么细，为什么塔不能无限高。',
    en: 'A model on a scale of 1 : 100 is not a hundred times lighter but a million times. Behind this one observation lies why ants have thin legs and why no tower can become as high as you like.'
  },
  seen: {
    de: '<table><tr><th>Maßstab</th><th>Höhe</th><th>Fläche der Füße</th><th>Masse</th><th>Druck</th></tr><tr><td>1 : 1</td><td>300 m</td><td>400 m²</td><td>8000 t</td><td>200 kPa</td></tr><tr><td>1 : 2</td><td>150 m</td><td>100 m²</td><td>1000 t</td><td>100 kPa</td></tr><tr><td>1 : 10</td><td>30 m</td><td>4 m²</td><td>8 t</td><td>20 kPa</td></tr><tr><td>1 : 100</td><td>3 m</td><td>0,04 m²</td><td>8 kg</td><td>2 kPa</td></tr></table>',
    zh: '<table><tr><th>比例</th><th>高度</th><th>塔脚面积</th><th>质量</th><th>压强</th></tr><tr><td>1 : 1</td><td>300 m</td><td>400 m²</td><td>8000 t</td><td>200 kPa</td></tr><tr><td>1 : 2</td><td>150 m</td><td>100 m²</td><td>1000 t</td><td>100 kPa</td></tr><tr><td>1 : 10</td><td>30 m</td><td>4 m²</td><td>8 t</td><td>20 kPa</td></tr><tr><td>1 : 100</td><td>3 m</td><td>0.04 m²</td><td>8 kg</td><td>2 kPa</td></tr></table>',
    en: '<table><tr><th>scale</th><th>height</th><th>area of the feet</th><th>mass</th><th>pressure</th></tr><tr><td>1 : 1</td><td>300 m</td><td>400 m²</td><td>8000 t</td><td>200 kPa</td></tr><tr><td>1 : 2</td><td>150 m</td><td>100 m²</td><td>1000 t</td><td>100 kPa</td></tr><tr><td>1 : 10</td><td>30 m</td><td>4 m²</td><td>8 t</td><td>20 kPa</td></tr><tr><td>1 : 100</td><td>3 m</td><td>0.04 m²</td><td>8 kg</td><td>2 kPa</td></tr></table>'
  },
  why: {
    de: 'Wir rechnen mit g = 10 N/kg.\n\n**Warum teilt man das Volumen dreimal?** Schneide einen Würfel mit 10 cm Kante in Gedanken in kleine Würfel mit 1 cm Kante. In jeder Reihe liegen 10, in jeder Schicht 10 Reihen, und es gibt 10 Schichten: 1000 Stück. Jeder kleine Würfel ist ein Modell 1 : 10 des großen und hat ein Tausendstel seines Volumens. Jeder Körper verhält sich genauso, denn man kann ihn sich aus sehr vielen kleinen Würfeln gebaut denken.\n\n**Warum schrumpft der Druck nur einmal?** Druck ist Gewicht durch Fläche. Das Gewicht wird durch k · k · k geteilt, die Fläche durch k · k. Übrig bleibt ein einziges k. Beim Turm: 200 kPa : 100 = 2 kPa. Das Modell drückt also schwächer auf den Tisch als ein stehender Mensch auf den Boden.\n\n**Warum ist das Modell so viel stabiler?** Die Festigkeit gehört zum Stoff. Stahl hält im Modell genauso viel Druck aus wie im Original. Das Modell nutzt davon aber nur ein Hundertstel. Deshalb beweist ein Modell, das sein eigenes Gewicht trägt, noch gar nichts über das Bauwerk. Wer es ernst meint, belastet das Modell zusätzlich.\n\n**Warum hilft dicker machen bei einer Säule nicht?** Über jedem Quadratmeter Grundfläche steht immer gleich viel Stoff, nämlich eine Säule der Höhe h. Vier Quadratmeter tragen die vierfache Last, und der Druck bleibt gleich. Beim **Gewicht von oben**, etwa einem Dach, ist es anders: Dieses verteilt sich auf die größere Fläche.\n\n**Woher kommt die größte Höhe?** Am Fuß gilt: Druck = Dichte · g · Höhe. Für Ziegel sind das 2000 · 10 · h. Erlaubt sind in unserem Modell 12 MPa, also 12 000 000 Pa. Daraus folgt h = 600 m. Für Beton sind es 1500 m und für Stahl 5000 m.\n\n**Warum kann man trotzdem höher bauen?** Oben lastet weniger, also darf die Säule dort dünner sein. Wird sie nach oben genau passend schmaler, ist der Druck überall gleich, und theoretisch gibt es keine feste Grenze mehr. Türme und Berge werden deshalb nach oben schlanker. In der Praxis begrenzen Wind, Schwingungen und das Ausknicken die Höhe viel früher.\n\n**Wie prüft man ein Bauwerk dann am Modell?** Man hängt Gewichte daran, bis der Druck im Modell so groß ist wie im Original. Beim Maßstab 1 : 100 müsste das kleine Modell dafür das Hundertfache seines eigenen Gewichts tragen. Ein anderer Weg ist eine Zentrifuge: Darin wirkt auf das Modell eine viel größere Kraft je Kilogramm. Im Grundbau prüft man so Dämme und Böschungen im Kleinen.\n\n**Gilt das auch für Lebewesen?** Galileo erklärte schon 1638, dass ein Riese mit menschlicher Gestalt unter seinem Gewicht zusammenbräche. Große Tiere haben deshalb im Verhältnis dickere Knochen. Ganz kleine Tiere haben ein anderes Problem: Ihre Oberfläche ist im Verhältnis zum Volumen riesig, darum kühlen sie schnell aus und müssen ständig fressen.\n\n**Musterlösung: vom Modell zum Original.** „Ein massives Modell im Maßstab 1 : 200 wiegt 500 g und steht auf 2 cm². Das Original wird aus demselben Stoff gebaut, der 12 MPa aushält. Hält es? Masse: 0,5 kg · 200³ = 4 000 000 kg. Standfläche: 2 cm² · 200² = 80 000 cm² = 8 m². Druck: 40 000 000 N : 8 m² = 5 MPa. Es hält. Probe über den Maßstab: Das Modell drückt mit 5 N : 0,0002 m² = 25 kPa, und 25 kPa · 200 = 5 MPa. Bis zur Grenze wäre noch ein Faktor 12 : 5 = 2,4 möglich.“\n\nDie Probe auf dem zweiten Weg kostet eine Zeile und deckt fast jeden Umrechnungsfehler bei cm² und m² auf.',
    zh: '我们取 g = 10 N/kg。\n\n**为什么体积要除三次？** 设想把棱长 10 cm 的正方体切成棱长 1 cm 的小正方体。每行 10 个，每层 10 行，共 10 层：1000 个。每个小正方体都是大正方体的 1 : 10 模型，体积是它的千分之一。任何物体都是如此，因为可以设想它由许许多多小正方体搭成。\n\n**为什么压强只除一次？** 压强是重量除以面积。重量除以 k × k × k，面积除以 k × k，只剩一个 k。铁塔：200 kPa ÷ 100 = 2 kPa。所以模型对桌面的压强，比站着的人对地面的压强还小。\n\n**为什么模型结实得多？** 强度属于材料。模型里的钢能承受的压强与原物一样，但模型只用到其中的百分之一。所以模型能撑住自己的重量，并不能证明建筑物也行。认真做试验的人，会给模型再加载荷。\n\n**为什么把柱子加粗没有用？** 每平方米底面上方的材料总是一样多，就是高为 h 的一根柱子。四平方米承担四倍的重量，压强不变。如果是**上面压下来的重量**，例如屋顶，情况就不同了：它会分摊到更大的面积上。\n\n**最大高度从哪里来？** 在底部，压强 = 密度 × g × 高度。砖是 2000 × 10 × h。模型中允许 12 MPa，即 12 000 000 Pa，所以 h = 600 m。混凝土是 1500 m，钢是 5000 m。\n\n**为什么还能造得更高？** 上面承受的重量小，柱子在上面可以细一些。如果恰当地越往上越细，各处的压强就都相同，理论上就没有固定的极限了。所以塔和山都是上面细。实际上，风、振动和压弯（失稳）早就限制了高度。\n\n**那么怎样用模型检验建筑物？** 给模型挂上重物，直到模型里的压强与原物相同。1 : 100 时，小模型要承受自身重量的一百倍。另一种办法是用离心机：在里面，模型每千克受到的力大得多。岩土工程师就这样用小模型检验堤坝和边坡。\n\n**对生物也成立吗？** 伽利略在 1638 年就说明，长着人的体形的巨人会被自己的重量压垮。所以大动物的骨头相对更粗。很小的动物有另一个难题：它们的表面积相对体积非常大，散热很快，必须不停地吃。\n\n**标准解答：从模型到原物。** “一个 1 : 200 的实心模型重 500 g，底面积 2 cm²。原物用同样的材料建造，材料能承受 12 MPa。撑得住吗？质量：0.5 kg × 200³ = 4 000 000 kg。底面积：2 cm² × 200² = 80 000 cm² = 8 m²。压强：40 000 000 N ÷ 8 m² = 5 MPa。撑得住。用比例验算：模型的压强是 5 N ÷ 0.0002 m² = 25 kPa，25 kPa × 200 = 5 MPa。离极限还有 12 ÷ 5 = 2.4 倍。”\n\n用第二条路验算只多写一行，却几乎能发现所有 cm² 与 m² 的换算错误。',
    en: 'We calculate with g = 10 N/kg.\n\n**Why do you divide the volume three times?** In your mind cut a cube with edges of 10 cm into small cubes with edges of 1 cm. There are 10 in every row, 10 rows in every layer and 10 layers: 1000 pieces. Every small cube is a 1 : 10 model of the large one and has one thousandth of its volume. Every body behaves in the same way, because you can think of it as built from very many small cubes.\n\n**Why does the pressure shrink only once?** Pressure is weight divided by area. The weight is divided by k · k · k, the area by k · k. A single k remains. For the tower: 200 kPa : 100 = 2 kPa. So the model presses on the table more weakly than a standing person on the floor.\n\n**Why is the model so much more stable?** Strength belongs to the material. Steel in the model withstands just as much pressure as in the original. But the model uses only one hundredth of it. That is why a model that carries its own weight proves nothing at all about the building. If you are serious, you load the model in addition.\n\n**Why does making a column thicker not help?** Above every square metre of base there is always the same amount of material, namely a column of the height h. Four square metres carry four times the load, and the pressure stays the same. With a **weight from above**, such as a roof, it is different: this spreads over the larger area.\n\n**Where does the greatest height come from?** At the foot: pressure = density · g · height. For bricks this is 2000 · 10 · h. In our model 12 MPa are allowed, so 12,000,000 Pa. This gives h = 600 m. For concrete it is 1500 m and for steel 5000 m.\n\n**Why can you still build higher?** There is less load at the top, so the column may be thinner there. If it becomes narrower towards the top in just the right way, the pressure is the same everywhere, and in theory there is no fixed limit any more. That is why towers and mountains become slimmer towards the top. In practice wind, vibrations and buckling limit the height much earlier.\n\n**How then do you test a building with a model?** You hang weights on it until the pressure in the model is as large as in the original. On a scale of 1 : 100 the small model would have to carry a hundred times its own weight for this. Another way is a centrifuge: in it a much larger force per kilogram acts on the model. In this way engineers test dams and slopes on a small scale.\n\n**Does this hold for living things too?** Galileo explained as early as 1638 that a giant of human shape would collapse under his weight. That is why large animals have bones that are thicker in proportion. Very small animals have another problem: their surface is huge in relation to their volume, so they cool down quickly and must eat all the time.\n\n**Model solution: from the model to the original.** “A solid model on a scale of 1 : 200 has a mass of 500 g and stands on 2 cm². The original is built from the same material, which withstands 12 MPa. Does it hold? Mass: 0.5 kg · 200³ = 4,000,000 kg. Base area: 2 cm² · 200² = 80,000 cm² = 8 m². Pressure: 40,000,000 N : 8 m² = 5 MPa. It holds. Check with the scale: the model presses with 5 N : 0.0002 m² = 25 kPa, and 25 kPa · 200 = 5 MPa. Up to the limit a factor of 12 : 5 = 2.4 would still be possible.”\n\nThe check by the second way costs one line and uncovers almost every conversion error with cm² and m².'
  },
  formula: {
    intro: { de: 'Alle Längen werden durch k geteilt, der Stoff bleibt gleich:', zh: '所有长度都除以 k，材料不变：', en: 'All lengths are divided by k, the material stays the same:' },
    eq: { de: 'Fläche : k²,   Masse : k³,   Druck : k', zh: '面积 ÷ k²，质量 ÷ k³，压强 ÷ k', en: 'area : k²,   mass : k³,   pressure : k' },
    read: {
      de: 'Masse wird viel stärker kleiner als Fläche, darum sinkt auch der Druck.',
      zh: '质量减小得比面积多得多，所以压强也减小。',
      en: 'Mass shrinks much more than area, so the pressure falls too.'
    },
    symbols: [['k', { de: 'Maßstabszahl, zum Beispiel 100 bei 1 : 100', zh: '比例数，例如 1 : 100 时为 100', en: 'scale number, for example 100 for 1 : 100' }]],
    example: {
      de: '8000 t = 8 000 000 kg, geteilt durch 100³ = 1 000 000 ergibt 8 kg.',
      zh: '8000 t = 8 000 000 kg，除以 100³ = 1 000 000，得 8 kg。',
      en: '8000 t = 8,000,000 kg, divided by 100³ = 1,000,000 gives 8 kg.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1 : 100 heißt ein Hundertstel der Masse.“', zh: '“1 : 100 就是质量的百分之一。”', en: '“1 : 100 means one hundredth of the mass.”' },
      fix: {
        de: 'Der Maßstab gilt für Längen. Die Masse hängt von allen drei Richtungen ab: 100 · 100 · 100.',
        zh: '比例说的是长度。质量与三个方向都有关：100 × 100 × 100。',
        en: 'The scale is for lengths. The mass depends on all three directions: 100 · 100 · 100.'
      }
    },
    {
      claim: { de: '„Was als Modell hält, hält auch in Groß.“', zh: '“模型站得住，放大也站得住。”', en: '“What holds as a model also holds in full size.”' },
      fix: {
        de: 'Im Original ist der Druck k-mal so groß, die Festigkeit aber dieselbe.',
        zh: '原物的压强是模型的 k 倍，强度却一样。',
        en: 'In the original the pressure is k times as large but the strength is the same.'
      }
    },
    {
      claim: { de: '„Ein breiteres Fundament hilft nie.“', zh: '“加宽地基从来没用。”', en: '“A wider foundation never helps.”' },
      fix: {
        de: 'Breite nur der **Fuß**, hilft das sehr wohl, denn dann ruht dasselbe Gewicht auf mehr Fläche. Nutzlos ist es, die ganze Säule dicker zu machen.',
        zh: '只加宽**底脚**当然有用，因为同样的重量压在更大的面积上。没用的是把整根柱子加粗。',
        en: 'If only the **foot** is wider, it does help, because then the same weight rests on more area. It is useless to make the whole column thicker.'
      }
    }
  ],
  life: {
    de: '**Küche:** Kleine Kartoffelstücke garen schneller als eine ganze Kartoffel. Sie haben mehr Oberfläche für dieselbe Masse.\n\n**Insekten:** Ein Käfer übersteht einen Sturz vom Dach. Luftwiderstand hängt von der Fläche ab, das Gewicht vom Volumen, und bei kleinen Körpern gewinnt die Fläche.\n\n**Spielzeugautos:** Wird ein Spielzeugauto gegen eine Wand gerollt, hat es keine Beule. Es ist im Verhältnis viel stabiler als ein echtes Auto.\n\n**Aufgabe zum Weiterdenken:** Ein Seil hängt senkrecht und reißt unter dem eigenen Gewicht, wenn es 6 km lang ist. Wie lang dürfte ein doppelt so dickes Seil aus demselben Stoff sein? Und wie lang ein gleich dickes Seil im Wasser, wenn der Stoff die Dichte 3000 kg/m³ hat?',
    zh: '**厨房：** 切成小块的土豆比整个土豆熟得快，因为同样的质量有更大的表面积。\n\n**昆虫：** 甲虫从屋顶掉下来也没事。空气阻力由面积决定，重量由体积决定，而对小身体来说面积占上风。\n\n**玩具车：** 玩具车撞到墙上也不会瘪。相对来说，它比真汽车结实得多。\n\n**思考题：** 一根竖直悬挂的绳子长到 6 km 时会被自己的重量拉断。同样材料、粗一倍的绳子可以多长？如果材料的密度是 3000 kg/m³，同样粗的绳子在水里可以多长？',
    en: '**Kitchen:** small pieces of potato cook faster than a whole potato. They have more surface for the same mass.\n\n**Insects:** a beetle survives a fall from the roof. Air resistance depends on the area, weight on the volume, and for small bodies the area wins.\n\n**Toy cars:** a toy car rolled against a wall gets no dent. In proportion it is much more stable than a real car.\n\n**A problem to think about:** a rope hangs vertically and breaks under its own weight when it is 6 km long. How long could a rope of the same material be that is twice as thick? And how long a rope of the same thickness in water if the material has the density 3000 kg/m³?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Modell im Maßstab 1 : 20 wiegt 3 kg. Wie schwer ist das Original aus demselben Stoff?',
        zh: '1 : 20 的模型重 3 kg。同样材料的原物多重？',
        en: 'A model on a scale of 1 : 20 has a mass of 3 kg. What is the mass of the original made of the same material?'
      },
      options: [{ de: '60 kg', zh: '60 kg', en: '60 kg' }, { de: '1,2 t', zh: '1.2 t', en: '1.2 t' }, { de: '24 t', zh: '24 t', en: '24 t' }],
      answer: 2,
      explain: { de: '3 kg · 8000 = 24 000 kg.', zh: '3 kg × 8000 = 24 000 kg。', en: '3 kg · 8000 = 24,000 kg.' }
    },
    {
      q: {
        de: 'Ein Stoff hat die Dichte 2500 kg/m³ und hält 50 MPa aus. Wie hoch darf eine gleichmäßig dicke Säule sein? (g = 10 N/kg)',
        zh: '某材料密度 2500 kg/m³，能承受 50 MPa。粗细均匀的柱子最高多少？（g = 10 N/kg）',
        en: 'A material has the density 2500 kg/m³ and withstands 50 MPa. How high may a column of uniform thickness be? (g = 10 N/kg)'
      },
      options: [{ de: '200 m', zh: '200 m', en: '200 m' }, { de: '2000 m', zh: '2000 m', en: '2000 m' }, { de: '20 000 m', zh: '20 000 m', en: '20,000 m' }],
      answer: 1,
      explain: { de: '50 000 000 : 25 000 = 2000.', zh: '50 000 000 ÷ 25 000 = 2000。', en: '50,000,000 : 25,000 = 2000.' }
    },
    {
      q: { de: 'Warum wird ein Turm nach oben schlanker?', zh: '塔为什么越往上越细？', en: 'Why does a tower become slimmer towards the top?' },
      options: [
        { de: 'Weil weiter oben weniger Gewicht zu tragen ist.', zh: '因为越往上要承受的重量越小。', en: 'Because there is less weight to carry further up.' },
        { de: 'Weil die Schwerkraft oben fast verschwindet.', zh: '因为上面几乎没有重力。', en: 'Because gravity almost disappears at the top.' },
        { de: 'Weil schlanke Körper leichter aussehen.', zh: '因为细的东西看起来轻。', en: 'Because slim bodies look lighter.' }
      ],
      answer: 0,
      explain: {
        de: 'So wird jede Stelle ungefähr gleich stark belastet, und unten lastet insgesamt weniger.',
        zh: '这样各处受到的压强差不多，底部的总负担也更小。',
        en: 'This way every place is loaded about equally, and there is less load on the bottom altogether.'
      }
    }
  ],
  ledger: [
    { v: 8, calc: () => 8e6 / 1e6, note: '' },
    { v: 1000, calc: () => 8000 / 8, note: '' },
    { v: 200, calc: () => 8e7 / 400 / 1000, note: '' },
    { v: 100, calc: () => 200 / 2, note: '' },
    { v: 20, calc: () => 200 / 10, note: '' },
    { v: 2, calc: () => 200 / 100, note: '' },
    { v: 0.04, calc: () => 400 / 1e4, note: '' },
    { v: 600, calc: () => 12e6 / 2e4, note: '' },
    { v: 1500, calc: () => 36e6 / 24000, note: '' },
    { v: 5000, calc: () => 390e6 / 78000, note: '' },
    { v: 4000000, calc: () => 0.5 * 8e6, note: '' },
    { v: 80000, calc: () => 2 * 40000, note: '' },
    { v: 5, calc: () => 4e7 / 8 / 1e6, note: '' },
    { v: 25, calc: () => 5 / 0.0002 / 1000, note: '' },
    { v: 2.4, calc: () => 12 / 5, note: '' },
    { v: 24000, calc: () => 3 * 8000, note: '' },
    { v: 2000, calc: () => 50e6 / 25000, note: '' }
  ]
});
