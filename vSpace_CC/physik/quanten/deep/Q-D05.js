/* Q-D05 · Wissen: Atomspektren und Energieniveaus / 原子光谱与能级 / Atomic spectra and energy levels */
Lab.deep({
  id: 'Q-D05',
  lead: {
    de: 'Leuchtende Gase senden nur bestimmte Wellenlängen aus. Der Grund: Ein Atom kann nur bestimmte Energien haben. Beim Sprung zwischen zwei [[energieniveau|Energieniveaus]] wird genau die Differenz als ein [[photon]] abgegeben oder aufgenommen: **h · f = E_m − E_n**.',
    zh: '发光的气体只发出某些特定波长的光。原因是：原子只能具有某些确定的能量。在两个[[energieniveau]]之间跃迁时，两者之差恰好以一个[[photon]]的形式放出或被吸收：**h · f = E_m − E_n**。',
    en: 'Glowing gases send out only particular wavelengths. The reason: an atom can only have particular energies. In a jump between two [[energieniveau|energy levels]], exactly the difference is given off or taken in as one [[photon]]: **h · f = E_m − E_n**.'
  },
  seen: {
    de: `Du hast durch ein Spektroskop mit Gitter geschaut, das Licht auf einer Skala nach Wellenlängen auffächert. Die **Glühlampe** ergab ein buntes Band ohne Lücke: ein [[kontinuierliches_spektrum]]. Bei **Natrium**, **Quecksilber** und **Wasserstoff** blieb der Schirm fast ganz schwarz, nur einzelne farbige Striche leuchteten: ein [[linienspektrum]]. Jedes Gas zeigte ein anderes Muster.

Dann hast du die Messmarke nacheinander auf die vier Wasserstofflinien geschoben und mit „Messwert eintragen“ notiert. Sitzt die Marke genau auf der Linie, rechnet das Labor:

<table><tr><th>λ</th><th>Farbe</th><th>E = h c / λ</th></tr><tr><td>656,3 nm</td><td>rot</td><td>1,889 eV</td></tr><tr><td>486,1 nm</td><td>blaugrün</td><td>2,551 eV</td></tr><tr><td>434,0 nm</td><td>blau</td><td>2,857 eV</td></tr><tr><td>410,2 nm</td><td>violett</td><td>3,023 eV</td></tr></table>

Je kürzer die [[wellenlaenge|Wellenlänge]], desto größer die Energie des Photons. Zu jeder eingetragenen Linie erschien im Niveauschema unter dem Spektrum ein farbiger Pfeil, der auf dem Niveau n = 2 endet.

Zum Schluss hast du überlegt, was passiert, wenn weißes Licht durch kühleren Natriumdampf läuft: Im bunten Band fehlt das Gelb bei etwa 589 nm. Diesen Versuch hat das Labor nicht vorgeführt, du hast ihn als Vorhersage durchdacht.`,
    zh: `你通过一台带光栅的分光镜进行观察，它把光按波长铺展在刻度上。**白炽灯**给出一条没有间隙的彩色光带：[[kontinuierliches_spektrum]]。换成**钠**、**汞**和**氢**时，屏幕几乎全黑，只有几条彩色细线发亮：[[linienspektrum]]。每种气体的图样都不一样。

然后你把测量标记依次移到氢的四条谱线上，用“记录测量值”记下来。如果标记正好落在谱线上，实验室算出：

<table><tr><th>λ</th><th>颜色</th><th>E = h c / λ</th></tr><tr><td>656.3 nm</td><td>红</td><td>1.889 eV</td></tr><tr><td>486.1 nm</td><td>蓝绿</td><td>2.551 eV</td></tr><tr><td>434.0 nm</td><td>蓝</td><td>2.857 eV</td></tr><tr><td>410.2 nm</td><td>紫</td><td>3.023 eV</td></tr></table>

[[wellenlaenge]]越短，光子的能量越大。每记录一条谱线，光谱下方的能级图上就出现一支彩色箭头，终点在 n = 2 能级上。

最后你思考了白光穿过较冷的钠蒸气会怎样：彩色光带中大约 589 nm 处的黄光缺失了。实验室没有演示这个实验，你是用预测的方式把它想清楚的。`,
    en: `You looked through a spectroscope with a grating, which spreads light by wavelength along a scale. The **light bulb** gave a coloured band without a gap: a [[kontinuierliches_spektrum]]. With **sodium**, **mercury** and **hydrogen** the screen stayed almost entirely black, only single coloured strokes lit up: a [[linienspektrum]]. Each gas showed a different pattern.

Then you moved the mark onto the four hydrogen lines in turn and noted them with "Record the reading". If the mark sits exactly on the line, the lab works out:

<table><tr><th>λ</th><th>colour</th><th>E = h c / λ</th></tr><tr><td>656.3 nm</td><td>red</td><td>1.889 eV</td></tr><tr><td>486.1 nm</td><td>blue-green</td><td>2.551 eV</td></tr><tr><td>434.0 nm</td><td>blue</td><td>2.857 eV</td></tr><tr><td>410.2 nm</td><td>violet</td><td>3.023 eV</td></tr></table>

The shorter the [[wellenlaenge]], the larger the energy of the photon. For every line you recorded, a coloured arrow appeared in the level diagram below the spectrum, ending on the level n = 2.

Finally you considered what happens when white light passes through cooler sodium vapour: the yellow at about 589 nm is missing from the coloured band. The lab did not demonstrate this experiment; you thought it through as a prediction.`
  },
  why: {
    de: `**Stufen statt Rampe.** Im Atom ist das Elektron an den Kern gebunden, und dabei sind nur bestimmte Energien möglich. Denk an eine Treppe: Du kannst auf einer Stufe stehen, aber nicht dazwischen. Anders als bei einer gewöhnlichen Treppe sind die Abstände hier ungleich; nach oben rücken die Stufen immer dichter zusammen.

**Das Minuszeichen.** Null Energie bedeutet: Das Elektron ist gerade frei und ruht weit weg vom Kern. Ein gebundenes Elektron hat weniger Energie, deshalb ist E_n negativ. Vom [[grundzustand]] n = 1 aus braucht man 13,6 eV, um das Elektron ganz abzulösen (Ionisierung). Ein [[elektronenvolt]] ist die Energie, die ein Elektron beim Durchlaufen von 1 V gewinnt.

**Leuchten.** In der Gaslampe stoßen schnelle Elektronen mit den Atomen zusammen und heben sie in höhere Niveaus: Die Atome sind angeregt. Meist fallen sie nach sehr kurzer Zeit zurück, direkt oder in mehreren Schritten, und senden bei jedem Schritt ein Photon aus. Weil es nur bestimmte Niveaus gibt, gibt es nur bestimmte Differenzen und damit nur bestimmte Linien. Jedes Element hat eigene Niveaus, also einen eigenen „Fingerabdruck“.

**Dunkle Linien.** Ein Atom nimmt ein Photon nur auf, wenn dessen Energie zu einem Sprung nach oben passt, und zwar von dem Niveau aus, auf dem es gerade ist. Kurz danach sendet es wieder Licht aus, aber in beliebige Richtungen. In der ursprünglichen Strahlrichtung fehlt deshalb viel Licht dieser Wellenlänge. In kühlem Gas sitzen fast alle Atome im Grundzustand. Kalter Wasserstoff zeigt darum keine dunklen Balmer-Linien, denn diese starten bei n = 2.

**Modell und Wirklichkeit.** Bohrs Bild vom Elektron auf Kreisbahnen ist überholt; die Quantenmechanik beschreibt das Elektron mit Wellenfunktionen. Seine Energiewerte für Wasserstoff stimmen aber sehr gut. Für Atome mit mehreren Elektronen gilt die einfache Formel nicht.`,
    zh: `**是台阶，不是斜坡。** 在原子中，电子被原子核束缚，这时只有某些确定的能量是可能的。可以想象一段楼梯：你能站在某一级上，却不能停在两级之间。与普通楼梯不同的是，这里的台阶间距不相等，越往上台阶挨得越密。

**负号的含义。** 能量为零表示：电子刚好自由，静止在离原子核很远的地方。被束缚的电子能量更低，所以 E_n 是负的。要从[[grundzustand]] n = 1 把电子完全拉走（电离），需要 13.6 eV。1 [[elektronenvolt]]是电子经过 1 V 电压时获得的能量。

**发光。** 在气体灯里，高速电子撞击原子，把它们抬到较高的能级：原子被激发了。通常经过极短的时间，它们又落回去，可以一步到位，也可以分几步，每一步发出一个光子。因为只有某些确定的能级，所以只有某些确定的能量差，也就只有某些确定的谱线。每种元素都有自己的能级，因此有自己的“指纹”。

**暗线。** 只有当光子的能量恰好对应一次向上的跃迁时，原子才会吸收它，而且这次跃迁要从原子当前所在的能级出发。不久之后原子又发出光，但方向是任意的。所以在原来的光束方向上，这个波长的光缺少了很多。在冷气体中，几乎所有原子都处于基态。因此冷的氢气不出现巴耳末暗线，因为这些跃迁是从 n = 2 出发的。

**模型与现实。** 玻尔关于电子沿圆轨道运动的图像已经过时；量子力学用波函数描述电子。不过他给出的氢原子能量值非常准确。对于有多个电子的原子，这个简单公式不适用。`,
    en: `**Steps instead of a ramp.** In the atom the electron is bound to the nucleus, and then only particular energies are possible. Think of a staircase: you can stand on a step but not in between. Unlike an ordinary staircase the spacings here are unequal; towards the top the steps crowd closer and closer together.

**The minus sign.** Zero energy means: the electron is just free and at rest far from the nucleus. A bound electron has less energy, so E_n is negative. Starting from the [[grundzustand]] n = 1, you need 13.6 eV to remove the electron completely (ionisation). One [[elektronenvolt]] is the energy an electron gains in passing through 1 V.

**Glowing.** In the gas lamp, fast electrons collide with the atoms and lift them to higher levels: the atoms are excited. Usually they fall back after a very short time, directly or in several steps, and send out a photon at each step. Because there are only particular levels, there are only particular differences and therefore only particular lines. Every element has its own levels, and so its own "fingerprint".

**Dark lines.** An atom takes in a photon only if its energy fits a jump upwards, starting from the level the atom is on at that moment. Shortly afterwards it sends out light again, but in any direction. So in the original beam direction much of the light of this wavelength is missing. In cool gas almost all atoms are in the ground state. Cold hydrogen therefore shows no dark Balmer lines, because those start at n = 2.

**Model and reality.** Bohr's picture of the electron on circular orbits is outdated; quantum mechanics describes the electron with wave functions. His energy values for hydrogen, however, agree very well. For atoms with several electrons the simple formula does not hold.`
  },
  formula: {
    intro: {
      de: 'Für das Wasserstoffatom liefert eine einzige Formel alle Niveaus. Die Linie folgt aus der Differenz zweier Niveaus (m ist das höhere, n das tiefere).',
      zh: '对于氢原子，一个公式就给出全部能级。谱线由两个能级之差决定（m 为较高能级，n 为较低能级）。',
      en: 'For the hydrogen atom a single formula gives all the levels. A line follows from the difference of two levels (m is the higher one, n the lower one).'
    },
    eq: {
      de: 'E_n = −13,6 eV / n²    h · f = E_m − E_n    λ = h · c / (E_m − E_n)',
      zh: 'E_n = −13.6 eV / n²    h · f = E_m − E_n    λ = h · c / (E_m − E_n)',
      en: 'E_n = −13.6 eV / n²    h · f = E_m − E_n    λ = h · c / (E_m − E_n)'
    },
    read: {
      de: 'E n gleich minus 13,6 Elektronenvolt durch n Quadrat. h mal f gleich E m minus E n. Lambda gleich h mal c durch die Energiedifferenz.',
      zh: 'E n 等于负 13.6 电子伏特除以 n 的平方。h 乘 f 等于 E m 减 E n。λ 等于 h 乘 c 除以能量差。',
      en: 'E n equals minus 13.6 electronvolts divided by n squared. h times f equals E m minus E n. Lambda equals h times c divided by the energy difference.'
    },
    symbols: [
      ['E_n', { de: 'Energie des Niveaus n, in eV', zh: '能级 n 的能量，单位 eV', en: 'energy of level n, in eV' }],
      ['n, m', { de: 'Nummern der Niveaus (1, 2, 3, …), ohne Einheit', zh: '能级序号（1, 2, 3, …），无单位', en: 'numbers of the levels (1, 2, 3, …), no unit' }],
      ['h', { de: 'Plancksches Wirkungsquantum, 6,626 · 10⁻³⁴ J·s', zh: '普朗克常量，6.626 · 10⁻³⁴ J·s', en: 'Planck constant, 6.626 · 10⁻³⁴ J·s' }],
      ['f', { de: 'Frequenz des Lichts, in Hz', zh: '光的频率，单位 Hz', en: 'frequency of the light, in Hz' }],
      ['c', { de: 'Lichtgeschwindigkeit, 3,00 · 10⁸ m/s', zh: '光速，3.00 · 10⁸ m/s', en: 'speed of light, 3.00 · 10⁸ m/s' }],
      ['λ', { de: 'Wellenlänge, in nm', zh: '波长，单位 nm', en: 'wavelength, in nm' }]
    ],
    example: {
      de: `Rote Linie, Sprung von n = 3 auf n = 2:

E₃ = −13,6 eV / 9 = −1,51 eV, E₂ = −13,6 eV / 4 = −3,40 eV.

ΔE = E₃ − E₂ = 1,89 eV.

Praktisch ist h · c = 1239,84 eV·nm. Damit λ = 1239,84 eV·nm / 1,889 eV ≈ 656 nm, wie im Spektroskop bei 656,3 nm.

Für die anderen Linien: n = 4, 5, 6 ergeben 2,55 eV, 2,86 eV und 3,02 eV.`,
      zh: `红色谱线，从 n = 3 跃迁到 n = 2：

E₃ = −13.6 eV / 9 = −1.51 eV，E₂ = −13.6 eV / 4 = −3.40 eV。

ΔE = E₃ − E₂ = 1.89 eV。

实用的数值是 h · c = 1239.84 eV·nm。于是 λ = 1239.84 eV·nm / 1.889 eV ≈ 656 nm，与分光镜中 656.3 nm 处一致。

其他谱线：n = 4、5、6 分别给出 2.55 eV、2.86 eV 和 3.02 eV。`,
      en: `Red line, jump from n = 3 to n = 2:

E₃ = −13.6 eV / 9 = −1.51 eV, E₂ = −13.6 eV / 4 = −3.40 eV.

ΔE = E₃ − E₂ = 1.89 eV.

A handy value is h · c = 1239.84 eV·nm. So λ = 1239.84 eV·nm / 1.889 eV ≈ 656 nm, as in the spectroscope at 656.3 nm.

For the other lines: n = 4, 5, 6 give 2.55 eV, 2.86 eV and 3.02 eV.`
    },
    deeper: {
      de: 'Alle Sprünge, die auf demselben Niveau enden, bilden eine Serie. Auf n = 1 (Lyman-Serie) liegen sie im Ultravioletten: Schon n = 2 → 1 liefert 10,2 eV, also etwa 122 nm. Auf n = 3 (Paschen-Serie) liegen sie im Infraroten. Nur die [[balmer_serie]] (auf n = 2) hat Linien im Sichtbaren.',
      zh: '终止于同一能级的所有跃迁构成一个线系。跃迁到 n = 1（莱曼系）的谱线在紫外区：仅 n = 2 → 1 就给出 10.2 eV，即约 122 nm。跃迁到 n = 3（帕邢系）的谱线在红外区。只有[[balmer_serie]]（跃迁到 n = 2）有可见光区的谱线。',
      en: 'All jumps ending on the same level form a series. Those to n = 1 (Lyman series) lie in the ultraviolet: n = 2 → 1 alone gives 10.2 eV, that is about 122 nm. Those to n = 3 (Paschen series) lie in the infrared. Only the [[balmer_serie]] (to n = 2) has lines in the visible range.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Energie des Photons ist die Energie des Niveaus, auf dem das Elektron war.“', zh: '“光子的能量就是电子原来所在能级的能量。”', en: '"The energy of the photon is the energy of the level the electron was on."' },
      fix: { de: 'Das Photon trägt nur die **Differenz** zwischen Start- und Zielniveau. Bei n = 3 → 2 sind das 1,89 eV, nicht 1,51 eV.', zh: '光子携带的只是起始能级与终止能级的**差**。n = 3 → 2 时是 1.89 eV，而不是 1.51 eV。', en: 'The photon carries only the **difference** between the starting and final levels. For n = 3 → 2 that is 1.89 eV, not 1.51 eV.' }
    },
    {
      claim: { de: '„Das Elektron strahlt ständig, solange es in einem höheren Niveau ist.“', zh: '“只要电子处在较高能级上，它就不断地辐射。”', en: '"The electron radiates all the time while it is on a higher level."' },
      fix: { de: 'Ein Photon entsteht nur beim **Übergang** auf ein tieferes Niveau. Bei einem solchen Übergang mit Lichtaussendung entsteht genau ein Photon.', zh: '只有在向较低能级**跃迁**时才产生光子。在这样一次发光的跃迁中，正好产生一个光子。', en: 'A photon arises only in a **transition** to a lower level. Such a light-emitting transition gives exactly one photon.' }
    },
    {
      claim: { de: '„Ein großer Sprung ergibt eine große Wellenlänge.“', zh: '“跃迁越大，波长越长。”', en: '"A big jump gives a long wavelength."' },
      fix: { de: 'Umgekehrt: Großer Sprung heißt große Energie, hohe Frequenz und **kurze** Wellenlänge. Violett (410,2 nm) stammt vom größeren Sprung als Rot (656,3 nm).', zh: '正相反：跃迁大意味着能量大、频率高、波长**短**。紫光（410.2 nm）来自比红光（656.3 nm）更大的跃迁。', en: 'The other way round: a big jump means large energy, high frequency and **short** wavelength. Violet (410.2 nm) comes from a bigger jump than red (656.3 nm).' }
    },
    {
      claim: { de: '„Eine dunkle Linie bedeutet, dass das Gas diese Farbe selbst nie aussenden kann.“', zh: '“暗线说明气体本身永远发不出这种颜色的光。”', en: '"A dark line means the gas can never send out this colour itself."' },
      fix: { de: 'Im Gegenteil: Absorbiert wird eine Wellenlänge, die zu denselben zwei Niveaus gehört wie eine Emissionslinie. Natriumdampf schluckt bei etwa 589 nm, und heißer Natriumdampf leuchtet genau dort.', zh: '恰恰相反：被吸收的波长和某条发射线对应着同样的两个能级。钠蒸气在约 589 nm 处吸收，而炽热的钠蒸气正好在那里发光。', en: 'On the contrary: the absorbed wavelength belongs to the same two levels as an emission line. Sodium vapour absorbs at about 589 nm, and hot sodium vapour glows exactly there.' }
    }
  ],
  life: {
    de: `Gibst du etwas Kochsalz in eine Gasflamme, leuchtet sie gelb: Das ist die Natriumlinie. Natriumdampflampen an Straßen nutzen dasselbe Licht. In Leuchtstoffröhren sendet Quecksilberdampf vor allem ultraviolettes Licht aus, das ein Leuchtstoff auf der Glaswand in sichtbares Licht umwandelt.

In der Astronomie verraten die dunklen Fraunhofer-Linien, welche Elemente in der äußeren Schicht der Sonne und anderer Sterne vorkommen. Das Element Helium verriet sich 1868 durch eine unbekannte helle gelbe Linie im Licht vom Sonnenrand, lange bevor man es auf der Erde fand.

In der nächsten Lektion, „Der Franck-Hertz-Versuch“, prüfst du, ob Atome auch beim Stoß mit Elektronen nur bestimmte Energieportionen aufnehmen.`,
    zh: `把一点食盐撒进燃气火焰，火焰会发出黄光：这就是钠谱线。道路上的钠灯用的就是这种光。在日光灯管中，汞蒸气主要发出紫外线，玻璃内壁上的荧光粉再把它转化为可见光。

在天文学中，夫琅禾费暗线透露出太阳和其他恒星的外层含有哪些元素。1868 年，太阳边缘发出的光中一条未知的黄色亮线透露了氦元素的存在，很久以后人们才在地球上找到它。

下一课“弗兰克-赫兹实验”中，你将检验：原子在与电子碰撞时，是否也只能吸收某些确定的能量份额。`,
    en: `If you sprinkle a little table salt into a gas flame, it glows yellow: that is the sodium line. Sodium vapour street lamps use the same light. In fluorescent tubes, mercury vapour sends out mainly ultraviolet light, which a phosphor on the glass wall turns into visible light.

In astronomy, the dark Fraunhofer lines reveal which elements occur in the outer layer of the Sun and of other stars. The element helium gave itself away in 1868 through an unknown bright yellow line in light from the edge of the Sun, long before it was found on Earth.

In the next lesson, "The Franck–Hertz experiment", you test whether atoms also take in only particular portions of energy when electrons collide with them.`
  },
  quiz: [
    {
      q: { de: 'Ein Wasserstoffatom springt von n = 3 direkt auf n = 1. Welches Photon entsteht?', zh: '一个氢原子从 n = 3 直接跃迁到 n = 1。产生什么样的光子？', en: 'A hydrogen atom jumps from n = 3 directly to n = 1. What photon is produced?' },
      options: [
        { de: 'etwa 12,1 eV, ultraviolett', zh: '约 12.1 eV，紫外线', en: 'about 12.1 eV, ultraviolet' },
        { de: 'etwa 1,89 eV, rot', zh: '约 1.89 eV，红光', en: 'about 1.89 eV, red' },
        { de: 'etwa 1,51 eV, infrarot', zh: '约 1.51 eV，红外线', en: 'about 1.51 eV, infrared' }
      ],
      answer: 0,
      explain: { de: 'ΔE = E₃ − E₁ = −1,51 eV − (−13,6 eV) ≈ 12,1 eV. Das sind rund 103 nm, also Ultraviolett.', zh: 'ΔE = E₃ − E₁ = −1.51 eV − (−13.6 eV) ≈ 12.1 eV。对应约 103 nm，即紫外线。', en: 'ΔE = E₃ − E₁ = −1.51 eV − (−13.6 eV) ≈ 12.1 eV. That is about 103 nm, so ultraviolet.' }
    },
    {
      q: { de: 'Weißes Licht geht durch kalten atomaren Wasserstoff, in dem alle Atome im Grundzustand sind. Welche dunklen Linien sieht man im Bereich 400 nm bis 700 nm?', zh: '白光穿过冷的原子氢气，其中所有原子都处于基态。在 400 nm 到 700 nm 范围内能看到哪些暗线？', en: 'White light passes through cold atomic hydrogen in which all atoms are in the ground state. Which dark lines are seen between 400 nm and 700 nm?' },
      options: [
        { de: 'keine', zh: '没有暗线', en: 'none' },
        { de: 'genau die vier Balmer-Linien', zh: '正好是四条巴耳末谱线', en: 'exactly the four Balmer lines' },
        { de: 'nur die rote Linie bei 656,3 nm', zh: '只有 656.3 nm 处的红线', en: 'only the red line at 656.3 nm' }
      ],
      answer: 0,
      explain: { de: 'Vom Grundzustand aus braucht der kleinste Sprung schon 10,2 eV. Das ist Ultraviolett. Die Balmer-Linien könnten nur Atome im Niveau n = 2 aufnehmen.', zh: '从基态出发，最小的跃迁就需要 10.2 eV，属于紫外线。只有处在 n = 2 能级的原子才能吸收巴耳末谱线。', en: 'From the ground state even the smallest jump needs 10.2 eV. That is ultraviolet. Only atoms on level n = 2 could absorb the Balmer lines.' }
    },
    {
      q: { de: 'Welcher dieser Übergänge im Wasserstoff liefert Licht mit der längsten Wellenlänge?', zh: '氢原子的下列跃迁中，哪一个发出的光波长最长？', en: 'Which of these transitions in hydrogen gives light of the longest wavelength?' },
      options: [
        { de: 'n = 3 → n = 2', zh: 'n = 3 → n = 2', en: 'n = 3 → n = 2' },
        { de: 'n = 6 → n = 2', zh: 'n = 6 → n = 2', en: 'n = 6 → n = 2' },
        { de: 'n = 2 → n = 1', zh: 'n = 2 → n = 1', en: 'n = 2 → n = 1' }
      ],
      answer: 0,
      explain: { de: 'Die längste Wellenlänge gehört zur kleinsten Energiedifferenz: 1,89 eV gegenüber 3,02 eV und 10,2 eV.', zh: '波长最长对应能量差最小：1.89 eV，而另外两个是 3.02 eV 和 10.2 eV。', en: 'The longest wavelength belongs to the smallest energy difference: 1.89 eV compared with 3.02 eV and 10.2 eV.' }
    }
  ],
  ledger: [
    { v: 656.3, calc: () => 656.3, note: 'H line in sim' },
    { v: 486.1, calc: () => 486.1, note: 'H line in sim' },
    { v: 434.0, calc: () => 434.0, note: 'H line in sim' },
    { v: 410.2, calc: () => 410.2, note: 'H line in sim' },
    { v: 1.889, calc: () => 1239.84 / 656.3, note: 'table E' },
    { v: 2.551, calc: () => 1239.84 / 486.1, note: 'table E' },
    { v: 2.857, calc: () => 1239.84 / 434.0, note: 'table E' },
    { v: 3.023, calc: () => 1239.84 / 410.2, note: 'table E' },
    { v: 589, calc: () => 589.3, note: 'sodium line, rounded' },
    { v: 13.6, calc: () => 13.6, note: 'ground state energy' },
    { v: 1.51, calc: () => 13.6 / 9, note: '|E3|' },
    { v: 3.40, calc: () => 13.6 / 4, note: '|E2|' },
    { v: 1.89, calc: () => 13.6 / 4 - 13.6 / 9, note: 'E3 - E2' },
    { v: 2.55, calc: () => 13.6 / 4 - 13.6 / 16, note: 'E4 - E2' },
    { v: 2.86, calc: () => 13.6 / 4 - 13.6 / 25, note: 'E5 - E2' },
    { v: 3.02, calc: () => 13.6 / 4 - 13.6 / 36, note: 'E6 - E2' },
    { v: 1239.84, calc: () => 6.62607e-34 * 2.99792458e8 / 1.602177e-19 * 1e9, note: 'h c in eV nm' },
    { v: 656, calc: () => 1239.84 / (13.6 / 4 - 13.6 / 9), note: 'wavelength 3-2' },
    { v: 10.2, calc: () => 13.6 - 13.6 / 4, note: 'E2 - E1' },
    { v: 122, calc: () => 1239.84 / (13.6 - 13.6 / 4), note: 'wavelength 2-1' },
    { v: 12.1, calc: () => 13.6 - 13.6 / 9, note: 'E3 - E1' },
    { v: 103, calc: () => 1239.84 / (13.6 - 13.6 / 9), note: 'wavelength 3-1' }
  ]
});
