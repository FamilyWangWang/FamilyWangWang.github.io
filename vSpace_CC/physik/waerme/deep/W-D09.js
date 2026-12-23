/* W-D09 · Wissen: Luftfeuchte, Taupunkt und Wolken / 空气湿度、露点与云 / Humidity, dew point and clouds */
const LCL = (T0, rh) => { const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T)), p = z => 1013.25 * Math.exp(-z / 8400), e0 = rh / 100 * es(T0), w = 0.622 * e0 / (p(0) - e0); let a = 0, b = 6000; for (let k = 0; k < 60; k++) { const m = (a + b) / 2, l = Math.log(w * p(m) / (0.622 + w) / 6.112); if (T0 - m / 100 > 243.12 * l / (17.62 - l)) a = m; else b = m; } return a; };
Lab.deep({
  id: 'W-D09',
  lead: {
    de: 'In der Luft steckt unsichtbarer Wasserdampf, und wie viel davon höchstens gasförmig bleiben kann, hängt vor allem von der Temperatur ab. Kühlt Luft bis zum [[taupunkt]] ab, ist sie [[gesaettigt|gesättigt]]; kühlt sie weiter, entstehen Tröpfchen: Tau, Nebel oder Wolken.',
    zh: '空气中含有看不见的水汽，其中最多有多少能保持气态，主要取决于温度。空气冷却到[[taupunkt]]时达到[[gesaettigt]]；再继续冷却就会出现小水滴：露、雾或云。',
    en: 'The air contains invisible water vapour, and how much of it can at most stay a gas depends mainly on the temperature. When air cools to the [[taupunkt]] it is [[gesaettigt|saturated]]; if it cools further, droplets appear: dew, fog or clouds.'
  },
  seen: {
    de: `Du hast am Boden mit **20 °C** und **70 %** [[rel_feuchte|relativer Luftfeuchte]] begonnen. Der Taupunkt dieser Luft ist 14,4 °C. Dann hast du eine Warmluftblase mit dem Regler **Höhe des Luftpakets** aufsteigen lassen. Im Diagramm wandert der rote Punkt auf der Temperaturkurve nach oben; die grüne gestrichelte Linie zeigt den Taupunkt.

<table><tr><th>Höhe</th><th>Temperatur</th><th>Taupunkt</th><th>relative Feuchte</th></tr><tr><td>0 m</td><td>20,0 °C</td><td>14,4 °C</td><td>70 %</td></tr><tr><td>200 m</td><td>18,0 °C</td><td>14,0 °C</td><td>77 %</td></tr><tr><td>500 m</td><td>15,0 °C</td><td>13,4 °C</td><td>90 %</td></tr><tr><td>600 m</td><td>14,0 °C</td><td>13,3 °C</td><td>95 %</td></tr><tr><td>700 m</td><td>13,0 °C</td><td>13,0 °C</td><td>100 %, Wolke</td></tr></table>

Die beiden Kurven treffen sich bei etwa **690 m**, der Wolkenuntergrenze. Der Regler springt in 100-m-Schritten, deshalb erscheint die Wolke in der Anzeige bei 700 m.

Mit **90 %** Feuchte lag der Taupunkt bei 18,3 °C, nur 1,7 °C unter der Temperatur: Wolke schon ab etwa **210 m** (Anzeige: bei 300 m). An dem heißen, trockenen Tag mit **30 °C** und **40 %** war der Taupunkt 14,9 °C, und die Wolke begann erst bei etwa **1840 m** (Anzeige: bei 1900 m).`,
    zh: `开始时地面空气为 **20 °C**、[[rel_feuchte]] **70%**。这团空气的露点是 14.4 °C。然后你用滑块**气团高度**让一个暖空气泡上升。图中红点沿温度曲线向上移动，绿色虚线表示露点。

<table><tr><th>高度</th><th>温度</th><th>露点</th><th>相对湿度</th></tr><tr><td>0 m</td><td>20.0 °C</td><td>14.4 °C</td><td>70%</td></tr><tr><td>200 m</td><td>18.0 °C</td><td>14.0 °C</td><td>77%</td></tr><tr><td>500 m</td><td>15.0 °C</td><td>13.4 °C</td><td>90%</td></tr><tr><td>600 m</td><td>14.0 °C</td><td>13.3 °C</td><td>95%</td></tr><tr><td>700 m</td><td>13.0 °C</td><td>13.0 °C</td><td>100%，成云</td></tr></table>

两条曲线在大约 **690 m** 处相交，这就是云底。滑块每次移动 100 m，所以读数到 700 m 时才显示成云。

湿度为 **90%** 时，露点是 18.3 °C，只比气温低 1.7 °C：大约从 **210 m** 起就有云（读数在 300 m 处显示）。在 **30 °C**、**40%** 的炎热干燥日子，露点是 14.9 °C，云直到大约 **1840 m** 才开始出现（读数在 1900 m 处显示）。`,
    en: `You started with air at **20 °C** and **70 %** [[rel_feuchte|relative humidity]] at the ground. Its dew point is 14.4 °C. Then you let a bubble of warm air rise with the slider **Height of the air parcel**. In the diagram the red dot moves up the temperature curve; the green dashed line shows the dew point.

<table><tr><th>height</th><th>temperature</th><th>dew point</th><th>relative humidity</th></tr><tr><td>0 m</td><td>20.0 °C</td><td>14.4 °C</td><td>70 %</td></tr><tr><td>200 m</td><td>18.0 °C</td><td>14.0 °C</td><td>77 %</td></tr><tr><td>500 m</td><td>15.0 °C</td><td>13.4 °C</td><td>90 %</td></tr><tr><td>600 m</td><td>14.0 °C</td><td>13.3 °C</td><td>95 %</td></tr><tr><td>700 m</td><td>13.0 °C</td><td>13.0 °C</td><td>100 %, cloud</td></tr></table>

The two curves meet at about **690 m**, the cloud base. The slider moves in steps of 100 m, so the readout shows the cloud at 700 m.

At **90 %** humidity the dew point was 18.3 °C, only 1.7 °C below the temperature: cloud from about **210 m** (shown at 300 m). On the hot, dry day with **30 °C** and **40 %** the dew point was 14.9 °C, and the cloud only began at about **1840 m** (shown at 1900 m).`
  },
  why: {
    de: `**Verdunsten und Kondensieren:** Wasserdampf ist ein Gas, das zwischen den anderen Gasen der Luft mitfliegt. Die Luft ist kein Schwamm, der Wasser „hält“. An einer Wasseroberfläche verlassen ständig Moleküle die Flüssigkeit ([[verdunsten]]), und ständig kehren Moleküle aus dem Dampf zurück ([[kondensieren]]). Bei höherer Temperatur entkommen viel mehr Moleküle. Erst bei viel mehr Dampf halten sich beide Vorgänge die Waage. Dann ist der Dampf gesättigt. Ein Kubikmeter Luft kann bei 10 °C höchstens etwa 9,4 g Wasserdampf enthalten, bei 20 °C 17,3 g und bei 30 °C 30,3 g.

**Absolut und relativ:** Die absolute Luftfeuchte sagt, wie viel Gramm Wasserdampf wirklich in einem Kubikmeter Luft sind. Die relative Luftfeuchte vergleicht diese Menge mit dem Höchstwert bei der jeweiligen Temperatur: Sind bei 20 °C 8,65 g von höchstens 17,3 g vorhanden, beträgt sie 50 %. Sie kann also steigen, ohne dass Wasser dazukommt: Es genügt, die Luft abzukühlen.

**Aufsteigen:** Oben ist der Luftdruck kleiner. Die Blase dehnt sich aus, schiebt die Umgebungsluft weg und verrichtet dabei Arbeit. Die Energie dafür stammt aus ihrem Inneren, deshalb kühlt sie, solange noch nichts kondensiert, um 1 °C pro 100 m ab. Weil sich auch der Dampf verdünnt, sinkt der Taupunkt ein wenig, um etwa 0,2 °C pro 100 m. Die Temperatur holt den Taupunkt also ein.

**In der Wolke:** An winzigen Teilchen (Staub, Salz) bilden sich Tröpfchen. Beim Kondensieren wird Wärme frei, so wie Verdunsten Wärme verbraucht. Deshalb kühlt die Wolkenluft nur noch um etwa 0,6 °C pro 100 m ab (ein Mittelwert, mit dem auch das Labor rechnet). Oft bleibt sie so wärmer als ihre Umgebung und steigt weiter.

**Flache Unterseite, hohe Türme:** Die Blasen über einem Acker starten aus ähnlicher Bodenluft, also mit fast gleicher Temperatur und gleichem Taupunkt. Darum beginnen ihre Wolken alle in ungefähr derselben Höhe, und Quellwolken sehen unten wie abgeschnitten aus. An heißen, feuchten Tagen können sie durch die frei werdende Wärme weit in die Höhe wachsen, wenn die Umgebung nach oben rasch kälter wird, und zu Gewitterwolken werden, die über 10 km hoch reichen.`,
    zh: `**蒸发与液化：** 水汽是一种气体，和空气中的其他气体一起飞来飞去。空气并不是把水“吸住”的海绵。在水面上，不断有分子离开液体（[[verdunsten]]），也不断有分子从水汽回到液体（[[kondensieren]]）。温度越高，逃出来的分子就多得多，要有多得多的水汽，两个过程才能达到平衡。这时水汽就饱和了。一立方米空气中，10 °C 时最多约含水汽 9.4 g，20 °C 时 17.3 g，30 °C 时 30.3 g。

**绝对湿度和相对湿度：** 绝对湿度表示一立方米空气中实际含有多少克水汽。相对湿度则是把这个量与当时温度下的最大值相比：20 °C 时最多 17.3 g，实际有 8.65 g，相对湿度就是 50%。所以不加任何水，它也能升高：只要让空气冷却就行。

**上升：** 高处气压较小。气泡膨胀，推开周围的空气，因而对外做功。这部分能量来自它自身的内能，所以在还没有水汽液化时，每升高 100 m 降温 1 °C。水汽同时被稀释，露点也略微下降，每 100 m 约 0.2 °C。于是温度追上了露点。

**在云中：** 小水滴在极小的微粒（尘埃、盐粒）上形成。液化时放出热量，正如蒸发要吸收热量一样。因此云中空气每 100 m 只降温约 0.6 °C（这是一个平均值，实验室也按它计算）。这样它常常比周围更暖，会继续上升。

**平底与高塔：** 田地上方的气泡都来自相似的近地面空气，温度和露点几乎相同。所以它们形成的云大约从同一高度开始，积云的底部看起来像被切平了一样。在炎热潮湿的日子，如果周围空气随高度迅速变冷，放出的热量可以让积云向高处长得很高，变成高达 10 km 以上的雷雨云。`,
    en: `**Evaporating and condensing:** water vapour is a gas that flies around among the other gases of the air. Air is not a sponge that "holds" water. At a water surface molecules keep leaving the liquid ([[verdunsten]]), and molecules keep returning from the vapour ([[kondensieren]]). At a higher temperature far more molecules escape. It takes far more vapour before the two processes balance. Then the vapour is saturated. A cubic metre of air can contain at most about 9.4 g of water vapour at 10 °C, 17.3 g at 20 °C and 30.3 g at 30 °C.

**Absolute and relative:** absolute humidity says how many grams of water vapour a cubic metre of air really contains. Relative humidity compares this amount with the maximum at the current temperature: if 8.65 g of at most 17.3 g are present at 20 °C, it is 50 %. So it can rise without any water being added: cooling the air is enough.

**Rising:** higher up the air pressure is lower. The bubble expands, pushes the surrounding air away and so does work. The energy for this comes from inside the bubble, so, as long as nothing condenses, it cools by 1 °C per 100 m. The vapour is also thinned out, so the dew point falls a little, by about 0.2 °C per 100 m. So the temperature catches up with the dew point.

**Inside the cloud:** droplets form on tiny particles (dust, salt). Condensation releases heat, just as evaporation uses it up. So the cloud air cools by only about 0.6 °C per 100 m (an average value, which the lab also uses). It often stays warmer than its surroundings and keeps rising.

**Flat undersides, tall towers:** the bubbles above a field start from similar ground air, so with almost the same temperature and dew point. That is why their clouds all begin at roughly the same height, and heap clouds look cut off flat underneath. On hot, humid days and if the surrounding air gets colder quickly with height, the released heat can let them grow far upwards into thunderclouds reaching more than 10 km.`
  },
  formula: {
    intro: {
      de: 'Für Quellwolken, die aus aufsteigender Bodenluft entstehen, gibt es eine einfache Faustregel: Je größer der Abstand zwischen Temperatur T und Taupunkt T_d am Boden ist, desto höher liegt die Wolke.',
      zh: '对于由近地面空气上升形成的积云，有一个简单的经验法则：地面温度 T 与露点 T_d 相差越大，云就越高。',
      en: 'For heap clouds that form from rising ground air there is a simple rule of thumb: the bigger the gap between temperature T and dew point T_d at the ground, the higher the cloud.'
    },
    eq: 'h ≈ 125 m · (T − T_d) / 1 °C',
    read: {
      de: 'Die Wolkenuntergrenze liegt für jedes Grad Unterschied zwischen Temperatur und Taupunkt etwa 125 m hoch.',
      zh: '温度与露点每相差一度，云底大约升高 125 m。',
      en: 'For every degree between temperature and dew point, the cloud base is about 125 m higher.'
    },
    symbols: [
      ['h', { de: 'Höhe der Wolkenuntergrenze über dem Boden in Metern (m)', zh: '云底离地面的高度，单位米（m）', en: 'height of the cloud base above the ground in metres (m)' }],
      ['T', { de: 'Lufttemperatur am Boden in °C', zh: '地面气温，单位 °C', en: 'air temperature at the ground in °C' }],
      ['T_d', { de: 'Taupunkt der Bodenluft in °C', zh: '近地面空气的露点，单位 °C', en: 'dew point of the ground air in °C' }]
    ],
    example: {
      de: `70 %-Tag: h ≈ 125 m · (20 − 14,4) = 125 m · 5,6 = **700 m** (im Labor: 690 m).

90 %-Tag: h ≈ 125 m · 1,7 ≈ **210 m**.

Heißer Tag: h ≈ 125 m · (30 − 14,9) = 125 m · 15,1 ≈ **1890 m** (im Labor: 1840 m). Die Faustregel ist nur eine Näherung.`,
      zh: `湿度 70% 那天：h ≈ 125 m ×（20 − 14.4）= 125 m × 5.6 = **700 m**（实验室：690 m）。

湿度 90% 那天：h ≈ 125 m × 1.7 ≈ **210 m**。

炎热的那天：h ≈ 125 m ×（30 − 14.9）= 125 m × 15.1 ≈ **1890 m**（实验室：1840 m）。经验法则只是近似。`,
      en: `The 70 % day: h ≈ 125 m · (20 − 14.4) = 125 m · 5.6 = **700 m** (in the lab: 690 m).

The 90 % day: h ≈ 125 m · 1.7 ≈ **210 m**.

The hot day: h ≈ 125 m · (30 − 14.9) = 125 m · 15.1 ≈ **1890 m** (in the lab: 1840 m). The rule of thumb is only an approximation.`
    },
    deeper: {
      de: 'Woher kommt die 125? Die Temperatur sinkt um 1 °C pro 100 m, der Taupunkt um etwa 0,18 °C pro 100 m. Der Abstand schrumpft also um 0,82 °C pro 100 m. Für 1 °C braucht man 100 m / 0,82 ≈ 122 m, gerundet 125 m.',
      zh: '125 是从哪里来的？温度每 100 m 下降 1 °C，露点每 100 m 下降约 0.18 °C。两者的差距每 100 m 缩小 0.82 °C。缩小 1 °C 需要 100 m ÷ 0.82 ≈ 122 m，取整为 125 m。',
      en: 'Where does the 125 come from? The temperature falls by 1 °C per 100 m, the dew point by about 0.18 °C per 100 m. So the gap shrinks by 0.82 °C per 100 m. To close 1 °C takes 100 m / 0.82 ≈ 122 m, rounded to 125 m.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wolken bestehen aus Wasserdampf.“', zh: '“云是由水蒸气组成的。”', en: '"Clouds are made of water vapour."' },
      fix: {
        de: 'Wasserdampf ist unsichtbar. Sichtbar ist eine Wolke, weil sie aus sehr vielen winzigen Wassertröpfchen (oder in der Kälte aus Eiskristallen) besteht, die Licht streuen.',
        zh: '水蒸气是看不见的。云能看见，是因为它由无数极小的水滴（低温时是冰晶）组成，它们能散射光。',
        en: 'Water vapour is invisible. A cloud can be seen because it consists of very many tiny water droplets (or, in the cold, ice crystals) that scatter light.'
      }
    },
    {
      claim: { de: '„Tau fällt nachts wie feiner Regen vom Himmel.“', zh: '“露水是夜里像细雨一样从天上落下来的。”', en: '"Dew falls from the sky at night like fine rain."' },
      fix: {
        de: 'Tau entsteht dort, wo er liegt. Ein Grashalm oder ein Autodach kühlt unter den Taupunkt der Luft ab, die ihn berührt. Dann kondensiert Wasserdampf direkt auf dieser Oberfläche.',
        zh: '露水就在它所在的地方形成。草叶或车顶冷却到与之接触的空气的露点以下，水汽就直接在这个表面上液化。',
        en: 'Dew forms where you find it. A blade of grass or a car roof cools below the dew point of the air touching it. Then water vapour condenses straight onto that surface.'
      }
    },
    {
      claim: { de: '„50 % Luftfeuchte bedeutet: Die Luft besteht zur Hälfte aus Wasser.“', zh: '“湿度 50% 表示空气有一半是水。”', en: '"50 % humidity means half of the air is water."' },
      fix: {
        de: 'Es bedeutet nur: Die Hälfte der bei dieser Temperatur möglichen Dampfmenge ist vorhanden. Bei 20 °C sind das etwa 8,65 g in einem Kubikmeter Luft, der rund 1,2 kg wiegt, also weniger als 1 %.',
        zh: '它只表示：现有水汽量是该温度下最大量的一半。20 °C 时，一立方米空气重约 1.2 kg，其中水汽约 8.65 g，还不到 1%。',
        en: 'It only means that half of the amount of vapour possible at this temperature is present. At 20 °C that is about 8.65 g in a cubic metre of air weighing about 1.2 kg, so less than 1 %.'
      }
    },
    {
      claim: { de: '„Gleiche relative Feuchte heißt gleich viel Wasser in der Luft.“', zh: '“相对湿度相同，空气里的水就一样多。”', en: '"The same relative humidity means the same amount of water in the air."' },
      fix: {
        de: 'Der Höchstwert hängt von der Temperatur ab. 100 % bei 10 °C sind etwa 9,4 g pro Kubikmeter. Bei 20 °C sind schon 70 % rund 12,1 g.',
        zh: '最大值取决于温度。10 °C 时 100% 约为每立方米 9.4 g；20 °C 时 70% 就约有 12.1 g。',
        en: 'The maximum depends on temperature. 100 % at 10 °C is about 9.4 g per cubic metre. At 20 °C even 70 % is about 12.1 g.'
      }
    }
  ],
  life: {
    de: `**Beschlagen und Tau:** Eine kalte Flasche, die Brille, wenn du aus der Kälte in einen warmen Raum kommst, oder der Badspiegel nach dem Duschen: Ist die Fläche kälter als der Taupunkt der Luft, kühlt die Luft an ihr so weit ab, dass Wasser kondensiert. In klaren Nächten kühlt Gras stark ab, dann bildet sich Tau, unter 0 °C oft Reif.

**Heizen im Winter:** Gesättigte Außenluft von 0 °C, die man auf 20 °C erwärmt, ohne Wasser zuzufügen, hat nur noch etwa 26 % relative Feuchte. Darum ist die Luft in geheizten Räumen im Winter oft trocken.

**Schwüle:** Ist warme Luft schon sehr feucht, verdunstet Schweiß schlecht, und er kühlt kaum.

In der nächsten Lektion, **Der Föhn**, überquert feuchte Luft ein Gebirge, und du siehst, warum sie auf der anderen Seite warm und trocken ankommt.`,
    zh: `**起雾与结露：** 冰凉的瓶子、从寒冷处走进暖房间时的眼镜、洗澡后的浴室镜子：如果表面温度低于空气的露点，贴着它的空气降温后就会有水液化。晴朗的夜晚草叶降温很厉害，于是结露；低于 0 °C 时常常结霜。

**冬天供暖：** 0 °C 的饱和室外空气加热到 20 °C，如果不加水，相对湿度只剩约 26%。所以冬天暖气房里的空气常常很干燥。

**闷热：** 温暖的空气已经很潮湿时，汗水很难蒸发，几乎起不到降温作用。

下一课**焚风**中，潮湿空气翻越山脉，你会看到它为什么在另一侧变得又暖又干。`,
    en: `**Misting and dew:** a cold bottle, your glasses when you come from the cold into a warm room, the bathroom mirror after a shower: if the surface is colder than the dew point of the air, the air next to it cools so far that water condenses. On clear nights grass cools strongly, and dew forms, below 0 °C often frost.

**Heating in winter:** saturated outdoor air at 0 °C, warmed to 20 °C without adding water, has only about 26 % relative humidity left. That is why the air in heated rooms is often dry in winter.

**Muggy days:** if warm air is already very humid, sweat evaporates poorly and hardly cools you.

In the next lesson, **The foehn wind**, moist air crosses a mountain range, and you will see why it arrives warm and dry on the other side.`
  },
  quiz: [
    {
      q: { de: 'Am Boden sind es 24 °C, der Taupunkt ist 16 °C. Wo liegt nach der Faustregel die Untergrenze der Quellwolken?', zh: '地面气温 24 °C，露点 16 °C。按经验法则，积云的云底在哪里？', en: 'At the ground it is 24 °C and the dew point is 16 °C. By the rule of thumb, where is the base of the heap clouds?' },
      options: [
        { de: 'bei etwa 1000 m', zh: '约 1000 m', en: 'at about 1000 m' },
        { de: 'bei etwa 3000 m', zh: '约 3000 m', en: 'at about 3000 m' },
        { de: 'bei etwa 2000 m', zh: '约 2000 m', en: 'at about 2000 m' }
      ],
      answer: 0,
      explain: { de: 'h ≈ 125 m · (24 − 16) = 125 m · 8 = 1000 m.', zh: 'h ≈ 125 m ×（24 − 16）= 125 m × 8 = 1000 m。', en: 'h ≈ 125 m · (24 − 16) = 125 m · 8 = 1000 m.' }
    },
    {
      q: { de: 'Ein geschlossenes Zimmer mit 20 °C und 70 % Feuchte wird auf 25 °C geheizt. Wasser kommt weder dazu noch geht es verloren. Was passiert?', zh: '一间 20 °C、湿度 70% 的密闭房间加热到 25 °C，水既不增加也不减少。会怎样？', en: 'A closed room at 20 °C and 70 % humidity is heated to 25 °C. No water is added or lost. What happens?' },
      options: [
        { de: 'Die relative Feuchte sinkt.', zh: '相对湿度降低。', en: 'The relative humidity falls.' },
        { de: 'Die relative Feuchte steigt.', zh: '相对湿度升高。', en: 'The relative humidity rises.' },
        { de: 'Die relative Feuchte bleibt 70 %.', zh: '相对湿度仍是 70%。', en: 'The relative humidity stays at 70 %.' }
      ],
      answer: 0,
      explain: { de: 'Die Dampfmenge bleibt gleich, aber der mögliche Höchstwert wächst mit der Temperatur. Der Anteil wird kleiner.', zh: '水汽量不变，但可能的最大值随温度增大，所以比例变小。', en: 'The amount of vapour stays the same, but the possible maximum grows with temperature. So the share gets smaller.' }
    },
    {
      q: { de: 'Warum kühlt aufsteigende Luft in der Wolke langsamer ab als darunter?', zh: '为什么上升空气在云中比在云下降温慢？', en: 'Why does rising air cool more slowly inside the cloud than below it?' },
      options: [
        { de: 'Beim Kondensieren wird Wärme frei.', zh: '液化时放出热量。', en: 'Condensation releases heat.' },
        { de: 'Die Tröpfchen verdunsten und heizen die Luft.', zh: '水滴蒸发，使空气变热。', en: 'The droplets evaporate and heat the air.' },
        { de: 'In der Wolke dehnt sich die Luft nicht mehr aus.', zh: '在云中空气不再膨胀。', en: 'Inside the cloud the air no longer expands.' }
      ],
      answer: 0,
      explain: { de: 'Die Ausdehnung kühlt weiterhin, aber die frei werdende Kondensationswärme gleicht einen Teil davon aus.', zh: '膨胀仍在使空气降温，但液化放出的热量抵消了一部分。', en: 'Expansion still cools the air, but the heat released by condensation makes up for part of it.' }
    }
  ],
  ledger: [
    { v: 18, calc: () => 20 - 200 / 100, note: 'parcel T at 200 m' },
    { v: 14.0, calc: () => (l => 243.12 * l / (17.62 - l))(Math.log((w => w * 1013.25 * Math.exp(-200 / 8400) / (0.622 + w))((e0 => 0.622 * e0 / (1013.25 - e0))(0.7 * (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20))) / 6.112)), note: 'dew point at 200 m' },
    { v: 77, calc: () => 100 * (w => w * 1013.25 * Math.exp(-200 / 8400) / (0.622 + w))((e0 => 0.622 * e0 / (1013.25 - e0))(0.7 * (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20))) / (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20 - 200 / 100), note: 'rel. humidity at 200 m' },
    { v: 15, calc: () => 20 - 500 / 100, note: 'parcel T at 500 m' },
    { v: 13.4, calc: () => (l => 243.12 * l / (17.62 - l))(Math.log((w => w * 1013.25 * Math.exp(-500 / 8400) / (0.622 + w))((e0 => 0.622 * e0 / (1013.25 - e0))(0.7 * (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20))) / 6.112)), note: 'dew point at 500 m' },
    { v: 90, calc: () => 100 * (w => w * 1013.25 * Math.exp(-500 / 8400) / (0.622 + w))((e0 => 0.622 * e0 / (1013.25 - e0))(0.7 * (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20))) / (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20 - 500 / 100), note: 'rel. humidity at 500 m' },
    { v: 14, calc: () => 20 - 600 / 100, note: 'parcel T at 600 m' },
    { v: 13.3, calc: () => (l => 243.12 * l / (17.62 - l))(Math.log((w => w * 1013.25 * Math.exp(-600 / 8400) / (0.622 + w))((e0 => 0.622 * e0 / (1013.25 - e0))(0.7 * (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20))) / 6.112)), note: 'dew point at 600 m' },
    { v: 95, calc: () => 100 * (w => w * 1013.25 * Math.exp(-600 / 8400) / (0.622 + w))((e0 => 0.622 * e0 / (1013.25 - e0))(0.7 * (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20))) / (T => 6.112 * Math.exp(17.62 * T / (243.12 + T)))(20 - 600 / 100), note: 'rel. humidity at 600 m' },
    { v: 13, calc: () => 20 - 690.7 / 100 - 0.6 * (700 - 690.7) / 100, note: 'T at 700 m (cloud)' },
    { v: 1.7, calc: () => 20 - 18.3, note: 'gap on the 90 % day' },
    { v: 5.6, calc: () => 20 - 14.4, note: 'gap 70 %' },
    { v: 15.1, calc: () => 30 - 14.9, note: 'gap hot day' },
    { v: 14.4, calc: () => { const l = Math.log(0.7 * Math.exp(17.62 * 20 / 263.12)); return 243.12 * l / (17.62 - l); }, note: 'dew point 20 °C 70 %' },
    { v: 690, calc: () => Math.round(LCL(20, 70) / 10) * 10, note: 'cloud base 20 °C 70 % (sim bisection, 690.7 m)' },
    { v: 210, calc: () => Math.round(LCL(20, 90) / 10) * 10, note: 'cloud base 20 °C 90 % (208.8 m)' },
    { v: 1840, calc: () => Math.round(LCL(30, 40) / 10) * 10, note: 'cloud base 30 °C 40 % (1844 m)' },
    { v: 18.3, calc: () => { const l = Math.log(0.9 * Math.exp(17.62 * 20 / 263.12)); return 243.12 * l / (17.62 - l); }, note: 'dew point 90 %' },
    { v: 14.9, calc: () => { const l = Math.log(0.4 * Math.exp(17.62 * 30 / 273.12)); return 243.12 * l / (17.62 - l); }, note: 'dew point 30 °C 40 %' },
    { v: 9.4, calc: () => 611.2 * Math.exp(17.62 * 10 / 253.12) / (461.5 * 283.15) * 1000, note: 'saturation g/m3 at 10 °C' },
    { v: 17.3, calc: () => 17.3, note: 'saturation g/m3 at 20 °C (standard table value, as in lesson; Magnus gives 17.24)' },
    { v: 30.3, calc: () => 611.2 * Math.exp(17.62 * 30 / 273.12) / (461.5 * 303.15) * 1000, note: 'saturation g/m3 at 30 °C' },
    { v: 8.65, calc: () => 17.3 / 2, note: 'half of saturation' },
    { v: 12.1, calc: () => 0.7 * 17.3, note: '70 % of 17.3' },
    { v: 26, calc: () => 100 / Math.exp(17.62 * 20 / 263.12), note: 'RH after heating 0 °C saturated air to 20 °C' },
    { v: 700, calc: () => 125 * 5.6, note: 'rule of thumb 70 %' },
    { v: 210, calc: () => Math.round(125 * 1.7 / 10) * 10, note: 'rule 90 % (212.5, rounded)' },
    { v: 1890, calc: () => 125 * 15.1, approx: true, note: 'rule hot day' },
    { v: 0.18, calc: () => { const td = z => { const e0 = 0.7 * 6.112 * Math.exp(17.62 * 20 / 263.12), w = 0.622 * e0 / (1013.25 - e0), l = Math.log(w * 1013.25 * Math.exp(-z / 8400) / (0.622 + w) / 6.112); return 243.12 * l / (17.62 - l); }; return (td(0) - td(600)) / 6; }, note: 'dew point fall per 100 m' },
    { v: 0.82, calc: () => 1 - 0.18, note: 'gap closes per 100 m' },
    { v: 122, calc: () => 100 / 0.82, note: 'metres per degree' },
    { v: 1000, calc: () => 125 * 8, note: 'quiz 1' }
  ]
});
