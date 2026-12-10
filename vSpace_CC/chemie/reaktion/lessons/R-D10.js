/* R-D10 · Halbwertszeit: Reaktionen 0. und 1. Ordnung / 半衰期：零级与一级反应 / Half-life: zero- and first-order reactions */
Lab.lesson({
  id: 'R-D10',
  requires: [{ src: 'sims/kin3d.js', module: true }],
  sim: () => Sims.kin3d({ mode: 'decay', order: 1, n0: 80 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'decay', order: 1, n0: 80, reset: true, locked: ['order', 'n', 'run'] },
      text: {
        de: 'Ein Stoff A zerfällt in einer Reaktion **1. Ordnung**: v = k · c(A). Im Teilchenbild bedeutet das: Jedes A-Teilchen hat in jeder Sekunde dieselbe Wahrscheinlichkeit, sich umzuwandeln – unabhängig davon, wie viele andere noch da sind. Im Modell beträgt sie 10 % pro Sekunde (k = 0,10 s⁻¹).\n\nBeispiele: der Zerfall von Distickstoffpentoxid 2 N₂O₅ → 4 NO₂ + O₂ oder der radioaktive Zerfall.',
        zh: '物质 A 按**一级反应**分解：v = k · c(A)。从粒子的角度看，这意味着：每个 A 粒子每秒发生转化的概率都相同——与还剩多少其他粒子无关。模型中这个概率是每秒 10%（k = 0.10 s⁻¹）。\n\n例如：五氧化二氮的分解 2 N₂O₅ → 4 NO₂ + O₂，或者放射性衰变。',
        en: 'A substance A decays in a **first-order** reaction: v = k · c(A). In terms of particles this means: every A particle has the same probability of changing in each second – no matter how many others are still there. In the model it is 10 % per second (k = 0.10 s⁻¹).\n\nExamples: the decomposition of dinitrogen pentoxide 2 N₂O₅ → 4 NO₂ + O₂, or radioactive decay.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'decay', order: 1, n0: 80, restart: true, locked: ['order', 'n'] },
      text: {
        de: 'Starte die Reaktion mit 80 Teilchen und warte, bis nur noch ein Viertel übrig ist.',
        zh: '用 80 个粒子开始反应，等到只剩四分之一。',
        en: 'Start the reaction with 80 particles and wait until only a quarter is left.'
      },
      goal: s => s.seen.includes('quart:1:80'),
      done: {
        de: 'Nach etwa 7 s ist die Hälfte zerfallen, nach etwa 14 s ist nur noch ein Viertel übrig: In der zweiten Halbwertszeit halbiert sich der Rest noch einmal. Die **Halbwertszeit** ist bei einer Reaktion 1. Ordnung konstant:\n\n<span class="formula">t½ = ln 2 / k = 0,693 / 0,10 s⁻¹ ≈ 6,9 s</span>\n\nWeil der Zerfall zufällig ist, weichen die gemessenen Zeiten etwas davon ab.',
        zh: '大约 7 s 后分解了一半，大约 14 s 后只剩四分之一：在第二个半衰期内剩余部分又减少一半。一级反应的**半衰期**是恒定的：\n\n<span class="formula">t½ = ln 2 / k = 0.693 / 0.10 s⁻¹ ≈ 6.9 s</span>\n\n由于分解是随机的，测得的时间会略有偏差。',
        en: 'After about 7 s half has decayed, after about 14 s only a quarter is left: in the second half-life the rest halves once more. The **half-life** of a first-order reaction is constant:\n\n<span class="formula">t½ = ln 2 / k = 0.693 / 0.10 s⁻¹ ≈ 6.9 s</span>\n\nBecause decay is random, the measured times differ a little from this.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'decay', order: 1, n0: 80, locked: ['order', 'n', 'run'] },
      text: {
        de: 'Man startet dieselbe Reaktion mit nur 40 Teilchen. Wie lange dauert es jetzt, bis die Hälfte zerfallen ist?',
        zh: '用 40 个粒子开始同一个反应。这次要多久才分解一半？',
        en: 'The same reaction is started with only 40 particles. How long does it now take until half has decayed?'
      },
      options: [
        { de: 'wieder etwa 7 s', zh: '仍然大约 7 s', en: 'again about 7 s' },
        { de: 'etwa 3,5 s', zh: '大约 3.5 s', en: 'about 3.5 s' },
        { de: 'etwa 14 s', zh: '大约 14 s', en: 'about 14 s' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'decay', order: 1, n0: 40, restart: true, locked: ['order'] },
      text: {
        de: 'Prüfe es mit 40 Teilchen.',
        zh: '用 40 个粒子验证一下。',
        en: 'Check it with 40 particles.'
      },
      goal: s => s.seen.includes('half:1:40'),
      done: {
        de: 'Die Halbwertszeit hängt bei 1. Ordnung nicht von der Anfangskonzentration ab. Daran erkennt man eine Reaktion 1. Ordnung.',
        zh: '一级反应的半衰期与初始浓度无关。这正是一级反应的标志。',
        en: 'For first order the half-life does not depend on the starting concentration. This is how a first-order reaction is recognised.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'decay', order: 0, n0: 80, restart: true, locked: [] },
      text: {
        de: 'Jetzt eine Reaktion **0. Ordnung**: Pro Sekunde wandeln sich immer 4 Teilchen um, egal wie viele noch da sind. Lass sie mit 80 Teilchen laufen, bis ein Viertel übrig ist.',
        zh: '现在是一个**零级反应**：每秒总是有 4 个粒子发生转化，不论还剩多少。用 80 个粒子运行，直到剩下四分之一。',
        en: 'Now a **zero-order** reaction: 4 particles change every second, however many are left. Run it with 80 particles until a quarter is left.'
      },
      goal: s => s.seen.includes('quart:0:80'),
      done: {
        de: 'Die Kurve ist eine Gerade: v = k ist konstant. Die erste Hälfte braucht 10 s, das nächste Viertel nur noch 5 s – die Halbwertszeit wird immer kürzer: t½ = c₀ / (2k).\n\n0. Ordnung tritt auf, wenn ein Engpass die Geschwindigkeit begrenzt, z. B. wenn alle Plätze auf einer Katalysatoroberfläche besetzt sind (Zerfall von Ammoniak an heißem Wolfram) oder ein Enzym gesättigt ist.',
        zh: '曲线是一条直线：v = k 恒定。前一半需要 10 s，接下来的四分之一只需 5 s——半衰期越来越短：t½ = c₀ / (2k)。\n\n当某个瓶颈限制了速率时会出现零级反应，例如催化剂表面的位置全部被占据（氨在炽热的钨表面分解），或者酶已经饱和。',
        en: 'The curve is a straight line: v = k is constant. The first half takes 10 s, the next quarter only 5 s – the half-life keeps getting shorter: t½ = c₀ / (2k).\n\nZero order occurs when a bottleneck limits the rate, e.g. when all sites on a catalyst surface are occupied (decomposition of ammonia on hot tungsten) or an enzyme is saturated.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Reaktion 1. Ordnung hat t½ = 10 min. Welcher Anteil des Stoffes ist nach 30 min noch übrig?', zh: '某一级反应 t½ = 10 min。30 min 后还剩多少比例的物质？', en: 'A first-order reaction has t½ = 10 min. What fraction of the substance is left after 30 min?' },
          options: [{ de: '1/8', zh: '1/8', en: '1/8' }, { de: '1/3', zh: '1/3', en: '1/3' }, { de: '1/6', zh: '1/6', en: '1/6' }],
          answer: 0,
          explain: { de: '30 min sind drei Halbwertszeiten: ½ · ½ · ½ = 1/8.', zh: '30 min 是三个半衰期：½ · ½ · ½ = 1/8。', en: '30 min are three half-lives: ½ · ½ · ½ = 1/8.' }
        },
        {
          q: { de: 'Bei welcher Reaktionsordnung ist die Halbwertszeit unabhängig von der Anfangskonzentration?', zh: '哪一级反应的半衰期与初始浓度无关？', en: 'For which reaction order is the half-life independent of the starting concentration?' },
          options: [{ de: '1. Ordnung', zh: '一级', en: 'first order' }, { de: '0. Ordnung', zh: '零级', en: 'zero order' }, { de: 'bei beiden', zh: '两者都是', en: 'both' }],
          answer: 0,
          explain: { de: 't½ = ln 2 / k enthält c₀ nicht. Bei 0. Ordnung ist t½ = c₀ / (2k).', zh: 't½ = ln 2 / k 中不含 c₀。零级反应 t½ = c₀ / (2k)。', en: 't½ = ln 2 / k does not contain c₀. For zero order t½ = c₀ / (2k).' }
        },
        {
          q: { de: 'Eine Reaktion 0. Ordnung startet mit doppelter Konzentration. Wie ändert sich die Halbwertszeit?', zh: '零级反应的初始浓度加倍。半衰期如何变化？', en: 'A zero-order reaction starts at twice the concentration. How does the half-life change?' },
          options: [{ de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' }, { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }, { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' }],
          answer: 0,
          explain: { de: 'Die Geschwindigkeit ist konstant; um die doppelte Menge zur Hälfte umzusetzen, braucht man doppelt so lange.', zh: '速率恒定；要转化两倍量的一半，需要两倍的时间。', en: 'The rate is constant; converting half of twice the amount takes twice as long.' }
        }
      ]
    }
  ]
});
