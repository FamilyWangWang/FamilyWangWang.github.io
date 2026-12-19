/* M-C21 · Wissen: Der Fallschirm: Luftwiderstand und Endgeschwindigkeit / 降落伞：空气阻力与终极速度 / The parachute: air resistance and terminal speed */
Lab.deep({
  id: 'M-C21',
  lead: {
    de: 'Wer fällt, wird zuerst schneller – aber nicht ewig. Der [[luftwiderstand]] wächst mit dem **Quadrat** der Geschwindigkeit, bis er so groß ist wie die [[gewichtskraft]]. Dann ist die Gesamtkraft null, und man fällt mit konstanter **Endgeschwindigkeit**. Ein großer Schirm macht den Luftwiderstand groß und die Endgeschwindigkeit klein.',
    zh: '下落的人起初越来越快——但不会一直加速。[[luftwiderstand]]随速度的**平方**增大，直到和[[gewichtskraft]]一样大。这时合力为零，人以恒定的**终极速度**下落。大伞使空气阻力变大，终极速度变小。',
    en: 'Whoever falls first gets faster – but not forever. The [[luftwiderstand]] grows with the **square** of the speed until it equals the [[gewichtskraft]]. Then the total force is zero and you fall at a constant **terminal speed**. A big canopy makes the air resistance large and the terminal speed small.'
  },
  seen: {
    de: `Am Anfang war die Person (80 kg) ohne Schirm eingestellt, A = 0. Das Labor zeigt dir: Endgeschwindigkeit **57,18 m/s**, das sind rund **206 km/h**. Der Luftwiderstand ist dann genauso groß wie die Gewichtskraft von etwa 785 N.

Stellst du den Schirm ein: Mit 10 m² sinkt man mit 9,88 m/s, mit 40 m² nur noch mit 5,00 m/s. Viermal so viel Fläche – ungefähr halb so schnell. Das war die Vorhersage.

Dann hast du die kleinste Schirmfläche gesucht, mit der man höchstens 6 m/s schnell ist (Schritte von 5 m²):

<table><tr><th>Masse</th><th>Fläche A</th><th>Endgeschwindigkeit</th><th>höchstens 6 m/s?</th></tr><tr><td>80 kg</td><td>25 m²</td><td>6,31 m/s</td><td>nein</td></tr><tr><td>80 kg</td><td>30 m²</td><td>5,76 m/s</td><td>ja</td></tr><tr><td>100 kg</td><td>30 m²</td><td>6,44 m/s</td><td>nein</td></tr><tr><td>100 kg</td><td>35 m²</td><td>5,97 m/s</td><td>ja</td></tr></table>

Beim Tandemsprung mit 100 kg braucht man also einen größeren Schirm als allein mit 80 kg: 35 m² statt 30 m².

Wichtig: Auch bei A = 0 hat der Körper eine Fläche, die bremst. Das Labor rechnet mit dem Produkt cw · A: 0,4 m² für den Körper, und jeder Quadratmeter Schirm kommt mit 1,3 m² dazu (ein Schirm bremst pro Fläche stärker als ein Körper, weil er die Luft wie eine Schale auffängt).`,
    zh: `一开始是 80 kg 的人不开伞，A = 0。实验室显示：终极速度 **57.18 m/s**，约 **206 km/h**。这时空气阻力恰好等于重力，约 785 N。

设置降落伞：10 m² 时下降速度是 9.88 m/s，40 m² 时只有 5.00 m/s。面积变成四倍——速度大约减半。这就是你的预测。

然后你寻找最多 6 m/s 所需的最小伞面积（每档 5 m²）：

<table><tr><th>质量</th><th>面积 A</th><th>终极速度</th><th>最多 6 m/s？</th></tr><tr><td>80 kg</td><td>25 m²</td><td>6.31 m/s</td><td>否</td></tr><tr><td>80 kg</td><td>30 m²</td><td>5.76 m/s</td><td>是</td></tr><tr><td>100 kg</td><td>30 m²</td><td>6.44 m/s</td><td>否</td></tr><tr><td>100 kg</td><td>35 m²</td><td>5.97 m/s</td><td>是</td></tr></table>

所以双人跳伞（100 kg）需要比 80 kg 单人更大的伞：35 m²，而不是 30 m²。

注意：A = 0 时身体本身也有一个起阻挡作用的面积。实验室计算的是乘积 cw · A：身体取 0.4 m²，每增加一平方米的伞，再加 1.3 m²（伞每单位面积比身体更能挡风，因为它像一只碗一样兜住空气）。`,
    en: `At the start the person (80 kg) had no canopy, A = 0. The lab shows a terminal speed of **57.18 m/s**, roughly **206 km/h**. The air resistance is then exactly as large as the weight of about 785 N.

With the canopy set: with 10 m² you sink at 9.88 m/s, with 40 m² only at 5.00 m/s. Four times the area – about half the speed. That was the prediction.

Then you looked for the smallest canopy that keeps the speed at most 6 m/s (steps of 5 m²):

<table><tr><th>mass</th><th>area A</th><th>terminal speed</th><th>at most 6 m/s?</th></tr><tr><td>80 kg</td><td>25 m²</td><td>6.31 m/s</td><td>no</td></tr><tr><td>80 kg</td><td>30 m²</td><td>5.76 m/s</td><td>yes</td></tr><tr><td>100 kg</td><td>30 m²</td><td>6.44 m/s</td><td>no</td></tr><tr><td>100 kg</td><td>35 m²</td><td>5.97 m/s</td><td>yes</td></tr></table>

So a tandem jump with 100 kg needs a bigger canopy than a solo jump with 80 kg: 35 m² instead of 30 m².

Note: even at A = 0 the body has an area that slows it down. The lab works with the product cw · A: 0.4 m² for the body, and every square metre of canopy adds 1.3 m² (a canopy slows more per area than a body because it catches the air like a bowl).`
  },
  why: {
    de: `Fällt man, zieht die Gewichtskraft nach unten – sie bleibt immer gleich. Der Luftwiderstand zeigt dagegen nach oben und hängt von der Geschwindigkeit ab: Wer doppelt so schnell fällt, schiebt in jeder Sekunde doppelt so viel Luft zur Seite, und jedes Luftteilchen wird auch noch doppelt so stark angestoßen. Darum wird der Luftwiderstand **vier**mal so groß.

Am Anfang ist man langsam, der Luftwiderstand ist klein, die Gewichtskraft gewinnt: Man beschleunigt. Je schneller man wird, desto größer wird der Luftwiderstand, und die Gesamtkraft nach unten schrumpft. Schließlich sind beide Kräfte gleich groß. Nun ist die Gesamtkraft null, und nach dem Trägheitsgesetz ändert sich die Geschwindigkeit nicht mehr. Die Kräfte wirken weiter, sie heben sich nur auf.

Der Schirm ändert nichts an der Gewichtskraft, aber er vergrößert die Fläche A gewaltig. Dann reicht schon eine kleine Geschwindigkeit, damit der Luftwiderstand die Gewichtskraft ausgleicht.

Ein Vergleich: Halte die flache Hand aus dem Fenster eines fahrenden Autos. Bei Schritttempo spürst du kaum etwas, bei Autobahntempo drückt der Wind kräftig. Stellst du die Hand quer, wird der Druck viel größer als mit der Handkante vorn – genau das ist der Einfluss der Fläche.`,
    zh: `下落时重力向下拉，而且大小始终不变。空气阻力却向上，并取决于速度：下落速度加倍，每秒推开的空气就加倍，而且每份空气受到的冲击也加倍。所以空气阻力变成**四**倍。

刚开始人很慢，空气阻力很小，重力占上风：人在加速。速度越大，空气阻力越大，向下的合力越来越小。最后两个力一样大。这时合力为零，根据惯性定律，速度不再改变。力仍然在作用，只是相互抵消了。

伞不改变重力，但大大增加了面积 A。这样只需很小的速度，空气阻力就能与重力平衡。

打个比方：把平伸的手伸出行驶中汽车的窗外。步行速度时几乎没感觉，高速公路速度时风推得很用力。把手掌竖起来对着风，比用手侧面迎风的力大得多——这就是面积的影响。`,
    en: `When you fall, the weight pulls you down – and it always stays the same. The air resistance, however, points up and depends on the speed: fall twice as fast and you push twice as much air aside every second, and each bit of air is also hit twice as hard. That is why the air resistance becomes **four** times as large.

At the start you are slow, the air resistance is small, and the weight wins: you speed up. The faster you get, the larger the air resistance, and the total force downwards shrinks. In the end both forces are equal. Now the total force is zero, and by the law of inertia the speed no longer changes. The forces still act, they just cancel.

The canopy does not change the weight, but it increases the area A enormously. A small speed is then enough for the air resistance to balance the weight.

A comparison: hold a flat hand out of the window of a moving car. At walking speed you hardly feel anything, at motorway speed the wind pushes hard. Hold the palm against the wind and the push is much bigger than with the edge of your hand in front – that is the effect of the area.`
  },
  formula: {
    intro: {
      de: 'Der Luftwiderstand hängt von vier Dingen ab: der Dichte der Luft, der Form (dem cw-Wert), der Fläche und der Geschwindigkeit im Quadrat. Setzt man ihn gleich der Gewichtskraft m · g, kann man die Endgeschwindigkeit ausrechnen.',
      zh: '空气阻力取决于四样东西：空气的密度、形状（cw 值）、面积以及速度的平方。令它等于重力 m · g，就能算出终极速度。',
      en: 'Air resistance depends on four things: the density of the air, the shape (the cw value), the area and the speed squared. Setting it equal to the weight m · g lets you calculate the terminal speed.'
    },
    eq: 'F = ½ · ρ · cw · A · v²   →   v_end = √( 2 · m · g / (ρ · cw · A) )',
    read: {
      de: 'F gleich ein halb mal Dichte mal cw mal Fläche mal v zum Quadrat. Endgeschwindigkeit gleich Wurzel aus 2 mal m mal g geteilt durch (ρ mal cw mal A).',
      zh: 'F 等于二分之一乘密度乘 cw 乘面积乘 v 的平方。终极速度等于 2 乘 m 乘 g 除以（ρ 乘 cw 乘 A）的平方根。',
      en: 'F equals one half times density times cw times area times v squared. Terminal speed equals the square root of 2 times m times g divided by (ρ times cw times A).'
    },
    symbols: [
      ['F', { de: 'Luftwiderstand in Newton (N)', zh: '空气阻力，单位牛顿（N）', en: 'air resistance in newtons (N)' }],
      ['ρ', { de: 'Dichte der Luft in kg/m³ (im Labor 1,2 kg/m³)', zh: '空气密度，单位 kg/m³（实验室中为 1.2 kg/m³）', en: 'density of air in kg/m³ (1.2 kg/m³ in the lab)' }],
      ['cw', { de: 'Widerstandsbeiwert (ohne Einheit), beschreibt die Form', zh: '阻力系数（无单位），描述形状', en: 'drag coefficient (no unit), describes the shape' }],
      ['A', { de: 'Fläche, die vom Wind getroffen wird, in m²', zh: '迎风面积，单位 m²', en: 'area hit by the wind, in m²' }],
      ['v', { de: 'Geschwindigkeit in m/s', zh: '速度，单位 m/s', en: 'speed in m/s' }],
      ['m, g', { de: 'Masse in kg; Fallbeschleunigung g = 9,81 m/s²', zh: '质量，单位 kg；重力加速度 g = 9.81 m/s²', en: 'mass in kg; gravitational acceleration g = 9.81 m/s²' }]
    ],
    example: {
      de: `Im Labor ist das Produkt cw · A zusammen schon angegeben: ohne Schirm 0,4 m², mit Schirm 0,4 m² + 1,3 · A. Für 80 kg und einen Schirm mit A = 30 m² ist cw · A = 0,4 + 1,3 · 30 = 39,4 m².

v_end = √( 2 · 80 · 9,81 / (1,2 · 39,4) ) = √( 1569,6 / 47,28 ) = √33,20 = **5,76 m/s**.

Probe: F = ½ · 1,2 · 39,4 · 5,76² ≈ 785 N – bis auf Rundung die Gewichtskraft 80 · 9,81 N.

Ohne Schirm (cw · A = 0,4 m²) gibt das √( 1569,6 / 0,48 ) = √3270 = **57,18 m/s**.`,
      zh: `实验室里 cw · A 的乘积已经直接给出：不开伞为 0.4 m²，开伞后为 0.4 m² + 1.3 · A。对 80 kg 和 A = 30 m² 的伞：cw · A = 0.4 + 1.3 · 30 = 39.4 m²。

v_end = √( 2 · 80 · 9.81 / (1.2 · 39.4) ) = √( 1569.6 / 47.28 ) = √33.20 = **5.76 m/s**。

验算：F = ½ · 1.2 · 39.4 · 5.76² ≈ 785 N——除去四舍五入，就是重力 80 · 9.81 N。

不开伞（cw · A = 0.4 m²）：√( 1569.6 / 0.48 ) = √3270 = **57.18 m/s**。`,
      en: `In the lab the product cw · A is already given: 0.4 m² without a canopy, 0.4 m² + 1.3 · A with one. For 80 kg and a canopy of A = 30 m²: cw · A = 0.4 + 1.3 · 30 = 39.4 m².

v_end = √( 2 · 80 · 9.81 / (1.2 · 39.4) ) = √( 1569.6 / 47.28 ) = √33.20 = **5.76 m/s**.

Check: F = ½ · 1.2 · 39.4 · 5.76² ≈ 785 N – the weight 80 · 9.81 N, up to rounding.

Without a canopy (cw · A = 0.4 m²): √( 1569.6 / 0.48 ) = √3270 = **57.18 m/s**.`
    },
    deeper: {
      de: 'Aus der Formel folgt: v_end ist proportional zu √m und zu 1 / √(cw · A). Vierfache Fläche halbiert also die Endgeschwindigkeit (weil √4 = 2) – wenn cw · A auch genau vier Mal so groß wird. Im Labor stimmt das nur ungefähr, denn die 0,4 m² des Körpers kommen noch dazu: von 10 m² (13,4 m²) auf 40 m² (52,4 m²) wächst cw · A nur um das 3,9-Fache.',
      zh: '由公式可知：v_end 与 √m 成正比，与 1 / √(cw · A) 成正比。面积变成四倍，终极速度就减半（因为 √4 = 2）——前提是 cw · A 也恰好变成四倍。实验室里只是近似，因为还要加上身体的 0.4 m²：从 10 m²（13.4 m²）到 40 m²（52.4 m²），cw · A 只增大到 3.9 倍。',
      en: 'The formula shows: v_end is proportional to √m and to 1 / √(cw · A). Four times the area halves the terminal speed (because √4 = 2) – if cw · A also becomes exactly four times as large. In the lab this holds only roughly, because the body\'s 0.4 m² is added: from 10 m² (13.4 m²) to 40 m² (52.4 m²), cw · A grows only by a factor of 3.9.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Fallschirm macht die Person leichter.“', zh: '“降落伞使人变轻。”', en: '"The parachute makes the person lighter."' },
      fix: {
        de: 'Die Gewichtskraft bleibt gleich (bei 80 kg etwa 785 N). Der Schirm vergrößert nur den Luftwiderstand, sodass er die Gewichtskraft schon bei kleiner Geschwindigkeit ausgleicht.',
        zh: '重力不变（80 kg 时约 785 N）。伞只是增大了空气阻力，使它在速度较小时就能与重力平衡。',
        en: 'The weight stays the same (about 785 N at 80 kg). The canopy only increases the air resistance so that it balances the weight already at a low speed.'
      }
    },
    {
      claim: { de: '„Bei Endgeschwindigkeit wirkt keine Kraft mehr.“', zh: '“达到终极速度时不再有力的作用。”', en: '"At terminal speed no force acts any more."' },
      fix: {
        de: 'Es wirken zwei Kräfte: Gewichtskraft nach unten, Luftwiderstand nach oben, beide gleich groß. Die **Gesamtkraft** ist null, darum ändert sich die Geschwindigkeit nicht.',
        zh: '仍有两个力在作用：重力向下，空气阻力向上，大小相等。**合力**为零，所以速度不再改变。',
        en: 'Two forces still act: weight downwards, air resistance upwards, equal in size. The **total force** is zero, so the speed does not change.'
      }
    },
    {
      claim: { de: '„Doppelte Geschwindigkeit bedeutet doppelten Luftwiderstand.“', zh: '“速度加倍，空气阻力也加倍。”', en: '"Double the speed means double the air resistance."' },
      fix: {
        de: 'Der Luftwiderstand wächst mit v², also mit dem Quadrat: doppelte Geschwindigkeit, vierfacher Luftwiderstand. Dreifache Geschwindigkeit ergibt sogar den neunfachen Wert.',
        zh: '空气阻力随 v² 增大：速度加倍，阻力变成四倍；速度变成三倍，阻力变成九倍。',
        en: 'Air resistance grows with v², the square: double the speed, four times the air resistance. Triple the speed even gives nine times the value.'
      }
    },
    {
      claim: { de: '„Die Endgeschwindigkeit hängt nur vom Schirm ab, nicht von der Masse.“', zh: '“终极速度只取决于伞，与质量无关。”', en: '"The terminal speed depends only on the canopy, not on the mass."' },
      fix: {
        de: 'Die Masse zählt: Mit 100 kg ist die Gewichtskraft größer, und derselbe 30-m²-Schirm gibt 6,44 m/s statt 5,76 m/s bei 80 kg. Darum braucht der Tandemschirm mehr Fläche.',
        zh: '质量也有影响：100 kg 时重力更大，同样 30 m² 的伞给出 6.44 m/s，而 80 kg 时是 5.76 m/s。所以双人伞需要更大的面积。',
        en: 'The mass matters: at 100 kg the weight is larger, and the same 30 m² canopy gives 6.44 m/s instead of 5.76 m/s at 80 kg. That is why the tandem canopy needs more area.'
      }
    }
  ],
  life: {
    de: `**Skydiver:** Vor dem Öffnen breiten Springer Arme und Beine aus. Das vergrößert die Fläche: Kopfüber mit angelegten Armen werden sie über 250 km/h schnell, flach ausgebreitet etwa 200 km/h.

**Regentropfen:** Sie fallen aus Wolken in oft mehr als einem Kilometer Höhe, treffen aber nicht mit Raketentempo auf. Auch sie erreichen eine Endgeschwindigkeit von einigen Metern pro Sekunde, sonst wäre Regen gefährlich.

**Auto und Fahrrad:** Bei doppeltem Tempo ist der Luftwiderstand vierfach (bei gleichem cw und A). Darum verbraucht ein Auto bei hoher Geschwindigkeit viel mehr Sprit, und Radrennfahrer ducken sich tief, um A klein zu halten.

**Landung:** Mit einer Sinkgeschwindigkeit von etwa 6 m/s landet man so hart wie nach einem Sprung aus 1,8 m Höhe – das hält man aus.

Im nächsten Experiment geht es um die **Energieerhaltung**: Auch beim Fallen wird Energie umgewandelt. Beim Fallen ohne Luftwiderstand steckt sie ganz in der Bewegung, mit Luftwiderstand wird ein Teil zu Wärme.`,
    zh: `**跳伞运动员：** 开伞前，跳伞者张开手臂和双腿。这增大了面积：头朝下、手臂贴身时速度超过 250 km/h，平展身体时约 200 km/h。

**雨滴：** 雨滴从常常超过一公里高的云中落下，却不会以火箭般的速度砸到地面。它们同样达到每秒几米的终极速度，否则下雨就很危险了。

**汽车和自行车：** 速度加倍时，空气阻力变成四倍（cw 和 A 不变）。所以汽车高速行驶时费油得多，公路赛车手也会深深伏下身体来减小 A。

**着陆：** 以约 6 m/s 的速度着陆，相当于从 1.8 m 高处跳下——这是可以承受的。

下一个实验讲的是**能量守恒**：下落时能量同样在转化。没有空气阻力时，能量全部变成运动；有空气阻力时，一部分变成热。`,
    en: `**Skydivers:** Before opening the canopy, divers spread their arms and legs. That increases the area: head-down with arms in they exceed 250 km/h, spread out flat about 200 km/h.

**Raindrops:** They fall from clouds often more than a kilometre up, yet they do not hit the ground at rocket speed. They too reach a terminal speed of a few metres per second – otherwise rain would be dangerous.

**Cars and bikes:** At double the speed the air resistance is four times as large (at the same cw and A). That is why a car uses much more fuel at high speed, and racing cyclists crouch low to keep A small.

**Landing:** Landing at about 6 m/s feels like jumping from a height of 1.8 m – you can take that.

The next experiment is about **conservation of energy**: energy is converted while falling, too. Without air resistance it all goes into motion; with air resistance part of it becomes heat.`
  },
  quiz: [
    {
      q: { de: 'Ein Fallschirmspringer fällt mit konstanter Geschwindigkeit nach unten. Welche Aussage stimmt?', zh: '一名跳伞者以恒定速度向下落。哪项正确？', en: 'A skydiver falls downwards at constant speed. Which statement is right?' },
      options: [
        { de: 'Der Luftwiderstand ist genauso groß wie die Gewichtskraft.', zh: '空气阻力与重力一样大。', en: 'The air resistance is as large as the weight.' },
        { de: 'Der Luftwiderstand ist größer als die Gewichtskraft.', zh: '空气阻力大于重力。', en: 'The air resistance is larger than the weight.' },
        { de: 'Der Luftwiderstand ist kleiner als die Gewichtskraft.', zh: '空气阻力小于重力。', en: 'The air resistance is smaller than the weight.' }
      ],
      answer: 0,
      explain: { de: 'Konstante Geschwindigkeit heißt Gesamtkraft null. Das geht nur, wenn die beiden Kräfte gleich groß sind.', zh: '速度恒定意味着合力为零。只有两个力大小相等才能做到。', en: 'Constant speed means total force zero. That is only possible if the two forces are equal.' }
    },
    {
      q: { de: 'Bei 80 kg ist mit einem Schirm von 30 m² die Endgeschwindigkeit 5,76 m/s. Die Person hängt sich mit zusätzlicher Ausrüstung an denselben Schirm, sodass die Gesamtmasse 100 kg beträgt. Was geschieht mit der Endgeschwindigkeit?', zh: '80 kg 的人用 30 m² 的伞，终极速度为 5.76 m/s。此人带上额外装备挂在同一个伞上，总质量变为 100 kg。终极速度怎样变化？', en: 'At 80 kg a 30 m² canopy gives a terminal speed of 5.76 m/s. The person hangs from the same canopy with extra equipment so that the total mass is 100 kg. What happens to the terminal speed?' },
      options: [
        { de: 'Sie wird größer (6,44 m/s).', zh: '变大（6.44 m/s）。', en: 'It becomes larger (6.44 m/s).' },
        { de: 'Sie wird kleiner.', zh: '变小。', en: 'It becomes smaller.' },
        { de: 'Sie bleibt gleich, da die Fläche gleich bleibt.', zh: '不变，因为面积不变。', en: 'It stays the same, since the area stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Mehr Masse heißt mehr Gewichtskraft. Der Luftwiderstand muss größer werden, um sie auszugleichen, und das geht nur mit größerer Geschwindigkeit.', zh: '质量越大，重力越大。空气阻力必须更大才能与之平衡，这只有速度更大才行。', en: 'More mass means more weight. The air resistance must grow to balance it, and that only works at a higher speed.' }
    },
    {
      q: { de: 'Ein Körper fällt bei sonst gleichen Bedingungen mit 10 m/s. Wie groß ist der Luftwiderstand bei 30 m/s im Vergleich zu 10 m/s (gleiches cw, gleiches A)?', zh: '其他条件相同，一个物体以 10 m/s 下落。与 10 m/s 时相比，30 m/s 时的空气阻力是多少倍（cw、A 不变）？', en: 'A body falls at 10 m/s, other conditions equal. How large is the air resistance at 30 m/s compared with 10 m/s (same cw, same A)?' },
      options: [
        { de: 'Neunmal so groß.', zh: '九倍。', en: 'Nine times as large.' },
        { de: 'Dreimal so groß.', zh: '三倍。', en: 'Three times as large.' },
        { de: 'Sechsmal so groß.', zh: '六倍。', en: 'Six times as large.' },
        { de: 'Gleich groß.', zh: '一样大。', en: 'The same.' }
      ],
      answer: 0,
      explain: { de: 'F ist proportional zu v². Dreifache Geschwindigkeit: 3² = 9.', zh: 'F 与 v² 成正比。速度变成三倍：3² = 9。', en: 'F is proportional to v². Triple the speed: 3² = 9.' }
    }
  ],
  ledger: [
    { v: 57.18, calc: () => Math.sqrt(2 * 80 * 9.81 / (1.2 * 0.4)), note: 'v_end 80 kg, A=0' },
    { v: 206, calc: () => Math.sqrt(2 * 80 * 9.81 / (1.2 * 0.4)) * 3.6, approx: true, note: 'km/h' },
    { v: 785, calc: () => 80 * 9.81, approx: true, note: 'weight 80 kg in N' },
    { v: 9.88, calc: () => Math.sqrt(2 * 80 * 9.81 / (1.2 * (0.4 + 1.3 * 10))), note: 'v_end A=10' },
    { v: 5.00, calc: () => Math.sqrt(2 * 80 * 9.81 / (1.2 * (0.4 + 1.3 * 40))), note: 'v_end A=40' },
    { v: 6.31, calc: () => Math.sqrt(2 * 80 * 9.81 / (1.2 * (0.4 + 1.3 * 25))), note: '80 kg 25 m²' },
    { v: 5.76, calc: () => Math.sqrt(2 * 80 * 9.81 / (1.2 * (0.4 + 1.3 * 30))), note: '80 kg 30 m²' },
    { v: 6.44, calc: () => Math.sqrt(2 * 100 * 9.81 / (1.2 * (0.4 + 1.3 * 30))), note: '100 kg 30 m²' },
    { v: 5.97, calc: () => Math.sqrt(2 * 100 * 9.81 / (1.2 * (0.4 + 1.3 * 35))), note: '100 kg 35 m²' },
    { v: 39.4, calc: () => 0.4 + 1.3 * 30, note: 'cwA at 30 m²' },
    { v: 1569.6, calc: () => 2 * 80 * 9.81, note: '2 m g' },
    { v: 47.28, calc: () => 1.2 * 39.4, note: 'rho cwA' },
    { v: 33.20, calc: () => 1569.6 / 47.28, note: 'v²' },
    { v: 0.48, calc: () => 1.2 * 0.4, note: 'rho cwA body' },
    { v: 3270, calc: () => 1569.6 / 0.48, note: 'v² no canopy' },
    { v: 13.4, calc: () => 0.4 + 1.3 * 10, note: 'cwA 10' },
    { v: 52.4, calc: () => 0.4 + 1.3 * 40, note: 'cwA 40' },
    { v: 3.9, calc: () => 52.4 / 13.4, approx: true, note: 'ratio' },
    { v: 9, calc: () => 3 * 3, note: '3²' },
    { v: 100, calc: () => 80 + 20, note: 'mass' }
  ]
});
