/* O-D16 · Wissen: Farbfehler und Achromat / 色差与消色差透镜 / Chromatic aberration and the achromat */
Lab.deep({
  id: 'O-D16',
  lead: {
    de: 'Glas bricht blaues Licht stärker als rotes. Deshalb hat eine einfache Linse für jede Farbe eine andere [[brennweite|Brennweite]], und Bilder bekommen farbige Säume: die [[chromatische_aberration|chromatische Aberration]]. Ein [[achromat|Achromat]] aus zwei Glassorten behebt den Fehler fast vollständig.',
    zh: '玻璃对蓝光的折射比对红光强。因此简单透镜对每种颜色的[[brennweite]]各不相同，像就出现彩色边缘：这就是[[chromatische_aberration]]。由两种玻璃组成的[[achromat]]几乎能完全消除这个缺陷。',
    en: 'Glass refracts blue light more strongly than red. So a simple lens has a different [[brennweite|focal length]] for each colour, and images get coloured fringes: [[chromatische_aberration|chromatic aberration]]. An [[achromat|achromat]] made of two kinds of glass removes the error almost completely.'
  },
  seen: {
    de: `Paralleles Licht in drei Farben (rot, gelbgrün, blau) traf 10 mm neben der Achse auf eine Linse aus Kronglas. Du hast den Schirm zwischen 97 mm und 103 mm verschoben. Die Anzeige nannte für jede Farbe den **Fleckdurchmesser**: Je kleiner der Fleck, desto schärfer das Bild in dieser Farbe. Die 3D-Ansicht zeichnet die Unterschiede der Brennweiten 20-fach vergrößert.

Der blaue Fleck war bei 99,0 mm am kleinsten, der rote bei 100,5 mm. Das gelbgrüne Licht wird genau bei 100 mm zu einem Punkt.

<table><tr><th>Schirm</th><th>rot</th><th>grün</th><th>blau</th></tr><tr><td>99,0 mm</td><td>0,3 mm</td><td>0,2 mm</td><td>0,01 mm</td></tr><tr><td>100,0 mm</td><td>0,1 mm</td><td>0 mm</td><td>0,22 mm</td></tr><tr><td>100,5 mm</td><td>0 mm</td><td>0,1 mm</td><td>0,32 mm</td></tr></table>

An keiner Stellung sind alle drei Flecke gleichzeitig winzig. Dann hast du den Schalter **Achromat (Kronglas + Flintglas)** eingeschaltet: Bei 100 mm waren alle drei Flecke kleiner als 0,02 mm.`,
    zh: `三种颜色（红、黄绿、蓝）的平行光射到冕牌玻璃透镜上，入射位置离光轴 10 mm。你在 97 mm 到 103 mm 之间移动屏。读数给出每种颜色的**光斑直径**：光斑越小，该颜色的像越清晰。3D 视图把焦距的差别放大了 20 倍。

蓝色光斑在 99.0 mm 处最小，红色光斑在 100.5 mm 处最小。黄绿光恰好在 100 mm 处会聚成一个点。

<table><tr><th>屏的位置</th><th>红</th><th>绿</th><th>蓝</th></tr><tr><td>99.0 mm</td><td>0.3 mm</td><td>0.2 mm</td><td>0.01 mm</td></tr><tr><td>100.0 mm</td><td>0.1 mm</td><td>0 mm</td><td>0.22 mm</td></tr><tr><td>100.5 mm</td><td>0 mm</td><td>0.1 mm</td><td>0.32 mm</td></tr></table>

没有任何一个位置能让三个光斑同时都极小。然后你打开了开关**消色差透镜（冕牌玻璃 + 火石玻璃）**：在 100 mm 处，三个光斑都小于 0.02 mm。`,
    en: `Parallel light in three colours (red, yellow-green, blue) hit a crown-glass lens 10 mm away from the axis. You moved the screen between 97 mm and 103 mm. The readout gave the **spot diameter** for each colour: the smaller the spot, the sharper the image in that colour. The 3D view draws the differences in focal length 20 times enlarged.

The blue spot was smallest at 99.0 mm, the red one at 100.5 mm. The yellow-green light becomes a point exactly at 100 mm.

<table><tr><th>screen</th><th>red</th><th>green</th><th>blue</th></tr><tr><td>99.0 mm</td><td>0.3 mm</td><td>0.2 mm</td><td>0.01 mm</td></tr><tr><td>100.0 mm</td><td>0.1 mm</td><td>0 mm</td><td>0.22 mm</td></tr><tr><td>100.5 mm</td><td>0 mm</td><td>0.1 mm</td><td>0.32 mm</td></tr></table>

At no position are all three spots tiny at once. Then you switched on **Achromat (crown + flint glass)**: at 100 mm all three spots were smaller than 0.02 mm.`
  },
  why: {
    de: `**Die Ursache ist die [[dispersion|Dispersion]].** Die Brechzahl n eines Glases hängt von der Wellenlänge ab. Für das Kronglas im Versuch gilt:

<table><tr><th>Farbe</th><th>Wellenlänge</th><th>n</th><th>f</th></tr><tr><td>rot</td><td>656 nm</td><td>1,5143</td><td>100,49 mm</td></tr><tr><td>gelbgrün</td><td>588 nm</td><td>1,5168</td><td>100,00 mm</td></tr><tr><td>blau</td><td>486 nm</td><td>1,5224</td><td>98,93 mm</td></tr></table>

Ein größeres n bedeutet stärkere [[brechung|Brechung]] an beiden Linsenflächen. Die blauen Strahlen knicken stärker zur Achse und kreuzen sie früher. Stell dir drei Läufer vor, die hintereinander auf derselben Linie parallel zur Mittellinie eines Spielfelds laufen und an derselben Stelle zu ihr abbiegen, jeder ein wenig anders stark: Sie erreichen die Mittellinie an verschiedenen Stellen.

**Warum entstehen farbige Säume?** Auf dem Schirm liegen die Flecke der Farben übereinander. In der Mitte mischen sie sich wieder zu hellem Licht. Am Rand ragt der größte Fleck über die anderen hinaus, und dort sieht man seine Farbe: bei 99 mm einen rötlichen Rand, bei 100,5 mm einen bläulichen.

**Der Trick des Achromaten.** Eine [[sammellinse|Sammellinse]] zieht Blau stärker zusammen als Rot. Eine [[zerstreuungslinse|Zerstreuungslinse]] treibt Blau stärker auseinander als Rot, ihr Farbfehler hat also das entgegengesetzte Vorzeichen. Bestünden beide aus demselben Glas und wählte man sie so, dass sich die Farbfehler aufheben, dann würde aber auch die ganze Sammelwirkung verschwinden.

Deshalb nimmt man zwei Glassorten. Von Rot bis Blau ändert sich n beim Kronglas um 0,0081, beim Flintglas um 0,0171, also gut doppelt so stark. Eine **schwache** Flintglaslinse genügt darum, um den Farbunterschied einer **starken** Kronglaslinse aufzuheben. Von der Sammelwirkung bleibt ein großer Teil übrig.`,
    zh: `**原因是[[dispersion]]。**玻璃的折射率 n 取决于波长。实验中的冕牌玻璃有：

<table><tr><th>颜色</th><th>波长</th><th>n</th><th>f</th></tr><tr><td>红</td><td>656 nm</td><td>1.5143</td><td>100.49 mm</td></tr><tr><td>黄绿</td><td>588 nm</td><td>1.5168</td><td>100.00 mm</td></tr><tr><td>蓝</td><td>486 nm</td><td>1.5224</td><td>98.93 mm</td></tr></table>

n 越大，透镜两个表面上的[[brechung]]越强。蓝色光线向光轴偏折得更多，更早与光轴相交。想象三个跑步的人一个跟着一个，沿同一条与球场中线平行的线前进，在同一位置朝中线拐弯，但拐的角度略有不同：他们就在不同的地方到达中线。

**为什么出现彩色边缘？**屏上各种颜色的光斑叠在一起。中间部分又混合成明亮的光。在边缘，最大的光斑超出其他光斑，那里看到的就是它的颜色：99 mm 处是偏红的边，100.5 mm 处是偏蓝的边。

**消色差透镜的窍门。**[[sammellinse]]使蓝光比红光会聚得更厉害。[[zerstreuungslinse]]使蓝光比红光发散得更厉害，所以它的色差符号相反。但如果两者用同一种玻璃，并把它们选得使色差正好抵消，那么全部会聚作用也就消失了。

因此要用两种玻璃。从红光到蓝光，冕牌玻璃的 n 变化 0.0081，火石玻璃变化 0.0171，是前者的两倍多。所以只要一块**较弱**的火石玻璃透镜，就能抵消一块**较强**的冕牌玻璃透镜的颜色差别。会聚作用还能保留很大一部分。`,
    en: `**The cause is [[dispersion|dispersion]].** The refractive index n of a glass depends on the wavelength. For the crown glass in the experiment:

<table><tr><th>colour</th><th>wavelength</th><th>n</th><th>f</th></tr><tr><td>red</td><td>656 nm</td><td>1.5143</td><td>100.49 mm</td></tr><tr><td>yellow-green</td><td>588 nm</td><td>1.5168</td><td>100.00 mm</td></tr><tr><td>blue</td><td>486 nm</td><td>1.5224</td><td>98.93 mm</td></tr></table>

A larger n means stronger [[brechung|refraction]] at both faces of the lens. The blue rays bend more towards the axis and cross it earlier. Imagine three runners one behind the other on the same line, parallel to the centre line of a pitch, who turn towards it at the same point, each by a slightly different angle: they reach the centre line at different places.

**Why do coloured fringes appear?** On the screen the spots of the colours lie on top of one another. In the middle they mix into bright light again. At the edge the largest spot sticks out beyond the others, and there you see its colour: a reddish rim at 99 mm, a bluish one at 100.5 mm.

**The trick of the achromat.** A [[sammellinse|converging lens]] pulls blue together more strongly than red. A [[zerstreuungslinse|diverging lens]] drives blue apart more strongly than red, so its colour error has the opposite sign. But if both were made of the same glass and chosen so that the colour errors cancel, the whole converging power would vanish as well.

That is why two kinds of glass are used. From red to blue, n changes by 0.0081 for crown glass and by 0.0171 for flint glass, more than twice as much. So a **weak** flint-glass lens is enough to cancel the colour difference of a **strong** crown-glass lens. A large part of the converging power remains.`
  },
  formula: {
    intro: {
      de: 'Für eine dünne Linse gilt: Der Kehrwert der Brennweite ist (n − 1) mal ein Faktor K, der nur von der Form (den Krümmungsradien) abhängt. Liegen zwei dünne Linsen dicht aufeinander, addieren sich ihre Kehrwerte.',
      zh: '对薄透镜：焦距的倒数等于 (n − 1) 乘以因子 K，K 只取决于形状（曲率半径）。两块薄透镜紧贴在一起时，倒数相加。',
      en: 'For a thin lens: the reciprocal of the focal length is (n − 1) times a factor K that depends only on the shape (the radii of curvature). If two thin lenses lie close together, their reciprocals add.'
    },
    eq: '1/f = K₁ · (n₁ − 1) + K₂ · (n₂ − 1);   d = 2h · |s − f| / f',
    read: {
      de: 'Eins durch f ist die Summe der Beiträge beider Linsen. Der Fleckdurchmesser ist zweimal die Strahlhöhe mal dem Abstand zwischen Schirm und Brennpunkt, geteilt durch f.',
      zh: 'f 分之一等于两块透镜贡献之和。光斑直径等于两倍光线高度乘以屏与焦点的距离，再除以 f。',
      en: 'One over f is the sum of the contributions of both lenses. The spot diameter is twice the ray height times the distance between screen and focus, divided by f.'
    },
    symbols: [
      ['f', { de: 'Brennweite für eine Farbe in mm', zh: '某种颜色的焦距，单位 mm', en: 'focal length for one colour in mm' }],
      ['K₁, K₂', { de: 'Formfaktoren der Kronglas- und der Flintglaslinse in 1/mm (bei Zerstreuung negativ)', zh: '冕牌和火石玻璃透镜的形状因子，单位 1/mm（发散时为负）', en: 'shape factors of the crown and flint lens in 1/mm (negative for diverging)' }],
      ['n₁, n₂', { de: 'Brechzahlen der beiden Gläser für diese Farbe (ohne Einheit)', zh: '两种玻璃对该颜色的折射率（无单位）', en: 'refractive indices of the two glasses for this colour (no unit)' }],
      ['d', { de: 'Fleckdurchmesser am Schirm in mm', zh: '屏上光斑直径，单位 mm', en: 'spot diameter on the screen in mm' }],
      ['h, s', { de: 'Strahlhöhe (hier 10 mm) und Abstand des Schirms von der Linse in mm', zh: '光线高度（这里为 10 mm）和屏到透镜的距离，单位 mm', en: 'ray height (here 10 mm) and distance of the screen from the lens in mm' }]
    ],
    example: {
      de: `**Einfache Linse** (nur K₁ = 1 / 51,68 mm): Für Blau ist f = 51,68 mm / 0,5224 ≈ 98,93 mm. Bei s = 100 mm folgt d = 20 mm · 1,07 / 98,93 ≈ **0,22 mm**.

**Achromat** (K₁ = 0,04482 /mm, K₂ = −0,02123 /mm; Flintglas n: rot 1,6150, gelbgrün 1,6200, blau 1,6321):

Rot: 1/f = 0,04482 · 0,5143 − 0,02123 · 0,6150, also f ≈ 100,06 mm.
Gelbgrün: f = 100,00 mm.
Blau: 1/f = 0,04482 · 0,5224 − 0,02123 · 0,6321, also f ≈ 100,06 mm.

Der größte Abstand zwischen zwei Brennpunkten ist von rund 1,56 mm auf etwa 0,06 mm geschrumpft.`,
      zh: `**简单透镜**（只有 K₁ = 1 / 51.68 mm）：蓝光 f = 51.68 mm / 0.5224 ≈ 98.93 mm。当 s = 100 mm 时，d = 20 mm · 1.07 / 98.93 ≈ **0.22 mm**。

**消色差透镜**（K₁ = 0.04482 /mm，K₂ = −0.02123 /mm；火石玻璃 n：红 1.6150，黄绿 1.6200，蓝 1.6321）：

红：1/f = 0.04482 · 0.5143 − 0.02123 · 0.6150，得 f ≈ 100.06 mm。
黄绿：f = 100.00 mm。
蓝：1/f = 0.04482 · 0.5224 − 0.02123 · 0.6321，得 f ≈ 100.06 mm。

两个焦点之间的最大距离从约 1.56 mm 缩小到约 0.06 mm。`,
      en: `**Simple lens** (only K₁ = 1 / 51.68 mm): for blue, f = 51.68 mm / 0.5224 ≈ 98.93 mm. At s = 100 mm this gives d = 20 mm · 1.07 / 98.93 ≈ **0.22 mm**.

**Achromat** (K₁ = 0.04482 /mm, K₂ = −0.02123 /mm; flint glass n: red 1.6150, yellow-green 1.6200, blue 1.6321):

Red: 1/f = 0.04482 · 0.5143 − 0.02123 · 0.6150, so f ≈ 100.06 mm.
Yellow-green: f = 100.00 mm.
Blue: 1/f = 0.04482 · 0.5224 − 0.02123 · 0.6321, so f ≈ 100.06 mm.

The largest distance between two foci has shrunk from about 1.56 mm to about 0.06 mm.`
    },
    deeper: {
      de: 'Die Bedingung für gleiche Brennweiten von Rot und Blau lautet K₁ · Δn₁ + K₂ · Δn₂ = 0, wobei Δn der Unterschied der Brechzahlen zwischen Blau und Rot ist. Probe: 0,04482 · 0,0081 ≈ 0,02123 · 0,0171. Für Gelbgrün allein hätte die Kronglaslinse eine Brennweite von etwa 43 mm, die Flintglaslinse von etwa −76 mm. Zusammen ergeben sich 100 mm.',
      zh: '红光和蓝光焦距相同的条件是 K₁ · Δn₁ + K₂ · Δn₂ = 0，其中 Δn 是蓝光与红光折射率之差。验算：0.04482 · 0.0081 ≈ 0.02123 · 0.0171。对黄绿光，单独的冕牌透镜焦距约 43 mm，火石透镜约 −76 mm，合起来是 100 mm。',
      en: 'The condition for equal focal lengths of red and blue is K₁ · Δn₁ + K₂ · Δn₂ = 0, where Δn is the difference between the refractive indices for blue and red. Check: 0.04482 · 0.0081 ≈ 0.02123 · 0.0171. For yellow-green, the crown lens alone would have a focal length of about 43 mm, the flint lens about −76 mm. Together they give 100 mm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man muss nur den Schirm richtig stellen, dann ist das Bild in allen Farben scharf.“', zh: '“只要把屏放对位置，所有颜色的像就都清晰了。”', en: '"You only have to place the screen correctly, then the image is sharp in all colours."' },
      fix: {
        de: 'Jede Farbe hat ihren eigenen Brennpunkt. Verschiebst du den Schirm, wird eine Farbe schärfer und eine andere unschärfer. Abhilfe schafft erst eine andere Optik, zum Beispiel ein Achromat.',
        zh: '每种颜色有自己的焦点。移动屏时，一种颜色变清晰，另一种变模糊。要解决问题，得换一种光学系统，例如消色差透镜。',
        en: 'Every colour has its own focus. If you move the screen, one colour gets sharper and another more blurred. Only different optics help, for example an achromat.'
      }
    },
    {
      claim: { de: '„Blau wird stärker gebrochen, weil es im Glas schneller ist.“', zh: '“蓝光折射更强，是因为它在玻璃中更快。”', en: '"Blue is refracted more strongly because it is faster in glass."' },
      fix: {
        de: 'Umgekehrt: Für Blau ist die Brechzahl größer, also ist blaues Licht im Glas etwas langsamer, denn seine Geschwindigkeit ist c / n.',
        zh: '恰好相反：蓝光的折射率更大，所以蓝光在玻璃中略慢，因为它的速度是 c / n。',
        en: 'The other way round: the refractive index is larger for blue, so blue light is slightly slower in glass, because its speed is c / n.'
      }
    },
    {
      claim: { de: '„Die zweite Linse im Achromaten hebt die Sammelwirkung wieder ganz auf.“', zh: '“消色差透镜的第二块透镜把会聚作用又全部抵消了。”', en: '"The second lens in the achromat cancels the converging power completely again."' },
      fix: {
        de: 'Sie hebt den Farbunterschied zwischen Rot und Blau ganz auf, die Sammelwirkung aber nur zum Teil. Weil Flintglas viel stärker dispergiert, reicht eine schwache Zerstreuungslinse, und das Paar sammelt weiterhin mit f ≈ 100 mm.',
        zh: '它把红光与蓝光之间的颜色差别完全抵消，却只抵消一部分会聚作用。由于火石玻璃的色散强得多，较弱的发散透镜就够了，这对透镜仍然会聚，f ≈ 100 mm。',
        en: 'It cancels the colour difference between red and blue completely, but the converging power only in part. Because flint glass disperses much more strongly, a weak diverging lens is enough, and the pair still converges with f ≈ 100 mm.'
      }
    },
    {
      claim: { de: '„Ein Achromat ist für jede Farbe völlig fehlerfrei.“', zh: '“消色差透镜对每种颜色都毫无缺陷。”', en: '"An achromat is completely free of error for every colour."' },
      fix: {
        de: 'Er bringt nur zwei Farben, hier Rot und Blau, in denselben Brennpunkt. Dazwischen und darüber hinaus bleibt ein kleiner Rest, im Versuch liegt der Brennpunkt für Gelbgrün 0,06 mm näher an der Linse.',
        zh: '它只让两种颜色（这里是红和蓝）会聚到同一焦点。在这两种颜色之间以及之外仍有很小的偏差，实验中黄绿光的焦点离透镜近 0.06 mm。',
        en: 'It brings only two colours, here red and blue, to the same focus. Between them and beyond them a small remainder is left, in the experiment the focus for yellow-green is 0.06 mm closer to the lens.'
      }
    }
  ],
  life: {
    de: `**Fernrohre:** Die ersten Linsenfernrohre zeigten um helle Objekte farbige Ränder. Isaac Newton baute deshalb ein Spiegelteleskop: Beim Spiegeln gilt für alle Farben dasselbe Reflexionsgesetz. Heute haben gute Linsenfernrohre achromatische Objektive.

**Kameras und Mikroskope:** Gute Objektive bestehen aus mehreren Linsen verschiedener Materialien. Besonders gut korrigierte Systeme, die Apochromate, bringen sogar drei Farben in denselben Brennpunkt.

**Brillen:** Wer durch den Rand einer starken Brille auf eine helle Kante vor dunklem Hintergrund schaut, kann dort einen schmalen Farbsaum sehen.

Im nächsten Experiment geht es um „Blende und Schärfentiefe“: Wie viel vom Bild scharf wird, hängt auch davon ab, wie weit die Öffnung der Linse ist.`,
    zh: `**望远镜：**最早的透镜望远镜在明亮物体周围显示彩色边缘。因此艾萨克·牛顿制作了反射望远镜：反射时，所有颜色都遵循同一个反射定律。如今好的折射望远镜使用消色差物镜。

**照相机和显微镜：**好的镜头和物镜由多块不同材料的透镜组成。校正得特别好的系统叫复消色差系统，甚至能让三种颜色会聚到同一焦点。

**眼镜：**透过高度数眼镜的边缘看暗背景前的明亮棱边，可能在那里看到一条细细的彩边。

下一个实验讲“光圈与景深”：画面有多大范围清晰，也取决于透镜开口有多大。`,
    en: `**Telescopes:** the first lens telescopes showed coloured edges around bright objects. Isaac Newton therefore built a reflecting telescope: in reflection the same law holds for all colours. Today good lens telescopes have achromatic objectives.

**Cameras and microscopes:** good objectives consist of several lenses made of different materials. Particularly well corrected systems, apochromats, even bring three colours to the same focus.

**Spectacles:** if you look through the edge of a strong pair of glasses at a bright edge against a dark background, you may see a narrow coloured fringe there.

The next experiment is about "Aperture and depth of field": how much of a picture is sharp also depends on how wide the opening of the lens is.`
  },
  quiz: [
    {
      q: { de: 'Ohne Achromat steht der Schirm bei 100 mm. Welcher Fleck ist am größten?', zh: '不用消色差透镜，屏在 100 mm 处。哪个光斑最大？', en: 'Without the achromat the screen is at 100 mm. Which spot is the largest?' },
      options: [
        { de: 'der blaue', zh: '蓝色光斑', en: 'the blue one' },
        { de: 'der rote', zh: '红色光斑', en: 'the red one' },
        { de: 'der grüne', zh: '绿色光斑', en: 'the green one' }
      ],
      answer: 0,
      explain: { de: 'Der blaue Brennpunkt (98,93 mm) liegt 1,07 mm vom Schirm entfernt, der rote (100,49 mm) nur 0,49 mm. Grün ist genau scharf.', zh: '蓝光焦点（98.93 mm）离屏 1.07 mm，红光焦点（100.49 mm）只离 0.49 mm。绿光正好清晰。', en: 'The blue focus (98.93 mm) is 1.07 mm from the screen, the red one (100.49 mm) only 0.49 mm. Green is exactly sharp.' }
    },
    {
      q: { de: 'Jemand baut das Linsenpaar ganz aus Kronglas: eine dünne Sammel- und eine dünne Zerstreuungslinse, dicht aufeinander. Der Farbunterschied zwischen Rot und Blau soll verschwinden. Was passiert dabei?', zh: '有人完全用冕牌玻璃制作这对透镜：一块薄的会聚透镜和一块薄的发散透镜紧贴在一起，要求红蓝之间的颜色差别消失。结果会怎样？', en: 'Someone builds the lens pair entirely from crown glass: one thin converging and one thin diverging lens, close together. The colour difference between red and blue is to vanish. What happens?' },
      options: [
        { de: 'Dann verschwindet auch die ganze Sammelwirkung.', zh: '全部会聚作用也随之消失。', en: 'The whole converging power vanishes too.' },
        { de: 'Die Brennweite bleibt 100 mm, nur ohne Farbfehler.', zh: '焦距仍是 100 mm，只是没有色差。', en: 'The focal length stays 100 mm, just without colour error.' },
        { de: 'Die Brennweite wird halb so groß.', zh: '焦距减半。', en: 'The focal length becomes half as large.' }
      ],
      answer: 0,
      explain: { de: 'Bei gleichem Glas verlangt K₁ · Δn + K₂ · Δn = 0, dass K₂ = −K₁ ist. Dann ist auch 1/f = 0: Die Linsen heben sich völlig auf.', zh: '同一种玻璃时，K₁ · Δn + K₂ · Δn = 0 要求 K₂ = −K₁。于是 1/f = 0：两块透镜完全抵消。', en: 'With the same glass, K₁ · Δn + K₂ · Δn = 0 requires K₂ = −K₁. Then 1/f = 0 as well: the lenses cancel completely.' }
    },
    {
      q: { de: 'Weißes paralleles Licht trifft auf die einfache Kronglaslinse, der Schirm steht bei 99 mm. Welche Farbe hat der äußere Rand des Flecks eher?', zh: '白色平行光射到简单的冕牌玻璃透镜上，屏在 99 mm 处。光斑外缘更偏什么颜色？', en: 'White parallel light hits the simple crown-glass lens, the screen is at 99 mm. Which colour does the outer rim of the spot tend to have?' },
      options: [
        { de: 'rötlich', zh: '偏红', en: 'reddish' },
        { de: 'bläulich', zh: '偏蓝', en: 'bluish' },
        { de: 'kein Farbrand, der Fleck ist rein weiß', zh: '没有彩边，光斑纯白', en: 'no coloured rim, the spot is pure white' }
      ],
      answer: 0,
      explain: { de: 'Bei 99 mm ist der rote Fleck am größten (etwa 0,3 mm), der blaue fast punktförmig. Am Rand kommt deshalb vor allem rotes Licht an.', zh: '99 mm 处红色光斑最大（约 0.3 mm），蓝色几乎是一个点。所以到达边缘的主要是红光。', en: 'At 99 mm the red spot is largest (about 0.3 mm), the blue one almost a point. So mainly red light reaches the rim.' }
    }
  ],
  ledger: [
    { v: 100.49, calc: () => 51.68 / 0.5143, note: 'f red' },
    { v: 100.0, calc: () => 51.68 / 0.5168, note: 'f green' },
    { v: 98.93, calc: () => 51.68 / 0.5224, note: 'f blue' },
    { v: 0.3, calc: () => 20 * Math.abs(99 - 51.68 / 0.5143) / (51.68 / 0.5143), note: 'spot red at 99' },
    { v: 0.2, calc: () => 20 * Math.abs(99 - 51.68 / 0.5168) / (51.68 / 0.5168), note: 'spot green at 99' },
    { v: 0.01, calc: () => 20 * Math.abs(99 - 51.68 / 0.5224) / (51.68 / 0.5224), note: 'spot blue at 99' },
    { v: 0.1, calc: () => 20 * Math.abs(100 - 51.68 / 0.5143) / (51.68 / 0.5143), note: 'spot red at 100; green at 100.5' },
    { v: 0.22, calc: () => 20 * Math.abs(100 - 51.68 / 0.5224) / (51.68 / 0.5224), note: 'spot blue at 100' },
    { v: 0.32, calc: () => 20 * Math.abs(100.5 - 51.68 / 0.5224) / (51.68 / 0.5224), note: 'spot blue at 100.5' },
    { v: 0.0081, calc: () => 1.5224 - 1.5143, note: 'Δn crown' },
    { v: 0.0171, calc: () => 1.6321 - 1.6150, note: 'Δn flint' },
    { v: 1.07, calc: () => 100 - 51.68 / 0.5224, note: 'blue focus to screen' },
    { v: 0.49, calc: () => 51.68 / 0.5143 - 100, note: 'red focus to screen' },
    { v: 100.06, calc: () => 1 / (0.04482 * 0.5143 - 0.02123 * 0.615), note: 'achromat f red (and blue)' },
    { v: 100.06, calc: () => 1 / (0.04482 * 0.5224 - 0.02123 * 0.6321), note: 'achromat f blue' },
    { v: 1.56, calc: () => 51.68 / 0.5143 - 51.68 / 0.5224, note: 'focus spread single lens' },
    { v: 0.06, calc: () => 1 / (0.04482 * 0.5143 - 0.02123 * 0.615) - 1 / (0.04482 * 0.5168 - 0.02123 * 0.62), note: 'focus spread achromat' },
    { v: 43, calc: () => 1 / (0.04482 * 0.5168), note: 'crown part focal length' },
    { v: -76, calc: () => -1 / (0.02123 * 0.62), note: 'flint part focal length' }
  ]
});
