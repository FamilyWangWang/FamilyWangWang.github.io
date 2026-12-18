/* O-B04 · Wissen: Die Brechung des Lichts / 光的折射 / Refraction of light */
Lab.deep({
  id: 'O-B04',
  lead: {
    de: 'Wenn Licht von einem durchsichtigen Stoff in einen anderen übergeht, ändert es an der Grenzfläche seine Richtung: Es wird **gebrochen**. Von Luft in Plexiglas oder Wasser knickt der Strahl zum [[lot]] hin – und zwar umso stärker, je [[optisch_dichter|optisch dichter]] der Stoff ist.',
    zh: '光从一种透明物质进入另一种时，会在分界面上改变方向：这就是**折射**。从空气射入有机玻璃或水时，光线向[[lot]]偏折——物质越[[optisch_dichter|光密]]，偏折得越厉害。',
    en: 'When light passes from one transparent material into another, it changes direction at the boundary: it is **refracted**. From air into acrylic or water the ray bends towards the [[lot|normal]] – the more strongly, the [[optisch_dichter|optically denser]] the material.'
  },
  seen: {
    de: `In der Mitte der Scheibe lag ein Halbzylinder aus Plexiglas. Das Licht kam aus der Luft und traf auf die gerade Seite. Den [[einfallswinkel|Einfallswinkel]] α und den [[brechungswinkel|Brechungswinkel]] β hast du beide vom Lot aus gemessen.

Bei **α = 0°** traf der Strahl senkrecht auf. Ergebnis: β = 0° – er ging ohne Knick geradeaus weiter. Dazu kam ein schwacher Strahl, der zurücklief: Ein kleiner Teil des Lichts wird an der Grenzfläche immer [[reflexion|reflektiert]].

Bei **α = 50°** hast du β ≈ 31° abgelesen: Der Strahl wurde zum Lot hin gebrochen. Dann hast du viele Winkel gemessen. So könnte deine Tabelle für Plexiglas aussehen (das Gerät rundet auf ganze Grad):

<table><tr><th>α</th><th>10°</th><th>30°</th><th>50°</th><th>60°</th><th>80°</th></tr><tr><td>β</td><td>7°</td><td>20°</td><td>31°</td><td>36°</td><td>41°</td></tr></table>

β wächst mit α, bleibt aber immer kleiner als α. Auch bei sehr flachem Einfall (α nahe 90°) erreicht β nur etwa 42°. Und α und β sind nicht proportional: Von 30° auf 60° verdoppelt sich α, β wächst aber nur von 20° auf 36°.

Zum Schluss kam **Wasser** statt Plexiglas: Bei α = 50° war β ≈ 35°, also größer als in Plexiglas (31°). Wasser bricht das Licht weniger stark.`,
    zh: `圆盘中间放着一块有机玻璃半圆柱。光从空气中射来，照到它的平直面上。[[einfallswinkel|入射角]] α 和[[brechungswinkel|折射角]] β 你都是从法线量起的。

**α = 0°** 时光线垂直入射。结果：β = 0°——光线不拐弯，直接穿过去。另外还有一条往回走的暗淡光线：在分界面上，总有一小部分光被[[reflexion|反射]]。

**α = 50°** 时你读到 β ≈ 31°：光线向法线偏折。接着你测了很多角度。有机玻璃的表格大概是这样的（仪器把角度四舍五入到整数度）：

<table><tr><th>α</th><th>10°</th><th>30°</th><th>50°</th><th>60°</th><th>80°</th></tr><tr><td>β</td><td>7°</td><td>20°</td><td>31°</td><td>36°</td><td>41°</td></tr></table>

β 随 α 增大，但始终比 α 小。即使光线几乎贴着表面射入（α 接近 90°），β 也只有约 42°。而且 α 和 β 不成正比：α 从 30° 加倍到 60°，β 只从 20° 增加到 36°。

最后把有机玻璃换成**水**：α = 50° 时 β ≈ 35°，比有机玻璃中（31°）大。水对光的折射弱一些。`,
    en: `At the centre of the disc lay a half-cylinder of acrylic. The light came from the air and hit the flat side. You measured the [[einfallswinkel|angle of incidence]] α and the [[brechungswinkel|angle of refraction]] β, both from the normal.

At **α = 0°** the ray hit the boundary perpendicularly. Result: β = 0° – it went straight on without bending. A faint ray also ran back: a small part of the light is always [[reflexion|reflected]] at the boundary.

At **α = 50°** you read β ≈ 31°: the ray was bent towards the normal. Then you measured many angles. Your table for acrylic could look like this (the device rounds to whole degrees):

<table><tr><th>α</th><th>10°</th><th>30°</th><th>50°</th><th>60°</th><th>80°</th></tr><tr><td>β</td><td>7°</td><td>20°</td><td>31°</td><td>36°</td><td>41°</td></tr></table>

β grows with α but always stays smaller than α. Even at a very flat angle (α close to 90°), β reaches only about 42°. And α and β are not proportional: from 30° to 60° α doubles, but β grows only from 20° to 36°.

Finally **water** replaced acrylic: at α = 50° β ≈ 35°, larger than in acrylic (31°). Water bends the light less.`
  },
  why: {
    de: `Der Grund liegt in der Geschwindigkeit des Lichts: In Luft ist es am schnellsten, in Wasser und in Plexiglas ist es langsamer, in Plexiglas noch etwas langsamer als in Wasser. Genau das meint man mit „optisch dichter“: Der Stoff bremst das Licht stärker.

Stell dir einen Wagen vor, der schräg von einer glatten Straße auf eine Wiese fährt. Das Rad, das zuerst die Wiese erreicht, wird gebremst, das andere rollt noch kurz schneller weiter. Dadurch dreht sich der Wagen und fährt nun steiler zur Grenzlinie, also **zum Lot hin**. Je zäher die Wiese, desto stärker die Drehung.

Beim Licht ist es ebenso: Trifft es schräg auf einen Stoff, in dem es langsamer ist, schwenkt es zum Lot hin. Fällt es senkrecht ein, wird der ganze Strahl gleichzeitig gebremst – nichts dreht sich, es gibt keinen Knick.

Optische Dichte hat nichts mit „schwer“ zu tun. Speiseöl schwimmt auf Wasser, bricht das Licht aber stärker als Wasser.

Der Weg des Lichts ist umkehrbar. Geht Licht von Plexiglas oder Wasser in Luft, wird es **vom Lot weg** gebrochen. Dass der Halbzylinder den Strahl an der runden Seite nicht noch einmal knickt, liegt nur daran, dass er dort genau senkrecht austritt.`,
    zh: `原因在于光速：光在空气中最快，在水和有机玻璃中较慢，在有机玻璃中比在水中还要慢一点。所谓“光密”，指的正是这一点：这种物质对光的阻碍更大。

想象一辆小车斜着从光滑的马路开上草地。先上草地的那只轮子被减速，另一只还在短暂地快速滚动。于是小车转向，更接近垂直于分界线行驶，也就是**向法线偏折**。草地越“黏”，转得越厉害。

光也是这样：斜着射入光速较慢的物质时，它会向法线偏转。垂直射入时，整条光束同时被减速——没有哪一边先慢下来，所以不会拐弯。

光密程度和“重”没有关系。食用油浮在水面上，但对光的折射比水更强。

光路是可逆的。光从有机玻璃或水射入空气时，会**偏离法线**。半圆柱在圆弧面上不会再次使光线拐弯，只是因为光线正好垂直射出。`,
    en: `The reason is the speed of light: it is greatest in air, lower in water and in acrylic, and in acrylic a little lower than in water. That is exactly what "optically denser" means: the material slows light down more.

Picture a cart driving at an angle from a smooth road onto a meadow. The wheel that reaches the meadow first is slowed, while the other one still rolls on faster for a moment. The cart turns and now heads more steeply towards the boundary line – **towards the normal**. The stickier the meadow, the stronger the turn.

Light does the same: when it hits a material at an angle and is slower there, it swings towards the normal. When it arrives perpendicularly, the whole beam is slowed at the same time – nothing turns, so there is no bend.

Optical density has nothing to do with "heavy". Cooking oil floats on water, yet it bends light more strongly than water does.

The path of light is reversible. Going from acrylic or water into air, light is bent **away from the normal**. The half-cylinder does not bend the ray a second time at its round side only because the ray leaves exactly perpendicularly there.`
  },
  mistakes: [
    {
      claim: { de: '„Licht wird nur an Glas gebrochen.“', zh: '“光只在玻璃上才会折射。”', en: '"Light is only refracted at glass."' },
      fix: {
        de: 'Brechung gibt es an jeder Grenzfläche zwischen zwei durchsichtigen Stoffen, in denen das Licht verschieden schnell ist – auch zwischen Luft und Wasser. Das hast du mit Wasser selbst gemessen.',
        zh: '只要在两种透明物质的分界面上，光速不同，就会发生折射——空气和水之间也一样。你用水做的测量已经证明了这一点。',
        en: 'Refraction happens at every boundary between two transparent materials in which light travels at different speeds – also between air and water. You measured that yourself with water.'
      }
    },
    {
      claim: { de: '„Der Brechungswinkel ist halb so groß wie der Einfallswinkel.“', zh: '“折射角是入射角的一半。”', en: '"The angle of refraction is half the angle of incidence."' },
      fix: {
        de: 'α und β sind nicht proportional. Bei 30° war β ≈ 20°, bei 60° war β ≈ 36° – das Verhältnis ändert sich. Der genaue Zusammenhang ist das Brechungsgesetz von Snellius; es kommt später.',
        zh: 'α 和 β 不成正比。30° 时 β ≈ 20°，60° 时 β ≈ 36°——比值在变。准确的关系是斯涅尔折射定律，以后会学到。',
        en: 'α and β are not proportional. At 30° β was ≈ 20°, at 60° β was ≈ 36° – the ratio changes. The exact relation is Snell\'s law; it comes later.'
      }
    },
    {
      claim: { de: '„Bei α = 0° kommt kein Licht durch, weil es nicht gebrochen wird.“', zh: '“α = 0° 时光不折射，所以没有光透过去。”', en: '"At α = 0° no light gets through, because it is not bent."' },
      fix: {
        de: 'Nicht gebrochen heißt nur: keine Richtungsänderung. Fast das ganze Licht geht geradeaus weiter, nur ein kleiner Teil wird reflektiert.',
        zh: '不折射只是说方向不变。几乎所有的光都笔直地继续前进，只有一小部分被反射。',
        en: 'Not refracted only means: no change of direction. Almost all the light goes straight on; only a small part is reflected.'
      }
    },
    {
      claim: { de: '„Optisch dichter heißt: Der Stoff hat eine größere Masse pro Volumen.“', zh: '“光密就是每体积的质量更大。”', en: '"Optically denser means the material has more mass per volume."' },
      fix: {
        de: 'Optische Dichte sagt, wie stark ein Stoff das Licht bremst und bricht, nicht, wie schwer er ist. Öl ist leichter als Wasser, aber optisch dichter.',
        zh: '光密程度说明的是物质对光的减速和折射有多强，而不是它有多重。油比水轻，却比水光密。',
        en: 'Optical density tells how strongly a material slows and bends light, not how heavy it is. Oil is lighter than water but optically denser.'
      }
    }
  ],
  life: {
    de: `**Löffel im Wasserglas:** Das Licht vom eingetauchten Teil wird beim Austritt aus dem Wasser gebrochen. Dein Auge verlängert die Strahlen geradlinig nach hinten – so scheint der Löffel am Wasserspiegel geknickt zu sein.

**Schwimmbecken:** Aus demselben Grund wirkt ein Becken flacher, als es ist. Warum genau, untersuchst du in der Lektion „Warum Wasser flacher aussieht“.

**Linsen:** Brille, Lupe und Kamera lenken Licht durch Brechung an gekrümmten Glasflächen um. Das Prinzip begegnet dir wieder bei den Sammellinsen.`,
    zh: `**水杯里的勺子：** 浸在水里的部分发出的光，在离开水面时发生折射。眼睛把光线沿直线向后延长，于是勺子在水面处看起来像折断了。

**游泳池：** 同样的原因使池子看起来比实际浅。具体为什么，你会在“为什么水看起来更浅”这一课里研究。

**透镜：** 眼镜、放大镜和相机都是靠光在弯曲的玻璃表面上折射来改变光路的。这个原理在凸透镜那里会再次出现。`,
    en: `**Spoon in a glass of water:** the light from the immersed part is refracted as it leaves the water. Your eye extends the rays straight backwards – so the spoon seems to be bent at the water surface.

**Swimming pool:** for the same reason a pool looks shallower than it is. Exactly why, you investigate in the lesson "Why water looks shallower".

**Lenses:** glasses, magnifiers and cameras redirect light by refraction at curved glass surfaces. You will meet this principle again with converging lenses.`
  },
  quiz: [
    {
      q: { de: 'Ein Lichtstrahl fällt in Luft unter α = 45° auf Wasser (Material wie im Experiment). Welchen Wert hat β etwa?', zh: '一束光在空气中以 α = 45° 射到水面上（材料与实验中相同）。β 大约是多少？', en: 'A light ray in air hits water at α = 45° (material as in the experiment). About what is β?' },
      options: [
        { de: '32°', zh: '32°', en: '32°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '58°', zh: '58°', en: '58°' }
      ],
      answer: 0,
      explain: { de: 'Von Luft in Wasser wird der Strahl zum Lot hin gebrochen, also ist β kleiner als α. Mit dem Wasser des Experiments ergibt sich β ≈ 32°.', zh: '从空气射入水中，光线向法线偏折，所以 β 比 α 小。用实验中的水，β ≈ 32°。', en: 'From air into water the ray is bent towards the normal, so β is smaller than α. With the water of the experiment, β ≈ 32°.' }
    },
    {
      q: { de: 'In Plexiglas ist β bei α = 30° etwa 20°. Welche Aussage über α = 60° ist richtig?', zh: '在有机玻璃中 α = 30° 时 β 约为 20°。关于 α = 60° 下面哪句话正确？', en: 'In acrylic β is about 20° at α = 30°. Which statement about α = 60° is correct?' },
      options: [
        { de: 'β ist kleiner als 40°.', zh: 'β 小于 40°。', en: 'β is smaller than 40°.' },
        { de: 'β ist genau 40°.', zh: 'β 正好是 40°。', en: 'β is exactly 40°.' },
        { de: 'β ist größer als 60°.', zh: 'β 大于 60°。', en: 'β is larger than 60°.' }
      ],
      answer: 0,
      explain: { de: 'α und β sind nicht proportional: Doppeltes α ergibt weniger als doppeltes β (gemessen: etwa 36°). Und β bleibt beim Übergang Luft → Plexiglas immer kleiner als α.', zh: 'α 和 β 不成正比：α 加倍，β 增加不到一倍（测得约 36°）。而且从空气射入有机玻璃时 β 始终比 α 小。', en: 'α and β are not proportional: double α gives less than double β (measured: about 36°). And going from air into acrylic, β always stays smaller than α.' }
    },
    {
      q: { de: 'Bei gleichem α = 50° gilt für Stoff X: β = 28°, für Wasser: β ≈ 35°. Beide Male kommt das Licht aus Luft. Was folgt?', zh: '同样 α = 50°，对物质 X：β = 28°，对水：β ≈ 35°。两次光都来自空气。由此可得？', en: 'At the same α = 50°, material X gives β = 28°, water gives β ≈ 35°. Both times the light comes from air. What follows?' },
      options: [
        { de: 'X ist optisch dichter als Wasser.', zh: 'X 比水更光密。', en: 'X is optically denser than water.' },
        { de: 'X ist optisch dünner als Wasser.', zh: 'X 比水更光疏。', en: 'X is optically less dense than water.' },
        { de: 'X ist genauso dicht wie Wasser.', zh: 'X 和水一样光密。', en: 'X is just as dense as water.' }
      ],
      answer: 0,
      explain: { de: 'Je kleiner β bei gleichem α, desto stärker wird das Licht zum Lot hin gebrochen und desto optisch dichter ist der Stoff.', zh: '相同 α 下 β 越小，光线向法线偏折得越厉害，这种物质就越光密。', en: 'The smaller β at the same α, the more strongly the light is bent towards the normal, and the optically denser the material.' }
    }
  ],
  ledger: [
    { v: 7, calc: () => Math.round(Math.asin(Math.sin(10 * Math.PI / 180) / 1.49) * 180 / Math.PI), note: 'beta at alpha 10, acrylic n 1.49' },
    { v: 20, calc: () => Math.round(Math.asin(Math.sin(30 * Math.PI / 180) / 1.49) * 180 / Math.PI), note: 'beta at alpha 30, acrylic' },
    { v: 31, calc: () => Math.round(Math.asin(Math.sin(50 * Math.PI / 180) / 1.49) * 180 / Math.PI), note: 'beta at alpha 50, acrylic' },
    { v: 36, calc: () => Math.round(Math.asin(Math.sin(60 * Math.PI / 180) / 1.49) * 180 / Math.PI), note: 'beta at alpha 60, acrylic' },
    { v: 41, calc: () => Math.round(Math.asin(Math.sin(80 * Math.PI / 180) / 1.49) * 180 / Math.PI), note: 'beta at alpha 80, acrylic' },
    { v: 42, calc: () => Math.round(Math.asin(1 / 1.49) * 180 / Math.PI), note: 'limit of beta, acrylic (alpha to 90)' },
    { v: 35, calc: () => Math.round(Math.asin(Math.sin(50 * Math.PI / 180) / 1.33) * 180 / Math.PI), note: 'beta at alpha 50, water n 1.33' },
    { v: 32, calc: () => Math.round(Math.asin(Math.sin(45 * Math.PI / 180) / 1.33) * 180 / Math.PI), note: 'quiz 1: beta at alpha 45, water' }
  ]
});
