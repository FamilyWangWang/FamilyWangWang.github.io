/* T-C10 · Blattfarben trennen und erkennen / 分离并辨认叶子的色素 / Separating and identifying leaf pigments */
Lab.lesson({
  id: 'T-C10',
  requires: [{ src: 'sims/blattfarben3d.js', module: true }],
  sim: () => Sims.blattfarben3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { probe: 'spinat', lauf: 0, tief: false, reset: true, locked: ['probe', 'lauf', 'tief', 'tipp'] },
      text: {
        de: 'Ein Blatt ist grün. Aber ist es **ein** Farbstoff oder sind es mehrere?\n\nSpinat wird mit einem Lösungsmittel zerrieben. Ein Tropfen des grünen Saftes kommt auf die **Startlinie** einer Platte mit einer dünnen weißen Schicht. Die Platte steht in einem Glas mit etwas **Laufmittel**, das in der Schicht langsam hochsteigt: [[chromatographie|Dünnschichtchromatographie]].\n\nIm echten Labor: Abzug an, keine Flammen! Das Laufmittel brennt leicht.',
        zh: '叶子是绿色的。但里面是**一种**色素，还是好几种？\n\n把菠菜加溶剂研碎，取一滴绿色的汁液点在薄层板的**起点线**上，板上有一层薄薄的白色涂层。板立在装有少许**展开剂**的玻璃缸里，展开剂沿涂层慢慢上升：这就是[[chromatographie|薄层色谱]]。\n\n在真正的实验室里：开通风橱，不能有明火！展开剂很容易燃烧。',
        en: 'A leaf is green. But is it **one** pigment or are there several?\n\nSpinach is ground up with a solvent. A drop of the green juice goes onto the **start line** of a plate with a thin white layer. The plate stands in a glass with a little **solvent**, which slowly climbs up in the layer: [[chromatographie|thin-layer chromatography]].\n\nIn a real lab: fume hood on, no flames! The solvent burns easily.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'spinat', lauf: 0, tief: true, hide: true, locked: ['probe', 'lauf', 'tief', 'tipp'] },
      text: {
        de: 'Jemand füllt zu viel Laufmittel ein. Die Startlinie steht **unter** der Oberfläche. Was geschieht?',
        zh: '有人倒了太多展开剂，起点线到了液面**以下**。会怎样？',
        en: 'Someone pours in too much solvent. The start line is **below** the surface. What happens?'
      },
      options: [
        { de: 'Die Trennung geht schneller.', zh: '分离得更快。', en: 'The separation goes faster.' },
        { de: 'Die Farbe löst sich in das Laufmittel im Glas.', zh: '颜色溶进缸里的展开剂。', en: 'The colour dissolves into the solvent in the glass.' },
        { de: 'Es ändert sich nichts.', zh: '没有任何变化。', en: 'Nothing changes.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { probe: 'spinat', lauf: 0, tief: true, reset: true, locked: ['probe', 'tipp'] },
      text: {
        de: 'Behebe den Fehler und lass das Laufmittel **80 mm** hoch steigen.',
        zh: '改正错误，让展开剂上升 **80 mm**。',
        en: 'Correct the mistake and let the solvent climb **80 mm**.'
      },
      goal: s => s.seen.includes('spinat:80:0'),
      done: {
        de: 'Vier Farbstoffe! Zwei grüne, **Chlorophyll a** und **b**, und zwei gelbe, **Carotin** und **Xanthophyll**. Im Blatt überdeckt das Grün die gelben Farben.',
        zh: '四种色素！两种绿色的：**叶绿素 a** 和 **b**；两种黄色的：**胡萝卜素**和**叶黄素**。在叶子里，绿色把黄色盖住了。',
        en: 'Four pigments! Two green ones, **chlorophyll a** and **b**, and two yellow ones, **carotene** and **xanthophyll**. In the leaf the green hides the yellow colours.'
      }
    },
    {
      type: 'explain',
      sim: { probe: 'spinat', lauf: 80, tief: false, locked: ['probe', 'lauf', 'tief', 'tipp'] },
      text: {
        de: 'Warum laufen sie verschieden weit? Jeder Farbstoff wird hin- und hergerissen:\n\n- Die weiße Schicht (Kieselgel) ist **polar** und hält polare Teilchen fest.\n- Das Laufmittel ist **unpolar** und nimmt unpolare Teilchen mit.\n\nCarotin ist ganz unpolar und eilt fast mit der Front nach oben. Xanthophyll hat zwei OH-Gruppen, klebt an der Schicht und bleibt zurück.',
        zh: '为什么它们走得远近不同？每种色素都被两边拉扯：\n\n- 白色涂层（硅胶）是**极性**的，会留住极性的分子。\n- 展开剂是**非极性**的，会带走非极性的分子。\n\n胡萝卜素完全没有极性，几乎和前沿一起往上跑。叶黄素有两个羟基（OH），会粘在涂层上，落在后面。',
        en: 'Why do they run different distances? Each pigment is pulled two ways:\n\n- The white layer (silica gel) is **polar** and holds on to polar particles.\n- The solvent is **non-polar** and carries non-polar particles along.\n\nCarotene is completely non-polar and hurries up almost with the front. Xanthophyll has two OH groups, sticks to the layer and stays behind.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'spinat', lauf: 80, tief: false, locked: ['probe', 'lauf', 'tief', 'tipp'] },
      text: {
        de: 'Bei einer Laufstrecke von **80 mm** steht Chlorophyll a bei **52 mm**. Wo stand es, als die Front erst bei **40 mm** war?',
        zh: '前沿走到 **80 mm** 时，叶绿素 a 在 **52 mm** 处。前沿才到 **40 mm** 时，它在哪里？',
        en: 'When the front has run **80 mm**, chlorophyll a is at **52 mm**. Where was it when the front was only at **40 mm**?'
      },
      options: [{ de: 'bei 12 mm', zh: '12 mm 处', en: 'at 12 mm' }, { de: 'bei 26 mm', zh: '26 mm 处', en: 'at 26 mm' }, { de: 'bei 40 mm', zh: '40 mm 处', en: 'at 40 mm' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { probe: 'spinat', lauf: 0, tief: false, reset: true, locked: ['probe', 'tief', 'tipp'] },
      text: {
        de: 'Prüfe es: Lies die Flecken bei **40 mm** und bei **80 mm** ab.',
        zh: '检验一下：分别在 **40 mm** 和 **80 mm** 时读出斑点的位置。',
        en: 'Check it: read off the spots at **40 mm** and at **80 mm**.'
      },
      goal: s => s.seen.includes('spinat:40:0') && s.seen.includes('spinat:80:0'),
      done: {
        de: '26 : 40 = 0,65 und 52 : 80 = 0,65. Dieses Verhältnis heißt **Rf-Wert**: Strecke des Flecks geteilt durch Strecke der Front. Bei gleicher Platte und gleichem Laufmittel ist er für jeden Farbstoff eine feste Zahl.',
        zh: '26 ÷ 40 = 0.65，52 ÷ 80 = 0.65。这个比值叫作 **Rf 值**：斑点走的距离除以前沿走的距离。板和展开剂相同，每种色素的 Rf 值就是固定的。',
        en: '26 : 40 = 0.65 and 52 : 80 = 0.65. This ratio is called the **Rf value**: distance of the spot divided by distance of the front. With the same plate and the same solvent it is a fixed number for every pigment.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'spinat', lauf: 80, tief: false, reset: true, locked: ['tief', 'tipp'] },
      text: {
        de: 'Untersuche nun ein **gelbes Herbstblatt** und lass die Front bis 80 mm steigen.',
        zh: '现在检验一片**秋天的黄叶**，让前沿上升到 80 mm。',
        en: 'Now examine a **yellow autumn leaf** and let the front climb to 80 mm.'
      },
      goal: s => s.seen.includes('herbst:80:0'),
      done: {
        de: 'Nur die beiden gelben Flecken sind da, wieder bei 76 mm und 20 mm. Die gelben Farbstoffe waren also schon im Sommer im Blatt. Im Herbst baut der Baum das Chlorophyll ab, und das Gelb wird sichtbar.',
        zh: '只有两个黄色斑点，又在 76 mm 和 20 mm 处。可见黄色素夏天就在叶子里。到了秋天，树把叶绿素分解掉，黄色就露了出来。',
        en: 'Only the two yellow spots are there, again at 76 mm and 20 mm. So the yellow pigments were already in the leaf in summer. In autumn the tree breaks down the chlorophyll, and the yellow becomes visible.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'x', lauf: 80, tief: false, tipp: '', reset: true, locked: ['probe', 'lauf', 'tief'] },
      text: {
        de: 'Eine unbekannte Probe zeigt zwei Flecken. Berechne ihre Rf-Werte und vergleiche:\n\nCarotin 0,95 · Chlorophyll a 0,65 · Chlorophyll b 0,45 · Xanthophyll 0,25',
        zh: '一个未知样品有两个斑点。算出它们的 Rf 值，再比较：\n\n胡萝卜素 0.95 · 叶绿素 a 0.65 · 叶绿素 b 0.45 · 叶黄素 0.25',
        en: 'An unknown sample shows two spots. Work out their Rf values and compare:\n\ncarotene 0.95 · chlorophyll a 0.65 · chlorophyll b 0.45 · xanthophyll 0.25'
      },
      goal: s => s.tipp === 'b',
      done: {
        de: '76 : 80 = 0,95 und 36 : 80 = 0,45: Carotin und Chlorophyll b. Genau so sucht man in Lebensmitteln nach Farbstoffen. Zur Sicherheit lässt man die reinen Stoffe **auf derselben Platte** mitlaufen.',
        zh: '76 ÷ 80 = 0.95，36 ÷ 80 = 0.45：胡萝卜素和叶绿素 b。检查食品中的色素用的就是这个方法。为了保险，还会让纯物质在**同一块板**上一起跑。',
        en: '76 : 80 = 0.95 and 36 : 80 = 0.45: carotene and chlorophyll b. This is exactly how one looks for dyes in food. To be sure, one lets the pure substances run along **on the same plate**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Front ist 60 mm weit gelaufen, ein Fleck 15 mm. Wie groß ist sein Rf-Wert?',
            zh: '前沿走了 60 mm，一个斑点走了 15 mm。它的 Rf 值是多少？',
            en: 'The front has run 60 mm, a spot 15 mm. What is its Rf value?'
          },
          options: [{ de: '0,25', zh: '0.25', en: '0.25' }, { de: '0,45', zh: '0.45', en: '0.45' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: '15 : 60 = 0,25', zh: '15 ÷ 60 = 0.25', en: '15 : 60 = 0.25' }
        },
        {
          q: {
            de: 'Warum zeichnet man die Startlinie mit Bleistift und nicht mit Filzstift?',
            zh: '为什么用铅笔画起点线，而不用水笔？',
            en: 'Why is the start line drawn in pencil and not with a felt-tip pen?'
          },
          options: [
            { de: 'Bleistift ist dunkler.', zh: '铅笔颜色更深。', en: 'Pencil is darker.' },
            { de: 'Filzstift haftet nicht auf der Platte.', zh: '水笔画不到板上。', en: 'Felt-tip does not stick to the plate.' },
            { de: 'Die Farbe des Filzstifts würde mitlaufen.', zh: '水笔的颜色会跟着跑。', en: 'The colour of the felt-tip would run along.' }
          ],
          answer: 2,
          explain: { de: 'Bleistift besteht aus Graphit. Er löst sich nicht.', zh: '铅笔芯是石墨，不会溶解。', en: 'Pencil is graphite. It does not dissolve.' }
        },
        {
          q: {
            de: 'Zwei Labore finden für denselben Farbstoff Rf 0,65 und Rf 0,40. Beide haben richtig gemessen. Was ist die wahrscheinlichste Erklärung?',
            zh: '两个实验室测同一种色素，得到 Rf 0.65 和 Rf 0.40，双方都测得没错。最可能的解释是什么？',
            en: 'Two labs find Rf 0.65 and Rf 0.40 for the same pigment. Both measured correctly. What is the most likely explanation?'
          },
          options: [
            { de: 'Eine Platte lief länger.', zh: '一块板跑的时间更长。', en: 'One plate ran for longer.' },
            { de: 'Sie benutzten verschiedene Laufmittel.', zh: '用了不同的展开剂。', en: 'They used different solvents.' },
            { de: 'Eine Platte war breiter.', zh: '一块板更宽。', en: 'One plate was wider.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Rf-Wert gilt nur für eine bestimmte Platte mit einem bestimmten Laufmittel.',
            zh: 'Rf 值只对特定的板和特定的展开剂成立。',
            en: 'The Rf value only holds for a certain plate with a certain solvent.'
          }
        }
      ]
    }
  ]
});
