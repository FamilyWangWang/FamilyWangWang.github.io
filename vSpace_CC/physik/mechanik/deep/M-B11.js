/* M-B11 · Wissen: Schwerpunkt und Standfestigkeit / 重心与稳度 / Centre of gravity and stability */
Lab.deep({
  id: 'M-B11',
  lead: {
    de: 'Die Gewichtskraft eines Körpers greift im [[schwerpunkt|Schwerpunkt]] S an. Ein Körper kippt um, sobald das [[lot|Lot]] von S nach unten außerhalb der Kante auf den Boden trifft. Breite Grundfläche und tiefer Schwerpunkt machen ihn [[standfestigkeit|standfest]].',
    zh: '物体的重力作用在[[schwerpunkt]] S 上。只要从 S 向下的[[lot]]落在支撑边以外，物体就会翻倒。底面宽、重心低，物体就[[standfestigkeit]]好。',
    en: 'The weight of a body acts at its [[schwerpunkt|centre of gravity]] S. A body tips over as soon as the [[lot|plumb line]] from S meets the ground outside the edge. A wide base and a low centre of gravity make it [[standfestigkeit|stable]].'
  },
  seen: {
    de: `Im Labor stand ein Körper aus gleichmäßigem Material, den du um seine rechte untere Kante kippen konntest. Der rote Punkt S ist der Schwerpunkt, die gestrichelte Linie das Lot nach unten. Bei einem gleichmäßig gefüllten Quader liegt S genau in der Mitte.

Beim **hohen Körper** (20 cm breit, 40 cm hoch) liegt S 20 cm über dem Boden. Bei 25° fiel er zurück, bei 30° kippte er um. Das Lot war grün, solange es innerhalb der Kante traf, und rot, sobald es außerhalb lag.

Dann hast du drei Formen verglichen:

<table><tr><th>Körper</th><th>fällt noch zurück bei</th><th>kippt ab</th><th>Grenze (berechnet)</th></tr><tr><td>flach (40 × 20 cm)</td><td>60°</td><td>65°</td><td>63,4°</td></tr><tr><td>würfelig (30 × 36 cm)</td><td>35°</td><td>40°</td><td>39,8°</td></tr><tr><td>hoch (20 × 40 cm)</td><td>25°</td><td>30°</td><td>26,6°</td></tr></table>

Das Gerät springt in Schritten von 5°. Die Grenze liegt deshalb nie genau auf einem Messwert, sondern zwischen dem letzten „zurück“ und dem ersten „kippt“. Das Labor zeigt die Grenze nicht als Zahl an: Die Werte in der letzten Spalte sind berechnet (siehe unten).

Zuletzt hast du unten im hohen Körper ein schweres Gewicht eingebaut. Im Modell sank der Schwerpunkt dadurch von 20 cm auf 13 cm (das Labor zeigt ihn als roten Punkt, nicht als Zahl). Jetzt fiel der Körper bei 35° noch zurück und kippte erst bei 40° – die berechnete Grenze stieg von 26,6° auf 37,6°.`,
    zh: `实验室里有一个材质均匀的物体，你可以让它绕右下边倾斜。红点 S 是重心，虚线是向下的铅垂线。对于均匀填充的长方体，S 正好在中心。

**高物体**（宽 20 cm，高 40 cm）的 S 离地 20 cm。25° 时它倒回去，30° 时翻倒。铅垂线落在支撑边以内时是绿色，落到外面就变成红色。

然后你比较了三种形状：

<table><tr><th>物体</th><th>最大仍倒回的角</th><th>开始翻倒的角</th><th>临界角（计算值）</th></tr><tr><td>扁（40 × 20 cm）</td><td>60°</td><td>65°</td><td>63.4°</td></tr><tr><td>近似立方体（30 × 36 cm）</td><td>35°</td><td>40°</td><td>39.8°</td></tr><tr><td>高（20 × 40 cm）</td><td>25°</td><td>30°</td><td>26.6°</td></tr></table>

装置每次跳 5°。所以临界角从来不正好落在测量值上，而是在最后一个“倒回”和第一个“翻倒”之间。实验室并不直接显示临界角：最后一列的数值是计算出来的（见下文）。

最后你在高物体底部装了一个重物。在模型中重心因此从 20 cm 降到 13 cm（实验室用红点表示，不显示数字）。这时它在 35° 仍会倒回，到 40° 才翻倒——计算得到的临界角从 26.6° 升到 37.6°。`,
    en: `In the lab there was a body of uniform material that you could tilt about its right bottom edge. The red dot S is the centre of gravity, the dashed line the plumb line downwards. For a uniformly filled box, S lies exactly in the middle.

The **tall body** (20 cm wide, 40 cm high) has S 20 cm above the ground. At 25° it fell back, at 30° it tipped over. The plumb line was green while it met the ground inside the edge and red as soon as it lay outside.

Then you compared three shapes:

<table><tr><th>Body</th><th>still falls back at</th><th>tips from</th><th>limit (calculated)</th></tr><tr><td>flat (40 × 20 cm)</td><td>60°</td><td>65°</td><td>63.4°</td></tr><tr><td>cube-like (30 × 36 cm)</td><td>35°</td><td>40°</td><td>39.8°</td></tr><tr><td>tall (20 × 40 cm)</td><td>25°</td><td>30°</td><td>26.6°</td></tr></table>

The device moves in steps of 5°. So the limit never lies exactly on a reading, but between the last "falls back" and the first "tips". The lab does not display the limit as a number: the values in the last column are calculated (see below).

Finally you built a heavy weight into the bottom of the tall body. In the model the centre of gravity thus dropped from 20 cm to 13 cm (the lab shows it as the red dot, not as a number). Now the body still fell back at 35° and only tipped at 40° – the calculated limit rose from 26.6° to 37.6°.`
  },
  why: {
    de: `Jedes Teilchen des Körpers wird von der Erde angezogen. Alle diese kleinen Kräfte wirken zusammen wie **eine** Kraft, die im Schwerpunkt angreift und senkrecht nach unten zeigt.

Der Körper kippt um seine Kante wie ein Hebel um seinen Drehpunkt. Trifft das Lot **innerhalb** der Kante den Boden, dreht die Gewichtskraft den Körper zurück auf die Grundfläche. Trifft es **außerhalb** auf, dreht sie ihn weiter – er kippt. Genau auf der Grenze liegt S senkrecht über der Kante, und der Körper ist im (labilen) Gleichgewicht: Schon ein winziger Stoß entscheidet, wohin er fällt.

Darum entscheidet nicht der Winkel allein. Ein flacher Körper hat einen niedrigen Schwerpunkt und eine breite Kante weit weg vom Lot: Er muss weit gekippt werden. Ein hoher, schmaler Körper hat den Schwerpunkt hoch über einer nahen Kante: Schon wenig Neigung bringt das Lot über die Kante.

Das Gewicht im Boden macht den hohen Körper standfester, weil es den Schwerpunkt senkt. Das Lot braucht dann einen größeren Neigungswinkel, bis es die Kante erreicht.`,
    zh: `地球吸引物体的每一个粒子。所有这些小的力合起来，就像**一个**作用在重心上、竖直向下的力。

物体绕支撑边翻转，就像杠杆绕支点转动。如果铅垂线落在支撑边**以内**，重力会把物体转回底面。如果落在**以外**，重力就继续转动它——物体翻倒。刚好在临界时，S 正好在支撑边的正上方，物体处于（不稳定的）平衡：稍一碰就会决定它倒向哪边。

所以单看角度不能决定。扁物体重心低，支撑边离铅垂线很远：必须倾斜很大。又高又窄的物体，重心高高地位于很近的支撑边上方：稍微倾斜，铅垂线就越过了支撑边。

底部的重物让高物体更稳，因为它降低了重心。这样铅垂线要倾斜更大的角度才能到达支撑边。`,
    en: `The Earth pulls on every particle of the body. All these small forces act together like **one** force that acts at the centre of gravity and points straight down.

The body tips about its edge like a lever about its pivot. If the plumb line meets the ground **inside** the edge, gravity turns the body back onto its base. If it meets the ground **outside**, gravity turns it further – it tips. Exactly at the limit, S is vertically above the edge and the body is in (unstable) balance: the slightest nudge decides which way it falls.

That is why the angle alone does not decide. A flat body has a low centre of gravity and an edge far from the plumb line: it must be tilted a long way. A tall, narrow body has its centre of gravity high above a near edge: a small tilt already brings the plumb line over the edge.

The weight at the bottom makes the tall body more stable because it lowers the centre of gravity. The plumb line then needs a bigger tilt angle to reach the edge.`
  },
  formula: {
    intro: {
      de: 'Am Kippmoment liegt S senkrecht über der Kante. Dann bilden die halbe Breite b / 2 und die Höhe h_S des Schwerpunkts ein rechtwinkliges Dreieck mit dem Kippwinkel α_k.',
      zh: '在翻倒的临界时刻，S 正好在支撑边的正上方。这时半宽 b / 2 与重心高度 h_S 构成一个直角三角形，其中一个角就是临界角 α_k。',
      en: 'At the moment of tipping, S is vertically above the edge. Then the half width b / 2 and the height h_S of the centre of gravity form a right-angled triangle with the tipping angle α_k.'
    },
    eq: 'tan α_k = (b / 2) / h_S',
    read: {
      de: 'Tangens von α_k gleich halbe Breite durch Schwerpunkthöhe. Je größer der Bruch, desto größer die Kippgrenze.',
      zh: 'α_k 的正切等于半宽除以重心高度。这个比值越大，临界角越大。',
      en: 'tangent of α_k equals half width divided by height of the centre of gravity. The bigger the fraction, the bigger the tipping limit.'
    },
    symbols: [
      ['α_k', { de: 'Kippwinkel (Grenze) in Grad (°)', zh: '临界倾斜角，单位度（°）', en: 'tipping angle (limit) in degrees (°)' }],
      ['b', { de: 'Breite der Grundfläche in cm', zh: '底面宽度，单位 cm', en: 'width of the base in cm' }],
      ['h_S', { de: 'Höhe des Schwerpunkts über dem Boden in cm', zh: '重心离地高度，单位 cm', en: 'height of the centre of gravity above the ground in cm' }]
    ],
    example: {
      de: `Hoher Körper ohne Gewicht: b / 2 = 10 cm, h_S = 20 cm. Also tan α_k = 10 / 20 = 0,5 und α_k = **26,6°**.

Mit Gewicht: h_S = 13 cm, also tan α_k = 10 / 13 = 0,77 und α_k = **37,6°**.

Flacher Körper: b / 2 = 20 cm, h_S = 10 cm, tan α_k = 2 und α_k = **63,4°**. Würfeliger Körper: b / 2 = 15 cm, h_S = 18 cm, tan α_k = 0,83 und α_k = **39,8°**.

Das passt zu allem, was du gemessen hast. Die Formel gilt für einen Quader, der langsam und ohne Schwung um die Kante gekippt wird, ohne zu rutschen. Sie gibt die Grenze an; im Labor siehst du nur die 5°-Schritte.`,
      zh: `没有重物的高物体：b / 2 = 10 cm，h_S = 20 cm。所以 tan α_k = 10 / 20 = 0.5，α_k = **26.6°**。

有重物时：h_S = 13 cm，所以 tan α_k = 10 / 13 = 0.77，α_k = **37.6°**。

扁物体：b / 2 = 20 cm，h_S = 10 cm，tan α_k = 2，α_k = **63.4°**。近似立方体：b / 2 = 15 cm，h_S = 18 cm，tan α_k = 0.83，α_k = **39.8°**。

这和你测到的一切相符。这个公式适用于绕边缓慢倾斜、没有冲劲、不打滑的长方体。它给出临界角；在实验室里你只能看到 5° 一档的结果。`,
      en: `Tall body without weight: b / 2 = 10 cm, h_S = 20 cm. So tan α_k = 10 / 20 = 0.5 and α_k = **26.6°**.

With weight: h_S = 13 cm, so tan α_k = 10 / 13 = 0.77 and α_k = **37.6°**.

Flat body: b / 2 = 20 cm, h_S = 10 cm, tan α_k = 2 and α_k = **63.4°**. Cube-like body: b / 2 = 15 cm, h_S = 18 cm, tan α_k = 0.83 and α_k = **39.8°**.

This fits everything you measured. The formula holds for a box tilted slowly about its edge, without swing and without sliding. It gives the limit; in the lab you only see the 5° steps.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein schwerer Körper steht immer sicherer als ein leichter.“', zh: '“重的物体总比轻的站得稳。”', en: '"A heavy body always stands more securely than a light one."' },
      fix: {
        de: 'In der Formel für die Kippgrenze kommt die Masse nicht vor, nur die Form und die Lage des Schwerpunkts. Ein gleichmäßig gefüllter Quader kippt bei demselben Winkel, ob er leicht oder schwer ist. Ein Gewicht hilft nur, wenn es den Schwerpunkt senkt – wie das Gewicht unten im hohen Körper.',
        zh: '临界角的公式里没有质量，只有形状和重心的位置。均匀填充的长方体不论轻重，都在同一角度翻倒。重物只有在降低重心时才有帮助——就像高物体底部的那个重物。',
        en: 'The formula for the tipping limit contains no mass, only the shape and the position of the centre of gravity. A uniformly filled box tips at the same angle whether it is light or heavy. A weight only helps if it lowers the centre of gravity – like the weight at the bottom of the tall body.'
      }
    },
    {
      claim: { de: '„Ab 45° kippt jeder Körper um.“', zh: '“倾斜超过 45°，任何物体都会翻倒。”', en: '"Every body tips over beyond 45°."' },
      fix: {
        de: 'Der flache Körper fiel bei 60° noch zurück, der hohe kippte schon bei 30°. Eine feste Gradzahl gibt es nicht – es kommt darauf an, wo das Lot den Boden trifft.',
        zh: '扁物体在 60° 时仍会倒回，高物体在 30° 就已经翻倒。没有固定的度数，要看铅垂线落在哪里。',
        en: 'The flat body still fell back at 60°, the tall one tipped already at 30°. There is no fixed number of degrees – it depends on where the plumb line meets the ground.'
      }
    },
    {
      claim: { de: '„Der Schwerpunkt liegt immer in der Mitte des Körpers.“', zh: '“重心总是在物体的正中间。”', en: '"The centre of gravity is always in the middle of the body."' },
      fix: {
        de: 'Nur bei gleichmäßig gefülltem Material. Mit dem schweren Gewicht unten wanderte S von 20 cm auf 13 cm Höhe, obwohl der Körper gleich groß blieb.',
        zh: '只有材质均匀时才如此。底部装了重物后，S 的高度从 20 cm 降到 13 cm，物体大小却没变。',
        en: 'Only for evenly filled material. With the heavy weight at the bottom, S moved from 20 cm to 13 cm height although the body stayed the same size.'
      }
    }
  ],
  life: {
    de: `**Fahrzeuge:** Ein Lieferwagen mit schwerer Ladung oben hat einen hohen Schwerpunkt und kippt in einer Kurve leichter. Schwere Ladung gehört nach unten. Sportwagen sind flach gebaut, damit S tief liegt, und breit, damit die Standfläche groß ist.

**Stehaufmännchen:** Es hat unten ein schweres Gewicht, also einen sehr tiefen Schwerpunkt. Kippt man es, hebt sich S, und die Gewichtskraft richtet es wieder auf.

Die nächste Lektion, **Rollen und Flaschenzug**, zeigt, wie man mit einer losen Rolle Kraft spart.`,
    zh: `**车辆：** 货物重心偏高的厢式货车，转弯时更容易翻。重货要放在下面。跑车做得扁，是为了让 S 低；做得宽，是为了让支撑面大。

**不倒翁：** 它底部有一块重物，重心很低。把它推倒时 S 会升高，重力又把它扶正。

下一课**滑轮与滑轮组**会说明，怎样用动滑轮省力。`,
    en: `**Vehicles:** a van with heavy cargo on top has a high centre of gravity and tips more easily in a bend. Heavy cargo belongs at the bottom. Sports cars are built flat so that S is low, and wide so that the base is large.

**Roly-poly toys:** it has a heavy weight at the bottom, so a very low centre of gravity. If you tilt it, S rises, and gravity rights it again.

The next lesson, **Pulleys**, shows how a movable pulley saves force.`
  },
  quiz: [
    {
      q: { de: 'Ein gleichmäßig gefüllter Quader (Breite 20 cm, Schwerpunkt 20 cm hoch) wird um eine Bodenkante langsam gekippt. Bei welchem Winkel liegt etwa die Kippgrenze?', zh: '一个均匀填充的长方体（宽 20 cm，重心高 20 cm）绕底边缓慢倾斜。临界角大约是多少？', en: 'A uniformly filled box (width 20 cm, centre of gravity 20 cm high) is slowly tilted about a bottom edge. About where is the tipping limit?' },
      options: [
        { de: 'bei etwa 27°', zh: '约 27°', en: 'at about 27°' },
        { de: 'bei etwa 45°', zh: '约 45°', en: 'at about 45°' },
        { de: 'bei etwa 63°', zh: '约 63°', en: 'at about 63°' },
        { de: 'bei etwa 10°', zh: '约 10°', en: 'at about 10°' }
      ],
      answer: 0,
      explain: { de: 'tan α_k = 10 cm / 20 cm = 0,5, also α_k ≈ 27°. 45° gälte nur, wenn die halbe Breite so groß wäre wie die Schwerpunkthöhe.', zh: 'tan α_k = 10 cm / 20 cm = 0.5，所以 α_k ≈ 27°。只有半宽等于重心高度时，临界角才是 45°。', en: 'tan α_k = 10 cm / 20 cm = 0.5, so α_k ≈ 27°. 45° would only apply if the half width equalled the height of the centre of gravity.' }
    },
    {
      q: { de: 'Unten in einen Körper wird ein schweres Gewicht eingebaut; Form und Grundfläche bleiben gleich. Was passiert mit der Kippgrenze?', zh: '在物体底部装入一个重物，形状和底面不变。临界角会怎样？', en: 'A heavy weight is built into the bottom of a body; shape and base stay the same. What happens to the tipping limit?' },
      options: [
        { de: 'Sie wird größer, weil der Schwerpunkt sinkt.', zh: '变大，因为重心降低。', en: 'It gets bigger because the centre of gravity drops.' },
        { de: 'Sie wird kleiner, weil der Körper schwerer wird.', zh: '变小，因为物体变重了。', en: 'It gets smaller because the body gets heavier.' },
        { de: 'Sie bleibt gleich, weil sich die Form nicht ändert.', zh: '不变，因为形状没变。', en: 'It stays the same because the shape does not change.' }
      ],
      answer: 0,
      explain: { de: 'Der Schwerpunkt liegt tiefer, also ist b / 2 geteilt durch h_S größer. Im Labor stieg die Grenze von 26,6° auf 37,6°.', zh: '重心更低，所以 b / 2 除以 h_S 的比值更大。实验里临界角从 26.6° 升到 37.6°。', en: 'The centre of gravity is lower, so b / 2 divided by h_S is bigger. In the lab the limit rose from 26.6° to 37.6°.' }
    },
    {
      q: { de: 'Ein hoher, schmaler Körper und ein flacher, breiter Körper bestehen aus demselben gleichmäßigen Material. Welcher kippt bei kleinerer Neigung um?', zh: '一个高而窄的物体和一个扁而宽的物体，由同一种均匀材料制成。哪个在较小的倾斜时就翻倒？', en: 'A tall, narrow body and a flat, wide body are made of the same uniform material. Which one tips over at the smaller tilt?' },
      options: [
        { de: 'der hohe, schmale', zh: '高而窄的', en: 'the tall, narrow one' },
        { de: 'der flache, breite', zh: '扁而宽的', en: 'the flat, wide one' },
        { de: 'beide bei demselben Winkel', zh: '两者在同一角度', en: 'both at the same angle' }
      ],
      answer: 0,
      explain: { de: 'Beim hohen Körper ist die halbe Breite klein und die Schwerpunkthöhe groß, also ist tan α_k klein. Im Labor: hoch 26,6°, flach 63,4°.', zh: '高物体的半宽小而重心高，所以 tan α_k 小。实验中：高 26.6°，扁 63.4°。', en: 'The tall body has a small half width and a high centre of gravity, so tan α_k is small. In the lab: tall 26.6°, flat 63.4°.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 0.4 / 2 * 100, note: 'height of S of tall body in cm' },
    { v: 13, calc: () => 0.13 * 100, note: 'height of S with ballast in cm' },
    { v: 63.4, calc: () => Math.atan(20 / 10) * 180 / Math.PI, note: 'flat limit' },
    { v: 39.8, calc: () => Math.atan(15 / 18) * 180 / Math.PI, note: 'cube-like limit' },
    { v: 26.6, calc: () => Math.atan(10 / 20) * 180 / Math.PI, note: 'tall limit' },
    { v: 37.6, calc: () => Math.atan(10 / 13) * 180 / Math.PI, note: 'tall with weight limit' },
    { v: 10, calc: () => 20 / 2, note: 'half width of tall body in cm' },
    { v: 0.5, calc: () => 10 / 20, note: 'tan tall' },
    { v: 0.77, calc: () => 10 / 13, note: 'tan tall with weight' },
    { v: 2, calc: () => 20 / 10, note: 'tan flat' },
    { v: 15, calc: () => 30 / 2, note: 'half width cube-like in cm' },
    { v: 18, calc: () => 36 / 2, note: 'height of S cube-like in cm' },
    { v: 0.83, calc: () => 15 / 18, note: 'tan cube-like' },
    { v: 60, calc: () => Math.floor(Math.atan(20 / 10) * 180 / Math.PI / 5) * 5, note: 'flat: last reading that falls back' },
    { v: 65, calc: () => Math.floor(Math.atan(20 / 10) * 180 / Math.PI / 5) * 5 + 5, note: 'flat: first reading that tips' },
    { v: 35, calc: () => Math.floor(Math.atan(15 / 18) * 180 / Math.PI / 5) * 5, note: 'cube-like: last reading that falls back' },
    { v: 40, calc: () => Math.floor(Math.atan(15 / 18) * 180 / Math.PI / 5) * 5 + 5, note: 'cube-like: first reading that tips' },
    { v: 25, calc: () => Math.floor(Math.atan(10 / 20) * 180 / Math.PI / 5) * 5, note: 'tall: last reading that falls back' },
    { v: 30, calc: () => Math.floor(Math.atan(10 / 20) * 180 / Math.PI / 5) * 5 + 5, note: 'tall: first reading that tips' }
  ]
});
