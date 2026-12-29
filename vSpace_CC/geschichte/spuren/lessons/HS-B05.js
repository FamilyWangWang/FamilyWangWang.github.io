/* HS-B05 · Die Himmelsscheibe von Nebra: ein Bild mit Rechenregel? / 内布拉星象盘：藏着历法规则的图画？ / The sky disc of Nebra: a picture with a rule for the calendar? */
Lab.lesson({
  id: 'HS-B05',
  requires: [{ src: 'sims/nebra3d.js', module: true }],
  sim: () => Sims.nebra3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bild', was: 'rund', locked: ['was'] },
      text: {
        de: '1999 gruben zwei Raubgräber auf dem **Mittelberg** bei Nebra in Sachsen-Anhalt eine Bronzescheibe mit Goldblech aus und verkauften sie. 2002 stellte die Polizei sie sicher. Heute liegt sie im Museum in **Halle**.\n\nDie meisten Fachleute datieren sie auf etwa **1800 bis 1600 v. Chr.** Damit ist sie eine der ältesten bekannten Darstellungen des Himmels mit erkennbaren Himmelskörpern. Was genau zeigt sie?',
        zh: '1999 年，两名盗掘者在德国萨克森-安哈尔特州内布拉附近的**米特尔山**上，挖出一块镶着金片的青铜圆盘，把它卖掉了。2002 年，警方将它追回。今天它陈列在**哈雷**的博物馆里。\n\n多数专家认为它制作于约**公元前 1800～前 1600 年**，是已知最古老的、能认出天体的天空图像之一。它画的究竟是什么？',
        en: 'In 1999 two looters dug up a bronze disc with sheet gold on the **Mittelberg** near Nebra in Saxony-Anhalt, Germany, and sold it. In 2002 the police secured it. Today it is in the museum in **Halle**.\n\nMost experts date it to about **1800 to 1600 BC**. This makes it one of the oldest known pictures of the sky with recognisable celestial bodies. What exactly does it show?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bild', was: 'rund', hide: true, locked: ['was'] },
      text: {
        de: 'Die meisten goldenen Punkte sind locker verteilt. **Sieben** aber stehen dicht beieinander. Wofür halten die meisten Fachleute diese Gruppe?',
        zh: '大多数金点散布在各处，但有**七个**紧紧挨在一起。多数专家认为这一组是什么？',
        en: 'Most of the golden dots are scattered loosely. But **seven** stand close together. What do most experts take this group for?'
      },
      options: [
        { de: 'für den Großen Wagen', zh: '北斗七星', en: 'the Big Dipper' },
        { de: 'für die sieben Tage der Woche', zh: '一周的七天', en: 'the seven days of the week' },
        { de: 'für den Sternhaufen der Plejaden', zh: '昴星团', en: 'the star cluster of the Pleiades' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bild', was: 'rund', reset: true },
      text: { de: 'Schau dir **alle** Teile der Scheibe an.', zh: '把圆盘上的图案**全部**看一遍。', en: 'Look at **all** parts of the disc.' },
      goal: s => ['rund', 'mond', 'plejaden', 'bogen', 'schiff'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Untersuchungen zeigen: Zuerst gab es nur Sichel, große Scheibe und Sterne. Später kamen die **Randbögen** dazu und verdeckten zwei Sterne, noch später das „Schiff“. Man hat die Scheibe also über lange Zeit benutzt und umgebaut. Was wir **messen** können, sind Winkel und Metall. Was die Bilder **bedeuten**, bleibt Deutung.',
        zh: '研究表明：最初只有月牙、大圆盘和星星；后来加上了**边缘的弧**，盖住了两颗星；再后来才有那条“船”。可见这块圆盘用了很久，还改动过。能**测量**的，是角度和金属；图案的**含义**，则始终是一种解释。',
        en: 'Investigations show: at first there were only the crescent, the large disc and stars. Later the **arcs at the rim** were added and covered two stars, later still the "ship". So the disc was used and altered over a long time. What we can **measure** are angles and metal. What the pictures **mean** remains interpretation.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bogen', br: '51', hide: true, locked: ['br'] },
      text: {
        de: 'Jeder Randbogen umfasst etwa **82°**. Das passt zum Sonnenuntergang: So weit wandert er am Horizont zwischen dem kürzesten und dem längsten Tag, **bei Nebra**. Wie ist es weiter im Süden, etwa in Ägypten?',
        zh: '每条边弧约 **82°**，正好对应日落：在**内布拉**，从冬至到夏至，日落点在地平线上就移动这么远。再往南，比如在埃及，会怎样？',
        en: 'Each arc spans about **82°**. This fits the sunset: so far it moves along the horizon between the shortest and the longest day, **near Nebra**. What is it like further south, for example in Egypt?'
      },
      options: [
        { de: 'Der Winkel ist kleiner.', zh: '角度更小。', en: 'The angle is smaller.' },
        { de: 'Der Winkel ist gleich.', zh: '角度一样。', en: 'The angle is the same.' },
        { de: 'Der Winkel ist größer.', zh: '角度更大。', en: 'The angle is larger.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bogen', br: '30', reset: true },
      text: { de: 'Vergleiche **alle vier** Orte.', zh: '比较**四个**地点。', en: 'Compare **all four** places.' },
      goal: s => ['30', '40', '51', '60'].every(x => s.seen.includes('w:' + x)),
      done: {
        de: '56°, 64°, 81°, 108°. Je weiter nördlich, desto weiter wandert der Sonnenuntergang. Der Winkel von 82° passt nur zu einem schmalen Streifen, in dem auch der Fundort liegt. Das spricht dafür, dass die Bögen **dort in der Gegend** entstanden. Der kleine Unterschied zwischen 81° und 82° kommt daher, dass die Luft das Sonnenlicht ein wenig biegt und die alten Handwerker nicht auf ein Grad genau maßen.',
        zh: '56°、64°、81°、108°。越往北，日落点移动得越远。82° 只符合一条狭窄的纬度带，出土地点正在其中。这说明，这些弧很可能是**在当地**做的。81° 与 82° 的小差别，是因为空气会让阳光略微弯曲，而且古代工匠也不会精确到一度。',
        en: '56°, 64°, 81°, 108°. The further north, the further the sunset wanders. The angle of 82° fits only a narrow strip in which the place of discovery lies too. This suggests that the arcs were made **in that region**. The small difference between 81° and 82° arises because the air bends the sunlight a little and the old craftspeople did not measure to within one degree.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mond', ja: 3, sch: false, hide: true, locked: ['ja', 'sch'] },
      text: {
        de: 'Von Neumond zu Neumond vergehen 29,5 Tage. **Zwölf** solche Monate sind 354 Tage, das Sonnenjahr hat 365. Um wie viel ist ein reiner Mondkalender nach **drei Jahren** verschoben?',
        zh: '从新月到新月是 29.5 天。**十二**个这样的月共 354 天，而太阳年有 365 天。只按月亮计算，**三年**后历法会差多少？',
        en: 'From new moon to new moon 29.5 days pass. **Twelve** such months are 354 days, the solar year has 365. By how much is a pure Moon calendar shifted after **three years**?'
      },
      options: [
        { de: 'um etwa drei Tage', zh: '约三天', en: 'by about three days' },
        { de: 'um etwa einen Monat', zh: '约一个月', en: 'by about one month' },
        { de: 'um etwa ein halbes Jahr', zh: '约半年', en: 'by about half a year' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'mond', ja: 0, sch: false, reset: true },
      text: {
        de: 'Sieh dir **8 Jahre** ohne Schaltmonat an und dann **8 Jahre** mit Schaltmonaten.',
        zh: '先看不加闰月的 **8 年**，再看加闰月的 **8 年**。',
        en: 'Look at **8 years** without a leap month and then at **8 years** with leap months.'
      },
      goal: s => s.seen.includes('m:8') && s.seen.includes('m:8:s'),
      done: {
        de: 'Ohne Schaltmonat fehlen nach 8 Jahren 87 Tage: Das Frühlingsfest läge mitten im Winter. Mit Schaltmonaten bleibt der Rückstand unter einem Monat. Ein Text aus Babylonien nennt eine Regel dafür: Steht im Frühling ein schon **mehrere Tage alter Mond** bei den Plejaden, schiebt man einen Monat ein. Genau eine solche dickere Sichel steht auf der Scheibe neben den sieben Punkten. Ob das Zufall ist, darüber streiten Fachleute.',
        zh: '不加闰月，8 年后差 87 天：春天的节日会落到隆冬。加了闰月，落后就始终不到一个月。巴比伦的一份文献记下了规则：春天里，如果昴星团旁边的月亮已经是**好几天大**的月牙，就加一个月。圆盘上七个点的旁边，恰好就有一弯较粗的月牙。这是不是巧合，专家们还在争论。',
        en: 'Without a leap month 87 days are missing after 8 years: the spring festival would fall in the middle of winter. With leap months the lag stays below one month. A text from Babylonia gives a rule for it: if in spring a Moon already **several days old** stands near the Pleiades, a month is inserted. Just such a thicker crescent stands next to the seven dots on the disc. Experts argue about whether this is chance.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bild', was: 'mond' },
      text: {
        de: 'Woher kam das Metall? Das Kupfer passt zu einem Bergwerk in den **Ostalpen**, Gold und wahrscheinlich Zinn kamen aus **Cornwall** in England. Schon damals reichte der Handel quer durch Europa.\n\nWeil Raubgräber die Scheibe ausgruben, gingen wichtige Spuren im Boden verloren. Einige Forschende hielten sie deshalb für 1000 Jahre jünger. Die meisten folgen dieser Ansicht nicht, denn Erdreste, Metall und die mitgefundenen Schwerter passen zusammen.\n\nAuch der jüdische und der chinesische Kalender fügen bis heute **Schaltmonate** ein.',
        zh: '金属从哪里来？铜与**东阿尔卑斯山**的一处矿山相符，金子和（很可能还有）锡来自英格兰的**康沃尔**。那时的贸易就已经横贯欧洲。\n\n因为是盗掘出来的，土层里许多重要的线索都丢失了。所以有些研究者认为它要晚 1000 年。多数人不同意，因为残留的泥土、金属和一同出土的剑都对得上。\n\n直到今天，犹太历和中国的农历仍然要加**闰月**。',
        en: 'Where did the metal come from? The copper matches a mine in the **Eastern Alps**, the gold and probably the tin came from **Cornwall** in England. Even then trade reached right across Europe.\n\nBecause looters dug the disc up, important traces in the ground were lost. Some researchers therefore took it to be 1000 years younger. Most do not follow this view, for remains of soil, the metal and the swords found with it fit together.\n\nThe Jewish and the Chinese calendar insert **leap months** to this day.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was kann man an der Scheibe messen, ohne zu deuten?', zh: '圆盘上的哪一点可以直接测量，不需要解释？', en: 'What can be measured on the disc without interpreting?' },
          options: [
            { de: 'dass die Punkte Sterne sind', zh: '那些点是星星', en: 'that the dots are stars' },
            { de: 'dass der untere Bogen ein Schiff ist', zh: '下方的弧是一条船', en: 'that the lower arc is a ship' },
            { de: 'dass ein Randbogen etwa 82° umfasst', zh: '边弧约为 82°', en: 'that an arc at the rim spans about 82°' }
          ],
          answer: 2,
          explain: { de: 'Den Winkel misst man nach. Die Bedeutung muss man erschließen.', zh: '角度可以量，含义只能推断。', en: 'The angle can be measured. The meaning has to be inferred.' }
        },
        {
          q: {
            de: 'Wo wandert der Sonnenuntergang im Lauf des Jahres am weitesten am Horizont?',
            zh: '一年之中，哪里的日落点在地平线上移动得最远？',
            en: 'Where does the sunset move furthest along the horizon in the course of the year?'
          },
          options: [{ de: 'in Oslo', zh: '奥斯陆', en: 'in Oslo' }, { de: 'in Madrid', zh: '马德里', en: 'in Madrid' }, { de: 'in Kairo', zh: '开罗', en: 'in Cairo' }],
          answer: 0,
          explain: { de: 'Je weiter vom Äquator entfernt, desto größer der Winkel.', zh: '离赤道越远，角度越大。', en: 'The further from the equator, the larger the angle.' }
        },
        {
          q: { de: 'Wozu dient ein Schaltmonat?', zh: '闰月有什么用？', en: 'What is a leap month for?' },
          options: [
            { de: 'Er macht den Mond schneller.', zh: '让月亮走得更快。', en: 'It makes the Moon faster.' },
            { de: 'Er bringt Mondkalender und Jahreszeiten wieder zusammen.', zh: '让月亮历重新与季节对上。', en: 'It brings the Moon calendar and the seasons together again.' },
            { de: 'Er verkürzt den Winter.', zh: '缩短冬天。', en: 'It shortens the winter.' }
          ],
          answer: 1,
          explain: { de: 'Zwölf Mondmonate sind elf Tage zu kurz.', zh: '十二个朔望月比一年短 11 天。', en: 'Twelve Moon months are eleven days too short.' }
        },
        {
          q: { de: 'Warum ist Raubgraben für die Forschung so schlimm?', zh: '盗掘为什么对研究危害这么大？', en: 'Why is looting so bad for research?' },
          options: [
            { de: 'Gold verliert dabei seinen Glanz.', zh: '金子会失去光泽。', en: 'Gold loses its shine.' },
            {
              de: 'Die Lage im Boden und die Funde daneben verraten das Alter, und beides geht verloren.',
              zh: '土层中的位置和周围的遗物能说明年代，而这些都丢失了。',
              en: 'The position in the ground and the finds next to it tell the age, and both are lost.'
            },
            { de: 'Bronze zerfällt an der Luft sofort.', zh: '青铜一见空气就碎。', en: 'Bronze falls apart at once in air.' }
          ],
          answer: 1,
          explain: {
            de: 'Ein Fund ohne Fundstelle hat die Hälfte seiner Geschichte verloren.',
            zh: '没有出土地点的文物，就丢了一半的历史。',
            en: 'A find without its place has lost half its story.'
          }
        }
      ]
    }
  ]
});
