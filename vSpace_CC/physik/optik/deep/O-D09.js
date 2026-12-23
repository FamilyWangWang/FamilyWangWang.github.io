/* O-D09 · Wissen: Beugung an der Kreisblende und Auflösungsvermögen / 圆孔衍射与分辨本领 / Diffraction at a circular aperture and resolving power */
Lab.deep({
  id: 'O-D09',
  lead: {
    de: 'Eine runde Öffnung bildet einen Lichtpunkt nie als Punkt ab, sondern als [[beugung|Beugungsscheibchen]] mit dunklen Ringen. Der erste dunkle Ring liegt bei **sin α ≈ 1,22 · λ/D**. Zwei Lichtpunkte lassen sich nach Rayleigh nur dann getrennt erkennen, wenn ihre Scheibchen nicht zu stark überlappen – das begrenzt das [[aufloesungsvermoegen]] jedes Fernrohrs, Mikroskops und Auges.',
    zh: '圆孔不会把一个光点成像为点，而是成像为带暗环的[[beugung|衍射斑]]。第一暗环在 **sin α ≈ 1.22 · λ/D** 处。按瑞利判据，只有当两个衍射斑重叠不太严重时，才能把两个光点分辨开——这限制了每一台望远镜、显微镜和眼睛的[[aufloesungsvermoegen]]。',
    en: 'A round opening never images a point of light as a point, but as a [[beugung|diffraction disc]] with dark rings. The first dark ring lies at **sin α ≈ 1.22 · λ/D**. According to Rayleigh, two points of light can only be told apart if their discs do not overlap too strongly – this limits the [[aufloesungsvermoegen]] of every telescope, microscope and eye.'
  },
  seen: {
    de: `Im Labor fiel Licht durch eine runde Öffnung mit dem Durchmesser D auf einen Schirm in L = 1 m Entfernung. Der „Berg“ im Bild zeigt die Intensität: in der Mitte das helle Scheibchen, darum schwache Ringe. Du hast zuerst die Öffnung verändert (Wellenlänge 550 nm):

<table><tr><th>Öffnung D</th><th>Radius r₁ des ersten dunklen Rings</th></tr><tr><td>0,2 mm</td><td>3,36 mm</td></tr><tr><td>0,5 mm</td><td>1,34 mm</td></tr><tr><td>1,0 mm</td><td>0,67 mm</td></tr></table>

Das Loch fünfmal kleiner, das Scheibchen fünfmal größer: r₁ ist umgekehrt proportional zu D. Die Vorhersage „Es wird größer“ war also richtig.

Dann kamen zwei Lichtpunkte, die auf dem Schirm den Abstand a haben (D = 0,5 mm, 550 nm, also r₁ = 1,34 mm). Jeder erzeugt sein eigenes Scheibchen; weil die beiden Lichtpunkte unabhängig voneinander leuchten, addieren sich die Intensitäten. Du hast a verkleinert:

- Bei a = 1,4 mm ≥ r₁ sind beide Maxima noch zu erkennen; in der Mitte sinkt die Intensität auf etwa 67 % des Maximums (so zeigt es das Labor).
- Bei a = 1,3 mm < r₁ meldet das Labor „nicht getrennt“: Die Einsenkung ist nur noch flach (etwa 79 %), die beiden Scheibchen verschmelzen fast zu einem länglichen Fleck.

Zuletzt hast du für a = 1,0 mm getrennte Bilder erzwungen: mit D = 0,7 mm (r₁ = 0,96 mm) oder mit blauem Licht und D = 0,6 mm (r₁ = 0,92 mm) gilt r₁ ≤ a.`,
    zh: `实验中，光通过直径为 D 的圆孔，照到 L = 1 m 远的屏上。三维图中的“山峰”表示光强：中央是明亮的衍射斑，周围是暗淡的圆环。你先改变了开口（波长 550 nm）：

<table><tr><th>开口 D</th><th>第一暗环半径 r₁</th></tr><tr><td>0.2 mm</td><td>3.36 mm</td></tr><tr><td>0.5 mm</td><td>1.34 mm</td></tr><tr><td>1.0 mm</td><td>0.67 mm</td></tr></table>

孔小五倍，衍射斑大五倍：r₁ 与 D 成反比。所以“变大”的预测是对的。

接着出现两个光点，它们在屏上的间距为 a（D = 0.5 mm，550 nm，即 r₁ = 1.34 mm）。每个光点产生自己的衍射斑；两个光点相互独立发光，所以光强直接相加。你把 a 逐步减小：

- a = 1.4 mm ≥ r₁ 时，两个极大仍能看出；中间的光强降到极大值的约 67 %（实验中的显示值）。
- a = 1.3 mm < r₁ 时，实验显示“不能分辨”：凹陷只剩很浅（约 79 %），两个衍射斑几乎融合成一个长条形的光斑。

最后你要让 a = 1.0 mm 的两个像可分辨：用 D = 0.7 mm（r₁ = 0.96 mm），或用蓝光和 D = 0.6 mm（r₁ = 0.92 mm），都满足 r₁ ≤ a。`,
    en: `In the lab, light passed through a round opening of diameter D onto a screen L = 1 m away. The "mountain" in the picture shows the intensity: the bright disc in the middle, faint rings around it. First you changed the opening (wavelength 550 nm):

<table><tr><th>opening D</th><th>radius r₁ of the first dark ring</th></tr><tr><td>0.2 mm</td><td>3.36 mm</td></tr><tr><td>0.5 mm</td><td>1.34 mm</td></tr><tr><td>1.0 mm</td><td>0.67 mm</td></tr></table>

A hole five times smaller, a disc five times bigger: r₁ is inversely proportional to D. So the prediction "It gets bigger" was right.

Then came two points of light whose images on the screen are a apart (D = 0.5 mm, 550 nm, so r₁ = 1.34 mm). Each makes its own disc; since the two points shine independently, the intensities simply add. You reduced a:

- At a = 1.4 mm ≥ r₁ both maxima can still be seen; in the middle the intensity drops to about 67 % of the maximum (as the lab shows).
- At a = 1.3 mm < r₁ the lab says "not resolved": the dip is only shallow (about 79 %), and the two discs almost merge into one elongated spot.

Finally you made images with a = 1.0 mm resolvable: with D = 0.7 mm (r₁ = 0.96 mm), or with blue light and D = 0.6 mm (r₁ = 0.92 mm), r₁ ≤ a holds.`
  },
  why: {
    de: `Nach dem Prinzip von Huygens sendet jeder Punkt der Öffnung eine Elementarwelle aus. Auf dem Schirm überlagern sich alle diese Wellen mit unterschiedlichem [[gangunterschied]]; wo sie sich auslöschen, entsteht ein dunkler Ring, wo sie sich verstärken, ein heller. Das ist [[beugung]] mit [[interferenz]]. Ein Spalt gibt Streifen, eine runde Öffnung gibt Ringe. Die genaue Rechnung ergibt für die Intensität eine Besselfunktion, und der erste dunkle Ring liegt bei 1,22 · λ/D statt bei λ/D wie beim Spalt – der Faktor kommt aus der Kreisgeometrie.

Wichtig ist die Verhältnisgröße λ/D: Ist die Öffnung viel größer als die Wellenlänge, ist das Scheibchen winzig und das Bild fast ein Punkt. Wird D kleiner oder λ größer, wird das Scheibchen größer. Deshalb hast du bei kleinerem Loch ein größeres Scheibchen gesehen.

Daraus folgt eine **prinzipielle Grenze**: Selbst ein fehlerfreies Objektiv kann einen Punkt nicht schärfer abbilden als ein Beugungsscheibchen. Zwei Punkte, die so dicht liegen, dass ihre Scheibchen fast aufeinanderfallen, sieht man nicht mehr als zwei.

Lord Rayleigh legte fest, wann man zwei Bilder „gerade noch getrennt“ nennt: wenn das Maximum des einen auf das erste Minimum des anderen fällt, also a = r₁. Dann ist die Intensität in der Mitte zwischen ihnen auf etwa 74 % des Maximums gesunken; diese Einsenkung kann das Auge noch erkennen. Das ist eine Vereinbarung, kein Naturgesetz – mit einem Detektor lässt sich auch eine schwächere Einsenkung nutzen. Bei a = 1,4 mm, etwas größer als r₁, hast du eine tiefere Einsenkung gesehen (67 %): je weiter die Scheibchen auseinanderliegen, desto weniger füllen sie einander auf.`,
    zh: `根据惠更斯原理，开口上的每一点都发出一列子波。在屏上，所有这些波以不同的[[gangunterschied]]叠加；相互抵消处出现暗环，相互加强处出现亮环。这就是[[beugung]]和[[interferenz]]。单缝给出条纹，圆孔给出圆环。精确计算表明光强由贝塞尔函数描述，第一暗环在 1.22 · λ/D 处，而不是像单缝那样在 λ/D 处——这个系数来自圆形几何。

关键的是比值 λ/D：开口比波长大得多时，衍射斑很小，像几乎是一个点。D 变小或 λ 变大，衍射斑就变大。所以孔变小时你看到衍射斑变大。

由此得到一条**原则性的极限**：即使是毫无缺陷的物镜，也不可能把一个点成像得比衍射斑更清晰。两个点靠得太近、它们的衍射斑几乎重合时，我们就看不出是两个点了。

瑞利规定了什么时候算“恰好能分辨”：一个像的极大落在另一个像的第一极小上，即 a = r₁。这时两者中间的光强降到约 74 %；眼睛还能察觉这样的凹陷。这是一种约定，而非自然定律——用探测器时，更浅的凹陷也能利用。在 a = 1.4 mm 时，你看到的凹陷比恰好 a = r₁ 时更深（67 %，而不是 74 %）：两个衍射斑离得越远，相互填补得越少。`,
    en: `By Huygens' principle every point of the opening sends out an elementary wave. On the screen all these waves overlap with different [[gangunterschied|path difference]]; where they cancel there is a dark ring, where they reinforce a bright one. That is [[beugung]] with [[interferenz]]. A slit gives fringes, a round opening gives rings. The exact calculation gives a Bessel function for the intensity, and the first dark ring lies at 1.22 · λ/D instead of λ/D as for a slit – the factor comes from the circular geometry.

What matters is the ratio λ/D: if the opening is much larger than the wavelength, the disc is tiny and the image is almost a point. If D gets smaller or λ larger, the disc gets bigger. That is why you saw a bigger disc with a smaller hole.

This gives a **fundamental limit**: even a flawless lens cannot image a point more sharply than a diffraction disc. Two points so close that their discs almost coincide are no longer seen as two.

Lord Rayleigh fixed when two images count as "just resolved": when the maximum of one falls on the first minimum of the other, i.e. a = r₁. Then the intensity midway between them has dropped to about 74 %; the eye can still notice this dip. This is a convention, not a law of nature – with a detector, a shallower dip can be used too. At a = 1.4 mm a little above r₁, you saw a deeper dip (67 %) than exactly at a = r₁ (74 %): the further apart the discs, the less they fill each other in.`
  },
  formula: {
    intro: {
      de: 'Für kleine Winkel (sin α ≈ α, im Bogenmaß) gilt für den ersten dunklen Ring einer Kreisöffnung und damit für den kleinsten auflösbaren Winkel nach Rayleigh:',
      zh: '对小角度（sin α ≈ α，弧度制），圆孔第一暗环的角度，也就是按瑞利判据的最小可分辨角，为：',
      en: 'For small angles (sin α ≈ α, in radians) the first dark ring of a circular opening, and with it the smallest resolvable angle according to Rayleigh, is:'
    },
    eq: 'α_min ≈ 1,22 · λ / D      und auf dem Schirm      r₁ = 1,22 · λ · L / D',
    read: {
      de: 'Der kleinste trennbare Winkel ist 1,22 mal Wellenlänge durch Öffnungsdurchmesser; auf einem Schirm im Abstand L ist der Radius des ersten dunklen Rings r₁ = α_min · L.',
      zh: '最小可分辨角等于 1.22 乘以波长除以开口直径；在距离 L 处的屏上，第一暗环半径 r₁ = α_min · L。',
      en: 'the smallest resolvable angle is 1.22 times wavelength divided by opening diameter; on a screen at distance L the radius of the first dark ring is r₁ = α_min · L.'
    },
    symbols: [
      ['α_min', { de: 'kleinster trennbarer Winkel in rad (Bogenmaß)', zh: '最小可分辨角，单位 rad（弧度）', en: 'smallest resolvable angle in rad' }],
      ['λ', { de: 'Wellenlänge des Lichts in m (hier in nm: 1 nm = 10⁻⁹ m)', zh: '光的波长，单位 m（这里用 nm：1 nm = 10⁻⁹ m）', en: 'wavelength of the light in m (here in nm: 1 nm = 10⁻⁹ m)' }],
      ['D', { de: 'Durchmesser der kreisförmigen Öffnung in m (hier in mm)', zh: '圆形开口的直径，单位 m（这里用 mm）', en: 'diameter of the circular opening in m (here in mm)' }],
      ['L', { de: 'Abstand Öffnung – Schirm in m (im Labor L = 1 m)', zh: '开口到屏的距离，单位 m（实验中 L = 1 m）', en: 'distance opening – screen in m (in the lab L = 1 m)' }],
      ['r₁', { de: 'Radius des ersten dunklen Rings auf dem Schirm in m (hier in mm)', zh: '屏上第一暗环的半径，单位 m（这里用 mm）', en: 'radius of the first dark ring on the screen in m (here in mm)' }]
    ],
    example: {
      de: `Labor: D = 0,5 mm = 5 · 10⁻⁴ m, λ = 550 nm = 5,5 · 10⁻⁷ m, L = 1 m:

α_min = 1,22 · 5,5 · 10⁻⁷ m / (5 · 10⁻⁴ m) = 1,34 · 10⁻³ und damit r₁ = 1,34 · 10⁻³ · 1 m = **1,34 mm**.

Ein Auge mit einer Pupille von 3 mm Durchmesser, Licht 550 nm, ideales beugungsbegrenztes System:

α_min = 1,22 · 5,5 · 10⁻⁷ m / (3 · 10⁻³ m) = 2,2 · 10⁻⁴ rad. Zwei Punkte in 100 m Entfernung müssen dann mindestens 2,2 · 10⁻⁴ · 100 m = **2,2 cm** auseinanderliegen.

Ein Fernrohr mit Spiegeldurchmesser D = 10 cm, ebenfalls 550 nm und ohne Luftunruhe: α_min = 1,22 · 5,5 · 10⁻⁷ m / 0,1 m = 6,7 · 10⁻⁶ rad. Mit D = 1 m wäre der Winkel zehnmal kleiner, 6,7 · 10⁻⁷ rad.`,
      zh: `实验：D = 0.5 mm = 5 · 10⁻⁴ m，λ = 550 nm = 5.5 · 10⁻⁷ m，L = 1 m：

α_min = 1.22 · 5.5 · 10⁻⁷ m / (5 · 10⁻⁴ m) = 1.34 · 10⁻³，所以 r₁ = 1.34 · 10⁻³ · 1 m = **1.34 mm**。

瞳孔直径 3 mm 的眼睛，光 550 nm，理想的衍射极限系统：

α_min = 1.22 · 5.5 · 10⁻⁷ m / (3 · 10⁻³ m) = 2.2 · 10⁻⁴ rad。100 m 远处的两个点至少要相距 2.2 · 10⁻⁴ · 100 m = **2.2 cm**。

反射镜直径 D = 10 cm 的望远镜，同样 550 nm，不考虑大气扰动：α_min = 1.22 · 5.5 · 10⁻⁷ m / 0.1 m = 6.7 · 10⁻⁶ rad。若 D = 1 m，角度小十倍，为 6.7 · 10⁻⁷ rad。`,
      en: `Lab: D = 0.5 mm = 5 · 10⁻⁴ m, λ = 550 nm = 5.5 · 10⁻⁷ m, L = 1 m:

α_min = 1.22 · 5.5 · 10⁻⁷ m / (5 · 10⁻⁴ m) = 1.34 · 10⁻³, and so r₁ = 1.34 · 10⁻³ · 1 m = **1.34 mm**.

An eye with a pupil of 3 mm diameter, light 550 nm, ideal diffraction-limited system:

α_min = 1.22 · 5.5 · 10⁻⁷ m / (3 · 10⁻³ m) = 2.2 · 10⁻⁴ rad. Two points 100 m away must then be at least 2.2 · 10⁻⁴ · 100 m = **2.2 cm** apart.

A telescope with a mirror diameter D = 10 cm, also 550 nm and without air turbulence: α_min = 1.22 · 5.5 · 10⁻⁷ m / 0.1 m = 6.7 · 10⁻⁶ rad. With D = 1 m the angle would be ten times smaller, 6.7 · 10⁻⁷ rad.`
    },
    deeper: {
      de: 'Die Intensität einer Kreisöffnung ist I = I₀ · (2 · J₁(x) / x)² mit x = π · D · sin α / λ, wobei J₁ die Besselfunktion erster Art, erster Ordnung ist. Ihre erste Nullstelle liegt bei x = 3,83; daraus folgt sin α = 3,83 · λ / (π · D) = 1,22 · λ / D.',
      zh: '圆孔的光强为 I = I₀ · (2 · J₁(x) / x)²，其中 x = π · D · sin α / λ，J₁ 是一阶第一类贝塞尔函数。它的第一个零点在 x = 3.83；由此得 sin α = 3.83 · λ / (π · D) = 1.22 · λ / D。',
      en: 'The intensity of a circular opening is I = I₀ · (2 · J₁(x) / x)² with x = π · D · sin α / λ, where J₁ is the Bessel function of the first kind and first order. Its first zero is at x = 3.83; this gives sin α = 3.83 · λ / (π · D) = 1.22 · λ / D.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein größeres Loch gibt ein größeres Beugungsscheibchen.“', zh: '“孔越大，衍射斑越大。”', en: '"A bigger hole gives a bigger diffraction disc."' },
      fix: {
        de: 'Es ist umgekehrt: r₁ = 1,22 · λ · L / D, D steht im Nenner. Bei D = 0,2 mm ist r₁ = 3,36 mm, bei D = 1,0 mm nur 0,67 mm. Je kleiner die Öffnung, desto stärker die Beugung.',
        zh: '恰恰相反：r₁ = 1.22 · λ · L / D，D 在分母上。D = 0.2 mm 时 r₁ = 3.36 mm，D = 1.0 mm 时只有 0.67 mm。开口越小，衍射越强。',
        en: 'It is the other way round: r₁ = 1.22 · λ · L / D, with D in the denominator. At D = 0.2 mm r₁ = 3.36 mm, at D = 1.0 mm only 0.67 mm. The smaller the opening, the stronger the diffraction.'
      }
    },
    {
      claim: { de: '„Mit einer guten Linse und genug Vergrößerung sieht man jedes Detail.“', zh: '“只要镜头够好、放大倍数够高，就能看清每个细节。”', en: '"With a good lens and enough magnification you can see every detail."' },
      fix: {
        de: 'Die Beugung setzt eine Grenze, die auch ein perfektes Objektiv nicht überwindet. Weiteres Vergrößern macht nur das Beugungsscheibchen größer, es zeigt keine neuen Details. Nur größeres D oder kleineres λ hilft.',
        zh: '衍射设定了一个即使完美的物镜也无法越过的极限。继续放大只会让衍射斑变大，不会出现新的细节。只有增大 D 或减小 λ 才有用。',
        en: 'Diffraction sets a limit that even a perfect lens cannot overcome. Magnifying further only makes the diffraction disc bigger and shows no new detail. Only a larger D or a smaller λ helps.'
      }
    },
    {
      claim: { de: '„Das Rayleigh-Kriterium besagt: Bei kleinerem Abstand ist nichts mehr zu erkennen.“', zh: '“瑞利判据说：间距再小就完全看不出来了。”', en: '"The Rayleigh criterion says: below that separation nothing can be seen."' },
      fix: {
        de: 'Der Übergang ist fließend. Rayleigh legt nur eine Konvention fest (a = r₁, Einsenkung auf etwa 74 %). Bei a = 1,3 mm < r₁ = 1,34 mm gibt es noch eine flache Einsenkung (etwa 79 %); erst bei deutlich kleinerem a verschwindet sie ganz.',
        zh: '过渡是连续的。瑞利只规定了一种约定（a = r₁，凹陷到约 74 %）。a = 1.3 mm < r₁ = 1.34 mm 时仍有一个很浅的凹陷（约 79 %）；a 小得多时凹陷才完全消失。',
        en: 'The transition is gradual. Rayleigh only fixes a convention (a = r₁, dip to about 74 %). At a = 1.3 mm < r₁ = 1.34 mm there is still a shallow dip (about 79 %); only for much smaller a does it vanish completely.'
      }
    },
    {
      claim: { de: '„Rotes Licht löst feiner auf als blaues.“', zh: '“红光的分辨能力比蓝光更精细。”', en: '"Red light resolves more finely than blue."' },
      fix: {
        de: 'Der kleinste Winkel ist proportional zu λ. Blau (450 nm) hat die kleinere Wellenlänge als Rot (650 nm), also ein kleineres Scheibchen und eine feinere Auflösung – bei sonst gleichem D.',
        zh: '最小角与 λ 成正比。蓝光（450 nm）的波长比红光（650 nm）短，所以衍射斑更小、分辨更精细——前提是 D 相同。',
        en: 'The smallest angle is proportional to λ. Blue (450 nm) has a smaller wavelength than red (650 nm), so a smaller disc and finer resolution – for the same D.'
      }
    }
  ],
  life: {
    de: `**Fernrohre:** Große Spiegel bündeln nicht nur mehr Licht, sie lösen auch feiner auf, denn α_min ist proportional zu 1/D. Allerdings stört bei erdgebundenen Teleskopen die Luftunruhe; der Beugungswert gilt für ein ideales System.

**Auge und Kamera:** Bei kleiner Blende wird jedes Bild durch Beugung unschärfer, weil das Beugungsscheibchen wächst. Das Auge ist bei hellem Licht mit enger Pupille (etwa 2 bis 3 mm) fast beugungsbegrenzt; tatsächlich löst es etwa 1′ ≈ 2,9 · 10⁻⁴ rad auf, wegen der Netzhautzapfen und der Linsenfehler etwas schlechter als die Beugungsgrenze 2,2 · 10⁻⁴ rad.

**Mikroskope:** Hier begrenzt die Wellenlänge die Auflösung. Mit kürzerer Wellenlänge sieht man feinere Strukturen; deshalb nutzt man ultraviolettes Licht oder Elektronen, deren Wellenlänge viel kürzer ist.

**CD, DVD und Blu-ray:** Die Daten werden mit einem Laser gelesen, der auf einen kleinen Fleck fokussiert wird. Dessen Mindestgröße legt die Beugung fest; Blu-ray nutzt blauviolettes Licht (405 nm) und, zusammen mit einer stärker fokussierenden Linse, fasst deshalb mehr Daten als die DVD mit rotem Licht (650 nm).

Dass Röntgenstrahlen eine noch viel kürzere Wellenlänge haben und an Kristallen reflektiert werden, ist das Thema der nächsten Lektion: Bragg-Reflexion: Röntgenstrahlen am Kristall.`,
    zh: `**望远镜：** 大口径反射镜不仅聚集更多的光，还能分辨得更精细，因为 α_min 与 1/D 成正比。不过地面望远镜还受大气扰动的影响；这里的衍射值适用于理想系统。

**眼睛和相机：** 光圈很小时，衍射斑变大，每张图像都因衍射而变模糊。强光下瞳孔收缩（约 2 到 3 mm）的眼睛几乎受衍射限制；实际上眼睛的分辨角约为 1′ ≈ 2.9 · 10⁻⁴ rad，由于视网膜视锥细胞和晶状体的缺陷，比衍射极限 2.2 · 10⁻⁴ rad 略差。

**显微镜：** 这里是波长限制了分辨率。波长越短，能看到的结构越精细；所以人们使用紫外光或波长短得多的电子。

**CD、DVD 和蓝光碟：** 数据由聚焦成小光斑的激光读取，光斑的最小尺寸由衍射决定；蓝光碟使用蓝紫光（405 nm），并配合聚焦更强的透镜，因此比使用红光（650 nm）的 DVD 容量更大。

X 射线的波长还要短得多，并且会在晶体上发生反射，这就是下一课的主题：布拉格反射：晶体上的 X 射线。`,
    en: `**Telescopes:** Large mirrors do not just collect more light, they also resolve more finely, because α_min is proportional to 1/D. For ground-based telescopes, however, air turbulence interferes; the diffraction value holds for an ideal system.

**Eye and camera:** With a small aperture every picture becomes less sharp through diffraction, because the diffraction disc grows. The eye with a narrow pupil (about 2 to 3 mm) in bright light is nearly diffraction-limited; in fact it resolves about 1′ ≈ 2.9 · 10⁻⁴ rad, a little worse than the diffraction limit 2.2 · 10⁻⁴ rad because of the retinal cones and lens flaws.

**Microscopes:** Here the wavelength limits the resolution. With a shorter wavelength finer structures can be seen; that is why ultraviolet light or electrons, whose wavelength is much shorter, are used.

**CD, DVD and Blu-ray:** The data are read with a laser focused to a small spot. Diffraction fixes the minimum size of that spot; Blu-ray uses blue-violet light (405 nm) and, together with a more strongly focusing lens, therefore holds more data than the DVD with red light (650 nm).

X-rays have a still much shorter wavelength and are reflected at crystals – that is the topic of the next lesson: Bragg reflection: X-rays on a crystal.`
  },
  quiz: [
    {
      q: { de: 'Eine Kreisöffnung mit D = 0,25 mm wird mit Licht der Wellenlänge 550 nm beleuchtet; der Schirm steht L = 1 m dahinter. Wie groß ist der Radius des ersten dunklen Rings?', zh: '直径 D = 0.25 mm 的圆孔被波长 550 nm 的光照射，屏在其后 L = 1 m 处。第一暗环的半径是多少？', en: 'A circular opening with D = 0.25 mm is lit with light of wavelength 550 nm; the screen is L = 1 m behind it. What is the radius of the first dark ring?' },
      options: [
        { de: '2,68 mm', zh: '2.68 mm', en: '2.68 mm' },
        { de: '1,34 mm', zh: '1.34 mm', en: '1.34 mm' },
        { de: '5,37 mm', zh: '5.37 mm', en: '5.37 mm' },
        { de: '0,27 mm', zh: '0.27 mm', en: '0.27 mm' }
      ],
      answer: 0,
      explain: { de: 'r₁ = 1,22 · 5,5 · 10⁻⁷ m · 1 m / (2,5 · 10⁻⁴ m) = 2,68 · 10⁻³ m. 1,34 mm gehört zu D = 0,5 mm, also dem doppelten Durchmesser.', zh: 'r₁ = 1.22 · 5.5 · 10⁻⁷ m · 1 m / (2.5 · 10⁻⁴ m) = 2.68 · 10⁻³ m。1.34 mm 对应 D = 0.5 mm，即两倍的直径。', en: 'r₁ = 1.22 · 5.5 · 10⁻⁷ m · 1 m / (2.5 · 10⁻⁴ m) = 2.68 · 10⁻³ m. 1.34 mm belongs to D = 0.5 mm, i.e. twice the diameter.' }
    },
    {
      q: { de: 'Zwei Lichtpunkte werden einmal mit blauem Licht (450 nm), einmal mit rotem Licht (650 nm) durch dieselbe Kreisöffnung mit D = 0,5 mm auf einen Schirm in L = 1 m Entfernung abgebildet. Bei welchem Licht liegen die Bilder bei gleichem Abstand a günstiger für die Trennung?', zh: '两个光点通过同一个 D = 0.5 mm 的圆孔，分别用蓝光（450 nm）和红光（650 nm）成像到 L = 1 m 远的屏上。在像的间距 a 相同时，哪种光更有利于把它们分开？', en: 'Two points of light are imaged through the same circular opening with D = 0.5 mm, once with blue light (450 nm), once with red light (650 nm), onto a screen L = 1 m away. For the same separation a of the images, which light is more favourable for resolving them?' },
      options: [
        { de: 'Blau: r₁ = 1,10 mm gegenüber 1,59 mm bei Rot.', zh: '蓝光：r₁ = 1.10 mm，红光为 1.59 mm。', en: 'Blue: r₁ = 1.10 mm compared with 1.59 mm for red.' },
        { de: 'Rot: r₁ = 1,10 mm gegenüber 1,59 mm bei Blau.', zh: '红光：r₁ = 1.10 mm，蓝光为 1.59 mm。', en: 'Red: r₁ = 1.10 mm compared with 1.59 mm for blue.' },
        { de: 'Beide gleich, denn D ist gleich.', zh: '两者相同，因为 D 相同。', en: 'Both equal, because D is the same.' }
      ],
      answer: 0,
      explain: { de: 'r₁ ist proportional zu λ: Blau 1,22 · 450 nm / 0,5 mm = 1,10 mm, Rot 1,22 · 650 nm / 0,5 mm = 1,59 mm. Das kleinere Scheibchen trennt bei kleinerem a.', zh: 'r₁ 与 λ 成正比：蓝光 1.22 · 450 nm / 0.5 mm = 1.10 mm，红光 1.22 · 650 nm / 0.5 mm = 1.59 mm。较小的衍射斑在更小的 a 时就能分开。', en: 'r₁ is proportional to λ: blue 1.22 · 450 nm / 0.5 mm = 1.10 mm, red 1.22 · 650 nm / 0.5 mm = 1.59 mm. The smaller disc resolves at a smaller a.' }
    },
    {
      q: { de: 'Ein ideales, nur durch Beugung begrenztes Fernrohr hat einen Spiegel mit D = 0,2 m und beobachtet Licht von 550 nm. Welchen kleinsten Winkel kann es nach Rayleigh trennen?', zh: '一台理想的、仅受衍射限制的望远镜，反射镜直径 D = 0.2 m，观测波长 550 nm 的光。按瑞利判据，它能分辨的最小角度是多少？', en: 'An ideal telescope limited only by diffraction has a mirror with D = 0.2 m and observes light of 550 nm. What is the smallest angle it can resolve according to Rayleigh?' },
      options: [
        { de: '3,4 · 10⁻⁶ rad', zh: '3.4 · 10⁻⁶ rad', en: '3.4 · 10⁻⁶ rad' },
        { de: '3,4 · 10⁻⁵ rad', zh: '3.4 · 10⁻⁵ rad', en: '3.4 · 10⁻⁵ rad' },
        { de: '3,4 · 10⁻⁷ rad', zh: '3.4 · 10⁻⁷ rad', en: '3.4 · 10⁻⁷ rad' },
        { de: '1,4 · 10⁻⁶ rad', zh: '1.4 · 10⁻⁶ rad', en: '1.4 · 10⁻⁶ rad' }
      ],
      answer: 0,
      explain: { de: 'α_min = 1,22 · 5,5 · 10⁻⁷ m / 0,2 m = 3,4 · 10⁻⁶ rad. Wer den Faktor 1,22 vergisst, erhält 2,8 · 10⁻⁶ rad.', zh: 'α_min = 1.22 · 5.5 · 10⁻⁷ m / 0.2 m = 3.4 · 10⁻⁶ rad。忘记系数 1.22 会得到 2.8 · 10⁻⁶ rad。', en: 'α_min = 1.22 · 5.5 · 10⁻⁷ m / 0.2 m = 3.4 · 10⁻⁶ rad. Forgetting the factor 1.22 gives 2.8 · 10⁻⁶ rad.' }
    }
  ],
  ledger: [
    { v: 3.36, calc: () => 1.22 * 550e-9 / 0.2e-3 * 1e3, note: 'r1 D 0.2 mm, mm' },
    { v: 1.34, calc: () => 1.22 * 550e-9 / 0.5e-3 * 1e3, note: 'r1 D 0.5 mm, mm' },
    { v: 0.67, calc: () => 1.22 * 550e-9 / 1.0e-3 * 1e3, note: 'r1 D 1.0 mm, mm' },
    { v: 0.96, calc: () => 1.22 * 550e-9 / 0.7e-3 * 1e3, note: 'r1 D 0.7 mm, mm' },
    { v: 0.92, calc: () => 1.22 * 450e-9 / 0.6e-3 * 1e3, approx: true, note: 'r1 blue D 0.6 mm, mm' },
    { v: 1.10, calc: () => 1.22 * 450e-9 / 0.5e-3 * 1e3, note: 'r1 blue D 0.5, mm' },
    { v: 1.59, calc: () => 1.22 * 650e-9 / 0.5e-3 * 1e3, note: 'r1 red D 0.5, mm' },
    { v: 2.68, calc: () => 1.22 * 550e-9 / 0.25e-3 * 1e3, note: 'quiz r1 D 0.25, mm' },
    { v: 5.37, calc: () => 1.22 * 550e-9 / 0.125e-3 * 1e3, note: 'quiz wrong option, mm' },
    { v: 0.27, calc: () => 1.22 * 550e-9 / 0.25e-3 * 1e2, approx: true, note: 'quiz wrong option, mm' },
    { v: 1.34e-3, calc: () => 1.22 * 5.5e-7 / 5e-4, note: 'α_min lab, rad' },
    { v: 2.2e-4, calc: () => 1.22 * 5.5e-7 / 3e-3, approx: true, note: 'α_min eye 3 mm, rad' },
    { v: 2.2, calc: () => 1.22 * 5.5e-7 / 3e-3 * 100 * 100, approx: true, note: 'eye, 100 m, cm' },
    { v: 6.7e-6, calc: () => 1.22 * 5.5e-7 / 0.1, approx: true, note: 'α_min D 10 cm, rad' },
    { v: 6.7e-7, calc: () => 1.22 * 5.5e-7 / 1, approx: true, note: 'α_min D 1 m, rad' },
    { v: 3.4e-6, calc: () => 1.22 * 5.5e-7 / 0.2, approx: true, note: 'quiz α_min D 0.2 m, rad' },
    { v: 3.4e-5, calc: () => 1.22 * 5.5e-7 / 0.2 * 10, approx: true, note: 'quiz wrong option, rad' },
    { v: 3.4e-7, calc: () => 1.22 * 5.5e-7 / 0.2 / 10, approx: true, note: 'quiz wrong option, rad' },
    { v: 1.4e-6, calc: () => 1.22 * 5.5e-7 / 0.2 / 2.44, approx: true, note: 'quiz wrong option, rad' },
    { v: 2.8, calc: () => 5.5e-7 / 0.2 * 1e6, approx: true, note: 'quiz without 1.22, 1e-6 rad' },
    { v: 74, calc: () => (()=>{const J1=x=>{let q=0;const n=2000;for(let i=0;i<n;i++){const t=(i+0.5)/n*Math.PI;q+=Math.cos(t-x*Math.sin(t));}return q/n;};const I=(r)=>{const x=Math.PI*0.5e-3*r*1e-3/550e-9;return x<1e-9?1:Math.pow(2*J1(x)/x,2);};return (a)=>2*I(a/2)/(1+I(a))*100;})()(1.22*550e-9/0.5e-3*1e3), approx: true, note: 'Rayleigh dip at a=r1, % (two Airy patterns, as sim)' },
    { v: 67, calc: () => (()=>{const J1=x=>{let q=0;const n=2000;for(let i=0;i<n;i++){const t=(i+0.5)/n*Math.PI;q+=Math.cos(t-x*Math.sin(t));}return q/n;};const I=(r)=>{const x=Math.PI*0.5e-3*r*1e-3/550e-9;return x<1e-9?1:Math.pow(2*J1(x)/x,2);};return (a)=>2*I(a/2)/(1+I(a))*100;})()(1.4), approx: true, note: 'dip at a=1.4 mm, % (sim shows 67)' },
    { v: 79, calc: () => (()=>{const J1=x=>{let q=0;const n=2000;for(let i=0;i<n;i++){const t=(i+0.5)/n*Math.PI;q+=Math.cos(t-x*Math.sin(t));}return q/n;};const I=(r)=>{const x=Math.PI*0.5e-3*r*1e-3/550e-9;return x<1e-9?1:Math.pow(2*J1(x)/x,2);};return (a)=>2*I(a/2)/(1+I(a))*100;})()(1.3), approx: true, note: 'dip at a=1.3 mm, %' },
    { v: 2.9e-4, calc: () => Math.PI/180/60, approx: true, note: '1 arcmin in rad' },
    { v: 3.83, calc: () => 1.22 * Math.PI, approx: true, note: 'first zero J1' },
    { v: 100, calc: () => 100, note: 'distance 100 m (given)' }
  ]
});
