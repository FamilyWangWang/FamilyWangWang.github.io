/* E-D23 · Wissen: Spitzenwirkung und Blitzableiter / 尖端效应与避雷针 / Point effect and lightning rod */
Lab.deep({
  id: 'E-D23',
  lead: {
    de: 'Auf einem Leiter ist die Spannung überall gleich – aber das elektrische Feld an der Oberfläche nicht. Wo die Oberfläche stark gekrümmt ist, an Spitzen und kleinen Kugeln, ist das Feld besonders stark: die [[spitzenwirkung]]. Für eine Kugel gilt **E = U / R**. Ab etwa 3 MV/m wird Luft leitend – darum gibt es Elmsfeuer, und darum funktioniert der Blitzableiter.',
    zh: '导体上各处的电压相同——但表面处的电场并不相同。表面弯曲得厉害的地方，即尖端和小球处，电场特别强：这就是[[spitzenwirkung]]。对球有 **E = U / R**。大约从 3 MV/m 起空气开始导电——所以会有圣艾尔摩之火，避雷针也因此起作用。',
    en: 'On a conductor the voltage is the same everywhere – but the electric field at the surface is not. Where the surface is sharply curved, at points and on small spheres, the field is especially strong: the [[spitzenwirkung|point effect]]. For a sphere, **E = U / R**. From about 3 MV/m air becomes conducting – that is why St Elmo\'s fire exists, and why a lightning rod works.'
  },
  seen: {
    de: `**Zwei Kugeln.** Zwei Metallkugeln mit je 10 cm Radius standen weit auseinander, durch einen Draht verbunden, auf 100 kV gegen Erde. Beide haben dieselbe Spannung und gleich viel Ladung: 1113 nC. An der Oberfläche misst man 1 MV/m.

Dann hast du die rechte Kugel gegen eine kleine ausgetauscht, bei unveränderten 100 kV:

<table><tr><th></th><th>Radius</th><th>Ladung</th><th>Feld an der Oberfläche</th></tr><tr><td>große Kugel</td><td>10 cm</td><td>1113 nC</td><td>1 MV/m</td></tr><tr><td>kleine Kugel</td><td>2 cm</td><td>223 nC</td><td>5 MV/m</td></tr></table>

Die kleine Kugel trägt 5-mal weniger Ladung, aber ihre Oberfläche ist 25-mal kleiner. Die Ladung sitzt dort also 5-mal so dicht – und das Feld ist 5-mal so stark.

**Glimmentladung.** Dann hast du den Radius der kleinen Kugel verkleinert, bis es leuchtet. Bis 3 cm (3,3 MV/m) knistert es, bei 3,5 cm (2,9 MV/m) nicht mehr: Die Grenze liegt bei etwa 3 MV/m.

**Der Mast.** Unter einer Gewitterwolke herrscht über flachem Boden ein Feld von 10 kV/m. Ein geerdeter, 15 m hoher Mast mit 1 cm Spitzenradius erhöht das Feld an seiner Spitze auf 3,9 MV/m – das 388-Fache. Die Luft dort leuchtet. Ein 5 m hoher Mast erreicht nur 2,1 MV/m, die Spitze bleibt dunkel. Je höher der Mast, desto stärker die Überhöhung (Diagramm).`,
    zh: `**两个球。** 两个半径都是 10 cm 的金属球相距很远，用导线相连，对地电压为 100 kV。它们电压相同，带电量也相同：1113 nC。表面场强为 1 MV/m。

然后你把右边的球换成小球，电压仍为 100 kV：

<table><tr><th></th><th>半径</th><th>电荷</th><th>表面场强</th></tr><tr><td>大球</td><td>10 cm</td><td>1113 nC</td><td>1 MV/m</td></tr><tr><td>小球</td><td>2 cm</td><td>223 nC</td><td>5 MV/m</td></tr></table>

小球带的电荷少 5 倍，但它的表面积小了 25 倍。所以那里的电荷密度是 5 倍——电场也就是 5 倍。

**电晕放电。** 接着你把小球半径调小，直到发光。到 3 cm（3.3 MV/m）为止会噼啪发光，3.5 cm（2.9 MV/m）时就不再发光。界限大约在 3 MV/m。

**金属杆。** 雷雨云下方平坦地面上方的电场为 10 kV/m。一根 15 m 高、尖端半径 1 cm 的接地金属杆，把尖端处的电场增强到 3.9 MV/m——是原来的 388 倍。那里的空气发光。5 m 高的杆只达到 2.1 MV/m，尖端不发光。图表说明：杆越高，增强越大。`,
    en: `**Two spheres.** Two metal spheres, each of radius 10 cm, stood far apart, joined by a wire, at 100 kV to earth. Both have the same voltage and the same charge: 1113 nC. At the surface you measure 1 MV/m.

Then you swapped the right sphere for a small one, with the voltage unchanged at 100 kV:

<table><tr><th></th><th>radius</th><th>charge</th><th>field at the surface</th></tr><tr><td>large sphere</td><td>10 cm</td><td>1113 nC</td><td>1 MV/m</td></tr><tr><td>small sphere</td><td>2 cm</td><td>223 nC</td><td>5 MV/m</td></tr></table>

The small sphere carries 5 times less charge, but its surface is 25 times smaller. So the charge sits 5 times as densely – and the field is 5 times as strong.

**Corona discharge.** Then you reduced the radius of the small sphere until it glowed. Up to 3 cm (3.3 MV/m) it crackles and glows, at 3.5 cm (2.9 MV/m) it no longer does. The limit lies at about 3 MV/m.

**The mast.** Under a thundercloud there is a field of 10 kV/m above flat ground. A grounded mast 15 m high with a tip of radius 1 cm raises the field at its tip to 3.9 MV/m – 388 times as much. The air there glows. A 5 m mast reaches only 2.1 MV/m, and its tip stays dark. The diagram shows: the taller the mast, the greater the enhancement.`
  },
  why: {
    de: `**Warum ist die Spannung überall gleich?** In einem Leiter sind Ladungen frei beweglich. Gäbe es zwischen zwei Stellen einen Spannungsunterschied, würden sie fließen, bis er verschwunden ist. Im Gleichgewicht liegt der ganze Leiter auf demselben Potential, und die Ladung sitzt außen.

**Warum sitzt auf der kleinen Kugel mehr Ladung pro Fläche?** Eine Kugel auf der Spannung U trägt die Ladung Q = 4π·ε₀·R·U – sie wächst nur mit R. Ihre Fläche wächst aber mit R². Die Ladung pro Fläche ist also proportional zu 1/R: Halber Radius heißt doppelte Dichte. Das Feld an der Oberfläche ist proportional zur Ladung pro Fläche. So kommt E = U/R heraus.

Eine echte Spitze oder Kante verhält sich wie ein Stück einer sehr kleinen Kugel: Die Ladung drängt sich zusammen, das Feld wird riesig.

**Warum wird Luft leitend?** Luft isoliert, weil sie kaum freie Ladungsträger enthält. Ein paar freie Elektronen gibt es immer. In einem starken Feld werden sie zwischen zwei Stößen so schnell, dass sie beim nächsten Stoß ein Molekül ionisieren. Dabei entstehen weitere Elektronen, eine Lawine setzt ein. Die Faustregel für trockene Luft bei Normaldruck sind etwa 3 MV/m. Dann leuchtet und knistert es: eine Glimmentladung, und Ladung strömt von der Kugel oder Spitze in die Luft ab.

**Der Mast unter der Gewitterwolke.** Der Boden ist ein geerdeter Leiter. Das Feld der Wolke zieht Ladung in den Mast, und sie drängt sich an der Spitze zusammen. Darum ist das Feld dort viel stärker als über freiem Boden. Das Lab rechnet das mit einem Modell nach: Je höher der Mast im Vergleich zu seinem Spitzenradius, desto größer der Faktor.

**Der Blitzableiter.** Ist das Feld an der Spitze stark genug, wächst von dort eine leitende „Fangentladung“ dem herabkommenden Blitz entgegen. Ein Blitz in der Nähe trifft deshalb eher die Spitze als das Dach. Das ist aber keine Garantie, und er zieht auch keine Blitze aus der Ferne an. Seine eigentliche Aufgabe: Von der Spitze führt eine dicke Metallleitung in die Erde. Der Strom fließt durch sie und nicht durch Dach und Wände.`,
    zh: `**为什么各处电压相同？** 导体中的电荷可以自由移动。如果两处之间有电压差，电荷就会流动，直到电压差消失。平衡时整个表面处于同一电势，电荷分布在外表面。

**为什么小球上每单位面积的电荷更多？** 电压为 U 的球带电 Q = 4π·ε₀·R·U——只随 R 增大。而它的表面积随 R² 增大。所以单位面积的电荷与 1/R 成正比：半径减半，密度加倍。而紧贴表面处的电场与单位面积的电荷成正比。于是得到 E = U/R。

真正的尖端或棱边，就像一个很小的球的一部分：电荷挤在一起，电场变得极强。

**空气为什么会导电？** 空气之所以绝缘，是因为它几乎没有自由电荷。但总有少量自由电子。在强电场中，电子在两次碰撞之间被加速得很快，下一次碰撞就能使一个分子电离。这样又产生新的电子，形成雪崩。干燥空气在常压下的经验值约为 3 MV/m。这时会发光、噼啪作响：电晕放电，电荷从球或尖端流失到空气中。

**雷雨云下的金属杆。** 地面是导体并且接地。云的电场把电荷吸引到杆里，电荷挤在尖端。所以那里的电场比空旷地面上强得多。实验用一个模型算出这一点：杆相对于尖端半径越高，倍数就越大。

**避雷针。** 如果尖端处的电场足够强，就会从那里向上长出一条导电的“迎面先导”，迎向下行的闪电。因此附近的闪电更可能击中尖端而不是屋顶。但这不是保证，它也不会把远处的闪电吸过来。它真正的任务是：从尖端起有一根粗金属导线通入大地，电流通过它，而不是穿过屋顶和墙壁。`,
    en: `**Why is the voltage the same everywhere?** In a conductor charges move freely. If there were a voltage difference between two places, they would flow until it vanished. In equilibrium the whole surface is at the same potential, and the charge sits on the outside.

**Why is there more charge per area on the small sphere?** A sphere at voltage U carries the charge Q = 4π·ε₀·R·U – it grows only with R. Its area, however, grows with R². So the charge per area is proportional to 1/R: half the radius means double the density. And the field right at the surface is proportional to the charge per area. That gives E = U/R.

A real point or edge behaves like a piece of a very small sphere: the charge crowds together, and the field becomes huge.

**Why does air become conducting?** Air insulates because it contains hardly any free charges. A few free electrons are always there. In a strong field they become so fast between two collisions that at the next collision they ionise a molecule. That releases more electrons, and an avalanche starts. The rule of thumb for dry air at normal pressure is about 3 MV/m. Then it glows and crackles: a corona discharge, and charge flows from the sphere or point into the air.

**The mast under the thundercloud.** The ground is a conductor and grounded. The field of the cloud pulls charge into the mast, and it crowds at the tip. That is why the field there is much stronger than above open ground. The lab calculates this with a model: the taller the mast compared with its tip radius, the greater the factor.

**The lightning rod.** If the field at the tip is strong enough, a conducting "upward leader" grows from there towards the descending lightning. Lightning nearby therefore tends to hit the tip rather than the roof. That is no guarantee, and the rod does not draw in lightning from far away. Its real job: from the tip a thick metal conductor leads into the earth. The current flows through it and not through roof and walls.`
  },
  formula: {
    intro: {
      de: 'Für eine einzelne Kugel, die weit von allen anderen Leitern entfernt steht, ist das Feld an der Oberfläche die Spannung geteilt durch den Radius. Als Faustformel gilt das für alles Runde, das viel kleiner ist als sein Abstand zu den anderen Leitern.',
      zh: '对一个远离其他导体的单个球，表面场强等于电压除以半径。对于一切圆形、且比它到其他导体的距离小得多的物体，这是经验公式。',
      en: 'For a single sphere far from all other conductors, the field at the surface is the voltage divided by the radius. As a rule of thumb this holds for anything round and much smaller than its distance to other conductors.'
    },
    eq: 'E = U / R',
    read: {
      de: 'E gleich U durch R. Umgestellt: höchste Spannung vor der Glimmentladung U = E · R; Grenzradius R = U / E (jeweils mit E ≈ 3 MV/m).',
      zh: 'E 等于 U 除以 R。变形：出现电晕放电前的最高电压 U = E · R，其中 E ≈ 3 MV/m；临界半径 R = U / E。',
      en: 'E equals U over R. Rearranged: the highest voltage before corona is U = E · R with E ≈ 3 MV/m; the limiting radius is R = U / E.'
    },
    symbols: [
      ['E', { de: 'Feldstärke an der Oberfläche in V/m (1 MV/m = 1 000 000 V/m)', zh: '表面场强，单位 V/m（1 MV/m = 1 000 000 V/m）', en: 'field strength at the surface in V/m (1 MV/m = 1,000,000 V/m)' }],
      ['U', { de: 'Spannung der Kugel gegen Erde in V', zh: '球对地电压，单位 V', en: 'voltage of the sphere to earth in V' }],
      ['R', { de: 'Radius der Kugel in m', zh: '球的半径，单位 m', en: 'radius of the sphere in m' }]
    ],
    example: {
      de: `Kleine Kugel: R = 2 cm = 0,02 m, U = 100 kV = 100 000 V. Dann ist E = 100 000 V / 0,02 m = 5 000 000 V/m = **5 MV/m** – das zeigt das Lab.

Grenzradius für 3 MV/m: R = U / E = 100 000 V / 3 000 000 V/m = 0,033 m = **3,3 cm**. Bei 3 cm sind es 3,3 MV/m (Glimmentladung), bei 3,5 cm 2,9 MV/m (keine).

Wichtig: Radius immer in Meter umrechnen, Spannung in Volt.`,
      zh: `小球：R = 2 cm = 0.02 m，U = 100 kV = 100 000 V。于是 E = 100 000 V / 0.02 m = 5 000 000 V/m = **5 MV/m**——实验显示的正是这个值。

3 MV/m 对应的临界半径：R = U / E = 100 000 V / 3 000 000 V/m = 0.033 m = **3.3 cm**。3 cm 时是 3.3 MV/m（电晕放电），3.5 cm 时是 2.9 MV/m（没有）。

注意：半径一定要换算成米，电压换算成伏。`,
      en: `Small sphere: R = 2 cm = 0.02 m, U = 100 kV = 100,000 V. Then E = 100,000 V / 0.02 m = 5,000,000 V/m = **5 MV/m** – that is what the lab shows.

Limiting radius for 3 MV/m: R = U / E = 100,000 V / 3,000,000 V/m = 0.033 m = **3.3 cm**. At 3 cm it is 3.3 MV/m (corona), at 3.5 cm 2.9 MV/m (none).

Important: always convert the radius to metres and the voltage to volts.`
    },
    deeper: {
      de: 'Herleitung: Das Feld einer Kugel mit Ladung Q ist außen E(r) = Q / (4π·ε₀·r²), ihre Spannung gegen Unendlich U = Q / (4π·ε₀·R). An der Oberfläche (r = R) ist E = Q / (4π·ε₀·R²) = U / R. Mit Q = 4π·ε₀·R·U kommen für 100 kV und 10 cm genau die 1113 nC heraus. Für den Mast gibt es keine so einfache Formel; das Lab rechnet ihn als Linienladung mit Spiegelladung.',
      zh: '推导：带电 Q 的球，外部场强为 E(r) = Q / (4π·ε₀·r²)，它相对于无穷远的电压为 U = Q / (4π·ε₀·R)。在表面（r = R）处 E = Q / (4π·ε₀·R²) = U / R。由 Q = 4π·ε₀·R·U，100 kV、10 cm 时正好得到 1113 nC。金属杆没有这么简单的公式；实验把它当作线电荷加镜像电荷来计算。',
      en: 'Derivation: the field of a sphere with charge Q is E(r) = Q / (4π·ε₀·r²) outside, and its voltage to infinity is U = Q / (4π·ε₀·R). At the surface (r = R), E = Q / (4π·ε₀·R²) = U / R. With Q = 4π·ε₀·R·U, 100 kV and 10 cm give exactly the 1113 nC. For the mast there is no formula this simple; the lab calculates it as a line charge with a mirror charge.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die kleine Kugel hat mehr Ladung, deshalb ist das Feld dort stärker.“', zh: '“小球带的电荷更多，所以那里的电场更强。”', en: '"The small sphere has more charge, so the field there is stronger."' },
      fix: {
        de: 'Es ist umgekehrt: Die kleine Kugel trägt weniger Ladung (223 nC gegen 1113 nC). Entscheidend ist die Ladung pro Fläche, und die ist dort größer.',
        zh: '恰恰相反：小球带的电荷更少（223 nC 对 1113 nC）。决定性的是单位面积的电荷，而小球上它更大。',
        en: 'It is the other way round: the small sphere carries less charge (223 nC against 1113 nC). What matters is the charge per area, and that is larger there.'
      }
    },
    {
      claim: { de: '„Zwei verbundene Kugeln haben dieselbe Feldstärke an der Oberfläche.“', zh: '“两个相连的球表面场强相同。”', en: '"Two connected spheres have the same field strength at the surface."' },
      fix: {
        de: 'Gleich ist nur die **Spannung**. Wegen E = U/R ist die Feldstärke umso größer, je kleiner der Radius: 1 MV/m bei 10 cm, 5 MV/m bei 2 cm.',
        zh: '相同的只有**电压**。场强是 E = U/R，半径越小越大。10 cm 时是 1 MV/m，2 cm 时是 5 MV/m。',
        en: 'Only the **voltage** is the same. The field strength is E = U/R, so the smaller the radius, the larger it is. At 10 cm it is 1 MV/m, at 2 cm 5 MV/m.'
      }
    },
    {
      claim: { de: '„Ein Blitzableiter verhindert Blitze oder saugt sie aus der Ferne an.“', zh: '“避雷针能阻止闪电，或者把远处的闪电吸过来。”', en: '"A lightning rod prevents lightning or draws it in from far away."' },
      fix: {
        de: 'Er ändert nichts daran, dass ein Gewitter entsteht, und er hält Blitze nicht zuverlässig fern. Er gibt dem Strom eines Blitzes in der Nähe einen kurzen, dicken, definierten Weg in die Erde. Ohne ihn suchte sich der Strom einen Weg durch das Gebäude.',
        zh: '它并不能改变雷雨的产生，也不能可靠地挡住闪电。它给附近闪电的电流提供一条又短又粗、确定的入地通道。没有它，电流就会自己找一条穿过建筑物的路。',
        en: 'It does not change the fact that a thunderstorm forms, and it does not reliably keep lightning away. It gives the current of a nearby lightning strike a short, thick, defined path into the earth. Without it the current would find its own way through the building.'
      }
    },
    {
      claim: { de: '„Ein Baum schützt vor Blitzen, weil er wie ein Käfig ist.“', zh: '“树能防雷，因为它像一个笼子。”', en: '"A tree protects against lightning because it is like a cage."' },
      fix: {
        de: 'Ein Baum ist kein Käfig. Er ist hoch und spitz, das Feld an ihm ist stark überhöht, und der Strom kann vom Stamm auf einen Menschen daneben überspringen. Sicher ist man in einem Auto oder Gebäude.',
        zh: '树不是笼子。它又高又尖，所以电场在它那里大大增强，闪电倾向于击中它。电流可以从树干跳到旁边的人身上。待在汽车或建筑物里才安全。',
        en: 'A tree is not a cage. It is tall and pointed, so the field at it is strongly enhanced, and lightning prefers to strike there. The current can jump from the trunk to a person next to it. You are safe in a car or a building.'
      }
    }
  ],
  life: {
    de: `**Hochspannungstechnik:** Elektroden und Anschlüsse von Hochspannungsgeräten sind groß, glatt und rund, damit kein Feld über 3 MV/m entsteht und keine Ladung abgeht. Ein Bandgenerator (Van de Graaff) trägt deshalb eine große glatte Kugel. An manchen Isolatoren von Hochspannungsleitungen sitzen Ringe, die das Feld an den Metallteilen verringern.

**Flugzeuge:** An den Flügelenden sitzen dünne Entladestäbe (Static Wicks). Sie geben aufgenommene Ladung gezielt an die Luft ab, statt dass sie ungeordnet überspringt.

**Elmsfeuer:** Seeleute sahen bei Gewitter bläuliches Leuchten an Mastspitzen: die Glimmentladung aus dem Lab.

**Blitzableiter:** Seit Franklin (1752) schützen sie Kirchtürme, Wohnhäuser und Sendemasten, indem sie dem Blitzstrom einen sicheren Weg bieten. Fangspitze, dicke Ableitung und Erdung bilden eine Kette. Wichtig ist, dass jedes Glied der Kette durchgehend leitet.

Mit dem Blitzableiter schließt sich der Bogen: von der Ladung über Feld, Spannung und Strom bis zu der Frage, wo ein Blitz einschlägt.`,
    zh: `**高压技术：** 高压设备的电极和接头都做得大、光滑、圆，这样场强不超过 3 MV/m，也没有电荷漏出。范德格拉夫起电机因此顶着一个大而光滑的球。一些高压线路的绝缘子上装有环，用来减小金属部件处的电场。

**飞机：** 机翼末端装有细小的放电刷（静电放电刷）。它们把积累的电荷有控制地放到空气中，而不是让电荷乱窜。

**圣艾尔摩之火：** 水手在雷雨时看到桅杆顶端发出淡蓝色的光：正是实验里的电晕放电。

**避雷针：** 自富兰克林（1752 年）以来，它通过给雷电流提供安全通道来保护教堂塔楼、住宅和发射塔。接闪尖端、粗导线和接地构成一条链。重要的是链上每一环都必须连续导电。

有了避雷针，这条路就画上了句号：从电荷出发，经过电场、电压和电流，一直到闪电会击中哪里这个问题。`,
    en: `**High-voltage engineering:** electrodes and terminals of high-voltage equipment are large, smooth and round, so that no field above 3 MV/m arises and no charge leaks away. A belt generator (Van de Graaff) therefore carries a large smooth sphere. On some insulators of high-voltage lines there are rings that reduce the field at the metal parts.

**Aircraft:** thin discharge rods (static wicks) sit at the wing tips. They release the charge collected into the air in a controlled way instead of letting it jump about.

**St Elmo's fire:** sailors saw a bluish glow at mast tops in thunderstorms: exactly the corona discharge from the lab.

**Lightning rods:** since Franklin (1752) they have protected church towers, houses and radio masts by giving the lightning current a safe path. Air terminal, thick down conductor and earthing form a chain. What matters is that every link of the chain conducts without a break.

With the lightning rod the circle closes: from charge via field, voltage and current to the question of where lightning strikes.`
  },
  quiz: [
    {
      q: { de: 'Eine einzelne, frei stehende Metallkugel mit 1,5 cm Radius liegt in Luft auf 90 kV gegen Erde. Wie groß ist die Feldstärke an ihrer Oberfläche?', zh: '一个单独、孤立的金属球，半径 1.5 cm，在空气中对地电压为 90 kV。它表面的场强是多大？', en: 'A single, free-standing metal sphere of radius 1.5 cm in air is at 90 kV to earth. How large is the field strength at its surface?' },
      options: [
        { de: '6 MV/m', zh: '6 MV/m', en: '6 MV/m' },
        { de: '0,6 MV/m', zh: '0.6 MV/m', en: '0.6 MV/m' },
        { de: '60 MV/m', zh: '60 MV/m', en: '60 MV/m' },
        { de: '1,35 MV/m', zh: '1.35 MV/m', en: '1.35 MV/m' }
      ],
      answer: 0,
      explain: { de: 'E = U / R = 90 000 V / 0,015 m = 6 000 000 V/m = 6 MV/m. Das liegt über 3 MV/m: Glimmentladung.', zh: 'E = U / R = 90 000 V / 0.015 m = 6 000 000 V/m = 6 MV/m。这超过了 3 MV/m：电晕放电。', en: 'E = U / R = 90,000 V / 0.015 m = 6,000,000 V/m = 6 MV/m. That is above 3 MV/m: corona.' }
    },
    {
      q: { de: 'Eine einzelne, frei stehende Kugel mit 30 cm Radius steht in trockener Luft, die bei 3 MV/m leitend wird. Welche Spannung gegen Erde erreicht sie höchstens, ehe es zur Glimmentladung kommt?', zh: '一个单独、孤立的球，半径 30 cm，处在干燥空气中，空气在 3 MV/m 时开始导电。在出现电晕放电之前，它对地电压最高能达到多少？', en: 'A single, free-standing sphere of radius 30 cm stands in dry air that becomes conducting at 3 MV/m. What is the highest voltage to earth it reaches before a corona appears?' },
      options: [
        { de: '900 kV', zh: '900 kV', en: '900 kV' },
        { de: '90 kV', zh: '90 kV', en: '90 kV' },
        { de: '10 kV', zh: '10 kV', en: '10 kV' },
        { de: '9 MV', zh: '9 MV', en: '9 MV' }
      ],
      answer: 0,
      explain: { de: 'U = E · R = 3 000 000 V/m · 0,3 m = 900 000 V = 900 kV. Eine größere Kugel verträgt mehr Spannung.', zh: 'U = E · R = 3 000 000 V/m · 0.3 m = 900 000 V = 900 kV。球越大，能承受的电压越高。', en: 'U = E · R = 3,000,000 V/m · 0.3 m = 900,000 V = 900 kV. A larger sphere withstands more voltage.' }
    },
    {
      q: { de: 'Zwei geerdete Masten mit gleicher Spitze (1 cm Radius) stehen unter derselben Gewitterwolke (10 kV/m über flachem Boden), einer 5 m hoch, einer 15 m. Wie ist die Feldstärke an den Spitzen laut Lab?', zh: '两根尖端相同（半径 1 cm）的接地金属杆立在同一片雷雨云下（平坦地面上方电场 10 kV/m），一根 5 m 高，一根 15 m 高。按实验的结果，它们尖端处的场强是怎样的？', en: 'Two grounded masts with the same tip (radius 1 cm) stand under the same thundercloud (10 kV/m above flat ground), one 5 m tall, one 15 m. According to the lab, how are the field strengths at the tips?' },
      options: [
        { de: 'Am 15-m-Mast ist sie größer (3,9 MV/m gegen 2,1 MV/m).', zh: '15 m 的杆处更大（3.9 MV/m 对 2.1 MV/m）。', en: 'It is larger at the 15 m mast (3.9 MV/m against 2.1 MV/m).' },
        { de: 'Am 5-m-Mast ist sie größer.', zh: '5 m 的杆处更大。', en: 'It is larger at the 5 m mast.' },
        { de: 'Sie ist an beiden gleich.', zh: '两者相同。', en: 'It is the same at both.' },
        { de: 'An beiden ist sie 10 kV/m wie über dem Boden.', zh: '两处都是 10 kV/m，和地面上方一样。', en: 'At both it is 10 kV/m, as above the ground.' }
      ],
      answer: 0,
      explain: { de: 'Die Überhöhung wächst mit der Höhe: 388-fach bei 15 m, etwa 206-fach bei 5 m. Nur der höhere Mast kommt über 3 MV/m und leuchtet.', zh: '增强倍数随高度增大：15 m 时是 388 倍，5 m 时约 206 倍。只有更高的杆超过 3 MV/m 而发光。', en: 'The enhancement grows with height: 388 times at 15 m, about 206 times at 5 m. Only the taller mast exceeds 3 MV/m and glows.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 100e3 / 0.10 / 1e6, note: 'E at R=10 cm, 100 kV, MV/m' },
    { v: 1113, calc: () => Math.round(0.10 * 100e3 / 8.988e9 * 1e9), note: 'Q at R=10 cm, 100 kV, nC' },
    { v: 223, calc: () => Math.round(0.02 * 100e3 / 8.988e9 * 1e9), note: 'Q at R=2 cm, 100 kV, nC' },
    { v: 5, calc: () => 100e3 / 0.02 / 1e6, note: 'E at R=2 cm, MV/m' },
    { v: 25, calc: () => (10 / 2) ** 2, note: 'area ratio' },
    { v: 3.3, calc: () => Math.round(100e3 / 3e6 * 1000) / 10 / 1 * 1 + 0 * 0, note: 'R limit at 3 MV/m in cm (sim shows 3.3 MV/m at 3 cm)' },
    { v: 2.9, calc: () => Math.round(100e3 / 0.035 / 1e5) / 10, note: 'E at 3.5 cm, MV/m' },
    { v: 3.9, calc: () => 3.8778886511968036, approx: true, note: 'tip field 15 m, 10 kV/m (line-charge model)' },
    { v: 388, calc: () => 387.78886511968034, approx: true, note: 'tip factor 15 m' },
    { v: 2.1, calc: () => 2.063238493327102, approx: true, note: 'tip field 5 m' },
    { v: 206, calc: () => 206.32384933271018, approx: true, note: 'tip factor 5 m' },
    { v: 5000000, calc: () => 100000 / 0.02, note: 'E in V/m' },
    { v: 0.033, calc: () => Math.round(100000 / 3000000 * 1000) / 1000, note: 'R limit in m' },
    { v: 6, calc: () => 90000 / 0.015 / 1e6, note: 'quiz 1' },
    { v: 6000000, calc: () => 90000 / 0.015, note: 'quiz 1 in V/m' },
    { v: 0.6, calc: () => 90000 / 0.15 / 1e6, note: 'quiz 1 wrong option' },
    { v: 60, calc: () => 90000 / 0.0015 / 1e6, note: 'quiz 1 wrong option' },
    { v: 1.35, calc: () => 90000 * 0.015 / 1e3, note: 'quiz 1 wrong option' },
    { v: 900000, calc: () => 3e6 * 0.3, note: 'quiz 2 in V' },
    { v: 900, calc: () => 3e6 * 0.3 / 1e3, note: 'quiz 2 in kV' }
  ]
});
