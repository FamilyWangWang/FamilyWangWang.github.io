/* IN-C03 · Der schnellste Weg: wie ein Navi rechnet / 最快的路：导航怎样计算 / The fastest way: how a satnav calculates */
Lab.lesson({
  id: 'IN-C03',
  requires: [{ src: 'sims/route3d.js', module: true }],
  sim: () => Sims.route3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wege', weg: 'd', hide: true, locked: ['weg'] },
      text: {
        de: 'Du willst mit dem Fahrrad von **S** nach **Z**. An jeder Straße steht, wie viele Minuten sie dauert. Für das Navi ist die Stadt nur das: Punkte und Linien mit Zahlen. In der Informatik heißt so etwas ein **Graph**.\n\nWie findet man darin den schnellsten Weg, ohne alle auszuprobieren?',
        zh: '你想骑车从 **S** 到 **Z**。每条路上都写着需要多少分钟。对导航来说，城市就是这样：点，以及带数字的线。信息学里把它叫做**图**。\n\n怎样不用试遍所有路线，就找到最快的一条？',
        en: 'You want to cycle from **S** to **Z**. On every road it says how many minutes it takes. For the satnav this is all the town is: points and lines with numbers. In computing such a thing is called a **graph**.\n\nHow do you find the fastest way in it without trying them all?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wege', weg: 'd', reset: true },
      text: {
        de: 'Vergleiche drei Ideen: die **direkte** Straße, **immer die kürzeste nächste** Straße und den Weg über **B und D**.',
        zh: '比较三种想法：**直达**的路、**总是选下一段最短**的路，以及经过 **B 和 D** 的路。',
        en: 'Compare three ideas: the **direct** road, **always the shortest next** road and the way via **B and D**.'
      },
      goal: s => ['d', 'g', 'b'].every(v => s.seen.includes('w:' + v)),
      done: {
        de: 'Direkt sind es 13 Minuten. Wer immer die kürzeste nächste Straße nimmt, landet bei 15: Er startet mit 2 Minuten gut und sitzt am Ende in einer Straße mit 8 fest. Über B und D sind es **11**. Kurzsichtig wählen reicht nicht.',
        zh: '直达要 13 分钟。总选下一段最短的要 15 分钟：开头 2 分钟很好，最后却只能走 8 分钟的路。经过 B 和 D 是 **11** 分钟。只看眼前是不够的。',
        en: 'Direct it is 13 minutes. Anyone who always takes the shortest next road ends up with 15: they start well with 2 minutes and in the end are stuck with a road of 8. Via B and D it is **11**. Choosing short-sightedly is not enough.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'welle', t: 0, stau: false, hide: true, locked: ['t', 'stau'] },
      text: {
        de: 'Ein Gedankenspiel: Wir gießen bei S Wasser aus. Es läuft **gleichzeitig** in alle Straßen und braucht für jede genau so viele Minuten, wie daran steht. Wann kommt es bei Z an? (11 Minuten ist die schnellste Fahrzeit.)',
        zh: '做个思想实验：我们在 S 倒水。水**同时**流进所有的路，每条路用的时间正好是上面写的分钟数。它什么时候到 Z？（最快的行车时间是 11 分钟。）',
        en: 'A thought experiment: we pour out water at S. It runs into all the roads **at the same time** and needs exactly as many minutes for each as are written on it. When does it arrive at Z? (11 minutes is the fastest travel time.)'
      },
      options: [
        { de: 'nach 13 Minuten, auf der direkten Straße', zh: '13 分钟后，沿直达路', en: 'after 13 minutes, on the direct road' },
        { de: 'nach 11 Minuten', zh: '11 分钟后', en: 'after 11 minutes' },
        { de: 'erst, wenn alle Straßen nass sind', zh: '所有的路都湿了以后', en: 'only when all the roads are wet' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'welle', t: 0, stau: false, reset: true, locked: ['stau'] },
      text: { de: 'Lass das Wasser laufen, bis es bei **Z** ankommt.', zh: '让水一直流，直到到达 **Z**。', en: 'Let the water run until it arrives at **Z**.' },
      goal: s => s.seen.includes('t:0:11'),
      done: {
        de: 'Das Wasser findet den schnellsten Weg von allein, weil es keinen auslässt. Merkt man sich an jeder Kreuzung, **woher** es zuerst kam, kann man den Weg von Z rückwärts ablesen: D, B, S. So arbeitet der **Dijkstra-Algorithmus** von 1959.',
        zh: '水自己就找到了最快的路，因为它不漏掉任何一条。只要在每个路口记下水最先**从哪里来**，就能从 Z 倒着读出路线：D、B、S。1959 年发表的**迪杰斯特拉算法**就是这样工作的。',
        en: 'The water finds the fastest way by itself, because it leaves none out. If you note at every junction **where** it first came from, you can read off the way backwards from Z: D, B, S. This is how **Dijkstra’s algorithm** of 1959 works.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'welle', t: 0, stau: true, hide: true, locked: ['t', 'stau'] },
      text: {
        de: 'Stau! Die Straße von B nach D dauert jetzt **4 Minuten länger**, also 7 statt 3. Wie lange dauert der schnellste Weg nun?',
        zh: '堵车了！从 B 到 D 现在**多花 4 分钟**，从 3 变成 7。现在最快的路要多久？',
        en: 'A traffic jam! The road from B to D now takes **4 minutes longer**, that is 7 instead of 3. How long does the fastest way take now?'
      },
      options: [{ de: '12 Minuten', zh: '12 分钟', en: '12 minutes' }, { de: '15 Minuten', zh: '15 分钟', en: '15 minutes' }, { de: '11 Minuten', zh: '11 分钟', en: '11 minutes' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'welle', t: 0, stau: true, reset: true, locked: ['stau'] },
      text: { de: 'Prüfe es mit dem Wasser. Welchen Weg nimmt es jetzt?', zh: '用水来检验。它现在走哪条路？', en: 'Check it with the water. Which way does it take now?' },
      goal: s => s.seen.includes('t:1:12'),
      done: {
        de: 'Jetzt ist der Weg S, A, D, Z mit 2 + 6 + 4 = **12** Minuten der schnellste. Deshalb schickt dich ein Navi manchmal plötzlich woanders lang: Es rechnet mit neuen Zahlen noch einmal.',
        zh: '现在 S、A、D、Z 最快：2 + 6 + 4 = **12** 分钟。所以导航有时突然让你改道：它用新的数字重新算了一遍。',
        en: 'Now the way S, A, D, Z with 2 + 6 + 4 = **12** minutes is the fastest. That is why a satnav sometimes suddenly sends you another way: it calculates again with new numbers.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'welle', t: 12, stau: true, locked: ['t', 'stau'] },
      text: {
        de: 'Der Computer gießt natürlich kein Wasser. Er führt eine Liste: Welche Kreuzung wird als nächste erreicht? Diese hakt er ab und schaut, welche Straßen von dort weitergehen.\n\nEin Navi kennt Millionen Kreuzungen. Damit es schnell bleibt, sucht es zuerst in Richtung des Ziels und benutzt für die weite Strecke nur große Straßen. Mit demselben Verfahren finden auch Router den Weg für deine Daten.',
        zh: '计算机当然不会倒水。它维护一张清单：下一个会到达哪个路口？把它勾掉，再看从那里还有哪些路。\n\n导航要处理几百万个路口。为了保持快速，它先朝目的地方向搜索，长途部分只用大路。路由器给你的数据找路，用的也是同样的方法。',
        en: 'Of course the computer does not pour any water. It keeps a list: which junction is reached next? It ticks this one off and looks at which roads go on from there.\n\nA satnav knows millions of junctions. To stay fast, it searches first towards the destination and uses only major roads for the long stretch. Routers use the same method to find the way for your data.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist für den Computer ein **Graph**?', zh: '对计算机来说，什么是**图**？', en: 'What is a **graph** for the computer?' },
          options: [
            { de: 'ein Foto der Stadt', zh: '城市的照片', en: 'a photo of the town' },
            { de: 'eine Liste aller Autos', zh: '所有汽车的清单', en: 'a list of all the cars' },
            { de: 'Punkte, die durch Linien verbunden sind', zh: '用线连接起来的点', en: 'points connected by lines' }
          ],
          answer: 2,
          explain: { de: 'Auch Freundschaften oder Webseiten mit Links sind Graphen.', zh: '朋友关系、带链接的网页也都是图。', en: 'Friendships or websites with links are graphs too.' }
        },
        {
          q: {
            de: 'Von S nach A sind es 3 Minuten, von A nach Z 6. Von S nach B sind es 5, von B nach Z 3. Welcher Weg nach Z ist schneller?',
            zh: '从 S 到 A 要 3 分钟，A 到 Z 要 6 分钟；S 到 B 要 5 分钟，B 到 Z 要 3 分钟。哪条到 Z 更快？',
            en: 'From S to A it is 3 minutes, from A to Z 6. From S to B it is 5, from B to Z 3. Which way to Z is faster?'
          },
          options: [{ de: 'über A', zh: '经过 A', en: 'via A' }, { de: 'über B', zh: '经过 B', en: 'via B' }, { de: 'beide gleich', zh: '一样快', en: 'both the same' }],
          answer: 1,
          explain: {
            de: '5 + 3 = 8 ist weniger als 3 + 6 = 9, obwohl der Anfang länger ist.',
            zh: '5 + 3 = 8 小于 3 + 6 = 9，虽然开头那段更长。',
            en: '5 + 3 = 8 is less than 3 + 6 = 9, although the beginning is longer.'
          }
        },
        {
          q: {
            de: 'Warum merkt sich der Algorithmus bei jeder Kreuzung, woher er zuerst kam?',
            zh: '算法为什么要在每个路口记下最先从哪里来？',
            en: 'Why does the algorithm note at every junction where it first came from?'
          },
          options: [
            { de: 'um am Ende den Weg rückwärts abzulesen', zh: '为了最后倒着读出路线', en: 'to read off the way backwards in the end' },
            { de: 'um den Stau zu melden', zh: '为了报告堵车', en: 'to report the traffic jam' },
            { de: 'damit niemand umkehrt', zh: '为了不让人掉头', en: 'so that nobody turns round' }
          ],
          answer: 0,
          explain: { de: 'Sonst wüsste man nur die Dauer, nicht den Weg.', zh: '否则只知道时间，不知道路线。', en: 'Otherwise you would know only the time, not the way.' }
        }
      ]
    }
  ]
});
