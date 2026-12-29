/* R-C14 · Wissen: Knicklichter: Kälte spart Licht */
Lab.deep({
  id: 'R-C14',
  lead: {
    de: 'Ein Knicklicht ist ein Messgerät für das Tempo einer Reaktion. Man sieht mit bloßem Auge, was zehn Grad ausmachen, und kann ausrechnen, wie lange das Licht noch reicht.',
    zh: '荧光棒就是一只测反应快慢的仪表。凭肉眼就能看出十度有多大的影响，还能算出光还能亮多久。',
    en: 'A glow stick is a measuring device for the pace of a reaction. With the naked eye one sees what ten degrees do, and one can calculate how long the light will last.'
  },
  seen: {
    de: 'Modellwerte. Helligkeit 100 gehört zu einem frischen Stab bei 20 °C:\n\n<table><tr><th>Temperatur</th><th>0 °C</th><th>10 °C</th><th>20 °C</th><th>30 °C</th><th>40 °C</th></tr><tr><td>Helligkeit am Anfang</td><td>25</td><td>50</td><td>100</td><td>200</td><td>400</td></tr><tr><td>Vorrat nach 12 h</td><td>64 %</td><td>41 %</td><td>17 %</td><td>2,7 %</td><td>0,07 %</td></tr></table>\n\nNach 12 h bei 0 °C und 2 h bei 20 °C: Helligkeit 47. Nach 14 h bei 20 °C: 12.',
    zh: '模型数值。以刚折亮、20 °C 时的亮度为 100：\n\n<table><tr><th>温度</th><th>0 °C</th><th>10 °C</th><th>20 °C</th><th>30 °C</th><th>40 °C</th></tr><tr><td>开始时的亮度</td><td>25</td><td>50</td><td>100</td><td>200</td><td>400</td></tr><tr><td>12 h 后的存量</td><td>64 %</td><td>41 %</td><td>17 %</td><td>2.7 %</td><td>0.07 %</td></tr></table>\n\n0 °C 放 12 h 再 20 °C 放 2 h：亮度 47。一直在 20 °C 放 14 h：12。',
    en: 'Model values. Brightness 100 belongs to a fresh stick at 20 °C:\n\n<table><tr><th>temperature</th><th>0 °C</th><th>10 °C</th><th>20 °C</th><th>30 °C</th><th>40 °C</th></tr><tr><td>brightness at the start</td><td>25</td><td>50</td><td>100</td><td>200</td><td>400</td></tr><tr><td>supply after 12 h</td><td>64 %</td><td>41 %</td><td>17 %</td><td>2.7 %</td><td>0.07 %</td></tr></table>\n\nAfter 12 h at 0 °C and 2 h at 20 °C: brightness 47. After 14 h at 20 °C: 12.'
  },
  why: {
    de: '**Was passiert beim Knicken?** Im Stab liegt ein dünnes Glasröhrchen mit Wasserstoffperoxid. Außen herum befinden sich ein Ester der Oxalsäure und ein Farbstoff. Bricht das Glas, reagieren Peroxid und Ester. Es entsteht ein sehr energiereiches Zwischenprodukt, das seine [[energie|Energie]] an den Farbstoff weitergibt. Dieser strahlt sie als Licht ab und ist danach wieder der alte. Welche Farbe du siehst, bestimmt also der Farbstoff, nicht die Reaktion.\n\n**Warum bleibt der Stab kühl?** Bei einer Glühlampe wird ein Draht so heiß, dass er leuchtet, und das meiste wird Wärme. Hier geht die Energie der Reaktion zu einem guten Teil direkt in Licht über. Man nennt das **Chemolumineszenz**, kaltes Licht.\n\n**Weshalb zeigt die Helligkeit das Tempo?** Jeder Umsatz kann höchstens ein Lichtteilchen liefern. Laufen doppelt so viele Umsätze pro Sekunde ab, kommt doppelt so viel Licht heraus. Helligkeit und [[reaktionsgeschwindigkeit|Reaktionsgeschwindigkeit]] sind also zueinander proportional. So einfach lässt sich das Tempo einer Reaktion selten ablesen.\n\n**Warum macht Wärme so viel aus?** Bei 30 °C bewegen sich die Teilchen nur knapp 2 % schneller als bei 20 °C. Das allein erklärt die doppelte Helligkeit nicht. Entscheidend ist die [[aktivierungsenergie|Aktivierungsenergie]]: Nur Stöße mit genügend Energie führen zur Reaktion, und das sind wenige besonders heftige. Schon wenig Erwärmung vermehrt diese heftigen Stöße stark. Bei vielen Reaktionen gilt deshalb die Regel, dass 10 °C mehr das Tempo auf das Zwei- bis Vierfache steigern.\n\n**Warum wird jeder Stab dunkler?** Die Stoffe werden verbraucht. Je weniger noch da sind, desto seltener treffen sie sich. In unserem Modell verliert der Stab bei 20 °C jede Stunde den gleichen **Anteil**, etwa 14 % von dem, was gerade noch da ist. So eine Abnahme kennt man vom radioaktiven Zerfall. Nach 4,6 Stunden ist die Hälfte weg, nach 9,2 Stunden sind es drei Viertel.\n\n**Gibt der heiße Stab insgesamt mehr Licht?** Im Modell nicht. Beide Stäbe enthalten gleich viele Teilchen, also senden sie insgesamt gleich viel Licht aus. Der heiße gibt alles in kurzer Zeit her, der kalte verteilt es über Tage. Im Diagramm ist die Fläche unter beiden Kurven am Ende gleich. Bei echten Stäben geht in der Hitze etwas Ausbeute verloren, weil Nebenreaktionen mitlaufen.\n\n**Hält ein Knicklicht im Eisfach ewig?** Nein. Auch dort läuft die Reaktion weiter, nur sehr langsam. Bei −20 °C wäre sie nach unserer Regel 16-mal langsamer als bei 20 °C. Aus einer Nacht wird, gemessen am Verbrauch, weniger als eine Stunde.\n\n**Wie misst man es zu Hause?** Drei gleiche Stäbe gleichzeitig knicken, in Gläser mit Eiswasser, Leitungswasser und warmem Wasser stellen, im Dunkeln **zusammen** fotografieren. Auf einem gemeinsamen Bild haben alle dieselbe Belichtung. Das Wasser darf höchstens handwarm sein, heiß könnte der Kunststoff aufplatzen. Der Stab wird nie geöffnet: Glassplitter und Flüssigkeit gehören nicht auf die Haut oder in die Augen.\n\n**Darf man sich die Reaktion wie eine Kerze vorstellen?** Nur zum Teil. Beide brauchen einen Vorrat auf und geben dabei Energie ab. Die Kerze braucht Luft und wird heiß. Das Knicklicht trägt beide Partner schon in sich und leuchtet deshalb auch unter Wasser. Dafür lässt es sich nicht ausblasen: Einmal geknickt, läuft die Reaktion, bis ein Partner verbraucht ist. Bremsen kann man sie nur mit Kälte.',
    zh: '**折的时候发生了什么？** 棒里有一根装着过氧化氢的细玻璃管，外面是一种草酸酯和一种染料。玻璃一断，过氧化氢就和草酸酯反应，生成能量很高的中间产物，它把[[energie|能量]]交给染料。染料以光的形式放出能量，然后又恢复原样。所以你看到的颜色取决于染料，而不是反应。\n\n**为什么棒不烫？** 白炽灯靠把灯丝烧得发亮，大部分能量变成了热。这里，反应的能量有相当一部分直接变成光。这叫**化学发光**，也就是冷光。\n\n**为什么亮度能反映快慢？** 每次反应最多放出一个光子。每秒反应次数加倍，光也加倍。所以亮度和[[reaktionsgeschwindigkeit|反应速率]]成正比。这么容易就能读出反应快慢的情况并不多见。\n\n**为什么温度影响这么大？** 30 °C 时，粒子只比 20 °C 时快不到 2 %。单凭这一点，解释不了亮度加倍。关键是[[aktivierungsenergie|活化能]]：只有能量足够的碰撞才引起反应，而这样特别猛烈的碰撞很少。稍稍加热，猛烈碰撞就大大增多。所以许多反应符合这条规律：升高 10 °C，速度变为 2 到 4 倍。\n\n**为什么每根棒都会变暗？** 物质被消耗了。剩得越少，相遇的机会就越少。在我们的模型中，20 °C 的荧光棒每小时失去相同的**比例**，约为当时所剩的 14 %。放射性衰变也是这样减少的。4.6 小时后剩一半，9.2 小时后只剩四分之一。\n\n**热的荧光棒发出的总光量更多吗？** 在模型中并不更多。两根棒含有同样多的粒子，所以总光量相同。热的在短时间内全部放出，冷的则分散在几天里。最后，图上两条曲线下的面积相等。真实的荧光棒在高温下会损失一些，因为有副反应。\n\n**放在冷冻室里能永远保存吗？** 不能。反应在那里也在进行，只是很慢。按我们的规律，−20 °C 时比 20 °C 慢 16 倍。按消耗量算，一夜还不到一小时。\n\n**在家怎么测？** 同时折亮三根相同的荧光棒，分别放进冰水、自来水和温水中，在暗处把它们**一起**拍下来。在同一张照片里，曝光相同。水最多只能是温的，太热塑料会裂开。绝不要打开荧光棒：碎玻璃和液体不能碰到皮肤或眼睛。\n\n**能把这个反应想象成蜡烛吗？** 只能部分这样想。两者都消耗存量并放出能量。蜡烛需要空气，而且会变热。荧光棒自身已带有两种反应物，所以在水下也能发光。但它吹不灭：一旦折断，反应就一直进行，直到一种反应物用完。只有低温能让它慢下来。',
    en: '**What happens on snapping?** Inside the stick lies a thin glass tube with hydrogen peroxide. Around it are an ester of oxalic acid and a dye. When the glass breaks, peroxide and ester react. A very energetic intermediate forms, which passes its [[energie|energy]] to the dye. The dye gives it off as light and is then the same as before. So the colour you see is decided by the dye, not by the reaction.\n\n**Why does the stick stay cool?** In a light bulb a wire gets so hot that it glows, and most becomes heat. Here a good part of the energy of the reaction goes directly into light. This is called **chemiluminescence**, cold light.\n\n**Why does the brightness show the pace?** Each reaction event can give at most one particle of light. If twice as many events take place per second, twice as much light comes out. So brightness and [[reaktionsgeschwindigkeit|rate of reaction]] are proportional to each other. The pace of a reaction can rarely be read so easily.\n\n**Why does warmth matter so much?** At 30 °C the particles move only just under 2 % faster than at 20 °C. That alone does not explain twice the brightness. What counts is the [[aktivierungsenergie|activation energy]]: only collisions with enough energy lead to a reaction, and those are a few especially violent ones. Even a little warming greatly increases these violent collisions. That is why for many reactions the rule holds that 10 °C more raise the pace two to four times.\n\n**Why does every stick get darker?** The substances are used up. The fewer are left, the more rarely they meet. In our model the stick at 20 °C loses the same **share** every hour, about 14 % of what is still there. Such a decrease is known from radioactive decay. After 4.6 hours half is gone, after 9.2 hours three quarters.\n\n**Does the hot stick give more light in total?** Not in the model. Both sticks contain equally many particles, so they send out equally much light in total. The hot one gives away everything in a short time, the cold one spreads it over days. In the diagram the areas under both curves are equal in the end. With real sticks some yield is lost in the heat because side reactions run along.\n\n**Does a glow stick last for ever in the freezer?** No. There too the reaction goes on, only very slowly. At −20 °C it would be 16 times slower than at 20 °C by our rule. Measured by what is used up, a night becomes less than an hour.\n\n**How does one measure it at home?** Snap three equal sticks at the same time, put them into glasses with ice water, tap water and warm water, photograph them **together** in the dark. In one shared picture all have the same exposure. The water may be lukewarm at most, in hot water the plastic could burst. The stick is never opened: glass splinters and liquid must not get on the skin or into the eyes.\n\n**May one think of the reaction as a candle?** Only partly. Both use up a supply and give off energy. The candle needs air and gets hot. The glow stick already carries both partners inside and therefore glows under water too. In return it cannot be blown out: once snapped, the reaction runs until one partner is used up. It can only be slowed down by cold.'
  },
  formula: {
    intro: { de: 'Wenn sich das Tempo je 10 °C verdoppelt, gilt:', zh: '如果每升高 10 °C 速度加倍，则：', en: 'If the pace doubles every 10 °C, then:' },
    eq: 'v₂ = v₁ · 2^((T₂ − T₁) / 10)',
    read: {
      de: 'Neues Tempo gleich altes Tempo mal zwei hoch Temperaturunterschied durch zehn.',
      zh: '新速度等于旧速度乘以二的（温差除以十）次方。',
      en: 'New pace equals old pace times two to the power of the temperature difference over ten.'
    },
    symbols: [
      ['v', { de: 'Tempo der Reaktion, hier ablesbar als Helligkeit', zh: '反应速度，这里就是亮度', en: 'pace of the reaction, here read as brightness' }],
      ['T₁, T₂', { de: 'die beiden Temperaturen in °C', zh: '两个温度，单位 °C', en: 'the two temperatures in °C' }]
    ],
    example: {
      de: 'Von 20 °C auf 25 °C: 100 · 2^0,5 = 100 · 1,41 = 141. Von 20 °C auf 0 °C: 100 · 2^(−2) = 100 : 4 = 25.',
      zh: '从 20 °C 到 25 °C：100 · 2^0.5 = 100 · 1.41 = 141。从 20 °C 到 0 °C：100 · 2^(−2) = 100 ÷ 4 = 25。',
      en: 'From 20 °C to 25 °C: 100 · 2^0.5 = 100 · 1.41 = 141. From 20 °C to 0 °C: 100 · 2^(−2) = 100 : 4 = 25.'
    },
    deeper: {
      de: 'Die Verdopplung ist nur eine Faustregel. Genauer beschreibt die Gleichung von Arrhenius den Zusammenhang: k = A · e^(−Eₐ/(R · T)), mit der Temperatur in Kelvin. Aus zwei Messungen erhält man Eₐ = R · ln(v₂/v₁) : (1/T₁ − 1/T₂). Mit v₂/v₁ = 2 zwischen 293 K und 303 K sind das 8,31 · 0,693 : 0,0001126 ≈ 51 000 J/mol, also rund 51 kJ/mol. Trägt man ln v gegen 1/T auf, bekommt man eine Gerade mit der Steigung −Eₐ/R. Wieder derselbe Trick wie bei vielen Wettbewerbsaufgaben: Man sucht die Auftragung, bei der aus einer Kurve eine Gerade wird.',
      zh: '“加倍”只是经验规律。更准确的是阿伦尼乌斯方程：k = A · e^(−Eₐ/(R · T))，温度用开尔文。由两次测量可得 Eₐ = R · ln(v₂/v₁) ÷ (1/T₁ − 1/T₂)。在 293 K 和 303 K 之间 v₂/v₁ = 2，就是 8.31 · 0.693 ÷ 0.0001126 ≈ 51 000 J/mol，约 51 kJ/mol。以 1/T 为横轴、ln v 为纵轴，得到斜率为 −Eₐ/R 的直线。这又是许多竞赛题里的同一个诀窍：找到能把曲线变成直线的作图方法。',
      en: 'The doubling is only a rule of thumb. The Arrhenius equation describes the relation more exactly: k = A · e^(−Eₐ/(R · T)), with the temperature in kelvin. From two measurements one gets Eₐ = R · ln(v₂/v₁) : (1/T₁ − 1/T₂). With v₂/v₁ = 2 between 293 K and 303 K this is 8.31 · 0.693 : 0.0001126 ≈ 51 000 J/mol, that is about 51 kJ/mol. If one plots ln v against 1/T, one gets a straight line with the slope −Eₐ/R. Again the same trick as in many competition tasks: one looks for the plot in which a curve becomes a straight line.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Kälte macht das Knicklicht kaputt.“', zh: '“低温会弄坏荧光棒。”', en: '"Cold breaks the glow stick."' },
      fix: {
        de: 'Es leuchtet nur schwächer. Wieder erwärmt, wird es heller als ein Stab, der die ganze Zeit warm lag.',
        zh: '只是变暗。重新变暖后，它比一直放在温暖处的更亮。',
        en: 'It only glows more weakly. Warmed up again, it becomes brighter than a stick that lay warm all the time.'
      }
    },
    {
      claim: {
        de: '„20 °C mehr bedeuten doppelt so schnell plus doppelt so schnell, also viermal so schnell plus etwas.“',
        zh: '“升高 20 °C 就是加倍再加倍，相加起来四倍多一点。”',
        en: '"20 °C more mean twice as fast plus twice as fast, so four times and a bit."'
      },
      fix: {
        de: 'Die Faktoren werden malgenommen: 2 · 2 = genau 4. Bei 40 °C mehr sind es 2 · 2 · 2 · 2 = 16.',
        zh: '倍数是相乘的：2 · 2 正好是 4。升高 40 °C 则是 2 · 2 · 2 · 2 = 16。',
        en: 'The factors are multiplied: 2 · 2 = exactly 4. For 40 °C more it is 2 · 2 · 2 · 2 = 16.'
      }
    },
    {
      claim: { de: '„Heller heißt, dass mehr Leuchtstoff darin ist.“', zh: '“更亮说明里面的发光物质更多。”', en: '"Brighter means there is more luminous substance inside."' },
      fix: {
        de: 'Zwei gleiche Stäbe enthalten gleich viel. Heller heißt nur, dass er gerade schneller verbraucht wird.',
        zh: '两根相同的棒含量一样。更亮只表示此刻消耗得更快。',
        en: 'Two equal sticks contain the same amount. Brighter only means that it is being used up faster at the moment.'
      }
    }
  ],
  life: {
    de: '**Glühwürmchen.** Auch sie erzeugen kaltes Licht, allerdings mit Hilfe eines Enzyms. In warmen Nächten blinken sie schneller.\n\n**Kühlschrank.** Milch verdirbt durch Bakterien, deren Stoffwechsel ebenfalls aus Reaktionen besteht. Bei 5 °C geht alles langsamer.\n\n**Spurensuche.** Luminol leuchtet blau, wenn es auf Blut trifft. Das Eisen im Blutfarbstoff beschleunigt die Reaktion.\n\n**Taucher und Rettung.** Knicklichter brauchen keinen Strom und erzeugen keine Funken. Darum gehören sie in manche Notfalltasche.',
    zh: '**萤火虫。** 它们也发冷光，不过借助一种酶。暖和的夜里，它们闪得更快。\n\n**冰箱。** 牛奶因细菌而变质，细菌的新陈代谢也是化学反应。在 5 °C 下，一切都变慢。\n\n**寻找痕迹。** 鲁米诺遇到血液会发蓝光。血红素中的铁加快了反应。\n\n**潜水和救援。** 荧光棒不用电，也不产生火花，所以有些急救包里会备着它。',
    en: '**Fireflies.** They too produce cold light, but with the help of an enzyme. On warm nights they flash faster.\n\n**Fridge.** Milk goes off through bacteria whose metabolism also consists of reactions. At 5 °C everything goes more slowly.\n\n**Looking for traces.** Luminol glows blue when it meets blood. The iron in the blood pigment speeds up the reaction.\n\n**Divers and rescue.** Glow sticks need no electricity and make no sparks. That is why they belong in some emergency bags.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Stab leuchtet frisch bei 15 °C mit der Helligkeit 80. Wie hell ist ein gleicher frischer Stab bei 35 °C (Verdopplung je 10 °C)?',
        zh: '一根刚折亮的荧光棒在 15 °C 时亮度为 80。相同的新棒在 35 °C 时多亮（每 10 °C 加倍）？',
        en: 'A fresh stick glows at 15 °C with a brightness of 80. How bright is an equal fresh stick at 35 °C (doubling every 10 °C)?'
      },
      options: [{ de: '160', zh: '160', en: '160' }, { de: '320', zh: '320', en: '320' }, { de: '1600', zh: '1600', en: '1600' }],
      answer: 1,
      explain: { de: '20 °C mehr, also 80 · 2 · 2 = 320.', zh: '升高 20 °C，所以 80 · 2 · 2 = 320。', en: '20 °C more, so 80 · 2 · 2 = 320.' }
    },
    {
      q: {
        de: 'Ein Knicklicht hat bei gleicher Temperatur nach 5 h noch die halbe Helligkeit, nach 10 h noch ein Viertel. Wie viel nach 15 h?',
        zh: '温度不变，一根荧光棒 5 h 后亮度为一半，10 h 后为四分之一。15 h 后呢？',
        en: 'At constant temperature a glow stick has half its brightness after 5 h and a quarter after 10 h. How much after 15 h?'
      },
      options: [{ de: 'nichts mehr', zh: '没有了', en: 'nothing any more' }, { de: 'ein Sechstel', zh: '六分之一', en: 'one sixth' }, { de: 'ein Achtel', zh: '八分之一', en: 'one eighth' }],
      answer: 2,
      explain: { de: 'Alle 5 h halbiert sie sich.', zh: '每 5 h 减半。', en: 'It halves every 5 h.' }
    },
    {
      q: {
        de: 'Zwei gleiche Stäbe, einer kalt, einer warm. Du wartest, bis beide ganz dunkel sind. Welcher hat im Modell mehr Licht abgegeben?',
        zh: '两根相同的棒，一冷一热。等到两根都完全熄灭。在模型中，哪根发出的光更多？',
        en: 'Two equal sticks, one cold, one warm. You wait until both are quite dark. Which has given off more light in the model?'
      },
      options: [{ de: 'beide gleich viel', zh: '一样多', en: 'both the same' }, { de: 'der warme', zh: '热的', en: 'the warm one' }, { de: 'der kalte', zh: '冷的', en: 'the cold one' }],
      answer: 0,
      explain: {
        de: 'Gleicher Vorrat, gleiche Lichtmenge. Nur die Dauer ist verschieden.',
        zh: '存量相同，光量相同，只是时间长短不同。',
        en: 'The same supply, the same amount of light. Only the duration differs.'
      }
    },
    {
      q: {
        de: 'Warum fotografiert man die Stäbe zusammen und nicht nacheinander?',
        zh: '为什么要把荧光棒一起拍，而不是一根一根拍？',
        en: 'Why does one photograph the sticks together and not one after the other?'
      },
      options: [
        { de: 'Weil sie sich gegenseitig heller machen.', zh: '因为它们会使彼此更亮。', en: 'Because they make each other brighter.' },
        { de: 'Weil die Kamera sonst jedes Bild anders belichtet.', zh: '否则相机每张照片的曝光都不同。', en: 'Because the camera would otherwise expose each picture differently.' },
        { de: 'Weil das Speicherplatz spart.', zh: '因为节省存储空间。', en: 'Because it saves storage space.' }
      ],
      answer: 1,
      explain: { de: 'Bei gleicher Belichtung sind die Helligkeiten vergleichbar.', zh: '曝光相同，亮度才可比较。', en: 'With the same exposure the brightnesses can be compared.' }
    }
  ],
  ledger: [
    { v: 25, calc: () => 100 / 4, note: '' },
    { v: 400, calc: () => 100 * 4, note: '' },
    { v: 64, calc: () => 100 * Math.exp(-0.0375 * 12), note: '%' },
    { v: 41, calc: () => 100 * Math.exp(-0.075 * 12), note: '%' },
    { v: 17, calc: () => 100 * Math.exp(-0.15 * 12), note: '%' },
    { v: 2.7, calc: () => 100 * Math.exp(-0.3 * 12), note: '%' },
    { v: 0.07, calc: () => 100 * Math.exp(-0.6 * 12), note: '%' },
    { v: 47, calc: () => 100 * Math.exp(-0.45 - 0.3), note: '' },
    { v: 12, calc: () => 100 * Math.exp(-0.15 * 14), note: '' },
    { v: 14, calc: () => 100 * (1 - Math.exp(-0.15)), note: '%' },
    { v: 4.6, calc: () => Math.LN2 / 0.15, note: 'h' },
    { v: 9.2, calc: () => 2 * Math.LN2 / 0.15, note: 'h' },
    { v: 141, calc: () => 100 * 2 ** 0.5, note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' },
    { v: 51, calc: () => 8.31 * Math.LN2 / (1 / 293 - 1 / 303) / 1000, note: 'kJ/mol' },
    { v: 320, calc: () => 80 * 4, note: '' }
  ]
});
