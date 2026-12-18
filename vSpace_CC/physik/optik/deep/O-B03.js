/* O-B03 · Wissen: Bilder am ebenen Spiegel / 平面镜成像 / Images in a plane mirror */
Lab.deep({
  id: 'O-B03',
  lead: {
    de: 'Das Spiegelbild in einem ebenen Spiegel liegt genauso weit **hinter** dem Spiegel, wie der Gegenstand davor steht: **Bildweite = Gegenstandsweite**, b = g. Das Bild ist gleich groß und aufrecht, und es ist ein [[virtuelles_bild|virtuelles Bild]]: Von dort kommt in Wirklichkeit kein Licht.',
    zh: '平面镜中的像在镜子**后面**的距离，和物体在镜子前面的距离一样：**像距 = 物距**，即 b = g。像和物体一样大，而且是正立的。它是[[virtuelles_bild|虚像]]：实际上并没有光从那里发出。',
    en: 'The mirror image in a plane mirror lies as far **behind** the mirror as the object stands in front of it: **image distance = object distance**, b = g. The image is the same size and upright, and it is a [[virtuelles_bild|virtual image]]: in reality no light comes from there.'
  },
  seen: {
    de: `Hinter einen echten Spiegel kann man nicht greifen. Darum hast du mit einer **Glasscheibe** gearbeitet: Sie spiegelt ein wenig und lässt trotzdem den Blick hindurch. Vor der Scheibe brannte Kerze 1, dahinter stand die nicht brennende Kerze 2.

Zuerst stand Kerze 1 **20 cm** vor der Scheibe. Du solltest vorhersagen, wo ihr Bild erscheint, und Kerze 2 verschieben, bis sie zu brennen **schien**. Das trat ein, als das Bild der Flamme auf dem Docht von Kerze 2 saß: bei **20 cm** hinter der Scheibe und genau gegenüber, auf einer Linie senkrecht zur Scheibe. Zusammen ergibt das 20 cm + 20 cm = 40 cm zwischen Kerze 1 und Kerze 2 (gerechnet, vom Labor nicht angezeigt).

Danach hast du mindestens drei verschiedene Abstände g gewählt, jedes Mal Kerze 2 passend gesucht und mit „Messwert eintragen“ gespeichert. Welche g du wählst, ist deine Sache; eine mögliche Tabelle:

<table><tr><th>g (Kerze 1 vor der Scheibe)</th><th>b (Kerze 2 hinter der Scheibe)</th></tr><tr><td>10 cm</td><td>10 cm</td></tr><tr><td>20 cm</td><td>20 cm</td></tr><tr><td>30 cm</td><td>30 cm</td></tr></table>

Jedes Mal gilt b = g.

Zuletzt zeigte das Labor die Lichtstrahlen, und du hast den Beobachter (das Auge) zur Seite geschoben. Die Reflexionspunkte auf der Scheibe wanderten, aber die gestrichelten Verlängerungen trafen sich immer im selben Punkt: Das Bild blieb an seinem Ort.`,
    zh: `真正的镜子后面摸不到，所以你用了一块**玻璃板**：它能反射一点光，同时还能看穿。板前点着蜡烛 1，板后放着没点燃的蜡烛 2。

一开始蜡烛 1 在玻璃板前 **20 cm**。你先预测它的像出现在哪里，再移动蜡烛 2，直到它**看起来**被点燃了。当火焰的像正好落在蜡烛 2 的烛芯上时就是这样：蜡烛 2 在玻璃板后 **20 cm**，并且正好相对，也就是两支蜡烛的连线与玻璃板垂直。两者合起来，蜡烛 1 和蜡烛 2 相距 20 cm + 20 cm = 40 cm（这 40 cm 实验室不会显示，是算出来的）。

然后你至少选了三个不同的物距 g，每次都找到合适的蜡烛 2 位置，并点“记录这组数据”保存。选哪些 g 由你决定；一张可能的表格如下：

<table><tr><th>g（蜡烛 1 在板前）</th><th>b（蜡烛 2 在板后）</th></tr><tr><td>10 cm</td><td>10 cm</td></tr><tr><td>20 cm</td><td>20 cm</td></tr><tr><td>30 cm</td><td>30 cm</td></tr></table>

每次都是 b = g。

最后实验室显示出光线，你把观察者（眼睛）移到旁边。玻璃板上的反射点移动了，但虚线延长线始终相交于同一点：像的位置没有变。`,
    en: `You cannot reach behind a real mirror, so you worked with a **glass plate**: it reflects a little and still lets you see through. Candle 1 burned in front of the plate, the unlit candle 2 stood behind it.

At first candle 1 stood **20 cm** in front of the plate. You predicted where its image appears, then moved candle 2 until it **seemed** to burn. That happened when the image of the flame sat exactly on the wick of candle 2: **20 cm** behind the plate and directly opposite, so on a line perpendicular to the plate. Together that gives 20 cm + 20 cm = 40 cm between candle 1 and candle 2 (the lab does not display these 40 cm; they are calculated).

After that you chose at least three different distances g, each time found the matching place for candle 2 and saved it with "Record reading". Which g you pick is up to you; one possible table:

<table><tr><th>g (candle 1 in front of the plate)</th><th>b (candle 2 behind the plate)</th></tr><tr><td>10 cm</td><td>10 cm</td></tr><tr><td>20 cm</td><td>20 cm</td></tr><tr><td>30 cm</td><td>30 cm</td></tr></table>

Every time b = g.

Finally the lab showed the light rays and you moved the observer (the eye) sideways. The points of reflection on the plate moved, but the dashed extensions always met at the same point: the image stayed where it was.`
  },
  why: {
    de: `Licht geht von der Flamme in alle Richtungen. Ein Teil trifft die Scheibe und wird nach dem [[reflexionsgesetz]] zurückgeworfen: Der Winkel zum [[lot|Lot]] beim Auftreffen ist gleich dem Winkel beim Zurückwerfen. Manche gelangen in dein Auge.

Dein Gehirn kennt nur eine Regel: Licht läuft geradlinig. Es verlängert darum jeden Strahl, der ins Auge kommt, gedanklich gerade nach hinten durch die Scheibe. Alle diese Verlängerungen schneiden sich in **einem** Punkt, und dort „sieht“ man die Flamme. Die Geometrie zeigt: Dieser Punkt liegt genau gegenüber der Flamme, so weit hinter der Scheibe, wie die Flamme davor steht. Deshalb gilt b = g.

Dort ist aber nichts: Kein Licht läuft vom Bildpunkt aus. Darum nennt man das Bild **virtuell**. Ein Schirm an dieser Stelle bliebe dunkel. Man sieht das Bild trotzdem, denn ins Auge kommt Licht von der Flamme, das an der Scheibe nur einen Knick gemacht hat.`,
    zh: `火焰的光向各个方向射出。其中一部分射到玻璃板上，按照[[reflexionsgesetz]]被反射回来：入射时与[[lot]]的夹角，等于反射时与法线的夹角。这些光线有一部分进入你的眼睛。

大脑只知道一条规则：光是沿直线传播的。所以它把每一条进入眼睛的光线在想象中向后延长，一直穿过玻璃板。所有这些延长线都相交于**同一个**点，我们就在那里“看到”火焰。由几何关系可以得出：这个点正好在火焰的对面，在板后的距离和火焰在板前的距离一样远。所以 b = g。

但板后的那个位置其实什么也没有：没有光从像点发出。所以这个像叫**虚像**。在那里放一块光屏，屏上是暗的。我们仍然能看到这个像，因为进入眼睛的光确实来自火焰，只是在玻璃板上拐了个弯。`,
    en: `Light from the flame goes in all directions. Part of it hits the plate and is reflected according to the [[reflexionsgesetz]]: the angle to the [[lot|normal]] on arrival equals the angle on leaving. Some of these rays reach your eye.

Your brain knows only one rule: light travels in straight lines. So it extends every ray that enters the eye backwards in thought, straight through the plate. All these extensions meet at **one** point, and there you "see" the flame. Geometry shows that this point lies directly opposite the flame and as far behind the plate as the flame is in front of it. That is why b = g.

But there is nothing behind the plate at that point: no light starts from the image point. That is why the image is called **virtual**. A screen placed there would stay dark. You still see the image, because light really does enter your eye – light from the flame that has only bent at the plate.`
  },
  formula: {
    intro: {
      de: 'Aus den Messungen wird eine Regel. Gegenstandsweite g ist der Abstand des Gegenstands vom Spiegel, Bildweite b der des Bildes (senkrecht zur Spiegelfläche gemessen).',
      zh: '测量结果可以归结为一条简单的规律。物距 g 是物体到镜面的距离，像距 b 是像到镜面的距离（垂直于镜面测量）。',
      en: 'The measurements turn into a simple rule. The object distance g is the distance of the object from the mirror, the image distance b the distance of the image from the mirror (measured perpendicular to the mirror surface).'
    },
    eq: 'b = g',
    read: {
      de: 'Bildweite gleich Gegenstandsweite. Gegenstand und Bild sind dann 2 · g voneinander entfernt.',
      zh: '像距等于物距。物体与像之间的距离因此是 2 · g。',
      en: 'image distance equals object distance. The distance between object and image is then 2 · g.'
    },
    symbols: [
      ['g', { de: 'Gegenstandsweite in cm oder m: Abstand des Gegenstands vom Spiegel', zh: '物距，单位 cm 或 m：物体到镜面的距离', en: 'object distance in cm or m: distance of the object from the mirror' }],
      ['b', { de: 'Bildweite in cm oder m: Abstand des Bildes vom Spiegel, hinter dem Spiegel gemessen', zh: '像距，单位 cm 或 m：像到镜面的距离，在镜后测量', en: 'image distance in cm or m: distance of the image from the mirror, measured behind the mirror' }]
    ],
    example: {
      de: `Kerze: g = 20 cm, also b = 20 cm. Kerze 1 und ihr Bild sind 20 cm + 20 cm = **40 cm** voneinander entfernt.

Du selbst: Du stehst 1,5 m vor dem Spiegel, dein Bild ist 1,5 m dahinter. Zwischen euch liegen 1,5 m + 1,5 m = **3 m**.

Gehst du 1 m auf den Spiegel zu, werden g und b je 1 m kleiner. Der Abstand zu deinem Bild nimmt also um **2 m** ab.`,
      zh: `用蜡烛：g = 20 cm，所以 b = 20 cm。蜡烛 1 和它的像相距 20 cm + 20 cm = **40 cm**。

用你自己：你站在镜子前 1.5 m，你的像在镜子后 1.5 m。你和像之间相距 1.5 m + 1.5 m = **3 m**。

你向镜子走近 1 m，g 减少 1 m，b 也减少 1 m。所以你和像之间的距离缩短了 **2 m**。`,
      en: `With the candle: g = 20 cm, so b = 20 cm. Candle 1 and its image are 20 cm + 20 cm = **40 cm** apart.

With yourself: you stand 1.5 m in front of the mirror, your image is 1.5 m behind it. Between you and your image there are 1.5 m + 1.5 m = **3 m**.

If you walk 1 m towards the mirror, g becomes 1 m smaller – and so does b. The distance between you and the image therefore shrinks by **2 m**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Spiegelbild sitzt auf der Spiegelfläche.“', zh: '“像就在镜面上。”', en: '"The mirror image sits on the mirror surface."' },
      fix: {
        de: 'Das Bild liegt hinter dem Spiegel, so weit wie der Gegenstand davor steht. Auf dem Spiegel liegt nur der Reflexionspunkt; das Bild entsteht erst im Kopf, wenn man die Strahlen gerade nach hinten verlängert.',
        zh: '像在镜子后面，和物体在镜前的距离一样远。光被反射的地方只是反射点；像是我们把光线沿直线向后延长，在大脑中“形成”的。',
        en: 'The image lies behind the mirror, as far as the object is in front. Where the light is reflected there is only the point of reflection; the image arises in the head when the rays are extended straight backwards.'
      }
    },
    {
      claim: { de: '„Das Bild wandert mit, wenn ich mich seitlich bewege.“', zh: '“我向旁边移动，像也跟着移动。”', en: '"The image moves along when I move sideways."' },
      fix: {
        de: 'Im Experiment wanderten beim Verschieben des Beobachters die Reflexionspunkte, die Verlängerungen trafen sich aber immer im selben Punkt. Das Bild bleibt, wo es ist, solange der Gegenstand ruht. Darum sehen alle im Raum es an der gleichen Stelle.',
        zh: '实验中你移动了观察者：反射点移动了，但延长线始终相交于同一点。只要物体不动，像就留在原处。所以房间里的每个人看到的像都在同一个位置。',
        en: 'In the experiment you moved the observer: the points of reflection moved, but the extensions always met at the same point. The image stays where it is as long as the object does not move. That is why everyone in the room sees it in the same place.'
      }
    },
    {
      claim: { de: '„Ein Bild kann man immer auf einem Schirm sehen.“', zh: '“像总是可以用光屏接收到。”', en: '"An image can always be caught on a screen."' },
      fix: {
        de: 'Das gilt nur für reelle Bilder, bei denen sich das Licht im Bildpunkt wirklich trifft. Das Spiegelbild ist virtuell: Hinter dem Spiegel kommt kein Licht an, ein Schirm dort bliebe dunkel.',
        zh: '这只适用于实像，即光真的在像点汇聚。平面镜中的像是虚像：镜后没有光到达，在那里放光屏，屏上是暗的。',
        en: 'That holds only for real images, where the light really meets at the image point. The image in a plane mirror is virtual: no light arrives behind the mirror, and a screen there would stay dark.'
      }
    }
  ],
  life: {
    de: `**Schaufenster:** Abends, wenn es drinnen dunkel ist, spiegelst du dich in der Glasscheibe – wie in der Scheibe im Versuch.

Eine Frage bleibt: Wie groß muss ein Spiegel sein, damit du dich ganz sehen kannst? Das klärst du in der nächsten Lektion, **Der Ganzkörperspiegel: Wie groß muss er sein?**`,
    zh: `**橱窗：** 傍晚室内光线很暗时，你会在玻璃上看到自己的像——和实验里的玻璃板是一样的道理。

还有一个问题：镜子要多大，你才能看到自己的全身？这在下一课里解决：**全身镜：要多大才够？**`,
    en: `**Shop windows:** in the evening, when it is dark inside, you see yourself in the glass pane – just like the plate in the experiment.

One question remains: how large must a mirror be for you to see all of yourself? You will find out in the next lesson, **The full-length mirror: how big must it be?**`
  },
  quiz: [
    {
      q: { de: 'Eine Kerze steht 30 cm vor einem ebenen Spiegel. Wie weit liegt ihr Bild von der Kerze entfernt?', zh: '一支蜡烛在平面镜前 30 cm。它的像离蜡烛多远？', en: 'A candle stands 30 cm in front of a plane mirror. How far is its image from the candle?' },
      options: [
        { de: '60 cm', zh: '60 cm', en: '60 cm' },
        { de: '30 cm', zh: '30 cm', en: '30 cm' },
        { de: '15 cm', zh: '15 cm', en: '15 cm' },
        { de: '0 cm', zh: '0 cm', en: '0 cm' }
      ],
      answer: 0,
      explain: { de: 'Das Bild liegt 30 cm hinter dem Spiegel. Von der Kerze bis zum Bild sind es 30 cm + 30 cm = 60 cm.', zh: '像在镜后 30 cm。从蜡烛到像是 30 cm + 30 cm = 60 cm。', en: 'The image lies 30 cm behind the mirror. From the candle to the image it is 30 cm + 30 cm = 60 cm.' }
    },
    {
      q: { de: 'Woran liegt es, dass man das Bild im ebenen Spiegel nicht auf einem Schirm auffangen kann?', zh: '为什么平面镜中的像不能用光屏接收？', en: 'Why can the image in a plane mirror not be caught on a screen?' },
      options: [
        { de: 'Es ist virtuell: Hinter dem Spiegel läuft kein Licht vom Bildpunkt aus.', zh: '它是虚像：镜后没有光从像点发出。', en: 'It is virtual: no light starts from the image point behind the mirror.' },
        { de: 'Das Bild ist kleiner als der Gegenstand.', zh: '像比物体小。', en: 'The image is smaller than the object.' },
        { de: 'Das Bild steht auf dem Kopf.', zh: '像是倒立的。', en: 'The image is upside down.' }
      ],
      answer: 0,
      explain: { de: 'Das Licht wird am Spiegel zurückgeworfen und scheint nur von einem Punkt dahinter zu kommen. Gleich groß und aufrecht ist das Bild ohnehin.', zh: '光在镜面上被反射回来，只是看起来像从镜后一点发出。像和物体一样大，而且是正立的——这两点都不是原因。', en: 'The light is reflected at the mirror and only seems to come from a point behind it. The image is the same size and upright – neither is the reason.' }
    },
    {
      q: { de: 'Du stehst 2 m vor einem Spiegel und gehst 0,5 m auf ihn zu. Wie weit bist du dann von deinem Spiegelbild entfernt?', zh: '你站在镜子前 2 m，然后朝镜子走近 0.5 m。这时你和镜中的像相距多远？', en: 'You stand 2 m in front of a mirror and walk 0.5 m towards it. How far are you from your mirror image then?' },
      options: [
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '1,5 m', zh: '1.5 m', en: '1.5 m' },
        { de: '4 m', zh: '4 m', en: '4 m' },
        { de: '2,5 m', zh: '2.5 m', en: '2.5 m' }
      ],
      answer: 0,
      explain: { de: 'Danach ist g = 2 m − 0,5 m = 1,5 m. Das Bild ist 1,5 m hinter dem Spiegel, also sind es 1,5 m + 1,5 m = 3 m. (4 m war der Abstand vorher.)', zh: '走近后 g = 2 m − 0.5 m = 1.5 m。像在镜后 1.5 m，所以相距 1.5 m + 1.5 m = 3 m。（4 m 是走近之前的距离。）', en: 'Afterwards g = 2 m − 0.5 m = 1.5 m. The image is 1.5 m behind the mirror, so the distance is 1.5 m + 1.5 m = 3 m. (4 m was the distance before.)' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 20, note: 'g in the first setting (cm); b = g' },
    { v: 40, calc: () => 20 + 20, note: 'candle 1 to candle 2 / image, cm' },
    { v: 10, calc: () => 10, note: 'table g=b=10 cm' },
    { v: 30, calc: () => 30, note: 'table g=b=30 cm' },
    { v: 15, calc: () => 30 / 2, note: 'quiz 1 wrong option' },
    { v: 2.5, calc: () => 2 + 0.5, note: 'quiz 3 wrong option' },
    { v: 3, calc: () => 1.5 + 1.5, note: 'you and your image at g = 1.5 m, m' },
    { v: 0.5, calc: () => 0.5, note: 'quiz 3: steps towards mirror, m' },
    { v: 2, calc: () => 2 * 1, note: 'distance shrinks by 2 m' },
    { v: 60, calc: () => 30 + 30, note: 'quiz 1' },
    { v: 1.5, calc: () => 2 - 0.5, note: 'quiz 3: new g in m' },
    { v: 4, calc: () => 2 + 2, note: 'quiz 3: old distance in m' }
  ]
});
