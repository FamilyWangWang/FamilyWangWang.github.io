/* G-C14 · Wissen: Höhen messen mit dem Tangens / 用正切测量高度 / Measuring heights with the tangent */
Lab.deep({
  id: 'G-C14',
  lead: {
    de: 'Die Höhe eines Turms kannst du bestimmen, ohne hinaufzuklettern. Du brauchst nur die Entfernung d am Boden und den [[hoehenwinkel|Höhenwinkel]] α zur Spitze. Steht der Turm senkrecht auf ebenem Boden und misst du am Boden, dann gilt **Höhe = d · tan α**, denn der [[tangens|Tangens]] ist im rechtwinkligen Dreieck ein festes Seitenverhältnis, das nur vom Winkel abhängt.',
    zh: '不用爬上去，也能求出一座塔的高度。只需要地面上的距离 d 和指向塔尖的[[hoehenwinkel|仰角]] α。如果地面水平、塔竖直、并且在地面高度测量，就有 **高度 = d · tan α**，因为[[tangens|正切]]是直角三角形中一个固定的边长比，它只由角的大小决定。',
    en: 'You can find the height of a tower without climbing it. All you need is the distance d on the ground and the [[hoehenwinkel|angle of elevation]] α to the top. If the tower stands vertically on level ground and you measure at ground level, then **height = d · tan α**, because in a right-angled triangle the [[tangens|tangent]] is a fixed ratio of sides that depends only on the angle.'
  },
  seen: {
    de: `Im Labor stand ein Turm, der 45 m hoch ist. Am Boden stand in der Entfernung d ein Messgerät. Seine Visierlinie bildet mit dem Boden den Höhenwinkel α. Turm, Boden und Visierlinie ergeben ein rechtwinkliges Dreieck. Die Anzeige sagte dir, in welcher Höhe die Linie den Turm erreicht und ob sie unter der Spitze vorbeigeht, sie trifft oder darüber hinweggeht.

**Aus 50 m:** Bei α = 30° erreichte die Linie den Turm erst in 28,9 m Höhe. Du hast den Winkel vergrößert, bis sie bei α = 42° die Spitze traf. Gerechnet: 50 m · tan 42° ≈ 50 m · 0,90 = 45 m.

**Aus 30 m:** Jetzt brauchtest du einen viel steileren Winkel, α = 56°. Die Anzeige zeigte 44,5 m. Das Labor lässt die Spitze als getroffen gelten, wenn die Linie höchstens 1 m daneben liegt. Mit ganzen Gradzahlen kommt man nämlich nicht immer genau auf 45 m.

**Bei 45°:** Zuerst hast du vorhergesagt, wie Höhe und Entfernung dann zusammenhängen. Danach hast du bei festem α = 45° die Entfernung verändert. Die Linie traf die Spitze genau bei d = 45 m: Die Entfernung ist so groß wie die Höhe.

<table><tr><th>d</th><th>α</th><th>tan α</th><th>d · tan α</th></tr><tr><td>50 m</td><td>42°</td><td>0,900</td><td>45,0 m</td></tr><tr><td>30 m</td><td>56°</td><td>1,483</td><td>44,5 m</td></tr><tr><td>45 m</td><td>45°</td><td>1,000</td><td>45,0 m</td></tr></table>

Zwei verschiedene Standorte, zwei verschiedene Winkel, aber (fast) dieselbe Höhe.`,
    zh: `实验室里有一座 45 m 高的塔。在地面上距离 d 处放着一个测量仪。它的视线与地面的夹角就是仰角 α。塔、地面和视线组成一个直角三角形。读数告诉你视线在多高处到达塔，以及它是从塔尖下方经过、对准塔尖还是从上方越过。

**从 50 m 处：** α = 30° 时，视线在 28.9 m 高处就到了塔身。你把角调大，直到 α = 42° 时视线对准塔尖。计算：50 m · tan 42° ≈ 50 m · 0.90 = 45 m。

**从 30 m 处：** 这次需要陡得多的角，α = 56°。读数是 44.5 m。只要视线偏差不超过 1 m，实验室就算对准了塔尖。因为用整数度数不一定能正好得到 45 m。

**45° 时：** 你先预测这时高度与距离有什么关系。然后固定 α = 45°，改变距离。恰好在 d = 45 m 时视线对准塔尖：距离和高度一样大。

<table><tr><th>d</th><th>α</th><th>tan α</th><th>d · tan α</th></tr><tr><td>50 m</td><td>42°</td><td>0.900</td><td>45.0 m</td></tr><tr><td>30 m</td><td>56°</td><td>1.483</td><td>44.5 m</td></tr><tr><td>45 m</td><td>45°</td><td>1.000</td><td>45.0 m</td></tr></table>

两个不同的位置，两个不同的角，算出的高度却（几乎）相同。`,
    en: `In the lab there was a tower 45 m tall. A measuring device stood on the ground at the distance d. Its sight line makes the angle of elevation α with the ground. Tower, ground and sight line form a right-angled triangle. The readout told you at what height the line reaches the tower, and whether it passes below the top, hits it or passes above it.

**From 50 m:** at α = 30° the line reached the tower at a height of only 28.9 m. You made the angle larger until, at α = 42°, it hit the top. Calculated: 50 m · tan 42° ≈ 50 m · 0.90 = 45 m.

**From 30 m:** now you needed a much steeper angle, α = 56°. The readout showed 44.5 m. The lab counts the top as hit if the line misses it by at most 1 m, because with whole degrees you cannot always get exactly 45 m.

**At 45°:** first you predicted how height and distance are related then. After that you kept α = 45° fixed and changed the distance. The line hit the top exactly at d = 45 m: the distance is as large as the height.

<table><tr><th>d</th><th>α</th><th>tan α</th><th>d · tan α</th></tr><tr><td>50 m</td><td>42°</td><td>0.900</td><td>45.0 m</td></tr><tr><td>30 m</td><td>56°</td><td>1.483</td><td>44.5 m</td></tr><tr><td>45 m</td><td>45°</td><td>1.000</td><td>45.0 m</td></tr></table>

Two different places, two different angles, but (almost) the same height.`
  },
  why: {
    de: `**Die Namen der Seiten.** Vom Winkel α aus gesehen heißt die Seite gegenüber [[gegenkathete|Gegenkathete]] (hier der Turm). Die Seite, die an α anliegt und zum rechten Winkel führt, heißt [[ankathete|Ankathete]] (hier die Strecke d am Boden). Die Visierlinie bis zur Spitze liegt dem rechten Winkel gegenüber, sie ist die [[hypotenuse|Hypotenuse]].

**Warum hängt tan α nur vom Winkel ab?** Nimm zwei rechtwinklige Dreiecke mit demselben Winkel α, ein kleines und ein großes. Beide haben den rechten Winkel und α. Wegen der Winkelsumme 180° ist dann auch der dritte Winkel gleich. Dreiecke mit gleichen Winkeln sind [[aehnlich|ähnlich]]: Das große ist eine maßstäbliche Vergrößerung des kleinen. Wird jede Seite zum Beispiel 100-mal so lang, so kürzt sich die 100 im Verhältnis Gegenkathete : Ankathete wieder heraus. Das Verhältnis bleibt gleich. Darum darf man ihm einen Namen geben, **tan α**, und es einmal für jeden Winkel berechnen.

**Vergleich:** Du zeichnest ins Heft ein winziges Dreieck mit dem Winkel 42° und der Ankathete 10 cm. Die Gegenkathete ist dann etwa 9 cm lang. Der Turm aus 50 m Entfernung ist dasselbe Dreieck, nur 500-mal so groß: 9 cm · 500 = 45 m.

**Warum ist tan 45° = 1?** Im Dreieck sind dann zwei Winkel 45°, denn 180° − 90° − 45° = 45°. Ein Dreieck mit zwei gleichen Winkeln ist gleichschenklig. Also sind Turm und Bodenstrecke gleich lang, und ihr Verhältnis ist 1.

**Warum ist der Winkel näher am Turm größer?** Die Höhe bleibt gleich. In tan α = Höhe : d wird d kleiner, also wird der Quotient größer, und zu einem größeren Tangens gehört ein steilerer Winkel.`,
    zh: `**各条边的名称。** 从角 α 看，它对面的边叫[[gegenkathete|对边]]（这里是塔）。与 α 相邻、并通向直角的边叫[[ankathete|邻边]]（这里是地面上的线段 d）。到塔尖为止的视线与直角相对，它是[[hypotenuse|斜边]]。

**为什么 tan α 只由角决定？** 取两个含有同一个角 α 的直角三角形，一个小，一个大。两者都有直角和 α。因为内角和是 180°，第三个角也相等。角对应相等的三角形是[[aehnlich|相似]]的：大三角形是小三角形按比例放大的结果。例如每条边都变成原来的 100 倍，在“对边 ÷ 邻边”这个比里，100 就约掉了。比值保持不变。所以可以给它起个名字 **tan α**，对每个角只需算一次。

**打个比方：** 你在本子上画一个很小的三角形，角是 42°，邻边长 10 cm。这时对边长约 9 cm。从 50 m 处看塔，就是同一个三角形，只是放大了 500 倍：9 cm · 500 = 45 m。

**为什么 tan 45° = 1？** 这时三角形里有两个 45° 的角，因为 180° − 90° − 45° = 45°。有两个角相等的三角形是等腰三角形。所以塔和地面线段一样长，它们的比是 1。

**为什么离塔越近，角越大？** 高度不变。在 tan α = 高度 ÷ d 中，d 变小，商就变大，而更大的正切值对应更陡的角。`,
    en: `**The names of the sides.** Seen from the angle α, the side opposite it is called the [[gegenkathete|opposite side]] (here the tower). The side next to α that leads to the right angle is called the [[ankathete|adjacent side]] (here the distance d on the ground). The sight line up to the top lies opposite the right angle; it is the [[hypotenuse]].

**Why does tan α depend only on the angle?** Take two right-angled triangles with the same angle α, a small one and a large one. Both have the right angle and α. Since the angles add up to 180°, the third angle is equal too. Triangles with equal angles are [[aehnlich|similar]]: the large one is a scale enlargement of the small one. If, for example, every side becomes 100 times as long, the 100 cancels out again in the ratio opposite ÷ adjacent. The ratio stays the same. That is why you may give it a name, **tan α**, and work it out once for each angle.

**Comparison:** in your exercise book you draw a tiny triangle with an angle of 42° and an adjacent side of 10 cm. The opposite side is then about 9 cm long. The tower seen from 50 m is the same triangle, only 500 times as large: 9 cm · 500 = 45 m.

**Why is tan 45° = 1?** The triangle then has two angles of 45°, because 180° − 90° − 45° = 45°. A triangle with two equal angles is isosceles. So the tower and the distance on the ground are equally long, and their ratio is 1.

**Why is the angle larger closer to the tower?** The height stays the same. In tan α = height ÷ d, d gets smaller, so the quotient gets larger, and a larger tangent belongs to a steeper angle.`
  },
  formula: {
    intro: {
      de: 'So rechnest du, wenn der Boden waagerecht ist, der Turm senkrecht steht, d bis zum Punkt genau unter der Spitze reicht und am Boden gemessen wird.',
      zh: '当地面水平、塔竖直、d 量到塔尖正下方的点、并且在地面高度测量时，可以这样计算。',
      en: 'Calculate like this if the ground is level, the tower is vertical, d reaches to the point directly below the top and you measure at ground level.'
    },
    eq: { de: 'tan α = h : d    h = d · tan α', zh: 'tan α = h ÷ d    h = d · tan α', en: 'tan α = h ÷ d    h = d · tan α' },
    read: {
      de: 'Tangens Alpha ist h durch d. h ist d mal Tangens Alpha.',
      zh: 'tan α 等于 h 除以 d。h 等于 d 乘以 tan α。',
      en: 'Tan alpha is h divided by d. h is d times tan alpha.'
    },
    symbols: [
      ['h', { de: 'Höhe, die Gegenkathete (in m)', zh: '高度，即对边（单位 m）', en: 'height, the opposite side (in m)' }],
      ['d', { de: 'Entfernung am Boden, die Ankathete (in m)', zh: '地面上的距离，即邻边（单位 m）', en: 'distance on the ground, the adjacent side (in m)' }],
      ['α', { de: 'Höhenwinkel zwischen Boden und Visierlinie (in Grad)', zh: '地面与视线之间的仰角（单位：度）', en: 'angle of elevation between ground and sight line (in degrees)' }]
    ],
    example: {
      de: `**Höhe gesucht:** d = 50 m, α = 42°. h = 50 m · tan 42° ≈ 50 m · 0,900 = **45,0 m**. Stelle den Taschenrechner dafür auf Grad (DEG).

**Mit Augenhöhe:** Würde jemand aus 50 m Entfernung in 1,5 m Höhe unter 41° zur Spitze eines anderen Turms blicken, dann wäre dessen Höhe 50 m · tan 41° + 1,5 m ≈ 43,5 m + 1,5 m = **45,0 m**.`,
      zh: `**求高度：** d = 50 m，α = 42°。h = 50 m · tan 42° ≈ 50 m · 0.900 = **45.0 m**。计算器要先设成角度制（DEG）。

**考虑眼睛高度：** 如果有人在 1.5 m 高处、从 50 m 远处以 41° 看另一座塔的塔尖，那么那座塔的高度是 50 m · tan 41° + 1.5 m ≈ 43.5 m + 1.5 m = **45.0 m**。`,
      en: `**Finding the height:** d = 50 m, α = 42°. h = 50 m · tan 42° ≈ 50 m · 0.900 = **45.0 m**. Set your calculator to degrees (DEG) for this.

**With eye height:** if someone at a height of 1.5 m looked at the top of another tower from 50 m away at 41°, that tower would be 50 m · tan 41° + 1.5 m ≈ 43.5 m + 1.5 m = **45.0 m** tall.`
    },
    deeper: {
      de: 'Auch rückwärts geht es: Kennst du h und d, liefert die Taste tan⁻¹ den Winkel. Für den Turm aus dem Labor ist aus 50 m α = tan⁻¹(45 : 50) ≈ 42,0° und aus 30 m α = tan⁻¹(45 : 30) ≈ 56,3°. Deshalb zeigte das Labor bei 56° nur 44,5 m: Der Winkel war ein wenig zu klein.',
      zh: '也可以反过来算：知道 h 和 d，用 tan⁻¹ 键就能得到角。对实验室里的塔，从 50 m 处 α = tan⁻¹(45 ÷ 50) ≈ 42.0°，从 30 m 处 α = tan⁻¹(45 ÷ 30) ≈ 56.3°。所以实验室在 56° 时只显示 44.5 m：角稍微小了一点。',
      en: 'It also works backwards: if you know h and d, the tan⁻¹ key gives the angle. For the tower in the lab, α = tan⁻¹(45 ÷ 50) ≈ 42.0° from 50 m and α = tan⁻¹(45 ÷ 30) ≈ 56.3° from 30 m. That is why the lab showed only 44.5 m at 56°: the angle was a little too small.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Winkel bedeutet doppelte Höhe.“', zh: '“角变成两倍，高度也变成两倍。”', en: '"Twice the angle means twice the height."' },
      fix: {
        de: 'tan α ist **nicht proportional** zum Winkel. Aus 50 m Entfernung erreicht die Linie bei 30° eine Höhe von 28,9 m, bei 60° aber 86,6 m. Das ist das Dreifache.',
        zh: 'tan α 与角**不成正比**。从 50 m 处看，30° 时视线到达的高度是 28.9 m，60° 时却是 86.6 m，是三倍。',
        en: 'tan α is **not proportional** to the angle. From 50 m away the line reaches a height of 28.9 m at 30°, but 86.6 m at 60°. That is three times as much.'
      }
    },
    {
      claim: { de: '„tan α ist Turmhöhe geteilt durch Länge der Visierlinie.“', zh: '“tan α 等于塔高除以视线长度。”', en: '"tan α is the tower height divided by the length of the sight line."' },
      fix: {
        de: 'Das wäre Gegenkathete : Hypotenuse, also der [[sinus|Sinus]]. Der Tangens benutzt die beiden Seiten am rechten Winkel: Turmhöhe : Entfernung am Boden. Die Visierlinie musst du dafür gar nicht kennen.',
        zh: '那是对边 ÷ 斜边，也就是[[sinus|正弦]]。正切用的是夹直角的两条边：塔高 ÷ 地面距离。根本不需要知道视线有多长。',
        en: 'That would be opposite ÷ hypotenuse, which is the [[sinus|sine]]. The tangent uses the two sides at the right angle: tower height ÷ distance on the ground. You do not need to know the sight line at all.'
      }
    },
    {
      claim: { de: '„Näher am Turm ist der Winkel größer, also kommt eine größere Höhe heraus.“', zh: '“离塔越近角越大，所以算出的高度也越大。”', en: '"Closer to the tower the angle is larger, so the result is a larger height."' },
      fix: {
        de: 'Der Winkel wird größer, aber d wird kleiner. Im Produkt d · tan α gleicht sich das aus: 50 m · tan 42° und 30 m · tan 56° ergeben beide rund 45 m.',
        zh: '角变大了，但 d 变小了。在乘积 d · tan α 中两者互相抵消：50 m · tan 42° 和 30 m · tan 56° 都约等于 45 m。',
        en: 'The angle gets larger, but d gets smaller. In the product d · tan α these balance out: 50 m · tan 42° and 30 m · tan 56° both give about 45 m.'
      }
    },
    {
      claim: { de: '„Ein Grad mehr oder weniger ist egal.“', zh: '“角差一度没关系。”', en: '"One degree more or less does not matter."' },
      fix: {
        de: 'Aus 50 m Entfernung ergeben 41°, 42° und 43° die Höhen 43,5 m, 45,0 m und 46,6 m. Schon 1° macht hier rund 1,5 m aus. Miss den Winkel also sorgfältig.',
        zh: '从 50 m 处看，41°、42° 和 43° 对应的高度是 43.5 m、45.0 m 和 46.6 m。在这里差 1° 就差约 1.5 m。所以测角要仔细。',
        en: 'From 50 m away, 41°, 42° and 43° give heights of 43.5 m, 45.0 m and 46.6 m. Here just 1° makes a difference of about 1.5 m. So measure the angle carefully.'
      }
    }
  ],
  life: {
    de: `**Vermessung:** Vermessungsgeräte wie der Theodolit messen Winkel sehr genau. Zusammen mit einer bekannten Entfernung lassen sich so Höhen von Gebäuden oder Masten berechnen.

**Bäume schätzen:** Geh auf ebenem Boden so weit zurück, bis du die Spitze unter 45° zur Waagerechten siehst. Liegt die Spitze senkrecht über dem Stamm, dann ist der Baum so hoch wie deine Entfernung zum Stamm plus deine Augenhöhe.

**Straßenschilder:** Eine Steigung von 10 % bedeutet: 10 m Höhengewinn auf 100 m waagerechter Strecke. Das ist genau tan α = 0,10, also ein Winkel von nur etwa 5,7°.

Der Tangens verbindet die beiden Katheten. Ist dagegen die schräge Seite bekannt, braucht man andere Verhältnisse. Darum geht es in der nächsten Lektion **„Sinus und Kosinus an der Leiter“**.`,
    zh: `**测量：** 经纬仪之类的测量仪器能非常精确地测角。再加上已知的距离，就能算出建筑物或桅杆的高度。

**估测树高：** 在平地上向后退，直到以与水平方向成 45° 的角看到树梢。如果树梢在树干正上方，树高就等于你到树干的距离加上你的眼睛高度。

**道路标志：** 10 % 的坡度表示：水平方向每前进 100 m，升高 10 m。这正是 tan α = 0.10，对应的角只有约 5.7°。

正切联系的是两条直角边。如果已知的是斜的那条边，就需要别的比值。这就是下一课**“梯子上的正弦与余弦”**的内容。`,
    en: `**Surveying:** surveying instruments such as the theodolite measure angles very precisely. Together with a known distance, the heights of buildings or masts can be calculated from them.

**Estimating trees:** on level ground, walk back until you see the top at 45° to the horizontal. If the top is directly above the trunk, the tree is as tall as your distance from the trunk plus your eye height.

**Road signs:** a gradient of 10 % means a rise of 10 m for every 100 m of horizontal distance. That is exactly tan α = 0.10, an angle of only about 5.7°.

The tangent links the two legs. If instead the slanting side is known, you need other ratios. That is what the next lesson **"Sine and cosine at the ladder"** is about.`
  },
  quiz: [
    {
      q: { de: 'Ein Messgerät steht am ebenen Boden 40 m vom Fuß eines senkrechten Mastes entfernt. Die Spitze erscheint unter α = 35° (tan 35° ≈ 0,70). Wie hoch ist der Mast etwa?', zh: '测量仪放在平地上，离一根竖直桅杆的底部 40 m。看到杆顶的仰角 α = 35°（tan 35° ≈ 0.70）。桅杆大约多高？', en: 'A measuring device stands on level ground 40 m from the foot of a vertical mast. The top appears at α = 35° (tan 35° ≈ 0.70). About how tall is the mast?' },
      options: [
        { de: '28 m', zh: '28 m', en: '28 m' },
        { de: '57 m', zh: '57 m', en: '57 m' },
        { de: '35 m', zh: '35 m', en: '35 m' }
      ],
      answer: 0,
      explain: { de: 'h = d · tan α ≈ 40 m · 0,70 = 28 m. Auf 57 m kommt man, wenn man durch tan α teilt statt zu multiplizieren.', zh: 'h = d · tan α ≈ 40 m · 0.70 = 28 m。如果把乘以 tan α 错做成除以 tan α，就会得到 57 m。', en: 'h = d · tan α ≈ 40 m · 0.70 = 28 m. You get 57 m if you divide by tan α instead of multiplying.' }
    },
    {
      q: { de: 'Zwei Messgeräte stehen am selben ebenen Boden und zielen auf dieselbe Turmspitze. Gerät A misst 30°, Gerät B misst 50°. Welche Aussage stimmt?', zh: '两个测量仪放在同一块平地上，都对准同一个塔尖。仪器 A 测得 30°，仪器 B 测得 50°。哪种说法正确？', en: 'Two measuring devices stand on the same level ground and aim at the same tower top. Device A measures 30°, device B measures 50°. Which statement is correct?' },
      options: [
        { de: 'B steht näher am Turm.', zh: 'B 离塔更近。', en: 'B is closer to the tower.' },
        { de: 'A steht näher am Turm.', zh: 'A 离塔更近。', en: 'A is closer to the tower.' },
        { de: 'Beide stehen gleich weit weg.', zh: '两者离塔一样远。', en: 'Both are equally far away.' }
      ],
      answer: 0,
      explain: { de: 'Die Höhe ist für beide gleich. Aus d = h : tan α folgt: Zum größeren Tangens, also zum größeren Winkel, gehört die kleinere Entfernung.', zh: '两者看的高度相同。由 d = h ÷ tan α 可知：正切值越大，也就是角越大，距离越小。', en: 'The height is the same for both. From d = h ÷ tan α it follows that the larger tangent, and so the larger angle, belongs to the smaller distance.' }
    },
    {
      q: { de: 'Du stehst auf ebenem Boden 20 m vom Stamm eines Baums entfernt und siehst die Spitze genau über dem Stamm unter 45°. Deine Augen sind 1,5 m über dem Boden. Wie hoch ist der Baum?', zh: '你站在平地上离树干 20 m 处，以 45° 看到位于树干正上方的树梢。你的眼睛离地 1.5 m。树有多高？', en: 'You stand on level ground 20 m from the trunk of a tree and see its top, directly above the trunk, at 45°. Your eyes are 1.5 m above the ground. How tall is the tree?' },
      options: [
        { de: '21,5 m', zh: '21.5 m', en: '21.5 m' },
        { de: '20 m', zh: '20 m', en: '20 m' },
        { de: '18,5 m', zh: '18.5 m', en: '18.5 m' }
      ],
      answer: 0,
      explain: { de: 'Über Augenhöhe sind es 20 m · tan 45° = 20 m. Dazu kommt die Augenhöhe: 20 m + 1,5 m = 21,5 m.', zh: '眼睛以上的高度是 20 m · tan 45° = 20 m。再加上眼睛高度：20 m + 1.5 m = 21.5 m。', en: 'Above eye height it is 20 m · tan 45° = 20 m. Add the eye height: 20 m + 1.5 m = 21.5 m.' }
    }
  ],
  ledger: [
    { v: 28.9, calc: () => 50 * Math.tan(30 * Math.PI / 180), note: 'readout d 50, 30°' },
    { v: 0.90, calc: () => Math.tan(42 * Math.PI / 180), note: 'tan 42°' },
    { v: 45.0, calc: () => 50 * Math.tan(42 * Math.PI / 180), note: 'd 50, 42°' },
    { v: 44.5, calc: () => 30 * Math.tan(56 * Math.PI / 180), note: 'readout d 30, 56°' },
    { v: 1.483, calc: () => Math.tan(56 * Math.PI / 180), note: 'tan 56°' },
    { v: 9, calc: () => 10 * Math.tan(42 * Math.PI / 180), note: 'small triangle, cm' },
    { v: 500, calc: () => 5000 / 10, note: 'scale factor 50 m : 10 cm' },
    { v: 0.900, calc: () => Math.tan(42 * Math.PI / 180), note: 'tan 42°, 3 places' },
    { v: 43.5, calc: () => 50 * Math.tan(41 * Math.PI / 180), note: 'd 50, 41°' },
    { v: 45.0, calc: () => 50 * Math.tan(41 * Math.PI / 180) + 1.5, note: 'with eye height' },
    { v: 42.0, calc: () => Math.atan(45 / 50) * 180 / Math.PI, note: 'angle from 50 m' },
    { v: 56.3, calc: () => Math.atan(45 / 30) * 180 / Math.PI, note: 'angle from 30 m' },
    { v: 86.6, calc: () => 50 * Math.tan(60 * Math.PI / 180), note: 'd 50, 60°' },
    { v: 46.6, calc: () => 50 * Math.tan(43 * Math.PI / 180), note: 'd 50, 43°' },
    { v: 1.5, calc: () => Math.round(500 * Math.tan(42 * Math.PI / 180)) / 10 - Math.round(500 * Math.tan(41 * Math.PI / 180)) / 10, note: 'effect of 1° (difference of the shown heights)' },
    { v: 5.7, calc: () => Math.atan(0.10) * 180 / Math.PI, note: '10 % gradient angle' },
    { v: 28, calc: () => 40 * 0.70, note: 'quiz 1' },
    { v: 57, calc: () => 40 / 0.70, note: 'quiz 1 wrong option' },
    { v: 21.5, calc: () => 20 + 1.5, note: 'quiz 3' }
  ]
});
