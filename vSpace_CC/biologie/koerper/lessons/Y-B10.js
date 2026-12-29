/* Y-B10 · Was steckt im Essen? Vier Nachweise / 食物里有什么？四种检验方法 / What is in our food? Four tests */
Lab.lesson({
  id: 'Y-B10',
  requires: [{ src: 'sims/nachweis3d.js', module: true }],
  sim: () => Sims.nachweis3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { probe: 'kartoffel', test: 'iod', warm: false, trocken: false, tipp: '', hide: true, reset: true, locked: ['probe', 'test', 'warm', 'trocken', 'tipp'] },
      text: {
        de: 'Stärke, Zucker, [[protein|Eiweiß]] und Fett sieht man dem Essen nicht an. Für jeden Stoff gibt es einen **Nachweis**: eine Probe, die sich nur bei diesem Stoff sichtbar verändert.\n\n- **Iodlösung** → Stärke\n- **Fehling-Probe** (heiß) → Traubenzucker und Verwandte\n- **Biuret-Probe** → Eiweiß\n- **Fettfleck** auf Papier → Fett\n\nWichtig: Schutzbrille tragen, und Proben aus dem Labor werden nie gegessen.',
        zh: '淀粉、糖、[[protein|蛋白质]]和脂肪，光看食物是看不出来的。每种物质都有一种**检验方法**：只有遇到这种物质才会发生明显变化。\n\n- **碘液** → 淀粉\n- **斐林试剂**（加热）→ 葡萄糖一类的还原糖\n- **双缩脲试剂** → 蛋白质\n- 纸上的**油斑** → 脂肪\n\n注意：要戴护目镜，实验室里的样品绝对不能吃。',
        en: 'You cannot see starch, sugar, [[protein|protein]] and fat by looking at food. For each substance there is a **test**: something that only changes visibly with this substance.\n\n- **iodine solution** → starch\n- **Fehling’s test** (hot) → glucose and its relatives\n- **biuret test** → protein\n- **grease spot** on paper → fat\n\nImportant: wear goggles, and samples from the lab are never eaten.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'wasser', test: 'iod', warm: false, trocken: false, reset: true, locked: ['probe', 'tipp'] },
      text: {
        de: 'Beginne mit **reinem Wasser** und mach alle vier Nachweise. Die Fehling-Probe muss **heiß** werden, das Papier muss **trocknen**.',
        zh: '先用**纯水**，把四种检验都做一遍。斐林试剂要**加热**，纸要**晾干**。',
        en: 'Start with **pure water** and do all four tests. Fehling’s test must get **hot**, the paper must **dry**.'
      },
      goal: s => ['iod', 'zucker', 'biuret', 'fett'].every(x => s.seen.includes('wasser:' + x)),
      done: {
        de: 'Viermal nichts. Das klingt langweilig, ist aber der wichtigste Versuch: Diese **Blindprobe** zeigt dir, wie „nicht vorhanden“ aussieht. Jede Lebensmittelprobe wird damit verglichen.',
        zh: '四次都没反应。听起来无聊，却是最重要的实验：这个**空白对照**告诉你“没有”是什么样子。每个食物样品都要和它比较。',
        en: 'Nothing, four times. That sounds boring but is the most important experiment: this **blank** shows you what “not present” looks like. Every food sample is compared with it.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'kartoffel', test: 'iod', warm: false, trocken: false, hide: true, reset: true, locked: ['probe', 'test', 'warm', 'trocken', 'tipp'] },
      text: {
        de: 'Iodlösung ist gelbbraun. Ein Tropfen kommt auf eine rohe **Kartoffel**. Was siehst du?',
        zh: '碘液是黄褐色的。滴一滴在生**土豆**上，会看到什么？',
        en: 'Iodine solution is yellow-brown. A drop goes onto a raw **potato**. What do you see?'
      },
      options: [
        { de: 'eine blauschwarze Stelle', zh: '变成蓝黑色', en: 'a blue-black spot' },
        { de: 'eine ziegelrote Stelle', zh: '变成砖红色', en: 'a brick-red spot' },
        { de: 'Sie bleibt gelbbraun.', zh: '仍是黄褐色', en: 'It stays yellow-brown.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { probe: 'kartoffel', test: 'iod', warm: false, trocken: false, reset: true, locked: ['probe', 'tipp'] },
      text: { de: 'Untersuche die **Kartoffel** mit allen vier Nachweisen.', zh: '用四种方法检验**土豆**。', en: 'Examine the **potato** with all four tests.' },
      goal: s => ['iod', 'zucker', 'biuret', 'fett'].every(x => s.seen.includes('kartoffel:' + x)),
      done: {
        de: 'Stärke: ja, die anderen drei zeigen nichts. Ein wenig Eiweiß enthält die Kartoffel trotzdem, aber zu wenig für diesen Nachweis. „Nicht nachweisbar“ heißt also nicht „gar nichts da“.',
        zh: '淀粉：有；另外三种没有反应。其实土豆也含一点蛋白质，只是太少，这种方法测不出来。所以“检不出”不等于“完全没有”。',
        en: 'Starch: yes, the other three show nothing. The potato does contain a little protein, but too little for this test. So “not detectable” does not mean “nothing there at all”.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'traube', test: 'zucker', warm: false, trocken: false, reset: true, locked: ['probe', 'test', 'warm', 'trocken', 'tipp'] },
      text: {
        de: 'Traubensaft und Fehling-Lösung sind gemischt, aber alles bleibt **blau**. Trauben enthalten doch viel Zucker! Woran liegt es?',
        zh: '葡萄汁和斐林试剂已经混合，却仍然是**蓝色**。葡萄明明含很多糖！原因是什么？',
        en: 'Grape juice and Fehling’s solution are mixed, but everything stays **blue**. Yet grapes contain a lot of sugar! What is the reason?'
      },
      options: [
        { de: 'Trauben enthalten nur Stärke.', zh: '葡萄只含淀粉。', en: 'Grapes contain only starch.' },
        { de: 'Die Mischung wurde noch nicht erhitzt.', zh: '混合液还没有加热。', en: 'The mixture has not been heated yet.' },
        { de: 'Zucker kann man nicht nachweisen.', zh: '糖是检验不出来的。', en: 'Sugar cannot be detected.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { probe: 'traube', test: 'zucker', warm: false, trocken: false, reset: true, locked: ['probe', 'test', 'trocken', 'tipp'] },
      text: { de: 'Stelle die Gläser ins heiße Wasserbad.', zh: '把试管放进热水浴。', en: 'Put the tubes into the hot water bath.' },
      goal: s => s.seen.includes('traube:zucker'),
      done: {
        de: '**Ziegelrot!** Traubenzucker nimmt den blauen Kupferteilchen etwas weg, und ein rotes Kupferoxid entsteht. Haushaltszucker kann das nicht: Er bliebe blau, obwohl er süß ist.',
        zh: '**砖红色！** 葡萄糖与蓝色的铜离子反应，生成红色的氧化亚铜。家用白糖做不到：它虽然甜，却仍是蓝色。',
        en: '**Brick-red!** Glucose reacts with the blue copper particles, and a red copper oxide forms. Household sugar cannot do this: it would stay blue although it is sweet.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'milch', test: 'iod', warm: false, trocken: false, reset: true, locked: ['probe', 'tipp'] },
      text: {
        de: 'Nun die **Milch**: Finde mit allen Nachweisen heraus, was sie enthält.',
        zh: '现在是**牛奶**：用全部方法查出它含有什么。',
        en: 'Now the **milk**: use all the tests to find out what it contains.'
      },
      goal: s => ['iod', 'zucker', 'biuret', 'fett'].every(x => s.seen.includes('milch:' + x)),
      done: {
        de: 'Zucker, Eiweiß **und** Fett, nur keine Stärke. Der Zucker ist Milchzucker, er reagiert auch mit Fehling. Beim Fett kommt es auf das Trocknen an: Auch Wasser macht Papier durchscheinend, aber nur der Fettfleck **bleibt**.',
        zh: '糖、蛋白质**和**脂肪都有，只是没有淀粉。这种糖是乳糖，同样能和斐林试剂反应。检验脂肪的关键是晾干：水也会让纸透光，但只有油斑会**留下来**。',
        en: 'Sugar, protein **and** fat, just no starch. The sugar is lactose, which also reacts with Fehling. With fat the drying matters: water makes paper translucent too, but only the grease spot **remains**.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'x', test: 'iod', warm: false, trocken: false, tipp: '', reset: true, locked: ['probe'] },
      text: {
        de: '**Probe X** ist ein weißes Pulver aus der Küche. Untersuche es vollständig und entscheide dann.',
        zh: '**样品 X** 是厨房里的一种白色粉末。做完全部检验，再下结论。',
        en: '**Sample X** is a white powder from the kitchen. Examine it completely and then decide.'
      },
      goal: s => ['iod', 'zucker', 'biuret', 'fett'].every(x => s.seen.includes('x:' + x)) && s.tipp === 'a',
      done: {
        de: 'Stärke und Eiweiß: Es ist **Weizenmehl**. Reine Speisestärke hätte kein Eiweiß gezeigt, Puderzucker keine Stärke. Erst mehrere Nachweise zusammen ergeben ein klares Bild.',
        zh: '淀粉和蛋白质：是**面粉**。纯淀粉检不出蛋白质，糖粉检不出淀粉。几种检验合起来，结论才清楚。',
        en: 'Starch and protein: it is **wheat flour**. Pure corn starch would have shown no protein, icing sugar no starch. Only several tests together give a clear picture.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Iodlösung auf einer Scheibe Wurst wird blauschwarz. Was folgt daraus?',
            zh: '碘液滴在一片香肠上变成蓝黑色。由此可知什么？',
            en: 'Iodine solution on a slice of sausage turns blue-black. What follows from this?'
          },
          options: [
            { de: 'Die Wurst enthält Stärke.', zh: '香肠里含有淀粉。', en: 'The sausage contains starch.' },
            { de: 'Die Wurst enthält viel Fett.', zh: '香肠里脂肪很多。', en: 'The sausage contains a lot of fat.' },
            { de: 'Die Wurst ist verdorben.', zh: '香肠坏了。', en: 'The sausage has gone off.' }
          ],
          answer: 0,
          explain: {
            de: 'Manche Wurst wird mit Stärke gestreckt. Über Fett sagt Iod nichts.',
            zh: '有些香肠掺了淀粉。碘不能说明脂肪的多少。',
            en: 'Some sausages are bulked out with starch. Iodine says nothing about fat.'
          }
        },
        {
          q: { de: 'Warum untersucht man reines Wasser mit?', zh: '为什么也要检验纯水？', en: 'Why is pure water tested as well?' },
          options: [
            { de: 'damit die Gläser sauber werden', zh: '为了把试管洗干净', en: 'so that the tubes get clean' },
            { de: 'um zu sehen, wie die Probe ohne den gesuchten Stoff aussieht', zh: '为了看清不含该物质时是什么样子', en: 'to see what the test looks like without the substance' },
            { de: 'weil Wasser Eiweiß enthält', zh: '因为水里有蛋白质', en: 'because water contains protein' }
          ],
          answer: 1,
          explain: { de: 'Das ist die Blindprobe.', zh: '这就是空白对照。', en: 'This is the blank.' }
        },
        {
          q: {
            de: 'Ein Fleck auf Papier ist durchscheinend. Das Papier ist noch feucht. Was weißt du?',
            zh: '纸上有一块透光的斑，纸还是湿的。你能知道什么？',
            en: 'A spot on paper is translucent. The paper is still wet. What do you know?'
          },
          options: [
            { de: 'Es ist sicher Fett.', zh: '肯定是脂肪。', en: 'It is certainly fat.' },
            { de: 'Es ist sicher kein Fett.', zh: '肯定不是脂肪。', en: 'It is certainly not fat.' },
            { de: 'noch nichts Sicheres', zh: '还不能确定', en: 'nothing certain yet' }
          ],
          answer: 2,
          explain: { de: 'Erst nach dem Trocknen trennt sich Wasser von Fett.', zh: '晾干以后才能分清是水还是油。', en: 'Only after drying can water and fat be told apart.' }
        }
      ]
    }
  ]
});
