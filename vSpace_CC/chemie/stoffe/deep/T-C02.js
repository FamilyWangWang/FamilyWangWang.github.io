/* T-C02 · Wissen: Flammenfärbung und Linienspektren / 焰色反应与线状光谱 / Flame tests and line spectra */
Lab.deep({
  id: 'T-C02',
  lead: {
    de: 'Viele Metalle färben die Brennerflamme ([[flammenfaerbung|Flammenfärbung]]). Ein Spektroskop zerlegt dieses Licht in einzelne Linien. Jedes Element hat sein eigenes Linienmuster, wie einen Fingerabdruck.',
    zh: '许多金属能给灯焰染色（[[flammenfaerbung]]）。分光镜把这种光分解成一条条谱线。每种元素都有自己的谱线图样，就像指纹一样。',
    en: 'Many metals colour the burner flame ([[flammenfaerbung|flame test]]). A spectroscope splits this light into single lines. Every element has its own pattern of lines, like a fingerprint.'
  },
  seen: {
    de: `Zuerst hast du gesehen: Ein Magnesiastäbchen mit Kochsalz in der nichtleuchtenden Flamme lässt sie kräftig gelb leuchten.

Dann hast du mit dem Schalter „Salz“ mindestens vier Proben ausprobiert. Die Anzeige unter dem Bild nennt die Flammenfarbe:

<table><tr><th>Salz von</th><th>Flammenfarbe</th></tr><tr><td>Lithium (Li)</td><td>karminrot</td></tr><tr><td>Natrium (Na)</td><td>gelb</td></tr><tr><td>Kalium (K)</td><td>fahlviolett</td></tr><tr><td>Calcium (Ca)</td><td>ziegelrot</td></tr><tr><td>Strontium (Sr)</td><td>rot</td></tr><tr><td>Barium (Ba)</td><td>fahlgrün</td></tr><tr><td>Kupfer (Cu)</td><td>grün</td></tr></table>

Ohne Salz („ohne“) ist die Flamme fast farblos, nur blassblau.

Lithium und Strontium sehen beide rot aus. Erst das „Spektroskop“ zeigte den Unterschied. Lithium hat eine starke Linie bei 671 nm und eine schwache bei 610 nm. Strontium hat Linien bei 675, 662, 650, 606 und 461 nm. Die letzte liegt im Blauen.

Bei der Mischprobe „Na + K“ sah die Flamme einfach gelb aus. Du hattest vorhergesagt, was man durch Cobaltglas sieht: Mit dem Schalter „Cobaltglas“ erschien die Flamme violett-rosa.

Zum Schluss hast du eine unbekannte Probe X untersucht. Ihre Linien lagen genau dort, wo auch die Lithiumlinien liegen.`,
    zh: `首先你看到：蘸有食盐的氧化镁棒伸入不发光的灯焰后，火焰发出明亮的黄光。

然后你用“盐”开关至少试了四种样品。图下方的读数会写出焰色：

<table><tr><th>哪种金属的盐</th><th>焰色</th></tr><tr><td>锂（Li）</td><td>洋红色</td></tr><tr><td>钠（Na）</td><td>黄色</td></tr><tr><td>钾（K）</td><td>浅紫色</td></tr><tr><td>钙（Ca）</td><td>砖红色</td></tr><tr><td>锶（Sr）</td><td>红色</td></tr><tr><td>钡（Ba）</td><td>黄绿色</td></tr><tr><td>铜（Cu）</td><td>绿色</td></tr></table>

不加盐（“无”）时，火焰几乎无色，只是淡蓝色。

锂和锶看起来都是红色。打开“分光镜”才看出区别。锂在 671 nm 处有一条强线，在 610 nm 处有一条弱线。锶的谱线在 675、662、650、606 和 461 nm，最后一条在蓝色区。

混合样品“Na + K”的火焰看上去就是黄色。你先预测了透过钴玻璃会看到什么，再打开“钴玻璃”开关：火焰呈紫红色。

最后你检查了未知样品 X。它的谱线正好落在锂的谱线所在位置。`,
    en: `First you saw that a magnesia rod with table salt makes the non-luminous flame glow bright yellow.

Then you tried at least four samples with the switch “Salt”. The readout below the picture names the flame colour:

<table><tr><th>Salt of</th><th>Flame colour</th></tr><tr><td>lithium (Li)</td><td>crimson</td></tr><tr><td>sodium (Na)</td><td>yellow</td></tr><tr><td>potassium (K)</td><td>pale violet</td></tr><tr><td>calcium (Ca)</td><td>brick red</td></tr><tr><td>strontium (Sr)</td><td>red</td></tr><tr><td>barium (Ba)</td><td>pale green</td></tr><tr><td>copper (Cu)</td><td>green</td></tr></table>

Without salt (“none”) the flame is almost colourless, only pale blue.

Lithium and strontium both look red. Only the “Spectroscope” showed the difference. Lithium has a strong line at 671 nm and a weak one at 610 nm. Strontium has lines at 675, 662, 650, 606 and 461 nm. The last one is in the blue.

With the mixed sample “Na + K” the flame simply looked yellow. You predicted what you would see through cobalt glass, then switched on “Cobalt glass”: the flame appeared violet-pink.

Finally you examined an unknown sample X. Its lines were exactly where the lithium lines are.`
  },
  why: {
    de: `**Wozu die nichtleuchtende Flamme?** Die leuchtende Brennerflamme strahlt selbst gelb und würde die Farbe der Probe überdecken. Die nichtleuchtende Flamme ist heiß und fast farblos. Das Magnesiastäbchen hält die Hitze aus und färbt die Flamme selbst nicht. Vor jeder neuen Probe nimmt man ein frisches Stäbchen oder glüht es aus, damit keine Reste stören.

**Was in der Flamme passiert:** Ein kleiner Teil des Salzes verdampft. In der heißen Flamme entstehen daraus unter anderem einzelne Metallatome: Die Metall-[[ion|Ionen]] nehmen dabei wieder Elektronen auf.

**Elektronen auf Stufen:** Ein Elektron in einem Atom kann nicht jede beliebige Energie haben, sondern nur bestimmte Werte, die [[energieniveau|Energieniveaus]]. Durch die Hitze wird ein Elektron auf ein höheres Niveau gehoben. Man sagt, das Atom ist angeregt. Sehr schnell fällt das Elektron wieder zurück. Die frei werdende Energie verlässt das Atom als Lichtteilchen, ein [[photon|Photon]].

**Farbe und Energie:** Die Energie des Photons ist genau der Abstand zwischen den beiden Niveaus. Sie legt die [[wellenlaenge|Wellenlänge]] fest: Je größer der Abstand, desto kürzer die Wellenlänge. Blaues und violettes Licht hat kurze Wellenlängen und energiereiche Photonen, rotes Licht hat lange Wellenlängen und energieärmere Photonen.

**Warum Linien?** Weil es nur bestimmte Niveaus gibt, gibt es auch nur ganz bestimmte Abstände und damit nur ganz bestimmte Wellenlängen. Jedes Element hat andere Niveaus, also andere Linien. Im Spektroskop siehst du kein durchgehendes Farbband, sondern ein [[linienspektrum|Linienspektrum]].

**Vergleich:** Stell dir eine Treppe mit ungleich hohen Stufen vor. Ein Ball, der herunterfällt, kann nur die Höhenunterschiede zwischen den Stufen durchfallen. Jede Atomsorte hat ihre eigene Treppe.

**Warum die Farbe täuscht:** Dein Auge mischt alle Linien zu einem einzigen Farbeindruck. Zwei verschiedene Linienmuster können deshalb fast gleich aussehen, wie bei Lithium und Strontium.

**Wellenlängen lesen:** Die Wellenlänge wird in Nanometern angegeben, 1 nm ist ein Milliardstel Meter. Sichtbares Licht reicht etwa von 380 bis 780 nm. Über dem Probenspektrum zeigt das Labor zum Vergleich ein durchgehendes Farbband in diesem Bereich. So siehst du, in welcher Farbe jede Linie leuchtet.

**Unbekannte Proben:** Man vergleicht die Linien der Probe mit den Linien bekannter Stoffe. Es kommt auf ihre Lage an. Stimmt das Muster überein, ist das Element nachgewiesen. So hast du Lithium in Probe X gefunden.

**Was das Cobaltglas tut:** Es ist ein Filter. Im Labormodell lässt es nur Licht unter 500 nm und über 650 nm durch. Das gelbe Natriumlicht bei 589 nm wird verschluckt. Die Kaliumlinien bei 767 und 770 nm (tiefrot) und bei 404 nm (violett) kommen durch. Das Glas erzeugt also keine neue Farbe, es nimmt nur etwas weg.

**Modell und Wirklichkeit:** Das Labor zeichnet die wichtigsten sichtbaren Linien vereinfacht. Bei Calcium, Strontium, Barium und Kupfer stammt ein Teil des Lichts in Wirklichkeit von kleinen Molekülen in der Flamme. Diese leuchten eher in schmalen Bändern als in scharfen Linien.`,
    zh: `**为什么要用不发光的灯焰？** 发光的灯焰本身就发黄光，会盖住样品的颜色。不发光的灯焰温度高，几乎无色。氧化镁棒耐高温，本身也不给火焰染色。每换一个样品，要换一根新棒或把它灼烧干净，以免残留物干扰。

**火焰里发生了什么：** 一小部分盐汽化。在高温火焰中，除别的粒子外，还会生成单个的金属原子：金属[[ion]]在这里重新得到电子。

**电子在台阶上：** 原子中的电子不能具有任意大小的能量，只能取某些特定的值，即[[energieniveau]]。高温把电子提升到较高的能级，这时我们说原子处于激发态。电子很快又跃迁回去，放出的能量以一个光的粒子——[[photon]]——离开原子。

**颜色与能量：** 光子的能量正好等于两个能级之差。它决定了[[wellenlaenge]]：能级差越大，波长越短。蓝光和紫光波长短、光子能量高；红光波长长、光子能量较低。

**为什么是谱线？** 因为能级只能取特定的值，所以只有某些特定的能级差，也就只有某些特定的波长。每种元素的能级各不相同，谱线也就不同。在分光镜里看到的不是连续的彩带，而是[[linienspektrum]]。

**比方：** 想象一段台阶高低不等的楼梯。往下掉的小球只能落过各级台阶之间的高度差。每种原子都有自己的一段楼梯。

**为什么颜色会骗人：** 眼睛把所有谱线混合成一种颜色感觉。所以两种不同的谱线图样看起来可能几乎一样，比如锂和锶。

**读懂波长：** 波长用纳米表示，1 nm 是十亿分之一米。可见光大约从 380 到 780 nm。在样品光谱上方，实验画出这一范围的连续彩带作对照，由此能看出每条谱线发什么颜色的光。

**未知样品：** 把样品的谱线和已知物质的谱线对比，关键看谱线的位置。图样吻合，就检出了该元素。你就是这样在样品 X 中找到锂的。

**钴玻璃做了什么：** 它是一块滤光片。在实验模型里，它只让 500 nm 以下和 650 nm 以上的光通过。589 nm 的钠黄光被吸收。767 和 770 nm（深红）以及 404 nm（紫）的钾线能通过。所以玻璃并没有产生新颜色，只是拿掉了一部分光。

**模型与现实：** 实验里画的是简化后的主要可见谱线。钙、锶、钡和铜的一部分光，实际上来自火焰中的小分子，它们发出的更像是窄的光带，而不是细锐的谱线。`,
    en: `**Why the non-luminous flame?** The luminous burner flame glows yellow itself and would hide the colour of the sample. The non-luminous flame is hot and almost colourless. The magnesia rod withstands the heat and does not colour the flame itself. Before each new sample you take a fresh rod or heat it clean, so that no residues interfere.

**What happens in the flame:** a small part of the salt evaporates. In the hot flame single metal atoms form, among other particles: the metal [[ion|ions]] take up electrons again.

**Electrons on steps:** an electron in an atom cannot have just any energy, only certain values, the [[energieniveau|energy levels]]. The heat lifts an electron to a higher level. We say the atom is excited. Very quickly the electron falls back. The energy set free leaves the atom as a particle of light, a [[photon]].

**Colour and energy:** the energy of the photon is exactly the gap between the two levels. It fixes the [[wellenlaenge|wavelength]]: the larger the gap, the shorter the wavelength. Blue and violet light have short wavelengths and high-energy photons, red light has long wavelengths and lower-energy photons.

**Why lines?** Because there are only certain levels, there are also only certain gaps and therefore only certain wavelengths. Every element has different levels, so different lines. In the spectroscope you see no continuous colour band but a [[linienspektrum|line spectrum]].

**Comparison:** picture a staircase with steps of unequal height. A ball falling down can only drop through the height differences between the steps. Each kind of atom has its own staircase.

**Why colour deceives:** your eye blends all the lines into a single colour impression. Two different line patterns can therefore look almost the same, as with lithium and strontium.

**Reading wavelengths:** wavelength is given in nanometres, 1 nm is a billionth of a metre. Visible light ranges from about 380 to 780 nm. Above the sample spectrum the lab shows a continuous colour band over this range for comparison. So you see in which colour each line glows.

**Unknown samples:** you compare the lines of the sample with the lines of known substances. What matters is their position. If the pattern matches, the element is detected. That is how you found lithium in sample X.

**What the cobalt glass does:** it is a filter. In the lab model it lets through only light below 500 nm and above 650 nm. The yellow sodium light at 589 nm is absorbed. The potassium lines at 767 and 770 nm (deep red) and at 404 nm (violet) get through. So the glass creates no new colour, it only takes something away.

**Model and reality:** the lab draws the main visible lines in simplified form. For calcium, strontium, barium and copper part of the light really comes from small molecules in the flame. These glow more in narrow bands than in sharp lines.`
  },
  mistakes: [
    {
      claim: { de: '„Bei Kochsalz macht das Chlorid die gelbe Farbe.“', zh: '“食盐的黄色是氯离子造成的。”', en: '"With table salt the chloride makes the yellow colour."' },
      fix: {
        de: 'Die gelbe Farbe stammt vom Natrium. Auch andere Natriumsalze, etwa Natriumcarbonat, färben die Flamme gelb.',
        zh: '黄色来自钠。其他钠盐，例如碳酸钠，同样使火焰呈黄色。',
        en: 'The yellow colour comes from the sodium. Other sodium salts, such as sodium carbonate, also colour the flame yellow.'
      }
    },
    {
      claim: { de: '„Das Salz verbrennt, deshalb leuchtet die Flamme farbig.“', zh: '“盐燃烧了，所以火焰有颜色。”', en: '"The salt burns, that is why the flame is coloured."' },
      fix: {
        de: 'Das Licht entsteht nicht durch eine Verbrennung des Salzes. Elektronen werden durch die Hitze angeregt und geben beim Zurückfallen Licht ab. Das Gas des Brenners liefert die Wärme.',
        zh: '光并不是由盐的燃烧产生的。电子受热激发，跃迁回去时放出光。热量由灯的燃气提供。',
        en: 'The light does not come from burning the salt. Electrons are excited by the heat and give off light when they fall back. The gas of the burner supplies the heat.'
      }
    },
    {
      claim: { de: '„Eine rote Flamme bedeutet immer Lithium.“', zh: '“红色火焰一定是锂。”', en: '"A red flame always means lithium."' },
      fix: {
        de: 'Auch Strontium färbt rot. Sicher unterscheiden kann man beide erst am Linienspektrum.',
        zh: '锶也呈红色。要可靠地区分两者，得看线状光谱。',
        en: 'Strontium also colours red. Only the line spectrum tells the two apart reliably.'
      }
    },
    {
      claim: { de: '„Das Cobaltglas färbt die Kaliumflamme violett.“', zh: '“钴玻璃把钾的火焰染成紫色。”', en: '"Cobalt glass colours the potassium flame violet."' },
      fix: {
        de: 'Kalium leuchtet von selbst violett. Das Glas erzeugt keine Farbe, es verschluckt nur Licht, vor allem das störende Gelb des Natriums, das sonst alles überdeckt.',
        zh: '钾本身就发紫光。玻璃并不产生颜色，只是吸收光，主要是干扰的钠黄光，否则它会盖住一切。',
        en: 'Potassium glows violet by itself. The glass creates no colour, it only absorbs light, above all the interfering sodium yellow, which would otherwise hide everything.'
      }
    }
  ],
  life: {
    de: `**Feuerwerk:** Die Farben entstehen auf dieselbe Weise. Strontiumverbindungen liefern Rot, Bariumverbindungen Grün, Natriumverbindungen Gelb.

**Gasherd:** Kocht salziges Nudelwasser über, leuchtet die blaue Flamme plötzlich gelb. Das ist das Natrium.

**Straßenlampen:** Natriumdampflampen leuchten gelborange. Dort bringt elektrischer Strom statt einer Flamme die Atome zum Leuchten.

**Sterne:** Auch im Licht von Sonne und Sternen gibt es Linien. Daraus liest man ab, welche Elemente dort vorkommen. Helium wurde 1868 zuerst im Sonnenspektrum entdeckt.

**Wie geht es weiter?** Hier ging es darum, welches Licht ein Stoff aussendet, also **welcher** Stoff da ist. Im nächsten Experiment misst du, wie viel Licht eine Lösung verschluckt, und bestimmst daraus, **wie viel** darin ist: „Photometrie: das Lambert-Beer-Gesetz“.`,
    zh: `**烟花：** 烟花的颜色就是这样产生的。锶的化合物给出红色，钡的化合物给出绿色，钠的化合物给出黄色。

**燃气灶：** 煮面的盐水溢出来时，蓝色火焰会突然变黄。这就是钠。

**路灯：** 钠蒸气灯发橙黄色的光。在那里让原子发光的不是火焰，而是电流。

**恒星：** 太阳和恒星的光里也有谱线。由此可以读出那里有哪些元素。氦就是 1868 年首先在太阳光谱中发现的。

**接下来：** 这里研究的是物质发出什么光，也就是**有什么**物质。下一个实验要测量溶液吸收了多少光，由此确定里面**有多少**：“分光光度法：朗伯–比尔定律”。`,
    en: `**Fireworks:** the colours arise in the same way. Strontium compounds give red, barium compounds green, sodium compounds yellow.

**Gas stove:** when salty pasta water boils over, the blue flame suddenly glows yellow. That is the sodium.

**Street lamps:** sodium vapour lamps glow yellow-orange. There an electric current instead of a flame makes the atoms glow.

**Stars:** the light of the Sun and the stars also has lines. From them one reads which elements are there. Helium was first discovered in the solar spectrum in 1868.

**What next?** Here it was about which light a substance gives off, that is, **which** substance is there. In the next experiment you measure how much light a solution absorbs and from this find **how much** is in it: "Photometry: the Beer–Lambert law".`
  },
  quiz: [
    {
      q: { de: 'Ein Elektron fällt bei Atom A über einen größeren Energieabstand zurück als bei Atom B. Was gilt für das Licht von A?', zh: '原子 A 中电子跃迁回去时跨过的能级差比原子 B 大。A 发出的光怎样？', en: 'In atom A an electron falls back across a larger energy gap than in atom B. What holds for the light from A?' },
      options: [
        { de: 'Es hat eine kürzere Wellenlänge als das von B.', zh: '波长比 B 的光短。', en: 'It has a shorter wavelength than that of B.' },
        { de: 'Es hat eine längere Wellenlänge als das von B.', zh: '波长比 B 的光长。', en: 'It has a longer wavelength than that of B.' },
        { de: 'Es hat dieselbe Wellenlänge wie das von B.', zh: '波长与 B 的光相同。', en: 'It has the same wavelength as that of B.' }
      ],
      answer: 0,
      explain: { de: 'Ein größerer Abstand bedeutet ein energiereicheres Photon und damit eine kürzere Wellenlänge.', zh: '能级差越大，光子能量越高，波长就越短。', en: 'A larger gap means a higher-energy photon and therefore a shorter wavelength.' }
    },
    {
      q: { de: 'Eine Probe zeigt Linien bei 589, 671 und 610 nm (im Labormodell). Welche Metalle sind darin?', zh: '某样品在 589、671 和 610 nm 处有谱线（按实验模型）。它含哪些金属？', en: 'A sample shows lines at 589, 671 and 610 nm (in the lab model). Which metals are in it?' },
      options: [
        { de: 'Natrium und Lithium', zh: '钠和锂', en: 'Sodium and lithium' },
        { de: 'Natrium und Kalium', zh: '钠和钾', en: 'Sodium and potassium' },
        { de: 'Nur Strontium', zh: '只有锶', en: 'Only strontium' }
      ],
      answer: 0,
      explain: { de: '589 nm ist die Natriumlinie, 671 und 610 nm sind die Lithiumlinien.', zh: '589 nm 是钠线，671 和 610 nm 是锂线。', en: '589 nm is the sodium line, 671 and 610 nm are the lithium lines.' }
    },
    {
      q: { de: 'Du betrachtest eine reine Natriumflamme durch das Cobaltglas (Labormodell). Was siehst du?', zh: '你透过钴玻璃观察纯钠的火焰（实验模型）。看到什么？', en: 'You look at a pure sodium flame through the cobalt glass (lab model). What do you see?' },
      options: [
        { de: 'Kaum etwas vom Natriumlicht', zh: '几乎看不到钠的光', en: 'Hardly any of the sodium light' },
        { de: 'Ein kräftiges Gelb', zh: '鲜明的黄色', en: 'A strong yellow' },
        { de: 'Ein kräftiges Grün', zh: '鲜明的绿色', en: 'A strong green' }
      ],
      answer: 0,
      explain: { de: 'Die Natriumlinie bei 589 nm liegt im verschluckten Bereich zwischen 500 und 650 nm.', zh: '589 nm 的钠线处在 500 到 650 nm 的吸收范围内。', en: 'The sodium line at 589 nm lies in the absorbed range between 500 and 650 nm.' }
    }
  ],
  ledger: [
    { v: 671, calc: () => Math.round(670.8), note: 'Li line (sim)' },
    { v: 610, calc: () => Math.round(610.4), note: 'Li line (sim)' },
    { v: 675, calc: () => 675, note: 'Sr line (sim)' },
    { v: 662, calc: () => 662, note: 'Sr line (sim)' },
    { v: 650, calc: () => 650, note: 'Sr line (sim); cobalt glass limit' },
    { v: 606, calc: () => 606, note: 'Sr line (sim)' },
    { v: 461, calc: () => Math.round(460.7), note: 'Sr line (sim)' },
    { v: 589, calc: () => Math.round(589.0), note: 'Na line' },
    { v: 767, calc: () => Math.round(766.5), note: 'K line, readout value' },
    { v: 770, calc: () => Math.round(769.9), note: 'K line' },
    { v: 404, calc: () => Math.round(404.4), note: 'K line' },
    { v: 500, calc: () => 500, note: 'cobalt glass limit (sim)' },
    { v: 380, calc: () => 380, note: 'visible range / strip start' },
    { v: 780, calc: () => 380 + 400, note: 'visible range / strip end' },
    { v: 1868, calc: () => 1868, note: 'year of helium discovery' }
  ]
});
