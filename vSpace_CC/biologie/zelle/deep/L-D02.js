/* L-D02 · Wissen: ATP-Synthase */
Lab.deep({
  id: 'L-D02',
  lead: {
    de: 'Die ATP-Synthase ist ein echter Motor aus Eiweiß. Ein Strom von Protonen dreht ihren Rotor, und bei jeder Umdrehung entstehen drei Moleküle [[atp]]. Fehlt der Antrieb, läuft sie rückwärts.',
    zh: 'ATP 合酶是一台由蛋白质构成的真正的马达。质子流推动转子，每转一圈生成三个[[atp]]分子。没有推动力时，它会反转。',
    en: 'ATP synthase is a real motor made of protein. A stream of protons turns its rotor, and every turn makes three molecules of [[atp]]. If the drive is missing, it runs backwards.'
  },
  seen: {
    de: '<table><tr><th>Rotor</th><th>kommt vor bei</th><th>Protonen pro ATP</th><th>ATP aus 280 H⁺</th><th>nötiger Antrieb</th></tr><tr><td>8</td><td>Mensch, Rind</td><td>2,7</td><td>105</td><td>171 mV</td></tr><tr><td>10</td><td>Hefe</td><td>3,3</td><td>84</td><td>137 mV</td></tr><tr><td>14</td><td>Spinat (Chloroplast)</td><td>4,7</td><td>60</td><td>98 mV</td></tr></table>\n\nDas Modell rechnet mit 44 kJ für 1 mol ATP. In der Zelle hängt dieser Wert davon ab, wie viel ATP, ADP und Phosphat gerade vorhanden ist. Gezeigt wird der Motor stark verlangsamt. In Wirklichkeit dreht er sich rund 100-mal pro Sekunde.',
    zh: '<table><tr><th>转子</th><th>存在于</th><th>每个 ATP 的质子数</th><th>280 个 H⁺ 生成的 ATP</th><th>所需推动力</th></tr><tr><td>8</td><td>人、牛</td><td>2.7</td><td>105</td><td>171 mV</td></tr><tr><td>10</td><td>酵母</td><td>3.3</td><td>84</td><td>137 mV</td></tr><tr><td>14</td><td>菠菜（叶绿体）</td><td>4.7</td><td>60</td><td>98 mV</td></tr></table>\n\n模型按生成 1 mol ATP 需要 44 kJ 计算。在细胞里，这个数值取决于当时有多少 ATP、ADP 和磷酸。模型中的马达放慢了很多，实际上每秒约转 100 圈。',
    en: '<table><tr><th>rotor</th><th>found in</th><th>protons per ATP</th><th>ATP from 280 H⁺</th><th>drive needed</th></tr><tr><td>8</td><td>human, cattle</td><td>2.7</td><td>105</td><td>171 mV</td></tr><tr><td>10</td><td>yeast</td><td>3.3</td><td>84</td><td>137 mV</td></tr><tr><td>14</td><td>spinach (chloroplast)</td><td>4.7</td><td>60</td><td>98 mV</td></tr></table>\n\nThe model uses 44 kJ for 1 mol of ATP. In the cell this value depends on how much ATP, ADP and phosphate is present at the moment. The motor is shown strongly slowed down. In reality it turns about 100 times per second.'
  },
  why: {
    de: '**Woraus besteht der Antrieb?** Zwei Dinge wirken zusammen. Außen ist die Konzentration der Protonen höher, der pH-Wert also niedriger. Zugleich ist die Innenseite elektrisch negativ und zieht die positiven Protonen an. Beides rechnet man in eine gemeinsame Spannung um, die protonenmotorische Kraft. In Mitochondrien stammt sie vor allem von der elektrischen Spannung. In Chloroplasten zählt fast nur der pH-Unterschied.\n\n**Wie dreht ein Proton den Rotor?** Der feste violette Teil in der Membran hat zwei halbe Kanäle, die nicht miteinander verbunden sind. Durch den ersten gelangt ein Proton zu einer Untereinheit und lagert sich an. Nun kann diese in die ölige Membran hineindrehen. Erst nach fast einer ganzen Runde erreicht sie den zweiten Halbkanal und gibt das Proton nach oben ab. Ein Zurück gibt es kaum, solange von unten immer neue nachdrängen.\n\n**Wie wird aus Drehung ATP?** Der Stab in der Mitte ist nicht rund, sondern hat eine Nase. Beim Drehen drückt er nacheinander auf die drei Werkplätze im Kopf. Jeder durchläuft dabei drei Formen: Er nimmt ADP und Phosphat locker auf, presst sie zu ATP zusammen und öffnet sich dann, um das fertige ATP freizugeben. Überraschend ist, dass die meiste Energie nicht für das Verbinden nötig ist, sondern für das **Loslassen**.\n\n**Woher weiß man, dass er sich wirklich dreht?** 1997 klebten japanische Forscher einen leuchtenden Faden an den Rotor und gaben ATP dazu. Unter dem Mikroskop drehte sich der Faden im Kreis, in Schritten von 120°. Das war der Rückwärtsgang des Motors, sichtbar gemacht an einem einzelnen Molekül.\n\n**Ist der Rückwärtsgang nicht gefährlich?** Bei Sauerstoffmangel bricht das Gefälle zusammen, und die Motoren könnten das restliche ATP der Zelle vernichten. In Mitochondrien verhindert das ein kleines Hemmprotein, das sich in den Kopf klemmt. Manche Bakterien nutzen den Rückwärtsgang absichtlich. Sie erzeugen mit ATP ein Gefälle, das sie für andere Aufgaben brauchen.\n\n**Warum haben nicht alle den sparsamsten Rotor?** Ein kleiner Rotor verlangt ein hohes Gefälle. Lebt eine Zelle unter Bedingungen, bei denen das nicht erreichbar ist, dann ist ein großer Rotor besser: weniger ATP pro Proton, aber es läuft zuverlässig.\n\n**Wer hatte die Idee mit dem Gefälle?** Peter Mitchell schlug sie 1961 vor. Die meisten Fachleute suchten damals nach einem energiereichen Zwischenstoff und lehnten seine Idee ab. Niemand fand diesen Stoff. Nach und nach sprachen alle Versuche für Mitchell, und 1978 bekam er den Nobelpreis. Paul Boyer und John Walker wurden 1997 für die Aufklärung des Motors selbst geehrt.\n\n**Wie gut ist der Wirkungsgrad?** Sehr gut. Liegt der Antrieb nur knapp über dem nötigen Wert, geht fast nichts als Wärme verloren. Dafür läuft der Motor dann langsam. Bei höherem Antrieb wird er schneller, verschwendet aber mehr.',
    zh: '**推动力由什么构成？** 有两个因素共同作用。外侧质子浓度更高，pH 更低。同时，内侧带负电，会吸引带正电的质子。把两者换算成同一个电压，就叫质子动力势。在线粒体里主要来自电压，在叶绿体里几乎全靠 pH 差。\n\n**质子怎样推动转子？** 膜中固定的紫色部分有两个不相通的半通道。质子从第一个半通道到达一个亚基并结合上去。这时该亚基才能转进油性的膜里。几乎转完一整圈后，它才到达第二个半通道，把质子释放到上面。只要下面不断有新的质子挤进来，就几乎不会倒退。\n\n**旋转怎样变成 ATP？** 中间的轴不是圆的，上面有一个凸起。旋转时，它依次压向头部的三个工位。每个工位都经历三种形态：松松地结合 ADP 和磷酸，把它们压合成 ATP，然后张开，释放做好的 ATP。令人惊讶的是，大部分能量不是用在连接上，而是用在**释放**上。\n\n**怎么知道它真的在转？** 1997 年，日本研究者把一根发光的细丝粘在转子上，再加入 ATP。显微镜下，细丝转起圈来，每步 120°。这是马达的反转，而且是在单个分子上看到的。\n\n**反转不危险吗？** 缺氧时梯度消失，马达可能把细胞剩下的 ATP 消耗掉。线粒体里有一种小小的抑制蛋白，会卡进头部，阻止这种情况。有些细菌则有意利用反转：用 ATP 制造梯度，再用于其他任务。\n\n**为什么不是所有生物都用最省质子的转子？** 小转子要求很高的梯度。如果细胞的生活条件达不到，大转子就更好：每个质子得到的 ATP 少一些，但运转可靠。\n\n**梯度这个想法是谁提出的？** 1961 年由彼得·米切尔提出。当时大多数专家在寻找一种高能中间物质，不接受他的想法。这种物质谁也没找到。渐渐地，所有实验都支持米切尔，1978 年他获得诺贝尔奖。保罗·博耶和约翰·沃克则因阐明这台马达本身，于 1997 年获奖。\n\n**效率有多高？** 非常高。推动力只比所需数值高一点时，几乎没有能量变成热而损失，但马达转得慢。推动力更大时转得更快，浪费也更多。',
    en: '**What does the drive consist of?** Two things act together. Outside the concentration of protons is higher, so the pH is lower. At the same time the inside is electrically negative and attracts the positive protons. Both are converted into one common voltage, the proton-motive force. In mitochondria it comes mainly from the electric voltage. In chloroplasts almost only the pH difference counts.\n\n**How does a proton turn the rotor?** The fixed violet part in the membrane has two half channels that are not connected. Through the first a proton reaches a subunit and attaches. Now this subunit can turn into the oily membrane. Only after almost a full turn does it reach the second half channel and release the proton at the top. There is hardly a way back as long as new ones keep pushing from below.\n\n**How does turning become ATP?** The rod in the middle is not round but has a bump. As it turns, it presses on the three workplaces in the head one after the other. Each goes through three shapes: it takes up ADP and phosphate loosely, presses them together into ATP and then opens to release the finished ATP. Surprisingly, most of the energy is needed not for joining but for **letting go**.\n\n**How do we know that it really turns?** In 1997 Japanese researchers stuck a glowing thread to the rotor and added ATP. Under the microscope the thread turned in circles, in steps of 120°. This was the motor’s reverse gear, made visible on a single molecule.\n\n**Is the reverse gear not dangerous?** When oxygen is lacking, the gradient breaks down, and the motors could destroy the cell’s remaining ATP. In mitochondria this is prevented by a small inhibitor protein that wedges itself into the head. Some bacteria use the reverse gear on purpose. With ATP they create a gradient that they need for other tasks.\n\n**Why do not all have the most economical rotor?** A small rotor demands a high gradient. If a cell lives under conditions where this cannot be reached, a large rotor is better: less ATP per proton, but it runs reliably.\n\n**Who had the idea of the gradient?** Peter Mitchell proposed it in 1961. Most experts at that time were looking for an energy-rich intermediate substance and rejected his idea. Nobody found this substance. Little by little all experiments spoke for Mitchell, and in 1978 he received the Nobel Prize. Paul Boyer and John Walker were honoured in 1997 for explaining the motor itself.\n\n**How good is the efficiency?** Very good. If the drive is only just above the value needed, almost nothing is lost as heat. But then the motor runs slowly. With a higher drive it gets faster but wastes more.'
  },
  formula: {
    intro: { de: 'Welcher Antrieb reicht für die Herstellung von ATP?', zh: '多大的推动力足以制造 ATP？', en: 'Which drive is enough for making ATP?' },
    eq: { de: '(c / 3) · F · Δp ≥ ΔG', zh: '(c / 3) · F · Δp ≥ ΔG', en: '(c / 3) · F · Δp ≥ ΔG' },
    read: {
      de: 'Die Protonen für ein ATP müssen mindestens die Energie liefern, die das ATP kostet.',
      zh: '生成一个 ATP 所用的质子提供的能量，至少要等于 ATP 需要的能量。',
      en: 'The protons for one ATP must supply at least the energy that the ATP costs.'
    },
    symbols: [
      ['c', { de: 'Untereinheiten im Rotor', zh: '转子的亚基数', en: 'subunits in the rotor' }],
      ['F', { de: 'Faraday-Konstante, 96 485 C/mol', zh: '法拉第常数，96 485 C/mol', en: 'Faraday constant, 96 485 C/mol' }],
      ['Δp', { de: 'Antrieb in Volt', zh: '推动力，单位伏', en: 'drive in volts' }],
      ['ΔG', { de: 'Energie für 1 mol ATP, hier 44 000 J', zh: '生成 1 mol ATP 的能量，这里是 44 000 J', en: 'energy for 1 mol of ATP, here 44 000 J' }]
    ],
    example: {
      de: 'Rotor mit 8 Untereinheiten:\n\n1. 8 : 3 ≈ 2,67 Protonen pro ATP\n\n2. Δp = 44 000 : (2,67 · 96 485) ≈ 0,171 V\n\nAlso 171 mV. Gesunde Mitochondrien erreichen meist 150 bis 200 mV.',
      zh: '8 个亚基的转子：\n\n1. 8 ÷ 3 ≈ 2.67 个质子生成一个 ATP\n\n2. Δp = 44 000 ÷ (2.67 · 96 485) ≈ 0.171 V\n\n也就是 171 mV。健康的线粒体通常能达到 150 到 200 mV。',
      en: 'Rotor with 8 subunits:\n\n1. 8 ÷ 3 ≈ 2.67 protons per ATP\n\n2. Δp = 44 000 ÷ (2.67 · 96 485) ≈ 0.171 V\n\nSo 171 mV. Healthy mitochondria usually reach 150 to 200 mV.'
    }
  },
  mistakes: [
    {
      claim: { de: '„ATP ist ein Energiespeicher für später.“', zh: '“ATP 是留着以后用的能量储备。”', en: '"ATP is an energy store for later."' },
      fix: {
        de: 'Der Vorrat reicht nur für Sekunden. ATP wird ständig verbraucht und neu gebaut. Gespeichert wird Energie in Fett und Glykogen.',
        zh: '储备只够用几秒钟。ATP 不断被消耗又重新生成。储存能量的是脂肪和糖原。',
        en: 'The stock lasts only for seconds. ATP is constantly used up and rebuilt. Energy is stored in fat and glycogen.'
      }
    },
    {
      claim: { de: '„Die Protonen werden im Motor verbraucht.“', zh: '“质子在马达里被用掉了。”', en: '"The protons are used up in the motor."' },
      fix: {
        de: 'Sie wandern nur auf die andere Seite, so wie Wasser durch ein Mühlrad. Die Atmungskette pumpt sie wieder zurück.',
        zh: '它们只是到了另一侧，就像水流过水车。呼吸链会再把它们泵回去。',
        en: 'They only move to the other side, like water through a mill wheel. The respiratory chain pumps them back again.'
      }
    },
    {
      claim: { de: '„Sauerstoff wird in ATP eingebaut.“', zh: '“氧气被装进了 ATP。”', en: '"Oxygen is built into ATP."' },
      fix: {
        de: 'Er nimmt am Ende der Atmungskette Elektronen auf und wird zu Wasser. Ohne ihn stehen die Pumpen still.',
        zh: '它在呼吸链末端接受电子，变成水。没有它，质子泵就会停下。',
        en: 'At the end of the respiratory chain it takes up electrons and becomes water. Without it the pumps stand still.'
      }
    }
  ],
  life: {
    de: '**Wärme statt ATP.** Babys und Tiere im Winterschlaf haben braunes Fett. Dort öffnet ein Eiweiß einen Weg für die Protonen am Motor vorbei. Die Energie wird direkt zu Wärme, ganz ohne Zittern.\n\n**Eine gefährliche Schlankheitspille.** In den 1930er-Jahren nahmen Menschen Dinitrophenol, um abzunehmen. Es macht die Membran für Protonen durchlässig. Der Körper verbrennt dann Fett und überhitzt. Mehrere Menschen starben daran, das Mittel ist verboten.\n\n**Blausäure** blockiert die Atmungskette. Die Pumpen bleiben stehen, das Gefälle verschwindet und mit ihm das ATP. Deshalb wirkt sie in Minuten tödlich.\n\n**Dein Umsatz.** Im Körper sind nur etwa 50 bis 100 g ATP. Jedes Molekül wird täglich viele Hundert Mal neu aufgebaut.',
    zh: '**产热而不产 ATP。** 婴儿和冬眠的动物有棕色脂肪。那里的一种蛋白质为质子打开一条绕过马达的路，能量直接变成热，不用发抖。\n\n**危险的减肥药。** 20 世纪 30 年代，有人服用二硝基苯酚减肥。它使膜能让质子通过，身体就拼命燃烧脂肪，并且过热。有多人因此死亡，这种药已被禁止。\n\n**氰化氢**会阻断呼吸链。质子泵停下，梯度消失，ATP 也没有了。所以它几分钟内就能致命。\n\n**你的周转量。** 体内只有约 50 到 100 g ATP。每个分子每天要重新生成好几百次。',
    en: '**Heat instead of ATP.** Babies and hibernating animals have brown fat. There a protein opens a way for the protons past the motor. The energy turns directly into heat, without any shivering.\n\n**A dangerous slimming pill.** In the 1930s people took dinitrophenol to lose weight. It makes the membrane leaky for protons. The body then burns fat and overheats. Several people died of it, and the substance is banned.\n\n**Hydrogen cyanide** blocks the respiratory chain. The pumps stop, the gradient disappears and with it the ATP. That is why it kills within minutes.\n\n**Your turnover.** The body contains only about 50 to 100 g of ATP. Every molecule is rebuilt many hundreds of times a day.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Rotor mit 12 Untereinheiten dreht sich 100-mal pro Sekunde. Wie viele ATP baut der Motor pro Sekunde?',
        zh: '一个有 12 个亚基的转子每秒转 100 圈。这台马达每秒制造多少个 ATP？',
        en: 'A rotor with 12 subunits turns 100 times per second. How many ATP does the motor build per second?'
      },
      options: [{ de: '300', zh: '300', en: '300' }, { de: '1200', zh: '1200', en: '1200' }, { de: '400', zh: '400', en: '400' }],
      answer: 0,
      explain: { de: '3 pro Umdrehung, unabhängig von der Größe des Rotors.', zh: '每圈 3 个，与转子的大小无关。', en: '3 per turn, regardless of the size of the rotor.' }
    },
    {
      q: { de: 'Warum braucht ein größerer Rotor weniger Antrieb?', zh: '为什么较大的转子需要的推动力较小？', en: 'Why does a larger rotor need less drive?' },
      options: [
        { de: 'Weil er leichter ist.', zh: '因为它更轻。', en: 'Because it is lighter.' },
        { de: 'Weil er mehr ATP pro Umdrehung baut.', zh: '因为它每圈制造更多 ATP。', en: 'Because it builds more ATP per turn.' },
        { de: 'Weil sich mehr Protonen die Energie für ein ATP teilen.', zh: '因为有更多质子分担一个 ATP 的能量。', en: 'Because more protons share the energy for one ATP.' }
      ],
      answer: 2,
      explain: { de: 'Mehr Träger, also weniger Last für jeden.', zh: '搬的人多了，每个人的负担就小了。', en: 'More carriers, so less load for each.' }
    },
    {
      q: {
        de: 'Man legt Chloroplasten im Dunkeln erst in saures Wasser und dann plötzlich in basisches. Warum entsteht kurz ATP?',
        zh: '在黑暗中，先把叶绿体放进酸性水里，再突然放进碱性水里。为什么会短暂地生成 ATP？',
        en: 'In the dark, chloroplasts are first put into acidic water and then suddenly into alkaline water. Why is ATP made for a short time?'
      },
      options: [
        { de: 'Weil die Säure Licht erzeugt.', zh: '因为酸会发光。', en: 'Because the acid produces light.' },
        {
          de: 'Weil innen noch viele Protonen sind und außen wenige: Das Gefälle allein treibt den Motor.',
          zh: '因为内部仍有许多质子，外部很少：单靠梯度就能推动马达。',
          en: 'Because there are still many protons inside and few outside: the gradient alone drives the motor.'
        },
        { de: 'Weil Lauge Energie an ADP abgibt.', zh: '因为碱把能量给了 ADP。', en: 'Because alkali gives energy to ADP.' }
      ],
      answer: 1,
      explain: {
        de: 'Dieser Versuch von 1966 war ein wichtiger Beleg dafür, dass ein Protonengefälle genügt.',
        zh: '1966 年的这个实验是重要的证据，说明有质子梯度就够了。',
        en: 'This experiment of 1966 was important evidence that a proton gradient is enough.'
      }
    }
  ],
  ledger: [
    { v: 105, calc: () => 280 / 8 * 3, note: 'ATP' },
    { v: 84, calc: () => 280 / 10 * 3, note: 'ATP' },
    { v: 60, calc: () => 280 / 14 * 3, note: 'ATP' },
    { v: 35, calc: () => 280 / 8, note: '' },
    { v: 171, calc: () => 44000 / (8 / 3 * 96.485), note: 'mV' },
    { v: 137, calc: () => 44000 / (10 / 3 * 96.485), note: 'mV' },
    { v: 98, calc: () => 44000 / (14 / 3 * 96.485), note: 'mV' },
    { v: 2.67, calc: () => 8 / 3, note: '' },
    { v: 2.7, calc: () => 8 / 3, note: '' },
    { v: 3.3, calc: () => 10 / 3, note: '' },
    { v: 4.7, calc: () => 14 / 3, note: '' },
    { v: 0.171, calc: () => 44000 / (8 / 3 * 96485), note: 'V' },
    { v: 300, calc: () => 300, note: '' }
  ]
});
