/* R-D12 · Reaktionsmechanismus und geschwindigkeitsbestimmender Schritt / 反应机理与决速步 / Reaction mechanism and the rate-determining step */
Lab.lesson({
  id: 'R-D12',
  requires: [{ src: 'sims/kin3d.js', module: true }],
  sim: () => Sims.kin3d({ mode: 'seq', k1: 0.05, k2: 0.5 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'seq', k1: 0.05, k2: 0.5, reset: true, locked: ['k', 'run'] },
      text: {
        de: 'Viele Reaktionen laufen in mehreren Einzelschritten ab, den **Elementarreaktionen**. Dabei entsteht ein **Zwischenprodukt** I, das gleich weiterreagiert:\n\n<span class="formula">A → I → P</span>\n\nIm Modell: blau A, orange das Zwischenprodukt I, grau das Produkt P. Jeder Schritt hat seine eigene Geschwindigkeitskonstante. Welcher Schritt bestimmt, wie schnell P entsteht?',
        zh: '许多反应分几个单独的步骤进行，即**基元反应**。其中会生成一种**中间产物** I，它随即继续反应：\n\n<span class="formula">A → I → P</span>\n\n模型中：蓝色是 A，橙色是中间产物 I，灰色是生成物 P。每一步都有自己的速率常数。哪一步决定了 P 生成的快慢？',
        en: 'Many reactions run in several individual steps, the **elementary reactions**. On the way an **intermediate** I forms, which reacts on straight away:\n\n<span class="formula">A → I → P</span>\n\nIn the model: blue A, orange the intermediate I, grey the product P. Each step has its own rate constant. Which step decides how fast P forms?'
      }
    },
    {
      type: 'task',
      sim: { mode: 'seq', k1: 0.05, k2: 0.5, restart: true, locked: ['k'] },
      text: {
        de: 'Schritt 1 ist langsam, Schritt 2 schnell. Starte die Reaktion und lass sie laufen, bis fast alles Produkt ist.',
        zh: '第 1 步慢，第 2 步快。开始反应，运行到几乎全部变成生成物。',
        en: 'Step 1 is slow, step 2 fast. Start the reaction and let it run until almost everything is product.'
      },
      goal: s => s.seen.includes('done:0.05:0.5'),
      done: {
        de: 'Das Zwischenprodukt I bleibt immer unter 10 %: Kaum ist es entstanden, reagiert es weiter. P entsteht genau so schnell, wie Schritt 1 Nachschub liefert. Der langsamste Schritt ist der **geschwindigkeitsbestimmende Schritt** – wie die engste Stelle eines Trichters.',
        zh: '中间产物 I 始终低于 10%：它一生成就立刻继续反应。P 的生成速度正好等于第 1 步提供原料的速度。最慢的一步就是**决速步**——就像漏斗最窄的地方。',
        en: 'The intermediate I always stays below 10 %: as soon as it forms, it reacts on. P forms exactly as fast as step 1 supplies it. The slowest step is the **rate-determining step** – like the narrowest point of a funnel.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'seq', k1: 0.5, k2: 0.05, restart: true, locked: ['k', 'run'] },
      text: {
        de: 'Jetzt umgekehrt: Schritt 1 schnell, Schritt 2 langsam. Was geschieht mit dem Zwischenprodukt I?',
        zh: '现在反过来：第 1 步快，第 2 步慢。中间产物 I 会怎样？',
        en: 'Now the other way round: step 1 fast, step 2 slow. What happens to the intermediate I?'
      },
      options: [
        { de: 'Es reichert sich zuerst stark an und nimmt dann langsam ab.', zh: '它先大量积累，然后慢慢减少。', en: 'It builds up strongly at first and then slowly decreases.' },
        { de: 'Es bleibt wie vorher fast bei null.', zh: '它像之前一样几乎为零。', en: 'As before, it stays almost at zero.' },
        { de: 'Es entsteht gar nicht.', zh: '根本不会生成。', en: 'It does not form at all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'seq', k1: 0.5, k2: 0.05, restart: true, locked: ['k'] },
      text: {
        de: 'Starte die Reaktion.',
        zh: '开始反应。',
        en: 'Start the reaction.'
      },
      goal: s => s.seen.includes('done:0.5:0.05'),
      done: {
        de: 'A ist schnell verbraucht, I steigt auf über drei Viertel und staut sich vor dem langsamen Schritt 2. Jetzt bestimmt Schritt 2 die Geschwindigkeit, mit der P entsteht. Insgesamt dauert es genauso lange wie vorher – es kommt immer auf den langsamsten Schritt an.',
        zh: 'A 很快被消耗，I 上升到四分之三以上，在慢的第 2 步之前堆积。现在由第 2 步决定 P 的生成速度。总时间与之前相同——起决定作用的总是最慢的那一步。',
        en: 'A is used up quickly, I rises to more than three quarters and piles up before the slow step 2. Now step 2 decides how fast P forms. Overall it takes just as long as before – what matters is always the slowest step.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'seq', k1: 0.05, k2: 0.5, restart: true, locked: [] },
      text: {
        de: '**Beispiel SN1:** (CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻\n\n• Schritt 1 (langsam): (CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻\n• Schritt 2 (schnell): (CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH\n\nIm geschwindigkeitsbestimmenden Schritt kommt nur das Halogenalkan vor. Darum gilt v = k · c((CH₃)₃CBr) – die OH⁻-Konzentration spielt keine Rolle. Bei der SN2-Reaktion gibt es nur einen Schritt, an dem beide Teilchen beteiligt sind: v = k · c(CH₃Br) · c(OH⁻).\n\nAus dem gemessenen Geschwindigkeitsgesetz kann man also auf den Mechanismus schließen.',
        zh: '**例子 SN1：**(CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻\n\n• 第 1 步（慢）：(CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻\n• 第 2 步（快）：(CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH\n\n决速步中只有卤代烷参与。所以 v = k · c((CH₃)₃CBr)——OH⁻ 的浓度不起作用。SN2 反应只有一步，两种粒子都参与：v = k · c(CH₃Br) · c(OH⁻)。\n\n因此可以从测得的速率方程推断反应机理。',
        en: '**Example SN1:** (CH₃)₃CBr + OH⁻ → (CH₃)₃COH + Br⁻\n\n• Step 1 (slow): (CH₃)₃C–Br → (CH₃)₃C⁺ + Br⁻\n• Step 2 (fast): (CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH\n\nOnly the haloalkane takes part in the rate-determining step. So v = k · c((CH₃)₃CBr) – the OH⁻ concentration plays no part. The SN2 reaction has just one step, in which both particles take part: v = k · c(CH₃Br) · c(OH⁻).\n\nSo the measured rate law lets you draw conclusions about the mechanism.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist der geschwindigkeitsbestimmende Schritt?', zh: '什么是决速步？', en: 'What is the rate-determining step?' },
          options: [{ de: 'der langsamste Einzelschritt', zh: '最慢的单个步骤', en: 'the slowest individual step' }, { de: 'der erste Einzelschritt', zh: '第一个步骤', en: 'the first individual step' }, { de: 'der Schritt mit der größten Reaktionsenthalpie', zh: '反应焓最大的步骤', en: 'the step with the largest enthalpy of reaction' }],
          answer: 0,
          explain: { de: 'Der langsamste Schritt begrenzt den Durchsatz – egal, ob er am Anfang oder am Ende steht.', zh: '最慢的一步限制了总通量——无论它在开头还是在结尾。', en: 'The slowest step limits the throughput – whether it comes at the beginning or at the end.' }
        },
        {
          q: { de: 'Für eine Reaktion A + B → P misst man v = k · c(A). Was folgt daraus?', zh: '对于反应 A + B → P，测得 v = k · c(A)。由此可得出什么？', en: 'For a reaction A + B → P, v = k · c(A) is measured. What follows from this?' },
          options: [{ de: 'B ist am geschwindigkeitsbestimmenden Schritt nicht beteiligt.', zh: 'B 不参与决速步。', en: 'B does not take part in the rate-determining step.' }, { de: 'B reagiert gar nicht.', zh: 'B 根本不反应。', en: 'B does not react at all.' }, { de: 'Die Reaktion läuft in einem einzigen Schritt ab.', zh: '反应一步完成。', en: 'The reaction runs in a single step.' }],
          answer: 0,
          explain: { de: 'B wird zwar verbraucht, aber erst in einem schnellen späteren Schritt – wie OH⁻ bei der SN1-Reaktion.', zh: 'B 确实被消耗，但是在后面一个快的步骤中——就像 SN1 反应中的 OH⁻。', en: 'B is used up, but only in a fast later step – like OH⁻ in the SN1 reaction.' }
        },
        {
          q: { de: 'In welchem Fall reichert sich das Zwischenprodukt I bei A → I → P stark an?', zh: '在 A → I → P 中，什么情况下中间产物 I 会大量积累？', en: 'In which case does the intermediate I build up strongly in A → I → P?' },
          options: [{ de: 'wenn Schritt 2 viel langsamer ist als Schritt 1', zh: '第 2 步比第 1 步慢得多时', en: 'when step 2 is much slower than step 1' }, { de: 'wenn Schritt 1 viel langsamer ist als Schritt 2', zh: '第 1 步比第 2 步慢得多时', en: 'when step 1 is much slower than step 2' }, { de: 'nie', zh: '永远不会', en: 'never' }],
          answer: 0,
          explain: { de: 'I entsteht schnell, wird aber nur langsam weiterverarbeitet – es staut sich.', zh: 'I 生成得快，但被继续转化得慢——于是堆积起来。', en: 'I forms quickly but is processed only slowly – it piles up.' }
        }
      ]
    }
  ]
});
