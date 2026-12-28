/* TB-C04 · Stahlbeton: zwei Schwächen, ein starker Baustoff / 钢筋混凝土：两个弱点，一种强材料 / Reinforced concrete: two weaknesses, one strong material */
Lab.lesson({
  id: 'TB-C04',
  requires: [{ src: 'sims/beton3d.js', module: true }],
  sim: () => Sims.beton3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lage', art: 'ohne', F: 0, reset: true, locked: ['art', 'F'] },
      text: {
        de: 'Beton ist künstlicher Stein. Drückt man ihn zusammen, hält er enorm viel aus. **Zieht** man an ihm, reißt er schon bei einem Zehntel davon.\n\nHier liegt ein Betonbalken von 4 m Länge, 30 cm hoch und 20 cm breit. In der Mitte drückt eine Presse. Unten siehst du, wie stark der untere Rand gezogen wird.',
        zh: '混凝土是人造石头。**压**它，它非常结实；**拉**它，只要十分之一的力就会裂开。\n\n这里有一根混凝土梁，长 4 m，高 30 cm，宽 20 cm。压力机压在中间。下面显示梁的下边缘被拉得多厉害。',
        en: 'Concrete is artificial stone. If it is pushed together, it withstands an enormous amount. If it is **pulled**, it tears at a tenth of that.\n\nHere lies a concrete beam 4 m long, 30 cm high and 20 cm wide. A press pushes in the middle. Below you see how strongly the lower edge is pulled.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lage', art: 'ohne', F: 0, reset: true, locked: ['art'] },
      text: {
        de: 'Erhöhe die Last auf den Balken **ohne Stahl**, bis er bricht.',
        zh: '对**没有钢筋**的梁逐步加力，直到它断裂。',
        en: 'Increase the load on the beam **without steel** until it breaks.'
      },
      goal: s => s.seen.includes('x:ohne'),
      done: {
        de: 'Schon bei **10 kN** ist Schluss, das ist das Gewicht von einer Tonne. Der Riss beginnt immer **unten**, wo der Beton gezogen wird, und läuft in einem Augenblick nach oben durch. Vorgewarnt hat der Balken nicht.',
        zh: '只到 **10 kN** 就断了，相当于一吨重物的重量。裂缝总是从**下面**开始，那里混凝土受拉，一瞬间就裂到顶。梁事先没有任何预兆。',
        en: 'At only **10 kN** it is over, that is the weight of one tonne. The crack always starts at the **bottom**, where the concrete is pulled, and runs up through it in an instant. The beam gave no warning.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lage', art: 'ohne', F: 0, hide: true, locked: ['art', 'F'] },
      text: {
        de: 'Wir haben drei Stahlstäbe, jeder so dick wie ein Finger. Sie werden in den Beton eingegossen. Wo nützen sie in **diesem** Balken am meisten?',
        zh: '我们有三根手指粗的钢筋，要浇进混凝土里。在**这根**梁里，放在哪里最有用？',
        en: 'We have three steel bars, each as thick as a finger. They are cast into the concrete. Where are they most useful in **this** beam?'
      },
      options: [
        { de: 'oben, wo die Presse drückt', zh: '上面，压力机压的地方', en: 'at the top, where the press pushes' },
        { de: 'unten', zh: '下面', en: 'at the bottom' },
        { de: 'das ist gleichgültig, Stahl ist überall stark', zh: '哪里都一样，钢到处都结实', en: 'it makes no difference, steel is strong everywhere' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'lage', art: 'oben', F: 0, reset: true },
      text: {
        de: 'Belaste den Balken mit **Stahl oben** und den mit **Stahl unten**, jeweils bis zum Bruch.',
        zh: '分别给**钢筋在上**和**钢筋在下**的梁加力，直到断裂。',
        en: 'Load the beam with **steel at the top** and the one with **steel at the bottom**, each until it breaks.'
      },
      goal: s => s.seen.includes('x:oben') && s.seen.includes('x:unten'),
      done: {
        de: 'Stahl oben hilft nichts: wieder 10 kN. Stahl unten trägt **40 kN**, viermal so viel! Der Beton bekommt zwar trotzdem ab 10 kN feine Risse. Aber dort übernimmt nun der Stahl den Zug, und oben drückt weiter der Beton. Jeder macht, was er kann.',
        zh: '钢筋在上没用：还是 10 kN。钢筋在下能承受 **40 kN**，四倍！虽然从 10 kN 起混凝土照样出现细裂纹，但那里的拉力由钢筋接手，上面仍由混凝土受压。各展所长。',
        en: 'Steel at the top does not help: 10 kN again. Steel at the bottom carries **40 kN**, four times as much! The concrete does get fine cracks from 10 kN all the same. But there the steel now takes over the pull, and at the top the concrete goes on pushing. Each does what it can.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spann', art2: 'gespannt', F: 0, hide: true, locked: ['art2', 'F'] },
      text: {
        de: 'Risse lassen Wasser an den Stahl, und er rostet. Eine Idee: Man **dehnt** den Stahl unten mit großer Kraft und verankert ihn so an beiden Enden des Balkens. Er will sich wieder zusammenziehen. Was macht das mit dem Beton unten, noch ohne Last?',
        zh: '裂纹会让水渗到钢筋，钢筋就生锈。有个主意：用很大的力把下面的钢筋**拉长**，再锚固在梁的两端。钢筋想缩回去。在还没有负载时，这对下部的混凝土有什么作用？',
        en: 'Cracks let water reach the steel, and it rusts. An idea: the steel at the bottom is **stretched** with great force and anchored like that at both ends of the beam. It wants to contract again. What does this do to the concrete at the bottom, still without a load?'
      },
      options: [
        { de: 'Es wird zusammengedrückt.', zh: '把它压紧。', en: 'It is pushed together.' },
        { de: 'Es wird auseinandergezogen.', zh: '把它拉开。', en: 'It is pulled apart.' },
        { de: 'Nichts, die Kraft bleibt im Stahl.', zh: '没有作用，力留在钢筋里。', en: 'Nothing, the force stays in the steel.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spann', art2: 'unten', F: 0, reset: true },
      text: {
        de: 'Belaste beide Balken mit **35 kN**: den mit einfach eingelegtem Stahl und den **vorgespannten**. Suche nach Rissen.',
        zh: '给两根梁都加 **35 kN**：一根钢筋直接放入，一根**预先张拉**。找找裂纹。',
        en: 'Load both beams with **35 kN**: the one with steel simply put in and the **prestressed** one. Look for cracks.'
      },
      goal: s => s.seen.includes('c:unten:35') && s.seen.includes('c:gespannt:35'),
      done: {
        de: 'Der vorgespannte Balken hat **keinen einzigen Riss**. Am unteren Rand herrscht von Anfang an ein Druck von 10 N/mm². Die Last muss ihn erst aufbrauchen, bevor überhaupt etwas gezogen wird. Risse kommen hier erst bei etwa 40 kN.',
        zh: '预应力梁**一条裂纹都没有**。下边缘从一开始就有 10 N/mm² 的压应力，负载要先把它抵消掉，才会开始受拉。这里到大约 40 kN 才出现裂纹。',
        en: 'The prestressed beam has **not a single crack**. At its lower edge there is a pressure of 10 N/mm² from the start. The load first has to use this up before anything is pulled at all. Here cracks come only at about 40 kN.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'spann', art2: 'gespannt', F: 20 },
      text: {
        de: 'Stahl und Beton passen erstaunlich gut zusammen: Beide dehnen sich bei Wärme fast gleich stark aus, sonst würde sich der Stahl bei jedem Wetterwechsel lockern. Und frischer Beton schützt den Stahl vor Rost.\n\nWichtig ist nur eine Frage: **Wo wird gezogen?** Bei einem Balkon, der frei aus der Wand ragt, ist das die Oberseite. Dort gehört der Stahl nach oben!',
        zh: '钢和混凝土出奇地般配：受热时膨胀几乎一样多，否则天气一变，钢筋就会松动。新鲜的混凝土还能防止钢筋生锈。\n\n关键只有一个问题：**哪里受拉？** 从墙上悬挑出来的阳台，受拉的是上面。那里的钢筋要放在上部！',
        en: 'Steel and concrete go together astonishingly well: both expand almost equally when heated, otherwise the steel would come loose with every change of weather. And fresh concrete protects the steel from rust.\n\nOnly one question matters: **where is it pulled?** In a balcony that sticks out freely from the wall it is the upper side. There the steel belongs at the top!'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Betonplatte ragt als Balkon frei aus der Hauswand. Wo muss der meiste Stahl liegen?',
            zh: '一块混凝土板从墙上悬挑出来做阳台。大部分钢筋应该放在哪里？',
            en: 'A concrete slab sticks out freely from the house wall as a balcony. Where must most of the steel lie?'
          },
          options: [
            { de: 'unten', zh: '下部', en: 'at the bottom' },
            { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' },
            { de: 'oben', zh: '上部', en: 'at the top' }
          ],
          answer: 2,
          explain: { de: 'Die Platte hängt nach unten durch, also wird ihre Oberseite gedehnt.', zh: '板向下弯，上表面就被拉长。', en: 'The slab bends down, so its upper side is stretched.' }
        },
        {
          q: {
            de: 'Wofür braucht eine dicke Säule, die nur von oben gedrückt wird, eigentlich keinen Stahl?',
            zh: '一根粗柱子只受到从上往下的压力。原则上，它**不需要**钢筋来做什么？',
            en: 'A thick column is only pushed from above. For what does it in principle need no steel?'
          },
          options: [
            { de: 'um das Gewicht zu tragen', zh: '承受重量', en: 'to carry the weight' },
            { de: 'um bei einem Erdbeben zu halten', zh: '在地震中不倒', en: 'to hold in an earthquake' },
            { de: 'um einen Stoß von der Seite auszuhalten', zh: '承受侧面的撞击', en: 'to withstand a blow from the side' }
          ],
          answer: 0,
          explain: {
            de: 'Druck kann Beton allein. Bei Stößen und Beben wird sie gebogen und dabei auch gezogen.',
            zh: '压力混凝土自己就能承受。撞击和地震会让柱子弯曲，就会受拉。',
            en: 'Concrete can manage push alone. In blows and earthquakes it is bent and thereby also pulled.'
          }
        },
        {
          q: {
            de: 'Ein Stahlbetonbalken zeigt unter Last feine Risse an der Unterseite. Das bedeutet …',
            zh: '钢筋混凝土梁受力时，下面出现细裂纹。这说明……',
            en: 'A reinforced concrete beam under load shows fine cracks on its underside. This means …'
          },
          options: [
            { de: 'er bricht gleich zusammen', zh: '马上要塌了', en: 'it will collapse at once' },
            { de: 'der Stahl trägt jetzt den Zug, das ist eingeplant', zh: '拉力现在由钢筋承受，这是设计时考虑到的', en: 'the steel now carries the pull, this is planned for' },
            { de: 'der Stahl ist gerissen', zh: '钢筋断了', en: 'the steel has torn' }
          ],
          answer: 1,
          explain: {
            de: 'Feine Risse sind normal. Nur breite Risse sind ein Warnzeichen.',
            zh: '细裂纹很正常，只有宽裂缝才是警告。',
            en: 'Fine cracks are normal. Only wide cracks are a warning sign.'
          }
        }
      ]
    }
  ]
});
