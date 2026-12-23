/* U-D03 · Wissen: Warum nicht jeden Monat eine Finsternis? / 为什么不是每个月都有交食？ / Why not an eclipse every month? */
/* same model as moonBeta / eclipse in sims/cosmos3d.js */
const LS = d => (d - 100) / 1.0146;                       // solar longitude from the ascending node, degrees
const BETA = (d, full) => (full ? -1 : 1) * 5.1 * Math.sin(LS(d) * Math.PI / 180);
const ECL = (d, full) => Math.abs(BETA(d, full)) < (full ? 1.0 : 1.5);
const edge = (from, step, full) => { let d = from; while (ECL(d + step, full)) d += step; return d; };
const HALF = lim => Math.asin(lim / 5.1) * 180 / Math.PI;  // half width of a season, degrees
Lab.deep({
  id: 'U-D03',
  lead: {
    de: 'Neumond und Vollmond gibt es jeden Monat, eine Finsternis aber nicht. Die Mondbahn ist gegen die Bahn der Erde um 5,1° **geneigt**. Deshalb zieht der Mond meist über oder unter der Linie Sonne–Erde vorbei.',
    zh: '新月和满月每个月都有，交食却不是。月球轨道相对地球轨道**倾斜** 5.1°。因此月球大多从日地连线的上方或下方经过。',
    en: 'There is a new moon and a full moon every month, but not an eclipse. The Moon\'s orbit is **tilted** by 5.1° to the orbit of the Earth. So the Moon usually passes above or below the Sun–Earth line.'
  },
  seen: {
    de: `Im Labor hast du die Sonne in der Mitte, die Erde auf ihrer Bahn und den Mond auf einem kleinen, schrägen Kreis um die Erde gesehen. Die orange gestrichelte Linie ist die **Knotenlinie**. In ihr schneiden sich die Mondbahn und die Ebene der Erdbahn, die **Ekliptik**. Das Diagramm zeigt die **Breite β**, also den Winkelabstand des Mondes von der Ekliptik bei Neu- und Vollmond.

Zuerst hast du die Neigung ausgeschaltet. Dann steht β immer bei 0,0°: Bei jedem Neumond gibt es eine [[sonnenfinsternis|Sonnenfinsternis]], bei jedem Vollmond eine [[mondfinsternis|Mondfinsternis]].

Mit der echten Neigung sieht es anders aus. Am Tag 0 steht der Neumond 5,0° südlich der Ekliptik, das sind rund zehn Vollmondbreiten. Erst um Tag 100 passt es:

<table><tr><th>Tag</th><th>Neumond: Abstand β</th><th>Ergebnis</th></tr><tr><td>0</td><td>5,0° südlich</td><td>keine Finsternis</td></tr><tr><td>95</td><td>0,4° südlich</td><td>Sonnenfinsternis</td></tr><tr><td>130</td><td>2,5° nördlich</td><td>keine Finsternis</td></tr><tr><td>282</td><td>0,1° nördlich</td><td>Sonnenfinsternis</td></tr></table>

Eine Sonnenfinsternis meldet das Labor von Tag 83 bis Tag 117 und noch einmal von Tag 266 bis Tag 299. Die Sichtlinie wird dann rot.

**Beachte:** Im Labor darfst du an jedem Tag Neumond oder Vollmond einstellen. In Wirklichkeit kommt der Neumond nur etwa alle 29,5 Tage. Das Labor zeigt also, ob eine Finsternis möglich **wäre**.`,
    zh: `在实验室里，你看到太阳在中间，地球在它的轨道上，月球在绕地球的一个倾斜小圆上。橙色虚线是**交点线**：月球轨道和地球轨道平面（**黄道**）沿这条线相交。图表给出**黄纬 β**，也就是新月和满月时月球离黄道的角距离。

你先关掉了倾斜。这时 β 一直是 0.0°：每次新月都有[[sonnenfinsternis]]，每次满月都有[[mondfinsternis]]。

用真实的倾角，情况就不同了。第 0 天时，新月在黄道以南 5.0°，大约相当于十个满月的宽度。到第 100 天前后才合适：

<table><tr><th>天数</th><th>新月：距离 β</th><th>结果</th></tr><tr><td>0</td><td>以南 5.0°</td><td>没有交食</td></tr><tr><td>95</td><td>以南 0.4°</td><td>日食</td></tr><tr><td>130</td><td>以北 2.5°</td><td>没有交食</td></tr><tr><td>282</td><td>以北 0.1°</td><td>日食</td></tr></table>

实验室在第 83 天到第 117 天报告日食，第 266 天到第 299 天又报告一次。这时视线变成红色。

**注意：** 在实验室里，任何一天都可以设成新月或满月。实际上新月大约每 29.5 天才有一次。所以实验室显示的是这一天**能否**发生交食。`,
    en: `In the lab you saw the Sun in the middle, the Earth on its orbit and the Moon on a small tilted circle around the Earth. The orange dashed line is the **line of nodes**. Along it the Moon's orbit cuts the plane of the Earth's orbit, the **ecliptic**. The diagram shows the **latitude β**, the angular distance of the Moon from the ecliptic at new and full moon.

First you switched the tilt off. Then β is always 0.0°: there is a [[sonnenfinsternis|solar eclipse]] at every new moon and a [[mondfinsternis|lunar eclipse]] at every full moon.

With the real tilt things are different. On day 0 the new moon is 5.0° south of the ecliptic, about ten full-moon widths. Only around day 100 does it fit:

<table><tr><th>Day</th><th>New moon: distance β</th><th>Result</th></tr><tr><td>0</td><td>5.0° south</td><td>no eclipse</td></tr><tr><td>95</td><td>0.4° south</td><td>solar eclipse</td></tr><tr><td>130</td><td>2.5° north</td><td>no eclipse</td></tr><tr><td>282</td><td>0.1° north</td><td>solar eclipse</td></tr></table>

The lab reports a solar eclipse from day 83 to day 117 and again from day 266 to day 299. The line of sight then turns red.

**Note:** in the lab you may set a new or full moon on any day. In reality a new moon comes only about every 29.5 days. So the lab shows whether an eclipse **would** be possible.`
  },
  why: {
    de: `Für eine Finsternis müssen Sonne, Erde und Mond fast genau auf einer Geraden liegen. Bei Neumond oder Vollmond stimmt die Richtung nur „von oben gesehen“. Ob auch die Höhe stimmt, entscheidet die Neigung.

Stell dir zwei Reifen mit gemeinsamem Mittelpunkt vor, die leicht gegeneinander gekippt sind. Sie treffen sich nur an zwei gegenüberliegenden Stellen. Diese Schnittpunkte der Mondbahn mit der Ekliptik heißen **Knoten**. Nur dort liegt der Mond genau in der Ekliptik.

Die Knotenlinie behält im Lauf eines Jahres fast dieselbe Richtung im Raum, während die Erde um die Sonne läuft. Deshalb zeigt sie nur zweimal ungefähr zur Sonne. Dann findet ein Neumond oder Vollmond in der Nähe eines Knotens statt. Diese Zeiten heißen **Finsternisjahreszeiten**.

**Warum gerade 1,5° und 1,0°?** Sonne, Mond und Erdschatten sind keine Punkte. Der Mond muss die Sonne nicht genau mittig treffen. Außerdem sehen Beobachter an verschiedenen Orten der Erde den nahen Mond in leicht verschiedenen Richtungen. Darum reicht für eine Sonnenfinsternis irgendwo auf der Erde ungefähr |β| < 1,5°. Bei einer Mondfinsternis muss der Mond in den [[kernschatten|Kernschatten]] der Erde eintauchen; hier gilt ungefähr |β| < 1,0°.

**Modell und Wirklichkeit:** Das Labor hält die Knotenlinie fest und rechnet mit festen Grenzen. In Wirklichkeit dreht sich die Knotenlinie langsam rückwärts, einmal in etwa 18,6 Jahren. Die Finsternisjahreszeiten kommen deshalb jedes Jahr rund 19 Tage früher. Auch die Grenzwinkel schwanken etwas, weil sich die Abstände ändern. Die Neigung ist im 3D-Bild dreifach überhöht, und Größen und Abstände sind nicht maßstäblich.`,
    zh: `要发生交食，太阳、地球和月球必须几乎严格在一条直线上。新月或满月时，只是“从上往下看”方向对了。高低是否也对，由倾角决定。

想象两个同心的圆环，彼此稍稍倾斜。它们只在两个相对的位置相交。月球轨道与黄道的这两个交点叫做**交点**。只有在那里，月球才正好位于黄道上。

地球绕太阳运行时，交点线在一年里在空间中的方向几乎不变。因此它只有两次大致指向太阳。这时新月或满月发生在交点附近。这些时间叫做**食季**。

**为什么是 1.5° 和 1.0°？** 太阳、月球和地影都不是点。月球不必正对太阳中心。而且地球上不同地点的观测者看近处的月球，方向略有不同。所以要在地球上某处看到日食，大约只需 |β| < 1.5°。月食则要求月球进入地球的[[kernschatten]]，大约需要 |β| < 1.0°。

**模型与现实：** 实验室让交点线固定不动，界限角度也固定。实际上交点线缓慢后退，大约 18.6 年转一圈。因此食季每年大约提前 19 天。由于距离在变化，界限角度也略有变动。3D 画面中的倾角放大了三倍，大小和距离都未按比例。`,
    en: `For an eclipse the Sun, Earth and Moon must lie almost exactly on a straight line. At new or full moon the direction is right only "seen from above". Whether the height is right too depends on the tilt.

Imagine two hoops with a common centre, slightly tipped against each other. They meet at only two opposite places. These crossing points of the Moon's orbit with the ecliptic are called **nodes**. Only there is the Moon exactly in the ecliptic.

During one year the line of nodes keeps almost the same direction in space while the Earth goes round the Sun. So only twice does it point roughly towards the Sun. Then a new or full moon happens near a node. These times are called **eclipse seasons**.

**Why 1.5° and 1.0°?** The Sun, the Moon and the Earth's shadow are not points. The Moon need not hit the centre of the Sun. Also, observers at different places on the Earth see the nearby Moon in slightly different directions. So for a solar eclipse somewhere on the Earth roughly |β| < 1.5° is enough. For a lunar eclipse the Moon has to enter the [[kernschatten|umbra]] of the Earth; here roughly |β| < 1.0° applies.

**Model and reality:** the lab keeps the line of nodes fixed and uses fixed limits. In reality the line of nodes slowly turns backwards, once in about 18.6 years. So the eclipse seasons come about 19 days earlier each year. The limiting angles also vary a little because the distances change. The tilt is drawn three times larger in the 3D picture, and sizes and distances are not to scale.`
  },
  formula: {
    intro: {
      de: 'Wie weit der Mond bei Neumond von der Ekliptik entfernt ist, hängt davon ab, wie weit die Sonne (von der Erde aus gesehen) vom Knoten entfernt ist. Weil die Neigung klein ist, genügt diese Näherung:',
      zh: '新月时月球离黄道多远，取决于（从地球上看）太阳离交点多远。由于倾角很小，用下面的近似就够了：',
      en: 'How far the new moon is from the ecliptic depends on how far the Sun (seen from the Earth) is from the node. Because the tilt is small, this approximation is enough:'
    },
    eq: 'β = i · sin(λ − Ω)',
    read: {
      de: 'Beta gleich i mal Sinus von Lambda minus Omega; bei Vollmond mit umgekehrtem Vorzeichen.',
      zh: '贝塔等于 i 乘以（兰姆达减欧米伽）的正弦；满月时符号相反。',
      en: 'Beta equals i times the sine of lambda minus omega; at full moon the sign is reversed.'
    },
    symbols: [
      ['β', { de: 'Breite: Winkelabstand des Mondes von der Ekliptik, in Grad (positiv = nördlich)', zh: '黄纬：月球离黄道的角距离，单位度（正值表示以北）', en: 'latitude: angular distance of the Moon from the ecliptic, in degrees (positive = north)' }],
      ['i', { de: 'Neigung der Mondbahn gegen die Ekliptik: 5,1°', zh: '月球轨道相对黄道的倾角：5.1°', en: 'tilt of the Moon\'s orbit to the ecliptic: 5.1°' }],
      ['λ − Ω', { de: 'Winkel zwischen der Richtung zur Sonne und dem aufsteigenden Knoten; im Labor (Tag − 100) : 1,0146 in Grad', zh: '太阳方向与升交点之间的角度；实验室中为 (天数 − 100) ÷ 1.0146，单位度', en: 'angle between the direction of the Sun and the ascending node; in the lab (day − 100) ÷ 1.0146 in degrees' }]
    ],
    example: {
      de: `**Tag 95:** λ − Ω = (95 − 100) : 1,0146 ≈ −4,9°. Also β = 5,1° · sin(−4,9°) ≈ −0,4°. Der Betrag ist kleiner als 1,5°: Sonnenfinsternis möglich.

**Länge einer Finsternisjahreszeit:** Grenzfall 5,1° · sin(λ − Ω) = 1,5° ergibt λ − Ω ≈ 17,1°. Das entspricht rund 17 Tagen vor und nach dem Knotendurchgang, zusammen etwa 35 Tage. Das ist länger als die 29,5 Tage von Neumond zu Neumond. Darum fällt in jede Finsternisjahreszeit mindestens ein Neumond.`,
      zh: `**第 95 天：** λ − Ω = (95 − 100) ÷ 1.0146 ≈ −4.9°。于是 β = 5.1° · sin(−4.9°) ≈ −0.4°。绝对值小于 1.5°：可能发生日食。

**食季有多长：** 临界情况 5.1° · sin(λ − Ω) = 1.5°，得到 λ − Ω ≈ 17.1°。这相当于太阳经过交点前后各约 17 天，合计约 35 天。它比两次新月之间的 29.5 天长。所以每个食季里至少有一次新月。`,
      en: `**Day 95:** λ − Ω = (95 − 100) ÷ 1.0146 ≈ −4.9°. So β = 5.1° · sin(−4.9°) ≈ −0.4°. Its size is below 1.5°: a solar eclipse is possible.

**Length of an eclipse season:** the limiting case 5.1° · sin(λ − Ω) = 1.5° gives λ − Ω ≈ 17.1°. That means about 17 days before and after the Sun passes the node, about 35 days together. This is longer than the 29.5 days from one new moon to the next. So every eclipse season contains at least one new moon.`
    },
    deeper: {
      de: `Für die Mondfinsternis gilt die engere Grenze: 5,1° · sin(λ − Ω) = 1,0° ergibt λ − Ω ≈ 11,3°. Im Labor meldet der Vollmond deshalb nur von Tag 89 bis Tag 111 und von Tag 272 bis Tag 294 eine Mondfinsternis, je rund 23 Tage. Das ist kürzer als ein Monat: In diesem Modell kann eine Finsternisjahreszeit auch ohne Kernschatten-Mondfinsternis vorübergehen.`,
      zh: `月食的界限更严：5.1° · sin(λ − Ω) = 1.0°，得到 λ − Ω ≈ 11.3°。因此在实验室里，满月只在第 89 天到第 111 天、第 272 天到第 294 天报告月食，每段大约 23 天。这比一个月短：在这个模型里，一个食季也可能没有本影月食就过去了。`,
      en: `For the lunar eclipse the narrower limit applies: 5.1° · sin(λ − Ω) = 1.0° gives λ − Ω ≈ 11.3°. So in the lab a full moon reports a lunar eclipse only from day 89 to day 111 and from day 272 to day 294, about 23 days each. That is shorter than a month: in this model an eclipse season can pass without an umbral lunar eclipse.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Mondphasen entstehen durch den Schatten der Erde.“', zh: '“月相是地球的影子造成的。”', en: '"The phases of the Moon are caused by the Earth\'s shadow."' },
      fix: {
        de: 'Nein. Die [[mondphase|Mondphase]] zeigt, wie viel von der sonnenbeschienenen Mondhälfte wir sehen. Der Erdschatten trifft den Mond nur bei einer Mondfinsternis.',
        zh: '不对。[[mondphase]]表示我们能看到月球被太阳照亮那一半的多少。只有月食时地影才落到月球上。',
        en: 'No. The [[mondphase|phase of the Moon]] shows how much of the sunlit half of the Moon we see. The Earth\'s shadow reaches the Moon only during a lunar eclipse.'
      }
    },
    {
      claim: { de: '„Finsternisse sind selten, weil die Erdachse schief steht.“', zh: '“交食少见是因为地轴倾斜。”', en: '"Eclipses are rare because the Earth\'s axis is tilted."' },
      fix: {
        de: 'Die Schrägstellung der Erdachse ist für die Jahreszeiten wichtig, nicht hierfür. Entscheidend ist die Neigung der **Mondbahn** gegen die Ekliptik.',
        zh: '地轴的倾斜对四季很重要，与此无关。关键是**月球轨道**相对黄道的倾角。',
        en: 'The tilt of the Earth\'s axis matters for the seasons, not for this. What counts is the tilt of the **Moon\'s orbit** to the ecliptic.'
      }
    },
    {
      claim: { de: '„Die Finsternisjahreszeiten liegen jedes Jahr in denselben Monaten.“', zh: '“食季每年都在相同的月份。”', en: '"The eclipse seasons fall in the same months every year."' },
      fix: {
        de: 'Nur im Modell mit fester Knotenlinie. In Wirklichkeit dreht sich die Knotenlinie, und die Zeitfenster wandern jedes Jahr um rund 19 Tage nach vorn.',
        zh: '只有在交点线固定的模型里才是这样。实际上交点线在转动，时间窗口每年大约提前 19 天。',
        en: 'Only in a model with a fixed line of nodes. In reality the line of nodes turns, and the windows move about 19 days earlier each year.'
      }
    },
    {
      claim: { de: '„Eine Sonnenfinsternis sieht man auf der ganzen Tagseite der Erde.“', zh: '“日食在地球整个昼半球都能看到。”', en: '"A solar eclipse is seen on the whole day side of the Earth."' },
      fix: {
        de: 'Der Schatten des Mondes bedeckt nur einen Teil der Erde. Auch bei einer totalen Sonnenfinsternis ist sie nur in einem schmalen Streifen total. In einem viel größeren Gebiet daneben, im [[halbschatten|Halbschatten]], sieht man sie nur teilweise. Manche Sonnenfinsternisse sind nirgends total.',
        zh: '月球的影子只覆盖地球的一部分。即使是日全食，也只有在狭窄的一条带内能看到全食；旁边大得多的区域位于[[halbschatten]]中，只能看到偏食。有些日食在任何地方都不是全食。',
        en: 'The Moon\'s shadow covers only part of the Earth. Even a total solar eclipse is total only in a narrow strip. In a much larger region beside it, in the [[halbschatten|penumbra]], it is seen only as a partial one. Some solar eclipses are total nowhere.'
      }
    }
  ],
  life: {
    de: `**Am Himmel:** Am 11. August 1999 lag ein Teil Süddeutschlands im Kernschatten: eine totale Sonnenfinsternis. Am 2. August 2027 ist eine totale Sonnenfinsternis unter anderem in Südspanien und Nordafrika zu sehen, in Deutschland nur teilweise. Schau nie ohne geeignete Finsternisbrille in die Sonne.

**Roter Mond:** Bei einer totalen Mondfinsternis wird der Mond oft kupferrot. Die Lufthülle der Erde lenkt etwas Sonnenlicht in den Schatten. Blaues Licht wird auf diesem Weg stärker gestreut, deshalb kommt vor allem rotes Licht an.

**Vorhersagen:** Schon in der Antike kannte man den **Saros-Zyklus**: Nach etwa 18 Jahren und 11 Tagen wiederholt sich eine Finsternis in ähnlicher Form.

In der nächsten Lektion „Das Hertzsprung-Russell-Diagramm“ geht es um die Sterne selbst: um ihre Temperatur und ihre Leuchtkraft.`,
    zh: `**天上：** 1999 年 8 月 11 日，德国南部部分地区位于本影中，看到了日全食。2027 年 8 月 2 日，西班牙南部和北非等地可以看到日全食，德国只能看到偏食。没有合格的日食眼镜，绝对不要直视太阳。

**红月亮：** 月全食时月球常常呈古铜色。地球大气把一部分阳光偏折进了影子里。途中蓝光被散射得更厉害，所以到达月球的主要是红光。

**预报：** 古代人就已经知道**沙罗周期**：大约 18 年零 11 天后，一次交食会以相似的样子重现。

下一课“赫罗图”讲恒星本身：它们的温度和光度。`,
    en: `**In the sky:** on 11 August 1999 part of southern Germany lay in the umbra: a total solar eclipse. On 2 August 2027 a total solar eclipse can be seen in southern Spain and North Africa, among other places, and only as a partial one in Germany. Never look at the Sun without proper eclipse glasses.

**Red Moon:** during a total lunar eclipse the Moon often turns copper red. The Earth's atmosphere bends some sunlight into the shadow. On the way blue light is scattered more strongly, so mainly red light arrives.

**Predictions:** the **saros cycle** was already known in antiquity: after about 18 years and 11 days an eclipse repeats in a similar form.

The next lesson, "The Hertzsprung–Russell diagram", is about the stars themselves: their temperature and their luminosity.`
  },
  quiz: [
    {
      q: { de: 'Im Modell des Labors: Am Tag 115 ist die Breite des Mondes bei Neu- und Vollmond 1,3° groß. Grenzen: Sonnenfinsternis |β| < 1,5°, Mondfinsternis |β| < 1,0°. Was ist möglich?', zh: '按实验室的模型：第 115 天时，新月和满月的月球黄纬大小都是 1.3°。界限：日食 |β| < 1.5°，月食 |β| < 1.0°。什么可能发生？', en: 'In the lab\'s model: on day 115 the size of the Moon\'s latitude at new and full moon is 1.3°. Limits: solar eclipse |β| < 1.5°, lunar eclipse |β| < 1.0°. What is possible?' },
      options: [
        { de: 'bei Neumond eine Sonnenfinsternis, bei Vollmond keine Mondfinsternis', zh: '新月时有日食，满月时没有月食', en: 'a solar eclipse at new moon, no lunar eclipse at full moon' },
        { de: 'bei Vollmond eine Mondfinsternis, bei Neumond keine Sonnenfinsternis', zh: '满月时有月食，新月时没有日食', en: 'a lunar eclipse at full moon, no solar eclipse at new moon' },
        { de: 'beide Finsternisse', zh: '两种交食都可能', en: 'both eclipses' },
        { de: 'keine der beiden', zh: '两种都不可能', en: 'neither' }
      ],
      answer: 0,
      explain: { de: '1,3° ist kleiner als 1,5°, aber größer als 1,0°.', zh: '1.3° 小于 1.5°，但大于 1.0°。', en: '1.3° is smaller than 1.5° but larger than 1.0°.' }
    },
    {
      q: { de: 'Gedankenexperiment: Die Mondbahn wäre nur um 1° geneigt, die Grenze für eine Sonnenfinsternis bliebe |β| < 1,5°. Wann gäbe es eine Sonnenfinsternis?', zh: '思想实验：假设月球轨道只倾斜 1°，日食界限仍是 |β| < 1.5°。什么时候会发生日食？', en: 'Thought experiment: the Moon\'s orbit is tilted by only 1°, the limit for a solar eclipse stays |β| < 1.5°. When would there be a solar eclipse?' },
      options: [
        { de: 'bei jedem Neumond', zh: '每次新月', en: 'at every new moon' },
        { de: 'nur in zwei Finsternisjahreszeiten pro Jahr', zh: '每年只在两个食季里', en: 'only in two eclipse seasons per year' },
        { de: 'nie', zh: '从不', en: 'never' }
      ],
      answer: 0,
      explain: { de: 'β wäre höchstens 1° groß, also immer unter der Grenze von 1,5°.', zh: 'β 最大只有 1°，总是低于 1.5° 的界限。', en: 'β would be at most 1°, so always below the limit of 1.5°.' }
    },
    {
      q: { de: 'Warum gibt es zwei Finsternisjahreszeiten pro Jahr und nicht nur eine?', zh: '为什么每年有两个食季，而不是一个？', en: 'Why are there two eclipse seasons per year and not just one?' },
      options: [
        { de: 'Die Sonne steht (von der Erde aus gesehen) nacheinander nahe beiden Knoten.', zh: '（从地球上看）太阳先后靠近两个交点。', en: 'Seen from the Earth, the Sun comes near each of the two nodes in turn.' },
        { de: 'Weil es zwei Arten von Finsternissen gibt: eine für die Sonne, eine für den Mond.', zh: '因为有两种交食：一种日食，一种月食。', en: 'Because there are two kinds of eclipse: one for the Sun, one for the Moon.' },
        { de: 'Weil die Erde im Sommer und im Winter der Sonne am nächsten ist.', zh: '因为地球在夏天和冬天离太阳最近。', en: 'Because the Earth is closest to the Sun in summer and in winter.' }
      ],
      answer: 0,
      explain: { de: 'Die Knotenlinie hat zwei Enden. Während eines Umlaufs der Erde zeigt erst das eine, dann das andere zur Sonne. In jeder Finsternisjahreszeit sind beide Finsternisarten an die Nähe desselben Knotens gebunden.', zh: '交点线有两端。地球公转一圈中，先是一端、后是另一端指向太阳。在每个食季里，两种交食都要求靠近同一个交点。', en: 'The line of nodes has two ends. During one orbit of the Earth first one, then the other points towards the Sun. In each eclipse season both kinds of eclipse are tied to the same node.' }
    }
  ],
  ledger: [
    { v: 5.0, calc: () => Math.abs(BETA(0, false)), note: 'latitude new moon day 0 (readout)' },
    { v: 10, calc: () => Math.round(Math.abs(BETA(0, false)) / 0.52), note: 'in Moon diameters of about 0.52 deg' },
    { v: 0.4, calc: () => Math.abs(BETA(95, false)), note: 'day 95' },
    { v: 2.5, calc: () => Math.abs(BETA(130, false)), note: 'day 130' },
    { v: 0.1, calc: () => Math.abs(BETA(282, false)), note: 'day 282' },
    { v: 1.3, calc: () => Math.abs(BETA(115, false)), note: 'quiz day 115' },
    { v: 83, calc: () => edge(100, -1, false), note: 'first solar day' },
    { v: 117, calc: () => edge(100, 1, false), note: 'last solar day' },
    { v: 266, calc: () => edge(282, -1, false), note: 'second season first day' },
    { v: 299, calc: () => edge(282, 1, false), note: 'second season last day' },
    { v: 89, calc: () => edge(100, -1, true), note: 'first lunar day' },
    { v: 111, calc: () => edge(100, 1, true), note: 'last lunar day' },
    { v: 272, calc: () => edge(282, -1, true), note: 'lunar second season first' },
    { v: 294, calc: () => edge(282, 1, true), note: 'lunar second season last' },
    { v: 23, calc: () => edge(100, 1, true) - edge(100, -1, true) + 1, note: 'lunar window days' },
    { v: 4.9, calc: () => Math.abs(LS(95)), note: 'angle from node day 95' },
    { v: 17.1, calc: () => HALF(1.5), note: 'solar half width deg' },
    { v: 17, calc: () => Math.round(HALF(1.5) * 1.0146), note: 'solar half width days' },
    { v: 35, calc: () => edge(100, 1, false) - edge(100, -1, false) + 1, note: 'solar window days' },
    { v: 11.3, calc: () => HALF(1.0), note: 'lunar half width deg' },
    { v: 19, calc: () => Math.round(365.25 - 346.62), note: 'shift per year: year minus eclipse year' }
  ]
});
