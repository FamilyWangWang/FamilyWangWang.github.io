/* M-C25 · Wissen: Stabhochsprung: Tempo wird Höhe / 撑竿跳：速度变成高度 / Pole vault: speed becomes height */
Lab.deep({
  id: 'M-C25',
  lead: {
    de: 'Beim Stabhochsprung wird die [[bewegungsenergie]] des Anlaufs in [[lageenergie]] umgewandelt. Im Idealfall gilt für den Höhengewinn **Δh = v² : (2g)**: Er hängt nur vom Anlauftempo v und von der [[fallbeschleunigung]] g ab – nicht von der Masse.',
    zh: '撑竿跳时，助跑的[[bewegungsenergie]]转化为[[lageenergie]]。理想情况下，高度增加为 **Δh = v² ÷ (2g)**：它只取决于助跑速度 v 和[[fallbeschleunigung]] g，与质量无关。',
    en: 'In the pole vault the [[bewegungsenergie|kinetic energy]] of the run-up is turned into [[lageenergie|gravitational potential energy]]. Ideally the height gain is **Δh = v² ÷ (2g)**: it depends only on the run-up speed v and on the [[fallbeschleunigung|acceleration due to gravity]] g – not on the mass.'
  },
  seen: {
    de: `In der Simulation läuft eine Springerin an und der Stab hebt sie nach oben. Du hast die Anlaufgeschwindigkeit v in Schritten von 0,5 m/s verändert und die erreichte Höhe h abgelesen. Das Programm rechnet vereinfacht: Die Höhe ist **h = 1 m + Δh**, denn der Körperschwerpunkt liegt schon beim Absprung etwa 1 m über dem Boden. Verluste gibt es nicht, und die Arme drücken nicht zusätzlich nach oben.

Zuerst hast du **8 m/s** gesehen: Δh = 64 : 19,62 m ≈ 3,26 m, also h ≈ 4,26 m. Dann kam die Frage nach dem doppelten Tempo. Zum Vergleich: Bei 4 m/s ist Δh = 16 : 19,62 m ≈ 0,82 m. Von 4 m/s auf 8 m/s wächst Δh also auf das Vierfache, denn v steht im Quadrat.

Danach solltest du auf der Erde (g = 9,81 m/s²) die Mindestgeschwindigkeit für 5 m finden:

<table><tr><th>v</th><th>Δh</th><th>h = 1 m + Δh</th></tr><tr><td>8,5 m/s</td><td>3,68 m</td><td>4,68 m</td></tr><tr><td>9 m/s</td><td>4,13 m</td><td>5,13 m</td></tr></table>

8,5 m/s reichen nicht ganz, 9 m/s schon. Zuletzt hast du den Ort auf den Mond gestellt (g = 1,62 m/s²). Dort liefert 3,5 m/s nur h ≈ 4,78 m, aber 4 m/s ergeben Δh = 16 : 3,24 m ≈ 4,94 m, also h ≈ 5,94 m. Auf der Erde bringt dasselbe Tempo von 4 m/s gerade einmal 0,82 m Höhengewinn.`,
    zh: `在模拟中，一位运动员助跑，撑竿把她送向上方。你以每档 0.5 m/s 改变助跑速度 v，并读出所达到的高度 h。程序做了简化：高度为 **h = 1 m + Δh**，因为起跳时身体重心已经离地约 1 m。没有能量损失，手臂也不额外向上撑。

你先看到的是 **8 m/s**：Δh = 64 ÷ 19.62 m ≈ 3.26 m，所以 h ≈ 4.26 m。接着是速度加倍的问题。作比较：4 m/s 时 Δh = 16 ÷ 19.62 m ≈ 0.82 m。从 4 m/s 到 8 m/s，Δh 变为四倍，因为 v 是平方的。

然后你要在地球上（g = 9.81 m/s²）找出达到 5 m 所需的最小速度：

<table><tr><th>v</th><th>Δh</th><th>h = 1 m + Δh</th></tr><tr><td>8.5 m/s</td><td>3.68 m</td><td>4.68 m</td></tr><tr><td>9 m/s</td><td>4.13 m</td><td>5.13 m</td></tr></table>

8.5 m/s 差一点，9 m/s 就够了。最后你把地点换到月球（g = 1.62 m/s²）。那里 3.5 m/s 只有 h ≈ 4.78 m，而 4 m/s 得到 Δh = 16 ÷ 3.24 m ≈ 4.94 m，即 h ≈ 5.94 m。同样 4 m/s 的速度在地球上只能让高度增加 0.82 m。`,
    en: `In the simulation an athlete runs up and the pole lifts them upwards. You changed the run-up speed v in steps of 0.5 m/s and read the height h reached. The program works in a simplified way: the height is **h = 1 m + Δh**, because the body's centre of mass is already about 1 m above the ground at take-off. There are no losses, and the arms do not push up extra.

First you saw **8 m/s**: Δh = 64 ÷ 19.62 m ≈ 3.26 m, so h ≈ 4.26 m. Then came the question about double the speed. For comparison: at 4 m/s Δh = 16 ÷ 19.62 m ≈ 0.82 m. From 4 m/s to 8 m/s, Δh grows to four times, because v is squared.

Next you had to find the minimum speed for 5 m on Earth (g = 9.81 m/s²):

<table><tr><th>v</th><th>Δh</th><th>h = 1 m + Δh</th></tr><tr><td>8.5 m/s</td><td>3.68 m</td><td>4.68 m</td></tr><tr><td>9 m/s</td><td>4.13 m</td><td>5.13 m</td></tr></table>

8.5 m/s is just not enough, 9 m/s is. Finally you set the place to the Moon (g = 1.62 m/s²). There 3.5 m/s gives only h ≈ 4.78 m, but 4 m/s gives Δh = 16 ÷ 3.24 m ≈ 4.94 m, so h ≈ 5.94 m. On Earth the same 4 m/s gains only 0.82 m of height.`
  },
  why: {
    de: `Während des Anlaufs steckt die Energie in der Bewegung: **E_kin = ½ · m · v²**. Beim Einstich des Stabes und beim Hochschwingen wird diese Energie umgebaut. Der Stab biegt sich dabei und speichert vorübergehend Energie wie eine Feder, dann streckt er sich und gibt sie wieder ab. Am höchsten Punkt ist die Bewegung fast zu Ende, und die Energie steckt in der Höhe: **E_Lage = m · g · Δh**. Nach dem [[energieerhaltung|Energieerhaltungssatz]] verschwindet dabei keine Energie, und es kommt auch keine neue hinzu. Im Idealfall ist also

½ · m · v² = m · g · Δh.

Auf beiden Seiten steht die Masse m. Sie lässt sich kürzen, und es bleibt Δh = v² : (2g). Ein schwerer Springer hat mehr Energie zu „verwandeln“, muss aber auch mehr Masse anheben – beides wächst im gleichen Maß.

Wichtig ist das Quadrat: Doppeltes Tempo bedeutet vierfache Bewegungsenergie, und damit vierfachen Höhengewinn. Darum lohnt sich jeder zusätzliche Zehntelmeter pro Sekunde beim Anlauf.

Ein Alltagsvergleich: Ein Skateboarder rollt in einer Halfpipe mit Schwung die Rampe hoch. Er kommt umso höher, je schneller er unten ist, und seine Masse ändert daran im Idealfall nichts. Beim Stabhochsprung wirkt der Stab wie die gebogene Rampe.

Der Mond hat die kleinere Fallbeschleunigung. Je kleiner g, desto weniger Energie braucht jeder Meter Höhe, deshalb steht g im Nenner. Mit g = 1,62 m/s² statt 9,81 m/s² ist bei gleichem Tempo der Höhengewinn Δh etwa 6-mal so groß.

Beachte auch, was die Simulation **nicht** zeigt: Echte Springer geben Energie durch Reibung ab, drücken sich aber mit den Armen am Stab nach oben und drehen den Körper über die Latte. Deshalb stimmt die Formel für Spitzenwerte nur ungefähr.`,
    zh: `助跑时，能量储存在运动中：**E_kin = ½ · m · v²**。撑竿插入和向上摆起时，这份能量被重新分配。撑竿弯曲，像弹簧一样暂时储存能量，然后伸直，把能量放出来。到最高点时运动几乎结束，能量储存在高度里：**E_Lage = m · g · Δh**。根据[[energieerhaltung]]，这个过程中能量既不消失，也不会凭空增加。所以在理想情况下

½ · m · v² = m · g · Δh。

两边都有质量 m，可以约掉，剩下 Δh = v² ÷ (2g)。体重大的人有更多的能量可以“转换”，但也要抬起更大的质量——两者按同样的比例增加。

关键在于平方：速度加倍，动能变为四倍，高度增加也变为四倍。所以助跑时每多一点速度都很值得。

日常的比较：滑板手在半管池里带着速度冲上斜坡。他底部速度越大，冲得越高；在理想情况下，他的质量对此没有影响。撑竿跳中，撑竿就像那段弯曲的斜坡。

月球的重力加速度较小。g 越小，每升高一米所需的能量越少，所以 g 在分母里。g = 1.62 m/s² 而不是 9.81 m/s²，同样的速度下高度增加 Δh 大约是 6 倍。

同样重要的是模拟**没有**显示的东西：真实的运动员会因摩擦损失能量，但他们会用手臂在撑竿上向上撑，还会翻转身体越过横杆。所以这个公式对顶尖成绩只是大致成立。`,
    en: `During the run-up the energy is in the motion: **E_kin = ½ · m · v²**. When the pole is planted and swings up, this energy is rearranged. The pole bends and temporarily stores energy like a spring, then straightens and gives it back. At the top the motion is almost over and the energy is in the height: **E_grav = m · g · Δh**. By the [[energieerhaltung|law of conservation of energy]] no energy disappears and none is added. So ideally

½ · m · v² = m · g · Δh.

The mass m is on both sides. It cancels, and Δh = v² ÷ (2g) is left. A heavy vaulter has more energy to "convert", but also more mass to lift – both grow in the same proportion.

The square matters: double the speed means four times the kinetic energy, and so four times the height gain. That is why every extra tenth of a metre per second in the run-up pays off.

An everyday comparison: a skateboarder rolls up the ramp of a half-pipe with speed. They get higher the faster they are at the bottom, and ideally their mass makes no difference. In the pole vault the pole acts like the curved ramp.

The Moon has the smaller acceleration due to gravity. The smaller g, the less energy each metre of height costs, which is why g is in the denominator. With g = 1.62 m/s² instead of 9.81 m/s², the height gain Δh at the same speed is about 6 times as big.

It is also important what the simulation does **not** show: real vaulters lose energy to friction, but they push up on the pole with their arms and turn their body over the bar. So the formula is only approximately right for top performances.`
  },
  formula: {
    intro: {
      de: 'Setze Bewegungsenergie und Lageenergie gleich und löse nach der Höhe auf. Das gilt für jeden Vorgang, bei dem Bewegung ohne Verluste in Höhe übergeht.',
      zh: '令动能等于重力势能，再解出高度。只要运动没有损失地转化为高度，这个公式就适用。',
      en: 'Set kinetic energy equal to gravitational potential energy and solve for the height. This holds for any process in which motion turns into height without losses.'
    },
    eq: 'Δh = v² / (2 · g)',
    read: {
      de: 'Höhengewinn gleich Geschwindigkeit zum Quadrat geteilt durch zwei mal Fallbeschleunigung. Die Gesamthöhe im Experiment ist h = 1 m + Δh.',
      zh: '高度增加等于速度的平方除以两倍的重力加速度。实验中的总高度是 h = 1 m + Δh。',
      en: 'height gain equals speed squared divided by two times the acceleration due to gravity. The total height in the experiment is h = 1 m + Δh.'
    },
    symbols: [
      ['Δh', { de: 'Höhengewinn in Metern (m), vom Absprung bis zum höchsten Punkt', zh: '高度增加，单位米（m），从起跳到最高点', en: 'height gain in metres (m), from take-off to the highest point' }],
      ['v', { de: 'Anlaufgeschwindigkeit in m/s', zh: '助跑速度，单位 m/s', en: 'run-up speed in m/s' }],
      ['g', { de: 'Fallbeschleunigung in m/s²: Erde 9,81, Mond 1,62', zh: '重力加速度，单位 m/s²：地球 9.81，月球 1.62', en: 'acceleration due to gravity in m/s²: Earth 9.81, Moon 1.62' }]
    ],
    example: {
      de: `Anlauf mit **6 m/s** auf der Erde: Δh = 36 : (2 · 9,81) m = 36 : 19,62 m ≈ **1,83 m**. Mit dem 1 m für den Schwerpunkt ergibt das h ≈ 2,83 m.

Mit **10 m/s** (die höchste Stufe der Simulation): Δh = 100 : 19,62 m ≈ 5,10 m, also h ≈ 6,10 m.

Rechne immer mit v in m/s und g in m/s², dann kommt Δh in Metern heraus. Wer km/h hat, teilt zuerst durch 3,6.`,
      zh: `在地球上以 **6 m/s** 助跑：Δh = 36 ÷ (2 · 9.81) m = 36 ÷ 19.62 m ≈ **1.83 m**。加上重心的 1 m，得 h ≈ 2.83 m。

**10 m/s**（模拟中的最高一档）：Δh = 100 ÷ 19.62 m ≈ 5.10 m，所以 h ≈ 6.10 m。

计算时 v 用 m/s，g 用 m/s²，得到的 Δh 就是以米为单位。如果给的是 km/h，先除以 3.6。`,
      en: `Run-up at **6 m/s** on Earth: Δh = 36 ÷ (2 · 9.81) m = 36 ÷ 19.62 m ≈ **1.83 m**. With the 1 m for the centre of mass that gives h ≈ 2.83 m.

At **10 m/s** (the highest step in the simulation): Δh = 100 ÷ 19.62 m ≈ 5.10 m, so h ≈ 6.10 m.

Always use v in m/s and g in m/s², then Δh comes out in metres. If you have km/h, divide by 3.6 first.`
    },
    deeper: {
      de: 'Warum gilt Δh = v² : (2g) auch für einen senkrecht geworfenen Ball? Auch hier wird Bewegungsenergie ohne Verlust in Lageenergie umgewandelt. Mit 10 m/s steigt er etwa 5,1 m. Der Stab ist nur ein Umweg, der die waagerechte Bewegung in eine senkrechte lenkt.',
      zh: '为什么 Δh = v² ÷ (2g) 对竖直上抛的球也成立？同样是动能无损失地转化为重力势能。10 m/s 时它大约升高 5.1 m。撑竿只是一条迂回的路，把水平运动引向竖直方向。',
      en: 'Why does Δh = v² ÷ (2g) also hold for a ball thrown straight up? There too, kinetic energy turns into gravitational potential energy without loss. At 10 m/s it rises about 5.1 m. The pole is only a detour that redirects the horizontal motion upwards.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Schwere Springer kommen niedriger, leichte höher.“', zh: '“重的运动员跳得低，轻的跳得高。”', en: '"Heavy vaulters get lower, light ones higher."' },
      fix: {
        de: 'In der Formel steht keine Masse, denn sie kürzt sich heraus. Bei gleichem Anlauftempo und im Idealfall (keine Verluste) springen beide gleich hoch. Im echten Sport spielen Kraft, Technik und Stabgröße eine Rolle – aber das ist nicht diese Formel.',
        zh: '公式里没有质量，因为它被约掉了。在理想情况（无损失）下，助跑速度相同，两人跳得一样高。真实比赛中力量、技术和撑竿的选择也有影响——但那不是这个公式。',
        en: 'There is no mass in the formula, because it cancels out. At the same run-up speed and ideally (no losses) both jump equally high. In real sport strength, technique and the choice of pole matter – but that is not this formula.'
      }
    },
    {
      claim: { de: '„Der Stab erzeugt Zusatzenergie.“', zh: '“撑竿产生额外的能量。”', en: '"The pole creates extra energy."' },
      fix: {
        de: 'Der Stab ist ein Energiespeicher wie eine Feder: Bewegungsenergie → Spannenergie im gebogenen Stab → Lageenergie. Er lenkt die Bewegung um und gibt zurück, was er vorher aufgenommen hat. Neue Energie entsteht nicht.',
        zh: '撑竿像弹簧一样是能量的储存器：动能 → 弯曲撑竿中的弹性势能 → 重力势能。它改变运动的方向，把先前吸收的能量再放出来。新的能量并不会产生。',
        en: 'The pole is an energy store like a spring: kinetic energy → elastic energy in the bent pole → gravitational potential energy. It redirects the motion and gives back what it took up. No new energy is created.'
      }
    },
    {
      claim: { de: '„Doppelt so schnell – doppelt so hoch.“', zh: '“速度加倍，高度也加倍。”', en: '"Twice as fast – twice as high."' },
      fix: {
        de: 'Δh wächst mit v², nicht mit v. Doppeltes Tempo gibt den vierfachen Höhengewinn Δh: von 0,82 m bei 4 m/s auf 3,26 m bei 8 m/s. Die Gesamthöhe h wird nicht vervierfacht, weil die 1 m für den Schwerpunkt fest bleibt.',
        zh: 'Δh 与 v² 成正比，而不是与 v。速度加倍，高度增加 Δh 变为四倍：4 m/s 时 0.82 m，8 m/s 时 3.26 m。总高度 h 并不会变为四倍，因为重心的 1 m 是固定的。',
        en: 'Δh grows with v², not with v. Double the speed gives four times the height gain Δh: from 0.82 m at 4 m/s to 3.26 m at 8 m/s. The total height h does not quadruple, because the 1 m for the centre of mass stays fixed.'
      }
    },
    {
      claim: { de: '„Auf dem Mond springt man bei gleichem Tempo mit der Gesamthöhe 6-mal so hoch.“', zh: '“在月球上，同样的速度总高度是地球的 6 倍。”', en: '"On the Moon the same speed gives 6 times the total height."' },
      fix: {
        de: 'Der **Höhengewinn Δh** ist etwa 6-mal so groß, denn g ist rund 6,06-mal kleiner (9,81 : 1,62). Die Gesamthöhe h nicht, weil die 1 m für den Schwerpunkt dazukommen: 5,94 m gegenüber 1,82 m.',
        zh: '是**高度增加 Δh** 大约为 6 倍，因为 g 小了约 6.06 倍（9.81 ÷ 1.62）。总高度 h 并不是，因为还要加上重心的 1 m：5.94 m 对 1.82 m。',
        en: 'It is the **height gain Δh** that is about 6 times as big, because g is about 6.06 times smaller (9.81 ÷ 1.62). The total height h is not, because the 1 m for the centre of mass is added: 5.94 m against 1.82 m.'
      }
    }
  ],
  life: {
    de: `**Spitzensport:** Spitzenspringer laufen mit knapp 10 m/s an. Nach der idealen Formel ergäbe das etwa 6,1 m, tatsächlich kommen sie über 6 m. Sie verlieren Energie, gewinnen aber durch das Drücken mit den Armen und den Körperschwung wieder etwas. Die Formel ist also ein gutes Gerüst, aber kein Rekordrechner.

**Ballspiele:** Ein senkrecht nach oben geworfener Ball mit 10 m/s steigt ohne Luftwiderstand etwa 5,1 m. Auch beim Hochsprung und beim Basketball-Sprung wird Anlauf- oder Absprungtempo zu Höhe.

**Technik:** Wenn Wasser durch ein Rohr bergab fließt, geht Lageenergie in Bewegungsenergie über. Dieselbe Formel gilt rückwärts. Wer 1 m³ Wasser (1000 kg) um 100 m anhebt, braucht idealerweise 1000 · 9,81 · 100 J = 981 000 J, das sind etwa 0,27 kWh.

**Nächstes Thema:** Genau darauf beruht das Pumpspeicherkraftwerk – im nächsten Experiment „Das Pumpspeicherkraftwerk“. Es pumpt Wasser nach oben und speichert so Energie, die später beim Herabfließen wieder frei wird.`,
    zh: `**竞技体育：** 顶尖选手助跑速度接近 10 m/s。按理想公式大约能跳到 6.1 m，实际成绩超过 6 m。他们会损失一些能量，但通过手臂向上撑和身体摆动又得到一部分补偿。所以这个公式是个不错的框架，但不是破纪录的计算器。

**球类运动：** 以 10 m/s 竖直上抛的球，在没有空气阻力时大约升高 5.1 m。跳高和篮球起跳时，助跑或起跳的速度同样会变成高度。

**技术：** 水沿管道下坡流动时，重力势能变为动能。同一个公式反过来也成立。把 1 m³ 水（1000 kg）抬高 100 m，理想情况下需要 1000 · 9.81 · 100 J = 981 000 J，约合 0.27 kWh。

**下一个主题：** 抽水蓄能电站正是基于这一点——下一个实验是“抽水蓄能电站”。它把水抽到高处来储存能量，水以后流下来时再把这些能量释放出来。`,
    en: `**Top sport:** top vaulters run up at almost 10 m/s. The ideal formula would give about 6.1 m, and in practice they clear over 6 m. They lose some energy but win some back by pushing with their arms and swinging the body. So the formula is a good framework, not a record calculator.

**Ball games:** a ball thrown straight up at 10 m/s rises about 5.1 m without air resistance. In the high jump and the basketball jump too, run-up or take-off speed turns into height.

**Technology:** when water flows downhill through a pipe, gravitational potential energy turns into kinetic energy. The same formula works backwards. Lifting 1 m³ of water (1000 kg) by 100 m takes ideally 1000 · 9.81 · 100 J = 981,000 J, which is about 0.27 kWh.

**Next topic:** this is exactly what the pumped-storage power station is based on – the next experiment, "The pumped-storage power station". It pumps water uphill and so stores energy that is released again when the water flows down.`
  },
  quiz: [
    {
      q: { de: 'Jemand läuft mit 7 m/s an (Erde, g = 9,81 m/s², ideal, ohne Verluste). Wie groß ist der Höhengewinn Δh?', zh: '某人以 7 m/s 助跑（地球，g = 9.81 m/s²，理想，无损失）。高度增加 Δh 是多少？', en: 'Someone runs up at 7 m/s (Earth, g = 9.81 m/s², ideal, no losses). What is the height gain Δh?' },
      options: [
        { de: 'etwa 2,5 m', zh: '约 2.5 m', en: 'about 2.5 m' },
        { de: 'etwa 5,0 m', zh: '约 5.0 m', en: 'about 5.0 m' },
        { de: '7 m', zh: '7 m', en: '7 m' }
      ],
      answer: 0,
      explain: { de: 'Δh = 49 : 19,62 m ≈ 2,5 m. Die 5,0 m ergeben sich, wenn man die 2 im Nenner vergisst.', zh: 'Δh = 49 ÷ 19.62 m ≈ 2.5 m。如果漏掉分母中的 2，就会得到 5.0 m。', en: 'Δh = 49 ÷ 19.62 m ≈ 2.5 m. The 5.0 m comes from forgetting the 2 in the denominator.' }
    },
    {
      q: { de: 'Zwei Springer mit 60 kg und 80 kg laufen beide mit 8 m/s an (ideal, ohne Verluste, gleicher Ort). Welcher Satz stimmt?', zh: '两位体重 60 kg 和 80 kg 的运动员都以 8 m/s 助跑（理想，无损失，同一地点）。哪句话正确？', en: 'Two vaulters of 60 kg and 80 kg both run up at 8 m/s (ideal, no losses, same place). Which statement is right?' },
      options: [
        { de: 'Beide erreichen denselben Höhengewinn.', zh: '两人的高度增加相同。', en: 'Both reach the same height gain.' },
        { de: 'Der 80-kg-Springer kommt höher, weil er mehr Energie hat.', zh: '80 kg 的运动员跳得更高，因为他的能量更多。', en: 'The 80 kg vaulter gets higher, because he has more energy.' },
        { de: 'Der 60-kg-Springer kommt höher, weil er leichter ist.', zh: '60 kg 的运动员跳得更高，因为他更轻。', en: 'The 60 kg vaulter gets higher, because he is lighter.' }
      ],
      answer: 0,
      explain: { de: 'Der 80-kg-Springer hat zwar mehr Bewegungsenergie, muss aber auch mehr Masse anheben. Die Masse kürzt sich: Beide gewinnen 3,26 m.', zh: '80 kg 的运动员虽然动能更大，但也要抬起更大的质量。质量被约掉：两人都增加 3.26 m。', en: 'The 80 kg vaulter has more kinetic energy, but also more mass to lift. The mass cancels: both gain 3.26 m.' }
    },
    {
      q: { de: 'Gleiches Anlauftempo, gleicher Springer (ideal, ohne Verluste): einmal auf der Erde, einmal auf dem Mond. Wie verhalten sich die Höhengewinne Δh?', zh: '同样的助跑速度、同一位运动员（理想，无损失）：一次在地球，一次在月球。高度增加 Δh 之间是什么关系？', en: 'Same run-up speed, same vaulter (ideal, no losses): once on Earth, once on the Moon. How do the height gains Δh compare?' },
      options: [
        { de: 'Auf dem Mond ist Δh etwa 6-mal so groß.', zh: '月球上的 Δh 大约是 6 倍。', en: 'On the Moon Δh is about 6 times as big.' },
        { de: 'Beide Δh sind gleich.', zh: '两个 Δh 相同。', en: 'Both Δh are equal.' },
        { de: 'Auf dem Mond ist Δh etwa 6-mal so klein.', zh: '月球上的 Δh 大约小 6 倍。', en: 'On the Moon Δh is about 6 times as small.' }
      ],
      answer: 0,
      explain: { de: 'Δh ist umgekehrt proportional zu g. Auf dem Mond ist g etwa 6-mal kleiner, also ist Δh etwa 6-mal größer.', zh: 'Δh 与 g 成反比。月球上 g 约小 6 倍，所以 Δh 约大 6 倍。', en: 'Δh is inversely proportional to g. On the Moon g is about 6 times smaller, so Δh is about 6 times bigger.' }
    }
  ],
  ledger: [
    { v: 3.26, calc: () => 64 / 19.62, note: 'Δh at 8 m/s on Earth (m)' },
    { v: 4.26, calc: () => 1 + 64 / 19.62, note: 'h at 8 m/s' },
    { v: 0.82, calc: () => 16 / 19.62, note: 'Δh at 4 m/s on Earth' },
    { v: 3.68, calc: () => 72.25 / 19.62, note: 'Δh at 8.5 m/s' },
    { v: 4.68, calc: () => 1 + 72.25 / 19.62, note: 'h at 8.5 m/s' },
    { v: 4.13, calc: () => 81 / 19.62, note: 'Δh at 9 m/s' },
    { v: 5.13, calc: () => 1 + 81 / 19.62, note: 'h at 9 m/s' },
    { v: 4.78, calc: () => 1 + 12.25 / 3.24, note: 'h at 3.5 m/s on Moon' },
    { v: 4.94, calc: () => 16 / 3.24, note: 'Δh at 4 m/s on Moon' },
    { v: 5.94, calc: () => 1 + 16 / 3.24, note: 'h at 4 m/s on Moon' },
    { v: 1.82, calc: () => 1 + 16 / 19.62, note: 'h at 4 m/s on Earth' },
    { v: 19.62, calc: () => 2 * 9.81, note: '2g' },
    { v: 3.24, calc: () => 2 * 1.62, note: '2g on Moon' },
    { v: 6.06, calc: () => 9.81 / 1.62, note: 'g ratio Earth/Moon' },
    { v: 1.83, calc: () => 36 / 19.62, note: 'Δh at 6 m/s' },
    { v: 2.83, calc: () => 1 + 36 / 19.62, note: 'h at 6 m/s' },
    { v: 5.1, calc: () => 100 / 19.62, approx: true, note: 'Δh at 10 m/s (also ball thrown at 10 m/s)' },
    { v: 6.1, calc: () => 1 + 100 / 19.62, approx: true, note: 'h at 10 m/s' },
    { v: 981000, calc: () => 1000 * 9.81 * 100, note: 'energy to lift 1000 kg by 100 m (J)' },
    { v: 0.27, calc: () => 981000 / 3.6e6, approx: true, note: 'same in kWh' },
    { v: 2.5, calc: () => 49 / 19.62, approx: true, note: 'quiz 1 Δh at 7 m/s' },
    { v: 5.0, calc: () => 49 / 9.81, approx: true, note: 'quiz 1 wrong option, g without 2' }
  ]
});
