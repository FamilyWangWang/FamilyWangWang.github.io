/* L-C13 · Chromosomen sortieren: das Karyogramm / 给染色体排队：核型图 / Sorting chromosomes: the karyogram */
Lab.lesson({
  id: 'L-C13',
  requires: [{ src: 'sims/karyo3d.js', module: true }],
  sim: () => Sims.karyo3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { p: 'A', n: 0, tipp: '', reset: true, locked: ['p', 'tipp'] },
      text: {
        de: 'Kurz vor einer Zellteilung sind die **Chromosomen** dick und gut zu sehen. Man fotografiert sie, färbt sie an und ordnet sie nach drei Merkmalen: **Länge**, Lage der **Einschnürung** und Bandenmuster.\n\nDas fertige Bild heißt **Karyogramm**. Schiebe den Regler und ordne die 23 Gruppen.',
        zh: '细胞即将分裂时，**染色体**又粗又清楚。人们把它们拍照、染色，再按三个特征排列：**长度**、**缢缩处（着丝粒）**的位置和条带图案。\n\n排好的图叫**核型图**。拖动滑块，排好 23 组。',
        en: 'Shortly before a cell divides, the **chromosomes** are thick and easy to see. They are photographed, stained and ordered by three features: **length**, position of the **constriction** and pattern of bands.\n\nThe finished picture is called a **karyogram**. Move the slider and sort the 23 groups.'
      }
    },
    {
      type: 'task',
      sim: { p: 'A', n: 0, tipp: '', reset: true, locked: ['p', 'tipp'] },
      text: { de: 'Ordne **Probe 1** vollständig und zähle die Chromosomen.', zh: '把**样品 1** 全部排好，数一数染色体。', en: 'Sort **sample 1** completely and count the chromosomes.' },
      goal: s => s.seen.includes('fertig:A'),
      done: {
        de: '46 Chromosomen: 22 Paare und zwei X. Von jedem Paar stammt eines von der Mutter und eines vom Vater. Zwei X-Chromosomen, also in der Regel eine Frau. Man schreibt **46,XX**.',
        zh: '46 条：22 对加两条 X。每一对中，一条来自母亲，一条来自父亲。两条 X，通常是女性。写作 **46,XX**。',
        en: '46 chromosomes: 22 pairs and two X. In each pair one comes from the mother and one from the father. Two X chromosomes, so usually a woman. One writes **46,XX**.'
      }
    },
    {
      type: 'predict',
      sim: { p: 'B', n: 0, tipp: '', hide: true, reset: true, locked: ['p', 'n', 'tipp'] },
      text: {
        de: '**Probe 2** stammt von einem Mann. Worin unterscheidet sich sein Karyogramm von Probe 1?',
        zh: '**样品 2** 来自一位男性。他的核型图和样品 1 有什么不同？',
        en: '**Sample 2** comes from a man. How does his karyogram differ from sample 1?'
      },
      options: [
        { de: 'Er hat ein Chromosom mehr.', zh: '多一条染色体。', en: 'He has one chromosome more.' },
        { de: 'Alle Paare sehen anders aus.', zh: '每一对都不一样。', en: 'All pairs look different.' },
        { de: 'Nur in der letzten Gruppe: ein X und ein viel kleineres Y.', zh: '只有最后一组不同：一条 X 和一条小得多的 Y。', en: 'Only in the last group: one X and a much smaller Y.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { p: 'B', n: 0, tipp: '', reset: true, locked: ['p'] },
      text: { de: 'Ordne **Probe 2** und wähle den richtigen Befund.', zh: '排好**样品 2**，选出正确的判断。', en: 'Sort **sample 2** and choose the right finding.' },
      goal: s => s.seen.includes('ok:B'),
      done: {
        de: '**46,XY**. Das Y trägt nur wenige Gene. Eines davon sorgt dafür, dass sich beim Embryo Hoden bilden.',
        zh: '**46,XY**。Y 上只有很少的基因，其中一个使胚胎发育出睾丸。',
        en: '**46,XY**. The Y carries only few genes. One of them makes the embryo form testes.'
      }
    },
    {
      type: 'task',
      sim: { p: 'C', n: 0, tipp: '', reset: true, locked: ['p'] },
      text: {
        de: 'Ordne **Probe 3**. Was ist hier anders? Wähle den Befund.',
        zh: '排好**样品 3**。这里有什么不同？选出判断。',
        en: 'Sort **sample 3**. What is different here? Choose the finding.'
      },
      goal: s => s.seen.includes('ok:C'),
      done: {
        de: '47 Chromosomen, das Chromosom 21 ist **dreimal** da: Trisomie 21, auch Down-Syndrom genannt. Meist haben sich bei der Bildung der Eizelle zwei Chromosomen nicht getrennt. Es ist keine Ansteckung und niemandes Schuld. Menschen mit Down-Syndrom sind sehr verschieden, viele gehen zur Schule und arbeiten.',
        zh: '47 条，21 号染色体有**三条**：21 三体，也叫唐氏综合征。大多是卵细胞形成时两条染色体没有分开。它不会传染，也不是谁的错。唐氏综合征患者各不相同，许多人上学、工作。',
        en: '47 chromosomes, chromosome 21 is there **three times**: trisomy 21, also called Down syndrome. Usually two chromosomes did not separate when the egg cell formed. It is not an infection and nobody’s fault. People with Down syndrome are very different from each other, many go to school and work.'
      }
    },
    {
      type: 'predict',
      sim: { p: 'S', n: 0, tipp: '', hide: true, reset: true, locked: ['p', 'n', 'tipp'] },
      text: {
        de: '**Probe 5** ist eine Spermienzelle. Wie viele Chromosomen erwartest du?',
        zh: '**样品 5** 是一个精子。你预计有多少条染色体？',
        en: '**Sample 5** is a sperm cell. How many chromosomes do you expect?'
      },
      options: [
        { de: '46, wie in jeder Zelle', zh: '46，和每个细胞一样', en: '46, as in every cell' },
        { de: '23, von jedem Paar nur eines', zh: '23，每对只有一条', en: '23, only one of each pair' },
        { de: '92, doppelt so viele', zh: '92，多一倍', en: '92, twice as many' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { p: 'S', n: 0, tipp: '', reset: true, locked: ['p'] },
      text: { de: 'Ordne **Probe 5** und wähle den Befund.', zh: '排好**样品 5**，选出判断。', en: 'Sort **sample 5** and choose the finding.' },
      goal: s => s.seen.includes('ok:S'),
      done: {
        de: '**23,Y**. Trifft dieses Spermium auf eine Eizelle mit 23,X, entsteht 46,XY. Die Eizelle bringt immer ein X mit. Ob X oder Y dazukommt, hängt vom Spermium ab.',
        zh: '**23,Y**。它与 23,X 的卵细胞结合，就成为 46,XY。卵细胞总是带 X，加上的是 X 还是 Y，由精子决定。',
        en: '**23,Y**. If this sperm meets an egg cell with 23,X, the result is 46,XY. The egg cell always brings an X. Whether an X or a Y is added depends on the sperm.'
      }
    },
    {
      type: 'task',
      sim: { p: 'D', n: 0, tipp: '', reset: true, locked: ['p'] },
      text: { de: 'Bleibt **Probe 4**. Ordne sie und wähle den Befund.', zh: '还剩**样品 4**。排好它，选出判断。', en: '**Sample 4** is left. Sort it and choose the finding.' },
      goal: s => s.seen.includes('ok:D'),
      done: {
        de: '**45,X**: Es gibt nur ein X und kein zweites Geschlechtschromosom. Das nennt man Turner-Syndrom. Die Betroffenen sind Mädchen, meist etwas kleiner, mit normaler Begabung.',
        zh: '**45,X**：只有一条 X，没有第二条性染色体。这叫特纳综合征。患者是女孩，通常个子稍矮，智力正常。',
        en: '**45,X**: there is only one X and no second sex chromosome. This is called Turner syndrome. Those affected are girls, usually somewhat shorter, with normal abilities.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Chromosomen sind genau gleich lang. Woran kannst du sie noch unterscheiden?',
            zh: '两条染色体一样长。还能凭什么区分？',
            en: 'Two chromosomes have exactly the same length. How else can you tell them apart?'
          },
          options: [
            { de: 'an der Lage der Einschnürung und am Bandenmuster', zh: '着丝粒的位置和条带图案', en: 'by the position of the constriction and the pattern of bands' },
            { de: 'an ihrem Platz auf dem Foto', zh: '在照片上的位置', en: 'by their place in the photo' },
            { de: 'gar nicht', zh: '无法区分', en: 'not at all' }
          ],
          answer: 0,
          explain: { de: 'Der Platz auf dem Foto ist reiner Zufall.', zh: '在照片上的位置纯属偶然。', en: 'The place in the photo is pure chance.' }
        },
        {
          q: {
            de: 'Hunde haben 78 Chromosomen in jeder Körperzelle. Wie viele hat eine Eizelle der Hündin?',
            zh: '狗的每个体细胞有 78 条染色体。母狗的卵细胞有多少条？',
            en: 'Dogs have 78 chromosomes in every body cell. How many does an egg cell of a dog have?'
          },
          options: [{ de: '78', zh: '78', en: '78' }, { de: '23', zh: '23', en: '23' }, { de: '39', zh: '39', en: '39' }],
          answer: 2,
          explain: { de: 'Bei der Bildung der Keimzellen wird die Zahl halbiert.', zh: '形成生殖细胞时，数目减半。', en: 'When sex cells form, the number is halved.' }
        },
        {
          q: { de: 'Kann man am Karyogramm sehen, ob jemand blaue Augen hat?', zh: '从核型图能看出一个人是不是蓝眼睛吗？', en: 'Can one see from a karyogram whether someone has blue eyes?' },
          options: [
            { de: 'Ja, am Chromosom 1.', zh: '能，看 1 号染色体。', en: 'Yes, on chromosome 1.' },
            { de: 'Nein, einzelne Gene sind viel zu klein.', zh: '不能，单个基因太小了。', en: 'No, single genes are far too small.' },
            { de: 'Ja, an der Farbe der Chromosomen.', zh: '能，看染色体的颜色。', en: 'Yes, by the colour of the chromosomes.' }
          ],
          answer: 1,
          explain: { de: 'Man erkennt nur Zahl und grobe Form der Chromosomen.', zh: '只能看出染色体的数目和大致形状。', en: 'One only recognises number and rough shape of the chromosomes.' }
        }
      ]
    }
  ]
});
