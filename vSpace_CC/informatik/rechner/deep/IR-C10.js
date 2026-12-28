/* IR-C10 · Wissen: Bildfilter und Faltung */
Lab.deep({
  id: 'IR-C10',
  lead: {
    de: 'Ein kleines Fenster wandert über ein Bild und rechnet immer dasselbe. Mehr braucht es nicht, um zu glätten, zu schärfen oder Umrisse zu finden, und mehr ist auch der Anfang des maschinellen Sehens nicht.',
    zh: '一个小窗口在图上移动，不停地做同样的计算。要平滑、锐化或找出轮廓，这就够了。机器视觉也正是从这里开始的。',
    en: 'A small window wanders over a picture and always calculates the same thing. No more is needed to smooth, to sharpen or to find outlines, and the beginning of machine vision is no more than this either.'
  },
  seen: {
    de: 'Was drei Filter aus neun Zahlen machen:\n\n<table><tr><th>unter dem Fenster</th><th>Durchschnitt</th><th>Kantenfilter</th><th>mittlerer Wert</th></tr><tr><td>neunmal 8</td><td>8</td><td>0</td><td>8</td></tr><tr><td>eine 9 in der Mitte, achtmal 1</td><td>1,9</td><td>9</td><td>1</td></tr><tr><td>dreimal 8, sechsmal 1, in der Mitte 1</td><td>3,3</td><td>7</td><td>1</td></tr></table>\n\nBeim Kantenfilter fällt das Minus weg, und das Ergebnis wird durch 3 geteilt und bei 9 abgeschnitten.',
    zh: '三种滤镜怎样处理九个数：\n\n<table><tr><th>窗口下面</th><th>平均值</th><th>边缘滤镜</th><th>中位数</th></tr><tr><td>九个 8</td><td>8</td><td>0</td><td>8</td></tr><tr><td>中间一个 9，周围八个 1</td><td>1.9</td><td>9</td><td>1</td></tr><tr><td>三个 8，六个 1，中间是 1</td><td>3.3</td><td>7</td><td>1</td></tr></table>\n\n边缘滤镜的结果去掉负号，除以 3，超过 9 的算 9。',
    en: 'What three filters make of nine numbers:\n\n<table><tr><th>under the window</th><th>mean</th><th>edge filter</th><th>middle value</th></tr><tr><td>nine times 8</td><td>8</td><td>0</td><td>8</td></tr><tr><td>a 9 in the middle, eight times 1</td><td>1.9</td><td>9</td><td>1</td></tr><tr><td>three times 8, six times 1, 1 in the middle</td><td>3.3</td><td>7</td><td>1</td></tr></table>\n\nWith the edge filter the minus is dropped, and the result is divided by 3 and cut off at 9.'
  },
  why: {
    de: '**Warum macht der Durchschnitt weich?** An einer Kante liegen im Fenster helle und dunkle Pixel gemischt. Der Durchschnitt liegt dazwischen. So entstehen Zwischenstufen, wo vorher ein Sprung war. Auf einer gleichmäßigen Fläche sind alle neun gleich, und ihr Durchschnitt ist wieder dieselbe Zahl.\n\n**Warum findet der andere Filter Kanten?** Er fragt: Wie sehr unterscheidet sich die Mitte von ihrer Umgebung? Neunmal die Mitte minus die Summe aller neun ist dasselbe wie achtmal die Mitte minus die acht Nachbarn. Sind alle gleich, hebt sich das genau auf. Nur an Sprüngen bleibt etwas übrig.\n\n**Was ist daran die [[faltung|Faltung]]?** Man legt eine kleine Tabelle mit neun **Gewichten** auf das Bild, multipliziert jedes Gewicht mit dem Pixel darunter und zählt alles zusammen. Beim Durchschnitt sind alle neun Gewichte 1/9. Beim Kantenfilter steht in der Mitte 8 und ringsum −1. Ein anderer Filter ist also nur eine andere Tabelle.\n\n**Wie schärft man ein Bild?** Man nimmt das Original und zählt die Kanten dazu. In der Tabelle steht dann in der Mitte 9 und ringsum −1. Helle Seiten einer Kante werden noch heller, dunkle noch dunkler. Neue Einzelheiten entstehen dabei nicht, das Auge sieht nur mehr Kontrast.\n\n**Ist der mittlere Wert auch eine Faltung?** Nein. Sortieren kann man nicht durch Malnehmen und Zusammenzählen ersetzen. Gerade darum kann er etwas, was keine Faltung schafft: Ein einzelner verrückter Pixel landet beim Sortieren am Rand und hat keinen Einfluss. Beim Durchschnitt zieht er alle mit.\n\n**Bezahlt man dafür?** Ja. Feine Linien, die nur einen Pixel breit sind, hält der Filter ebenfalls für Fehler und löscht sie. Und spitze Ecken werden rund. Jeder Filter gegen das Rauschen wirft auch etwas Echtes weg.\n\n**Was passiert am Rand des Bildes?** Dort ragt das Fenster ins Leere. Unser Programm tut so, als ginge der äußerste Pixel draußen einfach weiter. Andere lassen den Rand weg, dann wird das Bild mit jedem Filter ein Stück kleiner.\n\n**Wie viel Rechnen ist das?** Ein Foto mit 12 Millionen Pixeln braucht für eine Faltung mit 9 Gewichten 108 Millionen Multiplikationen. Aber jeder Pixel lässt sich unabhängig von den anderen ausrechnen. Grafikkarten haben Tausende kleine Rechenwerke und erledigen viele davon gleichzeitig.\n\n**Was macht ein neuronales Netz daraus?** Es benutzt viele Fenster nebeneinander, jedes mit eigenen Gewichten. Am Anfang sind sie zufällig. Beim Lernen werden sie so verändert, dass das Netz die Bilder besser erkennt. Niemand sagt ihm, dass Kanten wichtig sind. Trotzdem sehen viele Fenster der ersten Schicht am Ende wie Kantenfilter aus.\n\n**Und die weiteren Schichten?** Sie legen ihre Fenster nicht auf das Foto, sondern auf die Ergebnisse der vorigen Schicht. Aus Kanten werden Ecken und Bögen, daraus Augen und Räder, daraus Gesichter und Autos. Ein kleines Fenster sieht so über mehrere Stufen doch das ganze Bild.\n\n**Macht unser Auge das auch?** Ziemlich ähnlich. Schon in der Netzhaut vergleichen Nervenzellen einen Punkt mit seiner Umgebung und melden vor allem Unterschiede. Deshalb erkennst du eine Strichzeichnung sofort, obwohl alle Flächen fehlen.',
    zh: '**平均值为什么会变柔和？** 在边缘处，窗口里亮的和暗的像素混在一起，平均值介于中间。原来的突变就变成了几级过渡。在均匀的区域，九个数都一样，平均值还是同一个数。\n\n**另一个滤镜为什么能找到边缘？** 它问的是：中间和周围差多少？中间乘 9 减去九个数之和，等于中间乘 8 减去八个邻居。全都一样时正好抵消，只有突变处才会留下数值。\n\n**其中哪里是[[faltung|卷积]]？** 把一张有九个**权重**的小表盖在图上，每个权重乘以下面的像素，再全部加起来。取平均时，九个权重都是 1/9。边缘滤镜的中间是 8，周围都是 −1。换一个滤镜，只不过是换一张表。\n\n**怎样让图像变锐利？** 用原图加上边缘。这时表的中间是 9，周围是 −1。边缘亮的一侧更亮，暗的一侧更暗。并没有产生新的细节，只是眼睛看到的对比更强。\n\n**取中位数也是卷积吗？** 不是。排序不能用相乘再相加来代替。正因为如此，它能做到卷积做不到的事：单独一个离谱的像素，排序后落在边上，毫无影响。取平均时，它却会把大家都带偏。\n\n**要付出代价吗？** 要。只有一个像素宽的细线，滤镜也会当成错误删掉，尖角也会变圆。任何去噪滤镜都会丢掉一些真实的东西。\n\n**图像边上怎么办？** 窗口会伸到外面。我们的程序假设最外面的像素在外边继续重复。有的程序干脆不算边缘，那么每用一次滤镜，图像就小一圈。\n\n**要算多少？** 一张 1200 万像素的照片，做一次 9 个权重的卷积，要 1.08 亿次乘法。但每个像素都可以独立计算。显卡有几千个小计算单元，能同时完成许多。\n\n**神经网络拿它做什么？** 它并排使用许多窗口，每个都有自己的权重，一开始是随机的。学习时不断调整，让网络认图认得更准。没有人告诉它边缘很重要，可是第一层的许多窗口最后看起来就是边缘滤镜。\n\n**后面的层呢？** 它们的窗口不是盖在照片上，而是盖在前一层的结果上。边缘组成角和弧，再组成眼睛和轮子，再组成脸和汽车。这样，小小的窗口经过几级，就能看到整张图。\n\n**我们的眼睛也这样做吗？** 相当像。在视网膜里，神经细胞就已经把一个点和它周围作比较，主要报告差别。所以你一眼就能认出线条画，尽管所有的面都没有涂。',
    en: '**Why does the mean make things soft?** At an edge bright and dark pixels lie mixed in the window. The mean lies in between. So intermediate steps arise where there was a jump before. On an even area all nine are equal, and their mean is the same number again.\n\n**Why does the other filter find edges?** It asks: how much does the middle differ from its surroundings? Nine times the middle minus the sum of all nine is the same as eight times the middle minus the eight neighbours. If all are equal, this cancels exactly. Only at jumps is something left.\n\n**Where is the [[faltung|convolution]] in this?** You put a small table with nine **weights** onto the picture, multiply every weight by the pixel under it and add everything up. For the mean all nine weights are 1/9. For the edge filter there is 8 in the middle and −1 all round. So a different filter is only a different table.\n\n**How do you sharpen a picture?** You take the original and add the edges. In the table there is then 9 in the middle and −1 all round. Bright sides of an edge become even brighter, dark ones even darker. No new details arise in this way, the eye only sees more contrast.\n\n**Is the middle value a convolution too?** No. Sorting cannot be replaced by multiplying and adding up. For this very reason it can do something no convolution manages: a single crazy pixel lands at the edge when sorted and has no influence. With the mean it pulls all the others along.\n\n**Do you pay for this?** Yes. Fine lines only one pixel wide are also taken for errors by the filter and deleted. And pointed corners become round. Every filter against noise also throws away something real.\n\n**What happens at the border of the picture?** There the window sticks out into nothing. Our program pretends that the outermost pixel simply continues outside. Others leave out the border, then the picture becomes a little smaller with every filter.\n\n**How much calculating is this?** A photo with 12 million pixels needs 108 million multiplications for one convolution with 9 weights. But every pixel can be worked out independently of the others. Graphics cards have thousands of small arithmetic units and do many of them at the same time.\n\n**What does a neural network make of it?** It uses many windows side by side, each with weights of its own. At the beginning they are random. In learning they are changed so that the network recognises the pictures better. Nobody tells it that edges are important. All the same many windows of the first layer look like edge filters in the end.\n\n**And the further layers?** They do not put their windows onto the photo but onto the results of the previous layer. Edges become corners and arcs, these become eyes and wheels, these become faces and cars. In this way a small window sees the whole picture after all over several stages.\n\n**Does our eye do this too?** Quite similarly. Already in the retina nerve cells compare a point with its surroundings and report above all differences. That is why you recognise a line drawing at once although all the areas are missing.'
  },
  formula: {
    intro: { de: 'Eine Faltung für einen Pixel:', zh: '一个像素的卷积：', en: 'A convolution for one pixel:' },
    eq: { de: 'neu = g₁ · p₁ + g₂ · p₂ + … + g₉ · p₉', zh: '新值 = g₁ · p₁ + g₂ · p₂ + … + g₉ · p₉', en: 'new = g₁ · p₁ + g₂ · p₂ + … + g₉ · p₉' },
    read: {
      de: 'Multipliziere jeden der neun Pixel mit seinem Gewicht und zähle alles zusammen.',
      zh: '把九个像素各乘以自己的权重，再全部加起来。',
      en: 'Multiply each of the nine pixels by its weight and add everything up.'
    },
    symbols: [
      [{ de: 'p₁ … p₉', zh: 'p₁ … p₉', en: 'p₁ … p₉' }, { de: 'die Helligkeiten unter dem Fenster', zh: '窗口下面的亮度', en: 'the brightnesses under the window' }],
      [
        { de: 'g₁ … g₉', zh: 'g₁ … g₉', en: 'g₁ … g₉' },
        { de: 'die Gewichte des Filters, für jeden Ort dieselben', zh: '滤镜的权重，在每个位置都相同', en: 'the weights of the filter, the same for every place' }
      ]
    ],
    example: {
      de: 'Unter dem Fenster liegen drei Zeilen: 2 2 8, 2 2 8 und 2 2 8. Die Mitte ist also 2.\n\n1. Summe: 6 · 2 + 3 · 8 = 36\n\n2. Durchschnitt: 36 : 9 = 4\n\n3. Kantenfilter: 9 · 2 − 36 = −18, ohne Minus und durch 3: 6\n\n4. Mittlerer Wert: 2 2 2 2 2 2 8 8 8, der fünfte ist 2\n\n5. Schärfen: 9 · 2 − (36 − 2) = −16, dunkler als schwarz geht nicht, also 0',
      zh: '窗口下面有三行：2 2 8、2 2 8 和 2 2 8。中间是 2。\n\n1. 总和：6 · 2 + 3 · 8 = 36\n\n2. 平均值：36 : 9 = 4\n\n3. 边缘滤镜：9 · 2 − 36 = −18，去掉负号再除以 3：6\n\n4. 中位数：2 2 2 2 2 2 8 8 8，第五个是 2\n\n5. 锐化：9 · 2 − (36 − 2) = −16，不能比黑更暗，所以是 0',
      en: 'Under the window lie three rows: 2 2 8, 2 2 8 and 2 2 8. So the middle is 2.\n\n1. Sum: 6 · 2 + 3 · 8 = 36\n\n2. Mean: 36 : 9 = 4\n\n3. Edge filter: 9 · 2 − 36 = −18, without the minus and divided by 3: 6\n\n4. Middle value: 2 2 2 2 2 2 8 8 8, the fifth is 2\n\n5. Sharpen: 9 · 2 − (36 − 2) = −16, darker than black is impossible, so 0'
    }
  },
  mistakes: [
    {
      claim: { de: '„Schärfen holt verlorene Einzelheiten zurück.“', zh: '“锐化能找回丢失的细节。”', en: '"Sharpening brings back lost details."' },
      fix: {
        de: 'Es verstärkt nur Unterschiede, die noch da sind, das Rauschen gleich mit.',
        zh: '它只是加强还在的差别，连噪点也一起加强。',
        en: 'It only strengthens differences that are still there, and the noise along with them.'
      }
    },
    {
      claim: { de: '„Der Kantenfilter macht helle Stellen dunkel.“', zh: '“边缘滤镜会把亮处变暗。”', en: '"The edge filter makes bright places dark."' },
      fix: {
        de: 'Er macht **gleichmäßige** Stellen dunkel, helle wie dunkle. Am Rand bleibt etwas übrig.',
        zh: '它把**均匀**的地方变暗，不管原来亮还是暗。只有边界处会留下数值。',
        en: 'It makes **even** places dark, bright ones as well as dark ones. At the border something is left.'
      }
    },
    {
      claim: { de: '„Der mittlere Wert ist der Durchschnitt.“', zh: '“中位数就是平均值。”', en: '"The middle value is the mean."' },
      fix: {
        de: 'Bei 1 1 1 1 1 1 1 1 9 ist die Mitte 1, der Durchschnitt 1,9.',
        zh: '1 1 1 1 1 1 1 1 9 的中位数是 1，平均值是 1.9。',
        en: 'With 1 1 1 1 1 1 1 1 9 the middle is 1, the mean 1.9.'
      }
    },
    {
      claim: { de: '„Man kann das neue Bild gleich ins alte schreiben.“', zh: '“新值可以直接写进旧图。”', en: '"You can write the new picture straight into the old one."' },
      fix: {
        de: 'Dann rechnet das nächste Fenster schon mit veränderten Pixeln. Man braucht ein zweites Bild.',
        zh: '那样下一个窗口就会用到改过的像素。必须另外准备一张图。',
        en: 'Then the next window already calculates with changed pixels. You need a second picture.'
      }
    }
  ],
  life: {
    de: '**Nachtmodus.** Die Handykamera macht viele Aufnahmen kurz hintereinander und mittelt sie. Zufälliges Rauschen hebt sich auf, das Motiv bleibt.\n\n**Bildprogramm.** Öffne ein Foto, zum Beispiel mit GIMP, und probiere „Weichzeichnen“, „Kanten finden“ und „Schärfen“. Vergrößere eine Kante stark und sieh dir die Pixel an.\n\n**Von Hand.** Male auf Karopapier ein 7 mal 7 großes L aus Achten, der Rest sind Einsen. Wende den Durchschnitt an drei Stellen an.\n\n**Auto mit Kamera.** Der Spurassistent sucht zuerst Kanten, denn der weiße Strich auf grauem Asphalt ist eine. Danach prüft er, welche Kanten auf einer Linie liegen.',
    zh: '**夜景模式。** 手机相机快速连拍很多张，然后取平均。随机的噪点互相抵消，景物留了下来。\n\n**图像软件。** 用 GIMP 之类的软件打开一张照片，试试“模糊”“查找边缘”和“锐化”。把一条边缘放得很大，看看像素。\n\n**动手算。** 在方格纸上用 8 画一个 7 乘 7 的大写 L，其余填 1。在三个位置上算平均值。\n\n**带摄像头的汽车。** 车道辅助系统先找边缘，因为灰色路面上的白线就是边缘。然后再检查哪些边缘在同一条直线上。',
    en: '**Night mode.** The phone camera takes many shots shortly after one another and averages them. Random noise cancels, the subject stays.\n\n**Picture program.** Open a photo, for example with GIMP, and try "blur", "find edges" and "sharpen". Enlarge an edge greatly and look at the pixels.\n\n**By hand.** On squared paper draw an L of eights, 7 by 7 in size, the rest are ones. Apply the mean in three places.\n\n**Car with a camera.** The lane assistant first looks for edges, for the white line on grey asphalt is one. After that it checks which edges lie on one line.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Filter hat in der Mitte das Gewicht 1 und sonst nur Nullen. Was macht er?',
        zh: '一个滤镜中间的权重是 1，其余都是 0。它有什么作用？',
        en: 'A filter has the weight 1 in the middle and otherwise only zeros. What does it do?'
      },
      options: [
        { de: 'Er macht alles schwarz.', zh: '把一切变黑。', en: 'It makes everything black.' },
        { de: 'Er macht das Bild doppelt so hell.', zh: '把图像变亮一倍。', en: 'It makes the picture twice as bright.' },
        { de: 'Er lässt das Bild unverändert.', zh: '图像保持不变。', en: 'It leaves the picture unchanged.' }
      ],
      answer: 2,
      explain: { de: 'Jeder Pixel wird durch sich selbst ersetzt.', zh: '每个像素都换成它自己。', en: 'Every pixel is replaced by itself.' }
    },
    {
      q: {
        de: 'Die Gewichte eines Filters ergeben zusammen 0. Was liefert er auf einer gleichmäßig grauen Fläche?',
        zh: '一个滤镜的权重加起来等于 0。在均匀的灰色区域，它的结果是什么？',
        en: 'The weights of a filter add up to 0. What does it give on an evenly grey area?'
      },
      options: [{ de: '0', zh: '0', en: '0' }, { de: 'denselben Grauwert', zh: '同样的灰度', en: 'the same grey value' }, { de: 'immer 9', zh: '总是 9', en: 'always 9' }],
      answer: 0,
      explain: { de: 'Grauwert mal 0 ist 0. So sind Kantenfilter gebaut.', zh: '灰度乘 0 等于 0。边缘滤镜就是这样设计的。', en: 'Grey value times 0 is 0. This is how edge filters are built.' }
    },
    {
      q: {
        de: 'Woher kommen die Gewichte in einem Netz, das Bilder erkennt?',
        zh: '识别图像的网络，权重从哪里来？',
        en: 'Where do the weights in a network that recognises pictures come from?'
      },
      options: [
        { de: 'Ein Mensch gibt sie alle ein.', zh: '全由人输入。', en: 'A person enters them all.' },
        { de: 'Das Netz findet sie beim Lernen aus vielen Beispielen.', zh: '网络从大量例子中学习得到。', en: 'The network finds them while learning from many examples.' },
        { de: 'Sie sind in jedem Netz gleich.', zh: '每个网络都一样。', en: 'They are the same in every network.' }
      ],
      answer: 1,
      explain: { de: 'Am Anfang sind sie zufällig.', zh: '一开始是随机的。', en: 'At the beginning they are random.' }
    }
  ],
  ledger: [
    { v: 36, calc: () => 6 * 2 + 3 * 8, note: '' },
    { v: 4, calc: () => 36 / 9, note: '' },
    { v: -18, calc: () => 9 * 2 - 36, note: '' },
    { v: 6, calc: () => 18 / 3, note: '' },
    { v: -16, calc: () => 9 * 2 - (36 - 2), note: '' },
    { v: 1.9, calc: () => (8 + 9) / 9, note: '' },
    { v: 3.3, calc: () => (3 * 8 + 6) / 9, note: '' },
    { v: 7, calc: () => Math.abs(9 - 30) / 3, note: '' },
    { v: 108, calc: () => 12 * 9, note: 'million' },
    { v: 9, calc: () => Math.min(9, (81 - 17) / 3), note: 'cut off at 9' }
  ]
});
