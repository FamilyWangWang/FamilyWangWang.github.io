/* O-C05 · Wissen: Der Winkelspiegel / 角镜 / The angle mirror */
Lab.deep({
  id: 'O-C05',
  lead: {
    de: 'Stehen zwei [[spiegel|Spiegel]] im Winkel β zueinander, wird das Licht zwischen ihnen mehrfach hin und her [[reflexion|reflektiert]]. Die Kerze erscheint dadurch mehrmals – und zwar auf einem Kreis um die Kante, an der sich die Spiegel treffen. Passt der Winkel β genau ganzzahlig oft in 360° und steht die Kerze auf der Winkelhalbierenden (wie im Labor), gilt: **Anzahl der Bilder = 360° : β − 1**.',
    zh: '两面[[spiegel]]成夹角 β 摆放时，光在它们之间多次来回[[reflexion]]。于是蜡烛出现好几次——这些像位于以两镜交线为中心的一个圆上。如果 360° 恰好能被 β 整除，并且蜡烛位于角平分线上（如实验中那样），则：**像的个数 = 360° ÷ β − 1**。',
    en: 'If two [[spiegel|mirrors]] stand at an angle β to each other, the light is [[reflexion|reflected]] back and forth between them several times. The candle therefore appears several times – on a circle around the edge where the mirrors meet. If β fits into 360° a whole number of times and the candle stands on the bisector (as in the lab), then **number of images = 360° ÷ β − 1**.'
  },
  seen: {
    de: `Zuerst standen die Spiegel bei β = 180° in einer Ebene, wie ein einziger Spiegel. Die Anzeige im Labor rechnet dann 360° : 180° = 2: zwei Kerzen im Kreis, eine echte und **ein Bild**.

Dann solltest du vorhersagen, was bei 90° passiert. Es sind **3 Bilder**: 360° : 90° = 4 Kerzen im Kreis, davon eine echte.

Danach hast du den Winkel so eingestellt, dass 7 Bilder entstehen. Das gelang bei β = 45°: 360° : 45° = 8, also 7 Bilder. Auf der Skizze von oben siehst du die 8 Kerzen gleichmäßig auf einem Kreis verteilt, die echte hell, die Bilder blass.

Schließlich hast du mit den Schaltflächen bei „Winkel zwischen den Spiegeln“ alle Winkel durchgeschaltet, die das Labor anbietet. Das ergibt diese Tabelle:

<table><tr><th>β</th><th>360° : β</th><th>Bilder</th></tr><tr><td>180°</td><td>2</td><td>1</td></tr><tr><td>90°</td><td>4</td><td>3</td></tr><tr><td>60°</td><td>6</td><td>5</td></tr><tr><td>45°</td><td>8</td><td>7</td></tr><tr><td>36°</td><td>10</td><td>9</td></tr><tr><td>30°</td><td>12</td><td>11</td></tr></table>

Halbiert man den Winkel von 60° auf 30°, wächst die Zahl der Kerzen im Kreis von 6 auf 12 – sie verdoppelt sich. Die Bilder werden dagegen nicht ganz verdoppelt (5 auf 11), weil immer die echte Kerze abgezogen wird. Bei 60° bilden die Kerze und ihre 5 Bilder einen sechszähligen Stern.`,
    zh: `一开始两面镜子在 β = 180° 时处于同一平面，就像一面镜子。实验里的显示算出 360° ÷ 180° = 2：圆上有两支蜡烛，一支真的，**一个像**。

然后你要预测 90° 时会怎样。结果是 **3 个像**：360° ÷ 90° = 4，圆上有 4 支蜡烛，其中一支是真的。

接着你调节夹角，使它出现 7 个像。β = 45° 时做到了：360° ÷ 45° = 8，所以有 7 个像。在俯视示意图中，8 支蜡烛均匀分布在一个圆上，真的那支颜色鲜亮，像则较淡。

最后你用“两镜之间的夹角”旁的按钮把实验提供的各个夹角依次试了一遍，得到这张表：

<table><tr><th>β</th><th>360° ÷ β</th><th>像</th></tr><tr><td>180°</td><td>2</td><td>1</td></tr><tr><td>90°</td><td>4</td><td>3</td></tr><tr><td>60°</td><td>6</td><td>5</td></tr><tr><td>45°</td><td>8</td><td>7</td></tr><tr><td>36°</td><td>10</td><td>9</td></tr><tr><td>30°</td><td>12</td><td>11</td></tr></table>

把夹角从 60° 减半到 30°，圆上的蜡烛数从 6 增加到 12——正好加倍。而像的个数并不是正好加倍（5 变成 11），因为总要减去那支真的蜡烛。60° 时，蜡烛和它的 5 个像组成一个六重对称的星形。`,
    en: `At first the mirrors were in one plane at β = 180°, like a single mirror. The display in the lab then works out 360° ÷ 180° = 2: two candles in the circle, one real and **one image**.

Then you were to predict what happens at 90°. There are **3 images**: 360° ÷ 90° = 4 candles in the circle, one of them real.

Next you set the angle so that 7 images appear. That worked at β = 45°: 360° ÷ 45° = 8, so 7 images. In the sketch from above you see the 8 candles spread evenly on a circle, the real one bright and the images pale.

Finally you used the buttons under "Angle between the mirrors" to step through all the angles the lab offers. That gives this table:

<table><tr><th>β</th><th>360° ÷ β</th><th>images</th></tr><tr><td>180°</td><td>2</td><td>1</td></tr><tr><td>90°</td><td>4</td><td>3</td></tr><tr><td>60°</td><td>6</td><td>5</td></tr><tr><td>45°</td><td>8</td><td>7</td></tr><tr><td>36°</td><td>10</td><td>9</td></tr><tr><td>30°</td><td>12</td><td>11</td></tr></table>

If you halve the angle from 60° to 30°, the number of candles in the circle grows from 6 to 12 – it doubles. The number of images does not quite double (5 to 11), because the real candle is always subtracted. At 60° the candle and its 5 images form a six-fold star.`
  },
  why: {
    de: `Ein einzelner Spiegel liefert nach dem [[reflexionsgesetz|Reflexionsgesetz]] ein Bild, das ebenso weit hinter dem Spiegel liegt, wie die Kerze davor steht. Bei zwei Spiegeln wird dieses Bild vom anderen Spiegel noch einmal gespiegelt – und dieses neue Bild wieder vom ersten, und so weiter.

Jede Spiegelung dreht das Bild auf demselben Kreis um die Kante der Spiegel weiter. Das Ergebnis ist ein regelmäßiges Muster: Die Kerze steht auf der Winkelhalbierenden, und die Bilder folgen im Abstand β rund um den Kreis. Bei einem Winkel, der 360° genau teilt, schließt sich der Kreis lückenlos – die letzte Spiegelung trifft genau auf ein Bild, das es schon gibt. Dann ist Schluss, und man zählt 360° : β Kerzen, von denen eine echt ist.

Am Beispiel β = 90° kannst du es nachverfolgen: Zwei der drei Bilder entstehen durch eine einzige Spiegelung, eines pro Spiegel. Das dritte liegt der Kerze genau gegenüber, auf der anderen Seite der Kante. Es entsteht erst, wenn das Licht nacheinander an beiden Spiegeln reflektiert wurde. Bei 60° sind es 5 Bilder: je 2 durch eine und durch zwei Spiegelungen, das letzte durch drei Spiegelungen – es entsteht auf beiden Wegen an derselben Stelle.

Wie bei jedem Spiegel sind alle Bilder **virtuell**: Dort, wo du sie siehst, ist keine Kerze, und es kommt auch kein Licht von dort. Das Licht läuft nur so, als käme es von dort.

Je kleiner der Winkel, desto öfter wird das Licht gespiegelt, bevor es den Raum zwischen den Spiegeln verlässt. Das erklärt, warum es bei kleinem β mehr Bilder gibt.

Die Formel gilt nur, wenn 360° : β eine ganze Zahl ist (wie bei den Winkeln in der Tabelle). Sonst überlappen sich Bilder, oder die Anordnung ist nicht mehr symmetrisch – dafür taugt die einfache Zählregel nicht mehr. Außerdem zählt sie die Kerze auf der Winkelhalbierenden, so wie im Labor. Ist 360° : β ungerade und steht die Kerze woanders, fallen die beiden letzten Bilder nicht mehr zusammen, und es gibt ein Bild mehr.`,
    zh: `根据[[reflexionsgesetz]]，一面镜子给出的像，位于镜后，与蜡烛在镜前的距离相同。有两面镜子时，这个像又被另一面镜子再成一次像——这个新像又被第一面镜子成像，如此继续。

每一次反射都把像沿着同一个以两镜交线为中心的圆再转一段。结果是一个规则的图案：蜡烛位于角平分线上，各个像沿圆周每隔 β 出现一个。如果这个夹角恰好能整除 360°，圆就严丝合缝地闭合——最后一次反射正好落在一个已有的像上。到这里就结束了，数一数共有 360° ÷ β 支蜡烛，其中一支是真的。

以 β = 90° 为例可以追踪一下：三个像中有两个只经过一次反射，每面镜子各产生一个。第三个正好在蜡烛的对面，位于交线的另一侧。只有当光先后在两面镜子上都反射过之后，它才会形成。60° 时有 5 个像：经过一次和两次反射的各有 2 个，最后一个经过三次反射——它沿两条路径都落在同一位置。

和任何镜子一样，所有的像都是**虚像**：你看到它们的地方没有蜡烛，也没有光从那里发出。光只是沿着好像来自那里的方向传播。

夹角越小，光在离开两镜之间的空间之前被反射的次数就越多。这就解释了为什么 β 小时像更多。

这个公式只有在 360° ÷ β 是整数时才成立（比如表中的那些夹角）。否则像会互相重叠，或者排列不再对称——简单的计数规则就不适用了。此外，这个规则数的是位于角平分线上的蜡烛，和实验里一样。如果 360° ÷ β 是奇数而蜡烛不在角平分线上，最后两个像就不再重合，会多出一个像。`,
    en: `By the [[reflexionsgesetz|law of reflection]], a single mirror gives an image as far behind the mirror as the candle stands in front of it. With two mirrors, this image is reflected once more by the other mirror – and this new image again by the first one, and so on.

Each reflection moves the image on along the same circle around the edge of the mirrors. The result is a regular pattern: the candle stands on the bisector, and the images follow at a distance β around the circle. If the angle divides 360° exactly, the circle closes without a gap – the last reflection lands exactly on an image that already exists. Then it is over, and you count 360° ÷ β candles, one of which is real.

You can follow this for β = 90°: two of the three images come from a single reflection, one per mirror. The third lies exactly opposite the candle, on the other side of the edge. It forms only after the light has been reflected at both mirrors one after the other. At 60° there are 5 images: 2 each from one and from two reflections, the last from three reflections – it lands in the same place by both routes.

As with every mirror, all the images are **virtual**: where you see them there is no candle, and no light comes from there. The light only travels as if it came from there.

The smaller the angle, the more often the light is reflected before it leaves the space between the mirrors. That explains why there are more images at a small β.

The formula holds only if 360° ÷ β is a whole number (as for the angles in the table). Otherwise images overlap or the arrangement is no longer symmetric – and the simple counting rule fails. Besides, the rule counts a candle on the bisector, as in the lab. If 360° ÷ β is odd and the candle stands elsewhere, the last two images no longer coincide, and there is one image more.`
  },
  formula: {
    intro: {
      de: 'Die Kerzen stehen gleichmäßig auf einem Vollkreis von 360°, jeweils im Abstand β. Also passen 360° : β Kerzen hinein. Eine davon ist die echte, der Rest sind Bilder.',
      zh: '蜡烛均匀分布在 360° 的整圆上，相邻两支相隔 β。所以圆上共有 360° ÷ β 支蜡烛。其中一支是真的，其余都是像。',
      en: 'The candles stand evenly on a full circle of 360°, each at a distance β from the next. So 360° ÷ β candles fit in. One of them is the real one, the rest are images.'
    },
    eq: 'n = 360° / β − 1',
    read: {
      de: 'Anzahl der Bilder gleich 360 Grad durch β minus eins (nur wenn 360° : β ganzzahlig ist und die Kerze auf der Winkelhalbierenden steht). Umgekehrt: β = 360° / (n + 1).',
      zh: '像的个数等于 360 度除以 β 再减 1（仅当 360° ÷ β 为整数且蜡烛在角平分线上时）。反过来：β = 360° / (n + 1)。',
      en: 'number of images equals 360 degrees over β minus one (only if 360° ÷ β is a whole number and the candle is on the bisector). The other way round: β = 360° / (n + 1).'
    },
    symbols: [
      ['n', { de: 'Anzahl der Bilder (ohne die echte Kerze)', zh: '像的个数（不含真实的蜡烛）', en: 'number of images (not counting the real candle)' }],
      ['β', { de: 'Winkel zwischen den beiden Spiegeln in Grad (°)', zh: '两面镜子之间的夹角，单位度（°）', en: 'angle between the two mirrors in degrees (°)' }]
    ],
    example: {
      de: `Bei β = 36° (einer der Winkel im Labor): 360° : 36° = 10 Kerzen im Kreis, also n = 10 − 1 = **9 Bilder**.

Umgekehrt: Du willst 7 Bilder. Dann brauchst du 7 + 1 = 8 Kerzen im Kreis, also β = 360° : 8 = **45°** – genau das, was du eingestellt hast.

Bei 90° rechnest du 360° : 90° = 4, also n = 3. Das ist die Antwort auf die Vorhersage.

Bei 20° (im Labor nicht einstellbar, also eine reine Rechnung): 360° : 20° = 18 Kerzen im Kreis, also n = 18 − 1 = **17 Bilder**.`,
      zh: `β = 36° 时（实验中的一个夹角）：360° ÷ 36° = 10，圆上有 10 支蜡烛，所以 n = 10 − 1 = **9 个像**。

反过来：你想要 7 个像。那圆上就要有 7 + 1 = 8 支蜡烛，所以 β = 360° ÷ 8 = **45°**——正是你所调的值。

90° 时：360° ÷ 90° = 4，所以 n = 3。这就是预测题的答案。

20° 时（实验里调不出来，所以只是计算）：360° ÷ 20° = 18，圆上有 18 支蜡烛，所以 n = 18 − 1 = **17 个像**。`,
      en: `At β = 36° (one of the angles in the lab): 360° ÷ 36° = 10 candles in the circle, so n = 10 − 1 = **9 images**.

The other way round: you want 7 images. Then you need 7 + 1 = 8 candles in the circle, so β = 360° ÷ 8 = **45°** – exactly what you set.

At 90° you work out 360° ÷ 90° = 4, so n = 3. That is the answer to the prediction.

At 20° (it cannot be set in the lab, so this is a pure calculation): 360° ÷ 20° = 18 candles in the circle, so n = 18 − 1 = **17 images**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei 90° sind es 4 Bilder, denn 360° : 90° = 4.“', zh: '“90° 时有 4 个像，因为 360° ÷ 90° = 4。”', en: '"At 90° there are 4 images, because 360° ÷ 90° = 4."' },
      fix: {
        de: 'Die 4 zählt alle Kerzen im Kreis, auch die echte. Bilder sind nur die anderen: 4 − 1 = 3. Das „−1“ in der Formel darf man nicht vergessen.',
        zh: '这个 4 把圆上所有的蜡烛都算进去了，包括真的那支。像只是其余的：4 − 1 = 3。公式里的“−1”不能忘。',
        en: 'The 4 counts all the candles in the circle, including the real one. Only the others are images: 4 − 1 = 3. Do not forget the "−1" in the formula.'
      }
    },
    {
      claim: { de: '„Bei 180° sieht man gar kein Bild, denn die Spiegel sind ja nur eine Wand.“', zh: '“180° 时根本没有像，因为两面镜子就只是一堵墙。”', en: '"At 180° you see no image at all, because the mirrors are just one wall."' },
      fix: {
        de: 'Eine einzige Spiegelfläche liefert ein Bild. Die Formel stimmt auch hier: 360° : 180° − 1 = 1. Der ebene Spiegel ist der Sonderfall von zwei Spiegeln im Winkel 180°.',
        zh: '一块镜面就能给出一个像。公式在这里也成立：360° ÷ 180° − 1 = 1。平面镜就是两面镜子夹角为 180° 的特殊情形。',
        en: 'A single mirror surface gives one image. The formula works here too: 360° ÷ 180° − 1 = 1. The plane mirror is the special case of two mirrors at 180°.'
      }
    },
    {
      claim: { de: '„Bei 50° sind es 360° : 50° − 1 = 6,2 Bilder.“', zh: '“50° 时有 360° ÷ 50° − 1 = 6.2 个像。”', en: '"At 50° there are 360° ÷ 50° − 1 = 6.2 images."' },
      fix: {
        de: 'Man kann nie 6,2 Bilder sehen. Die Formel gilt nur, wenn β genau in 360° passt. Bei 50° tut es das nicht, die Bilder schließen den Kreis nicht sauber, und man muss die Spiegelungen einzeln nachverfolgen. Bei den Winkeln aus dem Labor ist die Zahl dagegen immer ganz.',
        zh: '像不可能有 6.2 个。公式只有在 β 恰好能整除 360° 时才成立。50° 不满足，像无法恰好闭合成圆，必须逐次追踪每一次反射。实验里的那些夹角算出来总是整数。',
        en: 'You can never see 6.2 images. The formula holds only if β fits into 360° exactly. At 50° it does not, the images do not close the circle cleanly, and you have to follow the reflections one by one. For the angles in the lab, however, the number is always whole.'
      }
    },
    {
      claim: { de: '„Die Bilder sind echte Kerzen hinter den Spiegeln.“', zh: '“这些像是镜子后面真实存在的蜡烛。”', en: '"The images are real candles behind the mirrors."' },
      fix: {
        de: 'Hinter den Spiegeln steht keine Kerze. Die Bilder sind virtuell: Das Licht der einen echten Kerze wird so umgelenkt, dass es aussieht, als käme es von mehreren Stellen.',
        zh: '镜子后面并没有蜡烛。这些像是虚像：那一支真蜡烛发出的光被改变了方向，看起来就像来自好几个位置。',
        en: 'There is no candle behind the mirrors. The images are virtual: the light of the one real candle is redirected so that it looks as if it came from several places.'
      }
    }
  ],
  life: {
    de: `**Kaleidoskop:** Im Rohr stehen zwei oder mehr Spiegel in einem Winkel wie 60°. Ein paar bunte Glassplitter werden vielfach gespiegelt und ergeben ein symmetrisches Sternmuster, das sich bei jeder Drehung ändert.

**Rückstrahler:** Bei 90° passiert etwas Besonderes: Ein Lichtstrahl, der senkrecht zur Kante der beiden Spiegel verläuft, kommt nach zwei Spiegelungen parallel zu seiner ursprünglichen Richtung, aber in die Gegenrichtung zurück – egal, unter welchem Winkel er einfällt. Rückstrahler an Fahrrädern nutzen diese Idee mit Flächen, die senkrecht aufeinander stehen.

**Friseur und Anprobe:** Zwei Spiegel in einem Winkel zeigen dir deinen Hinterkopf oder deine Seiten, ohne dass du dich drehen musst.

Im nächsten Experiment geht es um den Verkehrsspiegel: Er ist nicht eben, sondern gewölbt, und zeigt dadurch mehr von der Straße.`,
    zh: `**万花筒：** 管内有两面或更多面镜子，夹角比如 60°。几片彩色玻璃碎片被多次反射，形成对称的星形图案，每转动一下图案就变化一次。

**反光器：** 90° 时有个特别的现象：垂直于两镜交线的光线，经过两次反射后，会沿平行于原来的方向、但朝相反方向返回——不管它以什么角度入射。自行车上的反光器就是用互相垂直的面来利用这个原理。

**理发店和试衣间：** 两面成一定夹角的镜子，让你不用转身就能看到后脑勺或侧面。

下一个实验讲交通反光镜：它不是平的，而是凸出的，因此能让你看到更多路面。`,
    en: `**Kaleidoscope:** inside the tube, two or more mirrors stand at an angle such as 60°. A few coloured glass splinters are reflected many times and give a symmetric star pattern that changes with every turn.

**Reflector:** something special happens at 90°: a ray that runs perpendicular to the edge of the two mirrors comes back parallel to its original direction, but travelling the opposite way, after two reflections – whatever angle it arrives at. Reflectors on bicycles use this idea with surfaces that stand at right angles to each other.

**Hairdresser and fitting room:** two mirrors at an angle show you the back or sides of your head without your having to turn.

The next experiment is about the traffic mirror: it is not flat but curved, and so shows more of the street.`
  },
  quiz: [
    {
      q: { de: 'Zwei Spiegel stehen im Winkel β = 72°. Wie viele Bilder einer Kerze entstehen, wenn sie genau auf der Winkelhalbierenden zwischen den Spiegeln steht?', zh: '两面镜子夹角 β = 72°。一支蜡烛恰好位于两镜之间的角平分线上，会形成几个像？', en: 'Two mirrors stand at an angle β = 72°. How many images form of a candle standing exactly on the bisector between the mirrors?' },
      options: [
        { de: '4', zh: '4 个', en: '4' },
        { de: '5', zh: '5 个', en: '5' },
        { de: '3', zh: '3 个', en: '3' },
        { de: '6', zh: '6 个', en: '6' }
      ],
      answer: 0,
      explain: { de: '360° : 72° = 5 Kerzen im Kreis, eine davon echt: 5 − 1 = 4 Bilder. Wer 5 sagt, hat die echte Kerze mitgezählt.', zh: '360° ÷ 72° = 5，圆上有 5 支蜡烛，其中一支是真的：5 − 1 = 4 个像。答 5 个的人把真的蜡烛也算进去了。', en: '360° ÷ 72° = 5 candles in the circle, one of them real: 5 − 1 = 4 images. Whoever says 5 counted the real candle too.' }
    },
    {
      q: { de: 'Man sieht 11 Bilder. Unter welchem Winkel stehen die Spiegel (360° soll sich durch β ganzzahlig teilen lassen)?', zh: '看到 11 个像。两面镜子的夹角是多少（要求 360° 能被 β 整除）？', en: 'You see 11 images. At what angle do the mirrors stand (360° is to be divisible by β)?' },
      options: [
        { de: '30°', zh: '30°', en: '30°' },
        { de: '33°', zh: '33°', en: '33°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '60°', zh: '60°', en: '60°' }
      ],
      answer: 0,
      explain: { de: '11 Bilder + 1 echte Kerze = 12 Kerzen im Kreis: β = 360° : 12 = 30°. 33° ginge nicht, weil 360° : 33° keine ganze Zahl ist.', zh: '11 个像 + 1 支真蜡烛 = 圆上 12 支：β = 360° ÷ 12 = 30°。33° 不行，因为 360° ÷ 33° 不是整数。', en: '11 images + 1 real candle = 12 candles in the circle: β = 360° ÷ 12 = 30°. 33° does not work, because 360° ÷ 33° is not a whole number.' }
    },
    {
      q: { de: 'Der Winkel zwischen den Spiegeln wird von 60° auf 30° halbiert. Was passiert mit der Zahl der Kerzen im Kreis (echte Kerze und Bilder zusammen)?', zh: '把两镜夹角从 60° 减半到 30°。圆上的蜡烛数（真蜡烛和像加起来）会怎样变化？', en: 'The angle between the mirrors is halved from 60° to 30°. What happens to the number of candles in the circle (real candle and images together)?' },
      options: [
        { de: 'Sie verdoppelt sich von 6 auf 12.', zh: '加倍，从 6 支变为 12 支。', en: 'It doubles from 6 to 12.' },
        { de: 'Sie halbiert sich von 6 auf 3.', zh: '减半，从 6 支变为 3 支。', en: 'It halves from 6 to 3.' },
        { de: 'Sie bleibt bei 6.', zh: '保持 6 支不变。', en: 'It stays at 6.' },
        { de: 'Sie steigt von 5 auf 11.', zh: '从 5 支增加到 11 支。', en: 'It rises from 5 to 11.' }
      ],
      answer: 0,
      explain: { de: '360° : 60° = 6 und 360° : 30° = 12: Halber Winkel – doppelt so viele Kerzen im Kreis. 5 und 11 sind die Anzahlen der Bilder, ohne die echte Kerze.', zh: '360° ÷ 60° = 6，360° ÷ 30° = 12：夹角减半，圆上蜡烛数加倍。5 和 11 是像的个数，不含真蜡烛。', en: '360° ÷ 60° = 6 and 360° ÷ 30° = 12: half the angle – twice as many candles in the circle. 5 and 11 are the numbers of images, without the real candle.' }
    }
  ],
  ledger: [
    { v: 360, calc: () => 2 * 180, note: 'full circle' },
    { v: 180, calc: () => 360 / 2, note: 'angle of plane mirror' },
    { v: 90, calc: () => 360 / 4, note: 'right angle' },
    { v: 60, calc: () => 360 / 6, note: 'kaleidoscope angle' },
    { v: 36, calc: () => 360 / 10, note: 'angle for 10 candles' },
    { v: 2, calc: () => 360 / 180, note: 'candles in circle at 180°' },
    { v: 1, calc: () => 360 / 180 - 1, note: 'images at 180°' },
    { v: 4, calc: () => 360 / 90, note: 'candles in circle at 90°' },
    { v: 3, calc: () => 360 / 90 - 1, note: 'images at 90°' },
    { v: 6, calc: () => 360 / 60, note: 'candles at 60°' },
    { v: 5, calc: () => 360 / 60 - 1, note: 'images at 60°' },
    { v: 8, calc: () => 360 / 45, note: 'candles at 45°' },
    { v: 7, calc: () => 360 / 45 - 1, note: 'images at 45°' },
    { v: 10, calc: () => 360 / 36, note: 'candles at 36°' },
    { v: 9, calc: () => 360 / 36 - 1, note: 'images at 36°' },
    { v: 12, calc: () => 360 / 30, note: 'candles at 30°' },
    { v: 11, calc: () => 360 / 30 - 1, note: 'images at 30°' },
    { v: 50, calc: () => 50, note: 'given angle in mistake' },
    { v: 6.2, calc: () => 360 / 50 - 1, note: 'wrong formula at 50°' },
    { v: 45, calc: () => 360 / 8, note: 'angle for 8 candles' },
    { v: 72, calc: () => 360 / 5, note: 'quiz 1 angle' },
    { v: 30, calc: () => 360 / 12, note: 'quiz 2 angle' },
    { v: 20, calc: () => 360 / 18, note: 'angle at 18 candles' },
    { v: 18, calc: () => 360 / 20, note: 'candles at 20°' },
    { v: 17, calc: () => 360 / 20 - 1, note: 'images at 20°' }
  ]
});
