/* Z-D03 · Standardpotentiale und die Wasserstoffelektrode / 标准电极电势与氢电极 / Standard potentials and the hydrogen electrode */
Lab.lesson({
  id: 'Z-D03',
  requires: [{ src: 'sims/echem3d.js', module: true }],
  sim: () => Sims.echem3d({ mode: 'she', metal: 'Fe' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'she', metal: 'Zn', hideE: true, reset: true, locked: ['metal'] },
      text: {
        de: 'Mit einem Voltmeter kann man nur **Spannungen zwischen zwei Halbzellen** messen, nie das Potential einer einzelnen Halbzelle. Deshalb hat man eine Bezugs-Halbzelle festgelegt: die **Standard-Wasserstoffelektrode**.\n\nEin platiniertes Platinblech taucht in Säure mit c(H⁺) = 1 mol/L und wird von Wasserstoffgas (1013 hPa) umspült. Ihr Potential wird willkürlich auf **0 V** gesetzt. Alle anderen Halbzellen misst man gegen sie, bei 25 °C und c = 1 mol/L. Das ergibt ihr **Standardpotential E⁰**.',
        zh: '用电压表只能测量**两个半电池之间的电压**，永远测不出单个半电池的电势。所以人们规定了一个参比半电池：**标准氢电极**。\n\n一块镀铂黑的铂片浸在 c(H⁺) = 1 mol/L 的酸中，周围通入氢气（1013 hPa）。它的电势被人为规定为 **0 V**。其他所有半电池都在 25 °C、c = 1 mol/L 的条件下与它比较测量，得到的就是它们的**标准电极电势 E⁰**。',
        en: 'A voltmeter can only measure **voltages between two half-cells**, never the potential of a single half-cell. That is why a reference half-cell was agreed on: the **standard hydrogen electrode**.\n\nA platinised platinum plate dips into acid with c(H⁺) = 1 mol/L, with hydrogen gas (1013 hPa) bubbling round it. Its potential is set to **0 V** by definition. All other half-cells are measured against it, at 25 °C and c = 1 mol/L. This gives their **standard potential E⁰**.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'she', metal: 'Fe', locked: [] },
      text: {
        de: 'Miss die Halbzellen Zink und Kupfer gegen die Wasserstoffelektrode. Achte auf die Pole.',
        zh: '测量锌和铜半电池相对于氢电极的电压。注意正负极。',
        en: 'Measure the zinc and copper half-cells against the hydrogen electrode. Watch the poles.'
      },
      goal: s => s.seen.includes('E:Zn') && s.seen.includes('E:Cu'),
      done: {
        de: 'Zink ist gegenüber der Wasserstoffelektrode der Minuspol: Zink gibt leichter Elektronen ab als Wasserstoff. Sein Standardpotential ist negativ, E⁰(Zn/Zn²⁺) = −0,76 V. Kupfer ist der Pluspol: E⁰(Cu/Cu²⁺) = +0,34 V.\n\nDie Spannung des Daniell-Elements ist die Differenz: 0,34 V − (−0,76 V) = 1,10 V.',
        zh: '相对于氢电极，锌是负极：锌比氢更容易失去电子。它的标准电极电势为负值，E⁰(Zn/Zn²⁺) = −0.76 V。铜是正极：E⁰(Cu/Cu²⁺) = +0.34 V。\n\n丹尼尔电池的电压就是二者之差：0.34 V − (−0.76 V) = 1.10 V。',
        en: 'Against the hydrogen electrode zinc is the negative pole: zinc gives up electrons more easily than hydrogen. Its standard potential is negative, E⁰(Zn/Zn²⁺) = −0.76 V. Copper is the positive pole: E⁰(Cu/Cu²⁺) = +0.34 V.\n\nThe voltage of the Daniell cell is the difference: 0.34 V − (−0.76 V) = 1.10 V.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'she', metal: 'Ag', hideE: true, locked: ['metal'] },
      text: {
        de: 'Silber ist ein edleres Metall als Kupfer. Was misst man, wenn man die Silber-Halbzelle gegen die Wasserstoffelektrode schaltet?',
        zh: '银是比铜更不活泼的金属。把银半电池与氢电极连接，会测得什么？',
        en: 'Silver is a nobler metal than copper. What is measured when the silver half-cell is connected against the hydrogen electrode?'
      },
      options: [
        { de: 'mehr als 0,34 V, Silber ist der Pluspol', zh: '大于 0.34 V，银是正极', en: 'more than 0.34 V, silver is the positive pole' },
        { de: 'weniger als 0,34 V, Silber ist der Minuspol', zh: '小于 0.34 V，银是负极', en: 'less than 0.34 V, silver is the negative pole' },
        { de: '0 V, weil Silber nicht reagiert', zh: '0 V，因为银不反应', en: '0 V, because silver does not react' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'she', metal: 'Ag', locked: [] },
      text: {
        de: 'Miss auch Silber, Magnesium und Blei und vervollständige die Redoxreihe.',
        zh: '再测量银、镁和铅，补全电极电势序。',
        en: 'Measure silver, magnesium and lead as well, and complete the redox series.'
      },
      goal: s => ['Ag', 'Mg', 'Pb'].every(m => s.seen.includes('E:' + m)),
      done: {
        de: 'Ordnet man die Halbzellen nach E⁰, erhält man die **elektrochemische Spannungsreihe**:\n\n• Je negativer E⁰, desto leichter gibt das Metall Elektronen ab – desto **unedler** ist es und desto stärker wirkt es als Reduktionsmittel.\n• Metalle mit negativem E⁰ (Mg, Zn, Fe) lösen sich in Salzsäure unter Wasserstoffentwicklung; Blei reagiert nur sehr langsam, Kupfer und Silber gar nicht.',
        zh: '把半电池按 E⁰ 排序，就得到**电化学序**（电极电势序）：\n\n• E⁰ 越负，金属越容易失去电子——越**活泼**，作为还原剂越强。\n• E⁰ 为负的金属（Mg、Zn、Fe）溶于盐酸并放出氢气；铅反应非常缓慢，铜和银则完全不反应。',
        en: 'Ordering the half-cells by E⁰ gives the **electrochemical series**:\n\n• The more negative E⁰, the more easily the metal gives up electrons – the **less noble** it is and the stronger it acts as a reducing agent.\n• Metals with a negative E⁰ (Mg, Zn, Fe) dissolve in hydrochloric acid, giving off hydrogen; lead reacts only very slowly, copper and silver not at all.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'she', metal: 'Mg', locked: [] },
      text: {
        de: 'Mit der Tabelle kann man die Spannung jeder galvanischen Zelle vorhersagen, ohne sie zu bauen:\n\n<span class="formula">U = E⁰(Pluspol) − E⁰(Minuspol)</span>\n\nBeispiel Zink/Silber: U = 0,80 V − (−0,76 V) = 1,56 V. Der Minuspol ist immer die Halbzelle mit dem kleineren Potential – dort findet die Oxidation statt (Anode).',
        zh: '有了这张表，不用组装就能预测任何原电池的电压：\n\n<span class="formula">U = E⁰(正极) − E⁰(负极)</span>\n\n例如锌/银：U = 0.80 V − (−0.76 V) = 1.56 V。负极总是电势较低的半电池——在那里发生氧化反应（阳极）。',
        en: 'With the table you can predict the voltage of any galvanic cell without building it:\n\n<span class="formula">U = E⁰(positive pole) − E⁰(negative pole)</span>\n\nExample zinc/silver: U = 0.80 V − (−0.76 V) = 1.56 V. The negative pole is always the half-cell with the lower potential – oxidation happens there (anode).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Spannung hat eine Zelle aus einer Magnesium- und einer Kupfer-Halbzelle (Standardbedingungen)?', zh: '由镁半电池和铜半电池组成的电池（标准条件）电压是多少？', en: 'What voltage does a cell made of a magnesium and a copper half-cell have (standard conditions)?' },
          options: [{ de: '2,71 V', zh: '2.71 V', en: '2.71 V' }, { de: '2,03 V', zh: '2.03 V', en: '2.03 V' }, { de: '0,34 V', zh: '0.34 V', en: '0.34 V' }],
          answer: 0,
          explain: { de: 'U = 0,34 V − (−2,37 V) = 2,71 V.', zh: 'U = 0.34 V − (−2.37 V) = 2.71 V。', en: 'U = 0.34 V − (−2.37 V) = 2.71 V.' }
        },
        {
          q: { de: 'Welches Metall scheidet aus einer Kupfersulfat-Lösung Kupfer ab?', zh: '哪种金属能从硫酸铜溶液中置换出铜？', en: 'Which metal deposits copper from a copper sulfate solution?' },
          options: [{ de: 'Zink', zh: '锌', en: 'zinc' }, { de: 'Silber', zh: '银', en: 'silver' }, { de: 'keines der beiden', zh: '两者都不能', en: 'neither' }],
          answer: 0,
          explain: { de: 'Zink hat das kleinere Potential (−0,76 V < +0,34 V): Es gibt seine Elektronen an die Cu²⁺-Ionen ab. Silber ist edler als Kupfer und reagiert nicht.', zh: '锌的电势更低（−0.76 V < +0.34 V）：它把电子交给 Cu²⁺ 离子。银比铜更不活泼，不反应。', en: 'Zinc has the lower potential (−0.76 V < +0.34 V): it gives its electrons to the Cu²⁺ ions. Silver is nobler than copper and does not react.' }
        },
        {
          q: { de: 'Warum braucht man eine Bezugselektrode?', zh: '为什么需要参比电极？', en: 'Why is a reference electrode needed?' },
          options: [{ de: 'Man kann nur Spannungen zwischen zwei Halbzellen messen.', zh: '只能测量两个半电池之间的电压。', en: 'Only voltages between two half-cells can be measured.' }, { de: 'Ohne sie fließt kein Strom durch die Salzbrücke.', zh: '没有它，盐桥中就没有电流。', en: 'Without it no current flows through the salt bridge.' }, { de: 'Wasserstoff macht die Messung genauer.', zh: '氢气使测量更精确。', en: 'Hydrogen makes the measurement more accurate.' }],
          answer: 0,
          explain: { de: 'Ein einzelnes Elektrodenpotential ist nicht messbar. Darum vergleicht man alle mit derselben Bezugselektrode, deren Potential als 0 V festgelegt ist.', zh: '单个电极的电势无法测量。所以所有电极都与同一个参比电极比较，它的电势被规定为 0 V。', en: 'A single electrode potential cannot be measured. So all are compared with the same reference electrode, whose potential is set as 0 V.' }
        }
      ]
    }
  ]
});
