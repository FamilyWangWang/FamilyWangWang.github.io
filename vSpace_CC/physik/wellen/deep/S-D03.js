/* S-D03 · Wissen: Überlagerung und stehende Wellen / 波的叠加与驻波 / Superposition and standing waves */
Lab.deep({
  id: 'S-D03',
  lead: {
    de: 'Treffen zwei Wellen aufeinander, addieren sich ihre Auslenkungen ([[superposition|Superposition]]). Läuft eine Welle gegen ihre eigene Reflexion, kann eine [[stehende_welle|stehende Welle]] entstehen: Manche Stellen ruhen fast, andere schwingen kräftig. Richtig kräftig wird sie auf einem an beiden Enden gehaltenen Seil nur bei ganz bestimmten Frequenzen.',
    zh: '两列波相遇时，它们的位移相加（[[superposition|叠加]]）。一列波与它自己的反射波相向传播时，可以形成[[stehende_welle]]：有些地方几乎不动，另一些地方剧烈振动。在两端被固定或夹住的绳子上，只有某些特定的频率才能让它变得很强。',
    en: 'When two waves meet, their displacements add up ([[superposition]]). When a wave runs against its own reflection, a [[stehende_welle]] can form: some places are almost at rest, others swing strongly. On a cord held at both ends it only becomes really strong at very particular frequencies.'
  },
  seen: {
    de: `Ein 3 m langes Gummiseil war rechts fest eingespannt, links bewegte der Erreger das Ende um 1 cm auf und ab. Die Wellengeschwindigkeit war c = 6 m/s.

Bei f = 1 Hz hast du den Erreger eingeschaltet und die hinlaufende Welle (orange) und die reflektierte (grün) beobachtet. Beide wandern, in entgegengesetzte Richtungen. Ihre Summe, das blaue Seil, wandert nicht: Es schwingt an Ort und Stelle. Am festen Ende steht es immer still.

Dann hast du die Erregerfrequenz verändert und Messwerte eingetragen. Deine Tabelle könnte so aussehen:

<table><tr><th>f</th><th>größter Ausschlag</th><th>λ</th><th>λ / 2</th></tr><tr><td>1,0 Hz</td><td>25,1 cm</td><td>6,00 m</td><td>3,00 m</td></tr><tr><td>1,5 Hz</td><td>1,0 cm</td><td>4,00 m</td><td>2,00 m</td></tr><tr><td>2,0 Hz</td><td>25,1 cm</td><td>3,00 m</td><td>1,50 m</td></tr><tr><td>3,0 Hz</td><td>25,1 cm</td><td>2,00 m</td><td>1,00 m</td></tr></table>

Bei 1 Hz, 2 Hz und 3 Hz schwingt das Seil rund 25-mal so weit wie der Erreger, bei 1,5 Hz kaum mehr als er. Bei 3 Hz konntest du zwischen den Enden zwei fast ruhende Stellen erkennen, bei 1 m und bei 2 m.`,
    zh: `一根 3 m 长的橡皮绳右端固定，左端由激振器带动上下振动，振幅 1 cm。波速 c = 6 m/s。

在 f = 1 Hz 时，你开动激振器，观察了入射波（橙色）和反射波（绿色）。两列波都在移动，方向相反。它们的和，也就是蓝色的绳子，却不移动：它在原地振动。固定端始终不动。

然后你改变驱动频率，记录了数据。你的表格大概是这样的：

<table><tr><th>f</th><th>最大振幅</th><th>λ</th><th>λ / 2</th></tr><tr><td>1.0 Hz</td><td>25.1 cm</td><td>6.00 m</td><td>3.00 m</td></tr><tr><td>1.5 Hz</td><td>1.0 cm</td><td>4.00 m</td><td>2.00 m</td></tr><tr><td>2.0 Hz</td><td>25.1 cm</td><td>3.00 m</td><td>1.50 m</td></tr><tr><td>3.0 Hz</td><td>25.1 cm</td><td>2.00 m</td><td>1.00 m</td></tr></table>

在 1 Hz、2 Hz 和 3 Hz 时，绳子的振幅大约是激振器的 25 倍；在 1.5 Hz 时几乎不比激振器大。在 3 Hz 时，你可以看到两端之间有两个几乎不动的点，分别在 1 m 和 2 m 处。`,
    en: `A rubber cord 3 m long was clamped at the right end; on the left the driver moved the end up and down by 1 cm. The wave speed was c = 6 m/s.

At f = 1 Hz you started the driver and watched the outgoing wave (orange) and the reflected one (green). Both travel, in opposite directions. Their sum, the blue cord, does not travel: it oscillates in place. At the fixed end it never moves.

Then you varied the driving frequency and recorded values. Your table could look like this:

<table><tr><th>f</th><th>largest amplitude</th><th>λ</th><th>λ / 2</th></tr><tr><td>1.0 Hz</td><td>25.1 cm</td><td>6.00 m</td><td>3.00 m</td></tr><tr><td>1.5 Hz</td><td>1.0 cm</td><td>4.00 m</td><td>2.00 m</td></tr><tr><td>2.0 Hz</td><td>25.1 cm</td><td>3.00 m</td><td>1.50 m</td></tr><tr><td>3.0 Hz</td><td>25.1 cm</td><td>2.00 m</td><td>1.00 m</td></tr></table>

At 1 Hz, 2 Hz and 3 Hz the cord swings about 25 times as far as the driver, at 1.5 Hz hardly more than the driver. At 3 Hz you could see two almost resting points between the ends, at 1 m and at 2 m.`
  },
  why: {
    de: `**Überlagerung:** Jede Stelle des Seils kann nur eine Auslenkung haben. Kommen zwei Wellen gleichzeitig vorbei, ist sie die Summe beider, mit Vorzeichen. Zwei Berge ergeben einen höheren Berg, Berg und gleich großes Tal heben sich auf. Danach läuft jede Welle unverändert weiter.

**Reflexion:** Am festen Ende kann sich das Seil nicht bewegen. Die reflektierte Welle muss dort die ankommende genau aufheben: Ein Berg kommt als Tal zurück.

**Stehende Welle:** Zwei gleiche Wellen laufen aneinander vorbei. An manchen Stellen treffen sie immer mit entgegengesetzter Auslenkung ein: Dort liegt ein [[schwingungsknoten|Schwingungsknoten]]. Eine Viertelwellenlänge daneben treffen sie immer gleichsinnig ein: Dort liegt ein [[schwingungsbauch|Schwingungsbauch]]. Knoten und Bäuche bleiben an ihrem Platz.

**Warum nur bestimmte Frequenzen?** Denk an eine Schaukel: Schubst du immer im richtigen Takt, wird der Schwung größer und größer. Die Welle braucht für den Weg hin und zurück (6 m) genau 1 s. Bei 1 Hz, 2 Hz oder 3 Hz passen in diese Zeit eine, zwei oder drei ganze Schwingungen. Am linken Ende wird die zurückgekehrte Welle ein zweites Mal reflektiert (der Erreger bewegt sich ja kaum), und aus dem Tal wird wieder ein Berg. Sie läuft dann im Gleichtakt mit der neu erzeugten, und alles verstärkt sich. Bei 1,5 Hz sind es anderthalb Schwingungen: Die alte Welle kommt im Gegentakt an und schwächt die neue. Diese starke Antwort bei passender Frequenz heißt [[resonanz|Resonanz]].

Unendlich groß wird der Ausschlag nicht, weil das Seil ständig etwas Energie verliert. Deshalb heben sich auch an den Knoten zwischen den Enden die Wellen nicht ganz auf: Die reflektierte ist ein wenig schwächer als die ankommende.`,
    zh: `**叠加：** 绳子上的每一点只能有一个位移。两列波同时经过时，这个位移就是两者之和（带正负号）。两个波峰叠成更高的波峰，波峰和同样大小的波谷相互抵消。之后每列波照原样继续传播。

**反射：** 固定端的绳子不能运动。反射波必须在那里正好抵消入射波：波峰返回时变成波谷。

**驻波：** 两列相同的波迎面穿过。在某些地方，它们到达时位移总是相反：那里是[[schwingungsknoten]]。再过去四分之一波长，它们到达时位移总是同向：那里是[[schwingungsbauch]]。波节和波腹的位置固定不动。

**为什么只有某些频率？** 想想秋千：每次都按正确的节拍推，它就越荡越高。波在绳上走一个来回（6 m）正好需要 1 s。在 1 Hz、2 Hz 或 3 Hz 时，这段时间里正好完成一次、两次或三次完整的振动。返回的波在左端（激振器几乎不动）再反射一次，波谷又变回波峰。于是它与新产生的波步调一致，于是越来越强。在 1.5 Hz 时是一次半振动：旧波返回时步调相反，削弱了新波。这种在合适频率下的强烈响应叫做[[resonanz]]。

振幅不会无限增大，因为绳子不断损失一些能量。也正因如此，两端之间波节处的两列波不能完全抵消：反射波比入射波稍弱一点。`,
    en: `**Superposition:** each point of the cord can only have one displacement. If two waves pass at the same time, it is the sum of both, with signs. Two crests give a higher crest, a crest and an equally large trough cancel. Afterwards each wave travels on unchanged.

**Reflection:** at the fixed end the cord cannot move. The reflected wave has to cancel the arriving one exactly there: a crest comes back as a trough.

**Standing wave:** two equal waves run past each other. At some places they always arrive with opposite displacement: there is a [[schwingungsknoten]]. A quarter wavelength further on they always arrive in the same direction: there is a [[schwingungsbauch]]. Nodes and antinodes stay where they are.

**Why only certain frequencies?** Think of a swing: if you always push in the right rhythm, it swings higher and higher. The wave needs exactly 1 s for the way there and back (6 m). At 1 Hz, 2 Hz or 3 Hz, one, two or three whole vibrations fit into this time. At the left end the returning wave is reflected a second time (the driver hardly moves), and the trough becomes a crest again. It is then in step with the newly made one, and everything builds up. At 1.5 Hz there are one and a half vibrations: the old wave arrives out of step and weakens the new one. This strong response at a matching frequency is called [[resonanz]].

The amplitude does not become infinite because the cord keeps losing a little energy. That is also why the waves do not cancel completely at the nodes between the ends: the reflected one is a little weaker than the arriving one.`
  },
  formula: {
    intro: {
      de: 'An beiden Enden liegt (fast) ein Knoten; der Erreger bewegt sich ja nur wenig. Benachbarte Knoten sind eine halbe Wellenlänge voneinander entfernt. Also muss eine ganze Zahl n von halben Wellenlängen auf die Länge L passen: L = n · λ / 2. Daraus folgt λ = 2L / n, und mit f = c / λ erhält man die Frequenzen.',
      zh: '两端（几乎）都是波节，因为激振器只动一点点。相邻波节相距半个波长。所以绳长 L 上必须正好放得下整数 n 个半波长：L = n · λ / 2。由此得 λ = 2L / n，再用 f = c / λ 就得到频率。',
      en: 'At both ends there is (almost) a node, since the driver moves only a little. Neighbouring nodes are half a wavelength apart. So a whole number n of half wavelengths must fit on the length L: L = n · λ / 2. This gives λ = 2L / n, and with f = c / λ you get the frequencies.'
    },
    eq: 'L = n · λ / 2    f_n = n · c / (2L)',
    read: {
      de: 'L gleich n mal Lambda halbe; f n gleich n mal c durch zwei L, mit n = 1, 2, 3 und so weiter.',
      zh: 'L 等于 n 乘以二分之 λ；f n 等于 n 乘以 c 除以 2L，n = 1、2、3……',
      en: 'L equals n times lambda over two; f n equals n times c over two L, with n = 1, 2, 3 and so on.'
    },
    symbols: [
      ['L', { de: 'Länge des Seils zwischen den Enden in Metern (m)', zh: '绳子两端之间的长度，单位米（m）', en: 'length of the cord between the ends in metres (m)' }],
      ['λ', { de: '[[wellenlaenge|Wellenlänge]] in Metern (m)', zh: '[[wellenlaenge]]，单位米（m）', en: '[[wellenlaenge]] in metres (m)' }],
      ['n', { de: 'Nummer der [[eigenschwingung|Eigenschwingung]]: 1, 2, 3 … (ohne Einheit); so viele Bäuche siehst du', zh: '[[eigenschwingung]]的序号：1、2、3……（无单位）；它也是波腹的个数', en: 'number of the [[eigenschwingung]]: 1, 2, 3 … (no unit); this is how many antinodes you see' }],
      ['c', { de: 'Wellengeschwindigkeit in m/s', zh: '波速，单位 m/s', en: 'wave speed in m/s' }],
      ['f_n', { de: '[[frequenz|Frequenz]] der n-ten Eigenschwingung in Hertz (Hz)', zh: '第 n 个固有振动的[[frequenz]]，单位赫兹（Hz）', en: '[[frequenz]] of the n-th natural mode in hertz (Hz)' }]
    ],
    example: {
      de: `Mit L = 3 m und c = 6 m/s ist f₁ = 1 · 6 / (2 · 3) Hz = **1 Hz**. Daraus folgen f₂ = **2 Hz** und f₃ = **3 Hz**, genau die gemessenen Resonanzen.

Für 3 Hz: λ = c / f = 6 / 3 m = 2 m. Der Knotenabstand ist λ / 2 = 1 m, die Knoten liegen bei 0 m, 1 m, 2 m und 3 m. In die 3 m passen drei halbe Wellenlängen, also drei Bäuche, in der Mitte zwischen den Knoten: bei 0,5 m, 1,5 m und 2,5 m.`,
      zh: `L = 3 m、c = 6 m/s 时，f₁ = 1 × 6 / (2 × 3) Hz = **1 Hz**。由此 f₂ = **2 Hz**，f₃ = **3 Hz**，正好是测得的共振频率。

对 3 Hz：λ = c / f = 6 / 3 m = 2 m。波节间距是 λ / 2 = 1 m，波节位于 0 m、1 m、2 m 和 3 m。3 m 里放得下三个半波长，所以有三个波腹，在波节正中间：0.5 m、1.5 m 和 2.5 m 处。`,
      en: `With L = 3 m and c = 6 m/s, f₁ = 1 · 6 / (2 · 3) Hz = **1 Hz**. From this f₂ = **2 Hz** and f₃ = **3 Hz**, exactly the measured resonances.

For 3 Hz: λ = c / f = 6 / 3 m = 2 m. The node spacing is λ / 2 = 1 m, the nodes are at 0 m, 1 m, 2 m and 3 m. Three half wavelengths fit into the 3 m, so there are three antinodes, halfway between the nodes: at 0.5 m, 1.5 m and 2.5 m.`
    },
    deeper: {
      de: 'Für zwei gegenläufige Wellen gleicher Amplitude A gilt: y = A sin(ωt − kx) + A sin(ωt + kx) = 2A cos(kx) · sin(ωt), mit k = 2π / λ. Ort und Zeit stehen in getrennten Faktoren: Jede Stelle schwingt mit eigener Amplitude |2A cos(kx)|, aber nichts wandert. Knoten liegen dort, wo cos(kx) = 0 ist. Wo x = 0 liegt, legt die Wahl der Formel fest; an einem festen Ende misst man ab einem Knoten und erhält sin(kx) statt cos(kx).',
      zh: '两列振幅都为 A、方向相反的波：y = A sin(ωt − kx) + A sin(ωt + kx) = 2A cos(kx) · sin(ωt)，其中 k = 2π / λ。位置和时间分在两个因子里：每一点以自己的振幅 |2A cos(kx)| 振动，但没有任何东西在移动。cos(kx) = 0 的地方就是波节。x = 0 取在哪里由公式的写法决定；如果从固定端（波节）量起，得到的是 sin(kx) 而不是 cos(kx)。',
      en: 'For two opposite waves with the same amplitude A: y = A sin(ωt − kx) + A sin(ωt + kx) = 2A cos(kx) · sin(ωt), with k = 2π / λ. Position and time sit in separate factors: every point swings with its own amplitude |2A cos(kx)|, but nothing travels. Nodes are where cos(kx) = 0. Where x = 0 lies is fixed by how the formula is written; measuring from a fixed end (a node) gives sin(kx) instead of cos(kx).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zwei Wellen, die sich treffen, prallen voneinander ab oder zerstören sich.“', zh: '“两列波相遇会互相弹开或互相毁掉。”', en: '"Two waves that meet bounce off or destroy each other."' },
      fix: {
        de: 'Sie laufen ungestört durcheinander hindurch. Nur während sie sich überlappen, addieren sich ihre Auslenkungen. Selbst wenn das Seil dabei für einen Moment flach ist, ist die Energie noch da: Die Seilstücke bewegen sich dann.',
        zh: '它们互不干扰地穿过对方。只有重叠时位移相加。即使某一瞬间绳子是平的，能量仍然在：这时绳子的各小段正在运动。',
        en: 'They pass through each other undisturbed. Only while they overlap do their displacements add. Even if the cord is flat for a moment, the energy is still there: the pieces of cord are moving then.'
      }
    },
    {
      claim: { de: '„In einer stehenden Welle steht alles still.“', zh: '“驻波里一切都静止不动。”', en: '"In a standing wave everything stands still."' },
      fix: {
        de: '„Stehend“ heißt nur, dass das Muster nicht wandert. Das Seil schwingt sogar sehr heftig, an den Bäuchen bei 3 Hz rund 25 cm nach oben und unten, dreimal in jeder Sekunde. Nur die Knoten ruhen fast.',
        zh: '“驻”只是说图样不移动。绳子其实振动得很猛：3 Hz 时波腹处上下约 25 cm，每秒三次。只有波节几乎不动。',
        en: '"Standing" only means that the pattern does not travel. The cord swings very hard: at 3 Hz about 25 cm up and down at the antinodes, three times every second. Only the nodes are almost at rest.'
      }
    },
    {
      claim: { de: '„Die Knoten liegen eine ganze Wellenlänge auseinander.“', zh: '“相邻波节相距一个波长。”', en: '"The nodes are one whole wavelength apart."' },
      fix: {
        de: 'Sie liegen λ / 2 auseinander. Bei 3 Hz ist λ = 2 m, die Knoten haben aber 1 m Abstand. Eine volle Wellenlänge umfasst zwei Bäuche.',
        zh: '它们相距 λ / 2。3 Hz 时 λ = 2 m，波节间距却是 1 m。一个完整的波长包含两个波腹。',
        en: 'They are λ / 2 apart. At 3 Hz λ = 2 m, but the nodes are 1 m apart. One full wavelength covers two antinodes.'
      }
    },
    {
      claim: { de: '„Eine höhere Frequenz macht die Welle auf dem Seil schneller.“', zh: '“频率越高，绳上的波跑得越快。”', en: '"A higher frequency makes the wave on the cord faster."' },
      fix: {
        de: 'c hängt vom Seil und seiner Spannung ab, nicht vom Erreger. Hier bleibt c = 6 m/s; bei höherer Frequenz wird nur λ = c / f kürzer.',
        zh: 'c 取决于绳子和它的张力，与激振器无关。这里 c 一直是 6 m/s；频率提高只是让 λ = c / f 变短。',
        en: 'c depends on the cord and its tension, not on the driver. Here c stays 6 m/s; a higher frequency only makes λ = c / f shorter.'
      }
    }
  ],
  life: {
    de: `**Saiteninstrumente:** Eine gezupfte Saite schwingt in ihren Eigenschwingungen, meist in mehreren zugleich: im Grundton und in [[oberton|Obertönen]]. Greifst du am Bund, wird L kürzer und der Ton höher; drehst du den Wirbel fester, steigt c und damit auch die Frequenz.

**Flöte und Orgelpfeife:** Hier bildet die Luft im Rohr stehende Wellen.

**Mikrowellenherd:** Im Garraum überlagern sich die reflektierten Wellen zu einem Muster mit starken und schwachen Stellen. Der Drehteller sorgt dafür, dass das Essen gleichmäßiger warm wird.

**Kopfhörer mit Geräuschunterdrückung:** Sie erzeugen zum Lärm einen Gegenschall. Berg trifft Tal. Vor allem tiefes, gleichmäßiges Brummen, etwa im Flugzeug, wird so viel leiser.

In der nächsten Lektion, „Der Dopplereffekt“, erfährst du, warum die Sirene eines vorbeifahrenden Rettungswagens erst höher und dann tiefer klingt.`,
    zh: `**弦乐器：** 拨动的琴弦按它的固有振动方式振动，通常几种同时出现：基音和[[oberton]]。手指按在品上，L 变短，音调变高；把弦钮拧紧，c 变大，频率也随之升高。

**长笛和管风琴：** 在这里是管子里的空气形成驻波。

**微波炉：** 炉腔里反射的波叠加成强弱相间的图样。转盘让食物加热得更均匀。

**降噪耳机：** 它针对噪声产生反相的声音。波峰遇上波谷。这样，尤其是低沉、平稳的嗡嗡声（例如飞机上的噪声）会小很多。

下一课“多普勒效应”会告诉你，为什么驶过的救护车警笛听起来先高后低。`,
    en: `**String instruments:** a plucked string vibrates in its natural modes, usually several at once: the fundamental and [[oberton|overtones]]. Pressing at a fret makes L shorter and the note higher; tightening the tuning peg raises c and so the frequency too.

**Flute and organ pipe:** here the air in the tube forms standing waves.

**Microwave oven:** inside, the reflected waves overlap into a pattern of strong and weak spots. The turntable helps the food heat more evenly.

**Noise-cancelling headphones:** they make an anti-sound to the noise. Crest meets trough. Above all a low, steady hum, as in an aeroplane, becomes much quieter this way.

In the next lesson, "The Doppler effect", you find out why the siren of a passing ambulance sounds higher first and then lower.`
  },
  quiz: [
    {
      q: { de: 'Ein 2 m langes Seil ist an beiden Enden fest, die Wellengeschwindigkeit ist 8 m/s. Welche ist die kleinste Eigenfrequenz?', zh: '一根 2 m 长的绳子两端固定，波速 8 m/s。最低的固有频率是多少？', en: 'A cord 2 m long is fixed at both ends, the wave speed is 8 m/s. What is the lowest natural frequency?' },
      options: [
        { de: '2 Hz', zh: '2 Hz', en: '2 Hz' },
        { de: '4 Hz', zh: '4 Hz', en: '4 Hz' },
        { de: '16 Hz', zh: '16 Hz', en: '16 Hz' }
      ],
      answer: 0,
      explain: { de: 'f₁ = c / (2L) = 8 / 4 Hz = 2 Hz. Beim Grundton ist λ = 2L = 4 m. Bei 4 Hz schwingt das Seil schon mit zwei Bäuchen.', zh: 'f₁ = c / (2L) = 8 / 4 Hz = 2 Hz。基音时 λ = 2L = 4 m。到 4 Hz 时绳子已经有两个波腹。', en: 'f₁ = c / (2L) = 8 / 4 Hz = 2 Hz. For the fundamental λ = 2L = 4 m. At 4 Hz the cord already has two antinodes.' }
    },
    {
      q: { de: 'Zwei Wellenberge von 3 cm und 2 cm Höhe laufen auf einem Seil aufeinander zu. Wie hoch ist das Seil im Moment, in dem die beiden Spitzen zusammentreffen?', zh: '绳上两个波峰相向而行，高 3 cm 和 2 cm。两个峰顶正好重合的瞬间，绳子有多高？', en: 'Two crests 3 cm and 2 cm high run towards each other on a cord. How high is the cord at the moment the two peaks meet?' },
      options: [
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '1 cm', zh: '1 cm', en: '1 cm' }
      ],
      answer: 0,
      explain: { de: 'Die Auslenkungen addieren sich: 3 cm + 2 cm = 5 cm. 1 cm ergäbe sich, wenn die kleinere ein Tal wäre.', zh: '位移相加：3 cm + 2 cm = 5 cm。如果较小的是波谷，结果才是 1 cm。', en: 'The displacements add: 3 cm + 2 cm = 5 cm. You would get 1 cm if the smaller one were a trough.' }
    },
    {
      q: { de: 'Das Seil aus dem Experiment (L = 3 m, c = 6 m/s) wird mit seiner vierten Eigenschwingung angeregt. Was stimmt?', zh: '实验中的绳子（L = 3 m，c = 6 m/s）以第四个固有振动方式振动。哪个说法正确？', en: 'The cord from the experiment (L = 3 m, c = 6 m/s) is driven in its fourth natural mode. Which is true?' },
      options: [
        { de: 'f = 4 Hz, vier Bäuche, Knotenabstand 0,75 m', zh: 'f = 4 Hz，四个波腹，波节间距 0.75 m', en: 'f = 4 Hz, four antinodes, node spacing 0.75 m' },
        { de: 'f = 4 Hz, vier Bäuche, Knotenabstand 1,5 m', zh: 'f = 4 Hz，四个波腹，波节间距 1.5 m', en: 'f = 4 Hz, four antinodes, node spacing 1.5 m' },
        { de: 'f = 8 Hz, vier Bäuche, Knotenabstand 0,75 m', zh: 'f = 8 Hz，四个波腹，波节间距 0.75 m', en: 'f = 8 Hz, four antinodes, node spacing 0.75 m' }
      ],
      answer: 0,
      explain: { de: 'f₄ = 4 · 1 Hz = 4 Hz. λ = 6 / 4 m = 1,5 m, der Knotenabstand ist λ / 2 = 0,75 m, und 3 m / 0,75 m = 4 Bäuche.', zh: 'f₄ = 4 × 1 Hz = 4 Hz。λ = 6 / 4 m = 1.5 m，波节间距 λ / 2 = 0.75 m，3 m / 0.75 m = 4 个波腹。', en: 'f₄ = 4 · 1 Hz = 4 Hz. λ = 6 / 4 m = 1.5 m, the node spacing is λ / 2 = 0.75 m, and 3 m / 0.75 m = 4 antinodes.' }
    }
  ],
  ledger: (() => {
    const amax = f => {
      const k = 2 * Math.PI * f / 6, a = 0.0133, cs = (p, q) => [Math.sin(p) * Math.cosh(q), Math.cos(p) * Math.sinh(q)];
      const den = Math.hypot(...cs(k * 3, -a * 3));
      let m = 0; for (let i = 0; i <= 120; i++) { const u = 3 - i / 40; m = Math.max(m, Math.hypot(...cs(k * u, -a * u)) / den); }
      return m;
    };
    return [
      { v: 25.1, calc: () => amax(1), note: 'amax at 1 Hz in cm (same at 2 and 3 Hz)' },
      { v: 1.0, calc: () => amax(1.5), note: 'amax at 1.5 Hz in cm' },
      { v: 25, calc: () => Math.round(amax(3)), note: 'about 25 times the driver amplitude' },
      { v: 6.00, calc: () => 6 / 1, note: 'λ at 1 Hz' },
      { v: 4.00, calc: () => 6 / 1.5, note: 'λ at 1.5 Hz' },
      { v: 3.00, calc: () => 6 / 2, note: 'λ at 2 Hz' },
      { v: 2.00, calc: () => 6 / 3, note: 'λ at 3 Hz' },
      { v: 1.50, calc: () => 6 / 2 / 2, note: 'λ/2 at 2 Hz' },
      { v: 1.00, calc: () => 6 / 3 / 2, note: 'λ/2 at 3 Hz' },
      { v: 6, calc: () => 2 * 3, note: 'round trip in m' },
      { v: 1, calc: () => 2 * 3 / 6, note: 'round trip time in s; also f1 in Hz' },
      { v: 2, calc: () => 2 * 6 / (2 * 3), note: 'f2' },
      { v: 3, calc: () => 3 * 6 / (2 * 3), note: 'f3' },
      { v: 0.5, calc: () => 1 / 2, note: 'antinode 1 at 3 Hz' },
      { v: 1.5, calc: () => 3 / 2, note: 'antinode 2 at 3 Hz' },
      { v: 2.5, calc: () => 5 / 2, note: 'antinode 3 at 3 Hz' },
      { v: 2, calc: () => 8 / (2 * 2), note: 'quiz 1: f1' },
      { v: 4, calc: () => 2 * 2, note: 'quiz 1: λ = 2L' },
      { v: 5, calc: () => 3 + 2, note: 'quiz 2: sum' },
      { v: 1, calc: () => 3 - 2, note: 'quiz 2: difference' },
      { v: 4, calc: () => 4 * 6 / (2 * 3), note: 'quiz 3: f4' },
      { v: 1.5, calc: () => 6 / 4, note: 'quiz 3: λ' },
      { v: 0.75, calc: () => 6 / 4 / 2, note: 'quiz 3: node spacing' },
      { v: 8, calc: () => 2 * 4, note: 'quiz 3 wrong option' },
      { v: 16, calc: () => 2 * 8, note: 'quiz 1 wrong option' }
    ];
  })()
});
