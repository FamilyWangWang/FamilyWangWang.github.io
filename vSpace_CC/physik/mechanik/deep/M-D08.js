/* M-D08 · Wissen: Drehimpuls und Drehimpulserhaltung / 角动量与角动量守恒 / Angular momentum and its conservation */
Lab.deep({
  id: 'M-D08',
  lead: {
    de: 'Der [[drehimpuls]] L = I · ω misst, wie viel „Drehschwung“ ein Körper hat. Wirkt von außen kein Drehmoment, bleibt L konstant ([[drehimpulserhaltung]]). Verkleinert der Körper sein Trägheitsmoment I, muss deshalb die Winkelgeschwindigkeit ω wachsen.',
    zh: '[[drehimpuls]] L = I · ω 表示物体“转动的冲劲”有多大。没有外力矩作用时，L 保持不变（[[drehimpulserhaltung]]）。物体减小转动惯量 I 时，角速度 ω 就必须增大。',
    en: 'The [[drehimpuls]] L = I · ω measures how much "spin" a body has. If no torque acts from outside, L stays constant ([[drehimpulserhaltung]]). So if the body reduces its moment of inertia I, the angular velocity ω must grow.'
  },
  seen: {
    de: `Du hast eine Person auf einem Drehstuhl untersucht, die in jeder Hand eine Hantel von 3 kg hält. Person und Stuhl ohne Hanteln haben I = 1,5 kg·m². Die beiden Hanteln im Abstand d von der Achse liefern dazu 2 · 3 kg · d². Die Reibung im Lager wird vernachlässigt.

**Arme ausgestreckt, d = 0,8 m:** I = 1,5 kg·m² + 6 kg · 0,64 m² = 5,34 kg·m². Nach dem Anstoßen dreht sich der Stuhl mit ω = 1,5 1/s. Also ist L = 5,34 kg·m² · 1,5 1/s = 8,01 kg·m²/s.

**Hanteln herangezogen, d = 0,2 m:** I = 1,5 kg·m² + 6 kg · 0,04 m² = 1,74 kg·m². Niemand hat den Stuhl angestoßen oder gebremst, doch jetzt zeigt das Experiment ω = 4,60 1/s – gut dreimal so viel. Das Produkt ist wieder L = 1,74 kg·m² · 4,60 1/s ≈ 8,01 kg·m²/s.

<table><tr><th>Zustand</th><th>d</th><th>I</th><th>ω</th><th>L</th><th>E</th></tr><tr><td>Arme aus</td><td>0,8 m</td><td>5,34 kg·m²</td><td>1,5 1/s</td><td>8,01 kg·m²/s</td><td>6,0 J</td></tr><tr><td>Arme an</td><td>0,2 m</td><td>1,74 kg·m²</td><td>4,60 1/s</td><td>8,01 kg·m²/s</td><td>18,4 J</td></tr></table>

Dann kam die Überraschung bei der Energie. Die Drehenergie E = ½ · I · ω² war mit ausgestreckten Armen 6,0 J, mit angezogenen Hanteln aber 18,4 J – dreimal so viel. Beim erneuten Ausstrecken sanken ω und E wieder auf 1,5 1/s und 6,0 J, während L die ganze Zeit bei 8,01 kg·m²/s blieb.`,
    zh: `你研究了一个坐在转椅上的人，他两手各拿一个 3 kg 的哑铃。人和椅子（不含哑铃）的转动惯量为 I = 1.5 kg·m²。两个哑铃到转轴的距离为 d，它们贡献 2 · 3 kg · d²。忽略轴承中的摩擦。

**手臂伸直，d = 0.8 m：** I = 1.5 kg·m² + 6 kg · 0.64 m² = 5.34 kg·m²。推动之后转椅以 ω = 1.5 1/s 转动，所以 L = 5.34 kg·m² · 1.5 1/s = 8.01 kg·m²/s。

**哑铃收近，d = 0.2 m：** I = 1.5 kg·m² + 6 kg · 0.04 m² = 1.74 kg·m²。没有人推或制动转椅，实验却显示 ω = 4.60 1/s——是原来的三倍多。乘积又是 L = 1.74 kg·m² · 4.60 1/s ≈ 8.01 kg·m²/s。

<table><tr><th>状态</th><th>d</th><th>I</th><th>ω</th><th>L</th><th>E</th></tr><tr><td>手臂伸直</td><td>0.8 m</td><td>5.34 kg·m²</td><td>1.5 1/s</td><td>8.01 kg·m²/s</td><td>6.0 J</td></tr><tr><td>手臂收拢</td><td>0.2 m</td><td>1.74 kg·m²</td><td>4.60 1/s</td><td>8.01 kg·m²/s</td><td>18.4 J</td></tr></table>

接着是能量方面的意外。转动动能 E = ½ · I · ω² 在手臂伸直时是 6.0 J，收近哑铃后却是 18.4 J——三倍。再次伸直手臂时，ω 和 E 又降回 1.5 1/s 和 6.0 J，而 L 始终保持 8.01 kg·m²/s。`,
    en: `You examined a person on a swivel chair holding a 3 kg dumbbell in each hand. Person and chair without dumbbells have I = 1.5 kg·m². The two dumbbells at distance d from the axis add 2 · 3 kg · d². Friction in the bearing is neglected.

**Arms stretched out, d = 0.8 m:** I = 1.5 kg·m² + 6 kg · 0.64 m² = 5.34 kg·m². After the push the chair turns with ω = 1.5 1/s. So L = 5.34 kg·m² · 1.5 1/s = 8.01 kg·m²/s.

**Dumbbells pulled in, d = 0.2 m:** I = 1.5 kg·m² + 6 kg · 0.04 m² = 1.74 kg·m². Nobody pushed or braked the chair, yet the experiment now shows ω = 4.60 1/s – a good three times as much. The product is again L = 1.74 kg·m² · 4.60 1/s ≈ 8.01 kg·m²/s.

<table><tr><th>State</th><th>d</th><th>I</th><th>ω</th><th>L</th><th>E</th></tr><tr><td>arms out</td><td>0.8 m</td><td>5.34 kg·m²</td><td>1.5 1/s</td><td>8.01 kg·m²/s</td><td>6.0 J</td></tr><tr><td>arms in</td><td>0.2 m</td><td>1.74 kg·m²</td><td>4.60 1/s</td><td>8.01 kg·m²/s</td><td>18.4 J</td></tr></table>

Then came the surprise about energy. The rotational energy E = ½ · I · ω² was 6.0 J with the arms stretched out, but 18.4 J with the dumbbells pulled in – three times as much. When you stretched out again, ω and E dropped back to 1.5 1/s and 6.0 J, while L stayed at 8.01 kg·m²/s the whole time.`
  },
  why: {
    de: `Beim Drehen gilt eine Bilanz wie beim geradlinigen Stoß, nur mit anderen Größen: Der Impuls p = m · v ändert sich nur durch eine äußere Kraft, der Drehimpuls L = I · ω nur durch ein äußeres [[drehmoment]]. Auf dem Stuhl gibt es keines: Die Schwerkraft und die Kraft der Lagerung zeigen parallel zur Achse und drehen nicht um sie, die Lagerreibung ist vernachlässigt. Also bleibt L fest.

Die Kräfte der Arme sind innere Kräfte. Beim Heranziehen zeigt die Kraft, die der Arm auf die Hantel ausübt, genau zur Achse hin. Eine Kraft, die auf die Achse zeigt, hat dort keinen Hebelarm, also kein Drehmoment um die Achse. Darum können die Arme den Drehimpuls nicht ändern, sondern nur umverteilen: Die Masse rückt näher an die Achse, I sinkt, und weil L = I · ω gleich bleibt, steigt ω.

Anschaulich: Eine Masse weit außen trägt viel zu I bei, eine Masse nahe der Achse wenig. Der Drehimpuls bleibt aber gleich, also muss er nun von einer schnelleren Drehung getragen werden. Weil das Quadrat des Abstands in I steckt, wirkt eine Verkleinerung von d stark: Von d = 0,8 m auf 0,2 m, also auf ein Viertel, sinkt der Hantelanteil von 3,84 kg·m² auf 0,24 kg·m².

**Und die Energie?** Aus L = I · ω folgt E = ½ · I · ω² = L² / (2 · I). Bei festem L wächst E, wenn I kleiner wird. Hier sinkt I um den Faktor 5,34 / 1,74 ≈ 3,07 – und E wächst um denselben Faktor, von 6,0 J auf 18,4 J. Diese Energie kommt nicht aus dem Nichts: Beim Heranziehen müssen die Arme die Hanteln nach innen ziehen, obwohl diese wegen ihrer Trägheit geradeaus weiter wollen. Die Kraft zeigt dabei nach innen, die Hantel bewegt sich ein Stück nach innen – die Arme verrichten Arbeit: 18,4 J − 6,0 J = 12,4 J. Wird der Arm wieder ausgestreckt, nimmt er diese Energie wieder auf, und E sinkt auf 6,0 J. Drehimpulserhaltung und Energieerhaltung gelten also beide; nur ist die Drehenergie allein nicht die ganze Bilanz.`,
    zh: `转动时的守恒关系与直线运动类似，只是量不同：动量 p = m · v 只会因外力而改变，角动量 L = I · ω 只会因外[[drehmoment]]而改变。转椅上没有这样的力矩：重力和支承力平行于转轴，不使物体绕轴转动，轴承摩擦又被忽略。所以 L 不变。

手臂的力是内力。收拢时，手臂作用在哑铃上的力正好指向转轴。指向转轴的力对该轴没有力臂，因此对转轴没有力矩。所以手臂不能改变角动量，只能把它重新分配：质量靠近转轴，I 变小；L = I · ω 不变，于是 ω 变大。

形象地说：远离转轴的质量对 I 贡献很大，靠近转轴的质量贡献很小。而角动量保持不变，所以现在必须靠更快的转动来承载它。因为 I 里含有距离的平方，减小 d 的效果很显著：d 从 0.8 m 缩到 0.2 m，即四分之一，哑铃部分从 3.84 kg·m² 降到 0.24 kg·m²。

**能量呢？** 由 L = I · ω 得 E = ½ · I · ω² = L² / (2 · I)。L 固定时，I 变小则 E 变大。这里 I 缩小为原来的 3.07 分之一（5.34 / 1.74 ≈ 3.07），E 则增大同样的倍数，从 6.0 J 升到 18.4 J。这些能量不是凭空而来：收臂时，手臂必须把哑铃往里拉，而哑铃因惯性想沿直线飞出去。力指向内侧，哑铃也向内移动了一段——手臂做了功：18.4 J − 6.0 J = 12.4 J。再次伸直手臂时，手臂又吸收这部分能量，E 回落到 6.0 J。所以角动量守恒和能量守恒都成立，只是转动动能本身并不是能量的全部账目。`,
    en: `For rotation the balance is like that for straight-line motion, only with different quantities: momentum p = m · v changes only through an external force, angular momentum L = I · ω only through an external [[drehmoment]]. On the chair there is none: gravity and the support force are parallel to the axis and do not turn anything about it, and bearing friction is neglected. So L stays fixed.

The forces of the arms are internal forces. When pulling in, the force the arm exerts on the dumbbell points exactly towards the axis. A force pointing at the axis has no lever arm about it, so no torque about the axis. Hence the arms cannot change the angular momentum, only redistribute it: the mass moves closer to the axis, I drops, and since L = I · ω stays the same, ω rises.

Picture it like this: mass far from the axis contributes a lot to I, mass near the axis very little. The angular momentum stays the same, so it must now be carried by a faster rotation. Because the square of the distance is inside I, reducing d has a strong effect: from d = 0.8 m to 0.2 m, a quarter, the dumbbell part drops from 3.84 kg·m² to 0.24 kg·m².

**And the energy?** From L = I · ω follows E = ½ · I · ω² = L² / (2 · I). For fixed L, E grows when I gets smaller. Here I shrinks by the factor 5.34 / 1.74 ≈ 3.07 – and E grows by the same factor, from 6.0 J to 18.4 J. This energy does not come from nothing: pulling in, the arms must pull the dumbbells inwards although their inertia makes them want to go straight on. The force points inwards and the dumbbell moves inwards a bit – the arms do work: 18.4 J − 6.0 J = 12.4 J. Stretching the arms out again, they take this energy up again and E falls back to 6.0 J. So conservation of angular momentum and conservation of energy both hold; the rotational energy alone is just not the whole account.`
  },
  formula: {
    intro: {
      de: 'Der Drehimpuls eines starren Körpers um eine feste Achse ist das Produkt aus Trägheitsmoment und Winkelgeschwindigkeit. Ohne äußeres Drehmoment ist er vorher und nachher gleich.',
      zh: '刚体绕固定轴的角动量等于转动惯量与角速度的乘积。没有外力矩时，它在前后保持相等。',
      en: 'The angular momentum of a rigid body about a fixed axis is the product of moment of inertia and angular velocity. Without an external torque it is the same before and after.'
    },
    eq: 'L = I · ω;   I₁ · ω₁ = I₂ · ω₂',
    read: {
      de: 'L gleich I mal Omega. Vorher: I eins mal Omega eins gleich nachher: I zwei mal Omega zwei.',
      zh: 'L 等于 I 乘 ω。前：I₁ 乘 ω₁，等于后：I₂ 乘 ω₂。',
      en: 'L equals I times omega. Before: I one times omega one equals after: I two times omega two.'
    },
    symbols: [
      ['L', { de: 'Drehimpuls in kg·m²/s', zh: '角动量，单位 kg·m²/s', en: 'angular momentum in kg·m²/s' }],
      ['I', { de: 'Trägheitsmoment in kg·m²; hier I = 1,5 kg·m² + 2 · m · d²', zh: '转动惯量，单位 kg·m²；这里 I = 1.5 kg·m² + 2 · m · d²', en: 'moment of inertia in kg·m²; here I = 1.5 kg·m² + 2 · m · d²' }],
      ['ω', { de: 'Winkelgeschwindigkeit in 1/s (rad/s)', zh: '角速度，单位 1/s（rad/s）', en: 'angular velocity in 1/s (rad/s)' }],
      ['E', { de: 'Drehenergie E = ½ · I · ω² in J', zh: '转动动能 E = ½ · I · ω²，单位 J', en: 'rotational energy E = ½ · I · ω² in J' }]
    ],
    example: {
      de: `Gegeben: Arme ausgestreckt, I₁ = 5,34 kg·m², ω₁ = 1,5 1/s. Gesucht: ω₂ bei I₂ = 1,74 kg·m².

ω₂ = I₁ · ω₁ / I₂ = 5,34 kg·m² · 1,5 1/s / 1,74 kg·m² = **4,60 1/s**.

Energiebilanz: E₁ = ½ · 5,34 · 1,5² J = 6,0 J und E₂ = ½ · 1,74 · 4,60² J = 18,4 J. Die Arme haben W = E₂ − E₁ = **12,4 J** Arbeit verrichtet.`,
      zh: `已知：手臂伸直，I₁ = 5.34 kg·m²，ω₁ = 1.5 1/s。求 I₂ = 1.74 kg·m² 时的 ω₂。

ω₂ = I₁ · ω₁ / I₂ = 5.34 kg·m² · 1.5 1/s / 1.74 kg·m² = **4.60 1/s**。

能量账目：E₁ = ½ · 5.34 · 1.5² J = 6.0 J，E₂ = ½ · 1.74 · 4.60² J = 18.4 J。手臂做的功为 W = E₂ − E₁ = **12.4 J**。`,
      en: `Given: arms stretched out, I₁ = 5.34 kg·m², ω₁ = 1.5 1/s. Wanted: ω₂ at I₂ = 1.74 kg·m².

ω₂ = I₁ · ω₁ / I₂ = 5.34 kg·m² · 1.5 1/s / 1.74 kg·m² = **4.60 1/s**.

Energy account: E₁ = ½ · 5.34 · 1.5² J = 6.0 J and E₂ = ½ · 1.74 · 4.60² J = 18.4 J. The arms did W = E₂ − E₁ = **12.4 J** of work.`
    },
    deeper: {
      de: 'In Wahrheit ist der Drehimpuls ein Vektor: L = r × p, für eine Punktmasse also Abstand mal Impuls senkrecht dazu. Seine Richtung liegt auf der Drehachse (Rechte-Hand-Regel). Das Drehmoment ist die Änderungsrate: M = dL/dt. Bei M = 0 bleiben Betrag **und** Richtung von L erhalten. Auf dem Drehstuhl ändert sich die Richtung nicht, darum genügt der Betrag L = I · ω.',
      zh: '实际上角动量是矢量：L = r × p，对质点来说就是距离乘以垂直于距离的动量。它的方向沿转轴（右手定则）。力矩是它的变化率：M = dL/dt。M = 0 时，L 的大小**和**方向都保持不变。转椅上方向不变，所以只看大小 L = I · ω 就够了。',
      en: 'In truth angular momentum is a vector: L = r × p, for a point mass distance times the momentum perpendicular to it. Its direction lies along the axis (right-hand rule). The torque is its rate of change: M = dL/dt. For M = 0 both the magnitude **and** the direction of L are conserved. On the swivel chair the direction does not change, so the magnitude L = I · ω is enough.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Heranziehen der Arme dreht die Person den Stuhl durch ein Drehmoment schneller.“', zh: '“收臂时，人是靠力矩把转椅转得更快的。”', en: '"Pulling in the arms, the person speeds up the chair with a torque."' },
      fix: {
        de: 'Die Armkräfte sind innere Kräfte und zeigen zur Achse hin; sie haben kein Drehmoment um die Achse. Der Drehimpuls bleibt 8,01 kg·m²/s. Schneller wird die Drehung nur, weil I kleiner wird.',
        zh: '手臂的力是内力，指向转轴，对转轴没有力矩。角动量始终是 8.01 kg·m²/s。转动变快，只是因为 I 变小了。',
        en: 'The arm forces are internal forces and point towards the axis; they have no torque about the axis. The angular momentum stays 8.01 kg·m²/s. The rotation only gets faster because I gets smaller.'
      }
    },
    {
      claim: { de: '„Drehimpuls bleibt erhalten, also bleibt ω gleich.“', zh: '“角动量守恒，所以 ω 不变。”', en: '"Angular momentum is conserved, so ω stays the same."' },
      fix: {
        de: 'Erhalten bleibt das **Produkt** L = I · ω, nicht ω allein. Ändert sich I, ändert sich ω im umgekehrten Verhältnis: I wird auf den 3,07. Teil verkleinert, ω wird 3,07-mal größer (von 1,5 auf 4,60 1/s).',
        zh: '守恒的是**乘积** L = I · ω，不是 ω 本身。I 改变时，ω 按反比改变：I 缩小到 3.07 分之一，ω 就增大 3.07 倍（从 1.5 增到 4.60 1/s）。',
        en: 'What is conserved is the **product** L = I · ω, not ω alone. If I changes, ω changes in inverse proportion: I becomes 3.07 times smaller, ω 3.07 times larger (from 1.5 to 4.60 1/s).'
      }
    },
    {
      claim: { de: '„Die Drehenergie bleibt auch gleich – Energie geht ja nie verloren.“', zh: '“转动动能也保持不变——能量总是守恒的。”', en: '"The rotational energy stays the same too – energy is never lost."' },
      fix: {
        de: 'Energie bleibt insgesamt erhalten, aber die Drehenergie ist nur eine Form. Die Arme verrichten beim Heranziehen 12,4 J Arbeit; die Drehenergie steigt von 6,0 J auf 18,4 J. Die Energie stammt aus den Muskeln der Person.',
        zh: '能量的总量守恒，但转动动能只是其中一种形式。收臂时手臂做功 12.4 J，转动动能从 6.0 J 增到 18.4 J。这些能量来自人的肌肉。',
        en: 'Energy is conserved overall, but rotational energy is only one form. Pulling in, the arms do 12.4 J of work and the rotational energy rises from 6.0 J to 18.4 J. The energy comes from the person\'s muscles.'
      }
    },
    {
      claim: { de: '„Die Läuferin dreht sich schneller, weil sie sich vom Eis abstößt.“', zh: '“滑冰运动员转得更快，是因为她用冰面推了自己。”', en: '"The skater spins faster because she pushes off the ice."' },
      fix: {
        de: 'Beim Anziehen der Arme ändert sie ihre Drehung ohne äußeres Drehmoment, genau wie die Person auf dem Stuhl. Der Eiskontakt ist (nahezu) reibungsfrei und liefert hier kein nennenswertes Drehmoment; entscheidend ist das kleinere Trägheitsmoment.',
        zh: '收拢手臂时，她改变转速并不需要外力矩，和转椅上的人一样。冰面几乎没有摩擦，这里没有提供显著的力矩；起决定作用的是转动惯量变小。',
        en: 'Pulling in her arms she changes her spin without an external torque, just like the person on the chair. The contact with the ice is (nearly) frictionless and provides no noticeable torque here; what matters is the smaller moment of inertia.'
      }
    }
  ],
  life: {
    de: `**Eiskunstlauf:** Die Pirouette beginnt mit ausgestreckten Armen und gestrecktem Bein; ziehen die Läufer sie an den Körper, sinkt I deutlich, und die Drehzahl steigt sichtbar. Ein Teil der Anfangsdrehung stammt vom Abstoßen vor der Pirouette – danach bleibt L (fast) erhalten.

**Wasserspringen:** In der Luft wirkt auf die Springerin kein Drehmoment um ihren Schwerpunkt (Luftwiderstand vernachlässigt). Die Hocke verkleinert I, so dreht sie sich schneller; vor dem Eintauchen streckt sie sich, I wächst, ω sinkt.

**Sterne:** Ein Stern dreht sich nur langsam. Stürzt sein Kern zu einem Neutronenstern zusammen, schrumpft sein Durchmesser auf etwa 20 km. Weil dabei kein nennenswertes äußeres Drehmoment wirkt, bleibt L im Wesentlichen erhalten, und der Neutronenstern dreht sich viel schneller.

Alles bisher hatte eine feste Achsrichtung. Was passiert, wenn ein schnell drehender Körper gekippt wird und ein Drehmoment wirkt, das die Richtung von L verändert? Das ist die Frage der nächsten Lektion: Kreisel und Präzession.`,
    zh: `**花样滑冰：** 旋转从伸开手臂、伸直一条腿开始；运动员把它们收向身体，I 明显减小，转速肉眼可见地增大。起始的转动有一部分来自旋转前的蹬冰——之后 L（近似）保持不变。

**跳水：** 在空中，跳水运动员绕重心没有力矩作用（忽略空气阻力）。抱膝团身使 I 减小，转得更快；入水前伸展身体，I 增大，ω 减小。

**恒星：** 恒星自转很慢。当它的核心坍缩成中子星时，直径缩小到约 20 km。由于没有明显的外力矩，L 基本守恒，中子星就转得快得多。

至今为止转轴方向都是固定的。如果一个高速转动的物体被倾斜，并有一个力矩去改变 L 的方向，会怎样？这就是下一课的问题：陀螺与进动。`,
    en: `**Figure skating:** a pirouette starts with arms stretched out and one leg extended; when the skaters pull them in to the body, I drops markedly and the spin rate visibly rises. Part of the initial spin comes from pushing off before the pirouette – afterwards L is (nearly) conserved.

**Diving:** in the air no torque acts on the diver about the centre of mass (air resistance neglected). The tuck reduces I, so the diver spins faster; before entering the water the diver stretches out, I grows and ω falls.

**Stars:** a star spins only slowly. When its core collapses into a neutron star, its diameter shrinks to about 20 km. Since no noticeable external torque acts, L is essentially conserved and the neutron star spins much faster.

So far the direction of the axis was fixed. What happens if a fast-spinning body is tilted and a torque acts that changes the direction of L? That is the question of the next lesson: Gyroscope and precession.`
  },
  quiz: [
    {
      q: {
        de: 'Eine Läuferin dreht sich mit I = 2,0 kg·m² und ω = 3 1/s. Sie zieht die Arme an, sodass I = 1,5 kg·m² wird. Es wirkt kein äußeres Drehmoment. Wie groß ist ω danach?',
        zh: '一名滑冰运动员以 I = 2.0 kg·m²、ω = 3 1/s 旋转。她收拢手臂，使 I = 1.5 kg·m²。没有外力矩作用。之后 ω 是多少？',
        en: 'A skater spins with I = 2.0 kg·m² and ω = 3 1/s. She pulls in her arms so that I = 1.5 kg·m². No external torque acts. What is ω afterwards?'
      },
      options: [
        { de: '4 1/s', zh: '4 1/s', en: '4 1/s' },
        { de: '2,25 1/s', zh: '2.25 1/s', en: '2.25 1/s' },
        { de: '3 1/s', zh: '3 1/s', en: '3 1/s' },
        { de: '6 1/s', zh: '6 1/s', en: '6 1/s' }
      ],
      answer: 0,
      explain: {
        de: 'L = 2,0 · 3 = 6 kg·m²/s bleibt gleich, also ω = 6 / 1,5 = 4 1/s. 2,25 1/s käme heraus, wenn man mit dem falschen Verhältnis rechnet; 3 1/s wäre ω ohne Änderung.',
        zh: 'L = 2.0 × 3 = 6 kg·m²/s 不变，所以 ω = 6 / 1.5 = 4 1/s。2.25 1/s 是用了错误的比例；3 1/s 是没有变化的 ω。',
        en: 'L = 2.0 × 3 = 6 kg·m²/s stays the same, so ω = 6 / 1.5 = 4 1/s. 2.25 1/s comes from using the wrong ratio; 3 1/s would be ω without any change.'
      }
    },
    {
      q: {
        de: 'Wie ändert sich bei der Läuferin aus Aufgabe 1 die Drehenergie E = ½ · I · ω² (kein äußeres Drehmoment, Reibung vernachlässigt)?',
        zh: '在第 1 题中，这名运动员的转动动能 E = ½ · I · ω² 如何变化（没有外力矩，忽略摩擦）？',
        en: 'For the skater in question 1, how does the rotational energy E = ½ · I · ω² change (no external torque, friction neglected)?'
      },
      options: [
        { de: 'Sie steigt von 9 J auf 12 J.', zh: '从 9 J 增到 12 J。', en: 'It rises from 9 J to 12 J.' },
        { de: 'Sie bleibt bei 9 J.', zh: '保持 9 J。', en: 'It stays at 9 J.' },
        { de: 'Sie sinkt von 12 J auf 9 J.', zh: '从 12 J 降到 9 J。', en: 'It falls from 12 J to 9 J.' }
      ],
      answer: 0,
      explain: {
        de: 'E₁ = ½ · 2,0 · 3² = 9 J, E₂ = ½ · 1,5 · 4² = 12 J. Die 3 J Mehr-Energie stammen aus der Arbeit der Arme beim Heranziehen.',
        zh: 'E₁ = ½ × 2.0 × 3² = 9 J，E₂ = ½ × 1.5 × 4² = 12 J。多出的 3 J 来自收臂时手臂所做的功。',
        en: 'E₁ = ½ × 2.0 × 3² = 9 J, E₂ = ½ × 1.5 × 4² = 12 J. The extra 3 J come from the work of the arms when pulling in.'
      }
    },
    {
      q: {
        de: 'Eine Person dreht sich reibungsfrei auf einem Drehstuhl und zieht die Hanteln heran. Wirkt kein äußeres Drehmoment: Welche Größe bleibt dabei konstant?',
        zh: '一个人在无摩擦的转椅上转动，并把哑铃收近。没有外力矩作用：下列哪个量保持不变？',
        en: 'A person spins on a frictionless swivel chair and pulls in the dumbbells. No external torque acts: which quantity stays constant?'
      },
      options: [
        { de: 'Der Drehimpuls L', zh: '角动量 L', en: 'The angular momentum L' },
        { de: 'Die Winkelgeschwindigkeit ω', zh: '角速度 ω', en: 'The angular velocity ω' },
        { de: 'Die Drehenergie E', zh: '转动动能 E', en: 'The rotational energy E' },
        { de: 'Das Trägheitsmoment I', zh: '转动惯量 I', en: 'The moment of inertia I' }
      ],
      answer: 0,
      explain: {
        de: 'Ohne äußeres Drehmoment bleibt L konstant. I sinkt, ω und E steigen.',
        zh: '没有外力矩时 L 保持不变。I 减小，ω 和 E 增大。',
        en: 'Without an external torque L stays constant. I drops, ω and E rise.'
      }
    }
  ],
  ledger: [
    { v: 0.64, calc: () => 0.8 * 0.8, note: 'd² at d = 0.8 m' },
    { v: 0.04, calc: () => 0.2 * 0.2, note: 'd² at d = 0.2 m' },
    { v: 5.34, calc: () => 1.5 + 2 * 3 * 0.64, note: 'I at d = 0.8 m' },
    { v: 1.74, calc: () => 1.5 + 2 * 3 * 0.04, note: 'I at d = 0.2 m' },
    { v: 8.01, calc: () => 5.34 * 1.5, note: 'L' },
    { v: 4.6, calc: () => 5.34 * 1.5 / 1.74, note: 'omega at d = 0.2 m' },
    { v: 4.6, calc: () => 5.34 * 1.5 / 1.74, note: 'omega at d = 0.2 m (4.60)' },
    { v: 6, calc: () => 0.5 * 5.34 * 1.5 * 1.5, note: 'E arms out in J (1 decimal)' },
    { v: 18.4, calc: () => 0.5 * 1.74 * (5.34 * 1.5 / 1.74) ** 2, note: 'E arms in in J' },
    { v: 12.4, calc: () => 0.5 * 1.74 * (5.34 * 1.5 / 1.74) ** 2 - 0.5 * 5.34 * 1.5 * 1.5, note: 'work of arms in J' },
    { v: 3.84, calc: () => 6 * 0.64, note: 'dumbbell part at d = 0.8 m' },
    { v: 0.24, calc: () => 6 * 0.04, note: 'dumbbell part at d = 0.2 m' },
    { v: 3.07, calc: () => 5.34 / 1.74, note: 'ratio I1 / I2' },
    { v: 6, calc: () => 2.0 * 3, note: 'quiz 1: L in kg m^2/s' },
    { v: 4, calc: () => 6 / 1.5, note: 'quiz 1: omega after' },
    { v: 2.25, calc: () => 3 * 1.5 / 2.0, note: 'quiz 1 wrong option (wrong ratio)' },
    { v: 9, calc: () => 0.5 * 2.0 * 3 * 3, note: 'quiz 2: E before' },
    { v: 12, calc: () => 0.5 * 1.5 * 4 * 4, note: 'quiz 2: E after' },
    { v: 3, calc: () => 12 - 9, note: 'quiz 2: extra energy in J' }
  ]
});
