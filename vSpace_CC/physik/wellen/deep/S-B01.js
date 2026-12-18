/* S-B01 · Wissen: Tonhöhe und Frequenz / 音调与频率 / Pitch and frequency */
Lab.deep({
  id: 'S-B01',
  lead: {
    de: 'Ein Ton klingt umso höher, je schneller die Schallquelle schwingt. Wie schnell, sagt die [[frequenz]] f: die Zahl der Schwingungen pro Sekunde. Am Oszilloskop liest du stattdessen die Dauer einer Schwingung ab, die [[periodendauer]] T – und es gilt **f = 1 / T**.',
    zh: '声源振动得越快，声音听起来就越高。振动有多快，由[[frequenz]] f 表示：每秒振动的次数。在示波器上读到的则是振动一次所用的时间，即[[periodendauer]] T——两者的关系是 **f = 1 / T**。',
    en: 'A tone sounds higher the faster its source vibrates. How fast is given by the [[frequenz]] f: the number of vibrations per second. On the oscilloscope you read the time of one vibration instead, the [[periodendauer]] T – and **f = 1 / T**.'
  },
  seen: {
    de: `Am Anfang stand der Generator auf 440 Hz: Die Lautsprechermembran schwingt 440-mal in jeder Sekunde hin und her. Das Mikrofon macht daraus eine Spannung, und das Oszilloskop zeichnet sie als Kurve – ein Kästchen nach rechts bedeutet 1 ms.

Dann hast du 220 Hz, 440 Hz und 880 Hz eingestellt und jedes Mal gemessen. So könnte deine Tabelle aussehen:

<table><tr><th>f</th><th>T in Kästchen</th><th>T</th></tr><tr><td>220 Hz</td><td>4,5</td><td>4,55 ms</td></tr><tr><td>440 Hz</td><td>2,3</td><td>2,27 ms</td></tr><tr><td>880 Hz</td><td>1,1</td><td>1,14 ms</td></tr></table>

Doppelte Frequenz – halbe Periodendauer. Und der Ton bei 880 Hz klingt deutlich höher als bei 220 Hz.

Bei **100 Hz** war die Zeitbasis zuerst auf 0,5 ms pro Kästchen gestellt: Auf den ganzen Schirm (10 Kästchen = 5 ms) passt dann nur eine halbe Schwingung. Erst bei 1 ms pro Kästchen siehst du eine ganze Schwingung, sie ist 10 Kästchen lang: T = 10 ms. Bei 2 ms pro Kästchen sind es 5 Kästchen, bei 5 ms pro Kästchen 2 Kästchen – jedes Mal dieselben 10 ms.

Zum Schluss hast du **Ton**, **Klang** und **Geräusch** verglichen: eine glatte Sinuskurve, eine zackige Kurve, die sich trotzdem regelmäßig wiederholt, und ein Durcheinander ohne Muster.`,
    zh: `一开始信号发生器调在 440 Hz：扬声器的纸盆每秒来回振动 440 次。话筒把声音变成电压，示波器把电压画成曲线——向右每一格表示 1 ms。

然后你依次调到 220 Hz、440 Hz 和 880 Hz，每次都做了测量。你的表格大概是这样的：

<table><tr><th>f</th><th>T（格）</th><th>T</th></tr><tr><td>220 Hz</td><td>4.5</td><td>4.55 ms</td></tr><tr><td>440 Hz</td><td>2.3</td><td>2.27 ms</td></tr><tr><td>880 Hz</td><td>1.1</td><td>1.14 ms</td></tr></table>

频率加倍，周期减半。880 Hz 的声音听起来明显比 220 Hz 高。

到了 **100 Hz** 时，时基先是每格 0.5 ms：整个屏幕（10 格 = 5 ms）只放得下半次振动。调到每格 1 ms 才能看到一次完整的振动，它占 10 格：T = 10 ms。每格 2 ms 时占 5 格，每格 5 ms 时占 2 格——每次都是同样的 10 ms。

最后你比较了**纯音**、**乐音**和**噪声**：一条光滑的正弦曲线；一条带尖角、但仍然有规律地重复的曲线；一团没有规律的杂乱曲线。`,
    en: `At the start the generator was set to 440 Hz: the loudspeaker cone moves back and forth 440 times every second. The microphone turns this into a voltage, and the oscilloscope draws it as a curve – one square to the right means 1 ms.

Then you set 220 Hz, 440 Hz and 880 Hz and measured each time. Your table could look like this:

<table><tr><th>f</th><th>T in squares</th><th>T</th></tr><tr><td>220 Hz</td><td>4.5</td><td>4.55 ms</td></tr><tr><td>440 Hz</td><td>2.3</td><td>2.27 ms</td></tr><tr><td>880 Hz</td><td>1.1</td><td>1.14 ms</td></tr></table>

Double the frequency – half the period. And the tone at 880 Hz sounds clearly higher than at 220 Hz.

At **100 Hz** the time base was first at 0.5 ms per square: the whole screen (10 squares = 5 ms) then holds only half a vibration. Only at 1 ms per square do you see a whole vibration, 10 squares long: T = 10 ms. At 2 ms per square it is 5 squares, at 5 ms per square 2 squares – the same 10 ms every time.

Finally you compared a **pure tone**, a **musical sound** and **noise**: a smooth sine curve, a spiky curve that still repeats regularly, and a jumble with no pattern.`
  },
  why: {
    de: `Schall ist eine schnelle Hin-und-her-Bewegung. Die Membran schiebt die Luft vor sich zusammen, zieht sich zurück, schiebt wieder – und diese Druckstöße laufen zu deinem Ohr. Dort bringen sie das Trommelfell zum Mitschwingen, genau im selben Takt.

Dein Ohr und dein Gehirn messen diesen Takt: Kommen viele Stöße pro Sekunde an, hörst du einen hohen Ton, kommen wenige an, einen tiefen. Die Tonhöhe hängt **nur** von der Frequenz ab – nicht davon, wie stark die Membran ausschlägt. Ein weiter Ausschlag macht den Ton lauter, aber nicht höher.

Frequenz und Periodendauer sind zwei Seiten derselben Sache. Passen in eine Sekunde 440 Schwingungen, dann dauert jede einzelne den 440. Teil einer Sekunde. Darum gehört zur doppelten Frequenz die halbe Periodendauer – genau das zeigt deine Tabelle.

Eine **Oktave** höher heißt in der Musik: doppelte Frequenz. 220 Hz und 440 Hz sind beide der Ton „a“, nur eine Oktave auseinander. Darum klingen sie so verwandt.

Beim **Klang** einer Geige schwingt die Saite gleichzeitig in mehreren Frequenzen: im Grundton und in [[oberton|Obertönen]] mit 2-, 3-, 4-facher Frequenz. Die Kurve wird zackig, wiederholt sich aber im Takt des Grundtons – deshalb hat sie trotzdem eine klare Tonhöhe. Ein **Geräusch** wiederholt sich nie, darum hat es keine Tonhöhe.`,
    zh: `声音是一种快速的来回运动。纸盆向前把空气压紧，再往回退，又向前压——这些压强的变化一路传到你的耳朵，使鼓膜以完全相同的节拍跟着振动。

耳朵和大脑测量的正是这个节拍：每秒到达的振动多，你就听到高音；少，就听到低音。音调**只**由频率决定，和纸盆振动的幅度大小无关。振幅大，声音更响，但不会更高。

频率和周期是同一件事的两面。如果一秒钟里有 440 次振动，那么每一次就只占一秒的 440 分之一。所以频率加倍，周期就减半——你的表格正好说明了这一点。

在音乐里，**高八度**就是频率加倍。220 Hz 和 440 Hz 都是“a”音，只是相差一个八度，所以听起来那么相似。

小提琴的**乐音**里，琴弦同时以几种频率振动：基音，加上频率为 2 倍、3 倍、4 倍的[[oberton]]。曲线因此带尖角，但它仍按基音的节拍重复——所以仍有清楚的音调。**噪声**从不重复，所以没有音调。`,
    en: `Sound is a fast back-and-forth movement. The cone pushes the air in front of it together, pulls back, pushes again – and these pressure pulses travel to your ear. There they make the eardrum vibrate along, in exactly the same rhythm.

Your ear and brain measure this rhythm: many pulses per second sound high, few sound low. The pitch depends **only** on the frequency – not on how far the cone swings. A wider swing makes the tone louder, not higher.

Frequency and period are two sides of the same thing. If 440 vibrations fit into one second, each one lasts a 440th of a second. That is why double the frequency goes with half the period – exactly what your table shows.

In music, one **octave** higher means double the frequency. 220 Hz and 440 Hz are both the note "A", just one octave apart. That is why they sound so alike.

In the **musical sound** of a violin the string vibrates at several frequencies at once: the fundamental plus [[oberton|overtones]] at 2, 3, 4 times the frequency. The curve becomes spiky but still repeats in the rhythm of the fundamental – so it still has a clear pitch. **Noise** never repeats, so it has no pitch.`
  },
  formula: {
    intro: {
      de: 'Die Formel steckt schon im Wort „Frequenz“: Sie zählt, wie viele Schwingungen in **eine Sekunde** passen. Dauert eine Schwingung T Sekunden, dann passen 1 / T Stück hinein.',
      zh: '公式其实就藏在“频率”这个词里：它数的是**一秒钟**里能放下多少次振动。如果一次振动要 T 秒，那么一秒里就能放下 1 / T 次。',
      en: 'The formula is hidden in the word "frequency": it counts how many vibrations fit into **one second**. If one vibration takes T seconds, then 1 / T of them fit in.'
    },
    eq: 'f = 1 / T',
    read: {
      de: 'Frequenz gleich eins durch Periodendauer. Umgekehrt: T = 1 / f.',
      zh: '频率等于 1 除以周期。反过来：T = 1 / f。',
      en: 'frequency equals one over the period. The other way round: T = 1 / f.'
    },
    symbols: [
      ['f', { de: 'Frequenz in Hertz (Hz): Schwingungen pro Sekunde, 1 Hz = 1 / s', zh: '频率，单位赫兹（Hz）：每秒振动次数，1 Hz = 1 / s', en: 'frequency in hertz (Hz): vibrations per second, 1 Hz = 1 / s' }],
      ['T', { de: 'Periodendauer in Sekunden (s): Dauer einer ganzen Schwingung', zh: '周期，单位秒（s）：完成一次全振动所用的时间', en: 'period in seconds (s): time of one complete vibration' }]
    ],
    example: {
      de: `Bei 440 Hz: T = 1 / 440 s = 0,00227 s = **2,27 ms** – das steht auch in deiner Tabelle.

Bei 100 Hz hast du T = 10 ms abgelesen. In Sekunden: 10 ms = 0,01 s. Also f = 1 / 0,01 s = **100 Hz** – die Rechnung bestätigt den Generator.

Wichtig: Am Oszilloskop steht T in Millisekunden. Vor dem Einsetzen in Sekunden umrechnen (1 ms = 0,001 s), sonst kommt Unsinn heraus.`,
      zh: `440 Hz 时：T = 1 / 440 s = 0.00227 s = **2.27 ms**——你的表格里也是这个数。

100 Hz 时你读到 T = 10 ms。换成秒：10 ms = 0.01 s。所以 f = 1 / 0.01 s = **100 Hz**——计算结果和信号发生器一致。

注意：示波器上的 T 是以毫秒为单位的。代入公式之前要先换算成秒（1 ms = 0.001 s），否则结果就不对了。`,
      en: `At 440 Hz: T = 1 / 440 s = 0.00227 s = **2.27 ms** – that is in your table too.

At 100 Hz you read T = 10 ms. In seconds: 10 ms = 0.01 s. So f = 1 / 0.01 s = **100 Hz** – the calculation confirms the generator.

Important: the oscilloscope gives T in milliseconds. Convert to seconds before you put it in (1 ms = 0.001 s), or the result is nonsense.`
    },
    deeper: {
      de: 'Warum klingen 440 Hz und 880 Hz so „gleich“? Beim Klang hat der Ton mit 440 Hz Obertöne bei 880 Hz, 1320 Hz, 1760 Hz … – der Ton eine Oktave höher (880 Hz, 1760 Hz …) passt genau auf jeden zweiten davon. Auch die Quinte (Frequenzverhältnis 3 : 2, z. B. 440 Hz und 660 Hz) teilt viele Obertöne. Darum klingen einfache Frequenzverhältnisse für uns harmonisch.',
      zh: '为什么 440 Hz 和 880 Hz 听起来那么“像”？440 Hz 的乐音带有 880 Hz、1320 Hz、1760 Hz……的泛音——高一个八度的声音（880 Hz、1760 Hz……）正好和其中每隔一个的泛音重合。五度（频率比 3 : 2，例如 440 Hz 和 660 Hz）也有很多共同的泛音。所以简单的频率比听起来和谐。',
      en: 'Why do 440 Hz and 880 Hz sound so "alike"? A 440 Hz musical sound has overtones at 880 Hz, 1320 Hz, 1760 Hz … – the note one octave higher (880 Hz, 1760 Hz …) lands exactly on every second one of them. The fifth (frequency ratio 3 : 2, e.g. 440 Hz and 660 Hz) also shares many overtones. That is why simple frequency ratios sound harmonious to us.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein lauter Ton ist auch ein hoher Ton.“', zh: '“声音响，音调就高。”', en: '"A loud tone is also a high tone."' },
      fix: {
        de: 'Lautstärke und Tonhöhe sind verschiedene Dinge. Lauter wird ein Ton durch einen größeren Ausschlag (die Amplitude), höher durch eine größere Frequenz. Ein tiefer Ton kann sehr laut sein – denk an eine Basstrommel.',
        zh: '响度和音调是两回事。振幅（振动的幅度）越大，声音越响；频率越大，音调越高。低音也可以非常响——想一想大鼓。',
        en: 'Loudness and pitch are different things. A tone gets louder with a bigger swing (the amplitude), higher with a bigger frequency. A low tone can be very loud – think of a bass drum.'
      }
    },
    {
      claim: { de: '„T = 2,27 eingesetzt: f = 1 / 2,27 ≈ 0,44 Hz.“', zh: '“把 T = 2.27 代进去：f = 1 / 2.27 ≈ 0.44 Hz。”', en: '"Put in T = 2.27: f = 1 / 2.27 ≈ 0.44 Hz."' },
      fix: {
        de: 'Die 2,27 sind Millisekunden. Erst umrechnen: 2,27 ms = 0,00227 s. Dann ist f = 1 / 0,00227 s ≈ 440 Hz. Wer ms und s verwechselt, liegt um den Faktor 1000 daneben.',
        zh: '2.27 的单位是毫秒。要先换算：2.27 ms = 0.00227 s。于是 f = 1 / 0.00227 s ≈ 440 Hz。把 ms 和 s 搞混，结果就差了 1000 倍。',
        en: 'The 2.27 is in milliseconds. Convert first: 2.27 ms = 0.00227 s. Then f = 1 / 0.00227 s ≈ 440 Hz. Mixing up ms and s puts you off by a factor of 1000.'
      }
    },
    {
      claim: { de: '„Je mehr Kästchen eine Schwingung lang ist, desto tiefer der Ton.“', zh: '“一次振动占的格子越多，音调就越低。”', en: '"The more squares one vibration takes, the lower the tone."' },
      fix: {
        de: 'Nur bei derselben Zeitbasis. Bei 100 Hz war eine Schwingung 10, 5 oder 2 Kästchen lang – je nachdem, ob ein Kästchen 1, 2 oder 5 ms bedeutete. Erst Kästchen mal Zeitbasis ergibt die Zeit.',
        zh: '只有在时基相同时才成立。100 Hz 时，一次振动占 10 格、5 格或 2 格——取决于每格代表 1 ms、2 ms 还是 5 ms。格数乘以时基才是时间。',
        en: 'Only with the same time base. At 100 Hz one vibration was 10, 5 or 2 squares long – depending on whether a square meant 1, 2 or 5 ms. Only squares times time base gives the time.'
      }
    },
    {
      claim: { de: '„Ultraschall hört man nicht, weil er zu leise ist.“', zh: '“听不到超声波，是因为它太小声了。”', en: '"You can\'t hear ultrasound because it is too quiet."' },
      fix: {
        de: 'Er ist zu **hoch**, nicht zu leise: über etwa 20 000 Hz kann das Ohr nicht mehr mitschwingen, egal wie laut. Die Grenze sinkt mit dem Alter – viele Erwachsene hören über 15 000 Hz nichts mehr.',
        zh: '是因为它太**高**，而不是太小声：频率超过大约 20 000 Hz，耳朵就跟不上了，再响也听不到。这个上限会随年龄降低——很多成年人听不到 15 000 Hz 以上的声音。',
        en: 'It is too **high**, not too quiet: above about 20,000 Hz the ear can no longer vibrate along, however loud it is. The limit drops with age – many adults hear nothing above 15,000 Hz.'
      }
    }
  ],
  life: {
    de: `**Stimmen:** Orchester stimmen auf den Kammerton a¹ = 440 Hz – genau die Frequenz vom Anfang des Experiments. Eine Stimmgabel schwingt immer mit derselben Frequenz und gibt diesen Ton vor.

**Instrumente:** Eine kurze, straffe, dünne Saite schwingt schnell und klingt hoch; eine lange, dicke Saite schwingt langsam und klingt tief. Darum hat eine Gitarre dünne und dicke Saiten, und mit jedem Bund, auf den du drückst, wird die schwingende Saite kürzer und der Ton höher.

**Dein Hörbereich:** Menschen hören etwa 20 Hz bis 20 000 Hz. Darüber liegt [[ultraschall]] – Fledermäuse orten damit Insekten, Ärzte machen damit Bilder vom Baby im Bauch. Darunter liegt [[infraschall]] – Elefanten verständigen sich damit über Kilometer.`,
    zh: `**调音：** 乐队按标准音 a¹ = 440 Hz 调音——正是实验一开始的那个频率。音叉总是以同一个频率振动，用来给出这个音。

**乐器：** 又短又紧又细的弦振动得快，声音高；又长又粗的弦振动得慢，声音低。所以吉他有细弦和粗弦；你每按下一个品，振动的那段弦就变短，音就变高。

**你的听觉范围：** 人大约能听到 20 Hz 到 20 000 Hz 的声音。高于它的是[[ultraschall]]——蝙蝠用它寻找昆虫，医生用它给肚子里的宝宝拍 B 超。低于它的是[[infraschall]]——大象用它在几公里外互相联系。`,
    en: `**Tuning:** orchestras tune to concert pitch A = 440 Hz – exactly the frequency at the start of the experiment. A tuning fork always vibrates at the same frequency and gives that note.

**Instruments:** a short, tight, thin string vibrates fast and sounds high; a long, thick string vibrates slowly and sounds low. That is why a guitar has thin and thick strings, and every fret you press makes the vibrating string shorter and the note higher.

**Your hearing range:** humans hear about 20 Hz to 20,000 Hz. Above that is [[ultraschall]] – bats find insects with it, doctors take pictures of the baby in the womb. Below it is [[infraschall]] – elephants use it to talk across kilometres.`
  },
  quiz: [
    {
      q: { de: 'Am Oszilloskop dauert eine Schwingung 4 ms. Welche Frequenz hat der Ton?', zh: '示波器上一次振动持续 4 ms。这个声音的频率是多少？', en: 'On the oscilloscope one vibration lasts 4 ms. What is the frequency of the tone?' },
      options: [
        { de: '250 Hz', zh: '250 Hz', en: '250 Hz' },
        { de: '0,25 Hz', zh: '0.25 Hz', en: '0.25 Hz' },
        { de: '4 Hz', zh: '4 Hz', en: '4 Hz' },
        { de: '400 Hz', zh: '400 Hz', en: '400 Hz' }
      ],
      answer: 0,
      explain: { de: '4 ms = 0,004 s, also f = 1 / 0,004 s = 250 Hz. Mit 0,25 Hz hätte man die Millisekunden nicht umgerechnet.', zh: '4 ms = 0.004 s，所以 f = 1 / 0.004 s = 250 Hz。得到 0.25 Hz 是因为没有把毫秒换算成秒。', en: '4 ms = 0.004 s, so f = 1 / 0.004 s = 250 Hz. 0.25 Hz comes from not converting the milliseconds.' }
    },
    {
      q: { de: 'Ein Ton wird lauter gestellt, die Frequenz bleibt 440 Hz. Was ändert sich am Oszilloskop?', zh: '把声音调响，频率仍是 440 Hz。示波器上什么会变？', en: 'A tone is turned up, the frequency stays 440 Hz. What changes on the oscilloscope?' },
      options: [
        { de: 'Die Kurve schlägt weiter nach oben und unten aus; eine Schwingung bleibt gleich lang.', zh: '曲线上下摆动得更高更低；一次振动的长度不变。', en: 'The curve swings further up and down; one vibration stays the same length.' },
        { de: 'Eine Schwingung wird kürzer, weil der Ton höher wird.', zh: '一次振动变短，因为音调变高了。', en: 'One vibration gets shorter, because the tone gets higher.' },
        { de: 'Eine Schwingung wird länger.', zh: '一次振动变长。', en: 'One vibration gets longer.' }
      ],
      answer: 0,
      explain: { de: 'Lauter heißt größere Amplitude, also höherer Ausschlag. Die Frequenz und damit T = 2,27 ms bleiben gleich – und damit auch die Tonhöhe.', zh: '更响意味着振幅更大，曲线摆得更高。频率不变，所以 T = 2.27 ms 也不变——音调同样不变。', en: 'Louder means a bigger amplitude, so a taller swing. The frequency, and so T = 2.27 ms, stays the same – and so does the pitch.' }
    },
    {
      q: { de: 'Welcher Ton liegt genau eine Oktave unter 440 Hz?', zh: '哪个音正好比 440 Hz 低一个八度？', en: 'Which tone is exactly one octave below 440 Hz?' },
      options: [
        { de: '220 Hz', zh: '220 Hz', en: '220 Hz' },
        { de: '880 Hz', zh: '880 Hz', en: '880 Hz' },
        { de: '430 Hz', zh: '430 Hz', en: '430 Hz' },
        { de: '110 Hz', zh: '110 Hz', en: '110 Hz' }
      ],
      answer: 0,
      explain: { de: 'Eine Oktave tiefer heißt halbe Frequenz: 440 Hz / 2 = 220 Hz. 880 Hz ist eine Oktave höher, 110 Hz zwei Oktaven tiefer.', zh: '低一个八度就是频率减半：440 Hz ÷ 2 = 220 Hz。880 Hz 是高一个八度，110 Hz 是低两个八度。', en: 'One octave lower means half the frequency: 440 Hz / 2 = 220 Hz. 880 Hz is one octave higher, 110 Hz two octaves lower.' }
    }
  ],
  ledger: [
    { v: 4.55, calc: () => 1000 / 220, note: 'T at 220 Hz in ms (sim rounds to 2 decimals)' },
    { v: 4.5, calc: () => 1000 / 220 / 1, note: 'squares at 220 Hz, tb 1 ms (1 decimal)' },
    { v: 2.27, calc: () => 1000 / 440, note: 'T at 440 Hz in ms' },
    { v: 2.3, calc: () => 1000 / 440 / 1, note: 'squares at 440 Hz' },
    { v: 1.14, calc: () => 1000 / 880, note: 'T at 880 Hz in ms' },
    { v: 1.1, calc: () => 1000 / 880 / 1, note: 'squares at 880 Hz' },
    { v: 5, calc: () => 10 * 0.5, note: 'screen width at 0.5 ms/square (10 squares)' },
    { v: 10, calc: () => 1000 / 100, note: 'T at 100 Hz in ms; squares at tb 1' },
    { v: 5, calc: () => 1000 / 100 / 2, note: 'squares at 100 Hz, tb 2' },
    { v: 2, calc: () => 1000 / 100 / 5, note: 'squares at 100 Hz, tb 5' },
    { v: 0.00227, calc: () => 1 / 440, note: 'T at 440 Hz in s' },
    { v: 0.01, calc: () => 10 / 1000, note: '10 ms in s' },
    { v: 100, calc: () => 1 / 0.01, note: 'f from T = 0.01 s' },
    { v: 0.44, calc: () => 1 / 2.27, note: 'wrong calc with ms' },
    { v: 440, calc: () => 1 / 0.00227, approx: true, note: 'f from 0.00227 s (≈)' },
    { v: 1320, calc: () => 3 * 440, note: '3rd harmonic' },
    { v: 1760, calc: () => 4 * 440, note: '4th harmonic' },
    { v: 660, calc: () => 440 * 3 / 2, note: 'fifth above 440' },
    { v: 250, calc: () => 1 / 0.004, note: 'quiz 1' },
    { v: 0.004, calc: () => 4 / 1000, note: 'quiz 1: 4 ms in s' },
    { v: 0.25, calc: () => 1 / 4, note: 'quiz 1 wrong option' },
    { v: 110, calc: () => 440 / 4, note: 'two octaves below' }
  ]
});
