/* M-C06 · Wissen: Energieerhaltung / 能量守恒 / Conservation of energy */
Lab.deep({
  id: 'M-C06',
  lead: {
    de: 'Energie geht nie verloren und entsteht nie aus dem Nichts – sie wechselt nur die Form. Beim Pendel wird [[lageenergie]] in [[bewegungsenergie]] umgewandelt und wieder zurück. Ohne Reibung bleibt die Summe gleich (**E<sub>pot</sub> + E<sub>kin</sub> = konstant**), mit Reibung wird ein Teil zu [[innere_energie]]: Die Gesamtenergie bleibt trotzdem erhalten ([[energieerhaltung]]).',
    zh: '能量既不会消失，也不会凭空产生——它只是改变形式。单摆摆动时，[[lageenergie]]转化为[[bewegungsenergie]]，又转化回来。没有摩擦时两者之和保持不变（**E<sub>pot</sub> + E<sub>kin</sub> = 常量**）；有摩擦时，一部分变成[[innere_energie]]：总能量仍然守恒（[[energieerhaltung]]）。',
    en: 'Energy is never lost and never appears out of nothing – it only changes form. In a pendulum, [[lageenergie]] is converted into [[bewegungsenergie]] and back. Without friction the sum stays the same (**E<sub>pot</sub> + E<sub>kin</sub> = constant**); with friction part of it becomes [[innere_energie]]: the total energy is still conserved ([[energieerhaltung]]).'
  },
  seen: {
    de: `Du hattest ein Fadenpendel: eine Stahlkugel (260 g, d = 4 cm), 1 m von der Aufhängung bis zur Kugelmitte. Angehoben auf **h = 20 cm** hat sie oben die Lageenergie E<sub>pot</sub> = 0,26 kg · 9,81 N/kg · 0,20 m ≈ 0,51 J = **510 mJ** (blauer Balken).

Nach dem Loslassen schwingt die Kugel hinunter. Der blaue Balken schrumpft, der Balken für die Bewegungsenergie wächst – der graue Balken, die Summe, bleibt bei 510 mJ. Am tiefsten Punkt ist alles Bewegungsenergie, an den Umkehrpunkten alles Lageenergie. Auf der anderen Seite steigt die Kugel genau bis zur markierten Starthöhe.

An der Lichtschranke unten hast du die Geschwindigkeit gemessen: Die Kugel (d = 4 cm) unterbricht den Strahl für Δt, also v = d / Δt. Das sind deine Messungen:

<table><tr><th>Start</th><th>E<sub>pot</sub> oben</th><th>v unten</th></tr><tr><td>h = 10 cm</td><td>255 mJ</td><td>1,40 m/s</td></tr><tr><td>h = 20 cm</td><td>510 mJ</td><td>1,98 m/s (Δt = 0,0202 s)</td></tr><tr><td>h = 40 cm</td><td>1020 mJ</td><td>2,80 m/s</td></tr></table>

Viermal so hoch, aber nur doppelte Geschwindigkeit. Die Holzkugel (20 g) erreichte bei h = 20 cm dieselben 1,98 m/s – obwohl sie nur 39 mJ Energie hat. Mit Stift 50 cm unter der Aufhängung schwang die Kugel rechts auf dem kleineren Kreis steiler hoch, aber wieder genau bis zur Starthöhe. Mit eingeschalteter Reibung wurden die Ausschläge kleiner; der rote Balken (die entstandene innere Energie) wuchs, die Summe blieb 510 mJ.`,
    zh: `你用的是一个单摆：钢球（260 g，d = 4 cm），从悬点到球心 1 m。拉高 **h = 20 cm** 时，它在顶端的势能是 E<sub>pot</sub> = 0.26 kg × 9.81 N/kg × 0.20 m ≈ 0.51 J = **510 mJ**（蓝色柱子）。

松开后小球向下摆。蓝色柱子变短，动能的柱子变长——灰色柱子（两者之和）始终是 510 mJ。在最低点全部是动能，在转折点全部是势能。在另一侧，小球正好升到标记的释放高度。

在下方的光电门处你测了速度：小球（d = 4 cm）挡住光线的时间是 Δt，所以 v = d / Δt。你的测量结果如下：

<table><tr><th>起点</th><th>顶端 E<sub>pot</sub></th><th>底端 v</th></tr><tr><td>h = 10 cm</td><td>255 mJ</td><td>1.40 m/s</td></tr><tr><td>h = 20 cm</td><td>510 mJ</td><td>1.98 m/s（Δt = 0.0202 s）</td></tr><tr><td>h = 40 cm</td><td>1020 mJ</td><td>2.80 m/s</td></tr></table>

高度变成四倍，速度却只变成两倍。木球（20 g）在 h = 20 cm 时同样是 1.98 m/s——尽管它只有 39 mJ 的能量。在悬点下方 50 cm 处插上钉子后，小球在右侧沿较小的圆弧更陡地上升，但仍然正好到达释放高度。打开摩擦后，摆幅越来越小；红色柱子（产生的内能）变长，总和仍是 510 mJ。`,
    en: `You had a thread pendulum: a steel ball (260 g, d = 4 cm), 1 m from the pivot to the centre of the ball. Raised by **h = 20 cm** it has the potential energy E<sub>pot</sub> = 0.26 kg · 9.81 N/kg · 0.20 m ≈ 0.51 J = **510 mJ** at the top (blue bar).

After release the ball swings down. The blue bar shrinks, the bar for kinetic energy grows – the grey bar, the sum, stays at 510 mJ. At the lowest point it is all kinetic energy, at the turning points all potential energy. On the other side the ball rises exactly to the marked release height.

At the light gate below you measured the speed: the ball (d = 4 cm) interrupts the beam for Δt, so v = d / Δt. These are your measurements:

<table><tr><th>Start</th><th>E<sub>pot</sub> at the top</th><th>v at the bottom</th></tr><tr><td>h = 10 cm</td><td>255 mJ</td><td>1.40 m/s</td></tr><tr><td>h = 20 cm</td><td>510 mJ</td><td>1.98 m/s (Δt = 0.0202 s)</td></tr><tr><td>h = 40 cm</td><td>1020 mJ</td><td>2.80 m/s</td></tr></table>

Four times as high, but only twice the speed. The wooden ball (20 g) reached the same 1.98 m/s at h = 20 cm – although it has only 39 mJ of energy. With a pin 50 cm below the pivot the ball rose more steeply on the smaller circle on the right, but again exactly to the release height. With friction switched on the swings got smaller; the red bar (the internal energy produced) grew, the sum stayed 510 mJ.`
  },
  why: {
    de: `Beim Hochheben musst du gegen die Schwerkraft arbeiten, und diese Arbeit steckt danach als Lageenergie in der Kugel. Lässt du los, zieht die Schwerkraft die Kugel nach unten und beschleunigt sie: Die gespeicherte Energie wird zu Bewegung. Unten kann die Kugel diese Bewegung wieder gegen die Schwerkraft „einsetzen“ und steigt hoch – bis alle Bewegungsenergie wieder Lageenergie ist.

Deshalb kommt es nur auf den **Höhenunterschied** an, nicht auf den Weg. Der Stift ändert den Kreis, aber nicht die Energie – also auch nicht die Höhe, bei der die Bewegungsenergie wieder null ist. Ebenso ist die Masse egal: In m · g · h = ½ · m · v² steht m auf beiden Seiten, sie kürzt sich heraus. Stahl- und Holzkugel haben darum unten dieselbe Geschwindigkeit, nur die Energie ist verschieden.

Weil v im Quadrat in E<sub>kin</sub> eingeht, gilt: Vierfache Höhe heißt vierfache Energie, aber nur doppelte Geschwindigkeit.

Mit Reibung ist es ein Tauschgeschäft mit der Umgebung: Ein Teil der Energie wird bei jeder Schwingung zu innerer Energie von Luft und Aufhängung, die ein klein wenig wärmer werden. Diese Energie lässt sich nicht mehr für die Schwingung nutzen – aber sie ist nicht weg. Rechnet man sie mit, stimmt die Bilanz wieder.`,
    zh: `把球举起来时，你必须克服重力做功，这份功之后就以势能的形式存在小球里。松手后，重力把小球向下拉并使它加速：储存的能量变成了运动。到了下方，小球又能用这份运动去对抗重力，向上摆——直到全部动能重新变成势能。

所以只有**高度差**起作用，路径不起作用。钉子改变了圆弧，却没有改变能量——因此动能重新变为零的高度也不变。质量同样无关紧要：在 m · g · h = ½ · m · v² 中，两边都有 m，可以约去。因此钢球和木球在下方的速度相同，只有能量不同。

因为 v 是以平方形式进入 E<sub>kin</sub> 的，所以高度变成四倍，能量变成四倍，而速度只变成两倍。

有摩擦时，是与周围环境的“能量交换”：每摆一次，一部分能量变成空气和悬点的内能，它们会稍微变热。这部分能量不能再用于摆动——但它并没有消失。把它算进去，账目又平衡了。`,
    en: `When you lift the ball you must do work against gravity, and afterwards this work is stored in the ball as potential energy. When you let go, gravity pulls the ball down and speeds it up: the stored energy becomes motion. At the bottom the ball can "spend" this motion against gravity again and rises – until all the kinetic energy is potential energy once more.

That is why only the **height difference** counts, not the path. The pin changes the circle but not the energy – so not the height at which the kinetic energy is zero again either. The mass does not matter either: in m · g · h = ½ · m · v² the m is on both sides and cancels. So the steel and the wooden ball have the same speed at the bottom; only their energy differs.

Because v enters E<sub>kin</sub> squared, four times the height means four times the energy but only twice the speed.

With friction it is an exchange with the surroundings: with each swing some of the energy becomes internal energy of the air and the pivot, which get a tiny bit warmer. This energy can no longer be used for the swinging – but it is not gone. Count it in and the books balance again.`
  },
  formula: {
    intro: {
      de: 'Zwei Energieformen und eine Folgerung: Ohne Reibung ist die Summe aus Lage- und Bewegungsenergie zu jedem Zeitpunkt gleich. Setzt man die Lageenergie oben gleich der Bewegungsenergie unten, kann man die Geschwindigkeit ausrechnen.',
      zh: '两种能量形式和一个推论：没有摩擦时，势能与动能之和在任何时刻都相同。把顶端的势能等于底端的动能，就可以算出速度。',
      en: 'Two forms of energy and one consequence: without friction the sum of potential and kinetic energy is the same at every moment. Setting the potential energy at the top equal to the kinetic energy at the bottom lets you calculate the speed.'
    },
    eq: 'E_pot = m · g · h;  E_kin = ½ · m · v²;  v = √(2 · g · h)',
    read: {
      de: 'Lageenergie gleich Masse mal Ortsfaktor mal Höhe. Bewegungsenergie gleich ein Halb mal Masse mal Geschwindigkeit zum Quadrat. Geschwindigkeit gleich Wurzel aus 2 mal g mal h.',
      zh: '势能等于质量乘重力加速度 g 再乘高度。动能等于二分之一乘质量乘速度的平方。速度等于 2 乘 g 乘 h 的平方根。',
      en: 'potential energy equals mass times g times height. Kinetic energy equals one half times mass times speed squared. Speed equals the square root of 2 times g times h.'
    },
    symbols: [
      ['E_pot', { de: 'Lageenergie in Joule (J) bzw. Millijoule (mJ); 1 J = 1000 mJ', zh: '势能，单位焦耳（J）或毫焦（mJ）；1 J = 1000 mJ', en: 'potential energy in joules (J) or millijoules (mJ); 1 J = 1000 mJ' }],
      ['E_kin', { de: 'Bewegungsenergie in Joule (J)', zh: '动能，单位焦耳（J）', en: 'kinetic energy in joules (J)' }],
      ['m', { de: 'Masse in Kilogramm (kg)', zh: '质量，单位千克（kg）', en: 'mass in kilograms (kg)' }],
      ['g', { de: 'Ortsfaktor, 9,81 N/kg (= 9,81 m/s²)', zh: '重力加速度，9.81 N/kg（= 9.81 m/s²）', en: 'gravitational field strength, 9.81 N/kg (= 9.81 m/s²)' }],
      ['h', { de: 'Höhe über dem tiefsten Punkt in Metern (m)', zh: '高于最低点的高度，单位米（m）', en: 'height above the lowest point in metres (m)' }],
      ['v', { de: 'Geschwindigkeit in m/s', zh: '速度，单位 m/s', en: 'speed in m/s' }]
    ],
    example: {
      de: `Stahlkugel, h = 40 cm = 0,40 m: E<sub>pot</sub> = 0,26 kg · 9,81 N/kg · 0,40 m ≈ **1,02 J**.

Gleichsetzen: m · g · h = ½ · m · v². Die Masse kürzt sich: v² = 2 · g · h = 2 · 9,81 m/s² · 0,40 m ≈ 7,85 m²/s², also v ≈ **2,80 m/s** – genau der Wert der Lichtschranke.

Probe mit der Bewegungsenergie: ½ · 0,26 kg · (2,80 m/s)² ≈ 1,02 J. ✓

Bei h = 10 cm: v = √(2 · 9,81 · 0,10) m/s ≈ 1,40 m/s. Die Höhe ist ¼ so groß, die Geschwindigkeit nur halb so groß.`,
      zh: `钢球，h = 40 cm = 0.40 m：E<sub>pot</sub> = 0.26 kg × 9.81 N/kg × 0.40 m ≈ **1.02 J**。

令二者相等：m · g · h = ½ · m · v²。质量约去：v² = 2 · g · h = 2 × 9.81 m/s² × 0.40 m ≈ 7.85 m²/s²，所以 v ≈ **2.80 m/s**——正是光电门测到的值。

用动能检验：½ × 0.26 kg × (2.80 m/s)² ≈ 1.02 J。✓

h = 10 cm 时：v = √(2 × 9.81 × 0.10) m/s ≈ 1.40 m/s。高度是它的 ¼，速度只有它的一半。`,
      en: `Steel ball, h = 40 cm = 0.40 m: E<sub>pot</sub> = 0.26 kg · 9.81 N/kg · 0.40 m ≈ **1.02 J**.

Set equal: m · g · h = ½ · m · v². The mass cancels: v² = 2 · g · h = 2 · 9.81 m/s² · 0.40 m ≈ 7.85 m²/s², so v ≈ **2.80 m/s** – exactly the light gate value.

Check with the kinetic energy: ½ · 0.26 kg · (2.80 m/s)² ≈ 1.02 J. ✓

At h = 10 cm: v = √(2 · 9.81 · 0.10) m/s ≈ 1.40 m/s. The height is ¼ as large, the speed only half as large.`
    },
    deeper: {
      de: 'Das Ergebnis v = √(2 · g · h) ist dasselbe wie beim freien Fall aus der Höhe h. Das Pendel zwingt die Kugel nur auf eine Kreisbahn, die Fadenkraft steht dabei immer senkrecht zur Bewegung und ändert die Energie nicht. Darum zählt nur die Höhe.',
      zh: '结果 v = √(2 · g · h) 与从高度 h 自由下落的结果相同。单摆只是迫使小球沿圆弧运动，而线的拉力始终垂直于运动方向，不改变能量。所以只有高度起作用。',
      en: 'The result v = √(2 · g · h) is the same as for free fall from height h. The pendulum merely forces the ball onto a circular path; the thread force is always perpendicular to the motion and does not change the energy. So only the height counts.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die schwere Stahlkugel ist unten schneller als die leichte Holzkugel.“', zh: '“重的钢球在下方比轻的木球更快。”', en: '"The heavy steel ball is faster at the bottom than the light wooden ball."' },
      fix: {
        de: 'Beide starten aus h = 20 cm und haben unten 1,98 m/s. Die schwere Kugel hat mehr Lageenergie (510 mJ gegen 39 mJ), muss aber auch mehr Masse in Bewegung bringen – die Masse kürzt sich in v = √(2 · g · h) heraus.',
        zh: '两个球都从 h = 20 cm 出发，下方都是 1.98 m/s。重球的势能更大（510 mJ 对 39 mJ），但也要带动更大的质量——在 v = √(2 · g · h) 中质量约去了。',
        en: 'Both start at h = 20 cm and have 1.98 m/s at the bottom. The heavy ball has more potential energy (510 mJ against 39 mJ), but also has more mass to set moving – the mass cancels in v = √(2 · g · h).'
      }
    },
    {
      claim: { de: '„Durch die Reibung geht Energie verloren.“', zh: '“摩擦使能量消失了。”', en: '"Friction makes energy disappear."' },
      fix: {
        de: 'Nutzbare Bewegungs- und Lageenergie nimmt ab, die Gesamtenergie nicht: Sie steckt jetzt als innere Energie in der Luft und der Aufhängung, die ein wenig wärmer sind. Im Experiment bleibt die Summe aller Balken bei 510 mJ.',
        zh: '可用的动能和势能减少了，但总能量没有减少：它现在以内能的形式存在于稍微变热的空气和悬点中。在实验中，所有柱子的总和始终是 510 mJ。',
        en: 'The usable kinetic and potential energy decreases, the total energy does not: it is now internal energy in the air and the pivot, which are slightly warmer. In the experiment the sum of all bars stays 510 mJ.'
      }
    },
    {
      claim: { de: '„Doppelte Geschwindigkeit, doppelte Bewegungsenergie.“', zh: '“速度加倍，动能也加倍。”', en: '"Twice the speed, twice the kinetic energy."' },
      fix: {
        de: 'In E<sub>kin</sub> = ½ · m · v² steht v im Quadrat: Doppelte Geschwindigkeit ergibt 2² = 4-fache Bewegungsenergie. Umgekehrt braucht doppelte Geschwindigkeit die vierfache Fallhöhe (10 cm → 40 cm).',
        zh: '在 E<sub>kin</sub> = ½ · m · v² 中，v 是平方：速度加倍，动能变为 2² = 4 倍。反过来，速度加倍需要四倍的下落高度（10 cm → 40 cm）。',
        en: 'In E<sub>kin</sub> = ½ · m · v² the v is squared: twice the speed gives 2² = 4 times the kinetic energy. Conversely, twice the speed needs four times the drop height (10 cm → 40 cm).'
      }
    },
    {
      claim: { de: '„Mit dem Stift ist der Faden kürzer, also schwingt die Kugel weniger hoch.“', zh: '“有钉子时线变短了，所以小球摆得没那么高。”', en: '"With the pin the thread is shorter, so the ball does not swing as high."' },
      fix: {
        de: 'Die Länge des Fadens bestimmt nur die Form der Bahn. Die erreichbare Höhe hängt von der Energie ab: Ohne Reibung steigt die Kugel, bis ihre ganze Bewegungsenergie wieder Lageenergie ist – genau bis zur Starthöhe.',
        zh: '线的长度只决定轨迹的形状。能达到的高度取决于能量：没有摩擦时，小球一直上升，直到全部动能重新变成势能——正好到释放高度。',
        en: 'The length of the thread only determines the shape of the path. The height reached depends on the energy: without friction the ball rises until all its kinetic energy is potential energy again – exactly the release height.'
      }
    }
  ],
  life: {
    de: `**Achterbahn:** Ein Wagen wird zuerst hochgezogen. Danach läuft er ohne eigenen Antrieb; ohne Reibung käme er nie höher als der Start, und mit Reibung bleibt er sogar etwas darunter. Darum ist der erste Hügel der höchste.

**Schaukel:** Wer nicht anschiebt oder Schwung holt, schwingt wegen der Reibung immer niedriger – wie dein Pendel mit eingeschalteter Reibung.

**Pumpspeicherkraftwerk:** Wasser wird mit überschüssigem Strom in einen hoch gelegenen See gepumpt und speichert dort Lageenergie. Fließt es wieder hinunter, treibt es Turbinen an: Lageenergie → Bewegungsenergie → elektrische Energie.

**Bremsen:** Die Bewegungsenergie eines Autos wird in den Bremsen zu innerer Energie. Weil E<sub>kin</sub> mit v² wächst, braucht ein doppelt so schnelles Auto die vierfache Energieabfuhr.

Die nächste Lektion setzt genau hier an: In **„Der Bungee-Sprung: Wie tief fällt man?“** rechnest du mit der Energieerhaltung aus, wie tief ein Springer fällt – dazu kommt die Energie des gedehnten Seils.`,
    zh: `**过山车：** 车厢先被拉到高处。之后它没有自己的动力；没有摩擦时它永远不会比起点更高，有摩擦时甚至会略低一点。所以第一个坡最高。

**秋千：** 如果不推也不借力，秋千因为摩擦会越摆越低——就像你打开摩擦的单摆。

**抽水蓄能电站：** 多余的电用来把水抽到高处的湖里，水在那里储存势能。水流回下方时推动涡轮：势能 → 动能 → 电能。

**刹车：** 汽车的动能在刹车处变成内能。因为 E<sub>kin</sub> 随 v² 增大，速度加倍的汽车需要散掉四倍的能量。

下一课正好接着这里：在**“蹦极：会落多深？”**中，你要用能量守恒算出跳跃者落多深——还要加上被拉长的绳子的能量。`,
    en: `**Roller coaster:** a car is first pulled up. After that it runs without a drive of its own; without friction it would never get higher than its start, and with friction it stays somewhat below. That is why the first hill is the highest.

**Swing:** if you do not push or pump, a swing gets lower and lower because of friction – like your pendulum with friction switched on.

**Pumped-storage power station:** surplus electricity pumps water up into a high lake, where it stores potential energy. Flowing down again it drives turbines: potential energy → kinetic energy → electrical energy.

**Braking:** a car's kinetic energy becomes internal energy in the brakes. Because E<sub>kin</sub> grows with v², a car going twice as fast needs four times the energy removed.

The next lesson picks up right here: in **"The bungee jump: how deep do you fall?"** you use conservation of energy to work out how deep a jumper falls – with the energy of the stretched rope added.`
  },
  quiz: [
    {
      q: { de: 'Die Stahlkugel wird nur 5 cm statt 20 cm hoch gehoben und ohne Reibung losgelassen. Wie schnell ist sie unten?', zh: '钢球只被拉高 5 cm 而不是 20 cm，并在无摩擦的情况下释放。它在下方的速度是多少？', en: 'The steel ball is raised only 5 cm instead of 20 cm and released without friction. How fast is it at the bottom?' },
      options: [
        { de: 'etwa 1,0 m/s', zh: '约 1.0 m/s', en: 'about 1.0 m/s' },
        { de: 'etwa 0,5 m/s', zh: '约 0.5 m/s', en: 'about 0.5 m/s' },
        { de: 'etwa 1,98 m/s', zh: '约 1.98 m/s', en: 'about 1.98 m/s' },
        { de: 'etwa 0,25 m/s', zh: '约 0.25 m/s', en: 'about 0.25 m/s' }
      ],
      answer: 0,
      explain: { de: 'v = √(2 · 9,81 m/s² · 0,05 m) ≈ 0,99 m/s ≈ 1,0 m/s. Ein Viertel der Höhe ergibt die halbe Geschwindigkeit: 1,98 m/s / 2 ≈ 1,0 m/s.', zh: 'v = √(2 × 9.81 m/s² × 0.05 m) ≈ 0.99 m/s ≈ 1.0 m/s。高度是 ¼，速度是一半：1.98 m/s ÷ 2 ≈ 1.0 m/s。', en: 'v = √(2 · 9.81 m/s² · 0.05 m) ≈ 0.99 m/s ≈ 1.0 m/s. A quarter of the height gives half the speed: 1.98 m/s / 2 ≈ 1.0 m/s.' }
    },
    {
      q: { de: 'Ein reibungsfreies Pendel wird aus 20 cm Höhe losgelassen. Der Faden ist 1 m lang. Auf der Gegenseite steckt 50 cm unter der Aufhängung ein Stift, um den sich der Faden wickelt. Bis zu welcher Höhe steigt die Kugel dort?', zh: '一个无摩擦的单摆从 20 cm 高处释放。线长 1 m。在对侧、悬点下方 50 cm 处有一颗钉子，线会绕在上面。小球在那里能升到多高？', en: 'A frictionless pendulum is released from a height of 20 cm. The thread is 1 m long. On the other side a pin sits 50 cm below the pivot and the thread wraps around it. How high does the ball rise there?' },
      options: [
        { de: '20 cm – genau die Starthöhe', zh: '20 cm——正好是释放高度', en: '20 cm – exactly the release height' },
        { de: 'weniger als 20 cm', zh: '低于 20 cm', en: 'less than 20 cm' },
        { de: 'mehr als 20 cm', zh: '高于 20 cm', en: 'more than 20 cm' }
      ],
      answer: 0,
      explain: { de: 'Ohne Reibung bleibt die Summe aus E<sub>pot</sub> und E<sub>kin</sub> gleich. Die Kugel steigt, bis E<sub>kin</sub> null ist; dann ist die ganze Energie wieder E<sub>pot</sub> – das gilt für 20 cm, unabhängig vom Kreis.', zh: '没有摩擦时，E<sub>pot</sub> 与 E<sub>kin</sub> 之和不变。小球一直上升到 E<sub>kin</sub> 为零，这时全部能量又成了 E<sub>pot</sub>——对应 20 cm，与圆弧无关。', en: 'Without friction the sum of E<sub>pot</sub> and E<sub>kin</sub> stays the same. The ball rises until E<sub>kin</sub> is zero; then all the energy is E<sub>pot</sub> again – that is 20 cm, whatever the circle.' }
    },
    {
      q: { de: 'Ein Wagen der Masse 0,5 kg rollt mit 3 m/s. Wie groß ist seine Bewegungsenergie?', zh: '质量为 0.5 kg 的小车以 3 m/s 滚动。它的动能是多少？', en: 'A cart of mass 0.5 kg rolls at 3 m/s. What is its kinetic energy?' },
      options: [
        { de: '2,25 J', zh: '2.25 J', en: '2.25 J' },
        { de: '4,5 J', zh: '4.5 J', en: '4.5 J' },
        { de: '1,5 J', zh: '1.5 J', en: '1.5 J' },
        { de: '0,75 J', zh: '0.75 J', en: '0.75 J' }
      ],
      answer: 0,
      explain: { de: 'E<sub>kin</sub> = ½ · m · v² = ½ · 0,5 kg · (3 m/s)² = 2,25 J. 4,5 J entsteht, wenn man den Faktor ½ vergisst; 1,5 J, wenn man v nicht quadriert.', zh: 'E<sub>kin</sub> = ½ · m · v² = ½ × 0.5 kg × (3 m/s)² = 2.25 J。忘了系数 ½ 会得到 4.5 J；忘了对 v 平方会得到 1.5 J。', en: 'E<sub>kin</sub> = ½ · m · v² = ½ · 0.5 kg · (3 m/s)² = 2.25 J. 4.5 J comes from forgetting the factor ½; 1.5 J from not squaring v.' }
    }
  ],
  ledger: [
    { v: 0.51, calc: () => 0.26 * 9.81 * 0.2, note: 'Epot steel h=20 cm in J' },
    { v: 510, calc: () => 0.26 * 9.81 * 0.2 * 1000, note: 'Epot steel h=20 cm in mJ' },
    { v: 255, calc: () => 0.26 * 9.81 * 0.1 * 1000, note: 'Epot h=10 cm in mJ' },
    { v: 1020, calc: () => 0.26 * 9.81 * 0.4 * 1000, note: 'Epot h=40 cm in mJ' },
    { v: 1.02, calc: () => 0.26 * 9.81 * 0.4, note: 'Epot h=40 cm in J' },
    { v: 1.4, calc: () => Math.sqrt(2 * 9.81 * 0.1), note: 'v at h=10 cm' },
    { v: 1.98, calc: () => Math.sqrt(2 * 9.81 * 0.2), note: 'v at h=20 cm' },
    { v: 2.8, calc: () => Math.sqrt(2 * 9.81 * 0.4), note: 'v at h=40 cm' },
    { v: 0.0202, calc: () => 0.04 / Math.sqrt(2 * 9.81 * 0.2), note: 'light gate time in s' },
    { v: 39, calc: () => 0.02 * 9.81 * 0.2 * 1000, note: 'Epot wood h=20 cm in mJ' },
    { v: 7.85, calc: () => 2 * 9.81 * 0.4, note: 'v^2 at h=40 cm' },
    { v: 0.99, calc: () => Math.sqrt(2 * 9.81 * 0.05), note: 'quiz 1: v at 5 cm' },
    { v: 1.0, calc: () => Math.sqrt(2 * 9.81 * 0.05), approx: true, note: 'quiz 1: v at 5 cm rounded' },
    { v: 2.25, calc: () => 0.5 * 0.5 * 9, note: 'quiz 3: Ekin' },
    { v: 4.5, calc: () => 0.5 * 9, note: 'quiz 3: without 1/2' },
    { v: 1.5, calc: () => 0.5 * 3, note: 'quiz 3: v not squared' },
    { v: 4, calc: () => 2 * 2, note: 'twice speed -> 4x Ekin' }
  ]
});
