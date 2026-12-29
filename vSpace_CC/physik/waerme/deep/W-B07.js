/* W-B07 · Wissen: Hält eine Socke warm oder kalt? */
Lab.deep({
  id: 'W-B07',
  lead: {
    de: 'Eine Socke macht keine Wärme. Sie stellt sich ihr nur in den Weg, und zwar in beide Richtungen.',
    zh: '袜子不产生热量，只是挡在热量的路上，而且两个方向都挡。',
    en: 'A sock makes no heat. It only gets in its way, and in both directions.'
  },
  seen: {
    de: 'Wassertemperatur nach 60 Minuten in einem Raum von 25 °C:\n\n<table><tr><th>Anfang</th><th>ohne Socke</th><th>trockene Socke</th><th>nasse Socke</th></tr><tr><td>5 °C</td><td>17,6 °C</td><td>12,9 °C</td><td>14,8 °C</td></tr><tr><td>25 °C</td><td>25,0 °C</td><td>25,0 °C</td><td>20,8 °C</td></tr><tr><td>65 °C</td><td>39,7 °C</td><td>49,3 °C</td><td>32,9 °C</td></tr></table>',
    zh: '在 25 °C 的房间里放 60 分钟后的水温：\n\n<table><tr><th>初温</th><th>不套袜子</th><th>干袜子</th><th>湿袜子</th></tr><tr><td>5 °C</td><td>17.6 °C</td><td>12.9 °C</td><td>14.8 °C</td></tr><tr><td>25 °C</td><td>25.0 °C</td><td>25.0 °C</td><td>20.8 °C</td></tr><tr><td>65 °C</td><td>39.7 °C</td><td>49.3 °C</td><td>32.9 °C</td></tr></table>',
    en: 'Water temperature after 60 minutes in a room of 25 °C:\n\n<table><tr><th>start</th><th>no sock</th><th>dry sock</th><th>wet sock</th></tr><tr><td>5 °C</td><td>17.6 °C</td><td>12.9 °C</td><td>14.8 °C</td></tr><tr><td>25 °C</td><td>25.0 °C</td><td>25.0 °C</td><td>20.8 °C</td></tr><tr><td>65 °C</td><td>39.7 °C</td><td>49.3 °C</td><td>32.9 °C</td></tr></table>'
  },
  why: {
    de: '**Wohin fließt die Wärme?** Immer vom wärmeren zum kälteren Körper. Steht kaltes Wasser im warmen Zimmer, fließt sie von außen nach innen. Bei heißem Tee fließt sie von innen nach außen. Von selbst kehrt sich diese Richtung nie um.\n\n**Was tut die Wolle?** Zwischen ihren Fasern steckt viel ruhende **Luft**, und Luft leitet Wärme sehr schlecht. Die Wärme kommt nur langsam hindurch. Der Wolle ist es dabei gleich, von welcher Seite sie kommt. Darum bleibt Kaltes länger kalt und Heißes länger heiß.\n\n**Warum fühlt sich eine Socke trotzdem warm an?** Dein Fuß erzeugt ständig Wärme, denn der Körper verbrennt Nahrung. Ohne Socke geht sie schnell verloren. Mit Socke staut sie sich, und die Haut wird wärmer. Die Quelle bist du, nicht die Wolle. Eine Flasche hat keine Quelle, deshalb bleibt sie bei 25 °C einfach bei 25 °C.\n\n**Warum wird die Kurve immer flacher?** Je größer der Temperaturunterschied, desto stärker der Wärmestrom. Am Anfang liegen 20 °C zwischen Wasser und Raum. Nach einer Stunde ohne Socke sind es noch gut 7 °C. Die Wärme fließt jetzt langsamer, und das Wasser nähert sich der Raumtemperatur, ohne sie je zu überschreiten.\n\n**Wieso kühlt die nasse Socke?** Aus dem nassen Stoff entweichen die schnellsten Wasserteilchen in die Luft, das Wasser **verdunstet**. Zurück bleiben die langsameren, also kältere. Die Wärme dafür kommt zum großen Teil aus der Flasche. Darum sinkt ihre Temperatur sogar unter die des Zimmers. In trockener, bewegter Luft klappt das gut. Ist die Luft schon voller Wasserdampf, verdunstet kaum etwas, und die Kühlung bleibt aus.\n\n**Warum hält Nass schlechter warm als Trocken?** In der nassen Socke füllt Wasser die Lücken zwischen den Fasern. Wasser leitet Wärme rund 25-mal so gut wie Luft. Darum friert man in nasser Kleidung so schnell, und dazu kommt noch die Verdunstung.\n\n**Wie macht man den Versuch fair?** Zwei gleiche Flaschen, gleich viel Wasser, gleiche Anfangstemperatur, derselbe Platz im Raum. Nur die Socke unterscheidet sie. Vor dem Ablesen schwenkt man die Flasche kurz, weil sich warmes Wasser oben sammelt. Und man schreibt die Zeiten auf, nicht nur den Endwert.',
    zh: '**热量往哪里流？** 总是从较热的物体流向较冷的物体。冷水放在温暖的房间里，热量从外向里流；热茶则从里向外流。这个方向绝不会自己反过来。\n\n**羊毛起什么作用？** 纤维之间有许多静止的**空气**，而空气导热很差，热量只能慢慢穿过。至于热量从哪一边来，羊毛并不在乎。所以冷的更久保持冷，热的更久保持热。\n\n**为什么袜子穿上却觉得暖和？** 脚一直在产生热量，因为身体在“燃烧”食物。不穿袜子，热量很快散失；穿上袜子，热量留住了，皮肤就变暖。热源是你，不是羊毛。瓶子没有热源，所以 25 °C 还是 25 °C。\n\n**曲线为什么越来越平？** 温差越大，热流越强。开始时水和房间相差 20 °C。不套袜子一小时后，只差 7 °C 多一点。热量流得慢了，水温渐渐接近室温，但绝不会超过它。\n\n**湿袜子为什么能降温？** 最快的水分子从湿布跑到空气里，水**蒸发**了。留下的是较慢的，也就是较冷的分子。所需的热量大部分来自瓶子，所以瓶子的温度甚至降到室温以下。空气干燥又流动时，效果很好。如果空气中已经充满水蒸气，就几乎不蒸发，也就不降温了。\n\n**为什么湿的比干的保温差？** 湿袜子的纤维间隙里充满了水。水的导热能力大约是空气的 25 倍。所以穿湿衣服很快就觉得冷，何况还有蒸发。\n\n**怎样让实验公平？** 两只相同的瓶子、同样多的水、同样的初温、房间里同一个地方，只有袜子不同。读数前轻轻摇一摇瓶子，因为热水会聚在上面。还要记下时间，而不只是最后的数值。',
    en: '**Where does the heat flow?** Always from the warmer to the colder body. If cold water stands in a warm room, it flows from outside to inside. With hot tea it flows from inside to outside. On its own this direction never reverses.\n\n**What does the wool do?** Between its fibres there is a lot of still **air**, and air conducts heat very poorly. The heat gets through only slowly. The wool does not care from which side it comes. That is why cold things stay cold longer and hot things stay hot longer.\n\n**Why does a sock feel warm all the same?** Your foot produces heat all the time, because the body burns food. Without a sock it is lost quickly. With a sock it builds up, and the skin gets warmer. The source is you, not the wool. A bottle has no source, so at 25 °C it simply stays at 25 °C.\n\n**Why does the curve get flatter and flatter?** The greater the difference in temperature, the stronger the flow of heat. At the start there are 20 °C between water and room. After an hour without a sock there are still a little over 7 °C. The heat now flows more slowly, and the water approaches room temperature without ever passing it.\n\n**Why does the wet sock cool?** The fastest water particles escape from the wet cloth into the air, the water **evaporates**. The slower ones stay behind, that is colder ones. Most of the heat for this comes from the bottle. That is why its temperature even falls below that of the room. In dry, moving air this works well. If the air is already full of water vapour, hardly anything evaporates, and there is no cooling.\n\n**Why does wet insulate worse than dry?** In the wet sock water fills the gaps between the fibres. Water conducts heat about 25 times as well as air. That is why one gets cold so quickly in wet clothes, and evaporation comes on top.\n\n**How does one make the experiment fair?** Two equal bottles, equally much water, the same starting temperature, the same place in the room. Only the sock differs. Before reading one swirls the bottle briefly, because warm water gathers at the top. And one writes down the times, not only the final value.'
  },
  mistakes: [
    {
      claim: { de: '„Wolle ist warm.“', zh: '“羊毛是热的。”', en: '"Wool is warm."' },
      fix: {
        de: 'Wolle im Zimmer hat Zimmertemperatur. Sie fühlt sich warm an, weil sie der Hand kaum Wärme wegnimmt.',
        zh: '房间里的羊毛就是室温。摸着觉得暖，是因为它几乎不从手上带走热量。',
        en: 'Wool in the room has room temperature. It feels warm because it takes hardly any heat from the hand.'
      }
    },
    {
      claim: { de: '„Eis im Schal schmilzt schneller.“', zh: '“冰裹在围巾里化得更快。”', en: '"Ice in a scarf melts faster."' },
      fix: {
        de: 'Es schmilzt langsamer. Der Schal hält die Wärme der Luft ab.',
        zh: '化得更慢。围巾挡住了空气的热量。',
        en: 'It melts more slowly. The scarf keeps out the heat of the air.'
      }
    },
    {
      claim: { de: '„Die Kälte dringt durch die Jacke.“', zh: '“寒气穿透了外套。”', en: '"The cold gets in through the jacket."' },
      fix: {
        de: 'Kälte ist kein Stoff. Es ist die Wärme, die durch die Jacke hinausfließt.',
        zh: '“冷”不是一种物质。是热量穿过外套流了出去。',
        en: 'Cold is not a substance. It is heat that flows out through the jacket.'
      }
    }
  ],
  life: {
    de: '**Kühltasche.** Sie hält im Sommer Eis kalt und im Winter Pizza warm.\n\n**Tonkrüge.** In heißen Ländern steht Trinkwasser in porösen Krügen. Ein wenig sickert durch, verdunstet und kühlt den Rest.\n\n**Schwitzen.** Schweiß kühlt nur, wenn er verdunstet. Wischt man ihn ab, geht die Kühlung verloren.\n\n**Winterfell.** Vögel plustern sich auf. So schließen sie mehr Luft ein.',
    zh: '**保温袋。** 夏天让冰保持冰冷，冬天让比萨保持温热。\n\n**陶罐。** 在炎热的国家，人们用多孔的陶罐盛饮水。渗出的一点水蒸发，使剩下的水变凉。\n\n**出汗。** 汗只有蒸发才能降温。擦掉它，降温作用就没了。\n\n**冬天的羽毛。** 鸟儿把羽毛蓬起来，这样能裹住更多空气。',
    en: '**Cool bag.** It keeps ice cold in summer and pizza warm in winter.\n\n**Clay jugs.** In hot countries drinking water stands in porous jugs. A little seeps through, evaporates and cools the rest.\n\n**Sweating.** Sweat only cools if it evaporates. If one wipes it off, the cooling is lost.\n\n**Winter plumage.** Birds fluff themselves up. In this way they enclose more air.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei gleiche Eiswürfel liegen im Zimmer, einer offen auf einem Holzbrett, einer daneben in Wolle eingewickelt. Welcher ist zuerst geschmolzen?',
        zh: '房间里有两块相同的冰，一块露天放在木板上，一块在旁边用羊毛裹着。哪块先化完？',
        en: 'Two equal ice cubes lie in the room, one uncovered on a wooden board, one next to it wrapped in wool. Which has melted first?'
      },
      options: [
        { de: 'der in der Wolle', zh: '羊毛里的', en: 'the one in the wool' },
        { de: 'beide gleichzeitig', zh: '同时', en: 'both at the same time' },
        { de: 'der offene', zh: '露天的', en: 'the uncovered one' }
      ],
      answer: 2,
      explain: { de: 'Die Wolle hält die Wärme des Zimmers ab.', zh: '羊毛挡住了房间的热量。', en: 'The wool keeps out the heat of the room.' }
    },
    {
      q: {
        de: 'Ein Thermometer mit 22 °C steckt eine Stunde in einem trockenen Handschuh in einem Raum mit 22 °C. Was zeigt es?',
        zh: '22 °C 的房间里，把示数 22 °C 的温度计放进干手套一小时。它显示多少？',
        en: 'A thermometer at 22 °C sits in a dry glove for an hour in a room at 22 °C. What does it show?'
      },
      options: [{ de: '22 °C', zh: '22 °C', en: '22 °C' }, { de: '30 °C', zh: '30 °C', en: '30 °C' }, { de: '37 °C', zh: '37 °C', en: '37 °C' }],
      answer: 0,
      explain: { de: 'Ohne Wärmequelle kein Anstieg.', zh: '没有热源就不会升温。', en: 'No source of heat, no rise.' }
    },
    {
      q: { de: 'Wann kühlt eine nasse Socke am besten?', zh: '湿袜子在什么情况下降温最好？', en: 'When does a wet sock cool best?' },
      options: [
        { de: 'in der feuchten Sauna', zh: '在潮湿的蒸汽房里', en: 'in the damp steam room' },
        { de: 'bei trockenem Wind', zh: '干燥有风时', en: 'in a dry wind' },
        { de: 'in einer geschlossenen Plastiktüte', zh: '在密封的塑料袋里', en: 'in a closed plastic bag' }
      ],
      answer: 1,
      explain: { de: 'Trockene, bewegte Luft nimmt den Wasserdampf schnell fort.', zh: '干燥流动的空气很快带走水蒸气。', en: 'Dry, moving air quickly carries the water vapour away.' }
    }
  ],
  ledger: [
    { v: 17.6, calc: () => 25 - 20 * Math.exp(-1), note: '°C' },
    { v: 12.9, calc: () => 25 - 20 * Math.exp(-0.5), note: '°C' },
    { v: 14.8, calc: () => 19 - 14 * Math.exp(-1.2), note: '°C' },
    { v: 20.8, calc: () => 19 + 6 * Math.exp(-1.2), note: '°C' },
    { v: 39.7, calc: () => 25 + 40 * Math.exp(-1), note: '°C' },
    { v: 49.3, calc: () => 25 + 40 * Math.exp(-0.5), note: '°C' },
    { v: 32.9, calc: () => 19 + 46 * Math.exp(-1.2), note: '°C' }
  ]
});
