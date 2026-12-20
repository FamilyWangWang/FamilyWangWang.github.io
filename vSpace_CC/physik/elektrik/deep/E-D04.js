/* E-D04 · Wissen: Die Lorentzkraft / 洛伦兹力 / The Lorentz force */
Lab.deep({
  id: 'E-D04',
  lead: {
    de: 'Ein stromdurchflossener Leiter im Magnetfeld wird seitlich weggedrückt: Es wirkt die [[lorentzkraft]]. Ihr Betrag ist **F = I · l · B**, wenn der Leiter senkrecht zum Feld liegt, und ihre Richtung steht senkrecht auf Strom und Feld. Dahinter steckt die Kraft auf jedes einzelne bewegte Ladungsteilchen: **F = q · v · B** (wenn v senkrecht zu B steht).',
    zh: '磁场中的通电导线会被横向推开：这就是[[lorentzkraft]]。当导线与磁场垂直时，它的大小为 **F = I · l · B**，方向则同时垂直于电流和磁场。背后的原因是每一个运动的带电粒子都受到力的作用：**F = q · v · B**（v 垂直于 B 时）。',
    en: 'A current-carrying conductor in a magnetic field is pushed sideways: the [[lorentzkraft]] acts. Its size is **F = I · l · B** when the conductor is at right angles to the field, and its direction is at right angles to both current and field. Behind it is the force on each single moving charged particle: **F = q · v · B** (when v is at right angles to B).'
  },
  seen: {
    de: `Ein gerades Leiterstück hing an einem empfindlichen Kraftmesser zwischen den Polen von Hufeisenmagneten. Ohne Strom zeigte der Kraftmesser 0. Jedes Magnetpaar erzeugt ein Feld von B = 0,05 T, zwei Paare 0,1 T.

**Erste Messreihe:** Mit l = 4 cm und B = 0,1 T hast du den Strom von 1 A bis 5 A erhöht. So sah deine Tabelle aus:

<table><tr><th>I</th><th>1 A</th><th>2 A</th><th>3 A</th><th>4 A</th><th>5 A</th></tr><tr><td>F</td><td>4 mN</td><td>8 mN</td><td>12 mN</td><td>16 mN</td><td>20 mN</td></tr></table>

Doppelter Strom – doppelte Kraft: **F ~ I**.

**Zweite Messreihe:** Bei festem Strom I = 4 A hast du die Länge des Leiters im Feld und die Zahl der Magnetpaare verändert:

<table><tr><th>l (2 Paare)</th><th>2 cm</th><th>4 cm</th><th>8 cm</th></tr><tr><td>F</td><td>8 mN</td><td>16 mN</td><td>32 mN</td></tr></table>

<table><tr><th>Magnetpaare (l = 4 cm)</th><th>1</th><th>2</th><th>3</th></tr><tr><td>F</td><td>8 mN</td><td>16 mN</td><td>24 mN</td></tr></table>

Doppelte Länge – doppelte Kraft: **F ~ l**. Doppelt so viele Magnetpaare – doppelte Kraft: **F ~ B**.

**Dritte Aufgabe, die Richtung:** Du hast den Strom umgekehrt, dann das Feld. Jede Umkehr drehte die Kraft um. Die Kraft zeigte nie in Richtung des Stroms und nie in Richtung des Feldes, sondern immer **quer** zu beiden.`,
    zh: `一段直导线挂在灵敏的测力计上，位于蹄形磁铁的两极之间。不通电时测力计示数为 0。每对磁铁产生 B = 0.05 T 的磁场，两对为 0.1 T。

**第一组测量：** l = 4 cm、B = 0.1 T 时，你把电流从 1 A 逐步调到 5 A。你的表格是这样的：

<table><tr><th>I</th><th>1 A</th><th>2 A</th><th>3 A</th><th>4 A</th><th>5 A</th></tr><tr><td>F</td><td>4 mN</td><td>8 mN</td><td>12 mN</td><td>16 mN</td><td>20 mN</td></tr></table>

电流加倍，力也加倍：**F ∝ I**。

**第二组测量：** 电流固定为 I = 4 A，你改变了磁场中导线的长度和磁铁的对数：

<table><tr><th>l（2 对磁铁）</th><th>2 cm</th><th>4 cm</th><th>8 cm</th></tr><tr><td>F</td><td>8 mN</td><td>16 mN</td><td>32 mN</td></tr></table>

<table><tr><th>磁铁对数（l = 4 cm）</th><th>1</th><th>2</th><th>3</th></tr><tr><td>F</td><td>8 mN</td><td>16 mN</td><td>24 mN</td></tr></table>

长度加倍，力加倍：**F ∝ l**。磁铁对数加倍，力也加倍：**F ∝ B**。

**第三项任务，方向：** 你先把电流反向，再把磁场反向。每反向一次，力就掉头一次。力从不沿着电流方向，也从不沿着磁场方向，而总是与两者**垂直**。`,
    en: `A straight piece of conductor hung from a sensitive force sensor between the poles of horseshoe magnets. Without current the sensor showed 0. Each pair of magnets gives a field of B = 0.05 T, two pairs 0.1 T.

**First series:** With l = 4 cm and B = 0.1 T you raised the current from 1 A to 5 A. Your table looked like this:

<table><tr><th>I</th><th>1 A</th><th>2 A</th><th>3 A</th><th>4 A</th><th>5 A</th></tr><tr><td>F</td><td>4 mN</td><td>8 mN</td><td>12 mN</td><td>16 mN</td><td>20 mN</td></tr></table>

Double the current – double the force: **F ∝ I**.

**Second series:** At a fixed current I = 4 A you changed the length of conductor in the field and the number of magnet pairs:

<table><tr><th>l (2 pairs)</th><th>2 cm</th><th>4 cm</th><th>8 cm</th></tr><tr><td>F</td><td>8 mN</td><td>16 mN</td><td>32 mN</td></tr></table>

<table><tr><th>Magnet pairs (l = 4 cm)</th><th>1</th><th>2</th><th>3</th></tr><tr><td>F</td><td>8 mN</td><td>16 mN</td><td>24 mN</td></tr></table>

Double the length – double the force: **F ∝ l**. Twice as many magnet pairs – double the force: **F ∝ B**.

**Third task, the direction:** You reversed the current, then the field. Each reversal turned the force round. The force never pointed along the current and never along the field, but always **across** both.`
  },
  why: {
    de: `Ein elektrischer Strom ist nichts anderes als bewegte Ladung. Im Metalldraht strömen Elektronen. Auf jedes dieser Elektronen wirkt im Magnetfeld eine kleine Kraft, und zwar nur, solange es sich bewegt: Eine ruhende Ladung spürt von einem Magnetfeld nichts. Diese Kraft steht senkrecht auf der Bewegungsrichtung und senkrecht auf dem Feld.

Alle diese winzigen Kräfte zeigen in dieselbe Richtung. Die Elektronen geben ihre Kraft über Stöße an die Metallionen des Drahtes weiter, und der ganze Draht wird mitgenommen. Was dein Kraftmesser angezeigt hat, ist also die Summe der Kräfte auf sehr viele Ladungsträger. Mehr Strom bedeutet mehr bewegte Ladung, ein längeres Leiterstück im Feld bedeutet mehr Ladungsträger im Feld – beides vergrößert die Summe im gleichen Maß. Darum F ~ I und F ~ l.

Eine wichtige Folge: Die magnetische Kraft steht immer senkrecht auf der Geschwindigkeit des Teilchens. Sie kann es daher nur **seitlich ablenken**, aber nicht schneller oder langsamer machen. Das nutzt die nächste Lektion.

Die Richtung findest du mit der Dreifingerregel der rechten Hand (technische Stromrichtung): Daumen = Strom, Zeigefinger = Feld, Mittelfinger = Kraft. Die drei Richtungen stehen wie die Kanten einer Würfelecke aufeinander. Wer das Feld umkehrt oder den Strom, dreht die Kraft um; wer beides umkehrt, bekommt wieder die alte Richtung.

Liegt der Leiter nicht senkrecht, sondern im Winkel α zum Feld, zählt nur der Teil des Feldes quer zum Leiter: F = I · l · B · sin α. Parallel zu den Feldlinien (α = 0°) ist die Kraft null.`,
    zh: `电流其实就是运动的电荷。金属导线里流动的是电子。在磁场中，每个电子都受到一个很小的力，而且只有在运动时才受力：静止的电荷感受不到磁场。这个力垂直于运动方向，也垂直于磁场。

所有这些微小的力方向都相同。电子通过碰撞把力传给导线中的金属离子，整根导线于是被带动。所以测力计显示的是作用在极多载流子上的力的总和。电流越大，运动的电荷越多；磁场中的导线越长，处在磁场中的载流子越多——两者都使总和按同样的比例增大。因此 F ∝ I，F ∝ l。

一个重要的结论：磁力总是垂直于粒子的速度。所以它只能使粒子**侧向偏转**，而不能使它变快或变慢。下一课要用到这一点。

方向可以用右手的三指定则判断（电流取技术方向）：大拇指 = 电流，食指 = 磁场，中指 = 力。三个方向像正方体一个顶点处的三条棱那样互相垂直。把磁场或电流反向，力就掉头；两者都反向，力又回到原来的方向。

如果导线不是垂直，而是与磁场成角度 α，只有垂直于导线的那部分磁场起作用：F = I · l · B · sin α。导线与磁感线平行（α = 0°）时力为零。`,
    en: `An electric current is nothing but moving charge. In a metal wire, electrons flow. In a magnetic field each of these electrons feels a small force, and only while it moves: a charge at rest feels nothing from a magnetic field. This force is at right angles to the direction of motion and at right angles to the field.

All these tiny forces point the same way. The electrons pass their force on to the metal ions of the wire through collisions, and the whole wire is carried along. What your force sensor showed is therefore the sum of the forces on a huge number of charge carriers. More current means more moving charge, a longer piece of conductor in the field means more carriers in the field – both increase the sum by the same factor. That is why F ∝ I and F ∝ l.

An important consequence: the magnetic force is always at right angles to the particle's velocity. It can therefore only **deflect it sideways**, but not make it faster or slower. The next lesson uses this.

You find the direction with the three-finger rule of the right hand (technical current direction): thumb = current, first finger = field, second finger = force. The three directions are at right angles like the edges at the corner of a cube. Reverse the field or the current and the force turns round; reverse both and you get the old direction again.

If the conductor is not at right angles but at an angle α to the field, only the part of the field across the conductor counts: F = I · l · B · sin α. Parallel to the field lines (α = 0°) the force is zero.`
  },
  formula: {
    intro: {
      de: 'Aus den drei Messreihen folgt: F ist proportional zu I, zu l und zu B. Alle drei zusammen ergeben (Leiter senkrecht zum Feld):',
      zh: '三组测量说明：F 与 I、l、B 都成正比。合起来就是（导线与磁场垂直）：',
      en: 'The three series show: F is proportional to I, to l and to B. Together this gives (conductor at right angles to the field):'
    },
    eq: 'F = I · l · B',
    read: {
      de: 'Kraft gleich Stromstärke mal Länge mal Flussdichte. Umgestellt: B = F / (I · l).',
      zh: '力等于电流乘以长度再乘以磁感应强度。变形：B = F / (I · l)。',
      en: 'force equals current times length times flux density. Rearranged: B = F / (I · l).'
    },
    symbols: [
      ['F', { de: 'Kraft in Newton (N)', zh: '力，单位牛顿（N）', en: 'force in newtons (N)' }],
      ['I', { de: 'Stromstärke in Ampere (A)', zh: '电流，单位安培（A）', en: 'current in amperes (A)' }],
      ['l', { de: 'Länge des Leiterstücks im Feld in Metern (m)', zh: '处在磁场中的导线长度，单位米（m）', en: 'length of conductor in the field in metres (m)' }],
      ['B', { de: '[[flussdichte]] in Tesla (T); 1 T = 1 N / (A · m)', zh: '[[flussdichte]]，单位特斯拉（T）；1 T = 1 N / (A · m)', en: '[[flussdichte]] in tesla (T); 1 T = 1 N / (A · m)' }]
    ],
    example: {
      de: `Nimm die Messung mit I = 4 A, l = 8 cm und B = 0,1 T. Erst die Länge in Meter umrechnen: 8 cm = 0,08 m. Dann:

F = 4 A · 0,08 m · 0,1 T = 0,032 N = **32 mN** – genau der Wert aus deiner Tabelle.

Umgekehrt aus der Tabelle: F = 16 mN = 0,016 N bei I = 4 A und l = 0,04 m gibt B = 0,016 N / (4 A · 0,04 m) = **0,1 T**. Das ist der Wert der letzten Tabellenzeile F / (I · l) im Experiment.`,
      zh: `取 I = 4 A、l = 8 cm、B = 0.1 T 的那次测量。先把长度换成米：8 cm = 0.08 m。于是：

F = 4 A · 0.08 m · 0.1 T = 0.032 N = **32 mN**——正好是你表格里的数值。

反过来由表格求 B：I = 4 A、l = 0.04 m 时 F = 16 mN = 0.016 N，所以 B = 0.016 N / (4 A · 0.04 m) = **0.1 T**。这就是实验中表格最后一行 F / (I · l) 的值。`,
      en: `Take the measurement with I = 4 A, l = 8 cm and B = 0.1 T. First convert the length to metres: 8 cm = 0.08 m. Then:

F = 4 A · 0.08 m · 0.1 T = 0.032 N = **32 mN** – exactly the value in your table.

The other way round, from the table: F = 16 mN = 0.016 N at I = 4 A and l = 0.04 m gives B = 0.016 N / (4 A · 0.04 m) = **0.1 T**. That is the value of the last table row F / (I · l) in the experiment.`
    },
    deeper: {
      de: 'Woher kommt F = q · v · B? Im Leiter mit Querschnitt A und Ladungsträgerdichte n gilt für die Stromstärke I = n · q · v · A (v = Driftgeschwindigkeit). Im Leiterstück der Länge l befinden sich N = n · A · l Ladungsträger. Jeder erfährt q · v · B, zusammen N · q · v · B = n · A · l · q · v · B = (n · q · v · A) · l · B = I · l · B. Beide Formeln sind also dieselbe Aussage.',
      zh: 'F = q · v · B 从何而来？横截面积为 A、载流子密度为 n 的导线中，电流 I = n · q · v · A（v 为漂移速度）。长度为 l 的一段导线里有 N = n · A · l 个载流子。每个受力 q · v · B，总共 N · q · v · B = n · A · l · q · v · B = (n · q · v · A) · l · B = I · l · B。所以这两个公式说的是同一件事。',
      en: 'Where does F = q · v · B come from? In a conductor of cross-section A and carrier density n the current is I = n · q · v · A (v = drift velocity). A piece of length l contains N = n · A · l carriers. Each feels q · v · B, together N · q · v · B = n · A · l · q · v · B = (n · q · v · A) · l · B = I · l · B. So both formulas say the same thing.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Kraft zeigt in Richtung des Magnetfeldes, wie bei einem Eisennagel am Magneten.“', zh: '“力沿着磁场方向，就像铁钉被磁铁吸引那样。”', en: '"The force points along the magnetic field, like an iron nail at a magnet."' },
      fix: {
        de: 'Bei der Lorentzkraft steht F senkrecht auf B **und** senkrecht auf dem Strom. In deinem Versuch wurde der Leiter seitlich aus dem Feld geschoben bzw. hineingezogen, nicht zum Pol hin gezogen.',
        zh: '洛伦兹力 F 既垂直于 B，**又**垂直于电流。在你的实验中，导线是被横向推出或拉进磁场的，而不是被拉向磁极。',
        en: 'For the Lorentz force F is at right angles to B **and** to the current. In your experiment the conductor was pushed sideways out of or into the field, not pulled towards a pole.'
      }
    },
    {
      claim: { de: '„Mehr Strom heißt stärkeres Magnetfeld, deshalb ändert sich B = F / (I · l) mit I.“', zh: '“电流越大磁场越强，所以 B = F / (I · l) 会随 I 变化。”', en: '"More current means a stronger magnetic field, so B = F / (I · l) changes with I."' },
      fix: {
        de: 'Das Feld kommt hier von den Magneten, nicht vom Strom im Leiter. F wächst mit I, aber der Quotient F / (I · l) bleibt gleich, solange sich die Magnete nicht ändern. Bei 1 A bis 5 A ist er immer 0,1 T.',
        zh: '这里的磁场来自磁铁，而不是导线中的电流。F 随 I 增大，但只要磁铁不变，商 F / (I · l) 就不变。在 1 A 到 5 A 时它始终是 0.1 T。',
        en: 'The field here comes from the magnets, not from the current in the conductor. F grows with I, but the quotient F / (I · l) stays the same as long as the magnets do not change. From 1 A to 5 A it is always 0.1 T.'
      }
    },
    {
      claim: { de: '„Die Lorentzkraft macht ein geladenes Teilchen immer schneller.“', zh: '“洛伦兹力总是使带电粒子越来越快。”', en: '"The Lorentz force always makes a charged particle faster."' },
      fix: {
        de: 'Sie steht senkrecht auf der Geschwindigkeit und lenkt deshalb nur ab. Bei reiner Magnetkraft bleibt der Betrag der Geschwindigkeit gleich, nur ihre Richtung ändert sich.',
        zh: '它垂直于速度，所以只改变方向。只受磁力时，速度的大小不变，变的只是方向。',
        en: 'It is at right angles to the velocity and therefore only deflects. With the magnetic force alone the size of the velocity stays the same; only its direction changes.'
      }
    },
    {
      claim: { de: '„Auch ein ruhendes geladenes Teilchen wird vom Magnetfeld abgelenkt.“', zh: '“静止的带电粒子也会被磁场偏转。”', en: '"A charged particle at rest is also deflected by the magnetic field."' },
      fix: {
        de: 'F = q · v · B: Bei v = 0 ist die Kraft null. Ebenso ist sie null, wenn das Teilchen genau entlang der Feldlinien fliegt. Ein Magnetfeld wirkt nur auf Ladungen, die sich (auch) quer zum Feld bewegen; allgemein gilt F = q · v · B · sin α.',
        zh: 'F = q · v · B：v = 0 时力为零。粒子正好沿磁感线运动时力同样为零。磁场只对（也）有垂直于磁场方向运动分量的电荷起作用；一般情况下 F = q · v · B · sin α。',
        en: 'F = q · v · B: at v = 0 the force is zero. It is also zero if the particle flies exactly along the field lines. A magnetic field acts only on charges that move (at least partly) across the field; in general F = q · v · B · sin α.'
      }
    }
  ],
  life: {
    de: `**Elektromotor:** In einem [[elektromotor]] liegt eine Drahtspule im Feld eines Magneten. Die zwei Seiten der Spule führen den Strom in entgegengesetzte Richtungen, werden deshalb in entgegengesetzte Richtungen gedrückt und drehen die Spule. Es ist dieselbe Kraft F = I · l · B, die du am Kraftmesser gemessen hast.

**Lautsprecher:** Die Schwingspule sitzt im Feld eines Dauermagneten. Der wechselnde Strom des Verstärkers lässt die Kraft auf die Spule mal in die eine, mal in die andere Richtung zeigen. Die Spule bewegt die Membran – im Takt des Tons.

**Fernsehröhre und Polarlicht:** Alte Bildröhren lenkten Elektronenstrahlen mit Magnetspulen ab. Das Magnetfeld der Erde lenkt die geladenen Teilchen des Sonnenwinds zu den Polen.

**Wie geht es weiter?** In der nächsten Lektion „Geladene Teilchen im Magnetfeld“ schickst du einzelne Teilchen durch ein Feld und siehst, auf welcher Bahn sie die Kraft F = q · v · B zwingt.`,
    zh: `**电动机：** [[elektromotor]]中，一个线圈放在磁铁的磁场里。线圈的两条边中的电流方向相反，所以受到相反方向的力，线圈就转动起来。这正是你在测力计上测出的同一个力 F = I · l · B。

**扬声器：** 音圈放在永久磁铁的磁场中。放大器送来的交变电流使音圈受到的力时而朝一个方向、时而朝另一个方向。音圈带动纸盆——按声音的节拍运动。

**电视显像管与极光：** 老式显像管用磁偏转线圈使电子束偏转。地球的磁场把太阳风中的带电粒子引向两极。

**接下来：** 下一课“磁场中的带电粒子”中，你会让单个粒子穿过磁场，看看力 F = q · v · B 迫使它走什么样的轨道。`,
    en: `**Electric motor:** In an [[elektromotor]] a wire coil sits in the field of a magnet. The two sides of the coil carry the current in opposite directions, are therefore pushed in opposite directions and turn the coil. It is the same force F = I · l · B that you measured with the force sensor.

**Loudspeaker:** The voice coil sits in the field of a permanent magnet. The alternating current from the amplifier makes the force on the coil point now one way, now the other. The coil moves the cone – in the rhythm of the sound.

**TV tube and northern lights:** Old picture tubes deflected electron beams with magnetic coils. The Earth's magnetic field steers the charged particles of the solar wind towards the poles.

**What next?** In the next lesson "Charged particles in a magnetic field" you send single particles through a field and see which path the force F = q · v · B forces them onto.`
  },
  quiz: [
    {
      q: {
        de: 'Ein gerader Leiter von 10 cm Länge liegt senkrecht zu einem homogenen Feld von 0,5 T und führt 2 A. Wie groß ist die Kraft auf ihn?',
        zh: '一根 10 cm 长的直导线垂直于 0.5 T 的匀强磁场放置，通有 2 A 的电流。它受到的力多大？',
        en: 'A straight conductor of length 10 cm lies at right angles to a uniform field of 0.5 T and carries 2 A. How large is the force on it?'
      },
      options: [
        { de: '0,1 N', zh: '0.1 N', en: '0.1 N' },
        { de: '10 N', zh: '10 N', en: '10 N' },
        { de: '0,01 N', zh: '0.01 N', en: '0.01 N' },
        { de: '2,5 N', zh: '2.5 N', en: '2.5 N' }
      ],
      answer: 0,
      explain: { de: 'F = 2 A · 0,1 m · 0,5 T = 0,1 N. Bei 10 N hätte man 10 cm statt 0,1 m eingesetzt.', zh: 'F = 2 A · 0.1 m · 0.5 T = 0.1 N。得到 10 N 是因为代入了 10 cm 而不是 0.1 m。', en: 'F = 2 A · 0.1 m · 0.5 T = 0.1 N. 10 N comes from putting in 10 cm instead of 0.1 m.' }
    },
    {
      q: {
        de: 'Bei gleichem Strom und senkrechtem Leiter wird das Feld verdoppelt und die Länge des Leiters im Feld halbiert. Was geschieht mit der Kraft?',
        zh: '电流不变、导线仍与磁场垂直。磁场加倍，磁场中的导线长度减半。力会怎样变化？',
        en: 'With the same current and a conductor at right angles to the field, the field is doubled and the length of conductor in the field is halved. What happens to the force?'
      },
      options: [
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie halbiert sich.', zh: '变为一半。', en: 'It is halved.' },
        { de: 'Sie wird vier Mal so groß.', zh: '变为四倍。', en: 'It becomes four times as large.' }
      ],
      answer: 0,
      explain: { de: 'F = I · l · B: Der Faktor 2 bei B und der Faktor ½ bei l heben sich auf.', zh: 'F = I · l · B：B 的因子 2 和 l 的因子 ½ 相互抵消。', en: 'F = I · l · B: the factor 2 for B and the factor ½ for l cancel.' }
    },
    {
      q: {
        de: 'Ein Leiter mit 5 A und 20 cm Länge im Feld von 0,1 T liegt im Winkel von 30° zu den Feldlinien (gerader Leiter, homogenes Feld). Wie groß ist die Kraft?',
        zh: '一根通有 5 A 电流、处在磁场中的长度为 20 cm 的直导线与磁感线成 30° 角（匀强磁场，B = 0.1 T）。力多大？',
        en: 'A conductor with 5 A and 20 cm length in a field of 0.1 T lies at an angle of 30° to the field lines (straight conductor, uniform field). How large is the force?'
      },
      options: [
        { de: '0,05 N', zh: '0.05 N', en: '0.05 N' },
        { de: '0,1 N', zh: '0.1 N', en: '0.1 N' },
        { de: '0 N', zh: '0 N', en: '0 N' },
        { de: '0,087 N', zh: '0.087 N', en: '0.087 N' }
      ],
      answer: 0,
      explain: { de: 'F = I · l · B · sin α = 5 A · 0,2 m · 0,1 T · sin 30° = 0,1 N · 0,5 = 0,05 N. 0,1 N wäre der Wert bei 90°; 0,087 N käme von cos 30°.', zh: 'F = I · l · B · sin α = 5 A · 0.2 m · 0.1 T · sin 30° = 0.1 N · 0.5 = 0.05 N。0.1 N 是 90° 时的值；0.087 N 是误用了 cos 30°。', en: 'F = I · l · B · sin α = 5 A · 0.2 m · 0.1 T · sin 30° = 0.1 N · 0.5 = 0.05 N. 0.1 N would be the value at 90°; 0.087 N comes from using cos 30°.' }
    }
  ],
  ledger: [
    { v: 0.05, calc: () => 0.05, note: 'B of one magnet pair in T' },
    { v: 0.1, calc: () => 2 * 0.05, note: 'B of two pairs in T' },
    { v: 4, calc: () => 1 * 0.04 * 0.1 * 1000, note: 'F at 1 A, 4 cm, 0.1 T in mN' },
    { v: 8, calc: () => 2 * 0.04 * 0.1 * 1000, note: 'F at 2 A in mN (also l = 2 cm / 1 pair at 4 A)' },
    { v: 12, calc: () => 3 * 0.04 * 0.1 * 1000, note: 'F at 3 A in mN' },
    { v: 16, calc: () => 4 * 0.04 * 0.1 * 1000, note: 'F at 4 A, 4 cm, 2 pairs in mN' },
    { v: 20, calc: () => 5 * 0.04 * 0.1 * 1000, note: 'F at 5 A in mN' },
    { v: 32, calc: () => 4 * 0.08 * 0.1 * 1000, note: 'F at 8 cm in mN' },
    { v: 24, calc: () => 4 * 0.04 * 0.15 * 1000, note: 'F at 3 pairs in mN' },
    { v: 0.08, calc: () => 8 / 100, note: '8 cm in m' },
    { v: 0.032, calc: () => 4 * 0.08 * 0.1, note: 'F in N' },
    { v: 0.04, calc: () => 4 / 100, note: '4 cm in m' },
    { v: 0.016, calc: () => 16 / 1000, note: '16 mN in N' },
    { v: 0.1, calc: () => 0.016 / (4 * 0.04), note: 'B from table row' },
    { v: 0.1, calc: () => 2 * 0.1 * 0.5, note: 'quiz 1 in N; also 5*0.2*0.1' },
    { v: 0.05, calc: () => 5 * 0.2 * 0.1 * Math.sin(Math.PI / 6), note: 'quiz 3 in N' },
    { v: 0.087, calc: () => 5 * 0.2 * 0.1 * Math.cos(Math.PI / 6), note: 'quiz 3 wrong option cos' },
    { v: 0.2, calc: () => 20 / 100, note: '20 cm in m' },
    { v: 2.5, calc: () => 2 * 0.5 * 2.5, note: 'quiz 1 distractor (given)' },
    { v: 10, calc: () => 2 * 10 * 0.5, note: 'quiz 1 wrong (cm not converted)' },
    { v: 0.01, calc: () => 0.1 / 10, note: 'quiz 1 distractor (given)' },
    { v: 0.5, calc: () => Math.sin(Math.PI / 6), note: 'sin 30°' },
    { v: 30, calc: () => 30, note: 'angle in degrees (given)' },
    { v: 90, calc: () => 90, note: 'right angle (given)' }
  ]
});
