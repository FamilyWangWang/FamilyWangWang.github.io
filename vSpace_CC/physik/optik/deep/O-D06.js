/* O-D06 · Wissen: Der Photoeffekt / 光电效应 / The photoelectric effect */
Lab.deep({
  id: 'O-D06',
  lead: {
    de: 'Licht kann Elektronen aus einem Metall herauslösen – aber nur, wenn seine **Frequenz** hoch genug ist. Wie hell das Licht ist, entscheidet nur über die Zahl der Elektronen, nicht über ihre Energie. Das erklärt Einstein mit Lichtpaketen der Energie **h · f**: Ein Paket löst genau ein Elektron heraus.',
    zh: '光可以把电子从金属中打出来——但前提是它的**频率**足够高。光的亮度只决定电子的数目，而不决定电子的能量。爱因斯坦用能量为 **h · f** 的光的能量包来解释：一个能量包恰好打出一个电子。',
    en: 'Light can knock electrons out of a metal – but only if its **frequency** is high enough. The brightness of the light decides only how many electrons come out, not how much energy they have. Einstein explained this with packets of light of energy **h · f**: one packet knocks out exactly one electron.'
  },
  seen: {
    de: `**Zinkplatte am Elektroskop.** Die negativ geladene Zinkplatte verlor unter der Quecksilberdampflampe ihre Ladung: Das UV-Licht löste Elektronen heraus. Hinter der Glasplatte (sie verschluckt das UV), mit der sehr hellen LED-Lampe (kein UV) und bei **positiver** Platte änderte sich der Ausschlag nicht. Heller sichtbares Licht ersetzt also das UV nicht; und bei positiver Ladung zieht die Platte die herausgelösten Elektronen sofort wieder zurück.

**Fotozelle.** Hier misst du genauer. Die Kathode hat in der Simulation die Austrittsarbeit W_A = 2,00 eV. Mit der Gegenspannung U bremst du die Elektronen; bei der Spannung U₀ ist der Strom null. Bei 436 nm (100 %) beginnt der Strom bei U = 0 mit 2,0 nA und sinkt mit wachsendem U linear auf null, bei U₀ = 0,844 V. Bei 50 % Helligkeit startet er nur bei 1,0 nA, **U₀ bleibt aber 0,844 V**.

Dann hast du die Farben durchgemessen:

<table><tr><th>λ</th><th>f</th><th>Photonenenergie</th><th>U₀</th></tr><tr><td>650 nm (LED)</td><td>4,61 · 10¹⁴ Hz</td><td>1,91 eV</td><td>kein Strom</td></tr><tr><td>578 nm</td><td>5,19 · 10¹⁴ Hz</td><td>2,15 eV</td><td>0,145 V</td></tr><tr><td>546 nm</td><td>5,49 · 10¹⁴ Hz</td><td>2,27 eV</td><td>0,271 V</td></tr><tr><td>436 nm</td><td>6,88 · 10¹⁴ Hz</td><td>2,84 eV</td><td>0,844 V</td></tr><tr><td>405 nm</td><td>7,40 · 10¹⁴ Hz</td><td>3,06 eV</td><td>1,062 V</td></tr><tr><td>365 nm</td><td>8,21 · 10¹⁴ Hz</td><td>3,40 eV</td><td>1,397 V</td></tr></table>

Die Punkte im U₀-f-Diagramm liegen auf einer Geraden. Zwischen 436 nm und 365 nm steigt U₀ um 0,553 V, während f um 1,34 · 10¹⁴ Hz wächst. Die Steigung beträgt also etwa 4,1 · 10⁻¹⁵ V·s (mit den ungerundeten Werten 4,14 · 10⁻¹⁵ V·s) – das ist h / e.`,
    zh: `**验电器上的锌板。** 带负电的锌板在汞灯照射下失去了电荷：紫外线把电子打了出来。放上玻璃板（它吸收紫外线）、用很亮的 LED 灯（没有紫外线）、或者锌板带**正电**时，指针张角都没有变化。可见光再亮也代替不了紫外线；而锌板带正电时，打出来的电子立刻又被拉了回去。

**光电管。** 这里测得更精确。模拟中阴极的逸出功是 W_A = 2.00 eV。你用反向电压 U 使电子减速；电压为 U₀ 时电流为零。436 nm（100 %）时，U = 0 处的电流是 2.0 nA，随 U 增大线性下降，到 U₀ = 0.844 V 时为零。亮度为 50 % 时电流起点只有 1.0 nA，但 **U₀ 仍是 0.844 V**。

然后你测了各种颜色：

<table><tr><th>λ</th><th>f</th><th>光子能量</th><th>U₀</th></tr><tr><td>650 nm（LED）</td><td>4.61 × 10¹⁴ Hz</td><td>1.91 eV</td><td>无电流</td></tr><tr><td>578 nm</td><td>5.19 × 10¹⁴ Hz</td><td>2.15 eV</td><td>0.145 V</td></tr><tr><td>546 nm</td><td>5.49 × 10¹⁴ Hz</td><td>2.27 eV</td><td>0.271 V</td></tr><tr><td>436 nm</td><td>6.88 × 10¹⁴ Hz</td><td>2.84 eV</td><td>0.844 V</td></tr><tr><td>405 nm</td><td>7.40 × 10¹⁴ Hz</td><td>3.06 eV</td><td>1.062 V</td></tr><tr><td>365 nm</td><td>8.21 × 10¹⁴ Hz</td><td>3.40 eV</td><td>1.397 V</td></tr></table>

U₀-f 图上的点在一条直线上。从 436 nm 到 365 nm，U₀ 增大 0.553 V，而 f 增大 1.34 × 10¹⁴ Hz。所以斜率约为 4.1 × 10⁻¹⁵ V·s（用未取整的数值算是 4.14 × 10⁻¹⁵ V·s）——这就是 h / e。`,
    en: `**Zinc plate on the electroscope.** The negatively charged zinc plate lost its charge under the mercury lamp: the UV light knocked electrons out. Behind the glass plate (it swallows UV), with the very bright LED lamp (no UV) and with a **positive** plate the deflection did not change. So bright visible light does not replace UV; and with a positive charge the plate pulls the released electrons straight back.

**Photocell.** Here you measure more precisely. In the simulation the cathode has the work function W_A = 2.00 eV. With the counter voltage U you brake the electrons; at the voltage U₀ the current is zero. At 436 nm (100 %) the current starts at 2.0 nA for U = 0 and falls linearly with increasing U to zero at U₀ = 0.844 V. At 50 % brightness it starts at only 1.0 nA, but **U₀ stays 0.844 V**.

Then you measured the colours:

<table><tr><th>λ</th><th>f</th><th>photon energy</th><th>U₀</th></tr><tr><td>650 nm (LED)</td><td>4.61 · 10¹⁴ Hz</td><td>1.91 eV</td><td>no current</td></tr><tr><td>578 nm</td><td>5.19 · 10¹⁴ Hz</td><td>2.15 eV</td><td>0.145 V</td></tr><tr><td>546 nm</td><td>5.49 · 10¹⁴ Hz</td><td>2.27 eV</td><td>0.271 V</td></tr><tr><td>436 nm</td><td>6.88 · 10¹⁴ Hz</td><td>2.84 eV</td><td>0.844 V</td></tr><tr><td>405 nm</td><td>7.40 · 10¹⁴ Hz</td><td>3.06 eV</td><td>1.062 V</td></tr><tr><td>365 nm</td><td>8.21 · 10¹⁴ Hz</td><td>3.40 eV</td><td>1.397 V</td></tr></table>

The points in the U₀-f diagram lie on a straight line. From 436 nm to 365 nm, U₀ rises by 0.553 V while f grows by 1.34 · 10¹⁴ Hz. The slope is therefore about 4.1 · 10⁻¹⁵ V·s (4.14 · 10⁻¹⁵ V·s with the unrounded values) – that is h / e.`
  },
  why: {
    de: `Nach dem Wellenbild würde man erwarten: Je heller das Licht, desto kräftiger wird ein Elektron „geschüttelt“ und desto schneller verlässt es das Metall. Außerdem müsste jede Farbe irgendwann wirken, man müsste nur lange genug beleuchten, und bei schwachem Licht müsste es erst eine Weile dauern, bis ein Elektron genug Energie gesammelt hat. Das Experiment zeigt das Gegenteil: Die Energie der Elektronen hängt nicht von der Helligkeit ab, und unterhalb einer [[grenzfrequenz]] fließt gar nichts.

Einsteins Deutung (1905): Licht gibt seine Energie nur in Portionen ab, den [[photon|Photonen]]. Ein Photon der Frequenz f trägt die Energie **E = h · f**. Bei einem Stoß übergibt es **alles** an **ein** Elektron. Das Elektron braucht davon mindestens die [[austrittsarbeit]] W_A, um das Metall zu verlassen. Was übrig bleibt, ist Bewegungsenergie – und zwar höchstens, denn Elektronen aus tieferen Schichten verlieren unterwegs weitere Energie.

So erklärt sich alles, was du gesehen hast:

<ul><li>**Helligkeit:** Doppelt so helles Licht gleicher Farbe heißt doppelt so viele Photonen, jedes mit gleicher Energie. Der Strom verdoppelt sich, U₀ nicht.</li><li>**Grenzfrequenz:** Ist h · f kleiner als W_A, reicht ein Photon nicht aus. Bei Rot (1,91 eV) fließt kein Strom, weil 1,91 eV < 2,00 eV – auch nicht bei großer Helligkeit, denn bei gewöhnlichem Licht trifft ein Photon ein Elektron, und ein Elektron addiert nicht die Energie mehrerer Photonen.</li><li>**Keine Verzögerung:** Die Energie kommt auf einen Schlag, nicht erst nach Aufsammeln.</li></ul>

Bei der [[gegenfeldmethode]] misst du die größte Bewegungsenergie: Das schnellste Elektron schafft das Gegenfeld gerade nicht mehr, wenn e · U₀ = E_kin,max ist. Bei U₀ werden also durchaus noch Elektronen herausgelöst – sie erreichen nur die Anode nicht mehr.`,
    zh: `按照波动图像，人们会预期：光越亮，电子被“晃动”得越厉害，离开金属时就越快。而且每种颜色的光，只要照得足够久，迟早都会起作用；光弱时，电子还得先过一会儿才能积累够能量。实验却显示相反的结果：电子的能量与亮度无关，而低于[[grenzfrequenz]]时根本没有电流。

爱因斯坦的解释（1905 年）：光只能一份一份地交出能量，这一份份叫[[photon|光子]]。频率为 f 的光子带有能量 **E = h · f**。碰撞时它把**全部**能量交给**一个**电子。电子至少要用其中的[[austrittsarbeit]] W_A 才能离开金属。剩下的就是动能——而且是最大值，因为来自较深层的电子在路上还会损失能量。

你看到的一切都由此得到解释：

<ul><li>**亮度：** 同一颜色、亮度加倍的光，意味着光子数加倍，每个光子的能量不变。电流加倍，U₀ 不变。</li><li>**截止频率：** 如果 h · f 小于 W_A，一个光子就不够。红光（1.91 eV）时没有电流，因为 1.91 eV < 2.00 eV——再亮也不行，因为在普通光下，一个光子打一个电子，而电子不会把几个光子的能量加起来。</li><li>**没有延迟：** 能量一次到位，不需要先积累。</li></ul>

用[[gegenfeldmethode]]测的是最大动能：当 e · U₀ = E_kin,max 时，速度最大的电子恰好过不了反向电场。所以在 U₀ 时仍然有电子被打出来——只是它们到达不了阳极。`,
    en: `According to the wave picture you would expect: the brighter the light, the harder an electron is "shaken" and the faster it leaves the metal. Also every colour should work in the end, if you only light long enough, and with weak light it should take a while before an electron has collected enough energy. The experiment shows the opposite: the energy of the electrons does not depend on the brightness, and below a [[grenzfrequenz|threshold frequency]] nothing flows at all.

Einstein's interpretation (1905): light gives off its energy only in portions, the [[photon|photons]]. A photon of frequency f carries the energy **E = h · f**. In a collision it hands over **all** of it to **one** electron. The electron needs at least the [[austrittsarbeit|work function]] W_A of it to leave the metal. What is left is kinetic energy – and it is the maximum, because electrons from deeper layers lose more energy on the way.

This explains everything you saw:

<ul><li>**Brightness:** twice as bright light of the same colour means twice as many photons, each with the same energy. The current doubles, U₀ does not.</li><li>**Threshold frequency:** if h · f is smaller than W_A, one photon is not enough. With red (1.91 eV) no current flows, because 1.91 eV < 2.00 eV – not even at high brightness, since in ordinary light one photon hits one electron, and an electron does not add up the energy of several photons.</li><li>**No delay:** the energy arrives in one go, not after being collected.</li></ul>

With the [[gegenfeldmethode|counter-field method]] you measure the greatest kinetic energy: the fastest electron just fails to get through the counter field when e · U₀ = E_kin,max. So at U₀ electrons are still being knocked out – they just no longer reach the anode.`
  },
  formula: {
    intro: {
      de: 'Energieerhaltung für **einen** Stoß: Photonenenergie = Austrittsarbeit + größte Bewegungsenergie. Die größte Bewegungsenergie misst du mit der Gegenspannung: E_kin,max = e · U₀.',
      zh: '一次碰撞的能量守恒：光子能量 = 逸出功 + 最大动能。最大动能用反向电压测得：E_kin,max = e · U₀。',
      en: 'Energy conservation for **one** collision: photon energy = work function + greatest kinetic energy. You measure the greatest kinetic energy with the counter voltage: E_kin,max = e · U₀.'
    },
    eq: 'e · U₀ = h · f − W_A',
    read: {
      de: 'e mal U₀ gleich h mal f minus W_A. Umgestellt: U₀ = (h / e) · f − W_A / e – eine Gerade mit der Steigung h / e.',
      zh: 'e 乘 U₀ 等于 h 乘 f 减 W_A。变形：U₀ = (h / e) · f − W_A / e——一条斜率为 h / e 的直线。',
      en: 'e times U₀ equals h times f minus W_A. Rearranged: U₀ = (h / e) · f − W_A / e – a straight line with slope h / e.'
    },
    symbols: [
      ['e', { de: 'Elementarladung, 1,602 · 10⁻¹⁹ C', zh: '元电荷，1.602 × 10⁻¹⁹ C', en: 'elementary charge, 1.602 · 10⁻¹⁹ C' }],
      ['U₀', { de: 'Gegenspannung, bei der der Strom null wird, in V', zh: '使电流变为零的反向电压，单位 V', en: 'counter voltage at which the current becomes zero, in V' }],
      ['h', { de: 'plancksches Wirkungsquantum, 6,63 · 10⁻³⁴ J·s', zh: '普朗克常量，6.63 × 10⁻³⁴ J·s', en: 'Planck constant, 6.63 · 10⁻³⁴ J·s' }],
      ['f', { de: 'Frequenz des Lichts in Hz, f = c / λ', zh: '光的频率，单位 Hz，f = c / λ', en: 'frequency of the light in Hz, f = c / λ' }],
      ['W_A', { de: 'Austrittsarbeit des Kathodenmaterials in eV (hier 2,00 eV)', zh: '阴极材料的逸出功，单位 eV（这里是 2.00 eV）', en: 'work function of the cathode material in eV (here 2.00 eV)' }]
    ],
    example: {
      de: `Blaues Licht, λ = 436 nm: f = c / λ = 3,00 · 10⁸ m/s / 436 · 10⁻⁹ m = 6,88 · 10¹⁴ Hz. Die Photonenenergie ist h · f = 2,84 eV. Dann gilt e · U₀ = 2,84 eV − 2,00 eV = 0,84 eV, also **U₀ ≈ 0,84 V** – das Gerät zeigt 0,844 V.

Die **Grenzfrequenz** folgt aus E_kin,max = 0: f_G = W_A / h = 2,00 eV / (4,14 · 10⁻¹⁵ eV·s) = **4,83 · 10¹⁴ Hz**, das entspricht λ_G ≈ 620 nm. Rot mit 650 nm liegt darüber (also bei zu kleiner Frequenz), Gelb mit 578 nm darunter – dort fließt Strom.`,
      zh: `蓝光，λ = 436 nm：f = c / λ = 3.00 × 10⁸ m/s / 436 × 10⁻⁹ m = 6.88 × 10¹⁴ Hz。光子能量是 h · f = 2.84 eV。于是 e · U₀ = 2.84 eV − 2.00 eV = 0.84 eV，即 **U₀ ≈ 0.84 V**——仪器显示 0.844 V。

**截止频率**由 E_kin,max = 0 得出：f_G = W_A / h = 2.00 eV / (4.14 × 10⁻¹⁵ eV·s) = **4.83 × 10¹⁴ Hz**，对应 λ_G ≈ 620 nm。650 nm 的红光波长比它长（所以频率太小），578 nm 的黄光波长比它短——那里有电流。`,
      en: `Blue light, λ = 436 nm: f = c / λ = 3.00 · 10⁸ m/s / 436 · 10⁻⁹ m = 6.88 · 10¹⁴ Hz. The photon energy is h · f = 2.84 eV. Then e · U₀ = 2.84 eV − 2.00 eV = 0.84 eV, so **U₀ ≈ 0.84 V** – the instrument shows 0.844 V.

The **threshold frequency** follows from E_kin,max = 0: f_G = W_A / h = 2.00 eV / (4.14 · 10⁻¹⁵ eV·s) = **4.83 · 10¹⁴ Hz**, which corresponds to λ_G ≈ 620 nm. Red at 650 nm lies beyond it (so its frequency is too low), yellow at 578 nm lies inside – there current flows.`
    },
    deeper: {
      de: 'Eine Zahl, die man sich merken kann: Photonenenergie in eV ≈ 1240 / λ in nm. Für 365 nm sind das 3,40 eV. Bei Zink liegt die Austrittsarbeit bei etwa 4,3 eV; die starke Hg-Linie bei 254 nm hat 4,9 eV und reicht daher, die Linien bei sichtbarem Licht und bei 365 nm nicht.',
      zh: '一个好记的数：光子能量（单位 eV）≈ 1240 / λ（单位 nm）。365 nm 的光子是 3.40 eV。锌的逸出功约为 4.3 eV；汞灯 254 nm 的强谱线能量为 4.9 eV，所以够用，而可见光谱线和 365 nm 谱线不够。',
      en: 'A number worth remembering: photon energy in eV ≈ 1240 / λ in nm. For 365 nm that is 3.40 eV. For zinc the work function is about 4.3 eV; the strong Hg line at 254 nm has 4.9 eV and so is enough, the visible lines and the line at 365 nm are not.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Helleres Licht macht die Elektronen schneller.“', zh: '“光越亮，电子越快。”', en: '"Brighter light makes the electrons faster."' },
      fix: {
        de: 'Helleres Licht gleicher Farbe heißt mehr Photonen, nicht stärkere. Es kommen mehr Elektronen heraus (Strom wächst), ihre größte Energie bleibt gleich – bei 436 nm war U₀ bei 100 % und 50 % jeweils 0,844 V. Schneller werden sie nur bei höherer Frequenz.',
        zh: '同一颜色的光更亮，是光子更多，而不是光子更强。打出的电子更多（电流增大），但最大能量不变——436 nm 时 100 % 和 50 % 的 U₀ 都是 0.844 V。只有频率更高，电子才会更快。',
        en: 'Brighter light of the same colour means more photons, not stronger ones. More electrons come out (the current grows), but their greatest energy stays the same – at 436 nm U₀ was 0.844 V at both 100 % and 50 %. Electrons get faster only with a higher frequency.'
      }
    },
    {
      claim: { de: '„Rotes Licht muss nur lange oder hell genug sein, dann löst es auch Elektronen heraus.“', zh: '“红光只要照得够久或够亮，也能打出电子。”', en: '"Red light only has to be long or bright enough, then it also knocks electrons out."' },
      fix: {
        de: 'Bei gewöhnlichem Licht entscheidet ein einzelnes Photon: 1,91 eV sind weniger als die 2,00 eV Austrittsarbeit. Mehr Photonen ändern daran nichts, und Warten hilft auch nicht, weil das Elektron keine Energie über längere Zeit sammelt.',
        zh: '在普通光下，由单个光子决定：1.91 eV 小于 2.00 eV 的逸出功。光子再多也没用，等再久也没用，因为电子不会长时间积累能量。',
        en: 'In ordinary light a single photon decides: 1.91 eV is less than the work function of 2.00 eV. More photons change nothing, and waiting does not help either, because the electron does not collect energy over a longer time.'
      }
    },
    {
      claim: { de: '„Bei U₀ werden keine Elektronen mehr herausgelöst.“', zh: '“到了 U₀，就不再有电子被打出来了。”', en: '"At U₀ no electrons are knocked out any more."' },
      fix: {
        de: 'Herausgelöst werden sie weiterhin. Die Gegenspannung bremst sie nur: Bei U₀ kommt selbst das schnellste Elektron nicht mehr an der Anode an, der gemessene Strom ist null.',
        zh: '电子照样被打出来，只是被反向电压减速了：到 U₀ 时，连最快的电子也到不了阳极，测得的电流为零。',
        en: 'They are still knocked out. The counter voltage only brakes them: at U₀ even the fastest electron no longer reaches the anode, and the measured current is zero.'
      }
    },
    {
      claim: { de: '„Die positive Zinkplatte zeigt keinen Photoeffekt, weil UV dann keine Elektronen herauslöst.“', zh: '“带正电的锌板没有光电效应，因为这时紫外线打不出电子。”', en: '"The positive zinc plate shows no photoelectric effect, because UV then knocks no electrons out."' },
      fix: {
        de: 'Das UV löst auch dann Elektronen heraus. Die positive Platte zieht sie aber sofort zurück, darum ändert sich ihre Ladung nicht. Beobachtet haben wir nur: Der Ausschlag bleibt gleich.',
        zh: '紫外线照样会打出电子，只是带正电的锌板立刻把它们拉了回去，所以它的电荷不变。我们观察到的只是：指针张角不变。',
        en: 'UV still knocks electrons out. But the positive plate pulls them straight back, so its charge does not change. All we observed is that the deflection stays the same.'
      }
    }
  ],
  life: {
    de: `**Lichtschranken und Belichtungsmesser:** Die klassische Fotozelle liefert einen Strom, sobald Licht über der Grenzfrequenz auf sie fällt. Der **Photomultiplier** verstärkt einzelne herausgelöste Elektronen durch Lawinen und kann einzelne Photonen nachweisen – in der Medizin und Astronomie.

**Solarzellen und Kamerasensoren** arbeiten mit dem verwandten **inneren** Photoeffekt: Photonen heben Elektronen im Halbleiter auf ein höheres Energieniveau, sie verlassen das Material aber nicht.

**Grundlagen der Physik:** Der Photoeffekt war einer der ersten Beweise dafür, dass Licht auch Teilcheneigenschaften hat. Einstein bekam 1921 den Nobelpreis für Physik, ausdrücklich für die Erklärung des Photoeffekts.

Als Nächstes folgt: Interferenz an dünnen Schichten.`,
    zh: `**光控开关和曝光表：** 经典光电管只要有高于截止频率的光照射，就会产生电流。**光电倍增管**通过雪崩过程放大单个被打出的电子，可以探测单个光子——用在医学和天文学中。

**太阳能电池和相机传感器**利用的是与之相关的**内**光电效应：光子把半导体中的电子提升到更高的能级，但电子并不离开材料。

**物理学基础：** 光电效应是光也具有粒子性的最早证据之一。爱因斯坦于 1921 年获得诺贝尔物理学奖，正是因为他对光电效应的解释。

下一课是：薄膜干涉。`,
    en: `**Light barriers and exposure meters:** the classical photocell delivers a current as soon as light above the threshold frequency falls on it. The **photomultiplier** amplifies single released electrons through avalanches and can detect single photons – in medicine and astronomy.

**Solar cells and camera sensors** work with the related **internal** photoelectric effect: photons lift electrons in the semiconductor to a higher energy level, but the electrons do not leave the material.

**Foundations of physics:** the photoelectric effect was one of the first proofs that light also has particle properties. Einstein received the Nobel Prize in Physics in 1921, expressly for his explanation of the photoelectric effect.

Next comes: interference in thin films.`
  },
  quiz: [
    {
      q: { de: 'Die Kathode hat die Austrittsarbeit 2,00 eV und wird mit UV der Wellenlänge 365 nm (Photonenenergie 3,40 eV) beleuchtet. Bei welcher Gegenspannung U₀ wird der Strom null?', zh: '阴极的逸出功为 2.00 eV，用波长 365 nm（光子能量 3.40 eV）的紫外线照射。反向电压 U₀ 为多大时电流变为零？', en: 'The cathode has the work function 2.00 eV and is lit with UV of wavelength 365 nm (photon energy 3.40 eV). At which counter voltage U₀ does the current become zero?' },
      options: [
        { de: '1,40 V', zh: '1.40 V', en: '1.40 V' },
        { de: '3,40 V', zh: '3.40 V', en: '3.40 V' },
        { de: '5,40 V', zh: '5.40 V', en: '5.40 V' },
        { de: '0,59 V', zh: '0.59 V', en: '0.59 V' }
      ],
      answer: 0,
      explain: { de: 'e · U₀ = h · f − W_A = 3,40 eV − 2,00 eV = 1,40 eV, also U₀ = 1,40 V (die Simulation zeigt 1,397 V).', zh: 'e · U₀ = h · f − W_A = 3.40 eV − 2.00 eV = 1.40 eV，所以 U₀ = 1.40 V（模拟显示 1.397 V）。', en: 'e · U₀ = h · f − W_A = 3.40 eV − 2.00 eV = 1.40 eV, so U₀ = 1.40 V (the simulation shows 1.397 V).' }
    },
    {
      q: { de: 'In der Fotozelle (Gegenspannung U = 0, Licht von 436 nm) wird die Helligkeit von 100 % auf 50 % gesenkt. Was gilt für den Strom?', zh: '在光电管中（反向电压 U = 0，436 nm 的光）把亮度从 100 % 降到 50 %。电流会怎样？', en: 'In the photocell (counter voltage U = 0, light of 436 nm) the brightness is reduced from 100 % to 50 %. What happens to the current?' },
      options: [
        { de: 'Er halbiert sich auf 1,0 nA.', zh: '减半，变为 1.0 nA。', en: 'It halves to 1.0 nA.' },
        { de: 'Er bleibt bei 2,0 nA.', zh: '仍是 2.0 nA。', en: 'It stays at 2.0 nA.' },
        { de: 'Er sinkt auf null.', zh: '降为零。', en: 'It drops to zero.' }
      ],
      answer: 0,
      explain: { de: 'Halb so viele Photonen lösen halb so viele Elektronen pro Sekunde heraus: 2,0 nA werden zu 1,0 nA. Die Energie pro Elektron (U₀ = 0,844 V) ändert sich nicht.', zh: '光子数减半，每秒打出的电子也减半：2.0 nA 变成 1.0 nA。每个电子的能量（U₀ = 0.844 V）不变。', en: 'Half as many photons release half as many electrons per second: 2.0 nA becomes 1.0 nA. The energy per electron (U₀ = 0.844 V) does not change.' }
    },
    {
      q: { de: 'Man trägt für eine Kathode U₀ gegen die Frequenz f auf (f in Hz, U₀ in V). Was liefert die Steigung der Geraden?', zh: '对某个阴极作 U₀ 随频率 f 变化的图（f 的单位为 Hz，U₀ 的单位为 V）。直线的斜率给出什么？', en: 'For a cathode one plots U₀ against the frequency f (f in Hz, U₀ in V). What does the slope of the line give?' },
      options: [
        { de: 'h / e', zh: 'h / e', en: 'h / e' },
        { de: 'W_A / e', zh: 'W_A / e', en: 'W_A / e' },
        { de: 'h · e', zh: 'h · e', en: 'h · e' },
        { de: 'die Grenzfrequenz f_G', zh: '截止频率 f_G', en: 'the threshold frequency f_G' }
      ],
      answer: 0,
      explain: { de: 'Aus U₀ = (h / e) · f − W_A / e liest man die Steigung h / e ab. W_A / e ist der Achsenabschnitt (mit Minuszeichen), die Grenzfrequenz der Schnittpunkt mit der f-Achse.', zh: '由 U₀ = (h / e) · f − W_A / e 可读出斜率为 h / e。W_A / e 是纵轴截距（带负号），截止频率是与 f 轴的交点。', en: 'From U₀ = (h / e) · f − W_A / e the slope is h / e. W_A / e is the intercept (with a minus sign), and the threshold frequency is the intersection with the f axis.' }
    }
  ],
  ledger: [
    { v: 2.0, calc: () => 2.0, note: 'Fotostrom bei 100 % in nA (I_s)' },
    { v: 1.0, calc: () => 2.0 * 0.5, note: 'Fotostrom bei 50 % in nA' },
    { v: 0.844, calc: () => 1240 / 436 - 2.0, note: 'U0 bei 436 nm in V' },
    { v: 0.145, calc: () => 1240 / 578 - 2.0, note: 'U0 bei 578 nm' },
    { v: 0.271, calc: () => 1240 / 546 - 2.0, note: 'U0 bei 546 nm' },
    { v: 1.062, calc: () => 1240 / 405 - 2.0, note: 'U0 bei 405 nm' },
    { v: 1.397, calc: () => 1240 / 365 - 2.0, note: 'U0 bei 365 nm' },
    { v: 1.91, calc: () => 1240 / 650, note: 'Photonenenergie 650 nm in eV' },
    { v: 2.15, calc: () => 1240 / 578, note: 'Photonenenergie 578 nm' },
    { v: 2.27, calc: () => 1240 / 546, note: 'Photonenenergie 546 nm' },
    { v: 2.84, calc: () => 1240 / 436, note: 'Photonenenergie 436 nm' },
    { v: 3.06, calc: () => 1240 / 405, note: 'Photonenenergie 405 nm' },
    { v: 3.4, calc: () => 1240 / 365, note: 'Photonenenergie 365 nm' },
    { v: 4.61, calc: () => 2.99792458e8 / 650e-9 / 1e14, note: 'f bei 650 nm in 10^14 Hz' },
    { v: 5.19, calc: () => 2.99792458e8 / 578e-9 / 1e14, note: 'f bei 578 nm' },
    { v: 5.49, calc: () => 2.99792458e8 / 546e-9 / 1e14, note: 'f bei 546 nm' },
    { v: 6.88, calc: () => 2.99792458e8 / 436e-9 / 1e14, note: 'f bei 436 nm' },
    { v: 7.4, calc: () => 2.99792458e8 / 405e-9 / 1e14, note: 'f bei 405 nm' },
    { v: 8.21, calc: () => 2.99792458e8 / 365e-9 / 1e14, note: 'f bei 365 nm' },
    { v: 0.553, calc: () => (1240 / 365) - (1240 / 436), note: 'Anstieg von U0 436→365 nm in V' },
    { v: 1.34, calc: () => (2.99792458e8 / 365e-9 - 2.99792458e8 / 436e-9) / 1e14, note: 'Anstieg von f in 10^14 Hz' },
    { v: 4.14, calc: () => 6.62607e-34 / 1.602177e-19 * 1e15, note: 'h/e in 10^-15 V s' },
    { v: 4.1, calc: () => 0.553 / 1.34 * 10, note: 'Steigung aus gerundeten Werten, 10^-15 V s' },
    { v: 0.84, calc: () => 1240 / 436 - 2.0, note: 'e U0 in eV (gerundet)' },
    { v: 4.83, calc: () => 2.0 / 4.14e-15 / 1e14, note: 'Grenzfrequenz in 10^14 Hz' },
    { v: 620, calc: () => 1240 / 2.0, note: 'Grenzwellenlänge in nm' },
    { v: 1.4, calc: () => 3.4 - 2.0, note: 'Quiz: U0 in V' },
    { v: 4.9, calc: () => 1240 / 254, note: 'Photonenenergie 254 nm in eV' }
  ]
});
