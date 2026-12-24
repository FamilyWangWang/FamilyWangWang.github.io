/* B-D13 · Wissen: Radienverhältnis und Koordinationszahl / 半径比与配位数 / Radius ratio and coordination number */
Lab.deep({
  id: 'B-D13',
  lead: {
    de: 'In einem [[ionengitter|Ionengitter]] umgibt sich jedes [[kation]] mit möglichst vielen [[anion|Anionen]], die es berühren. Wie viele es sind, sagt die [[koordinationszahl|Koordinationszahl]] KZ. Welche KZ passt, lässt sich grob aus dem [[radienverhaeltnis|Radienverhältnis]] **r⁺/r⁻** abschätzen.',
    zh: '在[[ionengitter|离子晶格]]中，每个[[kation]]都尽可能多地与周围的[[anion|阴离子]]接触。具体有几个，由[[koordinationszahl|配位数]]表示。哪个配位数合适，可以根据[[radienverhaeltnis|半径比]] **r⁺/r⁻** 粗略估计。',
    en: 'In an [[ionengitter|ionic lattice]] every [[kation]] surrounds itself with as many touching [[anion|anions]] as possible. Their number is the [[koordinationszahl|coordination number]] CN. Which CN fits can be roughly estimated from the [[radienverhaeltnis|radius ratio]] **r⁺/r⁻**.'
  },
  seen: {
    de: `Im Labor sitzt ein Kation (lila) in der Mitte, die Anionen (grün) stehen um es herum. Bei KZ 4 bilden sie ein [[tetraeder|Tetraeder]], bei KZ 6 ein Oktaeder, bei KZ 8 einen Würfel. Die Übersicht zeigt darunter einen Balken mit den Bereichen der Faustregel. Ein roter Pfeil markiert dein r⁺/r⁻.

Zuerst hast du NaCl gesehen: 102 pm / 181 pm = 0,56 bei KZ 6. Dann hast du das Kation bei KZ 6 immer kleiner gemacht. Unterhalb von 0,414 sagte die Anzeige: Die Anionen berühren sich gegenseitig, das Kation „klappert“ in der Lücke. Im Bild zitterte die lila Kugel.

Danach hast du zwei Vorhersagen überprüft:

<table><tr><th>Salz</th><th>r⁺/r⁻</th><th>KZ eingestellt</th><th>Anzeige</th></tr><tr><td>NaCl</td><td>0,56</td><td>6</td><td>Kation berührt alle Anionen</td></tr><tr><td>CsCl</td><td>0,92</td><td>8</td><td>Kation berührt alle Anionen</td></tr><tr><td>ZnS</td><td>0,40</td><td>6</td><td>Kation klappert</td></tr><tr><td>ZnS</td><td>0,40</td><td>4</td><td>Kation berührt alle Anionen</td></tr></table>

Beim Zinksulfid fehlt bei KZ 6 nur etwa ein Hundertstel: 0,40 liegt knapp unter 0,414. Im Tetraeder ist dagegen reichlich Luft nach oben, denn dessen Grenzwert ist nur 0,225. So zeigt ein und dasselbe Verhältnis je nach Koordinationszahl ein anderes Bild.`,
    zh: `在实验室里，一个阳离子（紫色）位于中央，阴离子（绿色）环绕着它。配位数为 4 时它们构成[[tetraeder|四面体]]，为 6 时构成八面体，为 8 时构成立方体。下方的概览里有一条标出经验规则各区间的长条，红色箭头指示你的 r⁺/r⁻。

你首先看到的是 NaCl：102 pm / 181 pm = 0.56，配位数 6。然后你在配位数 6 下把阳离子不断变小。当比值低于 0.414 时，读数显示：阴离子彼此接触，阳离子在空隙中“晃动”。画面中紫色小球在抖动。

之后你检验了两个预测：

<table><tr><th>盐</th><th>r⁺/r⁻</th><th>设定的配位数</th><th>读数</th></tr><tr><td>NaCl</td><td>0.56</td><td>6</td><td>阳离子与所有阴离子接触</td></tr><tr><td>CsCl</td><td>0.92</td><td>8</td><td>阳离子与所有阴离子接触</td></tr><tr><td>ZnS</td><td>0.40</td><td>6</td><td>阳离子晃动</td></tr><tr><td>ZnS</td><td>0.40</td><td>4</td><td>阳离子与所有阴离子接触</td></tr></table>

对硫化锌来说，配位数 6 时只差约百分之一：0.40 略低于 0.414。而在四面体中还绰绰有余，因为它的临界值只有 0.225。可见同一个半径比，配位数不同，情形就不同。`,
    en: `In the lab a cation (purple) sits in the middle with the anions (green) around it. For CN 4 they form a [[tetraeder|tetrahedron]], for CN 6 an octahedron, for CN 8 a cube. The overview below shows a bar with the ranges of the rule of thumb. A red arrow marks your r⁺/r⁻.

First you saw NaCl: 102 pm / 181 pm = 0.56 at CN 6. Then you made the cation smaller and smaller at CN 6. Below 0.414 the readout said: the anions touch each other, the cation "rattles" in the gap. In the picture the purple ball trembled.

Then you checked two predictions:

<table><tr><th>Salt</th><th>r⁺/r⁻</th><th>CN set</th><th>readout</th></tr><tr><td>NaCl</td><td>0.56</td><td>6</td><td>cation touches all anions</td></tr><tr><td>CsCl</td><td>0.92</td><td>8</td><td>cation touches all anions</td></tr><tr><td>ZnS</td><td>0.40</td><td>6</td><td>cation rattles</td></tr><tr><td>ZnS</td><td>0.40</td><td>4</td><td>cation touches all anions</td></tr></table>

For zinc sulfide only about one hundredth is missing at CN 6: 0.40 lies just below 0.414. In the tetrahedron, by contrast, there is plenty of margin, because its limit is only 0.225.`
  },
  why: {
    de: `**Was hält das Gitter zusammen?** Die [[ionenbindung|Ionenbindung]] beruht auf der Anziehung zwischen entgegengesetzten Ladungen. Nach dem [[coulomb_gesetz|coulombschen Gesetz]] ist sie umso stärker, je näher sich die Ladungen sind. Sie wirkt in alle Richtungen. Deshalb gibt es kein NaCl-Molekül, sondern ein riesiges Gitter, in dem jedes Ion viele Partner hat.

**Zwei Wünsche, die sich widersprechen.** Je mehr Anionen das Kation berühren, desto mehr Energie wird frei. Gleichzeitig stoßen sich die Anionen untereinander ab, sie sind ja alle negativ. Je mehr Anionen sich um das Kation drängen, desto enger rücken sie zusammen.

**Das Kugelmodell.** Wir denken uns die Ionen als harte Kugeln, die sich berühren, aber nicht eindrücken. Ist das Kation groß, hält es die Anionen auseinander: Es berührt alle, die Anionen untereinander haben Abstand. Wird das Kation kleiner, rücken die Anionen nach, bis sie aneinanderstoßen. Beim Grenzwert passiert beides gleichzeitig. Wird das Kation noch kleiner, können die Anionen nicht mehr näher heran. Der Abstand zwischen den Ionenmittelpunkten bleibt gleich, obwohl das Kation schrumpft: Es hat Spiel und klappert.

**Alltagsvergleich.** Stell dir vor, mehrere Personen umarmen gemeinsam einen Ball. Um einen großen Gymnastikball passen viele, und alle berühren ihn. Um einen Tennisball stoßen sich die Schultern, bevor die Hände den Ball erreichen. Dann müssen weniger Personen mitmachen.

**Darum eine kleinere KZ.** Mit weniger Nachbarn haben die Anionen mehr Platz und können näher an das kleine Kation heranrücken. Als Faustregel gilt deshalb: Die günstigste KZ ist die **größte**, bei der das Kation noch alle Anionen berührt.

**Modell und Wirklichkeit.** Echte Ionen sind keine harten Kugeln. Ihr Radius hängt sogar etwas von der KZ ab, und manche Ionen verformen sich. Bindungen mit kovalentem Anteil bevorzugen außerdem bestimmte Richtungen. Die Faustregel liefert deshalb nur eine erste Abschätzung.`,
    zh: `**什么把晶格维系在一起？**[[ionenbindung|离子键]]源于异号电荷之间的吸引。按照[[coulomb_gesetz|库仑定律]]，电荷靠得越近，吸引越强。这种吸引向各个方向起作用。所以并不存在 NaCl 分子，而是一个巨大的晶格，每个离子都有许多伙伴。

**两个相互矛盾的愿望。**与阳离子接触的阴离子越多，释放的能量就越多。与此同时，阴离子都带负电，彼此排斥。挤在阳离子周围的阴离子越多，它们彼此就靠得越紧。

**硬球模型。**我们把离子想象成只能接触、不能压扁的硬球。如果阳离子很大，它会把阴离子撑开：它与所有阴离子接触，阴离子之间有间隔。阳离子变小时，阴离子跟着靠拢，直到彼此相碰。在临界值处两者同时发生。阳离子再变小，阴离子就无法更靠近了。虽然阳离子在缩小，离子中心之间的距离却不变：它有了活动余地，开始晃动。

**生活中的比喻。**想象几个人一起抱住一个球。大健身球周围能站很多人，而且人人都碰得到球。抱一个网球时，手还没碰到球，肩膀就先撞在一起了。这时只能少几个人参加。

**所以改用较小的配位数。**邻居少了，阴离子就有更多空间，可以更靠近小的阳离子。因此经验规则是：最有利的配位数，是阳离子仍能与所有阴离子接触的**最大**配位数。

**模型与现实。**真实的离子并不是硬球。它的半径甚至会随配位数略有变化，有些离子还会变形。带共价成分的键还偏好特定方向。所以经验规则只能给出初步估计。`,
    en: `**What holds the lattice together?** The [[ionenbindung|ionic bond]] rests on the attraction between opposite charges. By [[coulomb_gesetz|Coulomb's law]] it is stronger the closer the charges are. It acts in all directions. So there is no NaCl molecule, but a huge lattice in which every ion has many partners.

**Two wishes that conflict.** The more anions touch the cation, the more energy is released. At the same time the anions repel each other, since they are all negative. The more anions crowd around the cation, the closer together they move.

**The ball model.** We picture the ions as hard balls that can touch but not be squashed. If the cation is large, it keeps the anions apart: it touches all of them, and the anions have gaps between each other. As the cation gets smaller, the anions follow until they bump into each other. At the limit both happen at once. If the cation gets smaller still, the anions cannot come any closer. The distance between the ion centres stays the same although the cation shrinks: it has play and rattles.

**An everyday comparison.** Imagine several people hugging one ball together. Around a large exercise ball there is room for many, and all of them touch it. Around a tennis ball their shoulders collide before their hands reach the ball. Then fewer people have to take part.

**Hence a smaller CN.** With fewer neighbours the anions have more room and can move closer to the small cation. So the rule of thumb is: the most favourable CN is the **largest** one at which the cation still touches all anions.

**Model and reality.** Real ions are not hard balls. Their radius even depends slightly on the CN, and some ions deform. Bonds with covalent character also prefer certain directions. So the rule of thumb gives only a first estimate.`
  },
  formula: {
    intro: {
      de: 'Die Grenzwerte folgen allein aus der Geometrie. Für jede Anordnung sucht man den Fall, in dem sich Kation und Anionen sowie die Anionen untereinander gleichzeitig berühren.',
      zh: '临界值完全来自几何关系。对每种排列，都找出阳离子与阴离子、阴离子彼此之间同时接触的情形。',
      en: 'The limits follow from geometry alone. For each arrangement one looks for the case in which cation and anions, and the anions among themselves, touch at the same time.'
    },
    eq: {
      de: 'Tetraeder: √6/2 − 1 ≈ 0,225    Oktaeder: √2 − 1 ≈ 0,414    Würfel: √3 − 1 ≈ 0,732',
      zh: '四面体：√6/2 − 1 ≈ 0.225    八面体：√2 − 1 ≈ 0.414    立方体：√3 − 1 ≈ 0.732',
      en: 'tetrahedron: √6/2 − 1 ≈ 0.225    octahedron: √2 − 1 ≈ 0.414    cube: √3 − 1 ≈ 0.732'
    },
    read: {
      de: 'Kleinstes r⁺/r⁻, bei dem das Kation noch alle Anionen berührt: Wurzel 6 durch 2, minus 1, Wurzel 2 minus 1, Wurzel 3 minus 1.',
      zh: '阳离子仍能与所有阴离子接触的最小 r⁺/r⁻：根号 6 除以 2 减 1、根号 2 减 1、根号 3 减 1。',
      en: 'Smallest r⁺/r⁻ at which the cation still touches all anions: root 6 over 2 minus 1, root 2 minus 1, root 3 minus 1.'
    },
    symbols: [
      ['r⁺', { de: 'Radius des Kations in pm', zh: '阳离子半径，单位 pm', en: 'radius of the cation in pm' }],
      ['r⁻', { de: 'Radius des Anions in pm', zh: '阴离子半径，单位 pm', en: 'radius of the anion in pm' }],
      ['r⁺/r⁻', { de: 'Radienverhältnis, ohne Einheit', zh: '半径比，无单位', en: 'radius ratio, no unit' }]
    ],
    example: {
      de: `**Oktaeder herleiten.** Das Kation und zwei benachbarte Anionen bilden ein rechtwinkliges Dreieck mit dem rechten Winkel beim Kation. Die beiden Katheten sind je r⁺ + r⁻ lang, die Hypotenuse verbindet die Anionen. Berühren sich diese, ist sie 2 r⁻ lang:

2 r⁻ = √2 · (r⁺ + r⁻)

Teile durch √2: √2 · r⁻ = r⁺ + r⁻. Also r⁺ = (√2 − 1) · r⁻ und r⁺/r⁻ = √2 − 1 ≈ 0,414.

**Anwenden.** NaCl: 102 pm / 181 pm ≈ 0,56. Das liegt zwischen 0,414 und 0,732, also KZ 6. CsCl: 167 pm / 181 pm ≈ 0,92, also KZ 8. ZnS: 74 pm / 184 pm ≈ 0,40, also KZ 4.`,
      zh: `**推导八面体。**阳离子和两个相邻的阴离子构成一个直角三角形，直角在阳离子处。两条直角边各长 r⁺ + r⁻，斜边连接两个阴离子。若它们相互接触，斜边长为 2 r⁻：

2 r⁻ = √2 · (r⁺ + r⁻)

两边除以 √2：√2 · r⁻ = r⁺ + r⁻。所以 r⁺ = (√2 − 1) · r⁻，即 r⁺/r⁻ = √2 − 1 ≈ 0.414。

**应用。**NaCl：102 pm / 181 pm ≈ 0.56，介于 0.414 和 0.732 之间，所以配位数 6。CsCl：167 pm / 181 pm ≈ 0.92，所以配位数 8。ZnS：74 pm / 184 pm ≈ 0.40，所以配位数 4。`,
      en: `**Deriving the octahedron.** The cation and two neighbouring anions form a right-angled triangle with the right angle at the cation. Both legs are r⁺ + r⁻ long, and the hypotenuse joins the anions. If these touch, it is 2 r⁻ long:

2 r⁻ = √2 · (r⁺ + r⁻)

Divide by √2: √2 · r⁻ = r⁺ + r⁻. So r⁺ = (√2 − 1) · r⁻ and r⁺/r⁻ = √2 − 1 ≈ 0.414.

**Applying it.** NaCl: 102 pm / 181 pm ≈ 0.56. This lies between 0.414 and 0.732, so CN 6. CsCl: 167 pm / 181 pm ≈ 0.92, so CN 8. ZnS: 74 pm / 184 pm ≈ 0.40, so CN 4.`
    },
    deeper: {
      de: `**Würfel.** Die Anionen berühren sich entlang der Würfelkante a, also a = 2 r⁻. Das Kation in der Mitte berührt die Ecken entlang der Raumdiagonale: a · √3 = 2 (r⁺ + r⁻). Einsetzen ergibt r⁺/r⁻ = √3 − 1.

**Tetraeder.** Vier abwechselnde Ecken eines Würfels mit der Kante a bilden ein Tetraeder. Die Anionen berühren sich entlang der Flächendiagonale: a · √2 = 2 r⁻. Von der Mitte zur Ecke ist es a · √3 / 2 = r⁺ + r⁻. Daraus folgt r⁺/r⁻ = √6/2 − 1.`,
      zh: `**立方体。**阴离子沿立方体的棱 a 相互接触，即 a = 2 r⁻。中心的阳离子沿体对角线与顶点接触：a · √3 = 2 (r⁺ + r⁻)。代入得 r⁺/r⁻ = √3 − 1。

**四面体。**棱长为 a 的立方体中，相间的四个顶点构成一个四面体。阴离子沿面对角线相互接触：a · √2 = 2 r⁻。从中心到顶点的距离为 a · √3 / 2 = r⁺ + r⁻。由此得 r⁺/r⁻ = √6/2 − 1。`,
      en: `**Cube.** The anions touch along the cube edge a, so a = 2 r⁻. The cation in the middle touches the corners along the space diagonal: a · √3 = 2 (r⁺ + r⁻). Substituting gives r⁺/r⁻ = √3 − 1.

**Tetrahedron.** Four alternate corners of a cube with edge a form a tetrahedron. The anions touch along the face diagonal: a · √2 = 2 r⁻. From the centre to a corner is a · √3 / 2 = r⁺ + r⁻. It follows that r⁺/r⁻ = √6/2 − 1.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Koordinationszahl ist dasselbe wie die Ladung des Ions.“', zh: '“配位数就是离子的电荷数。”', en: '"The coordination number is the same as the charge of the ion."' },
      fix: { de: 'Im NaCl ist das Natrium-Ion einfach positiv geladen, hat aber 6 Nachbarn. Die KZ zählt nur, wie viele Gegenionen direkt anliegen.', zh: 'NaCl 中钠离子只带一个正电荷，却有 6 个邻居。配位数只数直接相邻的异号离子。', en: 'In NaCl the sodium ion carries a single positive charge but has 6 neighbours. The CN only counts how many counter-ions are directly next to it.' }
    },
    {
      claim: { de: '„Je kleiner das Kation, desto besser passt es in die Lücke.“', zh: '“阳离子越小，越适合放进空隙。”', en: '"The smaller the cation, the better it fits into the gap."' },
      fix: { de: 'Ein zu kleines Kation klappert: Die Anionen stoßen aneinander und kommen ihm nicht näher. Dann ist eine kleinere KZ günstiger.', zh: '太小的阳离子会晃动：阴离子彼此顶住，无法再靠近它。这时较小的配位数更有利。', en: 'A cation that is too small rattles: the anions run into each other and cannot come closer to it. Then a smaller CN is more favourable.' }
    },
    {
      claim: { de: '„Die Faustregel sagt die Struktur immer richtig voraus.“', zh: '“经验规则总能正确预测结构。”', en: '"The rule of thumb always predicts the structure correctly."' },
      fix: { de: 'Für KCl ist r⁺/r⁻ = 138 pm / 181 pm ≈ 0,76, die Regel sagt KZ 8. Unter Normalbedingungen hat KCl aber die KZ 6, wie NaCl.', zh: '对 KCl，r⁺/r⁻ = 138 pm / 181 pm ≈ 0.76，规则预测配位数 8。但在常温常压下，KCl 的配位数和 NaCl 一样是 6。', en: 'For KCl, r⁺/r⁻ = 138 pm / 181 pm ≈ 0.76, so the rule says CN 8. Under normal conditions, however, KCl has CN 6, like NaCl.' }
    },
    {
      claim: { de: '„In Kochsalz bildet je ein Na⁺ mit einem Cl⁻ ein Molekül.“', zh: '“在食盐中，一个 Na⁺ 和一个 Cl⁻ 组成一个分子。”', en: '"In table salt each Na⁺ forms a molecule with one Cl⁻."' },
      fix: { de: 'Jedes Na⁺ hat 6 gleich weit entfernte Cl⁻ als Nachbarn, und umgekehrt. NaCl gibt nur das Zahlenverhältnis 1 : 1 im Gitter an.', zh: '每个 Na⁺ 有 6 个距离相等的相邻 Cl⁻，反过来也一样。NaCl 只表示晶格中的数目比为 1 : 1。', en: 'Every Na⁺ has 6 equally distant Cl⁻ neighbours, and vice versa. NaCl only states the number ratio 1 : 1 in the lattice.' }
    }
  ],
  life: {
    de: `Das Speisesalz in der Küche ist ein Gitter mit KZ 6. So ist auch Magnesiumoxid gebaut, das wegen seines sehr hohen Schmelzpunkts als feuerfeste Auskleidung in Industrieöfen dient. Silberbromid, der lichtempfindliche Stoff in vielen fotografischen Filmen, hat dieselbe Struktur. Caesiumiodid mit KZ 8 wird in Detektoren für Röntgen- und Gammastrahlung eingesetzt.

Bisher ging es um Ionen, die sich anziehen. In der nächsten Lektion, **Molekülorbitale: warum es H₂ gibt, aber kein He₂**, untersuchst du, wie sich Elektronen zweier Atome gemeinsame Aufenthaltsräume teilen.`,
    zh: `厨房里的食盐就是配位数为 6 的晶格。氧化镁的结构也是如此，它熔点很高，常用作工业炉的耐火内衬。许多照相胶片中的感光物质溴化银也具有同样的结构。配位数为 8 的碘化铯则用于 X 射线和伽马射线探测器。

到目前为止讨论的是相互吸引的离子。下一课**分子轨道：为什么有 H₂ 却没有 He₂**，你将研究两个原子的电子如何共享活动空间。`,
    en: `The table salt in your kitchen is a lattice with CN 6. Magnesium oxide is built the same way; thanks to its very high melting point it serves as a fireproof lining in industrial furnaces. Silver bromide, the light-sensitive substance in many photographic films, has the same structure. Caesium iodide with CN 8 is used in detectors for X-rays and gamma rays.

So far it was about ions that attract each other. In the next lesson, **Molecular orbitals: why H₂ exists but He₂ does not**, you will explore how the electrons of two atoms share common regions of space.`
  },
  quiz: [
    {
      q: { de: 'Ein Salz hat r⁺/r⁻ = 0,30. Welche Koordinationszahl sagt die Faustregel voraus?', zh: '某种盐的 r⁺/r⁻ = 0.30。经验规则预测的配位数是多少？', en: 'A salt has r⁺/r⁻ = 0.30. Which coordination number does the rule of thumb predict?' },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }],
      answer: 0,
      explain: { de: '0,30 liegt zwischen 0,225 und 0,414. Im Tetraeder berührt das Kation alle Anionen, im Oktaeder würde es klappern.', zh: '0.30 介于 0.225 和 0.414 之间。在四面体中阳离子与所有阴离子接触，在八面体中则会晃动。', en: '0.30 lies between 0.225 and 0.414. In a tetrahedron the cation touches all anions; in an octahedron it would rattle.' }
    },
    {
      q: { de: 'Kugelmodell, Oktaeder, r⁻ = 181 pm: Wie groß muss das Kation mindestens sein, damit es alle 6 Anionen berührt?', zh: '硬球模型，八面体，r⁻ = 181 pm：阳离子半径至少多大，才能与全部 6 个阴离子接触？', en: 'Ball model, octahedron, r⁻ = 181 pm: how large must the cation be at least to touch all 6 anions?' },
      options: [{ de: 'etwa 75 pm', zh: '约 75 pm', en: 'about 75 pm' }, { de: 'etwa 41 pm', zh: '约 41 pm', en: 'about 41 pm' }, { de: 'etwa 133 pm', zh: '约 133 pm', en: 'about 133 pm' }],
      answer: 0,
      explain: { de: 'r⁺ = (√2 − 1) · 181 pm ≈ 75 pm. Die Werte 41 pm und 133 pm gehören zu den Grenzen für Tetraeder und Würfel.', zh: 'r⁺ = (√2 − 1) · 181 pm ≈ 75 pm。41 pm 和 133 pm 分别对应四面体和立方体的临界值。', en: 'r⁺ = (√2 − 1) · 181 pm ≈ 75 pm. The values 41 pm and 133 pm belong to the limits for tetrahedron and cube.' }
    },
    {
      q: { de: 'KCl hat r⁺/r⁻ ≈ 0,76 und unter Normalbedingungen KZ 6. Was folgt daraus?', zh: 'KCl 的 r⁺/r⁻ ≈ 0.76，常温常压下配位数为 6。由此可以得出什么？', en: 'KCl has r⁺/r⁻ ≈ 0.76 and, under normal conditions, CN 6. What follows?' },
      options: [
        { de: 'Die Faustregel ist nur eine Abschätzung: Sie würde hier KZ 8 vorhersagen.', zh: '经验规则只是一种估计：它在这里会预测配位数 8。', en: 'The rule of thumb is only an estimate: it would predict CN 8 here.' },
        { de: 'Das Kation klappert bei KZ 6 in der Lücke.', zh: '配位数为 6 时阳离子在空隙中晃动。', en: 'At CN 6 the cation rattles in the gap.' },
        { de: 'Die Faustregel sagt hier KZ 6 voraus.', zh: '经验规则在这里预测配位数 6。', en: 'The rule of thumb predicts CN 6 here.' }
      ],
      answer: 0,
      explain: { de: '0,76 liegt über 0,732, die Regel sagt also KZ 8. Klappern gibt es bei KZ 6 nur unter 0,414.', zh: '0.76 大于 0.732，所以规则预测配位数 8。配位数 6 时只有低于 0.414 才会晃动。', en: '0.76 is above 0.732, so the rule says CN 8. At CN 6 rattling only occurs below 0.414.' }
    }
  ],
  ledger: [
    { v: 0.56, calc: () => 102 / 181, note: 'NaCl ratio' },
    { v: 0.92, calc: () => 167 / 181, note: 'CsCl ratio' },
    { v: 0.40, calc: () => 74 / 184, note: 'ZnS ratio' },
    { v: 0.76, calc: () => 138 / 181, note: 'KCl ratio' },
    { v: 0.225, calc: () => Math.sqrt(6) / 2 - 1, note: 'tetrahedron limit' },
    { v: 0.414, calc: () => Math.SQRT2 - 1, note: 'octahedron limit' },
    { v: 0.732, calc: () => Math.sqrt(3) - 1, note: 'cube limit' },
    { v: 75, calc: () => (Math.SQRT2 - 1) * 181, note: 'smallest cation in octahedron, pm' },
    { v: 41, calc: () => (Math.sqrt(6) / 2 - 1) * 181, note: 'tetrahedron limit, pm' },
    { v: 133, calc: () => (Math.sqrt(3) - 1) * 181, note: 'cube limit, pm' }
  ]
});
