/* O-D10 · Wissen: Bragg-Reflexion / 布拉格反射 / Bragg reflection */
Lab.deep({
  id: 'O-D10',
  lead: {
    de: 'Ein Kristall ist ein dreidimensionales Gitter aus Atomen mit Abständen von etwa 0,1 nm – so groß wie die Wellenlänge von Röntgenstrahlung. Die Strahlung wird an den Netzebenen zurückgeworfen, aber nur unter Winkeln, bei denen sich alle Teilstrahlen verstärken: **2 · d · sin θ = n · λ**.',
    zh: '晶体是原子构成的三维点阵，原子间距约为 0.1 nm，与 X 射线的波长相当。射线在晶面上被反射，但只有在使所有分射线相互加强的角度上才测得到：**2 · d · sin θ = n · λ**。',
    en: 'A crystal is a three-dimensional lattice of atoms with spacings of about 0.1 nm – as large as the wavelength of X-rays. The radiation is reflected at the lattice planes, but only at angles where all partial rays reinforce each other: **2 · d · sin θ = n · λ**.'
  },
  seen: {
    de: `Du hast Kochsalz (NaCl) mit dem Netzebenenabstand d = 0,282 nm mit Kupfer-Kα-Strahlung (λ = 0,154 nm) beleuchtet und den Glanzwinkel θ gedreht. Fast überall blieb der Detektor dunkel. Nur bei bestimmten Winkeln leuchtete er auf – die Anzeige nannte dort als Gangunterschied genau das 1-, 2- und 3-Fache von λ:

<table><tr><th>Ordnung n</th><th>θ</th><th>2 · d · sin θ</th></tr><tr><td>1</td><td>15,85°</td><td>0,154 nm = 1 · λ</td></tr><tr><td>2</td><td>33,1°</td><td>0,308 nm = 2 · λ</td></tr><tr><td>3</td><td>55,0°</td><td>0,462 nm = 3 · λ</td></tr></table>

Beim Schieberegler genügt θ ≈ 15,9°: Die Reflexe sind nur etwa 0,2° breit, schon daneben ist fast nichts zu messen. Die Winkel liegen nicht gleich weit auseinander, weil der Sinus keine Gerade ist.

Mit der kürzeren Molybdän-Kα-Strahlung (λ = 0,071 nm) rückte der erste Reflex nach θ = 7,2°, und unterhalb von 60° passten sechs Ordnungen hinein. Mit Lithiumfluorid (LiF) und Cu-Kα lag der erste Reflex bei θ = 22,5°. Daraus hast du d = 0,201 nm berechnet – du hast also den Atomabstand gemessen.

Die Anzeige unter dem Bild nennt außerdem die reflektierte Intensität in Prozent. Im Reflex ist sie am größten, zwischen den Reflexen deutlich kleiner. Der Detektor stand dabei immer unter dem Winkel 2θ zum einfallenden Strahl: Du hast also nicht nur den Kristall gedreht, sondern auch den Detektor mitgeführt.`,
    zh: `你用铜 Kα 射线（λ = 0.154 nm）照射食盐（NaCl，晶面间距 d = 0.282 nm），并转动掠射角 θ。几乎所有角度上探测器都是暗的，只有在特定的角度上才亮起来——此时显示的光程差正好是 λ 的 1 倍、2 倍和 3 倍：

<table><tr><th>级次 n</th><th>θ</th><th>2 · d · sin θ</th></tr><tr><td>1</td><td>15.85°</td><td>0.154 nm = 1 · λ</td></tr><tr><td>2</td><td>33.1°</td><td>0.308 nm = 2 · λ</td></tr><tr><td>3</td><td>55.0°</td><td>0.462 nm = 3 · λ</td></tr></table>

在滑块上取 θ ≈ 15.9° 就够了：反射峰只有约 0.2° 宽，稍微偏一点就几乎测不到。各个角度之间的间隔并不相等，因为正弦函数不是直线。

换成波长更短的钼 Kα 射线（λ = 0.071 nm）后，第一个反射移到 θ = 7.2°，60° 以内能容纳六个级次。用氟化锂（LiF）和铜 Kα 射线时，第一个反射在 θ = 22.5°。由此你算出 d = 0.201 nm——也就是说，你测出了原子间的距离。

图下方的读数还给出了以百分数表示的反射强度：在反射峰处最大，在两个反射峰之间明显小得多。探测器始终位于与入射射线成 2θ 的方向：你不仅转动了晶体，探测器也跟着转动。`,
    en: `You illuminated rock salt (NaCl) with lattice plane spacing d = 0.282 nm with copper Kα radiation (λ = 0.154 nm) and turned the glancing angle θ. Almost everywhere the detector stayed dark. Only at certain angles did it light up – and there the readout gave a path difference of exactly 1, 2 and 3 times λ:

<table><tr><th>Order n</th><th>θ</th><th>2 · d · sin θ</th></tr><tr><td>1</td><td>15.85°</td><td>0.154 nm = 1 · λ</td></tr><tr><td>2</td><td>33.1°</td><td>0.308 nm = 2 · λ</td></tr><tr><td>3</td><td>55.0°</td><td>0.462 nm = 3 · λ</td></tr></table>

On the slider θ ≈ 15.9° is enough: the reflections are only about 0.2° wide, and just beside them almost nothing is measured. The angles are not evenly spaced, because the sine is not a straight line.

With the shorter molybdenum Kα radiation (λ = 0.071 nm) the first reflection moved to θ = 7.2°, and below 60° six orders fit in. With lithium fluoride (LiF) and Cu-Kα the first reflection lay at θ = 22.5°. From it you calculated d = 0.201 nm – so you measured the distance between atoms.

The readout below the picture also gives the reflected intensity in per cent. It is largest in a reflection and clearly smaller between the reflections. The detector always stood at the angle 2θ to the incident beam: so you did not only turn the crystal, the detector had to follow.`
  },
  why: {
    de: `Stell dir die Atome als Stapel paralleler **Netzebenen** vor. Jede Ebene wirft einen winzigen Teil der Röntgenstrahlung zurück, und zwar so, dass der Winkel zur Ebene gleich bleibt – wie bei einem Spiegel. Entscheidend ist, was die zurückgeworfenen Wellen miteinander machen.

Der Strahl, der an der zweiten Ebene reflektiert wird, hat einen Umweg gemacht: auf dem Hinweg und auf dem Rückweg je d · sin θ mehr, zusammen **2 · d · sin θ**. Das ist der [[gangunterschied]]. Ist er ein ganzes Vielfaches der [[wellenlaenge]] λ, kommen die Wellen im Gleichtakt am Detektor an und verstärken sich ([[interferenz]]). Das gilt für jedes Paar benachbarter Ebenen, also für alle zugleich.

Warum sind die Reflexe so schmal? Weicht θ nur ein wenig ab, ist der Gangunterschied zwischen zwei Nachbarn fast, aber nicht ganz ein Vielfaches von λ. Über viele Ebenen hinweg summiert sich die kleine Abweichung, bis tiefere Ebenen die Wellen der oberen gerade auslöschen. Je mehr Ebenen mitwirken, desto schärfer der Reflex. Ein Kristall mit Millionen von Ebenen ist deshalb ein feines Messinstrument für Winkel – wie ein Gitter mit sehr vielen Spalten für Licht.

Wichtig ist auch, was **nicht** gebraucht wird: Die Bragg-Bedingung sagt nur, wann sich die Teilwellen verstärken. Wie stark ein Reflex ist, hängt zusätzlich davon ab, wie viel die einzelnen Atome streuen. Die Winkel verraten den Abstand der Ebenen, die Stärken verraten mehr über die Atome in ihnen.

Aus der Bedingung folgt sin θ = n · λ / (2 · d), und der Sinus ist höchstens 1. Reflexe gibt es also nur, wenn λ ≤ 2 · d ist. Für NaCl ist 2 · d = 0,564 nm: Röntgenstrahlen mit 0,154 nm passen, sichtbares Licht mit etwa 500 nm nicht – dafür bräuchte man sin θ ≈ 887. Kürzere Wellenlänge heißt kleinere Winkel und mehr Ordnungen.

Beachte den Winkel: θ ist der Glanzwinkel zur **Netzebene**, nicht zum Lot. Einfallender und reflektierter Strahl bilden je θ mit der Ebene, der Strahl wird insgesamt um 2θ abgelenkt. Darum muss der Detektor doppelt so schnell fahren wie der Kristall.`,
    zh: `把原子想象成一叠平行的**晶面**。每个晶面都把一小部分 X 射线反射回去，与晶面的夹角保持不变——就像镜子一样。关键在于这些反射波之间会发生什么。

在第二个晶面上反射的射线走了一段弯路：去程和回程各多走 d · sin θ，合计 **2 · d · sin θ**。这就是[[gangunterschied]]。如果它是[[wellenlaenge]] λ 的整数倍，各列波便同步到达探测器，相互加强（[[interferenz]]）。每一对相邻晶面都是如此，所以所有晶面同时加强。

为什么反射峰这么窄？θ 稍有偏离时，相邻两面之间的光程差几乎、但不完全是 λ 的整数倍。经过许多晶面，这个小偏差不断累积，直到更深处的晶面恰好把上面晶面的波抵消掉。参与的晶面越多，反射峰越尖锐。因此，含有数百万个晶面的晶体是测量角度的精密仪器——就像有很多条缝的光栅之于光。

同样重要的是什么**不**需要：布拉格条件只说明分波何时相互加强。反射有多强，还取决于各个原子散射得有多厉害。角度告诉你晶面的间距，强度则告诉你更多关于晶面上原子的信息。

由条件得 sin θ = n · λ / (2 · d)，而正弦最大为 1。所以只有当 λ ≤ 2 · d 时才有反射。对 NaCl，2 · d = 0.564 nm：0.154 nm 的 X 射线可以，约 500 nm 的可见光不行——那样需要 sin θ ≈ 887。波长更短，角度更小，级次更多。

注意这个角：θ 是射线与**晶面**的掠射角，不是与法线的夹角。入射射线和反射射线与晶面各成 θ 角，射线总共偏转 2θ。因此探测器的转动速度必须是晶体的两倍。`,
    en: `Picture the atoms as a stack of parallel **lattice planes**. Each plane throws back a tiny part of the X-rays, keeping the angle to the plane – like a mirror. What matters is what the reflected waves do to each other.

The ray reflected at the second plane has made a detour: d · sin θ extra on the way in and on the way out, together **2 · d · sin θ**. That is the [[gangunterschied|path difference]]. If it is a whole multiple of the [[wellenlaenge|wavelength]] λ, the waves arrive at the detector in step and reinforce each other ([[interferenz|interference]]). This holds for every pair of neighbouring planes, so for all at once.

Why are the reflections so narrow? If θ is slightly off, the path difference between two neighbours is almost, but not quite, a multiple of λ. Over many planes the small error adds up until deeper planes just cancel the waves from the upper ones. The more planes contribute, the sharper the reflection. A crystal with millions of planes is therefore a fine instrument for measuring angles – like a grating with very many slits for light.

It is also important what is **not** needed: the Bragg condition only says when the partial waves reinforce each other. How strong a reflection is also depends on how much the individual atoms scatter. The angles reveal the spacing of the planes, the strengths reveal more about the atoms in them.

From the condition, sin θ = n · λ / (2 · d), and the sine is at most 1. So reflections exist only if λ ≤ 2 · d. For NaCl, 2 · d = 0.564 nm: X-rays of 0.154 nm fit, visible light of about 500 nm does not – it would need sin θ ≈ 887. A shorter wavelength means smaller angles and more orders.

Mind the angle: θ is the glancing angle to the **lattice plane**, not to the normal. Incident and reflected ray each make θ with the plane, so the beam is deflected by 2θ in total. That is why the detector has to move twice as fast as the crystal.`
  },
  formula: {
    intro: {
      de: 'Wir lesen den Gangunterschied zweier benachbarter Ebenen aus der Zeichnung ab. Verstärkung tritt auf, wenn er ein ganzes Vielfaches der Wellenlänge ist.',
      zh: '我们从示意图中读出相邻两个晶面的光程差。当它是波长的整数倍时，就出现加强。',
      en: 'We read the path difference of two neighbouring planes from the drawing. Reinforcement occurs when it is a whole multiple of the wavelength.'
    },
    eq: '2 · d · sin θ = n · λ',
    read: {
      de: 'zwei mal Netzebenenabstand mal Sinus des Glanzwinkels gleich n mal Wellenlänge (n = 1, 2, 3 …). Aufgelöst: d = n · λ / (2 · sin θ).',
      zh: '2 乘晶面间距乘掠射角的正弦，等于 n 乘波长（n = 1, 2, 3 …）。解出 d：d = n · λ / (2 · sin θ)。',
      en: 'two times lattice plane spacing times sine of the glancing angle equals n times wavelength (n = 1, 2, 3 …). Solved for d: d = n · λ / (2 · sin θ).'
    },
    symbols: [
      ['d', { de: 'Netzebenenabstand in nm (hier 0,282 nm für NaCl, 0,201 nm für LiF)', zh: '晶面间距，单位 nm（NaCl 为 0.282 nm，LiF 为 0.201 nm）', en: 'lattice plane spacing in nm (here 0.282 nm for NaCl, 0.201 nm for LiF)' }],
      ['θ', { de: 'Glanzwinkel zwischen Strahl und Netzebene', zh: '射线与晶面之间的掠射角', en: 'glancing angle between ray and lattice plane' }],
      ['n', { de: 'Ordnung des Reflexes, eine ganze Zahl 1, 2, 3 …', zh: '反射的级次，整数 1, 2, 3 …', en: 'order of the reflection, a whole number 1, 2, 3 …' }],
      ['λ', { de: 'Wellenlänge der Röntgenstrahlung in nm (Cu-Kα: 0,154 nm, Mo-Kα: 0,071 nm)', zh: 'X 射线的波长，单位 nm（Cu-Kα：0.154 nm，Mo-Kα：0.071 nm）', en: 'wavelength of the X-rays in nm (Cu-Kα: 0.154 nm, Mo-Kα: 0.071 nm)' }]
    ],
    example: {
      de: `**Winkel berechnen:** NaCl, Cu-Kα, zweite Ordnung: sin θ = 2 · 0,154 nm / (2 · 0,282 nm) = 0,546, also θ = **33,1°** – wie im Experiment.

**Abstand berechnen:** LiF, Cu-Kα, erster Reflex bei θ = 22,5°. Mit sin 22,5° = 0,383 ist d = 0,154 nm / (2 · 0,383) = **0,201 nm**.

Bei der Rechnung steckt die Zahl n im Ergebnis: Wer den Reflex für die erste Ordnung hält, obwohl es die zweite war, erhält einen halb so großen Abstand.`,
      zh: `**算角度：** NaCl，Cu-Kα，二级：sin θ = 2 · 0.154 nm / (2 · 0.282 nm) = 0.546，所以 θ = **33.1°**——与实验一致。

**算间距：** LiF，Cu-Kα，第一个反射在 θ = 22.5°。sin 22.5° = 0.383，所以 d = 0.154 nm / (2 · 0.383) = **0.201 nm**。

计算时级次 n 会影响结果：如果把二级反射误认为一级，算出的间距就只有一半。`,
      en: `**Calculating the angle:** NaCl, Cu-Kα, second order: sin θ = 2 · 0.154 nm / (2 · 0.282 nm) = 0.546, so θ = **33.1°** – as in the experiment.

**Calculating the spacing:** LiF, Cu-Kα, first reflection at θ = 22.5°. With sin 22.5° = 0.383, d = 0.154 nm / (2 · 0.383) = **0.201 nm**.

The order n goes into the result: if you take a reflection for first order although it was second, you get a spacing half as large.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kristall wirft die Strahlung unter jedem Winkel zurück, nur unterschiedlich stark.“', zh: '“晶体在任何角度都会反射，只是强弱不同。”', en: '"The crystal reflects the radiation at every angle, only with different strength."' },
      fix: {
        de: 'Einzelne Ebenen reflektieren schon, aber ohne Verstärkung löschen sich die vielen Teilwellen praktisch aus. Messbar viel kommt nur bei den Winkeln der Bragg-Bedingung an – bei NaCl und Cu-Kα nur um 15,85°, 33,1° und 55,0°.',
        zh: '单个晶面确实会反射，但没有加强时，众多分波几乎完全抵消。只有在满足布拉格条件的角度上才测到大量射线——对 NaCl 和 Cu-Kα 只有 15.85°、33.1° 和 55.0° 附近。',
        en: 'Single planes do reflect, but without reinforcement the many partial waves practically cancel. A lot is measured only at the angles of the Bragg condition – for NaCl and Cu-Kα only around 15.85°, 33.1° and 55.0°.'
      }
    },
    {
      claim: { de: '„θ ist der Winkel zum Einfallslot, wie beim Spiegel.“', zh: '“θ 是与入射法线的夹角，就像镜子那样。”', en: '"θ is the angle to the normal, as with a mirror."' },
      fix: {
        de: 'In der Bragg-Gleichung ist θ der Winkel zur **Netzebene**. Der Winkel zwischen einfallendem und reflektiertem Strahl ist 2θ.',
        zh: '在布拉格公式中，θ 是与**晶面**的夹角。入射射线与反射射线之间的夹角是 2θ。',
        en: 'In the Bragg equation θ is the angle to the **lattice plane**. The angle between incident and reflected ray is 2θ.'
      }
    },
    {
      claim: { de: '„Die zweite Ordnung liegt bei doppeltem Winkel, also bei 2 · 15,85° = 31,7°.“', zh: '“二级在两倍的角度，即 2 · 15.85° = 31.7°。”', en: '"The second order lies at double the angle, so at 2 · 15.85° = 31.7°."' },
      fix: {
        de: 'Verdoppelt wird sin θ, nicht θ: sin θ₂ = 2 · sin θ₁ = 0,546. Daraus folgt θ₂ = 33,1°, die dritte Ordnung liegt bei 55,0° statt bei 47,6°.',
        zh: '加倍的是 sin θ，而不是 θ：sin θ₂ = 2 · sin θ₁ = 0.546。由此 θ₂ = 33.1°，三级在 55.0°，而不是 47.6°。',
        en: 'It is sin θ that doubles, not θ: sin θ₂ = 2 · sin θ₁ = 0.546. So θ₂ = 33.1°, and the third order lies at 55.0° instead of 47.6°.'
      }
    },
    {
      claim: { de: '„Kürzere Wellenlänge heißt: Die Reflexe rücken zu größeren Winkeln.“', zh: '“波长越短，反射峰就移向更大的角度。”', en: '"A shorter wavelength means the reflections move to larger angles."' },
      fix: {
        de: 'Es ist umgekehrt: sin θ = n · λ / (2 · d) wird mit kleinerem λ kleiner. Mo-Kα (0,071 nm) liefert den ersten Reflex bei 7,2°, Cu-Kα (0,154 nm) bei 15,85°.',
        zh: '恰好相反：λ 越小，sin θ = n · λ / (2 · d) 越小。Mo-Kα（0.071 nm）的第一个反射在 7.2°，Cu-Kα（0.154 nm）的在 15.85°。',
        en: 'It is the other way round: with smaller λ, sin θ = n · λ / (2 · d) gets smaller. Mo-Kα (0.071 nm) gives the first reflection at 7.2°, Cu-Kα (0.154 nm) at 15.85°.'
      }
    }
  ],
  life: {
    de: `**Kristallstrukturen:** Wer d und die Winkel vieler Reflexe misst, kann daraus die Lage der Atome im Kristall berechnen. So wurden Salze, Metalle, Mineralien und später Proteine aufgeklärt; Röntgenbeugung lieferte auch die Aufnahmen, aus denen die Struktur der DNA abgeleitet wurde.

**Röntgenspektroskopie:** Kennt man d eines Kristalls, lässt sich umgekehrt die Wellenlänge der Strahlung bestimmen. Ein Kristall kann so aus gemischter Röntgenstrahlung genau eine Wellenlänge herausfiltern.

**Geschichte:** Das Verfahren geht auf William Henry Bragg und seinen Sohn William Lawrence Bragg zurück, die es mit Kristallen und Röntgenstrahlung entwickelten. Beide erhielten dafür 1915 den Nobelpreis für Physik. Aufnahmen von Rosalind Franklin aus dem Jahr 1952 (Röntgenbeugung an DNA-Fasern) halfen später, die Doppelhelix zu deuten.

**Qualitätskontrolle:** Pulverdiffraktometer prüfen mit demselben Prinzip, welche kristallinen Stoffe in einer Probe stecken, etwa in Arzneimitteln oder Baustoffen.

**Wellen und Gitter:** Hier hat ein regelmäßiges Gitter aus Atomen die Wellen sortiert. Im nächsten Thema, der Regenbogen, sortiert ein ganz anderes Objekt das Licht: ein einzelner Wassertropfen.`,
    zh: `**晶体结构：** 测出许多反射的 d 和角度，就能算出晶体中原子的位置。盐、金属、矿物，后来还有蛋白质，都是这样被弄清楚的；X 射线衍射还提供了照片，人们据此推出了 DNA 的结构。

**X 射线光谱学：** 已知某晶体的 d，反过来就能测出射线的波长。这样，晶体可以从混合的 X 射线中只挑出一种波长。

**历史：** 这一方法源于威廉·亨利·布拉格和他的儿子威廉·劳伦斯·布拉格，他们用晶体和 X 射线发展出了它。两人因此在 1915 年共同获得诺贝尔物理学奖。罗莎琳德·富兰克林 1952 年拍摄的 DNA 纤维 X 射线衍射照片，后来帮助人们解读出了双螺旋结构。

**质量检验：** 粉末衍射仪用同样的原理检查样品中含有哪些晶体物质，例如药品或建材。

**波与点阵：** 这里是原子构成的规则点阵把波“分拣”出来。下一个主题彩虹中，担任分拣光的是一个完全不同的东西：单个水滴。`,
    en: `**Crystal structures:** if you measure d and the angles of many reflections, you can calculate where the atoms sit in the crystal. This is how salts, metals, minerals and later proteins were worked out; X-ray diffraction also provided the pictures from which the structure of DNA was deduced.

**X-ray spectroscopy:** if you know d of a crystal, you can turn it round and determine the wavelength of the radiation. A crystal can thus pick exactly one wavelength out of mixed X-rays.

**History:** the method goes back to William Henry Bragg and his son William Lawrence Bragg, who developed it with crystals and X-rays. Both received the 1915 Nobel Prize in Physics for it. Rosalind Franklin's 1952 pictures (X-ray diffraction of DNA fibres) later helped to interpret the double helix.

**Quality control:** powder diffractometers use the same principle to check which crystalline substances a sample contains, for example in medicines or building materials.

**Waves and lattices:** here a regular lattice of atoms sorted the waves. In the next topic, the rainbow, a very different object sorts the light: a single water drop.`
  },
  quiz: [
    {
      q: { de: 'NaCl (d = 0,282 nm) wird mit Mo-Kα (λ = 0,071 nm) bestrahlt. Bei welchem Glanzwinkel liegt der Reflex zweiter Ordnung?', zh: '用 Mo-Kα（λ = 0.071 nm）照射 NaCl（d = 0.282 nm）。二级反射的掠射角是多少？', en: 'NaCl (d = 0.282 nm) is irradiated with Mo-Kα (λ = 0.071 nm). At which glancing angle does the second-order reflection lie?' },
      options: [
        { de: '14,6°', zh: '14.6°', en: '14.6°' },
        { de: '7,2°', zh: '7.2°', en: '7.2°' },
        { de: '29,2°', zh: '29.2°', en: '29.2°' },
        { de: '15,85°', zh: '15.85°', en: '15.85°' }
      ],
      answer: 0,
      explain: { de: 'sin θ = 2 · 0,071 / (2 · 0,282) = 0,252, also θ = 14,6°. 7,2° ist die erste Ordnung, 29,2° käme vom falschen Verdoppeln des Winkels.', zh: 'sin θ = 2 · 0.071 / (2 · 0.282) = 0.252，所以 θ = 14.6°。7.2° 是一级；29.2° 来自错误地把角度加倍。', en: 'sin θ = 2 · 0.071 / (2 · 0.282) = 0.252, so θ = 14.6°. 7.2° is the first order; 29.2° would come from wrongly doubling the angle.' }
    },
    {
      q: { de: 'Ein Kristall hat den Netzebenenabstand d = 0,282 nm, der Glanzwinkel darf bis 90° gehen. Welche Strahlung zeigt in keiner Ordnung einen Bragg-Reflex?', zh: '某晶体的晶面间距 d = 0.282 nm，掠射角可以达到 90°。哪种射线在任何级次上都不出现布拉格反射？', en: 'A crystal has the lattice plane spacing d = 0.282 nm, and the glancing angle may go up to 90°. Which radiation shows no Bragg reflection in any order?' },
      options: [
        { de: 'λ = 0,60 nm', zh: 'λ = 0.60 nm', en: 'λ = 0.60 nm' },
        { de: 'λ = 0,30 nm', zh: 'λ = 0.30 nm', en: 'λ = 0.30 nm' },
        { de: 'λ = 0,154 nm', zh: 'λ = 0.154 nm', en: 'λ = 0.154 nm' },
        { de: 'λ = 0,071 nm', zh: 'λ = 0.071 nm', en: 'λ = 0.071 nm' }
      ],
      answer: 0,
      explain: { de: 'Es muss λ ≤ 2 · d = 0,564 nm sein, sonst wäre schon für n = 1 der Sinus größer als 1. Nur 0,60 nm ist länger.', zh: '必须满足 λ ≤ 2 · d = 0.564 nm，否则 n = 1 时正弦就已大于 1。只有 0.60 nm 比它长。', en: 'λ ≤ 2 · d = 0.564 nm is required, otherwise the sine would already exceed 1 for n = 1. Only 0.60 nm is longer.' }
    },
    {
      q: { de: 'Mit Cu-Kα (0,154 nm) liegt der erste Reflex einer Probe bei θ = 30°. Wie groß ist der Netzebenenabstand?', zh: '用 Cu-Kα（0.154 nm）照射某样品，第一个反射在 θ = 30°。晶面间距是多少？', en: 'With Cu-Kα (0.154 nm) the first reflection of a sample lies at θ = 30°. What is the lattice plane spacing?' },
      options: [
        { de: '0,154 nm', zh: '0.154 nm', en: '0.154 nm' },
        { de: '0,077 nm', zh: '0.077 nm', en: '0.077 nm' },
        { de: '0,308 nm', zh: '0.308 nm', en: '0.308 nm' },
        { de: '0,133 nm', zh: '0.133 nm', en: '0.133 nm' }
      ],
      answer: 0,
      explain: { de: 'd = λ / (2 · sin 30°) = 0,154 nm / (2 · 0,5) = 0,154 nm. 0,077 nm teilt einmal zu viel durch 2, 0,308 nm das Verdoppeln an der falschen Stelle.', zh: 'd = λ / (2 · sin 30°) = 0.154 nm / (2 · 0.5) = 0.154 nm。0.077 nm 是多除了一个 2，0.308 nm 是把 2 乘到了错误的位置。', en: 'd = λ / (2 · sin 30°) = 0.154 nm / (2 · 0.5) = 0.154 nm. 0.077 nm divides by 2 once too often, 0.308 nm puts the 2 in the wrong place.' }
    }
  ],
  ledger: [
    { v: 0.154, calc: () => 2 * 0.282 * Math.sin(Math.asin(0.154 / 0.564)), note: '2 d sin θ1 = λ (nm)' },
    { v: 0.308, calc: () => 2 * 0.282 * Math.sin(33.1 * Math.PI / 180), note: '2 d sin θ2 = 2λ (nm)' },
    { v: 0.462, calc: () => 2 * 0.282 * Math.sin(55.0 * Math.PI / 180), note: '2 d sin θ3 = 3λ (nm)' },
    { v: 15.85, calc: () => Math.asin(0.154 / 0.564) * 180 / Math.PI, note: 'θ1 NaCl Cu (deg)' },
    { v: 33.1, calc: () => Math.asin(2 * 0.154 / 0.564) * 180 / Math.PI, note: 'θ2 NaCl Cu' },
    { v: 55.0, calc: () => Math.asin(3 * 0.154 / 0.564) * 180 / Math.PI, note: 'θ3 NaCl Cu' },
    { v: 7.2, calc: () => Math.asin(0.071 / 0.564) * 180 / Math.PI, note: 'θ1 NaCl Mo' },
    { v: 14.6, calc: () => Math.asin(2 * 0.071 / 0.564) * 180 / Math.PI, note: 'θ2 NaCl Mo' },
    { v: 29.2, calc: () => 2 * 14.6, note: 'wrong doubling of the angle (distractor)' },
    { v: 22.5, calc: () => Math.asin(0.154 / 0.402) * 180 / Math.PI, note: 'θ1 LiF Cu' },
    { v: 0.201, calc: () => 0.154 / (2 * Math.sin(22.5 * Math.PI / 180)), note: 'd LiF (nm)' },
    { v: 0.383, calc: () => Math.sin(22.5 * Math.PI / 180), note: 'sin 22.5°' },
    { v: 0.546, calc: () => 2 * 0.154 / 0.564, note: 'sin θ2 NaCl Cu' },
    { v: 0.252, calc: () => 2 * 0.071 / 0.564, note: 'sin θ2 NaCl Mo' },
    { v: 0.564, calc: () => 2 * 0.282, note: '2 d NaCl (nm)' },
    { v: 47.6, calc: () => 3 * 15.85, note: 'wrong 3 · θ1' },
    { v: 31.7, calc: () => 2 * 15.85, note: 'wrong 2 · θ1' },
    { v: 887, calc: () => 500 / 0.564, note: 'sin θ needed for 500 nm light on NaCl' },
    { v: 6, calc: () => { let n = 0; for (let k = 1; k * 0.071 / 0.564 <= Math.sin(60 * Math.PI / 180); k++) n = k; return n; }, note: 'orders below 60° for Mo on NaCl' },
    { v: 0.077, calc: () => 0.154 / 2, note: 'distractor' },
    { v: 0.133, calc: () => 0.154 * Math.cos(30 * Math.PI / 180), note: 'distractor' }
  ]
});
