/* HA-C01 · Wissen: Der Tunnel des Eupalinos */
Lab.deep({
  id: 'HA-C01',
  lead: {
    de: 'Zwei Gruppen graben sich von beiden Seiten durch einen Berg und treffen sich. Dahinter steckt ein rechtwinkliges Dreieck und ein kluger Umgang mit Fehlern.',
    zh: '两队人从两头挖穿一座山，在山里会合。背后是一个直角三角形，还有对误差的聪明处理。',
    en: 'Two teams dig through a mountain from both sides and meet. Behind it are a right-angled triangle and a clever way of dealing with errors.'
  },
  seen: {
    de: 'Der andere Eingang liegt im Modell 960 m östlich und 390 m nördlich. Ein Tunnel unter 22,1° trifft ihn genau. Jede Gruppe gräbt 518 m. So weit liegen die Stollen in der Mitte auseinander, wenn beide sich nach verschiedenen Seiten irren:\n\n<table><tr><th>Fehler jeder Gruppe</th><th>Abstand in der Mitte</th></tr><tr><td>0,1°</td><td>1,8 m</td></tr><tr><td>0,5°</td><td>9 m</td></tr><tr><td>1°</td><td>18 m</td></tr></table>\n\n64 Höhenmessungen mit je 10 mm Fehler ergeben 64 cm, wenn alle in dieselbe Richtung gehen, und typisch nur 8 cm, wenn sie zufällig sind.',
    zh: '模型里，另一个洞口在东边 960 m、北边 390 m 处。方向为 22.1° 的隧道正好对准它。每队挖 518 m。如果两队偏向不同的两边，到中间时坑道相距：\n\n<table><tr><th>每队的误差</th><th>中间的间距</th></tr><tr><td>0.1°</td><td>1.8 m</td></tr><tr><td>0.5°</td><td>9 m</td></tr><tr><td>1°</td><td>18 m</td></tr></table>\n\n64 次高度测量，每次差 10 mm：如果总朝一个方向偏，共差 64 cm；如果是随机的，通常只差 8 cm。',
    en: 'In the model the other entrance lies 960 m to the east and 390 m to the north. A tunnel at 22.1° hits it exactly. Each team digs 518 m. This is how far apart the headings are in the middle if both are wrong to different sides:\n\n<table><tr><th>error of each team</th><th>distance in the middle</th></tr><tr><td>0.1°</td><td>1.8 m</td></tr><tr><td>0.5°</td><td>9 m</td></tr><tr><td>1°</td><td>18 m</td></tr></table>\n\n64 measurements of height with an error of 10 mm each give 64 cm if all go in the same direction, and typically only 8 cm if they are random.'
  },
  why: {
    de: '**Wie misst man, was man nicht sieht?** Man geht um den Berg herum und biegt immer nur im rechten Winkel ab. Alle Stücke nach Osten werden addiert, alle nach Westen abgezogen. Genauso macht man es mit Nord und Süd. Am Ende bleiben zwei Zahlen übrig, und der Weg selbst spielt keine Rolle mehr. Das sind die beiden kurzen Seiten eines rechtwinkligen Dreiecks.\n\n**Wie kommt die Richtung in den Berg?** Man braucht keinen Winkelmesser. Vor dem Eingang steckt man ein kleines Dreieck ab, dessen Seiten im selben Verhältnis stehen, etwa 9,6 m und 3,9 m. Weil beide Dreiecke **ähnlich** sind, zeigt die lange Seite genau zum anderen Eingang. Dann stellt man in dieser Linie zwei Stäbe auf. Wer im Stollen zurückblickt und beide Stäbe hintereinander sieht, gräbt richtig.\n\n**War es wirklich so?** Es gibt keinen Bauplan und keinen Bericht des Baumeisters. Heron von Alexandria erklärte das Verfahren rund 600 Jahre später und nannte dabei nicht Samos. Andere Fachleute halten es für einfacher, dass man Stangen quer **über den Berg** in einer Linie aufstellte. Beide Wege sind möglich.\n\n**Warum genügt ein winziger Fehler zum Verfehlen?** Ein Winkelfehler wird mit jedem Meter größer. Nach 518 m macht schon 0,1° rund 90 cm aus. Irren sich beide Gruppen nach verschiedenen Seiten, sind es 1,8 m, also eine ganze Stollenbreite. So genau konnte damals niemand arbeiten. Die Lösung war nicht mehr Genauigkeit, sondern ein **Plan für den Fehler**.\n\n**Wie funktioniert der Haken?** Zwei Geraden in einer Ebene schneiden sich immer, wenn sie nicht parallel sind. Biegt eine Gruppe quer ab, muss sie die Linie der anderen kreuzen, solange der Haken lang genug ist. Das gilt aber nur, wenn beide auf **gleicher Höhe** sind. Sonst kreuzen sie sich wie zwei Straßen an einer Brücke, ohne sich zu berühren.\n\n**Darum ist die Höhe so wichtig.** Sie musste ohne Trick stimmen. Eupalinos machte die Stollen nahe der Mitte höher, das half bei kleinen Unterschieden. Der Boden ist über die ganze Länge fast waagerecht. Beide Enden liegen fast gleich hoch.\n\n**Warum floss das Wasser dann?** Neben dem Weg liegt ein schmaler Graben, der von einem Ende zum anderen immer tiefer wird. Darin lagen Tonrohre mit Gefälle. Warum man nicht gleich den Tunnel schräg grub? Vermutlich war ein waagerechter Boden leichter zu prüfen: Wasser in einer Rinne steht dann überall gleich hoch.\n\n**Wie lange gruben sie?** Viele Schätzungen liegen zwischen acht und fünfzehn Jahren. Ein anderer Forscher kommt auf höchstens vier. Das hängt davon ab, wie viele Zentimeter Fels man pro Tag schafft, und das ist unsicher.\n\n**Warum überhaupt ein Tunnel?** Die Quelle liegt hinter dem Berg, die alte Stadt davor. Eine Leitung außen herum hätte jeder Feind sehen und zerstören können. Der Tunnel war versteckt und konnte zugleich als Weg dienen. Ein ganzer Teil der Leitung zwischen Quelle und Berg wurde ebenfalls unter der Erde verlegt.\n\n**Was machte die Arbeit gefährlich?** An einigen Stellen war der Fels brüchig, dort mauerte man die Wände mit Steinen aus und deckte sie oben mit schrägen Platten ab. Eine der Gruppen wich brüchigem Fels in einem Bogen aus und musste danach wieder auf die alte Linie zurückfinden. Auch dafür braucht man Geometrie: Wer nach links abbiegt, muss sich merken, wie weit und unter welchem Winkel, und später dasselbe nach rechts tun.',
    zh: '**看不见的东西怎么测？** 人们绕着山走，每次只拐直角。向东的各段相加，向西的减去；南北方向也一样。最后只剩下两个数，走的是哪条路已经不重要了。这两个数就是直角三角形的两条直角边。\n\n**怎样把方向带进山里？** 不需要量角器。在洞口前摆一个小三角形，两条边的比例相同，比如 9.6 m 和 3.9 m。因为两个三角形**相似**，斜边正好指向另一个洞口。然后沿这条线立两根标杆。在坑道里回头看，只要两根标杆重叠在一起，方向就是对的。\n\n**当年真是这样吗？** 没有图纸，也没有工程师的记录。亚历山大的海伦在大约 600 年后讲解了这种方法，但没有提到萨摩斯。另一些专家认为，**翻过山顶**插一排成直线的标杆更简单。两种办法都有可能。\n\n**为什么一点点误差就会错过？** 角度误差每前进一米都在变大。518 m 之后，仅 0.1° 就偏了约 90 cm。两队偏向不同的两边，就是 1.8 m，整整一条坑道的宽度。那时没有人能做到这么精确。解决办法不是更精确，而是**为误差做好打算**。\n\n**拐弯为什么有效？** 同一平面内的两条直线，只要不平行，就一定相交。一队横着拐过去，只要拐弯够长，就必定穿过另一队的路线。但前提是两队在**同一高度**。否则就像立交桥上下的两条路，交叉却碰不到。\n\n**所以高度特别重要。** 它没有窍门，必须测准。欧帕利诺斯把靠近中间的坑道挖得更高，可以应付小的高度差。隧道地面全程几乎水平，两端的高度几乎相同。\n\n**那水怎么会流？** 走道旁边有一条窄沟，从一头到另一头越来越深，陶管就铺在沟里，有了坡度。为什么不直接把隧道挖成斜的？可能是因为水平的地面更容易检查：槽里的水面处处一样高。\n\n**挖了多久？** 许多估计在八到十五年之间，也有研究者认为最多四年。这取决于每天能凿进多少厘米，而这个数并不确定。\n\n**为什么一定要挖隧道？** 泉水在山后，古城在山前。如果水道绕着山外走，敌人一眼就能看见并毁掉它。隧道是隐蔽的，还可以当通道用。从泉水到山脚的那一段水道，也埋在地下。\n\n**哪些地方危险？** 有几处岩石很破碎，人们用石块砌了墙，上面用斜放的石板撑住。其中一队为了避开破碎的岩石，绕了一个弯，之后还得回到原来的直线上。这也需要几何：向左拐了多远、多大角度，都要记住，之后再向右做同样的动作。',
    en: '**How do you measure what you cannot see?** People walk around the mountain and only ever turn at right angles. All stretches to the east are added, all to the west subtracted. The same is done with north and south. In the end two numbers remain, and the route itself no longer matters. These are the two short sides of a right-angled triangle.\n\n**How does the direction get into the mountain?** No protractor is needed. In front of the entrance a small triangle is marked out whose sides have the same ratio, say 9.6 m and 3.9 m. Because both triangles are **similar**, the long side points exactly to the other entrance. Then two poles are set up in this line. Whoever looks back in the heading and sees both poles one behind the other is digging correctly.\n\n**Was it really like this?** There is no plan and no report by the engineer. Hero of Alexandria explained the method some 600 years later and did not mention Samos. Other experts find it simpler that poles were set up in a line **over the mountain**. Both ways are possible.\n\n**Why is a tiny error enough to miss?** An error in angle gets larger with every metre. After 518 m a mere 0.1° amounts to about 90 cm. If both teams are wrong to different sides, it is 1.8 m, a whole width of the heading. Nobody could work so accurately then. The solution was not more accuracy but a **plan for the error**.\n\n**How does the hook work?** Two straight lines in one plane always meet if they are not parallel. If one team turns off crosswise, it must cross the line of the other as long as the hook is long enough. But this holds only if both are at the **same height**. Otherwise they cross like two roads at a bridge without touching.\n\n**That is why the height is so important.** It had to be right without a trick. Eupalinos made the headings taller near the middle, which helped with small differences. The floor is almost level over the whole length. Both ends lie at almost the same height.\n\n**Why did the water flow then?** Beside the path there is a narrow trench that gets deeper and deeper from one end to the other. In it lay clay pipes with a gradient. Why was the tunnel not simply dug on a slope? Presumably a level floor was easier to check: water in a channel then stands equally high everywhere.\n\n**How long did they dig?** Many estimates lie between eight and fifteen years. Another researcher arrives at four at most. This depends on how many centimetres of rock can be cut in a day, and that is uncertain.\n\n**Why a tunnel at all?** The spring lies behind the mountain, the old town in front of it. A channel around the outside could have been seen and destroyed by any enemy. The tunnel was hidden and could serve as a passage at the same time. A whole part of the channel between spring and mountain was also laid underground.\n\n**What made the work dangerous?** In some places the rock was brittle; there the walls were lined with stones and covered at the top with slanting slabs. One of the teams avoided brittle rock in a bend and then had to find its way back to the old line. This needs geometry too: whoever turns off to the left must remember how far and at which angle, and later do the same to the right.'
  },
  formula: {
    intro: { de: 'Aus den beiden kurzen Seiten folgen Länge und Richtung:', zh: '由两条直角边可以得到长度和方向：', en: 'Length and direction follow from the two short sides:' },
    eq: 'L = √(a² + b²)<br>tan α = b / a',
    read: {
      de: 'Die Länge folgt aus dem Satz des Pythagoras, der Winkel aus dem Verhältnis der beiden kurzen Seiten.',
      zh: '长度由勾股定理得出，角度由两条直角边的比得出。',
      en: 'The length follows from Pythagoras’ theorem, the angle from the ratio of the two short sides.'
    },
    symbols: [
      ['a, b', { de: 'Strecken nach Osten und nach Norden', zh: '向东和向北的距离', en: 'distances to the east and to the north' }],
      ['L', { de: 'Länge des Tunnels', zh: '隧道的长度', en: 'length of the tunnel' }],
      ['α', { de: 'Winkel zwischen Osten und dem Tunnel', zh: '隧道与正东方向的夹角', en: 'angle between east and the tunnel' }]
    ],
    example: {
      de: 'Mit a = 960 m und b = 390 m:\n\n1. L = √(960² + 390²) = √1 073 700 ≈ 1036 m\n\n2. tan α = 390 : 960 ≈ 0,406, also α ≈ 22,1°\n\n3. Jede Gruppe irrt sich um 0,5°: Abstand = 2 · 518 m · tan 0,5° ≈ 9 m',
      zh: '取 a = 960 m，b = 390 m：\n\n1. L = √(960² + 390²) = √1 073 700 ≈ 1036 m\n\n2. tan α = 390 ÷ 960 ≈ 0.406，所以 α ≈ 22.1°\n\n3. 每队偏 0.5°：间距 = 2 × 518 m × tan 0.5° ≈ 9 m',
      en: 'With a = 960 m and b = 390 m:\n\n1. L = √(960² + 390²) = √1,073,700 ≈ 1036 m\n\n2. tan α = 390 : 960 ≈ 0.406, so α ≈ 22.1°\n\n3. Each team is wrong by 0.5°: distance = 2 · 518 m · tan 0.5° ≈ 9 m'
    },
    deeper: {
      de: 'Warum wächst der zufällige Fehler nur mit der Wurzel? Stell dir vor, jeder Schritt ist +1 oder −1, durch Münzwurf bestimmt. Quadriert man die Summe von n Schritten, bleiben im Mittel nur die Quadrate der einzelnen Schritte übrig, also n. Die gemischten Produkte sind gleich oft positiv und negativ. Der typische Wert der Summe ist darum √n. Bei 64 Schritten ist das 8, bei 256 Schritten 16: viermal so viele Schritte, aber nur doppelter Fehler. Gegen einen Fehler, der immer gleich ausfällt, hilft Wiederholen dagegen nicht. Man muss das Gerät umdrehen oder ein anderes benutzen.',
      zh: '随机误差为什么只按平方根增长？设想每一步是 +1 或 −1，由抛硬币决定。把 n 步的总和平方，平均下来只剩每一步自己的平方，也就是 n；交叉相乘的项正负各半，互相抵消。所以总和的典型大小是 √n。64 步是 8，256 步是 16：步数变成四倍，误差只变成两倍。而对于总朝一个方向偏的误差，重复测量没有用，必须把仪器调个头，或者换一台。',
      en: 'Why does the random error grow only with the square root? Imagine every step is +1 or −1, decided by tossing a coin. If the sum of n steps is squared, on average only the squares of the single steps remain, that is n. The mixed products are positive and negative equally often. The typical value of the sum is therefore √n. For 64 steps this is 8, for 256 steps 16: four times as many steps but only twice the error. Against an error that always turns out the same, repeating does not help. The instrument has to be turned round or another one used.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beide Gruppen mussten vollkommen genau graben.“', zh: '“两队必须挖得分毫不差。”', en: '"Both teams had to dig with perfect accuracy."' },
      fix: {
        de: 'Das ging nicht. Der Haken nahe der Mitte fängt den seitlichen Fehler auf.',
        zh: '这做不到。靠近中间的拐弯弥补了侧向误差。',
        en: 'That was impossible. The hook near the middle catches the sideways error.'
      }
    },
    {
      claim: { de: '„Das Wasser floss über den Tunnelboden.“', zh: '“水就在隧道地面上流。”', en: '"The water flowed over the tunnel floor."' },
      fix: {
        de: 'Der Boden ist fast waagerecht. Das Wasser lief in Rohren in einem schrägen Graben.',
        zh: '地面几乎是平的，水在斜沟里的陶管中流。',
        en: 'The floor is almost level. The water ran in pipes in a sloping trench.'
      }
    },
    {
      claim: { de: '„Viele Messungen machen jeden Fehler klein.“', zh: '“多量几次，什么误差都会变小。”', en: '"Many measurements make every error small."' },
      fix: {
        de: 'Das gilt für zufällige Fehler. Ein falsch geeichtes Gerät irrt sich jedes Mal gleich.',
        zh: '这只对随机误差成立。没校准的仪器，每次都错得一样。',
        en: 'This holds for random errors. A wrongly calibrated instrument is wrong the same way every time.'
      }
    }
  ],
  life: {
    de: '**Navigation.** Eine Karten-App rechnet die Luftlinie genauso aus: Unterschied nach Osten, Unterschied nach Norden, dann Pythagoras.\n\n**Moderne Tunnel.** Am Gotthard-Basistunnel (57 km) trafen sich die Gruppen 2010 mit nur etwa 8 cm seitlichem und 1 cm senkrechtem Fehler.\n\n**Probiere es.** Geh mit geschlossenen Augen 20 Schritte auf ein Ziel zu, während jemand auf dich aufpasst. Miss, wie weit du daneben landest, und berechne deinen Winkelfehler.',
    zh: '**导航。** 地图软件也是这样算直线距离的：东西差、南北差，再用勾股定理。\n\n**现代隧道。** 2010 年，圣哥达基线隧道（57 km）贯通时，水平方向只差约 8 cm，竖直方向只差 1 cm。\n\n**试一试。** 请人在旁边看护，闭上眼睛朝一个目标走 20 步。量一量偏了多远，算出你的角度误差。',
    en: '**Navigation.** A map app works out the straight-line distance in the same way: difference to the east, difference to the north, then Pythagoras.\n\n**Modern tunnels.** In the Gotthard Base Tunnel (57 km) the teams met in 2010 with an error of only about 8 cm sideways and 1 cm in height.\n\n**Try it.** Walk 20 steps towards a target with your eyes closed while someone looks after you. Measure how far off you end up and work out your error in angle.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Umweg führt 500 m nach Osten, 300 m nach Norden, 100 m nach Westen. Wie weit ist das Ziel in gerader Linie entfernt?',
        zh: '绕行路线：向东 500 m，向北 300 m，再向西 100 m。目标的直线距离是多少？',
        en: 'A detour leads 500 m east, 300 m north, 100 m west. How far away is the target in a straight line?'
      },
      options: [{ de: '500 m', zh: '500 m', en: '500 m' }, { de: '700 m', zh: '700 m', en: '700 m' }, { de: '900 m', zh: '900 m', en: '900 m' }],
      answer: 0,
      explain: {
        de: 'Es bleiben 400 m Ost und 300 m Nord: √(400² + 300²) = 500.',
        zh: '剩下向东 400 m、向北 300 m：√(400² + 300²) = 500。',
        en: '400 m east and 300 m north remain: √(400² + 300²) = 500.'
      }
    },
    {
      q: {
        de: 'Statt 25 macht man 100 Schritte, jeder mit gleich großem zufälligem Fehler. Wie ändert sich der typische Gesamtfehler?',
        zh: '步数从 25 增加到 100，每步的随机误差大小不变。总误差的典型值怎么变？',
        en: 'Instead of 25 one makes 100 steps, each with a random error of the same size. How does the typical total error change?'
      },
      options: [
        { de: 'Er bleibt gleich.', zh: '不变', en: 'It stays the same.' },
        { de: 'Er verdoppelt sich.', zh: '变成两倍', en: 'It doubles.' },
        { de: 'Er vervierfacht sich.', zh: '变成四倍', en: 'It becomes four times as large.' }
      ],
      answer: 1,
      explain: { de: '√100 : √25 = 10 : 5 = 2', zh: '√100 ÷ √25 = 10 ÷ 5 = 2', en: '√100 : √25 = 10 : 5 = 2' }
    },
    {
      q: { de: 'Wann hilft der Haken **nicht**?', zh: '什么情况下拐弯**没有**用？', en: 'When does the hook **not** help?' },
      options: [
        { de: 'wenn beide Stollen seitlich versetzt sind', zh: '两条坑道左右错开', en: 'if the headings are shifted sideways' },
        { de: 'wenn eine Gruppe langsamer gräbt', zh: '有一队挖得慢', en: 'if one team digs more slowly' },
        { de: 'wenn ein Stollen 5 m höher liegt als der andere', zh: '一条坑道比另一条高 5 m', en: 'if one heading lies 5 m higher than the other' }
      ],
      answer: 2,
      explain: { de: 'Dann kreuzen sie sich übereinander, ohne sich zu treffen.', zh: '那样它们只会一上一下地交叉，碰不到。', en: 'Then they cross one above the other without meeting.' }
    }
  ],
  ledger: [
    { v: 1036, calc: () => Math.hypot(960, 390), note: '' },
    { v: 22.1, calc: () => Math.atan(390 / 960) * 180 / Math.PI, note: '' },
    { v: 9, calc: () => 1036 * Math.tan(0.5 * Math.PI / 180), note: '' },
    { v: 18, calc: () => 1036 * Math.tan(Math.PI / 180), note: '' },
    { v: 1.8, calc: () => 1036 * Math.tan(0.1 * Math.PI / 180), note: '' },
    { v: 64, calc: () => 64 * 10 / 10, note: '' },
    { v: 8, calc: () => Math.sqrt(64) * 10 / 10, note: '' },
    { v: 90, calc: () => 51800 * Math.tan(0.1 * Math.PI / 180), note: '' },
    { v: 0.406, calc: () => 390 / 960, note: '' },
    { v: 500, calc: () => Math.hypot(400, 300), note: '' }
  ]
});
