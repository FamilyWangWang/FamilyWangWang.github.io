/* T-C07 · Wissen: CO₂ im Klassenzimmer / 教室里的 CO₂ / CO₂ in the classroom */
Lab.deep({
  id: 'T-C07',
  lead: {
    de: 'Jeder Mensch atmet ständig Kohlenstoffdioxid aus. In einem geschlossenen Raum sammelt es sich an. Mit Personenzahl, Zeit und [[volumen|Raumvolumen]] kannst du berechnen, wann gelüftet werden muss.',
    zh: '每个人都在不断呼出二氧化碳。在关着的房间里，它会越积越多。根据人数、时间和房间的[[volumen]]，可以算出什么时候该通风。',
    en: 'Every person breathes out carbon dioxide all the time. In a closed room it builds up. From the number of people, the time and the [[volumen|volume]] of the room you can calculate when it has to be aired.'
  },
  seen: {
    de: `Du hast ein Klassenzimmer mit 200 m³ gesehen. Kleine Figuren zeigen die Personen, und ein Farbschleier im Raum wechselt mit steigendem CO₂-Gehalt von Grün zu Rot. Am Anfang, direkt nach dem Lüften, liegt der Gehalt bei 400 **ppm**. Das Modell rechnet ohne jeden Luftaustausch: Fenster und Tür bleiben dicht.

Zuerst hast du vermutet, was passiert, wenn statt 15 nun 30 Personen im Raum sitzen: Der **Anstieg** verdoppelt sich. In 30 Minuten wären es bei 15 Personen 675 ppm mehr, bei 30 Personen 1350 ppm mehr.

Dann hast du bei 25 Personen den Regler „Zeit seit dem Lüften“ in 5-Minuten-Schritten bewegt. Anschließend hast du bei 20 Minuten den Regler „Personen im Raum“ verstellt. Unter den Reglern stand jeweils der CO₂-Gehalt mit dem Hinweis „Luft in Ordnung“ oder „Lüften!“:

<table><tr><th>Personen</th><th>Zeit</th><th>CO₂-Gehalt</th><th>Hinweis</th></tr><tr><td>25</td><td>15 min</td><td>963 ppm</td><td>Luft in Ordnung</td></tr><tr><td>25</td><td>20 min</td><td>1150 ppm</td><td>Lüften!</td></tr><tr><td>20</td><td>20 min</td><td>1000 ppm</td><td>Luft in Ordnung</td></tr><tr><td>21</td><td>20 min</td><td>1030 ppm</td><td>Lüften!</td></tr></table>

Der genaue Wert bei 15 Minuten ist 962,5 ppm; die Anzeige rundet auf ganze ppm. In der Ansicht „Diagramm“ steigt der Gehalt als gerade Linie an. Eine gestrichelte Linie markiert die Grenze von 1000 ppm.`,
    zh: `你看到了一间 200 m³ 的教室。小人代表房间里的人，房间里的一层色雾随 CO₂ 含量升高从绿色变成红色。刚通完风时含量是 400 **ppm**。模型完全不考虑换气：门窗都关得严严实实。

你先猜了一下：房间里从 15 人变成 30 人会怎样？**增加量**加倍。30 分钟内，15 人使含量增加 675 ppm，30 人使含量增加 1350 ppm。

然后在 25 人时，你以每档 5 分钟移动滑块“通风后的时间”。接着在 20 分钟时，你调节滑块“房间里的人数”。滑块下面每次都显示 CO₂ 含量，并提示“空气良好”或“该通风了！”：

<table><tr><th>人数</th><th>时间</th><th>CO₂ 含量</th><th>提示</th></tr><tr><td>25</td><td>15 min</td><td>963 ppm</td><td>空气良好</td></tr><tr><td>25</td><td>20 min</td><td>1150 ppm</td><td>该通风了！</td></tr><tr><td>20</td><td>20 min</td><td>1000 ppm</td><td>空气良好</td></tr><tr><td>21</td><td>20 min</td><td>1030 ppm</td><td>该通风了！</td></tr></table>

15 分钟时的精确值是 962.5 ppm，显示时四舍五入到整数。在“图表”视图里，含量沿一条直线上升。一条虚线标出 1000 ppm 这条界线。`,
    en: `You saw a classroom of 200 m³. Small figures show the people, and a coloured haze in the room changes from green to red as the CO₂ content rises. At the start, right after airing, the content is 400 **ppm**. The model has no air exchange at all: window and door stay tightly shut.

First you guessed what happens when 30 people instead of 15 sit in the room: the **rise** doubles. In 30 minutes, 15 people would add 675 ppm, 30 people would add 1350 ppm.

Then, with 25 people, you moved the slider “Time since airing” in 5-minute steps. After that, at 20 minutes, you changed the slider “People in the room”. Below the sliders you could read the CO₂ content with the note “air is fine” or “time to air the room!”:

<table><tr><th>People</th><th>Time</th><th>CO₂ content</th><th>Note</th></tr><tr><td>25</td><td>15 min</td><td>963 ppm</td><td>air is fine</td></tr><tr><td>25</td><td>20 min</td><td>1150 ppm</td><td>time to air the room!</td></tr><tr><td>20</td><td>20 min</td><td>1000 ppm</td><td>air is fine</td></tr><tr><td>21</td><td>20 min</td><td>1030 ppm</td><td>time to air the room!</td></tr></table>

The exact value at 15 minutes is 962.5 ppm; the display rounds to whole ppm. In the "Diagram" view the content rises as a straight line. A dashed line marks the limit of 1000 ppm.`
  },
  why: {
    de: `**Woher kommt das CO₂?** Deine Körperzellen gewinnen Energie, indem sie vor allem Traubenzucker mit Sauerstoff umsetzen. Dabei entstehen Kohlenstoffdioxid und Wasser. Das Blut bringt das CO₂ zur Lunge, und du atmest es aus. Ausgeatmete Luft enthält rund 4 % CO₂, etwa 100-mal so viel wie die 0,04 % im Modell für Außenluft.

**Was bedeutet ppm?** Die Abkürzung steht für „parts per million“, also Teile pro Million. 1 ppm CO₂ heißt: In einer Million Liter Luft ist 1 Liter CO₂. Weil 1 % genau 10 000 ppm sind, entsprechen 400 ppm also 0,04 %.

**Warum zählt das Raumvolumen?** 1 L CO₂, verteilt auf 200 000 L Luft, entsprechen 5 Litern in einer Million Litern, also 5 ppm. Im doppelt so großen Raum wäre derselbe Liter doppelt so stark verdünnt und würde den Gehalt nur halb so stark erhöhen: um 2,5 ppm.

**Vergleich:** Gib einen Löffel Sirup in ein Glas Wasser, und es schmeckt deutlich süß. In einem Eimer Wasser merkst du ihn viel weniger. Jede weitere Person ist wie ein weiterer Löffel.

**Warum eine Gerade?** Jede Person gibt in jeder Minute ungefähr gleich viel CO₂ ab. Wenn nichts entweicht, kommt in jeder Minute dieselbe Menge dazu. Deshalb ist der Anstieg [[proportional|proportional]] zur Zeit und zur Personenzahl. Achtung: Proportional ist nur der **Anstieg** über 400 ppm, nicht der gesamte Gehalt.

**Wie verteilt sich das Gas?** CO₂ ist zwar dichter als Luft. Aber die Luft im Klassenzimmer wird ständig durch Wärme und Bewegung durchmischt. Deshalb rechnet das Modell mit überall gleichem Gehalt.

**Die Grenze 1000 ppm** ist ein Richtwert für Innenräume. Bei 1001 ppm passiert nicht plötzlich etwas. Der Wert zeigt aber an, dass die Luft verbraucht ist und frische Luft nötig wird.`,
    zh: `**CO₂ 从哪里来？** 你的体细胞主要靠葡萄糖与氧气反应来获得能量，同时生成二氧化碳和水。血液把 CO₂ 带到肺部，你再把它呼出去。呼出的气体约含 4 % CO₂，大约是模型中室外空气 0.04 % 的 100 倍。

**ppm 是什么意思？** 它是英文 “parts per million” 的缩写，即百万分之一。1 ppm CO₂ 表示：一百万升空气里有 1 升 CO₂。因为 1 % 正好是 10 000 ppm，所以 400 ppm 就是 0.04 %。

**为什么房间体积很重要？** 1 L CO₂ 分散到 200 000 L 空气中，占百万分之 5，即 5 ppm。在两倍大的房间里，同样这 1 升只让含量升高一半：2.5 ppm。

**比方：** 一勺糖浆放进一杯水里，喝起来明显很甜；放进一桶水里就淡得多。每多一个人，就像多加一勺。

**为什么是直线？** 每个人每分钟呼出的 CO₂ 大致一样多。如果什么都不漏出去，每分钟增加的量就相同。所以增加量与时间、人数[[proportional]]。注意：成正比的只是超出 400 ppm 的**增加量**，不是总含量。

**气体怎样分布？** CO₂ 虽然比空气密度大，但教室里的空气一直被热流和人的活动搅匀。所以模型认为各处含量相同。

**1000 ppm 这条界线**是室内空气的参考值。到 1001 ppm 时并不会突然发生什么，但这个数值表明空气已经不新鲜，需要换气了。`,
    en: `**Where does the CO₂ come from?** Your body cells get energy mainly by reacting glucose with oxygen. This produces carbon dioxide and water. The blood carries the CO₂ to the lungs, and you breathe it out. Exhaled air contains about 4 % CO₂, about 100 times as much as the 0.04 % that the model uses for outdoor air.

**What does ppm mean?** It stands for “parts per million”. 1 ppm of CO₂ means: in a million litres of air there is 1 litre of CO₂. Since 1 % is exactly 10,000 ppm, 400 ppm is 0.04 %.

**Why does the volume of the room matter?** 1 L of CO₂ spread over 200,000 L of air makes 5 litres in every one million litres, that is 5 ppm. In a room twice as large the same litre raises the content only half as much: 2.5 ppm.

**Comparison:** put a spoonful of syrup into a glass of water and it tastes clearly sweet. In a bucket of water you notice it much less. Each further person is like another spoonful.

**Why a straight line?** Each person gives off about the same amount of CO₂ every minute. If nothing escapes, the same amount is added every minute. So the rise is [[proportional|proportional]] to the time and to the number of people. Careful: only the **rise** above 400 ppm is proportional, not the total content.

**How does the gas spread?** CO₂ is denser than air. But the air in a classroom is constantly mixed by warmth and movement. That is why the model takes the same content everywhere.

**The limit of 1000 ppm** is a guide value for indoor rooms. Nothing happens suddenly at 1001 ppm. But the value shows that the air is used up and fresh air is needed.`
  },
  formula: {
    intro: {
      de: 'Ohne Luftaustausch addiert man zum Anfangswert den Anteil des ausgeatmeten CO₂ am Raumvolumen:',
      zh: '不换气时，在初始值上加上呼出的 CO₂ 占房间体积的份额：',
      en: 'Without air exchange you add to the starting value the share of the exhaled CO₂ in the room volume:'
    },
    eq: {
      de: 'c = c₀ + (n · a · t : V) · 1 000 000 ppm',
      zh: 'c = c₀ + (n · a · t ÷ V) · 1 000 000 ppm',
      en: 'c = c₀ + (n · a · t : V) · 1,000,000 ppm'
    },
    read: {
      de: 'c gleich c null plus n mal a mal t durch V, mal eine Million ppm.',
      zh: 'c 等于 c₀ 加上 n 乘 a 乘 t 除以 V，再乘一百万 ppm。',
      en: 'c equals c zero plus n times a times t divided by V, times one million ppm.'
    },
    symbols: [
      ['c', { de: 'CO₂-Gehalt in ppm', zh: 'CO₂ 含量，单位 ppm', en: 'CO₂ content in ppm' }],
      ['c₀', { de: 'Anfangsgehalt, hier 400 ppm', zh: '初始含量，这里是 400 ppm', en: 'starting content, here 400 ppm' }],
      ['n', { de: 'Anzahl der Personen', zh: '人数', en: 'number of people' }],
      ['a', { de: 'CO₂ pro Person und Stunde, hier 18 L/h', zh: '每人每小时呼出的 CO₂，这里是 18 L/h', en: 'CO₂ per person and hour, here 18 L/h' }],
      ['t', { de: 'Zeit in h', zh: '时间，单位 h', en: 'time in h' }],
      ['V', { de: 'Raumvolumen in L, hier 200 000 L', zh: '房间体积，单位 L，这里是 200 000 L', en: 'room volume in L, here 200,000 L' }]
    ],
    example: {
      de: `25 Personen, 20 min = 1/3 h: Sie atmen 25 · 18 L/h · 1/3 h = 150 L CO₂ aus. 150 L : 200 000 L = 0,00075, das sind 750 ppm. Zusammen: c = 400 ppm + 750 ppm = 1150 ppm.

**Umgekehrt:** Wie viele Personen dürfen 20 Minuten im Raum sein? Der Spielraum ist 1000 ppm − 400 ppm = 600 ppm, also 120 L CO₂. Eine Person liefert in dieser Zeit 6 L. Also 120 L : 6 L = 20 Personen.`,
      zh: `25 人，20 min = 1/3 h：他们呼出 25 · 18 L/h · 1/3 h = 150 L CO₂。150 L ÷ 200 000 L = 0.00075，即 750 ppm。合计：c = 400 ppm + 750 ppm = 1150 ppm。

**反过来算：** 要在房间里待 20 分钟，最多可以有多少人？余量是 1000 ppm − 400 ppm = 600 ppm，相当于 120 L CO₂。一个人在这段时间呼出 6 L。所以 120 L ÷ 6 L = 20 人。`,
      en: `25 people, 20 min = 1/3 h: they breathe out 25 · 18 L/h · 1/3 h = 150 L of CO₂. 150 L : 200,000 L = 0.00075, that is 750 ppm. Altogether: c = 400 ppm + 750 ppm = 1150 ppm.

**The other way round:** how many people may be in the room for 20 minutes? The headroom is 1000 ppm − 400 ppm = 600 ppm, that is 120 L of CO₂. One person gives 6 L in this time. So 120 L : 6 L = 20 people.`
    },
    deeper: {
      de: `**Wie viel Masse ist das?** Bei Raumbedingungen nimmt 1 mol Gas etwa 24 L ein ([[molares_volumen|molares Volumen]]). 18 L CO₂ sind also 0,75 mol. Mit 44 g/mol sind das 33 g pro Person und Stunde.

**Mit ständiger Lüftung:** Strömt gleichmäßig Frischluft durch den gut durchmischten Raum, steigt der Gehalt nicht endlos. Er nähert sich einem Wert, bei dem so viel CO₂ abfließt, wie neu entsteht. Für 25 Personen und höchstens 1000 ppm braucht man 25 · 18 L/h : 0,0006 = 750 000 L Frischluft pro Stunde, also 30 m³ je Person und Stunde.`,
      zh: `**这有多少质量？** 在室内条件下，1 mol 气体约占 24 L（[[molares_volumen]]）。所以 18 L CO₂ 是 0.75 mol。按 44 g/mol 计算，就是每人每小时 33 g。

**持续通风时：** 如果新鲜空气均匀地流过混合良好的房间，含量不会无限上升，而是趋近一个数值：这时排出的 CO₂ 和新产生的一样多。要让 25 人的房间最多 1000 ppm，每小时需要 25 · 18 L/h ÷ 0.0006 = 750 000 L 新鲜空气，即每人每小时 30 m³。`,
      en: `**How much mass is that?** Under room conditions 1 mol of gas takes up about 24 L ([[molares_volumen|molar volume]]). So 18 L of CO₂ are 0.75 mol. With 44 g/mol that is 33 g per person and hour.

**With constant ventilation:** if fresh air flows steadily through the well-mixed room, the content does not rise for ever. It approaches a value at which as much CO₂ leaves as is newly produced. For 25 people and at most 1000 ppm you need 25 · 18 L/h : 0.0006 = 750,000 L of fresh air per hour, that is 30 m³ per person and hour.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so viele Personen, also doppelt so hoher CO₂-Gehalt.“', zh: '“人数加倍，CO₂ 含量就加倍。”', en: '"Twice as many people, so twice the CO₂ content."' },
      fix: {
        de: 'Nur der Anstieg verdoppelt sich. Die 400 ppm der frischen Luft sind schon vorher da. Nach 30 Minuten hat man mit 15 Personen 1075 ppm, mit 30 Personen 1750 ppm.',
        zh: '加倍的只是增加量。新鲜空气里原有的 400 ppm 一开始就在那里。30 分钟后，15 人时是 1075 ppm，30 人时是 1750 ppm。',
        en: 'Only the rise doubles. The 400 ppm of fresh air are there from the start. After 30 minutes there are 1075 ppm with 15 people and 1750 ppm with 30 people.'
      }
    },
    {
      claim: { de: '„CO₂ ist schwer und liegt nur am Boden. Oben ist die Luft frisch.“', zh: '“CO₂ 重，只沉在地面，上面的空气是新鲜的。”', en: '"CO₂ is heavy and stays on the floor. Higher up the air is fresh."' },
      fix: {
        de: 'In einem bewohnten Raum wird die Luft ständig durchmischt. Einmal gemischte Gase trennen sich nicht wieder von selbst. Nur wo viel CO₂ in ruhige Luft strömt, etwa in einem Gärkeller, kann es sich unten sammeln.',
        zh: '有人活动的房间里，空气一直在混合。气体一旦混匀，就不会自己重新分开。只有大量 CO₂ 涌进静止空气的地方，例如发酵地窖，它才可能积在底部。',
        en: 'In an occupied room the air is mixed all the time. Once mixed, gases do not separate again by themselves. Only where a lot of CO₂ flows into still air, for example in a fermentation cellar, can it collect at the bottom.'
      }
    },
    {
      claim: { de: '„Solange ich nichts rieche, ist die Luft in Ordnung.“', zh: '“只要闻不到异味，空气就没问题。”', en: '"As long as I smell nothing, the air is fine."' },
      fix: {
        de: 'CO₂ ist farblos und geruchlos. Außerdem gewöhnt sich die Nase an verbrauchte Luft. Verlässlich ist eine Messung.',
        zh: 'CO₂ 无色无味，而且鼻子会习惯污浊的空气。可靠的办法是测量。',
        en: 'CO₂ is colourless and odourless. Besides, your nose gets used to stale air. A measurement is reliable.'
      }
    }
  ],
  life: {
    de: `**CO₂-Ampel:** In manchen Klassenzimmern und Büros hängen Messgeräte, die mit farbigem Licht anzeigen, wann gelüftet werden soll. Am CO₂ erkennt man, wie viel ausgeatmete Luft noch im Raum ist.

**Stoßlüften:** Ein paar Minuten mit weit offenen Fenstern tauschen viel Luft aus. Wände und Möbel kühlen in der kurzen Zeit kaum ab. Am besten wirkt Querlüften mit offenen Fenstern auf gegenüberliegenden Seiten.

**Echte Räume** sind nie ganz dicht, und kleine Kinder atmen weniger CO₂ aus als Erwachsene. Außerdem liegt die Außenluft heute schon etwas über 400 ppm. Die Zahlen des Modells sind deshalb eine Abschätzung.

**Wie geht es weiter?** Hier hast du untersucht, was in der Luft steckt. Im nächsten Experiment geht es um das, was in einer Flasche steckt: „Calcium im Mineralwasser: das Etikett lesen“.`,
    zh: `**CO₂ 指示灯：** 有些教室和办公室挂着测量仪，用彩色灯光提示什么时候该通风。从 CO₂ 可以看出房间里还留着多少呼出过的空气。

**开窗快速通风：** 把窗户大开几分钟，就能换掉大量空气。时间短，墙壁和家具几乎不会变凉。两侧相对的窗户同时打开形成穿堂风，效果最好。

**真实的房间**从来不是完全密封的，小孩子呼出的 CO₂ 也比成年人少。另外，如今室外空气已经略高于 400 ppm。所以模型的数字只是估算。

**接下来：** 这里你研究了空气里有什么。下一个实验研究瓶子里有什么：“矿泉水中的钙：读懂标签”。`,
    en: `**CO₂ traffic light:** some classrooms and offices have measuring devices that show with coloured light when the room should be aired. CO₂ tells you how much exhaled air is still in the room.

**Short, wide airing:** a few minutes with the windows wide open exchange a lot of air. Walls and furniture hardly cool down in that short time. Cross-ventilation with open windows on opposite sides works best.

**Real rooms** are never completely tight, and small children breathe out less CO₂ than adults. Also, outdoor air today is already a little above 400 ppm. So the numbers of the model are an estimate.

**What next?** Here you looked at what is in the air. The next experiment is about what is in a bottle: "Calcium in mineral water: reading the label".`
  },
  quiz: [
    {
      q: { de: '10 Personen sitzen 30 Minuten in einem dichten Raum mit 200 m³ (18 L CO₂ pro Person und Stunde, Start bei 400 ppm). Welcher Gehalt ergibt sich?', zh: '10 个人在一间 200 m³ 的密闭房间里坐 30 分钟（每人每小时 18 L CO₂，初始 400 ppm）。含量是多少？', en: '10 people sit for 30 minutes in a tight room of 200 m³ (18 L of CO₂ per person and hour, start at 400 ppm). What content results?' },
      options: [
        { de: '850 ppm', zh: '850 ppm', en: '850 ppm' },
        { de: '450 ppm', zh: '450 ppm', en: '450 ppm' },
        { de: '1300 ppm', zh: '1300 ppm', en: '1300 ppm' }
      ],
      answer: 0,
      explain: { de: '10 · 18 L/h · 0,5 h = 90 L. Bei 5 ppm je Liter sind das 450 ppm Anstieg, zusammen 850 ppm.', zh: '10 · 18 L/h · 0.5 h = 90 L。每升 5 ppm，增加 450 ppm，合计 850 ppm。', en: '10 · 18 L/h · 0.5 h = 90 L. At 5 ppm per litre that is a rise of 450 ppm, altogether 850 ppm.' }
    },
    {
      q: { de: 'Gleiche Personenzahl und gleiche Zeit, aber der dichte Raum hat 400 m³ statt 200 m³. Was gilt für den Anstieg?', zh: '人数和时间相同，但密闭房间是 400 m³ 而不是 200 m³。增加量怎样？', en: 'Same number of people and same time, but the tight room has 400 m³ instead of 200 m³. What is true for the rise?' },
      options: [
        { de: 'Er ist halb so groß.', zh: '变为一半。', en: 'It is half as large.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Er ist doppelt so groß.', zh: '变为两倍。', en: 'It is twice as large.' }
      ],
      answer: 0,
      explain: { de: 'Dieselbe CO₂-Menge verteilt sich auf doppelt so viel Luft. Der Anstieg ist umgekehrt proportional zum Raumvolumen.', zh: '同样多的 CO₂ 分散到两倍的空气里。增加量与房间体积成反比。', en: 'The same amount of CO₂ spreads over twice as much air. The rise is inversely proportional to the room volume.' }
    },
    {
      q: { de: '30 Personen sitzen in dem dichten Raum mit 200 m³ (18 L CO₂ pro Person und Stunde, Start bei 400 ppm). Wie lange dauert es bis genau 1000 ppm?', zh: '30 个人坐在那间 200 m³ 的密闭房间里（每人每小时 18 L CO₂，初始 400 ppm）。多久正好达到 1000 ppm？', en: '30 people sit in the tight room of 200 m³ (18 L of CO₂ per person and hour, start at 400 ppm). How long does it take to reach exactly 1000 ppm?' },
      options: [
        { de: 'gut 13 Minuten', zh: '13 分钟多一点', en: 'a little over 13 minutes' },
        { de: 'gut 22 Minuten', zh: '22 分钟多一点', en: 'a little over 22 minutes' },
        { de: 'gut 33 Minuten', zh: '33 分钟多一点', en: 'a little over 33 minutes' }
      ],
      answer: 0,
      explain: { de: '30 Personen erhöhen den Gehalt um 30 · 1,5 ppm = 45 ppm pro Minute. 600 ppm : 45 ppm pro Minute ≈ 13,3 Minuten.', zh: '30 人每分钟使含量升高 30 · 1.5 ppm = 45 ppm。600 ppm ÷ 每分钟 45 ppm ≈ 13.3 分钟。', en: '30 people raise the content by 30 · 1.5 ppm = 45 ppm per minute. 600 ppm : 45 ppm per minute ≈ 13.3 minutes.' }
    }
  ],
  ledger: [
    { v: 675, calc: () => 1.5 * 15 * 30, note: 'rise, 15 people, 30 min' },
    { v: 1350, calc: () => 1.5 * 30 * 30, note: 'rise, 30 people, 30 min' },
    { v: 963, calc: () => Math.round(400 + 1.5 * 25 * 15), note: 'display 25 people 15 min' },
    { v: 962.5, calc: () => 400 + 1.5 * 25 * 15, note: 'unrounded' },
    { v: 1150, calc: () => 400 + 1.5 * 25 * 20, note: '25 people 20 min' },
    { v: 1000, calc: () => 400 + 1.5 * 20 * 20, note: '20 people 20 min' },
    { v: 1030, calc: () => 400 + 1.5 * 21 * 20, note: '21 people 20 min' },
    { v: 100, calc: () => 4 / 0.04, note: 'ratio exhaled / outdoor' },
    { v: 10000, calc: () => 1e6 / 100, note: 'ppm per percent' },
    { v: 0.04, calc: () => 400 / 10000, note: 'percent' },
    { v: 5, calc: () => 1 / 200000 * 1e6, note: 'ppm per litre' },
    { v: 2.5, calc: () => 1 / 400000 * 1e6, note: 'ppm per litre, double room' },
    { v: 150, calc: () => 25 * 18 / 3, note: 'litres CO₂' },
    { v: 0.00075, calc: () => 150 / 200000, note: 'volume share' },
    { v: 750, calc: () => 150 / 200000 * 1e6, note: 'rise ppm' },
    { v: 600, calc: () => 1000 - 400, note: 'headroom ppm' },
    { v: 120, calc: () => 600 / 1e6 * 200000, note: 'headroom litres' },
    { v: 6, calc: () => 18 / 3, note: 'litres per person in 20 min' },
    { v: 0.75, calc: () => 18 / 24, note: 'mol CO₂' },
    { v: 33, calc: () => 18 / 24 * 44, note: 'g CO₂ per person and hour' },
    { v: 0.0006, calc: () => 600 / 1e6, note: 'allowed volume share' },
    { v: 750000, calc: () => 25 * 18 / 0.0006, note: 'fresh air L/h' },
    { v: 30, calc: () => 25 * 18 / 0.0006 / 25 / 1000, note: 'm³ per person and hour' },
    { v: 1075, calc: () => 400 + 1.5 * 15 * 30, note: '15 people 30 min' },
    { v: 1750, calc: () => 400 + 1.5 * 30 * 30, note: '30 people 30 min' },
    { v: 850, calc: () => 400 + 1.5 * 10 * 30, note: 'quiz 1' },
    { v: 90, calc: () => 10 * 18 * 0.5, note: 'quiz 1 litres' },
    { v: 450, calc: () => 90 * 5, note: 'quiz 1 rise' },
    { v: 45, calc: () => 30 * 1.5, note: 'quiz 3 ppm per minute' },
    { v: 13.3, calc: () => 600 / 45, approx: true, note: 'quiz 3 minutes' }
  ]
});
