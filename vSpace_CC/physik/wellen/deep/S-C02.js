/* S-C02 · Wissen: Das Fadenpendel / 单摆 / The pendulum */
/* helper for the ledger: same RK4 integration and light-gate timing as sims/swing.js; returns 10 T in s (2 decimals) */
const run10 = (l, ampDeg) => {
  const g = 9.81, h = 1e-3;
  let p = -ampDeg * Math.PI / 180, o = 0, t = 0, n = 0, t0 = null;
  const d = (p, o) => [o, -(g / l) * Math.sin(p)];
  for (;;) {
    const k1 = d(p, o), k2 = d(p + h / 2 * k1[0], o + h / 2 * k1[1]), k3 = d(p + h / 2 * k2[0], o + h / 2 * k2[1]), k4 = d(p + h * k3[0], o + h * k3[1]);
    const np = p + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), no = o + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    if (p !== 0 && Math.sign(np) !== Math.sign(p)) {
      const tp = t + h * (p / (p - np));
      if (t0 == null) t0 = tp; else { n++; if (n >= 20) return Math.round((tp - t0) * 100) / 100; }
    }
    p = np; o = no; t += h;
  }
};
Lab.deep({
  id: 'S-C02',
  lead: {
    de: 'Beim [[fadenpendel]] hängt die [[periodendauer]] T nur von der Fadenlänge l und der [[fallbeschleunigung]] g ab: **T = 2π · √(l / g)**. Die Masse des Pendelkörpers spielt keine Rolle, und bei kleinen Auslenkwinkeln auch der Winkel kaum. Das gilt für ein ideales Pendel: Punktmasse an einem masselosen Faden, ohne Luftwiderstand.',
    zh: '对于[[fadenpendel]]，[[periodendauer]] T 只取决于摆长 l 和[[fallbeschleunigung]] g：**T = 2π · √(l / g)**。摆球的质量没有影响，摆角较小时摆角也几乎没有影响。这适用于理想单摆：质点挂在无质量的线上，不计空气阻力。',
    en: 'For a [[fadenpendel]] the [[periodendauer]] T depends only on the length l and the [[fallbeschleunigung]] g: **T = 2π · √(l / g)**. The mass of the bob does not matter, and for small release angles the angle hardly matters either. This holds for an ideal pendulum: a point mass on a massless thread, without air resistance.'
  },
  seen: {
    de: `Gemessen hast du mit einer [[lichtschranke]] am tiefsten Punkt: Sie startet die Stoppuhr beim ersten Durchgang und stoppt sie nach 10 vollen Schwingungen. Die Stoppuhr zeigt also 10 T, und T ist dieser Wert geteilt durch 10. Die Fadenlänge l reicht vom Aufhängepunkt bis zur Mitte des Pendelkörpers.

Das waren deine Messungen (jeweils mit dem Zeitraffer ×4 oder ×1, das Ergebnis ist dasselbe):

<table><tr><th>Versuch</th><th>10 T</th><th>T</th></tr><tr><td>1 m, 10°, 50 g / 100 g / 200 g</td><td>20,10 s</td><td>2,010 s</td></tr><tr><td>1 m, 100 g, 5°</td><td>20,07 s</td><td>2,007 s</td></tr><tr><td>1 m, 100 g, 20°</td><td>20,21 s</td><td>2,021 s</td></tr><tr><td>50 cm, 100 g, 10°</td><td>14,21 s</td><td>1,421 s</td></tr><tr><td>25 cm, 100 g, 10°</td><td>10,05 s</td><td>1,005 s</td></tr></table>

**Masse:** Mit 50 g, 100 g und 200 g kam jedes Mal 20,10 s heraus – kein Unterschied.

**Auslenkwinkel:** Bei 20° ist der Weg etwa viermal so lang wie bei 5°, trotzdem dauern 10 Schwingungen nur 20,21 s statt 20,07 s. Das Pendel ist nur um 0,7 % langsamer.

**Fadenlänge:** Wird der Faden auf ein Viertel gekürzt (1 m auf 25 cm), halbiert sich T (2,010 s auf 1,005 s). Die Spalte T² liefert 4,04 s², 2,02 s² und 1,01 s² für 1 m, 50 cm und 25 cm: Halbe Länge, halbes T² – also ist T² proportional zu l.`,
    zh: `你是用位于最低点的[[lichtschranke]]来测量的：摆球第一次经过时秒表开始计时，满 10 次全振动后停止。所以秒表显示的是 10 T，T 就是这个值除以 10。摆长 l 从悬点量到摆球的中心。

这是你的测量结果（用 ×4 快进还是 ×1，结果都一样）：

<table><tr><th>实验</th><th>10 T</th><th>T</th></tr><tr><td>1 m，10°，50 g / 100 g / 200 g</td><td>20.10 s</td><td>2.010 s</td></tr><tr><td>1 m，100 g，5°</td><td>20.07 s</td><td>2.007 s</td></tr><tr><td>1 m，100 g，20°</td><td>20.21 s</td><td>2.021 s</td></tr><tr><td>50 cm，100 g，10°</td><td>14.21 s</td><td>1.421 s</td></tr><tr><td>25 cm，100 g，10°</td><td>10.05 s</td><td>1.005 s</td></tr></table>

**质量：** 用 50 g、100 g 和 200 g，每次都是 20.10 s——没有差别。

**摆角：** 20° 时走的路程大约是 5° 时的四倍，但 10 次全振动只用了 20.21 s，而不是 20.07 s。单摆只慢了 0.7 %。

**摆长：** 把线缩短到四分之一（从 1 m 到 25 cm），T 减半（从 2.010 s 到 1.005 s）。T² 这一行，对 1 m、50 cm 和 25 cm 分别是 4.04 s²、2.02 s² 和 1.01 s²：摆长减半，T² 也减半——所以 T² 与 l 成正比。`,
    en: `You measured with a [[lichtschranke]] at the lowest point: it starts the stopwatch at the first passage and stops it after 10 full oscillations. So the stopwatch shows 10 T, and T is that value divided by 10. The length l runs from the pivot to the centre of the bob.

These were your measurements (with time-lapse ×4 or ×1, the result is the same):

<table><tr><th>Trial</th><th>10 T</th><th>T</th></tr><tr><td>1 m, 10°, 50 g / 100 g / 200 g</td><td>20.10 s</td><td>2.010 s</td></tr><tr><td>1 m, 100 g, 5°</td><td>20.07 s</td><td>2.007 s</td></tr><tr><td>1 m, 100 g, 20°</td><td>20.21 s</td><td>2.021 s</td></tr><tr><td>50 cm, 100 g, 10°</td><td>14.21 s</td><td>1.421 s</td></tr><tr><td>25 cm, 100 g, 10°</td><td>10.05 s</td><td>1.005 s</td></tr></table>

**Mass:** with 50 g, 100 g and 200 g the result was 20.10 s every time – no difference.

**Release angle:** at 20° the path is about four times as long as at 5°, yet 10 oscillations take only 20.21 s instead of 20.07 s. The pendulum is only 0.7 % slower.

**Length:** if the thread is shortened to a quarter (1 m to 25 cm), T is halved (2.010 s to 1.005 s). The T² row gives 4.04 s², 2.02 s² and 1.01 s² for 1 m, 50 cm and 25 cm: half the length, half the T² – so T² is proportional to l.`
  },
  why: {
    de: `Am tiefsten Punkt, der [[ruhelage]], hängt das Pendel still. Lenkst du es aus, zieht die Schwerkraft es zurück – genauer: ein Teil der Gewichtskraft zeigt entlang der Kreisbahn zur Ruhelage hin. Das ist die [[rueckstellkraft]]. Das Pendel schießt über die Ruhelage hinaus, wird dort wieder zurückgezogen, und so entsteht die Schwingung.

**Warum nicht die Masse?** Ein doppelt so schwerer Körper wird doppelt so stark zurückgezogen, ist aber auch doppelt so träg ([[traegheit]]). Beides gleicht sich genau aus, die Beschleunigung bleibt gleich. Es ist derselbe Grund, warum im Vakuum eine Feder und eine Bleikugel gleich schnell fallen.

**Warum kaum der Winkel?** Bei kleinen Winkeln wächst die Rückstellkraft fast im selben Verhältnis wie der Weg. Wer weiter ausgelenkt wird, hat zwar einen längeren Weg, wird aber auch stärker zurückgezogen und wird schneller. Beides hebt sich fast auf. Erst bei größeren Winkeln wächst die Rückstellkraft etwas langsamer als der Weg – darum dauert es bei 20° ein wenig länger als bei 5°.

**Warum die Länge?** Ein langes Pendel hat bei gleichem Winkel einen längeren Weg, die Rückstellkraft ist aber nicht größer. Es braucht also länger. Wie viel länger, sagt die Wurzel: Vierfache Länge ergibt nur doppeltes T.

**Warum g?** Die Rückstellkraft kommt von der Schwerkraft. Wäre g kleiner, wäre die Rückstellkraft kleiner und das Pendel müsste länger für jede Schwingung brauchen. Das Verhältnis l / g steckt deshalb unter der Wurzel.`,
    zh: `最低点就是[[ruhelage]]，单摆在那里静止不动。把它拉开，重力就会把它拉回来——更准确地说：重力的一个分力沿着圆弧指向平衡位置，这就是[[rueckstellkraft]]。单摆冲过平衡位置，又被拉回来，于是形成了振动。

**为什么与质量无关？** 质量大一倍的物体受到的回复力大一倍，但它的惯性（[[traegheit]]）也大一倍。两者正好抵消，加速度不变。这和真空中羽毛与铅球下落一样快，是同一个道理。

**为什么几乎与摆角无关？** 摆角小时，回复力几乎与路程成正比地增大。拉得更远的摆球虽然要走更长的路，但受到的回复力也更大，所以速度更快，两者几乎抵消。只有摆角较大时，回复力增大得比路程慢一点——所以 20° 时比 5° 时稍慢一些。

**为什么与摆长有关？** 摆角相同时，长摆要走的路程更长，但回复力并不更大，所以需要更多的时间。多多少，由平方根决定：摆长变为四倍，T 只变为两倍。

**为什么有 g？** 回复力来自重力。如果 g 更小，回复力就更小，每次振动需要的时间就更长。所以 l / g 出现在根号下面。`,
    en: `At the lowest point, the [[ruhelage]], the pendulum hangs still. If you pull it aside, gravity pulls it back – more exactly, one part of the weight points along the circular path towards the rest position. That is the [[rueckstellkraft]]. The pendulum shoots past the rest position, is pulled back again, and so the oscillation arises.

**Why not the mass?** A body twice as heavy is pulled back twice as strongly, but it is also twice as sluggish ([[traegheit]]). The two cancel exactly, the acceleration stays the same. It is the same reason why a feather and a lead ball fall equally fast in a vacuum.

**Why hardly the angle?** For small angles the restoring force grows almost in the same ratio as the distance. Whoever is pulled out further has a longer path but is also pulled back more strongly and becomes faster. The two almost cancel. Only at larger angles the restoring force grows a little more slowly than the distance – that is why 20° takes slightly longer than 5°.

**Why the length?** At the same angle a long pendulum has a longer path, but the restoring force is not larger. So it needs more time. How much more is given by the square root: four times the length gives only twice the T.

**Why g?** The restoring force comes from gravity. If g were smaller, the restoring force would be smaller, and each oscillation would take longer. That is why the ratio l / g is under the root.`
  },
  formula: {
    intro: {
      de: 'Die Pendelformel gilt nur unter drei Bedingungen: kleine Auslenkwinkel (bis etwa 10°), Punktmasse und masseloser Faden. Sie sagt, wie T von der Länge und von g abhängt. Umgestellt nach g: T² = 4π² · l / g, also g = 4π² · l / T². Damit kann man mit einem Pendel die Fallbeschleunigung messen.',
      zh: '单摆公式只在三个条件下成立：摆角较小（约 10° 以内）、摆球可视为质点、线的质量可忽略。它说明 T 如何取决于摆长和 g。变形后：T² = 4π² · l / g，即 g = 4π² · l / T²。这样就可以用单摆来测量重力加速度。',
      en: 'The pendulum formula holds only under three conditions: small release angles (up to about 10°), a point mass and a massless thread. It says how T depends on the length and on g. Rearranged: T² = 4π² · l / g, so g = 4π² · l / T². This lets you measure the gravitational acceleration with a pendulum.'
    },
    eq: 'T = 2π · √(l / g)',
    read: {
      de: 'T gleich 2 Pi mal Wurzel aus l durch g.',
      zh: 'T 等于 2π 乘以 l 除以 g 的平方根。',
      en: 'T equals 2 pi times the square root of l over g.'
    },
    symbols: [
      ['T', { de: 'Periodendauer in Sekunden (s): Dauer einer ganzen Schwingung (hin und zurück)', zh: '周期，单位秒（s）：一次全振动（来回一次）所用的时间', en: 'period in seconds (s): time of one full oscillation (there and back)' }],
      ['l', { de: 'Fadenlänge in Metern (m): vom Aufhängepunkt bis zur Mitte des Pendelkörpers', zh: '摆长，单位米（m）：从悬点到摆球中心', en: 'length in metres (m): from the pivot to the centre of the bob' }],
      ['g', { de: 'Fallbeschleunigung in m/s²: 9,81 m/s²', zh: '重力加速度，单位 m/s²：9.81 m/s²', en: 'gravitational acceleration in m/s²: 9.81 m/s²' }]
    ],
    example: {
      de: `**T berechnen** für l = 50 cm = 0,50 m: l / g = 0,50 m / 9,81 m/s² = 0,0510 s². Die Wurzel daraus ist 0,2258 s, mal 2π ergibt **T = 1,419 s**. Das Pendel im Experiment zeigte bei 10° 1,421 s – etwas mehr, weil 10° nicht ganz „klein“ ist (Unterschied: 0,2 %).

**g berechnen** aus der Messung bei 5° (l = 1 m, 10 T = 20,07 s): T = 2,007 s, T² ≈ 4,03 s². Dann ist g = 4π² · 1 m / 4,03 s² = 39,48 m / 4,03 s² ≈ **9,80 m/s²**. Bei 10° würde man 9,77 m/s² erhalten, bei 20° nur 9,67 m/s², denn der Winkel wirkt sich auf T aus und die Formel gilt nur für kleine Winkel.`,
      zh: `**计算 T**，l = 50 cm = 0.50 m：l / g = 0.50 m / 9.81 m/s² = 0.0510 s²。开平方得 0.2258 s，乘以 2π 得 **T = 1.419 s**。实验中的单摆在 10° 时显示 1.421 s——稍大一点，因为 10° 还不算完全“小”（相差 0.2 %）。

**计算 g**，用 5° 时的测量（l = 1 m，10 T = 20.07 s）：T = 2.007 s，T² ≈ 4.03 s²。于是 g = 4π² · 1 m / 4.03 s² = 39.48 m / 4.03 s² ≈ **9.80 m/s²**。10° 时会得到 9.77 m/s²，20° 时只有 9.67 m/s²，因为摆角会影响 T，而公式只对小摆角成立。`,
      en: `**Calculating T** for l = 50 cm = 0.50 m: l / g = 0.50 m / 9.81 m/s² = 0.0510 s². The root of that is 0.2258 s, times 2π gives **T = 1.419 s**. The pendulum in the experiment showed 1.421 s at 10° – a little more, because 10° is not quite "small" (difference: 0.2 %).

**Calculating g** from the measurement at 5° (l = 1 m, 10 T = 20.07 s): T = 2.007 s, T² ≈ 4.03 s². Then g = 4π² · 1 m / 4.03 s² = 39.48 m / 4.03 s² ≈ **9.80 m/s²**. At 10° you would get 9.77 m/s², at 20° only 9.67 m/s², because the angle affects T and the formula holds only for small angles.`
    },
    deeper: {
      de: 'Woher kommt „klein“? Die Rückstellkraft ist proportional zu sin φ, nicht zu φ. Nur für kleine Winkel (im Bogenmaß) gilt sin φ ≈ φ. Bei 10° ist φ = 0,1745, sin φ = 0,1736 – ein Unterschied von 0,5 %. Genau dieser kleine Unterschied macht das Pendel bei größeren Winkeln etwas langsamer.',
      zh: '“小”从何而来？回复力与 sin φ 成正比，而不是与 φ 成正比。只有摆角很小时（以弧度计），才有 sin φ ≈ φ。10° 时 φ = 0.1745，sin φ = 0.1736——相差 0.5 %。正是这个小差别使摆角较大时单摆稍慢一些。',
      en: 'Where does "small" come from? The restoring force is proportional to sin φ, not to φ. Only for small angles (in radians) sin φ ≈ φ. At 10° φ = 0.1745 and sin φ = 0.1736 – a difference of 0.5 %. This small difference is what makes the pendulum a little slower at larger angles.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein schwereres Pendel schwingt schneller, weil es stärker nach unten gezogen wird.“', zh: '“更重的单摆摆得更快，因为它被拉得更用力。”', en: '"A heavier pendulum swings faster because it is pulled down harder."' },
      fix: {
        de: 'Es wird stärker zurückgezogen, ist aber auch träger. Beides wächst im gleichen Verhältnis, deshalb waren es mit 50 g, 100 g und 200 g jedes Mal 20,10 s.',
        zh: '它受到的回复力更大，但惯性也更大。两者按同样的比例增大，所以 50 g、100 g、200 g 时每次都是 20.10 s。',
        en: 'It is pulled back more strongly, but it is also more sluggish. Both grow in the same ratio, which is why 50 g, 100 g and 200 g gave 20.10 s every time.'
      }
    },
    {
      claim: { de: '„Halbe Fadenlänge heißt halbe Periodendauer.“', zh: '“摆长减半，周期也减半。”', en: '"Half the length means half the period."' },
      fix: {
        de: 'T ist nicht proportional zu l, sondern zu √l. Halbe Länge gibt T / √2 ≈ 0,707 · T: Aus 2,010 s bei 1 m wurden 1,421 s bei 50 cm. Erst bei einem Viertel der Länge halbiert sich T.',
        zh: 'T 不与 l 成正比，而是与 √l 成正比。摆长减半时 T 变为 T / √2 ≈ 0.707 · T：1 m 时的 2.010 s 在 50 cm 时变成 1.421 s。只有摆长变为四分之一，T 才减半。',
        en: 'T is not proportional to l but to √l. Half the length gives T / √2 ≈ 0.707 · T: 2.010 s at 1 m became 1.421 s at 50 cm. Only a quarter of the length halves T.'
      }
    },
    {
      claim: { de: '„Wer weiter ausschlägt, hat einen längeren Weg und braucht deshalb länger.“', zh: '“摆得更远，路程更长，所以需要更多时间。”', en: '"The further it swings, the longer its path, so it takes longer."' },
      fix: {
        de: 'Ein weiter ausgelenktes Pendel wird auch stärker zurückgezogen und wird schneller. Bei 5° und 20° (vierfacher Weg) unterscheidet sich 10 T nur um 0,14 s, also 0,7 %.',
        zh: '拉得更远的单摆受到的回复力也更大，速度更快。5° 和 20° 时（路程是四倍），10 T 只相差 0.14 s，即 0.7 %。',
        en: 'A pendulum pulled out further is also pulled back more strongly and becomes faster. At 5° and 20° (four times the path) 10 T differs by only 0.14 s, i.e. 0.7 %.'
      }
    },
    {
      claim: { de: '„Die Pendelformel gilt für jeden Winkel.“', zh: '“单摆公式对任何摆角都成立。”', en: '"The pendulum formula holds for every angle."' },
      fix: {
        de: 'Nur für kleine Winkel. Stellst du im Labor 30° ein, zeigt es 20,41 s für 10 T; die Formel liefert 20,06 s. Der Fehler beträgt 1,7 %, bei 5° ist er viel kleiner.',
        zh: '只对小摆角成立。在实验中把摆角设为 30°，10 T 显示为 20.41 s，而公式给出 20.06 s，误差为 1.7 %；5° 时误差要小得多。',
        en: 'Only for small angles. If you set 30° in the lab, it shows 20.41 s for 10 T; the formula gives 20.06 s. The error is 1.7 %; at 5° it is much smaller.'
      }
    }
  ],
  life: {
    de: `**Pendeluhr:** Ein Pendel mit T = 2 s heißt Sekundenpendel: Es braucht eine Sekunde von links nach rechts. Die Formel liefert dafür l = g · T² / 4π² = 0,994 m, also fast genau 1 m. Weil T nicht von der Masse und bei kleinen Winkeln kaum von der Auslenkung abhängt, geht eine Pendeluhr gleichmäßig – auch wenn das Uhrwerk das Pendel nur stößt und die Schwingung langsam schwächer wird. Dehnt sich die Pendelstange in der Wärme aus, wird l größer und die Uhr geht nach.

**Schaukel:** Je länger die Ketten, desto langsamer der Takt. Das Kind muss nur im richtigen Takt anschieben, nicht im schnellsten.

**g messen:** Mit l und T bekommst du g, ohne etwas fallen zu lassen. Das hast du in der letzten Zeile der Tabelle gesehen.

Im nächsten Thema, **Lärm und Lärmschutz**, geht es wieder um Schall: darum, wie laut zu laut ist und wie man sich schützt.`,
    zh: `**摆钟：** T = 2 s 的单摆叫秒摆：从左到右需要一秒。由公式得 l = g · T² / 4π² = 0.994 m，几乎正好是 1 m。因为 T 与质量无关，摆角小时又几乎与摆幅无关，所以摆钟走得均匀——即使机芯只是推一下摆，摆幅慢慢变小。摆杆受热伸长时，l 变大，钟就走慢了。

**秋千：** 链子越长，节奏越慢。孩子只需要按合适的节拍推，不需要推得最快。

**测量 g：** 有了 l 和 T 就能得到 g，不用让任何东西下落。你在表格的最后一行已经看到了。

下一个主题是**噪声与防护**，又回到声音：多响算太响，以及怎样保护自己。`,
    en: `**Pendulum clock:** a pendulum with T = 2 s is called a seconds pendulum: it takes one second from left to right. The formula gives l = g · T² / 4π² = 0.994 m for it, almost exactly 1 m. Because T does not depend on the mass and hardly on the amplitude for small angles, a pendulum clock runs evenly – even though the clockwork only gives the pendulum a push and the swing slowly gets weaker. If the pendulum rod expands in the heat, l gets bigger and the clock runs slow.

**Swing:** the longer the chains, the slower the rhythm. The child only has to push at the right rhythm, not at the fastest.

**Measuring g:** with l and T you get g without dropping anything. You saw this in the last row of the table.

The next topic, **Noise and noise protection**, is about sound again: how loud is too loud and how to protect yourself.`
  },
  quiz: [
    {
      q: { de: 'Pendel A ist 1 m lang, Pendel B 4 m. Beide schwingen am selben Ort mit kleinem Winkel; für A gilt T = 2,0 s. Wie groß ist T von B?', zh: '单摆 A 长 1 m，单摆 B 长 4 m。两者在同一地点以小摆角摆动；A 的 T = 2.0 s。B 的 T 是多少？', en: 'Pendulum A is 1 m long, pendulum B 4 m. Both swing at the same place with a small angle; for A, T = 2.0 s. What is T of B?' },
      options: [
        { de: '4,0 s', zh: '4.0 s', en: '4.0 s' },
        { de: '8,0 s', zh: '8.0 s', en: '8.0 s' },
        { de: '1,0 s', zh: '1.0 s', en: '1.0 s' },
        { de: '2,0 s', zh: '2.0 s', en: '2.0 s' }
      ],
      answer: 0,
      explain: { de: 'T ist proportional zu √l. Vierfache Länge: √4 = 2, also doppeltes T: 2 · 2,0 s = 4,0 s. 8,0 s wäre der Fall bei T proportional zu l.', zh: 'T 与 √l 成正比。摆长变为四倍：√4 = 2，所以 T 变为两倍：2 · 2.0 s = 4.0 s。如果 T 与 l 成正比，才会得到 8.0 s。', en: 'T is proportional to √l. Four times the length: √4 = 2, so T doubles: 2 · 2.0 s = 4.0 s. 8.0 s would be the result if T were proportional to l.' }
    },
    {
      q: { de: 'Ein Pendel (100 g, 1 m, 10°) hat T = 2,0 s. Du hängst an denselben Faden einen 300 g schweren Körper; Fadenlänge bis zur Mitte des Körpers, Winkel und Ort bleiben gleich. Wie groß ist T jetzt?', zh: '一个单摆（100 g，1 m，10°）的 T = 2.0 s。你在同一根线上换成 300 g 的摆球；线长（到摆球中心）、摆角和地点不变。现在的 T 是多少？', en: 'A pendulum (100 g, 1 m, 10°) has T = 2.0 s. You hang a 300 g body on the same thread; the length to the centre of the body, the angle and the place stay the same. What is T now?' },
      options: [
        { de: '2,0 s', zh: '2.0 s', en: '2.0 s' },
        { de: '6,0 s', zh: '6.0 s', en: '6.0 s' },
        { de: '0,67 s', zh: '0.67 s', en: '0.67 s' },
        { de: '1,2 s', zh: '1.2 s', en: '1.2 s' }
      ],
      answer: 0,
      explain: { de: 'T hängt nur von l und g ab, nicht von der Masse. Dreifache Masse wird dreifach zurückgezogen, ist aber auch dreifach träger – T bleibt 2,0 s.', zh: 'T 只取决于 l 和 g，与质量无关。质量变为三倍，回复力也变为三倍，但惯性也变为三倍——T 仍是 2.0 s。', en: 'T depends only on l and g, not on the mass. Three times the mass is pulled back three times as strongly but is also three times as sluggish – T stays 2.0 s.' }
    },
    {
      q: { de: 'Wie lang muss ein Pendel mit kleinem Winkel auf der Erde (g = 9,81 m/s²) ungefähr sein, damit T = 1 s ist?', zh: '在地球上（g = 9.81 m/s²），小摆角的单摆大约要多长，T 才等于 1 s？', en: 'About how long must a small-angle pendulum on Earth (g = 9.81 m/s²) be so that T = 1 s?' },
      options: [
        { de: '25 cm', zh: '25 cm', en: '25 cm' },
        { de: '50 cm', zh: '50 cm', en: '50 cm' },
        { de: '1 m', zh: '1 m', en: '1 m' },
        { de: '12 cm', zh: '12 cm', en: '12 cm' }
      ],
      answer: 0,
      explain: { de: 'Aus T = 2π · √(l / g) folgt l = g · T² / 4π² = 9,81 m/s² · 1 s² / 39,48 ≈ 0,25 m. Das passt zum Experiment: 25 cm gab T = 1,005 s.', zh: '由 T = 2π · √(l / g) 得 l = g · T² / 4π² = 9.81 m/s² · 1 s² / 39.48 ≈ 0.25 m。这与实验吻合：25 cm 时 T = 1.005 s。', en: 'From T = 2π · √(l / g) follows l = g · T² / 4π² = 9.81 m/s² · 1 s² / 39.48 ≈ 0.25 m. This fits the experiment: 25 cm gave T = 1.005 s.' }
    }
  ],
  ledger: [
    { v: 20.10, calc: () => run10(1, 10), note: '10 T at 1 m, 10° (all masses)' },
    { v: 2.010, calc: () => run10(1, 10) / 10, note: 'T at 1 m, 10°' },
    { v: 20.07, calc: () => run10(1, 5), note: '10 T at 1 m, 5°' },
    { v: 2.007, calc: () => run10(1, 5) / 10, note: 'T at 1 m, 5°' },
    { v: 20.21, calc: () => run10(1, 20), note: '10 T at 1 m, 20°' },
    { v: 2.021, calc: () => run10(1, 20) / 10, note: 'T at 1 m, 20°' },
    { v: 14.21, calc: () => run10(0.5, 10), note: '10 T at 50 cm, 10°' },
    { v: 1.421, calc: () => run10(0.5, 10) / 10, note: 'T at 50 cm, 10°' },
    { v: 10.05, calc: () => run10(0.25, 10), note: '10 T at 25 cm, 10°' },
    { v: 1.005, calc: () => run10(0.25, 10) / 10, note: 'T at 25 cm, 10°' },
    { v: 0.7, calc: () => (run10(1, 20) / run10(1, 5) - 1) * 100, note: '% slower, 20° vs 5° (≈)', approx: true },
    { v: 0.14, calc: () => run10(1, 20) - run10(1, 5), note: 'difference of 10 T, 20° vs 5°' },
    { v: 4.04, calc: () => (run10(1, 10) / 10) ** 2, note: 'T² at 1 m' },
    { v: 2.02, calc: () => (run10(0.5, 10) / 10) ** 2, note: 'T² at 50 cm' },
    { v: 1.01, calc: () => (run10(0.25, 10) / 10) ** 2, note: 'T² at 25 cm' },
    { v: 0.0510, calc: () => 0.5 / 9.81, note: 'l / g at 50 cm (s²)' },
    { v: 0.2258, calc: () => Math.sqrt(0.5 / 9.81), note: 'root of l / g (s)' },
    { v: 1.419, calc: () => 2 * Math.PI * Math.sqrt(0.5 / 9.81), note: 'T by formula, 50 cm' },
    { v: 0.2, calc: () => (1.421 / 1.4186 - 1) * 100, approx: true, note: '% difference sim vs formula at 50 cm, 10°' },
    { v: 4.03, calc: () => 2.007 ** 2, note: 'T² from 2.007 s' },
    { v: 39.48, calc: () => 4 * Math.PI ** 2, note: '4π²' },
    { v: 9.80, calc: () => 4 * Math.PI ** 2 / 2.007 ** 2, note: 'g from 5° measurement' },
    { v: 9.77, calc: () => 4 * Math.PI ** 2 / 2.010 ** 2, note: 'g from 10° measurement' },
    { v: 9.67, calc: () => 4 * Math.PI ** 2 / 2.021 ** 2, note: 'g from 20° measurement' },
    { v: 0.1745, calc: () => 10 * Math.PI / 180, note: '10° in rad' },
    { v: 0.1736, calc: () => Math.sin(10 * Math.PI / 180), note: 'sin 10°' },
    { v: 0.5, calc: () => (0.17453 / 0.17365 - 1) * 100, approx: true, note: '% difference φ vs sin φ at 10°' },
    { v: 0.707, calc: () => 1 / Math.SQRT2, note: '1 / √2' },
    { v: 20.41, calc: () => run10(1, 30), note: '10 T at 1 m, 30°' },
    { v: 20.06, calc: () => 10 * 2 * Math.PI * Math.sqrt(1 / 9.81), note: '10 T by formula, 1 m' },
    { v: 1.7, calc: () => (20.41 / 20.06 - 1) * 100, approx: true, note: '% error at 30°' },
    { v: 0.994, calc: () => 9.81 * 4 / (4 * Math.PI ** 2), note: 'seconds pendulum length (m)' },
    { v: 0.25, calc: () => 9.81 / (4 * Math.PI ** 2), approx: true, note: 'quiz 3: l for T = 1 s (m)' }
  ]
});
