/* M-B14 · Wissen: Luftdruck in der Höhe / 高处的气压 / Air pressure at altitude */
Lab.deep({
  id: 'M-B14',
  lead: {
    de: 'Der [[luftdruck|Luftdruck]] entsteht durch das Gewicht der Luft über uns. Je höher man steigt, desto weniger Luft liegt darüber – der Druck sinkt. Eine verschlossene Tüte spürt das: Ihre eingeschlossene Luft dehnt sich aus, sobald draußen weniger Druck herrscht.',
    zh: '[[luftdruck|大气压]]来自我们头顶上空气的重量。爬得越高，上面的空气越少——气压就降低。封口的袋子能感觉到这一点：外面的气压一变小，袋中封闭的空气就膨胀。',
    en: 'The [[luftdruck|air pressure]] comes from the weight of the air above us. The higher you climb, the less air lies above – the pressure falls. A sealed packet notices this: its enclosed air expands as soon as the outside pressure is lower.'
  },
  seen: {
    de: `Im Labor stellst du „Höhe über dem Meer“ und „Tüte verschlossen“ (im Tal oder auf dem Berg) ein. Die Anzeige nennt p in hPa und die Luft in der Tüte in L. Zuerst war die Tüte im Tal (0 m) mit **1 L** Luft verschlossen, bei **1013 hPa**.

Dann solltest du vorhersagen, was auf 2000 m geschieht. Dort zeigt das Labor 798 hPa und 1,27 L: Die Tüte ist prall gespannt – sie bläht sich auf.

Dann hast du in 250-m-Schritten gesucht, wo der Druck zum ersten Mal unter 900 hPa fällt. Messreihe mit der im Tal verschlossenen Tüte:

<table><tr><th>Höhe</th><th>Luftdruck p</th><th>Luft in der Tüte</th></tr><tr><td>0 m</td><td>1013 hPa</td><td>1,00 L</td></tr><tr><td>750 m</td><td>926 hPa</td><td>1,09 L</td></tr><tr><td>1000 m</td><td>899 hPa</td><td>1,13 L</td></tr><tr><td>2000 m</td><td>798 hPa</td><td>1,27 L</td></tr><tr><td>3000 m</td><td>709 hPa</td><td>1,43 L</td></tr></table>

Bei 750 m sind es noch 926 hPa, bei 1000 m erst 899 hPa: Die 900 hPa werden also bei **1000 m** zum ersten Mal unterschritten. Gerechnet aus den Anzeigen: Die ersten 1000 m kosten etwa 114 hPa (1013 − 899), die nächsten 1000 m nur etwa 101 hPa (899 − 798) – der Druck sinkt mit der Höhe immer langsamer.

Zuletzt hast du die Tüte auf dem Berg (3000 m) verschlossen und ins Tal getragen. Dort hat die Luft in der Tüte nur noch **0,70 L**: Die Tüte ist zusammengedrückt, weil draußen jetzt mehr Druck herrscht als beim Verschließen.`,
    zh: `在实验室里你设定“海拔高度”和“袋子封口地点”（山谷或山上）。显示屏给出气压 p（单位 hPa）和袋中空气（单位 L）。起初袋子在山谷（0 m）封口，装有 **1 L** 空气，气压 **1013 hPa**。

接着你要预测 2000 m 高处会发生什么。实验室在那里显示 798 hPa 和 1.27 L：袋子鼓得紧绷绷的——它鼓了起来。

然后你以每档 250 m 改变高度，寻找气压第一次低于 900 hPa 的地方。在山谷封口的袋子，测量结果：

<table><tr><th>高度</th><th>气压 p</th><th>袋中空气</th></tr><tr><td>0 m</td><td>1013 hPa</td><td>1.00 L</td></tr><tr><td>750 m</td><td>926 hPa</td><td>1.09 L</td></tr><tr><td>1000 m</td><td>899 hPa</td><td>1.13 L</td></tr><tr><td>2000 m</td><td>798 hPa</td><td>1.27 L</td></tr><tr><td>3000 m</td><td>709 hPa</td><td>1.43 L</td></tr></table>

750 m 处还有 926 hPa，1000 m 处才只有 899 hPa：所以气压第一次低于 900 hPa 是在 **1000 m**。由显示值算出：最初的 1000 m 降了约 114 hPa（1013 − 899），下一个 1000 m 只降约 101 hPa（899 − 798）——气压随高度降得越来越慢。

最后你在山上（3000 m）把袋子封口，再带到山谷。到了那里，袋中空气只剩 **0.70 L**：袋子被压瘪，因为现在外面的气压比封口时大。`,
    en: `In the lab you set “Height above sea level” and “Packet sealed” (in the valley or on the mountain). The display gives p in hPa and the air in the packet in L. At first the packet was sealed in the valley (0 m) with **1 L** of air, at **1013 hPa**.

Then you had to predict what happens at 2000 m. There the lab shows 798 hPa and 1.27 L: the packet is puffed up tight – it inflates.

Then you searched in steps of 250 m for where the pressure first falls below 900 hPa. Measurements with the packet sealed in the valley:

<table><tr><th>Height</th><th>Air pressure p</th><th>Air in the packet</th></tr><tr><td>0 m</td><td>1013 hPa</td><td>1.00 L</td></tr><tr><td>750 m</td><td>926 hPa</td><td>1.09 L</td></tr><tr><td>1000 m</td><td>899 hPa</td><td>1.13 L</td></tr><tr><td>2000 m</td><td>798 hPa</td><td>1.27 L</td></tr><tr><td>3000 m</td><td>709 hPa</td><td>1.43 L</td></tr></table>

At 750 m there are still 926 hPa, at 1000 m only 899 hPa: so the pressure first drops below 900 hPa at **1000 m**. Calculated from the displays: the first 1000 m cost about 114 hPa (1013 − 899), the next 1000 m only about 101 hPa (899 − 798) – the pressure falls more and more slowly with height.

Finally you sealed the packet on the mountain (3000 m) and carried it down into the valley. There the air in the packet has only **0.70 L** left: the packet is squashed, because the outside pressure is now higher than when it was sealed.`
  },
  why: {
    de: `Luft ist nicht gewichtslos. Über jedem Quadratzentimeter Boden steht eine Luftsäule bis hinauf ins Weltall, und ihr Gewicht ergibt auf Meereshöhe etwa 1013 hPa. Steigst du auf, drückt weniger Luft von oben.

Luft lässt sich zusammendrücken: Unten ist sie dicht, oben dünner. Deshalb nimmt der Druck unten schnell ab (nach der Formel des Labors gerechnet etwa 12 hPa pro 100 m), weiter oben langsamer.

Und die Tüte? Die Luft darin besteht aus Teilchen, die gegen die Tütenwand stoßen. Das ergibt den Innendruck. Beim Verschließen sind Innen- und Außendruck gleich. Sinkt draußen der Druck, überwiegt innen: Die dünne, weiche Wand wird nach außen geschoben, bis beide Drücke wieder gleich sind. Das Volumen der Luft wächst. Steigt der Druck draußen, passiert das Gegenteil.`,
    zh: `空气并不是没有重量的。每平方厘米的地面上方都立着一根一直伸到太空的空气柱，它的重量在海平面产生约 1013 hPa 的气压。你往上爬，从上面压下来的空气就变少了。

空气可以被压缩：低处密度大，高处更稀薄。所以低处气压下降得快（按实验室的公式算，约每 100 m 降 12 hPa），再往上降得慢些。

那么袋子呢？袋内的空气由许多粒子组成，它们撞击袋壁，这就形成了内部气压。封口时，内外气压相等。外面的气压降低后，内部气压占了上风：又薄又软的袋壁被向外推，直到内外气压重新相等。袋内空气的体积就增大。外面气压升高时则相反。`,
    en: `Air is not weightless. Above every square centimetre of ground stands a column of air reaching up into space, and its weight gives about 1013 hPa at sea level. When you climb, less air presses down from above.

Air can be compressed: down low it is dense, higher up thinner. So the pressure drops quickly near the ground (calculated with the lab's formula about 12 hPa per 100 m) and more slowly further up.

And the packet? The air inside consists of particles that hit the packet wall. That gives the inside pressure. When it is sealed, inside and outside pressure are equal. If the outside pressure falls, the inside wins: the thin, soft wall is pushed outwards until both pressures are equal again. The volume of the air grows. If the outside pressure rises, the opposite happens.`,
  },
  formula: {
    intro: {
      de: 'Das Labor rechnet mit einer einfachen Regel: Bleibt die Temperatur gleich, kommt keine Luft hinzu oder heraus und dehnt sich die weiche Tüte frei aus, dann ist das Volumen der eingeschlossenen Luft umgekehrt proportional zum Druck (Gesetz von [[boyle_mariotte|Boyle-Mariotte]]). Doppelter Druck – halbes Volumen.',
      zh: '实验室用一条简单的规则计算：只要温度不变、没有空气进出、柔软的袋子又能自由伸缩，封闭空气的体积就与压强成反比（[[boyle_mariotte|玻意耳定律]]）。压强加倍——体积减半。',
      en: 'The lab uses a simple rule: if the temperature stays the same, no air gets in or out and the soft packet expands freely, the volume of the enclosed air is inversely proportional to the pressure (law of [[boyle_mariotte|Boyle-Mariotte]]). Double the pressure – half the volume.'
    },
    eq: 'V = V₀ · p₀ / p',
    read: {
      de: 'V gleich V null mal p null durch p. Dabei sind V₀ und p₀ Volumen und Druck beim Verschließen.',
      zh: 'V 等于 V₀ 乘 p₀ 除以 p。其中 V₀ 和 p₀ 是封口时的体积和气压。',
      en: 'V equals V zero times p zero over p. Here V₀ and p₀ are volume and pressure at the moment of sealing.'
    },
    symbols: [
      ['V', { de: 'Volumen der Luft in der Tüte in Litern (L)', zh: '袋中空气的体积，单位升（L）', en: 'volume of the air in the packet in litres (L)' }],
      ['V₀', { de: 'Volumen beim Verschließen: 1 L', zh: '封口时的体积：1 L', en: 'volume when sealed: 1 L' }],
      ['p₀', { de: 'Luftdruck am Ort des Verschließens in hPa', zh: '封口处的气压，单位 hPa', en: 'air pressure at the place of sealing in hPa' }],
      ['p', { de: 'Luftdruck am aktuellen Ort in hPa', zh: '当前位置的气压，单位 hPa', en: 'air pressure at the current place in hPa' }]
    ],
    example: {
      de: `Im Tal verschlossen, dann auf 2000 m: V = 1 L · 1013 hPa : 798 hPa = **1,27 L** – wie im Labor.

Auf dem Berg verschlossen (p₀ = 709 hPa) und im Tal (p = 1013 hPa): V = 1 L · 709 hPa : 1013 hPa = **0,70 L**.`,
      zh: `在山谷封口，然后带到 2000 m：V = 1 L · 1013 hPa : 798 hPa = **1.27 L**——和实验室一样。

在山上封口（p₀ = 709 hPa），再到山谷（p = 1013 hPa）：V = 1 L · 709 hPa : 1013 hPa = **0.70 L**。`,
      en: `Sealed in the valley, then taken to 2000 m: V = 1 L · 1013 hPa : 798 hPa = **1.27 L** – as in the lab.

Sealed on the mountain (p₀ = 709 hPa) and brought to the valley (p = 1013 hPa): V = 1 L · 709 hPa : 1013 hPa = **0.70 L**.`
    },
    deeper: {
      de: 'Der Druck folgt etwa der Formel p = 1013 hPa · e^(−h / 8400 m). Damit rechnet das Labor. In der Wirklichkeit ist es in der Höhe kälter und das Wetter ändert den Druck; das Labor ignoriert das. Es ist ein Modell, kein exakter Wert für jeden Tag.',
      zh: '气压大致遵循公式 p = 1013 hPa · e^(−h / 8400 m)，实验室就是这样计算的。现实中高处更冷，天气也会改变气压；实验室忽略了这些。这是一个模型，不是每一天都精确成立的数值。',
      en: 'The pressure roughly follows p = 1013 hPa · e^(−h / 8400 m). That is what the lab calculates with. In reality it is colder higher up and the weather changes the pressure; the lab ignores this. It is a model, not an exact value for every day.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Tüte bläht sich auf, weil oben die Luft dünner ist und weniger in die Tüte hineinpasst.“', zh: '“袋子鼓起来，是因为高处空气稀薄，袋里装不下那么多。”', en: '"The packet puffs up because the air is thinner up there and less fits into the packet."' },
      fix: {
        de: 'Die Tüte ist dicht, es kommt keine Luft hinein oder heraus. Nur der Druck von außen sinkt, deshalb dehnt sich die gleiche Luftmenge aus.',
        zh: '袋子是密封的，没有空气进出。只是外面的气压降低了，所以同样多的空气膨胀。',
        en: 'The packet is sealed, no air gets in or out. Only the pressure outside falls, so the same amount of air expands.'
      }
    },
    {
      claim: { de: '„Der Luftdruck sinkt immer um 12 hPa pro 100 m.“', zh: '“气压总是每 100 m 降 12 hPa。”', en: '"The air pressure always falls by 12 hPa per 100 m."' },
      fix: {
        de: 'Das gilt nur nahe am Boden. Der Druckverlust pro 100 m wird mit der Höhe kleiner. Im Labor: etwa 114 hPa auf den ersten 1000 m, aber nur etwa 101 hPa auf den zweiten.',
        zh: '这只在靠近地面时成立。每 100 m 的气压损失随高度变小。在实验室里：最初的 1000 m 约降 114 hPa，第二个 1000 m 只降约 101 hPa。',
        en: 'That holds only near the ground. The pressure loss per 100 m gets smaller with height. In the lab: about 114 hPa over the first 1000 m, but only about 101 hPa over the second.'
      }
    },
    {
      claim: { de: '„Wird die Tüte auf dem Berg verschlossen und ins Tal getragen, bleibt alles gleich.“', zh: '“在山上封口、再带到山谷，袋子不会有变化。”', en: '"If the packet is sealed on the mountain and carried to the valley, nothing changes."' },
      fix: {
        de: 'Im Tal ist der Außendruck größer als beim Verschließen. Die Luft in der Tüte wird zusammengedrückt: im Labor auf 0,70 L.',
        zh: '山谷里的外部气压比封口时大。袋中的空气被压缩：在实验室里变成 0.70 L。',
        en: 'In the valley the outside pressure is higher than at sealing. The air in the packet is compressed: to 0.70 L in the lab.'
      }
    }
  ],
  life: {
    de: `**Bergfahrt:** Verschlossene Chipstüten blähen sich auf dem Weg in die Berge sichtbar auf. Wer eine leere Plastikflasche oben zuschraubt und nach unten bringt, sieht sie eingedrückt.

**Ohren:** Bei einer Fahrt auf einen Berg knackt es in den Ohren: Hinter dem Trommelfell ist noch der alte, höhere Druck, bis er sich über die Ohrtrompete ausgleicht.

Im nächsten Thema geht es um etwas anderes: Wie schnell sich etwas bewegt – die [[geschwindigkeit|Geschwindigkeit]].`,
    zh: `**上山：** 封口的薯片袋在上山途中会明显鼓起。在山顶把空塑料瓶拧紧再带到山下，会看到瓶子被压瘪。

**耳朵：** 上山时耳朵会“咔”一声：鼓膜后面还是原来较高的气压，直到它通过咽鼓管得到平衡。

下一个主题讲另一件事：物体运动得有多快——[[geschwindigkeit]]。`,
    en: `**Mountain trips:** sealed crisp packets visibly puff up on the way into the mountains. Screw an empty plastic bottle shut at the top and bring it down, and it looks dented.

**Ears:** on a trip up a mountain your ears pop: behind the eardrum there is still the old, higher pressure until it evens out through the Eustachian tube.

The next topic is something else: how fast something moves – [[geschwindigkeit|speed]].`
  },
  quiz: [
    {
      q: { de: 'Eine Tüte mit 1 L Luft wird im Tal (1013 hPa) verschlossen und auf eine Höhe mit 798 hPa gebracht. Die Temperatur bleibt gleich. Wie viel Luft ist dann in der Tüte?', zh: '一只装有 1 L 空气的袋子在山谷（1013 hPa）封口，被带到气压为 798 hPa 的高度。温度不变。这时袋中有多少体积的空气？', en: 'A packet with 1 L of air is sealed in the valley (1013 hPa) and taken to a height with 798 hPa. The temperature stays the same. How much air is then in the packet?' },
      options: [
        { de: 'etwa 1,27 L', zh: '约 1.27 L', en: 'about 1.27 L' },
        { de: 'etwa 0,79 L', zh: '约 0.79 L', en: 'about 0.79 L' },
        { de: 'genau 1,00 L', zh: '恰好 1.00 L', en: 'exactly 1.00 L' },
        { de: 'etwa 0,50 L', zh: '约 0.50 L', en: 'about 0.50 L' }
      ],
      answer: 0,
      explain: { de: 'V = 1 L · 1013 : 798 ≈ 1,27 L. Der Druck ist kleiner geworden, also wächst das Volumen. 0,79 L wäre der Kehrwert.', zh: 'V = 1 L · 1013 : 798 ≈ 1.27 L。气压变小了，所以体积增大。0.79 L 是它的倒数，不对。', en: 'V = 1 L · 1013 : 798 ≈ 1.27 L. The pressure has become smaller, so the volume grows. 0.79 L would be the reciprocal.' }
    },
    {
      q: { de: 'Welche Aussage über den Luftdruck in den Bergen stimmt?', zh: '关于山上的气压，哪句话正确？', en: 'Which statement about the air pressure in the mountains is correct?' },
      options: [
        { de: 'Er ist kleiner als im Tal, weil weniger Luft darüber liegt.', zh: '它比山谷里小，因为上面的空气更少。', en: 'It is lower than in the valley because less air lies above.' },
        { de: 'Er ist größer als im Tal, weil man der Luft näher ist.', zh: '它比山谷里大，因为离空气更近。', en: 'It is higher than in the valley because you are closer to the air.' },
        { de: 'Er ist genauso groß wie im Tal.', zh: '它和山谷里一样大。', en: 'It is just as high as in the valley.' }
      ],
      answer: 0,
      explain: { de: 'Der Luftdruck ist das Gewicht der Luftsäule über dir. Auf dem Berg ist sie kürzer, der Druck daher kleiner (3000 m: 709 hPa statt 1013 hPa).', zh: '大气压就是你头顶空气柱的重量。山上的空气柱更短，气压因此更小（3000 m：709 hPa，而不是 1013 hPa）。', en: 'Air pressure is the weight of the air column above you. On the mountain it is shorter, so the pressure is lower (3000 m: 709 hPa instead of 1013 hPa).' }
    },
    {
      q: { de: 'Eine Tüte mit 1 L Luft wird auf 3000 m (709 hPa) verschlossen und auf 1000 m (899 hPa) getragen. Die Temperatur bleibt gleich. Was geschieht?', zh: '一只装有 1 L 空气的袋子在 3000 m（709 hPa）封口，被带到 1000 m（899 hPa）。温度不变。会发生什么？', en: 'A packet with 1 L of air is sealed at 3000 m (709 hPa) and carried down to 1000 m (899 hPa). The temperature stays the same. What happens?' },
      options: [
        { de: 'Sie wird auf etwa 0,79 L zusammengedrückt.', zh: '它被压缩到约 0.79 L。', en: 'It is compressed to about 0.79 L.' },
        { de: 'Sie bläht sich auf etwa 1,27 L auf.', zh: '它鼓到约 1.27 L。', en: 'It puffs up to about 1.27 L.' },
        { de: 'Sie bleibt bei 1,00 L.', zh: '它保持 1.00 L。', en: 'It stays at 1.00 L.' }
      ],
      answer: 0,
      explain: { de: 'Der Außendruck steigt von 709 auf 899 hPa. V = 1 L · 709 : 899 ≈ 0,79 L – die Tüte wird kleiner.', zh: '外部气压从 709 hPa 升到 899 hPa。V = 1 L · 709 : 899 ≈ 0.79 L——袋子变小。', en: 'The outside pressure rises from 709 to 899 hPa. V = 1 L · 709 : 899 ≈ 0.79 L – the packet gets smaller.' }
    }
  ],
  ledger: [
    { v: 1013, calc: () => 1013 * Math.exp(0), note: 'p at 0 m (hPa)' },
    { v: 798, calc: () => Math.round(1013 * Math.exp(-2000 / 8400)), note: 'p at 2000 m, rounded' },
    { v: 1.27, calc: () => 1013 / (1013 * Math.exp(-2000 / 8400)), note: 'V at 2000 m, sealed in valley (L)' },
    { v: 926, calc: () => Math.round(1013 * Math.exp(-750 / 8400)), note: 'p at 750 m' },
    { v: 1.09, calc: () => 1013 / (1013 * Math.exp(-750 / 8400)), note: 'V at 750 m' },
    { v: 899, calc: () => Math.round(1013 * Math.exp(-1000 / 8400)), note: 'p at 1000 m' },
    { v: 1.13, calc: () => 1013 / (1013 * Math.exp(-1000 / 8400)), note: 'V at 1000 m' },
    { v: 709, calc: () => Math.round(1013 * Math.exp(-3000 / 8400)), note: 'p at 3000 m' },
    { v: 1.43, calc: () => 1013 / (1013 * Math.exp(-3000 / 8400)), note: 'V at 3000 m, sealed in valley' },
    { v: 114, calc: () => 1013 - 1013 * Math.exp(-1000 / 8400), approx: true, note: 'drop over the first 1000 m (hPa)' },
    { v: 101, calc: () => 1013 * Math.exp(-1000 / 8400) - 1013 * Math.exp(-2000 / 8400), approx: true, note: 'drop over 1000 to 2000 m' },
    { v: 0.7, calc: () => Math.exp(-3000 / 8400), note: 'V sealed at 3000 m, brought to 0 m (L)' },
    { v: 12, calc: () => 1013 / 8400 * 100, approx: true, note: 'pressure drop per 100 m near ground (hPa)' },
    { v: 0.79, calc: () => 709 / 899, approx: true, note: 'quiz 3: 3000 m to 1000 m (also reciprocal of 1.27 in quiz 1)' }
  ]
});
