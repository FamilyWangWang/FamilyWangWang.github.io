/* M-B17 · Wasser mit Haut: Tropfen und dünne Röhrchen / 有“皮肤”的水：水滴与细管 / Water with a skin: drops and thin tubes */
Lab.lesson({
  id: 'M-B17',
  requires: [{ src: 'sims/kapillar3d.js', module: true }],
  sim: () => Sims.kapillar3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'muenze', n: 0, seife: false, reset: true, locked: ['p1', 'p5', 'ab', 'r', 'wand', 'seife'] },
      text: {
        de: 'Teilchen im Wasser ziehen sich gegenseitig an. Ein Teilchen im Innern wird nach allen Seiten gezogen. Eines an der **Oberfläche** hat oben keine Nachbarn, es wird nach innen gezogen.\n\nDarum macht Wasser seine Oberfläche so klein wie möglich und verhält sich, als hätte es eine gespannte Haut: die **Oberflächenspannung**.',
        zh: '水分子互相吸引。内部的分子被各个方向拉着；**表面**的分子上方没有邻居，被往里拉。\n\n所以水总是让自己的表面尽量小，就像有一层绷紧的皮肤：这叫作**表面张力**。',
        en: 'Particles in water attract each other. A particle inside is pulled in all directions. One at the **surface** has no neighbours above, it is pulled inwards.\n\nThat is why water makes its surface as small as possible and behaves as if it had a stretched skin: **surface tension**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'muenze', n: 5, seife: false, locked: ['p1', 'p5', 'ab', 'r', 'wand', 'seife'] },
      text: {
        de: 'Auf einer Münze liegen 5 Tropfen. Der Rand ist schon überall nass. Was passiert, wenn weitere Tropfen dazukommen?',
        zh: '硬币上有 5 滴水，边缘已经全湿了。再加几滴会怎样？',
        en: 'There are 5 drops on a coin. The rim is already wet all round. What happens when more drops are added?'
      },
      options: [
        { de: 'Der nächste Tropfen läuft sofort herunter.', zh: '下一滴马上流下来。', en: 'The next drop runs off at once.' },
        { de: 'Das Wasser versinkt im Metall.', zh: '水渗进金属里。', en: 'The water sinks into the metal.' },
        { de: 'Das Wasser wölbt sich über den Rand hinaus nach oben.', zh: '水会高出边缘，向上鼓起来。', en: 'The water bulges upwards above the rim.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'muenze', n: 5, seife: false, reset: true, locked: ['r', 'wand', 'seife'] },
      text: { de: 'Tropfe weiter, bis die Münze **überläuft**.', zh: '继续滴，直到硬币上的水**溢出**。', en: 'Keep adding drops until the coin **overflows**.' },
      goal: s => s.seen.includes('max:0'),
      done: {
        de: '36 Tropfen haben gehalten, beim 37. riss die Haut. Das Gewicht des Wasserbergs wurde größer, als die Oberflächenspannung halten kann.',
        zh: '36 滴都撑住了，第 37 滴时“皮肤”破了。水丘的重量超过了表面张力能承受的限度。',
        en: '36 drops held, at the 37th the skin broke. The weight of the water hill became greater than the surface tension can hold.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'muenze', n: 0, seife: true, reset: true, locked: ['r', 'wand', 'seife'] },
      text: {
        de: 'Nun ist ein Tropfen **Spülmittel** im Wasser. Wiederhole den Versuch.',
        zh: '现在水里加了一滴**洗洁精**。再做一次。',
        en: 'Now there is a drop of **washing-up liquid** in the water. Repeat the experiment.'
      },
      goal: s => s.seen.includes('max:1'),
      done: {
        de: 'Schon beim 19. Tropfen läuft es über. Seifenteilchen drängen sich an die Oberfläche und schwächen den Zusammenhalt. So kommt Spülwasser auch in enge Ritzen.',
        zh: '第 19 滴就溢出了。洗洁精分子挤到表面，削弱了水分子之间的拉力。所以洗碗水能钻进细小的缝隙。',
        en: 'It overflows already at the 19th drop. Soap particles crowd to the surface and weaken the cohesion. That is how dishwater gets into narrow cracks.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rohr', r: 1, wand: 'glas', seife: false, hide: true, reset: true, locked: ['p1', 'p5', 'ab', 'r', 'wand', 'seife'] },
      text: {
        de: 'Wasser wird auch von **Glas** angezogen, sogar stärker als von sich selbst. Drei dünne Glasröhrchen stehen im Wasser. In welchem steigt es am höchsten?',
        zh: '**玻璃**也吸引水，甚至比水吸引自己还强。三根细玻璃管插在水里，哪一根里的水升得最高？',
        en: 'Water is also attracted by **glass**, even more strongly than by itself. Three thin glass tubes stand in water. In which does it rise highest?'
      },
      options: [
        { de: 'im engsten', zh: '最细的', en: 'in the narrowest' },
        { de: 'im weitesten', zh: '最粗的', en: 'in the widest' },
        { de: 'überall gleich hoch', zh: '一样高', en: 'equally high in all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'rohr', r: 1, wand: 'glas', seife: false, reset: true, locked: ['p1', 'p5', 'ab', 'wand', 'seife'] },
      text: { de: 'Miss die Steighöhe in **allen drei** Röhrchen.', zh: '测出**三根**管子里水上升的高度。', en: 'Measure the rise in **all three** tubes.' },
      goal: s => [1, 0.5, 0.25].every(r => s.seen.includes('r:glas:0:' + r)),
      done: {
        de: '14,9 mm, 29,8 mm, 59,5 mm: Halber Radius, doppelte Höhe. Das heißt **Kapillarwirkung**. Im engen Röhrchen hängt an gleich viel Rand viel weniger Wasser.',
        zh: '14.9 mm、29.8 mm、59.5 mm：半径减半，高度加倍。这叫**毛细现象**。管子越细，每一段管壁要拉住的水就越少。',
        en: '14.9 mm, 29.8 mm, 59.5 mm: half the radius, twice the height. This is called **capillary action**. In the narrow tube much less water hangs on the same length of rim.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rohr', r: 0.5, wand: 'wachs', seife: false, hide: true, reset: true, locked: ['p1', 'p5', 'ab', 'r', 'wand', 'seife'] },
      text: {
        de: 'Die Röhrchen sind innen mit **Wachs** überzogen. Wachs zieht Wasser kaum an. Wo steht das Wasser im Röhrchen?',
        zh: '管子内壁涂了**蜡**。蜡几乎不吸引水。管内的水面在哪里？',
        en: 'The tubes are coated with **wax** inside. Wax hardly attracts water. Where is the water in the tube?'
      },
      options: [
        { de: 'höher als mit Glas', zh: '比玻璃管里更高', en: 'higher than with glass' },
        { de: 'genau so hoch wie außen', zh: '和外面一样高', en: 'exactly as high as outside' },
        { de: 'tiefer als außen', zh: '比外面还低', en: 'lower than outside' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'rohr', r: 0.5, wand: 'wachs', seife: false, reset: true, locked: ['p1', 'p5', 'ab', 'seife'] },
      text: { de: 'Prüfe es am **engsten** gewachsten Röhrchen.', zh: '用**最细**的涂蜡管检验一下。', en: 'Check it with the **narrowest** waxed tube.' },
      goal: s => s.seen.includes('r:wachs:0:0.25'),
      done: {
        de: '20,4 mm unter dem Wasserspiegel! Das Wasser meidet das Wachs. So bleiben gewachste Jacken trocken: Wasser wird aus den feinen Poren geradezu hinausgedrückt.',
        zh: '比水面低 20.4 mm！水在躲开蜡。打过蜡的外套就是这样保持干燥的：水简直是被从细孔里推了出去。',
        en: '20.4 mm below the water level! The water avoids the wax. That is how waxed jackets stay dry: water is virtually pushed out of the fine pores.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einem Röhrchen steigt Wasser 12 mm hoch. Wie hoch steigt es in einem mit dem dreifachen Radius?',
            zh: '某根管里水上升 12 mm。半径是它三倍的管子里，水上升多高？',
            en: 'In a tube water rises 12 mm. How high does it rise in one with three times the radius?'
          },
          options: [{ de: '36 mm', zh: '36 mm', en: '36 mm' }, { de: '12 mm', zh: '12 mm', en: '12 mm' }, { de: '4 mm', zh: '4 mm', en: '4 mm' }],
          answer: 2,
          explain: { de: 'Dreifacher Radius, ein Drittel der Höhe.', zh: '半径三倍，高度三分之一。', en: 'Three times the radius, one third of the height.' }
        },
        {
          q: {
            de: 'Eine Büroklammer aus Stahl liegt auf dem Wasser. Was geschieht bei einem Tropfen Spülmittel?',
            zh: '一枚钢回形针躺在水面上。滴一滴洗洁精会怎样？',
            en: 'A steel paper clip lies on the water. What happens with a drop of washing-up liquid?'
          },
          options: [
            { de: 'Sie steigt höher.', zh: '浮得更高。', en: 'It rises higher.' },
            { de: 'Sie geht unter.', zh: '沉下去。', en: 'It sinks.' },
            { de: 'Nichts.', zh: '没有变化。', en: 'Nothing.' }
          ],
          answer: 1,
          explain: { de: 'Die Haut des Wassers wird zu schwach.', zh: '水的“皮肤”变得太弱了。', en: 'The skin of the water becomes too weak.' }
        },
        {
          q: { de: 'Warum saugt Küchenpapier Wasser auf?', zh: '厨房纸为什么会吸水？', en: 'Why does kitchen paper soak up water?' },
          options: [
            { de: 'Die engen Lücken zwischen den Fasern wirken wie Röhrchen.', zh: '纤维间的窄缝就像细管。', en: 'The narrow gaps between the fibres act like tubes.' },
            { de: 'Papier ist leichter als Wasser.', zh: '纸比水轻。', en: 'Paper is lighter than water.' },
            { de: 'Der Luftdruck im Papier ist kleiner.', zh: '纸里的气压更低。', en: 'The air pressure in the paper is lower.' }
          ],
          answer: 0,
          explain: { de: 'Kapillarwirkung in Tausenden winzigen Spalten.', zh: '成千上万条细缝里的毛细现象。', en: 'Capillary action in thousands of tiny gaps.' }
        }
      ]
    }
  ]
});
