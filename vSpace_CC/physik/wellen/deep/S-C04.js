/* S-C04 · Wissen: Ultraschall / 超声波 / Ultrasound */
Lab.deep({
  id: 'S-C04',
  lead: {
    de: '[[ultraschall]] ist Schall oberhalb von 20 kHz: Wir hören ihn nicht, aber er läuft genauso schnell wie hörbarer Schall und wird an einer Wand zurückgeworfen. Wer die Zeit Δt zwischen Senden und Echo misst, kennt den Abstand: **s = v · Δt / 2**.',
    zh: '[[ultraschall]]是频率高于 20 kHz 的声音：我们听不到它，但它和可听声传播得一样快，遇到墙也会被反射。只要测出从发出到收到回声的时间 Δt，就能算出距离：**s = v · Δt / 2**。',
    en: '[[ultraschall]] is sound above 20 kHz: we cannot hear it, but it travels as fast as audible sound and is thrown back by a wall. If you measure the time Δt between sending and echo, you know the distance: **s = v · Δt / 2**.'
  },
  seen: {
    de: `Im Labor stand ein Ultraschall-Wandler vor einer harten Wand, die Luft hatte 20 °C. Er sendet kurze Pulse mit 40 kHz. Bei dieser Frequenz ist die Wellenlänge in Luft nur λ = 343 m/s : 40 000 Hz ≈ 8,6 mm.

Du hast den Wandler feuern lassen. Die Wand war **0,8 m** entfernt, und das Gerät zeigte Δt = **4,66 ms**. Daraus folgt in der Tabelle des Labors v = 2 s / Δt ≈ 343 m/s – die Schallgeschwindigkeit in Luft von 20 °C.

Danach lag die Anordnung in einem langen Wassertank. Du solltest vorhersagen, wie lange das Echo von einer 3 m entfernten Wand braucht. In Luft wären es – gerechnet, nicht gemessen – etwa 17 ms (6 m : 343,5 m/s); in Wasser läuft der Schall aber mit 1480 m/s, also viel schneller. Gemessen hast du:

<table><tr><th>Medium</th><th>Wandabstand s</th><th>Laufzeit Δt</th></tr><tr><td>Luft</td><td>0,8 m</td><td>4,66 ms</td></tr><tr><td>Wasser</td><td>3 m</td><td>4,05 ms</td></tr><tr><td>Wasser</td><td>1,5 m</td><td>2,03 ms</td></tr></table>

Zwei Dinge fallen auf. Erstens: Halber Abstand im Wasser heißt halbe Laufzeit (4,05 ms → 2,03 ms). Zweitens: Obwohl die Wand im Wasser fast viermal so weit weg war wie in Luft, kam das Echo sogar früher zurück. Die Tabelle des Labors rechnet v = 2 s / Δt aus den gerundeten Zeiten und zeigt dafür 1481 m/s und 1478 m/s. Die kleine Abweichung kommt nur vom Runden von Δt; die Schallgeschwindigkeit in Wasser beträgt etwa **1480 m/s** – mehr als das Vierfache des Werts in Luft (343 m/s).`,
    zh: `实验里，一个超声波探头对着一堵坚硬的墙，空气温度 20 °C。它发出 40 kHz 的短脉冲。在这个频率下，空气中的波长只有 λ = 343 m/s ÷ 40 000 Hz ≈ 8.6 mm。

你让探头发出脉冲。墙在 **0.8 m** 远处，仪器显示 Δt = **4.66 ms**。由此得到实验室表格里的 v = 2 s / Δt ≈ 343 m/s——也就是 20 °C 空气中的声速。

接着整套装置放进一个长水槽。你要预测：墙在 3 m 远时，回声要多久才回来。在空气中大约是 17 ms（这是算出来的，不是测的：6 m ÷ 343.5 m/s）；但声音在水中的速度是 1480 m/s，快得多。你测到的结果是：

<table><tr><th>介质</th><th>到墙的距离 s</th><th>传播时间 Δt</th></tr><tr><td>空气</td><td>0.8 m</td><td>4.66 ms</td></tr><tr><td>水</td><td>3 m</td><td>4.05 ms</td></tr><tr><td>水</td><td>1.5 m</td><td>2.03 ms</td></tr></table>

有两点值得注意。第一：在水中距离减半，时间也减半（4.05 ms → 2.03 ms）。第二：水中的墙虽然比空气中的远了将近四倍，回声反而更早回来。实验室的表格用取整后的时间按 v = 2 s / Δt 计算，显示 1481 m/s 和 1478 m/s。这点小差别只是 Δt 取整造成的；水中的声速约为 **1480 m/s**——是空气中（343 m/s）的四倍多。`,
    en: `In the lab an ultrasonic transducer faced a hard wall, and the air was at 20 °C. It sends short pulses of 40 kHz. At this frequency the wavelength in air is only λ = 343 m/s / 40,000 Hz ≈ 8.6 mm.

You let the transducer fire. The wall was **0.8 m** away, and the device showed Δt = **4.66 ms**. From this the lab's table gives v = 2 s / Δt ≈ 343 m/s – the speed of sound in air at 20 °C.

Then the set-up lay in a long water tank. You were to predict how long the echo from a wall 3 m away takes. In air it would be about 17 ms (calculated, not measured: 6 m / 343.5 m/s); but in water sound travels at 1480 m/s, much faster. What you measured:

<table><tr><th>Medium</th><th>Wall distance s</th><th>Travel time Δt</th></tr><tr><td>air</td><td>0.8 m</td><td>4.66 ms</td></tr><tr><td>water</td><td>3 m</td><td>4.05 ms</td></tr><tr><td>water</td><td>1.5 m</td><td>2.03 ms</td></tr></table>

Two things stand out. First: half the distance in water means half the travel time (4.05 ms → 2.03 ms). Second: although the wall in water was almost four times as far away as in air, the echo came back even sooner. The lab's table computes v = 2 s / Δt from the rounded times and shows 1481 m/s and 1478 m/s. The small difference comes only from rounding Δt; the speed of sound in water is about **1480 m/s** – more than four times the value in air (343 m/s).`
  },
  why: {
    de: `Ein Ultraschallpuls verhält sich wie ein sehr kurzes Hallo, das du gegen eine Felswand rufst: Der Schall läuft hin, wird zurückgeworfen und läuft wieder zurück. Die gemessene Zeit Δt gehört deshalb zu **zwei** Wegstrecken, hin und zurück. Der Abstand zur Wand ist nur die Hälfte des Gesamtwegs – darum steht in der Formel das „geteilt durch 2“.

Dass Ultraschall dieselbe Geschwindigkeit hat wie hörbarer Schall, liegt am Medium: Wie schnell eine Schallwelle läuft, hängt vom Stoff ab und von seiner Temperatur, nicht von der Frequenz. In Luft von 20 °C sind es 343 m/s; im Wasser 1480 m/s. Wasser lässt sich viel schwerer zusammendrücken als Luft: Die Teilchen sind stark aneinander gekoppelt und geben eine Störung schneller weiter. Deshalb hat das Echo im Wasser eine viel kürzere Laufzeit.

Was die Frequenz ändert, ist die **Wellenlänge**: λ = v / f. Je höher die Frequenz, desto kürzer die Welle. Eine Welle kann nur Gegenstände gut abbilden, die nicht viel kleiner sind als ihre Wellenlänge. Hörbarer Schall mit 340 Hz hat in Luft etwa 1 m Wellenlänge und umgeht kleine Hindernisse einfach. Bei 40 kHz sind es nur 8,6 mm; schon ein Gegenstand von einigen Millimetern bis Zentimetern, etwa ein dünner Pfosten, wirft dann ein Echo zurück. Außerdem lässt sich Schall mit so kleiner Wellenlänge viel leichter bündeln: Ein Wandler, der größer ist als die Wellenlänge, sendet einen engen Strahl, den man gezielt in eine Richtung schicken kann. Bei 340 Hz ginge das nicht, der Schall würde sich in alle Richtungen ausbreiten.`,
    zh: `超声波脉冲就像你对着岩壁喊的一声很短的“喂”：声音传过去，被反射，又传回来。所以测得的时间 Δt 对应**两段**路程，去和回。到墙的距离只是总路程的一半——这就是公式里“除以 2”的原因。

超声波的速度和可听声相同，原因在于介质：声波传播的快慢取决于物质和它的温度，而与频率无关。20 °C 的空气中是 343 m/s，水中是 1480 m/s。水比空气难压缩得多：粒子之间耦合很强，把扰动传给下一个粒子更快。所以水中回声的传播时间短得多。

频率改变的是**波长**：λ = v / f。频率越高，波越短。波只能把大小不比波长小太多的物体清楚地“看”出来。340 Hz 的可听声在空气中波长约 1 m，小障碍物它直接绕过去。40 kHz 时波长只有 8.6 mm，几毫米到几厘米大小的物体，比如一根细杆，也会把回声反射回来。另外，波长这么短的声音容易聚束：探头比波长大时，就能发出很窄的声束，可以有针对性地朝一个方向发送。340 Hz 的声音做不到这一点，它会向四面八方扩散。`,
    en: `An ultrasound pulse is like a very short "hello" shouted at a rock face: the sound travels there, is thrown back, and travels back again. So the measured time Δt belongs to **two** stretches, there and back. The distance to the wall is only half of the total path – that is why the formula has "divided by 2".

That ultrasound has the same speed as audible sound is down to the medium: how fast a sound wave travels depends on the material and its temperature, not on the frequency. In air at 20 °C it is 343 m/s; in water 1480 m/s. Water is much harder to compress than air: its particles are strongly coupled and pass a disturbance on faster. That is why the echo's travel time is much shorter in water.

What the frequency does change is the **wavelength**: λ = v / f. The higher the frequency, the shorter the wave. A wave can only image objects that are not much smaller than its wavelength. Audible sound of 340 Hz has a wavelength of about 1 m in air and simply goes around small obstacles. At 40 kHz it is only 8.6 mm; even an object a few millimetres to centimetres across, such as a thin post, throws an echo back. In addition, sound with such a small wavelength is much easier to focus: a transducer larger than the wavelength sends out a narrow beam that you can aim in one direction. At 340 Hz this would not work; the sound would spread in all directions.`
  },
  formula: {
    intro: {
      de: 'Der Schall läuft zur Wand und wieder zurück, legt also die Strecke 2 s zurück. Mit Weg = Geschwindigkeit · Zeit gilt: 2 s = v · Δt. Löse nach dem Abstand s auf.',
      zh: '声音走了到墙再返回的路程，也就是 2 s。由 路程 = 速度 × 时间 得：2 s = v · Δt。再解出距离 s。',
      en: 'The sound covers the way to the wall and back, so the distance 2 s. With distance = speed · time: 2 s = v · Δt. Solve for the distance s.'
    },
    eq: 's = v · Δt / 2',
    read: {
      de: 's gleich v mal Δt durch 2. Umgekehrt: v = 2 s / Δt.',
      zh: 's 等于 v 乘 Δt 再除以 2。反过来：v = 2 s / Δt。',
      en: 's equals v times Δt divided by 2. The other way round: v = 2 s / Δt.'
    },
    symbols: [
      ['s', { de: 'Abstand zur Wand in Metern (m)', zh: '到墙的距离，单位米（m）', en: 'distance to the wall in metres (m)' }],
      ['v', { de: 'Schallgeschwindigkeit im Medium in m/s (Luft 20 °C: 343,5 m/s; Wasser: 1480 m/s)', zh: '声音在介质中的速度，单位 m/s（20 °C 空气：343.5 m/s；水：1480 m/s）', en: 'speed of sound in the medium in m/s (air at 20 °C: 343.5 m/s; water: 1480 m/s)' }],
      ['Δt', { de: 'Zeit zwischen Senden und Echo in Sekunden (s); am Gerät in ms angezeigt', zh: '从发出到收到回声的时间，单位秒（s）；仪器上以 ms 显示', en: 'time between sending and echo in seconds (s); the device shows ms' }]
    ],
    example: {
      de: `Luft, 20 °C: Δt = 4,66 ms = 0,00466 s. Dann ist s = 343,5 m/s · 0,00466 s / 2 = **0,80 m**.

Wasser: Das Echo kam nach 2,03 ms = 0,00203 s zurück. s = 1480 m/s · 0,00203 s / 2 ≈ **1,5 m** – genau der eingestellte Abstand.

Beim Echolot eines Schiffs kommt das Echo vom Meeresgrund nach 0,135 s: s = 1480 m/s · 0,135 s / 2 ≈ **100 m**.

Wichtig: Δt muss in Sekunden eingesetzt werden (1 ms = 0,001 s), und das Ergebnis ist immer der Abstand, nicht der Gesamtweg.`,
      zh: `空气，20 °C：Δt = 4.66 ms = 0.00466 s。于是 s = 343.5 m/s × 0.00466 s ÷ 2 = **0.80 m**。

水中：回声在 2.03 ms = 0.00203 s 后返回。s = 1480 m/s × 0.00203 s ÷ 2 ≈ **1.5 m**——正好是设定的距离。

船上的回声测深仪收到海底回声用了 0.135 s：s = 1480 m/s × 0.135 s ÷ 2 ≈ **100 m**。

注意：Δt 要以秒代入（1 ms = 0.001 s），而结果始终是距离，不是总路程。`,
      en: `Air, 20 °C: Δt = 4.66 ms = 0.00466 s. Then s = 343.5 m/s · 0.00466 s / 2 = **0.80 m**.

Water: the echo came back after 2.03 ms = 0.00203 s. s = 1480 m/s · 0.00203 s / 2 ≈ **1.5 m** – exactly the distance that was set.

On a ship's echo sounder the echo from the sea floor takes 0.135 s: s = 1480 m/s · 0.135 s / 2 ≈ **100 m**.

Important: put Δt in seconds (1 ms = 0.001 s), and the result is always the distance, not the total path.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ultraschall ist schneller als normaler Schall, weil er höher ist.“', zh: '“超声波比普通声音快，因为它音调更高。”', en: '"Ultrasound is faster than normal sound because it is higher."' },
      fix: {
        de: 'Die Geschwindigkeit hängt vom Medium und seiner Temperatur ab, nicht von der Frequenz. In Luft von 20 °C laufen 440 Hz und 40 kHz mit denselben 343 m/s. Je höher die Frequenz, desto kürzer die Wellenlänge – die Laufzeit bleibt gleich.',
        zh: '速度取决于介质和它的温度，而不是频率。在 20 °C 的空气中，440 Hz 和 40 kHz 的声音速度一样，都是 343 m/s。频率更高，变短的是波长，而不是传播时间。',
        en: 'The speed depends on the medium and its temperature, not on the frequency. In air at 20 °C both 440 Hz and 40 kHz travel at the same 343 m/s. A higher frequency makes the wavelength shorter, not the travel time.'
      }
    },
    {
      claim: { de: '„Δt = 4,66 ms, also ist die Wand v · Δt = 1,6 m entfernt.“', zh: '“Δt = 4.66 ms，所以墙在 v × Δt = 1.6 m 远处。”', en: '"Δt = 4.66 ms, so the wall is v · Δt = 1.6 m away."' },
      fix: {
        de: 'Dann wäre das der Weg hin und zurück. Der Puls läuft aber zur Wand **und** wieder zurück; der Abstand ist nur die Hälfte: 1,6 m / 2 = 0,8 m.',
        zh: '那样算出的是来回的总路程。脉冲要走到墙**再**走回来，距离只是它的一半：1.6 m ÷ 2 = 0.8 m。',
        en: 'That would be the path there and back. The pulse travels to the wall **and** back; the distance is only half of it: 1.6 m / 2 = 0.8 m.'
      }
    },
    {
      claim: { de: '„In Wasser ist das Echo immer schneller da, egal wo die Wand steht.“', zh: '“在水中，不管墙在哪里，回声总是来得更快。”', en: '"In water the echo is always back sooner, wherever the wall is."' },
      fix: {
        de: 'Die Laufzeit ist Δt = 2 s / v. Sie wird nur bei gleichem Abstand kürzer. Ist die Wand im Wasser viel weiter weg, dauert das Echo länger; bei doppeltem Abstand ist Δt auch im Wasser doppelt so lang.',
        zh: '传播时间是 Δt = 2 s / v。只有在距离相同时它才会更短。水中的墙如果远得多，回声就要更久；距离加倍，水中的 Δt 也加倍。',
        en: 'The travel time is Δt = 2 s / v. It is only shorter at the same distance. If the wall in water is much further away, the echo takes longer; at double the distance Δt is also double in water.'
      }
    },
    {
      claim: { de: '„Ultraschall hört man nicht, weil er zu leise ist.“', zh: '“听不到超声波，是因为它太小声了。”', en: '"You can\'t hear ultrasound because it is too quiet."' },
      fix: {
        de: 'Er ist zu **hoch**: Über etwa 20 000 Hz nimmt das menschliche Ohr keinen Ton mehr wahr, auch wenn der Schall sehr laut ist (bei älteren Menschen liegt die Grenze meist deutlich tiefer).',
        zh: '是因为它太**高**：超过约 20 000 Hz，人耳就感觉不到声音了，声音再响也听不到（年纪大的人，这个界限通常低得多）。',
        en: 'It is too **high**: above about 20,000 Hz the human ear no longer perceives a tone, however loud the sound is (in older people the limit is usually much lower).'
      }
    }
  ],
  life: {
    de: `**Einparkhilfe:** Die Sensoren in der Stoßstange senden Ultraschallpulse und messen die Laufzeit des Echos. Je kleiner Δt, desto näher das Hindernis, desto schneller piept das Gerät.

**Echolot:** Ein Schiff misst die Wassertiefe nach s = v · Δt / 2 mit v ≈ 1480 m/s (im Meer weicht die Schallgeschwindigkeit je nach Temperatur und Salzgehalt etwas ab). Kommt das Echo vom Boden nach 0,135 s zurück, ist das Wasser rund 100 m tief.

**Medizin:** Bei der Sonografie wird Ultraschall an Grenzflächen im Körper reflektiert; aus den Laufzeiten ergibt sich ein Bild, ohne dass ionisierende Strahlung nötig ist. Dafür werden Frequenzen von einigen Megahertz verwendet.

**Tiere:** Viele Fledermausarten orten Insekten mit Ultraschallrufen; Delfine orten unter Wasser mit Klicklauten, die zum Teil im Ultraschallbereich liegen.

Als Nächstes geht es um das Xylophon: Warum klingen kürzere Stäbe höher?`,
    zh: `**倒车雷达：** 保险杠里的传感器发出超声波脉冲，测量回声的传播时间。Δt 越小，障碍物越近，提示音就响得越急。

**回声测深仪：** 船按 s = v · Δt / 2 测水深，其中 v ≈ 1480 m/s（海水中的声速会随温度和盐度略有变化）。如果海底回声 0.135 s 后返回，水深约 100 m。

**医学：** 做 B 超时，超声波在体内各组织分界面处反射；由传播时间得到图像，不需要电离辐射。所用频率是几兆赫。

**动物：** 许多种蝙蝠用超声波叫声寻找昆虫；海豚在水下用咔嗒声定位，其中一部分频率在超声波范围内。

下一课是木琴：为什么越短的音条音越高？`,
    en: `**Parking sensor:** the sensors in the bumper send ultrasound pulses and measure the travel time of the echo. The smaller Δt, the closer the obstacle, the faster the device beeps.

**Echo sounder:** a ship measures the water depth with s = v · Δt / 2 and v ≈ 1480 m/s (in the sea the speed differs somewhat with temperature and salinity). If the echo from the bottom returns after 0.135 s, the water is about 100 m deep.

**Medicine:** in sonography ultrasound is reflected at boundaries inside the body; the travel times build an image without needing ionising radiation. Frequencies of a few megahertz are used for this.

**Animals:** many bat species find insects with ultrasound calls; dolphins locate things under water with clicks, some of them in the ultrasound range.

Next comes the xylophone: why do shorter bars sound higher?`
  },
  quiz: [
    {
      q: { de: 'Ein Ultraschallpuls braucht in Luft von 20 °C bis zum Echo 0,02 s (v = 343 m/s). Wie weit ist die Wand entfernt?', zh: '在 20 °C 的空气中，一个超声波脉冲经 0.02 s 收到回声（v = 343 m/s）。墙有多远？', en: 'In air at 20 °C an ultrasound pulse needs 0.02 s until the echo (v = 343 m/s). How far away is the wall?' },
      options: [
        { de: '3,43 m', zh: '3.43 m', en: '3.43 m' },
        { de: '6,86 m', zh: '6.86 m', en: '6.86 m' },
        { de: '1,7 m', zh: '1.7 m', en: '1.7 m' }
      ],
      answer: 0,
      explain: { de: 's = 343 m/s · 0,02 s / 2 = 3,43 m. Die 6,86 m wären der Weg hin und zurück.', zh: 's = 343 m/s × 0.02 s ÷ 2 = 3.43 m。6.86 m 是来回的总路程。', en: 's = 343 m/s × 0.02 s / 2 = 3.43 m. The 6.86 m would be the path there and back.' }
    },
    {
      q: { de: 'Ein Echolot (v = 1480 m/s) peilt ein Objekt in 30 m Entfernung an. Wie lange dauert es bis zum Echo?', zh: '回声测深仪（v = 1480 m/s）探测 30 m 远处的一个物体。多久后收到回声？', en: 'An echo sounder (v = 1480 m/s) probes an object 30 m away. How long until the echo arrives?' },
      options: [
        { de: 'etwa 0,04 s', zh: '大约 0.04 s', en: 'about 0.04 s' },
        { de: 'etwa 0,02 s', zh: '大约 0.02 s', en: 'about 0.02 s' },
        { de: 'etwa 0,09 s', zh: '大约 0.09 s', en: 'about 0.09 s' }
      ],
      answer: 0,
      explain: { de: 'Δt = 2 s / v = 60 m : 1480 m/s ≈ 0,04 s. 0,02 s wäre die Zeit nur für den Hinweg.', zh: 'Δt = 2 s / v = 60 m ÷ 1480 m/s ≈ 0.04 s。0.02 s 只是单程时间。', en: 'Δt = 2 s / v = 60 m / 1480 m/s ≈ 0.04 s. 0.02 s would be the time for the one-way trip only.' }
    },
    {
      q: { de: 'Ein Ultraschall von 80 kHz läuft durch Luft von 20 °C (v = 343 m/s). Welche Wellenlänge hat er?', zh: '80 kHz 的超声波在 20 °C 的空气中传播（v = 343 m/s）。它的波长是多少？', en: 'Ultrasound of 80 kHz travels through air at 20 °C (v = 343 m/s). What is its wavelength?' },
      options: [
        { de: 'etwa 4,3 mm', zh: '大约 4.3 mm', en: 'about 4.3 mm' },
        { de: 'etwa 8,6 mm', zh: '大约 8.6 mm', en: 'about 8.6 mm' },
        { de: 'etwa 43 mm', zh: '大约 43 mm', en: 'about 43 mm' }
      ],
      answer: 0,
      explain: { de: 'λ = v / f = 343 m/s : 80 000 Hz ≈ 0,0043 m = 4,3 mm – halb so lang wie bei 40 kHz.', zh: 'λ = v / f = 343 m/s ÷ 80 000 Hz ≈ 0.0043 m = 4.3 mm——只有 40 kHz 时的一半。', en: 'λ = v / f = 343 m/s / 80,000 Hz ≈ 0.0043 m = 4.3 mm – half as long as at 40 kHz.' }
    }
  ],
  ledger: [
    { v: 8.6, calc: () => 343 / 40000 * 1000, note: 'wavelength at 40 kHz in air, mm' },
    { v: 343, calc: () => 331.5 + 0.6 * 20, approx: true, note: 'speed of sound in air at 20 °C (343.5, displayed 343)' },
    { v: 343.5, calc: () => 331.5 + 0.6 * 20, note: 'speed of sound in air at 20 °C' },
    { v: 4.66, calc: () => 2 * 0.8 / 343.5 * 1000, note: 'echo time at 0.8 m in air, ms' },
    { v: 0.00466, calc: () => 4.66 / 1000, note: 'dt in s' },
    { v: 0.8, calc: () => 343.5 * 0.00466 / 2, approx: true, note: 'distance from dt' },
    { v: 17, calc: () => 2 * 3 / 343.5 * 1000, approx: true, note: 'echo time at 3 m in air, ms' },
    { v: 4.05, calc: () => 2 * 3 / 1480 * 1000, note: 'echo time at 3 m in water, ms' },
    { v: 2.03, calc: () => 2 * 1.5 / 1480 * 1000, note: 'echo time at 1.5 m in water, ms' },
    { v: 0.00203, calc: () => 2.03 / 1000, note: 'dt in s' },
    { v: 1481, calc: () => Math.round(2 * 3 / 4.05 * 1000), note: 'lab table v at 3 m water (from rounded dt)' },
    { v: 1478, calc: () => Math.round(2 * 1.5 / 2.03 * 1000), note: 'lab table v at 1.5 m water (from rounded dt)' },
    { v: 6, calc: () => 2 * 3, note: 'path 2 s at 3 m' },
    { v: 1.5, calc: () => 1480 * 0.00203 / 2, approx: true, note: 'distance from dt in water' },
    { v: 1.6, calc: () => 343.5 * 0.00466, approx: true, note: 'wrong: total path' },
    { v: 100, calc: () => 1480 * 0.135 / 2, approx: true, note: 'echo sounder depth' },
    { v: 340, calc: () => 340, note: 'audible sound frequency used in text' },
    { v: 3.43, calc: () => 343 * 0.02 / 2, note: 'quiz 1' },
    { v: 6.86, calc: () => 343 * 0.02, note: 'quiz 1 wrong: total path' },
    { v: 0.04, calc: () => 2 * 30 / 1480, approx: true, note: 'quiz 2 dt in s' },
    { v: 60, calc: () => 2 * 30, note: 'quiz 2 path' },
    { v: 0.0043, calc: () => 343 / 80000, approx: true, note: 'quiz 3 wavelength in m' },
    { v: 4.3, calc: () => 343 / 80000 * 1000, approx: true, note: 'quiz 3 wavelength in mm' }
  ]
});
