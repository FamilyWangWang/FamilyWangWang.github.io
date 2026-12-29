/* Y-C15 · Knochen: leicht, stark und immer im Umbau / 骨头：又轻又强，不断重建 / Bone: light, strong and always being rebuilt */
Lab.lesson({
  id: 'Y-C15',
  requires: [{ src: 'sims/knochen3d.js', module: true }],
  sim: () => Sims.knochen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rohr', q: 0, reset: true, locked: ['q'] },
      text: {
        de: 'Dein Oberschenkelknochen trägt beim Rennen mehrere hundert Kilogramm. Trotzdem wiegt dein ganzes Skelett nur wenige Kilogramm.\n\nDer Trick beginnt bei der Form. Hinten liegt ein voller Stab, vorn kannst du die Form ändern. Beide enthalten **gleich viel Knochen**.',
        zh: '跑步时，你的股骨承受几百千克的力。可整副骨架只有几千克重。\n\n诀窍首先在形状。后面是实心棒，前面那根的形状可以改变。两根用的**骨头一样多**。',
        en: 'When you run, your thigh bone carries several hundred kilograms. Yet your whole skeleton weighs only a few kilograms.\n\nThe trick begins with the shape. The bar at the back is solid, the shape of the front one can be changed. Both contain **the same amount of bone**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rohr', q: 0.7, hide: true, locked: ['q'] },
      text: {
        de: 'Aus gleich viel Knochen formt man einen vollen Stab und ein Rohr, gleich lang. Was hält beim Biegen mehr aus?',
        zh: '用同样多的骨质做成等长的实心棒和空心管。弯曲时哪个更结实？',
        en: 'From the same amount of bone a solid bar and a tube of the same length are made. Which stands more bending?'
      },
      options: [
        { de: 'der volle Stab', zh: '实心棒', en: 'the solid bar' },
        { de: 'das Rohr', zh: '空心管', en: 'the tube' },
        { de: 'beide gleich viel', zh: '一样', en: 'both the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rohr', q: 0, reset: true },
      text: {
        de: 'Vergrößere den Hohlraum, bis das Rohr mindestens **doppelt so viel** aushält.',
        zh: '增大空腔，直到管子至少能承受**两倍**的力。',
        en: 'Enlarge the hollow until the tube stands at least **twice as much**.'
      },
      goal: s => s.seen.some(x => x.startsWith('r:') && +x.slice(2) >= 0.69),
      done: {
        de: 'Beim Biegen werden nur die Außenseiten stark gedehnt und gedrückt. Im Rohr sitzt das Material genau dort. Beliebig dünn darf die Wand aber nicht werden, sonst knickt sie ein wie ein Trinkhalm.',
        zh: '弯曲时只有外侧受到强烈的拉和压，而管子的材料正好在那里。不过管壁不能无限薄，否则会像吸管一样折瘪。',
        en: 'In bending only the outer sides are strongly stretched and pressed. In a tube the material sits exactly there. But the wall must not get too thin, or it buckles like a drinking straw.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'balken', richt: 0, hide: true, locked: ['richt'] },
      text: {
        de: 'An den Enden ist der Knochen nicht hohl, sondern gefüllt mit einem Schwamm aus feinen **Bälkchen**. Wie sind sie angeordnet?',
        zh: '骨头两端不是空的，而是充满由细小**骨小梁**组成的“海绵”。它们怎样排列？',
        en: 'At its ends the bone is not hollow but filled with a sponge of fine **struts**. How are they arranged?'
      },
      options: [
        { de: 'vor allem in Richtung der Last', zh: '主要沿受力方向', en: 'mainly in the direction of the load' },
        { de: 'völlig zufällig', zh: '完全随机', en: 'completely at random' },
        { de: 'alle quer zur Last', zh: '全都垂直于受力方向', en: 'all across the load' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'balken', richt: 0, reset: true },
      text: { de: 'Lass die Last lange **schräg mit 60°** wirken.', zh: '让力长期以 **60° 倾斜**作用。', en: 'Let the load act **slanted at 60°** for a long time.' },
      goal: s => s.seen.includes('b:60'),
      done: {
        de: 'Die Bälkchen folgen der Last. Zellen bauen ständig Knochen ab, wo er kaum gebraucht wird, und neuen auf, wo es drückt. Rund ein Zehntel deines Skeletts wird jedes Jahr erneuert.',
        zh: '骨小梁跟着受力走。细胞不断拆掉用处不大的骨头，在受压的地方造新的。每年约有十分之一的骨架被更新。',
        en: 'The struts follow the load. Cells constantly break down bone where it is hardly needed and build new bone where there is pressure. About a tenth of your skeleton is renewed every year.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruch', wo: 4, hide: true, locked: ['wo'] },
      text: {
        de: 'Ein Schienbein ist glatt gebrochen und gut geschient. Wie belastbar ist die Stelle nach 4 Wochen?',
        zh: '小腿胫骨整齐地断了，固定得很好。4 周后骨折处能承受多少？',
        en: 'A shin bone has a clean break and is well splinted. How much can the spot carry after 4 weeks?'
      },
      options: [
        { de: 'Sie hält schon alles aus.', zh: '已经完全恢复。', en: 'It already stands everything.' },
        { de: 'Die Enden sind noch gar nicht verbunden.', zh: '两端还根本没有连接。', en: 'The ends are not joined at all yet.' },
        { de: 'Sie ist verbunden, hält aber nur einen Teil aus.', zh: '已经连上，但只能承受一部分。', en: 'It is joined but stands only a part.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bruch', wo: 0, reset: true },
      text: { de: 'Verfolge die Heilung **bis Woche 12**.', zh: '跟踪愈合过程，**直到第 12 周**。', en: 'Follow the healing **up to week 12**.' },
      goal: s => ['h:2', 'h:4', 'h:8', 'h:12'].filter(x => s.seen.includes(x)).length >= 3 && s.seen.includes('h:12'),
      done: {
        de: 'Bluterguss, Knorpel, harter Knochen, Umbau. Nach 4 Wochen hält die Stelle im Modell erst 30 %. Deshalb bleibt der Gips länger dran, als es wehtut. Am Ende bleibt nicht einmal eine Narbe.',
        zh: '血肿、软骨、硬骨、重塑。模型里 4 周后只有 30 % 的强度，所以石膏要戴到不疼之后很久。最后连疤痕都不留。',
        en: 'Bruise, cartilage, hard bone, remodelling. After 4 weeks the spot has only 30 % of its strength in the model. That is why the cast stays on longer than it hurts. In the end not even a scar remains.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'training', art: 'sofa', mon: 0, reset: true },
      text: {
        de: 'Vergleiche nach **6 Monaten** die **Raumstation ohne Training** mit **Springen und Laufen**.',
        zh: '比较 **6 个月**后**不锻炼的空间站生活**和**跳跃跑步**。',
        en: 'Compare the **space station without training** with **jumping and running** after **6 months**.'
      },
      goal: s => s.seen.includes('t:all:6') && s.seen.includes('t:sport:6'),
      done: {
        de: 'Schwerelos gehen im Modell 9 % verloren, mit Sport wächst die Masse leicht. Knochen brauchen Stöße. Bis etwa 25 legst du deinen Vorrat fürs ganze Leben an.',
        zh: '模型里失重会损失 9 %，运动则略有增加。骨头需要冲击。大约 25 岁之前，你在为一生积累骨量。',
        en: 'In the model 9 % is lost in weightlessness, with sport the mass grows slightly. Bones need jolts. Until about 25 you build up your store for the whole of life.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist ein Fahrradrahmen aus Rohren gebaut?', zh: '自行车车架为什么用管子做？', en: 'Why is a bicycle frame built of tubes?' },
          options: [
            { de: 'Weil Rohre sich leichter lackieren lassen.', zh: '因为管子更好上漆。', en: 'Because tubes are easier to paint.' },
            { de: 'Weil volle Stäbe rosten.', zh: '因为实心杆会生锈。', en: 'Because solid bars rust.' },
            { de: 'Weil Rohre bei gleicher Masse biegefester sind.', zh: '因为质量相同时管子更抗弯。', en: 'Because tubes of the same mass resist bending better.' }
          ],
          answer: 2,
          explain: { de: 'Derselbe Trick wie beim Oberschenkelknochen.', zh: '和股骨是同一个诀窍。', en: 'The same trick as with the thigh bone.' }
        },
        {
          q: { de: 'Wer baut am meisten Knochen auf?', zh: '谁的骨量增加得最多？', en: 'Who builds up most bone?' },
          options: [
            { de: 'eine Volleyballspielerin', zh: '排球运动员', en: 'a volleyball player' },
            { de: 'jemand, der viel sitzt', zh: '久坐的人', en: 'somebody who sits a lot' },
            { de: 'ein Schwimmer, der sonst nichts trainiert', zh: '只练游泳的人', en: 'a swimmer who does no other training' }
          ],
          answer: 0,
          explain: {
            de: 'Sprünge belasten die Knochen kurz und stark. Im Wasser fehlen diese Stöße.',
            zh: '跳跃会给骨头短而强的负荷，水里没有这种冲击。',
            en: 'Jumps load the bones briefly and strongly. In water these jolts are missing.'
          }
        },
        {
          q: {
            de: 'Ein Gips wird nach 6 Wochen abgenommen. Warum soll man trotzdem noch vorsichtig sein?',
            zh: '6 周后拆掉石膏。为什么还要小心？',
            en: 'A cast is taken off after 6 weeks. Why should you still be careful?'
          },
          options: [
            { de: 'Weil der Knochen sonst schief wächst.', zh: '否则骨头会长歪。', en: 'Because the bone would otherwise grow crooked.' },
            { de: 'Weil die Stelle noch nicht ihre volle Festigkeit hat.', zh: '因为骨折处还没恢复全部强度。', en: 'Because the spot does not have its full strength yet.' },
            { de: 'Weil der Knorpel noch blutet.', zh: '因为软骨还在出血。', en: 'Because the cartilage is still bleeding.' }
          ],
          answer: 1,
          explain: { de: 'Im Modell sind es nach 6 Wochen 55 %.', zh: '模型里 6 周后是 55 %。', en: 'In the model it is 55 % after 6 weeks.' }
        }
      ]
    }
  ]
});
