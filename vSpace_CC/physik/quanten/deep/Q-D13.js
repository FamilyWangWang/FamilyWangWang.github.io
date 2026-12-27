/* Q-D13 · Wissen: Die Röntgenröhre */
Lab.deep({
  id: 'Q-D13',
  lead: {
    de: 'In einer Röntgenröhre prallen schnelle Elektronen auf Metall. Dabei entstehen zwei Arten von Strahlung: ein breites Band, die [[bremsstrahlung]], und wenige scharfe Linien, die verraten, aus welchem Metall die Anode ist.',
    zh: '在 X 射线管中，高速电子撞击金属，产生两种射线：一种是宽的连续谱，即[[bremsstrahlung]]；另一种是少数几条尖锐的谱线，它们能说明阳极是哪种金属。',
    en: 'In an X-ray tube fast electrons hit metal. This produces two kinds of radiation: a broad band, the [[bremsstrahlung]], and a few sharp lines that reveal which metal the anode is made of.'
  },
  seen: {
    de: 'Die Elektronen flogen von der glühenden Kathode zur schrägen Anode. Du hast die Spannung verändert und das Spektrum beobachtet:\n\n<table><tr><th>Spannung</th><th>λmin</th><th>Linien von Molybdän</th></tr><tr><td>15 kV</td><td>82,7 pm</td><td>keine</td></tr><tr><td>21 kV</td><td>59,0 pm</td><td>gerade sichtbar</td></tr><tr><td>35 kV</td><td>35,4 pm</td><td>deutlich</td></tr><tr><td>50 kV</td><td>24,8 pm</td><td>kräftig</td></tr></table>\n\nMit einer Anode aus Kupfer lagen die Linien woanders, nämlich bei 154,2 und 139,2 pm statt bei 71,1 und 63,2 pm. λmin änderte sich dabei nicht. Der doppelte Elektronenstrom machte alles doppelt so stark, ohne etwas zu verschieben.',
    zh: '电子从炽热的阴极飞向倾斜的阳极。你改变电压，观察了谱的变化：\n\n<table><tr><th>电压</th><th>λmin</th><th>钼的谱线</th></tr><tr><td>15 kV</td><td>82.7 pm</td><td>没有</td></tr><tr><td>21 kV</td><td>59.0 pm</td><td>刚刚可见</td></tr><tr><td>35 kV</td><td>35.4 pm</td><td>明显</td></tr><tr><td>50 kV</td><td>24.8 pm</td><td>很强</td></tr></table>\n\n换成铜阳极，谱线就到了别的位置：154.2 和 139.2 pm，而不是 71.1 和 63.2 pm。λmin 没有改变。电子流加倍，整体强度加倍，但位置都不动。',
    en: 'The electrons flew from the glowing cathode to the slanted anode. You changed the voltage and watched the spectrum:\n\n<table><tr><th>voltage</th><th>λmin</th><th>molybdenum lines</th></tr><tr><td>15 kV</td><td>82.7 pm</td><td>none</td></tr><tr><td>21 kV</td><td>59.0 pm</td><td>just visible</td></tr><tr><td>35 kV</td><td>35.4 pm</td><td>clear</td></tr><tr><td>50 kV</td><td>24.8 pm</td><td>strong</td></tr></table>\n\nWith a copper anode the lines were elsewhere, at 154.2 and 139.2 pm instead of 71.1 and 63.2 pm. λmin did not change. Twice the electron current made everything twice as strong without shifting anything.'
  },
  why: {
    de: '**Woher haben die Elektronen ihre Energie?** Der Glühdraht setzt sie nur frei. Beschleunigt werden sie erst durch die Spannung zwischen Kathode und Anode. Nach dem Durchlaufen hat jedes die Energie e·U. Bei 35 kV sind das 35 keV. Dabei erreicht es gut ein Drittel der Lichtgeschwindigkeit.\n\n**Wie entsteht das breite Band?** Im Metall fliegt das Elektron an Atomkernen vorbei. Die positive Ladung lenkt es ab und bremst es. Eine Ladung, die stark gebremst wird, sendet Strahlung aus. Mal kommt sie dem Kern nahe und verliert viel, mal bleibt sie weit weg und verliert wenig. So entstehen Photonen mit ganz verschiedenen Energien.\n\n**Warum gibt es eine scharfe Grenze?** Stell dir einen Geldbeutel mit 35 Euro vor. Du kannst viele kleine Dinge kaufen oder ein großes. Aber etwas für 36 Euro ist nicht drin. Genauso kann ein Elektron seine Energie auf viele Photonen verteilen oder alles in eines stecken. Ein Photon mit mehr als 35 keV kann es nicht bezahlen. Und die größte Energie gehört zur kleinsten Wellenlänge. Ein reines Wellenbild kennt keine solche Grenze. λmin ist deshalb ein guter Beleg für die Photonen.\n\n**Wie entstehen die Linien?** Manchmal trifft das Elektron ein Atom so, dass es dort ein Elektron aus der innersten Schale schlägt, der K-Schale. Ein Loch so weit innen bleibt nicht lange leer. Ein Elektron aus einer äußeren Schale fällt hinein und gibt den Energieunterschied als Photon ab. Kommt es aus der nächsten Schale, der L-Schale, heißt die Linie Kα. Kommt es aus der M-Schale, heißt sie Kβ. Der Sprung von weiter oben bringt mehr Energie, deshalb hat Kβ die kürzere Wellenlänge.\n\n**Warum erscheinen die Linien erst ab einer bestimmten Spannung?** Das Loch muss erst geschlagen werden. Bei Molybdän kostet das 20,0 keV. Ein Elektron mit 19 keV schafft es nicht, egal wie viele kommen. Kupfer hält seine innersten Elektronen schwächer fest, dort genügen 9,0 keV.\n\n**Warum ist die Anode so massiv?** Bei 35 kV wird deutlich weniger als ein Prozent der Energie zu Röntgenstrahlung. Der Rest heizt das Metall auf.\n\n**Warum muss die Röhre leer gepumpt sein?** In Luft würden die Elektronen schon nach einem Bruchteil des Weges mit Molekülen zusammenstoßen. Sie kämen langsam oder gar nicht an, und der Glühdraht würde verbrennen.\n\n**Wie passen Band und Linien zusammen?** Beide entstehen gleichzeitig im selben Metall, nur auf verschiedene Weise. Das Band kommt vom Abbremsen des ankommenden Elektrons. Die Linien kommen von den Elektronen, die schon im Atom sitzen. Deshalb verrät das Band etwas über die Spannung und die Linien etwas über das Metall. Im Diagramm sitzen die Linien wie Türme auf einem Hügel.',
    zh: '**电子的能量从哪里来？** 灯丝只是把电子放出来，加速靠的是阴极和阳极之间的电压。每个电子走完全程后，能量是 e·U。35 kV 时就是 35 keV，速度达到光速的三分之一多。\n\n**宽的连续谱怎样产生？** 在金属里，电子从原子核旁边飞过，正电荷使它偏转并减速。被强烈减速的电荷会发出射线。有时它离核很近，损失很多能量；有时离得远，只损失一点。所以产生的光子能量各不相同。\n\n**为什么有一个明确的界限？** 设想钱包里有 35 欧元。你可以买许多小东西，也可以买一件大的，但 36 欧元的东西买不起。同样，电子可以把能量分给许多光子，也可以全部给一个光子。能量超过 35 keV 的光子，它“付不起”。而最大的能量对应最短的波长。纯粹的波动图像里没有这样的界限。所以 λmin 是光子存在的有力证据。\n\n**谱线怎样产生？** 有时电子撞击原子，把最内层（K 层）的一个电子打了出去。这么靠里的空位不会空很久。外层的一个电子落进来，把能量差变成光子放出。如果它来自下一层（L 层），谱线叫 Kα；如果来自 M 层，就叫 Kβ。从更高处落下，放出的能量更多，所以 Kβ 的波长更短。\n\n**为什么电压到一定值才出现谱线？** 首先要打出空位。对钼来说，这需要 20.0 keV。能量为 19 keV 的电子做不到，不管来多少个都不行。铜对最内层电子束缚得较弱，9.0 keV 就够了。\n\n**为什么阳极做得这么厚重？** 在 35 kV 时，变成 X 射线的能量远远不到百分之一，其余的都使金属发热。\n\n**为什么管里必须抽成真空？** 在空气中，电子只走一小段路就会撞上分子，到达时已经很慢，或者根本到不了，灯丝也会烧毁。\n\n**连续谱和谱线怎样同时存在？** 两者在同一块金属里同时产生，只是方式不同。连续谱来自飞来的电子减速，谱线来自原子里原有的电子。所以连续谱告诉我们电压，谱线告诉我们是什么金属。在图上，谱线就像山丘上的高塔。',
    en: '**Where do the electrons get their energy?** The hot wire only sets them free. They are accelerated by the voltage between cathode and anode. After crossing it, each has the energy e·U. At 35 kV that is 35 keV. It then has a good third of the speed of light.\n\n**How does the broad band arise?** In the metal the electron flies past atomic nuclei. The positive charge deflects it and slows it down. A charge that is slowed strongly sends out radiation. Sometimes it comes close to the nucleus and loses a lot, sometimes it stays far away and loses little. So photons with very different energies arise.\n\n**Why is there a sharp limit?** Imagine a purse with 35 euros. You can buy many small things or one large one. But you cannot afford something for 36 euros. In the same way an electron can share its energy among many photons or put everything into one. It cannot pay for a photon with more than 35 keV. And the largest energy goes with the shortest wavelength. A pure wave picture knows no such limit. So λmin is good evidence for photons.\n\n**How do the lines arise?** Sometimes the electron hits an atom in such a way that it knocks an electron out of the innermost shell, the K shell. A hole so far inside does not stay empty for long. An electron from an outer shell falls in and gives off the difference in energy as a photon. If it comes from the next shell, the L shell, the line is called Kα. If it comes from the M shell, it is called Kβ. The jump from higher up brings more energy, so Kβ has the shorter wavelength.\n\n**Why do the lines appear only from a certain voltage?** First the hole has to be made. For molybdenum this costs 20.0 keV. An electron with 19 keV cannot do it, however many come. Copper holds its innermost electrons less tightly, there 9.0 keV are enough.\n\n**Why is the anode so massive?** At 35 kV far less than one per cent of the energy becomes X-rays. The rest heats the metal.\n\n**Why must the tube be pumped empty?** In air the electrons would collide with molecules after a fraction of the way. They would arrive slowly or not at all, and the hot wire would burn out.\n\n**How do the band and the lines go together?** Both arise at the same time in the same metal, only in different ways. The band comes from slowing down the arriving electron. The lines come from the electrons that are already in the atom. That is why the band tells you something about the voltage and the lines something about the metal. In the diagram the lines sit like towers on a hill.'
  },
  formula: {
    intro: { de: 'Kurzwellige Grenze des Bremsspektrums:', zh: '轫致谱的短波极限：', en: 'Short-wavelength limit of the continuous spectrum:' },
    eq: 'e · U = h · c / λmin   ⇒   λmin = h · c / (e · U)',
    read: { de: 'Die ganze Energie des Elektrons geht in ein einziges Photon.', zh: '电子的全部能量变成一个光子。', en: 'The whole energy of the electron goes into a single photon.' },
    symbols: [
      ['U', { de: 'Beschleunigungsspannung', zh: '加速电压', en: 'accelerating voltage' }],
      ['e', { de: '[[elementarladung]]', zh: '[[elementarladung]]', en: '[[elementarladung]]' }],
      ['h', { de: 'plancksches Wirkungsquantum', zh: '普朗克常量', en: 'Planck constant' }],
      ['λmin', { de: 'kürzeste vorkommende Wellenlänge', zh: '出现的最短波长', en: 'shortest wavelength that occurs' }]
    ],
    example: {
      de: 'Zum Rechnen ist h·c/e = 1240 kV·pm bequem.\n\n1. Eine Röhre für Zahnaufnahmen arbeitet mit 65 kV: λmin = 1240 / 65 ≈ **19 pm**.\n\n2. Umgekehrt kann man h messen. Bei U = 35 kV findet man λmin = 35,4 pm.\n\n3. h = e·U·λmin / c = 1,602 · 10⁻¹⁹ C · 35 000 V · 35,4 · 10⁻¹² m / (3,00 · 10⁸ m/s) ≈ **6,6 · 10⁻³⁴ J·s**.',
      zh: '计算时用 h·c/e = 1240 kV·pm 很方便。\n\n1. 牙科 X 光机的管电压是 65 kV：λmin = 1240 / 65 ≈ **19 pm**。\n\n2. 反过来可以测量 h。U = 35 kV 时测得 λmin = 35.4 pm。\n\n3. h = e·U·λmin / c = 1.602 · 10⁻¹⁹ C · 35 000 V · 35.4 · 10⁻¹² m / (3.00 · 10⁸ m/s) ≈ **6.6 · 10⁻³⁴ J·s**。',
      en: 'For calculations h·c/e = 1240 kV·pm is handy.\n\n1. A tube for dental images works at 65 kV: λmin = 1240 / 65 ≈ **19 pm**.\n\n2. The other way round you can measure h. At U = 35 kV you find λmin = 35.4 pm.\n\n3. h = e·U·λmin / c = 1.602 · 10⁻¹⁹ C · 35,000 V · 35.4 · 10⁻¹² m / (3.00 · 10⁸ m/s) ≈ **6.6 · 10⁻³⁴ J·s**.'
    },
    deeper: {
      de: 'Henry Moseley fand 1913 eine einfache Regel für die Kα-Linien: E ≈ 10,2 eV · (Z − 1)². Z ist die Kernladungszahl. Für Molybdän mit Z = 42 ergibt das 17,1 keV, gemessen sind 17,4 keV. Die 10,2 eV kennst du vom Wasserstoffatom: So viel Energie gehört zum Übergang von n = 2 nach n = 1. Das „−1“ kommt daher, dass das zweite K-Elektron eine Kernladung abschirmt.\n\nMit dieser Regel konnte Moseley die Elemente nach ihrer Kernladung ordnen und Lücken im Periodensystem finden.',
      zh: '亨利·莫塞莱在 1913 年发现了 Kα 线的简单规律：E ≈ 10.2 eV · (Z − 1)²，Z 是核电荷数。对 Z = 42 的钼，得到 17.1 keV，实测是 17.4 keV。10.2 eV 你在氢原子那里见过：它是从 n = 2 到 n = 1 的跃迁能量。“−1”是因为另一个 K 层电子屏蔽了一个核电荷。\n\n莫塞莱用这个规律按核电荷给元素排序，并找出了周期表中的空缺。',
      en: 'In 1913 Henry Moseley found a simple rule for the Kα lines: E ≈ 10.2 eV · (Z − 1)². Z is the nuclear charge number. For molybdenum with Z = 42 this gives 17.1 keV, the measured value is 17.4 keV. You know the 10.2 eV from the hydrogen atom: this much energy goes with the transition from n = 2 to n = 1. The "−1" is there because the second K electron screens one nuclear charge.\n\nWith this rule Moseley could order the elements by their nuclear charge and find gaps in the periodic table.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein heißerer Glühdraht macht die Strahlung kurzwelliger.“', zh: '“灯丝越热，射线的波长越短。”', en: '"A hotter wire makes the radiation shorter in wavelength."' },
      fix: {
        de: 'Er liefert nur mehr Elektronen, also mehr Strahlung. Die Energie jedes Elektrons kommt von der Spannung.',
        zh: '灯丝更热只是提供更多电子，所以射线更多。每个电子的能量来自电压。',
        en: 'It only supplies more electrons, so more radiation. The energy of each electron comes from the voltage.'
      }
    },
    {
      claim: { de: '„Die Linien wandern, wenn man die Spannung erhöht.“', zh: '“升高电压，谱线就会移动。”', en: '"The lines move when you raise the voltage."' },
      fix: {
        de: 'Sie werden stärker, bleiben aber an ihrem Platz. Nur λmin wandert.',
        zh: '谱线变强，但位置不变。移动的只有 λmin。',
        en: 'They become stronger but stay in place. Only λmin moves.'
      }
    },
    {
      claim: { de: '„Eine Röntgenröhre ist auch ausgeschaltet noch radioaktiv.“', zh: '“X 射线管关掉以后还有放射性。”', en: '"An X-ray tube is still radioactive when switched off."' },
      fix: {
        de: 'Nein. Ohne Spannung fliegen keine schnellen Elektronen, und es entsteht keine Strahlung mehr. Atomkerne sind gar nicht verändert.',
        zh: '不对。没有电压就没有高速电子，也就不再产生射线。原子核根本没有改变。',
        en: 'No. Without voltage there are no fast electrons, and no more radiation arises. The atomic nuclei are not changed at all.'
      }
    }
  ],
  life: {
    de: 'In der Arztpraxis stellt man die Spannung nach dem Körperteil ein. Für eine Mammografie (Aufnahme der Brust) reichen etwa 28 kV, denn weiches Gewebe zeigt nur bei energiearmer Strahlung Unterschiede. Für den Brustkorb nimmt man über 100 kV. Die Anode dreht sich dort sehr schnell, damit der Elektronenstrahl nicht immer dieselbe Stelle erhitzt.\n\nDie Linien nutzt man, um Stoffe zu erkennen. Ein Handgerät beschießt eine Probe mit Röntgenstrahlung und misst, welche Linien zurückkommen. So prüfen Schrotthändler Legierungen und Museen die Farben alter Gemälde, ohne etwas abzukratzen.\n\nAm Kristall untersucht man mit der Kα-Linie des Kupfers, wie Atome angeordnet sind. Dafür braucht man genau eine Wellenlänge und kein breites Band.\n\nWilhelm Conrad Röntgen entdeckte die Strahlen 1895 in Würzburg. Er nannte sie X-Strahlen, weil er nicht wusste, was sie sind. In der nächsten Lektion geht es um den **Tunneleffekt**: Elektronen kommen durch eine Barriere, für die ihre Energie nicht reicht.',
    zh: '在诊所里，要按身体部位选择电压。乳腺检查用大约 28 kV 就够了，因为只有低能量的射线才能显出软组织的差别。拍胸片则用 100 kV 以上。那里的阳极转得很快，免得电子束总是加热同一个地方。\n\n谱线可以用来识别物质。手持仪器用 X 射线照射样品，测量返回的谱线。废品商用它检验合金，博物馆用它检查古画的颜料，而不必刮下任何东西。\n\n研究晶体中原子的排列，常用铜的 Kα 线。这需要单一的波长，而不是宽的连续谱。\n\n威廉·康拉德·伦琴 1895 年在维尔茨堡发现了这种射线。他称之为 X 射线，因为不知道那是什么。下一课讲**隧穿效应**：电子能穿过能量本来不够越过的势垒。',
    en: 'In a doctor\'s practice the voltage is set according to the part of the body. For the breast (mammography) about 28 kV is enough, because soft tissue shows differences only with low-energy radiation. For the chest more than 100 kV is used. There the anode spins very fast, so that the electron beam does not always heat the same spot.\n\nThe lines are used to identify substances. A handheld device shines X-rays on a sample and measures which lines come back. In this way scrap dealers check alloys and museums check the paints of old pictures without scraping anything off.\n\nWith the Kα line of copper people study how atoms are arranged in a crystal. For this you need exactly one wavelength and not a broad band.\n\nWilhelm Conrad Röntgen discovered the rays in Würzburg in 1895. He called them X-rays because he did not know what they were. The next lesson is about **Quantum tunnelling**: electrons get through a barrier for which their energy is not enough.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Röhre läuft mit 10 kV. Wie groß ist λmin ungefähr? (h·c/e = 1240 kV·pm)',
        zh: '一支 X 射线管的电压是 10 kV。λmin 大约是多少？（h·c/e = 1240 kV·pm）',
        en: 'A tube runs at 10 kV. How large is λmin approximately? (h·c/e = 1240 kV·pm)'
      },
      options: [{ de: '124 pm', zh: '124 pm', en: '124 pm' }, { de: '12,4 pm', zh: '12.4 pm', en: '12.4 pm' }, { de: '1240 pm', zh: '1240 pm', en: '1240 pm' }],
      answer: 0,
      explain: { de: '1240 / 10 = 124.', zh: '1240 / 10 = 124。', en: '1240 / 10 = 124.' }
    },
    {
      q: {
        de: 'Warum zeigt eine Röhre mit Molybdänanode bei 18 kV keine K-Linien?',
        zh: '为什么钼阳极的 X 射线管在 18 kV 时没有 K 线？',
        en: 'Why does a tube with a molybdenum anode show no K lines at 18 kV?'
      },
      options: [
        { de: 'Es fließt zu wenig Strom.', zh: '电流太小。', en: 'Too little current flows.' },
        {
          de: 'Die Elektronen können kein Elektron aus der K-Schale schlagen, dafür sind 20 keV nötig.',
          zh: '电子无法把 K 层的电子打出来，这需要 20 keV。',
          en: 'The electrons cannot knock an electron out of the K shell, that takes 20 keV.'
        },
        { de: 'Molybdän hat keine K-Schale.', zh: '钼没有 K 层。', en: 'Molybdenum has no K shell.' }
      ],
      answer: 1,
      explain: { de: 'Ohne Loch in der K-Schale kann kein Elektron hineinfallen.', zh: 'K 层没有空位，就没有电子能落进去。', en: 'Without a hole in the K shell no electron can fall into it.' }
    },
    {
      q: {
        de: 'Welche Aussage über Kα und Kβ desselben Elements stimmt?',
        zh: '关于同一元素的 Kα 和 Kβ，哪种说法正确？',
        en: 'Which statement about Kα and Kβ of the same element is correct?'
      },
      options: [
        { de: 'Kα hat die größere Photonenenergie.', zh: 'Kα 的光子能量更大。', en: 'Kα has the larger photon energy.' },
        { de: 'Beide haben dieselbe Wellenlänge.', zh: '两者波长相同。', en: 'Both have the same wavelength.' },
        { de: 'Kβ hat die kürzere Wellenlänge.', zh: 'Kβ 的波长更短。', en: 'Kβ has the shorter wavelength.' }
      ],
      answer: 2,
      explain: {
        de: 'Bei Kβ fällt das Elektron von weiter außen (M-Schale), es wird mehr Energie frei.',
        zh: '产生 Kβ 时电子从更外层（M 层）落下，放出更多能量。',
        en: 'For Kβ the electron falls from further out (M shell), so more energy is released.'
      }
    }
  ],
  ledger: [
    { v: 82.7, calc: () => 1239.84 / 15, note: '' },
    { v: 59, calc: () => 1239.84 / 21, note: '' },
    { v: 35.4, calc: () => 1239.84 / 35, note: '' },
    { v: 24.8, calc: () => 1239.84 / 50, note: '' },
    { v: 1240, calc: () => 1239.84, note: '' },
    { v: 19, calc: () => 1240 / 65, note: '' },
    { v: 6.6, calc: () => 1.602e-19 * 35000 * 35.4e-12 / 3e8 * 1e34, note: '' },
    { v: 17.1, calc: () => 10.2 * 41 * 41 / 1000, note: '' },
    { v: 17.4, calc: () => 1239.84 / 71.1, note: '' },
    { v: 154.2, calc: () => 154.2, note: 'Cu Kα' },
    { v: 139.2, calc: () => 139.2, note: 'Cu Kβ' },
    { v: 71.1, calc: () => 71.1, note: 'Mo Kα' },
    { v: 63.2, calc: () => 63.2, note: 'Mo Kβ' },
    { v: 20, calc: () => 20.0, note: 'Mo K edge' },
    { v: 9, calc: () => 8.98, note: 'Cu K edge' },
    { v: 124, calc: () => 1240 / 10, note: '' },
    { v: 28, calc: () => 28, note: 'mammography' },
    { v: 65, calc: () => 65, note: 'dental' }
  ]
});
