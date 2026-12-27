/* W-D01 · Die Gasgesetze / 气体定律 / The gas laws */
Lab.lesson({
  id: 'W-D01',
  requires: ['sims/particles.js', { src: 'sims/particles3d.js', module: true }],
  sim: () => Sims.particles3d({ mode: 'gas', T: 300, V: 1, hold: 'T' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gas', T: 300, V: 1, hold: 'T', holds: ['T'], records: [], cols: ['V', 'p', 'pV'], locked: ['mode', 'T', 'V', 'hold', 'record'] },
      text: {
        de: 'Der Zustand einer Gasmenge wird durch drei Größen beschrieben: **Druck p, Volumen V und Temperatur T**. Bei Gasen rechnet man mit der [[absolute_temperatur|absoluten Temperatur]] in Kelvin: T = ϑ + 273 K (0 °C = 273 K).\n\nIm Zylinder sind 0,040 mol Stickstoff eingeschlossen. Ein Kolben verändert das Volumen (0,5 L bis 2 L), eine Heizplatte die Temperatur, ein Manometer zeigt den Druck.',
        zh: '一定量气体的状态用三个物理量描述：**压强 p、体积 V 和温度 T**。对于气体，要用开尔文表示的[[absolute_temperatur]]：T = ϑ + 273 K（0 °C = 273 K）。\n\n气缸中封闭着 0.040 mol 氮气。活塞可以改变体积（0.5 L 到 2 L），加热板可以改变温度，压强计显示压强。',
        en: 'The state of an amount of gas is described by three quantities: **pressure p, volume V and temperature T**. For gases one uses the [[absolute_temperatur]] in kelvin: T = ϑ + 273 K (0 °C = 273 K).\n\nThe cylinder holds 0.040 mol of nitrogen. A piston changes the volume (0.5 L to 2 L), a hot plate the temperature, and a gauge shows the pressure.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'T', 'hold'] },
      text: {
        de: '**Temperatur konstant (300 K):** Stelle mit dem Kolben **0,5 L, 1 L, 1,5 L und 2 L** ein und trage jeweils den Druck ein.',
        zh: '**温度不变（300 K）：**用活塞依次调到 **0.5 L、1 L、1.5 L 和 2 L**，每次记录压强。',
        en: '**Temperature constant (300 K):** set **0.5 L, 1 L, 1.5 L and 2 L** with the piston and record the pressure each time.'
      },
      goal: s => [0.5, 1, 1.5, 2].every(v => s.records.some(r => r.hold === 'T' && Math.abs(r.V - v) < 1e-6)),
      done: {
        de: '0,5 L: 2,00 bar · 1 L: 1,00 bar · 1,5 L: 0,67 bar · 2 L: 0,50 bar. Das Produkt **p · V = 1,00 bar·L** bleibt gleich: halbes Volumen – doppelter Druck. Das ist das [[boyle_mariotte]]: **p · V = konstant** (bei T = konstant).',
        zh: '0.5 L：2.00 bar · 1 L：1.00 bar · 1.5 L：0.67 bar · 2 L：0.50 bar。乘积 **p · V = 1.00 bar·L** 保持不变：体积减半，压强加倍。这就是[[boyle_mariotte]]：**p · V = 常量**（T 不变时）。',
        en: '0.5 L: 2.00 bar · 1 L: 1.00 bar · 1.5 L: 0.67 bar · 2 L: 0.50 bar. The product **p · V = 1.00 bar·L** stays the same: half the volume – twice the pressure. This is [[boyle_mariotte]]: **p · V = constant** (at constant T).'
      }
    },
    {
      type: 'task',
      sim: { T: 300, V: 1, hold: 'p', holds: ['p'], records: [], cols: ['T', 'V', 'VT'], locked: ['mode', 'V', 'hold'] },
      text: {
        de: '**Druck konstant:** Jetzt ist der Kolben frei beweglich (der Druck bleibt 1,00 bar). Stelle mit der Heizplatte **200 K, 300 K, 400 K und 500 K** ein und trage jeweils das Volumen ein.',
        zh: '**压强不变：**现在活塞可以自由移动（压强保持 1.00 bar）。用加热板依次调到 **200 K、300 K、400 K 和 500 K**，每次记录体积。',
        en: '**Pressure constant:** now the piston can move freely (the pressure stays 1.00 bar). Set **200 K, 300 K, 400 K and 500 K** with the hot plate and record the volume each time.'
      },
      goal: s => [200, 300, 400, 500].every(t => s.records.some(r => r.hold === 'p' && r.T === t)),
      done: {
        de: '200 K: 0,67 L · 300 K: 1,00 L · 400 K: 1,33 L · 500 K: 1,67 L. **V / T = 3,33 mL/K** bleibt gleich: [[gay_lussac]], **V ~ T** (bei p = konstant). Verlängert man die Gerade nach unten, wird V = 0 bei T = 0 K = −273 °C – dem absoluten Nullpunkt.',
        zh: '200 K：0.67 L · 300 K：1.00 L · 400 K：1.33 L · 500 K：1.67 L。**V / T = 3.33 mL/K** 保持不变：[[gay_lussac]]，**V ∝ T**（p 不变时）。把直线向下延长，在 T = 0 K = −273 °C 时 V = 0——这就是绝对零度。',
        en: '200 K: 0.67 L · 300 K: 1.00 L · 400 K: 1.33 L · 500 K: 1.67 L. **V / T = 3.33 mL/K** stays the same: [[gay_lussac]], **V ∝ T** (at constant p). Extending the line downwards gives V = 0 at T = 0 K = −273 °C – absolute zero.'
      }
    },
    {
      type: 'task',
      sim: { T: 300, V: 1, hold: 'V', holds: ['V'], records: [], cols: ['T', 'p', 'pT'], locked: ['mode', 'V', 'hold'] },
      text: {
        de: '**Volumen konstant (1 L):** Der Kolben ist festgeklemmt. Stelle wieder **200 K, 300 K, 400 K und 500 K** ein und trage jeweils den Druck ein.',
        zh: '**体积不变（1 L）：**活塞被固定住了。再依次调到 **200 K、300 K、400 K 和 500 K**，每次记录压强。',
        en: '**Volume constant (1 L):** the piston is clamped. Again set **200 K, 300 K, 400 K and 500 K** and record the pressure each time.'
      },
      goal: s => [200, 300, 400, 500].every(t => s.records.some(r => r.hold === 'V' && r.T === t)),
      done: {
        de: '200 K: 0,67 bar · 300 K: 1,00 bar · 400 K: 1,33 bar · 500 K: 1,66 bar. **p / T = 3,33 mbar/K**: [[amontons]], **p ~ T** (bei V = konstant). Deshalb dürfen Spraydosen nicht in die Sonne.',
        zh: '200 K：0.67 bar · 300 K：1.00 bar · 400 K：1.33 bar · 500 K：1.66 bar。**p / T = 3.33 mbar/K**：[[amontons]]，**p ∝ T**（V 不变时）。所以喷雾罐不能放在阳光下暴晒。',
        en: '200 K: 0.67 bar · 300 K: 1.00 bar · 400 K: 1.33 bar · 500 K: 1.66 bar. **p / T = 3.33 mbar/K**: [[amontons]], **p ∝ T** (at constant V). That is why spray cans must not be left in the sun.'
      }
    },
    {
      type: 'explain',
      sim: { holds: ['T', 'p', 'V'], locked: ['mode', 'record'] },
      text: {
        de: 'Alle drei Gesetze lassen sich zusammenfassen:\n\n<span class="formula">p · V / T = konstant     bzw.     p · V = n · R · T</span>\n\nDas ist die [[zustandsgleichung]] mit der Stoffmenge n und der universellen Gaskonstante R = 8,314 J/(mol·K).\n\nProbe mit unseren Werten: 0,040 mol · 8,314 J/(mol·K) · 300 K = 99,8 J = 1,00 bar · 1,00 L. ✓\n\nEin [[ideales_gas]] (Teilchen ohne Eigenvolumen und ohne Anziehung) gehorcht ihr genau. Echte Gase verhalten sich bei nicht zu hohem Druck und nicht zu tiefer Temperatur sehr gut so.',
        zh: '三个定律可以合写成：\n\n<span class="formula">p · V / T = 常量     即     p · V = n · R · T</span>\n\n这就是[[zustandsgleichung]]，其中 n 是物质的量，R = 8.314 J/(mol·K) 是普适气体常量。\n\n用我们的数据检验：0.040 mol × 8.314 J/(mol·K) × 300 K = 99.8 J = 1.00 bar × 1.00 L。✓\n\n[[ideales_gas]]（粒子本身没有体积，彼此之间没有引力）严格遵从这个方程。在压强不太高、温度不太低时，真实气体也很好地遵从这个规律。',
        en: 'All three laws can be combined:\n\n<span class="formula">p · V / T = constant     or     p · V = n · R · T</span>\n\nThis is the [[zustandsgleichung]], with the amount of substance n and the universal gas constant R = 8.314 J/(mol·K).\n\nCheck with our values: 0.040 mol × 8.314 J/(mol·K) × 300 K = 99.8 J = 1.00 bar × 1.00 L. ✓\n\nAn [[ideales_gas]] (particles with no volume of their own and no attraction) obeys it exactly. Real gases follow it very well as long as the pressure is not too high and the temperature not too low.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[boyle_mariotte]]: T konstant → p · V = konstant.</li><li>[[gay_lussac]]: p konstant → V / T = konstant.</li><li>[[amontons]]: V konstant → p / T = konstant.</li><li>Zusammen: **p · V = n · R · T**, T immer in Kelvin.</li><li>Absoluter Nullpunkt: 0 K = −273,15 °C.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[boyle_mariotte]]：T 不变 → p · V = 常量。</li><li>[[gay_lussac]]：p 不变 → V / T = 常量。</li><li>[[amontons]]：V 不变 → p / T = 常量。</li><li>合起来：**p · V = n · R · T**，T 必须用开尔文。</li><li>绝对零度：0 K = −273.15 °C。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[boyle_mariotte]]: T constant → p · V = constant.</li><li>[[gay_lussac]]: p constant → V / T = constant.</li><li>[[amontons]]: V constant → p / T = constant.</li><li>Together: **p · V = n · R · T**, with T always in kelvin.</li><li>Absolute zero: 0 K = −273.15 °C.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Gas wird bei gleicher Temperatur auf ein Drittel seines Volumens zusammengedrückt. Der Druck …', zh: '温度不变时，把气体压缩到原体积的三分之一。压强……', en: 'A gas is compressed to a third of its volume at the same temperature. The pressure …' },
          options: [{ de: 'verdreifacht sich.', zh: '变为三倍。', en: 'triples.' }, { de: 'drittelt sich.', zh: '变为三分之一。', en: 'drops to a third.' }, { de: 'bleibt gleich.', zh: '不变。', en: 'stays the same.' }],
          answer: 0,
          explain: { de: 'Boyle-Mariotte: Bei gleicher Temperatur ist p · V konstant. Ein Drittel des Volumens bedeutet den dreifachen Druck – die Teilchen treffen dreimal so oft auf die Wände.', zh: '玻意耳定律：温度不变时 p · V 为常数。体积变为三分之一，压强就变为三倍——粒子撞击器壁的次数变为三倍。', en: 'Boyle\'s law: at constant temperature p · V is constant. A third of the volume means three times the pressure – the particles hit the walls three times as often.' }
        },
        {
          q: { de: 'Eine fest verschlossene Stahlflasche enthält Gas mit dem Druck 2,0 bar bei 7 °C. Wie groß ist der Druck bei 35 °C?', zh: '一个密封的钢瓶里装有气体，7 °C 时压强为 2.0 bar。35 °C 时压强是多少？', en: 'A tightly closed steel bottle holds gas at a pressure of 2.0 bar at 7 °C. What is the pressure at 35 °C?' },
          options: [{ de: '2,2 bar', zh: '2.2 bar', en: '2.2 bar' }, { de: '10 bar', zh: '10 bar', en: '10 bar' }, { de: '2,0 bar', zh: '2.0 bar', en: '2.0 bar' }],
          answer: 0,
          explain: { de: 'p₂ = 2,0 bar · 308 K / 280 K = 2,2 bar.', zh: 'p₂ = 2.0 bar × 308 K / 280 K = 2.2 bar。', en: 'p₂ = 2.0 bar × 308 K / 280 K = 2.2 bar.' }
        },
        {
          q: { de: 'Warum muss man in den Gasgesetzen die Temperatur in Kelvin einsetzen?', zh: '为什么气体定律中的温度必须用开尔文？', en: 'Why must temperature be put in kelvin in the gas laws?' },
          options: [{ de: 'Nur dann ist V bzw. p proportional zur Temperatur.', zh: '只有这样 V 或 p 才与温度成正比。', en: 'Only then are V and p proportional to the temperature.' }, { de: 'Weil Celsius veraltet ist.', zh: '因为摄氏度过时了。', en: 'Because Celsius is outdated.' }, { de: 'Das ist egal.', zh: '无所谓。', en: 'It does not matter.' }],
          answer: 0,
          explain: { de: 'Volumen und Druck eines Gases sind proportional zur absoluten Temperatur, die bei 0 K = −273 °C beginnt. In °C gilt das nicht: Von 10 °C auf 20 °C verdoppelt sich der Druck nicht, er steigt nur von 283 K auf 293 K, also um etwa 3,5 %.', zh: '气体的体积和压强与从 0 K = −273 °C 开始计算的绝对温度成正比。用 °C 计算就不成立：从 10 °C 升到 20 °C，压强并没有加倍，温度只是从 283 K 升到 293 K，约增加 3.5%。', en: 'The volume and pressure of a gas are proportional to the absolute temperature, which starts at 0 K = −273 °C. In °C this does not hold: from 10 °C to 20 °C the pressure does not double, the temperature only rises from 283 K to 293 K, about 3.5 %.' }
        }
      ]
    }
  ]
});
