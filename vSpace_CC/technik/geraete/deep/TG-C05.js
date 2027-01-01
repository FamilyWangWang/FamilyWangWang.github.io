/* TG-C05 · Wissen: Stehende Welle, geteilte Leistung, dichtes Gitter */
Lab.deep({
  id: 'TG-C05',
  lead: {
    de: 'Im Mikrowellenherd überlagern sich Wellen zu einem Muster aus heißen und kalten Stellen. Die Leistung verteilt sich auf alles, was darin steht. Und ein Lochblech sperrt die Wellen ein, obwohl du hindurchsehen kannst.',
    zh: '微波炉里，波叠加成冷热相间的图案。功率分给里面所有的东西。一层带孔的金属网能关住微波，你却能看穿它。',
    en: 'In a microwave oven waves superpose to form a pattern of hot and cold places. The power is shared among everything inside. And a perforated sheet locks in the waves although you can see through it.'
  },
  seen: {
    de: 'Im Modell lagen die heißen Flecken 61 mm auseinander. Mit dem Drehteller wurden daraus Ringe.\n\n<table><tr><th>Tassen (je 200 g, von 20 auf 80 °C)</th><th>Zeit bei 700 W</th></tr><tr><td>1</td><td>72 s</td></tr><tr><td>2</td><td>144 s</td></tr><tr><td>3</td><td>216 s</td></tr><tr><td>4</td><td>288 s</td></tr></table>\n\nLöcher von 1,5 mm hielten die Mikrowelle mit 122 mm Wellenlänge zurück. Sichtbares Licht mit 0,0005 mm ging hindurch.',
    zh: '模型中，热点相隔 61 mm。有转盘时变成了圆环。\n\n<table><tr><th>杯数（每杯 200 g，20 到 80 °C）</th><th>700 W 时的时间</th></tr><tr><td>1</td><td>72 s</td></tr><tr><td>2</td><td>144 s</td></tr><tr><td>3</td><td>216 s</td></tr><tr><td>4</td><td>288 s</td></tr></table>\n\n1.5 mm 的孔挡住了波长 122 mm 的微波，波长 0.0005 mm 的可见光却穿了过去。',
    en: 'In the model the hot spots were 61 mm apart. With the turntable they became rings.\n\n<table><tr><th>cups (200 g each, from 20 to 80 °C)</th><th>time at 700 W</th></tr><tr><td>1</td><td>72 s</td></tr><tr><td>2</td><td>144 s</td></tr><tr><td>3</td><td>216 s</td></tr><tr><td>4</td><td>288 s</td></tr></table>\n\nHoles of 1.5 mm held back the microwave with its wavelength of 122 mm. Visible light with 0.0005 mm passed through.'
  },
  why: {
    de: '**Wie erwärmen Mikrowellen das Essen?** Ein Wassermolekül hat eine positive und eine negative Seite. Im elektrischen Feld der Welle will es sich ausrichten. Das Feld wechselt aber 4,9 Milliarden Mal je Sekunde die Richtung. Die Moleküle kommen nicht ganz hinterher, stoßen an ihre Nachbarn und geben Energie ab. Das Wasser wird warm. Trockenes Porzellan und Glas bleiben dagegen fast kalt.\n\n**Trifft die Frequenz genau den Takt des Wassers?** Das liest man oft, es stimmt aber nicht. Flüssiges Wasser nimmt bei höheren Frequenzen sogar mehr auf. 2,45 GHz sind für solche Geräte freigegeben, und die Welle dringt dabei einige Zentimeter tief ein. Bei stärkerer Aufnahme würde nur die Oberfläche heiß.\n\n**Wie entsteht das Muster?** Jede Wand wirft die Welle zurück. An einem Ort treffen sich nun viele Wellen. Kommen Berg und Berg gleichzeitig an, verstärken sie sich. Treffen Berg und Tal zusammen, löschen sie sich aus. Weil alle dieselbe Frequenz haben, bleiben diese Orte fest. Das ist eine **stehende Welle**.\n\n**Warum eine halbe Wellenlänge?** Zwischen zwei Stellen mit größter Schwingung liegt immer ein ruhiger Knoten. Ein Stück weiter schwingt das Feld genau entgegengesetzt, aber genauso stark. Für die Wärme ist die Richtung egal. Darum wiederholt sich das Heizmuster schon nach 61 mm. Im echten Garraum kommen Wellen aus drei Richtungen zusammen, deshalb sind die Abstände dort unregelmäßiger.\n\n**Was bringt der Drehteller?** Das Muster hängt am Gehäuse, nicht am Teller. Drehst du das Essen, durchläuft jede Stelle auf ihrem Kreis helle und dunkle Zonen. Der Mittelwert entlang eines Kreises ist aber nicht überall gleich, es bleiben Ringe. Am schlechtesten dran ist die Mitte: Sie bewegt sich nicht. Stell eine einzelne Tasse also besser an den Rand.\n\n**Warum dauern zwei Tassen doppelt so lang?** Das Gerät sendet in der Sekunde immer gleich viel Energie. Steht doppelt so viel Wasser darin, bekommt jede Tasse nur die Hälfte ab. Eine sehr kleine Portion nimmt in Wirklichkeit allerdings nicht die volle Leistung auf, ein Teil läuft zum Sender zurück. Deshalb soll man das Gerät nie leer betreiben.\n\n**Warum hält das Lochblech dicht?** Die Welle bewegt Elektronen im Metall hin und her, und diese senden eine Gegenwelle aus. Ist ein Loch viel kleiner als die Wellenlänge, fließen die Ströme einfach darum herum. Hinter dem Loch fällt das Feld auf wenigen Millimetern auf fast null. Für Licht ist dasselbe Loch ein riesiges Tor.\n\n**Ist Mikrowellenstrahlung gefährlich wie Röntgenstrahlung?** Nein. Ihre Energiepakete sind viel zu klein, um Moleküle zu zerschlagen. Sie kann aber Gewebe erhitzen wie das Essen. Darum schaltet ein Schalter in der Tür das Gerät beim Öffnen sofort ab. Ein Gerät mit beschädigter Tür gehört nicht mehr benutzt. Die Speisen „strahlen“ hinterher nicht, sie sind nur warm.\n\n**Was ist mit Metall?** Glatte, dicke Stücke werfen die Welle nur zurück. An dünnen Kanten und Spitzen kann sich aber so viel Spannung aufbauen, dass Funken springen. Alufolie und Goldränder an Tassen können deshalb sogar Feuer fangen. Springen Funken, schalte sofort ab und lass die Tür zu, bis nichts mehr glimmt.',
    zh: '**微波怎样加热食物？** 水分子一头带正电，一头带负电。在波的电场里，它想顺着电场排列。但电场每秒换向 49 亿次，分子跟不上，就撞到邻居，把能量传出去，水就热了。干燥的瓷器和玻璃则几乎不热。\n\n**这个频率正好合上水的节拍吗？** 常有人这么写，但不对。液态水在更高的频率下吸收得更多。2.45 GHz 是允许这类设备使用的频率，而且波能深入食物几厘米。吸收太强，就只有表面会热。\n\n**图案怎样形成？** 每面壁都把波反射回来，于是在一个地方有许多波相遇。波峰与波峰同时到达，就互相加强；波峰遇到波谷，就互相抵消。因为频率都相同，这些位置固定不动，这就是**驻波**。\n\n**为什么是半个波长？** 两个振动最强的地方之间，总有一个静止的波节。再往前，电场方向正好相反，但同样强。对发热来说，方向无所谓，所以加热图案每 61 mm 就重复一次。真实的炉腔里，波从三个方向叠加，间距就不那么规则。\n\n**转盘有什么用？** 图案固定在炉体上，不在盘子上。转动食物，每一处都沿着圆圈经过亮区和暗区。但各个圆圈上的平均值并不都一样，所以仍会留下圆环。最吃亏的是中心：它不动。因此，只热一杯时，最好放在边上。\n\n**两杯为什么要两倍时间？** 微波炉每秒送出的能量总是一样多。里面的水多一倍，每杯就只得到一半。实际上，很小的一份并不能吸收全部功率，一部分会返回发射管。所以千万不要空转。\n\n**带孔的网为什么挡得住？** 波使金属里的电子来回运动，电子又发出相反的波。孔比波长小得多时，电流直接绕过它。在孔的后面，只过几毫米，场就几乎降到零。对光来说，同一个孔却是一扇巨大的门。\n\n**微波辐射像 X 射线那样危险吗？** 不是。它的能量包太小，打不断分子。但它能像加热食物那样加热人体组织。所以门上有开关，一打开就立刻断电。门损坏的微波炉不能再用。食物事后不会“带辐射”，只是热了。\n\n**金属呢？** 光滑厚实的金属只是把波反射回去。但在薄边和尖角处，电压可能积得很高，以至打出火花。铝箔和金边餐具可能着火。一旦打火，立刻关机，炉门先别开，等不再有火星再说。',
    en: '**How do microwaves heat food?** A water molecule has a positive and a negative side. In the electric field of the wave it wants to line up. But the field changes direction 4.9 billion times a second. The molecules cannot quite keep up, bump into their neighbours and give off energy. The water gets warm. Dry china and glass, in contrast, stay almost cold.\n\n**Does the frequency match the beat of water exactly?** You often read this, but it is not true. Liquid water even absorbs more at higher frequencies. 2.45 GHz are released for such devices, and the wave penetrates some centimetres deep. With stronger absorption only the surface would get hot.\n\n**How does the pattern arise?** Every wall throws the wave back. Now many waves meet in one place. If crest and crest arrive at the same time, they reinforce each other. If crest and trough meet, they cancel out. Because all have the same frequency, these places stay fixed. This is a **standing wave**.\n\n**Why half a wavelength?** Between two places of greatest oscillation there is always a quiet node. A bit further on the field oscillates in exactly the opposite direction but just as strongly. For the heat the direction does not matter. So the heating pattern repeats after only 61 mm. In the real cooking space waves from three directions come together, so the distances there are less regular.\n\n**What does the turntable bring?** The pattern is tied to the housing, not to the plate. If you turn the food, every spot passes through bright and dark zones on its circle. But the average along a circle is not the same everywhere, rings remain. Worst off is the centre: it does not move. So it is better to put a single cup near the edge.\n\n**Why do two cups take twice as long?** The oven always sends the same energy per second. If there is twice as much water inside, each cup gets only half. In reality, though, a very small portion does not take up the full power, part of it runs back to the transmitter. That is why you should never run the oven empty.\n\n**Why does the perforated sheet hold tight?** The wave moves electrons in the metal to and fro, and they send out an opposing wave. If a hole is much smaller than the wavelength, the currents simply flow around it. Behind the hole the field drops to almost zero within a few millimetres. For light the same hole is a huge gate.\n\n**Is microwave radiation dangerous like X-rays?** No. Its energy packets are far too small to break molecules. But it can heat tissue just like food. So a switch in the door turns the oven off at once when it is opened. An oven with a damaged door must no longer be used. The food does not “radiate” afterwards, it is only warm.\n\n**What about metal?** Smooth, thick pieces only throw the wave back. But at thin edges and points so much voltage can build up that sparks fly. Aluminium foil and gold rims can catch fire. If sparks fly, switch off at once and keep the door shut until nothing glows any more.'
  },
  formula: {
    intro: { de: 'Die Lichtgeschwindigkeit aus dem Abstand der heißen Flecken:', zh: '由热点间距求光速：', en: 'The speed of light from the distance of the hot spots:' },
    eq: 'c = λ · f = 2 · a · f',
    read: {
      de: 'Geschwindigkeit ist Wellenlänge mal Frequenz. Die Wellenlänge ist der doppelte Fleckabstand.',
      zh: '速度等于波长乘频率。波长是热点间距的两倍。',
      en: 'Speed is wavelength times frequency. The wavelength is twice the distance of the spots.'
    },
    symbols: [
      ['c', { de: 'Lichtgeschwindigkeit in m/s', zh: '光速，单位 m/s', en: 'speed of light in m/s' }],
      ['λ', { de: 'Wellenlänge in m', zh: '波长，单位 m', en: 'wavelength in m' }],
      ['f', { de: 'Frequenz in Hz', zh: '频率，单位 Hz', en: 'frequency in Hz' }],
      ['a', { de: 'Abstand benachbarter Flecken in m', zh: '相邻热点的间距，单位 m', en: 'distance of neighbouring spots in m' }]
    ],
    example: {
      de: '2 · 0,061 m · 2 450 000 000 Hz = 298 900 000 m/s. Der genaue Wert ist 299 792 458 m/s.',
      zh: '2 × 0.061 m × 2 450 000 000 Hz = 298 900 000 m/s。精确值是 299 792 458 m/s。',
      en: '2 · 0.061 m · 2,450,000,000 Hz = 298,900,000 m/s. The exact value is 299,792,458 m/s.'
    },
    deeper: {
      de: 'Beim Erwärmen gilt P · t = c · m · ΔT mit c = 4,2 J/(g·K). Für n Tassen mit je 200 g und 60 K: t = n · 50 400 J : 700 W = n · 72 s. Auf dem Gerät steht oft eine größere Leistung, nämlich die aus der Steckdose. Etwa ein Drittel bis die Hälfte davon wird im Sender und im Lüfter zu Wärme.',
      zh: '加热时 P × t = c × m × ΔT，c = 4.2 J/(g·K)。n 杯水，每杯 200 g、升温 60 K：t = n × 50 400 J ÷ 700 W = n × 72 s。机器上常标有更大的功率，那是从插座取用的功率。其中约三分之一到一半在发射管和风扇里变成了热。',
      en: 'For heating P · t = c · m · ΔT holds with c = 4.2 J/(g·K). For n cups of 200 g each and 60 K: t = n · 50,400 J : 700 W = n · 72 s. The oven often states a larger power, namely that from the socket. About a third to a half of it becomes heat in the transmitter and the fan.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mikrowellen garen von innen nach außen.“', zh: '“微波是从里往外加热的。”', en: '“Microwaves cook from the inside out.”' },
      fix: {
        de: 'Sie dringen einige Zentimeter ein und werden dabei schwächer. Das Innere dicker Stücke wird nur durch Wärmeleitung warm.',
        zh: '它们能深入几厘米，并逐渐减弱。厚块的内部只能靠热传导变热。',
        en: 'They penetrate some centimetres and get weaker on the way. The inside of thick pieces gets warm only by conduction.'
      }
    },
    {
      claim: { de: '„Der Abstand der Flecken ist die Wellenlänge.“', zh: '“热点的间距就是波长。”', en: '“The distance of the spots is the wavelength.”' },
      fix: {
        de: 'Es ist die halbe. Wer das vergisst, bekommt nur die halbe Lichtgeschwindigkeit heraus.',
        zh: '那是半个波长。忘了这一点，算出的光速就只有一半。',
        en: 'It is half of it. If you forget this, you get only half the speed of light.'
      }
    },
    {
      claim: { de: '„Weil ich hineinsehen kann, kommt auch Strahlung heraus.“', zh: '“我能看到里面，所以辐射也会出来。”', en: '“Because I can look in, radiation comes out too.”' },
      fix: {
        de: 'Licht passt durch die Löcher, die zweihunderttausendmal längere Mikrowelle nicht.',
        zh: '光能穿过小孔，波长长二十多万倍的微波却不能。',
        en: 'Light fits through the holes, the microwave, which is two hundred thousand times longer, does not.'
      }
    }
  ],
  life: {
    de: '**WLAN:** Es nutzt ebenfalls Wellen um 2,4 GHz, sendet aber mit etwa einem Zehntel Watt statt mit Hunderten. Auch in der Wohnung gibt es Stellen mit gutem und schlechtem Empfang.\n\n**Handy im Fahrstuhl:** Die Metallkabine hält Funkwellen ab wie das Gehäuse des Herds.\n\n**Radarschirme aus Gitter:** Große Antennen brauchen keine geschlossene Fläche. Maschen, die kleiner sind als die Welle, genügen.\n\n**Zum Ausprobieren:** Sieh auf dem Typenschild nach der Frequenz. Rechne aus, wie weit die heißen Flecken voneinander entfernt sein sollten.',
    zh: '**无线网络：** 它也用 2.4 GHz 左右的波，但功率只有约十分之一瓦，而不是几百瓦。家里也有信号好和信号差的地方。\n\n**电梯里的手机：** 金属轿厢像微波炉外壳一样挡住无线电波。\n\n**网状的雷达天线：** 大型天线不需要完整的面，只要网眼比波长小就够了。\n\n**动手试试：** 在铭牌上找到频率，算一算热点之间应该相隔多远。',
    en: '**Wi-Fi:** it also uses waves around 2.4 GHz but sends with about a tenth of a watt instead of hundreds. In your home too there are places with good and bad reception.\n\n**Mobile phone in a lift:** the metal cabin keeps out radio waves like the housing of the oven.\n\n**Radar dishes made of mesh:** large antennas need no closed surface. Meshes smaller than the wave are enough.\n\n**Try it out:** look for the frequency on the type plate. Calculate how far apart the hot spots should be.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Industriegerät arbeitet mit 915 MHz. Die Wellenlänge ist rund 33 cm. Wie weit liegen zwei benachbarte heiße Stellen einer einfachen stehenden Welle auseinander?',
        zh: '一台工业设备用 915 MHz，波长约 33 cm。简单驻波中相邻两个热点相距多远？',
        en: 'An industrial oven works at 915 MHz. The wavelength is about 33 cm. How far apart are two neighbouring hot places of a simple standing wave?'
      },
      options: [
        { de: 'rund 33 cm', zh: '约 33 cm', en: 'about 33 cm' },
        { de: 'rund 16 cm', zh: '约 16 cm', en: 'about 16 cm' },
        { de: 'rund 66 cm', zh: '约 66 cm', en: 'about 66 cm' }
      ],
      answer: 1,
      explain: { de: 'Halbe Wellenlänge: 33 cm : 2 ≈ 16 cm.', zh: '半个波长：33 cm ÷ 2 ≈ 16 cm。', en: 'Half a wavelength: 33 cm : 2 ≈ 16 cm.' }
    },
    {
      q: {
        de: '400 g Wasser sollen sich um 50 K erwärmen und nehmen dabei 700 W auf. Wie lange dauert es? (4,2 J je g und K)',
        zh: '400 g 水要升温 50 K，吸收功率 700 W。需要多久？（每克每开 4.2 J）',
        en: '400 g of water are to warm by 50 K and take up 700 W. How long does it take? (4.2 J per g and K)'
      },
      options: [{ de: '120 s', zh: '120 秒', en: '120 s' }, { de: '60 s', zh: '60 秒', en: '60 s' }, { de: '240 s', zh: '240 秒', en: '240 s' }],
      answer: 0,
      explain: { de: '4,2 · 400 · 50 = 84 000 J, geteilt durch 700 W.', zh: '4.2 × 400 × 50 = 84 000 J，除以 700 W。', en: '4.2 · 400 · 50 = 84,000 J, divided by 700 W.' }
    },
    {
      q: {
        de: 'Warum bleibt ein trockener Glasteller im Mikrowellenherd fast kalt, die Suppe darauf nicht?',
        zh: '为什么微波炉里干的玻璃盘几乎不热，上面的汤却热了？',
        en: 'Why does a dry glass plate stay almost cold in a microwave oven, but not the soup on it?'
      },
      options: [
        { de: 'Glas wirft alle Mikrowellen zurück.', zh: '玻璃把微波全部反射。', en: 'Glass throws back all microwaves.' },
        { de: 'Die Suppe schirmt den Teller vollständig ab.', zh: '汤把盘子完全挡住了。', en: 'The soup shields the plate completely.' },
        { de: 'Im Glas fehlen bewegliche Wassermoleküle.', zh: '玻璃里没有能转动的水分子。', en: 'Glass lacks mobile water molecules.' }
      ],
      answer: 2,
      explain: {
        de: 'Die Wellen gehen durch das Glas hindurch. Warm wird es höchstens durch die heiße Suppe.',
        zh: '微波穿过玻璃。它最多只是被热汤烫热。',
        en: 'The waves pass through the glass. At most it is warmed by the hot soup.'
      }
    }
  ],
  ledger: [
    { v: 61, calc: () => 299792458 / 2.45e9 / 2 * 1000, note: 'mm' },
    { v: 122, calc: () => 299792458 / 2.45e9 * 1000, note: 'mm' },
    { v: 72, calc: () => 4.2 * 200 * 60 / 700, note: 's' },
    { v: 144, calc: () => 2 * 72, note: 's' },
    { v: 216, calc: () => 3 * 72, note: 's' },
    { v: 288, calc: () => 4 * 72, note: 's' },
    { v: 4.9, calc: () => 2 * 2.45, note: '1e9/s' },
    { v: 298900000, calc: () => 2 * 0.061 * 2.45e9, note: 'm/s' },
    { v: 50400, calc: () => 4.2 * 200 * 60, note: 'J' },
    { v: 120, calc: () => 84000 / 700, note: 's' },
    { v: 84000, calc: () => 4.2 * 400 * 50, note: 'J' },
    { v: 33, calc: () => 299792458 / 915e6 * 100, note: 'cm' },
    { v: 16, calc: () => 299792458 / 915e6 * 50, note: 'cm' }
  ]
});
