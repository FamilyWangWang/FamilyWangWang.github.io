/* M-D06 · Wissen: Drehmoment und Gleichgewicht / 力矩与转动平衡 / Torque and rotational equilibrium */
Lab.deep({
  id: 'M-D06',
  lead: {
    de: 'Ob eine Kraft einen Körper um eine Achse dreht, hängt nicht nur von der Größe der Kraft ab, sondern auch davon, **wo** und **in welcher Richtung** sie angreift. Das erfasst das [[drehmoment]] **M = F · a**: Kraft mal [[hebelarm]]. Ein Körper bleibt im Gleichgewicht, wenn sich linksdrehende und rechtsdrehende Drehmomente aufheben und die Kräfte sich ausgleichen.',
    zh: '一个力能不能使物体绕轴转动，不仅取决于力的大小，还取决于它作用在**哪里**、朝**哪个方向**。[[drehmoment]]正是描述这一点：**M = F · a**，即力乘以[[hebelarm]]。当逆时针和顺时针的力矩互相抵消、且各力也互相平衡时，物体保持平衡。',
    en: 'Whether a force turns a body about an axis depends not only on its size but on **where** and **in which direction** it acts. The [[drehmoment]] captures this: **M = F · a**, force times [[hebelarm]]. A body stays in equilibrium when anticlockwise and clockwise torques cancel and the forces balance.'
  },
  seen: {
    de: `Eine Holzscheibe mit 20 cm Radius dreht sich um eine waagerechte Achse. Links hing eine Last von 200 g in 10 cm Abstand. Mit g = 9,81 N/kg (wie im Labor) ist ihre Gewichtskraft 0,2 kg · 9,81 N/kg ≈ 1,96 N. Ihr Drehmoment ist 1,96 N · 0,10 m = **0,196 N·m**, linksdrehend. Der Kraftmesser rechts musste genau dieses Drehmoment rechtsdrehend ausgleichen.

**Erst der Abstand:** Du hast den Kraftmesser bei r₂ = 5, 10, 15 und 20 cm eingehängt und immer senkrecht zum Radius gezogen:

<table><tr><th>r₂</th><th>F</th><th>F · r₂</th></tr><tr><td>5 cm</td><td>3,92 N</td><td>0,196 N·m</td></tr><tr><td>10 cm</td><td>1,96 N</td><td>0,196 N·m</td></tr><tr><td>15 cm</td><td>1,31 N</td><td>0,196 N·m</td></tr><tr><td>20 cm</td><td>0,98 N</td><td>0,196 N·m</td></tr></table>

Halber Abstand, doppelte Kraft: Das Produkt F · r₂ bleibt gleich.

**Dann der Winkel:** Bei r₂ = 20 cm hast du die Richtung des Zugs gekippt. Der Winkel α liegt zwischen Kraft und Radius, 90° heißt senkrecht. Der Hebelarm a = r₂ · sin α wird dabei kürzer:

<table><tr><th>α</th><th>a = 20 cm · sin α</th><th>F = 0,196 N·m / a</th></tr><tr><td>90°</td><td>20 cm</td><td>0,98 N</td></tr><tr><td>60°</td><td>17,3 cm</td><td>1,13 N</td></tr><tr><td>45°</td><td>14,1 cm</td><td>1,39 N</td></tr><tr><td>30°</td><td>10 cm</td><td>1,96 N</td></tr></table>

Der Angriffspunkt blieb gleich, trotzdem wurde die nötige Kraft größer: Die grüne Strecke in der Skizze wurde kürzer.`,
    zh: `一块半径 20 cm 的木圆盘绕水平轴转动。左边在距转轴 10 cm 处挂着 200 g 的负载。取 g = 9.81 N/kg（与实验一致），它的重力是 0.2 kg × 9.81 N/kg ≈ 1.96 N。它的力矩是 1.96 N × 0.10 m = **0.196 N·m**，方向为逆时针。右边的测力计必须产生同样大小的顺时针力矩来抵消它。

**先看距离：** 你把测力计分别挂在 r₂ = 5、10、15 和 20 cm 处，每次都垂直于半径拉：

<table><tr><th>r₂</th><th>F</th><th>F · r₂</th></tr><tr><td>5 cm</td><td>3.92 N</td><td>0.196 N·m</td></tr><tr><td>10 cm</td><td>1.96 N</td><td>0.196 N·m</td></tr><tr><td>15 cm</td><td>1.31 N</td><td>0.196 N·m</td></tr><tr><td>20 cm</td><td>0.98 N</td><td>0.196 N·m</td></tr></table>

距离减半，力加倍：乘积 F · r₂ 保持不变。

**再看角度：** 在 r₂ = 20 cm 处，你改变了拉力的方向。角 α 是力与半径之间的夹角，90° 表示垂直。力臂 a = r₂ · sin α 随之变短：

<table><tr><th>α</th><th>a = 20 cm · sin α</th><th>F = 0.196 N·m / a</th></tr><tr><td>90°</td><td>20 cm</td><td>0.98 N</td></tr><tr><td>60°</td><td>17.3 cm</td><td>1.13 N</td></tr><tr><td>45°</td><td>14.1 cm</td><td>1.39 N</td></tr><tr><td>30°</td><td>10 cm</td><td>1.96 N</td></tr></table>

这四行里作用点始终没变，但所需的力却变大了，因为示意图中的绿色线段变短了。`,
    en: `A wooden disc of 20 cm radius turns about a horizontal axle. On the left a load of 200 g hung 10 cm from the axle. With g = 9.81 N/kg (as in the lab) its weight is 0.2 kg × 9.81 N/kg ≈ 1.96 N. Its torque is 1.96 N × 0.10 m = **0.196 N·m**, anticlockwise. The spring balance on the right had to balance exactly this torque clockwise.

**First the distance:** you hooked the spring balance in at r₂ = 5, 10, 15 and 20 cm and always pulled perpendicular to the radius:

<table><tr><th>r₂</th><th>F</th><th>F · r₂</th></tr><tr><td>5 cm</td><td>3.92 N</td><td>0.196 N·m</td></tr><tr><td>10 cm</td><td>1.96 N</td><td>0.196 N·m</td></tr><tr><td>15 cm</td><td>1.31 N</td><td>0.196 N·m</td></tr><tr><td>20 cm</td><td>0.98 N</td><td>0.196 N·m</td></tr></table>

Half the distance, double the force: the product F · r₂ stays the same.

**Then the angle:** at r₂ = 20 cm you tilted the direction of the pull. The angle α lies between the force and the radius; 90° means perpendicular. The lever arm a = r₂ · sin α gets shorter:

<table><tr><th>α</th><th>a = 20 cm · sin α</th><th>F = 0.196 N·m / a</th></tr><tr><td>90°</td><td>20 cm</td><td>0.98 N</td></tr><tr><td>60°</td><td>17.3 cm</td><td>1.13 N</td></tr><tr><td>45°</td><td>14.1 cm</td><td>1.39 N</td></tr><tr><td>30°</td><td>10 cm</td><td>1.96 N</td></tr></table>

The point of action was the same in all four rows. Still the force needed grew, because the green segment in the sketch got shorter.`
  },
  why: {
    de: `Denk an eine Tür: Nahe am Scharnier bewegt sie sich kaum, am Rand geht sie leicht auf. Drückst du in ihrer Ebene auf das Scharnier zu, passiert gar nichts. Eine Kraft dreht also umso stärker, je weiter vom Drehpunkt entfernt und je „quer“ sie zieht.

Das lässt sich zeigen, indem du die Kraft F im Angriffspunkt in zwei Teile zerlegst. Der Radius r zeigt von der Achse zum Angriffspunkt. Der eine Teil, **F · cos α**, zeigt entlang des Radius. Er zieht oder drückt nur an der Achse, und die Lagerung hält dagegen. Er dreht nicht. Der andere Teil, **F · sin α**, steht senkrecht zum Radius und ist allein für die Drehung zuständig. Seine Wirkung wächst mit dem Abstand r. Das Drehmoment ist daher

M = r · F · sin α.

Dasselbe Ergebnis erhältst du, wenn du die Wirkungslinie der Kraft verlängerst und den senkrechten Abstand a von der Achse zu dieser Linie misst. Es gilt a = r · sin α, also M = F · a. Deshalb zählt die grüne Strecke in der Skizze: Sie ist der Hebelarm a. Man darf die Kraft entlang ihrer Wirkungslinie verschieben, ohne dass sich das Drehmoment ändert.

In der Vektorschreibweise ist das [[drehmoment]] das Kreuzprodukt **M = r × F**. Sein Betrag ist r · F · sin α, seine Richtung steht senkrecht auf r und F (Rechte-Hand-Regel). Für die Scheibe bleiben nur zwei Drehrichtungen, darum genügt es, linksdrehende Drehmomente positiv und rechtsdrehende negativ zu zählen.

**Gleichgewicht** braucht zwei Bedingungen. Erstens ΣM = 0 um die Achse: M₁ = M₂, also 1,96 N · 0,10 m = F · a. Zweitens ΣF = 0: Die Lagerkraft der Achse gleicht Last, Kraftmesser und Gewicht der Scheibe aus. Sie greift genau an der Achse an, ihr Hebelarm ist null, darum geht sie in ΣM nicht ein.`,
    zh: `想一想门。靠近铰链处推，门几乎不动；在门边缘推，门很容易打开。如果恰好沿着门所在的平面朝铰链的方向推，就完全没有效果。所以一个力离转点越远、拉得越“横”，转动效果就越强。

把作用点上的力 F 分解成两部分就可以说明这一点。半径 r 从转轴指向作用点。其中一部分 **F · cos α** 沿半径方向，它只是拉或压转轴，由轴承来抵消，不会使物体转动。另一部分 **F · sin α** 垂直于半径，只有它负责转动，它的效果随距离 r 而增大。因此力矩为

M = r · F · sin α。

如果你把力的作用线延长，量出转轴到这条线的垂直距离 a，会得到同样的结果。有 a = r · sin α，所以 M = F · a。这就是示意图中的绿色线段重要的原因：它就是力臂 a。力可以沿着它的作用线移动，力矩不会改变。

用矢量写法，[[drehmoment]]是叉积 **M = r × F**。它的大小是 r · F · sin α，方向垂直于 r 和 F（右手定则）。对于平面内的圆盘，只剩两个转动方向：逆时针或顺时针。所以把逆时针力矩记为正、顺时针力矩记为负就够了。

**平衡**需要两个条件。第一，绕轴的 ΣM = 0：M₁ = M₂，即 1.96 N × 0.10 m = F · a。第二，ΣF = 0：轴承对转轴的作用力与负载、测力计的力以及圆盘自重相平衡。它正好作用在转轴上，力臂为零，所以不出现在 ΣM 中。`,
    en: `Think of a door. Push near the hinge and it hardly moves; push at the edge and it opens easily. Push exactly along the door, in its plane towards the hinge, and nothing happens at all. So a force turns the more strongly the farther from the pivot and the more "sideways" it pulls.

You can show this by splitting the force F at the point of action into two parts. The radius r points from the axis to the point of action. One part, **F · cos α**, points along the radius. It only pulls or pushes on the axle, and the bearing holds against it. It does not turn. The other part, **F · sin α**, is perpendicular to the radius and alone is responsible for the turning. Its effect grows with the distance r. So the torque is

M = r · F · sin α.

You get the same result by extending the line of action of the force and measuring the perpendicular distance a from the axis to that line. Then a = r · sin α, so M = F · a. That is why the green segment in the sketch counts: it is the lever arm a. You may slide the force along its line of action without changing the torque.

In vector notation the [[drehmoment]] is the cross product **M = r × F**. Its magnitude is r · F · sin α, its direction is perpendicular to r and F (right-hand rule). For the disc in a plane only two senses of rotation remain: anticlockwise or clockwise. So it is enough to count anticlockwise torques as positive and clockwise ones as negative.

**Equilibrium** needs two conditions. First ΣM = 0 about the axle: M₁ = M₂, so 1.96 N × 0.10 m = F · a. Second ΣF = 0: the bearing force of the axle balances the load, the spring balance and the weight of the disc. It acts exactly at the axle, its lever arm is zero, so it does not enter ΣM.`
  },
  formula: {
    intro: {
      de: 'Das Drehmoment ist Kraft mal senkrechter Abstand der Wirkungslinie von der Achse. Mit dem Abstand des Angriffspunkts rechnet man mit dem Winkel.',
      zh: '力矩等于力乘以转轴到作用线的垂直距离。如果更想用作用点到转轴的距离来计算，就要加上夹角。',
      en: 'The torque is force times the perpendicular distance of the line of action from the axis. If you prefer to work with the distance of the point of action, you add the angle.'
    },
    eq: 'M = F · a = F · r · sin α',
    read: {
      de: 'Drehmoment gleich Kraft mal Hebelarm, und der Hebelarm ist Radius mal Sinus des Winkels zwischen Kraft und Radius. Gleichgewicht: ΣM(links) = ΣM(rechts) und ΣF = 0.',
      zh: '力矩等于力乘以力臂，力臂等于半径乘以力与半径夹角的正弦。平衡条件：ΣM(逆时针) = ΣM(顺时针)，且 ΣF = 0。',
      en: 'torque equals force times lever arm, and the lever arm is the radius times the sine of the angle between force and radius. Equilibrium: ΣM(anticlockwise) = ΣM(clockwise) and ΣF = 0.'
    },
    symbols: [
      ['M', { de: 'Drehmoment in Newtonmeter (N·m)', zh: '力矩，单位牛·米（N·m）', en: 'torque in newton metres (N·m)' }],
      ['F', { de: 'Betrag der Kraft in Newton (N)', zh: '力的大小，单位牛（N）', en: 'magnitude of the force in newtons (N)' }],
      ['r', { de: 'Abstand des Angriffspunkts von der Achse in Metern (m)', zh: '作用点到转轴的距离，单位米（m）', en: 'distance of the point of action from the axis in metres (m)' }],
      ['α', { de: 'Winkel zwischen Kraft und Radius (0° bis 180°)', zh: '力与半径之间的夹角（0° 到 180°）', en: 'angle between force and radius (0° to 180°)' }],
      ['a', { de: 'Hebelarm in Metern (m): senkrechter Abstand der Achse von der Wirkungslinie, a = r · sin α', zh: '力臂，单位米（m）：转轴到作用线的垂直距离，a = r · sin α', en: 'lever arm in metres (m): perpendicular distance of the axis from the line of action, a = r · sin α' }]
    ],
    example: {
      de: `Die Scheibe mit der Last: M(links) = 1,96 N · 0,10 m = 0,196 N·m.

Der Kraftmesser zieht bei r₂ = 20 cm unter α = 30°. Sein Hebelarm ist a = 0,20 m · sin 30° = 0,10 m. Im Gleichgewicht gilt F · 0,10 m = 0,196 N·m, also **F = 1,96 N**. Das stimmt mit der Anzeige im Experiment überein.

Bei α = 90° ist a = 0,20 m und F = 0,196 N·m / 0,20 m = **0,98 N**. Dieselbe Kraft erzeugt bei 90° also das doppelte Drehmoment wie bei 30°.

Wichtig: Abstände in Metern einsetzen (10 cm = 0,10 m), sonst ist das Ergebnis um den Faktor 100 falsch.`,
      zh: `带负载的圆盘：M(逆时针) = 1.96 N × 0.10 m = 0.196 N·m。

测力计挂在 r₂ = 20 cm 处，以 α = 30° 拉。它的力臂为 a = 0.20 m · sin 30° = 0.10 m。平衡时 F · 0.10 m = 0.196 N·m，所以 **F = 1.96 N**，与实验中的示数一致。

α = 90° 时，a = 0.20 m，F = 0.196 N·m / 0.20 m = **0.98 N**。所以同样大小的力在 20 cm 处，垂直拉时的力矩是 30° 时的两倍。

注意：距离一律用米代入。10 cm = 0.10 m，否则结果会差 100 倍。`,
      en: `The disc with the load: M(anticlockwise) = 1.96 N × 0.10 m = 0.196 N·m.

The spring balance pulls at r₂ = 20 cm at α = 30°. Its lever arm is a = 0.20 m · sin 30° = 0.10 m. In equilibrium F · 0.10 m = 0.196 N·m, so **F = 1.96 N**. This agrees with the reading in the experiment.

At α = 90° the lever arm is a = 0.20 m and F = 0.196 N·m / 0.20 m = **0.98 N**. So the same force at 20 cm distance gives twice the torque at 90° as at 30°.

Important: always put distances in metres. 10 cm = 0.10 m, otherwise the result is off by a factor of 100.`
    },
    deeper: {
      de: 'Warum darf man die Achse frei wählen? Ist ein Körper in Ruhe, dann ist die Summe aller Kräfte null **und** die Summe der Drehmomente um jeden beliebigen Punkt null. Hat man die Kräftesumme null, genügt es, die Drehmomente um einen einzigen Punkt zu prüfen. Rechnet man geschickt um den Punkt, an dem eine unbekannte Kraft angreift, fällt diese heraus, denn ihr Hebelarm ist null. Genau so haben wir die Lagerkraft der Achse umgangen.',
      zh: '为什么可以随意选取转轴？物体静止时，所有力之和为零，**并且**对任意一点的力矩之和也为零。如果力之和已经为零，只需检验对某一个点的力矩即可。若巧妙地选取未知力的作用点作为参考点，这个力就消去了，因为它的力臂为零。我们正是这样避开了轴承的作用力。',
      en: 'Why may you choose the axis freely? For a body at rest the sum of all forces is zero **and** the sum of the torques about any point is zero. If the forces already sum to zero, it is enough to check the torques about a single point. If you choose cleverly the point where an unknown force acts, that force drops out, because its lever arm is zero. That is exactly how we bypassed the bearing force of the axle.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Drehmoment hängt nur von der Kraft ab: Mehr Kraft, mehr Drehung.“', zh: '“力矩只取决于力：力越大，转动越强。”', en: '"The torque depends only on the force: more force, more turning."' },
      fix: {
        de: 'Das Drehmoment ist Kraft **mal Hebelarm**. Beim ersten Versuch stieg die nötige Kraft von 0,98 N auf 3,92 N, nur weil der Kraftmesser näher an die Achse rückte. Dasselbe Drehmoment von 0,196 N·m kann also eine kleine Kraft mit großem Hebelarm oder eine große Kraft mit kleinem Hebelarm erzeugen.',
        zh: '力矩是力**乘以力臂**。第一个实验中，仅仅因为测力计靠近转轴，所需的力就从 0.98 N 增大到 3.92 N。同样的 0.196 N·m 的力矩，可以由小力加大力臂产生，也可以由大力加小力臂产生。',
        en: 'The torque is force **times lever arm**. In the first experiment the force needed rose from 0.98 N to 3.92 N just because the spring balance moved closer to the axle. The same torque of 0.196 N·m can come from a small force with a long lever arm or a large force with a short one.'
      }
    },
    {
      claim: { de: '„Der Hebelarm ist der Abstand zwischen Achse und Angriffspunkt.“', zh: '“力臂就是转轴到作用点的距离。”', en: '"The lever arm is the distance between the axis and the point of action."' },
      fix: {
        de: 'Das gilt nur, wenn die Kraft senkrecht zum Radius zieht. Der Hebelarm ist der **senkrechte** Abstand der Achse von der Wirkungslinie, a = r · sin α. Bei 30° war r₂ weiter 20 cm, der Hebelarm aber nur noch 10 cm.',
        zh: '只有当力垂直于半径时才成立。力臂是转轴到作用线的**垂直**距离，a = r · sin α。在 30° 时，r₂ 仍是 20 cm，但力臂只有 10 cm。',
        en: 'That holds only if the force pulls perpendicular to the radius. The lever arm is the **perpendicular** distance from the axis to the line of action, a = r · sin α. At 30° r₂ was still 20 cm, but the lever arm only 10 cm.'
      }
    },
    {
      claim: { de: '„Eine Kraft, die in Richtung der Achse zieht, dreht am stärksten.“', zh: '“沿着转轴方向拉的力，转动效果最强。”', en: '"A force that pulls towards the axle turns the most."' },
      fix: {
        de: 'Zieht die Kraft entlang des Radius (α = 0° oder 180°), geht ihre Wirkungslinie durch die Achse. Der Hebelarm und das Drehmoment sind null. Am stärksten dreht die Kraft bei α = 90°, weil dort sin α = 1 ist.',
        zh: '力沿半径方向（α = 0° 或 180°）时，它的作用线通过转轴，力臂为零，力矩也为零。α = 90° 时转动效果最强，因为此时 sin α = 1。',
        en: 'If the force pulls along the radius (α = 0° or 180°), its line of action passes through the axle. The lever arm is zero, and so is the torque. The force turns most at α = 90°, because there sin α = 1.'
      }
    },
    {
      claim: { de: '„Gleichgewicht heißt, die Kräfte links und rechts sind gleich groß.“', zh: '“平衡就是左右两边的力一样大。”', en: '"Equilibrium means the forces on the left and right are equal."' },
      fix: {
        de: 'Für das Drehgleichgewicht müssen die **Drehmomente** gleich sein. Auf der Scheibe war die Last 1,96 N groß, der Kraftmesser zeigte bei r₂ = 20 cm aber nur 0,98 N. Weil sein Abstand doppelt so groß war, ergab sich dennoch dasselbe Drehmoment.',
        zh: '转动平衡要求的是**力矩**相等。圆盘上负载的重力为 1.96 N，而在 r₂ = 20 cm 处测力计只显示 0.98 N。因为它的距离是两倍，力矩仍然相同。',
        en: 'Rotational equilibrium needs equal **torques**. On the disc the load weighed 1.96 N, but at r₂ = 20 cm the spring balance showed only 0.98 N. Because its distance was twice as large, the torque was still the same.'
      }
    }
  ],
  life: {
    de: `**Türen und Werkzeug:** Die Klinke sitzt am Rand der Tür, so weit wie möglich vom Scharnier entfernt: großer Hebelarm, kleine Kraft. Ein langer Schraubenschlüssel oder ein Brecheisen wirkt genauso.

**Wippe und Waage:** Auf einer Wippe sitzt ein leichteres Kind weiter außen als ein schwereres. Eine Balkenwaage ist im Gleichgewicht, wenn die Drehmomente der Schalen gleich sind.

**Motoren:** Ein Motor liefert ein Drehmoment an Welle und Rädern. Wirkt auf einen frei drehbaren Körper ein Drehmoment, das nichts ausgleicht, dann dreht er sich immer schneller. Wie stark er beschleunigt, hängt davon ab, wie seine Masse verteilt ist: Das ist das Thema der nächsten Stunde, **Das Trägheitsmoment**.`,
    zh: `**门与工具：** 门把手装在门的边缘，尽量远离铰链：力臂大，所需的力小。长扳手或撬棍的道理相同。

**跷跷板与天平：** 跷跷板上，较轻的孩子坐得比较重的孩子更靠外。当两个秤盘对中心的力矩相等时，等臂天平处于平衡。

**发动机：** 发动机也提供力矩，作用在传动轴和车轮上。如果一个可自由转动的物体受到没有被抵消的力矩，它就会越转越快。它加速得多快，取决于它的质量如何分布：这就是下一节课的主题，**转动惯量**。`,
    en: `**Doors and tools:** the handle sits at the edge of the door, as far from the hinge as possible: large lever arm, small force. A long spanner or a crowbar works the same way.

**Seesaw and scales:** on a seesaw a lighter child sits farther out than a heavier one. A beam balance is in equilibrium when the torques of the two pans about the centre are equal.

**Motors:** a motor also delivers a torque, which acts on the drive shaft and the wheels. If a torque that nothing balances acts on a freely rotating body, it turns faster and faster. How strongly it accelerates depends on how its mass is distributed: that is the topic of the next lesson, **Moment of inertia**.`
  },
  quiz: [
    {
      q: {
        de: 'Eine masselose, waagerechte Wippe ist in der Mitte gelagert. Links sitzt ein Kind von 30 kg im Abstand 2,0 m von der Mitte. Wo muss rechts ein Kind von 40 kg sitzen, damit die Wippe im Gleichgewicht ist?',
        zh: '一块质量可忽略的水平跷跷板支在正中间。左边一个 30 kg 的孩子坐在距中心 2.0 m 处。右边 40 kg 的孩子坐在哪里，跷跷板才平衡？',
        en: 'A massless, horizontal seesaw is pivoted at its centre. On the left a child of 30 kg sits 2.0 m from the centre. Where must a child of 40 kg sit on the right for the seesaw to balance?'
      },
      options: [
        { de: '1,5 m von der Mitte', zh: '距中心 1.5 m', en: '1.5 m from the centre' },
        { de: '2,0 m von der Mitte', zh: '距中心 2.0 m', en: '2.0 m from the centre' },
        { de: '2,7 m von der Mitte', zh: '距中心 2.7 m', en: '2.7 m from the centre' },
        { de: '1,0 m von der Mitte', zh: '距中心 1.0 m', en: '1.0 m from the centre' }
      ],
      answer: 0,
      explain: {
        de: 'Gleichgewicht heißt gleiche Drehmomente: 30 kg · g · 2,0 m = 40 kg · g · x. Die Fallbeschleunigung kürzt sich, also x = 30 · 2,0 / 40 m = 1,5 m. 2,7 m käme heraus, wenn man das Verhältnis der Massen falsch herum anwendet.',
        zh: '平衡意味着力矩相等：30 kg · g · 2.0 m = 40 kg · g · x。重力加速度可以约去，所以 x = 30 × 2.0 / 40 m = 1.5 m。如果把质量之比用反了，就会得到 2.7 m。',
        en: 'Equilibrium means equal torques: 30 kg · g · 2.0 m = 40 kg · g · x. The gravitational acceleration cancels, so x = 30 × 2.0 / 40 m = 1.5 m. Applying the mass ratio the wrong way round would give 2.7 m.'
      }
    },
    {
      q: {
        de: 'Eine Kraft zieht in 0,30 m Abstand von der Achse senkrecht zum Radius mit 20 N, das Drehmoment ist 6,0 N·m. Dasselbe Drehmoment soll eine Kraft in 0,60 m Abstand unter α = 30° zum Radius erzeugen. Wie groß muss sie sein?',
        zh: '一个力在距转轴 0.30 m 处垂直于半径，大小 20 N，力矩为 6.0 N·m。现在要在距转轴 0.60 m 处、与半径成 α = 30° 的方向上，用另一个力产生同样的力矩。这个力要多大？',
        en: 'A force of 20 N pulls at 0.30 m from the axis, perpendicular to the radius; the torque is 6.0 N·m. A force at 0.60 m distance, at α = 30° to the radius, is to produce the same torque. How large must it be?'
      },
      options: [
        { de: '20 N', zh: '20 N', en: '20 N' },
        { de: '10 N', zh: '10 N', en: '10 N' },
        { de: '40 N', zh: '40 N', en: '40 N' },
        { de: '5 N', zh: '5 N', en: '5 N' }
      ],
      answer: 0,
      explain: {
        de: 'Der Hebelarm ist a = 0,60 m · sin 30° = 0,30 m, also derselbe wie zuvor. Daher F = 6,0 N·m / 0,30 m = 20 N. 10 N gäbe es nur bei senkrechtem Zug (a = 0,60 m).',
        zh: '力臂 a = 0.60 m × sin 30° = 0.30 m，与原来相同。所以 F = 6.0 N·m / 0.30 m = 20 N。只有垂直拉（a = 0.60 m）时才是 10 N。',
        en: 'The lever arm is a = 0.60 m × sin 30° = 0.30 m, the same as before. So F = 6.0 N·m / 0.30 m = 20 N. 10 N would be right only for a perpendicular pull (a = 0.60 m).'
      }
    },
    {
      q: {
        de: 'Am Rand einer Scheibe (r = 0,20 m) greift eine Kraft von 2,0 N an, die mit dem Radius einen Winkel von α = 150° bildet. Wie groß ist der Betrag des Drehmoments um die Achse?',
        zh: '圆盘边缘（r = 0.20 m）处有一个 2.0 N 的力，它与半径的夹角为 α = 150°。绕转轴的力矩大小是多少？',
        en: 'At the edge of a disc (r = 0.20 m) a force of 2.0 N acts at an angle of α = 150° to the radius. How large is the magnitude of the torque about the axis?'
      },
      options: [
        { de: '0,20 N·m', zh: '0.20 N·m', en: '0.20 N·m' },
        { de: '0,35 N·m', zh: '0.35 N·m', en: '0.35 N·m' },
        { de: '0,40 N·m', zh: '0.40 N·m', en: '0.40 N·m' },
        { de: '0 N·m', zh: '0 N·m', en: '0 N·m' }
      ],
      answer: 0,
      explain: {
        de: 'M = r · F · sin α = 0,20 m · 2,0 N · sin 150° = 0,40 N·m · 0,5 = 0,20 N·m, denn sin 150° = sin 30° = 0,5. 0,40 N·m hieße, den Winkel zu ignorieren; 0,35 N·m wäre der Wert mit dem Kosinus.',
        zh: 'M = r · F · sin α = 0.20 m × 2.0 N × sin 150° = 0.40 N·m × 0.5 = 0.20 N·m，因为 sin 150° = sin 30° = 0.5。0.40 N·m 是忽略了角度；0.35 N·m 是误用了余弦的结果。',
        en: 'M = r · F · sin α = 0.20 m × 2.0 N × sin 150° = 0.40 N·m × 0.5 = 0.20 N·m, because sin 150° = sin 30° = 0.5. 0.40 N·m would ignore the angle; 0.35 N·m is the value with the cosine.'
      }
    }
  ],
  ledger: [
    { v: 1.96, calc: () => 0.2 * 9.81, note: 'weight of the 200 g load in N' },
    { v: 0.196, calc: () => 1.96 * 0.10, note: 'torque of the load in N m' },
    { v: 3.92, calc: () => 0.196 / 0.05, note: 'F at r2 = 5 cm' },
    { v: 1.31, calc: () => 0.196 / 0.15, note: 'F at r2 = 15 cm' },
    { v: 0.98, calc: () => 0.196 / 0.20, note: 'F at r2 = 20 cm, 90 deg' },
    { v: 17.3, calc: () => 20 * Math.sin(Math.PI / 3), note: 'lever arm at 60 deg in cm' },
    { v: 14.1, calc: () => 20 * Math.sin(Math.PI / 4), note: 'lever arm at 45 deg in cm' },
    { v: 1.13, calc: () => 0.196 / (0.20 * Math.sin(Math.PI / 3)), note: 'F at 60 deg' },
    { v: 1.39, calc: () => 0.196 / (0.20 * Math.sin(Math.PI / 4)), note: 'F at 45 deg' },
    { v: 0.1, calc: () => 0.20 * Math.sin(Math.PI / 6), approx: true, note: 'lever arm at 30 deg in m' },
    { v: 10, calc: () => 20 * Math.sin(Math.PI / 6), approx: true, note: 'lever arm at 30 deg in cm' },
    { v: 20, calc: () => 20 * Math.sin(Math.PI / 2), note: 'lever arm at 90 deg in cm' },
    { v: 0.2, calc: () => 0.20, note: 'lever arm at 90 deg in m' },
    { v: 1.5, calc: () => 30 * 2.0 / 40, note: 'quiz 1: seesaw distance' },
    { v: 2.7, calc: () => 40 * 2.0 / 30, approx: true, note: 'quiz 1 wrong option' },
    { v: 0.3, calc: () => 0.60 * Math.sin(Math.PI / 6), approx: true, note: 'quiz 2 lever arm' },
    { v: 6, calc: () => 20 * 0.30, note: 'quiz 2 torque' },
    { v: 20, calc: () => 6.0 / 0.30, note: 'quiz 2: F' },
    { v: 0.4, calc: () => 0.20 * 2.0, note: 'quiz 3: r F' },
    { v: 0.2, calc: () => 0.20 * 2.0 * Math.sin(5 * Math.PI / 6), approx: true, note: 'quiz 3 torque' },
    { v: 0.35, calc: () => Math.abs(0.20 * 2.0 * Math.cos(5 * Math.PI / 6)), approx: true, note: 'quiz 3 wrong option (cosine)' }
  ]
});
