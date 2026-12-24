/* G-C17 · Wissen: Sinus und Kosinus an der Leiter / 梯子上的正弦与余弦 / Sine and cosine at the ladder */
Lab.deep({
  id: 'G-C17',
  lead: {
    de: 'In einem rechtwinkligen Dreieck legt der Winkel α fest, in welchem Verhältnis die Seiten zueinander stehen. Zwei dieser Verhältnisse heißen [[sinus|Sinus]] und [[kosinus|Kosinus]]. Mit ihnen berechnest du aus der Leiterlänge und dem Winkel, wie hoch die Leiter reicht und wie weit ihr Fuß von der Wand entfernt steht.',
    zh: '在直角三角形中，角 α 决定了各边之间的比。其中两个比叫作[[sinus|正弦]]和[[kosinus|余弦]]。有了它们，只要知道梯子长度和倾角，就能算出梯子够到多高、底端离墙多远。',
    en: 'In a right triangle the angle α fixes the ratios between the sides. Two of these ratios are called [[sinus|sine]] and [[kosinus|cosine]]. With them you calculate, from the length of the ladder and the angle, how high the ladder reaches and how far its foot stands from the wall.'
  },
  seen: {
    de: `Am Anfang lehnte eine Leiter mit der Länge c = 6 m unter α = 60° an der Wand. Leiter, Wand und Boden bildeten ein rechtwinkliges Dreieck. Das Labor zeigte die Höhe h = 5,2 m und den Abstand x = 3 m.

Danach stand dieselbe Leiter flach mit α = 30°, und du solltest vorhersagen, wie hoch sie reicht. Richtig sind 3 m, genau die halbe Leiterlänge.

In der ersten Aufgabe suchtest du mit den Reglern **Leiterlänge** und **Anstellwinkel α (zum Boden)** eine Höhe von mindestens 6 m bei einem sicheren Winkel von 65° bis 75°. Eine 6-m-Leiter schafft selbst bei 75° nur 5,8 m. Mit 6,5 m bei 70° klappt es: h = 6,11 m.

In der zweiten Aufgabe war die Länge fest auf 5 m. Der Fuß sollte mehr als 1 m und weniger als 1,5 m von der Wand entfernt stehen:

<table><tr><th>α</th><th>h</th><th>x</th></tr><tr><td>70°</td><td>4,7 m</td><td>1,71 m</td></tr><tr><td>75°</td><td>4,83 m</td><td>1,29 m</td></tr><tr><td>80°</td><td>4,92 m</td><td>0,87 m</td></tr></table>

Nur 75° passt. Je steiler die Leiter steht, desto höher reicht sie und desto näher rückt ihr Fuß an die Wand.`,
    zh: `一开始，一架长 c = 6 m 的梯子以 α = 60° 靠在墙上。梯子、墙和地面组成一个直角三角形。实验室显示高度 h = 5.2 m，距离 x = 3 m。

接着，同一架梯子以 α = 30° 平缓地放着，你要预测它能够多高。正确答案是 3 m，恰好是梯子长度的一半。

在第一个任务中，你用滑块**梯子长度**和**倾角 α（与地面）**，在 65° 到 75° 的安全角度下达到至少 6 m 的高度。6 m 的梯子即使在 75° 时也只能达到 5.8 m。用 6.5 m、70° 就行了：h = 6.11 m。

在第二个任务中，长度固定为 5 m。底端离墙要大于 1 m 且小于 1.5 m：

<table><tr><th>α</th><th>h</th><th>x</th></tr><tr><td>70°</td><td>4.7 m</td><td>1.71 m</td></tr><tr><td>75°</td><td>4.83 m</td><td>1.29 m</td></tr><tr><td>80°</td><td>4.92 m</td><td>0.87 m</td></tr></table>

只有 75° 符合要求。梯子越陡，够得越高，底端离墙也越近。`,
    en: `At the start a ladder of length c = 6 m leaned against the wall at α = 60°. Ladder, wall and ground formed a right triangle. The lab showed the height h = 5.2 m and the distance x = 3 m.

Then the same ladder stood flat at α = 30°, and you had to predict how high it reaches. The right answer is 3 m, exactly half the length of the ladder.

In the first task you used the sliders **Length of the ladder** and **Angle α (to the ground)** to reach a height of at least 6 m at a safe angle of 65° to 75°. A 6 m ladder manages only 5.8 m even at 75°. With 6.5 m at 70° it works: h = 6.11 m.

In the second task the length was fixed at 5 m. The foot had to stand more than 1 m and less than 1.5 m from the wall:

<table><tr><th>α</th><th>h</th><th>x</th></tr><tr><td>70°</td><td>4.7 m</td><td>1.71 m</td></tr><tr><td>75°</td><td>4.83 m</td><td>1.29 m</td></tr><tr><td>80°</td><td>4.92 m</td><td>0.87 m</td></tr></table>

Only 75° fits. The steeper the ladder, the higher it reaches and the closer its foot comes to the wall.`
  },
  why: {
    de: `**Die Namen der Seiten.** Die Leiter liegt dem rechten Winkel gegenüber, sie ist die [[hypotenuse|Hypotenuse]] c. Vom Winkel α am Boden aus gesehen ist die Höhe h die [[gegenkathete|Gegenkathete]] und der Abstand x die [[ankathete|Ankathete]].

**Warum das Verhältnis nur vom Winkel abhängt.** Nimm zwei Leitern mit verschiedener Länge, aber mit demselben Winkel α. Beide Dreiecke haben einen rechten Winkel und den Winkel α. Weil die Winkelsumme 180° ist, stimmt auch der dritte Winkel überein. Die Dreiecke sind also [[aehnlich|ähnlich]]: Das eine ist eine Vergrößerung des anderen. Beim Vergrößern mit dem Faktor k werden h, x und c alle k-mal so lang, der Faktor kürzt sich aus h : c und x : c heraus. Deshalb gehört zu jedem Winkel α genau ein Wert h : c, nämlich sin α, und genau ein Wert x : c, nämlich cos α. Darum genügt ein Taschenrechner für Leitern jeder Länge.

**Warum sin 30° = 0,5 ist.** Spiegle das Dreieck mit α = 30° am Boden. Das Spiegelbild und das Original bilden zusammen ein großes Dreieck. An der Leiterspitze und an ihrem Spiegelbild liegen Winkel von 60°, am Leiterfuß ist der Winkel 30° + 30° = 60°. Das große Dreieck ist also gleichseitig mit der Seitenlänge c. Seine Seite an der Wand ist 2 · h lang. Also gilt 2 · h = c und damit h : c = 0,5.

Oben an der Leiter liegt in diesem Fall der Winkel 60°. Von dort aus gesehen ist h die Ankathete. Deshalb ist auch cos 60° = 0,5.

**Warum die Werte zwischen 0 und 1 liegen.** Die Hypotenuse ist die längste Seite. Teilt man eine kürzere Seite durch sie, kommt für einen spitzen Winkel immer eine Zahl zwischen 0 und 1 heraus.

**Was beim Steilerstellen passiert.** Die Spitze einer gleich langen Leiter liegt immer im Abstand c vom Fuß. Halte in Gedanken den Fuß fest und drehe die Leiter steiler, wie einen Uhrzeiger: Die Spitze wandert auf einem Kreisbogen nach oben. Die Höhe wächst, und die Spitze liegt waagrecht immer näher am Fuß. Soll sie an der Wand anliegen, muss der Fuß also näher an der Wand stehen.`,
    zh: `**各边的名称。** 梯子对着直角，是[[hypotenuse|斜边]] c。从地面上的角 α 看，高度 h 是[[gegenkathete|对边]]，距离 x 是[[ankathete|邻边]]。

**为什么这个比只由角度决定。** 取两架长度不同、倾角 α 相同的梯子。两个三角形都有一个直角和一个角 α。由于内角和是 180°，第三个角也相等。所以两个三角形[[aehnlich|相似]]：一个是另一个的放大。按系数 k 放大时，h、x 和 c 都变成原来的 k 倍，在 h ÷ c 和 x ÷ c 中这个系数约掉了。因此每个角 α 只对应一个 h ÷ c 的值，即 sin α，也只对应一个 x ÷ c 的值，即 cos α。所以不管梯子多长，一个计算器就够了。

**为什么 sin 30° = 0.5。** 把 α = 30° 的三角形沿地面翻折。原图形和它的镜像合成一个大三角形。梯子顶端和它的镜像点处的角都是 60°，梯子底端处的角是 30° + 30° = 60°。所以大三角形是等边三角形，边长为 c。它靠墙的那条边长 2 · h。因此 2 · h = c，即 h ÷ c = 0.5。

这时梯子顶端处的角是 60°。从那里看，h 是邻边。所以 cos 60° = 0.5 也成立。

**为什么这些值在 0 和 1 之间。** 斜边是最长的边。对于锐角，用较短的边除以它，结果总在 0 和 1 之间。

**梯子变陡时会怎样。** 长度不变的梯子，顶端到底端的距离总是 c。设想固定底端，像钟表指针那样把梯子转得更陡：顶端沿一段圆弧向上移动。高度增加，顶端与底端的水平距离越来越小。要让顶端仍靠在墙上，底端就必须离墙更近。`,
    en: `**The names of the sides.** The ladder lies opposite the right angle; it is the [[hypotenuse]] c. Seen from the angle α on the ground, the height h is the [[gegenkathete|opposite side]] and the distance x is the [[ankathete|adjacent side]].

**Why the ratio depends only on the angle.** Take two ladders of different length but with the same angle α. Both triangles have a right angle and the angle α. Since the angles add up to 180°, the third angle is equal too. So the triangles are [[aehnlich|similar]]: one is an enlargement of the other. Enlarging by the factor k makes h, x and c all k times as long, and the factor cancels out of h ÷ c and x ÷ c. So every angle α has exactly one value h ÷ c, namely sin α, and exactly one value x ÷ c, namely cos α. That is why one calculator serves ladders of every length.

**Why sin 30° = 0.5.** Reflect the triangle with α = 30° in the ground. The mirror image and the original together form a big triangle. At the top of the ladder and at its mirror image the angles are 60°, and at the foot of the ladder the angle is 30° + 30° = 60°. So the big triangle is equilateral with side c. Its side along the wall is 2 · h long. Hence 2 · h = c, so h ÷ c = 0.5.

At the top of the ladder the angle is then 60°. Seen from there, h is the adjacent side. That is why cos 60° = 0.5 as well.

**Why the values lie between 0 and 1.** The hypotenuse is the longest side. Dividing a shorter side by it always gives, for an acute angle, a number between 0 and 1.

**What happens when the ladder gets steeper.** The top of a ladder of fixed length is always at the distance c from its foot. Imagine holding the foot still and turning the ladder steeper, like the hand of a clock: the top moves upwards along an arc. The height grows, and the top gets horizontally closer and closer to the foot. So for the top to rest against the wall, the foot must stand closer to the wall.`
  },
  formula: {
    intro: {
      de: 'Stellt man die Definitionen von Sinus und Kosinus nach den gesuchten Längen um, erhält man für die Leiter:',
      zh: '把正弦和余弦的定义变形，解出要求的长度，对梯子就有：',
      en: 'Rearranging the definitions of sine and cosine for the unknown lengths gives, for the ladder:'
    },
    eq: 'h = c · sin α    x = c · cos α    h² + x² = c²',
    read: {
      de: 'h ist c mal Sinus Alpha. x ist c mal Kosinus Alpha. h Quadrat plus x Quadrat ist c Quadrat.',
      zh: 'h 等于 c 乘以正弦阿尔法。x 等于 c 乘以余弦阿尔法。h 平方加 x 平方等于 c 平方。',
      en: 'h is c times sine alpha. x is c times cosine alpha. h squared plus x squared equals c squared.'
    },
    symbols: [
      ['c', { de: 'Länge der Leiter, die Hypotenuse (m)', zh: '梯子长度，即斜边（m）', en: 'length of the ladder, the hypotenuse (m)' }],
      ['α', { de: 'Winkel zwischen Leiter und Boden (°)', zh: '梯子与地面的夹角（°）', en: 'angle between ladder and ground (°)' }],
      ['h', { de: 'Höhe der Leiterspitze an der Wand (m)', zh: '梯子顶端在墙上的高度（m）', en: 'height of the top of the ladder on the wall (m)' }],
      ['x', { de: 'Abstand des Leiterfußes von der Wand (m)', zh: '梯子底端到墙的距离（m）', en: 'distance of the foot of the ladder from the wall (m)' }]
    ],
    example: {
      de: `**Leiter mit c = 6,5 m und α = 70°:**

h = 6,5 m · sin 70° ≈ 6,11 m.

x = 6,5 m · cos 70° ≈ 2,22 m.

Probe mit dem [[satz_des_pythagoras|Satz des Pythagoras]]: 6,11² + 2,22² ergibt ungefähr 6,5². Kleine Abweichungen kommen vom Runden.`,
      zh: `**梯子 c = 6.5 m，α = 70°：**

h = 6.5 m · sin 70° ≈ 6.11 m。

x = 6.5 m · cos 70° ≈ 2.22 m。

用[[satz_des_pythagoras|勾股定理]]检验：6.11² + 2.22² 约等于 6.5²。微小的差别来自四舍五入。`,
      en: `**Ladder with c = 6.5 m and α = 70°:**

h = 6.5 m · sin 70° ≈ 6.11 m.

x = 6.5 m · cos 70° ≈ 2.22 m.

Check with [[satz_des_pythagoras|Pythagoras’ theorem]]: 6.11² + 2.22² gives about 6.5². Small differences come from rounding.`
    },
    deeper: {
      de: `**Rückwärts rechnen.** Wie lang muss die Leiter für 6 m Höhe bei 75° mindestens sein? c = h : sin α = 6 m : sin 75° ≈ 6,21 m. Am Regler mit seinen Schritten von 0,5 m ist also 6,5 m die kürzeste passende Länge.

Und welche Winkel erlauben bei c = 5 m einen Abstand zwischen 1 m und 1,5 m? Aus cos α = x : c folgt mit der Taste cos⁻¹ des Taschenrechners: für x = 1,5 m ist α ≈ 72,5°, für x = 1 m ist α ≈ 78,5°. Dazwischen liegt von den Reglerwerten nur 75°.`,
      zh: `**反过来算。** 要在 75° 时达到 6 m 高，梯子至少要多长？c = h ÷ sin α = 6 m ÷ sin 75° ≈ 6.21 m。滑块每格 0.5 m，所以最短的合适长度是 6.5 m。

当 c = 5 m 时，哪些角度能使距离在 1 m 和 1.5 m 之间？由 cos α = x ÷ c，用计算器的 cos⁻¹ 键可得：x = 1.5 m 时 α ≈ 72.5°，x = 1 m 时 α ≈ 78.5°。滑块可取的值中，只有 75° 落在这个范围内。`,
      en: `**Calculating backwards.** How long must the ladder be at least to reach 6 m at 75°? c = h ÷ sin α = 6 m ÷ sin 75° ≈ 6.21 m. With the slider’s steps of 0.5 m, 6.5 m is therefore the shortest suitable length.

And which angles give a distance between 1 m and 1.5 m for c = 5 m? From cos α = x ÷ c, using the cos⁻¹ key of the calculator: for x = 1.5 m, α ≈ 72.5°; for x = 1 m, α ≈ 78.5°. Of the slider values only 75° lies in between.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Winkel, doppelte Höhe.“', zh: '“角度加倍，高度也加倍。”', en: '"Twice the angle, twice the height."' },
      fix: {
        de: 'Der Sinus wächst nicht proportional zum Winkel. Bei c = 6 m reicht die Leiter bei 30° bis 3 m, bei 60° aber nur bis 5,2 m und nicht bis 6 m.',
        zh: '正弦并不与角度成正比。c = 6 m 时，30° 能够到 3 m，60° 却只能到 5.2 m，而不是 6 m。',
        en: 'The sine is not proportional to the angle. With c = 6 m the ladder reaches 3 m at 30°, but only 5.2 m at 60°, not 6 m.'
      }
    },
    {
      claim: { de: '„Die Gegenkathete ist immer die Höhe an der Wand.“', zh: '“对边永远是墙上的高度。”', en: '"The opposite side is always the height on the wall."' },
      fix: {
        de: 'Gegenkathete und Ankathete hängen davon ab, welchen Winkel du betrachtest. Für α am Boden ist h die Gegenkathete. Für den Winkel oben zwischen Leiter und Wand ist es x.',
        zh: '哪条是对边、哪条是邻边，取决于你看的是哪个角。对地面上的角 α，对边是 h；对顶端梯子与墙之间的角，对边是 x。',
        en: 'Which side is opposite and which adjacent depends on the angle you look at. For α on the ground, h is the opposite side. For the angle at the top between ladder and wall, it is x.'
      }
    },
    {
      claim: { de: '„Eine 6-m-Leiter reicht 6 m hoch.“', zh: '“6 m 的梯子能够到 6 m 高。”', en: '"A 6 m ladder reaches 6 m high."' },
      fix: {
        de: 'Sie steht schräg, und sin α ist für jeden Winkel unter 90° kleiner als 1. Darum bleibt h kleiner als c. Beim sicheren Winkel von 75° sind es 5,8 m.',
        zh: '梯子是斜放的，而小于 90° 的角，sin α 都小于 1。所以 h 总小于 c。在 75° 的安全角度下是 5.8 m。',
        en: 'It stands at a slant, and sin α is less than 1 for every angle below 90°. So h stays smaller than c. At the safe angle of 75° it is 5.8 m.'
      }
    }
  ],
  life: {
    de: `**Leitern:** Beim Aufstellen achtet man auf den Winkel. Zu flach kann der Fuß wegrutschen, zu steil kann die Leiter nach hinten kippen. Die Lektion rechnet mit dem sicheren Bereich von 65° bis 75°.

**Dächer:** Ist ein gerader Dachsparren 5 m lang und 30° gegen die Waagrechte geneigt, liegt sein oberes Ende 5 m · sin 30° = 2,5 m höher als sein unteres.

**Straßen und Rampen:** Wer die Länge einer geraden Rampe und ihren Neigungswinkel kennt, berechnet den Höhengewinn mit dem Sinus und die waagrechte Strecke mit dem Kosinus.

Bisher brauchtest du immer einen rechten Winkel. Wie man Längen in Dreiecken ohne rechten Winkel findet, zeigt die nächste Lektion **Der Sinussatz: Peilung zum Leuchtturm**.`,
    zh: `**梯子：** 架梯子时要注意角度。太平缓，底端可能滑开；太陡，梯子可能向后翻倒。本课按 65° 到 75° 的安全范围计算。

**屋顶：** 一根 5 m 长的直椽条与水平面成 30°，它的上端就比下端高 5 m · sin 30° = 2.5 m。

**道路和坡道：** 知道直坡道的长度和倾斜角，就能用正弦算出升高了多少，用余弦算出水平方向走了多远。

到目前为止都需要有一个直角。没有直角的三角形怎样求长度，下一课**正弦定理：观测灯塔**会讲到。`,
    en: `**Ladders:** the angle matters when you set one up. Too flat, and the foot can slide away; too steep, and the ladder can tip over backwards. The lesson works with the safe range of 65° to 75°.

**Roofs:** if a straight rafter is 5 m long and inclined at 30° to the horizontal, its upper end lies 5 m · sin 30° = 2.5 m higher than its lower end.

**Roads and ramps:** if you know the length of a straight ramp and its angle of slope, you get the height gained with the sine and the horizontal distance with the cosine.

So far you always needed a right angle. How to find lengths in triangles without one is shown in the next lesson, **The law of sines: sighting a lighthouse**.`
  },
  quiz: [
    {
      q: { de: 'Eine 8 m lange Leiter steht unter 30° zum ebenen Boden an einer senkrechten Wand. Wie hoch reicht sie?', zh: '一架 8 m 长的梯子在水平地面上与地面成 30°，靠在竖直的墙上。它够到多高？', en: 'A ladder 8 m long stands at 30° to level ground against a vertical wall. How high does it reach?' },
      options: [
        { de: '4 m', zh: '4 m', en: '4 m' },
        { de: 'etwa 6,93 m', zh: '约 6.93 m', en: 'about 6.93 m' },
        { de: '8 m', zh: '8 m', en: '8 m' }
      ],
      answer: 0,
      explain: { de: 'h = 8 m · sin 30° = 8 m · 0,5 = 4 m. Etwa 6,93 m ist der Abstand zur Wand, 8 m · cos 30°.', zh: 'h = 8 m · sin 30° = 8 m · 0.5 = 4 m。约 6.93 m 是到墙的距离，即 8 m · cos 30°。', en: 'h = 8 m · sin 30° = 8 m · 0.5 = 4 m. About 6.93 m is the distance from the wall, 8 m · cos 30°.' }
    },
    {
      q: { de: 'Eine 5 m lange Leiter lehnt an einer senkrechten Wand, ihr Fuß steht auf ebenem Boden 2,5 m von der Wand entfernt. Wie groß ist der Winkel α zum Boden?', zh: '一架 5 m 长的梯子靠在竖直的墙上，底端在水平地面上，离墙 2.5 m。它与地面的夹角 α 是多少？', en: 'A ladder 5 m long leans against a vertical wall, its foot on level ground 2.5 m from the wall. What is the angle α to the ground?' },
      options: [
        { de: '60°', zh: '60°', en: '60°' },
        { de: '30°', zh: '30°', en: '30°' },
        { de: '45°', zh: '45°', en: '45°' }
      ],
      answer: 0,
      explain: { de: 'cos α = x : c = 2,5 : 5 = 0,5. Zu diesem Wert gehört α = 60°.', zh: 'cos α = x ÷ c = 2.5 ÷ 5 = 0.5。对应的角是 α = 60°。', en: 'cos α = x ÷ c = 2.5 ÷ 5 = 0.5. The angle for this value is α = 60°.' }
    },
    {
      q: { de: 'Oben bildet die Leiter mit der senkrechten Wand den Winkel β. Welche Länge ergibt c · sin β bei jedem solchen Winkel β?', zh: '梯子顶端与竖直墙面的夹角为 β。对任意这样的角 β，c · sin β 都等于哪个长度？', en: 'At the top the ladder makes the angle β with the vertical wall. Which length is given by c · sin β for every such angle β?' },
      options: [
        { de: 'der Abstand x des Fußes von der Wand', zh: '底端到墙的距离 x', en: 'the distance x of the foot from the wall' },
        { de: 'die Höhe h an der Wand', zh: '墙上的高度 h', en: 'the height h on the wall' },
        { de: 'die Leiterlänge c', zh: '梯子长度 c', en: 'the length c of the ladder' }
      ],
      answer: 0,
      explain: { de: 'Von β aus gesehen liegt x gegenüber, also ist sin β = x : c. Die Höhe h ist die Ankathete von β und damit c · cos β.', zh: '从角 β 看，x 是对边，所以 sin β = x ÷ c。高度 h 是 β 的邻边，即 c · cos β。', en: 'Seen from β, x is the opposite side, so sin β = x ÷ c. The height h is the adjacent side of β and therefore c · cos β.' }
    }
  ],
  ledger: [
    { v: 5.2, calc: () => 6 * Math.sin(60 * Math.PI / 180), note: 'h for 6 m, 60°' },
    { v: 3, calc: () => 6 * Math.cos(60 * Math.PI / 180), note: 'x for 6 m, 60°' },
    { v: 3, calc: () => 6 * Math.sin(30 * Math.PI / 180), note: 'h for 6 m, 30°' },
    { v: 5.8, calc: () => 6 * Math.sin(75 * Math.PI / 180), note: 'h for 6 m, 75°' },
    { v: 6.11, calc: () => 6.5 * Math.sin(70 * Math.PI / 180), note: 'h for 6.5 m, 70°' },
    { v: 4.7, calc: () => 5 * Math.sin(70 * Math.PI / 180), note: 'h 5 m 70°' },
    { v: 1.71, calc: () => 5 * Math.cos(70 * Math.PI / 180), note: 'x 5 m 70°' },
    { v: 4.83, calc: () => 5 * Math.sin(75 * Math.PI / 180), note: 'h 5 m 75°' },
    { v: 1.29, calc: () => 5 * Math.cos(75 * Math.PI / 180), note: 'x 5 m 75°' },
    { v: 4.92, calc: () => 5 * Math.sin(80 * Math.PI / 180), note: 'h 5 m 80°' },
    { v: 0.87, calc: () => 5 * Math.cos(80 * Math.PI / 180), note: 'x 5 m 80°' },
    { v: 2.22, calc: () => 6.5 * Math.cos(70 * Math.PI / 180), note: 'x for 6.5 m, 70°' },
    { v: 6.21, calc: () => 6 / Math.sin(75 * Math.PI / 180), note: 'minimum length for 6 m at 75°' },
    { v: 72.5, calc: () => Math.acos(1.5 / 5) * 180 / Math.PI, note: 'angle for x = 1.5 m' },
    { v: 78.5, calc: () => Math.acos(1 / 5) * 180 / Math.PI, note: 'angle for x = 1 m' },
    { v: 2.5, calc: () => 5 * Math.sin(30 * Math.PI / 180), note: 'rafter' },
    { v: 4, calc: () => 8 * Math.sin(30 * Math.PI / 180), note: 'quiz 1' },
    { v: 6.93, calc: () => 8 * Math.cos(30 * Math.PI / 180), note: 'quiz 1 distance' },
    { v: 60, calc: () => Math.acos(2.5 / 5) * 180 / Math.PI, note: 'quiz 2' }
  ]
});
