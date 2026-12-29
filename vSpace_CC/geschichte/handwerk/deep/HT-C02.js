/* HT-C02 · Wissen: Der elektrische Telegraf */
Lab.deep({
  id: 'HT-C02',
  lead: {
    de: 'Mit dem elektrischen Telegrafen reiste eine Nachricht ohne Boten, auch bei Nacht und Nebel. Das Problem war nicht der Code, sondern der Draht: Er wird mit jedem Kilometer schlechter.',
    zh: '有了电报，消息不用信使也能传递，黑夜和大雾也挡不住。难的不是编码，而是导线：每多一千米，情况就更糟一点。',
    en: 'With the electric telegraph a message travelled without a messenger, even at night and in fog. The problem was not the code but the wire: with every kilometre it gets worse.'
  },
  seen: {
    de: 'Der Strom am Ende der Leitung im Modell (Batterie 40 V, Spule 200 Ω, Draht 10 Ω je km):\n\n<table><tr><th>Länge</th><th>Strom</th><th>Magnet (braucht 20 mA)</th></tr><tr><td>100 km</td><td>33,3 mA</td><td>zieht an</td></tr><tr><td>180 km</td><td>20 mA</td><td>zieht gerade noch an</td></tr><tr><td>200 km</td><td>18,2 mA</td><td>bleibt still</td></tr><tr><td>600 km</td><td>6,5 mA</td><td>bleibt still</td></tr></table>\n\nMit 3 Relais wird aus 600 km eine Kette von 4 Abschnitten zu je 150 km. In jedem fließen 23,5 mA.',
    zh: '模型中线路末端的电流（电池 40 V，线圈 200 Ω，导线每千米 10 Ω）：\n\n<table><tr><th>长度</th><th>电流</th><th>电磁铁（需要 20 mA）</th></tr><tr><td>100 km</td><td>33.3 mA</td><td>吸动</td></tr><tr><td>180 km</td><td>20 mA</td><td>刚好吸动</td></tr><tr><td>200 km</td><td>18.2 mA</td><td>没动静</td></tr><tr><td>600 km</td><td>6.5 mA</td><td>没动静</td></tr></table>\n\n用 3 个中继器，600 km 就变成 4 段，每段 150 km，各有 23.5 mA 的电流。',
    en: 'The current at the end of the line in the model (battery 40 V, coil 200 Ω, wire 10 Ω per km):\n\n<table><tr><th>length</th><th>current</th><th>magnet (needs 20 mA)</th></tr><tr><td>100 km</td><td>33.3 mA</td><td>pulls</td></tr><tr><td>180 km</td><td>20 mA</td><td>just pulls</td></tr><tr><td>200 km</td><td>18.2 mA</td><td>stays silent</td></tr><tr><td>600 km</td><td>6.5 mA</td><td>stays silent</td></tr></table>\n\nWith 3 relays the 600 km become a chain of 4 sections of 150 km each. In each of them 23.5 mA flow.'
  },
  why: {
    de: '**Was gab es vorher?** In Frankreich standen seit den 1790er-Jahren Türme mit beweglichen Holzarmen auf den Hügeln. Jeder Turm wiederholte, was er am vorigen sah. Das war schnell, aber teuer, und bei Nacht und Nebel blind. Der Draht funktioniert bei jedem Wetter.\n\n**Warum kam der Telegraf gerade um 1840?** Er brauchte drei Entdeckungen: die **Batterie** (1800), die Beobachtung, dass Strom eine Magnetnadel ablenkt (1820), und den **Elektromagneten** (1820er-Jahre). In Göttingen verbanden Gauß und Weber schon 1833 zwei Gebäude mit einem Draht. In England ließen Cooke und Wheatstone Nadeln auf Buchstaben zeigen. Morse und Vail kamen mit einem einzigen Draht und einem einfachen Code aus.\n\n**Warum genügt ein einziger Draht?** Ein Stromkreis braucht einen Hin- und einen Rückweg. Den Rückweg übernimmt die **Erde**: An beiden Enden wird eine Metallplatte vergraben. So spart man die Hälfte des Kupfers oder Eisens.\n\n**Wie kamen Morse und Vail auf die kurzen Zeichen?** Sie sollen in einer Druckerei nachgesehen haben, von welchen Buchstaben die meisten Lettern im Kasten lagen. Das E war am häufigsten, also bekam es einen einzelnen Punkt. Der heutige internationale Code ist eine überarbeitete Fassung aus Deutschland. Er wurde für viele Sprachen angepasst.\n\n**Warum hört man zu, statt zu lesen?** Die ersten Geräte ritzten Punkte und Striche in einen Papierstreifen. Die Bediener merkten aber bald, dass sie die Nachricht schon am Klicken verstanden. Mitschreiben nach Gehör war schneller.\n\n**Warum verstärkt man nicht einfach einmal kräftig am Anfang?** Doppelte Spannung bringt nicht einmal die 2,2-fache Reichweite. Bei großer Spannung schlägt die Isolierung durch, und bei Regen fließt immer mehr Strom über die Masten ab. Das Relais ist klüger: Es muss nur erkennen, **ob** ein Zeichen kommt, und schickt dann ein frisches weiter. Fehler wachsen dabei nicht mit. So arbeitet auch die Digitaltechnik.\n\n**Warum war das Seekabel so schwer?** Ein Kabel im Meer ist von leitendem Wasser umgeben. Es muss bei jedem Zeichen erst aufgeladen werden, und die Zeichen verschwimmen. Über das Kabel von 1858 soll ein Gruß der Königin aus 98 Wörtern rund 16 Stunden gebraucht haben. Um stärkere Zeichen zu bekommen, legte man eine viel zu hohe Spannung an, und das trug zum Ausfall bei. William Thomson, später Lord Kelvin, zeigte, dass dickere Leiter und empfindliche Messgeräte der bessere Weg sind.\n\n**Was veränderte sich im Alltag?** Preise an weit entfernten Börsen glichen sich an, Züge fuhren sicherer, Zeitungen gründeten Nachrichtenagenturen. Aber auch Regierungen und Heere nutzten den Draht, etwa um Kolonien zu beherrschen. Eine schnellere Nachricht ist nicht von selbst eine gute.\n\n**Warum klingen Telegramme so abgehackt?** Bezahlt wurde nach Wörtern. Also ließ man alles weg, was entbehrlich war: „ANKOMME FREITAG 9 UHR“. Kaufleute benutzten sogar Codebücher, in denen ein einziges Wort für einen ganzen Satz stand. Auch das ist eine Art, Daten zu packen.\n\n**Was hat der Telegraf mit der Uhrzeit zu tun?** Früher hatte jede Stadt ihre eigene Ortszeit nach der Sonne. Für Fahrpläne war das ein Durcheinander. Erst der Draht konnte ein Zeitsignal in einem Augenblick über ein ganzes Land verteilen. So wurden gemeinsame Zonenzeiten möglich, in Deutschland ab 1893. Und wer die Zeit eines fernen Ortes kennt, kennt auch den Unterschied der geografischen Länge: Mit dem Telegrafen vermaß man die Kontinente neu.',
    zh: '**以前用什么？** 从 1790 年代起，法国的山丘上立着一座座塔，塔上有能活动的木臂。每座塔都照着前一座重复。这很快，但很贵，夜里和大雾天就成了瞎子。导线则不怕天气。\n\n**电报为什么恰好在 1840 年前后出现？** 它需要三项发现：**电池**（1800 年）；电流能使磁针偏转（1820 年）；**电磁铁**（1820 年代）。1833 年，高斯和韦伯就在哥廷根用导线连接了两座楼。在英国，库克和惠斯通用指针指向字母。莫尔斯和维尔只用一根导线和一套简单的编码。\n\n**为什么一根导线就够？** 电路需要去路和回路。回路由**大地**承担：两端各埋一块金属板。这样就省下了一半的铜或铁。\n\n**莫尔斯和维尔怎么想到用短信号？** 据说他们去印刷厂，数字盘里哪些字母的铅字最多。E 最多，于是它只用一个点。今天的国际电码，是在德国修订过的版本，适用于许多语言。\n\n**为什么用耳朵听，而不用眼睛看？** 最早的机器在纸条上刻出点和划。但报务员很快发现，光听咔嗒声就能明白内容。边听边写更快。\n\n**为什么不干脆在起点加大电力？** 电压加倍，距离还不到原来的 2.2 倍。电压太高会击穿绝缘，下雨时电流更多地从电线杆漏走。中继器更聪明：它只需要判断**有没有**信号，然后发出一个全新的信号。误差不会越积越大。数字技术也是这样工作的。\n\n**海底电缆为什么那么难？** 海里的电缆被导电的海水包围，每个信号都要先给它充电，信号因此变得模糊。据说 1858 年的电缆传送女王 98 个词的贺电，花了大约 16 小时。为了让信号更强，人们加上了过高的电压，这也促成了它的损坏。威廉·汤姆森，后来的开尔文勋爵，证明更粗的导体和灵敏的仪器才是更好的办法。\n\n**日常生活有什么变化？** 相隔很远的交易所，价格趋于一致；火车更安全；报社创办了通讯社。但政府和军队也利用电报，例如用来统治殖民地。消息更快，并不等于更好。\n\n**电报的句子为什么那么短？** 因为按字数收费。能省的都省掉：“周五九点到”。商人甚至使用密码本，一个词就代表一整句话。这也是一种压缩数据的办法。\n\n**电报和时间有什么关系？** 以前，每座城市都按太阳定自己的地方时，列车时刻表因此一团糟。只有导线才能在一瞬间把报时信号传遍全国。于是统一的时区才成为可能，德国从 1893 年开始实行。知道了远方的时间，也就知道了经度差：人们用电报重新测量了各大洲。',
    en: '**What existed before?** In France towers with movable wooden arms had stood on the hills since the 1790s. Every tower repeated what it saw on the one before. This was fast but expensive, and blind at night and in fog. The wire works in any weather.\n\n**Why did the telegraph come around 1840?** It needed three discoveries: the **battery** (1800), the observation that current deflects a magnetic needle (1820), and the **electromagnet** (1820s). In Göttingen Gauss and Weber connected two buildings with a wire as early as 1833. In England Cooke and Wheatstone made needles point to letters. Morse and Vail managed with a single wire and a simple code.\n\n**Why is a single wire enough?** A circuit needs a way there and a way back. The way back is taken over by the **Earth**: at both ends a metal plate is buried. This saves half of the copper or iron.\n\n**How did Morse and Vail arrive at the short signs?** They are said to have looked in a printing shop to see of which letters the most type lay in the case. The E was the most frequent, so it got a single dot. Today’s international code is a revised version from Germany. It was adapted to many languages.\n\n**Why listen instead of reading?** The first devices scratched dots and dashes into a paper strip. But the operators soon noticed that they understood the message from the clicking alone. Writing down by ear was faster.\n\n**Why not simply use much more power at the start?** Double the voltage does not even give 2.2 times the range. With a high voltage the insulation breaks down, and in the rain more and more current leaks away over the poles. The relay is cleverer: it only has to recognise **whether** a sign is coming, and then sends on a fresh one. Errors do not grow along the way. Digital technology works like this too.\n\n**Why was the undersea cable so difficult?** A cable in the sea is surrounded by conducting water. It must first be charged for every sign, and the signs become blurred. Over the cable of 1858 a greeting from the queen of 98 words is said to have taken about 16 hours. To get stronger signs a much too high voltage was applied, and that contributed to the failure. William Thomson, later Lord Kelvin, showed that thicker conductors and sensitive instruments are the better way.\n\n**What changed in everyday life?** Prices at distant exchanges became alike, trains ran more safely, newspapers founded news agencies. But governments and armies used the wire too, for example to rule colonies. A faster message is not a good one by itself.\n\n**Why do telegrams sound so clipped?** People paid by the word. So everything that could be spared was left out: "ARRIVING FRIDAY 9 AM". Merchants even used code books in which a single word stood for a whole sentence. This too is a way of packing data.\n\n**What does the telegraph have to do with the time of day?** In the past every town had its own local time by the Sun. For timetables this was a muddle. Only the wire could spread a time signal over a whole country in an instant. So common zone times became possible, in Germany from 1893. And whoever knows the time of a distant place also knows the difference in longitude: with the telegraph the continents were surveyed anew.'
  },
  formula: {
    intro: { de: 'Der Strom in der Leitung folgt dem ohmschen Gesetz:', zh: '线路中的电流遵循欧姆定律：', en: 'The current in the line follows Ohm’s law:' },
    eq: { de: 'I = U : (R_Spule + r · l)', zh: 'I = U ÷（R_线圈 + r × l）', en: 'I = U : (R_coil + r · l)' },
    read: { de: 'Der Draht wirkt wie ein Widerstand, der mit der Länge wächst.', zh: '导线就像一个随长度增大的电阻。', en: 'The wire acts like a resistance that grows with the length.' },
    symbols: [
      [{ de: 'U', zh: 'U', en: 'U' }, { de: 'Spannung der Batterie in Volt', zh: '电池电压，单位伏特', en: 'voltage of the battery in volts' }],
      [{ de: 'R_Spule', zh: 'R_线圈', en: 'R_coil' }, { de: 'Widerstand des Elektromagneten in Ohm', zh: '电磁铁的电阻，单位欧姆', en: 'resistance of the electromagnet in ohms' }],
      [
        { de: 'r · l', zh: 'r × l', en: 'r · l' },
        { de: 'Widerstand des Drahts: Ohm je km mal Länge in km', zh: '导线的电阻：每千米欧姆数乘以千米数', en: 'resistance of the wire: ohms per km times length in km' }
      ]
    ],
    example: {
      de: 'Wie lang darf die Leitung sein, damit noch 20 mA = 0,02 A fließen?\n\n1. Erlaubter Gesamtwiderstand: 40 : 0,02 = 2000 Ω\n\n2. Davon hat die Spule 200 Ω, für den Draht bleiben 1800 Ω.\n\n3. Länge: 1800 : 10 = 180 km',
      zh: '要让 20 mA = 0.02 A 的电流流过，线路最长多少？\n\n1. 允许的总电阻：40 ÷ 0.02 = 2000 Ω\n\n2. 其中线圈占 200 Ω，留给导线 1800 Ω。\n\n3. 长度：1800 ÷ 10 = 180 km',
      en: 'How long may the line be so that 20 mA = 0.02 A still flow?\n\n1. Allowed total resistance: 40 : 0.02 = 2000 Ω\n\n2. Of this the coil has 200 Ω, leaving 1800 Ω for the wire.\n\n3. Length: 1800 : 10 = 180 km'
    },
    deeper: {
      de: 'Mit 80 V wären 4000 Ω erlaubt, also 3800 Ω Draht oder 380 km. Das ist etwas mehr als das Doppelte, weil die Spule nur einmal zählt. Und wie schnell ist der Code? Als Maß gilt das Wort PARIS mit der Pause danach: genau 50 Takte. Wer 20 solche Wörter in der Minute sendet, braucht für einen Takt 60 : 1000 = 0,06 s.',
      zh: '用 80 V，允许 4000 Ω，导线可以有 3800 Ω，也就是 380 km。比两倍略多，因为线圈只算一次。编码有多快？标准是单词 PARIS 加上后面的停顿：正好 50 拍。每分钟发 20 个这样的词，一拍就是 60 ÷ 1000 = 0.06 s。',
      en: 'With 80 V 4000 Ω would be allowed, so 3800 Ω of wire or 380 km. That is a little more than double, because the coil counts only once. And how fast is the code? The measure is the word PARIS with the pause after it: exactly 50 units. Whoever sends 20 such words a minute needs 60 : 1000 = 0.06 s for one unit.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Der Strom ist am Anfang der Leitung stärker als am Ende.“',
        zh: '“电流在线路起点比末端强。”',
        en: '"The current is stronger at the start of the line than at the end."'
      },
      fix: {
        de: 'In einem einfachen, gut isolierten Stromkreis ist er überall gleich. Eine längere Leitung schwächt ihn überall.',
        zh: '在绝缘良好的简单电路中，处处相等。线路变长，是让整条线路的电流都变弱。',
        en: 'In a simple, well insulated circuit it is the same everywhere. A longer line weakens it everywhere.'
      }
    },
    {
      claim: { de: '„Das Relais macht den ankommenden Strom stärker.“', zh: '“中继器把传来的电流变强。”', en: '"The relay makes the arriving current stronger."' },
      fix: { de: 'Es schaltet einen zweiten Stromkreis mit eigener Batterie.', zh: '它接通的是另一条带自己电池的电路。', en: 'It switches a second circuit with a battery of its own.' }
    },
    {
      claim: { de: '„Morse hat den Telegrafen allein erfunden.“', zh: '“电报是莫尔斯一个人发明的。”', en: '"Morse invented the telegraph alone."' },
      fix: {
        de: 'Viele arbeiteten daran, auch gleichzeitig. Morse und Vail fanden ein besonders einfaches und billiges System.',
        zh: '许多人都在研究，有些还是同时进行的。莫尔斯和维尔找到了特别简单、便宜的方案。',
        en: 'Many people worked on it, some at the same time. Morse and Vail found an especially simple and cheap system.'
      }
    }
  ],
  life: {
    de: '**SOS.** Drei kurz, drei lang, drei kurz. Das Zeichen wurde gewählt, weil es unverwechselbar ist, nicht als Abkürzung.\n\n**Repeater.** Im Glasfaserkabel am Meeresgrund frischen Verstärker das Licht etwa alle 50 bis 100 km auf. Die Idee ist dieselbe wie beim Relais.\n\n**Baue es.** Batterie, Taster, Lämpchen und zwei Drähte genügen für einen Telegrafen zwischen zwei Zimmern.',
    zh: '**SOS。** 三短、三长、三短。选它是因为绝不会听错，而不是因为它是什么缩写。\n\n**中继放大。** 海底光缆里，大约每 50 到 100 km 就有放大器让光恢复强度。想法和中继器一样。\n\n**自己做。** 电池、按钮、小灯泡和两根导线，就能在两个房间之间发电报。',
    en: '**SOS.** Three short, three long, three short. The sign was chosen because it cannot be mistaken, not as an abbreviation.\n\n**Repeaters.** In the glass-fibre cable on the sea floor amplifiers refresh the light about every 50 to 100 km. The idea is the same as with the relay.\n\n**Build it.** A battery, a push button, a small lamp and two wires are enough for a telegraph between two rooms.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Leitung hat mit Spule 1000 Ω, die Batterie 30 V. Welcher Strom fließt?',
        zh: '线路连同线圈共 1000 Ω，电池 30 V。电流是多少？',
        en: 'A line including the coil has 1000 Ω, the battery 30 V. Which current flows?'
      },
      options: [{ de: '30 mA', zh: '30 mA', en: '30 mA' }, { de: '33 mA', zh: '33 mA', en: '33 mA' }, { de: '3 mA', zh: '3 mA', en: '3 mA' }],
      answer: 0,
      explain: { de: '30 : 1000 = 0,03 A', zh: '30 ÷ 1000 = 0.03 A', en: '30 : 1000 = 0.03 A' }
    },
    {
      q: { de: 'Warum genügte beim Telegrafen ein einziger Draht?', zh: '电报为什么只用一根导线就够？', en: 'Why was a single wire enough for the telegraph?' },
      options: [
        { de: 'Weil kein Stromkreis nötig ist.', zh: '因为不需要闭合电路。', en: 'Because no circuit is needed.' },
        { de: 'Weil der Strom durch die Luft zurückkommt.', zh: '因为电流从空气中返回。', en: 'Because the current returns through the air.' },
        { de: 'Weil die Erde den Rückweg bildet.', zh: '因为大地充当了回路。', en: 'Because the Earth forms the way back.' }
      ],
      answer: 2,
      explain: { de: 'An beiden Enden lag eine Metallplatte im Boden.', zh: '两端各有一块金属板埋在地里。', en: 'At both ends a metal plate lay in the ground.' }
    },
    {
      q: {
        de: 'Was ist der Vorteil eines Relais gegenüber einer stärkeren Batterie?',
        zh: '与加强电池相比，中继器的优点是什么？',
        en: 'What is the advantage of a relay over a stronger battery?'
      },
      options: [
        { de: 'Es macht den Draht kürzer.', zh: '它让导线变短。', en: 'It makes the wire shorter.' },
        {
          de: 'Es sendet jedes Zeichen frisch weiter, auch über beliebig viele Abschnitte.',
          zh: '它把每个信号重新发出，多少段都可以。',
          en: 'It sends every sign on afresh, over any number of sections.'
        },
        { de: 'Es braucht keine Energie.', zh: '它不需要能量。', en: 'It needs no energy.' }
      ],
      answer: 1,
      explain: { de: 'Die Störungen addieren sich nicht.', zh: '干扰不会累加。', en: 'The disturbances do not add up.' }
    }
  ],
  ledger: [
    { v: 33.3, calc: () => 40 / 1200 * 1000, note: '' },
    { v: 20, calc: () => 40 / 2000 * 1000, note: '' },
    { v: 18.2, calc: () => 40 / 2200 * 1000, note: '' },
    { v: 6.5, calc: () => 40 / 6200 * 1000, note: '' },
    { v: 23.5, calc: () => 40 / 1700 * 1000, note: '' },
    { v: 150, calc: () => 600 / 4, note: '' },
    { v: 2000, calc: () => 40 / 0.02, note: '' },
    { v: 180, calc: () => 1800 / 10, note: '' },
    { v: 4000, calc: () => 80 / 0.02, note: '' },
    { v: 380, calc: () => 3800 / 10, note: '' },
    { v: 0.06, calc: () => 60 / (20 * 50), note: '' },
    { v: 30, calc: () => 30 / 1000 * 1000, note: '' }
  ]
});
