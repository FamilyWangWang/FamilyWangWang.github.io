/* E-D20 · Wissen: Der Satz von Gauß / 高斯定理 / Gauss's law */
Lab.deep({
  id: 'E-D20',
  lead: {
    de: 'Der [[elektrischer_fluss|elektrische Fluss]] Φ durch eine **geschlossene** Fläche zählt gewissermaßen die Feldlinien, die hindurchtreten. Der Satz von Gauß sagt: Er hängt nur von der **eingeschlossenen Ladung** ab – **Φ = Q / ε₀** –, nicht von Form, Größe oder davon, wo die Ladung innen sitzt.',
    zh: '通过**闭合**面的[[elektrischer_fluss|电通量]] Φ 可以大致理解为穿过该面的电场线条数。高斯定理说：它只取决于**被包围的电荷**——**Φ = Q / ε₀**——与闭合面的形状、大小以及电荷在内部的位置都无关。',
    en: 'The [[elektrischer_fluss|electric flux]] Φ through a **closed** surface roughly counts the field lines passing through it. Gauss’s law says that it depends only on the **enclosed charge** – **Φ = Q / ε₀** – and not on the shape, the size, or where the charge sits inside.'
  },
  seen: {
    de: `Im 3D-Labor saß eine Ladung von +2 nC im Mittelpunkt einer gedachten Kugelfläche mit r = 0,6 m. Die [[e_feldlinien|Feldlinien]] durchstoßen die Kugel überall von innen nach außen, deshalb ist sie rot gefärbt. Unter dem Bild zeigt das Diagramm den Fluss Φ über dem Radius.

Zuerst hast du den Radius verändert. Der Fluss blieb bei **226 V·m**:

<table><tr><th>Radius r</th><th>Fläche 4πr²</th><th>Feldstärke E</th><th>Φ = E · 4πr²</th></tr><tr><td>0,6 m</td><td>4,52 m²</td><td>49,9 V/m</td><td>226 V·m</td></tr><tr><td>1,2 m</td><td>18,1 m²</td><td>12,5 V/m</td><td>226 V·m</td></tr></table>

Doppelter Radius heißt: 4-fache Fläche, aber ein Viertel der Feldstärke. Dann hast du statt der Kugel einen **Würfel** gewählt, der die Ladung umschließt. Auch hier standen 226 V·m, obwohl die Ecken weiter entfernt sind und die Feldlinien schräg auftreffen.

Schließlich kam eine zweite Ladung Q₂ = +3 nC ins Spiel. Stand sie **außerhalb** der Kugel (1,1 m vom Mittelpunkt), blieb der Fluss bei 226 V·m: Auf der Kugel erschien ein blauer Fleck, wo das Feld von Q₂ hineintritt, und auf der Gegenseite trat es wieder heraus. Die Anzeige nannte dafür „27 V·m treten hinein und genauso viel wieder heraus“ – das ist der Teil von Φ(Q₂) = 3 nC / ε₀ = 339 V·m, den die Kugel aus Q₂s Sicht abdeckt (ein kleiner Kegel, rund 8 %). Lag Q₂ **innerhalb**, sprang der Fluss auf **565 V·m**, denn 5 nC / ε₀ = 565 V·m. Im Diagramm war Φ(r) eine Treppe mit einer Stufe bei der Lage von Q₂.`,
    zh: `在 3D 实验室里，一个 +2 nC 的电荷位于一个假想球面（r = 0.6 m）的中心。[[e_feldlinien]]处处从内向外穿过球面，所以球面是红色的。图下方的图表显示通量 Φ 随半径的变化。

首先你改变了半径。通量始终是 **226 V·m**：

<table><tr><th>半径 r</th><th>面积 4πr²</th><th>场强 E</th><th>Φ = E · 4πr²</th></tr><tr><td>0.6 m</td><td>4.52 m²</td><td>49.9 V/m</td><td>226 V·m</td></tr><tr><td>1.2 m</td><td>18.1 m²</td><td>12.5 V/m</td><td>226 V·m</td></tr></table>

半径加倍意味着面积变为 4 倍，而场强变为四分之一。接着你用一个包围电荷的**立方体**代替了球。尽管顶点更远、电场线斜着穿过，结果仍是 226 V·m。

最后加入了第二个电荷 Q₂ = +3 nC。当它在球**外**（距中心 1.1 m）时，通量仍是 226 V·m：球面上出现一块蓝斑，Q₂ 的电场从那里穿入，又从另一侧穿出。读数为“27 V·m 穿入，同样多又穿出”——这是 3 nC / ε₀ = 339 V·m 中球面从 Q₂ 看去所占的那一小部分（一个小锥体，约 8 %）。当 Q₂ 在球**内**时，通量跳到 **565 V·m**，因为 5 nC / ε₀ = 565 V·m。图表中 Φ(r) 是一个阶梯，台阶在 Q₂ 所在的位置。`,
    en: `In the 3D lab a charge of +2 nC sat at the centre of an imaginary spherical surface of r = 0.6 m. The [[e_feldlinien|field lines]] pierce the sphere everywhere from the inside out, so it is coloured red. Below the picture the diagram shows the flux Φ against the radius.

First you changed the radius. The flux stayed at **226 V·m**:

<table><tr><th>radius r</th><th>area 4πr²</th><th>field strength E</th><th>Φ = E · 4πr²</th></tr><tr><td>0.6 m</td><td>4.52 m²</td><td>49.9 V/m</td><td>226 V·m</td></tr><tr><td>1.2 m</td><td>18.1 m²</td><td>12.5 V/m</td><td>226 V·m</td></tr></table>

Twice the radius means four times the area but a quarter of the field strength. Then you chose a **cube** enclosing the charge instead of the sphere. Here too the display read 226 V·m, although the corners are further away and the field lines hit at a slant.

Finally a second charge Q₂ = +3 nC came into play. When it was **outside** the sphere (1.1 m from the centre), the flux stayed at 226 V·m: a blue patch appeared on the sphere where the field of Q₂ goes in, and on the opposite side it came out again. The readout said “27 V·m pass in and just as much passes out again” – that is the part of 3 nC / ε₀ = 339 V·m which the sphere covers as seen from Q₂ (a small cone, about 8 %). When Q₂ was **inside**, the flux jumped to **565 V·m**, because 5 nC / ε₀ = 565 V·m. In the diagram Φ(r) was a staircase with a step at the position of Q₂.`
  },
  why: {
    de: `Stell dir die Feldlinien als Fäden vor, die an einer positiven Ladung entspringen und weder neu entstehen noch verschwinden, solange man im leeren Raum bleibt. Eine Ladung sendet eine feste Zahl solcher Linien aus – je größer Q, desto mehr. Der Fluss durch ein Flächenstück A ist Φ = E · A · cos α (α: Winkel zwischen E und der Flächennormalen); nach außen gerichtet zählt positiv. Hüllst du die Ladung in eine beliebige geschlossene Fläche ein, muss **jeder** Faden diese Hülle verlassen, und zwar mindestens einmal netto. Deshalb zählt die Hülle immer dieselbe Linienzahl, egal ob Kugel oder Würfel, groß oder klein.

Quantitativ steckt dahinter das [[coulomb|Coulomb]]-Gesetz mit seinem 1/r²: Die Feldstärke nimmt mit dem Quadrat des Abstands ab, die Kugelfläche wächst mit dem Quadrat des Radius. Das Produkt E · 4πr² bleibt konstant. Hätte das Feld ein anderes Abstandsgesetz, würde der Fluss vom Radius abhängen – der Satz von Gauß ist also eine Folge des 1/r²-Gesetzes (und umgekehrt).

**Vorzeichen:** Fluss nach außen zählt positiv, Fluss nach innen negativ. Eine Ladung **außerhalb** liefert zwar Feldlinien durch die Hülle, aber jede tritt auf einer Seite ein und auf der anderen aus: Der Beitrag ist null. Bei +2 nC und −2 nC innen heben sich die Beiträge ebenfalls auf, die Gesamtladung ist null.

**Wichtig:** Das **Feld** E an der Fläche wird von **allen** Ladungen erzeugt, auch von denen außerhalb. Nur der **Gesamtfluss** hängt allein von der inneren Ladung ab.

Der große Nutzen: Bei hoher Symmetrie (Kugel um eine Punktladung, lange gerade Drähte, ausgedehnte ebene Platten) ist E auf der Fläche überall gleich groß und steht senkrecht. Dann steht Φ = E · A direkt da, und man löst nach E auf – ohne Integral.`,
    zh: `把电场线想象成细线：它们从正电荷出发，只要在空无一物的空间里，就不会凭空产生也不会消失。一个电荷发出的线数是确定的——Q 越大，线越多。通过面积为 A 的小面片的通量为 Φ = E · A · cos α（α 为 E 与面法线的夹角），向外为正。把电荷包进任意一个闭合面，**每一根**线都必须穿出这个面（净穿出至少一次）。所以不管是球还是立方体、大还是小，闭合面数到的线数总是一样的。

从数量上看，背后是[[coulomb]]定律中的 1/r²：场强按距离的平方减小，球面积按半径的平方增大，乘积 E · 4πr² 保持不变。如果电场服从别的距离规律，通量就会随半径变化——所以高斯定理是 1/r² 定律的结果（反过来也成立）。

**符号：**向外的通量为正，向内的为负。**外部**电荷的电场线虽然也穿过闭合面，但每一根都从一侧穿入、从另一侧穿出：贡献为零。里面是 +2 nC 和 −2 nC 时，贡献同样相互抵消，总电荷为零。

**重要：**闭合面上的**场强** E 是由**所有**电荷产生的，包括外部的。只有**总通量**仅取决于内部电荷。

最大的用处是：在高度对称时，E 在整个面上处处相等且垂直于面。于是 Φ = E · A 直接成立，解出 E 即可——不需要积分。`,
    en: `Picture the field lines as threads that start on a positive charge and are neither created nor destroyed as long as you stay in empty space. A charge sends out a fixed number of such lines – the larger Q, the more. The flux through a patch of area A is Φ = E · A · cos α (α: angle between E and the surface normal); outward counts positive. If you wrap the charge in any closed surface, **every** thread must leave this shell, at least once net. So the shell always counts the same number of lines, whether sphere or cube, large or small.

Quantitatively it rests on the [[coulomb|Coulomb]] law with its 1/r²: the field strength falls with the square of the distance, the sphere's area grows with the square of the radius. The product E · 4πr² stays constant. With any other distance law the flux would depend on the radius – so Gauss's law is a consequence of the 1/r² law (and vice versa).

**Sign:** flux outwards counts positive, flux inwards negative. A charge **outside** does send field lines through the shell, but each one enters on one side and leaves on the other: the contribution is zero. With +2 nC and −2 nC inside, the contributions also cancel; the total charge is zero.

**Important:** the **field** E at the surface is produced by **all** charges, including those outside. Only the **total flux** depends solely on the charge inside.

The great use: with high symmetry, E has the same magnitude everywhere on the surface and is perpendicular to it. Then Φ = E · A holds directly, and you solve for E – no integral needed.`
  },
  formula: {
    intro: {
      de: 'Für die Kugel um eine Punktladung steht die Formel schon vor dir: Der Fluss ist Feldstärke mal Kugelfläche. Setzt man Gauß ein, ergibt sich das Coulomb-Gesetz.',
      zh: '对于点电荷周围的球面，公式已经摆在眼前：通量等于场强乘以球面积。代入高斯定理，就得到库仑定律。',
      en: 'For the sphere around a point charge the formula is already in front of you: the flux is field strength times the area of the sphere. Insert Gauss’s law and Coulomb’s law results.'
    },
    eq: 'Φ = Q / ε₀   und   Φ = E · 4πr²   ⇒   E = Q / (4π ε₀ r²)',
    read: {
      de: 'Der Fluss durch die geschlossene Fläche ist die eingeschlossene Ladung geteilt durch die elektrische Feldkonstante; auf der Kugel ist er auch E mal 4π r Quadrat.',
      zh: '通过闭合面的通量等于被包围的电荷除以真空介电常数；在球面上它也等于 E 乘以 4π r 的平方。',
      en: 'The flux through the closed surface is the enclosed charge divided by the electric constant; on the sphere it is also E times 4π r squared.'
    },
    symbols: [
      ['Φ', { de: 'elektrischer Fluss durch die geschlossene Fläche, in V·m', zh: '通过闭合面的电通量，单位 V·m', en: 'electric flux through the closed surface, in V·m' }],
      ['Q', { de: 'Gesamtladung **innerhalb** der Fläche, in C (1 nC = 10⁻⁹ C)', zh: '闭合面**内部**的总电荷，单位 C（1 nC = 10⁻⁹ C）', en: 'total charge **inside** the surface, in C (1 nC = 10⁻⁹ C)' }],
      ['ε₀', { de: '[[feldkonstante|elektrische Feldkonstante]], 8,85 · 10⁻¹² As/(Vm)', zh: '[[feldkonstante|真空介电常数]]，8.85 × 10⁻¹² As/(Vm)', en: '[[feldkonstante|electric constant]], 8.85 · 10⁻¹² As/(Vm)' }],
      ['E', { de: 'Betrag der Feldstärke auf der Kugel, in V/m', zh: '球面上场强的大小，单位 V/m', en: 'magnitude of the field strength on the sphere, in V/m' }],
      ['r', { de: 'Radius der Kugel, in m', zh: '球的半径，单位 m', en: 'radius of the sphere, in m' }]
    ],
    example: {
      de: 'Für Q = 2 nC: Φ = 2 · 10⁻⁹ C / (8,85 · 10⁻¹² As/(Vm)) = **226 V·m**. Bei r = 0,6 m ist die Kugelfläche 4π · (0,6 m)² = 4,52 m², also E = 226 V·m / 4,52 m² ≈ **49,9 V/m**. Bei 5 nC (beide Ladungen innen) gilt Φ = 5 · 10⁻⁹ C / ε₀ = **565 V·m**.',
      zh: '对 Q = 2 nC：Φ = 2 × 10⁻⁹ C / (8.85 × 10⁻¹² As/(Vm)) = **226 V·m**。r = 0.6 m 时球面积为 4π · (0.6 m)² = 4.52 m²，所以 E = 226 V·m / 4.52 m² ≈ **49.9 V/m**。对 5 nC（两个电荷都在内部）：Φ = 5 × 10⁻⁹ C / ε₀ = **565 V·m**。',
      en: 'For Q = 2 nC: Φ = 2 · 10⁻⁹ C / (8.85 · 10⁻¹² As/(Vm)) = **226 V·m**. At r = 0.6 m the sphere’s area is 4π · (0.6 m)² = 4.52 m², so E = 226 V·m / 4.52 m² ≈ **49.9 V/m**. For 5 nC (both charges inside): Φ = 5 · 10⁻⁹ C / ε₀ = **565 V·m**.'
    },
    deeper: {
      de: 'Allgemein lautet der Satz ∮ E · dA = Q_innen / ε₀: Man summiert das Skalarprodukt aus Feld und Flächenelement über die ganze Hülle. Bei einem Würfel mit der Ladung in der Mitte teilt die Symmetrie den Fluss gleichmäßig auf die sechs Flächen: 1 nC liefert 113 V·m insgesamt, also 18,8 V·m je Fläche.',
      zh: '一般地，定理写作 ∮ E · dA = Q_内 / ε₀：把场与面元的标量积在整个闭合面上求和。对于电荷位于中心的立方体，对称性把通量平均分给六个面：1 nC 总共给出 113 V·m，每个面 18.8 V·m。',
      en: 'In general the law reads ∮ E · dA = Q_inside / ε₀: you sum the scalar product of field and area element over the whole shell. For a cube with the charge at its centre, symmetry shares the flux equally among the six faces: 1 nC gives 113 V·m in total, i.e. 18.8 V·m per face.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei doppeltem Radius ist der Fluss kleiner, denn das Feld wird schwächer.“', zh: '“半径加倍后通量变小，因为电场变弱了。”', en: '“At twice the radius the flux is smaller, because the field gets weaker.”' },
      fix: { de: 'Das Feld wird zwar auf ein Viertel schwächer, aber die Fläche ist 4-mal so groß. Der Fluss bleibt 226 V·m, solange sich die eingeschlossene Ladung nicht ändert.', zh: '场强确实变为四分之一，但面积变为 4 倍。只要被包围的电荷不变，通量就保持 226 V·m。', en: 'The field does become a quarter as strong, but the area is 4 times as large. The flux stays 226 V·m as long as the enclosed charge does not change.' }
    },
    {
      claim: { de: '„Eine Ladung außerhalb beeinflusst die Kugel nicht, also ändert sie auch das Feld auf der Kugel nicht.“', zh: '“外部电荷对球没有影响，所以也不会改变球面上的场。”', en: '“A charge outside does not affect the sphere, so it does not change the field on the sphere either.”' },
      fix: { de: 'Sie ändert das Feld an jedem Punkt der Fläche (blauer Fleck!). Nur die Summe über die ganze Hülle bleibt gleich: Was hineintritt, tritt auch wieder heraus.', zh: '它会改变闭合面上每一点的场（那块蓝斑！）。只有整个闭合面上的总和保持不变：穿入多少，就穿出多少。', en: 'It does change the field at every point of the surface (the blue patch!). Only the sum over the whole shell stays the same: what goes in comes out again.' }
    },
    {
      claim: { de: '„Der Satz von Gauß gilt nur für Kugeln.“', zh: '“高斯定理只适用于球面。”', en: '“Gauss’s law only holds for spheres.”' },
      fix: { de: 'Er gilt für **jede** geschlossene Fläche. Nur das einfache Ausrechnen Φ = E · A gelingt bei hoher Symmetrie, etwa bei einer Kugel.', zh: '它对**任何**闭合面都成立。只有简单地算出 Φ = E · A 需要高度对称，比如球面。', en: 'It holds for **every** closed surface. Only the simple calculation Φ = E · A needs high symmetry, such as a sphere.' }
    },
    {
      claim: { de: '„Fluss null bedeutet: Auf der Fläche ist kein Feld.“', zh: '“通量为零就表示闭合面上没有电场。”', en: '“Zero flux means there is no field on the surface.”' },
      fix: { de: 'Fluss null heißt nur: Gesamtladung innen null. Feldlinien können trotzdem durchtreten – gleich viele hinein wie hinaus.', zh: '通量为零只表示内部总电荷为零。电场线仍可穿过——穿入和穿出的一样多。', en: 'Zero flux only means that the total charge inside is zero. Field lines can still pass through – equally many in as out.' }
    }
  ],
  life: {
    de: `Die Idee „Feld durch eine Hülle zählen“ erklärt, warum eine **Metallhülle** innen feldfrei ist: Befindet sich innen keine Ladung, ist der Fluss durch jede Fläche im Hohlraum null, und das Feld aller äußeren Ladungen wird von der Hülle abgeschirmt. Darauf beruht der Faradaysche Käfig, etwa in einem Auto oder in einem Messgerät-Gehäuse.

Die gedachte Fläche selbst ist nur ein Rechenhilfsmittel: Entscheidend ist allein, welche Ladungen **innerhalb** von ihr liegen. Mit Gauß berechnet man auch das Feld einer geladenen Kugel, eines langen geladenen Drahts oder einer geladenen Platte – daraus wird später die Kapazität des Plattenkondensators. Die Gravitation ist mathematisch nach demselben 1/r²-Muster gebaut, deshalb gibt es einen entsprechenden Satz für Schwerefelder.

Wie sich Ladungen in einem Metall verschieben, wenn man es in ein Feld bringt, und wie dabei eine Spiegelladung entsteht, zeigt die nächste Lektion: Influenz und Spiegelladung.`,
    zh: `“数一数穿过闭合面的场”这个想法解释了为什么**金属壳**内部没有电场：如果壳内没有电荷，空腔里任何闭合面的通量都为零，外部所有电荷的场都被金属壳屏蔽。法拉第笼就基于此，比如汽车车身或仪器的金属外壳。

这里的前提是：你清楚闭合面内有哪些电荷——闭合面本身是想象出来的，关键只看它**里面**有什么。用高斯定理还能算出带电球、长直带电导线或带电平板的场——之后平行板电容器的电容就由此而来。万有引力在数学上遵循同样的 1/r² 形式，所以引力场也有对应的定理。

金属放进电场时电荷如何移动、镜像电荷又如何产生，下一课会讲：静电感应与镜像电荷。`,
    en: `The idea of “counting the field through a shell” explains why a **metal shell** is field-free inside: if there is no charge inside, the flux through any surface in the cavity is zero, and the field of all outer charges is shielded by the shell. The Faraday cage rests on this, for instance a car body or the casing of an instrument.

This holds provided you know which charges lie inside: the surface itself is only imagined, and all that matters is what is **inside** it. With Gauss you can also calculate the field of a charged sphere, a long charged wire or a charged plate – later the capacitance of the plate capacitor follows from it. Gravity is built mathematically on the same 1/r² pattern, so there is a corresponding law for gravitational fields.

How charges shift in a metal placed in a field, and how a mirror charge arises, is shown by the next lesson: Electrostatic induction and mirror charges.`
  },
  quiz: [
    {
      q: {
        de: 'Eine Kugelfläche im Vakuum umschließt eine Gesamtladung von 4 nC. Wie groß ist der Fluss durch die Kugel?',
        zh: '真空中一个球面包围着总电荷 4 nC。通过球面的通量有多大？',
        en: 'A spherical surface in vacuum encloses a total charge of 4 nC. How large is the flux through the sphere?'
      },
      options: [
        { de: '452 V·m', zh: '452 V·m', en: '452 V·m' },
        { de: '113 V·m', zh: '113 V·m', en: '113 V·m' },
        { de: '226 V·m', zh: '226 V·m', en: '226 V·m' },
        { de: '0 V·m', zh: '0 V·m', en: '0 V·m' }
      ],
      answer: 0,
      explain: { de: 'Φ = Q/ε₀ = 4 · 10⁻⁹ C / (8,85 · 10⁻¹² As/(Vm)) = 452 V·m (4 · 113 V·m).', zh: 'Φ = Q/ε₀ = 4 × 10⁻⁹ C / (8.85 × 10⁻¹² As/(Vm)) = 452 V·m（4 × 113 V·m）。', en: 'Φ = Q/ε₀ = 4 · 10⁻⁹ C / (8.85 · 10⁻¹² As/(Vm)) = 452 V·m (4 · 113 V·m).' }
    },
    {
      q: {
        de: 'Eine einzelne Ladung von 5 nC liegt außerhalb einer geschlossenen Kugelfläche, sonst ist innen keine Ladung. Wie groß ist der Gesamtfluss durch die Kugel?',
        zh: '一个 5 nC 的电荷位于闭合球面之外，球内没有其他电荷。通过球面的总通量有多大？',
        en: 'A single charge of 5 nC lies outside a closed spherical surface; there is no other charge inside. How large is the total flux through the sphere?'
      },
      options: [
        { de: 'null', zh: '零', en: 'zero' },
        { de: '565 V·m', zh: '565 V·m', en: '565 V·m' },
        { de: 'positiv, aber kleiner als 565 V·m', zh: '为正，但小于 565 V·m', en: 'positive, but smaller than 565 V·m' }
      ],
      answer: 0,
      explain: { de: 'Die eingeschlossene Ladung ist null. Jede Feldlinie, die auf einer Seite eintritt, tritt auf der anderen wieder aus.', zh: '被包围的电荷为零。每根从一侧穿入的电场线都会从另一侧穿出。', en: 'The enclosed charge is zero. Every field line that enters on one side leaves on the other.' }
    },
    {
      q: {
        de: 'Eine Punktladung sitzt im Mittelpunkt einer Kugel. Der Radius der Kugel wird um den Faktor 3 vergrößert. Wie ändert sich der Betrag der Feldstärke E auf der Kugelfläche?',
        zh: '一个点电荷位于球心。球的半径变为 3 倍。球面上场强 E 的大小如何变化？',
        en: 'A point charge sits at the centre of a sphere. The radius of the sphere is increased by a factor of 3. How does the magnitude of the field strength E on the surface change?'
      },
      options: [
        { de: 'Sie sinkt auf ein Neuntel.', zh: '降为九分之一。', en: 'It falls to a ninth.' },
        { de: 'Sie sinkt auf ein Drittel.', zh: '降为三分之一。', en: 'It falls to a third.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Der Fluss bleibt gleich, die Fläche wird 3² = 9-mal so groß, also wird E neunmal kleiner.', zh: '通量不变，面积变为 3² = 9 倍，所以 E 变为九分之一。', en: 'The flux stays the same, the area becomes 3² = 9 times as large, so E becomes nine times smaller.' }
    }
  ],
  ledger: [
    { v: 226, calc: () => 2e-9 / 8.854e-12, note: 'Φ for 2 nC in V·m' },
    { v: 565, calc: () => 5e-9 / 8.854e-12, note: 'Φ for 5 nC in V·m' },
    { v: 452, calc: () => 4e-9 / 8.854e-12, note: 'Φ for 4 nC in V·m' },
    { v: 113, calc: () => 1e-9 / 8.854e-12, note: 'Φ for 1 nC in V·m' },
    { v: 18.8, calc: () => 1e-9 / 8.854e-12 / 6, note: 'flux per cube face for 1 nC' },
    { v: 4.52, calc: () => 4 * Math.PI * 0.36, note: 'sphere area at r=0.6 m' },
    { v: 18.1, calc: () => 4 * Math.PI * 1.44, note: 'sphere area at r=1.2 m' },
    { v: 339, calc: () => 3e-9 / 8.854e-12, note: 'Φ for 3 nC in V·m' },
    { v: 27, calc: () => 3e-9 / 8.854e-12 * (1 - Math.sqrt(1 - 0.36 / 1.21)) / 2, note: 'flux of Q2 through the sphere (in = out), solid-angle share' },
    { v: 49.9, calc: () => 2e-9 / 8.854e-12 / (4 * Math.PI * 0.36), note: 'E at r=0.6 m in V/m' },
    { v: 12.5, calc: () => 2e-9 / 8.854e-12 / (4 * Math.PI * 1.44), note: 'E at r=1.2 m in V/m' }
  ]
});
