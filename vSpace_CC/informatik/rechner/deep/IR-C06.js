/* IR-C06 · Wissen: 3D-Grafik */
Lab.deep({
  id: 'IR-C06',
  lead: {
    de: 'Eine 3D-Welt im Computer ist eine Liste von Dreiecken. Für jedes Bild rechnet der Grafikchip aus, wohin jede Ecke auf dem flachen Bildschirm fällt und welches Dreieck in jedem Pixel vorn liegt.',
    zh: '计算机里的三维世界就是一张三角形清单。每幅画面，图形芯片都要算出每个角落在平面屏幕的什么位置，以及每个像素上哪个三角形在最前面。',
    en: 'A 3D world in the computer is a list of triangles. For every picture the graphics chip works out where each corner falls on the flat screen and which triangle is in front in each pixel.'
  },
  seen: {
    de: 'Die Kugel aus Dreiecken:\n\n<table><tr><th>unterteilt</th><th>Dreiecke</th></tr><tr><td>0-mal</td><td>20</td></tr><tr><td>1-mal</td><td>80</td></tr><tr><td>2-mal</td><td>320</td></tr><tr><td>3-mal</td><td>1280</td></tr></table>\n\nDas 1,2 m hohe Quadrat auf dem Bildschirm (0,5 m vor dem Auge):\n\n<table><tr><th>Entfernung</th><th>Höhe im Bild</th></tr><tr><td>1 m</td><td>60 cm</td></tr><tr><td>2 m</td><td>30 cm</td></tr><tr><td>3 m</td><td>20 cm</td></tr><tr><td>4 m</td><td>15 cm</td></tr></table>\n\nOhne gemerkte Tiefe gewann die zuletzt gemalte Farbe, mit ihr immer das vordere Dreieck.',
    zh: '由三角形组成的球：\n\n<table><tr><th>细分次数</th><th>三角形</th></tr><tr><td>0</td><td>20</td></tr><tr><td>1</td><td>80</td></tr><tr><td>2</td><td>320</td></tr><tr><td>3</td><td>1280</td></tr></table>\n\n高 1.2 m 的正方形在屏幕上的大小（屏幕在眼前 0.5 m 处）：\n\n<table><tr><th>距离</th><th>画面上的高度</th></tr><tr><td>1 m</td><td>60 cm</td></tr><tr><td>2 m</td><td>30 cm</td></tr><tr><td>3 m</td><td>20 cm</td></tr><tr><td>4 m</td><td>15 cm</td></tr></table>\n\n不记住深度时，后画的颜色获胜；记住深度时，总是前面的三角形获胜。',
    en: 'The ball made of triangles:\n\n<table><tr><th>subdivided</th><th>triangles</th></tr><tr><td>0 times</td><td>20</td></tr><tr><td>1 time</td><td>80</td></tr><tr><td>2 times</td><td>320</td></tr><tr><td>3 times</td><td>1280</td></tr></table>\n\nThe square 1.2 m high on the screen (0.5 m in front of the eye):\n\n<table><tr><th>distance</th><th>height in the picture</th></tr><tr><td>1 m</td><td>60 cm</td></tr><tr><td>2 m</td><td>30 cm</td></tr><tr><td>3 m</td><td>20 cm</td></tr><tr><td>4 m</td><td>15 cm</td></tr></table>\n\nWithout a remembered depth the colour painted last won, with it always the front triangle.'
  },
  why: {
    de: '**Warum wirken ferne Dinge kleiner?** Zeichne die Strahlen vom Auge zum oberen und unteren Rand. Sie bilden ein Dreieck. Der Bildschirm schneidet daraus ein kleineres mit denselben Winkeln ab. In der Mathematik heißt das **Strahlensatz**: Doppelte Entfernung, halbe Größe im Bild.\n\n**Wer hat das zuerst gewusst?** Künstler der Renaissance. Um 1420 zeigte Filippo Brunelleschi in Florenz, wie man Gebäude richtig mit Tiefe malt. Albrecht Dürer spannte Fäden vom Auge durch einen Rahmen zum Gegenstand und markierte, wo sie hindurchgingen. Eine Grafikkarte tut heute dasselbe, nur ohne Fäden.\n\n**Wieso treffen sich Eisenbahnschienen am Horizont?** Ihr Abstand bleibt gleich, aber er wird durch eine immer größere Entfernung geteilt. Das Ergebnis geht gegen null. Der Punkt, auf den alles zuläuft, heißt **Fluchtpunkt**.\n\n**Wie dreht sich ein Gegenstand?** Jede Ecke ist durch drei Zahlen gegeben: rechts, oben, vorn. Beim Drehen rechnet der Computer für jede Ecke drei neue Zahlen aus. Das Dreieck dazwischen kommt von selbst mit, denn aus geraden Kanten werden wieder gerade Kanten.\n\n**Warum sieht die Kugel im Spiel trotzdem rund aus?** Durch einen Trick mit dem Licht. Man berechnet die Helligkeit an den Ecken und lässt sie dazwischen gleichmäßig übergehen. Die Kanten verschwinden. Nur am Umriss erkennst du noch, dass es ein Vieleck ist. Schau in einem Spiel einmal genau auf Autoreifen!\n\n**Woher weiß der Computer, wie hell ein Dreieck ist?** Er vergleicht, wohin es zeigt, mit der Richtung zum Licht. Steht es dem Licht genau gegenüber, ist es am hellsten. Zeigt es schräg, verteilt sich dasselbe Licht auf mehr Fläche. Deshalb ist es auch mittags wärmer als abends.\n\n**Woher kommen Holz, Haut und Steine?** Aus Fotos. Man klebt ein flaches Bild auf die Dreiecke wie Geschenkpapier auf ein Paket. Das heißt **Textur**. Eine Ziegelwand im Spiel besteht oft nur aus zwei Dreiecken mit einem Foto darauf.\n\n**Warum nicht einfach von hinten nach vorn malen?** So machen es Maler, und so machten es auch frühe Spiele. Aber was, wenn sich drei Dreiecke im Kreis überdecken, A über B, B über C und C über A? Dann gibt es keine richtige Reihenfolge. Der [[tiefenpuffer|Tiefenpuffer]] entscheidet für jeden [[pixel|Pixel]] einzeln, und das Problem ist weg.\n\n**Was ist das Flimmern an manchen Wänden?** Liegen zwei Flächen fast gleich weit weg, sind ihre gespeicherten Tiefen gerundet gleich. Mal gewinnt die eine, mal die andere. Spieleentwickler nennen das **Z-Fighting**.\n\n**Und Spiegel und echte Schatten?** Dreiecke malen allein reicht dafür nicht. Bei **Raytracing** verfolgt man von jedem Pixel aus einen Strahl zurück in die Welt und lässt ihn an Spiegeln abprallen. Trickfilme machen das seit Langem, dort darf ein Bild Stunden dauern. Neue Grafikkarten schaffen einen Teil davon in Echtzeit.\n\n**Wie entsteht der Raum in einer VR-Brille?** Man rechnet jedes Bild zweimal, einmal für jedes Auge, mit etwa 6 cm Abstand. Dein Gehirn setzt daraus Tiefe zusammen, wie im richtigen Leben. Das muss 90-mal in der Sekunde klappen, sonst wird dir schlecht.\n\n**Woraus besteht dieses Labor?** Aus genau diesen Dreiecken. Dein Browser schickt sie über eine Schnittstelle namens **WebGL** an den Grafikchip. Wenn du das Modell mit der Maus drehst, rechnet er alle Ecken neu, bevor du blinzeln kannst.',
    zh: '**为什么远处的东西看起来更小？** 从眼睛向物体的上下边缘画光线，它们组成一个三角形。屏幕从中截出一个角度相同的小三角形。数学里这叫**相似三角形**（平行线分线段成比例）：距离加倍，画面上的大小减半。\n\n**最早是谁知道的？** 文艺复兴时期的艺术家。1420 年前后，布鲁内莱斯基在佛罗伦萨展示了怎样正确画出有深度的建筑。丢勒把线从眼睛的位置穿过一个画框拉到物体上，标出线穿过画框的位置。今天的显卡做的是同一件事，只是不用线。\n\n**铁轨为什么在地平线上相交？** 它们的间距不变，却要除以越来越大的距离，结果趋近于零。所有线汇聚的那一点叫**灭点**。\n\n**物体怎样转动？** 每个角由三个数确定：右、上、前。转动时，计算机为每个角算出三个新的数。中间的三角形自然跟着走，因为直的边转过以后仍然是直的。\n\n**那游戏里的球为什么看起来还是圆的？** 靠光的诀窍。先算出各个角的亮度，再让中间均匀过渡，棱就看不见了。只有在轮廓上还能看出是多边形。下次玩游戏时，仔细看看汽车轮胎！\n\n**计算机怎么知道一个三角形有多亮？** 它比较三角形的朝向和光的方向。正对着光时最亮；斜着时，同样的光分散到更大的面积上。中午比傍晚暖和，也是这个道理。\n\n**木纹、皮肤和石头从哪里来？** 来自照片。把一张平面图片贴到三角形上，就像给盒子包礼品纸。这叫**纹理**。游戏里的一面砖墙，往往只是两个三角形加一张照片。\n\n**为什么不干脆从后往前画？** 画家这样做，早期的游戏也这样做。可是如果三个三角形循环遮挡，A 压 B，B 压 C，C 又压 A 呢？那就没有正确的顺序。[[tiefenpuffer|深度缓冲]]逐个[[pixel|像素]]作决定，问题就消失了。\n\n**有些墙为什么会闪烁？** 两个面的距离几乎相同时，存储的深度四舍五入后一样，一会儿这个赢，一会儿那个赢。游戏开发者把这叫做**深度冲突**（Z-fighting）。\n\n**镜子和真实的影子呢？** 只画三角形就不够了。**光线追踪**从每个像素出发，把一条光线反向送进场景，让它在镜面上反弹。动画电影早就这么做，那里一幅画面可以算几个小时。新的显卡能实时完成其中一部分。\n\n**VR 眼镜里的空间是怎样产生的？** 每幅画面算两遍，左右眼各一遍，位置相差约 6 cm。大脑由此合成深度，就像在现实中一样。这必须每秒做到 90 次，否则你会头晕。\n\n**这个实验室由什么组成？** 正是这些三角形。浏览器通过名为 **WebGL** 的接口把它们送给图形芯片。你用鼠标转动模型时，它在你眨眼之前就把所有的角重新算好了。',
    en: '**Why do distant things look smaller?** Draw the rays from the eye to the top and bottom edge. They form a triangle. The screen cuts off a smaller one from it with the same angles. In mathematics these are **similar triangles**: twice the distance, half the size in the picture.\n\n**Who knew this first?** Artists of the Renaissance. Around 1420 Filippo Brunelleschi showed in Florence how to paint buildings properly with depth. Albrecht Dürer stretched threads from the eye through a frame to the object and marked where they passed through. A graphics card does the same today, only without threads.\n\n**Why do railway tracks meet at the horizon?** Their spacing stays the same, but it is divided by an ever larger distance. The result goes towards zero. The point that everything runs towards is called the **vanishing point**.\n\n**How does an object turn?** Every corner is given by three numbers: right, up, forward. In turning, the computer works out three new numbers for every corner. The triangle in between comes along by itself, because straight edges become straight edges again.\n\n**Why does the ball in a game look round all the same?** Through a trick with light. The brightness is calculated at the corners and made to change evenly in between. The edges disappear. Only at the outline can you still tell that it is a polygon. Take a close look at car tyres in a game!\n\n**How does the computer know how bright a triangle is?** It compares the way it faces with the direction to the light. If it faces the light directly, it is brightest. If it is at an angle, the same light is spread over more area. That is also why it is warmer at noon than in the evening.\n\n**Where do wood, skin and stones come from?** From photos. A flat picture is stuck onto the triangles like wrapping paper onto a parcel. This is called a **texture**. A brick wall in a game often consists of only two triangles with a photo on them.\n\n**Why not simply paint from back to front?** Painters do it that way, and so did early games. But what if three triangles overlap in a circle, A over B, B over C and C over A? Then there is no right order. The [[tiefenpuffer|depth buffer]] decides for every [[pixel|pixel]] separately, and the problem is gone.\n\n**What is the flickering on some walls?** If two surfaces are almost equally far away, their stored depths are the same after rounding. Sometimes one wins, sometimes the other. Game developers call this **z-fighting**.\n\n**And mirrors and real shadows?** Painting triangles alone is not enough for that. In **ray tracing** a ray is followed from every pixel back into the world and allowed to bounce off mirrors. Animated films have long done this; there one picture may take hours. New graphics cards manage part of it in real time.\n\n**How does the space in a VR headset come about?** Every picture is calculated twice, once for each eye, about 6 cm apart. Your brain puts depth together from this, as in real life. This has to work 90 times a second, otherwise you feel sick.\n\n**What does this lab consist of?** Of exactly these triangles. Your browser sends them through an interface called **WebGL** to the graphics chip. When you turn the model with the mouse, it recalculates all the corners before you can blink.'
  },
  formula: {
    intro: { de: 'Wie groß wird etwas auf dem Bildschirm?', zh: '物体在屏幕上有多大？', en: 'How large does something become on the screen?' },
    eq: { de: 'Bildhöhe = Höhe · d : z', zh: '画面高度 = 高度 · d : z', en: 'picture height = height · d : z' },
    read: {
      de: 'Nimm die echte Höhe mal den Abstand des Bildschirms und teile durch die Entfernung des Gegenstands.',
      zh: '实际高度乘以屏幕到眼睛的距离，再除以物体的距离。',
      en: 'Take the real height times the distance of the screen and divide by the distance of the object.'
    },
    symbols: [
      ['d', { de: 'Abstand vom Auge zum Bildschirm', zh: '眼睛到屏幕的距离', en: 'distance from the eye to the screen' }],
      ['z', { de: 'Entfernung vom Auge zum Gegenstand', zh: '眼睛到物体的距离', en: 'distance from the eye to the object' }]
    ],
    example: {
      de: 'Ein Baum ist 8 m hoch und steht 20 m entfernt. Du schaust durch ein Fenster, das 0,5 m vor deinem Auge ist. Wie hoch ist der Baum auf dem Glas?\n\n1. Einsetzen: 8 m · 0,5 m : 20 m\n\n2. Rechnen: 4 : 20 = 0,2 m, also 20 cm\n\n3. Du gehst näher heran, bis er 10 m entfernt ist: 4 : 10 = 0,4 m, also 40 cm\n\nMale den Baum mit einem abwischbaren Stift auf die Scheibe und miss nach. Halte dabei ein Auge geschlossen!',
      zh: '一棵树高 8 m，离你 20 m。你透过离眼睛 0.5 m 的窗户看它。树在玻璃上多高？\n\n1. 代入：8 m · 0.5 m : 20 m\n\n2. 计算：4 : 20 = 0.2 m，即 20 cm\n\n3. 你走近到 10 m：4 : 10 = 0.4 m，即 40 cm\n\n用能擦掉的笔把树描在玻璃上，再量一量。注意闭上一只眼睛！',
      en: 'A tree is 8 m high and stands 20 m away. You look through a window that is 0.5 m in front of your eye. How high is the tree on the glass?\n\n1. Insert: 8 m · 0.5 m : 20 m\n\n2. Calculate: 4 : 20 = 0.2 m, that is 20 cm\n\n3. You go closer until it is 10 m away: 4 : 10 = 0.4 m, that is 40 cm\n\nDraw the tree on the pane with a pen that wipes off and measure it. Keep one eye closed while you do so!'
    }
  },
  mistakes: [
    {
      claim: { de: '„3D im Computer ist wirklich räumlich.“', zh: '“计算机里的 3D 是真正立体的。”', en: '"3D in the computer is really spatial."' },
      fix: {
        de: 'Auf dem Bildschirm ist alles flach. Räumlich sind nur die gespeicherten Zahlen.',
        zh: '屏幕上的一切都是平的。只有存储的数字是三维的。',
        en: 'On the screen everything is flat. Only the stored numbers are spatial.'
      }
    },
    {
      claim: { de: '„Mit genug Dreiecken wird die Kugel vollkommen rund.“', zh: '“三角形够多，球就完全圆了。”', en: '"With enough triangles the ball becomes perfectly round."' },
      fix: {
        de: 'Nie ganz. Sind die Dreiecke aber kleiner als ein Pixel, sieht man keinen Unterschied mehr.',
        zh: '永远差一点。但当三角形比像素还小时，就看不出区别了。',
        en: 'Never quite. But once the triangles are smaller than a pixel, you no longer see a difference.'
      }
    },
    {
      claim: { de: '„Was verdeckt ist, kostet keine Rechenzeit.“', zh: '“被挡住的东西不花计算时间。”', en: '"What is hidden costs no computing time."' },
      fix: {
        de: 'Oft schon: Der Computer muss erst herausfinden, dass es verdeckt ist. Gute Spiele lassen ganze Räume hinter Wänden von vornherein weg.',
        zh: '往往要花：计算机得先算出它被挡住了。好的游戏会事先把墙后整个房间都略去。',
        en: 'Often it does: the computer first has to find out that it is hidden. Good games leave out whole rooms behind walls from the start.'
      }
    },
    {
      claim: { de: '„Doppelte Entfernung heißt ein Viertel der Höhe.“', zh: '“距离加倍，高度就变成四分之一。”', en: '"Twice the distance means a quarter of the height."' },
      fix: {
        de: 'Die Höhe halbiert sich, die Breite auch. Ein Viertel wird nur die **Fläche**.',
        zh: '高度减半，宽度也减半。变成四分之一的只有**面积**。',
        en: 'The height halves, and so does the width. Only the **area** becomes a quarter.'
      }
    }
  ],
  life: {
    de: '**Daumenprobe.** Verdecke mit dem Daumen am ausgestreckten Arm den Mond. Er ist 3500 km groß, aber eben auch sehr weit weg.\n\n**Straßenmalerei.** Manche Künstler malen Löcher in den Boden, die von einer Stelle aus echt wirken. Sie rechnen dieselbe Formel rückwärts.\n\n**Selbst bauen.** Mit dem kostenlosen Programm Blender kannst du Dreiecksnetze formen und beleuchten. Fang mit einem Würfel an.\n\n**Niedrige Auflösung für weit weg.** Achte in einem Spiel auf ferne Bäume: Kommst du näher, springen sie plötzlich in eine feinere Fassung um.',
    zh: '**拇指实验。** 伸直手臂，用拇指遮住月亮。月亮直径 3500 km，但它也非常远。\n\n**地面立体画。** 有些艺术家在地上画出“洞”，从某个位置看就像真的。他们把同一个公式倒着用。\n\n**自己做。** 用免费软件 Blender 可以塑造三角形网格并打光。从一个立方体开始吧。\n\n**远处用粗糙模型。** 玩游戏时注意远处的树：走近时，它们会突然换成更精细的版本。',
    en: '**Thumb test.** Cover the moon with your thumb at arm’s length. It is 3500 km across, but it is also very far away.\n\n**Street painting.** Some artists paint holes in the ground that look real from one spot. They calculate the same formula backwards.\n\n**Build it yourself.** With the free program Blender you can shape and light meshes of triangles. Start with a cube.\n\n**Coarse models for far away.** Watch distant trees in a game: as you get closer they suddenly switch to a finer version.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Tür ist 2 m hoch und 5 m entfernt, der Bildschirm ist 0,5 m vor dem Auge. Wie hoch ist sie im Bild?',
        zh: '一扇门高 2 m，距离 5 m，屏幕在眼前 0.5 m。它在画面上多高？',
        en: 'A door is 2 m high and 5 m away, the screen is 0.5 m in front of the eye. How high is it in the picture?'
      },
      options: [{ de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }],
      answer: 2,
      explain: { de: '2 · 0,5 : 5 = 0,2 m', zh: '2 · 0.5 : 5 = 0.2 m', en: '2 · 0.5 : 5 = 0.2 m' }
    },
    {
      q: {
        de: 'Ein Würfel hat 6 quadratische Seiten. Aus wie vielen Dreiecken besteht er mindestens?',
        zh: '立方体有 6 个正方形面。它至少由多少个三角形组成？',
        en: 'A cube has 6 square faces. How many triangles does it consist of at least?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '6', zh: '6', en: '6' }, { de: '24', zh: '24', en: '24' }],
      answer: 0,
      explain: {
        de: 'Jedes Quadrat wird mit einer Diagonale in zwei Dreiecke geteilt.',
        zh: '每个正方形用一条对角线分成两个三角形。',
        en: 'Every square is divided into two triangles by a diagonal.'
      }
    },
    {
      q: {
        de: 'Ein Bild hat 2 Millionen Pixel. Der Tiefenpuffer speichert für jeden 4 Byte. Wie viel Speicher braucht er?',
        zh: '一幅画面有 200 万像素。深度缓冲为每个像素存 4 个字节。需要多少存储空间？',
        en: 'A picture has 2 million pixels. The depth buffer stores 4 bytes for each. How much memory does it need?'
      },
      options: [
        { de: '2 Megabyte', zh: '2 MB', en: '2 megabytes' },
        { de: '8 Megabyte', zh: '8 MB', en: '8 megabytes' },
        { de: '500 Kilobyte', zh: '500 KB', en: '500 kilobytes' }
      ],
      answer: 1,
      explain: { de: '2 Millionen · 4 = 8 Millionen Byte', zh: '200 万 · 4 = 800 万字节', en: '2 million · 4 = 8 million bytes' }
    }
  ],
  ledger: [
    { v: 1280, calc: () => 20 * 4 ** 3, note: '' },
    { v: 60, calc: () => 1.2 * 0.5 / 1 * 100, note: '' },
    { v: 15, calc: () => 1.2 * 0.5 / 4 * 100, note: '' },
    { v: 0.2, calc: () => 8 * 0.5 / 20, note: '' },
    { v: 0.4, calc: () => 8 * 0.5 / 10, note: '' },
    { v: 20, calc: () => 2 * 0.5 / 5 * 100, note: '' },
    { v: 12, calc: () => 6 * 2, note: '' },
    { v: 8, calc: () => 2 * 4, note: '' }
  ]
});
