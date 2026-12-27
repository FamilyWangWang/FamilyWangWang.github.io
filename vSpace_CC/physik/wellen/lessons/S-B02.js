/* S-B02 · Lautstärke und Amplitude / 响度与振幅 / Loudness and amplitude */
Lab.lesson({
  id: 'S-B02',
  requires: ['sims/sound.js', { src: 'sims/sound3d.js', module: true }],
  sim: () => Sims.sound3d({ f: 440, a: 2, tb: 1, yd: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { f: 440, a: 2, wave: 'sine', waves: ['sine'], d: 0.5, tb: 1, yd: 10, records: [], cols: ['a', 'divA', 'u', 'L'], locked: ['f', 'a', 'wave', 'd', 'tb', 'yd', 'record'] },
      text: {
        de: 'Ein Lautsprecher spielt einen Ton von 440 Hz, ein Mikrofon in 0,5 m Abstand nimmt ihn auf, das [[oszilloskop]] zeigt die Schwingung.\n\nDie größte Auslenkung aus der Mittellinie heißt [[amplitude]]. Am Schirm misst man sie in Kästchen nach oben (hier 10 mV pro Kästchen).\n\nDaneben liegt ein Schallpegelmesser. Er zeigt den [[schallpegel]] in [[dezibel]] (dB) an.',
        zh: '扬声器发出 440 Hz 的声音，0.5 m 远处的话筒接收声音，[[oszilloskop]]显示出振动的图形。\n\n偏离中线的最大距离叫做[[amplitude]]。在屏幕上从中线向上数格子来测量（这里每格 10 mV）。\n\n旁边放着一个声级计，它显示[[schallpegel]]，单位是[[dezibel]]（dB）。',
        en: 'A loudspeaker plays a 440 Hz tone, a microphone 0.5 m away picks it up, and the [[oszilloskop]] shows the oscillation.\n\nThe largest displacement from the centre line is called the [[amplitude]]. On the screen you measure it in squares upwards (here 10 mV per square).\n\nNext to it lies a sound level meter. It shows the [[schallpegel]] in [[dezibel]]s (dB).'
      }
    },
    {
      type: 'task',
      sim: { locked: ['f', 'wave', 'd', 'tb', 'yd'] },
      text: {
        de: 'Stelle den Lautstärkeregler nacheinander auf **2, 5 und 10** und trage jedes Mal die Messwerte ein. Hör es dir an, wenn du magst (leise beginnen!).',
        zh: '把音量旋钮依次调到 **2、5 和 10**，每次都记录数据。愿意的话可以听一听（先从小音量开始！）。',
        en: 'Set the volume knob to **2, 5 and 10** in turn and record the values each time. Listen if you like (start quietly!).'
      },
      goal: s => [2, 5, 10].every(a => s.records.some(r => r.a === a && r.d === 0.5)),
      done: {
        de: 'Stufe 2: Amplitude 0,8 Kästchen, **63 dB**; Stufe 5: 2,0 Kästchen, **71 dB**; Stufe 10: 4,0 Kästchen, **77 dB**. Je größer die Amplitude, desto **lauter** der Ton. Bei doppelter Amplitude steigt der Schallpegel um 6 dB.',
        zh: '第 2 挡：振幅 0.8 格，**63 dB**；第 5 挡：2.0 格，**71 dB**；第 10 挡：4.0 格，**77 dB**。振幅越大，声音越**响**。振幅加倍，声级升高 6 dB。',
        en: 'Setting 2: amplitude 0.8 squares, **63 dB**; setting 5: 2.0 squares, **71 dB**; setting 10: 4.0 squares, **77 dB**. The larger the amplitude, the **louder** the tone. Doubling the amplitude raises the sound level by 6 dB.'
      }
    },
    {
      type: 'predict',
      sim: { a: 10, locked: ['f', 'a', 'wave', 'd', 'tb', 'yd', 'record'] },
      text: {
        de: 'Der Ton ist jetzt laut (Stufe 10). Hat sich dabei auch die **Tonhöhe** geändert? Vergleiche die Breite einer Schwingung auf dem Schirm mit vorher.',
        zh: '现在声音很响（第 10 挡）。**音调**也变了吗？把屏幕上一次振动的宽度和刚才比较一下。',
        en: 'The tone is loud now (setting 10). Has the **pitch** changed too? Compare the width of one oscillation on the screen with before.'
      },
      options: [
        { de: 'Nein – die Periodendauer ist gleich geblieben.', zh: '没有——周期没有变。', en: 'No – the period has stayed the same.' },
        { de: 'Ja, laute Töne sind höher.', zh: '变了，响的声音更高。', en: 'Yes, loud tones are higher.' },
        { de: 'Ja, laute Töne sind tiefer.', zh: '变了，响的声音更低。', en: 'Yes, loud tones are lower.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['f', 'a', 'wave', 'd', 'tb', 'yd', 'record'] },
      text: {
        de: 'Ein Schallsignal hat zwei voneinander unabhängige Eigenschaften:\n\n<ul><li>die [[frequenz]] (wie oft pro Sekunde) – sie bestimmt die **Tonhöhe**;</li><li>die [[amplitude]] (wie weit die Schwingung ausschlägt) – sie bestimmt die **Lautstärke**.</li></ul>\n\nAuf dem Oszilloskop: Breite der Schwingung ↔ Tonhöhe, Höhe der Schwingung ↔ Lautstärke.',
        zh: '声音信号有两个彼此独立的特征：\n\n<ul><li>[[frequenz]]（每秒振动多少次）——决定**音调**；</li><li>[[amplitude]]（振动幅度有多大）——决定**响度**。</li></ul>\n\n在示波器上：一次振动的宽度 ↔ 音调，振动的高度 ↔ 响度。',
        en: 'A sound signal has two independent properties:\n\n<ul><li>the [[frequenz]] (how often per second) – it sets the **pitch**;</li><li>the [[amplitude]] (how far the oscillation swings) – it sets the **loudness**.</li></ul>\n\nOn the oscilloscope: width of an oscillation ↔ pitch, height of an oscillation ↔ loudness.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Das Mikrofon wird von 0,5 m auf **1 m** vom Lautsprecher weggerückt. In der Nähe sind keine Wände, die den Schall zurückwerfen. Was passiert mit der Amplitude am Schirm?',
        zh: '把话筒从距扬声器 0.5 m 处移到 **1 m** 处。附近没有会反射声音的墙。屏幕上的振幅会怎样？',
        en: 'The microphone is moved from 0.5 m to **1 m** away from the loudspeaker. There are no walls nearby that reflect the sound. What happens to the amplitude on the screen?'
      },
      options: [
        { de: 'Sie wird halb so groß.', zh: '变为一半。', en: 'It halves.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie wird ein Viertel so groß.', zh: '变为四分之一。', en: 'It drops to a quarter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['f', 'a', 'wave', 'tb', 'yd'], cols: ['d', 'divA', 'u', 'L'] },
      text: {
        de: 'Schiebe das Mikrofon auf **0,5 m, 1 m und 2 m** (im 3D-Bild ziehen oder unten wählen) und trage jedes Mal die Messwerte ein.',
        zh: '把话筒依次放在 **0.5 m、1 m 和 2 m** 处（在 3D 画面中拖动，或在下面选择），每次都记录数据。',
        en: 'Move the microphone to **0.5 m, 1 m and 2 m** (drag it in the 3D view or choose below) and record the values each time.'
      },
      goal: s => [0.5, 1, 2].every(d => s.records.some(r => r.a === 10 && r.d === d)),
      done: {
        de: '0,5 m: 4,0 Kästchen, **77 dB**; 1 m: 2,0 Kästchen, **71 dB**; 2 m: 1,0 Kästchen, **65 dB**. Doppelter Abstand – halbe Amplitude, 6 dB weniger. Schall breitet sich nach allen Seiten aus und verteilt sich dabei.',
        zh: '0.5 m：4.0 格，**77 dB**；1 m：2.0 格，**71 dB**；2 m：1.0 格，**65 dB**。距离加倍，振幅减半，声级降低 6 dB。声音向四面八方传播，在传播中分散开了。',
        en: '0.5 m: 4.0 squares, **77 dB**; 1 m: 2.0 squares, **71 dB**; 2 m: 1.0 square, **65 dB**. Twice the distance – half the amplitude, 6 dB less. Sound spreads out in all directions and thins out on the way.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['f', 'wave', 'tb', 'yd', 'record'] },
      text: {
        de: 'Unser Ohr hört sehr leise und sehr laute Töne. Darum misst man den [[schallpegel]] in [[dezibel]]: **+10 dB** empfinden wir etwa als **doppelt so laut**.\n\n<table class="meter-table"><tr><th>Schallquelle</th><th>Schallpegel</th></tr><tr><td>Flüstern</td><td>30 dB</td></tr><tr><td>Gespräch</td><td>60 dB</td></tr><tr><td>Straßenverkehr</td><td>80 dB</td></tr><tr><td>Disco, Kopfhörer laut</td><td>100 dB</td></tr><tr><td>Düsenflugzeug nah</td><td>130 dB (über der Schmerzgrenze von etwa 120 dB)</td></tr></table>\n\nWer lange Zeit mehr als 85 dB hört, kann sein Gehör **dauerhaft** schädigen. Kopfhörer also nicht zu laut stellen!',
        zh: '我们的耳朵能听到很轻的声音，也能听到很响的声音。所以用[[dezibel]]来表示[[schallpegel]]：声级**增加 10 dB**，我们感觉大约**响了一倍**。\n\n<table class="meter-table"><tr><th>声源</th><th>声级</th></tr><tr><td>耳语</td><td>30 dB</td></tr><tr><td>谈话</td><td>60 dB</td></tr><tr><td>街道交通</td><td>80 dB</td></tr><tr><td>迪斯科、耳机开得很响</td><td>100 dB</td></tr><tr><td>近处的喷气式飞机</td><td>130 dB（超过约 120 dB 的痛阈）</td></tr></table>\n\n长时间听 85 dB 以上的声音，可能对听力造成**永久性**损伤。所以耳机音量不要开得太大！',
        en: 'Our ears hear very quiet and very loud sounds. That is why the [[schallpegel]] is measured in [[dezibel]]s: **+10 dB** feels roughly **twice as loud**.\n\n<table class="meter-table"><tr><th>Source</th><th>Sound level</th></tr><tr><td>whisper</td><td>30 dB</td></tr><tr><td>conversation</td><td>60 dB</td></tr><tr><td>street traffic</td><td>80 dB</td></tr><tr><td>disco, loud headphones</td><td>100 dB</td></tr><tr><td>jet plane nearby</td><td>130 dB (above the threshold of pain, about 120 dB)</td></tr></table>\n\nListening to more than 85 dB for a long time can damage your hearing **for good**. So don\'t turn headphones up too loud!'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[amplitude]] ist die größte Auslenkung einer Schwingung.</li><li>Große Amplitude – lauter Ton; die Tonhöhe hängt davon nicht ab.</li><li>Mit wachsendem Abstand von der Schallquelle wird der Schall leiser: im Freien (ohne Wände) gilt: doppelter Abstand – halbe Amplitude.</li><li>Der [[schallpegel]] wird in [[dezibel]] (dB) gemessen; +10 dB wirken etwa doppelt so laut. Über 85 dB auf Dauer schadet dem Gehör.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[amplitude]]是振动偏离平衡位置的最大距离。</li><li>振幅大，声音响；音调与振幅无关。</li><li>离声源越远，声音越轻：在空旷处（没有墙）：距离加倍，振幅减半。</li><li>[[schallpegel]]用[[dezibel]]（dB）表示；增加 10 dB 听起来大约响一倍。长期处于 85 dB 以上会损害听力。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[amplitude]] is the largest displacement of an oscillation.</li><li>Large amplitude – loud tone; the pitch does not depend on it.</li><li>The further from the source, the quieter the sound: in the open (no walls), twice the distance – half the amplitude.</li><li>The [[schallpegel]] is measured in [[dezibel]]s (dB); +10 dB sounds roughly twice as loud. More than 85 dB for long periods damages hearing.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Zwei Töne haben die gleiche Frequenz, aber der zweite hat die doppelte Amplitude. Wie klingt er?', zh: '两个声音频率相同，但第二个的振幅是第一个的两倍。它听起来怎样？', en: 'Two tones have the same frequency, but the second has twice the amplitude. How does it sound?' },
          options: [{ de: 'Gleich hoch, aber lauter', zh: '音调相同，但更响', en: 'Same pitch, but louder' }, { de: 'Höher und lauter', zh: '更高也更响', en: 'Higher and louder' }, { de: 'Eine Oktave höher', zh: '高一个八度', en: 'One octave higher' }],
          answer: 0,
          explain: { de: 'Die Tonhöhe hängt nur von der Frequenz ab, die Lautstärke von der Amplitude. Doppelte Amplitude: gleicher Ton, 6 dB lauter.', zh: '音调只取决于频率，响度取决于振幅。振幅加倍：音调不变，响度增加 6 dB。', en: 'The pitch depends only on the frequency, the loudness on the amplitude. Double the amplitude: the same note, 6 dB louder.' }
        },
        {
          q: { de: 'Woran erkennt man auf dem Oszilloskop einen lauteren Ton?', zh: '在示波器上怎样看出声音更响？', en: 'How can you spot a louder tone on the oscilloscope?' },
          options: [{ de: 'Die Kurve schlägt höher aus.', zh: '曲线振动的幅度更大。', en: 'The curve swings higher.' }, { de: 'Die Schwingungen liegen enger beieinander.', zh: '振动更密集。', en: 'The oscillations are closer together.' }, { de: 'Die Kurve wird breiter.', zh: '曲线变宽了。', en: 'The curve gets wider.' }],
          answer: 0,
          explain: { de: 'Ein lauterer Ton hat eine größere Amplitude: Die Kurve schlägt höher nach oben und unten aus. Enger liegende Schwingungen bedeuten eine höhere Frequenz, also einen höheren Ton.', zh: '响度更大的声音振幅更大：曲线上下摆动得更高。振动排得更密表示频率更高，也就是音调更高。', en: 'A louder sound has a larger amplitude: the curve swings higher up and down. Vibrations packed closer together mean a higher frequency, i.e. a higher note.' }
        },
        {
          q: { de: 'In 2 m Abstand misst man 70 dB. Etwa wie viel in 4 m (freies Feld)?', zh: '在 2 m 处测得 70 dB。在 4 m 处（空旷处）大约是多少？', en: 'At 2 m you measure 70 dB. About how much at 4 m (open field)?' },
          options: [{ de: '64 dB', zh: '64 dB', en: '64 dB' }, { de: '35 dB', zh: '35 dB', en: '35 dB' }, { de: '70 dB', zh: '70 dB', en: '70 dB' }],
          answer: 0,
          explain: { de: 'Im freien Feld halbiert sich die Amplitude bei doppeltem Abstand: 6 dB weniger. 2 m → 4 m: 70 dB − 6 dB = 64 dB. Der Pegel halbiert sich nicht.', zh: '在自由声场中，距离加倍时振幅减半：声级减少 6 dB。2 m → 4 m：70 dB − 6 dB = 64 dB。声级并不是减半。', en: 'In the open, the amplitude halves when the distance doubles: 6 dB less. 2 m → 4 m: 70 dB − 6 dB = 64 dB. The level does not halve.' }
        },
        {
          q: { de: 'Ab welchem Schallpegel kann dauerhaftes Hören dem Gehör schaden?', zh: '长期处于多大声级的环境中会损害听力？', en: 'From what sound level can long-term listening damage hearing?' },
          options: [{ de: 'etwa 85 dB', zh: '大约 85 dB', en: 'about 85 dB' }, { de: 'etwa 30 dB', zh: '大约 30 dB', en: 'about 30 dB' }, { de: 'erst ab 200 dB', zh: '200 dB 以上', en: 'only from 200 dB' }],
          answer: 0,
          explain: { de: 'Ab etwa 85 dB kann Lärm, den man lange und oft hört, das Gehör dauerhaft schädigen. 30 dB ist sehr leise, und ab etwa 120 dB tut Schall schon weh.', zh: '大约 85 dB 起，长时间、经常听到的噪声会对听力造成永久损伤。30 dB 非常安静，而大约 120 dB 起声音就会让人疼痛。', en: 'From about 85 dB, noise heard long and often can damage hearing permanently. 30 dB is very quiet, and from about 120 dB sound already hurts.' }
        }
      ]
    }
  ]
});
