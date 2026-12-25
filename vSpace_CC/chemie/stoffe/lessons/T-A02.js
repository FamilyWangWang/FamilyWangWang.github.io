/* T-A02 · Trennverfahren / 分离方法 / Separation methods */
Lab.lesson({
  id: 'T-A02',
  requires: ['sims/separate.js', { src: 'sims/separate3d.js', module: true }],
  sim: () => Sims.separate3d({ stage: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { stage: 0, actions: ['water', 'filter', 'evap', 'magnet'], reset: true, locked: ['act'] },
      text: {
        de: 'Im Becherglas liegt ein [[stoffgemisch]] aus Sand und Kochsalz – so etwas wie Streusalz vom Gehweg. Wie bekommt man beide Stoffe wieder sauber getrennt?\n\nTrennverfahren nutzen aus, dass sich die Stoffe in einer Eigenschaft unterscheiden: zum Beispiel ob sie sich in Wasser lösen, wie groß ihre Teilchen sind oder wann sie sieden.',
        zh: '烧杯里是沙子和食盐的[[stoffgemisch]]——有点像撒在人行道上的融雪盐。怎样把两种物质再干净地分开？\n\n分离方法利用的是物质在某种性质上的差别：例如能不能溶于水、颗粒有多大、在什么温度沸腾。',
        en: 'The beaker holds a [[stoffgemisch]] of sand and table salt – something like grit salt from the pavement. How do you get both substances cleanly apart again?\n\nSeparation methods use a property in which the substances differ: for example whether they dissolve in water, how big their particles are, or when they boil.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Womit fängt man an?',
        zh: '第一步该做什么？',
        en: 'What do you start with?'
      },
      options: [
        { de: 'Filtrieren', zh: '过滤', en: 'filter' },
        { de: 'Wasser zugeben und umrühren', zh: '加水搅拌', en: 'add water and stir' },
        { de: 'Eindampfen', zh: '蒸发', en: 'evaporate' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Probiere die Verfahren aus. Ziel des ersten Schritts: Einer der beiden Stoffe soll sich vom anderen unterscheiden lassen.',
        zh: '试试各种方法。第一步的目标：让两种物质中的一种和另一种区分开。',
        en: 'Try the methods. The aim of the first step: one of the two substances should become distinguishable from the other.'
      },
      goal: s => s.seen.includes('act|water'),
      done: {
        de: 'Das Salz löst sich im Wasser, der Sand nicht – das Salz ist nicht mehr zu sehen, aber noch da (Salzwasser schmeckt salzig – im Labor probiert man aber nie). Genutzte Eigenschaft: die Löslichkeit.',
        zh: '盐溶解在水里了，沙子没有——盐看不见了，但它还在（盐水是咸的——但在实验室里绝不能尝）。利用的性质：溶解性。',
        en: 'The salt dissolves in the water, the sand does not – the salt can no longer be seen but is still there (salt water tastes salty – but never taste anything in the lab). Property used: solubility.'
      }
    },
    {
      type: 'task',
      text: {
        de: 'Trenne jetzt den Sand vom Salzwasser.',
        zh: '现在把沙子和盐水分开。',
        en: 'Now separate the sand from the salt water.'
      },
      goal: s => s.seen.includes('act|filter'),
      done: {
        de: 'Das Filterpapier hat winzige Poren. Wasser und die gelösten Salzteilchen passen hindurch und laufen als [[filtrat]] in den Kolben; die viel größeren Sandkörner bleiben als Rückstand im Filter. Genutzte Eigenschaft: die Teilchengröße.',
        zh: '滤纸上有很小的孔。水和溶解的盐的粒子能穿过去，作为[[filtrat]]流进锥形瓶；大得多的沙粒作为滤渣留在滤纸上。利用的性质：颗粒大小。',
        en: 'Filter paper has tiny pores. Water and the dissolved salt particles fit through and run into the flask as [[filtrat]]; the much larger sand grains stay in the filter as residue. Property used: particle size.'
      }
    },
    {
      type: 'task',
      sim: { actions: ['water', 'filter', 'evap', 'magnet'] },
      text: {
        de: 'Hole das Salz aus dem Salzwasser zurück.',
        zh: '把盐从盐水中取回来。',
        en: 'Get the salt back out of the salt water.'
      },
      goal: s => s.seen.includes('act|evap'),
      done: {
        de: 'Beim Eindampfen verdampft das Wasser (Siedetemperatur 100 °C), das Salz (Siedetemperatur 1465 °C) bleibt als weiße Kristalle zurück. So wird in Salinen Speisesalz aus Sole oder Meerwasser gewonnen.',
        zh: '蒸发时水变成蒸气跑掉了（沸点 100 °C），盐（沸点 1465 °C）以白色晶体的形式留下来。盐场就是这样从卤水或海水中制取食盐的。',
        en: 'During evaporation the water boils off (boiling point 100 °C), the salt (boiling point 1465 °C) remains as white crystals. That is how salt works produce table salt from brine or sea water.'
      }
    },
    {
      type: 'explain',
      sim: { stage: 2, actions: ['distill'], locked: ['act'] },
      text: {
        de: 'Beim Eindampfen geht das Wasser verloren. Will man auch das Wasser zurückgewinnen – etwa Trinkwasser aus Meerwasser –, destilliert man: Der Wasserdampf wird durch ein Rohr geleitet und in einem gekühlten Gefäß wieder flüssig. Rechts steht eine einfache Destillationsapparatur.',
        zh: '蒸发时水就损失掉了。如果也想把水收回来——比如从海水中得到饮用水——就要蒸馏：让水蒸气通过一根管子，在冷却的容器里重新变成液体。右边是一套简单的蒸馏装置。',
        en: 'With evaporation the water is lost. If you want to recover the water too – say drinking water from sea water – you distil: the water vapour is led through a tube and turns liquid again in a cooled vessel. On the right is a simple distillation set-up.'
      }
    },
    {
      type: 'task',
      sim: { reset: true, locked: [] },
      text: {
        de: 'Destilliere das Salzwasser.',
        zh: '蒸馏盐水。',
        en: 'Distil the salt water.'
      },
      goal: s => s.seen.includes('act|distill'),
      done: {
        de: 'Im Reagenzglas sammelt sich reines Wasser, das [[destillat]]; im Kolben bleibt das Salz. Auch die [[destillation]] nutzt die verschiedenen Siedetemperaturen – mit ihr trennt man zum Beispiel Alkohol aus Wein oder die Bestandteile von Erdöl.',
        zh: '试管里收集到的是纯水，即[[destillat]]；盐留在烧瓶里。[[destillation]]同样利用了不同的沸点——人们用它从葡萄酒中分离出酒精，或者分离石油的各种成分。',
        en: 'Pure water collects in the test tube: the [[destillat]]; the salt stays in the flask. [[destillation]] also uses the different boiling points – it is used, for example, to separate alcohol from wine or the components of crude oil.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie trennt man Eisenspäne von Sand am einfachsten?', zh: '怎样最简单地把铁屑和沙子分开？', en: 'What is the easiest way to separate iron filings from sand?' },
          options: [{ de: 'mit einem Magneten', zh: '用磁铁', en: 'with a magnet' }, { de: 'durch Eindampfen', zh: '蒸发', en: 'by evaporating' }, { de: 'durch Destillieren', zh: '蒸馏', en: 'by distilling' }],
          answer: 0,
          explain: { de: 'Eisen ist magnetisch, Sand nicht. Genutzte Eigenschaft: der Magnetismus.', zh: '铁有磁性，沙子没有。利用的性质：磁性。', en: 'Iron is magnetic, sand is not. Property used: magnetism.' }
        },
        {
          q: { de: 'Was ist im Filtrat, wenn man eine Sand-Salz-Wasser-Mischung filtriert?', zh: '过滤沙子、盐和水的混合物时，滤液里有什么？', en: 'What is in the filtrate when a sand–salt–water mixture is filtered?' },
          options: [{ de: 'nur Wasser', zh: '只有水', en: 'only water' }, { de: 'Wasser mit gelöstem Salz', zh: '溶有盐的水', en: 'water with dissolved salt' }, { de: 'Sand und Salz', zh: '沙子和盐', en: 'sand and salt' }],
          answer: 1,
          explain: { de: 'Gelöste Teilchen sind so klein, dass sie durch das Filterpapier passen. Nur ungelöste, größere Körner bleiben zurück.', zh: '溶解的粒子非常小，能穿过滤纸。只有没溶解的、较大的颗粒才会留下。', en: 'Dissolved particles are so small that they pass through the filter paper. Only undissolved, larger grains are held back.' }
        },
        {
          q: { de: 'Auf welcher Eigenschaft beruht die Destillation?', zh: '蒸馏利用的是物质的哪种性质？', en: 'Which property is distillation based on?' },
          options: [{ de: 'auf unterschiedlicher Dichte', zh: '密度不同', en: 'different density' }, { de: 'auf unterschiedlicher Teilchengröße', zh: '颗粒大小不同', en: 'different particle size' }, { de: 'auf unterschiedlichen Siedetemperaturen', zh: '沸点不同', en: 'different boiling points' }],
          answer: 2,
          explain: { de: 'Der Stoff mit der niedrigeren Siedetemperatur verdampft zuerst und wird getrennt aufgefangen.', zh: '沸点较低的物质先汽化，并被单独收集起来。', en: 'The substance with the lower boiling point evaporates first and is collected separately.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { stage: 0, actions: ['water', 'filter', 'evap', 'distill', 'magnet'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Trennverfahren nutzen Unterschiede in den Stoffeigenschaften.</li><li>Lösen: Löslichkeit. Filtrieren: Teilchengröße (Rückstand / [[filtrat]]). Eindampfen und [[destillation]]: Siedetemperatur. Magnettrennung: Magnetismus.</li><li>Beim Eindampfen bleibt der gelöste Feststoff zurück, beim Destillieren gewinnt man zusätzlich die Flüssigkeit als [[destillat]].</li><li>Die Reihenfolge ist wichtig: erst lösen, dann filtrieren, dann eindampfen.</li></ul>',
        zh: '**小结**\n\n<ul><li>分离方法利用的是物质性质的差别。</li><li>溶解：溶解性。过滤：颗粒大小（滤渣 / [[filtrat]]）。蒸发和[[destillation]]：沸点。磁选：磁性。</li><li>蒸发时溶解的固体留下来；蒸馏时还能把液体作为[[destillat]]收回来。</li><li>顺序很重要：先溶解，再过滤，最后蒸发。</li></ul>',
        en: '**Summary**\n\n<ul><li>Separation methods use differences in the properties of substances.</li><li>Dissolving: solubility. Filtering: particle size (residue / [[filtrat]]). Evaporating and [[destillation]]: boiling point. Magnetic separation: magnetism.</li><li>Evaporating leaves the dissolved solid behind; distilling also recovers the liquid as [[destillat]].</li><li>The order matters: first dissolve, then filter, then evaporate.</li></ul>'
      }
    }
  ]
});
