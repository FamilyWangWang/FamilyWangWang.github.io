/* D-B02 · Der Weg des Wassers / 水的旅程 / The path of water */
Lab.lesson({
  id: 'D-B02',
  requires: [{ src: 'sims/wasser3d.js', module: true }],
  sim: () => Sims.wasser3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kreis', ort: 'meer', reset: true, locked: ['ort'] },
      text: {
        de: 'Das Wasser in deinem Glas ist uralt. Es war schon Regen, Meer und Eis, denn auf der Erde wandert immer dasselbe Wasser im Kreis. Das ist der [[wasserkreislauf]].\n\nDie Sonne treibt ihn an: Meerwasser verdunstet, steigt auf, wird zu Wolken und fällt als [[niederschlag_wetter]] wieder herunter.',
        zh: '你杯子里的水非常古老。它曾经是雨、是海、是冰，因为地球上的水总是在循环。这就是[[wasserkreislauf]]。\n\n太阳推动着它：海水蒸发、上升、变成云，再以[[niederschlag_wetter]]的形式落下来。',
        en: 'The water in your glass is ancient. It has already been rain, sea and ice, because on Earth the same water always goes round in a circle. This is the [[wasserkreislauf]].\n\nThe sun drives it: sea water evaporates, rises, turns into clouds and falls down again as [[niederschlag_wetter]].'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kreis', ort: 'meer', reset: true, locked: [] },
      text: {
        de: 'Besuche alle vier Stationen. Wie lange bleibt ein Wasserteilchen im Mittel an jeder?',
        zh: '走遍四个站点。水粒子在每个地方平均停留多久？',
        en: 'Visit all four stations. How long does a water particle stay at each on average?'
      },
      goal: s => ['meer', 'luft', 'fluss', 'grund'].every(x => s.seen.includes('k:' + x)),
      done: {
        de: 'In der Luft bleibt Wasser nur Tage, im [[grundwasser]] manchmal Jahrtausende. Was dort hineingelangt, bleibt also sehr lange darin, auch Schmutz.',
        zh: '水在空气中只停留几天，在[[grundwasser]]里有时长达几千年。所以进入地下水的东西会留很久，污染物也一样。',
        en: 'Water stays in the air only for days, in the [[grundwasser]] sometimes for millennia. So whatever gets in there stays for a very long time, dirt too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'boden', boden: 'asphalt', regen: 20, hide: true, locked: ['boden', 'regen'] },
      text: {
        de: '1 mm Regen bedeutet: Auf jeden Quadratmeter fällt 1 Liter Wasser. Auf einen Parkplatz von 100 m² fallen 20 mm Regen. Wie viel Wasser ist das?',
        zh: '1 mm 降雨的意思是：每平方米落下 1 升水。100 m² 的停车场下了 20 mm 的雨，一共有多少水？',
        en: '1 mm of rain means that 1 litre of water falls on every square metre. 20 mm of rain fall on a car park of 100 m². How much water is that?'
      },
      options: [{ de: '20 Liter', zh: '20 升', en: '20 litres' }, { de: '200 Liter', zh: '200 升', en: '200 litres' }, { de: '2000 Liter', zh: '2000 升', en: '2000 litres' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'boden', boden: 'wiese', regen: 20, reset: true, locked: ['regen'] },
      text: {
        de: 'Lass 20 mm Regen auf Wald, Wiese und Asphalt fallen. Wohin geht das Wasser?',
        zh: '让 20 mm 的雨分别落在森林、草地和沥青路面上。水去了哪里？',
        en: 'Let 20 mm of rain fall on forest, meadow and asphalt. Where does the water go?'
      },
      goal: s => ['wald', 'wiese', 'asphalt'].every(x => s.seen.includes('b:' + x + ':20')),
      done: {
        de: 'Von Asphalt fließen im Modell 18 von 20 Litern sofort ab, von der Wiese nur 4, vom Wald 2. Unter Asphalt kommt kein Tropfen ins Grundwasser. Je mehr Boden versiegelt ist, desto schneller steigen Bäche nach einem Gewitter.',
        zh: '在模型中，沥青路面上 20 升里有 18 升马上流走，草地只有 4 升，森林 2 升。沥青下面，没有一滴水进入地下水。硬化的地面越多，雷雨后溪水就涨得越快。',
        en: 'In the model 18 of 20 litres run off asphalt at once, off the meadow only 4, off the forest 2. Not a drop reaches the groundwater below asphalt. The more ground is sealed, the faster streams rise after a thunderstorm.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'brunnen', pump: 0, reset: true, locked: ['pump'] },
      text: {
        de: 'Versickertes Wasser sinkt, bis es auf eine dichte Schicht trifft, zum Beispiel Ton. Darüber füllt es alle Lücken zwischen den Sandkörnern. Die Oberkante heißt [[grundwasserspiegel]].\n\nEin Brunnen ist ein Rohr, das bis unter diesen Spiegel reicht. Rechts steht ein Wasserwerk mit tiefem Brunnen, 50 m weiter hat der Nachbar einen flachen.',
        zh: '渗入地下的水一直往下走，直到遇上不透水的层，比如黏土。在它上面，水填满沙粒之间的所有空隙。水的上表面叫[[grundwasserspiegel]]。\n\n井就是一根伸到水位以下的管子。右边是水厂，有一口深井；50 m 外，邻居有一口浅井。',
        en: 'Water that has soaked in sinks until it meets a tight layer, for example clay. Above it, it fills all the gaps between the grains of sand. The upper edge is called the [[grundwasserspiegel]].\n\nA well is a pipe that reaches below this level. On the right there is a waterworks with a deep well; 50 m away the neighbour has a shallow one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'brunnen', pump: 0, hide: true, locked: ['pump'] },
      text: {
        de: 'Das Wasserwerk pumpt jetzt viele Tage lang kräftig. Was geschieht im Brunnen des Nachbarn?',
        zh: '水厂连续许多天大量抽水。邻居的井里会怎样？',
        en: 'The waterworks now pumps hard for many days. What happens in the neighbour’s well?'
      },
      options: [
        { de: 'Nichts, jeder Brunnen hat sein eigenes Wasser.', zh: '没有变化，每口井有自己的水。', en: 'Nothing, every well has its own water.' },
        { de: 'Auch dort sinkt der Wasserstand.', zh: '那里的水位也会下降。', en: 'The water level sinks there too.' },
        { de: 'Dort steigt der Wasserstand.', zh: '那里的水位会上升。', en: 'The water level rises there.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'brunnen', pump: 0, reset: true, locked: [] },
      text: {
        de: 'Erhöhe die Pumpmenge Schritt für Schritt. Bei welcher Menge fällt der Brunnen des Nachbarn zum ersten Mal trocken?',
        zh: '一步一步增加抽水量。抽到多少时，邻居的井第一次干涸？',
        en: 'Raise the pumping rate step by step. At which rate does the neighbour’s well run dry for the first time?'
      },
      goal: s => s.pump === 300 && s.seen.includes('q:250'),
      done: {
        de: 'Bei 300 m³ pro Tag sinkt der Spiegel beim Nachbarn um 1,71 m, sein Brunnen reicht aber nur 1,5 m hinein. Beide zapfen dasselbe Grundwasser an. Rund um einen Brunnen bildet der Spiegel einen Trichter.',
        zh: '每天抽 300 m³ 时，邻居处水位下降 1.71 m，而他的井只伸入水中 1.5 m。两口井用的是同一片地下水。抽水井周围的水位会形成一个漏斗。',
        en: 'At 300 m³ per day the water table at the neighbour’s drops by 1.71 m, but his well reaches only 1.5 m into it. Both tap the same groundwater. Around a well the water table forms a funnel.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo befindet sich Grundwasser meistens?', zh: '地下水通常在哪里？', en: 'Where is groundwater mostly found?' },
          options: [
            { de: 'in Lücken zwischen Sand, Kies oder in Felsspalten', zh: '在沙、砾石的空隙或岩石裂缝里', en: 'in gaps between sand and gravel or in cracks in rock' },
            { de: 'in großen unterirdischen Seen', zh: '在巨大的地下湖里', en: 'in large underground lakes' },
            { de: 'in Rohren der Stadtwerke', zh: '在城市的水管里', en: 'in the pipes of the waterworks' }
          ],
          answer: 0,
          explain: {
            de: 'Unterirdische Seen gibt es nur selten, etwa in Höhlen aus Kalkstein.',
            zh: '地下湖很少见，只在石灰岩洞穴等处才有。',
            en: 'Underground lakes are rare, for example in limestone caves.'
          }
        },
        {
          q: {
            de: 'Eine Stadt ersetzt einen Asphaltplatz durch eine Wiese. Was ändert sich beim nächsten Regen?',
            zh: '一座城市把沥青广场改成草地。下次下雨会有什么变化？',
            en: 'A town replaces an asphalt square with a meadow. What changes with the next rain?'
          },
          options: [
            { de: 'Mehr Wasser fließt in die Kanalisation.', zh: '流进下水道的水更多。', en: 'More water flows into the sewers.' },
            { de: 'Es regnet dort weniger.', zh: '那里雨下得更少。', en: 'It rains less there.' },
            { de: 'Mehr Wasser versickert.', zh: '渗入地下的水更多。', en: 'More water soaks in.' }
          ],
          answer: 2,
          explain: { de: 'Der Boden der Wiese nimmt Wasser auf, Asphalt nicht.', zh: '草地的土壤能吸水，沥青不能。', en: 'The soil of the meadow takes up water, asphalt does not.' }
        },
        {
          q: { de: 'Meerwasser ist salzig. Warum ist Regen trotzdem süß?', zh: '海水是咸的，雨水为什么是淡的？', en: 'Sea water is salty. Why is rain fresh all the same?' },
          options: [
            { de: 'Die Sonne zerstört das Salz.', zh: '太阳把盐分解了。', en: 'The sun destroys the salt.' },
            { de: 'Beim Verdunsten bleibt das Salz zurück.', zh: '蒸发时盐留了下来。', en: 'The salt stays behind when water evaporates.' },
            { de: 'Regen kommt nur aus Seen.', zh: '雨水只来自湖泊。', en: 'Rain comes only from lakes.' }
          ],
          answer: 1,
          explain: { de: 'Nur die Wasserteilchen gehen in die Luft über.', zh: '只有水分子进入空气。', en: 'Only the water particles pass into the air.' }
        }
      ]
    }
  ]
});
