/* R-C03 · Wissen: Aktivierungsenergie und Katalyse / 活化能与催化 / Activation energy and catalysis */
Lab.deep({
  id: 'R-C03',
  lead: {
    de: 'Teilchen reagieren nur, wenn sie mit genügend Energie zusammenstoßen. Diese Mindestenergie heißt [[aktivierungsenergie]] Eₐ. Wärme liefert mehr Teilchen mit genug Energie, ein [[katalysator]] dagegen senkt die Hürde selbst.',
    zh: '粒子只有带着足够的能量相撞，才能发生反应。这个最低能量叫作[[aktivierungsenergie]] Eₐ。加热使能量足够的粒子变多，而[[katalysator]]则是把门槛本身降低。',
    en: 'Particles react only if they collide with enough energy. This minimum energy is called the [[aktivierungsenergie]] Eₐ. Heating gives more particles enough energy, whereas a [[katalysator]] lowers the hurdle itself.'
  },
  seen: {
    de: `**Das Modell.** In der flachen Wanne flogen blaue Teilchen umher und stießen zusammen. Nur manchmal blitzte es auf: Zwei Teilchen wurden für kurze Zeit orange, sie hatten reagiert. Oben zählte das Labor die Reaktionen der letzten 10 Sekunden. Diese Zahl schwankt zufällig.

**Der Berg.** Im Diagramm „Energieverlauf“ führte der Weg von den Edukten über den Übergangszustand hinab zu den Produkten. Der Anstieg bis zum Gipfel ist Eₐ. Der Höhenunterschied zwischen Anfang und Ende ist die Reaktionsenergie ΔH.

**Die Verteilung.** Im Diagramm „Energieverteilung“ sahst du, wie viele Teilchen welche Energie haben. Die farbige Fläche rechts von Eₐ steht für die Teilchen, die genug Energie haben. Bei 20 °C waren das im Modell 4,6 %.

**Erwärmen und Katalysator.** Du hast die Temperatur auf mindestens 80 °C erhöht: Die Kurve wurde flacher und breiter, die gestrichelte graue Kurve zeigte zum Vergleich 20 °C. Danach hast du den Katalysator eingeschaltet. Ein zweiter, niedrigerer Berg erschien (lila, gestrichelt). Unter den Diagrammen standen diese Werte:

<table><tr><th>Einstellung</th><th>Anteil mit E ≥ Eₐ</th><th>Geschwindigkeit</th></tr><tr><td>20 °C</td><td>4,6 %</td><td>×1,0</td></tr><tr><td>80 °C</td><td>8,4 %</td><td>×2,0</td></tr><tr><td>20 °C mit Katalysator</td><td>26 %</td><td>×5,7</td></tr></table>

Die Geschwindigkeit ist immer mit 20 °C ohne Katalysator verglichen.`,
    zh: `**模型。** 蓝色粒子在扁平的槽里飞来飞去，互相碰撞。只是偶尔会闪一下：两个粒子短时间变成橙色，说明它们发生了反应。上方显示最近 10 秒内的反应次数，这个数字是随机起伏的。

**那座山。** 在“能量变化”图中，道路从反应物出发，越过过渡态，再向下到达生成物。从起点到山顶的高度就是 Eₐ。起点和终点的高度差是反应热 ΔH。

**能量分布。** 在“能量分布”图中，你看到了有多少粒子具有怎样的能量。Eₐ 右侧的彩色面积代表能量足够的粒子。在 20 °C 时，模型中它们占 4.6 %。

**升温和催化剂。** 你把温度升到了至少 80 °C：曲线变得更平、更宽，灰色虚线保留着 20 °C 的曲线供比较。接着你打开了催化剂，出现了第二座更矮的山（紫色虚线）。图下方显示过这样的数值：

<table><tr><th>设置</th><th>E ≥ Eₐ 的比例</th><th>反应速率</th></tr><tr><td>20 °C</td><td>4.6 %</td><td>×1.0</td></tr><tr><td>80 °C</td><td>8.4 %</td><td>×2.0</td></tr><tr><td>20 °C，有催化剂</td><td>26 %</td><td>×5.7</td></tr></table>

反应速率总是与 20 °C、无催化剂的情况相比。`,
    en: `**The model.** In the flat tray, blue particles flew around and collided. Only now and then was there a flash: two particles turned orange for a short time, they had reacted. At the top the lab counted the reactions of the last 10 seconds. This number fluctuates randomly.

**The hill.** In the chart "Energy profile" the path led from the reactants over the transition state down to the products. The climb to the top is Eₐ. The difference in height between start and end is the reaction energy ΔH.

**The distribution.** In the chart "Energy distribution" you saw how many particles have which energy. The coloured area to the right of Eₐ stands for the particles that have enough energy. At 20 °C that was 4.6 % in the model.

**Heating and catalyst.** You raised the temperature to at least 80 °C: the curve became flatter and wider, and the dashed grey curve showed 20 °C for comparison. Then you switched on the catalyst. A second, lower hill appeared (purple, dashed). Below the charts you could read these values:

<table><tr><th>Setting</th><th>Share with E ≥ Eₐ</th><th>Rate</th></tr><tr><td>20 °C</td><td>4.6 %</td><td>×1.0</td></tr><tr><td>80 °C</td><td>8.4 %</td><td>×2.0</td></tr><tr><td>20 °C with catalyst</td><td>26 %</td><td>×5.7</td></tr></table>

The rate is always compared with 20 °C without catalyst.`
  },
  why: {
    de: `**Erst lösen, dann knüpfen.** In den Edukten halten Bindungen die Atome zusammen. Damit neue Stoffe entstehen, müssen diese Bindungen erst gedehnt oder gebrochen werden. Das kostet Energie, auch wenn beim Bilden der neuen Bindungen später mehr frei wird. Die Energie dafür stammt meist aus der Bewegung der Teilchen beim Zusammenstoß. So beschreibt es die [[stosstheorie]].

**Zwei Bedingungen.** Ein Stoß führt nur zur Reaktion, wenn er mindestens Eₐ mitbringt und die Teilchen passend zueinander ausgerichtet sind. Das Labor zeigt nur die Energie, die Ausrichtung lässt es weg.

**Vergleich:** Eine Kugel soll aus einer Mulde über einen Hügel in ein tieferes Tal. Unten wäre sie „gern“, aber ohne kräftigen Schubs rollt sie nur zurück. Deshalb verbrennt Papier an der Luft nicht von allein, obwohl die Verbrennung [[exotherm]] ist: Man muss sie erst anzünden. Danach liefert die frei werdende Wärme die Energie für die nächsten Teilchen.

**Warum hilft Wärme so viel?** Bei höherer Temperatur bewegen sich die Teilchen schneller. Sie stoßen etwas häufiger zusammen, doch wichtiger ist: Ein größerer Teil erreicht Eₐ. Im Modell steigt der Anteil von 20 °C auf 80 °C von 4,6 % auf 8,4 %, also auf etwa das 1,8-Fache. Die Geschwindigkeit steigt auf das Doppelte, der kleine Rest kommt von den häufigeren Stößen.

**Warum hilft ein Katalysator?** Er geht mit den Edukten eine kurzlebige Verbindung ein, oder sie lagern sich an seiner Oberfläche an. Dadurch entsteht ein anderer Weg in mehreren Schritten, dessen höchster Gipfel niedriger liegt. Am Ende wird der Katalysator wieder frei und kann das nächste Teilchenpaar umsetzen. Deshalb genügt oft eine kleine Menge.

**Was gleich bleibt.** Edukte und Produkte sind dieselben, also auch ΔH. Der Katalysator senkt den Berg für den Hinweg und den Rückweg gleichermaßen. Er bewirkt keine Reaktion, die energetisch nicht möglich ist.

**Modell und Wirklichkeit.** Damit man im Bild überhaupt Reaktionen sieht, ist Eₐ stark verkleinert. Bei echten Reaktionen ist der Anteil oft winzig, und eine Erwärmung oder ein Katalysator wirkt viel stärker als hier.`,
    zh: `**先拆开，再结合。** 反应物中的原子靠化学键结合在一起。要生成新物质，必须先把这些键拉长或拆开。这需要能量，即使之后形成新键时放出的能量更多。这份能量通常来自粒子碰撞时的运动。[[stosstheorie]]就是这样描述的。

**两个条件。** 只有当碰撞的能量至少达到 Eₐ，并且粒子的取向合适时，才会发生反应。实验室只表现能量，省略了取向。

**打个比方：** 一个球要从小坑里翻过小丘，滚进更深的山谷。球“愿意”待在低处，可是没有用力推一下，它只会滚回原地。所以纸在空气中不会自己烧起来，尽管燃烧是[[exotherm]]的：必须先点燃。之后，放出的热量又为下一批粒子提供能量。

**为什么加热作用这么大？** 温度较高时粒子运动得更快。它们碰撞得稍微频繁一些，但更重要的是：有更大比例的粒子达到 Eₐ。在模型中，从 20 °C 到 80 °C，这个比例从 4.6 % 增加到 8.4 %，大约是原来的 1.8 倍。反应速率翻了一倍，多出的那一点来自更频繁的碰撞。

**催化剂为什么有用？** 它与反应物结合成寿命很短的中间物，或者让反应物吸附在它的表面上。这样就出现了一条分几步走的新途径，其中最高的山顶也比原来低。最后催化剂重新游离出来，可以继续处理下一对粒子。所以往往少量就够了。

**什么保持不变。** 反应物和生成物还是原来的，所以 ΔH 也不变。催化剂把正向和逆向要翻的山降低同样多。它不能引起能量上本来不可能的反应。

**模型与现实。** 为了让画面中能看到反应，Eₐ 被大大缩小了。在真实反应中，这个比例往往极小，升温或催化剂的作用也比这里强得多。`,
    en: `**First loosen, then join.** In the reactants, bonds hold the atoms together. For new substances to form, these bonds must first be stretched or broken. That costs energy, even if more is released later when the new bonds form. This energy usually comes from the motion of the particles in the collision. That is how [[stosstheorie|collision theory]] describes it.

**Two conditions.** A collision leads to a reaction only if it brings at least Eₐ and the particles are suitably oriented. The lab shows only the energy and leaves out the orientation.

**Comparison:** A ball has to get out of a hollow, over a hill and into a deeper valley. It would "like" to be down there, but without a hard push it just rolls back. That is why paper does not burn in air by itself, although burning is [[exotherm]]: you have to light it first. After that, the released heat provides the energy for the next particles.

**Why does heat help so much?** At a higher temperature the particles move faster. They collide a little more often, but more important is that a larger share reaches Eₐ. In the model the share rises from 4.6 % at 20 °C to 8.4 % at 80 °C, about 1.8 times as much. The rate doubles, and the small remainder comes from the more frequent collisions.

**Why does a catalyst help?** It forms a short-lived compound with the reactants, or they settle on its surface. This opens another path in several steps whose highest summit is lower. At the end the catalyst is free again and can convert the next pair of particles. That is why a small amount is often enough.

**What stays the same.** Reactants and products are the same, so ΔH is too. The catalyst lowers the hill for the forward and the backward direction by the same amount. It cannot bring about a reaction that is impossible in terms of energy.

**Model and reality.** So that reactions can be seen in the picture at all, Eₐ is made much smaller. In real reactions the share is often tiny, and heating or a catalyst has a much stronger effect than here.`
  },
  formula: {
    intro: {
      de: 'Für viele echte Reaktionen nahe der Zimmertemperatur gibt es eine Faustregel, die [[rgt_regel]]: 10 K mehr machen eine Reaktion etwa zwei- bis viermal so schnell. Hier rechnest du mit dem vorsichtigen Faktor 2. Für das verkleinerte Modell im Labor gilt die Regel nicht.',
      zh: '对室温附近的许多真实反应，有一条经验规则，即[[rgt_regel]]：温度升高 10 K，反应大约快到原来的两到四倍。这里按保守的 2 倍计算。它不适用于实验室中缩小了 Eₐ 的模型。',
      en: 'For many real reactions near room temperature there is a rule of thumb, the [[rgt_regel]]: 10 K more makes a reaction about two to four times as fast. Here you use the cautious factor 2. The rule does not apply to the scaled-down model in the lab.'
    },
    eq: {
      de: 'v₂ ≈ v₁ · 2ⁿ    n = ΔT : 10 K',
      zh: 'v₂ ≈ v₁ · 2ⁿ    n = ΔT ÷ 10 K',
      en: 'v₂ ≈ v₁ · 2ⁿ    n = ΔT ÷ 10 K'
    },
    read: {
      de: '„Neue Geschwindigkeit ungefähr gleich alte Geschwindigkeit mal zwei hoch n.“',
      zh: '“新速率约等于原速率乘以二的 n 次方。”',
      en: '"New rate is about old rate times two to the power n."'
    },
    symbols: [
      ['v₁, v₂', { de: '[[reaktionsgeschwindigkeit]] vorher und nachher, in gleicher Einheit', zh: '升温前后的[[reaktionsgeschwindigkeit]]，单位相同', en: '[[reaktionsgeschwindigkeit]] before and after, in the same unit' }],
      ['ΔT', { de: 'Temperaturänderung, in K (1 K Unterschied = 1 °C Unterschied)', zh: '温度变化，单位 K（相差 1 K 即相差 1 °C）', en: 'change in temperature, in K (a difference of 1 K = 1 °C)' }],
      ['n', { de: 'Zahl der Schritte zu je 10 K', zh: '每步 10 K 的步数', en: 'number of steps of 10 K each' }]
    ],
    example: {
      de: 'Eine echte Reaktion, die der Regel mit dem Faktor 2 folgt, wird von 20 °C auf 50 °C erwärmt: ΔT = 30 K, also n = 3 und v₂ ≈ v₁ · 2³ = 8 · v₁. Sie läuft also ungefähr achtmal so schnell. Das Labormodell zeigt bei 50 °C nur ×1,5, weil sein Eₐ stark verkleinert ist.',
      zh: '一个按 2 倍规律变化的真实反应从 20 °C 加热到 50 °C：ΔT = 30 K，所以 n = 3，v₂ ≈ v₁ · 2³ = 8 · v₁。也就是说，它大约快到原来的 8 倍。实验室模型在 50 °C 时只显示 ×1.5，因为它的 Eₐ 被大大缩小了。',
      en: 'A real reaction that follows the rule with factor 2 is heated from 20 °C to 50 °C: ΔT = 30 K, so n = 3 and v₂ ≈ v₁ · 2³ = 8 · v₁. So it runs about eight times as fast. The lab model shows only ×1.5 at 50 °C because its Eₐ is made much smaller.'
    },
    deeper: {
      de: `**Rückwärts gerechnet.** Beim Abkühlen ist n negativ. Von 25 °C auf 5 °C ist n = −2, also v₂ ≈ v₁ : 4. Ein Vorgang, der sich daran hält, braucht im Kühlschrank rund viermal so lange.

**Grenzen.** Die Regel ist nur eine grobe Näherung. Enzyme zum Beispiel verlieren bei starker Hitze ihre Form, dann wird die Reaktion wieder langsamer.`,
      zh: `**反过来算。** 降温时 n 为负数。从 25 °C 到 5 °C，n = −2，所以 v₂ ≈ v₁ ÷ 4。遵循这一规则的过程，在冰箱里大约要花四倍的时间。

**适用范围。** 这条规则只是粗略的近似。例如酶在高温下会失去原有的形状，这时反应反而变慢。`,
      en: `**Going backwards.** When cooling, n is negative. From 25 °C to 5 °C, n = −2, so v₂ ≈ v₁ ÷ 4. A process that follows the rule takes about four times as long in the fridge.

**Limits.** The rule is only a rough approximation. Enzymes, for example, lose their shape in strong heat, and then the reaction slows down again.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine exotherme Reaktion braucht keine Aktivierungsenergie.“', zh: '“放热反应不需要活化能。”', en: '"An exothermic reaction needs no activation energy."' },
      fix: { de: 'Exotherm beschreibt nur, dass die Produkte am Ende weniger Energie haben. Davor liegt trotzdem ein Berg. Ein Streichholz muss erst durch Reiben heiß werden, bevor es brennt.', zh: '放热只说明生成物最终能量较低。在此之前仍然有一座山。火柴要先摩擦生热，才能燃烧起来。', en: 'Exothermic only says that the products have less energy at the end. There is still a hill before that. A match must first get hot by friction before it burns.' }
    },
    {
      claim: { de: '„Wärme senkt die Aktivierungsenergie.“', zh: '“加热会降低活化能。”', en: '"Heat lowers the activation energy."' },
      fix: { de: 'Die Höhe des Berges bleibt gleich. Beim Erwärmen haben nur mehr Teilchen genug Energie, um darüber zu kommen.', zh: '山的高度不变。加热只是让更多粒子有足够的能量翻过去。', en: 'The height of the hill stays the same. Heating only gives more particles enough energy to get over it.' }
    },
    {
      claim: { de: '„Der Katalysator wird bei der Reaktion verbraucht.“', zh: '“催化剂在反应中被消耗掉。”', en: '"The catalyst is used up in the reaction."' },
      fix: { de: 'Er macht in Zwischenschritten mit, liegt am Ende aber wieder vor. In der Praxis kann er trotzdem mit der Zeit unwirksam werden, etwa wenn Schmutzstoffe seine Oberfläche besetzen.', zh: '它参与中间步骤，但最后又重新出现。实际使用中，它仍可能慢慢失效，例如杂质占住了它的表面。', en: 'It takes part in intermediate steps but is there again at the end. In practice it can still become ineffective over time, for instance if pollutants cover its surface.' }
    },
    {
      claim: { de: '„Mit Katalysator entsteht am Ende mehr Energie oder mehr Produkt.“', zh: '“用了催化剂，最终放出的能量或得到的产物会更多。”', en: '"With a catalyst you get more energy or more product in the end."' },
      fix: { de: 'ΔH bleibt gleich, und die höchstmögliche Produktmenge aus derselben Menge Edukt auch. Der Katalysator sorgt nur dafür, dass es schneller geht.', zh: 'ΔH 不变，同样多的反应物最多能生成的产物量也不变。催化剂只是让反应更快完成。', en: 'ΔH stays the same, and so does the largest amount of product you can get from the same amount of reactant. The catalyst only makes it happen faster.' }
    }
  ],
  life: {
    de: `**Schnellkochtopf:** Im dicht verschlossenen Topf steigt der Druck, und das Wasser siedet erst bei rund 120 °C. Bei dieser Temperatur garen Kartoffeln deutlich schneller.

**Autoabgase:** Der Abgaskatalysator arbeitet erst, wenn er einige hundert Grad heiß ist. Kurz nach dem Kaltstart wirkt er deshalb noch kaum.

**Waschmittel:** Viele enthalten Enzyme, die Eiweiß- oder Fettflecken schon bei niedrigen Temperaturen abbauen.

**Wie geht es weiter?** In der nächsten Lektion „Das chemische Gleichgewicht“ lernst du Reaktionen kennen, die vorwärts und rückwärts laufen. Ein Katalysator beschleunigt dort beide Richtungen.`,
    zh: `**高压锅：** 密封的锅里压强升高，水要到大约 120 °C 才沸腾。在这个温度下，土豆熟得快得多。

**汽车尾气：** 尾气催化转化器要达到几百摄氏度才开始工作。所以冷车刚启动时，它几乎还不起作用。

**洗衣剂：** 很多洗衣剂含有酶，在较低温度下就能分解蛋白质或油脂污渍。

**接下来学什么？** 在下一课“化学平衡”中，你会认识既能正向又能逆向进行的反应。催化剂会同时加快这两个方向。`,
    en: `**Pressure cooker:** In the tightly closed pot the pressure rises, and water only boils at about 120 °C. At this temperature potatoes cook much faster.

**Car exhaust:** The catalytic converter only works once it is a few hundred degrees hot. So just after a cold start it has hardly any effect yet.

**Detergents:** Many contain enzymes that break down protein or fat stains even at low temperatures.

**What comes next?** In the next lesson, "Chemical equilibrium", you meet reactions that run forwards and backwards. There a catalyst speeds up both directions.`
  },
  quiz: [
    {
      q: { de: 'Im Modell steigt der Anteil der Teilchen mit E ≥ Eₐ durch den Katalysator bei 20 °C von 4,6 % auf 26 %. Warum?', zh: '在模型中，20 °C 时加入催化剂后，E ≥ Eₐ 的粒子比例从 4.6 % 升到 26 %。为什么？', en: 'In the model, at 20 °C the catalyst raises the share of particles with E ≥ Eₐ from 4.6 % to 26 %. Why?' },
      options: [
        { de: 'Die nötige Mindestenergie ist kleiner geworden.', zh: '所需的最低能量变小了。', en: 'The minimum energy needed has become smaller.' },
        { de: 'Die Teilchen sind schneller geworden.', zh: '粒子运动得更快了。', en: 'The particles have become faster.' },
        { de: 'Es sind mehr Teilchen in der Wanne.', zh: '槽里的粒子变多了。', en: 'There are more particles in the tray.' },
        { de: 'Die Produkte liegen jetzt energetisch tiefer.', zh: '生成物的能量现在更低了。', en: 'The products now lie lower in energy.' }
      ],
      answer: 0,
      explain: { de: 'Bei gleicher Temperatur bleibt die Verteilungskurve gleich. Nur die Grenze Eₐ rückt nach links, deshalb wird die Fläche rechts davon größer.', zh: '温度相同，分布曲线就不变。只是界线 Eₐ 向左移动，所以它右侧的面积变大。', en: 'At the same temperature the distribution curve stays the same. Only the limit Eₐ moves to the left, so the area to its right grows.' }
    },
    {
      q: { de: 'Wasserstoff und Sauerstoff reagieren stark exotherm, das Gemisch bleibt bei Zimmertemperatur ohne Funken und Katalysator aber lange unverändert. Warum?', zh: '氢气和氧气的反应剧烈放热，但在室温下没有火花和催化剂时，混合气体可以长时间保持不变。为什么？', en: 'Hydrogen and oxygen react strongly exothermically, yet at room temperature, without spark or catalyst, the mixture stays unchanged for a long time. Why?' },
      options: [
        { de: 'Fast kein Zusammenstoß erreicht die Aktivierungsenergie.', zh: '几乎没有碰撞能达到活化能。', en: 'Almost no collision reaches the activation energy.' },
        { de: 'Die Teilchen stoßen bei Zimmertemperatur nicht zusammen.', zh: '室温下粒子不发生碰撞。', en: 'At room temperature the particles do not collide.' },
        { de: 'Die Reaktionsenergie ΔH ist zu klein.', zh: '反应热 ΔH 太小。', en: 'The reaction energy ΔH is too small.' }
      ],
      answer: 0,
      explain: { de: 'Die Teilchen stoßen ständig zusammen, aber Eₐ ist viel größer als die übliche Stoßenergie. Ein Funke erhitzt eine kleine Stelle, dann heizt die frei werdende Wärme den Rest an.', zh: '粒子不停地碰撞，但 Eₐ 远大于通常的碰撞能量。火花使一小处变得很热，放出的热量再带动其余部分。', en: 'The particles collide all the time, but Eₐ is much larger than the usual collision energy. A spark heats a small spot, and the released heat then sets off the rest.' }
    },
    {
      q: { de: 'Eine Reaktion folgt der RGT-Regel mit dem Faktor 2. Man kühlt von 40 °C auf 20 °C ab. Wie ändert sich die Geschwindigkeit?', zh: '某反应符合范特霍夫（RGT）规则，倍数为 2。温度从 40 °C 降到 20 °C，速率怎样变化？', en: "A reaction follows the van 't Hoff (RGT) rule with factor 2. It is cooled from 40 °C to 20 °C. How does the rate change?" },
      options: [
        { de: 'Sie sinkt auf ein Viertel.', zh: '降到原来的四分之一。', en: 'It falls to a quarter.' },
        { de: 'Sie sinkt auf die Hälfte.', zh: '降到原来的一半。', en: 'It falls to a half.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie steigt auf das Vierfache.', zh: '增大到原来的四倍。', en: 'It rises to four times as much.' }
      ],
      answer: 0,
      explain: { de: 'Zwei Schritte zu je 10 K abwärts: Die Geschwindigkeit halbiert sich zweimal, es bleibt ein Viertel.', zh: '向下两步，每步 10 K：速率减半两次，剩下四分之一。', en: 'Two steps of 10 K downwards: the rate is halved twice, leaving a quarter.' }
    }
  ],
  ledger: [
    { v: 4.6, calc: () => { const x = 4; const e = z => { const t = 1 / (1 + 0.3275911 * z); return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); }; return 100 * (e(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x)); }, note: '% share, 20 °C, no catalyst' },
    { v: 8.4, calc: () => { const x = 4 * 293.15 / 353.15; const e = z => { const t = 1 / (1 + 0.3275911 * z); return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); }; return 100 * (e(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x)); }, note: '% share, 80 °C, no catalyst' },
    { v: 26, calc: () => { const x = 2; const e = z => { const t = 1 / (1 + 0.3275911 * z); return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); }; return 100 * (e(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x)); }, note: '% share, 20 °C, catalyst' },
    { v: 2.0, calc: () => Math.sqrt(353.15 / 293.15) * 8.427 / 4.601, note: 'relative rate, 80 °C' },
    { v: 5.7, calc: () => 26.146 / 4.601, note: 'relative rate, 20 °C with catalyst' },
    { v: 1.8, calc: () => 8.427 / 4.601, note: 'share ratio 80 °C / 20 °C' },
    { v: 1.5, calc: () => Math.sqrt(323.15 / 293.15) * 6.413 / 4.601, note: 'relative rate of model at 50 °C' },
    { v: 8, calc: () => Math.pow(2, (50 - 20) / 10), note: 'RGT factor for +30 K' },
    { v: 120, calc: () => 120, note: '°C, boiling point in pressure cooker (approx.)' }
  ]
});
