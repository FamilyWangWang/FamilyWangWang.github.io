/* M-D14 · Wissen: Die Corioliskraft auf der Drehscheibe / 转盘上的科里奥利力 / The Coriolis force on the turntable */
Lab.deep({
  id: 'M-D14',
  lead: {
    de: 'Rollt eine Kugel kräftefrei über eine Drehscheibe, so läuft sie von außen gesehen geradeaus. Wer auf der Scheibe mitfährt, sieht dagegen eine gekrümmte Bahn und erklärt sie mit der [[corioliskraft]]: Ihre Beschleunigung ist **a = 2·v·ω** (v relativ zur Scheibe), quer zur Bewegung. Abseits der Mitte kommt die Zentrifugalkraft nach außen dazu. Sie ist eine [[traegheitskraft]] – es gibt sie nur im mitdrehenden Bezugssystem.',
    zh: '一个不受力的小球滚过转盘时，从外面看是沿直线运动的。随转盘一起转动的人却看到弯曲的轨迹，并用[[corioliskraft]]来解释：它产生的加速度为 **a = 2·v·ω**（v 是相对于转盘的速度），垂直于运动方向。离开中心后，还有向外的离心力。它是一种[[traegheitskraft]]——只存在于随转盘转动的参考系中。',
    en: 'If a ball rolls across a turntable without any force acting on it, it moves in a straight line as seen from outside. Someone riding on the disc sees a curved path instead and explains it by the [[corioliskraft]]: its acceleration is **a = 2·v·ω** (v relative to the disc), across the motion. Away from the centre the centrifugal force acts outwards as well. It is an [[traegheitskraft]] – it exists only in the co-rotating frame of reference.'
  },
  seen: {
    de: `Am Anfang drehte sich die Scheibe mit dem Radius R = 1 m und ω = 0,5/s gegen den Uhrzeigersinn. Aus der Mitte rollte die Kugel mit v = 1 m/s reibungsfrei auf die grüne Fahne am Rand zu. Für die Strecke braucht sie t = R / v = 1 s. In dieser Zeit dreht sich die Scheibe um den Winkel ω·t = 0,5 (im Bogenmaß), das sind etwa 29°. Die Fahne ist also ein Stück weitergewandert – die Kugel kommt neben ihr an, auf dem Rand rund 0,5 m von der Fahne entfernt.

Dann hast du in die Sicht des Mitfahrers gewechselt. Jetzt steht die Scheibe still, die Kugel läuft auf einer Bahn, die sich – in Laufrichtung gesehen – **nach rechts** krümmt, und der Baum draußen scheint im Kreis zu wandern.

Danach hast du die Drehrichtung umgekehrt (ω negativ, im Uhrzeigersinn): Die Ablenkung ging **nach links**.

Schließlich solltest du die Ablenkung halbieren. Bei ω = 0,6/s und v = 1 m/s verfehlt die Kugel die Fahne um 34°:

<table><tr><th>ω</th><th>v</th><th>Ablenkwinkel ω·R / v</th></tr><tr><td>0,6/s</td><td>1 m/s</td><td>0,6 ≈ 34°</td></tr><tr><td>0,3/s</td><td>1 m/s</td><td>0,3 ≈ 17°</td></tr><tr><td>0,6/s</td><td>2 m/s</td><td>0,3 ≈ 17°</td></tr></table>

Beides halbiert den Winkel.`,
    zh: `一开始，半径 R = 1 m 的转盘以 ω = 0.5/s 逆时针转动。小球从中心以 v = 1 m/s 无摩擦地滚向边缘上的绿色旗子。走完这段路需要 t = R / v = 1 s。在这段时间里，转盘转过的角度是 ω·t = 0.5（弧度），约 29°。旗子因此向前移动了一段——小球落在旗子旁边，在边缘上离旗子约 0.5 m。

然后你切换到随转盘转动的观察者的视角。这时转盘是静止的，而小球沿着一条轨迹运动，沿运动方向看，这条轨迹**向右**弯曲。外面的树则似乎在绕圈。

接着你把转动方向反过来（ω 为负，顺时针）：偏向变成了**向左**。

最后要把偏离减半。ω = 0.6/s、v = 1 m/s 时，小球偏离旗子 34°：

<table><tr><th>ω</th><th>v</th><th>偏离角 ω·R / v</th></tr><tr><td>0.6/s</td><td>1 m/s</td><td>0.6 ≈ 34°</td></tr><tr><td>0.3/s</td><td>1 m/s</td><td>0.3 ≈ 17°</td></tr><tr><td>0.6/s</td><td>2 m/s</td><td>0.3 ≈ 17°</td></tr></table>

转速减半或速度加倍——两种做法都能使角度减半。`,
    en: `At the start the disc of radius R = 1 m turned anticlockwise with ω = 0.5/s. From the centre the ball rolled without friction at v = 1 m/s towards the green flag on the rim. It needs t = R / v = 1 s for this distance. In that time the disc turns through the angle ω·t = 0.5 (in radians), about 29°. So the flag has moved on a bit – the ball arrives beside it, about 0.5 m from the flag along the rim.

Then you switched to the view of the riding observer. Now the disc stands still, and the ball moves along a path that curves **to the right**, seen in the direction of motion. The tree outside seems to circle around.

After that you reversed the sense of rotation (ω negative, clockwise): the deflection went **to the left**.

Finally you had to halve the deviation. With ω = 0.6/s and v = 1 m/s the ball misses the flag by 34°:

<table><tr><th>ω</th><th>v</th><th>deviation angle ω·R / v</th></tr><tr><td>0.6/s</td><td>1 m/s</td><td>0.6 ≈ 34°</td></tr><tr><td>0.3/s</td><td>1 m/s</td><td>0.3 ≈ 17°</td></tr><tr><td>0.6/s</td><td>2 m/s</td><td>0.3 ≈ 17°</td></tr></table>

Half the rotation rate or double the speed – either halves the angle.`
  },
  why: {
    de: `Entscheidend ist, **von wo** man hinschaut. Ein Beobachter neben der Scheibe sitzt in einem [[inertialsystem|Inertialsystem]]. Auf die Kugel wirkt keine Kraft, also gilt das [[traegheitsgesetz|Trägheitsgesetz]]: gerade Linie, konstantes Tempo. Dass die Kugel neben der Fahne ankommt, ist für ihn klar: Die Scheibe hat sich unter der Kugel weitergedreht.

Der Mitfahrer sitzt dagegen in einem beschleunigten Bezugssystem. Für ihn läuft die Kugel nicht geradeaus. Will er trotzdem mit „Kraft = Masse mal Beschleunigung“ rechnen, muss er eine zusätzliche Kraft einführen, die genau die beobachtete Krümmung erzeugt: die Corioliskraft. Sie wirkt senkrecht zur Geschwindigkeit der Kugel im mitdrehenden System, ändert also nur deren Richtung, nicht ihren Betrag – sie verrichtet keine Arbeit.

Man nennt sie [[traegheitskraft|Trägheitskraft]] (Scheinkraft), weil kein Körper sie ausübt: Es gibt keinen Gegenpartner, kein „actio gleich reactio“. Sie ist nur die Art, wie das Trägheitsgesetz im mitdrehenden System aussieht. Für den Mitfahrer kommt noch die Fliehkraft hinzu, aber sie wirkt radial nach außen; die seitliche Krümmung kommt von der Corioliskraft.

Zwei Eigenschaften folgen aus der Formel. Erstens verschwindet die Corioliskraft für einen Körper, der im mitdrehenden System ruht (v = 0). Zweitens wächst sie mit dem Tempo und mit der Drehrate. Der Ablenkwinkel ω·R / v wird mit größerem v dagegen kleiner: Die schnellere Kugel ist kürzer unterwegs, und die Scheibe dreht sich in dieser Zeit weniger weit.

Die Richtung: Dreht sich das System gegen den Uhrzeigersinn (ω > 0, von oben gesehen), wird alles, was sich bewegt, nach rechts abgelenkt. Bei Drehung im Uhrzeigersinn ist es links.`,
    zh: `关键在于**从哪里看**。站在转盘旁边的观察者处在一个[[inertialsystem]]里。小球不受力，所以适用[[traegheitsgesetz]]：沿直线、速度不变。小球落在旗子旁边，对他来说理所当然，因为转盘在小球下面转了过去。

随转盘转动的人则处在一个本身在加速的参考系里。对他来说，小球不是沿直线运动的。如果他仍想用“力等于质量乘加速度”来计算，就得另外引入一个力，让它恰好产生观察到的弯曲。这个力就是科里奥利力。它垂直于小球在转动参考系中的速度，所以只改变这个速度的方向，不改变其大小——它不做功。

人们把它称为[[traegheitskraft]]（假想力），因为没有哪个物体施加这个力：没有反作用的对象，没有“作用力等于反作用力”。它只是惯性定律在随转盘转动的参考系里的样子。在转盘上，随转盘的人还会感到离心力，但它沿半径向外。侧向的弯曲来自科里奥利力。

从公式可以得出两点。第一，如果物体在随转盘转动的参考系里不动（v = 0），科里奥利力就消失。第二，它随速度和转速增大。而偏离角 ω·R / v 却随 v 增大而变小：较快的小球虽然受到较大的加速度，但运动的时间更短，在这段时间里转盘转过的角度更小。

方向：如果参考系逆时针转动（ω > 0，从上方看），一切运动的物体都向右偏；顺时针转动时则向左偏。`,
    en: `What matters is **where you look from**. An observer beside the disc sits in an [[inertialsystem|inertial frame]]. No force acts on the ball, so the [[traegheitsgesetz|law of inertia]] holds: straight line, constant speed. That the ball arrives beside the flag is obvious to him, because the disc has turned on beneath the ball.

The rider, on the other hand, sits in a frame of reference that is itself accelerated. For him the ball does not move straight. If he still wants to calculate with "force = mass times acceleration", he has to invent an extra force that produces exactly the observed curve. That is the Coriolis force. It acts perpendicular to the ball's velocity in the co-rotating frame, so it changes only the direction of that velocity, not its magnitude – it does no work.

It is called an [[traegheitskraft|inertial force]] (fictitious force) because no body exerts it: there is no partner, no "action equals reaction". It is just what the law of inertia looks like in the co-rotating frame. On the disc the rider also needs the centrifugal force, but it acts radially outwards. The sideways curve comes from the Coriolis force.

Two properties follow from the formula. First, the Coriolis force vanishes if a body does not move in the co-rotating frame (v = 0). Second, it grows with speed and with rotation rate. The deviation angle ω·R / v, however, gets smaller with larger v: a faster ball feels a larger acceleration, but it is on its way for a shorter time, and in that time the disc turns less far.

The direction: if the frame turns anticlockwise (ω > 0, seen from above), everything that moves is deflected to the right. With clockwise rotation it is to the left.`
  },
  formula: {
    intro: {
      de: 'Für einen Körper, der sich im mitdrehenden System mit der Geschwindigkeit v **senkrecht zur Drehachse** bewegt, hat die Coriolisbeschleunigung den Betrag 2·v·ω. Mit der Masse m ergibt sich die Kraft.',
      zh: '一个物体在随转盘转动的参考系中以速度 v **垂直于转轴**运动时，科里奥利加速度的大小为 2·v·ω。再乘以质量 m 就得到力。',
      en: 'For a body that moves in the co-rotating frame with speed v **perpendicular to the axis of rotation**, the Coriolis acceleration has the magnitude 2·v·ω. Multiplying by the mass m gives the force.'
    },
    eq: 'a = 2·v·ω     F = m·a = 2·m·v·ω     Ablenkwinkel = ω·R / v',
    read: {
      de: 'a gleich 2 mal v mal omega. Der Ablenkwinkel (im Bogenmaß, Flug von der Mitte bis zum Rand) ist omega mal R durch v.',
      zh: 'a 等于 2 乘 v 乘 ω。偏离角（弧度制，从中心飞到边缘）等于 ω 乘 R 除以 v。',
      en: 'a equals 2 times v times omega. The deviation angle (in radians, flight from the centre to the rim) is omega times R divided by v.'
    },
    symbols: [
      ['a', { de: 'Coriolisbeschleunigung in m/s², quer zur Bewegung', zh: '科里奥利加速度，单位 m/s²，垂直于运动方向', en: 'Coriolis acceleration in m/s², across the motion' }],
      ['v', { de: 'Geschwindigkeit der Kugel im mitdrehenden System in m/s', zh: '小球在转动参考系中的速度，单位 m/s', en: 'speed of the ball in the rotating frame in m/s' }],
      ['ω', { de: '[[winkelgeschwindigkeit|Winkelgeschwindigkeit]] der Scheibe in 1/s (im Bogenmaß pro Sekunde)', zh: '转盘的[[winkelgeschwindigkeit]]，单位 1/s（弧度每秒）', en: '[[winkelgeschwindigkeit|angular velocity]] of the disc in 1/s (radians per second)' }],
      ['R', { de: 'Radius der Scheibe in m (hier 1 m)', zh: '转盘半径，单位 m（这里是 1 m）', en: 'radius of the disc in m (here 1 m)' }]
    ],
    example: {
      de: `Beim Start: v = 1 m/s, ω = 0,5/s. Dann ist a = 2 · 1 · 0,5 m/s² = **1 m/s²**.

Bei ω = 0,6/s und v = 1 m/s: a = 2 · 1 · 0,6 m/s² = 1,2 m/s². Der Ablenkwinkel ist 0,6 · 1 / 1 = 0,6, im Gradmaß 0,6 · 180° / π ≈ **34°**.

Verdoppelst du v auf 2 m/s, steigt die Beschleunigung auf 2 · 2 · 0,6 m/s² = 2,4 m/s². Trotzdem wird der Winkel kleiner: 0,6 · 1 / 2 = 0,3 ≈ 17°. Kein Widerspruch: Die Flugzeit sinkt von 1 s auf 0,5 s.`,
      zh: `起始时：v = 1 m/s，ω = 0.5/s。于是 a = 2 × 1 × 0.5 m/s² = **1 m/s²**。

ω = 0.6/s、v = 1 m/s 时：a = 2 × 1 × 0.6 m/s² = 1.2 m/s²。偏离角为 0.6 × 1 / 1 = 0.6，换成角度：0.6 × 180° / π ≈ **34°**。

把 v 加倍到 2 m/s，加速度升到 2 × 2 × 0.6 m/s² = 2.4 m/s²。但角度反而变小：0.6 × 1 / 2 = 0.3 ≈ 17°。这并不矛盾——飞行时间从 1 s 缩短到 0.5 s。`,
      en: `At the start: v = 1 m/s, ω = 0.5/s. Then a = 2 · 1 · 0.5 m/s² = **1 m/s²**.

With ω = 0.6/s and v = 1 m/s: a = 2 · 1 · 0.6 m/s² = 1.2 m/s². The deviation angle is 0.6 · 1 / 1 = 0.6, in degrees 0.6 · 180° / π ≈ **34°**.

If you double v to 2 m/s, the acceleration rises to 2 · 2 · 0.6 m/s² = 2.4 m/s². Yet the angle gets smaller: 0.6 · 1 / 2 = 0.3 ≈ 17°. This is no contradiction – the flight time falls from 1 s to 0.5 s.`
    },
    deeper: {
      de: 'Warum genau der Faktor 2? Von außen gesehen läuft die Kugel auf r = v·t geradeaus, die Scheibe dreht sich um ω·t. Im mitdrehenden System hat die Kugel daher eine Radialgeschwindigkeit v und eine Quergeschwindigkeit ω·r. Beide ändern sich: Die Quergeschwindigkeit wächst, weil r wächst (Beitrag v·ω), und die Radialgeschwindigkeit dreht sich im System mit (Beitrag ebenfalls v·ω). Zusammen ergibt das 2·v·ω als Quer-Beschleunigung. Allgemein schreibt man a = −2 ω × v (Vektorprodukt).',
      zh: '为什么恰好是因子 2？从外面看，小球沿 r = v·t 的直线运动，转盘转过 ω·t。因此在转动参考系中，小球有径向速度 v 和横向速度 ω·r。两者都在变化：横向速度因 r 增大而增大（贡献 v·ω），径向速度在参考系中随之转向（贡献同样是 v·ω）。合起来，横向加速度就是 2·v·ω。一般写作 a = −2 ω × v（矢量积）。',
      en: 'Why exactly the factor 2? Seen from outside, the ball moves straight along r = v·t while the disc turns by ω·t. In the co-rotating frame the ball therefore has a radial speed v and a sideways speed ω·r. Both change: the sideways speed grows because r grows (contribution v·ω), and the radial velocity turns along with the frame (contribution also v·ω). Together this gives 2·v·ω as the sideways acceleration. In general one writes a = −2 ω × v (vector product).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Corioliskraft zieht die Kugel wirklich zur Seite – auch für den Beobachter neben der Scheibe.“', zh: '“科里奥利力真的把小球拉向一侧——站在转盘旁边的观察者也这样看。”', en: '"The Coriolis force really pulls the ball sideways – also for the observer beside the disc."' },
      fix: {
        de: 'Für den Beobachter neben der Scheibe wirkt keine Kraft quer zur Bewegung, die Kugel läuft geradeaus. Die Krümmung entsteht nur, weil sich der Bezugspunkt, die Scheibe, unter der Kugel dreht. Die Corioliskraft braucht man nur im mitdrehenden System.',
        zh: '对站在转盘旁边的观察者来说，没有垂直于运动方向的力，小球沿直线运动。弯曲只是因为参照物——转盘——在小球下面转动。只有在随转盘转动的参考系里才需要科里奥利力。',
        en: 'For the observer beside the disc no force acts across the motion; the ball moves straight. The curve arises only because the reference, the disc, turns beneath the ball. You need the Coriolis force only in the co-rotating frame.'
      }
    },
    {
      claim: { de: '„Eine schnellere Kugel wird weniger abgelenkt, also ist die Corioliskraft kleiner.“', zh: '“较快的小球偏得更少，所以科里奥利力更小。”', en: '"A faster ball is deflected less, so the Coriolis force is smaller."' },
      fix: {
        de: 'Die Kraft 2·m·v·ω wächst mit v. Der **Winkel** ω·R / v schrumpft trotzdem, weil die schnelle Kugel kürzer unterwegs ist. Kraft und Ablenkwinkel sind verschiedene Größen.',
        zh: '力 2·m·v·ω 随 v 增大。**角度** ω·R / v 仍然变小，是因为快球运动的时间更短。力和偏离角是不同的量。',
        en: 'The force 2·m·v·ω grows with v. The **angle** ω·R / v shrinks nonetheless, because the fast ball is on its way for a shorter time. Force and deviation angle are different quantities.'
      }
    },
    {
      claim: { de: '„Die Corioliskraft wirkt auch auf eine Kugel, die auf der Scheibe still liegt.“', zh: '“即使小球静止在转盘上，科里奥利力也在作用。”', en: '"The Coriolis force also acts on a ball lying still on the disc."' },
      fix: {
        de: 'Liegt die Kugel in Ruhe auf der Scheibe, ist ihre Geschwindigkeit im mitdrehenden System null, und 2·v·ω ist ebenfalls null. Die Corioliskraft gibt es nur für Körper, die sich im mitdrehenden System bewegen.',
        zh: '小球静止在转盘上时，它在转动参考系中的速度为零，2·v·ω 也为零。科里奥利力只作用于在转动参考系中运动的物体。',
        en: 'If the ball lies at rest on the disc, its velocity in the co-rotating frame is zero, and so is 2·v·ω. The Coriolis force exists only for bodies that move in the co-rotating frame.'
      }
    },
    {
      claim: { de: '„Bei Drehung im Uhrzeigersinn wird die Kugel auch nach rechts abgelenkt.“', zh: '“顺时针转动时，小球同样向右偏。”', en: '"With clockwise rotation the ball is also deflected to the right."' },
      fix: {
        de: 'Die Ablenkung hängt vom Drehsinn ab. Gegen den Uhrzeigersinn (von oben gesehen) geht sie nach rechts, im Uhrzeigersinn nach links – wie du mit negativem ω gesehen hast.',
        zh: '偏转方向取决于转动方向。从上方看，逆时针转动向右偏，顺时针转动向左偏——这一点你在 ω 为负时已经看到了。',
        en: 'The deflection depends on the sense of rotation. Anticlockwise (seen from above) it is to the right, clockwise to the left – as you saw with negative ω.'
      }
    }
  ],
  life: {
    de: `**Wetter:** Auch die Erde ist ein mitdrehendes Bezugssystem. Luft, die in ein Tiefdruckgebiet strömt, wird auf der Nordhalbkugel nach rechts abgelenkt und umkreist das Zentrum so gegen den Uhrzeigersinn; auf der Südhalbkugel ist es umgekehrt. Mehr dazu findest du bei „Hoch und Tief: die Corioliskraft im Wetter“.

**Wie groß ist der Effekt?** Die Erde dreht sich nur einmal in knapp 24 Stunden, Ω = 7,29·10⁻⁵ s⁻¹ ist winzig. Für horizontale Bewegung zählt nur der Anteil der Drehung um die Senkrechte, also gilt a = 2·v·Ω·sin φ (φ = geografische Breite). Für Wind mit v = 10 m/s bei φ = 50° ergibt das etwa 0,0011 m/s² – grob 0,001 m/s². Spürbar wird das erst bei großen Räumen und langen Zeiten, etwa bei Tiefdruckgebieten und Meeresströmungen. Eine Kugel auf dem Tisch merkt davon nichts.

**Technik:** Drehratensensoren (Gyroskope) in Smartphones nutzen die Corioliskraft: Ein winziges Element schwingt hin und her; wird der Chip gedreht, lenkt die Corioliskraft das Element zur Seite, und aus dieser Auslenkung lässt sich die Drehrate bestimmen.

**Wie geht es weiter?** Im nächsten Experiment, „Das Foucault-Pendel: die Erde dreht sich“, siehst du, wie dieselbe Ablenkung die Schwingungsebene eines Pendels langsam dreht – und die Erddrehung ohne Blick ins All beweist.`,
    zh: `**天气：** 地球也是一个转动的参考系。流入低压区的空气在北半球向右偏，因此逆时针绕着中心旋转；南半球则相反。更多内容见“高压与低压：天气中的科里奥利力”。

**这个效应有多大？** 地球近 24 小时才转一圈，Ω = 7.29·10⁻⁵ s⁻¹ 很小。对水平运动，只有绕竖直方向的那部分转动起作用，所以 a = 2·v·Ω·sin φ（φ 为地理纬度）。对于 v = 10 m/s 的风，在 φ = 50° 处约为 0.0011 m/s²，大致 0.001 m/s²。只有在大空间和长时间尺度上才会显现，比如低压区和洋流。你在桌上滚动的小球则完全察觉不到。

**技术：** 智能手机里的转速传感器（陀螺仪）利用科里奥利力：一个微小的元件来回振动；芯片一转动，科里奥利力就把这个元件推向一侧，由这个偏移就能测出转速。

**接下来：** 在下一个实验“傅科摆：地球在自转”中，你会看到同样的偏转如何使摆的摆动平面慢慢转动——不用看向太空就能证明地球在自转。`,
    en: `**Weather:** The Earth is a rotating frame of reference too. Air flowing into a low-pressure area is deflected to the right on the northern hemisphere and so circles the centre anticlockwise; on the southern hemisphere it is the other way round. You can find more under "Highs and lows: the Coriolis force in the weather".

**How big is the effect?** The Earth turns only once in just under 24 hours, so Ω = 7.29·10⁻⁵ s⁻¹ is tiny. For horizontal motion only the part of the rotation about the vertical counts, so a = 2·v·Ω·sin φ (φ = latitude). For wind at v = 10 m/s at φ = 50° this gives about 0.0011 m/s² – roughly 0.001 m/s². It becomes noticeable only over large spaces and long times, as with low-pressure areas and ocean currents. A ball on a table notices nothing of it.

**Technology:** rotation-rate sensors (gyroscopes) in smartphones use the Coriolis force: a tiny element vibrates back and forth; when the chip is turned, the Coriolis force pushes the element sideways, and the rotation rate can be determined from this displacement.

**What next?** In the next experiment, "The Foucault pendulum: the Earth turns", you will see how the same deflection slowly turns the swing plane of a pendulum – and proves the Earth's rotation without a look into space.`
  },
  quiz: [
    {
      q: { de: 'Eine Kugel rollt im mitdrehenden System senkrecht zur Drehachse mit v = 3 m/s über eine Scheibe mit ω = 0,4/s. Wie groß ist die Coriolisbeschleunigung?', zh: '一个小球在随转盘转动的参考系中垂直于转轴以 v = 3 m/s 滚过 ω = 0.4/s 的转盘。科里奥利加速度是多少？', en: 'In the co-rotating frame a ball rolls perpendicular to the axis at v = 3 m/s across a disc with ω = 0.4/s. How large is the Coriolis acceleration?' },
      options: [
        { de: '2,4 m/s²', zh: '2.4 m/s²', en: '2.4 m/s²' },
        { de: '1,2 m/s²', zh: '1.2 m/s²', en: '1.2 m/s²' },
        { de: '7,5 m/s²', zh: '7.5 m/s²', en: '7.5 m/s²' },
        { de: '0,6 m/s²', zh: '0.6 m/s²', en: '0.6 m/s²' }
      ],
      answer: 0,
      explain: { de: 'a = 2·v·ω = 2 · 3 · 0,4 m/s² = 2,4 m/s². Die 1,2 m/s² erhält man, wenn man den Faktor 2 vergisst.', zh: 'a = 2·v·ω = 2 × 3 × 0.4 m/s² = 2.4 m/s²。忘了因子 2 就会得到 1.2 m/s²。', en: 'a = 2·v·ω = 2 · 3 · 0.4 m/s² = 2.4 m/s². You get 1.2 m/s² if you forget the factor 2.' }
    },
    {
      q: { de: 'Eine Kugel rollt mit v = 1 m/s aus der Mitte einer Scheibe mit R = 1 m zum Rand. Die Drehrate steigt von 0,5/s auf 1/s, alles andere bleibt gleich. Was geschieht mit dem Ablenkwinkel ω·R / v?', zh: '一个小球以 v = 1 m/s 从半径 R = 1 m 的转盘中心滚向边缘。转速从 0.5/s 升到 1/s，其他条件不变。偏离角 ω·R / v 如何变化？', en: 'A ball rolls from the centre of a disc with R = 1 m to the rim at v = 1 m/s. The rotation rate rises from 0.5/s to 1/s, everything else stays the same. What happens to the deviation angle ω·R / v?' },
      options: [
        { de: 'Er verdoppelt sich (von etwa 29° auf etwa 57°).', zh: '加倍（从约 29° 变为约 57°）。', en: 'It doubles (from about 29° to about 57°).' },
        { de: 'Er halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Er bleibt gleich, weil v gleich bleibt.', zh: '不变，因为 v 不变。', en: 'It stays the same, because v stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Die Flugzeit R / v = 1 s bleibt gleich, die Scheibe dreht sich aber doppelt so schnell und damit doppelt so weit: ω·t wächst von 0,5 auf 1 (im Bogenmaß).', zh: '飞行时间 R / v = 1 s 不变，但转盘转得快一倍，因此转过的角度也大一倍：ω·t 从 0.5 增加到 1（弧度）。', en: 'The flight time R / v = 1 s stays the same, but the disc turns twice as fast and so twice as far: ω·t grows from 0.5 to 1 (in radians).' }
    },
    {
      q: { de: 'Warum nennt man die Corioliskraft eine Trägheitskraft?', zh: '为什么把科里奥利力称为惯性力？', en: 'Why is the Coriolis force called an inertial force?' },
      options: [
        { de: 'Sie tritt nur im mitdrehenden Bezugssystem auf, und kein Körper übt sie aus.', zh: '它只在随转盘转动的参考系中出现，没有哪个物体施加它。', en: 'It appears only in the co-rotating frame, and no body exerts it.' },
        { de: 'Sie wirkt nur auf Körper, die auf der Scheibe still liegen.', zh: '它只作用于静止在转盘上的物体。', en: 'It acts only on bodies lying still on the disc.' },
        { de: 'Sie wird durch die Reibung der Kugel auf der Scheibe verursacht.', zh: '它由小球与转盘之间的摩擦引起。', en: 'It is caused by the friction of the ball on the disc.' }
      ],
      answer: 0,
      explain: { de: 'Im Inertialsystem läuft die Kugel geradeaus, dort gibt es keine Corioliskraft. Für ruhende Körper im mitdrehenden System ist sie null, und die Kugel rollt in der Aufgabe reibungsfrei.', zh: '在惯性系中小球沿直线运动，那里没有科里奥利力。对在转动参考系中静止的物体它为零，而且题中的小球是无摩擦滚动的。', en: 'In the inertial frame the ball moves straight; there is no Coriolis force there. For bodies at rest in the co-rotating frame it is zero, and in this setup the ball rolls without friction.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 1 / 1, note: 'flight time t = R/v at default (s)' },
    { v: 0.5, calc: () => 0.5 * 1, note: 'ω·t in rad at default; also arc ≈ 0.5 m on rim' },
    { v: 29, calc: () => 0.5 * 180 / Math.PI, approx: true, note: 'disc rotation in degrees at default' },
    { v: 34, calc: () => 0.6 * 180 / Math.PI, approx: true, note: 'deviation at ω 0.6, v 1' },
    { v: 0.6, calc: () => 0.6 * 1 / 1, note: 'ω·R/v at ω 0.6, v 1' },
    { v: 0.3, calc: () => 0.6 * 1 / 2, note: 'ω·R/v at v 2 (or ω 0.3)' },
    { v: 17, calc: () => 0.3 * 180 / Math.PI, approx: true, note: 'half deviation in degrees' },
    { v: 1, calc: () => 2 * 1 * 0.5, note: 'a at ω 0.5, v 1 (m/s²)' },
    { v: 1.2, calc: () => 2 * 1 * 0.6, note: 'a at ω 0.6, v 1' },
    { v: 2.4, calc: () => 2 * 2 * 0.6, note: 'a at ω 0.6, v 2; also quiz 1 = 2·3·0.4' },
    { v: 0.5, calc: () => 1 / 2, note: 'flight time at v 2 (s)' },
    { v: 0.001, calc: () => 2 * 7.29e-5 * 10 * Math.sin(50 * Math.PI / 180), approx: true, note: 'Earth: 2Ωv sinφ for 10 m/s, 50° (≈0.0011)' },
    { v: 7.29, calc: () => 2 * Math.PI / 86164 * 1e5, approx: true, note: 'Earth Ω = 2π / sidereal day, in 1e-5 /s' },
    { v: 0.0011, calc: () => 2 * 7.29e-5 * 10 * Math.sin(50 * Math.PI / 180), approx: true, note: 'Earth a = 2Ωv sinφ at 10 m/s, 50°' },
    { v: 57, calc: () => 1 * 180 / Math.PI, approx: true, note: 'quiz 2: ω 1/s, deviation 1 rad in degrees' },
    { v: 1, calc: () => 1 * 1 / 1, note: 'quiz 2: ω·t = 1 rad' }
  ]
});
