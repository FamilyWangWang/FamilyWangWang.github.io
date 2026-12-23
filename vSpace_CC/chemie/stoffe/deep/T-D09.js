/* T-D09 · Wissen: Gaschromatographie / 气相色谱 / Gas chromatography */
Lab.deep({
  id: 'T-D09',
  lead: {
    de: 'Die [[gaschromatographie|Gaschromatographie]] trennt ein verdampftes Stoffgemisch, weil sich die Stoffe unterschiedlich lange in der Beschichtung einer langen, dünnen Säule aufhalten. Sie kommen nacheinander am Detektor an: Die [[retentionszeit|Retentionszeit]] hilft, einen Stoff zu erkennen, die Fläche unter seinem Peak misst seine Menge.',
    zh: '[[gaschromatographie]]能把汽化的混合物分开，因为各种物质在一根细长色谱柱的涂层中停留的时间不同。它们先后到达检测器：[[retentionszeit]]帮助识别物质，峰下的面积用来测定它的量。',
    en: '[[gaschromatographie|Gas chromatography]] separates a vaporised mixture because the substances spend different lengths of time in the coating of a long, thin column. They reach the detector one after another: the [[retentionszeit|retention time]] helps to identify a substance, the area under its peak measures its amount.'
  },
  seen: {
    de: `Im Labor lag eine gewundene Säule in einem Ofen, mit Einspritzung am einen und Detektor am anderen Ende. Die Probe war ein Gemisch aus vier [[alkan|Alkanen]]: Pentan ([[siedetemperatur|Siedetemperatur]] 36 °C), Hexan (69 °C), Heptan (98 °C) und Octan (126 °C). Jede farbige Kugel steht für einen Stoff.

Bei 100 °C zeigt das Bild den Moment, in dem Pentan den Detektor erreicht. Hexan hat dann etwa drei Viertel des Weges geschafft, Heptan etwa die Hälfte, Octan erst gut ein Viertel. Im Diagramm (Chromatogramm) erscheinen die Stoffe als Peaks: die späteren sind breiter und niedriger.

Du hast vorhergesagt, was beim Heizen passiert, und dann die Säulentemperatur verändert. Die Anzeige nennt die vier Retentionszeiten und die kleinste Auflösung R, also die der am schlechtesten getrennten Nachbarpeaks:

<table><tr><th>T</th><th>Pentan</th><th>Hexan</th><th>Heptan</th><th>Octan</th><th>kleinstes R</th></tr><tr><td>100 °C</td><td>1,26 min</td><td>1,68 min</td><td>2,56 min</td><td>4,47 min</td><td>1,92</td></tr><tr><td>120 °C</td><td>1,15 min</td><td>1,38 min</td><td>1,88 min</td><td>2,96 min</td><td>1,22</td></tr><tr><td>160 °C</td><td>1,05 min</td><td>1,12 min</td><td>1,28 min</td><td>1,62 min</td><td>0,44</td></tr></table>

Bei 160 °C ist alles nach weniger als 2 Minuten durch, aber Pentan und Hexan verschmelzen fast. Von den Temperaturen am Regler (in 20-°C-Schritten) ist 100 °C die höchste, bei der alle Peaks vollständig getrennt sind (R ≥ 1,5).

Zuletzt hast du die unbekannte Probe X bei 100 °C untersucht: zwei Peaks bei 1,68 min und 4,47 min. Das sind die Zeiten von Hexan und Octan.`,
    zh: `实验室里，一根盘绕的色谱柱放在炉中，一端是进样口，另一端是检测器。样品是四种[[alkan]]的混合物：戊烷（[[siedetemperatur]] 36 °C）、己烷（69 °C）、庚烷（98 °C）和辛烷（126 °C）。每个彩色小球代表一种物质。

在 100 °C 下，画面显示的是戊烷到达检测器的那一刻。此时己烷大约走完了四分之三的路程，庚烷大约一半，辛烷才四分之一多一点。在图表（色谱图）中，各物质表现为峰：越晚出的峰越宽、越矮。

你先预测加热会发生什么，然后改变色谱柱温度。读数给出四个保留时间和最小分离度 R，也就是分得最差的那一对相邻峰的分离度：

<table><tr><th>T</th><th>戊烷</th><th>己烷</th><th>庚烷</th><th>辛烷</th><th>最小 R</th></tr><tr><td>100 °C</td><td>1.26 min</td><td>1.68 min</td><td>2.56 min</td><td>4.47 min</td><td>1.92</td></tr><tr><td>120 °C</td><td>1.15 min</td><td>1.38 min</td><td>1.88 min</td><td>2.96 min</td><td>1.22</td></tr><tr><td>160 °C</td><td>1.05 min</td><td>1.12 min</td><td>1.28 min</td><td>1.62 min</td><td>0.44</td></tr></table>

160 °C 时不到 2 分钟全部流出，但戊烷和己烷的峰几乎并成一个。在滑块可选的温度中（每档 20 °C），100 °C 是所有峰仍完全分离（R ≥ 1.5）的最高温度。

最后你在 100 °C 下检测了未知样品 X：两个峰，分别在 1.68 min 和 4.47 min。这正是己烷和辛烷的时间。`,
    en: `In the lab a coiled column lay in an oven, with the injector at one end and the detector at the other. The sample was a mixture of four [[alkan|alkanes]]: pentane ([[siedetemperatur|boiling point]] 36 °C), hexane (69 °C), heptane (98 °C) and octane (126 °C). Each coloured ball stands for one substance.

At 100 °C the picture shows the moment pentane reaches the detector. By then hexane has covered about three quarters of the way, heptane about half, octane only a good quarter. In the diagram (chromatogram) the substances appear as peaks: the later ones are wider and lower.

You predicted what heating would do and then changed the column temperature. The readout gives the four retention times and the smallest resolution R, that is, the one of the worst separated neighbouring peaks:

<table><tr><th>T</th><th>pentane</th><th>hexane</th><th>heptane</th><th>octane</th><th>smallest R</th></tr><tr><td>100 °C</td><td>1.26 min</td><td>1.68 min</td><td>2.56 min</td><td>4.47 min</td><td>1.92</td></tr><tr><td>120 °C</td><td>1.15 min</td><td>1.38 min</td><td>1.88 min</td><td>2.96 min</td><td>1.22</td></tr><tr><td>160 °C</td><td>1.05 min</td><td>1.12 min</td><td>1.28 min</td><td>1.62 min</td><td>0.44</td></tr></table>

At 160 °C everything is through in under 2 minutes, but pentane and hexane almost merge. Of the temperatures on the slider (in steps of 20 °C), 100 °C is the highest at which all peaks are fully separated (R ≥ 1.5).

Finally you examined the unknown sample X at 100 °C: two peaks at 1.68 min and 4.47 min. These are the times of hexane and octane.`
  },
  why: {
    de: `In der Säule gibt es zwei Orte, an denen ein Teilchen sein kann: im strömenden Trägergas (**mobile Phase**) oder gelöst in der flüssigen Beschichtung der Wand (**stationäre Phase**). Vorwärts kommt es nur im Gas. Zwischen beiden Orten wechselt es unzählige Male, und es stellt sich fast ein Verteilungsgleichgewicht ein, ähnlich wie beim Ausschütteln zwischen zwei Lösungsmitteln. Stell dir Spaziergänger in einer Einkaufsstraße vor: Alle gehen gleich schnell, aber wer länger in den Läden bleibt, kommt später am Ende an.

**Warum nach Siedepunkt?** Die Beschichtung ist hier unpolar, die Alkane auch. Je länger die Kette, desto stärker sind die [[van_der_waals|Van-der-Waals-Kräfte]]: Der Siedepunkt liegt höher, und der Stoff bleibt lieber in der Flüssigkeit. Auf einer polaren Säule kann die Reihenfolge anders sein, weil dann auch die Polarität der Stoffe zählt.

**Warum schneller bei Wärme?** Bei höherer Temperatur haben die Teilchen mehr Energie und verlassen die Flüssigkeit leichter. Alle verbringen mehr Zeit im Gas. Kein Stoff kann aber schneller sein als das Trägergas selbst: Im Modell braucht das Gas 1 min durch die Säule. An diese Zeit rücken bei starker Hitze alle Peaks heran, deshalb schrumpfen die Abstände.

**Warum breiter bei längerer Zeit?** Die Teilchen eines Stoffes wechseln zufällig zwischen Gas und Flüssigkeit und verteilen sich dabei etwas. Je länger sie unterwegs sind, desto breiter wird die Gruppe. Für gute Trennung zählt also der Abstand der Peaks im Vergleich zu ihrer Breite.`,
    zh: `色谱柱里，一个粒子可以待在两个地方：流动的载气中（**流动相**），或溶在柱壁的液体涂层里（**固定相**）。它只有在气体中才前进。它在两处之间来回无数次，几乎建立分配平衡，类似于在两种溶剂之间振摇萃取。想象一条商业街上的行人：大家走得一样快，但在商店里逗留越久的人，到达街尾越晚。

**为什么按沸点出峰？** 这里涂层是非极性的，烷烃也是。碳链越长，[[van_der_waals]]越强：沸点越高，物质也越愿意留在液体中。在极性色谱柱上顺序可能不同，因为那时物质的极性也起作用。

**为什么加热后更快？** 温度越高，粒子能量越大，越容易离开液体。所有物质在气体中停留的时间比例都增大。但任何物质都不可能比载气本身更快：在模型中，气体通过色谱柱需要 1 min。强烈加热时所有峰都向这个时间靠拢，所以间距缩小。

**为什么时间越长峰越宽？** 同一种物质的粒子随机地在气体和液体之间转换，因而会稍稍散开。在路上的时间越长，这群粒子就铺得越宽。所以分离好不好，要看峰间距与峰宽相比如何。`,
    en: `Inside the column there are two places a particle can be: in the flowing carrier gas (**mobile phase**) or dissolved in the liquid coating of the wall (**stationary phase**). It only moves forward while in the gas. It switches between the two places countless times and a distribution equilibrium is almost reached, much as when shaking out between two solvents. Picture people strolling along a shopping street: all walk equally fast, but whoever stays longer in the shops reaches the end later.

**Why by boiling point?** The coating here is non-polar, and so are the alkanes. The longer the chain, the stronger the [[van_der_waals|van der Waals forces]]: the boiling point is higher and the substance prefers to stay in the liquid. On a polar column the order can be different, because then the polarity of the substances matters too.

**Why faster when hot?** At a higher temperature the particles have more energy and leave the liquid more easily. All spend a larger share of their time in the gas. But no substance can be faster than the carrier gas itself: in the model the gas needs 1 min to pass the column. With strong heating all peaks move towards this time, so the gaps shrink.

**Why wider after a longer time?** The particles of one substance switch between gas and liquid at random and spread out a little. The longer they are on the way, the wider the group becomes. So good separation depends on the distance between the peaks compared with their width.`
  },
  formula: {
    intro: {
      de: 'Die Auflösung R vergleicht den Abstand zweier benachbarter Peaks mit ihrer Breite. σ ist die Standardabweichung eines glockenförmigen Peaks (seine halbe Breite in etwa 0,6-facher Höhe); an der Grundlinie ist ein Peak etwa 4σ breit.',
      zh: '分离度 R 把两个相邻峰的间距与峰宽作比较。σ 是高斯形峰的标准偏差（约在 0.6 倍峰高处的半宽）；峰在基线处约宽 4σ。',
      en: 'The resolution R compares the distance between two neighbouring peaks with their width. σ is the standard deviation of a bell-shaped peak (its half width at about 0.6 of the height); at the baseline a peak is about 4σ wide.'
    },
    eq: { de: 'R = (t₂ − t₁) / (2 · (σ₁ + σ₂))', zh: 'R = (t₂ − t₁) / (2 · (σ₁ + σ₂))', en: 'R = (t₂ − t₁) / (2 · (σ₁ + σ₂))' },
    read: {
      de: 'R ist der Zeitabstand der beiden Peaks geteilt durch die doppelte Summe ihrer Standardabweichungen.',
      zh: 'R 等于两峰的时间差除以两个标准偏差之和的两倍。',
      en: 'R is the time difference of the two peaks divided by twice the sum of their standard deviations.'
    },
    symbols: [
      ['R', { de: 'Auflösung, ohne Einheit; ab etwa 1,5 vollständig getrennt', zh: '分离度，无单位；约 1.5 以上为完全分离', en: 'resolution, no unit; fully separated from about 1.5' }],
      ['t₁, t₂', { de: 'Retentionszeiten der beiden Stoffe in min', zh: '两种物质的保留时间，单位 min', en: 'retention times of the two substances in min' }],
      ['σ₁, σ₂', { de: 'Standardabweichungen der beiden Peaks in min', zh: '两个峰的标准偏差，单位 min', en: 'standard deviations of the two peaks in min' }]
    ],
    example: {
      de: `Pentan und Hexan bei 100 °C. Im Modell ist σ = 0,03 · t + 0,01 min.

σ₁ = 0,03 · 1,26 + 0,01 ≈ 0,048 min, σ₂ = 0,03 · 1,68 + 0,01 ≈ 0,060 min

Zeitabstand (mit ungerundeten Werten): t₂ − t₁ ≈ 0,415 min

R = 0,415 / (2 · (0,048 + 0,060)) ≈ **1,9** – vollständig getrennt.`,
      zh: `100 °C 下的戊烷和己烷。模型中 σ = 0.03 · t + 0.01 min。

σ₁ = 0.03 · 1.26 + 0.01 ≈ 0.048 min，σ₂ = 0.03 · 1.68 + 0.01 ≈ 0.060 min

时间差（用未舍入的值）：t₂ − t₁ ≈ 0.415 min

R = 0.415 / (2 · (0.048 + 0.060)) ≈ **1.9** ——完全分离。`,
      en: `Pentane and hexane at 100 °C. In the model σ = 0.03 · t + 0.01 min.

σ₁ = 0.03 · 1.26 + 0.01 ≈ 0.048 min, σ₂ = 0.03 · 1.68 + 0.01 ≈ 0.060 min

Time difference (with unrounded values): t₂ − t₁ ≈ 0.415 min

R = 0.415 / (2 · (0.048 + 0.060)) ≈ **1.9** – fully separated.`
    },
    deeper: {
      de: `Die Retentionszeit setzt sich zusammen aus **t = t₀ · (1 + k)**. t₀ ist die Zeit des Trägergases (hier 1 min), k der Retentionsfaktor: Verhältnis der Stoffmenge in der Beschichtung zur Stoffmenge im Gas. Bei 100 °C ist k für Pentan etwa 0,26, für Octan etwa 3,5. Das Modell lässt k mit steigender Temperatur exponentiell sinken; das Verhältnis der k-Werte zweier Alkane bleibt darin gleich. Echte Säulen verhalten sich ähnlich, aber nicht genau so.`,
      zh: `保留时间可写成 **t = t₀ · (1 + k)**。t₀ 是载气通过的时间（这里是 1 min），k 是保留因子：某物质在涂层中的量与在气体中的量之比。100 °C 时戊烷的 k 约为 0.26，辛烷约为 3.5。模型中 k 随温度升高按指数下降，两种烷烃的 k 之比保持不变。真实色谱柱的行为类似，但不完全如此。`,
      en: `The retention time can be written as **t = t₀ · (1 + k)**. t₀ is the time of the carrier gas (here 1 min), k is the retention factor: the ratio of the amount of substance in the coating to the amount in the gas. At 100 °C k is about 0.26 for pentane and about 3.5 for octane. The model lets k fall exponentially as the temperature rises; the ratio of the k values of two alkanes stays the same in it. Real columns behave similarly but not exactly so.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Säule trennt wie ein Sieb: Kleine Teilchen kommen durch, große bleiben hängen.“', zh: '“色谱柱像筛子一样分离：小粒子通过，大粒子被卡住。”', en: '"The column separates like a sieve: small particles get through, large ones get stuck."' },
      fix: { de: 'Alle vier Alkane kommen durch. Entscheidend ist, wie lange sie in der Beschichtung gelöst bleiben. Bei den Alkanen sind die größeren zwar später dran, aber wegen stärkerer Anziehung, nicht wegen ihrer Größe im Sieb.', zh: '四种烷烃全都能通过。关键是它们在涂层中溶解停留多久。烷烃中较大的分子确实出来得晚，但原因是吸引力更强，而不是被“筛”住。', en: 'All four alkanes get through. What matters is how long they stay dissolved in the coating. Among the alkanes the larger ones do arrive later, but because of stronger attraction, not because a sieve holds them back.' }
    },
    {
      claim: { de: '„Der höchste Peak gehört zum Stoff mit der größten Menge.“', zh: '“最高的峰对应含量最多的物质。”', en: '"The highest peak belongs to the substance present in the largest amount."' },
      fix: { de: 'Spätere Peaks sind breiter und niedriger. Die Menge steckt in der **Fläche**, und für genaue Werte muss man den Detektor für jeden Stoff eichen. Im Modell haben alle Peaks die gleiche Fläche, obwohl ihre Höhen verschieden sind.', zh: '越晚出的峰越宽越矮。量体现在**面积**上，而且要得到准确数值，还须针对每种物质校准检测器。模型中所有峰面积相同，高度却各不相同。', en: 'Later peaks are wider and lower. The amount is in the **area**, and for exact values the detector must be calibrated for each substance. In the model all peaks have the same area although their heights differ.' }
    },
    {
      claim: { de: '„Die Retentionszeit ist eine Stoffkonstante wie der Siedepunkt.“', zh: '“保留时间像沸点一样是物质常数。”', en: '"The retention time is a property of the substance like its boiling point."' },
      fix: { de: 'Sie hängt von Säule, Ofentemperatur und Gasfluss ab: Octan braucht bei 100 °C 4,47 min, bei 160 °C nur 1,62 min. Vergleichen darf man nur bei gleichen Bedingungen. Auch dann ist eine passende Zeit nur ein starker Hinweis, denn zwei Stoffe können gleich lange brauchen. Sicherer wird es mit einem [[massenspektrometer|Massenspektrometer]] als Detektor.', zh: '它取决于色谱柱、柱温和载气流量：辛烷在 100 °C 下需 4.47 min，在 160 °C 下只需 1.62 min。只有条件相同才能比较。即便如此，时间吻合也只是有力线索，因为两种物质可能用时相同。用[[massenspektrometer]]作检测器会更可靠。', en: 'It depends on the column, oven temperature and gas flow: octane needs 4.47 min at 100 °C but only 1.62 min at 160 °C. Comparison is only allowed under the same conditions. Even then a matching time is only a strong hint, because two substances can take equally long. A [[massenspektrometer|mass spectrometer]] as detector makes it more certain.' }
    },
    {
      claim: { de: '„Heißer ist immer besser, weil die Analyse schneller ist.“', zh: '“温度越高越好，因为分析更快。”', en: '"Hotter is always better because the analysis is faster."' },
      fix: { de: 'Schneller ja, aber die Peaks rücken zusammen: Bei 160 °C ist das kleinste R nur noch 0,44. Bei tieferer Temperatur dauert es dagegen länger: Bei 80 °C braucht Octan 7,14 min.', zh: '快是快了，但峰会挤在一起：160 °C 时最小 R 只有 0.44。温度较低则耗时更长：80 °C 时辛烷需要 7.14 min。', en: 'Faster yes, but the peaks move together: at 160 °C the smallest R is only 0.44. At a lower temperature, on the other hand, it takes longer: at 80 °C octane needs 7.14 min.' }
    }
  ],
  life: {
    de: `Gaschromatographen stehen in vielen Laboren. In der Lebensmittelkontrolle untersucht man Aromastoffe und Rückstände von Lösungsmitteln, in der Umweltanalytik zum Beispiel Benzol in der Luft. Bei Dopingkontrollen und in der Rechtsmedizin, etwa beim Bestimmen der Blutalkoholkonzentration, kommt die Methode ebenfalls zum Einsatz, oft zusammen mit einem Massenspektrometer, wenn Stoffe sicher erkannt werden müssen.

Damit ein Gemisch mit sehr verschiedenen Siedepunkten trotzdem gut getrennt und nicht zu langsam analysiert wird, heizt man den Ofen oft während der Messung allmählich auf (**Temperaturprogramm**): Leicht flüchtige Stoffe werden bei tiefer Temperatur getrennt, schwer flüchtige kommen später bei höherer Temperatur rascher heraus.`,
    zh: `很多实验室都有气相色谱仪。食品检验中用它研究香味物质和溶剂残留，环境分析中例如测定空气中的苯。兴奋剂检测和法医学（如测定血液酒精浓度）也用这一方法；当必须可靠地识别物质时，常与质谱仪联用。

为了让沸点相差很大的混合物既分得好又不太慢，常在测量过程中逐渐提高炉温（**程序升温**）：易挥发的物质在低温下分开，难挥发的物质随后在较高温度下更快地流出。`,
    en: `Gas chromatographs stand in many laboratories. In food control they are used to study flavour compounds and solvent residues, in environmental analysis for example benzene in the air. Doping tests and forensic medicine, for instance measuring blood alcohol concentration, use the method too, often together with a mass spectrometer when substances must be identified reliably.

So that a mixture with very different boiling points is still well separated and not analysed too slowly, the oven is often heated gradually during the run (**temperature programme**): volatile substances are separated at low temperature, less volatile ones then come out faster at the higher temperature.`
  },
  quiz: [
    {
      q: { de: 'Unter gleichen Bedingungen wie im Labor (100 °C, gleiche Säule, gleicher Gasfluss) zeigt eine Probe, die nur aus den vier Alkanen bestehen kann, genau zwei Peaks bei 1,26 min und 2,56 min. Was enthält sie?', zh: '在与实验相同的条件下（100 °C、同一色谱柱、同样的载气流量），一个只可能含这四种烷烃的样品恰好出两个峰，分别在 1.26 min 和 2.56 min。它含有什么？', en: 'Under the same conditions as in the lab (100 °C, same column, same gas flow) a sample that can only consist of the four alkanes shows exactly two peaks at 1.26 min and 2.56 min. What does it contain?' },
      options: [
        { de: 'Pentan und Heptan', zh: '戊烷和庚烷', en: 'pentane and heptane' },
        { de: 'Hexan und Octan', zh: '己烷和辛烷', en: 'hexane and octane' },
        { de: 'Pentan und Octan', zh: '戊烷和辛烷', en: 'pentane and octane' }
      ],
      answer: 0,
      explain: { de: 'Bei 100 °C gehören 1,26 min zu Pentan und 2,56 min zu Heptan.', zh: '100 °C 时 1.26 min 对应戊烷，2.56 min 对应庚烷。', en: 'At 100 °C 1.26 min belongs to pentane and 2.56 min to heptane.' }
    },
    {
      q: { de: 'Warum kommt Octan auf der unpolaren Säule später an als Hexan?', zh: '在非极性色谱柱上，为什么辛烷比己烷到达得晚？', en: 'Why does octane arrive later than hexane on the non-polar column?' },
      options: [
        { de: 'Es wird von der Beschichtung stärker festgehalten und verbringt mehr Zeit darin.', zh: '涂层对它的保留更强，它在其中停留更久。', en: 'The coating holds it more strongly and it spends more time there.' },
        { de: 'Das Trägergas strömt für Octan langsamer.', zh: '对辛烷来说载气流得更慢。', en: 'The carrier gas flows more slowly for octane.' },
        { de: 'Es wird später eingespritzt.', zh: '它进样更晚。', en: 'It is injected later.' }
      ],
      answer: 0,
      explain: { de: 'Alle werden gleichzeitig eingespritzt und vom selben Gas getrieben. Octan hat die längere Kette und damit stärkere Van-der-Waals-Kräfte.', zh: '所有物质同时进样，由同一载气推动。辛烷碳链更长，范德华力更强。', en: 'All are injected together and driven by the same gas. Octane has the longer chain and so stronger van der Waals forces.' }
    },
    {
      q: { de: 'Zwei Peaks haben die Retentionszeiten 3,00 min und 3,30 min und beide σ = 0,10 min. Wie groß ist R?', zh: '两个峰的保留时间为 3.00 min 和 3.30 min，σ 均为 0.10 min。R 是多少？', en: 'Two peaks have retention times 3.00 min and 3.30 min and both σ = 0.10 min. What is R?' },
      options: [
        { de: '0,75 – nicht vollständig getrennt', zh: '0.75——未完全分离', en: '0.75 – not fully separated' },
        { de: '1,5 – vollständig getrennt', zh: '1.5——完全分离', en: '1.5 – fully separated' },
        { de: '3,0 – vollständig getrennt', zh: '3.0——完全分离', en: '3.0 – fully separated' }
      ],
      answer: 0,
      explain: { de: 'R = 0,30 / (2 · (0,10 + 0,10)) = 0,75; das liegt unter 1,5.', zh: 'R = 0.30 / (2 · (0.10 + 0.10)) = 0.75，小于 1.5。', en: 'R = 0.30 / (2 · (0.10 + 0.10)) = 0.75, which is below 1.5.' }
    }
  ],
  ledger: (() => {
    const tr = (T, b) => 1 + Math.exp((b - T) / 35 + 0.5);
    const sg = t => 0.03 * t + 0.01;
    const R = T => Math.min(...[[36, 69], [69, 98], [98, 126]].map(([a, b]) => (tr(T, b) - tr(T, a)) / (2 * (sg(tr(T, a)) + sg(tr(T, b))))));
    const out = [];
    [[100, ['1.26', '1.68', '2.56', '4.47'], 1.92], [120, ['1.15', '1.38', '1.88', '2.96'], 1.22], [160, ['1.05', '1.12', '1.28', '1.62'], 0.44]].forEach(([T, v, r]) => {
      [36, 69, 98, 126].forEach((b, i) => out.push({ v: Number(v[i]), calc: () => tr(T, b), note: 'tR at ' + T + ' °C, bp ' + b }));
      out.push({ v: r, calc: () => R(T), note: 'smallest R at ' + T + ' °C' });
    });
    return out.concat([
      { v: 7.14, calc: () => tr(80, 126), note: 'octane at 80 °C' },
      { v: 0.048, calc: () => sg(tr(100, 36)), note: 'sigma pentane 100 °C' },
      { v: 0.060, calc: () => sg(tr(100, 69)), note: 'sigma hexane 100 °C' },
      { v: 0.415, calc: () => tr(100, 69) - tr(100, 36), note: 'time difference' },
      { v: 1.9, calc: () => R(100), note: 'R pentane/hexane' },
      { v: 0.26, calc: () => tr(100, 36) - 1, note: 'k pentane' },
      { v: 3.5, calc: () => tr(100, 126) - 1, note: 'k octane' },
      { v: 0.75, calc: () => 0.3 / (2 * 0.2), note: 'quiz R' }
    ]);
  })()
});
