/* M-D04 · Wissen: Gravitation / 万有引力 / Gravitation */
Lab.deep({
  id: 'M-D04',
  lead: {
    de: 'Der Apfel und der Mond gehorchen demselben Gesetz: Zwei Massen ziehen sich an, und die [[gravitation]] wird mit dem **Quadrat des Abstands** schwächer. Mit **F = G · m₁ · m₂ / r²** lässt sich ausrechnen, wie schnell ein Satellit kreisen muss und wie schnell man sein muss, um die Erde für immer zu verlassen.',
    zh: '苹果和月球遵循同一个规律：两个质量相互吸引，而[[gravitation]]随**距离的平方**减弱。用 **F = G · m₁ · m₂ / r²** 就能算出卫星必须多快才能绕地球转，以及要多快才能永远离开地球。',
    en: 'The apple and the Moon obey the same law: two masses attract each other, and [[gravitation]] weakens with the **square of the distance**. With **F = G · m₁ · m₂ / r²** you can calculate how fast a satellite must orbit and how fast you must be to leave the Earth for good.'
  },
  seen: {
    de: `Im Experiment stand eine Kanone auf einem sehr hohen Berg, ohne Luftwiderstand. Zuerst hast du nur den Abstand r₀ vom **Erdmittelpunkt** verändert (in Erdradien R, 1 R = 6371 km) und die Gewichtskraft auf 1 kg abgelesen:

<table><tr><th>r₀</th><th>Kraft auf 1 kg</th><th>Verhältnis zu 1 R</th></tr><tr><td>1 R</td><td>9,82 N</td><td>1</td></tr><tr><td>2 R</td><td>2,46 N</td><td>1/4</td></tr><tr><td>4 R</td><td>0,61 N</td><td>1/16</td></tr><tr><td>60 R</td><td>0,0027 N</td><td>1/3600</td></tr></table>

Zweifacher Abstand, ein Viertel der Kraft; vierfacher Abstand, ein Sechzehntel. Das ist F ~ 1 / r². Die Vorhersage für den Mond bei 60 R war daher 9,82 N : 3600 ≈ 0,0027 N.

Dann kam Newtons Kanone mit r₀ = 1 R. Bei 6 km/s fiel die Kugel zurück zur Erde. Ab **8,0 km/s** kam sie nicht mehr herunter und war nach 87 Minuten wieder am Berg. Bei 10 km/s flog sie auf einer langgestreckten Ellipse bis fast 4 R hinaus und kehrte nach 5,5 Stunden zurück. Ab **11,2 km/s** kam sie nie wieder.

Zum Schluss hast du bei 6,6 R mit 3,1 km/s einen Satelliten gestartet und die Umlaufzeit gemessen: etwa 24,3 h.`,
    zh: `实验中，一门大炮架在一座非常高的山上，不考虑空气阻力。你先只改变到**地心**的距离 r₀（以地球半径 R 为单位，1 R = 6371 km），并读出 1 kg 物体受到的重力：

<table><tr><th>r₀</th><th>1 kg 受的力</th><th>与 1 R 处之比</th></tr><tr><td>1 R</td><td>9.82 N</td><td>1</td></tr><tr><td>2 R</td><td>2.46 N</td><td>1/4</td></tr><tr><td>4 R</td><td>0.61 N</td><td>1/16</td></tr><tr><td>60 R</td><td>0.0027 N</td><td>1/3600</td></tr></table>

距离加倍，力变为四分之一；距离变为四倍，力变为十六分之一。这就是 F ∝ 1 / r²。所以对月球的预测是 9.82 N ÷ 3600 ≈ 0.0027 N。

接着是 r₀ = 1 R 的牛顿大炮。6 km/s 时炮弹落回地面。从 **8.0 km/s** 起它不再落下，87 分钟后回到山顶。10 km/s 时，它沿一个细长的椭圆飞到将近 4 R 远，5.5 小时后返回。从 **11.2 km/s** 起，它再也没有回来。

最后你在 6.6 R 处以 3.1 km/s 发射了一颗卫星并测量周期：约 24.3 h。`,
    en: `In the experiment a cannon stood on a very high mountain, with no air resistance. First you changed only the distance r₀ from the **centre of the Earth** (in Earth radii R, 1 R = 6371 km) and read the weight of 1 kg:

<table><tr><th>r₀</th><th>force on 1 kg</th><th>ratio to 1 R</th></tr><tr><td>1 R</td><td>9.82 N</td><td>1</td></tr><tr><td>2 R</td><td>2.46 N</td><td>1/4</td></tr><tr><td>4 R</td><td>0.61 N</td><td>1/16</td></tr><tr><td>60 R</td><td>0.0027 N</td><td>1/3600</td></tr></table>

Twice the distance, a quarter of the force; four times the distance, a sixteenth. That is F ~ 1 / r². So the prediction for the Moon at 60 R was 9.82 N / 3600 ≈ 0.0027 N.

Then came Newton's cannon with r₀ = 1 R. At 6 km/s the ball fell back to Earth. From **8.0 km/s** on it no longer came down and was back at the mountain after 87 minutes. At 10 km/s it flew out on a long ellipse to almost 4 R and returned after 5.5 hours. From **11.2 km/s** on it never came back.

Finally, at 6.6 R with 3.1 km/s, you launched a satellite and measured the period: about 24.3 h.`
  },
  why: {
    de: `Warum gerade 1 / r²? Stell dir vor, die Anziehung „strömt“ von der Erde nach allen Seiten gleichmäßig weg wie Licht von einer Lampe. In doppeltem Abstand verteilt sie sich auf eine Kugelfläche mit vierfachem Inhalt (Fläche ~ r²), also bekommt jedes Stück nur ein Viertel. Das ist ein Bild, kein Beweis – aber es passt zu deinen Messwerten.

Die Kraft hängt außerdem von beiden Massen ab: Verdoppelst du m₁ oder m₂, verdoppelt sich F. Nach dem dritten newtonschen Gesetz zieht der Apfel die Erde mit derselben Kraft an wie die Erde den Apfel – nur ist die Erde so schwer, dass man ihre Beschleunigung nicht bemerkt.

Newton gelang der große Schritt, diese Kraft auch für den Mond anzunehmen. Der Mond kreist bei r = 384 000 km in 27,3 Tagen. Seine Kreisbewegung braucht die Zentripetalbeschleunigung a = 4π² r / T² ≈ 0,0027 m/s². Das ist genau g / 3600 – der Mond „fällt“ also wirklich, nur fliegt er dabei so schnell seitlich, dass er die Erde stets verfehlt.

Genau das zeigt die Kanone: Die Kugel fällt immer. Bei 6 km/s trifft sie die Erde, bei etwa 7,9 km/s krümmt sich ihre Bahn genauso stark wie die Erdoberfläche – sie fällt „um die Erde herum“. Bei der [[kreisbahngeschwindigkeit]] ist die Gravitation die [[zentripetalkraft]]: m · v² / r = G · m · M / r². Die Masse m der Kugel kürzt sich weg – jeder Körper, ob Kugel oder Satellit, braucht in gleicher Höhe dieselbe Geschwindigkeit.

Weiter draußen ist die Anziehung schwächer, also reicht eine kleinere Geschwindigkeit, und der Weg ist länger: Die Umlaufzeit wächst. Mit 10 km/s ist die Kugel schneller als nötig und wird nur langsam gebremst: Die Bahn ist eine Ellipse. Ab 11,2 km/s ([[fluchtgeschwindigkeit]]) reicht die Bewegungsenergie, um aus dem ganzen Gravitationsfeld herauszukommen.`,
    zh: `为什么恰好是 1 / r²？想象引力像灯光一样，从地球向四面八方均匀“散开”。距离加倍时，它分布在面积为四倍的球面上（面积 ∝ r²），所以每一小块只得到四分之一。这只是一个比喻，不是证明——但它与你的测量值吻合。

引力还与两个质量都有关：m₁ 或 m₂ 加倍，F 就加倍。根据牛顿第三定律，苹果吸引地球的力和地球吸引苹果的力一样大——只是地球太重，它的加速度察觉不到。

牛顿迈出了伟大的一步：假定月球也受这种力。月球在 r = 384 000 km 处，27.3 天绕一圈。它的圆周运动需要向心加速度 a = 4π² r / T² ≈ 0.0027 m/s²。这正好是 g / 3600——所以月球真的在“下落”，只是它横向飞得那么快，总是错过地球。

大炮演示的正是这一点：炮弹一直在下落。6 km/s 时它撞上地面，约 7.9 km/s 时它的轨道弯曲得和地面一样厉害——它“绕着地球下落”。在[[kreisbahngeschwindigkeit]]下，引力就是[[zentripetalkraft]]：m · v² / r = G · m · M / r²。炮弹的质量 m 约掉了——在同样的高度，不管是炮弹还是卫星，都需要相同的速度。

轨道更高处引力更弱，所以所需速度更小，路程更长：周期变长。10 km/s 时炮弹比需要的更快，只被缓慢拉住：轨道是椭圆。从 11.2 km/s（[[fluchtgeschwindigkeit]]）起，动能足以让物体摆脱整个引力场。`,
    en: `Why exactly 1 / r²? Imagine the attraction "streaming" evenly from the Earth in all directions, like light from a lamp. At twice the distance it spreads over a spherical surface of four times the area (area ~ r²), so each piece gets only a quarter. That is a picture, not a proof – but it fits your measurements.

The force also depends on both masses: double m₁ or m₂ and F doubles. By Newton's third law the apple pulls the Earth with the same force as the Earth pulls the apple – the Earth is just so heavy that you never notice its acceleration.

Newton's great step was to assume this force for the Moon too. The Moon circles at r = 384,000 km in 27.3 days. Its circular motion needs the centripetal acceleration a = 4π² r / T² ≈ 0.0027 m/s². That is exactly g / 3600 – so the Moon really is "falling", it just moves sideways so fast that it keeps missing the Earth.

The cannon shows exactly this: the ball always falls. At 6 km/s it hits the Earth; at about 7.9 km/s its path curves as much as the Earth's surface – it falls "around the Earth". At the [[kreisbahngeschwindigkeit]], gravity is the [[zentripetalkraft]]: m · v² / r = G · m · M / r². The mass m of the ball cancels – at the same height every body, ball or satellite, needs the same speed.

Further out the attraction is weaker, so a smaller speed suffices and the path is longer: the period grows. At 10 km/s the ball is faster than needed and is only slowly pulled back: the path is an ellipse. From 11.2 km/s ([[fluchtgeschwindigkeit]]) the kinetic energy is enough to get out of the entire gravitational field.`
  },
  formula: {
    intro: {
      de: 'Newtons [[gravitationsgesetz]] für zwei Kugeln (oder Punktmassen) gilt ebenso für Erde und Mond. Aus ihm folgen alle weiteren Formeln der Lektion.',
      zh: '牛顿的[[gravitationsgesetz]]适用于两个球体（或质点），也适用于地球和月球。本课所有其他公式都由它推出。',
      en: 'Newton\'s [[gravitationsgesetz]] holds for two spheres (or point masses), and equally for Earth and Moon. All other formulas of this lesson follow from it.'
    },
    eq: 'F = G · m₁ · m₂ / r²',
    read: {
      de: 'F gleich G mal m eins mal m zwei durch r Quadrat. Kreisbahn: v = √(G · M / r).',
      zh: 'F 等于 G 乘 m₁ 乘 m₂ 除以 r 的平方。圆轨道：v = √(G · M / r)。',
      en: 'F equals G times m one times m two over r squared. Circular orbit: v = √(G · M / r).'
    },
    symbols: [
      ['F', { de: 'Gravitationskraft in Newton (N), auf beide Körper gleich groß', zh: '万有引力，单位牛顿（N），对两个物体大小相等', en: 'gravitational force in newtons (N), equal on both bodies' }],
      ['G', { de: '[[gravitationskonstante]], 6,674 · 10⁻¹¹ N·m²/kg²', zh: '[[gravitationskonstante]]，6.674 × 10⁻¹¹ N·m²/kg²', en: '[[gravitationskonstante]], 6.674 × 10⁻¹¹ N·m²/kg²' }],
      ['m₁, m₂', { de: 'die beiden Massen in Kilogramm (kg)', zh: '两个质量，单位千克（kg）', en: 'the two masses in kilograms (kg)' }],
      ['r', { de: 'Abstand der Mittelpunkte in Metern (m) – bei der Erde vom Erdmittelpunkt, nicht vom Boden', zh: '两个球心的距离，单位米（m）——对地球而言是到地心，不是到地面', en: 'distance between the centres in metres (m) – for the Earth from its centre, not from the ground' }]
    ],
    example: {
      de: `**Anziehung Erde–Mond.** M = 5,97 · 10²⁴ kg, m = 7,35 · 10²² kg, r = 3,84 · 10⁸ m:

F = 6,674 · 10⁻¹¹ · 5,97 · 10²⁴ · 7,35 · 10²² / (3,84 · 10⁸)² ≈ **2,0 · 10²⁰ N**.

**Erdmasse aus g.** Auf 1 kg am Boden gilt m · g = G · m · M / R², also M = g · R² / G. Mit g = 9,82 m/s² und R = 6,371 · 10⁶ m ergibt sich M = 9,82 · (6,371 · 10⁶)² / 6,674 · 10⁻¹¹ ≈ **5,97 · 10²⁴ kg**.

**Kreisbahn dicht über dem Boden.** v = √(G · M / R) = √(3,986 · 10¹⁴ / 6,371 · 10⁶) ≈ 7,9 km/s – genau der Wert aus dem Experiment. (G · M = 3,986 · 10¹⁴ m³/s².)

**ISS in 400 km Höhe.** r = 6371 km + 400 km = 6771 km, also v = √(3,986 · 10¹⁴ / 6,771 · 10⁶) ≈ 7,7 km/s. Ein Umlauf ist 2π r lang: T = 2π · 6,771 · 10⁶ m / 7672 m/s ≈ 5545 s ≈ **92 min**.

**Fluchtgeschwindigkeit.** v_F = √2 · v_Kreis ≈ 1,414 · 7,91 km/s ≈ **11,2 km/s** (die Herleitung braucht die Energie im Gravitationsfeld).`,
      zh: `**地球与月球之间的引力。** M = 5.97 × 10²⁴ kg，m = 7.35 × 10²² kg，r = 3.84 × 10⁸ m：

F = 6.674 × 10⁻¹¹ · 5.97 × 10²⁴ · 7.35 × 10²² / (3.84 × 10⁸)² ≈ **2.0 × 10²⁰ N**。

**由 g 求地球质量。** 地面上 1 kg 物体满足 m · g = G · m · M / R²，所以 M = g · R² / G。代入 g = 9.82 m/s² 和 R = 6.371 × 10⁶ m，得 M = 9.82 · (6.371 × 10⁶)² / 6.674 × 10⁻¹¹ ≈ **5.97 × 10²⁴ kg**。

**紧贴地面的圆轨道。** v = √(G · M / R) = √(3.986 × 10¹⁴ / 6.371 × 10⁶) ≈ 7.9 km/s——正是实验中的值。（G · M = 3.986 × 10¹⁴ m³/s²。）

**400 km 高的国际空间站。** r = 6371 km + 400 km = 6771 km，所以 v = √(3.986 × 10¹⁴ / 6.771 × 10⁶) ≈ 7.7 km/s。一圈长 2π r：T = 2π · 6.771 × 10⁶ m / 7672 m/s ≈ 5545 s ≈ **92 min**。

**逃逸速度。** v_F = √2 · v_圆 ≈ 1.414 · 7.91 km/s ≈ **11.2 km/s**（推导需要引力场中的能量）。`,
      en: `**Attraction Earth–Moon.** M = 5.97 × 10²⁴ kg, m = 7.35 × 10²² kg, r = 3.84 × 10⁸ m:

F = 6.674 × 10⁻¹¹ · 5.97 × 10²⁴ · 7.35 × 10²² / (3.84 × 10⁸)² ≈ **2.0 × 10²⁰ N**.

**Mass of the Earth from g.** For 1 kg on the ground, m · g = G · m · M / R², so M = g · R² / G. With g = 9.82 m/s² and R = 6.371 × 10⁶ m: M = 9.82 · (6.371 × 10⁶)² / 6.674 × 10⁻¹¹ ≈ **5.97 × 10²⁴ kg**.

**Circular orbit just above the ground.** v = √(G · M / R) = √(3.986 × 10¹⁴ / 6.371 × 10⁶) ≈ 7.9 km/s – exactly the value from the experiment. (G · M = 3.986 × 10¹⁴ m³/s².)

**ISS at 400 km altitude.** r = 6371 km + 400 km = 6771 km, so v = √(3.986 × 10¹⁴ / 6.771 × 10⁶) ≈ 7.7 km/s. One orbit is 2π r long: T = 2π · 6.771 × 10⁶ m / 7672 m/s ≈ 5545 s ≈ **92 min**.

**Escape speed.** v_esc = √2 · v_circ ≈ 1.414 · 7.91 km/s ≈ **11.2 km/s** (the derivation needs the energy in the gravitational field).`
    },
    deeper: {
      de: 'Warum merkt man die Anziehung zwischen zwei Menschen nicht? Zwei Personen mit je 70 kg im Abstand 1 m (vereinfacht als Punktmassen) ziehen sich mit F = 6,674 · 10⁻¹¹ · 70 · 70 / 1² ≈ 3,3 · 10⁻⁷ N an – etwa ein Dreißigtausendstel der Gewichtskraft einer Büroklammer (1 g, also rund 0,01 N). Gegen Reibung am Boden ist das nichts. Erst die riesige Masse eines Planeten macht die Gravitation spürbar.',
      zh: '为什么感觉不到两个人之间的引力？两个各 70 kg 的人相距 1 m（简化为质点），相互吸引的力为 F = 6.674 × 10⁻¹¹ · 70 · 70 / 1² ≈ 3.3 × 10⁻⁷ N——大约是一枚回形针（1 g，重力约 0.01 N）重力的三万分之一。相对于地面的摩擦，这根本不算什么。只有行星巨大的质量才使引力变得可感知。',
      en: 'Why do you not notice the attraction between two people? Two people of 70 kg each, 1 m apart (simplified as point masses), attract each other with F = 6.674 × 10⁻¹¹ · 70 · 70 / 1² ≈ 3.3 × 10⁻⁷ N – about a thirty-thousandth of the weight of a paper clip (1 g, so about 0.01 N). Against friction on the floor that is nothing. Only the huge mass of a planet makes gravity noticeable.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Weltraum gibt es keine Schwerkraft – deshalb schweben die Astronauten.“', zh: '“太空中没有重力，所以宇航员会飘浮。”', en: '"There is no gravity in space – that is why astronauts float."' },
      fix: {
        de: 'In 400 km Höhe ist die Gewichtskraft noch etwa 89 % so groß wie am Boden (r wächst nur von 6371 km auf 6771 km). Die Astronauten schweben, weil sie mit der ISS zusammen ständig um die Erde herum **fallen**.',
        zh: '在 400 km 高处，重力仍有地面上的 89% 左右（r 只是从 6371 km 增大到 6771 km）。宇航员之所以飘浮，是因为他们和空间站一起不停地绕地球**下落**。',
        en: 'At 400 km altitude the weight is still about 89 % of its value on the ground (r only grows from 6371 km to 6771 km). The astronauts float because they **fall** around the Earth together with the ISS.'
      }
    },
    {
      claim: { de: '„Die Erde zieht den Mond stärker an als der Mond die Erde, weil sie schwerer ist.“', zh: '“地球比月球重，所以地球对月球的引力大于月球对地球的引力。”', en: '"The Earth pulls the Moon harder than the Moon pulls the Earth, because it is heavier."' },
      fix: {
        de: 'Beide Kräfte sind **gleich groß** (drittes newtonsches Gesetz). Im Gesetz stehen m₁ und m₂ symmetrisch. Der Mond wird nur stärker beschleunigt, weil seine Masse kleiner ist: a = F / m.',
        zh: '两个力**一样大**（牛顿第三定律）。公式中 m₁ 和 m₂ 的地位是对称的。月球的加速度更大，只是因为它的质量更小：a = F / m。',
        en: 'Both forces are **equal** (Newton\'s third law). In the law, m₁ and m₂ appear symmetrically. The Moon is accelerated more only because its mass is smaller: a = F / m.'
      }
    },
    {
      claim: { de: '„Bei doppeltem Abstand ist die Kraft halb so groß.“', zh: '“距离加倍，力就减半。”', en: '"At twice the distance the force is half as big."' },
      fix: {
        de: 'Die Kraft nimmt mit dem **Quadrat** ab: doppelter Abstand, ein Viertel (9,82 N → 2,46 N). Und r ist der Abstand zum Erdmittelpunkt: Auf einem 6371 km hohen Berg wäre r = 2 R, nicht ein Wert nahe 1 R.',
        zh: '力按距离的**平方**减小：距离加倍，变为四分之一（9.82 N → 2.46 N）。而且 r 是到地心的距离：在 6371 km 高的山上，r = 2 R，而不是接近 1 R。',
        en: 'The force falls with the **square**: twice the distance, a quarter (9.82 N → 2.46 N). And r is the distance to the Earth\'s centre: on a mountain 6371 km high, r = 2 R, not a value near 1 R.'
      }
    },
    {
      claim: { de: '„Ein schwererer Satellit muss auf derselben Bahn schneller fliegen.“', zh: '“更重的卫星在同一轨道上必须飞得更快。”', en: '"A heavier satellite must fly faster on the same orbit."' },
      fix: {
        de: 'In m · v² / r = G · m · M / r² kürzt sich m heraus: v = √(G · M / r) hängt nur von der Erdmasse M und dem Bahnradius r ab – nicht von der Masse des Satelliten.',
        zh: '在 m · v² / r = G · m · M / r² 中，m 被约掉：v = √(G · M / r) 只取决于地球质量 M 和轨道半径 r，与卫星的质量无关。',
        en: 'In m · v² / r = G · m · M / r² the m cancels: v = √(G · M / r) depends only on the Earth\'s mass M and the orbital radius r – not on the satellite\'s mass.'
      }
    }
  ],
  life: {
    de: `**Satelliten:** Wetter- und Navigationssatelliten, die ISS in 92 Minuten pro Umlauf, Fernsehsatelliten in 6,6 R Abstand: Alle folgen v = √(G · M / r). Ein [[geostationaer]]er Satellit braucht genau einen Tag pro Umlauf und steht daher über einem Punkt des Äquators.

**Raumfahrt:** Eine Rakete muss in den Orbit mindestens etwa 7,9 km/s erreichen – und der größte Teil ihres Treibstoffs geht dafür drauf, nicht für die Höhe. Wer die Erde ganz verlassen will, braucht 11,2 km/s.

**Gezeiten und Wiegen der Erde:** Weil G bekannt ist (Cavendish, 1798), lässt sich die Masse der Erde und mit dem Mondumlauf auch die des Mondes berechnen. Die unterschiedlich starke Anziehung des Mondes auf die Meere verursacht Ebbe und Flut.

**Wie geht es weiter?** Aus der Gravitation folgen auch die Bahnen der Planeten um die Sonne. Genau damit beschäftigt sich die nächste Lektion: „Planetenbahnen und keplersche Gesetze“.`,
    zh: `**卫星：** 气象卫星和导航卫星、92 分钟绕一圈的国际空间站、6.6 R 处的电视卫星：它们都遵循 v = √(G · M / r)。[[geostationaer]]卫星正好一天绕一圈，因此停在赤道上某一点的上空。

**航天：** 火箭要进入轨道，至少要达到约 7.9 km/s——而且大部分燃料用在这上面，而不是用来增加高度。要完全离开地球，则需要 11.2 km/s。

**潮汐与称量地球：** 因为 G 已知（卡文迪许，1798 年），可以算出地球的质量，再借助月球的公转算出月球的质量。月球对海洋各处的引力强弱不同，造成了涨潮和落潮。

**接下来：** 行星绕太阳的轨道同样来自万有引力。下一课正是研究这个：“行星轨道与开普勒定律”。`,
    en: `**Satellites:** weather and navigation satellites, the ISS with one orbit in 92 minutes, TV satellites at 6.6 R: all follow v = √(G · M / r). A [[geostationaer]] satellite needs exactly one day per orbit and therefore stays above one point on the equator.

**Spaceflight:** to reach orbit a rocket must get to at least about 7.9 km/s – and most of its fuel goes into that speed, not into height. To leave the Earth entirely you need 11.2 km/s.

**Tides and weighing the Earth:** because G is known (Cavendish, 1798), the Earth's mass can be calculated, and from the Moon's orbit the Moon's mass too. The Moon's attraction on the oceans differs from place to place, which causes ebb and flow.

**What next?** Gravity also gives the orbits of the planets around the Sun. That is exactly the topic of the next lesson: "Planetary orbits and Kepler's laws".`
  },
  quiz: [
    {
      q: { de: 'Zwei Kugeln ziehen sich mit der Kraft F an. Beide Massen werden verdoppelt, der Abstand der Mittelpunkte bleibt gleich. Wie groß ist die Kraft danach?', zh: '两个球以力 F 相互吸引。两个质量都加倍，球心距离不变。此后力是多大？', en: 'Two spheres attract each other with force F. Both masses are doubled, the distance between the centres stays the same. How big is the force afterwards?' },
      options: [
        { de: '4 F', zh: '4 F', en: '4 F' },
        { de: '2 F', zh: '2 F', en: '2 F' },
        { de: 'F / 4', zh: 'F / 4', en: 'F / 4' },
        { de: 'F', zh: 'F', en: 'F' }
      ],
      answer: 0,
      explain: { de: 'F = G · m₁ · m₂ / r²: Jede Verdoppelung einer Masse verdoppelt F, beide zusammen ergeben den Faktor 2 · 2 = 4.', zh: 'F = G · m₁ · m₂ / r²：每个质量加倍都使 F 加倍，两个一起就是 2 · 2 = 4 倍。', en: 'F = G · m₁ · m₂ / r²: doubling either mass doubles F, both together give the factor 2 · 2 = 4.' }
    },
    {
      q: { de: 'Ein Planet hat dieselbe Masse wie die Erde, aber den doppelten Radius. Wie groß ist die Fallbeschleunigung g an seiner Oberfläche (Erde: g = 9,82 m/s²)?', zh: '一颗行星的质量与地球相同，半径却是地球的两倍。它表面的重力加速度 g 是多大（地球：g = 9.82 m/s²）？', en: 'A planet has the same mass as the Earth but twice the radius. What is the acceleration of free fall g on its surface (Earth: g = 9.82 m/s²)?' },
      options: [
        { de: '2,46 m/s²', zh: '2.46 m/s²', en: '2.46 m/s²' },
        { de: '4,91 m/s²', zh: '4.91 m/s²', en: '4.91 m/s²' },
        { de: '19,6 m/s²', zh: '19.6 m/s²', en: '19.6 m/s²' },
        { de: '39,3 m/s²', zh: '39.3 m/s²', en: '39.3 m/s²' }
      ],
      answer: 0,
      explain: { de: 'g = G · M / R²: Bei gleichem M und doppeltem R ist g nur ein Viertel: 9,82 m/s² : 4 ≈ 2,46 m/s². 4,91 m/s² würde zu 1/r statt 1/r² gehören.', zh: 'g = G · M / R²：M 相同、R 加倍时，g 只有原来的四分之一：9.82 m/s² ÷ 4 ≈ 2.46 m/s²。4.91 m/s² 是按 1/r 而不是 1/r² 算出来的。', en: 'g = G · M / R²: with the same M and twice R, g is only a quarter: 9.82 m/s² / 4 ≈ 2.46 m/s². 4.91 m/s² would belong to 1/r instead of 1/r².' }
    },
    {
      q: { de: 'Ein Satellit soll die Erde auf einer Kreisbahn im Abstand 4 R vom Erdmittelpunkt umrunden (ohne Luftwiderstand). Welche Geschwindigkeit braucht er? (Dicht über dem Boden: 7,91 km/s.)', zh: '一颗卫星要在离地心 4 R 处沿圆轨道绕地球运行（不计空气阻力）。它需要多大的速度？（紧贴地面时为 7.91 km/s。）', en: 'A satellite is to circle the Earth on a circular orbit at a distance of 4 R from the Earth\'s centre (no air resistance). What speed does it need? (Close to the ground: 7.91 km/s.)' },
      options: [
        { de: '3,95 km/s', zh: '3.95 km/s', en: '3.95 km/s' },
        { de: '1,98 km/s', zh: '1.98 km/s', en: '1.98 km/s' },
        { de: '15,8 km/s', zh: '15.8 km/s', en: '15.8 km/s' },
        { de: '7,91 km/s', zh: '7.91 km/s', en: '7.91 km/s' }
      ],
      answer: 0,
      explain: { de: 'v = √(G · M / r) ~ 1 / √r. Vierfaches r heißt halbe Geschwindigkeit: 7,91 km/s : 2 ≈ 3,95 km/s. Weiter draußen fliegt der Satellit langsamer.', zh: 'v = √(G · M / r) ∝ 1 / √r。r 变为四倍，速度减半：7.91 km/s ÷ 2 ≈ 3.95 km/s。轨道越高，卫星飞得越慢。', en: 'v = √(G · M / r) ~ 1 / √r. Four times r means half the speed: 7.91 km/s / 2 ≈ 3.95 km/s. Further out the satellite flies more slowly.' }
    }
  ],
  ledger: [
    { v: 9.82, calc: () => 3.986e14 / Math.pow(6.371e6, 2), note: 'g at 1 R (m/s^2 = N per kg)' },
    { v: 2.46, calc: () => 3.986e14 / Math.pow(2 * 6.371e6, 2), note: 'g at 2 R' },
    { v: 0.61, calc: () => 3.986e14 / Math.pow(4 * 6.371e6, 2), note: 'g at 4 R' },
    { v: 0.0027, calc: () => 3.986e14 / Math.pow(60 * 6.371e6, 2), note: 'g at 60 R' },
    { v: 3600, calc: () => 60 * 60, note: 'ratio at 60 R' },
    { v: 0.0027, calc: () => 4 * Math.PI * Math.PI * 3.84e8 / Math.pow(27.3 * 86400, 2), note: 'Moon centripetal acceleration' },
    { v: 89, calc: () => 100 * Math.pow(6371 / 6771, 2), note: 'weight at ISS height in % of ground' },
    { v: 6771, calc: () => 6371 + 400, note: 'ISS r in km' },
    { v: 7.9, calc: () => Math.sqrt(3.986e14 / 6.371e6) / 1000, note: 'circular speed near ground (km/s)' },
    { v: 7.91, calc: () => Math.sqrt(3.986e14 / 6.371e6) / 1000, note: 'circular speed near ground, 3 digits' },
    { v: 7.7, calc: () => Math.sqrt(3.986e14 / 6.771e6) / 1000, note: 'ISS speed km/s' },
    { v: 7672, approx: true, calc: () => Math.sqrt(3.986e14 / 6.771e6), note: 'ISS speed m/s' },
    { v: 5545, calc: () => 2 * Math.PI * 6.771e6 / Math.sqrt(3.986e14 / 6.771e6), note: 'ISS period s' },
    { v: 92, calc: () => 2 * Math.PI * 6.771e6 / Math.sqrt(3.986e14 / 6.771e6) / 60, note: 'ISS period min' },
    { v: 11.2, calc: () => Math.SQRT2 * Math.sqrt(3.986e14 / 6.371e6) / 1000, note: 'escape speed km/s' },
    { v: 1.414, calc: () => Math.SQRT2, note: 'sqrt 2' },
    { v: 5.97, calc: () => 9.82 * Math.pow(6.371e6, 2) / 6.674e-11 / 1e24, note: 'Earth mass from g (1e24 kg)' },
    { v: 2.0, calc: () => 6.674e-11 * 5.97e24 * 7.35e22 / Math.pow(3.84e8, 2) / 1e20, note: 'Earth-Moon force (1e20 N)' },
    { v: 3.3, calc: () => 6.674e-11 * 70 * 70 / 1e-7, note: 'force between two people (1e-7 N)' },
    { v: 3.986, calc: () => 3.986e14 / 1e14, note: 'GM (1e14 m^3/s^2)' },
    { v: 4.91, calc: () => 9.82 / 2, note: 'quiz 2 wrong option (1/r)' },
    { v: 19.6, calc: () => 9.82 * 2, note: 'quiz 2 wrong option' },
    { v: 39.3, calc: () => 9.82 * 4, note: 'quiz 2 wrong option' },
    { v: 3.95, calc: () => Math.sqrt(3.986e14 / (4 * 6.371e6)) / 1000, note: 'quiz 3 circular speed at 4 R' },
    { v: 1.98, calc: () => 7.91 / 4, note: 'quiz 3 wrong option' },
    { v: 15.8, calc: () => 7.91 * 2, note: 'quiz 3 wrong option' }
  ]
});
