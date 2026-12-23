/* Q-D04 · Wissen: Die Unschärferelation / 不确定性原理 / The uncertainty principle */
Lab.deep({
  id: 'Q-D04',
  lead: {
    de: 'Ort und [[impuls|Impuls]] eines Teilchens lassen sich nicht gleichzeitig beliebig genau festlegen: Je enger man den Ort in einer Richtung eingrenzt, desto stärker streut der Impuls in derselben Richtung. Das ist die [[unschaerferelation]].',
    zh: '粒子的位置和[[impuls]]不能同时被确定到任意精确的程度：在某个方向上把位置限制得越窄，同一方向上的动量就越分散。这就是[[unschaerferelation]]。',
    en: 'The position and [[impuls]] of a particle cannot both be fixed as precisely as you like: the more tightly you confine the position in one direction, the more the momentum in that same direction spreads. This is the [[unschaerferelation]].'
  },
  seen: {
    de: `Elektronen mit der [[wellenlaenge|Wellenlänge]] λ = 50 pm und dem Impuls p = 1,33 · 10⁻²³ kg·m/s flogen geradeaus auf einen Einzelspalt zu. Der Schirm stand L = 0,5 m dahinter. Zuerst solltest du vermuten, was mit dem Fleck passiert, wenn man den Spalt enger macht: Er wird **breiter**.

Dann hast du bei mindestens drei Werten der „Spaltbreite b“ die „Messmarke auf dem Schirm“ auf das erste dunkle Minimum rechts neben der hellen Mitte geschoben und jeweils „Messwert eintragen“ gedrückt. Liegt die Marke genau, ergibt sich:

<table><tr><th>b = Δx</th><th>x₁</th><th>Breite des Hauptmaximums 2 x₁</th><th>Δx · Δp_x / h</th></tr><tr><td>2,0 µm</td><td>12,5 µm</td><td>25 µm</td><td>1,00</td></tr><tr><td>1,0 µm</td><td>25,0 µm</td><td>50 µm</td><td>1,00</td></tr><tr><td>0,5 µm</td><td>50,0 µm</td><td>100 µm</td><td>1,00</td></tr><tr><td>0,2 µm</td><td>125,0 µm</td><td>250 µm</td><td>1,00</td></tr></table>

(Die Spalte 2 x₁ ist hier zusätzlich ausgerechnet.) Halber Spalt, doppelt so breiter Fleck. Liegt deine Marke etwas daneben, weicht auch die letzte Zahl etwas von 1,00 ab.`,
    zh: `[[wellenlaenge]] λ = 50 pm、动量 p = 1.33 × 10⁻²³ kg·m/s 的电子沿直线射向一条单缝。屏幕在缝后 L = 0.5 m 处。你首先要猜一猜把缝变窄后亮斑会怎样：它会**变宽**。

然后你至少选了三个“缝宽 b”，每次把“屏上的测量标记”移到中央亮区右边第一个暗的极小处，再按“记录测量值”。如果标记放得准，结果是：

<table><tr><th>b = Δx</th><th>x₁</th><th>中央极大的宽度 2 x₁</th><th>Δx · Δp_x / h</th></tr><tr><td>2.0 µm</td><td>12.5 µm</td><td>25 µm</td><td>1.00</td></tr><tr><td>1.0 µm</td><td>25.0 µm</td><td>50 µm</td><td>1.00</td></tr><tr><td>0.5 µm</td><td>50.0 µm</td><td>100 µm</td><td>1.00</td></tr><tr><td>0.2 µm</td><td>125.0 µm</td><td>250 µm</td><td>1.00</td></tr></table>

（2 x₁ 一列是这里另外算出的。）缝宽减半，亮斑宽度加倍。如果你的标记稍有偏差，最后一个数也会略微偏离 1.00。`,
    en: `Electrons with the [[wellenlaenge]] λ = 50 pm and the momentum p = 1.33 · 10⁻²³ kg·m/s flew straight towards a single slit. The screen stood L = 0.5 m behind it. First you had to guess what happens to the patch when the slit is made narrower: it gets **wider**.

Then, for at least three values of the "Slit width b", you moved the "Mark on the screen" onto the first dark minimum to the right of the bright centre and pressed "Record the reading" each time. If the mark sits exactly, you get:

<table><tr><th>b = Δx</th><th>x₁</th><th>width of the central maximum 2 x₁</th><th>Δx · Δp_x / h</th></tr><tr><td>2.0 µm</td><td>12.5 µm</td><td>25 µm</td><td>1.00</td></tr><tr><td>1.0 µm</td><td>25.0 µm</td><td>50 µm</td><td>1.00</td></tr><tr><td>0.5 µm</td><td>50.0 µm</td><td>100 µm</td><td>1.00</td></tr><tr><td>0.2 µm</td><td>125.0 µm</td><td>250 µm</td><td>1.00</td></tr></table>

(The column 2 x₁ is worked out here in addition.) Half the slit, a patch twice as wide. If your mark is slightly off, the last number also differs slightly from 1.00.`
  },
  why: {
    de: `**Was hier Δx und Δp_x bedeuten.** Diese Lektion benutzt bewusst grobe Maße. Δx = b ist die ganze Spaltbreite: Ein durchgelassenes Elektron war irgendwo darin. Δp_x ist der Querimpuls, der zur Richtung des ersten Minimums gehört, also zum Rand des Hauptmaximums. Die meisten Elektronen landen innerhalb dieses Rands, einige wenige weiter außen. Das sind **keine Standardabweichungen**, wie man sie in der Statistik berechnet.

**Woher kommt der breite Fleck?** Die Elektronen verhalten sich wie eine Welle, und eine Welle wird am Spalt gebeugt ([[beugung]]). Denke dir den Spalt in zwei gleich breite Hälften geteilt. Zu jedem Punkt der oberen Hälfte gehört ein Partner in der unteren, im Abstand b/2. Ist der Wegunterschied der beiden zum Schirm gerade eine halbe Wellenlänge, löschen sie sich aus. Das gilt dann für alle Paare: Dort liegt das erste Minimum. Die Bedingung lautet b · sin θ = λ. Ein kleines b verlangt also einen großen Winkel θ.

**Der Schritt zum Impuls.** Ein Elektron, das unter dem Winkel θ weiterfliegt, hat quer den Impuls p_x = p · sin θ. Mit sin θ = λ/b und der [[de_broglie]] λ = h/p folgt p_x = h/b. Der Impuls p kürzt sich heraus. Deshalb ist b · p_x = h bei jeder Spaltbreite.

Du kennst Ähnliches von Wasserwellen: Hinter einer weiten Hafeneinfahrt laufen sie fast geradeaus weiter, hinter einer Öffnung, die etwa so schmal wie eine Wellenlänge ist, breiten sie sich fächerförmig aus.

**Kein Messfehler.** Die Streuung verschwindet auch mit dem besten Schirm nicht. Ein Zustand mit genau bestimmtem Ort und zugleich genau bestimmtem Impuls existiert nicht, weil eine Welle nicht beides sein kann: schmal zusammengedrängt und von nur einer einzigen Wellenlänge und Richtung.`,
    zh: `**这里的 Δx 和 Δp_x 是什么意思。** 本课有意使用粗略的量度。Δx = b 是整个缝宽：通过的电子位于缝内某处。Δp_x 是与第一个极小方向（即中央极大边缘）相对应的横向动量。大多数电子落在这个边缘以内，少数落得更靠外。这些**不是**统计学中计算的**标准差**。

**亮斑为什么变宽？** 电子表现得像波，而波在缝处会发生[[beugung]]。把缝想象成分为宽度相同的两半。上半部分的每个点在下半部分都有一个相距 b/2 的“搭档”。当两者到屏的路程差恰好是半个波长时，它们互相抵消。此时所有的成对点都如此：第一个极小就在那里。条件是 b · sin θ = λ。所以 b 越小，需要的角度 θ 越大。

**再到动量。** 以角度 θ 继续飞行的电子，横向动量为 p_x = p · sin θ。由 sin θ = λ/b 和[[de_broglie]] λ = h/p 得 p_x = h/b。动量 p 被约掉了。所以无论缝宽是多少，都有 b · p_x = h。

水波也类似：经过宽阔的港口入口后，它们几乎直直向前传播；经过宽度与波长相近的开口后，它们呈扇形散开。

**这不是测量误差。** 即使用最好的屏幕，这种分散也不会消失。位置精确确定、同时动量也精确确定的状态根本不存在，因为一个波不可能两者兼得：既挤在很窄的范围内，又只有单一的波长和方向。`,
    en: `**What Δx and Δp_x mean here.** This lesson deliberately uses rough measures. Δx = b is the whole slit width: an electron that gets through was somewhere inside it. Δp_x is the sideways momentum belonging to the direction of the first minimum, that is, to the edge of the central maximum. Most electrons land inside this edge, a few farther out. These are **not standard deviations** as calculated in statistics.

**Where does the wide patch come from?** The electrons behave like a wave, and a wave is diffracted at the slit ([[beugung]]). Imagine the slit split into two halves of equal width. Every point of the upper half has a partner in the lower half, a distance b/2 away. If the path difference of the two to the screen is exactly half a wavelength, they cancel. This then holds for all pairs: there lies the first minimum. The condition is b · sin θ = λ. So a small b demands a large angle θ.

**The step to momentum.** An electron flying on at the angle θ has the sideways momentum p_x = p · sin θ. With sin θ = λ/b and the [[de_broglie]] λ = h/p it follows that p_x = h/b. The momentum p cancels out. That is why b · p_x = h for every slit width.

Water waves do something similar: behind a wide harbour entrance they run on almost straight, behind an opening about as narrow as a wavelength they fan out.

**Not a measuring error.** The spread does not vanish even with the best screen. A state with an exactly fixed position and at the same time an exactly fixed momentum does not exist, because a wave cannot be both: squeezed into a narrow region and made of just one single wavelength and direction.`
  },
  formula: {
    intro: {
      de: 'Die Spaltrechnung mit den groben Maßen liefert ungefähr h. Die allgemeine, bewiesene Grenze gilt für die **Standardabweichungen** σ_x und σ_p: Das sind die Streuungen der Messwerte bei sehr vielen gleich vorbereiteten Teilchen. Für sie gilt σ_x · σ_p ≥ h / (4π). In der Lektion ist diese Grenze als Δx · Δp_x ≥ h / (4π) geschrieben.',
      zh: '用粗略量度做的单缝计算给出大约 h。普遍成立并经过证明的下限针对的是**标准差** σ_x 和 σ_p：即对大量以同样方式制备的粒子进行测量所得数值的分散程度。它们满足 σ_x · σ_p ≥ h / (4π)。课程中把这个下限写作 Δx · Δp_x ≥ h / (4π)。',
      en: 'The slit calculation with the rough measures gives roughly h. The general, proven limit applies to the **standard deviations** σ_x and σ_p: these are the spreads of the measured values for very many identically prepared particles. For them σ_x · σ_p ≥ h / (4π). The lesson writes this limit as Δx · Δp_x ≥ h / (4π).'
    },
    eq: 'σ_x · σ_p ≥ h / (4π)    b · sin θ = λ    Δx · Δp_x ≈ h',
    read: {
      de: 'Sigma x mal Sigma p ist mindestens h durch vier Pi. b Sinus Theta gleich Lambda. Delta x mal Delta p x ist ungefähr h.',
      zh: 'σ_x 乘以 σ_p 大于或等于 h 除以四 π。b 乘以 sin θ 等于 λ。Δx 乘以 Δp_x 约等于 h。',
      en: 'Sigma x times sigma p is at least h over four pi. b sine theta equals lambda. Delta x times delta p x is roughly h.'
    },
    symbols: [
      ['σ_x, σ_p', { de: 'Standardabweichungen von Ort (m) und Impuls (kg·m/s) in derselben Richtung', zh: '同一方向上位置（m）和动量（kg·m/s）的标准差', en: 'standard deviations of position (m) and momentum (kg·m/s) in the same direction' }],
      ['Δx = b', { de: 'grobes Maß: Spaltbreite in m', zh: '粗略量度：缝宽，单位 m', en: 'rough measure: slit width in m' }],
      ['Δp_x', { de: 'grobes Maß: Querimpuls bis zum ersten Minimum, ≈ p · x₁ / L', zh: '粗略量度：到第一个极小的横向动量，≈ p · x₁ / L', en: 'rough measure: sideways momentum up to the first minimum, ≈ p · x₁ / L' }],
      ['h', { de: 'Plancksches Wirkungsquantum, 6,63 · 10⁻³⁴ J·s', zh: '普朗克常量，6.63 × 10⁻³⁴ J·s', en: 'Planck constant, 6.63 · 10⁻³⁴ J·s' }],
      ['p, λ', { de: 'Impuls und Wellenlänge der einfallenden Elektronen', zh: '入射电子的动量和波长', en: 'momentum and wavelength of the incoming electrons' }],
      ['θ, x₁, L', { de: 'Winkel zum ersten Minimum, sein Abstand von der Mitte, Abstand Spalt–Schirm', zh: '到第一个极小的角度、它到中央的距离、缝到屏的距离', en: 'angle to the first minimum, its distance from the centre, distance from slit to screen' }]
    ],
    example: {
      de: `b = 1,0 µm, gemessen x₁ = 25 µm, L = 0,5 m:

sin θ ≈ x₁ / L = 25 · 10⁻⁶ m / 0,5 m = 5 · 10⁻⁵

Δp_x ≈ p · x₁ / L = 1,325 · 10⁻²³ kg·m/s · 5 · 10⁻⁵ = **6,63 · 10⁻²⁸ kg·m/s**

Δx · Δp_x ≈ 10⁻⁶ m · 6,63 · 10⁻²⁸ kg·m/s = **6,63 · 10⁻³⁴ J·s = h**

Das ist 4π ≈ 12,6-mal so viel wie die Grenze h / (4π) = 5,3 · 10⁻³⁵ J·s. Es widerspricht ihr also nicht.`,
      zh: `b = 1.0 µm，测得 x₁ = 25 µm，L = 0.5 m：

sin θ ≈ x₁ / L = 25 × 10⁻⁶ m / 0.5 m = 5 × 10⁻⁵

Δp_x ≈ p · x₁ / L = 1.325 × 10⁻²³ kg·m/s × 5 × 10⁻⁵ = **6.63 × 10⁻²⁸ kg·m/s**

Δx · Δp_x ≈ 10⁻⁶ m × 6.63 × 10⁻²⁸ kg·m/s = **6.63 × 10⁻³⁴ J·s = h**

这是下限 h / (4π) = 5.3 × 10⁻³⁵ J·s 的 4π ≈ 12.6 倍，所以并不与它矛盾。`,
      en: `b = 1.0 µm, measured x₁ = 25 µm, L = 0.5 m:

sin θ ≈ x₁ / L = 25 · 10⁻⁶ m / 0.5 m = 5 · 10⁻⁵

Δp_x ≈ p · x₁ / L = 1.325 · 10⁻²³ kg·m/s · 5 · 10⁻⁵ = **6.63 · 10⁻²⁸ kg·m/s**

Δx · Δp_x ≈ 10⁻⁶ m · 6.63 · 10⁻²⁸ kg·m/s = **6.63 · 10⁻³⁴ J·s = h**

That is 4π ≈ 12.6 times the limit h / (4π) = 5.3 · 10⁻³⁵ J·s. So it does not contradict it.`
    },
    deeper: {
      de: 'Das Gleichheitszeichen in σ_x · σ_p ≥ h / (4π) wird nur von einer Wellenfunktion in Form einer Gaußschen Glockenkurve erreicht. Beim Spalt mit scharfen Kanten ist σ_x = b / √12, die Standardabweichung des Querimpulses wird im idealen Modell aber sogar unendlich groß, weil die schwachen Nebenmaxima weit außen zu langsam abnehmen. Deshalb nimmt man für den Spalt das grobe Maß bis zum ersten Minimum. Die Formel x₁ = L · λ / b gilt, solange der Schirm weit entfernt und der Winkel klein ist. Bei sehr breiten Spalten sieht man stattdessen fast nur den Schatten des Spalts.',
      zh: '在 σ_x · σ_p ≥ h / (4π) 中，只有高斯钟形曲线形状的波函数才能取到等号。对于边缘锐利的单缝，σ_x = b / √12，但在理想模型中横向动量的标准差甚至是无穷大，因为远处微弱的次极大衰减得太慢。因此对单缝采用到第一个极小为止的粗略量度。公式 x₁ = L · λ / b 在屏幕很远、角度很小时成立。缝很宽时，看到的几乎只是缝的影子。',
      en: 'The equals sign in σ_x · σ_p ≥ h / (4π) is reached only by a wave function shaped like a Gaussian bell curve. For a slit with sharp edges σ_x = b / √12, but in the ideal model the standard deviation of the sideways momentum is even infinite, because the weak side maxima far out fall off too slowly. That is why the rough measure up to the first minimum is used for the slit. The formula x₁ = L · λ / b holds as long as the screen is far away and the angle small. For very wide slits you see almost only the shadow of the slit instead.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein engerer Spalt macht den Fleck schmaler, wie bei einem Strahl aus Farbtröpfchen.“', zh: '“缝越窄，亮斑越窄，就像喷漆的雾滴束一样。”', en: '"A narrower slit makes the patch narrower, as with a jet of paint droplets."' },
      fix: {
        de: 'Für große Teilchen und weite Öffnungen stimmt das praktisch. Bei den engen Spalten hier überwiegt die Beugung: Von b = 2,0 µm auf 0,2 µm wächst das Hauptmaximum von 25 µm auf 250 µm.',
        zh: '对于大颗粒和宽的开口，实际上确实如此。但在这里的窄缝中衍射占主导：b 从 2.0 µm 减到 0.2 µm，中央极大从 25 µm 增大到 250 µm。',
        en: 'For large particles and wide openings this is practically true. With the narrow slits here diffraction dominates: from b = 2.0 µm to 0.2 µm the central maximum grows from 25 µm to 250 µm.'
      }
    },
    {
      claim: { de: '„Die Unschärfe kommt nur daher, dass die Messung grob ist. In Wirklichkeit hat das Elektron genaue Werte.“', zh: '“不确定性只是因为测量太粗糙。实际上电子是有精确数值的。”', en: '"The uncertainty only comes from crude measuring. In reality the electron has exact values."' },
      fix: {
        de: 'Nach der Quantenmechanik gibt es keinen Zustand mit genauem Ort und genauem Impuls zugleich. Bessere Geräte ändern an der Grenze nichts.',
        zh: '按照量子力学，不存在同时具有精确位置和精确动量的状态。更好的仪器也改变不了这个下限。',
        en: 'According to quantum mechanics there is no state with an exact position and an exact momentum at once. Better instruments do not change the limit.'
      }
    },
    {
      claim: { de: '„Die Messung zeigt h, also ist die Grenze h / (4π) falsch.“', zh: '“测量结果是 h，所以下限 h / (4π) 是错的。”', en: '"The measurement shows h, so the limit h / (4π) is wrong."' },
      fix: {
        de: 'h / (4π) ist eine **Untergrenze** für Standardabweichungen. Der Versuch benutzt andere, gröbere Maße. Wie groß der Zahlenwert ausfällt, hängt davon ab, wie man Δx und Δp_x festlegt.',
        zh: 'h / (4π) 是针对标准差的**下限**。本实验使用的是另一种更粗略的量度。数值有多大取决于怎样定义 Δx 和 Δp_x。',
        en: 'h / (4π) is a **lower limit** for standard deviations. The experiment uses other, rougher measures. How large the number comes out depends on how Δx and Δp_x are defined.'
      }
    }
  ],
  life: {
    de: `**Teleskop und Kamera:** Dieselbe Beugung wirkt auch bei Licht. Ein Teleskop mit kleiner Öffnung bildet einen Stern als größeres Beugungsscheibchen ab als eines mit großer Öffnung, bei gleicher Brennweite und gleicher Farbe des Lichts. Auch wer beim Fotografieren die Blende sehr stark schließt, verliert durch Beugung an Schärfe.

**Größe der Atome:** Ein Elektron, das auf einen sehr kleinen Raum beschränkt ist, muss eine große Impulsstreuung haben und damit viel Bewegungsenergie. Die elektrische Anziehung zum [[atomkern|Kern]] kann es deshalb nicht beliebig eng zusammendrängen. Das erklärt, warum Atome eine endliche Größe haben.

Ein eingesperrtes Elektron kann außerdem nur bestimmte Energien haben. Davon handelt das nächste Thema, **Atomspektren und Energieniveaus**.`,
    zh: `**望远镜和照相机：** 光也会发生同样的衍射。在焦距和光的颜色都相同时，口径小的望远镜把恒星成像为比大口径望远镜更大的衍射斑。拍照时把光圈收得很小，也会因衍射而损失清晰度。

**原子的大小：** 被限制在很小空间里的电子必然有很大的动量分散，因而有很大的动能。所以[[atomkern]]的电吸引力无法把它无限地挤紧。这就解释了原子为什么有一定的大小。

此外，被束缚的电子只能具有某些特定的能量。下一个主题**原子光谱与能级**讲的就是这个。`,
    en: `**Telescope and camera:** the same diffraction acts on light too. A telescope with a small aperture images a star as a larger diffraction disc than one with a large aperture, for the same focal length and light of the same colour. And if you close a camera's aperture very far, you lose sharpness through diffraction.

**The size of atoms:** an electron confined to a very small space must have a large spread of momentum and therefore a lot of kinetic energy. So the electric attraction of the [[atomkern]] cannot squeeze it arbitrarily tight. This explains why atoms have a finite size.

A confined electron can, moreover, only have certain energies. That is what the next topic, **Atomic spectra and energy levels**, is about.`
  },
  quiz: [
    {
      q: { de: 'Spalt und Schirmabstand bleiben gleich, die Elektronen bekommen den doppelten Impuls p. Was folgt mit den Maßen der Lektion (kleine Winkel)?', zh: '缝宽和屏距不变，电子的动量 p 加倍。按本课的量度（小角度），结果如何？', en: 'Slit and screen distance stay the same, the electrons get twice the momentum p. With the lesson’s measures (small angles), what follows?' },
      options: [
        { de: 'x₁ halbiert sich, Δp_x ≈ p · x₁ / L bleibt gleich.', zh: 'x₁ 减半，Δp_x ≈ p · x₁ / L 不变。', en: 'x₁ halves, Δp_x ≈ p · x₁ / L stays the same.' },
        { de: 'x₁ bleibt gleich, Δp_x verdoppelt sich.', zh: 'x₁ 不变，Δp_x 加倍。', en: 'x₁ stays the same, Δp_x doubles.' },
        { de: 'x₁ halbiert sich, Δp_x halbiert sich auch.', zh: 'x₁ 减半，Δp_x 也减半。', en: 'x₁ halves, Δp_x halves too.' }
      ],
      answer: 0,
      explain: { de: 'Doppelter Impuls heißt halbe Wellenlänge, also x₁ = L · λ / b halb so groß. Im Produkt p · x₁ hebt sich das auf: Δp_x ≈ h / b hängt nur von b ab.', zh: '动量加倍意味着波长减半，所以 x₁ = L · λ / b 减半。在乘积 p · x₁ 中两者抵消：Δp_x ≈ h / b 只取决于 b。', en: 'Twice the momentum means half the wavelength, so x₁ = L · λ / b is half as large. In the product p · x₁ this cancels: Δp_x ≈ h / b depends only on b.' }
    },
    {
      q: { de: 'Warum ergibt der Versuch Δx · Δp_x ≈ h und nicht h / (4π)?', zh: '为什么实验得到 Δx · Δp_x ≈ h，而不是 h / (4π)？', en: 'Why does the experiment give Δx · Δp_x ≈ h and not h / (4π)?' },
      options: [
        { de: 'Weil Δx und Δp_x hier grobe Maße sind und keine Standardabweichungen.', zh: '因为这里的 Δx 和 Δp_x 是粗略量度，而不是标准差。', en: 'Because Δx and Δp_x here are rough measures and not standard deviations.' },
        { de: 'Weil der Schirm zu ungenau ist.', zh: '因为屏幕不够精确。', en: 'Because the screen is not accurate enough.' },
        { de: 'Weil die Grenze nur für Photonen gilt.', zh: '因为这个下限只对光子成立。', en: 'Because the limit holds only for photons.' }
      ],
      answer: 0,
      explain: { de: 'h / (4π) ist die Untergrenze für σ_x · σ_p. Mit anderen Festlegungen der Breiten erhält man andere Zahlenfaktoren. Die Abhängigkeit „enger Ort, breiter Impuls“ bleibt.', zh: 'h / (4π) 是 σ_x · σ_p 的下限。用别的方式定义宽度会得到别的数值因子。“位置越窄，动量越宽”的关系不变。', en: 'h / (4π) is the lower limit for σ_x · σ_p. Other definitions of the widths give other numerical factors. The dependence "narrow position, wide momentum" remains.' }
    },
    {
      q: { de: 'Man will ein Elektron in x-Richtung auf ein Zehntel des bisherigen Bereichs eingrenzen. Die Form der Wellenfunktion bleibt dieselbe, nur in x gestaucht. Was passiert mit σ_p in x-Richtung?', zh: '想把电子在 x 方向上限制在原来范围的十分之一内。波函数的形状不变，只是在 x 方向上被压缩。x 方向的 σ_p 会怎样？', en: 'You want to confine an electron in the x direction to a tenth of the previous region. The wave function keeps its shape, only squeezed in x. What happens to σ_p in the x direction?' },
      options: [
        { de: 'Sie wird zehnmal so groß.', zh: '变为十倍。', en: 'It becomes ten times as large.' },
        { de: 'Sie sinkt auf ein Zehntel.', zh: '减小到十分之一。', en: 'It falls to a tenth.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Staucht man die Welle auf ein Zehntel, werden alle vorkommenden Wellenlängen zehnmal kürzer, die Impulse also zehnmal größer. σ_x · σ_p bleibt unverändert.', zh: '把波压缩到十分之一，其中所含的所有波长都缩短为十分之一，动量就增大到十倍。σ_x · σ_p 保持不变。', en: 'Squeezing the wave to a tenth makes all the wavelengths in it ten times shorter, so the momenta ten times larger. σ_x · σ_p is unchanged.' }
    }
  ],
  ledger: [
    { v: 1.33, calc: () => 6.62607e-34 / 50e-12 * 1e23, note: 'p in 1e-23' },
    { v: 1.325, calc: () => 6.62607e-34 / 50e-12 * 1e23, note: 'p in 1e-23, 4 digits' },
    { v: 12.5, calc: () => 0.5 * 50e-12 / 2e-6 * 1e6, note: 'x1 b=2' },
    { v: 25, calc: () => 0.5 * 50e-12 / 1e-6 * 1e6, note: 'x1 b=1; also width b=2' },
    { v: 50, calc: () => 0.5 * 50e-12 / 0.5e-6 * 1e6, note: 'x1 b=0.5; also width b=1' },
    { v: 125, calc: () => 0.5 * 50e-12 / 0.2e-6 * 1e6, note: 'x1 b=0.2' },
    { v: 100, calc: () => 2 * 0.5 * 50e-12 / 0.5e-6 * 1e6, note: 'width b=0.5' },
    { v: 250, calc: () => 2 * 0.5 * 50e-12 / 0.2e-6 * 1e6, note: 'width b=0.2' },
    { v: 1.00, calc: () => 1e-6 * (6.62607e-34 / 50e-12) * 25e-6 / 0.5 / 6.62607e-34, note: 'product / h' },
    { v: 6.63, calc: () => 6.62607e-34 / 50e-12 * 25e-6 / 0.5 * 1e28, note: 'dp in 1e-28' },
    { v: 12.6, calc: () => 4 * Math.PI, note: '4π' },
    { v: 5.3, calc: () => 6.62607e-34 / (4 * Math.PI) * 1e35, note: 'h/4π in 1e-35' }
  ]
});
