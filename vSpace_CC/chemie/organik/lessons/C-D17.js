/* C-D17 · Stärke und Cellulose: die glykosidische Bindung / 淀粉与纤维素：糖苷键 / Starch and cellulose: the glycosidic bond */
Lab.lesson({
  id: 'C-D17',
  requires: [{ src: 'sims/bio3d.js', module: true }],
  sim: () => Sims.bio3d({ mode: 'gly', poly: 'amy' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gly', poly: 'amy', iod: false, chains: false, reset: true, locked: ['poly', 'iod', 'chains'] },
      text: {
        de: 'Stärke und Cellulose bestehen beide aus Tausenden Glucose-Einheiten. Zwei Glucose-Moleküle verknüpfen sich unter Abspaltung von Wasser (Kondensation): Die OH-Gruppe am C1-Atom des einen reagiert mit der OH-Gruppe am C4-Atom des nächsten. Es entsteht eine **glykosidische Bindung** C1–O–C4.\n\nEntscheidend ist, wie die OH-Gruppe am C1 stand: unterhalb des Rings (**α**) oder oberhalb (**β**). In **Amylose**, dem unverzweigten Anteil der Stärke, sind die Einheiten **α-1,4** verknüpft. Die Kette windet sich dadurch zu einer Schraube mit etwa 6 Glucose-Einheiten pro Windung.',
        zh: '淀粉和纤维素都由数千个葡萄糖单元构成。两个葡萄糖分子脱去一分子水连接起来（缩合）：一个分子 C1 上的 OH 与下一个分子 C4 上的 OH 反应，形成 C1–O–C4 **糖苷键**。\n\n关键在于 C1 上的 OH 原来的位置：在环的下方（**α**）还是上方（**β**）。在淀粉中不分支的部分**直链淀粉**里，各单元以 **α-1,4** 方式连接。因此链盘绕成螺旋，每圈约 6 个葡萄糖单元。',
        en: 'Starch and cellulose both consist of thousands of glucose units. Two glucose molecules link up with loss of water (condensation): the OH group on C1 of one reacts with the OH group on C4 of the next. This forms a **glycosidic bond** C1–O–C4.\n\nWhat matters is where the OH group on C1 was: below the ring (**α**) or above it (**β**). In **amylose**, the unbranched part of starch, the units are linked **α-1,4**. This makes the chain wind into a helix with about 6 glucose units per turn.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'gly', poly: 'amy', iod: false, chains: false, locked: ['poly', 'chains'] },
      text: {
        de: 'Gib Iod-Kaliumiodid-Lösung (Lugolsche Lösung) zur Stärke.',
        zh: '向淀粉中加入碘-碘化钾溶液（卢戈氏液）。',
        en: 'Add iodine–potassium iodide solution (Lugol’s solution) to the starch.'
      },
      goal: s => s.seen.includes('iod:amy'),
      done: {
        de: 'Iod (violett) lagert sich als Kette von Polyiodid-Ionen in den Hohlraum der Amylose-Schraube ein. Dieser **Iod-Stärke-Komplex** ist tiefblau – der klassische Nachweis für Stärke.',
        zh: '碘（紫色）以多碘离子链的形式嵌入直链淀粉螺旋的空腔中。这种**碘-淀粉复合物**呈深蓝色——这是检验淀粉的经典方法。',
        en: 'The iodine (violet) lines up as a chain of polyiodide ions inside the cavity of the amylose helix. This **starch–iodine complex** is deep blue – the classic test for starch.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'gly', poly: 'cel', iod: false, chains: false, locked: ['poly', 'iod', 'chains'] },
      text: {
        de: 'In **Cellulose** sind die Glucose-Einheiten **β-1,4** verknüpft; dadurch ist jede Einheit gegenüber der vorigen um 180° gedreht, und die Kette ist gestreckt. Was beobachtet man, wenn man Lugolsche Lösung zu Cellulose (z. B. Watte) gibt?',
        zh: '在**纤维素**中，葡萄糖单元以 **β-1,4** 方式连接；因此每个单元相对于前一个旋转了 180°，链是伸展的。向纤维素（例如脱脂棉）中加入卢戈氏液会观察到什么？',
        en: 'In **cellulose** the glucose units are linked **β-1,4**; so each unit is turned by 180° relative to the one before, and the chain is straight. What is observed when Lugol’s solution is added to cellulose (e.g. cotton wool)?'
      },
      options: [
        { de: 'keine Blaufärbung', zh: '不变蓝', en: 'no blue colour' },
        { de: 'ebenfalls eine tiefblaue Färbung', zh: '同样变成深蓝色', en: 'a deep blue colour as well' },
        { de: 'Die Cellulose löst sich auf.', zh: '纤维素溶解。', en: 'The cellulose dissolves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'gly', poly: 'cel', iod: false, chains: false, locked: ['poly'] },
      text: {
        de: 'Gib Lugolsche Lösung zur Cellulose und blende die Nachbarketten ein.',
        zh: '向纤维素中加入卢戈氏液，并显示相邻的链。',
        en: 'Add Lugol’s solution to the cellulose and show the neighbouring chains.'
      },
      goal: s => s.seen.includes('iod:cel') && s.seen.includes('chains'),
      done: {
        de: 'Die gestreckte Cellulose-Kette bildet keine Schraube und hat keinen Hohlraum – das Iod kann sich nicht einlagern, die Lösung bleibt gelbbraun.\n\nDafür liegen die gestreckten Ketten dicht nebeneinander und sind durch viele **Wasserstoffbrücken** verbunden. So entstehen reißfeste, wasserunlösliche Fasern: Holz, Baumwolle, Papier.',
        zh: '伸展的纤维素链不形成螺旋，也没有空腔——碘无法嵌入，溶液保持黄棕色。\n\n但伸展的链紧密地并排排列，通过大量**氢键**相互连接。这样就形成了结实、不溶于水的纤维：木材、棉花、纸张。',
        en: 'The straight cellulose chain forms no helix and has no cavity – the iodine cannot fit in, and the solution stays yellow-brown.\n\nInstead the straight chains lie close together and are joined by many **hydrogen bonds**. This makes tough, water-insoluble fibres: wood, cotton, paper.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'gly', poly: 'cel', iod: false, chains: true, locked: [] },
      text: {
        de: '**Gleiche Bausteine, verschiedene Aufgaben:**\n\n• **Stärke** (α-1,4, in Amylopektin zusätzlich α-1,6-Verzweigungen) ist der Energiespeicher der Pflanzen. Unsere Amylase spaltet die α-1,4-Bindungen – Stärke ist für uns ein Nahrungsmittel.\n• **Cellulose** (β-1,4) ist das Gerüstmaterial der Pflanzen und die häufigste organische Verbindung der Erde. Menschen besitzen kein Enzym, das β-1,4-Bindungen spaltet. Für uns ist Cellulose Ballaststoff. Wiederkäuer verdauen sie mit Hilfe von Mikroorganismen im Pansen, die das Enzym **Cellulase** bilden.',
        zh: '**相同的单元，不同的功能：**\n\n• **淀粉**（α-1,4，支链淀粉中还有 α-1,6 分支）是植物的能量储备。我们的淀粉酶能水解 α-1,4 键——淀粉对我们来说是食物。\n• **纤维素**（β-1,4）是植物的骨架材料，也是地球上最丰富的有机化合物。人体没有能水解 β-1,4 键的酶。纤维素对我们来说是膳食纤维。反刍动物借助瘤胃中能产生**纤维素酶**的微生物来消化它。',
        en: '**Same building blocks, different jobs:**\n\n• **Starch** (α-1,4, with extra α-1,6 branches in amylopectin) is the energy store of plants. Our amylase splits the α-1,4 bonds – starch is food for us.\n• **Cellulose** (β-1,4) is the structural material of plants and the most abundant organic compound on Earth. Humans have no enzyme that splits β-1,4 bonds. For us cellulose is dietary fibre. Ruminants digest it with the help of microorganisms in the rumen that make the enzyme **cellulase**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was entsteht neben der glykosidischen Bindung, wenn sich zwei Glucose-Moleküle verknüpfen?', zh: '两个葡萄糖分子连接时，除了糖苷键还生成什么？', en: 'Besides the glycosidic bond, what forms when two glucose molecules link up?' },
          options: [{ de: 'Wasser', zh: '水', en: 'water' }, { de: 'Kohlenstoffdioxid', zh: '二氧化碳', en: 'carbon dioxide' }, { de: 'Wasserstoff', zh: '氢气', en: 'hydrogen' }],
          answer: 0,
          explain: { de: 'Es ist eine Kondensation: Aus zwei OH-Gruppen entstehen die C–O–C-Brücke und ein Wassermolekül. Die Spaltung (Hydrolyse) braucht umgekehrt Wasser.', zh: '这是缩合反应：两个 OH 基团生成 C–O–C 桥和一个水分子。反过来，水解则需要水。', en: 'It is a condensation: two OH groups give the C–O–C bridge and a water molecule. Splitting it (hydrolysis) needs water in turn.' }
        },
        {
          q: { de: 'Worin unterscheiden sich Amylose und Cellulose chemisch?', zh: '直链淀粉和纤维素在化学上有什么区别？', en: 'How do amylose and cellulose differ chemically?' },
          options: [{ de: 'in der Art der glykosidischen Bindung (α-1,4 bzw. β-1,4)', zh: '糖苷键的类型（分别为 α-1,4 和 β-1,4）', en: 'in the type of glycosidic bond (α-1,4 vs β-1,4)' }, { de: 'im Baustein: Amylose aus Glucose, Cellulose aus Fructose', zh: '单元不同：直链淀粉由葡萄糖构成，纤维素由果糖构成', en: 'in the building block: amylose from glucose, cellulose from fructose' }, { de: 'Cellulose enthält Stickstoff.', zh: '纤维素含有氮。', en: 'Cellulose contains nitrogen.' }],
          answer: 0,
          explain: { de: 'Beide bestehen nur aus Glucose. Allein die Stellung der Bindung am C1 (α oder β) entscheidet über Schraube oder gestreckte Faser.', zh: '两者都只由葡萄糖构成。只是 C1 上键的取向（α 或 β）决定了是螺旋还是伸展的纤维。', en: 'Both consist only of glucose. Only the orientation of the bond at C1 (α or β) decides between helix and straight fibre.' }
        },
        {
          q: { de: 'Warum ist Cellulose wasserunlöslich und reißfest?', zh: '为什么纤维素不溶于水且很结实？', en: 'Why is cellulose insoluble in water and tough?' },
          options: [{ de: 'Die gestreckten Ketten sind über viele Wasserstoffbrücken miteinander verbunden.', zh: '伸展的链之间通过大量氢键相互连接。', en: 'The straight chains are joined to each other by many hydrogen bonds.' }, { de: 'Cellulose enthält keine OH-Gruppen.', zh: '纤维素不含 OH 基团。', en: 'Cellulose contains no OH groups.' }, { de: 'Die Ketten sind durch Ionenbindungen verknüpft.', zh: '链之间通过离子键连接。', en: 'The chains are linked by ionic bonds.' }],
          answer: 0,
          explain: { de: 'Die OH-Gruppen benachbarter Ketten bilden untereinander Wasserstoffbrücken statt mit Wasser – die Ketten lagern sich zu Fasern zusammen.', zh: '相邻链的 OH 基团彼此形成氢键，而不是与水形成氢键——链聚集成纤维。', en: 'The OH groups of neighbouring chains form hydrogen bonds with each other instead of with water – the chains pack into fibres.' }
        }
      ]
    }
  ]
});
