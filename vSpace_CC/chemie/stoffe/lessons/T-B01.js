/* T-B01 · Reinstoffe, Gemische und das Teilchenmodell / 纯净物、混合物和粒子模型 / Pure substances, mixtures and the particle model */
Lab.lesson({
  id: 'T-B01',
  requires: ['sims/heating.js', { src: 'sims/heating3d.js', module: true }],
  sim: () => Sims.heating3d({ sample: 'pure', samples: ['pure'] }),
  steps: [
    {
      type: 'explain',
      sim: { sample: 'pure', samples: ['pure'], Q: 0, reset: true, locked: ['sample', 'run'] },
      text: {
        de: 'Nach dem [[teilchenmodell]] bestehen alle Stoffe aus winzigen Teilchen, die ständig in Bewegung sind. Wie, das hängt vom Zustand ab:\n\n<ul><li>**fest:** Die Teilchen sitzen auf festen Plätzen und schwingen nur hin und her.</li><li>**flüssig:** Sie bleiben dicht beieinander, können aber aneinander vorbeigleiten.</li><li>**gasförmig:** Sie fliegen weit voneinander entfernt frei durch den Raum.</li></ul>Rechts siehst du Wasser im Teilchenmodell, zuerst als Eis bei −20 °C. Ein [[reinstoff]] wie Wasser besteht aus nur einer Teilchensorte.',
        zh: '按照[[teilchenmodell]]，一切物质都由不停运动着的微小粒子构成。怎样运动，取决于物态：\n\n<ul><li>**固态：**粒子待在固定的位置上，只在原地来回振动。</li><li>**液态：**粒子仍然靠得很近，但能互相滑过。</li><li>**气态：**粒子彼此相距很远，在空间中自由飞行。</li></ul>右边是用粒子模型表示的水，一开始是 −20 °C 的冰。像水这样的[[reinstoff]]只由一种粒子组成。',
        en: 'According to the [[teilchenmodell]] all substances consist of tiny particles that are always moving. How depends on the state:\n\n<ul><li>**solid:** the particles sit in fixed places and only vibrate back and forth.</li><li>**liquid:** they stay close together but can slide past each other.</li><li>**gas:** they fly freely through space, far apart from each other.</li></ul>On the right is water in the particle model, first as ice at −20 °C. A [[reinstoff]] such as water consists of only one kind of particle.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['sample'] },
      text: {
        de: 'Heize das Eis gleichmäßig bis auf 120 °C. Beobachte die Temperatur in der Kurve und die Teilchen im Kasten.',
        zh: '把冰匀速加热到 120 °C。观察曲线中的温度和盒子里的粒子。',
        en: 'Heat the ice steadily up to 120 °C. Watch the temperature in the curve and the particles in the box.'
      },
      goal: s => s.seen.includes('run|pure'),
      done: {
        de: 'Zweimal bleibt die Temperatur stehen, obwohl weiter geheizt wird: bei 0 °C, solange das Eis schmilzt, und bei 100 °C, solange das Wasser siedet. Die Energie wird dann gebraucht, um die Ordnung der Teilchen aufzulösen bzw. sie ganz voneinander zu trennen – nicht, um sie schneller zu machen. Das Sieden dauert besonders lange.\n\nScharfe [[schmelztemperatur]] und Siedetemperatur sind typisch für einen Reinstoff.',
        zh: '有两次，虽然一直在加热，温度却停住不动：冰熔化时停在 0 °C，水沸腾时停在 100 °C。这时能量被用来打破粒子的有序排列，或者把粒子完全分开——而不是让它们运动得更快。沸腾持续的时间特别长。\n\n有确定的[[schmelztemperatur]]和沸点，是纯净物的典型特征。',
        en: 'Twice the temperature stands still although heating goes on: at 0 °C while the ice melts, and at 100 °C while the water boils. The energy is then needed to break up the order of the particles or to separate them completely – not to make them faster. Boiling takes especially long.\n\nA sharp [[schmelztemperatur]] and boiling point are typical of a pure substance.'
      }
    },
    {
      type: 'predict',
      sim: { sample: 'salt', samples: ['pure', 'salt'], Q: 0, locked: ['sample', 'run'] },
      text: {
        de: 'Jetzt gefrorenes Salzwasser – ein [[gemisch]] aus Wasser und Salz (grün und violett: die Ionen). Was ist an seiner Heizkurve anders?',
        zh: '现在是冻住的盐水——水和盐的[[gemisch]]（绿色和紫色的是离子）。它的加热曲线有什么不同？',
        en: 'Now frozen salt water – a [[gemisch]] of water and salt (green and violet: the ions). What is different about its heating curve?'
      },
      options: [
        { de: 'Nichts – es hat dieselben Plateaus bei 0 °C und 100 °C.', zh: '没什么不同——在 0 °C 和 100 °C 有同样的平台。', en: 'Nothing – it has the same plateaus at 0 °C and 100 °C.' },
        { de: 'Es hat keine flachen Plateaus: Es schmilzt und siedet über einen Temperaturbereich.', zh: '没有平的平台：它在一个温度范围内熔化和沸腾。', en: 'It has no flat plateaus: it melts and boils over a range of temperatures.' },
        { de: 'Es siedet schon bei 90 °C.', zh: '它在 90 °C 就沸腾了。', en: 'It already boils at 90 °C.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['sample'] },
      text: {
        de: 'Heize das Salzwasser und vergleiche die beiden Kurven.',
        zh: '加热盐水，比较两条曲线。',
        en: 'Heat the salt water and compare the two curves.'
      },
      goal: s => s.seen.includes('run|salt'),
      done: {
        de: 'Das Salzwasser schmilzt nicht bei einer festen Temperatur, sondern allmählich – ganz flüssig ist es erst bei −1,9 °C. Und es beginnt erst bei 100,6 °C zu sieden. Während des Siedens steigt die Temperatur weiter, weil die Lösung salziger wird. Das Salz verdampft nicht – es bleibt am Boden zurück. (Die Kurve ist ein vereinfachtes Modell.)\n\nGemische haben meist keine scharfe Schmelz- und Siedetemperatur. Daran kann man einen Reinstoff von einem Gemisch unterscheiden.',
        zh: '盐水不是在一个固定的温度熔化，而是逐渐熔化——到 −1.9 °C 才完全变成液体。而且它到 100.6 °C 才开始沸腾。沸腾时温度还在继续升高，因为溶液变得越来越咸。盐不会蒸发——它留在底部。（这条曲线是一个简化的模型。）\n\n混合物通常没有确定的熔点和沸点。可以据此区分纯净物和混合物。',
        en: 'The salt water does not melt at one fixed temperature but gradually – it is completely liquid only at −1.9 °C. And it only starts boiling at 100.6 °C. During boiling the temperature keeps rising because the solution gets saltier. The salt does not evaporate – it stays at the bottom. (The curve is a simplified model.)\n\nMixtures usually have no sharp melting and boiling point. That is how you can tell a pure substance from a mixture.'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Gemische gibt es in vielen Formen. Sieht man die Bestandteile nicht mehr (auch nicht mit dem Mikroskop), heißt das Gemisch **homogen** – zum Beispiel eine Lösung wie Salzwasser, eine Legierung wie Messing oder Luft. Erkennt man verschiedene Bestandteile, ist es **heterogen** – zum Beispiel Sand in Wasser (Suspension), Öl in Wasser (Emulsion, auch Milch) oder Granit (Gemenge).',
        zh: '混合物有很多种。如果看不出各个成分（用显微镜也看不出），这种混合物叫**均匀混合物**——例如盐水这样的溶液、黄铜这样的合金，或者空气。能看出不同成分的，叫**非均匀混合物**——例如沙子在水中（悬浊液）、油在水中（乳浊液，牛奶也是），或者花岗岩。',
        en: 'Mixtures come in many forms. If you can no longer see the components (not even with a microscope), the mixture is **homogeneous** – for example a solution like salt water, an alloy like brass, or air. If you can recognise different components, it is **heterogeneous** – for example sand in water (suspension), oil in water (emulsion, milk too) or granite.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ist Meerwasser ein Reinstoff?', zh: '海水是纯净物吗？', en: 'Is sea water a pure substance?' },
          options: [{ de: 'Ja, es sieht ja einheitlich aus.', zh: '是，它看起来很均匀。', en: 'Yes, it looks uniform.' }, { de: 'Nein, es ist ein homogenes Gemisch (eine Lösung).', zh: '不是，它是均匀混合物（溶液）。', en: 'No, it is a homogeneous mixture (a solution).' }, { de: 'Nein, es ist ein heterogenes Gemisch.', zh: '不是，它是非均匀混合物。', en: 'No, it is a heterogeneous mixture.' }],
          answer: 1,
          explain: { de: 'Meerwasser enthält gelöste Salze. Man sieht sie nicht, aber es hat keine scharfe Siedetemperatur, und beim Eindampfen bleibt Salz zurück.', zh: '海水中溶有盐。看不见它们，但海水没有确定的沸点，蒸发后会留下盐。', en: 'Sea water contains dissolved salts. You cannot see them, but it has no sharp boiling point, and evaporating it leaves salt behind.' }
        },
        {
          q: { de: 'Warum steigt die Temperatur nicht, während Eis schmilzt, obwohl man heizt?', zh: '为什么冰熔化时一直在加热，温度却不升高？', en: 'Why does the temperature not rise while ice melts, although it is being heated?' },
          options: [{ de: 'Die Energie wird gebraucht, um die feste Ordnung der Teilchen aufzulösen.', zh: '能量被用来打破粒子的固定排列。', en: 'The energy is needed to break up the fixed order of the particles.' }, { de: 'Das Thermometer ist zu träge.', zh: '温度计反应太慢。', en: 'The thermometer is too slow.' }, { de: 'Das Eis gibt Kälte ab.', zh: '冰放出了冷量。', en: 'The ice gives off cold.' }],
          answer: 0,
          explain: { de: 'Beim Schmelzen nimmt der Stoff Energie auf (334 J pro Gramm Eis), ohne wärmer zu werden – die Teilchen verlassen ihre festen Plätze.', zh: '熔化时物质吸收能量（每克冰 334 J），温度却不升高——粒子离开了固定的位置。', en: 'While melting, the substance takes up energy (334 J per gram of ice) without getting warmer – the particles leave their fixed places.' }
        },
        {
          q: { de: 'Milch sieht einheitlich weiß aus. Unter dem Mikroskop sieht man Fetttröpfchen in einer wässrigen Flüssigkeit. Was ist Milch?', zh: '牛奶看起来是均匀的白色。在显微镜下能看到水状液体中的小油滴。牛奶是什么？', en: 'Milk looks uniformly white. Under the microscope you see fat droplets in a watery liquid. What is milk?' },
          options: [{ de: 'ein Reinstoff', zh: '纯净物', en: 'a pure substance' }, { de: 'eine Lösung', zh: '溶液', en: 'a solution' }, { de: 'ein heterogenes Gemisch (Emulsion)', zh: '非均匀混合物（乳浊液）', en: 'a heterogeneous mixture (emulsion)' }],
          answer: 2,
          explain: { de: 'Die Fetttröpfchen sind ein eigener Bestandteil, den man unter dem Mikroskop erkennt: eine Emulsion, also heterogen.', zh: '油滴是一种单独的成分，在显微镜下可以看到：这是乳浊液，属于非均匀混合物。', en: 'The fat droplets are a separate component you can recognise under the microscope: an emulsion, so heterogeneous.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[teilchenmodell]]: fest – Teilchen schwingen auf festen Plätzen; flüssig – sie gleiten aneinander vorbei; gasförmig – sie fliegen frei und weit voneinander.</li><li>Beim Schmelzen und Sieden eines [[reinstoff]]s bleibt die Temperatur konstant: scharfe [[schmelztemperatur]] und Siedetemperatur.</li><li>Ein [[gemisch]] schmilzt und siedet über einen Temperaturbereich.</li><li>Homogene Gemische (Lösung, Legierung, Luft) – heterogene Gemische (Suspension, Emulsion, Gemenge).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[teilchenmodell]]：固态——粒子在固定位置上振动；液态——粒子互相滑过；气态——粒子自由飞行，彼此距离很远。</li><li>[[reinstoff]]熔化和沸腾时温度保持不变：有确定的[[schmelztemperatur]]和沸点。</li><li>[[gemisch]]在一个温度范围内熔化和沸腾。</li><li>均匀混合物（溶液、合金、空气）——非均匀混合物（悬浊液、乳浊液、固体混合物）。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[teilchenmodell]]: solid – particles vibrate in fixed places; liquid – they slide past each other; gas – they fly freely, far apart.</li><li>When a [[reinstoff]] melts or boils the temperature stays constant: sharp [[schmelztemperatur]] and boiling point.</li><li>A [[gemisch]] melts and boils over a range of temperatures.</li><li>Homogeneous mixtures (solution, alloy, air) – heterogeneous mixtures (suspension, emulsion, solid mixture).</li></ul>'
      }
    }
  ]
});
