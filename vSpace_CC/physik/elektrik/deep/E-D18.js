/* E-D18 · Wissen: Magnetische Flasche: Strahlungsgürtel und Polarlicht / 磁瓶：辐射带与极光 / Magnetic bottle: radiation belts and aurora */
Lab.deep({
  id: 'E-D18',
  lead: {
    de: 'Ein geladenes Teilchen, das schräg zu den Feldlinien fliegt, windet sich als Schraubenlinie um eine Feldlinie. Wo die Feldlinien zusammenrücken, wird es wie von einem **magnetischen Spiegel** reflektiert. Zwei Spiegel bilden eine [[magnetische_flasche|magnetische Flasche]]: Im Erdfeld sind darin die Van-Allen-Gürtel gefangen. Wer zu flach fliegt, taucht in die Atmosphäre ein – das ist Polarlicht.',
    zh: '斜着穿过磁感线的带电粒子，会沿螺旋线缠绕在一条磁感线上。在磁感线靠拢的地方，它被一面**磁镜**反射。两面磁镜构成[[magnetische_flasche]]：地磁场中的范艾伦带就困在其中。飞得太“平”的粒子会冲进大气层——这就是极光。',
    en: 'A charged particle that flies at a slant to the field lines winds around a field line in a helix. Where the field lines crowd together it is reflected as if by a **magnetic mirror**. Two mirrors form a [[magnetische_flasche|magnetic bottle]]: in the Earth’s field the Van Allen belts are trapped in it. A particle that flies too flat dives into the atmosphere – that is aurora.'
  },
  seen: {
    de: `Im Labor lief ein Proton auf der Feldlinie, die den Äquator in 4 Erdradien Abstand kreuzt und bei 60° Breite auf die Erdoberfläche trifft. Der Winkel α ist der Winkel zwischen der Bahn und der Feldlinie am Äquator. Die Anzeige nennt zwei Werte: die Breite der **Umkehrpunkte** und das Verhältnis, um das das Feld dort stärker ist als am Äquator.

<table><tr><th>α am Äquator</th><th>Umkehrpunkte bei</th><th>Feld dort</th></tr><tr><td>45°</td><td>23° Breite</td><td>2-mal so stark</td></tr><tr><td>20°</td><td>41° Breite</td><td>8,5-mal so stark</td></tr><tr><td>3°</td><td>keiner</td><td>selbst am Boden zu schwach, Bahn endet bei 60°</td></tr></table>

Bei 45° kehrte das Proton schon früh um und pendelte zwischen Nord und Süd. Bei 20° drang es tiefer ins starke Feld ein. Am Erdboden (60° Breite) ist das Feld auf dieser Feldlinie 115-mal so stark wie am Äquator. Ab etwa 5° und weniger (genauer 5,3°) hätte das Proton also erst unterhalb des Bodens umkehren können: Es stürzte in die Atmosphäre.

Zuletzt hast du ein Elektron gewählt. Es lief in die entgegengesetzte Richtung um die Feldlinie, und es driftete nach Osten statt nach Westen.`,
    zh: `实验中，一个质子沿着在距地心 4 个地球半径处穿过赤道、并在纬度 60° 处到达地面的那条磁感线运动。角度 α 是轨道与赤道处磁感线的夹角。读数给出两个值：**反射点**的纬度，以及那里的磁场是赤道处的多少倍。

<table><tr><th>赤道处的 α</th><th>反射点纬度</th><th>那里的磁场</th></tr><tr><td>45°</td><td>23°</td><td>2 倍</td></tr><tr><td>20°</td><td>41°</td><td>8.5 倍</td></tr><tr><td>3°</td><td>没有</td><td>即使在地面也不够强，轨道在 60° 处终止</td></tr></table>

45° 时，质子很早就折返，在北、南之间来回振荡。20° 时，它深入更强的磁场。在地面（纬度 60°），这条磁感线上的磁场是赤道处的 115 倍。所以角度约为 5° 及更小（准确说是 5.3°）时，质子要到地面以下才能折返：它冲进了大气层。

最后你选了电子。它绕磁感线的转向相反，并且向东而不是向西漂移。`,
    en: `In the lab a proton ran along the field line that crosses the equator at 4 Earth radii and meets the Earth’s surface at 60° latitude. The angle α is the angle between the path and the field line at the equator. The display gives two values: the latitude of the **mirror points** and how many times stronger the field is there than at the equator.

<table><tr><th>α at the equator</th><th>mirror points at</th><th>field there</th></tr><tr><td>45°</td><td>23° latitude</td><td>2 times as strong</td></tr><tr><td>20°</td><td>41° latitude</td><td>8.5 times as strong</td></tr><tr><td>3°</td><td>none</td><td>too weak even at the ground, path ends at 60°</td></tr></table>

At 45° the proton turned round early and swung between north and south. At 20° it penetrated deeper into the strong field. At the ground (60° latitude) the field on this line is 115 times as strong as at the equator. From about 5° and below (more precisely 5.3°) the proton could therefore only have turned round below the ground: it plunged into the atmosphere.

Finally you chose an electron. It circled the field line the other way round, and it drifted to the east instead of the west.`
  },
  why: {
    de: `**Die Schraube.** Die [[lorentzkraft|Lorentzkraft]] steht senkrecht auf der Geschwindigkeit, sie ändert nur die Richtung, nie den Betrag. Die Geschwindigkeit zerlegen wir in eine Komponente quer zum Feld (v⊥) und eine längs des Feldes (v∥). Quer zum Feld entsteht ein Kreis, längs des Feldes bleibt die Bewegung gleichförmig: zusammen eine Schraubenlinie. Der Radius des Kreises ist r = m · v⊥ / (q · B). Im stärkeren Feld ist er kleiner.

**Der Spiegel.** Zum Pol hin laufen die Feldlinien zusammen. Dort hat die Lorentzkraft auf dem Kreis eine kleine Komponente gegen die Laufrichtung längs des Feldes. Sie bremst v∥ ab. Weil die Lorentzkraft keine Arbeit verrichtet, bleibt die gesamte kinetische Energie gleich: Was v∥ verliert, gewinnt v⊥. Die Kreisbewegung wird schneller, die Längsbewegung langsamer. Wird v∥ null, ist die gesamte Geschwindigkeit eine reine Kreisbewegung. Dann kehrt die Längsbewegung ihre Richtung um: der **Umkehrpunkt**.

**Der Winkel entscheidet.** Beim Wandern längs der Feldlinie bleibt die Größe sin²α / B konstant, wobei α der Winkel zwischen Geschwindigkeit und Feldlinie ist. Am Äquator ist α der Anfangswinkel. Am Umkehrpunkt ist α = 90°, also sin²α = 1. Daraus folgt die Umkehrbedingung des Formelkastens. Ein flacher Winkel bedeutet einen kleinen Anteil von v⊥ und damit ein großes nötiges B-Verhältnis: Das Teilchen dringt tief ein. Reicht das Feld am Erdboden nicht, bleibt die Umkehr aus.

**Gürtel, Drift, Ringstrom.** Zwei Spiegel an den Enden einer Feldlinie fangen ein Teilchen: Es pendelt zwischen Nord und Süd. Das Erdfeld ist außerdem nach außen schwächer, und die Feldlinien sind gekrümmt. Dadurch driftet jedes Teilchen langsam um die Erde, Protonen nach Westen, Elektronen nach Osten. Die Ladungen bewegen sich also entgegengesetzt, ihre Ströme addieren sich zu einem **Ringstrom** um die Erde.

**Polarlicht.** Teilchen, die zu flach fliegen, haben einen Umkehrpunkt unterhalb der Oberfläche. Sie liegen im **Verlustkegel**. Sie laufen die Feldlinie entlang in die Hochatmosphäre, stoßen dort mit Atomen und Molekülen zusammen und regen sie zum Leuchten an. Die Teilchen folgen der Feldlinie, und Feldlinien tauchen nur in hohen Breiten in die Atmosphäre ein (die Feldlinie des Experiments bei 60°). Am Äquator verlaufen sie waagerecht. Deshalb bildet das Leuchten einen Ring um den Magnetpol. Aus den Gürteln „reflektiert“ wird dabei nichts: Polarlicht entsteht genau aus den Teilchen, die der Spiegel nicht zurückwirft.`,
    zh: `**螺旋。** [[lorentzkraft]]垂直于速度，只改变方向，不改变大小。我们把速度分解为垂直于磁场的分量 v⊥ 和沿磁场的分量 v∥。垂直于磁场的运动是圆周，沿磁场的运动保持匀速：合起来就是螺旋线。圆的半径是 r = m · v⊥ / (q · B)。磁场越强，半径越小。

**磁镜。** 朝极地方向，磁感线汇聚。那里圆周上的洛伦兹力有一个与沿磁场运动方向相反的小分量，它使 v∥ 减小。由于洛伦兹力不做功，总动能保持不变：v∥ 失去的，v⊥ 得到。圆周运动变快，纵向运动变慢。v∥ 为零时，整个速度都是纯圆周运动。随后纵向运动反向：这就是**反射点**。

**角度起决定作用。** 随着 B 变化，量 sin²α / B 保持不变，其中 α 是速度与磁感线的夹角。在赤道，α 是初始角。在反射点 α = 90°，即 sin²α = 1。由此得到公式框中的折返条件。角度越小，v⊥ 的比例越小，所需的 B 之比就越大：粒子深入得越远。如果地面处的磁场不够强，就没有折返。

**辐射带、漂移、环电流。** 一条磁感线两端的两面磁镜把粒子困住：它在北、南之间来回振荡。此外，地磁场向外变弱，磁感线又是弯曲的。因此每个粒子都缓慢地绕地球漂移，质子向西，电子向东。电荷反向运动，它们的电流叠加成一个环绕地球的**环电流**。

**极光。** 飞得太“平”的粒子，反射点在地面以下。它们位于**损失锥**中。它们沿磁感线进入高层大气，在那里与原子和分子碰撞，使它们发光。粒子沿磁感线运动，而磁感线只在高纬度才进入大气层（实验中的那条在纬度 60°），在赤道处磁感线是水平的。所以发光区形成围绕磁极的环。极光并不是由辐射带“反射”产生的：它恰恰来自磁镜无法反射回去的粒子。`,
    en: `**The helix.** The [[lorentzkraft|Lorentz force]] is perpendicular to the velocity: it changes only the direction, never the magnitude. We split the velocity into a component across the field (v⊥) and one along the field (v∥). Across the field a circle arises, along the field the motion stays uniform: together a helix. The radius of the circle is r = m · v⊥ / (q · B). In a stronger field it is smaller.

**The mirror.** Towards the pole the field lines converge. There the Lorentz force on the circle has a small component against the direction of motion along the field. It slows v∥. Because the Lorentz force does no work, the total kinetic energy stays the same: what v∥ loses, v⊥ gains. The circular motion becomes faster, the motion along the field slower. When v∥ reaches zero, the whole velocity is a pure circular motion. Then the motion along the field reverses: the **mirror point**.

**The angle decides.** As B changes, the quantity sin²α / B stays constant, where α is the angle between velocity and field line. At the equator α is the starting angle. At the mirror point α = 90°, so sin²α = 1. This gives the turning condition in the formula box. A small angle means a small share of v⊥ and therefore a large B ratio is needed: the particle penetrates deep. If the field at the ground is not strong enough, there is no turning.

**Belts, drift, ring current.** Two mirrors at the ends of a field line trap a particle: it swings between north and south. The Earth’s field also weakens outwards, and the field lines are curved. Because of this every particle drifts slowly around the Earth, protons to the west, electrons to the east. The charges move in opposite directions, so their currents add up to a **ring current** around the Earth.

**Aurora.** Particles that fly too flat have a mirror point below the surface. They lie in the **loss cone**. They run along the field line into the upper atmosphere, collide there with atoms and molecules and make them glow. The particles follow the field line, and field lines dip into the atmosphere only at high latitudes (the line of the experiment at 60°). At the equator they run horizontally. That is why the glow forms a ring around the magnetic pole. Nothing is "reflected" out of the belts here: aurora comes precisely from the particles that the mirror does not throw back.`
  },
  formula: {
    intro: {
      de: 'Aus der Erhaltung von sin²α / B folgt, wo ein Teilchen mit dem Äquatorwinkel α umkehrt. Für die Feldlinie des Experiments gilt außerdem B/B_Äq = √(1 + 3 sin²λ) / cos⁶λ mit der Breite λ.',
      zh: '由 sin²α / B 守恒可得，赤道角为 α 的粒子在哪里折返。对实验中的那条磁感线，另有 B/B_赤道 = √(1 + 3 sin²λ) / cos⁶λ，其中 λ 为纬度。',
      en: 'From the conservation of sin²α / B follows where a particle with equatorial angle α turns round. For the field line of the experiment there is also B/B_eq = √(1 + 3 sin²λ) / cos⁶λ with the latitude λ.'
    },
    eq: 'B / B_Äq = 1 / sin²α',
    read: {
      de: 'Das Verhältnis aus Feld am Umkehrpunkt und Feld am Äquator ist eins geteilt durch Sinus Quadrat des Äquatorwinkels.',
      zh: '反射点处的磁场与赤道处磁场之比，等于一除以赤道角的正弦的平方。',
      en: 'The ratio of the field at the mirror point to the field at the equator is one divided by the sine squared of the equatorial angle.'
    },
    symbols: [
      ['B', { de: 'Flussdichte am Umkehrpunkt in [[tesla|Tesla]] (T)', zh: '反射点处的磁感应强度，单位[[tesla]]（T）', en: 'flux density at the mirror point in [[tesla]] (T)' }],
      ['B_Äq', { de: 'Flussdichte am Äquator in Tesla (T), auf derselben Feldlinie', zh: '同一条磁感线上赤道处的磁感应强度，单位特斯拉（T）', en: 'flux density at the equator in tesla (T), on the same field line' }],
      ['α', { de: 'Winkel zwischen Bahn und Feldlinie am Äquator (Grad)', zh: '赤道处轨道与磁感线的夹角（度）', en: 'angle between path and field line at the equator (degrees)' }],
      ['λ', { de: 'geomagnetische Breite (Grad)', zh: '地磁纬度（度）', en: 'geomagnetic latitude (degrees)' }]
    ],
    example: {
      de: `α = 45°: sin²45° = 0,5, also B/B_Äq = 1/0,5 = 2. Im Experiment liegt der Umkehrpunkt dort, wo das Feld 2-mal so stark ist: bei 23° Breite.

α = 20°: sin²20° = 0,117, also B/B_Äq = 8,5. Das Feld muss 8,5-mal so stark werden: Das ist bei 41° Breite der Fall.

Erdboden bei 60° Breite: sin²60° = 0,75, √(1 + 3 · 0,75) = √3,25 = 1,80, cos⁶60° = 0,5⁶ = 1/64. Weil cos⁶λ im Nenner steht, ist Teilen durch 1/64 dasselbe wie Malnehmen mit 64: Der Abstand zum Erdmittelpunkt sinkt von 4 auf 1 Erdradius, und das Feld wächst dabei stark an. Also B/B_Äq = 1,80 · 64 ≈ 115. Der Grenzwinkel (Rand des Verlustkegels) folgt aus sin²α = 1/115 ≈ 0,0087, also α ≈ 5,3°. Wer flacher fliegt, erreicht die Atmosphäre.`,
      zh: `α = 45°：sin²45° = 0.5，所以 B/B_赤道 = 1/0.5 = 2。实验中反射点在磁场为 2 倍的地方：纬度 23°。

α = 20°：sin²20° = 0.117，所以 B/B_赤道 = 8.5。磁场必须增强到 8.5 倍：这在纬度 41° 处成立。

地面纬度 60°：sin²60° = 0.75，√(1 + 3 · 0.75) = √3.25 = 1.80，cos⁶60° = 0.5⁶ = 1/64。因为 cos⁶λ 在分母上，除以 1/64 就等于乘以 64：到地心的距离从 4 个地球半径减小到 1 个，磁场因此大幅增强。所以 B/B_赤道 = 1.80 · 64 ≈ 115。临界角（损失锥的边缘）由 sin²α = 1/115 ≈ 0.0087 得 α ≈ 5.3°。飞得比这更“平”的粒子会到达大气层。`,
      en: `α = 45°: sin²45° = 0.5, so B/B_eq = 1/0.5 = 2. In the experiment the mirror point lies where the field is 2 times as strong: at 23° latitude.

α = 20°: sin²20° = 0.117, so B/B_eq = 8.5. The field must become 8.5 times as strong: that is the case at 41° latitude.

Ground at 60° latitude: sin²60° = 0.75, √(1 + 3 · 0.75) = √3.25 = 1.80, cos⁶60° = 0.5⁶ = 1/64. Because cos⁶λ is in the denominator, dividing by 1/64 is the same as multiplying by 64: the distance from the Earth’s centre drops from 4 to 1 Earth radius, and the field grows strongly. So B/B_eq = 1.80 · 64 ≈ 115. The limiting angle (edge of the loss cone) follows from sin²α = 1/115 ≈ 0.0087, so α ≈ 5.3°. Whoever flies flatter reaches the atmosphere.`
    },
    deeper: {
      de: 'Warum bleibt sin²α / B konstant? Die Größe μ = m · v⊥² / (2B), das magnetische Moment der Kreisbahn, ist in einem sich langsam ändernden Feld näherungsweise erhalten. Mit v⊥ = v · sin α und konstantem v folgt sin²α / B = konstant. Das gilt nur, wenn sich B auf einer Kreisbahn kaum ändert, also für kleine Kreise im Vergleich zur Erde.',
      zh: '为什么 sin²α / B 保持不变？量 μ = m · v⊥² / (2B) 是圆轨道的磁矩，在缓慢变化的磁场中近似守恒。由 v⊥ = v · sin α 且 v 不变，得 sin²α / B = 常数。这只在 B 在圆周上几乎不变时成立，即与地球相比很小的圆。',
      en: 'Why does sin²α / B stay constant? The quantity μ = m · v⊥² / (2B), the magnetic moment of the circular orbit, is approximately conserved in a slowly changing field. With v⊥ = v · sin α and constant v, sin²α / B = constant follows. This holds only if B hardly changes over one circle, i.e. for circles that are small compared with the Earth.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Spiegel bremst das Magnetfeld das Teilchen ab, es verliert Energie.“', zh: '“在磁镜处磁场使粒子减速，它损失能量。”', en: '"At the mirror the magnetic field slows the particle down, it loses energy."' },
      fix: {
        de: 'Die Lorentzkraft verrichtet keine Arbeit. Der Betrag der Geschwindigkeit bleibt gleich. Nur die Verteilung ändert sich: Die Bewegung längs der Feldlinie wird zur Kreisbewegung, und am Umkehrpunkt ist die Geschwindigkeit rein quer zum Feld.',
        zh: '洛伦兹力不做功，速度的大小保持不变。变的只是分配：沿磁感线的运动转变为圆周运动，在反射点速度完全垂直于磁场。',
        en: 'The Lorentz force does no work. The magnitude of the velocity stays the same. Only the split changes: the motion along the field line turns into circular motion, and at the mirror point the velocity is purely across the field.'
      }
    },
    {
      claim: { de: '„Das Magnetfeld zieht die Teilchen zu den Polen und saugt sie in die Atmosphäre.“', zh: '“磁场把粒子拉向两极，吸进大气层。”', en: '"The magnetic field pulls the particles to the poles and sucks them into the atmosphere."' },
      fix: {
        de: 'Ein Magnetfeld zieht geladene Teilchen nicht an. Sie laufen längs der Feldlinie, weil die Lorentzkraft sie nur quer dazu ablenkt. Ob sie auf einer gegebenen Feldlinie die Atmosphäre erreichen, entscheidet ihr Winkel α.',
        zh: '磁场并不吸引带电粒子。它们沿磁感线运动，是因为洛伦兹力只在垂直方向上使它们偏转。在给定的磁感线上，能否到达大气层取决于它们的角度 α。',
        en: 'A magnetic field does not attract charged particles. They run along the field line because the Lorentz force deflects them only across it. Whether they reach the atmosphere on a given field line depends on their angle α.'
      }
    },
    {
      claim: { de: '„Im Erdfeld wird jedes Teilchen gefangen.“', zh: '“地磁场中的每个粒子都会被困住。”', en: '"In the Earth’s field every particle is trapped."' },
      fix: {
        de: 'Auf der Feldlinie des Experiments kehren nur Teilchen mit α größer als der Grenzwinkel von 5,3° oberhalb der Erdoberfläche um. Wer flacher fliegt, liegt im Verlustkegel und trifft die Atmosphäre.',
        zh: '在实验中的那条磁感线上，只有 α 大于临界角 5.3° 的粒子才会在地面以上折返。飞得更“平”的粒子位于损失锥内，会撞上大气层。',
        en: 'On the field line of the experiment only particles with α larger than the limiting angle of 5.3° turn round above the Earth’s surface. Whoever flies flatter lies in the loss cone and hits the atmosphere.'
      }
    },
    {
      claim: { de: '„Elektronen und Protonen driften in dieselbe Richtung, weil sie im selben Feld sind.“', zh: '“电子和质子在同一个磁场中，所以向同一方向漂移。”', en: '"Electrons and protons drift in the same direction because they are in the same field."' },
      fix: {
        de: 'Das Vorzeichen der Ladung bestimmt die Richtung: Protonen driften nach Westen, Elektronen nach Osten. Gerade deshalb addieren sich ihre Ströme zum Ringstrom.',
        zh: '电荷的符号决定方向：质子向西漂移，电子向东漂移。正因如此，它们的电流叠加成环电流。',
        en: 'The sign of the charge decides the direction: protons drift to the west, electrons to the east. Precisely because of this their currents add up to the ring current.'
      }
    }
  ],
  life: {
    de: `**Strahlungsgürtel:** Die Van-Allen-Gürtel enthalten energiereiche Protonen und Elektronen. Raumfahrzeuge und Satelliten, die sie durchqueren oder darin umlaufen, brauchen deshalb Schutz oder strahlungsfeste Elektronik.

**Polarlicht:** Teilchen im Verlustkegel treffen in hohen Breiten auf Atome der Hochatmosphäre. Das grüne Licht stammt dabei oft von Sauerstoffatomen. Die Leuchtzone bildet einen Ring um den Magnetpol, nicht um den geografischen Pol.

**Plasmaphysik:** Magnetspiegel gehören zu den frühen Konzepten, heißes Plasma einzuschließen. Ihre Schwäche ist der Verlustkegel: Teilchen mit zu kleinem Winkel entweichen an den Enden.

**Raumwetter:** Der Ringstrom ändert das Magnetfeld am Boden. Bei einem geomagnetischen Sturm verstärkt er sich, und das Magnetfeld am Boden wird in niedrigen Breiten messbar schwächer.

Im nächsten Experiment, Wirbelströme, geht es um Ströme, die ein sich änderndes Magnetfeld in einem Metallstück selbst erzeugt, und um die Bremswirkung, die davon ausgeht.`,
    zh: `**辐射带：** 范艾伦带含有高能质子和电子。穿过辐射带或在其中运行的航天器和卫星因此需要防护或抗辐射的电子器件。

**极光：** 损失锥内的粒子在高纬度撞上高层大气的原子。绿色的光常来自氧原子。发光区是围绕磁极而不是地理极的环。

**等离子体物理：** 磁镜是约束高温等离子体的早期方案之一。它的弱点是损失锥：角度太小的粒子会从两端逃逸。

**空间天气：** 环电流会改变地面的磁场。在地磁暴时它增强，低纬度地面的磁场会明显减弱。

下一个实验是涡流，讲的是变化的磁场在金属块内部自己产生的电流，以及由此产生的制动作用。`,
    en: `**Radiation belts:** the Van Allen belts contain high-energy protons and electrons. Spacecraft and satellites that cross them or orbit inside them therefore need shielding or radiation-hardened electronics.

**Aurora:** particles in the loss cone hit atoms of the upper atmosphere at high latitudes. The green light often comes from oxygen atoms. The glowing zone forms a ring around the magnetic pole, not around the geographic pole.

**Plasma physics:** magnetic mirrors are among the early concepts for confining hot plasma. Their weakness is the loss cone: particles with too small an angle escape at the ends.

**Space weather:** the ring current changes the magnetic field at the ground. In a geomagnetic storm it grows stronger, and the magnetic field at the ground becomes measurably weaker at low latitudes.

The next experiment, Eddy currents, is about currents that a changing magnetic field generates by itself inside a piece of metal, and about the braking effect that comes from them.`
  },
  quiz: [
    {
      q: { de: 'Ein Proton kreuzt den Äquator unter α = 20° zur Feldlinie. Wievielmal so stark wie am Äquator ist das Feld an seinem Umkehrpunkt (Näherung: sin²α / B bleibt konstant)?', zh: '一个质子以与磁感线成 α = 20° 的角度穿过赤道。其反射点处的磁场是赤道处的多少倍（近似：sin²α / B 保持不变）？', en: 'A proton crosses the equator at α = 20° to the field line. How many times as strong as at the equator is the field at its mirror point (approximation: sin²α / B stays constant)?' },
      options: [
        { de: 'etwa 8,5-mal', zh: '约 8.5 倍', en: 'about 8.5 times' },
        { de: 'etwa 2,9-mal', zh: '约 2.9 倍', en: 'about 2.9 times' },
        { de: 'etwa 20-mal', zh: '约 20 倍', en: 'about 20 times' },
        { de: 'etwa 0,12-mal', zh: '约 0.12 倍', en: 'about 0.12 times' }
      ],
      answer: 0,
      explain: { de: '1/sin²20° = 1/0,117 ≈ 8,5. Am Umkehrpunkt ist das Feld stärker, nicht schwächer.', zh: '1/sin²20° = 1/0.117 ≈ 8.5。反射点处磁场更强，而不是更弱。', en: '1/sin²20° = 1/0.117 ≈ 8.5. At the mirror point the field is stronger, not weaker.' }
    },
    {
      q: { de: 'Ein Proton wird im Erdfeld reflektiert. Es gibt keine Stöße und keine anderen Kräfte. Wie groß ist der Betrag seiner Geschwindigkeit am Umkehrpunkt im Vergleich zum Äquator?', zh: '一个质子在地磁场中被反射。没有碰撞，也没有其他力。它在反射点的速度大小与在赤道时相比如何？', en: 'A proton is reflected in the Earth’s field. There are no collisions and no other forces. How large is the magnitude of its velocity at the mirror point compared with the equator?' },
      options: [
        { de: 'genauso groß', zh: '一样大', en: 'just as large' },
        { de: 'null', zh: '为零', en: 'zero' },
        { de: 'größer, weil das Feld stärker ist', zh: '更大，因为磁场更强', en: 'larger, because the field is stronger' }
      ],
      answer: 0,
      explain: { de: 'Die Lorentzkraft verrichtet keine Arbeit. Nur die Längskomponente wird null, die Querkomponente wächst.', zh: '洛伦兹力不做功。只有纵向分量变为零，横向分量增大。', en: 'The Lorentz force does no work. Only the component along the field becomes zero, the component across it grows.' }
    },
    {
      q: { de: 'Auf der Feldlinie des Experiments ist das Feld am Erdboden (60° Breite) 115-mal so stark wie am Äquator. Zwei Protonen kreuzen den Äquator unter α = 3° und α = 40°. Welches erreicht die Atmosphäre?', zh: '在实验中那条磁感线上，地面（纬度 60°）处的磁场是赤道处的 115 倍。两个质子分别以 α = 3° 和 α = 40° 穿过赤道。哪一个会到达大气层？', en: 'On the field line of the experiment the field at the ground (60° latitude) is 115 times as strong as at the equator. Two protons cross the equator at α = 3° and α = 40°. Which one reaches the atmosphere?' },
      options: [
        { de: 'nur das mit α = 3°', zh: '只有 α = 3° 的', en: 'only the one with α = 3°' },
        { de: 'nur das mit α = 40°', zh: '只有 α = 40° 的', en: 'only the one with α = 40°' },
        { de: 'beide', zh: '两个都会', en: 'both' },
        { de: 'keines von beiden', zh: '两个都不会', en: 'neither' }
      ],
      answer: 0,
      explain: { de: 'α = 3°: 1/sin²3° ≈ 365, mehr als 115, also keine Umkehr vor dem Boden. α = 40°: 1/sin²40° ≈ 2,4, die Umkehr erfolgt weit oberhalb.', zh: 'α = 3°：1/sin²3° ≈ 365，大于 115，所以在地面之前不会折返。α = 40°：1/sin²40° ≈ 2.4，折返发生在远高于地面处。', en: 'α = 3°: 1/sin²3° ≈ 365, more than 115, so no turning before the ground. α = 40°: 1/sin²40° ≈ 2.4, the turning happens far above.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 4, note: 'L = 4' },
    { v: 23, calc: () => { const R = Math.PI / 180, b = l => Math.sqrt(1 + 3 * Math.sin(l * R) ** 2) / Math.cos(l * R) ** 6; let a = 0, c = 60; for (let k = 0; k < 60; k++) { const m = (a + c) / 2; if (b(m) < 2) a = m; else c = m; } return (a + c) / 2; }, note: 'mirror latitude alpha 45°' },
    { v: 41, calc: () => { const R = Math.PI / 180, b = l => Math.sqrt(1 + 3 * Math.sin(l * R) ** 2) / Math.cos(l * R) ** 6, t = 1 / Math.sin(20 * R) ** 2; let a = 0, c = 60; for (let k = 0; k < 60; k++) { const m = (a + c) / 2; if (b(m) < t) a = m; else c = m; } return (a + c) / 2; }, note: 'mirror latitude alpha 20°' },
    { v: 2, calc: () => 1 / Math.sin(45 * Math.PI / 180) ** 2, note: 'B ratio alpha 45°' },
    { v: 8.5, calc: () => 1 / Math.sin(20 * Math.PI / 180) ** 2, note: 'B ratio alpha 20°' },
    { v: 115, calc: () => { const R = Math.PI / 180; return Math.sqrt(1 + 3 * Math.sin(60 * R) ** 2) / Math.cos(60 * R) ** 6; }, note: 'B ratio at ground 60°' },
    { v: 5.3, calc: () => { const R = Math.PI / 180, q = Math.sqrt(1 + 3 * Math.sin(60 * R) ** 2) / Math.cos(60 * R) ** 6; return Math.asin(Math.sqrt(1 / q)) / R; }, note: 'loss cone angle' },
    { v: 0.117, calc: () => Math.sin(20 * Math.PI / 180) ** 2, note: 'sin² 20°' },
    { v: 0.5, calc: () => Math.sin(45 * Math.PI / 180) ** 2, note: 'sin² 45°' },
    { v: 0.75, calc: () => Math.sin(60 * Math.PI / 180) ** 2, note: 'sin² 60°' },
    { v: 3.25, calc: () => 1 + 3 * 0.75, note: '1 + 3 sin² 60°' },
    { v: 1.8, calc: () => Math.sqrt(3.25), note: 'sqrt 3.25' },
    { v: 64, calc: () => 1 / Math.cos(60 * Math.PI / 180) ** 6, note: '1/cos⁶ 60°' },
    { v: 0.0087, calc: () => 1 / 115, note: '1/115' },
    { v: 2.9, calc: () => 1 / Math.sin(20 * Math.PI / 180), note: 'wrong option 1/sin' },
    { v: 0.12, calc: () => Math.sin(20 * Math.PI / 180) ** 2, note: 'wrong option sin²' },
    { v: 365, calc: () => 1 / Math.sin(3 * Math.PI / 180) ** 2, note: 'quiz 3: 1/sin² 3°' },
    { v: 2.4, calc: () => 1 / Math.sin(40 * Math.PI / 180) ** 2, note: 'quiz 3: 1/sin² 40°' }
  ]
});
