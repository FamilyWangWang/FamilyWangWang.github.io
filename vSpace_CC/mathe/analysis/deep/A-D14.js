/* A-D14 · Wissen: Räuber und Beute / 捕食者与猎物 / Predators and prey */
{
/* same Runge–Kutta integration and statistics as sims/ode3d.js (mode 'lv'), used by the ledger */
const orbit = (x0, y0, e = 0) => {
  const a = 0.8 - e, g = 0.6 + e, F = (x, y) => [a * x - 0.4 * x * y, 0.2 * x * y - g * y], dt = 0.005, P = [[0, x0, y0]];
  let x = x0, y = y0, t = 0;
  for (let i = 0; i < 6000; i++) {
    const k1 = F(x, y), k2 = F(x + dt / 2 * k1[0], y + dt / 2 * k1[1]), k3 = F(x + dt / 2 * k2[0], y + dt / 2 * k2[1]), k4 = F(x + dt * k3[0], y + dt * k3[1]);
    x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); t += dt;
    if (i % 4 === 3) P.push([t, x, y]);
  }
  return P;
};
const peaks = (P, j, s = 1) => P.filter((p, i) => i > 0 && i < P.length - 1 && s * p[j] > s * P[i - 1][j] && s * p[j] >= s * P[i + 1][j]);
const P22 = () => orbit(2, 2);

