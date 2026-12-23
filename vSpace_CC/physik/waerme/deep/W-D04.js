/* W-D04 · Wissen: Wärmekraftmaschinen / 热机 / Heat engines */
Lab.deep({
  id: 'W-D04',
  lead: {
    de: 'Eine [[waermekraftmaschine]] nimmt auf der heißen Seite Wärme auf, macht einen Teil davon zu Arbeit und gibt den Rest auf der kalten Seite ab. Wie groß der Teil höchstens sein kann, legen allein die beiden Temperaturen fest: **η = 1 − T_k / T_h**.',
    zh: '[[waermekraftmaschine]]从热端吸热，把其中一部分转化为功，其余的放给冷端。这一部分最多能有多大，只由两个温度决定：**η = 1 − T_c / T_h**。',
    en: 'A [[waermekraftmaschine]] takes in heat on the hot side, turns part of it into work and gives off the rest on the cold side. How large that part can be at most is fixed by the two temperatures alone: **η = 1 − T_c / T_h**.'
  },
  seen: {
    de: `Im Labor lief ein Heißluftmotor (Stirlingmotor) mit 0,04 mol Luft, die als ideales Gas behandelt wird. Der Kolben änderte das Volumen zwischen 0,5 L und 1,0 L. Im p-V-Diagramm lief ein Punkt auf einer geschlossenen Kurve um: zwei gekrümmte Linien bei T_h und T_k und zwei senkrechte Linien bei festem Volumen.

Zuerst hast du den Motor bei T_h = 600 K und T_k = 300 K **mit Regenerator** gestartet, mindestens eine volle Umdrehung abgewartet und die Werte eingetragen: W = 69,2 J Arbeit pro Umlauf, Q_zu = 138,3 J aufgenommene Wärme, also η = 50 %.

Dann hast du die Temperaturen geändert (dazu musste der Motor stehen):

<table><tr><th>T_h / T_k</th><th>W</th><th>Q_zu</th><th>η</th></tr><tr><td>600 K / 300 K</td><td>69,2 J</td><td>138,3 J</td><td>50 %</td></tr><tr><td>800 K / 300 K</td><td>115,3 J</td><td>184,4 J</td><td>62,5 %</td></tr><tr><td>500 K / 300 K</td><td>46,1 J</td><td>115,3 J</td><td>40 %</td></tr><tr><td>600 K / 400 K</td><td>46,1 J</td><td>138,3 J</td><td>33,3 %</td></tr></table>

Die Tabellenzeile „1 − T_k / T_h“ zeigte jedes Mal genau denselben Wert wie η.

Zum Schluss hast du bei 600 K / 300 K den **Regenerator** ausgeschaltet. Die Arbeit blieb 69,2 J, aber die Heizung musste jetzt 387,7 J liefern. Der [[wirkungsgrad]] fiel auf 17,8 %.`,
    zh: `实验室里运转的是一台热气机（斯特林发动机），里面有 0.04 mol 空气，按理想气体处理。活塞使体积在 0.5 L 和 1.0 L 之间变化。p-V 图中有一个点沿着闭合曲线转圈：T_h 和 T_c 下的两条曲线，以及体积固定时的两条竖直线。

首先，你在 T_h = 600 K、T_c = 300 K、**带回热器**的情况下启动发动机，等它至少转满一圈后记录数值：每个循环做功 W = 69.2 J，吸收热量 Q_吸 = 138.3 J，即 η = 50 %。

然后你改变温度（改变时发动机必须停下）：

<table><tr><th>T_h / T_c</th><th>W</th><th>Q_吸</th><th>η</th></tr><tr><td>600 K / 300 K</td><td>69.2 J</td><td>138.3 J</td><td>50 %</td></tr><tr><td>800 K / 300 K</td><td>115.3 J</td><td>184.4 J</td><td>62.5 %</td></tr><tr><td>500 K / 300 K</td><td>46.1 J</td><td>115.3 J</td><td>40 %</td></tr><tr><td>600 K / 400 K</td><td>46.1 J</td><td>138.3 J</td><td>33.3 %</td></tr></table>

表格中的“1 − T_c / T_h”一行，每次都和 η 完全相同。

最后，你在 600 K / 300 K 下关掉了**回热器**。功仍是 69.2 J，但加热器现在必须提供 387.7 J。[[wirkungsgrad]]降到了 17.8 %。`,
    en: `In the lab a hot-air (Stirling) engine ran with 0.04 mol of air, treated as an ideal gas. The piston changed the volume between 0.5 L and 1.0 L. In the p-V diagram a dot went round a closed curve: two curved lines at T_h and T_c and two vertical lines at fixed volume.

First you started the engine at T_h = 600 K and T_c = 300 K **with regenerator**, waited for at least one full turn and recorded the values: W = 69.2 J of work per cycle, Q_in = 138.3 J of heat taken in, so η = 50 %.

Then you changed the temperatures (the engine had to be stopped for this):

<table><tr><th>T_h / T_c</th><th>W</th><th>Q_in</th><th>η</th></tr><tr><td>600 K / 300 K</td><td>69.2 J</td><td>138.3 J</td><td>50 %</td></tr><tr><td>800 K / 300 K</td><td>115.3 J</td><td>184.4 J</td><td>62.5 %</td></tr><tr><td>500 K / 300 K</td><td>46.1 J</td><td>115.3 J</td><td>40 %</td></tr><tr><td>600 K / 400 K</td><td>46.1 J</td><td>138.3 J</td><td>33.3 %</td></tr></table>

The table row "1 − T_c / T_h" showed exactly the same value as η every time.

Finally you switched off the **regenerator** at 600 K / 300 K. The work stayed 69.2 J, but the heater now had to supply 387.7 J. The [[wirkungsgrad]] fell to 17.8 %.`
  },
  why: {
    de: `Ein [[kreisprozess]] bringt das Gas immer wieder in den Anfangszustand zurück. Darum ist seine innere Energie nach einem Umlauf dieselbe wie vorher. Nach dem [[erster_hauptsatz|ersten Hauptsatz]] muss dann alles, was netto als Wärme hineingeflossen ist, als Arbeit herausgekommen sein.

**Warum bleibt überhaupt Arbeit übrig?** Beim Ausdehnen schiebt das Gas den Kolben hinaus, beim Zusammendrücken muss man den Kolben hineinschieben. Ausgedehnt wird heiß, zusammengedrückt wird kalt. Heißes Gas drückt stärker: Bei 0,5 L sind es bei 600 K etwa 4,0 bar, bei 300 K nur etwa 2,0 bar. Der Motor bekommt beim Ausdehnen also mehr Arbeit, als er beim Zusammendrücken wieder hergeben muss. Die Differenz ist die Fläche, die die Kurve im p-V-Diagramm umschließt.

**Warum geht Wärme auf der kalten Seite verloren?** Beim Zusammendrücken bei T_k steckst du Arbeit in das Gas. Damit es dabei nicht wärmer wird, muss es Wärme abgeben. Ohne diesen Schritt kommt der Kolben nicht günstig zurück. Das verlangt der [[zweiter_hauptsatz|zweite Hauptsatz]]: Keine periodisch arbeitende Maschine kann Wärme aus nur einem Wärmespeicher vollständig in Arbeit verwandeln.

Ein Vergleich aus dem Alltag ist das Wasserrad: Es liefert nur Arbeit, weil Wasser von oben nach unten fließt, und das Wasser muss unten auch wieder abfließen. Bei der Wärmekraftmaschine „fließt“ Wärme von heiß nach kalt. Anders als beim Wasser kommt aber unten weniger an, als oben hineinging, denn ein Teil wurde zu Arbeit.

**Der Regenerator** ist ein Metallgeflecht als Zwischenlager. Beim Abkühlen bei festem Volumen gibt das Gas (bei 600 K / 300 K) 249,4 J an ihn ab, beim Erwärmen holt es genau diese Wärme zurück. Die Heizung muss dann nur noch die Wärme für die Ausdehnung liefern. Ohne Regenerator wandern die 249,4 J jedes Mal zur kalten Seite, und die Heizung muss sie neu nachliefern, ohne dass mehr Arbeit herauskommt.`,
    zh: `[[kreisprozess]]使气体一次又一次回到初始状态。所以转完一圈后，它的内能和原来一样。根据[[erster_hauptsatz|热力学第一定律]]，净流入的热量必定全部以功的形式出来了。

**为什么会有净功剩下来？** 膨胀时气体把活塞推出去，压缩时则要把活塞推进去。膨胀在高温下进行，压缩在低温下进行。热的气体压强更大：体积 0.5 L 时，600 K 下约 4.0 bar，300 K 下只有约 2.0 bar。所以发动机在膨胀时得到的功，比压缩时要交还的功多。两者之差就是 p-V 图中曲线围成的面积。

**为什么热量会在冷端损失？** 在 T_c 下压缩时，你对气体做功。要让气体不变热，它就必须放热。少了这一步，活塞就无法“省力地”回去。这正是[[zweiter_hauptsatz|热力学第二定律]]的要求：任何周期性工作的机器，都不能把从单一热源吸收的热量全部变成功。

生活中可以拿水车作比较：水车能做功，只因为水从高处流向低处，而且水在低处还得流走。热机中则是热量从高温“流向”低温。不过和水不同，到达低处的热量比高处进去的少，因为有一部分变成了功。

**回热器**是一团金属丝网，相当于中转仓库。气体在体积固定时冷却，（在 600 K / 300 K 下）把 249.4 J 交给它；加热时又把这份热量原样取回。于是加热器只需提供膨胀所需的热量。没有回热器时，这 249.4 J 每次都跑到冷端，加热器只好重新补上，却并不多做功。`,
    en: `A [[kreisprozess]] brings the gas back to its starting state again and again. So after one cycle its internal energy is the same as before. By the [[erster_hauptsatz|first law]], all the heat that flowed in net must then have come out as work.

**Why is any work left over at all?** During expansion the gas pushes the piston out, during compression you have to push the piston in. Expansion happens hot, compression happens cold. Hot gas pushes harder: at 0.5 L it is about 4.0 bar at 600 K, but only about 2.0 bar at 300 K. So the engine gets more work while expanding than it has to give back while compressing. The difference is the area enclosed by the curve in the p-V diagram.

**Why is heat lost on the cold side?** When you compress at T_c, you put work into the gas. To stop it getting warmer, it has to give off heat. Without this step the piston cannot get back cheaply. This is what the [[zweiter_hauptsatz|second law]] demands: no periodically working machine can turn heat from a single heat reservoir completely into work.

An everyday comparison is a water wheel: it delivers work only because water flows from high to low, and the water also has to flow away at the bottom. In a heat engine, heat "flows" from hot to cold. Unlike water, though, less arrives at the bottom than went in at the top, because part of it became work.

**The regenerator** is a mesh of metal wire acting as a temporary store. While cooling at fixed volume, the gas gives it 249.4 J (at 600 K / 300 K); while heating, it takes exactly this heat back. The heater then only has to supply the heat for the expansion. Without a regenerator the 249.4 J go to the cold side every time, and the heater has to supply them again without getting any more work out.`
  },
  formula: {
    intro: {
      de: 'Der [[wirkungsgrad]] sagt, welcher Anteil der von der Heizung gelieferten Wärme als Arbeit herauskommt. Für den idealen Stirlingmotor mit vollkommenem Regenerator ist er gleich dem [[carnot_wirkungsgrad|carnotschen Wirkungsgrad]].',
      zh: '[[wirkungsgrad]]表示加热器提供的热量中有多大比例变成了功。对带理想回热器的理想斯特林发动机，它等于[[carnot_wirkungsgrad]]。',
      en: 'The [[wirkungsgrad]] tells you what share of the heat supplied by the heater comes out as work. For the ideal Stirling engine with a perfect regenerator it equals the [[carnot_wirkungsgrad]].'
    },
    eq: 'η = W / Q_zu          η_max = 1 − T_k / T_h',
    read: {
      de: 'Eta gleich Arbeit durch zugeführte Wärme. Höchstens: eins minus kalte durch heiße Temperatur.',
      zh: '效率 η 等于功除以吸收的热量。最大值：一减去低温与高温之比。',
      en: 'eta equals work divided by heat supplied. At most: one minus cold over hot temperature.'
    },
    symbols: [
      ['η', { de: 'Wirkungsgrad, ohne Einheit (oder in %)', zh: '效率，无单位（或用 %）', en: 'efficiency, no unit (or in %)' }],
      ['W', { de: 'abgegebene Arbeit pro Umlauf in Joule (J)', zh: '每个循环对外做的功，单位焦耳（J）', en: 'work delivered per cycle in joules (J)' }],
      ['Q_zu', { de: 'von der Heizung zugeführte Wärme pro Umlauf in J', zh: '每个循环加热器提供的热量（Q_吸），单位 J', en: 'heat supplied by the heater per cycle (Q_in) in J' }],
      ['T_h', { de: 'Temperatur der heißen Seite in Kelvin (K)', zh: '热端温度，单位开尔文（K）', en: 'temperature of the hot side in kelvin (K)' }],
      ['T_k', { de: 'Temperatur der kalten Seite in Kelvin (K)', zh: '冷端温度（T_c），单位 K', en: 'temperature of the cold side (T_c) in K' }]
    ],
    example: {
      de: `Mit Regenerator bei 600 K / 300 K: η = 69,2 J / 138,3 J = **50 %**. Zur Kontrolle: η_max = 1 − 300 K / 600 K = 0,50.

Die kalte Seite bekommt den Rest: 138,3 J − 69,2 J = **69,2 J** (mit ungerundeten Werten gerechnet).

Ohne Regenerator: Q_zu = 138,3 J + 249,4 J = 387,7 J, also η = 69,2 J / 387,7 J = **17,8 %**.`,
      zh: `带回热器、600 K / 300 K 时：η = 69.2 J ÷ 138.3 J = **50 %**。验算：η_max = 1 − 300 K / 600 K = 0.50。

其余的给了冷端：138.3 J − 69.2 J = **69.2 J**（用未舍入的数值计算）。

没有回热器时：Q_吸 = 138.3 J + 249.4 J = 387.7 J，所以 η = 69.2 J ÷ 387.7 J = **17.8 %**。`,
      en: `With regenerator at 600 K / 300 K: η = 69.2 J / 138.3 J = **50 %**. Check: η_max = 1 − 300 K / 600 K = 0.50.

The cold side gets the rest: 138.3 J − 69.2 J = **69.2 J** (calculated with unrounded values).

Without regenerator: Q_in = 138.3 J + 249.4 J = 387.7 J, so η = 69.2 J / 387.7 J = **17.8 %**.`
    },
    deeper: {
      de: `**Woher kommen die Zahlen?** Bei einer [[isotherm|isothermen]] Änderung eines idealen Gases bleibt die innere Energie gleich, die Wärme ist so groß wie die Arbeit: Q = n R T ln 2, weil sich das Volumen verdoppelt oder halbiert. Netto bleibt W = n R (T_h − T_k) ln 2. Bei den [[isochor|isochoren]] Schritten ist die Arbeit null und Q = n c_V (T_h − T_k) mit c_V = 5/2 R. Teilt man W durch Q_zu = n R T_h ln 2, kürzt sich n R ln 2 heraus: η = (T_h − T_k) / T_h.

**Warum kann keine Maschine besser sein?** Die ideale Maschine lässt sich auch rückwärts betreiben, dann pumpt sie Wärme von kalt nach heiß. Gäbe es zwischen denselben beiden Temperaturen eine bessere Maschine, könnte ihre Arbeit diese Pumpe antreiben, und unterm Strich flösse Wärme ganz von selbst von kalt nach heiß. Das verbietet der zweite Hauptsatz.`,
      zh: `**这些数从哪里来？** 理想气体做[[isotherm|等温]]变化时内能不变，热量与功大小相等：因为体积加倍或减半，Q = n R T ln 2。净功为 W = n R (T_h − T_c) ln 2。[[isochor|等容]]步骤中功为零，Q = n c_V (T_h − T_c)，其中 c_V = 5/2 R。用 W 除以 Q_吸 = n R T_h ln 2，n R ln 2 约掉：η = (T_h − T_c) / T_h。

**为什么没有机器能更好？** 理想热机也可以反向运转，把热量从低温抽到高温。假如在同样的两个温度之间有一台更好的热机，就可以用它做的功驱动这台“泵”，总的效果是热量自动从低温流向高温。热力学第二定律不允许这样。`,
      en: `**Where do the numbers come from?** In an [[isotherm|isothermal]] change of an ideal gas the internal energy stays the same, so the heat is as large as the work: Q = n R T ln 2, because the volume doubles or halves. The net work is W = n R (T_h − T_c) ln 2. In the [[isochor|isochoric]] steps the work is zero and Q = n c_V (T_h − T_c) with c_V = 5/2 R. Dividing W by Q_in = n R T_h ln 2, n R ln 2 cancels: η = (T_h − T_c) / T_h.

**Why can no engine be better?** The ideal engine can also run backwards, pumping heat from cold to hot. If there were a better engine between the same two temperatures, its work could drive this pump, and on balance heat would flow from cold to hot all by itself. The second law forbids that.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit genug Technik und ohne Reibung schafft man 100 %.“', zh: '“技术够好、没有摩擦，就能达到 100 %。”', en: '"With good enough technology and no friction you reach 100 %."' },
      fix: {
        de: 'Auch ohne Reibung muss Wärme an die kalte Seite gehen. Die Grenze 1 − T_k / T_h erreicht 100 % nur bei T_k = 0 K, und das ist nicht erreichbar.',
        zh: '即使没有摩擦，也必须有热量放给冷端。上限 1 − T_c / T_h 只有在 T_c = 0 K 时才是 100 %，而 0 K 是达不到的。',
        en: 'Even without friction, heat has to go to the cold side. The limit 1 − T_c / T_h reaches 100 % only at T_c = 0 K, and that cannot be reached.'
      }
    },
    {
      claim: { de: '„27 °C und 327 °C: η = 1 − 27 / 327 ≈ 92 %.“', zh: '“27 °C 和 327 °C：η = 1 − 27 / 327 ≈ 92 %。”', en: '"27 °C and 327 °C: η = 1 − 27 / 327 ≈ 92 %."' },
      fix: {
        de: 'In die Formel gehören Kelvin. 27 °C sind rund 300 K, 327 °C rund 600 K, also η = 1 − 300 / 600 = 50 %.',
        zh: '公式里必须用开尔文。27 °C 约为 300 K，327 °C 约为 600 K，所以 η = 1 − 300 / 600 = 50 %。',
        en: 'The formula needs kelvin. 27 °C is about 300 K, 327 °C about 600 K, so η = 1 − 300 / 600 = 50 %.'
      }
    },
    {
      claim: { de: '„Ohne Regenerator macht der Motor weniger Arbeit.“', zh: '“没有回热器，发动机做的功就变少。”', en: '"Without a regenerator the engine does less work."' },
      fix: {
        de: 'Im idealen Motor des Labors blieb die Arbeit 69,2 J: Temperaturen und Volumina sind gleich, also auch die eingeschlossene Fläche im p-V-Diagramm. Nur die Heizung muss mehr liefern: 387,7 J statt 138,3 J.',
        zh: '在实验室的理想发动机中，功仍然是 69.2 J：温度和体积都没变，所以 p-V 图中围成的面积也没变。只是加热器要提供更多热量：387.7 J，而不是 138.3 J。',
        en: 'In the ideal engine of the lab the work stayed 69.2 J: temperatures and volumes are the same, so the enclosed area in the p-V diagram is too. Only the heater has to supply more: 387.7 J instead of 138.3 J.'
      }
    },
    {
      claim: { de: '„Der Kühlschrank widerspricht dem zweiten Hauptsatz, weil er Wärme von kalt nach warm bringt.“', zh: '“冰箱把热量从冷处送到暖处，违背了热力学第二定律。”', en: '"A fridge breaks the second law because it moves heat from cold to warm."' },
      fix: {
        de: 'Verboten ist nur, dass das **von selbst** passiert. Ein üblicher Kompressor-Kühlschrank braucht dafür Arbeit: Strom aus der Steckdose. Er arbeitet wie eine rückwärts laufende Wärmekraftmaschine, also als [[waermepumpe]].',
        zh: '被禁止的只是它**自发**发生。常见的压缩机冰箱需要从插座取电做功。它的工作方式就像反向运转的热机，也就是一台[[waermepumpe]]。',
        en: 'What is forbidden is only that this happens **by itself**. An ordinary compressor fridge needs work for it: electricity from the mains socket. It works like a heat engine running backwards, as a [[waermepumpe]].'
      }
    }
  ],
  life: {
    de: `**Autos:** Ein Verbrennungsmotor ist eine Wärmekraftmaschine. Im günstigsten Fall erreicht er etwa 25–40 %, im Alltagsverkehr oft weniger. Ein Teil der Abwärme heizt im Winter den Innenraum.

**Kraftwerke:** Heißer Dampf oder heißes Gas treibt Turbinen an. Die besten Kohle- sowie Gas-und-Dampf-Kraftwerke erreichen etwa 45–60 %. Den Rest geben sie zum Beispiel an einen Fluss oder über einen Kühlturm an die Luft ab. Bei der Kraft-Wärme-Kopplung heizt man damit Häuser, statt die Wärme ungenutzt abzugeben.

**Wärmepumpe und Kompressor-Kühlschrank:** Sie durchlaufen einen Kreisprozess in umgekehrter Richtung und befördern mit Arbeit Wärme von der kalten zur warmen Seite.

Als Nächstes geht es um **Die Zustandsfläche des idealen Gases**: Dort siehst du Druck, Volumen und Temperatur gemeinsam in einem räumlichen Bild, und jeder Kreisprozess ist ein geschlossener Weg auf dieser Fläche.`,
    zh: `**汽车：** 内燃机是一种热机，最好的工况下效率约 25–40 %，日常行驶时往往更低。冬天车内取暖利用的就是它的一部分废热。

**发电厂：** 高温蒸汽或燃气推动涡轮机。最好的燃煤电厂和燃气-蒸汽联合循环电厂效率约 45–60 %。其余热量排给河水，或通过冷却塔排到空气中。热电联产则用这些热给房屋供暖，而不是白白排掉。

**热泵和压缩机冰箱：** 它们让循环过程反向进行，靠做功把热量从冷端送到热端。

下一课是**理想气体的状态曲面**：在那里你会在一个立体图形中同时看到压强、体积和温度，而每个循环过程都是这个曲面上的一条闭合路径。`,
    en: `**Cars:** a combustion engine is a heat engine. At best it reaches about 25–40 %, in everyday driving often less. In winter part of its waste heat warms the inside of the car.

**Power stations:** hot steam or hot gas drives turbines. The best coal-fired and combined-cycle gas plants reach about 45–60 %. They give off the rest, for example to a river or through a cooling tower into the air. With combined heat and power, this heat warms houses instead of being given off unused.

**Heat pump and compressor fridge:** they run through a cycle in the reverse direction and use work to move heat from the cold side to the warm side.

Next comes **The surface of states of the ideal gas**: there you see pressure, volume and temperature together in one spatial picture, and every cycle is a closed path on this surface.`
  },
  quiz: [
    {
      q: { de: 'Eine ideale Maschine (Carnot-Wirkungsgrad) arbeitet zwischen 750 K und 300 K und nimmt pro Umlauf 1000 J Wärme auf. Wie viel Arbeit gibt sie pro Umlauf ab?', zh: '一台理想热机（卡诺效率）在 750 K 和 300 K 之间工作，每个循环吸热 1000 J。每个循环做多少功？', en: 'An ideal engine (Carnot efficiency) works between 750 K and 300 K and takes in 1000 J of heat per cycle. How much work does it deliver per cycle?' },
      options: [
        { de: '600 J', zh: '600 J', en: '600 J' },
        { de: '400 J', zh: '400 J', en: '400 J' },
        { de: '1000 J', zh: '1000 J', en: '1000 J' },
        { de: '250 J', zh: '250 J', en: '250 J' }
      ],
      answer: 0,
      explain: { de: 'η = 1 − 300 / 750 = 0,6, also W = 0,6 · 1000 J = 600 J. Die übrigen 400 J gehen an die kalte Seite.', zh: 'η = 1 − 300 / 750 = 0.6，所以 W = 0.6 × 1000 J = 600 J。其余 400 J 放给冷端。', en: 'η = 1 − 300 / 750 = 0.6, so W = 0.6 · 1000 J = 600 J. The other 400 J go to the cold side.' }
    },
    {
      q: { de: 'Eine ideale Maschine läuft zwischen 600 K und 300 K. Was erhöht den Wirkungsgrad stärker: T_h um 100 K erhöhen oder T_k um 100 K senken?', zh: '一台理想热机在 600 K 和 300 K 之间运转。哪种做法使效率提高得更多：T_h 升高 100 K，还是 T_c 降低 100 K？', en: 'An ideal engine runs between 600 K and 300 K. What raises the efficiency more: raising T_h by 100 K or lowering T_c by 100 K?' },
      options: [
        { de: 'T_k um 100 K senken', zh: 'T_c 降低 100 K', en: 'Lowering T_c by 100 K' },
        { de: 'T_h um 100 K erhöhen', zh: 'T_h 升高 100 K', en: 'Raising T_h by 100 K' },
        { de: 'Beides wirkt gleich stark.', zh: '两者效果一样。', en: 'Both have the same effect.' }
      ],
      answer: 0,
      explain: { de: 'T_k = 200 K: η = 1 − 200 / 600 ≈ 66,7 %. T_h = 700 K: η = 1 − 300 / 700 ≈ 57,1 %.', zh: 'T_c = 200 K：η = 1 − 200 / 600 ≈ 66.7 %。T_h = 700 K：η = 1 − 300 / 700 ≈ 57.1 %。', en: 'T_c = 200 K: η = 1 − 200 / 600 ≈ 66.7 %. T_h = 700 K: η = 1 − 300 / 700 ≈ 57.1 %.' }
    },
    {
      q: { de: 'Was geschieht im idealen Stirlingmotor mit vollkommenem Regenerator beim Abkühlen bei festem Volumen?', zh: '在带理想回热器的理想斯特林发动机中，体积固定时冷却这一步发生了什么？', en: 'In an ideal Stirling engine with a perfect regenerator, what happens during cooling at fixed volume?' },
      options: [
        { de: 'Das Gas gibt Wärme an den Regenerator ab, die es beim Erwärmen zurückbekommt.', zh: '气体把热量交给回热器，加热时又取回来。', en: 'The gas gives heat to the regenerator and gets it back during heating.' },
        { de: 'Das Gas verrichtet dabei den größten Teil der Arbeit.', zh: '气体在这一步做了大部分功。', en: 'The gas does most of the work in this step.' },
        { de: 'Die Wärme wird vernichtet.', zh: '热量被消灭了。', en: 'The heat is destroyed.' }
      ],
      answer: 0,
      explain: { de: 'Bei festem Volumen bewegt sich der Kolben nicht, die Arbeit ist null. Die Wärme wird nur zwischengelagert.', zh: '体积固定时活塞不动，功为零。热量只是暂时存放起来。', en: 'At fixed volume the piston does not move, so the work is zero. The heat is only stored for a while.' }
    }
  ],
  ledger: [
    { v: 69.2, calc: () => 0.04 * 8.314 * 300 * Math.LN2, note: 'W 600/300 in J' },
    { v: 138.3, calc: () => 0.04 * 8.314 * 600 * Math.LN2, note: 'Q_in 600/300 with reg' },
    { v: 50, calc: () => 100 * (300 * Math.LN2) / (600 * Math.LN2), note: 'eta = W/Q_in 600/300' },
    { v: 115.3, calc: () => 0.04 * 8.314 * 500 * Math.LN2, note: 'W 800/300; Q_in 500/300' },
    { v: 184.4, calc: () => 0.04 * 8.314 * 800 * Math.LN2, note: 'Q_in 800/300' },
    { v: 62.5, calc: () => 100 * (500 * Math.LN2) / (800 * Math.LN2), note: 'eta = W/Q_in 800/300' },
    { v: 46.1, calc: () => 0.04 * 8.314 * 200 * Math.LN2, note: 'W 500/300 and 600/400' },
    { v: 40, calc: () => 100 * (200 * Math.LN2) / (500 * Math.LN2), note: 'eta = W/Q_in 500/300' },
    { v: 33.3, calc: () => 100 * (200 * Math.LN2) / (600 * Math.LN2), note: 'eta = W/Q_in 600/400' },
    { v: 249.4, calc: () => 0.04 * 2.5 * 8.314 * 300, note: 'isochoric heat 600/300' },
    { v: 387.7, calc: () => 0.04 * 8.314 * 600 * Math.LN2 + 0.04 * 2.5 * 8.314 * 300, note: 'Q_in without reg' },
    { v: 17.8, calc: () => 100 * (300 * Math.LN2) / (600 * Math.LN2 + 2.5 * 300), note: 'eta without reg' },
    { v: 4.0, calc: () => 0.04 * 8.314 * 600 / 0.0005 / 1e5, note: 'p at 0.5 L, 600 K in bar' },
    { v: 2.0, calc: () => 0.04 * 8.314 * 300 / 0.0005 / 1e5, note: 'p at 0.5 L, 300 K in bar' },
    { v: 92, calc: () => (1 - 27 / 327) * 100, approx: true, note: 'wrong calc with °C' },
    { v: 0.6, calc: () => 1 - 300 / 750, note: 'quiz 1 eta' },
    { v: 600, calc: () => (1 - 300 / 750) * 1000, note: 'quiz 1' },
    { v: 400, calc: () => 1000 - 600, note: 'quiz 1 rest' },
    { v: 66.7, calc: () => (1 - 200 / 600) * 100, note: 'quiz 2 Tc=200' },
    { v: 57.1, calc: () => (1 - 300 / 700) * 100, note: 'quiz 2 Th=700' }
  ]
});
