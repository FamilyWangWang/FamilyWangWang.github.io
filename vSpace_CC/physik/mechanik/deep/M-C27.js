/* M-C27 · Wissen: Strohhalm und Saugpumpe / 吸管与抽水泵 / Straw and suction pump */
Lab.deep({
  id: 'M-C27',
  lead: {
    de: 'Wasser wird nie „hochgesaugt“. Wer saugt oder pumpt, senkt nur den Druck oben im Rohr – hochgedrückt wird das Wasser vom [[luftdruck]], der unten auf die Wasserfläche wirkt. Weil der Luftdruck begrenzt ist, schafft er nur eine begrenzte Höhe: etwa **10,3 m**.',
    zh: '水从来不是被“吸”上去的。吸或抽只是降低管子上端的压强——把水压上去的是作用在下方水面上的[[luftdruck]]。大气压是有限的，所以它只能把水压到有限的高度：约 **10.3 m**。',
    en: 'Water is never "sucked up". Whoever sucks or pumps only lowers the pressure at the top of the tube – the water is pushed up by the [[luftdruck]] acting on the water surface below. Because air pressure is limited, it can only push water up to a limited height: about **10.3 m**.'
  },
  seen: {
    de: `Im Labor hast du den Regler für den **Unterdruck** (in hPa) und für die **Höhe über dem Wasserspiegel** (in m) benutzt. Das Rohr stand im Wasser; die blaue Säule zeigte, wie hoch das Wasser steigt, und eine Marke bei 10,33 m zeigte die Grenze.

Zuerst die Vorhersage: Ein Rohr ist 12 m hoch, oben ist die Luft fast ganz abgepumpt (1010 hPa Unterdruck). Das Wasser steigt nur bis **10,30 m** – nicht bis ganz oben.

Dann der Strohhalm mit 1 m Höhe. Das Labor zeigt „Das Wasser steigt bis … m“ und sagt, ob es oben ankommt. Die Anzeige hört bei der Höhe des Halms auf: Ist der Halm voll, steht dort seine Höhe, nicht die größere Steighöhe, die der Unterdruck rechnerisch erlaubt.

<table><tr><th>Unterdruck</th><th>Anzeige im Labor</th><th>Rechnerisch möglich</th></tr><tr><td>90 hPa</td><td>0,92 m – kommt oben nicht an</td><td>0,92 m</td></tr><tr><td>100 hPa</td><td>1,00 m – kommt oben an</td><td>1,02 m</td></tr></table>

Zum Schluss die Saugpumpe mit 1010 hPa Unterdruck: Bei 10 m Höhe zeigt das Labor 10,00 m und „kommt oben an“ (möglich wären 10,30 m). Bei 10,5 m zeigt es 10,30 m und „kommt oben nicht an“: Mehr geht nicht. Die orange Marke bei 10,33 m ist die Grenze für den vollen Luftdruck von 1013 hPa; das Labor rechnet die Steighöhe aber mit dem eingestellten Unterdruck, daher 10,30 m.`,
    zh: `在实验里你用了**负压**（单位 hPa）和**高出水面的高度**（单位 m）两个调节器。管子立在水里；蓝色水柱表示水升到多高，10.33 m 处的标记表示极限。

先是预测：一根管高 12 m，顶部的空气几乎被全部抽走（负压 1010 hPa）。水只升到 **10.30 m**——不会升到顶。

然后是 1 m 高的吸管。实验显示“水升到 … m”，并说明水能否到达顶端。显示的数值最多到吸管的高度：吸管灌满时，显示的是吸管的高度，而不是负压按计算所允许的更大高度。

<table><tr><th>负压</th><th>实验中的显示</th><th>计算所允许的高度</th></tr><tr><td>90 hPa</td><td>0.92 m——到不了顶端</td><td>0.92 m</td></tr><tr><td>100 hPa</td><td>1.00 m——能到达顶端</td><td>1.02 m</td></tr></table>

最后是负压 1010 hPa 的抽水泵：高度 10 m 时，实验显示 10.00 m，并提示“能到达顶端”（按计算可达 10.30 m）。高度 10.5 m 时显示 10.30 m 和“到不了顶端”：再高就不行了。橙色的 10.33 m 标记是 1013 hPa 完整大气压对应的极限；实验按设定的负压计算升高高度，所以是 10.30 m。`,
    en: `In the lab you used the controls for the **pressure drop** (in hPa) and for the **height above the water surface** (in m). The tube stood in the water; the blue column showed how high the water rises, and a mark at 10.33 m showed the limit.

First the prediction: a pipe is 12 m high, the air at the top is almost completely pumped out (1010 hPa pressure drop). The water rises only to **10.30 m** – not all the way up.

Then the straw, 1 m high. The lab shows "The water rises to … m" and says whether it reaches the top. The reading stops at the height of the straw: when the straw is full, it shows the straw's height, not the larger height the pressure drop would allow by calculation.

<table><tr><th>pressure drop</th><th>lab display</th><th>possible by calculation</th></tr><tr><td>90 hPa</td><td>0.92 m – does not reach the top</td><td>0.92 m</td></tr><tr><td>100 hPa</td><td>1.00 m – reaches the top</td><td>1.02 m</td></tr></table>

Finally the suction pump with 1010 hPa pressure drop: at 10 m height the lab shows 10.00 m and "reaches the top" (10.30 m would be possible). At 10.5 m it shows 10.30 m and "does not reach the top": no more is possible. The orange mark at 10.33 m is the limit for the full air pressure of 1013 hPa; the lab calculates the rise from the pressure drop you set, hence 10.30 m.`
  },
  why: {
    de: `Auf der Wasserfläche im Glas oder Brunnen lastet die ganze Luft darüber: etwa 1013 hPa. Oben im Rohr ist der Druck kleiner, solange du saugst. Dieser **Druckunterschied** schiebt das Wasser nach oben, so wie ein Kolben, der von unten stärker gedrückt wird als von oben.

Das Wasser steigt, bis seine eigene Gewichtskraft den Druckunterschied ausgleicht. Dafür brauchst du den [[schweredruck]] einer Wassersäule: Je höher die Säule, desto größer der Druck an ihrem Fuß. Jeder Meter Wasser trägt etwa 98,1 hPa bei. Steigt das Wasser 1 m, ist der Unterschied „verbraucht“, den 98,1 hPa Unterdruck liefern.

Es gibt also eine Obergrenze: Mehr als der volle Luftdruck lässt sich nicht ausnutzen. Selbst wenn die Pumpe oben fast alle Luft entfernt, steht dem Außendruck von 1013 hPa praktisch kein Druck mehr gegenüber, und die Grenze liegt bei 1013 hPa : 98,1 hPa je Meter ≈ **10,33 m**. Deine Pumpe mit 1010 hPa kam auf 10,30 m. Darüber bleibt im Rohr ein fast luftleerer Raum.

Das gilt für Wasser bei Zimmertemperatur und normalen Luftdruck von 1013 hPa. In Wirklichkeit liegt die Grenze etwas tiefer: Im „leeren“ Raum über dem Wasser verdampft ein wenig Wasser und erzeugt dort bei 20 °C noch etwa 23 hPa Dampfdruck. Dieser Druck drückt von oben dagegen, sodass nur etwa 990 hPa übrig bleiben: 990 hPa : 98,1 hPa je Meter ≈ 10,1 m. Das Labor rechnet ohne Dampfdruck.

Bei einem Strohhalm bist du deutlich schwächer als eine Pumpe: Mit dem Mund erzeugt man nur etwa 100 hPa Unterdruck, und das reicht für rund einen Meter.`,
    zh: `杯子或水井里的水面上承受着上方整个空气层的压力：约 1013 hPa。只要你在吸，管子上端的压强就更小。这个**压强差**把水向上推，就像一个活塞下面被推得比上面更用力。

水一直升到它自己的重力把这个压强差平衡掉为止。这需要用到水柱的[[schweredruck]]：水柱越高，底部的压强越大。每一米水柱贡献约 98.1 hPa。水升高 1 m，就用掉了 98.1 hPa 负压所能提供的压强差。

所以存在上限：最多只能利用全部的大气压。即使泵把上端的空气几乎全部抽走，1013 hPa 的外部压强对面也几乎没有压强了，极限就是 1013 hPa ÷ 每米 98.1 hPa ≈ **10.33 m**。你的 1010 hPa 的泵达到 10.30 m。再往上，管子里是一段几乎没有空气的空间。

这适用于室温下的水和 1013 hPa 的正常大气压。实际的极限略低一些：水面上方的“空”空间里会有少量水蒸发，20 °C 时产生约 23 hPa 的蒸气压。这个压强从上方顶回去，只剩下约 990 hPa：990 hPa ÷ 每米 98.1 hPa ≈ 10.1 m。实验没有考虑蒸气压。

用吸管时你比泵弱得多：用嘴大约只能产生 100 hPa 的负压，这大约够升 1 m。`,
    en: `The whole air above presses on the water surface in the glass or well: about 1013 hPa. At the top of the tube the pressure is lower while you suck. This **pressure difference** pushes the water up, like a piston that is pushed harder from below than from above.

The water rises until its own weight balances the pressure difference. For that you need the [[schweredruck]] of a water column: the higher the column, the greater the pressure at its foot. Every metre of water contributes about 98.1 hPa. When the water has risen 1 m, the difference that 98.1 hPa of pressure drop provides is used up.

So there is an upper limit: you can never use more than the full air pressure. Even if the pump removes almost all the air at the top, there is practically no pressure left to oppose the outside 1013 hPa, and the limit is 1013 hPa : 98.1 hPa per metre ≈ **10.33 m**. Your pump with 1010 hPa reached 10.30 m. Above that, the tube holds an almost air-free space.

This applies to water at room temperature and a normal air pressure of 1013 hPa. In reality the limit is a little lower: in the "empty" space above the water a little water evaporates and at 20 °C creates about 23 hPa of vapour pressure. This pressure pushes back from above, so only about 990 hPa remain: 990 hPa : 98.1 hPa per metre ≈ 10.1 m. The lab calculates without vapour pressure.

With a straw you are much weaker than a pump: the mouth produces only about 100 hPa of pressure drop, which is enough for roughly one metre.`
  },
  formula: {
    intro: {
      de: 'Der Druck einer Wassersäule ist Dichte mal Fallbeschleunigung mal Höhe. Setzt man ihn gleich dem Unterdruck, bekommt man die Steighöhe.',
      zh: '水柱的压强等于密度乘重力加速度再乘高度。让它等于负压，就得到水能升的高度。',
      en: 'The pressure of a water column is density times gravitational acceleration times height. Setting it equal to the pressure drop gives the height the water can rise.'
    },
    eq: 'h = Δp / (ρ · g)',
    read: {
      de: 'Höhe gleich Unterdruck geteilt durch Dichte mal Fallbeschleunigung.',
      zh: '高度等于负压除以（密度乘重力加速度）。',
      en: 'height equals pressure drop divided by density times gravitational acceleration.'
    },
    symbols: [
      ['h', { de: 'Höhe, bis zu der das Wasser steigt, in m', zh: '水升到的高度，单位 m', en: 'height to which the water rises, in m' }],
      ['Δp', { de: 'Unterdruck (Druckunterschied) in Pa; 1 hPa = 100 Pa', zh: '负压（压强差），单位 Pa；1 hPa = 100 Pa', en: 'pressure drop (pressure difference) in Pa; 1 hPa = 100 Pa' }],
      ['ρ', { de: '[[dichte]] des Wassers: 1000 kg/m³', zh: '水的[[dichte]]：1000 kg/m³', en: '[[dichte]] of water: 1000 kg/m³' }],
      ['g', { de: 'Fallbeschleunigung: 9,81 N/kg', zh: '重力加速度：9.81 N/kg', en: 'gravitational acceleration: 9.81 N/kg' }]
    ],
    example: {
      de: `**Ein Meter Wasser:** ρ · g · h = 1000 · 9,81 · 1 = 9810 Pa = **98,1 hPa**.

**Strohhalm mit 100 hPa:** 100 hPa = 10 000 Pa. h = 10 000 : 9810 ≈ **1,02 m**. Mit 90 hPa: 9000 : 9810 ≈ **0,92 m** – für den 1 m hohen Halm zu wenig.

**Pumpe mit 1010 hPa:** 1010 hPa = 101 000 Pa. h = 101 000 : 9810 ≈ **10,30 m**.

**Umgekehrt:** Für 10 m braucht man 10 · 98,1 = 981 hPa Unterdruck, für 10,5 m wären es 1030 hPa. Das ist mehr als die 1013 hPa Luftdruck, also unmöglich.`,
      zh: `**一米水柱：**ρ · g · h = 1000 · 9.81 · 1 = 9810 Pa = **98.1 hPa**。

**负压 100 hPa 的吸管：**100 hPa = 10 000 Pa。h = 10 000 ÷ 9810 ≈ **1.02 m**。负压 90 hPa 时：9000 ÷ 9810 ≈ **0.92 m**——对 1 m 高的吸管不够。

**负压 1010 hPa 的泵：**1010 hPa = 101 000 Pa。h = 101 000 ÷ 9810 ≈ **10.30 m**。

**反过来：**升 10 m 需要 10 · 98.1 = 981 hPa 的负压，升 10.5 m 则需要 1030 hPa。这比 1013 hPa 的大气压还大，所以不可能。`,
      en: `**One metre of water:** ρ · g · h = 1000 · 9.81 · 1 = 9810 Pa = **98.1 hPa**.

**Straw with 100 hPa:** 100 hPa = 10,000 Pa. h = 10,000 : 9810 ≈ **1.02 m**. With 90 hPa: 9000 : 9810 ≈ **0.92 m** – too little for the 1 m straw.

**Pump with 1010 hPa:** 1010 hPa = 101,000 Pa. h = 101,000 : 9810 ≈ **10.30 m**.

**The other way round:** for 10 m you need 10 · 98.1 = 981 hPa of pressure drop, for 10.5 m it would be 1030 hPa. That is more than the 1013 hPa of air pressure, so impossible.`
    },
    deeper: {
      de: 'Wie hoch geht es mit Quecksilber? Es ist 13,6-mal so dicht wie Wasser, also reicht dieselbe Druckdifferenz nur 1 / 13,6 so hoch: 10,33 m : 13,6 ≈ 0,76 m. Torricelli füllte ein Rohr mit Quecksilber und stellte es umgekehrt in eine Schale: Die Säule sank auf etwa 76 cm, darüber blieb ein fast leerer Raum. Daher kommt die alte Druckeinheit „mm Hg“.',
      zh: '用水银能升多高？水银的密度是水的 13.6 倍，所以同样的压强差只能把它推到 1 / 13.6 的高度：10.33 m ÷ 13.6 ≈ 0.76 m。托里拆利把一根管灌满水银，倒扣在水银槽里：水银柱降到约 76 cm，上面留下几乎空的空间。旧的压强单位“mm Hg”就由此而来。',
      en: 'How high does it go with mercury? It is 13.6 times as dense as water, so the same pressure difference pushes it only 1 / 13.6 as high: 10.33 m : 13.6 ≈ 0.76 m. Torricelli filled a tube with mercury and stood it upside down in a dish: the column dropped to about 76 cm, leaving an almost empty space above. This is where the old pressure unit "mm Hg" comes from.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Pumpe saugt das Wasser mit einer Saugkraft hoch.“', zh: '“泵靠吸力把水吸上来。”', en: '"The pump sucks the water up with a sucking force."' },
      fix: {
        de: 'Es gibt keine Saugkraft. Die Pumpe senkt nur den Druck oben; die Kraft, die das Wasser hebt, kommt vom Luftdruck auf der Wasserfläche unten. Das Wasser wird geschoben, nicht gezogen.',
        zh: '并不存在吸力。泵只是降低上端的压强；把水抬起来的力来自下方水面上的大气压。水是被推上去的，不是被拉上去的。',
        en: 'There is no sucking force. The pump only lowers the pressure at the top; the force that lifts the water comes from the air pressure on the water surface below. The water is pushed, not pulled.'
      }
    },
    {
      claim: { de: '„Mit einer stärkeren Pumpe geht es auch 15 m hoch.“', zh: '“换一台更强的泵，15 m 也能抽上来。”', en: '"With a stronger pump it also works for 15 m."' },
      fix: {
        de: 'Die Grenze liegt nicht an der Pumpe, sondern am Luftdruck: Mehr als der volle Außendruck von 1013 hPa lässt sich nicht ausnutzen. Eine Pumpe, die 1010 hPa Unterdruck erzeugt, ist schon fast an der Grenze. Mehr als etwa 10,3 m gehen nicht – wie stark die Pumpe auch ist.',
        zh: '极限不在泵，而在大气压：1013 hPa 的外部压强不可能被多用。能产生 1010 hPa 负压的泵已经接近极限。不管泵多强，都不可能超过约 10.3 m。',
        en: 'The limit is not the pump but the air pressure: more than the full outside pressure of 1013 hPa cannot be used. A pump that makes 1010 hPa of pressure drop is already almost at the limit. Beyond about 10.3 m is impossible – however strong the pump.'
      }
    },
    {
      claim: { de: '„Bei 90 hPa fehlt nur ein bisschen – das Wasser kommt trotzdem oben an.“', zh: '“90 hPa 只差一点点——水还是能到顶。”', en: '"At 90 hPa only a little is missing – the water still arrives."' },
      fix: {
        de: 'Entweder reicht der Unterdruck für die Höhe oder nicht. Bei 90 hPa steigt das Wasser nur bis 0,92 m, der Halm ist 1 m lang. Die letzten 8 cm bleiben leer; wer nicht genug Unterdruck erzeugt, bekommt nichts zu trinken.',
        zh: '负压要么够这个高度，要么不够。90 hPa 时水只升到 0.92 m，吸管长 1 m。最后 8 cm 是空的；负压不够的人喝不到水。',
        en: 'Either the pressure drop is enough for the height or it is not. At 90 hPa the water rises only to 0.92 m, and the straw is 1 m long. The last 8 cm stay empty; whoever does not produce enough pressure drop gets nothing to drink.'
      }
    },
    {
      claim: { de: '„Im Rohr oberhalb von 10,3 m steht trotzdem noch Wasser, nur dünner.“', zh: '“10.3 m 以上的管子里还有水，只是更稀。”', en: '"Above 10.3 m the tube still holds water, just thinner."' },
      fix: {
        de: 'Das Wasser steigt bis zu dieser Höhe und nicht höher; darüber ist das Rohr praktisch leer (nur etwas Wasserdampf). Die blaue Säule im Labor zeigt genau das: Sie endet bei 10,30 m, auch wenn das Rohr 12 m hoch ist.',
        zh: '水只升到这个高度，不会更高；再往上管子几乎是空的（只有一点水蒸气）。实验里的蓝色水柱正是这样：即使管高 12 m，它也终止在 10.30 m。',
        en: 'The water rises to that height and no higher; above it the tube is practically empty (only a little water vapour). The blue column in the lab shows exactly this: it ends at 10.30 m even if the tube is 12 m high.'
      }
    }
  ],
  life: {
    de: `**Strohhalm:** Beim Trinken weitest du den Brustkorb und senkst so den Druck im Mund. Der Luftdruck drückt das Getränk durch den Halm. Mit einem Loch im Halm oberhalb des Wasserspiegels funktioniert es nicht mehr: Dann strömt Luft nach, der Druckunterschied bricht zusammen.

**Brunnen:** Alte Handpumpen und manche Gartenpumpen saugen das Wasser an. Sie funktionieren nur, wenn der Wasserspiegel höchstens ein paar Meter tief liegt – in der Praxis weniger als die 10,3 m, weil keine Pumpe die Luft ganz abpumpen kann. Tiefe Brunnen brauchen eine Pumpe unten im Wasser, die das Wasser nach oben drückt.

**Quecksilberbarometer:** Eine Quecksilbersäule von etwa 76 cm hält dem Luftdruck das Gleichgewicht.

Wie sich der Luftdruck selbst ändert, wenn man hoch hinaufsteigt, untersuchst du in der nächsten Lektion: **Luftdruck in der Höhe: die Chipstüte**.`,
    zh: `**吸管：**喝饮料时你扩张胸腔，嘴里的压强随之降低。大气压把饮料压进吸管。吸管在水面以上有个洞就不行了：空气会从洞里进来，压强差就消失了。

**水井：**老式手压泵和一些花园泵靠“吸”水。只有水面不太深时才行——实际中小于 10.3 m，因为没有泵能把空气完全抽空。深井需要放在水下的泵，把水向上压。

**水银气压计：**约 76 cm 的水银柱与大气压平衡。

大气压本身在爬高时怎样变化，你将在下一课研究：**高处的气压：薯片袋**。`,
    en: `**Straw:** when drinking you widen your chest and so lower the pressure in your mouth. The air pressure pushes the drink through the straw. With a hole in the straw above the water level it no longer works: air flows in and the pressure difference collapses.

**Wells:** old hand pumps and some garden pumps suck the water up. They only work if the water level is not too deep – in practice less than 10.3 m, because no pump can remove the air completely. Deep wells need a pump down in the water that pushes the water up.

**Mercury barometer:** a mercury column of about 76 cm balances the air pressure.

How air pressure itself changes when you climb high is what you investigate in the next lesson: **Air pressure at altitude: the crisp packet**.`
  },
  quiz: [
    {
      q: { de: 'Wie viel Unterdruck braucht man mindestens, damit das Wasser in einem 5 m hohen senkrechten Rohr oben ankommt? (1 m Wassersäule ≙ 98,1 hPa)', zh: '要让水到达 5 m 高的竖直管顶端，至少需要多大的负压？（1 m 水柱 ≙ 98.1 hPa）', en: 'How much pressure drop is needed at least for the water to arrive at the top of a vertical pipe 5 m high? (1 m of water column ≙ 98.1 hPa)' },
      options: [
        { de: 'etwa 490 hPa', zh: '约 490 hPa', en: 'about 490 hPa' },
        { de: 'etwa 49 hPa', zh: '约 49 hPa', en: 'about 49 hPa' },
        { de: 'etwa 980 hPa', zh: '约 980 hPa', en: 'about 980 hPa' },
        { de: 'etwa 4900 hPa', zh: '约 4900 hPa', en: 'about 4900 hPa' }
      ],
      answer: 0,
      explain: { de: '5 m · 98,1 hPa/m = 490,5 hPa. 980 hPa wären für 10 m nötig; 4900 hPa gibt es gar nicht, denn der Luftdruck beträgt nur 1013 hPa.', zh: '5 m · 98.1 hPa/m = 490.5 hPa。980 hPa 是升 10 m 所需的；4900 hPa 根本不可能，因为大气压只有 1013 hPa。', en: '5 m · 98.1 hPa/m = 490.5 hPa. 980 hPa would be needed for 10 m; 4900 hPa is impossible, since air pressure is only 1013 hPa.' }
    },
    {
      q: { de: 'Ein Mund erzeugt höchstens etwa 100 hPa Unterdruck. Wie lang darf ein senkrechter Trinkhalm im Wasser dann höchstens sein, damit man noch trinken kann?', zh: '嘴最多能产生约 100 hPa 的负压。那么竖直插在水里的吸管最长是多少，才还能喝到水？', en: 'A mouth produces at most about 100 hPa of pressure drop. How long can a vertical straw in water then be at most for you to still drink?' },
      options: [
        { de: 'etwa 1 m', zh: '约 1 m', en: 'about 1 m' },
        { de: 'etwa 10 m', zh: '约 10 m', en: 'about 10 m' },
        { de: 'etwa 0,1 m', zh: '约 0.1 m', en: 'about 0.1 m' },
        { de: 'beliebig lang', zh: '任意长', en: 'any length' }
      ],
      answer: 0,
      explain: { de: '100 hPa : 98,1 hPa/m ≈ 1,02 m. Für 10 m wären etwa 981 hPa nötig, und „beliebig lang“ widerspricht der festen Obergrenze.', zh: '100 hPa ÷ 98.1 hPa/m ≈ 1.02 m。升 10 m 需要约 981 hPa；“任意长”与固定的上限矛盾。', en: '100 hPa : 98.1 hPa/m ≈ 1.02 m. For 10 m about 981 hPa would be needed, and "any length" contradicts the fixed upper limit.' }
    },
    {
      q: { de: 'Der Wasserspiegel in einem Brunnen liegt 15 m unter dem Brunnenrand. Eine Saugpumpe steht oben am Rand, das Rohr reicht bis ins Wasser (Wasser bei Zimmertemperatur, normaler Luftdruck). Was passiert?', zh: '一口井的水面在井口下方 15 m 处。抽水泵放在井口，管子伸到水里（室温的水，正常大气压）。会发生什么？', en: 'The water level in a well is 15 m below the rim. A suction pump stands at the rim, the pipe reaches down into the water (water at room temperature, normal air pressure). What happens?' },
      options: [
        { de: 'Das Wasser steigt höchstens bis etwa 10,3 m und kommt nicht oben an, wie stark die Pumpe auch ist.', zh: '水最多升到约 10.3 m，到不了井口，不管泵多强。', en: 'The water rises at most to about 10.3 m and does not arrive at the top, however strong the pump.' },
        { de: 'Das Wasser kommt an, wenn die Pumpe stark genug ist.', zh: '只要泵够强，水就能到井口。', en: 'The water arrives if the pump is strong enough.' },
        { de: 'Das Wasser kommt an, aber langsamer.', zh: '水能到井口，只是更慢。', en: 'The water arrives, but more slowly.' }
      ],
      answer: 0,
      explain: { de: 'Der Luftdruck von 1013 hPa begrenzt die Steighöhe auf etwa 10,3 m. Darum nimmt man für tiefe Brunnen Pumpen unten im Wasser.', zh: '1013 hPa 的大气压把升高高度限制在约 10.3 m。所以深井要用放在水下的泵。', en: 'The air pressure of 1013 hPa limits the rise to about 10.3 m. That is why pumps down in the water are used for deep wells.' }
    }
  ],
  ledger: [
    { v: 98.1, calc: () => 1000 * 9.81 * 1 / 100, note: '1 m water column in hPa' },
    { v: 9810, calc: () => 1000 * 9.81 * 1, note: '1 m water column in Pa' },
    { v: 10.3, calc: () => 1013 / 98.1, approx: true, note: 'max height from 1013 hPa (rounded)' },
    { v: 10.33, calc: () => 1013 / 98.1, note: 'max height from 1013 hPa (the lab mark)' },
    { v: 10.30, calc: () => 1010 * 100 / 9810, note: 'water height at 1010 hPa' },
    { v: 0.92, calc: () => 90 * 100 / 9810, note: 'water height at 90 hPa' },
    { v: 1.02, calc: () => 100 * 100 / 9810, note: 'water height at 100 hPa' },
    { v: 10000, calc: () => 100 * 100, note: '100 hPa in Pa' },
    { v: 9000, calc: () => 90 * 100, note: '90 hPa in Pa' },
    { v: 101000, calc: () => 1010 * 100, note: '1010 hPa in Pa' },
    { v: 981, calc: () => 10 * 98.1, note: 'pressure drop for 10 m' },
    { v: 1030, calc: () => 10.5 * 98.1, approx: true, note: 'pressure drop for 10.5 m (rounded)' },
    { v: 1.00, calc: () => Math.min(100 * 100 / 9810, 1), note: 'lab display at 100 hPa, straw 1 m (capped at straw height)' },
    { v: 10.00, calc: () => Math.min(1010 * 100 / 9810, 10), note: 'lab display at 1010 hPa, h = 10 m (capped)' },
    { v: 990, calc: () => 1013 - 23, note: 'air pressure minus vapour pressure at 20 °C (hPa)' },
    { v: 10.1, calc: () => (1013 - 23) / 98.1, approx: true, note: 'real limit with vapour pressure (rounded)' },
    { v: 8, calc: () => 100 - 92, note: 'missing cm at 90 hPa (1 m − 0.92 m)' },
    { v: 0.76, calc: () => 10.33 / 13.6, note: 'mercury column in m' },
    { v: 490.5, calc: () => 5 * 98.1, note: 'quiz 1: 5 m in hPa' }
  ]
});
