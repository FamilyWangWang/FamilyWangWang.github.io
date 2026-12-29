/* TG-C02 · Wissen: Satellitennavigation */
Lab.deep({
  id: 'TG-C02',
  lead: {
    de: 'Dein Handy misst keine Längen, es misst Zeiten. Aus Millionstelsekunden werden Kilometer und aus vier Kugeln ein einziger Punkt auf der Erde.',
    zh: '手机量的不是长度，而是时间。百万分之几秒变成千米，四个球面变成地球上的一个点。',
    en: 'Your phone does not measure lengths, it measures times. Millionths of a second become kilometres, and four spheres become a single point on Earth.'
  },
  seen: {
    de: 'Was bekannte Abstände verraten:\n\n<table><tr><th>Satelliten</th><th>Du bist …</th></tr><tr><td>1</td><td>irgendwo auf einer Kugel</td></tr><tr><td>2</td><td>irgendwo auf einem Kreis</td></tr><tr><td>3</td><td>an einem von zwei Punkten</td></tr><tr><td>4</td><td>an genau einem Punkt</td></tr></table>\n\nDie Handyuhr ging um 7 µs vor. Alle Abstände waren dadurch um 2,1 km zu groß, und die Kreise trafen sich nicht. Erst als die Uhr stimmte, passte alles zusammen.',
    zh: '已知距离能告诉你什么：\n\n<table><tr><th>卫星数</th><th>你在……</th></tr><tr><td>1</td><td>一个球面的某处</td></tr><tr><td>2</td><td>一个圆的某处</td></tr><tr><td>3</td><td>两个点中的一个</td></tr><tr><td>4</td><td>唯一的一个点</td></tr></table>\n\n手机的钟快了 7 µs，所有距离因此都多出 2.1 km，三个圆碰不到一起。把钟调准后，一切才吻合。',
    en: 'What known distances tell:\n\n<table><tr><th>satellites</th><th>you are …</th></tr><tr><td>1</td><td>somewhere on a sphere</td></tr><tr><td>2</td><td>somewhere on a circle</td></tr><tr><td>3</td><td>at one of two points</td></tr><tr><td>4</td><td>at exactly one point</td></tr></table>\n\nThe phone clock was 7 µs fast. Because of this all distances were 2.1 km too long, and the circles did not meet. Only when the clock was right did everything fit together.'
  },
  why: {
    de: '**Woher weiß das Handy, wo die Satelliten sind?** Sie sagen es ihm. Jeder sendet seine Bahndaten und die genaue Uhrzeit mit. Bodenstationen verfolgen die Bahnen und schicken regelmäßig Verbesserungen hinauf.\n\n**Wie misst man eine Laufzeit?** Der Satellit sendet ein festes, scheinbar zufälliges Muster aus Nullen und Einsen. Das Handy kennt es und erzeugt es selbst. Dann verschiebt es sein eigenes Muster so lange, bis es mit dem empfangenen übereinstimmt. Diese Verschiebung ist die Laufzeit. Das klappt sogar, wenn das Signal schwächer ist als das Rauschen ringsum, denn über viele Zeichen gemittelt hebt es sich heraus.\n\n**Warum ist die Uhr so ein Problem?** Eine Atomuhr ist teuer und schwer, im Handy tickt nur ein Quarz. Er geht in Sekunden schon um mehr als eine Millionstelsekunde falsch. Zum Glück ist der Fehler bei allen Satelliten **gleich**, denn das Handy misst sie alle mit derselben Uhr. Ein gemeinsamer Fehler ist nur **eine** Unbekannte. Mit einem Satelliten mehr lässt er sich ausrechnen.\n\n**Warum vier?** Der Ort hat drei Zahlen: Länge, Breite und Höhe. Dazu kommt der Uhrfehler. Für vier Unbekannte braucht man vier Gleichungen, also vier Satelliten.\n\n**Warum genügt nicht jede Anordnung?** Stehen alle Satelliten dicht beieinander am Himmel, schneiden sich die Kugeln ganz flach. Schon ein kleiner Messfehler verschiebt den Schnittpunkt dann weit. Gut verteilt über den Himmel schneiden sie sich steil, und der Ort wird scharf.\n\n**Woher kommen die letzten Meter Fehler?** Die obere Lufthülle bremst die Signale ein wenig, je nach Sonnenaktivität. Häuser und Felswände werfen sie zurück. Mit zwei Frequenzen kann das Handy den Fehler der Lufthülle ausrechnen, denn sie bremst tiefere Frequenzen stärker.\n\n**Und im Tunnel?** Ohne freie Sicht zum Himmel geht nichts. Dann rechnet das Navi aus Geschwindigkeit und Drehung weiter, bis es wieder Satelliten hört.\n\n**Warum fliegen die Satelliten so hoch?** Sie kreisen in rund 20 000 km Höhe. Von dort sieht jeder fast die halbe Erde, darum genügen etwa 24 bis 30 Stück für die ganze Welt. Außerdem gibt es dort keine Luft, die ihre Bahn stören könnte. So lässt sie sich lange genau vorhersagen.\n\n**Warum ist die Höhe ungenauer als der Ort auf der Karte?** Satelliten gibt es nur über dir, nie unter dir, denn dort ist die Erde im Weg. Nach Norden, Süden, Osten und Westen gleichen sich Fehler zum Teil aus. Nach oben und unten fehlt der Partner. Deshalb schwankt die angezeigte Höhe oft doppelt so stark.\n\n**Warum dauert der erste Fix manchmal lang?** Nach langer Pause kennt das Handy die Bahnen nicht mehr. Die Satelliten senden ihre Daten sehr langsam, für ein Paket brauchen sie eine halbe Minute. Mit Internet holt sich das Handy die Bahnen in einem Augenblick.\n\n**Warum übertönen sich die Satelliten nicht gegenseitig?** Alle senden auf derselben Frequenz und zur selben Zeit. Aber jeder hat sein eigenes Muster aus Nullen und Einsen. Das Handy sucht immer nur nach einem bestimmten Muster, und die übrigen verschwinden dabei im Rauschen.',
    zh: '**手机怎么知道卫星在哪里？** 卫星自己告诉它。每颗卫星都会发送自己的轨道数据和准确时间。地面站跟踪轨道，定期把修正值发上去。\n\n**怎样测量信号走了多久？** 卫星发送一串固定的、看似随机的 0 和 1。手机知道这串图样，自己也生成一份，然后把自己的图样移来移去，直到和收到的对上。移动的量就是传播时间。即使信号比周围的噪声还弱也行，因为对许多位取平均后，它就显现出来了。\n\n**钟为什么这么麻烦？** 原子钟又贵又重，手机里只有石英晶体，几秒钟就会差出百万分之一秒以上。幸运的是，这个误差对所有卫星都**一样**，因为手机用同一个钟测它们。共同的误差只是**一个**未知数，多一颗卫星就能算出来。\n\n**为什么是四颗？** 位置有三个数：经度、纬度和高度，再加上钟的误差。四个未知数需要四个方程，也就是四颗卫星。\n\n**为什么不是随便怎么排都行？** 如果卫星在天上挤在一起，球面就会以很平的角度相交。一点点测量误差，就会让交点偏得很远。卫星分散开来，球面交得陡，位置就准。\n\n**最后几米误差从哪来？** 高空大气会让信号稍微变慢，程度随太阳活动变化。楼房和岩壁会反射信号。用两个频率，手机就能算出大气的误差，因为大气对低频的影响更大。\n\n**在隧道里呢？** 看不到天空就没办法。这时导航仪根据速度和转弯继续推算，直到重新收到卫星。\n\n**卫星为什么飞得那么高？** 它们在约 20 000 km 的高度绕地球转。从那里，每颗几乎能看到半个地球，所以全世界只要大约 24 到 30 颗就够了。而且那里没有空气扰乱轨道，可以提前很久准确预报。\n\n**为什么高度比地图上的位置更不准？** 卫星只会在你上方，不会在脚下，因为地球挡住了。东南西北四个方向的误差可以部分抵消，上下方向却缺少另一半。所以显示的高度，跳动往往大一倍。\n\n**为什么第一次定位有时很慢？** 长时间没用，手机就不知道卫星轨道了。卫星发送数据很慢，一个数据包要半分钟。如果有网络，手机一瞬间就能把轨道数据取来。\n\n**这么多卫星一起说话，为什么不会乱？** 它们都在同一频率、同一时间发送，但每颗都有自己独特的 0 和 1 的图样。手机每次只找某一种图样，其他的就消失在噪声里。',
    en: '**How does the phone know where the satellites are?** They tell it. Each sends its orbit data and the exact time along. Ground stations track the orbits and regularly send up corrections.\n\n**How do you measure a travel time?** The satellite sends a fixed, seemingly random pattern of zeros and ones. The phone knows it and produces it itself. Then it shifts its own pattern until it agrees with the one received. This shift is the travel time. It even works when the signal is weaker than the noise around it, for averaged over many characters it stands out.\n\n**Why is the clock such a problem?** An atomic clock is expensive and heavy, in the phone there is only a quartz. Within seconds it is wrong by more than a millionth of a second. Luckily the error is **the same** for all satellites, because the phone measures them all with the same clock. A common error is only **one** unknown. With one satellite more it can be calculated.\n\n**Why four?** A place has three numbers: longitude, latitude and height. The clock error is added. For four unknowns you need four equations, that is four satellites.\n\n**Why is not every arrangement good enough?** If all the satellites are close together in the sky, the spheres cut each other at a very flat angle. Then even a small measuring error shifts the crossing point a long way. Spread well over the sky they cut each other steeply, and the place becomes sharp.\n\n**Where do the last metres of error come from?** The upper atmosphere slows the signals a little, depending on the activity of the Sun. Houses and rock faces throw them back. With two frequencies the phone can work out the error of the atmosphere, for it slows lower frequencies more.\n\n**And in a tunnel?** Without a free view of the sky nothing works. Then the navigation device goes on calculating from speed and turning until it hears satellites again.\n\n**Why do the satellites fly so high?** They circle at a height of about 20,000 km. From there each sees almost half the Earth, so about 24 to 30 of them are enough for the whole world. Besides, there is no air there that could disturb their orbits. So these can be predicted exactly for a long time.\n\n**Why is the height less exact than the place on the map?** There are satellites only above you, never below you, for there the Earth is in the way. Towards north, south, east and west errors partly balance out. Upwards and downwards the partner is missing. That is why the height shown often varies twice as much.\n\n**Why does the first fix sometimes take long?** After a long break the phone no longer knows the orbits. The satellites send their data very slowly, for one packet they need half a minute. With the internet the phone fetches the orbits in an instant.\n\n**Why do the satellites not drown each other out?** All send on the same frequency and at the same time. But each has its own pattern of zeros and ones. The phone always looks for one particular pattern only, and the others disappear in the noise.'
  },
  formula: {
    intro: { de: 'Vom Zeitunterschied zum Abstand:', zh: '从时间差到距离：', en: 'From the time difference to the distance:' },
    eq: 'r = c · t',
    read: { de: 'Abstand gleich Lichtgeschwindigkeit mal Laufzeit.', zh: '距离等于光速乘传播时间。', en: 'Distance equals speed of light times travel time.' },
    symbols: [
      ['r', { de: 'Abstand zum Satelliten', zh: '到卫星的距离', en: 'distance to the satellite' }],
      [
        'c',
        {
          de: 'Lichtgeschwindigkeit, rund 300 000 km/s oder 300 m pro Mikrosekunde',
          zh: '光速，约 300 000 km/s，即每微秒 300 m',
          en: 'speed of light, about 300,000 km/s or 300 m per microsecond'
        }
      ],
      ['t', { de: 'Laufzeit des Signals', zh: '信号的传播时间', en: 'travel time of the signal' }]
    ],
    example: {
      de: '1. Laufzeit 0,07 s: 300 000 · 0,07 = 21 000 km\n\n2. Uhrfehler 7 µs: 300 · 7 = 2100 m, das sind 2,1 km\n\n3. Wie gut muss die Uhr am Ende bekannt sein, damit der Ort auf 3 m stimmt? 3 : 300 = 0,01 µs, also auf ein Hundertmillionstel einer Sekunde. So genau kennt dein Handy nebenbei die Uhrzeit!',
      zh: '1. 传播时间 0.07 s：300 000 · 0.07 = 21 000 km\n\n2. 钟差 7 µs：300 · 7 = 2100 m，即 2.1 km\n\n3. 要让位置准到 3 m，最后钟要准到多少？3 : 300 = 0.01 µs，也就是一亿分之一秒。你的手机顺便就知道这么准的时间！',
      en: '1. Travel time 0.07 s: 300,000 · 0.07 = 21,000 km\n\n2. Clock error 7 µs: 300 · 7 = 2100 m, that is 2.1 km\n\n3. How well must the clock be known in the end for the place to be right to 3 m? 3 : 300 = 0.01 µs, that is to a hundred-millionth of a second. This is how exactly your phone knows the time as a by-product!'
    },
    deeper: {
      de: 'Rechnerisch löst das Handy vier Gleichungen der Form „Abstand zum Satelliten = c · (gemessene Zeit − Uhrfehler)“. Weil in den Abständen Wurzeln stecken, rät es zuerst einen Ort, etwa den letzten bekannten, und verbessert ihn Schritt für Schritt. Nach wenigen Runden ändert sich nichts mehr. Hört es mehr als vier Satelliten, passen die Gleichungen nie alle genau. Dann nimmt es den Ort, bei dem die Fehler insgesamt am kleinsten sind.',
      zh: '从计算上看，手机要解四个方程，形式都是“到卫星的距离 = c · (测得的时间 − 钟差)”。因为距离里有根号，它先猜一个位置，比如上次的位置，再一步步改进，几轮之后就不再变化。如果收到的卫星多于四颗，这些方程不可能全都正好成立，它就取总误差最小的那个位置。',
      en: 'In terms of calculation the phone solves four equations of the form "distance to the satellite = c · (measured time − clock error)". Because there are square roots in the distances, it first guesses a place, such as the last one known, and improves it step by step. After a few rounds nothing changes any more. If it hears more than four satellites, the equations never all fit exactly. Then it takes the place where the errors are smallest altogether.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Satellit ortet mein Handy.“', zh: '“卫星在给我的手机定位。”', en: '"The satellite locates my phone."' },
      fix: {
        de: 'Er sendet nur, wie ein Leuchtturm. Er weiß nicht, wer zuhört.',
        zh: '它只负责发送，像灯塔一样，不知道谁在听。',
        en: 'It only sends, like a lighthouse. It does not know who is listening.'
      }
    },
    {
      claim: { de: '„Navigation braucht Internet.“', zh: '“导航需要上网。”', en: '"Navigation needs the internet."' },
      fix: {
        de: 'Der Ort kommt auch ohne Netz. Nur die Landkarte wird oft aus dem Netz geladen.',
        zh: '没有网络也能定位，只是地图往往要从网上下载。',
        en: 'The place comes without a network too. Only the map is often loaded from the network.'
      }
    },
    {
      claim: {
        de: '„Drei Satelliten genügen, denn drei Kugeln bestimmen den Ort.“',
        zh: '“三颗卫星就够了，因为三个球面能确定位置。”',
        en: '"Three satellites are enough, for three spheres determine the place."'
      },
      fix: {
        de: 'Nur mit einer perfekten Uhr. Mit einer Quarzuhr braucht man einen vierten.',
        zh: '只有钟完全准确时才行。用石英钟就需要第四颗。',
        en: 'Only with a perfect clock. With a quartz clock you need a fourth.'
      }
    }
  ],
  life: {
    de: '**Gewitter.** Zählst du die Sekunden zwischen Blitz und Donner, machst du dasselbe: Laufzeit mal Geschwindigkeit gibt den Abstand. Bei Schall sind es rund 340 m pro Sekunde.\n\n**Flugmodus.** Schalte Funk und WLAN aus und öffne im Freien eine Karte, die du vorher gespeichert hast. Der blaue Punkt wandert trotzdem mit.\n\n**Schnur und Landkarte.** Miss auf einer Karte die Abstände zu drei Kirchtürmen und zeichne Kreise um sie. Dort, wo sie sich treffen, bist du.\n\n**Mehr als Wege.** Traktoren fahren damit zentimetergenaue Reihen, Forscher messen, wie Kontinente wandern, und Stromnetze holen sich die genaue Uhrzeit.\n\n**Suche nach Schätzen.** Beim Geocaching genügt eine Handvoll Zahlen, um eine Dose im Wald zu finden.',
    zh: '**雷雨。** 数闪电和雷声之间的秒数，就是同样的办法：传播时间乘速度等于距离。声音大约每秒 340 m。\n\n**飞行模式。** 关掉移动网络和无线网，在户外打开事先存好的地图。蓝点照样跟着你走。\n\n**绳子和地图。** 在地图上量出到三座教堂尖塔的距离，各画一个圆。圆相交的地方就是你所在的位置。\n\n**不只是指路。** 拖拉机靠它开出厘米级精确的行距，科学家用它测量大陆漂移，电网从它那里取得准确时间。\n\n**寻宝。** 玩地理寻宝时，只要几个数字，就能在森林里找到一个小盒子。',
    en: '**Thunderstorm.** If you count the seconds between lightning and thunder, you do the same: travel time times speed gives the distance. For sound it is about 340 m per second.\n\n**Flight mode.** Switch off mobile radio and wifi and open a map outdoors that you saved before. The blue dot still moves along.\n\n**String and map.** Measure the distances to three church towers on a map and draw circles round them. Where they meet, there you are.\n\n**More than routes.** Tractors use it to drive rows exact to the centimetre, scientists measure how continents drift, and power grids fetch the exact time.\n\n**Treasure hunting.** In geocaching a handful of numbers is enough to find a box in the wood.'
  },
  quiz: [
    {
      q: {
        de: 'Die Signale von allen Satelliten kommen dem Handy 0,5 µs zu spät vor. Um wie viel sind die Abstände falsch?',
        zh: '手机觉得所有卫星的信号都晚到了 0.5 µs。距离错了多少？',
        en: 'To the phone the signals from all satellites seem 0.5 µs too late. By how much are the distances wrong?'
      },
      options: [{ de: '15 m', zh: '15 m', en: '15 m' }, { de: '150 m', zh: '150 m', en: '150 m' }, { de: '1500 m', zh: '1500 m', en: '1500 m' }],
      answer: 1,
      explain: { de: '300 · 0,5 = 150', zh: '300 · 0.5 = 150', en: '300 · 0.5 = 150' }
    },
    {
      q: {
        de: 'Ein Schiff ist auf dem Meer, seine Höhe ist also bekannt. Wie viele Satelliten braucht es dann mindestens, wenn seine Uhr ungenau ist?',
        zh: '一艘船在海上，高度是已知的。如果它的钟不准，至少需要几颗卫星？',
        en: 'A ship is at sea, so its height is known. How many satellites does it then need at least if its clock is inexact?'
      },
      options: [{ de: 'zwei', zh: '两颗', en: 'two' }, { de: 'vier', zh: '四颗', en: 'four' }, { de: 'drei', zh: '三颗', en: 'three' }],
      answer: 2,
      explain: { de: 'Unbekannt sind Länge, Breite und Uhrfehler.', zh: '未知的是经度、纬度和钟差。', en: 'Unknown are longitude, latitude and the clock error.' }
    },
    {
      q: {
        de: 'In einer engen Schlucht hört das Handy nur Satelliten, die fast senkrecht über ihm dicht beieinanderstehen. Was folgt daraus?',
        zh: '在狭窄的峡谷里，手机只能收到头顶上挤在一起的几颗卫星。结果会怎样？',
        en: 'In a narrow gorge the phone hears only satellites that stand close together almost straight above it. What follows?'
      },
      options: [
        { de: 'Der Ort wird ungenau.', zh: '位置不准。', en: 'The place becomes inexact.' },
        { de: 'Der Ort wird besonders genau.', zh: '位置特别准。', en: 'The place becomes especially exact.' },
        { de: 'Das ist egal, nur die Anzahl zählt.', zh: '无所谓，只看数量。', en: 'That does not matter, only the number counts.' }
      ],
      answer: 0,
      explain: { de: 'Die Kugeln schneiden sich sehr flach.', zh: '球面相交的角度太平。', en: 'The spheres cut each other at a very flat angle.' }
    }
  ],
  ledger: [
    { v: 21000, calc: () => 300000 * 0.07, note: '' },
    { v: 2100, calc: () => 300 * 7, note: '' },
    { v: 2.1, calc: () => 2100 / 1000, note: '' },
    { v: 0.01, calc: () => 3 / 300, note: '' },
    { v: 150, calc: () => 300 * 0.5, note: '' }
  ]
});
