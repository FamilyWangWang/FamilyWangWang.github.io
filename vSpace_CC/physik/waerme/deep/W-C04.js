/* W-C04 · Wissen: Wärmestrahlung / 热辐射 / Thermal radiation */
Lab.deep({
  id: 'W-C04',
  lead: {
    de: '[[waermestrahlung]] ist der Wärmetransport ohne Stoff: Energie reist als Strahlung, auch durch das Vakuum. Ob ein Körper sie **verschluckt** oder **zurückwirft**, hängt von seiner Oberfläche ab – und wie viel ankommt, hängt vom Abstand zur Strahlungsquelle ab.',
    zh: '[[waermestrahlung]]是不需要物质的热传递：能量以辐射的形式传播，在真空中也能通过。物体是把辐射**吸收**还是**反射**，取决于它的表面；到达多少辐射，则取决于离辐射源有多远。',
    en: '[[waermestrahlung]] is heat transport without any material: energy travels as radiation, even through a vacuum. Whether a body **swallows** it or **throws it back** depends on its surface – and how much arrives depends on the distance from the source.'
  },
  seen: {
    de: `Eine Infrarotlampe (100 W) bestrahlte drei gleiche Dosen mit je 200 ml Wasser: eine schwarze, eine weiße und eine blanke. Am Anfang hatte alles Zimmertemperatur, 20 °C. Im Zeitraffer hast du 15 Minuten abgewartet. Die Werte:

<table><tr><th>Dose</th><th>nach 15 min im Abstand 20 cm</th><th>Erwärmung</th><th>im Abstand 40 cm</th></tr><tr><td>schwarz</td><td>34,6 °C</td><td>+14,6 K</td><td>23,7 °C (+3,7 K)</td></tr><tr><td>weiß</td><td>25,4 °C</td><td>+5,4 K</td><td>–</td></tr><tr><td>blank</td><td>21,5 °C</td><td>+1,5 K</td><td>–</td></tr></table>

Die schwarze Dose wurde am wärmsten, die blanke fast gar nicht. Bei 40 cm Abstand stieg die schwarze nur noch um 3,7 K statt um 14,6 K – etwa ein Viertel.

Im dritten Versuch war es umgekehrt: Alle Dosen waren mit 70 °C heißem Wasser gefüllt, die Lampe blieb aus. Nach 15 Minuten zeigten die Thermometer:

<table><tr><th>Dose</th><th>Temperatur nach 15 min</th><th>Abkühlung</th></tr><tr><td>schwarz</td><td>26,0 °C</td><td>−44,0 K</td></tr><tr><td>weiß</td><td>26,5 °C</td><td>−43,5 K</td></tr><tr><td>blank</td><td>43,4 °C</td><td>−26,6 K</td></tr></table>

Die blanke Dose hielt ihre Wärme am längsten. Und die weiße Dose, die sich bei der Lampe viel weniger erwärmte als die schwarze, kühlte jetzt fast so schnell ab wie die schwarze.`,
    zh: `一盏红外灯（100 W）照射三个相同的罐子，每个装 200 ml 水：一个黑色，一个白色，一个光亮的。开始时一切都是室温，20 °C。你用快进等了 15 分钟。以下是实验室里的数值：

<table><tr><th>罐子</th><th>距离 20 cm，15 min 后</th><th>升温</th><th>距离 40 cm</th></tr><tr><td>黑色</td><td>34.6 °C</td><td>+14.6 K</td><td>23.7 °C（+3.7 K）</td></tr><tr><td>白色</td><td>25.4 °C</td><td>+5.4 K</td><td>–</td></tr><tr><td>光亮</td><td>21.5 °C</td><td>+1.5 K</td><td>–</td></tr></table>

所以黑色罐子升温最多，光亮的几乎没有升温。然后你把灯移到 40 cm 远：黑色罐子只升高了 3.7 K，而不是 14.6 K——大约只有四分之一。

第三个实验正好相反：所有罐子都装 70 °C 的热水，灯保持关闭。15 分钟后温度计显示：

<table><tr><th>罐子</th><th>15 min 后的温度</th><th>降温</th></tr><tr><td>黑色</td><td>26.0 °C</td><td>−44.0 K</td></tr><tr><td>白色</td><td>26.5 °C</td><td>−43.5 K</td></tr><tr><td>光亮</td><td>43.4 °C</td><td>−26.6 K</td></tr></table>

光亮的罐子保温最久。而在灯下升温比黑色罐子小得多的白色罐子，现在冷却得几乎和黑色罐子一样快。`,
    en: `An infrared lamp (100 W) shone on three identical cans with 200 ml of water each: a black one, a white one and a shiny one. At the start everything was at room temperature, 20 °C. With the time-lapse you waited 15 minutes. These are the values from the lab:

<table><tr><th>Can</th><th>after 15 min at 20 cm</th><th>warming</th><th>at 40 cm</th></tr><tr><td>black</td><td>34.6 °C</td><td>+14.6 K</td><td>23.7 °C (+3.7 K)</td></tr><tr><td>white</td><td>25.4 °C</td><td>+5.4 K</td><td>–</td></tr><tr><td>shiny</td><td>21.5 °C</td><td>+1.5 K</td><td>–</td></tr></table>

So the black can got warmest and the shiny one hardly warmed at all. Then you moved the lamp to 40 cm: the black can rose by only 3.7 K instead of 14.6 K – only about a quarter.

In the third experiment it was the other way round: all cans were filled with water at 70 °C, and the lamp stayed off. After 15 minutes the thermometers showed:

<table><tr><th>Can</th><th>temperature after 15 min</th><th>cooling</th></tr><tr><td>black</td><td>26.0 °C</td><td>−44.0 K</td></tr><tr><td>white</td><td>26.5 °C</td><td>−43.5 K</td></tr><tr><td>shiny</td><td>43.4 °C</td><td>−26.6 K</td></tr></table>

The shiny can kept its heat longest. And the white can, which warmed much less than the black one under the lamp, now cooled almost as fast as the black one.`
  },
  why: {
    de: `Strahlung ist Energie, die als Licht oder Infrarot unterwegs ist. Sie braucht keinen Stoff; darum kommt die Wärme der Sonne durch den fast leeren Weltraum zu uns. Trifft die Strahlung auf einen Körper, passiert eines von zwei Dingen: Er **absorbiert** sie – dann wird die Energie zu Wärme im Körper –, oder er **reflektiert** sie – dann prallt sie ab und erwärmt nichts. Meist passiert beides zugleich. Im Labor nimmt die schwarze Dose 95 % der Lampenstrahlung auf, die weiße 35 %, die blanke nur 10 %. Darum die verschiedenen Temperaturen.

Warum zeigt die weiße Dose bei der Lampe ihre Wirkung, beim Abkühlen aber kaum? Die Lampe sendet kurzwelliges Infrarot und etwas sichtbares Licht. Das wirft weiße Farbe großenteils zurück. Eine 70 °C warme Dose dagegen sendet nur unsichtbare, **langwellige** Infrarotstrahlung. Für diese Strahlung verhält sich weiße Farbe fast wie schwarze: Sie absorbiert und sendet sie fast genauso gut (im Labor 90 % gegenüber 95 % bei Schwarz). „Weiß“ ist eine Aussage über sichtbares Licht, nicht über alle Strahlung.

Jeder Körper sendet Wärmestrahlung aus, je wärmer, desto mehr; zugleich empfängt er die Strahlung seiner Umgebung. Die 70 °C warme Dose sendet mehr aus, als sie vom 20 °C warmen Zimmer empfängt, darum kühlt sie ab. Dass gute Absorber auch gute **Strahler** sind, ist kein Zufall: Für dieselbe Art von Strahlung gilt, dass eine Oberfläche, die viel aufnimmt, auch viel abgibt. Eine blanke Fläche kann beides schlecht – sie nimmt kaum Strahlung auf und gibt auch kaum welche ab. Darum erwärmt sich die blanke Dose langsam und kühlt langsam ab.

Beim Abkühlen nimmt auch die Luft Wärme mit; das Labor rechnet das ein. Die Unterschiede zwischen den Dosen kommen aus der Strahlung.

Zum Abstand: Eine Lampe strahlt in den Raum. Je weiter weg, desto größer die Fläche, auf die sich dieselbe Strahlung verteilt. Bei doppeltem Abstand ist die Fläche viermal so groß – auf die Dose fällt nur noch ein Viertel der Strahlung. Die Erwärmung ist dann nur „etwa“ ein Viertel: Die Dose gibt auch Wärme an die Umgebung ab, und eine echte Lampe ist keine Punktquelle.`,
    zh: `辐射是以光或红外线形式传播的能量。它不需要物质来传递，所以太阳的热量能穿过几乎空无一物的太空来到我们这里。辐射照到物体上时，会发生两件事之一：物体把它**吸收**——能量变成物体内部的热；或者物体把它**反射**——辐射被弹开，什么也不加热。通常两者同时发生，只是比例不同。在实验里，黑色罐子吸收灯光辐射的 95 %，白色 35 %，光亮的只有 10 %。所以三个罐子的温度差别这么大。

为什么白色罐子在灯下表现明显，冷却时却几乎没有区别？灯发出短波红外线和一些可见光，白色涂料把其中大部分反射回去。而一个 70 °C 的罐子只发出看不见的**长波**红外线。对这种辐射，白色涂料的表现几乎和黑色涂料一样：吸收和发射它的本领几乎同样强（实验里是 90 %，黑色是 95 %）。“白色”说的是可见光，并不是对所有辐射都如此。

每个物体都会发出热辐射，越热发出越多；同时它也接收周围环境的辐射。70 °C 的罐子发出的比它从 20 °C 的房间接收到的多，所以它会冷却。善于吸收的物体也善于**辐射**，这不是巧合：对同一种辐射来说，吸收得多的表面，发射得也多。光亮的表面这两样都不行——几乎不吸收辐射，也几乎不发出辐射。所以光亮的罐子升温慢，冷却也慢。

关于冷却实验：空气也会从罐子旁流过并带走热量。实验室的模型已经把这一部分算了进去；不过罐子之间的差别来自辐射。

再说距离：灯向整个空间发出辐射。距离越远，同样的辐射就分散到越大的面积上。距离加倍时面积变成四倍——照到罐子上的辐射只剩四分之一。罐子的升温则只是“大约”四分之一：罐子也会向周围散热，而且真实的灯并不是点光源。`,
    en: `Radiation is energy travelling as light or infrared. It needs no material to pass it on; that is why the Sun's heat reaches us through almost empty space. When radiation hits a body, one of two things happens: the body **absorbs** it – then the energy becomes heat inside the body – or it **reflects** it – then it bounces off and warms nothing. Usually both happen at once, just in different proportions. In the lab the black can takes up 95 % of the lamp's radiation, the white one 35 %, the shiny one only 10 %. That is why the three temperatures differ so much.

Why does the white can show its effect under the lamp but hardly when cooling? The lamp gives off short-wave infrared and some visible light, and white paint reflects most of that. A can at 70 °C, however, gives off only invisible **long-wave** infrared. For this radiation white paint behaves almost like black paint: it absorbs and emits it almost equally well (in the lab 90 % compared with 95 % for black). "White" is a statement about visible light, not about all radiation.

Every body gives off thermal radiation, the warmer the more; at the same time it receives the radiation of its surroundings. The can at 70 °C gives off more than it receives from the room at 20 °C, so it cools down. That good absorbers are also good **emitters** is no accident: for the same kind of radiation, a surface that takes in a lot also gives off a lot. A shiny surface is poor at both – it takes in hardly any radiation and gives off hardly any. So the shiny can warms slowly and cools slowly.

A note on the cooling experiment: air also flows past the cans and carries heat away. The lab's model includes this part; the differences between the cans, however, come from radiation.

Now the distance: a lamp radiates into a space. The further away, the larger the area over which the same radiation is spread. At twice the distance the area is four times as large – only a quarter of the radiation falls on the can. The warming is then only "about" a quarter: the can also loses heat to its surroundings, and a real lamp is not a point source.`
  },
  formula: {
    intro: {
      de: 'Für eine kleine Lampe, die in alle Richtungen strahlt, gilt: Die Bestrahlungsstärke I – wie viel Strahlungsleistung auf einen Quadratmeter fällt – nimmt mit dem Quadrat des Abstands ab.',
      zh: '对一盏向各个方向发光的小灯来说：辐照度 I——每平方米上接收到的辐射功率——随距离的平方而减小。',
      en: 'For a small lamp that radiates in all directions, the irradiance I – the radiant power falling on one square metre – falls with the square of the distance.'
    },
    eq: 'I₂ / I₁ = (d₁ / d₂)²',
    read: {
      de: 'I zwei durch I eins gleich d eins durch d zwei, im Quadrat. Kurz: I ∝ 1 / d².',
      zh: 'I₂ 除以 I₁ 等于 d₁ 除以 d₂ 的平方。简写：I ∝ 1 / d²。',
      en: 'I two over I one equals d one over d two, squared. In short: I ∝ 1 / d².'
    },
    symbols: [
      ['I₁, I₂', { de: 'Bestrahlungsstärke im Abstand d₁ bzw. d₂ (Strahlungsleistung pro Fläche, z. B. in W/m²)', zh: '距离 d₁、d₂ 处的辐照度（单位面积上的辐射功率，例如 W/m²）', en: 'irradiance at distance d₁ and d₂ (radiant power per area, e.g. in W/m²)' }],
      ['d₁, d₂', { de: 'Abstand von der Lampe in m (oder cm; nur gleich bleiben)', zh: '到灯的距离，单位 m（或 cm，只要保持一致）', en: 'distance from the lamp in m (or cm; just stay consistent)' }]
    ],
    example: {
      de: `Im Versuch: d₁ = 20 cm, d₂ = 40 cm. Dann ist I₂ / I₁ = (20 / 40)² = 0,5² = **0,25**, also ein Viertel.

Dazu passt die Messung ungefähr: Die schwarze Dose erwärmte sich bei 20 cm um 14,6 K, bei 40 cm um 3,7 K. Und 14,6 K · 0,25 = 3,65 K, gerundet 3,7 K.
Im Abstand von 60 cm wäre es (20 / 60)² = 1/9 – nur ein Neuntel.`,
      zh: `在实验中：d₁ = 20 cm，d₂ = 40 cm。则 I₂ / I₁ = (20 / 40)² = 0.5² = **0.25**，即四分之一。

测量结果大致吻合：黑色罐子在 20 cm 时升温 14.6 K，在 40 cm 时升温 3.7 K。而 14.6 K · 0.25 = 3.65 K，四舍五入为 3.7 K。
距离 60 cm 时是 (20 / 60)² = 1/9——只有九分之一。`,
      en: `In the experiment: d₁ = 20 cm, d₂ = 40 cm. Then I₂ / I₁ = (20 / 40)² = 0.5² = **0.25**, so a quarter.

The measurement fits roughly: the black can warmed by 14.6 K at 20 cm and by 3.7 K at 40 cm. And 14.6 K · 0.25 = 3.65 K, rounded 3.7 K.
At a distance of 60 cm it would be (20 / 60)² = 1/9 – only a ninth.`
    },
    deeper: {
      de: 'Warum Quadrat? Die Strahlung verteilt sich auf die Oberfläche einer Kugel um die Lampe, und die wächst mit r² (A = 4π r²). Bei doppeltem Radius ist A viermal so groß. Das gilt für eine kleine Lampe ohne Reflektor, die gleichmäßig in alle Richtungen strahlt. Bei einer echten Lampe mit Reflektor oder bei sehr kleinem Abstand gilt das Gesetz nur näherungsweise. Auch die Temperaturen folgen ihm nur näherungsweise, weil sich die Dose an die Umgebung entwärmt.',
      zh: '为什么是平方？辐射分布在以灯为中心的球面上，球面积随 r² 增大（A = 4π r²）。半径加倍，面积就是原来的四倍。这适用于没有反射罩、向各个方向均匀发光的小灯。对带反射罩的真实灯具，或距离非常小时，这个定律只是近似成立。温度也只是近似遵循它，因为罐子会向周围环境散热。',
      en: 'Why a square? The radiation spreads over the surface of a sphere around the lamp, and that grows with r² (A = 4π r²). At twice the radius A is four times as large. This holds for a small lamp without a reflector that radiates evenly in all directions. For a real lamp with a reflector, or at very small distances, the law holds only approximately. The temperatures follow it only approximately too, because the can loses heat to its surroundings.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Strahlung braucht Luft, um die Wärme zu übertragen.“', zh: '“辐射需要空气才能传递热量。”', en: '"Radiation needs air to carry the heat."' },
      fix: {
        de: 'Strahlung braucht keinen Stoff; sonst käme die Sonnenwärme nicht durch den Weltraum. Leitung und Strömung brauchen einen Stoff.',
        zh: '恰恰相反：辐射完全不需要物质。所以阳光能穿过几乎空无一物的太空到达我们这里。传导和对流才需要物质。',
        en: 'On the contrary: radiation needs no material at all. That is why sunlight reaches us through almost empty space. Conduction and convection do need a material.'
      }
    },
    {
      claim: { de: '„Nur heiße Körper strahlen.“', zh: '“只有热的物体才辐射。”', en: '"Only hot bodies radiate."' },
      fix: {
        de: 'Jeder Körper sendet Wärmestrahlung aus, auch ein 70 °C warmes Wasser und sogar du selbst. Je wärmer er ist, desto mehr. Beim Abkühlversuch gaben die Dosen einen großen Teil ihrer Energie als Strahlung ab.',
        zh: '每个物体都发出热辐射，70 °C 的水是这样，你自己也是这样。物体越热，辐射越多。冷却实验中，罐子有很大一部分能量正是通过辐射送出去的。',
        en: 'Every body gives off thermal radiation, 70 °C water and even you yourself. The warmer it is, the more. In the cooling experiment the cans gave off a large part of their energy as radiation.'
      }
    },
    {
      claim: { de: '„Weiß reflektiert alle Strahlung, deshalb bleibt eine weiße Dose immer kühl.“', zh: '“白色会反射所有辐射，所以白色罐子永远凉。”', en: '"White reflects all radiation, so a white can always stays cool."' },
      fix: {
        de: 'Weiß wirft nur sichtbares Licht (und einen Teil des nahen Infrarots) zurück. Die 70 °C warme weiße Dose kühlte nach 15 Minuten auf 26,5 °C ab, fast wie die schwarze (26,0 °C): Für langwellige Wärmestrahlung ist weiße Farbe fast so gut wie schwarze.',
        zh: '白色只反射可见光（以及一部分近红外线）。70 °C 的白色罐子 15 分钟后冷却到 26.5 °C，几乎和黑色的 26.0 °C 一样：对于长波热辐射，白色涂料几乎和黑色涂料一样有效。',
        en: 'White only reflects visible light (and part of the near infrared). A white can at 70 °C cooled to 26.5 °C in 15 minutes, almost like the black one at 26.0 °C: for long-wave thermal radiation, white paint is almost as good as black paint.'
      }
    },
    {
      claim: { de: '„Doppelter Abstand heißt halb so viel Strahlung.“', zh: '“距离加倍，辐射减半。”', en: '"Twice the distance means half the radiation."' },
      fix: {
        de: 'Die Fläche wächst mit dem Quadrat des Abstands, also auf das Vierfache. Es kommt nur ein Viertel an: Die schwarze Dose erwärmte sich um etwa ein Viertel (3,7 K statt 14,6 K), nicht um die Hälfte.',
        zh: '面积随距离的平方增大，也就是变成四倍。到达的只有四分之一：黑色罐子的升温大约是原来的四分之一（3.7 K，而不是 14.6 K），不是一半。',
        en: 'The area grows with the square of the distance, so to four times. Only a quarter arrives: the black can warmed by about a quarter as much (3.7 K instead of 14.6 K), not by half.'
      }
    }
  ],
  life: {
    de: `**Thermoskanne und Rettungsdecke:** Die Wände der Thermoskanne sind verspiegelt und werfen Wärmestrahlung zurück; dazwischen ist fast Vakuum, sodass Leitung und Strömung ausfallen. Eine Rettungsdecke aus glänzender Folie wirft einen Teil der Körperwärme zurück zum Körper.

**Kleidung und Farben:** Im Sommer ist ein weißes T-Shirt angenehmer als ein schwarzes, weil es das Sonnenlicht großenteils zurückwirft. Ein schwarzes Auto wird in der Sonne heißer als ein weißes. Sonnenkollektoren haben schwarze Absorber, um viel Strahlung aufzunehmen.

**Infrarot im Alltag:** Eine Wärmebildkamera wandelt die Infrarotstrahlung von Gegenständen in Farben um; Ohr- und Stirnthermometer messen ebenfalls Infrarot.

Im nächsten Wissen, **Der Treibhauseffekt: warum die Erde nicht gefroren ist**, geht es darum, was mit der Strahlung der Sonne und der Erde in der Atmosphäre passiert.`,
    zh: `**保温瓶和急救毯：** 保温瓶的内壁镀成镜面，把热辐射反射回去；两层瓶壁之间几乎是真空，所以传导和对流都被消除。由光亮薄膜制成的急救毯把一部分人体的热量反射回身体。

**衣服和颜色：** 夏天白色 T 恤比黑色的舒服，因为它把大部分阳光反射回去。黑色汽车在阳光下也比白色的热。太阳能集热器用黑色的吸热体，以便尽可能多地吸收辐射。

**日常中的红外线：** 热像仪显示物体发出多少红外辐射，并把它转换成颜色。耳温计或额温计测量的也是红外线。

下一个知识页**温室效应：地球为什么没有冻住**将讲述：太阳和地球的辐射在大气层里会发生什么。`,
    en: `**Vacuum flask and rescue blanket:** the walls of a vacuum flask are mirrored inside, so they reflect thermal radiation back; between them is almost a vacuum, so conduction and convection drop out. A rescue blanket of shiny foil reflects part of the body's heat back to the body.

**Clothes and colours:** in summer a white T-shirt is more comfortable than a black one because it reflects a large part of the sunlight. A black car also gets hotter in the sun than a white one. Solar collectors have black absorbers so that they take up as much radiation as possible.

**Infrared in everyday life:** a thermal imaging camera shows how much infrared radiation objects give off and turns it into colours. An ear or forehead thermometer also measures infrared.

The next lesson, **The greenhouse effect: why the Earth is not frozen**, is about what happens to the radiation of the Sun and the Earth in the atmosphere.`
  },
  quiz: [
    {
      q: { de: 'Eine kleine Lampe, die in alle Richtungen strahlt, steht zuerst 20 cm von einer schwarzen Dose entfernt, dann 60 cm. Sonst ist alles gleich. Wie viel der Strahlung trifft bei 60 cm im Vergleich zu 20 cm auf die Dose?', zh: '一盏向各个方向发光的小灯，先离黑色罐子 20 cm，然后 60 cm。其他条件都相同。60 cm 时照到罐子上的辐射与 20 cm 时相比是多少？', en: 'A small lamp that radiates in all directions is first 20 cm from a black can, then 60 cm. Everything else is the same. How much of the radiation hits the can at 60 cm compared with 20 cm?' },
      options: [
        { de: 'Ein Neuntel', zh: '九分之一', en: 'A ninth' },
        { de: 'Ein Drittel', zh: '三分之一', en: 'A third' },
        { de: 'Ein Sechstel', zh: '六分之一', en: 'A sixth' },
        { de: 'Gleich viel', zh: '一样多', en: 'The same' }
      ],
      answer: 0,
      explain: { de: 'Dreifacher Abstand heißt neunfache Fläche: (20 / 60)² = 1/9. Ein Drittel hieße, man hätte den Abstand nicht quadriert.', zh: '距离变成三倍，面积就是九倍：(20 / 60)² = 1/9。三分之一是忘了平方。', en: 'Three times the distance means nine times the area: (20 / 60)² = 1/9. A third comes from not squaring the distance.' }
    },
    {
      q: { de: 'Drei gleiche Dosen (schwarz, weiß, blank) sind mit 70 °C heißem Wasser gefüllt und stehen im selben Raum bei 20 °C, die Lampe ist aus. Welche Dose ist nach 15 Minuten am wärmsten?', zh: '三个相同的罐子（黑色、白色、光亮）装着 70 °C 的热水，放在 20 °C 的同一个房间里，灯关着。15 分钟后哪个罐子最热？', en: 'Three identical cans (black, white, shiny) are filled with water at 70 °C and stand in the same room at 20 °C, the lamp is off. Which can is warmest after 15 minutes?' },
      options: [
        { de: 'Die blanke', zh: '光亮的', en: 'The shiny one' },
        { de: 'Die schwarze', zh: '黑色的', en: 'The black one' },
        { de: 'Die weiße', zh: '白色的', en: 'The white one' }
      ],
      answer: 0,
      explain: { de: 'Die blanke Dose strahlt am schlechtesten, verliert also am langsamsten Wärme: 43,4 °C gegenüber 26,0 °C (schwarz) und 26,5 °C (weiß).', zh: '光亮的罐子辐射最差，散热最慢：43.4 °C，而黑色是 26.0 °C，白色是 26.5 °C。', en: 'The shiny can radiates worst, so it loses heat most slowly: 43.4 °C compared with 26.0 °C (black) and 26.5 °C (white).' }
    },
    {
      q: { de: 'Warum kühlt die weiße 70-°C-Dose fast so schnell ab wie die schwarze?', zh: '为什么 70 °C 的白色罐子冷却得几乎和黑色罐子一样快？', en: 'Why does the white 70 °C can cool almost as fast as the black one?' },
      options: [
        { de: 'Weiße Farbe sendet die langwellige Infrarotstrahlung fast so gut aus wie schwarze.', zh: '白色涂料发射长波红外线的本领几乎和黑色涂料一样好。', en: 'White paint emits long-wave infrared almost as well as black paint.' },
        { de: 'Weiße Farbe reflektiert alle Strahlung der Umgebung.', zh: '白色涂料反射周围所有的辐射。', en: 'White paint reflects all radiation from its surroundings.' },
        { de: 'Weiß leitet die Wärme besser als Schwarz.', zh: '白色比黑色导热更好。', en: 'White conducts heat better than black.' }
      ],
      answer: 0,
      explain: { de: 'Für die unsichtbare, langwellige Infrarotstrahlung einer warmen Dose spielt die Farbe fürs Auge kaum eine Rolle. Die Farbe ändert hier die Wärmeleitung nicht – sie hängt vom Stoff ab.', zh: '对于温热罐子发出的看不见的长波红外线，眼睛看到的颜色几乎不起作用。颜色在这里并不改变热传导——它取决于材料。', en: 'For the invisible long-wave infrared of a warm can, the colour seen by the eye hardly matters. The colour does not change conduction here – that depends on the material.' }
    }
  ],
  ledger: [
    { v: 34.6, calc: () => { const T = 20 + 22 * 0.95; return T - (T - 20) * Math.exp(-1.2); }, note: 'black can after 900 s at 20 cm' },
    { v: 25.4, calc: () => { const T = 20 + 22 * 0.35; return T - (T - 20) * Math.exp(-1.2); }, note: 'white can at 20 cm' },
    { v: 21.5, calc: () => { const T = 20 + 22 * 0.1; return T - (T - 20) * Math.exp(-1.2); }, note: 'shiny can at 20 cm' },
    { v: 14.6, calc: () => { const T = 20 + 22 * 0.95; return T - (T - 20) * Math.exp(-1.2) - 20; }, note: 'rise of black can at 20 cm (K)' },
    { v: 5.4, calc: () => { const T = 20 + 22 * 0.35; return T - (T - 20) * Math.exp(-1.2) - 20; }, note: 'rise of white can at 20 cm (K)' },
    { v: 1.5, calc: () => { const T = 20 + 22 * 0.1; return T - (T - 20) * Math.exp(-1.2) - 20; }, note: 'rise of shiny can at 20 cm (K)' },
    { v: 23.7, calc: () => { const T = 20 + 22 * 0.95 * 0.25; return T - (T - 20) * Math.exp(-1.2); }, note: 'black can after 900 s at 40 cm' },
    { v: 3.7, calc: () => { const T = 20 + 22 * 0.95 * 0.25; return T - (T - 20) * Math.exp(-1.2) - 20; }, note: 'rise of black can at 40 cm (K)' },
    { v: 26.0, calc: () => 20 + 50 * Math.exp(-(0.95 * 1.6 + 0.6) * 1), note: 'black can cooling after 900 s' },
    { v: 26.5, calc: () => 20 + 50 * Math.exp(-(0.9 * 1.6 + 0.6) * 1), note: 'white can cooling' },
    { v: 43.4, calc: () => 20 + 50 * Math.exp(-(0.1 * 1.6 + 0.6) * 1), note: 'shiny can cooling' },
    { v: 44.0, calc: () => 70 - (20 + 50 * Math.exp(-(0.95 * 1.6 + 0.6))), note: 'cooling of black (K)' },
    { v: 43.5, calc: () => 70 - (20 + 50 * Math.exp(-(0.9 * 1.6 + 0.6))), note: 'cooling of white (K)' },
    { v: 26.6, calc: () => 70 - (20 + 50 * Math.exp(-(0.1 * 1.6 + 0.6))), note: 'cooling of shiny (K)' },
    { v: 0.25, calc: () => Math.pow(20 / 40, 2), note: 'intensity ratio at double distance' },
    { v: 0.5, calc: () => 20 / 40, note: 'distance ratio 20/40' },
    { v: 3.65, calc: () => 14.6 * 0.25, note: '14.6 K times 1/4' },
    { v: 1 / 9, calc: () => Math.pow(20 / 60, 2), approx: true, note: 'intensity ratio at 60 cm' }
  ]
});
