/* GM-C06 · Wasser in der Wüste: Kanat, Tropfen und Salz / 沙漠里的水：坎儿井、滴灌与盐 / Water in the desert: qanat, drops and salt */
Lab.lesson({
  id: 'GM-C06',
  requires: [{ src: 'sims/kanat3d.js', module: true }],
  sim: () => Sims.kanat3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kanat', x: 0, locked: ['x'] },
      text: {
        de: 'Im Hochland von Iran regnet es kaum. Trotzdem wachsen dort seit weit über 2000 Jahren Gärten. Das Wasser liegt als **Grundwasser** am Fuß der Berge, tief unter der Erde.\n\nDie Menschen gruben dafür einen langen Tunnel, den **Kanat**. Links liegt die Oase, rechts der Berg. Die blaue Fläche ist Grundwasser. Pumpen gab es nicht.',
        zh: '伊朗高原上很少下雨，但两千多年来那里一直有果园。水以**地下水**的形式存在于山脚，深埋地下。\n\n为此，人们挖了长长的隧道，叫**坎儿井**（新疆吐鲁番也有）。左边是绿洲，右边是山。蓝色部分是地下水。那时没有水泵。',
        en: 'In the highlands of Iran it hardly rains. Still, gardens have been growing there for far more than 2000 years. The water lies as **groundwater** at the foot of the mountains, deep below the ground.\n\nFor this people dug a long tunnel, the **qanat**. On the left is the oasis, on the right the mountain. The blue area is groundwater. There were no pumps.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kanat', x: 0, hide: true, locked: ['x'] },
      text: {
        de: 'Wie muss der Tunnel vom Ausgang an der Oase zum Berg hin verlaufen, damit das Wasser **von selbst** herauskommt?',
        zh: '从绿洲的出口往山里，隧道应该怎样走，水才能**自己**流出来？',
        en: 'How must the tunnel run from its exit at the oasis towards the mountain so that the water comes out **by itself**?'
      },
      options: [
        { de: 'genauso steil ansteigend wie der Hang', zh: '和山坡一样陡地上升', en: 'rising as steeply as the slope' },
        { de: 'fast waagerecht, nur ganz leicht ansteigend', zh: '几乎水平，只有极缓的上升', en: 'almost level, rising only very slightly' },
        { de: 'steil nach unten in den Berg', zh: '陡直地向山里往下', en: 'steeply down into the mountain' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kanat', x: 0, reset: true },
      text: {
        de: 'Grabe Kilometer für Kilometer, bis **Wasser** fließt. Wie tief ist der Schacht dort?',
        zh: '一公里一公里地挖，直到有**水**流出。那里的竖井有多深？',
        en: 'Dig kilometre by kilometre until **water** flows. How deep is the shaft there?'
      },
      goal: s => s.seen.includes('x:5') || s.seen.includes('x:6'),
      done: {
        de: 'Der Hang steigt im Modell um 20 m je Kilometer, der Tunnel nur um 1 m. So kommt er immer tiefer unter die Oberfläche und erreicht nach 5 km, 95 m tief, das Grundwasser. Dann genügt das winzige Gefälle, und das Wasser läuft Tag und Nacht **ohne Pumpe**.\n\nDurch die Schächte holte man den Aushub heraus. Im dunklen Tunnel verdunstet kaum etwas.',
        zh: '模型里山坡每公里升高 20 m，隧道只升高 1 m。所以隧道离地面越来越深，5 km 后在 95 m 深处到达地下水。此后只靠这一点点坡度，水就日夜流淌，**不用水泵**。\n\n竖井用来运出挖下的土。在黑暗的隧道里，水几乎不蒸发。',
        en: 'In the model the slope rises by 20 m per kilometre, the tunnel by only 1 m. So it gets deeper and deeper below the surface and reaches the groundwater after 5 km, 95 m deep. Then the tiny gradient is enough, and the water runs day and night **without a pump**.\n\nThe soil was brought out through the shafts. In the dark tunnel hardly anything evaporates.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'salz', j: 20, d: 'ohne', hide: true, locked: ['j', 'd'] },
      text: {
        de: 'Ein Feld bekommt jedes Jahr 1000 Liter je m². In jedem Liter steckt nur **ein halbes Gramm Salz**, das schmeckt man nicht. Das Wasser verdunstet, nichts fließt ab. Wie viel Salz liegt nach **20 Jahren** auf jedem Quadratmeter?',
        zh: '一块田每年每平方米浇 1000 升水。每升只含**半克盐**，尝不出来。水全部蒸发，没有流走。**20 年**后每平方米有多少盐？',
        en: 'A field gets 1000 litres per m² every year. In every litre there is only **half a gram of salt**, you cannot taste it. The water evaporates, nothing drains away. How much salt lies on every square metre after **20 years**?'
      },
      options: [
        { de: '10 Gramm', zh: '10 克', en: '10 grams' },
        { de: 'ein halbes Gramm, wie im Wasser', zh: '半克，和水里一样', en: 'half a gram, as in the water' },
        { de: '10 Kilogramm', zh: '10 千克', en: '10 kilograms' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'salz', j: 0, d: 'ohne', reset: true },
      text: {
        de: 'Lass **20 Jahre** vergehen, erst **ohne**, dann **mit** Rohren im Boden.',
        zh: '先**不铺**排水管，再**铺上**，各过 **20 年**。',
        en: 'Let **20 years** pass, first **without**, then **with** pipes in the ground.'
      },
      goal: s => s.seen.includes('ohne:20') && s.seen.includes('mit:20'),
      done: {
        de: 'Wasser verdunstet, **Salz nicht**. Jedes Jahr kommt ein halbes Kilogramm dazu. Ab einer gewissen Menge können die Wurzeln kein Wasser mehr aufnehmen: Im Modell sinkt die Ernte auf 4 %.\n\nGibt man etwas mehr Wasser und leitet es unten durch Rohre ab, nimmt es Salz mit. Dann bleibt es bei weniger als 1 kg. Wohin mit dem salzigen Wasser? Auch das muss geplant werden.',
        zh: '水会蒸发，**盐不会**。每年增加半千克。超过一定的量，根就吸不进水了：模型里收成降到 4%。\n\n如果多浇一点水，并让它从下面的管道流走，就会带走盐，这样始终不到 1 千克。含盐的水排到哪里去？这也得事先规划。',
        en: 'Water evaporates, **salt does not**. Every year half a kilogram is added. Above a certain amount the roots can no longer take up water: in the model the harvest falls to 4%.\n\nIf you give a little more water and lead it away through pipes below, it takes salt with it. Then it stays below 1 kg. Where should the salty water go? That has to be planned too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'giess', m: 'tropf', hide: true, locked: ['m'] },
      text: {
        de: 'Ein Tropfschlauch gibt das Wasser direkt an die Wurzel. Statt 1000 Litern braucht das Feld nur noch rund 560. Ist das **Salzproblem** damit gelöst?',
        zh: '滴灌管把水直接送到根部，田里不再需要 1000 升，只要约 560 升。**盐的问题**就此解决了吗？',
        en: 'A drip hose delivers the water directly to the root. Instead of 1000 litres the field now needs only about 560. Does that solve the **salt problem**?'
      },
      options: [
        { de: 'Nein, es kommt nur langsamer.', zh: '没有，只是来得慢一些。', en: 'No, it only comes more slowly.' },
        { de: 'Ja, Tropfwasser enthält kein Salz.', zh: '解决了，滴灌的水不含盐。', en: 'Yes, drip water contains no salt.' },
        { de: 'Nein, es wird viel schlimmer.', zh: '没有，反而严重得多。', en: 'No, it gets much worse.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'giess', m: 'flut', reset: true },
      text: { de: 'Vergleiche alle **drei** Arten zu bewässern.', zh: '比较全部**三种**灌溉方式。', en: 'Compare all **three** ways of irrigating.' },
      goal: s => ['m:flut', 'm:spritz', 'm:tropf'].every(x => s.seen.includes(x)),
      done: {
        de: 'Die Pflanzen brauchen immer 500 Liter. Beim Fluten kommt nur etwa die Hälfte bei ihnen an, beim Regner drei Viertel, beim Tropfschlauch 90 % (Modellwerte).\n\nWeniger Wasser bringt auch weniger Salz: 278 statt 500 Gramm im Jahr. Aber es sammelt sich trotzdem. Ab und zu muss man das Feld kräftig **durchspülen**.',
        zh: '植物总是需要 500 升。漫灌时只有约一半到达植物，喷灌四分之三，滴灌 90%（模型值）。\n\n水少了，带来的盐也少：每年 278 克，而不是 500 克。但盐还是会积累，所以隔一段时间要用大水**冲洗**一次田地。',
        en: 'The plants always need 500 litres. With flooding only about half of it reaches them, with a sprinkler three quarters, with a drip hose 90% (model values).\n\nLess water also brings less salt: 278 instead of 500 grams a year. But it still collects. Now and then the field has to be **flushed** thoroughly.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kanat', x: 5 },
      text: {
        de: 'Ein Kanat kann nie mehr Wasser liefern, als im Berg nachkommt. Mit Motorpumpen holt man viel mehr heraus, aber der Grundwasserspiegel sinkt, und mancher alte Kanat ist dadurch trocken gefallen.\n\n**Zum Ausprobieren:** Gieße zwei Töpfe mit Kresse, einen mit Leitungswasser, einen mit Wasser und einem Teelöffel Salz je Glas. Was siehst du nach einer Woche? Lass danach eine Untertasse Salzwasser auf der Heizung verdunsten.',
        zh: '坎儿井能供的水，永远不会超过山里补给的水。用电动水泵可以抽出多得多的水，但地下水位会下降，有些古老的坎儿井因此干涸。\n\n**动手试试：** 种两盆水芹，一盆浇自来水，另一盆浇每杯加一茶匙盐的水。一周后看到什么？然后把一小碟盐水放在暖气上蒸干。',
        en: 'A qanat can never deliver more water than the mountain supplies. With motor pumps much more is taken out, but the groundwater level sinks, and some old qanats have run dry because of this.\n\n**Try it out:** water two pots of cress, one with tap water, one with water and a teaspoon of salt per glass. What do you see after a week? Then let a saucer of salt water evaporate on the radiator.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Hang steigt um 15 m je km, der Kanat um 1 m je km. Wie tief ist der Schacht nach 4 km?',
            zh: '山坡每公里升 15 m，坎儿井每公里升 1 m。4 km 处竖井多深？',
            en: 'A slope rises by 15 m per km, the qanat by 1 m per km. How deep is the shaft after 4 km?'
          },
          options: [{ de: '60 m', zh: '60 m', en: '60 m' }, { de: '56 m', zh: '56 m', en: '56 m' }, { de: '64 m', zh: '64 m', en: '64 m' }],
          answer: 1,
          explain: { de: '4 · (15 − 1) = 56.', zh: '4 × (15 − 1) = 56。', en: '4 · (15 − 1) = 56.' }
        },
        {
          q: {
            de: '800 Liter Wasser mit 1 g Salz je Liter verdunsten auf einem m². Wie viel Salz bleibt?',
            zh: '800 升水，每升含 1 克盐，在 1 平方米上蒸发。留下多少盐？',
            en: '800 litres of water with 1 g of salt per litre evaporate on one m². How much salt is left?'
          },
          options: [{ de: '800 g', zh: '800 g', en: '800 g' }, { de: '0 g', zh: '0 g', en: '0 g' }, { de: '8 g', zh: '8 g', en: '8 g' }],
          answer: 0,
          explain: { de: 'Das Salz bleibt vollständig zurück.', zh: '盐全部留下。', en: 'All the salt stays behind.' }
        },
        {
          q: {
            de: 'Warum versalzen Felder in Deutschland selten, obwohl auch hier manchmal bewässert wird?',
            zh: '德国有时也灌溉，田地却很少盐碱化，为什么？',
            en: 'Why do fields in Germany rarely become salty although they are sometimes irrigated here too?'
          },
          options: [
            { de: 'Hier scheint keine Sonne.', zh: '这里没有太阳。', en: 'The sun does not shine here.' },
            { de: 'Unser Wasser enthält überhaupt kein Salz.', zh: '这里的水完全不含盐。', en: 'Our water contains no salt at all.' },
            { de: 'Der Regen im Winter spült das Salz nach unten weg.', zh: '冬天的雨水把盐冲到下面去。', en: 'The rain in winter washes the salt away downwards.' }
          ],
          answer: 2,
          explain: { de: 'Es regnet übers Jahr mehr, als verdunstet.', zh: '全年的降水多于蒸发。', en: 'Over the year it rains more than evaporates.' }
        },
        {
          q: {
            de: 'Was ist der größte Vorteil des Kanats gegenüber einem offenen Kanal durch die Wüste?',
            zh: '与穿过沙漠的明渠相比，坎儿井最大的优点是什么？',
            en: 'What is the greatest advantage of the qanat over an open canal through the desert?'
          },
          options: [
            { de: 'Das Wasser wird darin salziger.', zh: '水在里面会变咸。', en: 'The water gets saltier in it.' },
            { de: 'Unter der Erde verdunstet kaum etwas.', zh: '在地下几乎不蒸发。', en: 'Hardly anything evaporates below the ground.' },
            { de: 'Er ist schneller gebaut.', zh: '建得更快。', en: 'It is built faster.' }
          ],
          answer: 1,
          explain: {
            de: 'Dunkel, kühl und ohne Wind: So bleibt fast alles Wasser erhalten.',
            zh: '黑暗、凉爽、没有风：水几乎都保住了。',
            en: 'Dark, cool and without wind: almost all the water is preserved.'
          }
        }
      ]
    }
  ]
});
