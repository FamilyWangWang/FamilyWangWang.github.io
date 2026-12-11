/* Q-D08 · Das Elektron im Kasten / 势阱中的电子 / The electron in a box */
Lab.lesson({
  id: 'Q-D08',
  requires: [{ src: 'sims/qbox3d.js', module: true }],
  sim: () => Sims.qbox3d({ mode: 'box1', L: 0.6, n: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'box1', L: 0.6, n: 1, locked: ['L', 'n'] },
      text: {
        de: 'Ein Elektron ist zwischen zwei unendlich hohen Wänden eingesperrt, Abstand L = 0,6 nm. Seine [[wellenfunktion|Wellenfunktion]] ψ muss an den Wänden null sein, denn außerhalb kann es nicht sein. Es passen also nur **stehende Wellen** hinein: λ = 2L/n mit n = 1, 2, 3, …\n\nMit p = h/λ und E = p²/(2m) folgt\n\nE_n = n² · h² / (8 m L²) = 0,376 eV · n² / (L in nm)²\n\nOben siehst du ψ, darunter |ψ|² (die Aufenthaltswahrscheinlichkeit), unten die Orte, an denen das Elektron bei 60 Messungen gefunden wurde.',
        zh: '一个电子被关在两堵无限高的墙之间，间距 L = 0.6 nm。它的[[wellenfunktion|波函数]] ψ 在墙处必须为零，因为电子不可能在墙外。因此只有**驻波**能放进去：λ = 2L/n，n = 1, 2, 3, …\n\n由 p = h/λ 和 E = p²/(2m) 得\n\nE_n = n² · h² / (8 m L²) = 0.376 eV · n² / (L 以 nm 计)²\n\n上面是 ψ，下面是 |ψ|²（概率密度），最下面是 60 次测量中发现电子的位置。',
        en: 'An electron is trapped between two infinitely high walls, a distance L = 0.6 nm apart. Its [[wellenfunktion|wave function]] ψ must be zero at the walls, because it cannot be outside. So only **standing waves** fit: λ = 2L/n with n = 1, 2, 3, …\n\nWith p = h/λ and E = p²/(2m) this gives\n\nE_n = n² · h² / (8 m L²) = 0.376 eV · n² / (L in nm)²\n\nAt the top you see ψ, below it |ψ|² (the probability density), and at the bottom the places where the electron was found in 60 measurements.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'box1', L: 0.6, n: 1, reset: true, locked: ['L'] },
      text: {
        de: 'Gehe zu den angeregten Zuständen n = 2 und n = 3.',
        zh: '依次查看激发态 n = 2 和 n = 3。',
        en: 'Go to the excited states n = 2 and n = 3.'
      },
      goal: s => s.seen.includes('b:0.6:2') && s.seen.includes('b:0.6:3'),
      done: {
        de: 'E₁ = 1,04 eV, E₂ = 4,18 eV, E₃ = 9,40 eV: Die Energie wächst mit n². Der Zustand n hat n − 1 Knoten im Innern. Bei n = 2 wird das Elektron in der Mitte **nie** gefunden – obwohl es sich in beiden Hälften aufhält.',
        zh: 'E₁ = 1.04 eV，E₂ = 4.18 eV，E₃ = 9.40 eV：能量随 n² 增长。状态 n 内部有 n − 1 个节点。n = 2 时，电子**从不**在中间被发现——尽管它在两半中都会出现。',
        en: 'E₁ = 1.04 eV, E₂ = 4.18 eV, E₃ = 9.40 eV: the energy grows with n². State n has n − 1 nodes inside. For n = 2 the electron is **never** found in the middle – although it is present in both halves.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'box1', L: 0.6, n: 1, hide: true, locked: ['L', 'n'] },
      text: {
        de: 'Der Kasten wird auf die halbe Breite verkleinert (L = 0,3 nm statt 0,6 nm). Was passiert mit der Grundzustandsenergie E₁?',
        zh: '把势阱宽度减半（L = 0.3 nm 而不是 0.6 nm）。基态能量 E₁ 会怎样？',
        en: 'The box is made half as wide (L = 0.3 nm instead of 0.6 nm). What happens to the ground-state energy E₁?'
      },
      options: [
        { de: 'Sie wird 4-mal so groß.', zh: '变为 4 倍。', en: 'It becomes 4 times as large.' },
        { de: 'Sie wird doppelt so groß.', zh: '变为 2 倍。', en: 'It doubles.' },
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'box1', L: 0.6, n: 1, reset: true, locked: ['n'] },
      text: {
        de: 'Prüfe es: Stelle L = 0,3 nm ein.',
        zh: '验证：把 L 调到 0.3 nm。',
        en: 'Check it: set L = 0.3 nm.'
      },
      goal: s => s.seen.includes('b:0.3:1'),
      done: {
        de: 'E₁ = 4,18 eV statt 1,04 eV: E ∝ 1/L². Je enger das Elektron eingesperrt ist, desto kürzer muss die Welle sein und desto größer ist seine Energie. Auch der Grundzustand hat nie die Energie null – ein eingesperrtes Teilchen kann nicht ruhen (das passt zur Unschärferelation).',
        zh: 'E₁ = 4.18 eV，而不是 1.04 eV：E ∝ 1/L²。电子被关得越紧，波长就必须越短，能量也越大。即使是基态，能量也从不为零——被约束的粒子不可能静止（这与不确定性原理相符）。',
        en: 'E₁ = 4.18 eV instead of 1.04 eV: E ∝ 1/L². The more tightly the electron is confined, the shorter its wave must be and the greater its energy. Even the ground state never has zero energy – a confined particle cannot be at rest (this fits the uncertainty principle).'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'box1', L: 0.6, n: 2, locked: ['L', 'n'] },
      questions: [
        {
          q: { de: 'L = 0,6 nm. Welche Energie hat ein Photon, das beim Übergang von n = 2 nach n = 1 ausgesandt wird?', zh: 'L = 0.6 nm。从 n = 2 跃迁到 n = 1 时发出的光子能量是多少？', en: 'L = 0.6 nm. What is the energy of the photon emitted in the transition from n = 2 to n = 1?' },
          options: [{ de: '3,13 eV', zh: '3.13 eV', en: '3.13 eV' }, { de: '4,18 eV', zh: '4.18 eV', en: '4.18 eV' }, { de: '1,04 eV', zh: '1.04 eV', en: '1.04 eV' }],
          answer: 0,
          explain: { de: 'E_Photon = E₂ − E₁ = 4,18 eV − 1,04 eV = 3,13 eV (rechne mit ungerundeten Werten: 3 · 1,044 eV).', zh: 'E光子 = E₂ − E₁ = 4.18 eV − 1.04 eV = 3.13 eV（用未取整的值计算：3 × 1.044 eV）。', en: 'E_photon = E₂ − E₁ = 4.18 eV − 1.04 eV = 3.13 eV (using unrounded values: 3 · 1.044 eV).' }
        },
        {
          q: { de: 'Farbstoffmoleküle mit langen Ketten aus abwechselnden Doppelbindungen wirken für ihre Elektronen wie ein Kasten. Was passiert, wenn die Kette länger wird?', zh: '含有长共轭双键链的染料分子对其电子而言像一个势阱。链变长时会怎样？', en: 'Dye molecules with long chains of alternating double bonds act like a box for their electrons. What happens when the chain gets longer?' },
          options: [{ de: 'Die Niveauabstände werden kleiner, absorbiert wird längerwelliges Licht.', zh: '能级间距变小，吸收波长更长的光。', en: 'The level spacing gets smaller; longer-wavelength light is absorbed.' }, { de: 'Die Niveauabstände werden größer, absorbiert wird kurzwelliges Licht.', zh: '能级间距变大，吸收波长更短的光。', en: 'The level spacing gets larger; shorter-wavelength light is absorbed.' }, { de: 'Nichts, die Energie hängt nicht von L ab.', zh: '没有变化，能量与 L 无关。', en: 'Nothing, the energy does not depend on L.' }],
          answer: 0,
          explain: { de: 'E ∝ 1/L²: Ein längerer Kasten hat enger beieinanderliegende Niveaus. Deshalb ist z. B. β-Carotin (lange Kette) orange: Es verschluckt Blau.', zh: 'E ∝ 1/L²：势阱越长，能级越密。所以例如 β-胡萝卜素（长链）呈橙色：它吸收蓝光。', en: 'E ∝ 1/L²: a longer box has more closely spaced levels. That is why, for example, β-carotene (long chain) is orange: it absorbs blue.' }
        },
        {
          q: { de: 'Wie viele Knoten (im Innern) hat die Wellenfunktion für n = 5?', zh: 'n = 5 的波函数（内部）有多少个节点？', en: 'How many nodes (inside) does the wave function for n = 5 have?' },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
          answer: 0,
          explain: { de: 'n halbe Wellenlängen passen in den Kasten; dazwischen liegen n − 1 Knoten.', zh: '势阱中放得下 n 个半波长，其间有 n − 1 个节点。', en: 'n half wavelengths fit in the box; between them there are n − 1 nodes.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'box1', L: 0.6, n: 3 },
      text: {
        de: '**Zusammenfassung**\n\n• Ein eingesperrtes Teilchen hat nur bestimmte, **gequantelte** Energien: E_n = n² · h²/(8mL²).\n• E wächst mit n² und mit 1/L².\n• Der Grundzustand hat die Energie E₁ > 0, der Zustand n hat n − 1 Knoten.\n• |ψ|² gibt an, wo man das Teilchen bei vielen Messungen findet.',
        zh: '**小结**\n\n• 被约束的粒子只有某些**量子化**的能量：E_n = n² · h²/(8mL²)。\n• E 随 n² 和 1/L² 增大。\n• 基态能量 E₁ > 0，状态 n 有 n − 1 个节点。\n• |ψ|² 表示多次测量时粒子在何处被发现。',
        en: '**Summary**\n\n• A confined particle has only certain **quantised** energies: E_n = n² · h²/(8mL²).\n• E grows with n² and with 1/L².\n• The ground state has energy E₁ > 0; state n has n − 1 nodes.\n• |ψ|² tells you where the particle is found in many measurements.'
      }
    }
  ]
});
