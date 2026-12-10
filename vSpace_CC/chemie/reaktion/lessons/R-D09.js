/* R-D09 · Geschwindigkeitsgesetz und Reaktionsordnung / 速率方程与反应级数 / Rate law and reaction order */
Lab.lesson({
  id: 'R-D09',
  requires: [{ src: 'sims/kin3d.js', module: true }],
  sim: () => Sims.kin3d({ mode: 'coll', nA: 10, nB: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'coll', nA: 10, nB: 10, reset: true, locked: ['n', 'run'] },
      text: {
        de: 'Damit A und B miteinander reagieren können, müssen ihre Teilchen zusammenstoßen. Je öfter sie zusammenstoßen, desto schneller läuft die Reaktion – die **Reaktionsgeschwindigkeit** v ist die Konzentrationsänderung pro Zeit.\n\nIm Modell fliegen A-Teilchen (blau) und B-Teilchen (orange) in einem Kasten umher. Wir zählen, wie oft pro Sekunde ein A- mit einem B-Teilchen zusammenstößt. (Vereinfachung: Jeder solche Stoß soll zur Reaktion führen; die Messung läuft ohne Verbrauch der Teilchen – das entspricht der Anfangsgeschwindigkeit.)',
        zh: 'A 和 B 要发生反应，它们的粒子必须相互碰撞。碰撞越频繁，反应就越快——**反应速率** v 是单位时间内浓度的变化。\n\n模型中 A 粒子（蓝色）和 B 粒子（橙色）在箱子里四处飞动。我们统计每秒有多少次 A 粒子与 B 粒子相撞。（简化：每次这样的碰撞都导致反应；测量时粒子不被消耗——相当于初始速率。）',
        en: 'For A and B to react with each other, their particles must collide. The more often they collide, the faster the reaction runs – the **rate of reaction** v is the change in concentration per time.\n\nIn the model A particles (blue) and B particles (orange) fly about in a box. We count how often per second an A particle collides with a B particle. (Simplification: every such collision is meant to lead to reaction; the measurement runs without using up particles – this corresponds to the initial rate.)'
      }
    },
    {
      type: 'task',
      sim: { mode: 'coll', nA: 10, nB: 10, locked: ['n'] },
      text: {
        de: 'Miss die Stoßzahl für 10 A- und 10 B-Teilchen.',
        zh: '测量 10 个 A 粒子和 10 个 B 粒子时的碰撞次数。',
        en: 'Measure the collision rate for 10 A and 10 B particles.'
      },
      goal: s => s.seen.includes('m:10:10'),
      done: {
        de: 'Etwa 1,8 Stöße A–B pro Sekunde. Das ist unser Bezugswert.',
        zh: '每秒大约 1.8 次 A–B 碰撞。这是我们的参照值。',
        en: 'About 1.8 A–B collisions per second. This is our reference value.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'coll', nA: 10, nB: 10, locked: ['n', 'run'] },
      text: {
        de: 'Jetzt verdoppelt man die Zahl der A-Teilchen auf 20, B bleibt bei 10. Wie ändert sich die Zahl der Stöße A–B pro Sekunde?',
        zh: '现在把 A 粒子数加倍到 20，B 仍为 10。每秒 A–B 碰撞次数如何变化？',
        en: 'Now the number of A particles is doubled to 20, B stays at 10. How does the number of A–B collisions per second change?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' },
        { de: 'Sie bleibt gleich, B bestimmt die Stöße.', zh: '保持不变，碰撞由 B 决定。', en: 'It stays the same, B decides the collisions.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'coll', nA: 10, nB: 10, locked: [] },
      text: {
        de: 'Miss für 20 A + 10 B und für 10 A + 20 B.',
        zh: '分别测量 20 A + 10 B 和 10 A + 20 B。',
        en: 'Measure for 20 A + 10 B and for 10 A + 20 B.'
      },
      goal: s => s.seen.includes('m:20:10') && s.seen.includes('m:10:20'),
      done: {
        de: 'Beide Male etwa doppelt so viele Stöße: Jedes A-Teilchen trifft doppelt so viele B-Partner, oder es gibt doppelt so viele A-Teilchen, die B treffen können. Die Geschwindigkeit ist proportional zu c(A) **und** proportional zu c(B). (Die Messwerte schwanken um einige Prozent – wie bei einem echten Experiment.)',
        zh: '两次都是大约两倍的碰撞次数：每个 A 粒子能遇到两倍的 B，或者有两倍的 A 粒子可以撞上 B。速率与 c(A) 成正比，**同时**与 c(B) 成正比。（测量值会有几个百分点的波动——就像真实实验一样。）',
        en: 'Both times about twice as many collisions: each A particle meets twice as many B partners, or there are twice as many A particles that can hit B. The rate is proportional to c(A) **and** proportional to c(B). (The measurements scatter by a few per cent – as in a real experiment.)'
      }
    },
    {
      type: 'task',
      sim: { mode: 'coll', nA: 10, nB: 10, locked: [] },
      text: {
        de: 'Und wenn man beide verdoppelt? Miss für 20 A + 20 B.',
        zh: '如果两者都加倍呢？测量 20 A + 20 B。',
        en: 'And if both are doubled? Measure for 20 A + 20 B.'
      },
      goal: s => s.seen.includes('m:20:20'),
      done: {
        de: 'Etwa viermal so viele Stöße (2 · 2 = 4). Daraus folgt das **Geschwindigkeitsgesetz**:\n\n<span class="formula">v = k · c(A) · c(B)</span>\n\nk ist die **Geschwindigkeitskonstante**. Die Exponenten heißen **Reaktionsordnung**: 1. Ordnung bezüglich A, 1. Ordnung bezüglich B, insgesamt 2. Ordnung.',
        zh: '大约四倍的碰撞次数（2 · 2 = 4）。由此得出**速率方程**：\n\n<span class="formula">v = k · c(A) · c(B)</span>\n\nk 是**速率常数**。指数叫做**反应级数**：对 A 是一级，对 B 是一级，总反应为二级。',
        en: 'About four times as many collisions (2 · 2 = 4). This gives the **rate law**:\n\n<span class="formula">v = k · c(A) · c(B)</span>\n\nk is the **rate constant**. The exponents are called the **reaction order**: first order in A, first order in B, second order overall.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'coll', nA: 20, nB: 20, locked: [] },
      text: {
        de: '**Wichtig:** Das Geschwindigkeitsgesetz muss man messen – man kann es im Allgemeinen nicht aus der Reaktionsgleichung ablesen. Es hängt davon ab, über welche Einzelschritte die Reaktion abläuft. Beispiele:\n\n• 2 NO + O₂ → 2 NO₂: v = k · c²(NO) · c(O₂) (3. Ordnung)\n• SN2: CH₃Br + OH⁻ → CH₃OH + Br⁻: v = k · c(CH₃Br) · c(OH⁻)\n• SN1: (CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻: v = k · c((CH₃)₃CBr) – die OH⁻-Konzentration kommt nicht vor!\n\nDie Messmethode hier heißt **Methode der Anfangsgeschwindigkeiten**: Man ändert immer nur eine Konzentration.',
        zh: '**注意：**速率方程必须通过测量得到——一般不能从反应方程式直接读出。它取决于反应经过哪些基元步骤。例如：\n\n• 2 NO + O₂ → 2 NO₂：v = k · c²(NO) · c(O₂)（三级）\n• SN2：CH₃Br + OH⁻ → CH₃OH + Br⁻：v = k · c(CH₃Br) · c(OH⁻)\n• SN1：(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻：v = k · c((CH₃)₃CBr)——OH⁻ 的浓度根本不出现！\n\n这里用的测量方法叫**初始速率法**：每次只改变一种浓度。',
        en: '**Important:** the rate law has to be measured – in general it cannot be read off the reaction equation. It depends on the individual steps by which the reaction runs. Examples:\n\n• 2 NO + O₂ → 2 NO₂: v = k · c²(NO) · c(O₂) (third order)\n• SN2: CH₃Br + OH⁻ → CH₃OH + Br⁻: v = k · c(CH₃Br) · c(OH⁻)\n• SN1: (CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻: v = k · c((CH₃)₃CBr) – the OH⁻ concentration does not appear!\n\nThe measuring method used here is the **method of initial rates**: only one concentration is changed at a time.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Für v = k · c(A) · c(B) verdreifacht man c(A). Wie ändert sich v?', zh: '对于 v = k · c(A) · c(B)，把 c(A) 变为三倍。v 如何变化？', en: 'For v = k · c(A) · c(B), c(A) is tripled. How does v change?' },
          options: [{ de: 'Sie verdreifacht sich.', zh: '变为三倍。', en: 'It triples.' }, { de: 'Sie verneunfacht sich.', zh: '变为九倍。', en: 'It becomes nine times as large.' }, { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'v ist proportional zu c(A) (1. Ordnung): dreifache Konzentration, dreifache Geschwindigkeit.', zh: 'v 与 c(A) 成正比（一级）：浓度变为三倍，速率也变为三倍。', en: 'v is proportional to c(A) (first order): three times the concentration, three times the rate.' }
        },
        {
          q: { de: 'Für eine Reaktion gilt v = k · c²(A). Man verdoppelt c(A). Wie ändert sich v?', zh: '某反应 v = k · c²(A)。把 c(A) 加倍，v 如何变化？', en: 'For a reaction v = k · c²(A). c(A) is doubled. How does v change?' },
          options: [{ de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' }, { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' }, { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' }],
          answer: 0,
          explain: { de: '2. Ordnung bezüglich A: 2² = 4.', zh: '对 A 是二级：2² = 4。', en: 'Second order in A: 2² = 4.' }
        },
        {
          q: { de: 'Bei einer SN1-Reaktion verdoppelt man die Konzentration der OH⁻-Ionen. Was passiert mit der Anfangsgeschwindigkeit?', zh: '在 SN1 反应中把 OH⁻ 离子的浓度加倍。初始速率会怎样？', en: 'In an SN1 reaction the concentration of OH⁻ ions is doubled. What happens to the initial rate?' },
          options: [{ de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }, { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' }, { de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' }],
          answer: 0,
          explain: { de: 'v = k · c(R–X): OH⁻ kommt im Geschwindigkeitsgesetz nicht vor (0. Ordnung bezüglich OH⁻).', zh: 'v = k · c(R–X)：OH⁻ 不出现在速率方程中（对 OH⁻ 为零级）。', en: 'v = k · c(R–X): OH⁻ does not appear in the rate law (zero order in OH⁻).' }
        }
      ]
    }
  ]
});
