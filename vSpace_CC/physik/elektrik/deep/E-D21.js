/* E-D21 · Wissen: Influenz und Spiegelladung / 静电感应与镜像电荷 / Electrostatic induction and mirror charges */
Lab.deep({
  id: 'E-D21',
  lead: {
    de: 'Ein Leiter enthält frei bewegliche Elektronen. Ein äußeres [[elektrisches_feld|elektrisches Feld]] verschiebt sie, bis das Feld im Inneren des Metalls null ist – das ist die [[influenz|Influenz]]. Über einer geerdeten Metallplatte lässt sich das Ergebnis besonders einfach beschreiben: Das Feld ist dasselbe wie das von +q und einer [[spiegelladung|Spiegelladung]] −q im gleichen Abstand unter der Platte.',
    zh: '导体中含有可以自由移动的电子。外[[elektrisches_feld|电场]]推动它们，直到金属内部的场为零——这就是[[influenz]]。在接地金属板上方，这个结果可以描述得特别简单：电场与 +q 和板下方等距处的[[spiegelladung]] −q 共同产生的电场相同。',
    en: 'A conductor contains freely moving electrons. An external [[elektrisches_feld|electric field]] shifts them until the field inside the metal is zero – this is [[influenz|electrostatic induction]]. Above an earthed metal plate the result can be described particularly simply: the field is the same as that of +q together with a [[spiegelladung|mirror charge]] −q at the same distance below the plate.'
  },
  seen: {
    de: `**Versuch 1: zwei Kugeln.** Die Metallkugeln A und B berühren sich und stehen auf Isolierfüßen; zusammen sind sie neutral. Hältst du den positiven Glasstab links neben A, ziehen seine Ladungen die freien Elektronen an. Sie wandern nach links: Links an A entsteht ein Elektronenüberschuss (−), rechts an B ein Mangel (+). Mehr Elektronen können nicht wandern, sobald ihre eigene Abstoßung die Anziehung des Stabs ausgleicht. Insgesamt wurde keine Ladung erzeugt, nur verschoben.

Trennst du die Kugeln, **während** der Stab in der Nähe ist, und nimmst ihn dann weg, steht in der Anzeige: Kugel A negativ geladen, Kugel B positiv geladen. Die Ladungen sind gleich groß und haben entgegengesetzte Vorzeichen: Ihre Summe ist weiterhin null. Trennst du erst, nachdem der Stab weg ist, kehren die Elektronen vorher gleichmäßig zurück und beide bleiben neutral.

**Versuch 2: Ladung über einer Platte.** Eine Ladung +q = 2 nC schwebt 0,3 m über einer großen geerdeten Metallplatte. Die Erde liefert Elektronen, die sich vor allem direkt unter der Ladung sammeln. Die Flächenladungsdichte σ im Diagramm ist dort am größten (etwa 3,5 nC/m²) und fällt nach außen ab; im seitlichen Abstand ρ = h ist sie nur noch etwa 35 % davon. Zählt man die Influenzladung der ganzen Platte zusammen, kommt genau −2 nC heraus – das zeigt die Anzeige.

Schaltest du die Spiegelladung ein, sitzt −q (−2 nC) 0,3 m **unter** der Plattenoberfläche. Die Anzeige „Kraft zur Platte F“ nennt für verschiedene Höhen (Regler „Höhe über der Platte“) diese Werte:

<table><tr><th>Höhe h</th><th>Abstand 2h</th><th>Kraft F</th></tr><tr><td>0,5 m</td><td>1,0 m</td><td>36 nN</td></tr><tr><td>0,3 m</td><td>0,6 m</td><td>100 nN</td></tr><tr><td>0,15 m</td><td>0,3 m</td><td>400 nN</td></tr><tr><td>0,1 m</td><td>0,2 m</td><td>899 nN</td></tr></table>

Halbe Höhe, vierfache Kraft: Das ist das Abstandsgesetz von Coulomb, nur mit dem Abstand 2h zur Spiegelladung.`,
    zh: `**实验 1：两个球。** 金属球 A 和 B 彼此接触，立在绝缘底座上；两者合起来是中性的。把带正电的玻璃棒放在 A 的左侧时，棒上的电荷吸引自由电子。电子向左移动：A 的左侧出现电子过剩（−），B 的右侧出现电子不足（+）。当电子自身的排斥作用与玻璃棒的吸引作用平衡时，就不会再有更多电子移动。总的来说没有产生电荷，只是电荷被移动了。

如果在玻璃棒靠近的**同时**分开两球，再拿走玻璃棒，显示是：球 A 带负电，球 B 带正电。两者电荷等量异号：总和仍为零。如果在拿走玻璃棒之后才分开，电子事先已均匀地回流，两球都保持中性。

**实验 2：板上方的电荷。** 电荷 +q = 2 nC 悬在一块接地大金属板上方 0.3 m 处。大地提供电子，它们主要聚集在电荷正下方。图表中的面电荷密度 σ 在那里最大（约 3.5 nC/m²），向外逐渐减小；在横向距离 ρ = h 处只有它的约 35 %。把整块板上的感应电荷加起来，恰好是 −2 nC——显示栏中就是这个值。

打开镜像电荷后，−q（−2 nC）位于板面**下方** 0.3 m 处。显示栏“指向金属板的力 F”在不同高度（滑块“离板高度”）给出这些值：

<table><tr><th>高度 h</th><th>距离 2h</th><th>力 F</th></tr><tr><td>0.5 m</td><td>1.0 m</td><td>36 nN</td></tr><tr><td>0.3 m</td><td>0.6 m</td><td>100 nN</td></tr><tr><td>0.15 m</td><td>0.3 m</td><td>400 nN</td></tr><tr><td>0.1 m</td><td>0.2 m</td><td>899 nN</td></tr></table>

高度减半，力变为四倍：这就是库仑的距离定律，只不过距离取的是到镜像电荷的 2h。`,
    en: `**Experiment 1: two spheres.** The metal spheres A and B touch and stand on insulating feet; together they are neutral. When you hold the positive glass rod to the left of A, its charges attract the free electrons. They move to the left: on the left of A an excess of electrons (−) appears, on the right of B a shortage (+). No more electrons can move once their own repulsion balances the attraction of the rod. Altogether no charge was created, only shifted.

If you separate the spheres **while** the rod is near and then take the rod away, the display reads: sphere A negatively charged, sphere B positively charged. The charges are equal in size and opposite in sign: their sum is still zero. If you separate only after the rod has gone, the electrons have already flowed back evenly and both stay neutral.

**Experiment 2: a charge above a plate.** A charge +q = 2 nC hovers 0.3 m above a large earthed metal plate. The earth supplies electrons, which collect mostly right under the charge. The surface charge density σ in the diagram is largest there (about 3.5 nC/m²) and falls off outwards; at a sideways distance ρ = h it is only about 35 % of that. Adding up the induced charge of the whole plate gives exactly −2 nC – the display shows this.

When you switch on the mirror charge, −q (−2 nC) sits 0.3 m **below** the surface of the plate. The display "Force towards the plate F" gives these values for different heights (slider "Height above the plate"):

<table><tr><th>Height h</th><th>Distance 2h</th><th>Force F</th></tr><tr><td>0.5 m</td><td>1.0 m</td><td>36 nN</td></tr><tr><td>0.3 m</td><td>0.6 m</td><td>100 nN</td></tr><tr><td>0.15 m</td><td>0.3 m</td><td>400 nN</td></tr><tr><td>0.1 m</td><td>0.2 m</td><td>899 nN</td></tr></table>

Half the height, four times the force: this is Coulomb's law of distance, only with the distance 2h to the mirror charge.`
  },
  why: {
    de: `In einem Metall sind die Atomrümpfe fest, die Leitungselektronen aber frei beweglich. Solange im Metall ein Feld herrscht, wirkt auf jedes Elektron eine Kraft, und es bewegt sich. Das geht nur so lange, bis die verschobenen Ladungen ein Gegenfeld aufgebaut haben, das das äußere Feld im Inneren genau aufhebt. Im Gleichgewicht gilt deshalb: **Im Inneren eines Leiters ist E = 0**, und die Ladungen sitzen an der Oberfläche.

Daraus folgt eine zweite Regel. Hätte das Feld an der Oberfläche einen Anteil **längs** der Fläche, würde er die Elektronen weiterschieben. Im Gleichgewicht bleibt nur der Anteil **senkrecht** zur Oberfläche. Deshalb treffen Feldlinien immer senkrecht auf einen Leiter, und die Oberfläche ist eine Äquipotentialfläche.

Bei der Platte nutzt man das so: Zwei Ladungen +q und −q im Abstand 2h haben eine Symmetrieebene genau in der Mitte. Auf dieser Ebene steht das Feld überall senkrecht – genau die Bedingung, die die Metalloberfläche erfüllen muss. Das Feld der echten Anordnung über der Platte erfüllt dieselben Bedingungen wie das dieses Paares im oberen Halbraum. Ein solches Feld ist eindeutig bestimmt; also **ist** es das Feld des Paares. Das ist die Methode der Spiegelladung.

Zwei Grenzen gehören dazu. Die Spiegelladung liegt außerhalb des Feldgebiets und ist nur ein Rechenmittel: **Unter** der Platte, im Metall, ist das Feld null, nicht das des Paares. Und die Kraft auf +q ist die Kraft der echten Influenzladung der Platte; sie stimmt mit der Coulombkraft zur Spiegelladung überein, ohne dass dort etwas säße.

Ein Alltagsbild: Eine Metallplatte verhält sich gegenüber der Ladung wie ein Spiegel gegenüber einer Kerze – du siehst ein Bild hinter der Fläche, obwohl dort nichts brennt.`,
    zh: `金属中的原子实是固定的，而传导电子可以自由移动。只要金属内部有电场，每个电子都受到力而移动。这个过程只会持续到被移动的电荷建立起反向电场，在内部恰好抵消外电场。因此平衡时：**导体内部 E = 0**，电荷位于表面。

由此得到第二条规则。如果表面的场有**沿**表面的分量，它会继续推动电子。平衡时只剩**垂直**于表面的分量。因此电场线总是垂直地射到导体上，导体表面是一个等势面。

对于金属板，这样利用：相距 2h 的两个电荷 +q 和 −q 在正中间有一个对称平面。在这个平面上，电场处处垂直——正是金属表面必须满足的条件。板上方真实装置的电场与这对电荷在上半空间的电场满足相同的条件。满足这些条件的电场是唯一确定的，所以它**就是**这对电荷的电场。这就是镜像电荷法。

还有两点限制。镜像电荷位于电场所在区域之外，只是计算工具：板的**下方**即金属内部，场为零，并不是这对电荷的电场。+q 所受的力是板上真实感应电荷的作用力；它与指向镜像电荷的库仑力相等，但那里并没有任何东西。

日常类比：金属板对电荷来说，就像镜子对蜡烛——你在镜面后面看到一个像，尽管那里什么也没有燃烧。`,
    en: `In a metal the ion cores are fixed, but the conduction electrons move freely. As long as there is a field in the metal, a force acts on every electron and it moves. This continues only until the displaced charges have built up a counter-field that exactly cancels the external field inside. So in equilibrium: **inside a conductor E = 0**, and the charges sit on the surface.

A second rule follows. If the field at the surface had a component **along** the surface, it would push the electrons further. In equilibrium only the component **perpendicular** to the surface remains. This is why field lines always meet a conductor perpendicularly, and the surface is an equipotential surface.

For the plate this is used as follows: two charges +q and −q at a distance 2h have a plane of symmetry exactly in the middle. On this plane the field is perpendicular everywhere – exactly the condition the metal surface must satisfy. The field of the real arrangement above the plate meets the same conditions as that of this pair in the upper half-space. Such a field is uniquely determined; so it **is** the field of the pair. This is the method of mirror charges.

Two limits come with it. The mirror charge lies outside the region of the field and is only a calculation tool: **below** the plate, inside the metal, the field is zero, not that of the pair. And the force on +q is the force of the real induced charge of the plate; it equals the Coulomb force towards the mirror charge, although nothing sits there.

An everyday picture: for the charge, a metal plate behaves like a mirror for a candle – you see an image behind the surface although nothing burns there.`
  },
  formula: {
    intro: {
      de: 'Die Anziehungskraft zwischen +q und der geerdeten Platte ist die Coulombkraft zwischen +q und der Spiegelladung −q im Abstand 2h.',
      zh: '+q 与接地金属板之间的吸引力，就是 +q 与相距 2h 的镜像电荷 −q 之间的库仑力。',
      en: 'The attraction between +q and the earthed plate is the Coulomb force between +q and the mirror charge −q at the distance 2h.'
    },
    eq: 'F = q² / (4π·ε₀·(2h)²) = k · q² / (2h)²',
    read: {
      de: 'F gleich q Quadrat durch vier Pi Epsilon null mal zwei h zum Quadrat.',
      zh: 'F 等于 q 的平方，除以四倍圆周率、ε₀ 以及两倍 h 的平方的乘积。',
      en: 'F equals q squared over four pi epsilon zero times two h squared.'
    },
    symbols: [
      ['F', { de: 'Anziehungskraft zur Platte in Newton (N)', zh: '指向板的吸引力，单位牛顿（N）', en: 'attraction towards the plate in newtons (N)' }],
      ['q', { de: 'Ladung über der Platte in Coulomb (C)', zh: '板上方的电荷，单位库仑（C）', en: 'charge above the plate in coulombs (C)' }],
      ['h', { de: 'Höhe der Ladung über der Platte in Metern (m)', zh: '电荷到板的高度，单位米（m）', en: 'height of the charge above the plate in metres (m)' }],
      ['k', { de: 'k = 1/(4π·ε₀) ≈ 8,99 · 10⁹ N·m²/C²', zh: 'k = 1/(4π·ε₀) ≈ 8.99 × 10⁹ N·m²/C²', en: 'k = 1/(4π·ε₀) ≈ 8.99 × 10⁹ N·m²/C²' }]
    ],
    example: {
      de: `q = 2 nC = 2 · 10⁻⁹ C, h = 0,3 m, also 2h = 0,6 m:

F = 8,99 · 10⁹ N·m²/C² · (2 · 10⁻⁹ C)² / (0,6 m)² = 8,99 · 10⁹ · 4 · 10⁻¹⁸ / 0,36 N ≈ 1,0 · 10⁻⁷ N = **100 nN**.

Bei h = 0,15 m ist 2h = 0,3 m, der Nenner (0,3 m)² = 0,09 m² ist ein Viertel so groß, also F ≈ **400 nN**. Verdoppelst du q bei gleicher Höhe, wird F viermal so groß, denn q kommt im Quadrat vor: Mit der Ladung wächst auch die Influenzladung.`,
      zh: `q = 2 nC = 2 × 10⁻⁹ C，h = 0.3 m，所以 2h = 0.6 m：

F = 8.99 × 10⁹ N·m²/C² × (2 × 10⁻⁹ C)² / (0.6 m)² = 8.99 × 10⁹ × 4 × 10⁻¹⁸ / 0.36 N ≈ 1.0 × 10⁻⁷ N = **100 nN**。

h = 0.15 m 时，2h = 0.3 m，分母 (0.3 m)² = 0.09 m² 只有原来的四分之一，所以 F ≈ **400 nN**。在同样高度把 q 加倍，F 变为四倍，因为 q 以平方形式出现：电荷变大，感应电荷也随之变大。`,
      en: `q = 2 nC = 2 × 10⁻⁹ C, h = 0.3 m, so 2h = 0.6 m:

F = 8.99 × 10⁹ N·m²/C² × (2 × 10⁻⁹ C)² / (0.6 m)² = 8.99 × 10⁹ × 4 × 10⁻¹⁸ / 0.36 N ≈ 1.0 × 10⁻⁷ N = **100 nN**.

At h = 0.15 m, 2h = 0.3 m, the denominator (0.3 m)² = 0.09 m² is a quarter as large, so F ≈ **400 nN**. If you double q at the same height, F becomes four times as large, because q appears squared: with the charge, the induced charge grows too.`
    },
    deeper: {
      de: 'Warum nicht F = q · q / (4πε₀ · h²)? Weil die Influenzladung der Platte die Ladung −q nicht an einem Punkt im Abstand h konzentriert, sondern verteilt: Die einzelnen Anteile liegen schräg und teils weit weg. Aufsummiert über die ganze Platte ergibt sich dieselbe Kraft wie von einer Punktladung −q im Abstand 2h. Über das Labor hinaus (dort nicht zu sehen): Die Arbeit, um +q aus der Höhe h bis ins Unendliche zu heben, ist ∫F dh = k·q²/(4h): bei q = 2 nC und h = 0,3 m etwa 3,0 · 10⁻⁸ J = 30 nJ. Die Energie der Anordnung ist also −k·q²/(4h). Ein echtes Paar +q, −q im Abstand 2h hätte −k·q²/(2h) (60 nJ Trennarbeit), doppelt so viel, denn sein Feld füllt den ganzen Raum; das Feld über der Platte füllt nur den oberen Halbraum, also die halbe Feldenergie.',
      zh: '为什么不是 F = q · q / (4πε₀ · h²)？因为板上的感应电荷 −q 并不集中在距离 h 的一点，而是分散分布：各部分斜向、有的还很远。对整块板求和，得到的力与距离 2h 处一个点电荷 −q 的力相同。以下超出实验所示：把 +q 从高度 h 移到无穷远所需的功为 ∫F dh = k·q²/(4h)：q = 2 nC、h = 0.3 m 时约为 3.0 × 10⁻⁸ J = 30 nJ。因此该装置的能量为 −k·q²/(4h)。相距 2h 的真实电荷对 +q、−q 的能量为 −k·q²/(2h)（分离需做功 60 nJ），是前者的两倍，因为它的电场充满整个空间；板上方的电场只占上半空间，所以电场能只有一半。',
      en: 'Why not F = q · q / (4πε₀ · h²)? Because the induced charge of the plate does not concentrate −q at one point at the distance h, but spreads it out: the individual parts lie at an angle and partly far away. Summed over the whole plate they give the same force as a point charge −q at the distance 2h. Beyond the lab (not shown there): the work needed to lift +q from the height h to infinity is ∫F dh = k·q²/(4h): for q = 2 nC and h = 0.3 m about 3.0 × 10⁻⁸ J = 30 nJ. So the energy of the arrangement is −k·q²/(4h). A real pair +q, −q at the distance 2h would have −k·q²/(2h) (60 nJ to separate), twice as much, because its field fills all of space; the field above the plate fills only the upper half-space, so it holds half the field energy.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Glasstab muss die Kugel berühren, sonst kann sie nichts abbekommen.“', zh: '“玻璃棒必须接触球，否则球不会得到任何电荷。”', en: '"The glass rod has to touch the sphere, otherwise it cannot get any charge."' },
      fix: {
        de: 'Influenz braucht keine Berührung: Das Feld des Stabs verschiebt die Elektronen im Metall. Trennt man A und B im Feld, bleiben sie geladen, und der Stab hat nichts abgegeben.',
        zh: '静电感应不需要接触：玻璃棒的电场推动金属中的电子。在电场中把 A 和 B 分开，它们就保持带电，而玻璃棒没有失去任何电荷。',
        en: 'Induction needs no contact: the field of the rod shifts the electrons in the metal. If A and B are separated in the field, they stay charged, and the rod has given up nothing.'
      }
    },
    {
      claim: { de: '„Die Spiegelladung −q ist wirklich da, nämlich unter der Platte.“', zh: '“镜像电荷 −q 真的存在，就在板的下方。”', en: '"The mirror charge −q is really there, below the plate."' },
      fix: {
        de: 'Sie ist ein Rechenmittel. Wirklich vorhanden ist die Influenzladung auf der Oberfläche der Platte (insgesamt −q). Die Spiegelladung liefert nur das richtige Feld und die richtige Kraft **über** der Platte; darunter ist das Feld null.',
        zh: '它只是计算工具。真实存在的是板表面的感应电荷（总量 −q）。镜像电荷只在板**上方**给出正确的场和力；板下方的场为零。',
        en: 'It is a calculation tool. What is really there is the induced charge on the surface of the plate (−q in total). The mirror charge gives the correct field and force only **above** the plate; below it the field is zero.'
      }
    },
    {
      claim: { de: '„Die Kraft auf die Ladung ist k·q²/h², denn die Platte ist ja h entfernt.“', zh: '“电荷受的力是 k·q²/h²，因为板离它的距离是 h。”', en: '"The force on the charge is k·q²/h², because the plate is a distance h away."' },
      fix: {
        de: 'Die Spiegelladung liegt h unter der Oberfläche, also 2h von +q entfernt. Richtig ist F = k·q²/(2h)²; bei h = 0,3 m sind das 100 nN, nicht 400 nN.',
        zh: '镜像电荷在表面下方 h 处，距离 +q 为 2h。正确的是 F = k·q²/(2h)²；h = 0.3 m 时是 100 nN，不是 400 nN。',
        en: 'The mirror charge lies h below the surface, so 2h from +q. The correct formula is F = k·q²/(2h)²; at h = 0.3 m that is 100 nN, not 400 nN.'
      }
    },
    {
      claim: { de: '„Ein neutraler Körper kann nicht angezogen werden, denn er hat ja keine Ladung.“', zh: '“不带电的物体不会被吸引，因为它没有电荷。”', en: '"A neutral body cannot be attracted, because it has no charge."' },
      fix: {
        de: 'Durch Influenz liegt die ungleichnamige Ladung näher am geladenen Körper als die gleichnamige. Die Anziehung überwiegt, obwohl die Gesamtladung null ist. So wird ein Papierschnipsel vom geladenen Kamm angezogen.',
        zh: '由于静电感应，异种电荷比同种电荷离带电体更近，吸引占优势，尽管总电荷为零。纸屑被带电的梳子吸起就是这个道理。',
        en: 'Because of induction, the opposite charge lies nearer to the charged body than the like charge. The attraction wins although the total charge is zero. This is how a scrap of paper is pulled to a charged comb.'
      }
    }
  ],
  life: {
    de: `Ein geladener Kamm hebt Papierschnipsel auf, obwohl sie neutral sind: Influenz, dann Anziehung. Im Labor (nicht in der Simulation) lässt sich ein Elektroskop durch Influenz aufladen: Stab in die Nähe, Elektroskop kurz mit dem Finger erden, erst den Finger, dann den Stab wegnehmen. Der Stab verliert dabei keine Ladung.

Die Spiegelladung ist eine Standardmethode für Ladungen und Leitungen nahe leitenden Flächen.

Im nächsten Thema geht es um die Folge von E = 0 im Metall: **Der Faradaysche Käfig**, der das Innere eines Metallgehäuses vor äußeren Feldern schützt.`,
    zh: `带电的梳子能吸起不带电的纸屑：先是静电感应，再是吸引。在实验室里（模拟中没有），验电器可以用感应的方法充电：把棒靠近，用手指把验电器短暂接地，先拿开手指，再拿开棒。棒并不失去电荷。

镜像电荷是处理靠近导电表面的电荷和导线的标准方法。

下一个主题是金属内 E = 0 的结果：**法拉第笼**，它保护金属外壳的内部不受外电场影响。`,
    en: `A charged comb lifts scraps of paper although they are neutral: induction, then attraction. In the lab (not in the simulation) an electroscope can be charged by induction: bring the rod near, earth the electroscope briefly with a finger, take away the finger first, then the rod. The rod loses no charge.

The mirror charge is a standard method for charges and wires near conducting surfaces.

The next topic follows from E = 0 in the metal: **The Faraday cage**, which protects the inside of a metal enclosure from external fields.`
  },
  quiz: [
    {
      q: { de: 'Ein negativ geladener Stab wird an Kugel A gehalten (A und B berühren sich, beide auf Isolierfüßen). Man trennt A und B, solange der Stab da ist, und nimmt ihn dann weg. Wie sind A und B geladen?', zh: '把一根带负电的棒靠近球 A（A 和 B 接触，都在绝缘底座上）。棒在时把 A 和 B 分开，然后拿走棒。A 和 B 各带什么电？', en: 'A negatively charged rod is held at sphere A (A and B touch, both on insulating feet). A and B are separated while the rod is there, and then the rod is taken away. How are A and B charged?' },
      options: [
        { de: 'A positiv, B negativ', zh: 'A 带正电，B 带负电', en: 'A positive, B negative' },
        { de: 'A negativ, B positiv', zh: 'A 带负电，B 带正电', en: 'A negative, B positive' },
        { de: 'beide neutral', zh: '两者都是中性', en: 'both neutral' }
      ],
      answer: 0,
      explain: { de: 'Der negative Stab stößt Elektronen ab: Sie wandern von A nach B. Nach dem Trennen hat A einen Elektronenmangel (+), B einen Überschuss (−).', zh: '负的棒排斥电子：电子从 A 移到 B。分开后 A 缺少电子（+），B 电子过剩（−）。', en: 'The negative rod repels electrons: they move from A to B. After the separation A has a shortage (+), B an excess (−).' }
    },
    {
      q: { de: 'Eine Ladung q hängt in der Höhe h über einer großen geerdeten Metallplatte. Die Höhe wird auf h/3 verkleinert, q bleibt gleich. Um welchen Faktor ändert sich die Anziehungskraft?', zh: '电荷 q 悬在一块接地大金属板上方高度 h 处。高度缩小到 h/3，q 不变。吸引力变为原来的多少倍？', en: 'A charge q hangs at the height h above a large earthed metal plate. The height is reduced to h/3, q stays the same. By what factor does the attraction change?' },
      options: [
        { de: 'Sie wird 9-mal so groß.', zh: '变为 9 倍。', en: 'It becomes 9 times as large.' },
        { de: 'Sie wird 3-mal so groß.', zh: '变为 3 倍。', en: 'It becomes 3 times as large.' },
        { de: 'Sie wird 6-mal so groß.', zh: '变为 6 倍。', en: 'It becomes 6 times as large.' }
      ],
      answer: 0,
      explain: { de: 'F ∝ 1/(2h)²: Der Abstand zur Spiegelladung wird auf ein Drittel verkleinert, die Kraft steigt auf das 3² = 9-Fache.', zh: 'F ∝ 1/(2h)²：到镜像电荷的距离缩小为三分之一，力增大为 3² = 9 倍。', en: 'F ∝ 1/(2h)²: the distance to the mirror charge is reduced to a third, the force rises to 3² = 9 times.' }
    },
    {
      q: { de: 'Eine Ladung +q schwebt über einer großen, dicken, geerdeten Metallplatte. Wie groß ist das elektrische Feld im Inneren der Platte (im Gleichgewicht)?', zh: '电荷 +q 悬在一块大而厚的接地金属板上方。平衡时板内部的电场有多大？', en: 'A charge +q hovers over a large, thick, earthed metal plate. How large is the electric field inside the plate (in equilibrium)?' },
      options: [
        { de: 'null', zh: '为零', en: 'zero' },
        { de: 'so groß wie das Feld des Paares +q und −q an dieser Stelle', zh: '等于这对电荷 +q 和 −q 在该点的电场', en: 'as large as the field of the pair +q and −q at that point' },
        { de: 'so groß wie das Feld von +q allein', zh: '等于 +q 单独产生的电场', en: 'as large as the field of +q alone' }
      ],
      answer: 0,
      explain: { de: 'Im Gleichgewicht ist das Feld in einem Leiter null; die Influenzladung hebt es dort auf. Die Spiegelladung gilt nur über der Platte.', zh: '平衡时导体内部电场为零，感应电荷在那里把它抵消。镜像电荷只适用于板的上方。', en: 'In equilibrium the field in a conductor is zero; the induced charge cancels it there. The mirror charge applies only above the plate.' }
    }
  ],
  ledger: [
    { v: 60, calc: () => 8.9875e9 * 4e-18 / (2 * 0.3) * 1e9, approx: true, note: 'separation work of a real pair at 2h, nJ' },
    { v: 3.5, calc: () => 2e-9 / (2 * Math.PI * 0.3 * 0.3) * 1e9, approx: true, note: 'sigma at centre, nC/m2' },
    { v: 35, calc: () => 100 / Math.pow(2, 1.5), approx: true, note: 'sigma at rho = h in % of centre value' },
    { v: 0.5, calc: () => 0.5, note: 'height' },
    { v: 0.15, calc: () => 0.15, note: 'height' },
    { v: 0.1, calc: () => 0.1, note: 'height' },
    { v: 8.99, calc: () => 8.9875, approx: true, note: 'k in 1e9' },
    { v: 36, calc: () => 8.9875e9 * 4e-18 / 1.0 * 1e9, approx: true, note: 'F at h=0.5 m in nN' },
    { v: 100, calc: () => 8.9875e9 * 4e-18 / 0.36 * 1e9, approx: true, note: 'F at h=0.3 m in nN' },
    { v: 400, calc: () => 8.9875e9 * 4e-18 / 0.09 * 1e9, approx: true, note: 'F at h=0.15 m in nN' },
    { v: 899, calc: () => 8.9875e9 * 4e-18 / 0.04 * 1e9, approx: true, note: 'F at h=0.1 m in nN' },
    { v: 1.0, calc: () => 8.9875e9 * 4e-18 / 0.36 * 1e7, approx: true, note: 'F in units of 1e-7 N' },
    { v: 0.09, calc: () => 0.3 * 0.3, note: '(2h)^2 at h=0.15' },
    { v: 0.36, calc: () => 0.6 * 0.6, note: '(2h)^2 at h=0.3' },
    { v: 0.6, calc: () => 2 * 0.3, note: '2h at h=0.3' },
    { v: 0.3, calc: () => 2 * 0.15, note: '2h at h=0.15' },
    { v: 0.2, calc: () => 2 * 0.1, note: '2h at h=0.1' },
    { v: 1.0, calc: () => 2 * 0.5, note: '2h at h=0.5' },
    { v: 3.0, calc: () => 8.9875e9 * 4e-18 / (4 * 0.3) * 1e8, approx: true, note: 'W in units of 1e-8 J' },
    { v: 30, calc: () => 8.9875e9 * 4e-18 / (4 * 0.3) * 1e9, approx: true, note: 'W in nJ' },
    { v: 9, calc: () => 3 * 3, note: 'factor for h/3' }
  ]
});
