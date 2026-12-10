/* R-D08 · Gibbs-Energie: Wann läuft eine Reaktion freiwillig ab? / 吉布斯自由能：反应何时自发进行？ / Gibbs energy: when does a reaction run by itself? */
Lab.lesson({
  id: 'R-D08',
  requires: [{ src: 'sims/gibbs3d.js', module: true }],
  sim: () => Sims.gibbs3d({ rx: 'eis', T: 250 }),
  steps: [
    {
      type: 'explain',
      sim: { rx: 'eis', T: 250, reset: true, locked: ['rx', 'T'] },
      text: {
        de: 'Viele freiwillige Vorgänge sind exotherm. Aber nicht alle: Eis schmilzt bei Zimmertemperatur von selbst und nimmt dabei Wärme auf. Ein Kühlpack wird kalt, wenn sich Ammoniumnitrat in Wasser löst.\n\nZwei Triebkräfte wirken zusammen: Energie abgeben (ΔH < 0) und Entropie gewinnen (ΔS > 0). Beide fasst die **[[gibbs_energie]]** zusammen:\n\n<span class="formula">ΔG = ΔH − T · ΔS</span>\n\nIst **ΔG < 0**, läuft der Vorgang freiwillig ab (exergonisch); bei ΔG > 0 nicht (endergonisch). T ist die absolute Temperatur in Kelvin.',
        zh: '许多自发过程是放热的。但并非全部：冰在室温下会自己融化，同时吸收热量。硝酸铵溶于水时，冷敷袋会变冷。\n\n有两种驱动力共同起作用：放出能量（ΔH < 0）和增加熵（ΔS > 0）。**[[gibbs_energie]]**把两者结合起来：\n\n<span class="formula">ΔG = ΔH − T · ΔS</span>\n\n若 **ΔG < 0**，过程自发进行（放能）；若 ΔG > 0 则不自发（吸能）。T 是以开尔文为单位的绝对温度。',
        en: 'Many processes that run by themselves are exothermic. But not all: ice melts by itself at room temperature and takes in heat. A cold pack gets cold when ammonium nitrate dissolves in water.\n\nTwo driving forces act together: giving off energy (ΔH < 0) and gaining entropy (ΔS > 0). The **[[gibbs_energie]]** combines both:\n\n<span class="formula">ΔG = ΔH − T · ΔS</span>\n\nIf **ΔG < 0**, the process runs by itself (exergonic); if ΔG > 0 it does not (endergonic). T is the absolute temperature in kelvin.'
      }
    },
    {
      type: 'task',
      sim: { rx: 'eis', T: 250, locked: ['rx'] },
      text: {
        de: 'Eis schmilzt: ΔH = +6,01 kJ/mol, ΔS = +22,0 J/(mol·K). Erhöhe die Temperatur, bis ΔG negativ wird.',
        zh: '冰融化：ΔH = +6.01 kJ/mol，ΔS = +22.0 J/(mol·K)。升高温度，直到 ΔG 变为负值。',
        en: 'Ice melts: ΔH = +6.01 kJ/mol, ΔS = +22.0 J/(mol·K). Raise the temperature until ΔG becomes negative.'
      },
      goal: s => s.seen.includes('eis:neg'),
      done: {
        de: 'Unterhalb von 273 K überwiegt ΔH – das Eis bleibt fest. Oberhalb wird der Entropieterm T·ΔS größer als ΔH, und ΔG wird negativ: Das Eis schmilzt. Genau bei ΔG = 0 herrscht Gleichgewicht:\n\n<span class="formula">T = ΔH / ΔS = 6010 J/mol ÷ 22,0 J/(mol·K) ≈ 273 K = 0 °C</span>\n\nDie Formel liefert also den Schmelzpunkt von Eis.',
        zh: '低于 273 K 时 ΔH 占优势——冰保持固态。高于这个温度时熵项 T·ΔS 大于 ΔH，ΔG 变为负值：冰融化。恰好在 ΔG = 0 时处于平衡：\n\n<span class="formula">T = ΔH / ΔS = 6010 J/mol ÷ 22.0 J/(mol·K) ≈ 273 K = 0 °C</span>\n\n这个公式正好给出了冰的熔点。',
        en: 'Below 273 K ΔH wins – the ice stays solid. Above it the entropy term T·ΔS becomes larger than ΔH and ΔG turns negative: the ice melts. Exactly at ΔG = 0 there is equilibrium:\n\n<span class="formula">T = ΔH / ΔS = 6010 J/mol ÷ 22.0 J/(mol·K) ≈ 273 K = 0 °C</span>\n\nSo the formula gives the melting point of ice.'
      }
    },
    {
      type: 'predict',
      sim: { rx: 'eis', T: 300, locked: ['rx', 'T'] },
      text: {
        de: 'Kalk brennen: CaCO₃(s) → CaO(s) + CO₂(g) mit ΔH = +178 kJ/mol und ΔS = +161 J/(mol·K). Wann läuft die Zersetzung freiwillig ab?',
        zh: '煅烧石灰石：CaCO₃(s) → CaO(s) + CO₂(g)，ΔH = +178 kJ/mol，ΔS = +161 J/(mol·K)。分解何时自发进行？',
        en: 'Burning lime: CaCO₃(s) → CaO(s) + CO₂(g) with ΔH = +178 kJ/mol and ΔS = +161 J/(mol·K). When does the decomposition run by itself?'
      },
      options: [
        { de: 'erst oberhalb von etwa 1100 K (rund 830 °C)', zh: '只有在约 1100 K（约 830 °C）以上', en: 'only above about 1100 K (around 830 °C)' },
        { de: 'schon bei Zimmertemperatur', zh: '室温下就会', en: 'already at room temperature' },
        { de: 'bei keiner Temperatur', zh: '在任何温度下都不会', en: 'at no temperature' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rx: 'kalk', T: 300, locked: ['rx'] },
      text: {
        de: 'Prüfe es: Suche die Temperatur, ab der ΔG für das Kalkbrennen negativ wird.',
        zh: '验证一下：找出煅烧石灰石的 ΔG 开始变为负值的温度。',
        en: 'Check it: find the temperature above which ΔG for burning lime turns negative.'
      },
      goal: s => s.seen.includes('kalk:neg'),
      done: {
        de: 'T = 178 000 J/mol ÷ 161 J/(mol·K) ≈ 1106 K ≈ 833 °C. Darum brennt man Kalk in Öfen bei rund 900 bis 1000 °C. Bei ΔH > 0 und ΔS > 0 gilt immer: Die Reaktion läuft erst **oberhalb** einer bestimmten Temperatur freiwillig ab.',
        zh: 'T = 178 000 J/mol ÷ 161 J/(mol·K) ≈ 1106 K ≈ 833 °C。所以石灰窑的温度约为 900 到 1000 °C。当 ΔH > 0 且 ΔS > 0 时总是如此：反应只有在某个温度**以上**才自发进行。',
        en: 'T = 178,000 J/mol ÷ 161 J/(mol·K) ≈ 1106 K ≈ 833 °C. That is why lime is burnt in kilns at around 900 to 1000 °C. With ΔH > 0 and ΔS > 0 it is always the case: the reaction only runs by itself **above** a certain temperature.'
      }
    },
    {
      type: 'task',
      sim: { rx: 'nh3', T: 300, locked: ['rx'] },
      text: {
        de: 'Ammoniaksynthese: ΔH = −92 kJ/mol, ΔS = −199 J/(mol·K). Erhöhe die Temperatur, bis ΔG positiv wird.',
        zh: '合成氨：ΔH = −92 kJ/mol，ΔS = −199 J/(mol·K)。升高温度，直到 ΔG 变为正值。',
        en: 'Ammonia synthesis: ΔH = −92 kJ/mol, ΔS = −199 J/(mol·K). Raise the temperature until ΔG turns positive.'
      },
      goal: s => s.seen.includes('nh3:pos'),
      done: {
        de: 'Hier ist es umgekehrt: ΔH < 0 hilft, ΔS < 0 bremst. Bei hoher Temperatur gewinnt der Entropieterm – oberhalb von etwa 460 K ist ΔG positiv (unter Standardbedingungen). Darum liegt das Gleichgewicht bei hoher Temperatur auf der Seite von N₂ und H₂. Das Haber-Bosch-Verfahren arbeitet trotzdem bei rund 450 °C, weil die Reaktion sonst viel zu langsam wäre – und gleicht das mit hohem Druck aus.\n\nWichtig: ΔG sagt nur, **ob** eine Reaktion ablaufen kann, nicht **wie schnell**.',
        zh: '这里情况相反：ΔH < 0 有利，ΔS < 0 不利。高温下熵项占优势——约 460 K 以上 ΔG 为正（在标准条件下）。所以高温时平衡偏向 N₂ 和 H₂ 一侧。哈伯-博施法仍在约 450 °C 下进行，因为否则反应太慢——并用高压来弥补。\n\n重要的是：ΔG 只说明反应**能否**进行，而不说明进行得**多快**。',
        en: 'Here it is the other way round: ΔH < 0 helps, ΔS < 0 holds back. At high temperature the entropy term wins – above about 460 K ΔG is positive (under standard conditions). So at high temperature the equilibrium lies on the side of N₂ and H₂. The Haber–Bosch process still works at around 450 °C because otherwise the reaction would be far too slow – and makes up for it with high pressure.\n\nImportant: ΔG only says **whether** a reaction can run, not **how fast**.'
      }
    },
    {
      type: 'task',
      sim: { rx: 'nh3', T: 300, locked: ['T'] },
      text: {
        de: 'Bei 300 K: Wähle „Salz löst sich“ – Ammoniumnitrat im Kühlpack, ΔH = +25,7 kJ/mol, ΔS = +108,7 J/(mol·K).',
        zh: '在 300 K 下：选择“盐溶解”——冷敷袋中的硝酸铵，ΔH = +25.7 kJ/mol，ΔS = +108.7 J/(mol·K)。',
        en: 'At 300 K: choose “Salt dissolves” – ammonium nitrate in a cold pack, ΔH = +25.7 kJ/mol, ΔS = +108.7 J/(mol·K).'
      },
      goal: s => s.seen.includes('salz:neg'),
      done: {
        de: 'ΔG = 25,7 − 300 · 0,1087 ≈ −6,9 kJ/mol: Das Salz löst sich freiwillig, obwohl der Vorgang endotherm ist. Die Ionen verteilen sich im Wasser – der Entropiegewinn treibt den Vorgang an. Die nötige Wärme kommt aus der Umgebung: Das Kühlpack wird kalt.',
        zh: 'ΔG = 25.7 − 300 · 0.1087 ≈ −6.9 kJ/mol：这种盐会自发溶解，尽管过程是吸热的。离子在水中分散开——熵的增加推动了这个过程。所需的热量来自环境：冷敷袋变冷。',
        en: 'ΔG = 25.7 − 300 · 0.1087 ≈ −6.9 kJ/mol: the salt dissolves by itself although the process is endothermic. The ions spread out through the water – the gain in entropy drives the process. The heat needed comes from the surroundings: the cold pack gets cold.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Reaktion hat ΔH < 0 und ΔS > 0. Wann läuft sie freiwillig ab?', zh: '某反应 ΔH < 0 且 ΔS > 0。它何时自发进行？', en: 'A reaction has ΔH < 0 and ΔS > 0. When does it run by itself?' },
          options: [{ de: 'bei jeder Temperatur', zh: '在任何温度下', en: 'at every temperature' }, { de: 'nur bei hoher Temperatur', zh: '只在高温下', en: 'only at high temperature' }, { de: 'nur bei tiefer Temperatur', zh: '只在低温下', en: 'only at low temperature' }],
          answer: 0,
          explain: { de: 'ΔH ist negativ und −T·ΔS ist bei jeder Temperatur negativ: ΔG ist immer kleiner als null.', zh: 'ΔH 为负，−T·ΔS 在任何温度下也为负：ΔG 总是小于零。', en: 'ΔH is negative and −T·ΔS is negative at every temperature: ΔG is always below zero.' }
        },
        {
          q: { de: 'ΔH = +50 kJ/mol, ΔS = +100 J/(mol·K). Oberhalb welcher Temperatur ist ΔG < 0?', zh: 'ΔH = +50 kJ/mol，ΔS = +100 J/(mol·K)。高于什么温度时 ΔG < 0？', en: 'ΔH = +50 kJ/mol, ΔS = +100 J/(mol·K). Above what temperature is ΔG < 0?' },
          options: [{ de: '500 K', zh: '500 K', en: '500 K' }, { de: '50 K', zh: '50 K', en: '50 K' }, { de: '0,5 K', zh: '0.5 K', en: '0.5 K' }],
          answer: 0,
          explain: { de: 'ΔG = 0 bei T = ΔH / ΔS = 50 000 J/mol ÷ 100 J/(mol·K) = 500 K. Achtung: ΔH in J umrechnen!', zh: 'ΔG = 0 时 T = ΔH / ΔS = 50 000 J/mol ÷ 100 J/(mol·K) = 500 K。注意：要把 ΔH 换算成 J！', en: 'ΔG = 0 at T = ΔH / ΔS = 50,000 J/mol ÷ 100 J/(mol·K) = 500 K. Careful: convert ΔH into J!' }
        },
        {
          q: { de: 'Was bedeutet ΔG < 0 für eine Reaktion?', zh: 'ΔG < 0 对反应意味着什么？', en: 'What does ΔG < 0 mean for a reaction?' },
          options: [{ de: 'Sie kann freiwillig ablaufen.', zh: '它能自发进行。', en: 'It can run by itself.' }, { de: 'Sie läuft schnell ab.', zh: '它进行得很快。', en: 'It runs fast.' }, { de: 'Sie gibt Wärme ab.', zh: '它放出热量。', en: 'It gives off heat.' }],
          answer: 0,
          explain: { de: 'ΔG sagt nichts über die Geschwindigkeit (Holz verbrennt bei Zimmertemperatur nicht, obwohl ΔG < 0) und nichts darüber, ob Wärme frei wird – dafür ist ΔH zuständig.', zh: 'ΔG 与反应速率无关（木头在室温下不会燃烧，尽管 ΔG < 0），也不说明是否放热——那是 ΔH 的事。', en: 'ΔG says nothing about the rate (wood does not burn at room temperature although ΔG < 0) and nothing about whether heat is given off – that is what ΔH tells you.' }
        }
      ]
    }
  ]
});
