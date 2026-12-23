/* W-D13 · Wissen: Glühende Körper: Planck und Wien / 炽热物体：普朗克与维恩 / Glowing bodies: Planck and Wien */
Lab.deep({
  id: 'W-D13',
  lead: {
    de: 'Jeder Körper sendet [[waermestrahlung|Wärmestrahlung]] aus, und seine Temperatur bestimmt, wie viel und bei welchen Wellenlängen. Für den idealen Strahler, den [[schwarzer_koerper|schwarzen Körper]], gilt: Je heißer er ist, desto **mehr** strahlt er ab (M = σT⁴) und desto **kurzwelliger** ist das Maximum (λ_max · T = 2,898 · 10⁶ nm·K).',
    zh: '任何物体都会发出[[waermestrahlung]]，发出多少、主要在哪些波长上，由温度决定。对理想辐射体——[[schwarzer_koerper]]——来说：温度越高，辐射得**越多**（M = σT⁴），峰值的**波长越短**（λ_max · T = 2.898 · 10⁶ nm·K）。',
    en: 'Every body emits [[waermestrahlung|thermal radiation]], and its temperature decides how much and at which wavelengths. For the ideal emitter, the [[schwarzer_koerper|black body]]: the hotter it is, the **more** it radiates (M = σT⁴) and the **shorter** the wavelength of the maximum (λ_max · T = 2.898 · 10⁶ nm·K).'
  },
  seen: {
    de: `Im Labor steht eine glühende Kugel. Davor liegt ein Farbbalken von 380 nm bis 780 nm, das sichtbare Licht. Im Diagramm siehst du das [[spektrum|Spektrum]]: nach rechts die Wellenlänge λ, nach oben, wie stark bei dieser Wellenlänge gestrahlt wird. Gestrichelt liegt zum Vergleich immer die Kurve der Sonne (5800 K) darin.

Am Anfang war **T = 3000 K** eingestellt, etwa wie beim Glühfaden einer Glühlampe. Die Kugel leuchtet orange, das Maximum liegt bei 966 nm im Infrarot, und die Kurve bleibt neben der Sonnenkurve ganz flach.

Dann hast du die Temperatur erhöht. Das Maximum wanderte nach links zu kürzeren Wellen, und die Kurve wuchs. Bei **5800 K** lag es genau bei 500 nm.

Nach deiner Vorhersage zu Rigel hast du **10 000 K** eingestellt: Die Kugel leuchtet bläulich weiß, das Maximum liegt bei 290 nm im Ultravioletten, und die Sonnenkurve wirkt daneben winzig.

<table><tr><th>T</th><th>λ_max</th><th>Bereich</th><th>abgestrahlt σT⁴</th></tr><tr><td>3000 K</td><td>966 nm</td><td>Infrarot</td><td>4,6 MW/m²</td></tr><tr><td>5800 K</td><td>500 nm</td><td>sichtbar</td><td>64,2 MW/m²</td></tr><tr><td>10 000 K</td><td>290 nm</td><td>Ultraviolett</td><td>567,0 MW/m²</td></tr></table>

1 MW/m² bedeutet: Jeder Quadratmeter der Oberfläche strahlt eine Million Watt ab.`,
    zh: `实验室里有一个发光的球。球前面是一条从 380 nm 到 780 nm 的彩色带，也就是可见光。图中画的是[[spektrum]]：向右是波长 λ，向上表示在该波长上辐射有多强。图里始终用虚线画着太阳（5800 K）的曲线作比较。

一开始设定的是 **T = 3000 K**，大约是白炽灯灯丝的温度。球发橙色的光，峰值在 966 nm 的红外区，曲线和太阳曲线相比非常低平。

然后你升高温度。峰值向左移向更短的波长，曲线越来越高。到 **5800 K** 时，峰值正好在 500 nm。

对参宿七作出预测之后，你把温度设为 **10 000 K**：球发蓝白色的光，峰值在 290 nm 的紫外区，太阳曲线在它旁边显得很小。

<table><tr><th>T</th><th>λ_max</th><th>区域</th><th>辐射 σT⁴</th></tr><tr><td>3000 K</td><td>966 nm</td><td>红外</td><td>4.6 MW/m²</td></tr><tr><td>5800 K</td><td>500 nm</td><td>可见光</td><td>64.2 MW/m²</td></tr><tr><td>10 000 K</td><td>290 nm</td><td>紫外</td><td>567.0 MW/m²</td></tr></table>

1 MW/m² 表示：每平方米表面辐射出一百万瓦的功率。`,
    en: `In the lab there is a glowing sphere. In front of it lies a colour bar from 380 nm to 780 nm, the visible light. The diagram shows the [[spektrum|spectrum]]: to the right the wavelength λ, upwards how strongly the body radiates at that wavelength. For comparison, the curve of the Sun (5800 K) is always drawn in it as a dashed line.

At the start **T = 3000 K** was set, roughly like the filament of a light bulb. The sphere glows orange, the maximum is at 966 nm in the infrared, and the curve stays very flat next to the Sun's curve.

Then you raised the temperature. The maximum moved left to shorter wavelengths, and the curve grew. At **5800 K** it was exactly at 500 nm.

After your prediction about Rigel you set **10,000 K**: the sphere glows bluish white, the maximum is at 290 nm in the ultraviolet, and the Sun's curve looks tiny beside it.

<table><tr><th>T</th><th>λ_max</th><th>range</th><th>radiated σT⁴</th></tr><tr><td>3000 K</td><td>966 nm</td><td>infrared</td><td>4.6 MW/m²</td></tr><tr><td>5800 K</td><td>500 nm</td><td>visible</td><td>64.2 MW/m²</td></tr><tr><td>10,000 K</td><td>290 nm</td><td>ultraviolet</td><td>567.0 MW/m²</td></tr></table>

1 MW/m² means: every square metre of the surface radiates a million watts.`
  },
  why: {
    de: `In jedem Körper zittern geladene Teilchen ungeordnet. Schwingende Ladungen senden elektromagnetische Wellen aus. Höhere Temperatur heißt heftigere Bewegung: Es wird mehr abgestrahlt, und auch schnellere Schwingungen, also kürzere Wellen, kommen häufig vor.

Ein **schwarzer Körper** verschluckt alles auffallende Licht. Ist er kalt, sieht er deshalb schwarz aus; ist er heiß, leuchtet er trotzdem. Schwarz heißt hier: Er spiegelt nichts, alles, was von ihm kommt, strahlt er selbst aus. Darum hängt sein Spektrum nur von T ab, nicht vom Material. Die Sonne ist näherungsweise ein solcher Strahler.

Die klassische Physik konnte die Kurve nicht erklären: Nach ihr müsste jeder warme Körper bei sehr kurzen Wellen unbegrenzt viel abstrahlen. Max Planck fand 1900 die Lösung mit einer kühnen Annahme: Licht der Frequenz f wird nur in Portionen der Größe E = h · f abgegeben, mit einer winzigen Konstanten h.

Stell dir vor, man dürfte nur mit ganzen Münzen bezahlen, ohne Wechselgeld. Kurze Wellen haben eine hohe Frequenz, ihre „Münzen“ sind also sehr wertvoll. Die ungeordnete Wärmebewegung bringt so große Beträge nur selten zusammen. Deshalb fällt die Kurve links steil ab. Heizt du auf, werden die großen Portionen häufiger, und das Maximum rückt nach links.

Die **Fläche unter der Kurve** steht für die gesamte abgestrahlte Leistung pro Fläche M. Beim Heizen wird die Kurve bei **jeder** Wellenlänge höher, darum wächst M so stark.`,
    zh: `任何物体内部的带电粒子都在无规则地抖动。振动的电荷会发出电磁波。温度越高，运动越剧烈：辐射得更多，而且更快的振动、也就是更短的波长，也会经常出现。

**黑体**吸收所有照到它上面的光。所以它冷的时候看起来是黑的；热的时候照样发光。这里的“黑”是指：它什么也不反射，从它那里出来的全是它自己辐射的。因此它的光谱只取决于 T，与材料无关。太阳近似于这样一个辐射体。

经典物理学解释不了这条曲线：按照它，任何温热的物体在极短波长处都应该辐射出无限多的能量。马克斯·普朗克在 1900 年用一个大胆的假设解决了问题：频率为 f 的光只能一份一份地发出，每一份是 E = h · f，其中 h 是一个极小的常量。

可以想象付钱时只能用整枚硬币，而且不找零。短波的频率高，所以它的“硬币”面值很大。无规则的热运动很少能凑出这么大的数额。因此曲线在左侧急剧下降。加热以后，大份能量出现得更频繁，峰值就向左移。

**曲线下的面积**代表单位面积的总辐射功率 M。加热时，曲线在**每一个**波长上都升高，所以 M 增长得这么快。`,
    en: `In every body charged particles jiggle at random. Oscillating charges send out electromagnetic waves. A higher temperature means more violent motion: more is radiated, and faster oscillations, that is shorter waves, also occur often.

A **black body** swallows all light that hits it. So it looks black when it is cold; when it is hot, it glows all the same. Black here means: it reflects nothing, everything that comes from it is its own radiation. That is why its spectrum depends only on T, not on the material. The Sun is approximately such an emitter.

Classical physics could not explain the curve: according to it, every warm body would have to radiate without limit at very short wavelengths. Max Planck found the solution in 1900 with a bold assumption: light of frequency f is given off only in portions of size E = h · f, with a tiny constant h.

Picture having to pay only with whole coins, with no change given. Short waves have a high frequency, so their "coins" are very valuable. The random thermal motion rarely gathers such large amounts. That is why the curve drops steeply on the left. If you heat the body, the large portions become more common, and the maximum moves left.

The **area under the curve** stands for the total power radiated per area, M. On heating, the curve rises at **every** wavelength, which is why M grows so strongly.`
  },
  formula: {
    intro: {
      de: 'Zwei Gesetze fassen Plancks Kurve zusammen: Das [[wiensches_verschiebungsgesetz|wiensche Verschiebungsgesetz]] sagt, **wo** das Maximum liegt, das [[stefan_boltzmann|Stefan-Boltzmann-Gesetz]] sagt, **wie viel** insgesamt abgestrahlt wird. T steht immer in Kelvin.',
      zh: '两条定律概括了普朗克曲线：[[wiensches_verschiebungsgesetz]]说明峰值在**哪里**，[[stefan_boltzmann]]说明总共辐射**多少**。T 一律用开尔文。',
      en: 'Two laws sum up Planck\'s curve: [[wiensches_verschiebungsgesetz|Wien\'s displacement law]] says **where** the maximum lies, the [[stefan_boltzmann|Stefan–Boltzmann law]] says **how much** is radiated in total. T is always in kelvin.'
    },
    eq: 'λ_max · T = 2,898 · 10⁶ nm·K      M = σ · T⁴',
    read: {
      de: 'Lambda max mal T ist konstant. M gleich Sigma mal T hoch vier.',
      zh: '峰值波长乘以 T 是常量。M 等于 σ 乘以 T 的四次方。',
      en: 'lambda max times T is constant. M equals sigma times T to the fourth.'
    },
    symbols: [
      ['λ_max', { de: 'Wellenlänge des Maximums, hier in nm', zh: '峰值波长，这里单位为 nm', en: 'wavelength of the maximum, here in nm' }],
      ['T', { de: 'absolute Temperatur in Kelvin (K)', zh: '热力学温度，单位开尔文（K）', en: 'absolute temperature in kelvin (K)' }],
      ['M', { de: 'gesamte abgestrahlte Leistung pro Fläche in W/m²', zh: '单位面积的总辐射功率，单位 W/m²', en: 'total power radiated per area in W/m²' }],
      ['σ', { de: 'Stefan-Boltzmann-Konstante, 5,67 · 10⁻⁸ W/(m²K⁴)', zh: '斯特藩-玻尔兹曼常量，5.67 · 10⁻⁸ W/(m²K⁴)', en: 'Stefan–Boltzmann constant, 5.67 · 10⁻⁸ W/(m²K⁴)' }]
    ],
    example: {
      de: `**Glühfaden, 3000 K:** λ_max = 2,898 · 10⁶ nm·K / 3000 K = **966 nm**.

M = 5,67 · 10⁻⁸ · 3000⁴ W/m². Mit 3000⁴ = 8,1 · 10¹³ ergibt das etwa 4,6 · 10⁶ W/m², also **4,6 MW/m²**.

**Rückwärts gerechnet:** Für das Maximum bei 500 nm braucht man T = 2,898 · 10⁶ nm·K / 500 nm = 5796 K. Der Regler geht in Schritten von 100 K, darum triffst du es bei 5800 K.

**Vergleich:** Von 5800 K auf 10 000 K wächst M um den Faktor (10 000 / 5800)⁴ ≈ 8,8. Das passt zur Anzeige: 567,0 / 64,2 ≈ 8,8.`,
      zh: `**灯丝，3000 K：** λ_max = 2.898 · 10⁶ nm·K / 3000 K = **966 nm**。

M = 5.67 · 10⁻⁸ · 3000⁴ W/m²。由 3000⁴ = 8.1 · 10¹³ 得约 4.6 · 10⁶ W/m²，即 **4.6 MW/m²**。

**反过来算：** 要让峰值在 500 nm，需要 T = 2.898 · 10⁶ nm·K / 500 nm = 5796 K。滑块每步 100 K，所以你在 5800 K 时达到目标。

**比较：** 从 5800 K 到 10 000 K，M 增大到 (10 000 / 5800)⁴ ≈ 8.8 倍。这和读数一致：567.0 / 64.2 ≈ 8.8。`,
      en: `**Filament, 3000 K:** λ_max = 2.898 · 10⁶ nm·K / 3000 K = **966 nm**.

M = 5.67 · 10⁻⁸ · 3000⁴ W/m². With 3000⁴ = 8.1 · 10¹³ this gives about 4.6 · 10⁶ W/m², that is **4.6 MW/m²**.

**Working backwards:** for the maximum at 500 nm you need T = 2.898 · 10⁶ nm·K / 500 nm = 5796 K. The slider moves in steps of 100 K, so you hit it at 5800 K.

**Comparison:** from 5800 K to 10,000 K, M grows by the factor (10,000 / 5800)⁴ ≈ 8.8. That matches the readout: 567.0 / 64.2 ≈ 8.8.`
    },
    deeper: {
      de: 'Plancks Formel, nach der das Labor die Kurve zeichnet: B_λ = (2hc² / λ⁵) / (e^(hc / (λkT)) − 1). Dabei ist h das plancksche Wirkungsquantum, c die Lichtgeschwindigkeit und k die Boltzmann-Konstante. Sucht man das Maximum (Ableitung nach λ gleich null), folgt das wiensche Gesetz; integriert man über alle Wellenlängen, folgt T⁴.',
      zh: '实验室画曲线所用的普朗克公式：B_λ = (2hc² / λ⁵) / (e^(hc / (λkT)) − 1)。其中 h 是普朗克常量，c 是光速，k 是玻尔兹曼常量。求峰值（对 λ 求导并令其为零）可得维恩定律；对所有波长积分可得 T⁴。',
      en: 'Planck\'s formula, from which the lab draws the curve: B_λ = (2hc² / λ⁵) / (e^(hc / (λkT)) − 1). Here h is Planck\'s constant, c the speed of light and k the Boltzmann constant. Finding the maximum (derivative with respect to λ equal to zero) gives Wien\'s law; integrating over all wavelengths gives T⁴.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Nur heiße, glühende Körper strahlen.“', zh: '“只有炽热发光的物体才辐射。”', en: '"Only hot, glowing bodies radiate."' },
      fix: {
        de: 'Jeder Körper strahlt, auch du. Bei etwa 310 K liegt das Maximum bei rund 9350 nm, weit im Infrarot; dein Auge sieht davon nichts. Gleichzeitig nimmst du Strahlung aus der Umgebung auf.',
        zh: '任何物体都在辐射，你也一样。在约 310 K 时，峰值大约在 9350 nm，远在红外区，眼睛看不见。同时你也在吸收周围环境的辐射。',
        en: 'Every body radiates, you too. At about 310 K the maximum is at around 9350 nm, far in the infrared; your eye sees none of it. At the same time you absorb radiation from your surroundings.'
      }
    },
    {
      claim: { de: '„Das Maximum der Sonne liegt im Grünen, also sieht die Sonne grün aus.“', zh: '“太阳的峰值在绿光处，所以太阳看起来是绿的。”', en: '"The Sun\'s maximum is in the green, so the Sun looks green."' },
      fix: {
        de: 'Die Sonne strahlt nicht nur bei 500 nm, sondern kräftig über den ganzen sichtbaren Bereich. Diese Mischung sieht für uns fast weiß aus. Das Maximum allein legt die Farbe nicht fest.',
        zh: '太阳并不只在 500 nm 处辐射，而是在整个可见光范围内都辐射得很强。这种混合光在我们看来几乎是白色的。单凭峰值决定不了颜色。',
        en: 'The Sun does not radiate only at 500 nm but strongly across the whole visible range. To us this mixture looks almost white. The maximum alone does not fix the colour.'
      }
    },
    {
      claim: { de: '„Doppelte Temperatur, doppelte Strahlung.“', zh: '“温度加倍，辐射也加倍。”', en: '"Double the temperature, double the radiation."' },
      fix: {
        de: 'M wächst mit T⁴. Bei doppelter Kelvin-Temperatur ist es das 2⁴ = 16-Fache. Halbiert wird dagegen die Wellenlänge des Maximums.',
        zh: 'M 与 T⁴ 成正比。开尔文温度加倍，辐射是原来的 2⁴ = 16 倍。减半的则是峰值波长。',
        en: 'M grows with T⁴. At double the kelvin temperature it is 2⁴ = 16 times as much. What is halved is the wavelength of the maximum.'
      }
    },
    {
      claim: { de: '„Man darf T auch in °C einsetzen.“', zh: '“T 用摄氏度代入也可以。”', en: '"You may put T in °C as well."' },
      fix: {
        de: 'Beide Gesetze gelten nur mit der Kelvin-Temperatur. Ein Körper mit 37 °C hat 310 K. Mit 37 statt 310 käme ein völlig falsches λ_max heraus.',
        zh: '两条定律都只适用于开尔文温度。37 °C 的物体是 310 K。如果代入 37 而不是 310，算出的 λ_max 会完全错误。',
        en: 'Both laws hold only with the kelvin temperature. A body at 37 °C is at 310 K. Putting in 37 instead of 310 would give a completely wrong λ_max.'
      }
    }
  ],
  life: {
    de: `**Sterne:** Rigel (etwa 12 000 K) leuchtet bläulich weiß, Beteigeuze (etwa 3500 K) rötlich. Astronomen schließen so aus dem Licht auf die Temperatur an der Oberfläche, ohne je dort gewesen zu sein.

**Schmieden:** Eisen glüht beim Heißerwerden erst dunkelrot, dann orange, dann gelb. An der Glühfarbe schätzt man die Temperatur.

**Messen ohne Berühren:** Wärmebildkameras und Ohrthermometer empfangen die Infrarotstrahlung eines Körpers und bestimmen daraus seine Temperatur.

**Lampen:** Ein Glühfaden mit rund 3000 K gibt den größten Teil als Infrarot ab. LEDs erzeugen Licht auf andere Weise, ohne etwas zum Glühen zu bringen, und brauchen deshalb für gleich viel Licht viel weniger Energie.

In der nächsten Lektion, **„Die Feuerspritze: adiabatische Verdichtung“**, wird etwas auf ganz anderem Weg heiß: Luft wird so schnell zusammengedrückt, dass Zunder sich entzünden kann.`,
    zh: `**恒星：** 参宿七（约 12 000 K）发蓝白色的光，参宿四（约 3500 K）偏红。天文学家就这样从光推断出恒星表面的温度，而无需亲自去那里。

**打铁：** 铁在升温时先发暗红光，然后是橙色，再是黄色。人们可以凭发光的颜色估计温度。

**非接触测温：** 热成像相机和耳温枪接收物体发出的红外辐射，由此确定它的温度。

**灯具：** 约 3000 K 的灯丝把大部分能量以红外线形式发出。LED 用另一种方式发光，不需要把任何东西烧到发光，所以发出同样多的光时耗能少得多。

在下一课**《打火活塞：绝热压缩》**里，物体以完全不同的方式变热：空气被压缩得极快，足以点燃火绒。`,
    en: `**Stars:** Rigel (about 12,000 K) shines bluish white, Betelgeuse (about 3500 K) reddish. This is how astronomers infer the surface temperature from the light without ever having been there.

**Forging:** as iron gets hotter, it glows first dark red, then orange, then yellow. The glow colour gives an estimate of the temperature.

**Measuring without touching:** thermal cameras and ear thermometers receive a body's infrared radiation and work out its temperature from it.

**Lamps:** a filament at around 3000 K gives off most of it as infrared. LEDs produce light in a different way, without making anything glow, and so need much less energy for the same amount of light.

In the next lesson, **"The fire syringe: adiabatic compression"**, something gets hot in a completely different way: air is squeezed so fast that tinder can catch fire.`
  },
  quiz: [
    {
      q: { de: 'Das Maximum eines Sterns (näherungsweise schwarzer Körper) liegt bei 725 nm. Wie heiß ist seine Oberfläche?', zh: '某恒星（近似黑体）的峰值在 725 nm。它的表面温度是多少？', en: 'The maximum of a star (approximately a black body) is at 725 nm. How hot is its surface?' },
      options: [
        { de: 'etwa 4000 K', zh: '约 4000 K', en: 'about 4000 K' },
        { de: 'etwa 2100 K', zh: '约 2100 K', en: 'about 2100 K' },
        { de: 'etwa 7250 K', zh: '约 7250 K', en: 'about 7250 K' },
        { de: 'etwa 400 K', zh: '约 400 K', en: 'about 400 K' }
      ],
      answer: 0,
      explain: { de: 'T = 2,898 · 10⁶ nm·K / 725 nm ≈ 4000 K.', zh: 'T = 2.898 · 10⁶ nm·K / 725 nm ≈ 4000 K。', en: 'T = 2.898 · 10⁶ nm·K / 725 nm ≈ 4000 K.' }
    },
    {
      q: { de: 'Die Kelvin-Temperatur eines schwarzen Körpers wird auf das 3-Fache erhöht. Was passiert mit M und λ_max?', zh: '黑体的开尔文温度变为原来的 3 倍。M 和 λ_max 怎样变化？', en: 'The kelvin temperature of a black body is raised to 3 times its value. What happens to M and λ_max?' },
      options: [
        { de: 'M wird 81-mal so groß, λ_max sinkt auf ein Drittel.', zh: 'M 变为 81 倍，λ_max 减为三分之一。', en: 'M becomes 81 times as large, λ_max drops to one third.' },
        { de: 'M wird 3-mal so groß, λ_max sinkt auf ein Drittel.', zh: 'M 变为 3 倍，λ_max 减为三分之一。', en: 'M becomes 3 times as large, λ_max drops to one third.' },
        { de: 'M wird 81-mal so groß, λ_max wird 3-mal so groß.', zh: 'M 变为 81 倍，λ_max 变为 3 倍。', en: 'M becomes 81 times as large, λ_max becomes 3 times as large.' }
      ],
      answer: 0,
      explain: { de: '3⁴ = 81 für die Leistung pro Fläche. Weil λ_max · T konstant ist, gehört zu dreifachem T ein Drittel von λ_max.', zh: '单位面积功率为 3⁴ = 81 倍。因为 λ_max · T 不变，T 变为 3 倍时 λ_max 就是三分之一。', en: '3⁴ = 81 for the power per area. Since λ_max · T is constant, three times T goes with one third of λ_max.' }
    },
    {
      q: { de: 'Warum hängt das Spektrum eines schwarzen Körpers nicht davon ab, was auf ihn leuchtet, wenn seine Temperatur gleich bleibt?', zh: '当温度保持不变时，黑体发出的光谱为什么与照到它上面的光无关？', en: 'Why does the spectrum coming from a black body not depend on what shines on it, if its temperature stays the same?' },
      options: [
        { de: 'Er spiegelt nichts; was von ihm ausgeht, ist nur seine eigene Wärmestrahlung.', zh: '它什么也不反射，从它发出的只有自身的热辐射。', en: 'It reflects nothing; what leaves it is only its own thermal radiation.' },
        { de: 'Er nimmt überhaupt keine Strahlung auf.', zh: '它根本不吸收任何辐射。', en: 'It absorbs no radiation at all.' },
        { de: 'Er strahlt nur sichtbares Licht ab.', zh: '它只发出可见光。', en: 'It emits only visible light.' }
      ],
      answer: 0,
      explain: { de: 'Ein schwarzer Körper verschluckt alles auffallende Licht und spiegelt nichts. Übrig bleibt nur, was er wegen seiner Temperatur selbst abstrahlt.', zh: '黑体吸收全部入射光，什么也不反射。剩下的只有它因自身温度而辐射出的部分。', en: 'A black body swallows all incoming light and reflects nothing. All that remains is what it radiates itself because of its temperature.' }
    }
  ],
  ledger: [
    { v: 2.898, calc: () => 2.898, note: 'Wien constant in 1e6 nm·K (sim value)' },
    { v: 5.67, calc: () => 5.670374, approx: true, note: 'sigma in 1e-8' },
    { v: 380, calc: () => 380, note: 'colour bar lower end' },
    { v: 780, calc: () => 780, note: 'colour bar upper end' },
    { v: 5800, calc: () => 5800, note: 'Sun curve / task goal' },
    { v: 3000, calc: () => 3000, note: 'start temperature' },
    { v: 10000, calc: () => 10000, note: 'second task temperature' },
    { v: 966, calc: () => 2.898e6 / 3000, note: 'lambda max 3000 K' },
    { v: 500, calc: () => Math.round(2.898e6 / 5800), note: 'lambda max 5800 K' },
    { v: 290, calc: () => Math.round(2.898e6 / 10000), note: 'lambda max 10000 K' },
    { v: 4.6, calc: () => 5.670374e-8 * 3000 ** 4 / 1e6, note: 'M 3000 K MW/m²' },
    { v: 64.2, calc: () => 5.670374e-8 * 5800 ** 4 / 1e6, note: 'M 5800 K' },
    { v: 567.0, calc: () => 5.670374e-8 * 10000 ** 4 / 1e6, note: 'M 10000 K' },
    { v: 8.1, calc: () => 3000 ** 4 / 1e13, note: '3000^4' },
    { v: 5796, calc: () => 2.898e6 / 500, note: 'T for 500 nm' },
    { v: 100, calc: () => 100, note: 'slider step' },
    { v: 8.8, calc: () => (10000 / 5800) ** 4, note: 'M ratio 10000/5800' },
    { v: 16, calc: () => 2 ** 4, note: 'doubling' },
    { v: 310, calc: () => 273 + 37, note: 'body temperature K' },
    { v: 9350, calc: () => 2.898e6 / 310, approx: true, note: 'lambda max body' },
    { v: 37, calc: () => 37, note: 'body temperature °C' },
    { v: 1900, calc: () => 1900, note: 'Planck year' },
    { v: 12000, calc: () => 12000, note: 'Rigel' },
    { v: 3500, calc: () => 3500, note: 'Betelgeuse' },
    { v: 725, calc: () => 2.898e6 / 4000, approx: true, note: 'quiz 1' },
    { v: 4000, calc: () => 2.898e6 / 725, approx: true, note: 'quiz 1 answer' },
    { v: 81, calc: () => 3 ** 4, note: 'quiz 2' },
    { v: 2100, calc: () => 2100, note: 'quiz 1 wrong option' },
    { v: 7250, calc: () => 7250, note: 'quiz 1 wrong option' },
    { v: 400, calc: () => 400, note: 'quiz 1 wrong option' }
  ]
});
