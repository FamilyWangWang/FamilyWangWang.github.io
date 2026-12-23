/* R-D18 · Wissen: Heterogene Katalyse im Autokatalysator / 汽车催化器中的多相催化 / Heterogeneous catalysis in the catalytic converter */
Lab.deep({
  id: 'R-D18',
  lead: {
    de: 'Bei der [[heterogene_katalyse|heterogenen Katalyse]] sind [[katalysator|Katalysator]] und reagierende Stoffe in verschiedenen Phasen. Im Autokatalysator reagieren Gase auf der Oberfläche von festem Platin: Dort werden sie festgehalten, umgebaut und wieder freigegeben. So läuft die Reaktion auf einem Weg mit kleinerer [[aktivierungsenergie|Aktivierungsenergie]].',
    zh: '在[[heterogene_katalyse]]中，[[katalysator]]和反应物处于不同的相。汽车催化器里，气体在固体铂的表面上反应：它们在那里被抓住、重新组合，再被放走。这样，反应走的是一条[[aktivierungsenergie]]较小的路径。',
    en: 'In [[heterogene_katalyse|heterogeneous catalysis]] the [[katalysator|catalyst]] and the reacting substances are in different phases. In a car’s catalytic converter gases react on the surface of solid platinum: there they are held, rearranged and released again. The reaction thus takes a path with a smaller [[aktivierungsenergie|activation energy]].'
  },
  seen: {
    de: `Im 3D-Labor lag eine Platte aus Platinatomen. Mit dem Regler **Schritt des Mechanismus** hast du die Oxidation von Kohlenstoffmonooxid, 2 CO + O₂ → 2 CO₂, in Bildern von 0 bis 4 verfolgt: Gase über der Oberfläche, beide gebunden, O₂ in zwei O-Atome gespalten, ein CO trifft auf ein O, schließlich verlässt CO₂ die Platte.

Dann stand der Regler auf Schritt 4, und du hast die Temperatur erhöht, in Stufen von 25 °C. Die Anzeige nennt den Anteil des CO, der umgesetzt wird. Bei 150 °C ist es nur 1 %, bei 225 °C sind es 22 %, bei 250 °C erstmals 50 %.

Danach hast du **Katalysator mit Blei vergiftet** eingeschaltet. In der 3D-Ansicht saßen nun dunkle Bleikugeln auf 26 der 45 Platinatome. Bei 250 °C wurden nur noch 2 % umgesetzt. Die Hälfte war erst bei 350 °C überschritten:

<table><tr><th>Temperatur</th><th>ohne Blei</th><th>mit Blei</th></tr><tr><td>225 °C</td><td>22 %</td><td>1 %</td></tr><tr><td>250 °C</td><td>50 %</td><td>2 %</td></tr><tr><td>300 °C</td><td>92 %</td><td>18 %</td></tr><tr><td>325 °C</td><td>98 %</td><td>44 %</td></tr><tr><td>350 °C</td><td>99 %</td><td>73 %</td></tr></table>

Im Diagramm sind das zwei S-förmige Kurven; die mit Blei liegt weiter rechts.`,
    zh: `3D 实验室里有一块由铂原子组成的板。你用滑块**机理的步骤**，一幅幅地跟踪了一氧化碳的氧化 2 CO + O₂ → 2 CO₂，编号从 0 到 4：气体在表面上方；两者被吸附；O₂ 分裂成两个 O 原子；一个 CO 碰上一个 O；最后 CO₂ 离开铂板。

然后滑块停在步骤 4，你以每档 25 °C 逐步升温。读数给出被转化的 CO 所占的比例。150 °C 时只有 1 %，225 °C 时是 22 %，250 °C 时第一次达到 50 %。

之后你打开了**催化剂被铅毒化**。3D 画面里，45 个铂原子中有 26 个上面坐着深色的铅球。250 °C 时只转化 2 %。到 350 °C 才超过一半：

<table><tr><th>温度</th><th>无铅</th><th>有铅</th></tr><tr><td>225 °C</td><td>22 %</td><td>1 %</td></tr><tr><td>250 °C</td><td>50 %</td><td>2 %</td></tr><tr><td>300 °C</td><td>92 %</td><td>18 %</td></tr><tr><td>325 °C</td><td>98 %</td><td>44 %</td></tr><tr><td>350 °C</td><td>99 %</td><td>73 %</td></tr></table>

在图表上，这是两条 S 形曲线；有铅的那条更靠右。`,
    en: `In the 3D lab there was a plate of platinum atoms. With the slider **Step of the mechanism** you followed the oxidation of carbon monoxide, 2 CO + O₂ → 2 CO₂, in pictures numbered 0 to 4: gases above the surface, both bound, O₂ split into two O atoms, a CO meets an O, and finally CO₂ leaves the plate.

Then the slider stood at step 4 and you raised the temperature in steps of 25 °C. The readout gives the share of the CO that is converted. At 150 °C it is only 1 %, at 225 °C it is 22 %, and at 250 °C it reaches 50 % for the first time.

After that you switched on **Catalyst poisoned with lead**. In the 3D view dark lead balls now sat on 26 of the 45 platinum atoms. At 250 °C only 2 % was converted. Half was not exceeded until 350 °C:

<table><tr><th>Temperature</th><th>without lead</th><th>with lead</th></tr><tr><td>225 °C</td><td>22 %</td><td>1 %</td></tr><tr><td>250 °C</td><td>50 %</td><td>2 %</td></tr><tr><td>300 °C</td><td>92 %</td><td>18 %</td></tr><tr><td>325 °C</td><td>98 %</td><td>44 %</td></tr><tr><td>350 °C</td><td>99 %</td><td>73 %</td></tr></table>

In the diagram these are two S-shaped curves; the one with lead lies further to the right.`
  },
  why: {
    de: `In der Gasphase müsste bei CO + O₂ die starke Bindung im O₂-Molekül erst aufgebrochen oder umgebaut werden. Das kostet viel Energie, deshalb reagiert ein CO-Luft-Gemisch bei Raumtemperatur praktisch nicht. Am Platin gibt es einen anderen Weg in mehreren kleinen Schritten:

<ul><li>**[[adsorption|Adsorption]]:** CO und O₂ binden an freie Platinatome, die **aktiven Zentren**.</li><li>**Spaltung:** O₂ zerfällt in zwei gebundene O-Atome. Die neuen Bindungen zum Platin liefern einen Ausgleich für die aufgebrochene O-O-Bindung.</li><li>**Oberflächenreaktion:** Benachbarte CO und O verbinden sich zu CO₂.</li><li>**Desorption:** CO₂ haftet nur schwach und verlässt die Oberfläche. Der Platz ist wieder frei.</li></ul>

Stell dir eine Werkbank vor: Teile werden eingespannt, zusammengebaut und abgenommen. Die Werkbank steht danach wieder bereit. So wird auch der Katalysator nicht verbraucht. Er ändert die Geschwindigkeit, aber nicht die Lage des Gleichgewichts.

Die Bindung muss dabei **mittelstark** sein. Zu schwach gebundene Teilchen bleiben nicht lange genug, zu stark gebundene geben den Platz nicht frei. In echten Katalysatoren sitzt CO bei tiefen Temperaturen sogar so fest, dass es dem Sauerstoff die Plätze nimmt.

**Temperatur:** Erst wenn genug Teilchen die Energiehürden überwinden, kommt der Kreislauf in Schwung. Deshalb gibt es eine **Anspringtemperatur**, hier als die Temperatur mit 50 % Umsatz gemeint. Die Oxidation gibt außerdem Wärme ab und heizt den angesprungenen Katalysator zusätzlich.

**Blei:** Es bindet so fest ans Platin, dass es praktisch nicht mehr weggeht. Weniger freie Zentren bedeuten weniger Reaktionen pro Sekunde. Im Modell braucht man deshalb eine höhere Temperatur, um dasselbe zu schaffen. Solche Stoffe heißen [[katalysatorgift|Katalysatorgifte]].

**Oberfläche:** Nur Atome an der Oberfläche können mitmachen. In echten Abgaskatalysatoren sitzen winzige Edelmetallteilchen auf einer sehr porösen Schicht, die einen Keramikkörper mit vielen Kanälen überzieht. Die große Fläche stammt vor allem von dieser porösen Trägerschicht.`,
    zh: `在气相中，CO 与 O₂ 反应需要先打断或改组 O₂ 分子里很强的键。这要消耗很多能量，所以 CO 与空气的混合气在室温下几乎不反应。在铂上则有另一条分成几个小步骤的路：

<ul><li>**[[adsorption]]：** CO 和 O₂ 结合到空闲的铂原子上，即**活性位点**。</li><li>**分裂：** O₂ 变成两个被束缚的 O 原子。新形成的铂-氧键补偿了被打断的 O-O 键。</li><li>**表面反应：** 相邻的 CO 和 O 结合成 CO₂。</li><li>**脱附：** CO₂ 只微弱地附着，离开表面。位点又空出来。</li></ul>

想象一张工作台：零件被夹住、组装、取走，之后工作台又可以使用。催化剂同样不会被消耗。它改变反应速率，但不改变平衡位置。

这种结合必须**强弱适中**。结合太弱的粒子停留时间不够，结合太强的则不肯让出位置。在真实的催化器里，低温时 CO 甚至结合得太牢，把氧气的位置占掉了。

**温度：** 只有足够多的粒子能越过能垒，循环才转得起来。所以有一个**起燃温度**，这里指转化率为 50 % 时的温度。氧化反应还放出热量，使已经起燃的催化器进一步升温。

**铅：** 它与铂结合得非常牢，几乎不再脱离。空闲位点少了，每秒发生的反应就少。因此在模型里，要达到同样的效果就需要更高的温度。这类物质叫作[[katalysatorgift]]。

**表面积：** 只有表面的原子能参与。在真实的尾气催化器中，极小的贵金属颗粒分布在一层多孔涂层上，这层涂层覆盖在有许多通道的陶瓷体上。巨大的表面积主要来自这层多孔载体。`,
    en: `In the gas phase, CO + O₂ would first need the strong bond in the O₂ molecule to be broken or rearranged. That costs a lot of energy, so a mixture of CO and air practically does not react at room temperature. On platinum there is another path in several small steps:

<ul><li>**[[adsorption|Adsorption]]:** CO and O₂ bind to free platinum atoms, the **active sites**.</li><li>**Splitting:** O₂ breaks into two bound O atoms. The new bonds to platinum make up for the broken O-O bond.</li><li>**Surface reaction:** neighbouring CO and O combine to CO₂.</li><li>**Desorption:** CO₂ sticks only weakly and leaves the surface. The site is free again.</li></ul>

Picture a workbench: parts are clamped, assembled and taken off, and then the bench is ready again. Likewise the catalyst is not used up. It changes the speed, but not the position of the equilibrium.

The binding must be of **medium strength**. Particles bound too weakly do not stay long enough, and those bound too strongly do not free the site. In real converters CO even sticks so firmly at low temperatures that it takes the sites away from the oxygen.

**Temperature:** only when enough particles get over the energy barriers does the cycle get going. So there is a **light-off temperature**, meant here as the temperature with 50 % conversion. The oxidation also releases heat and warms the converter further once it has lit off.

**Lead:** it binds so firmly to platinum that it practically never leaves. Fewer free sites mean fewer reactions per second. In the model you therefore need a higher temperature to achieve the same. Such substances are called [[katalysatorgift|catalyst poisons]].

**Surface:** only atoms at the surface can take part. In real exhaust converters tiny particles of precious metal sit on a very porous layer that coats a ceramic body with many channels. The large area comes mainly from this porous support layer.`
  },
  formula: {
    intro: {
      de: 'Das Labor rechnet den Umsatz mit einer **Modellkurve**, keinem Naturgesetz. Sie bildet nach, dass der Katalysator ziemlich plötzlich anspringt. T₅₀ ist die Temperatur, bei der die Hälfte umgesetzt wird: 250 °C ohne Blei, 330 °C mit Blei.',
      zh: '实验室用一条**模型曲线**计算转化率，它不是自然定律。它模拟催化器相当突然地起燃。T₅₀ 是转化一半时的温度：无铅时 250 °C，有铅时 330 °C。',
      en: 'The lab calculates the conversion with a **model curve**, not a law of nature. It imitates the fact that the converter lights off fairly suddenly. T₅₀ is the temperature at which half is converted: 250 °C without lead, 330 °C with lead.'
    },
    eq: 'X(T) = 1 / (1 + e^(−(T − T₅₀) / 20 K))',
    read: {
      de: 'X von T gleich 1 durch die Summe aus 1 und e hoch minus Klammer T minus T fünfzig durch 20 Kelvin.',
      zh: 'X(T) 等于 1 除以（1 加 e 的负（T 减 T₅₀）除以 20 K 次方）。',
      en: 'X of T equals 1 over 1 plus e to the power of minus (T minus T fifty) over 20 kelvin.'
    },
    symbols: [
      ['X', { de: 'Umsatz: Anteil des umgesetzten CO (0 bis 1)', zh: '转化率：被转化的 CO 所占比例（0 到 1）', en: 'conversion: share of CO converted (0 to 1)' }],
      ['T', { de: 'Temperatur des Katalysators in °C', zh: '催化器温度，单位 °C', en: 'temperature of the converter in °C' }],
      ['T₅₀', { de: 'Temperatur mit 50 % Umsatz', zh: '转化率 50 % 时的温度', en: 'temperature with 50 % conversion' }],
      ['20 K', { de: 'legt fest, wie steil die Kurve ansteigt', zh: '决定曲线上升得多陡', en: 'sets how steeply the curve rises' }]
    ],
    example: {
      de: `Ohne Blei bei 225 °C: (225 − 250) / 20 = −1,25. Also X = 1 / (1 + e^1,25) = 1 / (1 + 3,49) ≈ **22 %**.

Mit Blei bei 325 °C: (325 − 330) / 20 = −0,25. Also X = 1 / (1 + e^0,25) = 1 / (1 + 1,28) ≈ **44 %**.

Mit Blei bei 350 °C: (350 − 330) / 20 = 1. Also X = 1 / (1 + e^(−1)) = 1 / (1 + 0,37) ≈ **73 %**.

Das Blei verschiebt die Anspringtemperatur um 330 °C − 250 °C = **80 K**.`,
      zh: `无铅，225 °C：(225 − 250) / 20 = −1.25。所以 X = 1 / (1 + e^1.25) = 1 / (1 + 3.49) ≈ **22 %**。

有铅，325 °C：(325 − 330) / 20 = −0.25。所以 X = 1 / (1 + e^0.25) = 1 / (1 + 1.28) ≈ **44 %**。

有铅，350 °C：(350 − 330) / 20 = 1。所以 X = 1 / (1 + e^(−1)) = 1 / (1 + 0.37) ≈ **73 %**。

铅使起燃温度移动了 330 °C − 250 °C = **80 K**。`,
      en: `Without lead at 225 °C: (225 − 250) / 20 = −1.25. So X = 1 / (1 + e^1.25) = 1 / (1 + 3.49) ≈ **22 %**.

With lead at 325 °C: (325 − 330) / 20 = −0.25. So X = 1 / (1 + e^0.25) = 1 / (1 + 1.28) ≈ **44 %**.

With lead at 350 °C: (350 − 330) / 20 = 1. So X = 1 / (1 + e^(−1)) = 1 / (1 + 0.37) ≈ **73 %**.

Lead shifts the light-off temperature by 330 °C − 250 °C = **80 K**.`
    },
    deeper: {
      de: 'Umgestellt nach der Temperatur: T = T₅₀ + 20 K · ln(X / (1 − X)). Für 90 % Umsatz ohne Blei: T = 250 °C + 20 K · ln 9 ≈ 294 °C. Mit dem Temperaturregler (Stufen von 25 °C) siehst du deshalb erst bei 300 °C mehr als 90 %, nämlich 92 %.',
      zh: '对温度解方程：T = T₅₀ + 20 K · ln(X / (1 − X))。无铅时要达到 90 % 转化率：T = 250 °C + 20 K · ln 9 ≈ 294 °C。温度滑块每档 25 °C，所以要到 300 °C 才看到超过 90 %，即 92 %。',
      en: 'Solved for the temperature: T = T₅₀ + 20 K · ln(X / (1 − X)). For 90 % conversion without lead: T = 250 °C + 20 K · ln 9 ≈ 294 °C. With the temperature slider (steps of 25 °C) you therefore first see more than 90 % at 300 °C, namely 92 %.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Katalysator macht bei der Reaktion nicht mit.“', zh: '“催化剂根本不参与反应。”', en: '"A catalyst takes no part in the reaction."' },
      fix: {
        de: 'Er nimmt sehr wohl teil: CO und O binden am Platin, und Bindungen entstehen und lösen sich wieder. Am Ende eines Durchlaufs ist das Zentrum aber wieder frei, deshalb wird er insgesamt nicht verbraucht.',
        zh: '它确实参与：CO 和 O 结合在铂上，键形成又断开。但每一轮结束时位点又空出来，所以总体上它不被消耗。',
        en: 'It does take part: CO and O bind to platinum, and bonds form and break again. At the end of each cycle, however, the site is free again, so overall it is not used up.'
      }
    },
    {
      claim: { de: '„Mit Katalysator entsteht am Ende mehr CO₂, als das Gleichgewicht erlaubt.“', zh: '“有了催化剂，最终能得到超过平衡允许量的 CO₂。”', en: '"With a catalyst you end up with more CO₂ than the equilibrium allows."' },
      fix: {
        de: 'Ein Katalysator beschleunigt Hin- und Rückreaktion gleichermaßen. Er sorgt nur dafür, dass das Gleichgewicht schneller erreicht wird, verschiebt es aber nicht.',
        zh: '催化剂同等程度地加快正反应和逆反应。它只是让平衡更快达到，并不使平衡移动。',
        en: 'A catalyst speeds up the forward and reverse reaction alike. It only makes equilibrium arrive faster; it does not shift it.'
      }
    },
    {
      claim: { de: '„Der Autokatalysator filtert die Schadstoffe nur heraus.“', zh: '“汽车催化器只是把污染物过滤掉。”', en: '"The catalytic converter just filters out the pollutants."' },
      fix: {
        de: 'Er sammelt die Schadstoffe nicht wie ein Filter, sondern wandelt sie um: CO wird zu CO₂. Die umgesetzten Moleküle haften nur kurz an der Oberfläche.',
        zh: '它不像过滤器那样把污染物积攒起来，而是把它们转化：CO 变成 CO₂。参加反应的分子只是短暂地附着在表面上。',
        en: 'It does not collect the pollutants like a filter; it converts them: CO becomes CO₂. The reacting molecules only stick to the surface for a short time.'
      }
    },
    {
      claim: { de: '„Das Blei verbraucht sich, dann arbeitet der Katalysator wieder wie vorher.“', zh: '“铅会消耗掉，然后催化器又像以前一样工作。”', en: '"The lead gets used up, and then the converter works as before."' },
      fix: {
        de: 'Blei bleibt auf dem Platin sitzen und besetzt Zentren praktisch dauerhaft. Auch nach dem Tanken von bleifreiem Benzin erholt sich ein stark vergifteter Katalysator kaum.',
        zh: '铅停留在铂上，几乎永久占据位点。即使之后改加无铅汽油，严重中毒的催化器也很难恢复。',
        en: 'Lead stays on the platinum and occupies sites practically permanently. Even after refuelling with unleaded petrol, a badly poisoned converter hardly recovers.'
      }
    }
  ],
  life: {
    de: `**Auto:** Ein Dreiwegekatalysator wandelt CO, unverbrannte Kohlenwasserstoffe und Stickoxide um. Damit das für alle drei gut klappt, regelt die Motorsteuerung mithilfe der Lambdasonde das Verhältnis von Luft zu Kraftstoff sehr genau. Nach einem Kaltstart ist der Katalysator noch nicht angesprungen; kurze Fahrten sind deshalb besonders ungünstig. Weil Blei ihn vergiftet, darf man nur bleifrei tanken.

**Industrie:** Beim Haber-Bosch-Verfahren entsteht Ammoniak aus Stickstoff und Wasserstoff an festem Eisenkatalysator. Bei der Fetthärtung lagert sich Wasserstoff an Pflanzenöle an, meist an Nickel.

Im nächsten Thema, **Autokatalyse: eine Reaktion beschleunigt sich selbst**, siehst du einen Fall, in dem ein Produkt selbst der Katalysator ist.`,
    zh: `**汽车：** 三元催化器转化 CO、未燃烧的碳氢化合物和氮氧化物。为了让三者都能很好地转化，发动机控制系统借助氧传感器（λ 传感器）非常精确地调节空气与燃料的比例。冷启动后催化器尚未起燃，所以短途行驶特别不利。由于铅会使它中毒，只能加无铅汽油。

**工业：** 在哈伯-博施法中，氮气和氢气在固体铁催化剂上生成氨。在油脂氢化中，氢加到植物油上，通常用镍催化。

在下一个主题**自催化：反应自我加速**里，你会看到产物本身就是催化剂的情形。`,
    en: `**Cars:** a three-way catalytic converter converts CO, unburnt hydrocarbons and nitrogen oxides. So that this works well for all three, the engine control uses the lambda sensor to regulate the ratio of air to fuel very precisely. After a cold start the converter has not yet lit off, so short trips are particularly unfavourable. Because lead poisons it, only unleaded petrol may be used.

**Industry:** in the Haber-Bosch process ammonia forms from nitrogen and hydrogen on a solid iron catalyst. In fat hardening, hydrogen adds to vegetable oils, usually on nickel.

In the next topic, **Autocatalysis: a reaction speeds itself up**, you will see a case where a product is itself the catalyst.`
  },
  quiz: [
    {
      q: { de: 'Modellkurve mit T₅₀ = 250 °C (ohne Blei): Wie groß ist der Umsatz bei 270 °C?', zh: '模型曲线，T₅₀ = 250 °C（无铅）：270 °C 时转化率是多少？', en: 'Model curve with T₅₀ = 250 °C (no lead): what is the conversion at 270 °C?' },
      options: [
        { de: 'etwa 73 %', zh: '约 73 %', en: 'about 73 %' },
        { de: 'etwa 50 %', zh: '约 50 %', en: 'about 50 %' },
        { de: 'etwa 27 %', zh: '约 27 %', en: 'about 27 %' },
        { de: '100 %', zh: '100 %', en: '100 %' }
      ],
      answer: 0,
      explain: { de: '(270 − 250) / 20 = 1, also X = 1 / (1 + e^(−1)) ≈ 73 %. 27 % wäre der Wert 20 K unter T₅₀.', zh: '(270 − 250) / 20 = 1，所以 X = 1 / (1 + e^(−1)) ≈ 73 %。27 % 是比 T₅₀ 低 20 K 时的值。', en: '(270 − 250) / 20 = 1, so X = 1 / (1 + e^(−1)) ≈ 73 %. 27 % would be the value 20 K below T₅₀.' }
    },
    {
      q: { de: 'Ein Stoff bindet so stark an Platin, dass er sich bei Betriebstemperatur nicht mehr löst. Welche Wirkung hat er?', zh: '一种物质与铂结合得极强，在工作温度下不再脱离。它有什么作用？', en: 'A substance binds to platinum so strongly that it no longer comes off at operating temperature. What effect does it have?' },
      options: [
        { de: 'Er blockiert aktive Zentren und wirkt als Katalysatorgift.', zh: '它堵塞活性位点，是一种催化剂毒物。', en: 'It blocks active sites and acts as a catalyst poison.' },
        { de: 'Er wirkt als besonders guter Katalysator, weil er fest haftet.', zh: '它附着牢固，因此是特别好的催化剂。', en: 'It is a particularly good catalyst because it sticks firmly.' },
        { de: 'Er verschiebt das Gleichgewicht zugunsten von CO₂.', zh: '它使平衡向 CO₂ 方向移动。', en: 'It shifts the equilibrium towards CO₂.' }
      ],
      answer: 0,
      explain: { de: 'Ein besetztes Zentrum steht für CO und O₂ nicht mehr zur Verfügung. Die Lage des Gleichgewichts ändert ein solcher Stoff auf der Oberfläche nicht.', zh: '被占据的位点不能再供 CO 和 O₂ 使用。表面上的这种物质并不改变平衡位置。', en: 'An occupied site is no longer available to CO and O₂. Such a substance on the surface does not change the position of the equilibrium.' }
    },
    {
      q: { de: 'Ein Platinwürfel wird in viele winzige Teilchen zerteilt, die Gesamtmasse bleibt gleich. Warum kann er nun mehr CO pro Sekunde umsetzen?', zh: '把一个铂立方体分成许多微小颗粒，总质量不变。为什么现在每秒能转化更多 CO？', en: 'A platinum cube is divided into many tiny particles, the total mass staying the same. Why can it now convert more CO per second?' },
      options: [
        { de: 'Mehr Atome liegen an der Oberfläche und dienen als aktive Zentren.', zh: '更多原子位于表面，充当活性位点。', en: 'More atoms are at the surface and serve as active sites.' },
        { de: 'Kleine Teilchen senken die Masse der Gasmoleküle.', zh: '小颗粒降低了气体分子的质量。', en: 'Small particles lower the mass of the gas molecules.' },
        { de: 'Beim Zerteilen entsteht zusätzliches Platin.', zh: '分割时产生了额外的铂。', en: 'Extra platinum is created by the division.' }
      ],
      answer: 0,
      explain: { de: 'Atome im Inneren eines Blocks erreicht das Gas nicht. Feine Verteilung vergrößert die Oberfläche bei gleicher Masse.', zh: '气体接触不到块状物内部的原子。细分散使同样质量的铂有更大的表面积。', en: 'The gas cannot reach atoms inside a block. Fine division increases the surface for the same mass.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => Math.round(100 / (1 + Math.exp(-(150 - 250) / 20))), note: '150 °C fresh %' },
    { v: 22, calc: () => Math.round(100 / (1 + Math.exp(-(225 - 250) / 20))), note: '225 °C fresh %' },
    { v: 50, calc: () => 100 / (1 + Math.exp(0)), note: '250 °C fresh %' },
    { v: 92, calc: () => Math.round(100 / (1 + Math.exp(-(300 - 250) / 20))), note: '300 °C fresh %' },
    { v: 98, calc: () => Math.round(100 / (1 + Math.exp(-(325 - 250) / 20))), note: '325 °C fresh %' },
    { v: 99, calc: () => Math.round(100 / (1 + Math.exp(-(350 - 250) / 20))), note: '350 °C fresh %' },
    { v: 1, calc: () => Math.round(100 / (1 + Math.exp(-(225 - 330) / 20))), note: '225 °C lead %' },
    { v: 2, calc: () => Math.round(100 / (1 + Math.exp(-(250 - 330) / 20))), note: '250 °C lead %' },
    { v: 18, calc: () => Math.round(100 / (1 + Math.exp(-(300 - 330) / 20))), note: '300 °C lead %' },
    { v: 44, calc: () => Math.round(100 / (1 + Math.exp(-(325 - 330) / 20))), note: '325 °C lead %' },
    { v: 73, calc: () => Math.round(100 / (1 + Math.exp(-(350 - 330) / 20))), note: '350 °C lead %' },
    { v: 73, calc: () => Math.round(100 / (1 + Math.exp(-(270 - 250) / 20))), note: 'quiz 270 °C fresh %' },
    { v: 27, calc: () => Math.round(100 / (1 + Math.exp(1))), note: 'quiz wrong option' },
    { v: 26, calc: () => [0, 2, 3, 5, 7, 8, 10, 12, 13, 15, 16, 18, 19, 22, 23, 27, 28, 32, 33, 35, 37, 38, 40, 42, 43, 44].length, note: 'blocked sites in 3D' },
    { v: 45, calc: () => 9 * 5, note: 'Pt atoms in 3D' },
    { v: -1.25, calc: () => (225 - 250) / 20, note: 'exponent argument' },
    { v: 3.49, calc: () => Math.exp(1.25), note: 'e^1.25' },
    { v: -0.25, calc: () => (325 - 330) / 20, note: 'exponent argument lead' },
    { v: 1.28, calc: () => Math.exp(0.25), note: 'e^0.25' },
    { v: 0.37, calc: () => Math.exp(-1), note: 'e^-1' },
    { v: 80, calc: () => 330 - 250, note: 'shift of T50' },
    { v: 294, calc: () => 250 + 20 * Math.log(9), note: 'T for 90 %' }
  ]
});
