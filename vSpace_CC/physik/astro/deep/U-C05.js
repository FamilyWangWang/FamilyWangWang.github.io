/* U-C05 · Wissen: Wie groß sind Sterne? / 恒星有多大？ / How big are stars? */
Lab.deep({
  id: 'U-C05',
  lead: {
    de: 'Sterne sind nicht alle gleich groß: Ein Weißer Zwerg ist etwa so groß wie die Erde, ein Überriese wie Beteigeuze rund 760-mal so groß wie die Sonne (ein Schätzwert). Um solche Größen zu begreifen, verkleinern wir alles im selben [[massstab]]. Und weil das [[volumen]] mit der **dritten Potenz** des Durchmessers wächst, wirken die Unterschiede im Rauminhalt gewaltig.',
    zh: '恒星并不是一样大：白矮星大约和地球一样大，像参宿四这样的超巨星直径约为太阳的 760 倍（估计值）。要理解这样的大小，我们把一切按同一[[massstab]]缩小。又因为[[volumen]]随直径的**三次方**增长，体积上的差别大得惊人。',
    en: 'Stars are not all the same size: a white dwarf is about as large as the Earth, a supergiant such as Betelgeuse about 760 times as large as the Sun (an estimate). To grasp such sizes we shrink everything by the same [[massstab|scale]]. And because the [[volumen|volume]] grows with the **third power** of the diameter, the differences in volume are enormous.'
  },
  seen: {
    de: `Im Labor stand zuerst die Sonne neben einem zweiten Stern. Die Sonne ist unser Maßstab: Ihr Durchmesser beträgt rund 1 390 000 km (das Labor sagt gerundet 1,4 Millionen km). Die Erde hat 12 742 km, also passt der Erddurchmesser etwa 109-mal in den Sonnendurchmesser. Jeder andere Stern wird als Vielfaches des Sonnendurchmessers angegeben. Die Werte sind gerundet, und bei Beteigeuze ist der Wert besonders unsicher, weil dieser Stern seine Größe verändert:

<table><tr><th>Stern</th><th>Durchmesser</th><th>im Modell (Sonne 10 cm)</th></tr><tr><td>Sirius B (Weißer Zwerg)</td><td>0,0084-facher</td><td>0,84 mm</td></tr><tr><td>Sonne</td><td>1-facher</td><td>10 cm</td></tr><tr><td>Sirius A</td><td>1,7-facher</td><td>17 cm</td></tr><tr><td>Arktur (Riese)</td><td>25-facher</td><td>2,5 m</td></tr><tr><td>Beteigeuze (Überriese)</td><td>760-facher</td><td>76 m</td></tr></table>

Die Werte stehen im Labor bei dem Stern, den du eingestellt hast: Faktor, Größe im Modell und Volumen als Vielfaches der Sonne (bei Arktur 15 625-fach). Beim Schieberegler „Modell-Sonne: Durchmesser“ rechnet das Labor jedes Mal Durchmesser mal Faktor. Arktur und Beteigeuze sind für das Bild zu groß: Das Labor zeichnet von ihnen nur einen Ausschnitt, die Größe liest du am Zahlenwert ab.

**Aufgabe Schulhof:** Beteigeuze sollte auf 30 m passen. Mit einer Modell-Sonne von 1 cm ist Beteigeuze 7,6 m groß, mit 3 cm sind es 22,8 m – das passt. Mit 4 cm wären es 30,4 m, also knapp zu viel. Also höchstens 3 cm: eine Murmel neben einem Haus.

**Aufgabe kleiner als 1 mm:** Bei 10 cm für die Sonne ist Sirius B nur 0,84 mm groß – etwa so wie die Erde im selben Modell (0,92 mm). Diesen Erdwert zeigt das Labor nicht an, du rechnest ihn unten selbst aus.`,
    zh: `实验室里先是太阳和另一颗恒星并排。太阳是我们的标尺：它的直径约为 139 万 km（实验室里取整为 140 万 km）。地球直径是 12 742 km，所以太阳直径大约是地球直径的 109 倍。其他恒星的直径都写成太阳直径的若干倍。这些数值都是取整后的，参宿四的数值尤其不确定，因为这颗星的大小会变化：

<table><tr><th>恒星</th><th>直径</th><th>模型中（太阳 10 cm）</th></tr><tr><td>天狼星 B（白矮星）</td><td>0.0084 倍</td><td>0.84 mm</td></tr><tr><td>太阳</td><td>1 倍</td><td>10 cm</td></tr><tr><td>天狼星 A</td><td>1.7 倍</td><td>17 cm</td></tr><tr><td>大角星（巨星）</td><td>25 倍</td><td>2.5 m</td></tr><tr><td>参宿四（超巨星）</td><td>760 倍</td><td>76 m</td></tr></table>

这些数值显示在你所选的恒星旁边：倍数、模型中的大小，以及体积是太阳的多少倍（大角星为 15 625 倍）。调节“模型太阳的直径”滑块时，实验室每次都用直径乘以倍数来计算。大角星和参宿四对画面来说太大，实验室只画出它们的一小段，大小要看数值。

**校园任务：** 参宿四要放进 30 m 的长度。模型太阳取 1 cm 时，参宿四是 7.6 m；取 3 cm 时是 22.8 m——放得下。取 4 cm 则是 30.4 m，刚好超出一点。所以最多 3 cm：就像房子旁边的一颗弹珠。

**小于 1 mm 的任务：** 模型太阳 10 cm 时，天狼星 B 只有 0.84 mm——和同一模型中的地球（0.92 mm）差不多大。实验室不显示地球的数值，下面你自己来算。`,
    en: `In the lab the Sun first stood next to a second star. The Sun is our yardstick: its diameter is about 1,390,000 km (the lab says 1.4 million km, rounded). The Earth measures 12,742 km, so the Earth's diameter fits into the Sun's about 109 times. Every other star is given as a multiple of the Sun's diameter. The values are rounded, and the one for Betelgeuse is especially uncertain because this star changes its size:

<table><tr><th>Star</th><th>Diameter</th><th>In the model (Sun 10 cm)</th></tr><tr><td>Sirius B (white dwarf)</td><td>0.0084 times</td><td>0.84 mm</td></tr><tr><td>Sun</td><td>1 times</td><td>10 cm</td></tr><tr><td>Sirius A</td><td>1.7 times</td><td>17 cm</td></tr><tr><td>Arcturus (giant)</td><td>25 times</td><td>2.5 m</td></tr><tr><td>Betelgeuse (supergiant)</td><td>760 times</td><td>76 m</td></tr></table>

The values appear next to the star you have chosen: the factor, the size in the model and the volume as a multiple of the Sun's (15,625 times for Arcturus). With the slider "Model Sun: diameter" the lab multiplies the diameter by the factor each time. Arcturus and Betelgeuse are too big for the picture: the lab draws only a section of them, so you read the size from the number.

**Schoolyard task:** Betelgeuse was to fit into 30 m. With a model Sun of 1 cm, Betelgeuse is 7.6 m; with 3 cm it is 22.8 m – that fits. With 4 cm it would be 30.4 m, just too much. So at most 3 cm: a marble next to a house.

**Task smaller than 1 mm:** with the Sun at 10 cm, Sirius B is only 0.84 mm – about as large as the Earth in the same model (0.92 mm). The lab does not show this Earth value; you calculate it below.`
  },
  why: {
    de: `Wie kommt es zu so verschiedenen Größen? Ein Stern ist eine Gaskugel, die durch ihre eigene [[gravitation]] zusammengehalten wird. Im Inneren hält ein Druck dagegen. Wie dieses Gleichgewicht aussieht, ändert sich im Laufe eines Sternlebens.

Die **Sonne** ist ein Stern in der Mitte seines Lebens. **Riesen** und **Überriesen** wie Arktur und Beteigeuze sind Sterne, die sich weit aufgebläht haben. **Weiße Zwerge** wie Sirius B sind das Gegenteil: der ausgebrannte Kern eines Sterns, auf Erdgröße zusammengedrückt. Er leuchtet nur noch, weil er noch sehr heiß ist.

Der Durchmesser allein sagt wenig über den **Rauminhalt**. Eine Kugel mit doppeltem Durchmesser ist in jeder Richtung doppelt so lang, breit und hoch, also passt das 8-Fache hinein (2 · 2 · 2). Für den Faktor k beim Durchmesser gilt: Das Volumen wird k³-mal so groß, die Oberfläche nur k²-mal. Die Oberfläche hängt von zwei Richtungen ab, das Volumen von drei.

Ein Vergleich: Eine Orange und eine Melone mit dem 10-fachen Durchmesser. Die Melone hat 100-mal so viel Schale, aber 1000-mal so viel Fruchtfleisch.

Und die **Farbe**? Sie hängt von der Oberflächentemperatur ab, nicht von der Größe. Beteigeuze ist rötlich, weil ihre Oberfläche kühler ist als die der Sonne. Sirius B ist weiß, weil sie heißer ist als die Sonne. Rot ist also nicht „groß“ und Weiß nicht „klein“: Die Farbe zeigt nur, wie heiß die Oberfläche ist.

Und warum sehen wir trotzdem nur Punkte? Die Sterne sind so weit weg, dass ihr Winkeldurchmesser winzig ist. Schon der nächste Stern ist über 4 [[lichtjahr|Lichtjahre]] entfernt.`,
    zh: `为什么恒星的大小如此不同？恒星是一团气体球，靠自身的[[gravitation]]聚在一起，内部有压强与之抗衡。这种平衡的状态在恒星的一生中会不断变化。

**太阳**是一颗处在生命中期的恒星。大角星和参宿四这样的**巨星**与**超巨星**是膨胀得很大的恒星。天狼星 B 这样的**白矮星**则相反：它是恒星燃尽的内核，被压缩到只有地球那么大。它还发光，只是因为它依然很热。

只看直径，并不能说明**体积**。直径加倍的球，在每个方向上都长、宽、高各加倍，所以能装下 8 倍的东西（2 · 2 · 2）。直径变为 k 倍时：体积变为 k³ 倍，表面积只变为 k² 倍。表面积取决于两个方向，体积取决于三个方向。

打个比方：一个橙子和一个直径是它 10 倍的大西瓜。西瓜的皮是橙子的 100 倍，果肉却是 1000 倍。

那**颜色**呢？颜色取决于表面温度，而不是大小。参宿四发红，是因为它的表面比太阳冷；天狼星 B 是白色，是因为它比太阳热。所以红色不代表“大”，白色也不代表“小”：颜色只说明表面有多热。

那为什么我们看到的仍然只是点？因为恒星离我们太远，视直径极其微小。连最近的恒星也在 4 [[lichtjahr|光年]]以外。`,
    en: `How do such different sizes come about? A star is a ball of gas held together by its own [[gravitation]]. Inside, a pressure pushes back. How this balance looks changes during a star's life.

The **Sun** is a star in the middle of its life. **Giants** and **supergiants** such as Arcturus and Betelgeuse are stars that have swollen up enormously. **White dwarfs** such as Sirius B are the opposite: the burnt-out core of a star, squeezed down to the size of the Earth. It still shines only because it is still very hot.

The diameter alone says little about the **volume**. A ball with double the diameter is twice as long, wide and high in every direction, so 8 times as much fits into it (2 · 2 · 2). If the diameter is k times as large, the volume is k³ times as large, the surface only k² times. The surface depends on two directions, the volume on three.

A comparison: an orange and a melon with 10 times the diameter. The melon has 100 times as much peel, but 1000 times as much flesh.

And the **colour**? It depends on the surface temperature, not on the size. Betelgeuse is reddish because its surface is cooler than that of the Sun. Sirius B is white because it is hotter than the Sun. So red does not mean "big" and white does not mean "small": the colour only shows how hot the surface is.

And why do we still see only points? The stars are so far away that their angular diameter is tiny. Even the nearest star is more than 4 [[lichtjahr|light years]] away.`
  },
  formula: {
    intro: {
      de: 'Zwei Rechnungen brauchst du: den Modell-Maßstab (Längen) und den Vergleich der Volumen.',
      zh: '你需要两种计算：模型比例（长度）和体积比较。',
      en: 'You need two calculations: the model scale (lengths) and the comparison of volumes.'
    },
    eq: 'k = D_Stern / D_Sonne     D_Modell = d · k     V_Stern / V_Sonne = k³',
    read: {
      de: 'Der Stern im Modell ist so groß wie die Modell-Sonne mal Durchmesserverhältnis. Das Volumenverhältnis ist das Durchmesserverhältnis hoch drei.',
      zh: '模型中恒星的大小等于模型太阳的直径乘以直径之比。体积之比等于直径之比的三次方。',
      en: 'The star in the model is as large as the model Sun times the diameter ratio. The volume ratio is the diameter ratio cubed.'
    },
    symbols: [
      ['k', { de: 'Durchmesserverhältnis D_Stern / D_Sonne, eine reine Zahl (z. B. 25 bei Arktur)', zh: '直径之比 D_Stern / D_Sonne，一个纯数（例如大角星为 25）', en: 'diameter ratio D_Stern / D_Sonne, a pure number (e.g. 25 for Arcturus)' }],
      ['d', { de: 'Durchmesser der Modell-Sonne, hier in cm', zh: '模型太阳的直径，这里以 cm 为单位', en: 'diameter of the model Sun, here in cm' }],
      ['V', { de: 'Volumen einer Kugel; Verhältnisse brauchen keine Einheit', zh: '球的体积；比值不需要单位', en: 'volume of a sphere; ratios need no unit' }]
    ],
    example: {
      de: `**Länge:** Modell-Sonne 10 cm, Arktur 25-fach: 10 cm · 25 = 250 cm = 2,5 m. Beteigeuze: 10 cm · 760 = 7600 cm = 76 m.

**Erde im Modell:** Die Sonne ist 109-mal so breit wie die Erde, also ist die Erde bei 10 cm Sonne 10 cm / 109 ≈ 0,092 cm, das sind **0,92 mm**.

**Volumen:** Die Sonne ist 109-mal so breit wie die Erde, also passen 109³ = 1 295 029 Erdkugeln hinein – rund 1 300 000. Das ist die Antwort auf die Vorhersage: Die Sonne ist riesig, verglichen mit der Erde. Arktur: 25³ = 15 625 Sonnenvolumen, die Oberfläche nur 25² = 625-mal so groß. Beteigeuze: 760³ = 438 976 000 – rund 439 000 000 Sonnenvolumen.

Dabei denken wir uns Erde und Sterne als Kugeln. Nur dann folgt das Volumenverhältnis allein aus dem Durchmesserverhältnis.`,
      zh: `**长度：** 模型太阳 10 cm，大角星是 25 倍：10 cm · 25 = 250 cm = 2.5 m。参宿四：10 cm · 760 = 7600 cm = 76 m。

**模型中的地球：** 太阳的宽度是地球的 109 倍，所以太阳取 10 cm 时，地球是 10 cm / 109 ≈ 0.092 cm，也就是 **0.92 mm**。

**体积：** 太阳的宽度是地球的 109 倍，所以能装下 109³ = 1 295 029 个地球——约 130 万个。这就是预测题的答案：和地球相比，太阳极其巨大。大角星：25³ = 15 625 个太阳体积，表面积只有 25² = 625 倍。参宿四：760³ = 438 976 000——约 4.39 亿个太阳体积。

这里我们把地球和恒星都看作球。只有这样，体积之比才完全由直径之比决定。`,
      en: `**Length:** model Sun 10 cm, Arcturus 25 times: 10 cm · 25 = 250 cm = 2.5 m. Betelgeuse: 10 cm · 760 = 7600 cm = 76 m.

**Earth in the model:** the Sun is 109 times as wide as the Earth, so with the Sun at 10 cm the Earth is 10 cm / 109 ≈ 0.092 cm, that is **0.92 mm**.

**Volume:** the Sun is 109 times as wide as the Earth, so 109³ = 1,295,029 Earths fit into it – about 1,300,000. That is the answer to the prediction: the Sun is huge compared with the Earth. Arcturus: 25³ = 15,625 Sun volumes, the surface only 25² = 625 times as large. Betelgeuse: 760³ = 438,976,000 – about 439,000,000 Sun volumes.

Here we think of the Earth and the stars as spheres. Only then does the volume ratio follow from the diameter ratio alone.`
    },
    deeper: {
      de: 'Wie dicht ist ein Überriese? Beteigeuze hat ein Mehrfaches der Sonnenmasse, aber rund 439 000 000 Sonnenvolumen (Schätzwerte). Ihre mittlere Dichte ist darum winzig, viel kleiner als die der Luft. Ein Weißer Zwerg ist das Gegenteil: Er hat etwa die Masse der Sonne, aber nur Erdgröße – seine Dichte ist riesig.',
      zh: '超巨星有多稠密？参宿四的质量是太阳的若干倍，体积却约 4.39 亿个太阳（估计值）。所以它的平均密度极小，比空气还小得多。白矮星则相反：质量约为一个太阳，却只有地球那么大——密度极大。',
      en: 'How dense is a supergiant? Betelgeuse has several times the mass of the Sun but about 439,000,000 Sun volumes (estimates). Its mean density is therefore tiny, much smaller than that of air. A white dwarf is the opposite: about the mass of the Sun, but only Earth-sized – its density is huge.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Stern mit dem doppelten Durchmesser hat auch das doppelte Volumen.“', zh: '“直径是两倍的恒星，体积也是两倍。”', en: '"A star with double the diameter also has double the volume."' },
      fix: {
        de: 'Das Volumen wächst mit der dritten Potenz: 2³ = 8. Mit dem 25-fachen Durchmesser (Arktur) ist es 15 625-mal so groß, nicht 25-mal.',
        zh: '体积随三次方增长：2³ = 8。直径是 25 倍（大角星）时，体积是 15 625 倍，而不是 25 倍。',
        en: 'The volume grows with the third power: 2³ = 8. With 25 times the diameter (Arcturus) it is 15,625 times as large, not 25 times.'
      }
    },
    {
      claim: { de: '„Beteigeuze ist rot, also ist sie ein kleiner, kalter Stern.“', zh: '“参宿四是红色的，所以它是颗又小又冷的恒星。”', en: '"Betelgeuse is red, so it is a small, cold star."' },
      fix: {
        de: 'Rot heißt nur: Die Oberfläche ist kühler als bei der Sonne. Die Größe sagt die Farbe nicht. Beteigeuze ist trotz ihrer kühleren Oberfläche etwa 760-mal so breit wie die Sonne.',
        zh: '红色只说明表面比太阳冷，颜色并不说明大小。参宿四的表面虽然较冷，直径却约是太阳的 760 倍。',
        en: 'Red only means the surface is cooler than the Sun’s. The colour does not tell the size. Despite its cooler surface Betelgeuse is about 760 times as wide as the Sun.'
      }
    },
    {
      claim: { de: '„Ein Weißer Zwerg ist ein ganz normaler kleiner Stern, der noch brennt wie die Sonne.“', zh: '“白矮星只是一颗普通的小恒星，像太阳一样还在燃烧。”', en: '"A white dwarf is an ordinary small star that still burns like the Sun."' },
      fix: {
        de: 'Ein Weißer Zwerg ist der ausgebrannte Kern eines Sterns. Er leuchtet nur noch, weil er heiß ist. Sirius B hat den 0,0084-fachen Sonnendurchmesser, das ist ungefähr Erdgröße.',
        zh: '白矮星是燃尽的恒星内核，它发光只是因为还很热。天狼星 B 的直径是太阳的 0.0084 倍，大约和地球一样大。',
        en: 'A white dwarf is the burnt-out core of a star. It shines only because it is hot. Sirius B has 0.0084 times the Sun’s diameter, which is roughly Earth size.'
      }
    },
    {
      claim: { de: '„Sterne sehen wie Punkte aus, weil sie klein sind.“', zh: '“恒星看起来是个点，是因为它们很小。”', en: '"Stars look like points because they are small."' },
      fix: {
        de: 'Sie sind riesig, aber weit entfernt. Ob ein Stern am Himmel groß wirkt, hängt vom Winkeldurchmesser ab, also von Größe und Entfernung zusammen.',
        zh: '它们很大，只是很远。恒星在天空中看起来大不大，取决于视直径，也就是大小和距离一起决定。',
        en: 'They are huge, but far away. How large a star looks in the sky depends on the angular diameter, that is, on size and distance together.'
      }
    }
  ],
  life: {
    de: `**Maßstabsmodelle:** Planetenwege und Modell-Sonnensysteme in Parks nutzen genau diese Rechnung. Ein Stern, der im Modell einen Schulhof füllt, zeigt, wie klein unsere Sonne im Vergleich zu Überriesen ist.

**Astronomie:** Der Durchmesser eines Sterns ist eine der wichtigsten Angaben, um ihn einzuordnen.

**Dein nächster Schritt:** Im nächsten Experiment, „Funkkontakt zum Mars: Auch Licht braucht Zeit“, geht es nicht mehr um die Größe, sondern um Entfernungen im Sonnensystem – und darum, wie lange ein Funksignal unterwegs ist.`,
    zh: `**比例模型：** 公园里的行星小径和太阳系模型用的就是这种计算。在模型里一颗恒星就能占满一个校园，这说明太阳和超巨星相比有多小。

**天文学：** 恒星的直径是给它分类的重要数据之一。

**下一步：** 下一个实验“与火星通信：光也需要时间”不再讲大小，而是讲太阳系中的距离——以及无线电信号要走多久。`,
    en: `**Scale models:** planet trails and model solar systems in parks use exactly this calculation. A star that fills a schoolyard in the model shows how small our Sun is compared with supergiants.

**Astronomy:** the diameter of a star is one of the key facts for classifying it.

**Your next step:** the next experiment, "Radio contact with Mars: light takes time too", is no longer about size but about distances in the solar system – and how long a radio signal is on its way.`
  },
  quiz: [
    {
      q: { de: 'Die Modell-Sonne hat 10 cm Durchmesser. Arktur hat den 25-fachen Sonnendurchmesser. Wie groß ist er im Modell?', zh: '模型太阳的直径是 10 cm。大角星的直径是太阳的 25 倍。它在模型中有多大？', en: 'The model Sun has a diameter of 10 cm. Arcturus has 25 times the Sun’s diameter. How large is it in the model?' },
      options: [
        { de: '2,5 m', zh: '2.5 m', en: '2.5 m' },
        { de: '25 cm', zh: '25 cm', en: '25 cm' },
        { de: '25 m', zh: '25 m', en: '25 m' },
        { de: '0,4 cm', zh: '0.4 cm', en: '0.4 cm' }
      ],
      answer: 0,
      explain: { de: '10 cm · 25 = 250 cm = 2,5 m. 25 cm wäre nur der 2,5-fache Durchmesser, 0,4 cm käme vom Teilen statt Multiplizieren.', zh: '10 cm · 25 = 250 cm = 2.5 m。25 cm 只是 2.5 倍；0.4 cm 是把乘法错当成了除法。', en: '10 cm · 25 = 250 cm = 2.5 m. 25 cm would be only 2.5 times the diameter, 0.4 cm comes from dividing instead of multiplying.' }
    },
    {
      q: { de: 'Ein Stern hat den doppelten Durchmesser eines anderen Sterns. Beide sind Kugeln. Wie viel mal so groß ist sein Volumen?', zh: '一颗恒星的直径是另一颗的两倍，两颗都是球。它的体积是另一颗的多少倍？', en: 'One star has double the diameter of another star. Both are spheres. How many times as large is its volume?' },
      options: [
        { de: '8-mal', zh: '8 倍', en: '8 times' },
        { de: '2-mal', zh: '2 倍', en: '2 times' },
        { de: '4-mal', zh: '4 倍', en: '4 times' },
        { de: '6-mal', zh: '6 倍', en: '6 times' }
      ],
      answer: 0,
      explain: { de: '2³ = 8. Das 4-Fache (2²) wäre das Verhältnis der Oberflächen.', zh: '2³ = 8。4 倍（2²）是表面积之比。', en: '2³ = 8. 4 times (2²) would be the ratio of the surfaces.' }
    },
    {
      q: { de: 'Ein kugelförmiger Stern hat den 10-fachen Durchmesser eines anderen kugelförmigen Sterns. Wie viel mal so groß ist seine Oberfläche?', zh: '一颗球形恒星的直径是另一颗球形恒星的 10 倍。它的表面积是另一颗的多少倍？', en: 'A spherical star has 10 times the diameter of another spherical star. How many times as large is its surface?' },
      options: [
        { de: '100-mal', zh: '100 倍', en: '100 times' },
        { de: '10-mal', zh: '10 倍', en: '10 times' },
        { de: '1000-mal', zh: '1000 倍', en: '1000 times' },
        { de: '20-mal', zh: '20 倍', en: '20 times' }
      ],
      answer: 0,
      explain: { de: 'Die Oberfläche wächst mit dem Quadrat: 10² = 100. 1000-mal (10³) wäre das Volumen.', zh: '表面积随平方增长：10² = 100。1000 倍（10³）是体积之比。', en: 'The surface grows with the square: 10² = 100. 1000 times (10³) would be the volume.' }
    }
  ],
  ledger: [
    { v: 1400000, calc: () => 1.4e6, note: 'Sun diameter in km (given)' },
    { v: 1390000, calc: () => 1.39e6, note: 'Sun diameter in km, rounded (given)' },
    { v: 109, calc: () => 1392000 / 12742, approx: true, note: 'Sun / Earth diameter (1 392 000 km / 12 742 km)' },
    { v: 0.84, calc: () => 0.0084 * 100, note: 'Sirius B in model (mm) with Sun 10 cm = 100 mm' },
    { v: 17, calc: () => 1.7 * 10, note: 'Sirius A in model, cm' },
    { v: 2.5, calc: () => 25 * 10 / 100, note: 'Arcturus in model, m' },
    { v: 76, calc: () => 760 * 10 / 100, note: 'Betelgeuse in model, m' },
    { v: 7.6, calc: () => 760 * 1 / 100, note: 'Betelgeuse at Sun 1 cm, m' },
    { v: 22.8, calc: () => 760 * 3 / 100, note: 'Betelgeuse at Sun 3 cm, m' },
    { v: 30.4, calc: () => 760 * 4 / 100, note: 'Betelgeuse at Sun 4 cm, m' },
    { v: 0.92, calc: () => 100 / 109, note: 'Earth in model, mm' },
    { v: 0.092, calc: () => 10 / 109, note: 'Earth in model, cm' },
    { v: 250, calc: () => 10 * 25, note: 'Arcturus in model, cm' },
    { v: 7600, calc: () => 10 * 760, note: 'Betelgeuse in model, cm' },
    { v: 8, calc: () => 2 ** 3, note: 'volume factor for double diameter' },
    { v: 1295029, calc: () => 109 ** 3, note: '109 cubed' },
    { v: 1300000, calc: () => 109 ** 3, approx: true, note: 'about 1.3 million Earths' },
    { v: 15625, calc: () => 25 ** 3, note: '25 cubed' },
    { v: 625, calc: () => 25 ** 2, note: '25 squared' },
    { v: 438976000, calc: () => 760 ** 3, note: '760 cubed' },
    { v: 439000000, calc: () => 760 ** 3, approx: true, note: 'about 439 million' },
    { v: 100, calc: () => 10 ** 2, note: '10 squared (surface)' },
    { v: 1000, calc: () => 10 ** 3, note: '10 cubed (volume)' },
    { v: 4, calc: () => 2 ** 2, note: '2 squared' },
    { v: 2.5, calc: () => 25 / 10, note: 'wrong option: 2.5 times the diameter' },
    { v: 0.4, calc: () => 10 / 25, note: 'wrong option: dividing' }
  ]
});
