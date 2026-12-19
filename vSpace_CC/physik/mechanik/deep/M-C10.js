/* M-C10 · Wissen: Hydraulik: kleine Kraft, große Wirkung / 液压：小力大作用 / Hydraulics: small force, big effect */
Lab.deep({
  id: 'M-C10',
  lead: {
    de: 'In einer [[hydraulische_anlage|hydraulischen Anlage]] wird der [[druck|Druck]] in der Flüssigkeit überall gleich groß. Darum wirkt auf einen großen Kolben eine große Kraft, wenn man einen kleinen Kolben mit kleiner Kraft drückt: **F₂ / F₁ = A₂ / A₁**. Der Preis dafür ist ein kleinerer Weg.',
    zh: '在[[hydraulische_anlage]]中，液体里各处的[[druck]]一样大。所以只要用小力压小活塞，大活塞上就产生大力：**F₂ / F₁ = A₂ / A₁**。代价是大活塞走的距离更小。',
    en: 'In a [[hydraulische_anlage|hydraulic system]] the [[druck|pressure]] in the liquid is the same everywhere. So a small force on a small piston gives a large force on a large piston: **F₂ / F₁ = A₂ / A₁**. The price is a shorter distance.'
  },
  seen: {
    de: `Im Labor siehst du zwei mit Öl gefüllte Zylinder, die unten verbunden sind. Der kleine Kolben hat A₁ = 2 cm², der große zuerst A₂ = 20 cm². Auf dem großen Kolben steht ein Auto mit 5000 N.

Du hast die Kraft F₁ auf den kleinen Kolben verändert und geprüft, ob das Auto steigt. Es galt: 500 N genügen, 475 N nicht. Bei 500 N ist der Druck im Öl p = 500 N / 2 cm² = 250 N/cm². Auf den großen Kolben wirken dann 250 N/cm² · 20 cm² = 5000 N – genau das Gewicht des Autos. Bei 475 N sind es nur 4750 N, das reicht nicht.

Dann wurde der große Kolben auf A₂ = 100 cm² vergrößert. Viele erwarten jetzt noch immer 500 N. Es genügen aber **100 N** (75 N nicht): p = 100 N / 2 cm² = 50 N/cm², und 50 N/cm² · 100 cm² = 5000 N.

<table><tr><th>A₂</th><th>A₂ / A₁</th><th>nötige Kraft F₁</th></tr><tr><td>20 cm²</td><td>10</td><td>500 N</td></tr><tr><td>100 cm²</td><td>50</td><td>100 N</td></tr></table>

Zuletzt hast du den kleinen Kolben 20 cm hinuntergedrückt (A₂ = 100 cm²). Das Auto stieg nur um **0,4 cm**. Der kleine Kolben verdrängt 2 cm² · 20 cm = 40 cm³ Öl. Dieses Öl verteilt sich unter dem großen Kolben auf 100 cm²: 40 cm³ / 100 cm² = 0,4 cm.`,
    zh: `实验室里有两个装满油、底部相连的圆筒。小活塞的面积 A₁ = 2 cm²，大活塞一开始是 A₂ = 20 cm²。大活塞上停着一辆 5000 N 的汽车。

你改变了作用在小活塞上的力 F₁，看汽车是否上升。结果是：500 N 就够了，475 N 不够。F₁ = 500 N 时，油中的压强 p = 500 N / 2 cm² = 250 N/cm²。于是大活塞上的力为 250 N/cm² · 20 cm² = 5000 N——正好等于汽车的重力。475 N 时只有 4750 N，不够。

然后大活塞换成 A₂ = 100 cm²。很多人这时仍以为要 500 N，其实只需要 **100 N**（75 N 不够）：p = 100 N / 2 cm² = 50 N/cm²，50 N/cm² · 100 cm² = 5000 N。

<table><tr><th>A₂</th><th>A₂ / A₁</th><th>所需的力 F₁</th></tr><tr><td>20 cm²</td><td>10</td><td>500 N</td></tr><tr><td>100 cm²</td><td>50</td><td>100 N</td></tr></table>

最后你把小活塞向下压了 20 cm（A₂ = 100 cm²）。汽车只升高了 **0.4 cm**。小活塞排出 2 cm² · 20 cm = 40 cm³ 的油，这些油在大活塞下面分布在 100 cm² 上：40 cm³ / 100 cm² = 0.4 cm。`,
    en: `In the lab you see two cylinders filled with oil and joined at the bottom. The small piston has A₁ = 2 cm², the large one at first A₂ = 20 cm². A car of 5000 N stands on the large piston.

You changed the force F₁ on the small piston and checked whether the car rises. 500 N is enough, 475 N is not. At 500 N the pressure in the oil is p = 500 N / 2 cm² = 250 N/cm². On the large piston this gives 250 N/cm² · 20 cm² = 5000 N – exactly the weight of the car. At 475 N it is only 4750 N, which is not enough.

Then the large piston was enlarged to A₂ = 100 cm². Many people still expect 500 N now. But **100 N** is enough (75 N is not): p = 100 N / 2 cm² = 50 N/cm², and 50 N/cm² · 100 cm² = 5000 N.

<table><tr><th>A₂</th><th>A₂ / A₁</th><th>force needed F₁</th></tr><tr><td>20 cm²</td><td>10</td><td>500 N</td></tr><tr><td>100 cm²</td><td>50</td><td>100 N</td></tr></table>

Finally you pushed the small piston down 20 cm (A₂ = 100 cm²). The car rose only **0.4 cm**. The small piston displaces 2 cm² · 20 cm = 40 cm³ of oil. Under the large piston this oil spreads over 100 cm²: 40 cm³ / 100 cm² = 0.4 cm.`
  },
  why: {
    de: `Eine Flüssigkeit lässt sich praktisch nicht zusammendrücken, und sie gibt einen Druck nach allen Seiten gleich weiter. Drückst du auf den kleinen Kolben, entsteht im ganzen Öl derselbe Druck p. (Gleiche Höhe der Kolben und Reibung vernachlässigt – so ist es im Labor.)

Druck bedeutet: Kraft pro Fläche. Derselbe Druck auf eine größere Fläche ergibt eine größere Kraft. Die große Fläche „sammelt“ gewissermaßen viele kleine Druckkräfte ein. Stell dir den großen Kolben als 50 kleine Kolben von je 2 cm² vor, die alle denselben Druck spüren: Jeder bekommt 100 N, zusammen 5000 N.

Gewinnst du dadurch Energie? Nein. Das Öl ist nicht zusammendrückbar, also gilt: Das Volumen, das der kleine Kolben verdrängt, taucht beim großen Kolben wieder auf. Daher ist A₁ · s₁ = A₂ · s₂. Ist die Fläche 50-mal so groß, ist der Weg nur der 50. Teil. Kraft mal Weg bleibt gleich: 100 N · 20 cm = 5000 N · 0,4 cm. Das ist die [[goldene_regel|goldene Regel der Mechanik]] – hier ohne Reibungsverluste.

Wenn du also ein schweres Auto mit kleiner Kraft hebst, bezahlst du mit vielen langen Wegen. Darum pumpt man bei einem Wagenheber so oft.`,
    zh: `液体几乎不可压缩，而且会把压强向各个方向同样地传递。你压小活塞，整个油里就产生同样的压强 p。（两个活塞等高、摩擦忽略不计——实验室里就是这样。）

压强就是单位面积上的力。同样的压强作用在更大的面积上，力就更大。大面积好像把许多小的压力“收集”起来。你可以把大活塞想成 50 个各为 2 cm² 的小活塞，它们感受到同样的压强：每个得到 100 N，合起来 5000 N。

这样会得到能量吗？不会。油不可压缩，所以小活塞排出的体积会在大活塞那边再出现：A₁ · s₁ = A₂ · s₂。面积是 50 倍，距离就只有 50 分之一。力乘距离不变：100 N · 20 cm = 5000 N · 0.4 cm。这就是[[goldene_regel]]——这里没有摩擦损失。

所以用小力举起沉重的汽车，代价是要走很多段很长的距离。这就是用千斤顶时要压那么多次的原因。`,
    en: `A liquid can hardly be compressed, and it passes pressure on equally in all directions. When you press the small piston, the same pressure p arises in all the oil. (Pistons at the same height and friction neglected – as in the lab.)

Pressure means force per area. The same pressure on a larger area gives a larger force. The large area "collects" many small pressure forces. Imagine the large piston as 50 small pistons of 2 cm² each, all feeling the same pressure: each gets 100 N, together 5000 N.

Do you gain energy this way? No. Oil cannot be compressed, so the volume the small piston displaces reappears at the large piston: A₁ · s₁ = A₂ · s₂. If the area is 50 times as large, the distance is only a 50th. Force times distance stays the same: 100 N · 20 cm = 5000 N · 0.4 cm. This is the [[goldene_regel|golden rule of mechanics]] – here without friction losses.

So lifting a heavy car with a small force is paid for with many long strokes. That is why you pump a car jack so often.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen reichen: Der Druck ist auf beiden Seiten gleich, und das verdrängte Volumen bleibt gleich.',
      zh: '两个等式就够了：两边的压强相同，被排开的体积不变。',
      en: 'Two equations are enough: the pressure is the same on both sides, and the displaced volume stays the same.'
    },
    eq: 'F₁ / A₁ = F₂ / A₂   und   A₁ · s₁ = A₂ · s₂',
    read: {
      de: 'F eins durch A eins gleich F zwei durch A zwei; A eins mal s eins gleich A zwei mal s zwei. Daraus: F₂ = F₁ · A₂ / A₁ und s₂ = s₁ · A₁ / A₂.',
      zh: 'F₁ 除以 A₁ 等于 F₂ 除以 A₂；A₁ 乘 s₁ 等于 A₂ 乘 s₂。由此得：F₂ = F₁ · A₂ / A₁，s₂ = s₁ · A₁ / A₂。',
      en: 'F one over A one equals F two over A two; A one times s one equals A two times s two. From this: F₂ = F₁ · A₂ / A₁ and s₂ = s₁ · A₁ / A₂.'
    },
    symbols: [
      ['F₁, F₂', { de: 'Kraft auf den kleinen bzw. großen Kolben in Newton (N)', zh: '作用在小活塞、大活塞上的力，单位牛顿（N）', en: 'force on the small and the large piston in newtons (N)' }],
      ['A₁, A₂', { de: 'Fläche des kleinen bzw. großen Kolbens in cm²', zh: '小活塞、大活塞的面积，单位 cm²', en: 'area of the small and the large piston in cm²' }],
      ['s₁, s₂', { de: 'Weg des kleinen bzw. großen Kolbens in cm', zh: '小活塞、大活塞移动的距离，单位 cm', en: 'distance moved by the small and the large piston in cm' }],
      ['p', { de: 'Druck im Öl in N/cm²: p = F₁ / A₁ = F₂ / A₂', zh: '油中的压强，单位 N/cm²：p = F₁ / A₁ = F₂ / A₂', en: 'pressure in the oil in N/cm²: p = F₁ / A₁ = F₂ / A₂' }]
    ],
    example: {
      de: `Du willst 5000 N mit A₁ = 2 cm² und A₂ = 100 cm² heben. Flächenverhältnis: 100 / 2 = 50. Also F₁ = 5000 N / 50 = **100 N**.

Der Druck dabei: p = 100 N / 2 cm² = 50 N/cm².

Wie weit musst du drücken, um das Auto um 2 cm zu heben? s₁ = s₂ · A₂ / A₁ = 2 cm · 50 = **100 cm**. Bei 100 N Kraft sind das 100 N · 100 cm = 10 000 N·cm – dieselbe Arbeit wie 5000 N · 2 cm.`,
      zh: `你想用 A₁ = 2 cm² 和 A₂ = 100 cm² 举起 5000 N。面积比：100 / 2 = 50。所以 F₁ = 5000 N / 50 = **100 N**。

这时的压强：p = 100 N / 2 cm² = 50 N/cm²。

要把汽车举高 2 cm，要压多远？s₁ = s₂ · A₂ / A₁ = 2 cm · 50 = **100 cm**。力为 100 N 时，100 N · 100 cm = 10 000 N·cm——和 5000 N · 2 cm 做的功相同。`,
      en: `You want to lift 5000 N with A₁ = 2 cm² and A₂ = 100 cm². Area ratio: 100 / 2 = 50. So F₁ = 5000 N / 50 = **100 N**.

The pressure: p = 100 N / 2 cm² = 50 N/cm².

How far must you push to lift the car by 2 cm? s₁ = s₂ · A₂ / A₁ = 2 cm · 50 = **100 cm**. With a force of 100 N that is 100 N · 100 cm = 10,000 N·cm – the same work as 5000 N · 2 cm.`
    },
    deeper: {
      de: 'Das Maß für den Druck im Alltag ist das Pascal: 1 Pa = 1 N/m². Weil 1 m² = 10 000 cm² ist, gilt 1 N/cm² = 10 000 Pa. Die 50 N/cm² aus dem Beispiel sind also 500 000 Pa.',
      zh: '日常中压强的单位是帕斯卡：1 Pa = 1 N/m²。因为 1 m² = 10 000 cm²，所以 1 N/cm² = 10 000 Pa。例子中的 50 N/cm² 就是 500 000 Pa。',
      en: 'In everyday use pressure is measured in pascals: 1 Pa = 1 N/m². Because 1 m² = 10,000 cm², 1 N/cm² = 10,000 Pa. So the 50 N/cm² in the example are 500,000 Pa.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim großen Kolben ist der Druck größer, darum ist dort die Kraft größer.“', zh: '“大活塞处压强更大，所以那里的力更大。”', en: '"The pressure is greater at the large piston, so the force is greater there."' },
      fix: {
        de: 'Der Druck ist überall gleich (bei gleicher Höhe). Die Kraft ist größer, weil derselbe Druck auf eine größere Fläche wirkt: F = p · A.',
        zh: '压强处处相同（等高时）。力更大，是因为同样的压强作用在更大的面积上：F = p · A。',
        en: 'The pressure is the same everywhere (at the same height). The force is greater because the same pressure acts on a larger area: F = p · A.'
      }
    },
    {
      claim: { de: '„Die Anlage macht aus wenig Energie viel Energie.“', zh: '“这种装置能把少量能量变成大量能量。”', en: '"The system turns a little energy into a lot of energy."' },
      fix: {
        de: 'Die Kraft wird verstärkt, die Arbeit nicht: Der kleine Kolben legt einen langen Weg zurück, der große nur einen kurzen. Kraft mal Weg bleibt gleich (ohne Reibung). In der Wirklichkeit geht durch Reibung sogar etwas verloren.',
        zh: '被放大的是力，不是功：小活塞走很长的距离，大活塞只走很短的距离。力乘距离不变（无摩擦时）。实际中摩擦还会损失一部分。',
        en: 'The force is multiplied, the work is not: the small piston moves a long way, the large one only a short way. Force times distance stays the same (without friction). In reality some is even lost to friction.'
      }
    },
    {
      claim: { de: '„Wenn der große Kolben größer wird, braucht man trotzdem 500 N wie vorher.“', zh: '“大活塞变大了，所需的力还是跟原来一样 500 N。”', en: '"If the large piston gets bigger, you still need 500 N as before."' },
      fix: {
        de: 'Das Verhältnis A₂ / A₁ entscheidet. Mit 100 cm² statt 20 cm² (5-mal so groß) ist es 50 statt 10, und die nötige Kraft sinkt von 500 N auf 100 N.',
        zh: '起决定作用的是比值 A₂ / A₁。大活塞从 20 cm² 变成 100 cm²（5 倍），比值由 10 变成 50，所需的力从 500 N 降到 100 N。',
        en: 'The ratio A₂ / A₁ decides. With 100 cm² instead of 20 cm² (5 times as large) it is 50 instead of 10, and the force needed drops from 500 N to 100 N.'
      }
    },
    {
      claim: { de: '„Der große Kolben hebt sich genauso weit, wie man den kleinen hinunterdrückt.“', zh: '“大活塞上升的距离和小活塞下压的距离一样。”', en: '"The large piston rises as far as the small one is pushed down."' },
      fix: {
        de: 'Das verdrängte Ölvolumen verteilt sich auf die größere Fläche. Bei A₂ = 50 · A₁ steigt der große Kolben nur den 50. Teil des Weges: 20 cm → 0,4 cm.',
        zh: '排出的油的体积分布在更大的面积上。A₂ = 50 · A₁ 时，大活塞只上升 50 分之一的距离：20 cm → 0.4 cm。',
        en: 'The displaced volume of oil spreads over the larger area. With A₂ = 50 · A₁ the large piston rises only a 50th of the distance: 20 cm → 0.4 cm.'
      }
    }
  ],
  life: {
    de: `**Wagenheber:** Eine kleine Pumpe drückt Öl unter einen großen Kolben. Mit einer Hand hebst du so ein Auto, aber mit vielen Pumpenhüben – jeder Hub hebt es nur ein Stück. Zwei Ventile sorgen dafür, dass das Öl nicht zurückfließt.

**Bremsen:** Beim Auto drückst du das Pedal, und Bremsflüssigkeit überträgt den Druck zu den Bremsen an den Rädern. Dort sind die Kolben meist größer als der im Hauptbremszylinder, deshalb wird die Kraft vergrößert. Außerdem erreicht die Flüssigkeit alle vier Räder gleichzeitig.

**Bagger und Hebebühne:** Der Arm eines Baggers und viele Hebebühnen in Werkstätten werden von Hydraulikzylindern bewegt. Eine Pumpe erzeugt den Druck, das Öl schiebt die Kolben.

Auch das nächste Thema hat mit Bewegung zu tun, nur ohne Flüssigkeit: In der nächsten Lektion „Waagerechter und schräger Wurf“ untersuchst du, wie ein Ball fliegt, wenn er schräg abgeworfen wird.`,
    zh: `**千斤顶：** 一个小泵把油压到大活塞下面。你用一只手就能举起汽车，但要压很多下——每一下只举高一小段。两个阀门防止油倒流。

**刹车：** 汽车里你踩下踏板，刹车油把压强传到车轮处的刹车装置。那里的活塞通常比主刹车缸里的大，所以力被放大。而且刹车油能同时到达四个车轮。

**挖掘机和举升机：** 挖掘机的臂和修车厂的许多举升机由液压缸驱动。泵产生压强，油推动活塞。

下一个主题同样与运动有关，只是没有液体：在下一课“平抛与斜抛运动”中，你要研究球被斜着抛出时是怎样飞行的。`,
    en: `**Car jack:** A small pump pushes oil under a large piston. With one hand you lift a car, but with many strokes – each stroke raises it only a little. Two valves stop the oil from flowing back.

**Brakes:** In a car you press the pedal, and brake fluid carries the pressure to the brakes at the wheels. The pistons there are usually larger than the one in the master cylinder, so the force is multiplied. The fluid also reaches all four wheels at the same time.

**Excavators and vehicle lifts:** The arm of an excavator and many lifts in workshops are moved by hydraulic cylinders. A pump creates the pressure, and the oil pushes the pistons.

The next topic is also about motion, but without liquids: in the next lesson "Projectile motion" you study how a ball flies when it is thrown at an angle.`
  },
  quiz: [
    {
      q: { de: 'Ein hydraulischer Heber (ideal, keine Reibung, Kolben gleich hoch) hat A₁ = 5 cm² und A₂ = 100 cm². Auf den kleinen Kolben wirken 60 N. Welche Kraft entsteht am großen Kolben?', zh: '一个理想的液压举升装置（无摩擦，两活塞等高）的 A₁ = 5 cm²，A₂ = 100 cm²。小活塞上的力为 60 N。大活塞上产生多大的力？', en: 'A hydraulic jack (ideal, no friction, pistons at the same height) has A₁ = 5 cm² and A₂ = 100 cm². 60 N act on the small piston. What force arises at the large piston?' },
      options: [
        { de: '1200 N', zh: '1200 N', en: '1200 N' },
        { de: '300 N', zh: '300 N', en: '300 N' },
        { de: '12 N', zh: '12 N', en: '12 N' }
      ],
      answer: 0,
      explain: { de: 'Das Flächenverhältnis ist 100 / 5 = 20, also F₂ = 20 · 60 N = 1200 N. 300 N käme heraus, wenn man mit 5 statt mit 20 multipliziert; 12 N, wenn man teilt statt multipliziert.', zh: '面积比为 100 / 5 = 20，所以 F₂ = 20 · 60 N = 1200 N。如果乘的是 5 而不是 20，会得到 300 N；如果除而不是乘，会得到 12 N。', en: 'The area ratio is 100 / 5 = 20, so F₂ = 20 · 60 N = 1200 N. 300 N comes from multiplying by 5 instead of 20; 12 N from dividing instead of multiplying.' }
    },
    {
      q: { de: 'Dieselbe Anlage (A₂ / A₁ = 20, ideal, Öl nicht zusammendrückbar, kein Öl geht verloren). Der große Kolben soll um 2 cm steigen. Wie weit muss der kleine Kolben hinunter?', zh: '同一装置（A₂ / A₁ = 20，理想情形，油不可压缩、不损失）。大活塞要上升 2 cm，小活塞要下压多远？', en: 'The same system (A₂ / A₁ = 20, ideal, oil incompressible, no oil lost). The large piston is to rise 2 cm. How far must the small piston go down?' },
      options: [
        { de: '40 cm', zh: '40 cm', en: '40 cm' },
        { de: '0,1 cm', zh: '0.1 cm', en: '0.1 cm' },
        { de: '2 cm', zh: '2 cm', en: '2 cm' }
      ],
      answer: 0,
      explain: { de: 'Der kleine Kolben muss den 20-fachen Weg zurücklegen: s₁ = 2 cm · 20 = 40 cm. Das Ölvolumen A₁ · s₁ muss gleich A₂ · s₂ sein. 0,1 cm kommt heraus, wenn man das Verhältnis falsch herum benutzt (2 cm / 20).', zh: '小活塞要走 20 倍的距离：s₁ = 2 cm · 20 = 40 cm。油的体积 A₁ · s₁ 必须等于 A₂ · s₂。0.1 cm 是把比值用反了（2 cm / 20）。', en: 'The small piston must travel 20 times the distance: s₁ = 2 cm · 20 = 40 cm. The oil volume A₁ · s₁ must equal A₂ · s₂. 0.1 cm comes from using the ratio the wrong way round (2 cm / 20).' }
    },
    {
      q: { de: 'In derselben Anlage (ideal, Kolben gleich hoch) drücken 60 N auf den kleinen Kolben mit 5 cm². Wie groß ist der Druck im Öl?', zh: '在同一装置中（理想，两活塞等高），60 N 的力作用在 5 cm² 的小活塞上。油中的压强是多大？', en: 'In the same system (ideal, pistons at the same height) 60 N act on the small piston of 5 cm². How large is the pressure in the oil?' },
      options: [
        { de: '12 N/cm² – am großen Kolben genauso groß', zh: '12 N/cm²——大活塞处也一样大', en: '12 N/cm² – equally large at the large piston' },
        { de: '12 N/cm² am kleinen, 240 N/cm² am großen Kolben', zh: '小活塞处 12 N/cm²，大活塞处 240 N/cm²', en: '12 N/cm² at the small piston, 240 N/cm² at the large one' },
        { de: '60 N/cm² überall', zh: '处处 60 N/cm²', en: '60 N/cm² everywhere' }
      ],
      answer: 0,
      explain: { de: 'p = F₁ / A₁ = 60 N / 5 cm² = 12 N/cm², und dieser Druck ist im ganzen Öl gleich. Am großen Kolben ist daher F₂ = 12 N/cm² · 100 cm² = 1200 N. Nur die Kraft ist größer, nicht der Druck.', zh: 'p = F₁ / A₁ = 60 N / 5 cm² = 12 N/cm²，这个压强在整个油中都相同。所以大活塞上 F₂ = 12 N/cm² · 100 cm² = 1200 N。更大的只是力，不是压强。', en: 'p = F₁ / A₁ = 60 N / 5 cm² = 12 N/cm², and this pressure is the same throughout the oil. So at the large piston F₂ = 12 N/cm² · 100 cm² = 1200 N. Only the force is larger, not the pressure.' }
    }
  ],
  ledger: [
    { v: 250, calc: () => 500 / 2, note: 'p at F1 = 500 N, A1 = 2 cm² (N/cm²)' },
    { v: 5000, calc: () => 250 * 20, note: 'F2 = p · A2 with A2 = 20' },
    { v: 4750, calc: () => 475 / 2 * 20, note: 'F2 at F1 = 475 N' },
    { v: 5, calc: () => 100 / 20, note: 'A2 grows 5-fold (100/20)' },
    { v: 10, calc: () => 20 / 2, note: 'area ratio 20/2' },
    { v: 50, calc: () => 100 / 2, note: 'p at F1 = 100 N, A1 = 2; also area ratio 100/2' },
    { v: 5000, calc: () => 50 * 100, note: 'F2 with A2 = 100' },
    { v: 40, calc: () => 2 * 20, note: 'displaced volume cm³' },
    { v: 0.4, calc: () => 40 / 100, note: 'rise of large piston cm' },
    { v: 5000, calc: () => 100 * 50, note: 'weight of car = 100 N · 50' },
    { v: 100, calc: () => 5000 / 50, note: 'F1 in worked example' },
    { v: 100, calc: () => 2 * 50, note: 's1 in worked example (cm)' },
    { v: 10000, calc: () => 100 * 100, note: 'work in N·cm, 100 N · 100 cm' },
    { v: 10000, calc: () => 5000 * 2, note: 'work in N·cm, 5000 N · 2 cm' },
    { v: 500000, calc: () => 50 * 10000, note: '50 N/cm² in Pa' },
    { v: 1200, calc: () => 60 * 100 / 5, note: 'quiz 1: F2' },
    { v: 20, calc: () => 100 / 5, note: 'quiz 1: area ratio' },
    { v: 300, calc: () => 60 * 5, note: 'quiz 1 wrong option' },
    { v: 12, calc: () => 60 / 5, note: 'quiz 1/3: p in N/cm²' },
    { v: 40, calc: () => 2 * 100 / 5, note: 'quiz 2: s1 in cm' },
    { v: 0.1, calc: () => 2 / 20, note: 'quiz 2 wrong option' },
    { v: 240, calc: () => 12 * 20, note: 'quiz 3 wrong option' }
  ]
});
