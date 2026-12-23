/* K-D05 · Wissen: Zerfallsreihen / 衰变系 / Decay series */
Lab.deep({
  id: 'K-D05',
  lead: {
    de: 'Uran-238 wird nicht in einem Schritt stabil. Sein Tochterkern ist wieder radioaktiv, dessen Tochter auch. So entsteht eine [[zerfallsreihe|Zerfallsreihe]]: 14 Zerfälle, bis am Ende das stabile Blei-206 übrig bleibt.',
    zh: '铀-238 不能一步就变成稳定核。它的子核仍然有放射性，子核的子核也是。这样就形成了一个[[zerfallsreihe|衰变系]]：经过 14 次衰变，最后剩下稳定的铅-206。',
    en: 'Uranium-238 does not become stable in one step. Its daughter nucleus is radioactive again, and so is the daughter of that one. This makes a [[zerfallsreihe|decay series]]: 14 decays, until stable lead-206 is left at the end.'
  },
  seen: {
    de: `Die Ansicht zeigte einen Ausschnitt der [[nuklidkarte|Nuklidkarte]] mit den Kernen der Uran-Radium-Reihe. Zuerst hast du vorhergesagt, was aus Uran-238 beim [[alphazerfall|α-Zerfall]] wird. Mit der Taste „+“ bei „Zerfallsschritt“ bist du dann einen Schritt weitergegangen: Es entsteht Thorium-234. Ein orangefarbener Pfeil zeigt den Sprung, zwei Felder in Richtung kleineres N und zwei in Richtung kleineres Z.

Auch für Thorium-234, einen β⁻-Strahler, hast du zuerst vorhergesagt, wohin es auf der Karte geht. Dann folgten zwei [[betazerfall|β⁻-Zerfälle]] (blaue Pfeile), jeder ein Feld schräg: Z steigt um 1, N sinkt um 1, und A bleibt gleich. Nach Schritt 3 stand in der Anzeige: **²³⁴U · Halbwertszeit 2,45·10⁵ a · bisher 1 α- und 2 β⁻-Zerfälle**. Das „a“ steht für Jahr.

Dabei hilft dir das Schaubild „Uran-Radium-Reihe“ unter der Karte: Sie listet alle Kerne der Reihe mit ihren Halbwertszeiten auf. Der aktuelle Kern ist rot hervorgehoben, und hinter jedem schon durchlaufenen Kern steht, ob er ein α- oder ein β⁻-Strahler ist. Auf der Karte markiert ein gelber Kegel, wo du gerade bist.

Schließlich hast du die Reihe bis Schritt 14 verfolgt. Einige Stationen:

<table><tr><th>Schritt</th><th>Kern</th><th>Halbwertszeit</th><th>Zerfall</th></tr><tr><td>0</td><td>²³⁸U</td><td>4,47·10⁹ a</td><td>α</td></tr><tr><td>1</td><td>²³⁴Th</td><td>24,1 d</td><td>β⁻</td></tr><tr><td>2</td><td>²³⁴Pa</td><td>1,17 min</td><td>β⁻</td></tr><tr><td>3</td><td>²³⁴U</td><td>2,45·10⁵ a</td><td>α</td></tr><tr><td>6</td><td>²²²Rn</td><td>3,82 d</td><td>α</td></tr><tr><td>10</td><td>²¹⁴Po</td><td>164 µs</td><td>α</td></tr><tr><td>14</td><td>²⁰⁶Pb</td><td>stabil</td><td>–</td></tr></table>

Am Ende meldete die Anzeige: **insgesamt 8 α- und 6 β⁻-Zerfälle**.`,
    zh: `画面显示的是[[nuklidkarte]]的一部分，上面有铀–镭衰变系的各个核。首先你预测了铀-238 发生[[alphazerfall|α 衰变]]后变成什么。接着你按“衰变步骤”处的“+”按钮前进一步：生成了钍-234。一个橙色箭头表示这一跳：向 N 减小的方向两格，向 Z 减小的方向两格。

钍-234 是 β⁻ 放射体，你同样先预测了它在核素图上往哪里走。随后是两次[[betazerfall|β⁻ 衰变]]（蓝色箭头），每次斜着移动一格：Z 增加 1，N 减少 1，A 不变。走完第 3 步，读数是：**²³⁴U · 半衰期 2.45·10⁵ a · 到目前为止 1 次 α 衰变、2 次 β⁻ 衰变**。“a”表示年。

核素图下方的“铀–镭衰变系”图也能帮你：它列出衰变系中所有的核及其半衰期。当前的核用红色突出显示，每个已经走过的核后面标出它是 α 放射体还是 β⁻ 放射体。核素图上的黄色锥体标出你现在的位置。

最后你一直追踪到第 14 步。其中几站：

<table><tr><th>步骤</th><th>核</th><th>半衰期</th><th>衰变方式</th></tr><tr><td>0</td><td>²³⁸U</td><td>4.47·10⁹ a</td><td>α</td></tr><tr><td>1</td><td>²³⁴Th</td><td>24.1 d</td><td>β⁻</td></tr><tr><td>2</td><td>²³⁴Pa</td><td>1.17 min</td><td>β⁻</td></tr><tr><td>3</td><td>²³⁴U</td><td>2.45·10⁵ a</td><td>α</td></tr><tr><td>6</td><td>²²²Rn</td><td>3.82 d</td><td>α</td></tr><tr><td>10</td><td>²¹⁴Po</td><td>164 µs</td><td>α</td></tr><tr><td>14</td><td>²⁰⁶Pb</td><td>稳定</td><td>–</td></tr></table>

终点处读数显示：**共 8 次 α 衰变、6 次 β⁻ 衰变**。`,
    en: `The view showed a section of the [[nuklidkarte|chart of nuclides]] with the nuclei of the uranium–radium series. First you predicted what uranium-238 turns into in [[alphazerfall|α decay]]. With the "+" button at "Decay step" you then went one step further: thorium-234 is formed. An orange arrow shows the jump, two squares towards smaller N and two towards smaller Z.

For thorium-234, a β⁻ emitter, you also predicted first where it goes on the chart. Then came two [[betazerfall|β⁻ decays]] (blue arrows), each one square diagonally: Z rises by 1, N falls by 1, and A stays the same. After step 3 the readout said: **²³⁴U · half-life 2.45·10⁵ a · so far 1 α and 2 β⁻ decays**. The "a" stands for year.

The diagram "Uranium–radium series" below the chart helps you: it lists all nuclei of the series with their half-lives. The current nucleus is highlighted in red, and behind each nucleus you have already passed you can read whether it emits α or β⁻. On the chart a yellow cone marks where you are.

Finally you followed the series to step 14. Some stations:

<table><tr><th>Step</th><th>Nucleus</th><th>Half-life</th><th>Decay</th></tr><tr><td>0</td><td>²³⁸U</td><td>4.47·10⁹ a</td><td>α</td></tr><tr><td>1</td><td>²³⁴Th</td><td>24.1 d</td><td>β⁻</td></tr><tr><td>2</td><td>²³⁴Pa</td><td>1.17 min</td><td>β⁻</td></tr><tr><td>3</td><td>²³⁴U</td><td>2.45·10⁵ a</td><td>α</td></tr><tr><td>6</td><td>²²²Rn</td><td>3.82 d</td><td>α</td></tr><tr><td>10</td><td>²¹⁴Po</td><td>164 µs</td><td>α</td></tr><tr><td>14</td><td>²⁰⁶Pb</td><td>stable</td><td>–</td></tr></table>

At the end the readout reported: **in total 8 α and 6 β⁻ decays**.`
  },
  why: {
    de: `In einem sehr großen Kern wie Uran stoßen sich 92 Protonen elektrisch ab. Gibt der Kern ein α-Teilchen ab (2 Protonen und 2 Neutronen, sehr fest gebunden), wird er kleiner, und es wird Energie frei. Die Produkte sind zusammen etwas leichter als der Ausgangskern. Der Massenunterschied erscheint nach E = m · c² vor allem als Bewegungsenergie der Teilchen.

Dabei entsteht ein neues Problem. Schwere Kerne haben deutlich mehr Neutronen als Protonen. Kleinere stabile Kerne brauchen aber einen etwas geringeren Neutronenüberschuss. Nach einem oder zwei α-Zerfällen hat der Kern deshalb oft zu viele Neutronen. Dann hilft der β⁻-Zerfall: Ein Neutron wandelt sich in ein Proton um, dabei entstehen ein Elektron und ein Antineutrino, die den Kern verlassen. So wechseln sich die beiden Zerfallsarten ab.

Wann ein einzelner Kern zerfällt, ist Zufall. Für sehr viele gleiche Kerne gilt aber: Nach einer [[halbwertszeit]] ist im Mittel noch die Hälfte davon übrig. Weil ²³⁸U so langsam zerfällt, gibt es auf der Erde noch immer viel davon. Es liefert ständig neue kurzlebige Kerne nach, zum Beispiel Radium und Radon, die sonst längst verschwunden wären.

Du kannst dir die Reihe wie eine Treppe vorstellen: Jede Stufe liegt energetisch tiefer als die vorige, und erst unten, beim Blei-206, geht es nicht mehr weiter. Auf manchen Stufen verweilt man lange, auf anderen nur einen Augenblick. Bei α-Strahlern hängt das stark von der frei werdenden Energie ab. Das α-Teilchen muss durch eine Energiebarriere „tunneln“ ([[tunneleffekt]]), und schon etwas mehr Energie verkürzt die Halbwertszeit enorm: Das α-Teilchen von ²³⁸U hat rund 4,2 MeV, das von ²¹⁴Po rund 7,7 MeV.

Die Karte zeigt nur den Hauptweg. Einige Kerne der Reihe haben seltene Nebenwege, die ebenfalls bei Blei-206 enden. Und die 1,17 min gehören zu einem angeregten Zustand von ²³⁴Pa, der beim Zerfall von ²³⁴Th vor allem entsteht.`,
    zh: `在铀这样很大的原子核里，92 个质子带电相斥。原子核放出一个 α 粒子（2 个质子和 2 个中子，结合得非常牢）后变小，并释放能量。产物的总质量比原来的核略小。按 E = m · c²，这个质量差主要变成粒子的动能。

但这样又带来一个新问题。重核里的中子明显多于质子，而较小的稳定核需要的中子过剩比例要低一些。所以经过一两次 α 衰变后，原子核常常中子太多。这时就靠 β⁻ 衰变：一个中子变成一个质子，同时产生一个电子和一个反中微子并飞出原子核。因此两种衰变交替出现。

单个原子核什么时候衰变是随机的。但对大量相同的核来说：经过一个[[halbwertszeit]]，平均还剩下一半。由于 ²³⁸U 衰变得非常慢，地球上至今仍有很多。它不断补充新的短寿命核，例如镭和氡，否则这些核早就消失了。

可以把衰变系想象成一段楼梯：每一级的能量都比上一级低，直到最下面的铅-206 才停下。有些台阶上要停很久，有些只停一瞬间。对 α 放射体来说，这强烈取决于放出的能量。α 粒子必须“隧穿”一个能量势垒（[[tunneleffekt]]），能量只要大一点，半衰期就会大大缩短：²³⁸U 放出的 α 粒子约为 4.2 MeV，²¹⁴Po 放出的约为 7.7 MeV。

图上只画了主要路径。衰变系中有些核还有很少发生的支路，它们最后同样到达铅-206。另外，1.17 min 是 ²³⁴Pa 的一个激发态的半衰期，²³⁴Th 衰变时主要生成这个状态。`,
    en: `In a very large nucleus like uranium, 92 protons repel each other electrically. When the nucleus gives off an α particle (2 protons and 2 neutrons, very firmly bound), it gets smaller and energy is released. Together the products are a little lighter than the original nucleus. According to E = m · c² the difference in mass appears mainly as kinetic energy of the particles.

This creates a new problem. Heavy nuclei have clearly more neutrons than protons. Smaller stable nuclei, however, need a somewhat smaller share of extra neutrons. After one or two α decays the nucleus therefore often has too many neutrons. Then β⁻ decay helps: a neutron turns into a proton, and an electron and an antineutrino are created and leave the nucleus. So the two kinds of decay take turns.

When a single nucleus decays is a matter of chance. But for very many identical nuclei the rule is: after one [[halbwertszeit]], on average half of them are left. Because ²³⁸U decays so slowly, there is still a lot of it on Earth. It keeps supplying new short-lived nuclei, for example radium and radon, which would otherwise have vanished long ago.

You can picture the series as a staircase: each step is lower in energy than the one before, and only at the bottom, at lead-206, does it stop. On some steps you stay a long time, on others only an instant. For α emitters this depends strongly on the energy released. The α particle has to "tunnel" through an energy barrier ([[tunneleffekt|tunnelling]]), and just a little more energy shortens the half-life enormously: the α particle of ²³⁸U has about 4.2 MeV, that of ²¹⁴Po about 7.7 MeV.

The chart shows only the main path. Some nuclei of the series have rare side branches, which also end at lead-206. And the 1.17 min belong to an excited state of ²³⁴Pa, which is what the decay of ²³⁴Th mainly produces.`
  },
  formula: {
    intro: {
      de: 'Jeder Zerfall folgt einer festen Regel. Damit kannst du die Zahl der α- und β⁻-Zerfälle zwischen Anfang und Ende berechnen, ohne die ganze Reihe zu kennen (wenn nur diese beiden Zerfallsarten vorkommen).',
      zh: '每一种衰变都遵守固定的规则。利用它，不必知道整个衰变系，就能算出从起点到终点的 α 衰变和 β⁻ 衰变次数（前提是只发生这两种衰变）。',
      en: 'Each decay follows a fixed rule. With it you can work out the number of α and β⁻ decays between start and end without knowing the whole series (provided only these two kinds occur).'
    },
    eq: 'α: (A, Z) → (A − 4, Z − 2)    β⁻: (A, Z) → (A, Z + 1)    n_α = ΔA / 4    n_β = 2 · n_α − ΔZ',
    read: {
      de: 'α-Zerfall: Massenzahl minus 4, Ordnungszahl minus 2. β⁻-Zerfall: Massenzahl gleich, Ordnungszahl plus 1.',
      zh: 'α 衰变：质量数减 4，质子数减 2。β⁻ 衰变：质量数不变，质子数加 1。',
      en: 'α decay: mass number minus 4, atomic number minus 2. β⁻ decay: mass number unchanged, atomic number plus 1.'
    },
    symbols: [
      ['A', { de: 'Massenzahl (Protonen und Neutronen zusammen)', zh: '质量数（质子与中子总数）', en: 'mass number (protons and neutrons together)' }],
      ['Z', { de: 'Ordnungszahl (Zahl der Protonen)', zh: '质子数（原子序数）', en: 'atomic number (number of protons)' }],
      ['ΔA, ΔZ', { de: 'Anfangswert minus Endwert', zh: '初始值减去最终值', en: 'start value minus end value' }],
      ['n_α, n_β', { de: 'Zahl der α- und der β⁻-Zerfälle', zh: 'α 衰变和 β⁻ 衰变的次数', en: 'number of α and of β⁻ decays' }]
    ],
    example: {
      de: `Von ²³⁸U (Z = 92) zu ²⁰⁶Pb (Z = 82):

ΔA = 238 − 206 = 32, also n_α = 32 / 4 = **8**

ΔZ = 92 − 82 = 10, also n_β = 2 · 8 − 10 = **6**

Zusammen 14 Zerfälle, wie im Versuch.`,
      zh: `从 ²³⁸U（Z = 92）到 ²⁰⁶Pb（Z = 82）：

ΔA = 238 − 206 = 32，所以 n_α = 32 / 4 = **8**

ΔZ = 92 − 82 = 10，所以 n_β = 2 × 8 − 10 = **6**

一共 14 次衰变，和实验一致。`,
      en: `From ²³⁸U (Z = 92) to ²⁰⁶Pb (Z = 82):

ΔA = 238 − 206 = 32, so n_α = 32 / 4 = **8**

ΔZ = 92 − 82 = 10, so n_β = 2 · 8 − 10 = **6**

Together 14 decays, as in the experiment.`
    },
    deeper: {
      de: 'Weil sich A nur in Viererschritten ändert, bleibt der Rest beim Teilen durch 4 erhalten. 238 = 4 · 59 + 2: Alle Kerne der Uran-Radium-Reihe haben die Form 4n + 2. Die anderen Reihen sind 4n (Thorium), 4n + 1 (Neptunium) und 4n + 3 (Uran-Actinium).',
      zh: '因为 A 只按 4 的步长改变，除以 4 的余数保持不变。238 = 4 × 59 + 2：铀–镭系的所有核都是 4n + 2 型。其他衰变系分别是 4n（钍系）、4n + 1（镎系）和 4n + 3（铀–锕系）。',
      en: 'Because A changes only in steps of 4, the remainder on dividing by 4 is kept. 238 = 4 · 59 + 2: all nuclei of the uranium–radium series have the form 4n + 2. The other series are 4n (thorium), 4n + 1 (neptunium) and 4n + 3 (uranium–actinium).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach einem Zerfall ist ein radioaktiver Kern stabil.“', zh: '“放射性核衰变一次以后就稳定了。”', en: '"After one decay a radioactive nucleus is stable."' },
      fix: {
        de: 'Nicht unbedingt. Der Tochterkern kann selbst radioaktiv sein. Bei ²³⁸U entsteht erst nach 14 Zerfällen ein stabiler Kern.',
        zh: '不一定。子核本身可能也有放射性。²³⁸U 要经过 14 次衰变才得到稳定核。',
        en: 'Not necessarily. The daughter nucleus can be radioactive itself. From ²³⁸U a stable nucleus is formed only after 14 decays.'
      }
    },
    {
      claim: { de: '„Das Elektron beim β⁻-Zerfall kommt aus der Atomhülle.“', zh: '“β⁻ 衰变放出的电子来自核外电子层。”', en: '"The electron in β⁻ decay comes from the atomic shell."' },
      fix: {
        de: 'Es entsteht erst im Kern, wenn sich ein Neutron in ein Proton umwandelt. Darum steigt Z um 1, während A gleich bleibt.',
        zh: '它是在原子核里一个中子变成质子时才产生的。所以 Z 增加 1，而 A 不变。',
        en: 'It is created in the nucleus when a neutron turns into a proton. That is why Z rises by 1 while A stays the same.'
      }
    },
    {
      claim: { de: '„Nach einem α- und zwei β⁻-Zerfällen ist wieder Uran da, also derselbe Kern wie am Anfang.“', zh: '“经过一次 α 衰变和两次 β⁻ 衰变又得到铀，所以就是开始时的那个核。”', en: '"After one α and two β⁻ decays there is uranium again, so it is the same nucleus as at the start."' },
      fix: {
        de: 'Das Element ist dasselbe, der Kern nicht. ²³⁴U ist ein anderes [[isotop]]: 4 Nukleonen weniger als ²³⁸U und eine viel kürzere Halbwertszeit (245 000 Jahre statt 4,47 Milliarden).',
        zh: '元素相同，原子核却不同。²³⁴U 是另一种[[isotop]]：比 ²³⁸U 少 4 个核子，半衰期也短得多（24.5 万年，而不是 44.7 亿年）。',
        en: 'The element is the same, the nucleus is not. ²³⁴U is a different [[isotop]]: 4 nucleons fewer than ²³⁸U and a much shorter half-life (245,000 years instead of 4.47 billion).'
      }
    },
    {
      claim: { de: '„Radon zerfällt in wenigen Tagen, also ist es im Keller bald verschwunden.“', zh: '“氡几天就衰变掉了，所以地下室里的氡很快就没有了。”', en: '"Radon decays within days, so it will soon be gone from the cellar."' },
      fix: {
        de: 'Eine bestimmte Menge halbiert sich tatsächlich in 3,82 Tagen. Aber im Boden entsteht ständig neues Radon aus Radium, und es kann weiter ins Haus strömen.',
        zh: '某一批氡确实每过 3.82 天就减少一半。但土壤里的镭不断产生新的氡，它可以继续进入房屋。',
        en: 'A given amount does halve in 3.82 days. But new radon is constantly formed from radium in the ground, and it can keep flowing into the house.'
      }
    }
  ],
  life: {
    de: `**Radon im Haus:** Das Gas kann aus dem Boden durch Risse und Fugen in Gebäude gelangen. Eingeatmet erhöhen Radon und seine Folgeprodukte das Risiko für Lungenkrebs. Lüften senkt die Konzentration.

**Altersbestimmung:** Zirkonkristalle bauen beim Entstehen Uran ein, aber kaum Blei. Aus dem Verhältnis von Blei-206 zu Uran-238 berechnet man ihr Alter. Je mehr Blei im Vergleich zum Uran vorhanden ist, desto älter ist der Kristall. Das gilt, wenn seitdem weder Uran noch Blei verloren ging oder von außen dazukam.

**Helium:** Jedes α-Teilchen wird zu einem Heliumatom, sobald es Elektronen eingefangen hat. Helium aus Erdgaslagerstätten stammt zum großen Teil aus solchen Zerfällen im Gestein.

Im nächsten Thema, **Das Tröpfchenmodell des Atomkerns**, erfährst du, wie man abschätzt, wie fest ein Kern zusammenhält.`,
    zh: `**房屋里的氡：** 这种气体能从地下经裂缝和接缝进入建筑物。吸入氡及其衰变产物会增加患肺癌的风险。通风可以降低浓度。

**测定年龄：** 锆石晶体形成时会掺入铀，但几乎不掺铅。根据铅-206 与铀-238 的比例就能算出它的年龄。与铀相比铅越多，晶体就越古老。前提是此后铀和铅既没有流失，也没有从外部进入。

**氦气：** 每个 α 粒子俘获电子后就成为一个氦原子。天然气田中的氦大部分来自岩石里的这类衰变。

在下一个主题**原子核的液滴模型**里，你会了解怎样估算原子核结合得有多牢。`,
    en: `**Radon in houses:** the gas can get from the ground into buildings through cracks and joints. Inhaled, radon and its decay products raise the risk of lung cancer. Airing the rooms lowers the concentration.

**Dating:** zircon crystals take in uranium when they form, but hardly any lead. From the ratio of lead-206 to uranium-238 their age is calculated. The more lead there is compared with uranium, the older the crystal. This holds if no uranium or lead has been lost or added from outside since then.

**Helium:** every α particle becomes a helium atom once it has captured electrons. Helium from natural gas deposits comes largely from such decays in rock.

In the next topic, **The liquid-drop model of the nucleus**, you learn how to estimate how firmly a nucleus holds together.`
  },
  quiz: [
    {
      q: { de: 'Thorium-232 (Z = 90) zerfällt über eine Reihe nur durch α- und β⁻-Zerfälle zu Blei-208 (Z = 82). Wie viele sind es?', zh: '钍-232（Z = 90）只通过 α 衰变和 β⁻ 衰变，经一个衰变系变成铅-208（Z = 82）。各发生几次？', en: 'Thorium-232 (Z = 90) decays through a series, only by α and β⁻ decays, to lead-208 (Z = 82). How many of each?' },
      options: [
        { de: '6 α und 4 β⁻', zh: '6 次 α、4 次 β⁻', en: '6 α and 4 β⁻' },
        { de: '6 α und 8 β⁻', zh: '6 次 α、8 次 β⁻', en: '6 α and 8 β⁻' },
        { de: '4 α und 6 β⁻', zh: '4 次 α、6 次 β⁻', en: '4 α and 6 β⁻' },
        { de: '8 α und 6 β⁻', zh: '8 次 α、6 次 β⁻', en: '8 α and 6 β⁻' }
      ],
      answer: 0,
      explain: { de: 'ΔA = 24, also 24 / 4 = 6 α-Zerfälle. Sie senken Z um 12 auf 78. Bis 82 fehlen 4, also 4 β⁻-Zerfälle.', zh: 'ΔA = 24，所以 α 衰变 24 / 4 = 6 次。它们使 Z 减少 12，变为 78。到 82 还差 4，所以 β⁻ 衰变 4 次。', en: 'ΔA = 24, so 24 / 4 = 6 α decays. They lower Z by 12 to 78. Up to 82 there are 4 missing, so 4 β⁻ decays.' }
    },
    {
      q: { de: 'Radium-226 (Z = 88) ist ein α-Strahler. Welcher Tochterkern entsteht?', zh: '镭-226（Z = 88）是 α 放射体。生成哪个子核？', en: 'Radium-226 (Z = 88) is an α emitter. Which daughter nucleus is formed?' },
      options: [
        { de: '²²²Rn (Z = 86)', zh: '²²²Rn（Z = 86）', en: '²²²Rn (Z = 86)' },
        { de: '²²⁶Ac (Z = 89)', zh: '²²⁶Ac（Z = 89）', en: '²²⁶Ac (Z = 89)' },
        { de: '²²⁴Rn (Z = 86)', zh: '²²⁴Rn（Z = 86）', en: '²²⁴Rn (Z = 86)' }
      ],
      answer: 0,
      explain: { de: 'Beim α-Zerfall sinkt A um 4 (226 → 222) und Z um 2 (88 → 86).', zh: 'α 衰变使 A 减少 4（226 → 222），Z 减少 2（88 → 86）。', en: 'In α decay A drops by 4 (226 → 222) and Z by 2 (88 → 86).' }
    },
    {
      q: { de: 'Welche Massenzahl kann ein Kern haben, der aus ²³⁸U allein durch α- und β⁻-Zerfälle entstanden ist?', zh: '只经过 α 衰变和 β⁻ 衰变由 ²³⁸U 生成的核，质量数可能是多少？', en: 'Which mass number can a nucleus have that was formed from ²³⁸U by α and β⁻ decays only?' },
      options: [
        { de: '218', zh: '218', en: '218' },
        { de: '220', zh: '220', en: '220' },
        { de: '219', zh: '219', en: '219' },
        { de: '217', zh: '217', en: '217' }
      ],
      answer: 0,
      explain: { de: 'A ändert sich nur in Viererschritten: 238 − 218 = 20 = 5 · 4. Die anderen Unterschiede (18, 19, 21) sind nicht durch 4 teilbar.', zh: 'A 只按 4 的步长改变：238 − 218 = 20 = 5 × 4。其余的差值（18、19、21）都不能被 4 整除。', en: 'A changes only in steps of 4: 238 − 218 = 20 = 5 · 4. The other differences (18, 19, 21) are not divisible by 4.' }
    }
  ],
  ledger: [
    { v: 14, calc: () => 8 + 6, note: 'number of decays' },
    { v: 8, calc: () => (238 - 206) / 4, note: 'α decays' },
    { v: 6, calc: () => 2 * 8 - (92 - 82), note: 'β⁻ decays' },
    { v: 2.45, calc: () => 2.45, note: 'T½ U-234 in 1e5 a (sim CHAIN)' },
    { v: 4.47, calc: () => 4.47, note: 'T½ U-238 in 1e9 a (sim CHAIN)' },
    { v: 24.1, calc: () => 24.1, note: 'T½ Th-234 in d (sim CHAIN)' },
    { v: 1.17, calc: () => 1.17, note: 'T½ Pa-234m in min (sim CHAIN)' },
    { v: 3.82, calc: () => 3.82, note: 'T½ Rn-222 in d (sim CHAIN)' },
    { v: 164, calc: () => 164, note: 'T½ Po-214 in µs (sim CHAIN)' },
    { v: 4.2, calc: () => 4.198, note: 'α energy U-238 in MeV' },
    { v: 7.7, calc: () => 7.687, note: 'α energy Po-214 in MeV' },
    { v: 32, calc: () => 238 - 206, note: 'ΔA' },
    { v: 10, calc: () => 92 - 82, note: 'ΔZ' },
    { v: 245000, calc: () => 2.45e5, note: 'T½ U-234 in years' },
    { v: 59, calc: () => Math.floor(238 / 4), note: '238 = 4·59+2' },
    { v: 24, calc: () => 232 - 208, note: 'quiz ΔA' },
    { v: 78, calc: () => 90 - 2 * 6, note: 'quiz Z after α' },
    { v: 20, calc: () => 238 - 218, note: 'quiz difference' }
  ]
});
