/* S-A02 · Das Ohr und das Hören / 耳朵与听觉 / The ear and hearing */
Lab.lesson({
  id: 'S-A02',
  requires: ['sims/sources.js', { src: 'sims/sources3d.js', module: true }],
  sim: () => Sims.sources3d({ mode: 'ear', modes: ['ear'], fi: 6, L: 40, age: 12 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ear', modes: ['ear'], fi: 6, L: 40, age: 12, reset: true, records: [], locked: ['mode', 'f', 'L', 'age', 'record'] },
      text: {
        de: 'Wie kommt der Schall in unseren Kopf?\n\n<ul><li>Die **Ohrmuschel** fängt den Schall auf und leitet ihn in den **Gehörgang**.</li><li>Am Ende des Gehörgangs bringt der Schall das [[trommelfell]] zum Schwingen, ein dünnes Häutchen.</li><li>Drei winzige [[gehoerknoechelchen]] – Hammer, Amboss und Steigbügel – übertragen die Schwingung ins Innenohr.</li><li>In der flüssigkeitsgefüllten [[hoerschnecke]] sitzen Tausende Sinneszellen mit feinen Härchen. Sie wandeln die Schwingung in Nervensignale um, die über den Hörnerv zum Gehirn laufen.</li></ul>\n\nMit einem Hörtestgerät (Audiometer) prüft man, welche Töne ein Mensch hört. Über Kopfhörer werden Töne mit einstellbarer Frequenz und Lautstärke abgespielt.',
        zh: '声音是怎样进入我们大脑的？\n\n<ul><li>**耳廓**收集声音，并把它送进**外耳道**。</li><li>在外耳道的尽头，声音使[[trommelfell]]（一层薄膜）振动起来。</li><li>三块很小的[[gehoerknoechelchen]]——锤骨、砧骨和镫骨——把振动传到内耳。</li><li>充满液体的[[hoerschnecke]]里有成千上万个带有细小绒毛的感觉细胞，它们把振动变成神经信号，通过听神经传到大脑。</li></ul>\n\n用听力测试仪可以检查一个人能听到哪些声音。耳机里播放频率和响度可以调节的声音。',
        en: 'How does sound get into our heads?\n\n<ul><li>The **outer ear** catches the sound and leads it into the **ear canal**.</li><li>At the end of the ear canal the sound makes the [[trommelfell]], a thin membrane, vibrate.</li><li>Three tiny [[gehoerknoechelchen]] – hammer, anvil and stirrup – pass the vibration on into the inner ear.</li><li>In the fluid-filled [[hoerschnecke]], thousands of sensory cells with fine hairs turn the vibration into nerve signals that travel along the auditory nerve to the brain.</li></ul>\n\nA hearing-test device (audiometer) checks which tones a person can hear. Tones of adjustable frequency and loudness are played through headphones.'
      }
    },
    {
      type: 'task',
      sim: { fi: 6, L: 40, age: 12, locked: ['mode', 'f', 'age'] },
      text: {
        de: 'Die Testperson ist 12 Jahre alt, der Ton hat **1000 Hz**. Wie leise darf er sein, damit sie ihn gerade noch hört? Stelle den Schallpegel auf **10 dB** und auf **0 dB** und trage beide Ergebnisse ein.',
        zh: '受试者 12 岁，声音的频率是 **1000 Hz**。声音最轻到什么程度她还能听到？把声级分别调到 **10 dB** 和 **0 dB**，记录两个结果。',
        en: 'The listener is 12 years old, the tone is **1000 Hz**. How quiet can it be and still just be heard? Set the sound level to **10 dB** and to **0 dB** and record both results.'
      },
      goal: s => [10, 0].every(L => s.records.some(r => r.f === 1000 && r.age === 12 && r.L === L)),
      done: {
        de: '10 dB: gehört, 0 dB: nicht gehört. Die Grenze liegt bei etwa 3 dB – das ist die [[hoerschwelle]] bei 1000 Hz. Im Diagramm siehst du die Hörschwelle für alle Frequenzen als blaue Kurve: Alles **oberhalb** der Kurve hört man. Bei 3000 bis 4000 Hz ist das Ohr am empfindlichsten.',
        zh: '10 dB：听到了；0 dB：没听到。界限大约在 3 dB——这就是 1000 Hz 时的[[hoerschwelle]]。图中的蓝色曲线是各个频率的听阈：曲线**上方**的声音都能听到。在 3000 到 4000 Hz 之间，耳朵最灵敏。',
        en: '10 dB: heard, 0 dB: not heard. The limit is about 3 dB – that is the [[hoerschwelle]] at 1000 Hz. The graph shows the threshold of hearing for all frequencies as a blue curve: everything **above** the curve can be heard. The ear is most sensitive at 3000 to 4000 Hz.'
      }
    },
    {
      type: 'task',
      sim: { L: 90, age: 12, records: [], locked: ['mode', 'L', 'age'] },
      text: {
        de: 'Jetzt ist der Ton sehr laut (**90 dB**). Prüfe die Grenzen des Hörbereichs: Spiele **10 Hz, 20 Hz, 20 kHz und 25 kHz** ab und trage jeweils ein, ob der Ton gehört wird.',
        zh: '现在声音很响（**90 dB**）。检查听觉范围的界限：依次播放 **10 Hz、20 Hz、20 kHz 和 25 kHz**，每次记录是否听到。',
        en: 'Now the tone is very loud (**90 dB**). Test the limits of the hearing range: play **10 Hz, 20 Hz, 20 kHz and 25 kHz** and record each time whether the tone is heard.'
      },
      goal: s => [10, 20, 20000, 25000].every(f => s.records.some(r => r.f === f && r.L === 90 && r.age === 12)),
      done: {
        de: '20 Hz und 20 kHz: gerade noch gehört. 10 Hz und 25 kHz: nicht gehört – auch nicht bei 90 dB. Der [[hoerbereich]] des Menschen reicht von etwa **20 Hz bis 20 000 Hz**. Darunter liegt [[infraschall]] (Elefanten verständigen sich damit), darüber [[ultraschall]] (Hunde und Fledermäuse hören ihn).',
        zh: '20 Hz 和 20 kHz：刚好能听到。10 Hz 和 25 kHz：听不到——即使在 90 dB 时也听不到。人的[[hoerbereich]]大约是 **20 Hz 到 20 000 Hz**。低于这个范围的是[[infraschall]]（大象用它交流），高于这个范围的是[[ultraschall]]（狗和蝙蝠能听到）。',
        en: '20 Hz and 20 kHz: just heard. 10 Hz and 25 kHz: not heard – not even at 90 dB. The human [[hoerbereich]] goes from about **20 Hz to 20 000 Hz**. Below it lies [[infraschall]] (elephants use it to communicate), above it [[ultraschall]] (dogs and bats can hear it).'
      }
    },
    {
      type: 'predict',
      sim: { L: 60, fi: 11, age: 12, records: [], locked: ['mode', 'f', 'L', 'age', 'record'] },
      text: {
        de: 'Ein Ton von 16 kHz mit 60 dB: Die 12-Jährige hört ihn gut. Hört ihn auch ihr 70-jähriger Großvater?',
        zh: '一个 16 kHz、60 dB 的声音：12 岁的女孩能听得很清楚。她 70 岁的爷爷也能听到吗？',
        en: 'A 16 kHz tone at 60 dB: the 12-year-old hears it well. Does her 70-year-old grandfather hear it too?'
      },
      options: [
        { de: 'Nein, im Alter hört man hohe Töne schlechter.', zh: '听不到，年纪大了，高音会听不清。', en: 'No, with age you hear high tones less well.' },
        { de: 'Ja, das Gehör ändert sich nicht.', zh: '能，听力不会变化。', en: 'Yes, hearing does not change.' },
        { de: 'Nein, im Alter hört man tiefe Töne schlechter.', zh: '听不到，年纪大了，低音会听不清。', en: 'No, with age you hear low tones less well.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { L: 60, records: [], locked: ['mode', 'L'] },
      text: {
        de: 'Der Ton bleibt bei **60 dB**. Finde für jedes Alter heraus, welche hohen Töne noch gehört werden: Probiere **16 kHz mit 12 und 40 Jahren** sowie **8 kHz und 12 kHz mit 70 Jahren** und trage alles ein.',
        zh: '声级保持 **60 dB**。找出每个年龄还能听到哪些高音：试一试 **16 kHz（12 岁和 40 岁）**，以及 **8 kHz 和 12 kHz（70 岁）**，全部记录下来。',
        en: 'The tone stays at **60 dB**. Find out for each age which high tones are still heard: try **16 kHz at 12 and 40 years** and **8 kHz and 12 kHz at 70 years**, and record everything.'
      },
      goal: s => [[16000, 12], [16000, 40], [8000, 70], [12000, 70]].every(([f, a]) => s.records.some(r => r.f === f && r.age === a && r.L === 60)),
      done: {
        de: '16 kHz: mit 12 Jahren gehört, mit 40 nicht mehr (40-Jährige hören bei 60 dB noch bis etwa 12 kHz). Mit 70 Jahren: 8 kHz gehört, 12 kHz nicht. Mit dem Alter sterben die Sinneszellen für hohe Töne nach und nach ab – die obere Hörgrenze sinkt. Lauter Lärm beschleunigt das stark.',
        zh: '16 kHz：12 岁时能听到，40 岁时就听不到了（40 岁的人在 60 dB 时大约能听到 12 kHz）。70 岁时：8 kHz 能听到，12 kHz 听不到。随着年龄增长，感受高音的感觉细胞逐渐死亡——能听到的最高频率下降。强烈的噪声会大大加快这个过程。',
        en: '16 kHz: heard at 12, no longer at 40 (40-year-olds still hear up to about 12 kHz at 60 dB). At 70: 8 kHz heard, 12 kHz not. With age, the sensory cells for high tones die off one by one – the upper limit of hearing drops. Loud noise speeds this up a lot.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: '**Schütze dein Gehör!**\n\nDie Lautstärke misst man als [[schallpegel]] in [[dezibel]] (dB):\n\n<ul><li>0 dB: [[hoerschwelle]] – gerade hörbar</li><li>30 dB: Flüstern</li><li>60 dB: Gespräch</li><li>85 dB: lauter Straßenverkehr – **ab hier schadet dauerhafter Lärm dem Gehör**</li><li>100 dB: Disco, Kopfhörer auf voller Lautstärke</li><li>120 dB: Flugzeug aus der Nähe – [[schmerzgrenze]]</li></ul>\n\nZerstörte Sinneszellen wachsen nicht nach. Deshalb: Kopfhörer leiser stellen, Pausen einlegen und bei Konzerten Gehörschutz tragen.',
        zh: '**保护你的听力！**\n\n响度用[[schallpegel]]来衡量，单位是[[dezibel]]（dB）：\n\n<ul><li>0 dB：[[hoerschwelle]]——刚刚能听到</li><li>30 dB：耳语</li><li>60 dB：谈话</li><li>85 dB：嘈杂的街道交通——**从这里开始，长期的噪声会损伤听力**</li><li>100 dB：迪斯科舞厅、开到最大音量的耳机</li><li>120 dB：近处的飞机——[[schmerzgrenze]]</li></ul>\n\n被破坏的感觉细胞不会再长出来。所以：把耳机音量调小，注意休息，听音乐会时戴上耳塞。',
        en: '**Protect your hearing!**\n\nLoudness is measured as the [[schallpegel]] in [[dezibel]] (dB):\n\n<ul><li>0 dB: [[hoerschwelle]] – just audible</li><li>30 dB: whispering</li><li>60 dB: conversation</li><li>85 dB: heavy traffic – **from here on, lasting noise damages your hearing**</li><li>100 dB: disco, headphones at full volume</li><li>120 dB: aircraft close by – [[schmerzgrenze]]</li></ul>\n\nDestroyed sensory cells do not grow back. So: turn your headphones down, take breaks and wear ear protection at concerts.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Weg des Schalls: Ohrmuschel → Gehörgang → [[trommelfell]] → [[gehoerknoechelchen]] → [[hoerschnecke]] → Hörnerv → Gehirn.</li><li>[[hoerbereich]]: etwa 20 Hz bis 20 000 Hz; darunter [[infraschall]], darüber [[ultraschall]].</li><li>Die [[hoerschwelle]] hängt von der Frequenz ab; am empfindlichsten ist das Ohr bei 3 bis 4 kHz.</li><li>Im Alter sinkt die obere Hörgrenze.</li><li>Ab 85 dB kann Lärm das Gehör schädigen, bei 120 dB liegt die [[schmerzgrenze]].</li></ul>',
        zh: '**小结**\n\n<ul><li>声音的路径：耳廓 → 外耳道 → [[trommelfell]] → [[gehoerknoechelchen]] → [[hoerschnecke]] → 听神经 → 大脑。</li><li>[[hoerbereich]]：大约 20 Hz 到 20 000 Hz；低于它的是[[infraschall]]，高于它的是[[ultraschall]]。</li><li>[[hoerschwelle]]与频率有关；耳朵在 3 到 4 kHz 时最灵敏。</li><li>年纪越大，能听到的最高频率越低。</li><li>85 dB 以上的噪声会损伤听力，120 dB 是[[schmerzgrenze]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>Path of sound: outer ear → ear canal → [[trommelfell]] → [[gehoerknoechelchen]] → [[hoerschnecke]] → auditory nerve → brain.</li><li>[[hoerbereich]]: about 20 Hz to 20 000 Hz; below it [[infraschall]], above it [[ultraschall]].</li><li>The [[hoerschwelle]] depends on the frequency; the ear is most sensitive at 3 to 4 kHz.</li><li>With age, the upper limit of hearing drops.</li><li>From 85 dB noise can damage hearing; the [[schmerzgrenze]] is at 120 dB.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Teil des Ohres wandelt die Schwingung in Nervensignale um?', zh: '耳朵的哪个部分把振动变成神经信号？', en: 'Which part of the ear turns the vibration into nerve signals?' },
          options: [{ de: 'Die Sinneszellen in der Hörschnecke', zh: '耳蜗里的感觉细胞', en: 'The sensory cells in the cochlea' }, { de: 'Das Trommelfell', zh: '鼓膜', en: 'The eardrum' }, { de: 'Die Ohrmuschel', zh: '耳廓', en: 'The outer ear' }],
          answer: 0,
          explain: { de: 'Ohrmuschel und Trommelfell leiten die Schwingung nur weiter. Erst in der flüssigkeitsgefüllten Hörschnecke wandeln Sinneszellen mit feinen Härchen sie in Nervensignale um, die über den Hörnerv zum Gehirn laufen.', zh: '耳廓和鼓膜只是把振动传过去。直到充满液体的耳蜗里，带细毛的感觉细胞才把振动转换成神经信号，经听神经传到大脑。', en: 'The outer ear and the eardrum only pass the vibration on. Only in the fluid-filled cochlea do sensory cells with fine hairs turn it into nerve signals, which travel along the auditory nerve to the brain.' }
        },
        {
          q: { de: 'Eine Hundepfeife pfeift mit 30 kHz. Warum hört der Hund sie, du aber nicht?', zh: '一个训狗哨发出 30 kHz 的声音。为什么狗能听到，你却听不到？', en: 'A dog whistle sounds at 30 kHz. Why does the dog hear it but you do not?' },
          options: [{ de: 'Das ist Ultraschall – über dem Hörbereich des Menschen.', zh: '这是超声波——超出了人的听觉范围。', en: 'It is ultrasound – above the human hearing range.' }, { de: 'Der Ton ist zu leise.', zh: '声音太轻了。', en: 'The tone is too quiet.' }, { de: 'Das ist Infraschall.', zh: '这是次声波。', en: 'It is infrasound.' }],
          answer: 0,
          explain: { de: 'Menschen hören etwa 20 Hz bis 20 kHz. 30 kHz liegt darüber – das ist Ultraschall. Hunde hören bis etwa 45 kHz. Infraschall wäre unter 20 Hz.', zh: '人能听到大约 20 Hz 到 20 kHz 的声音。30 kHz 高于这个范围——是超声波。狗能听到约 45 kHz。次声波则低于 20 Hz。', en: 'People hear about 20 Hz to 20 kHz. 30 kHz is above that – it is ultrasound. Dogs hear up to about 45 kHz. Infrasound would be below 20 Hz.' }
        },
        {
          q: { de: 'Ab welchem Schallpegel kann dauernder Lärm das Gehör schädigen?', zh: '长期处于多大声级的噪声中会损伤听力？', en: 'From what sound level can lasting noise damage your hearing?' },
          options: [{ de: 'etwa 85 dB', zh: '大约 85 dB', en: 'about 85 dB' }, { de: 'etwa 30 dB', zh: '大约 30 dB', en: 'about 30 dB' }, { de: 'erst ab 150 dB', zh: '150 dB 以上', en: 'only from 150 dB' }],
          answer: 0,
          explain: { de: 'Ab etwa 85 dB schädigt Lärm, den man lange und oft hört, die Sinneszellen in der Hörschnecke. Zerstörte Sinneszellen wachsen nicht nach. 30 dB ist ein leises Flüstern, und schon ab 120 dB tut Schall weh.', zh: '大约 85 dB 起，长时间、经常听到的噪声会损伤耳蜗里的感觉细胞。被破坏的感觉细胞不会再生。30 dB 是轻声耳语，而 120 dB 起声音就会让人疼痛。', en: 'From about 85 dB, noise heard long and often damages the sensory cells in the cochlea. Destroyed sensory cells do not grow back. 30 dB is a quiet whisper, and from 120 dB sound already hurts.' }
        }
      ]
    }
  ]
});
