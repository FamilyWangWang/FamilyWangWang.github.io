/* M-B12 · Wissen: Zahnräder und Gangschaltung / 齿轮与变速 / Gears and gear shifting */
Lab.deep({
  id: 'M-B12',
  lead: {
    de: 'Zwei Zahnräder, die durch eine Kette verbunden sind, drehen sich verschieden schnell, wenn sie verschieden viele Zähne haben. Das Verhältnis der Zähnezahlen heißt [[uebersetzung]]: **i = z₁ : z₂**. Sie sagt dir, wie oft sich das Hinterrad pro Kurbelumdrehung dreht.',
    zh: '两个用链条相连的齿轮，如果齿数不同，转得就不一样快。齿数之比叫作[[uebersetzung]]：**i = z₁ ÷ z₂**。它告诉你：脚蹬转一圈，后轮转几圈。',
    en: 'Two gears joined by a chain turn at different speeds if they have different numbers of teeth. The ratio of the numbers of teeth is the [[uebersetzung|gear ratio]]: **i = z₁ ÷ z₂**. It tells you how often the back wheel turns per crank turn.'
  },
  seen: {
    de: `Am Anfang saßen vorn 40 Zähne (Kettenblatt) und hinten 20 Zähne (Ritzel). Bei einer Kurbelumdrehung zieht die Kette 40 Zähne weiter. Das Ritzel hat nur 20 Zähne, also ist es nach 20 Zähnen schon einmal herum und dreht sich zweimal. Mit ihm dreht sich das Hinterrad zweimal: i = 40 : 20 = 2.

Dann solltest du einen Gang finden, bei dem sich das Hinterrad genau dreimal dreht, zum Beispiel 48 : 16, 42 : 14 oder 30 : 10. Das Labor zeigt auch den Weg pro Kurbelumdrehung an: Mit 2,2 m Radumfang sind das 3 · 2,2 m = **6,6 m** pro Kurbelumdrehung.

Bei der Vorhersage standen vorn 24 und hinten 32 Zähne. Vorn zieht die Kette 24 Zähne weiter, das große Ritzel braucht aber 32 Zähne für eine Umdrehung. Es schafft also nur 24 : 32 = 0,75 Umdrehungen – das Hinterrad dreht sich **weniger als einmal**.

Zuletzt hast du die Extreme gesucht:

<table><tr><th>Gang</th><th>Übersetzung i</th><th>Weg pro Kurbelumdrehung</th></tr><tr><td>20 : 34 („leicht“)</td><td>0,59</td><td>1,3 m</td></tr><tr><td>40 : 20 (Start)</td><td>2</td><td>4,4 m</td></tr><tr><td>50 : 10 („schnell“)</td><td>5</td><td>11 m</td></tr></table>`,
    zh: `一开始前面是 40 个齿（牙盘），后面是 20 个齿（飞轮）。脚蹬转一圈，链条移动 40 个齿。飞轮只有 20 个齿，所以移动 20 个齿它就转了一整圈，一共转两圈。后轮也跟着转两圈：i = 40 ÷ 20 = 2。

接着你要找一个后轮正好转三圈的档位，例如 48 ÷ 16、42 ÷ 14 或 30 ÷ 10。实验室还会显示前进的距离：车轮周长 2.2 m 时，就是 3 · 2.2 m = **6.6 m**（脚蹬转一圈）。

做预测时，前面 24 个齿，后面 32 个齿。链条在前面移动 24 个齿，而大飞轮转一圈需要 32 个齿。它只能转 24 ÷ 32 = 0.75 圈——后轮转得**不到一圈**。

最后你找了两个极端：

<table><tr><th>档位</th><th>传动比 i</th><th>脚蹬转一圈前进的距离</th></tr><tr><td>20 ÷ 34（“轻松”）</td><td>0.59</td><td>1.3 m</td></tr><tr><td>40 ÷ 20（起始）</td><td>2</td><td>4.4 m</td></tr><tr><td>50 ÷ 10（“快速”）</td><td>5</td><td>11 m</td></tr></table>`,
    en: `At the start there were 40 teeth at the front (chainring) and 20 at the back (sprocket). In one crank turn the chain moves on by 40 teeth. The sprocket has only 20 teeth, so after 20 teeth it is already round once and it turns twice. The back wheel turns twice with it: i = 40 ÷ 20 = 2.

Then you had to find a gear in which the back wheel turns exactly three times, for example 48 : 16, 42 : 14 or 30 : 10. The lab also shows the distance: with a wheel circumference of 2.2 m that is 3 · 2.2 m = **6.6 m** per crank turn.

For the prediction there were 24 teeth at the front and 32 at the back. At the front the chain moves on by 24 teeth, but the big sprocket needs 32 teeth for one turn. So it manages only 24 ÷ 32 = 0.75 of a turn – the back wheel turns **less than once**.

Finally you looked for the extremes:

<table><tr><th>Gear</th><th>Ratio i</th><th>Distance per crank turn</th></tr><tr><td>20 : 34 ("easy")</td><td>0.59</td><td>1.3 m</td></tr><tr><td>40 : 20 (start)</td><td>2</td><td>4.4 m</td></tr><tr><td>50 : 10 ("fast")</td><td>5</td><td>11 m</td></tr></table>`
  },
  why: {
    de: `Die Kette ist wie ein Zähler: Sie schiebt an beiden Zahnrädern **gleich viele Zähne** vorbei. Ein Rad mit wenigen Zähnen ist dabei schnell „fertig“ und dreht sich oft, ein Rad mit vielen Zähnen dreht sich selten. Darum dreht sich das kleine Ritzel hinten schneller als das große Kettenblatt vorn.

Warum lohnt sich das? Weil sich **Kraft gegen Weg** tauschen lässt – wie beim [[hebel|Hebel]]. Ohne Reibung gilt: Mit jeder Kurbelumdrehung steckst du dieselbe [[arbeit|Arbeit]] hinein, egal welcher Gang eingelegt ist. Arbeit ist Kraft mal Weg. Legt das Rad im schnellen Gang 11 m zurück, im leichten Gang aber nur 1,3 m, dann muss die Kraft, die das Rad nach vorn schiebt, im leichten Gang etwa **8,5-mal so groß** sein wie im schnellen (11 m : 1,3 m ≈ 8,5). Das ist der Vorteil am Berg: Dein Tritt kommt als große Kraft am Boden an, dafür trittst du für jeden Meter öfter.

Ein Getriebe ist also ein [[kraftwandler|Kraftwandler]], aber kein Energiesparer. Im Gegenteil: Kette und Lager haben immer etwas Reibung, ein klein wenig Arbeit geht verloren.

Zum Vergleich: Ein Auto im ersten Gang beschleunigt kräftig, kommt aber nicht schnell voran. Im fünften Gang ist es umgekehrt.`,
    zh: `链条就像一个计数器：它在两个齿轮上移过的**齿数相同**。齿数少的齿轮很快就转完一圈，所以转得多；齿数多的齿轮转得少。因此后面的小飞轮比前面的大牙盘转得快。

这有什么用？因为**力和距离可以互换**——就像[[hebel|杠杆]]一样。没有摩擦时：脚蹬每转一圈，无论挂哪一档，你投入的[[arbeit|功]]都一样。功等于力乘以距离。如果快速档每圈前进 11 m，而轻松档只前进 1.3 m，那么把车往前推的力在轻松档就要比快速档大约**大 8.5 倍**（11 m ÷ 1.3 m ≈ 8.5）。这就是上坡的好处：你的脚蹬力以很大的力传到地面，代价是每前进一米要多蹬几圈。

所以变速器是[[kraftwandler|改变力的装置]]，不是省能量的装置。恰恰相反：链条和轴承总有一点摩擦，会损失一小部分功。

打个比方：汽车挂一档时加速有力，但前进不快；挂五档则相反。`,
    en: `The chain works like a counter: it moves **the same number of teeth** past both gears. A gear with few teeth is "finished" quickly and turns often; a gear with many teeth turns rarely. That is why the small sprocket at the back turns faster than the big chainring at the front.

Why is this useful? Because **force can be traded for distance** – as with the [[hebel|lever]]. Without friction, with every crank turn you put in the same [[arbeit|work]], whichever gear is engaged. Work is force times distance. If the bike covers 11 m per crank turn in the fast gear but only 1.3 m in the easy gear, the force pushing the bike forward must be about **8.5 times as large** in the easy gear as in the fast one (11 m ÷ 1.3 m ≈ 8.5). That is the advantage on a hill: your pedal push arrives at the ground as a large force, and the price is that you pedal more often for every metre.

So a gearbox is a [[kraftwandler|force converter]], not an energy saver. On the contrary: chain and bearings always have some friction, so a little work is lost.

For comparison: a car in first gear accelerates strongly but does not get fast. In fifth gear it is the other way round.`
  },
  formula: {
    intro: {
      de: 'Die Kette zieht an beiden Rädern gleich viele Zähne weiter. Pro Kurbelumdrehung sind das z₁ Zähne; das Ritzel braucht z₂ Zähne für eine ganze Umdrehung. Also dreht es sich z₁ : z₂ mal.',
      zh: '链条在两个齿轮上移过的齿数相同。脚蹬每转一圈是 z₁ 个齿；飞轮转一整圈需要 z₂ 个齿。所以它转 z₁ ÷ z₂ 圈。',
      en: 'The chain moves the same number of teeth past both gears. Per crank turn that is z₁ teeth; the sprocket needs z₂ teeth for one full turn. So it turns z₁ ÷ z₂ times.'
    },
    eq: 'i = z₁ : z₂   und   s = i · U',
    read: {
      de: 'Übersetzung gleich Zähne vorn durch Zähne hinten. Der Weg pro Kurbelumdrehung ist Übersetzung mal Radumfang.',
      zh: '传动比等于前齿数除以后齿数。脚蹬每转一圈前进的距离等于传动比乘以车轮周长。',
      en: 'gear ratio equals teeth at the front divided by teeth at the back. The distance per crank turn is gear ratio times wheel circumference.'
    },
    symbols: [
      ['i', { de: 'Übersetzung (ohne Einheit): Radumdrehungen pro Kurbelumdrehung', zh: '传动比（无单位）：脚蹬每转一圈，车轮转的圈数', en: 'gear ratio (no unit): wheel turns per crank turn' }],
      ['z₁', { de: 'Zähne am Kettenblatt (vorn, an der Kurbel)', zh: '牙盘（前面，在曲柄上）的齿数', en: 'teeth on the chainring (front, on the crank)' }],
      ['z₂', { de: 'Zähne am Ritzel (hinten, am Hinterrad)', zh: '飞轮（后面，在后轮上）的齿数', en: 'teeth on the sprocket (back, on the back wheel)' }],
      ['s', { de: 'Weg pro Kurbelumdrehung in Metern (m)', zh: '脚蹬转一圈前进的距离，单位米（m）', en: 'distance per crank turn in metres (m)' }],
      ['U', { de: 'Radumfang in Metern (m); im Labor 2,2 m', zh: '车轮周长，单位米（m）；实验室里是 2.2 m', en: 'wheel circumference in metres (m); in the lab 2.2 m' }]
    ],
    example: {
      de: `Schneller Gang, 50 : 10: i = 50 : 10 = 5. Weg: s = 5 · 2,2 m = **11 m** pro Kurbelumdrehung.

Tritt jemand 60-mal pro Minute, legt er 60 · 11 m = 660 m pro Minute zurück. Das sind 11 m/s, also **39,6 km/h** (11 · 3,6).

Leichter Gang, 20 : 34: i = 20 : 34 ≈ 0,59. Weg: s ≈ 0,59 · 2,2 m ≈ **1,3 m**. Das Hinterrad dreht sich nicht einmal ganz herum.`,
      zh: `快速档，50 ÷ 10：i = 50 ÷ 10 = 5。距离：s = 5 · 2.2 m = **11 m**（脚蹬转一圈）。

如果每分钟蹬 60 圈，一分钟前进 60 · 11 m = 660 m。也就是 11 m/s，即 **39.6 km/h**（11 · 3.6）。

轻松档，20 ÷ 34：i = 20 ÷ 34 ≈ 0.59。距离：s ≈ 0.59 · 2.2 m ≈ **1.3 m**。后轮连一整圈都转不到。`,
      en: `Fast gear, 50 : 10: i = 50 ÷ 10 = 5. Distance: s = 5 · 2.2 m = **11 m** per crank turn.

If someone pedals 60 times per minute, they cover 60 · 11 m = 660 m per minute. That is 11 m/s, or **39.6 km/h** (11 · 3.6).

Easy gear, 20 : 34: i = 20 ÷ 34 ≈ 0.59. Distance: s ≈ 0.59 · 2.2 m ≈ **1.3 m**. The back wheel does not even turn once completely.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein großes Ritzel hinten macht schneller.“', zh: '“后面的飞轮越大，车越快。”', en: '"A large sprocket at the back makes you faster."' },
      fix: {
        de: 'Es ist umgekehrt: Ein großes Ritzel hat viele Zähne, dreht sich also langsam. i = z₁ : z₂ wird klein, der Weg pro Tritt auch. Schnell wird es mit **vielen Zähnen vorn und wenigen hinten**.',
        zh: '恰恰相反：大飞轮齿数多，转得慢。i = z₁ ÷ z₂ 变小，每蹬一圈前进的距离也变小。要快，就得**前面齿数多、后面齿数少**。',
        en: 'It is the other way round: a large sprocket has many teeth and so turns slowly. i = z₁ ÷ z₂ gets small, and so does the distance per pedal turn. You get fast with **many teeth at the front and few at the back**.'
      }
    },
    {
      claim: { de: '„Im leichten Gang spare ich Energie.“', zh: '“挂轻松档能省能量。”', en: '"In the easy gear I save energy."' },
      fix: {
        de: 'Du sparst Kraft, aber keine Arbeit. Für denselben Weg trittst du im leichten Gang öfter und länger, mit weniger Kraft pro Tritt. Ohne Reibung bleibt die Arbeit für die Strecke gleich; mit Reibung geht in jedem Gang etwas verloren.',
        zh: '省的是力，不是功。同样的路程，轻松档要蹬更多圈，每圈用力更小。没有摩擦时，走完这段路的功不变；有摩擦时，每个档位都会损失一点功。',
        en: 'You save force, not work. For the same distance you pedal more often in the easy gear, with less force per push. Without friction the work for the stretch stays the same; with friction a little is lost in every gear.'
      }
    },
    {
      claim: { de: '„Bei 50 : 10 dreht sich die Kurbel fünfmal pro Radumdrehung.“', zh: '“50 ÷ 10 时，车轮每转一圈，曲柄转五圈。”', en: '"At 50 : 10 the crank turns five times per wheel turn."' },
      fix: {
        de: 'Hier ist die Zuordnung vertauscht. Die Übersetzung i = 5 zählt **Radumdrehungen pro Kurbelumdrehung**: Eine Kurbelumdrehung ergibt fünf Radumdrehungen.',
        zh: '这里把关系弄反了。传动比 i = 5 数的是**脚蹬每转一圈，车轮转几圈**：曲柄转一圈，车轮转五圈。',
        en: 'Here the two are swapped. The ratio i = 5 counts **wheel turns per crank turn**: one crank turn gives five wheel turns.'
      }
    },
    {
      claim: { de: '„Große Zahnräder bedeuten immer eine große Übersetzung.“', zh: '“齿轮大，传动比就一定大。”', en: '"Big gears always mean a large gear ratio."' },
      fix: {
        de: 'Nur das Verhältnis zählt, nicht die Größe. 40 : 20 und 20 : 10 haben beide i = 2 und bringen dich beide 4,4 m weit pro Kurbelumdrehung.',
        zh: '只有齿数之比有用，大小无关。40 ÷ 20 和 20 ÷ 10 的 i 都等于 2，脚蹬转一圈都前进 4.4 m。',
        en: 'Only the ratio counts, not the size. 40 : 20 and 20 : 10 both give i = 2 and both take you 4.4 m per crank turn.'
      }
    }
  ],
  life: {
    de: `**Kettenschaltung am Fahrrad:** Hinten sitzen mehrere Ritzel verschiedener Größe, vorn oft zwei oder drei Kettenblätter. Beim Schalten legt ein Umwerfer die Kette auf ein anderes Zahnrad. Am Berg wählst du hinten ein großes Ritzel (und vorn ein kleines Kettenblatt), auf der ebenen Straße ein kleines Ritzel hinten.

**Getriebe im Auto:** Der Motor dreht sich schnell, die Räder sollen langsamer laufen. Die Gänge sind Zahnradpaare mit verschiedenen Übersetzungen – derselbe Tausch von Kraft gegen Weg.

**Uhren und Maschinen:** In mechanischen Uhren und in vielen Geräten drehen Zahnräder mit festem Zähneverhältnis die Zeiger oder Wellen in genau abgestimmten Geschwindigkeiten.

Auf dem Berg tauschst du Kraft gegen Weg auch ohne Zahnräder: Eine Straße, die sich in Serpentinen den Hang hinaufwindet, ist ein langer Weg mit wenig Kraft. Im nächsten Experiment, **Die schiefe Ebene**, untersuchst du genau das.`,
    zh: `**自行车的链条变速：** 后面有几个大小不同的飞轮，前面常有两三个牙盘。换档时，拨链器把链条放到另一个齿轮上。上坡时，后面选大飞轮（前面选小牙盘），平路上则选后面的小飞轮。

**汽车变速箱：** 发动机转得快，车轮要转得慢些。各档是传动比不同的齿轮对——同样是用力换距离。

**钟表和机器：** 机械钟表和许多机器里，齿数比固定的齿轮使指针或轴按精确配合的速度转动。

即使没有齿轮，上坡时你同样在用力换距离：盘山公路一圈圈绕上山坡，路很长，用力很小。下一个实验**斜面**就研究这件事。`,
    en: `**Derailleur gears on a bicycle:** at the back there are several sprockets of different sizes, at the front often two or three chainrings. When you shift, a derailleur moves the chain onto another gear. On a hill you choose a large sprocket at the back (and a small chainring at the front), on a flat road a small sprocket at the back.

**Gearbox in a car:** the engine turns fast, the wheels should turn more slowly. The gears are pairs of gearwheels with different ratios – the same trade of force for distance.

**Clocks and machines:** in mechanical clocks and many devices, gearwheels with a fixed ratio of teeth turn the hands or shafts at precisely matched speeds.

On a hill you trade force for distance even without gears: a road winding up the slope in hairpin bends is a long way with little force. In the next experiment, **The inclined plane**, you study exactly that.`
  },
  quiz: [
    {
      q: { de: 'Vorn 36 Zähne, hinten 12 Zähne, Radumfang 2,2 m. Wie weit kommst du mit einer Kurbelumdrehung (ohne Rutschen)?', zh: '前面 36 个齿，后面 12 个齿，车轮周长 2.2 m。脚蹬转一圈能前进多远（不打滑）？', en: 'Front 36 teeth, back 12 teeth, wheel circumference 2.2 m. How far do you get with one crank turn (no slipping)?' },
      options: [
        { de: '6,6 m', zh: '6.6 m', en: '6.6 m' },
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '13,2 m', zh: '13.2 m', en: '13.2 m' }
      ],
      answer: 0,
      explain: { de: 'i = 36 : 12 = 3 Radumdrehungen, 3 · 2,2 m = 6,6 m. Die 3 allein ist eine Zahl von Umdrehungen, kein Weg.', zh: 'i = 36 ÷ 12 = 3 圈，3 · 2.2 m = 6.6 m。单独的 3 是圈数，不是距离。', en: 'i = 36 ÷ 12 = 3 wheel turns, 3 · 2.2 m = 6.6 m. The 3 alone is a number of turns, not a distance.' }
    },
    {
      q: { de: 'Welche Kombination (Zähne vorn : Zähne hinten) ist der leichteste Gang, also die kleinste Übersetzung?', zh: '下面哪种组合（前齿数 ÷ 后齿数）是最轻松的档，也就是传动比最小？', en: 'Which combination (teeth at the front : teeth at the back) is the easiest gear, i.e. the smallest ratio?' },
      options: [
        { de: '20 : 34', zh: '20 ÷ 34', en: '20 : 34' },
        { de: '40 : 20', zh: '40 ÷ 20', en: '40 : 20' },
        { de: '50 : 10', zh: '50 ÷ 10', en: '50 : 10' },
        { de: '30 : 30', zh: '30 ÷ 30', en: '30 : 30' }
      ],
      answer: 0,
      explain: { de: 'i = 0,59 bei 20 : 34, 2 bei 40 : 20, 5 bei 50 : 10 und 1 bei 30 : 30. Die kleinste Übersetzung hat 20 : 34.', zh: '20 ÷ 34 的 i = 0.59，40 ÷ 20 的 i = 2，50 ÷ 10 的 i = 5，30 ÷ 30 的 i = 1。传动比最小的是 20 ÷ 34。', en: 'i = 0.59 for 20 : 34, 2 for 40 : 20, 5 for 50 : 10 and 1 for 30 : 30. The smallest ratio is 20 : 34.' }
    },
    {
      q: { de: 'Vorn 24 Zähne, hinten 32 Zähne, Radumfang 2,2 m. Wie weit kommst du mit einer Kurbelumdrehung (ohne Rutschen)?', zh: '前面 24 个齿，后面 32 个齿，车轮周长 2.2 m。脚蹬转一圈能前进多远（不打滑）？', en: 'Front 24 teeth, back 32 teeth, wheel circumference 2.2 m. How far do you get with one crank turn (no slipping)?' },
      options: [
        { de: '1,65 m', zh: '1.65 m', en: '1.65 m' },
        { de: '2,2 m', zh: '2.2 m', en: '2.2 m' },
        { de: '2,93 m', zh: '2.93 m', en: '2.93 m' },
        { de: '0,75 m', zh: '0.75 m', en: '0.75 m' }
      ],
      answer: 0,
      explain: { de: 'i = 24 : 32 = 0,75 Radumdrehungen, 0,75 · 2,2 m = 1,65 m. 2,93 m käme heraus, wenn man die Zähne vertauscht (32 : 24).', zh: 'i = 24 ÷ 32 = 0.75 圈，0.75 · 2.2 m = 1.65 m。把齿数弄反（32 ÷ 24）才会得到 2.93 m。', en: 'i = 24 ÷ 32 = 0.75 wheel turns, 0.75 · 2.2 m = 1.65 m. You get 2.93 m if you swap the teeth (32 : 24).' }
    }
  ],
  ledger: [
    { v: 2, calc: () => 40 / 20, note: 'start gear 40:20' },
    { v: 3, calc: () => 48 / 16, note: 'task: 48:16 gives 3 wheel turns' },
    { v: 6.6, calc: () => 3 * 2.2, note: 'distance for i = 3' },
    { v: 0.75, calc: () => 24 / 32, note: 'predict: 24:32' },
    { v: 0.59, calc: () => Math.round(20 / 34 * 100) / 100, note: 'i of 20:34 (sim rounds to 2 decimals)' },
    { v: 1.3, calc: () => Math.round(Math.round(20 / 34 * 100) / 100 * 2.2 * 10) / 10, note: 'distance of 20:34 in m (1 decimal)' },
    { v: 4.4, calc: () => 2 * 2.2, note: 'distance of 40:20 in m' },
    { v: 5, calc: () => 50 / 10, note: 'i of 50:10' },
    { v: 11, calc: () => 5 * 2.2, note: 'distance of 50:10 in m' },
    { v: 8.5, calc: () => 11 / 1.3, approx: true, note: 'ratio of distances 11 m : 1.3 m (≈)' },
    { v: 660, calc: () => 60 * 11, note: 'metres per minute at 60 crank turns/min, 50:10' },
    { v: 39.6, calc: () => 11 * 3.6, note: 'speed in km/h' },
    { v: 6.6, calc: () => 36 / 12 * 2.2, note: 'quiz 1' },
    { v: 13.2, calc: () => 6 * 2.2, note: 'quiz 1 wrong option (6 turns)' },
    { v: 1, calc: () => 30 / 30, note: 'i of 30:30 (quiz 2)' },
    { v: 1.65, calc: () => 24 / 32 * 2.2, note: 'quiz 3' },
    { v: 2.93, calc: () => 32 / 24 * 2.2, approx: true, note: 'quiz 3 wrong option (teeth swapped)' },
    { v: 4.4, calc: () => 20 / 10 * 2.2, note: 'mistake 4: 20:10 gives i = 2' }
  ]
});
