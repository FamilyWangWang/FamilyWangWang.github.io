/* Z-D01 · Wissen: Korrosion und Korrosionsschutz / 腐蚀与防腐 / Corrosion and corrosion protection */
Lab.deep({
  id: 'Z-D01',
  lead: {
    de: 'Rosten ist eine [[redoxreaktion]], bei der Elektronen durch das Metall und Ionen durch die Flüssigkeit wandern. An einer Stelle geht das Eisen in Lösung, an einer anderen wird Sauerstoff reduziert. Welches Metall leidet, entscheidet der Partner, mit dem das Eisen leitend verbunden ist.',
    zh: '生锈是一种[[redoxreaktion]]：电子在金属中移动，离子在液体中移动。铁在一处溶解进入溶液，氧气在另一处被还原。哪一种金属受损，取决于与铁导电相连的那个“搭档”。',
    en: 'Rusting is a [[redoxreaktion]] in which electrons move through the metal and ions move through the liquid. In one place iron goes into solution, in another oxygen is reduced. Which metal suffers depends on the partner that is in conducting contact with the iron.'
  },
  seen: {
    de: `In der Petrischale lag eine Probe in einem Gel aus Salzwasser mit Ferroxyl-Indikator. **Blau** zeigt Fe²⁺-Ionen an, **rosa** zeigt OH⁻-Ionen an. Mit „1 Tag warten“ liefen die Versuche ab, und das Schema „Lokalelement“ nannte danach Anode und Kathode.

<table><tr><th>Probe</th><th>Färbung nach 1 Tag</th><th>Anode</th><th>Kathode</th></tr><tr><td>Eisennagel</td><td>blau an Kopf und Spitze, rosa am Schaft</td><td>Kopf, Spitze</td><td>Schaft</td></tr><tr><td>Nagel + Kupferdraht</td><td>kräftig blau am ganzen Eisennagel, rosa um den Draht</td><td>Eisen</td><td>Kupfer</td></tr><tr><td>Nagel + Zinkstreifen</td><td>kein Blau am Eisen, rosa entlang des Nagels</td><td>Zink</td><td>Eisen</td></tr><tr><td>verzinntes Blech, Kratzer</td><td>blau im Kratzer, rosa auf dem Zinn</td><td>Eisen im Kratzer</td><td>Zinn</td></tr><tr><td>verzinktes Blech, Kratzer</td><td>kein Blau, rosa im Kratzer</td><td>Zink</td><td>Eisen im Kratzer</td></tr></table>

Beim nackten Nagel reichte ein einziges Metall für beide Pole. Der Kupferdraht machte die Sache für das Eisen schlimmer, der Zinkstreifen rettete es. Bei den zerkratzten Blechen war das Ergebnis genauso gegensätzlich: Unter dem Zinn rostet das Eisen, unter dem Zink bleibt es verschont. Das Gel zeigt dabei nur, **wo** etwas passiert, nicht wie viel Metall sich genau auflöst.`,
    zh: `培养皿里的样品放在含铁氰化物指示剂的盐水凝胶中。**蓝色**表示有 Fe²⁺ 离子，**粉红色**表示有 OH⁻ 离子。按下“等待 1 天”后实验进行，之后“局部电池”示意图会标出阳极和阴极。

<table><tr><th>样品</th><th>1 天后的颜色</th><th>阳极</th><th>阴极</th></tr><tr><td>铁钉</td><td>钉头和钉尖呈蓝色，钉身呈粉红色</td><td>钉头、钉尖</td><td>钉身</td></tr><tr><td>铁钉 + 铜丝</td><td>整根铁钉呈深蓝色，铜丝周围呈粉红色</td><td>铁</td><td>铜</td></tr><tr><td>铁钉 + 锌条</td><td>铁上没有蓝色，铁钉周围呈粉红色</td><td>锌</td><td>铁</td></tr><tr><td>镀锡铁板，有划痕</td><td>划痕处呈蓝色，锡层上呈粉红色</td><td>划痕处的铁</td><td>锡</td></tr><tr><td>镀锌铁板，有划痕</td><td>没有蓝色，划痕处呈粉红色</td><td>锌</td><td>划痕处的铁</td></tr></table>

裸露的铁钉上，单单一种金属就形成了两个电极。铜丝让铁的处境更糟，锌条却救了它。两块有划痕的铁板结果也正好相反：镀锡层下的铁会生锈，镀锌层下的铁则安然无恙。凝胶只表明反应发生在**哪里**，并不能显示究竟溶解了多少金属。`,
    en: `In the Petri dish a sample lay in a gel of salt water with ferroxyl indicator. **Blue** shows Fe²⁺ ions, **pink** shows OH⁻ ions. With "Wait 1 day" the experiments ran, and the "Local cell" schematic then named anode and cathode.

<table><tr><th>sample</th><th>colour after 1 day</th><th>anode</th><th>cathode</th></tr><tr><td>iron nail</td><td>blue at head and tip, pink along the shaft</td><td>head, tip</td><td>shaft</td></tr><tr><td>nail + copper wire</td><td>strong blue along the whole iron nail, pink around the wire</td><td>iron</td><td>copper</td></tr><tr><td>nail + zinc strip</td><td>no blue at the iron, pink along the nail</td><td>zinc</td><td>iron</td></tr><tr><td>tin-plated sheet, scratched</td><td>blue in the scratch, pink on the tin</td><td>iron in the scratch</td><td>tin</td></tr><tr><td>galvanised sheet, scratched</td><td>no blue, pink in the scratch</td><td>zinc</td><td>iron in the scratch</td></tr></table>

With the bare nail, a single metal was enough for both poles. The copper wire made things worse for the iron, the zinc strip saved it. The two scratched sheets gave equally opposite results: under tin the iron rusts, under zinc it is spared. The gel only shows **where** something happens, not exactly how much metal dissolves.`
  },
  why: {
    de: `Korrosion braucht vier Dinge zugleich: eine **Anode**, eine **Kathode**, eine leitende Verbindung für die Elektronen (das Metall) und eine Flüssigkeit mit Ionen, den Elektrolyten. Zusammen bilden sie ein [[lokalelement]], eine kurzgeschlossene kleine Batterie.

An der [[anode]] wird oxidiert: Fe → Fe²⁺ + 2 e⁻. Die Elektronen bleiben im Metall und fließen zur [[kathode]]. Dort nimmt gelöster Sauerstoff sie auf: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻. Das ist die **Sauerstoffkorrosion**. Im Wasser gleichen die wandernden Ionen die Ladungen aus. Salz liefert viele Ionen, deshalb läuft der Vorgang mit Salzwasser schneller.

Aus Fe²⁺ und OH⁻ entsteht Eisen(II)-hydroxid Fe(OH)₂. Mit weiterem Sauerstoff wird daraus braunes, wasserhaltiges Eisen(III)-oxidhydroxid: Rost. Rost ist porös und blättert ab, das Metall darunter bleibt also angreifbar.

Warum gibt es schon beim nackten Nagel zwei Pole? Kopf und Spitze wurden beim Herstellen stark verformt. Das gestörte Metallgitter gibt dort etwas leichter Elektronen ab.

Kommt ein zweites Metall dazu, entscheidet die [[redoxreihe]]: Das **unedlere** Metall wird zur Anode. Zink ist unedler als Eisen, also opfert sich das Zink. Kupfer und Zinn sind edler, also löst sich das Eisen auf, während am Partner nur Sauerstoff reduziert wird.

Ein Vergleich: Die Kathode ist wie eine Kasse, die Elektronen annimmt, die Anode wie der Zahler. Eine **große** Kathode hat viele Kassen. Muss ein **kleines** Stück Eisen sie alle bedienen, wie im Kratzer des verzinnten Blechs, dann wird genau dieses Stück sehr schnell abgetragen.`,
    zh: `腐蚀需要同时具备四样东西：**阳极**、**阴极**、供电子通过的导电连接（金属本身），以及含离子的液体，即电解质。它们一起组成[[lokalelement]]，相当于一个被短路的小电池。

[[anode]]上发生氧化：Fe → Fe²⁺ + 2 e⁻。电子留在金属里，流向[[kathode]]。在那里，溶解的氧气接收电子：O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻。这就是**吸氧腐蚀**。水中移动的离子使电荷保持平衡。盐提供大量离子，所以在盐水中反应更快。

Fe²⁺ 和 OH⁻ 生成氢氧化亚铁 Fe(OH)₂。继续与氧气反应，就变成棕色的含水羟基氧化铁，也就是铁锈。铁锈疏松多孔、容易剥落，下面的金属仍然会继续受到侵蚀。

为什么裸露的铁钉就已经有两个电极？钉头和钉尖在制造时发生了强烈变形。那里被扰乱的金属晶格稍微更容易失去电子。

如果再加上第二种金属，就由[[redoxreihe]]决定：**更活泼的**金属成为阳极。锌比铁活泼，所以锌牺牲自己。铜和锡比铁不活泼，所以铁溶解，而搭档金属上只发生氧气的还原。

打个比方：阴极像收取电子的收银台，阳极像付款的人。**大**阴极相当于有很多收银台。如果一小块铁要给所有收银台付款，就像镀锡铁板划痕处那样，那么这一小块就会很快被耗掉。`,
    en: `Corrosion needs four things at once: an **anode**, a **cathode**, a conducting path for the electrons (the metal) and a liquid containing ions, the electrolyte. Together they form a [[lokalelement]], a small short-circuited battery.

At the [[anode]], oxidation takes place: Fe → Fe²⁺ + 2 e⁻. The electrons stay in the metal and flow to the [[kathode]]. There dissolved oxygen takes them up: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻. This is **oxygen corrosion**. In the water, moving ions balance the charges. Salt supplies many ions, so the process is faster in salt water.

Fe²⁺ and OH⁻ form iron(II) hydroxide Fe(OH)₂. With more oxygen it turns into brown, water-containing iron(III) oxide-hydroxide: rust. Rust is porous and flakes off, so the metal underneath stays open to attack.

Why does even the bare nail have two poles? Head and tip were strongly deformed during manufacture. The disturbed metal lattice gives up electrons a little more easily there.

When a second metal joins, the [[redoxreihe]] decides: the **less noble** metal becomes the anode. Zinc is less noble than iron, so the zinc sacrifices itself. Copper and tin are more noble, so the iron dissolves while only oxygen is reduced at the partner.

A comparison: the cathode is like a cash desk that takes electrons, the anode like the payer. A **large** cathode has many cash desks. If a **small** piece of iron has to serve them all, as in the scratch of the tin-plated sheet, that very piece is eaten away very quickly.`
  },
  formula: {
    intro: {
      de: 'Ob ein Lokalelement von selbst abläuft, zeigt die Differenz der [[standardpotential|Standardpotentiale]]. Das Labor misst keine Spannung; diese Tabellenwerte ergänzen die Beobachtung.',
      zh: '一个局部电池能否自发进行，可以从两个[[standardpotential]]之差看出。实验室并不测量电压；下面这些表值是对观察结果的补充。',
      en: 'Whether a local cell runs by itself can be seen from the difference of the [[standardpotential|standard electrode potentials]]. The lab measures no voltage; these table values supplement the observation.'
    },
    eq: { de: 'ΔE° = E°(Kathode) − E°(Anode)', zh: 'ΔE° = E°(阴极) − E°(阳极)', en: 'ΔE° = E°(cathode) − E°(anode)' },
    read: {
      de: 'Delta E null ist gleich E null der Kathode minus E null der Anode.',
      zh: '标准电势差等于阴极的标准电势减去阳极的标准电势。',
      en: 'Delta E standard equals E standard of the cathode minus E standard of the anode.'
    },
    symbols: [
      ['ΔE°', { de: 'Spannung der Zelle unter Standardbedingungen, in V', zh: '标准条件下的电池电压，单位 V', en: 'cell voltage under standard conditions, in V' }],
      [{ de: 'E°(Kathode)', zh: 'E°(阴极)', en: 'E°(cathode)' }, { de: 'Standardpotential der Reduktion an der Kathode, in V', zh: '阴极还原反应的标准电势，单位 V', en: 'standard potential of the reduction at the cathode, in V' }],
      [{ de: 'E°(Anode)', zh: 'E°(阳极)', en: 'E°(anode)' }, { de: 'Standardpotential des Metalls, das sich auflöst, in V', zh: '溶解的那种金属的标准电势，单位 V', en: 'standard potential of the metal that dissolves, in V' }]
    ],
    example: {
      de: 'Standardwerte: Fe²⁺/Fe −0,44 V, Zn²⁺/Zn −0,76 V, O₂/OH⁻ +0,40 V (bei pH 14).\n\nEisen als Anode: ΔE° = 0,40 V − (−0,44 V) = **0,84 V**.\n\nZink als Anode: ΔE° = 0,40 V − (−0,76 V) = **1,16 V**.\n\nBeide Werte sind positiv, beide Reaktionen können also ablaufen. Zink hat den größeren Antrieb und übernimmt deshalb die Rolle der Anode.',
      zh: '标准值：Fe²⁺/Fe 为 −0.44 V，Zn²⁺/Zn 为 −0.76 V，O₂/OH⁻ 为 +0.40 V（pH 14）。\n\n铁作阳极：ΔE° = 0.40 V − (−0.44 V) = **0.84 V**。\n\n锌作阳极：ΔE° = 0.40 V − (−0.76 V) = **1.16 V**。\n\n两个值都是正的，所以两个反应都能发生。锌的推动力更大，因此由它充当阳极。',
      en: 'Standard values: Fe²⁺/Fe −0.44 V, Zn²⁺/Zn −0.76 V, O₂/OH⁻ +0.40 V (at pH 14).\n\nIron as anode: ΔE° = 0.40 V − (−0.44 V) = **0.84 V**.\n\nZinc as anode: ΔE° = 0.40 V − (−0.76 V) = **1.16 V**.\n\nBoth values are positive, so both reactions can take place. Zinc has the greater driving force and therefore takes the role of the anode.'
    },
    deeper: {
      de: 'In fast neutralem Wasser (pH 7) ist weniger OH⁻ vorhanden. Nach der Nernst-Gleichung steigt das Potential des Sauerstoffs: E ≈ 0,40 V + 0,059 V · 7 ≈ 0,81 V (bei einem Sauerstoffdruck von 1 bar). Bei gleichem Anodenpotential ist der Antrieb eines Lokalelements dann also sogar größer als bei pH 14. Weitere Standardwerte: Sn²⁺/Sn −0,14 V, Cu²⁺/Cu +0,34 V, Mg²⁺/Mg −2,37 V. Chrom steht nach seinem Standardpotential sogar unter Eisen. Es wirkt trotzdem edel, weil eine dichte Oxidschicht es schützt (**Passivierung**).',
      zh: '在接近中性的水中（pH 7），OH⁻ 较少。根据能斯特方程，氧的电势升高：E ≈ 0.40 V + 0.059 V · 7 ≈ 0.81 V（氧气压强为 1 bar 时）。因此在阳极电势相同时，局部电池的推动力比 pH 14 时还要大。其他标准值：Sn²⁺/Sn −0.14 V，Cu²⁺/Cu +0.34 V，Mg²⁺/Mg −2.37 V。按标准电势，铬甚至比铁还活泼。但它表现得很不活泼，是因为有一层致密的氧化膜保护着它（**钝化**）。',
      en: 'In nearly neutral water (pH 7) there is less OH⁻. According to the Nernst equation the potential of oxygen rises: E ≈ 0.40 V + 0.059 V · 7 ≈ 0.81 V (at an oxygen pressure of 1 bar). So for the same anode potential the driving voltage of a local cell is even larger than at pH 14. Further standard values: Sn²⁺/Sn −0.14 V, Cu²⁺/Cu +0.34 V, Mg²⁺/Mg −2.37 V. By its standard potential chromium is even below iron. It still behaves like a noble metal because a dense oxide layer protects it (**passivation**).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eisen rostet schon durch Wasser allein.“', zh: '“只要有水，铁就会生锈。”', en: '"Water alone is enough for iron to rust."' },
      fix: { de: 'Für das Rosten braucht es Wasser **und** Sauerstoff. In trockener Luft rostet Eisen praktisch nicht, in sauerstofffreiem, neutralem Wasser nur äußerst langsam.', zh: '生锈需要水**和**氧气。在干燥空气中铁几乎不生锈；在不含氧的中性水中，生锈极其缓慢。', en: 'Rusting needs water **and** oxygen. In dry air iron hardly rusts at all, and in oxygen-free neutral water only extremely slowly.' }
    },
    {
      claim: { de: '„Salz frisst das Eisen auf, es ist der eigentliche Reaktionspartner.“', zh: '“是盐把铁吃掉了，盐才是真正的反应物。”', en: '"Salt eats up the iron; it is the actual reactant."' },
      fix: { de: 'Der Stoff, der die Elektronen aufnimmt, ist hier der Sauerstoff. Das Salz macht das Wasser besser leitend und beschleunigt so den Vorgang. Seine Chlorid-Ionen stören außerdem schützende Oxidschichten.', zh: '这里接收电子的物质是氧气。盐使水的导电性更好，从而加快反应。盐中的氯离子还会破坏起保护作用的氧化膜。', en: 'The substance that takes up the electrons here is oxygen. Salt makes the water conduct better and so speeds up the process. Its chloride ions also damage protective oxide layers.' }
    },
    {
      claim: { de: '„Eine Schicht aus edlerem Metall schützt immer besser als eine aus unedlerem.“', zh: '“更不活泼的金属镀层，保护效果总是比更活泼的好。”', en: '"A layer of a more noble metal always protects better than one of a less noble metal."' },
      fix: { de: 'Solange sie ganz ist, hält sie Wasser fern. Bekommt sie einen Kratzer, wird aus dem edlen Überzug eine große Kathode, und das Eisen darunter rostet besonders schnell. Zink dagegen opfert sich auch dann noch.', zh: '镀层完好时能把水隔开。一旦被划破，不活泼金属镀层就变成一个大阴极，下面的铁会锈得特别快。锌层即使受损，仍然会牺牲自己保护铁。', en: 'As long as it is intact it keeps water away. Once scratched, the noble coating becomes a large cathode and the iron underneath rusts particularly fast. Zinc, by contrast, still sacrifices itself.' }
    },
    {
      claim: { de: '„An der Anode fließen Elektronen hinein, deshalb wird dort etwas reduziert.“', zh: '“电子流进阳极，所以阳极上发生还原。”', en: '"Electrons flow into the anode, so something is reduced there."' },
      fix: { de: 'Die Anode ist immer der Ort der **Oxidation**. Sie gibt Elektronen ab, und diese fließen durch das Metall zur Kathode, wo reduziert wird.', zh: '阳极永远是发生**氧化**的地方。它失去电子，电子经金属流向阴极，在那里发生还原。', en: 'The anode is always the place of **oxidation**. It gives up electrons, which flow through the metal to the cathode, where reduction takes place.' }
    }
  ],
  life: {
    de: `Auf diesen Ideen beruht der **Korrosionsschutz**. Lack, Öl, Kunststoff und Emaille halten Wasser und Sauerstoff fern. Leitplanken und Gartenzäune sind oft **[[verzinken|verzinkt]]**. An Schiffsrümpfen sitzen Blöcke aus Zink oder Aluminium als [[opferanode]], und viele Warmwasserspeicher aus emailliertem Stahl enthalten eine Anode aus Magnesium. Eine Opferanode wird verbraucht und muss irgendwann ersetzt werden.

Edelstahl enthält Chrom, das eine dichte, sich selbst erneuernde Oxidschicht bildet. Auch Vorsicht beim Heimwerken lohnt sich: Verbindet man Eisenteile direkt mit Kupferteilen, die nass werden, rostet das Eisen an der Kontaktstelle bevorzugt.

Bei der Korrosion wird Energie ungenutzt frei. In der nächsten Lektion, **Die Brennstoffzelle**, wird die Reduktion von Sauerstoff genutzt, um elektrischen Strom zu gewinnen.`,
    zh: `**防腐蚀**措施正是建立在这些原理之上。油漆、油、塑料和搪瓷能把水和氧气隔开。公路护栏和花园栅栏常常经过**[[verzinken]]**处理。船体上装有锌块或铝块作[[opferanode]]，许多搪瓷钢制热水储水罐里装有镁阳极。牺牲阳极会逐渐消耗，到一定时候必须更换。

不锈钢含有铬，铬能形成一层致密、可自我修复的氧化膜。动手安装时也要留意：如果把会被弄湿的铁件和铜件直接连在一起，铁会在接触处优先生锈。

在腐蚀中，能量白白释放掉了。下一课**燃料电池**则利用氧气的还原来获得电能。`,
    en: `**Corrosion protection** rests on these ideas. Paint, oil, plastic and enamel keep water and oxygen away. Crash barriers and garden fences are often **[[verzinken|galvanised]]**. Ship hulls carry blocks of zinc or aluminium as an [[opferanode]], and many hot-water tanks made of enamelled steel contain a magnesium anode. A sacrificial anode is used up and has to be replaced at some point.

Stainless steel contains chromium, which forms a dense, self-renewing oxide layer. Care also pays off in DIY: if iron parts that get wet are joined directly to copper parts, the iron rusts preferentially at the contact point.

In corrosion, energy is released unused. In the next lesson, **The fuel cell**, the reduction of oxygen is used to obtain electric current.`
  },
  quiz: [
    {
      q: { de: 'Ein Eisenrohr liegt in feuchtem Boden und ist leitend mit einem Magnesiumblock verbunden. Was geschieht am Rohr?', zh: '一根铁管埋在潮湿的土壤中，并与一块镁导电相连。铁管上发生什么？', en: 'An iron pipe lies in moist soil and is conductively connected to a magnesium block. What happens at the pipe?' },
      options: [
        { de: 'Es wird zur Kathode und bleibt weitgehend verschont.', zh: '它成为阴极，基本不受腐蚀。', en: 'It becomes the cathode and is largely spared.' },
        { de: 'Es wird zur Anode und löst sich schneller auf.', zh: '它成为阳极，溶解得更快。', en: 'It becomes the anode and dissolves faster.' },
        { de: 'Es reagiert genauso wie ohne den Block.', zh: '它的反应和没有镁块时一样。', en: 'It reacts just as it would without the block.' }
      ],
      answer: 0,
      explain: { de: 'Magnesium ist unedler als Eisen, gibt also die Elektronen ab. Das Rohr wird zur Kathode.', zh: '镁比铁活泼，所以由镁失去电子。铁管成为阴极。', en: 'Magnesium is less noble than iron, so it gives up the electrons. The pipe becomes the cathode.' }
    },
    {
      q: { de: 'Zwei Eisenbleche haben gleich große Kupferflächen als Partner. Beim ersten ist nur eine winzige, beim zweiten eine große Eisenfläche nass, sonst ist alles gleich. Wo wird das Eisen pro Flächeneinheit schneller abgetragen? (Die Sauerstoffreduktion am Kupfer begrenzt den Strom; am Eisen selbst wird praktisch kein Sauerstoff reduziert.)', zh: '两块铁板各与面积相同的铜相连。第一块只有很小一块铁接触水，第二块有很大一片铁接触水，其他条件相同。哪一块上单位面积的铁消耗得更快？（铜上的氧气还原限制了电流；铁本身上几乎不发生氧气还原。）', en: 'Two iron sheets each have an equally large copper area as partner. On the first only a tiny iron area is wet, on the second a large one; everything else is the same. Where is the iron removed faster per unit area? (Oxygen reduction at the copper limits the current; practically no oxygen is reduced on the iron itself.)' },
      options: [
        { de: 'Bei der winzigen Eisenfläche.', zh: '铁面积很小的那块。', en: 'With the tiny iron area.' },
        { de: 'Bei der großen Eisenfläche.', zh: '铁面积大的那块。', en: 'With the large iron area.' },
        { de: 'Bei beiden gleich schnell.', zh: '两块一样快。', en: 'Equally fast on both.' }
      ],
      answer: 0,
      explain: { de: 'Der Strom ist durch die Kupferfläche festgelegt. Verteilt er sich auf wenig Eisen, wird jede Stelle viel stärker angegriffen.', zh: '电流由铜的面积决定。如果它集中在很少的铁上，每一处受到的腐蚀就强烈得多。', en: 'The current is set by the copper area. If it is spread over little iron, each spot is attacked much more strongly.' }
    },
    {
      q: { de: 'Warum wird das Gel an der Kathode rosa?', zh: '为什么阴极处的凝胶变成粉红色？', en: 'Why does the gel turn pink at the cathode?' },
      options: [
        { de: 'Dort entstehen OH⁻-Ionen, die den Indikator färben.', zh: '那里生成 OH⁻ 离子，使指示剂变色。', en: 'OH⁻ ions form there and colour the indicator.' },
        { de: 'Dort entstehen Fe²⁺-Ionen.', zh: '那里生成 Fe²⁺ 离子。', en: 'Fe²⁺ ions form there.' },
        { de: 'Dort sammelt sich Rost an.', zh: '那里堆积了铁锈。', en: 'Rust collects there.' }
      ],
      answer: 0,
      explain: { de: 'Bei der Reduktion von Sauerstoff entstehen OH⁻-Ionen. Die Lösung wird dort alkalisch, der Indikator wird rosa. Fe²⁺ dagegen zeigt sich blau.', zh: '氧气还原时生成 OH⁻ 离子。那里的溶液呈碱性，指示剂变成粉红色。而 Fe²⁺ 显蓝色。', en: 'The reduction of oxygen produces OH⁻ ions. The solution becomes alkaline there and the indicator turns pink. Fe²⁺, by contrast, shows blue.' }
    }
  ],
  ledger: [
    { v: -0.44, calc: () => -0.44, note: 'E° Fe2+/Fe (table)' },
    { v: -0.76, calc: () => -0.76, note: 'E° Zn2+/Zn (table)' },
    { v: 0.40, calc: () => 0.40, note: 'E° O2/OH- (table)' },
    { v: 0.84, calc: () => 0.40 - (-0.44), note: 'iron anode' },
    { v: 1.16, calc: () => 0.40 - (-0.76), note: 'zinc anode' },
    { v: 0.81, calc: () => 0.40 + 0.059 * 7, approx: true, note: 'O2 at pH 7' },
    { v: -0.14, calc: () => -0.14, note: 'E° Sn (table)' },
    { v: 0.34, calc: () => 0.34, note: 'E° Cu (table)' },
    { v: -2.37, calc: () => -2.37, note: 'E° Mg (table)' }
  ]
});
