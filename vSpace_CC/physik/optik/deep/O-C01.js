/* O-C01 · Wissen: Die Linsengleichung / 透镜成像公式 / The lens equation */
Lab.deep({
  id: 'O-C01',
  lead: {
    de: 'Bei einer [[sammellinse]] hängen [[brennweite]] f, [[gegenstandsweite]] g und [[bildweite]] b fest zusammen: **1/f = 1/g + 1/b**. Mit dieser [[linsengleichung]] kannst du den Ort des Bildes ausrechnen, statt ihn zu suchen – und mit dem [[abbildungsmassstab]] **B/G = b/g** auch dessen Größe.',
    zh: '对[[sammellinse]]来说，[[brennweite]] f、[[gegenstandsweite]] g 和[[bildweite]] b 之间有固定的关系：**1/f = 1/g + 1/b**。用这个[[linsengleichung]]，你可以把像的位置算出来，不必再去找；再用[[abbildungsmassstab]] **B/G = b/g** 还能算出像有多大。',
    en: 'For a [[sammellinse]], the [[brennweite]] f, the [[gegenstandsweite]] g and the [[bildweite]] b are tied together: **1/f = 1/g + 1/b**. With this [[linsengleichung]] you can calculate where the image is instead of searching for it – and with the [[abbildungsmassstab]] **B/G = b/g** also how large it is.'
  },
  seen: {
    de: `Auf der Bank stand die Linse mit **f = 10 cm**, die Flamme ist G = 2,5 cm hoch. Du hast mindestens fünf Gegenstandsweiten eingestellt, den Schirm scharf gestellt und eingetragen. Die unteren Zeilen der Tabelle rechnet das Labor für dich. Hier stehen Idealwerte. Im Labor weichen deine Zahlen etwas ab: Der Schirm wandert in 0,5-cm-Schritten, und das Bild gilt als scharf, wenn er bis etwa 5 % von b danebensteht.

<table><tr><th>g</th><th>b</th><th>B</th><th>1/g + 1/b</th><th>b/g</th></tr><tr><td>15 cm</td><td>30 cm</td><td>5 cm</td><td>0,100 1/cm</td><td>2,00</td></tr><tr><td>20 cm</td><td>20 cm</td><td>2,5 cm</td><td>0,100 1/cm</td><td>1,00</td></tr><tr><td>30 cm</td><td>15 cm</td><td>1,25 cm</td><td>0,100 1/cm</td><td>0,50</td></tr></table>

Du hast zwei Dinge entdeckt. Erstens: Die Zeile **1/g + 1/b** zeigt jedes Mal etwa **0,100 1/cm** – das ist 1/f. Zweitens: **b/g** und **B/G** stehen immer gleich in der Tabelle (B/G ist die Bildgröße durch 2,5 cm). Ist b größer als g, ist das Bild größer als die Flamme.

Du hast vor dem Messen gerechnet: Bei g = 25 cm ist 1/b = 1/10 − 1/25 = 0,10 − 0,04 = 0,06 1/cm, also **b ≈ 16,7 cm**. Der Schirm landete zwischen 16 und 17 cm. Das Bild ist B = 2,5 cm · 16,7/25 ≈ **1,7 cm** hoch.

Schließlich hast du die Linse gewechselt: Bei **f = 15 cm** und g = 30 cm ist 1/b = 1/15 − 1/30 = 1/30, also b = 30 cm. Die Kerze steht bei 2f, das Bild auch, und es ist genauso groß wie die Flamme.`,
    zh: `导轨上放着 **f = 10 cm** 的透镜，火焰高 G = 2.5 cm。你设置了至少五个物距，每次都把光屏调清楚，并记录下数据。实验室在表格下面几行替你算好了。这里列的是光屏正好在像的位置时的理想值。实验室里你的数据会略有出入：光屏以 0.5 cm 为步长移动，光屏偏离 b 约 5 % 以内时像仍算清晰。

<table><tr><th>g</th><th>b</th><th>B</th><th>1/g + 1/b</th><th>b/g</th></tr><tr><td>15 cm</td><td>30 cm</td><td>5 cm</td><td>0.100 1/cm</td><td>2.00</td></tr><tr><td>20 cm</td><td>20 cm</td><td>2.5 cm</td><td>0.100 1/cm</td><td>1.00</td></tr><tr><td>30 cm</td><td>15 cm</td><td>1.25 cm</td><td>0.100 1/cm</td><td>0.50</td></tr></table>

你有两个发现。第一：**1/g + 1/b** 那一行每次都约为 **0.100 1/cm**，这正是 1/f = 1/(10 cm)。第二：表中 **b/g** 和 **B/G** 总是相等（B/G 是像高除以 2.5 cm）。b 比 g 大时，像就比火焰大。

然后你先算后测：g = 25 cm 时，1/b = 1/10 − 1/25 = 0.10 − 0.04 = 0.06 1/cm，所以 **b ≈ 16.7 cm**。光屏果然落在 16 到 17 cm 之间。像高 B = 2.5 cm · 16.7/25 ≈ **1.7 cm**。

最后你换了透镜：**f = 15 cm**、g = 30 cm 时，1/b = 1/15 − 1/30 = 1/30，所以 b = 30 cm。蜡烛在 2f 处，像也在 2f 处，而且和火焰一样大。`,
    en: `On the bench stood the lens with **f = 10 cm**; the flame is G = 2.5 cm tall. You set at least five object distances, focused the screen each time and recorded the reading. In the lower rows of the table the lab does the sums for you. These are the ideal values for a screen exactly at the image. In the lab your numbers differ slightly: the screen moves in 0.5 cm steps, and the image counts as sharp when the screen is within about 5 % of b.

<table><tr><th>g</th><th>b</th><th>B</th><th>1/g + 1/b</th><th>b/g</th></tr><tr><td>15 cm</td><td>30 cm</td><td>5 cm</td><td>0.100 1/cm</td><td>2.00</td></tr><tr><td>20 cm</td><td>20 cm</td><td>2.5 cm</td><td>0.100 1/cm</td><td>1.00</td></tr><tr><td>30 cm</td><td>15 cm</td><td>1.25 cm</td><td>0.100 1/cm</td><td>0.50</td></tr></table>

You found two things. First: the row **1/g + 1/b** shows about **0.100 1/cm** every time. That is 1/f = 1/(10 cm). Second: **b/g** and **B/G** are always equal in the table (B/G is the image size divided by 2.5 cm). If b is larger than g, the image is larger than the flame.

Then you calculated before you measured: at g = 25 cm, 1/b = 1/10 − 1/25 = 0.10 − 0.04 = 0.06 1/cm, so **b ≈ 16.7 cm**. The screen ended up between 16 and 17 cm. The image is B = 2.5 cm · 16.7/25 ≈ **1.7 cm** tall.

Finally you swapped the lens: with **f = 15 cm** and g = 30 cm, 1/b = 1/15 − 1/30 = 1/30, so b = 30 cm. The candle is at 2f, so is the image, and it is exactly as large as the flame.`
  },
  why: {
    de: `Die Linse bricht alle Strahlen von einem Punkt der Flamme so, dass sie sich wieder in einem Punkt treffen. Wo das ist, hängt davon ab, wie stark die Strahlen schon auseinanderlaufen, wenn sie die Linse erreichen – also von g.

Steht die Kerze **weit weg**, kommen die Strahlen fast parallel an. Die Linse sammelt sie dann ungefähr im Brennpunkt: b ist nur wenig größer als f. Rückt die Kerze näher, laufen die Strahlen stärker auseinander. Das Bild wandert nach hinten. Genau das steckt in der Gleichung: 1/g wird größer, also muss 1/b kleiner werden – b wächst.

Bei g = 2f gilt b = 2f, das Bild ist so groß wie die Flamme. Bei **g = 12 cm** (f = 10 cm) ist 1/b = 1/10 − 1/12 = 1/60, also b = 60 cm (gerade noch das Schienenende); das Bild ist 2,5 cm · 60/12 = 12,5 cm hoch. Je näher g an f herankommt, desto weiter rutscht das Bild weg; bei g = f kommen die Strahlen parallel heraus und es gibt gar kein Bild.

Steht die Kerze bei **g = 8 cm**, also innerhalb von f, ergibt die Rechnung 1/b = 1/10 − 1/8 = −0,025 1/cm. Ein negatives 1/b bedeutet: Die Strahlen laufen nach der Linse noch auseinander und treffen sich nirgends hinter ihr. Auf dem Schirm gibt es kein Bild; im Labor wird er nie scharf.

Zusammengefasst (f = 10 cm): **g > 2f**, z. B. 30 cm: reelles, umgekehrtes, verkleinertes Bild mit f < b < 2f. **f < g < 2f**, z. B. 15 cm: reelles, umgekehrtes, vergrößertes Bild mit b > 2f. **g < f**: kein reelles Bild; durch die Linse siehst du ein aufrechtes, vergrößertes, virtuelles.

Der Abbildungsmaßstab folgt aus der Geometrie: Der Strahl durch die Linsenmitte geht ungebrochen geradeaus. Gegenstand und Bild liegen dadurch in ähnlichen Dreiecken, und deshalb verhält sich die Bildgröße zur Gegenstandsgröße wie b zu g.`,
    zh: `透镜把从火焰上某一点发出的所有光线折射后重新会聚到一点。会聚在哪里，取决于光线到达透镜时已经散开了多少——也就是取决于 g。

蜡烛**很远**时，光线几乎是平行地射来，透镜大致把它们会聚在焦点上：b 只比 f 大一点。把蜡烛移近，光线散得更开，像就向后移动。公式里表达的正是这一点：1/g 变大，所以 1/b 必须变小——b 变大。

g = 2f 时 b = 2f，像和火焰一样大。**g = 12 cm**（f = 10 cm）时，1/b = 1/10 − 1/12 = 1/60，所以 b = 60 cm（刚好是导轨的尽头）；这时像高 2.5 cm · 60/12 = 12.5 cm。g 越接近 f，像跑得越远；g = f 时光线平行射出，根本没有像。

蜡烛在 **g = 8 cm**，也就是在 f 以内时，计算得 1/b = 1/10 − 1/8 = −0.025 1/cm。1/b 为负意味着：光线过了透镜还在发散，在透镜后面哪里也交不到一起。光屏上没有像；在实验室里光屏怎么也调不清楚。

小结（f = 10 cm）：**g > 2f**，如 30 cm：实像、倒立、缩小，f < b < 2f。**f < g < 2f**，如 15 cm：实像、倒立、放大，b > 2f。**g < f**：没有实像；透过透镜看到的是正立、放大的虚像。

放大率来自几何：通过透镜中心的光线不改变方向、径直前进。于是物和像处在相似三角形里，所以像高与物高之比等于 b 与 g 之比。`,
    en: `The lens bends all rays that come from one point of the flame so that they meet again in one point. Where that is depends on how much the rays have already spread out when they reach the lens – that is, on g.

If the candle is **far away**, the rays arrive almost parallel. The lens then gathers them roughly at the focal point: b is only a little larger than f. Move the candle closer and the rays spread more. The image moves back. That is exactly what the equation says: 1/g gets larger, so 1/b must get smaller – b grows.

At g = 2f, b = 2f and the image is as large as the flame. At **g = 12 cm** (f = 10 cm), 1/b = 1/10 − 1/12 = 1/60, so b = 60 cm (just the end of the rail); the image is 2.5 cm · 60/12 = 12.5 cm tall. The closer g gets to f, the further away the image moves; at g = f the rays leave parallel and there is no image at all.

If the candle is at **g = 8 cm**, inside f, the calculation gives 1/b = 1/10 − 1/8 = −0.025 1/cm. A negative 1/b means: after the lens the rays are still spreading and meet nowhere behind it. There is no image on the screen; in the lab it never gets sharp.

In summary (f = 10 cm): **g > 2f**, e.g. 30 cm: real, inverted, smaller image with f < b < 2f. **f < g < 2f**, e.g. 15 cm: real, inverted, larger image with b > 2f. **g < f**: no real image; through the lens you see an upright, enlarged, virtual one.

The image scale follows from geometry: the ray through the centre of the lens goes straight on without bending. Object and image therefore lie in similar triangles, and so the image size relates to the object size as b relates to g.`
  },
  formula: {
    intro: {
      de: 'Alles, was du in diesem Labor messen kannst, steckt in zwei Gleichungen. Die eine verknüpft die drei Abstände, die andere die Größen. Gilt für eine dünne Sammellinse und achsennahe Strahlen, wenn das Bild reell ist (nur für g > f), also auf einem Schirm aufgefangen werden kann.',
      zh: '你在这个实验室里能测到的一切，都包含在两个公式里。一个把三个距离联系起来，另一个把大小联系起来。它们适用于薄的凸透镜和靠近光轴的光线，并且要求像是实像（只有 g > f 时），也就是能用光屏接收到。',
      en: 'Everything you can measure in this lab is contained in two equations. One links the three distances, the other the sizes. They hold for a thin converging lens and rays close to the axis, when the image is real (only for g > f), that is, can be caught on a screen.'
    },
    eq: '1/f = 1/g + 1/b      B/G = b/g',
    read: {
      de: '1 durch f gleich 1 durch g plus 1 durch b. – B durch G gleich b durch g. Umgestellt: f = g·b / (g + b) und B = G · b/g.',
      zh: '1/f 等于 1/g 加 1/b。——B 比 G 等于 b 比 g。变形后：f = g·b / (g + b)，B = G · b/g。',
      en: '1 over f equals 1 over g plus 1 over b. – B over G equals b over g. Rearranged: f = g·b / (g + b) and B = G · b/g.'
    },
    symbols: [
      ['f', { de: 'Brennweite der Linse, in cm oder m', zh: '透镜的焦距，单位 cm 或 m', en: 'focal length of the lens, in cm or m' }],
      ['g', { de: 'Gegenstandsweite: Abstand Gegenstand – Linse, in cm', zh: '物距：物体到透镜的距离，单位 cm', en: 'object distance: object to lens, in cm' }],
      ['b', { de: 'Bildweite: Abstand Linse – scharfes Bild, in cm', zh: '像距：透镜到清晰的像的距离，单位 cm', en: 'image distance: lens to sharp image, in cm' }],
      ['G, B', { de: 'Gegenstandsgröße und Bildgröße, in cm (hier G = 2,5 cm)', zh: '物高和像高，单位 cm（这里 G = 2.5 cm）', en: 'object size and image size, in cm (here G = 2.5 cm)' }]
    ],
    example: {
      de: `Eine Linse hat f = 15 cm, die Kerze steht bei g = 25 cm.

1/b = 1/15 − 1/25 = 5/75 − 3/75 = 2/75, also b = 75/2 cm = **37,5 cm**. Das Bild ist größer als die Flamme: B = 2,5 cm · 37,5/25 = **3,75 cm**.

Rückwärts: Du hast g = 30 cm und b = 15 cm gemessen. Dann ist f = 30 · 15 / (30 + 15) cm = 450/45 cm = **10 cm**.

Die **Brechkraft** der Linse ist D = 1/f, mit f in **Metern**. Bei f = 10 cm = 0,1 m ist D = **10 dpt**.`,
      zh: `一块透镜 f = 15 cm，蜡烛在 g = 25 cm 处。

1/b = 1/15 − 1/25 = 5/75 − 3/75 = 2/75，所以 b = 75/2 cm = **37.5 cm**。像比火焰大：B = 2.5 cm · 37.5/25 = **3.75 cm**。

反过来：你测得 g = 30 cm、b = 15 cm。那么 f = 30 · 15 / (30 + 15) cm = 450/45 cm = **10 cm**。

透镜的**光焦度**是 D = 1/f，f 以**米**为单位。f = 10 cm = 0.1 m 时，D = **10 dpt**。`,
      en: `A lens has f = 15 cm, the candle is at g = 25 cm.

1/b = 1/15 − 1/25 = 5/75 − 3/75 = 2/75, so b = 75/2 cm = **37.5 cm**. The image is larger than the flame: B = 2.5 cm · 37.5/25 = **3.75 cm**.

Backwards: you measured g = 30 cm and b = 15 cm. Then f = 30 · 15 / (30 + 15) cm = 450/45 cm = **10 cm**.

The **refractive power** of the lens is D = 1/f, with f in **metres**. For f = 10 cm = 0.1 m, D = **10 dpt**.`
    },
    deeper: {
      de: 'Warum symmetrisch? In 1/f = 1/g + 1/b dürfen g und b vertauscht werden. Wenn du Kerze und Schirm tauschst (g = 15 cm, b = 30 cm wird zu g = 30 cm, b = 15 cm), bleibt die Gleichung richtig: Lichtwege sind umkehrbar. Das erklärt auch: Bei festem Abstand Kerze–Schirm (hier 45 cm) gibt es zwei Linsenstellungen mit scharfem Bild, g = 15 cm mit großem und g = 30 cm mit kleinem Bild.',
      zh: '为什么对称？在 1/f = 1/g + 1/b 里，g 和 b 可以互换。把蜡烛和光屏对调（g = 15 cm、b = 30 cm 变成 g = 30 cm、b = 15 cm），公式仍然成立：光路是可逆的。这也说明：蜡烛和光屏的距离固定（这里 45 cm）时，透镜有两个位置能成清晰的像，g = 15 cm 时像大，g = 30 cm 时像小。',
      en: 'Why symmetric? In 1/f = 1/g + 1/b, g and b may be swapped. If you swap candle and screen (g = 15 cm, b = 30 cm becomes g = 30 cm, b = 15 cm), the equation still holds: light paths are reversible. This also explains: for a fixed candle–screen distance (here 45 cm) there are two lens positions with a sharp image, g = 15 cm with a large image and g = 30 cm with a small one.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1/f = 1/(g + b), also ist f = g + b.“', zh: '“1/f = 1/(g + b)，所以 f = g + b。”', en: '"1/f = 1/(g + b), so f = g + b."' },
      fix: {
        de: 'Man darf Brüche nicht so zusammenfassen: 1/g + 1/b ist nicht 1/(g + b). Bei g = 30 cm und b = 15 cm ergibt die richtige Rechnung f = 10 cm, die falsche f = 45 cm. Erst 1/g und 1/b einzeln, dann addieren.',
        zh: '分数不能这样合并：1/g + 1/b 不等于 1/(g + b)。g = 30 cm、b = 15 cm 时，正确的算法得 f = 10 cm，错误的算法得 f = 45 cm。要先分别算出 1/g 和 1/b，再相加。',
        en: 'You cannot combine fractions like that: 1/g + 1/b is not 1/(g + b). For g = 30 cm and b = 15 cm the right calculation gives f = 10 cm, the wrong one f = 45 cm. Work out 1/g and 1/b separately first, then add.'
      }
    },
    {
      claim: { de: '„In der Tabelle steht 0,097 statt 0,100 – die Gleichung stimmt also nicht.“', zh: '“表里是 0.097 而不是 0.100——所以公式不对。”', en: '"The table says 0.097 instead of 0.100 – so the equation is wrong."' },
      fix: {
        de: 'Du kannst den Schirm nur ungefähr an die schärfste Stelle stellen; das Bild gilt schon als scharf, wenn der Schirm bis etwa 5 % von b danebensteht (und er bewegt sich nur in 0,5-cm-Schritten). Auch b hat dann diesen kleinen Fehler. Entscheidend ist, dass **alle** Werte dicht bei 0,100 liegen und nicht systematisch wandern.',
        zh: '光屏只能大致放在最清晰的位置；光屏偏离 b 约 5 % 以内时，像仍算清晰（光屏只以 0.5 cm 为步长移动），b 也就带有这个小误差。任何测量都有这样的偏差。关键是**所有**数值都紧靠 0.100，而且没有朝一个方向系统地漂移。',
        en: 'You can only place the screen roughly at the sharpest point; the image already counts as sharp when the screen is within about 5 % of b (and it moves only in 0.5 cm steps). Then b carries that small error too. Every measurement has such deviations. What matters is that **all** values lie close to 0.100 and do not drift in one direction.'
      }
    },
    {
      claim: { de: '„Brechkraft: f = 10 cm, also D = 1/10 = 0,1 dpt.“', zh: '“光焦度：f = 10 cm，所以 D = 1/10 = 0.1 dpt。”', en: '"Refractive power: f = 10 cm, so D = 1/10 = 0.1 dpt."' },
      fix: {
        de: 'Für die Dioptrie muss f in **Metern** stehen: f = 0,1 m, also D = 1/0,1 m = 10 dpt. Wer Zentimeter einsetzt, ist um den Faktor 100 daneben.',
        zh: '算屈光度时 f 必须用**米**：f = 0.1 m，所以 D = 1/0.1 m = 10 dpt。代入厘米就会差 100 倍。',
        en: 'For the dioptre, f must be in **metres**: f = 0.1 m, so D = 1/0.1 m = 10 dpt. Using centimetres puts you off by a factor of 100.'
      }
    },
    {
      claim: { de: '„Bei g = 8 cm ist b negativ, also steht das Bild vor der Linse und der Schirm muss nur nach vorn.“', zh: '“g = 8 cm 时 b 为负，所以像在透镜前面，光屏只要放到前面就行。”', en: '"At g = 8 cm b is negative, so the image is in front of the lens and the screen just has to go to the front."' },
      fix: {
        de: 'Ein negatives b heißt: Es gibt kein reelles Bild. Die Strahlen laufen nach der Linse auseinander. Nur durch die Linse hindurch siehst du ein aufrechtes, vergrößertes Bild, aber nicht auf einem Schirm.',
        zh: 'b 为负的意思是：没有实像。光线过了透镜还在发散。只有从后面透过透镜看，才能看到正立放大的像——它没法用光屏接收。',
        en: 'A negative b means: there is no real image. After the lens the rays are still spreading. Only when you look through the lens from behind do you see an upright, enlarged image – it cannot be caught on a screen.'
      }
    }
  ],
  life: {
    de: `**Fotoapparat:** Der Sensor liegt in einem festen Abstand hinter dem Objektiv, nämlich dort, wo das Bild entstehen soll. Beim Scharfstellen ändert man b so, dass es zu g passt. Für nähere Gegenstände wird b größer, die Linse rückt weiter vom Sensor weg.

**Beamer und Diaprojektor:** Das Dia steht knapp außerhalb von f. Dann ist b groß und das Bild auf der Wand viel größer als das Dia. Dabei steht es auf dem Kopf, darum wird das Dia verkehrt herum eingelegt.

Auf dem Brillenpass steht die Brechkraft in dpt. In der nächsten Lektion, „Zerstreuungslinsen“, arbeitest du mit einer Linse, die das Licht nicht sammelt, sondern streut. Dort gilt die Gleichung auch, aber mit einem anderen Ergebnis.`,
    zh: `**照相机：** 传感器固定在镜头后面，正好是像应该成在的地方。对焦时就是改变 b，使它与 g 相配。物体越近，b 越大，透镜就要离传感器更远。

**投影仪和幻灯机：** 幻灯片放在刚好比 f 远一点的地方。这时 b 很大，墙上的像比幻灯片大得多。像是倒立的，所以幻灯片要倒着放进去。

验光单上写的是以 dpt 为单位的光焦度。下一课“凹透镜”里，你会遇到一种不会聚光、而是使光线发散的透镜。公式在那里也适用，但结果不同。`,
    en: `**Camera:** The sensor sits at a fixed distance behind the lens, exactly where the image is meant to form. When you focus, you change b so that it fits g. For nearer objects b gets larger, so the lens moves further from the sensor.

**Beamer and slide projector:** The slide sits just beyond f. Then b is large and the image on the wall is much larger than the slide. It is upside down, which is why the slide is put in upside down.

A glasses prescription gives the refractive power in dpt. In the next lesson, "Diverging lenses", you work with a lens that does not gather light but spreads it. The equation holds there too, but with a different result.`
  },
  quiz: [
    {
      q: { de: 'Eine dünne Sammellinse hat f = 12 cm. Eine Kerze steht bei g = 36 cm. Bei welcher Bildweite b liegt das scharfe Bild?', zh: '一块薄凸透镜 f = 12 cm。蜡烛在 g = 36 cm 处。清晰的像在像距 b 为多少处？', en: 'A thin converging lens has f = 12 cm. A candle stands at g = 36 cm. At which image distance b is the sharp image?' },
      options: [
        { de: 'b = 18 cm', zh: 'b = 18 cm', en: 'b = 18 cm' },
        { de: 'b = 24 cm', zh: 'b = 24 cm', en: 'b = 24 cm' },
        { de: 'b = 9 cm', zh: 'b = 9 cm', en: 'b = 9 cm' },
        { de: 'b = 48 cm', zh: 'b = 48 cm', en: 'b = 48 cm' }
      ],
      answer: 0,
      explain: { de: '1/b = 1/12 − 1/36 = 3/36 − 1/36 = 2/36 = 1/18, also b = 18 cm. 48 cm wäre g + f, 24 cm das Ergebnis von „g − f“.', zh: '1/b = 1/12 − 1/36 = 3/36 − 1/36 = 2/36 = 1/18，所以 b = 18 cm。48 cm 是 g + f，24 cm 是“g − f”的结果。', en: '1/b = 1/12 − 1/36 = 3/36 − 1/36 = 2/36 = 1/18, so b = 18 cm. 48 cm would be g + f, 24 cm the result of "g − f".' }
    },
    {
      q: { de: 'Ein Gegenstand der Höhe G = 3 cm steht bei g = 36 cm. Sein scharfes Bild liegt bei b = 18 cm. Wie hoch ist das Bild?', zh: '高 G = 3 cm 的物体在 g = 36 cm 处，清晰的像在 b = 18 cm 处。像有多高？', en: 'An object of height G = 3 cm stands at g = 36 cm. Its sharp image is at b = 18 cm. How tall is the image?' },
      options: [
        { de: '1,5 cm', zh: '1.5 cm', en: '1.5 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '6 cm', zh: '6 cm', en: '6 cm' },
        { de: '12 cm', zh: '12 cm', en: '12 cm' }
      ],
      answer: 0,
      explain: { de: 'B = G · b/g = 3 cm · 18/36 = 1,5 cm. Das Bild ist kleiner, weil b kleiner als g ist.', zh: 'B = G · b/g = 3 cm · 18/36 = 1.5 cm。b 比 g 小，所以像更小。', en: 'B = G · b/g = 3 cm · 18/36 = 1.5 cm. The image is smaller because b is smaller than g.' }
    },
    {
      q: { de: 'Eine Sammellinse hat die Brechkraft D = 5 dpt. Welche Brennweite hat sie?', zh: '一块凸透镜的光焦度为 D = 5 dpt。它的焦距是多少？', en: 'A converging lens has a refractive power of D = 5 dpt. What is its focal length?' },
      options: [
        { de: 'f = 20 cm', zh: 'f = 20 cm', en: 'f = 20 cm' },
        { de: 'f = 5 cm', zh: 'f = 5 cm', en: 'f = 5 cm' },
        { de: 'f = 50 cm', zh: 'f = 50 cm', en: 'f = 50 cm' },
        { de: 'f = 2 cm', zh: 'f = 2 cm', en: 'f = 2 cm' }
      ],
      answer: 0,
      explain: { de: 'f = 1/D = 1/5 m = 0,2 m = 20 cm.', zh: 'f = 1/D = 1/5 m = 0.2 m = 20 cm。', en: 'f = 1/D = 1/5 m = 0.2 m = 20 cm.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 2.5 * 30 / 15, note: 'B at g=15, f=10: b=30' },
    { v: 30, calc: () => 1 / (1 / 10 - 1 / 15), note: 'b at g=15, f=10' },
    { v: 0.1, calc: () => 1 / 15 + 1 / 30, note: '1/g+1/b = 1/f' },
    { v: 2, calc: () => 30 / 15, note: 'b/g at g=15' },
    { v: 1, calc: () => 20 / 20, note: 'b/g at g=20' },
    { v: 0.5, calc: () => 15 / 30, note: 'b/g at g=30' },
    { v: 15, calc: () => 1 / (1 / 10 - 1 / 30), note: 'b at g=30, f=10' },
    { v: 1.25, calc: () => 2.5 * 15 / 30, note: 'B at g=30' },
    { v: 0.04, calc: () => 1 / 25, note: '1/25' },
    { v: 0.06, calc: () => 1 / 10 - 1 / 25, note: '1/b at g=25' },
    { v: 16.7, calc: () => 1 / 0.06, approx: true, note: 'b at g=25' },
    { v: 1.7, calc: () => 2.5 * (1 / 0.06) / 25, approx: true, note: 'B at g=25' },
    { v: 30, calc: () => 1 / (1 / 15 - 1 / 30), note: 'b at f=15, g=30' },
    { v: 60, calc: () => 1 / (1 / 10 - 1 / 12), note: 'b at g=12' },
    { v: 12.5, calc: () => 2.5 * 60 / 12, note: 'B at g=12' },
    { v: -0.025, calc: () => 1 / 10 - 1 / 8, note: '1/b at g=8' },
    { v: 37.5, calc: () => 1 / (1 / 15 - 1 / 25), note: 'example b' },
    { v: 3.75, calc: () => 2.5 * 37.5 / 25, note: 'example B' },
    { v: 10, calc: () => 30 * 15 / (30 + 15), note: 'f from g, b' },
    { v: 45, calc: () => 30 + 15, note: 'wrong f = g + b' },
    { v: 450, calc: () => 30 * 15, note: 'g·b' },
    { v: 18, calc: () => 1 / (1 / 12 - 1 / 36), note: 'quiz 1' },
    { v: 24, calc: () => 36 - 12, note: 'quiz 1 wrong' },
    { v: 48, calc: () => 36 + 12, note: 'quiz 1 wrong' },
    { v: 1.5, calc: () => 3 * 18 / 36, note: 'quiz 2' },
    { v: 0.2, calc: () => 1 / 5, note: 'quiz 3 f in m' },
    { v: 0.025, calc: () => 1 / 8 - 1 / 10, note: '|1/b| at g=8' },
    { v: 75, calc: () => 15 * 25 / 5, note: 'common denominator lcm(15,25)' },
    { v: 45, calc: () => 15 + 30, note: 'candle-screen distance' },
    { v: 12.5, calc: () => 2.5 * 60 / 12, note: 'B at g=12 (repeat)' }
  ]
});
