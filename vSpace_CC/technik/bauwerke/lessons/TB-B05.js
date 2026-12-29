/* TB-B05 · Die Papierbrücke: Ein Blatt trägt mehr, wenn du es faltest / 纸桥：折一折，一张纸就能承重 / The paper bridge: a sheet carries more when folded */
Lab.lesson({
  id: 'TB-B05',
  requires: [{ src: 'sims/papier3d.js', module: true }],
  sim: () => Sims.papier3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { form: 'flach', m: 0, x: 'mitte', reset: true, locked: ['form', 'm', 'x'] },
      text: {
        de: 'Zwei Bücherstapel, dazwischen **20 cm** Luft, darüber ein einziges Blatt A4-Papier. Es wiegt 5 g.\n\nDas ist eine beliebte Aufgabe in Technikwettbewerben: Baue aus Papier eine Brücke, die möglichst viel trägt. Kleben und zusätzliches Material sind verboten, **falten** ist erlaubt.',
        zh: '两叠书，中间空出 **20 cm**，上面搭一张 A4 纸，重 5 g。\n\n这是技术竞赛里常见的题目：用纸造一座桥，承重越大越好。不许粘贴，不许加别的材料，但可以**折**。',
        en: 'Two stacks of books, a gap of **20 cm** between them, a single sheet of A4 paper across. It weighs 5 g.\n\nThis is a popular task in engineering contests: build a bridge from paper that carries as much as possible. Glue and extra material are forbidden, **folding** is allowed.'
      }
    },
    {
      type: 'predict',
      sim: { form: 'flach', m: 0, x: 'mitte', reset: true, locked: ['form', 'm', 'x'] },
      text: {
        de: 'Das Blatt liegt flach auf den Büchern. Du stellst in der Mitte ein Gewicht von 20 g darauf (so viel wie drei Münzen zu 1 €). Was geschieht?',
        zh: '纸平放在书上。你在中间放一个 20 g 的重物（约等于三枚 1 欧元硬币）。会怎样？',
        en: 'The sheet lies flat on the books. You put a weight of 20 g in the middle (as much as three 1 € coins). What happens?'
      },
      options: [
        { de: 'Es trägt das Gewicht und biegt sich kaum.', zh: '能承住，几乎不弯。', en: 'It carries the weight and hardly bends.' },
        { de: 'Es reißt in der Mitte durch.', zh: '从中间撕裂。', en: 'It tears in the middle.' },
        { de: 'Es biegt sich durch und rutscht in die Lücke.', zh: '弯下去，滑进空隙里。', en: 'It sags and slides into the gap.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { form: 'flach', m: 0, x: 'mitte', reset: true, locked: ['x'] },
      text: {
        de: 'Prüfe das flache Blatt. Knicke danach die beiden **Ränder** hoch und belaste, bis auch diese Brücke einstürzt.',
        zh: '先检验平放的纸。然后把两条**边**折起来，加重直到这座桥也塌掉。',
        en: 'Test the flat sheet. Then fold up the two **edges** and load it until this bridge collapses as well.'
      },
      goal: s => s.seen.includes('b:flach:mitte') && s.seen.includes('b:u:mitte'),
      done: {
        de: 'Flach: nur 10 g. Mit hochgeknickten Rändern: 120 g. Es ist dasselbe Papier! Gerissen ist nichts, das Blatt hat sich nur verbogen. Gegen Biegen hilft **Höhe**.',
        zh: '平放：只能承 10 g。折起两边：120 g。纸还是那张纸！它没有破，只是弯了。要抵抗弯曲，靠的是**高度**。',
        en: 'Flat: only 10 g. With folded edges: 120 g. It is the same paper! Nothing tore, the sheet only bent. What helps against bending is **height**.'
      }
    },
    {
      type: 'predict',
      sim: { form: 'zick2', m: 0, x: 'mitte', hide: true, reset: true, locked: ['form', 'm', 'x'] },
      text: {
        de: 'Jetzt faltest du das Blatt im **Zickzack**, einmal mit 2 cm hohen Falten, einmal mit 1 cm hohen. In beiden Fällen brauchst du genau ein Blatt. Welche Brücke trägt mehr?',
        zh: '现在把纸折成**锯齿形**：一种褶高 2 cm，一种褶高 1 cm，都正好用一张纸。哪座桥承重更大？',
        en: 'Now you fold the sheet into a **zigzag**, once with folds 2 cm high, once with folds 1 cm high. In both cases you use exactly one sheet. Which bridge carries more?'
      },
      options: [
        { de: 'die mit den 2 cm hohen Falten', zh: '褶高 2 cm 的', en: 'the one with the 2 cm folds' },
        { de: 'die mit den 1 cm hohen Falten', zh: '褶高 1 cm 的', en: 'the one with the 1 cm folds' },
        { de: 'beide gleich viel, es ist gleich viel Papier', zh: '一样多，因为纸一样多', en: 'both the same, it is the same amount of paper' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { form: 'zick2', m: 0, x: 'mitte', reset: true, locked: ['x'] },
      text: { de: 'Belaste **beide** Zickzackbrücken bis zum Einsturz.', zh: '把**两座**锯齿桥都加重到塌掉。', en: 'Load **both** zigzag bridges until they collapse.' },
      goal: s => s.seen.includes('b:zick2:mitte') && s.seen.includes('b:zick1:mitte'),
      done: {
        de: '260 g gegen 140 g. Je weiter das Papier oben und unten auseinanderliegt, desto schwerer lässt es sich biegen. Beim Biegen wird die Oberseite gestaucht und die Unterseite gedehnt.',
        zh: '260 g 对 140 g。上下两部分的纸离得越远，就越难弯曲。弯曲时，上面受压，下面受拉。',
        en: '260 g against 140 g. The further apart the paper lies at the top and bottom, the harder it is to bend. When bending, the top is squeezed and the bottom is stretched.'
      }
    },
    {
      type: 'predict',
      sim: { form: 'zick2', m: 260, x: 'mitte', hide: true, reset: true, locked: ['form', 'm', 'x'] },
      text: {
        de: 'Die 2-cm-Brücke trägt in der Mitte höchstens 260 g. Du schiebst das Gewicht nun nahe an ein **Buch** heran. Wie viel trägt sie dort?',
        zh: '褶高 2 cm 的桥在中间最多承 260 g。现在把重物移到靠近一侧**书**的地方，那里能承多少？',
        en: 'The 2 cm bridge carries at most 260 g in the middle. Now you move the weight close to one of the **books**. How much does it carry there?'
      },
      options: [
        { de: 'weniger als 260 g', zh: '少于 260 g', en: 'less than 260 g' },
        { de: 'mehr als 260 g', zh: '多于 260 g', en: 'more than 260 g' },
        { de: 'wieder genau 260 g', zh: '仍然正好 260 g', en: 'exactly 260 g again' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { form: 'zick2', m: 0, x: 'rand', reset: true, locked: ['form', 'x'] },
      text: {
        de: 'Lass die Brücke mit dem Gewicht am Rand mindestens **400 g** tragen.',
        zh: '让重物靠边放，使桥至少承住 **400 g**。',
        en: 'With the weight near the edge, let the bridge carry at least **400 g**.'
      },
      goal: s => s.x === 'rand' && s.form === 'zick2' && s.m >= 400 && s.m <= 520,
      done: {
        de: 'Das hält. In diesem Modell trägt sie am Rand doppelt so viel. In der Mitte hat das Gewicht den längsten Hebel. Deshalb prüfen Wettbewerbe Brücken immer in der Mitte.',
        zh: '承住了。在这个模型里，靠边能承两倍。重物在中间时力臂最长，所以竞赛总在中间加载。',
        en: 'It holds. In this model it carries twice as much near the edge. In the middle the weight has the longest lever arm. That is why contests always test bridges in the middle.'
      }
    },
    {
      type: 'task',
      sim: { form: 'zick1', m: 0, x: 'mitte', reset: true, locked: ['x'] },
      text: {
        de: 'Jetzt sind drei Blätter erlaubt: ein Zickzack mit einem glatten Blatt oben und einem unten. Das ist **Wellpappe**. Finde ihre Höchstlast.',
        zh: '现在允许用三张纸：一张锯齿形，上下各一张平的。这就是**瓦楞纸板**。找出它的最大载重。',
        en: 'Now three sheets are allowed: a zigzag with one flat sheet on top and one below. This is **corrugated board**. Find its maximum load.'
      },
      goal: s => s.seen.includes('b:wabe:mitte'),
      done: {
        de: '900 g! Die drei Blätter wiegen 15 g, die Brücke trägt also das 60-Fache ihrer Masse. Die glatten Blätter halten die Falten fest, sie können sich nicht mehr spreizen.',
        zh: '900 g！三张纸重 15 g，桥能承受自身质量的 60 倍。上下两张平纸把褶固定住，使它们不会张开。',
        en: '900 g! The three sheets weigh 15 g, so the bridge carries 60 times its own mass. The flat sheets hold the folds in place, they can no longer spread.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Brücke A wiegt 5 g und trägt 260 g. Brücke B wiegt 20 g und trägt 600 g. Der Wettbewerb wertet Last geteilt durch Eigenmasse. Wer gewinnt?',
            zh: '桥 A 重 5 g，承 260 g；桥 B 重 20 g，承 600 g。比赛按“载重除以自重”评分。谁赢？',
            en: 'Bridge A weighs 5 g and carries 260 g. Bridge B weighs 20 g and carries 600 g. The contest scores load divided by own mass. Who wins?'
          },
          options: [{ de: 'Brücke A', zh: '桥 A', en: 'bridge A' }, { de: 'Brücke B', zh: '桥 B', en: 'bridge B' }, { de: 'unentschieden', zh: '平局', en: 'a draw' }],
          answer: 0,
          explain: { de: 'A schafft 52, B nur 30.', zh: 'A 是 52，B 只有 30。', en: 'A reaches 52, B only 30.' }
        },
        {
          q: {
            de: 'Du willst ein Lineal als Brücke benutzen, das möglichst wenig durchbiegt. Wie legst du es?',
            zh: '你想用一把尺子当桥，要它尽量少弯。怎么放？',
            en: 'You want to use a ruler as a bridge that sags as little as possible. How do you place it?'
          },
          options: [
            { de: 'flach auf die breite Seite', zh: '宽面朝下平放', en: 'flat on its wide side' },
            { de: 'hochkant', zh: '窄边立起来', en: 'on its narrow edge' },
            { de: 'egal, es ist dasselbe Lineal', zh: '都一样，尺子没变', en: 'no matter, it is the same ruler' }
          ],
          answer: 1,
          explain: { de: 'Hochkant ist es höher, also viel steifer.', zh: '立起来更高，所以硬得多。', en: 'On its edge it is taller, so much stiffer.' }
        },
        {
          q: {
            de: 'Warum prüft man jede Brücke mehrmals mit einem neuen Blatt?',
            zh: '为什么每种桥都要换新纸多测几次？',
            en: 'Why does one test each bridge several times with a new sheet?'
          },
          options: [
            { de: 'damit das Papier trocknet', zh: '为了让纸变干', en: 'so that the paper dries' },
            { de: 'damit der Bücherstapel höher wird', zh: '为了让书堆更高', en: 'so that the stack of books gets higher' },
            { de: 'weil ein geknicktes Blatt schwächer ist und Werte streuen', zh: '因为压皱的纸变弱了，而且数值会有波动', en: 'because a buckled sheet is weaker and values scatter' }
          ],
          answer: 2,
          explain: {
            de: 'Ein Einsturz hinterlässt Knicke. Das wäre kein fairer zweiter Versuch.',
            zh: '塌过一次就留下了折痕，再测就不公平了。',
            en: 'A collapse leaves creases. That would not be a fair second trial.'
          }
        }
      ]
    }
  ]
});
