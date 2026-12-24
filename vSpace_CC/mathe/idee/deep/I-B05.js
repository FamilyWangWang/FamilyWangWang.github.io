/* I-B05 · Wissen: Negative Zahlen am Aufzug / 电梯里的负数 / Negative numbers in the lift */
Lab.deep({
  id: 'I-B05',
  lead: {
    de: 'Zahlen unter null kannst du dir als Stockwerke unter dem Erdgeschoss vorstellen. Auf einer senkrechten Zahlengeraden heißt **plus eine positive Zahl: nach oben** und **plus eine negative Zahl: nach unten**. Damit kannst du rechnen, ohne Regeln nur auswendig zu lernen.',
    zh: '小于零的数，可以想象成地面层以下的楼层。在竖直的数轴上，**加一个正数就是往上走**，**加一个负数就是往下走**。这样算起来就不用死记规则了。',
    en: 'You can picture numbers below zero as floors below the ground floor. On a vertical number line, **plus a positive number means up** and **plus a negative number means down**. With this you can calculate without just memorising rules.'
  },
  seen: {
    de: `Im Labor steht ein Gebäude mit den Stockwerken −3 bis +6. Die 0 ist das Erdgeschoss. Der blaue Kasten zeigt den Start, der orange Kasten das Ziel. Darunter siehst du dieselben Stockwerke als **Zahlengerade**, dort liegend: Links ist unten, rechts ist oben.

Zuerst fuhr der Aufzug von +2 um 4 Stockwerke nach unten und kam in −2 an. Danach solltest du vorhersagen: Start −2, 3 Stockwerke nach oben. Er hält in +1. Ein Pfeil zeigt dabei immer, in welche Richtung und wie weit der Aufzug fährt. Die Fahrt ist positiv, wenn er hinauffährt, und negativ, wenn er hinunterfährt.

Dann hast du selbst eingestellt:

<table><tr><th>Start</th><th>Fahrt</th><th>Ziel</th></tr><tr><td>+4</td><td>−6</td><td>−2</td></tr><tr><td>−3</td><td>+8</td><td>+5</td></tr></table>

Um vom 4. Stock in die Tiefgarage −2 zu kommen, brauchst du die Fahrt −6: erst 4 Stockwerke bis zum Erdgeschoss, dann noch 2 weiter. Und von −3 bis +5 fährst du 8 Stockwerke hinauf.`,
    zh: `实验室里有一座楼，楼层从 −3 到 +6。0 是地面层。蓝色方块表示出发楼层，橙色方块表示到达楼层。下方的图把同样的楼层画成一条横放的**数轴**：左边代表下，右边代表上。

一开始，电梯从 +2 向下开了 4 层，到达 −2。接着让你预测：从 −2 出发，向上 3 层。它停在 +1。图中的箭头总是表示电梯向哪个方向、开多远。向上开时移动的数是正的，向下开时是负的。

然后你自己动手设定：

<table><tr><th>出发</th><th>移动</th><th>到达</th></tr><tr><td>+4</td><td>−6</td><td>−2</td></tr><tr><td>−3</td><td>+8</td><td>+5</td></tr></table>

要从 4 楼到地下车库 −2 层，需要移动 −6：先下 4 层到地面层，再继续下 2 层。而从 −3 到 +5，要向上开 8 层。`,
    en: `The lab shows a building with floors −3 to +6. The 0 is the ground floor. The blue box marks the start, the orange box the target. Below, you see the same floors as a **number line**, drawn lying down: left is down, right is up.

First the lift went from +2 down 4 floors and arrived at −2. Then you had to predict: start at −2, go 3 floors up. It stops at +1. An arrow always shows in which direction and how far the lift goes. The trip is positive when it goes up and negative when it goes down.

Then you made the settings yourself:

<table><tr><th>Start</th><th>Trip</th><th>Arrival</th></tr><tr><td>+4</td><td>−6</td><td>−2</td></tr><tr><td>−3</td><td>+8</td><td>+5</td></tr></table>

To get from floor 4 to the underground level −2 you need the trip −6: first 4 floors down to the ground floor, then 2 more. And from −3 to +5 you go 8 floors up.`
  },
  why: {
    de: `Eine Zahl kann zwei Dinge bedeuten: einen **Ort** (ich stehe in −2) oder eine **Bewegung** (ich fahre um −2, also 2 nach unten). Addieren heißt: Beginne am Start und führe die Bewegung aus. Deshalb ist −2 + 3 = +1: Von −2 sind es 2 Schritte bis zur 0, dann noch 1 Schritt weiter.

**Subtrahieren** fragt nach der fehlenden Bewegung. 5 − (−3) bedeutet: Welche Fahrt bringt mich von −3 nach +5? Also: Ziel minus Start. Die Fahrt hat zwei Teile: 3 Stockwerke hinauf bis zum Erdgeschoss und noch 5 weiter. Zusammen 8, das ist 5 + 3.

Das geht immer, wenn a und b nicht negativ sind: Von −b bis zur 0 sind es b Schritte, von 0 bis a noch a Schritte. Zusammen a + b. Darum ist a − (−b) = a + b. Es ist kein Zaubertrick: Wer tiefer startet, hat einen längeren Weg nach oben.

Du kannst jedes Ergebnis mit der **Probe** prüfen: Start plus Fahrt muss das Ziel ergeben. Aus 5 − (−3) = 8 folgt −3 + 8 = 5. Das stimmt. Würdest du 2 herausbekommen, käme −3 + 2 = −1 heraus, und das ist nicht das Ziel. So merkst du sofort, ob du dich verrechnet hast.

Wie in der ganzen Mathematik soll eine Regel zu dem passen, was du schon weißt: Subtrahieren macht das Addieren rückgängig. Genau daraus folgt die Regel mit dem doppelten Minus.

Und warum ist −3 **kleiner** als −1? Auf der senkrechten Zahlengeraden gilt: Je weiter unten, desto kleiner. Stockwerk −3 liegt unter Stockwerk −1.`,
    zh: `一个数可以表示两种意思：一个**位置**（我在 −2 层），或者一次**移动**（我移动 −2，也就是向下 2 层）。做加法就是：从出发位置开始，完成这次移动。所以 −2 + 3 = +1：从 −2 走 2 步到 0，再多走 1 步。

**减法**问的是缺少的那次移动。5 − (−3) 的意思是：怎样移动才能从 −3 到 +5？也就是终点减起点。这段路分两部分：先向上 3 层到地面层，再继续向上 5 层。一共 8 层，也就是 5 + 3。

只要 a 和 b 不是负数，这个道理总成立：从 −b 到 0 要走 b 步，从 0 到 a 再走 a 步，一共 a + b 步。所以 a − (−b) = a + b。这不是什么魔术：出发点越低，向上的路就越长。

每个结果都可以**验算**：出发楼层加移动必须等于到达楼层。由 5 − (−3) = 8 得 −3 + 8 = 5，正确。假如你算出 2，那么 −3 + 2 = −1，并不是终点。这样马上就能发现算错了。

和数学中的其他规则一样，新规则应当和你已经知道的内容一致：减法是加法的逆运算。“负负得加”正是由此得出的。

那为什么 −3 比 −1 **小**呢？在竖直的数轴上，越往下数越小。−3 层在 −1 层的下面。`,
    en: `A number can mean two things: a **place** (I am on floor −2) or a **movement** (I travel −2, that is 2 down). Adding means: begin at the start and carry out the movement. That is why −2 + 3 = +1: from −2 it is 2 steps to 0, then 1 step more.

**Subtracting** asks for the missing movement. 5 − (−3) means: which trip takes me from −3 to +5? That is: target minus start. The trip has two parts: 3 floors up to the ground floor and then 5 more. Together 8, which is 5 + 3.

This always works when a and b are not negative: from −b to 0 it is b steps, from 0 to a another a steps. Together a + b. So a − (−b) = a + b. It is no magic trick: if you start lower, your way up is longer.

You can test every result with a **check**: start plus trip must give the target. From 5 − (−3) = 8 follows −3 + 8 = 5. That is right. If you had got 2, then −3 + 2 = −1, and that is not the target. So you see at once that something went wrong.

As everywhere in mathematics, a new rule should fit what you already know: subtracting undoes adding. That is exactly where the rule with the double minus comes from.

And why is −3 **smaller** than −1? On the vertical number line, the further down, the smaller. Floor −3 lies below floor −1.`
  },
  formula: {
    intro: {
      de: 'Für die Fahrt von −b bis a (a und b nicht negativ) zählst du zwei Wegstücke zusammen: bis zur 0 und von der 0 weiter.',
      zh: '从 −b 到 a 的移动（a 和 b 都不是负数），可以分成两段相加：先走到 0，再从 0 继续走。',
      en: 'For the trip from −b to a (a and b not negative) you add two pieces: up to 0, and on from 0.'
    },
    eq: 'a − (−b) = a + b',
    read: {
      de: 'a minus minus b ist gleich a plus b.',
      zh: 'a 减负 b 等于 a 加 b。',
      en: 'a minus negative b equals a plus b.'
    },
    symbols: [
      ['a', { de: 'Zielstockwerk', zh: '到达楼层', en: 'target floor' }],
      ['−b', { de: 'Startstockwerk (b Stockwerke unter null)', zh: '出发楼层（零下 b 层）', en: 'starting floor (b floors below zero)' }],
      ['a + b', { de: 'Anzahl der Stockwerke, die du hinauffährst', zh: '向上开的层数', en: 'number of floors you go up' }]
    ],
    example: {
      de: 'Start −3, Ziel +5, also a = 5 und b = 3: 5 − (−3) = 5 + 3 = 8. Probe: −3 + 8 = 5.',
      zh: '出发 −3，到达 +5，即 a = 5，b = 3：5 − (−3) = 5 + 3 = 8。验算：−3 + 8 = 5。',
      en: 'Start −3, target +5, so a = 5 and b = 3: 5 − (−3) = 5 + 3 = 8. Check: −3 + 8 = 5.'
    }
  },
  mistakes: [
    {
      claim: { de: '„−3 ist größer als −1, weil 3 größer als 1 ist.“', zh: '“−3 比 −1 大，因为 3 比 1 大。”', en: '"−3 is greater than −1 because 3 is greater than 1."' },
      fix: { de: 'Bei negativen Zahlen ist es umgekehrt: Je größer die Zahl hinter dem Minus, desto weiter unten liegt sie. −3 < −1.', zh: '负数正好相反：负号后面的数越大，位置越低。−3 < −1。', en: 'With negative numbers it is the other way round: the bigger the number after the minus, the further down it lies. −3 < −1.' }
    },
    {
      claim: { de: '„−2 + 3 = −5, denn ich addiere die Zahlen und behalte das Minus.“', zh: '“−2 + 3 = −5，因为把两个数相加，再保留负号。”', en: '"−2 + 3 = −5, because I add the numbers and keep the minus."' },
      fix: { de: 'Plus 3 heißt: von −2 aus 3 Stockwerke nach **oben**. Du landest in +1.', zh: '加 3 就是从 −2 向**上** 3 层，到达 +1。', en: 'Plus 3 means: from −2 go 3 floors **up**. You land on +1.' }
    },
    {
      claim: { de: '„Von −3 bis +5 sind es 2 Stockwerke, denn 5 − 3 = 2.“', zh: '“从 −3 到 +5 相差 2 层，因为 5 − 3 = 2。”', en: '"From −3 to +5 it is 2 floors, because 5 − 3 = 2."' },
      fix: { de: 'Der Start ist −3, nicht 3. Ziel minus Start ergibt 5 − (−3) = 8. Du fährst ja durch die 0 hindurch.', zh: '出发楼层是 −3，不是 3。终点减起点是 5 − (−3) = 8。要知道路上还要经过 0。', en: 'The start is −3, not 3. Target minus start gives 5 − (−3) = 8. After all, you pass through 0.' }
    },
    {
      claim: { de: '„Kommt irgendwo ein Minus vor, ist das Ergebnis negativ.“', zh: '“式子里只要出现负号，结果就是负数。”', en: '"If there is a minus anywhere, the result is negative."' },
      fix: { de: 'Das hängt von Start und Fahrt ab. −3 + 8 = 5 ist positiv, denn die Fahrt führt über die 0 hinaus. 3 − (−2) = 5 ist ebenfalls positiv.', zh: '这要看出发位置和移动。−3 + 8 = 5 是正数，因为这次移动越过了 0。3 − (−2) = 5 也是正数。', en: 'It depends on start and trip. −3 + 8 = 5 is positive because the trip goes past 0. 3 − (−2) = 5 is positive too.' }
    }
  ],
  life: {
    de: `Die Skala eines senkrecht hängenden Flüssigkeitsthermometers ist eine senkrechte Zahlengerade: Steigt die Temperatur von −5 °C auf 3 °C, wird es um 8 Grad wärmer. Auch Höhen misst man so: Das Ufer des Toten Meeres liegt unter dem Meeresspiegel, seine Höhe ist also negativ. Ein Minus vor dem Kontostand bedeutet, dass das Konto überzogen ist.

In der nächsten Lektion **„Prozente beim Saftmischen“** geht es um Anteile: Wie viel Saft steckt in einem Glas?`,
    zh: `竖直挂着的液体温度计，它的刻度就是一条竖直的数轴：温度从 −5 °C 升到 3 °C，就暖和了 8 度。高度也这样表示：死海的岸边低于海平面，所以它的海拔是负数。账户余额前面的负号表示账户透支了。

下一课**“调果汁中的百分数”**研究的是比例：一杯饮料里有多少果汁？`,
    en: `The scale of a liquid thermometer hanging upright is a vertical number line: if the temperature rises from −5 °C to 3 °C, it gets 8 degrees warmer. Heights are measured the same way: the shore of the Dead Sea lies below sea level, so its height is negative. A minus in front of an account balance means that the account is overdrawn.

The next lesson, **"Percentages when mixing juice"**, is about shares: how much juice is in a glass?`
  },
  quiz: [
    {
      q: { de: 'Der Aufzug steht in +2 und fährt 5 Stockwerke nach unten. Wo hält er?', zh: '电梯在 +2 层，向下开 5 层。它停在哪一层？', en: 'The lift is on floor +2 and goes 5 floors down. Where does it stop?' },
      options: [{ de: '−3', zh: '−3', en: '−3' }, { de: '+3', zh: '+3', en: '+3' }, { de: '+7', zh: '+7', en: '+7' }, { de: '−7', zh: '−7', en: '−7' }],
      answer: 0,
      explain: { de: '2 + (−5) = −3: 2 Stockwerke bis zur 0, dann noch 3 nach unten.', zh: '2 + (−5) = −3：先下 2 层到 0，再下 3 层。', en: '2 + (−5) = −3: 2 floors down to 0, then 3 more.' }
    },
    {
      q: { de: 'Morgens sind es −4 °C, mittags 3 °C. Um wie viel Grad ist es wärmer geworden?', zh: '早上是 −4 °C，中午是 3 °C。气温升高了多少度？', en: 'In the morning it is −4 °C, at noon 3 °C. By how many degrees has it got warmer?' },
      options: [{ de: 'um 7 Grad', zh: '7 度', en: 'by 7 degrees' }, { de: 'um 1 Grad', zh: '1 度', en: 'by 1 degree' }, { de: 'um 12 Grad', zh: '12 度', en: 'by 12 degrees' }],
      answer: 0,
      explain: { de: 'Ende minus Anfang: 3 − (−4) = 3 + 4 = 7.', zh: '终值减初值：3 − (−4) = 3 + 4 = 7。', en: 'End minus beginning: 3 − (−4) = 3 + 4 = 7.' }
    },
    {
      q: { de: 'Welche dieser Zahlen ist die größte?', zh: '下面哪个数最大？', en: 'Which of these numbers is the greatest?' },
      options: [{ de: '−2', zh: '−2', en: '−2' }, { de: '−5', zh: '−5', en: '−5' }, { de: '−8', zh: '−8', en: '−8' }],
      answer: 0,
      explain: { de: '−2 liegt auf der Zahlengeraden am höchsten: −8 < −5 < −2.', zh: '在数轴上 −2 的位置最高：−8 < −5 < −2。', en: '−2 lies highest on the number line: −8 < −5 < −2.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => 0, note: 'ground floor' },
    { v: 1, calc: () => -2 + 3, note: 'target of predict step' },
    { v: 2, calc: () => Math.abs(2 + (-4)), note: '2 + (−4) = −2, floor −2 / 2 floors' },
    { v: 3, calc: () => Math.abs(-3), note: 'lowest floor / start −3' },
    { v: 4, calc: () => Math.abs(-4), note: 'trip in step 1; start floor 4' },
    { v: 5, calc: () => -3 + 8, note: 'target −3 + 8' },
    { v: 6, calc: () => Math.abs(-2 - 4), note: 'trip 4 → −2; top floor' },
    { v: 8, calc: () => 5 - (-3), note: 'floors from −3 to 5; degrees from −5 to 3' },
    { v: 7, calc: () => 3 - (-4), note: 'quiz temperature difference; also −7 option' },
    { v: 12, calc: () => 3 * 4, note: 'quiz wrong option' }
  ]
});
