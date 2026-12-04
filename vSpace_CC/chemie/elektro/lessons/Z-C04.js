/* Z-C04 · Elektrolyse / 电解 / Electrolysis */
Lab.lesson({
  id: 'Z-C04',
  requires: [{ src: 'sims/elyse3d.js', module: true }],
  sim: () => Sims.elyse3d({ U: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { U: 0, mode: 'supply', q: 0, reset: true, hideEq: true, showCurve: false, locked: ['U', 'mode', 'fresh'] },
      text: {
        de: 'In der galvanischen Zelle läuft eine Redoxreaktion von selbst ab und liefert Strom. Bei der [[elektrolyse]] ist es umgekehrt: Eine äußere Spannungsquelle **erzwingt** eine Redoxreaktion, die von selbst nicht ablaufen würde.\n\nIm Becherglas ist farblose Zinkiodid-Lösung ZnI₂ mit Zn²⁺- und I⁻-Ionen. Zwei Graphitstäbe tauchen hinein; sie sind mit dem Minus- und dem Pluspol eines Netzgeräts verbunden.',
        zh: '在原电池中，氧化还原反应自发进行并提供电流。[[elektrolyse]]正好相反：外加电源**迫使**一个本来不会自发进行的氧化还原反应发生。\n\n烧杯中是无色的碘化锌溶液 ZnI₂，含有 Zn²⁺ 离子和 I⁻ 离子。两根石墨棒插入溶液中，分别与电源的负极和正极相连。',
        en: 'In a galvanic cell a redox reaction runs by itself and delivers a current. In [[elektrolyse]] it is the other way round: an external voltage source **forces** a redox reaction that would not run by itself.\n\nThe beaker holds colourless zinc iodide solution ZnI₂ with Zn²⁺ and I⁻ ions. Two graphite rods dip into it; they are connected to the negative and the positive pole of a power supply.'
      }
    },
    {
      type: 'predict',
      sim: { U: 0, mode: 'supply', q: 0, hideEq: true, showCurve: false, locked: ['U', 'mode', 'fresh'] },
      text: {
        de: 'Das Netzgerät wird auf 3 V gestellt. An welchem Graphitstab scheidet sich Zink ab?',
        zh: '把电源调到 3 V。锌会在哪一根石墨棒上析出？',
        en: 'The power supply is set to 3 V. At which graphite rod is zinc deposited?'
      },
      options: [
        { de: 'am Stab am Minuspol', zh: '在接负极的石墨棒上', en: 'at the rod on the negative pole' },
        { de: 'am Stab am Pluspol', zh: '在接正极的石墨棒上', en: 'at the rod on the positive pole' },
        { de: 'an beiden Stäben gleich', zh: '两根石墨棒上一样多', en: 'equally at both rods' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { U: 0, mode: 'supply', q: 0, hideEq: false, showCurve: false, locked: ['mode', 'fresh'] },
      text: {
        de: 'Stelle die Spannung auf 3 V und warte, bis an den Elektroden etwas zu sehen ist.',
        zh: '把电压调到 3 V，等到电极上出现变化。',
        en: 'Set the voltage to 3 V and wait until something can be seen at the electrodes.'
      },
      goal: s => s.q >= 0.15,
      done: {
        de: 'Am Minuspol wachsen graue Zinkkristalle, am Pluspol färbt sich die Lösung braun – dort entsteht Iod.\n\n<ul><li>Minuspol: Die positiven Zn²⁺-Ionen wandern dorthin und nehmen Elektronen auf: Zn²⁺ + 2 e⁻ → Zn (**Reduktion**).</li><li>Pluspol: Die negativen I⁻-Ionen wandern dorthin und geben Elektronen ab: 2 I⁻ → I₂ + 2 e⁻ (**Oxidation**).</li></ul>Gesamt: Zn²⁺ + 2 I⁻ → Zn + I₂ – das Zinkiodid wird in seine Elemente zerlegt.',
        zh: '负极上长出灰色的锌晶体，正极附近的溶液变成棕色——那里生成了碘。\n\n<ul><li>负极：带正电的 Zn²⁺ 离子移向这里并得到电子：Zn²⁺ + 2 e⁻ → Zn（**还原**）。</li><li>正极：带负电的 I⁻ 离子移向这里并失去电子：2 I⁻ → I₂ + 2 e⁻（**氧化**）。</li></ul>总反应：Zn²⁺ + 2 I⁻ → Zn + I₂——碘化锌被分解成了单质。',
        en: 'Grey zinc crystals grow at the negative pole, and the solution turns brown at the positive pole – iodine forms there.\n\n<ul><li>Negative pole: the positive Zn²⁺ ions move there and take up electrons: Zn²⁺ + 2 e⁻ → Zn (**reduction**).</li><li>Positive pole: the negative I⁻ ions move there and give up electrons: 2 I⁻ → I₂ + 2 e⁻ (**oxidation**).</li></ul>Overall: Zn²⁺ + 2 I⁻ → Zn + I₂ – the zinc iodide is split into its elements.'
      }
    },
    {
      type: 'explain',
      sim: { U: 3, mode: 'supply', q: 0.4, hideEq: false, showCurve: false, locked: ['U', 'mode', 'fresh'] },
      text: {
        de: 'Auch hier gilt: Die Elektrode, an der die **Oxidation** stattfindet, heißt [[anode]], die mit der **Reduktion** [[kathode]].\n\nAchtung, die Pole sind anders verteilt als in der galvanischen Zelle:\n\n<ul><li>galvanische Zelle: Anode = Minuspol, Kathode = Pluspol</li><li>Elektrolyse: Anode = Pluspol, Kathode = Minuspol</li></ul>Der Grund: Bei der Elektrolyse bestimmt das Netzgerät die Pole. Es zieht am Pluspol Elektronen ab und drückt sie am Minuspol hinein.',
        zh: '这里同样：发生**氧化**的电极叫做[[anode]]，发生**还原**的电极叫做[[kathode]]。\n\n注意，正负极的分布和原电池不同：\n\n<ul><li>原电池：阳极 = 负极，阴极 = 正极</li><li>电解：阳极 = 正极，阴极 = 负极</li></ul>原因是：电解时由电源决定正负极。电源从正极把电子抽走，在负极把电子压进去。',
        en: 'Here too: the electrode where **oxidation** takes place is called the [[anode]], the one with **reduction** the [[kathode]].\n\nCareful – the poles are the other way round from the galvanic cell:\n\n<ul><li>galvanic cell: anode = negative pole, cathode = positive pole</li><li>electrolysis: anode = positive pole, cathode = negative pole</li></ul>The reason: in electrolysis the power supply sets the poles. It pulls electrons away at the positive pole and pushes them in at the negative pole.'
      }
    },
    {
      type: 'predict',
      sim: { U: 0, mode: 'supply', q: 0, reset: true, hideEq: true, showCurve: false, locked: ['U', 'mode', 'fresh'] },
      text: {
        de: 'Jetzt wird die Spannung langsam von 0 V an erhöht. Wie verhält sich die Stromstärke?',
        zh: '现在把电压从 0 V 开始慢慢升高。电流会怎样变化？',
        en: 'Now the voltage is raised slowly from 0 V. How does the current behave?'
      },
      options: [
        { de: 'Sie steigt von Anfang an gleichmäßig mit der Spannung (wie bei einem Widerstand).', zh: '从一开始就随电压均匀增大（像电阻那样）。', en: 'It rises evenly with the voltage from the start (like a resistor).' },
        { de: 'Sie bleibt fast null und steigt erst ab einer bestimmten Spannung deutlich an.', zh: '电流几乎为零，到某一电压以后才明显增大。', en: 'It stays almost zero and only rises clearly above a certain voltage.' },
        { de: 'Sie ist sofort groß und nimmt dann ab.', zh: '电流一开始就很大，然后减小。', en: 'It is large at once and then decreases.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { U: 0, mode: 'supply', q: 0, hideEq: true, showCurve: false, locked: ['mode', 'fresh'] },
      text: {
        de: 'Nimm eine Kennlinie auf: Stelle mindestens 8 verschiedene Spannungen ein, davon mindestens 3 unter 1,2 V und 3 über 1,6 V. Jeder Messpunkt erscheint im Diagramm.',
        zh: '测绘一条特性曲线：至少调出 8 个不同的电压，其中至少 3 个低于 1.2 V，3 个高于 1.6 V。每个测量点都会显示在图中。',
        en: 'Record a characteristic curve: set at least 8 different voltages, at least 3 of them below 1.2 V and 3 above 1.6 V. Each measured point appears in the diagram.'
      },
      goal: s => s.pts.length >= 8 && s.pts.filter(k => k < 12).length >= 3 && s.pts.filter(k => k > 16).length >= 3,
      done: {
        de: 'Bis etwa 1,3 V fließt fast kein Strom. Erst darüber steigt die Stromstärke steil an, und die Produkte entstehen. Diese Mindestspannung heißt [[zersetzungsspannung]].',
        zh: '直到大约 1.3 V，几乎没有电流。超过这个电压后，电流才急剧增大，产物也开始生成。这个最低电压叫做[[zersetzungsspannung]]。',
        en: 'Up to about 1.3 V hardly any current flows. Only above that does the current rise steeply and the products form. This minimum voltage is called the [[zersetzungsspannung]].'
      }
    },
    {
      type: 'explain',
      sim: { U: 2, mode: 'supply', q: 0.3, showCurve: true, hideEq: false, locked: ['mode', 'fresh'] },
      text: {
        de: 'Warum gerade 1,3 V? Sobald sich etwas Zink und Iod gebildet haben, bilden die beiden Elektroden selbst eine galvanische Zelle: Zink-Halbzelle (E⁰ = −0,76 V) und Iod-Halbzelle (E⁰ = +0,54 V). Diese Zelle liefert 0,54 V − (−0,76 V) = 1,30 V – und zwar **gegen** das Netzgerät.\n\nDas Netzgerät muss diese Gegenspannung überwinden. Erst wenn seine Spannung größer ist, kann es die Elektronen gegen die „natürliche“ Richtung schieben. (In der Praxis braucht man oft noch etwas mehr, die sogenannte Überspannung.)',
        zh: '为什么恰好是 1.3 V？一旦生成了一点锌和碘，这两个电极本身就组成了一个原电池：锌半电池（E⁰ = −0.76 V）和碘半电池（E⁰ = +0.54 V）。这个电池提供 0.54 V − (−0.76 V) = 1.30 V 的电压——而且方向与电源**相反**。\n\n电源必须克服这个反向电压。只有当电源电压更大时，它才能把电子朝“自然”方向的反方向推动。（实际上往往还需要更高一点的电压，即所谓的超电势。）',
        en: 'Why 1.3 V exactly? As soon as a little zinc and iodine have formed, the two electrodes themselves form a galvanic cell: zinc half-cell (E⁰ = −0.76 V) and iodine half-cell (E⁰ = +0.54 V). This cell delivers 0.54 V − (−0.76 V) = 1.30 V – **against** the power supply.\n\nThe power supply has to overcome this counter-voltage. Only when its voltage is larger can it push the electrons against their “natural” direction. (In practice a little more is often needed, the so-called overpotential.)'
      }
    },
    {
      type: 'task',
      sim: { U: 3, mode: 'supply', q: 0.4, hideEq: false, showCurve: false, locked: ['U', 'fresh'] },
      text: {
        de: 'Prüfe es nach: Ersetze nach der Elektrolyse das Netzgerät durch ein Messgerät.',
        zh: '验证一下：电解之后，用电压表代替电源。',
        en: 'Check it: after the electrolysis, replace the power supply by a voltmeter.'
      },
      goal: s => s.mode === 'volt' && s.q > 0.02,
      done: {
        de: 'Das Messgerät zeigt etwa 1,3 V: Die Zelle mit Zink an der einen und Iod an der anderen Elektrode ist jetzt selbst eine Batterie. Sie würde Strom liefern, bis Zink und Iod wieder zu Zinkiodid reagiert haben.\n\nGenau so funktioniert ein [[akkumulator]]: **Laden** = Elektrolyse (Energie wird gespeichert), **Entladen** = galvanische Zelle (Energie wird wieder abgegeben).',
        zh: '电压表显示大约 1.3 V：一个电极上有锌、另一个电极上有碘的这个电池，现在自己就是一个电池了。它会一直提供电流，直到锌和碘重新反应生成碘化锌。\n\n[[akkumulator]]正是这样工作的：**充电** = 电解（储存能量），**放电** = 原电池（重新释放能量）。',
        en: 'The voltmeter shows about 1.3 V: the cell with zinc on one electrode and iodine on the other is now a battery itself. It would deliver a current until zinc and iodine have reacted back to zinc iodide.\n\nThat is exactly how a [[akkumulator]] works: **charging** = electrolysis (energy is stored), **discharging** = galvanic cell (the energy is released again).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Teilchen wandern bei der Elektrolyse von Zinkiodid-Lösung zum Pluspol?', zh: '电解碘化锌溶液时，哪种粒子移向正极？', en: 'Which particles move to the positive pole in the electrolysis of zinc iodide solution?' },
          options: [{ de: 'I⁻-Ionen', zh: 'I⁻ 离子', en: 'I⁻ ions' }, { de: 'Zn²⁺-Ionen', zh: 'Zn²⁺ 离子', en: 'Zn²⁺ ions' }, { de: 'Elektronen aus der Lösung', zh: '溶液中的电子', en: 'electrons from the solution' }],
          answer: 0,
          explain: { de: 'Negative Ionen werden vom Pluspol angezogen. Dort geben die I⁻-Ionen Elektronen ab und werden zu Iod oxidiert.', zh: '带负电的离子被正极吸引。I⁻ 离子在那里失去电子，被氧化成碘。', en: 'Negative ions are attracted by the positive pole. There the I⁻ ions give up electrons and are oxidised to iodine.' }
        },
        {
          q: { de: 'Welche Elektrode ist bei der Elektrolyse die Kathode?', zh: '电解时哪个电极是阴极？', en: 'Which electrode is the cathode in electrolysis?' },
          options: [{ de: 'die am Pluspol', zh: '接正极的电极', en: 'the one at the positive pole' }, { de: 'die am Minuspol', zh: '接负极的电极', en: 'the one at the negative pole' }, { de: 'die Elektrode, an der Iod entsteht', zh: '生成碘的那个电极', en: 'the electrode where iodine forms' }],
          answer: 1,
          explain: { de: 'Kathode = Ort der Reduktion. Am Minuspol nehmen die Zn²⁺-Ionen Elektronen auf.', zh: '阴极 = 发生还原的地方。在负极上 Zn²⁺ 离子得到电子。', en: 'Cathode = where reduction happens. At the negative pole the Zn²⁺ ions take up electrons.' }
        },
        {
          q: { de: 'Warum fließt bei 0,8 V fast kein Strom durch die Zinkiodid-Lösung?', zh: '为什么在 0.8 V 时几乎没有电流通过碘化锌溶液？', en: 'Why does hardly any current flow through the zinc iodide solution at 0.8 V?' },
          options: [{ de: 'Die Lösung enthält keine Ionen.', zh: '溶液中没有离子。', en: 'The solution contains no ions.' }, { de: 'Die Spannung liegt unter der Zersetzungsspannung von etwa 1,3 V.', zh: '电压低于约 1.3 V 的分解电压。', en: 'The voltage is below the decomposition voltage of about 1.3 V.' }, { de: 'Graphit leitet den Strom nicht.', zh: '石墨不导电。', en: 'Graphite does not conduct electricity.' }],
          answer: 1,
          explain: { de: 'Die entstehende Zink-Iod-Zelle hält mit 1,3 V dagegen. Darunter kann das Netzgerät die Zersetzung nicht erzwingen.', zh: '生成的锌-碘电池以 1.3 V 的电压与之抗衡。低于这个电压，电源无法迫使分解发生。', en: 'The zinc–iodine cell that forms pushes back with 1.3 V. Below that the power supply cannot force the decomposition.' }
        },
        {
          q: { de: 'Was geschieht beim Laden eines Akkus?', zh: '给蓄电池充电时发生了什么？', en: 'What happens when a rechargeable battery is charged?' },
          options: [{ de: 'eine Elektrolyse', zh: '电解', en: 'an electrolysis' }, { de: 'eine Neutralisation', zh: '中和反应', en: 'a neutralisation' }, { de: 'eine Verbrennung', zh: '燃烧', en: 'a combustion' }],
          answer: 0,
          explain: { de: 'Beim Laden erzwingt das Ladegerät die Rückreaktion – eine Elektrolyse. Beim Entladen läuft die Reaktion freiwillig als galvanische Zelle.', zh: '充电时，充电器迫使逆反应发生——这是电解。放电时，反应作为原电池自发进行。', en: 'When charging, the charger forces the reverse reaction – an electrolysis. When discharging, the reaction runs by itself as a galvanic cell.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { U: 3, mode: 'supply', q: 0.6, showCurve: true, hideEq: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Bei der [[elektrolyse]] erzwingt eine äußere Spannung eine Redoxreaktion.</li><li>[[kathode]] = Minuspol: Reduktion (Zn²⁺ + 2 e⁻ → Zn). [[anode]] = Pluspol: Oxidation (2 I⁻ → I₂ + 2 e⁻).</li><li>Strom fließt erst oberhalb der [[zersetzungsspannung]] – sie entspricht der Spannung der galvanischen Zelle aus den Produkten (Zink/Iod: 1,3 V).</li><li>Ein [[akkumulator]] wird durch Elektrolyse geladen und gibt die Energie als galvanische Zelle wieder ab.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[elektrolyse]]时，外加电压迫使氧化还原反应发生。</li><li>[[kathode]] = 负极：还原（Zn²⁺ + 2 e⁻ → Zn）。[[anode]] = 正极：氧化（2 I⁻ → I₂ + 2 e⁻）。</li><li>只有超过[[zersetzungsspannung]]才有电流——它等于由产物组成的原电池的电压（锌/碘：1.3 V）。</li><li>[[akkumulator]]通过电解充电，再作为原电池释放能量。</li></ul>',
        en: '**Summary**\n\n<ul><li>In [[elektrolyse]] an external voltage forces a redox reaction.</li><li>[[kathode]] = negative pole: reduction (Zn²⁺ + 2 e⁻ → Zn). [[anode]] = positive pole: oxidation (2 I⁻ → I₂ + 2 e⁻).</li><li>Current flows only above the [[zersetzungsspannung]] – it equals the voltage of the galvanic cell made of the products (zinc/iodine: 1.3 V).</li><li>A [[akkumulator]] is charged by electrolysis and gives the energy back as a galvanic cell.</li></ul>'
      }
    }
  ]
});
