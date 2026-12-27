/* L-B01 · Die Zelle: Tier und Pflanze / 细胞：动物与植物 / The cell: animal and plant */
Lab.lesson({
  id: 'L-B01',
  requires: [{ src: 'sims/zelle3d.js', module: true }],
  sim: () => Sims.zelle3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { zelle: 'mund', teil: '', reset: true, locked: ['zelle', 'teil'] },
      text: {
        de: 'Alle Lebewesen bestehen aus [[zelle]]n. Die meisten sind so klein, dass man sie nur im Mikroskop sieht.\n\nUnten siehst du Zellen aus der Mundschleimhaut eines Menschen, 400-fach vergrößert. Die Kerne sind blau angefärbt. Oben steht das Modell einer solchen Zelle, aufgeschnitten und stark vergrößert. Die Farben sind im Modell frei gewählt.',
        zh: '所有生物都由[[zelle]]构成。大多数细胞非常小，只有在显微镜下才看得见。\n\n下面是人的口腔黏膜细胞，放大 400 倍，细胞核染成了蓝色。上面是这种细胞的模型，已经切开并放得很大。模型中的颜色是人为选定的。',
        en: 'All living things are made of [[zelle|cells]]. Most are so small that you can only see them in a microscope.\n\nBelow you see cells from the inside of a human cheek, magnified 400 times. The nuclei are stained blue. Above is the model of such a cell, cut open and greatly enlarged. The colours in the model are freely chosen.'
      }
    },
    {
      type: 'task',
      sim: { zelle: 'mund', teil: '', reset: true, locked: ['zelle'] },
      text: {
        de: 'Suche in der Mundzelle diese vier Teile: Zellkern, Zellmembran, Zellplasma und Mitochondrien. Lies jeweils, wozu sie da sind.',
        zh: '在口腔细胞中找出这四个部分：细胞核、细胞膜、细胞质和线粒体，并读一读它们各有什么作用。',
        en: 'Find these four parts in the cheek cell: nucleus, cell membrane, cytoplasm and mitochondria. Read what each one is for.'
      },
      goal: s => ['kern', 'membran', 'plasma', 'mito'].every(x => s.seen.includes('mund:' + x)),
      done: {
        de: 'Diese vier Teile haben die Zellen von Tieren und von Pflanzen. Im Lichtmikroskop erkennst du davon nur Kern und Plasma gut. Die Membran ist zu dünn, und die Mitochondrien sind zu klein.',
        zh: '动物细胞和植物细胞都有这四个部分。其中，光学显微镜只能清楚地看到细胞核和细胞质。细胞膜太薄，线粒体太小。',
        en: 'Animal cells and plant cells both have these four parts. In a light microscope you can only make out the nucleus and the cytoplasm well. The membrane is too thin and the mitochondria are too small.'
      }
    },
    {
      type: 'predict',
      sim: { zelle: 'mund', teil: '', hide: true, locked: ['zelle', 'teil'] },
      text: {
        de: 'Ein grünes Blatt hat keine Knochen und steht trotzdem fest. Es stellt seine Nahrung mit Licht selbst her. Welche drei Teile hat eine Blattzelle **zusätzlich** zu denen der Mundzelle?',
        zh: '绿叶没有骨头，却能挺立；它还能利用光自己制造养分。与口腔细胞相比，叶细胞**多出**哪三个部分？',
        en: 'A green leaf has no bones and still stands firm. It makes its own food with light. Which three parts does a leaf cell have **in addition** to those of the cheek cell?'
      },
      options: [
        { de: 'Zellkern, Zellmembran, Zellplasma', zh: '细胞核、细胞膜、细胞质', en: 'nucleus, cell membrane, cytoplasm' },
        { de: 'Zellwand, Chloroplasten, große Vakuole', zh: '细胞壁、叶绿体、大液泡', en: 'cell wall, chloroplasts, large vacuole' },
        { de: 'Zellwand, Zellkern, Mitochondrien', zh: '细胞壁、细胞核、线粒体', en: 'cell wall, nucleus, mitochondria' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { zelle: 'pest', teil: '', reset: true, locked: [] },
      text: {
        de: 'Prüfe es an der Wasserpest, einer Wasserpflanze: Zeige die drei zusätzlichen Teile. Schau dann nach, ob die Blattzelle auch Mitochondrien hat.',
        zh: '用水草“水蕴草”来检验：显示多出来的三个部分。再看看叶细胞是否也有线粒体。',
        en: 'Check it with waterweed, a water plant: show the three additional parts. Then look whether the leaf cell has mitochondria as well.'
      },
      goal: s => ['wand', 'chloro', 'vak', 'mito'].every(x => s.seen.includes('pest:' + x)),
      done: {
        de: 'Die [[zellwand]] und die pralle [[vakuole]] machen die Zelle fest. In den [[chloroplasten]] entsteht mit Licht Traubenzucker. Mitochondrien hat die Blattzelle auch, denn auch sie braucht Energie.',
        zh: '[[zellwand]]和饱满的[[vakuole]]使细胞坚挺。在[[chloroplasten]]里，利用光制造葡萄糖。叶细胞也有线粒体，因为它同样需要能量。',
        en: 'The [[zellwand]] and the full [[vakuole]] make the cell firm. In the [[chloroplasten]] glucose is made with light. The leaf cell has mitochondria too, because it also needs energy.'
      }
    },
    {
      type: 'predict',
      sim: { zelle: 'pest', teil: '', hide: true, locked: ['zelle', 'teil'] },
      text: {
        de: 'Eine Küchenzwiebel wächst zum großen Teil unter der Erde. Die dünne Haut zwischen ihren Schichten ist durchsichtig, nicht grün. Welcher Teil fehlt den Zellen dieser Zwiebelhaut?',
        zh: '洋葱大部分长在土里。它各层之间的薄皮是透明的，不是绿色。这种表皮细胞缺少哪个部分？',
        en: 'A kitchen onion grows mostly underground. The thin skin between its layers is transparent, not green. Which part is missing in the cells of this onion skin?'
      },
      options: [
        { de: 'die Zellwand', zh: '细胞壁', en: 'the cell wall' },
        { de: 'der Zellkern', zh: '细胞核', en: 'the nucleus' },
        { de: 'die Chloroplasten', zh: '叶绿体', en: 'the chloroplasts' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { zelle: 'zwiebel', teil: '', reset: true, locked: [] },
      text: {
        de: 'Untersuche die Zwiebelhaut: Zeige Chloroplasten, Zellwand und Vakuole.',
        zh: '研究洋葱表皮：显示叶绿体、细胞壁和液泡。',
        en: 'Examine the onion skin: show chloroplasts, cell wall and vacuole.'
      },
      goal: s => ['chloro', 'wand', 'vak'].every(x => s.seen.includes('zwiebel:' + x)),
      done: {
        de: 'Die Zwiebelhaut hat keine Chloroplasten, aber Zellwand und Vakuole. Es ist also eine Pflanzenzelle, auch ohne Grün. Zellen sind für ihre Aufgabe gebaut, und ohne Licht lohnen sich Chloroplasten nicht.',
        zh: '洋葱表皮没有叶绿体，但有细胞壁和液泡。所以它虽然不绿，仍是植物细胞。细胞的构造适合它的任务，没有光，叶绿体就派不上用场。',
        en: 'The onion skin has no chloroplasts, but it has a cell wall and a vacuole. So it is a plant cell even without any green. Cells are built for their job, and without light chloroplasts are of no use.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was stimmt für eine Zelle aus einem grünen Blatt?', zh: '关于绿叶细胞，哪一项正确？', en: 'What is true of a cell from a green leaf?' },
          options: [
            { de: 'Sie hat Chloroplasten statt Mitochondrien.', zh: '它有叶绿体，没有线粒体。', en: 'It has chloroplasts instead of mitochondria.' },
            { de: 'Sie hat Chloroplasten und Mitochondrien.', zh: '它既有叶绿体，又有线粒体。', en: 'It has chloroplasts and mitochondria.' },
            { de: 'Sie hat weder Chloroplasten noch Mitochondrien.', zh: '它既没有叶绿体，也没有线粒体。', en: 'It has neither chloroplasts nor mitochondria.' }
          ],
          answer: 1,
          explain: {
            de: 'Chloroplasten bauen Traubenzucker auf, Mitochondrien setzen daraus Energie frei. Die Blattzelle braucht beides.',
            zh: '叶绿体制造葡萄糖，线粒体从中释放能量。叶细胞两者都需要。',
            en: 'Chloroplasts build glucose, mitochondria release energy from it. The leaf cell needs both.'
          }
        },
        {
          q: {
            de: 'Im Mikroskop siehst du eine Zelle mit Zellwand und Zellkern, aber ohne Chloroplasten. Woher kann sie stammen?',
            zh: '你在显微镜下看到一个细胞：有细胞壁和细胞核，但没有叶绿体。它可能来自哪里？',
            en: 'In the microscope you see a cell with a cell wall and a nucleus but no chloroplasts. Where can it come from?'
          },
          options: [
            { de: 'aus der Haut einer Zwiebel', zh: '洋葱表皮', en: 'from the skin of an onion' },
            { de: 'aus der Mundschleimhaut', zh: '口腔黏膜', en: 'from the inside of a cheek' },
            { de: 'aus dem grünen Blatt der Wasserpest', zh: '水蕴草的绿叶', en: 'from the green leaf of waterweed' }
          ],
          answer: 0,
          explain: {
            de: 'Die Zellwand schließt den Menschen aus, die fehlenden Chloroplasten schließen das grüne Blatt aus.',
            zh: '有细胞壁，排除人；没有叶绿体，排除绿叶。',
            en: 'The cell wall rules out the human, the missing chloroplasts rule out the green leaf.'
          }
        },
        {
          q: { de: 'Welche Aufgabe hat die Zellmembran?', zh: '细胞膜的作用是什么？', en: 'What is the job of the cell membrane?' },
          options: [
            { de: 'Sie gibt der Pflanzenzelle ihre feste, eckige Form.', zh: '使植物细胞具有坚固的方形。', en: 'It gives the plant cell its firm, box-like shape.' },
            { de: 'Sie enthält die Erbinformation.', zh: '含有遗传信息。', en: 'It holds the genetic information.' },
            {
              de: 'Sie bestimmt mit, welche Stoffe in die Zelle hinein- und hinauskommen.',
              zh: '参与决定哪些物质能进出细胞。',
              en: 'It helps to decide which substances get into and out of the cell.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Halt gibt die Zellwand, die Erbinformation liegt vor allem im Zellkern.',
            zh: '提供支撑的是细胞壁，遗传信息主要在细胞核里。',
            en: 'Support comes from the cell wall, the genetic information is mainly in the nucleus.'
          }
        }
      ]
    }
  ]
});
