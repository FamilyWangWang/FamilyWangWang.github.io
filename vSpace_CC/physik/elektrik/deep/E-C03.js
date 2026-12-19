/* E-C03 · Wissen: Der Elektromagnet / 电磁铁 / The electromagnet */
Lab.deep({
  id: 'E-C03',
  lead: {
    de: 'Fließt Strom durch einen Draht, hat er ein [[magnetfeld]]. Wickelt man den Draht zu einer [[spule]], verstärken sich die Felder der Windungen, und ein [[eisenkern]] macht das Feld noch viel stärker. Das Ergebnis ist ein [[elektromagnet]], den man per Strom ein- und ausschalten, regeln und umpolen kann.',
    zh: '电流通过导线时，导线周围就有[[magnetfeld]]。把导线绕成[[spule]]，各匝的磁场相互加强；再插入[[eisenkern]]，磁场会强得多。这样就得到了[[elektromagnet]]：用电流就能把它接通、断开、调节强弱和改变磁极。',
    en: 'When a current flows through a wire, the wire has a [[magnetfeld]]. If the wire is wound into a [[spule]], the fields of the turns reinforce each other, and an [[eisenkern]] makes the field far stronger still. The result is an [[elektromagnet]] that you can switch on and off, adjust and reverse with the current.'
  },
  seen: {
    de: `Am Anfang war die Spule (200 Windungen, Eisenkern) bei 0 A aus: keine Pole, der Kompass zeigte nach Norden – er spürte nur das Erdmagnetfeld.

Dann hast du **+1 A** eingeschaltet. Die Spule hielt **4 Büroklammern**, und der Kompass wurde abgelenkt, denn jetzt wirkte zusätzlich das Feld der Spule. Bei **−1 A** floss der Strom andersherum, und die Pole wechselten: Der Pol am rechten Spulenende war bei +1 A ein Nordpol, bei −1 A ein Südpol. Die 4 Klammern blieben hängen.

Ohne Eisenkern (Strom an) fielen **alle Klammern ab**. Ganz unmagnetisch war die Spule nicht: Das Labor rechnet ohne Kern nur mit 0,025-mal so viel Polstärke, also 40-mal weniger. Bei 200 Windungen und 1 A sind das 0,1 Klammern – keine einzige.

Zuletzt hast du mit Kern bei 1 A die Windungszahl und bei 200 Windungen die Stromstärke verändert:

<table><tr><th>Windungen N</th><th>Strom I</th><th>N · I</th><th>Klammern</th></tr><tr><td>100</td><td>1 A</td><td>100 A</td><td>2</td></tr><tr><td>200</td><td>1 A</td><td>200 A</td><td>4</td></tr><tr><td>400</td><td>1 A</td><td>400 A</td><td>8</td></tr><tr><td>200</td><td>2 A</td><td>400 A</td><td>8</td></tr></table>

Gleiches Produkt, gleiche Klammerzahl: 400 Windungen bei 1 A und 200 Windungen bei 2 A halten beide 8 Klammern.`,
    zh: `一开始，200 匝、带铁芯的线圈是断开的（0 A）：没有磁极，指南针指向北方——它只感受到地磁场。

然后你接通了 **+1 A**。线圈吸住了 **4 个回形针**，指南针也偏转了，因为现在线圈的磁场也在起作用。调到 **−1 A** 时，电流方向相反，磁极也换了位置：线圈右端的磁极在 +1 A 时是北极，在 −1 A 时是南极。那 4 个回形针仍然挂着。

没有铁芯（电流仍然接通）时，**所有回形针都掉了下来**。线圈并非完全没有磁性，只是实验室里没有铁芯时磁极强度只按 0.025 倍计算，即弱 40 倍。200 匝、1 A 时只相当于 0.1 个回形针——也就是一个都吸不住。

最后，你在 1 A、有铁芯的条件下改变了匝数，又在 200 匝时改变了电流：

<table><tr><th>匝数 N</th><th>电流 I</th><th>N · I</th><th>回形针</th></tr><tr><td>100</td><td>1 A</td><td>100 A</td><td>2</td></tr><tr><td>200</td><td>1 A</td><td>200 A</td><td>4</td></tr><tr><td>400</td><td>1 A</td><td>400 A</td><td>8</td></tr><tr><td>200</td><td>2 A</td><td>400 A</td><td>8</td></tr></table>

乘积相同，回形针数也相同：400 匝、1 A 和 200 匝、2 A 都吸住 8 个。`,
    en: `At the start the coil with 200 turns and an iron core was switched off (0 A): there were no poles, and the compass pointed north – it only felt the Earth's magnetic field.

Then you switched on **+1 A**. The coil held **4 paper clips**, and the compass was deflected, because now the coil's field acted as well. At **−1 A** the current flowed the other way and the poles swapped: the pole at the right-hand end of the coil was a north pole at +1 A and a south pole at −1 A. The 4 clips stayed hanging.

Without the iron core (current still on) **all the clips fell off**. The coil was not completely non-magnetic, but the lab uses only 0.025 times the pole strength without a core, which is 40 times less. With 200 turns and 1 A that gives 0.1 of a clip – that is, not a single one.

Finally, at 1 A and with the core you changed the number of turns, and at 200 turns you changed the current:

<table><tr><th>turns N</th><th>current I</th><th>N · I</th><th>clips</th></tr><tr><td>100</td><td>1 A</td><td>100 A</td><td>2</td></tr><tr><td>200</td><td>1 A</td><td>200 A</td><td>4</td></tr><tr><td>400</td><td>1 A</td><td>400 A</td><td>8</td></tr><tr><td>200</td><td>2 A</td><td>400 A</td><td>8</td></tr></table>

Same product, same number of clips: 400 turns at 1 A and 200 turns at 2 A both hold 8.`
  },
  why: {
    de: `Jede bewegte Ladung erzeugt ein Magnetfeld, darum auch ein Strom in einem Draht. Ein gerader Draht hat nur ein schwaches, ringförmiges Feld. Biegt man den Draht zu einer Spule, laufen die Feldlinien aller Windungen durch das Innere in dieselbe Richtung und addieren sich. Bei sonst gleicher Spule (gleiche Länge und Bauform, gleicher Kern) ist das Feld mit doppelt so vielen Windungen bei gleichem Strom doppelt so stark; mit doppeltem Strom bei gleicher Windungszahl ebenfalls. Deshalb zählt das Produkt aus Windungszahl und Stromstärke.

Von außen sieht eine Spule mit Strom aus wie ein Stabmagnet mit Nordpol und Südpol. Welches Ende der Nordpol ist, sagt die **Rechte-Faust-Regel**: Umfasse die Spule mit der rechten Hand so, dass die Finger in Stromrichtung zeigen (von + nach −). Dann zeigt der Daumen zum Nordpol. Kehrst du den Strom um, dreht sich auch der Daumen um.

Der [[eisenkern]] besteht aus vielen winzigen Elementarmagneten. Ohne äußeres Feld liegen sie durcheinander. Das Feld der Spule richtet sie aus, und alle richten sich in dieselbe Richtung. So wird das Eisen selbst zum Magneten, und sein Feld kommt zu dem der Spule hinzu. Im Labor verstärkt der Kern das Feld auf das 40-Fache. Wie stark ein echter Kern wirkt, hängt vom Eisen ab, und der Faktor kann viel größer sein. Bei umgekehrtem Strom richtet sich das Eisen andersherum aus.

Warum fallen die Klammern beim Umpolen nicht ab? Eine Eisenklammer wird selbst magnetisiert und von beiden Polen angezogen. Entscheidend ist nur, dass **überhaupt** ein Pol da ist, also Strom fließt.`,
    zh: `每一个运动的电荷都会产生磁场，所以导线中的电流也会。笔直的导线只有微弱的磁场，磁感线围着导线绕成圈。把导线绕成线圈，各匝的磁感线在线圈内部朝同一方向穿过，相互叠加。在线圈其他条件相同（长度和形状相同、铁芯相同）时，匝数加倍，在电流相同时磁场加倍；电流加倍，在匝数相同时磁场同样加倍。所以起作用的是匝数与电流的乘积。

从外面看，通电线圈就像一根有北极和南极的条形磁铁。哪一端是北极，由**右手螺旋定则**决定：用右手握住线圈，让四指指向电流方向（从 + 到 −），拇指就指向北极。电流反向，四指就反向，拇指也跟着反向。

[[eisenkern]]由许多很小的“基本磁体”组成。没有外磁场时它们杂乱无章。线圈的磁场把它们排列起来，所有基本磁体都朝同一方向。于是铁本身变成了磁体，它的磁场叠加到线圈的磁场上。在实验室里，铁芯把磁场增强到 40 倍。真实铁芯的效果取决于铁的种类，倍数可以大得多。电流反向时，铁的排列方向也相反。

为什么调换磁极后回形针不会掉？铁做的回形针自己也会被磁化，两个磁极都能吸引它。关键只是**有没有**磁极，也就是有没有电流。`,
    en: `Every moving charge produces a magnetic field, and so does a current in a wire. A straight wire has only a weak field, which runs in rings around it. If you bend the wire into a coil, the field lines of all the turns pass through the inside in the same direction and add up. For an otherwise identical coil (same length and shape, same core), twice as many turns give twice the field at the same current; twice the current also gives twice the field at the same number of turns. That is why the product of turns and current counts.

From outside, a coil with a current looks like a bar magnet with a north pole and a south pole. Which end is the north pole is given by the **right-hand grip rule**: grip the coil with your right hand so that the fingers point along the current (from + to −). Then the thumb points to the north pole. Reverse the current, and the fingers point the other way, and so does the thumb.

The [[eisenkern]] consists of many tiny elementary magnets. Without an outside field they lie in a jumble. The coil's field lines them up, and they all point the same way. The iron itself becomes a magnet, and its field is added to the coil's. In the lab the core strengthens the field 40 times. How much a real core does depends on the iron, and the factor can be much larger. With the current reversed the iron lines up the other way round.

Why do the clips not drop when you swap the poles? An iron clip is magnetised itself and is attracted by both poles. All that matters is that there is **a** pole at all, that is, that a current flows.`
  },
  formula: {
    intro: {
      de: 'Im Labor gilt eine einfache Regel: Bei gleicher Spule und gleichem Kern ist die Stärke des Elektromagneten proportional zum Produkt aus Windungszahl N und Stromstärke I (solange das Eisen nicht „gesättigt“ ist). Die Zahl der gehaltenen Büroklammern folgt aus dieser Stärke (im Labor ist das eine Faustregel, keine Rechnung).',
      zh: '在实验室里有一条简单的规律：线圈和铁芯相同时，电磁铁的强弱与匝数 N 和电流 I 的乘积成正比（铁未达到“饱和”时）。吸住的回形针数由这个强度得出（在实验室里这是经验规则，不是严格的计算）。',
      en: 'In the lab a simple rule holds: for the same coil and core, the strength of the electromagnet is proportional to the product of the number of turns N and the current I (as long as the iron is not "saturated"). The number of paper clips held follows from this strength (in the lab it is a rule of thumb, not a calculation).'
    },
    eq: 'Stärke ∝ N · I',
    read: {
      de: 'Die Stärke ist proportional zu N mal I. Mit Eisenkern kommen im Labor 50 A Produkt auf eine Büroklammer: Klammern = N · I / 50 A (abgerundet, höchstens 12).',
      zh: '强度与 N 乘 I 成正比。在实验室里有铁芯时，每 50 A 的乘积吸住一个回形针：回形针数 = N · I / 50 A（向下取整，最多 12 个）。',
      en: 'The strength is proportional to N times I. With an iron core, in the lab 50 A of product corresponds to one paper clip: clips = N · I / 50 A (rounded down, at most 12).'
    },
    symbols: [
      ['N', { de: 'Windungszahl (ohne Einheit): wie oft der Draht um die Spule gewickelt ist', zh: '匝数（无单位）：导线绕线圈的圈数', en: 'number of turns (no unit): how often the wire is wound round the coil' }],
      ['I', { de: 'Stromstärke in Ampere (A)', zh: '电流，单位安培（A）', en: 'current in amperes (A)' }],
      ['N · I', { de: 'Produkt aus Windungszahl und Stromstärke, hier in A', zh: '匝数与电流的乘积，这里单位为 A', en: 'product of turns and current, here in A' }]
    ],
    example: {
      de: `Mit Kern bei 100 Windungen und 1 A: N · I = 100 A, also 100 A / 50 A = **2 Klammern**. Bei 400 Windungen und 1 A: 400 A / 50 A = **8 Klammern**. Bei 200 Windungen und 2 A: ebenfalls **8**.

Das Labor zeigt höchstens 12 Klammern: 400 Windungen bei 2 A ergäben 16, es bleibt bei 12.

Ohne Kern gilt zusätzlich der Faktor 0,025: Bei 200 Windungen und 1 A ist 200 A / 50 A · 0,025 = **0,1** – weniger als eine Klammer, also fällt jede ab.`,
      zh: `有铁芯、100 匝、1 A：N · I = 100 A，所以 100 A / 50 A = **2 个回形针**。400 匝、1 A：400 A / 50 A = **8 个**。200 匝、2 A：同样是 **8 个**。

实验室最多显示 12 个回形针。400 匝、2 A 按计算是 16 个，但停在 12 个。

没有铁芯时还要乘以 0.025：200 匝、1 A 时 200 A / 50 A · 0.025 = **0.1**——不到一个回形针，所以一个都吸不住。`,
      en: `With a core at 100 turns and 1 A: N · I = 100 A, so 100 A / 50 A = **2 clips**. At 400 turns and 1 A: 400 A / 50 A = **8 clips**. At 200 turns and 2 A: also **8**.

The lab shows at most 12 clips. 400 turns at 2 A would give 16 by calculation, but it stops at 12.

Without a core the factor 0.025 comes in as well: at 200 turns and 1 A, 200 A / 50 A · 0.025 = **0.1** – less than one clip, so every clip falls off.`
    },
    deeper: {
      de: 'Für eine lange Spule mit der Länge l gilt die magnetische Flussdichte B = μ₀ · N · I / l (ohne Kern); mit Kern kommt noch die relative Permeabilitätszahl μr als Faktor dazu. Auch dort steht das Produkt N · I im Zähler. Die Aussage „Stärke ∝ N · I“ gilt also für gleiche Spulenlänge und gleichen Kern, solange das Eisen nicht gesättigt ist, und sie ist deshalb mehr als nur eine Laborregel.',
      zh: '如果要精确计算电磁铁的强弱，对长度为 l 的长线圈，无铁芯时磁感应强度 B = μ₀ · N · I / l；有铁芯时还要乘以相对磁导率 μr。乘积 N · I 同样在分子上。所以“强度 ∝ N · I”在线圈长度相同时成立，它不只是实验室里的规则。',
      en: 'To calculate the strength of an electromagnet exactly, for a long coil of length l you take the magnetic flux density B = μ₀ · N · I / l (without a core); with a core the relative permeability μr comes in as a further factor. There too the product N · I is in the numerator. So "strength ∝ N · I" holds for the same coil length, and it is more than just a lab rule.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Eisenkern ist ein Dauermagnet, deshalb ist die Spule stark.“', zh: '“铁芯本身就是永磁铁，所以线圈很强。”', en: '"The iron core is a permanent magnet, that is why the coil is strong."' },
      fix: {
        de: 'Im Labor hat die Spule bei 0 A auch mit Kern keine Pole: Der Kompass zeigt nach Norden. Erst der Strom richtet das Eisen aus und macht es zum Magneten. Der Kern **verstärkt** nur das Feld der Spule, er ersetzt den Strom nicht.',
        zh: '在实验室里，0 A 时即使有铁芯，线圈也没有磁极：指南针指向北方。只有电流才会使铁排列整齐、成为磁体。铁芯只是**增强**线圈的磁场，并不能代替电流。',
        en: 'In the lab the coil has no poles at 0 A even with the core: the compass points north. Only the current lines up the iron and makes it a magnet. The core only **strengthens** the coil\'s field, it does not replace the current.'
      }
    },
    {
      claim: { de: '„Kehrt man den Strom um, ist der Magnet aus.“', zh: '“电流一反向，磁铁就没磁性了。”', en: '"Reverse the current and the magnet is off."' },
      fix: {
        de: 'Bei −1 A ist die Spule genauso stark wie bei +1 A, nur sind Nord- und Südpol vertauscht. Die 4 Klammern hingen weiter. Ausschalten heißt: Strom auf 0 A.',
        zh: '−1 A 时线圈和 +1 A 时一样强，只是北极和南极互换了。那 4 个回形针仍然挂着。要关掉磁性，得把电流调到 0 A。',
        en: 'At −1 A the coil is exactly as strong as at +1 A, only the north and south poles are swapped. The 4 clips stayed hanging. Switching off means: current to 0 A.'
      }
    },
    {
      claim: { de: '„Ohne Eisenkern ist die Spule gar kein Magnet.“', zh: '“没有铁芯，线圈就根本不是磁体。”', en: '"Without an iron core the coil is no magnet at all."' },
      fix: {
        de: 'Auch ohne Kern erzeugt Strom ein Magnetfeld, und die Spule hat zwei Pole. Im Labor ist es nur 40-mal schwächer, das reicht für keine einzige Klammer.',
        zh: '没有铁芯时电流同样产生磁场，线圈同样有两个磁极。只是在实验室里弱了 40 倍，所以连一个回形针也吸不住。',
        en: 'Even without a core the current produces a magnetic field, and the coil has two poles. In the lab it is just 40 times weaker, so it is not enough for a single clip.'
      }
    },
    {
      claim: { de: '„Mit 400 Windungen und 2 A hält der Magnet immer weiter doppelt so viele Klammern.“', zh: '“400 匝、2 A 时，吸住的回形针会一直成倍增加。”', en: '"With 400 turns and 2 A the magnet holds twice as many clips again."' },
      fix: {
        de: 'Die Stärke wächst zwar mit N · I, aber das Labor zeigt höchstens 12 Klammern: Bei 400 Windungen und 2 A rechnet man 16, sieht aber nur 12.',
        zh: '磁性强度确实还会随 N · I 增大，但实验室最多只显示 12 个回形针。400 匝、2 A 按计算是 16 个，看到的却只有 12 个。',
        en: 'The strength does keep growing with N · I, but the lab shows at most 12 clips. At 400 turns and 2 A you calculate 16 but see only 12.'
      }
    }
  ],
  life: {
    de: `**Schrottplatz:** Ein Lasthebemagnet hebt Eisenschrott an; schaltet man den Strom ab, fällt die Ladung wieder herunter.

**Haus und Technik:** In Klingel und Türöffner zieht ein Elektromagnet ein Eisenteil an, sobald Strom fließt. Viele Elektromotoren enthalten Elektromagnete, und der MRT im Krankenhaus arbeitet mit sehr starken.

**Warum Eisen?** Mit Kern braucht man für dieselbe Wirkung viel weniger Strom oder Draht.

**Wie geht es weiter?** Der Elektromagnet ist das Herzstück des Relais: Ein kleiner Strom in einer Spule zieht einen Schalter an, der einen großen Strom schaltet. Das untersuchst du in der nächsten Lektion „Das Relais: Ein kleiner Strom schaltet einen großen“.`,
    zh: `**废料场：** 起重电磁铁能吊起废铁；一断电，吊起的东西就掉下来。

**家庭和技术：** 电铃和电动门锁里，一通电，电磁铁就把一个铁件吸过来。许多电动机里有电磁铁，医院里的核磁共振用的是非常强的电磁铁。

**为什么用铁？** 有了铁芯，要达到同样的效果，只需小得多的电流，或短得多的导线。

**接下来：** 电磁铁是继电器的核心：线圈中的小电流吸动一个开关，由它接通大电流。你将在下一课“继电器：小电流控制大电流”里研究它。`,
    en: `**Scrapyard:** a lifting magnet picks up iron scrap; when the current is switched off, the load drops again.

**Home and technology:** in an electric bell and an electric door opener an electromagnet pulls an iron part towards it as soon as a current flows. Many electric motors contain electromagnets, and the MRI scanner in hospital uses very strong ones.

**Why iron?** With the core you need much less current, or much less wire, for the same effect.

**What comes next?** The electromagnet is the heart of the relay: a small current in a coil pulls a switch that switches a large current. You will study that in the next lesson, "The relay: a small current switches a large one".`
  },
  quiz: [
    {
      q: { de: 'Eine Spule mit Eisenkern hat 100 Windungen und wird mit 2 A betrieben. Wie viele Büroklammern hält sie im Labor?', zh: '带铁芯的线圈有 100 匝，通 2 A 电流。在实验室里它能吸住几个回形针？', en: 'A coil with an iron core has 100 turns and carries 2 A. How many paper clips does it hold in the lab?' },
      options: [
        { de: '4', zh: '4', en: '4' },
        { de: '2', zh: '2', en: '2' },
        { de: '8', zh: '8', en: '8' },
        { de: '0', zh: '0', en: '0' }
      ],
      answer: 0,
      explain: { de: 'N · I = 100 · 2 A = 200 A, und 200 A / 50 A = 4. Das ist dasselbe Produkt wie bei 200 Windungen und 1 A, also ebenfalls 4 Klammern.', zh: 'N · I = 100 · 2 A = 200 A，而 200 A / 50 A = 4。这与 200 匝、1 A 的乘积相同，所以同样是 4 个回形针。', en: 'N · I = 100 · 2 A = 200 A, and 200 A / 50 A = 4. That is the same product as at 200 turns and 1 A, so also 4 clips.' }
    },
    {
      q: { de: 'Eine Spule mit 400 Windungen und 2 A hat keinen Eisenkern. Wie viele Klammern hält sie im Labor?', zh: '一个 400 匝、通 2 A 的线圈没有铁芯。在实验室里它能吸住几个回形针？', en: 'A coil with 400 turns and 2 A has no iron core. How many clips does it hold in the lab?' },
      options: [
        { de: 'Keine, denn 400 A / 50 A · 0,025 = 0,4 ist weniger als eine Klammer.', zh: '一个也没有，因为 400 A / 50 A · 0.025 = 0.4，不到一个回形针。', en: 'None, because 400 A / 50 A · 0.025 = 0.4 is less than one clip.' },
        { de: '8, weil der Kern keine Rolle spielt.', zh: '8 个，因为铁芯没有影响。', en: '8, because the core does not matter.' },
        { de: '16, weil 2 A doppelt so viel sind wie 1 A.', zh: '16 个，因为 2 A 是 1 A 的两倍。', en: '16, because 2 A is twice 1 A.' },
        { de: '12, weil das der größte Wert ist.', zh: '12 个，因为这是最大值。', en: '12, because that is the maximum.' }
      ],
      answer: 0,
      explain: { de: 'Ohne Kern ist die Stärke im Labor nur 0,025-mal so groß wie mit Kern. Mit Kern wären es 16, gezeigt würden 12, aber ohne Kern bleibt 0,4. Das ist weniger als eine Klammer.', zh: '没有铁芯时，实验室里的强度只有有铁芯时的 0.025 倍。有铁芯会是 16（显示 12 个），没有铁芯只有 0.4，不到一个回形针。', en: 'Without a core the strength in the lab is only 0.025 times that with a core. With a core it would be 16 (shown as 12), without one it is 0.4, less than one clip.' }
    },
    {
      q: { de: 'Bei 200 Windungen, Eisenkern und 1 A hält die Spule 4 Klammern. Der Strom wird auf −1 A umgepolt. Was zeigt das Labor jetzt?', zh: '200 匝、有铁芯、1 A 时线圈吸住 4 个回形针。把电流改为 −1 A。现在实验室显示什么？', en: 'With 200 turns, an iron core and 1 A the coil holds 4 clips. The current is reversed to −1 A. What does the lab show now?' },
      options: [
        { de: 'Die Pole sind vertauscht, und es hängen weiter 4 Klammern.', zh: '磁极互换，仍然挂着 4 个回形针。', en: 'The poles are swapped and 4 clips still hang there.' },
        { de: 'Die Pole bleiben, und es hängen 0 Klammern.', zh: '磁极不变，回形针 0 个。', en: 'The poles stay and 0 clips hang there.' },
        { de: 'Die Pole sind vertauscht, und es hängen 0 Klammern.', zh: '磁极互换，回形针 0 个。', en: 'The poles are swapped and 0 clips hang there.' },
        { de: 'Die Pole bleiben, und es hängen 8 Klammern.', zh: '磁极不变，回形针 8 个。', en: 'The poles stay and 8 clips hang there.' }
      ],
      answer: 0,
      explain: { de: 'Das Vorzeichen des Stroms legt fest, welches Ende Nord- und welches Südpol ist. Die Stärke hängt nur vom Betrag von N · I ab, und der ist gleich: 200 A, also 4 Klammern.', zh: '电流的正负号决定哪一端是北极、哪一端是南极。强弱只取决于 N · I 的绝对值，它不变，仍是 200 A，所以还是 4 个回形针。', en: 'The sign of the current decides which end is the north pole and which the south pole. The strength depends only on the size of N · I, and that is the same: 200 A, so 4 clips.' }
    }
  ],
  ledger: [
    { v: 200, calc: () => 200, note: 'turns of the starting coil' },
    { v: 4, calc: () => Math.floor(200 * 1 / 200 * 4), note: 'clips at 200 turns, 1 A, core' },
    { v: 0.025, calc: () => 0.025, note: 'pole-strength factor without core' },
    { v: 40, calc: () => 1 / 0.025, note: 'core gain' },
    { v: 0.1, calc: () => 200 * 1 / 50 * 0.025, note: 'clips without core, 200 turns 1 A' },
    { v: 2, calc: () => Math.floor(100 * 1 / 200 * 4), note: 'clips at 100 turns, 1 A, core' },
    { v: 8, calc: () => Math.floor(400 * 1 / 200 * 4), note: 'clips at 400 turns, 1 A, core' },
    { v: 100, calc: () => 100 * 1, note: 'N*I of 100 turns, 1 A' },
    { v: 400, calc: () => 400 * 1, note: 'N*I of 400 turns, 1 A' },
    { v: 50, calc: () => 200 / 4, note: 'A of N*I per clip' },
    { v: 200, calc: () => 100 * 2, note: 'N*I of 100 turns, 2 A (= 200 turns, 1 A)' },
    { v: 12, calc: () => 12, note: 'maximum clips shown' },
    { v: 16, calc: () => 400 * 2 / 200 * 4, note: 'computed clips at 400 turns, 2 A' },
    { v: 0.4, calc: () => 400 * 2 / 50 * 0.025, note: 'clips without core, 400 turns 2 A' }
  ]
});
