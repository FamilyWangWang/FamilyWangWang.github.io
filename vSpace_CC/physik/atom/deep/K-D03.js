/* K-D03 · Wissen: Die Nuklidkarte – das Tal der Stabilität / 核素图：稳定谷 / The chart of nuclides: the valley of stability */
Lab.deep({
  id: 'K-D03',
  lead: {
    de: 'Ordnet man alle Atomkerne nach Protonenzahl Z und Neutronenzahl N auf der [[nuklidkarte|Nuklidkarte]] an und trägt nach oben die Energie auf, entsteht eine Landschaft mit einem Tal. Unten liegen die stabilen Kerne. Wer am Hang sitzt, kann durch Zerfall Energie abgeben und so talwärts gelangen.',
    zh: '把所有原子核按质子数 Z 和中子数 N 排在[[nuklidkarte]]上，再把能量向上画出来，就得到一片带有山谷的地形。稳定的原子核在谷底。位于山坡上的核可以通过衰变放出能量，向谷底走。',
    en: 'If you arrange all nuclei by proton number Z and neutron number N on the [[nuklidkarte|chart of nuclides]] and plot the energy upwards, you get a landscape with a valley. The stable nuclei lie at the bottom. A nucleus on a slope can give off energy by decaying and so move down into the valley.'
  },
  seen: {
    de: `In der Karte hat jeder Kern eine Säule: nach rechts N, nach hinten Z. Die Höhe zeigt, wie viel Energie er mehr hat als das energieärmste **Isobar**, also als der tiefste Kern mit derselben Massenzahl A = Z + N. Berechnet ist das mit dem [[troepfchenmodell|Tröpfchenmodell]].

Zuerst war ⁵⁶Fe markiert. Dann hast du ¹⁶O eingestellt (stabil, N = Z = 8), danach Blei-208 und Iod-131. Die Anzeige nennt jeweils diese Werte:

<table><tr><th>Kern</th><th>Z</th><th>N</th><th>über dem tiefsten Isobar</th><th>Anzeige</th></tr><tr><td>⁵⁶Fe</td><td>26</td><td>30</td><td>0,0 MeV</td><td>stabil (im Modell)</td></tr><tr><td>¹⁶O</td><td>8</td><td>8</td><td>0,0 MeV</td><td>stabil (im Modell)</td></tr><tr><td>²⁰⁸Pb</td><td>82</td><td>126</td><td>0,2 MeV</td><td>stabil (im Modell)</td></tr><tr><td>¹³¹I</td><td>53</td><td>78</td><td>4,9 MeV</td><td>β⁻-Zerfall zu ¹³¹Xe, Q = 3,3 MeV</td></tr></table>

Q ist die beim Zerfall frei werdende Energie.

Warum heißt ²⁰⁸Pb trotz 0,2 MeV „stabil“? Im Modell liegt Polonium-208 (Z = 84) am tiefsten. Der Weg dorthin führt aber über Bismut-208, das höher liegt als ²⁰⁸Pb. Ein einzelner Betazerfall ginge also bergauf.

Zur Karte gehört ein Schaubild: die Energie aller Isobare mit dem eingestellten A, über Z aufgetragen. Bei A = 131 liegen die Punkte auf einer nach oben offenen Kurve: Iod (Z = 53) bei 4,9 MeV, Xenon (54) bei 1,6 MeV, Cäsium (55) bei 0,0 MeV, Barium (56) bei 0,1 MeV. Das ist ein Querschnitt durch das Tal. Achtung: Im Schaubild bedeuten Blau und Rot nur „Z gerade“ und „Z ungerade“, nicht die Zerfallsart wie auf der Karte.

Hier siehst du auch die Grenze des Modells: Nach ihm liegt Cs-131 am tiefsten, und ¹³¹Xe könnte noch weiter zerfallen. In Wirklichkeit ist Xe-131 stabil, und Cs-131 wandelt sich durch Elektroneneinfang in Xe-131 um. Auch die Q-Werte des Modells sind nur grob: Beim Zerfall von I-131 werden in Wirklichkeit knapp 1 MeV frei.`,
    zh: `在核素图上，每个原子核是一根柱子：向右是 N，向后是 Z。柱高表示它比能量最低的**同量异位素**（即质量数 A = Z + N 相同的核中最低的那个）多出多少能量。这是用[[troepfchenmodell]]算出来的。

开始时标记的是 ⁵⁶Fe。然后你设定了 ¹⁶O（稳定，N = Z = 8），接着是铅-208 和碘-131。读数给出的数值如下：

<table><tr><th>原子核</th><th>Z</th><th>N</th><th>比最低的同量异位素高</th><th>读数</th></tr><tr><td>⁵⁶Fe</td><td>26</td><td>30</td><td>0.0 MeV</td><td>稳定（模型中）</td></tr><tr><td>¹⁶O</td><td>8</td><td>8</td><td>0.0 MeV</td><td>稳定（模型中）</td></tr><tr><td>²⁰⁸Pb</td><td>82</td><td>126</td><td>0.2 MeV</td><td>稳定（模型中）</td></tr><tr><td>¹³¹I</td><td>53</td><td>78</td><td>4.9 MeV</td><td>β⁻ 衰变为 ¹³¹Xe，Q = 3.3 MeV</td></tr></table>

Q 是衰变时放出的能量。

²⁰⁸Pb 高出 0.2 MeV，为什么还显示“稳定”？在模型中钋-208（Z = 84）最低。但通向它要经过铋-208，而铋-208 比 ²⁰⁸Pb 还高。所以单次 β 衰变等于往上走。

核素图还配有一张曲线图：把所设 A 的全部同量异位素的能量按 Z 画出来。A = 131 时，这些点排在一条开口向上的曲线上：碘（Z = 53）4.9 MeV，氙（54）1.6 MeV，铯（55）0.0 MeV，钡（56）0.1 MeV。这就是稳定谷的一个横截面。注意：曲线图里的蓝色和红色只表示“Z 为偶数”和“Z 为奇数”，不像核素图上那样表示衰变方式。

这里也能看出模型的局限：按模型，Cs-131 最低，¹³¹Xe 还能继续衰变。实际上 Xe-131 是稳定的，反而是 Cs-131 通过电子俘获变成 Xe-131。模型的 Q 值也只是粗略值：I-131 衰变实际放出的能量不到 1 MeV。`,
    en: `On the chart every nucleus is a column: N to the right, Z to the back. Its height shows how much more energy it has than the lowest-energy **isobar**, that is, the lowest nucleus with the same mass number A = Z + N. It is calculated with the [[troepfchenmodell|liquid-drop model]].

At first ⁵⁶Fe was marked. Then you set ¹⁶O (stable, N = Z = 8), and after that lead-208 and iodine-131. The readout gives these values:

<table><tr><th>Nucleus</th><th>Z</th><th>N</th><th>above the lowest isobar</th><th>readout</th></tr><tr><td>⁵⁶Fe</td><td>26</td><td>30</td><td>0.0 MeV</td><td>stable (in the model)</td></tr><tr><td>¹⁶O</td><td>8</td><td>8</td><td>0.0 MeV</td><td>stable (in the model)</td></tr><tr><td>²⁰⁸Pb</td><td>82</td><td>126</td><td>0.2 MeV</td><td>stable (in the model)</td></tr><tr><td>¹³¹I</td><td>53</td><td>78</td><td>4.9 MeV</td><td>β⁻ decay to ¹³¹Xe, Q = 3.3 MeV</td></tr></table>

Q is the energy released in the decay.

Why is ²⁰⁸Pb called "stable" despite its 0.2 MeV? In the model polonium-208 (Z = 84) is lowest. But the way there leads through bismuth-208, which lies higher than ²⁰⁸Pb. A single beta decay would therefore go uphill.

A diagram goes with the chart: the energy of all isobars with the chosen A, plotted against Z. For A = 131 the points lie on a curve that opens upwards: iodine (Z = 53) at 4.9 MeV, xenon (54) at 1.6 MeV, caesium (55) at 0.0 MeV, barium (56) at 0.1 MeV. This is a cross-section of the valley. Careful: in the diagram blue and red only mean "Z even" and "Z odd", not the type of decay as on the chart.

Here you also see the limit of the model: according to it Cs-131 is lowest, and ¹³¹Xe could decay further. In reality Xe-131 is stable, and Cs-131 turns into Xe-131 by electron capture. The model's Q values are only rough, too: in reality just under 1 MeV is released when I-131 decays.`
  },
  why: {
    de: `Zwei Einflüsse bestimmen, wo das Tal verläuft.

**Gleich viele sind günstig.** Protonen und Neutronen haben jeweils eigene Energiestufen, und jede Stufe fasst nur wenige Teilchen (Pauli-Prinzip). Stell dir zwei gleiche Regale vor, die man von unten füllt: Legt man alles in eines, muss man viel höher stapeln als bei gleichmäßiger Verteilung. Ein Überschuss einer Sorte kostet also Energie.

**Protonen stoßen sich ab.** Die starke Kernkraft wirkt nur zwischen Nachbarn, die elektrische Abstoßung dagegen zwischen **allen** Protonen. Bei leichten Kernen spielt sie noch eine kleine Rolle, und das Tal folgt der Linie N = Z. Bei schweren Kernen wird sie groß. Dann ist es günstiger, mehr Neutronen als Protonen zu haben: Sie tragen zur Kernkraft bei, ohne abzustoßen. Deshalb biegt das Tal zur Neutronenseite ab.

**Am Hang** hat ein Kern Energie übrig. Beim [[betazerfall]] wandelt sich ein Nukleon um: auf der neutronenreichen Seite ein Neutron in ein Proton (β⁻), auf der protonenreichen ein Proton in ein Neutron (β⁺ oder Elektroneneinfang). A bleibt dabei gleich, der Kern rutscht entlang seiner Isobarenreihe nach unten.

Sehr schwere Kerne können außerdem ein Heliumteilchen abstoßen (α-Zerfall); dabei ändert sich auch A. Deshalb zerfallen in Wirklichkeit alle Kerne mit Z > 83, selbst wenn sie auf dem Talboden liegen (auf der Karte violett).`,
    zh: `稳定谷的走向由两个因素决定。

**两种核子数目相等比较有利。** 质子和中子各有自己的能级，每个能级只能容纳少数几个粒子（泡利原理）。想象两个一样的书架，都从下往上放书：全放在一个架子上，就要比平均分配时堆得高得多。所以某一种核子过剩要付出能量。

**质子互相排斥。** 强核力只在相邻核子之间起作用，电斥力却存在于**所有**质子之间。对轻核来说它的作用还小，稳定谷沿着 N = Z 线走。对重核来说它变得很大。这时中子比质子多更有利：中子参与核力的结合，却不产生斥力。所以稳定谷向中子一侧弯过去。

**山坡上**的核有多余的能量。在[[betazerfall]]中，一个核子发生转变：富中子一侧是中子变成质子（β⁻），富质子一侧是质子变成中子（β⁺ 或电子俘获）。A 保持不变，核沿着它的同量异位素行向下滑。

很重的核还可以抛出一个氦核（α 衰变），这时 A 也会改变。所以实际上 Z > 83 的核都会衰变，即使它位于谷底（图上为紫色）。`,
    en: `Two effects decide where the valley runs.

**Equal numbers are favourable.** Protons and neutrons each have their own energy levels, and each level holds only a few particles (Pauli principle). Imagine two identical bookshelves filled from the bottom: if you put everything on one, you have to stack much higher than with an even split. So a surplus of one kind costs energy.

**Protons repel each other.** The strong nuclear force acts only between neighbours, but the electric repulsion acts between **all** protons. In light nuclei it still plays a small part, and the valley follows the line N = Z. In heavy nuclei it becomes large. Then it is better to have more neutrons than protons: they add to the nuclear force without repelling. That is why the valley bends towards the neutron side.

**On a slope** a nucleus has energy to spare. In [[betazerfall|beta decay]] one nucleon changes: on the neutron-rich side a neutron into a proton (β⁻), on the proton-rich side a proton into a neutron (β⁺ or electron capture). A stays the same, and the nucleus slides down along its row of isobars.

Very heavy nuclei can also throw out a helium nucleus (α decay); then A changes too. That is why in reality all nuclei with Z > 83 decay, even if they lie on the valley floor (violet on the chart).`
  },
  formula: {
    intro: {
      de: 'Die Massenzahl zählt alle Nukleonen. Beim Betazerfall bleibt sie erhalten, ebenso die gesamte elektrische Ladung.',
      zh: '质量数是全部核子的数目。在 β 衰变中它保持不变，总电荷也保持不变。',
      en: 'The mass number counts all nucleons. In beta decay it is conserved, and so is the total electric charge.'
    },
    eq: 'A = Z + N    β⁻: n → p + e⁻ + ν̄    β⁺: p → n + e⁺ + ν',
    read: {
      de: 'A gleich Z plus N. Beim β⁻-Zerfall wird aus einem Neutron ein Proton, ein Elektron und ein Antineutrino. Beim β⁺-Zerfall wird aus einem Proton im Kern ein Neutron, ein Positron und ein Neutrino.',
      zh: 'A 等于 Z 加 N。β⁻ 衰变中，一个中子变成一个质子、一个电子和一个反中微子。β⁺ 衰变中，核内的一个质子变成一个中子、一个正电子和一个中微子。',
      en: 'A equals Z plus N. In β⁻ decay a neutron becomes a proton, an electron and an antineutrino. In β⁺ decay a proton in the nucleus becomes a neutron, a positron and a neutrino.'
    },
    symbols: [
      ['A', { de: 'Massenzahl (Zahl der Nukleonen)', zh: '质量数（核子数）', en: 'mass number (number of nucleons)' }],
      ['Z', { de: 'Protonenzahl (Ordnungszahl)', zh: '质子数（原子序数）', en: 'proton number (atomic number)' }],
      ['N', { de: 'Neutronenzahl', zh: '中子数', en: 'neutron number' }],
      ['n, p', { de: 'Neutron, Proton', zh: '中子、质子', en: 'neutron, proton' }],
      ['e⁻, e⁺', { de: 'Elektron, Positron', zh: '电子、正电子', en: 'electron, positron' }],
      ['ν, ν̄', { de: 'Neutrino, Antineutrino', zh: '中微子、反中微子', en: 'neutrino, antineutrino' }]
    ],
    example: {
      de: `¹³¹I: A = 131, Z = 53, also N = 131 − 53 = 78.

Nach dem β⁻-Zerfall: Z = 53 + 1 = 54 (Xenon), N = 78 − 1 = 77, A = 54 + 77 = **131**.

Die Säule sinkt laut Anzeige von 4,9 MeV auf 1,6 MeV über dem tiefsten Isobar: 4,9 MeV − 1,6 MeV = **3,3 MeV**. Das ist der angezeigte Q-Wert.`,
      zh: `¹³¹I：A = 131，Z = 53，所以 N = 131 − 53 = 78。

β⁻ 衰变之后：Z = 53 + 1 = 54（氙），N = 78 − 1 = 77，A = 54 + 77 = **131**。

按读数，柱高从比最低同量异位素高 4.9 MeV 降到 1.6 MeV：4.9 MeV − 1.6 MeV = **3.3 MeV**。这正是显示的 Q 值。`,
      en: `¹³¹I: A = 131, Z = 53, so N = 131 − 53 = 78.

After β⁻ decay: Z = 53 + 1 = 54 (xenon), N = 78 − 1 = 77, A = 54 + 77 = **131**.

According to the readout the column drops from 4.9 MeV to 1.6 MeV above the lowest isobar: 4.9 MeV − 1.6 MeV = **3.3 MeV**. That is the Q value shown.`
    },
    deeper: {
      de: 'Wie schnell wächst die Abstoßung? Z Protonen bilden Z · (Z − 1) / 2 Paare. Bei Sauerstoff (Z = 8) sind es 28 Paare, bei Blei (Z = 82) schon 3321. Die Nukleonenzahl wächst von 16 auf 208 nur um den Faktor 13, die Zahl der Protonenpaare um mehr als den Faktor 100. Weil die Protonen in großen Kernen im Mittel weiter auseinander sind, wächst die Abstoßungsenergie etwas langsamer: ungefähr wie Z · (Z − 1) / A^(1/3).',
      zh: '斥力增长得有多快？Z 个质子可以组成 Z · (Z − 1) / 2 对。氧（Z = 8）有 28 对，铅（Z = 82）已有 3321 对。核子数从 16 增到 208，只增大到 13 倍，质子对数却增大到 100 倍以上。由于大核中质子之间的平均距离更远，斥力能增长得稍慢一些：大约按 Z · (Z − 1) / A^(1/3) 增长。',
      en: 'How fast does the repulsion grow? Z protons form Z · (Z − 1) / 2 pairs. Oxygen (Z = 8) has 28 pairs, lead (Z = 82) already 3321. The number of nucleons grows from 16 to 208 by a factor of only 13, the number of proton pairs by more than a factor of 100. Because the protons in large nuclei are further apart on average, the repulsion energy grows somewhat more slowly: roughly like Z · (Z − 1) / A^(1/3).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Stabile Kerne haben immer gleich viele Protonen und Neutronen.“', zh: '“稳定核的质子数和中子数总是相等的。”', en: '"Stable nuclei always have equal numbers of protons and neutrons."' },
      fix: {
        de: 'Nur bei leichten Kernen ist N ungefähr gleich Z, und auch dort nicht immer: Sauerstoff-18 ist stabil und hat 8 Protonen und 10 Neutronen. ²⁰⁸Pb hat 82 Protonen und 126 Neutronen.',
        zh: '只有轻核才大致 N = Z，而且也不总是如此：氧-18 是稳定的，有 8 个质子和 10 个中子。²⁰⁸Pb 有 82 个质子和 126 个中子。',
        en: 'Only in light nuclei is N roughly equal to Z, and not always even there: oxygen-18 is stable and has 8 protons and 10 neutrons. ²⁰⁸Pb has 82 protons and 126 neutrons.'
      }
    },
    {
      claim: { de: '„Zu jeder Massenzahl gibt es genau einen stabilen Kern.“', zh: '“每个质量数恰好对应一个稳定核。”', en: '"For every mass number there is exactly one stable nucleus."' },
      fix: {
        de: 'Nein. Bei A = 40 sind zum Beispiel in Wirklichkeit Argon-40 und Calcium-40 beide stabil (im Modell nur Argon-40). Bei A = 5 und A = 8 gibt es dagegen gar keinen stabilen Kern.',
        zh: '不是。例如 A = 40 时，实际上氩-40 和钙-40 都是稳定的（模型中只有氩-40 稳定）。而 A = 5 和 A = 8 则根本没有稳定核。',
        en: 'No. For A = 40, for example, argon-40 and calcium-40 are both stable in reality (in the model only argon-40 is). For A = 5 and A = 8, on the other hand, there is no stable nucleus at all.'
      }
    },
    {
      claim: { de: '„Beim β⁻-Zerfall wird ein Elektron aus der Atomhülle herausgeschleudert.“', zh: '“β⁻ 衰变是把原子核外的一个电子抛出去。”', en: '"In β⁻ decay an electron is thrown out of the atomic shell."' },
      fix: {
        de: 'Das Elektron entsteht erst beim Zerfall im Kern, wenn sich ein Neutron in ein Proton umwandelt. Vorher war es nirgends vorhanden, auch nicht als Teil des Neutrons.',
        zh: '这个电子是在核内一个中子转变为质子时才产生的。在此之前它并不存在，也不是中子里原有的一部分。',
        en: 'The electron is only created during the decay in the nucleus, when a neutron turns into a proton. It did not exist before, not even as a part of the neutron.'
      }
    },
    {
      claim: { de: '„Neutronen halten den Kern zusammen, also ist er umso stabiler, je mehr er davon hat.“', zh: '“中子把原子核粘在一起，所以中子越多核越稳定。”', en: '"Neutrons hold the nucleus together, so the more it has, the more stable it is."' },
      fix: {
        de: 'Zu viele Neutronen kosten ebenfalls Energie. ¹³¹I liegt wegen seines Überschusses am neutronenreichen Hang und zerfällt.',
        zh: '中子太多同样要付出能量。¹³¹I 就因为中子过剩而位于富中子一侧的山坡上，会发生衰变。',
        en: 'Too many neutrons cost energy as well. ¹³¹I lies on the neutron-rich slope because of its surplus and decays.'
      }
    }
  ],
  life: {
    de: `**Schilddrüsentherapie:** Die Schilddrüse nimmt Iod auf, auch das radioaktive I-131. Seine Elektronen kommen im Gewebe nur wenige Millimeter weit und zerstören dort vor allem Schilddrüsenzellen. Die Halbwertszeit beträgt rund 8 Tage.

**PET-Untersuchung:** Fluor-18 liegt auf der protonenreichen Seite und zerfällt meist durch β⁺. Das Positron trifft bald auf ein Elektron, und dabei entstehen zwei Gammaquanten, die fast genau entgegengesetzt davonfliegen. Aus vielen solchen Paaren berechnet das Gerät, wo das Fluor im Körper sitzt.

**In dir selbst:** Kalium-40 im Körper kann auf beide Arten zerfallen: meist durch β⁻ zu Calcium-40, seltener durch Elektroneneinfang zu Argon-40.

Im nächsten Thema, **Isobare und β-Zerfall**, untersuchst du den Querschnitt durch das Tal genauer.`,
    zh: `**甲状腺治疗：** 甲状腺会吸收碘，放射性的 I-131 也一样。它放出的电子在组织里只能走几毫米，主要破坏那里的甲状腺细胞。半衰期约 8 天。

**PET 检查：** 氟-18 在富质子一侧，大多通过 β⁺ 衰变。正电子很快遇到一个电子，产生两个几乎沿相反方向飞出的伽马光子，仪器根据大量这样的光子对算出氟在体内的位置。

**你自己身上：** 体内的钾-40 可以按两种方式衰变：多数通过 β⁻ 变成钙-40，少数通过电子俘获变成氩-40。

在下一个主题**同量异位素与 β 衰变**里，你会更仔细地研究稳定谷的横截面。`,
    en: `**Thyroid therapy:** the thyroid takes up iodine, including radioactive I-131. Its electrons travel only a few millimetres in tissue and there destroy mainly thyroid cells. The half-life is about 8 days.

**PET scan:** fluorine-18 lies on the proton-rich side and mostly decays by β⁺. The positron soon meets an electron, producing two gamma photons that fly off in almost exactly opposite directions. From many such pairs the scanner calculates where the fluorine is in the body.

**Inside you:** potassium-40 in your body can decay in both ways: mostly by β⁻ to calcium-40, less often by electron capture to argon-40.

In the next topic, **Isobars and beta decay**, you examine the cross-section through the valley more closely.`
  },
  quiz: [
    {
      q: { de: 'Die Anzeige nennt für ²⁰⁸Pb „0,2 MeV über dem tiefsten Isobar“. Was bedeutet das?', zh: '²⁰⁸Pb 的读数写着“比最低的同量异位素高 0.2 MeV”。这是什么意思？', en: 'For ²⁰⁸Pb the readout says "0.2 MeV above the lowest isobar". What does that mean?' },
      options: [
        { de: 'Im Modell hat ein anderer Kern mit A = 208 um 0,2 MeV weniger Energie.', zh: '在模型中，另一个 A = 208 的核能量要低 0.2 MeV。', en: 'In the model another nucleus with A = 208 has 0.2 MeV less energy.' },
        { de: 'Die gesamte Bindungsenergie von ²⁰⁸Pb beträgt 0,2 MeV.', zh: '²⁰⁸Pb 的总结合能是 0.2 MeV。', en: 'The total binding energy of ²⁰⁸Pb is 0.2 MeV.' },
        { de: 'Beim Zerfall von ²⁰⁸Pb werden in Wirklichkeit 0,2 MeV frei.', zh: '²⁰⁸Pb 实际衰变时放出 0.2 MeV。', en: 'In reality 0.2 MeV is released when ²⁰⁸Pb decays.' }
      ],
      answer: 0,
      explain: { de: 'Die Höhe ist immer ein Vergleich mit dem tiefsten Kern derselben Massenzahl. ²⁰⁸Pb ist in Wirklichkeit stabil.', zh: '柱高总是与同一质量数中能量最低的核作比较。²⁰⁸Pb 实际上是稳定的。', en: 'The height is always a comparison with the lowest nucleus of the same mass number. In reality ²⁰⁸Pb is stable.' }
    },
    {
      q: { de: 'Welche beiden Kerne sind Isobare?', zh: '下列哪两个核是同量异位素？', en: 'Which two nuclei are isobars?' },
      options: [
        { de: 'Argon-40 und Calcium-40', zh: '氩-40 和钙-40', en: 'argon-40 and calcium-40' },
        { de: 'Kohlenstoff-12 und Kohlenstoff-14', zh: '碳-12 和碳-14', en: 'carbon-12 and carbon-14' },
        { de: 'Sauerstoff-16 und Sauerstoff-18', zh: '氧-16 和氧-18', en: 'oxygen-16 and oxygen-18' }
      ],
      answer: 0,
      explain: { de: 'Isobare haben dieselbe Massenzahl A. Die beiden anderen Paare haben jeweils dasselbe Z, sie sind Isotope.', zh: '同量异位素的质量数 A 相同。另外两组各自 Z 相同，是同位素。', en: 'Isobars have the same mass number A. The other two pairs each have the same Z; they are isotopes.' }
    },
    {
      q: { de: 'Ein Kern mit Z = 15 und N = 17 macht einen β⁻-Zerfall. Welche Zahlen hat der neue Kern?', zh: '一个 Z = 15、N = 17 的核发生 β⁻ 衰变。新核的数值是多少？', en: 'A nucleus with Z = 15 and N = 17 undergoes β⁻ decay. What are the numbers of the new nucleus?' },
      options: [
        { de: 'Z = 16, N = 16', zh: 'Z = 16，N = 16', en: 'Z = 16, N = 16' },
        { de: 'Z = 14, N = 18', zh: 'Z = 14，N = 18', en: 'Z = 14, N = 18' },
        { de: 'Z = 13, N = 15', zh: 'Z = 13，N = 15', en: 'Z = 13, N = 15' }
      ],
      answer: 0,
      explain: { de: 'Ein Neutron wird zum Proton: Z steigt um 1, N sinkt um 1, A = 32 bleibt. Aus Phosphor-32 wird Schwefel-32.', zh: '一个中子变成质子：Z 加 1，N 减 1，A = 32 不变。磷-32 变成硫-32。', en: 'A neutron becomes a proton: Z rises by 1, N falls by 1, A = 32 stays. Phosphorus-32 becomes sulfur-32.' }
    }
  ],
  ledger: (() => {
    const bind = (Z, A) => { const N = A - Z; return 15.75 * A - 17.8 * A ** (2 / 3) - 0.711 * Z * (Z - 1) / A ** (1 / 3) - 23.7 * (N - Z) ** 2 / A + (Z % 2 === 0 && N % 2 === 0 ? 1 : Z % 2 === 1 && N % 2 === 1 ? -1 : 0) * 11.18 / Math.sqrt(A); };
    const mass = (Z, A) => Z * 938.783 + (A - Z) * 939.565 - bind(Z, A);
    const dE = (Z, A) => { let m = Infinity; for (let z = 1; z < A && z <= 100; z++) m = Math.min(m, mass(z, A)); return mass(Z, A) - m; };
    return [
      { v: 30, calc: () => 56 - 26, note: 'N of Fe-56' },
      { v: 126, calc: () => 208 - 82, note: 'N of Pb-208' },
      { v: 78, calc: () => 131 - 53, note: 'N of I-131' },
      { v: 84, calc: () => { let b = 1; for (let z = 2; z < 208 && z <= 100; z++) if (mass(z, 208) < mass(b, 208)) b = z; return b; }, note: 'Z of lowest model isobar A = 208' },
      { v: 77, calc: () => 131 - 54, note: 'N of Xe-131' },
      { v: 0.0, calc: () => dE(26, 56), note: 'ΔE Fe-56' },
      { v: 0.2, calc: () => dE(82, 208), note: 'ΔE Pb-208' },
      { v: 4.9, calc: () => dE(53, 131), note: 'ΔE I-131' },
      { v: 1.6, calc: () => dE(54, 131), note: 'ΔE Xe-131' },
      { v: 0.1, calc: () => dE(56, 131), note: 'ΔE Ba-131' },
      { v: 3.3, calc: () => mass(53, 131) - mass(54, 131), note: 'model Q of I-131' },
      { v: 1, calc: () => 0.971, approx: true, note: 'measured Q of I-131 in MeV' },
      { v: 8, calc: () => 8.02, approx: true, note: 'half-life I-131 in days' },
      { v: 28, calc: () => 8 * 7 / 2, note: 'proton pairs O' },
      { v: 3321, calc: () => 82 * 81 / 2, note: 'proton pairs Pb' },
      { v: 13, calc: () => 208 / 16, note: 'nucleon ratio' },
      { v: 100, calc: () => 100, note: 'pair ratio 3321/28 = 119 > 100' }
    ];
  })()
});
