/* S-D17 · Wissen: Wie sich das Wasser in einer Welle bewegt / 波中的水如何运动 / How the water moves in a wave */
Lab.deep({
  id: 'S-D17',
  lead: {
    de: 'Bei einer Wasserwelle wandert die Form weit, das Wasser aber nicht. Bei kleinen Wellen läuft jedes Wasserteilchen nur auf einer kleinen geschlossenen Bahn um seinen Platz: im tiefen Wasser auf einem Kreis, im flachen auf einer flachen Ellipse. Weiter getragen wird die [[energie]].',
    zh: '在水波中，波形传得很远，水却没有跟着走。波较小时，每个水粒子只是绕着自己的位置沿一条很小的闭合轨道运动：在深水里是圆，在浅水里是扁椭圆。向远处传递的是[[energie]]。',
    en: 'In a water wave the shape travels far, but the water does not. For small waves, each water particle only moves on a small closed path around its own place: a circle in deep water, a flat ellipse in shallow water. What is carried onwards is [[energie]].'
  },
  seen: {
    de: `Das Labor zeigt eine [[welle]], die von links nach rechts läuft, von der Seite. Die roten Punkte sind Wasserteilchen an der Oberfläche und darunter. Alle Längen sind in Vielfachen der [[wellenlaenge]] λ angegeben. Mit dem Regler „Phase“ hast du eine [[periodendauer|Periodendauer]] T ablaufen lassen: 0 ist der Anfang, 1 ist eine ganze Periode.

Im **tiefen Wasser** ist jedes Teilchen auf seinem Kreis gelaufen und war bei Phase 1,00 wieder am Start. An der Oberfläche hat der Kreis den Radius 0,06 λ, und nach unten werden die Kreise schnell kleiner. Die Radien der gezeichneten Kreise sind:

<table><tr><th>Tiefe z</th><th>0</th><th>0,1 λ</th><th>0,2 λ</th><th>0,3 λ</th><th>0,4 λ</th></tr><tr><td>Radius</td><td>0,060 λ</td><td>0,032 λ</td><td>0,017 λ</td><td>0,009 λ</td><td>0,005 λ</td></tr></table>

In der Tiefe λ/2 bleiben nur noch 4 % des Radius an der Oberfläche.

Dann hast du auf **flaches Wasser** umgeschaltet: Die Wassertiefe ist h = λ/10, das Bild ist vergrößert, und die Welle ist kleiner. Die Bahnen sind Ellipsen. Die Zahlen sind jeweils die halbe Breite und die halbe Höhe; die unterste Punktreihe liegt knapp über dem Boden, der Wert für den Boden steht in der Anzeige:

<table><tr><th>Tiefe z</th><th>waagerecht</th><th>senkrecht</th></tr><tr><td>0 (Oberfläche)</td><td>0,036 λ</td><td>0,020 λ</td></tr><tr><td>0,05 λ</td><td>0,031 λ</td><td>0,010 λ</td></tr><tr><td>0,1 λ (Boden)</td><td>0,030 λ</td><td>0</td></tr></table>

Waagerecht ändert sich also wenig, senkrecht wird die Bewegung bis auf null kleiner.`,
    zh: `实验室从侧面显示一列从左向右传播的[[welle]]。红点是水面上和水面下的水粒子。所有长度都用[[wellenlaenge]] λ 的倍数表示。用“相位”滑块，你让一个[[periodendauer]] T 过去了：0 是开始，1 是一个完整周期。

在**深水**中，每个粒子沿自己的圆运动，相位为 1.00 时又回到起点。水面处圆的半径是 0.06 λ，向下圆迅速变小。图中各圆的半径为：

<table><tr><th>深度 z</th><th>0</th><th>0.1 λ</th><th>0.2 λ</th><th>0.3 λ</th><th>0.4 λ</th></tr><tr><td>半径</td><td>0.060 λ</td><td>0.032 λ</td><td>0.017 λ</td><td>0.009 λ</td><td>0.005 λ</td></tr></table>

在 λ/2 深处，只剩下水面半径的 4 %。

然后你切换到**浅水**：水深 h = λ/10，图像被放大，波也更小。轨道是椭圆。下表中的数分别是半宽和半高；最下面一排点略高于水底，水底的数值见读数栏：

<table><tr><th>深度 z</th><th>水平</th><th>竖直</th></tr><tr><td>0（水面）</td><td>0.036 λ</td><td>0.020 λ</td></tr><tr><td>0.05 λ</td><td>0.031 λ</td><td>0.010 λ</td></tr><tr><td>0.1 λ（水底）</td><td>0.030 λ</td><td>0</td></tr></table>

可见水平方向变化很小，竖直方向的运动则一直减小到零。`,
    en: `The lab shows a [[welle]] running from left to right, seen from the side. The red dots are water particles at the surface and below it. All lengths are given as multiples of the [[wellenlaenge]] λ. With the “Phase” slider you let one [[periodendauer]] T pass: 0 is the start, 1 is a whole period.

In **deep water** each particle moved round its circle and was back at the start at phase 1.00. At the surface the circle has the radius 0.06 λ, and further down the circles quickly get smaller. The radii of the circles drawn are:

<table><tr><th>depth z</th><th>0</th><th>0.1 λ</th><th>0.2 λ</th><th>0.3 λ</th><th>0.4 λ</th></tr><tr><td>radius</td><td>0.060 λ</td><td>0.032 λ</td><td>0.017 λ</td><td>0.009 λ</td><td>0.005 λ</td></tr></table>

At a depth of λ/2 only 4 % of the surface radius is left.

Then you switched to **shallow water**: the depth is h = λ/10, the picture is enlarged and the wave is smaller. The paths are ellipses. The numbers are the half width and the half height; the lowest row of dots lies just above the bottom, the value for the bottom is given in the readout:

<table><tr><th>depth z</th><th>horizontal</th><th>vertical</th></tr><tr><td>0 (surface)</td><td>0.036 λ</td><td>0.020 λ</td></tr><tr><td>0.05 λ</td><td>0.031 λ</td><td>0.010 λ</td></tr><tr><td>0.1 λ (bottom)</td><td>0.030 λ</td><td>0</td></tr></table>

So horizontally little changes, while the vertical motion shrinks right down to zero.`
  },
  why: {
    de: `**Warum eine Kreisbahn?** Wasser lässt sich fast nicht zusammendrücken. Damit sich ein Wellenberg bilden kann, muss Wasser von der Seite herbeiströmen und nicht nur von unten steigen. Jedes Teilchen bewegt sich deshalb waagerecht **und** senkrecht. Läuft die Welle nach rechts, so bewegt es sich oben im Berg nach rechts, dann nach unten, im Tal nach links und schließlich wieder nach oben. Beide Bewegungen sind um eine Viertelperiode gegeneinander versetzt – zusammen ergibt das einen Kreis.

**Die Form wandert, das Wasser bleibt.** Benachbarte Teilchen durchlaufen ihre Kreise etwas zeitversetzt. Dadurch rückt die Stelle, an der gerade die höchsten Teilchen sind, immer weiter. Das ist wie bei der La-Ola-Welle im Stadion: Die Welle läuft um das ganze Rund, aber jeder bleibt an seinem Sitzplatz.

**Warum werden die Kreise nach unten kleiner?** Oben wechseln sich Berge und Täler im Abstand λ/2 ab. Weiter unten spürt ein Teilchen beide fast gleich stark, und ihre Wirkungen heben sich immer mehr auf. Maßstab dafür ist die Wellenlänge, nicht die Höhe der Welle.

**Und im flachen Wasser?** Der Boden ist undurchlässig: Dort kann sich das Wasser nur waagerecht bewegen. Aus den Kreisen werden flache Ellipsen. Der Boden bremst außerdem die Welle: Bei gleicher Wellenlänge ist sie langsamer als im tiefen Wasser. Spürbar wird das, sobald die Tiefe kleiner als etwa λ/2 ist.

Geschlossene Bahnen gelten für kleine Wellen. Bei steilen Wellen kommt jedes Teilchen ein wenig in Laufrichtung voran, viel langsamer als die Welle.`,
    zh: `**为什么是圆形轨道？** 水几乎不能被压缩。要形成波峰，水必须从旁边流过来，而不能只从下面升上来。因此每个粒子既做水平运动，**也**做竖直运动。波向右传播时，粒子在波峰顶部向右运动，然后向下，在波谷处向左，最后又向上。这两种运动在时间上错开四分之一周期——合起来就是一个圆。

**波形在走，水留下。** 相邻粒子沿各自圆周运动时，时间上略有先后。于是“此刻最高的粒子”所在的位置不断向前移动。这就像体育场里的人浪：浪绕场一周，但每个人都留在自己的座位上。

**为什么圆向下变小？** 在水面，波峰和波谷相隔 λ/2 交替出现。在更深处，粒子受到两者的影响几乎一样强，它们的作用越来越互相抵消。决定衰减快慢的尺度是波长，而不是波的高度。

**浅水中又怎样？** 水底不透水：那里的水只能水平运动。圆变成了扁椭圆。水底还使波减速：波长相同时，它比在深水中慢。一旦水深小于约 λ/2，这一点就能察觉到。

闭合轨道适用于小波。波较陡时，每个粒子会沿传播方向前进一点点，但比波慢得多。`,
    en: `**Why a circle?** Water can hardly be compressed. For a crest to form, water has to flow in from the side and not only rise from below. So each particle moves horizontally **and** vertically. If the wave runs to the right, the particle moves right at the top in the crest, then down, then left in the trough and finally up again. The two motions are shifted by a quarter period against each other – together they make a circle.

**The shape travels, the water stays.** Neighbouring particles go round their circles a little later than one another. So the spot where the particles are highest at the moment keeps moving on. It is like the Mexican wave in a stadium: the wave goes all the way round, but everyone stays at their own seat.

**Why do the circles shrink downwards?** At the top, crests and troughs alternate at a distance of λ/2. Further down a particle feels both almost equally strongly, and their effects cancel more and more. The scale for this is the wavelength, not the height of the wave.

**And in shallow water?** The bottom lets no water through: there the water can only move horizontally. The circles become flat ellipses. The bottom also slows the wave: for the same wavelength it is slower than in deep water. This becomes noticeable as soon as the depth is less than about λ/2.

Closed paths hold for small waves. In steep waves each particle advances a little in the direction of travel, far more slowly than the wave.`
  },
  formula: {
    intro: {
      de: 'Für kleine Wellen auf tiefem Wasser nimmt der Radius der Kreisbahn exponentiell mit der Tiefe ab:',
      zh: '对深水上的小波，圆形轨道的半径随深度按指数规律减小：',
      en: 'For small waves on deep water the radius of the circular path decreases exponentially with depth:'
    },
    eq: 'r(z) = r₀ · e^(−2π·z/λ)',
    read: {
      de: 'r von z ist gleich r null mal e hoch minus zwei Pi z durch Lambda.',
      zh: 'z 处的 r 等于 r 零乘以 e 的负二派 z 除以兰姆达次方。',
      en: 'r of z equals r nought times e to the minus two pi z over lambda.'
    },
    symbols: [
      ['r(z)', { de: 'Radius der Kreisbahn in der Tiefe z, in m', zh: '深度 z 处圆形轨道的半径，单位 m', en: 'radius of the circular path at depth z, in m' }],
      ['r₀', { de: 'Radius an der Oberfläche (die Amplitude der Welle), in m', zh: '水面处的半径（即波的振幅），单位 m', en: 'radius at the surface (the amplitude of the wave), in m' }],
      ['z', { de: 'Tiefe unter der ruhenden Wasseroberfläche, in m', zh: '静止水面以下的深度，单位 m', en: 'depth below the still water surface, in m' }],
      ['λ', { de: 'Wellenlänge, in m', zh: '波长，单位 m', en: 'wavelength, in m' }]
    ],
    example: {
      de: `Im Labor ist r₀ = 0,06 λ. In der Tiefe z = 0,1 λ:

r = 0,06 λ · e^(−2π · 0,1) = 0,06 λ · 0,533 = 0,032 λ.

In der Tiefe z = λ/2 wird der Exponent −π:

r / r₀ = e^(−π) = 0,043, also etwa 4 %.

Wie schnell ist ein Teilchen an der Oberfläche? In einer Periode legt es den Kreisumfang 2π · 0,06 λ = 0,38 λ zurück, die Welle aber eine ganze Wellenlänge. Das Teilchen hat also nur das 0,38-Fache der Wellengeschwindigkeit.`,
      zh: `实验室中 r₀ = 0.06 λ。在深度 z = 0.1 λ 处：

r = 0.06 λ · e^(−2π · 0.1) = 0.06 λ · 0.533 = 0.032 λ。

在深度 z = λ/2 处，指数为 −π：

r / r₀ = e^(−π) = 0.043，即约 4 %。

水面上的粒子运动有多快？一个周期内它走过圆周长 2π · 0.06 λ = 0.38 λ，而波前进了一个完整波长。因此粒子的速率只是波速的 0.38 倍。`,
      en: `In the lab r₀ = 0.06 λ. At the depth z = 0.1 λ:

r = 0.06 λ · e^(−2π · 0.1) = 0.06 λ · 0.533 = 0.032 λ.

At the depth z = λ/2 the exponent is −π:

r / r₀ = e^(−π) = 0.043, so about 4 %.

How fast is a particle at the surface? In one period it covers the circumference 2π · 0.06 λ = 0.38 λ, while the wave covers a whole wavelength. So the particle has only 0.38 times the wave speed.`
    },
    deeper: {
      de: `Bei der Wassertiefe h gilt für die Halbachsen der Ellipsen (A: Amplitude, k = 2π/λ):

waagerecht a(z) = A · cosh(k(h − z)) / sinh(kh),    senkrecht b(z) = A · sinh(k(h − z)) / sinh(kh).

Am Boden (z = h) ist b = 0. Die Wellengeschwindigkeit ist c = √(g/k · tanh(kh)). Bei h = λ/10 ist sie nur das 0,75-Fache der Geschwindigkeit im tiefen Wasser bei gleicher Wellenlänge. Ist h viel kleiner als λ, wird daraus c = √(g·h).`,
      zh: `水深为 h 时，椭圆的半轴为（A：振幅，k = 2π/λ）：

水平 a(z) = A · cosh(k(h − z)) / sinh(kh)，    竖直 b(z) = A · sinh(k(h − z)) / sinh(kh)。

在水底（z = h）b = 0。波速为 c = √(g/k · tanh(kh))。当 h = λ/10 时，它只是相同波长的深水波速的 0.75 倍。若 h 远小于 λ，则变为 c = √(g·h)。`,
      en: `For the water depth h the semi-axes of the ellipses are (A: amplitude, k = 2π/λ):

horizontal a(z) = A · cosh(k(h − z)) / sinh(kh),    vertical b(z) = A · sinh(k(h − z)) / sinh(kh).

At the bottom (z = h) b = 0. The wave speed is c = √(g/k · tanh(kh)). For h = λ/10 it is only 0.75 times the speed in deep water at the same wavelength. If h is much smaller than λ, this becomes c = √(g·h).`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Welle schiebt das Wasser vor sich her bis ans Ufer.“', zh: '“波把水一路推到岸边。”', en: '"The wave pushes the water along all the way to the shore."' },
      fix: { de: 'Bei kleinen Wellen in tiefem Wasser läuft jedes Teilchen nur im Kreis und kommt wieder an seinen Platz. Zum Ufer wandern die Form der Welle und die Energie. Erst beim Brechen strömt Wasser sichtbar nach vorn.', zh: '对深水中的小波，每个粒子只是画圈并回到原位。传向岸边的是波形和能量。只有当波破碎时，水才明显向前涌。', en: 'For small waves in deep water each particle only moves in a circle and returns to its place. What travels to the shore is the shape of the wave and the energy. Only when the wave breaks does water visibly rush forwards.' }
    },
    {
      claim: { de: '„Ein Wasserteilchen bewegt sich nur auf und ab.“', zh: '“水粒子只做上下运动。”', en: '"A water particle only moves up and down."' },
      fix: { de: 'Es bewegt sich auch hin und her. Im tiefen Wasser ist die waagerechte Auslenkung genauso groß wie die senkrechte. Eine reine Querwelle ist die Wasserwelle nicht.', zh: '它也做前后运动。在深水中，水平位移和竖直位移一样大。水波并不是纯粹的横波。', en: 'It also moves back and forth. In deep water the horizontal displacement is just as large as the vertical one. A water wave is not a purely transverse wave.' }
    },
    {
      claim: { de: '„Die Bewegung reicht bei jeder Welle gleich tief.“', zh: '“任何波的运动都能达到同样的深度。”', en: '"The motion reaches equally deep in every wave."' },
      fix: { de: 'Entscheidend ist die Wellenlänge. Im tiefen Wasser sind in der Tiefe λ/2 nur noch 4 % der Bewegung übrig. Kurze Wellen wirken also nur dicht unter der Oberfläche, lange Wellen viel tiefer.', zh: '起决定作用的是波长。在深水中，λ/2 深处只剩下 4 % 的运动。所以短波只影响紧贴水面的一层，长波影响深得多。', en: 'The wavelength decides. In deep water, at a depth of λ/2 only 4 % of the motion is left. So short waves act only just below the surface, long waves much deeper.' }
    },
    {
      claim: { de: '„Am Boden ist das Wasser immer in Ruhe.“', zh: '“水底的水总是静止的。”', en: '"At the bottom the water is always at rest."' },
      fix: { de: 'Im flachen Wasser schwappt es am Boden kräftig hin und her; nur senkrecht kann es sich dort nicht bewegen. Praktisch ruhig ist es unten erst, wenn das Wasser tiefer als etwa λ/2 ist.', zh: '在浅水中，水底的水明显地来回晃动，只是不能竖直运动。只有当水深超过约 λ/2 时，下面才几乎静止。', en: 'In shallow water it sloshes strongly back and forth at the bottom; it just cannot move vertically there. It is practically calm below only when the water is deeper than about λ/2.' }
    }
  ],
  life: {
    de: `**Korken und Ball:** Auf kleinen Wellen in tiefem Wasser tanzen sie im Kreis und bleiben ungefähr an ihrem Ort. Treiben sie davon, sind vor allem Strömung und Wind beteiligt.

**Tauchen:** Wer in tiefem Wasser weit genug unter den Seegang taucht (etwa eine halbe Wellenlänge), kommt in ruhiges Wasser. Das nutzen auch U-Boote.

**Am Strand:** Die Wellen kommen ins flache Wasser, werden langsamer, höher und steiler, und schließlich kippt der Kamm vornüber. Auf Sandboden wirbelt das Hin und Her unten den Sand auf.

**Tsunami:** Seine Wellenlänge kann über hundert Kilometer betragen. Dagegen ist selbst der Ozean „flaches Wasser“: Das Wasser bewegt sich bis zum Boden hinunter.`,
    zh: `**软木塞和皮球：** 在深水的小波上，它们画圈跳动，大致停在原处。如果它们漂走了，主要是水流和风的作用。

**潜水：** 在深水中潜到海浪下面足够深处（约半个波长），就进入平静的水中。潜艇也利用这一点。

**在海滩：** 波进入浅水，变慢、变高、变陡，最后波峰向前倾倒。在沙质水底，下面的来回运动会卷起沙子。

**海啸：** 它的波长可超过一百千米。与之相比，连大洋也是“浅水”：水一直到底部都在运动。`,
    en: `**Cork and ball:** On small waves in deep water they dance in circles and stay roughly where they are. If they drift away, currents and wind are mainly responsible.

**Diving:** If in deep water you dive far enough below the swell (about half a wavelength), you reach calm water. Submarines use this too.

**At the beach:** The waves come into shallow water, become slower, higher and steeper, and finally the crest topples forward. On a sandy bottom the back and forth down there stirs up the sand.

**Tsunami:** Its wavelength can be more than a hundred kilometres. Compared with that even the ocean is "shallow water": the water moves all the way down to the bottom.`
  },
  quiz: [
    {
      q: { de: 'Kleine Welle auf tiefem Wasser: Ein Teilchen an der Oberfläche ist gerade ganz oben. Wo ist es eine halbe Periode später?', zh: '深水上的小波：水面上的一个粒子此刻处于最高点。半个周期后它在哪里？', en: 'Small wave on deep water: a particle at the surface is just at its highest point. Where is it half a period later?' },
      options: [
        { de: 'ganz unten auf seinem Kreis, senkrecht unter dem höchsten Punkt', zh: '在它圆周的最低点，位于最高点的正下方', en: 'at the lowest point of its circle, directly below the highest point' },
        { de: 'eine halbe Wellenlänge weiter in Laufrichtung', zh: '沿传播方向前进了半个波长', en: 'half a wavelength further in the direction of travel' },
        { de: 'wieder ganz oben an derselben Stelle', zh: '又回到原处的最高点', en: 'at the highest point again, in the same spot' }
      ],
      answer: 0,
      explain: { de: 'In einer halben Periode läuft das Teilchen einen halben Kreis: von ganz oben nach ganz unten. Eine halbe Wellenlänge weiter läuft nur die Form der Welle.', zh: '半个周期内粒子走过半个圆：从最高点到最低点。前进半个波长的只是波形。', en: 'In half a period the particle goes round half a circle: from the top to the bottom. Only the shape of the wave moves on by half a wavelength.' }
    },
    {
      q: { de: 'Tiefes Wasser, λ = 10 m, Kreisradius an der Oberfläche 0,5 m. Wie groß ist der Radius etwa in 5 m Tiefe?', zh: '深水，λ = 10 m，水面处圆的半径为 0.5 m。5 m 深处的半径大约是多少？', en: 'Deep water, λ = 10 m, radius of the circle at the surface 0.5 m. About how large is the radius at a depth of 5 m?' },
      options: [
        { de: 'etwa 2 cm', zh: '约 2 cm', en: 'about 2 cm' },
        { de: 'etwa 25 cm', zh: '约 25 cm', en: 'about 25 cm' },
        { de: 'etwa 50 cm', zh: '约 50 cm', en: 'about 50 cm' }
      ],
      answer: 0,
      explain: { de: '5 m sind λ/2. Also r = 0,5 m · e^(−π) = 0,5 m · 0,043 ≈ 0,022 m, etwa 2 cm.', zh: '5 m 就是 λ/2。所以 r = 0.5 m · e^(−π) = 0.5 m · 0.043 ≈ 0.022 m，约 2 cm。', en: '5 m is λ/2. So r = 0.5 m · e^(−π) = 0.5 m · 0.043 ≈ 0.022 m, about 2 cm.' }
    },
    {
      q: { de: 'Flaches Wasser mit h = λ/10, kleine Welle: Wie ändern sich die Ellipsenbahnen von der Oberfläche zum Boden?', zh: '浅水 h = λ/10，小波：椭圆轨道从水面到水底怎样变化？', en: 'Shallow water with h = λ/10, small wave: how do the elliptical paths change from the surface to the bottom?' },
      options: [
        { de: 'Die Höhe sinkt auf null, die Breite ändert sich nur wenig.', zh: '高度减小到零，宽度只有少许变化。', en: 'The height falls to zero, the width changes only a little.' },
        { de: 'Die Breite sinkt auf null, die Höhe ändert sich nur wenig.', zh: '宽度减小到零，高度只有少许变化。', en: 'The width falls to zero, the height changes only a little.' },
        { de: 'Höhe und Breite sinken beide auf null.', zh: '高度和宽度都减小到零。', en: 'Height and width both fall to zero.' }
      ],
      answer: 0,
      explain: { de: 'Am Boden kann das Wasser nicht senkrecht strömen, wohl aber waagerecht. Im Labor geht die halbe Höhe von 0,020 λ auf 0, die halbe Breite nur von 0,036 λ auf 0,030 λ.', zh: '在水底，水不能竖直流动，但可以水平流动。实验室中半高从 0.020 λ 降到 0，半宽只从 0.036 λ 降到 0.030 λ。', en: 'At the bottom the water cannot flow vertically, but it can flow horizontally. In the lab the half height goes from 0.020 λ to 0, the half width only from 0.036 λ to 0.030 λ.' }
    }
  ],
  ledger: [
    { v: 0.06, calc: () => 0.06, note: 'deep amplitude / surface radius in λ' },
    { v: 0.032, calc: () => 0.06 * Math.exp(-2 * Math.PI * 0.1), note: 'radius at 0.1 λ' },
    { v: 0.017, calc: () => 0.06 * Math.exp(-2 * Math.PI * 0.2), note: 'radius at 0.2 λ' },
    { v: 0.009, calc: () => 0.06 * Math.exp(-2 * Math.PI * 0.3), note: 'radius at 0.3 λ' },
    { v: 0.005, calc: () => 0.06 * Math.exp(-2 * Math.PI * 0.4), note: 'radius at 0.4 λ' },
    { v: 0.1, calc: () => 1 / 10, note: 'h/λ' },
    { v: 0.2, calc: () => 0.2, note: 'depth row 0.2 λ' },
    { v: 0.3, calc: () => 0.3, note: 'depth row 0.3 λ' },
    { v: 0.4, calc: () => 0.4, note: 'depth row 0.4 λ' },
    { v: 0.05, calc: () => 0.05, note: 'depth row 0.05 λ' },
    { v: 4, calc: () => Math.round(100 * Math.exp(-Math.PI)), note: 'percent left at λ/2' },
    { v: 0.036, calc: () => 0.02 / Math.tanh(0.2 * Math.PI), note: 'shallow horizontal semi-axis at surface' },
    { v: 0.02, calc: () => 0.02, note: 'shallow vertical semi-axis at surface' },
    { v: 0.031, calc: () => 0.02 * Math.cosh(0.1 * Math.PI) / Math.sinh(0.2 * Math.PI), note: 'horizontal at 0.05 λ' },
    { v: 0.01, calc: () => 0.02 * Math.sinh(0.1 * Math.PI) / Math.sinh(0.2 * Math.PI), note: 'vertical at 0.05 λ' },
    { v: 0.03, calc: () => 0.02 / Math.sinh(0.2 * Math.PI), note: 'horizontal at bottom' },
    { v: 0.533, calc: () => Math.exp(-0.2 * Math.PI), note: 'e^(-0.2π)' },
    { v: 0.043, calc: () => Math.exp(-Math.PI), note: 'e^(-π)' },
    { v: 0.38, calc: () => 2 * Math.PI * 0.06, note: 'circumference in λ = particle speed / wave speed' },
    { v: 0.75, calc: () => Math.sqrt(Math.tanh(0.2 * Math.PI)), note: 'c shallow / c deep at same λ' },
    { v: 0.5, calc: () => 0.5, note: 'quiz: surface radius in m' },
    { v: 0.022, calc: () => 0.5 * Math.exp(-Math.PI), note: 'quiz: radius at 5 m in m' }
  ]
});
