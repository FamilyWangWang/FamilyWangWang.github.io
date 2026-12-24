/* G-B09 · Wissen: Winkel an Parallelen / 平行线中的角 / Angles at parallel lines */
Lab.deep({
  id: 'G-B09',
  lead: {
    de: 'Kreuzt eine gerade Straße zwei **parallele** Gleise, so entstehen an beiden Kreuzungen dieselben Winkel. Kennst du **einen** davon, kannst du alle acht angeben.',
    zh: '一条笔直的道路穿过两条**平行**的铁轨时，两个交叉口出现的角完全一样。只要知道其中**一个**角，就能说出全部八个角。',
    en: 'When a straight road crosses two **parallel** tracks, the same angles appear at both crossings. If you know **one** of them, you can state all eight.'
  },
  seen: {
    de: `Im Labor liegen zwei parallele Gleise, eine Straße kreuzt beide. Der Winkel **α** (orange) sitzt an der oberen Kreuzung. Der zweite Winkel ist blau, unter „zweiter Winkel“ wählst du seine Art.

Am Anfang war α = 60°, und der **Stufenwinkel** unten war ebenfalls 60°. Er liegt an der unteren Kreuzung an derselben Stelle wie α oben.

Dann hast du bei α = 70° den **Wechselwinkel** vorhergesagt: 70°. Er liegt an der unteren Kreuzung auf der anderen Seite der Straße und auf der anderen Seite des Gleises.

Danach hast du die Straße selbst eingestellt. Für α = 50°, 60° und 90° gehören diese Winkel zusammen:

<table><tr><th>α</th><th>Stufenwinkel</th><th>Wechselwinkel</th><th>Nebenwinkel</th></tr><tr><td>50°</td><td>50°</td><td>50°</td><td>130°</td></tr><tr><td>60°</td><td>60°</td><td>60°</td><td>120°</td></tr><tr><td>90°</td><td>90°</td><td>90°</td><td>90°</td></tr></table>

Für den **Nebenwinkel** 130° brauchtest du α = 50°. Gleich groß waren α und sein Nebenwinkel nur bei 90°: Dann steht die Straße senkrecht auf den Gleisen.`,
    zh: `实验室里有两条平行的铁轨，一条道路穿过它们。角 **α**（橙色）在上方交叉口。第二个角是蓝色的，在“第二个角”处可以选择它的类型。

一开始 α = 60°，下面的**同位角**也是 60°。它在下方交叉口的位置与 α 在上方的位置相同。

接着在 α = 70° 时，你预测了**内错角**：70°。它在下方交叉口，位于道路的另一侧，也位于铁轨的另一侧。

然后你自己调节了道路。当 α = 50°、60° 和 90° 时，各个角如下：

<table><tr><th>α</th><th>同位角</th><th>内错角</th><th>邻补角</th></tr><tr><td>50°</td><td>50°</td><td>50°</td><td>130°</td></tr><tr><td>60°</td><td>60°</td><td>60°</td><td>120°</td></tr><tr><td>90°</td><td>90°</td><td>90°</td><td>90°</td></tr></table>

要让**邻补角**等于 130°，需要 α = 50°。只有在 90° 时 α 与它的邻补角才相等：这时道路垂直于铁轨。`,
    en: `In the lab there are two parallel tracks and a road crossing both. The angle **α** (orange) is at the upper crossing. The second angle is blue; under "Second angle" you choose its type.

At the start α = 60°, and the **corresponding angle** below was 60° too. It sits at the lower crossing in the same position as α above.

Then at α = 70° you predicted the **alternate angle**: 70°. It is at the lower crossing, on the other side of the road and on the other side of the track.

After that you set the road yourself. For α = 50°, 60° and 90° these angles go together:

<table><tr><th>α</th><th>corresponding</th><th>alternate</th><th>adjacent</th></tr><tr><td>50°</td><td>50°</td><td>50°</td><td>130°</td></tr><tr><td>60°</td><td>60°</td><td>60°</td><td>120°</td></tr><tr><td>90°</td><td>90°</td><td>90°</td><td>90°</td></tr></table>

For an **adjacent angle** of 130° you needed α = 50°. α and its adjacent angle were equal only at 90°: then the road is perpendicular to the tracks.`
  },
  why: {
    de: `**Nebenwinkel:** α und sein Nebenwinkel liegen nebeneinander und bilden zusammen einen gestreckten Winkel, also eine gerade Linie. Darum ergeben sie immer 180°.

**Scheitelwinkel:** Zwei Winkel, die sich an einer Kreuzung gegenüberliegen, heißen Scheitelwinkel. Beide ergänzen denselben Nachbarwinkel zu 180°. Also sind sie gleich groß.

**Stufenwinkel:** Stell dir vor, du zeichnest die obere Kreuzung auf durchsichtiges Papier und schiebst es ohne Drehen die Straße entlang nach unten, bis der obere Kreuzungspunkt auf dem unteren liegt. Die Straße bleibt dabei auf sich selbst liegen. Das gezeichnete Gleis behält seine Richtung. Weil das untere Gleis **parallel** ist, also dieselbe Richtung hat, deckt sich das gezeichnete Gleis jetzt genau mit ihm. Die Kreuzungen passen aufeinander, und α liegt auf dem Stufenwinkel.

**Wechselwinkel:** Er ist der Scheitelwinkel des Stufenwinkels. Der Stufenwinkel ist so groß wie α, der Scheitelwinkel so groß wie der Stufenwinkel. Also ist auch der Wechselwinkel so groß wie α.

Wäre das untere Gleis nicht parallel zum oberen, dann würde das verschobene Papier nicht passen: Die beiden Stufenwinkel wären verschieden.`,
    zh: `**邻补角：** α 和它的邻补角紧挨着，合起来是一个平角，也就是一条直线。所以两者之和总是 180°。

**对顶角：** 在一个交叉口处面对面的两个角叫对顶角。它们都与同一个相邻的角合成 180°，所以大小相等。

**同位角：** 想象把上方交叉口描在透明纸上，然后不转动纸，沿着道路向下平移，直到上方的交点落在下方的交点上。平移时道路始终落在自己上面。描出的铁轨方向保持不变。因为下方铁轨与上方铁轨**平行**，也就是方向相同，所以描出的铁轨这时正好与下方铁轨重合。两个交叉口完全吻合，α 就盖在同位角上。

**内错角：** 它是同位角的对顶角。同位角等于 α，对顶角又等于同位角，所以内错角也等于 α。

如果下方铁轨与上方铁轨不平行，平移后的透明纸就对不上了：两个同位角就不相等。`,
    en: `**Adjacent angles:** α and its adjacent angle lie side by side and together form a straight angle, that is, a straight line. So they always add up to 180°.

**Vertically opposite angles:** two angles facing each other at one crossing are called vertically opposite angles. Both make up 180° with the same neighbouring angle. So they are equal.

**Corresponding angles:** imagine tracing the upper crossing on see-through paper and sliding it down along the road without turning it, until the upper crossing point lies on the lower one. The road stays on top of itself. The traced track keeps its direction. Because the lower track is **parallel**, that is, has the same direction, the traced track now lies exactly on it. The crossings match, and α lies on the corresponding angle.

**Alternate angles:** the alternate angle is vertically opposite the corresponding angle. The corresponding angle equals α, and the opposite one equals the corresponding angle. So the alternate angle equals α too.

If the lower track were not parallel to the upper one, the shifted paper would not fit: the two corresponding angles would differ.`
  },
  formula: {
    intro: {
      de: 'Nennen wir den Stufenwinkel β, den Wechselwinkel γ und den Nebenwinkel δ. Für parallele Gleise gilt:',
      zh: '把同位角记作 β，内错角记作 γ，邻补角记作 δ。当铁轨平行时：',
      en: 'Call the corresponding angle β, the alternate angle γ and the adjacent angle δ. For parallel tracks:'
    },
    eq: 'β = α    γ = α    δ = 180° − α',
    read: {
      de: 'Beta gleich Alpha, Gamma gleich Alpha, Delta gleich 180 Grad minus Alpha.',
      zh: '贝塔等于阿尔法，伽马等于阿尔法，德尔塔等于 180 度减阿尔法。',
      en: 'Beta equals alpha, gamma equals alpha, delta equals 180 degrees minus alpha.'
    },
    symbols: [
      ['α', { de: 'Winkel zwischen Straße und Gleis oben, in Grad (°)', zh: '上方道路与铁轨的夹角，单位度（°）', en: 'angle between road and upper track, in degrees (°)' }],
      ['β', { de: 'Stufenwinkel an der unteren Kreuzung', zh: '下方交叉口的同位角', en: 'corresponding angle at the lower crossing' }],
      ['γ', { de: 'Wechselwinkel an der unteren Kreuzung', zh: '下方交叉口的内错角', en: 'alternate angle at the lower crossing' }],
      ['δ', { de: 'Nebenwinkel von α an der oberen Kreuzung', zh: '上方交叉口处 α 的邻补角', en: 'adjacent angle of α at the upper crossing' }]
    ],
    example: {
      de: 'Für α = 70°: β = 70°, γ = 70° und δ = 180° − 70° = **110°**. An jeder Kreuzung gibt es also zwei Winkel mit 70° und zwei mit 110°.',
      zh: '当 α = 70° 时：β = 70°，γ = 70°，δ = 180° − 70° = **110°**。因此每个交叉口都有两个 70° 的角和两个 110° 的角。',
      en: 'For α = 70°: β = 70°, γ = 70° and δ = 180° − 70° = **110°**. So each crossing has two angles of 70° and two of 110°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Stufenwinkel sind immer gleich groß.“', zh: '“同位角总是相等。”', en: '"Corresponding angles are always equal."' },
      fix: {
        de: 'Nur an **parallelen** Geraden. Stufenwinkel gibt es bei nicht parallelen Gleisen, dort sind sie aber verschieden. Umgekehrt: Sind sie gleich groß, dann sind die Geraden parallel.',
        zh: '只有在**平行**线上才相等。铁轨不平行时也有同位角，但它们不相等。反过来：如果同位角相等，两条直线就平行。',
        en: 'Only at **parallel** lines. Tracks that are not parallel have corresponding angles too, but there they differ. Conversely: if they are equal, the lines are parallel.'
      }
    },
    {
      claim: { de: '„Der Wechselwinkel ergänzt α zu 180°, weil er auf der anderen Seite liegt.“', zh: '“内错角在另一侧，所以它和 α 合起来是 180°。”', en: '"The alternate angle makes α up to 180° because it is on the other side."' },
      fix: {
        de: 'Der Wechselwinkel ist genauso groß wie α. Bei α = 70° ist er 70°, nicht 110°. Zu 180° ergänzt der **Nebenwinkel**.',
        zh: '内错角与 α 一样大。α = 70° 时它是 70°，不是 110°。与 α 合成 180° 的是**邻补角**。',
        en: 'The alternate angle is just as large as α. At α = 70° it is 70°, not 110°. It is the **adjacent angle** that makes up 180°.'
      }
    },
    {
      claim: { de: '„Liegen die Gleise weiter auseinander, wird der Stufenwinkel kleiner.“', zh: '“两条铁轨离得越远，同位角就越小。”', en: '"If the tracks are farther apart, the corresponding angle gets smaller."' },
      fix: {
        de: 'Ein Winkel misst nur, wie weit die beiden Richtungen auseinandergehen. Der Abstand der Gleise oder die Länge der gezeichneten Striche ändert daran nichts.',
        zh: '角只量两个方向张开了多少。铁轨之间的距离或画出的线段长短都不会改变它。',
        en: 'An angle only measures how far apart two directions are. The distance between the tracks or the length of the drawn lines does not change it.'
      }
    }
  ],
  life: {
    de: `**Leiter:** Sind die Sprossen parallel, dann schneidet ein gerader Holm jede Sprosse unter demselben Winkel.

**Zeichnen:** Schiebst du das Geodreieck an einem festgehaltenen Lineal entlang, ohne es zu verdrehen, und ziehst an zwei Stellen je eine Linie entlang derselben Kante, dann sind die beiden Linien parallel. Hier nutzt du die Umkehrung: gleiche Stufenwinkel, also parallele Geraden.

**Schräge Parkplätze:** Sind die Trennlinien parallel und der Bordstein gerade, dann treffen alle Linien ihn unter demselben Winkel.

Als Nächstes geht es um **Winkel zwischen den Uhrzeigern**.`,
    zh: `**梯子：** 如果梯子的横档互相平行，那么一根笔直的侧梁与每一根横档的夹角都相同。

**画图：** 按住直尺不动，让三角尺沿着直尺滑动而不转动，在两个位置沿同一条边各画一条线，这两条线就是平行的。这里用的是反过来的结论：同位角相等，所以直线平行。

**斜向停车位：** 如果分隔线互相平行、路缘是直的，那么每条线与路缘的夹角都相同。

下一课是**时针与分针的夹角**。`,
    en: `**Ladder:** if the rungs are parallel, a straight side rail meets every rung at the same angle.

**Drawing:** hold a ruler still, slide your set square along it without turning it, and draw a line along the same edge in two places: the two lines are parallel. Here you use the converse: equal corresponding angles, so parallel lines.

**Angled parking spaces:** if the dividing lines are parallel and the kerb is straight, every line meets it at the same angle.

Next comes **The angle between the clock hands**.`
  },
  quiz: [
    {
      q: { de: 'Eine Gerade kreuzt zwei parallele Geraden. Ein Winkel ist 55° groß. Wie groß ist sein Wechselwinkel?', zh: '一条直线穿过两条平行线。其中一个角是 55°。它的内错角是多少？', en: 'A line crosses two parallel lines. One angle is 55°. How large is its alternate angle?' },
      options: [
        { de: '55°', zh: '55°', en: '55°' },
        { de: '125°', zh: '125°', en: '125°' },
        { de: '35°', zh: '35°', en: '35°' }
      ],
      answer: 0,
      explain: { de: 'Wechselwinkel an Parallelen sind gleich groß.', zh: '平行线上的内错角相等。', en: 'Alternate angles at parallel lines are equal.' }
    },
    {
      q: { de: 'Die Gleise sind parallel und α = 65°. Wie groß ist der Nebenwinkel des Stufenwinkels?', zh: '铁轨平行，α = 65°。同位角的邻补角是多少？', en: 'The tracks are parallel and α = 65°. How large is the adjacent angle of the corresponding angle?' },
      options: [
        { de: '115°', zh: '115°', en: '115°' },
        { de: '65°', zh: '65°', en: '65°' },
        { de: '25°', zh: '25°', en: '25°' }
      ],
      answer: 0,
      explain: { de: 'Der Stufenwinkel ist 65°. Sein Nebenwinkel ist 180° − 65° = 115°.', zh: '同位角是 65°，它的邻补角是 180° − 65° = 115°。', en: 'The corresponding angle is 65°. Its adjacent angle is 180° − 65° = 115°.' }
    },
    {
      q: { de: 'Eine Gerade schneidet die Geraden g und h. Zwei Stufenwinkel sind 72° und 75° groß. Was folgt daraus?', zh: '一条直线与直线 g 和 h 相交。一对同位角分别是 72° 和 75°。由此可以得出什么？', en: 'A line cuts the lines g and h. Two corresponding angles are 72° and 75°. What follows?' },
      options: [
        { de: 'g und h sind nicht parallel.', zh: 'g 与 h 不平行。', en: 'g and h are not parallel.' },
        { de: 'g und h sind parallel.', zh: 'g 与 h 平行。', en: 'g and h are parallel.' },
        { de: 'g und h stehen senkrecht aufeinander.', zh: 'g 与 h 互相垂直。', en: 'g and h are perpendicular to each other.' }
      ],
      answer: 0,
      explain: { de: 'An Parallelen wären die Stufenwinkel gleich. Sie sind verschieden, also sind g und h nicht parallel.', zh: '如果平行，同位角应当相等。现在它们不相等，所以 g 与 h 不平行。', en: 'At parallel lines the corresponding angles would be equal. They differ, so g and h are not parallel.' }
    }
  ],
  ledger: [
    { v: 130, calc: () => 180 - 50, note: 'adjacent angle at α = 50°' },
    { v: 120, calc: () => 180 - 60, note: 'adjacent angle at α = 60°' },
    { v: 90, calc: () => 180 - 90, note: 'adjacent angle at α = 90°' },
    { v: 180, calc: () => 50 + 130, note: 'straight angle' },
    { v: 110, calc: () => 180 - 70, note: 'adjacent angle at α = 70°' },
    { v: 115, calc: () => 180 - 65, note: 'quiz 2' }
  ]
});
