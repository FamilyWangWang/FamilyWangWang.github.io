/* IR-B01 · Wissen: Das Internet */
Lab.deep({
  id: 'IR-B01',
  lead: {
    de: 'Das Internet ist ein Netz aus Netzen ohne Mittelpunkt. Daten reisen in kleinen, nummerierten Paketen, und jeder Router entscheidet nur über das nächste Stück des Weges.',
    zh: '互联网是由许多网络组成的网络，没有中心。数据分成带编号的小包旅行，每个路由器只决定下一段路。',
    en: 'The internet is a network of networks without a centre. Data travel in small, numbered packets, and each router decides only about the next stretch of the way.'
  },
  seen: {
    de: 'Von dir zur Freundin dauerte es so lange:\n\n<table><tr><th>Ausgefallen</th><th>Weg</th><th>Zeit</th></tr><tr><td>nichts</td><td>A, C, D, F</td><td>29 ms</td></tr><tr><td>C</td><td>A, B, D, F</td><td>34 ms</td></tr><tr><td>C und D</td><td>A, B, E, F</td><td>43 ms</td></tr><tr><td>B und C</td><td>keiner</td><td>–</td></tr></table>\n\nBeim Foto ging Paket 2 verloren und wurde noch einmal geschickt.',
    zh: '从你到朋友那里需要的时间：\n\n<table><tr><th>故障</th><th>路线</th><th>时间</th></tr><tr><td>无</td><td>A、C、D、F</td><td>29 ms</td></tr><tr><td>C</td><td>A、B、D、F</td><td>34 ms</td></tr><tr><td>C 和 D</td><td>A、B、E、F</td><td>43 ms</td></tr><tr><td>B 和 C</td><td>没有</td><td>–</td></tr></table>\n\n发照片时，2 号包丢了，又重发了一次。',
    en: 'From you to your friend it took this long:\n\n<table><tr><th>broken</th><th>route</th><th>time</th></tr><tr><td>nothing</td><td>A, C, D, F</td><td>29 ms</td></tr><tr><td>C</td><td>A, B, D, F</td><td>34 ms</td></tr><tr><td>C and D</td><td>A, B, E, F</td><td>43 ms</td></tr><tr><td>B and C</td><td>none</td><td>–</td></tr></table>\n\nWith the photo, packet 2 got lost and was sent once more.'
  },
  why: {
    de: '**Warum in Pakete zerlegen?** Beim alten Telefon war eine Leitung für ein Gespräch reserviert, auch wenn gerade niemand sprach. Pakete von vielen Leuten teilen sich dagegen dieselbe Leitung, wie Autos eine Straße. So passt viel mehr hindurch.\n\n**Warum gehen Pakete verloren?** Kommen zu viele auf einmal an, läuft der Speicher im [[router|Router]] voll. Dann wirft er einfach welche weg. Auch ein gestörtes WLAN verschluckt Pakete.\n\n**Wer merkt das?** Nicht der Router, sondern die beiden Enden. Der Empfänger bestätigt, was angekommen ist. Fehlt eine Bestätigung, schickt der Absender das Paket noch einmal. Diese Regel heißt **TCP**.\n\n**Und bei einem Videoanruf?** Da wäre ein Nachschicken sinnlos, denn der Augenblick ist vorbei. Verlorene Pakete lässt man weg. Darum ruckelt das Bild manchmal kurz.\n\n**Wie kennt ein Router den Weg?** Er tauscht mit seinen Nachbarn Listen aus: „Über mich erreichst du dieses Netz in so vielen Schritten.“ Daraus baut er eine Tabelle und sucht den günstigsten Nachbarn heraus.\n\n**Wo liegen die Webseiten?** Auf Computern in Rechenzentren, den **Servern**. Beliebte Videos liegen als Kopie in deiner Nähe, damit sie nicht jedes Mal über den Ozean müssen.\n\n**Ist WLAN das Internet?** Nein. WLAN ist nur das Funkstück zwischen Handy und Router zu Hause. Fällt das Kabel vor dem Haus aus, zeigt das Handy volles WLAN und lädt trotzdem nichts.',
    zh: '**为什么要拆成数据包？** 从前打电话时，一条线路只留给一次通话，哪怕没人说话。而许多人的数据包可以共用一条线路，就像汽车共用一条路，这样能通过的多得多。\n\n**数据包为什么会丢？** 一下子来得太多，[[router|路由器]]的存储就满了，它会直接扔掉一些。受干扰的无线网也会吞掉数据包。\n\n**谁会发现？** 不是路由器，而是两端。接收方确认收到了什么；如果没有收到确认，发送方就重发。这个规则叫 **TCP**。\n\n**视频通话呢？** 重发没有意义，因为那一刻已经过去了。丢掉的包就不要了，所以画面有时会卡一下。\n\n**路由器怎么知道路线？** 它和邻居交换清单：“经过我，多少步能到那个网络。”它据此建一张表，选出最合适的邻居。\n\n**网页放在哪里？** 放在数据中心的计算机上，叫**服务器**。热门视频会在你附近存一份副本，不用每次都跨越大洋。\n\n**WLAN（Wi-Fi）就是互联网吗？** 不是。它只是手机和家里路由器之间的那段无线电。如果屋外的电缆断了，手机仍显示满格 Wi-Fi，却什么也加载不出来。',
    en: '**Why split into packets?** With the old telephone one line was reserved for one conversation, even when nobody was speaking. Packets from many people, by contrast, share the same line, like cars on a road. So much more fits through.\n\n**Why do packets get lost?** If too many arrive at once, the memory in the [[router|router]] fills up. Then it simply throws some away. A disturbed Wi-Fi connection swallows packets too.\n\n**Who notices?** Not the router but the two ends. The receiver confirms what has arrived. If a confirmation is missing, the sender sends the packet again. This rule is called **TCP**.\n\n**And in a video call?** There sending again would be pointless, because the moment has passed. Lost packets are left out. That is why the picture sometimes jerks briefly.\n\n**How does a router know the way?** It exchanges lists with its neighbours: "Through me you reach this network in so many steps." From these it builds a table and picks the best neighbour.\n\n**Where are the websites?** On computers in data centres, the **servers**. Copies of popular videos lie near you so that they do not have to cross the ocean every time.\n\n**Is Wi-Fi the internet?** No. Wi-Fi is only the radio stretch between the phone and the router at home. If the cable outside the house fails, the phone shows full Wi-Fi and still loads nothing.'
  },
  formula: {
    intro: { de: 'Wie lange braucht das Licht im Glasfaserkabel?', zh: '光在光缆里要走多久？', en: 'How long does light take in a fibre-optic cable?' },
    eq: { de: 'Zeit = Strecke : Geschwindigkeit', zh: '时间 = 距离 : 速度', en: 'time = distance : speed' },
    read: { de: 'Teile die Länge des Kabels durch 200 km pro Millisekunde.', zh: '用电缆长度除以每毫秒 200 km。', en: 'Divide the length of the cable by 200 km per millisecond.' },
    symbols: [
      [{ de: 'Strecke', zh: '距离', en: 'distance' }, { de: 'Länge des Kabels in km', zh: '电缆长度，单位 km', en: 'length of the cable in km' }],
      [
        { de: 'Geschwindigkeit', zh: '速度', en: 'speed' },
        {
          de: 'Licht im Glas: etwa 200 000 km pro Sekunde, also 200 km pro Millisekunde',
          zh: '光在玻璃中约每秒 200 000 km，即每毫秒 200 km',
          en: 'light in glass: about 200,000 km per second, that is 200 km per millisecond'
        }
      ]
    ],
    example: {
      de: 'Von Frankfurt nach New York sind es etwa 6200 km Kabel.\n\n1. Hinweg: 6200 : 200 = 31 ms\n\n2. Hin und zurück: 2 · 31 = 62 ms\n\nIn Wirklichkeit misst man 80 bis 90 ms, weil jeder Router unterwegs etwas Zeit braucht. Schneller als 62 ms geht es mit diesem Kabel nie, egal wie teuer der Computer ist.',
      zh: '从法兰克福到纽约的电缆大约 6200 km。\n\n1. 去程：6200 : 200 = 31 ms\n\n2. 来回：2 · 31 = 62 ms\n\n实际测得 80 到 90 ms，因为途中每个路由器都要花一点时间。用这条电缆，无论计算机多贵，都不可能快于 62 ms。',
      en: 'From Frankfurt to New York there are about 6200 km of cable.\n\n1. One way: 6200 : 200 = 31 ms\n\n2. There and back: 2 · 31 = 62 ms\n\nIn reality 80 to 90 ms are measured because every router on the way needs a little time. With this cable it can never be faster than 62 ms, however expensive the computer is.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Internet läuft über Satelliten.“', zh: '“互联网靠卫星运行。”', en: '"The internet runs via satellites."' },
      fix: {
        de: 'Über 95 % des Verkehrs zwischen den Kontinenten gehen durch Seekabel, die etwa so dick wie ein Gartenschlauch sind.',
        zh: '各大洲之间 95 % 以上的流量走海底电缆，它们大约和花园水管一样粗。',
        en: 'More than 95 % of the traffic between continents goes through undersea cables about as thick as a garden hose.'
      }
    },
    {
      claim: { de: '„Internet und World Wide Web sind dasselbe.“', zh: '“互联网和万维网是一回事。”', en: '"The internet and the World Wide Web are the same."' },
      fix: {
        de: 'Das Internet ist das Straßennetz. Webseiten, Mails, Spiele und Anrufe sind verschiedene Fahrzeuge darauf.',
        zh: '互联网是道路网，网页、邮件、游戏和通话是路上不同的车辆。',
        en: 'The internet is the road network. Websites, mail, games and calls are different vehicles on it.'
      }
    },
    {
      claim: { de: '„Alle Pakete nehmen denselben Weg.“', zh: '“所有数据包走同一条路。”', en: '"All packets take the same route."' },
      fix: {
        de: 'Oft tun sie das, aber sie müssen nicht. Jeder Router entscheidet neu.',
        zh: '常常如此，但不一定。每个路由器都会重新决定。',
        en: 'Often they do, but they do not have to. Each router decides anew.'
      }
    }
  ],
  life: {
    de: '**Selbst messen.** Öffne am PC die Eingabeaufforderung und tippe „ping wikipedia.org“. Du siehst, wie viele Millisekunden ein Paket hin und zurück braucht.\n\n**Online-Spiele.** Der „Ping“ im Spiel ist genau diese Zeit. Ein Kabel zum Router statt WLAN macht ihn ruhiger.\n\n**Upload und Download.** Viele Anschlüsse laden schneller herunter als hinauf. Darum dauert es länger, ein Video zu verschicken, als eines anzusehen.\n\n**Geburt des Netzes.** 1969 verband man in den USA vier Computer. Beim ersten Versuch sollte „LOGIN“ übertragen werden. Nach „LO“ stürzte das System ab.',
    zh: '**自己测一测。** 在电脑上打开命令提示符，输入 “ping wikipedia.org”，就能看到一个数据包来回需要多少毫秒。\n\n**网络游戏。** 游戏里的 “ping” 正是这个时间。用网线连接路由器，会比 Wi-Fi 更稳定。\n\n**上传和下载。** 许多网络下载比上传快，所以发送视频比观看视频花的时间更长。\n\n**网络的诞生。** 1969 年，美国把四台计算机连在一起。第一次试验要传送 “LOGIN”，传完 “LO” 系统就崩溃了。',
    en: '**Measure it yourself.** Open the command prompt on a PC and type "ping wikipedia.org". You see how many milliseconds a packet needs there and back.\n\n**Online games.** The "ping" in a game is exactly this time. A cable to the router instead of Wi-Fi makes it steadier.\n\n**Upload and download.** Many connections download faster than they upload. That is why sending a video takes longer than watching one.\n\n**Birth of the network.** In 1969 four computers were connected in the USA. In the first attempt "LOGIN" was to be transmitted. After "LO" the system crashed.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Kabel ist 3000 km lang. Wie lange braucht das Licht darin für den Hinweg?',
        zh: '一条电缆长 3000 km。光走单程需要多久？',
        en: 'A cable is 3000 km long. How long does light take in it one way?'
      },
      options: [{ de: '15 ms', zh: '15 ms', en: '15 ms' }, { de: '150 ms', zh: '150 ms', en: '150 ms' }, { de: '0,15 ms', zh: '0.15 ms', en: '0.15 ms' }],
      answer: 0,
      explain: { de: '3000 : 200 = 15', zh: '3000 : 200 = 15', en: '3000 : 200 = 15' }
    },
    {
      q: { de: 'Warum fordert ein Videoanruf verlorene Pakete nicht nach?', zh: '视频通话为什么不重新请求丢失的数据包？', en: 'Why does a video call not ask for lost packets again?' },
      options: [
        { de: 'Es gehen dabei nie welche verloren.', zh: '通话中从不丢包。', en: 'None are ever lost.' },
        { de: 'Das wäre verboten.', zh: '那是禁止的。', en: 'It would be forbidden.' },
        { de: 'Sie kämen zu spät, um noch nützlich zu sein.', zh: '它们到得太晚，已经没用了。', en: 'They would arrive too late to be useful.' }
      ],
      answer: 2,
      explain: {
        de: 'Beim Foto zählt jedes Paket, beim Anruf die Geschwindigkeit.',
        zh: '发照片时每个包都重要，通话时重要的是速度。',
        en: 'With a photo every packet counts, with a call it is speed.'
      }
    },
    {
      q: {
        de: 'Dein Handy zeigt volles WLAN, aber keine Seite lädt. Andere Geräte im Haus haben dasselbe Problem. Was ist wahrscheinlich?',
        zh: '手机 Wi-Fi 满格，却打不开任何网页，家里其他设备也一样。最可能是什么原因？',
        en: 'Your phone shows full Wi-Fi, but no page loads. Other devices in the house have the same problem. What is likely?'
      },
      options: [
        { de: 'Das Handy ist kaputt.', zh: '手机坏了。', en: 'The phone is broken.' },
        { de: 'Die Verbindung vom Router nach draußen ist gestört.', zh: '路由器到外面的连接出了故障。', en: 'The connection from the router to the outside is disturbed.' },
        { de: 'Alle Webseiten der Welt sind ausgefallen.', zh: '全世界的网站都瘫痪了。', en: 'All the websites in the world have failed.' }
      ],
      answer: 1,
      explain: { de: 'Das Funkstück zum Router funktioniert ja.', zh: '到路由器的无线电段是正常的。', en: 'The radio stretch to the router is working, after all.' }
    }
  ],
  ledger: [
    { v: 31, calc: () => 6200 / 200, note: '' },
    { v: 62, calc: () => 2 * 6200 / 200, note: '' },
    { v: 15, calc: () => 3000 / 200, note: '' },
    { v: 29, calc: () => 2 + 8 + 9 + 8 + 2, note: '' },
    { v: 34, calc: () => 2 + 10 + 12 + 8 + 2, note: '' },
    { v: 43, calc: () => 2 + 10 + 20 + 9 + 2, note: '' }
  ]
});
