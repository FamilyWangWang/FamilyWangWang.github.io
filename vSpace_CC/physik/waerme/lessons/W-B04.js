/* W-B04 · Die Anomalie des Wassers / 水的反常膨胀 / The anomaly of water */
Lab.lesson({
  id: 'W-B04',
  requires: ['sims/anomaly.js', { src: 'sims/anomaly3d.js', module: true }],
  sim: () => Sims.anomaly3d({ T: 12 }),
  steps: [
    {
      type: 'explain',
      sim: { T: 12, frozen: false, records: [], hideLake: true, locked: ['T', 'freeze', 'record'] },
      text: {
        de: 'Fast alle Stoffe ziehen sich beim Abkühlen zusammen. Gilt das auch für Wasser?\n\nEin Glaskolben ist randvoll mit Wasser gefüllt und mit einem Stopfen verschlossen, durch den ein sehr dünnes [[steigrohr]] führt. Schon winzige Änderungen des Wasservolumens lassen den Wasserstand im Röhrchen deutlich steigen oder sinken. Der Kolben steht in einem Kältebad; wir warten jeweils, bis das Wasser die Temperatur des Bades angenommen hat.',
        zh: '几乎所有物质冷却时都会收缩。水也是这样吗？\n\n一个玻璃烧瓶装满了水，用塞子塞紧，塞子中插着一根很细的[[steigrohr]]。水的体积哪怕有极小的变化，细管中的水位也会明显升降。烧瓶放在冷却浴中；每次都等到水温和冷却浴的温度相同。',
        en: 'Almost all substances contract when they cool. Is that true for water as well?\n\nA glass flask is filled to the brim with water and closed with a stopper through which a very thin [[steigrohr]] passes. Even tiny changes in the water\'s volume make the level in the tube rise or fall clearly. The flask stands in a cooling bath; each time we wait until the water has taken on the bath\'s temperature.'
      }
    },
    {
      type: 'task',
      sim: { hideLake: true, locked: ['freeze'] },
      text: {
        de: 'Kühle das Wasser schrittweise von **12 °C bis 0 °C** ab (Schieberegler oder Knopf am Thermostat) und trage mindestens bei **12, 8, 6, 4, 2 und 0 °C** den Wasserstand ein.',
        zh: '把水从 **12 °C** 一步一步冷却到 **0 °C**（使用滑块或恒温器上的旋钮），至少在 **12、8、6、4、2 和 0 °C** 时记录水位。',
        en: 'Cool the water step by step from **12 °C down to 0 °C** (slider or the thermostat knob) and record the level at least at **12, 8, 6, 4, 2 and 0 °C**.'
      },
      goal: s => [12, 8, 6, 4, 2, 0].every(t => s.records.some(r => r.T === t)),
      done: {
        de: '12 °C: 87,5 mm, 8 °C: 60 mm, 6 °C: 52,5 mm, **4 °C: 50 mm**, 2 °C: 52,5 mm, 0 °C: 60,5 mm. Bis 4 °C zieht sich das Wasser zusammen – darunter dehnt es sich beim weiteren Abkühlen **wieder aus**!',
        zh: '12 °C：87.5 mm，8 °C：60 mm，6 °C：52.5 mm，**4 °C：50 mm**，2 °C：52.5 mm，0 °C：60.5 mm。在 4 °C 以上，水遇冷收缩——低于 4 °C 后继续冷却，水反而**又膨胀**了！',
        en: '12 °C: 87.5 mm, 8 °C: 60 mm, 6 °C: 52.5 mm, **4 °C: 50 mm**, 2 °C: 52.5 mm, 0 °C: 60.5 mm. Down to 4 °C the water contracts – below that it **expands again** as it cools further!'
      }
    },
    {
      type: 'explain',
      sim: { hideLake: true, locked: ['freeze', 'record'] },
      text: {
        de: 'Das ist die [[anomalie_wasser]] („Anomalie“ = Abweichung von der Regel): Wasser hat bei **4 °C** sein kleinstes Volumen und damit seine größte [[dichte]] (1,000 g/cm³). Wärmeres und kälteres Wasser ist etwas leichter.\n\nDie Unterschiede sind winzig – zwischen 4 °C und 0 °C nur 0,03 ml bei 250 ml. Nur das dünne Steigrohr macht sie sichtbar.',
        zh: '这就是[[anomalie_wasser]]（“反常”= 与一般规律不同）：水在 **4 °C** 时体积最小，因此[[dichte]]最大（1.000 g/cm³）。比 4 °C 热或冷的水都稍轻一些。\n\n这种差别非常小——250 ml 水在 4 °C 和 0 °C 之间只差 0.03 ml。只有细管才能让它显现出来。',
        en: 'This is the [[anomalie_wasser]] ("anomaly" = exception to the rule): water has its smallest volume and therefore its greatest [[dichte]] (1.000 g/cm³) at **4 °C**. Warmer and colder water is slightly lighter.\n\nThe differences are tiny – between 4 °C and 0 °C only 0.03 ml out of 250 ml. Only the thin riser makes them visible.'
      }
    },
    {
      type: 'predict',
      sim: { hideLake: true, locked: ['freeze', 'record'] },
      text: {
        de: 'Ein tiefer See im Winter: Oben ist er zugefroren. Welche Temperatur hat das Wasser am Grund?',
        zh: '冬天的一个深湖：湖面已经结冰了。湖底的水温是多少？',
        en: 'A deep lake in winter: the top is frozen. What temperature is the water at the bottom?'
      },
      options: [
        { de: 'Etwa 4 °C', zh: '大约 4 °C', en: 'About 4 °C' },
        { de: 'Unter 0 °C – der ganze See ist eiskalt.', zh: '低于 0 °C——整个湖都冰冷。', en: 'Below 0 °C – the whole lake is ice-cold.' },
        { de: 'Etwa 0 °C wie das Eis', zh: '和冰一样，大约 0 °C', en: 'About 0 °C, like the ice' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['freeze', 'record'] },
      text: {
        de: 'Im Herbst kühlt das Oberflächenwasser ab, wird schwerer und sinkt nach unten – bis der ganze See 4 °C hat. Kühlt die Oberfläche weiter ab, wird das Wasser dort **leichter** und bleibt oben. Es gefriert schließlich zu einer Eisdecke, die den See darunter wie ein Deckel gegen die Kälte schützt.\n\nAm Grund bleibt das schwerste Wasser mit 4 °C liegen (Bild rechts). So überleben Fische und Pflanzen den Winter. Würde sich Wasser „normal“ verhalten, würden Seen vom Grund her durchfrieren.',
        zh: '秋天，湖面的水冷却后变重，沉到下面——直到整个湖都是 4 °C。湖面继续冷却时，那里的水反而变**轻**，留在上面。最后结成一层冰盖，像盖子一样保护下面的湖水不受严寒。\n\n最重的 4 °C 的水留在湖底（见右图）。鱼和水草就这样度过冬天。如果水像一般物质那样“正常”，湖水就会从湖底开始冻透。',
        en: 'In autumn the surface water cools, gets heavier and sinks – until the whole lake is at 4 °C. If the surface cools further, the water there becomes **lighter** and stays on top. Finally it freezes into a layer of ice that protects the lake below like a lid against the cold.\n\nThe heaviest water, at 4 °C, stays at the bottom (picture on the right). This is how fish and plants survive the winter. If water behaved "normally", lakes would freeze solid from the bottom up.'
      }
    },
    {
      type: 'predict',
      sim: { T: 0, locked: ['T', 'freeze', 'record'] },
      text: {
        de: 'Jetzt hat das Wasser 0 °C. Was passiert mit dem Volumen, wenn es **gefriert**?',
        zh: '现在水温是 0 °C。水**结冰**时体积会怎样？',
        en: 'Now the water is at 0 °C. What happens to the volume when it **freezes**?'
      },
      options: [
        { de: 'Es wird deutlich größer (etwa 9 %).', zh: '明显变大（大约 9 %）。', en: 'It gets clearly larger (about 9 %).' },
        { de: 'Es wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['T', 'record'] },
      text: {
        de: 'Lass das Wasser gefrieren (Knopf „Einfrieren lassen“).',
        zh: '让水结冰（点击“让水结冰”按钮）。',
        en: 'Let the water freeze (button "Let it freeze").'
      },
      goal: s => s.frozen,
      done: {
        de: 'Eis braucht etwa 9 % mehr Platz als das Wasser, aus dem es entsteht – der Kolben platzt! Deshalb gefrieren Wasserleitungen und gefüllte Flaschen nicht ungestraft, und Frost sprengt Steine (Frostsprengung). Weil Eis leichter ist als Wasser (0,92 g/cm³), schwimmt es oben.',
        zh: '冰比结冰前的水多占大约 9 % 的空间——烧瓶被胀破了！所以水管和装满水的瓶子冻上就会坏，冰冻还能把岩石胀裂（冻裂）。因为冰比水轻（0.92 g/cm³），它浮在水面上。',
        en: 'Ice needs about 9 % more room than the water it comes from – the flask bursts! That is why frozen water pipes and full bottles crack, and frost splits rocks (frost shattering). Because ice is lighter than water (0.92 g/cm³), it floats on top.'
      }
    },
    {
      type: 'explain',
      sim: { frozen: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[anomalie_wasser]]: Wasser hat bei 4 °C sein kleinstes Volumen und seine größte Dichte.</li><li>Unter 4 °C dehnt es sich beim Abkühlen wieder aus.</li><li>Beim Gefrieren nimmt das Volumen um etwa 9 % zu; Eis schwimmt.</li><li>Folgen: Seen frieren von oben zu, am Grund bleibt es 4 °C warm; geplatzte Rohre und Frostsprengung.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[anomalie_wasser]]：水在 4 °C 时体积最小，密度最大。</li><li>低于 4 °C 时，水遇冷反而膨胀。</li><li>结冰时体积增大约 9 %；冰浮在水面上。</li><li>后果：湖从上往下结冰，湖底保持 4 °C；水管冻裂、岩石冻裂。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[anomalie_wasser]]: water has its smallest volume and greatest density at 4 °C.</li><li>Below 4 °C it expands again as it cools.</li><li>On freezing the volume grows by about 9 %; ice floats.</li><li>Consequences: lakes freeze from the top, the bottom stays at 4 °C; burst pipes and frost shattering.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Bei welcher Temperatur hat Wasser die größte Dichte?', zh: '水在什么温度时密度最大？', en: 'At what temperature does water have its greatest density?' },
          options: [{ de: '4 °C', zh: '4 °C', en: '4 °C' }, { de: '0 °C', zh: '0 °C', en: '0 °C' }, { de: '100 °C', zh: '100 °C', en: '100 °C' }],
          answer: 0,
          explain: { de: 'Das ist die Anomalie des Wassers: Bei 4 °C hat es sein kleinstes Volumen und damit die größte Dichte. Unter 4 °C dehnt es sich beim Abkühlen wieder aus. Darum bleibt es am Grund eines zugefrorenen Sees 4 °C warm.', zh: '这就是水的反常膨胀：水在 4 °C 时体积最小，因而密度最大。低于 4 °C 时，水冷却反而膨胀。所以结冰的湖底仍保持 4 °C。', en: 'That is the anomaly of water: at 4 °C it has its smallest volume and therefore its greatest density. Below 4 °C it expands again as it cools. That is why the bottom of a frozen lake stays at 4 °C.' }
        },
        {
          q: { de: 'Warum soll man im Winter keine volle Glasflasche mit Wasser im Auto lassen?', zh: '冬天为什么不能把装满水的玻璃瓶留在车里？', en: 'Why shouldn\'t you leave a full glass bottle of water in the car in winter?' },
          options: [{ de: 'Gefrierendes Wasser dehnt sich aus und sprengt die Flasche.', zh: '水结冰时膨胀，会把瓶子胀破。', en: 'Freezing water expands and bursts the bottle.' }, { de: 'Das Wasser verdunstet.', zh: '水会蒸发掉。', en: 'The water evaporates.' }, { de: 'Das Glas wird weich.', zh: '玻璃会变软。', en: 'The glass goes soft.' }],
          answer: 0,
          explain: { de: 'Beim Gefrieren braucht Wasser etwa 9 % mehr Platz. In einer vollen, geschlossenen Flasche ist dieser Platz nicht da – das Eis sprengt sie.', zh: '水结冰时体积大约增大 9%。装满并盖紧的瓶子里没有这么多空间——冰会把瓶子胀破。', en: 'When water freezes it needs about 9 % more room. In a full, closed bottle that room is not there – the ice bursts it.' }
        },
        {
          q: { de: 'Warum schwimmt Eis auf Wasser?', zh: '为什么冰会浮在水面上？', en: 'Why does ice float on water?' },
          options: [{ de: 'Eis hat eine kleinere Dichte als Wasser.', zh: '冰的密度比水小。', en: 'Ice has a lower density than water.' }, { de: 'Im Eis sind Luftblasen, ohne sie würde es sinken.', zh: '冰里有气泡，没有气泡它会沉下去。', en: 'There are air bubbles in ice; without them it would sink.' }, { de: 'Eis ist kälter.', zh: '冰更冷。', en: 'Ice is colder.' }],
          answer: 0,
          explain: { de: 'Eis hat eine Dichte von etwa 0,92 g/cm³, Wasser 1,00 g/cm³. Das liegt am lockeren Gitter der Wassermoleküle im Eis, nicht an Luftblasen: Auch ganz klares, blasenfreies Eis schwimmt.', zh: '冰的密度约为 0.92 g/cm³，水是 1.00 g/cm³。这是因为冰中水分子排成疏松的晶格，而不是因为气泡：完全透明、没有气泡的冰也能浮起来。', en: 'Ice has a density of about 0.92 g/cm³, water 1.00 g/cm³. This is due to the open lattice of water molecules in ice, not to air bubbles: even completely clear, bubble-free ice floats.' }
        }
      ]
    }
  ]
});
