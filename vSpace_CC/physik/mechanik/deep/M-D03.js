/* M-D03 · Wissen: Impuls und Stöße / 动量与碰撞 / Momentum and collisions */
Lab.deep({
  id: 'M-D03',
  lead: {
    de: 'Der [[impuls]] **p = m · v** ist Masse mal Geschwindigkeit – und er hat eine Richtung. Bei einem Stoß tauschen die Körper Impuls untereinander aus, aber ihr **Gesamtimpuls** ändert sich nicht, solange keine äußeren Kräfte wirken. Das ist der [[impulserhaltung|Impulserhaltungssatz]]. Die Bewegungsenergie dagegen bleibt nur bei einem [[elastischer_stoss|elastischen Stoß]] erhalten.',
    zh: '[[impuls]] **p = m · v** 是质量乘以速度——而且它有方向。碰撞时，物体之间互相交换动量，但只要没有外力，它们的**总动量**就不变。这就是[[impulserhaltung]]。而动能只有在[[elastischer_stoss]]中才守恒。',
    en: 'The [[impuls]] **p = m · v** is mass times velocity – and it has a direction. In a collision the bodies exchange momentum, but their **total momentum** does not change as long as no external forces act. This is the [[impulserhaltung]]. The kinetic energy, on the other hand, is conserved only in an [[elastischer_stoss]].'
  },
  seen: {
    de: `Auf der Luftkissenbahn schwebten zwei Gleiter fast reibungsfrei. Gleiter 1 startete mit v₁ = 0,40 m/s auf Gleiter 2, der ruhte. Jede Fahne (b = 5 cm) verdunkelt eine Lichtschranke: Gleiter 1 braucht dafür Δt = 0,05 m / 0,40 m/s = 0,125 s (nachgerechnet; die Anzeige „Lichtschranken“ zeigt dir 0,125 s). Aus der Dunkelzeit rechnet das Gerät v = b / Δt.

Du hast vier Stöße gemessen. So sieht deine Tabelle aus:

<table><tr><th>Stoß</th><th>m₁ / m₂</th><th>v₁′</th><th>v₂′</th><th>p vorher</th><th>p nachher</th><th>E<sub>kin</sub> vorher → nachher</th></tr><tr><td>elastisch</td><td>200 g / 200 g</td><td>0</td><td>+0,40 m/s</td><td>0,080 kg·m/s</td><td>0,080 kg·m/s</td><td>16 mJ → 16 mJ</td></tr><tr><td>elastisch</td><td>400 g / 200 g</td><td>+0,13 m/s</td><td>+0,53 m/s</td><td>0,160 kg·m/s</td><td>0,160 kg·m/s</td><td>32 mJ → 31,8 mJ</td></tr><tr><td>elastisch</td><td>200 g / 400 g</td><td>−0,13 m/s</td><td>+0,27 m/s</td><td>0,080 kg·m/s</td><td>0,080 kg·m/s</td><td>16 mJ → 15,9 mJ</td></tr><tr><td>unelastisch</td><td>200 g / 200 g</td><td>+0,20 m/s</td><td>+0,20 m/s</td><td>0,080 kg·m/s</td><td>0,080 kg·m/s</td><td>16 mJ → 8 mJ</td></tr></table>

Die Geschwindigkeiten sehen bei jedem Stoß anders aus, der Impuls in den beiden p-Spalten aber ist immer gleich. Beim elastischen Stoß bleibt auch die Bewegungsenergie gleich; beim unelastischen Stoß (Nadel und Knete) sinkt sie auf die Hälfte.

Zur Genauigkeit: Die Tabelle des Labors zeigt drei Nachkommastellen (z. B. +0,532 m/s und −0,133 m/s); oben sind die Geschwindigkeiten auf 0,01 m/s gerundet. Weil die Lichtschranken die Dunkelzeit nur auf 1 ms genau speichern, zeigt das Labor bei den ungleichen Massen E<sub>kin</sub>′ = 31,8 mJ und 15,9 mJ statt der exakten 32 mJ und 16 mJ. Das ist Messrundung, kein echter Verlust.`,
    zh: `在气垫导轨上，两个滑块几乎没有摩擦地浮着。滑块 1 以 v₁ = 0.40 m/s 射向静止的滑块 2。每个挡光片（b = 5 cm）会遮住光电门：滑块 1 为此需要 Δt = 0.05 m / 0.40 m/s = 0.125 s（这是算出来的；“光电门”读数栏显示的也是 0.125 s）。仪器根据挡光时间算出 v = b / Δt。

你测量了四次碰撞，你的表格是这样的：

<table><tr><th>碰撞</th><th>m₁ / m₂</th><th>v₁′</th><th>v₂′</th><th>碰前 p</th><th>碰后 p</th><th>E<sub>kin</sub> 碰前 → 碰后</th></tr><tr><td>弹性</td><td>200 g / 200 g</td><td>0</td><td>+0.40 m/s</td><td>0.080 kg·m/s</td><td>0.080 kg·m/s</td><td>16 mJ → 16 mJ</td></tr><tr><td>弹性</td><td>400 g / 200 g</td><td>+0.13 m/s</td><td>+0.53 m/s</td><td>0.160 kg·m/s</td><td>0.160 kg·m/s</td><td>32 mJ → 31.8 mJ</td></tr><tr><td>弹性</td><td>200 g / 400 g</td><td>−0.13 m/s</td><td>+0.27 m/s</td><td>0.080 kg·m/s</td><td>0.080 kg·m/s</td><td>16 mJ → 15.9 mJ</td></tr><tr><td>非弹性</td><td>200 g / 200 g</td><td>+0.20 m/s</td><td>+0.20 m/s</td><td>0.080 kg·m/s</td><td>0.080 kg·m/s</td><td>16 mJ → 8 mJ</td></tr></table>

每次碰撞中速度都不一样，但两个 p 列的动量总是相等。弹性碰撞中动能也不变；非弹性碰撞（针和橡皮泥）中动能减为一半。

关于精确度：实验室的表格显示三位小数（如 +0.532 m/s 和 −0.133 m/s）；上面的速度已四舍五入到 0.01 m/s。光电门只能把挡光时间记录到 1 ms，所以质量不等时，实验室显示 E<sub>kin</sub>′ = 31.8 mJ 和 15.9 mJ，而不是精确的 32 mJ 和 16 mJ。这是测量舍入，不是真正的损失。`,
    en: `On the air track two gliders floated almost without friction. Glider 1 started towards the resting glider 2 with v₁ = 0.40 m/s. Each flag (b = 5 cm) darkens a light gate: glider 1 needs Δt = 0.05 m / 0.40 m/s = 0.125 s for that (calculated here; the "Gates" readout shows 0.125 s too). From the dark time the device calculates v = b / Δt.

You measured four collisions. Your table looks like this:

<table><tr><th>collision</th><th>m₁ / m₂</th><th>v₁′</th><th>v₂′</th><th>p before</th><th>p after</th><th>E<sub>kin</sub> before → after</th></tr><tr><td>elastic</td><td>200 g / 200 g</td><td>0</td><td>+0.40 m/s</td><td>0.080 kg·m/s</td><td>0.080 kg·m/s</td><td>16 mJ → 16 mJ</td></tr><tr><td>elastic</td><td>400 g / 200 g</td><td>+0.13 m/s</td><td>+0.53 m/s</td><td>0.160 kg·m/s</td><td>0.160 kg·m/s</td><td>32 mJ → 31.8 mJ</td></tr><tr><td>elastic</td><td>200 g / 400 g</td><td>−0.13 m/s</td><td>+0.27 m/s</td><td>0.080 kg·m/s</td><td>0.080 kg·m/s</td><td>16 mJ → 15.9 mJ</td></tr><tr><td>inelastic</td><td>200 g / 200 g</td><td>+0.20 m/s</td><td>+0.20 m/s</td><td>0.080 kg·m/s</td><td>0.080 kg·m/s</td><td>16 mJ → 8 mJ</td></tr></table>

The velocities look different in every collision, but the momentum in the two p columns is always equal. In the elastic collisions the kinetic energy stays the same too; in the inelastic one (needle and clay) it drops to half.

A word on accuracy: the lab's table shows three decimals (e.g. +0.532 m/s and −0.133 m/s); above, the velocities are rounded to 0.01 m/s. Because the light gates store the dark time only to 1 ms, the lab shows E<sub>kin</sub>′ = 31.8 mJ and 15.9 mJ for the unequal masses instead of the exact 32 mJ and 16 mJ. That is rounding of the measurement, not a real loss.`
  },
  why: {
    de: `Warum bleibt der Impuls erhalten? Wegen des dritten newtonschen Gesetzes. Während des Stoßes drückt Gleiter 1 mit der Kraft F auf Gleiter 2, und Gleiter 2 mit der Kraft −F auf Gleiter 1: gleich stark, entgegengesetzt, und beide genau gleich lange (Stoßdauer Δt, nicht die Dunkelzeit der Lichtschranke). Die Impulsänderung eines Körpers ist Kraft mal Zeit: Δp = F · Δt. Gleiter 2 gewinnt also +F · Δt, Gleiter 1 verliert genau so viel. Die Summe ändert sich nicht. Die Luftkissenbahn macht die äußeren Kräfte (Reibung) klein, und Gewicht und Luftpolster heben sich auf; darum stimmt die Rechnung so gut.

Die **Energie** verhält sich anders. Beim elastischen Stoß werden die Federbügel zusammengedrückt und geben die Energie wieder ab; die Bewegungsenergie bleibt erhalten. Bei Nadel und Knete wird Material verformt, die Energie geht in [[innere_energie]] über, die Körper werden minimal wärmer. Der Impuls bleibt trotzdem erhalten: Die beiden Kräfte heben sich in der Summe immer auf, egal wie stark sich das Material dabei verformt.

Warum geht die Hälfte verloren? Beim unelastischen Stoß ist v′ = m₁ / (m₁ + m₂) · v₁. Mit gleichen Massen ist das die halbe Geschwindigkeit, also nur ein **Viertel** der Bewegungsenergie je Kilogramm, aber die Masse hat sich verdoppelt: E′ = ½ · 2m · (v/2)² = ½ · ½ · m · v². Es bleibt die Hälfte.

Merke: **Impuls** bleibt bei jedem Stoß ohne äußere Kräfte erhalten, **Bewegungsenergie** nur beim elastischen. Das Vorzeichen ist wichtig: Gleiter 1 hat bei 200 g gegen 400 g nach dem Stoß −0,13 m/s, er fährt zurück, und sein Impuls zählt negativ.`,
    zh: `动量为什么守恒？因为牛顿第三定律。碰撞时，滑块 1 以力 F 推滑块 2，滑块 2 以力 −F 推滑块 1：大小相等、方向相反，而且作用时间完全相同（碰撞时间 Δt，不是光电门的挡光时间）。一个物体动量的变化等于力乘以时间：Δp = F · Δt。所以滑块 2 得到 +F · Δt，滑块 1 恰好失去这么多。总和不变。气垫导轨把外力（摩擦）减到很小，重力与气垫的托力互相抵消，所以计算与测量吻合得这么好。

**能量**的情形不同。弹性碰撞时，弹簧圈被压缩后又把能量放出来，动能守恒。针和橡皮泥则使材料发生形变，能量转化为[[innere_energie]]，物体稍微变热。动量却照样守恒：两个力的总效果始终相互抵消，不管材料变形多厉害。

为什么正好少了一半？非弹性碰撞中 v′ = m₁ / (m₁ + m₂) · v₁。质量相等时速度减半，每千克的动能因此只有四分之一，但质量变成了两倍：E′ = ½ · 2m · (v/2)² = ½ · ½ · m · v²。剩下一半。

记住：没有外力时，**动量**在任何碰撞中都守恒；**动能**只在弹性碰撞中守恒。正负号很重要：200 g 撞 400 g 时，滑块 1 碰后是 −0.13 m/s，它向后退，它的动量为负。`,
    en: `Why is momentum conserved? Because of Newton's third law. During the collision glider 1 pushes glider 2 with the force F, and glider 2 pushes glider 1 with −F: equally strong, opposite, and for exactly the same time (collision time Δt, not the dark time of the light gate). The change of momentum of a body is force times time: Δp = F · Δt. So glider 2 gains +F · Δt and glider 1 loses exactly as much. The sum does not change. The air track keeps external forces (friction) small, and weight and air cushion cancel – that is why the calculation fits so well.

**Energy** behaves differently. In the elastic collision the spring bumpers are compressed and give the energy back; the kinetic energy is conserved. With needle and clay material is deformed, the energy becomes [[innere_energie]], and the bodies get slightly warmer. Momentum is still conserved: the two forces always cancel in the sum, however strongly the material is deformed.

Why exactly half? In the inelastic collision v′ = m₁ / (m₁ + m₂) · v₁. With equal masses this is half the velocity, so only a quarter of the kinetic energy per kilogram – but the mass has doubled: E′ = ½ · 2m · (v/2)² = ½ · ½ · m · v². Half remains.

Remember: **momentum** is conserved in every collision without external forces, **kinetic energy** only in the elastic one. The sign matters: with 200 g against 400 g glider 1 has −0.13 m/s afterwards, it moves backwards, and its momentum counts as negative.`
  },
  formula: {
    intro: {
      de: 'Aus der Impulserhaltung bekommst du beide Geschwindigkeiten nach dem Stoß, wenn du die Massen und v₁ kennst und m₂ vorher ruht (v₂ = 0).',
      zh: '知道两个质量和 v₁，并且 m₂ 开始时静止（v₂ = 0），就能由动量守恒求出碰后的两个速度。',
      en: 'From conservation of momentum you get both velocities after the collision if you know the masses and v₁ and m₂ is at rest at first (v₂ = 0).'
    },
    eq: 'm₁ · v₁ + m₂ · v₂ = m₁ · v₁′ + m₂ · v₂′',
    read: {
      de: 'Gesamtimpuls vorher gleich Gesamtimpuls nachher. Alle Geschwindigkeiten mit Vorzeichen: nach rechts positiv, nach links negativ.',
      zh: '碰前总动量等于碰后总动量。所有速度都带正负号：向右为正，向左为负。',
      en: 'total momentum before equals total momentum after. All velocities with sign: to the right positive, to the left negative.'
    },
    symbols: [
      ['p', { de: 'Impuls in kg·m/s: p = m · v', zh: '动量，单位 kg·m/s：p = m · v', en: 'momentum in kg·m/s: p = m · v' }],
      ['m₁, m₂', { de: 'Massen der beiden Körper in kg', zh: '两个物体的质量，单位 kg', en: 'masses of the two bodies in kg' }],
      ['v₁, v₂', { de: 'Geschwindigkeiten vor dem Stoß in m/s (mit Vorzeichen)', zh: '碰前的速度，单位 m/s（带正负号）', en: 'velocities before the collision in m/s (with sign)' }],
      ['v₁′, v₂′', { de: 'Geschwindigkeiten nach dem Stoß in m/s (mit Vorzeichen)', zh: '碰后的速度，单位 m/s（带正负号）', en: 'velocities after the collision in m/s (with sign)' }]
    ],
    example: {
      de: `**Elastisch, 400 g gegen 200 g, v₂ = 0, v₁ = 0,40 m/s.** Impulssatz und Energiesatz zusammen liefern (Herleitung unten):

v₁′ = (m₁ − m₂) / (m₁ + m₂) · v₁ = 0,2 / 0,6 · 0,40 m/s = **0,13 m/s**

v₂′ = 2 m₁ / (m₁ + m₂) · v₁ = 0,8 / 0,6 · 0,40 m/s = **0,53 m/s**

Probe Impuls: 0,4 kg · 0,133 m/s + 0,2 kg · 0,533 m/s = 0,053 kg·m/s + 0,107 kg·m/s = **0,160 kg·m/s**, genau wie vorher (0,4 kg · 0,40 m/s).

**Unelastisch, 200 g + 200 g:** 0,2 kg · 0,40 m/s = 0,4 kg · v′, also v′ = **0,20 m/s**. Bewegungsenergie: ½ · 0,2 kg · (0,40 m/s)² = 16 mJ vorher, ½ · 0,4 kg · (0,20 m/s)² = 8 mJ nachher.`,
      zh: `**弹性碰撞，400 g 撞 200 g，v₂ = 0，v₁ = 0.40 m/s。** 联立动量守恒和动能守恒，得到（推导见下）：

v₁′ = (m₁ − m₂) / (m₁ + m₂) · v₁ = 0.2 / 0.6 · 0.40 m/s = **0.13 m/s**

v₂′ = 2 m₁ / (m₁ + m₂) · v₁ = 0.8 / 0.6 · 0.40 m/s = **0.53 m/s**

动量检验：0.4 kg · 0.133 m/s + 0.2 kg · 0.533 m/s = 0.053 kg·m/s + 0.107 kg·m/s = **0.160 kg·m/s**，和碰前（0.4 kg · 0.40 m/s）一样。

**非弹性碰撞，200 g + 200 g：** 0.2 kg · 0.40 m/s = 0.4 kg · v′，所以 v′ = **0.20 m/s**。动能：碰前 ½ · 0.2 kg · (0.40 m/s)² = 16 mJ，碰后 ½ · 0.4 kg · (0.20 m/s)² = 8 mJ。`,
      en: `**Elastic, 400 g against 200 g, v₂ = 0, v₁ = 0.40 m/s.** Conservation of momentum and of energy together give (derivation below):

v₁′ = (m₁ − m₂) / (m₁ + m₂) · v₁ = 0.2 / 0.6 · 0.40 m/s = **0.13 m/s**

v₂′ = 2 m₁ / (m₁ + m₂) · v₁ = 0.8 / 0.6 · 0.40 m/s = **0.53 m/s**

Momentum check: 0.4 kg · 0.133 m/s + 0.2 kg · 0.533 m/s = 0.053 kg·m/s + 0.107 kg·m/s = **0.160 kg·m/s**, the same as before (0.4 kg · 0.40 m/s).

**Inelastic, 200 g + 200 g:** 0.2 kg · 0.40 m/s = 0.4 kg · v′, so v′ = **0.20 m/s**. Kinetic energy: ½ · 0.2 kg · (0.40 m/s)² = 16 mJ before, ½ · 0.4 kg · (0.20 m/s)² = 8 mJ after.`
    },
    deeper: {
      de: 'Herleitung für v₂ = 0: Impuls m₁v₁ = m₁v₁′ + m₂v₂′, Energie m₁v₁² = m₁v₁′² + m₂v₂′². Aus dem Impulssatz m₁(v₁ − v₁′) = m₂v₂′, aus dem Energiesatz m₁(v₁ − v₁′)(v₁ + v₁′) = m₂v₂′². Teilen ergibt v₁ + v₁′ = v₂′ – die Relativgeschwindigkeit kehrt sich um. Einsetzen in den Impulssatz gibt v₁′ = (m₁ − m₂)/(m₁ + m₂) · v₁ und v₂′ = 2m₁/(m₁ + m₂) · v₁ (für v₁′ ≠ v₁).',
      zh: 'v₂ = 0 时的推导：动量 m₁v₁ = m₁v₁′ + m₂v₂′，能量 m₁v₁² = m₁v₁′² + m₂v₂′²。由动量得 m₁(v₁ − v₁′) = m₂v₂′，由能量得 m₁(v₁ − v₁′)(v₁ + v₁′) = m₂v₂′²。两式相除得 v₁ + v₁′ = v₂′——相对速度反向。代回动量式得 v₁′ = (m₁ − m₂)/(m₁ + m₂) · v₁ 和 v₂′ = 2m₁/(m₁ + m₂) · v₁（v₁′ ≠ v₁）。',
      en: 'Derivation for v₂ = 0: momentum m₁v₁ = m₁v₁′ + m₂v₂′, energy m₁v₁² = m₁v₁′² + m₂v₂′². From momentum m₁(v₁ − v₁′) = m₂v₂′, from energy m₁(v₁ − v₁′)(v₁ + v₁′) = m₂v₂′². Dividing gives v₁ + v₁′ = v₂′ – the relative velocity reverses. Putting this into the momentum equation gives v₁′ = (m₁ − m₂)/(m₁ + m₂) · v₁ and v₂′ = 2m₁/(m₁ + m₂) · v₁ (for v₁′ ≠ v₁).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim unelastischen Stoß geht Impuls verloren.“', zh: '“非弹性碰撞中动量会损失。”', en: '"In an inelastic collision momentum is lost."' },
      fix: {
        de: 'Nein. Der Impuls bleibt bei jedem Stoß erhalten, solange keine äußeren Kräfte wirken (0,080 kg·m/s vorher und nachher). Was „verloren“ geht, ist nur Bewegungsenergie: Sie wird zu innerer Energie.',
        zh: '不对。只要没有外力，任何碰撞中动量都守恒（碰前碰后都是 0.080 kg·m/s）。“损失”的只是动能：它转化成了内能。',
        en: 'No. Momentum is conserved in every collision as long as no external forces act (0.080 kg·m/s before and after). What is "lost" is only kinetic energy: it becomes internal energy.'
      }
    },
    {
      claim: { de: '„Der schwere Gleiter drückt stärker auf den leichten als der leichte auf den schweren.“', zh: '“重滑块推轻滑块的力比轻滑块推重滑块的力大。”', en: '"The heavy glider pushes the light one harder than the light one pushes the heavy one."' },
      fix: {
        de: 'Beide Kräfte sind nach dem dritten newtonschen Gesetz in jedem Moment gleich groß. Beide Gleiter ändern ihren Impuls um denselben Betrag (+0,107 kg·m/s und −0,107 kg·m/s). Der leichte ändert nur seine Geschwindigkeit stärker (+0,53 m/s statt −0,27 m/s beim schweren), weil seine Masse kleiner ist.',
        zh: '根据牛顿第三定律，这两个力在每一时刻都一样大。两个滑块的动量变化大小相同（+0.107 kg·m/s 和 −0.107 kg·m/s）。轻滑块的速度变化更大（+0.53 m/s，重滑块是 −0.27 m/s），只是因为它的质量更小。',
        en: 'By Newton\'s third law both forces are equal at every moment. Both gliders change their momentum by the same amount (+0.107 kg·m/s and −0.107 kg·m/s). The light glider just changes its velocity more (+0.53 m/s against −0.27 m/s for the heavy one), because its mass is smaller.'
      }
    },
    {
      claim: { de: '„Impuls und Bewegungsenergie sind dasselbe, nur mit anderer Einheit.“', zh: '“动量和动能是一回事，只是单位不同。”', en: '"Momentum and kinetic energy are the same thing with a different unit."' },
      fix: {
        de: 'Der Impuls p = m · v hat eine Richtung und kann negativ sein. Die Bewegungsenergie ½ m v² ist nie negativ und hat keine Richtung. Zwei gleich schwere Körper mit +1 m/s und −1 m/s haben zusammen den Impuls 0, aber viel Bewegungsenergie.',
        zh: '动量 p = m · v 有方向，可以为负。动能 ½ m v² 永远不为负，也没有方向。两个质量相同、速度分别为 +1 m/s 和 −1 m/s 的物体，总动量为 0，但动能不小。',
        en: 'Momentum p = m · v has a direction and can be negative. Kinetic energy ½ m v² is never negative and has no direction. Two bodies of equal mass with +1 m/s and −1 m/s have a total momentum of 0 but a lot of kinetic energy.'
      }
    },
    {
      claim: { de: '„Eine Rakete braucht Luft, gegen die sie sich abstößt.“', zh: '“火箭需要空气来“蹬”。”', en: '"A rocket needs air to push against."' },
      fix: {
        de: 'Nein. Rakete und ausgestoßenes Gas tauschen untereinander Impuls aus. Das Gas fliegt nach hinten, die Rakete bekommt den entgegengesetzt gleichen Impuls nach vorn – im Vakuum genauso wie in der Luft.',
        zh: '不对。火箭和喷出的燃气之间互相交换动量。燃气向后飞，火箭获得大小相等、方向相反的动量，在真空中和在空气中一样。',
        en: 'No. Rocket and ejected gas exchange momentum with each other. The gas flies backwards, the rocket gets the opposite, equal momentum forwards – in vacuum just as in air.'
      }
    }
  ],
  life: {
    de: `**Knautschzone und Airbag:** Ein Auto, das gegen ein festes Hindernis fährt, verliert seinen ganzen Impuls. Dafür gilt F · Δt = Δp. Bei gleichem Δp und längerer Bremszeit Δt ist die mittlere Kraft kleiner: Die Knautschzone verformt sich und dehnt den Stoß in die Länge; der Airbag verteilt die Bremsung des Oberkörpers auf eine längere Zeit.

**Billard und Kugelstoßpendel:** Ein Billardstoß mit zwei fast gleich schweren Kugeln zeigt sehr gut, was du am Anfang gesehen hast: Die stoßende Kugel bleibt (beim zentralen Stoß) fast stehen, die ruhende läuft los. Beim Newton-Pendel mit Stahlkugeln geht das gleiche Spiel über mehrere Kugeln weiter.

**Raumfahrt:** Raketen und Triebwerke von Satelliten arbeiten mit dem Rückstoß. Die Kraft, die Planeten, Monde und Satelliten auf ihren Bahnen hält, behandelt die nächste Lektion: „[[gravitation|Gravitation]]“.`,
    zh: `**溃缩区和安全气囊：** 汽车撞上坚固的障碍物，会失去全部动量。此时有 F · Δt = Δp。Δp 相同，刹停时间 Δt 越长，平均力就越小：溃缩区变形，把碰撞的过程拉长；安全气囊则使上身的减速分摊到更长的时间里。

**台球和牛顿摆：** 两个质量几乎相同的台球正碰，正好展示了你在开头看到的现象：撞击的球（正碰时）几乎停下，静止的球开始运动。用钢球做的牛顿摆则把这种过程一个一个往后传。

**航天：** 火箭和卫星的发动机靠反冲工作。让行星、卫星和人造卫星沿轨道运动的那种力，将在下一课讲：《[[gravitation|万有引力]]》。`,
    en: `**Crumple zone and airbag:** a car that drives into a solid obstacle loses all its momentum. Here F · Δt = Δp. For the same Δp and a longer braking time Δt the mean force is smaller: the crumple zone deforms and stretches the collision in time; the airbag spreads the deceleration of the upper body over a longer time.

**Billiards and Newton's cradle:** a billiard shot between two balls of nearly equal mass shows very well what you saw at the start: in a head-on shot the moving ball almost stops and the resting ball sets off. In a Newton's cradle with steel balls the same game continues from ball to ball.

**Space travel:** rockets and satellite thrusters work by recoil. The force that holds planets, moons and satellites on their orbits is the topic of the next lesson: "[[gravitation|Gravitation]]".`
  },
  quiz: [
    {
      q: { de: 'Ein Wagen (3 kg, 2 m/s) stößt auf einen ruhenden Wagen (1 kg). Beide bleiben aneinander hängen, Reibung ist vernachlässigbar. Wie schnell sind sie danach?', zh: '一辆小车（3 kg，2 m/s）撞上一辆静止的小车（1 kg），两车粘在一起，摩擦可以忽略。碰后它们的速度是多少？', en: 'A cart (3 kg, 2 m/s) hits a resting cart (1 kg). They stick together, friction is negligible. How fast are they afterwards?' },
      options: [
        { de: '1,5 m/s', zh: '1.5 m/s', en: '1.5 m/s' },
        { de: '0,5 m/s', zh: '0.5 m/s', en: '0.5 m/s' },
        { de: '2 m/s', zh: '2 m/s', en: '2 m/s' },
        { de: '1 m/s', zh: '1 m/s', en: '1 m/s' }
      ],
      answer: 0,
      explain: { de: 'Impuls vorher: 3 kg · 2 m/s = 6 kg·m/s. Nachher bewegen sich 4 kg gemeinsam: v′ = 6 kg·m/s / 4 kg = 1,5 m/s. Die Bewegungsenergie sinkt dabei von 6 J auf 4,5 J.', zh: '碰前动量：3 kg · 2 m/s = 6 kg·m/s。碰后 4 kg 一起运动：v′ = 6 kg·m/s / 4 kg = 1.5 m/s。动能由 6 J 降为 4.5 J。', en: 'Momentum before: 3 kg · 2 m/s = 6 kg·m/s. Afterwards 4 kg move together: v′ = 6 kg·m/s / 4 kg = 1.5 m/s. The kinetic energy drops from 6 J to 4.5 J.' }
    },
    {
      q: { de: 'Zwei gleich schwere, reibungsfreie Gleiter stoßen zentral und elastisch zusammen; Gleiter 2 ruht, Gleiter 1 hat 0,60 m/s. Was gilt danach?', zh: '两个质量相同、无摩擦的滑块发生正碰且为弹性碰撞；滑块 2 静止，滑块 1 的速度为 0.60 m/s。碰后的情形是？', en: 'Two gliders of equal mass, without friction, collide head-on and elastically; glider 2 is at rest, glider 1 has 0.60 m/s. What holds afterwards?' },
      options: [
        { de: 'Gleiter 1 steht, Gleiter 2 hat 0,60 m/s.', zh: '滑块 1 静止，滑块 2 为 0.60 m/s。', en: 'Glider 1 is at rest, glider 2 has 0.60 m/s.' },
        { de: 'Beide haben 0,30 m/s.', zh: '两个都是 0.30 m/s。', en: 'Both have 0.30 m/s.' },
        { de: 'Gleiter 1 hat −0,60 m/s, Gleiter 2 steht.', zh: '滑块 1 为 −0.60 m/s，滑块 2 静止。', en: 'Glider 1 has −0.60 m/s, glider 2 is at rest.' }
      ],
      answer: 0,
      explain: { de: 'Bei gleichen Massen werden die Geschwindigkeiten ausgetauscht: v₁′ = 0, v₂′ = 0,60 m/s. Impuls und Bewegungsenergie bleiben erhalten. Bei 0,30 m/s beider wäre die Energie nur halb so groß (unelastisch); bei −0,60 m/s und 0 wäre der Impuls nicht erhalten.', zh: '质量相同时速度互换：v₁′ = 0，v₂′ = 0.60 m/s。动量和动能都守恒。两个都是 0.30 m/s 时，动能只有一半（非弹性）；−0.60 m/s 和 0 时，动量不守恒。', en: 'With equal masses the velocities are exchanged: v₁′ = 0, v₂′ = 0.60 m/s. Momentum and kinetic energy are conserved. With both at 0.30 m/s the energy would be only half (inelastic); with −0.60 m/s and 0 momentum would not be conserved.' }
    },
    {
      q: { de: 'Dasselbe Auto fährt mit derselben Geschwindigkeit gegen eine Wand und kommt völlig zum Stillstand. Einmal ist die Bremszeit 0,05 s, einmal 0,15 s. Wie vergleichen sich die mittleren Kräfte?', zh: '同一辆车以相同速度撞向墙壁并完全停下。一次停下用时 0.05 s，另一次 0.15 s。两次平均力如何比较？', en: 'The same car hits a wall at the same speed and comes to a complete stop. Once the stopping time is 0.05 s, once 0.15 s. How do the mean forces compare?' },
      options: [
        { de: 'Bei 0,15 s ist die Kraft nur ein Drittel so groß.', zh: '0.15 s 时的力只有三分之一。', en: 'At 0.15 s the force is only one third as large.' },
        { de: 'Bei 0,15 s ist die Kraft dreimal so groß.', zh: '0.15 s 时的力是三倍。', en: 'At 0.15 s the force is three times as large.' },
        { de: 'Die Kräfte sind gleich, weil der Impuls gleich ist.', zh: '两次力相同，因为动量相同。', en: 'The forces are equal because the momentum is equal.' }
      ],
      answer: 0,
      explain: { de: 'Der Impulsverlust Δp ist beide Male gleich. Aus F = Δp / Δt folgt: dreifache Zeit, ein Drittel der mittleren Kraft. Gleich ist der Impuls, nicht die Kraft.', zh: '两次的动量变化 Δp 相同。由 F = Δp / Δt：时间是三倍，平均力就是三分之一。相同的是动量变化，不是力。', en: 'The loss of momentum Δp is the same both times. From F = Δp / Δt: three times the time, one third of the mean force. The momentum change is equal, not the force.' }
    }
  ],
  ledger: [
    { v: 0.125, calc: () => 0.05 / 0.40, note: 'dark time of glider 1 at 0.40 m/s, flag 5 cm, in s' },
    { v: 0.080, calc: () => 0.2 * 0.40, note: 'p of 200 g at 0.40 m/s in kg·m/s' },
    { v: 0.160, calc: () => 0.4 * 0.40, note: 'p of 400 g at 0.40 m/s' },
    { v: 16, calc: () => 500 * 0.2 * 0.40 ** 2, note: 'Ekin of 200 g at 0.40 m/s in mJ' },
    { v: 32, calc: () => 500 * 0.4 * 0.40 ** 2, note: 'Ekin of 400 g at 0.40 m/s in mJ' },
    { v: 0.13, calc: () => (400 - 200) / (400 + 200) * 0.40, approx: true, note: 'v1p for 400 g vs 200 g' },
    { v: 0.53, calc: () => 2 * 400 / (400 + 200) * 0.40, approx: true, note: 'v2p for 400 g vs 200 g' },
    { v: 0.27, calc: () => 2 * 200 / (200 + 400) * 0.40, approx: true, note: 'v2p for 200 g vs 400 g' },
    { v: 0.20, calc: () => 0.2 * 0.40 / 0.4, note: 'v after inelastic 200+200' },
    { v: 8, calc: () => 500 * 0.4 * 0.20 ** 2, note: 'Ekin after inelastic in mJ' },
    { v: 0.2, calc: () => 0.4 - 0.2, note: 'm1 - m2 in kg' },
    { v: 0.6, calc: () => 0.4 + 0.2, note: 'm1 + m2 in kg' },
    { v: 0.8, calc: () => 2 * 0.4, note: '2 m1 in kg' },
    { v: 0.4, calc: () => 0.2 + 0.2, note: 'm1 + m2 inelastic in kg' },
    { v: 0.053, calc: () => 0.4 * 0.1333, approx: true, note: 'p1 after' },
    { v: 0.107, calc: () => 0.2 * 0.5333, approx: true, note: 'p2 after' },
    { v: 0.133, calc: () => 0.2 / 0.6 * 0.40, approx: true, note: 'v1p unrounded' },
    { v: 0.533, calc: () => 0.8 / 0.6 * 0.40, approx: true, note: 'v2p unrounded' },
    { v: 31.8, calc: () => { const d = x => Math.round(5 / Math.abs(x) * 1000) / 1000, m = x => 5 / d(x) / 100; return 500 * (0.4 * m(40 / 3) ** 2 + 0.2 * m(160 / 3) ** 2); }, approx: true, note: 'lab Ekin after, 400 g vs 200 g, dark times rounded to 1 ms, in mJ' },
    { v: 15.9, calc: () => { const d = x => Math.round(5 / Math.abs(x) * 1000) / 1000, m = x => 5 / d(x) / 100; return 500 * (0.2 * m(40 / 3) ** 2 + 0.4 * m(80 / 3) ** 2); }, approx: true, note: 'lab Ekin after, 200 g vs 400 g, in mJ' },
    { v: 0.532, calc: () => 5 / 0.094 / 100, approx: true, note: 'lab v2p 400 vs 200 from dark time 0.094 s' },
    { v: 0.133, calc: () => 5 / 0.375 / 100, approx: true, note: 'lab v1p from dark time 0.375 s' },
    { v: 0.107, calc: () => 0.2 * 0.5333, approx: true, note: 'momentum change per glider in kg·m/s' },
    { v: 0.27, calc: () => 0.40 - 0.1333, approx: true, note: 'velocity change of the 400 g glider' },
    { v: 6, calc: () => 3 * 2, note: 'quiz 1 p before' },
    { v: 1.5, calc: () => 6 / 4, note: 'quiz 1 v after' },
    { v: 6, calc: () => 0.5 * 3 * 2 ** 2, note: 'quiz 1 Ekin before in J' },
    { v: 4.5, calc: () => 0.5 * 4 * 1.5 ** 2, note: 'quiz 1 Ekin after in J' }
  ]
});
