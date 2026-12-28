/* IN-B06 · Wissen: Töne als Zahlen */
Lab.deep({
  id: 'IN-B06',
  lead: {
    de: 'Aus einer glatten Welle wird eine Liste von Zahlen, und aus der Liste wieder Musik. Das klappt erstaunlich gut, wenn man oft genug und genau genug misst.',
    zh: '平滑的波变成一串数字，数字又变回音乐。只要测得够频繁、够精确，效果好得惊人。',
    en: 'A smooth wave becomes a list of numbers, and the list becomes music again. This works astonishingly well if you measure often enough and precisely enough.'
  },
  seen: {
    de: 'Der Ton hatte immer 800 Hz. Nur die Zahl der Messungen war verschieden:\n\n<table><tr><th>Messungen pro Sekunde</th><th>was man hört</th></tr><tr><td>4000</td><td>800 Hz, richtig</td></tr><tr><td>1700</td><td>800 Hz, richtig</td></tr><tr><td>1600</td><td>nichts</td></tr><tr><td>1500</td><td>700 Hz, falsch</td></tr><tr><td>900</td><td>100 Hz, falsch</td></tr></table>\n\nUnd die Genauigkeit: 3 Bit ergaben 8 Stufen, 6 Bit ergaben 64.',
    zh: '声音一直是 800 Hz，不同的只是测量次数：\n\n<table><tr><th>每秒测量次数</th><th>听到的声音</th></tr><tr><td>4000</td><td>800 Hz，正确</td></tr><tr><td>1700</td><td>800 Hz，正确</td></tr><tr><td>1600</td><td>没有声音</td></tr><tr><td>1500</td><td>700 Hz，错误</td></tr><tr><td>900</td><td>100 Hz，错误</td></tr></table>\n\n再看精确度：3 比特有 8 级，6 比特有 64 级。',
    en: 'The tone always had 800 Hz. Only the number of measurements was different:\n\n<table><tr><th>measurements per second</th><th>what you hear</th></tr><tr><td>4000</td><td>800 Hz, right</td></tr><tr><td>1700</td><td>800 Hz, right</td></tr><tr><td>1600</td><td>nothing</td></tr><tr><td>1500</td><td>700 Hz, wrong</td></tr><tr><td>900</td><td>100 Hz, wrong</td></tr></table>\n\nAnd the precision: 3 bits gave 8 steps, 6 bits gave 64.'
  },
  why: {
    de: '**Wer misst da eigentlich?** Ein Mikrofon hat eine dünne Haut. Die Luft drückt sie hin und her, und daraus wird eine elektrische Spannung. Ein kleiner Baustein liest diese Spannung immer wieder ab und schreibt jedes Mal eine Zahl auf. Wie oft pro Sekunde er das tut, heißt [[abtastrate|Abtastrate]].\n\n**Warum mehr als doppelt so oft?** Eine Schwingung hat einen Berg und ein Tal. Um zu merken, dass es hinauf und wieder hinunter ging, muss mindestens ein Messwert auf den Berg und einer ins Tal fallen. Misst man seltener, überspringt man ganze Berge und merkt es nicht einmal.\n\n**Warum kommt dann ein tieferer Ton heraus und nicht einfach Rauschen?** Weil die Messwerte ganz ordentlich auf einer Welle liegen, nur eben auf einer falschen. Durch dieselben Punkte passen viele Wellen. Der Lautsprecher nimmt die langsamste.\n\n**Kann man den Fehler hinterher beheben?** Nein. In der Liste stehen nur die Punkte. Ob sie von 800 Hz oder von 100 Hz stammen, sieht man ihnen nicht an. Deshalb sitzt vor jedem Messgerät ein Filter: Er lässt zu hohe Töne gar nicht erst hinein.\n\n**Was hört man, wenn die Stufen zu grob sind?** Ein Rauschen und Knistern. Jeder Messwert wird ja auf die nächste Stufe gerundet, und dieser kleine Fehler klingt mit. Bei 65 536 Stufen ist er so leise, dass die Musik ihn überdeckt.\n\n**Warum nimmt man nicht einfach viel mehr Bits und viel mehr Messungen?** Weil die Datei wächst: Doppelt so oft gemessen heißt doppelt so groß. Über 20 000 [[hertz|Hz]] hört aber kein Mensch etwas. Im Studio misst man trotzdem feiner, damit beim Bearbeiten nichts verloren geht.\n\n**Gilt das nur für Töne?** Nein. Bilder im Film sind Messungen der Bewegung, meist 24 pro Sekunde. Dreht sich ein Rad zu schnell dafür, scheint es stillzustehen oder rückwärts zu laufen. Das ist derselbe Fehler.',
    zh: '**到底是谁在测量？** 麦克风里有一层薄膜。空气把它推来推去，变成电压。一个小元件不停地读取电压，每次记下一个数。每秒读多少次，叫做[[abtastrate|采样率]]。\n\n**为什么要超过两倍？** 一次振动有一个波峰和一个波谷。要知道它上去又下来了，至少得有一个测量值落在波峰、一个落在波谷。测得更少，就会跳过整个波峰，自己还不知道。\n\n**为什么得到的是更低的声音，而不是杂音？** 因为测量值规规矩矩地落在一条波上，只不过是错的那条。同样的点可以穿过许多条波，扬声器取最慢的那条。\n\n**事后能补救吗？** 不能。表里只有点，看不出它们来自 800 Hz 还是 100 Hz。所以每个测量装置前面都有滤波器：太高的声音根本不让进来。\n\n**级数太粗时听到什么？** 沙沙声和噼啪声。每个测量值都要取整到最近的一级，这个小误差也会发出声音。有 65 536 级时，它轻得被音乐盖住了。\n\n**为什么不干脆用更多比特、测得更频繁？** 因为文件会变大：测量次数加倍，文件也加倍。而 20 000 [[hertz|Hz]] 以上人根本听不见。不过录音棚里还是会测得更细，免得加工时损失质量。\n\n**只有声音才这样吗？** 不是。电影画面就是对运动的测量，通常每秒 24 张。车轮转得太快，看上去就像停着或倒转。这是同一种错误。',
    en: '**Who is measuring here?** A microphone has a thin skin. The air pushes it to and fro, and this becomes an electric voltage. A small component reads this voltage again and again and writes down a number each time. How often per second it does this is called the [[abtastrate|sampling rate]].\n\n**Why more than twice as often?** A vibration has a hill and a valley. To notice that it went up and down again, at least one measured value has to fall on the hill and one into the valley. If you measure less often, you skip whole hills and do not even notice.\n\n**Why does a lower tone come out then and not simply noise?** Because the measured values lie quite neatly on a wave, only on a wrong one. Many waves fit through the same points. The loudspeaker takes the slowest.\n\n**Can the mistake be repaired afterwards?** No. The list contains only the points. You cannot tell from them whether they come from 800 Hz or from 100 Hz. That is why there is a filter in front of every measuring device: it does not let tones in that are too high.\n\n**What do you hear if the steps are too coarse?** Hissing and crackling. Every measured value is rounded to the nearest step, after all, and this small error can be heard too. With 65,536 steps it is so quiet that the music covers it.\n\n**Why not simply take many more bits and many more measurements?** Because the file grows: measured twice as often means twice as large. But nobody hears anything above 20,000 [[hertz|Hz]]. In the studio people measure more finely all the same, so that nothing is lost in editing.\n\n**Does this apply only to sounds?** No. The pictures in a film are measurements of movement, usually 24 per second. If a wheel turns too fast for that, it seems to stand still or to run backwards. It is the same mistake.'
  },
  formula: {
    intro: { de: 'Die Regel für die Häufigkeit:', zh: '关于测量次数的规则：', en: 'The rule for the frequency:' },
    eq: { de: 'Messungen pro Sekunde > 2 · höchster Ton in Hz', zh: '每秒测量次数 > 2 · 最高音的频率（Hz）', en: 'measurements per second > 2 · highest tone in Hz' },
    read: { de: 'Miss mehr als doppelt so oft, wie der höchste Ton schwingt.', zh: '测量次数要超过最高音振动次数的两倍。', en: 'Measure more than twice as often as the highest tone vibrates.' },
    symbols: [
      [{ de: 'Hz', zh: 'Hz', en: 'Hz' }, { de: 'Schwingungen pro Sekunde', zh: '每秒振动次数', en: 'vibrations per second' }],
      [
        { de: 'Stufen', zh: '级数', en: 'steps' },
        { de: '2, so oft mit sich malgenommen, wie es Bits gibt', zh: '有几个比特，就把几个 2 相乘', en: '2 multiplied by itself as many times as there are bits' }
      ]
    ],
    example: {
      de: 'Du nimmst eine Sprachnachricht von 10 Sekunden auf: 16 000 Messungen pro Sekunde, je 2 Byte, eine Tonspur.\n\n1. Messwerte: 16 000 · 10 = 160 000\n\n2. Speicher: 160 000 · 2 = 320 000 Byte, also 320 Kilobyte\n\n3. Höchster Ton, der noch richtig ankommt: knapp unter 16 000 : 2 = 8000 Hz\n\nFür Sprache genügt das gut.',
      zh: '你录一条 10 秒的语音：每秒测 16 000 次，每次 2 字节，单声道。\n\n1. 测量值个数：16 000 · 10 = 160 000\n\n2. 存储：160 000 · 2 = 320 000 字节，即 320 KB\n\n3. 还能正确传送的最高音：略低于 16 000 : 2 = 8000 Hz\n\n对说话来说足够了。',
      en: 'You record a voice message of 10 seconds: 16,000 measurements a second, 2 bytes each, one track.\n\n1. Measured values: 16,000 · 10 = 160,000\n\n2. Memory: 160,000 · 2 = 320,000 bytes, that is 320 kilobytes\n\n3. Highest tone that still arrives correctly: just below 16,000 : 2 = 8000 Hz\n\nFor speech this is quite enough.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Bits machen höhere Töne möglich.“', zh: '“比特越多，能录的音就越高。”', en: '"More bits make higher tones possible."' },
      fix: {
        de: 'Bits entscheiden über die Genauigkeit. Für hohe Töne muss man öfter messen.',
        zh: '比特决定精确度。要录更高的音，得测得更频繁。',
        en: 'Bits decide about precision. For high tones you have to measure more often.'
      }
    },
    {
      claim: { de: '„Zwischen den Messungen fehlt die Musik.“', zh: '“两次测量之间的音乐就丢了。”', en: '"Between the measurements the music is missing."' },
      fix: {
        de: 'Misst man oft genug, passt nur eine einzige Welle ohne zu hohe Töne durch die Punkte. Es fehlt nichts.',
        zh: '只要测得够频繁，不含过高音的波就只有一条能穿过这些点，什么都没丢。',
        en: 'If you measure often enough, only a single wave without tones that are too high fits through the points. Nothing is missing.'
      }
    },
    {
      claim: { de: '„Zu selten gemessen heißt nur: etwas leiser.“', zh: '“测得太少只是声音小一点。”', en: '"Measured too rarely only means: a little quieter."' },
      fix: { de: 'Es entstehen falsche Töne, die in der Musik gar nicht vorkamen.', zh: '会产生音乐里根本没有的错误声音。', en: 'Wrong tones arise that were not in the music at all.' }
    }
  ],
  life: {
    de: '**Rad im Film.** Such ein Video mit einem anfahrenden Auto. Ab welchem Moment scheinen sich die Felgen rückwärts zu drehen?\n\n**Telefon und Musik.** Lass Musik über einen Telefonanruf laufen. Sie klingt dumpf, denn viele Leitungen übertragen nur Töne bis etwa 3400 Hz.\n\n**Hörtest.** Mit einer App für Töne findest du deine höchste hörbare Frequenz. Vergleiche mit deinen Eltern: Mit dem Alter sinkt die Grenze. Stell dabei leise ein.\n\n**Zeichne selbst.** Male eine Welle auf Karopapier, setze alle paar Kästchen einen Punkt und gib nur die Punkte weiter. Findet jemand deine Welle wieder?',
    zh: '**电影里的车轮。** 找一段汽车起步的视频。从哪一刻起，轮毂看起来在倒转？\n\n**电话与音乐。** 在电话里放音乐，听起来闷闷的，因为许多线路只传送大约 3400 Hz 以下的声音。\n\n**听力测试。** 用一个发声应用找出你能听到的最高频率，和父母比一比：年龄越大，上限越低。音量要调小。\n\n**自己画。** 在方格纸上画一条波，每隔几格点一个点，只把点交给别人。对方能还原出你的波吗？',
    en: '**Wheel in a film.** Look for a video of a car setting off. From which moment do the wheel rims seem to turn backwards?\n\n**Telephone and music.** Play music over a phone call. It sounds dull, because many lines transmit only tones up to about 3400 Hz.\n\n**Hearing test.** With an app for tones you find your highest audible frequency. Compare with your parents: the limit drops with age. Set the volume low for this.\n\n**Draw it yourself.** Draw a wave on squared paper, put a point every few squares and pass on only the points. Does someone find your wave again?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Hund hört bis 45 000 Hz. Wie oft müsste eine „Hunde-CD“ mindestens messen?',
        zh: '狗能听到 45 000 Hz。“狗用 CD”至少要每秒测多少次？',
        en: 'A dog hears up to 45,000 Hz. How often would a "dog CD" have to measure at least?'
      },
      options: [
        { de: '22 500-mal pro Sekunde', zh: '每秒 22 500 次', en: '22,500 times a second' },
        { de: '45 000-mal pro Sekunde', zh: '每秒 45 000 次', en: '45,000 times a second' },
        { de: 'mehr als 90 000-mal pro Sekunde', zh: '每秒超过 90 000 次', en: 'more than 90,000 times a second' }
      ],
      answer: 2,
      explain: { de: 'Mehr als das Doppelte des höchsten Tons.', zh: '要超过最高音的两倍。', en: 'More than twice the highest tone.' }
    },
    {
      q: {
        de: 'Statt 8 Bit nimmt man 9 Bit pro Messwert. Was ändert sich?',
        zh: '每个测量值从 8 比特改成 9 比特。有什么变化？',
        en: 'Instead of 8 bits 9 bits are taken per measured value. What changes?'
      },
      options: [
        { de: 'Es gibt doppelt so viele Stufen.', zh: '级数变成两倍。', en: 'There are twice as many steps.' },
        { de: 'Es gibt eine Stufe mehr.', zh: '多了一级。', en: 'There is one more step.' },
        { de: 'Es wird doppelt so oft gemessen.', zh: '测量次数加倍。', en: 'Measurements are taken twice as often.' }
      ],
      answer: 0,
      explain: { de: 'Aus 256 werden 512 Stufen.', zh: '从 256 级变成 512 级。', en: '256 steps become 512.' }
    },
    {
      q: {
        de: 'Ein Lied wird in Stereo statt in einer Spur gespeichert, sonst gleich. Wie groß wird die Datei ohne Kompression?',
        zh: '一首歌从单声道改成立体声，其余不变。不压缩时文件多大？',
        en: 'A song is stored in stereo instead of one track, otherwise the same. How large does the file become without compression?'
      },
      options: [
        { de: 'gleich groß', zh: '一样大', en: 'the same size' },
        { de: 'doppelt so groß', zh: '两倍大', en: 'twice as large' },
        { de: 'viermal so groß', zh: '四倍大', en: 'four times as large' }
      ],
      answer: 1,
      explain: { de: 'Für jede Seite eine eigene Reihe von Messwerten.', zh: '每个声道都有自己的一串测量值。', en: 'A row of measured values of its own for each side.' }
    }
  ],
  ledger: [
    { v: 160000, calc: () => 16000 * 10, note: '' },
    { v: 320000, calc: () => 160000 * 2, note: '' },
    { v: 320, calc: () => 320000 / 1000, note: '' },
    { v: 8000, calc: () => 16000 / 2, note: '' },
    { v: 65536, calc: () => 2 ** 16, note: '' },
    { v: 700, calc: () => 1500 - 800, note: '' },
    { v: 100, calc: () => 900 - 800, note: '' },
    { v: 90000, calc: () => 2 * 45000, note: '' },
    { v: 512, calc: () => 2 ** 9, note: '' },
    { v: 256, calc: () => 2 ** 8, note: '' },
    { v: 64, calc: () => 2 ** 6, note: '' }
  ]
});
