/* W-D06 · Wissen: Der Carnot-Prozess / 卡诺循环 / The Carnot cycle */
Lab.deep({
  id: 'W-D06',
  lead: {
    de: 'Eine [[waermekraftmaschine]] nimmt heiß Wärme auf, verrichtet Arbeit und muss kalt Wärme wieder abgeben. Der Carnot-Prozess zeigt, wie viel davon **höchstens** als Arbeit herauskommen kann: Der [[carnot_wirkungsgrad|carnotsche Wirkungsgrad]] hängt nur von den beiden Temperaturen ab.',
    zh: '[[waermekraftmaschine]]在高温处吸收热量、对外做功，还必须在低温处放出热量。卡诺循环告诉我们，吸收的热量**最多**有多少能变为功：[[carnot_wirkungsgrad]]只取决于两个温度。',
    en: 'A [[waermekraftmaschine]] takes in heat where it is hot, does work and must give off heat again where it is cold. The Carnot cycle shows how much can come out as work **at most**: the [[carnot_wirkungsgrad]] depends only on the two temperatures.'
  },
  seen: {
    de: `In der Ausgangslage war das heiße Reservoir auf T_h = 600 K gestellt, das kalte auf T_k = 300 K. Das Gas (0,04 mol Luft) startet bei V = 0,5 L. Mit dem Regler **Fortschritt im Kreisprozess** hast du es durch vier Schritte geführt. Der Punkt lief auf der Zustandsfläche in einer geschlossenen Schleife. An den Schrittenden zeigt das Labor:

<table><tr><th>nach Schritt</th><th>V</th><th>T</th><th>p</th><th>Nettoarbeit bisher</th></tr><tr><td>Start</td><td>0,50 L</td><td>600 K</td><td>3,99 bar</td><td>0 J</td></tr><tr><td>1 (isotherm)</td><td>1,00 L</td><td>600 K</td><td>2,00 bar</td><td>138,3 J</td></tr><tr><td>2 (adiabatisch)</td><td>5,66 L</td><td>300 K</td><td>0,18 bar</td><td>387,7 J</td></tr><tr><td>3 (isotherm)</td><td>2,83 L</td><td>300 K</td><td>0,35 bar</td><td>318,6 J</td></tr><tr><td>4 (adiabatisch)</td><td>0,50 L</td><td>600 K</td><td>3,99 bar</td><td>69,2 J</td></tr></table>

In Schritt 1 hat das Gas die Wärme Q_h = 138,3 J aufgenommen, in Schritt 3 die Wärme Q_k = 69,2 J abgegeben. In den Schritten 2 und 4 floss keine Wärme, trotzdem änderte sich die Temperatur.

Auch deine Vorhersage zu Schritt 2 hast du überprüft: Das isolierte Gas dehnt sich aus, und T fällt von 600 K auf 300 K. An der Rückwand siehst du den Schatten der Schleife, das p-V-Diagramm. Die roten und blauen Stücke sind die Isothermen, die grauen die Adiabaten. Im p-V-Diagramm fallen die grauen Stücke steiler ab als die farbigen, denn bei der adiabatischen Ausdehnung sinkt der Druck aus zwei Gründen: Das Volumen wächst, und das Gas wird kälter.

Danach hast du zwei Maschinen verglichen: A zwischen 600 K und 450 K, B zwischen 400 K und 300 K. Beide Male zeigt das Labor η = 25 %. A liefert pro Umlauf 34,6 J, B nur 23,1 J.`,
    zh: `开始时，高温热源设为 T_h = 600 K，低温热源设为 T_k = 300 K。气体（0.04 mol 空气）从 V = 0.5 L 出发。你用滑块**循环进度**带它走完四步，那个点在状态曲面上沿一条闭合环路移动。每步结束时实验室显示：

<table><tr><th>完成步骤</th><th>V</th><th>T</th><th>p</th><th>到此的净功</th></tr><tr><td>起点</td><td>0.50 L</td><td>600 K</td><td>3.99 bar</td><td>0 J</td></tr><tr><td>1（等温）</td><td>1.00 L</td><td>600 K</td><td>2.00 bar</td><td>138.3 J</td></tr><tr><td>2（绝热）</td><td>5.66 L</td><td>300 K</td><td>0.18 bar</td><td>387.7 J</td></tr><tr><td>3（等温）</td><td>2.83 L</td><td>300 K</td><td>0.35 bar</td><td>318.6 J</td></tr><tr><td>4（绝热）</td><td>0.50 L</td><td>600 K</td><td>3.99 bar</td><td>69.2 J</td></tr></table>

第 1 步中气体吸收了热量 Q_h = 138.3 J，第 3 步中放出热量 Q_k = 69.2 J。第 2 步和第 4 步没有热量流动，温度却变了。

你也检验了对第 2 步的预测：绝热的气体膨胀，T 从 600 K 降到 300 K。后墙上是这条环路的投影，即 p-V 图。红色和蓝色线段是等温线，灰色线段是绝热线。在 p-V 图中，灰色线段比彩色线段下降得更陡，因为绝热膨胀时压强下降有两个原因：体积变大，气体又变冷。

随后你比较了两台机器：A 工作在 600 K 和 450 K 之间，B 工作在 400 K 和 300 K 之间。两次实验室都显示 η = 25 %。每循环一圈，A 输出 34.6 J，B 只有 23.1 J。`,
    en: `At the start the hot reservoir was set to T_h = 600 K and the cold one to T_c = 300 K. The gas (0.04 mol of air) starts at V = 0.5 L. With the slider **Progress through the cycle** you took it through four steps. The point moved along a closed loop on the surface of states. At the end of each step the lab shows:

<table><tr><th>after step</th><th>V</th><th>T</th><th>p</th><th>net work so far</th></tr><tr><td>start</td><td>0.50 L</td><td>600 K</td><td>3.99 bar</td><td>0 J</td></tr><tr><td>1 (isothermal)</td><td>1.00 L</td><td>600 K</td><td>2.00 bar</td><td>138.3 J</td></tr><tr><td>2 (adiabatic)</td><td>5.66 L</td><td>300 K</td><td>0.18 bar</td><td>387.7 J</td></tr><tr><td>3 (isothermal)</td><td>2.83 L</td><td>300 K</td><td>0.35 bar</td><td>318.6 J</td></tr><tr><td>4 (adiabatic)</td><td>0.50 L</td><td>600 K</td><td>3.99 bar</td><td>69.2 J</td></tr></table>

In step 1 the gas took in the heat Q_h = 138.3 J, in step 3 it gave off the heat Q_c = 69.2 J. In steps 2 and 4 no heat flowed, yet the temperature changed.

Your prediction about step 2 was checked too: the insulated gas expands, and T falls from 600 K to 300 K. On the back wall you see the shadow of the loop, the p-V diagram. The red and blue pieces are the isotherms, the grey ones the adiabats. In the p-V diagram the grey pieces drop more steeply than the coloured ones, because in the adiabatic expansion the pressure falls for two reasons: the volume grows and the gas gets colder.

Then you compared two engines: A between 600 K and 450 K, B between 400 K and 300 K. Both times the lab shows η = 25 %. A delivers 34.6 J per cycle, B only 23.1 J.`
  },
  why: {
    de: `Alles folgt aus dem [[erster_hauptsatz|ersten Hauptsatz]]: Die [[innere_energie]] eines Gases ändert sich durch zugeführte Wärme und durch Arbeit. Bei einem idealen Gas hängt sie nur von der Temperatur ab.

**Isotherm:** T bleibt gleich, also auch die innere Energie. Was als Wärme hineinfließt, geht vollständig als Arbeit hinaus.

**Adiabatisch:** Es fließt keine Wärme. Dehnt sich das Gas aus, bezahlt es die Arbeit aus seinem eigenen Vorrat und wird kälter. Wird es zusammengedrückt, wird es wärmer, wie die Luft in einer Fahrradpumpe.

Die beiden adiabatischen Schritte heben sich auf: In Schritt 2 verrichtet das Gas 249,4 J Arbeit, in Schritt 4 muss man genauso viel Arbeit wieder hineinstecken. Übrig bleibt, was die Isothermen beitragen. Beim heißen Ausdehnen ist der Druck hoch, das Gas verrichtet viel Arbeit. Beim kalten Zusammendrücken ist der Druck niedrig, das kostet weniger. Die Differenz ist die Nettoarbeit, im p-V-Diagramm die eingeschlossene Fläche.

Warum muss überhaupt Wärme abgegeben werden? Die Maschine soll immer wieder von vorn beginnen. Dazu muss das Gas zurück auf das kleine Volumen. Stell dir ein Wasserrad vor: Es dreht sich nur, weil Wasser oben ankommt **und** unten wieder abfließt. Wärme „fällt“ von heiß nach kalt, und nur dabei lässt sich Arbeit abzweigen.

Warum geht es nicht besser? Der Carnot-Prozess ist **umkehrbar**: keine Reibung, und Wärme fließt nur bei (fast) gleicher Temperatur. Rückwärts betrieben pumpt er mit Arbeit Wärme von kalt nach heiß. Gäbe es zwischen denselben beiden Reservoiren eine bessere Maschine, könnte sie diesen Rückwärtslauf antreiben, und unterm Strich flösse ganz von selbst Wärme von kalt nach heiß. Das verbietet der [[zweiter_hauptsatz|zweite Hauptsatz]].`,
    zh: `一切都来自[[erster_hauptsatz]]：气体的[[innere_energie]]通过吸热和做功而改变。理想气体的内能只取决于温度。

**等温：** T 不变，内能也不变。以热量形式进来多少，就以功的形式出去多少。

**绝热：** 没有热量流动。气体膨胀时，用自身的储备来支付做功，于是变冷。气体被压缩时则变热，就像自行车打气筒里的空气。

两个绝热步骤互相抵消：第 2 步气体对外做功 249.4 J，第 4 步又要对它做同样多的功。剩下的就是两条等温线的贡献。高温膨胀时压强大，气体做的功多；低温压缩时压强小，花费的功少。两者之差就是净功，也就是 p-V 图中围成的面积。

为什么非要放出热量？机器要一次又一次从头开始，所以气体必须回到原来的小体积。想象一个水车：它能转动，是因为水从上面流来，**而且**从下面流走。热量从高温“落”到低温，只有在这个过程中才能分出一部分做功。

为什么不能做得更好？卡诺循环是**可逆的**：没有摩擦，热量只在温度（几乎）相同时传递。让它倒着运行，就能靠做功把热量从低温抽到高温。假如在同样的两个热源之间有一台更好的机器，它就能驱动这个倒转的过程，结果热量会自发地从低温流向高温。[[zweiter_hauptsatz]]不允许这样。`,
    en: `Everything follows from the [[erster_hauptsatz|first law of thermodynamics]]: the [[innere_energie]] of a gas changes through heat supplied and through work. For an ideal gas it depends only on the temperature.

**Isothermal:** T stays the same, so the internal energy does too. Whatever flows in as heat goes out completely as work.

**Adiabatic:** no heat flows. When the gas expands, it pays for the work out of its own store and gets colder. When it is compressed, it gets warmer, like the air in a bicycle pump.

The two adiabatic steps cancel: in step 2 the gas does 249.4 J of work, in step 4 just as much work has to be put back in. What remains is the contribution of the isotherms. During the hot expansion the pressure is high and the gas does a lot of work. During the cold compression the pressure is low, which costs less. The difference is the net work, the enclosed area in the p-V diagram.

Why does heat have to be given off at all? The engine has to start over again and again, so the gas must return to the small volume. Picture a water wheel: it turns only because water arrives at the top **and** flows away at the bottom. Heat "falls" from hot to cold, and only along the way can work be tapped.

Why can nothing do better? The Carnot cycle is **reversible**: no friction, and heat flows only at (almost) equal temperatures. Run backwards, it uses work to pump heat from cold to hot. If there were a better engine between the same two reservoirs, it could drive this backward run, and on balance heat would flow from cold to hot all by itself. The [[zweiter_hauptsatz|second law of thermodynamics]] forbids that.`
  },
  formula: {
    intro: {
      de: 'Der [[wirkungsgrad]] ist der Anteil der aufgenommenen Wärme, der als Nettoarbeit herauskommt. Für die Carnot-Maschine gilt:',
      zh: '[[wirkungsgrad]]是吸收的热量中作为净功输出的那一部分所占的比例。卡诺热机满足：',
      en: 'The [[wirkungsgrad]] is the fraction of the heat taken in that comes out as net work. For the Carnot engine:'
    },
    eq: 'η = W / Q_h = 1 − T_k / T_h',
    read: {
      de: 'Eta gleich Nettoarbeit durch aufgenommene Wärme gleich eins minus kalte durch heiße Temperatur.',
      zh: 'η 等于净功除以吸收的热量，等于一减低温除以高温。',
      en: 'eta equals net work over heat taken in equals one minus cold temperature over hot temperature.'
    },
    symbols: [
      ['η', { de: 'Wirkungsgrad (ohne Einheit, oft in %)', zh: '效率（无单位，常用 % 表示）', en: 'efficiency (no unit, often in %)' }],
      ['W', { de: 'vom Gas verrichtete Nettoarbeit pro Umlauf in J, W = Q_h − Q_k', zh: '每循环一圈气体对外做的净功，单位 J，W = Q_h − Q_k', en: 'net work done by the gas per cycle in J, W = Q_h − Q_c' }],
      ['Q_h', { de: 'bei T_h aufgenommene Wärme in J', zh: '在 T_h 吸收的热量，单位 J', en: 'heat taken in at T_h in J' }],
      ['Q_k', { de: 'bei T_k abgegebene Wärme in J', zh: '在 T_k 放出的热量，单位 J', en: 'heat given off at T_c in J' }],
      ['T_h, T_k', { de: 'Temperaturen der Reservoire in Kelvin', zh: '两个热源的温度，单位开尔文', en: 'reservoir temperatures in kelvin' }]
    ],
    example: {
      de: `Bei einer isothermen Volumenänderung ist die Wärme (beim idealen Gas) n · R · T mal dem natürlichen Logarithmus des Verhältnisses von großem zu kleinem Volumen. Im Labor ist n · R = 0,3326 J/K, und das Volumen verdoppelt bzw. halbiert sich.

Q_h = 0,3326 J/K · 600 K · ln 2 = **138,3 J**

Q_k = 0,3326 J/K · 300 K · ln 2 = **69,2 J**

W = Q_h − Q_k = **69,2 J** (mit ungerundeten Werten gerechnet), also η = 69,2 J / 138,3 J = **50 %**.

Dasselbe ohne Arbeit und Wärme: η = 1 − 300 K / 600 K = 0,5.`,
      zh: `等温过程中的（理想气体的）热量等于 n · R · T 乘以大小体积之比的自然对数。实验室中 n · R = 0.3326 J/K，体积分别加倍和减半。

Q_h = 0.3326 J/K × 600 K × ln 2 = **138.3 J**

Q_k = 0.3326 J/K × 300 K × ln 2 = **69.2 J**

W = Q_h − Q_k = **69.2 J**（用未舍入的数值计算），所以 η = 69.2 J / 138.3 J = **50 %**。

不用功和热量也能算出同样结果：η = 1 − 300 K / 600 K = 0.5。`,
      en: `For an isothermal change of volume the heat (for an ideal gas) is n · R · T times the natural logarithm of the ratio of the larger to the smaller volume. In the lab n · R = 0.3326 J/K, and the volume doubles or halves.

Q_h = 0.3326 J/K · 600 K · ln 2 = **138.3 J**

Q_c = 0.3326 J/K · 300 K · ln 2 = **69.2 J**

W = Q_h − Q_c = **69.2 J** (calculated with unrounded values), so η = 69.2 J / 138.3 J = **50 %**.

The same without work and heat: η = 1 − 300 K / 600 K = 0.5.`
    },
    deeper: {
      de: 'Warum kürzt sich alles bis auf die Temperaturen weg? Auf einer Adiabate eines idealen Gases ist T · V^0,4 konstant (für Luft). Beide Adiabaten verbinden dieselben Temperaturen, deshalb ändern beide das Volumen um denselben Faktor: (600/300)^2,5 ≈ 5,66. Daraus folgt V₃ / V₄ = V₂ / V₁ = 2. In Q_k / Q_h stehen n, R und derselbe Logarithmus oben und unten und kürzen sich: Q_k / Q_h = T_k / T_h.',
      zh: '为什么最后只剩下温度？对理想气体（空气）的绝热线，T · V^0.4 保持不变。两条绝热线连接相同的两个温度，所以体积都改变同一个倍数：(600/300)^2.5 ≈ 5.66。由此得 V₃ / V₄ = V₂ / V₁ = 2。在 Q_k / Q_h 中，n、R 和对数上下相同，可以约去：Q_k / Q_h = T_k / T_h。',
      en: 'Why does everything cancel except the temperatures? On an adiabat of an ideal gas, T · V^0.4 is constant (for air). Both adiabats join the same two temperatures, so both change the volume by the same factor: (600/300)^2.5 ≈ 5.66. Hence V₃ / V₄ = V₂ / V₁ = 2. In Q_c / Q_h, n, R and the logarithm are the same top and bottom and cancel: Q_c / Q_h = T_c / T_h.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Nur der Temperaturunterschied T_h − T_k zählt.“', zh: '“效率只取决于温差 T_h − T_k。”', en: '"Only the temperature difference T_h − T_c counts."' },
      fix: {
        de: 'Entscheidend ist das Verhältnis T_k / T_h. Maschine A hat 150 K Unterschied, B nur 100 K, und doch haben beide 25 %.',
        zh: '决定效率的是比值 T_k / T_h。机器 A 温差 150 K，B 只有 100 K，可两者都是 25 %。',
        en: 'What matters is the ratio T_c / T_h. Engine A has a difference of 150 K, B only 100 K, and yet both have 25 %.'
      }
    },
    {
      claim: { de: '„Ich kann die Temperaturen auch in °C einsetzen.“', zh: '“温度也可以用摄氏度代入。”', en: '"I can put the temperatures in in °C as well."' },
      fix: {
        de: 'Nein, nur Kelvin. 600 K und 300 K sind rund 327 °C und 27 °C. Mit Celsius käme etwa 92 % heraus statt 50 %.',
        zh: '不行，只能用开尔文。600 K 和 300 K 约为 327 °C 和 27 °C。用摄氏度会算出约 92 %，而不是 50 %。',
        en: 'No, only kelvin. 600 K and 300 K are about 327 °C and 27 °C. With Celsius you would get about 92 % instead of 50 %.'
      }
    },
    {
      claim: { de: '„Ohne Reibung könnte die Maschine die ganze Wärme in Arbeit umwandeln.“', zh: '“没有摩擦的话，机器就能把全部热量转化为功。”', en: '"Without friction the engine could turn all the heat into work."' },
      fix: {
        de: 'Die Carnot-Maschine hat schon keine Reibung und gibt trotzdem Q_k ab. Um an den Start zurückzukommen und dabei Arbeit übrig zu behalten, muss das Gas auf der kalten Seite Wärme abgeben.',
        zh: '卡诺热机本来就没有摩擦，却仍要放出 Q_k。要让气体回到起点、同时还剩下净功，它就必须在低温处放热。',
        en: 'The Carnot engine already has no friction and still gives off Q_c. To get back to the start and still have work left over, the gas must give off heat on the cold side.'
      }
    },
    {
      claim: { de: '„Adiabatisch heißt, die Temperatur bleibt gleich.“', zh: '“绝热就是温度不变。”', en: '"Adiabatic means the temperature stays the same."' },
      fix: {
        de: 'Adiabatisch heißt: keine Wärme (Q = 0). Die Temperatur ändert sich durch die Arbeit. Gleich bleibt sie beim isothermen Vorgang.',
        zh: '绝热指没有热量交换（Q = 0）。温度会因做功而改变。温度不变的是等温过程。',
        en: 'Adiabatic means no heat (Q = 0). The temperature changes because of the work. It stays the same in an isothermal process.'
      }
    }
  ],
  life: {
    de: `**Kraftwerke:** Heißer Dampf treibt eine Turbine an, danach wird er gekühlt, zum Beispiel mit Flusswasser oder im Kühlturm. Die abgegebene Wärme entspricht Q_k.

**Verbrennungsmotoren:** Auch ein Automotor gibt viel Wärme ab, über den Auspuff und den Kühler. Er läuft nicht nach dem Carnot-Prozess, aber auch für ihn gilt die Grenze: Mehr als eine Carnot-Maschine zwischen seiner höchsten und tiefsten Temperatur schafft er nicht.

**Technik:** Ingenieure wollen T_h möglichst hoch haben. Dabei müssen die Werkstoffe die Hitze aushalten.

**Ausblick:** Lässt man den Kreisprozess rückwärts laufen und steckt Arbeit hinein, pumpt er Wärme von kalt nach warm. Darum geht es im nächsten Experiment, **Die Wärmepumpe**.`,
    zh: `**发电厂：** 高温蒸汽推动汽轮机，之后被冷却，例如用河水或冷却塔。放出的热量就相当于 Q_k。

**内燃机：** 汽车发动机也通过排气管和散热器放出大量热量。它并不按卡诺循环运行，但同样受这个界限约束：它超不过工作在其最高和最低温度之间的卡诺热机。

**技术：** 工程师希望 T_h 尽量高，但材料必须经得住高温。

**下一步：** 让这个循环倒着运行并输入功，它就把热量从低温处抽到高温处。这正是下一个实验**热泵**的内容。`,
    en: `**Power stations:** hot steam drives a turbine and is then cooled, for example with river water or in a cooling tower. The heat given off corresponds to Q_c.

**Combustion engines:** a car engine also gives off a lot of heat, through the exhaust and the radiator. It does not run on the Carnot cycle, but the limit applies to it too: it cannot beat a Carnot engine working between its highest and lowest temperatures.

**Engineering:** engineers want T_h as high as possible. The materials then have to withstand the heat.

**Looking ahead:** run the cycle backwards, put work in, and it pumps heat from cold to warm. That is the topic of the next experiment, **The heat pump**.`
  },
  quiz: [
    {
      q: { de: 'Eine Carnot-Maschine nimmt bei 400 K pro Umlauf 200 J Wärme auf und gibt Wärme bei 300 K ab. Wie groß ist die Nettoarbeit?', zh: '卡诺热机每循环一圈在 400 K 吸收 200 J 热量，并在 300 K 放热。净功是多少？', en: 'A Carnot engine takes in 200 J of heat per cycle at 400 K and gives off heat at 300 K. What is the net work?' },
      options: [
        { de: '50 J', zh: '50 J', en: '50 J' },
        { de: '150 J', zh: '150 J', en: '150 J' },
        { de: '100 J', zh: '100 J', en: '100 J' },
        { de: '200 J', zh: '200 J', en: '200 J' }
      ],
      answer: 0,
      explain: { de: 'η = 1 − 300/400 = 0,25, also W = 0,25 · 200 J = 50 J. Die übrigen 150 J werden als Wärme abgegeben.', zh: 'η = 1 − 300/400 = 0.25，所以 W = 0.25 × 200 J = 50 J。其余 150 J 以热量形式放出。', en: 'η = 1 − 300/400 = 0.25, so W = 0.25 · 200 J = 50 J. The remaining 150 J are given off as heat.' }
    },
    {
      q: { de: 'Ein ideales Gas dehnt sich isotherm aus und nimmt dabei 80 J Wärme auf. Wie viel Arbeit verrichtet es?', zh: '理想气体等温膨胀，吸收了 80 J 热量。它对外做了多少功？', en: 'An ideal gas expands isothermally and takes in 80 J of heat. How much work does it do?' },
      options: [
        { de: '80 J', zh: '80 J', en: '80 J' },
        { de: '0 J', zh: '0 J', en: '0 J' },
        { de: 'mehr als 80 J', zh: '多于 80 J', en: 'more than 80 J' }
      ],
      answer: 0,
      explain: { de: 'T ist konstant, also ändert sich die innere Energie nicht. Die ganze Wärme wird als Arbeit abgegeben.', zh: 'T 不变，内能不变。吸收的热量全部以功的形式输出。', en: 'T is constant, so the internal energy does not change. All the heat is given out as work.' }
    },
    {
      q: { de: 'Eine Carnot-Maschine arbeitet zwischen 600 K und 300 K. Du darfst eine Temperatur um 50 K ändern. Womit steigt der Wirkungsgrad am stärksten?', zh: '卡诺热机工作在 600 K 和 300 K 之间。你可以把一个温度改变 50 K。哪种改法使效率提高最多？', en: 'A Carnot engine works between 600 K and 300 K. You may change one temperature by 50 K. Which change raises the efficiency most?' },
      options: [
        { de: 'T_k auf 250 K senken', zh: '把 T_k 降到 250 K', en: 'lower T_c to 250 K' },
        { de: 'T_h auf 650 K erhöhen', zh: '把 T_h 升到 650 K', en: 'raise T_h to 650 K' },
        { de: 'beides wirkt gleich stark', zh: '两者效果相同', en: 'both have the same effect' }
      ],
      answer: 0,
      explain: { de: 'T_k = 250 K: η = 1 − 250/600 ≈ 58 %. T_h = 650 K: η = 1 − 300/650 ≈ 54 %.', zh: 'T_k = 250 K：η = 1 − 250/600 ≈ 58 %。T_h = 650 K：η = 1 − 300/650 ≈ 54 %。', en: 'T_c = 250 K: η = 1 − 250/600 ≈ 58 %. T_h = 650 K: η = 1 − 300/650 ≈ 54 %.' }
    }
  ],
  ledger: [
    { v: 3.99, calc: () => 0.04 * 0.08314 * 600 / 0.5, note: 'p at start' },
    { v: 2.00, calc: () => 0.04 * 0.08314 * 600 / 1, note: 'p after step 1' },
    { v: 5.66, calc: () => Math.pow(2, 2.5), note: 'V3' },
    { v: 0.18, calc: () => 0.04 * 0.08314 * 300 / Math.pow(2, 2.5), note: 'p after step 2' },
    { v: 2.83, calc: () => 0.5 * Math.pow(2, 2.5), note: 'V4' },
    { v: 0.35, calc: () => 0.04 * 0.08314 * 300 / (0.5 * Math.pow(2, 2.5)), note: 'p after step 3' },
    { v: 138.3, calc: () => 0.04 * 8.314 * 600 * Math.log(2), note: 'Q_h' },
    { v: 69.2, calc: () => 0.04 * 8.314 * 300 * Math.log(2), note: 'Q_c = W' },
    { v: 387.7, calc: () => 0.04 * 8.314 * (600 * Math.log(2) + 2.5 * 300), note: 'net work after step 2' },
    { v: 318.6, calc: () => 0.04 * 8.314 * (300 * Math.log(2) + 2.5 * 300), note: 'net work after step 3' },
    { v: 249.4, calc: () => 2.5 * 0.04 * 8.314 * 300, note: 'work of one adiabat' },
    { v: 25, calc: () => 100 * (1 - 450 / 600), note: 'eta of A and B' },
    { v: 34.6, calc: () => 0.04 * 8.314 * 150 * Math.log(2), note: 'W engine A' },
    { v: 23.1, calc: () => 0.04 * 8.314 * 100 * Math.log(2), note: 'W engine B' },
    { v: 0.3326, calc: () => 0.04 * 8.314, note: 'n·R' },
    { v: 50, calc: () => 100 * (1 - 300 / 600), note: 'eta' },
    { v: 92, calc: () => 100 * (1 - 27 / 327), approx: true, note: 'wrong Celsius eta' },
    { v: 50, calc: () => (1 - 300 / 400) * 200, note: 'quiz 1 work' },
    { v: 150, calc: () => 200 - 50, note: 'quiz 1 waste heat' },
    { v: 327, calc: () => 600 - 273.15, approx: true, note: '600 K in °C' },
    { v: 27, calc: () => 300 - 273.15, approx: true, note: '300 K in °C' },
    { v: 0.25, calc: () => 1 - 300 / 400, note: 'eta in quiz 1' },
    { v: 0.5, calc: () => 1 - 300 / 600, note: 'eta as fraction' },
    { v: 58, calc: () => 100 * (1 - 250 / 600), approx: true, note: 'quiz 3 a' },
    { v: 54, calc: () => 100 * (1 - 300 / 650), approx: true, note: 'quiz 3 b' }
  ]
});
