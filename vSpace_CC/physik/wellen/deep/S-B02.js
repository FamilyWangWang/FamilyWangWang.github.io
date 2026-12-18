/* S-B02 · Wissen: Lautstärke und Amplitude / 响度与振幅 / Loudness and amplitude */
Lab.deep({
  id: 'S-B02',
  lead: {
    de: 'Wie **laut** ein Ton ist, hängt von der [[amplitude]] ab: Je weiter die Schwingung ausschlägt, desto lauter. Die Tonhöhe bleibt dabei gleich. Entfernst du dich von der Schallquelle, nimmt die Amplitude ab – im Freien (ohne Wände) wird sie bei doppeltem Abstand halb so groß.',
    zh: '声音有多**响**，取决于[[amplitude]]：振动摆得越远，声音越响，而音调保持不变。离声源越远，振幅越小——在空旷处（没有墙），距离加倍，振幅减半。',
    en: 'How **loud** a tone is depends on its [[amplitude]]: the further the oscillation swings, the louder it is. The pitch stays the same. If you move away from the source, the amplitude gets smaller – in the open (no walls) it is half as big at twice the distance.'
  },
  seen: {
    de: `Ein Lautsprecher spielte 440 Hz, das Mikrofon stand zuerst 0,5 m entfernt. Am Oszilloskop bedeutet ein Kästchen nach oben 10 mV. Dazu zeigte der Schallpegelmesser den [[schallpegel]] in [[dezibel]].

Zuerst hast du den Lautstärkeregler auf 2, 5 und 10 gestellt:

<table><tr><th>Regler</th><th>Amplitude in Kästchen</th><th>Spannung</th><th>Schallpegel</th></tr><tr><td>2</td><td>0,8</td><td>8 mV</td><td>63 dB</td></tr><tr><td>5</td><td>2,0</td><td>20 mV</td><td>71 dB</td></tr><tr><td>10</td><td>4,0</td><td>40 mV</td><td>77 dB</td></tr></table>

Die Breite einer Schwingung blieb dabei gleich: Die Periodendauer und damit die Tonhöhe haben sich nicht geändert.

Dann stand der Regler auf 10, und du hast das Mikrofon auf 0,5 m, 1 m und 2 m gestellt:

<table><tr><th>Abstand</th><th>Amplitude in Kästchen</th><th>Schallpegel</th></tr><tr><td>0,5 m</td><td>4,0</td><td>77 dB</td></tr><tr><td>1 m</td><td>2,0</td><td>71 dB</td></tr><tr><td>2 m</td><td>1,0</td><td>65 dB</td></tr></table>

Jede Verdopplung des Abstands halbiert die Amplitude – und senkt den Pegel um 6 dB. Genauso war es beim Regler: Von Stufe 5 auf Stufe 10 verdoppelt sich die Amplitude, der Pegel steigt um 6 dB.`,
    zh: `扬声器播放 440 Hz，话筒起初在 0.5 m 远处。示波器上向上一格表示 10 mV。声级计旁边显示着以[[dezibel]]为单位的[[schallpegel]]。

你先把音量旋钮调到 2、5 和 10：

<table><tr><th>旋钮</th><th>振幅（格）</th><th>电压</th><th>声级</th></tr><tr><td>2</td><td>0.8</td><td>8 mV</td><td>63 dB</td></tr><tr><td>5</td><td>2.0</td><td>20 mV</td><td>71 dB</td></tr><tr><td>10</td><td>4.0</td><td>40 mV</td><td>77 dB</td></tr></table>

这时一次振动的宽度没有变：周期没变，音调也就没变。

然后旋钮固定在 10，你把话筒放到 0.5 m、1 m 和 2 m：

<table><tr><th>距离</th><th>振幅（格）</th><th>声级</th></tr><tr><td>0.5 m</td><td>4.0</td><td>77 dB</td></tr><tr><td>1 m</td><td>2.0</td><td>71 dB</td></tr><tr><td>2 m</td><td>1.0</td><td>65 dB</td></tr></table>

距离每加倍一次，振幅就减半，声级降低 6 dB。调旋钮时也是这样：从第 5 挡到第 10 挡，振幅加倍，声级升高 6 dB。`,
    en: `A loudspeaker played 440 Hz, the microphone first stood 0.5 m away. On the oscilloscope one square upwards means 10 mV. Next to it the sound level meter showed the [[schallpegel]] in [[dezibel]]s.

First you set the volume knob to 2, 5 and 10:

<table><tr><th>Knob</th><th>Amplitude in squares</th><th>Voltage</th><th>Sound level</th></tr><tr><td>2</td><td>0.8</td><td>8 mV</td><td>63 dB</td></tr><tr><td>5</td><td>2.0</td><td>20 mV</td><td>71 dB</td></tr><tr><td>10</td><td>4.0</td><td>40 mV</td><td>77 dB</td></tr></table>

The width of one oscillation stayed the same: the period, and with it the pitch, did not change.

Then the knob stayed at 10 and you put the microphone at 0.5 m, 1 m and 2 m:

<table><tr><th>Distance</th><th>Amplitude in squares</th><th>Sound level</th></tr><tr><td>0.5 m</td><td>4.0</td><td>77 dB</td></tr><tr><td>1 m</td><td>2.0</td><td>71 dB</td></tr><tr><td>2 m</td><td>1.0</td><td>65 dB</td></tr></table>

Every doubling of the distance halves the amplitude – and lowers the level by 6 dB. It was the same with the knob: from setting 5 to setting 10 the amplitude doubles and the level rises by 6 dB.`
  },
  why: {
    de: `Der Lautsprecher drückt die Luft zusammen und lässt sie wieder los. Schlägt seine Membran weit aus, entstehen starke Druckschwankungen; das Mikrofon macht daraus eine große Spannung, und dein Ohr hört einen lauten Ton. Wie oft das pro Sekunde passiert, ist eine andere Frage – das bestimmt die Frequenz und damit die Tonhöhe. **Lautstärke und Tonhöhe sind unabhängig voneinander.**

Warum wird es mit dem Abstand leiser? Der Schall breitet sich nach allen Seiten aus, so wie sich Wasserwellen auf einem Teich zu einem immer größeren Kreis verteilen. Die Energie verteilt sich auf eine immer größere Fläche, also bleibt für jede Stelle weniger übrig. Der Lautsprecher im Experiment ist wie ein kleiner Punkt, und es gab keine Wände, die den Schall zurückwerfen. Nur unter diesen Bedingungen gilt „doppelter Abstand – halbe Amplitude“; in einem Zimmer ist es wegen der Rückwürfe etwas anders.

Der [[schallpegel]] in [[dezibel]] ist an das Hören angepasst. Ein Ohr kann sehr leise und sehr laute Töne verarbeiten; die Zahlen wären riesig. Die dB-Skala packt sie in kleine Zahlen: Doppelte Amplitude bedeutet immer **+6 dB**, egal ob von 1 auf 2 Kästchen oder von 2 auf 4. Als Faustregel empfinden wir +10 dB etwa als doppelt so laut.`,
    zh: `扬声器把空气压紧，再放开。纸盆摆得远，产生的压强变化就大；话筒把它变成大的电压，你的耳朵就听到响的声音。每秒发生多少次是另一回事——那由频率决定，也就决定了音调。**响度和音调彼此独立。**

为什么离得越远声音越轻？声音向四面八方传播，就像池塘里的水波扩散成越来越大的圆圈。能量分散到越来越大的面积上，每一处分到的就越少。实验里的扬声器可看作一个小点，而且没有会反射声音的墙。只有在这样的条件下，“距离加倍，振幅减半”才成立；在房间里，因为有反射，情况会稍有不同。

用[[dezibel]]表示的[[schallpegel]]是按听觉来设计的。耳朵既能处理很轻的声音，也能处理很响的声音，直接用数值会非常大。分贝标度把它们压缩成小数字：振幅加倍总是 **+6 dB**，不管是从 1 格到 2 格，还是从 2 格到 4 格。经验上，我们觉得 +10 dB 大约响一倍。`,
    en: `The loudspeaker squeezes the air together and lets it go again. If its cone swings far, strong pressure changes arise; the microphone turns them into a large voltage and your ear hears a loud tone. How often this happens per second is a different matter – that is set by the frequency and so by the pitch. **Loudness and pitch are independent of each other.**

Why does it get quieter with distance? Sound spreads out in all directions, like water waves on a pond spreading into an ever larger circle. The energy is spread over an ever larger area, so each spot gets less. The loudspeaker in the experiment is like a small point, and there were no walls reflecting the sound. Only under these conditions does "twice the distance – half the amplitude" hold; in a room it is a little different because of the reflections.

The [[schallpegel]] in [[dezibel]]s is adapted to hearing. An ear can handle very quiet and very loud tones; the numbers would be huge. The dB scale packs them into small numbers: doubling the amplitude always means **+6 dB**, whether from 1 to 2 squares or from 2 to 4. As a rule of thumb, we feel +10 dB as roughly twice as loud.`
  },
  formula: {
    intro: {
      de: 'Im freien Feld (ohne Wände) gilt für die Amplitude einer kleinen, punktförmigen Schallquelle: Abstand mal Amplitude ergibt immer dieselbe Zahl. Das Produkt bleibt gleich, also **je größer der Abstand, desto kleiner die Amplitude.**',
      zh: '在自由空间（没有墙）里，对小的点状声源，振幅满足：距离乘以振幅，结果总是同一个数。乘积不变，所以**距离越大，振幅越小。**',
      en: 'In the open (no walls), for a small point-like source, the amplitude obeys: distance times amplitude always gives the same number. The product stays constant, so **the larger the distance, the smaller the amplitude.**'
    },
    eq: 'A · d = konstant   (A₂ = A₁ · d₁ / d₂)',
    read: {
      de: 'Amplitude mal Abstand ist konstant. Anders gesagt: Doppelter Abstand – halbe Amplitude, dreifacher Abstand – ein Drittel.',
      zh: '振幅乘距离是常数。换句话说：距离加倍，振幅减半；距离变为三倍，振幅变为三分之一。',
      en: 'amplitude times distance is constant. In other words: twice the distance – half the amplitude, three times the distance – a third.'
    },
    symbols: [
      ['A', { de: 'Amplitude, hier in Kästchen auf dem Oszilloskop (1 Kästchen = 10 mV)', zh: '振幅，这里以示波器上的格数计（1 格 = 10 mV）', en: 'amplitude, here in squares on the oscilloscope (1 square = 10 mV)' }],
      ['d', { de: 'Abstand zwischen Lautsprecher und Mikrofon in Metern (m)', zh: '扬声器与话筒之间的距离，单位米（m）', en: 'distance between loudspeaker and microphone in metres (m)' }]
    ],
    example: {
      de: `Bei 0,5 m ist A₁ = 4,0 Kästchen. Wie groß ist A bei 2 m? Der Abstand ist 4-mal so groß, also: A₂ = 4,0 · 0,5 m / 2 m = **1,0 Kästchen** – so hast du es gemessen.

Dazu passt der Pegel: Von 0,5 m auf 2 m verdoppelt sich der Abstand zweimal, also ist der Pegel 2 · 6 dB = 12 dB kleiner: 77 dB − 12 dB = **65 dB**.`,
      zh: `0.5 m 处 A₁ = 4.0 格。2 m 处的 A 是多少？距离是原来的 4 倍，所以：A₂ = 4.0 · 0.5 m / 2 m = **1.0 格**——和你测到的一样。

声级也吻合：从 0.5 m 到 2 m，距离加倍了两次，声级就低 2 · 6 dB = 12 dB：77 dB − 12 dB = **65 dB**。`,
      en: `At 0.5 m, A₁ = 4.0 squares. How big is A at 2 m? The distance is 4 times as large, so: A₂ = 4.0 · 0.5 m / 2 m = **1.0 square** – just as you measured.

The level fits: from 0.5 m to 2 m the distance doubles twice, so the level is 2 · 6 dB = 12 dB lower: 77 dB − 12 dB = **65 dB**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein lauter Ton ist auch ein hoher Ton.“', zh: '“响的声音音调就高。”', en: '"A loud tone is also a high tone."' },
      fix: {
        de: 'Nein. Beim Drehen des Reglers wurde die Kurve höher, aber nicht schmaler: Die Periodendauer blieb gleich, also auch die Tonhöhe. Höhe der Kurve = Lautstärke, Breite einer Schwingung = Tonhöhe.',
        zh: '不对。转动旋钮时曲线变高了，但没有变窄：周期不变，音调也就不变。曲线的高度对应响度，一次振动的宽度对应音调。',
        en: 'No. When you turned the knob the curve got taller, but not narrower: the period stayed the same, and so did the pitch. Height of the curve = loudness, width of one oscillation = pitch.'
      }
    },
    {
      claim: { de: '„Bei doppeltem Abstand ist der Schallpegel halb so groß.“', zh: '“距离加倍，声级就减半。”', en: '"At twice the distance the sound level is half as big."' },
      fix: {
        de: 'Halb so groß wird die **Amplitude**, nicht der Pegel. Der Pegel sinkt um 6 dB: von 77 dB auf 71 dB, nicht auf 38,5 dB.',
        zh: '减半的是**振幅**，不是声级。声级只降低 6 dB：从 77 dB 到 71 dB，而不是 38.5 dB。',
        en: 'It is the **amplitude** that halves, not the level. The level drops by 6 dB: from 77 dB to 71 dB, not to 38.5 dB.'
      }
    },
    {
      claim: { de: '„+6 dB bedeutet, dass der Ton doppelt so laut klingt.“', zh: '“+6 dB 就是听起来响一倍。”', en: '"+6 dB means the tone sounds twice as loud."' },
      fix: {
        de: '+6 dB bedeutet doppelte **Amplitude**. Als doppelt so laut empfinden wir erst etwa +10 dB. Amplitude und Hörempfinden sind zwei verschiedene Dinge.',
        zh: '+6 dB 表示**振幅**加倍。我们要大约 +10 dB 才觉得响了一倍。振幅和听觉感受是两回事。',
        en: '+6 dB means double the **amplitude**. We only feel roughly +10 dB as twice as loud. Amplitude and the impression of loudness are two different things.'
      }
    },
    {
      claim: { de: '„Leise Töne sind harmlos – nur die Lautstärke zählt, nicht die Dauer.“', zh: '“轻的声音没关系，只看响度，和时间长短无关。”', en: '"Quiet tones are harmless – only loudness counts, not duration."' },
      fix: {
        de: 'Für das Gehör zählt beides: Wer **lange** Zeit mehr als etwa 85 dB hört, kann sein Gehör dauerhaft schädigen. Sehr laute Töne schaden schon nach kurzer Zeit.',
        zh: '对听力来说两者都重要：**长时间**处在大约 85 dB 以上，就可能永久损伤听力。非常响的声音甚至很快就会造成伤害。',
        en: 'For hearing both count: if you listen to more than about 85 dB for a **long** time, you can damage your hearing for good. Very loud tones harm even after a short time.'
      }
    }
  ],
  life: {
    de: `**Kopfhörer und Konzerte:** Die Tabelle aus der Lektion ist ein Hörschutz-Plan: Gespräch 60 dB, Straßenverkehr 80 dB, laute Disco oder laute Kopfhörer 100 dB. Ab etwa 85 dB über lange Zeit kann das Gehör dauerhaft Schaden nehmen. Darum: Lautstärke am Handy nicht auf Anschlag und bei Konzerten etwas Abstand zu den Boxen halten – mehr Abstand bedeutet meist einen niedrigeren Pegel.

**Flüstern und Rufen:** Wenn du jemanden über den Schulhof rufst, muss der Schall weit laufen und verteilt sich dabei. Darum muss man laut rufen, wenn man weit entfernt ist.

**Nächste Lektion:** Wie schnell der Schall dabei durch die Luft läuft, untersuchst du in „Schallausbreitung und Schallgeschwindigkeit“.`,
    zh: `**耳机与演唱会：**课里的那张表就是一份听力保护指南：谈话 60 dB，街道交通 80 dB，很响的迪斯科或开得很响的耳机 100 dB。长时间处于大约 85 dB 以上，听力可能受到永久损伤。所以手机音量不要开到最大，听演唱会时离音箱远一点——距离远一些，声级通常就低一些。

**耳语与呼喊：**你在操场上喊远处的人时，声音要传得很远，而且在传播中不断扩散。所以离得越远，就越要大声喊。

**下一课：**声音在空气中传播得有多快，你会在“声的传播与声速”里研究。`,
    en: `**Headphones and concerts:** the table from the lesson is a hearing-protection plan: conversation 60 dB, street traffic 80 dB, loud disco or loud headphones 100 dB. Above about 85 dB for a long time, hearing can be damaged for good. So don't turn the phone volume all the way up, and at concerts keep some distance from the speakers – more distance usually means a lower level.

**Whispering and shouting:** when you call someone across the schoolyard, the sound has to travel far and spreads out on the way. That is why you have to shout when you are far away.

**Next lesson:** how fast the sound travels through the air, you will investigate in "How sound travels and its speed".`
  },
  quiz: [
    {
      q: { de: 'Ein Mikrofon steht 1 m vor einem Lautsprecher (freies Feld). Das Oszilloskop zeigt 3 Kästchen Amplitude. Wie groß ist sie bei 3 m?', zh: '话筒在扬声器前 1 m 处（自由空间），示波器显示振幅 3 格。在 3 m 处振幅是多少？', en: 'A microphone is 1 m in front of a loudspeaker (open field). The oscilloscope shows an amplitude of 3 squares. How big is it at 3 m?' },
      options: [
        { de: '1 Kästchen', zh: '1 格', en: '1 square' },
        { de: '9 Kästchen', zh: '9 格', en: '9 squares' },
        { de: '1,5 Kästchen', zh: '1.5 格', en: '1.5 squares' },
        { de: '3 Kästchen', zh: '3 格', en: '3 squares' }
      ],
      answer: 0,
      explain: { de: 'Amplitude mal Abstand ist konstant: 3 · 1 m = A · 3 m, also A = 1 Kästchen. Dreifacher Abstand – ein Drittel der Amplitude.', zh: '振幅乘距离是常数：3 · 1 m = A · 3 m，所以 A = 1 格。距离变为三倍，振幅变为三分之一。', en: 'Amplitude times distance is constant: 3 · 1 m = A · 3 m, so A = 1 square. Three times the distance – a third of the amplitude.' }
    },
    {
      q: { de: 'Bei 1 m misst man im freien Feld 71 dB. Welcher Pegel ist es etwa bei 4 m?', zh: '在自由空间中，1 m 处测得 71 dB。4 m 处声级大约是多少？', en: 'In the open field you measure 71 dB at 1 m. About what level is it at 4 m?' },
      options: [
        { de: '59 dB', zh: '59 dB', en: '59 dB' },
        { de: '65 dB', zh: '65 dB', en: '65 dB' },
        { de: '35,5 dB', zh: '35.5 dB', en: '35.5 dB' },
        { de: '67 dB', zh: '67 dB', en: '67 dB' }
      ],
      answer: 0,
      explain: { de: 'Von 1 m auf 4 m verdoppelt sich der Abstand zweimal, jedes Mal sinkt der Pegel um 6 dB: 71 dB − 12 dB = 59 dB.', zh: '从 1 m 到 4 m，距离加倍了两次，每次声级降低 6 dB：71 dB − 12 dB = 59 dB。', en: 'From 1 m to 4 m the distance doubles twice, each time the level drops by 6 dB: 71 dB − 12 dB = 59 dB.' }
    },
    {
      q: { de: 'Der Lautstärkeregler wird von 5 auf 10 gedreht, sonst bleibt alles gleich. Was gilt?', zh: '把音量旋钮从 5 调到 10，其他条件不变。下面哪项正确？', en: 'The volume knob is turned from 5 to 10, everything else stays the same. What is true?' },
      options: [
        { de: 'Die Amplitude verdoppelt sich, der Pegel steigt um 6 dB, die Periodendauer bleibt gleich.', zh: '振幅加倍，声级升高 6 dB，周期不变。', en: 'The amplitude doubles, the level rises by 6 dB, the period stays the same.' },
        { de: 'Die Amplitude verdoppelt sich, die Periodendauer wird halb so groß.', zh: '振幅加倍，周期减半。', en: 'The amplitude doubles, the period halves.' },
        { de: 'Der Pegel verdoppelt sich von 71 dB auf 142 dB.', zh: '声级加倍，从 71 dB 变为 142 dB。', en: 'The level doubles from 71 dB to 142 dB.' }
      ],
      answer: 0,
      explain: { de: 'Der Regler ändert nur die Amplitude: von 2,0 auf 4,0 Kästchen, der Pegel von 71 dB auf 77 dB. Die Frequenz und damit die Periodendauer bleiben gleich.', zh: '旋钮只改变振幅：从 2.0 格到 4.0 格，声级从 71 dB 到 77 dB。频率和周期都不变。', en: 'The knob only changes the amplitude: from 2.0 to 4.0 squares, the level from 71 dB to 77 dB. The frequency and so the period stay the same.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 10, note: 'mV per square (given by the lesson)' },
    { v: 0.8, calc: () => 2 * 0.02 * 200 / 10, note: 'amplitude in squares at a=2, d=0.5 (p=a*0.02 Pa, 200 mV/Pa, 10 mV/div)' },
    { v: 2.0, calc: () => 5 * 0.02 * 200 / 10, note: 'amplitude in squares at a=5, d=0.5' },
    { v: 4.0, calc: () => 10 * 0.02 * 200 / 10, note: 'amplitude in squares at a=10, d=0.5' },
    { v: 8, calc: () => 2 * 0.02 * 200, note: 'voltage amplitude mV at a=2' },
    { v: 20, calc: () => 5 * 0.02 * 200, note: 'voltage amplitude mV at a=5' },
    { v: 40, calc: () => 10 * 0.02 * 200, note: 'voltage amplitude mV at a=10' },
    { v: 63, calc: () => Math.round(20 * Math.log10(2 * 0.02 / Math.SQRT2 / 20e-6)), note: 'L at a=2, d=0.5' },
    { v: 71, calc: () => Math.round(20 * Math.log10(5 * 0.02 / Math.SQRT2 / 20e-6)), note: 'L at a=5, d=0.5' },
    { v: 77, calc: () => Math.round(20 * Math.log10(10 * 0.02 / Math.SQRT2 / 20e-6)), note: 'L at a=10, d=0.5' },
    { v: 2.0, calc: () => 10 * 0.02 * (0.5 / 1) * 200 / 10, note: 'amplitude in squares at d=1' },
    { v: 1.0, calc: () => 10 * 0.02 * (0.5 / 2) * 200 / 10, note: 'amplitude in squares at d=2' },
    { v: 71, calc: () => Math.round(20 * Math.log10(10 * 0.02 * 0.5 / Math.SQRT2 / 20e-6)), note: 'L at a=10, d=1' },
    { v: 65, calc: () => Math.round(20 * Math.log10(10 * 0.02 * 0.25 / Math.SQRT2 / 20e-6)), note: 'L at a=10, d=2' },
    { v: 6, calc: () => Math.round(20 * Math.log10(2)), note: 'dB per amplitude doubling' },
    { v: 12, calc: () => 2 * Math.round(20 * Math.log10(2)), note: 'dB drop for 4x distance' },
    { v: 38.5, calc: () => 77 / 2, note: 'wrong claim: half of 77 dB' },
    { v: 1.0, calc: () => 4.0 * 0.5 / 2, note: 'example A2 at 2 m' },
    { v: 1, calc: () => 3 * 1 / 3, note: 'quiz 1' },
    { v: 1.5, calc: () => 3 / 2, note: 'quiz 1 wrong option' },
    { v: 59, calc: () => 71 - 12, note: 'quiz 2' },
    { v: 35.5, calc: () => 71 / 2, note: 'quiz 2 wrong option' },
    { v: 142, calc: () => 71 * 2, note: 'quiz 3 wrong option' }
  ]
});
