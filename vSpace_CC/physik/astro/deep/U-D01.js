/* U-D01 · Wissen: Die Schleifenbewegung der Planeten / 行星的逆行环 / The loops of the planets */
/* same circular-orbit model as planetPos / retro in sims/cosmos3d.js */
const MARS = { a: 1.524, P: 686.98, i: 1.85, opp: 400 }, JUP = { a: 5.203, P: 4332.6, i: 1.3, opp: 200 };
function simPos(P, t) {
  const R = Math.PI / 180, th0 = 2 * Math.PI * P.opp / 365.25 * (1 - 365.25 / P.P), thE = 2 * Math.PI * t / 365.25, th = th0 + 2 * Math.PI * t / P.P;
  const x = P.a * Math.cos(th) - Math.cos(thE), y = P.a * Math.sin(th) - Math.sin(thE), z = P.a * Math.sin(P.i * R) * Math.sin(2 * Math.PI * (t - P.opp) / P.P + 60 * R);
  return { lam: (Math.atan2(y, x) / R + 360) % 360, dist: Math.hypot(x, y, z) };
}
function simRetro(P, from) {
  const back = t => (simPos(P, t + 0.5).lam - simPos(P, t - 0.5).lam + 540) % 360 - 180 < 0;
  let a = from; while (!back(a)) a += 5;
  let b = a; while (back(b + 5)) b += 5;
  return [a, b];
}
Lab.deep({
  id: 'U-D01',
  lead: {
    de: 'Ein äußerer Planet wie Mars läuft immer im selben Drehsinn um die Sonne. Trotzdem scheint er vor den Sternen zeitweise rückwärts zu wandern. Der Grund: Wir beobachten von der Erde aus, und die Erde **überholt** ihn auf ihrer inneren, schnelleren Bahn.',
    zh: '像火星这样的外行星总是沿同一个方向绕太阳运行。可是在恒星背景上，它有时却好像在倒退。原因是：我们在地球上观测，而地球在更靠内、更快的轨道上**超越**了它。',
    en: 'An outer planet such as Mars always goes round the Sun in the same sense. Yet at times it seems to wander backwards against the stars. The reason: we observe from the Earth, and the Earth **overtakes** it on its inner, faster orbit.'
  },
  seen: {
    de: `Du hast die Bahnen schräg von oben gesehen: die Erde (1 [[astronomische_einheit|AE]] von der Sonne, 365 Tage pro Umlauf) und Mars (1,52 AE, 687 Tage). Die gestrichelte Sichtlinie läuft von der Erde über den Planeten bis zum Sternenring. Dort, wo sie endet, sehen wir ihn am Himmel. Die **scheinbare Länge** in der Anzeige ist der Winkel dieser Richtung. Wächst sie, wandert der Planet nach Osten („rechtläufig“), nimmt sie ab, wandert er nach Westen („rückläufig“).

Am Tag 0 stand Mars 2,52 AE entfernt. Dann hast du die Zeit laufen lassen. In Schritten von 5 Tagen ist Mars von Tag 365 bis Tag 435 rückläufig, also rund 70 Tage lang. Am Tag 400 stehen Sonne, Erde und Mars in einer Linie:

<table><tr><th>Tag</th><th>scheinbare Länge</th><th>Abstand Erde–Mars</th><th>Bewegung</th></tr><tr><td>365</td><td>42,2°</td><td>0,63 AE</td><td>rückläufig</td></tr><tr><td>400</td><td>34,3°</td><td>0,53 AE</td><td>rückläufig</td></tr><tr><td>435</td><td>26,3°</td><td>0,63 AE</td><td>rückläufig</td></tr></table>

Die scheinbare Länge ging also um rund 16° zurück. Im Diagramm (Länge gegen Zeit) erkennst du das als fallendes Kurvenstück.

Danach hast du Jupiter gewählt (5,2 AE, fast 12 Jahre pro Umlauf). Er ist von Tag 140 bis Tag 260 rückläufig (und wieder von Tag 540 bis Tag 655), beim ersten Mal also rund 120 Tage, aber nur um etwa 10°. Am Tag 200, in der Mitte, ist er 4,20 AE entfernt.`,
    zh: `你从斜上方看到了轨道：地球（距太阳 1 [[astronomische_einheit|AU]]，365 天转一圈）和火星（1.52 AU，687 天）。虚线视线从地球出发，经过行星，一直到恒星环。视线的终点就是我们在天上看到它的位置。读数里的**视黄经**就是这个方向的角度。角度增大，行星向东走（“顺行”）；角度减小，行星向西走（“逆行”）。

第 0 天时，火星距离地球 2.52 AU。然后你让时间前进。按每步 5 天来看，火星从第 365 天到第 435 天逆行，大约持续 70 天。第 400 天时，太阳、地球和火星排成一条直线：

<table><tr><th>天数</th><th>视黄经</th><th>地球到火星的距离</th><th>运动</th></tr><tr><td>365</td><td>42.2°</td><td>0.63 AU</td><td>逆行</td></tr><tr><td>400</td><td>34.3°</td><td>0.53 AU</td><td>逆行</td></tr><tr><td>435</td><td>26.3°</td><td>0.63 AU</td><td>逆行</td></tr></table>

可见视黄经倒退了大约 16°。在图表（黄经随时间变化）里，这就是曲线下降的那一段。

接着你选了木星（5.2 AU，将近 12 年转一圈）。它从第 140 天到第 260 天逆行（第 540 天到第 655 天又逆行一次），第一次大约 120 天，但只退了约 10°。在中间的第 200 天，它距离地球 4.20 AU。`,
    en: `You saw the orbits obliquely from above: the Earth (1 [[astronomische_einheit|AU]] from the Sun, 365 days per orbit) and Mars (1.52 AU, 687 days). The dashed line of sight runs from the Earth past the planet to the star ring. Where it ends is where we see the planet in the sky. The **apparent longitude** in the readout is the angle of this direction. If it grows, the planet wanders eastwards ("prograde"); if it shrinks, it wanders westwards ("retrograde").

On day 0 Mars was 2.52 AU away. Then you let time run. In steps of 5 days, Mars is retrograde from day 365 to day 435, so for about 70 days. On day 400 the Sun, Earth and Mars are in a line:

<table><tr><th>Day</th><th>Apparent longitude</th><th>Earth–Mars distance</th><th>Motion</th></tr><tr><td>365</td><td>42.2°</td><td>0.63 AU</td><td>retrograde</td></tr><tr><td>400</td><td>34.3°</td><td>0.53 AU</td><td>retrograde</td></tr><tr><td>435</td><td>26.3°</td><td>0.63 AU</td><td>retrograde</td></tr></table>

So the apparent longitude went back by about 16°. In the diagram (longitude against time) you see this as a falling piece of the curve.

After that you chose Jupiter (5.2 AU, almost 12 years per orbit). It is retrograde from day 140 to day 260 (and again from day 540 to day 655), so about 120 days the first time, but only by about 10°. On day 200, in the middle, it is 4.20 AU away.`
  },
  why: {
    de: `Stell dir vor, du überholst auf der Autobahn einen langsameren Lastwagen. Er fährt vorwärts, aber vor den fernen Bergen scheint er nach hinten zu rutschen. Genau so ist es mit Mars: Die Berge sind die Sterne, dein Auto ist die Erde.

Die Erde ist schneller, und das gleich doppelt: Sie hat den kürzeren Weg **und** die größere Bahngeschwindigkeit. Entscheidend ist, was **quer** zur Sichtlinie geschieht. Um die **Opposition** (Sonne – Erde – Mars in einer Linie) bewegen sich beide quer zur Sichtlinie in dieselbe Richtung. Die Erde ist schneller, deshalb schwenkt die Sichtlinie zurück.

Weit weg von der Opposition läuft die Erde eher auf Mars zu oder von ihm weg, oder auf der anderen Seite der Sonne ihm entgegen. Dann schwenkt die Sichtlinie vorwärts. An den zwei Umkehrpunkten scheint Mars kurz stillzustehen.

Warum eine **Schleife** und nicht nur ein Hin und Her auf derselben Strecke? Die Marsbahn ist ein wenig gegen die Erdbahn geneigt. Deshalb ändert sich auch die Höhe des Planeten über der Ekliptik, der Ebene der Erdbahn. Hin- und Rückweg liegen nebeneinander. Das Labor überhöht diese Höhe 5-fach, damit du sie siehst.

**Modell und Wirklichkeit:** Das Labor rechnet mit Kreisbahnen. Die echten Bahnen sind leicht elliptisch, die Marsbahn deutlich mehr als die Erdbahn. Deshalb sind Dauer, Bogen und Abstand von Schleife zu Schleife verschieden. Im Bild stimmt zwar das Verhältnis der Bahnradien, aber die Kugeln sind viel zu groß und der Sternenring viel zu nah.`,
    zh: `想象你在高速公路上超过一辆较慢的卡车。卡车在向前开，可是在远山的背景前，它好像在向后滑。火星正是这样：远山就是恒星，你的汽车就是地球。

地球更“快”，而且快在两方面：它的路程更短，**而且**轨道速度更大。关键在于**垂直于**视线方向上发生了什么。在**冲**（太阳—地球—火星排成一线）附近，两者都垂直于视线朝同一方向运动。地球更快，所以视线向后摆。

离冲很远时，地球主要是朝着火星或背离火星运动，或者在太阳另一侧与它反向运动。这时视线向前摆。在两个转折点上，火星看上去短暂地停住。

为什么是一个**环**，而不只是在同一条线上来回？火星轨道相对地球轨道稍有倾斜，所以行星离黄道（地球轨道平面）的高度也在变化。去路和回路因此并排错开。实验室把这个高度放大了 5 倍，让你看得见。

**模型与现实：** 实验室按圆轨道计算。真实轨道略呈椭圆，火星轨道比地球轨道扁得多。所以每次逆行的持续时间、弧度和距离都不一样。画面中两条轨道半径的比例是对的，但天体画得太大，恒星环也近得多。`,
    en: `Imagine you overtake a slower lorry on the motorway. It is driving forwards, but against the distant mountains it seems to slide backwards. Mars is just like that: the mountains are the stars, your car is the Earth.

The Earth is quicker in two ways: it has the shorter path **and** the greater orbital speed. What matters is what happens **across** the line of sight. Around **opposition** (Sun – Earth – Mars in a line) both move across the line of sight in the same direction. The Earth is faster, so the line of sight swings back.

Far from opposition the Earth moves more towards Mars or away from it, or, on the other side of the Sun, against it. Then the line of sight swings forwards. At the two turning points Mars seems to stand still for a moment.

Why a **loop** and not just to and fro along the same track? The orbit of Mars is slightly tilted against that of the Earth. So the planet's height above the ecliptic, the plane of the Earth's orbit, changes too. The way there and the way back lie side by side. The lab exaggerates this height 5 times so that you can see it.

**Model and reality:** the lab uses circular orbits. The real orbits are slightly elliptical, that of Mars much more so than that of the Earth. So duration, arc and distance differ from one loop to the next. In the picture the ratio of the orbit radii is right, but the balls are far too big and the star ring is far too close.`
  },
  formula: {
    intro: {
      de: 'Wie oft kommt die Schleife wieder? Die Erde muss dafür den Planeten **überrunden**. Pro Tag schafft sie den Anteil 1/T_E eines Umlaufs, der äußere Planet nur 1/T_P. Der Vorsprung wächst täglich um die Differenz.',
      zh: '逆行环多久出现一次？地球必须比行星**多跑一整圈**。地球每天走完一圈的 1/T_E，外行星只走 1/T_P。领先的部分每天增加二者之差。',
      en: 'How often does the loop come back? For that the Earth has to **lap** the planet. Each day it covers the fraction 1/T_E of an orbit, the outer planet only 1/T_P. The lead grows daily by the difference.'
    },
    eq: '1/S = 1/T_E − 1/T_P',
    read: {
      de: 'Eins durch die synodische Umlaufzeit gleich eins durch die Umlaufzeit der Erde minus eins durch die Umlaufzeit des Planeten.',
      zh: '会合周期分之一，等于地球公转周期分之一减去行星公转周期分之一。',
      en: 'One over the synodic period equals one over the Earth\'s orbital period minus one over the planet\'s orbital period.'
    },
    symbols: [
      ['S', { de: 'synodische Umlaufzeit: Zeit von einer Opposition bis zur nächsten, in Tagen', zh: '会合周期：从一次冲到下一次冲的时间，单位天', en: 'synodic period: time from one opposition to the next, in days' }],
      ['T_E', { de: '[[umlaufzeit]] der Erde: 365,25 Tage', zh: '地球的[[umlaufzeit]]：365.25 天', en: '[[umlaufzeit]] of the Earth: 365.25 days' }],
      ['T_P', { de: 'Umlaufzeit des äußeren Planeten um die Sonne, in Tagen', zh: '外行星绕太阳的公转周期，单位天', en: 'orbital period of the outer planet around the Sun, in days' }]
    ],
    example: {
      de: `**Mars** (T_P = 687 Tage): 1/S = 1/365,25 − 1/687 pro Tag, also S ≈ 780 Tage. Das sind gut zwei Jahre.

**Jupiter** (T_P = 4333 Tage): S ≈ 399 Tage. Jupiter kommt in einem Jahr nicht weit, deshalb holt die Erde ihn schon etwa einen Monat nach einem Jahr wieder ein.`,
      zh: `**火星**（T_P = 687 天）：每天 1/S = 1/365.25 − 1/687，所以 S ≈ 780 天，两年多一点。

**木星**（T_P = 4333 天）：S ≈ 399 天。木星一年走不了多远，所以过了一年后大约再过一个月，地球就又追上它了。`,
      en: `**Mars** (T_P = 687 days): 1/S = 1/365.25 − 1/687 per day, so S ≈ 780 days. That is a good two years.

**Jupiter** (T_P = 4333 days): S ≈ 399 days. Jupiter does not get far in a year, so the Earth catches it again only about a month after one year.`
    },
    deeper: {
      de: `Wie schnell läuft Mars bei der Opposition scheinbar zurück? Für Kreisbahnen in einer Ebene ist die Bahngeschwindigkeit v = 2π · r / T. Erde: v_E = 0,01720 AE pro Tag, Mars: v_M = 0,01394 AE pro Tag. Beide stehen quer zur Sichtlinie, der Abstand ist r_M − r_E = 0,524 AE. Die Winkelgeschwindigkeit der Sichtlinie ist

ω = (v_M − v_E) / (r_M − r_E) ≈ −0,0062 pro Tag (im Bogenmaß), also etwa −0,36° pro Tag.

Das Minuszeichen heißt: rückläufig. Für Jupiter erhältst du nur etwa −0,13° pro Tag, weil der Abstand viel größer ist.`,
      zh: `冲的时候，火星看起来倒退得多快？对同一平面内的圆轨道，轨道速度 v = 2π · r / T。地球：v_E = 0.01720 AU 每天；火星：v_M = 0.01394 AU 每天。两个速度都垂直于视线，距离为 r_M − r_E = 0.524 AU。视线的角速度是

ω = (v_M − v_E) / (r_M − r_E) ≈ 每天 −0.0062（弧度），即大约每天 −0.36°。

负号表示逆行。对木星只得到约每天 −0.13°，因为距离大得多。`,
      en: `How fast does Mars seem to move back at opposition? For circular orbits in one plane the orbital speed is v = 2π · r / T. Earth: v_E = 0.01720 AU per day, Mars: v_M = 0.01394 AU per day. Both are at right angles to the line of sight, and the distance is r_M − r_E = 0.524 AU. The angular velocity of the line of sight is

ω = (v_M − v_E) / (r_M − r_E) ≈ −0.0062 per day (in radians), or about −0.36° per day.

The minus sign means retrograde. For Jupiter you get only about −0.13° per day, because the distance is much greater.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei der Rückläufigkeit läuft Mars auf seiner Bahn wirklich rückwärts.“', zh: '“逆行时，火星在轨道上真的倒着走。”', en: '"During retrograde motion Mars really runs backwards along its orbit."' },
      fix: {
        de: 'Nein. Im Labor läuft die rote Kugel die ganze Zeit im selben Drehsinn um die Sonne. Nur die Richtung, in der wir sie von der bewegten Erde aus sehen, dreht zurück.',
        zh: '不对。实验室里红色小球一直沿同一方向绕太阳运行。只是我们从运动的地球上看它的方向在向回转。',
        en: 'No. In the lab the red ball goes round the Sun in the same sense all the time. Only the direction in which we see it from the moving Earth turns back.'
      }
    },
    {
      claim: { de: '„Die Schleife entsteht, weil Mars bei der Opposition langsamer wird.“', zh: '“逆行环是因为火星在冲时变慢了。”', en: '"The loop arises because Mars slows down at opposition."' },
      fix: {
        de: 'In diesem Modell läuft Mars mit völlig gleichbleibendem Tempo, und die Schleife entsteht trotzdem. Entscheidend ist, dass die Erde gerade schneller an ihm vorbeizieht.',
        zh: '在这个模型里，火星的速率完全不变，逆行环照样出现。关键是地球正以更快的速度从它旁边超过。',
        en: 'In this model Mars moves at a completely constant speed, and the loop still appears. What matters is that the faster Earth is just passing it.'
      }
    },
    {
      claim: { de: '„Die Schleife kommt jedes Mal nach einem Marsjahr (687 Tage) wieder.“', zh: '“每过一个火星年（687 天），逆行就出现一次。”', en: '"The loop returns after every Martian year (687 days)."' },
      fix: {
        de: 'Nach 687 Tagen ist zwar Mars wieder am selben Ort, die Erde aber nicht. Erst nach rund 780 Tagen hat sie ihn neu eingeholt.',
        zh: '687 天后火星回到了原处，但地球没有。要过大约 780 天，地球才重新追上它。',
        en: 'After 687 days Mars is back in the same place, but the Earth is not. Only after about 780 days has it caught up with Mars again.'
      }
    }
  ],
  life: {
    de: `**Am Himmel:** Um die Opposition steht Mars der Sonne gegenüber. Er ist dann fast die ganze Nacht zu sehen und besonders hell. Mit einer Sternkarte oder Fotos im Abstand von einigen Nächten kannst du seine Schleife vor einem [[sternbild|Sternbild]] selbst verfolgen.

**Raumfahrt:** Günstige Startfenster für Flüge zum Mars wiederholen sich im selben Takt wie die Oppositionen, etwa alle 26 Monate.

**Weltbilder:** Kopernikus erklärte die Schleifen 1543 damit, dass sich die Erde selbst bewegt. Wenn sie sich bewegt, müssten sich auch nahe Sterne vor den fernen verschieben. Darum geht es in der nächsten Lektion „Die Sternparallaxe“.`,
    zh: `**天上：** 冲前后，火星位于与太阳相对的方向。这时几乎整夜都能看到它，而且特别亮。对照星图，或每隔几个晚上拍一张照片，你就能亲自追踪它在某个[[sternbild]]里画出的环。

**航天：** 飞往火星的有利发射窗口与冲按同样的节奏重复，大约每 26 个月一次。

**宇宙观：** 哥白尼在 1543 年用地球自身的运动解释了逆行环。既然地球在动，近处的恒星相对远处的恒星也应当发生位移。这就是下一课“恒星视差”的内容。`,
    en: `**In the sky:** around opposition Mars is opposite the Sun. It can then be seen almost all night and is especially bright. With a star chart, or photos taken a few nights apart, you can follow its loop in a [[sternbild|constellation]] yourself.

**Spaceflight:** good launch windows for flights to Mars recur in the same rhythm as the oppositions, about every 26 months.

**World views:** in 1543 Copernicus explained the loops by the motion of the Earth itself. If the Earth moves, nearby stars should also shift against distant ones. That is the topic of the next lesson, "Stellar parallax".`
  },
  quiz: [
    {
      q: { de: 'Ein gedachter äußerer Planet braucht 730 Tage für einen Umlauf, die Erde 365 Tage (Kreisbahnen). Wie groß ist die Zeit zwischen zwei Oppositionen?', zh: '假想的一颗外行星公转一周要 730 天，地球要 365 天（圆轨道）。两次冲之间相隔多久？', en: 'An imagined outer planet needs 730 days for one orbit, the Earth 365 days (circular orbits). How long is it between two oppositions?' },
      options: [
        { de: '730 Tage', zh: '730 天', en: '730 days' },
        { de: '365 Tage', zh: '365 天', en: '365 days' },
        { de: '1095 Tage', zh: '1095 天', en: '1095 days' },
        { de: '547 Tage', zh: '547 天', en: '547 days' }
      ],
      answer: 0,
      explain: { de: '1/S = 1/365 − 1/730 = 1/730, also S = 730 Tage. In dieser Zeit macht die Erde 2 Umläufe und der Planet 1: genau eine Runde Vorsprung.', zh: '1/S = 1/365 − 1/730 = 1/730，所以 S = 730 天。这段时间里地球转 2 圈，行星转 1 圈：正好多一圈。', en: '1/S = 1/365 − 1/730 = 1/730, so S = 730 days. In that time the Earth makes 2 orbits and the planet 1: exactly one lap ahead.' }
    },
    {
      q: { de: 'Angenommen, der Beobachter stünde an einem festen Ort 1 AE von der Sonne und würde sich nicht mitbewegen. Mars läuft wie im Modell auf seinem Kreis. Was sieht der Beobachter?', zh: '假设观测者固定在距太阳 1 AU 的某处不动，火星像模型里那样沿圆轨道运行。观测者会看到什么？', en: 'Suppose the observer stayed at a fixed place 1 AU from the Sun and did not move. Mars runs on its circle as in the model. What does the observer see?' },
      options: [
        { de: 'Mars wandert immer in dieselbe Richtung, ohne Rückläufigkeit.', zh: '火星总朝同一方向移动，不会逆行。', en: 'Mars always wanders in the same direction, with no retrograde motion.' },
        { de: 'Mars macht seine Schleifen wie bisher.', zh: '火星照样出现逆行环。', en: 'Mars makes its loops as before.' },
        { de: 'Mars läuft die ganze Zeit rückläufig.', zh: '火星一直在逆行。', en: 'Mars is retrograde all the time.' }
      ],
      answer: 0,
      explain: { de: 'Der Beobachter steht innerhalb der Marsbahn. Läuft Mars im Kreis um ihn herum, dreht sich die Blickrichtung stets im selben Sinn (nur ungleich schnell). Erst die Bewegung der Erde erzeugt die Rückläufigkeit.', zh: '观测者在火星轨道以内。火星绕着他转圈，视线方向总朝同一方向转动（只是快慢不均）。只有地球的运动才造成逆行。', en: 'The observer is inside the orbit of Mars. As Mars circles around them, the viewing direction always turns in the same sense (only at varying speed). Only the motion of the Earth produces retrograde motion.' }
    },
    {
      q: { de: 'Im Diagramm „scheinbare Länge gegen Zeit“ fällt die Kurve eine Zeit lang. Was bedeutet das?', zh: '在“视黄经—时间”图上，曲线有一段时间下降。这说明什么？', en: 'In the diagram "apparent longitude against time" the curve falls for a while. What does that mean?' },
      options: [
        { de: 'Der Planet ist in dieser Zeit rückläufig.', zh: '这段时间行星在逆行。', en: 'The planet is retrograde during this time.' },
        { de: 'Der Planet entfernt sich in dieser Zeit von der Erde.', zh: '这段时间行星在远离地球。', en: 'The planet is moving away from the Earth during this time.' },
        { de: 'Der Planet nähert sich in dieser Zeit der Sonne.', zh: '这段时间行星在靠近太阳。', en: 'The planet is approaching the Sun during this time.' }
      ],
      answer: 0,
      explain: { de: 'Die scheinbare Länge gibt nur die Blickrichtung an. Nimmt sie ab, wandert der Planet vor den Sternen nach Westen. Über den Abstand sagt die Kurve nichts Direktes.', zh: '视黄经只表示观看方向。它减小，说明行星在恒星背景上向西移动。曲线并不直接给出距离。', en: 'The apparent longitude gives only the viewing direction. If it decreases, the planet wanders westwards against the stars. The curve says nothing direct about the distance.' }
    }
  ],
  ledger: [
    { v: 2.52, calc: () => simPos(MARS, 0).dist, note: 'Earth–Mars distance day 0 (sim planetPos)' },
    { v: 70, calc: () => 435 - 365, note: 'Mars retrograde, slider days 365 to 435' },
    { v: 42.2, calc: () => simPos(MARS, 365).lam, note: 'apparent longitude day 365 (sim readout)' },
    { v: 34.3, calc: () => simPos(MARS, 400).lam, note: 'apparent longitude day 400 (sim readout)' },
    { v: 26.3, calc: () => simPos(MARS, 435).lam, note: 'apparent longitude day 435 (sim readout)' },
    { v: 16, calc: () => Math.round(simPos(MARS, 365).lam - simPos(MARS, 435).lam), note: 'Mars arc in degrees' },
    { v: 0.63, calc: () => simPos(MARS, 365).dist, note: 'distance day 365 (sim readout)' },
    { v: 0.63, calc: () => simPos(MARS, 435).dist, note: 'distance day 435 (sim readout)' },
    { v: 0.53, calc: () => simPos(MARS, 400).dist, note: 'distance day 400' },
    { v: 120, calc: () => 260 - 140, note: 'Jupiter retrograde days 140 to 260' },
    { v: 540, calc: () => simRetro(JUP, 405)[0], note: 'Jupiter second loop, first slider day' },
    { v: 655, calc: () => simRetro(JUP, 405)[1], note: 'Jupiter second loop, last slider day' },
    { v: 10, calc: () => Math.round(simPos(JUP, 140).lam - simPos(JUP, 260).lam), note: 'Jupiter arc in degrees (sim longitudes)' },
    { v: 4.20, calc: () => simPos(JUP, 200).dist, note: 'Jupiter distance day 200' },
    { v: 780, calc: () => 1 / (1 / 365.25 - 1 / 687), approx: true, note: 'synodic period Mars' },
    { v: 399, calc: () => 1 / (1 / 365.25 - 1 / 4333), approx: true, note: 'synodic period Jupiter' },
    { v: 0.01720, calc: () => 2 * Math.PI / 365.25, note: 'Earth speed AU/day' },
    { v: 0.01394, calc: () => 2 * Math.PI * 1.524 / 686.98, note: 'Mars speed AU/day' },
    { v: 0.524, calc: () => 1.524 - 1, note: 'distance in the plane at opposition' },
    { v: 0.0062, calc: () => (2 * Math.PI / 365.25 - 2 * Math.PI * 1.524 / 686.98) / 0.524, approx: true, note: 'angular rate Mars rad/day (magnitude)' },
    { v: 0.36, calc: () => (2 * Math.PI / 365.25 - 2 * Math.PI * 1.524 / 686.98) / 0.524 * 180 / Math.PI, approx: true, note: 'same in degrees/day' },
    { v: 0.13, calc: () => (2 * Math.PI / 365.25 - 2 * Math.PI * 5.203 / 4332.6) / 4.203 * 180 / Math.PI, approx: true, note: 'Jupiter degrees/day' },
    { v: 26, calc: () => 780 / (365.25 / 12), approx: true, note: 'synodic period in months' },
    { v: 730, calc: () => 1 / (1 / 365 - 1 / 730), note: 'quiz 1' }
  ]
});
