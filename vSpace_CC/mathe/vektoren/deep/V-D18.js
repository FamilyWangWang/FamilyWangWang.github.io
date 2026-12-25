/* V-D18 · Wissen: Euler-Winkel und Gimbal Lock / 欧拉角与万向节锁 / Euler angles and gimbal lock */
Lab.deep({
  id: 'V-D18',
  lead: {
    de: 'Die Lage eines Körpers im Raum lässt sich durch drei Drehwinkel beschreiben: Gieren ψ, Nicken θ und Rollen φ. Bei θ = ±90° fallen aber zwei Drehachsen zusammen. Dann drehen Gieren und Rollen um dieselbe Achse – das ist der [[gimbal_lock|Gimbal Lock]].',
    zh: '物体在空间中的姿态可以用三个旋转角描述：偏航 ψ、俯仰 θ 和滚转 φ。但在 θ = ±90° 时，两条转轴会重合。这时偏航和滚转绕同一条轴转动——这就是[[gimbal_lock]]。',
    en: 'The attitude of a body in space can be described by three angles of rotation: yaw ψ, pitch θ and roll φ. At θ = ±90°, however, two rotation axes coincide. Then yaw and roll turn about the same axis – this is [[gimbal_lock|gimbal lock]].'
  },
  seen: {
    de: `Im Experiment steckte ein Flugzeug in drei Ringen, einer [[kardanische_aufhaengung|kardanischen Aufhängung]]. Unter dem Bild stand jeweils, wohin Nase und Flügel zeigen und welchen Winkel Gierachse und Rollachse einschließen. Die Achse x₃ zeigt nach oben. In der Ausgangslage zeigt die Nase nach (1 | 0 | 0), der Flügel nach (0 | 1 | 0), und der Winkel ist 90°.

Zuerst hast du die Nase nach „Nordosten“ (ψ = 45°) und 30° nach oben gerichtet. Angezeigt wurde die Nase (0,61 | 0,61 | 0,50), der Flügel (−0,71 | 0,71 | 0) und der Winkel 60°. Der Flügel blieb also waagerecht, die Rollachse hat sich der Gierachse genähert.

Dann hast du vorhergesagt und geprüft, was bei θ = 90° passiert: Die Nase zeigt nach (0 | 0 | 1), die Rollachse steht senkrecht wie die Gierachse, der Winkel ist 0°. Der rote und der blaue Ring lagen in einer Ebene.

Zuletzt kamst du mit zwei verschiedenen Einstellungen zur selben Lage:

<table><tr><th>ψ</th><th>θ</th><th>φ</th><th>Nase</th><th>Flügel</th></tr><tr><td>30°</td><td>90°</td><td>0°</td><td>(0 | 0 | 1)</td><td>(−0,50 | 0,87 | 0)</td></tr><tr><td>0°</td><td>90°</td><td>30°</td><td>(0 | 0 | 1)</td><td>(−0,50 | 0,87 | 0)</td></tr></table>`,
    zh: `实验中，一架飞机装在三个环里，即[[kardanische_aufhaengung]]。画面下方显示机头和机翼指向哪里，以及偏航轴与滚转轴的夹角。x₃ 轴竖直向上。在初始位置，机头指向 (1 | 0 | 0)，机翼指向 (0 | 1 | 0)，夹角为 90°。

首先你让机头朝“东北”（ψ = 45°）并向上抬 30°。显示结果是：机头 (0.61 | 0.61 | 0.50)，机翼 (−0.71 | 0.71 | 0)，夹角 60°。可见机翼仍保持水平，而滚转轴向偏航轴靠近了。

接着你预测并验证了 θ = 90° 时的情况：机头指向 (0 | 0 | 1)，滚转轴和偏航轴一样竖直，夹角为 0°。红环和蓝环位于同一个平面。

最后，你用两组不同的设置得到了同一个姿态：

<table><tr><th>ψ</th><th>θ</th><th>φ</th><th>机头</th><th>机翼</th></tr><tr><td>30°</td><td>90°</td><td>0°</td><td>(0 | 0 | 1)</td><td>(−0.50 | 0.87 | 0)</td></tr><tr><td>0°</td><td>90°</td><td>30°</td><td>(0 | 0 | 1)</td><td>(−0.50 | 0.87 | 0)</td></tr></table>`,
    en: `In the experiment an aircraft sat in three rings, a [[kardanische_aufhaengung|gimbal]]. Below the picture you could read where the nose and the wing point and which angle the yaw axis and roll axis enclose. The x₃ axis points upwards. In the starting position the nose points to (1 | 0 | 0), the wing to (0 | 1 | 0), and the angle is 90°.

First you pointed the nose "north-east" (ψ = 45°) and 30° upwards. The display showed nose (0.61 | 0.61 | 0.50), wing (−0.71 | 0.71 | 0) and angle 60°. So the wing stayed horizontal, while the roll axis moved closer to the yaw axis.

Then you predicted and checked what happens at θ = 90°: the nose points to (0 | 0 | 1), the roll axis is vertical like the yaw axis, the angle is 0°. The red and the blue ring lay in one plane.

Finally you reached the same attitude with two different settings:

<table><tr><th>ψ</th><th>θ</th><th>φ</th><th>nose</th><th>wing</th></tr><tr><td>30°</td><td>90°</td><td>0°</td><td>(0 | 0 | 1)</td><td>(−0.50 | 0.87 | 0)</td></tr><tr><td>0°</td><td>90°</td><td>30°</td><td>(0 | 0 | 1)</td><td>(−0.50 | 0.87 | 0)</td></tr></table>`
  },
  why: {
    de: `**Drei Drehungen nacheinander.** Stell dir vor, du richtest ein Fernrohr aus: erst in die Himmelsrichtung schwenken (ψ), dann heben (θ), dann um die eigene Längsachse drehen (φ). Die Reihenfolge gehört zur Beschreibung, denn Drehungen um verschiedene Achsen lassen sich im Allgemeinen nicht vertauschen.

**Drei Achsen, drei Freiheitsgrade.** Ändert man einen der Winkel ein wenig, dreht sich das Flugzeug um die zugehörige Achse:

<ul><li>ψ: um die senkrechte Gierachse (0 | 0 | 1),</li><li>θ: um die Nickachse, die immer waagerecht ist,</li><li>φ: um die Rollachse, also um die Richtung der Nase.</li></ul>

Kleine Drehungen kann man wie Vektoren entlang der Achsen addieren. Um **jede** kleine Drehung zu erzeugen, müssen die drei Achsenrichtungen den ganzen Raum aufspannen. Sie dürfen also nicht in einer Ebene liegen.

**Wann liegen sie in einer Ebene?** Die Nickachse steht senkrecht auf der Gierachse und auf der Rollachse. Gierachse und Rollachse schließen den Winkel 90° − |θ| ein. Solange dieser Winkel nicht 0° ist, spannen sie eine Ebene auf, und die Nickachse zeigt aus ihr heraus: drei unabhängige Richtungen. Bei θ = ±90° ist der Winkel 0°. Gierachse und Rollachse sind dann dieselbe Gerade. Übrig bleiben nur zwei Richtungen, und diese spannen nur eine Ebene auf.

**Was fehlt?** Bei θ = 90° kann man noch um die Senkrechte drehen und um die Nickachse. Diese liegt nur bei φ = 0° (oder 180°) entlang der Flügel. Die waagerechte Drehachse senkrecht zur Nickachse lässt sich durch eine kleine Änderung der Winkel nicht erzeugen.

**Schon in der Nähe wird es eng.** Bei θ = 75° schließen Gierachse und Rollachse nur noch 15° ein. Die drei Richtungen sind zwar noch unabhängig, aber zwei davon zeigen fast gleich. Um in die fast fehlende Richtung zu drehen, müssen sich ψ und φ stark und gegensinnig ändern. Deshalb meidet man in der Technik nicht nur die Stelle θ = 90°, sondern auch ihre Umgebung.

Am Flugzeug selbst ist dabei nichts kaputt: Die Lage „Nase nach oben“ gibt es ganz normal. Nur ihre Beschreibung durch die drei Winkel ist dort nicht mehr eindeutig. Ähnlich ist es am Nordpol: Der Ort existiert, aber seine geografische Länge ist nicht festgelegt.`,
    zh: `**依次进行的三次旋转。** 想象你在调整一架望远镜：先水平转向某个方位（ψ），再抬高（θ），最后绕自身的纵轴转动（φ）。次序是这种描述的一部分，因为绕不同轴的旋转一般不能交换。

**三条轴，三个自由度。** 让某一个角改变一点，飞机就绕相应的轴转动：

<ul><li>ψ：绕竖直的偏航轴 (0 | 0 | 1)，</li><li>θ：绕俯仰轴，它总是水平的，</li><li>φ：绕滚转轴，也就是机头所指的方向。</li></ul>

微小的旋转可以像沿轴方向的向量那样相加。要产生**任意**的微小旋转，这三条轴的方向必须张成整个空间，也就是说不能在同一个平面内。

**它们什么时候在同一平面内？** 俯仰轴既垂直于偏航轴，也垂直于滚转轴。偏航轴与滚转轴的夹角是 90° − |θ|。只要这个角不是 0°，两条轴就张成一个平面，而俯仰轴指向这个平面之外：三个线性无关的方向。在 θ = ±90° 时夹角为 0°，偏航轴和滚转轴成了同一条直线。只剩下两个方向，它们只能张成一个平面。

**缺少了什么？** 在 θ = 90° 时，仍可以绕竖直轴转，也可以绕俯仰轴转。俯仰轴只有在 φ = 0°（或 180°）时才沿着机翼方向。而与俯仰轴垂直的水平转轴，无法靠角度的微小改变产生。

**在它附近就已经很别扭。** 在 θ = 75° 时，偏航轴与滚转轴的夹角只剩 15°。三个方向虽然仍线性无关，但其中两个几乎一致。要朝那个快要缺失的方向转动，ψ 和 φ 必须大幅度地反向改变。所以在技术上，不仅要避开 θ = 90° 这一点，还要避开它的邻近区域。

飞机本身并没有问题：“机头朝上”是一个完全正常的姿态。只是在那里，用三个角来描述它不再唯一。北极点也类似：这个地点确实存在，但它的经度无法确定。`,
    en: `**Three rotations one after the other.** Imagine aiming a telescope: first swing it to a compass direction (ψ), then raise it (θ), then turn it about its own long axis (φ). The order belongs to the description, because rotations about different axes cannot in general be swapped.

**Three axes, three degrees of freedom.** If you change one angle a little, the aircraft turns about the corresponding axis:

<ul><li>ψ: about the vertical yaw axis (0 | 0 | 1),</li><li>θ: about the pitch axis, which is always horizontal,</li><li>φ: about the roll axis, that is, about the direction of the nose.</li></ul>

Small rotations can be added like vectors along their axes. To produce **every** small rotation, the three axis directions must span the whole space. So they must not lie in one plane.

**When do they lie in one plane?** The pitch axis is perpendicular to the yaw axis and to the roll axis. The yaw axis and roll axis enclose the angle 90° − |θ|. As long as this angle is not 0°, they span a plane, and the pitch axis points out of it: three independent directions. At θ = ±90° the angle is 0°. Yaw axis and roll axis are then the same line. Only two directions remain, and they span only a plane.

**What is missing?** At θ = 90° you can still turn about the vertical and about the pitch axis. This runs along the wings only for φ = 0° (or 180°). The horizontal rotation axis perpendicular to the pitch axis cannot be produced by a small change of the angles.

**It gets tight even nearby.** At θ = 75° the yaw axis and roll axis enclose only 15°. The three directions are still independent, but two of them point almost the same way. To turn in the nearly missing direction, ψ and φ have to change a lot and in opposite senses. That is why engineers avoid not only the point θ = 90° but also its neighbourhood.

The aircraft itself is fine: "nose up" is a perfectly normal attitude. Only its description by the three angles is no longer unique there. The North Pole is similar: the place exists, but its longitude is not fixed.`
  },
  formula: {
    intro: {
      de: 'Jede Drehung ist eine Matrix. R₃ dreht um die x₃-Achse, R₂ um die x₂-Achse, R₁ um die x₁-Achse. Die Matrix ganz rechts wirkt zuerst auf den Vektor. Das Minuszeichen bei θ sorgt dafür, dass ein positiver Winkel die Nase hebt.',
      zh: '每个旋转都是一个矩阵。R₃ 绕 x₃ 轴旋转，R₂ 绕 x₂ 轴，R₁ 绕 x₁ 轴。最右边的矩阵最先作用在向量上。θ 前的负号使得正角度让机头抬起。',
      en: 'Every rotation is a matrix. R₃ rotates about the x₃ axis, R₂ about the x₂ axis, R₁ about the x₁ axis. The matrix on the far right acts on the vector first. The minus sign at θ makes a positive angle raise the nose.'
    },
    eq: 'R = R₃(ψ) · R₂(−θ) · R₁(φ)    n⃗ = (cos θ · cos ψ | cos θ · sin ψ | sin θ)',
    read: {
      de: 'Die Gesamtdrehung R ist R drei von psi mal R zwei von minus theta mal R eins von phi. Die Nasenrichtung n ist das Bild des ersten Basisvektors.',
      zh: '总旋转 R 等于 R₃(ψ) 乘 R₂(−θ) 乘 R₁(φ)。机头方向 n 是第一个基向量的像。',
      en: 'The total rotation R is R three of psi times R two of minus theta times R one of phi. The nose direction n is the image of the first basis vector.'
    },
    symbols: [
      ['ψ', { de: 'Gierwinkel (Grad): Drehung um die senkrechte Achse', zh: '偏航角（度）：绕竖直轴的旋转', en: 'yaw angle (degrees): rotation about the vertical axis' }],
      ['θ', { de: 'Nickwinkel (Grad): Nase hoch ist positiv, von −90° bis 90°', zh: '俯仰角（度）：机头向上为正，范围 −90° 到 90°', en: 'pitch angle (degrees): nose up is positive, from −90° to 90°' }],
      ['φ', { de: 'Rollwinkel (Grad): Drehung um die Längsachse', zh: '滚转角（度）：绕纵轴的旋转', en: 'roll angle (degrees): rotation about the long axis' }],
      ['n⃗', { de: 'Richtung der Nase, ein Vektor der Länge 1', zh: '机头方向，长度为 1 的向量', en: 'direction of the nose, a vector of length 1' }]
    ],
    example: {
      de: `ψ = 45°, θ = 30°:

n⃗ = (cos 30° · cos 45° | cos 30° · sin 45° | sin 30°) ≈ **(0,61 | 0,61 | 0,50)**.

Der Rollwinkel kommt nicht vor: Rollen dreht um die Nase selbst und ändert ihre Richtung nicht. Das [[skalarprodukt|Skalarprodukt]] mit der Gierachse (0 | 0 | 1) ist sin 30° = 0,50. Also schließen die beiden Achsen den Winkel 60° ein.`,
      zh: `ψ = 45°，θ = 30°：

n⃗ = (cos 30° · cos 45° | cos 30° · sin 45° | sin 30°) ≈ **(0.61 | 0.61 | 0.50)**。

滚转角没有出现：滚转是绕机头方向本身转动，不改变这个方向。它与偏航轴 (0 | 0 | 1) 的[[skalarprodukt]]是 sin 30° = 0.50，所以两条轴的夹角是 60°。`,
      en: `ψ = 45°, θ = 30°:

n⃗ = (cos 30° · cos 45° | cos 30° · sin 45° | sin 30°) ≈ **(0.61 | 0.61 | 0.50)**.

The roll angle does not appear: rolling turns about the nose itself and does not change its direction. The [[skalarprodukt|dot product]] with the yaw axis (0 | 0 | 1) is sin 30° = 0.50. So the two axes enclose the angle 60°.`
    },
    deeper: {
      de: `**Beweis, dass bei θ = 90° nur ψ + φ zählt.** Multipliziert man die drei Matrizen mit θ = 90° aus und fasst mit den Additionstheoremen zusammen, erhält man die Zeilen

R = ( 0 | −sin(ψ + φ) | −cos(ψ + φ) ), ( 0 | cos(ψ + φ) | −sin(ψ + φ) ), ( 1 | 0 | 0 ).

Nur die Summe ψ + φ kommt vor. Bei θ = −90° steht entsprechend nur ψ − φ in der Matrix.

Die Winkel Gieren, Nicken, Rollen heißen genauer Tait-Bryan-Winkel; oft nennt man auch sie Euler-Winkel.`,
      zh: `**证明 θ = 90° 时只有 ψ + φ 起作用。** 取 θ = 90°，把三个矩阵乘开，再用两角和公式合并，得到矩阵的三行：

R = ( 0 | −sin(ψ + φ) | −cos(ψ + φ) )，( 0 | cos(ψ + φ) | −sin(ψ + φ) )，( 1 | 0 | 0 )。

其中只出现和 ψ + φ。同理，θ = −90° 时矩阵里只有 ψ − φ。

偏航、俯仰、滚转这组角更准确的名称是泰特–布赖恩角，人们也常把它们叫作欧拉角。`,
      en: `**Proof that at θ = 90° only ψ + φ counts.** Multiply the three matrices with θ = 90° and simplify with the angle addition formulas. The rows are

R = ( 0 | −sin(ψ + φ) | −cos(ψ + φ) ), ( 0 | cos(ψ + φ) | −sin(ψ + φ) ), ( 1 | 0 | 0 ).

Only the sum ψ + φ appears. At θ = −90° the matrix likewise contains only ψ − φ.

The angles yaw, pitch and roll are more precisely called Tait–Bryan angles; they are often called Euler angles too.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Gimbal Lock klemmt alles, das Flugzeug kann sich gar nicht mehr drehen.“', zh: '“万向节锁时一切都卡住了，飞机完全不能转动。”', en: '"In gimbal lock everything jams and the aircraft cannot rotate at all."' },
      fix: {
        de: 'Es fehlt nur **eine** Richtung. Um die Senkrechte und um die Nickachse lässt sich weiter drehen. Für die fehlende Richtung müsste man erst ψ und φ sprunghaft stark ändern (um +90° und −90°); die Lage bleibt dabei gleich.',
        zh: '缺少的只是**一个**方向。仍然可以绕竖直轴和俯仰轴转动。要沿缺少的方向转，必须先让 ψ 和 φ 发生很大的跳变（分别改变 +90° 和 −90°），而姿态保持不变。',
        en: 'Only **one** direction is missing. You can still turn about the vertical and about the pitch axis. For the missing direction ψ and φ would first have to jump by a large amount (by +90° and −90°); the attitude stays the same.'
      }
    },
    {
      claim: { de: '„Bei θ = 90° wird die Drehmatrix unbrauchbar, ihre Determinante ist 0.“', zh: '“θ = 90° 时旋转矩阵失效，它的行列式为 0。”', en: '"At θ = 90° the rotation matrix becomes useless, its determinant is 0."' },
      fix: {
        de: 'Jede Drehmatrix hat die Determinante 1, auch hier. Sie beschreibt die Lage einwandfrei. Entartet ist nur die Zuordnung der drei Winkel zur Lage: Viele Paare (ψ, φ) liefern dieselbe Matrix.',
        zh: '任何旋转矩阵的行列式都是 1，这里也一样。它完全能正确描述这个姿态。退化的只是“三个角 → 姿态”这个对应：许多组 (ψ, φ) 给出同一个矩阵。',
        en: 'Every rotation matrix has determinant 1, here too. It describes the attitude perfectly. Only the assignment from the three angles to the attitude degenerates: many pairs (ψ, φ) give the same matrix.'
      }
    },
    {
      claim: { de: '„Die Reihenfolge von Gieren, Nicken und Rollen ist egal.“', zh: '“偏航、俯仰、滚转的次序无所谓。”', en: '"The order of yaw, pitch and roll does not matter."' },
      fix: {
        de: 'Matrizen darf man im Allgemeinen nicht vertauschen. Dieselben drei Zahlen ergeben in anderer Reihenfolge meist eine andere Lage. Darum gehört zu Euler-Winkeln immer die Angabe der Reihenfolge.',
        zh: '矩阵一般不能交换次序。同样的三个数按别的次序使用，通常会得到不同的姿态。所以给出欧拉角时总要同时说明次序。',
        en: 'Matrices cannot in general be swapped. The same three numbers in another order usually give a different attitude. So Euler angles always come with a stated order.'
      }
    }
  ],
  life: {
    de: `**Raumfahrt:** Die Apollo-Raumschiffe maßen ihre Lage mit einer Trägheitsplattform in drei Ringen. Die Besatzung musste Lagen nahe der Kardansperre meiden.

**Kamera-Stabilisatoren:** Ein Gimbal mit drei Motorachsen hält die Kamera ruhig. Stehen dabei zwei Achsen parallel, geht auch ihm eine Drehrichtung verloren.

**Computergrafik und Navigation:** Intern rechnet man meist mit Drehmatrizen oder Quaternionen. Die drei Winkel sind vor allem für Menschen anschaulich.

Als Nächstes folgt **Kleinste Quadrate als Projektion**: Dort hilft dir wieder das Bild im dreidimensionalen Raum, um die beste Gerade durch Messpunkte zu finden.`,
    zh: `**航天：** 阿波罗飞船用装在三个环里的惯性平台测量姿态。宇航员必须避开接近万向节锁的姿态。

**相机稳定器：** 三轴电机云台让相机保持平稳。如果其中两条轴变得平行，它同样会失去一个转动方向。

**计算机图形学与导航：** 内部计算大多使用旋转矩阵或四元数。三个角主要是为了让人看得直观。

下一课是**最小二乘法与投影**：在那里，三维空间中的图像再次帮助你找到穿过测量点的最佳直线。`,
    en: `**Spaceflight:** the Apollo spacecraft measured their attitude with an inertial platform in three rings. The crew had to avoid attitudes close to gimbal lock.

**Camera stabilisers:** a gimbal with three motor axes keeps the camera steady. If two of its axes become parallel, it too loses one direction of rotation.

**Computer graphics and navigation:** internal calculations mostly use rotation matrices or quaternions. The three angles are mainly there because people find them easy to picture.

Next comes **Least squares as a projection**: there a picture in three-dimensional space again helps you find the best line through data points.`
  },
  quiz: [
    {
      q: { de: 'Das Gerät steht auf ψ = 90°, θ = 30°, φ = 0°. Wohin zeigt die Nase?', zh: '装置设为 ψ = 90°，θ = 30°，φ = 0°。机头指向哪里？', en: 'The device is set to ψ = 90°, θ = 30°, φ = 0°. Where does the nose point?' },
      options: [
        { de: '(0 | 0,87 | 0,50)', zh: '(0 | 0.87 | 0.50)', en: '(0 | 0.87 | 0.50)' },
        { de: '(0,87 | 0 | 0,50)', zh: '(0.87 | 0 | 0.50)', en: '(0.87 | 0 | 0.50)' },
        { de: '(0 | 0,50 | 0,87)', zh: '(0 | 0.50 | 0.87)', en: '(0 | 0.50 | 0.87)' },
        { de: '(0 | 0,87 | −0,50)', zh: '(0 | 0.87 | −0.50)', en: '(0 | 0.87 | −0.50)' }
      ],
      answer: 0,
      explain: { de: 'n⃗ = (cos 30° · cos 90° | cos 30° · sin 90° | sin 30°) ≈ (0 | 0,87 | 0,50). Positives θ hebt die Nase.', zh: 'n⃗ = (cos 30° · cos 90° | cos 30° · sin 90° | sin 30°) ≈ (0 | 0.87 | 0.50)。θ 为正时机头抬起。', en: 'n⃗ = (cos 30° · cos 90° | cos 30° · sin 90° | sin 30°) ≈ (0 | 0.87 | 0.50). Positive θ raises the nose.' }
    },
    {
      q: { de: 'Bei θ = 90° ist ψ = 40° und φ = 20° eingestellt. Welche Einstellung mit θ = 90° ergibt dieselbe Lage?', zh: '在 θ = 90° 时设 ψ = 40°，φ = 20°。哪一组设置（θ = 90°）给出相同的姿态？', en: 'At θ = 90° the settings are ψ = 40° and φ = 20°. Which setting with θ = 90° gives the same attitude?' },
      options: [
        { de: 'ψ = 0°, φ = 60°', zh: 'ψ = 0°，φ = 60°', en: 'ψ = 0°, φ = 60°' },
        { de: 'ψ = 0°, φ = 20°', zh: 'ψ = 0°，φ = 20°', en: 'ψ = 0°, φ = 20°' },
        { de: 'ψ = 20°, φ = 20°', zh: 'ψ = 20°，φ = 20°', en: 'ψ = 20°, φ = 20°' },
        { de: 'ψ = 0°, φ = −20°', zh: 'ψ = 0°，φ = −20°', en: 'ψ = 0°, φ = −20°' }
      ],
      answer: 0,
      explain: { de: 'Bei θ = 90° zählt nur ψ + φ. Hier ist die Summe 60°, und nur ψ = 0°, φ = 60° hat dieselbe Summe.', zh: 'θ = 90° 时只有 ψ + φ 起作用。这里和为 60°，只有 ψ = 0°、φ = 60° 的和相同。', en: 'At θ = 90° only ψ + φ counts. Here the sum is 60°, and only ψ = 0°, φ = 60° has the same sum.' }
    },
    {
      q: { de: 'Warum geht bei θ = 90° ein Freiheitsgrad verloren?', zh: '为什么在 θ = 90° 时会失去一个自由度？', en: 'Why is a degree of freedom lost at θ = 90°?' },
      options: [
        { de: 'Die Richtungen der drei Drehachsen spannen nur noch eine Ebene auf.', zh: '三条转轴的方向只能张成一个平面。', en: 'The directions of the three rotation axes span only a plane.' },
        { de: 'Um die senkrechte Achse kann man nicht mehr drehen.', zh: '再也不能绕竖直轴转动。', en: 'You can no longer turn about the vertical axis.' },
        { de: 'Die Determinante der Drehmatrix wird 0.', zh: '旋转矩阵的行列式变为 0。', en: 'The determinant of the rotation matrix becomes 0.' },
        { de: 'Die Nickachse fällt mit der Gierachse zusammen.', zh: '俯仰轴与偏航轴重合。', en: 'The pitch axis coincides with the yaw axis.' }
      ],
      answer: 0,
      explain: { de: 'Gierachse und Rollachse sind dann dieselbe Gerade. Mit der Nickachse bleiben nur zwei unabhängige Richtungen.', zh: '这时偏航轴和滚转轴是同一条直线。加上俯仰轴，只剩两个线性无关的方向。', en: 'Yaw axis and roll axis are then the same line. With the pitch axis only two independent directions remain.' }
    }
  ],
  ledger: [
    { v: 0.61, calc: () => Math.cos(Math.PI / 6) * Math.cos(Math.PI / 4), note: 'nose x1,x2 at psi 45, th 30' },
    { v: 0.50, calc: () => Math.sin(Math.PI / 6), note: 'nose x3 at th 30' },
    { v: 0.71, calc: () => Math.SQRT1_2, note: 'wing components at psi 45, th 30, roll 0' },
    { v: 60, calc: () => 90 - 30, note: 'angle yaw/roll axis at th 30' },
    { v: 0.50, calc: () => Math.sin(Math.PI / 6), note: 'wing x1 at th 90, psi+phi 30 (negative)' },
    { v: 0.87, calc: () => Math.cos(Math.PI / 6), note: 'wing x2 at th 90, psi+phi 30; quiz 1' },
    { v: 60, calc: () => 40 + 20, note: 'quiz 2 sum' },
    { v: 15, calc: () => 90 - 75, note: 'angle yaw/roll axis at th 75' }
  ]
});
