/* J-C11 · Wissen: Bläschen zählen an der Wasserpest */
Lab.deep({
  id: 'J-C11',
  lead: {
    de: 'Mit einem Zweig aus dem Aquarium, einer Lampe und einer Uhr misst man, wie schnell eine Pflanze arbeitet. Und man entdeckt, was sie gerade am dringendsten braucht.',
    zh: '一枝水族箱里的水草、一盏灯和一只表，就能测出植物工作得多快，还能发现它眼下最缺什么。',
    en: 'With a sprig from the aquarium, a lamp and a clock one measures how fast a plant works. And one discovers what it needs most urgently at the moment.'
  },
  seen: {
    de: 'Bläschen pro Minute (Modellwerte):\n\n<table><tr><th>Abstand der Lampe</th><th>40 cm</th><th>28 cm</th><th>20 cm</th><th>14 cm</th><th>10 cm</th></tr><tr><td>Licht, Vergleich zu 10 cm</td><td>6 %</td><td>13 %</td><td>25 %</td><td>51 %</td><td>100 %</td></tr><tr><td>abgekochtes Wasser</td><td>1</td><td>1</td><td>2</td><td>3</td><td>3</td></tr><tr><td>Leitungswasser</td><td>5</td><td>9</td><td>14</td><td>19</td><td>23</td></tr><tr><td>Wasser mit Natron</td><td>10</td><td>18</td><td>27</td><td>38</td><td>46</td></tr></table>\n\nOhne Lampe: 0 Bläschen.',
    zh: '每分钟的气泡数（模型数值）：\n\n<table><tr><th>灯的距离</th><th>40 cm</th><th>28 cm</th><th>20 cm</th><th>14 cm</th><th>10 cm</th></tr><tr><td>光强，以 10 cm 处为准</td><td>6 %</td><td>13 %</td><td>25 %</td><td>51 %</td><td>100 %</td></tr><tr><td>煮沸过的水</td><td>1</td><td>1</td><td>2</td><td>3</td><td>3</td></tr><tr><td>自来水</td><td>5</td><td>9</td><td>14</td><td>19</td><td>23</td></tr><tr><td>加小苏打的水</td><td>10</td><td>18</td><td>27</td><td>38</td><td>46</td></tr></table>\n\n关灯：0 个气泡。',
    en: 'Bubbles per minute (model values):\n\n<table><tr><th>distance of the lamp</th><th>40 cm</th><th>28 cm</th><th>20 cm</th><th>14 cm</th><th>10 cm</th></tr><tr><td>light compared with 10 cm</td><td>6 %</td><td>13 %</td><td>25 %</td><td>51 %</td><td>100 %</td></tr><tr><td>boiled water</td><td>1</td><td>1</td><td>2</td><td>3</td><td>3</td></tr><tr><td>tap water</td><td>5</td><td>9</td><td>14</td><td>19</td><td>23</td></tr><tr><td>water with baking soda</td><td>10</td><td>18</td><td>27</td><td>38</td><td>46</td></tr></table>\n\nWithout the lamp: 0 bubbles.'
  },
  why: {
    de: '**Woher kommen die Bläschen?** Im Licht spaltet die Pflanze in ihren [[chloroplasten|Chloroplasten]] Wasser. Der Wasserstoff wird mit Kohlendioxid zu Zucker verbaut, der Sauerstoff bleibt übrig. Er löst sich zunächst im Zellsaft und sammelt sich dann in den Lufträumen, die durch den Stängel der Wasserpest laufen. Am schräg geschnittenen Ende perlt er heraus.\n\n**Warum steht der Zweig kopfüber?** Die Gasräume laufen bis zur Schnittstelle. Zeigt sie nach oben, steigen die Bläschen von selbst einzeln auf und lassen sich zählen. Manchmal kommen anfangs keine, weil die Öffnung gequetscht ist. Dann schneidet man ein kurzes Stück mit einer scharfen Klinge nach.\n\n**Weshalb ist der Abstand ein schlechtes Maß?** Das Licht einer kleinen Lampe verteilt sich auf immer größere Kugelflächen. Bei doppeltem Abstand ist diese Fläche viermal so groß, jeder Quadratzentimeter bekommt nur ein Viertel. Von 40 auf 20 cm wird das Licht also viermal so stark, nicht doppelt so stark. Erst wenn man die Bläschen gegen die **Lichtstärke** aufträgt, sieht man den wahren Zusammenhang.\n\n**Warum biegt die Kurve ab?** Bei schwachem Licht fehlt vor allem Energie. Jedes zusätzliche Licht bringt mehr Sauerstoff, die Kurve steigt fast gerade. Bei starkem Licht kommen die [[enzym|Enzyme]], die Kohlendioxid einbauen, nicht mehr hinterher, oder es ist zu wenig Kohlendioxid da. Mehr Licht läuft dann ins Leere. Man sagt, die Pflanze ist **lichtgesättigt**.\n\n**Was ist ein begrenzender Faktor?** Stell dir einen Fahrradladen vor, der Räder aus einem Rahmen und zwei Laufrädern baut. Liegen 10 Rahmen und 6 Laufräder bereit, werden es 3 Fahrräder, egal wie viele Rahmen man noch bestellt. Genauso richtet sich die Pflanze nach dem, was am knappsten ist. In abgekochtem Wasser ist das Kohlendioxid knapp, deshalb hilft auch viermal so viel Licht kaum. Mit Natron steigt die ganze Kurve höher.\n\n**Warum treibt Abkochen das Kohlendioxid aus?** Gase lösen sich in heißem Wasser schlechter als in kaltem. Beim Kochen entweichen sie fast ganz. Danach muss das Wasser zugedeckt abkühlen, sonst nimmt es aus der Luft wieder Gas auf und die Pflanze würde im heißen Wasser sterben. Natron, also Natriumhydrogencarbonat, bringt Hydrogencarbonat-Ionen ins Wasser. Aus ihnen gewinnt die Wasserpest Kohlendioxid.\n\n**Sind alle Bläschen gleich groß?** Leider nein, und das ist die größte Schwäche der Methode. Ein großes Bläschen kann so viel Gas enthalten wie acht kleine. Genauer ist es, das Gas in einer dünnen Röhre aufzufangen und die Länge der Gassäule zu messen. Auch besteht es nicht ganz aus Sauerstoff, denn aus dem Wasser wandert etwas Stickstoff hinein.\n\n**Was muss gleich bleiben?** Derselbe Zweig, die gleiche Wassermenge, die gleiche Temperatur und ein dunkler Raum, damit kein Fensterlicht mitmischt. Nach jeder Änderung wartet man zwei Minuten und zählt dann dreimal je eine Minute. Zum Schluss wiederholt man die erste Messung: Kommt wieder derselbe Wert heraus, ist die Pflanze in der Zwischenzeit nicht müde geworden.\n\n**Welche Rolle spielt die Farbe des Lichts?** Chlorophyll nimmt vor allem rotes und blaues Licht auf und wirft grünes zurück. Hinter einer grünen Folie perlt es deshalb viel schwächer als hinter einer roten. Ein fairer Vergleich verlangt aber, dass hinter beiden Folien gleich viel Licht ankommt.',
    zh: '**气泡从哪里来？** 有光时，植物在[[chloroplasten|叶绿体]]里把水分解。氢和二氧化碳一起造成糖，氧剩了下来。氧先溶在细胞液里，然后聚集在贯穿伊乐藻茎部的气道中，从斜切口冒出来。\n\n**为什么要倒着放？** 气道一直通到切口。切口朝上，气泡就会一个个自己升起来，便于计数。有时开始时没有气泡，因为切口被压扁了。这时用锋利的刀片再切去一小段。\n\n**为什么用距离来表示不好？** 小灯的光分布在越来越大的球面上。距离加倍，面积变为四倍，每平方厘米只得到四分之一。所以从 40 cm 到 20 cm，光强变成四倍，而不是两倍。只有把气泡数对**光照强度**作图，才能看出真正的关系。\n\n**曲线为什么会弯？** 光弱时，缺的主要是能量。每多一点光，就多一点氧，曲线几乎是直的。光强时，固定二氧化碳的[[enzym|酶]]忙不过来，或者二氧化碳不够。再多的光也白费。这叫植物达到了**光饱和**。\n\n**什么是限制因子？** 想象一家自行车店，每辆车需要一个车架和两个车轮。有 10 个车架和 6 个车轮，就只能装 3 辆，再订多少车架也没用。植物也一样，由最缺的东西决定。在煮沸过的水里，缺的是二氧化碳，所以光强四倍也几乎没用。加了小苏打，整条曲线都升高。\n\n**为什么煮沸能赶走二氧化碳？** 气体在热水里比在冷水里难溶。沸腾时几乎全部逸出。之后要盖着放凉，否则水又会从空气中吸收气体，而植物放进热水里会死掉。小苏打就是碳酸氢钠，它给水带来碳酸氢根离子，伊乐藻能从中得到二氧化碳。\n\n**所有气泡都一样大吗？** 可惜不是，这是这种方法最大的弱点。一个大气泡里的气体可能抵得上八个小气泡。更准确的办法是用细管收集气体，测量气柱的长度。而且气体也不全是氧气，因为水里会有一些氮气跑进去。\n\n**哪些必须保持不变？** 同一枝水草、同样多的水、同样的温度，还要在暗室里，免得窗外的光掺进来。每次改变后等两分钟，再数三次，每次一分钟。最后把第一次的测量重复一遍：如果数值相同，说明植物在这期间没有“累坏”。\n\n**光的颜色有什么影响？** 叶绿素主要吸收红光和蓝光，把绿光反射回来。所以隔着绿色滤光片，气泡比隔着红色滤光片少得多。不过要公平比较，两种滤光片后面的光必须一样强。',
    en: '**Where do the bubbles come from?** In the light the plant splits water in its [[chloroplasten|chloroplasts]]. The hydrogen is built into sugar together with carbon dioxide, the oxygen is left over. It first dissolves in the cell sap and then gathers in the air spaces that run through the stem of the waterweed. It bubbles out at the slanting cut end.\n\n**Why does the sprig stand upside down?** The gas spaces run up to the cut. If it points upwards, the bubbles rise one by one on their own and can be counted. Sometimes none come at first because the opening is squashed. Then one cuts off another short piece with a sharp blade.\n\n**Why is distance a poor measure?** The light of a small lamp spreads over larger and larger spheres. At twice the distance this area is four times as large, each square centimetre gets only a quarter. So from 40 to 20 cm the light becomes four times as strong, not twice as strong. Only if one plots the bubbles against **light intensity** does one see the true relation.\n\n**Why does the curve bend?** In weak light it is mainly energy that is lacking. All extra light brings more oxygen, the curve rises almost straight. In strong light the [[enzym|enzymes]] that build in carbon dioxide cannot keep up, or there is too little carbon dioxide. More light is then wasted. One says the plant is **light-saturated**.\n\n**What is a limiting factor?** Imagine a bicycle shop that builds bikes from one frame and two wheels. If 10 frames and 6 wheels are ready, there will be 3 bicycles, however many more frames one orders. In the same way the plant follows whatever is scarcest. In boiled water carbon dioxide is scarce, so even four times the light hardly helps. With baking soda the whole curve rises higher.\n\n**Why does boiling drive out carbon dioxide?** Gases dissolve less well in hot water than in cold. On boiling they escape almost completely. Afterwards the water has to cool covered, otherwise it takes up gas from the air again, and in hot water the plant would die. Baking soda, that is sodium hydrogencarbonate, brings hydrogencarbonate ions into the water. From them the waterweed obtains carbon dioxide.\n\n**Are all bubbles the same size?** Unfortunately not, and that is the greatest weakness of the method. One large bubble can contain as much gas as eight small ones. It is more accurate to catch the gas in a thin tube and measure the length of the gas column. Nor does it consist entirely of oxygen, because some nitrogen moves into it from the water.\n\n**What has to stay the same?** The same sprig, the same amount of water, the same temperature and a dark room, so that no light from the window joins in. After each change one waits two minutes and then counts three times for one minute each. At the end one repeats the first measurement: if the same value comes out again, the plant has not got tired in the meantime.\n\n**What part does the colour of light play?** Chlorophyll takes up mainly red and blue light and throws back green. So behind a green sheet it bubbles much more weakly than behind a red one. A fair comparison, however, requires that equally much light arrives behind both sheets.'
  },
  formula: {
    intro: { de: 'Für eine kleine Lampe gilt das Abstandsgesetz:', zh: '小光源遵守平方反比定律：', en: 'For a small lamp the law of distance holds:' },
    eq: 'I₂ : I₁ = (r₁ : r₂)²',
    read: {
      de: 'Das Verhältnis der Lichtstärken ist das umgekehrte Verhältnis der Abstände, ins Quadrat genommen.',
      zh: '光强之比等于距离反比的平方。',
      en: 'The ratio of the light intensities is the inverse ratio of the distances, squared.'
    },
    symbols: [
      ['I₁, I₂', { de: 'Lichtstärke am Ort der Pflanze', zh: '植物处的光照强度', en: 'light intensity at the plant' }],
      ['r₁, r₂', { de: 'Abstand zwischen Lampe und Pflanze', zh: '灯与植物的距离', en: 'distance between lamp and plant' }]
    ],
    example: {
      de: 'Von r₁ = 10 cm auf r₂ = 28 cm: (10 : 28)² = 0,128. Es kommen noch 13 % des Lichts an.',
      zh: '从 r₁ = 10 cm 到 r₂ = 28 cm：(10 ÷ 28)² = 0.128。只剩 13 % 的光。',
      en: 'From r₁ = 10 cm to r₂ = 28 cm: (10 : 28)² = 0.128. 13 % of the light still arrives.'
    },
    deeper: {
      de: 'Die gekrümmte Kurve lässt sich oft durch P = P_max · I : (I + K) beschreiben. P_max ist das höchste Tempo, dem sich die Kurve nähert, und K die Lichtstärke, bei der gerade die Hälfte davon erreicht wird. Für unser Leitungswasser passen P_max = 30 Bläschen pro Minute und K = 30 %. Bei 25 % Licht ergibt das 30 · 25 : 55 = 13,6, gezählt wurden 14. Bei 100 % sind es 30 · 100 : 130 = 23,1, gezählt 23. Die Pflanze ist also auch direkt vor der Lampe noch nicht ganz gesättigt. Außerdem atmet sie die ganze Zeit und verbraucht dabei Sauerstoff. Die Bläschen zeigen deshalb nur den Überschuss.',
      zh: '这条弯曲的曲线常可用 P = P_max · I ÷ (I + K) 描述。P_max 是曲线趋近的最大速度，K 是达到其一半时的光强。对我们的自来水，P_max = 30 个每分钟、K = 30 % 比较合适。光强 25 % 时得 30 · 25 ÷ 55 = 13.6，实际数到 14。100 % 时为 30 · 100 ÷ 130 = 23.1，实际数到 23。所以即使紧靠着灯，植物也还没有完全饱和。此外，它一直在呼吸，会用掉氧气。所以气泡显示的只是多余的部分。',
      en: 'The bent curve can often be described by P = P_max · I : (I + K). P_max is the highest rate the curve approaches, and K the light intensity at which just half of it is reached. For our tap water P_max = 30 bubbles per minute and K = 30 % fit. At 25 % light this gives 30 · 25 : 55 = 13.6, the count was 14. At 100 % it is 30 · 100 : 130 = 23.1, the count was 23. So even right in front of the lamp the plant is not quite saturated. Besides, it respires all the time and uses up oxygen. So the bubbles show only the surplus.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Halber Abstand bedeutet doppelt so viel Licht.“', zh: '“距离减半，光就加倍。”', en: '"Half the distance means twice the light."' },
      fix: {
        de: 'Es ist viermal so viel, weil sich das Licht auf eine Fläche verteilt.',
        zh: '是四倍，因为光分布在面上。',
        en: 'It is four times as much, because the light spreads over an area.'
      }
    },
    {
      claim: { de: '„Mehr Licht hilft einer Pflanze immer.“', zh: '“光越多对植物越好。”', en: '"More light always helps a plant."' },
      fix: {
        de: 'Nur solange Licht der knappste Faktor ist. In abgekochtem Wasser brachte viermal so viel Licht nur ein Bläschen mehr.',
        zh: '只有在光是最缺的因素时才对。在煮沸过的水里，光强四倍只多了一个气泡。',
        en: 'Only as long as light is the scarcest factor. In boiled water four times the light brought only one bubble more.'
      }
    },
    {
      claim: { de: '„Im Dunkeln macht die Pflanze gar nichts.“', zh: '“在黑暗中植物什么也不做。”', en: '"In the dark the plant does nothing at all."' },
      fix: {
        de: 'Sie atmet weiter und verbraucht Sauerstoff. Nur die Photosynthese ruht.',
        zh: '它继续呼吸，消耗氧气。停下来的只是光合作用。',
        en: 'It goes on respiring and uses up oxygen. Only photosynthesis rests.'
      }
    }
  ],
  life: {
    de: '**Aquarium.** Perlt es mittags an den Pflanzen, ist das Wasser mit Sauerstoff gesättigt. Gute Zeit für die Fische. Am knappsten ist er am frühen Morgen.\n\n**Gewächshaus.** Gärtner erhöhen den Anteil an Kohlendioxid auf das Doppelte bis Dreifache der Außenluft. An trüben Wintertagen lohnt sich das kaum, dann fehlt das Licht.\n\n**Zu Hause messen.** Wasserpest gibt es im Zoogeschäft. Mit einer LED-Lampe erwärmt sich das Glas kaum. Pflanzenreste gehören danach in den Müll und nicht in den Teich, denn die Wasserpest breitet sich leicht aus.',
    zh: '**水族箱。** 中午水草上冒泡，说明水中的氧已经饱和，鱼儿最舒服。清晨时氧气最少。\n\n**温室。** 园丁把二氧化碳的含量提高到室外空气的两三倍。冬天阴天时这样做不划算，因为那时缺的是光。\n\n**在家测量。** 宠物店里能买到伊乐藻。用 LED 灯，杯子几乎不发热。剩下的植物要扔进垃圾桶，不要扔进池塘，因为它很容易蔓延。',
    en: '**Aquarium.** If the plants bubble at noon, the water is saturated with oxygen. A good time for the fish. It is scarcest in the early morning.\n\n**Greenhouse.** Gardeners raise the share of carbon dioxide to two or three times that of the outside air. On dull winter days this hardly pays, then light is lacking.\n\n**Measuring at home.** Waterweed is sold in pet shops. With an LED lamp the glass hardly warms up. Plant remains then go into the rubbish and not into the pond, because waterweed spreads easily.'
  },
  quiz: [
    {
      q: {
        de: 'Die Lampe rückt von 15 cm auf 45 cm weg. Welcher Teil des Lichts kommt noch an?',
        zh: '灯从 15 cm 移远到 45 cm。还剩几分之几的光？',
        en: 'The lamp moves away from 15 cm to 45 cm. What fraction of the light still arrives?'
      },
      options: [{ de: 'ein Drittel', zh: '三分之一', en: 'one third' }, { de: 'ein Sechstel', zh: '六分之一', en: 'one sixth' }, { de: 'ein Neuntel', zh: '九分之一', en: 'one ninth' }],
      answer: 2,
      explain: { de: 'Dreifacher Abstand, 3 · 3 = 9.', zh: '距离是三倍，3 · 3 = 9。', en: 'Three times the distance, 3 · 3 = 9.' }
    },
    {
      q: {
        de: 'Die Kurve verläuft bei starkem Licht waagerecht. Du gibst Natron zu, und sie steigt höher. Was war vorher knapp?',
        zh: '强光下曲线变平。加入小苏打后，曲线升高了。原来缺的是什么？',
        en: 'In strong light the curve runs flat. You add baking soda and it rises higher. What was scarce before?'
      },
      options: [{ de: 'Kohlendioxid', zh: '二氧化碳', en: 'carbon dioxide' }, { de: 'Licht', zh: '光', en: 'light' }, { de: 'Sauerstoff', zh: '氧气', en: 'oxygen' }],
      answer: 0,
      explain: {
        de: 'Natron liefert Kohlendioxid. Es wirkt nur, wenn genau das gefehlt hat.',
        zh: '小苏打提供二氧化碳。只有缺的正是它，才会有效果。',
        en: 'Baking soda supplies carbon dioxide. It only works if exactly that was lacking.'
      }
    },
    {
      q: {
        de: 'Drei Zählungen ergeben 13, 14 und 15 Bläschen, eine vierte 27. Was tust du?',
        zh: '三次计数为 13、14、15，第四次是 27。你怎么办？',
        en: 'Three counts give 13, 14 and 15 bubbles, a fourth 27. What do you do?'
      },
      options: [
        { de: 'Ich nehme 27, das ist der beste Wert.', zh: '取 27，因为它最大。', en: 'I take 27, that is the best value.' },
        { de: 'Ich suche die Ursache und zähle noch einmal.', zh: '寻找原因，再数一次。', en: 'I look for the cause and count again.' },
        { de: 'Ich streiche 27 und sage nichts davon.', zh: '悄悄划掉 27，不作说明。', en: 'I cross out 27 and say nothing about it.' }
      ],
      answer: 1,
      explain: {
        de: 'Vielleicht hat sich die Schnittstelle geöffnet. Ausreißer notiert man immer.',
        zh: '也许切口忽然张开了。异常值一定要记录下来。',
        en: 'Perhaps the cut has opened. One always notes outliers.'
      }
    },
    {
      q: {
        de: 'Warum ist die Gassäule in einer dünnen Röhre genauer als das Zählen?',
        zh: '为什么用细管测气柱比数气泡更准？',
        en: 'Why is the gas column in a thin tube more accurate than counting?'
      },
      options: [
        { de: 'Weil das Gas darin schneller entsteht.', zh: '因为气体产生得更快。', en: 'Because the gas forms faster in it.' },
        { de: 'Weil Röhren kein Licht brauchen.', zh: '因为管子不需要光。', en: 'Because tubes need no light.' },
        { de: 'Weil sie das Volumen misst, nicht die Zahl.', zh: '因为它测的是体积，不是个数。', en: 'Because it measures the volume, not the number.' }
      ],
      answer: 2,
      explain: { de: 'Bläschen sind verschieden groß.', zh: '气泡大小不一。', en: 'Bubbles differ in size.' }
    }
  ],
  ledger: [
    { v: 25, calc: () => (10 / 20) ** 2 * 100, note: '%' },
    { v: 51, calc: () => (10 / 14) ** 2 * 100, note: '%' },
    { v: 13, calc: () => (10 / 28) ** 2 * 100, note: '%' },
    { v: 6, calc: () => (10 / 40) ** 2 * 100, note: '%' },
    { v: 0.128, calc: () => (10 / 28) ** 2, note: '' },
    { v: 13.6, calc: () => 30 * 25 / 55, note: '/min' },
    { v: 23.1, calc: () => 30 * 100 / 130, note: '/min' },
    { v: 9, calc: () => (45 / 15) ** 2, note: '' },
    { v: 3, calc: () => 6 / 2, note: 'bikes' }
  ]
});
