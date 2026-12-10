/* U-B01 · Tag, Nacht und Zeitzonen / 昼夜与时区 / Day, night and time zones */
Lab.lesson({
  id: 'U-B01',
  requires: [{ src: 'sims/astro3d.js', module: true }],
  sim: () => Sims.astro3d({ mode: 'day', utc: 12 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'day', utc: 12, locked: ['utc'] },
      text: {
        de: 'Die Erde dreht sich in 24 Stunden einmal um ihre Achse, von West nach Ost. Die Hälfte, die gerade zur Sonne zeigt, hat Tag, die andere Hälfte Nacht. Die Grenze dazwischen wandert so über die Erde.\n\nWir betrachten die Erde zur **Tagundnachtgleiche** (um den 21. März oder 23. September): Dann ist es überall auf der Erde 12 Stunden hell. Die Sonne geht um 6 Uhr Ortszeit auf und um 18 Uhr unter.\n\nDie Weltzeit **UTC** ist die Uhrzeit am Nullmeridian durch Greenwich (London).',
        zh: '地球每 24 小时绕自己的轴自西向东转一圈。朝向太阳的那一半是白天，另一半是黑夜。昼夜分界线就这样在地球上移动。\n\n我们观察**春分或秋分**（3月21日或9月23日前后）时的地球：这时地球上各处都有 12 小时白昼。太阳在当地时间 6 时升起，18 时落下。\n\n世界时 **UTC** 是经过格林尼治（伦敦）的本初子午线上的时间。',
        en: 'The Earth turns once about its axis in 24 hours, from west to east. The half facing the Sun has day, the other half night. The boundary between them moves across the Earth.\n\nWe look at the Earth at an **equinox** (around 21 March or 23 September): then it is light for 12 hours everywhere on Earth. The Sun rises at 6:00 and sets at 18:00 local time.\n\nUniversal time **UTC** is the time at the prime meridian through Greenwich (London).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'day', utc: 0, hide: true, locked: ['utc'] },
      text: {
        de: 'Pro Stunde dreht sich die Erde um 360° / 24 = 15°. Peking liegt 116° östlich von Greenwich, also ist dort die Sonne etwa 7 Stunden 46 Minuten früher am höchsten. Ist es um **12:00 UTC** in Peking Tag oder Nacht (Tagundnachtgleiche)?',
        zh: '地球每小时转过 360° / 24 = 15°。北京位于格林尼治以东 116°，所以那里的太阳大约早 7 小时 46 分到达最高点。在 **12:00 UTC** 时，北京是白天还是黑夜（春分或秋分）？',
        en: 'The Earth turns by 360° / 24 = 15° per hour. Beijing lies 116° east of Greenwich, so the Sun is highest there about 7 hours 46 minutes earlier. Is it day or night in Beijing at **12:00 UTC** (equinox)?'
      },
      options: [
        { de: 'Nacht', zh: '黑夜', en: 'Night' },
        { de: 'Tag', zh: '白天', en: 'Day' },
        { de: 'Genau Sonnenaufgang', zh: '正好日出', en: 'Exactly sunrise' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'day', utc: 0, reset: true },
      text: {
        de: 'Überprüfe: Stelle 12:00 UTC ein.',
        zh: '检验一下：调到 12:00 UTC。',
        en: 'Check: set 12:00 UTC.'
      },
      goal: s => s.seen.includes('utc:12'),
      done: {
        de: 'In Peking ist es nach dem Sonnenstand 19:46 Uhr, also schon dunkel. Die Ortszeit nach dem Sonnenstand ist UTC + Längengrad / 15°: Je weiter östlich ein Ort liegt, desto früher geht dort die Sonne auf.',
        zh: '按太阳位置，北京此时是 19:46，已经天黑了。按太阳位置的地方时 = UTC + 经度 / 15°：一个地方越靠东，那里的太阳升起得越早。',
        en: 'By the Sun, it is 19:46 in Beijing, already dark. Local solar time is UTC + longitude / 15°: the further east a place lies, the earlier the Sun rises there.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'day', utc: 12, locked: ['utc'] },
      text: {
        de: 'Würde jeder Ort seine eigene Sonnenzeit benutzen, ginge die Uhr in Köln (7° O) eine halbe Stunde hinter der in Görlitz (15° O). Darum gibt es **[[zeitzone|Zeitzonen]]**: Alle Orte einer Zone stellen dieselbe Uhrzeit ein. Eine Zone ist ungefähr 15° breit, also eine Stunde.\n\nDeutschland benutzt im Winter die Mitteleuropäische Zeit MEZ = UTC + 1 h (Sonnenzeit von 15° O). China hat für das ganze Land eine einzige Zone, UTC + 8 h, obwohl es fast 5 Zonen breit ist: Im Westen Chinas geht die Sonne darum erst sehr spät auf.\n\nDie Uhrzeiten in dieser Simulation sind Sonnenzeiten, keine Zonenzeiten.',
        zh: '如果每个地方都用自己的太阳时，科隆（东经 7°）的钟就会比格尔利茨（东经 15°）慢半小时。所以有了**[[zeitzone|时区]]**：同一时区内的所有地方使用相同的时间。一个时区大约 15° 宽，也就是一小时。\n\n德国冬季使用中欧时间 MEZ = UTC + 1 小时（东经 15° 的太阳时）。中国全国只用一个时区 UTC + 8 小时，尽管国土横跨将近 5 个时区：所以在中国西部，太阳升起得很晚。\n\n本模拟中的时间都是太阳时，不是时区时间。',
        en: 'If every place used its own solar time, clocks in Cologne (7° E) would run half an hour behind those in Goerlitz (15° E) on the Polish border. That is why there are **[[zeitzone|time zones]]**: all places in a zone set the same time. A zone is about 15° wide, i.e. one hour.\n\nIn winter Germany uses Central European Time CET = UTC + 1 h (solar time of 15° E). China uses one single zone for the whole country, UTC + 8 h, although it is almost 5 zones wide: in western China the Sun therefore rises very late.\n\nThe times in this simulation are solar times, not zone times.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'day', utc: 0, reset: true },
      text: {
        de: 'Finde eine Weltzeit, zu der es in Berlin **und** in Peking gleichzeitig Tag ist.',
        zh: '找出一个世界时，使柏林**和**北京同时都是白天。',
        en: 'Find a universal time at which it is day in Berlin **and** in Beijing at the same time.'
      },
      goal: s => s.seen.some(x => /^dn:11/.test(x)),
      done: {
        de: 'Das klappt nur morgens nach Weltzeit, etwa von 6 bis 10 Uhr UTC: Dann ist in Berlin Vormittag und in Peking Nachmittag. Ein Videoanruf zwischen Schulklassen in beiden Städten müsste in diesen Stunden stattfinden.',
        zh: '只有在世界时上午，大约 UTC 6 时到 10 时才行：这时柏林是上午，北京是下午。两座城市的班级之间如果要视频通话，就得安排在这几个小时里。',
        en: 'This only works in the morning by universal time, from about 6 to 10 UTC: then it is morning in Berlin and afternoon in Beijing. A video call between classes in both cities would have to happen in these hours.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'day', utc: 0, hide: true, locked: ['utc'] },
      text: {
        de: 'Sydney liegt 151° östlich von Greenwich, Berlin 13° östlich. Gibt es eine Zeit, zu der es in beiden Städten Tag ist (Tagundnachtgleiche)?',
        zh: '悉尼位于格林尼治以东 151°，柏林位于以东 13°。有没有一个时刻，两座城市都是白天（春分或秋分）？',
        en: 'Sydney lies 151° east of Greenwich, Berlin 13° east. Is there a time at which it is day in both cities (equinox)?'
      },
      options: [
        { de: 'Ja, aber nur knapp 3 Stunden lang.', zh: '有，但只有将近 3 小时。', en: 'Yes, but only for just under 3 hours.' },
        { de: 'Nein, nie.', zh: '没有，从来没有。', en: 'No, never.' },
        { de: 'Ja, etwa 9 Stunden lang.', zh: '有，大约 9 小时。', en: 'Yes, for about 9 hours.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'day', utc: 12, reset: true },
      text: {
        de: 'Überprüfe: Finde eine Weltzeit, zu der es in Berlin und in Sydney Tag ist.',
        zh: '检验一下：找出一个世界时，使柏林和悉尼都是白天。',
        en: 'Check: find a universal time at which it is day in Berlin and in Sydney.'
      },
      goal: s => s.seen.some(x => /^dn:1..1$/.test(x)),
      done: {
        de: 'Um 6 und 7 Uhr UTC: Berlin hat gerade Sonnenaufgang hinter sich (6:54 bzw. 7:54), in Sydney neigt sich der Tag dem Ende zu (16:05 bzw. 17:05). Der Längenunterschied 138° entspricht über 9 Stunden; es bleiben nur 24 − 12 − 9,2 ≈ 2,8 Stunden gemeinsamer Tag.',
        zh: 'UTC 6 时和 7 时：柏林刚过日出（6:54 或 7:54），悉尼的白天快要结束（16:05 或 17:05）。138° 的经度差相当于 9 小时多；共同的白天只剩下 24 − 12 − 9.2 ≈ 2.8 小时。',
        en: 'At 6 and 7 UTC: Berlin has just had sunrise (6:54 or 7:54), in Sydney the day is drawing to a close (16:05 or 17:05). The difference in longitude of 138° is over 9 hours; only 24 − 12 − 9.2 ≈ 2.8 hours of common daylight remain.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'day', utc: 12, reset: true },
      text: {
        de: 'New York liegt 74° **westlich** von Greenwich. Finde die volle UTC-Stunde, zu der dort die Sonne fast genau am höchsten steht (12 Uhr Sonnenzeit).',
        zh: '纽约位于格林尼治以**西** 74°。找出那里太阳几乎正好到达最高点（太阳时 12 时）的那个整点 UTC。',
        en: 'New York lies 74° **west** of Greenwich. Find the full UTC hour at which the Sun there is almost exactly at its highest (12:00 solar time).'
      },
      goal: s => s.seen.includes('utc:17'),
      done: {
        de: '74° / 15° ≈ 4,9 h: In New York ist die Sonnenzeit UTC − 4 h 56 min. Um 17:00 UTC ist es dort 12:04 Uhr. Westlich von Greenwich wird die Längenzeit abgezogen, östlich addiert.',
        zh: '74° / 15° ≈ 4.9 小时：纽约的太阳时是 UTC − 4 小时 56 分。17:00 UTC 时那里是 12:04。格林尼治以西要减去经度对应的时间，以东则加上。',
        en: '74° / 15° ≈ 4.9 h: in New York solar time is UTC − 4 h 56 min. At 17:00 UTC it is 12:04 there. West of Greenwich the longitude time is subtracted, east of it added.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Um wie viel Grad dreht sich die Erde in einer Stunde?', zh: '地球每小时转过多少度？', en: 'By how many degrees does the Earth turn in one hour?' },
          options: [{ de: '15°', zh: '15°', en: '15°' }, { de: '24°', zh: '24°', en: '24°' }, { de: '1°', zh: '1°', en: '1°' }],
          answer: 0,
          explain: { de: '360° in 24 h ergibt 15° pro Stunde.', zh: '24 小时转 360°，每小时 15°。', en: '360° in 24 h gives 15° per hour.' }
        },
        {
          q: { de: 'In welcher Richtung geht die Sonne auf?', zh: '太阳从哪个方向升起？', en: 'In which direction does the Sun rise?' },
          options: [{ de: 'Im Osten, weil sich die Erde nach Osten dreht', zh: '东方，因为地球向东转', en: 'In the east, because the Earth turns eastwards' }, { de: 'Im Westen, weil sich die Erde nach Westen dreht', zh: '西方，因为地球向西转', en: 'In the west, because the Earth turns westwards' }, { de: 'Im Süden', zh: '南方', en: 'In the south' }],
          answer: 0,
          explain: { de: 'Wir drehen uns nach Osten auf die Sonne zu; sie scheint im Osten über den Horizont zu steigen.', zh: '我们随地球向东转向太阳；太阳看起来就从东方地平线上升起。', en: 'We turn eastwards towards the Sun; it appears to climb above the horizon in the east.' }
        },
        {
          q: { de: 'Ein Ort liegt 30° östlich von Berlin. Um wie viel früher steht dort die Sonne am höchsten?', zh: '某地位于柏林以东 30°。那里的太阳早多少时间到达最高点？', en: 'A place lies 30° east of Berlin. How much earlier is the Sun at its highest there?' },
          options: [{ de: '2 Stunden', zh: '2 小时', en: '2 hours' }, { de: '30 Minuten', zh: '30 分钟', en: '30 minutes' }, { de: '1 Stunde', zh: '1 小时', en: '1 hour' }],
          answer: 0,
          explain: { de: '30° / 15° pro Stunde = 2 h.', zh: '30° ÷ 每小时 15° = 2 小时。', en: '30° / 15° per hour = 2 h.' }
        },
        {
          q: { de: 'Warum benutzt man Zeitzonen statt der Sonnenzeit jedes Ortes?', zh: '为什么用时区，而不用各地自己的太阳时？', en: 'Why are time zones used instead of each place\'s solar time?' },
          options: [{ de: 'Damit benachbarte Orte dieselbe Uhrzeit haben', zh: '为了让相邻的地方使用相同的时间', en: 'So that neighbouring places have the same clock time' }, { de: 'Weil die Sonnenzeit falsch ist', zh: '因为太阳时是错的', en: 'Because solar time is wrong' }, { de: 'Damit es überall gleichzeitig Mittag ist', zh: '为了让各地同时到中午', en: 'So that it is noon everywhere at the same time' }],
          answer: 0,
          explain: { de: 'Sonst hätte jede Stadt ihre eigene Uhrzeit, Fahrpläne wären kaum machbar. Der Preis: Die Uhrzeit weicht innerhalb einer Zone etwas von der Sonnenzeit ab.', zh: '否则每座城市都有自己的时间，列车时刻表几乎没法编。代价是：在一个时区内，钟表时间与太阳时略有偏差。', en: 'Otherwise every town would have its own time, and timetables would hardly be possible. The price: within a zone the clock differs a little from solar time.' }
        }
      ]
    }
  ]
});
