/* S-D06 · Wissen: Pfeifen / 管乐中的驻声波 / Pipes */
Lab.deep({
  id: 'S-D06',
  lead: {
    de: 'In einer Pfeife schwingt nicht das Rohr, sondern die Luft darin. Sie bildet eine [[stehende_welle|stehende Welle]], und nur Wellen, die zu den beiden Enden passen, sind möglich. Darum legen die Länge der Pfeife und die Art ihrer Enden fest, welche Töne sie erzeugt.',
    zh: '管乐器发声时，振动的不是管壁，而是管里的空气。空气形成[[stehende_welle]]，并且只有与两端条件相符的波才能存在。所以，管子的长度和两端的情况决定了它能发出哪些音。',
    en: 'In a pipe it is not the tube that vibrates, but the air inside it. The air forms a [[stehende_welle|standing wave]], and only waves that fit both ends are possible. So the length of the pipe and the kind of its ends decide which notes it can produce.'
  },
  seen: {
    de: `Zuerst hast du eine **offene** Pfeife mit L = 0,50 m gesehen. Die kleinen Kugeln sind Luftportionen: Sie pendeln längs des Rohrs hin und her, an den Enden am weitesten, in der Mitte gar nicht. Rötlich heißt verdichtet, bläulich verdünnt. Die blaue Hüllkurve über dem Rohr zeigt, wie weit die Luft an jeder Stelle schwingt. Die Bewegung ist stark verlangsamt dargestellt.

Dann hast du mit dem Regler „Länge L (m)“ den Kammerton 440 Hz gesucht und bei **L = 0,39 m** gefunden.

Danach solltest du schätzen, was passiert, wenn man ein Ende der 0,50 m langen Pfeife verschließt: Aus 343 Hz wurden rund 172 Hz (genau 171,5 Hz; die Anzeige rundet auf ganze Hertz). Mit dem Regler „Eigenschwingung Nr.“ bist du zur zweiten Eigenschwingung gegangen und hast rund 515 Hz (514,5 Hz) gefunden. In der Zusammenfassung ist die dritte eingestellt: rund 858 Hz.

<table><tr><th>Pfeife</th><th>L</th><th>Nr.</th><th>f (Anzeige)</th><th>λ</th></tr><tr><td>offen</td><td>0,50 m</td><td>1</td><td>343 Hz</td><td>1,00 m</td></tr><tr><td>offen</td><td>0,39 m</td><td>1</td><td>440 Hz</td><td>0,78 m</td></tr><tr><td>gedackt</td><td>0,50 m</td><td>1</td><td>172 Hz</td><td>2,00 m</td></tr><tr><td>gedackt</td><td>0,50 m</td><td>2</td><td>515 Hz</td><td>0,67 m</td></tr><tr><td>gedackt</td><td>0,50 m</td><td>3</td><td>858 Hz</td><td>0,40 m</td></tr></table>`,
    zh: `一开始你看到的是一根**两端开口**的管子，L = 0.50 m。小球代表一团团空气：它们沿管子来回摆动，两端摆得最远，中间完全不动。偏红表示压缩，偏蓝表示稀疏。管子上方的蓝色包络线表示各处空气的摆动幅度。画面中的运动大大放慢了。

接着你用滑块“长度 L（m）”寻找标准音 440 Hz，在 **L = 0.39 m** 处找到了它。

然后你要猜一猜：把 0.50 m 长的管子封住一端会怎样？结果 343 Hz 变成了约 172 Hz（准确值 171.5 Hz，读数舍入到整数赫兹）。再用滑块“第几个本征振动”切换到第二个本征振动，读到约 515 Hz（514.5 Hz）。小结那一步设在第三个本征振动：约 858 Hz。

<table><tr><th>管子</th><th>L</th><th>第几个</th><th>f（读数）</th><th>λ</th></tr><tr><td>两端开口</td><td>0.50 m</td><td>1</td><td>343 Hz</td><td>1.00 m</td></tr><tr><td>两端开口</td><td>0.39 m</td><td>1</td><td>440 Hz</td><td>0.78 m</td></tr><tr><td>一端封闭</td><td>0.50 m</td><td>1</td><td>172 Hz</td><td>2.00 m</td></tr><tr><td>一端封闭</td><td>0.50 m</td><td>2</td><td>515 Hz</td><td>0.67 m</td></tr><tr><td>一端封闭</td><td>0.50 m</td><td>3</td><td>858 Hz</td><td>0.40 m</td></tr></table>`,
    en: `First you saw an **open** pipe with L = 0.50 m. The little balls are portions of air: they swing back and forth along the tube, furthest at the ends, not at all in the middle. Reddish means compressed, bluish rarefied. The blue envelope above the tube shows how far the air swings at each place. The motion is shown greatly slowed down.

Then you looked for concert pitch 440 Hz with the slider "Length L (m)" and found it at **L = 0.39 m**.

Next you had to guess what happens when one end of the 0.50 m pipe is closed: 343 Hz became about 172 Hz (exactly 171.5 Hz; the readout rounds to whole hertz). With the slider "Mode no." you went to the second mode and found about 515 Hz (514.5 Hz). In the summary the third one is set: about 858 Hz.

<table><tr><th>Pipe</th><th>L</th><th>No.</th><th>f (readout)</th><th>λ</th></tr><tr><td>open</td><td>0.50 m</td><td>1</td><td>343 Hz</td><td>1.00 m</td></tr><tr><td>open</td><td>0.39 m</td><td>1</td><td>440 Hz</td><td>0.78 m</td></tr><tr><td>stopped</td><td>0.50 m</td><td>1</td><td>172 Hz</td><td>2.00 m</td></tr><tr><td>stopped</td><td>0.50 m</td><td>2</td><td>515 Hz</td><td>0.67 m</td></tr><tr><td>stopped</td><td>0.50 m</td><td>3</td><td>858 Hz</td><td>0.40 m</td></tr></table>`
  },
  why: {
    de: `Schall ist in Luft eine Längswelle: Die Teilchen schwingen in derselben Richtung, in der die Welle läuft, und dabei entstehen Verdichtungen und Verdünnungen. In der Pfeife läuft die Welle zu einem Ende, wird dort zurückgeworfen und läuft zurück. Das geschieht auch am **offenen** Ende: Die Luft draußen ist so ausgedehnt, dass sich dort kein Überdruck halten kann, und deshalb kehrt ein großer Teil der Welle um.

Hin- und rücklaufende Welle überlagern sich. Passen sie zusammen, entsteht eine stehende Welle: Manche Stellen bleiben ständig in Ruhe (**Knoten**), andere schwingen am stärksten (**Bäuche**, siehe [[schwingungsbauch]]). Passen sie nicht, löschen sich die vielen Reflexionen nach kurzer Zeit weitgehend aus.

„Passen“ heißt: An jedem Ende muss das Richtige liegen.

<ul><li><b>Geschlossenes Ende:</b> Die Wand lässt die Luft nicht durch. Bewegungsknoten, aber Druckbauch.</li><li><b>Offenes Ende:</b> Die Luft kann frei schwingen, der Druck bleibt gleich dem Außendruck. Bewegungsbauch, aber Druckknoten.</li></ul>

Bewegung und Druck gehören also „über Kreuz“ zusammen: Wo die Luft ruht, drängt die Nachbarluft abwechselnd heran (gegen die Wand oder von beiden Seiten) und zieht sich wieder zurück, und der Druck schwankt am stärksten.

Nun zählst du Viertelwellen. Von einem Knoten zum nächsten Bauch ist es immer λ/4. Bei der offenen Pfeife stehen an beiden Enden Bäuche, dazwischen passen 2, 4, 6 … Viertel. Bei der gedackten steht ein Knoten an einem und ein Bauch am anderen Ende, dazwischen passen nur 1, 3, 5 … Viertel.

Ein Vergleich: Ein Springseil, das du an einem Ende schüttelst, bildet auch nur bei ganz bestimmten Takten schöne ruhige Bäuche. Die Pfeife „sucht sich“ aus dem Rauschen des Anblasens genau die Takte heraus, die zu ihr passen.`,
    zh: `声音在空气中是纵波：粒子的振动方向与波的传播方向相同，于是形成疏密相间的区域。在管子里，波传到一端后被反射回来。**开口端**同样会反射：外面的空气非常广阔，那里无法维持多余的压强，因此波的很大一部分会折返。

入射波和反射波叠加。如果两者“合拍”，就形成驻波：有些位置始终静止（**波节**），有些位置振动最强（**波腹**，见[[schwingungsbauch]]）。如果不合拍，多次反射的波很快就基本相互抵消。

“合拍”的意思是：两端必须出现正确的情况。

<ul><li><b>封闭端：</b>管壁挡住空气。运动的波节，但是压强的波腹。</li><li><b>开口端：</b>空气可以自由振动，压强保持等于外界气压。运动的波腹，但是压强的波节。</li></ul>

运动和压强正好“交错”：在空气静止的地方，邻近的空气时而挤过来（压向管壁，或从两侧相向挤来），时而退开，所以那里压强变化最大。

现在来数四分之一波长。从一个波节到相邻的波腹总是 λ/4。两端开口的管子两端都是波腹，中间放得下 2、4、6……个四分之一波长。闭管一端是波节、另一端是波腹，中间只能放下 1、3、5……个。

打个比方：抖动跳绳的一端，也只有在某些特定的节拍下才会出现稳定漂亮的波腹。管子正是从吹气产生的杂乱噪声中，“挑出”与自己相配的那些节拍。`,
    en: `Sound in air is a longitudinal wave: the particles vibrate in the same direction as the wave travels, which creates compressions and rarefactions. In the pipe the wave runs to one end, is thrown back there and runs back. This also happens at the **open** end: the air outside is so vast that no extra pressure can build up there, so a large part of the wave turns round.

The forward and backward waves overlap. If they fit together, a standing wave forms: some places stay at rest all the time (**nodes**), others swing the most (**antinodes**, see [[schwingungsbauch]]). If they do not fit, the many reflections largely cancel each other after a short time.

"Fitting" means that each end must have the right thing.

<ul><li><b>Closed end:</b> the wall does not let the air through. Node of motion, but antinode of pressure.</li><li><b>Open end:</b> the air can swing freely, the pressure stays equal to the outside pressure. Antinode of motion, but node of pressure.</li></ul>

Motion and pressure go "crosswise": where the air is at rest, the neighbouring air alternately pushes in (against the wall, or from both sides) and pulls away again, so the pressure changes the most.

Now you count quarter wavelengths. From a node to the next antinode it is always λ/4. The open pipe has antinodes at both ends, so 2, 4, 6 … quarters fit in between. The stopped pipe has a node at one end and an antinode at the other, so only 1, 3, 5 … quarters fit.

A comparison: a skipping rope that you shake at one end also forms steady antinodes only at certain rhythms. The pipe "picks out" of the hiss of the blowing exactly those rhythms that fit it.`
  },
  formula: {
    intro: {
      de: 'Aus „Wie viele Viertelwellen passen in die Länge L?“ folgt die Wellenlänge. Die Frequenz bekommst du dann aus c = λ · f, also f = c / λ.',
      zh: '先问“长度 L 里放得下几个四分之一波长”，就能得到波长。再由 c = λ · f，即 f = c / λ，求出频率。',
      en: 'From "how many quarter wavelengths fit into the length L?" you get the wavelength. The frequency then follows from c = λ · f, that is f = c / λ.'
    },
    eq: { de: 'offen: f = n · c / (2 L)    gedackt: f = (2n − 1) · c / (4 L)', zh: '开管：f = n · c / (2 L)    闭管：f = (2n − 1) · c / (4 L)', en: 'open: f = n · c / (2 L)    stopped: f = (2n − 1) · c / (4 L)' },
    read: {
      de: 'Offene Pfeife: f gleich n mal c durch zwei L. Gedackte Pfeife: f gleich (zwei n minus eins) mal c durch vier L.',
      zh: '两端开口：f 等于 n 乘 c 再除以两倍的 L。一端封闭：f 等于（两倍的 n 减一）乘 c 再除以四倍的 L。',
      en: 'Open pipe: f equals n times c over two L. Stopped pipe: f equals (two n minus one) times c over four L.'
    },
    symbols: [
      ['f', { de: 'Frequenz der Eigenschwingung in Hz', zh: '本征振动的频率，单位 Hz', en: 'frequency of the mode in Hz' }],
      ['n', { de: 'Nummer der Eigenschwingung: 1, 2, 3 …', zh: '第几个本征振动：1、2、3……', en: 'number of the mode: 1, 2, 3 …' }],
      ['c', { de: '[[schallgeschwindigkeit]] in m/s, hier 343 m/s (20 °C)', zh: '[[schallgeschwindigkeit]]，单位 m/s，这里取 343 m/s（20 °C）', en: '[[schallgeschwindigkeit]] in m/s, here 343 m/s (20 °C)' }],
      ['L', { de: 'Länge der Luftsäule in m', zh: '空气柱的长度，单位 m', en: 'length of the air column in m' }],
      ['λ', { de: '[[wellenlaenge]] in m', zh: '[[wellenlaenge]]，单位 m', en: '[[wellenlaenge]] in m' }]
    ],
    example: {
      de: `**Kammerton:** Gesucht ist L für eine offene Pfeife mit n = 1 und f = 440 Hz. Aus f = c / (2 L) folgt L = c / (2 f) = 343 / (2 · 440) m ≈ **0,39 m**. Probe mit der eingestellten Länge: 343 / (2 · 0,39) Hz ≈ 439,7 Hz, die Anzeige zeigt 440 Hz.

**Gedackt, L = 0,50 m:** Grundton 343 / (4 · 0,50) Hz = **171,5 Hz**. Zweite Eigenschwingung: 3 · 171,5 Hz = **514,5 Hz** mit λ = 343 / 514,5 m ≈ 0,67 m. Dritte: 5 · 171,5 Hz = 857,5 Hz.`,
      zh: `**标准音：** 求两端开口的管子在 n = 1、f = 440 Hz 时的长度。由 f = c / (2 L) 得 L = c / (2 f) = 343 / (2 × 440) m ≈ **0.39 m**。用设定的长度检验：343 / (2 × 0.39) Hz ≈ 439.7 Hz，读数显示 440 Hz。

**闭管，L = 0.50 m：** 基音 343 / (4 × 0.50) Hz = **171.5 Hz**。第二个本征振动：3 × 171.5 Hz = **514.5 Hz**，λ = 343 / 514.5 m ≈ 0.67 m。第三个：5 × 171.5 Hz = 857.5 Hz。`,
      en: `**Concert pitch:** find L for an open pipe with n = 1 and f = 440 Hz. From f = c / (2 L) follows L = c / (2 f) = 343 / (2 · 440) m ≈ **0.39 m**. Check with the length you set: 343 / (2 · 0.39) Hz ≈ 439.7 Hz, the readout shows 440 Hz.

**Stopped, L = 0.50 m:** fundamental 343 / (4 · 0.50) Hz = **171.5 Hz**. Second mode: 3 · 171.5 Hz = **514.5 Hz** with λ = 343 / 514.5 m ≈ 0.67 m. Third: 5 · 171.5 Hz = 857.5 Hz.`
    },
    deeper: {
      de: 'Die Simulation vernachlässigt die **Mündungskorrektur**. In Wirklichkeit reicht die Schwingung ein Stück über das offene Ende hinaus. Bei einem dünnwandigen runden Rohr mit Radius r sind das etwa 0,6 · r je offenem Ende. Eine offene Pfeife wirkt also um etwa 1,2 · r länger, eine gedackte um etwa 0,6 · r. Darum muss eine echte Pfeife etwas kürzer gebaut werden als berechnet.',
      zh: '模拟忽略了**管口校正**。实际上，振动会略微伸出开口端之外。对于半径为 r 的薄壁圆管，每个开口端大约伸出 0.6 · r。所以两端开口的管子等效长度增加约 1.2 · r，闭管增加约 0.6 · r。因此真实的管子要做得比计算值稍短。',
      en: 'The simulation neglects the **end correction**. In reality the vibration reaches a little beyond the open end. For a thin-walled round tube of radius r this is about 0.6 · r per open end. So an open pipe acts about 1.2 · r longer, a stopped one about 0.6 · r. That is why a real pipe has to be built a little shorter than calculated.'
    }
  },
  mistakes: [
    {
      claim: { de: '„In der Pfeife läuft die Luft von einem Ende zum anderen durch, und das ist der Ton.“', zh: '“管子里的空气从一端流到另一端，这就是声音。”', en: '"The air flows through the pipe from one end to the other, and that is the sound."' },
      fix: {
        de: 'Die Luftteilchen schwingen nur um ihren Platz hin und her. Was wandert, ist die Störung des Drucks. In der stehenden Welle wandern nicht einmal die Knoten und Bäuche.',
        zh: '空气粒子只是在原位置附近来回振动，传播的是压强的扰动。在驻波中，连波节和波腹的位置都不移动。',
        en: 'The air particles only swing to and fro about their places. What travels is the disturbance of pressure. In a standing wave not even the nodes and antinodes move.'
      }
    },
    {
      claim: { de: '„Am offenen Ende wird nichts reflektiert, dort geht der ganze Schall hinaus.“', zh: '“开口端不发生反射，声音全部跑出去了。”', en: '"Nothing is reflected at an open end, all the sound leaves there."' },
      fix: {
        de: 'Ohne Reflexion gäbe es keine stehende Welle. Bei einem Rohr, das im Vergleich zur Wellenlänge eng ist, kehrt der größte Teil um. Nur ein kleiner Teil geht hinaus – genau den hörst du.',
        zh: '没有反射就不会有驻波。当管子相对波长很细时，大部分声波会折返，只有一小部分传出去——你听到的正是这一部分。',
        en: 'Without reflection there would be no standing wave. For a tube that is narrow compared with the wavelength, most of the wave turns back. Only a small part goes out – and that is what you hear.'
      }
    },
    {
      claim: { de: '„Die zweite Eigenschwingung hat immer die doppelte Frequenz des Grundtons.“', zh: '“第二个本征振动的频率总是基音的两倍。”', en: '"The second mode always has twice the frequency of the fundamental."' },
      fix: {
        de: 'Das gilt für die offene Pfeife. Bei der gedackten ist es das Dreifache: 514,5 Hz statt 343 Hz, denn eine Welle mit doppelter Frequenz hätte am offenen Ende keinen Bauch.',
        zh: '这只适用于两端开口的管子。闭管的第二个本征振动是基音的三倍：是 514.5 Hz 而不是 343 Hz，因为两倍频率的波在开口端形不成波腹。',
        en: 'That is true for the open pipe. In the stopped pipe it is three times: 514.5 Hz instead of 343 Hz, because a wave of double frequency would not have an antinode at the open end.'
      }
    },
    {
      claim: { de: '„Die Bäuche der Bewegung sind auch die Bäuche des Drucks.“', zh: '“运动的波腹也是压强的波腹。”', en: '"The antinodes of motion are also the antinodes of pressure."' },
      fix: {
        de: 'Sie sind um λ/4 versetzt. Am offenen Ende schwingt die Luft am stärksten, aber der Druck bleibt dort gleich dem Außendruck. Im Diagramm siehst du das: Blau (Bewegung) ist groß, wo Rot (Druck) klein ist.',
        zh: '两者错开 λ/4。开口端空气振动最强，压强却保持等于外界气压。图表中看得很清楚：蓝线（运动）大的地方，红线（压强）就小。',
        en: 'They are shifted by λ/4. At the open end the air swings the most, but the pressure there stays equal to the outside pressure. The diagram shows it: blue (motion) is large where red (pressure) is small.'
      }
    }
  ],
  life: {
    de: `**Orgel:** Eine Orgel hat in der Regel für jeden Ton eigene Pfeifen. Eine gedackte Pfeife erreicht denselben Grundton wie eine offene mit nur etwa der halben Länge. Das spart Platz und Metall, klingt aber anders, weil die geradzahligen Vielfachen des Grundtons fast ganz fehlen.

**Flöte und Klarinette:** Die Flöte verhält sich wie eine offene Pfeife, die Klarinette am Mundstück wie ein geschlossenes Ende. Darum klingt die Klarinette bei ähnlicher Länge etwa eine Oktave tiefer. Öffnet man Grifflöcher, so wird die wirksame Luftsäule kürzer und der Ton höher.

**Reagenzglas:** Bläst du über ein Reagenzglas und gießt Wasser hinein, wird die Luftsäule kürzer und der Ton höher.

**Dein Ohr:** Der Gehörgang ist am Trommelfell geschlossen und rund 2,5 cm lang. Eine Viertelwelle passt bei etwa 3400 Hz hinein. In diesem Bereich hörst du besonders gut.

In der nächsten Lektion, „Chladni-Figuren: Eigenschwingungen einer Membran“, schwingt eine Fläche: Aus Knotenpunkten werden Knotenlinien, auf denen sich Sand sammelt.`,
    zh: `**管风琴：** 管风琴一般为每个音配有专门的管子。闭管只需大约一半的长度，就能达到与开管相同的基音。这样省地方、省金属，但因为几乎没有基音的偶数倍频率，音色不同。

**长笛和单簧管：** 长笛相当于两端开口的管子，单簧管的吹嘴一端则像封闭端。所以长度相近时，单簧管大约低一个八度。打开音孔，有效空气柱变短，音就变高。

**试管：** 对着试管口吹气，再往里倒水，空气柱变短，音调升高。

**你的耳朵：** 外耳道在鼓膜处是封闭的，长约 2.5 cm。约 3400 Hz 时正好放下四分之一波长。在这个范围内你听得特别灵敏。

下一课“克拉德尼图形：薄膜的本征振动”研究一个面的振动：节点变成了节线，沙子会聚集在上面。`,
    en: `**Organ:** an organ usually has its own pipes for every note. A stopped pipe reaches the same fundamental as an open one with only about half the length. That saves space and metal, but it sounds different because the even multiples of the fundamental are almost completely missing.

**Flute and clarinet:** the flute behaves like an open pipe, the clarinet like a closed end at the mouthpiece. So with a similar length the clarinet sounds about an octave lower. Opening finger holes shortens the effective air column, and the note rises.

**Test tube:** blow across a test tube and pour water in: the air column gets shorter and the note higher.

**Your ear:** the ear canal is closed at the eardrum and about 2.5 cm long. A quarter wave fits in at about 3400 Hz. In this range you hear especially well.

In the next lesson, "Chladni figures: natural modes of a membrane", a surface vibrates: nodal points become nodal lines, where sand collects.`
  },
  quiz: [
    {
      q: { de: 'Eine gedackte Pfeife ist 0,25 m lang (c = 343 m/s, ohne Mündungskorrektur). Wie hoch ist ihr Grundton?', zh: '一根闭管长 0.25 m（c = 343 m/s，不计管口校正）。基音频率是多少？', en: 'A stopped pipe is 0.25 m long (c = 343 m/s, no end correction). What is its fundamental?' },
      options: [
        { de: '343 Hz', zh: '343 Hz', en: '343 Hz' },
        { de: '686 Hz', zh: '686 Hz', en: '686 Hz' },
        { de: '171,5 Hz', zh: '171.5 Hz', en: '171.5 Hz' },
        { de: '1029 Hz', zh: '1029 Hz', en: '1029 Hz' }
      ],
      answer: 0,
      explain: { de: 'f = c / (4 L) = 343 / (4 · 0,25) Hz = 343 Hz. 686 Hz wäre der Grundton einer offenen Pfeife gleicher Länge, 1029 Hz die zweite Eigenschwingung der gedackten.', zh: 'f = c / (4 L) = 343 / (4 × 0.25) Hz = 343 Hz。686 Hz 是同样长度的开管的基音，1029 Hz 是闭管的第二个本征振动。', en: 'f = c / (4 L) = 343 / (4 · 0.25) Hz = 343 Hz. 686 Hz would be the fundamental of an open pipe of the same length, 1029 Hz the second mode of the stopped one.' }
    },
    {
      q: { de: 'Eine ideale gedackte Pfeife hat den Grundton 100 Hz. Welche Frequenz ist **keine** ihrer Eigenschwingungen?', zh: '一根理想闭管的基音是 100 Hz。下列哪个频率**不是**它的本征频率？', en: 'An ideal stopped pipe has a fundamental of 100 Hz. Which frequency is **not** one of its modes?' },
      options: [
        { de: '200 Hz', zh: '200 Hz', en: '200 Hz' },
        { de: '300 Hz', zh: '300 Hz', en: '300 Hz' },
        { de: '500 Hz', zh: '500 Hz', en: '500 Hz' },
        { de: '700 Hz', zh: '700 Hz', en: '700 Hz' }
      ],
      answer: 0,
      explain: { de: 'Es gibt nur ungerade Vielfache des Grundtons: 100, 300, 500, 700 Hz … 200 Hz ist das Doppelte und fehlt.', zh: '只有基音的奇数倍：100、300、500、700 Hz……200 Hz 是两倍，不存在。', en: 'There are only odd multiples of the fundamental: 100, 300, 500, 700 Hz … 200 Hz is twice it and is missing.' }
    },
    {
      q: { de: 'Eine offene Pfeife schwingt in der zweiten Eigenschwingung. Wo liegen die Bewegungsknoten (ohne Mündungskorrektur)?', zh: '一根两端开口的管子处于第二个本征振动。运动的波节在哪里（不计管口校正）？', en: 'An open pipe vibrates in its second mode. Where are the nodes of motion (no end correction)?' },
      options: [
        { de: 'bei L/4 und 3L/4', zh: '在 L/4 和 3L/4 处', en: 'at L/4 and 3L/4' },
        { de: 'nur in der Mitte', zh: '只在中点', en: 'only in the middle' },
        { de: 'an beiden Enden', zh: '在两端', en: 'at both ends' },
        { de: 'bei L/3 und 2L/3', zh: '在 L/3 和 2L/3 处', en: 'at L/3 and 2L/3' }
      ],
      answer: 0,
      explain: { de: 'Jetzt ist L = λ. An den Enden liegen Bäuche, in der Mitte auch; die Knoten liegen jeweils λ/4 von den Enden entfernt, also bei L/4 und 3L/4.', zh: '这时 L = λ。两端是波腹，中点也是波腹；波节离两端各 λ/4，即在 L/4 和 3L/4 处。', en: 'Now L = λ. There are antinodes at the ends and also in the middle; the nodes lie λ/4 in from the ends, at L/4 and 3L/4.' }
    }
  ],
  ledger: [
    { v: 0.5, calc: () => 0.5, note: 'lesson length L' },
    { v: 343, calc: () => 1 * 343 / (2 * 0.5), note: 'open 0.5 m fundamental (also c, and quiz 1: 343/(4*0.25))' },
    { v: 440, calc: () => Math.round(343 / (2 * 0.39)), note: 'readout at L = 0.39 (concert pitch)' },
    { v: 0.39, calc: () => Math.round(343 / (2 * 440) * 100) / 100, note: 'length for 440 Hz' },
    { v: 439.7, calc: () => 343 / (2 * 0.39), note: 'exact f at 0.39 m' },
    { v: 172, calc: () => Math.round(343 / (4 * 0.5)), note: 'readout stopped n=1' },
    { v: 171.5, calc: () => 343 / (4 * 0.5), note: 'stopped fundamental' },
    { v: 515, calc: () => Math.round(3 * 343 / (4 * 0.5)), note: 'readout stopped n=2' },
    { v: 514.5, calc: () => 3 * 343 / (4 * 0.5), note: 'stopped n=2' },
    { v: 858, calc: () => Math.round(5 * 343 / (4 * 0.5)), note: 'readout stopped n=3' },
    { v: 857.5, calc: () => 5 * 343 / (4 * 0.5), note: 'stopped n=3' },
    { v: 1, calc: () => 343 / 343, note: 'λ open 0.5 m' },
    { v: 0.78, calc: () => Math.round(2 * 0.39 * 100) / 100, note: 'λ at 0.39 m' },
    { v: 2, calc: () => 4 * 0.5, note: 'λ stopped n=1' },
    { v: 0.67, calc: () => 343 / 514.5, note: 'λ stopped n=2' },
    { v: 0.4, calc: () => 343 / 857.5, note: 'λ stopped n=3' },
    { v: 1.2, calc: () => 2 * 0.6, note: 'end correction, two open ends (×r)' },
    { v: 0.6, calc: () => 0.6, note: 'end correction per open end (×r), literature ≈0.61' },
    { v: 2.5, calc: () => 2.5, note: 'ear canal length cm (typical)' },
    { v: 3400, calc: () => Math.round(343 / (4 * 0.025) / 100) * 100, note: 'quarter-wave resonance of ear canal' },
    { v: 0.25, calc: () => 0.25, note: 'quiz 1 length' },
    { v: 686, calc: () => 343 / (2 * 0.25), note: 'quiz 1 open' },
    { v: 1029, calc: () => 3 * 343 / (4 * 0.25), note: 'quiz 1 second mode' },
    { v: 20, calc: () => 20, note: 'temperature °C (given)' },
    { v: 100, calc: () => 100, note: 'quiz 2 given fundamental' },
    { v: 200, calc: () => 2 * 100, note: 'quiz 2: even multiple' },
    { v: 300, calc: () => 3 * 100, note: 'quiz 2' },
    { v: 500, calc: () => 5 * 100, note: 'quiz 2' },
    { v: 700, calc: () => 7 * 100, note: 'quiz 2' }
  ]
});
