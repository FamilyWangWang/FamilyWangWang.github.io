/* M-D09 · Wissen: Kreisel und Präzession / 陀螺与进动 / Gyroscope and precession */
Lab.deep({
  id: 'M-D09',
  lead: {
    de: 'Ein [[drehmoment|Drehmoment]] ändert den [[drehimpuls|Drehimpuls]] immer in **seiner eigenen Richtung**: M = ΔL / Δt. Steht M senkrecht auf L, dreht sich nur die Richtung von L – der Kreisel weicht seitlich aus und führt die [[praezession]] aus, mit Ω = M / L. Je größer L, desto langsamer die Präzession.',
    zh: '[[drehmoment|力矩]]总是使[[drehimpuls|角动量]]朝**力矩自己的方向**改变：M = ΔL / Δt。如果 M 垂直于 L，只有 L 的方向在转——陀螺向侧面“躲开”，做[[praezession|进动]]，Ω = M / L。L 越大，进动越慢。',
    en: 'A [[drehmoment|torque]] always changes the [[drehimpuls|angular momentum]] **in its own direction**: M = ΔL / Δt. If M is perpendicular to L, only the direction of L turns – the gyroscope swerves sideways and performs [[praezession|precession]], with Ω = M / L. The larger L, the slower the precession.'
  },
  seen: {
    de: `Du hattest ein Fahrradrad von 2 kg, dessen Masse fast ganz im Reifen (Radius 0,3 m) sitzt. Seine Achse lag nur an einem Ende auf einer Stütze; die Radmitte war d = 0,2 m von der Stütze entfernt. Die Gewichtskraft von 19,6 N greift also neben der Stütze an und erzeugt das Drehmoment M = 19,6 N · 0,2 m = **3,92 N·m**.

**Ohne Drehung** (f = 0) kippte das Rad nach unten, bis die Achse an der Stütze anschlug.

**Mit Drehung** (f = 4 Umdrehungen pro Sekunde) fiel das Rad nicht. Die Achse blieb waagerecht und wanderte langsam um die Stütze, einmal herum in 7,2 s. In der Skizze zeigte L entlang der Achse nach außen, M waagerecht und senkrecht dazu.

Dann hast du die Drehzahl geändert. Das Trägheitsmoment ist I = m · R² = 2 kg · (0,3 m)² = 0,18 kg·m²:

<table><tr><th>f</th><th>L = I · 2π · f</th><th>Umlaufzeit der Präzession</th></tr><tr><td>2 Hz</td><td>2,26 kg·m²/s</td><td>3,6 s</td></tr><tr><td>4 Hz</td><td>4,52 kg·m²/s</td><td>7,2 s</td></tr><tr><td>8 Hz</td><td>9,05 kg·m²/s</td><td>14,5 s</td></tr></table>

Doppelte Drehzahl heißt doppelter Drehimpuls und doppelt so lange für einen Umlauf – bei gleichem Drehmoment. Zuletzt hast du das Rad mit 4 Hz in die Gegenrichtung gedreht: Jetzt zeigte L zur Stütze hin, und das Rad präzedierte im Uhrzeigersinn statt gegen den Uhrzeigersinn (von oben gesehen).`,
    zh: `你用的是一个 2 kg 的自行车轮，质量几乎全在轮胎上（半径 0.3 m）。它的轴只有一端搁在支架上；轮心距支架 d = 0.2 m。所以 19.6 N 的重力作用在支架旁边，产生力矩 M = 19.6 N · 0.2 m = **3.92 N·m**。

**不转时**（f = 0），轮子向下倒，直到轴撞到支架上。

**转动时**（每秒 4 圈），轮子没有倒。轴保持水平，慢慢绕支架转动，转一圈用 7.2 s。示意图中 L 沿轴指向外侧，M 水平且与它垂直。

然后你改变了转速。转动惯量 I = m · R² = 2 kg · (0.3 m)² = 0.18 kg·m²：

<table><tr><th>f</th><th>L = I · 2π · f</th><th>进动一圈的时间</th></tr><tr><td>2 Hz</td><td>2.26 kg·m²/s</td><td>3.6 s</td></tr><tr><td>4 Hz</td><td>4.52 kg·m²/s</td><td>7.2 s</td></tr><tr><td>8 Hz</td><td>9.05 kg·m²/s</td><td>14.5 s</td></tr></table>

转速加倍，角动量加倍，转一圈的时间也加倍——力矩保持不变。最后你让轮子以 4 Hz 反向转动：这时 L 指向支架，从上方看，轮子由逆时针进动变成了顺时针进动。`,
    en: `You had a bicycle wheel of 2 kg, with nearly all its mass in the tyre (radius 0.3 m). Its axle rested on a support at one end only; the centre of the wheel was d = 0.2 m from the support. So the weight of 19.6 N acts beside the support and produces the torque M = 19.6 N · 0.2 m = **3.92 N·m**.

**Without spin** (f = 0) the wheel tipped down until the axle hit the support.

**With spin** (f = 4 turns per second) the wheel did not fall. The axle stayed level and moved slowly round the support, once round in 7.2 s. In the sketch L pointed outwards along the axle, M horizontally and perpendicular to it.

Then you changed the spin rate. The moment of inertia is I = m · R² = 2 kg · (0.3 m)² = 0.18 kg·m²:

<table><tr><th>f</th><th>L = I · 2π · f</th><th>time for one precession turn</th></tr><tr><td>2 Hz</td><td>2.26 kg·m²/s</td><td>3.6 s</td></tr><tr><td>4 Hz</td><td>4.52 kg·m²/s</td><td>7.2 s</td></tr><tr><td>8 Hz</td><td>9.05 kg·m²/s</td><td>14.5 s</td></tr></table>

Double the spin rate means double the angular momentum and double the time for one turn – with the same torque. Finally you spun the wheel the other way at 4 Hz: now L pointed towards the support, and seen from above the wheel precessed clockwise instead of anticlockwise.`
  },
  why: {
    de: `Erinnere dich an die geradlinige Bewegung: Eine Kraft ändert den Impuls in **ihrer** Richtung, F = Δp / Δt. Wer einen Ball von der Seite anstößt, lenkt ihn zur Seite ab. Für die Drehung gilt dasselbe mit anderen Größen: Das Drehmoment M ändert den Drehimpuls L in Richtung von M, ΔL = M · Δt.

Beim ruhenden Rad ist L = 0. Das Drehmoment baut aus dem Nichts einen Drehimpuls in Richtung von M auf, also um die waagerechte Kippachse: Das Rad kippt. Beim schnell drehenden Rad ist L schon groß und zeigt entlang der Achse. M zeigt waagerecht und senkrecht zur Achse. Nach einem kleinen Zeitschritt Δt ist L + ΔL ein Vektor, der fast gleich lang ist, aber ein winziges Stück seitwärts zeigt. Die Achse folgt L – sie dreht sich waagerecht weiter. Das wiederholt sich in jedem Moment: Weil sich M mit der Achse mitdreht, bleibt es senkrecht zu L, und die Achse läuft gleichmäßig im Kreis.

Der Drehwinkel der Achse in der Zeit Δt ist das Verhältnis der beiden Längen: Δφ = ΔL / L = M · Δt / L. Pro Sekunde ergibt das die Winkelgeschwindigkeit der Präzession Ω = M / L.

Ein Vergleich: Schiebst du ein rollendes Rad seitlich an, ändert sich die Richtung eines langsamen Rades stark, die eines schnellen nur wenig. Großer Drehimpuls heißt große „Richtungsträgheit“ – darum sind schnell drehende Kreisel so stabil.

Die Präzession ist **keine** zusätzliche Kraft: Das Drehmoment ändert nur die Richtung von L, nicht den Betrag. Die Stütze fängt die Gewichtskraft auf.`,
    zh: `回想一下直线运动：力使动量朝**力自己的方向**改变，F = Δp / Δt。从侧面推一下球，球就偏向侧面。转动也一样，只是物理量不同：力矩 M 使角动量 L 朝 M 的方向改变，ΔL = M · Δt。

不转的轮子 L = 0。力矩凭空建立起沿 M 方向的角动量，也就是绕水平的倾倒轴：轮子倒下。快速转动的轮子 L 已经很大，并且沿着轴。M 是水平的，且垂直于轴。经过很小的时间 Δt 后，L + ΔL 是一个长度几乎不变、但向侧面偏了一点点的矢量。轴跟着 L 走——在水平面内继续转。这在每一时刻都在重复：因为 M 随轴一起转动，它始终垂直于 L，所以轴匀速地转圈。

轴在 Δt 内转过的角度等于两个长度之比：Δφ = ΔL / L = M · Δt / L。每秒转过的角度就是进动角速度 Ω = M / L。

打个比方：从侧面推一个滚动的轮子，慢轮的方向变化很大，快轮的方向只变一点点。角动量大，就意味着“方向惯性”大——所以快速转动的陀螺那么稳定。

进动**不是**额外的力：力矩只改变 L 的方向，不改变它的大小。支架承担着重力。`,
    en: `Recall straight-line motion: a force changes the momentum **in its own direction**, F = Δp / Δt. If you nudge a ball from the side, it is deflected sideways. For rotation the same holds with different quantities: the torque M changes the angular momentum L in the direction of M, ΔL = M · Δt.

For the wheel at rest L = 0. The torque builds up an angular momentum from nothing, in the direction of M, that is about the horizontal tipping axis: the wheel tips. For the fast-spinning wheel L is already large and points along the axle. M is horizontal and perpendicular to the axle. After a small time step Δt, L + ΔL is a vector of almost the same length that points a tiny bit sideways. The axle follows L – it turns on in the horizontal plane. This repeats at every moment: because M turns along with the axle, it stays perpendicular to L, and the axle moves round in a steady circle.

The angle the axle turns through in the time Δt is the ratio of the two lengths: Δφ = ΔL / L = M · Δt / L. Per second that gives the angular velocity of the precession Ω = M / L.

A comparison: if you push a rolling wheel sideways, a slow wheel changes direction a lot, a fast one only a little. Large angular momentum means large "directional inertia" – that is why fast-spinning gyroscopes are so stable.

Precession is **not** an extra force: the torque changes only the direction of L, not its size. The support takes up the weight.`
  },
  formula: {
    intro: {
      de: 'Aus ΔL = M · Δt und Δφ = ΔL / L folgt die Winkelgeschwindigkeit der Präzession. Dabei ist L = I · ω der Drehimpuls des schnell drehenden Rades und M = m · g · d das Drehmoment der Gewichtskraft.',
      zh: '由 ΔL = M · Δt 和 Δφ = ΔL / L 得到进动角速度。其中 L = I · ω 是快速转动的轮子的角动量，M = m · g · d 是重力的力矩。',
      en: 'From ΔL = M · Δt and Δφ = ΔL / L follows the angular velocity of the precession. Here L = I · ω is the angular momentum of the fast-spinning wheel and M = m · g · d is the torque of the weight.'
    },
    eq: 'Ω = M / L = m · g · d / (I · ω)',
    read: {
      de: 'Ω gleich M durch L, also m mal g mal d geteilt durch I mal ω. Gilt, solange Ω viel kleiner ist als ω.',
      zh: 'Ω 等于 M 除以 L，即 m 乘 g 乘 d 再除以 I 乘 ω。只要 Ω 远小于 ω 就成立。',
      en: 'Omega equals M over L, that is m times g times d divided by I times omega. Valid as long as Ω is much smaller than ω.'
    },
    symbols: [
      ['Ω', { de: 'Winkelgeschwindigkeit der Präzession in 1/s (rad/s)', zh: '进动角速度，单位 1/s（rad/s）', en: 'angular velocity of the precession in 1/s (rad/s)' }],
      ['M', { de: 'Drehmoment der Gewichtskraft um die Stütze in N·m', zh: '重力对支点的力矩，单位 N·m', en: 'torque of the weight about the support in N·m' }],
      ['L', { de: 'Drehimpuls des Rades in kg·m²/s', zh: '轮子的角动量，单位 kg·m²/s', en: 'angular momentum of the wheel in kg·m²/s' }],
      ['I', { de: 'Trägheitsmoment des Rades in kg·m², hier I = m · R²', zh: '轮子的转动惯量，单位 kg·m²，这里 I = m · R²', en: 'moment of inertia of the wheel in kg·m², here I = m · R²' }],
      ['ω', { de: 'Winkelgeschwindigkeit der Raddrehung, ω = 2π · f, in 1/s', zh: '轮子自转角速度，ω = 2π · f，单位 1/s', en: 'angular velocity of the wheel\'s spin, ω = 2π · f, in 1/s' }]
    ],
    example: {
      de: `Rad aus dem Experiment, f = 4 Hz: ω = 2π · 4 1/s = 25,1 1/s. I = 2 kg · (0,3 m)² = 0,18 kg·m². Also L = 0,18 kg·m² · 25,1 1/s = 4,52 kg·m²/s.

Das Drehmoment: M = 2 kg · 9,81 m/s² · 0,2 m = 3,92 N·m. Damit Ω = 3,92 N·m / 4,52 kg·m²/s = **0,87 1/s**.

Ein voller Umlauf ist 2π im Bogenmaß: T = 2π / Ω = 6,28 / 0,87 s = **7,2 s** – genau das, was die Simulation zeigt. Bei f = 8 Hz verdoppelt sich L, es gibt Ω = 0,43 1/s und T = 14,5 s.`,
      zh: `实验中的轮子，f = 4 Hz：ω = 2π · 4 1/s = 25.1 1/s。I = 2 kg · (0.3 m)² = 0.18 kg·m²。所以 L = 0.18 kg·m² · 25.1 1/s = 4.52 kg·m²/s。

力矩：M = 2 kg · 9.81 m/s² · 0.2 m = 3.92 N·m。于是 Ω = 3.92 N·m / 4.52 kg·m²/s = **0.87 1/s**。

转一整圈是弧度制的 2π：T = 2π / Ω = 6.28 / 0.87 s = **7.2 s**——和模拟显示的完全一致。f = 8 Hz 时 L 加倍，得到 Ω = 0.43 1/s，T = 14.5 s。`,
      en: `Wheel from the experiment, f = 4 Hz: ω = 2π · 4 1/s = 25.1 1/s. I = 2 kg · (0.3 m)² = 0.18 kg·m². So L = 0.18 kg·m² · 25.1 1/s = 4.52 kg·m²/s.

The torque: M = 2 kg · 9.81 m/s² · 0.2 m = 3.92 N·m. So Ω = 3.92 N·m / 4.52 kg·m²/s = **0.87 1/s**.

One full turn is 2π in radians: T = 2π / Ω = 6.28 / 0.87 s = **7.2 s** – exactly what the simulation shows. At f = 8 Hz L doubles, giving Ω = 0.43 1/s and T = 14.5 s.`
    },
    deeper: {
      de: 'Die Formel ist eine Näherung für schnelles Drehen. Genauer überlagert sich der gleichmäßigen Präzession eine kleine Nickbewegung der Achse, die Nutation. Sie ist umso kleiner, je schneller das Rad dreht, und klingt durch Reibung ab; beim Loslassen mit waagerechter Achse und ohne Anstoß entsteht sie, weil die Achse zuerst ein wenig absinkt. Bei sehr langsamem Drehen gilt die einfache Formel nicht mehr, dann kippt das Rad schließlich doch.',
      zh: '这个公式是对快速转动的近似。更精确地说，匀速进动上还叠加了轴的小幅点头运动，叫做章动。轮子转得越快，章动越小，并且会因摩擦而衰减；松手时轴水平且没有推动，轴会先稍微下沉，于是出现章动。转得很慢时，这个简单公式不再成立，轮子最终还是会倒下。',
      en: 'The formula is an approximation for fast spinning. More precisely, a small nodding motion of the axle, called nutation, is superimposed on the steady precession. It is the smaller the faster the wheel spins, and friction damps it; when the wheel is released with a level axle and no push, it arises because the axle first sinks a little. At very slow spin the simple formula no longer holds, and the wheel does tip over in the end.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das drehende Rad fällt nicht, weil die Schwerkraft auf es nicht wirkt.“', zh: '“转动的轮子不倒，是因为重力对它不起作用。”', en: '"The spinning wheel does not fall because gravity does not act on it."' },
      fix: {
        de: 'Die Gewichtskraft wirkt genauso wie vorher, das Drehmoment ist in beiden Fällen 3,92 N·m. Der Unterschied: Mit großem L ändert dasselbe Drehmoment nur die Richtung von L – die Achse weicht seitlich aus, statt abzusinken.',
        zh: '重力和之前完全一样，两种情况下力矩都是 3.92 N·m。区别在于：L 很大时，同样的力矩只改变 L 的方向——轴向侧面偏转，而不是下沉。',
        en: 'Gravity acts exactly as before; the torque is 3.92 N·m in both cases. The difference: with a large L the same torque changes only the direction of L – the axle swerves sideways instead of sinking.'
      }
    },
    {
      claim: { de: '„Ein Drehmoment dreht den Kreisel immer in Richtung des Drehmoments, nach unten.“', zh: '“力矩总是使陀螺朝力矩的方向转，也就是向下。”', en: '"A torque always tips the gyroscope in the direction of the torque, downwards."' },
      fix: {
        de: 'Das Drehmoment ist ein Vektor, der **waagerecht** zeigt (senkrecht zu der Ebene, in der das Rad kippen würde). Nicht der Kreisel, sondern sein Drehimpuls ändert sich in diese Richtung. Weil L entlang der Achse zeigt, wandert die Achsenspitze seitlich weg.',
        zh: '力矩是一个**水平**的矢量（垂直于倾倒的转动平面）。朝这个方向改变的是陀螺的角动量，而不是陀螺本身的位置。L 沿轴，所以轴的尖端向侧面移动。',
        en: 'The torque is a vector pointing **horizontally** (perpendicular to the plane in which the wheel would tip). It is not the gyroscope but its angular momentum that changes in this direction. Because L points along the axle, the tip of the axle moves sideways.'
      }
    },
    {
      claim: { de: '„Schneller drehen heißt auch schnellere Präzession.“', zh: '“转得越快，进动也越快。”', en: '"Spinning faster means faster precession."' },
      fix: {
        de: 'Es ist umgekehrt: Ω = M / L. Doppelte Drehzahl gibt doppeltes L und halbes Ω – 7,2 s Umlaufzeit bei 4 Hz, 14,5 s bei 8 Hz. Läuft ein Kreisel durch Reibung aus, präzediert er immer schneller, bis er kippt.',
        zh: '恰恰相反：Ω = M / L。转速加倍，L 加倍，Ω 减半——4 Hz 时转一圈 7.2 s，8 Hz 时 14.5 s。陀螺因摩擦慢下来时，进动越来越快，最后倒下。',
        en: 'It is the other way round: Ω = M / L. Double the spin gives double L and half Ω – 7.2 s per turn at 4 Hz, 14.5 s at 8 Hz. When a gyroscope runs down through friction, it precesses faster and faster until it tips over.'
      }
    },
    {
      claim: { de: '„Präzession ist dasselbe wie die Drehung des Rades.“', zh: '“进动和轮子的转动是一回事。”', en: '"Precession is the same as the spin of the wheel."' },
      fix: {
        de: 'Es sind zwei verschiedene Drehungen: Das Rad dreht sich um seine Achse (Rotation, hier 4 Hz), die **Achse selbst** wandert um die Stütze (Präzession, hier etwa 0,14 Hz). Die Formel gilt nur, wenn die Präzession viel langsamer ist als die Raddrehung.',
        zh: '这是两种不同的转动：轮子绕自己的轴转（自转，这里 4 Hz），而**轴本身**绕支架转（进动，这里约 0.14 Hz）。只有进动比轮子的转动慢得多时，公式才成立。',
        en: 'These are two different rotations: the wheel turns about its axle (spin, here 4 Hz), the **axle itself** moves round the support (precession, here about 0.14 Hz). The formula holds only if the precession is much slower than the spin of the wheel.'
      }
    }
  ],
  life: {
    de: `**Spielkreisel:** Ein schräg stehender, schnell drehender Kreisel fällt nicht um, seine Achse beschreibt einen Kegel – genau die Präzession, die du gemessen hast. Erst wenn Reibung ihn langsamer macht, kippt er.

**Kreiselkompass:** Ein schnell drehender Kreisel auf Schiffen findet mithilfe der Erddrehung die Nordrichtung, ohne Magnetfeld. Das Drehmoment, das ihn dabei ausrichtet, wirkt über die Präzession.

**Geschosse:** Gewehrläufe haben Züge, die dem Geschoss einen schnellen Drall um die Längsachse geben. Der große Drehimpuls hält es stabil, sodass es sich nicht überschlägt.

**Erdachse:** Die Erde ist ein riesiger Kreisel. Sonne und Mond ziehen an ihrem Äquatorwulst und üben ein Drehmoment auf die schräge Achse aus. Sie präzediert deshalb in rund 26 000 Jahren einmal um einen Kegel; dadurch wandert der Himmelspol und mit ihm der Polarstern.

Im nächsten Thema, **Lichtuhr und Zeitdilatation**, geht es um etwas ganz anderes: wie die Zeit selbst von der Bewegung abhängt.`,
    zh: `**玩具陀螺：** 倾斜着、快速转动的陀螺不会倒，它的轴画出一个圆锥面——正是你测量过的进动。只有摩擦使它慢下来，它才会倒。

**陀螺罗盘：** 船上快速转动的陀螺借助地球的自转找到北方，不需要磁场。使它定向的力矩是通过进动起作用的。

**枪弹：** 枪管里的膛线使弹头绕纵轴高速旋转。很大的角动量使弹头稳定，不会翻滚。

**地轴：** 地球是一个巨大的陀螺。太阳和月球吸引它的赤道隆起部分，对倾斜的地轴产生力矩。因此地轴大约每 26 000 年绕一个圆锥面进动一周；天极随之移动，北极星也随之改变。

下一个主题是**光钟与时间膨胀**，内容完全不同：时间本身如何取决于运动。`,
    en: `**Spinning tops:** a tilted, fast-spinning top does not fall over; its axis traces a cone – exactly the precession you measured. Only when friction slows it down does it tip over.

**Gyrocompass:** a fast-spinning gyroscope on a ship finds north with the help of the Earth's rotation, without any magnetic field. The torque that aligns it acts through precession.

**Bullets:** rifle barrels have grooves that give the bullet a fast spin about its long axis. The large angular momentum keeps it stable, so it does not tumble.

**Earth's axis:** the Earth is a huge gyroscope. Sun and Moon pull on its equatorial bulge and exert a torque on the tilted axis. So the axis precesses once round a cone in about 26,000 years; the celestial pole moves, and with it the pole star.

The next topic, **Light clock and time dilation**, is something quite different: how time itself depends on motion.`
  },
  quiz: [
    {
      q: {
        de: 'Das Rad aus dem Experiment (f = 4 Hz, Präzession in 7,2 s) wird so verschoben, dass seine Mitte d = 0,4 m statt 0,2 m von der Stütze entfernt ist. Masse, Radius und Drehzahl bleiben gleich. Wie lange dauert ein Präzessionsumlauf nun ungefähr?',
        zh: '实验中的轮子（f = 4 Hz，进动一圈 7.2 s）被移到轮心距支架 d = 0.4 m（原来 0.2 m）的位置。质量、半径和转速不变。现在进动一圈大约需要多久？',
        en: 'The wheel from the experiment (f = 4 Hz, precession in 7.2 s) is moved so that its centre is d = 0.4 m instead of 0.2 m from the support. Mass, radius and spin rate stay the same. About how long does one precession turn take now?'
      },
      options: [
        { de: '3,6 s', zh: '3.6 s', en: '3.6 s' },
        { de: '7,2 s', zh: '7.2 s', en: '7.2 s' },
        { de: '14,5 s', zh: '14.5 s', en: '14.5 s' }
      ],
      answer: 0,
      explain: { de: 'M = m · g · d verdoppelt sich, L bleibt gleich. Ω = M / L wird doppelt so groß, die Umlaufzeit halb so lang: 3,6 s.', zh: 'M = m · g · d 加倍，L 不变。Ω = M / L 加倍，转一圈的时间减半：3.6 s。', en: 'M = m · g · d doubles, L stays the same. Ω = M / L becomes twice as large, the time per turn half: 3.6 s.' }
    },
    {
      q: {
        de: 'Ein zweites Rad hat 4 kg Masse (fast ganz im Reifen), denselben Radius 0,3 m, denselben Abstand d = 0,2 m und dreht ebenfalls mit f = 4 Hz. Wie lange braucht seine Präzession für einen Umlauf?',
        zh: '第二个轮子质量为 4 kg（几乎全在轮胎上），半径同样是 0.3 m，距离同样是 d = 0.2 m，转速同样是 f = 4 Hz。它进动一圈需要多久？',
        en: 'A second wheel has a mass of 4 kg (almost all in the tyre), the same radius 0.3 m, the same distance d = 0.2 m and also spins at f = 4 Hz. How long does its precession take for one turn?'
      },
      options: [
        { de: '7,2 s', zh: '7.2 s', en: '7.2 s' },
        { de: '3,6 s', zh: '3.6 s', en: '3.6 s' },
        { de: '14,5 s', zh: '14.5 s', en: '14.5 s' }
      ],
      answer: 0,
      explain: { de: 'Die doppelte Masse verdoppelt M = m · g · d, aber auch I = m · R² und damit L. Das Verhältnis Ω = M / L bleibt gleich: 7,2 s.', zh: '质量加倍使 M = m · g · d 加倍，同时 I = m · R² 和 L 也加倍。比值 Ω = M / L 不变：7.2 s。', en: 'Double the mass doubles M = m · g · d, but also I = m · R² and so L. The ratio Ω = M / L stays the same: 7.2 s.' }
    },
    {
      q: {
        de: 'Ein Kreisel präzediert gleichmäßig. Durch Lagerreibung wird er langsam langsamer, ohne dass sich das Drehmoment ändert. Was geschieht mit der Präzession, solange die Formel gilt?',
        zh: '一个陀螺匀速进动。由于轴承摩擦，它的转速慢慢降低，而力矩不变。只要公式成立，进动会怎样变化？',
        en: 'A gyroscope precesses steadily. Bearing friction slowly lowers its spin rate while the torque stays the same. What happens to the precession as long as the formula holds?'
      },
      options: [
        { de: 'Sie wird schneller, weil L kleiner wird.', zh: '变快，因为 L 变小。', en: 'It gets faster, because L gets smaller.' },
        { de: 'Sie wird langsamer, weil das Rad langsamer dreht.', zh: '变慢，因为轮子转得更慢。', en: 'It gets slower, because the wheel spins slower.' },
        { de: 'Sie bleibt gleich, weil M gleich bleibt.', zh: '不变，因为 M 不变。', en: 'It stays the same, because M stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Ω = M / L: Bei gleichem M und kleinerem L ist Ω größer. Läuft der Kreisel weiter aus, wird die Näherung schlecht und er kippt schließlich.', zh: 'Ω = M / L：M 不变、L 变小，Ω 就变大。陀螺继续减速，近似就不再成立，最终倒下。', en: 'Ω = M / L: with the same M and a smaller L, Ω is larger. If the gyroscope keeps running down, the approximation fails and it finally tips over.' }
    }
  ],
  ledger: [
    { v: 19.6, calc: () => 2 * 9.81, note: 'weight of the wheel in N (rounded)' },
    { v: 3.92, calc: () => 2 * 9.81 * 0.2, note: 'torque M = m g d in N·m' },
    { v: 0.18, calc: () => 2 * 0.3 * 0.3, note: 'moment of inertia I = m R²' },
    { v: 2.26, calc: () => 0.18 * 2 * Math.PI * 2, note: 'L at f = 2 Hz' },
    { v: 4.52, calc: () => 0.18 * 2 * Math.PI * 4, note: 'L at f = 4 Hz' },
    { v: 9.05, calc: () => 0.18 * 2 * Math.PI * 8, note: 'L at f = 8 Hz' },
    { v: 3.6, calc: () => 2 * Math.PI / (3.924 / (0.18 * 2 * Math.PI * 2)), note: 'precession turn time at f = 2 Hz in s' },
    { v: 7.2, calc: () => 2 * Math.PI / (3.924 / (0.18 * 2 * Math.PI * 4)), note: 'precession turn time at f = 4 Hz in s' },
    { v: 14.5, calc: () => 2 * Math.PI / (3.924 / (0.18 * 2 * Math.PI * 8)), note: 'precession turn time at f = 8 Hz in s' },
    { v: 25.1, calc: () => 2 * Math.PI * 4, note: 'ω at f = 4 Hz' },
    { v: 0.87, calc: () => 3.924 / (0.18 * 2 * Math.PI * 4), note: 'Ω at f = 4 Hz' },
    { v: 0.43, calc: () => 3.924 / (0.18 * 2 * Math.PI * 8), note: 'Ω at f = 8 Hz' },
    { v: 6.28, calc: () => 2 * Math.PI, note: '2π' },
    { v: 0.14, calc: () => 1 / 7.2, note: 'precession frequency at f = 4 Hz in Hz' }
  ]
});
