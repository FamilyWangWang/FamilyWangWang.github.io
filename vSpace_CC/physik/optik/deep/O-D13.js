/* O-D13 · Wissen: Doppelbrechung / 双折射 / Birefringence */
Lab.deep({
  id: 'O-D13',
  lead: {
    de: 'In einem Kalkspat-Kristall wird ein Lichtstrahl in zwei Strahlen aufgespalten, die senkrecht zueinander [[polarisation|polarisiert]] sind: den **ordentlichen** (o) und den **außerordentlichen** (e) Strahl. Man sieht deshalb jeden Punkt doppelt – das ist die [[doppelbrechung|Doppelbrechung]]. Ursache ist, dass das Licht im Kristall je nach Schwingungsrichtung verschieden schnell ist.',
    zh: '在方解石晶体中，一束光被分成两束偏振方向互相垂直的光：**寻常光**（o）和**非常光**（e）。所以每个点都被看成两个——这就是[[doppelbrechung]]。原因是：光在晶体中的速度取决于它的振动方向。',
    en: 'In a calcite crystal a ray of light is split into two rays that are [[polarisation|polarised]] at right angles to each other: the **ordinary** (o) and the **extraordinary** (e) ray. So every point is seen twice – this is [[doppelbrechung|birefringence]]. The cause is that inside the crystal light travels at different speeds depending on its direction of vibration.'
  },
  seen: {
    de: `Ein klarer Kalkspat lag auf einem Blatt mit einem schwarzen Punkt, 20 mm dick. Von oben sahst du zwei Punkte. Dann hast du den Kristall gedreht: Das Bild genau über dem Punkt, das **o-Bild**, blieb stehen. Das **e-Bild** lief im Kreis um das o-Bild herum, es drehte sich mit dem Kristall mit.

Als Nächstes hast du die Dicke geändert. Die Anzeige „Abstand der beiden Bilder“ gibt den Abstand in Millimetern an (die 3D-Ansicht zeichnet ihn zur besseren Sichtbarkeit übertrieben groß):

<table><tr><th>Dicke d</th><th>Abstand s</th></tr><tr><td>10 mm</td><td>1,1 mm</td></tr><tr><td>20 mm</td><td>2,2 mm</td></tr><tr><td>30 mm</td><td>3,3 mm</td></tr></table>

Dreifache Dicke – dreifacher Abstand, der Abstand ist also proportional zur Dicke.

Zuletzt kam der Polarisationsfilter dazu. Bei jeder Stellung zeigt das Experiment die Helligkeit beider Bilder. Liegt die Durchlassrichtung längs der Verbindungslinie der Bilder, bleibt nur das e-Bild (e: 100 %, o: 0 %). Um 90° gedreht ist es umgekehrt. Bei 45° sind beide Bilder je 50 % so hell wie ohne Filter.`,
    zh: `一块透明的方解石放在画有黑点的纸上，厚 20 mm。从上方看，你看到两个点。然后你转动晶体：正对黑点上方的像，即 **o 像**，保持不动；**e 像**绕着 o 像转圈，随晶体一起转。

接着你改变了厚度。“两个像相距”的读数以毫米为单位给出距离（3D 视图为了看得清楚，把它画得夸张地大）：

<table><tr><th>厚度 d</th><th>距离 s</th></tr><tr><td>10 mm</td><td>1.1 mm</td></tr><tr><td>20 mm</td><td>2.2 mm</td></tr><tr><td>30 mm</td><td>3.3 mm</td></tr></table>

厚度变为三倍，距离也变为三倍，所以距离与厚度成正比。

最后加上偏振片。每个位置上，实验都会显示两个像的亮度。透振方向沿两个像的连线时，只剩下 e 像（e：100 %，o：0 %）。转过 90° 则相反。在 45° 时，两个像的亮度各为没有偏振片时的 50 %。`,
    en: `A clear calcite crystal 20 mm thick lay on a sheet with a black dot. From above you saw two dots. Then you rotated the crystal: the image exactly above the dot, the **o-image**, stayed put. The **e-image** moved in a circle around the o-image; it rotated along with the crystal.

Next you changed the thickness. The readout "Distance between the two images" gives the distance in millimetres (the 3D view draws it exaggerated so that it is easier to see):

<table><tr><th>thickness d</th><th>distance s</th></tr><tr><td>10 mm</td><td>1.1 mm</td></tr><tr><td>20 mm</td><td>2.2 mm</td></tr><tr><td>30 mm</td><td>3.3 mm</td></tr></table>

Three times the thickness – three times the distance, so the distance is proportional to the thickness.

Finally the polarising filter was added. At every position the experiment shows the brightness of both images. If the transmission axis lies along the line joining the images, only the e-image remains (e: 100 %, o: 0 %). Rotated by 90° it is the other way round. At 45° each image is 50 % as bright as without the filter.`
  },
  why: {
    de: `Glas ist **isotrop**: Das Licht breitet sich in jeder Richtung und bei jeder Schwingungsrichtung gleich schnell aus. Kalkspat ist **anisotrop**, seine Atome sind in verschiedenen Richtungen verschieden angeordnet. Dort hängt die Lichtgeschwindigkeit von der Schwingungsrichtung ab.

Licht ist eine Transversalwelle, das elektrische Feld schwingt quer zur Ausbreitungsrichtung. Unpolarisiertes Licht enthält alle diese Querrichtungen. Der Kristall zerlegt es in zwei Anteile, deren Schwingungsrichtungen senkrecht zueinander stehen:

• **o-Strahl:** Er schwingt senkrecht zur „Hauptebene“ des Kristalls. Für ihn ist der Kristall isotrop, er hat die Brechzahl n_o = 1,658, das heißt c / 1,658, etwa 60 % der Vakuum-Lichtgeschwindigkeit. Er gehorcht dem gewöhnlichen [[brechung|Brechungsgesetz]] und geht bei senkrechtem Einfall geradeaus.

• **e-Strahl:** Er schwingt in der Hauptebene. Seine Geschwindigkeit hängt von der Richtung ab. Die kleinste Brechzahl, die sie annehmen kann, ist n_e = 1,486, die Geschwindigkeit ist dann am größten: etwa 67 % von c. Weil das Licht so mitten im Kristall nicht in alle Richtungen gleich schnell vorankommt, zeigt der Weg der Lichtenergie schräg. Das Experiment zeigt diese Ablenkung als festen Winkel von 6,2°, obwohl der Strahl senkrecht auftrifft.

Beim Austritt aus der Unterseite des Kristalls laufen beide Strahlen wieder parallel zum Einfallslot. Ihr seitlicher Versatz ist die Strecke, die der e-Strahl auf seinem Schrägweg zurückgelegt hat. Er wächst gleichmäßig mit der Dicke. Das Auge verlängert beide Strahlen geradlinig nach hinten und sieht deshalb zwei Punkte.

Der Filter zeigt die Polarisation. Er lässt nur die Komponente durch, die längs seiner Durchlassrichtung schwingt. Die Schwingungsrichtungen von o und e stehen senkrecht aufeinander, darum gilt: Wenn der Filter das e-Licht voll durchlässt, sperrt er das o-Licht ganz, und umgekehrt.`,
    zh: `玻璃是**各向同性**的：光在其中沿任何方向、以任何振动方向传播的速度都一样。方解石是**各向异性**的，它的原子在不同方向上排列不同，光速取决于光的振动方向。

光是横波，电场垂直于传播方向振动。非偏振光含有所有这些横向的振动方向。晶体把它分解成两部分，两者的振动方向互相垂直：

• **o 光：** 它垂直于晶体的“主平面”振动。对它来说，晶体是各向同性的，折射率 n_o = 1.658，即速度为 c / 1.658，约为真空光速的 60 %。它遵循普通的[[brechung]]定律，垂直入射时直线前进。

• **e 光：** 它在主平面内振动。它的速度取决于方向，它能取到的最小折射率是 n_e = 1.486，此时速度最大，约为 c 的 67 %。因为光在晶体中各个方向的前进速度不一样，光的能量传播路径是斜的。实验把这个偏折显示为固定的 6.2° 角，尽管光是垂直入射的。

光从晶体下表面射出时，两束光又都平行于入射法线。它们的侧向位移，就是 e 光沿斜路走过的那段距离，随厚度均匀增大。眼睛把两束光直线向后延长，所以看到两个点。

偏振片显示出偏振性。它只让沿透振方向振动的分量通过。o 光和 e 光的振动方向互相垂直，所以：偏振片让 e 光全部通过时，o 光就被完全挡住，反之亦然。`,
    en: `Glass is **isotropic**: light travels at the same speed in every direction and for every direction of vibration. Calcite is **anisotropic**, its atoms are arranged differently in different directions. There the speed of light depends on the direction of vibration.

Light is a transverse wave, its electric field vibrates across the direction of travel. Unpolarised light contains all these transverse directions. The crystal splits it into two parts whose directions of vibration are at right angles to each other:

• **o-ray:** it vibrates perpendicular to the "principal plane" of the crystal. For it the crystal is isotropic, with refractive index n_o = 1.658, that is a speed of c / 1.658, about 60 % of the speed of light in vacuum. It obeys the ordinary [[brechung|law of refraction]] and goes straight on at perpendicular incidence.

• **e-ray:** it vibrates in the principal plane. Its speed depends on the direction. The smallest refractive index it can have is n_e = 1.486; the speed is then greatest, about 67 % of c. Because light then does not advance equally fast in all directions inside the crystal, the path of the light energy points at a slant. The experiment shows this deflection as a fixed angle of 6.2°, although the ray arrives perpendicularly.

When they leave the bottom face of the crystal, both rays run parallel to the normal again. Their sideways offset is the distance the e-ray covered on its slanted path. It grows evenly with the thickness. The eye extends both rays straight backwards and therefore sees two dots.

The filter reveals the polarisation. It lets through only the component that vibrates along its transmission axis. The directions of vibration of o and e are at right angles, so: when the filter passes the e-light completely, it blocks the o-light completely, and vice versa.`
  },
  formula: {
    intro: {
      de: 'Der e-Strahl läuft im Kristall unter dem festen Winkel 6,2° zum Lot. Auf der Strecke d nach unten wandert er dabei seitlich um s. Das ist ein rechtwinkliges Dreieck. Für die Helligkeit hinter dem Filter gilt das Gesetz von Malus.',
      zh: 'e 光在晶体中以固定的 6.2° 角偏离法线。沿着向下的距离 d，它侧向移动了 s。这是一个直角三角形。滤光后的亮度遵循马吕斯定律。',
      en: 'The e-ray runs through the crystal at the fixed angle 6.2° to the normal. Over the distance d downwards it shifts sideways by s. This is a right-angled triangle. The brightness behind the filter follows Malus\'s law.'
    },
    eq: 's = d · tan 6,2°;   I_e = I · cos²(φ − ψ),  I_o = I · sin²(φ − ψ)',
    read: {
      de: 'Der Abstand ist Dicke mal Tangens von 6,2°. Hinter dem Filter ist das e-Bild so hell wie Kosinus-Quadrat des Winkels zwischen Durchlassrichtung und e-Schwingungsrichtung, das o-Bild wie Sinus-Quadrat.',
      zh: '距离等于厚度乘以 6.2° 的正切。滤光后，e 像的亮度与透振方向和 e 光振动方向之间夹角的余弦平方成正比，o 像则与正弦平方成正比。',
      en: 'The distance is thickness times the tangent of 6.2°. Behind the filter the e-image has the brightness cosine squared of the angle between transmission axis and the e vibration direction, the o-image sine squared.'
    },
    symbols: [
      ['s', { de: 'Abstand der beiden Bilder in mm', zh: '两个像的距离，单位 mm', en: 'distance between the two images in mm' }],
      ['d', { de: 'Dicke des Kristalls in mm', zh: '晶体的厚度，单位 mm', en: 'thickness of the crystal in mm' }],
      ['φ − ψ', { de: 'Winkel zwischen Durchlassrichtung des Filters (φ) und der Verbindungslinie der Bilder, die der e-Schwingungsrichtung entspricht (ψ: Drehung des Kristalls)', zh: '偏振片的透振方向（φ）与两个像的连线（对应 e 光的振动方向，ψ 为晶体的转角）之间的夹角', en: 'angle between the transmission axis of the filter (φ) and the line joining the images, which matches the e vibration direction (ψ: rotation of the crystal)' }],
      ['I', { de: 'Helligkeit des Bildes ohne Filter (Verluste im Filter vernachlässigt)', zh: '没有偏振片时像的亮度（忽略偏振片的损耗）', en: 'brightness of the image without the filter (losses in the filter neglected)' }]
    ],
    example: {
      de: `**Abstand:** tan 6,2° ≈ 0,109. Bei d = 20 mm ist s = 20 mm · 0,109 ≈ **2,2 mm**. Bei 30 mm sind es 3,3 mm.

**Helligkeit:** Der Filter steht 30° neben der e-Richtung. Dann ist cos² 30° = 0,75 und sin² 30° = 0,25: Das e-Bild hat **75 %**, das o-Bild **25 %** der Helligkeit ohne Filter. Zusammen sind es wieder 100 %.`,
      zh: `**距离：** tan 6.2° ≈ 0.109。d = 20 mm 时，s = 20 mm · 0.109 ≈ **2.2 mm**。30 mm 时是 3.3 mm。

**亮度：** 偏振片与 e 方向相差 30°。于是 cos² 30° = 0.75，sin² 30° = 0.25：e 像的亮度是没有偏振片时的 **75 %**，o 像是 **25 %**。两者相加仍是 100 %。`,
      en: `**Distance:** tan 6.2° ≈ 0.109. For d = 20 mm, s = 20 mm · 0.109 ≈ **2.2 mm**. At 30 mm it is 3.3 mm.

**Brightness:** The filter is 30° off the e direction. Then cos² 30° = 0.75 and sin² 30° = 0.25: the e-image has **75 %**, the o-image **25 %** of the brightness without the filter. Together they are 100 % again.`
    },
    deeper: {
      de: 'Warum ergeben die beiden Anteile zusammen immer 100 %? Weil cos² α + sin² α = 1 ist: Der Filter teilt das Licht nicht, er sortiert die Energie nur nach der Schwingungsrichtung. Das ist auch der Grund, warum unpolarisiertes Licht hinter einem Filter genau halb so hell ist.',
      zh: '为什么两部分加起来总是 100 %？因为 cos² α + sin² α = 1：偏振片并不分割光，只是按振动方向把能量分类。这也是为什么非偏振光通过偏振片后恰好变为一半亮度。',
      en: 'Why do the two parts always add up to 100 %? Because cos² α + sin² α = 1: the filter does not divide the light, it only sorts the energy by the direction of vibration. This is also why unpolarised light is exactly half as bright behind a filter.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kristall teilt das Licht einfach in zwei Hälften, die gleich sind.“', zh: '“晶体只是把光分成相同的两半。”', en: '"The crystal simply splits the light into two identical halves."' },
      fix: {
        de: 'Die beiden Strahlen sind verschieden: Sie haben senkrecht zueinander stehende Polarisationen und verschiedene Brechzahlen, und nur der o-Strahl folgt dem gewöhnlichen Brechungsgesetz. Der Filter beweist das: Er löscht je nach Stellung das eine oder das andere Bild.',
        zh: '两束光并不相同：它们的偏振方向互相垂直，折射率也不同，而且只有 o 光遵循普通的折射定律。偏振片证明了这一点：它按位置的不同，消去其中一个像或另一个像。',
        en: 'The two rays are different: their polarisations are at right angles, their refractive indices differ, and only the o-ray obeys the ordinary law of refraction. The filter proves it: depending on its position it extinguishes one image or the other.'
      }
    },
    {
      claim: { de: '„Wenn ich den Kristall drehe, drehen sich beide Bilder mit.“', zh: '“转动晶体时，两个像都跟着转。”', en: '"When I rotate the crystal, both images rotate with it."' },
      fix: {
        de: 'Nur das e-Bild wandert. Das o-Bild bleibt über dem Punkt stehen, weil der o-Strahl bei senkrechtem Einfall nicht abgelenkt wird. Daran erkennst du ihn.',
        zh: '只有 e 像在移动。o 像留在黑点正上方不动，因为 o 光垂直入射时不会偏折。你就是这样认出它的。',
        en: 'Only the e-image moves. The o-image stays above the dot, because the o-ray is not deflected at perpendicular incidence. That is how you recognise it.'
      }
    },
    {
      claim: { de: '„Der Polarisationsfilter macht das Licht erst doppelt.“', zh: '“是偏振片先把光变成了两份。”', en: '"The polarising filter is what makes the light double."' },
      fix: {
        de: 'Die Aufspaltung geschieht im Kristall, auch ohne Filter siehst du zwei Bilder. Der Filter wählt nur aus, welcher Anteil durchkommt.',
        zh: '分成两束是在晶体中发生的，没有偏振片你也能看到两个像。偏振片只是选择哪一部分通过。',
        en: 'The splitting happens in the crystal; you see two images even without a filter. The filter only selects which part gets through.'
      }
    },
    {
      claim: { de: '„Ein dickerer Kristall trennt die Bilder gleich weit, er macht sie nur dunkler.“', zh: '“更厚的晶体并不改变两个像的距离，只是让它们更暗。”', en: '"A thicker crystal separates the images by the same amount, it only makes them darker."' },
      fix: {
        de: 'Die Strecke s ist d · tan 6,2°: Doppelte Dicke bedeutet doppelten Abstand. Dunkler werden die Bilder dadurch nicht, ein klarer Kristall schluckt kaum Licht.',
        zh: '距离 s = d · tan 6.2°：厚度加倍，距离也加倍。像并不会因此变暗，透明的晶体几乎不吸收光。',
        en: 'The distance s is d · tan 6.2°: double the thickness means double the distance. The images do not get darker because of it; a clear crystal absorbs hardly any light.'
      }
    }
  ],
  life: {
    de: `**Mineralogie:** Der Name „Doppelspat“ für klare Kalkspat-Kristalle kommt von dem Effekt aus diesem Experiment. Ein Stück auf einer Schrift zeigt jeden Buchstaben doppelt.

**Optische Geräte:** Aus Kalkspat werden Polarisationsprismen gefertigt, die aus unpolarisiertem Licht gezielt einen der beiden Strahlen heraussortieren. Verzögerungsplatten nutzen den Unterschied der Brechzahlen, um die Polarisation von Licht zu verändern.

**Anzeigen:** In einer Flüssigkristallanzeige drehen langgestreckte, doppelbrechende Moleküle die Polarisation des Lichts zwischen zwei Filtern. So wird ein Bildpunkt hell oder dunkel.

**Spannungsoptik:** Auch Kunststoff oder Glas wird doppelbrechend, wenn es unter mechanischer Spannung steht. Zwischen zwei Filtern zeigen sich dann farbige Muster – so macht man Spannungen sichtbar.

Im nächsten Experiment geht es um Luftspiegelungen: Auch dort wird Licht gebrochen, aber durch Luftschichten mit verschiedener Dichte.`,
    zh: `**矿物学：** 透明方解石晶体被称为“双晶石”，名字来自本实验中的效应。把它放在文字上，每个字母都显示为两个。

**光学仪器：** 方解石可制成偏振棱镜，从非偏振光中有选择地分出两束光中的一束。波片利用两个折射率的差别来改变光的偏振状态。

**显示器：** 在液晶显示器中，细长的双折射分子在两块偏振片之间使光的偏振方向旋转。像素因此变亮或变暗。

**光弹性：** 塑料或玻璃在受到机械应力时也会变成双折射。在两块偏振片之间会出现彩色图案——人们用这种办法使应力可见。

下一个实验讲蜃景：那里光同样被折射，不过是由密度不同的空气层造成的。`,
    en: `**Mineralogy:** the name "double spar" for clear calcite crystals comes from the effect in this experiment. A piece lying on writing shows every letter twice.

**Optical instruments:** polarising prisms are made of calcite; they sort out one of the two rays from unpolarised light. Wave plates use the difference between the two refractive indices to change the polarisation of light.

**Displays:** in a liquid crystal display, elongated, birefringent molecules rotate the polarisation of the light between two filters. That makes a pixel bright or dark.

**Stress optics:** plastic or glass also becomes birefringent when it is under mechanical stress. Between two filters coloured patterns then appear – this is how stresses are made visible.

The next experiment is about Mirages: there too light is bent, but by layers of air of different density.`
  },
  quiz: [
    {
      q: { de: 'Ein Kalkspat der Dicke 15 mm trennt die Bilder um 1,6 mm. Wie weit sind sie bei 30 mm Dicke (gleicher Kristall, gleicher Winkel 6,2°)?', zh: '15 mm 厚的方解石使两个像相距 1.6 mm。厚度为 30 mm 时（同样的晶体，同样的 6.2° 角）它们相距多远？', en: 'A calcite crystal 15 mm thick separates the images by 1.6 mm. How far apart are they at 30 mm thickness (same crystal, same angle of 6.2°)?' },
      options: [
        { de: '3,3 mm', zh: '3.3 mm', en: '3.3 mm' },
        { de: '1,6 mm', zh: '1.6 mm', en: '1.6 mm' },
        { de: '6,5 mm', zh: '6.5 mm', en: '6.5 mm' }
      ],
      answer: 0,
      explain: { de: 'Der Abstand ist proportional zur Dicke: doppelte Dicke, doppelter Abstand. Genauer: 30 mm · 0,109 ≈ 3,3 mm. 6,5 mm wäre das Vierfache.', zh: '距离与厚度成正比：厚度加倍，距离加倍。更精确地：30 mm · 0.109 ≈ 3.3 mm。6.5 mm 是四倍。', en: 'The distance is proportional to the thickness: double the thickness, double the distance. More precisely: 30 mm · 0.109 ≈ 3.3 mm. 6.5 mm would be four times.' }
    },
    {
      q: { de: 'Der Filter steht so, dass sein Durchlass genau senkrecht zur Verbindungslinie der Bilder liegt (90° zur e-Richtung). Was siehst du?', zh: '偏振片的透振方向恰好垂直于两个像的连线（与 e 方向成 90°）。你看到什么？', en: 'The filter is set so that its transmission axis is exactly perpendicular to the line joining the images (90° to the e direction). What do you see?' },
      options: [
        { de: 'Nur das o-Bild.', zh: '只有 o 像。', en: 'Only the o-image.' },
        { de: 'Nur das e-Bild.', zh: '只有 e 像。', en: 'Only the e-image.' },
        { de: 'Beide Bilder gleich hell.', zh: '两个像一样亮。', en: 'Both images equally bright.' }
      ],
      answer: 0,
      explain: { de: 'Das e-Licht schwingt längs der Verbindungslinie, es wird gesperrt: cos² 90° = 0. Das o-Licht schwingt senkrecht dazu und kommt voll durch: sin² 90° = 1.', zh: 'e 光沿连线方向振动，被挡住：cos² 90° = 0。o 光垂直于它振动，完全通过：sin² 90° = 1。', en: 'The e-light vibrates along the line joining the images and is blocked: cos² 90° = 0. The o-light vibrates perpendicular to it and passes fully: sin² 90° = 1.' }
    },
    {
      q: { de: 'Ein Lichtstrahl trifft senkrecht auf die Oberseite des Kalkspats. Welche Aussage über die beiden Strahlen im Kristall stimmt?', zh: '一束光垂直射到方解石的上表面。关于晶体中的两束光，哪个说法正确？', en: 'A ray of light hits the top face of the calcite perpendicularly. Which statement about the two rays in the crystal is correct?' },
      options: [
        { de: 'Der o-Strahl geht geradeaus, der e-Strahl läuft unter 6,2° schräg.', zh: 'o 光直线前进，e 光以 6.2° 斜着传播。', en: 'The o-ray goes straight on, the e-ray runs at a slant of 6.2°.' },
        { de: 'Beide laufen geradeaus, nur mit verschiedener Geschwindigkeit.', zh: '两束光都直线前进，只是速度不同。', en: 'Both go straight on, only at different speeds.' },
        { de: 'Beide laufen unter 6,2° schräg, in entgegengesetzte Richtungen.', zh: '两束光都以 6.2° 斜着传播，方向相反。', en: 'Both run at a slant of 6.2°, in opposite directions.' }
      ],
      answer: 0,
      explain: { de: 'Nur der o-Strahl folgt dem gewöhnlichen Brechungsgesetz und geht bei senkrechtem Einfall geradeaus. Der e-Strahl wird auch dann abgelenkt.', zh: '只有 o 光遵循普通折射定律，垂直入射时直线前进。e 光即使这样也会偏折。', en: 'Only the o-ray follows the ordinary law of refraction and goes straight on at perpendicular incidence. The e-ray is deflected even then.' }
    }
  ],
  ledger: [
    { v: 6.2, calc: () => 6.2, note: 'walk-off angle in degrees (sim WALK)' },
    { v: 1.658, calc: () => 1.658, note: 'n_o' },
    { v: 1.486, calc: () => 1.486, note: 'n_e smallest value' },
    { v: 60, calc: () => 100 / 1.658, approx: true, note: 'speed of o-ray in % of c' },
    { v: 67, calc: () => 100 / 1.486, approx: true, note: 'speed of e-ray in % of c' },
    { v: 1.1, calc: () => 10 * Math.tan(6.2 * Math.PI / 180), note: 'distance at d = 10 mm (1 decimal)' },
    { v: 2.2, calc: () => 20 * Math.tan(6.2 * Math.PI / 180), note: 'distance at d = 20 mm' },
    { v: 3.3, calc: () => 30 * Math.tan(6.2 * Math.PI / 180), note: 'distance at d = 30 mm' },
    { v: 1.6, calc: () => 15 * Math.tan(6.2 * Math.PI / 180), note: 'quiz 1: distance at 15 mm' },
    { v: 6.5, calc: () => 60 * Math.tan(6.2 * Math.PI / 180), note: 'quiz 1 wrong option: 60 mm would give 6.5 (four times 15 mm)' },
    { v: 0.109, calc: () => Math.tan(6.2 * Math.PI / 180), note: 'tan 6.2°' },
    { v: 50, calc: () => 100 * Math.cos(45 * Math.PI / 180) ** 2, note: 'brightness at 45° in %' },
    { v: 75, calc: () => 100 * Math.cos(30 * Math.PI / 180) ** 2, note: 'e-image at 30° off, %' },
    { v: 25, calc: () => 100 * Math.sin(30 * Math.PI / 180) ** 2, note: 'o-image at 30° off, %' },
    { v: 0.75, calc: () => Math.cos(30 * Math.PI / 180) ** 2, note: 'cos² 30°' },
    { v: 0.25, calc: () => Math.sin(30 * Math.PI / 180) ** 2, note: 'sin² 30°' },
  ]
});
