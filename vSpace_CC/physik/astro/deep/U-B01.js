/* U-B01 · Wissen: Tag, Nacht und Zeitzonen / 昼夜与时区 / Day, night and time zones */
Lab.deep({
  id: 'U-B01',
  lead: {
    de: 'Die Erde dreht sich in 24 Stunden einmal um sich selbst, also um **15° pro Stunde**. Deshalb geht die Sonne weiter im Osten früher auf: Aus dem Längengrad eines Ortes folgt seine Sonnenzeit. Und weil man nicht für jeden Ort eine eigene Uhrzeit haben will, gibt es [[zeitzone|Zeitzonen]].',
    zh: '地球每 24 小时绕自己转一圈，也就是**每小时转 15°**。所以越往东，太阳升起得越早：从一个地方的经度就能算出它的太阳时。而人们不想让每个地方都有自己的时间，于是有了[[zeitzone|时区]]。',
    en: 'The Earth turns once about itself in 24 hours, that is **15° per hour**. So the further east you are, the earlier the Sun rises: the longitude of a place gives its solar time. And since nobody wants a separate clock time for every place, there are [[zeitzone|time zones]].'
  },
  seen: {
    de: `Die Simulation zeigt die Erde zur Tagundnachtgleiche. Dann ist überall 12 Stunden Tag: Ein Ort hat Tag, wenn seine Sonnenzeit zwischen 6:00 und 18:00 liegt. Der Regler „Weltzeit (UTC)“ dreht die Erde, vier Städte sind markiert, und unter dem Bild steht für jede ihre Sonnenzeit (Ortszeit nach dem Sonnenstand, keine Zonenzeit). So sah es bei zwei Einstellungen aus:

<table><tr><th>UTC</th><th>Berlin</th><th>Peking</th><th>New York</th><th>Sydney</th></tr><tr><td>06:00</td><td>06:54 Tag</td><td>13:46 Tag</td><td>01:04 Nacht</td><td>16:05 Tag</td></tr><tr><td>12:00</td><td>12:54 Tag</td><td>19:46 Nacht</td><td>07:04 Tag</td><td>22:05 Nacht</td></tr></table>

Bei **12:00 UTC** war es in Peking schon dunkel (19:46), denn Peking liegt 116,4° östlich von Greenwich: 116,4° / 15° ≈ 7 h 46 min, die Sonne stand dort schon vor fast 8 Stunden am höchsten.

Für Berlin **und** Peking zugleich Tag fandest du bei ganzen Stunden nur 6 bis 10 Uhr UTC. Für Berlin und Sydney gab es nur 6 und 7 Uhr UTC. Um 17:00 UTC erreichte die Sonne in New York fast ihren höchsten Stand: 12:04 Uhr.`,
    zh: `模拟显示春分时的地球。这时各处都有 12 小时白昼：一个地方的太阳时在 6:00 到 18:00 之间，就是白天。“世界时（UTC）”滑块让地球转动，图上标出四座城市，图下列出每座城市的太阳时（按太阳位置的地方时，不是时区时间）。两个设置下的情况如下：

<table><tr><th>UTC</th><th>柏林</th><th>北京</th><th>纽约</th><th>悉尼</th></tr><tr><td>06:00</td><td>06:54 白天</td><td>13:46 白天</td><td>01:04 黑夜</td><td>16:05 白天</td></tr><tr><td>12:00</td><td>12:54 白天</td><td>19:46 黑夜</td><td>07:04 白天</td><td>22:05 黑夜</td></tr></table>

在 **12:00 UTC** 时，北京已经天黑（19:46），因为北京在格林尼治以东 116.4°：116.4° / 15° ≈ 7 小时 46 分，那里的太阳差不多 8 小时前就到过最高点。

柏林**和**北京同时是白天，取整点时你只在 UTC 6 时到 10 时找到。柏林和悉尼则只有 UTC 6 时和 7 时。17:00 UTC 时纽约的太阳几乎在最高点：12:04。`,
    en: `The simulation shows the Earth at an equinox. Then it is day for 12 hours everywhere: a place has day when its solar time is between 6:00 and 18:00. The slider "Universal time (UTC)" turns the Earth, four cities are marked, and below the picture each one's solar time (local time by the Sun's position, not zone time) is listed. Here is how it looked for two settings:

<table><tr><th>UTC</th><th>Berlin</th><th>Beijing</th><th>New York</th><th>Sydney</th></tr><tr><td>06:00</td><td>06:54 day</td><td>13:46 day</td><td>01:04 night</td><td>16:05 day</td></tr><tr><td>12:00</td><td>12:54 day</td><td>19:46 night</td><td>07:04 day</td><td>22:05 night</td></tr></table>

At **12:00 UTC** it was already dark in Beijing (19:46), because Beijing lies 116.4° east of Greenwich: 116.4° / 15° ≈ 7 h 46 min, so the Sun there was highest almost 8 hours ago.

For day in Berlin **and** Beijing at once you only found, at whole hours, 6 to 10 UTC. For Berlin and Sydney only 6 and 7 UTC. At 17:00 UTC the Sun in New York was almost at its highest: 12:04.`
  },
  why: {
    de: `Stell dir vor, du stehst auf einem Karussell, das sich gleichmäßig dreht, und eine Lampe leuchtet von der Seite. Jeder Platz am Rand kommt nacheinander ins Licht und wieder in den Schatten. Genauso trägt die Drehung der Erde jeden Ort einmal am Tag in die Sonne hinein und wieder heraus. Die Erde dreht sich nach **Osten**; darum kommt ein Ort im Osten früher ins Licht als einer im Westen.

Eine volle Drehung sind 360°, sie dauert 24 Stunden. Pro Stunde sind das 360° / 24 = 15°. Ein Ort, der 30° weiter östlich liegt, hat die Sonne also 30° / 15° = 2 Stunden früher am höchsten.

Als Bezugspunkt dient der Nullmeridian durch Greenwich. Dort gilt die Weltzeit UTC. Für einen anderen Ort kommt die Zeit für seinen Längengrad dazu, wenn er östlich liegt, und sie wird abgezogen, wenn er westlich liegt. New York (74° W) liegt westlich von Greenwich: 74° / 15° ≈ 4,9 Stunden. Für 1° sind das 4 Minuten.

Würde jeder Ort nach seiner eigenen Sonne leben, hätten schon Nachbarstädte verschiedene Uhrzeiten. Eine **Zeitzone** fasst darum einen Streifen von etwa 15° Breite zusammen, also eine Stunde: Alle Uhren darin zeigen dasselbe. Die Zonenzeit ist also nicht die Sonnenzeit: Die Mitteleuropäische Zeit MEZ = UTC + 1 h entspricht der Sonnenzeit bei 15° O. In Berlin (13,4° O) ist es um 12:00 MEZ erst 11:54 Sonnenzeit (1,6° · 4 min ≈ 6 min Unterschied). Die Zonen folgen oft Staatsgrenzen, nicht genau den Längengraden.`,
    zh: `想象你站在一个匀速转动的旋转木马上，旁边有一盏灯照过来。边缘上的每个位置依次进入光里，又回到阴影中。同样，地球的自转每天把每个地方带进阳光里一次，又带出来。地球向**东**转，所以东边的地方比西边的地方先进入光里。

转一整圈是 360°，用时 24 小时。每小时就是 360° / 24 = 15°。一个地方如果再往东 30°，那里的太阳就早 30° / 15° = 2 小时到达最高点。

参考点是经过格林尼治的本初子午线，那里用世界时 UTC。对其他地方：在东边就加上经度对应的时间，在西边就减去。纽约（西经 74°）在格林尼治以西：74° / 15° ≈ 4.9 小时。每 1° 对应 4 分钟。

如果每个地方都按自己的太阳生活，连相邻城市的时间都会不同。所以一个**时区**把宽约 15° 的一条带合在一起，也就是一小时：区内所有钟表显示同一时间。区时因此不等于太阳时：中欧时间 MEZ = UTC + 1 小时，相当于东经 15° 的太阳时。柏林（东经 13.4°）在 12:00 MEZ 时，太阳时才 11:54（1.6° · 4 分钟 ≈ 6 分钟的差）。时区常常沿着国界划分，并不严格沿经线。`,
    en: `Imagine standing on a merry-go-round that turns steadily, with a lamp shining from the side. Every seat at the edge comes into the light one after another and then back into the shadow. In the same way the Earth's rotation carries every place into the sunlight once a day and out again. The Earth turns **eastwards**, so a place in the east comes into the light earlier than one in the west.

One full turn is 360° and takes 24 hours. Per hour that is 360° / 24 = 15°. A place 30° further east has the Sun at its highest 30° / 15° = 2 hours earlier.

The reference is the prime meridian through Greenwich, where universal time UTC applies. For another place, the time of its longitude is added if it lies east and subtracted if it lies west. New York (74° W) lies west of Greenwich: 74° / 15° ≈ 4.9 hours. For 1° that is 4 minutes.

If every place lived by its own Sun, even neighbouring towns would have different clock times. A **time zone** therefore bundles a strip about 15° wide, i.e. one hour: all clocks in it show the same. So zone time is not solar time: Central European Time CET = UTC + 1 h equals the solar time at 15° E. In Berlin (13.4° E) it is only 11:54 solar time at 12:00 CET (1.6° · 4 min ≈ 6 min difference). Zones often follow national borders rather than exact lines of longitude.`
  },
  formula: {
    intro: {
      de: 'Aus der Drehung von 15° pro Stunde folgt, wie man die Sonnenzeit eines Ortes aus der Weltzeit berechnet. Der Längengrad λ ist östlich positiv, westlich negativ.',
      zh: '由每小时转 15° 可以算出：怎样从世界时得到一个地方的太阳时。经度 λ 东经为正，西经为负。',
      en: 'From the turning of 15° per hour follows how to get the solar time of a place from universal time. The longitude λ is positive in the east, negative in the west.'
    },
    eq: 't = UTC + λ / 15°',
    read: {
      de: 'Sonnenzeit gleich Weltzeit plus Längengrad geteilt durch 15 Grad pro Stunde.',
      zh: '太阳时等于世界时加上经度除以每小时 15°。',
      en: 'solar time equals universal time plus longitude divided by 15 degrees per hour.'
    },
    symbols: [
      ['t', { de: 'Ortszeit nach dem Sonnenstand in Stunden (h); 12:00 Uhr = Sonne am höchsten', zh: '按太阳位置的地方时，单位小时（h）；12:00 = 太阳最高', en: 'local solar time in hours (h); 12:00 = Sun highest' }],
      ['UTC', { de: 'Weltzeit am Nullmeridian in Stunden (h)', zh: '本初子午线上的世界时，单位小时（h）', en: 'universal time at the prime meridian in hours (h)' }],
      ['λ', { de: 'geografische Länge in Grad (°): Ost +, West −', zh: '地理经度，单位度（°）：东 +，西 −', en: 'geographic longitude in degrees (°): east +, west −' }]
    ],
    example: {
      de: `Peking, λ = 116,4°, bei 12:00 UTC: 116,4° / 15° ≈ 7,76 h = 7 h 46 min. Also t = 12:00 + 7:46 = **19:46** – schon nach Sonnenuntergang (18:00 Sonnenzeit).

New York, λ = −74°, bei 17:00 UTC: 74° / 15° ≈ 4,93 h = 4 h 56 min. Also t = 17:00 − 4:56 = **12:04**.`,
      zh: `北京，λ = 116.4°，12:00 UTC：116.4° / 15° ≈ 7.76 h = 7 小时 46 分。所以 t = 12:00 + 7:46 = **19:46**——已经过了日落（太阳时 18:00）。

纽约，λ = −74°，17:00 UTC：74° / 15° ≈ 4.93 h = 4 小时 56 分。所以 t = 17:00 − 4:56 = **12:04**。`,
      en: `Beijing, λ = 116.4°, at 12:00 UTC: 116.4° / 15° ≈ 7.76 h = 7 h 46 min. So t = 12:00 + 7:46 = **19:46** – already after sunset (18:00 solar time).

New York, λ = −74°, at 17:00 UTC: 74° / 15° ≈ 4.93 h = 4 h 56 min. So t = 17:00 − 4:56 = **12:04**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Es ist auf der ganzen Erde gleichzeitig Tag.“', zh: '“整个地球上同时是白天。”', en: '"It is day on the whole Earth at the same time."' },
      fix: {
        de: 'Immer nur die der Sonne zugewandte Hälfte hat Tag. Zur Tagundnachtgleiche sind das genau die Orte mit Sonnenzeit zwischen 6:00 und 18:00 Uhr.',
        zh: '任何时候只有朝向太阳的那一半是白天。春分或秋分时，就是太阳时在 6:00 到 18:00 之间的那些地方。',
        en: 'Only the half facing the Sun has day. At an equinox these are exactly the places with solar time between 6:00 and 18:00.'
      }
    },
    {
      claim: { de: '„Die Sonne geht im Westen auf, wenn man nach Westen reist.“', zh: '“往西走，太阳就从西边升起。”', en: '"The Sun rises in the west if you travel west."' },
      fix: {
        de: 'Die Sonne geht immer im Osten auf, weil sich die Erde nach Osten dreht. Reist man nach Westen, geht sie nur später auf.',
        zh: '太阳总是从东边升起，因为地球向东转。往西走，太阳只是升起得更晚。',
        en: 'The Sun always rises in the east, because the Earth turns eastwards. If you travel west, it just rises later.'
      }
    },
    {
      claim: { de: '„Mit dem Längengrad wechselt man alle 15° die Zeitzone – genau.“', zh: '“经度每变 15° 就恰好换一个时区。”', en: '"The time zone changes exactly every 15° of longitude."' },
      fix: {
        de: 'Das ist nur die Faustregel für die Sonnenzeit. Wirkliche Zonen folgen oft Ländergrenzen: China ist fast 5 Zonen breit und hat doch nur UTC + 8 h.',
        zh: '这只是太阳时的经验规则。实际的时区常常沿国界划分：中国跨越将近 5 个时区，却只用 UTC + 8 小时。',
        en: 'That is only the rule of thumb for solar time. Real zones often follow borders: China is almost 5 zones wide and still uses just UTC + 8 h.'
      }
    }
  ],
  life: {
    de: `**Videoanrufe:** Wer mit Peking telefoniert, muss das Zeitfenster kennen. Gemeinsames Tageslicht gibt es nach deiner Messung nur, wenn es in Berlin Vormittag und in Peking Nachmittag ist (Sonnenzeit, Tagundnachtgleiche). Auf den Uhren stehen dann Zonenzeiten, die um einige Minuten abweichen.

**Flugreisen:** Ein Flug nach Westen „gewinnt“ Stunden, einer nach Osten verliert sie. Wer schnell durch viele Zonen fliegt, hat den Jetlag, weil die innere Uhr noch zur alten Sonnenzeit gehört.

**Fahrpläne:** Ohne Zonenzeit hätte jeder Bahnhof seine eigene Uhrzeit. Genau das war der Anlass, im 19. Jahrhundert einheitliche Zeiten einzuführen.

Im nächsten Experiment fragst du, wie hoch die Sonne am Himmel steht und wie lang Schatten sind: Sonnenhöhe und Schattenlänge.`,
    zh: `**视频通话：** 和北京通话，必须知道合适的时间段。按你的测量，只有柏林是上午、北京是下午时，两地才同时有日光（太阳时，春分或秋分）。钟表上显示的是时区时间，与太阳时相差几分钟。

**飞行旅行：** 向西飞“赚”几个小时，向东飞则损失几个小时。快速穿过许多时区的人会有时差，因为体内的生物钟还属于原来的太阳时。

**时刻表：** 没有区时的话，每个车站都有自己的时间。正是这一点，在 19 世纪促成了统一时间的引入。

下一个实验你要研究太阳在天空中有多高、影子有多长：太阳高度与影子长度。`,
    en: `**Video calls:** anyone phoning Beijing must know the time window. By your measurement, both cities have daylight only when it is morning in Berlin and afternoon in Beijing (solar time, equinox). The clocks then show zone times, which differ by a few minutes.

**Flights:** a flight west "gains" hours, one east loses them. Someone flying fast through many zones gets jet lag, because the body clock still belongs to the old solar time.

**Timetables:** without zone time every station would have its own clock time. That was exactly the reason to introduce common times in the 19th century.

In the next experiment you ask how high the Sun stands in the sky and how long shadows are: Sun elevation and shadow length.`
  },
  quiz: [
    {
      q: { de: 'Ein Ort liegt 45° östlich von Greenwich (Tagundnachtgleiche). Welche Sonnenzeit hat er um 12:00 UTC?', zh: '某地位于格林尼治以东 45°（春分或秋分）。12:00 UTC 时它的太阳时是多少？', en: 'A place lies 45° east of Greenwich (equinox). What is its solar time at 12:00 UTC?' },
      options: [
        { de: '15:00', zh: '15:00', en: '15:00' },
        { de: '09:00', zh: '09:00', en: '09:00' },
        { de: '12:45', zh: '12:45', en: '12:45' },
        { de: '12:03', zh: '12:03', en: '12:03' }
      ],
      answer: 0,
      explain: { de: '45° / 15° pro Stunde = 3 h, östlich wird addiert: 12:00 + 3 h = 15:00. Bei 09:00 hätte man abgezogen.', zh: '45° ÷ 每小时 15° = 3 小时，东边要加：12:00 + 3 小时 = 15:00。09:00 是误把它当成了西边。', en: '45° / 15° per hour = 3 h, east is added: 12:00 + 3 h = 15:00. 09:00 would come from subtracting.' }
    },
    {
      q: { de: 'Es ist 14:00 UTC. Welche Sonnenzeit hat New York (74° W), Tagundnachtgleiche?', zh: '现在是 14:00 UTC。纽约（西经 74°，春分或秋分）的太阳时是多少？', en: 'It is 14:00 UTC. What is the solar time in New York (74° W, equinox)?' },
      options: [
        { de: 'etwa 09:04', zh: '约 09:04', en: 'about 09:04' },
        { de: 'etwa 18:56', zh: '约 18:56', en: 'about 18:56' },
        { de: '14:00', zh: '14:00', en: '14:00' },
        { de: 'etwa 04:56', zh: '约 04:56', en: 'about 04:56' }
      ],
      answer: 0,
      explain: { de: '74° / 15° ≈ 4 h 56 min. Westlich wird abgezogen: 14:00 − 4:56 = 9:04. Das ist Vormittag, also Tag.', zh: '74° / 15° ≈ 4 小时 56 分。西边要减：14:00 − 4:56 = 9:04。这是上午，所以是白天。', en: '74° / 15° ≈ 4 h 56 min. West is subtracted: 14:00 − 4:56 = 9:04. That is morning, so day.' }
    },
    {
      q: { de: 'Warum gibt es für Berlin und Sydney nur etwa 3 Stunden gemeinsamen Tag (Tagundnachtgleiche)?', zh: '为什么柏林和悉尼（春分或秋分）只有大约 3 小时共同的白天？', en: 'Why do Berlin and Sydney share only about 3 hours of daylight (equinox)?' },
      options: [
        { de: 'Der Längenunterschied beträgt 138°, das sind über 9 Stunden; zwei Tage von je 12 Stunden überlappen dann nur kurz.', zh: '经度差为 138°，相当于 9 小时多；两个各 12 小时的白昼因此只重叠很短。', en: 'The difference in longitude is 138°, over 9 hours; two days of 12 hours each then overlap only briefly.' },
        { de: 'In Sydney ist der Tag zur Tagundnachtgleiche nur 3 Stunden lang.', zh: '悉尼在春分或秋分时白昼只有 3 小时。', en: 'In Sydney the day at an equinox is only 3 hours long.' },
        { de: 'Sydney liegt auf der Südhalbkugel, dort ist die Zeit umgekehrt.', zh: '悉尼在南半球，那里的时间是反过来的。', en: 'Sydney lies in the southern hemisphere, where time runs the other way.' }
      ],
      answer: 0,
      explain: { de: '12 − 9,2 ≈ 2,8 h. Zur Tagundnachtgleiche dauert der Tag überall 12 Stunden, auch in Sydney; die Zeit läuft auf der Südhalbkugel nicht anders.', zh: '12 − 9.2 ≈ 2.8 小时。春分或秋分时各处白昼都是 12 小时，悉尼也是；南半球的时间并没有不同。', en: '12 − 9.2 ≈ 2.8 h. At an equinox the day lasts 12 hours everywhere, in Sydney too; time does not run differently in the southern hemisphere.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 360 / 24, note: 'degrees per hour' },
    { v: 7.76, calc: () => 116.4 / 15, note: 'Beijing longitude time in h' },
    { v: 116.4, calc: () => 116.4, note: 'Beijing longitude' },
    { v: 19.76, calc: () => 12 + 116.4 / 15, note: 'solar time Beijing at 12 UTC (19:46)' },
    { v: 4.93, calc: () => 74 / 15, note: 'New York longitude time in h' },
    { v: 4.9, calc: () => 74 / 15, approx: true, note: 'New York longitude time in h (rounded)' },
    { v: 12.07, calc: () => 17 - 74 / 15, approx: true, note: 'solar time NY at 17 UTC (12:04)' },
    { v: 9.07, calc: () => 14 - 74 / 15, approx: true, note: 'solar time NY at 14 UTC (9:04)' },
    { v: 2, calc: () => 30 / 15, note: '30° in hours' },
    { v: 3, calc: () => 45 / 15, note: '45° in hours' },
    { v: 138, calc: () => 151.2 - 13.4 - 0.2, approx: true, note: 'Sydney minus Berlin longitude difference' },
    { v: 9.2, calc: () => 138 / 15, note: '138° in hours' },
    { v: 2.8, calc: () => 12 - (151.2 - 13.4) / 15, approx: true, note: 'common daylight Berlin/Sydney: 12 h day minus offset' },
    { v: 4, calc: () => 60 / 15, note: 'minutes per degree' },
    { v: 11.9, calc: () => 11 + 13.4 / 15, approx: true, note: 'Berlin solar time at 12:00 CET = 11 UTC (11:54)' },
    { v: 6, calc: () => (15 - 13.4) * 4, approx: true, note: 'Berlin solar time behind CET, minutes' },
    { v: 1.6, calc: () => 15 - 13.4, approx: true, note: 'degrees Berlin west of 15° E' }
  ]
});
