/* Z-D06 · Elektrolyse quantitativ: die Faraday-Gesetze / 定量电解：法拉第定律 / Quantitative electrolysis: Faraday's laws */
Lab.lesson({
  id: 'Z-D06',
  requires: [{ src: 'sims/echem3d.js', module: true }],
  sim: () => Sims.echem3d({ mode: 'far', el: 'Cu', I: 0.5, t: 10 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'far', el: 'Cu', I: 0.5, t: 10, reset: true, locked: ['el', 'I', 't'] },
      text: {
        de: 'Bei der Elektrolyse einer Kupfersulfat-Lösung scheidet sich am Minuspol (Kathode) Kupfer ab:\n\n<span class="formula">Cu²⁺ + 2 e⁻ → Cu</span>\n\nFür jedes Kupfer-Atom müssen zwei Elektronen durch den Stromkreis fließen. Wie viel Kupfer entsteht, hängt also nur von der Zahl der Elektronen ab – und die berechnet man aus der **Ladung** Q = I · t.\n\nEin Mol Elektronen trägt die Ladung **F = 96 485 C** (Faraday-Konstante).',
        zh: '电解硫酸铜溶液时，负极（阴极）上析出铜：\n\n<span class="formula">Cu²⁺ + 2 e⁻ → Cu</span>\n\n每析出一个铜原子，就必须有两个电子流过电路。所以生成多少铜只取决于电子的数目——而电子数可以由**电荷量** Q = I · t 算出。\n\n1 mol 电子所带的电荷量为 **F = 96 485 C**（法拉第常数）。',
        en: 'In the electrolysis of a copper sulfate solution copper is deposited at the negative pole (cathode):\n\n<span class="formula">Cu²⁺ + 2 e⁻ → Cu</span>\n\nFor every copper atom two electrons must flow through the circuit. So how much copper forms depends only on the number of electrons – and that is calculated from the **charge** Q = I · t.\n\nOne mole of electrons carries the charge **F = 96,485 C** (Faraday constant).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'far', el: 'Cu', I: 0.5, t: 10, locked: ['el'] },
      text: {
        de: 'Stelle I = 1,0 A und t = 30 min ein.',
        zh: '设定 I = 1.0 A，t = 30 min。',
        en: 'Set I = 1.0 A and t = 30 min.'
      },
      goal: s => s.seen.includes('m:Cu:1:30'),
      done: {
        de: 'Q = 1,0 A · 1800 s = 1800 C\nn(e⁻) = Q / F = 1800 C / 96 485 C/mol = 0,01866 mol\nn(Cu) = n(e⁻) / 2 = 0,00933 mol\nm(Cu) = n · M = 0,00933 mol · 63,55 g/mol ≈ 0,593 g\n\nZusammengefasst: <span class="formula">m = M · I · t / (z · F)</span> – die Masse ist proportional zur Ladung (**1. Faraday-Gesetz**).',
        zh: 'Q = 1.0 A · 1800 s = 1800 C\nn(e⁻) = Q / F = 1800 C / 96 485 C/mol = 0.01866 mol\nn(Cu) = n(e⁻) / 2 = 0.00933 mol\nm(Cu) = n · M = 0.00933 mol · 63.55 g/mol ≈ 0.593 g\n\n归纳起来：<span class="formula">m = M · I · t / (z · F)</span>——质量与电荷量成正比（**法拉第第一定律**）。',
        en: 'Q = 1.0 A · 1800 s = 1800 C\nn(e⁻) = Q / F = 1800 C / 96,485 C/mol = 0.01866 mol\nn(Cu) = n(e⁻) / 2 = 0.00933 mol\nm(Cu) = n · M = 0.00933 mol · 63.55 g/mol ≈ 0.593 g\n\nIn short: <span class="formula">m = M · I · t / (z · F)</span> – the mass is proportional to the charge (**Faraday’s first law**).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'far', el: 'Cu', I: 1, t: 30, hideM: true, locked: ['el', 'I', 't'] },
      text: {
        de: 'Jetzt elektrolysiert man mit derselben Ladung (1,0 A, 30 min) eine Silbernitrat-Lösung: Ag⁺ + e⁻ → Ag, M(Ag) = 107,87 g/mol. Wie viel Silber scheidet sich im Vergleich zu Kupfer ab?',
        zh: '现在用同样的电荷量（1.0 A，30 min）电解硝酸银溶液：Ag⁺ + e⁻ → Ag，M(Ag) = 107.87 g/mol。与铜相比，析出多少银？',
        en: 'Now a silver nitrate solution is electrolysed with the same charge (1.0 A, 30 min): Ag⁺ + e⁻ → Ag, M(Ag) = 107.87 g/mol. How much silver is deposited compared with copper?'
      },
      options: [
        { de: 'mehr als dreimal so viel (Masse)', zh: '质量是铜的三倍多', en: 'more than three times as much (mass)' },
        { de: 'genau gleich viel', zh: '完全一样多', en: 'exactly the same' },
        { de: 'halb so viel', zh: '一半', en: 'half as much' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'far', el: 'Cu', I: 1, t: 30, locked: ['I', 't'] },
      text: {
        de: 'Wechsle zur Silbernitrat-Lösung.',
        zh: '换成硝酸银溶液。',
        en: 'Switch to the silver nitrate solution.'
      },
      goal: s => s.seen.includes('m:Ag:1:30'),
      done: {
        de: 'n(Ag) = n(e⁻) = 0,01866 mol, m(Ag) = 0,01866 mol · 107,87 g/mol ≈ 2,01 g – etwa 3,4-mal so viel wie Kupfer. Zwei Gründe: Für ein Silber-Atom braucht man nur ein Elektron (z = 1 statt 2), und ein Silber-Atom ist schwerer.\n\nBei gleicher Ladung verhalten sich die abgeschiedenen Stoffmengen umgekehrt wie die Ionenladungen z: n = Q / (z · F) (**2. Faraday-Gesetz**).',
        zh: 'n(Ag) = n(e⁻) = 0.01866 mol，m(Ag) = 0.01866 mol · 107.87 g/mol ≈ 2.01 g——大约是铜的 3.4 倍。原因有两个：一个银原子只需要一个电子（z = 1 而不是 2），而且银原子更重。\n\n电荷量相同时，析出物质的量与离子电荷数 z 成反比：n = Q / (z · F)（**法拉第第二定律**）。',
        en: 'n(Ag) = n(e⁻) = 0.01866 mol, m(Ag) = 0.01866 mol · 107.87 g/mol ≈ 2.01 g – about 3.4 times as much as copper. Two reasons: one silver atom needs only one electron (z = 1 instead of 2), and a silver atom is heavier.\n\nFor the same charge, the amounts deposited are inversely proportional to the ion charges z: n = Q / (z · F) (**Faraday’s second law**).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Ladung fließt bei 2,0 A in 10 min?', zh: '电流 2.0 A，10 min 内流过多少电荷量？', en: 'What charge flows at 2.0 A in 10 min?' },
          options: [{ de: '1200 C', zh: '1200 C', en: '1200 C' }, { de: '20 C', zh: '20 C', en: '20 C' }, { de: '120 C', zh: '120 C', en: '120 C' }],
          answer: 0,
          explain: { de: 'Q = I · t = 2,0 A · 600 s = 1200 C. Die Zeit muss in Sekunden eingesetzt werden.', zh: 'Q = I · t = 2.0 A · 600 s = 1200 C。时间必须用秒。', en: 'Q = I · t = 2.0 A · 600 s = 1200 C. Time must be in seconds.' }
        },
        {
          q: { de: 'Wie viel Kupfer scheidet eine Ladung von 9648,5 C ab (M = 63,55 g/mol)?', zh: '9648.5 C 的电荷量能析出多少铜（M = 63.55 g/mol）？', en: 'How much copper does a charge of 9648.5 C deposit (M = 63.55 g/mol)?' },
          options: [{ de: 'etwa 3,18 g', zh: '约 3.18 g', en: 'about 3.18 g' }, { de: 'etwa 6,36 g', zh: '约 6.36 g', en: 'about 6.36 g' }, { de: 'etwa 0,64 g', zh: '约 0.64 g', en: 'about 0.64 g' }],
          answer: 0,
          explain: { de: 'n(e⁻) = 0,1 mol, n(Cu) = 0,05 mol, m = 0,05 mol · 63,55 g/mol ≈ 3,18 g.', zh: 'n(e⁻) = 0.1 mol，n(Cu) = 0.05 mol，m = 0.05 mol · 63.55 g/mol ≈ 3.18 g。', en: 'n(e⁻) = 0.1 mol, n(Cu) = 0.05 mol, m = 0.05 mol · 63.55 g/mol ≈ 3.18 g.' }
        },
        {
          q: { de: 'Man verdoppelt die Stromstärke und halbiert die Zeit. Wie ändert sich die abgeschiedene Masse?', zh: '把电流加倍、时间减半。析出的质量如何变化？', en: 'The current is doubled and the time halved. How does the deposited mass change?' },
          options: [{ de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }, { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' }, { de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' }],
          answer: 0,
          explain: { de: 'Entscheidend ist die Ladung Q = I · t: 2 · ½ = 1, also gleich viel.', zh: '起决定作用的是电荷量 Q = I · t：2 · ½ = 1，所以一样多。', en: 'What matters is the charge Q = I · t: 2 · ½ = 1, so the same.' }
        }
      ]
    }
  ]
});
