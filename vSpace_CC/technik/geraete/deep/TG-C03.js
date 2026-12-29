/* TG-C03 · Wissen: Kopfhörer gegen Lärm */
Lab.deep({
  id: 'TG-C03',
  lead: {
    de: 'Lärm plus Lärm kann Stille ergeben, wenn der zweite Lärm genau im falschen Moment kommt. Die Kunst liegt in ein paar Zehntausendstelsekunden.',
    zh: '噪声加噪声可以等于安静，只要第二个噪声正好反着来。全部本领就在那万分之几秒里。',
    en: 'Noise plus noise can make silence if the second noise comes at exactly the wrong moment. The art lies in a few ten-thousandths of a second.'
  },
  seen: {
    de: 'Gegenschall, der 0,1 ms zu spät kommt:\n\n<table><tr><th>Ton</th><th>Verspätung in Grad</th><th>Wirkung</th></tr><tr><td>100 Hz</td><td>3,6°</td><td>24 dB leiser</td></tr><tr><td>300 Hz</td><td>10,8°</td><td>15 dB leiser</td></tr><tr><td>1000 Hz</td><td>36°</td><td>4 dB leiser</td></tr><tr><td>3000 Hz</td><td>108°</td><td>4 dB lauter</td></tr></table>\n\nIm Flugzeug half gegen das Brummen der Gegenschall, gegen das Zischen das Polster. Zusammen deckten sie alle Töne ab.',
    zh: '反相声晚到 0.1 ms：\n\n<table><tr><th>声音</th><th>延迟的角度</th><th>效果</th></tr><tr><td>100 Hz</td><td>3.6°</td><td>轻 24 dB</td></tr><tr><td>300 Hz</td><td>10.8°</td><td>轻 15 dB</td></tr><tr><td>1000 Hz</td><td>36°</td><td>轻 4 dB</td></tr><tr><td>3000 Hz</td><td>108°</td><td>响 4 dB</td></tr></table>\n\n在飞机里，对付嗡鸣靠反相声，对付嘶嘶声靠耳垫。两者合起来覆盖所有声音。',
    en: 'Anti-sound that comes 0.1 ms too late:\n\n<table><tr><th>tone</th><th>delay in degrees</th><th>effect</th></tr><tr><td>100 Hz</td><td>3.6°</td><td>24 dB quieter</td></tr><tr><td>300 Hz</td><td>10.8°</td><td>15 dB quieter</td></tr><tr><td>1000 Hz</td><td>36°</td><td>4 dB quieter</td></tr><tr><td>3000 Hz</td><td>108°</td><td>4 dB louder</td></tr></table>\n\nIn the plane anti-sound helped against the hum, the cushion against the hissing. Together they covered all tones.'
  },
  why: {
    de: '**Warum können sich Wellen auslöschen?** Schall ist eine kleine Schwankung des Luftdrucks. Treffen zwei Wellen am selben Ort ein, addieren sich ihre Schwankungen einfach. Plus und minus ergibt null. Dieses Überlagern heißt **Interferenz**, und es gilt für alle Wellen, auch für Wasser und Licht.\n\n**Warum muss die Stärke stimmen?** Ist der Gegenschall nur halb so stark, bleibt die Hälfte des Lärms übrig. Ist er doppelt so stark, bleibt ebenso viel übrig wie vorher, nur umgekehrt. Deshalb misst oft ein zweites Mikrofon im Inneren der Muschel, was wirklich am Ohr ankommt, und der Chip regelt nach.\n\n**Warum sind hohe Töne schwer?** Bei 100 Hz dauert eine Schwingung 10 ms, bei 3000 Hz nur ein Drittel einer Millisekunde. Dieselbe kleine Verspätung ist beim tiefen Ton ein winziger, beim hohen ein großer Teil der Schwingung. Ab 60° Verspätung wird es sogar lauter statt leiser. Darum lassen die Geräte hohe Töne einfach in Ruhe.\n\n**Warum ist auch der Ort wichtig?** Bei hohen Tönen ist die Welle kurz, bei 3000 Hz nur etwa 11 cm. Ein paar Zentimeter weiter passt die Verschiebung schon nicht mehr. In der kleinen Muschel vor dem Ohr ist das kein Problem. Ein ganzes Zimmer still zu bekommen ist dagegen fast unmöglich.\n\n**Warum helfen Polster gerade bei hohen Tönen?** Eine schwere, weiche Hülle muss vom Schall hin und her bewegt werden. Schnelles Hin und Her macht sie wegen ihrer Trägheit kaum mit, langsames schon. Tiefe Töne gehen deshalb fast ungehindert hindurch, wie die Bässe aus der Nachbarwohnung.\n\n**Warum überrascht ihn ein Knall?** Gleichmäßiges Brummen kann der Chip vorausberechnen, denn die nächste Schwingung sieht aus wie die letzte. Ein Knall kündigt sich nicht an.\n\n**Was hört man statt der Stille?** Mikrofone und Verstärker rauschen selbst ein wenig. In einem ruhigen Raum hört man deshalb manchmal ein leises Zischen.\n\n**Wo sitzt das Mikrofon?** Außen an der Muschel hört es den Lärm ein klein wenig früher als dein Ohr, denn der Schall braucht für jeden Zentimeter etwa 0,03 ms. Diese kurze Zeit nutzt der Chip zum Rechnen. Ein Mikrofon innen hört dagegen das Ergebnis und verrät ihm, was noch übrig ist. Gute Geräte verwenden beide.\n\n**Warum verschwindet die Musik nicht mit?** Der Chip weiß, was er selbst abspielt. Er zieht die Musik vom Signal des inneren Mikrofons ab, und nur der Rest gilt als Lärm.\n\n**Wo bleibt die Energie?** Zwei Wellen können sich an einer Stelle auslöschen, die Energie muss dann woanders sein. Vor dem Ohr arbeitet der kleine Lautsprecher wie ein Kolben, der nachgibt, sobald der Lärm drückt. Er lässt den Druck gar nicht erst entstehen.\n\n**Warum spürt man manchmal einen Druck im Ohr?** Viele Menschen kennen dieses Gefühl, obwohl gar kein echter Druck da ist. Das Gehirn ist gewohnt, dass tiefe Töne immer ein wenig da sind. Fehlen sie plötzlich, deutet es das wie beim Start im Flugzeug. Meist verschwindet das Gefühl nach einigen Minuten, oder man wählt eine schwächere Stufe.',
    zh: '**波为什么能互相抵消？** 声音是气压的微小波动。两列波到达同一个地方，波动直接相加，正加负等于零。这种叠加叫**干涉**，对所有的波都成立，水波和光也一样。\n\n**强度为什么要合适？** 反相声只有一半强，就剩下一半噪声。如果强一倍，剩下的就和原来一样多，只是反过来了。所以耳罩里面常常还有第二个麦克风，测量真正到达耳边的声音，由芯片不断修正。\n\n**高音为什么难对付？** 100 Hz 振动一次要 10 ms，3000 Hz 只要三分之一毫秒。同样的小延迟，对低音只占一点点，对高音却占很大一部分。延迟超过 60°，反而会更响。所以耳机干脆不管高音。\n\n**为什么位置也重要？** 高音的波长很短，3000 Hz 只有约 11 cm。离开几厘米，错开的量就不对了。在耳边的小耳罩里没有问题，但要让整个房间安静，几乎不可能。\n\n**耳垫为什么偏偏对高音有效？** 声音要带着又重又软的外罩来回动。动得快，它因为惯性跟不上；动得慢，它就跟着动。所以低音几乎毫无阻挡地穿过来，就像邻居家的低音炮。\n\n**为什么怕突然的爆响？** 均匀的嗡鸣，芯片可以预先算出来，因为下一次振动和上一次一样。爆响却不会事先通知。\n\n**安静里还听到什么？** 麦克风和放大器自己也有一点噪声。所以在安静的房间里，有时会听到轻轻的嘶嘶声。\n\n**麦克风在哪里？** 装在耳罩外面的麦克风，比你的耳朵早一点点听到噪声，因为声音每走一厘米大约要 0.03 ms。芯片就利用这一小段时间计算。装在里面的麦克风听到的则是结果，告诉芯片还剩多少。好的耳机两种都用。\n\n**为什么音乐没有一起消失？** 芯片知道自己在放什么。它从里面麦克风的信号中减去音乐，剩下的才算噪声。\n\n**能量到哪里去了？** 两列波可以在某处抵消，能量必然在别的地方。在耳边，小扬声器就像一个活塞，噪声一压，它就退让，压力根本来不及形成。\n\n**为什么有时觉得耳朵有压力？** 很多人有过这种感觉，其实并没有真正的压力。大脑习惯了低音总是存在，一旦突然消失，就会理解成像飞机起飞时那样。一般几分钟后这种感觉就没了，或者可以调低降噪强度。',
    en: '**Why can waves cancel each other?** Sound is a small variation of the air pressure. When two waves arrive at the same place, their variations simply add up. Plus and minus gives zero. This superposition is called **interference**, and it holds for all waves, for water and light too.\n\n**Why must the strength be right?** If the anti-sound is only half as strong, half of the noise is left. If it is twice as strong, as much is left as before, only reversed. That is why a second microphone inside the ear cup often measures what really arrives at the ear, and the chip corrects.\n\n**Why are high tones difficult?** At 100 Hz one vibration takes 10 ms, at 3000 Hz only a third of a millisecond. The same small delay is a tiny part of the vibration for the low tone and a large part for the high one. From a delay of 60° it even gets louder instead of quieter. That is why the devices simply leave high tones alone.\n\n**Why does the place matter too?** With high tones the wave is short, at 3000 Hz only about 11 cm. A few centimetres further on the shift no longer fits. In the small cup in front of the ear this is no problem. Making a whole room silent, on the other hand, is almost impossible.\n\n**Why do cushions help with high tones of all things?** A heavy, soft cover has to be moved to and fro by the sound. Because of its inertia it hardly joins in fast movements, but it does with slow ones. So low tones go through almost unhindered, like the bass from the flat next door.\n\n**Why does a bang surprise it?** The chip can calculate a steady hum in advance, for the next vibration looks like the last one. A bang does not announce itself.\n\n**What do you hear instead of silence?** Microphones and amplifiers make a little noise themselves. That is why in a quiet room you sometimes hear a faint hissing.\n\n**Where is the microphone?** Outside on the ear cup it hears the noise a tiny bit earlier than your ear, for sound needs about 0.03 ms for every centimetre. The chip uses this short time for calculating. A microphone inside, on the other hand, hears the result and tells it what is still left. Good devices use both.\n\n**Why does the music not disappear too?** The chip knows what it is playing itself. It subtracts the music from the signal of the inner microphone, and only the rest counts as noise.\n\n**Where does the energy go?** Two waves can cancel at one place, then the energy must be somewhere else. In front of the ear the small speaker works like a piston that gives way as soon as the noise pushes. It does not let the pressure arise in the first place.\n\n**Why do you sometimes feel a pressure in the ear?** Many people know this feeling although there is no real pressure at all. The brain is used to deep tones always being there a little. If they are suddenly missing, it interprets this as at take-off in a plane. Usually the feeling disappears after a few minutes, or you choose a weaker setting.'
  },
  formula: {
    intro: { de: 'Wie viel Grad ist eine Verspätung?', zh: '延迟相当于多少度？', en: 'How many degrees is a delay?' },
    eq: { de: 'Winkel = 360° · f · Verspätung', zh: '角度 = 360° · f · 延迟', en: 'angle = 360° · f · delay' },
    read: {
      de: 'Eine ganze Schwingung sind 360°. Je mehr Schwingungen pro Sekunde, desto mehr Grad vergehen in derselben Zeit.',
      zh: '一次完整振动是 360°。每秒振动次数越多，同样时间里转过的度数就越多。',
      en: 'One whole vibration is 360°. The more vibrations per second, the more degrees pass in the same time.'
    },
    symbols: [
      ['f', { de: 'Frequenz in Hz, also Schwingungen pro Sekunde', zh: '频率，单位 Hz，即每秒振动次数', en: 'frequency in Hz, that is vibrations per second' }],
      [{ de: 'Verspätung', zh: '延迟', en: 'delay' }, { de: 'in Sekunden', zh: '单位是秒', en: 'in seconds' }]
    ],
    example: {
      de: 'Die Elektronik braucht 0,1 ms = 0,0001 s.\n\n1. Bei 100 Hz: 360 · 100 · 0,0001 = 3,6°. Vom Schalldruck bleiben etwa 6 % übrig.\n\n2. Bei 1000 Hz: 360 · 1000 · 0,0001 = 36°. Übrig bleiben etwa 62 %.\n\n3. Ab wann nützt es nichts mehr? Bei 60° ist der Rest so stark wie der Lärm. 60 : (360 · 0,0001) ≈ 1667 Hz\n\nBessere Chips sind schneller, dann rückt diese Grenze nach oben.',
      zh: '电路需要 0.1 ms = 0.0001 s。\n\n1. 100 Hz：360 · 100 · 0.0001 = 3.6°，声压大约剩 6 %。\n\n2. 1000 Hz：360 · 1000 · 0.0001 = 36°，大约剩 62 %。\n\n3. 从哪里开始就没用了？60° 时，剩下的和噪声一样强。60 : (360 · 0.0001) ≈ 1667 Hz\n\n更好的芯片更快，这个界限就往上移。',
      en: 'The electronics need 0.1 ms = 0.0001 s.\n\n1. At 100 Hz: 360 · 100 · 0.0001 = 3.6°. About 6 % of the sound pressure is left.\n\n2. At 1000 Hz: 360 · 1000 · 0.0001 = 36°. About 62 % is left.\n\n3. From when on is it no longer any use? At 60° the rest is as strong as the noise. 60 : (360 · 0.0001) ≈ 1667 Hz\n\nBetter chips are faster, then this limit moves up.'
    },
    deeper: {
      de: 'Für zwei gleich starke Wellen gilt: Der Rest ist 2 · sin(φ/2) mal so stark wie der Lärm, wobei φ die Verspätung in Grad ist. Bei 3,6° ergibt das 0,06, bei 60° genau 1. In Dezibel sind es 20 · lg(Rest). Um 40 dB zu erreichen, dürfte der Rest nur noch 0,01 sein. Dafür müsste die Verspätung unter 0,6° bleiben **und** die Stärke auf 1 % genau stimmen. Darum enden echte Geräte meist bei 20 bis 30 dB.',
      zh: '两列同样强的波，剩余强度是噪声的 2 · sin(φ/2) 倍，φ 是用角度表示的延迟。3.6° 时等于 0.06，60° 时正好是 1。换成分贝是 20 · lg(剩余)。要达到 40 dB，剩余只能是 0.01，这要求延迟小于 0.6°，**而且**强度准确到 1 %。所以真正的耳机一般只能做到 20 到 30 dB。',
      en: 'For two equally strong waves the rest is 2 · sin(φ/2) times as strong as the noise, where φ is the delay in degrees. At 3.6° this gives 0.06, at 60° exactly 1. In decibels it is 20 · lg(rest). To reach 40 dB the rest could be only 0.01. For this the delay would have to stay below 0.6° **and** the strength would have to be right to 1 %. That is why real devices usually end at 20 to 30 dB.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Kopfhörer saugt den Lärm ab.“', zh: '“耳机把噪声吸走了。”', en: '"The headphones suck the noise away."' },
      fix: { de: 'Er spielt zusätzlichen Schall ab. Erst die Summe ist leise.', zh: '它放出额外的声音，两者的总和才是安静的。', en: 'They play additional sound. Only the sum is quiet.' }
    },
    {
      claim: {
        de: '„Gegenschall schadet den Ohren, weil doppelt so viel Schall da ist.“',
        zh: '“反相声伤耳朵，因为声音多了一倍。”',
        en: '"Anti-sound harms the ears because there is twice as much sound."'
      },
      fix: { de: 'Am Trommelfell kommt nur die Summe an, und die ist kleiner.', zh: '到达鼓膜的只有总和，而总和更小。', en: 'Only the sum arrives at the eardrum, and it is smaller.' }
    },
    {
      claim: { de: '„20 dB leiser heißt 20 % leiser.“', zh: '“轻 20 dB 就是轻 20 %。”', en: '"20 dB quieter means 20 % quieter."' },
      fix: { de: 'Es heißt: nur noch ein Zehntel des Schalldrucks.', zh: '意思是：声压只剩十分之一。', en: 'It means: only a tenth of the sound pressure is left.' }
    }
  ],
  life: {
    de: '**Zwei Lautsprecher.** Vertausche bei einer Box die beiden Kabel und stelle die Boxen einander dicht gegenüber: Die Bässe verschwinden fast. Frage vorher, ob du an die Anlage darfst.\n\n**Stimmgabel.** Drehe eine klingende Stimmgabel langsam neben dem Ohr. An vier Stellen wird sie leise. Dort löschen sich die Wellen ihrer Seiten aus.\n\n**Auto.** Manche Autos spielen Gegenschall über die Musikanlage ab, um das Brummen des Motors zu dämpfen.\n\n**Sicher unterwegs.** Auf dem Fahrrad und an der Straße musst du hören, was kommt. Schalte den Kopfhörer dort auf Durchlass oder nimm ihn ab.\n\n**Leiser hören.** Ohne Lärm ringsum brauchst du die Musik weniger laut. Das schont das Gehör wirklich.',
    zh: '**两个音箱。** 把其中一个音箱的两根线对调，让两个音箱面对面靠近：低音几乎消失。先问问能不能动音响。\n\n**音叉。** 让响着的音叉在耳边慢慢转动。有四个位置声音变轻，那里两侧的波互相抵消。\n\n**汽车。** 有些汽车用音响放出反相声，减弱发动机的嗡鸣。\n\n**出行安全。** 骑车和走在路边时，必须听见来车。请把耳机切换到通透模式，或者摘下来。\n\n**听得轻一点。** 周围没有噪声，音乐就不用开那么响。这才真正保护听力。',
    en: '**Two speakers.** Swap the two wires on one speaker and place the speakers close together, facing each other: the bass almost disappears. Ask first whether you may touch the stereo.\n\n**Tuning fork.** Turn a sounding tuning fork slowly next to your ear. At four places it gets quiet. There the waves from its sides cancel.\n\n**Car.** Some cars play anti-sound through the stereo to dampen the hum of the engine.\n\n**Safe on the road.** On a bicycle and near the road you have to hear what is coming. Switch the headphones to transparency there or take them off.\n\n**Listening more quietly.** Without noise around you, you need the music less loud. This really protects your hearing.'
  },
  quiz: [
    {
      q: {
        de: 'Ein schnellerer Chip braucht nur 0,05 ms. Wie groß ist die Verspätung bei 1000 Hz in Grad?',
        zh: '更快的芯片只需 0.05 ms。在 1000 Hz 时延迟是多少度？',
        en: 'A faster chip needs only 0.05 ms. How large is the delay at 1000 Hz in degrees?'
      },
      options: [{ de: '18°', zh: '18°', en: '18°' }, { de: '36°', zh: '36°', en: '36°' }, { de: '72°', zh: '72°', en: '72°' }],
      answer: 0,
      explain: { de: '360 · 1000 · 0,00005 = 18', zh: '360 · 1000 · 0.00005 = 18', en: '360 · 1000 · 0.00005 = 18' }
    },
    {
      q: {
        de: 'Der Gegenschall ist genau gegenläufig, aber doppelt so stark wie der Lärm. Was hörst du?',
        zh: '反相声正好反着来，但强度是噪声的两倍。你听到什么？',
        en: 'The anti-sound is exactly opposite but twice as strong as the noise. What do you hear?'
      },
      options: [
        { de: 'Stille', zh: '安静', en: 'silence' },
        { de: 'Lärm, so laut wie ohne Kopfhörer', zh: '和没有耳机时一样响的噪声', en: 'noise as loud as without headphones' },
        { de: 'doppelt so viel Lärm', zh: '两倍的噪声', en: 'twice as much noise' }
      ],
      answer: 1,
      explain: { de: '1 − 2 = −1: gleich stark, nur umgekehrt', zh: '1 − 2 = −1：一样强，只是反过来', en: '1 − 2 = −1: just as strong, only reversed' }
    },
    {
      q: {
        de: 'Warum macht man mit Gegenschall nicht einfach eine ganze laute Straße still?',
        zh: '为什么不用反相声让整条吵闹的街道安静下来？',
        en: 'Why not simply make a whole noisy street silent with anti-sound?'
      },
      options: [
        { de: 'Weil Schall im Freien keine Welle ist.', zh: '因为户外的声音不是波。', en: 'Because outdoors sound is not a wave.' },
        { de: 'Weil Autos zu tief klingen.', zh: '因为汽车声音太低。', en: 'Because cars sound too low.' },
        { de: 'Weil die Wellen an jedem Ort anders zusammentreffen.', zh: '因为波在每个地方的相遇情况都不同。', en: 'Because the waves meet differently at every place.' }
      ],
      answer: 2,
      explain: { de: 'Was sich an einer Stelle auslöscht, verstärkt sich an einer anderen.', zh: '在这里抵消的，在别处又加强了。', en: 'What cancels at one place gets stronger at another.' }
    }
  ],
  ledger: [
    { v: 3.6, calc: () => 360 * 100 * 1e-4, note: '' },
    { v: 36, calc: () => 360 * 1000 * 1e-4, note: '' },
    { v: 6, calc: () => 100 * 2 * Math.sin(1.8 * Math.PI / 180), note: '' },
    { v: 62, calc: () => 100 * 2 * Math.sin(18 * Math.PI / 180), note: '' },
    { v: 1667, calc: () => 60 / (360 * 1e-4), note: '' },
    { v: 18, calc: () => 360 * 1000 * 5e-5, note: '' },
    { v: 11, calc: () => 34300 / 3000, note: '' },
    { v: 10.8, calc: () => 360 * 300 * 1e-4, note: '' },
    { v: 108, calc: () => 360 * 3000 * 1e-4, note: '' },
    { v: 0.06, calc: () => 2 * Math.sin(1.8 * Math.PI / 180), note: '' },
    { v: 0.03, calc: () => 0.01 / 340 * 1000, note: '' },
    { v: 0.6, calc: () => 2 * Math.asin(0.005) * 180 / Math.PI, note: '' }
  ]
});
