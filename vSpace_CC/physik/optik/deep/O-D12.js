/* O-D12 · Wissen: Die Glasfaser / 光纤 / The optical fibre */
Lab.deep({
  id: 'O-D12',
  lead: {
    de: 'Eine Glasfaser führt Licht durch [[totalreflexion|Totalreflexion]] an der Grenze zwischen Kern (n = 1,50) und Mantel (n = 1,48). Das klappt nur, wenn das Licht flach genug auf diese Grenze trifft – daraus folgt ein größter Einfallswinkel an der Stirnfläche, der **Akzeptanzwinkel** (hier 14,1°). Und weil steile Strahlen längere Wege haben, laufen Lichtpulse auseinander.',
    zh: '光纤依靠纤芯（n = 1.50）与包层（n = 1.48）界面上的[[totalreflexion|全反射]]来传导光。只有当光射到这个界面时足够“平”，才会发生全反射——由此得到端面上的最大入射角，即**接收角**（这里是 14.1°）。又因为倾斜的光线路程更长，光脉冲会在传播中展宽。',
    en: 'An optical fibre guides light by [[totalreflexion|total internal reflection]] at the boundary between core (n = 1.50) and cladding (n = 1.48). This only works if the light meets that boundary at a shallow enough angle – which gives a largest angle of incidence at the end face, the **acceptance angle** (here 14.1°). And because steep rays take longer paths, light pulses spread out.'
  },
  seen: {
    de: `Der Laser strahlte aus der Luft schräg in die Stirnfläche der Stufenindexfaser. Bei 5° lief das Licht im Zickzack durch den Kern. Bei 25° ging es verloren: Es traf die Wand zu steil und trat in den Mantel aus.

Dann hast du den Winkel Grad für Grad erhöht und die Grenze gefunden:

<table><tr><th>Mantel</th><th>noch geführt bis</th><th>verloren ab</th><th>Akzeptanzwinkel</th></tr><tr><td>n = 1,48</td><td>14°</td><td>15°</td><td>14,1°</td></tr><tr><td>n = 1,46</td><td>20°</td><td>21°</td><td>20,1°</td></tr></table>

Der Mantel mit dem kleineren n = 1,46 lässt also steilere Strahlen zu, weil der Brechzahlunterschied größer ist.

Danach ging es um die Laufzeit. Der 14°-Strahl kam in der Stufenindexfaser pro Kilometer **66 ns** nach dem Achsenstrahl an. In der Gradientenindexfaser (Brechzahl in der Mitte 1,50, außen 1,48) war es bei 14° nur noch **0,44 ns** – etwa 150-mal weniger.`,
    zh: `激光从空气中斜着射入阶跃折射率光纤的端面。5° 时，光在纤芯中沿锯齿形前进。25° 时光丢失了：它射到界面上太陡，进入了包层。

然后你一度一度地增大角度，找到了界限：

<table><tr><th>包层</th><th>仍能传输到</th><th>从此开始丢失</th><th>接收角</th></tr><tr><td>n = 1.48</td><td>14°</td><td>15°</td><td>14.1°</td></tr><tr><td>n = 1.46</td><td>20°</td><td>21°</td><td>20.1°</td></tr></table>

n = 1.46 的包层允许更倾斜的光线，因为折射率之差更大。

接着研究传播时间。在阶跃折射率光纤中，14° 光线每公里比轴向光线晚 **66 ns** 到达。在渐变折射率光纤（中心折射率 1.50，外侧 1.48）中，14° 时只有 **0.44 ns**——大约少了 150 倍。`,
    en: `The laser shone from the air at a slant onto the end face of the step-index fibre. At 5° the light ran through the core in a zigzag. At 25° it was lost: it hit the wall too steeply and passed into the cladding.

Then you raised the angle degree by degree and found the limit:

<table><tr><th>Cladding</th><th>still guided up to</th><th>lost from</th><th>acceptance angle</th></tr><tr><td>n = 1.48</td><td>14°</td><td>15°</td><td>14.1°</td></tr><tr><td>n = 1.46</td><td>20°</td><td>21°</td><td>20.1°</td></tr></table>

So the cladding with the smaller n = 1.46 allows steeper rays, because the difference of the refractive indices is larger.

After that came the travel time. In the step-index fibre the 14° ray arrived **66 ns** per kilometre after the axial ray. In the graded-index fibre (index 1.50 in the centre, 1.48 outside) it was only **0.44 ns** at 14° – about 150 times less.`
  },
  why: {
    de: `Wenn Licht von Glas mit größerem n auf Glas mit kleinerem n trifft, gibt es einen Grenzwinkel: Trifft es flacher auf die Grenze, wird es nicht mehr durchgelassen, sondern vollständig zurückgeworfen – Totalreflexion. Im Inneren der Faser kommt es darauf an, wie steil der Strahl zur **Faserachse** läuft. Je steiler er zur Achse läuft, desto **steiler** (kleinerer Einfallswinkel zum Lot) trifft er die Wand und desto eher geht er durch. Ein Strahl entlang der Achse trifft die Wand gar nicht.

Beim Eintritt wird der Strahl an der Stirnfläche zum Lot hin gebrochen: Er läuft im Glas flacher zur Achse, als er von außen ankommt: Sein Winkel β zur Achse ist kleiner als der Einfallswinkel α. Der größte Winkel α, bei dem die Wand gerade noch total reflektiert, ist der Akzeptanzwinkel. Je kleiner die Brechzahl des Mantels, desto kleiner der Grenzwinkel an der Wand und desto größer der Akzeptanzwinkel.

Die zweite Seite ist die Laufzeit. Das Licht ist im Kern langsamer als im Vakuum, nämlich c / n. Ein Strahl im Zickzack legt für jeden Kilometer Faser einen längeren Weg zurück als der Achsenstrahl und kommt später an. Ein Datenpuls enthält Licht unter vielen Winkeln – er wird breiter (**Modendispersion**). Sind zwei Pulse zu dicht hintereinander, verschwimmen sie zu einem.

Die Gradientenindexfaser löst das mit einem Trick: In der Mitte ist n am größten, nach außen nimmt es ab. Ein Strahl, der von der Achse wegläuft, kommt in Glas mit kleinerem n, wo das Licht **schneller** ist. Der längere Weg wird fast genau durch die höhere Geschwindigkeit ausgeglichen. Der Strahl läuft auf einer Wellenlinie statt im Zickzack.

Für sehr lange Strecken wird der Kern so dünn (etwa 9 µm), dass nur noch ein einziger Lichtweg möglich ist – die Monomodefaser. Dann gibt es diesen Laufzeitunterschied gar nicht mehr.`,
    zh: `当光从折射率较大的玻璃射向折射率较小的玻璃时，存在一个临界角：若光射到界面时比这更“平”，就不再透射，而是被完全反射回来——全反射。在光纤内部，关键是光线与**光纤轴**的夹角有多大。夹角越大，它射到界面时就越“陡”（与法线夹角越小），越容易穿过界面。沿轴线的光线根本不会碰到界面。

光射入时在端面上向法线偏折：它在玻璃中与轴线的夹角比从外面射来时的入射角 α 小。使界面恰好还能发生全反射的最大 α 就是接收角。包层折射率越小，界面上的临界角越小，接收角就越大。

另一方面是传播时间。光在纤芯中比在真空中慢，速度是 c / n。走锯齿形路径的光线每公里光纤的路程比轴向光线长，所以到得晚。一个数据脉冲包含许多角度的光——它会展宽（**模式色散**）。两个脉冲靠得太近，就会混成一个。

渐变折射率光纤用一个办法解决：中心 n 最大，向外减小。远离轴线的光线进入 n 较小的玻璃，那里光**更快**。较长的路程几乎恰好被较大的速度抵消。光线沿波浪线而不是锯齿线前进。

对于很长的线路，纤芯做得极细（约 9 µm），只剩一条光路——单模光纤。这时就根本没有这种传播时间差了。`,
    en: `When light goes from glass with a larger n to glass with a smaller n, there is a critical angle: if it meets the boundary at a shallower angle than that, it is no longer let through but thrown back completely – total internal reflection. Inside the fibre what matters is how steeply the ray runs to the **fibre axis**. The steeper it runs to the axis, the **more steeply** (smaller angle of incidence to the normal) it hits the wall and the sooner it gets through. A ray along the axis never hits the wall at all.

On entering, the ray is refracted towards the normal at the end face: in the glass it runs less steeply to the axis than the angle of incidence α it arrives with. The largest α at which the wall still just reflects totally is the acceptance angle. The smaller the refractive index of the cladding, the smaller the critical angle at the wall and the larger the acceptance angle.

The second side is the travel time. In the core light is slower than in vacuum, namely c / n. A ray in a zigzag covers a longer path than the axial ray for every kilometre of fibre and arrives later. A data pulse contains light at many angles – it becomes broader (**modal dispersion**). If two pulses follow too closely, they blur into one.

The graded-index fibre solves this with a trick: n is largest in the centre and decreases outwards. A ray that runs away from the axis enters glass with a smaller n, where light is **faster**. The longer path is almost exactly made up for by the higher speed. The ray runs on a wavy line instead of a zigzag.

For very long links the core is made so thin (about 9 µm) that only a single light path is possible – the single-mode fibre. Then this travel-time difference does not exist at all.`
  },
  formula: {
    intro: {
      de: 'Zwei Schritte: Erst das Brechungsgesetz an der Stirnfläche, dann die Bedingung für Totalreflexion an der Wand. Der Strahl läuft im Kern unter dem Winkel β zur Achse, an der Wand ist der Einfallswinkel also 90° − β.',
      zh: '分两步：先在端面上用折射定律，再用界面上全反射的条件。光线在纤芯中与轴线成角 β，因此在界面上的入射角是 90° − β。',
      en: 'Two steps: first the law of refraction at the end face, then the condition for total internal reflection at the wall. In the core the ray runs at angle β to the axis, so at the wall the angle of incidence is 90° − β.'
    },
    eq: 'sin α_max = √(n_Kern² − n_Mantel²)',
    read: {
      de: 'Sinus von α max gleich Wurzel aus (n Kern zum Quadrat minus n Mantel zum Quadrat). Die rechte Seite heißt numerische Apertur.',
      zh: 'sin α_max 等于 (n_芯 的平方减 n_包层 的平方) 的平方根。右边叫数值孔径。',
      en: 'sine of alpha max equals the square root of (n core squared minus n cladding squared). The right-hand side is the numerical aperture.'
    },
    symbols: [
      ['α_max', { de: 'größter Einfallswinkel an der Stirnfläche (aus Luft), in Grad', zh: '端面上（从空气入射）的最大入射角，单位度', en: 'largest angle of incidence at the end face (from air), in degrees' }],
      ['n_Kern', { de: 'Brechzahl des Kerns (hier 1,50)', zh: '纤芯折射率（这里 1.50）', en: 'refractive index of the core (here 1.50)' }],
      ['n_Mantel', { de: 'Brechzahl des Mantels (hier 1,48 oder 1,46)', zh: '包层折射率（这里 1.48 或 1.46）', en: 'refractive index of the cladding (here 1.48 or 1.46)' }]
    ],
    example: {
      de: `Brechung an der Stirnfläche: sin α = n_Kern · sin β.

Totalreflexion an der Wand: sin(90° − β) ≥ n_Mantel / n_Kern, also cos β ≥ n_Mantel / n_Kern. Mit 1,48 / 1,50 = 0,9867 ist der Grenzwinkel an der Wand 80,6°, also β höchstens 9,4°.

Umgeformt: sin β ≤ √(1 − n_Mantel² / n_Kern²). Mit sin α = n_Kern · sin β ergibt sich die Formel oben.

Zahlen: n_Kern² = 2,25, n_Mantel² = 2,19 (für 1,48). Die Differenz ist 0,06 – also sin α_max = √0,06 = **0,244**, α_max = **14,1°**. Für 1,46: √(2,25 − 2,13) = 0,344, also **20,1°**.

Laufzeit: Für den Achsenstrahl braucht 1 km Faser 5 µs (n / c = 5 ns pro Meter). Der 14°-Strahl läuft mit sin β = sin 14° / 1,50 = 0,161, also β = 9,3°, und legt pro Kilometer 1 / cos β = 1,0133 km zurück. Der Mehrweg ist 13 m, die Verspätung etwa **66 ns**. Ab dann gilt: Nach 3 km ist die Verspätung dreimal so groß.`,
      zh: `端面上的折射：sin α = n_芯 · sin β。

界面上的全反射：sin(90° − β) ≥ n_包层 / n_芯，即 cos β ≥ n_包层 / n_芯。1.48 / 1.50 = 0.9867，所以界面上的临界角是 80.6°，β 最大为 9.4°。

变形：sin β ≤ √(1 − n_包层² / n_芯²)。再用 sin α = n_芯 · sin β，就得到上面的公式。

代入数字：n_芯² = 2.25，n_包层² = 2.19（1.48 时）。差为 0.06——所以 sin α_max = √0.06 = **0.244**，α_max = **14.1°**。1.46 时：√(2.25 − 2.13) = 0.344，即 **20.1°**。

传播时间：轴向光线走 1 km 光纤需要 5 µs（n / c = 每米 5 ns）。14° 光线满足 sin β = sin 14° / 1.50 = 0.161，β = 9.3°，每公里实际走 1 / cos β = 1.0133 km。多走 13 m，延迟约 **66 ns**。此后：3 km 后的延迟是三倍。`,
      en: `Refraction at the end face: sin α = n_core · sin β.

Total internal reflection at the wall: sin(90° − β) ≥ n_cladding / n_core, so cos β ≥ n_cladding / n_core. With 1.48 / 1.50 = 0.9867 the critical angle at the wall is 80.6°, so β is at most 9.4°.

Rearranged: sin β ≤ √(1 − n_cladding² / n_core²). With sin α = n_core · sin β this gives the formula above.

Numbers: n_core² = 2.25, n_cladding² = 2.19 (for 1.48). The difference is 0.06 – so sin α_max = √0.06 = **0.244**, α_max = **14.1°**. For 1.46: √(2.25 − 2.13) = 0.344, so **20.1°**.

Travel time: for the axial ray 1 km of fibre takes 5 µs (n / c = 5 ns per metre). The 14° ray has sin β = sin 14° / 1.50 = 0.161, so β = 9.3°, and covers 1 / cos β = 1.0133 km per kilometre. The extra path is 13 m, the delay about **66 ns**. From there on: after 3 km the delay is three times as large.`
    },
    deeper: {
      de: 'Für die Gradientenindexfaser nutzt das Experiment die Näherung Verspätung ≈ (n_Kern · L / c) · Δ² / 2 · (sin α / NA)² mit Δ = (n_Kern − n_Mantel) / n_Kern = 0,0133 und NA = 0,244. Für 14° und L = 1 km: 5000 ns · 0,0133² / 2 · 0,982 ≈ 0,44 ns. Zum Vergleich: Für den steilsten noch geführten Strahl in der Stufenindexfaser gilt ungefähr Verspätung ≈ (n_Kern · L / c) · (n_Kern / n_Mantel − 1) = 5000 ns · 0,0135 ≈ 68 ns pro km; der 14°-Strahl liegt knapp darunter (66 ns). Das Quadrat von Δ zeigt, warum der Ausgleich so gut ist: Der Fehler ist von zweiter Ordnung, nicht von erster.',
      zh: '对渐变折射率光纤，实验用的近似是：延迟 ≈ (n_芯 · L / c) · Δ² / 2 · (sin α / NA)²，其中 Δ = (n_芯 − n_包层) / n_芯 = 0.0133，NA = 0.244。14° 且 L = 1 km 时：5000 ns · 0.0133² / 2 · 0.982 ≈ 0.44 ns。作为对比：阶跃折射率光纤中仍能传输的最倾斜光线，延迟约为 (n_芯 · L / c) · (n_芯 / n_包层 − 1) = 5000 ns · 0.0135 ≈ 68 ns/km；14° 光线略小于此值（66 ns）。Δ 的平方说明了为什么补偿如此之好：剩下的误差是二阶的，而不是一阶的。',
      en: 'For the graded-index fibre the experiment uses the approximation delay ≈ (n_core · L / c) · Δ² / 2 · (sin α / NA)² with Δ = (n_core − n_cladding) / n_core = 0.0133 and NA = 0.244. For 14° and L = 1 km: 5000 ns · 0.0133² / 2 · 0.982 ≈ 0.44 ns. For comparison: for the steepest ray still guided in the step-index fibre, delay ≈ (n_core · L / c) · (n_core / n_cladding − 1) = 5000 ns · 0.0135 ≈ 68 ns per km; the 14° ray is just below that (66 ns). The square of Δ shows why the compensation is so good: the error is of second order, not first.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Licht wird an der Stirnfläche total reflektiert, wenn man zu steil einstrahlt.“', zh: '“光射得太斜时，在端面上就会发生全反射。”', en: '"If you shine in too steeply, the light is totally reflected at the end face."' },
      fix: {
        de: 'Am Übergang von Luft (n = 1) in Glas gibt es keine Totalreflexion – Licht von Luft ins Glas wird immer zum Lot hin gebrochen und tritt ein. Verloren geht es erst an der **Wand**: Dort ist der Einfallswinkel zu klein für Totalreflexion, und das Licht tritt in den Mantel aus.',
        zh: '从空气（n = 1）进入玻璃的界面上不会发生全反射——从空气进入玻璃的光总是向法线偏折并进入。光是在**界面**（纤芯与包层之间）上丢失的：那里入射角对全反射来说太小，光就进入了包层。',
        en: 'At the transition from air (n = 1) into glass there is no total internal reflection – light going from air into glass is always refracted towards the normal and enters. It is lost only at the **wall**: there the angle of incidence is too small for total reflection, and the light passes into the cladding.'
      }
    },
    {
      claim: { de: '„Je steiler das Licht in die Faser einfällt, desto sicherer bleibt es im Kern.“', zh: '“光射入光纤时越斜，就越能留在纤芯里。”', en: '"The more steeply the light enters the fibre, the more surely it stays in the core."' },
      fix: {
        de: 'Es ist umgekehrt: „Steil zur Achse“ heißt „kleiner Einfallswinkel an der Wand“. Totalreflexion braucht einen **großen** Einfallswinkel zum Lot an der Wand, also einen **kleinen** Winkel zur Achse. Wer zu steil einstrahlt, verliert das Licht: Ab 15° geht es im Experiment verloren.',
        zh: '正好相反：“与轴线夹角大”意味着“射到界面时入射角小”。全反射需要界面上**大**的入射角，也就是与轴线的**小**夹角。射得太斜光就丢了：实验中从 15° 起光就丢失了。',
        en: 'It is the other way round: "steep to the axis" means a small angle of incidence at the wall. Total reflection needs a **large** angle of incidence to the normal at the wall, i.e. a **small** angle to the axis. Shine in too steeply and the light is lost: in the experiment it is lost from 15° on.'
      }
    },
    {
      claim: { de: '„Der Mantel führt das Licht, deshalb muss er das größere n haben.“', zh: '“包层负责导光，所以它的折射率必须更大。”', en: '"The cladding guides the light, so it needs the larger n."' },
      fix: {
        de: 'Totalreflexion gibt es nur beim Übergang zu **kleinerem** n. Der Kern hat das größere n (1,50), der Mantel das kleinere (1,48). Hätte der Mantel das größere n, würde das Licht immer in ihn hineingebrochen.',
        zh: '全反射只发生在射向折射率**更小**的介质时。纤芯的折射率更大（1.50），包层的更小（1.48）。如果包层折射率更大，光就总会被折射进包层。',
        en: 'Total internal reflection only happens at a transition to a **smaller** n. The core has the larger n (1.50), the cladding the smaller (1.48). If the cladding had the larger n, the light would always be refracted into it.'
      }
    },
    {
      claim: { de: '„Die Gradientenindexfaser ist schneller, weil das Licht dort einen kürzeren Weg hat.“', zh: '“渐变折射率光纤更快，因为光在里面路程更短。”', en: '"The graded-index fibre is faster because the light takes a shorter path there."' },
      fix: {
        de: 'Der Weg der schrägen Strahlen ist weiterhin länger als der Achsenweg. Aber sie laufen außen durch Glas mit kleinerem n, in dem Licht schneller ist. Es gleicht sich fast genau aus: nur 0,44 ns statt 66 ns pro Kilometer.',
        zh: '倾斜光线的路程仍然比轴向的长。但它们在外侧穿过折射率较小的玻璃，光在其中更快。两者几乎正好抵消：每公里只有 0.44 ns，而不是 66 ns。',
        en: 'The path of the oblique rays is still longer than the axial one. But they run outside through glass with a smaller n, in which light is faster. It nearly cancels: only 0.44 ns instead of 66 ns per kilometre.'
      }
    }
  ],
  life: {
    de: `**Internet und Telefon:** Die Fernverbindungen zwischen Städten und Kontinenten laufen über Glasfaserkabel. Für lange Strecken verwendet man Monomodefasern; Mehrmodenfasern mit dickerem Kern (etwa 50 µm) und Gradientenindex dienen meist für kurze Strecken, zum Beispiel in Gebäuden und Rechenzentren.

**Medizin:** Ein flexibles Endoskop leitet Licht durch ein Bündel dünner Fasern in den Körper und das Bild wieder heraus. Die Fasern sind dort deshalb so wichtig, weil sie sich biegen lassen, ohne das Licht zu verlieren – solange der Knick nicht zu eng ist.

**Dein Alltag:** Manche Lichtleiter in Geräten und Spielzeug nutzen dasselbe Prinzip: Das Licht bleibt im Material, weil es innen total reflektiert wird.

**Im nächsten Experiment** untersuchst du, was passiert, wenn Licht in einen Kristall eintritt: die Doppelbrechung.`,
    zh: `**互联网与电话：** 城市之间、大洲之间的远程线路使用光纤电缆。长距离线路用单模光纤；纤芯较粗（约 50 µm）的渐变折射率多模光纤多用于短距离，例如楼宇和数据中心内部。

**医学：** 柔性内窥镜通过一束细光纤把光送入体内，再把图像传出来。光纤之所以重要，是因为它可以弯曲而不丢失光——只要弯折不太急。

**日常生活：** 一些设备和玩具中的导光件用的也是同一个原理：光留在材料里，因为它在内部被全反射。

**下一个实验**里你要研究光射入晶体时会发生什么：双折射。`,
    en: `**Internet and telephone:** the long links between cities and continents run through optical-fibre cables. For long distances single-mode fibres are used; multimode fibres with a thicker core (about 50 µm) and graded index mostly serve short distances, for example inside buildings and data centres.

**Medicine:** a flexible endoscope carries light through a bundle of thin fibres into the body and the image back out. The fibres matter there because they can be bent without losing the light – as long as the bend is not too tight.

**Everyday life:** some light guides in devices and toys use the same principle: the light stays in the material because it is totally reflected on the inside.

**In the next experiment** you investigate what happens when light enters a crystal: birefringence.`
  },
  quiz: [
    {
      q: { de: 'Eine Stufenindexfaser hat einen Kern mit n = 1,60 und einen Mantel mit n = 1,50. Der Laser strahlt aus der Luft ein. Wie groß ist ungefähr der Akzeptanzwinkel?', zh: '一根阶跃折射率光纤的纤芯 n = 1.60，包层 n = 1.50。激光从空气射入。接收角大约是多少？', en: 'A step-index fibre has a core with n = 1.60 and a cladding with n = 1.50. The laser shines in from air. About how large is the acceptance angle?' },
      options: [
        { de: '34°', zh: '34°', en: '34°' },
        { de: '14°', zh: '14°', en: '14°' },
        { de: '6°', zh: '6°', en: '6°' },
        { de: '90°', zh: '90°', en: '90°' }
      ],
      answer: 0,
      explain: { de: 'sin α = √(1,60² − 1,50²) = √(2,56 − 2,25) = √0,31 = 0,557, also α ≈ 34°. 90° gäbe es nur, wenn die Wurzel mindestens 1 wäre.', zh: 'sin α = √(1.60² − 1.50²) = √(2.56 − 2.25) = √0.31 = 0.557，所以 α ≈ 34°。只有根号值不小于 1 时才会得到 90°。', en: 'sin α = √(1.60² − 1.50²) = √(2.56 − 2.25) = √0.31 = 0.557, so α ≈ 34°. You would only get 90° if the root were at least 1.' }
    },
    {
      q: { de: 'In der Stufenindexfaser (Kern 1,50, Mantel 1,48) kommt der 14°-Strahl pro Kilometer 66 ns nach dem Achsenstrahl an. Wie groß ist der Abstand nach 10 km?', zh: '在阶跃折射率光纤（纤芯 1.50，包层 1.48）中，14° 光线每公里比轴向光线晚 66 ns 到达。10 km 后相差多少？', en: 'In the step-index fibre (core 1.50, cladding 1.48) the 14° ray arrives 66 ns per kilometre after the axial ray. How large is the gap after 10 km?' },
      options: [
        { de: '660 ns', zh: '660 ns', en: '660 ns' },
        { de: '66 ns', zh: '66 ns', en: '66 ns' },
        { de: '6,6 ns', zh: '6.6 ns', en: '6.6 ns' }
      ],
      answer: 0,
      explain: { de: 'Beide Laufzeiten wachsen proportional zur Länge, also auch ihr Unterschied: 10 · 66 ns = 660 ns.', zh: '两条光路的传播时间都与长度成正比，它们的差也是：10 · 66 ns = 660 ns。', en: 'Both travel times grow in proportion to the length, and so does their difference: 10 · 66 ns = 660 ns.' }
    },
    {
      q: { de: 'Der Laser strahlt aus der Luft unter 20° auf die Stirnfläche der Stufenindexfaser mit Kern 1,50 und Mantel 1,48. Was geschieht?', zh: '激光从空气以 20° 射到纤芯 1.50、包层 1.48 的阶跃折射率光纤的端面。会发生什么？', en: 'The laser shines from air at 20° onto the end face of the step-index fibre with core 1.50 and cladding 1.48. What happens?' },
      options: [
        { de: 'Das Licht tritt an der Wand in den Mantel aus und geht verloren, weil 20° größer als der Akzeptanzwinkel 14,1° ist.', zh: '光在界面处进入包层而丢失，因为 20° 大于接收角 14.1°。', en: 'The light passes into the cladding at the wall and is lost, because 20° is larger than the acceptance angle 14.1°.' },
        { de: 'Das Licht wird an der Stirnfläche total reflektiert.', zh: '光在端面被全反射。', en: 'The light is totally reflected at the end face.' },
        { de: 'Das Licht wird geführt, weil 20° kleiner als 90° ist.', zh: '光被传输，因为 20° 小于 90°。', en: 'The light is guided, because 20° is smaller than 90°.' }
      ],
      answer: 0,
      explain: { de: 'Der Akzeptanzwinkel dieser Faser ist 14,1°. Bei größerem Winkel läuft der Strahl im Kern zu steil, der Einfallswinkel an der Wand unterschreitet den Grenzwinkel, und das Licht tritt in den Mantel aus. Nur mit dem Mantel 1,46 (20,1°) würden 20° noch geführt.', zh: '这根光纤的接收角是 14.1°。角度更大时光线在纤芯中太斜，界面上的入射角小于临界角，光进入包层。只有包层为 1.46（20.1°）时 20° 才还能传输。', en: 'The acceptance angle of this fibre is 14.1°. At a larger angle the ray runs too steeply in the core, the angle of incidence at the wall falls below the critical angle, and the light enters the cladding. Only with the 1.46 cladding (20.1°) would 20° still be guided.' }
    }
  ],
  ledger: [
    { v: 0.244, calc: () => Math.sqrt(1.5 ** 2 - 1.48 ** 2), approx: true, note: 'NA for core 1.50 / cladding 1.48' },
    { v: 14.1, calc: () => Math.asin(Math.sqrt(1.5 ** 2 - 1.48 ** 2)) * 180 / Math.PI, note: 'acceptance angle g148 in degrees' },
    { v: 20.1, calc: () => Math.asin(Math.sqrt(1.5 ** 2 - 1.46 ** 2)) * 180 / Math.PI, note: 'acceptance angle g146 in degrees' },
    { v: 0.344, calc: () => Math.sqrt(1.5 ** 2 - 1.46 ** 2), note: 'NA for 1.46' },
    { v: 2.25, calc: () => 1.5 ** 2, note: 'n core squared' },
    { v: 2.19, calc: () => 1.48 ** 2, note: 'n cladding squared (1.48)' },
    { v: 2.13, calc: () => 1.46 ** 2, note: 'n cladding squared (1.46)' },
    { v: 0.06, calc: () => 1.5 ** 2 - 1.48 ** 2, note: 'difference of squares' },
    { v: 0.9867, calc: () => 1.48 / 1.5, note: 'ratio n2/n1' },
    { v: 80.6, calc: () => Math.asin(1.48 / 1.5) * 180 / Math.PI, note: 'critical angle at wall' },
    { v: 9.4, calc: () => Math.acos(1.48 / 1.5) * 180 / Math.PI, note: 'beta max' },
    { v: 0.161, calc: () => Math.sin(14 * Math.PI / 180) / 1.5, note: 'sin beta at 14 deg' },
    { v: 9.3, calc: () => Math.asin(Math.sin(14 * Math.PI / 180) / 1.5) * 180 / Math.PI, note: 'beta at 14 deg' },
    { v: 1.0133, calc: () => 1 / Math.cos(Math.asin(Math.sin(14 * Math.PI / 180) / 1.5)), note: 'path factor 1/cos beta' },
    { v: 13, calc: () => 1000 * (1 / Math.cos(Math.asin(Math.sin(14 * Math.PI / 180) / 1.5)) - 1), note: 'extra path per km in m' },
    { v: 66, calc: () => 5000 * (1 / Math.cos(Math.asin(Math.sin(14 * Math.PI / 180) / 1.5)) - 1), note: 'delay of 14 deg ray ns per km' },
    { v: 5, calc: () => 1.5 / 3e8 * 1e9, note: 'n/c in ns per metre' },
    { v: 5000, calc: () => 1.5 * 1000 / 3e8 * 1e9, note: 'axial travel time ns per km (= 5 µs)' },
    { v: 0.44, calc: () => 5000 * ((1.5 - 1.48) / 1.5) ** 2 / 2 * (Math.sin(14 * Math.PI / 180) / Math.sqrt(1.5 ** 2 - 1.48 ** 2)) ** 2, note: 'GRIN delay at 14 deg' },
    { v: 0.0133, calc: () => (1.5 - 1.48) / 1.5, approx: true, note: 'Delta' },
    { v: 0.982, calc: () => (Math.sin(14 * Math.PI / 180) / Math.sqrt(1.5 ** 2 - 1.48 ** 2)) ** 2, approx: true, note: '(sin a / NA)^2' },
    { v: 150, calc: () => Math.round(66.4 / 0.4365 / 10) * 10, note: 'ratio of delays' },
    { v: 0.0135, calc: () => 1.5 / 1.48 - 1, approx: true, note: 'n1/n2 - 1' },
    { v: 68, calc: () => 5000 * (1.5 / 1.48 - 1), approx: true, note: 'delay of steepest guided ray ns per km' },
    { v: 3, calc: () => 3 * 1, note: 'factor 3 km' },
    { v: 0.557, calc: () => Math.sqrt(1.6 ** 2 - 1.5 ** 2), approx: true, note: 'quiz 1 NA' },
    { v: 34, calc: () => Math.asin(Math.sqrt(1.6 ** 2 - 1.5 ** 2)) * 180 / Math.PI, approx: true, note: 'quiz 1 angle' },
    { v: 2.56, calc: () => 1.6 ** 2, note: 'quiz 1' },
    { v: 0.31, calc: () => 1.6 ** 2 - 1.5 ** 2, note: 'quiz 1' },
    { v: 660, calc: () => 10 * 66, note: 'quiz 2' },
    { v: 6.6, calc: () => 66 / 10, note: 'quiz 2 wrong' }
  ]
});
