/* E-C17 · Wissen: Lautsprecher und Mikrofon / 扬声器与麦克风 / Loudspeaker and microphone */
Lab.deep({
  id: 'E-C17',
  lead: {
    de: 'Lautsprecher und dynamisches Mikrofon sind fast gleich gebaut: eine Spule im Feld eines Dauermagneten, fest verbunden mit einer Membran. Im Lautsprecher macht ein Strom die Spule zur Kraft-Quelle (**F = B · I · L**), im Mikrofon macht die Bewegung der Spule eine Spannung (**U = B · L · v**). Dieselbe Physik, nur in umgekehrter Richtung.',
    zh: '扬声器和动圈式麦克风的结构几乎一样：线圈处在永磁体的磁场中，并与振膜固定在一起。在扬声器里，电流使线圈受到力（**F = B · I · L**）；在麦克风里，线圈的运动产生电压（**U = B · L · v**）。同一种物理，只是方向相反。',
    en: 'A loudspeaker and a dynamic microphone are built almost the same way: a coil in the field of a permanent magnet, firmly attached to a diaphragm. In the loudspeaker a current makes the coil feel a force (**F = B · I · L**); in the microphone the motion of the coil creates a voltage (**U = B · L · v**). The same physics, just run in the opposite direction.'
  },
  seen: {
    de: `Im Labor sitzt die Schwingspule im [[magnetfeld]] eines Magneten. Die [[flussdichte|magnetische Flussdichte]] ist **B = 1 T**, und der Draht der Spule ist im Feld insgesamt **L = 5 m** lang. Das sind feste Werte des Labormodells, damit gilt: B · L = 5 T·m. Der Faktor 5 ist also eine Konstante dieses Labors, kein Wert eines echten Lautsprechers.

**Betrieb „Lautsprecher“:** Du hast den Strom durch die Schwingspule in Schritten von 0,05 A eingestellt. Das Labor zeigt die Kraft in Newton mit zwei Nachkommastellen. Du solltest mindestens 2 N erreichen:

<table><tr><th>Strom I</th><th>Kraft F</th></tr><tr><td>0,35 A</td><td>1,75 N</td></tr><tr><td>0,40 A</td><td>2,00 N</td></tr><tr><td>1,00 A</td><td>5,00 N</td></tr></table>

Bei 0,35 A fehlt noch etwas, bei 0,40 A sind genau 2 N erreicht. Ohne Strom keine Kraft; der größte Strom (1 A) liefert die größte Kraft (5 N). Je Ampere kommen immer 5 N dazu.

**Betrieb „Mikrofon“:** Jetzt stellst du die Geschwindigkeit der Membran in Schritten von 1 mm/s ein, und das Labor zeigt die induzierte Spannung in ganzen Millivolt:

<table><tr><th>Geschwindigkeit v</th><th>Spannung U</th></tr><tr><td>9 mm/s</td><td>45 mV</td></tr><tr><td>10 mm/s</td><td>50 mV</td></tr><tr><td>20 mm/s</td><td>100 mV</td></tr></table>

Bei 10 mm/s sind genau 50 mV erreicht, bei 9 mm/s nur 45 mV. Steht die Membran still (v = 0), zeigt das Labor keine Spannung. Doppelte Geschwindigkeit ergibt doppelte Spannung.

Am Anfang hast du vorhergesagt, was ein Kopfhörer-Lautsprecher am Mikrofoneingang macht. Das Labor zeigt das nicht; es folgt aus dem Bau: Er ist im Prinzip genauso gebaut wie ein Mikrofon und liefert ein (leises) Signal.`,
    zh: `实验室里，音圈处在磁铁的[[magnetfeld]]中。[[flussdichte|磁感应强度]]为 **B = 1 T**，线圈在磁场中的导线总长为 **L = 5 m**。这是实验室模型的固定值，因此 B · L = 5 T·m。系数 5 是本实验室的常数，并不是真实扬声器的数值。

**“扬声器”模式：** 你以 0.05 A 为一档调节通过音圈的电流，实验室以牛顿为单位显示力，保留两位小数。你要让力至少达到 2 N：

<table><tr><th>电流 I</th><th>力 F</th></tr><tr><td>0.35 A</td><td>1.75 N</td></tr><tr><td>0.40 A</td><td>2.00 N</td></tr><tr><td>1.00 A</td><td>5.00 N</td></tr></table>

0.35 A 时还差一点，0.40 A 时恰好达到 2 N。没有电流就没有力；最大电流（1 A）给出最大的力（5 N）。电流每增加 1 A，力就增加 5 N。

**“麦克风”模式：** 现在你以 1 mm/s 为一档调节振膜的速度，实验室以整毫伏为单位显示感应电压：

<table><tr><th>速度 v</th><th>电压 U</th></tr><tr><td>9 mm/s</td><td>45 mV</td></tr><tr><td>10 mm/s</td><td>50 mV</td></tr><tr><td>20 mm/s</td><td>100 mV</td></tr></table>

10 mm/s 时恰好达到 50 mV，9 mm/s 时只有 45 mV。振膜静止（v = 0）时，实验室显示没有电压。速度加倍，电压也加倍。

一开始你预测过耳机扬声器接在麦克风输入端会怎样。实验室并不显示这一点，它是由结构推出的：它原理上和麦克风构造相同，能给出（较弱的）信号。`,
    en: `In the lab the voice coil sits in the [[magnetfeld|magnetic field]] of a magnet. The [[flussdichte|magnetic flux density]] is **B = 1 T**, and the wire of the coil has a total length of **L = 5 m** in the field. These are fixed values of the lab model, so B · L = 5 T·m. The factor 5 is a constant of this lab, not a value of a real loudspeaker.

**"Loudspeaker" use:** You set the current through the voice coil in steps of 0.05 A, and the lab shows the force in newtons with two decimals. You had to reach at least 2 N:

<table><tr><th>current I</th><th>force F</th></tr><tr><td>0.35 A</td><td>1.75 N</td></tr><tr><td>0.40 A</td><td>2.00 N</td></tr><tr><td>1.00 A</td><td>5.00 N</td></tr></table>

At 0.35 A something is still missing; at 0.40 A exactly 2 N is reached. No current, no force; the largest current (1 A) gives the largest force (5 N). Every extra ampere adds 5 N.

**"Microphone" use:** Now you set the speed of the diaphragm in steps of 1 mm/s, and the lab shows the induced voltage in whole millivolts:

<table><tr><th>speed v</th><th>voltage U</th></tr><tr><td>9 mm/s</td><td>45 mV</td></tr><tr><td>10 mm/s</td><td>50 mV</td></tr><tr><td>20 mm/s</td><td>100 mV</td></tr></table>

At 10 mm/s exactly 50 mV is reached, at 9 mm/s only 45 mV. If the diaphragm stands still (v = 0), the lab shows no voltage. Double the speed gives double the voltage.

At the start you predicted what a headphone speaker does at a microphone input. The lab does not show this; it follows from the construction: in principle it is built like a microphone and gives a (quiet) signal.`
  },
  why: {
    de: `**Lautsprecher.** In einem Draht, der im Magnetfeld liegt, bewegen sich beim Stromfluss Ladungen. Auf bewegte Ladungen wirkt im Magnetfeld eine Kraft, und sie überträgt sich auf den Draht. Je mehr Strom, je stärker das Feld und je mehr Draht im Feld liegt, desto größer die Kraft: F = B · I · L. Wechselt der Strom im Takt der Musik zwischen den Richtungen, wechselt auch die Kraft ihre Richtung. Die Spule und die Membran schwingen hin und her und schieben die Luft vor sich her – das hörst du als Schall.

**Mikrofon.** Hier läuft es umgekehrt: Schall trifft auf die Membran und bewegt sie samt Spule durch das Magnetfeld. Die Ladungen im Draht werden mitbewegt, es wird eine Spannung induziert (das kennst du schon als [[induktion]]). Je schneller die Membran, desto größer die Spannung: U = B · L · v. Weil die Membran vor- und zurückschwingt, wechselt mit der Bewegungsrichtung die Polung: Das Mikrofon liefert eine Wechselspannung im Takt des Schalls.

**Warum zwei Seiten derselben Physik?** In beiden Formeln steht dieselbe Größe B · L, hier 1 T · 5 m = 5 T·m. Sie koppelt Elektrik und Mechanik (im Labor fest 5 T·m). Im Lautsprecher übersetzt sie Strom in Kraft (5 N je Ampere), im Mikrofon Geschwindigkeit in Spannung (5 mV je mm/s).

Energie: Der Lautsprecher macht aus elektrischer Energie Bewegung und Schall, das Mikrofon aus Schall elektrische Energie.`,
    zh: `**扬声器。** 通电的导线放在磁场中时，导线中的电荷在运动。磁场对运动电荷施力，这个力传给导线。电流越大、磁场越强、处在磁场中的导线越长，力就越大：F = B · I · L。电流按音乐的节奏来回改变方向，力的方向也随之改变。线圈和振膜来回振动，推动前面的空气——你听到的就是声音。

**麦克风。** 这里正好反过来。声音撞击振膜，带着线圈一起在磁场中运动。导线中的电荷也随之运动，于是感应出电压（这就是你已学过的[[induktion]]）。振膜越快，电压越大：U = B · L · v。因为振膜来回振动，运动方向不断改变，电压的极性也随之改变。所以麦克风输出的是随声音节拍变化的交流电压。

**为什么是同一物理的两面？** 两个公式里都有同一个量 B · L，这里是 1 T · 5 m = 5 T·m。它是电与力学之间的“耦合”。在扬声器里它把电流变成力（每安培 5 N），在麦克风里把速度变成电压（每 mm/s 5 mV）。

两种设备都在两种能量形式之间转换：扬声器把电能变成运动和声能，麦克风把声能变成电能。`,
    en: `**Loudspeaker.** In a wire lying in a magnetic field, charges move when current flows. A force acts on moving charges in a magnetic field, and it is passed on to the wire. The more current, the stronger the field and the more wire in the field, the bigger the force: F = B · I · L. If the current changes direction back and forth in time with the music, the force changes direction too. The coil and diaphragm vibrate back and forth and push the air in front of them – that is what you hear as sound.

**Microphone.** Here it works the other way round. Sound hits the diaphragm and moves it, with the coil, through the magnetic field. The charges in the wire are carried along, and a voltage is induced (you already know this as [[induktion]]). The faster the diaphragm, the bigger the voltage: U = B · L · v. Because the diaphragm swings back and forth, its direction of motion keeps changing, and so does the polarity of the voltage. So the microphone delivers an alternating voltage that follows the sound in time.

**Why two sides of the same physics?** Both formulas contain the same quantity B · L, here 1 T · 5 m = 5 T·m. It is the "link" between electricity and mechanics. In the loudspeaker it turns current into force (5 N per ampere), in the microphone speed into voltage (5 mV per mm/s).

Both devices convert energy between two forms: the loudspeaker turns electrical energy into motion and sound energy, the microphone turns sound energy into electrical energy.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln mit demselben Faktor B · L. Die erste gilt für den Lautsprecher, die zweite für das Mikrofon. Beide sind „je mehr – desto mehr“: Die Größen sind [[proportional]].',
      zh: '两个公式里有同一个因子 B · L。第一个适用于扬声器，第二个适用于麦克风。两者都是“越多——越多”：这些量[[proportional]]。',
      en: 'Two formulas with the same factor B · L. The first applies to the loudspeaker, the second to the microphone. Both are "the more – the more": the quantities are [[proportional]].'
    },
    eq: 'F = B · I · L   und   U = B · L · v',
    read: {
      de: 'Kraft gleich Flussdichte mal Stromstärke mal Drahtlänge im Feld; Spannung gleich Flussdichte mal Drahtlänge mal Geschwindigkeit. Beide gelten, wenn der Draht senkrecht zum Feld liegt und sich (beim Mikrofon) senkrecht dazu bewegt.',
      zh: '力等于磁感应强度乘电流乘磁场中的导线长度；电压等于磁感应强度乘导线长度乘速度。这里两个公式成立的前提是：导线垂直于磁场，（麦克风中）运动方向也垂直于磁场。',
      en: 'force equals flux density times current times wire length in the field; voltage equals flux density times wire length times speed. Both formulas hold here when the wire is perpendicular to the field and (for the microphone) moves perpendicular to the field.'
    },
    symbols: [
      ['F', { de: 'Kraft auf die Spule in Newton (N)', zh: '线圈受到的力，单位牛顿（N）', en: 'force on the coil in newtons (N)' }],
      ['U', { de: 'induzierte Spannung in Volt (V)', zh: '感应电压，单位伏特（V）', en: 'induced voltage in volts (V)' }],
      ['B', { de: 'magnetische Flussdichte in Tesla (T); im Labor 1 T', zh: '磁感应强度，单位特斯拉（T）；实验室中为 1 T', en: 'magnetic flux density in tesla (T); in the lab 1 T' }],
      ['I', { de: 'Stromstärke durch die Spule in Ampere (A)', zh: '通过线圈的电流，单位安培（A）', en: 'current through the coil in amperes (A)' }],
      ['L', { de: 'Länge des Drahts im Feld in Metern (m); im Labor 5 m', zh: '磁场中的导线长度，单位米（m）；实验室中为 5 m', en: 'length of wire in the field in metres (m); in the lab 5 m' }],
      ['v', { de: 'Geschwindigkeit der Membran in Metern pro Sekunde (m/s)', zh: '振膜的速度，单位米每秒（m/s）', en: 'speed of the diaphragm in metres per second (m/s)' }]
    ],
    example: {
      de: `**Lautsprecher:** Bei I = 0,4 A ist F = 1 T · 0,4 A · 5 m = **2 N**. Bei der doppelten Stromstärke, 0,8 A, gilt F = 1 T · 0,8 A · 5 m = **4 N**.

**Mikrofon:** Hier muss die Geschwindigkeit in m/s eingesetzt werden. 10 mm/s = 0,01 m/s. Dann ist U = 1 T · 5 m · 0,01 m/s = 0,05 V = **50 mV**. Bei 20 mm/s ergeben sich U = 1 T · 5 m · 0,02 m/s = 0,1 V = **100 mV**.

Achtung: Das Labor zeigt mm/s an. Ohne Umrechnung in m/s liegt man um den Faktor 1000 daneben.`,
      zh: `**扬声器：** I = 0.4 A 时，F = 1 T · 0.4 A · 5 m = **2 N**。电流加倍到 0.8 A 时，F = 1 T · 0.8 A · 5 m = **4 N**。

**麦克风：** 这里速度必须以 m/s 代入。10 mm/s = 0.01 m/s。于是 U = 1 T · 5 m · 0.01 m/s = 0.05 V = **50 mV**。20 mm/s 时 U = 1 T · 5 m · 0.02 m/s = 0.1 V = **100 mV**。

注意：实验室里速度以 mm/s 显示。如果不换算就代入 mm/s，结果会差 1000 倍。`,
      en: `**Loudspeaker:** At I = 0.4 A, F = 1 T · 0.4 A · 5 m = **2 N**. At double the current, 0.8 A, F = 1 T · 0.8 A · 5 m = **4 N**.

**Microphone:** Here the speed must be put in in m/s. 10 mm/s = 0.01 m/s. Then U = 1 T · 5 m · 0.01 m/s = 0.05 V = **50 mV**. At 20 mm/s, U = 1 T · 5 m · 0.02 m/s = 0.1 V = **100 mV**.

Important: the lab shows the speed in mm/s. Anyone who puts in mm/s without converting is off by a factor of 1000.`
    },
    deeper: {
      de: 'Ein Mikrofon liefert die Spannung nur, solange sich die Membran bewegt. Schließt man ein Gerät an, fließt ein (kleiner) Strom durch die Spule, und im Magnetfeld wirkt dann auf die Spule eine Kraft, die ihre Bewegung bremst. Genau diese Rückwirkung ist der Grund, warum beim Mikrofon Energie umgewandelt wird: Die Schallwelle muss Arbeit gegen diese Kraft verrichten. Ein Lautsprecher, dessen Spule sich bewegt, induziert umgekehrt auch selbst eine Spannung – beide Effekte treten in beiden Geräten gleichzeitig auf.',
      zh: '麦克风只有在振膜运动时才有电压。接上设备后，会有（很小的）电流通过线圈，磁场就对线圈产生一个阻碍其运动的力。正是这种反作用使得麦克风中发生能量转换：声波必须克服这个力做功。反过来，扬声器的线圈运动时，自己也会感应出电压——这两种效应在两种设备中同时存在。',
      en: 'A microphone delivers voltage only while the diaphragm moves. When a device is connected, a (small) current flows through the coil, and in the magnetic field a force then acts on the coil that brakes its motion. This reaction is exactly why energy is converted in the microphone: the sound wave must do work against this force. Conversely, the moving coil of a loudspeaker also induces a voltage of its own – both effects occur in both devices at the same time.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Lautsprecher kann nur Strom in Schall umwandeln, als Mikrofon geht er nicht.“', zh: '“扬声器只能把电流变成声音，不能当麦克风用。”', en: '"A loudspeaker can only turn current into sound; it cannot work as a microphone."' },
      fix: {
        de: 'Der Aufbau ist im Prinzip derselbe: Spule, Magnet, Membran. Bewegt Schall die Membran, wird in der Spule eine Spannung induziert. Das Signal ist meist leise und der Klang schlechter als bei einem echten Mikrofon.',
        zh: '结构原理上是一样的：线圈、磁铁、振膜。声音使振膜运动，线圈中就感应出电压。信号通常很弱，音质也不如专门制造的麦克风。',
        en: 'The construction is the same in principle: coil, magnet, diaphragm. If sound moves the diaphragm, a voltage is induced in the coil. The signal is usually quiet and the sound worse than in a purpose-built microphone.'
      }
    },
    {
      claim: { de: '„Ein dynamisches Mikrofon braucht eine Batterie, die die Spannung liefert.“', zh: '“动圈式麦克风需要电池来提供电压。”', en: '"A dynamic microphone needs a battery to supply the voltage."' },
      fix: {
        de: 'Die Spannung entsteht durch die Bewegung der Spule im Magnetfeld (U = B · L · v), ganz ohne Batterie. Die Energie liefert der Schall.',
        zh: '电压是由线圈在磁场中的运动产生的（U = B · L · v），完全不需要电池。能量由声音提供。',
        en: 'The voltage comes from the motion of the coil in the magnetic field (U = B · L · v), with no battery at all. The energy comes from the sound.'
      }
    },
    {
      claim: { de: '„Solange der Magnet da ist, liefert das Mikrofon Spannung – auch wenn die Membran stillsteht.“', zh: '“只要磁铁在，麦克风就有电压——即使振膜静止。”', en: '"As long as the magnet is there, the microphone delivers voltage – even when the diaphragm stands still."' },
      fix: {
        de: 'Es zählt die Geschwindigkeit: Bei v = 0 ist U = B · L · 0 = 0. Das Magnetfeld allein erzeugt nichts, erst die Bewegung der Spule darin.',
        zh: '关键是速度：v = 0 时 U = B · L · 0 = 0。仅有磁场并不产生电压，还需要线圈在其中运动。',
        en: 'What counts is the speed: at v = 0, U = B · L · 0 = 0. The magnetic field alone creates nothing; the coil has to move in it.'
      }
    },
    {
      claim: { de: '„Ein größerer Strom im Lautsprecher macht den Ton höher.“', zh: '“扬声器中的电流越大，音调越高。”', en: '"A bigger current in the loudspeaker makes the tone higher."' },
      fix: {
        de: 'Die Stärke des Stroms bestimmt die Kraft, mit der die Membran angetrieben wird: mehr Strom, größere Kraft, lauterer Ton. Die Tonhöhe legt fest, wie schnell der Strom sein Vorzeichen wechselt, also seine Frequenz.',
        zh: '电流的大小决定驱动振膜的力：电流越大，力越大，声音越响。音调则取决于电流改变方向的快慢，也就是它的频率。',
        en: 'The size of the current determines the force that drives the diaphragm: more current, bigger force, louder sound. The pitch depends on how fast the current changes sign, that is, on its frequency.'
      }
    }
  ],
  life: {
    de: `**Konzert und Bühne:** Sänger benutzen oft dynamische Mikrofone. Sie brauchen keine Batterie, weil allein die Bewegung von Membran und Spule die Spannung erzeugt. Weil diese Spannung nur einige Millivolt beträgt, wird sie anschließend verstärkt.

**Kopfhörer und Boxen:** In vielen Kopfhörern und Lautsprechern steckt eine Schwingspule im Feld eines Magneten.

**Sprechanlagen:** Bei einfachen Gegensprechanlagen übernimmt oft ein einziger Lautsprecher beide Aufgaben: Mal spricht man in ihn hinein (Mikrofon), mal hört man ihn (Lautsprecher).

**Wie es weitergeht:** Im nächsten Thema, **Generator und Wechselstrom**, wird die Spule gedreht statt hin- und hergeschoben – wieder entsteht durch die Bewegung im Magnetfeld eine Spannung, und es ist dieselbe Physik, mit der in Kraftwerken der Strom für das Netz entsteht.`,
    zh: `**音乐会和舞台：** 歌手常用动圈式麦克风。它们不需要电池，因为仅靠振膜和线圈的运动就能产生电压。这个电压只有几毫伏，所以之后要放大。

**耳机和音箱：** 很多耳机和扬声器里都有一个处在磁铁磁场中的音圈。

**对讲系统：** 简单的对讲机常常只用一个扬声器兼顾两种功能：有时对着它说话（麦克风），有时听它发声（扬声器）。

**接下来：** 下一个主题是**发电机与交流电**：线圈被转动而不是来回推动——同样是在磁场中运动产生电压，也正是发电厂为电网发电所用的物理原理。`,
    en: `**Concerts and stage:** singers often use dynamic microphones. They need no battery, because the motion of diaphragm and coil alone creates the voltage. Since this voltage is only a few millivolts, it is amplified afterwards.

**Headphones and speakers:** many headphones and loudspeakers contain a voice coil in the field of a magnet.

**Intercoms:** in simple intercoms a single loudspeaker often does both jobs: sometimes you speak into it (microphone), sometimes you listen to it (loudspeaker).

**What comes next:** in the next topic, **Generator and alternating current**, the coil is rotated instead of pushed back and forth – a voltage again arises from motion in a magnetic field, and it is the same physics by which power stations make the electricity for the grid.`
  },
  quiz: [
    {
      q: { de: 'Im Labor (B = 1 T, L = 5 m) fließt 0,6 A durch die Schwingspule des Lautsprechers. Welche Kraft wirkt auf die Spule?', zh: '在实验室中（B = 1 T，L = 5 m），0.6 A 的电流通过扬声器的音圈。线圈受到多大的力？', en: 'In the lab (B = 1 T, L = 5 m) a current of 0.6 A flows through the voice coil of the loudspeaker. What force acts on the coil?' },
      options: [
        { de: '3 N', zh: '3 N', en: '3 N' },
        { de: '0,12 N', zh: '0.12 N', en: '0.12 N' },
        { de: '0,6 N', zh: '0.6 N', en: '0.6 N' },
        { de: '30 N', zh: '30 N', en: '30 N' }
      ],
      answer: 0,
      explain: { de: 'F = B · I · L = 1 T · 0,6 A · 5 m = 3 N. Je Ampere sind es 5 N, also 0,6 · 5 N = 3 N.', zh: 'F = B · I · L = 1 T · 0.6 A · 5 m = 3 N。每安培 5 N，所以 0.6 · 5 N = 3 N。', en: 'F = B · I · L = 1 T · 0.6 A · 5 m = 3 N. Each ampere gives 5 N, so 0.6 · 5 N = 3 N.' }
    },
    {
      q: { de: 'Beim Mikrofon im Labor (B = 1 T, L = 5 m) bewegt sich die Membran mit 15 mm/s. Welche Spannung wird induziert?', zh: '实验室中的麦克风（B = 1 T，L = 5 m），振膜以 15 mm/s 运动。感应出多大的电压？', en: 'In the lab microphone (B = 1 T, L = 5 m) the diaphragm moves at 15 mm/s. What voltage is induced?' },
      options: [
        { de: '75 mV', zh: '75 mV', en: '75 mV' },
        { de: '15 mV', zh: '15 mV', en: '15 mV' },
        { de: '0,075 mV', zh: '0.075 mV', en: '0.075 mV' },
        { de: '3 mV', zh: '3 mV', en: '3 mV' }
      ],
      answer: 0,
      explain: { de: 'U = B · L · v = 1 T · 5 m · 0,015 m/s = 0,075 V = 75 mV. Je mm/s sind es 5 mV, also 15 · 5 mV = 75 mV.', zh: 'U = B · L · v = 1 T · 5 m · 0.015 m/s = 0.075 V = 75 mV。每 mm/s 5 mV，所以 15 · 5 mV = 75 mV。', en: 'U = B · L · v = 1 T · 5 m · 0.015 m/s = 0.075 V = 75 mV. Each mm/s gives 5 mV, so 15 · 5 mV = 75 mV.' }
    },
    {
      q: { de: 'Beim Mikrofon bleiben B und L gleich, die Membran bewegt sich aber nur halb so schnell. Wie ändert sich die induzierte Spannung?', zh: '麦克风中 B 和 L 不变，但振膜的速度只有原来的一半。感应电压怎样变化？', en: 'In the microphone B and L stay the same, but the diaphragm moves only half as fast. How does the induced voltage change?' },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It is halved.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie viertelt sich.', zh: '变为四分之一。', en: 'It drops to a quarter.' }
      ],
      answer: 0,
      explain: { de: 'U = B · L · v ist proportional zu v. Halbe Geschwindigkeit bedeutet halbe Spannung.', zh: 'U = B · L · v 与 v 成正比。速度减半，电压也减半。', en: 'U = B · L · v is proportional to v. Half the speed means half the voltage.' }
    }
  ],
  ledger: [
    { v: 1.75, calc: () => 1 * 0.35 * 5, note: 'force at 0.35 A in N' },
    { v: 2, calc: () => 1 * 0.4 * 5, note: 'force at 0.4 A in N' },
    { v: 5, calc: () => 1 * 1 * 5, note: 'force at 1 A in N (also N per A, and B·L in T·m)' },
    { v: 45, calc: () => 5 * 9, note: 'voltage at 9 mm/s in mV' },
    { v: 50, calc: () => 5 * 10, note: 'voltage at 10 mm/s in mV' },
    { v: 100, calc: () => 5 * 20, note: 'voltage at 20 mm/s in mV' },
    { v: 4, calc: () => 1 * 0.8 * 5, note: 'force at 0.8 A in N' },
    { v: 0.01, calc: () => 10 / 1000, note: '10 mm/s in m/s' },
    { v: 0.02, calc: () => 20 / 1000, note: '20 mm/s in m/s' },
    { v: 0.05, calc: () => 1 * 5 * 0.01, note: 'U at 0.01 m/s in V' },
    { v: 0.1, calc: () => 1 * 5 * 0.02, note: 'U at 0.02 m/s in V' },
    { v: 3, calc: () => 1 * 0.6 * 5, note: 'quiz 1: force at 0.6 A in N' },
    { v: 0.015, calc: () => 15 / 1000, note: 'quiz 2: 15 mm/s in m/s' },
    { v: 0.075, calc: () => 1 * 5 * 0.015, note: 'quiz 2: U in V' },
    { v: 75, calc: () => 5 * 15, note: 'quiz 2: U in mV' },
    { v: 0.12, calc: () => 0.6 / 5, note: 'quiz 1 wrong option' },
    { v: 30, calc: () => 0.6 * 5 * 10, note: 'quiz 1 wrong option' },
    { v: 3, calc: () => 5 * 0.6, note: 'N per A times 0.6 A' },
    { v: 5, calc: () => 1 * 5, note: 'B·L in T·m (lab-model constant)' },
    { v: 5, calc: () => 5 * 1, note: 'mV per mm/s (lab-model constant)' }
  ]
});
