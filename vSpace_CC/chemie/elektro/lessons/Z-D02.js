/* Z-D02 · Die Brennstoffzelle / 燃料电池 / The fuel cell */
Lab.lesson({
  id: 'Z-D02',
  requires: [{ src: 'sims/fuel3d.js', module: true }],
  sim: () => Sims.fuel3d({ el: 'acid' }),
  steps: [
    {
      type: 'explain',
      sim: { el: 'acid', h2: false, o2: false, reset: true, locked: ['el', 'h2', 'o2'] },
      text: {
        de: 'Wasserstoff verbrennt mit Sauerstoff explosionsartig zu Wasser: 2 H₂ + O₂ → 2 H₂O. Dabei wird die Energie als Wärme frei.\n\nIn einer [[brennstoffzelle]] läuft dieselbe Reaktion ab – aber die beiden Gase berühren sich nie. Die Oxidation des Wasserstoffs und die Reduktion des Sauerstoffs finden an zwei getrennten Elektroden statt. Die Elektronen müssen den Umweg über einen äußeren Draht nehmen: Es fließt Strom („kalte Verbrennung“).\n\nDie Elektroden sind porös und mit Platin als [[katalysator]] beschichtet; dazwischen liegt eine Membran, die nur H⁺-Ionen durchlässt.',
        zh: '氢气与氧气燃烧时会发生爆炸，生成水：2 H₂ + O₂ → 2 H₂O。能量以热的形式释放出来。\n\n[[brennstoffzelle]]中发生的是同一个反应——但两种气体从不直接接触。氢气的氧化和氧气的还原分别在两个电极上进行。电子必须绕道外电路的导线：于是产生了电流（“冷燃烧”）。\n\n电极是多孔的，表面涂有铂作为[[katalysator]]；两个电极之间是一层只允许 H⁺ 离子通过的膜。',
        en: 'Hydrogen burns explosively with oxygen to water: 2 H₂ + O₂ → 2 H₂O. The energy is released as heat.\n\nIn a [[brennstoffzelle]] the same reaction takes place – but the two gases never touch. The oxidation of the hydrogen and the reduction of the oxygen take place at two separate electrodes. The electrons have to take a detour through an outer wire: a current flows (“cold combustion”).\n\nThe electrodes are porous and coated with platinum as a [[katalysator]]; between them lies a membrane that lets only H⁺ ions through.'
      }
    },
    {
      type: 'task',
      sim: { el: 'acid', h2: false, o2: false, locked: ['el'] },
      text: {
        de: 'Öffne beide Gasventile und beobachte Elektronen, Ionen und den Motor.',
        zh: '打开两个气阀，观察电子、离子和电动机。',
        en: 'Open both gas valves and watch the electrons, the ions and the motor.'
      },
      goal: s => s.seen.includes('run:acid'),
      done: {
        de: 'An der [[anode]] (Minuspol) wird Wasserstoff oxidiert: H₂ → 2 H⁺ + 2 e⁻.\nDie Elektronen fließen durch den Motor zur [[kathode]] (Pluspol), die H⁺-Ionen durch die Membran.\nAn der Kathode wird Sauerstoff reduziert: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O.\n\nDas einzige Produkt ist Wasser. Die theoretische Spannung beträgt 1,23 V; unter Last liefert eine Zelle etwa 0,6–0,9 V. Für höhere Spannungen schaltet man viele Zellen hintereinander („Stack“).',
        zh: '在[[anode]]（负极）上氢气被氧化：H₂ → 2 H⁺ + 2 e⁻。\n电子经过电动机流向[[kathode]]（正极），H⁺ 离子则穿过膜。\n在正极上氧气被还原：O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O。\n\n唯一的产物是水。理论电压为 1.23 V；带负载时一个电池大约提供 0.6–0.9 V。要得到更高的电压，就把许多电池串联起来（“电堆”）。',
        en: 'At the [[anode]] (negative pole) hydrogen is oxidised: H₂ → 2 H⁺ + 2 e⁻.\nThe electrons flow through the motor to the [[kathode]] (positive pole), the H⁺ ions through the membrane.\nAt the cathode oxygen is reduced: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O.\n\nThe only product is water. The theoretical voltage is 1.23 V; under load one cell delivers about 0.6–0.9 V. For higher voltages many cells are connected in series (a “stack”).'
      }
    },
    {
      type: 'predict',
      sim: { el: 'acid', h2: true, o2: true, locked: ['el', 'h2', 'o2'] },
      text: {
        de: 'Jetzt wird das Sauerstoffventil geschlossen, Wasserstoff strömt weiter zu. Läuft der Motor weiter?',
        zh: '现在关闭氧气阀门，氢气继续通入。电动机还会继续转吗？',
        en: 'Now the oxygen valve is closed while hydrogen keeps flowing in. Does the motor keep running?'
      },
      options: [
        { de: 'Ja – der Wasserstoff gibt an der Anode weiter Elektronen ab.', zh: '会——氢气在负极上继续给出电子。', en: 'Yes – the hydrogen keeps giving electrons to the anode.' },
        { de: 'Nein – an der Kathode kann niemand die Elektronen aufnehmen, der Stromkreis kommt zum Erliegen.', zh: '不会——正极上没有物质能接受电子，电流停止。', en: 'No – nothing at the cathode can take up the electrons, the current stops.' },
        { de: 'Ja, aber nur noch halb so schnell.', zh: '会，但转速只有原来的一半。', en: 'Yes, but only half as fast.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { el: 'acid', h2: true, o2: true, locked: ['el', 'h2'] },
      text: {
        de: 'Prüfe es: Schließe das Sauerstoffventil.',
        zh: '验证一下：关闭氧气阀门。',
        en: 'Check it: close the oxygen valve.'
      },
      goal: s => s.h2 && !s.o2,
      done: {
        de: 'Ohne Sauerstoff bleibt der Motor stehen. Oxidation und Reduktion gehören immer zusammen: Elektronen werden nur abgegeben, wenn sie auch aufgenommen werden können. Anders als eine Batterie ist eine Brennstoffzelle nie „leer“ – sie liefert Strom, **solange** man beide Gase zuführt.',
        zh: '没有氧气，电动机就停了。氧化和还原总是同时发生：只有电子能被接受时，才会有电子被给出。与普通电池不同，燃料电池永远不会“用完”——**只要**不断通入两种气体，它就能一直供电。',
        en: 'Without oxygen the motor stops. Oxidation and reduction always go together: electrons are only given away if they can also be taken up. Unlike a battery, a fuel cell is never “empty” – it delivers current **as long as** both gases are supplied.'
      }
    },
    {
      type: 'predict',
      sim: { el: 'acid', h2: true, o2: true, locked: ['el', 'h2', 'o2'] },
      text: {
        de: 'In der **alkalischen** Brennstoffzelle (Elektrolyt: Kalilauge) wandern OH⁻-Ionen von der Kathode zur Anode. An welcher Elektrode entsteht dort insgesamt das Wasser?',
        zh: '在**碱性**燃料电池（电解质：氢氧化钾溶液）中，OH⁻ 离子从正极迁移到负极。在那里，水最终是在哪个电极上生成的？',
        en: 'In the **alkaline** fuel cell (electrolyte: potassium hydroxide solution) OH⁻ ions move from the cathode to the anode. At which electrode is the water formed overall there?'
      },
      options: [
        { de: 'an der Anode, auf der Wasserstoffseite', zh: '在负极，即氢气一侧', en: 'at the anode, on the hydrogen side' },
        { de: 'an der Kathode, auf der Sauerstoffseite', zh: '在正极，即氧气一侧', en: 'at the cathode, on the oxygen side' },
        { de: 'Es entsteht kein Wasser.', zh: '不生成水。', en: 'No water forms.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { el: 'acid', h2: true, o2: true, locked: ['h2', 'o2'] },
      text: {
        de: 'Schalte auf Kalilauge um und vergleiche die Elektrodenreaktionen.',
        zh: '切换到氢氧化钾溶液，比较电极反应。',
        en: 'Switch to potassium hydroxide and compare the electrode reactions.'
      },
      goal: s => s.seen.includes('run:alk'),
      done: {
        de: 'Anode: H₂ + 2 OH⁻ → 2 H₂O + 2 e⁻\nKathode: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻\n\nDie OH⁻-Ionen bringen den Sauerstoff zur Wasserstoffseite – dort entsteht das Wasser. Die Gesamtreaktion bleibt gleich: 2 H₂ + O₂ → 2 H₂O. Alkalische Brennstoffzellen versorgten die Apollo-Raumschiffe mit Strom und Trinkwasser.',
        zh: '负极：H₂ + 2 OH⁻ → 2 H₂O + 2 e⁻\n正极：O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻\n\nOH⁻ 离子把氧带到氢气一侧——水就在那里生成。总反应不变：2 H₂ + O₂ → 2 H₂O。碱性燃料电池曾为阿波罗飞船提供电力和饮用水。',
        en: 'Anode: H₂ + 2 OH⁻ → 2 H₂O + 2 e⁻\nCathode: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻\n\nThe OH⁻ ions carry the oxygen to the hydrogen side – that is where the water forms. The overall reaction stays the same: 2 H₂ + O₂ → 2 H₂O. Alkaline fuel cells supplied the Apollo spacecraft with electricity and drinking water.'
      }
    },
    {
      type: 'explain',
      sim: { el: 'acid', h2: true, o2: true, locked: [] },
      text: {
        de: '**Batterie, Akku, Brennstoffzelle**\n\n<ul><li>**Batterie:** Die Reaktionspartner sind eingebaut; sind sie verbraucht, ist sie leer.</li><li>**[[akkumulator]]:** Durch Laden (Elektrolyse) wird die Reaktion umgekehrt.</li><li>**Brennstoffzelle:** Die Reaktionspartner werden von außen zugeführt.</li></ul>Eine Brennstoffzelle ist die Umkehrung der [[elektrolyse]] von Wasser. Wird der Wasserstoff mit Strom aus Wind oder Sonne erzeugt („grüner Wasserstoff“), entsteht beim Fahren mit einem Brennstoffzellenauto kein CO₂. Allerdings geht bei Elektrolyse, Transport und Brennstoffzelle zusammen mehr als die Hälfte der Energie verloren.',
        zh: '**电池、蓄电池、燃料电池**\n\n<ul><li>**一次电池：**反应物装在电池内部；用完了，电池就没电了。</li><li>**[[akkumulator]]：**通过充电（电解）可以使反应逆向进行。</li><li>**燃料电池：**反应物从外部不断供给。</li></ul>燃料电池是水的[[elektrolyse]]的逆过程。如果氢气是用风能或太阳能发的电制取的（“绿氢”），燃料电池汽车行驶时就不产生 CO₂。不过，电解、运输和燃料电池加起来会损失一半以上的能量。',
        en: '**Battery, rechargeable battery, fuel cell**\n\n<ul><li>**Battery:** the reactants are built in; once they are used up, it is flat.</li><li>**[[akkumulator]]:** charging (electrolysis) reverses the reaction.</li><li>**Fuel cell:** the reactants are supplied from outside.</li></ul>A fuel cell is the reverse of the [[elektrolyse]] of water. If the hydrogen is made with electricity from wind or sun (“green hydrogen”), a fuel cell car emits no CO₂ while driving. However, electrolysis, transport and fuel cell together lose more than half of the energy.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'An welcher Elektrode der Brennstoffzelle wird Wasserstoff zugeführt?', zh: '燃料电池中氢气通入哪个电极？', en: 'At which electrode of the fuel cell is hydrogen supplied?' },
          options: [{ de: 'an der Anode, dem Minuspol', zh: '负极（阳极）', en: 'at the anode, the negative pole' }, { de: 'an der Kathode, dem Pluspol', zh: '正极（阴极）', en: 'at the cathode, the positive pole' }, { de: 'an beiden Elektroden', zh: '两个电极都通入', en: 'at both electrodes' }],
          answer: 0,
          explain: { de: 'Wasserstoff gibt Elektronen ab (Oxidation). Die Elektrode, an der oxidiert wird, ist die Anode – in einer galvanischen Zelle der Minuspol.', zh: '氢气给出电子（氧化）。发生氧化的电极是阳极——在原电池中就是负极。', en: 'Hydrogen gives away electrons (oxidation). The electrode where oxidation happens is the anode – in a galvanic cell the negative pole.' }
        },
        {
          q: { de: 'Welche Teilchen wandern in der sauren Brennstoffzelle durch die Membran?', zh: '在酸性燃料电池中，什么粒子穿过膜？', en: 'Which particles move through the membrane in the acidic fuel cell?' },
          options: [{ de: 'Elektronen', zh: '电子', en: 'electrons' }, { de: 'H⁺-Ionen', zh: 'H⁺ 离子', en: 'H⁺ ions' }, { de: 'Sauerstoffmoleküle', zh: '氧分子', en: 'oxygen molecules' }],
          answer: 1,
          explain: { de: 'Die Membran leitet nur Ionen (H⁺). Die Elektronen müssen durch den äußeren Draht – sonst gäbe es keinen nutzbaren Strom.', zh: '膜只能传导离子（H⁺）。电子必须经过外部导线——否则就得不到可利用的电流。', en: 'The membrane conducts only ions (H⁺). The electrons have to go through the outer wire – otherwise there would be no useful current.' }
        },
        {
          q: { de: 'Was unterscheidet eine Brennstoffzelle von einer Batterie?', zh: '燃料电池和一次电池有什么不同？', en: 'What distinguishes a fuel cell from a battery?' },
          options: [{ de: 'Sie braucht keinen Elektrolyten.', zh: '它不需要电解质。', en: 'It needs no electrolyte.' }, { de: 'In ihr laufen keine Redoxreaktionen ab.', zh: '它里面不发生氧化还原反应。', en: 'No redox reactions take place in it.' }, { de: 'Die Reaktionspartner werden laufend von außen zugeführt.', zh: '反应物不断从外部供给。', en: 'The reactants are supplied continuously from outside.' }],
          answer: 2,
          explain: { de: 'Beide sind galvanische Zellen mit Elektrolyt und Redoxreaktion; nur bei der Brennstoffzelle kommen die Stoffe von außen nach.', zh: '两者都是有电解质、发生氧化还原反应的原电池；只是燃料电池的反应物从外部不断补充。', en: 'Both are galvanic cells with an electrolyte and a redox reaction; only in the fuel cell are the substances replenished from outside.' }
        },
        {
          q: { de: 'Welches Produkt entsteht in der Wasserstoff-Sauerstoff-Brennstoffzelle?', zh: '氢氧燃料电池中生成什么产物？', en: 'What product forms in the hydrogen–oxygen fuel cell?' },
          options: [{ de: 'Kohlenstoffdioxid und Wasser', zh: '二氧化碳和水', en: 'carbon dioxide and water' }, { de: 'nur Wasser', zh: '只有水', en: 'only water' }, { de: 'Wasserstoffperoxid', zh: '过氧化氢', en: 'hydrogen peroxide' }],
          answer: 1,
          explain: { de: '2 H₂ + O₂ → 2 H₂O. Kohlenstoff ist an der Reaktion gar nicht beteiligt.', zh: '2 H₂ + O₂ → 2 H₂O。反应中根本没有碳参与。', en: '2 H₂ + O₂ → 2 H₂O. Carbon does not take part in the reaction at all.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { el: 'alk', h2: true, o2: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>In der [[brennstoffzelle]] reagieren Wasserstoff und Sauerstoff an getrennten Elektroden zu Wasser; die Elektronen fließen durch den äußeren Stromkreis.</li><li>[[anode]] (−): Oxidation von H₂. [[kathode]] (+): Reduktion von O₂.</li><li>Sauer: H⁺ wandern, Wasser entsteht an der Kathode. Alkalisch: OH⁻ wandern, Wasser entsteht an der Anode.</li><li>Theoretische Spannung 1,23 V; Strom fließt nur, solange beide Gase zugeführt werden.</li></ul>',
        zh: '**小结**\n\n<ul><li>在[[brennstoffzelle]]中，氢气和氧气在分开的两个电极上反应生成水；电子流经外电路。</li><li>[[anode]]（−）：H₂ 被氧化。[[kathode]]（+）：O₂ 被还原。</li><li>酸性：H⁺ 迁移，水在正极生成。碱性：OH⁻ 迁移，水在负极生成。</li><li>理论电压 1.23 V；只有不断通入两种气体时才有电流。</li></ul>',
        en: '**Summary**\n\n<ul><li>In the [[brennstoffzelle]] hydrogen and oxygen react to water at separate electrodes; the electrons flow through the outer circuit.</li><li>[[anode]] (−): oxidation of H₂. [[kathode]] (+): reduction of O₂.</li><li>Acidic: H⁺ move, water forms at the cathode. Alkaline: OH⁻ move, water forms at the anode.</li><li>Theoretical voltage 1.23 V; current flows only as long as both gases are supplied.</li></ul>'
      }
    }
  ]
});
