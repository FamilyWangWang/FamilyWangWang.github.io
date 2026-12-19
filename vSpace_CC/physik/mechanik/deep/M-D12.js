/* M-D12 · Wissen: Strömungen: Kontinuität und Bernoulli / 流体：连续性方程与伯努利原理 / Flow: continuity and Bernoulli */
Lab.deep({
  id: 'M-D12',
  lead: {
    de: 'Durch jeden Querschnitt eines Rohres muss pro Sekunde gleich viel Wasser fließen – darum strömt es in einer Engstelle schneller. Und weil es dort schneller wird, muss es vorne einen kleineren Druck haben als hinten: Wo das Wasser schnell fließt, ist der Druck klein. Das fassen die [[kontinuitaetsgleichung|Kontinuitätsgleichung]] **A · v = konstant** und das [[bernoulli|Gesetz von Bernoulli]] **p + ½ρv² = konstant** zusammen.',
    zh: '每秒流过管子每个截面的水量必须相同——所以水在细管处流得更快。而水在那里变快，就要求它前方的压强比后方小：水流得快的地方，压强小。[[kontinuitaetsgleichung|连续性方程]] **A · v = 常量** 和[[bernoulli|伯努利原理]] **p + ½ρv² = 常量** 把这两点概括了起来。',
    en: 'In every second the same amount of water must flow through every cross-section of a pipe – so it flows faster in a constriction. And because it speeds up there, the pressure ahead of it must be lower than behind it: where water flows fast, the pressure is low. This is summed up by the [[kontinuitaetsgleichung|continuity equation]] **A · v = constant** and [[bernoulli|Bernoulli\'s law]] **p + ½ρv² = constant**.'
  },
  seen: {
    de: `Du hast ein waagerechtes Rohr gesehen, durch das Wasser strömt, ohne Reibung. Drei Steigrohre zeigen den Druck: Je höher das Wasser darin steht, desto größer ist der Druck an dieser Stelle. Im gleichmäßig dicken Rohr stand das Wasser überall 40 cm hoch.

Dann bekam das Rohr in der Mitte eine Engstelle mit halbem Querschnitt (A₂/A₁ = 1/2). Vor der Engstelle fließt das Wasser mit v₁ = 1 m/s. Weil in jeder Sekunde durch die Engstelle genauso viel Wasser muss wie davor, fließt es dort mit v₂ = 2 m/s. Im mittleren Steigrohr sank das Wasser um 15,3 cm auf 24,7 cm, die beiden äußeren blieben bei 40 cm.

Beim Messen hast du v₁ verändert, die Engstelle blieb bei 1/2:

<table><tr><th>v₁</th><th>v₂</th><th>Δp</th><th>Δh</th></tr><tr><td>0,75 m/s</td><td>1,5 m/s</td><td>844 Pa</td><td>8,6 cm</td></tr><tr><td>1 m/s</td><td>2 m/s</td><td>1500 Pa</td><td>15,3 cm</td></tr><tr><td>1,5 m/s</td><td>3 m/s</td><td>3375 Pa</td><td>34,4 cm</td></tr></table>

Das Diagramm zeigt dazu: Der **statische Druck** p (blau) wird in der Engstelle kleiner, der **Staudruck** ½ρv² (orange) wächst im gleichen Maß. Die Summe bleibt an allen drei Stellen gleich, bei v₁ = 1 m/s sind es 4420 Pa (Überdruck gegenüber der Luft).

Bei der schwächeren Verengung A₂/A₁ = 2/3 hättest du v₂ = 1,5 m/s und nur Δh = 6,4 cm gefunden: weniger Verengung, weniger Druckabfall.`,
    zh: `你看到的是一根水平管，水在其中流动，没有摩擦。三根测压管显示压强：管中水柱越高，该处压强越大。在粗细均匀的管中，各处水柱都是 40 cm 高。

然后管子中间出现了一段截面减半的细管（A₂/A₁ = 1/2）。细管之前水流速度为 v₁ = 1 m/s。因为每秒流过细管的水量必须与细管之前相同，所以那里的流速是 v₂ = 2 m/s。中间测压管中的水位下降了 15.3 cm，变成 24.7 cm，两侧的仍是 40 cm。

测量时你改变了 v₁，细管保持在 1/2：

<table><tr><th>v₁</th><th>v₂</th><th>Δp</th><th>Δh</th></tr><tr><td>0.75 m/s</td><td>1.5 m/s</td><td>844 Pa</td><td>8.6 cm</td></tr><tr><td>1 m/s</td><td>2 m/s</td><td>1500 Pa</td><td>15.3 cm</td></tr><tr><td>1.5 m/s</td><td>3 m/s</td><td>3375 Pa</td><td>34.4 cm</td></tr></table>

图中也能看出：**静压** p（蓝色）在细管处变小，**动压** ½ρv²（橙色）按同样的量增大。三处的总和相同；v₁ = 1 m/s 时是 4420 Pa（相对大气的表压）。

如果缩得少一些，A₂/A₁ = 2/3，你会得到 v₂ = 1.5 m/s，Δh 只有 6.4 cm：收缩越小，压强降得越少。`,
    en: `You saw a horizontal pipe with water flowing through it, without friction. Three standpipes show the pressure: the higher the water in them, the greater the pressure at that point. In the pipe of constant width the water stood 40 cm high everywhere.

Then the pipe got a constriction in the middle with half the cross-section (A₂/A₁ = 1/2). Before the constriction the water flows at v₁ = 1 m/s. Because the same amount of water must pass through the constriction every second as before it, it flows there at v₂ = 2 m/s. In the middle standpipe the water dropped by 15.3 cm to 24.7 cm, the two outer ones stayed at 40 cm.

For the measurement you changed v₁ while the constriction stayed at 1/2:

<table><tr><th>v₁</th><th>v₂</th><th>Δp</th><th>Δh</th></tr><tr><td>0.75 m/s</td><td>1.5 m/s</td><td>844 Pa</td><td>8.6 cm</td></tr><tr><td>1 m/s</td><td>2 m/s</td><td>1500 Pa</td><td>15.3 cm</td></tr><tr><td>1.5 m/s</td><td>3 m/s</td><td>3375 Pa</td><td>34.4 cm</td></tr></table>

The diagram shows it as well: the **static pressure** p (blue) gets smaller in the constriction, the **dynamic pressure** ½ρv² (orange) grows by the same amount. The sum is the same at all three places; at v₁ = 1 m/s it is 4420 Pa (gauge pressure, relative to the air).

With the weaker constriction A₂/A₁ = 2/3 you would have found v₂ = 1.5 m/s and only Δh = 6.4 cm: less constriction, less pressure drop.`
  },
  why: {
    de: `**Kontinuität.** Wasser lässt sich praktisch nicht zusammendrücken. Würde vor der Engstelle mehr Wasser ankommen, als sie pro Sekunde durchlässt, müsste es sich dort stauen oder sich zusammenpressen – beides passiert nicht. Also ist der Volumenstrom, das Volumen pro Sekunde, überall gleich: Querschnittsfläche mal Geschwindigkeit. Halbe Fläche heißt doppelte Geschwindigkeit. Stell dir eine Autobahn vor, die von zwei Spuren auf eine verengt wird. Wenn in jeder Minute gleich viele Autos hindurchkommen sollen, ohne dass sich ein Stau bildet, müssen sie auf der einen Spur doppelt so schnell fahren.

**Druck.** Jetzt kommt der Schritt, der oft überrascht. Wasser, das in die Engstelle hineinströmt, wird von 1 m/s auf 2 m/s beschleunigt. Nach Newton braucht jede Beschleunigung eine Kraft nach vorne. Im waagerechten Rohr gibt es nur eine Möglichkeit: Der Druck hinter dem Wasserpaket ist größer als der Druck vor ihm. Der Druck fällt also zur Engstelle hin ab. Beim Verlassen der Engstelle wird das Wasser wieder langsamer, dafür muss der Druck vorne größer sein – er steigt wieder auf 40 cm an.

**Energie.** Wer es lieber als Energie sieht: Pro Kubikmeter Wasser ist ½ρv² die Bewegungsenergie. Mehr davon in der Engstelle muss aus der Druckarbeit kommen, die das Wasser verrichtet; also bleibt weniger Druck übrig. Ohne Reibung geht nichts verloren, darum ist die Summe p + ½ρv² konstant.`,
    zh: `**连续性。** 水几乎不可压缩。如果到达细管前的水比细管每秒能通过的多，水就必须在那里堆积或者被压缩——两者都不会发生。所以体积流量，即每秒流过的体积，处处相同：截面积乘以速度。面积减半，速度加倍。想一想高速公路从两条车道并成一条：如果每分钟要通过同样多的车、又不能堵车，它们在这一条车道上就要开得快一倍。

**压强。** 现在是常常让人意外的一步。水流进细管时，速度从 1 m/s 加到 2 m/s。按牛顿定律，任何加速都需要一个向前的力。在水平管中只有一种可能：这一小团水后方的压强比前方大。所以压强向细管方向逐渐降低。水离开细管时又变慢，为此前方的压强要更大——压强又回升到 40 cm 的水柱。

**能量。** 如果你更喜欢用能量来看：每立方米水的动能是 ½ρv²。细管中增加的这部分动能，必须来自水所做的压力功，所以剩下的压强就变小了。没有摩擦时没有损失，所以 p + ½ρv² 之和不变。`,
    en: `**Continuity.** Water is practically incompressible. If more water arrived at the constriction than it lets through each second, the water would have to pile up or be squeezed together – neither happens. So the volume flow, the volume per second, is the same everywhere: cross-sectional area times speed. Half the area means double the speed. Think of a motorway narrowing from two lanes to one: if the same number of cars is to get through every minute without a jam, they must drive twice as fast on the one lane.

**Pressure.** Now comes the step that often surprises. Water flowing into the constriction is accelerated from 1 m/s to 2 m/s. By Newton, every acceleration needs a force forwards. In a horizontal pipe there is only one possibility: the pressure behind the parcel of water is greater than the pressure in front of it. So the pressure falls towards the constriction. When the water leaves the constriction it slows down again, which needs a greater pressure in front – it rises back to the 40 cm.

**Energy.** If you prefer energy: per cubic metre of water, ½ρv² is the kinetic energy. The extra amount in the constriction must come from the work done by the pressure, so less pressure is left over. Without friction nothing is lost, so the sum p + ½ρv² stays constant.`
  },
  formula: {
    intro: {
      de: 'Zwei Gleichungen beschreiben die reibungsfreie Strömung einer inkompressiblen Flüssigkeit im waagerechten Rohr. Die erste legt die Geschwindigkeit fest, die zweite daraus den Druck.',
      zh: '两个方程描述不可压缩液体在水平管中无摩擦的流动。第一个确定速度，第二个由速度得到压强。',
      en: 'Two equations describe the frictionless flow of an incompressible liquid in a horizontal pipe. The first fixes the speed, the second gives the pressure from it.'
    },
    eq: { de: 'A₁ · v₁ = A₂ · v₂   und   p + ½ · ρ · v² = konstant', zh: 'A₁ · v₁ = A₂ · v₂   和   p + ½ · ρ · v² = 常量', en: 'A₁ · v₁ = A₂ · v₂   and   p + ½ · ρ · v² = constant' },
    read: {
      de: 'Fläche eins mal Geschwindigkeit eins gleich Fläche zwei mal Geschwindigkeit zwei. Und: Druck plus ein halb Dichte mal Geschwindigkeit zum Quadrat bleibt gleich. Daraus folgt Δp = ½ρ(v₂² − v₁²).',
      zh: 'A₁ 乘 v₁ 等于 A₂ 乘 v₂。以及：压强加二分之一 ρ 乘速度的平方保持不变。由此得出 Δp = ½ρ(v₂² − v₁²)。',
      en: 'area one times speed one equals area two times speed two. And: pressure plus one half density times speed squared stays the same. It follows that Δp = ½ρ(v₂² − v₁²).'
    },
    symbols: [
      ['A', { de: 'Querschnittsfläche des Rohres in m²', zh: '管的截面积，单位 m²', en: 'cross-sectional area of the pipe in m²' }],
      ['v', { de: 'Strömungsgeschwindigkeit in m/s', zh: '流速，单位 m/s', en: 'flow speed in m/s' }],
      ['p', { de: 'statischer Druck in Pascal (Pa), 1 Pa = 1 N/m²', zh: '静压，单位帕（Pa），1 Pa = 1 N/m²', en: 'static pressure in pascal (Pa), 1 Pa = 1 N/m²' }],
      ['ρ', { de: 'Dichte der Flüssigkeit in kg/m³ (Wasser: 1000 kg/m³)', zh: '液体密度，单位 kg/m³（水：1000 kg/m³）', en: 'density of the liquid in kg/m³ (water: 1000 kg/m³)' }],
      ['½ρv²', { de: 'Staudruck in Pa', zh: '动压，单位 Pa', en: 'dynamic pressure in Pa' }]
    ],
    example: {
      de: `Wasser, v₁ = 1,5 m/s, Engstelle A₂/A₁ = 1/2.

1. Kontinuität: v₂ = v₁ · A₁/A₂ = 1,5 m/s · 2 = **3 m/s**.
2. Bernoulli: Δp = ½ · 1000 kg/m³ · ((3 m/s)² − (1,5 m/s)²) = 500 kg/m³ · 6,75 m²/s² = **3375 Pa**.
3. Wassersäule: Δh = Δp / (ρ · g) = 3375 Pa / (1000 kg/m³ · 9,81 m/s²) = 0,344 m = **34,4 cm** – genau der Wert aus deiner Messung.

Bei der halben Geschwindigkeit (0,75 m/s) rechnest du denselben Weg: Δp = 844 Pa, Δh = 8,6 cm, also ein Viertel des Wertes.`,
      zh: `水，v₁ = 1.5 m/s，细管 A₂/A₁ = 1/2。

1. 连续性：v₂ = v₁ · A₁/A₂ = 1.5 m/s · 2 = **3 m/s**。
2. 伯努利：Δp = ½ · 1000 kg/m³ · ((3 m/s)² − (1.5 m/s)²) = 500 kg/m³ · 6.75 m²/s² = **3375 Pa**。
3. 水柱：Δh = Δp / (ρ · g) = 3375 Pa / (1000 kg/m³ · 9.81 m/s²) = 0.344 m = **34.4 cm**——正是你测得的值。

速度减半（0.75 m/s）时，用同样的办法：Δp = 844 Pa，Δh = 8.6 cm，即前者的四分之一。`,
      en: `Water, v₁ = 1.5 m/s, constriction A₂/A₁ = 1/2.

1. Continuity: v₂ = v₁ · A₁/A₂ = 1.5 m/s · 2 = **3 m/s**.
2. Bernoulli: Δp = ½ · 1000 kg/m³ · ((3 m/s)² − (1.5 m/s)²) = 500 kg/m³ · 6.75 m²/s² = **3375 Pa**.
3. Water column: Δh = Δp / (ρ · g) = 3375 Pa / (1000 kg/m³ · 9.81 m/s²) = 0.344 m = **34.4 cm** – exactly the value from your measurement.

At half the speed (0.75 m/s) you calculate the same way: Δp = 844 Pa, Δh = 8.6 cm, a quarter of the value.`
    },
    deeper: {
      de: 'Gilt das Gesetz nur für Wasser? Es gilt für jede reibungsfreie Strömung ohne Dichteänderung – auch für Luft, solange sie deutlich langsamer als der Schall strömt. Fließt die Flüssigkeit nicht waagerecht, kommt die Höhe hinzu: p + ½ρv² + ρgh = konstant. Das gilt bei zeitlich gleichbleibender Strömung entlang einer Stromlinie, also längs der Bahn eines Wasserteilchens.',
      zh: '这个定律只适用于水吗？它适用于任何无摩擦、密度不变的流动——也适用于空气，只要空气流速远小于声速。如果液体不是水平流动，还要加上高度：p + ½ρv² + ρgh = 常量。对不随时间变化的流动，这个关系沿流线成立，即沿水的一个小质点所走的路径。',
      en: 'Does the law only hold for water? It holds for any frictionless flow without change of density – for air too, as long as it flows much more slowly than sound. If the liquid does not flow horizontally, the height is added: p + ½ρv² + ρgh = constant. For a steady flow this holds along a streamline, that is, along the path of a particle of water.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo das Wasser schnell fließt, drückt es stärker – der Druck ist dort groß.“', zh: '“水流得快的地方，压得更厉害——那里压强大。”', en: '"Where the water flows fast it pushes harder – the pressure is high there."' },
      fix: {
        de: 'Es ist umgekehrt: In der Engstelle fließt das Wasser am schnellsten, und dort steht es im Steigrohr am niedrigsten. Der Druck **vor** dem Wasser muss kleiner sein als dahinter, sonst würde es nicht beschleunigt.',
        zh: '恰恰相反：在细管处水流得最快，那里的测压管水位却最低。水前方的压强必须比后方小，否则水不会被加速。',
        en: 'It is the other way round: the water flows fastest in the constriction, and there it stands lowest in the standpipe. The pressure **in front of** the water must be lower than behind it, otherwise it would not be accelerated.'
      }
    },
    {
      claim: { de: '„Durch die Engstelle passt weniger Wasser, also kommt hinten weniger heraus.“', zh: '“细管里容不下那么多水，所以后面流出来的水变少了。”', en: '"Less water fits through the constriction, so less comes out behind it."' },
      fix: {
        de: 'In jeder Sekunde fließt durch jeden Querschnitt dasselbe Volumen. Die Engstelle lässt nicht weniger durch, sie lässt es schneller fließen: A · v bleibt gleich.',
        zh: '每秒流过每个截面的体积都相同。细管不会让水变少，而是让水流得更快：A · v 保持不变。',
        en: 'The same volume flows through every cross-section each second. The constriction does not let less through, it makes the water flow faster: A · v stays the same.'
      }
    },
    {
      claim: { de: '„Verdoppelt man die Geschwindigkeit v₁, wird auch der Höhenunterschied Δh doppelt so groß.“', zh: '“流速 v₁ 加倍，高度差 Δh 也加倍。”', en: '"If you double the speed v₁, the height difference Δh doubles too."' },
      fix: {
        de: 'Δp enthält v²: Doppelte Geschwindigkeit ergibt einen Druckunterschied, der 4 Mal so groß ist. Deine Messung zeigt es: 8,6 cm bei 0,75 m/s und 34,4 cm bei 1,5 m/s.',
        zh: 'Δp 里含有 v²：速度加倍，压强差变为 4 倍。你的测量说明了这一点：0.75 m/s 时 8.6 cm，1.5 m/s 时 34.4 cm。',
        en: 'Δp contains v²: double the speed gives 4 times the pressure difference. Your measurement shows it: 8.6 cm at 0.75 m/s and 34.4 cm at 1.5 m/s.'
      }
    },
    {
      claim: { de: '„Die Gleichung p + ½ρv² = konstant gilt immer, auch bei starker Reibung.“', zh: '“p + ½ρv² = 常量总是成立，即使摩擦很大也一样。”', en: '"The equation p + ½ρv² = constant always holds, even with strong friction."' },
      fix: {
        de: 'Sie gilt nur ohne Reibung und für eine Flüssigkeit, deren Dichte konstant bleibt. In einem langen, engen Rohr geht durch Reibung Druck verloren, dann liegt die Summe hinter der Engstelle niedriger. Die Simulation rechnet bewusst ohne Reibung.',
        zh: '它只在无摩擦、且液体密度保持不变时成立。在又长又细的管中，摩擦使压强损失，细管之后的总和就会变小。模拟有意忽略摩擦。',
        en: 'It holds only without friction and for a liquid whose density stays constant. In a long, narrow pipe friction loses pressure, and then the sum is lower behind the constriction. The simulation deliberately ignores friction.'
      }
    }
  ],
  life: {
    de: `**Venturi-Rohr:** Aus dem Druckunterschied zwischen weiter und enger Stelle lässt sich die Strömungsgeschwindigkeit berechnen – genau das hast du gemessen. So kontrolliert man den Durchfluss in Rohrleitungen.

**Wasserstrahlpumpe:** Im Labor schießt das Wasser durch eine enge Düse. Dort ist der Druck so klein, dass die Pumpe Luft aus einem angeschlossenen Gefäß ansaugt und darin einen Unterdruck erzeugt.

**Zerstäuber:** Bei einer alten Parfümflasche mit Gummiball strömt Luft schnell über das obere Ende eines kleinen Steigrohrs. Dort ist der Druck kleiner als in der Flasche, der Luftdruck drückt die Flüssigkeit im Röhrchen nach oben, und der Luftstrom reißt sie in feine Tröpfchen.

**Gartenschlauch:** Hältst du den Daumen vor die Öffnung, wird der Querschnitt kleiner und der Wasserstrahl schneller – Kontinuität im Alltag.

**Zwei Blätter Papier,** zwischen die du bläst, ziehen sich zusammen, weil die Luft dazwischen schnell strömt und der Druck dort kleiner ist als außen.

In der nächsten Lektion, „Dynamischer Auftrieb am Tragflügel“, trifft dieselbe Idee auf einen Flugzeugflügel.`,
    zh: `**文丘里管：** 由宽处和窄处之间的压强差可以算出流速——这正是你测量的内容。人们用它来检查管道中的流量。

**水流抽气泵：** 在实验室里，水从一个细喷嘴中喷出。那里的压强非常小，泵就把与它相连的容器中的空气吸出，使容器内形成低压。

**喷雾器：** 在老式带橡皮球的香水瓶中，空气快速掠过一根细小竖管的上端。那里的压强比瓶内小，大气压把管中的液体向上推，气流再把它吹成细小的雾滴。

**花园水管：** 用拇指堵住管口，截面变小，水柱变得更快——这就是日常生活中的连续性。

**两张纸，** 你在它们之间吹气，两张纸会靠拢，因为中间的空气流得快，那里的压强比外面小。

下一课“机翼的升力”中，同样的想法将遇到飞机的机翼。`,
    en: `**Venturi tube:** from the pressure difference between the wide and the narrow place the flow speed can be calculated – exactly what you measured. This is how the flow in pipelines is checked.

**Water-jet pump:** in the laboratory, water shoots through a narrow nozzle. The pressure there is so low that the pump sucks air out of a connected vessel and creates a partial vacuum in it.

**Atomiser:** in an old perfume bottle with a rubber bulb, air flows fast across the top of a small tube. The pressure there is lower than in the bottle, the air pressure pushes the liquid up the tube, and the air stream tears it into fine droplets.

**Garden hose:** if you hold your thumb in front of the opening, the cross-section gets smaller and the jet faster – continuity in everyday life.

**Two sheets of paper** that you blow between pull together, because the air between them flows fast and the pressure there is lower than outside.

In the next lesson, "Lift on a wing", the same idea meets the wing of an aeroplane.`
  },
  quiz: [
    {
      q: {
        de: 'Wasser strömt reibungsfrei durch ein Rohr mit A₁ = 20 cm² und v₁ = 0,5 m/s in eine Engstelle mit A₂ = 5 cm². Wie schnell fließt es dort?',
        zh: '水无摩擦地流过一根管子，截面积 A₁ = 20 cm²，流速 v₁ = 0.5 m/s，然后进入截面积 A₂ = 5 cm² 的细管。那里水流多快？',
        en: 'Water flows without friction through a pipe with A₁ = 20 cm² and v₁ = 0.5 m/s into a constriction with A₂ = 5 cm². How fast does it flow there?'
      },
      options: [
        { de: '2 m/s', zh: '2 m/s', en: '2 m/s' },
        { de: '0,125 m/s', zh: '0.125 m/s', en: '0.125 m/s' },
        { de: '0,5 m/s', zh: '0.5 m/s', en: '0.5 m/s' },
        { de: '8 m/s', zh: '8 m/s', en: '8 m/s' }
      ],
      answer: 0,
      explain: {
        de: 'A₁ · v₁ = A₂ · v₂ gibt v₂ = 20 · 0,5 / 5 m/s = 2 m/s. Der Querschnitt wird auf ein Viertel verkleinert, also wird das Wasser 4-mal so schnell.',
        zh: 'A₁ · v₁ = A₂ · v₂ 得 v₂ = 20 · 0.5 / 5 m/s = 2 m/s。截面缩小到四分之一，所以水流快 4 倍。',
        en: 'A₁ · v₁ = A₂ · v₂ gives v₂ = 20 · 0.5 / 5 m/s = 2 m/s. The cross-section shrinks to a quarter, so the water becomes 4 times as fast.'
      }
    },
    {
      q: {
        de: 'Wasser (ρ = 1000 kg/m³) strömt reibungsfrei und waagerecht mit v₁ = 2 m/s in eine Engstelle mit A₂/A₁ = 1/2. Um wie viel ist der Druck in der Engstelle kleiner?',
        zh: '水（ρ = 1000 kg/m³）无摩擦、水平地以 v₁ = 2 m/s 流入 A₂/A₁ = 1/2 的细管。细管中的压强比前面小多少？',
        en: 'Water (ρ = 1000 kg/m³) flows frictionlessly and horizontally at v₁ = 2 m/s into a constriction with A₂/A₁ = 1/2. By how much is the pressure in the constriction lower?'
      },
      options: [
        { de: '6000 Pa', zh: '6000 Pa', en: '6000 Pa' },
        { de: '2000 Pa', zh: '2000 Pa', en: '2000 Pa' },
        { de: '8000 Pa', zh: '8000 Pa', en: '8000 Pa' },
        { de: '3000 Pa', zh: '3000 Pa', en: '3000 Pa' }
      ],
      answer: 0,
      explain: {
        de: 'v₂ = 4 m/s, also Δp = ½ · 1000 · (4² − 2²) Pa = 500 · 12 Pa = 6000 Pa. 2000 Pa käme heraus, wenn man (v₂ − v₁)² statt v₂² − v₁² nähme; 8000 Pa, wenn man v₁² vergisst.',
        zh: 'v₂ = 4 m/s，所以 Δp = ½ · 1000 · (4² − 2²) Pa = 500 · 12 Pa = 6000 Pa。如果用 (v₂ − v₁)² 代替 v₂² − v₁²，会得到 2000 Pa；忘了减去 v₁²，会得到 8000 Pa。',
        en: 'v₂ = 4 m/s, so Δp = ½ · 1000 · (4² − 2²) Pa = 500 · 12 Pa = 6000 Pa. You would get 2000 Pa by using (v₂ − v₁)² instead of v₂² − v₁²; and 8000 Pa by forgetting v₁².'
      }
    },
    {
      q: {
        de: 'Wasser strömt reibungsfrei durch ein waagerechtes Rohr mit einer Engstelle in der Mitte. Wo ist der Druck am kleinsten?',
        zh: '水无摩擦地流过一根水平管，管中间有一段细管。哪里的压强最小？',
        en: 'Water flows without friction through a horizontal pipe with a constriction in the middle. Where is the pressure lowest?'
      },
      options: [
        { de: 'in der Engstelle', zh: '在细管处', en: 'in the constriction' },
        { de: 'vor der Engstelle', zh: '在细管之前', en: 'before the constriction' },
        { de: 'hinter der Engstelle', zh: '在细管之后', en: 'behind the constriction' },
        { de: 'überall gleich', zh: '处处相同', en: 'the same everywhere' }
      ],
      answer: 0,
      explain: {
        de: 'Die Geschwindigkeit ist in der Engstelle am größten, also ist der Staudruck dort am größten und der statische Druck p am kleinsten. Vor und hinter der Engstelle ist der Querschnitt gleich, also ist der Druck dort gleich und größer.',
        zh: '细管中速度最大，所以那里的动压最大、静压 p 最小。细管前后的截面相同，所以前后的压强相等，且更大。',
        en: 'The speed is greatest in the constriction, so the dynamic pressure is greatest there and the static pressure p lowest. Before and behind the constriction the cross-section is the same, so the pressure there is equal and higher.'
      }
    }
  ],
  ledger: [
    { v: 24.7, calc: () => 40 - 100 * 1500 / (1000 * 9.81), note: 'middle standpipe height in cm (round 1)' },
    { v: 15.3, calc: () => 100 * 1500 / (1000 * 9.81), note: 'Δh at v1 = 1, ratio 1/2 in cm' },
    { v: 2, calc: () => 1 / 0.5, note: 'v2 at v1 = 1 m/s, ratio 1/2' },
    { v: 1.5, calc: () => 0.75 / 0.5, note: 'v2 at v1 = 0.75 m/s, ratio 1/2 (also v2 at v1 = 1, ratio 2/3)' },
    { v: 3, calc: () => 1.5 / 0.5, note: 'v2 at v1 = 1.5, ratio 1/2' },
    { v: 844, calc: () => 0.5 * 1000 * (1.5 ** 2 - 0.75 ** 2), note: 'Δp at v1 = 0.75 in Pa (round 0)' },
    { v: 1500, calc: () => 0.5 * 1000 * (2 ** 2 - 1), note: 'Δp at v1 = 1 in Pa' },
    { v: 3375, calc: () => 0.5 * 1000 * (3 ** 2 - 1.5 ** 2), note: 'Δp at v1 = 1.5 in Pa' },
    { v: 8.6, calc: () => 100 * 0.5 * 1000 * (1.5 ** 2 - 0.75 ** 2) / (1000 * 9.81), note: 'Δh at v1 = 0.75 in cm' },
    { v: 34.4, calc: () => 100 * 3375 / (1000 * 9.81), note: 'Δh at v1 = 1.5 in cm' },
    { v: 0.344, calc: () => 3375 / (1000 * 9.81), note: 'Δh at v1 = 1.5 in m' },
    { v: 4420, calc: () => Math.round((1000 * 9.81 * 0.4 + 0.5 * 1000 * 1) / 10) * 10, note: 'p + ½ρv² at v1 = 1 (rounded to 10 Pa as the sim shows)' },
    { v: 6.4, calc: () => 100 * 0.5 * 1000 * ((1 / (2 / 3)) ** 2 - 1) / (1000 * 9.81), note: 'Δh at v1 = 1, ratio 2/3 in cm' },
    { v: 6.75, calc: () => 3 ** 2 - 1.5 ** 2, note: 'v2² − v1² example in m²/s²' },
    { v: 500, calc: () => 0.5 * 1000, note: '½ρ in kg/m³' },
    { v: 4, calc: () => 2 / 0.5, note: 'quiz 2: v2' },
    { v: 6000, calc: () => 0.5 * 1000 * (4 ** 2 - 2 ** 2), note: 'quiz 2: Δp in Pa' },
    { v: 12, calc: () => 4 ** 2 - 2 ** 2, note: 'quiz 2: v2² − v1²' },
    { v: 2000, calc: () => 0.5 * 1000 * (4 - 2) ** 2, note: 'quiz 2 wrong option' },
    { v: 8000, calc: () => 0.5 * 1000 * 4 ** 2, note: 'quiz 2 wrong option' },
    { v: 2, calc: () => 20 * 0.5 / 5, note: 'quiz 1: v2 in m/s' },
    { v: 4, calc: () => 20 / 5, note: 'quiz 1: factor' }
  ]
});
