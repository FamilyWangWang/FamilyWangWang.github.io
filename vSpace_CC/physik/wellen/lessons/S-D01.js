/* S-D01 · Harmonische Schwingungen / 简谐振动 / Harmonic oscillations */
Lab.lesson({
  id: 'S-D01',
  requires: ['sims/oscillator.js', { src: 'sims/oscillator3d.js', module: true }],
  sim: () => Sims.oscillator3d({ mode: 'spring', modes: ['spring'], D: 10, m: 100 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'spring', modes: ['spring'], D: 10, m: 100, curves: false, reset: true, records: [], locked: ['mode', 'D', 'm', 'curves', 'run', 'record'] },
      text: {
        de: 'Ein [[federpendel]]: Ein Körper der Masse m hängt an einer Feder mit der Federkonstante D. In der Ruhelage heben sich Gewichtskraft und Federkraft auf. Lenkt man ihn um x aus, wirkt eine [[rueckstellkraft]]\n\n<span class="formula">F = −D · x</span>\n\nSie ist proportional zur Auslenkung und zeigt immer zur Ruhelage zurück. Eine Schwingung mit einer solchen linearen Rückstellkraft heißt [[harmonische_schwingung]].\n\nDer Körper wird 5 cm nach unten gezogen und losgelassen. Eine Stoppuhr misst 10 volle Schwingungen.',
        zh: '[[federpendel]]：质量为 m 的物体挂在劲度系数为 D 的弹簧上。在平衡位置，重力和弹力相互抵消。物体偏离平衡位置 x 时，受到[[rueckstellkraft]]：\n\n<span class="formula">F = −D · x</span>\n\n它与位移成正比，并且总是指向平衡位置。回复力满足这种线性关系的振动叫做[[harmonische_schwingung]]。\n\n把物体向下拉 5 cm 后松手。秒表测量 10 次全振动的时间。',
        en: 'A [[federpendel]]: a body of mass m hangs on a spring with spring constant D. At the rest position, weight and spring force cancel. Displaced by x, the body feels a [[rueckstellkraft]]\n\n<span class="formula">F = −D · x</span>\n\nIt is proportional to the displacement and always points back to the rest position. An oscillation with such a linear restoring force is called a [[harmonische_schwingung]].\n\nThe body is pulled down 5 cm and let go. A stopwatch times 10 full oscillations.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'D', 'm', 'curves'] },
      text: {
        de: 'Lass den Körper los (D = 10 N/m, m = 100 g), warte 10 Schwingungen ab und trage die Werte ein.',
        zh: '松开物体（D = 10 N/m，m = 100 g），等测完 10 次全振动后记录数据。',
        en: 'Let the body go (D = 10 N/m, m = 100 g), wait for 10 oscillations and record the values.'
      },
      goal: s => s.records.some(r => r.D === 10 && r.m === 100),
      done: {
        de: '10 T = 6,28 s, also T = 0,628 s. Das x-t-Diagramm ist eine Sinus- bzw. Kosinuskurve – das Kennzeichen einer harmonischen Schwingung.',
        zh: '10 T = 6.28 s，所以 T = 0.628 s。x-t 图像是正弦（余弦）曲线——这是简谐振动的标志。',
        en: '10 T = 6.28 s, so T = 0.628 s. The x–t graph is a sine (cosine) curve – the hallmark of a harmonic oscillation.'
      }
    },
    {
      type: 'task',
      sim: { D: 10, records: [], cols: ['D', 'm', 't10', 'T', 'Tth'], locked: ['mode', 'D', 'curves'] },
      text: {
        de: 'D = 10 N/m bleibt. Miss die Periodendauer für **100 g, 200 g und 400 g**.',
        zh: 'D = 10 N/m 保持不变。分别测量 **100 g、200 g 和 400 g** 时的周期。',
        en: 'D = 10 N/m stays. Measure the period for **100 g, 200 g and 400 g**.'
      },
      goal: s => [100, 200, 400].every(m => s.records.some(r => r.D === 10 && r.m === m)),
      done: {
        de: '100 g: 0,628 s · 200 g: 0,889 s · 400 g: 1,257 s. Vierfache Masse – doppelte Periodendauer: **T ~ √m**. Ein schwererer Körper ist träger und wird langsamer beschleunigt.',
        zh: '100 g：0.628 s · 200 g：0.889 s · 400 g：1.257 s。质量变为 4 倍，周期变为 2 倍：**T ∝ √m**。质量越大，惯性越大，加速越慢。',
        en: '100 g: 0.628 s · 200 g: 0.889 s · 400 g: 1.257 s. Four times the mass – twice the period: **T ∝ √m**. A heavier body has more inertia and is accelerated more slowly.'
      }
    },
    {
      type: 'task',
      sim: { m: 100, records: [], cols: ['D', 'm', 't10', 'T', 'Tth'], locked: ['mode', 'm', 'curves'] },
      text: {
        de: 'Jetzt bleibt m = 100 g. Miss T mit den Federn **D = 10, 20 und 40 N/m**.',
        zh: '现在 m = 100 g 保持不变。分别用 **D = 10、20 和 40 N/m** 的弹簧测量 T。',
        en: 'Now m = 100 g stays. Measure T with the springs **D = 10, 20 and 40 N/m**.'
      },
      goal: s => [10, 20, 40].every(d => s.records.some(r => r.D === d && r.m === 100)),
      done: {
        de: '10 N/m: 0,628 s · 20 N/m: 0,444 s · 40 N/m: 0,314 s. Vierfache Federkonstante – halbe Periodendauer: **T ~ 1/√D**. Eine härtere Feder zieht stärker zurück.\n\nZusammen (und in jeder Spalte der Tabelle bestätigt):\n\n<span class="formula">T = 2π · √(m / D)</span>\n\nDie Amplitude spielt keine Rolle.',
        zh: '10 N/m：0.628 s · 20 N/m：0.444 s · 40 N/m：0.314 s。劲度系数变为 4 倍，周期减半：**T ∝ 1/√D**。弹簧越硬，拉回的力越大。\n\n综合起来（表格的每一列都验证了这一点）：\n\n<span class="formula">T = 2π · √(m / D)</span>\n\n周期与振幅无关。',
        en: '10 N/m: 0.628 s · 20 N/m: 0.444 s · 40 N/m: 0.314 s. Four times the spring constant – half the period: **T ∝ 1/√D**. A stiffer spring pulls back harder.\n\nTogether (and confirmed in every column of the table):\n\n<span class="formula">T = 2π · √(m / D)</span>\n\nThe amplitude plays no part.'
      }
    },
    {
      type: 'task',
      sim: { D: 10, m: 100, curves: true, records: [], locked: ['mode', 'D', 'm', 'record'] },
      text: {
        de: 'Jetzt werden auch Geschwindigkeit v (grün) und Beschleunigung a (rot) gezeichnet. Lass den Körper los und beobachte mindestens 2 Sekunden: Wo ist v am größten, wo ist a am größten?',
        zh: '现在同时画出速度 v（绿色）和加速度 a（红色）。松开物体，至少观察 2 秒：v 在哪里最大？a 在哪里最大？',
        en: 'Now velocity v (green) and acceleration a (red) are drawn too. Let the body go and watch for at least 2 seconds: where is v largest, where is a largest?'
      },
      goal: s => s.curves && s.run && s.t >= 2,
      done: {
        de: 'v ist am größten beim Durchgang durch die Ruhelage (x = 0) und null an den Umkehrpunkten. a ist am größten an den Umkehrpunkten und zeigt immer **entgegengesetzt** zu x. Mit der [[kreisfrequenz]] ω = 2π/T gilt:\n\n<span class="formula">x(t) = x̂ · cos(ωt)    v(t) = −x̂ω · sin(ωt)    a(t) = −ω² · x(t)</span>\n\nAus a = −ω² x und F = m·a = −D·x folgt ω² = D/m – also wieder T = 2π √(m/D).',
        zh: '物体经过平衡位置（x = 0）时 v 最大，在两个端点 v 为零。a 在端点最大，并且总是与 x **方向相反**。用[[kreisfrequenz]] ω = 2π/T 表示：\n\n<span class="formula">x(t) = x̂ · cos(ωt)    v(t) = −x̂ω · sin(ωt)    a(t) = −ω² · x(t)</span>\n\n由 a = −ω² x 和 F = m·a = −D·x 得到 ω² = D/m——也就是 T = 2π √(m/D)。',
        en: 'v is largest when passing through the rest position (x = 0) and zero at the turning points. a is largest at the turning points and always points **opposite** to x. With the [[kreisfrequenz]] ω = 2π/T:\n\n<span class="formula">x(t) = x̂ · cos(ωt)    v(t) = −x̂ω · sin(ωt)    a(t) = −ω² · x(t)</span>\n\nFrom a = −ω² x and F = m·a = −D·x it follows that ω² = D/m – again T = 2π √(m/D).'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[harmonische_schwingung]]: Die [[rueckstellkraft]] ist proportional zur Auslenkung, F = −D·x.</li><li>Dann ist x(t) eine Sinusfunktion: x(t) = x̂ cos(ωt), mit ω = 2π/T = 2πf.</li><li>[[federpendel]]: T = 2π √(m/D), unabhängig von der Amplitude.</li><li>v ist in der Ruhelage am größten, a an den Umkehrpunkten; a = −ω² x.</li><li>Auch das Fadenpendel schwingt bei kleinen Auslenkungen (fast) harmonisch: T = 2π √(l/g).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[harmonische_schwingung]]：[[rueckstellkraft]]与位移成正比，F = −D·x。</li><li>这时 x(t) 是正弦函数：x(t) = x̂ cos(ωt)，其中 ω = 2π/T = 2πf。</li><li>[[federpendel]]：T = 2π √(m/D)，与振幅无关。</li><li>v 在平衡位置最大，a 在端点最大；a = −ω² x。</li><li>单摆在摆角很小时也（近似）做简谐振动：T = 2π √(l/g)。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[harmonische_schwingung]]: the [[rueckstellkraft]] is proportional to the displacement, F = −D·x.</li><li>Then x(t) is a sine function: x(t) = x̂ cos(ωt), with ω = 2π/T = 2πf.</li><li>[[federpendel]]: T = 2π √(m/D), independent of the amplitude.</li><li>v is largest at the rest position, a at the turning points; a = −ω² x.</li><li>A pendulum also oscillates (almost) harmonically for small angles: T = 2π √(l/g).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Federpendel hat T = 1 s. Welche Periodendauer hat es mit der vierfachen Masse?', zh: '一个弹簧振子的周期 T = 1 s。质量变为 4 倍时，周期是多少？', en: 'A spring pendulum has T = 1 s. What is its period with four times the mass?' },
          options: [{ de: '2 s', zh: '2 s', en: '2 s' }, { de: '4 s', zh: '4 s', en: '4 s' }, { de: '0,5 s', zh: '0.5 s', en: '0.5 s' }],
          answer: 0,
          explain: { de: 'T = 2π · √(m / D): T wächst mit der Wurzel der Masse. Vierfache Masse → √4 = 2 → T = 2 s.', zh: 'T = 2π · √(m / D)：T 随质量的平方根增大。质量变为四倍 → √4 = 2 → T = 2 s。', en: 'T = 2π · √(m / D): T grows with the square root of the mass. Four times the mass → √4 = 2 → T = 2 s.' }
        },
        {
          q: { de: 'Wo ist bei einer harmonischen Schwingung die Beschleunigung null?', zh: '简谐振动中，加速度在哪里为零？', en: 'Where is the acceleration zero in a harmonic oscillation?' },
          options: [{ de: 'In der Ruhelage', zh: '在平衡位置', en: 'At the rest position' }, { de: 'An den Umkehrpunkten', zh: '在端点', en: 'At the turning points' }, { de: 'Nirgends', zh: '任何地方都不为零', en: 'Nowhere' }],
          answer: 0,
          explain: { de: 'Es gilt a = −ω² · x: Die Beschleunigung ist proportional zur Auslenkung. In der Ruhelage ist x = 0, also auch a = 0 – dort ist der Körper am schnellsten. An den Umkehrpunkten ist die Beschleunigung am größten.', zh: 'a = −ω² · x：加速度与位移成正比。在平衡位置 x = 0，所以 a = 0——物体在那里速度最大。在转折点加速度最大。', en: 'a = −ω² · x: the acceleration is proportional to the displacement. At the rest position x = 0, so a = 0 too – that is where the body is fastest. At the turning points the acceleration is greatest.' }
        },
        {
          q: { de: 'Ein 200-g-Körper schwingt mit T = 0,5 s. Wie groß ist D?', zh: '一个 200 g 的物体以 T = 0.5 s 振动。D 是多少？', en: 'A 200 g body oscillates with T = 0.5 s. What is D?' },
          options: [{ de: 'etwa 32 N/m', zh: '约 32 N/m', en: 'about 32 N/m' }, { de: 'etwa 2,5 N/m', zh: '约 2.5 N/m', en: 'about 2.5 N/m' }, { de: 'etwa 0,8 N/m', zh: '约 0.8 N/m', en: 'about 0.8 N/m' }],
          answer: 0,
          explain: { de: 'D = 4π² m / T² = 4π² · 0,2 kg / 0,25 s² ≈ 31,6 N/m.', zh: 'D = 4π² m / T² = 4π² × 0.2 kg / 0.25 s² ≈ 31.6 N/m。', en: 'D = 4π² m / T² = 4π² × 0.2 kg / 0.25 s² ≈ 31.6 N/m.' }
        }
      ]
    }
  ]
});
