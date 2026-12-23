/* S-D09 · Wissen: Überschall und der Machsche Kegel / 超声速与马赫锥 / Supersonic speed and the Mach cone */
Lab.deep({
  id: 'S-D09',
  lead: {
    de: 'Jede [[wellenfront]] läuft mit der [[schallgeschwindigkeit]] c von dem Ort weg, an dem sie entstanden ist. Ist die Quelle schneller als c, bleiben alle Fronten hinter ihr zurück und bilden gemeinsam den [[machscher_kegel|Machschen Kegel]] mit **sin α = 1 / Ma**.',
    zh: '每个[[wellenfront]]都以[[schallgeschwindigkeit]] c 从它产生的地方向外传播。如果声源比 c 还快，所有波面就都落在它后面，共同组成[[machscher_kegel]]，并且 **sin α = 1 / Ma**。',
    en: 'Every [[wellenfront]] travels at the [[schallgeschwindigkeit]] c away from the place where it was created. If the source is faster than c, all fronts stay behind it and together form the [[machscher_kegel|Mach cone]] with **sin α = 1 / Ma**.'
  },
  seen: {
    de: `Im Bild siehst du eine Momentaufnahme: die Quelle und die letzten acht Fronten, die sie in gleichen Zeitabständen ausgesandt hat. Die älteste Front ist die größte.

Bei **Ma = 0,5** drängen sich die Fronten vor der Quelle zusammen und liegen hinten weit auseinander. Bei **Ma = 1** hast du geprüft, was du vorhergesagt hattest: Alle Fronten berühren sich vorn genau an der Quelle.

Dann hast du die Machzahl gesucht, bei der α = 30° ist. Oberhalb von Ma = 1 erscheint ein roter Kegel, der alle Fronten von außen berührt. Unter dem Regler zeigt das Labor die Geschwindigkeit und den Winkel:

<table><tr><th>Ma</th><th>v</th><th>α</th></tr><tr><td>0,5</td><td>617 km/h</td><td>kein Kegel</td></tr><tr><td>1,0</td><td>1235 km/h</td><td>kein Kegel</td></tr><tr><td>1,2</td><td>1482 km/h</td><td>56,4°</td></tr><tr><td>1,5</td><td>1852 km/h</td><td>41,8°</td></tr><tr><td>2,0</td><td>2470 km/h</td><td>30,0°</td></tr></table>

Bei **Ma = 2** passt es: α = 30°. Im Quiz steht die Quelle bei Ma = 2,5, der Kegel ist dort noch spitzer: α = 23,6°.`,
    zh: `图中是一个瞬间快照：声源，以及它按相等时间间隔发出的最近八个波面。最老的波面最大。

在 **Ma = 0.5** 时，波面在声源前方挤在一起，在后方则相距较远。在 **Ma = 1** 时，你检验了自己的预测：所有波面在前方恰好于声源处相切。

接着你寻找使 α = 30° 的马赫数。当 Ma 大于 1 时，会出现一个红色的锥面，从外侧与所有波面相切。滑块下方显示速度和角度：

<table><tr><th>Ma</th><th>v</th><th>α</th></tr><tr><td>0.5</td><td>617 km/h</td><td>没有锥</td></tr><tr><td>1.0</td><td>1235 km/h</td><td>没有锥</td></tr><tr><td>1.2</td><td>1482 km/h</td><td>56.4°</td></tr><tr><td>1.5</td><td>1852 km/h</td><td>41.8°</td></tr><tr><td>2.0</td><td>2470 km/h</td><td>30.0°</td></tr></table>

**Ma = 2** 时正好：α = 30°。测验里声源的 Ma = 2.5，锥更尖：α = 23.6°。`,
    en: `The picture is a snapshot: the source and the last eight fronts it emitted at equal time intervals. The oldest front is the largest.

At **Ma = 0.5** the fronts crowd together ahead of the source and lie far apart behind it. At **Ma = 1** you checked your prediction: all fronts touch in front, exactly at the source.

Then you looked for the Mach number at which α = 30°. Above Ma = 1 a red cone appears that touches all fronts from outside. Below the slider the lab shows the speed and the angle:

<table><tr><th>Ma</th><th>v</th><th>α</th></tr><tr><td>0.5</td><td>617 km/h</td><td>no cone</td></tr><tr><td>1.0</td><td>1235 km/h</td><td>no cone</td></tr><tr><td>1.2</td><td>1482 km/h</td><td>56.4°</td></tr><tr><td>1.5</td><td>1852 km/h</td><td>41.8°</td></tr><tr><td>2.0</td><td>2470 km/h</td><td>30.0°</td></tr></table>

At **Ma = 2** it fits: α = 30°. In the quiz the source is at Ma = 2.5, where the cone is sharper still: α = 23.6°.`
  },
  why: {
    de: `Schall braucht einen Stoff, der ihn weiterträgt, hier die Luft. Ist eine Front einmal ausgesandt, dann „gehört“ sie der Luft: In ruhender Luft breitet sie sich als Kugel mit c um ihren Entstehungsort aus, egal, was die Quelle danach tut. Die Quelle kann die Front nicht mitziehen und nicht anschieben.

Stell dir vor, du läufst durch einen Teich und tippst bei jedem Schritt ins Wasser. Jeder Ring bleibt um seine Stelle zentriert, während du weiterläufst. (Wasserwellen gehorchen allerdings etwas anderen Regeln als Schall.)

Damit hängt alles am Wettlauf zwischen v und c:

<ul><li>**Ma < 1:** Die Fronten eilen voraus. Vorn liegen sie enger, hinten weiter – das ist der [[dopplereffekt|Dopplereffekt]].</li><li>**Ma = 1:** Die Quelle bleibt genau an der Vorderkante aller Fronten. Ihre Druckschwankungen kommen dort gleichzeitig an und addieren sich zu einer starken Druckfront. Bei echten Flugzeugen steigt nahe Ma = 1 auch der Luftwiderstand stark an – daher das Wort „Schallmauer“.</li><li>**Ma > 1:** Die Quelle überholt ihre eigenen Fronten. Die vielen Kugeln haben eine gemeinsame Hülle: einen Kegel mit der Quelle als Spitze.</li></ul>

Auf dieser Hülle treffen Beiträge vieler Fronten fast gleichzeitig ein. Deshalb ändert sich der Luftdruck dort ganz plötzlich. Außerhalb des Kegels hört man noch nichts von der Quelle. Streicht der Kegel über dein Ohr, hörst du einen Knall, den **Überschallknall**.

Warum wird der Kegel spitzer, wenn die Quelle schneller wird? In derselben Zeit wächst jede Front gleich stark, die Quelle kommt aber weiter voran. Die Spitze liegt dann weit vor den Kugeln, und die Linien von der Spitze zu den Kugeln verlaufen flacher zur Flugbahn. Im Labor siehst du das, wenn du den Regler langsam von 1,2 nach oben schiebst: Die Fronten behalten ihre Größe, nur ihre Mittelpunkte rücken weiter auseinander.`,
    zh: `声音需要靠介质传播，这里就是空气。波面一旦发出，就“归”空气了：在静止空气中，它以产生地点为球心、以 c 向外扩展，无论声源之后做什么。声源既拖不走它，也推不快它。

想象你走过一个浅水池，每走一步就点一下水面。你继续往前走，每个水圈仍以自己的那一点为中心。（不过水波遵循的规律和声波有些不同。）

所以一切取决于 v 和 c 的赛跑：

<ul><li>**Ma < 1：** 波面跑在前面。前方较密，后方较疏——这就是[[dopplereffekt]]。</li><li>**Ma = 1：** 声源始终位于所有波面的最前缘。它们的压强变化在那里同时到达，叠加成很强的压力波前。真实飞机在 Ma = 1 附近空气阻力也会急剧增大——“音障”一词由此而来。</li><li>**Ma > 1：** 声源超过了自己发出的波面。许多球面有一个共同的包络：以声源为顶点的锥面。</li></ul>

在这个包络上，许多波面的贡献几乎同时到达，因此那里的气压变化非常突然。在锥面之外，还完全听不到这个声源。当锥面扫过你的耳朵，你就听到一声巨响，即**音爆**。

为什么声源越快，锥越尖？在相同的时间里，每个波面增大的量相同，而声源却飞得更远。锥尖于是远远跑在球面前方，从锥尖到球面的连线与飞行路线的夹角就更小。在实验室里，把滑块从 1.2 慢慢往上推就能看到：波面大小不变，只是它们的球心相距更远了。`,
    en: `Sound needs a material to carry it, here the air. Once a front has been emitted, it "belongs" to the air: in still air it spreads as a sphere at c around the place where it was created, whatever the source does next. The source can neither drag the front along nor push it.

Imagine wading through a pond and tapping the water at every step. Each ring stays centred on its own spot while you walk on. (Water waves do follow somewhat different rules from sound, though.)

So everything depends on the race between v and c:

<ul><li>**Ma < 1:** the fronts run ahead. They are closer in front and wider behind – this is the [[dopplereffekt|Doppler effect]].</li><li>**Ma = 1:** the source stays exactly at the leading edge of all fronts. Their pressure changes arrive there together and add up to a strong pressure front. For real aircraft the air drag also rises sharply near Ma = 1 – hence the term "sound barrier".</li><li>**Ma > 1:** the source overtakes its own fronts. The many spheres have a common envelope: a cone with the source at its tip.</li></ul>

On this envelope the contributions of many fronts arrive almost together. That is why the air pressure changes very suddenly there. Outside the cone you hear nothing of the source yet. When the cone sweeps across your ear, you hear a bang, the **sonic boom**.

Why does the cone get sharper when the source gets faster? In the same time every front grows by the same amount, but the source gets further ahead. The tip then lies far in front of the spheres, and the lines from the tip to the spheres run at a smaller angle to the flight path. In the lab you see this when you slowly push the slider up from 1.2: the fronts keep their size, only their centres move further apart.`
  },
  formula: {
    intro: {
      de: 'Betrachte eine Front, die vor der Zeit t ausgesandt wurde. Sie hat jetzt den Radius c·t. Die Quelle ist inzwischen die Strecke v·t weitergeflogen. Die Kegellinie geht von der Quelle aus und berührt den Kreis; der Radius zum Berührpunkt steht senkrecht auf ihr. So entsteht ein rechtwinkliges Dreieck mit der Hypotenuse v·t und der Gegenkathete c·t.',
      zh: '考虑一个在时间 t 之前发出的波面。它现在的半径是 c·t。这段时间里声源向前飞了 v·t。锥面的母线从声源出发，与这个圆相切；通向切点的半径与母线垂直。于是得到一个直角三角形：斜边为 v·t，α 的对边为 c·t。',
      en: 'Take a front emitted a time t ago. It now has the radius c·t. Meanwhile the source has flown the distance v·t. The cone line starts at the source and touches the circle; the radius to the point of contact is perpendicular to it. This gives a right-angled triangle with hypotenuse v·t and opposite side c·t.'
    },
    eq: 'sin α = c / v = 1 / Ma    (Ma > 1)',
    read: {
      de: 'Sinus Alpha gleich c durch v, also 1 durch Machzahl.',
      zh: 'α 的正弦等于 c 除以 v，也就是 1 除以马赫数。',
      en: 'sine of alpha equals c over v, that is, 1 over the Mach number.'
    },
    symbols: [
      ['α', { de: 'halber Öffnungswinkel des Kegels, gemessen zwischen Flugbahn und Kegellinie', zh: '锥的半顶角，即飞行路线与锥面母线之间的夹角', en: 'half-angle of the cone, between the flight path and the cone line' }],
      ['c', { de: 'Schallgeschwindigkeit in m/s, hier 343 m/s', zh: '声速，单位 m/s，这里是 343 m/s', en: 'speed of sound in m/s, here 343 m/s' }],
      ['v', { de: 'Geschwindigkeit der Quelle in m/s', zh: '声源速度，单位 m/s', en: 'speed of the source in m/s' }],
      ['Ma', { de: 'Machzahl v / c, ohne Einheit', zh: '马赫数 v / c，没有单位', en: 'Mach number v / c, no unit' }]
    ],
    example: {
      de: `Bei Ma = 2: v = 2 · 343 m/s = 686 m/s. sin α = 1 / 2 = 0,5, also **α = 30°**.

Wann kommt der Knall? Ein Flugzeug fliegt geradlinig und waagerecht mit Ma = 2 in 10 km Höhe genau über dich hinweg. Vereinfacht sei c überall 343 m/s. Der Kegel erreicht dich erst, wenn das Flugzeug waagerecht um d weiter ist: tan α = 10 km / d, also d = 10 km / tan 30° = 17,3 km. Dafür braucht es t = 17 320 m / 686 m/s ≈ **25 s**. So lange nach dem Überflug hörst du den Knall.`,
      zh: `Ma = 2 时：v = 2 × 343 m/s = 686 m/s。sin α = 1 / 2 = 0.5，所以 **α = 30°**。

音爆什么时候到？一架飞机以 Ma = 2 在 10 km 高空沿直线水平飞行，正好从你头顶飞过。简化认为各处的 c 都是 343 m/s。只有当飞机又水平向前飞了 d 之后，锥面才到达你：tan α = 10 km / d，所以 d = 10 km / tan 30° = 17.3 km。飞过这段路程需要 t = 17 320 m / 686 m/s ≈ **25 s**。也就是说，飞机飞过头顶这么久之后，你才听到音爆。`,
      en: `At Ma = 2: v = 2 · 343 m/s = 686 m/s. sin α = 1 / 2 = 0.5, so **α = 30°**.

When does the boom arrive? An aircraft flies straight and level at Ma = 2 at a height of 10 km, passing directly over you. To simplify, let c be 343 m/s everywhere. The cone reaches you only when the aircraft has moved a horizontal distance d further: tan α = 10 km / d, so d = 10 km / tan 30° = 17.3 km. That takes it t = 17,320 m / 686 m/s ≈ **25 s**. This long after it passed overhead you hear the boom.`
    },
    deeper: {
      de: 'Für Ma = 1 liefert die Formel α = 90°: Der „Kegel“ ist zu einer ebenen Front quer zur Flugrichtung aufgeklappt. Für sehr große Ma geht α gegen 0°. Für Ma < 1 wäre sin α größer als 1 – das gibt es nicht, also existiert kein Kegel.',
      zh: 'Ma = 1 时公式给出 α = 90°：“锥”张开成了一个垂直于飞行方向的平面波前。Ma 很大时 α 趋近 0°。Ma < 1 时 sin α 将大于 1——这不可能，所以不存在锥。',
      en: 'For Ma = 1 the formula gives α = 90°: the "cone" has opened out into a flat front across the flight direction. For very large Ma, α approaches 0°. For Ma < 1, sin α would be greater than 1 – impossible, so there is no cone.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Es knallt nur einmal, nämlich beim Durchbrechen der Schallmauer.“', zh: '“只在突破音障的那一刻响一次。”', en: '"There is only one bang, at the moment of breaking the sound barrier."' },
      fix: {
        de: 'Der Kegel hängt die ganze Zeit am Flugzeug, solange es schneller als der Schall ist. Er streicht am Boden entlang: Menschen an verschiedenen Orten unter der Flugbahn hören den Knall nacheinander. (Nur knapp über Ma = 1 kann es sein, dass der Knall aus großer Höhe den Boden gar nicht erreicht, weil die Luft unten wärmer ist.)',
        zh: '只要飞机比声音快，锥面就一直跟着它。锥面沿地面扫过：飞行路线下方不同地点的人先后听到音爆。（只有当 Ma 仅略大于 1 时，高空的音爆可能根本到不了地面，因为低处空气更暖。）',
        en: 'The cone stays attached to the aircraft the whole time it is faster than sound. It sweeps along the ground: people at different places under the flight path hear the boom one after another. (Only just above Ma = 1, a boom from high up may not reach the ground at all, because the air lower down is warmer.)'
      }
    },
    {
      claim: { de: '„Eine schnellere Quelle schickt auch schnellere Schallwellen aus.“', zh: '“声源越快，发出的声波也越快。”', en: '"A faster source also sends out faster sound waves."' },
      fix: {
        de: 'In ruhender Luft breitet sich jede Front mit c um ihren Entstehungsort aus. Die Quelle ändert nur, **wo** die nächsten Fronten entstehen.',
        zh: '在静止空气中，每个波面都以 c 从产生地点向外传播。声源改变的只是下一个波面在**哪里**产生。',
        en: 'In still air every front travels at c around the place where it was created. The source only changes **where** the next fronts are created.'
      }
    },
    {
      claim: { de: '„Doppelte Machzahl, halber Winkel.“', zh: '“马赫数加倍，角度就减半。”', en: '"Double the Mach number, half the angle."' },
      fix: {
        de: 'Halbiert wird sin α, nicht α. Bei Ma = 1,2 ist α = 56,4°, bei Ma = 2,4 aber 24,6° statt 28,2°.',
        zh: '减半的是 sin α，而不是 α。Ma = 1.2 时 α = 56.4°，Ma = 2.4 时是 24.6°，而不是 28.2°。',
        en: 'It is sin α that halves, not α. At Ma = 1.2, α = 56.4°, but at Ma = 2.4 it is 24.6°, not 28.2°.'
      }
    },
    {
      claim: { de: '„Ma = 1 bedeutet immer 1235 km/h.“', zh: '“Ma = 1 永远等于 1235 km/h。”', en: '"Ma = 1 always means 1235 km/h."' },
      fix: {
        de: 'c hängt von der Lufttemperatur ab. 343 m/s gilt bei etwa 20 °C. In 10 km Höhe ist die Luft rund −50 °C kalt und c nur etwa 300 m/s, also 1080 km/h.',
        zh: 'c 取决于空气温度。343 m/s 对应约 20 °C。10 km 高空的气温约为 −50 °C，c 只有大约 300 m/s，即 1080 km/h。',
        en: 'c depends on the air temperature. 343 m/s holds at about 20 °C. At a height of 10 km the air is around −50 °C and c is only about 300 m/s, that is 1080 km/h.'
      }
    }
  ],
  life: {
    de: `**Peitschenknall:** Das dünne Ende einer kräftig geschwungenen Peitsche wird schneller als der Schall – der Knall ist ein kleiner Überschallknall.

**Flugzeuge:** Das Verkehrsflugzeug Concorde flog mit etwa Ma = 2. Wegen des Knalls wurde sie über bewohntem Land meist langsamer als der Schall geflogen.

**Licht:** Im Wasser ist Licht langsamer als im Vakuum. Sehr schnelle Elektronen können es überholen. Jedes sendet dann Licht in Form eines Kegels aus, die Tscherenkow-Strahlung. Von vielen Elektronen zusammen leuchtet das Becken eines Kernreaktors blau.

**Achtung, Ente:** Die V-förmige Welle hinter einer Ente sieht ähnlich aus. Wasserwellen sind aber je nach Wellenlänge verschieden schnell; ihr Winkel folgt nicht sin α = 1 / Ma.

In der nächsten Lektion geht es um die **Schwebung: wenn zwei Töne fast gleich sind**.`,
    zh: `**鞭子的脆响：** 用力甩动鞭子时，细细的鞭梢部分速度超过声速——那一声脆响就是一个小型音爆。

**飞机：** 协和式客机以约 Ma = 2 飞行。由于音爆，它在有人居住的陆地上空通常以低于声速飞行。

**光：** 光在水中比在真空中慢。速度极高的电子可以超过它。每个这样的电子发出的光形成一个锥面，这就是切伦科夫辐射。许多电子合在一起，使核反应堆的水池发出蓝光。

**别被鸭子迷惑：** 鸭子身后的 V 形波看起来很像。但水波的速度随波长而不同，它的角度并不遵循 sin α = 1 / Ma。

下一课是**拍：当两个音几乎相同时**。`,
    en: `**Whip crack:** the thin end of a hard-swung whip gets faster than sound – the crack is a small sonic boom.

**Aircraft:** the airliner Concorde flew at about Ma = 2. Because of the boom it was usually flown slower than sound over inhabited land.

**Light:** in water light is slower than in vacuum. Very fast electrons can overtake it. Each then gives off light in the shape of a cone, Cherenkov radiation. Many electrons together make the pool of a nuclear reactor glow blue.

**Careful with ducks:** the V-shaped wave behind a duck looks similar. But water waves have different speeds depending on their wavelength; their angle does not follow sin α = 1 / Ma.

The next lesson is about **Beats: when two tones are almost equal**.`
  },
  quiz: [
    {
      q: { de: 'Eine Quelle fliegt mit Ma = 3. Wie groß ist der halbe Öffnungswinkel α des Machschen Kegels?', zh: '一个声源以 Ma = 3 飞行。马赫锥的半顶角 α 是多少？', en: 'A source flies at Ma = 3. What is the half-angle α of the Mach cone?' },
      options: [
        { de: 'etwa 19,5°', zh: '约 19.5°', en: 'about 19.5°' },
        { de: '30°', zh: '30°', en: '30°' },
        { de: 'etwa 70,5°', zh: '约 70.5°', en: 'about 70.5°' },
        { de: '3°', zh: '3°', en: '3°' }
      ],
      answer: 0,
      explain: { de: 'sin α = 1/3, also α ≈ 19,5°. 70,5° wäre der Winkel aus dem Kosinus.', zh: 'sin α = 1/3，所以 α ≈ 19.5°。70.5° 是误用余弦得到的角。', en: 'sin α = 1/3, so α ≈ 19.5°. 70.5° is the angle you get from the cosine.' }
    },
    {
      q: { de: 'Eine Quelle hat in ruhender Luft (c = 343 m/s) vor 10 s eine Front ausgesandt und fliegt mit Ma = 2 weiter. Welchen Radius hat die Front jetzt?', zh: '声源在静止空气中（c = 343 m/s）于 10 s 前发出一个波面，并继续以 Ma = 2 飞行。这个波面现在的半径是多少？', en: 'In still air (c = 343 m/s) a source emitted a front 10 s ago and flies on at Ma = 2. What is the radius of the front now?' },
      options: [
        { de: '3,43 km', zh: '3.43 km', en: '3.43 km' },
        { de: '6,86 km', zh: '6.86 km', en: '6.86 km' },
        { de: '10,29 km', zh: '10.29 km', en: '10.29 km' },
        { de: '1,715 km', zh: '1.715 km', en: '1.715 km' }
      ],
      answer: 0,
      explain: { de: 'Die Front läuft mit c: 343 m/s · 10 s = 3430 m. 6,86 km ist die Strecke, die die Quelle geflogen ist.', zh: '波面以 c 传播：343 m/s × 10 s = 3430 m。6.86 km 是声源飞过的路程。', en: 'The front travels at c: 343 m/s · 10 s = 3430 m. 6.86 km is the distance the source has flown.' }
    },
    {
      q: { de: 'Ein Flugzeug fliegt schon lange geradlinig mit konstant Ma = 1,5 durch ruhende, überall gleich warme Luft. Du stehst außerhalb seines Machschen Kegels, der Kegel hat dich noch nicht erreicht. Was hörst du von diesem Flugzeug?', zh: '一架飞机早已以恒定的 Ma = 1.5 沿直线飞行，空气静止且各处温度相同。你在它的马赫锥之外，锥面还没有到达你。你能听到这架飞机的什么声音？', en: 'An aircraft has long been flying in a straight line at a constant Ma = 1.5 through still air of uniform temperature. You are outside its Mach cone, and the cone has not reached you yet. What do you hear of this aircraft?' },
      options: [
        { de: 'noch gar nichts', zh: '什么都还听不到', en: 'nothing at all yet' },
        { de: 'einen Ton, der höher ist als normal', zh: '一个比平常高的音', en: 'a tone higher than normal' },
        { de: 'einen leisen Überschallknall', zh: '一声微弱的音爆', en: 'a faint sonic boom' }
      ],
      answer: 0,
      explain: { de: 'Alle Fronten dieses Fluges liegen innerhalb des Kegels. Außerhalb ist noch keine angekommen.', zh: '这次飞行发出的所有波面都在锥面以内。锥面之外还没有任何波面到达。', en: 'All fronts of this flight lie inside the cone. None has arrived outside it yet.' }
    }
  ],
  ledger: [
    { v: 617, calc: () => 0.5 * 343 * 3.6, note: 'v at Ma 0.5 in km/h (sim rounds to 0 decimals)' },
    { v: 1235, calc: () => 1 * 343 * 3.6, note: 'v at Ma 1' },
    { v: 1482, calc: () => 1.2 * 343 * 3.6, note: 'v at Ma 1.2' },
    { v: 1852, calc: () => 1.5 * 343 * 3.6, note: 'v at Ma 1.5' },
    { v: 2470, calc: () => 2 * 343 * 3.6, note: 'v at Ma 2' },
    { v: 56.4, calc: () => Math.asin(1 / 1.2) * 180 / Math.PI, note: 'α at Ma 1.2' },
    { v: 41.8, calc: () => Math.asin(1 / 1.5) * 180 / Math.PI, note: 'α at Ma 1.5' },
    { v: 30, calc: () => Math.asin(1 / 2) * 180 / Math.PI, note: 'α at Ma 2' },
    { v: 23.6, calc: () => Math.asin(1 / 2.5) * 180 / Math.PI, note: 'α at Ma 2.5' },
    { v: 686, calc: () => 2 * 343, note: 'v at Ma 2 in m/s' },
    { v: 17.3, calc: () => 10 / Math.tan(Math.PI / 6), note: 'horizontal distance in km' },
    { v: 17320, calc: () => Math.round(1000 / Math.tan(Math.PI / 6)) * 10, note: 'the same in m, rounded to 10 m' },
    { v: 25, calc: () => 10000 / Math.tan(Math.PI / 6) / 686, note: 'boom delay in s' },
    { v: 24.6, calc: () => Math.asin(1 / 2.4) * 180 / Math.PI, note: 'α at Ma 2.4' },
    { v: 28.2, calc: () => Math.asin(1 / 1.2) * 180 / Math.PI / 2, note: 'wrong: half of α(1.2)' },
    { v: 1080, calc: () => 300 * 3.6, note: '300 m/s in km/h' },
    { v: 19.5, calc: () => Math.asin(1 / 3) * 180 / Math.PI, note: 'quiz 1' },
    { v: 70.5, calc: () => Math.acos(1 / 3) * 180 / Math.PI, note: 'quiz 1 wrong option' },
    { v: 3.43, calc: () => 343 * 10 / 1000, note: 'quiz 2 in km' },
    { v: 3430, calc: () => 343 * 10, note: 'quiz 2 in m' },
    { v: 6.86, calc: () => 2 * 343 * 10 / 1000, note: 'quiz 2 source distance' },
    { v: 10.29, calc: () => 3 * 343 * 10 / 1000, note: 'quiz 2 wrong option' },
    { v: 1.715, calc: () => 343 * 10 / 2 / 1000, note: 'quiz 2 wrong option' }
  ]
});
