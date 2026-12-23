/* T-C03 · Photometrie: das Lambert-Beer-Gesetz / 分光光度法：朗伯–比尔定律 / Photometry: the Beer–Lambert law */
Lab.lesson({
  id: 'T-C03',
  requires: [{ src: 'sims/analyt3d.js', module: true }],
  sim: () => Sims.analyt3d({ mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', locked: ['c', 'd', 'lam', 'sample'] },
      text: {
        de: 'Kaliumpermanganat-Lösung ist violett, weil sie grünes Licht (um 525 nm) verschluckt. Ein **Photometer** schickt Licht einer Wellenlänge durch eine Küvette mit der Lösung und misst, wie viel ankommt.\n\nAus der Intensität vorher (I₀) und nachher (I) berechnet man die [[extinktion|Extinktion]] (Absorbanz)\n\nA = lg(I₀ / I).\n\nA = 1 heißt: Nur noch ein Zehntel des Lichts kommt durch.',
        zh: '高锰酸钾溶液呈紫色，因为它吸收绿光（约 525 nm）。**分光光度计**让某一波长的光穿过装有溶液的比色皿，并测量有多少光到达。\n\n由入射光强 I₀ 和透射光强 I 计算[[extinktion|吸光度]]\n\nA = lg(I₀ / I)。\n\nA = 1 表示：只有十分之一的光透过。',
        en: 'Potassium permanganate solution is violet because it absorbs green light (around 525 nm). A **photometer** sends light of one wavelength through a cuvette with the solution and measures how much arrives.\n\nFrom the intensity before (I₀) and after (I) you calculate the [[extinktion|absorbance]]\n\nA = lg(I₀ / I).\n\nA = 1 means: only a tenth of the light gets through.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', reset: true, locked: ['d', 'lam', 'sample'] },
      text: {
        de: 'Verändere die Konzentration. Miss bei mindestens drei verschiedenen Konzentrationen.',
        zh: '改变浓度。至少在三种不同浓度下测量。',
        en: 'Change the concentration. Measure at least three different concentrations.'
      },
      goal: s => s.seen.filter(x => /^b:.*:1:525$/.test(x)).length >= 3,
      done: {
        de: 'Die Messpunkte liegen auf einer Ursprungsgeraden: Die Extinktion ist proportional zur Konzentration. Die Transmission dagegen fällt nicht linear: von 33 % (A = 0,48) auf 11 % (A = 0,96), wenn man c verdoppelt.',
        zh: '测量点都落在一条过原点的直线上：吸光度与浓度成正比。透光率却不是线性下降的：浓度加倍时，它从 33 %（A = 0.48）降到 11 %（A = 0.96）。',
        en: 'The measured points lie on a straight line through the origin: the absorbance is proportional to the concentration. The transmission, by contrast, does not fall linearly: from 33 % (A = 0.48) to 11 % (A = 0.96) when c is doubled.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', hide: true, locked: ['c', 'd', 'lam', 'sample'] },
      text: {
        de: 'Bei gleicher Konzentration nimmt man eine doppelt so dicke Küvette (2 cm statt 1 cm). Was passiert mit der Extinktion A?',
        zh: '浓度不变，改用两倍厚的比色皿（2 cm 而不是 1 cm）。吸光度 A 会怎样？',
        en: 'At the same concentration a cuvette twice as thick is used (2 cm instead of 1 cm). What happens to the absorbance A?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', reset: true, locked: ['c', 'lam', 'sample'] },
      text: {
        de: 'Überprüfe: Stelle die Schichtdicke 2 cm ein.',
        zh: '检验一下：把液层厚度调到 2 cm。',
        en: 'Check: set the path length to 2 cm.'
      },
      goal: s => s.seen.includes('b:0.2:2:525'),
      done: {
        de: 'A steigt von 0,48 auf 0,96. Das Licht trifft auf doppelt so viele Teilchen, genau wie bei doppelter Konzentration. Zusammen ergibt das das **Lambert-Beer-Gesetz**:\n\nA = ε · c · d\n\nε ist der molare Extinktionskoeffizient, eine Stoffkonstante, die von der Wellenlänge abhängt.',
        zh: 'A 从 0.48 增加到 0.96。光遇到的粒子数加倍，与浓度加倍的效果完全相同。两者合起来就是**朗伯–比尔定律**：\n\nA = ε · c · d\n\nε 是摩尔吸光系数，是与波长有关的物质常数。',
        en: 'A rises from 0.48 to 0.96. The light meets twice as many particles, exactly as with double the concentration. Together this gives the **Beer–Lambert law**:\n\nA = ε · c · d\n\nε is the molar absorption coefficient, a property of the substance that depends on the wavelength.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', hide: true, locked: ['c', 'd', 'lam', 'sample'] },
      text: {
        de: 'Nun misst man dieselbe Lösung mit blauem Licht (450 nm) statt mit grünem (525 nm). Die Lösung ist violett. Wie ändert sich A?',
        zh: '现在用蓝光（450 nm）代替绿光（525 nm）测量同一溶液。溶液呈紫色。A 怎样变化？',
        en: 'Now the same solution is measured with blue light (450 nm) instead of green (525 nm). The solution is violet. How does A change?'
      },
      options: [
        { de: 'A wird deutlich kleiner.', zh: 'A 明显变小。', en: 'A becomes much smaller.' },
        { de: 'A wird größer.', zh: 'A 变大。', en: 'A becomes larger.' },
        { de: 'A bleibt gleich.', zh: 'A 不变。', en: 'A stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', reset: true, locked: ['c', 'd', 'sample'] },
      text: {
        de: 'Überprüfe: Miss bei 450 nm.',
        zh: '检验一下：在 450 nm 下测量。',
        en: 'Check: measure at 450 nm.'
      },
      goal: s => s.seen.includes('b:0.2:1:450'),
      done: {
        de: 'A sinkt von 0,48 auf 0,05: Blaues Licht geht fast ungehindert durch, deshalb sehen wir die Lösung violett (Rot und Blau ohne Grün). Man misst immer bei der Wellenlänge der stärksten Absorption, dort ist die Messung am empfindlichsten.',
        zh: 'A 从 0.48 降到 0.05：蓝光几乎畅通无阻，所以我们看到溶液呈紫色（红光和蓝光，缺少绿光）。测量总是在吸收最强的波长下进行，那里的测量最灵敏。',
        en: 'A drops from 0.48 to 0.05: blue light passes almost unhindered, which is why we see the solution as violet (red and blue without green). One always measures at the wavelength of strongest absorption, where the measurement is most sensitive.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'beer', c: 0.2, d: 1, lam: 525, sample: 'std', reset: true, locked: ['d', 'lam'] },
      text: {
        de: 'Eine Wasserprobe X mit unbekannter Permanganat-Konzentration soll bestimmt werden. Wähle Probe X und miss ihre Extinktion. Lies dann an der Kalibriergeraden ab, welche Konzentration dazu gehört.',
        zh: '要测定一份高锰酸盐浓度未知的水样 X。选择样品 X，测量它的吸光度。然后在校准曲线上读出对应的浓度。',
        en: 'A water sample X with an unknown permanganate concentration is to be analysed. Choose sample X and measure its absorbance. Then read off the matching concentration on the calibration line.'
      },
      goal: s => s.seen.includes('x:1:525'),
      done: {
        de: 'A = 0,60. Die Gerade erreicht A = 0,60 bei c = 0,25 mmol/L. Rechnerisch: c = A / (ε · d) = 0,60 / (2400 L·mol⁻¹·cm⁻¹ · 1 cm) = 2,5 · 10⁻⁴ mol/L = 0,25 mmol/L. So bestimmt man in Labors Konzentrationen von Farbstoffen, Eisen, Nitrat und vielem mehr.',
        zh: 'A = 0.60。校准直线在 c = 0.25 mmol/L 处达到 A = 0.60。计算：c = A / (ε · d) = 0.60 / (2400 L·mol⁻¹·cm⁻¹ × 1 cm) = 2.5 × 10⁻⁴ mol/L = 0.25 mmol/L。实验室就是这样测定染料、铁、硝酸盐等许多物质的浓度的。',
        en: 'A = 0.60. The line reaches A = 0.60 at c = 0.25 mmol/L. By calculation: c = A / (ε · d) = 0.60 / (2400 L·mol⁻¹·cm⁻¹ · 1 cm) = 2.5 · 10⁻⁴ mol/L = 0.25 mmol/L. This is how labs determine concentrations of dyes, iron, nitrate and much more.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Lösung lässt 1 % des Lichts durch. Wie groß ist A?', zh: '某溶液透过 1 % 的光。A 等于多少？', en: 'A solution lets 1 % of the light through. What is A?' },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '1', zh: '1', en: '1' }, { de: '0,01', zh: '0.01', en: '0.01' }],
          answer: 0,
          explain: { de: 'A = lg(100 / 1) = 2.', zh: 'A = lg(100 / 1) = 2。', en: 'A = lg(100 / 1) = 2.' }
        },
        {
          q: { de: 'A = 0,30 bei d = 1 cm. Welche Extinktion hat dieselbe Lösung bei halber Konzentration und d = 2 cm?', zh: 'd = 1 cm 时 A = 0.30。同一溶液浓度减半、d = 2 cm 时吸光度是多少？', en: 'A = 0.30 at d = 1 cm. What absorbance does the same solution have at half the concentration and d = 2 cm?' },
          options: [{ de: '0,30', zh: '0.30', en: '0.30' }, { de: '0,60', zh: '0.60', en: '0.60' }, { de: '0,15', zh: '0.15', en: '0.15' }],
          answer: 0,
          explain: { de: 'c halbiert, d verdoppelt: Das Produkt c · d bleibt gleich.', zh: 'c 减半，d 加倍：乘积 c · d 不变。', en: 'c halved, d doubled: the product c · d stays the same.' }
        },
        {
          q: { de: 'Bei welcher Wellenlänge misst man eine blaue Kupfersulfat-Lösung am besten?', zh: '测定蓝色硫酸铜溶液时，最好用哪种波长？', en: 'At which wavelength is a blue copper sulfate solution best measured?' },
          options: [{ de: 'Im Roten (dort absorbiert sie viel stärker als im Blauen)', zh: '红光区（它在那里的吸收比蓝光区强得多）', en: 'In the red (it absorbs much more there than in the blue)' }, { de: 'Im Blauen', zh: '蓝光区', en: 'In the blue' }, { de: 'Egal, ε hängt nicht von λ ab.', zh: '无所谓，ε 与 λ 无关。', en: 'It does not matter, ε does not depend on λ.' }],
          answer: 0,
          explain: { de: 'Wir sehen die Komplementärfarbe des absorbierten Lichts; die Absorption ist dort am stärksten.', zh: '我们看到的是被吸收光的互补色；吸收在那里最强。', en: 'We see the complementary colour of the absorbed light; the absorption is strongest there.' }
        },
        {
          q: { de: 'Wozu dient die Kalibriergerade?', zh: '校准曲线有什么用？', en: 'What is the calibration line for?' },
          options: [{ de: 'Um aus der gemessenen Extinktion einer Probe ihre Konzentration abzulesen', zh: '由样品测得的吸光度读出其浓度', en: 'To read off the concentration of a sample from its measured absorbance' }, { de: 'Um die Lampe einzustellen', zh: '调节光源', en: 'To adjust the lamp' }, { de: 'Um die Wellenlänge zu bestimmen', zh: '测定波长', en: 'To determine the wavelength' }],
          answer: 0,
          explain: { de: 'Man misst Standards bekannter Konzentration und vergleicht die Probe damit.', zh: '先测量已知浓度的标准溶液，再将样品与之比较。', en: 'You measure standards of known concentration and compare the sample with them.' }
        }
      ]
    }
  ]
});
