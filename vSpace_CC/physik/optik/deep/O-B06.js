/* O-B06 · Wissen: Sammellinsen und Bilder / 凸透镜成像 / Converging lenses and images */
Lab.deep({
  id: 'O-B06',
  lead: {
    de: 'Eine [[sammellinse]] bricht das Licht, das von einem Punkt des Gegenstands ausgeht, so, dass es sich hinter der Linse wieder in **einem** Punkt trifft. Alle diese Punkte zusammen ergeben ein [[reelles_bild]], das man auf einem Schirm auffangen kann. Größe und Lage des Bildes hängen von der Gegenstandsweite ab.',
    zh: '[[sammellinse]]把物体上一个点发出的光折射后，在透镜后面重新会聚到**一个**点。所有这些点合在一起，就成了可以用光屏接收的[[reelles_bild]]。像的大小和位置取决于物距。',
    en: 'A [[sammellinse]] bends the light that leaves one point of an object so that it meets again in **one** point behind the lens. All these points together form a [[reelles_bild]] that you can catch on a screen. Size and position of the image depend on the object distance.'
  },
  seen: {
    de: `Auf der [[optische_bank|optischen Bank]] standen eine Kerze, die Linse mit der [[brennweite]] **f = 10 cm** und der [[schirm]]. Die Flamme ist 2,5 cm hoch. Bei einer Gegenstandsweite von **g = 30 cm** hast du den Schirm verschoben, bis das Bild scharf war: bei **b = 15 cm**. Das Bild stand auf dem Kopf, war seitenverkehrt und kleiner als die Flamme.

Danach hast du die Kerze näher an die Linse gestellt und jedes Mal den Schirm neu eingestellt:

<table><tr><th>g</th><th>b</th><th>Bildhöhe B</th><th>Bild</th></tr><tr><td>30 cm</td><td>15 cm</td><td>1,25 cm</td><td>kleiner</td></tr><tr><td>20 cm (= 2f)</td><td>20 cm</td><td>2,5 cm</td><td>gleich groß</td></tr><tr><td>15 cm</td><td>30 cm</td><td>5 cm</td><td>größer</td></tr></table>

Je näher die Kerze an der Linse stand, desto weiter hinten lag das Bild und desto größer war es.

Bei **g = 8 cm**, also näher als f, gab es auf dem Schirm kein scharfes Bild, auch nicht ganz hinten. Nur wenn du von der anderen Seite durch die Linse schaust, siehst du die Kerze aufrecht und vergrößert.`,
    zh: `[[optische_bank]]上放着蜡烛、[[brennweite]]为 **f = 10 cm** 的透镜和[[schirm]]。火焰高 2.5 cm。物距 **g = 30 cm** 时，你移动光屏直到像清晰：**b = 15 cm**。像是倒立的、左右颠倒的，而且比火焰小。

接着你把蜡烛移近透镜，每次都重新调整光屏：

<table><tr><th>g</th><th>b</th><th>像高 B</th><th>像</th></tr><tr><td>30 cm</td><td>15 cm</td><td>1.25 cm</td><td>缩小</td></tr><tr><td>20 cm（= 2f）</td><td>20 cm</td><td>2.5 cm</td><td>等大</td></tr><tr><td>15 cm</td><td>30 cm</td><td>5 cm</td><td>放大</td></tr></table>

蜡烛离透镜越近，像就越靠后，也越大。

**g = 8 cm** 时，也就是比 f 还近，光屏上没有清晰的像，把光屏推到最后面也一样。只有从另一侧透过透镜看，才能看到正立、放大的蜡烛。`,
    en: `On the [[optische_bank]] stood a candle, the lens with the [[brennweite]] **f = 10 cm**, and the [[schirm]]. The flame is 2.5 cm tall. At an object distance of **g = 30 cm** you moved the screen until the image was sharp: at **b = 15 cm**. The image was upside down, reversed left to right and smaller than the flame.

Then you moved the candle closer to the lens and readjusted the screen each time:

<table><tr><th>g</th><th>b</th><th>image height B</th><th>image</th></tr><tr><td>30 cm</td><td>15 cm</td><td>1.25 cm</td><td>smaller</td></tr><tr><td>20 cm (= 2f)</td><td>20 cm</td><td>2.5 cm</td><td>same size</td></tr><tr><td>15 cm</td><td>30 cm</td><td>5 cm</td><td>larger</td></tr></table>

The closer the candle was to the lens, the further back the image lay and the larger it was.

At **g = 8 cm**, closer than f, there was no sharp image on the screen, not even far back. Only if you look through the lens from the other side do you see the candle upright and enlarged.`
  },
  why: {
    de: `Von der Flammenspitze geht Licht in alle Richtungen. Weil die Linse in der Mitte dicker ist als am Rand, wird dieses Licht beim Eintritt und beim Austritt zur Mitte hin gebrochen. Entscheidend ist: **Alle** Strahlen, die von der Flammenspitze kommen und durch die Linse gehen, treffen sich hinter der Linse in einem Punkt. Dort entsteht das Bild der Flammenspitze. Jeder andere Punkt der Flamme wird genauso abgebildet; das Bild steht auf dem Kopf, weil sich die Strahlen kreuzen.

Warum wandert das Bild bei kleinerem g nach hinten? Je näher der Gegenstand, desto stärker laufen die Strahlen schon vor der Linse auseinander. Die Linse muss sie dann auf einem längeren Weg wieder zusammenführen, das Bild liegt weiter weg und wird größer. Bei g = 2f sind Gegenstand und Bild gleich weit von der Linse entfernt und gleich groß.

Ist g kleiner als f, reicht die Brechkraft der Linse nicht mehr aus, um die Strahlen zusammenzuführen. Sie laufen nur noch weniger stark auseinander. Sie scheinen von einem vergrößerten, aufrechten [[virtuelles_bild|virtuellen Bild]] vor der Linse zu kommen. Dieses sieht dein Auge, aber der Schirm kann es nicht auffangen.`,
    zh: `火焰尖端向四面八方发光。透镜中间厚、边缘薄，光在进入和离开时都向中间偏折。关键是：从火焰尖端发出并穿过透镜的**所有**光线，在透镜后面相交于一点。火焰尖端的像就在那里。火焰上其他每个点也是这样成像；像是倒立的，因为光线会交叉。

为什么 g 变小时像向后移？物体越近，光线在到达透镜之前就散得越开。透镜要用更长的路程才能把它们重新聚在一起，所以像更远，也更大。g = 2f 时，物体和像离透镜一样远，大小也一样。

g 小于 f 时，透镜的会聚能力已经不足以让光线相交，只是让它们散开得没那么厉害。这些光线看起来像是从透镜前面一个放大的、正立的[[virtuelles_bild|虚像]]发出的。眼睛能看到它，光屏却接收不到。`,
    en: `The tip of the flame sends light in all directions. Because the lens is thicker in the middle than at the edge, this light is bent towards the middle when it enters and when it leaves. What matters: **all** rays that come from the flame tip and pass through the lens meet at one point behind the lens. There the image of the flame tip forms. Every other point of the flame is imaged the same way; the image is upside down because the rays cross.

Why does the image move back when g gets smaller? The closer the object, the more the rays already spread out before the lens. The lens then needs a longer path to bring them together again, so the image lies further away and gets larger. At g = 2f, object and image are equally far from the lens and equally large.

If g is smaller than f, the lens is no longer strong enough to bring the rays together. It only makes them spread out less. They seem to come from an enlarged, upright [[virtuelles_bild|virtual image]] in front of the lens. Your eye can see it, but the screen cannot catch it.`
  },
  mistakes: [
    {
      claim: { de: '„Das Bild entsteht erst, wenn der Schirm da ist.“', zh: '“有了光屏才会出现像。”', en: '"The image only forms once the screen is there."' },
      fix: {
        de: 'Das reelle Bild liegt auch ohne Schirm an der Stelle, an der sich die Strahlen treffen. Der Schirm macht es nur sichtbar. Steht er davor oder dahinter, ist das Bild unscharf.',
        zh: '没有光屏，实像同样位于光线相交的地方。光屏只是让它看得见。光屏放在这个位置的前面或后面，像就模糊了。',
        en: 'The real image is at the place where the rays meet even without a screen. The screen only makes it visible. If it stands in front of or behind that place, the image is blurred.'
      }
    },
    {
      claim: { de: '„Das Bild ist immer kleiner als der Gegenstand.“', zh: '“像总是比物体小。”', en: '"The image is always smaller than the object."' },
      fix: {
        de: 'Das gilt nur für g > 2f. Bei g = 2f ist das Bild gleich groß, zwischen f und 2f größer. Bei g = 30 cm war B = 1,25 cm, bei g = 15 cm dagegen B = 5 cm.',
        zh: '这只在 g > 2f 时成立。g = 2f 时像与物体等大，在 f 和 2f 之间时像更大。g = 30 cm 时 B = 1.25 cm，而 g = 15 cm 时 B = 5 cm。',
        en: 'That is only true for g > 2f. At g = 2f the image is the same size, between f and 2f it is larger. At g = 30 cm B = 1.25 cm, but at g = 15 cm B = 5 cm.'
      }
    },
    {
      claim: { de: '„Das Bild liegt immer im Brennpunkt.“', zh: '“像总是在焦点上。”', en: '"The image is always at the focal point."' },
      fix: {
        de: 'Nur Licht, das parallel zur Achse einfällt, wird im Brennpunkt gesammelt. Ein Gegenstand in endlicher Entfernung hat sein Bild weiter hinten: bei g = 30 cm bei b = 15 cm, also hinter F\' bei 10 cm.',
        zh: '只有平行于主光轴入射的光才会聚在焦点上。距离有限的物体，像在焦点之后：g = 30 cm 时 b = 15 cm，在 10 cm 处的 F\' 之外。',
        en: 'Only light that arrives parallel to the axis is collected at the focal point. An object at a finite distance has its image further back: at g = 30 cm it is at b = 15 cm, beyond F\' at 10 cm.'
      }
    }
  ],
  life: {
    de: `**Projektor:** Das Dia steht zwischen f und 2f. Darum entsteht weit weg an der Wand ein großes, umgekehrtes Bild – und darum steckt man das Dia verkehrt herum hinein, damit das Bild an der Wand richtig steht.

**Fotoapparat:** Der Gegenstand ist meist weiter als 2f entfernt. Auf dem Sensor entsteht ein verkleinertes, umgekehrtes reelles Bild. Scharfstellen heißt, die Linse so zu verschieben, dass das Bild genau auf dem Sensor liegt.

**Lupe:** Hältst du den Gegenstand näher als f an die Linse, siehst du ein vergrößertes, aufrechtes virtuelles Bild.

Auch dein Auge hat eine Sammellinse. Darum geht es in der nächsten Lektion: **Auge und Brille**.`,
    zh: `**投影仪：** 幻灯片放在 f 和 2f 之间，所以远处的墙上会得到一个放大的倒立像——也因此幻灯片要倒着插，墙上的像才是正的。

**照相机：** 物体通常离得比 2f 远。传感器上得到的是缩小的倒立实像。对焦就是前后移动透镜，让像正好落在传感器上。

**放大镜：** 把物体放在比 f 更近的位置，你会看到放大的正立虚像。

你的眼睛里也有一个凸透镜。这就是下一课的内容：**眼睛与眼镜**。`,
    en: `**Projector:** The slide is between f and 2f. So a large, inverted image forms far away on the wall – and that is why the slide goes in upside down, so that the picture on the wall is the right way up.

**Camera:** The object is usually further than 2f away. A reduced, inverted real image forms on the sensor. Focusing means moving the lens so that the image lies exactly on the sensor.

**Magnifying glass:** If you hold the object closer than f to the lens, you see an enlarged, upright virtual image.

Your eye also has a converging lens. That is the topic of the next lesson: **The eye and glasses**.`
  },
  quiz: [
    {
      q: { de: 'Eine Sammellinse hat f = 10 cm. Ein Gegenstand steht 15 cm vor der Linse. Wo steht der Schirm für ein scharfes Bild, und wie ist das Bild?', zh: '凸透镜 f = 10 cm。物体在透镜前 15 cm。光屏放在哪里才能得到清晰的像？像是怎样的？', en: 'A converging lens has f = 10 cm. An object is 15 cm in front of the lens. Where is the screen for a sharp image, and what is the image like?' },
      options: [
        { de: 'bei b = 30 cm, umgekehrt und größer', zh: 'b = 30 cm，倒立、放大', en: 'at b = 30 cm, inverted and larger' },
        { de: 'bei b = 15 cm, umgekehrt und gleich groß', zh: 'b = 15 cm，倒立、等大', en: 'at b = 15 cm, inverted and the same size' },
        { de: 'bei b = 30 cm, aufrecht und größer', zh: 'b = 30 cm，正立、放大', en: 'at b = 30 cm, upright and larger' },
        { de: 'Auf dem Schirm entsteht kein Bild.', zh: '光屏上得不到像。', en: 'No image forms on the screen.' }
      ],
      answer: 0,
      explain: { de: '15 cm liegt zwischen f = 10 cm und 2f = 20 cm. Dann liegt das reelle Bild hinter 2f und ist umgekehrt und größer – wie in deinem Versuch bei b = 30 cm.', zh: '15 cm 在 f = 10 cm 和 2f = 20 cm 之间。这时实像在 2f 之外，倒立、放大——和你实验中 b = 30 cm 时一样。', en: '15 cm lies between f = 10 cm and 2f = 20 cm. Then the real image lies beyond 2f and is inverted and larger – as in your experiment at b = 30 cm.' }
    },
    {
      q: { de: 'Mit f = 10 cm soll ein reelles Bild entstehen, das genau so groß ist wie der Gegenstand. Wie weit muss der Gegenstand von der Linse entfernt sein?', zh: 'f = 10 cm 的透镜要得到和物体一样大的实像。物体离透镜应该多远？', en: 'With f = 10 cm a real image the same size as the object is wanted. How far from the lens must the object be?' },
      options: [
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '30 cm', zh: '30 cm', en: '30 cm' },
        { de: '5 cm', zh: '5 cm', en: '5 cm' }
      ],
      answer: 0,
      explain: { de: 'Gleich groß ist das Bild bei g = 2f = 20 cm; dann ist auch b = 20 cm.', zh: '像与物体等大发生在 g = 2f = 20 cm，这时 b 也是 20 cm。', en: 'The image is the same size at g = 2f = 20 cm; then b = 20 cm too.' }
    },
    {
      q: { de: 'Auf der optischen Bank wird bei f = 10 cm der Gegenstand von g = 30 cm auf g = 15 cm herangeschoben. Der Schirm wird jeweils neu scharf gestellt. Was geschieht mit dem Schirm und dem Bild?', zh: '在光具座上，f = 10 cm，物体从 g = 30 cm 移到 g = 15 cm，每次都重新把光屏调清晰。光屏和像会怎样？', en: 'On the optical bench with f = 10 cm the object is moved from g = 30 cm to g = 15 cm. The screen is made sharp again each time. What happens to the screen and the image?' },
      options: [
        { de: 'Der Schirm muss weiter weg, das Bild wird größer.', zh: '光屏要更远，像变大。', en: 'The screen must go further away, the image gets larger.' },
        { de: 'Der Schirm muss näher an die Linse, das Bild wird kleiner.', zh: '光屏要更近，像变小。', en: 'The screen must go closer to the lens, the image gets smaller.' },
        { de: 'Der Schirm bleibt, das Bild wird größer.', zh: '光屏不动，像变大。', en: 'The screen stays, the image gets larger.' }
      ],
      answer: 0,
      explain: { de: 'Der Schirm wandert von b = 15 cm nach b = 30 cm, die Bildhöhe wächst von 1,25 cm auf 5 cm.', zh: '光屏从 b = 15 cm 移到 b = 30 cm，像高从 1.25 cm 增大到 5 cm。', en: 'The screen moves from b = 15 cm to b = 30 cm, and the image height grows from 1.25 cm to 5 cm.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 1 / (1 / 10 - 1 / 30), note: 'b at g=30, f=10 (cm)' },
    { v: 1.25, calc: () => 2.5 * 15 / 30, note: 'B at g=30 (cm)' },
    { v: 20, calc: () => 1 / (1 / 10 - 1 / 20), note: 'b at g=20 (cm); also 2f' },
    { v: 2.5, calc: () => 2.5 * 20 / 20, note: 'B at g=20 (cm)' },
    { v: 30, calc: () => 1 / (1 / 10 - 1 / 15), note: 'b at g=15 (cm)' },
    { v: 5, calc: () => 2.5 * 30 / 15, note: 'B at g=15 (cm)' }
  ]
});
