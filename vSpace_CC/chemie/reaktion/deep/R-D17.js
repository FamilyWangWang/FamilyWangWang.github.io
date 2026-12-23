/* R-D17 · Wissen: Stoßtheorie: Energie und Orientierung / 碰撞理论：能量与取向 / Collision theory: energy and orientation */
Lab.deep({
  id: 'R-D17',
  lead: {
    de: 'Nach der [[stosstheorie|Stoßtheorie]] können Teilchen nur reagieren, wenn sie zusammenstoßen. **Wirksam** ist ein Stoß aber nur, wenn er genug **Energie** mitbringt und die Teilchen dabei passend **ausgerichtet** sind.',
    zh: '根据[[stosstheorie]]，粒子只有相互碰撞才能反应。但只有当碰撞带有足够的**能量**、并且粒子的**取向**合适时，碰撞才是**有效**的。',
    en: 'According to [[stosstheorie|collision theory]], particles can only react when they collide. But a collision is **effective** only if it brings enough **energy** and the particles are suitably **oriented**.'
  },
  seen: {
    de: `In der 3D-Szene flog ein Atom C auf ein [[molekuel|Molekül]] A–B zu. Möglich ist in diesem Modell die Reaktion C + A–B → C–A + B. Zu Beginn traf C mit 60 kJ/mol genau auf das A-Ende: Die Bindung A–B löste sich, und C flog zusammen mit A davon.

Dann hast du bei 0° die **Stoßenergie** von 100 kJ/mol aus schrittweise verringert. Bei 50 kJ/mol fand die Reaktion noch statt, bei 40 kJ/mol prallte C nur ab.

Als Nächstes solltest du vorhersagen, was bei 100 kJ/mol und 90° passiert, also bei einem seitlichen Stoß auf die Mitte der Bindung. Danach hast du die **Stoßrichtung** verändert. Der Winkel wird vom A-Ende der Molekülachse aus gemessen.

<table><tr><th>Energie</th><th>Richtung</th><th>Anzeige</th></tr><tr><td>60 kJ/mol</td><td>0°</td><td>wirksamer Stoß</td></tr><tr><td>50 kJ/mol</td><td>0°</td><td>wirksamer Stoß</td></tr><tr><td>40 kJ/mol</td><td>0°</td><td>zu wenig Energie</td></tr><tr><td>100 kJ/mol</td><td>30°</td><td>wirksamer Stoß</td></tr><tr><td>100 kJ/mol</td><td>45°</td><td>falsche Orientierung</td></tr><tr><td>100 kJ/mol</td><td>90°</td><td>falsche Orientierung</td></tr></table>

Im Diagramm „Wirksamer Stoß?“ lag dein Punkt nur dann im grünen Bereich (grüner Punkt), wenn **beide** Bedingungen erfüllt waren: mindestens 50 kJ/mol und höchstens 30°. Sonst war er rot.`,
    zh: `在 3D 场景中，原子 C 飞向[[molekuel]] A–B。在这个模型里可能发生的反应是 C + A–B → C–A + B。一开始，C 以 60 kJ/mol 正好撞在 A 端：A–B 键断开，C 带着 A 一起飞走。

接着，你在 0° 下把**碰撞能量**从 100 kJ/mol 起逐步降低。50 kJ/mol 时反应仍然发生，40 kJ/mol 时 C 只是弹回。

然后你要预测 100 kJ/mol、90° 时会怎样，也就是从侧面撞向键的中间。之后你改变了**碰撞方向**。这个角度从分子轴的 A 端量起。

<table><tr><th>能量</th><th>方向</th><th>读数结果</th></tr><tr><td>60 kJ/mol</td><td>0°</td><td>有效碰撞</td></tr><tr><td>50 kJ/mol</td><td>0°</td><td>有效碰撞</td></tr><tr><td>40 kJ/mol</td><td>0°</td><td>能量不够</td></tr><tr><td>100 kJ/mol</td><td>30°</td><td>有效碰撞</td></tr><tr><td>100 kJ/mol</td><td>45°</td><td>取向不对</td></tr><tr><td>100 kJ/mol</td><td>90°</td><td>取向不对</td></tr></table>

在“有效碰撞？”图中，只有当**两个**条件都满足（至少 50 kJ/mol 且不超过 30°）时，你的点才落在绿色区域内（绿点）。否则点是红色的。`,
    en: `In the 3D scene an atom C flew towards a [[molekuel|molecule]] A–B. In this model the possible reaction is C + A–B → C–A + B. At the start C hit exactly the A end with 60 kJ/mol: the A–B bond broke, and C flew off together with A.

Then, at 0°, you lowered the **collision energy** step by step from 100 kJ/mol. At 50 kJ/mol the reaction still took place; at 40 kJ/mol C just bounced off.

Next you were to predict what happens at 100 kJ/mol and 90°, that is, in a side-on hit at the middle of the bond. After that you changed the **collision direction**. The angle is measured from the A end of the molecular axis.

<table><tr><th>Energy</th><th>Direction</th><th>Readout</th></tr><tr><td>60 kJ/mol</td><td>0°</td><td>effective collision</td></tr><tr><td>50 kJ/mol</td><td>0°</td><td>effective collision</td></tr><tr><td>40 kJ/mol</td><td>0°</td><td>too little energy</td></tr><tr><td>100 kJ/mol</td><td>30°</td><td>effective collision</td></tr><tr><td>100 kJ/mol</td><td>45°</td><td>wrong orientation</td></tr><tr><td>100 kJ/mol</td><td>90°</td><td>wrong orientation</td></tr></table>

In the diagram “Effective collision?” your point lay in the green region (green dot) only when **both** conditions were met: at least 50 kJ/mol and at most 30°. Otherwise it was red.`
  },
  why: {
    de: `**Warum braucht es Energie?** Wenn sich zwei Teilchen nähern, stoßen sich ihre Elektronenhüllen ab. Außerdem muss die alte Bindung A–B gedehnt und gelockert werden, bevor die neue Bindung C–A genug Energie zurückliefert. Dazwischen liegt ein energiereicher, sehr kurzlebiger **Übergangszustand** C···A···B. Er ist wie die Passhöhe zwischen zwei Tälern. Die Höhe dieses Berges heißt [[aktivierungsenergie|Aktivierungsenergie]] Eₐ. Die Energie dafür stammt aus der Bewegung der stoßenden Teilchen. Reicht sie nicht, rollt das System gewissermaßen den Hang wieder zurück: Die Teilchen prallen ab.

**Warum braucht es die richtige Orientierung?** Die neue Bindung soll zwischen C und A entstehen. Dazu muss C an das A-Ende herankommen. Trifft C seitlich oder das B-Ende, hilft auch viel Energie nicht. Ein Vergleich: Ein Schlüssel öffnet das Schloss nicht dadurch, dass du ihn mit Schwung quer dagegen schlägst. Er muss richtig herum ins Schloss.

**Modell und Wirklichkeit:** Im Modell gibt es scharfe Grenzen bei 50 kJ/mol und 30°. In Wirklichkeit ist der Übergang fließend, und die nötige Energie hängt auch vom Winkel ab. Außerdem zählt vor allem die Bewegung der Teilchen aufeinander zu, nicht ihre Geschwindigkeit aneinander vorbei.

**Was bestimmt die [[reaktionsgeschwindigkeit|Reaktionsgeschwindigkeit]]?** Es kommt darauf an, wie viele **wirksame** Stöße pro Sekunde in einem bestimmten Volumen stattfinden. Eine höhere [[konzentration|Konzentration]] bringt mehr Stöße. Eine höhere Temperatur macht die Teilchen schneller: Die Zahl der Stöße steigt nur wenig, der Anteil mit genug Energie aber stark. Ein [[katalysator|Katalysator]] eröffnet einen anderen Reaktionsweg mit kleinerem Eₐ und wird dabei nicht verbraucht.`,
    zh: `**为什么需要能量？** 两个粒子靠近时，它们的电子云相互排斥。此外，旧的 A–B 键必须先被拉长、松开，新的 C–A 键才能返还足够的能量。两者之间是一个能量很高、寿命极短的**过渡态** C···A···B。它就像两个山谷之间的山口。这座山的高度叫做[[aktivierungsenergie]] Eₐ。翻山所需的能量来自相撞粒子的运动。能量不够时，体系就好像顺着山坡又滚了回去：粒子弹开。

**为什么需要正确的取向？** 新键要在 C 和 A 之间形成，所以 C 必须靠近 A 端。如果 C 撞在侧面或 B 端，能量再多也没有用。打个比方：拿钥匙横着使劲砸锁，锁是打不开的；钥匙必须朝正确的方向插进去。

**模型与现实：** 模型中 50 kJ/mol 和 30° 是清晰的界线。现实中过渡是渐变的，所需能量也与角度有关。此外，主要起作用的是粒子彼此迎面靠近的运动，而不是相互擦过的速度。

**什么决定[[reaktionsgeschwindigkeit]]？** 关键是一定体积内每秒发生多少次**有效**碰撞。提高[[konzentration]]使碰撞次数增多。提高温度使粒子运动更快：碰撞次数只增加一点，能量足够的比例却增加很多。[[katalysator]]开辟一条 Eₐ 更小的另一条反应途径，本身不被消耗。`,
    en: `**Why is energy needed?** As two particles approach, their electron shells repel each other. Also, the old A–B bond has to be stretched and loosened before the new C–A bond gives enough energy back. In between lies an energy-rich, very short-lived **transition state** C···A···B. It is like the top of a mountain pass between two valleys. The height of this hill is called the [[aktivierungsenergie|activation energy]] Eₐ. The energy for it comes from the motion of the colliding particles. If it is not enough, the system rolls back down the slope, so to speak: the particles bounce apart.

**Why is the right orientation needed?** The new bond is to form between C and A. So C must get to the A end. If C hits from the side or hits the B end, even a lot of energy does not help. A comparison: a key does not open a lock if you slam it sideways against it. It has to go into the lock the right way round.

**Model and reality:** the model has sharp limits at 50 kJ/mol and 30°. In reality the change is gradual, and the energy needed also depends on the angle. Also, what counts is mainly the motion of the particles towards each other, not their speed past each other.

**What determines the [[reaktionsgeschwindigkeit|rate of reaction]]?** It depends on how many **effective** collisions happen per second in a given volume. A higher [[konzentration|concentration]] gives more collisions. A higher temperature makes the particles faster: the number of collisions rises only a little, but the share with enough energy rises strongly. A [[katalysator|catalyst]] opens a different reaction route with a smaller Eₐ and is not used up.`
  },
  formula: {
    intro: {
      de: 'Die beiden Bedingungen lassen sich als zwei Faktoren schreiben. Aus allen Stößen bleibt nur der Anteil übrig, der richtig ausgerichtet ist **und** genug Energie hat.',
      zh: '这两个条件可以写成两个因子。在全部碰撞中，只剩下取向正确**并且**能量足够的那一部分。',
      en: 'The two conditions can be written as two factors. Out of all collisions only the share that is correctly oriented **and** has enough energy remains.'
    },
    eq: {
      de: 'k = P · A_St · e^(−Eₐ / (R · T))',
      zh: 'k = P · A_St · e^(−Eₐ / (R · T))',
      en: 'k = P · A_St · e^(−Eₐ / (R · T))'
    },
    read: {
      de: 'k ist gleich P mal A-St mal e hoch minus Eₐ geteilt durch das Produkt aus R und T.',
      zh: 'k 等于 P 乘以碰撞因子 A_St，再乘以 e 的负 Eₐ/(R·T) 次方。',
      en: 'k equals P times A-St times e to the power of minus Eₐ over the product of R and T.'
    },
    symbols: [
      ['k', { de: 'Geschwindigkeitskonstante der Reaktion (Einheit hängt von der Reaktionsordnung ab)', zh: '反应的速率常数（单位取决于反应级数）', en: 'rate constant of the reaction (unit depends on the reaction order)' }],
      ['P', { de: 'Orientierungsfaktor (sterischer Faktor): Anteil passend ausgerichteter Stöße, ohne Einheit', zh: '取向因子（空间因子）：取向合适的碰撞比例，无单位', en: 'orientation factor (steric factor): share of suitably oriented collisions, no unit' }],
      ['A_St', { de: 'Stoßfaktor: Maß für die Häufigkeit der Stöße (gleiche Einheit wie k)', zh: '碰撞因子：反映碰撞频繁程度（单位与 k 相同）', en: 'collision factor: measure of how often collisions happen (same unit as k)' }],
      ['Eₐ', { de: 'Aktivierungsenergie in J/mol', zh: '活化能，单位 J/mol', en: 'activation energy in J/mol' }],
      ['R', { de: 'universelle Gaskonstante, 8,314 J/(mol·K)', zh: '摩尔气体常数，8.314 J/(mol·K)', en: 'universal gas constant, 8.314 J/(mol·K)' }],
      ['T', { de: 'absolute Temperatur in K', zh: '热力学温度，单位 K', en: 'absolute temperature in K' }]
    ],
    example: {
      de: `Wir nehmen die Schwelle aus dem Labor, Eₐ = 50 kJ/mol = 50 000 J/mol, und 25 °C = 298,15 K. Die Temperatur selbst ließ sich im Labor nicht einstellen.

R · T = 8,314 J/(mol·K) · 298,15 K ≈ 2479 J/mol
Eₐ / (R · T) = 50 000 / 2479 ≈ 20,17
Energie-Anteil: e^(−20,17) ≈ **1,7 · 10⁻⁹**

Bei 35 °C = 308,15 K ergibt dieselbe Rechnung etwa 3,3 · 10⁻⁹. Zehn Grad mehr verdoppeln hier den Anteil fast (Faktor 1,9).

Mit einem Katalysator und Eₐ = 40 kJ/mol bei 25 °C ist der Anteil etwa 56-mal so groß wie ohne. Das gilt, wenn die anderen Faktoren gleich bleiben.`,
      zh: `取实验室里的能量门槛 Eₐ = 50 kJ/mol = 50 000 J/mol，温度取 25 °C = 298.15 K。温度本身在实验室里不能调节。

R · T = 8.314 J/(mol·K) · 298.15 K ≈ 2479 J/mol
Eₐ / (R · T) = 50 000 / 2479 ≈ 20.17
能量足够的比例：e^(−20.17) ≈ **1.7 · 10⁻⁹**

在 35 °C = 308.15 K 时，同样计算得约 3.3 · 10⁻⁹。这里升高十度使比例几乎翻倍（1.9 倍）。

若用催化剂使 Eₐ = 40 kJ/mol，在 25 °C 时这一比例约为无催化剂时的 56 倍。前提是其他因子不变。`,
      en: `We take the threshold from the lab, Eₐ = 50 kJ/mol = 50,000 J/mol, and 25 °C = 298.15 K. The temperature itself could not be set in the lab.

R · T = 8.314 J/(mol·K) · 298.15 K ≈ 2479 J/mol
Eₐ / (R · T) = 50,000 / 2479 ≈ 20.17
Share with enough energy: e^(−20.17) ≈ **1.7 · 10⁻⁹**

At 35 °C = 308.15 K the same calculation gives about 3.3 · 10⁻⁹. Here ten degrees more almost double the share (factor 1.9).

With a catalyst and Eₐ = 40 kJ/mol at 25 °C the share is about 56 times as large as without. This holds if the other factors stay the same.`
    },
    deeper: {
      de: 'Ein Gedankenexperiment zum Orientierungsfaktor: Kommt C aus allen Raumrichtungen gleich häufig, dann ist der Anteil der Richtungen, die höchstens 30° vom A-Ende abweichen, (1 − cos 30°) / 2 ≈ 6,7 %. Das entspricht einer kleinen Kappe auf einer Kugel um das Molekül. Zusammen mit dem Energie-Anteil bei 25 °C wäre in diesem vereinfachten Modell nur ein Anteil von etwa 1,2 · 10⁻¹⁰ aller Stöße wirksam.',
      zh: '关于取向因子的一个思想实验：如果 C 从空间各个方向来的机会相同，那么与 A 端偏差不超过 30° 的方向所占比例为 (1 − cos 30°) / 2 ≈ 6.7 %。这相当于包围分子的球面上的一个小球冠。再乘上 25 °C 时的能量比例，在这个简化模型中，全部碰撞里只有约 1.2 · 10⁻¹⁰ 是有效的。',
      en: 'A thought experiment on the orientation factor: if C comes from all directions in space equally often, the share of directions within 30° of the A end is (1 − cos 30°) / 2 ≈ 6.7 %. This corresponds to a small cap on a sphere around the molecule. Together with the energy share at 25 °C, only about 1.2 · 10⁻¹⁰ of all collisions would be effective in this simplified model.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn zwei Teilchen zusammenstoßen, reagieren sie auch.“', zh: '“两个粒子一碰撞，就一定反应。”', en: '“If two particles collide, they react.”' },
      fix: {
        de: 'Oft sind die meisten Stöße unwirksam. Die Teilchen prallen ab, weil die Energie nicht reicht oder die Orientierung nicht passt.',
        zh: '往往绝大多数碰撞是无效的：能量不够或取向不对，粒子只是弹开。',
        en: 'Often most collisions are ineffective. The particles bounce apart because the energy is not enough or the orientation does not fit.'
      }
    },
    {
      claim: { de: '„Mit genügend Energie spielt die Orientierung keine Rolle.“', zh: '“只要能量足够大，取向就无所谓。”', en: '“With enough energy the orientation does not matter.”' },
      fix: {
        de: 'Im Modell prallt C bei 90° auch mit 100 kJ/mol ab. In echten Reaktionen kann sehr viel Energie zwar den erlaubten Winkelbereich vergrößern oder andere Reaktionen auslösen, die Orientierung bleibt aber wichtig.',
        zh: '模型中 90° 时即使 100 kJ/mol，C 也会弹回。在真实反应中，很高的能量虽然可能扩大允许的角度范围或引发别的反应，但取向仍然重要。',
        en: 'In the model C bounces off at 90° even with 100 kJ/mol. In real reactions very high energy may widen the allowed range of angles or trigger other reactions, but orientation still matters.'
      }
    },
    {
      claim: { de: '„Beim Erwärmen reagiert alles schneller, vor allem weil die Teilchen viel öfter zusammenstoßen.“', zh: '“加热使反应变快，主要是因为粒子碰撞得频繁多了。”', en: '“Heating speeds up a reaction mainly because the particles collide far more often.”' },
      fix: {
        de: 'Von 25 °C auf 35 °C steigt die Stoßzahl in einem Gas bei gleicher Teilchendichte nur um etwa 2 %. Entscheidend ist, dass viel mehr Stöße genug Energie haben.',
        zh: '从 25 °C 升到 35 °C，在粒子密度不变的气体中，碰撞次数只增加约 2 %。关键在于能量足够的碰撞多了很多。',
        en: 'From 25 °C to 35 °C the number of collisions in a gas at the same particle density rises by only about 2 %. What matters is that far more collisions have enough energy.'
      }
    },
    {
      claim: { de: '„Ein Katalysator gibt den Teilchen mehr Energie.“', zh: '“催化剂给粒子增加能量。”', en: '“A catalyst gives the particles more energy.”' },
      fix: {
        de: 'Er ändert die Energie der Teilchen nicht. Er bietet einen Weg mit niedrigerem „Berg“, sodass mehr Stöße ausreichen.',
        zh: '它并不改变粒子的能量，而是提供一条“山”更低的途径，使更多的碰撞够用。',
        en: 'It does not change the energy of the particles. It offers a route with a lower “hill”, so that more collisions are sufficient.'
      }
    }
  ],
  life: {
    de: `**Kühlschrank und Schnellkochtopf:** Im Kühlschrank verderben Lebensmittel langsamer, weil die chemischen Vorgänge und das Wachstum der Keime bei tiefer Temperatur gebremst sind. Im Schnellkochtopf siedet das Wasser erst bei ungefähr 120 °C, und das Essen gart viel schneller.

**Knallgas:** Ein Gemisch aus Wasserstoff und Sauerstoff kann bei Raumtemperatur lange unverändert bleiben, obwohl die Moleküle ständig zusammenstoßen. Ein Funke liefert die Startenergie, ein Platinkatalysator senkt die Aktivierungsenergie.

**Enzyme:** Diese Katalysatoren in deinem Körper halten die Ausgangsstoffe in einer passenden Lage fest und senken die Aktivierungsenergie. So helfen sie bei Energie **und** Orientierung.

Wie ein fester Katalysator Gasmoleküle an seiner Oberfläche festhält und reagieren lässt, zeigt die nächste Lektion „Heterogene Katalyse im Autokatalysator“.`,
    zh: `**冰箱和高压锅：** 食物在冰箱里坏得慢，因为低温下化学变化和微生物生长都受到抑制。高压锅里水要到大约 120 °C 才沸腾，食物熟得快得多。

**爆鸣气：** 氢气和氧气的混合物在室温下可以长时间保持不变，尽管分子一直在碰撞。火花提供起始能量，铂催化剂则降低活化能。

**酶：** 你体内的这些催化剂把反应物固定在合适的位置，并降低活化能。因此它们在能量**和**取向两方面都有帮助。

固体催化剂怎样把气体分子留在表面并让它们反应，见下一课“汽车尾气催化器中的多相催化”。`,
    en: `**Fridge and pressure cooker:** food spoils more slowly in the fridge because chemical processes and the growth of microbes are slowed at low temperature. In a pressure cooker water does not boil until about 120 °C, and food cooks much faster.

**Oxyhydrogen:** a mixture of hydrogen and oxygen can stay unchanged for a long time at room temperature although the molecules collide all the time. A spark supplies the starting energy; a platinum catalyst lowers the activation energy.

**Enzymes:** these catalysts in your body hold the reactants in a suitable position and lower the activation energy. So they help with energy **and** orientation.

How a solid catalyst holds gas molecules on its surface and lets them react is shown in the next lesson, “Heterogeneous catalysis in the catalytic converter”.`
  },
  quiz: [
    {
      q: { de: 'Im Modell (Eₐ = 50 kJ/mol, Reaktion nur bis 30°): Welcher Stoß ist wirksam?', zh: '在模型中（Eₐ = 50 kJ/mol，只在 30° 以内反应）：哪一次碰撞有效？', en: 'In the model (Eₐ = 50 kJ/mol, reaction only up to 30°): which collision is effective?' },
      options: [{ de: '70 kJ/mol, 15°', zh: '70 kJ/mol，15°', en: '70 kJ/mol, 15°' }, { de: '40 kJ/mol, 0°', zh: '40 kJ/mol，0°', en: '40 kJ/mol, 0°' }, { de: '100 kJ/mol, 60°', zh: '100 kJ/mol，60°', en: '100 kJ/mol, 60°' }, { de: '90 kJ/mol, 180°', zh: '90 kJ/mol，180°', en: '90 kJ/mol, 180°' }],
      answer: 0,
      explain: { de: 'Nur bei 70 kJ/mol und 15° sind beide Bedingungen erfüllt. 40 kJ/mol ist zu wenig; 60° und 180° sind falsch ausgerichtet.', zh: '只有 70 kJ/mol、15° 同时满足两个条件。40 kJ/mol 能量不够；60° 和 180° 取向不对。', en: 'Only 70 kJ/mol at 15° meets both conditions. 40 kJ/mol is too little; 60° and 180° are wrongly oriented.' }
    },
    {
      q: { de: 'Ein Katalysator senkt Eₐ. Temperatur und Konzentrationen bleiben gleich. Was nimmt dadurch zu?', zh: '催化剂降低了 Eₐ，温度和浓度不变。因此什么增大了？', en: 'A catalyst lowers Eₐ. Temperature and concentrations stay the same. What increases as a result?' },
      options: [{ de: 'der Anteil der Stöße, deren Energie ausreicht', zh: '能量足够的碰撞所占的比例', en: 'the share of collisions with enough energy' }, { de: 'die mittlere Geschwindigkeit der Teilchen', zh: '粒子的平均速率', en: 'the average speed of the particles' }, { de: 'die Gesamtzahl der Teilchen', zh: '粒子总数', en: 'the total number of particles' }],
      answer: 0,
      explain: { de: 'Die Teilchen sind so schnell wie vorher, aber der niedrigere „Berg“ wird von mehr Stößen überwunden.', zh: '粒子速度和原来一样，但更多的碰撞能越过较低的“山”。', en: 'The particles are as fast as before, but more collisions get over the lower “hill”.' }
    },
    {
      q: { de: 'In einem Gas wird bei gleicher Temperatur die Konzentration eines Ausgangsstoffs A verdoppelt, die von B bleibt gleich. Was gilt für die Stöße zwischen A und B?', zh: '气体中温度不变，反应物 A 的浓度加倍，B 的浓度不变。A 与 B 之间的碰撞会怎样？', en: 'In a gas at constant temperature the concentration of a reactant A is doubled while that of B stays the same. What happens to the collisions between A and B?' },
      options: [{ de: 'Ihre Zahl pro Sekunde und Volumen verdoppelt sich.', zh: '单位时间、单位体积内的次数加倍。', en: 'Their number per second and volume doubles.' }, { de: 'Jeder Stoß hat doppelt so viel Energie.', zh: '每次碰撞的能量加倍。', en: 'Each collision has twice the energy.' }, { de: 'Der Orientierungsfaktor verdoppelt sich.', zh: '取向因子加倍。', en: 'The orientation factor doubles.' }],
      answer: 0,
      explain: { de: 'Doppelt so viele A-Teilchen im selben Raum treffen B doppelt so oft. Energie und Orientierung der einzelnen Stöße ändern sich nicht.', zh: '同一空间里 A 粒子多一倍，撞到 B 的次数就多一倍。单次碰撞的能量和取向不变。', en: 'Twice as many A particles in the same space meet B twice as often. Energy and orientation of the single collisions do not change.' }
    }
  ],
  ledger: [
    { v: 2479, calc: () => 8.314 * 298.15, approx: true, note: 'R·T at 25 °C' },
    { v: 20.17, calc: () => 50000 / (8.314 * 298.15), approx: true, note: 'Ea/RT' },
    { v: 1.7, calc: () => Math.exp(-50000 / (8.314 * 298.15)) / 1e-9, approx: true, note: 'energy share at 25 °C' },
    { v: 3.3, calc: () => Math.exp(-50000 / (8.314 * 308.15)) / 1e-9, approx: true, note: 'energy share at 35 °C' },
    { v: 1.9, calc: () => Math.exp(-50000 / (8.314 * 308.15) + 50000 / (8.314 * 298.15)), approx: true, note: 'factor for +10 K' },
    { v: 56, calc: () => Math.exp(10000 / (8.314 * 298.15)), approx: true, note: 'Ea 40 instead of 50 kJ/mol' },
    { v: 6.7, calc: () => 100 * (1 - Math.cos(Math.PI / 6)) / 2, approx: true, note: 'solid angle share within 30°' },
    { v: 1.2, calc: () => Math.exp(-50000 / (8.314 * 298.15)) * (1 - Math.cos(Math.PI / 6)) / 2 / 1e-10, approx: true, note: 'effective share' },
    { v: 2, calc: () => 100 * (Math.sqrt(308.15 / 298.15) - 1), approx: true, note: 'collision number rise 25→35 °C in %' }
  ]
});
