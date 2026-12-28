/* TM-C01 · Wissen: Das Differential */
Lab.deep({
  id: 'TM-C01',
  lead: {
    de: 'In jeder Kurve müssen die Räder eines Autos verschieden schnell laufen, obwohl ein einziger Motor sie antreibt. Vier Kegelräder lösen das Problem, ohne dass jemand etwas einstellt.',
    zh: '每次转弯，汽车的两只轮子都得转得不一样快，可带动它们的是同一台发动机。四个锥齿轮就解决了这个问题，谁也不用去调节。',
    en: 'In every bend the wheels of a car have to run at different speeds although a single engine drives them. Four bevel gears solve the problem without anyone adjusting anything.'
  },
  seen: {
    de: 'Spurweite 1,5 m, Kurve um 90°:\n\n<table><tr><th>Radius</th><th>inneres Rad</th><th>äußeres Rad</th><th>Unterschied</th></tr><tr><td>6 m</td><td>8,25 m</td><td>10,60 m</td><td>2,36 m</td></tr><tr><td>20 m</td><td>30,24 m</td><td>32,59 m</td><td>2,36 m</td></tr></table>\n\nIm Getriebe drehte sich der Korb immer 10-mal pro Sekunde. Links 8 ergab rechts 12, links 0 ergab rechts 20. Auf Eis blieb das Auto stehen, mit Sperre fuhr es los.',
    zh: '轮距 1.5 m，转弯 90°：\n\n<table><tr><th>半径</th><th>内侧轮</th><th>外侧轮</th><th>差</th></tr><tr><td>6 m</td><td>8.25 m</td><td>10.60 m</td><td>2.36 m</td></tr><tr><td>20 m</td><td>30.24 m</td><td>32.59 m</td><td>2.36 m</td></tr></table>\n\n齿轮箱里，壳始终每秒转 10 圈。左边 8，右边就是 12；左边 0，右边就是 20。在冰上车开不动，锁上以后就开走了。',
    en: 'Track width 1.5 m, bend of 90°:\n\n<table><tr><th>radius</th><th>inner wheel</th><th>outer wheel</th><th>difference</th></tr><tr><td>6 m</td><td>8.25 m</td><td>10.60 m</td><td>2.36 m</td></tr><tr><td>20 m</td><td>30.24 m</td><td>32.59 m</td><td>2.36 m</td></tr></table>\n\nIn the gearbox the cage always turned 10 times a second. 8 on the left gave 12 on the right, 0 on the left gave 20 on the right. On ice the car stayed where it was, with the lock it set off.'
  },
  why: {
    de: '**Warum ist der Unterschied immer gleich groß?** Beide Räder fahren einen Viertelkreis. Der äußere Kreis hat einen Radius, der um die Spurweite größer ist. Ein Viertelkreis mit 1,5 m mehr Radius ist um 1,57 · 1,5 = 2,36 m länger, egal wie groß der Kreis selbst ist. Dasselbe Ergebnis kennst du vielleicht von den versetzten Startlinien auf der Laufbahn.\n\n**Warum stört das in der engen Kurve mehr?** Weil dieselben 2,36 m auf einen kürzeren Weg kommen. Bei 6 m Radius muss das äußere Rad gut ein Viertel schneller laufen, bei 20 m nur etwa 8 Prozent.\n\n**Was treibt der Motor eigentlich an?** Nicht die Räder, sondern den Korb. Im Korb sitzen die grünen Kegelräder auf einem Stift. Der Korb nimmt sie im Kreis mit, und sie drücken links und rechts gegen die Zähne der beiden Achsräder.\n\n**Was passiert bei Geradeausfahrt?** Beide Achsräder leisten gleich viel Widerstand. Die Kegelräder werden von beiden Seiten gleich stark gehalten und drehen sich nicht um ihren Stift. Alles läuft wie ein einziger Block.\n\n**Und in der Kurve?** Das innere Rad muss langsamer werden, weil die Straße es bremst. Jetzt rollen die Kegelräder auf dem langsameren Achsrad ab. Dabei schieben sie das andere genau um denselben Betrag voran.\n\n**Warum gerade um denselben Betrag?** Ein Kegelrad ist wie eine Wippe: Geht die eine Seite um einen Zahn zurück, geht die andere um einen Zahn vor. Der Korb liegt immer in der Mitte. Deshalb ist er der **Mittelwert** der beiden Räder.\n\n**Warum bekommen beide Seiten gleich viel Kraft?** Auch das ist die Wippe. Ihr Stift kann nur dann ruhig liegen, wenn links und rechts gleich stark dagegengedrückt wird. Ein [[differential_getriebe|Differential]] kann also die Drehzahlen verschieden machen, aber nicht das [[drehmoment|Drehmoment]].\n\n**Warum ist das auf Eis so schlimm?** Eis hält nur eine winzige Kraft aus, dann rutscht das Rad durch. Mehr Gegendruck gibt es links nicht, also gibt es rechts auch nicht mehr. Das gute Rad könnte viel mehr leisten, bekommt aber nur so viel wie das schlechte.\n\n**Wohin geht dann die Leistung?** Das Rad auf dem Eis dreht sich doppelt so schnell wie der Korb, das andere steht. Der Motor arbeitet kaum, er heult nur auf.\n\n**Was macht die Sperre?** Sie verbindet eine Achse fest mit dem Korb. Dann kann sich kein Kegelrad mehr drehen, und beide Räder laufen gleich schnell. Nun zählt die Summe dessen, was beide Reifen übertragen können.\n\n**Wie hilft die Elektronik?** Sie bremst das durchdrehende Rad. Für das Differential fühlt sich die Bremse an wie eine griffige Straße: Links gibt es wieder Widerstand, und rechts kommt genauso viel Drehmoment an.\n\n**Brauchen Elektroautos noch eines?** Die meisten ja, denn sie haben einen Motor je Achse. Hat dagegen jedes Rad seinen eigenen Motor, übernimmt ein Computer die Aufgabe der Kegelräder.',
    zh: '**为什么差值总是一样？** 两只轮子都走四分之一圆，外圈的半径比内圈大一个轮距。半径多 1.5 m，四分之一圆就长 1.57 · 1.5 = 2.36 m，和圆本身多大无关。跑道上错开的起跑线，也是同一个道理。\n\n**为什么急弯里影响更大？** 因为同样的 2.36 m 分摊在更短的路上。半径 6 m 时，外侧轮要快四分之一多；半径 20 m 时，只快大约 8 %。\n\n**发动机到底带动什么？** 不是轮子，而是壳。壳里的绿色锥齿轮套在一根销轴上。壳带着它们转圈，它们再向左右推两个半轴齿轮的齿。\n\n**直行时会怎样？** 两个半轴齿轮的阻力一样大。锥齿轮两边受到同样的力，不绕销轴转动。整个装置就像一整块在转。\n\n**转弯时呢？** 内侧轮被路面拖慢。这时锥齿轮在较慢的半轴齿轮上滚动，同时把另一边向前多推同样的量。\n\n**为什么恰好是同样的量？** 锥齿轮就像跷跷板：一边退一个齿，另一边就进一个齿。壳总在正中间，所以它是两轮转速的**平均值**。\n\n**为什么两边得到的力一样大？** 还是跷跷板。只有左右压得一样重，中间的销轴才能平衡。所以[[differential_getriebe|差速器]]能让转速不同，却不能让[[drehmoment|力矩]]不同。\n\n**在冰上为什么这么糟？** 冰面只承受得住很小的力，再大轮子就打滑。左边没有更大的阻力，右边也就得不到更大的力。好的那只轮子本来能出更多力，却只得到和差的那只一样多。\n\n**那功率去哪儿了？** 冰上的轮子转得比壳快一倍，另一只不动。发动机几乎没干活，只是在空吼。\n\n**差速锁做了什么？** 它把一根半轴和壳固定在一起。锥齿轮再也不能转，两只轮子一样快。这时起作用的是两只轮胎能传递的力的总和。\n\n**电子系统怎样帮忙？** 它刹住空转的轮子。对差速器来说，刹车就像抓地力好的路面：左边又有了阻力，右边也就得到同样大的力矩。\n\n**电动汽车还需要差速器吗？** 大多数还需要，因为每根车轴只有一台电机。如果每只轮子都有自己的电机，锥齿轮的工作就由计算机接管。',
    en: '**Why is the difference always equally large?** Both wheels drive a quarter circle. The outer circle has a radius that is larger by the track width. A quarter circle with 1.5 m more radius is longer by 1.57 · 1.5 = 2.36 m, no matter how large the circle itself is. You may know the same result from the staggered starting lines on a running track.\n\n**Why does this matter more in a tight bend?** Because the same 2.36 m come on top of a shorter path. With a radius of 6 m the outer wheel has to run a good quarter faster, with 20 m only about 8 per cent.\n\n**What does the engine actually drive?** Not the wheels but the cage. In the cage the green bevel gears sit on a pin. The cage carries them round, and they push against the teeth of the two axle gears on the left and right.\n\n**What happens when driving straight ahead?** Both axle gears resist equally strongly. The bevel gears are held equally firmly from both sides and do not turn about their pin. Everything runs like a single block.\n\n**And in a bend?** The inner wheel has to become slower because the road holds it back. Now the bevel gears roll on the slower axle gear. In doing so they push the other one ahead by exactly the same amount.\n\n**Why by exactly the same amount?** A bevel gear is like a seesaw: if one side goes back by one tooth, the other goes forward by one tooth. The cage always lies in the middle. That is why it is the **mean** of the two wheels.\n\n**Why do both sides get the same force?** That is the seesaw again. Its pin can only lie still if it is pushed equally strongly on the left and right. So a [[differential_getriebe|differential]] can make the speeds different, but not the [[drehmoment|torque]].\n\n**Why is this so bad on ice?** Ice withstands only a tiny force, then the wheel slips. There is no more counter-pressure on the left, so there is no more on the right either. The good wheel could do much more but gets only as much as the bad one.\n\n**Where does the power go then?** The wheel on the ice turns twice as fast as the cage, the other stands still. The engine hardly works, it only howls.\n\n**What does the lock do?** It joins one axle firmly to the cage. Then no bevel gear can turn any more, and both wheels run equally fast. Now the sum of what both tyres can pass on counts.\n\n**How do the electronics help?** They brake the spinning wheel. To the differential the brake feels like a road with good grip: there is resistance on the left again, and just as much torque arrives on the right.\n\n**Do electric cars still need one?** Most do, for they have one motor per axle. But if every wheel has its own motor, a computer takes over the job of the bevel gears.'
  },
  formula: {
    intro: { de: 'Wie hängen die drei Drehzahlen zusammen?', zh: '三个转速之间有什么关系？', en: 'How are the three speeds connected?' },
    eq: { de: 'n(links) + n(rechts) = 2 · n(Korb)', zh: 'n(左) + n(右) = 2 · n(壳)', en: 'n(left) + n(right) = 2 · n(cage)' },
    read: {
      de: 'Addiere die Drehzahlen der beiden Räder: Es kommt immer das Doppelte der Korbdrehzahl heraus.',
      zh: '把两只轮子的转速相加，结果总是壳转速的两倍。',
      en: 'Add the speeds of the two wheels: the result is always twice the speed of the cage.'
    },
    symbols: [['n', { de: 'Drehzahl, also Umdrehungen pro Sekunde', zh: '转速，即每秒的圈数', en: 'rotational speed, that is, turns per second' }]],
    example: {
      de: 'Ein Auto fährt eine 90°-Kurve mit 10 m Radius. Spurweite 1,5 m, Reifenumfang 2 m.\n\n1. Radius innen 9,25 m, außen 10,75 m\n\n2. Wege: 1,571 · 9,25 = 14,53 m und 1,571 · 10,75 = 16,89 m\n\n3. Umdrehungen: 14,53 : 2 = 7,27 und 16,89 : 2 = 8,45\n\n4. Der Korb: (7,27 + 8,45) : 2 = 7,86 Umdrehungen, so viel wie ein Rad genau in der Mitte der Straße',
      zh: '一辆车驶过半径 10 m 的 90° 弯道。轮距 1.5 m，轮胎周长 2 m。\n\n1. 内侧半径 9.25 m，外侧 10.75 m\n\n2. 路程：1.571 · 9.25 = 14.53 m，1.571 · 10.75 = 16.89 m\n\n3. 圈数：14.53 : 2 = 7.27，16.89 : 2 = 8.45\n\n4. 壳：(7.27 + 8.45) : 2 = 7.86 圈，正好等于走在正中间的一只轮子',
      en: 'A car drives a 90° bend with a radius of 10 m. Track width 1.5 m, tyre circumference 2 m.\n\n1. Radius inside 9.25 m, outside 10.75 m\n\n2. Paths: 1.571 · 9.25 = 14.53 m and 1.571 · 10.75 = 16.89 m\n\n3. Turns: 14.53 : 2 = 7.27 and 16.89 : 2 = 8.45\n\n4. The cage: (7.27 + 8.45) : 2 = 7.86 turns, as many as a wheel exactly in the middle between them'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Differential erkennt die Kurve und stellt sich ein.“', zh: '“差速器能识别弯道，自动调整。”', en: '"The differential detects the bend and adjusts itself."' },
      fix: {
        de: 'Es erkennt nichts. Die Straße zwingt den Rädern ihre Drehzahl auf, und das Getriebe lässt es zu.',
        zh: '它什么也不识别。是路面决定了轮子的转速，齿轮箱只是允许它们不同。',
        en: 'It detects nothing. The road forces the speeds on the wheels, and the gearbox allows it.'
      }
    },
    {
      claim: { de: '„Das schnellere Rad bekommt mehr Kraft.“', zh: '“转得快的轮子得到的力更大。”', en: '"The faster wheel gets more force."' },
      fix: {
        de: 'Beide bekommen gleich viel Drehmoment, auch wenn eines doppelt so schnell läuft.',
        zh: '两边的力矩一样大，哪怕一边快一倍。',
        en: 'Both get the same torque, even if one runs twice as fast.'
      }
    },
    {
      claim: { de: '„Hält man ein Rad fest, steht alles still.“', zh: '“按住一只轮子，一切就都停了。”', en: '"If you hold one wheel, everything stands still."' },
      fix: { de: 'Das andere läuft dann doppelt so schnell wie der Korb.', zh: '另一只会以壳的两倍速度转动。', en: 'The other then runs twice as fast as the cage.' }
    },
    {
      claim: { de: '„Mit Sperre fährt es sich immer besser.“', zh: '“锁上差速锁总是更好开。”', en: '"With the lock driving is always better."' },
      fix: {
        de: 'Auf griffiger Straße radieren die Reifen in Kurven, und das Auto lässt sich schwer lenken.',
        zh: '在抓地力好的路上，转弯时轮胎会磨地，车也很难转向。',
        en: 'On a road with good grip the tyres scrub in bends, and the car is hard to steer.'
      }
    }
  ],
  life: {
    de: '**Zwei Münzen.** Lege zwei gleiche Münzen flach zwischen zwei Lineale, als Rollen. Halte das untere Lineal fest und schiebe das obere um 10 cm: Die Münzen wandern nur 5 cm weit. Die Mitte bewegt sich um den Mittelwert.\n\n**Ferngesteuertes Auto.** Viele Modellautos haben ein echtes Differential. Hebe die angetriebene Achse hoch und drehe ein Rad von Hand, während der Motor steht: Das andere dreht sich rückwärts.\n\n**Traktor.** Achte auf dem Acker auf enge Wendungen. Der Fahrer löst vorher die Sperre, sonst wühlen die Reifen den Boden auf.\n\n**Eisenbahn.** Züge haben starre Achsen ohne Differential. Ihre Räder sind leicht kegelförmig: In der Kurve rutscht der Radsatz nach außen und rollt dort auf einem größeren Umfang ab.',
    zh: '**两枚硬币。** 把两枚同样的硬币平放在两把尺子之间，当作滚轮。按住下面的尺子，把上面的推动 10 cm：硬币只走了 5 cm。中间的移动量就是平均值。\n\n**遥控车。** 很多模型车装有真正的差速器。把驱动轴抬起来，电机不转时用手转动一只轮子：另一只会反向转动。\n\n**拖拉机。** 留意它在田里急转弯的时候。司机会先松开差速锁，否则轮胎会把土翻起来。\n\n**火车。** 火车的车轴是刚性的，没有差速器。它的轮子略呈锥形：转弯时轮对向外移，外侧就在较大的周长上滚动。',
    en: '**Two coins.** Lay two equal coins flat between two rulers, as rollers. Hold the lower ruler fast and push the upper one by 10 cm: the coins move only 5 cm. The middle moves by the mean.\n\n**Remote-controlled car.** Many model cars have a real differential. Lift the driven axle and turn one wheel by hand while the motor stands still: the other turns backwards.\n\n**Tractor.** Watch out for tight turns in the field. The driver releases the lock beforehand, otherwise the tyres churn up the soil.\n\n**Railway.** Trains have rigid axles without a differential. Their wheels are slightly conical: in a bend the pair of wheels shifts outwards and rolls there on a larger circumference.'
  },
  quiz: [
    {
      q: {
        de: 'Das linke Rad dreht sich 5-mal pro Sekunde, das rechte 9-mal. Wie schnell dreht sich der Korb?',
        zh: '左轮每秒转 5 圈，右轮 9 圈。壳转多快？',
        en: 'The left wheel turns 5 times a second, the right one 9 times. How fast does the cage turn?'
      },
      options: [{ de: '14-mal', zh: '14 圈', en: '14 times' }, { de: '7-mal', zh: '7 圈', en: '7 times' }, { de: '4-mal', zh: '4 圈', en: '4 times' }],
      answer: 1,
      explain: { de: '(5 + 9) : 2 = 7', zh: '(5 + 9) : 2 = 7', en: '(5 + 9) : 2 = 7' }
    },
    {
      q: {
        de: 'Links trägt die Straße höchstens 200 Nm, rechts 900 Nm. Ohne Sperre und ohne Elektronik kommen insgesamt höchstens an:',
        zh: '左边路面最多承受 200 Nm，右边 900 Nm。没有差速锁和电子系统，总共最多能传递：',
        en: 'On the left the road withstands at most 200 Nm, on the right 900 Nm. Without a lock and without electronics the most that arrives altogether is:'
      },
      options: [{ de: '1100 Nm', zh: '1100 Nm', en: '1100 Nm' }, { de: '900 Nm', zh: '900 Nm', en: '900 Nm' }, { de: '400 Nm', zh: '400 Nm', en: '400 Nm' }],
      answer: 2,
      explain: { de: 'Beide Seiten bekommen gleich viel: 200 + 200.', zh: '两边一样多：200 + 200。', en: 'Both sides get the same: 200 + 200.' }
    },
    {
      q: {
        de: 'Zwei Autos mit gleicher Spurweite fahren eine 90°-Kurve, eines eng, eines weit. Wo ist der Wegunterschied der Räder größer?',
        zh: '两辆轮距相同的车都转 90° 弯，一辆走急弯，一辆走缓弯。哪辆车两轮的路程差更大？',
        en: 'Two cars with the same track width drive a 90° bend, one tight, one wide. Where is the difference between the paths of the wheels larger?'
      },
      options: [
        { de: 'bei beiden gleich', zh: '两辆一样', en: 'the same for both' },
        { de: 'in der engen Kurve', zh: '急弯', en: 'in the tight bend' },
        { de: 'in der weiten Kurve', zh: '缓弯', en: 'in the wide bend' }
      ],
      answer: 0,
      explain: { de: 'Es zählen nur Spurweite und Winkel.', zh: '只取决于轮距和角度。', en: 'Only track width and angle count.' }
    }
  ],
  ledger: [
    { v: 2.36, calc: () => Math.PI / 2 * 1.5, note: '' },
    { v: 8.25, calc: () => Math.PI / 2 * 5.25, note: '' },
    { v: 10.6, calc: () => Math.PI / 2 * 6.75, note: '' },
    { v: 30.24, calc: () => Math.PI / 2 * 19.25, note: '' },
    { v: 32.59, calc: () => Math.PI / 2 * 20.75, note: '' },
    { v: 14.53, calc: () => 1.571 * 9.25, note: '' },
    { v: 16.89, calc: () => 1.571 * 10.75, note: '' },
    { v: 7.27, calc: () => 14.53 / 2, note: 'rounded' },
    { v: 8.45, calc: () => 16.89 / 2, note: 'rounded' },
    { v: 7.86, calc: () => (7.27 + 8.45) / 2, note: '' },
    { v: 8, calc: () => (20.75 / 19.25 - 1) * 100, note: 'per cent, rounded' },
    { v: 28.6, calc: () => (6.75 / 5.25 - 1) * 100, note: 'text: a good quarter' },
    { v: 7, calc: () => (5 + 9) / 2, note: '' },
    { v: 400, calc: () => 200 + 200, note: '' }
  ]
});
