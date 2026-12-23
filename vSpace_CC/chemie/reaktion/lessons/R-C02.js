/* R-C02 · Reaktionsgeschwindigkeit / 反应速率 / Rate of reaction */
Lab.lesson({
  id: 'R-C02',
  requires: ['sims/rate.js', { src: 'sims/rate3d.js', module: true }],
  sim: () => Sims.rate3d({ c: 1, temp: 20, form: 'ribbon' }),
  steps: [
    {
      type: 'explain',
      sim: { c: 1, temp: 20, form: 'ribbon', runs: [], reset: true, locked: ['c', 'temp', 'form', 'run'] },
      text: {
        de: 'Manche Reaktionen laufen in Sekundenbruchteilen ab (eine Explosion), andere dauern Jahre (Rosten). Wie schnell eine Reaktion ist, kann man messen.\n\nIm Kolben ist Salzsäure, daneben liegen 0,05 g Magnesium. Magnesium reagiert mit der Säure; dabei entsteht Wasserstoff:\n\n<span class="formula">Mg + 2 HCl → MgCl₂ + H₂</span>\n\nDas Gas schiebt den Kolben der Gasspritze heraus. Aus dem Volumen nach jeder Sekunde ergibt sich die [[reaktionsgeschwindigkeit]]. (Die Kurven stammen aus einem vereinfachten Modell.)',
        zh: '有的反应在一瞬间就完成了（爆炸），有的要好几年（生锈）。反应有多快，是可以测量的。\n\n烧瓶里装着盐酸，旁边放着 0.05 g 镁。镁和酸反应，生成氢气：\n\n<span class="formula">Mg + 2 HCl → MgCl₂ + H₂</span>\n\n气体把注射器的活塞推出来。由每一秒的体积可以得出[[reaktionsgeschwindigkeit]]。（这些曲线来自一个简化的模型。）',
        en: 'Some reactions are over in a fraction of a second (an explosion), others take years (rusting). How fast a reaction is can be measured.\n\nThe flask holds hydrochloric acid; next to it lies 0.05 g of magnesium. Magnesium reacts with the acid, producing hydrogen:\n\n<span class="formula">Mg + 2 HCl → MgCl₂ + H₂</span>\n\nThe gas pushes the plunger of the gas syringe out. The volume after every second gives the [[reaktionsgeschwindigkeit]]. (The curves come from a simplified model.)'
      }
    },
    {
      type: 'task',
      sim: { locked: ['c', 'temp', 'form'] },
      text: {
        de: 'Starte den ersten Versuch: Magnesiumband, Salzsäure mit 1 mol/L, 20 °C.',
        zh: '开始第一个实验：镁条，1 mol/L 的盐酸，20 °C。',
        en: 'Start the first run: magnesium ribbon, hydrochloric acid at 1 mol/L, 20 °C.'
      },
      goal: s => s.seen.includes('run|1|20|ribbon'),
      done: {
        de: 'Am Anfang steigt die Kurve steil (etwa 1 mL pro Sekunde), dann immer flacher: Das Magnesium wird verbraucht. Am Ende sind es knapp 49 mL Wasserstoff – mehr geben 0,05 g Magnesium nicht her.',
        zh: '开始时曲线很陡（大约每秒 1 mL），然后越来越平：镁被消耗掉了。最后接近 49 mL 氢气——0.05 g 镁最多只能生成这么多。',
        en: 'At first the curve rises steeply (about 1 mL per second), then ever flatter: the magnesium is used up. In the end there are almost 49 mL of hydrogen – 0.05 g of magnesium cannot give more.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['c', 'temp', 'form', 'run'] },
      text: {
        de: 'Jetzt nimmt man Salzsäure mit doppelter Konzentration, 2 mol/L. Was ändert sich?',
        zh: '现在改用浓度加倍的盐酸，2 mol/L。会有什么变化？',
        en: 'Now hydrochloric acid of double concentration is used, 2 mol/L. What changes?'
      },
      options: [
        { de: 'Es entsteht doppelt so viel Wasserstoff.', zh: '生成的氢气是原来的两倍。', en: 'Twice as much hydrogen forms.' },
        { de: 'Es geht schneller, aber am Ende ist es gleich viel Wasserstoff.', zh: '反应更快，但最后氢气一样多。', en: 'It goes faster, but in the end it is the same amount of hydrogen.' },
        { de: 'Nichts – es ist ja dieselbe Reaktion.', zh: '没有变化——反正是同一个反应。', en: 'Nothing – it is the same reaction after all.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['temp', 'form'] },
      text: {
        de: 'Stelle 2 mol/L ein und starte den Versuch. Die erste Kurve bleibt zum Vergleich stehen.',
        zh: '调到 2 mol/L，开始实验。第一条曲线会保留，用来比较。',
        en: 'Set 2 mol/L and start the run. The first curve stays for comparison.'
      },
      goal: s => s.seen.includes('run|2|20|ribbon'),
      done: {
        de: 'Die Anfangsgeschwindigkeit verdoppelt sich (in diesem Modell), das Endvolumen bleibt 49 mL: Die Menge des Magnesiums bestimmt, wie viel Wasserstoff entsteht. Erklärung mit dem Teilchenmodell: Teilchen reagieren nur, wenn sie zusammenstoßen. Mehr Säureteilchen im selben Volumen → mehr Zusammenstöße pro Sekunde.',
        zh: '初始速率变为两倍（在这个模型中），最终体积仍然是 49 mL：生成多少氢气由镁的量决定。用粒子模型解释：粒子只有相互碰撞才能反应。同样体积里的酸粒子越多 → 每秒碰撞的次数越多。',
        en: 'The starting rate doubles (in this model), the final volume stays 49 mL: the amount of magnesium decides how much hydrogen forms. Explanation with the particle model: particles only react when they collide. More acid particles in the same volume → more collisions per second.'
      }
    },
    {
      type: 'task',
      sim: { c: 1, locked: ['c', 'form'] },
      text: {
        de: 'Wieder 1 mol/L, aber das Wasserbad wird auf 40 °C geheizt. Starte den Versuch.',
        zh: '还是 1 mol/L，但把水浴加热到 40 °C。开始实验。',
        en: 'Back to 1 mol/L, but the water bath is heated to 40 °C. Start the run.'
      },
      goal: s => s.seen.includes('run|1|40|ribbon'),
      done: {
        de: 'Viel schneller: 20 K wärmer, etwa viermal so schnell. Faustregel ([[rgt_regel]]): 10 K mehr → etwa doppelt bis dreimal so schnell. Die Teilchen bewegen sich schneller, stoßen öfter zusammen – und vor allem haben mehr Zusammenstöße genug Energie, um die [[aktivierungsenergie]] zu überwinden.',
        zh: '快多了：温度升高 20 K，速率大约是原来的四倍。经验规则（[[rgt_regel]]）：温度每升高 10 K → 反应速率大约变为原来的 2 到 3 倍。粒子运动得更快，碰撞更频繁——更重要的是，有更多碰撞的能量足以越过[[aktivierungsenergie]]。',
        en: 'Much faster: 20 K warmer, about four times as fast. Rule of thumb ([[rgt_regel]]): 10 K more → about two to three times as fast. The particles move faster, collide more often – and above all more collisions have enough energy to overcome the [[aktivierungsenergie]].'
      }
    },
    {
      type: 'task',
      sim: { c: 1, temp: 20, locked: ['c', 'temp'] },
      text: {
        de: 'Zurück auf 20 °C – aber jetzt nimm 0,05 g Magnesiumpulver statt des Bandes.',
        zh: '回到 20 °C——但这次用 0.05 g 镁粉代替镁条。',
        en: 'Back to 20 °C – but now take 0.05 g of magnesium powder instead of the ribbon.'
      },
      goal: s => s.seen.includes('run|1|20|powder'),
      done: {
        de: 'Am schnellsten von allen! Dieselbe Masse, aber fein verteilt hat das Pulver eine viel größere Oberfläche. Die Säure kann an viel mehr Stellen gleichzeitig angreifen. Darum brennt ein Holzspan schneller als ein Holzklotz, und Mehlstaub kann sogar explodieren.',
        zh: '是所有实验里最快的！质量一样，但镁粉很细，表面积大得多。酸可以同时在更多地方发生反应。所以木屑比木块烧得快，面粉粉尘甚至会爆炸。',
        en: 'The fastest of all! The same mass, but finely divided, the powder has a much larger surface. The acid can attack at many more places at once. That is why a wood shaving burns faster than a log, and flour dust can even explode.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum wird die Kurve im Volumen-Zeit-Diagramm mit der Zeit flacher?', zh: '为什么体积–时间图中的曲线越来越平？', en: 'Why does the curve in the volume–time diagram get flatter over time?' },
          options: [{ de: 'Die Gasspritze klemmt.', zh: '注射器卡住了。', en: 'The gas syringe sticks.' }, { de: 'Das Magnesium wird verbraucht; es kann immer weniger reagieren.', zh: '镁被消耗了，能反应的越来越少。', en: 'The magnesium is used up; less and less of it can react.' }, { de: 'Der Wasserstoff reagiert zurück.', zh: '氢气又反应回去了。', en: 'The hydrogen reacts back.' }],
          answer: 1,
          explain: { de: 'Die Geschwindigkeit hängt davon ab, wie viel Magnesium noch da ist. Ist es aufgebraucht, entsteht kein Wasserstoff mehr – die Kurve wird waagerecht.', zh: '速率取决于还剩多少镁。镁用完了就不再生成氢气——曲线变成水平。', en: 'The rate depends on how much magnesium is left. Once it is used up, no more hydrogen forms – the curve becomes horizontal.' }
        },
        {
          q: { de: 'Lebensmittel halten im Kühlschrank länger. Warum?', zh: '食物放在冰箱里能保存更久。为什么？', en: 'Food keeps longer in the fridge. Why?' },
          options: [{ de: 'Bei niedriger Temperatur laufen die Reaktionen, die sie verderben lassen, langsamer ab.', zh: '温度低时，使食物变质的反应进行得更慢。', en: 'At low temperature the reactions that spoil it run more slowly.' }, { de: 'Im Kühlschrank ist kein Sauerstoff.', zh: '冰箱里没有氧气。', en: 'There is no oxygen in the fridge.' }, { de: 'Die Kälte zerstört alle Teilchen.', zh: '低温破坏了所有粒子。', en: 'The cold destroys all particles.' }],
          answer: 0,
          explain: { de: 'Weniger Temperatur, weniger energiereiche Zusammenstöße: Nach der Faustregel sinkt die Geschwindigkeit bei 10 K weniger auf etwa die Hälfte bis ein Drittel.', zh: '温度越低，能量足够的碰撞就越少：按照经验规则，温度每降低 10 K，速率大约降到原来的二分之一到三分之一。', en: 'Lower temperature, fewer energetic collisions: by the rule of thumb 10 K less brings the rate down to about a half to a third.' }
        },
        {
          q: { de: 'Zwei Versuche mit gleich viel Magnesium: einmal 1 mol/L Säure, einmal 2 mol/L (Säure jeweils im Überschuss). Was ist bei beiden gleich?', zh: '两个实验用的镁一样多：一个用 1 mol/L 的酸，一个用 2 mol/L 的酸（酸都过量）。两者有什么相同？', en: 'Two runs with the same amount of magnesium: once 1 mol/L acid, once 2 mol/L (acid in excess each time). What is the same in both?' },
          options: [{ de: 'die Anfangsgeschwindigkeit', zh: '初始速率', en: 'the starting rate' }, { de: 'die Zeit bis zum Ende', zh: '反应结束所需的时间', en: 'the time until the end' }, { de: 'das Volumen Wasserstoff am Ende', zh: '最后生成的氢气体积', en: 'the volume of hydrogen at the end' }],
          answer: 2,
          explain: { de: 'Die Konzentration ändert nur das Tempo. Wie viel Produkt entsteht, bestimmt der Stoff, der zuerst verbraucht ist – hier das Magnesium.', zh: '浓度只改变反应的快慢。生成多少产物，由最先耗尽的物质决定——这里是镁。', en: 'The concentration only changes the pace. How much product forms is decided by the substance used up first – here the magnesium.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[reaktionsgeschwindigkeit]]: wie schnell Produkte entstehen (hier: mL Wasserstoff pro Sekunde).</li><li>Teilchen reagieren nur, wenn sie mit genug Energie zusammenstoßen.</li><li>Schneller wird eine Reaktion durch höhere **Konzentration** (mehr Stöße), höhere **Temperatur** (schnellere, energiereichere Stöße; [[rgt_regel]]) und größere **Oberfläche** (Pulver statt Stück).</li><li>Ein weiterer Faktor sind [[katalysator]]en: Sie senken die Aktivierungsenergie und werden selbst nicht verbraucht.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[reaktionsgeschwindigkeit]]：生成物生成得有多快（这里：每秒多少 mL 氢气）。</li><li>粒子只有以足够的能量相互碰撞，才会发生反应。</li><li>提高**浓度**（碰撞更多）、提高**温度**（碰撞更快、能量更大；[[rgt_regel]]）、增大**表面积**（用粉末代替块状）都能使反应加快。</li><li>另一个因素是[[katalysator]]：它能降低活化能，自身不被消耗。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[reaktionsgeschwindigkeit]]: how fast products form (here: mL of hydrogen per second).</li><li>Particles only react when they collide with enough energy.</li><li>A reaction gets faster with higher **concentration** (more collisions), higher **temperature** (faster, more energetic collisions; [[rgt_regel]]) and larger **surface** (powder instead of a lump).</li><li>Another factor is [[katalysator]]s: they lower the activation energy and are not used up themselves.</li></ul>'
      }
    }
  ]
});
