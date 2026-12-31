/* O-C09 · Wissen: Der Turm in der Glaskugel */
Lab.deep({
  id: 'O-C09',
  lead: {
    de: 'Eine Glaskugel ist eine Sammellinse. Turm und Bild verhalten sich wie ihre Abstände zur Kugelmitte.',
    zh: '玻璃球就是一个凸透镜。塔与像的高度之比，等于它们到球心的距离之比。',
    en: 'A glass ball is a converging lens. Tower and image are in the ratio of their distances from the centre of the ball.'
  },
  seen: {
    de: 'Turm 40 m hoch.\n\n<table><tr><th>Kugel</th><th>Entfernung</th><th>Bildhöhe</th></tr><tr><td>Glas, Radius 4 cm</td><td>100 m</td><td>24 mm</td></tr><tr><td>Glas, Radius 4 cm</td><td>200 m</td><td>12 mm</td></tr><tr><td>Glas, Radius 4 cm</td><td>300 m</td><td>8 mm</td></tr><tr><td>Glas, Radius 8 cm</td><td>200 m</td><td>24 mm</td></tr><tr><td>Wasser, Radius 4 cm</td><td>200 m</td><td>16,1 mm</td></tr></table>',
    zh: '塔高 40 m。\n\n<table><tr><th>球</th><th>距离</th><th>像高</th></tr><tr><td>玻璃，半径 4 cm</td><td>100 m</td><td>24 mm</td></tr><tr><td>玻璃，半径 4 cm</td><td>200 m</td><td>12 mm</td></tr><tr><td>玻璃，半径 4 cm</td><td>300 m</td><td>8 mm</td></tr><tr><td>玻璃，半径 8 cm</td><td>200 m</td><td>24 mm</td></tr><tr><td>水，半径 4 cm</td><td>200 m</td><td>16.1 mm</td></tr></table>',
    en: 'Tower 40 m high.\n\n<table><tr><th>ball</th><th>distance</th><th>image height</th></tr><tr><td>glass, radius 4 cm</td><td>100 m</td><td>24 mm</td></tr><tr><td>glass, radius 4 cm</td><td>200 m</td><td>12 mm</td></tr><tr><td>glass, radius 4 cm</td><td>300 m</td><td>8 mm</td></tr><tr><td>glass, radius 8 cm</td><td>200 m</td><td>24 mm</td></tr><tr><td>water, radius 4 cm</td><td>200 m</td><td>16.1 mm</td></tr></table>'
  },
  why: {
    de: '**Warum wirkt eine Kugel wie eine Linse?** Eine Sammellinse ist in der Mitte dicker als am Rand. Bei einer Kugel ist das extrem. Ein Lichtstrahl wird zweimal geknickt: beim Eintritt zur Mitte hin und beim Austritt noch einmal in dieselbe Richtung. Strahlen, die von einem Punkt des Turms kommen, treffen sich deshalb hinter der Kugel wieder in einem Punkt. Viele solcher Punkte ergeben das Bild.\n\n**Welcher Strahl geht gerade durch?** Der Strahl durch die **Kugelmitte**. Er trifft die Oberfläche genau senkrecht und wird gar nicht gebrochen. Diesen Strahl kann man für die Turmspitze und für den Turmfuß zeichnen. Beide kreuzen sich in der Mitte. Darum ist unten, was oben war, und links, was rechts war.\n\n**Warum gilt die einfache Verhältnisrechnung?** Die beiden Strahlen durch die Mitte bilden vorne ein großes, schmales Dreieck mit dem Turm und hinten ein kleines mit dem Bild. Beide haben denselben Winkel. Also sind sie einander ähnlich, und die Höhen verhalten sich wie die Abstände. Das ist der Strahlensatz aus der Mathematik. Du brauchst dafür keine Brechzahl, nur ein Lineal.\n\n**Wo genau steht das Bild?** Das hängt vom Material ab. Bei Glas mit Brechzahl 1,5 steht das Bild sehr ferner Dinge 1,5 Radien hinter der Mitte, also einen halben Radius hinter der Oberfläche. Bei Wasser sind es rund 2 Radien. Bei einem Material mit Brechzahl 2 läge es genau auf der hinteren Oberfläche. Bei noch stärkerer Brechung entsteht es im Inneren.\n\n**Warum ist das Bild am Rand unscharf?** Unsere Rechnung gilt nur für Strahlen nahe der Mitte. Strahlen, die weit außen auf die Kugel treffen, werden zu stark geknickt und schneiden sich schon früher. Das heißt Kugelgestaltsfehler. Klebst du einen Pappring mit einem kleinen Loch vor die Kugel, wird das Bild schärfer, aber dunkler. Eine Kamera macht mit der Blende dasselbe.\n\n**Warum sieht man das Bild auch ohne Papier?** Dein Auge kann das Bild in der Luft direkt betrachten, wenn es weit genug dahinter ist, etwa eine Armlänge. Zu dicht an der Kugel siehst du nur verschwommene Flächen. Das Auge kann nicht auf wenige Zentimeter scharf stellen.\n\n**Wie genau wird die Entfernung?** Das Ergebnis ist Turmhöhe mal Bildabstand geteilt durch Bildhöhe. Irrst du dich bei der Bildhöhe um ein Achtel, ist auch die Entfernung um ungefähr ein Achtel falsch. Bei kleinen Bildern ist ein Millimeter schon viel. Ein Foto mit einem Lineal daneben hilft. Auch die Höhe des Turms muss stimmen. Kennst du sie nicht, bekommst du nur das **Verhältnis** von Höhe zu Entfernung.\n\n**Kann man damit auch die Höhe messen?** Ja, die Rechnung lässt sich umdrehen. Kennst du die Entfernung von einer Landkarte, folgt aus dem Bild die Höhe. So arbeiten im Grunde auch Vermesser, nur mit viel besseren Geräten.\n\n**Warum ist die Kugel gefährlich?** Auch die Sonne wird abgebildet. Ihr ganzes Licht, das auf die Kugel fällt, landet in einem winzigen Fleck kurz dahinter. Papier und trockenes Gras können sich entzünden. Glaskugeln gehören deshalb in eine Schachtel oder unter ein Tuch.',
    zh: '**为什么球能当透镜？** 凸透镜中间比边缘厚，球则达到了极致。光线弯折两次：进入时折向中心，射出时又朝同一方向弯折一次。所以从塔上一点发出的光线，在球后又会聚到一点。许多这样的点就组成了像。\n\n**哪条光线直着穿过？** 通过**球心**的光线。它正好垂直射到球面，完全不折射。对塔尖和塔底都可以画出这样一条光线，两条在球心交叉。所以原来在上面的到了下面，左右也互换。\n\n**为什么可以用简单的比例计算？** 两条通过球心的光线，在前面与塔构成一个又大又窄的三角形，在后面与像构成一个小三角形。两者的角相同，所以它们相似，高度之比等于距离之比。这就是数学里的相似三角形。你不需要知道折射率，只要一把尺子。\n\n**像到底在哪里？** 这取决于材料。对折射率 1.5 的玻璃，很远物体的像在球心后 1.5 个半径处，也就是球面后半个半径。对水，约为 2 个半径。如果材料的折射率是 2，像就正好在后表面上。折射再强，像就在球里面。\n\n**为什么像的边缘模糊？** 我们的计算只适用于靠近球心的光线。射到球很外侧的光线弯折过多，更早就相交了。这叫做球差。如果在球前贴一个带小孔的纸环，像就更清晰，但更暗。照相机的光圈也是同样的作用。\n\n**为什么不用纸也能看到像？** 眼睛只要离得够远，比如一臂远，就能直接看到空中的像。离球太近，只能看到模糊的一片，因为眼睛不能对几厘米远的东西聚焦。\n\n**距离测得有多准？** 结果等于塔高乘像距，再除以像高。像高错了八分之一，距离也大约错八分之一。像很小时，一毫米就已经很多。拍一张旁边放着尺子的照片会有帮助。塔的高度也必须正确。如果不知道塔高，就只能得到高度与距离的**比值**。\n\n**也能用来测高度吗？** 可以，计算反过来就行。如果从地图上知道距离，就能由像算出高度。测量员基本上也是这样工作的，只是仪器好得多。\n\n**为什么玻璃球有危险？** 太阳也会成像。落在球上的全部阳光，都集中到后面不远处一个极小的光斑上。纸和干草可能被点燃。所以玻璃球要放在盒子里，或者用布盖住。',
    en: '**Why does a ball act like a lens?** A converging lens is thicker in the middle than at the edge. With a ball this is extreme. A ray of light is bent twice: on entering towards the centre and on leaving once more in the same direction. So rays that come from one point of the tower meet again in one point behind the ball. Many such points make up the image.\n\n**Which ray goes straight through?** The ray through the **centre of the ball**. It hits the surface exactly at right angles and is not refracted at all. You can draw this ray for the top and for the foot of the tower. The two cross in the centre. That is why what was at the top is at the bottom, and what was on the right is on the left.\n\n**Why does the simple ratio calculation hold?** The two rays through the centre form a large, narrow triangle with the tower in front and a small one with the image behind. Both have the same angle. So they are similar, and the heights are in the ratio of the distances. This is the intercept theorem from mathematics. You need no refractive index for it, only a ruler.\n\n**Where exactly is the image?** That depends on the material. For glass with a refractive index of 1.5 the image of very distant things stands 1.5 radii behind the centre, so half a radius behind the surface. For water it is about 2 radii. For a material with a refractive index of 2 it would lie exactly on the back surface. With even stronger refraction it is formed inside.\n\n**Why is the image blurred at the edge?** Our calculation holds only for rays near the centre. Rays that hit the ball far out are bent too much and cross earlier. This is called spherical aberration. If you stick a cardboard ring with a small hole in front of the ball, the image gets sharper but darker. A camera does the same with its aperture.\n\n**Why can you see the image without paper?** Your eye can look at the image in the air directly if it is far enough behind it, about an arm’s length. Too close to the ball you see only blurred areas. The eye cannot focus at a few centimetres.\n\n**How accurate is the distance?** The result is height of the tower times image distance divided by image height. If you are off by an eighth in the image height, the distance is also wrong by roughly an eighth. With small images one millimetre is already a lot. A photo with a ruler beside it helps. The height of the tower must be right too. If you do not know it, you get only the **ratio** of height to distance.\n\n**Can you also measure the height with it?** Yes, the calculation can be turned round. If you know the distance from a map, the height follows from the image. Basically surveyors work like this too, only with much better instruments.\n\n**Why is the ball dangerous?** The Sun is imaged as well. All its light that falls on the ball ends up in a tiny spot just behind it. Paper and dry grass can catch fire. So glass balls belong in a box or under a cloth.'
  },
  formula: {
    intro: { de: 'Entfernung aus der Bildgröße und Brennweite der Kugel:', zh: '由像的大小求距离，以及球的焦距：', en: 'Distance from the image size, and focal length of the ball:' },
    eq: 'g = G · b / B,  f = n · r / (2 · (n − 1))',
    read: {
      de: 'Die Entfernung ist die Turmhöhe mal Bildabstand durch Bildhöhe. Die Brennweite ab der Mitte ist n mal Radius, geteilt durch zweimal n minus eins.',
      zh: '距离等于塔高乘像距除以像高。从球心算起的焦距等于 n 乘半径，再除以 2 倍的（n 减 1）。',
      en: 'The distance is the height of the tower times image distance over image height. The focal length from the centre is n times the radius divided by twice n minus one.'
    },
    symbols: [
      ['G, g', { de: 'Höhe und Entfernung des Turms', zh: '塔的高度和距离', en: 'height and distance of the tower' }],
      ['B, b', { de: 'Höhe des Bildes, Abstand zur Kugelmitte', zh: '像高，像到球心的距离', en: 'height of the image, distance from the centre of the ball' }],
      ['r', { de: 'Radius der Kugel', zh: '球的半径', en: 'radius of the ball' }],
      ['n', { de: 'Brechzahl', zh: '折射率', en: 'refractive index' }],
      ['f', { de: 'Brennweite; bei fernen Dingen ist b fast gleich f', zh: '焦距；物体很远时 b 几乎等于 f', en: 'focal length; for distant things b is almost equal to f' }]
    ],
    example: {
      de: 'Glas, r = 4 cm: f = 1,5 · 4 : (2 · 0,5) = 6 cm. Bild 8 mm: g = 40 m · 60 mm : 8 mm = 300 m.',
      zh: '玻璃，r = 4 cm：f = 1.5 × 4 ÷ (2 × 0.5) = 6 cm。像高 8 mm：g = 40 m × 60 mm ÷ 8 mm = 300 m。',
      en: 'Glass, r = 4 cm: f = 1.5 · 4 : (2 · 0.5) = 6 cm. Image 8 mm: g = 40 m · 60 mm : 8 mm = 300 m.'
    },
    deeper: {
      de: 'Man kann auch die Brechzahl messen. Bestimme bei einem sehr fernen Gegenstand den Abstand f des scharfen Bildes von der Mitte und teile ihn durch den Radius. Das Verhältnis heißt k. Dann ist n = 2k / (2k − 1). Beispiel: Bei r = 4 cm und f = 6 cm ist k = 1,5, also n = 3 : 2 = 1,5. Für eine wassergefüllte Kugel findet man k ≈ 2 und n ≈ 4 : 3.',
      zh: '还可以测出折射率。对很远的物体，测出清晰的像到球心的距离 f，再除以半径，这个比值叫 k。于是 n = 2k / (2k − 1)。例如 r = 4 cm、f = 6 cm 时，k = 1.5，所以 n = 3 ÷ 2 = 1.5。对装满水的球，k ≈ 2，n ≈ 4 ÷ 3。',
      en: 'You can also measure the refractive index. For a very distant object find the distance f of the sharp image from the centre and divide it by the radius. Call the ratio k. Then n = 2k / (2k − 1). Example: with r = 4 cm and f = 6 cm, k = 1.5, so n = 3 : 2 = 1.5. For a ball filled with water you find k ≈ 2 and n ≈ 4 : 3.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Bild ist in der Kugel drin.“', zh: '“像在球里面。”', en: '“The image is inside the ball.”' },
      fix: {
        de: 'Es sieht so aus. Bei Glas schwebt es in Wirklichkeit einen halben Radius dahinter, auf deiner Seite.',
        zh: '看起来是这样。对玻璃球，它其实悬在球后半个半径处，在你这一侧。',
        en: 'It looks like that. With glass it really floats half a radius behind it, on your side.'
      }
    },
    {
      claim: { de: '„Man muss ab der Oberfläche messen.“', zh: '“距离要从球面量起。”', en: '“You have to measure from the surface.”' },
      fix: {
        de: 'In der Verhältnisrechnung zählt der Abstand zur **Mitte**, denn dort kreuzen sich die Strahlen.',
        zh: '在比例计算中，要用到**球心**的距离，因为光线在那里交叉。',
        en: 'In the ratio calculation the distance from the **centre** counts, because the rays cross there.'
      }
    },
    {
      claim: { de: '„Stärkere Brechung macht ein größeres Bild.“', zh: '“折射越强，像越大。”', en: '“Stronger refraction makes a larger image.”' },
      fix: { de: 'Umgekehrt: Das Bild rückt näher heran und wird kleiner.', zh: '正好相反：像更靠近球，也更小。', en: 'The other way round: the image moves closer and gets smaller.' }
    }
  ],
  life: {
    de: '**Kugelfotos:** Viele Fotografen nehmen eine Glaskugel mit. Dreht man das fertige Foto um, steht die Landschaft in der Kugel richtig herum und der Hintergrund auf dem Kopf.\n\n**Sonnenscheinschreiber:** Wetterstationen benutzten eine Glaskugel, die eine Spur in einen Papierstreifen brennt. Die Länge der Spur zeigt, wie lange die Sonne schien.\n\n**Tautropfen:** Jeder Tropfen auf einem Blatt zeigt die Umgebung auf dem Kopf. Mit einer Lupe kannst du es sehen.\n\n**Zum Ausprobieren:** Fülle ein rundes, glattes Weinglas mit Wasser und sieh aus einer Armlänge hindurch auf ein Fenster. Bewege den Kopf nach rechts. Wohin wandert das Bild?',
    zh: '**水晶球摄影：** 许多摄影师随身带一颗玻璃球。把照片倒过来，球里的风景就是正的，而背景是倒的。\n\n**日照计：** 气象站用过一种玻璃球，它在纸条上烧出一道痕迹。痕迹的长度表示太阳照了多久。\n\n**露珠：** 叶子上的每颗水珠都映出倒立的周围景物。用放大镜就能看到。\n\n**动手试试：** 在一只圆而光滑的高脚杯里装满水，隔一臂远透过它看窗户。把头向右移，像往哪边移动？',
    en: '**Ball photos:** many photographers carry a glass ball. If you turn the finished photo round, the landscape in the ball is the right way up and the background upside down.\n\n**Sunshine recorder:** weather stations used a glass ball that burns a trace into a strip of paper. The length of the trace shows how long the Sun was shining.\n\n**Dewdrops:** every drop on a leaf shows its surroundings upside down. You can see it with a magnifying glass.\n\n**Try it out:** fill a round, smooth wine glass with water and look through it at a window from an arm’s length. Move your head to the right. Which way does the image move?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Berg ist 3 km entfernt. In einer Glaskugel mit 6 cm Bildabstand ist sein Bild 20 mm hoch. Wie hoch ragt er auf?',
        zh: '一座山在 3 km 外。玻璃球的像距为 6 cm，山的像高 20 mm。山有多高？',
        en: 'A mountain is 3 km away. In a glass ball with an image distance of 6 cm its image is 20 mm high. How high does it rise?'
      },
      options: [{ de: '1000 m', zh: '1000 m', en: '1000 m' }, { de: '600 m', zh: '600 m', en: '600 m' }, { de: '9000 m', zh: '9000 m', en: '9000 m' }],
      answer: 0,
      explain: {
        de: 'Das Bild ist ein Drittel so hoch wie sein Abstand, also auch der Berg: 3000 m : 3.',
        zh: '像高是像距的三分之一，山也一样：3000 m ÷ 3。',
        en: 'The image is a third as high as its distance, so the mountain is too: 3000 m : 3.'
      }
    },
    {
      q: {
        de: 'Bei welcher Kugel entsteht das Bild eines fernen Turms genau auf der hinteren Oberfläche?',
        zh: '哪种球使远处塔的像正好落在后表面上？',
        en: 'For which ball is the image of a distant tower formed exactly on the back surface?'
      },
      options: [
        { de: 'Brechzahl 1,33', zh: '折射率 1.33', en: 'refractive index 1.33' },
        { de: 'Brechzahl 1,5', zh: '折射率 1.5', en: 'refractive index 1.5' },
        { de: 'Brechzahl 2', zh: '折射率 2', en: 'refractive index 2' }
      ],
      answer: 2,
      explain: {
        de: 'f = 2 · r : 2 = r, also liegt das Bild einen Radius hinter der Mitte.',
        zh: 'f = 2 × r ÷ 2 = r，所以像在球心后一个半径处。',
        en: 'f = 2 · r : 2 = r, so the image lies one radius behind the centre.'
      }
    },
    {
      q: {
        de: 'Du deckst die obere Hälfte der Kugel mit Pappe ab. Was passiert mit dem Bild des fernen Turms auf dem Papier?',
        zh: '你用纸板遮住球的上半部分。纸上远处塔的像会怎样？',
        en: 'You cover the upper half of the ball with cardboard. What happens to the image of the distant tower on the paper?'
      },
      options: [
        { de: 'Die Spitze des Turms fehlt.', zh: '塔尖不见了。', en: 'The top of the tower is missing.' },
        { de: 'Es bleibt ganz, wird aber dunkler.', zh: '仍然完整，只是变暗。', en: 'It stays complete but gets darker.' },
        { de: 'Der Fuß des Turms fehlt.', zh: '塔底不见了。', en: 'The foot of the tower is missing.' }
      ],
      answer: 1,
      explain: {
        de: 'Von jedem Punkt des Turms geht Licht auch durch die untere Hälfte.',
        zh: '塔上每一点的光也都会通过下半部分。',
        en: 'From every point of the tower light also passes through the lower half.'
      }
    }
  ],
  ledger: [
    { v: 6, calc: () => 1.5 * 4 / (2 * 0.5), note: 'cm' },
    { v: 24, calc: () => 40000 * 0.06 / (100 - 0.06), note: 'mm' },
    { v: 12, calc: () => 40000 * 0.06 / (200 - 0.06), note: 'mm' },
    { v: 8, calc: () => 40000 * 0.06 / (300 - 0.06), note: 'mm' },
    { v: 16.1, calc: () => { const f = 1.33 * 0.04 / 0.66; return 40000 * f / (200 - f); }, note: 'mm' },
    { v: 300, calc: () => 40 * 60 / 8, note: 'm' },
    { v: 2, calc: () => 1.33 / 0.66, note: 'radii' },
    { v: 1.5, calc: () => 3 / 2, note: '' },
    { v: 1000, calc: () => 3000 * 20 / 60, note: 'm' }
  ]
});
