/* W-B06 · Wissen: Ein Thermometer eichen */
Lab.deep({
  id: 'W-B06',
  lead: {
    de: 'Eine Flasche mit einem dünnen Röhrchen wird erst durch zwei bekannte Temperaturen zum Messgerät. So bekam auch das erste Celsius-Thermometer seine Skala.',
    zh: '装着细管的瓶子，要靠两个已知温度才能变成测量仪器。最早的摄氏温度计也是这样得到刻度的。',
    en: 'A bottle with a thin tube becomes a measuring instrument only through two known temperatures. The first Celsius thermometer got its scale in the same way.'
  },
  seen: {
    de: '<table><tr><th>Bad</th><th>Stand</th></tr><tr><td>Eiswasser, 0 °C</td><td>12,0 mm</td></tr><tr><td>Zimmer, 20 °C</td><td>47,0 mm</td></tr><tr><td>unbekannt</td><td>64,5 mm → 30 °C</td></tr><tr><td>Wasserbad, 40 °C</td><td>82,0 mm</td></tr></table>\n\nMit 40 mL Alkohol und einem 3-mm-Röhrchen stieg die Flüssigkeit je Grad um 6,22 mm statt um 1,75 mm.',
    zh: '<table><tr><th>水浴</th><th>液面</th></tr><tr><td>冰水，0 °C</td><td>12.0 mm</td></tr><tr><td>房间，20 °C</td><td>47.0 mm</td></tr><tr><td>未知</td><td>64.5 mm → 30 °C</td></tr><tr><td>水浴，40 °C</td><td>82.0 mm</td></tr></table>\n\n用 40 mL 酒精和 3 mm 的细管，每升高一度液面上升 6.22 mm，而不是 1.75 mm。',
    en: '<table><tr><th>bath</th><th>level</th></tr><tr><td>ice water, 0 °C</td><td>12.0 mm</td></tr><tr><td>room, 20 °C</td><td>47.0 mm</td></tr><tr><td>unknown</td><td>64.5 mm → 30 °C</td></tr><tr><td>water bath, 40 °C</td><td>82.0 mm</td></tr></table>\n\nWith 40 mL of alcohol and a 3 mm tube the liquid rose by 6.22 mm per degree instead of 1.75 mm.'
  },
  why: {
    de: '**Warum steigt die Flüssigkeit?** Wird Alkohol wärmer, brauchen seine Teilchen mehr Platz. Aus 20 mL werden bei einem Grad mehr 20,022 mL. Diese winzige Menge muss in das enge Röhrchen, und dort ist sie gut zu sehen. Das Röhrchen ist also ein Vergrößerungsglas für das Volumen.\n\n**Warum schmelzendes Eis?** Solange Eis und Wasser zusammen vorkommen, bleibt die Temperatur bei 0 °C. Zugeführte Wärme lässt Eis schmelzen, macht das Wasser aber nicht wärmer. Diesen Punkt kann jeder Mensch auf der Welt herstellen, ohne ein Thermometer zu besitzen. Solche Punkte heißen **Fixpunkte**.\n\n**Und der zweite Fixpunkt?** Celsius nahm siedendes Wasser: 100 °C bei normalem Luftdruck. Für unsere Flasche geht das nicht, denn Alkohol siedet schon bei 78 °C. Deshalb nimmt man ein Bad, dessen Temperatur ein geprüftes Gerät konstant hält.\n\n**Warum darf man gleichmäßig teilen?** Weil sich Alkohol in diesem Bereich bei jedem Grad fast gleich stark ausdehnt. Der Stand wächst dann in gleichen Schritten. Bei Wasser wäre das falsch: Zwischen 0 °C und 4 °C zieht es sich sogar zusammen.\n\n**Wie liest man zwischen den Strichen ab?** Man rechnet mit Anteilen. Liegt der Stand 52,5 mm über der unteren Marke und sind die Marken 70 mm auseinander, ist das der Anteil 0,75. Drei Viertel von 40 °C sind 30 °C.\n\n**Was macht ein Thermometer empfindlich?** Viel Flüssigkeit und ein enges Röhrchen. Halber Durchmesser bedeutet ein Viertel der Querschnittsfläche, also vierfachen Anstieg. Dafür wird das Röhrchen lang, und viel Flüssigkeit braucht lange, um warm zu werden. Fieberthermometer sind deshalb klein, aber sehr eng gebaut.\n\n**Dehnt sich das Glas nicht auch aus?** Doch, aber viel weniger als Alkohol. Beim Eichen wird dieser Fehler gleich mit erfasst, denn die Marken zeigen, was wirklich geschieht.\n\n**Wo steckt der größte Fehler?** Meistens beim Ungeduldigsein. Wer die Marke setzt, bevor der Stand ruhig bleibt, bekommt eine falsche Skala. Man wartet, bis sich zwei Minuten lang nichts mehr ändert.',
    zh: '**液面为什么上升？** 酒精变热，分子就需要更多空间。温度升高一度，20 mL 变成 20.022 mL。多出的这一点点必须挤进细管，在那里就看得很清楚。所以细管就像体积的放大镜。\n\n**为什么用正在融化的冰？** 只要冰和水同时存在，温度就保持在 0 °C。加进去的热只使冰融化，不会使水变热。世界上任何人不用温度计都能做出这个温度。这样的点叫**固定点**。\n\n**第二个固定点呢？** 摄尔修斯用的是沸水：标准气压下 100 °C。我们的瓶子不行，因为酒精在 78 °C 就沸腾了。所以改用一个由检定过的仪器保持恒温的水浴。\n\n**为什么可以均匀分格？** 因为在这个范围内，酒精每升高一度，膨胀几乎一样多，液面就等步上升。换成水就不对了：在 0 °C 到 4 °C 之间，水反而收缩。\n\n**两条刻线之间怎么读？** 按比例算。液面比下标记高 52.5 mm，两标记相距 70 mm，比例就是 0.75。40 °C 的四分之三是 30 °C。\n\n**怎样使温度计更灵敏？** 液体多，管子细。直径减半，横截面积变成四分之一，上升就是四倍。代价是管子要很长，而且液体多，热透也慢。所以体温计做得很小，但管子极细。\n\n**玻璃不也会膨胀吗？** 会，但比酒精少得多。标定时这个误差已经一起算进去了，因为标记显示的是实际发生的情况。\n\n**最大的误差出在哪里？** 往往是没有耐心。液面还没稳定就画标记，刻度就错了。要等到两分钟内不再变化为止。',
    en: '**Why does the liquid rise?** When alcohol gets warmer, its particles need more room. One degree more turns 20 mL into 20.022 mL. This tiny amount has to go into the narrow tube, and there it is easy to see. So the tube is a magnifying glass for the volume.\n\n**Why melting ice?** As long as ice and water are present together, the temperature stays at 0 °C. Added heat makes ice melt but does not make the water warmer. Anyone in the world can produce this point without owning a thermometer. Such points are called **fixed points**.\n\n**And the second fixed point?** Celsius took boiling water: 100 °C at normal air pressure. For our bottle this does not work, because alcohol boils at only 78 °C. So one takes a bath that a tested device keeps at a constant temperature.\n\n**Why may one divide evenly?** Because in this range alcohol expands almost equally with every degree. The level then grows in equal steps. With water this would be wrong: between 0 °C and 4 °C it even contracts.\n\n**How does one read between the lines?** One calculates with fractions. If the level is 52.5 mm above the lower mark and the marks are 70 mm apart, this is the fraction 0.75. Three quarters of 40 °C is 30 °C.\n\n**What makes a thermometer sensitive?** Much liquid and a narrow tube. Half the diameter means a quarter of the cross-section, so four times the rise. In return the tube gets long, and much liquid takes long to warm up. That is why clinical thermometers are small but have a very narrow tube.\n\n**Does the glass not expand too?** It does, but much less than alcohol. Calibration takes care of this error as well, because the marks show what really happens.\n\n**Where is the biggest error?** Mostly in being impatient. Whoever sets the mark before the level is steady gets a wrong scale. One waits until nothing has changed for two minutes.'
  },
  formula: {
    intro: { de: 'Mit zwei Marken wird aus einer Höhe eine Temperatur:', zh: '有了两个标记，就能把高度换算成温度：', en: 'With two marks a height becomes a temperature:' },
    eq: 'T = (h − h₀) : (h₄₀ − h₀) · 40 °C',
    read: {
      de: 'Welcher Anteil des Weges von der unteren zur oberen Marke ist geschafft? Dieser Anteil von 40 °C ist die Temperatur.',
      zh: '从下标记到上标记的路走了几分之几？40 °C 的这个比例就是温度。',
      en: 'What fraction of the way from the lower to the upper mark has been covered? This fraction of 40 °C is the temperature.'
    },
    symbols: [
      ['h', { de: 'abgelesener Stand', zh: '读到的液面高度', en: 'level read' }],
      ['h₀, h₄₀', { de: 'Marken bei 0 °C und 40 °C', zh: '0 °C 和 40 °C 的标记', en: 'marks at 0 °C and 40 °C' }]
    ],
    example: {
      de: '(64,5 − 12) : (82 − 12) · 40 °C = 52,5 : 70 · 40 °C = 30 °C.',
      zh: '(64.5 − 12) ÷ (82 − 12) · 40 °C = 52.5 ÷ 70 · 40 °C = 30 °C。',
      en: '(64.5 − 12) : (82 − 12) · 40 °C = 52.5 : 70 · 40 °C = 30 °C.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Kaltes Leitungswasser hat 0 °C.“', zh: '“冷自来水是 0 °C。”', en: '"Cold tap water is at 0 °C."' },
      fix: {
        de: 'Es hat meist 10 °C bis 15 °C. Erst viel schmelzendes Eis macht 0 °C sicher.',
        zh: '通常是 10 °C 到 15 °C。只有大量正在融化的冰才能保证 0 °C。',
        en: 'It is mostly at 10 °C to 15 °C. Only plenty of melting ice guarantees 0 °C.'
      }
    },
    {
      claim: { de: '„Die Skala passt auf jede gleiche Flasche.“', zh: '“这个刻度可以用在任何一只同样的瓶子上。”', en: '"The scale fits every bottle of this kind."' },
      fix: {
        de: 'Schon ein etwas anderes Röhrchen oder ein Tropfen mehr verschiebt alles. Jedes Gerät wird einzeln geeicht.',
        zh: '管子稍有不同，或多一滴液体，全都会变。每件仪器都要单独标定。',
        en: 'Even a slightly different tube or one more drop shifts everything. Each device is calibrated by itself.'
      }
    },
    {
      claim: { de: '„Empfindlicher heißt genauer.“', zh: '“越灵敏就越准确。”', en: '"More sensitive means more accurate."' },
      fix: {
        de: 'Eine feine Skala mit falschen Marken zeigt falsche Werte auf viele Stellen.',
        zh: '标记错了，刻度再细，也只是把错误的数值读到更多位。',
        en: 'A fine scale with wrong marks shows wrong values to many digits.'
      }
    }
  ],
  life: {
    de: '**Fieberthermometer.** Eine Verengung im Röhrchen verhindert, dass die Flüssigkeit sofort zurückläuft. So kann man in Ruhe ablesen.\n\n**Küchenwaage und Tacho.** Auch sie werden mit bekannten Werten geprüft: Gewichtsstücke für die Waage, eine gemessene Strecke für den Tacho.\n\n**Küchentest.** Stelle ein gekauftes Thermometer in ein Glas mit viel zerstoßenem Eis und wenig Wasser, rühre um. Zeigt es nicht 0 °C, kennst du seinen Fehler.',
    zh: '**体温计。** 细管里有一处特别窄，使液体不会马上退回去，可以从容地读数。\n\n**厨房秤和车速表。** 它们也要用已知值来检验：秤用砝码，车速表用一段量好的路程。\n\n**厨房小测试。** 把买来的温度计放进装有许多碎冰和少量水的杯子里，搅一搅。如果显示的不是 0 °C，你就知道它的误差了。',
    en: '**Clinical thermometers.** A narrow spot in the tube keeps the liquid from running back at once. So one can read it at leisure.\n\n**Kitchen scales and speedometers.** They too are tested with known values: weights for the scales, a measured distance for the speedometer.\n\n**Kitchen test.** Put a bought thermometer into a glass with plenty of crushed ice and a little water, and stir. If it does not show 0 °C, you know its error.'
  },
  quiz: [
    {
      q: {
        de: 'Marken bei 10 mm (0 °C) und 90 mm (40 °C). Welcher Stand gehört zu 10 °C?',
        zh: '标记在 10 mm（0 °C）和 90 mm（40 °C）。10 °C 对应哪个液面？',
        en: 'Marks at 10 mm (0 °C) and 90 mm (40 °C). Which level belongs to 10 °C?'
      },
      options: [{ de: '20 mm', zh: '20 mm', en: '20 mm' }, { de: '30 mm', zh: '30 mm', en: '30 mm' }, { de: '25 mm', zh: '25 mm', en: '25 mm' }],
      answer: 1,
      explain: {
        de: 'Ein Viertel von 80 mm sind 20 mm, dazu die 10 mm der unteren Marke.',
        zh: '80 mm 的四分之一是 20 mm，再加下标记的 10 mm。',
        en: 'A quarter of 80 mm is 20 mm, plus the 10 mm of the lower mark.'
      }
    },
    {
      q: {
        de: 'Im Eisglas ist alles Eis geschmolzen. Taugt es noch als Fixpunkt?',
        zh: '杯里的冰全融化了。它还能当固定点吗？',
        en: 'All the ice in the glass has melted. Is it still good as a fixed point?'
      },
      options: [
        { de: 'Ja, Schmelzwasser hat immer 0 °C.', zh: '能，冰融化的水永远是 0 °C。', en: 'Yes, meltwater is always at 0 °C.' },
        { de: 'Ja, wenn das Glas im Schatten steht.', zh: '能，只要放在阴凉处。', en: 'Yes, if the glass is in the shade.' },
        { de: 'Nein, jetzt kann es sich erwärmen.', zh: '不能，现在水会升温了。', en: 'No, now it can warm up.' }
      ],
      answer: 2,
      explain: { de: 'Nur solange Eis schmilzt, bleibt die Temperatur fest.', zh: '只有冰还在融化时，温度才不变。', en: 'The temperature stays fixed only while ice is melting.' }
    },
    {
      q: {
        de: 'Du halbierst den Innendurchmesser des Röhrchens. Der Anstieg je Grad wird …',
        zh: '把细管内径减半。每度上升的高度会……',
        en: 'You halve the inner diameter of the tube. The rise per degree becomes …'
      },
      options: [
        { de: 'viermal so groß', zh: '变成四倍', en: 'four times as large' },
        { de: 'doppelt so groß', zh: '变成两倍', en: 'twice as large' },
        { de: 'halb so groß', zh: '变成一半', en: 'half as large' }
      ],
      answer: 0,
      explain: { de: 'Der Querschnitt sinkt auf ein Viertel.', zh: '横截面积变成四分之一。', en: 'The cross-section falls to a quarter.' }
    }
  ],
  ledger: [
    { v: 30, calc: () => 52.5 / 70 * 40, note: 'T' },
    { v: 6.22, calc: () => 0.0011 * 40000 / (Math.PI * 2.25), note: 'mm/K' },
    { v: 1.75, calc: () => 0.0011 * 20000 / (Math.PI * 4), note: 'mm/K' }
  ]
});
