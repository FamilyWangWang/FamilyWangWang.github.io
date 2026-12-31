/* M-C33 · Wissen: Wasserstrahl aus der Flasche */
Lab.deep({
  id: 'M-C33',
  lead: {
    de: 'Das Wasser schießt so schnell heraus, als wäre es vom Wasserspiegel bis zum Loch frei gefallen.',
    zh: '水喷出的速度，就像它从水面自由下落到小孔一样。',
    en: 'The water shoots out as fast as if it had fallen freely from the surface to the hole.'
  },
  seen: {
    de: '**Loch in 10 cm Höhe**, verschiedene Wasserhöhen darüber:\n\n<table><tr><th>Wasser über dem Loch</th><th>Tempo</th><th>Spritzweite</th></tr><tr><td>10 cm</td><td>1,4 m/s</td><td>20 cm</td></tr><tr><td>20 cm</td><td>1,98 m/s</td><td>28,3 cm</td></tr><tr><td>40 cm</td><td>2,8 m/s</td><td>40 cm</td></tr></table>\n\n**Wasser 40 cm hoch**, Löcher in 10, 20 und 30 cm Höhe: 34,6 cm, 40 cm und 34,6 cm weit.',
    zh: '**小孔高 10 cm**，上方水深不同：\n\n<table><tr><th>孔上方水深</th><th>速度</th><th>射程</th></tr><tr><td>10 cm</td><td>1.4 m/s</td><td>20 cm</td></tr><tr><td>20 cm</td><td>1.98 m/s</td><td>28.3 cm</td></tr><tr><td>40 cm</td><td>2.8 m/s</td><td>40 cm</td></tr></table>\n\n**水深 40 cm**，小孔分别在 10、20 和 30 cm 高：射程 34.6 cm、40 cm 和 34.6 cm。',
    en: '**Hole at a height of 10 cm**, different water heights above it:\n\n<table><tr><th>water above the hole</th><th>speed</th><th>range</th></tr><tr><td>10 cm</td><td>1.4 m/s</td><td>20 cm</td></tr><tr><td>20 cm</td><td>1.98 m/s</td><td>28.3 cm</td></tr><tr><td>40 cm</td><td>2.8 m/s</td><td>40 cm</td></tr></table>\n\n**Water 40 cm deep**, holes at heights of 10, 20 and 30 cm: ranges 34.6 cm, 40 cm and 34.6 cm.'
  },
  why: {
    de: '**Woher hat der Strahl seine Energie?** Läuft ein Löffel Wasser unten heraus, dann fehlt er oben am Wasserspiegel. Es ist, als wäre genau dieser Löffel von oben bis zum Loch hinabgesunken. Seine Lageenergie steckt nun als Bewegungsenergie im Strahl. Das ist dieselbe Rechnung wie beim freien Fall. Deshalb kommt auch dasselbe Tempo heraus. Diesen Zusammenhang fand Evangelista Torricelli im 17. Jahrhundert.\n\n**Warum spielt die Form der Flasche keine Rolle?** Der Druck am Loch hängt nur davon ab, wie hoch das Wasser darüber steht. Eine dünne Röhre und eine breite Tonne mit gleichem Wasserstand spritzen gleich schnell. Die Tonne hält nur viel länger durch.\n\n**Warum gewinnt das mittlere Loch?** Die Weite ist Tempo mal Fallzeit. Beides hängt von einer Höhe ab: das Tempo von der Wasserhöhe **über** dem Loch, die Fallzeit von der Höhe des Lochs **über dem Tisch**. Beide Höhen zusammen ergeben immer 40 cm. Gibst du der einen etwas, nimmst du es der anderen weg. Das Produkt zweier Zahlen mit fester Summe ist am größten, wenn beide gleich sind: 20 · 20 = 400, aber 10 · 30 nur 300 und 5 · 35 nur 175.\n\n**Warum sind 10 cm und 30 cm gleich gut?** Beim unteren Loch stehen 30 cm Wasser darüber und 10 cm Fallhöhe darunter. Beim oberen ist es genau umgekehrt. Für das Produkt ist die Reihenfolge egal. Achte aber auf die Bedingung: Das gilt nur, wenn die Flasche auf der Fläche steht, auf der du misst. Stellst du sie auf einen hohen Schrank, gewinnt ein tieferes Loch.\n\n**Warum dauert das Ende so lange?** Mit dem Wasserspiegel sinkt auch das Tempo. In jeder Sekunde fließt etwas weniger als in der vorigen. Auf den Rest an Zeit bezogen ist es einfach: Ist noch die Hälfte der Zeit übrig, steht noch ein Viertel der Höhe da. Ist noch ein Zehntel der Zeit übrig, dann nur noch ein Hundertstel. Alte Wasseruhren mit geraden Wänden liefen deshalb ungleichmäßig. Manche Gefäße wurden schräg gebaut, unten enger, damit der Spiegel gleichmäßiger sinkt.\n\n**Kommt wirklich so viel Wasser heraus, wie das Loch groß ist?** Nein. Das Wasser strömt von allen Seiten auf das Loch zu und kann nicht um die scharfe Kante biegen. Kurz hinter dem Loch ist der Strahl deshalb schmaler als das Loch selbst. Bei einem scharfkantigen Loch fließt nur etwa 60 % der Menge, die man aus Lochfläche mal Tempo erwarten würde. Das Tempo stimmt trotzdem fast genau.\n\n**Warum muss der Deckel offen sein?** Oben muss Luft nachströmen. Ist die Flasche dicht, wird die Luft über dem Wasser dünner. Bald ist der Druck am Loch innen so groß wie außen, und nichts fließt mehr. Bei einem kleinen Loch hält die Oberflächenspannung die Wasserhaut geschlossen. Bei einem großen Loch gluckert Luft hinein, wie beim Ausgießen einer vollen Flasche.\n\n**Wie prüft man das Gesetz ohne Tempomesser?** Miss die Spritzweite. Bei fester Lochhöhe ist die Fallzeit immer gleich, also verrät die Weite direkt das Tempo. Trage das Quadrat der Weite über der Wasserhöhe auf. Liegen die Punkte auf einer Geraden durch null, passt das Gesetz. Wichtig ist, dass das Loch waagerecht zeigt und die Flasche gerade steht. Schon ein leicht schräger Strahl fliegt deutlich weiter oder kürzer. Miss deshalb jede Höhe dreimal und nimm den Mittelwert.',
    zh: '**水流的能量从哪里来？** 如果有一勺水从下面流出，水面上就少了一勺。这就好比正是这一勺水从上面降到了小孔处。它的势能现在变成了水流的动能。这和自由落体的计算一样，所以得到的速度也一样。这个关系是托里拆利在 17 世纪发现的。\n\n**为什么瓶子的形状没有影响？** 小孔处的压强只取决于上方的水有多深。细管和大桶，只要水位相同，喷出的速度就一样。大桶只是能坚持得更久。\n\n**为什么中间的孔获胜？** 射程等于速度乘下落时间。两者各取决于一个高度：速度取决于孔**上方**的水深，下落时间取决于孔**离桌面**的高度。两个高度加起来总是 40 cm。给这个多一点，另一个就少一点。两个数的和固定时，两数相等，乘积最大：20 × 20 = 400，而 10 × 30 只有 300，5 × 35 只有 175。\n\n**为什么 10 cm 和 30 cm 一样好？** 低处的孔，上方有 30 cm 水，下方落差 10 cm。高处的孔正好相反。乘积与顺序无关。但要注意条件：只有瓶子就立在你测量的那个平面上，才是这样。如果把瓶子放到高柜子上，更低的孔就会获胜。\n\n**为什么最后拖得这么久？** 水面下降，速度也随之减小，每一秒流出的都比前一秒少一点。用剩余时间来说就很简单：剩下一半时间时，还有四分之一的水深；剩下十分之一时间时，只有百分之一。所以古代直壁的水钟走得不均匀。有些容器做成上宽下窄的斜壁，让水面下降得更均匀。\n\n**流出的水真的和孔的大小相符吗？** 不是。水从四面八方涌向小孔，不能在锐利的边缘急转弯。所以刚出孔时，水流比孔本身还细。对边缘锐利的孔，流量只有“孔面积乘速度”的约 60%。但速度仍然几乎完全符合。\n\n**为什么瓶盖必须打开？** 上面要有空气补进来。如果瓶子密封，水面上方的空气就变稀。不久小孔内外的压强相等，水就不再流出。孔很小时，表面张力让水膜保持完整。孔大时，空气会咕嘟咕嘟地进去，就像倒空一只满瓶子时那样。\n\n**没有测速仪，怎样检验规律？** 测射程。孔的高度固定时，下落时间总是一样，所以射程直接反映速度。把射程的平方对水深作图。如果各点在一条过零点的直线上，规律就成立。重要的是，小孔要水平朝外，瓶子要立直。水流只要稍微倾斜，就会明显更远或更近。所以每个水深测三次，取平均值。',
    en: '**Where does the jet get its energy from?** If a spoonful of water runs out at the bottom, it is missing at the water surface at the top. It is as if exactly this spoonful had sunk from the top to the hole. Its potential energy is now in the jet as kinetic energy. This is the same calculation as for free fall. That is why the same speed comes out. This relation was found by Evangelista Torricelli in the 17th century.\n\n**Why does the shape of the bottle play no part?** The pressure at the hole depends only on how high the water stands above it. A thin tube and a wide barrel with the same water level squirt equally fast. The barrel simply keeps going much longer.\n\n**Why does the middle hole win?** The range is speed times falling time. Each depends on one height: the speed on the water height **above** the hole, the falling time on the height of the hole **above the table**. The two heights together always make 40 cm. If you give something to one, you take it from the other. The product of two numbers with a fixed sum is greatest when both are equal: 20 · 20 = 400, but 10 · 30 only 300 and 5 · 35 only 175.\n\n**Why are 10 cm and 30 cm equally good?** The lower hole has 30 cm of water above it and a drop of 10 cm below. For the upper one it is exactly the other way round. For the product the order does not matter. But mind the condition: this holds only if the bottle stands on the surface on which you measure. If you put it on a high cupboard, a lower hole wins.\n\n**Why does the end take so long?** As the water level falls, so does the speed. In every second a little less flows than in the one before. In terms of the time left it is simple: if half the time is left, a quarter of the height is still there. If a tenth of the time is left, only a hundredth. Old water clocks with straight walls therefore ran unevenly. Some vessels were built with sloping walls, narrower at the bottom, so that the level falls more evenly.\n\n**Does as much water really come out as the hole is large?** No. The water streams towards the hole from all sides and cannot turn round the sharp edge. So just behind the hole the jet is narrower than the hole itself. With a sharp-edged hole only about 60% of the amount flows that you would expect from area of the hole times speed. The speed is nevertheless almost exactly right.\n\n**Why must the cap be open?** Air must flow in at the top. If the bottle is sealed, the air above the water gets thinner. Soon the pressure at the hole is as great inside as outside, and nothing flows any more. With a small hole the surface tension keeps the skin of water closed. With a large hole air gurgles in, as when you empty a full bottle.\n\n**How do you test the law without a speedometer?** Measure the range. With a fixed height of the hole the falling time is always the same, so the range directly reveals the speed. Plot the square of the range against the water height. If the points lie on a straight line through zero, the law fits. It is important that the hole points horizontally and the bottle stands upright. Even a slightly slanting jet flies clearly farther or less far. So measure each height three times and take the mean.'
  },
  formula: {
    intro: { de: 'Tempo am Loch und Spritzweite:', zh: '小孔处的速度与射程：', en: 'Speed at the hole and range:' },
    eq: 'v = √(2 · g · h),  w = 2 · √(h · y)',
    read: {
      de: 'Das Tempo ist die Wurzel aus zweimal g mal Wasserhöhe. Die Weite ist zweimal die Wurzel aus Wasserhöhe mal Lochhöhe.',
      zh: '速度等于 2 乘 g 乘水深的平方根。射程等于 2 乘（水深乘孔高）的平方根。',
      en: 'The speed is the square root of twice g times the water height. The range is twice the square root of water height times height of the hole.'
    },
    symbols: [
      ['h', { de: 'Wasserhöhe über dem Loch', zh: '孔上方的水深', en: 'water height above the hole' }],
      ['y', { de: 'Höhe des Lochs über dem Tisch', zh: '小孔离桌面的高度', en: 'height of the hole above the table' }],
      ['g', { de: 'Fallbeschleunigung 9,81 m/s²', zh: '自由落体加速度 9.81 m/s²', en: 'acceleration of free fall 9.81 m/s²' }],
      ['w', { de: 'Spritzweite', zh: '射程', en: 'range' }]
    ],
    example: {
      de: 'h = 0,1 m: v = √(2 · 9,81 · 0,1) = √1,962 ≈ 1,4 m/s. Mit y = 10 cm: w = 2 · √(10 · 10) = 20 cm.',
      zh: 'h = 0.1 m：v = √(2 × 9.81 × 0.1) = √1.962 ≈ 1.4 m/s。y = 10 cm 时：w = 2 × √(10 × 10) = 20 cm。',
      en: 'h = 0.1 m: v = √(2 · 9.81 · 0.1) = √1.962 ≈ 1.4 m/s. With y = 10 cm: w = 2 · √(10 · 10) = 20 cm.'
    },
    deeper: {
      de: 'Woher kommt die zweite Formel? Für den Fall aus der Höhe y braucht das Wasser die Zeit √(2 · y / g). In dieser Zeit fliegt es mit v zur Seite. Multipliziere: √(2 · g · h) · √(2 · y / g) = √(4 · h · y). Das g **kürzt sich weg**. Auf dem Mond spritzt die Flasche also genauso weit, nur viel langsamer.',
      zh: '第二个公式怎么来的？从高度 y 落下，水需要时间 √(2y / g)。在这段时间里，它以速度 v 向旁边飞。相乘：√(2gh) × √(2y / g) = √(4hy)。g **约掉了**。所以在月球上，瓶子喷得同样远，只是慢得多。',
      en: 'Where does the second formula come from? To fall from the height y the water needs the time √(2 · y / g). During this time it flies sideways at v. Multiply: √(2 · g · h) · √(2 · y / g) = √(4 · h · y). The g **cancels out**. So on the Moon the bottle squirts just as far, only much more slowly.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das unterste Loch spritzt am weitesten.“', zh: '“最低的孔喷得最远。”', en: '“The lowest hole squirts farthest.”' },
      fix: {
        de: 'Es spritzt am schnellsten, das Wasser liegt aber fast sofort auf dem Tisch.',
        zh: '它喷得最快，但水几乎马上就落到桌上。',
        en: 'It squirts fastest, but the water lands on the table almost at once.'
      }
    },
    {
      claim: { de: '„Doppelte Höhe, doppeltes Tempo.“', zh: '“水深加倍，速度加倍。”', en: '“Twice the height, twice the speed.”' },
      fix: {
        de: 'Es ist nur das 1,41-Fache. Für doppeltes Tempo braucht man die vierfache Höhe.',
        zh: '只有 1.41 倍。速度加倍需要四倍的水深。',
        en: 'It is only 1.41 times as much. For twice the speed you need four times the height.'
      }
    },
    {
      claim: { de: '„Nach der halben Zeit ist die Hälfte ausgelaufen.“', zh: '“过了一半时间，就流走一半。”', en: '“After half the time half has run out.”' },
      fix: {
        de: 'Es sind schon drei Viertel, weil es am Anfang schneller fließt.',
        zh: '已经流走四分之三，因为开始时流得快。',
        en: 'It is already three quarters, because it flows faster at the start.'
      }
    }
  ],
  life: {
    de: '**Wasserturm:** Er steht hoch, damit das Wasser im Haus mit genug Druck aus dem Hahn kommt. Im obersten Stock ist der Strahl schwächer als im Keller.\n\n**Regentonne:** Der Hahn sitzt unten. Bei voller Tonne ist die Gießkanne schnell voll, bei fast leerer dauert es lange.\n\n**Stausee:** Das Wasser für die Turbinen wird tief unten entnommen. Dort hat jeder Liter am meisten Energie.\n\n**Zum Ausprobieren:** Stich drei gleich große Löcher in verschiedenen Höhen in eine Flasche. Sage voraus, welche beiden Strahlen gleich weit kommen. Halte den Wasserstand dabei durch Nachgießen fest.',
    zh: '**水塔：** 它建得很高，水龙头里的水才有足够的压强。最高一层的水流比地下室弱。\n\n**雨水桶：** 水龙头在底部。桶满时，浇水壶很快就满；桶快空时，要等很久。\n\n**水库：** 供给水轮机的水从很深的地方取出，那里每升水的能量最大。\n\n**动手试试：** 在瓶子的不同高度扎三个同样大的孔。预测哪两道水流一样远。过程中不断加水，保持水位不变。',
    en: '**Water tower:** it stands high so that the water in the house comes out of the tap with enough pressure. On the top floor the jet is weaker than in the cellar.\n\n**Rain barrel:** the tap is at the bottom. With a full barrel the watering can fills quickly, with an almost empty one it takes a long time.\n\n**Reservoir:** the water for the turbines is taken from deep down. There every litre has the most energy.\n\n**Try it out:** pierce three holes of equal size at different heights in a bottle. Predict which two jets reach equally far. Keep the water level constant by topping it up.'
  },
  quiz: [
    {
      q: {
        de: 'Aus einem Loch kommt Wasser mit 2 m/s. Das Wasser darüber wird auf das Neunfache erhöht. Wie schnell ist der Strahl?',
        zh: '小孔喷水速度为 2 m/s。孔上方的水深增加到九倍。速度是多少？',
        en: 'Water comes out of a hole at 2 m/s. The water above it is raised to nine times the height. How fast is the jet?'
      },
      options: [{ de: '18 m/s', zh: '18 m/s', en: '18 m/s' }, { de: '6 m/s', zh: '6 m/s', en: '6 m/s' }, { de: '4,5 m/s', zh: '4.5 m/s', en: '4.5 m/s' }],
      answer: 1,
      explain: { de: '√9 = 3, also das Dreifache.', zh: '√9 = 3，所以是三倍。', en: '√9 = 3, so three times as much.' }
    },
    {
      q: {
        de: 'Das Wasser steht 50 cm hoch in einer Flasche auf dem Tisch. In welcher Höhe spritzt ein Loch ohne Reibung am weitesten?',
        zh: '桌上的瓶子水深 50 cm。不计摩擦，小孔在多高处喷得最远？',
        en: 'The water stands 50 cm high in a bottle on the table. At what height does a hole squirt farthest without friction?'
      },
      options: [{ de: '5 cm', zh: '5 cm', en: '5 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }, { de: '25 cm', zh: '25 cm', en: '25 cm' }],
      answer: 2,
      explain: { de: 'In der Mitte sind Wasserhöhe und Fallhöhe gleich groß.', zh: '在正中间，水深和落差相等。', en: 'In the middle, water height and drop are equal.' }
    },
    {
      q: {
        de: 'Eine offene gerade Tonne ist nach 60 Minuten durch ein kleines Loch im Boden leer. Welcher Teil des Wassers ist nach 30 Minuten schon heraus?',
        zh: '一只敞口直壁桶，通过底部的小孔 60 分钟流空。30 分钟时已经流走多少？',
        en: 'An open straight barrel is empty after 60 minutes through a small hole in the bottom. What part of the water is already out after 30 minutes?'
      },
      options: [{ de: 'drei Viertel', zh: '四分之三', en: 'three quarters' }, { de: 'die Hälfte', zh: '一半', en: 'half' }, { de: 'ein Viertel', zh: '四分之一', en: 'a quarter' }],
      answer: 0,
      explain: { de: 'Halbe Restzeit, ein Viertel der Höhe bleibt übrig.', zh: '剩余时间为一半，水深剩四分之一。', en: 'With half the time left, a quarter of the height remains.' }
    }
  ],
  ledger: [
    { v: 1.4, calc: () => Math.sqrt(2 * 9.81 * 0.1), note: 'm/s' },
    { v: 1.98, calc: () => Math.sqrt(2 * 9.81 * 0.2), note: 'm/s' },
    { v: 2.8, calc: () => Math.sqrt(2 * 9.81 * 0.4), note: 'm/s' },
    { v: 28.3, calc: () => 2 * Math.sqrt(200), note: 'cm' },
    { v: 40, calc: () => 2 * Math.sqrt(400), note: 'cm' },
    { v: 34.6, calc: () => 2 * Math.sqrt(300), note: 'cm' },
    { v: 400, calc: () => 20 * 20, note: '' },
    { v: 300, calc: () => 10 * 30, note: '' },
    { v: 175, calc: () => 5 * 35, note: '' },
    { v: 1.962, calc: () => 2 * 9.81 * 0.1, note: '' },
    { v: 20, calc: () => 2 * Math.sqrt(100), note: 'cm' },
    { v: 1.41, calc: () => Math.sqrt(2), note: '' },
    { v: 6, calc: () => 2 * Math.sqrt(9), note: 'm/s' },
    { v: 25, calc: () => 50 / 2, note: 'cm' }
  ]
});
