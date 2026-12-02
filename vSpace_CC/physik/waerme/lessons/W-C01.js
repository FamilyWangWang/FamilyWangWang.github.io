/* W-C01 · Wärme und spezifische Wärmekapazität / 热量与比热容 / Heat and specific heat capacity */
Lab.lesson({
  id: 'W-C01',
  requires: ['sims/heater.js', { src: 'sims/heater3d.js', module: true }],
  sim: () => Sims.heater3d({ sub: 'water', m: 200, speed: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { sub: 'water', m: 200, speed: 10, reset: true, records: [], cols: ['sub', 'm', 'E', 'dT', 'c'], locked: ['sub', 'm', 'on', 'record', 'reset'] },
      text: {
        de: 'Wenn man Wasser erwärmt, führt man ihm Energie zu. Die Energie, die wegen eines Temperaturunterschieds von einem Körper auf einen anderen übergeht, heißt [[waerme]] Q.\n\nHier steckt ein [[tauchsieder]] mit 200 W in 200 g Wasser. Ein Energiemessgerät zählt die elektrische Energie E, die er umsetzt; ein Thermometer misst die [[temperatur]]. Weil der Becher gut isoliert ist und umgerührt wird, nehmen wir an: Die ganze Energie landet im Wasser, also **Q = E**.\n\nTemperaturunterschiede gibt man in [[kelvin]] an: von 20 °C auf 30 °C sind ΔT = 10 K.',
        zh: '给水加热，就是向水传递能量。由于温度差而从一个物体传递到另一个物体的能量叫做[[waerme]] Q。\n\n这里一个 200 W 的[[tauchsieder]]放在 200 g 水中。电能表记录电热器消耗的电能 E；温度计测量[[temperatur]]。因为杯子隔热良好，而且一直在搅拌，我们假设：全部能量都进入了水中，即 **Q = E**。\n\n温度差用[[kelvin]]表示：从 20 °C 升到 30 °C 就是 ΔT = 10 K。',
        en: 'Heating water means giving it energy. The energy that passes from one body to another because of a temperature difference is called [[waerme]] Q.\n\nHere a 200 W [[tauchsieder]] sits in 200 g of water. An energy meter counts the electrical energy E it converts; a thermometer measures the [[temperatur]]. Because the beaker is well insulated and stirred, we assume all the energy ends up in the water, so **Q = E**.\n\nTemperature differences are given in [[kelvin]]: from 20 °C to 30 °C is ΔT = 10 K.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['sub', 'm'] },
      text: {
        de: 'Schalte den Tauchsieder ein (Knopf unten oder Klick auf das Energiemessgerät) und erwärme die **200 g Wasser** um mindestens **20 K**, also auf etwa 40 °C. Schalte ab und trage die Messwerte ein.',
        zh: '接通电热器（点击下面的按钮或 3D 画面中的电能表），把 **200 g 水**加热至少 **20 K**，也就是到大约 40 °C。断开电热器并记录数据。',
        en: 'Switch the heater on (button below or click the energy meter) and heat the **200 g of water** by at least **20 K**, i.e. to about 40 °C. Switch off and record the values.'
      },
      goal: s => s.records.some(r => r.sub === 'water' && r.m === 200 && r.dT >= 19.5),
      done: {
        de: 'Für ΔT = 20 K braucht man etwa **16,8 kJ** – das sind 0,84 kJ für jedes Kelvin. Das T–t-Diagramm ist eine Gerade: In gleichen Zeiten (gleiche Energie) steigt die Temperatur um gleich viel, **Q ~ ΔT**.',
        zh: 'ΔT = 20 K 大约需要 **16.8 kJ**——每升高 1 K 需要 0.84 kJ。T–t 图像是一条直线：在相同时间内（能量相同）温度升高得一样多，**Q ∝ ΔT**。',
        en: 'For ΔT = 20 K you need about **16.8 kJ** – that is 0.84 kJ for each kelvin. The T–t graph is a straight line: in equal times (equal energy) the temperature rises by the same amount, **Q ∝ ΔT**.'
      }
    },
    {
      type: 'predict',
      sim: { sub: 'water', m: 100, locked: ['sub', 'm', 'on', 'record', 'reset'] },
      text: {
        de: 'Jetzt sind nur **100 g** Wasser im Becher. Wie viel Energie braucht man, um sie ebenfalls um 20 K zu erwärmen?',
        zh: '现在杯中只有 **100 g** 水。把它也加热 20 K 需要多少能量？',
        en: 'Now there are only **100 g** of water in the beaker. How much energy does it take to heat them by 20 K as well?'
      },
      options: [
        { de: 'Etwa halb so viel: 8,4 kJ', zh: '大约一半：8.4 kJ', en: 'About half: 8.4 kJ' },
        { de: 'Gleich viel: 16,8 kJ', zh: '一样多：16.8 kJ', en: 'The same: 16.8 kJ' },
        { de: 'Doppelt so viel: 33,5 kJ', zh: '两倍：33.5 kJ', en: 'Twice as much: 33.5 kJ' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['sub', 'm'] },
      text: {
        de: 'Erwärme die **100 g** Wasser um mindestens 20 K und trage die Werte ein.',
        zh: '把 **100 g** 水加热至少 20 K，并记录数据。',
        en: 'Heat the **100 g** of water by at least 20 K and record the values.'
      },
      goal: s => s.records.some(r => r.sub === 'water' && r.m === 100 && r.dT >= 19.5),
      done: {
        de: 'Nur noch etwa **8,4 kJ** – halb so viel Wasser braucht halb so viel Wärme: **Q ~ m**. Die letzte Zeile der Tabelle ist trotzdem gleich: Für 1 kg Wasser und 1 K braucht man immer etwa **4,19 kJ**.',
        zh: '只需要大约 **8.4 kJ**——水的质量减半，所需热量也减半：**Q ∝ m**。不过表格的最后一行仍然相同：1 kg 水升高 1 K 总是需要大约 **4.19 kJ**。',
        en: 'Only about **8.4 kJ** – half as much water needs half as much heat: **Q ∝ m**. The last row of the table is still the same, though: 1 kg of water and 1 K always need about **4.19 kJ**.'
      }
    },
    {
      type: 'predict',
      sim: { sub: 'oil', m: 200, locked: ['sub', 'm', 'on', 'record', 'reset'] },
      text: {
        de: 'Statt Wasser sind jetzt **200 g Speiseöl** im Becher. Der Tauchsieder läuft genauso lange wie beim Wasser (also gleiche Energie). Was erwartest du?',
        zh: '现在杯中不是水，而是 **200 g 食用油**。电热器工作的时间和加热水时一样长（即能量相同）。你预计会怎样？',
        en: 'Instead of water there are now **200 g of cooking oil** in the beaker. The heater runs just as long as for the water (so the same energy). What do you expect?'
      },
      options: [
        { de: 'Das Öl wird viel wärmer als das Wasser.', zh: '油比水热得多。', en: 'The oil gets much warmer than the water.' },
        { de: 'Gleiche Masse, gleiche Energie – gleiche Erwärmung.', zh: '质量相同，能量相同——升高的温度也相同。', en: 'Same mass, same energy – same temperature rise.' },
        { de: 'Das Öl wird weniger warm als das Wasser.', zh: '油没有水那么热。', en: 'The oil gets less warm than the water.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['sub', 'm'] },
      text: {
        de: 'Erwärme die **200 g Öl** um mindestens 20 K und trage die Werte ein. Vergleiche die Energie mit der für 200 g Wasser.',
        zh: '把 **200 g 油**加热至少 20 K，并记录数据。与加热 200 g 水所需的能量作比较。',
        en: 'Heat the **200 g of oil** by at least 20 K and record the values. Compare the energy with that for 200 g of water.'
      },
      goal: s => s.records.some(r => r.sub === 'oil' && r.m === 200 && r.dT >= 19.5),
      done: {
        de: 'Für 20 K braucht das Öl nur etwa **8,0 kJ** statt 16,8 kJ. Pro Kilogramm und Kelvin sind es **2,0 kJ** – weniger als die Hälfte von Wasser. Wie viel Wärme ein Stoff für 1 kg und 1 K braucht, ist eine Stoffeigenschaft.',
        zh: '油升高 20 K 只需要大约 **8.0 kJ**，而不是 16.8 kJ。每千克每开尔文只需 **2.0 kJ**——不到水的一半。1 kg 物质升高 1 K 需要多少热量，是物质本身的性质。',
        en: 'For 20 K the oil only needs about **8.0 kJ** instead of 16.8 kJ. Per kilogram and kelvin that is **2.0 kJ** – less than half of water. How much heat a substance needs for 1 kg and 1 K is a property of the substance.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['sub', 'm', 'record'] },
      text: {
        de: 'Zusammengefasst gilt:\n\n<span class="formula">Q = c · m · ΔT</span>\n\nDer Stoffwert c heißt [[waermekapazitaet]]. Einheit: kJ / (kg · K).\n\n<table class="meter-table"><tr><th>Stoff</th><th>c in kJ/(kg·K)</th></tr><tr><td>Wasser</td><td>4,19</td></tr><tr><td>Eis</td><td>2,1</td></tr><tr><td>Speiseöl</td><td>≈ 2,0</td></tr><tr><td>Aluminium</td><td>0,90</td></tr><tr><td>Eisen</td><td>0,45</td></tr><tr><td>Kupfer</td><td>0,38</td></tr></table>\n\nWasser hat eine besonders große Wärmekapazität. Darum erwärmt sich das Meer im Sommer nur langsam und kühlt im Winter langsam ab, und darum eignet sich Wasser gut für Wärmflaschen, Heizungen und Kühler.',
        zh: '总结起来：\n\n<span class="formula">Q = c · m · ΔT</span>\n\n物质的常量 c 叫做[[waermekapazitaet]]。单位：kJ / (kg · K)。\n\n<table class="meter-table"><tr><th>物质</th><th>c，单位 kJ/(kg·K)</th></tr><tr><td>水</td><td>4.19</td></tr><tr><td>冰</td><td>2.1</td></tr><tr><td>食用油</td><td>≈ 2.0</td></tr><tr><td>铝</td><td>0.90</td></tr><tr><td>铁</td><td>0.45</td></tr><tr><td>铜</td><td>0.38</td></tr></table>\n\n水的比热容特别大。所以海水在夏天升温很慢，冬天降温也很慢；所以水很适合用在热水袋、暖气和散热器里。',
        en: 'Put together:\n\n<span class="formula">Q = c · m · ΔT</span>\n\nThe material constant c is called the [[waermekapazitaet]]. Unit: kJ / (kg · K).\n\n<table class="meter-table"><tr><th>Substance</th><th>c in kJ/(kg·K)</th></tr><tr><td>water</td><td>4.19</td></tr><tr><td>ice</td><td>2.1</td></tr><tr><td>cooking oil</td><td>≈ 2.0</td></tr><tr><td>aluminium</td><td>0.90</td></tr><tr><td>iron</td><td>0.45</td></tr><tr><td>copper</td><td>0.38</td></tr></table>\n\nWater has a particularly large heat capacity. That is why the sea warms up slowly in summer and cools down slowly in winter, and why water is good for hot-water bottles, central heating and car radiators.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[waerme]] Q ist Energie, die wegen eines Temperaturunterschieds übertragen wird; Einheit J.</li><li>Q ~ m und Q ~ ΔT: **Q = c · m · ΔT**.</li><li>Die [[waermekapazitaet]] c ist eine Stoffeigenschaft; Wasser: 4,19 kJ/(kg·K), Öl nur etwa 2,0.</li><li>Temperaturunterschiede misst man in [[kelvin]]: 1 K entspricht 1 °C Unterschied.</li></ul>\n\nJetzt ist alles freigegeben – probiere z. B. 300 g Wasser.',
        zh: '**小结**\n\n<ul><li>[[waerme]] Q 是由于温度差而传递的能量；单位 J。</li><li>Q ∝ m，Q ∝ ΔT：**Q = c · m · ΔT**。</li><li>[[waermekapazitaet]] c 是物质的性质；水：4.19 kJ/(kg·K)，油只有大约 2.0。</li><li>温度差用[[kelvin]]表示：1 K 相当于 1 °C 的温差。</li></ul>\n\n现在一切都可以自由调节——例如试试 300 g 水。',
        en: '**Summary**\n\n<ul><li>[[waerme]] Q is energy transferred because of a temperature difference; unit J.</li><li>Q ∝ m and Q ∝ ΔT: **Q = c · m · ΔT**.</li><li>The [[waermekapazitaet]] c is a property of the substance; water: 4.19 kJ/(kg·K), oil only about 2.0.</li><li>Temperature differences are measured in [[kelvin]]: 1 K equals a difference of 1 °C.</li></ul>\n\nEverything is unlocked now – try 300 g of water, for example.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viel Wärme braucht man, um 2 kg Wasser von 20 °C auf 70 °C zu erwärmen?', zh: '把 2 kg 水从 20 °C 加热到 70 °C 需要多少热量？', en: 'How much heat does it take to warm 2 kg of water from 20 °C to 70 °C?' },
          options: [{ de: '419 kJ', zh: '419 kJ', en: '419 kJ' }, { de: '210 kJ', zh: '210 kJ', en: '210 kJ' }, { de: '587 kJ', zh: '587 kJ', en: '587 kJ' }],
          answer: 0,
          explain: { de: 'Q = 4,19 kJ/(kg·K) · 2 kg · 50 K = 419 kJ.', zh: 'Q = 4.19 kJ/(kg·K) × 2 kg × 50 K = 419 kJ。', en: 'Q = 4.19 kJ/(kg·K) × 2 kg × 50 K = 419 kJ.' }
        },
        {
          q: { de: 'Je 1 kg Kupfer und Aluminium bekommen die gleiche Wärme. Welches wird wärmer?', zh: '1 kg 铜和 1 kg 铝吸收相同的热量。哪个温度升得更高？', en: '1 kg of copper and 1 kg of aluminium receive the same heat. Which gets warmer?' },
          options: [{ de: 'Kupfer (kleineres c)', zh: '铜（c 较小）', en: 'Copper (smaller c)' }, { de: 'Aluminium (größeres c)', zh: '铝（c 较大）', en: 'Aluminium (larger c)' }, { de: 'Beide gleich', zh: '一样', en: 'Both the same' }],
          answer: 0,
          explain: { de: 'ΔT = Q / (c · m): Bei gleicher Wärme und Masse wird der Stoff mit der kleineren spezifischen Wärmekapazität wärmer. Kupfer hat c = 385 J/(kg·K), Aluminium etwa 900 J/(kg·K) – Kupfer wird mehr als doppelt so warm.', zh: 'ΔT = Q / (c · m)：热量和质量相同时，比热容较小的物质温度升得更高。铜的 c = 385 J/(kg·K)，铝约 900 J/(kg·K)——铜升温是铝的两倍多。', en: 'ΔT = Q / (c · m): with the same heat and mass, the substance with the smaller specific heat capacity gets warmer. Copper has c = 385 J/(kg·K), aluminium about 900 J/(kg·K) – copper heats up more than twice as much.' }
        },
        {
          q: { de: 'Ein 2000-W-Wasserkocher erwärmt 1 kg Wasser um 80 K (ohne Verluste). Wie lange dauert das ungefähr?', zh: '2000 W 的电水壶把 1 kg 水加热 80 K（不计损失）。大约需要多长时间？', en: 'A 2000 W kettle heats 1 kg of water by 80 K (no losses). Roughly how long does that take?' },
          options: [{ de: 'knapp 3 Minuten', zh: '将近 3 分钟', en: 'just under 3 minutes' }, { de: 'etwa 17 Sekunden', zh: '大约 17 秒', en: 'about 17 seconds' }, { de: 'etwa 30 Minuten', zh: '大约 30 分钟', en: 'about 30 minutes' }],
          answer: 0,
          explain: { de: 'Q = 4,19 · 1 · 80 kJ = 335 kJ; t = Q / P = 335 000 J / 2000 W ≈ 168 s.', zh: 'Q = 4.19 × 1 × 80 kJ = 335 kJ；t = Q / P = 335 000 J / 2000 W ≈ 168 s。', en: 'Q = 4.19 × 1 × 80 kJ = 335 kJ; t = Q / P = 335,000 J / 2000 W ≈ 168 s.' }
        },
        {
          q: { de: 'Warum bleibt es an der Küste im Herbst länger mild als im Landesinneren?', zh: '为什么秋天沿海地区比内陆暖和得更久？', en: 'Why does the coast stay mild for longer in autumn than inland areas?' },
          options: [{ de: 'Das Meerwasser speichert wegen seiner großen Wärmekapazität viel Wärme und kühlt langsam ab.', zh: '海水的比热容大，储存了很多热量，降温很慢。', en: 'Sea water stores a lot of heat because of its large heat capacity and cools slowly.' }, { de: 'Am Meer scheint die Sonne länger.', zh: '海边日照时间更长。', en: 'The sun shines longer by the sea.' }, { de: 'Wasser hat eine kleine Wärmekapazität.', zh: '水的比热容小。', en: 'Water has a small heat capacity.' }],
          answer: 0,
          explain: { de: 'Wasser hat eine sehr große spezifische Wärmekapazität (4,19 kJ/(kg·K)). Das Meer hat im Sommer viel Wärme gespeichert und gibt sie im Herbst nur langsam ab – das Land kühlt viel schneller aus.', zh: '水的比热容很大（4.19 kJ/(kg·K)）。海水在夏天储存了大量热量，秋天只是慢慢地放出——陆地冷却得快得多。', en: 'Water has a very large specific heat capacity (4.19 kJ/(kg·K)). The sea has stored a lot of heat in summer and gives it off only slowly in autumn – the land cools much faster.' }
        }
      ]
    }
  ]
});