Lab.deep({
  id: 'A-D14',
  lead: {
    de: 'Zwei Arten, die sich gegenseitig beeinflussen, beschreibt man mit zwei **gekoppelten** [[differentialgleichung|Differentialgleichungen]]. Im Lotka-Volterra-Modell schwanken Beute und Räuber dadurch immer wieder auf und ab, zeitlich gegeneinander versetzt.',
    zh: '两个相互影响的物种，可以用两个**相互耦合**的[[differentialgleichung]]来描述。在洛特卡–沃尔泰拉模型中，猎物和捕食者因此反复增减，而且两者在时间上相互错开。',
    en: 'Two species that influence each other are described by two **coupled** [[differentialgleichung|differential equations]]. In the Lotka–Volterra model, prey and predators therefore rise and fall again and again, shifted against each other in time.'
  },
  seen: {
    de: `Im Labor läuft die Zeit t nach rechts, die Beute x (Hasen) nach vorn und die Räuber y (Füchse) nach oben. Eine Einheit bedeutet 1000 Tiere. Die violette Kurve zeigt beide Populationen zugleich.

Zuerst solltest du vorhersagen, wer bei x(0) = 2 und y(0) = 2 früher sein Maximum erreicht. Dann hast du die **Schatten auf die Wände** eingeschaltet: Auf dem Boden liegt x(t), auf der Rückwand y(t), auf der linken Wand die Bahn in der (x, y)-Ebene. Dort ist die Kurve geschlossen. Die Anzeige nennt die [[periode|Periode]] ≈ 9,2 und die ersten Maxima: Beute bei t = 4,9, Räuber erst bei t = 6,9. Ein Umlauf sieht so aus:

<table><tr><th>Zeit t</th><th>Beute x</th><th>Räuber y</th><th>Was passiert?</th></tr><tr><td>0</td><td>2</td><td>2</td><td>Beute am kleinsten</td></tr><tr><td>≈ 2,6</td><td>3</td><td>1,41</td><td>Räuber am kleinsten</td></tr><tr><td>≈ 4,9</td><td>4,29</td><td>2</td><td>Beute am größten</td></tr><tr><td>≈ 6,9</td><td>3</td><td>2,73</td><td>Räuber am größten</td></tr><tr><td>≈ 9,2</td><td>2</td><td>2</td><td>wieder am Start</td></tr></table>

Danach hast du Startwerte gesucht, bei denen sich nichts ändert: x(0) = 3 und y(0) = 2. Zuletzt kam der Fischfang dazu. Mit dem Regler **Fischfang e** = 0,2 liegt dieses [[gleichgewicht|Gleichgewicht]] bei x = 4 und y = 1,5.`,
    zh: `在实验室里，时间 t 向右，猎物 x（兔子）向前，捕食者 y（狐狸）向上。一个单位表示 1000 只动物。紫色曲线同时显示两个种群。

一开始你要预测：当 x(0) = 2、y(0) = 2 时，谁先达到最大值。接着你打开了**投影到墙上**：地面上是 x(t)，后墙上是 y(t)，左墙上是 (x, y) 平面中的轨道。那里的曲线是闭合的。读数给出[[periode]] ≈ 9.2 以及第一个极大值：猎物在 t = 4.9，捕食者到 t = 6.9 才达到。一圈的过程如下：

<table><tr><th>时间 t</th><th>猎物 x</th><th>捕食者 y</th><th>发生了什么？</th></tr><tr><td>0</td><td>2</td><td>2</td><td>猎物最少</td></tr><tr><td>≈ 2.6</td><td>3</td><td>1.41</td><td>捕食者最少</td></tr><tr><td>≈ 4.9</td><td>4.29</td><td>2</td><td>猎物最多</td></tr><tr><td>≈ 6.9</td><td>3</td><td>2.73</td><td>捕食者最多</td></tr><tr><td>≈ 9.2</td><td>2</td><td>2</td><td>回到起点</td></tr></table>

然后你寻找使一切保持不变的初值：x(0) = 3、y(0) = 2。最后加入了捕捞。把**捕捞率 e** 的滑块调到 0.2，这个[[gleichgewicht]]点就位于 x = 4、y = 1.5。`,
    en: `In the lab, time t runs to the right, prey x (hares) towards you and predators y (foxes) upwards. One unit means 1000 animals. The purple curve shows both populations at once.

First you had to predict who reaches its maximum earlier with x(0) = 2 and y(0) = 2. Then you switched on the **Shadows on the walls**: x(t) lies on the floor, y(t) on the back wall, and the orbit in the (x, y) plane on the left wall. There the curve is closed. The readout gives the [[periode|period]] ≈ 9.2 and the first maxima: prey at t = 4.9, predators only at t = 6.9. One round looks like this:

<table><tr><th>Time t</th><th>Prey x</th><th>Predators y</th><th>What happens?</th></tr><tr><td>0</td><td>2</td><td>2</td><td>prey smallest</td></tr><tr><td>≈ 2.6</td><td>3</td><td>1.41</td><td>predators smallest</td></tr><tr><td>≈ 4.9</td><td>4.29</td><td>2</td><td>prey largest</td></tr><tr><td>≈ 6.9</td><td>3</td><td>2.73</td><td>predators largest</td></tr><tr><td>≈ 9.2</td><td>2</td><td>2</td><td>back at the start</td></tr></table>

After that you looked for start values where nothing changes: x(0) = 3 and y(0) = 2. Finally fishing was added. With the slider **Fishing e** = 0.2, this [[gleichgewicht|equilibrium]] lies at x = 4 and y = 1.5.`
  },
  why: {
    de: `**Die Gleichungen lesen.** Klammert man aus, sieht man, wer wann wächst (ohne Fischfang):

x′ = x · (0,8 − 0,4 · y)    y′ = y · (0,2 · x − 0,6)

Die Klammer ist die Wachstumsrate pro Tier. Da x und y positiv sind, entscheidet allein die Klammer über das Vorzeichen der [[ableitung|Ableitung]]. Die Beute wächst, wenn es **weniger** als 2 Räubereinheiten gibt. Die Räuber wachsen, wenn es **mehr** als 3 Beuteeinheiten gibt. Das Produkt x · y steht für die Begegnungen: Doppelt so viele Hasen oder doppelt so viele Füchse bedeuten doppelt so viele Begegnungen.

**Warum hinken die Räuber hinterher?** Die Geraden x = 3 und y = 2 teilen die Ebene in vier Felder, die nacheinander durchlaufen werden:

<ul><li>wenig Räuber, viel Beute: beide wachsen;</li><li>viel Räuber, viel Beute: Beute sinkt, Räuber wachsen noch;</li><li>viel Räuber, wenig Beute: beide sinken;</li><li>wenig Räuber, wenig Beute: Beute erholt sich, Räuber sinken noch.</li></ul>

Die Räuber reagieren also nicht darauf, ob die Beute gerade steigt, sondern darauf, ob genug Beute da ist. Es ist wie bei einer Heizung: Der Raum wird wärmer, solange mehr Wärme zugeführt wird, als verloren geht, auch wenn man den Regler schon zurückdreht. Bei kleinen Schwankungen beträgt der Versatz fast genau eine Viertelperiode, sonst nur ungefähr.

**Warum ist der Mittelwert immer gleich dem Gleichgewicht?** Nach der Kettenregel ist die Ableitung von ln x gleich x′/x, also 0,8 − 0,4 · y. Nach genau einer Periode T hat x wieder denselben Wert, also auch ln x. Integriert man diese Ableitung über eine Periode, erhält man die gesamte Änderung von ln x, und die ist null:

0 = 0,8 · T − 0,4 · (Integral von y über eine Periode)

Teilt man durch T, folgt: Mittelwert von y = 0,8/0,4 = 2. Genauso liefert ln y den Mittelwert von x = 0,6/0,2 = 3. Die Startwerte kommen in der Rechnung nicht vor.

**Fischfang** ändert nur die Zahlen in den Klammern: Aus 0,8 wird 0,8 − e, aus 0,6 wird 0,6 + e. Dieselbe Rechnung gibt die Mittelwerte x = (0,6 + e)/0,2 und y = (0,8 − e)/0,4. Die Beute nimmt im Mittel zu, die Räuber nehmen ab. Das ist das **Volterra-Prinzip**. Es gilt im Modell, solange e kleiner als 0,8 ist.`,
    zh: `**读懂方程。** 提取公因子，就能看出谁在什么时候增长（无捕捞时）：

x′ = x · (0.8 − 0.4 · y)    y′ = y · (0.2 · x − 0.6)

括号里是每只动物的增长率。由于 x 和 y 都是正数，[[ableitung]]的正负只由括号决定。当捕食者**少于** 2 个单位时，猎物增长。当猎物**多于** 3 个单位时，捕食者增长。乘积 x · y 表示相遇的次数：兔子多一倍或狐狸多一倍，相遇次数就多一倍。

**为什么捕食者滞后？** 直线 x = 3 和 y = 2 把平面分成四个区域，轨道依次经过：

<ul><li>捕食者少、猎物多：两者都增长；</li><li>捕食者多、猎物多：猎物减少，捕食者仍在增长；</li><li>捕食者多、猎物少：两者都减少；</li><li>捕食者少、猎物少：猎物恢复，捕食者仍在减少。</li></ul>

可见，捕食者的增减不取决于猎物此刻是否在增加，而取决于猎物是否足够多。这就像取暖：只要供给的热量多于散失的热量，房间就继续变暖，即使旋钮已经在往回拧。当波动很小时，错开的时间几乎正好是四分之一周期，否则只是大约如此。

**为什么平均值总等于平衡点？** 由链式法则，ln x 的导数是 x′/x，即 0.8 − 0.4 · y。经过恰好一个周期 T 后，x 回到原值，ln x 也一样。把这个导数在一个周期上积分，就得到 ln x 的总变化量，它等于零：

0 = 0.8 · T − 0.4 ·（y 在一个周期上的积分）

两边除以 T 得：y 的平均值 = 0.8/0.4 = 2。同样，由 ln y 得 x 的平均值 = 0.6/0.2 = 3。计算中根本没有用到初值。

**捕捞**只改变括号里的数：0.8 变成 0.8 − e，0.6 变成 0.6 + e。同样的计算给出平均值 x = (0.6 + e)/0.2 和 y = (0.8 − e)/0.4。猎物的平均值上升，捕食者的平均值下降。这就是**沃尔泰拉原理**。在模型中，只要 e 小于 0.8，它就成立。`,
    en: `**Reading the equations.** If you factor them, you see who grows when (without fishing):

x′ = x · (0.8 − 0.4 · y)    y′ = y · (0.2 · x − 0.6)

The bracket is the growth rate per animal. Since x and y are positive, the bracket alone decides the sign of the [[ableitung|derivative]]. The prey grows if there are **fewer** than 2 units of predators. The predators grow if there are **more** than 3 units of prey. The product x · y stands for the encounters: twice as many hares or twice as many foxes mean twice as many encounters.

**Why do the predators lag behind?** The lines x = 3 and y = 2 divide the plane into four regions, which are passed one after another:

<ul><li>few predators, much prey: both grow;</li><li>many predators, much prey: prey falls, predators still grow;</li><li>many predators, little prey: both fall;</li><li>few predators, little prey: prey recovers, predators still fall.</li></ul>

So the predators do not react to whether the prey is rising at the moment, but to whether there is enough prey. It is like heating: the room keeps getting warmer as long as more heat is supplied than is lost, even while you are already turning the dial down. For small fluctuations the shift is almost exactly a quarter period, otherwise only roughly.

**Why is the mean always equal to the equilibrium?** By the chain rule, the derivative of ln x is x′/x, that is 0.8 − 0.4 · y. After exactly one period T, x has the same value again, and so has ln x. Integrating this derivative over one period gives the total change of ln x, and that is zero:

0 = 0.8 · T − 0.4 · (integral of y over one period)

Dividing by T gives: mean of y = 0.8/0.4 = 2. In the same way ln y gives the mean of x = 0.6/0.2 = 3. The start values do not appear in the calculation.

**Fishing** only changes the numbers in the brackets: 0.8 becomes 0.8 − e, 0.6 becomes 0.6 + e. The same calculation gives the means x = (0.6 + e)/0.2 and y = (0.8 − e)/0.4. On average the prey increases and the predators decrease. This is **Volterra's principle**. In the model it holds as long as e is smaller than 0.8.`
  },
  formula: {
    intro: {
      de: 'Das Lotka-Volterra-Modell mit Fischfang. Gesucht ist das Gleichgewicht, in dem beide Arten vorhanden sind. Dort sind beide Ableitungen null.',
      zh: '带捕捞的洛特卡–沃尔泰拉模型。我们要找两个物种都存在的平衡点。在那里两个导数都为零。',
      en: 'The Lotka–Volterra model with fishing. We look for the equilibrium at which both species are present. There both derivatives are zero.'
    },
    eq: {
      de: 'x′ = (0,8 − e)·x − 0,4·x·y    y′ = 0,2·x·y − (0,6 + e)·y',
      zh: 'x′ = (0.8 − e)·x − 0.4·x·y    y′ = 0.2·x·y − (0.6 + e)·y',
      en: 'x′ = (0.8 − e)·x − 0.4·x·y    y′ = 0.2·x·y − (0.6 + e)·y'
    },
    read: {
      de: 'x Strich gleich Klammer 0,8 minus e, mal x, minus 0,4 mal x mal y. y Strich gleich 0,2 mal x mal y minus Klammer 0,6 plus e, mal y.',
      zh: 'x 撇等于括号 0.8 减 e 乘 x，减去 0.4 乘 x 乘 y。y 撇等于 0.2 乘 x 乘 y，减去括号 0.6 加 e 乘 y。',
      en: 'x prime equals, bracket 0.8 minus e, times x, minus 0.4 times x times y. y prime equals 0.2 times x times y minus, bracket 0.6 plus e, times y.'
    },
    symbols: [
      ['x', { de: 'Beute, in 1000 Tieren', zh: '猎物数量，单位 1000 只', en: 'prey, in units of 1000 animals' }],
      ['y', { de: 'Räuber, in 1000 Tieren', zh: '捕食者数量，单位 1000 只', en: 'predators, in units of 1000 animals' }],
      ['t', { de: 'Zeit in Zeiteinheiten des Modells', zh: '时间，用模型的时间单位', en: 'time in the time units of the model' }],
      ['x′, y′', { de: 'Änderungsraten pro Zeiteinheit', zh: '每单位时间的变化率', en: 'rates of change per time unit' }],
      ['e', { de: 'Fischfang: entnommener Anteil pro Zeiteinheit', zh: '捕捞率：每单位时间取走的比例', en: 'fishing: fraction removed per time unit' }]
    ],
    example: {
      de: `Gleichgewicht für e = 0,2:

x′ = 0 mit x > 0: 0,6 − 0,4 · y = 0, also y = **1,5**

y′ = 0 mit y > 0: 0,2 · x − 0,8 = 0, also x = **4**

Ohne Fischfang war es x = 3, y = 2. Im Mittel gibt es jetzt eine Einheit Beute mehr und eine halbe Einheit Räuber weniger.`,
      zh: `e = 0.2 时的平衡点：

x′ = 0 且 x > 0：0.6 − 0.4 · y = 0，所以 y = **1.5**

y′ = 0 且 y > 0：0.2 · x − 0.8 = 0，所以 x = **4**

没有捕捞时是 x = 3、y = 2。现在平均猎物多了一个单位，捕食者少了半个单位。`,
      en: `Equilibrium for e = 0.2:

x′ = 0 with x > 0: 0.6 − 0.4 · y = 0, so y = **1.5**

y′ = 0 with y > 0: 0.2 · x − 0.8 = 0, so x = **4**

Without fishing it was x = 3, y = 2. On average there is now one unit more prey and half a unit fewer predators.`
    },
    deeper: {
      de: 'Warum sind die Bahnen geschlossen? Betrachte (ohne Fischfang) H(x, y) = 0,2·x − 0,6·ln x + 0,4·y − 0,8·ln y. Ableiten mit der Kettenregel gibt H′ = (0,2·x − 0,6)·x′/x + (0,4·y − 0,8)·y′/y. Setzt man x′/x = 0,8 − 0,4·y und y′/y = 0,2·x − 0,6 ein, heben sich beide Summanden auf: H′ = 0. Jede Bahn bleibt also auf einer Höhenlinie von H. H hat nur ein Tal mit dem tiefsten Punkt (3 | 2), seine Höhenlinien sind geschlossene Kurven um diesen Punkt. Auf einer solchen Kurve liegt kein Ruhepunkt: Die Bahn läuft ganz herum, kommt wieder am Start an, und alles wiederholt sich.',
      zh: '轨道为什么是闭合的？考虑（无捕捞时）H(x, y) = 0.2·x − 0.6·ln x + 0.4·y − 0.8·ln y。用链式法则求导得 H′ = (0.2·x − 0.6)·x′/x + (0.4·y − 0.8)·y′/y。代入 x′/x = 0.8 − 0.4·y 和 y′/y = 0.2·x − 0.6，两项相互抵消：H′ = 0。所以每条轨道都停留在 H 的一条等高线上。H 只有一个“山谷”，最低点是 (3 | 2)，它的等高线是环绕该点的闭合曲线。这样的曲线上没有静止点，所以轨道会绕完整整一圈回到起点，然后一切重复。',
      en: 'Why are the orbits closed? Consider (without fishing) H(x, y) = 0.2·x − 0.6·ln x + 0.4·y − 0.8·ln y. Differentiating with the chain rule gives H′ = (0.2·x − 0.6)·x′/x + (0.4·y − 0.8)·y′/y. Inserting x′/x = 0.8 − 0.4·y and y′/y = 0.2·x − 0.6, the two terms cancel: H′ = 0. So every orbit stays on one contour line of H. H has just one valley with its lowest point at (3 | 2), and its contour lines are closed curves around this point. There is no rest point on such a curve: the orbit goes all the way round, returns to its start, and everything repeats.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn es am meisten Beute gibt, gibt es auch am meisten Räuber.“', zh: '“猎物最多的时候，捕食者也最多。”', en: '"When there is the most prey, there are also the most predators."' },
      fix: {
        de: 'Am Maximum der Beute ist (ohne Fischfang) y = 2 und x größer als 3. Die Räuber wachsen also noch. Beim Start bei (2 | 2) sind sie erst bei t ≈ 6,9 am größten, die Beute schon bei t ≈ 4,9.',
        zh: '（无捕捞时）猎物达到最大值时，y = 2 而 x 大于 3，所以捕食者还在增长。从 (2 | 2) 出发时，捕食者要到 t ≈ 6.9 才最多，猎物在 t ≈ 4.9 就已最多。',
        en: 'At the maximum of the prey (without fishing), y = 2 and x is greater than 3, so the predators are still growing. Starting from (2 | 2) they are largest only at t ≈ 6.9, the prey already at t ≈ 4.9.'
      }
    },
    {
      claim: { de: '„Mit der Zeit beruhigen sich die Schwankungen, und alles landet im Gleichgewicht.“', zh: '“时间久了波动就会平息，最后停在平衡点。”', en: '"In time the fluctuations calm down and everything ends up at the equilibrium."' },
      fix: {
        de: 'Nicht in diesem Modell: Die Bahn in der (x, y)-Ebene ist geschlossen, die Ausschläge bleiben gleich groß. Nur wer genau im Gleichgewicht startet, bleibt dort. In der Natur wirken weitere Einflüsse, die das Modell nicht enthält.',
        zh: '在这个模型里不会：(x, y) 平面中的轨道是闭合的，波动幅度保持不变。只有恰好从平衡点出发，才会停在那里。自然界中还有模型没有包含的其他影响因素。',
        en: 'Not in this model: the orbit in the (x, y) plane is closed, and the swings stay equally large. Only a start exactly at the equilibrium stays there. In nature there are further influences that the model does not contain.'
      }
    },
    {
      claim: { de: '„Wenn man beide Arten befischt, werden im Mittel beide weniger.“', zh: '“同时捕捞两个物种，两者的平均数量都会减少。”', en: '"If both species are fished, both become fewer on average."' },
      fix: {
        de: 'Die Beute wird im Mittel mehr: bei e = 0,2 sind es 4 statt 3 Einheiten. Sie verliert zwar Tiere durch den Fang, hat aber auch weniger Feinde.',
        zh: '猎物的平均数量反而增加：e = 0.2 时是 4 个单位而不是 3 个。它虽然因捕捞而损失个体，但天敌也少了。',
        en: 'The prey becomes more numerous on average: with e = 0.2 it is 4 units instead of 3. It does lose animals to the catch, but it also has fewer enemies.'
      }
    },
    {
      claim: { de: '„Wer mit mehr Hasen startet, hat auf Dauer im Mittel mehr Hasen.“', zh: '“开始时兔子越多，长期的平均数量就越多。”', en: '"If you start with more hares, you will have more hares on average in the long run."' },
      fix: {
        de: 'Ein anderer Start kann auf eine andere Schleife führen, mit anderen Höchstwerten und anderer Periode. Der Mittelwert über eine Periode bleibt ohne Fischfang aber bei 3 Beute- und 2 Räubereinheiten.',
        zh: '换一组初值，可能落到另一条闭合曲线上，最大值和周期也随之改变。但无捕捞时，一个周期内的平均值始终是 3 个单位猎物和 2 个单位捕食者。',
        en: 'A different start can lead to a different loop, with different peak values and a different period. But without fishing the mean over one period remains 3 units of prey and 2 of predators.'
      }
    }
  ],
  life: {
    de: `**Fischerei:** Der Biologe Umberto D’Ancona bemerkte in Statistiken von Häfen an der Adria, dass während des Ersten Weltkriegs, als wenig gefischt wurde, der Anteil der Raubfische gestiegen war. Er fragte den Mathematiker Vito Volterra, der daraufhin dieses Modell untersuchte. Alfred Lotka hatte unabhängig davon ähnliche Gleichungen aufgestellt.

**Schädlingsbekämpfung:** Ein Gift, das Schädlinge und ihre Fressfeinde trifft, kann die Schädlinge am Ende häufiger machen. So geschah es in Kalifornien, als DDT den Marienkäfer traf, der eine Schildlaus auf Zitrusbäumen in Schach hielt.

**Wildtiere:** Die Pelzstatistiken der kanadischen Hudson’s Bay Company zeigen bei Luchs und Schneeschuhhase Schwankungen von rund zehn Jahren. Die wirklichen Ursachen sind allerdings vielfältiger als unser Modell, etwa spielt auch das Futter der Hasen eine Rolle.

Gekoppelte Differentialgleichungen gibt es auch in der Mechanik. Das zeigt das nächste Thema, **Gekoppelte Pendel: Eigenschwingungen und Schwebung**.`,
    zh: `**渔业：** 生物学家翁贝托·丹科纳（Umberto D’Ancona）在亚得里亚海港口的统计数据中注意到，第一次世界大战期间捕鱼很少，掠食性鱼类的比例却上升了。他请教数学家维托·沃尔泰拉，沃尔泰拉于是研究了这个模型。阿尔弗雷德·洛特卡此前已独立提出过类似的方程。

**害虫防治：** 一种同时杀伤害虫及其天敌的药剂，最终可能使害虫更多。加利福尼亚就发生过这种事：DDT 杀伤了控制柑橘树上一种介壳虫的瓢虫。

**野生动物：** 加拿大哈得孙湾公司的毛皮统计显示，猞猁和白靴兔的数量大约以十年为周期波动。不过真实原因比我们的模型复杂，例如兔子的食物也起作用。

力学中也有耦合微分方程。下一个主题**耦合摆：本征振动与拍**就会展示这一点。`,
    en: `**Fisheries:** the biologist Umberto D'Ancona noticed in statistics from ports on the Adriatic that during the First World War, when there was little fishing, the share of predatory fish had risen. He asked the mathematician Vito Volterra, who then studied this model. Alfred Lotka had set up similar equations independently.

**Pest control:** a poison that hits both pests and their natural enemies can make the pests more common in the end. This happened in California when DDT hit the ladybird that had kept a scale insect on citrus trees in check.

**Wildlife:** the fur records of the Canadian Hudson's Bay Company show fluctuations of roughly ten years for lynx and snowshoe hare. The real causes are, however, more varied than our model; the hares' food also plays a part, for example.

Coupled differential equations also occur in mechanics. The next topic shows this: **Coupled pendulums: normal modes and beats**.`
  },
  quiz: [
    {
      q: { de: 'Ohne Fischfang (e = 0) gibt es gerade x = 5 und y = 1. Was geschieht in diesem Augenblick?', zh: '无捕捞（e = 0）时，此刻 x = 5、y = 1。这一瞬间发生什么？', en: 'Without fishing (e = 0) there are currently x = 5 and y = 1. What is happening at this moment?' },
      options: [
        { de: 'Beute und Räuber nehmen beide zu.', zh: '猎物和捕食者都在增加。', en: 'Prey and predators are both increasing.' },
        { de: 'Die Beute nimmt zu, die Räuber nehmen ab.', zh: '猎物增加，捕食者减少。', en: 'The prey increases, the predators decrease.' },
        { de: 'Die Beute nimmt ab, die Räuber nehmen zu.', zh: '猎物减少，捕食者增加。', en: 'The prey decreases, the predators increase.' },
        { de: 'Beide nehmen ab.', zh: '两者都在减少。', en: 'Both are decreasing.' }
      ],
      answer: 0,
      explain: { de: 'x′ = 5 · (0,8 − 0,4 · 1) = 2 > 0 und y′ = 1 · (0,2 · 5 − 0,6) = 0,4 > 0.', zh: 'x′ = 5 · (0.8 − 0.4 · 1) = 2 > 0，y′ = 1 · (0.2 · 5 − 0.6) = 0.4 > 0。', en: 'x′ = 5 · (0.8 − 0.4 · 1) = 2 > 0 and y′ = 1 · (0.2 · 5 − 0.6) = 0.4 > 0.' }
    },
    {
      q: { de: 'Der Fischfang ist e = 0,4. Wo liegt das Gleichgewicht mit beiden Arten (x | y)?', zh: '捕捞率 e = 0.4。两个物种都存在的平衡点 (x | y) 在哪里？', en: 'The fishing rate is e = 0.4. Where is the equilibrium with both species (x | y)?' },
      options: [
        { de: '(5 | 1)', zh: '(5 | 1)', en: '(5 | 1)' },
        { de: '(3 | 2)', zh: '(3 | 2)', en: '(3 | 2)' },
        { de: '(1 | 5)', zh: '(1 | 5)', en: '(1 | 5)' },
        { de: '(4 | 1,5)', zh: '(4 | 1.5)', en: '(4 | 1.5)' }
      ],
      answer: 0,
      explain: { de: 'x = (0,6 + 0,4)/0,2 = 5 und y = (0,8 − 0,4)/0,4 = 1.', zh: 'x = (0.6 + 0.4)/0.2 = 5，y = (0.8 − 0.4)/0.4 = 1。', en: 'x = (0.6 + 0.4)/0.2 = 5 and y = (0.8 − 0.4)/0.4 = 1.' }
    },
    {
      q: { de: 'Auf einer Bahn um das Gleichgewicht (ohne Fischfang) hat die Beute gerade ihr Maximum erreicht. Was tun die Räuber in diesem Augenblick?', zh: '在环绕平衡点的一条轨道上（无捕捞），猎物刚好达到最大值。此刻捕食者在做什么？', en: 'On an orbit around the equilibrium (without fishing), the prey has just reached its maximum. What are the predators doing at this moment?' },
      options: [
        { de: 'Sie nehmen noch zu.', zh: '仍在增加。', en: 'They are still increasing.' },
        { de: 'Sie haben ebenfalls ihr Maximum.', zh: '也达到了最大值。', en: 'They are also at their maximum.' },
        { de: 'Sie nehmen bereits ab.', zh: '已经在减少。', en: 'They are already decreasing.' }
      ],
      answer: 0,
      explain: { de: 'Am Maximum ist x′ = 0, also y = 2, und x liegt über 3. Dann ist y′ = y · (0,2 · x − 0,6) > 0.', zh: '最大值处 x′ = 0，即 y = 2，且 x 大于 3。于是 y′ = y · (0.2 · x − 0.6) > 0。', en: 'At the maximum x′ = 0, so y = 2, and x is above 3. Then y′ = y · (0.2 · x − 0.6) > 0.' }
    }
  ],
  ledger: [
    { v: 9.2, calc: () => { const m = peaks(P22(), 1); return (m[m.length - 1][0] - m[0][0]) / (m.length - 1); }, note: 'period of orbit (2|2)' },
    { v: 4.9, calc: () => peaks(P22(), 1)[0][0], note: 'first prey maximum, time' },
    { v: 6.9, calc: () => peaks(P22(), 2)[0][0], note: 'first predator maximum, time' },
    { v: 2.6, calc: () => peaks(P22(), 2, -1)[0][0], note: 'first predator minimum, time' },
    { v: 4.29, calc: () => peaks(P22(), 1)[0][1], note: 'largest prey on orbit (2|2)' },
    { v: 2.73, calc: () => peaks(P22(), 2)[0][2], note: 'largest predators on orbit (2|2)' },
    { v: 1.41, calc: () => peaks(P22(), 2, -1)[0][2], note: 'smallest predators on orbit (2|2)' },
    { v: 1.5, calc: () => (0.8 - 0.2) / 0.4, note: 'y* at e = 0.2' },
    { v: 0.8, calc: () => 0.6 + 0.2, note: 'constant in y bracket at e = 0.2' },
    { v: 0.6, calc: () => 0.8 - 0.2, note: 'constant in x bracket at e = 0.2' },
    { v: 0.4, calc: () => 0.2 * 5 - 0.6, note: 'quiz 1: y′ at (5|1)' },
    { v: 1000, calc: () => 1000, note: 'animals per unit (lesson)' },
    { v: 0.2, calc: () => 0.2, note: 'coefficient and fishing rate e (lesson)' }
  ]
});
}
