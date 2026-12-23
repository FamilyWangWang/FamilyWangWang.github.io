/* S-D11 · Wissen: Erdbebenwellen verraten das Erdinnere / 地震波揭示地球内部 / Earthquake waves reveal the Earth’s interior */
Lab.deep({
  id: 'S-D11',
  lead: {
    de: 'Niemand kann tiefer als ein paar Kilometer in die Erde schauen – aber Erdbebenwellen laufen mitten hindurch. Wann und wo sie ankommen, verrät, woraus das Erdinnere besteht: Die [[transversalwelle|S-Wellen]] fehlen hinter dem Kern, also ist der äußere Kern **flüssig**.',
    zh: '人类只能看到地下很浅的地方——地震波却能穿过整个地球。它们何时到达、到达何处，透露出地球内部是什么：地核背后收不到 S 波（[[transversalwelle]]），所以外核是**液态**的。',
    en: 'Nobody can look more than a few kilometres into the Earth – but earthquake waves run right through it. When and where they arrive tells us what the interior is made of: the [[transversalwelle|S waves]] are missing behind the core, so the outer core is **liquid**.'
  },
  seen: {
    de: `Im Querschnitt der Erde siehst du oben das Beben, darunter Mantel, äußeren und inneren Kern. Die Station verschiebst du am Regler; ihre Entfernung ist der Winkel am Erdmittelpunkt, 1° sind etwa 111 km. Die Anzeige nennt die Laufzeit beider Wellen, das Diagramm zeigt sie als blaue P-Kurve und rote S-Kurve.

Zuerst hast du getippt, welche Welle bei 40° früher da ist: die **P-Welle**. Dann hast du die Station auf 60° und 90° geschoben:

<table><tr><th>Winkel</th><th>Entfernung</th><th>P</th><th>S</th><th>S − P</th></tr><tr><td>40°</td><td>4450 km</td><td>7,6 min</td><td>13,7 min</td><td>6,1 min</td></tr><tr><td>60°</td><td>6670 km</td><td>10,1 min</td><td>18,2 min</td><td>8,1 min</td></tr><tr><td>90°</td><td>10 010 km</td><td>12,8 min</td><td>23,3 min</td><td>10,5 min</td></tr></table>

Je weiter die Station, desto später kommen beide Wellen – und desto größer wird ihr Abstand. Die Strahlen im Querschnitt sind gebogen.

Danach ging es hinter 103°. Bei **120°** (13 340 km) zeigt die Anzeige für P und S: „kommt nicht direkt an“. Bei **150°** (16 680 km) ist die P-Welle wieder da, nach etwa 19,7 min, die S-Welle nicht. Am Erdrand markiert ein blauer Bogen die [[schattenzone|Schattenzone]] der P-Wellen (103° bis 140°), ein roter den Bereich ohne direkte S-Wellen (103° bis 180°).`,
    zh: `在地球剖面图上，最上方是地震，往下是地幔、外核和内核。用滑块移动台站；台站距离用地心角表示，1° 约为 111 km。读数给出两种波的走时，图表里蓝色是 P 波曲线，红色是 S 波曲线。

你先猜 40° 处哪种波先到：**P 波**。然后把台站移到 60° 和 90°：

<table><tr><th>角度</th><th>距离</th><th>P</th><th>S</th><th>S − P</th></tr><tr><td>40°</td><td>4450 km</td><td>7.6 min</td><td>13.7 min</td><td>6.1 min</td></tr><tr><td>60°</td><td>6670 km</td><td>10.1 min</td><td>18.2 min</td><td>8.1 min</td></tr><tr><td>90°</td><td>10 010 km</td><td>12.8 min</td><td>23.3 min</td><td>10.5 min</td></tr></table>

台站越远，两种波到得越晚——它们之间的时间差也越大。剖面图里的射线是弯曲的。

接着越过 103°。在 **120°**（13 340 km）处，读数显示 P 波和 S 波都“不能直接到达”。在 **150°**（16 680 km）处，P 波又出现了，约 19.7 min 后到达，S 波仍然没有。地球边缘的蓝色弧线标出 P 波的[[schattenzone]]（103° 到 140°），红色弧线标出没有直达 S 波的范围（103° 到 180°）。`,
    en: `In the cross-section of the Earth you see the quake at the top, and below it the mantle, outer core and inner core. You move the station with the slider; its distance is the angle at the Earth’s centre, 1° being about 111 km. The readout gives the travel time of both waves, and the diagram shows them as a blue P curve and a red S curve.

First you guessed which wave is earlier at 40°: the **P wave**. Then you moved the station to 60° and 90°:

<table><tr><th>Angle</th><th>Distance</th><th>P</th><th>S</th><th>S − P</th></tr><tr><td>40°</td><td>4450 km</td><td>7.6 min</td><td>13.7 min</td><td>6.1 min</td></tr><tr><td>60°</td><td>6670 km</td><td>10.1 min</td><td>18.2 min</td><td>8.1 min</td></tr><tr><td>90°</td><td>10,010 km</td><td>12.8 min</td><td>23.3 min</td><td>10.5 min</td></tr></table>

The farther the station, the later both waves arrive – and the bigger the gap between them. The rays in the cross-section are bent.

Then you went beyond 103°. At **120°** (13,340 km) the readout says for both P and S: "does not arrive directly". At **150°** (16,680 km) the P wave is back, after about 19.7 min, but the S wave is not. On the rim of the Earth a blue arc marks the [[schattenzone|shadow zone]] of the P waves (103° to 140°), a red one the region without direct S waves (103° to 180°).`
  },
  why: {
    de: `**Zwei Arten zu schwingen.** Stell dir eine lange Schraubenfeder vor. Stößt du ein Ende in Längsrichtung an, laufen Verdichtungen durch die Feder: eine [[longitudinalwelle|Longitudinalwelle]] wie die P-Welle. Schüttelst du das Ende quer, läuft eine Querauslenkung hindurch wie bei der S-Welle.

**Was treibt eine Welle an?** Ein Teilchen wird ausgelenkt, und eine rückstellende Kraft zieht seine Nachbarn mit. Beim Zusammendrücken wehrt sich jedes Material, auch Wasser. Beim seitlichen Verschieben von Schichten – der **Scherung** – wehrt sich nur ein Festkörper. Wackelpudding federt zurück, wenn du ihn seitlich anstößt; Wasser fließt einfach nach. Ohne Rückstellkraft keine S-Welle.

**Warum ist P schneller?** Bei der P-Welle wirkt der Widerstand gegen das Zusammendrücken zusätzlich zum Scherwiderstand. Stärkere Rückstellkräfte bedeuten eine schnellere Welle.

**Warum sind die Strahlen krumm?** Im Mantel nimmt die Geschwindigkeit im Großen und Ganzen mit der Tiefe zu. Eine schräg nach unten laufende Welle wird dabei ständig ein wenig vom Lot weg gebrochen: Sie wird immer flacher und biegt schließlich wieder nach oben.

**Warum der Schatten?** An der Grenze zum äußeren Kern, 2890 km tief, sinkt die Geschwindigkeit der P-Welle plötzlich stark. Wie Licht beim Eintritt in Glas wird sie zum Lot hin geknickt ([[brechung|Brechung]]), also tiefer in die Erde. Darum taucht sie erst weit hinten wieder auf, und dazwischen bleibt eine Lücke. Die S-Welle kann in die Flüssigkeit gar nicht hinein.

**Und der innere Kern?** 1936 erklärte die dänische Forscherin Inge Lehmann schwache P-Wellen, die mitten in der Schattenzone ankommen: Ab etwa 5150 km Tiefe gibt es einen inneren Kern, in dem die Wellen schneller laufen. Seine Grenze reflektiert und bricht sie in die Schattenzone. Dass er fest ist – wegen des riesigen Drucks –, wurde erst später nachgewiesen. Das Modell im Versuch zeigt diese schwachen Wellen nicht.`,
    zh: `**两种振动方式。** 想象一根长长的螺旋弹簧。沿着弹簧方向推一下一端，疏密相间的压缩传过弹簧：这就是像 P 波那样的[[longitudinalwelle]]。把端点横向抖一下，传过去的是像 S 波那样的横向偏移。

**是什么驱动波？** 一个质点偏离位置，回复力带动相邻的质点。压缩时任何材料都会抵抗，水也一样。让一层相对另一层横向错动——即**剪切**——则只有固体会抵抗。果冻被横向推一下会弹回来；水只是流开。没有回复力，就没有 S 波。

**P 波为什么更快？** 在 P 波中，除了抗剪切，还有抗压缩的作用。回复力越强，波就越快。

**射线为什么弯曲？** 地幔中的波速总体上随深度增大。斜向下传播的波因此不断地稍稍偏离法线：它的方向越来越平，最后又拐向上方。

**为什么会有阴影区？** 在 2890 km 深的外核边界，P 波的速度突然大幅下降。就像光进入玻璃那样，它向法线方向偏折（[[brechung]]），也就是更深地钻进地球内部。所以它要到很远的地方才重新露头，中间留下一段空白。S 波则根本进不了液体。

**那内核呢？** 1936 年，丹麦科学家英格·莱曼解释了到达阴影区中间的微弱 P 波：从约 5150 km 深处起还有一个内核，波在其中传播得更快。内核边界把波反射、折射进阴影区。内核是固态的（因为压力极大），这一点后来才得到证实。实验中的模型没有显示这些微弱的波。`,
    en: `**Two ways to vibrate.** Picture a long coil spring. Push one end along its length and compressions run through it: a [[longitudinalwelle|longitudinal wave]] like the P wave. Shake the end sideways and a sideways deflection runs through it, like the S wave.

**What drives a wave?** A particle is displaced, and a restoring force drags its neighbours along. Every material resists being squeezed, water too. Only a solid resists having its layers slid sideways – **shearing**. Jelly springs back when you nudge it sideways; water just flows. No restoring force, no S wave.

**Why is P faster?** In the P wave the resistance to compression acts in addition to the resistance to shear. Stronger restoring forces mean a faster wave.

**Why are the rays curved?** In the mantle the speed by and large increases with depth. So a wave travelling down at a slant is all the time refracted a little away from the normal: it gets flatter and flatter and finally bends back up.

**Why the shadow?** At the boundary of the outer core, 2890 km down, the speed of the P wave suddenly drops a lot. Like light entering glass, it is bent towards the normal ([[brechung|refraction]]), that is, deeper into the Earth. So it only surfaces again far away, leaving a gap in between. The S wave cannot enter the liquid at all.

**And the inner core?** In 1936 the Danish scientist Inge Lehmann explained weak P waves that arrive in the middle of the shadow zone: from about 5150 km down there is an inner core in which the waves travel faster. Its boundary reflects and refracts them into the shadow zone. That it is solid – because of the enormous pressure – was only shown later. The model in the experiment does not show these weak waves.`
  },
  formula: {
    intro: {
      de: 'Zwei Materialeigenschaften und die [[dichte|Dichte]] legen die Wellengeschwindigkeiten fest: wie schwer sich das Gestein zusammendrücken und wie schwer es sich scheren lässt.',
      zh: '两种材料性质加上[[dichte]]决定了波速：岩石有多难压缩、有多难剪切。',
      en: 'Two material properties and the [[dichte|density]] fix the wave speeds: how hard the rock is to compress and how hard it is to shear.'
    },
    eq: 'v_S = √(G / ρ)    v_P = √((K + 4/3 · G) / ρ)',
    read: {
      de: 'v S gleich Wurzel aus G durch Rho. v P gleich Wurzel aus K plus vier Drittel G, durch Rho.',
      zh: 'v S 等于根号下 G 除以 ρ。v P 等于根号下（K 加三分之四 G）除以 ρ。',
      en: 'v S equals the square root of G over rho. v P equals the square root of K plus four thirds G, over rho.'
    },
    symbols: [
      ['v_P, v_S', { de: 'Geschwindigkeit der P- und der S-Welle (m/s)', zh: 'P 波和 S 波的速度（m/s）', en: 'speed of the P and S wave (m/s)' }],
      ['K', { de: 'Kompressionsmodul: Widerstand gegen Zusammendrücken (Pa)', zh: '体积模量：抵抗压缩的能力（Pa）', en: 'bulk modulus: resistance to compression (Pa)' }],
      ['G', { de: 'Schubmodul: Widerstand gegen Scherung (Pa); in Flüssigkeiten G = 0', zh: '剪切模量：抵抗剪切的能力（Pa）；液体中 G = 0', en: 'shear modulus: resistance to shear (Pa); in liquids G = 0' }],
      ['ρ', { de: 'Dichte (kg/m³)', zh: '密度（kg/m³）', en: 'density (kg/m³)' }]
    ],
    example: {
      de: `**Flüssigkeit:** G = 0, also v_S = √(0 / ρ) = 0. Die S-Welle läuft nicht. Für P bleibt v_P = √(K / ρ).

**Mit deinen Messwerten bei 40°:** Nimmt man für beide Wellen denselben Weg s an, gilt v_P / v_S = (s / t_P) / (s / t_S) = t_S / t_P = 13,7 min / 7,6 min ≈ 1,8.

Quadriert man die beiden Formeln und teilt sie, folgt (v_P / v_S)² = K / G + 4/3. Also K / G = 1,8² − 4/3 ≈ 1,9. Das Gestein lässt sich im Mittel entlang des Weges also etwa doppelt so schwer zusammendrücken wie scheren.`,
      zh: `**液体：** G = 0，所以 v_S = √(0 / ρ) = 0。S 波无法传播。P 波仍有 v_P = √(K / ρ)。

**用你在 40° 处的读数：** 假设两种波走同一条路程 s，则 v_P / v_S = (s / t_P) / (s / t_S) = t_S / t_P = 13.7 min / 7.6 min ≈ 1.8。

把两个公式平方后相除，得 (v_P / v_S)² = K / G + 4/3。所以 K / G = 1.8² − 4/3 ≈ 1.9。也就是说，沿这条路径平均来看，岩石抗压缩的能力约是抗剪切的两倍。`,
      en: `**Liquid:** G = 0, so v_S = √(0 / ρ) = 0. The S wave does not travel. For P, v_P = √(K / ρ) remains.

**With your readings at 40°:** assuming both waves take the same path s, v_P / v_S = (s / t_P) / (s / t_S) = t_S / t_P = 13.7 min / 7.6 min ≈ 1.8.

Squaring both formulas and dividing gives (v_P / v_S)² = K / G + 4/3. So K / G = 1.8² − 4/3 ≈ 1.9. On average along the path, the rock is about twice as hard to compress as to shear.`
    },
    deeper: {
      de: 'Zur Brechung an der Kerngrenze: Unten im Mantel läuft die P-Welle mit etwa 13,7 km/s, oben im äußeren Kern nur mit etwa 8,1 km/s. Nach dem Brechungsgesetz gilt sin α₂ = sin α₁ · v₂ / v₁. Bei α₁ = 45° zum Lot folgt sin α₂ = 0,707 · 8,1 / 13,7 ≈ 0,42, also α₂ ≈ 25°: ein deutlicher Knick zum Lot hin.',
      zh: '关于核幔边界的折射：地幔底部 P 波速度约 13.7 km/s，外核顶部只有约 8.1 km/s。由折射定律 sin α₂ = sin α₁ · v₂ / v₁。若入射角（与法线的夹角）α₁ = 45°，则 sin α₂ = 0.707 · 8.1 / 13.7 ≈ 0.42，即 α₂ ≈ 25°：明显地偏向法线。',
      en: 'On the refraction at the core boundary: at the bottom of the mantle the P wave travels at about 13.7 km/s, at the top of the outer core at only about 8.1 km/s. The law of refraction gives sin α₂ = sin α₁ · v₂ / v₁. At α₁ = 45° to the normal, sin α₂ = 0.707 · 8.1 / 13.7 ≈ 0.42, so α₂ ≈ 25°: a clear bend towards the normal.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Hinter 103° fehlen die S-Wellen, weil sie unterwegs zu schwach geworden sind.“', zh: '“103° 以外没有 S 波，是因为它们在路上变得太弱了。”', en: '"Beyond 103° the S waves are missing because they have become too weak on the way."' },
      fix: {
        de: 'Allmähliches Schwächerwerden gäbe keine so scharfe Grenze. Genau die Strahlen, die weiter als 103° kämen, treffen auf den Kern – und in eine Flüssigkeit kann keine S-Welle eindringen.',
        zh: '逐渐减弱不会产生这样清晰的界限。恰恰是那些本该到达 103° 以外的射线会碰到地核——而 S 波无法进入液体。',
        en: 'Gradual weakening would not give such a sharp limit. It is exactly the rays that would reach beyond 103° that hit the core – and no S wave can enter a liquid.'
      }
    },
    {
      claim: { de: '„In der Schattenzone kommt vom Beben überhaupt nichts an.“', zh: '“阴影区里完全收不到这次地震的任何信号。”', en: '"Nothing at all from the quake arrives in the shadow zone."' },
      fix: {
        de: 'Es fehlen nur die **direkten** Wellen. Wellen entlang der Erdoberfläche (oft sogar die stärksten) und reflektierte Wellen kommen trotzdem an – auch die schwachen P-Wellen, durch die Inge Lehmann den inneren Kern entdeckte.',
        zh: '缺少的只是**直达**波。沿地表传播的波（往往还是最强的）和反射波仍然会到达——其中也包括那些微弱的 P 波，英格·莱曼正是由此发现了内核。',
        en: 'Only the **direct** waves are missing. Waves along the surface (often even the strongest) and reflected waves still arrive – including the weak P waves through which Inge Lehmann discovered the inner core.'
      }
    },
    {
      claim: { de: '„Unter der festen Kruste ist die Erde flüssig, der Mantel besteht aus Magma.“', zh: '“坚硬的地壳下面是液态的，地幔由岩浆组成。”', en: '"Below the solid crust the Earth is liquid; the mantle is made of magma."' },
      fix: {
        de: 'S-Wellen laufen durch den ganzen Mantel, also ist er fest. Er ist heiß und verformt sich nur über sehr lange Zeiten langsam. Flüssig ist erst der äußere Kern ab 2890 km; Magma entsteht nur stellenweise.',
        zh: 'S 波能穿过整个地幔，所以地幔是固态的。它很热，只在非常长的时间里缓慢变形。液态的是 2890 km 以下的外核；岩浆只在局部生成。',
        en: 'S waves travel through the whole mantle, so it is solid. It is hot and deforms only slowly over very long times. Only the outer core, from 2890 km, is liquid; magma forms only in places.'
      }
    },
    {
      claim: { de: '„Die Wellen laufen auf geraden Linien vom Beben zur Station.“', zh: '“波沿直线从震源传到台站。”', en: '"The waves travel in straight lines from the quake to the station."' },
      fix: {
        de: 'Nur bei überall gleicher Geschwindigkeit. Im Mantel werden die Wellen nach unten hin schneller, darum sind ihre Wege gebogen. Deshalb darf man auch nicht einfach „Entfernung an der Oberfläche durch Laufzeit“ als Geschwindigkeit im Gestein nehmen.',
        zh: '只有各处波速相同时才如此。地幔中越往下波速越大，所以路径是弯的。因此也不能简单地用“地表距离除以走时”当作岩石中的波速。',
        en: 'Only if the speed were the same everywhere. In the mantle the waves get faster downwards, so their paths are curved. That is also why you must not simply take "distance along the surface divided by travel time" as the speed in the rock.'
      }
    }
  ],
  life: {
    de: `**Erdbebenwarnung:** In Japan registrieren Messgeräte die schnelle P-Welle und lösen Warnungen aus, bevor die meist stärkeren Erschütterungen eintreffen – oft sind es nur Sekunden, aber genug, um Züge abzubremsen.

**Durchleuchten ohne Bohren:** Geophysiker erzeugen selbst kleine Wellen, etwa mit Vibrationsfahrzeugen, und werten die Echos aus. So suchen sie nach Speichergestein oder prüfen den Untergrund. Die Idee ähnelt dem Ultraschallbild beim Arzt.

In der nächsten Lektion **„Ein Erdbeben orten“** nutzt du den Zeitabstand zwischen P und S, um aus drei Stationen den Ort eines Bebens zu finden.`,
    zh: `**地震预警：** 在日本，仪器记录到速度快的 P 波后就发出警报，赶在通常更强烈的震动到来之前——往往只有几秒钟，但足以让列车减速。

**不钻孔的透视：** 地球物理学家自己制造小型地震波（例如用震源车），再分析回波，由此寻找储油岩层或检查地下结构。思路和医院的超声成像相似。

在下一课**“确定地震的位置”**中，你将利用 P 波与 S 波的时间差，根据三个台站找出地震的位置。`,
    en: `**Earthquake warning:** in Japan instruments detect the fast P wave and trigger warnings before the usually stronger shaking arrives – often just seconds, but enough to slow down trains.

**Looking inside without drilling:** geophysicists make small waves themselves, for example with vibrator trucks, and analyse the echoes. That way they search for reservoir rock or check the ground. The idea resembles an ultrasound picture at the doctor’s.

In the next lesson, **"Locating an earthquake"**, you use the gap between P and S to find the position of a quake from three stations.`
  },
  quiz: [
    {
      q: { de: 'Im Modell des Versuchs: Eine Station empfängt eine direkte P-Welle, aber keine direkte S-Welle. Welche Entfernung passt?', zh: '按实验中的模型：某台站收到直达 P 波，但收不到直达 S 波。下列哪个距离符合？', en: 'In the model of the experiment: a station receives a direct P wave but no direct S wave. Which distance fits?' },
      options: [
        { de: '150°', zh: '150°', en: '150°' },
        { de: '120°', zh: '120°', en: '120°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '40°', zh: '40°', en: '40°' }
      ],
      answer: 0,
      explain: { de: 'Bis 103° kommen beide an, von 103° bis 140° keine von beiden direkt, ab 140° nur die P-Welle.', zh: '103° 以内两种波都能到达，103° 到 140° 两者都不能直接到达，140° 以外只有 P 波。', en: 'Up to 103° both arrive, from 103° to 140° neither arrives directly, from 140° only the P wave.' }
    },
    {
      q: { de: 'Dasselbe Beben: Station A misst zwischen P und S 6,1 min, Station B 10,5 min. Beide empfangen die direkten Wellen. Was folgt?', zh: '同一次地震：A 台站测得 P、S 时间差 6.1 min，B 台站测得 10.5 min。两站收到的都是直达波。由此可知什么？', en: 'Same quake: station A measures 6.1 min between P and S, station B 10.5 min. Both receive the direct waves. What follows?' },
      options: [
        { de: 'B ist weiter vom Beben entfernt als A.', zh: 'B 离地震比 A 远。', en: 'B is farther from the quake than A.' },
        { de: 'A ist weiter vom Beben entfernt als B.', zh: 'A 离地震比 B 远。', en: 'A is farther from the quake than B.' },
        { de: 'Bei B war das Beben stärker.', zh: '在 B 处地震更强。', en: 'The quake was stronger at B.' }
      ],
      answer: 0,
      explain: { de: 'Der Abstand wächst mit der Entfernung: 6,1 min gehören zu 40°, 10,5 min zu 90°. Die Stärke ändert die Laufzeiten nicht.', zh: '时间差随距离增大：6.1 min 对应 40°，10.5 min 对应 90°。震级不改变走时。', en: 'The gap grows with distance: 6.1 min belongs to 40°, 10.5 min to 90°. The strength does not change the travel times.' }
    },
    {
      q: { de: 'Warum läuft eine P-Welle durch eine Flüssigkeit, eine S-Welle aber nicht?', zh: '为什么 P 波能穿过液体，S 波却不能？', en: 'Why does a P wave travel through a liquid but an S wave does not?' },
      options: [
        { de: 'Eine Flüssigkeit wehrt sich gegen Zusammendrücken, aber nicht gegen Scherung.', zh: '液体抵抗压缩，但不抵抗剪切。', en: 'A liquid resists compression but not shear.' },
        { de: 'Eine Flüssigkeit lässt sich nicht zusammendrücken, aber scheren.', zh: '液体不抵抗压缩，但抵抗剪切。', en: 'A liquid does not resist compression but does resist shear.' },
        { de: 'S-Wellen sind zu langsam, um in eine Flüssigkeit einzudringen.', zh: 'S 波太慢，无法进入液体。', en: 'S waves are too slow to get into a liquid.' }
      ],
      answer: 0,
      explain: { de: 'K ist in Flüssigkeiten groß, G = 0. Damit ist v_S = 0, v_P = √(K / ρ) aber nicht.', zh: '液体的 K 很大，而 G = 0。所以 v_S = 0，而 v_P = √(K / ρ) 不为零。', en: 'In liquids K is large but G = 0. So v_S = 0, but v_P = √(K / ρ) is not.' }
    }
  ],
  ledger: [
    { v: 4450, calc: () => Math.round(40 * 111.2 / 10) * 10, note: 'km at 40° (sim readout)' },
    { v: 6670, calc: () => Math.round(60 * 111.2 / 10) * 10, note: 'km at 60°' },
    { v: 10010, calc: () => Math.round(90 * 111.2 / 10) * 10, note: 'km at 90°' },
    { v: 13340, calc: () => Math.round(120 * 111.2 / 10) * 10, note: 'km at 120°' },
    { v: 16680, calc: () => Math.round(150 * 111.2 / 10) * 10, note: 'km at 150°' },
    { v: 7.6, calc: () => 7.6, note: 'tP(40), sim table' },
    { v: 13.7, calc: () => 13.7, note: 'tS(40), sim table' },
    { v: 10.1, calc: () => 10.1, note: 'tP(60)' },
    { v: 18.2, calc: () => 18.2, note: 'tS(60)' },
    { v: 12.8, calc: () => 12.8, note: 'tP(90)' },
    { v: 23.3, calc: () => 23.3, note: 'tS(90)' },
    { v: 6.1, calc: () => 13.7 - 7.6, note: 'S−P at 40°' },
    { v: 8.1, calc: () => 18.2 - 10.1, note: 'S−P at 60°' },
    { v: 10.5, calc: () => 23.3 - 12.8, note: 'S−P at 90°' },
    { v: 19.7, calc: () => Number((19.4 + (19.9 - 19.4) * (150 - 140) / 20).toLocaleString("en-US", { maximumFractionDigits: 1 })), note: 'tP(150) as displayed' },
    { v: 1.8, calc: () => 13.7 / 7.6, note: 'tS/tP at 40°' },
    { v: 1.9, calc: () => Math.pow(13.7 / 7.6, 2) - 4 / 3, note: 'K/G' },
    { v: 0.707, calc: () => Math.sin(Math.PI / 4), note: 'sin 45°' },
    { v: 0.42, calc: () => Math.sin(Math.PI / 4) * 8.1 / 13.7, note: 'sin α2' },
    { v: 25, calc: () => Math.asin(Math.sin(Math.PI / 4) * 8.1 / 13.7) * 180 / Math.PI, note: 'α2 in degrees' }
  ]
});
