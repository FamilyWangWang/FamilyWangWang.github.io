/* T-D05 · Wissen: Kolloide und der Tyndall-Effekt / 胶体与丁达尔效应 / Colloids and the Tyndall effect */
Lab.deep({
  id: 'T-D05',
  lead: {
    de: 'Ob eine Flüssigkeit eine echte [[loesung|Lösung]], ein [[kolloid]] oder eine Suspension ist, entscheidet die Größe der verteilten Teilchen. Kolloidteilchen (1 nm bis 1 µm) sind zu klein, um sie mit bloßem Auge zu sehen, aber groß genug, um Licht zur Seite zu streuen: Ein Laserstrahl wird von der Seite sichtbar. Das ist der [[tyndall_effekt]].',
    zh: '一种液体是真[[loesung|溶液]]、[[kolloid]]还是悬浊液，取决于分散粒子的大小。胶体粒子（1 nm 到 1 µm）小到肉眼看不见，却又大到能把光向侧面散射：从侧面可以看到激光的光路。这就是[[tyndall_effekt]]。',
    en: 'Whether a liquid is a true [[loesung|solution]], a [[kolloid]] or a suspension is decided by the size of the dispersed particles. Colloid particles (1 nm to 1 µm) are too small to be seen with the naked eye, but large enough to scatter light sideways: a laser beam becomes visible from the side. This is the [[tyndall_effekt]].'
  },
  seen: {
    de: `Im Labor steht ein Becherglas mit Flüssigkeit, von links trifft ein Laser hinein. Du stellst den **Teilchendurchmesser d** ein. Die Anzeige nennt d, die Stoffklasse, das **Streulicht (relativ)** und das **Absinken**. „Relativ“ heißt: bezogen auf den größten Wert des Modells für blaues Licht; verglichen wird immer dieselbe Masse an Teilchen.

Zuerst hast du bei 0,50 nm begonnen, einer echten Lösung: Der Strahl war in der Flüssigkeit nicht zu sehen. Dann hast du die Teilchen vergrößert. Ab etwa 7,9 nm leuchtet der rote Strahl (650 nm) deutlich, und er wird mit wachsendem d rasch heller.

Danach hast du bei 10 nm vorhergesagt und geprüft, welche Farbe stärker gestreut wird: Mit dem blauen Laser (450 nm) steigt der angezeigte Wert von 17,15 · 10⁻⁶ auf 74,64 · 10⁻⁶.

<table><tr><th>d</th><th>Klasse</th><th>Streulicht, rot</th><th>Absinken</th></tr><tr><td>10 nm</td><td>Kolloid</td><td>17,15 · 10⁻⁶</td><td>praktisch nicht</td></tr><tr><td>100 nm</td><td>Kolloid</td><td>0,0171</td><td>praktisch nicht</td></tr><tr><td>1,3 µm</td><td>Suspension</td><td>0,3947</td><td>3,1 mm pro Stunde</td></tr><tr><td>10 µm</td><td>Suspension</td><td>0,0503</td><td>196 mm pro Stunde</td></tr></table>

Zuletzt hast du die Teilchen über 1 µm vergrößert. In der 3D-Szene siehst du sie dann als Kügelchen, die nach unten sinken (stark beschleunigt dargestellt).

Beim Wechsel von Rot auf Blau wächst der angezeigte Wert bei 10 nm also auf etwa das 4,35-Fache. Genau diesen Faktor liefert das Gesetz für sehr kleine Teilchen (Rayleigh): (650/450)⁴ ≈ 4,35, gerundet 4,4.`,
    zh: `实验室里有一个装着液体的烧杯，一束激光从左侧射入。你调节**粒子直径 d**。读数给出 d、类别、**散射光（相对值）**和**沉降**。“相对”是指：以模型中蓝光的最大值为基准；比较时粒子的总质量始终相同。

你先从 0.50 nm 开始，这是真溶液：液体中看不到光路。然后你增大粒子。从大约 7.9 nm 起，红色光束（650 nm）明显发亮，而且随着 d 增大迅速变亮。

接着你在 10 nm 处先预测、再验证哪种颜色散射更强：换成蓝色激光（450 nm），读数从 17.15 · 10⁻⁶ 升到 74.64 · 10⁻⁶。

<table><tr><th>d</th><th>类别</th><th>散射光（红）</th><th>沉降</th></tr><tr><td>10 nm</td><td>胶体</td><td>17.15 · 10⁻⁶</td><td>几乎不沉降</td></tr><tr><td>100 nm</td><td>胶体</td><td>0.0171</td><td>几乎不沉降</td></tr><tr><td>1.3 µm</td><td>悬浊液</td><td>0.3947</td><td>每小时 3.1 mm</td></tr><tr><td>10 µm</td><td>悬浊液</td><td>0.0503</td><td>每小时 196 mm</td></tr></table>

最后你把粒子增大到 1 µm 以上。在 3D 场景中可以看到它们像小球一样向下沉（大大加快了播放速度）。

在 10 nm 处从红光换到蓝光，读数因此增大到约 4.35 倍。描述极小粒子的定律（瑞利定律）给出的正是这个倍数：(650/450)⁴ ≈ 4.35，约为 4.4。`,
    en: `In the lab there is a beaker of liquid, and a laser shines in from the left. You set the **particle diameter d**. The readout names d, the class, the **scattered light (relative)** and the **settling**. "Relative" means: compared with the largest value of the model for blue light; the same mass of particles is always compared.

You began at 0.50 nm, a true solution: the beam could not be seen in the liquid. Then you enlarged the particles. From about 7.9 nm the red beam (650 nm) glows clearly, and it quickly gets brighter as d grows.

Next, at 10 nm, you predicted and checked which colour is scattered more strongly: with the blue laser (450 nm) the value shown rises from 17.15 · 10⁻⁶ to 74.64 · 10⁻⁶.

<table><tr><th>d</th><th>class</th><th>scattered light, red</th><th>settling</th></tr><tr><td>10 nm</td><td>colloid</td><td>17.15 · 10⁻⁶</td><td>practically not</td></tr><tr><td>100 nm</td><td>colloid</td><td>0.0171</td><td>practically not</td></tr><tr><td>1.3 µm</td><td>suspension</td><td>0.3947</td><td>3.1 mm per hour</td></tr><tr><td>10 µm</td><td>suspension</td><td>0.0503</td><td>196 mm per hour</td></tr></table>

Finally you enlarged the particles beyond 1 µm. In the 3D scene you then see them as little spheres sinking down (shown greatly speeded up).

So on changing from red to blue, the value shown at 10 nm grows to about 4.35 times. This is exactly the factor given by the law for very small particles (Rayleigh): (650/450)⁴ ≈ 4.35, rounded 4.4.`
  },
  why: {
    de: `**Streuung.** Licht ist eine elektromagnetische Welle. Trifft sie auf ein Teilchen, bringt ihr elektrisches Feld die Elektronen darin zum Mitschwingen. Schwingende Ladungen senden selbst Licht derselben Frequenz aus, und zwar auch zur Seite. Dieses Licht erreicht dein Auge, obwohl du gar nicht in den Laser schaust.

**Warum die Größe so wichtig ist.** Ist ein Teilchen viel kleiner als die [[wellenlaenge]], schwingen alle seine Elektronen im Gleichtakt. Ihre Wellen addieren sich. Doppelter Durchmesser bedeutet achtfaches Volumen, also achtmal so viele Elektronen. Die Amplitude der Streuwelle wird achtmal so groß, die Intensität sogar 64-mal. Bei gleicher Gesamtmasse gibt es aber nur noch ein Achtel so viele Teilchen. Insgesamt bleibt das Achtfache: Grobe Verteilung streut viel stärker als feine. Deshalb ist eine Zuckerlösung mit ihren winzigen Molekülen für das Auge „leer“, ein Kolloid mit gleich viel Stoff aber nicht. Völlig streufrei ist auch die echte Lösung nicht, ihr Streulicht ist nur sehr schwach.

Werden die Teilchen so groß wie die Wellenlänge, löschen sich Wellen aus verschiedenen Teilen eines Teilchens teilweise aus. Dann steigt das Streulicht pro Masse nicht mehr, sondern sinkt wieder. Im Labor liegt das höchste Streulicht deshalb bei einigen hundert Nanometern. Weit oberhalb davon spielt auch die Farbe keine Rolle mehr: Rot und Blau werden praktisch gleich stark gestreut.

**Absinken und Schweben.** Ist ein Teilchen dichter als Wasser, zieht die Gewichtskraft (abzüglich Auftrieb) es nach unten. Die Reibung wächst mit dem Tempo, bis beide Kräfte gleich groß sind. Gleichzeitig stoßen die Wassermoleküle das Teilchen unregelmäßig von allen Seiten an: die [[brownsche_bewegung]]. Bei kleinen Kolloidteilchen ist diese Zitterbewegung viel wirksamer als das langsame Sinken, sie bleiben verteilt. Oft tragen Kolloidteilchen außerdem gleichnamige elektrische Ladungen, stoßen sich ab und verklumpen deshalb nicht.

Ein Vergleich: Ein Kieselstein fällt im Wasser sofort zu Boden, feinster Schlamm trübt eine Pfütze noch lange.

Die Grenzen 1 nm und 1 µm sind vereinbarte Richtwerte, keine scharfen Sprünge. Ein Teilchen mit 1,3 µm verhält sich kaum anders als eines mit 1 µm.`,
    zh: `**散射。** 光是一种电磁波。当它碰到粒子时，它的电场使粒子里的电子跟着振动。振动的电荷自己又发出同频率的光，也向侧面发出。于是即使你没有正对着激光看，这些光也能到达你的眼睛。

**为什么大小如此重要。** 如果粒子比[[wellenlaenge]]小得多，它里面所有电子步调一致地振动，发出的波互相叠加。直径加倍意味着体积变为八倍，电子数也是八倍。散射波的振幅变为八倍，强度甚至是 64 倍。但总质量相同时，粒子数只剩八分之一。合起来仍是八倍：分散得粗比分散得细散射强得多。所以分子极小的糖水在眼睛看来是“空”的，而含同样多物质的胶体却不是。真溶液也并非完全不散射，只是散射光很弱。

当粒子大到与波长相当时，来自同一粒子不同部分的波会部分抵消。这时单位质量的散射光不再上升，反而下降。所以在实验室里，散射光最强出现在几百纳米处。粒子再大得多时，颜色也不再重要：红光和蓝光的散射几乎一样强。

**沉降与悬浮。** 如果粒子密度比水大，重力（减去浮力）把它往下拉。阻力随速度增大，直到两个力大小相等。同时水分子从四面八方不规则地撞击粒子：这就是[[brownsche_bewegung]]。对小的胶体粒子，这种无规则抖动远比缓慢下沉起作用，所以它们一直分散着。此外，胶体粒子常常带同种电荷，互相排斥，因而不会聚成团。

打个比方：小石子丢进水里马上沉底，极细的泥却能让水洼浑浊很久。

1 nm 和 1 µm 这两个界限是约定的参考值，并不是突变点。1.3 µm 的粒子和 1 µm 的粒子行为几乎没有差别。`,
    en: `**Scattering.** Light is an electromagnetic wave. When it hits a particle, its electric field makes the electrons inside oscillate. Oscillating charges send out light of the same frequency themselves, sideways too. This light reaches your eye although you are not looking into the laser at all.

**Why size matters so much.** If a particle is much smaller than the [[wellenlaenge]], all its electrons oscillate in step. Their waves add up. Twice the diameter means eight times the volume, so eight times as many electrons. The amplitude of the scattered wave becomes eight times as large, the intensity even 64 times. With the same total mass, however, there are only one eighth as many particles. Overall a factor of eight remains: a coarse dispersion scatters far more than a fine one. That is why a sugar solution with its tiny molecules looks "empty" to the eye, but a colloid with the same amount of substance does not. Even the true solution is not completely free of scattering; its scattered light is just very weak.

When the particles become as large as the wavelength, waves from different parts of one particle partly cancel. Then the scattered light per mass no longer rises but falls again. In the lab the strongest scattering is therefore at a few hundred nanometres. Far above that, colour no longer matters either: red and blue are scattered practically equally.

**Settling and floating.** If a particle is denser than water, its weight (minus buoyancy) pulls it down. Friction grows with speed until both forces are equal. At the same time water molecules hit the particle irregularly from all sides: [[brownsche_bewegung]]. For small colloid particles this jitter is far more effective than the slow sinking, so they stay dispersed. Colloid particles also often carry electric charges of the same sign, repel each other and therefore do not clump.

A comparison: a pebble drops to the bottom of water at once, while very fine mud keeps a puddle cloudy for a long time.

The limits 1 nm and 1 µm are agreed guide values, not sharp jumps. A particle of 1.3 µm behaves hardly differently from one of 1 µm.`
  },
  formula: {
    intro: {
      de: 'Zwei Gesetze stecken hinter den Anzeigen: das Rayleigh-Gesetz für das Streulicht sehr kleiner Teilchen (d viel kleiner als λ, bei fester Teilchenmasse) und das Stokes-Gesetz für die Sinkgeschwindigkeit kleiner Kugeln.',
      zh: '读数背后是两条定律：描述极小粒子散射光的瑞利定律（d 远小于 λ，粒子总质量固定），以及描述小球下沉速度的斯托克斯定律。',
      en: 'Two laws lie behind the readouts: Rayleigh\'s law for the light scattered by very small particles (d much smaller than λ, fixed particle mass) and Stokes\' law for the sinking speed of small spheres.'
    },
    eq: 'S ~ d³ / λ⁴    v = Δρ · g · d² / (18 · η)',
    read: {
      de: '„Das Streulicht wächst mit d hoch drei und sinkt mit Lambda hoch vier. v gleich Delta rho mal g mal d Quadrat, geteilt durch 18 mal eta.“',
      zh: '“散射光与 d 的三次方成正比，与 λ 的四次方成反比。v 等于 Δρ 乘 g 乘 d 的平方，除以 18 乘 η。”',
      en: '"The scattered light grows with d cubed and falls with lambda to the fourth. v equals delta rho times g times d squared, divided by 18 times eta."'
    },
    symbols: [
      ['S', { de: 'Streulicht bei fester Teilchenmasse (relativ, ohne Einheit)', zh: '固定粒子质量下的散射光（相对值，无单位）', en: 'scattered light at fixed particle mass (relative, no unit)' }],
      ['d', { de: 'Teilchendurchmesser (m)', zh: '粒子直径（m）', en: 'particle diameter (m)' }],
      ['λ', { de: 'Wellenlänge des Lichts (m)', zh: '光的波长（m）', en: 'wavelength of the light (m)' }],
      ['v', { de: 'Sinkgeschwindigkeit (m/s)', zh: '沉降速度（m/s）', en: 'sinking speed (m/s)' }],
      ['Δρ', { de: 'Dichteunterschied Teilchen – Wasser (kg/m³), im Modell 1000 kg/m³', zh: '粒子与水的密度差（kg/m³），模型中取 1000 kg/m³', en: 'density difference particle – water (kg/m³), 1000 kg/m³ in the model' }],
      ['g', { de: 'Fallbeschleunigung, 9,81 m/s²', zh: '重力加速度，9.81 m/s²', en: 'gravitational acceleration, 9.81 m/s²' }],
      ['η', { de: 'Viskosität der Flüssigkeit (Pa·s), Wasser etwa 0,001 Pa·s', zh: '液体黏度（Pa·s），水约为 0.001 Pa·s', en: 'viscosity of the liquid (Pa·s), water about 0.001 Pa·s' }]
    ],
    example: {
      de: `**Blau gegen Rot** (gleiche Teilchen, d = 10 nm): Alles außer λ kürzt sich.

S(blau) / S(rot) = (650 nm / 450 nm)⁴ ≈ 4,4

**Absinken** bei d = 10 µm = 1,0 · 10⁻⁵ m:

v = 1000 · 9,81 · (1,0 · 10⁻⁵)² / (18 · 0,001) m/s ≈ 5,45 · 10⁻⁵ m/s

Mal 3600 s sind das etwa 196 mm in einer Stunde. Bei 1 µm ist d zehnmal kleiner, v also hundertmal kleiner: etwa 2,0 mm pro Stunde.`,
      zh: `**蓝光与红光**（相同粒子，d = 10 nm）：除 λ 外的量全部约去。

S(蓝) / S(红) = (650 nm / 450 nm)⁴ ≈ 4.4

d = 10 µm = 1.0 · 10⁻⁵ m 时的**沉降**：

v = 1000 · 9.81 · (1.0 · 10⁻⁵)² / (18 · 0.001) m/s ≈ 5.45 · 10⁻⁵ m/s

乘以 3600 s，一小时大约下沉 196 mm。1 µm 时 d 小到十分之一，v 就小到百分之一：每小时约 2.0 mm。`,
      en: `**Blue against red** (same particles, d = 10 nm): everything except λ cancels.

S(blue) / S(red) = (650 nm / 450 nm)⁴ ≈ 4.4

**Settling** at d = 10 µm = 1.0 · 10⁻⁵ m:

v = 1000 · 9.81 · (1.0 · 10⁻⁵)² / (18 · 0.001) m/s ≈ 5.45 · 10⁻⁵ m/s

Times 3600 s this is about 196 mm in one hour. At 1 µm, d is ten times smaller, so v is a hundred times smaller: about 2.0 mm per hour.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Tyndall-Effekt sieht man die Kolloidteilchen.“', zh: '“丁达尔效应让人看见胶体粒子。”', en: '"In the Tyndall effect you see the colloid particles."' },
      fix: { de: 'Du siehst nur das Licht, das sehr viele Teilchen zur Seite streuen, als leuchtende Linie. Form und Größe eines einzelnen Teilchens erkennst du daran nicht.', zh: '你看到的只是大量粒子向侧面散射的光，呈现为一条亮线。单个粒子的形状和大小是看不出来的。', en: 'You only see the light that very many particles scatter sideways, as a glowing line. You cannot make out the shape or size of a single particle from it.' }
    },
    {
      claim: { de: '„Eine klare Flüssigkeit ist immer eine echte Lösung.“', zh: '“清澈的液体一定是真溶液。”', en: '"A clear liquid is always a true solution."' },
      fix: { de: 'Auch ein Kolloid mit sehr kleinen Teilchen oder geringer Menge kann klar aussehen. Erst der seitlich sichtbare Laserstrahl verrät es.', zh: '粒子很小或含量很低的胶体也可能看起来清澈。只有从侧面看到的激光光路才能揭示它。', en: 'A colloid with very small particles or a small amount can also look clear. Only the laser beam seen from the side gives it away.' }
    },
    {
      claim: { de: '„Je größer die Teilchen, desto stärker streuen sie, ohne Ende.“', zh: '“粒子越大，散射越强，没有止境。”', en: '"The larger the particles, the more they scatter, without end."' },
      fix: { de: 'Bei gleicher Masse steigt das Streulicht nur, solange die Teilchen deutlich kleiner als die Wellenlänge sind (etwa mit d³). Danach nimmt es wieder ab: Im Labor zeigt 10 µm weniger Streulicht (0,0503) als 1,3 µm (0,3947).', zh: '在质量相同的情况下，只有当粒子明显小于波长时，散射光才（大约按 d³）上升。之后又下降：实验室中 10 µm 的散射光（0.0503）比 1.3 µm（0.3947）少。', en: 'For the same mass, scattering only rises while the particles are clearly smaller than the wavelength (roughly as d³). After that it falls again: in the lab 10 µm shows less scattered light (0.0503) than 1.3 µm (0.3947).' }
    },
    {
      claim: { de: '„Kolloidteilchen schweben, weil sie nichts wiegen.“', zh: '“胶体粒子能悬浮，是因为它们没有重量。”', en: '"Colloid particles float because they weigh nothing."' },
      fix: { de: 'Sie haben ein Gewicht. Sie sinken aber nur extrem langsam, und die Stöße der Wassermoleküle verteilen sie immer wieder neu.', zh: '它们是有重量的。只是下沉极慢，水分子的撞击又不断把它们重新分散开。', en: 'They do have weight. They just sink extremely slowly, and the hits from water molecules keep spreading them out again.' }
    }
  ],
  life: {
    de: `**Blauer Himmel, rote Abendsonne.** Die Moleküle der Luft streuen blaues Sonnenlicht viel stärker als rotes. Aus allen Richtungen des Himmels kommt deshalb vor allem Blau. Abends ist der Weg durch die Luft lang, das Blau wird herausgestreut, übrig bleibt Rötliches. Wolkentröpfchen sind viel größer als die Wellenlänge und streuen alle Farben etwa gleich: Wolken sehen weiß oder grau aus.

**Scheinwerfer im Nebel.** Die Lichtkegel werden sichtbar, weil Wassertröpfchen Licht zur Seite und zurück streuen. Deshalb blendet Fernlicht im Nebel.

**Trinkwasser.** Feinste Trübstoffe setzen sich kaum ab. Wasserwerke geben Eisen- oder Aluminiumsalze zu: Die Teilchen verklumpen zu Flocken, die sinken oder abgefiltert werden.

**Milch.** Beim Homogenisieren werden die Fetttröpfchen verkleinert, dann rahmt die Milch viel langsamer auf.

In der nächsten Lektion, **Extraktion mit dem Scheidetrichter**, geht es darum, wie man einen gelösten Stoff mit einer zweiten, nicht mischbaren Flüssigkeit herausholt.`,
    zh: `**蓝天与红色的落日。** 空气分子对蓝色阳光的散射比红光强得多，所以从天空各个方向射来的主要是蓝光。傍晚光在大气中的路程很长，蓝光被散射掉，剩下偏红的光。云中的水滴比波长大得多，对各种颜色的散射大致相同：云看起来是白色或灰色的。

**雾中的车灯。** 能看到灯光的光柱，是因为小水滴把光向侧面和后方散射。所以雾天开远光灯会晃眼。

**饮用水。** 极细的浑浊物几乎不会沉降。自来水厂加入铁盐或铝盐：粒子聚成絮状物，然后沉下去或被过滤掉。

**牛奶。** 均质处理把脂肪滴打得更小，牛奶上浮出奶油层就慢得多。

下一课**用分液漏斗萃取**讲的是：怎样用另一种不互溶的液体把溶解的物质提取出来。`,
    en: `**Blue sky, red evening sun.** The molecules of the air scatter blue sunlight much more strongly than red. So mainly blue comes from all directions of the sky. In the evening the path through the air is long, the blue is scattered out, and reddish light remains. Cloud droplets are much larger than the wavelength and scatter all colours about equally: clouds look white or grey.

**Headlights in fog.** The light cones become visible because water droplets scatter light sideways and backwards. That is why full beam dazzles you in fog.

**Drinking water.** Very fine cloudy matter hardly settles. Waterworks add iron or aluminium salts: the particles clump into flocs, which sink or are filtered out.

**Milk.** Homogenising makes the fat droplets smaller, so the milk creams much more slowly.

The next lesson, **Extraction with a separating funnel**, is about how to get a dissolved substance out using a second liquid that does not mix.`
  },
  quiz: [
    {
      q: { de: 'Sehr kleine Teilchen (d viel kleiner als λ) verdoppeln ihren Durchmesser, die Gesamtmasse und die Lichtfarbe bleiben gleich. Wie ändert sich das Streulicht?', zh: '极小的粒子（d 远小于 λ）直径加倍，总质量和光的颜色不变。散射光如何变化？', en: 'Very small particles (d much smaller than λ) double their diameter; the total mass and the colour of the light stay the same. How does the scattered light change?' },
      options: [
        { de: 'Es wird etwa 8-mal so stark.', zh: '变为约 8 倍。', en: 'It becomes about 8 times as strong.' },
        { de: 'Es wird etwa 2-mal so stark.', zh: '变为约 2 倍。', en: 'It becomes about 2 times as strong.' },
        { de: 'Es wird etwa 64-mal so stark.', zh: '变为约 64 倍。', en: 'It becomes about 64 times as strong.' },
        { de: 'Es bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'S wächst mit d³, also 2³ = 8. Die 64 gilt für ein einzelnes Teilchen, es sind aber nur noch ein Achtel so viele.', zh: 'S 随 d³ 增大，即 2³ = 8。64 倍是对单个粒子而言的，而粒子数只剩八分之一。', en: 'S grows with d³, so 2³ = 8. The 64 applies to a single particle, but there are only one eighth as many.' }
    },
    {
      q: { de: 'Zwei Kugeln aus gleichem Material sinken in Wasser nach dem Stokes-Gesetz. Die eine hat den 3-fachen Durchmesser. Wie groß ist ihre Sinkgeschwindigkeit im Vergleich?', zh: '两个材料相同的小球按斯托克斯定律在水中下沉。其中一个直径是另一个的 3 倍。它的沉降速度是另一个的多少？', en: 'Two spheres of the same material sink in water according to Stokes\' law. One has 3 times the diameter. How does its sinking speed compare?' },
      options: [
        { de: '9-mal so groß', zh: '9 倍', en: '9 times as large' },
        { de: '3-mal so groß', zh: '3 倍', en: '3 times as large' },
        { de: '27-mal so groß', zh: '27 倍', en: '27 times as large' },
        { de: 'gleich groß', zh: '相同', en: 'the same' }
      ],
      answer: 0,
      explain: { de: 'v ist proportional zu d², also 3² = 9.', zh: 'v 与 d² 成正比，即 3² = 9。', en: 'v is proportional to d², so 3² = 9.' }
    },
    {
      q: { de: 'Trübes Flusswasser mit geladenen Kolloidteilchen klärt sich nach Zugabe eines Aluminiumsalzes. Warum?', zh: '含带电胶体粒子的浑浊河水加入铝盐后变清。为什么？', en: 'Cloudy river water with charged colloid particles clears after an aluminium salt is added. Why?' },
      options: [
        { de: 'Die Ionen heben die Abstoßung der Teilchen weitgehend auf; sie verklumpen zu größeren Flocken, die absinken.', zh: '离子基本消除了粒子间的排斥；它们聚成较大的絮状物而下沉。', en: 'The ions largely remove the repulsion between the particles; they clump into larger flocs that sink.' },
        { de: 'Die Teilchen lösen sich zu einzelnen Molekülen auf.', zh: '粒子溶解成单个分子。', en: 'The particles dissolve into single molecules.' },
        { de: 'Die brownsche Bewegung hört auf, weil die Wassermoleküle ruhen.', zh: '水分子静止了，布朗运动停止。', en: 'Brownian motion stops because the water molecules come to rest.' }
      ],
      answer: 0,
      explain: { de: 'Größere Flocken sinken nach Stokes viel schneller, und die brownsche Bewegung kann sie nicht mehr in der Schwebe halten.', zh: '按斯托克斯定律，较大的絮状物下沉快得多，布朗运动再也无法让它们保持悬浮。', en: 'Larger flocs sink much faster according to Stokes, and Brownian motion can no longer keep them suspended.' }
    }
  ],
  ledger: [
    { v: 7.9, calc: () => Math.pow(10, 0.9), note: 'first slider value where the red beam has b >= 0.15 (nm)' },
    { v: 17.15, calc: () => { const R = (d, l) => { const x = Math.PI * d / l; return x ** 3 * (450 / l) / (1 + (x / 2) ** 4); }; let M = 0; for (let e = -1; e <= 4.5; e += 0.01) M = Math.max(M, R(10 ** e, 450)); return R(10, 650) / M * 1e6; }, note: 'S red at 10 nm, in 10^-6' },
    { v: 74.64, calc: () => { const R = (d, l) => { const x = Math.PI * d / l; return x ** 3 * (450 / l) / (1 + (x / 2) ** 4); }; let M = 0; for (let e = -1; e <= 4.5; e += 0.01) M = Math.max(M, R(10 ** e, 450)); return R(10, 450) / M * 1e6; }, note: 'S blue at 10 nm, in 10^-6' },
    { v: 0.0171, calc: () => { const R = (d, l) => { const x = Math.PI * d / l; return x ** 3 * (450 / l) / (1 + (x / 2) ** 4); }; let M = 0; for (let e = -1; e <= 4.5; e += 0.01) M = Math.max(M, R(10 ** e, 450)); return R(100, 650) / M; }, note: 'S red at 100 nm' },
    { v: 0.3947, calc: () => { const R = (d, l) => { const x = Math.PI * d / l; return x ** 3 * (450 / l) / (1 + (x / 2) ** 4); }; let M = 0; for (let e = -1; e <= 4.5; e += 0.01) M = Math.max(M, R(10 ** e, 450)); return R(10 ** 3.1, 650) / M; }, note: 'S red at 1.3 um' },
    { v: 0.0503, calc: () => { const R = (d, l) => { const x = Math.PI * d / l; return x ** 3 * (450 / l) / (1 + (x / 2) ** 4); }; let M = 0; for (let e = -1; e <= 4.5; e += 0.01) M = Math.max(M, R(10 ** e, 450)); return R(10000, 650) / M; }, note: 'S red at 10 um' },
    { v: 1.3, calc: () => Math.pow(10, 3.1) / 1000, note: 'first suspension slider value (um)' },
    { v: 3.1, calc: () => 1000 * 9.81 * (Math.pow(10, 3.1) * 1e-9) ** 2 / 0.018 * 3.6e6, note: 'settling at 1.3 um, mm/h' },
    { v: 196, calc: () => 1000 * 9.81 * 1e-5 ** 2 / 0.018 * 3.6e6, note: 'settling at 10 um, mm/h' },
    { v: 2.0, calc: () => 1000 * 9.81 * 1e-6 ** 2 / 0.018 * 3.6e6, note: 'settling at 1 um, mm/h' },
    { v: 5.45, calc: () => 1000 * 9.81 * 1e-5 ** 2 / 0.018 * 1e5, note: 'speed at 10 um in 10^-5 m/s' },
    { v: 4.35, calc: () => { const R = l => { const x = Math.PI * 10 / l; return x ** 3 * (450 / l) / (1 + (x / 2) ** 4); }; return R(450) / R(650); }, note: 'blue/red ratio shown by the sim at 10 nm' },
    { v: 4.4, calc: () => (650 / 450) ** 4, note: 'Rayleigh ratio blue/red' },
    { v: 64, calc: () => (2 ** 3) ** 2, note: 'intensity factor of one particle with doubled diameter' }
  ]
});
