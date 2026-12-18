/* S-C01 · Wissen: Schwingungen beschreiben / 描述振动 / Describing oscillations */
Lab.deep({
  id: 'S-C01',
  lead: {
    de: 'Eine [[schwingung]] ist eine Bewegung, die sich immer wieder gleich wiederholt. Drei Größen beschreiben sie vollständig: die [[amplitude]] ŝ (wie weit), die [[periodendauer]] T (wie lange eine Schwingung dauert) und die [[frequenz]] f (wie viele Schwingungen pro Sekunde) – mit **f = 1 / T**.',
    zh: '[[schwingung]]是一种不断重复的运动。三个物理量就能完整地描述它：[[amplitude]] ŝ（摆得多远）、[[periodendauer]] T（一次振动多久）和[[frequenz]] f（每秒振动几次），它们满足 **f = 1 / T**。',
    en: 'An [[schwingung]] is a motion that repeats itself again and again. Three quantities describe it completely: the [[amplitude]] ŝ (how far), the [[periodendauer]] T (how long one oscillation lasts) and the [[frequenz]] f (how many oscillations per second) – with **f = 1 / T**.'
  },
  seen: {
    de: `Du hast ein Fadenpendel von 1 m Länge um 10° ausgelenkt und losgelassen. Das Diagramm trägt die waagerechte [[auslenkung]] s des Pendelkörpers über der Zeit t auf. Es entsteht eine Wellenlinie, die (nahezu) eine **Sinuskurve** ist: Sie schwankt zwischen +17,4 cm und −17,4 cm und beginnt nach jeweils 2 Sekunden von vorn. Eine Schwingung mit solch einem Diagramm heißt **harmonische Schwingung**.

Dann kamen die Messungen. Die Lichtschranke im tiefsten Punkt startet eine Stoppuhr; sie läuft über 10 Schwingungen, und das Labor teilt durch 10:

<table><tr><th>Länge l</th><th>Winkel</th><th>ŝ</th><th>T</th><th>f</th></tr><tr><td>1 m</td><td>10°</td><td>17,4 cm</td><td>2,010 s</td><td>0,498 Hz</td></tr><tr><td>1 m</td><td>20°</td><td>34,2 cm</td><td>2,021 s</td><td>0,495 Hz</td></tr><tr><td>25 cm</td><td>10°</td><td>4,3 cm</td><td>1,005 s</td><td>0,995 Hz</td></tr></table>

Zwei Dinge fallen auf. Erstens: Der doppelte Winkel (20° statt 10°) gibt fast die doppelte Amplitude, aber die Periodendauer wächst nur um 0,011 s. Zweitens: Der viermal kürzere Faden (25 cm statt 1 m) halbiert die Periodendauer, die Frequenz verdoppelt sich also auf fast genau 1 Hz. Im Diagramm liegen die Schwingungen dann doppelt so dicht.`,
    zh: `你把 1 m 长的单摆拉开 10° 后释放。图像记录的是摆球在水平方向上的[[auslenkung]] s 随时间 t 的变化。得到的是一条波浪线，它（近似）是一条**正弦曲线**：它在 +17.4 cm 和 −17.4 cm 之间变化，每隔 2 秒从头重复。图像是这种形状的振动叫做**简谐振动**。

然后是测量。最低点的光电门启动秒表；秒表测 10 次全振动，实验室再除以 10：

<table><tr><th>摆长 l</th><th>摆角</th><th>ŝ</th><th>T</th><th>f</th></tr><tr><td>1 m</td><td>10°</td><td>17.4 cm</td><td>2.010 s</td><td>0.498 Hz</td></tr><tr><td>1 m</td><td>20°</td><td>34.2 cm</td><td>2.021 s</td><td>0.495 Hz</td></tr><tr><td>25 cm</td><td>10°</td><td>4.3 cm</td><td>1.005 s</td><td>0.995 Hz</td></tr></table>

有两点很明显。第一：摆角加倍（20° 而不是 10°），振幅几乎加倍，但周期只增加了 0.011 s。第二：线缩短到四分之一（25 cm 而不是 1 m），周期减半，所以频率加倍，几乎正好是 1 Hz。图像上的振动也密了一倍。`,
    en: `You pulled a pendulum of length 1 m aside by 10° and let go. The graph plots the horizontal [[auslenkung]] s of the bob against the time t. The result is a wavy line, (nearly) a **sine curve**: it swings between +17.4 cm and −17.4 cm and starts again every 2 seconds. An oscillation with such a graph is called a **harmonic oscillation**.

Then came the measurements. The light gate at the lowest point starts a stopwatch; it runs over 10 oscillations, and the lab divides by 10:

<table><tr><th>Length l</th><th>Angle</th><th>ŝ</th><th>T</th><th>f</th></tr><tr><td>1 m</td><td>10°</td><td>17.4 cm</td><td>2.010 s</td><td>0.498 Hz</td></tr><tr><td>1 m</td><td>20°</td><td>34.2 cm</td><td>2.021 s</td><td>0.495 Hz</td></tr><tr><td>25 cm</td><td>10°</td><td>4.3 cm</td><td>1.005 s</td><td>0.995 Hz</td></tr></table>

Two things stand out. First: double the angle (20° instead of 10°) gives almost double the amplitude, but the period grows by only 0.011 s. Second: a thread four times shorter (25 cm instead of 1 m) halves the period, so the frequency doubles to almost exactly 1 Hz. In the graph the oscillations then lie twice as close together.`
  },
  why: {
    de: `Ein Pendel pendelt um seine [[ruhelage]], den tiefsten Punkt. Dort wirkt keine Kraft mehr zur Seite, und das Pendel hat auf dem Weg dorthin Tempo gewonnen: Es ist am schnellsten. An den **Umkehrpunkten** (s = ±ŝ) steht es für einen Augenblick still und kehrt um. Das Diagramm zeigt das: An den Gipfeln und Tälern der Kurve ist sie waagerecht (kurz keine Bewegung), durch die Nulllinie läuft sie am steilsten.

Warum bestimmen ŝ, T und f die Schwingung vollständig? Weil sich jede Schwingung immer gleich wiederholt. Es genügt, **eine** Schwingung zu kennen: wie weit sie ausschlägt (ŝ) und wie lange sie dauert (T). Den Rest kennt man dann für alle Zeiten. Die Frequenz ist nur die andere Seite von T: Dauert eine Schwingung 2 s, schafft das Pendel in einer Sekunde eine halbe.

Dass sich die Periodendauer bei größerer Amplitude kaum ändert, hat einen anschaulichen Grund: Wer weiter ausgelenkt wird, hat zwar einen weiteren Weg, wird aber auch stärker zurückgezogen und dadurch schneller. Beides gleicht sich beinahe aus. Ganz exakt stimmt das nur für sehr kleine Winkel – bei 20° zeigt das Labor schon 0,011 s mehr als bei 10°. Beim Fadenpendel kommt es dagegen auf die Länge an: Ein kürzeres Pendel hat einen kürzeren Weg und schwingt schneller.

Vergleich: Eine Schaukel braucht für „einmal hin und zurück“ immer etwa gleich lang, egal ob du kräftig oder nur leicht anschwingst. Nur wer die Ketten verkürzt, wird schneller.`,
    zh: `单摆围绕它的[[ruhelage]]（最低点）摆动。在那里不再有指向一侧的力，而摆球一路加速过来，所以速度最大。在**最大位移处**（s = ±ŝ）它瞬间静止并折返。图像也显示了这一点：曲线的峰和谷处是水平的（瞬间没有运动），经过零线时最陡。

为什么 ŝ、T、f 就能完整描述一个振动？因为振动总是同样地重复。只要知道**一次**振动就够了：它摆多远（ŝ），持续多久（T）。其余的任何时刻就都知道了。频率只是 T 的另一面：一次振动 2 s，单摆一秒钟就只完成半次。

振幅变大而周期几乎不变，有一个直观的原因：拉得更远，路程虽然更长，但回拉力也更大，摆球因此更快。两者几乎抵消。严格来说，这只对很小的角度成立——在 20° 时，实验室显示的周期已经比 10° 时多了 0.011 s。而对单摆来说，摆长才起作用：更短的单摆路程更短，摆得更快。

打个比方：秋千每“来回一次”所需的时间总是差不多，不管你荡得大还是小。只有把链子缩短，它才会变快。`,
    en: `A pendulum swings about its [[ruhelage]], the lowest point. There no force acts sideways any more, and the bob has gained speed on the way: it is fastest. At the **turning points** (s = ±ŝ) it stops for a moment and turns round. The graph shows this: at the peaks and troughs the curve is flat (briefly no motion), and it is steepest where it crosses the zero line.

Why do ŝ, T and f describe the oscillation completely? Because an oscillation always repeats in the same way. Knowing **one** oscillation is enough: how far it swings (ŝ) and how long it lasts (T). Then you know the rest for all times. The frequency is just the other side of T: if one oscillation takes 2 s, the pendulum completes half of one in a second.

That the period hardly changes with a bigger amplitude has a vivid reason: a bob pulled further out has a longer path, but it is also pulled back harder and so gets faster. The two almost cancel. Strictly this is exact only for very small angles – at 20° the lab already shows 0.011 s more than at 10°. For a pendulum it is the length that matters: a shorter pendulum has a shorter path and swings faster.

Comparison: a swing needs about the same time for "once there and back" whether you swing hard or only gently. Only shortening the chains makes it faster.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln brauchst du. Die erste verbindet Frequenz und Periodendauer, die zweite beschreibt die Auslenkung zu jedem Zeitpunkt t (für eine harmonische Schwingung, die zur Zeit t = 0 durch die Ruhelage läuft).',
      zh: '你需要两个公式。第一个把频率和周期联系起来；第二个描述任意时刻 t 的位移（针对在 t = 0 时经过平衡位置的简谐振动）。',
      en: 'You need two formulas. The first links frequency and period; the second describes the displacement at any time t (for a harmonic oscillation passing through the equilibrium position at t = 0).'
    },
    eq: 'f = 1 / T      s(t) = ŝ · sin(2π · f · t)',
    read: {
      de: 'Frequenz gleich eins durch Periodendauer. Auslenkung gleich Amplitude mal Sinus von 2π mal Frequenz mal Zeit.',
      zh: '频率等于周期的倒数。位移等于振幅乘以“2π 乘频率乘时间”的正弦。',
      en: 'Frequency equals one over the period. Displacement equals amplitude times the sine of 2π times frequency times time.'
    },
    symbols: [
      ['s', { de: 'Auslenkung in m oder cm: Abstand von der Ruhelage zur Zeit t', zh: '位移，单位 m 或 cm：时刻 t 到平衡位置的距离', en: 'displacement in m or cm: distance from the equilibrium position at time t' }],
      ['ŝ', { de: 'Amplitude in m oder cm: größte Auslenkung', zh: '振幅，单位 m 或 cm：最大位移', en: 'amplitude in m or cm: largest displacement' }],
      ['T', { de: 'Periodendauer in s: Dauer einer ganzen Schwingung (hin und zurück)', zh: '周期，单位 s：一次全振动（来回一次）的时间', en: 'period in s: time of one complete oscillation (there and back)' }],
      ['f', { de: 'Frequenz in Hz: Schwingungen pro Sekunde, 1 Hz = 1 / s', zh: '频率，单位 Hz：每秒振动次数，1 Hz = 1 / s', en: 'frequency in Hz: oscillations per second, 1 Hz = 1 / s' }]
    ],
    example: {
      de: `**Periodendauer aus Messung:** 10 Schwingungen dauern 20,10 s, also T = 20,10 s / 10 = 2,010 s. Dann ist f = 1 / 2,010 s = **0,498 Hz**. Genau das steht in der Tabelle.

**Auslenkung zu einer Zeit:** Wir denken uns ein 1-m-Pendel mit ŝ = 17,4 cm und, grob gerundet, f = 0,50 Hz, das zur Zeit t = 0 durch die Ruhelage läuft (im Labor startest du dagegen am Umkehrpunkt, siehe unten). Nach t = 0,25 s ist der Winkel im Sinus 360° · 0,50 · 0,25 = 45° (Taschenrechner auf „DEG“). Dann ist s = 17,4 cm · sin 45° = 17,4 cm · 0,707 ≈ **12,3 cm**. Nach t = 0,5 s ist der Winkel 90° und s = 17,4 cm: Dieses Pendel steht am Umkehrpunkt. Nach t = 1 s ist der Winkel 180° und s = 0: Es ist nach einer halben Schwingung wieder in der Ruhelage.

Bei **2π · f · t** ist 2π dasselbe wie 360°: Nach der Zeit T ist f · t = 1, das sind 360° – die Kurve beginnt von vorn.`,
      zh: `**由测量求周期：** 10 次全振动用时 20.10 s，所以 T = 20.10 s / 10 = 2.010 s。于是 f = 1 / 2.010 s = **0.498 Hz**。表格里正是这个数。

**某一时刻的位移：** 设想一个 1 m 的单摆，ŝ = 17.4 cm，f 粗略取 0.50 Hz，在 t = 0 时经过平衡位置（实验室里你是从最大位移处释放的，见下）。经过 t = 0.25 s，正弦里的角为 360° · 0.50 · 0.25 = 45°（计算器设为“DEG”）。于是 s = 17.4 cm · sin 45° = 17.4 cm · 0.707 ≈ **12.3 cm**。t = 0.5 s 时角为 90°，s = 17.4 cm：这个单摆在最大位移处。t = 1 s 时角为 180°，s = 0：振动半次后它又回到平衡位置。

在 **2π · f · t** 中，2π 就是 360°：经过时间 T 后 f · t = 1，即 360°——曲线从头开始。`,
      en: `**Period from a measurement:** 10 oscillations take 20.10 s, so T = 20.10 s / 10 = 2.010 s. Then f = 1 / 2.010 s = **0.498 Hz**. That is exactly what the table says.

**Displacement at a time:** imagine a 1 m pendulum with ŝ = 17.4 cm and, roughly rounded, f = 0.50 Hz that passes the equilibrium position at t = 0 (in the lab you release it at a turning point instead, see below). After t = 0.25 s the angle inside the sine is 360° · 0.50 · 0.25 = 45° (calculator on "DEG"). Then s = 17.4 cm · sin 45° = 17.4 cm · 0.707 ≈ **12.3 cm**. After t = 0.5 s the angle is 90° and s = 17.4 cm: this pendulum is at the turning point. After t = 1 s the angle is 180° and s = 0: after half an oscillation it is back at the equilibrium position.

In **2π · f · t**, 2π is the same as 360°: after the time T, f · t = 1, that is 360° – the curve starts again.`
    },
    deeper: {
      de: 'Das Diagramm im Labor beginnt nicht in der Ruhelage, sondern am Umkehrpunkt bei s = −ŝ – dort lässt du das Pendel los. Dann passt die Kosinuskurve: s(t) = −ŝ · cos(2π f t) (das Minus, weil das Labor zu negativen s auslenkt). Die Form bleibt gleich, die Kurve ist nur zeitlich verschoben. Dass ŝ, T und f ausreichen, gilt für beide.',
      zh: '实验室里的图像并不是从平衡位置开始的，而是从最大位移处 s = −ŝ 开始——你在那里释放单摆。这时适用余弦曲线：s(t) = −ŝ · cos(2π f t)（负号是因为实验室向负 s 一侧拉开）。形状不变，只是在时间上平移了。ŝ、T、f 足以描述振动，这对两者都成立。',
      en: 'The graph in the lab does not start at the equilibrium position but at a turning point s = −ŝ – that is where you release the pendulum. Then the cosine curve fits: s(t) = −ŝ · cos(2π f t) (the minus because the lab deflects to negative s). The shape stays the same, the curve is only shifted in time. That ŝ, T and f suffice holds for both.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei doppelter Amplitude dauert eine Schwingung doppelt so lang.“', zh: '“振幅加倍，一次振动的时间也加倍。”', en: '"With double the amplitude one oscillation takes twice as long."' },
      fix: {
        de: 'Das Labor zeigt: Bei 10° ist T = 2,010 s, bei 20° T = 2,021 s – fast gleich. Das Pendel hat zwar einen längeren Weg, wird aber auch schneller. Weder T noch f hängen (bei einem Fadenpendel für kleine Winkel) von der Amplitude ab.',
        zh: '实验室显示：10° 时 T = 2.010 s，20° 时 T = 2.021 s——几乎相同。单摆路程虽然更长，但也更快。对于单摆（小角度），T 和 f 都与振幅无关。',
        en: 'The lab shows: at 10° T = 2.010 s, at 20° T = 2.021 s – almost the same. The pendulum has a longer path but is also faster. Neither T nor f depends on the amplitude (for a pendulum at small angles).'
      }
    },
    {
      claim: { de: '„Die Amplitude ist die Strecke von ganz links bis ganz rechts.“', zh: '“振幅是从最左到最右的距离。”', en: '"The amplitude is the distance from far left to far right."' },
      fix: {
        de: 'Die Amplitude ŝ misst man von der **Ruhelage** aus bis zum Umkehrpunkt: beim 1-m-Pendel 17,4 cm. Von ganz links nach ganz rechts sind es doppelt so viel, etwa 34,7 cm.',
        zh: '振幅 ŝ 是从**平衡位置**量到最大位移处：1 m 单摆是 17.4 cm。从最左到最右则是它的两倍，约 34.7 cm。',
        en: 'The amplitude ŝ is measured from the **equilibrium position** to the turning point: 17.4 cm for the 1 m pendulum. From far left to far right it is twice that, about 34.7 cm.'
      }
    },
    {
      claim: { de: '„Eine Schwingung ist erst vorbei, wenn das Pendel zur Ruhelage zurückkommt.“', zh: '“摆球回到平衡位置，一次振动就结束了。”', en: '"An oscillation is over once the pendulum returns to the equilibrium position."' },
      fix: {
        de: 'Durch die Ruhelage kommt das Pendel in jeder Schwingung zweimal – in beide Richtungen. Eine ganze Schwingung ist erst vollendet, wenn Ort **und** Bewegungsrichtung wie am Anfang sind. Daher: hin **und** zurück.',
        zh: '单摆每次振动中会两次经过平衡位置——两个方向各一次。只有当位置**和**运动方向都与开始时相同，一次全振动才算完成。所以是：来回各一次。',
        en: 'The pendulum passes the equilibrium position twice per oscillation – once in each direction. A complete oscillation is done only when position **and** direction of motion are as at the start. So: there **and** back.'
      }
    },
    {
      claim: { de: '„Hohe Frequenz heißt lange Periodendauer.“', zh: '“频率高，周期就长。”', en: '"A high frequency means a long period."' },
      fix: {
        de: 'Es ist umgekehrt: f = 1 / T. Das 25-cm-Pendel hat die kürzere Periodendauer (1,005 s) und die höhere Frequenz (0,995 Hz) als das 1-m-Pendel (2,010 s; 0,498 Hz).',
        zh: '正好相反：f = 1 / T。25 cm 的单摆比 1 m 的单摆周期更短（1.005 s），频率更高（0.995 Hz）（后者 2.010 s；0.498 Hz）。',
        en: 'It is the other way round: f = 1 / T. The 25 cm pendulum has the shorter period (1.005 s) and the higher frequency (0.995 Hz) than the 1 m pendulum (2.010 s; 0.498 Hz).'
      }
    }
  ],
  life: {
    de: `**Uhren:** Eine Pendeluhr zählt die Schwingungen eines Pendels, und eine Quarzuhr die eines winzigen Quarzkristalls, der viele tausend Mal pro Sekunde schwingt. Dass die Periodendauer so zuverlässig ist, macht beide zu Zeitmessern.

**Schaukel und Musik:** Eine Schaukel hat eine feste Periodendauer, eine Gitarrensaite eine feste Frequenz: Sie bestimmt, wie hoch der Ton klingt. Wie laut er ist, hängt von der Amplitude ab.

**Medizin:** Das EKG zeichnet die elektrische Spannung des Herzens als Kurve über der Zeit auf – ähnlich wie unser s–t-Diagramm, auch wenn die Kurve keine Sinuskurve ist. Aus dem Abstand der Spitzen lässt sich die Herzfrequenz bestimmen.

Wie genau die Periodendauer eines Fadenpendels von Länge und Erdanziehung abhängt, untersuchst du in der nächsten Lektion „Das Fadenpendel“.`,
    zh: `**钟表：** 摆钟数的是摆的振动次数，石英钟数的是一小块石英晶体每秒振动成千上万次的次数。周期如此可靠，使它们成为计时器。

**秋千与音乐：** 秋千有固定的周期，吉他弦有固定的频率：频率决定音调有多高。响不响则取决于振幅。

**医学：** 心电图把心脏的电压记录成随时间变化的曲线——和我们的 s–t 图像相似，只是曲线不是正弦曲线。由峰与峰的间隔可以得到心率。

单摆的周期究竟如何取决于摆长和地球引力，你将在下一课“单摆”中研究。`,
    en: `**Clocks:** a pendulum clock counts the oscillations of a pendulum, and a quartz clock those of a tiny quartz crystal that oscillates many thousands of times per second. The reliability of the period makes both timekeepers.

**Swing and music:** a swing has a fixed period, a guitar string a fixed frequency: it determines how high the note sounds. How loud it is depends on the amplitude.

**Medicine:** the ECG records the heart's electrical voltage as a curve over time – similar to our s–t graph, although the curve is not a sine curve. From the distance between the peaks you can work out the heart rate.

Exactly how the period of a pendulum depends on length and gravity you will explore in the next lesson, "The pendulum".`
  },
  quiz: [
    {
      q: { de: 'Ein Pendel führt in 6 s genau 12 ganze Schwingungen aus. Wie groß sind T und f?', zh: '一个单摆在 6 s 内恰好完成 12 次全振动。T 和 f 各是多少？', en: 'A pendulum makes exactly 12 complete oscillations in 6 s. What are T and f?' },
      options: [
        { de: 'T = 0,5 s und f = 2 Hz', zh: 'T = 0.5 s 和 f = 2 Hz', en: 'T = 0.5 s and f = 2 Hz' },
        { de: 'T = 2 s und f = 0,5 Hz', zh: 'T = 2 s 和 f = 0.5 Hz', en: 'T = 2 s and f = 0.5 Hz' },
        { de: 'T = 6 s und f = 12 Hz', zh: 'T = 6 s 和 f = 12 Hz', en: 'T = 6 s and f = 12 Hz' }
      ],
      answer: 0,
      explain: { de: 'T = 6 s / 12 = 0,5 s, f = 1 / 0,5 s = 2 Hz. In der zweiten Option sind T und f vertauscht.', zh: 'T = 6 s / 12 = 0.5 s，f = 1 / 0.5 s = 2 Hz。第二个选项把 T 和 f 弄反了。', en: 'T = 6 s / 12 = 0.5 s, f = 1 / 0.5 s = 2 Hz. In the second option T and f are swapped.' }
    },
    {
      q: { de: 'Ein Pendel hat die Amplitude ŝ = 5 cm. Es startet am rechten Umkehrpunkt. Welchen Weg legt der Pendelkörper bis zur Rückkehr dorthin zurück (eine ganze Schwingung)?', zh: '一个单摆的振幅 ŝ = 5 cm，从右侧最大位移处出发。摆球回到该处（一次全振动）走过的路程是多少？', en: 'A pendulum has the amplitude ŝ = 5 cm. It starts at the right turning point. What distance does the bob cover until it returns there (one complete oscillation)?' },
      options: [
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '0 cm', zh: '0 cm', en: '0 cm' }
      ],
      answer: 0,
      explain: { de: 'Rechts → Ruhelage → links → Ruhelage → rechts: 4 · ŝ = 4 · 5 cm = 20 cm (die Strecke, nicht die Verschiebung; die wäre 0).', zh: '右 → 平衡位置 → 左 → 平衡位置 → 右：4 · ŝ = 4 · 5 cm = 20 cm（这是路程，而不是位移；位移为 0）。', en: 'Right → equilibrium → left → equilibrium → right: 4 · ŝ = 4 · 5 cm = 20 cm (the distance covered, not the net displacement, which would be 0).' }
    },
    {
      q: { de: 'Zwei gleich lange Fadenpendel schwingen mit 10° und 20° Auslenkung (Reibung vernachlässigt). Was zeigt das Labor?', zh: '两个等长的单摆分别以 10° 和 20° 摆角摆动（忽略摩擦）。实验室显示了什么？', en: 'Two pendulums of equal length swing with 10° and 20° release angle (friction neglected). What does the lab show?' },
      options: [
        { de: 'Die Amplituden unterscheiden sich, die Periodendauern sind (fast) gleich.', zh: '振幅不同，周期（几乎）相同。', en: 'The amplitudes differ, the periods are (almost) equal.' },
        { de: 'Das 20°-Pendel hat die halbe Periodendauer.', zh: '20° 的单摆周期是一半。', en: 'The 20° pendulum has half the period.' },
        { de: 'Das 20°-Pendel hat die doppelte Periodendauer.', zh: '20° 的单摆周期是两倍。', en: 'The 20° pendulum has double the period.' }
      ],
      answer: 0,
      explain: { de: 'Bei 10° ist T = 2,010 s, bei 20° T = 2,021 s, aber ŝ = 17,4 cm gegen 34,2 cm. Die Periodendauer hängt (fast) nicht von der Amplitude ab.', zh: '10° 时 T = 2.010 s，20° 时 T = 2.021 s，而 ŝ 是 17.4 cm 对 34.2 cm。周期（几乎）与振幅无关。', en: 'At 10° T = 2.010 s, at 20° T = 2.021 s, but ŝ is 17.4 cm against 34.2 cm. The period (almost) does not depend on the amplitude.' }
    }
  ],
  ledger: [
    { v: 17.4, calc: () => 100 * Math.sin(10 * Math.PI / 180), approx: true, note: 'amplitude l=1 m, 10° in cm (1 decimal)' },
    { v: 34.2, calc: () => 100 * Math.sin(20 * Math.PI / 180), approx: true, note: 'amplitude l=1 m, 20° in cm' },
    { v: 4.3, calc: () => 25 * Math.sin(10 * Math.PI / 180), approx: true, note: 'amplitude l=25 cm, 10° in cm' },
    { v: 34.7, calc: () => 2 * 100 * Math.sin(10 * Math.PI / 180), approx: true, note: 'distance far left to far right, 2 · 17.36 cm' },
    { v: 0.011, calc: () => 2.021 - 2.010, approx: true, note: 'period difference 20° vs 10° in s' },
    { v: 0.498, calc: () => 10 / 20.10, approx: true, note: 'f at T = 2.010 s (lab: 10 / t10 with t10 = 20.10)' },
    { v: 0.495, calc: () => 10 / 20.21, approx: true, note: 'f at 20°' },
    { v: 0.995, calc: () => 10 / 10.05, approx: true, note: 'f at 25 cm' },
    { v: 2.010, calc: () => 20.10 / 10, approx: true, note: 'T from 10 oscillations' },
    { v: 20.10, calc: () => 2.010 * 10, approx: true, note: '10 T in s' },
    { v: 0.5, calc: () => 1 / 2, note: 'f for T = 2 s, rounded; also quiz 1 T' },
    { v: 0.50, calc: () => 1 / 2, note: 'f of the 1 m pendulum, roughly' },
    { v: 45, calc: () => 360 * 0.5 * 0.25, note: 'angle in the sine at t = 0.25 s' },
    { v: 90, calc: () => 360 * 0.5 * 0.5, note: 'angle at t = 0.5 s' },
    { v: 180, calc: () => 360 * 0.5 * 1, note: 'angle at t = 1 s' },
    { v: 360, calc: () => 2 * 180, note: '2π as degrees' },
    { v: 0.707, calc: () => Math.sin(Math.PI / 4), approx: true, note: 'sin 45°' },
    { v: 12.3, calc: () => 17.4 * Math.sin(Math.PI / 4), approx: true, note: 's at t = 0.25 s in cm' },
    { v: 2, calc: () => 12 / 6, note: 'quiz 1: f in Hz' },
    { v: 2.021, calc: () => 2.021, note: 'T at 20° (lab display)' },
    { v: 1.005, calc: () => 10.05 / 10, approx: true, note: 'T at 25 cm' },
    { v: 25, calc: () => 100 / 4, note: 'length 25 cm = 1 m / 4' },
    { v: 0.25, calc: () => 0.5 * 0.5, note: 't in s' },
    { v: 20, calc: () => 4 * 5, note: 'quiz 2: path in cm' }
  ]
});
