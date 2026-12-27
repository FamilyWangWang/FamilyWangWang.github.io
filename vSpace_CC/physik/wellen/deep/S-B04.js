/* S-B04 · Wissen: Das Echo / 回声 / Echo */
Lab.deep({
  id: 'S-B04',
  lead: {
    de: 'Trifft Schall auf eine harte Wand, wird er zurückgeworfen: Das ist das [[echo]]. Weil der Schall den Weg zur Wand **und zurück** läuft, ist die Wand nur halb so weit entfernt, wie der Schall in der gemessenen Zeit gekommen ist: **s = v · Δt / 2**.',
    zh: '声音遇到坚硬的墙壁时会被反射回来，这就是[[echo]]。因为声音要走到墙**再返回**，所以墙的距离只有声音在测得时间内所走路程的一半：**s = v · Δt / 2**。',
    en: 'When sound meets a hard wall it is thrown back: that is the [[echo]]. Because the sound travels to the wall **and back**, the wall is only half as far away as the sound travelled in the measured time: **s = v · Δt / 2**.'
  },
  seen: {
    de: `Lautsprecher und Mikrofon standen nebeneinander am Anfang der Schiene, die Wand bei s = 1,5 m, die Luft hatte 20 °C. Die Uhr lief beim Senden los und stoppte beim Echo. Deine Messwerte:

<table><tr><th>Abstand s</th><th>Weg des Schalls</th><th>Laufzeit Δt</th><th>v = 2 s / Δt</th></tr><tr><td>1,5 m</td><td>3 m</td><td>8,73 ms</td><td>344 m/s</td></tr><tr><td>3 m</td><td>6 m</td><td>17,47 ms</td><td>343 m/s</td></tr></table>

Der doppelte Abstand ergab die doppelte Laufzeit, und beide Male kam (bis auf die Rundung) dieselbe Geschwindigkeit heraus: die Schallgeschwindigkeit in Luft von 20 °C.

Dann hast du statt der harten Wand den **Vorhang** gewählt, wieder bei 1,5 m. Die Uhr blieb nicht stehen: Das Echo war so schwach, dass die Messung es nicht mehr erfasste. Der Vorhang schluckt einen großen Teil des Schalls.`,
    zh: `扬声器和话筒并排放在导轨起点，墙在 s = 1.5 m 处。发出声音时计时器开始计时，回声到达时停止。空气温度为 20 °C。你的测量数据是这样的：

<table><tr><th>距离 s</th><th>声音走的路程</th><th>传播时间 Δt</th><th>v = 2 s / Δt</th></tr><tr><td>1.5 m</td><td>3 m</td><td>8.73 ms</td><td>344 m/s</td></tr><tr><td>3 m</td><td>6 m</td><td>17.47 ms</td><td>343 m/s</td></tr></table>

距离加倍，传播时间也加倍。两次算出的速度几乎相同（只差取整）：这就是 20 °C 空气中的声速。

然后你把硬墙换成了**布帘**，仍在 1.5 m 处。计时器没有停下：回声太弱，测量已经捕捉不到它。布帘吸收了声音的很大一部分。`,
    en: `The loudspeaker and the microphone stood side by side at the start of the rail, the wall at s = 1.5 m. The timer started when the signal was sent and stopped when the echo arrived. The air was at 20 °C. This is what your measurements looked like:

<table><tr><th>distance s</th><th>path of the sound</th><th>travel time Δt</th><th>v = 2 s / Δt</th></tr><tr><td>1.5 m</td><td>3 m</td><td>8.73 ms</td><td>344 m/s</td></tr><tr><td>3 m</td><td>6 m</td><td>17.47 ms</td><td>343 m/s</td></tr></table>

Double the distance gave double the travel time. And both times the same speed came out (apart from rounding): the speed of sound in air at 20 °C.

Then you chose the **curtain** instead of the hard wall, again at 1.5 m. The timer did not stop: the echo was so weak that the measurement no longer picked it up. The curtain swallows a large part of the sound.`
  },
  why: {
    de: `Schall ist eine Welle aus Druckstößen in der Luft. Trifft sie auf eine glatte, harte Fläche, kann sie nicht hindurch: Die Luftteilchen werden gegen die Wand gedrückt, die Wand drückt zurück, und die Welle läuft in die Gegenrichtung.

Die Uhr misst die Zeit für den **ganzen Weg**: vom Lautsprecher zur Wand und von dort zum Mikrofon. Weil beide nebeneinander stehen, ist dieser Weg doppelt so lang wie der Abstand s. Daher teilt man durch 2.

Warum fehlte das Echo beim Vorhang? Weiche, faserige Stoffe sind voller kleiner Hohlräume. Die Luft reibt darin an den Fasern, und ein großer Teil der Schallenergie wird zu Wärme. Zurück kommt nur ein Rest.

Warum hört man in einem Klassenzimmer kein Echo? Das Ohr trennt zwei Schallereignisse nur, wenn sie mindestens etwa **0,1 s** auseinanderliegen. In 0,1 s legt der Schall etwa 34 m zurück. Das ist der Hin- und Rückweg, also muss die Wand mindestens etwa **17 m** entfernt sein. Bei kleineren Abständen verschmilzt das Echo mit dem Originalton: Das ist der [[nachhall]].`,
    zh: `声音是空气中压强变化形成的波。碰到光滑坚硬的表面时，它过不去：空气粒子被压向墙面，墙又把它们推回来——波就朝相反方向传播。

计时器测的是**整段路程**的时间：从扬声器到墙，再从墙回到话筒。因为两者并排放置，这段路程是距离 s 的双倍。所以要除以 2。

为什么布帘没有回声？柔软、多孔的材料里有许多小空隙。空气在其中运动时与纤维摩擦，大部分声能变成了热。返回的只剩一小部分。

为什么在教室里听不到回声？耳朵只有在两个声音相隔至少约 **0.1 s** 时才能把它们分开。0.1 s 内声音大约传播 34 m。这是去和回的总路程，所以墙至少要在约 **17 m** 以外。距离更近时，回声和原来的声音混在一起，使声音拖长：这就是[[nachhall]]。`,
    en: `Sound is a wave of pressure pulses in the air. When it hits a smooth, hard surface it cannot get through. The air particles are pushed against the wall, and the wall pushes back – the wave runs in the opposite direction.

The clock measures the time for the **whole path**: from the loudspeaker to the wall and from there to the microphone. Because the two stand side by side, this path is twice as long as the distance s. That is why you divide by 2.

Why was there no echo with the curtain? Soft, fibrous materials are full of tiny gaps. The moving air rubs against the fibres there, and a large part of the sound energy turns into heat. Only a small remainder comes back.

Why do you hear no echo in a classroom? The ear can only separate two sounds if they are at least about **0.1 s** apart. In 0.1 s sound travels about 34 m. That is the way there and back, so the wall must be at least about **17 m** away. At shorter distances the echo merges with the original sound and makes it linger: this is [[nachhall]].`
  },
  formula: {
    intro: {
      de: 'Es gilt Weg = Geschwindigkeit · Zeit. Der Schall legt in der Zeit Δt den Weg 2 s zurück.',
      zh: '匀速运动时：路程 = 速度 × 时间。声音在时间 Δt 内走过的路程是 2 s，速度 v 不变。',
      en: 'For uniform motion: distance = speed · time. The sound covers the path 2 s in the time Δt, at the same speed v.'
    },
    eq: 's = v · Δt / 2',
    read: {
      de: 'Abstand gleich Schallgeschwindigkeit mal Laufzeit, geteilt durch zwei. Umgestellt: v = 2 s / Δt.',
      zh: '距离等于声速乘以传播时间，再除以 2。变形：v = 2 s / Δt。',
      en: 'distance equals speed of sound times travel time, divided by two. Rearranged: v = 2 s / Δt.'
    },
    symbols: [
      ['s', { de: 'Abstand zur Wand in Metern (m)', zh: '到墙的距离，单位米（m）', en: 'distance to the wall in metres (m)' }],
      ['v', { de: 'Schallgeschwindigkeit in m/s (Luft, 20 °C: etwa 344 m/s)', zh: '声速，单位 m/s（20 °C 空气：约 344 m/s）', en: 'speed of sound in m/s (air, 20 °C: about 344 m/s)' }],
      ['Δt', { de: 'Laufzeit des Echos in Sekunden (s) – am Display in ms', zh: '回声的传播时间，单位秒（s）——显示屏上为 ms', en: 'travel time of the echo in seconds (s) – shown in ms on the display' }]
    ],
    example: {
      de: `Die Messung bei s = 1,5 m: Δt = 8,73 ms = 0,00873 s. Dann ist v = 2 · 1,5 m / 0,00873 s ≈ **344 m/s**.

Umgekehrt mit v = 344 m/s und Δt = 17,47 ms = 0,01747 s: s = 344 m/s · 0,01747 s / 2 ≈ **3,0 m** – der Abstand, auf den du die Wand gestellt hattest.`,
      zh: `s = 1.5 m 时的测量：Δt = 8.73 ms = 0.00873 s。于是 v = 2 × 1.5 m / 0.00873 s ≈ **344 m/s**。

反过来，用 v = 344 m/s 和 Δt = 17.47 ms = 0.01747 s：s = 344 m/s × 0.01747 s / 2 ≈ **3.0 m**——正是你把墙放的位置。`,
      en: `The measurement at s = 1.5 m: Δt = 8.73 ms = 0.00873 s. Then v = 2 · 1.5 m / 0.00873 s ≈ **344 m/s**.

The other way round, with v = 344 m/s and Δt = 17.47 ms = 0.01747 s: s = 344 m/s · 0.01747 s / 2 ≈ **3.0 m** – the distance where you had put the wall.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Wand ist s = v · Δt entfernt.“', zh: '“墙的距离是 s = v · Δt。”', en: '"The wall is s = v · Δt away."' },
      fix: {
        de: 'Dann hättest du den doppelten Abstand. Die Zeit Δt gilt für Hin- **und** Rückweg. Bei Δt = 8,73 ms ist der Schall etwa 3 m weit gelaufen, die Wand steht aber bei 1,5 m.',
        zh: '这样得到的是真实距离的两倍。时间 Δt 包含去**和**回。Δt = 8.73 ms 时声音走了约 3 m，而墙在 1.5 m 处。',
        en: 'That would give twice the distance. The time Δt covers the way there **and** back. At Δt = 8.73 ms the sound has travelled about 3 m, but the wall stands at 1.5 m.'
      }
    },
    {
      claim: { de: '„Ein Vorhang wirft gar keinen Schall zurück.“', zh: '“布帘完全不反射声音。”', en: '"A curtain does not reflect any sound at all."' },
      fix: {
        de: 'Ein Rest wird zurückgeworfen. Beim Vorhang ist er so schwach, dass in der Simulation die Uhr nicht stoppt. Weiche Stoffe schlucken **einen großen Teil**, nicht alles.',
        zh: '总有一部分会被反射回来。布帘反射的部分很弱，模拟中的计时器没有停下。柔软的材料吸收的是声音的**很大一部分**，而不是全部。',
        en: 'Some remainder is thrown back. With the curtain it is so weak that in the simulation the timer does not stop. Soft materials swallow **a large part** of the sound, not all of it.'
      }
    },
    {
      claim: { de: '„In der Klasse hört man kein Echo, weil der Schall zu schnell ist.“', zh: '“在教室里听不到回声，是因为声音太快了。”', en: '"You hear no echo in the classroom because sound is too fast."' },
      fix: {
        de: 'Das Echo ist da, es kommt nur weniger als 0,1 s nach dem Original und verschmilzt damit. Erst ab etwa 17 m hört das Ohr es getrennt.',
        zh: '回声是存在的，只是它比原声晚到不足 0.1 s，与原声混在一起。距离大约 17 m 以上，它才晚到足够久，耳朵才能把它分开听到。',
        en: 'The echo is there; it just arrives less than 0.1 s after the original and merges with it. Only from about 17 m is it far enough behind for the ear to hear it separately.'
      }
    }
  ],
  life: {
    de: `**Fledermäuse:** Sie senden hohe, meist für uns unhörbare Rufe aus und messen die Zeit bis zum Echo. So wissen sie, wie weit ein Insekt oder ein Hindernis entfernt ist.

**Schiffe:** Das Echolot sendet einen Schallpuls senkrecht nach unten und misst die Zeit bis zum Echo vom Meeresboden. Daraus berechnet es die Wassertiefe – mit der Schallgeschwindigkeit im Wasser, die viel größer ist als in Luft.

**Einparkhilfe:** Die Sensoren am Auto senden Ultraschall aus und messen die Laufzeit des Echos vom Hindernis.

**Räume:** In Konzertsälen und Tonstudios halten weiche Materialien den Nachhall kurz. Als Nächstes geht es darum, Schwingungen genauer zu beschreiben.`,
    zh: `**蝙蝠：** 它们发出大多我们听不到的高音，并测量到回声的时间，由此知道昆虫或障碍物有多远。

**轮船：** 回声测深仪向下垂直发出声脉冲，测量从海底返回回声的时间，再据此算出水深——用的是水中的声速，它比空气中大得多。

**倒车雷达：** 汽车上的传感器发出超声波，测量障碍物回声的传播时间。

**房间：** 音乐厅和录音棚用柔软的材料避免混响过长。下一个主题是更精确地描述振动。`,
    en: `**Bats:** they send out high calls, mostly ones we cannot hear and measure the time until the echo. That tells them how far away an insect or an obstacle is.

**Ships:** an echo sounder sends a pulse of sound straight down and measures the time until the echo from the seabed. From this it calculates the water depth – using the speed of sound in water, which is much greater than in air.

**Parking sensors:** the sensors on a car send out ultrasound and measure the travel time of the echo from the obstacle.

**Rooms:** in concert halls and recording studios, soft materials keep the reverberation from lasting too long. Next up: describing oscillations more precisely.`
  },
  quiz: [
    {
      q: { de: 'Du rufst vor einer Felswand in Luft und hörst das Echo nach 0,02 s. Rechne mit v = 340 m/s. Wie weit ist die Wand entfernt?', zh: '你在空气中对着岩壁喊叫，0.02 s 后听到回声。取 v = 340 m/s。岩壁有多远？', en: 'You shout at a rock face in air and hear the echo after 0.02 s. Use v = 340 m/s. How far away is the wall?' },
      options: [
        { de: '3,4 m', zh: '3.4 m', en: '3.4 m' },
        { de: '6,8 m', zh: '6.8 m', en: '6.8 m' },
        { de: '1,7 m', zh: '1.7 m', en: '1.7 m' },
        { de: '17 m', zh: '17 m', en: '17 m' }
      ],
      answer: 0,
      explain: { de: 'Der Schall läuft 340 m/s · 0,02 s = 6,8 m, hin und zurück. Die Wand ist halb so weit weg: 3,4 m. 6,8 m wäre der Gesamtweg.', zh: '声音走了 340 m/s × 0.02 s = 6.8 m，一去一回。墙的距离是一半：3.4 m。6.8 m 是总路程。', en: 'The sound travels 340 m/s · 0.02 s = 6.8 m, there and back. The wall is half as far away: 3.4 m. 6.8 m would be the total path.' }
    },
    {
      q: { de: 'Im Experiment steht die harte Wand bei 3 m, die Luft hat 20 °C. Du schiebst die Wand auf 6 m. Was passiert mit der Laufzeit?', zh: '实验中硬墙在 3 m 处，空气 20 °C。你把墙移到 6 m。传播时间怎么变？', en: 'In the experiment the hard wall stands at 3 m, the air is at 20 °C. You move the wall to 6 m. What happens to the travel time?' },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变为原来的两倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich, weil die Schallgeschwindigkeit gleich bleibt.', zh: '不变，因为声速不变。', en: 'It stays the same, because the speed of sound stays the same.' },
        { de: 'Sie halbiert sich.', zh: '变为原来的一半。', en: 'It halves.' }
      ],
      answer: 0,
      explain: { de: 'Der Weg wird doppelt so lang (12 m statt 6 m), die Geschwindigkeit bleibt bei gleicher Temperatur gleich. Also dauert es doppelt so lang.', zh: '路程变为两倍（12 m 而不是 6 m），温度相同时速度不变，所以时间变为两倍。', en: 'The path becomes twice as long (12 m instead of 6 m), and the speed stays the same at the same temperature. So it takes twice as long.' }
    },
    {
      q: { de: 'Du klatschst in einer Halle vor einer glatten, harten Wand, die 8 m entfernt ist. Rechne mit v = 343 m/s. Hörst du ein vom Klatschen getrenntes Echo, wenn dein Ohr zwei Schallereignisse erst ab etwa 0,1 s Abstand trennt?', zh: '你在大厅里对着 8 m 远的光滑硬墙拍手。取 v = 343 m/s。若耳朵至少要相隔约 0.1 s 才能分开两个声音，你会听到与拍手声分开的回声吗？', en: 'You clap in a hall in front of a smooth, hard wall 8 m away. Use v = 343 m/s. Do you hear an echo separate from the clap, if your ear separates two sounds only from about 0.1 s apart?' },
      options: [
        { de: 'Nein: Hin und zurück sind 16 m, das dauert nur etwa 0,05 s.', zh: '不会：来回 16 m，只需约 0.05 s。', en: 'No: there and back is 16 m, which takes only about 0.05 s.' },
        { de: 'Ja: 8 m sind weit genug.', zh: '会：8 m 足够远。', en: 'Yes: 8 m is far enough.' },
        { de: 'Ja: Schall braucht für 16 m etwa 0,5 s.', zh: '会：声音走 16 m 需要约 0.5 s。', en: 'Yes: sound needs about 0.5 s for 16 m.' }
      ],
      answer: 0,
      explain: { de: '16 m / 343 m/s ≈ 0,05 s – das ist weniger als 0,1 s. Das Echo verschmilzt mit dem Klatschen und verlängert es als Nachhall. Erst ab etwa 17 m Abstand wäre es getrennt zu hören.', zh: '16 m / 343 m/s ≈ 0.05 s，小于 0.1 s。回声与拍手声混在一起，使声音拖长成混响。距离约 17 m 以上才能分开听到。', en: '16 m / 343 m/s ≈ 0.05 s – less than 0.1 s. The echo merges with the clap and lengthens it as reverberation. Only from about 17 m would it be heard separately.' }
    }
  ],
  ledger: [
    { v: 1.5, calc: () => 1.5, note: 'wall distance s in the first measurement (m)' },
    { v: 3, calc: () => 2 * 1.5, note: 'path at s = 1.5 m (m); second wall distance' },
    { v: 6, calc: () => 2 * 3, note: 'path at s = 3 m (m)' },
    { v: 8.73, calc: () => 3 / (331.5 + 0.6 * 20) * 1000, note: 'travel time at 1.5 m, 20 °C (ms)' },
    { v: 17.47, calc: () => 6 / (331.5 + 0.6 * 20) * 1000, note: 'travel time at 3 m, 20 °C (ms)' },
    { v: 344, calc: () => 2 * 1.5 / 8.73 * 1000, approx: true, note: 'v = 2 s / Δt, displayed rounded' },
    { v: 0.00873, calc: () => 8.73 / 1000, note: '8.73 ms in s' },
    { v: 0.01747, calc: () => 17.47 / 1000, note: '17.47 ms in s' },
    { v: 3.0, calc: () => 344 * 0.01747 / 2, approx: true, note: 's from Δt = 17.47 ms' },
    { v: 34, calc: () => 0.1 * 343.5, approx: true, note: 'path of sound in 0.1 s (m)' },
    { v: 17, calc: () => 0.1 * 343.5 / 2, approx: true, note: 'minimum wall distance for a separate echo (m)' },
    { v: 0.1, calc: () => 34 / 344, approx: true, note: 'time for 34 m' },
    { v: 0.02, calc: () => 6.8 / 340, note: 'quiz 1: time' },
    { v: 6.8, calc: () => 340 * 0.02, note: 'quiz 1: total path (m)' },
    { v: 3.4, calc: () => 340 * 0.02 / 2, note: 'quiz 1: distance (m)' },
    { v: 1.7, calc: () => 340 * 0.02 / 4, note: 'quiz 1 wrong option' },
    { v: 12, calc: () => 2 * 6, note: 'quiz 2: path at 6 m' },
    { v: 16, calc: () => 2 * 8, note: 'quiz 3: path (m)' },
    { v: 0.05, calc: () => 16 / 343, approx: true, note: 'quiz 3: time (s)' }
  ]
});
