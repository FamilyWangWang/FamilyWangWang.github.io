/* S-D07 · Wissen: Chladni-Figuren / 克拉德尼图形 / Chladni figures */
Lab.deep({
  id: 'S-D07',
  lead: {
    de: 'Eine eingespannte Membran kann nicht beliebig regelmäßig schwingen, sondern nur in bestimmten Mustern mit jeweils fester Frequenz: ihren [[eigenschwingung|Eigenschwingungen]]. Die Stellen, die dabei in Ruhe bleiben, heißen [[knotenlinie|Knotenlinien]] – und Sand macht sie sichtbar.',
    zh: '边缘固定的薄膜要做有规律的振动，不能随心所欲，只能按某些特定的图样进行，每种图样都有固定的频率：这就是它的[[eigenschwingung|本征振动]]。其中始终静止的地方叫做[[knotenlinie]]——撒上沙子就能看见它们。',
    en: 'A clamped membrane cannot vibrate regularly in just any way, but only in certain patterns, each with its own fixed frequency: its [[eigenschwingung|natural modes]]. The places that stay at rest are called [[knotenlinie|nodal lines]] – and sand makes them visible.'
  },
  seen: {
    de: `Vor dir lag eine quadratische Membran in einem festen Rahmen, in Zeitlupe schwingend. Der helle Sand lag dort, wo sie sich nicht oder fast nicht bewegt. Am Anfang war es die Eigenschwingung (1, 2): **158 Hz**, eine gerade Knotenlinie quer durch die Mitte.

Dann hast du mit den Reglern **m** und **n** (Bäuche in x- und in y-Richtung) eine Eigenschwingung mit sechs gleich großen Feldern gesucht: (2, 3) oder (3, 2), beide mit **255 Hz** und 3 Knotenlinien im Innern.

Du hast vorhergesagt, wo nach (1, 1) mit 100 Hz die nächsthöhere Frequenz liegt, und es geprüft: (1, 2) und (2, 1) haben beide **158 Hz**, aber verschiedene Muster. Einige Werte zum Vergleich:

<table><tr><th>(m, n)</th><th>f</th><th>Knotenlinien innen</th></tr><tr><td>(1, 1)</td><td>100 Hz</td><td>0</td></tr><tr><td>(1, 2), (2, 1)</td><td>158 Hz</td><td>1</td></tr><tr><td>(2, 2)</td><td>200 Hz</td><td>2</td></tr><tr><td>(1, 3), (3, 1)</td><td>224 Hz</td><td>2</td></tr><tr><td>(2, 3), (3, 2)</td><td>255 Hz</td><td>3</td></tr></table>

Zuletzt hast du (1, 3) mit (3, 1) überlagert, beide bei **224 Hz**. „minus“ ergab ein X aus den beiden Diagonalen, „plus“ eine geschlossene, fast kreisförmige Linie um die Mitte. Von den geraden Linien der einzelnen Muster war nichts mehr zu sehen.`,
    zh: `你面前是一块绷在固定框架里的正方形薄膜，以慢动作振动。浅色的沙子位于薄膜不动或几乎不动的地方。一开始是本征振动 (1, 2)：**158 Hz**，中间横着一条直的节线。

然后你用滑块 **m** 和 **n**（x 方向和 y 方向的波腹数）寻找能分出六个相等区域的本征振动：(2, 3) 或 (3, 2)，两者都是 **255 Hz**，内部有 3 条节线。

你预测了比 100 Hz 的 (1, 1) 更高的下一个频率在哪里，并进行了验证：(1, 2) 和 (2, 1) 都是 **158 Hz**，图样却不同。下面是一些可供比较的数值：

<table><tr><th>(m, n)</th><th>f</th><th>内部节线数</th></tr><tr><td>(1, 1)</td><td>100 Hz</td><td>0</td></tr><tr><td>(1, 2)、(2, 1)</td><td>158 Hz</td><td>1</td></tr><tr><td>(2, 2)</td><td>200 Hz</td><td>2</td></tr><tr><td>(1, 3)、(3, 1)</td><td>224 Hz</td><td>2</td></tr><tr><td>(2, 3)、(3, 2)</td><td>255 Hz</td><td>3</td></tr></table>

最后你把 (1, 3) 和 (3, 1) 叠加起来，两者都是 **224 Hz**。“相减”得到两条对角线组成的 X，“相加”得到一条围绕中心、近似圆形的闭合曲线。单个图样中的直节线完全看不到了。`,
    en: `In front of you lay a square membrane in a fixed frame, vibrating in slow motion. The light sand lay where it moves not at all or hardly at all. At the start it was the mode (1, 2): **158 Hz**, one straight nodal line across the middle.

Then you used the sliders **m** and **n** (antinodes along x and along y) to find a mode with six equal fields: (2, 3) or (3, 2), both at **255 Hz** with 3 nodal lines inside.

You predicted where the next frequency above (1, 1) at 100 Hz lies, and checked it: (1, 2) and (2, 1) both have **158 Hz**, but different patterns. Some values to compare:

<table><tr><th>(m, n)</th><th>f</th><th>nodal lines inside</th></tr><tr><td>(1, 1)</td><td>100 Hz</td><td>0</td></tr><tr><td>(1, 2), (2, 1)</td><td>158 Hz</td><td>1</td></tr><tr><td>(2, 2)</td><td>200 Hz</td><td>2</td></tr><tr><td>(1, 3), (3, 1)</td><td>224 Hz</td><td>2</td></tr><tr><td>(2, 3), (3, 2)</td><td>255 Hz</td><td>3</td></tr></table>

Finally you superposed (1, 3) and (3, 1), both at **224 Hz**. "minus" gave an X made of the two diagonals, "plus" a closed, almost circular line around the middle. Nothing was left of the straight lines of the single patterns.`
  },
  why: {
    de: `Stößt man die Membran an einer Stelle an, läuft eine [[stehende_welle|Welle]] nicht einfach davon: Sie läuft bis zum Rand, wird dort reflektiert, kommt zurück und überlagert sich mit sich selbst. Nur wenn die Wellenlänge zum Rahmen passt, entsteht ein bleibendes Muster, eine stehende Welle. Am Rand muss die Auslenkung immer null sein. Darum passen in jeder Richtung nur **ganze halbe Wellenlängen** zwischen die Ränder: m Stück nebeneinander in x-Richtung, n Stück in y-Richtung.

Jede halbe Welle ist ein [[schwingungsbauch]]. Zwischen zwei Nachbarn liegt eine Knotenlinie, und die beiden Seiten bewegen sich immer entgegengesetzt: Geht das eine Feld nach oben, geht das andere nach unten. So ergeben sich m − 1 Linien in der einen und n − 1 Linien in der anderen Richtung. Es ist wie bei der Saite, nur in zwei Richtungen zugleich.

Je mehr halbe Wellen hineinpassen, desto kürzer sind die Wellen und desto höher ist die [[frequenz]]. Bei der Saite bringt das 2-, 3-, 4-fache des Grundtons. Bei der Membran wirken beide Richtungen **gemeinsam**, und zwar wie die Seiten im Satz des Pythagoras. Deshalb steht in der Formel eine Wurzel, und die Frequenzen sind meist keine ganzzahligen Vielfachen.

**Zum Sand:** Wo die Membran heftig auf und ab schwingt, werden die Körner hochgeschleudert und landen irgendwo anders. Auf einer Knotenlinie bleibt ein Korn liegen. Nach und nach sammelt sich dort der Sand – so wie sich in einem Raum mit vielen unruhigen Stühlen am Ende alle auf den wenigen ruhigen Plätzen wiederfinden.

**Zur Überlagerung:** Beim Quadrat haben (m, n) und (n, m) dieselbe Frequenz. Schwingen beide gleichzeitig, addieren sich an jeder Stelle die Auslenkungen: bei „plus“ starten beide Muster im Gleichtakt, bei „minus“ ist das zweite umgedreht (Gegentakt). Wo die eine gerade so weit nach oben will wie die andere nach unten, herrscht immer Ruhe: Dort liegt eine neue Knotenlinie. Wo die alte Linie des einen Musters verlief, bewegt das andere Muster die Membran meist trotzdem – darum verschwindet sie.`,
    zh: `在薄膜上某处敲一下，[[stehende_welle|波]]并不会就此跑掉：它传到边缘，在那里反射回来，再和自己叠加。只有当波长与框架相匹配时，才会形成持久的图样，即驻波。边缘处的位移必须始终为零。因此在每个方向上，两边之间只能放下**整数个半波长**：x 方向并排 m 个，y 方向 n 个。

每个半波就是一个[[schwingungsbauch]]。相邻两个之间有一条节线，两侧总是反向运动：一个区域向上时，另一个向下。于是一个方向上有 m − 1 条线，另一个方向上有 n − 1 条线。这和琴弦一样，只是两个方向同时进行。

能放下的半波越多，波长就越短，[[frequenz]]就越高。对琴弦来说，得到的是基音的 2 倍、3 倍、4 倍。对薄膜来说，两个方向是**共同**起作用的，就像勾股定理中的两条边。所以公式里有根号，这些频率大多不是整数倍。

**关于沙子：** 在薄膜剧烈上下振动的地方，沙粒被抛起，落到别处。落在节线上的沙粒则停住不动。沙子就这样逐渐聚集到那里——就像屋子里很多椅子都在摇晃，大家最后都会坐到少数几把稳当的椅子上。

**关于叠加：** 对正方形来说，(m, n) 和 (n, m) 的频率相同。两者同时振动时，每一点的位移相加：“相加”时两个图样同相，“相减”时第二个图样上下颠倒（反相）。如果某处一个要向上多少、另一个恰好要向下多少，那里就永远静止：这就是一条新的节线。在某个图样原来的节线上，另一个图样通常仍使薄膜运动——所以原来的线消失了。`,
    en: `If you tap the membrane somewhere, a [[stehende_welle|wave]] does not simply run away: it travels to the edge, is reflected there, comes back and overlaps with itself. Only if the wavelength fits the frame does a lasting pattern form, a standing wave. At the edge the displacement must always be zero. So in each direction only **whole half wavelengths** fit between the edges: m of them side by side along x, n along y.

Each half wave is an [[schwingungsbauch|antinode]]. Between two neighbours lies a nodal line, and the two sides always move in opposite directions: when one field goes up, the other goes down. This gives m − 1 lines in one direction and n − 1 lines in the other. It is like a string, only in two directions at once.

The more half waves fit in, the shorter the waves and the higher the [[frequenz]]. On a string this gives 2, 3, 4 times the fundamental. On a membrane both directions act **together**, like the sides in Pythagoras' theorem. That is why the formula has a square root, and the frequencies are mostly not whole-number multiples.

**About the sand:** where the membrane swings strongly up and down, the grains are flung up and land somewhere else. On a nodal line a grain stays put. Little by little the sand gathers there – just as in a room full of shaking chairs everyone ends up on the few steady ones.

**About superposition:** for a square, (m, n) and (n, m) have the same frequency. If both vibrate at once, the displacements add at every point: with "plus" the two patterns swing in phase, with "minus" the second one is turned upside down (in antiphase). Where one wants to go up exactly as far as the other wants to go down, there is always rest: a new nodal line. Where the old line of one pattern ran, the other pattern usually still moves the membrane – so the line disappears.`
  },
  formula: {
    intro: {
      de: 'Die quadratische Membran im Labor hat den Grundton 100 Hz. Die Frequenz ihrer Eigenschwingung (m, n) hängt dann nur noch von m und n ab:',
      zh: '对于实验中这块基频为 100 Hz 的正方形薄膜，本征振动 (m, n) 的频率只取决于 m 和 n：',
      en: 'For the square membrane in the lab, with a fundamental of 100 Hz, the frequency of mode (m, n) depends only on m and n:'
    },
    eq: 'f = 100 Hz · √((m² + n²) / 2)',
    read: {
      de: 'f gleich 100 Hertz mal Wurzel aus: m Quadrat plus n Quadrat, durch 2.',
      zh: 'f 等于 100 赫兹乘以根号下（m 的平方加 n 的平方，再除以 2）。',
      en: 'f equals 100 hertz times the square root of: m squared plus n squared, over 2.'
    },
    symbols: [
      ['f', { de: 'Frequenz der Eigenschwingung in Hertz (Hz)', zh: '本征振动的频率，单位赫兹（Hz）', en: 'frequency of the mode in hertz (Hz)' }],
      ['m', { de: 'Zahl der Bäuche in x-Richtung (1, 2, 3 …), ohne Einheit', zh: 'x 方向的波腹数（1、2、3……），无单位', en: 'number of antinodes along x (1, 2, 3 …), no unit' }],
      ['n', { de: 'Zahl der Bäuche in y-Richtung (1, 2, 3 …), ohne Einheit', zh: 'y 方向的波腹数（1、2、3……），无单位', en: 'number of antinodes along y (1, 2, 3 …), no unit' }]
    ],
    example: {
      de: `Das Sechs-Felder-Muster (2, 3): m² + n² = 4 + 9 = 13. Geteilt durch 2 ergibt 6,5. Die Wurzel daraus ist etwa 2,55. Also f = 100 Hz · 2,55 = **255 Hz**, wie im Labor.

Die nächste Eigenschwingung über dem Grundton, (1, 2): (1 + 4) / 2 = 2,5 und √2,5 ≈ 1,58, also **158 Hz**. Das ist das 1,58-fache des Grundtons, nicht das Doppelte.`,
      zh: `六个区域的图样 (2, 3)：m² + n² = 4 + 9 = 13。除以 2 得 6.5。开平方约为 2.55。所以 f = 100 Hz · 2.55 = **255 Hz**，与实验一致。

比基音高的下一个本征振动 (1, 2)：(1 + 4) / 2 = 2.5，√2.5 ≈ 1.58，即 **158 Hz**。它是基音的 1.58 倍，而不是两倍。`,
      en: `The six-field pattern (2, 3): m² + n² = 4 + 9 = 13. Divided by 2 gives 6.5. Its square root is about 2.55. So f = 100 Hz · 2.55 = **255 Hz**, as in the lab.

The next mode above the fundamental, (1, 2): (1 + 4) / 2 = 2.5 and √2.5 ≈ 1.58, so **158 Hz**. That is 1.58 times the fundamental, not double.`
    },
    deeper: {
      de: `**Woher die Wurzel kommt:** Die Auslenkung der Eigenschwingung ist u(x, y, t) = A · sin(mπx/a) · sin(nπy/a) · cos(2πft), mit der Seitenlänge a. Für jedes ganze m und n ist u an allen vier Rändern null. Setzt man dies in die Wellengleichung der Membran ein, folgt f = (c / (2a)) · √(m² + n²). Dabei ist c die Wellengeschwindigkeit auf der Membran: Sie wächst mit der Spannung und sinkt mit der Masse je Fläche. Straffer spannen macht also alle Töne höher, ändert aber ihre Verhältnisse nicht.

**Warum „plus“ fast einen Kreis ergibt:** Für (1, 3) + (3, 1) und a = 1 lässt sich die Summe umformen. Null ist sie im Innern genau dort, wo cos²(πx) + cos²(πy) = 1/2 gilt. Für „minus“ lautet die Bedingung cos²(πx) = cos²(πy), also y = x oder y = 1 − x: die beiden Diagonalen.`,
      zh: `**根号从哪里来：** 本征振动的位移是 u(x, y, t) = A · sin(mπx/a) · sin(nπy/a) · cos(2πft)，a 为边长。对任意整数 m、n，u 在四条边上都为零。把它代入薄膜的波动方程，得到 f = (c / (2a)) · √(m² + n²)。其中 c 是薄膜上的波速：张力越大它越大，单位面积质量越大它越小。所以绷得更紧会使所有音都变高，但不改变它们之间的比值。

**为什么“相加”几乎是一个圆：** 对 (1, 3) + (3, 1) 且 a = 1，可以把和式变形。它在内部为零的地方恰好满足 cos²(πx) + cos²(πy) = 1/2。“相减”的条件则是 cos²(πx) = cos²(πy)，即 y = x 或 y = 1 − x：正是两条对角线。`,
      en: `**Where the square root comes from:** the displacement of a mode is u(x, y, t) = A · sin(mπx/a) · sin(nπy/a) · cos(2πft), with side length a. For any whole m and n, u is zero on all four edges. Putting this into the wave equation of the membrane gives f = (c / (2a)) · √(m² + n²). Here c is the wave speed on the membrane: it grows with the tension and falls with the mass per area. So stretching it tighter raises all the notes but does not change their ratios.

**Why "plus" gives almost a circle:** for (1, 3) + (3, 1) and a = 1 the sum can be rewritten. Inside, it is zero exactly where cos²(πx) + cos²(πy) = 1/2. For "minus" the condition is cos²(πx) = cos²(πy), so y = x or y = 1 − x: the two diagonals.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Obertöne sind immer das Doppelte, Dreifache, Vierfache des Grundtons.“', zh: '“泛音总是基音的两倍、三倍、四倍。”', en: '"Overtones are always two, three, four times the fundamental."' },
      fix: {
        de: 'Das gilt für die ideale Saite und für die offene Pfeife. Die quadratische Membran hat 100, 158, 200, 224, 255 Hz. Manche Frequenz ist zufällig ein Vielfaches, wie 200 Hz bei (2, 2), die meisten aber nicht.',
        zh: '这对理想的弦和两端开口的管子成立。正方形薄膜的频率是 100、158、200、224、255 Hz。个别频率恰好是整数倍，比如 (2, 2) 的 200 Hz，大多数则不是。',
        en: 'That is true for the ideal string and the open pipe. The square membrane has 100, 158, 200, 224, 255 Hz. Some frequency happens to be a multiple, like 200 Hz for (2, 2), but most are not.'
      }
    },
    {
      claim: { de: '„Die Knotenlinien ziehen den Sand an.“', zh: '“节线把沙子吸过去。”', en: '"The nodal lines attract the sand."' },
      fix: {
        de: 'Es gibt keine anziehende Kraft. Der Sand wird überall dort weggeschleudert, wo die Membran stark genug schwingt. Liegen bleibt er nur, wo es ruhig ist.',
        zh: '并没有什么吸引力。凡是薄膜振动足够强烈的地方，沙子都会被抛开；只有在平静的地方它才能停住。',
        en: 'There is no attracting force. The sand is thrown off wherever the membrane vibrates strongly enough. It can only stay where things are calm.'
      }
    },
    {
      claim: { de: '„Bei zwei gleichzeitigen Schwingungen sieht man einfach beide Linienmuster übereinander.“', zh: '“两个振动同时进行时，只是看到两组节线叠在一起。”', en: '"With two vibrations at once you simply see both line patterns on top of each other."' },
      fix: {
        de: 'Addiert werden die Auslenkungen, nicht die Linien. In Ruhe bleibt eine Stelle nur, wenn die **Summe** dort zu jeder Zeit null ist. Darum entstehen bei (1, 3) und (3, 1) Diagonalen oder eine geschlossene Linie.',
        zh: '相加的是位移，而不是线。只有当某处的**和**在任何时刻都为零时，那里才静止。所以 (1, 3) 和 (3, 1) 会形成对角线或一条闭合曲线。',
        en: 'It is the displacements that add, not the lines. A point stays at rest only if the **sum** there is zero at all times. That is why (1, 3) and (3, 1) give diagonals or a closed line.'
      }
    },
    {
      claim: { de: '„Eine Metallplatte schwingt genauso wie eine Membran.“', zh: '“金属板的振动和薄膜完全一样。”', en: '"A metal plate vibrates just like a membrane."' },
      fix: {
        de: 'Eine Membran wird erst durch die Spannung am Rahmen schwingfähig. Eine Platte ist von sich aus steif und wehrt sich gegen das Verbiegen. Darum hat sie andere Frequenzen: Liegt eine quadratische Platte ringsum drehbar gelagert auf, wachsen sie mit m² + n² **ohne** Wurzel, (2, 2) hat dann das Vierfache des Grundtons statt das Doppelte.',
        zh: '薄膜靠框架施加的张力才能振动。金属板本身就有刚度，会抵抗弯曲。因此它的频率不同：如果一块正方形板四边简支（边缘不能上下移动，但可以自由转动），频率就随 m² + n² 增大，**没有**根号，(2, 2) 是基频的四倍，而不是两倍。',
        en: 'A membrane can vibrate only because the frame keeps it under tension. A plate is stiff in itself and resists bending. So it has different frequencies: if a square plate is simply supported all round (edges held but free to tilt), they grow with m² + n² **without** a square root, and (2, 2) is four times the fundamental instead of double.'
      }
    }
  ],
  life: {
    de: `**Chladnis Versuch:** 1787 veröffentlichte Ernst Chladni seine Klangfiguren. Er streute Sand nicht auf Membranen, sondern auf dünne Platten aus Glas und Metall und strich ihren Rand mit einem Geigenbogen an. Seine Figuren sehen deshalb meist anders aus als unsere geraden Gitter, das Prinzip ist aber dasselbe: Sand zeigt, wo nichts schwingt.

**Geigenbau:** Manche Geigenbauer streuen feine Späne auf die noch nicht eingebaute Decke und den Boden, regen die Holzplatten mit einem Lautsprecher an und schnitzen nach, bis die Muster stimmen.

**Trommeln:** Ein Trommelfell ist rund, seine Obertöne passen ebenfalls nicht ganzzahlig zum Grundton. Bei der Pauke verschieben die mitschwingende Luft und der Kessel die wichtigsten Teiltöne so, dass sie fast in einfachen Zahlenverhältnissen stehen. Darum hört man doch eine klare Tonhöhe.

**Technik:** Auch Karosseriebleche und Flugzeugteile haben Eigenschwingungen. Trifft eine Anregung deren Frequenz, kommt es zur [[resonanz]]; Versteifungen verschieben die Frequenzen.

Welche Teiltöne mitklingen und wie stark, bestimmt die Klangfarbe. Darum geht es in der nächsten Lektion **Klangfarbe und Fourier-Synthese**: Aus einzelnen Sinusschwingungen baust du ganze Wellenformen.`,
    zh: `**克拉德尼的实验：** 1787 年，恩斯特·克拉德尼发表了他的声音图形。他不是在薄膜上，而是在玻璃和金属薄板上撒沙子，并用小提琴弓摩擦板的边缘。所以他的图形大多和我们这些笔直的格子不同，但原理一样：沙子显示出哪里不振动。

**制作小提琴：** 有些制琴师在尚未装到琴上的面板和背板上撒细屑，用扬声器激励这些木板，再继续削刮，直到图样合适为止。

**鼓：** 鼓面是圆的，它的泛音同样不是基音的整数倍。定音鼓中一起振动的空气和鼓腔使最重要的几个分音发生偏移，让它们的频率比接近简单的整数比，所以仍能听出清晰的音高。

**工程技术：** 汽车车身钢板和飞机部件也有本征振动。外界激励的频率与之相符时就会发生[[resonanz]]；加强筋可以改变这些频率。

哪些分音一起响、各有多强，决定了音色。下一课**音色与傅里叶合成**讲的正是这个：用一个个正弦振动拼出完整的波形。`,
    en: `**Chladni's experiment:** in 1787 Ernst Chladni published his sound figures. He sprinkled sand not on membranes but on thin plates of glass and metal, and bowed their edge with a violin bow. His figures therefore mostly look different from our straight grids, but the principle is the same: sand shows where nothing vibrates.

**Violin making:** some violin makers sprinkle fine flakes on the top and back plates before they are built into the instrument, excite these wooden plates with a loudspeaker and keep carving until the patterns are right.

**Drums:** a drumhead is round, and its overtones are not whole-number multiples of the fundamental either. In a timpani the air moving with the head and the kettle shift the most important partials so that they are nearly in simple whole-number ratios. That is why you do hear a clear pitch.

**Engineering:** car body panels and aircraft parts have natural modes too. If an excitation hits their frequency, [[resonanz]] occurs; stiffening ribs shift the frequencies.

Which partials sound along, and how strongly, determines the tone colour. That is the topic of the next lesson, **Timbre and Fourier synthesis**: you build whole waveforms from single sine vibrations.`
  },
  quiz: [
    {
      q: { de: 'Wie sieht die Eigenschwingung (4, 3) der quadratischen Membran aus (ohne Überlagerung)?', zh: '正方形薄膜的本征振动 (4, 3)（不叠加）是什么样的？', en: 'What does the mode (4, 3) of the square membrane look like (without superposition)?' },
      options: [
        { de: '12 gleich große Felder, 5 Knotenlinien im Innern', zh: '12 个相等的区域，内部有 5 条节线', en: '12 equal fields, 5 nodal lines inside' },
        { de: '12 gleich große Felder, 7 Knotenlinien im Innern', zh: '12 个相等的区域，内部有 7 条节线', en: '12 equal fields, 7 nodal lines inside' },
        { de: '7 gleich große Felder, 5 Knotenlinien im Innern', zh: '7 个相等的区域，内部有 5 条节线', en: '7 equal fields, 5 nodal lines inside' }
      ],
      answer: 0,
      explain: { de: '4 · 3 = 12 Felder. Innen liegen (4 − 1) + (3 − 1) = 5 Linien; der Rand zählt nicht mit.', zh: '4 × 3 = 12 个区域。内部有 (4 − 1) + (3 − 1) = 5 条线；边缘不计在内。', en: '4 · 3 = 12 fields. Inside there are (4 − 1) + (3 − 1) = 5 lines; the edge does not count.' }
    },
    {
      q: { de: 'Eine andere ideale quadratische Membran hat in der Eigenschwingung (1, 1) genau 200 Hz. Welche Frequenz hat (1, 2)?', zh: '另一块理想的正方形薄膜，本征振动 (1, 1) 恰好为 200 Hz。(1, 2) 的频率是多少？', en: 'Another ideal square membrane has exactly 200 Hz in mode (1, 1). What is the frequency of (1, 2)?' },
      options: [
        { de: 'etwa 316 Hz', zh: '约 316 Hz', en: 'about 316 Hz' },
        { de: '400 Hz', zh: '400 Hz', en: '400 Hz' },
        { de: '500 Hz', zh: '500 Hz', en: '500 Hz' }
      ],
      answer: 0,
      explain: { de: 'Die Verhältnisse bleiben gleich: 200 Hz · √2,5 ≈ 316 Hz. 500 Hz ergäbe sich ohne Wurzel, das passt zur steifen Platte, nicht zur Membran.', zh: '比值保持不变：200 Hz · √2.5 ≈ 316 Hz。不开根号才会得到 500 Hz，那适用于有刚度的板，而不是薄膜。', en: 'The ratios stay the same: 200 Hz · √2.5 ≈ 316 Hz. 500 Hz comes without the square root, which fits the stiff plate, not the membrane.' }
    },
    {
      q: { de: 'Die Membran wird rechteckig: in x-Richtung länger als in y-Richtung. Was gilt für die Eigenschwingungen (1, 2) und (2, 1)?', zh: '把薄膜做成长方形：x 方向比 y 方向长。本征振动 (1, 2) 和 (2, 1) 会怎样？', en: 'The membrane becomes rectangular: longer along x than along y. What holds for the modes (1, 2) and (2, 1)?' },
      options: [
        { de: 'Sie haben verschiedene Frequenzen; (2, 1) ist tiefer.', zh: '它们的频率不同；(2, 1) 较低。', en: 'They have different frequencies; (2, 1) is lower.' },
        { de: 'Sie haben weiterhin dieselbe Frequenz.', zh: '它们的频率仍然相同。', en: 'They still have the same frequency.' },
        { de: 'Sie haben verschiedene Frequenzen; (1, 2) ist tiefer.', zh: '它们的频率不同；(1, 2) 较低。', en: 'They have different frequencies; (1, 2) is lower.' }
      ],
      answer: 0,
      explain: { de: '(2, 1) legt die zwei halben Wellen auf die lange Seite und nur eine auf die kurze. Die Wellen werden dadurch insgesamt länger als bei (1, 2), die Frequenz also tiefer. Nur beim Quadrat sind beide gleich.', zh: '(2, 1) 把两个半波放在长边上，短边上只放一个。这样整体波长比 (1, 2) 长，频率就更低。只有正方形时两者才相同。', en: '(2, 1) puts the two half waves along the long side and only one along the short side. The waves are then longer overall than in (1, 2), so the frequency is lower. Only for a square are the two equal.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 100 * Math.sqrt(2 / 2), note: 'f(1,1)' },
    { v: 158, calc: () => 100 * Math.sqrt(5 / 2), note: 'f(1,2)' },
    { v: 200, calc: () => 100 * Math.sqrt(8 / 2), note: 'f(2,2)' },
    { v: 224, calc: () => 100 * Math.sqrt(10 / 2), note: 'f(1,3)' },
    { v: 255, calc: () => 100 * Math.sqrt(13 / 2), note: 'f(2,3)' },
    { v: 13, calc: () => 2 * 2 + 3 * 3, note: 'm² + n² for (2,3)' },
    { v: 6.5, calc: () => 13 / 2, note: 'half of 13' },
    { v: 2.55, calc: () => Math.sqrt(6.5), note: '√6.5' },
    { v: 2.5, calc: () => (1 + 4) / 2, note: '(1+4)/2' },
    { v: 1.58, calc: () => Math.sqrt(2.5), note: '√2.5' },
    { v: 12, calc: () => 4 * 3, note: 'quiz 1: fields' },
    { v: 316, calc: () => 200 * Math.sqrt(2.5), note: 'quiz 2' },
    { v: 500, calc: () => 200 * (1 + 4) / 2, note: 'quiz 2: stiff plate, no root' }
  ]
});
