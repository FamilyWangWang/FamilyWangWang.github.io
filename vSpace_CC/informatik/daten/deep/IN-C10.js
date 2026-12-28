/* IN-C10 · Wissen: Rundreise */
Lab.deep({
  id: 'IN-C10',
  lead: {
    de: 'Alle Orte einmal besuchen und wieder nach Hause, auf dem kürzesten Weg: leicht zu erklären, leicht zu zeichnen und doch eine der härtesten Nüsse der Informatik.',
    zh: '每个地方去一次再回家，路程最短：说起来简单，画起来也简单，却是信息学里最难啃的骨头之一。',
    en: 'Visit every town once and return home by the shortest route: easy to explain, easy to draw and yet one of the hardest nuts of computing.'
  },
  seen: {
    de: 'Sieben Orte, verschiedene Rundreisen:\n\n<table><tr><th>Rundreise</th><th>Länge</th></tr><tr><td>verknotet, mit 3 Kreuzungen</td><td>354 km</td></tr><tr><td>entwirrt, ohne Kreuzung</td><td>267 km</td></tr><tr><td>immer zum nächsten Ort</td><td>267 km</td></tr><tr><td>die kürzeste</td><td>224 km</td></tr></table>\n\nZahl der möglichen Reisen: 12 bei 5 Orten, 60 bei 6, 360 bei 7, 181 440 bei 10.',
    zh: '七个地方，不同的环游路线：\n\n<table><tr><th>环游路线</th><th>长度</th></tr><tr><td>缠在一起，3 处交叉</td><td>354 km</td></tr><tr><td>解开后，没有交叉</td><td>267 km</td></tr><tr><td>总去最近的地方</td><td>267 km</td></tr><tr><td>最短的</td><td>224 km</td></tr></table>\n\n可能的路线数：5 个地方 12 种，6 个 60 种，7 个 360 种，10 个 181 440 种。',
    en: 'Seven towns, different round trips:\n\n<table><tr><th>round trip</th><th>length</th></tr><tr><td>tangled, with 3 crossings</td><td>354 km</td></tr><tr><td>untangled, without a crossing</td><td>267 km</td></tr><tr><td>always to the nearest town</td><td>267 km</td></tr><tr><td>the shortest</td><td>224 km</td></tr></table>\n\nNumber of possible trips: 12 with 5 towns, 60 with 6, 360 with 7, 181,440 with 10.'
  },
  why: {
    de: '**Wie zählt man die Rundreisen?** Der Start steht fest. Bei 5 Orten hast du danach 4 zur Wahl, dann 3, dann 2, dann 1: 4 · 3 · 2 · 1 = 24. Aber jede Reise ist hier doppelt gezählt, einmal vorwärts und einmal rückwärts. Beide sind gleich lang. Also 12.\n\n**Warum wächst die Zahl so furchtbar?** Beim Rucksack verdoppelt jedes neue Ding die Arbeit. Hier ist es schlimmer: Vom 10. zum 11. Ort wird sie 10-mal so groß, vom 20. zum 21. schon 20-mal. Der Faktor wächst selbst mit.\n\n**Warum ist die Aufgabe vom Navi so viel leichter?** Das Navi sucht einen Weg von A nach B und darf Orte auslassen. Ist der beste Weg zu einer Kreuzung gefunden, bleibt er der beste, egal, was danach kommt. So kann man sich Schritt für Schritt vorarbeiten. Bei der Rundreise hängt alles zusammen: Welcher Ort jetzt gut ist, hängt davon ab, welche noch fehlen.\n\n**Warum macht das Entwirren immer kürzer?** Zwei Wege, die sich kreuzen, sind die Diagonalen eines Vierecks. Vom Kreuzungspunkt aus kannst du zwei Dreiecke sehen. In jedem ist die direkte Seite kürzer als der Umweg über den Kreuzungspunkt. Zusammen sind also zwei gegenüberliegende Seiten immer kürzer als die beiden Diagonalen.\n\n**Und warum passt es danach noch zu einer Rundreise?** Man schneidet die zwei gekreuzten Wege durch, dreht das Stück dazwischen um und klebt wieder zusammen. Auf dem gedrehten Stück fährt man einfach andersherum. Alle Orte kommen weiterhin genau einmal vor.\n\n**Warum hört das Entwirren bei 267 km auf?** Weil keine Kreuzung mehr da ist. Man darf aber auch zwei Wege tauschen, die sich nicht kreuzen, sobald es kürzer wird. Hier kommt man so mit zwei Tauschen über 241 auf 224 km. Bei vielen Orten bleibt man trotzdem oft stecken. Man sitzt dann auf einem Hügel: Jeder kleine Schritt führt hinunter, obwohl nebenan ein höherer Berg steht. Man nennt das ein **lokales Optimum**.\n\n**Wie kommt man von so einem Hügel weg?** Man fängt mehrmals mit verschiedenen Reisen an und behält die beste. Oder man lässt am Anfang ab und zu auch Verschlechterungen zu und wird dann immer strenger. Das hat man sich vom Abkühlen von Metall abgeschaut. Auch Ameisen dienten als Vorbild: Viele kleine Sucher legen Duftspuren, und kurze Wege duften stärker.\n\n**Woher weiß man, wie gut eine Lösung ist, wenn man die beste nicht kennt?** Man rechnet eine Zahl aus, die sicher zu klein ist. Jeder Ort muss zum Beispiel mindestens mit seinen zwei nächsten Nachbarn verbunden werden. Liegt die eigene Reise nur 3 % über so einer Untergrenze, kann sie höchstens 3 % schlechter sein als die beste.\n\n**Wie weit kommt man heute?** Mit klugem Ausschließen hat man Rundreisen mit über 80 000 Orten beweisbar optimal gelöst. Das dauerte aber viele Jahre Rechenzeit. Für den Alltag reichen gute Näherungen, die in Sekunden fertig sind.\n\n**Warum sind die Fachleute so an dieser Aufgabe interessiert?** Sie gehört zu einer Familie von Tausenden schweren Problemen, die alle zusammenhängen. Fände jemand für **eines** davon ein immer schnelles Verfahren, hätte man eines für alle. Ob es das geben kann, ist die berühmte Frage „P gegen NP“. Auf die Antwort ist eine Million Dollar ausgesetzt.',
    zh: '**怎样数环游路线？** 起点固定。5 个地方时，接下来有 4 个可选，然后 3 个、2 个、1 个：4 · 3 · 2 · 1 = 24。但每条路线在这里算了两遍，正着走一遍，反着走一遍，长度相同。所以是 12。\n\n**为什么数目增长得这么可怕？** 背包问题里，每多一件物品，工作量翻倍。这里更糟：从第 10 个到第 11 个地方，变成 10 倍；从第 20 个到第 21 个，变成 20 倍。连倍数自己也在增长。\n\n**导航的问题为什么容易得多？** 导航找从 A 到 B 的路，可以略过一些地方。到某个路口的最好走法一旦找到，不管后面怎样，它都是最好的，所以可以一步步推进。而环游里样样都互相牵连：现在去哪里好，取决于还剩哪些没去。\n\n**为什么解开交叉总会变短？** 交叉的两段路是一个四边形的对角线。从交点看，有两个三角形，每个三角形里，直接走那条边都比绕过交点短。所以一组对边加起来，总比两条对角线短。\n\n**解开后为什么仍是一条环游路线？** 把交叉的两段剪断，把中间那一截掉个头，再接回去。在掉头的那截上，只是反着走。每个地方仍然正好去一次。\n\n**为什么解到 267 km 就停了？** 因为已经没有交叉了。不过，不交叉的两段路也可以交换，只要能变短就行。这里交换两次，就能经过 241 km 降到 224 km。地点很多时，还是常常会卡住，就像站在一个小山丘上：往哪边迈一小步都是下坡，虽然旁边就有一座更高的山。这叫做**局部最优**。\n\n**怎样离开这样的山丘？** 用不同的路线多次重新开始，留下最好的。或者一开始偶尔也允许变差，之后越来越严格，这是从金属慢慢冷却中学来的。蚂蚁也是榜样：许多小小的搜索者留下气味，路越短，气味越浓。\n\n**不知道最好的解，怎么知道自己的解有多好？** 可以算出一个肯定偏小的数。比如每个地方至少要和离它最近的两个相连。如果自己的路线只比这个下限多 3 %，那它最多比最好的差 3 %。\n\n**今天能做到什么程度？** 靠聪明的排除法，人们已经解出 80 000 多个地方的环游，并证明是最优的，但花了很多年的计算时间。日常使用，几秒钟就能得到的近似解已经足够。\n\n**专家为什么对它这么感兴趣？** 它属于一个有几千个难题的大家族，这些难题全都互相关联。只要有人为其中**一个**找到总是很快的方法，就等于为所有的都找到了。这样的方法是否存在，就是著名的“P 对 NP”问题。答案悬赏一百万美元。',
    en: '**How do you count the round trips?** The start is fixed. With 5 towns you then have 4 to choose from, then 3, then 2, then 1: 4 · 3 · 2 · 1 = 24. But every trip is counted twice here, once forwards and once backwards. Both are equally long. So 12.\n\n**Why does the number grow so terribly?** With the rucksack every new thing doubles the work. Here it is worse: from the 10th to the 11th town it becomes 10 times as large, from the 20th to the 21st already 20 times. The factor itself grows too.\n\n**Why is the satnav problem so much easier?** The satnav looks for a way from A to B and may leave out towns. Once the best way to a junction has been found, it stays the best, no matter what comes after. So you can work your way forward step by step. In the round trip everything hangs together: which town is good now depends on which are still missing.\n\n**Why does untangling always make it shorter?** Two roads that cross are the diagonals of a quadrilateral. From the crossing point you can see two triangles. In each of them the direct side is shorter than the detour via the crossing point. So together two opposite sides are always shorter than the two diagonals.\n\n**And why is it still a round trip afterwards?** You cut the two crossed roads, turn the piece in between round and glue it together again. On the turned piece you simply drive the other way. All the towns still occur exactly once.\n\n**Why does the untangling stop at 267 km?** Because there is no crossing left. But you may also exchange two roads that do not cross, as soon as it gets shorter. Here two exchanges take you via 241 to 224 km. With many towns you often get stuck all the same. You are then sitting on a hill: every small step leads down, although there is a higher mountain next door. This is called a **local optimum**.\n\n**How do you get away from such a hill?** You start several times with different trips and keep the best. Or at the beginning you allow things to get worse now and then, and become stricter and stricter. This was copied from the cooling of metal. Ants served as a model too: many small searchers lay scent trails, and short ways smell more strongly.\n\n**How do you know how good a solution is if you do not know the best one?** You work out a number that is certainly too small. For example, every town has to be connected at least with its two nearest neighbours. If your own trip is only 3 % above such a lower limit, it can be at most 3 % worse than the best.\n\n**How far do people get today?** By clever ruling out, round trips with over 80,000 towns have been solved and proved to be optimal. But that took many years of computing time. For everyday use good approximations are enough, and they are ready in seconds.\n\n**Why are the experts so interested in this task?** It belongs to a family of thousands of hard problems that are all connected. If someone found an always fast method for **one** of them, there would be one for all. Whether this can exist is the famous question "P versus NP". A million dollars is offered for the answer.'
  },
  formula: {
    intro: { de: 'Wie viele Rundreisen gibt es bei n Orten?', zh: 'n 个地方有多少种环游？', en: 'How many round trips are there with n towns?' },
    eq: { de: 'Rundreisen = (n − 1) · (n − 2) · … · 2 · 1 : 2', zh: '环游数 = (n − 1) · (n − 2) · … · 2 · 1 : 2', en: 'round trips = (n − 1) · (n − 2) · … · 2 · 1 : 2' },
    read: {
      de: 'Multipliziere alle Zahlen von 1 bis zu einer weniger als der Zahl der Orte. Teile durch 2, weil die Richtung egal ist.',
      zh: '把从 1 到“地点数减一”的所有数相乘。因为方向无所谓，再除以 2。',
      en: 'Multiply all the numbers from 1 up to one less than the number of towns. Divide by 2 because the direction does not matter.'
    },
    symbols: [
      [
        { de: 'n', zh: 'n', en: 'n' },
        { de: 'Zahl der Orte einschließlich Start, mindestens 3', zh: '地点数，包括起点，至少是 3', en: 'number of towns including the start, at least 3' }
      ]
    ],
    example: {
      de: 'Eine Botin hat 8 Orte, der Start ist mitgezählt. Der Computer prüft 1000 Rundreisen pro Sekunde.\n\n1. 7 · 6 · 5 · 4 · 3 · 2 · 1 = 5040\n\n2. Durch 2: 2520 Rundreisen, das sind rund 2,5 Sekunden\n\n3. Bei 12 Orten: 19 958 400 Rundreisen\n\n4. Das dauert 19 958 Sekunden, also etwa 5,5 Stunden\n\nNur vier Orte mehr, und aus Sekunden werden Stunden.',
      zh: '一位快递员要去 8 个地方，起点算在内。计算机每秒检查 1000 种路线。\n\n1. 7 · 6 · 5 · 4 · 3 · 2 · 1 = 5040\n\n2. 除以 2：2520 种，约 2.5 秒\n\n3. 12 个地方：19 958 400 种\n\n4. 需要 19 958 秒，约 5.5 小时\n\n只多四个地方，几秒就变成了几小时。',
      en: 'A courier has 8 towns, counting the start. The computer checks 1000 round trips a second.\n\n1. 7 · 6 · 5 · 4 · 3 · 2 · 1 = 5040\n\n2. Divided by 2: 2520 round trips, that is around 2.5 seconds\n\n3. With 12 towns: 19,958,400 round trips\n\n4. That takes 19,958 seconds, about 5.5 hours\n\nOnly four towns more, and seconds become hours.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Superrechner probiert einfach alles durch.“', zh: '“超级计算机把所有的都试一遍就行。”', en: '"A supercomputer simply tries everything."' },
      fix: {
        de: 'Bei 30 Orten gibt es über 10³⁰ Reisen. Das schafft kein Rechner der Welt.',
        zh: '30 个地方就有超过 10³⁰ 种路线，世界上没有计算机能做到。',
        en: 'With 30 towns there are over 10³⁰ trips. No computer in the world can manage that.'
      }
    },
    {
      claim: { de: '„Ohne Kreuzung heißt am kürzesten.“', zh: '“没有交叉就是最短。”', en: '"Without a crossing means shortest."' },
      fix: {
        de: 'Die kürzeste hat keine Kreuzung. Umgekehrt gilt es nicht, wie die 267 km zeigen.',
        zh: '最短的没有交叉，反过来却不成立，267 km 就是例子。',
        en: 'The shortest has no crossing. The reverse is not true, as the 267 km show.'
      }
    },
    {
      claim: { de: '„Schwer heißt: Man bekommt keine brauchbare Lösung.“', zh: '“难就是得不到能用的解。”', en: '"Hard means that you get no usable solution."' },
      fix: {
        de: 'Schwer ist nur, das Beste **sicher** zu finden. Gute Lösungen gibt es schnell.',
        zh: '难的只是**确保**找到最好的。不错的解很快就能得到。',
        en: 'What is hard is only to find the best **for certain**. Good solutions come quickly.'
      }
    },
    {
      claim: { de: '„Die Länge hängt davon ab, wo man startet.“', zh: '“总长取决于从哪里出发。”', en: '"The length depends on where you start."' },
      fix: {
        de: 'Eine Rundreise ist ein Ring. Von jedem Ort aus ist derselbe Ring gleich lang.',
        zh: '环游是一个圈，从哪个地方出发，同一个圈都一样长。',
        en: 'A round trip is a ring. From every town the same ring is equally long.'
      }
    }
  ],
  life: {
    de: '**Nägel und Faden.** Schlag 8 Nägel in ein Brett und spanne einen Faden als Rundreise. Miss die Länge. Wer aus der Familie schafft es kürzer?\n\n**Einkaufszettel.** Ordne die Einkäufe so, dass du im Supermarkt möglichst wenig läufst. Auch das ist eine Rundreise.\n\n**Bohrmaschine.** Eine Leiterplatte hat Tausende Löcher. Die Maschine fährt sie auf einem fast kürzesten Weg ab und spart so Stunden.\n\n**Menschen sind gut darin.** Zeichne 15 Punkte und verbinde sie nach Gefühl zu einem schönen Ring. Oft liegst du nur wenige Prozent über dem Besten, weil dein Auge Kreuzungen vermeidet.',
    zh: '**钉子和线。** 在木板上钉 8 枚钉子，用线绕成一条环游路线，量一量长度。家里谁能做得更短？\n\n**购物单。** 把要买的东西排好顺序，让自己在超市里走得最少。这也是一条环游路线。\n\n**钻孔机。** 一块电路板有几千个孔。机器沿着几乎最短的路线逐个钻过去，能省下好几个小时。\n\n**人很擅长这个。** 画 15 个点，凭感觉连成一个漂亮的圈。往往只比最好的多百分之几，因为你的眼睛会避开交叉。',
    en: '**Nails and thread.** Hammer 8 nails into a board and stretch a thread as a round trip. Measure the length. Who in the family manages a shorter one?\n\n**Shopping list.** Arrange your shopping so that you walk as little as possible in the supermarket. That is a round trip too.\n\n**Drilling machine.** A circuit board has thousands of holes. The machine goes round them on an almost shortest route and so saves hours.\n\n**People are good at this.** Draw 15 points and connect them by feeling to a nice ring. You are often only a few per cent above the best, because your eye avoids crossings.'
  },
  quiz: [
    {
      q: {
        de: 'Bei 6 Orten gibt es 60 Rundreisen. Wie viele sind es bei 7?',
        zh: '6 个地方有 60 种环游。7 个地方有多少种？',
        en: 'With 6 towns there are 60 round trips. How many are there with 7?'
      },
      options: [{ de: '120', zh: '120', en: '120' }, { de: '70', zh: '70', en: '70' }, { de: '360', zh: '360', en: '360' }],
      answer: 2,
      explain: { de: 'Der neue Ort lässt sich in jede Reise an 6 Stellen einfügen.', zh: '新地点可以插进每条路线的 6 个位置。', en: 'The new town can be inserted into every trip in 6 places.' }
    },
    {
      q: {
        de: 'Ein Programm verbessert eine Reise in kleinen Schritten und findet nichts Besseres mehr. Was weiß man?',
        zh: '一个程序一小步一小步地改进路线，再也找不到更好的了。由此知道什么？',
        en: 'A program improves a trip in small steps and finds nothing better any more. What do you know?'
      },
      options: [
        {
          de: 'Kein kleiner Schritt hilft mehr. Eine ganz andere Reise könnte kürzer sein.',
          zh: '小步改动不再有用，但完全不同的路线可能更短。',
          en: 'No small step helps any more. A completely different trip could be shorter.'
        },
        { de: 'Das ist die kürzeste Reise.', zh: '这就是最短的路线。', en: 'This is the shortest trip.' },
        { de: 'Das Programm hat einen Fehler.', zh: '程序有错误。', en: 'The program has a fault.' }
      ],
      answer: 0,
      explain: { de: 'Das ist ein lokales Optimum.', zh: '这是局部最优。', en: 'This is a local optimum.' }
    },
    {
      q: {
        de: 'Eine Reise ist 210 km lang. Man weiß sicher: Keine ist kürzer als 200 km. Wie viel länger als die beste ist sie höchstens?',
        zh: '一条路线长 210 km。已经确定没有短于 200 km 的。它最多比最好的长多少？',
        en: 'A trip is 210 km long. You know for certain: none is shorter than 200 km. By how much at most is it longer than the best?'
      },
      options: [{ de: '21 %', zh: '21 %', en: '21 %' }, { de: '5 %', zh: '5 %', en: '5 %' }, { de: 'Das kann man nicht sagen.', zh: '没法说。', en: 'You cannot tell.' }],
      answer: 1,
      explain: { de: '10 km von 200 km sind 5 %.', zh: '200 km 中的 10 km 是 5 %。', en: '10 km of 200 km are 5 %.' }
    }
  ],
  ledger: [
    { v: 24, calc: () => 4 * 3 * 2, note: '' },
    { v: 12, calc: () => 24 / 2, note: '' },
    { v: 60, calc: () => 120 / 2, note: '' },
    { v: 360, calc: () => 720 / 2, note: '' },
    { v: 181440, calc: () => 362880 / 2, note: '' },
    { v: 5040, calc: () => 7 * 6 * 5 * 4 * 3 * 2, note: '' },
    { v: 2520, calc: () => 5040 / 2, note: '' },
    { v: 2.5, calc: () => 2520 / 1000, note: '' },
    { v: 19958400, calc: () => 39916800 / 2, note: '' },
    { v: 19958, calc: () => 19958400 / 1000, note: '' },
    { v: 5.5, calc: () => 19958.4 / 3600, note: '' },
    { v: 5, calc: () => 10 / 200 * 100, note: '' },
    { v: 30.6, calc: () => { let l = -Math.log10(2); for (let i = 2; i < 30; i++) l += Math.log10(i); return l; }, note: 'power of ten for 30 towns, text: over 10^30' }
  ]
});
