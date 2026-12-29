/* IR-D04 · Wissen: Raytracing */
Lab.deep({
  id: 'IR-D04',
  lead: {
    de: 'Beim [[raytracing|Raytracing]] verfolgt ein Computer Lichtstrahlen rückwärts: vom Auge durch jedes [[pixel|Pixel]] in eine gedachte Welt. Er sucht den ersten Treffer, prüft die Lampe und folgt Spiegelungen. So entstehen Schatten und Spiegelbilder fast von selbst, weil man die Physik des Lichts nachrechnet.',
    zh: '[[raytracing]]是让计算机倒着追踪光线：从眼睛出发，穿过每个[[pixel]]进入虚拟世界。它找出第一个击中点，检查灯光，再跟随反射。因为计算的就是光的物理过程，影子和倒影几乎自动出现。',
    en: 'In [[raytracing|ray tracing]] a computer follows rays of light backwards: from the eye through every [[pixel|pixel]] into an imagined world. It looks for the first hit, checks the lamp and follows reflections. In this way shadows and mirror images arise almost by themselves, because the physics of light is being calculated.'
  },
  seen: {
    de: 'Das kleine Bild hat 36 · 24 = 864 Pixel, also 864 Strahlen vom Auge.\n\nPrüfungen für einen einzigen Strahl:\n\n<table><tr><th>Dreiecke</th><th>16</th><th>1024</th><th>1 048 576</th><th>16 777 216</th></tr><tr><td>alle prüfen</td><td>16</td><td>1024</td><td>1 048 576</td><td>16 777 216</td></tr><tr><td>mit Kästen, etwa</td><td>8</td><td>20</td><td>40</td><td>48</td></tr></table>\n\nOhne Spiegelung sind die Spiegelkugeln dunkelgrau. Ab zwei Spiegelungen ändert sich das Bild kaum noch.',
    zh: '小图有 36 · 24 = 864 个像素，所以从眼睛发出 864 条光线。\n\n每条光线的检测次数：\n\n<table><tr><th>三角形</th><th>16</th><th>1024</th><th>1 048 576</th><th>16 777 216</th></tr><tr><td>逐个检测</td><td>16</td><td>1024</td><td>1 048 576</td><td>16 777 216</td></tr><tr><td>用盒子，约</td><td>8</td><td>20</td><td>40</td><td>48</td></tr></table>\n\n不计算反射时，镜面球是深灰色的。反射两次以上，图像就几乎不再变化。',
    en: 'The small picture has 36 · 24 = 864 pixels, so 864 rays from the eye.\n\nTests for a single ray:\n\n<table><tr><th>triangles</th><th>16</th><th>1024</th><th>1,048,576</th><th>16,777,216</th></tr><tr><td>testing all</td><td>16</td><td>1024</td><td>1,048,576</td><td>16,777,216</td></tr><tr><td>with boxes, about</td><td>8</td><td>20</td><td>40</td><td>48</td></tr></table>\n\nWithout reflection the mirror balls are dark grey. From two reflections on the picture hardly changes any more.'
  },
  why: {
    de: '**Darf man Licht einfach rückwärts verfolgen?** Ja. Ein Lichtweg ist umkehrbar: Kannst du jemanden im Spiegel sehen, sieht er dich auch. Deshalb findet man rückwärts genau die Wege, die Licht vorwärts nehmen würde. Man spart sich nur alle Strahlen, die nie ins Auge kommen.\n\n**Woran erkennt man, ob ein Strahl eine Kugel trifft?** Ein Strahl ist eine Gerade, eine Kugel hat eine Gleichung. Setzt man das eine ins andere ein, entsteht eine quadratische Gleichung. Keine Lösung heißt vorbei. Zwei Lösungen sind der Eintritt und der Austritt. Sichtbar ist nur der **nähere** Punkt.\n\n**Warum sind manche Stellen heller als andere?** Es kommt auf den Winkel an. Fällt Licht senkrecht auf eine Fläche, bekommt sie am meisten ab. Fällt es schräg ein, verteilt sich dieselbe Menge auf mehr Fläche. Der Computer rechnet das mit dem Skalarprodukt aus der Richtung zur Lampe und dem Lot auf der Fläche. Genau so entstehen auf der Erde die Jahreszeiten.\n\n**Warum sieht das Modell trotzdem noch künstlich aus?** Die Schatten haben messerscharfe Kanten, weil die Lampe hier nur ein Punkt ist. Echte Lampen haben eine Fläche, und am Rand des Schattens sieht man nur einen Teil von ihr. Außerdem kommt Licht in Wirklichkeit auch von Wänden und Boden zurück. Im Modell steht dafür nur eine feste Grundhelligkeit.\n\n**Wie machen es Trickfilme besser?** Sie schicken durch jedes Pixel hunderte Strahlen, die an rauen Flächen in **zufällige** Richtungen weiterfliegen. Der Mittelwert ergibt weiches Licht. Das Verfahren heißt **Path Tracing**. Bei zu wenigen Strahlen rauscht das Bild wie ein altes Foto. Ein einziges Filmbild kann viele Stunden rechnen. Ein Film braucht 24 Bilder pro Sekunde, deshalb arbeiten tausende Computer gleichzeitig.\n\n**Und wie schaffen es Spiele in Echtzeit?** Sie mischen. Das Grundbild entsteht auf die schnelle Art: Man wirft Dreiecke auf den Bildschirm. Nur für Spiegelungen und Schatten schickt man Strahlen, oft weniger als einen je Pixel. Das verrauschte Ergebnis glättet dann ein [[neuron_ki|neuronales Netz]].\n\n**Warum helfen Kästen so sehr?** Ein Strahl berührt nur einen winzigen Teil der Welt. Mit einer einzigen Prüfung „Kasten verfehlt“ fallen tausende Dreiecke auf einmal weg. Das ist die [[binaersuche|binäre Suche]] in drei Dimensionen. In bewegten Szenen muss man die Kästen allerdings für jedes Bild anpassen.\n\n**Was passiert bei Glas und Wasser?** Dort teilt sich der Strahl. Ein Teil wird gespiegelt, der andere geht hinein und wird dabei [[brechung|gebrochen]]. Der Computer verfolgt beide und mischt ihre Farben. Schaust du steil auf einen See, siehst du den Grund. Schaust du flach darüber, siehst du den Himmel gespiegelt. Ein gutes Programm rechnet den Anteil für jeden Winkel aus. Bei Glas verdoppelt sich so mit jedem Treffer die Zahl der Strahlen: nach 10 Treffern wären es schon 1024. Deshalb begrenzt man die Tiefe, oder man würfelt und verfolgt jedes Mal nur **einen** der beiden Wege. Über viele Strahlen gemittelt kommt dasselbe heraus. Solches Rechnen mit dem Zufall heißt nach dem berühmten Spielkasino **Monte-Carlo-Verfahren** und wird überall dort benutzt, wo es zu viele Möglichkeiten gibt.',
    zh: '**可以这样倒着追踪光吗？** 可以。光路是可逆的：你在镜子里能看见别人，别人也能看见你。所以倒着走找到的，正是光正着走的路，只是省掉了那些永远进不了眼睛的光线。\n\n**怎样判断光线有没有碰到球？** 光线是直线，球有方程。把一个代入另一个，就得到一元二次方程。无解就是没碰到。两个解是射入点和射出点，能看见的只有**较近**的那个。\n\n**为什么有些地方更亮？** 取决于角度。光垂直照到表面时，得到的最多。斜着照时，同样多的光分散到更大的面积上。计算机用指向灯的方向和表面法线的数量积来计算。地球上的四季也正是这样产生的。\n\n**为什么模型看起来还是有点假？** 影子的边缘像刀切一样，因为这里的灯只是一个点。真正的灯有面积，在影子边缘只能看到它的一部分。此外，现实中墙壁和地面也会反射光。模型里只用一个固定的基础亮度来代替。\n\n**动画电影怎样做得更好？** 每个像素发出几百条光线，碰到粗糙表面后朝**随机**方向继续飞，取平均值就得到柔和的光。这种方法叫**路径追踪**。光线太少时，图像像老照片一样有噪点。一幅电影画面可能要算好多个小时，而电影每秒需要 24 幅，所以要让几千台计算机同时工作。\n\n**游戏怎么能实时做到？** 混合使用。基本画面用快速方法：把三角形投到屏幕上。只有反射和影子才发射光线，常常每像素不到一条。有噪点的结果再由[[neuron_ki|神经网络]]来平滑。\n\n**盒子为什么这么管用？** 一条光线只经过世界的极小一部分。只要一次检测“没碰到盒子”，几千个三角形就一下子排除了。这是三维中的[[binaersuche|二分查找]]。不过在运动的场景里，每幅画面都要调整盒子。\n\n**玻璃和水怎么处理？** 在那里光线会分成两份：一部分被反射，另一部分进入其中并发生[[brechung|折射]]。计算机两条都追踪，再混合它们的颜色。从高处往下看湖水，能看到湖底；贴着水面看过去，看到的是天空的倒影。好的程序会按每个角度算出比例。这样一来，碰到玻璃每次光线数都翻倍，10 次之后就有 1024 条。所以要限制深度，或者掷骰子决定，每次只追踪两条路中的**一条**。对许多光线取平均，结果是一样的。这种借助随机的计算以著名赌场命名，叫**蒙特卡洛方法**，凡是可能性太多的地方都会用到它。',
    en: '**May one simply follow light backwards?** Yes. A light path can be reversed: if you can see somebody in the mirror, they see you too. That is why going backwards one finds exactly the paths that light would take forwards. One only saves all the rays that never get into the eye.\n\n**How does one tell whether a ray hits a ball?** A ray is a straight line, a ball has an equation. If one is put into the other, a quadratic equation arises. No solution means missed. Two solutions are the entry and the exit. Only the **nearer** point is visible.\n\n**Why are some places brighter than others?** It depends on the angle. If light falls on a surface at right angles, it gets most. If it comes in at a slant, the same amount is spread over more surface. The computer works this out with the dot product of the direction to the lamp and the normal of the surface. This is exactly how the seasons arise on Earth.\n\n**Why does the model still look artificial?** The shadows have razor-sharp edges because the lamp here is only a point. Real lamps have an area, and at the edge of the shadow one sees only a part of it. Besides, in reality light also comes back from walls and floor. In the model there is only a fixed basic brightness for this.\n\n**How do animated films do it better?** They send hundreds of rays through every pixel, which fly on in **random** directions at rough surfaces. The average gives soft light. This method is called **path tracing**. With too few rays the picture is noisy like an old photo. A single film picture can take many hours to calculate. A film needs 24 pictures per second, so thousands of computers work at the same time.\n\n**And how do games manage it in real time?** They mix. The basic picture is made in the fast way: triangles are thrown onto the screen. Only for reflections and shadows are rays sent, often fewer than one per pixel. The noisy result is then smoothed by a [[neuron_ki|neural network]].\n\n**Why do boxes help so much?** A ray touches only a tiny part of the world. With a single test “box missed” thousands of triangles drop out at once. This is [[binaersuche|binary search]] in three dimensions. In moving scenes, however, the boxes have to be adapted for every picture.\n\n**What happens with glass and water?** There the ray splits. One part is reflected, the other goes in and is [[brechung|refracted]]. The computer follows both and mixes their colours. If you look down steeply at a lake, you see the bottom. If you look across it at a low angle, you see the sky reflected. A good program works out the share for every angle. With glass the number of rays doubles at every hit: after 10 hits there would already be 1024. That is why the depth is limited, or one throws dice and follows only **one** of the two paths each time. Averaged over many rays the result is the same. Such calculating with chance is called the **Monte Carlo method** after the famous casino and is used wherever there are too many possibilities.'
  },
  formula: {
    intro: { de: 'In welche Richtung fliegt ein gespiegelter Strahl weiter?', zh: '反射后的光线朝哪个方向飞？', en: 'In which direction does a reflected ray fly on?' },
    eq: { de: 'r = d − 2 · (d · n) · n', zh: 'r = d − 2 · (d · n) · n', en: 'r = d − 2 · (d · n) · n' },
    read: {
      de: 'Der gespiegelte Pfeil ist der ankommende Pfeil minus zweimal das Skalarprodukt aus ihm und dem Lot, mal das Lot.',
      zh: '反射箭头等于入射箭头减去两倍的“它与法线的数量积”乘以法线。',
      en: 'The reflected arrow is the incoming arrow minus twice its dot product with the normal, times the normal.'
    },
    symbols: [
      ['d', { de: 'Richtung des ankommenden Strahls', zh: '入射光线的方向', en: 'direction of the incoming ray' }],
      ['n', { de: 'Lot auf der Fläche, Länge 1', zh: '表面的法线，长度为 1', en: 'normal of the surface, length 1' }],
      ['r', { de: 'Richtung danach', zh: '反射后的方向', en: 'direction afterwards' }]
    ],
    example: {
      de: 'Ein Strahl fliegt mit d = (3 | −4) auf einen waagerechten Boden. Das Lot ist n = (0 | 1).\n\n1. Skalarprodukt: 3 · 0 + (−4) · 1 = −4\n\n2. r = (3 | −4) − 2 · (−4) · (0 | 1) = (3 | −4) + (0 | 8)\n\n3. r = (3 | 4)\n\nWaagerecht bleibt alles gleich, senkrecht dreht sich das Vorzeichen um. Die Länge ist vorher und nachher √(9 + 16) = 5.',
      zh: '一条光线以 d = (3 | −4) 射向水平地面。法线是 n = (0 | 1)。\n\n1. 数量积：3 · 0 + (−4) · 1 = −4\n\n2. r = (3 | −4) − 2 · (−4) · (0 | 1) = (3 | −4) + (0 | 8)\n\n3. r = (3 | 4)\n\n水平方向不变，竖直方向变号。前后的长度都是 √(9 + 16) = 5。',
      en: 'A ray flies with d = (3 | −4) towards a horizontal floor. The normal is n = (0 | 1).\n\n1. Dot product: 3 · 0 + (−4) · 1 = −4\n\n2. r = (3 | −4) − 2 · (−4) · (0 | 1) = (3 | −4) + (0 | 8)\n\n3. r = (3 | 4)\n\nHorizontally everything stays the same, vertically the sign is reversed. The length before and after is √(9 + 16) = 5.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Raytracing kommt Licht aus dem Auge.“', zh: '“光线追踪认为光从眼睛里发出。”', en: '"In ray tracing light comes out of the eye."' },
      fix: {
        de: 'Nur die Rechnung beginnt dort. Das Licht im Modell stammt weiterhin von der Lampe.',
        zh: '只是计算从那里开始。模型中的光仍然来自灯。',
        en: 'Only the calculation starts there. The light in the model still comes from the lamp.'
      }
    },
    {
      claim: { de: '„Alle 3D-Spiele benutzen Raytracing.“', zh: '“所有三维游戏都用光线追踪。”', en: '"All 3D games use ray tracing."' },
      fix: {
        de: 'Die meisten Bilder entstehen schneller, indem Dreiecke auf den Bildschirm geworfen werden.',
        zh: '大多数画面用更快的方法：把三角形投射到屏幕上。',
        en: 'Most pictures are made faster, by throwing triangles onto the screen.'
      }
    },
    {
      claim: { de: '„Mehr Pixel kosten kaum mehr Zeit.“', zh: '“像素多一些，几乎不多花时间。”', en: '"More pixels cost hardly any more time."' },
      fix: {
        de: 'Doppelte Breite und doppelte Höhe bedeuten viermal so viele Strahlen.',
        zh: '宽和高都加倍，光线就变成四倍。',
        en: 'Twice the width and twice the height mean four times as many rays.'
      }
    },
    {
      claim: { de: '„Man muss den Schatten extra zeichnen.“', zh: '“影子要另外画上去。”', en: '"The shadow has to be drawn separately."' },
      fix: {
        de: 'Er entsteht von selbst: Vom Treffer aus ist der Weg zur Lampe versperrt.',
        zh: '它自动出现：从击中点到灯的路被挡住了。',
        en: 'It arises by itself: from the hit the way to the lamp is blocked.'
      }
    }
  ],
  life: {
    de: '**Kino**: Fast alle Animationsfilme und viele Filmtricks entstehen heute so.\n\n**Architektur**: Vor dem Bau berechnet man, wie hell ein Klassenzimmer im Dezember um neun Uhr ist.\n\n**Handyempfang und Schall**: Auch Funkwellen und Töne lassen sich näherungsweise als Strahlen verfolgen. So plant man Sendemasten und Konzertsäle.\n\n**Ausprobieren**: Die freie Software Blender kann Path Tracing. Mit einer Kugel, einem Boden und einer Lampe hast du in zehn Minuten dein erstes Bild.',
    zh: '**电影**：如今几乎所有动画片和许多特效都是这样做的。\n\n**建筑**：动工之前就能算出十二月早上九点教室里有多亮。\n\n**手机信号和声音**：无线电波和声音也可以近似地当作射线来追踪。人们这样规划基站和音乐厅。\n\n**亲手试试**：免费软件 Blender 就能做路径追踪。一个球、一块地面和一盏灯，十分钟就能做出你的第一幅图。',
    en: '**Cinema**: almost all animated films and many film tricks are made in this way today.\n\n**Architecture**: before building, one calculates how bright a classroom is in December at nine o’clock.\n\n**Mobile reception and sound**: radio waves and sounds can also be followed approximately as rays. In this way transmitter masts and concert halls are planned.\n\n**Trying it out**: the free software Blender can do path tracing. With a ball, a floor and a lamp you have your first picture in ten minutes.'
  },
  quiz: [
    {
      q: {
        de: 'Die Gleichung für Strahl und Kugel hat keine Lösung. Was bedeutet das?',
        zh: '光线与球的方程无解。这意味着什么？',
        en: 'The equation for ray and ball has no solution. What does this mean?'
      },
      options: [
        { de: 'Der Strahl geht an der Kugel vorbei.', zh: '光线从球旁边经过。', en: 'The ray passes by the ball.' },
        { de: 'Der Strahl steckt in der Kugel fest.', zh: '光线卡在球里。', en: 'The ray is stuck in the ball.' },
        { de: 'Die Kugel spiegelt.', zh: '球是镜面的。', en: 'The ball is a mirror.' }
      ],
      answer: 0,
      explain: { de: 'Es gibt keinen gemeinsamen Punkt.', zh: '没有公共点。', en: 'There is no common point.' }
    },
    {
      q: {
        de: 'Ein Bild wird statt mit 1000 · 500 mit 2000 · 1000 Pixeln gerechnet. Wie viel länger dauert es ungefähr?',
        zh: '图像从 1000 · 500 像素改为 2000 · 1000 像素。时间大约变成几倍？',
        en: 'A picture is calculated with 2000 · 1000 instead of 1000 · 500 pixels. About how many times as long does it take?'
      },
      options: [
        { de: 'doppelt so lang', zh: '两倍', en: 'twice as long' },
        { de: 'viermal so lang', zh: '四倍', en: 'four times as long' },
        { de: 'achtmal so lang', zh: '八倍', en: 'eight times as long' }
      ],
      answer: 1,
      explain: { de: '2 000 000 statt 500 000 Strahlen.', zh: '2 000 000 条光线，而不是 500 000 条。', en: '2,000,000 instead of 500,000 rays.' }
    },
    {
      q: { de: 'Warum haben Schatten in Wirklichkeit oft weiche Ränder?', zh: '为什么现实中的影子边缘往往是柔和的？', en: 'Why do shadows in reality often have soft edges?' },
      options: [
        { de: 'Weil Licht langsam ist.', zh: '因为光很慢。', en: 'Because light is slow.' },
        { de: 'Weil Schatten sich bewegen.', zh: '因为影子在动。', en: 'Because shadows move.' },
        {
          de: 'Weil Lampen eine Fläche haben und am Rand nur teilweise verdeckt sind.',
          zh: '因为灯有面积，在边缘处只被部分遮挡。',
          en: 'Because lamps have an area and are only partly covered at the edge.'
        }
      ],
      answer: 2,
      explain: {
        de: 'Auch die Sonne ist kein Punkt. Darum sind lange Schatten am Ende verschwommen.',
        zh: '太阳也不是一个点，所以长影子的末端是模糊的。',
        en: 'The sun is not a point either. That is why long shadows are blurred at the end.'
      }
    }
  ],
  ledger: [
    { v: 864, calc: () => 36 * 24, note: undefined },
    { v: 1048576, calc: () => 2 ** 20, note: undefined },
    { v: 16777216, calc: () => 2 ** 24, note: undefined },
    { v: 40, calc: () => 2 * 20, note: undefined },
    { v: 48, calc: () => 2 * 24, note: undefined },
    { v: 1024, calc: () => 2 ** 10, note: undefined },
    { v: 5, calc: () => Math.hypot(3, 4), note: undefined },
    { v: 2000000, calc: () => 2000 * 1000, note: undefined }
  ]
});
