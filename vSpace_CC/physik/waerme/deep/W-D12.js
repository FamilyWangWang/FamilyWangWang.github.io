/* W-D12 · Wissen: Die globale Zirkulation: Passat und Westwinde / 大气环流：信风与西风 / The global circulation: trade winds and westerlies */
Lab.deep({
  id: 'W-D12',
  lead: {
    de: 'Die Sonne heizt die Tropen viel stärker als die Pole, deshalb ist die Lufthülle ständig in Bewegung. Weil sich die Erde dreht, entstehen daraus auf jeder Halbkugel drei große Kreisläufe – und am Boden feste Windgürtel wie [[passat|Passate]] und Westwinde.',
    zh: '太阳对热带的加热远强于两极，所以大气一直在运动。由于地球自转，每个半球因此形成三个大环流圈——地面上则出现固定的风带，例如[[passat]]和西风。',
    en: 'The sun heats the tropics far more strongly than the poles, so the atmosphere is always on the move. Because the Earth rotates, this produces three large circulations on each hemisphere – and, at the ground, fixed wind belts such as the [[passat|trade winds]] and the westerlies.'
  },
  seen: {
    de: `Auf der Erdkugel im Labor zeigen gelbe Schleifen die Kreisläufe im Querschnitt, blaue Punkte den Bodenwind, ein weißer Ring die ITC. Zuerst stand die Erde still: Auf jeder Halbkugel gab es nur einen großen Kreislauf, und bei 20° N meldete das Labor „Wind aus Norden“.

Dann hast du **Erde dreht sich** eingeschaltet. Jetzt stand dort „Wind aus Nordost (Nordost-Passat)“, und aus einer Schleife pro Halbkugel wurden drei. Auf der Kugel erschienen ein grüner Gürtel an der ITC und sandfarbene Gürtel bei etwa 30°.

Mit dem Schieberegler für die Breite und dem für den **Monat** hast du Orte abgefragt. Beispiele mit drehender Erde:

<table><tr><th>Monat</th><th>Breite</th><th>Anzeige (gekürzt)</th></tr><tr><td>März</td><td>20° N</td><td>Nordost-Passat</td></tr><tr><td>März</td><td>30° N</td><td>kaum Wind (Rossbreiten), trocken</td></tr><tr><td>März</td><td>50° N</td><td>Südwest (Westwindzone), Regen durch Tiefs</td></tr><tr><td>Aug</td><td>10° N</td><td>kaum Wind (Kalmen an der ITC), viel Regen</td></tr><tr><td>Aug</td><td>20° S</td><td>Südost-Passat, trocken</td></tr></table>

Zuletzt hast du gesehen, dass die ITC wandert. Im März liegt sie im Modell bei rund 3° Süd, im August bei 12° Nord. Ein Ort bei 10° N hat deshalb im März Nordost-Passat, im August dagegen Regenzeit.`,
    zh: `实验室的地球仪上，黄色的环表示环流的剖面，蓝点表示地面风，白色圆环表示热带辐合带。起初地球静止：每个半球只有一个大环流，在北纬 20° 实验室显示“北风”。

接着你打开了**地球自转**。同一地点现在显示“东北风（东北信风）”，每个半球的一个环变成了三个。球面上出现了热带辐合带处的绿色带，以及约 30° 处的沙色带。

你用纬度滑块和**月份**滑块查询了不同地点。地球自转时的例子：

<table><tr><th>月份</th><th>纬度</th><th>显示内容（节选）</th></tr><tr><td>三月</td><td>北纬 20°</td><td>东北信风</td></tr><tr><td>三月</td><td>北纬 30°</td><td>几乎无风（副热带高压带），干燥</td></tr><tr><td>三月</td><td>北纬 50°</td><td>西南风（西风带），极锋低压带来降雨</td></tr><tr><td>八月</td><td>北纬 10°</td><td>几乎无风（赤道无风带），降雨多</td></tr><tr><td>八月</td><td>南纬 20°</td><td>东南信风，干燥</td></tr></table>

最后你看到热带辐合带会移动。在模型中，三月它位于南纬约 3°，八月位于北纬 12°。所以北纬 10° 的地方三月吹东北信风，八月则是雨季。`,
    en: `On the globe in the lab, yellow loops show the circulations in cross-section, blue dots the wind at the ground, and a white ring the ITCZ. At first the Earth stood still: each hemisphere had only one large circulation, and at 20° N the lab reported "wind from the north".

Then you switched on **Earth rotates**. Now it said "wind from the north-east (north-east trade wind)" there, and one loop per hemisphere became three. A green belt appeared on the globe at the ITCZ, and sand-coloured belts at about 30°.

With the latitude slider and the **Month** slider you looked up places. Examples with the Earth rotating:

<table><tr><th>Month</th><th>Latitude</th><th>Readout (shortened)</th></tr><tr><td>Mar</td><td>20° N</td><td>north-east trade wind</td></tr><tr><td>Mar</td><td>30° N</td><td>hardly any wind (horse latitudes), dry</td></tr><tr><td>Mar</td><td>50° N</td><td>south-west (westerlies), rain from lows</td></tr><tr><td>Aug</td><td>10° N</td><td>hardly any wind (doldrums at the ITCZ), much rain</td></tr><tr><td>Aug</td><td>20° S</td><td>south-east trade wind, dry</td></tr></table>

Finally you saw that the ITCZ moves. In the model it lies at about 3° south in March and at 12° north in August. So a place at 10° N has the north-east trade wind in March, but its rainy season in August.`
  },
  why: {
    de: `**Der Antrieb ist die Sonne.** In den Tropen trifft ihr Licht steil auf den Boden, an den Polen sehr flach: Dort verteilt sich dieselbe Lichtmenge auf eine viel größere Fläche. Über dem warmen Gürtel steigt Luft auf. Beim Aufsteigen dehnt sie sich aus und kühlt ab, Wasserdampf kondensiert, es regnet kräftig. Am Boden entsteht tieferer Druck, und Luft strömt von beiden Seiten nach.

**Die Drehung lenkt ab.** Die [[corioliskraft]] lenkt bewegte Luft auf der Nordhalbkugel nach rechts, auf der Südhalbkugel nach links. Vergleiche es mit einem Karussell: Rollst du darauf einen Ball, läuft er für die Mitfahrenden eine Kurve, obwohl ihn niemand zur Seite stößt.

**Warum reicht ein Kreislauf nicht bis zum Pol?** Am Äquator bewegt sich der Boden durch die Erddrehung mit rund 1670 km/h nach Osten, bei 30° Breite nur noch mit etwa 1450 km/h. Luft, die in der Höhe vom Äquator polwärts strömt, bringt ihren Schwung nach Osten mit und eilt dem Boden immer weiter voraus. So wird aus der Strömung zum Pol mehr und mehr ein starker Westwind, der polwärts kaum noch vorankommt. Außerdem strahlt die Luft Wärme ab und wird dichter. Bei etwa 30° sinkt sie deshalb wieder ab.

**Was beim Absinken passiert:** Unten ist der Druck höher, die Luft wird zusammengedrückt und erwärmt sich, wie beim [[foehn|Föhn]]. Wolken lösen sich auf. So entsteht bei etwa 30° ein trockener Hochdruckgürtel.

**Die anderen Gürtel:** Am Boden strömt ein Teil der abgesunkenen Luft zum Äquator zurück und wird zum Passat. Ein anderer Teil strömt polwärts und wird zum Westwind. An den Polen sinkt kalte Luft ab, fließt äquatorwärts und wird zum polaren Ostwind. Wo diese Kaltluft auf die milde Westwindluft trifft, an der Polarfront, entstehen Tiefdruckgebiete.

Das Bild mit drei Zellen ist ein **Modell für den Durchschnitt** rund um die Erde. An einem einzelnen Tag kann der Wind ganz anders wehen, weil Hochs, Tiefs, Gebirge und Kontinente ihn verändern. Besonders die mittlere Zelle (Ferrel-Zelle) ist nur im langen Mittel zu erkennen. Anders als die beiden anderen wird sie nicht direkt durch Erwärmen und Abkühlen angetrieben, sondern von den wandernden Hochs und Tiefs der Westwindzone. Deshalb steigt in ihr Luft in der kühleren Gegend bei 60° auf und sinkt in der wärmeren bei 30° ab.`,
    zh: `**动力来自太阳。** 在热带，阳光很陡地射到地面；在两极则非常倾斜：同样多的光被摊到大得多的面积上。温暖地带上方的空气上升。上升时空气膨胀、降温，水蒸气凝结，下起大雨。地面形成较低的气压，空气从两侧流过来补充。

**自转使气流偏转。** [[corioliskraft]]使运动的空气在北半球向右偏，在南半球向左偏。可以用旋转木马来比喻：你在上面滚一个球，虽然没有人从侧面推它，在乘坐的人看来它却走出一条弯路。

**为什么一个环流到不了极地？** 在赤道，地面因地球自转以约 1670 km/h 向东运动，在纬度 30° 处只有约 1450 km/h。高空中从赤道流向极地的空气带着原来向东的速度，越来越跑在地面前面。于是流向极地的气流越来越变成强劲的西风，几乎无法再向极地推进。此外空气还不断向外辐射热量，变得更密。所以到约 30° 处它就下沉了。

**下沉时发生什么：** 下面气压更高，空气被压缩而升温，就像[[foehn|焚风]]一样。云消散了。于是在约 30° 处形成一条干燥的高压带。

**其他风带：** 下沉的空气一部分在地面流回赤道，成为信风。另一部分流向极地，成为西风。在两极，冷空气下沉并流向赤道方向，成为极地东风。这股冷空气与温和的西风气流相遇处，即极锋，会形成低压。

三个环流圈的图像是沿整个纬圈取**平均的模型**。在某一天，风完全可能不是这样吹的，因为高压、低压、山脉和大陆都会改变它。尤其是中间那个环流圈（费雷尔环流圈），只有长期平均才能看出来。它和另外两个不同，不是直接由加热和冷却驱动的，而是由西风带中不断移动的高压和低压驱动的。因此在这个环流圈里，空气在较冷的 60° 附近上升，在较暖的 30° 附近下沉。`,
    en: `**The sun is the engine.** In the tropics its light hits the ground steeply, at the poles very flatly: there the same amount of light is spread over a much larger area. Above the warm belt air rises. As it rises it expands and cools, water vapour condenses, and it rains heavily. At the ground a lower pressure forms, and air flows in from both sides.

**Rotation deflects it.** The [[corioliskraft]] deflects moving air to the right on the northern hemisphere and to the left on the southern. Compare a merry-go-round: roll a ball across it and, for the riders, it follows a curve although nobody pushes it sideways.

**Why does one circulation not reach the pole?** At the equator the ground moves eastwards at about 1,670 km/h because of the Earth's rotation, at 30° latitude only at about 1,450 km/h. Air flowing polewards from the equator at height brings its eastward motion with it and runs further and further ahead of the ground. So the poleward flow turns more and more into a strong west wind that hardly gets any closer to the pole. The air also radiates heat away and becomes denser. At about 30° it therefore sinks again.

**What happens when it sinks:** lower down the pressure is higher, so the air is compressed and warms up, as in a [[foehn|foehn wind]]. Clouds dissolve. This creates a dry high-pressure belt at about 30°.

**The other belts:** at the ground part of the sunken air flows back to the equator and becomes the trade wind. Another part flows polewards and becomes the west wind. At the poles cold air sinks, flows towards the equator and becomes the polar easterlies. Where this cold air meets the mild westerly air, at the polar front, low-pressure systems form.

The three-cell picture is a **model of the average** all around the Earth. On any single day the wind may blow quite differently, because highs, lows, mountains and continents change it. The middle cell (Ferrel cell) in particular shows up only in long-term averages. Unlike the other two, it is not driven directly by heating and cooling, but by the travelling highs and lows of the westerlies. That is why in it air rises in the cooler region at 60° and sinks in the warmer one at 30°.`
  },
  mistakes: [
    {
      claim: { de: '„Der Nordost-Passat weht nach Nordosten.“', zh: '“东北信风是吹向东北方的。”', en: '"The north-east trade wind blows towards the north-east."' },
      fix: {
        de: 'Winde heißen nach der Richtung, **aus der** sie kommen. Der Nordost-Passat kommt aus Nordosten und weht nach Südwesten.',
        zh: '风以它**吹来**的方向命名。东北信风从东北方来，吹向西南方。',
        en: 'Winds are named after the direction they come **from**. The north-east trade wind comes from the north-east and blows towards the south-west.'
      }
    },
    {
      claim: { de: '„Die Corioliskraft erzeugt die Winde.“', zh: '“风是科里奥利力产生的。”', en: '"The Coriolis force creates the winds."' },
      fix: {
        de: 'Angetrieben werden die Winde durch die ungleiche Erwärmung und die Druckunterschiede, die daraus entstehen. Die Corioliskraft ändert nur die Richtung bereits bewegter Luft. Auch ohne Drehung gab es im Labor Wind.',
        zh: '风的动力是受热不均以及由此产生的气压差。科里奥利力只改变已经在运动的空气的方向。在实验室里，即使地球不转也有风。',
        en: 'Winds are driven by uneven heating and the pressure differences it causes. The Coriolis force only changes the direction of air that is already moving. In the lab there was wind even without rotation.'
      }
    },
    {
      claim: { de: '„Die großen Wüsten liegen dort, wo die Sonne am stärksten heizt, also am Äquator.“', zh: '“大沙漠位于太阳加热最强的地方，也就是赤道。”', en: '"The great deserts lie where the sun heats most, at the equator."' },
      fix: {
        de: 'Am Äquator steigt feuchte Luft auf, dort regnet es viel und es wachsen Regenwälder. Sahara, Arabien und Kalahari liegen unter absinkender Luft bei etwa 20° bis 30° Breite. Manche Wüsten haben auch andere Ursachen, etwa große Entfernung vom Meer (Gobi).',
        zh: '赤道上湿润的空气上升，那里降雨很多，长着雨林。撒哈拉、阿拉伯和卡拉哈里位于约 20° 到 30° 的下沉气流之下。有些沙漠还有别的成因，例如离海太远（戈壁）。',
        en: 'At the equator moist air rises, it rains a lot there and rainforests grow. The Sahara, Arabia and the Kalahari lie under sinking air at about 20° to 30° latitude. Some deserts also have other causes, such as great distance from the sea (the Gobi).'
      }
    },
    {
      claim: { de: '„In Deutschland weht immer Westwind.“', zh: '“德国总是刮西风。”', en: '"In Germany the wind is always westerly."' },
      fix: {
        de: 'Westwind ist nur am häufigsten. Ziehen Hochs und Tiefs vorbei, dreht der Wind. Bei einem Hoch über Skandinavien kommt er oft aus Osten.',
        zh: '西风只是最常见而已。高压和低压经过时，风向会改变。当高压位于斯堪的纳维亚上空时，风常常从东方来。',
        en: 'West wind is only the most frequent. As highs and lows pass, the wind changes direction. With a high over Scandinavia it often comes from the east.'
      }
    }
  ],
  life: {
    de: `**Segelschiffe:** Kolumbus fuhr 1492 mit dem Passat nach Westen. Zurück nach Europa nutzte er weiter nördlich die Westwinde. Gefürchtet waren die Kalmen: Dort konnte ein Segelschiff tagelang festliegen.

**Flugreisen:** In der Höhe über der Westwindzone bläst der Strahlstrom, ein sehr schneller Westwind. Darum dauert ein Flug von Nordamerika nach Europa meist kürzer als der Rückflug.

**Monsun:** In Indien erwärmt sich das Land im Sommer stark, und die ITC rückt weit nach Norden. Der Südost-Passat überquert den Äquator, wird nun nach rechts gelenkt und bringt als Südwest-Monsun feuchte Meeresluft und viel Regen. Millionen Menschen in der Landwirtschaft hängen davon ab.

**Ausblick:** Im nächsten Experiment, **Glühende Körper: Planck und Wien**, geht es darum, welche Strahlung ein heißer Körper wie die Sonne aussendet.`,
    zh: `**帆船：** 1492 年哥伦布借信风向西航行。返回欧洲时，他利用了更北面的西风。最让人害怕的是无风带：帆船可能在那里一连几天动弹不得。

**航空旅行：** 西风带的高空有急流，是一股速度很快的西风。因此从北美飞往欧洲通常比返程用时短。

**季风：** 印度夏季陆地强烈升温，热带辐合带大幅北移。东南信风越过赤道后改为向右偏转，成为西南季风，带来湿润的海洋空气和大量降雨。千百万务农的人依赖它。

**下一步：** 下一个实验**炽热的物体：普朗克与维恩**要研究像太阳这样的高温物体发出什么样的辐射。`,
    en: `**Sailing ships:** in 1492 Columbus sailed west with the trade wind. On the way back to Europe he used the westerlies further north. The doldrums were feared: a sailing ship could be stuck there for days.

**Air travel:** high above the westerlies blows the jet stream, a very fast west wind. That is why a flight from North America to Europe usually takes less time than the return flight.

**Monsoon:** in India the land heats up strongly in summer and the ITCZ moves far north. The south-east trade wind crosses the equator, is now deflected to the right and, as the south-west monsoon, brings moist sea air and much rain. Millions of people working in farming depend on it.

**Looking ahead:** the next experiment, **Glowing bodies: Planck and Wien**, is about the radiation a hot body such as the sun gives off.`
  },
  quiz: [
    {
      q: { de: 'Ein Ort liegt bei 50° südlicher Breite. Aus welcher Richtung kommt dort im Modell mit drehender Erde der Bodenwind?', zh: '某地位于南纬 50°。在地球自转的模型中，那里的地面风从哪个方向来？', en: 'A place lies at 50° south. In the model with a rotating Earth, where does the wind at the ground come from there?' },
      options: [
        { de: 'aus Nordwesten', zh: '从西北方', en: 'from the north-west' },
        { de: 'aus Südwesten', zh: '从西南方', en: 'from the south-west' },
        { de: 'aus Südosten', zh: '从东南方', en: 'from the south-east' }
      ],
      answer: 0,
      explain: { de: 'Am Boden strömt die Luft dort polwärts, also nach Süden, und wird nach links, das heißt nach Osten, abgelenkt. Sie kommt aus Nordwesten: Westwindzone.', zh: '那里地面空气流向极地，即向南，并向左也就是向东偏转。因此风从西北方来：西风带。', en: 'At the ground the air there flows polewards, that is southwards, and is deflected to the left, that is to the east. It comes from the north-west: westerlies.' }
    },
    {
      q: { de: 'Angenommen, die Erde würde sich gleich schnell, aber andersherum drehen; die Sonne heizt wie bisher am Äquator am stärksten. Woher käme der Passat bei 20° Nord?', zh: '假设地球以同样快慢、但反方向自转，太阳仍然在赤道加热最强。北纬 20° 的信风会从哪里来？', en: 'Suppose the Earth rotated just as fast but the other way round, with the sun still heating the equator most. Where would the trade wind at 20° north come from?' },
      options: [
        { de: 'aus Nordwesten', zh: '从西北方', en: 'from the north-west' },
        { de: 'aus Nordosten', zh: '从东北方', en: 'from the north-east' },
        { de: 'genau aus Norden', zh: '正北方', en: 'exactly from the north' }
      ],
      answer: 0,
      explain: { de: 'Die Luft strömt weiter nach Süden, wird nun aber auf der Nordhalbkugel nach links, also nach Osten, gelenkt. Sie kommt dann aus Nordwesten.', zh: '空气仍向南流，但这时在北半球向左即向东偏转，于是风从西北方来。', en: 'The air still flows south, but is now deflected to the left, that is to the east, on the northern hemisphere. It then comes from the north-west.' }
    },
    {
      q: { de: 'Ein Ort bei 10° Nord hat im Januar Trockenzeit und im August Regenzeit. Was ist im Modell des Labors die Ursache?', zh: '北纬 10° 的某地一月是旱季，八月是雨季。在实验室的模型中原因是什么？', en: 'A place at 10° north has its dry season in January and its rainy season in August. What is the cause in the lab’s model?' },
      options: [
        { de: 'Die ITC wandert mit dem Sonnenstand nach Norden und liegt im August in der Nähe des Ortes.', zh: '热带辐合带随太阳直射位置北移，八月位于该地附近。', en: 'The ITCZ moves north with the position of the sun and lies near the place in August.' },
        { de: 'Die Erde ist im August der Sonne am nächsten.', zh: '八月地球离太阳最近。', en: 'The Earth is closest to the sun in August.' },
        { de: 'Die Corioliskraft ist nur im Sommer wirksam.', zh: '科里奥利力只在夏季起作用。', en: 'The Coriolis force only acts in summer.' }
      ],
      answer: 0,
      explain: { de: 'Am Ort liegt dann aufsteigende Luft. Die Erde ist übrigens Anfang Januar am sonnennächsten, und die Corioliskraft wirkt das ganze Jahr.', zh: '那时该地处于上升气流之中。顺便说一句，地球在一月初离太阳最近，科里奥利力则全年都起作用。', en: 'The place then lies under rising air. Incidentally, the Earth is closest to the sun in early January, and the Coriolis force acts all year.' }
    }
  ],
  ledger: [
    { v: 3, calc: () => -(4 + 8 * Math.cos(2 * Math.PI * (3 - 8) / 12)), approx: true, note: 'ITCZ in March, degrees south' },
    { v: 12, calc: () => 4 + 8 * Math.cos(0), note: 'ITCZ in August, degrees north' },
    { v: 1670, calc: () => 40075 / 24, approx: true, note: 'rotation speed at equator, km/h' },
    { v: 1450, calc: () => 40075 / 24 * Math.cos(Math.PI / 6), approx: true, note: 'rotation speed at 30°, km/h' }
  ]
});
