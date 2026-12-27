/* S-B01 · Tonhöhe und Frequenz / 音调与频率 / Pitch and frequency */
Lab.lesson({
  id: 'S-B01',
  requires: ['sims/sound.js', { src: 'sims/sound3d.js', module: true }],
  sim: () => Sims.sound3d({ f: 440, a: 5, tb: 1, yd: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { f: 440, a: 5, wave: 'sine', waves: ['sine'], d: 0.5, tb: 1, yd: 10, records: [], cols: ['f', 'tb', 'divT', 'T'], locked: ['f', 'a', 'wave', 'd', 'tb', 'yd', 'record'] },
      text: {
        de: '[[schall]] entsteht, wenn etwas hin und her schwingt – hier die Membran eines Lautsprechers. Ein Frequenzgenerator bestimmt, wie oft sie in jeder Sekunde schwingt: Das ist die [[frequenz]] f, gemessen in [[hertz]] (Hz). 440 Hz heißt: 440 Schwingungen pro Sekunde.\n\nEin Mikrofon wandelt den Schall in eine Spannung um. Das [[oszilloskop]] zeichnet diese Spannung über der Zeit auf: Jedes Kästchen nach rechts bedeutet hier 1 ms.\n\nMit dem Knopf **Ton anhören** kannst du den Ton wirklich hören – stelle die Lautstärke am Computer vorher leise!',
        zh: '物体来回[[schwingung]]时就会产生[[schall]]——这里振动的是扬声器的纸盆。信号发生器决定它每秒振动多少次：这就是[[frequenz]] f，单位是[[hertz]]（Hz）。440 Hz 表示每秒振动 440 次。\n\n话筒把声音转换成电压。[[oszilloskop]]把这个电压随时间的变化画出来：这里向右每一格表示 1 ms。\n\n点击**听声音**可以真的听到这个声音——请先把电脑的音量调小！',
        en: '[[schall]] is made when something moves back and forth – here the cone of a loudspeaker. A function generator sets how many times per second it vibrates: this is the [[frequenz]] f, measured in [[hertz]] (Hz). 440 Hz means 440 vibrations per second.\n\nA microphone turns the sound into a voltage. The [[oszilloskop]] draws this voltage against time: here each square to the right means 1 ms.\n\nWith the **Listen** button you can really hear the tone – turn the computer volume down first!'
      }
    },
    {
      type: 'task',
      sim: { locked: ['a', 'wave', 'd', 'tb', 'yd'] },
      text: {
        de: 'Stelle nacheinander **220 Hz, 440 Hz und 880 Hz** ein (Schieberegler oder Knopf am Generator) und trage jedes Mal die Messwerte ein. Zähle auf dem Schirm, wie viele Kästchen eine Schwingung lang ist. Wenn du magst, hör dir die Töne an.',
        zh: '依次调到 **220 Hz、440 Hz 和 880 Hz**（使用滑块或信号发生器上的旋钮），每次都记录数据。在屏幕上数一数一次振动占几格。如果愿意，也可以听一听这几个声音。',
        en: 'Set **220 Hz, 440 Hz and 880 Hz** in turn (slider or the generator knob) and record the values each time. Count on the screen how many squares one oscillation takes. Listen to the tones if you like.'
      },
      goal: s => [220, 440, 880].every(f => s.records.some(r => r.f === f)),
      done: {
        de: '220 Hz: eine Schwingung ist etwa 4,5 Kästchen lang, T = **4,55 ms**; 440 Hz: **2,27 ms**; 880 Hz: **1,14 ms**. Je höher die Frequenz, desto kürzer dauert eine Schwingung – und desto **höher** klingt der Ton. Doppelte Frequenz klingt genau eine [[oktave]] höher.',
        zh: '220 Hz：一次振动约占 4.5 格，T = **4.55 ms**；440 Hz：**2.27 ms**；880 Hz：**1.14 ms**。频率越高，一次振动的时间越短——声音听起来也越**高**。频率加倍，声音正好高一个[[oktave]]。',
        en: '220 Hz: one oscillation is about 4.5 squares long, T = **4.55 ms**; 440 Hz: **2.27 ms**; 880 Hz: **1.14 ms**. The higher the frequency, the shorter one oscillation – and the **higher** the tone sounds. Twice the frequency sounds exactly one [[oktave]] higher.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['a', 'wave', 'd', 'tb', 'yd', 'record'] },
      text: {
        de: 'Die Zeit für eine ganze Schwingung heißt [[periodendauer]] T. Frequenz und Periodendauer hängen so zusammen:\n\n<span class="formula">f = 1 / T     bzw.     T = 1 / f</span>\n\nBeispiel 440 Hz: T = 1 / 440 s = 0,00227 s = 2,27 ms.\n\nDie [[tonhoehe]] hängt nur von der Frequenz ab: hohe Frequenz – hoher Ton, niedrige Frequenz – tiefer Ton.',
        zh: '完成一次全振动所需的时间叫做[[periodendauer]] T。频率和周期的关系是：\n\n<span class="formula">f = 1 / T     即     T = 1 / f</span>\n\n例如 440 Hz：T = 1 / 440 s = 0.00227 s = 2.27 ms。\n\n[[tonhoehe]]只由频率决定：频率高，音调高；频率低，音调低。',
        en: 'The time for one complete oscillation is called the [[periodendauer]] T. Frequency and period are linked by:\n\n<span class="formula">f = 1 / T     or     T = 1 / f</span>\n\nExample 440 Hz: T = 1 / 440 s = 0.00227 s = 2.27 ms.\n\nThe [[tonhoehe]] depends only on the frequency: high frequency – high pitch, low frequency – low pitch.'
      }
    },
    {
      type: 'predict',
      sim: { f: 100, tb: 0.5, hideT: true, locked: ['f', 'a', 'wave', 'd', 'tb', 'yd', 'record'] },
      text: {
        de: 'Jetzt sind **100 Hz** eingestellt. Bei der Zeitbasis 0,5 ms pro Kästchen sieht man nur ein kurzes Stück der Kurve. Wie lang ist eine Schwingung?',
        zh: '现在调到了 **100 Hz**。时基为每格 0.5 ms 时，只能看到曲线的一小段。一次振动有多长时间？',
        en: 'Now **100 Hz** is set. With a time base of 0.5 ms per square you only see a short piece of the curve. How long is one oscillation?'
      },
      options: [
        { de: '10 ms', zh: '10 ms', en: '10 ms' },
        { de: '1 ms', zh: '1 ms', en: '1 ms' },
        { de: '100 ms', zh: '100 ms', en: '100 ms' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['f', 'a', 'wave', 'd', 'yd'] },
      text: {
        de: 'Wähle die **Zeitbasis** so, dass auf dem Schirm **eine bis fünf ganze Schwingungen** zu sehen sind, und trage die Werte ein.',
        zh: '选择合适的**时基**，使屏幕上能看到**一到五次完整的振动**，并记录数据。',
        en: 'Choose the **time base** so that **one to five complete oscillations** are visible on the screen, and record the values.'
      },
      goal: s => s.records.some(r => r.f === 100 && 10 * r.tb / r.T >= 1 && 10 * r.tb / r.T <= 5),
      done: {
        de: 'Bei 1 ms pro Kästchen ist eine Schwingung 10 Kästchen lang, bei 2 ms pro Kästchen 5 Kästchen, bei 5 ms 2 Kästchen. Jedes Mal ergibt sich **T = 10 ms = 0,01 s**, und tatsächlich: f = 1 / 0,01 s = 100 Hz.',
        zh: '每格 1 ms 时，一次振动占 10 格；每格 2 ms 时占 5 格；每格 5 ms 时占 2 格。每次都得到 **T = 10 ms = 0.01 s**，确实 f = 1 / 0.01 s = 100 Hz。',
        en: 'At 1 ms per square one oscillation is 10 squares long, at 2 ms per square 5 squares, at 5 ms 2 squares. Each time you get **T = 10 ms = 0.01 s**, and indeed f = 1 / 0.01 s = 100 Hz.'
      }
    },
    {
      type: 'explain',
      sim: { f: 1000, tb: 0.5, locked: ['a', 'wave', 'd', 'yd', 'record'] },
      text: {
        de: 'Menschen hören Frequenzen von etwa **20 Hz bis 20 000 Hz** (20 kHz) – das ist der [[hoerbereich]]. Mit dem Alter sinkt die obere Grenze; viele Erwachsene hören über 15 kHz nichts mehr. Probiere es mit dem Schieberegler aus (leise!).\n\nSchall über 20 kHz heißt [[ultraschall]]: Fledermäuse und Delfine nutzen ihn, Ärzte machen damit Bilder. Schall unter 20 Hz heißt [[infraschall]]: Elefanten verständigen sich damit über weite Strecken.',
        zh: '人能听到大约 **20 Hz 到 20 000 Hz**（20 kHz）的声音——这是人的[[hoerbereich]]。随着年龄增长，上限会降低；很多成年人已经听不到 15 kHz 以上的声音了。用滑块试一试（音量要小！）。\n\n高于 20 kHz 的声音叫做[[ultraschall]]：蝙蝠和海豚利用它，医生用它拍 B 超图像。低于 20 Hz 的声音叫做[[infraschall]]：大象用它进行远距离交流。',
        en: 'Humans hear frequencies from about **20 Hz to 20,000 Hz** (20 kHz) – this is the [[hoerbereich]]. With age the upper limit drops; many adults hear nothing above 15 kHz. Try it with the slider (quietly!).\n\nSound above 20 kHz is called [[ultraschall]]: bats and dolphins use it, doctors make images with it. Sound below 20 Hz is called [[infraschall]]: elephants use it to communicate over long distances.'
      }
    },
    {
      type: 'task',
      sim: { f: 220, tb: 5, waves: ['sine', 'tone', 'noise'], wave: 'sine', locked: ['f', 'a', 'd', 'tb', 'yd'] },
      text: {
        de: 'Nicht jedes Schallsignal ist eine glatte Sinuskurve. Wähle nacheinander **Klang** und **Geräusch**, trage jeweils die Messwerte ein und vergleiche die Bilder auf dem Schirm (und den Höreindruck).',
        zh: '并不是每个声音信号都是平滑的正弦曲线。依次选择**乐音**和**噪声**，分别记录数据，比较屏幕上的图形（以及听到的声音）。',
        en: 'Not every sound signal is a smooth sine curve. Choose **musical sound** and **noise** in turn, record the values each time and compare the pictures on the screen (and how they sound).'
      },
      goal: s => ['tone', 'noise'].every(w => s.records.some(r => r.wave === w)),
      done: {
        de: 'Ein [[ton]] ist eine reine Sinusschwingung. Ein [[klang]] (z. B. von einer Geige) wiederholt sich auch regelmäßig mit derselben Periodendauer – er hat also dieselbe Tonhöhe –, ist aber aus dem Grundton und höheren Teilschwingungen zusammengesetzt; jede davon heißt [[oberton]]. Ein [[geraeusch]] ist völlig unregelmäßig und hat keine bestimmte Tonhöhe.',
        zh: '[[ton]]是纯粹的正弦振动。[[klang]]（例如小提琴的声音）也以相同的周期有规律地重复——所以音调相同——但它是由基音和[[oberton]]组成的。[[geraeusch]]完全没有规律，没有确定的音调。',
        en: 'A [[ton]] is a pure sine oscillation. A [[klang]] (e.g. from a violin) also repeats regularly with the same period – so it has the same pitch – but is made up of the fundamental and higher partial vibrations; each of them is called an [[oberton]]. A [[geraeusch]] is completely irregular and has no definite pitch.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[schall]] entsteht durch Schwingungen.</li><li>[[frequenz]] f = Schwingungen pro Sekunde, Einheit 1 [[hertz]] = 1/s. [[periodendauer]] T = Dauer einer Schwingung; **f = 1 / T**.</li><li>Je größer die Frequenz, desto höher der Ton ([[tonhoehe]]); doppelte Frequenz = eine [[oktave]] höher.</li><li>[[hoerbereich]] des Menschen: etwa 20 Hz bis 20 kHz; darüber [[ultraschall]], darunter [[infraschall]].</li><li>[[ton]]: Sinus · [[klang]]: periodisch mit Obertönen · [[geraeusch]]: unregelmäßig.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[schall]]是由振动产生的。</li><li>[[frequenz]] f = 每秒振动的次数，单位 1 [[hertz]] = 1/s。[[periodendauer]] T = 振动一次所需的时间；**f = 1 / T**。</li><li>频率越大，音调越高（[[tonhoehe]]）；频率加倍 = 高一个[[oktave]]。</li><li>人的[[hoerbereich]]：大约 20 Hz 到 20 kHz；高于它的是[[ultraschall]]，低于它的是[[infraschall]]。</li><li>[[ton]]：正弦 · [[klang]]：带泛音的周期性振动 · [[geraeusch]]：无规律。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[schall]] is made by vibrations.</li><li>[[frequenz]] f = vibrations per second, unit 1 [[hertz]] = 1/s. [[periodendauer]] T = time of one oscillation; **f = 1 / T**.</li><li>The higher the frequency, the higher the tone ([[tonhoehe]]); twice the frequency = one [[oktave]] higher.</li><li>Human [[hoerbereich]]: about 20 Hz to 20 kHz; above it [[ultraschall]], below it [[infraschall]].</li><li>[[ton]]: sine · [[klang]]: periodic with overtones · [[geraeusch]]: irregular.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Stimmgabel schwingt 256-mal pro Sekunde. Welche Frequenz hat sie?', zh: '一个音叉每秒振动 256 次。它的频率是多少？', en: 'A tuning fork vibrates 256 times per second. What is its frequency?' },
          options: [{ de: '256 Hz', zh: '256 Hz', en: '256 Hz' }, { de: '1/256 Hz', zh: '1/256 Hz', en: '1/256 Hz' }, { de: '25,6 Hz', zh: '25.6 Hz', en: '25.6 Hz' }],
          answer: 0,
          explain: { de: 'Die Frequenz gibt an, wie viele Schwingungen pro Sekunde stattfinden: 256 pro Sekunde = 256 Hz.', zh: '频率表示每秒振动多少次：每秒 256 次 = 256 Hz。', en: 'The frequency tells how many vibrations happen per second: 256 per second = 256 Hz.' }
        },
        {
          q: { de: 'Auf dem Oszilloskop dauert eine Schwingung 5 ms. Welche Frequenz hat der Ton?', zh: '示波器上一次振动持续 5 ms。这个声音的频率是多少？', en: 'On the oscilloscope one oscillation lasts 5 ms. What is the frequency of the tone?' },
          options: [{ de: '200 Hz', zh: '200 Hz', en: '200 Hz' }, { de: '5 Hz', zh: '5 Hz', en: '5 Hz' }, { de: '500 Hz', zh: '500 Hz', en: '500 Hz' }],
          answer: 0,
          explain: { de: 'f = 1 / T = 1 / 0,005 s = 200 Hz. In einer Sekunde passen 200 Schwingungen von je 5 ms.', zh: 'f = 1 / T = 1 ÷ 0.005 s = 200 Hz。一秒钟里能容纳 200 次各为 5 ms 的振动。', en: 'f = 1 / T = 1 ÷ 0.005 s = 200 Hz. 200 vibrations of 5 ms each fit into one second.' }
        },
        {
          q: { de: 'Welcher Ton klingt eine Oktave höher als 330 Hz?', zh: '哪个声音比 330 Hz 高一个八度？', en: 'Which tone sounds one octave higher than 330 Hz?' },
          options: [{ de: '660 Hz', zh: '660 Hz', en: '660 Hz' }, { de: '340 Hz', zh: '340 Hz', en: '340 Hz' }, { de: '165 Hz', zh: '165 Hz', en: '165 Hz' }],
          answer: 0,
          explain: { de: 'Eine Oktave höher heißt: doppelte Frequenz. 2 · 330 Hz = 660 Hz. Eine Oktave tiefer wären 165 Hz.', zh: '高八度就是频率加倍：2 × 330 Hz = 660 Hz。低八度则是 165 Hz。', en: 'One octave higher means double the frequency: 2 × 330 Hz = 660 Hz. One octave lower would be 165 Hz.' }
        },
        {
          q: { de: 'Eine Hundepfeife pfeift mit 25 kHz. Warum hören wir sie nicht?', zh: '狗哨的频率是 25 kHz。为什么我们听不到？', en: 'A dog whistle sounds at 25 kHz. Why can\'t we hear it?' },
          options: [{ de: 'Das ist Ultraschall, oberhalb unseres Hörbereichs.', zh: '这是超声波，超出了我们的听觉范围。', en: 'It is ultrasound, above our range of hearing.' }, { de: 'Das ist Infraschall.', zh: '这是次声波。', en: 'It is infrasound.' }, { de: 'Die Pfeife ist zu leise.', zh: '哨声太小了。', en: 'The whistle is too quiet.' }],
          answer: 0,
          explain: { de: 'Unser Hörbereich reicht von etwa 20 Hz bis 20 kHz. 25 kHz liegt darüber: Ultraschall. Infraschall liegt unter 20 Hz.', zh: '我们的听觉范围约为 20 Hz 到 20 kHz。25 kHz 高于这个范围：是超声波。次声波低于 20 Hz。', en: 'Our hearing range is about 20 Hz to 20 kHz. 25 kHz is above that: ultrasound. Infrasound is below 20 Hz.' }
        }
      ]
    }
  ]
});
