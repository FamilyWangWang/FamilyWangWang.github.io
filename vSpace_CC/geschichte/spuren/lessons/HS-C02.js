/* HS-C02 · Wo sind wir? Die Uhr, die Schiffe rettete / 我们在哪里？拯救船只的钟 / Where are we? The clock that saved ships */
Lab.lesson({
  id: 'HS-C02',
  requires: [{ src: 'sims/laenge3d.js', module: true }],
  sim: () => Sims.laenge3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stunde', h: 0, hide: true, locked: ['h'] },
      text: {
        de: 'Wie weit **nördlich** ein Schiff ist, verrät die Höhe der Mittagssonne. Aber wie weit **westlich**? Dafür hatten Seeleute lange kein gutes Mittel. 1707 liefen vier englische Kriegsschiffe bei Sturm auf Felsen. Weit über tausend Menschen ertranken. Man hatte den eigenen Ort falsch bestimmt, vielleicht sogar eher die Breite als die Länge.\n\n1714 setzte das britische Parlament einen Preis aus: **20 000 Pfund** für ein Verfahren, das auf ein halbes Grad genau ist.',
        zh: '船在多**北**的地方，正午太阳的高度就能告诉我们。可是在多**西**的地方呢？水手们很久都没有好办法。1707 年，四艘英国军舰在风暴中触礁，一千多人淹死。他们弄错了自己的位置，错的也许更多是纬度，而不是经度。\n\n1714 年，英国议会悬赏 **20 000 英镑**，征求精确到半度的方法。',
        en: 'How far **north** a ship is can be told from the height of the noon Sun. But how far **west**? For a long time sailors had no good means for this. In 1707 four English warships ran onto rocks in a storm. Well over a thousand people drowned. They had misjudged their position, perhaps even the latitude more than the longitude.\n\nIn 1714 the British parliament offered a prize: **20,000 pounds** for a method exact to half a degree.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stunde', h: 3, hide: true, locked: ['h'] },
      text: {
        de: 'Eine Uhr an Bord zeigt immer noch die Zeit von **Greenwich**. Auf dem Schiff steht die Sonne am höchsten: Es ist Mittag. Die Uhr aus Greenwich zeigt **3 Uhr nachmittags**. Die Erde dreht sich in 24 Stunden um 360°. Wo ist das Schiff?',
        zh: '船上有一只钟，一直走**格林尼治**时间。船上太阳正在最高点，是正午，而格林尼治的钟指着**下午 3 点**。地球 24 小时转 360°。船在哪里？',
        en: 'A clock on board still shows the time of **Greenwich**. On the ship the Sun is at its highest: it is noon. The clock from Greenwich shows **3 in the afternoon**. The Earth turns by 360° in 24 hours. Where is the ship?'
      },
      options: [{ de: '3° westlich', zh: '西经 3°', en: '3° west' }, { de: '45° westlich', zh: '西经 45°', en: '45° west' }, { de: '45° östlich', zh: '东经 45°', en: '45° east' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'stunde', h: 0, reset: true },
      text: {
        de: 'Fahre nach Westen, bis die Uhr aus Greenwich **3 Uhr** zeigt, und dann bis **5 Uhr**.',
        zh: '向西航行，直到格林尼治的钟指向 **3 点**，再到 **5 点**。',
        en: 'Sail west until the clock from Greenwich shows **3**, and then until **5**.'
      },
      goal: s => s.seen.includes('h:3') && s.seen.includes('h:5'),
      done: {
        de: '45° und 75°. In jeder Stunde dreht sich die Erde um **15°**. Wer im Westen ist, hat später Mittag. Der Zeitunterschied **ist** also die geografische Länge. Man braucht nur eine Uhr, die wochenlang richtig geht.',
        zh: '45° 和 75°。地球每小时转 **15°**，越往西，正午来得越晚。所以时间差**就是**经度。需要的只是一只能准确走上几个星期的钟。',
        en: '45° and 75°. In every hour the Earth turns by **15°**. Further west noon comes later. So the time difference **is** the longitude. All that is needed is a clock that runs correctly for weeks.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gang', g: 10, hide: true, locked: ['g'] },
      text: {
        de: 'Nach langer Fahrt geht die Uhr um nur **4 Minuten** falsch. Wie groß ist der Fehler der Position am **Äquator**? (Ein Grad sind dort 111 km.)',
        zh: '航行很久以后，钟只差了 **4 分钟**。在**赤道**上，位置会错多少？（那里一度是 111 km。）',
        en: 'After a long voyage the clock is wrong by only **4 minutes**. How large is the error of the position at the **equator**? (One degree is 111 km there.)'
      },
      options: [
        { de: 'etwa 1 km', zh: '约 1 km', en: 'about 1 km' },
        { de: 'etwa 11 km', zh: '约 11 km', en: 'about 11 km' },
        { de: 'etwa 111 km', zh: '约 111 km', en: 'about 111 km' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gang', g: 10, reset: true },
      text: {
        de: 'Die Reise dauert 42 Tage. Wie viele Sekunden am Tag darf die Uhr **höchstens** falsch gehen, damit der Fehler unter einem halben Grad bleibt?',
        zh: '航行 42 天。钟每天**最多**可以差几秒，误差才不超过半度？',
        en: 'The voyage takes 42 days. By how many seconds a day may the clock be wrong **at most** so that the error stays below half a degree?'
      },
      goal: s => s.seen.includes('g:2') && s.seen.includes('g:3'),
      done: {
        de: '**2 Sekunden**. Mit 3 Sekunden sind es schon 0,53°, also 58 km. Gute Uhren an Land schafften das, aber sie hatten **Pendel**. Auf einem schaukelnden Schiff geht kein Pendel richtig, und Hitze, Kälte und Feuchtigkeit stören zusätzlich.',
        zh: '**2 秒**。每天差 3 秒，就已经是 0.53°，即 58 km。陆地上的好钟做得到，但那是**摆钟**。船摇来晃去，摆就走不准，冷热和潮湿又来添乱。',
        en: '**2 seconds**. With 3 seconds it is already 0.53°, that is 58 km. Good clocks on land managed that, but they had **pendulums**. On a rolling ship no pendulum runs correctly, and heat, cold and damp disturb it in addition.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'breite', b: 0, hide: true, locked: ['b'] },
      text: {
        de: 'Am Äquator ist ein Längengrad 111 km breit. Wie breit ist er auf **60°** nördlicher Breite, etwa bei Oslo?',
        zh: '赤道上，一个经度宽 111 km。在北纬 **60°**，也就是奥斯陆附近，有多宽？',
        en: 'At the equator a degree of longitude is 111 km wide. How wide is it at **60°** north, near Oslo?'
      },
      options: [
        { de: 'etwa 56 km', zh: '约 56 km', en: 'about 56 km' },
        { de: 'ebenfalls 111 km', zh: '也是 111 km', en: '111 km as well' },
        { de: 'etwa 222 km', zh: '约 222 km', en: 'about 222 km' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'breite', b: 0, reset: true },
      text: { de: 'Prüfe **60°** und dann **80°**.', zh: '看看 **60°**，再看 **80°**。', en: 'Check **60°** and then **80°**.' },
      goal: s => s.seen.includes('b:60') && s.seen.includes('b:80'),
      done: {
        de: '56 km und 19 km. Die Längenkreise laufen an den Polen zusammen. Derselbe Uhrfehler bringt ein Schiff im Norden also weniger weit vom Kurs ab als am Äquator.',
        zh: '56 km 和 19 km。经线在两极相聚。所以钟差同样多，船在北方偏离的距离比在赤道小。',
        en: '56 km and 19 km. The meridians meet at the poles. So the same clock error takes a ship in the north less far off course than at the equator.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stunde', h: 5 },
      text: {
        de: 'Der Tischler **John Harrison** baute über Jahrzehnte vier Seeuhren. Die letzte, **H4**, sieht aus wie eine große Taschenuhr und hat kein Pendel, sondern eine schnell schwingende Unruh. 1761/62 fuhr sie nach Jamaika und ging nach den Berichten nur wenige Sekunden falsch. Wie genau man das damals prüfen konnte, ist umstritten.\n\nDas Preisgeld bekam er erst nach langem Streit und nur in Teilen. Zugleich lernten Astronomen, die Zeit am **Mond** abzulesen. Dieses Verfahren war mühsam, kam aber ohne teure Uhr aus.\n\nHeute macht es ein Satellit nicht anders: Auch **GPS** misst Zeiten, um Orte zu finden.',
        zh: '木匠出身的**约翰·哈里森**花了几十年，造出四台航海钟。最后一台 **H4** 看上去像一只大怀表，不用摆，而用快速摆动的摆轮。1761/62 年它随船到牙买加，据记载只差了几秒。当时能检验得多准，还有争议。\n\n奖金经过长期争执，才分几次发给他。与此同时，天文学家学会了从**月亮**读出时间。这种方法很费事，却不需要昂贵的钟。\n\n今天的卫星也是一样：**GPS** 同样靠测量时间来确定位置。',
        en: 'The carpenter **John Harrison** built four sea clocks over decades. The last one, **H4**, looks like a large pocket watch and has no pendulum but a quickly swinging balance wheel. In 1761/62 it sailed to Jamaica and was wrong by only a few seconds according to the reports. How exactly this could be checked at the time is disputed.\n\nHarrison received the prize money only after a long quarrel and only in parts. At the same time astronomers learned to read the time from the **Moon**. This method was laborious but needed no expensive clock.\n\nToday a satellite does nothing different: **GPS** too measures times to find places.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'An Bord ist Mittag, die Uhr aus Greenwich zeigt 10 Uhr vormittags. Wo ist das Schiff?',
            zh: '船上是正午，格林尼治的钟指着上午 10 点。船在哪里？',
            en: 'On board it is noon, the clock from Greenwich shows 10 in the morning. Where is the ship?'
          },
          options: [
            { de: '30° westlich', zh: '西经 30°', en: '30° west' },
            { de: '30° östlich', zh: '东经 30°', en: '30° east' },
            { de: '10° östlich', zh: '东经 10°', en: '10° east' }
          ],
          answer: 1,
          explain: { de: 'Der Mittag kam hier 2 Stunden früher: 2 · 15° nach Osten.', zh: '这里的正午早了 2 小时：向东 2 × 15°。', en: 'Noon came 2 hours earlier here: 2 · 15° to the east.' }
        },
        {
          q: {
            de: 'Eine Uhr geht jeden Tag 1 Sekunde vor. Nach wie vielen Tagen beträgt der Fehler ein ganzes Grad?',
            zh: '一只钟每天快 1 秒。多少天后误差达到整整一度？',
            en: 'A clock gains 1 second every day. After how many days is the error one whole degree?'
          },
          options: [{ de: '60', zh: '60', en: '60' }, { de: '24', zh: '24', en: '24' }, { de: '240', zh: '240', en: '240' }],
          answer: 2,
          explain: { de: 'Ein Grad sind 4 Minuten, also 240 Sekunden.', zh: '一度对应 4 分钟，也就是 240 秒。', en: 'One degree is 4 minutes, that is 240 seconds.' }
        },
        {
          q: {
            de: 'Warum half die Mittagssonne allein nicht, die Länge zu finden?',
            zh: '为什么光靠正午的太阳找不到经度？',
            en: 'Why did the noon Sun alone not help to find the longitude?'
          },
          options: [
            { de: 'Sie steht auf demselben Breitengrad überall gleich hoch.', zh: '在同一纬度上，它到处一样高。', en: 'It stands equally high everywhere on the same latitude.' },
            { de: 'Auf See scheint mittags keine Sonne.', zh: '海上中午没有太阳。', en: 'There is no Sun at noon at sea.' },
            { de: 'Sie steht immer genau im Zenit.', zh: '它总在头顶正上方。', en: 'It is always exactly overhead.' }
          ],
          answer: 0,
          explain: { de: 'Nur der Zeitpunkt des Mittags ist verschieden.', zh: '不同的只是正午到来的时刻。', en: 'Only the moment of noon differs.' }
        }
      ]
    }
  ]
});
