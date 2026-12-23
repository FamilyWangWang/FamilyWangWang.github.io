/* K-D04 · Wissen: Isobare und β-Zerfall / 同量异位素与 β 衰变 / Isobars and beta decay */
/* Atomic mass (MeV) of the sim's liquid-drop model */
const W = (Z, A) => { const N = A - Z; return Z * 938.783 + N * 939.565 - (15.75 * A - 17.8 * A ** (2 / 3) - 0.711 * Z * (Z - 1) / A ** (1 / 3) - 23.7 * (N - Z) ** 2 / A + (Z % 2 === 0 && N % 2 === 0 ? 1 : Z % 2 === 1 && N % 2 === 1 ? -1 : 0) * 11.18 / Math.sqrt(A)); };
Lab.deep({
  id: 'K-D04',
  lead: {
    de: 'Kerne mit derselben Massenzahl A heißen **Isobare**. Ein [[betazerfall]] ändert A nicht: Er führt von einem Isobar zum Nachbarn, und zwar nur dann von selbst, wenn dabei Energie frei wird. Schritt für Schritt geht es so bergab zu einem stabilen Kern.',
    zh: '质量数 A 相同的原子核叫做同量异位素。[[betazerfall]]不改变 A：它从一个同量异位素通向相邻的那一个，而且只有在放出能量时才会自发发生。就这样一步一步往“下坡”走，直到一个稳定的原子核。',
    en: 'Nuclei with the same mass number A are called isobars. A [[betazerfall]] does not change A: it leads from one isobar to its neighbour, and it only happens by itself if energy is released. So, step by step, it goes downhill to a stable nucleus.'
  },
  seen: {
    de: `Auf der [[nuklidkarte]] war zuerst die Reihe A = 27 hervorgehoben. Die Höhe einer Säule ist die Energie über dem tiefsten Isobar. Das Diagramm darunter zeigt dieselben Energien als Punkte. Du hast Z = 11, 12 und 14 eingestellt und die Anzeige gelesen (Z = 13 war schon eingestellt):

<table><tr><th>Kern</th><th>über dem tiefsten</th><th>Zerfall laut Anzeige</th></tr><tr><td>²⁷Na</td><td>11,7 MeV</td><td>β⁻ zu ²⁷Mg, Q = 9,6 MeV</td></tr><tr><td>²⁷Mg</td><td>2,1 MeV</td><td>β⁻ zu ²⁷Al, Q = 2,1 MeV</td></tr><tr><td>²⁷Al</td><td>0,0 MeV</td><td>stabil (im Modell)</td></tr><tr><td>²⁷Si</td><td>5,4 MeV</td><td>β⁺ oder Elektroneneinfang zu ²⁷Al, Q = 5,4 MeV</td></tr></table>

Dann hast du für A = 64 eine Vorhersage gemacht und sie geprüft. Im Diagramm sind Punkte mit geradem Z blau, mit ungeradem Z rot. (In der 3D-Karte bedeuten die Farben etwas anderes, nämlich die Zerfallsart.)

<table><tr><th>Kern</th><th>über dem tiefsten</th><th>Zerfall laut Anzeige</th></tr><tr><td>⁶⁴Ni</td><td>0,0 MeV</td><td>stabil (im Modell)</td></tr><tr><td>⁶⁴Cu</td><td>1,6 MeV</td><td>β⁻ zu ⁶⁴Zn (Q = 0,67 MeV) oder β⁺/Elektroneneinfang zu ⁶⁴Ni (Q = 1,60 MeV)</td></tr><tr><td>⁶⁴Zn</td><td>0,9 MeV</td><td>stabil (im Modell)</td></tr></table>

Alle diese Zahlen stammen aus dem [[troepfchenmodell]], einer Näherungsformel. Gemessene Werte weichen davon etwas ab.`,
    zh: `在[[nuklidkarte]]上，首先高亮的是 A = 27 这一行。柱子的高度表示比最低的同量异位素高出的能量。下面的图用点表示同样的能量。你设定了 Z = 11、12 和 14 并读出了显示内容（Z = 13 一开始就设好了）：

<table><tr><th>原子核</th><th>比最低者高</th><th>显示的衰变</th></tr><tr><td>²⁷Na</td><td>11.7 MeV</td><td>β⁻ 衰变为 ²⁷Mg，Q = 9.6 MeV</td></tr><tr><td>²⁷Mg</td><td>2.1 MeV</td><td>β⁻ 衰变为 ²⁷Al，Q = 2.1 MeV</td></tr><tr><td>²⁷Al</td><td>0.0 MeV</td><td>稳定（模型中）</td></tr><tr><td>²⁷Si</td><td>5.4 MeV</td><td>β⁺ 衰变或电子俘获为 ²⁷Al，Q = 5.4 MeV</td></tr></table>

然后你对 A = 64 作了预测并加以检验。图中 Z 为偶数的点是蓝色，Z 为奇数的点是红色。（3D 核素图里的颜色含义不同，表示的是衰变方式。）

<table><tr><th>原子核</th><th>比最低者高</th><th>显示的衰变</th></tr><tr><td>⁶⁴Ni</td><td>0.0 MeV</td><td>稳定（模型中）</td></tr><tr><td>⁶⁴Cu</td><td>1.6 MeV</td><td>β⁻ 衰变为 ⁶⁴Zn（Q = 0.67 MeV）或 β⁺/电子俘获为 ⁶⁴Ni（Q = 1.60 MeV）</td></tr><tr><td>⁶⁴Zn</td><td>0.9 MeV</td><td>稳定（模型中）</td></tr></table>

这些数值都来自[[troepfchenmodell]]，它是一个近似公式。实测值与它略有出入。`,
    en: `On the [[nuklidkarte]] the row A = 27 was highlighted first. The height of a column is the energy above the lowest isobar. The diagram below shows the same energies as points. You set Z = 11, 12 and 14 and read the display (Z = 13 was set already):

<table><tr><th>Nucleus</th><th>above the lowest</th><th>decay shown</th></tr><tr><td>²⁷Na</td><td>11.7 MeV</td><td>β⁻ to ²⁷Mg, Q = 9.6 MeV</td></tr><tr><td>²⁷Mg</td><td>2.1 MeV</td><td>β⁻ to ²⁷Al, Q = 2.1 MeV</td></tr><tr><td>²⁷Al</td><td>0.0 MeV</td><td>stable (in the model)</td></tr><tr><td>²⁷Si</td><td>5.4 MeV</td><td>β⁺ or electron capture to ²⁷Al, Q = 5.4 MeV</td></tr></table>

Then you made a prediction for A = 64 and checked it. In the diagram, points with even Z are blue, those with odd Z red. (In the 3D chart the colours mean something else, namely the type of decay.)

<table><tr><th>Nucleus</th><th>above the lowest</th><th>decay shown</th></tr><tr><td>⁶⁴Ni</td><td>0.0 MeV</td><td>stable (in the model)</td></tr><tr><td>⁶⁴Cu</td><td>1.6 MeV</td><td>β⁻ to ⁶⁴Zn (Q = 0.67 MeV) or β⁺/electron capture to ⁶⁴Ni (Q = 1.60 MeV)</td></tr><tr><td>⁶⁴Zn</td><td>0.9 MeV</td><td>stable (in the model)</td></tr></table>

All these numbers come from the [[troepfchenmodell]], an approximate formula. Measured values differ somewhat from them.`
  },
  why: {
    de: `Beim β⁻-Zerfall wird im Kern ein Neutron zu einem Proton. Dabei entstehen ein Elektron und ein Antineutrino. Beim β⁺-Zerfall wird ein Proton zu einem Neutron, es entstehen ein [[positron]] und ein Neutrino. Beim Elektroneneinfang schnappt sich der Kern ein Elektron aus der Atomhülle; auch so wird aus einem Proton ein Neutron, und ein Neutrino fliegt davon. In allen drei Fällen bleibt die Zahl der Nukleonen gleich, nur Z ändert sich um 1.

Warum eine **Parabel**? Zu viele Neutronen kosten Energie, weil Protonen und Neutronen im Kern am liebsten ausgewogen vorkommen. Zu viele Protonen kosten Energie, weil sie sich elektrisch abstoßen. Dazwischen liegt ein günstigstes Z. Je weiter ein Kern davon entfernt ist, desto steiler geht es hinauf. Stell dir ein Tal im Querschnitt vor: Ein Ball am Hang rollt Stufe für Stufe nach unten, von beiden Seiten.

Warum bei geradem A **zwei** Parabeln? Protonen bilden gern Paare, Neutronen auch. Bei geradem A gibt es nur zwei Möglichkeiten: Entweder sind Z und N beide gerade (alles gepaart, tiefere Parabel) oder beide ungerade (je ein Teilchen ohne Partner, höhere Parabel). Ein β-Schritt springt jedes Mal von der einen zur anderen. So kann ein gerade-gerader Kern wie ⁶⁴Zn festsitzen: Er liegt höher als ⁶⁴Ni, aber der einzige Weg in einzelnen β-Schritten führt über ⁶⁴Cu, und das liegt noch höher. Bei ungeradem A ist immer genau ein Teilchen ungepaart, deshalb gibt es nur eine Parabel.`,
    zh: `在 β⁻ 衰变中，核里的一个中子变成质子，同时产生一个电子和一个反中微子。在 β⁺ 衰变中，一个质子变成中子，产生一个[[positron]]和一个中微子。在电子俘获中，原子核从核外电子层抓走一个电子，质子同样变成中子，同时放出一个中微子。三种情况下核子数都不变，只是 Z 改变了 1。

为什么是**抛物线**？中子过多要付出能量代价，因为质子和中子在核里数量均衡时最有利。质子过多也要付出代价，因为它们互相排斥。两者之间有一个最有利的 Z。原子核离它越远，能量升得越陡。想象一个山谷的横截面：山坡上的球从两边一级一级往下滚。

为什么 A 为偶数时有**两条**抛物线？质子喜欢成对，中子也一样。A 为偶数时只有两种可能：Z 和 N 都是偶数（全部成对，较低的抛物线），或都是奇数（各有一个粒子没有伙伴，较高的抛物线）。每走一步 β 衰变，都从一条跳到另一条。因此像 ⁶⁴Zn 这样的偶偶核会被“卡住”：它比 ⁶⁴Ni 高，可是一步一步做 β 衰变时，通往那里的唯一道路要经过 ⁶⁴Cu，而 ⁶⁴Cu 更高。A 为奇数时总是恰好有一个粒子不成对，所以只有一条抛物线。`,
    en: `In β⁻ decay a neutron in the nucleus becomes a proton. An electron and an antineutrino are created. In β⁺ decay a proton becomes a neutron, and a [[positron]] and a neutrino are created. In electron capture the nucleus grabs an electron from the atomic shell; this too turns a proton into a neutron, and a neutrino flies off. In all three cases the number of nucleons stays the same, only Z changes by 1.

Why a **parabola**? Too many neutrons cost energy, because protons and neutrons are best balanced in the nucleus. Too many protons cost energy, because they repel each other electrically. In between lies a most favourable Z. The further a nucleus is from it, the more steeply the energy rises. Picture a valley in cross-section: a ball on the slope rolls down step by step, from either side.

Why **two** parabolas for even A? Protons like to form pairs, and so do neutrons. For even A there are only two possibilities: either Z and N are both even (everything paired, lower parabola) or both odd (one particle of each kind without a partner, upper parabola). Every β step jumps from one to the other. So an even-even nucleus such as ⁶⁴Zn can be stuck: it lies higher than ⁶⁴Ni, but the only way there in single β steps leads through ⁶⁴Cu, which lies higher still. For odd A exactly one particle is always unpaired, so there is only one parabola.`
  },
  formula: {
    intro: {
      de: 'Ob ein Zerfall möglich ist, entscheidet der Q-Wert. Man rechnet ihn mit den Massen ganzer Atome (nicht der nackten Kerne); die winzigen Unterschiede in der Bindungsenergie der Hüllenelektronen werden vernachlässigt.',
      zh: '衰变能否发生由 Q 值决定。计算时用整个原子的质量（而不是裸核的质量）；核外电子结合能的微小差别忽略不计。',
      en: 'The Q value decides whether a decay is possible. It is calculated with the masses of whole atoms (not bare nuclei); the tiny differences in the binding energy of the shell electrons are neglected.'
    },
    eq: { de: 'β⁻: Q = [M(Z) − M(Z+1)] · c²    β⁺ / Einfang: Q = [M(Z) − M(Z−1)] · c²', zh: 'β⁻：Q = [M(Z) − M(Z+1)] · c²    β⁺ / 俘获：Q = [M(Z) − M(Z−1)] · c²', en: 'β⁻: Q = [M(Z) − M(Z+1)] · c²    β⁺ / capture: Q = [M(Z) − M(Z−1)] · c²' },
    read: {
      de: 'Q gleich Atommasse der Mutter minus Atommasse der Tochter, mal c Quadrat. Möglich sind β⁻-Zerfall und Elektroneneinfang bei Q > 0, der β⁺-Zerfall erst bei Q > 1,022 MeV.',
      zh: 'Q 等于母核原子质量减去子核原子质量，再乘以 c 的平方。Q > 0 时可以发生 β⁻ 衰变和电子俘获；β⁺ 衰变要 Q > 1.022 MeV 才行。',
      en: 'Q equals the atomic mass of the parent minus that of the daughter, times c squared. β⁻ decay and electron capture are possible for Q > 0, β⁺ decay only for Q > 1.022 MeV.'
    },
    symbols: [
      ['Q', { de: 'frei werdende Energie in MeV', zh: '释放的能量，单位 MeV', en: 'energy released, in MeV' }],
      ['M(Z)', { de: 'Atommasse des Isobars mit Z Protonen', zh: '有 Z 个质子的同量异位素的原子质量', en: 'atomic mass of the isobar with Z protons' }],
      ['c', { de: 'Lichtgeschwindigkeit', zh: '光速', en: 'speed of light' }]
    ],
    example: {
      de: `Die Energien über dem tiefsten Isobar sind gerade die Massenunterschiede mal c². Q ist also der **Höhenunterschied** im Diagramm.

⁶⁴Cu → ⁶⁴Ni: Q = 1,60 MeV − 0,0 MeV = **1,60 MeV**

Das ist mehr als 1,022 MeV, also ist auch β⁺ möglich. Positron und Neutrino bekommen zusammen als Bewegungsenergie höchstens 1,60 MeV − 1,022 MeV ≈ **0,58 MeV**. Die 1,022 MeV stecken im Unterschied zwischen Atom- und Kernmassen: Es sind zwei Elektronenmassen mal c². Beim Elektroneneinfang entsteht dagegen kein Positron; dort trägt das Neutrino fast die ganze Energie fort.

⁶⁴Cu → ⁶⁴Zn: Die Anzeige nennt Q = **0,67 MeV**. Auch das ist positiv, der β⁻-Zerfall ist möglich.`,
      zh: `比最低者高出的能量正是质量差乘以 c²。所以 Q 就是图中的**高度差**。

⁶⁴Cu → ⁶⁴Ni：Q = 1.60 MeV − 0.0 MeV = **1.60 MeV**

它大于 1.022 MeV，所以 β⁺ 衰变也可能发生。正电子和中微子合起来得到的动能最多为 1.60 MeV − 1.022 MeV ≈ **0.58 MeV**。这 1.022 MeV 来自原子质量与原子核质量的差别：它等于两个电子质量乘以 c²。电子俘获则不产生正电子，能量几乎全部由中微子带走。

⁶⁴Cu → ⁶⁴Zn：显示的是 Q = **0.67 MeV**。它也是正的，β⁻ 衰变可以发生。`,
      en: `The energies above the lowest isobar are just the mass differences times c². So Q is the **difference in height** in the diagram.

⁶⁴Cu → ⁶⁴Ni: Q = 1.60 MeV − 0.0 MeV = **1.60 MeV**

This is more than 1.022 MeV, so β⁺ is possible too. The positron and the neutrino together get at most 1.60 MeV − 1.022 MeV ≈ **0.58 MeV** of kinetic energy. The 1.022 MeV comes from the difference between atomic and nuclear masses: it is two electron masses times c². Electron capture, by contrast, creates no positron; there the neutrino carries off almost all the energy.

⁶⁴Cu → ⁶⁴Zn: the display gives Q = **0.67 MeV**. This is positive too, so β⁻ decay is possible.`
    },
    deeper: {
      de: 'Im Tröpfchenmodell hat die Paarungsenergie den Betrag a_P / √A mit a_P = 11,18 MeV. Für A = 64 sind das 11,18 MeV / 8 ≈ 1,40 MeV. Gerade-gerade Kerne liegen um diesen Betrag tiefer, ungerade-ungerade um ebenso viel höher. Die beiden Parabeln haben also einen Abstand von rund 2,8 MeV.',
      zh: '在液滴模型中，对能的大小为 a_P / √A，其中 a_P = 11.18 MeV。当 A = 64 时为 11.18 MeV / 8 ≈ 1.40 MeV。偶偶核低这么多，奇奇核高这么多。因此两条抛物线相距约 2.8 MeV。',
      en: 'In the liquid-drop model the pairing energy has the size a_P / √A with a_P = 11.18 MeV. For A = 64 that is 11.18 MeV / 8 ≈ 1.40 MeV. Even-even nuclei lie lower by this amount, odd-odd nuclei higher by the same. So the two parabolas are about 2.8 MeV apart.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Elektron beim β⁻-Zerfall kommt aus der Atomhülle.“', zh: '“β⁻ 衰变中的电子来自核外电子层。”', en: '"The electron in β⁻ decay comes from the atomic shell."' },
      fix: {
        de: 'Es entsteht erst beim Zerfall im Kern, zusammen mit dem Antineutrino, und fliegt hinaus. Vorher war es nirgends im Atom vorhanden. Ein Hüllenelektron spielt beim Elektroneneinfang mit, und dort verschwindet es im Kern.',
        zh: '它是衰变时才在原子核里产生的，和反中微子一起飞出去。此前原子里并没有这个电子。核外电子参与的是电子俘获，在那里电子进入原子核后消失。',
        en: 'It is only created in the nucleus during the decay, together with the antineutrino, and flies out. Before that it did not exist anywhere in the atom. A shell electron takes part in electron capture, and there it disappears into the nucleus.'
      }
    },
    {
      claim: { de: '„Das Elektron bekommt immer den ganzen Q-Wert.“', zh: '“电子总是得到全部的 Q 值。”', en: '"The electron always gets the whole Q value."' },
      fix: {
        de: 'Elektron und Antineutrino teilen sich die Energie, und zwar jedes Mal anders. Deshalb haben die Elektronen alle möglichen Energien bis zu einem Höchstwert. Bleibt der Tochterkern angeregt, steht den beiden noch weniger zur Verfügung; den Rest gibt er meist als γ-Strahlung ab.',
        zh: '能量由电子和反中微子分享，而且每次分法不同。所以电子的能量从很小一直分布到某个最大值。如果子核处于激发态，两者能分到的就更少；剩下的能量子核通常以 γ 射线放出。',
        en: 'The electron and the antineutrino share the energy, differently every time. So the electrons have all sorts of energies up to a maximum. If the daughter nucleus is left excited, the two get even less; it usually gives off the rest as γ radiation.'
      }
    },
    {
      claim: { de: '„Gerades A bedeutet immer: besonders fest gebunden.“', zh: '“A 为偶数就一定结合得特别牢。”', en: '"Even A always means especially firmly bound."' },
      fix: {
        de: 'Gerades A kann auch heißen: Z und N sind **beide ungerade**. Diese Kerne liegen auf der oberen Parabel, wie ⁶⁴Cu. Stabile ungerade-ungerade Kerne gibt es nur ganz wenige, zum Beispiel ¹⁴N.',
        zh: 'A 为偶数也可能意味着 Z 和 N **都是奇数**。这样的核位于较高的抛物线上，比如 ⁶⁴Cu。稳定的奇奇核只有极少数几个，例如 ¹⁴N。',
        en: 'Even A can also mean that Z and N are **both odd**. These nuclei lie on the upper parabola, like ⁶⁴Cu. There are only a very few stable odd-odd nuclei, for example ¹⁴N.'
      }
    },
    {
      claim: { de: '„Wenn ein Isobar tiefer liegt, muss der Kern dorthin zerfallen.“', zh: '“只要有能量更低的同量异位素，原子核就一定会衰变过去。”', en: '"If an isobar lies lower, the nucleus must decay to it."' },
      fix: {
        de: 'Ein einzelner β-Zerfall ändert Z nur um 1. Entscheidend ist der **Nachbar**. ⁶⁴Zn liegt über ⁶⁴Ni, ist aber von ihm durch das höher liegende ⁶⁴Cu getrennt. Ein gleichzeitiger Doppelschritt ist zwar nicht verboten, wäre aber extrem selten und wurde bei ⁶⁴Zn noch nie beobachtet.',
        zh: '一次 β 衰变只能让 Z 改变 1，关键要看**相邻核**。⁶⁴Zn 比 ⁶⁴Ni 高，但两者之间隔着更高的 ⁶⁴Cu。同时走两步虽然并不被禁止，但会极其罕见，在 ⁶⁴Zn 上从未被观测到。',
        en: 'A single β decay changes Z by only 1. What counts is the **neighbour**. ⁶⁴Zn lies above ⁶⁴Ni but is separated from it by ⁶⁴Cu, which lies higher. A simultaneous double step is not forbidden, but it would be extremely rare and has never been observed for ⁶⁴Zn.'
      }
    }
  ],
  life: {
    de: `**Medizin (PET):** Ein Stoff mit dem β⁺-Strahler ¹⁸F wird gespritzt. Jedes Positron trifft nach kurzer Strecke auf ein Elektron, beide verwandeln sich meist in zwei γ-Quanten, die fast genau entgegengesetzt davonfliegen. Daraus berechnet der Computer ein Bild.

**Altersbestimmung:** ¹⁴C zerfällt durch β⁻ in das Isobar ¹⁴N, mit einer Halbwertszeit von rund 5730 Jahren. Aus dem Rest an ¹⁴C in Holz oder Knochen schätzt man das Alter.

**Kernkraftwerk:** Die Bruchstücke der Spaltung haben oft zu viele Neutronen und zerfallen durch β⁻. Das liefert auch nach dem Abschalten noch Wärme, deshalb muss weiter gekühlt werden.

Im nächsten Thema, **Zerfallsreihen**, verfolgst du, wie ein schwerer Kern durch viele α- und β⁻-Zerfälle nacheinander stabil wird.`,
    zh: `**医学（PET）：** 给病人注射含有 β⁺ 放射源 ¹⁸F 的药物。每个正电子飞出很短的距离就遇到一个电子，两者通常转化为两个 γ 光子，它们几乎正好朝相反方向飞出。计算机据此算出图像。

**年代测定：** ¹⁴C 经 β⁻ 衰变成为同量异位素 ¹⁴N，半衰期约 5730 年。根据木头或骨头中剩下的 ¹⁴C，可以推算年代。

**核电站：** 裂变碎片的中子往往过多，会发生 β⁻ 衰变。停堆以后它仍在放热，所以必须继续冷却。

在下一个主题**衰变系**中，你将追踪一个重核怎样经过一连串 α 衰变和 β⁻ 衰变最终变得稳定。`,
    en: `**Medicine (PET):** a substance containing the β⁺ emitter ¹⁸F is injected. After a short distance each positron meets an electron, and the two usually turn into two γ photons that fly off in almost exactly opposite directions. From these the computer calculates an image.

**Dating:** ¹⁴C decays by β⁻ into the isobar ¹⁴N, with a half-life of about 5730 years. From the ¹⁴C left in wood or bone the age is estimated.

**Nuclear power station:** the fission fragments often have too many neutrons and decay by β⁻. This still delivers heat after shutdown, so cooling has to continue.

In the next topic, **Decay series**, you follow how a heavy nucleus becomes stable through many α and β⁻ decays one after another.`
  },
  quiz: [
    {
      q: { de: 'Ein Kern liegt 5,0 MeV über dem tiefsten Isobar, sein Nachbar mit Z + 1 liegt 2,0 MeV darüber. Wie groß ist der Q-Wert des β⁻-Zerfalls zu diesem Nachbarn (in dessen Grundzustand)?', zh: '某原子核比最低的同量异位素高 5.0 MeV，它的 Z + 1 邻核高 2.0 MeV。β⁻ 衰变到该邻核（基态）的 Q 值是多少？', en: 'A nucleus lies 5.0 MeV above the lowest isobar, its neighbour with Z + 1 lies 2.0 MeV above it. What is the Q value of the β⁻ decay to this neighbour (to its ground state)?' },
      options: [
        { de: '3,0 MeV', zh: '3.0 MeV', en: '3.0 MeV' },
        { de: '5,0 MeV', zh: '5.0 MeV', en: '5.0 MeV' },
        { de: '7,0 MeV', zh: '7.0 MeV', en: '7.0 MeV' }
      ],
      answer: 0,
      explain: { de: 'Q ist der Höhenunterschied zwischen Mutter und Tochter: 5,0 MeV − 2,0 MeV = 3,0 MeV.', zh: 'Q 是母核与子核的高度差：5.0 MeV − 2.0 MeV = 3.0 MeV。', en: 'Q is the difference in height between parent and daughter: 5.0 MeV − 2.0 MeV = 3.0 MeV.' }
    },
    {
      q: { de: 'Die Atommasse eines Kerns liegt um 0,8 MeV/c² über der seines Nachbarn mit Z − 1. Welcher Weg zu diesem Nachbarn ist möglich?', zh: '某原子的质量比它的 Z − 1 邻居大 0.8 MeV/c²。通向这个邻居的哪条途径是可能的？', en: 'The atomic mass of a nucleus is 0.8 MeV/c² above that of its neighbour with Z − 1. Which route to this neighbour is possible?' },
      options: [
        { de: 'nur Elektroneneinfang', zh: '只有电子俘获', en: 'only electron capture' },
        { de: 'β⁺-Zerfall und Elektroneneinfang', zh: 'β⁺ 衰变和电子俘获', en: 'β⁺ decay and electron capture' },
        { de: 'nur β⁻-Zerfall', zh: '只有 β⁻ 衰变', en: 'only β⁻ decay' },
        { de: 'keiner', zh: '都不可能', en: 'none' }
      ],
      answer: 0,
      explain: { de: 'Für β⁺ braucht man mehr als 1,022 MeV, für den Einfang genügt Q > 0. Ein β⁻-Zerfall würde zu Z + 1 führen.', zh: 'β⁺ 衰变需要超过 1.022 MeV，电子俘获只需 Q > 0。β⁻ 衰变通向的是 Z + 1。', en: 'β⁺ needs more than 1.022 MeV, capture only needs Q > 0. A β⁻ decay would lead to Z + 1.' }
    },
    {
      q: { de: 'Welche Reihe liegt im Tröpfchenmodell auf zwei getrennten Parabeln?', zh: '在液滴模型中，哪一行落在两条分开的抛物线上？', en: 'In the liquid-drop model, which row lies on two separate parabolas?' },
      options: [
        { de: 'A = 64', zh: 'A = 64', en: 'A = 64' },
        { de: 'A = 27', zh: 'A = 27', en: 'A = 27' },
        { de: 'A = 125', zh: 'A = 125', en: 'A = 125' }
      ],
      answer: 0,
      explain: { de: 'Nur bei geradem A gibt es gerade-gerade und ungerade-ungerade Kerne. 27 und 125 sind ungerade.', zh: '只有 A 为偶数时才有偶偶核和奇奇核之分。27 和 125 是奇数。', en: 'Only for even A are there even-even and odd-odd nuclei. 27 and 125 are odd.' }
    }
  ],
  ledger: [
    { v: 11.7, calc: () => W(11, 27) - W(13, 27), note: 'Na-27 above lowest' },
    { v: 9.6, calc: () => W(11, 27) - W(12, 27), note: 'Q Na-27' },
    { v: 2.1, calc: () => W(12, 27) - W(13, 27), note: 'Mg-27 above lowest = Q' },
    { v: 5.4, calc: () => W(14, 27) - W(13, 27), note: 'Si-27 above lowest = Q' },
    { v: 0.0, calc: () => 0, note: 'lowest isobar' },
    { v: 1.6, calc: () => W(29, 64) - W(28, 64), note: 'Cu-64 above lowest = Q to Ni' },
    { v: 0.67, calc: () => W(29, 64) - W(30, 64), note: 'Q Cu-64 beta minus' },
    { v: 0.9, calc: () => W(30, 64) - W(28, 64), note: 'Zn-64 above lowest' },
    { v: 1.022, calc: () => 2 * 0.511, note: 'two electron masses' },
    { v: 0.58, calc: () => W(29, 64) - W(28, 64) - 1.022, note: 'positron + neutrino energy' },
    { v: 11.18, calc: () => 11.18, note: 'pairing constant' },
    { v: 1.40, calc: () => 11.18 / Math.sqrt(64), note: 'pairing A=64' },
    { v: 2.8, calc: () => 2 * 11.18 / 8, note: 'parabola spacing' },
    { v: 5730, calc: () => 5730, note: 'C-14 half-life in years' },
    { v: 3.0, calc: () => 5.0 - 2.0, note: 'quiz Q' },
    { v: 7.0, calc: () => 5.0 + 2.0, note: 'quiz wrong option' }
  ]
});
