/* W-D02 · Kinetische Gastheorie / 分子动理论 / Kinetic theory of gases */
Lab.lesson({
  id: 'W-D02',
  requires: ['sims/particles.js', { src: 'sims/particles3d.js', module: true }],
  sim: () => Sims.particles3d({ mode: 'gas', T: 300, V: 1, hold: 'V' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gas', T: 300, V: 1, hold: 'V', holds: ['V'], records: [], cols: ['T', 'v', 'v2T', 'p'], locked: ['mode', 'T', 'V', 'hold', 'record'] },
      text: {
        de: 'Die kinetische Gastheorie erklärt die Gasgesetze mit dem Teilchenmodell: Die Gasteilchen fliegen geradlinig umher, stoßen elastisch aneinander und an die Wände. Jeder Stoß gegen den Kolben überträgt Impuls – viele Stöße pro Sekunde ergeben eine gleichmäßige Kraft, den **Druck**.\n\nIm Zylinder fliegen Stickstoffmoleküle (m = 4,65 · 10⁻²⁶ kg) bei festem Volumen (1 L). Angezeigt wird ihre quadratisch gemittelte Geschwindigkeit v<sub>rms</sub> (Wurzel aus dem Mittelwert von v²).',
        zh: '分子动理论用粒子模型解释气体定律：气体分子沿直线飞行，相互之间以及与器壁之间发生弹性碰撞。每次撞击活塞都传递动量——每秒大量的撞击形成了均匀的力，这就是**压强**。\n\n体积固定（1 L）的气缸中飞行着氮气分子（m = 4.65 × 10⁻²⁶ kg）。显示的是它们的方均根速率 v<sub>rms</sub>（v² 平均值的平方根）。',
        en: 'The kinetic theory of gases explains the gas laws with the particle model: the gas particles fly about in straight lines and collide elastically with each other and with the walls. Each collision with the piston transfers momentum – many collisions per second add up to a steady force, the **pressure**.\n\nNitrogen molecules (m = 4.65 × 10⁻²⁶ kg) fly about in the cylinder at fixed volume (1 L). Their rms speed v<sub>rms</sub> (the square root of the mean of v²) is shown.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'V', 'hold'] },
      text: {
        de: 'Stelle **200 K, 300 K, 400 K und 500 K** ein und trage jeweils die Werte ein. Achte auf die Zeile v²/T.',
        zh: '依次调到 **200 K、300 K、400 K 和 500 K**，每次记录数据。注意表格中的 v²/T 一行。',
        en: 'Set **200 K, 300 K, 400 K and 500 K** and record the values each time. Look at the v²/T row of the table.'
      },
      goal: s => [200, 300, 400, 500].every(t => s.records.some(r => r.T === t)),
      done: {
        de: 'v<sub>rms</sub> = 422 · 517 · 597 · 667 m/s. Bei doppelter Temperatur ist v nicht doppelt so groß, sondern nur √2-mal: **v² / T = 891 m²/(s²·K)** ist konstant, also **v² ~ T**. Bei Zimmertemperatur fliegen die Moleküle schneller als der Schall!',
        zh: 'v<sub>rms</sub> = 422 · 517 · 597 · 667 m/s。温度加倍时，v 并不加倍，而只是变为 √2 倍：**v² / T = 891 m²/(s²·K)** 不变，所以 **v² ∝ T**。在室温下，分子飞得比声音还快！',
        en: 'v<sub>rms</sub> = 422 · 517 · 597 · 667 m/s. At twice the temperature v is not twice as large but only √2 times: **v² / T = 891 m²/(s²·K)** is constant, so **v² ∝ T**. At room temperature the molecules fly faster than sound!'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'V', 'hold', 'record'] },
      text: {
        de: 'Rechnet man die Impulsüberträge aller Stöße zusammen, erhält man die **Grundgleichung der kinetischen Gastheorie**:\n\n<span class="formula">p = ⅓ · (N / V) · m · v²<sub>rms</sub></span>\n\nVergleicht man mit p · V = N · k · T (k = 1,38 · 10⁻²³ J/K, die [[boltzmann]]), folgt\n\n<span class="formula">½ · m · v²<sub>rms</sub> = ³⁄₂ · k · T</span>\n\nDie mittlere Bewegungsenergie eines Teilchens ist proportional zur absoluten Temperatur. Bei 300 K sind das 6,2 · 10⁻²¹ J. **Temperatur ist ein Maß für die mittlere Bewegungsenergie der Teilchen.**',
        zh: '把所有碰撞传递的动量加起来，就得到**分子动理论的基本方程**：\n\n<span class="formula">p = ⅓ · (N / V) · m · v²<sub>rms</sub></span>\n\n与 p · V = N · k · T 比较（k = 1.38 × 10⁻²³ J/K 是[[boltzmann]]），得到\n\n<span class="formula">½ · m · v²<sub>rms</sub> = ³⁄₂ · k · T</span>\n\n分子的平均动能与热力学温度成正比。300 K 时为 6.2 × 10⁻²¹ J。**温度是分子平均动能的标志。**',
        en: 'Adding up the momentum transfers of all collisions gives the **basic equation of kinetic theory**:\n\n<span class="formula">p = ⅓ · (N / V) · m · v²<sub>rms</sub></span>\n\nComparing with p · V = N · k · T (k = 1.38 × 10⁻²³ J/K, the [[boltzmann]]) gives\n\n<span class="formula">½ · m · v²<sub>rms</sub> = ³⁄₂ · k · T</span>\n\nThe mean kinetic energy of a particle is proportional to the absolute temperature. At 300 K it is 6.2 × 10⁻²¹ J. **Temperature is a measure of the particles\' mean kinetic energy.**'
      }
    },
    {
      type: 'predict',
      sim: { T: 300, V: 1, hold: 'T', holds: ['T'], records: [], cols: ['V', 'p', 'v'], locked: ['mode', 'T', 'V', 'hold', 'record'] },
      text: {
        de: 'Jetzt wird das Gas bei gleicher Temperatur (300 K) auf **0,5 L** zusammengedrückt. Warum steigt der Druck?',
        zh: '现在温度不变（300 K），把气体压缩到 **0.5 L**。为什么压强会升高？',
        en: 'Now the gas is compressed to **0.5 L** at the same temperature (300 K). Why does the pressure rise?'
      },
      options: [
        { de: 'Die Teilchen sind gleich schnell, treffen die Wände aber doppelt so oft.', zh: '分子速率不变，但撞击器壁的次数是原来的两倍。', en: 'The particles are just as fast but hit the walls twice as often.' },
        { de: 'Die Teilchen werden doppelt so schnell.', zh: '分子的速度加倍了。', en: 'The particles become twice as fast.' },
        { de: 'Die Teilchen werden größer.', zh: '分子变大了。', en: 'The particles get bigger.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'T', 'hold'] },
      text: {
        de: 'Trage die Werte bei **1 L** und bei **0,5 L** ein.',
        zh: '记录 **1 L** 和 **0.5 L** 时的数据。',
        en: 'Record the values at **1 L** and at **0.5 L**.'
      },
      goal: s => [1, 0.5].every(v => s.records.some(r => r.hold === 'T' && Math.abs(r.V - v) < 1e-6)),
      done: {
        de: 'Der Druck steigt von 1,00 auf 2,00 bar, v<sub>rms</sub> bleibt 517 m/s. Gleich viele Teilchen in halbem Raum: Jede Wandstelle wird doppelt so oft getroffen – genau so erklärt das Teilchenmodell das Gesetz von Boyle-Mariotte.',
        zh: '压强从 1.00 bar 升到 2.00 bar，v<sub>rms</sub> 仍然是 517 m/s。同样多的分子在一半的空间里：器壁上每一处被撞击的次数加倍——粒子模型正是这样解释玻意耳定律的。',
        en: 'The pressure rises from 1.00 to 2.00 bar while v<sub>rms</sub> stays at 517 m/s. The same number of particles in half the space: every part of the wall is hit twice as often – that is exactly how the particle model explains Boyle\'s law.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Gasdruck entsteht durch die Stöße der Teilchen gegen die Wände: p = ⅓ (N/V) m v².</li><li>Die mittlere Bewegungsenergie ist ½ m v² = ³⁄₂ k T – Temperatur ist ein Maß für die Teilchenenergie.</li><li>v<sub>rms</sub> = √(3 k T / m); für Stickstoff bei 300 K etwa 517 m/s.</li><li>Kleineres Volumen → häufigere Stöße → höherer Druck; höhere Temperatur → schnellere und heftigere Stöße.</li></ul>',
        zh: '**小结**\n\n<ul><li>气体的压强来自分子对器壁的撞击：p = ⅓ (N/V) m v²。</li><li>分子的平均动能 ½ m v² = ³⁄₂ k T——温度是分子能量的标志。</li><li>v<sub>rms</sub> = √(3 k T / m)；300 K 时氮气分子约为 517 m/s。</li><li>体积变小 → 撞击更频繁 → 压强变大；温度升高 → 撞击更快、更猛烈。</li></ul>',
        en: '**Summary**\n\n<ul><li>Gas pressure comes from the particles hitting the walls: p = ⅓ (N/V) m v².</li><li>The mean kinetic energy is ½ m v² = ³⁄₂ k T – temperature is a measure of the particles\' energy.</li><li>v<sub>rms</sub> = √(3 k T / m); for nitrogen at 300 K about 517 m/s.</li><li>Smaller volume → more frequent collisions → higher pressure; higher temperature → faster, harder collisions.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Die absolute Temperatur eines Gases wird vervierfacht. Wie ändert sich v_rms?', zh: '气体的热力学温度变为四倍。v_rms 怎样变化？', en: 'A gas\'s absolute temperature is quadrupled. How does v_rms change?' },
          options: [{ de: 'Es verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' }, { de: 'Es vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' }, { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: '½ m v² = ³⁄₂ k T: Das mittlere Geschwindigkeitsquadrat ist proportional zu T, also v_rms ∝ √T. Vierfache Temperatur → √4 = 2 → doppelte v_rms.', zh: '½ m v² = ³⁄₂ k T：速率平方的平均值与 T 成正比，所以 v_rms ∝ √T。温度变为四倍 → √4 = 2 → v_rms 加倍。', en: '½ m v² = ³⁄₂ k T: the mean square speed is proportional to T, so v_rms ∝ √T. Four times the temperature → √4 = 2 → double the v_rms.' }
        },
        {
          q: { de: 'Was ist bei gleicher Temperatur für Wasserstoff- und Sauerstoffmoleküle gleich?', zh: '同一温度下，氢分子和氧分子的什么相同？', en: 'At the same temperature, what is the same for hydrogen and oxygen molecules?' },
          options: [{ de: 'Ihre mittlere Bewegungsenergie', zh: '平均动能', en: 'Their mean kinetic energy' }, { de: 'Ihre mittlere Geschwindigkeit', zh: '平均速率', en: 'Their mean speed' }, { de: 'Ihre Masse', zh: '质量', en: 'Their mass' }],
          answer: 0,
          explain: { de: 'Die mittlere Bewegungsenergie ³⁄₂ k T hängt nur von der Temperatur ab. Die viel leichteren Wasserstoffmoleküle (2 u statt 32 u) sind dafür im Mittel schneller – √16 = 4-mal so schnell.', zh: '平均动能 ³⁄₂ k T 只取决于温度。轻得多的氢分子（2 u，而氧分子是 32 u）平均速度更快——是氧分子的 √16 = 4 倍。', en: 'The mean kinetic energy ³⁄₂ k T depends only on the temperature. The much lighter hydrogen molecules (2 u instead of 32 u) are therefore faster on average – √16 = 4 times as fast.' }
        },
        {
          q: { de: 'Warum steigt der Druck in einem geschlossenen Gefäß beim Erwärmen?', zh: '为什么密闭容器中的气体受热后压强增大？', en: 'Why does the pressure in a closed container rise on heating?' },
          options: [{ de: 'Die Teilchen sind schneller und stoßen öfter und heftiger gegen die Wände.', zh: '分子运动更快，撞击器壁更频繁、更猛烈。', en: 'The particles are faster and hit the walls more often and harder.' }, { de: 'Es entstehen neue Teilchen.', zh: '产生了新的分子。', en: 'New particles appear.' }, { de: 'Die Wände werden schwerer.', zh: '器壁变重了。', en: 'The walls get heavier.' }],
          answer: 0,
          explain: { de: 'Der Druck entsteht durch die Stöße der Teilchen gegen die Wände. Wärmere Teilchen sind schneller: Sie treffen öfter auf die Wand und übertragen bei jedem Stoß mehr Impuls. Die Zahl der Teilchen bleibt gleich.', zh: '压强来自粒子对器壁的撞击。温度升高后粒子更快：撞击器壁的次数更多，每次撞击传递的动量也更大。粒子的数目不变。', en: 'Pressure comes from the particles hitting the walls. Warmer particles are faster: they hit the wall more often and transfer more momentum with each collision. The number of particles stays the same.' }
        }
      ]
    }
  ]
});
