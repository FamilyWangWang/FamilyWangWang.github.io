/* M-B05 · Wissen: Der Hebel / 杠杆 / The lever */
Lab.deep({
  id: 'M-B05',
  lead: {
    de: 'Ein [[hebel]] ist eine Stange, die sich um einen [[drehpunkt]] drehen kann. Im [[gleichgewicht]] gilt das [[hebelgesetz]]: **Kraft mal Hebelarm links = Kraft mal Hebelarm rechts**. Wer den Hebelarm verlängert, braucht weniger Kraft.',
    zh: '[[hebel]]是一根能绕[[drehpunkt]]转动的硬棒。平衡时适用[[hebelgesetz]]：**左边的力 × 力臂 = 右边的力 × 力臂**。把力臂加长，需要的力就变小。',
    en: 'A [[hebel|lever]] is a bar that can turn about a [[drehpunkt|pivot]]. In [[gleichgewicht|equilibrium]] the [[hebelgesetz|law of the lever]] holds: **force times lever arm on the left = force times lever arm on the right**. Lengthen the lever arm and you need less force.'
  },
  seen: {
    de: `Auf dem Stativ lag eine Hebelstange mit Löchern im Abstand von 5 cm. Jedes Massestück hat 50 g und zieht mit **0,49 N** nach unten. Links hingen 2 Massestücke bei 20 cm – der Hebel kippte nach links. Mit 2 Massestücken rechts bei 20 cm stand er waagerecht: gleiche Kräfte, gleiche [[hebelarm|Hebelarme]].

Dann hing rechts nur noch **ein** Massestück. Du hast es verschoben und gefunden: Bei **40 cm** ist wieder Gleichgewicht. Halbe Kraft, doppelter Hebelarm.

Bei den eigenen Gleichgewichten zeigte das Display zu jeder Seite F · a. Deine Tabelle könnte so aussehen:

<table><tr><th>links</th><th>rechts</th><th>F₁ · a₁</th><th>F₂ · a₂</th></tr><tr><td>2 Stück bei 20 cm</td><td>1 Stück bei 40 cm</td><td>19,6 N·cm</td><td>19,6 N·cm</td></tr><tr><td>3 Stück bei 20 cm</td><td>2 Stück bei 30 cm</td><td>29,4 N·cm</td><td>29,4 N·cm</td></tr></table>

Die Kräfte sind verschieden, die Abstände auch – aber die **Produkte** stimmen überein.

Danach hielt ein **Kraftmesser** den Hebel. Links hingen 4 Massestücke (1,96 N) bei 10 cm. Der Kraftmesser musste rechts bei 10 cm **1,96 N** ziehen, bei 20 cm nur **0,98 N**, bei 40 cm nur **0,49 N**. Zuletzt hast du ihn links bei 40 cm angehängt: Er zog nach oben, wieder mit 0,49 N.`,
    zh: `支架上放着一根杠杆尺，每隔 5 cm 有一个孔。每个钩码 50 g，向下拉的力是 **0.49 N**。左边 20 cm 处挂着 2 个钩码，杠杆向左倾斜。右边 20 cm 处也挂 2 个钩码时，杠杆就水平了：力相同，[[hebelarm]]也相同。

后来右边只挂**一个**钩码。你移动它，发现在 **40 cm** 处又平衡了：力减半，力臂加倍。

你自己找平衡时，显示屏会给出每一边的 F · a。你的表格可能是这样的：

<table><tr><th>左边</th><th>右边</th><th>F₁ · a₁</th><th>F₂ · a₂</th></tr><tr><td>20 cm 处 2 个</td><td>40 cm 处 1 个</td><td>19.6 N·cm</td><td>19.6 N·cm</td></tr><tr><td>20 cm 处 3 个</td><td>30 cm 处 2 个</td><td>29.4 N·cm</td><td>29.4 N·cm</td></tr></table>

力不一样，距离也不一样——但**乘积**是相等的。

再后来用**弹簧测力计**拉住杠杆。左边 10 cm 处挂着 4 个钩码（1.96 N）。测力计挂在右边 10 cm 处要拉 **1.96 N**，20 cm 处只要 **0.98 N**，40 cm 处只要 **0.49 N**。最后你把它挂在左边 40 cm 处：它向上拉，又是 0.49 N。`,
    en: `On the stand there was a lever bar with holes every 5 cm. Each weight has 50 g and pulls down with **0.49 N**. On the left 2 weights hung at 20 cm – the lever tipped left. With 2 weights on the right at 20 cm it was level: equal forces, equal [[hebelarm|lever arms]].

Then only **one** weight hung on the right. You moved it and found: at **40 cm** it is balanced again. Half the force, twice the lever arm.

For your own equilibria the display showed F · a for each side. Your table could look like this:

<table><tr><th>left</th><th>right</th><th>F₁ · a₁</th><th>F₂ · a₂</th></tr><tr><td>2 weights at 20 cm</td><td>1 weight at 40 cm</td><td>19.6 N·cm</td><td>19.6 N·cm</td></tr><tr><td>3 weights at 20 cm</td><td>2 weights at 30 cm</td><td>29.4 N·cm</td><td>29.4 N·cm</td></tr></table>

The forces differ, the distances differ – but the **products** agree.

Then a **spring balance** held the lever. On the left 4 weights (1.96 N) hung at 10 cm. The balance had to pull **1.96 N** on the right at 10 cm, only **0.98 N** at 20 cm, only **0.49 N** at 40 cm. Finally you attached it on the left at 40 cm: it pulled up, again with 0.49 N.`
  },
  why: {
    de: `Eine Kraft am Hebel bewirkt zweierlei: Sie belastet den Drehpunkt, und sie **dreht** den Hebel. Wie stark sie dreht, hängt von der Kraft **und** vom Abstand zum Drehpunkt ab. Wer eine Tür nahe am Scharnier aufdrücken will, merkt es: Dort braucht man viel Kraft, außen am Griff kaum welche.

Das Produkt F · a heißt [[drehmoment]]. Links dreht es den Hebel gegen den Uhrzeigersinn, rechts im Uhrzeigersinn. Sind beide Drehmomente gleich groß, heben sie sich auf: Gleichgewicht. Ist eines größer, kippt der Hebel auf dessen Seite.

Deshalb kann ein Hebelarm die Kraft ersetzen. Verdoppelst du den Arm, genügt die halbe Kraft – das zeigt dein Kraftmesser: 1,96 N, 0,98 N, 0,49 N.

Es gibt aber keinen Gewinn ohne Preis. Bei kleiner Kraft und langem Arm legt das lange Ende einen größeren Weg zurück. Was du an Kraft sparst, zahlst du an Weg.

Liegen Kraft und Last auf **verschiedenen Seiten** des Drehpunkts, ist es ein [[zweiseitiger_hebel]]; dann zieht der Kraftmesser nach unten. Liegen beide auf **derselben Seite**, ist es ein [[einseitiger_hebel]]; dann muss der Kraftmesser nach oben ziehen. Das Gesetz ist in beiden Fällen dasselbe.`,
    zh: `杠杆上的力有两种作用：它压在支点上，还会使杠杆**转动**。转动效果有多强，既取决于力的大小，也取决于到支点的距离。想推开一扇靠近合页的门，你会感觉到：在那里要很大的力，而在外侧的把手处几乎不费力。

乘积 F · a 叫做[[drehmoment]]。左边的力矩使杠杆逆时针转，右边的使它顺时针转。两个力矩一样大时，它们相互抵消：平衡。其中一个更大，杠杆就向那一侧倾斜。

所以力臂可以代替力。力臂加倍，一半的力就够了——你的测力计正是这样：1.96 N、0.98 N、0.49 N。

不过天下没有免费的午餐。力小而力臂长时，长的一端要走更长的路。省下的力，要用距离来换。

动力和阻力在支点**两侧**的，是[[zweiseitiger_hebel]]，这时测力计向下拉。两者在**同一侧**的，是[[einseitiger_hebel]]，这时测力计必须向上拉。两种情况下规律是一样的。`,
    en: `A force on a lever does two things: it presses on the pivot, and it **turns** the lever. How strongly it turns depends on the force **and** on the distance from the pivot. Try pushing a door open near the hinge: there you need a lot of force, at the handle on the outside hardly any.

The product F · a is called the [[drehmoment|torque]]. On the left it turns the lever anticlockwise, on the right clockwise. If both torques are equally large they cancel: equilibrium. If one is larger, the lever tips to its side.

That is why a lever arm can replace force. Double the arm and half the force is enough – your spring balance showed it: 1.96 N, 0.98 N, 0.49 N.

But there is no gain without a price. With a small force and a long arm, the long end moves a longer distance. What you save in force you pay in distance.

If effort and load are on **different sides** of the pivot, it is a [[zweiseitiger_hebel|two-sided lever]]; then the spring balance pulls down. If both are on the **same side**, it is a [[einseitiger_hebel|one-sided lever]]; then the spring balance has to pull up. The law is the same in both cases.`
  },
  formula: {
    intro: {
      de: 'Im Gleichgewicht ist das Drehmoment links gleich dem Drehmoment rechts. Jedes Drehmoment ist Kraft mal Hebelarm.',
      zh: '平衡时，左边的力矩等于右边的力矩。每个力矩都是力乘力臂。',
      en: 'In equilibrium the torque on the left equals the torque on the right. Each torque is force times lever arm.'
    },
    eq: 'F₁ · a₁ = F₂ · a₂',
    read: {
      de: 'F eins mal a eins gleich F zwei mal a zwei. Umgestellt: a₂ = F₁ · a₁ / F₂.',
      zh: 'F₁ 乘 a₁ 等于 F₂ 乘 a₂。变形：a₂ = F₁ · a₁ / F₂。',
      en: 'F one times a one equals F two times a two. Rearranged: a₂ = F₁ · a₁ / F₂.'
    },
    symbols: [
      ['F₁, F₂', { de: 'Kräfte links und rechts, in Newton (N)', zh: '左右两边的力，单位牛顿（N）', en: 'forces on the left and right, in newtons (N)' }],
      ['a₁, a₂', { de: 'Hebelarme: Abstände vom Drehpunkt bis zum Angriffspunkt, in cm', zh: '力臂：从支点到力的作用点的距离，单位 cm', en: 'lever arms: distances from the pivot to where the force acts, in cm' }],
      ['F · a', { de: 'Drehmoment, hier in N·cm', zh: '力矩，这里单位 N·cm', en: 'torque, here in N·cm' }]
    ],
    example: {
      de: `Links 3 Massestücke bei 20 cm: F₁ = 3 · 0,49 N = 1,47 N, also F₁ · a₁ = 29,4 N·cm. Rechts hängen 2 Massestücke, F₂ = 0,98 N. Dann ist a₂ = 29,4 N·cm / 0,98 N = **30 cm** – das hast du am Hebel bestätigt.

Der Kraftmesser misst höchstens 10 N. Links hängen 6 Massestücke bei 40 cm: F₁ = 2,94 N, F₁ · a₁ = 117,7 N·cm. Für F₂ = 10 N braucht man a₂ = 117,7 N·cm / 10 N = 11,8 cm. An den 5-cm-Löchern ist das erst bei **15 cm** möglich; bei 10 cm müsste er mehr als 10 N ziehen.`,
      zh: `左边 20 cm 处 3 个钩码：F₁ = 3 × 0.49 N = 1.47 N，所以 F₁ · a₁ = 29.4 N·cm。右边挂 2 个钩码，F₂ = 0.98 N。于是 a₂ = 29.4 N·cm / 0.98 N = **30 cm**——你在杠杆上验证过了。

测力计最多测 10 N。左边 40 cm 处挂 6 个钩码：F₁ = 2.94 N，F₁ · a₁ = 117.7 N·cm。要让 F₂ = 10 N，需要 a₂ = 117.7 N·cm / 10 N = 11.8 cm。在每隔 5 cm 的孔上，要到 **15 cm** 才行；挂在 10 cm 处，它得拉超过 10 N。`,
      en: `3 weights on the left at 20 cm: F₁ = 3 · 0.49 N = 1.47 N, so F₁ · a₁ = 29.4 N·cm. On the right hang 2 weights, F₂ = 0.98 N. Then a₂ = 29.4 N·cm / 0.98 N = **30 cm** – you confirmed this on the lever.

The spring balance measures at most 10 N. On the left 6 weights hang at 40 cm: F₁ = 2.94 N, F₁ · a₁ = 117.7 N·cm. For F₂ = 10 N you need a₂ = 117.7 N·cm / 10 N = 11.8 cm. With holes every 5 cm that is possible from **15 cm** on; at 10 cm it would have to pull more than 10 N.`
    },
    deeper: {
      de: 'Streng genommen zählt nicht der Abstand zum Angriffspunkt, sondern der **senkrechte** Abstand der Wirkungslinie der Kraft vom Drehpunkt. Am waagerechten Hebel mit senkrechten Kräften sind beide gleich. Zieht die Kraft schräg, wird der wirksame Hebelarm kürzer.',
      zh: '严格地说，起作用的不是到作用点的距离，而是力的作用线到支点的**垂直**距离。在水平杠杆上、力又是竖直方向时，两者相同。力斜着拉时，有效力臂会变短。',
      en: 'Strictly speaking, what counts is not the distance to the point of application but the **perpendicular** distance from the line of action of the force to the pivot. For a level lever with vertical forces they are the same. If the force pulls at a slant, the effective lever arm gets shorter.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Gleichgewicht müssen beide Seiten gleich schwer sein.“', zh: '“平衡时两边必须一样重。”', en: '"In equilibrium both sides must weigh the same."' },
      fix: {
        de: 'Nur wenn die Hebelarme gleich lang sind. 1 Massestück bei 40 cm hält 2 Massestücke bei 20 cm. Gleich sind die **Produkte** F · a, nicht die Kräfte.',
        zh: '只有力臂一样长时才如此。40 cm 处的 1 个钩码能和 20 cm 处的 2 个钩码平衡。相等的是**乘积** F · a，而不是力。',
        en: 'Only if the lever arms are equally long. 1 weight at 40 cm balances 2 weights at 20 cm. The **products** F · a are equal, not the forces.'
      }
    },
    {
      claim: { de: '„Der Hebel spart Arbeit.“', zh: '“杠杆能省功。”', en: '"A lever saves work."' },
      fix: {
        de: 'Er spart nur Kraft. Dafür bewegt sich das lange Ende weiter. Was du an Kraft sparst, zahlst du an Weg.',
        zh: '它只能省力。代价是长的一端要移动更远。省下的力，要用距离来换。',
        en: 'It saves only force. In return the long end moves further. What you save in force you pay in distance.'
      }
    },
    {
      claim: { de: '„Der Hebelarm ist die Länge der ganzen Stange.“', zh: '“力臂就是整根杆的长度。”', en: '"The lever arm is the length of the whole bar."' },
      fix: {
        de: 'Der Hebelarm reicht nur vom Drehpunkt bis zum Angriffspunkt der Kraft. Am Hebel waren das 20 cm, 30 cm oder 40 cm – je nachdem, in welchem Loch das Massestück hing.',
        zh: '力臂只是从支点到力的作用点的距离。在杠杆上它是 20 cm、30 cm 或 40 cm，取决于钩码挂在哪个孔里。',
        en: 'The lever arm runs only from the pivot to where the force acts. On the lever that was 20 cm, 30 cm or 40 cm – depending on which hole the weight hung in.'
      }
    },
    {
      claim: { de: '„Beim einseitigen Hebel gilt das Gesetz nicht.“', zh: '“单侧杠杆不适用杠杆原理。”', en: '"The law does not apply to a one-sided lever."' },
      fix: {
        de: 'Es gilt genauso. Der Kraftmesser links bei 40 cm musste 0,49 N ziehen – nur eben nach oben statt nach unten.',
        zh: '同样适用。测力计挂在左边 40 cm 处也要拉 0.49 N——只是向上拉，而不是向下拉。',
        en: 'It applies just the same. The spring balance on the left at 40 cm had to pull 0.49 N – only upwards instead of downwards.'
      }
    }
  ],
  life: {
    de: `**Wippe, Schere, Zange:** Das sind zweiseitige Hebel. Auf der Wippe kann ein leichtes Kind ein schweres anheben, wenn es weiter außen sitzt.

**Schubkarre, Nussknacker, Flaschenöffner:** einseitige Hebel. Beim Nussknacker legst du die Nuss nah ans Gelenk, dann ist der Lastarm kurz und die Kraft auf die Nuss groß.

**Schraubenschlüssel und Brecheisen:** Ein langer Griff macht den Hebelarm lang, und man braucht weniger Kraft.

Auch dein Körper ist voller Hebel. Wie das beim Arm funktioniert, zeigt die nächste Lektion „Hebel im Körper: Warum der Bizeps so stark sein muss“.`,
    zh: `**跷跷板、剪刀、钳子：** 都是两侧杠杆。在跷跷板上，轻的孩子坐得更靠外，就能把重的孩子翘起来。

**独轮车、核桃夹、开瓶器：** 是单侧杠杆。用核桃夹时把核桃放在靠近转轴的地方，阻力臂就短，作用在核桃上的力就大。

**扳手和撬棍：** 长柄使力臂变长，所需的力就小。

你的身体里也到处都是杠杆。手臂上的杠杆是怎么工作的，下一课“人体里的杠杆：为什么肱二头肌必须这么有力”会讲到。`,
    en: `**Seesaw, scissors, pliers:** two-sided levers. On a seesaw a light child can lift a heavy one by sitting further out.

**Wheelbarrow, nutcracker, bottle opener:** one-sided levers. With a nutcracker you put the nut close to the hinge, so the load arm is short and the force on the nut is large.

**Spanner and crowbar:** a long handle makes the lever arm long, and you need less force.

Your own body is full of levers too. How this works in the arm is shown by the next lesson, "Levers in the body: why the biceps has to be so strong".`
  },
  quiz: [
    {
      q: { de: 'Links hängen 4 Massestücke bei 10 cm, rechts hängt ein Kraftmesser bei 20 cm und zieht nach unten. Was zeigt er im Gleichgewicht?', zh: '左边 10 cm 处挂着 4 个钩码，右边 20 cm 处挂着测力计，向下拉。平衡时它显示多少？', en: 'On the left 4 weights hang at 10 cm, on the right a spring balance hangs at 20 cm and pulls down. What does it show in equilibrium?' },
      options: [
        { de: '0,98 N', zh: '0.98 N', en: '0.98 N' },
        { de: '1,96 N', zh: '1.96 N', en: '1.96 N' },
        { de: '3,92 N', zh: '3.92 N', en: '3.92 N' },
        { de: '0,49 N', zh: '0.49 N', en: '0.49 N' }
      ],
      answer: 0,
      explain: { de: 'Der Hebelarm ist doppelt so lang, also genügt die halbe Kraft: 1,96 N / 2 = 0,98 N.', zh: '力臂是原来的两倍，所以一半的力就够了：1.96 N / 2 = 0.98 N。', en: 'The lever arm is twice as long, so half the force is enough: 1.96 N / 2 = 0.98 N.' }
    },
    {
      q: { de: 'Links hängen 2 Massestücke bei 30 cm. Rechts sollen Massestücke bei 10 cm hängen. Wie viele braucht man für das Gleichgewicht?', zh: '左边 30 cm 处挂着 2 个钩码。右边的钩码要挂在 10 cm 处。平衡需要几个？', en: 'On the left 2 weights hang at 30 cm. On the right weights are to hang at 10 cm. How many are needed for equilibrium?' },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '2', zh: '2', en: '2' },
        { de: '4', zh: '4', en: '4' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0,
      explain: { de: '2 · 30 cm = 60 Einheiten, n · 10 cm = 60 → n = 6.', zh: '2 × 30 cm = 60，n × 10 cm = 60，所以 n = 6。', en: '2 · 30 cm = 60 units, n · 10 cm = 60 → n = 6.' }
    },
    {
      q: { de: 'Mit einem langen Hebelarm hebt man eine schwere Last mit kleiner Kraft. Was „zahlt“ man dafür?', zh: '用长力臂可以用很小的力抬起重物。为此要“付出”什么？', en: 'With a long lever arm you lift a heavy load with a small force. What do you "pay" for it?' },
      options: [
        { de: 'Das lange Ende muss einen größeren Weg zurücklegen.', zh: '长的一端要走更远的路。', en: 'The long end has to move a longer distance.' },
        { de: 'Man braucht mehr Kraft als die Last wiegt.', zh: '需要的力比重物还大。', en: 'You need more force than the load weighs.' },
        { de: 'Der Hebel dreht sich dann nicht mehr.', zh: '杠杆就转不动了。', en: 'The lever no longer turns.' }
      ],
      answer: 0,
      explain: { de: 'Was man an Kraft spart, muss man an Weg zusetzen. Das lange Ende bewegt sich weiter als das kurze.', zh: '省下的力要用距离来换。长的一端比短的一端移动得更远。', en: 'What you save in force you pay in distance. The long end moves further than the short one.' }
    }
  ],
  ledger: [
    { v: 0.49, calc: () => 0.05 * 9.81, note: 'force of one weight in N (50 g)' },
    { v: 0.98, calc: () => 2 * 0.05 * 9.81, note: 'two weights in N' },
    { v: 19.6, calc: () => 2 * 0.05 * 9.81 * 20, note: 'F·a: 2 weights at 20 cm, N·cm' },
    { v: 1.47, calc: () => 3 * 0.05 * 9.81, note: 'three weights in N' },
    { v: 29.4, calc: () => 3 * 0.05 * 9.81 * 20, note: 'F·a: 3 weights at 20 cm, N·cm' },
    { v: 1.96, calc: () => 4 * 0.05 * 9.81, note: 'four weights in N' },
    { v: 30, calc: () => 3 * 20 / 2, note: 'a2 for 2 weights balancing 3 at 20 cm' },
    { v: 2.94, calc: () => 6 * 0.05 * 9.81, note: 'six weights in N' },
    { v: 117.7, calc: () => 6 * 0.05 * 9.81 * 40, note: 'F·a: 6 weights at 40 cm, N·cm' },
    { v: 11.8, calc: () => 6 * 0.05 * 9.81 * 40 / 10, note: 'a2 for 10 N, cm' },
    { v: 0.98, calc: () => 4 * 0.05 * 9.81 * 10 / 20, note: 'balance at 20 cm, N' },
    { v: 0.49, calc: () => 4 * 0.05 * 9.81 * 10 / 40, note: 'balance at 40 cm, N' },
    { v: 15, calc: () => 5 * Math.ceil(6 * 0.05 * 9.81 * 40 / 10 / 5), note: 'first 5-cm hole reachable by 10 N balance' },
    { v: 3.92, calc: () => 8 * 0.05 * 9.81, note: 'quiz 1 wrong option' },
    { v: 6, calc: () => 2 * 30 / 10, note: 'quiz 2: weights needed' },
    { v: 60, calc: () => 2 * 30, note: 'quiz 2: product' }
  ]
});
