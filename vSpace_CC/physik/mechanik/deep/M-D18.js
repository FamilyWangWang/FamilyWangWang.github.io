/* M-D18 · Wissen: Swing-by: Schwung holen am Planeten / 引力弹弓：借行星加速 / Swing-by: gaining speed at a planet */
const MU = 1772, UJ = 13.1, VI = 10;
const swg = (side, rp) => {
  const e = 1 + rp * VI * VI / MU, d = 2 * Math.asin(1 / e), sg = side === 'behind' ? 1 : -1;
  const vx = sg * VI * Math.sin(d), vy = VI * Math.cos(d);
  return { e, d: d * 180 / Math.PI, vx, vy, so: Math.hypot(UJ + vx, vy) };
};
Lab.deep({
  id: 'M-D18',
  lead: {
    de: 'Bei einem Swing-by holt sich eine Sonde Schwung vom Planeten, ohne Treibstoff zu verbrauchen. Im Bezugssystem des Planeten ändert sich nur die **Richtung** der Geschwindigkeit, nicht ihr Betrag. Von der Sonne aus gesehen kommt die Bahngeschwindigkeit U des Planeten dazu: **v = U + v_rel**. Je nachdem, ob die Sonde hinter oder vor dem Planeten vorbeifliegt, wird sie dadurch schneller oder langsamer.',
    zh: '引力弹弓中，探测器不消耗燃料，就能从行星那里“借”到速度。在行星参考系里，速度只改变**方向**，大小不变。从太阳看，还要加上行星的轨道速度 U：**v = U + v_rel**。探测器从行星后方还是前方经过，就决定了它变快还是变慢。',
    en: 'In a swing-by a probe gains speed from a planet without using any fuel. In the planet’s frame of reference only the **direction** of the velocity changes, not its magnitude. Seen from the Sun, the planet’s orbital velocity U is added: **v = U + v_rel**. Whether the probe passes behind or in front of the planet decides whether it becomes faster or slower.'
  },
  seen: {
    de: `Im Labor fliegt eine Sonde am Jupiter vorbei. Jupiter selbst bewegt sich mit U = 13,1 km/s um die Sonne, die Sonde kommt senkrecht zu dieser Richtung auf ihn zu: mit 10 km/s relativ zum Planeten. Ihr kleinster Abstand vom Planetenmittelpunkt ist zuerst 5 Jupiterradien, und sie fliegt **hinter** Jupiter vorbei.

**Im Bezugssystem des Planeten** läuft sie auf einer [[hyperbel|Hyperbel]]: Sie wird umgelenkt, und zwar um etwa 102°. Vorher und nachher beträgt ihre Geschwindigkeit relativ zum Planeten 10 km/s. Nur die Richtung ist anders.

**Im Bezugssystem der Sonne** sieht es anders aus. Zerlege die Geschwindigkeit in einen Anteil in Jupiters Flugrichtung und einen senkrechten Anteil (in km/s):

<table><tr><th></th><th>v_rel (Planet)</th><th>v = U + v_rel (Sonne)</th><th>Betrag</th></tr><tr><td>vorher</td><td>(0 ; 10,0)</td><td>(13,1 ; 10,0)</td><td>16,5 km/s</td></tr><tr><td>nachher, hinter Jupiter</td><td>(9,8 ; −2,2)</td><td>(22,9 ; −2,2)</td><td>23,0 km/s</td></tr><tr><td>nachher, vor Jupiter</td><td>(−9,8 ; −2,2)</td><td>(3,3 ; −2,2)</td><td>4,0 km/s</td></tr></table>

Die Sonde wird hinter dem Planeten also von 16,5 km/s auf 23,0 km/s schneller, vor ihm dagegen auf 4,0 km/s langsamer.
Dann hast du den Abstand verändert: Je näher die Sonde kommt, desto stärker wird sie abgelenkt, bei 1 Jupiterradius um 142°. Trotzdem ist der Gewinn dort mit 20,8 km/s kleiner als bei etwa 7 Jupiterradien, wo die Sonde 23,1 km/s erreicht.`,
    zh: `实验里，一个探测器飞越木星。木星自身以 U = 13.1 km/s 绕太阳运动，探测器垂直于这个方向朝它飞来：相对行星的速度为 10 km/s。它离行星中心的最近距离起初是 5 个木星半径，并且从木星**后方**经过。

**在行星参考系中**，它走一条[[hyperbel]]：被偏转，偏转角约 102°。飞越前后，它相对行星的速度都是 10 km/s，只有方向不同。

**在太阳参考系中**，情形就不一样了。把速度分解为沿木星运动方向的分量和与之垂直的分量（单位 km/s）：

<table><tr><th></th><th>v_rel（行星系）</th><th>v = U + v_rel（太阳系）</th><th>大小</th></tr><tr><td>之前</td><td>(0 ; 10.0)</td><td>(13.1 ; 10.0)</td><td>16.5 km/s</td></tr><tr><td>之后，经过木星后方</td><td>(9.8 ; −2.2)</td><td>(22.9 ; −2.2)</td><td>23.0 km/s</td></tr><tr><td>之后，经过木星前方</td><td>(−9.8 ; −2.2)</td><td>(3.3 ; −2.2)</td><td>4.0 km/s</td></tr></table>

所以，从行星后方经过时，探测器从 16.5 km/s 加速到 23.0 km/s；从前方经过时，则减速到 4.0 km/s。
然后你改变了距离：探测器靠得越近，偏转越大，在 1 个木星半径处达到 142°。尽管如此，那里的增益只有 20.8 km/s，比 7 个木星半径左右时的 23.1 km/s 要小。`,
    en: `In the lab a probe flies past Jupiter. Jupiter itself moves around the Sun at U = 13.1 km/s; the probe approaches it perpendicular to that direction, at 10 km/s relative to the planet. Its closest distance from the planet’s centre is at first 5 Jupiter radii, and it passes **behind** Jupiter.

**In the planet’s frame of reference** it follows a [[hyperbel|hyperbola]]: it is deflected, by about 102°. Before and after, its speed relative to the planet is 10 km/s. Only the direction differs.

**In the Sun’s frame of reference** it looks different. Split the velocity into a part along Jupiter’s direction of motion and a perpendicular part (in km/s):

<table><tr><th></th><th>v_rel (planet)</th><th>v = U + v_rel (Sun)</th><th>magnitude</th></tr><tr><td>before</td><td>(0 ; 10.0)</td><td>(13.1 ; 10.0)</td><td>16.5 km/s</td></tr><tr><td>after, behind Jupiter</td><td>(9.8 ; −2.2)</td><td>(22.9 ; −2.2)</td><td>23.0 km/s</td></tr><tr><td>after, in front of Jupiter</td><td>(−9.8 ; −2.2)</td><td>(3.3 ; −2.2)</td><td>4.0 km/s</td></tr></table>

So behind the planet the probe speeds up from 16.5 km/s to 23.0 km/s, in front of it it slows down to 4.0 km/s.
Then you changed the distance: the closer the probe comes, the more it is deflected, by 142° at 1 Jupiter radius. Even so the result there, 20.8 km/s, is smaller than at about 7 Jupiter radii, where the probe reaches 23.1 km/s.`
  },
  why: {
    de: `**Warum bleibt die Geschwindigkeit relativ zum Planeten gleich?** Die Gravitation des Planeten ist eine konservative Kraft. Die Sonde gewinnt auf dem Weg hinein an Geschwindigkeit und verliert sie auf dem Weg hinaus wieder. Weit entfernt hat sie deshalb dieselbe Geschwindigkeit wie am Anfang. Wie bei einem [[elastischer_stoss|elastischen Stoß]] an einer schweren Wand ändert sich im Bezugssystem des Planeten nur die Richtung.

**Warum sieht die Sonne trotzdem mehr?** Geschwindigkeiten hängen vom Bezugssystem ab. Die Geschwindigkeit der Sonde relativ zur Sonne ist die Summe aus Jupiters Geschwindigkeit U und der Geschwindigkeit v_rel relativ zu Jupiter. Das ist eine Vektoraddition, und die Länge der Summe hängt vom Winkel ab. Vorher stehen U und v_rel senkrecht aufeinander (Satz des Pythagoras). Nachher ist v_rel gedreht: Zeigt es großenteils in Richtung von U, wird die Summe länger, zeigt es gegen U, wird sie kürzer. Den größten Gewinn gäbe ein frontaler Anflug mit Umkehr um 180°: Dann wächst der Betrag um 2·U, hier um 26,2 km/s.

**Woher kommt die Energie?** Aus Jupiters Bahnbewegung. Der Planet zieht an der Sonde, die Sonde zieht genauso stark an ihm zurück. Nach der [[impulserhaltung|Impulserhaltung]] verliert Jupiter genau den Impuls, den die Sonde gewinnt. Weil er unvorstellbar viel schwerer ist, wird er nur unmessbar wenig langsamer. Das Modell im Labor rechnet deshalb mit einem Jupiter, der unverändert mit U weiterfliegt, und lässt die Gravitation der Sonne während des kurzen Vorbeiflugs außer Acht.

**Warum nicht möglichst nah?** Bei 90° Ablenkung zeigt v_rel nachher genau in Jupiters Flugrichtung, und der Anteil in diese Richtung ist am größten. Wird die Sonde noch stärker abgelenkt (bei 1 Jupiterradius um 142°), dreht v_rel schon wieder ein Stück zurück, und der Anteil schrumpft. Der beste Abstand liegt bei etwa 90° Ablenkung, im Labor bei etwa 7 Jupiterradien (dort 91,6°).`,
    zh: `**为什么相对行星的速度大小不变？** 行星的引力是保守力。探测器在飞入的过程中速度增大，飞出时又减小。所以飞到远处时，它的速度与开始时相同。这很像[[elastischer_stoss]]：一个球撞到沉重的墙上弹回来，在墙的参考系里只改变方向。

**为什么太阳却看到更大的速度？** 速度取决于参考系。探测器相对太阳的速度，等于木星的速度 U 与相对木星的速度 v_rel 之和。这是矢量相加，和的长度取决于夹角。之前 U 与 v_rel 互相垂直（勾股定理）。之后 v_rel 转过了一个角度：如果它大部分指向 U 的方向，合速度变长；如果它指向 U 的反方向，合速度变短。最大的增益出现在迎面飞来并折返 180° 时：速度大小增加 2·U，这里是 26.2 km/s。

**能量从哪里来？** 来自木星的轨道运动。行星拉着探测器，探测器也同样大小地反过来拉行星。根据[[impulserhaltung]]，木星失去的动量恰好等于探测器获得的动量。由于木星重得无法想象，它变慢的程度小到测不出来。因此实验里的模型认为木星仍以不变的 U 继续运动，并且在短暂的飞越过程中不考虑太阳的引力。

**为什么不是越近越好？** 偏转 90° 时，之后的 v_rel 正好指向木星的运动方向，这个方向上的分量最大。如果偏转更大（1 个木星半径处为 142°），v_rel 又转回去一部分，分量变小。最佳距离在偏转约 90° 的位置，实验里约为 7 个木星半径（更精确地说，7 个半径处为 91.6°）。`,
    en: `**Why does the speed relative to the planet stay the same?** The planet’s gravity is a conservative force. The probe gains speed on the way in and loses it again on the way out. Far away it therefore has the same speed as at the start. This is like an [[elastischer_stoss|elastic collision]]: a ball bouncing off a heavy wall changes only its direction in the wall’s frame of reference.

**Why does the Sun see more anyway?** Velocities depend on the frame of reference. The probe’s velocity relative to the Sun is the sum of Jupiter’s velocity U and the velocity v_rel relative to Jupiter. This is a vector addition, and the length of the sum depends on the angle. Before, U and v_rel are perpendicular (Pythagorean theorem). Afterwards v_rel is turned: if it points largely along U, the sum becomes longer, if it points against U, it becomes shorter. The greatest gain would come from a head-on approach with a 180° reversal: the speed then grows by 2·U, here by 26.2 km/s.

**Where does the energy come from?** From Jupiter’s orbital motion. The planet pulls on the probe, and the probe pulls back on it just as strongly. By [[impulserhaltung|conservation of momentum]] Jupiter loses exactly the momentum the probe gains. Because it is unimaginably heavier, it becomes slower by an immeasurably small amount. The model in the lab therefore uses a Jupiter that keeps moving on unchanged at U, and ignores the Sun’s gravity during the short fly-by.

**Why not as close as possible?** At 90° deflection v_rel afterwards points exactly in Jupiter’s direction of motion, and the part in that direction is largest. If the probe is deflected even more (142° at 1 Jupiter radius), v_rel turns back a little again and that part shrinks. The best distance is where the deflection is about 90°, in the lab about 7 Jupiter radii (more precisely 91.6° at 7 radii).`
  },
  formula: {
    intro: {
      de: 'Der Trick steckt in einer einzigen Vektorgleichung. Sie rechnet die Geschwindigkeit vom Bezugssystem des Planeten in das der Sonne um (galileische Geschwindigkeitsaddition).',
      zh: '窍门全在一个矢量等式里。它把速度从行星参考系换算到太阳参考系（伽利略速度相加）。',
      en: 'The trick lies in a single vector equation. It converts the velocity from the planet’s frame of reference to the Sun’s (Galilean addition of velocities).'
    },
    eq: 'v = U + v_rel',
    read: {
      de: 'Geschwindigkeit der Sonde relativ zur Sonne gleich Geschwindigkeit des Planeten plus Geschwindigkeit der Sonde relativ zum Planeten. Alle drei sind Vektoren.',
      zh: '探测器相对太阳的速度，等于行星的速度加上探测器相对行星的速度。三者都是矢量。',
      en: 'velocity of the probe relative to the Sun equals velocity of the planet plus velocity of the probe relative to the planet. All three are vectors.'
    },
    symbols: [
      ['v', { de: 'Geschwindigkeit der Sonde relativ zur Sonne in km/s', zh: '探测器相对太阳的速度，单位 km/s', en: 'velocity of the probe relative to the Sun in km/s' }],
      ['U', { de: 'Geschwindigkeit des Planeten relativ zur Sonne in km/s (Jupiter: 13,1 km/s)', zh: '行星相对太阳的速度，单位 km/s（木星：13.1 km/s）', en: 'velocity of the planet relative to the Sun in km/s (Jupiter: 13.1 km/s)' }],
      ['v_rel', { de: 'Geschwindigkeit der Sonde relativ zum Planeten in km/s (Betrag hier 10 km/s, vorher und nachher)', zh: '探测器相对行星的速度，单位 km/s（这里大小为 10 km/s，前后相同）', en: 'velocity of the probe relative to the planet in km/s (magnitude here 10 km/s, before and after)' }]
    ],
    example: {
      de: `**Vorher:** U = (13,1 ; 0) km/s und v_rel = (0 ; 10,0) km/s ergeben v = (13,1 ; 10,0) km/s. Der Betrag ist √(13,1² + 10,0²) km/s = **16,5 km/s**.

**Nachher, hinter Jupiter, 5 Jupiterradien:** v_rel = (9,8 ; −2,2) km/s. Dann ist v = (13,1 + 9,8 ; −2,2) km/s = (22,9 ; −2,2) km/s und der Betrag √(22,9² + 2,2²) km/s = **23,0 km/s**.

**Nachher, vor Jupiter:** v_rel = (−9,8 ; −2,2) km/s. Dann ist v = (3,3 ; −2,2) km/s und der Betrag √(3,3² + 2,2²) km/s = **4,0 km/s**.`,
      zh: `**之前：** U = (13.1 ; 0) km/s，v_rel = (0 ; 10.0) km/s，得 v = (13.1 ; 10.0) km/s。大小为 √(13.1² + 10.0²) km/s = **16.5 km/s**。

**之后，经过木星后方，5 个木星半径：** v_rel = (9.8 ; −2.2) km/s。于是 v = (13.1 + 9.8 ; −2.2) km/s = (22.9 ; −2.2) km/s，大小为 √(22.9² + 2.2²) km/s = **23.0 km/s**。

**之后，经过木星前方：** v_rel = (−9.8 ; −2.2) km/s。于是 v = (3.3 ; −2.2) km/s，大小为 √(3.3² + 2.2²) km/s = **4.0 km/s**。`,
      en: `**Before:** U = (13.1 ; 0) km/s and v_rel = (0 ; 10.0) km/s give v = (13.1 ; 10.0) km/s. The magnitude is √(13.1² + 10.0²) km/s = **16.5 km/s**.

**After, behind Jupiter, 5 Jupiter radii:** v_rel = (9.8 ; −2.2) km/s. Then v = (13.1 + 9.8 ; −2.2) km/s = (22.9 ; −2.2) km/s and the magnitude is √(22.9² + 2.2²) km/s = **23.0 km/s**.

**After, in front of Jupiter:** v_rel = (−9.8 ; −2.2) km/s. Then v = (3.3 ; −2.2) km/s and the magnitude is √(3.3² + 2.2²) km/s = **4.0 km/s**.`
    },
    deeper: {
      de: 'Warum gewinnt man am meisten bei 90°? Nenne den Anteil von v_rel (nachher) in Richtung von U v_x und den senkrechten Anteil v_y. Wegen v_x² + v_y² = v_rel² ist v_nachher² − v_vorher² = (U + v_x)² + v_y² − (U² + v_rel²) = 2·U·v_x. Der Zuwachs von v² ist also proportional zu v_x. Mit v_x = v_rel·sin δ ist er bei δ = 90° am größten. Die Ablenkung folgt aus δ = 2·arcsin(1/e) mit e = 1 + rp·v_rel² / μ, hier μ = G·M/R_J = 1772 km²/s² (Jupiterradius R_J als Längeneinheit). Für δ = 90° braucht man e = √2 und damit rp ≈ 7,3 Jupiterradien. Beispiel hinter Jupiter, rp = 5: e = 1 + 5·100 / 1772 ≈ 1,28, also δ ≈ 102°. Der Zuwachs ist 2·13,1·9,8 ≈ 257 (km/s)², und √(272 + 257) km/s = 23,0 km/s.',
      zh: '为什么偏转 90° 时增益最大？把之后的 v_rel 沿 U 方向的分量记作 v_x，垂直分量记作 v_y。由于 v_x² + v_y² = v_rel²，有 v_之后² − v_之前² = (U + v_x)² + v_y² − (U² + v_rel²) = 2·U·v_x。所以 v² 的增量与 v_x 成正比。因为 v_x = v_rel·sin δ，δ = 90° 时最大。偏转角由 δ = 2·arcsin(1/e) 给出，其中 e = 1 + rp·v_rel² / μ，这里 μ = G·M/R_J = 1772 km²/s²（以木星半径 R_J 为长度单位）。要得到 δ = 90°，需要 e = √2，因此 rp ≈ 7.3 个木星半径。例子：从木星后方经过，rp = 5：e = 1 + 5·100 / 1772 ≈ 1.28，所以 δ ≈ 102°。v² 的增量为 2·13.1·9.8 ≈ 257 (km/s)²，而 √(272 + 257) km/s = 23.0 km/s。',
      en: 'Why is the gain greatest at 90°? Call the part of v_rel (afterwards) along U v_x and the perpendicular part v_y. Because v_x² + v_y² = v_rel², we get v_after² − v_before² = (U + v_x)² + v_y² − (U² + v_rel²) = 2·U·v_x. So the increase of v² is proportional to v_x. With v_x = v_rel·sin δ it is largest at δ = 90°. The deflection follows from δ = 2·arcsin(1/e) with e = 1 + rp·v_rel² / μ, here μ = G·M/R_J = 1772 km²/s² (Jupiter radius R_J as the unit of length). For δ = 90° you need e = √2 and thus rp ≈ 7.3 Jupiter radii. Example behind Jupiter, rp = 5: e = 1 + 5·100 / 1772 ≈ 1.28, so δ ≈ 102°. The increase is 2·13.1·9.8 ≈ 257 (km/s)², and √(272 + 257) km/s = 23.0 km/s.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Planet beschleunigt die Sonde, also ist sie auch relativ zum Planeten schneller.“', zh: '“行星使探测器加速，所以相对行星它也更快。”', en: '"The planet accelerates the probe, so it is also faster relative to the planet."' },
      fix: {
        de: 'Relativ zum Planeten ist sie vorher und nachher gleich schnell, hier 10 km/s: Die Gravitation macht die Sonde beim Anflug schneller und beim Wegflug wieder langsamer. Schneller wird sie nur relativ zur Sonne, weil v_rel nachher anders zeigt und zu U addiert wird.',
        zh: '相对行星，探测器前后一样快，这里都是 10 km/s：引力使它飞近时变快，飞离时又变慢。只有相对太阳它才变快，因为之后的 v_rel 指向不同，再与 U 相加。',
        en: 'Relative to the planet it is equally fast before and after, here 10 km/s: gravity makes the probe faster on approach and slower again on departure. It becomes faster only relative to the Sun, because v_rel points elsewhere afterwards and is added to U.'
      }
    },
    {
      claim: { de: '„Beim Swing-by entsteht Energie aus dem Nichts.“', zh: '“引力弹弓是凭空产生能量。”', en: '"A swing-by creates energy from nothing."' },
      fix: {
        de: 'Die Gesamtenergie bleibt erhalten. Was die Sonde gewinnt, verliert der Planet: Er wird ein klein wenig langsamer. Wegen seiner riesigen Masse ist das unmessbar wenig, aber es ist keine Energie gratis.',
        zh: '总能量是守恒的。探测器得到的，行星就失去：行星会变慢一点点。由于质量巨大，这个变化小得测不出来，但能量并不是白来的。',
        en: 'The total energy is conserved. What the probe gains, the planet loses: it becomes a tiny bit slower. Because of its huge mass this is immeasurably little, but the energy is not free.'
      }
    },
    {
      claim: { de: '„Man wird immer schneller, wenn man an einem Planeten vorbeifliegt.“', zh: '“飞越行星时总是会变快。”', en: '"You always become faster when you fly past a planet."' },
      fix: {
        de: 'Das hängt von der Seite ab. Hinter dem Planeten gewinnt die Sonde (im Labor 16,5 → 23,0 km/s), vor ihm verliert sie (16,5 → 4,0 km/s). Auf diese Weise bremsen Sonden, die zu Merkur oder zur Sonne wollen.',
        zh: '这取决于从哪一侧经过。从行星后方经过会得到速度（实验中 16.5 → 23.0 km/s），从前方经过则损失速度（16.5 → 4.0 km/s）。想去水星或太阳的探测器就是这样减速的。',
        en: 'It depends on the side. Behind the planet the probe gains (in the lab 16.5 → 23.0 km/s), in front of it it loses (16.5 → 4.0 km/s). This is how probes heading for Mercury or the Sun brake.'
      }
    },
    {
      claim: { de: '„Je näher am Planeten, desto größer der Gewinn.“', zh: '“离行星越近，增益越大。”', en: '"The closer to the planet, the larger the gain."' },
      fix: {
        de: 'Nähe lenkt stärker ab, aber Gewinn bringt nur der Anteil von v_rel in Jupiters Flugrichtung. Der ist bei etwa 90° Ablenkung am größten (bei 7 Jupiterradien: 23,1 km/s). Bei 1 Jupiterradius und 142° bleiben nur 20,8 km/s.',
        zh: '靠得近，偏转更大，但带来增益的只是 v_rel 沿木星运动方向的分量。偏转约 90° 时这个分量最大（7 个木星半径处：23.1 km/s）。在 1 个木星半径、偏转 142° 时，只有 20.8 km/s。',
        en: 'Being close deflects more, but only the part of v_rel along Jupiter’s direction of motion gives a gain. That is largest at about 90° deflection (at 7 Jupiter radii: 23.1 km/s). At 1 Jupiter radius and 142° only 20.8 km/s remain.'
      }
    }
  ],
  life: {
    de: `**Voyager 2:** Die 1977 gestartete Sonde flog an Jupiter (1979), Saturn (1981), Uranus (1986) und Neptun (1989) vorbei. Mit Swing-bys an Jupiter, Saturn und Uranus holte sie Schwung und wurde zum jeweils nächsten Planeten gelenkt. Ohne Swing-bys wäre die Erkundung der äußeren Planeten kaum möglich gewesen.

**Cassini:** Um den Saturn zu erreichen, brauchte die Sonde zwei Venus-, einen Erd- und einen Jupiter-Vorbeiflug.

**Abbremsen:** Wer zu Merkur oder zur Sonne will, muss Geschwindigkeit loswerden. Die Parker Solar Probe nutzte dafür sieben Swing-bys an der Venus.

Wo sich die Kräfte zweier Himmelskörper im mitrotierenden System ausgleichen, kann eine Sonde dagegen „parken“. Davon handelt die nächste Lektion: „Die Lagrange-Punkte“.`,
    zh: `**旅行者 2 号：** 这颗 1977 年发射的探测器先后飞越木星（1979）、土星（1981）、天王星（1986）和海王星（1989）。在木星、土星和天王星处的引力弹弓使它获得速度，并被导向下一颗行星。没有引力弹弓，探索外行星几乎不可能。

**卡西尼号：** 为了到达土星，它需要两次飞越金星、一次飞越地球和一次飞越木星。

**减速：** 想去水星或太阳的探测器必须把速度减下来。帕克太阳探测器为此在金星进行了七次飞越。

反过来，在两个天体的作用力在随之旋转的参考系中相互平衡的地方，探测器可以“停泊”。下一课就讲这个：“拉格朗日点”。`,
    en: `**Voyager 2:** The probe, launched in 1977, flew past Jupiter (1979), Saturn (1981), Uranus (1986) and Neptune (1989). Swing-bys at Jupiter, Saturn and Uranus gave it speed and steered it to the next planet. Without swing-bys the exploration of the outer planets would hardly have been possible.

**Cassini:** To reach Saturn the probe needed two Venus fly-bys, one of the Earth and one of Jupiter.

**Braking:** Whoever heads for Mercury or the Sun has to get rid of speed. The Parker Solar Probe used seven swing-bys at Venus for this.

Where the forces of two celestial bodies balance out in the co-rotating frame, a probe can instead “park”. That is the topic of the next lesson: “The Lagrange points”.`
  },
  quiz: [
    {
      q: {
        de: 'Ein sehr schwerer Planet bewegt sich mit 10 km/s in +x-Richtung. Eine Sonde fliegt ihm mit 5 km/s (relativ zur Sonne) in −x-Richtung genau entgegen und wird vom Planeten um 180° umgelenkt, sodass sie genau in +x-Richtung davonfliegt. Die Geschwindigkeit relativ zum Planeten bleibt dabei im Betrag gleich, der Planet behält seine Geschwindigkeit. Wie schnell ist die Sonde danach relativ zur Sonne?',
        zh: '一颗很重的行星以 10 km/s 沿 +x 方向运动。一个探测器以 5 km/s（相对太阳）沿 −x 方向正对着它飞来，被行星偏转 180°，之后正好沿 +x 方向飞走。相对行星的速度大小保持不变，行星保持原来的速度。之后探测器相对太阳的速度是多少？',
        en: 'A very heavy planet moves at 10 km/s in the +x direction. A probe flies straight towards it at 5 km/s (relative to the Sun) in the −x direction and is turned by the planet through 180°, so that it flies away exactly in the +x direction. The magnitude of the velocity relative to the planet stays the same, and the planet keeps its velocity. How fast is the probe afterwards relative to the Sun?'
      },
      options: [
        { de: '25 km/s', zh: '25 km/s', en: '25 km/s' },
        { de: '5 km/s', zh: '5 km/s', en: '5 km/s' },
        { de: '15 km/s', zh: '15 km/s', en: '15 km/s' },
        { de: '35 km/s', zh: '35 km/s', en: '35 km/s' }
      ],
      answer: 0,
      explain: {
        de: 'Relativ zum Planeten kommt die Sonde mit 5 + 10 = 15 km/s an und fliegt mit 15 km/s davon, nun in +x-Richtung. Relativ zur Sonne: 10 + 15 = 25 km/s. Wie beim Tennisball am heranfahrenden Schläger.',
        zh: '相对行星，探测器以 5 + 10 = 15 km/s 飞来，并以 15 km/s 飞走，现在沿 +x 方向。相对太阳：10 + 15 = 25 km/s。就像网球被迎面而来的球拍击回一样。',
        en: 'Relative to the planet the probe arrives at 5 + 10 = 15 km/s and leaves at 15 km/s, now in the +x direction. Relative to the Sun: 10 + 15 = 25 km/s. Just like a tennis ball hit back by an oncoming racket.'
      }
    },
    {
      q: {
        de: 'Eine Sonde kommt senkrecht zur Bewegung eines Planeten an und fliegt hinter ihm vorbei. Im Bezugssystem des Planeten ist ihre Geschwindigkeit vorher und nachher gleich groß. Bei welcher Ablenkung im Bezugssystem des Planeten ist die Geschwindigkeit nachher relativ zur Sonne am größten?',
        zh: '探测器垂直于行星的运动方向飞来，并从行星后方经过。在行星参考系中，它前后的速度大小相同。在行星参考系中偏转多大时，之后相对太阳的速度最大？',
        en: 'A probe arrives perpendicular to a planet’s motion and passes behind it. In the planet’s frame of reference its speed is the same before and after. At which deflection in the planet’s frame is the speed afterwards, relative to the Sun, greatest?'
      },
      options: [
        { de: '90°', zh: '90°', en: '90°' },
        { de: '0° (keine Ablenkung)', zh: '0°（无偏转）', en: '0° (no deflection)' },
        { de: '180° (Umkehr)', zh: '180°（折返）', en: '180° (U-turn)' },
        { de: '142°', zh: '142°', en: '142°' }
      ],
      answer: 0,
      explain: {
        de: 'Der Gewinn ist proportional zum Anteil von v_rel in Richtung von U, also zu sin δ, und der ist bei 90° am größten. Bei 0° und 180° ist dieser Anteil null, dann bleibt es bei 16,5 km/s (im Labor).',
        zh: '增益与 v_rel 沿 U 方向的分量成正比，即与 sin δ 成正比，δ = 90° 时最大。δ = 0° 和 180° 时这个分量为零，速度仍是 16.5 km/s（实验中）。',
        en: 'The gain is proportional to the part of v_rel along U, that is to sin δ, which is largest at 90°. At 0° and 180° this part is zero and the speed stays at 16.5 km/s (in the lab).'
      }
    },
    {
      q: {
        de: 'Im Labor passiert die Sonde Jupiter hinter dem Planeten in sehr großem Abstand, sodass sie kaum abgelenkt wird. Wie schnell ist sie danach relativ zur Sonne, wenn sie vorher 16,5 km/s hatte?',
        zh: '在实验中，探测器从木星后方以非常大的距离经过，几乎没有被偏转。如果之前是 16.5 km/s，之后相对太阳的速度是多少？',
        en: 'In the lab the probe passes Jupiter behind the planet at a very large distance, so that it is hardly deflected at all. How fast is it afterwards relative to the Sun, if it had 16.5 km/s before?'
      },
      options: [
        { de: 'etwa 16,5 km/s', zh: '约 16.5 km/s', en: 'about 16.5 km/s' },
        { de: '23,0 km/s', zh: '23.0 km/s', en: '23.0 km/s' },
        { de: '10,0 km/s', zh: '10.0 km/s', en: '10.0 km/s' },
        { de: '4,0 km/s', zh: '4.0 km/s', en: '4.0 km/s' }
      ],
      answer: 0,
      explain: {
        de: 'Ohne Ablenkung bleibt v_rel unverändert, also auch v = U + v_rel. Gewinn oder Verlust gibt es nur, wenn die Richtung von v_rel sich ändert.',
        zh: '没有偏转，v_rel 就不变，v = U + v_rel 也不变。只有 v_rel 的方向改变，才会有增益或损失。',
        en: 'With no deflection v_rel stays unchanged, and so does v = U + v_rel. There is a gain or a loss only if the direction of v_rel changes.'
      }
    }
  ],
  ledger: [
    { v: 102, calc: () => swg('behind', 5).d, approx: true, note: 'deflection at rp = 5 in degrees' },
    { v: 16.5, calc: () => Math.hypot(UJ, VI), note: 'Sun-frame speed before' },
    { v: 9.8, calc: () => swg('behind', 5).vx, note: 'v_rel,x afterwards at rp = 5' },
    { v: 2.2, calc: () => -swg('behind', 5).vy, note: '|v_rel,y| afterwards at rp = 5' },
    { v: 22.9, calc: () => UJ + swg('behind', 5).vx, note: 'v_x in Sun frame, behind' },
    { v: 23.0, calc: () => swg('behind', 5).so, note: 'speed after behind, rp = 5' },
    { v: 3.3, calc: () => UJ + swg('front', 5).vx, note: 'v_x in Sun frame, in front' },
    { v: 4.0, calc: () => swg('front', 5).so, note: 'speed after in front, rp = 5' },
    { v: 142, calc: () => swg('behind', 1).d, approx: true, note: 'deflection at rp = 1' },
    { v: 20.8, calc: () => swg('behind', 1).so, note: 'speed after at rp = 1' },
    { v: 23.1, calc: () => swg('behind', 7).so, note: 'speed after at rp = 7' },
    { v: 91.6, calc: () => swg('behind', 7).d, note: 'deflection at rp = 7' },
    { v: 1.28, calc: () => swg('behind', 5).e, approx: true, note: 'eccentricity at rp = 5' },
    { v: 7.3, calc: () => (Math.SQRT2 - 1) * MU / (VI * VI), approx: true, note: 'rp for 90° deflection' },
    { v: 257, calc: () => 2 * 13.1 * 9.8, approx: true, note: '2·U·v_x in (km/s)²' },
    { v: 272, calc: () => 16.5 * 16.5, approx: true, note: 'v_before² in (km/s)²' },
    { v: 25, calc: () => 10 + (5 + 10), note: 'quiz 1' },
    { v: 15, calc: () => 5 + 10, note: 'quiz 1: relative speed' },
    { v: 26.2, calc: () => 2 * UJ, note: 'max gain 2·U' },
    { v: 500, calc: () => 5 * 100, note: 'numerator 5·100 in e' }
  ]
});
