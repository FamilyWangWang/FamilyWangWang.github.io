/* S-D02 · Wissen: Mechanische Wellen / 机械波 / Mechanical waves */
Lab.deep({
  id: 'S-D02',
  lead: {
    de: 'Eine [[welle|mechanische Welle]] ist eine Schwingung, die von Teilchen zu Teilchen weitergereicht wird. Die Störung wandert, die Teilchen bleiben im Mittel an ihrem Platz. Wie weit sie in jeder Sekunde kommt, hängt vom Wellenträger ab – und es gilt **c = λ · f**.',
    zh: '机械[[welle]]就是在质点之间一个接一个传递下去的振动。扰动在向前走，质点平均来说却留在原处。扰动每秒走多远，由传播波的介质决定——并且有 **c = λ · f**。',
    en: 'A mechanical [[welle]] is an oscillation that is handed on from particle to particle. The disturbance travels, while on average the particles stay where they are. How far it gets each second depends on the medium – and **c = λ · f**.'
  },
  seen: {
    de: `Vor dir stand die Wellenmaschine: 3 m lang, viele gekoppelte Teilchen, eines davon rot. Du hast die Welle mit 1 Hz gestartet. Der Anfang ging auf und ab, und nacheinander machten die Teilchen mit. Das rote sitzt 1 m vom Anfang entfernt: Es machte erst später mit. Bei 1,2 m/s sind das rechnerisch rund 0,83 s, und bis zum Ende braucht die Welle 2,5 s. Die Wellenberge liefen nach rechts, das rote Teilchen nur auf und ab.

Dann hast du bei normaler Spannung drei Frequenzen eingestellt und die Werte eingetragen:

<table><tr><th>f</th><th>λ</th><th>λ · f</th></tr><tr><td>0,5 Hz</td><td>2,4 m</td><td>1,2 m/s</td></tr><tr><td>1 Hz</td><td>1,2 m</td><td>1,2 m/s</td></tr><tr><td>2 Hz</td><td>0,6 m</td><td>1,2 m/s</td></tr></table>

Danach hast du die Maschine 4-mal so stark gespannt. Bei 1 Hz wuchs die [[wellenlaenge]] von 1,2 m auf 2,4 m: Die Welle lief nun mit 2,4 m/s und braucht bis zum Ende nur noch 1,25 s.

Zum Schluss wurde der Anfang längs hin und her bewegt. Jetzt rückten die Teilchen an manchen Stellen dicht zusammen und an anderen weit auseinander, und dieses Muster lief durch die Kette.`,
    zh: `你面前是波动演示仪：长 3 m，由许多相互耦合的质点组成，其中一个是红色的。你用 1 Hz 开始产生波。起端上下运动，各个质点依次跟着动起来。红色质点离起端 1 m：它晚一些才动起来：按 1.2 m/s 计算，大约晚 0.83 s，波传到末端则需要 2.5 s。波峰向右移动，红色质点只是上下运动。

接着，你在正常张紧下设置了三个频率，并记录了数据：

<table><tr><th>f</th><th>λ</th><th>λ · f</th></tr><tr><td>0.5 Hz</td><td>2.4 m</td><td>1.2 m/s</td></tr><tr><td>1 Hz</td><td>1.2 m</td><td>1.2 m/s</td></tr><tr><td>2 Hz</td><td>0.6 m</td><td>1.2 m/s</td></tr></table>

然后你把演示仪绷紧到原来的 4 倍。在 1 Hz 时，[[wellenlaenge]]从 1.2 m 变为 2.4 m：波现在以 2.4 m/s 的速度传播，传到末端只需 1.25 s。

最后，起端沿长度方向来回运动。这时质点在有些地方挤得很密，在另一些地方分得很开，这个疏密图样沿着这串质点向前传播。`,
    en: `In front of you was the wave machine: 3 m long, many coupled particles, one of them red. You started the wave at 1 Hz. The start moved up and down, and one after another the particles joined in. The red one sits 1 m from the start: it joined in only later: at 1.2 m/s this works out to about 0.83 s, and the wave needs 2.5 s to reach the end. The crests ran to the right, the red particle only went up and down.

Then, with normal tension, you set three frequencies and recorded the values:

<table><tr><th>f</th><th>λ</th><th>λ · f</th></tr><tr><td>0.5 Hz</td><td>2.4 m</td><td>1.2 m/s</td></tr><tr><td>1 Hz</td><td>1.2 m</td><td>1.2 m/s</td></tr><tr><td>2 Hz</td><td>0.6 m</td><td>1.2 m/s</td></tr></table>

After that you tightened the machine to 4 times the tension. At 1 Hz the [[wellenlaenge]] grew from 1.2 m to 2.4 m: the wave now travelled at 2.4 m/s and needs only 1.25 s to reach the end.

Finally the start was moved to and fro along the chain. Now the particles bunched closely together in some places and spread far apart in others, and this pattern ran along the chain.`
  },
  why: {
    de: `Jedes Teilchen ist mit seinen Nachbarn verbunden. Wird das erste ausgelenkt, zieht die Kopplung am zweiten. Dieses hat aber eine Masse und ist träge: Es kommt nicht sofort in Bewegung, sondern etwas später. Dann zieht es am dritten, und so weiter. Aus vielen kleinen Verspätungen entsteht die Laufzeit der Welle.

Jedes Teilchen wiederholt also die Schwingung des Anfangs, mit derselben [[frequenz]], nur zeitlich verschoben. Stell dir eine La-Ola-Welle im Stadion vor: Die Welle läuft um das ganze Rund, aber jeder Zuschauer steht nur auf und setzt sich wieder. Anders als in der Wellenmaschine zieht dort allerdings niemand am Nachbarn – jeder reagiert, weil er es sieht.

Weitergegeben wird **Energie**: Der Antrieb verrichtet Arbeit am ersten Teilchen, und kurze Zeit später bewegt sich diese Energie schon weit entfernt.

Wie schnell das geht, entscheidet der **Wellenträger**. Eine stärkere Spannung bedeutet größere Rückstellkräfte: Der Nachbar wird kräftiger beschleunigt, die Welle läuft schneller. Schwerere Teilchen sind träger, die Welle läuft langsamer. Der Antrieb kann daran nichts ändern. Er legt nur fest, **wie oft** pro Sekunde ein neuer Wellenberg losgeschickt wird.

Bei der [[transversalwelle]] schwingen die Teilchen quer zur Ausbreitungsrichtung. Bei der [[longitudinalwelle]] schwingen sie längs: Wo sie zusammenrücken, entsteht eine Verdichtung, wo sie auseinanderrücken, eine Verdünnung. So breitet sich auch der [[schall|Schall]] in Luft aus.`,
    zh: `每个质点都和相邻的质点连在一起。第一个质点偏离原位，这种耦合就去拉第二个。但第二个质点有质量、有惯性：它不会立刻动起来，而是稍晚一点才动。然后它再去拉第三个，依此类推。许许多多小小的延迟加起来，就是波传播所用的时间。

所以每个质点都在重复起端的振动，[[frequenz]]相同，只是时间上错后了。可以想想体育场里的“人浪”：人浪绕场一周，但每个观众只是站起来又坐下。不过和波动演示仪不同，那里没有人拉旁边的人——每个人是看到了才做动作。

传递下去的是**能量**：驱动装置对第一个质点做功，过一小会儿，这份能量已经出现在很远的地方。

传得多快，由**介质**决定。张紧程度越大，回复力越大：相邻质点被更猛地加速，波跑得更快。质点越重，惯性越大，波跑得越慢。驱动装置改变不了这一点，它只决定每秒**发出几个**新的波峰。

在[[transversalwelle]]中，质点的振动方向与传播方向垂直。在[[longitudinalwelle]]中，质点沿传播方向振动：质点靠拢处形成密部，分开处形成疏部。空气中的[[schall]]也是这样传播的。`,
    en: `Each particle is connected to its neighbours. When the first is displaced, the coupling pulls on the second. But that one has mass and is inert: it does not move at once, only a little later. Then it pulls on the third, and so on. All these small delays add up to the travel time of the wave.

So every particle repeats the oscillation of the start, with the same [[frequenz]], only later in time. Think of a Mexican wave in a stadium: the wave runs all the way round, but each spectator only stands up and sits down again. Unlike in the wave machine, though, nobody there pulls on a neighbour – people react because they see it.

What is passed on is **energy**: the drive does work on the first particle, and a short time later that energy is already moving far away.

How fast this happens is decided by the **medium**. More tension means larger restoring forces: the neighbour is accelerated more strongly, so the wave runs faster. Heavier particles are more inert, so the wave runs more slowly. The drive cannot change this. It only sets **how often** per second a new crest is sent off.

In a [[transversalwelle]] the particles oscillate across the direction of travel. In a [[longitudinalwelle]] they oscillate along it: where they move together there is a compression, where they move apart a rarefaction. This is also how [[schall]] travels in air.`
  },
  formula: {
    intro: {
      de: 'Während der Anfang genau eine Schwingung macht, vergeht eine [[periodendauer]] T. In dieser Zeit rückt die Welle um genau eine Wellenlänge λ vor. Geschwindigkeit ist Weg durch Zeit, also c = λ / T. Mit f = 1 / T wird daraus:',
      zh: '起端完成一次完整振动，经过的时间是一个[[periodendauer]] T。在这段时间里，波正好向前传播一个波长 λ。速度等于路程除以时间，所以 c = λ / T。再代入 f = 1 / T，就得到：',
      en: 'While the start makes exactly one oscillation, one [[periodendauer]] T passes. In this time the wave advances by exactly one wavelength λ. Speed is distance divided by time, so c = λ / T. With f = 1 / T this becomes:'
    },
    eq: 'c = λ · f',
    read: {
      de: '„c gleich Lambda mal f“: Die [[ausbreitungsgeschwindigkeit]] ist Wellenlänge mal Frequenz.',
      zh: '“c 等于 lambda 乘 f”：[[ausbreitungsgeschwindigkeit]]等于波长乘以频率。',
      en: '"c equals lambda times f": the [[ausbreitungsgeschwindigkeit]] is wavelength times frequency.'
    },
    symbols: [
      ['c', { de: 'Ausbreitungsgeschwindigkeit in m/s', zh: '波速，单位 m/s', en: 'wave speed in m/s' }],
      ['λ', { de: 'Wellenlänge in m: Abstand benachbarter Teilchen im gleichen Schwingungszustand, z. B. von Wellenberg zu Wellenberg', zh: '波长，单位 m：振动状态相同的相邻质点间的距离，例如相邻两个波峰之间', en: 'wavelength in m: distance between neighbouring particles in the same state of oscillation, e.g. from crest to crest' }],
      ['f', { de: 'Frequenz in Hz = 1/s', zh: '频率，单位 Hz = 1/s', en: 'frequency in Hz = 1/s' }],
      ['T', { de: 'Periodendauer in s, T = 1 / f', zh: '周期，单位 s，T = 1 / f', en: 'period in s, T = 1 / f' }]
    ],
    example: {
      de: 'Normale Spannung, f = 0,5 Hz: T = 2 s. Die Welle hat c = 1,2 m/s, also ist λ = c / f = 1,2 m/s / 0,5 Hz = 2,4 m.\n\n4-fache Spannung, f = 1 Hz: λ = 2,4 m/s / 1 Hz = 2,4 m. Die Wellenlänge ist dieselbe, die Welle aber eine andere: Sie schwingt doppelt so oft und läuft doppelt so schnell.',
      zh: '正常张紧，f = 0.5 Hz：T = 2 s。波速 c = 1.2 m/s，所以 λ = c / f = 1.2 m/s ÷ 0.5 Hz = 2.4 m。\n\n4 倍张紧，f = 1 Hz：λ = 2.4 m/s ÷ 1 Hz = 2.4 m。波长相同，却是不同的波：它振动的次数多一倍，传播速度也快一倍。',
      en: 'Normal tension, f = 0.5 Hz: T = 2 s. The wave has c = 1.2 m/s, so λ = c / f = 1.2 m/s ÷ 0.5 Hz = 2.4 m.\n\n4 times the tension, f = 1 Hz: λ = 2.4 m/s ÷ 1 Hz = 2.4 m. The wavelength is the same but the wave is not: it oscillates twice as often and travels twice as fast.'
    },
    deeper: {
      de: 'Schwingt der Anfang sinusförmig mit der [[amplitude]] A und geht nichts verloren, dann macht ein Teilchen am Ort x dasselbe wie der Anfang, nur um die Laufzeit x / c später: y(x, t) = A · sin(2π f · (t − x / c)), gültig sobald die Welle dort angekommen ist (x < c · t). Davor ist y = 0.\n\nFür ein gespanntes Seil gilt c = √(F/μ). Die 4-fache Spannkraft F liefert wegen √4 = 2 die doppelte Geschwindigkeit – so wie in deiner Messung.',
      zh: '如果起端以[[amplitude]] A 作正弦振动，且没有能量损耗，那么位置 x 处的质点做的动作和起端完全一样，只是晚了传播时间 x / c：y(x, t) = A · sin(2π f · (t − x / c))，在波已经到达该处时成立（x < c · t）。在此之前 y = 0。\n\n对于绷紧的绳子，c = √(F/μ)。张力 F 变为 4 倍，因为 √4 = 2，波速变为 2 倍——和你的测量一致。',
      en: 'If the start oscillates sinusoidally with [[amplitude]] A and nothing is lost, a particle at position x does the same as the start, only later by the travel time x / c: y(x, t) = A · sin(2π f · (t − x / c)), valid once the wave has arrived there (x < c · t). Before that y = 0.\n\nFor a stretched rope c = √(F/μ). Because √4 = 2, four times the tension force F gives twice the speed – just as in your measurement.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Welle trägt die Teilchen mit sich fort.“', zh: '“波带着质点一起往前走。”', en: '"The wave carries the particles along with it."' },
      fix: { de: 'Das rote Teilchen ist nie mit der Welle davongewandert. Es schwingt um seinen Platz. Fort läuft nur der Schwingungszustand – und mit ihm die Energie.', zh: '红色质点从来没有随着波移走。它只在自己的位置附近振动。向前传播的只是振动状态——能量也随之传走。', en: 'The red particle never travelled away with the wave. It oscillates about its place. Only the state of oscillation travels on – and the energy with it.' }
    },
    {
      claim: { de: '„Wenn ich schneller wackle, läuft die Welle schneller.“', zh: '“我抖得越快，波就传得越快。”', en: '"If I shake faster, the wave travels faster."' },
      fix: { de: 'Bei 0,5 Hz, 1 Hz und 2 Hz blieb es bei 1,2 m/s. Hier macht eine höhere Frequenz nur die Wellenlänge kürzer. Schneller wurde die Welle erst, als du den Wellenträger verändert hast.', zh: '在 0.5 Hz、1 Hz 和 2 Hz 时，波速一直是 1.2 m/s。在这里，频率提高只会使波长变短。只有当你改变了介质，波才变快。', en: 'At 0.5 Hz, 1 Hz and 2 Hz it stayed at 1.2 m/s. Here a higher frequency only makes the wavelength shorter. The wave only became faster when you changed the medium.' }
    },
    {
      claim: { de: '„Die Wellengeschwindigkeit ist die Geschwindigkeit der Teilchen.“', zh: '“波速就是质点运动的速度。”', en: '"The wave speed is the speed of the particles."' },
      fix: { de: 'Das sind zwei verschiedene Dinge. c ist bei festem Wellenträger konstant. Ein Teilchen ändert dagegen ständig sein Tempo: An den Umkehrpunkten steht es kurz still, in der Mitte ist es am schnellsten.', zh: '这是两回事。介质一定时，c 是恒定的。而质点的快慢一直在变：在最远点瞬间静止，经过平衡位置时最快。', en: 'These are two different things. For a given medium, c is constant. A particle, however, keeps changing its speed: at the turning points it stands still for an instant, in the middle it is fastest.' }
    },
    {
      claim: { de: '„Eine Longitudinalwelle sieht man als Berge und Täler.“', zh: '“纵波看起来就是波峰和波谷。”', en: '"A longitudinal wave shows up as crests and troughs."' },
      fix: { de: 'Die Teilchen verlassen die Linie nicht. Man sieht Verdichtungen und Verdünnungen. Die Wellenlänge ist dann der Abstand zweier benachbarter Verdichtungen. Berge und Täler in einem Diagramm zum Schall stellen den Druck oder die Auslenkung dar, nicht die Form der Luft.', zh: '质点并没有离开那条直线。看到的是密部和疏部，此时波长是相邻两个密部之间的距离。声音图像里的“峰和谷”表示的是压强或位移，并不是空气的形状。', en: 'The particles do not leave the line. What you see are compressions and rarefactions, and the wavelength is the distance between two neighbouring compressions. Crests and troughs in a graph of sound show pressure or displacement, not the shape of the air.' }
    }
  ],
  life: {
    de: `**Schall:** Spricht jemand mit dir, erreicht die Stimme dein Ohr als Longitudinalwelle in Luft, bei 20 °C mit etwa 343 m/s.

**Erdbeben:** Vom Bebenherd laufen Longitudinalwellen (P-Wellen) und Transversalwellen (S-Wellen) durch das Gestein. Die P-Wellen sind schneller und kommen zuerst an. S-Wellen kommen durch Flüssigkeiten nicht hindurch – das verrät etwas über das Erdinnere.

**Musikinstrumente:** Eine Gitarrensaite spannst du beim Stimmen stärker oder schwächer. Damit änderst du c auf der Saite und so die Tonhöhe.

Auf deiner Wellenmaschine kam die Welle am Ende nicht zurück. Was passiert, wenn sie reflektiert wird und auf die nachfolgende trifft, zeigt die nächste Lektion: **Überlagerung und stehende Wellen**.`,
    zh: `**声音：**有人和你说话时，声音以空气中纵波的形式传到你的耳朵，20 °C 时波速约为 343 m/s。

**地震：**从震源出发，纵波（P 波）和横波（S 波）在岩石中传播。P 波更快，最先到达。S 波无法穿过液体——这透露了地球内部的信息。

**乐器：**给吉他调音时，你把琴弦拧紧或放松。这改变了弦上的波速 c，从而改变音调。

在你的波动演示仪上，波到末端后没有返回。如果波被反射回来，与后面的波相遇，会发生什么？下一课会告诉你：**波的叠加与驻波**。`,
    en: `**Sound:** when someone talks to you, the voice reaches your ear as a longitudinal wave in air, at about 343 m/s at 20 °C.

**Earthquakes:** longitudinal waves (P waves) and transverse waves (S waves) travel from the source through the rock. The P waves are faster and arrive first. S waves cannot pass through liquids – which tells us something about the inside of the Earth.

**Musical instruments:** when tuning a guitar you tighten or loosen a string. That changes c on the string and therefore the pitch.

On your wave machine the wave did not come back from the end. What happens when it is reflected and meets the wave coming after it is shown in the next lesson: **Superposition and standing waves**.`
  },
  quiz: [
    {
      q: { de: 'Wellenmaschine mit normaler Spannung, 1 Hz; die Welle ist am Ende angekommen. Welchen Abstand haben zwei Teilchen, die stets genau entgegengesetzt schwingen?', zh: '波动演示仪正常张紧，1 Hz，波已传到末端。哪个间距的两个质点总是沿完全相反的方向振动？', en: 'Wave machine with normal tension, 1 Hz; the wave has reached the end. How far apart are two particles that always oscillate exactly opposite to each other?' },
      options: [{ de: '0,6 m', zh: '0.6 m', en: '0.6 m' }, { de: '1,2 m', zh: '1.2 m', en: '1.2 m' }, { de: '2,4 m', zh: '2.4 m', en: '2.4 m' }],
      answer: 0,
      explain: { de: 'λ = 1,2 m. Im Abstand λ / 2 = 0,6 m ist eines gerade auf dem Berg, wenn das andere im Tal ist. Bei 1,2 m und 2,4 m schwingen sie im Gleichtakt.', zh: 'λ = 1.2 m。相距 λ / 2 = 0.6 m 时，一个在波峰，另一个正好在波谷。相距 1.2 m 或 2.4 m 时，它们步调一致。', en: 'λ = 1.2 m. At a distance of λ / 2 = 0.6 m one is at a crest when the other is in a trough. At 1.2 m and 2.4 m they move in step.' }
    },
    {
      q: { de: 'Normale Spannung (c = 1,2 m/s). Wann nach dem Start beginnt ein Teilchen, das 1,8 m vom Anfang entfernt ist, sich zu bewegen?', zh: '正常张紧（c = 1.2 m/s）。离起端 1.8 m 的质点，在开始后多久才动起来？', en: 'Normal tension (c = 1.2 m/s). When after the start does a particle 1.8 m from the beginning start to move?' },
      options: [{ de: 'Nach 1,5 s', zh: '1.5 s 后', en: 'After 1.5 s' }, { de: 'Sofort', zh: '立刻', en: 'At once' }, { de: 'Nach 2,16 s', zh: '2.16 s 后', en: 'After 2.16 s' }],
      answer: 0,
      explain: { de: 't = x / c = 1,8 m / 1,2 m/s = 1,5 s. Die Störung braucht Zeit; multiplizieren darf man x und c hier nicht.', zh: 't = x / c = 1.8 m ÷ 1.2 m/s = 1.5 s。扰动传播需要时间；这里不能把 x 和 c 相乘。', en: 't = x / c = 1.8 m ÷ 1.2 m/s = 1.5 s. The disturbance needs time; multiplying x by c would be wrong.' }
    },
    {
      q: { de: 'Du spannst die Wellenmaschine 4-mal so stark und verdoppelst zugleich die Frequenz von 1 Hz auf 2 Hz. Was geschieht mit der Wellenlänge?', zh: '把演示仪绷紧到 4 倍，同时把频率从 1 Hz 加倍到 2 Hz。波长怎样变化？', en: 'You tighten the wave machine to 4 times the tension and at the same time double the frequency from 1 Hz to 2 Hz. What happens to the wavelength?' },
      options: [{ de: 'Sie bleibt 1,2 m.', zh: '保持 1.2 m。', en: 'It stays 1.2 m.' }, { de: 'Sie wächst auf 4,8 m.', zh: '增大到 4.8 m。', en: 'It grows to 4.8 m.' }, { de: 'Sie sinkt auf 0,6 m.', zh: '减小到 0.6 m。', en: 'It shrinks to 0.6 m.' }],
      answer: 0,
      explain: { de: 'c verdoppelt sich auf 2,4 m/s, f verdoppelt sich auf 2 Hz. λ = c / f = 2,4 m/s / 2 Hz = 1,2 m – beides hebt sich auf.', zh: 'c 加倍为 2.4 m/s，f 加倍为 2 Hz。λ = c / f = 2.4 m/s ÷ 2 Hz = 1.2 m——两个变化相互抵消。', en: 'c doubles to 2.4 m/s and f doubles to 2 Hz. λ = c / f = 2.4 m/s ÷ 2 Hz = 1.2 m – the two changes cancel.' }
    }
  ],
  ledger: [
    { v: 0.83, calc: () => 1 / 1.2, note: 'red particle (ball 20 of 0..60, 1 m) starts, s' },
    { v: 1, calc: () => 20 / 60 * 3, note: 'position of red particle, m' },
    { v: 2.5, calc: () => 3 / 1.2, note: 'arrival at end, normal, s' },
    { v: 1.25, calc: () => 3 / 2.4, note: 'arrival at end, 4x tension, s' },
    { v: 2.4, calc: () => 1.2 / 0.5, note: 'lambda 0.5 Hz, m' },
    { v: 1.2, calc: () => 1.2 / 1, note: 'lambda 1 Hz, m' },
    { v: 0.6, calc: () => 1.2 / 2, note: 'lambda 2 Hz, m' },
    { v: 1.2, calc: () => 2.4 * 0.5, note: 'lambda*f, m/s' },
    { v: 2.4, calc: () => 2.4 / 1, note: 'lambda 4x tension 1 Hz, m' },
    { v: 2.4, calc: () => 1.2 * Math.sqrt(4), note: 'c 4x tension, m/s' },
    { v: 2, calc: () => 1 / 0.5, note: 'T at 0.5 Hz, s' },
    { v: 1.5, calc: () => 1.8 / 1.2, note: 'quiz: travel time, s' },
    { v: 2.16, calc: () => 1.8 * 1.2, note: 'quiz distractor' },
    { v: 4.8, calc: () => 2.4 * 2, note: 'quiz distractor' },
    { v: 1.2, calc: () => 2.4 / 2, note: 'quiz: lambda 4x tension 2 Hz, m' }
  ]
});
