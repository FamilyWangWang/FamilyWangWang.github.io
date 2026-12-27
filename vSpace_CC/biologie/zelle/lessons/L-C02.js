/* L-C02 · DNA: der Bauplan in der Doppelhelix / DNA：双螺旋里的蓝图 / DNA: the blueprint in the double helix */
Lab.lesson({
  id: 'L-C02',
  requires: [{ src: 'sims/dna3d.js', module: true }],
  sim: () => Sims.dna3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'helix', tw: 100, auf: 0, neu: false, reset: true, locked: ['ba', 'bt', 'bg', 'bc', 'tw', 'auf', 'neu'] },
      text: {
        de: 'Im [[zellkern]] fast jeder deiner Zellen liegt ein Bauplan. Er steht auf der [[dna]], einem sehr dünnen, sehr langen Faden.\n\nDas Modell zeigt ein winziges Stück davon. Zwei Stränge winden sich umeinander, das heißt [[doppelhelix]]. Dazwischen liegen Sprossen aus je zwei Basen. Es gibt nur vier Basen: **A** (Adenin), **T** (Thymin), **G** (Guanin) und **C** (Cytosin).',
        zh: '在你几乎每个细胞的[[zellkern]]里，都有一份蓝图。它写在[[dna]]上，那是一条极细极长的线。\n\n模型展示了其中极小的一段。两条链互相缠绕，叫做[[doppelhelix]]。中间是一级级“横档”，每级由两个碱基组成。碱基只有四种：**A**（腺嘌呤）、**T**（胸腺嘧啶）、**G**（鸟嘌呤）和 **C**（胞嘧啶）。',
        en: 'In the [[zellkern]] of almost every one of your cells there is a blueprint. It is written on the [[dna]], a very thin, very long thread.\n\nThe model shows a tiny piece of it. Two strands wind around each other, which is called a [[doppelhelix]]. Between them lie rungs made of two bases each. There are only four bases: **A** (adenine), **T** (thymine), **G** (guanine) and **C** (cytosine).'
      }
    },
    {
      type: 'task',
      sim: { teil: 'helix', tw: 100, auf: 0, neu: false, reset: true, locked: ['ba', 'bt', 'bg', 'bc', 'auf', 'neu'] },
      text: {
        de: 'Drehe die Helix ganz auf, bis die Verdrehung 0 % ist. Sieh dir die Sprossen an. Drehe sie danach wieder auf 100 %.',
        zh: '把螺旋完全解开，直到扭转为 0 %，看看那些横档。然后再转回 100 %。',
        en: 'Untwist the helix completely until the twist is 0 %. Look at the rungs. Then twist it back to 100 %.'
      },
      goal: s => s.seen.includes('tw:0') && s.tw === 100,
      done: {
        de: 'Unverdreht ist die DNA eine Leiter. Jede Sprosse ist gleich breit. Bei 100 % macht die Helix auf 10 Sprossen eine volle Umdrehung.',
        zh: '解开后，DNA 像一把梯子，每级横档一样宽。扭转 100 % 时，每 10 级横档正好转一圈。',
        en: 'Untwisted, DNA is a ladder. Every rung is equally wide. At 100 % the helix makes one full turn in 10 rungs.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bau', n: 0, wahl: '', ok: true, hide: true, locked: ['ba', 'bt', 'bg', 'bc'] },
      text: {
        de: 'In der DNA des Menschen sind rund 30 % der Basen A, 30 % T, 20 % G und 20 % C. Welche Regel für die Sprossen erklärt, dass A genauso oft vorkommt wie T und G genauso oft wie C?',
        zh: '人的 DNA 中，大约 30 % 的碱基是 A，30 % 是 T，20 % 是 G，20 % 是 C。横档的哪条规则能解释 A 和 T 一样多、G 和 C 一样多？',
        en: 'In human DNA about 30 % of the bases are A, 30 % T, 20 % G and 20 % C. Which rule for the rungs explains why A is as common as T and G as common as C?'
      },
      options: [
        { de: 'A sitzt immer bei G, T immer bei C.', zh: 'A 总是配 G，T 总是配 C。', en: 'A always sits with G, T always with C.' },
        { de: 'Jede Base sitzt immer bei einer gleichen.', zh: '每个碱基总是配相同的碱基。', en: 'Each base always sits with one of the same kind.' },
        { de: 'A sitzt immer bei T, G immer bei C.', zh: 'A 总是配 T，G 总是配 C。', en: 'A always sits with T, G always with C.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bau', n: 0, wahl: '', ok: true, reset: true, locked: [] },
      text: {
        de: 'Baue den zweiten Strang: Wähle für jeden Platz die passende Base. Probiere ruhig auch falsche aus und lies, warum sie nicht passen.',
        zh: '搭出第二条链：为每个位置选择合适的碱基。也可以试试错的，读一读为什么不合适。',
        en: 'Build the second strand: choose the fitting base for each place. Feel free to try wrong ones too and read why they do not fit.'
      },
      goal: s => s.seen.includes('fertig'),
      done: {
        de: 'Zu ATGCCGTAAC gehört TACGGCATTG. A und G sind groß, T und C klein. Nur eine große und eine kleine füllen die Sprosse genau, und nur A mit T und G mit C haften gut aneinander. So ein Paar heißt [[basenpaar]].',
        zh: '与 ATGCCGTAAC 配对的是 TACGGCATTG。A 和 G 较大，T 和 C 较小。只有一大一小才能正好填满横档，而且只有 A 与 T、G 与 C 能牢牢连在一起。这样的一对叫[[basenpaar]]。',
        en: 'TACGGCATTG belongs to ATGCCGTAAC. A and G are large, T and C small. Only one large and one small base fill the rung exactly, and only A with T and G with C hold together well. Such a pair is called a [[basenpaar]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'helix', tw: 100, auf: 6, neu: false, hide: true, locked: ['ba', 'bt', 'bg', 'bc', 'tw', 'auf', 'neu'] },
      text: {
        de: 'Bevor sich eine Zelle teilt, muss sie ihre DNA verdoppeln. Dazu öffnet sich die Leiter in der Mitte. An **jeden** der beiden alten Stränge lagern sich neue, passende Basen an. Was entsteht?',
        zh: '细胞分裂之前，必须把 DNA 复制一份。为此，梯子从中间打开，**每条**旧链都接上新的、合适的碱基。结果会得到什么？',
        en: 'Before a cell divides, it must double its DNA. For this the ladder opens down the middle. New, fitting bases attach to **each** of the two old strands. What is the result?'
      },
      options: [
        {
          de: 'zwei gleiche Doppelstränge, jeder mit einem alten und einem neuen Strang',
          zh: '两条相同的双链，各有一条旧链和一条新链',
          en: 'two identical double strands, each with one old and one new strand'
        },
        { de: 'ein ganz alter und ein ganz neuer Doppelstrang', zh: '一条全旧的双链和一条全新的双链', en: 'one entirely old and one entirely new double strand' },
        { de: 'zwei Doppelstränge mit verschiedenen Bauplänen', zh: '两条蓝图不同的双链', en: 'two double strands with different blueprints' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'helix', tw: 100, auf: 0, neu: false, reset: true, locked: ['ba', 'bt', 'bg', 'bc'] },
      text: {
        de: 'Verdopple die DNA: Öffne alle 10 Paare und lagere neue Partnerbasen an. Vergleiche im Schema die beiden Doppelstränge.',
        zh: '复制 DNA：打开全部 10 对，并接上新的配对碱基。在示意图中比较两条双链。',
        en: 'Double the DNA: open all 10 pairs and add new partner bases. Compare the two double strands in the diagram.'
      },
      goal: s => s.seen.includes('kopie'),
      done: {
        de: 'Aus einem Doppelstrang sind zwei gleiche geworden. In jedem ist ein alter Strang (grau) erhalten geblieben, der neue ist violett. Das heißt [[replikation]].',
        zh: '一条双链变成了两条相同的双链。每条里都保留着一条旧链（灰色），新链是紫色。这叫[[replikation]]。',
        en: 'One double strand has become two identical ones. In each of them one old strand (grey) has been kept, the new one is violet. This is called [[replikation]].'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Auf einem Strang steht GATTC. Was steht gegenüber?', zh: '一条链上是 GATTC。对面是什么？', en: 'One strand reads GATTC. What is opposite?' },
          options: [{ de: 'GATTC', zh: 'GATTC', en: 'GATTC' }, { de: 'CTAAG', zh: 'CTAAG', en: 'CTAAG' }, { de: 'AGCCT', zh: 'AGCCT', en: 'AGCCT' }],
          answer: 1,
          explain: { de: 'G–C, A–T, T–A, T–A, C–G.', zh: 'G–C、A–T、T–A、T–A、C–G。', en: 'G–C, A–T, T–A, T–A, C–G.' }
        },
        {
          q: {
            de: 'In einer doppelsträngigen DNA sind 20 % der Basen G. Wie viel Prozent sind A?',
            zh: '某段双链 DNA 中，20 % 的碱基是 G。A 占百分之几？',
            en: 'In a double-stranded DNA 20 % of the bases are G. What percentage is A?'
          },
          options: [{ de: '20 %', zh: '20 %', en: '20 %' }, { de: '60 %', zh: '60 %', en: '60 %' }, { de: '30 %', zh: '30 %', en: '30 %' }],
          answer: 2,
          explain: {
            de: 'C hat auch 20 %. Es bleiben 60 % für A und T, also je 30 %.',
            zh: 'C 也是 20 %。剩下 60 % 归 A 和 T，各 30 %。',
            en: 'C also has 20 %. That leaves 60 % for A and T, so 30 % each.'
          }
        },
        {
          q: {
            de: 'Warum kann eine Zelle aus einem einzelnen Strang den ganzen Doppelstrang wiederherstellen?',
            zh: '为什么细胞能用一条单链重建整条双链？',
            en: 'Why can a cell rebuild the whole double strand from a single strand?'
          },
          options: [
            { de: 'Weil zu jeder Base nur eine bestimmte Partnerbase gehört.', zh: '因为每种碱基只有一种特定的配对碱基。', en: 'Because each base has only one particular partner base.' },
            { de: 'Weil beide Stränge gleich lang sind.', zh: '因为两条链一样长。', en: 'Because both strands are equally long.' },
            { de: 'Weil in jedem Strang alle vier Basen gleich oft vorkommen.', zh: '因为每条链中四种碱基一样多。', en: 'Because all four bases are equally common in each strand.' }
          ],
          answer: 0,
          explain: { de: 'Jeder Strang legt damit den anderen Buchstabe für Buchstabe fest.', zh: '因此，每条链都逐个字母地决定了另一条。', en: 'So each strand fixes the other letter by letter.' }
        }
      ]
    }
  ]
});
