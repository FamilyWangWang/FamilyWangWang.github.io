/* L-D05 · Lichtreaktion: Strom aus dem Blatt / 光反应：叶子里的电流 / Light reactions: a current in the leaf */
Lab.lesson({
  id: 'L-D05',
  requires: [{ src: 'sims/licht3d.js', module: true }],
  sim: () => Sims.licht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kette', t: 0, reset: true, locked: ['t'] },
      text: {
        de: 'In jedem [[chloroplasten|Chloroplasten]] liegen flache Membransäcke, die Thylakoide. Hier siehst du ein Stück ihrer Membran, darunter den Innenraum.\n\nIn der Membran stecken zwei **Photosysteme** voller Chlorophyll. Dazwischen liegt eine Kette von Proteinen, die Elektronen weiterreichen. Verfolge zwei Elektronen (blau) auf ihrem Weg.\n\nDie Nummern verraten nur, welches Photosystem zuerst entdeckt wurde: Der Weg beginnt bei **Nummer II**.',
        zh: '每个[[chloroplasten|叶绿体]]里都有扁平的膜囊，叫类囊体。这里是一小块类囊体膜，下面是它的内腔。\n\n膜上有两个装满叶绿素的**光系统**，中间是一串传递电子的蛋白质。跟着两个电子（蓝色）走一遍。\n\n编号只表示哪个先被发现：路线从 **II 号**开始。',
        en: 'In every [[chloroplasten|chloroplast]] there are flat membrane sacs, the thylakoids. Here you see a piece of their membrane, with the inner space below it.\n\nTwo **photosystems** full of chlorophyll sit in the membrane. Between them lies a chain of proteins that pass electrons on. Follow two electrons (blue) on their way.\n\nThe numbers only tell which photosystem was discovered first: the way begins at **number II**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kette', t: 0, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Pflanzen nehmen Wasser (H₂O) und Kohlenstoffdioxid (CO₂) auf und geben **Sauerstoff** ab. Man gibt einer Alge Wasser, das mit schwerem Sauerstoff ¹⁸O markiert ist. Das CO₂ ist nicht markiert. Wo taucht ¹⁸O in den Gasblasen auf?',
        zh: '植物吸收水（H₂O）和二氧化碳（CO₂），放出**氧气**。给藻类用重氧 ¹⁸O 标记的水，CO₂ 不标记。气泡里会怎样？',
        en: 'Plants take in water (H₂O) and carbon dioxide (CO₂) and give off **oxygen**. An alga is given water labelled with heavy oxygen ¹⁸O. The CO₂ is not labelled. What about the gas bubbles?'
      },
      options: [
        {
          de: 'Der abgegebene Sauerstoff ist ¹⁸O, denn er stammt aus dem Wasser.',
          zh: '放出的氧气是 ¹⁸O，因为它来自水。',
          en: 'The oxygen given off is ¹⁸O, because it comes from the water.'
        },
        {
          de: 'Der abgegebene Sauerstoff ist nicht markiert, denn er stammt aus dem CO₂.',
          zh: '放出的氧气没有标记，因为它来自 CO₂。',
          en: 'The oxygen given off is not labelled, because it comes from the CO₂.'
        },
        { de: 'Er stammt genau zur Hälfte aus beiden.', zh: '正好一半来自水，一半来自 CO₂。', en: 'Exactly half of it comes from each.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kette', t: 0, reset: true },
      text: {
        de: 'Geh Schritt für Schritt bis zum NADPH. Achte im Diagramm darauf, wo die Elektronen **Energie gewinnen** und wo sie welche abgeben.',
        zh: '一步一步走到 NADPH。在图中注意电子在哪里**获得能量**，在哪里放出能量。',
        en: 'Go step by step up to NADPH. In the diagram watch where the electrons **gain energy** and where they give some off.'
      },
      goal: s => s.seen.includes('k:6') && s.seen.includes('k:2') && s.seen.includes('k:3'),
      done: {
        de: 'Zweimal Licht, zweimal bergauf. Die Lücke im Photosystem II füllen Elektronen aus **Wasser**, übrig bleibt Sauerstoff. Auf dem Weg bergab werden Protonen nach innen gepumpt. Sie treiben später die ATP-Synthase an. Der gezackte Weg im Diagramm heißt **Z-Schema**.',
        zh: '两次光照，两次上坡。光系统 II 的空位由**水**中的电子填补，剩下的就是氧气。下坡途中，质子被泵进内腔，之后推动 ATP 合酶。图中的折线路径叫 **Z 图式**。',
        en: 'Light twice, uphill twice. The gap in photosystem II is filled by electrons from **water**; oxygen is left over. On the way down protons are pumped inwards. Later they drive the ATP synthase. The zigzag path in the diagram is called the **Z-scheme**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lampe', a: false, b: false, hide: true, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Zwei rote Lampen. **A** regt beide Photosysteme an und ergibt allein die Leistung 40. **B** mit tiefem Rot regt fast nur Photosystem I an und ergibt allein 5. Beide Photosysteme arbeiten **hintereinander**. Was ergeben A und B zusammen?',
        zh: '两盏红灯。**A** 能激发两个光系统，单独照射时速率为 40。**B** 是深红光，几乎只激发光系统 I，单独时为 5。两个光系统是**串联**工作的。A 和 B 一起照会怎样？',
        en: 'Two red lamps. **A** excites both photosystems and alone gives a rate of 40. **B**, a deep red, excites almost only photosystem I and alone gives 5. The two photosystems work **one after the other**. What do A and B give together?'
      },
      options: [
        { de: 'weniger als 40, sie stören sich', zh: '少于 40，互相干扰', en: 'less than 40, they disturb each other' },
        { de: 'genau 45', zh: '正好 45', en: 'exactly 45' },
        { de: 'mehr als 45', zh: '多于 45', en: 'more than 45' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lampe', a: false, b: false, reset: true },
      text: { de: 'Miss nacheinander: nur A, nur B, dann beide.', zh: '依次测量：只开 A，只开 B，再两盏都开。', en: 'Measure one after the other: only A, only B, then both.' },
      goal: s => ['l:a', 'l:b', 'l:ab'].every(x => s.seen.includes(x)),
      done: {
        de: '65 statt 45! Bei A allein bremst Photosystem I, bei B allein Photosystem II. Zusammen füllt jede Lampe die Lücke der anderen. Robert Emerson fand das 1957. Es war der entscheidende Hinweis, dass es **zwei** Photosysteme geben muss.',
        zh: '是 65，而不是 45！只用 A 时光系统 I 拖后腿，只用 B 时光系统 II 拖后腿。一起照时，两盏灯互相补上短板。罗伯特·埃默森 1957 年发现了这一点，这是必须有**两个**光系统的关键线索。',
        en: '65 instead of 45! With A alone photosystem I is the brake, with B alone photosystem II. Together each lamp fills the gap of the other. Robert Emerson found this in 1957. It was the decisive hint that there must be **two** photosystems.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'gift', gift: false, reset: true },
      text: {
        de: 'Manche Unkrautgifte setzen sich genau an den Ausgang von Photosystem II. Schalte das Gift ein und vergleiche alle drei Balken.',
        zh: '有些除草剂正好堵在光系统 II 的出口。打开除草剂，比较三根柱子。',
        en: 'Some weed killers sit exactly at the exit of photosystem II. Switch on the poison and compare all three bars.'
      },
      goal: s => s.seen.includes('g:0') && s.seen.includes('g:1'),
      done: {
        de: 'Die Elektronen können nicht weg, also wird auch kein Wasser mehr gespalten. Die Lichtenergie staut sich im Chlorophyll. Ein Teil kommt als **rotes Leuchten** wieder heraus. So lässt sich sogar mit Kameras erkennen, ob es einer Pflanze gut geht.',
        zh: '电子走不掉，水也就不再分解。光能堵在叶绿素里，一部分变成**红色荧光**放出来。用相机甚至可以借此看出植物是否健康。',
        en: 'The electrons cannot get away, so no more water is split. The light energy piles up in the chlorophyll. Part of it comes out again as a **red glow**. Cameras can even use this to tell whether a plant is well.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was liefert die Lichtreaktion für den nächsten Teil der Photosynthese?',
            zh: '光反应为光合作用的下一阶段提供什么？',
            en: 'What do the light reactions supply for the next part of photosynthesis?'
          },
          options: [
            { de: 'Traubenzucker und Wasser', zh: '葡萄糖和水', en: 'glucose and water' },
            { de: 'ATP und NADPH', zh: 'ATP 和 NADPH', en: 'ATP and NADPH' },
            { de: 'Kohlenstoffdioxid und Licht', zh: '二氧化碳和光', en: 'carbon dioxide and light' }
          ],
          answer: 1,
          explain: {
            de: 'Der Zucker entsteht erst danach, im Calvin-Zyklus. Dort werden ATP und NADPH verbraucht.',
            zh: '糖要到之后的卡尔文循环才生成，那里会消耗 ATP 和 NADPH。',
            en: 'The sugar is only made afterwards, in the Calvin cycle. There ATP and NADPH are used up.'
          }
        },
        {
          q: {
            de: 'Woher bekommt Photosystem II Ersatz für seine Elektronen?',
            zh: '光系统 II 失去的电子从哪里补充？',
            en: 'Where does photosystem II get replacements for its electrons?'
          },
          options: [
            { de: 'aus dem Wasser', zh: '来自水', en: 'from water' },
            { de: 'aus dem Licht', zh: '来自光', en: 'from light' },
            { de: 'aus dem NADPH', zh: '来自 NADPH', en: 'from NADPH' }
          ],
          answer: 0,
          explain: { de: 'Licht liefert Energie, aber keine Elektronen.', zh: '光提供能量，但不提供电子。', en: 'Light supplies energy but no electrons.' }
        },
        {
          q: {
            de: 'Eine Pflanze bekommt nur Licht, das allein Photosystem I anregt. Was geschieht?',
            zh: '植物只得到仅能激发光系统 I 的光。会发生什么？',
            en: 'A plant gets only light that excites photosystem I alone. What happens?'
          },
          options: [
            { de: 'Sie gibt doppelt so viel Sauerstoff ab.', zh: '放出两倍的氧气。', en: 'It gives off twice as much oxygen.' },
            { de: 'Nichts ändert sich, ein Photosystem genügt.', zh: '没有变化，一个光系统就够了。', en: 'Nothing changes, one photosystem is enough.' },
            {
              de: 'Sie gibt keinen Sauerstoff ab, denn Wasser wird nur am Photosystem II gespalten.',
              zh: '不放出氧气，因为水只在光系统 II 处分解。',
              en: 'It gives off no oxygen, because water is split only at photosystem II.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Beide arbeiten hintereinander. Fehlt eines, bleibt der ganze Weg stehen.',
            zh: '两者串联工作，缺一个，整条路就停下来。',
            en: 'They work one after the other. If one is missing, the whole path stops.'
          }
        }
      ]
    }
  ]
});
