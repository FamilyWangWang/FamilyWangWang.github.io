/* K-D05 · Zerfallsreihen / 衰变系 / Decay series */
Lab.lesson({
  id: 'K-D05',
  requires: [{ src: 'sims/nuclide3d.js', module: true }],
  sim: () => Sims.nuclide3d({ mode: 'chain', k: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'chain', k: 0, locked: ['k'] },
      text: {
        de: 'Uran-238 ist radioaktiv, aber sehr langlebig: Seine Halbwertszeit beträgt 4,47 Milliarden Jahre, etwa das Alter der Erde. Sein Tochterkern ist selbst radioaktiv, dessen Tochter ebenfalls … Erst nach einer ganzen [[zerfallsreihe|Zerfallsreihe]] entsteht ein stabiler Kern.\n\nDer Ausschnitt der Nuklidkarte zeigt die Kerne dieser Reihe (Z = 82 bis 92). Mit dem Schritt-Regler gehst du sie Zerfall für Zerfall entlang.',
        zh: '铀-238 有放射性，但寿命极长：半衰期为 44.7 亿年，大约等于地球的年龄。它的子核本身也有放射性，子核的子核也是……要经过整个[[zerfallsreihe|衰变系]]才最终得到稳定核。\n\n核素图的这一部分显示该衰变系中的核（Z = 82 到 92）。用“衰变步骤”调节器可以一次一步地沿衰变系前进。',
        en: 'Uranium-238 is radioactive but very long-lived: its half-life is 4.47 billion years, about the age of the Earth. Its daughter nucleus is itself radioactive, and so is the daughter\'s daughter … Only at the end of a whole [[zerfallsreihe|decay series]] is a stable nucleus formed.\n\nThis section of the chart of nuclides shows the nuclei of the series (Z = 82 to 92). With the step control you walk along it one decay at a time.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'chain', k: 0, hide: true, locked: ['k'] },
      text: {
        de: 'Uran-238 (Z = 92) ist ein α-Strahler: Es gibt einen Heliumkern ⁴He (2 Protonen, 2 Neutronen) ab. Welcher Kern entsteht?',
        zh: '铀-238（Z = 92）是 α 放射体：它放出一个氦核 ⁴He（2 个质子、2 个中子）。生成什么核？',
        en: 'Uranium-238 (Z = 92) is an α emitter: it emits a helium nucleus ⁴He (2 protons, 2 neutrons). Which nucleus is formed?'
      },
      options: [
        { de: '²³⁴Th (Z = 90)', zh: '²³⁴Th（Z = 90）', en: '²³⁴Th (Z = 90)' },
        { de: '²³⁶Th (Z = 90)', zh: '²³⁶Th（Z = 90）', en: '²³⁶Th (Z = 90)' },
        { de: '²³⁴Pa (Z = 91)', zh: '²³⁴Pa（Z = 91）', en: '²³⁴Pa (Z = 91)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'chain', k: 0, reset: true },
      text: {
        de: 'Prüfe es: Gehe einen Schritt weiter.',
        zh: '验证：前进一步。',
        en: 'Check it: go one step further.'
      },
      goal: s => s.seen.includes('c:1'),
      done: {
        de: '²³⁸U → ²³⁴Th + ⁴He. Beim [[alphazerfall|α-Zerfall]] sinkt A um 4 und Z um 2; auf der Karte springt der Kern zwei Felder schräg nach vorne links (orangefarbener Pfeil).',
        zh: '²³⁸U → ²³⁴Th + ⁴He。[[alphazerfall|α 衰变]]中 A 减少 4，Z 减少 2；在核素图上，核斜着向左前方跳两格（橙色箭头）。',
        en: '²³⁸U → ²³⁴Th + ⁴He. In [[alphazerfall|α decay]] A drops by 4 and Z by 2; on the chart the nucleus jumps two squares diagonally forwards to the left (orange arrow).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'chain', k: 1, hide: true, locked: ['k'] },
      text: {
        de: 'Thorium-234 ist dagegen ein β⁻-Strahler. Wohin geht es auf der Karte?',
        zh: '钍-234 则是 β⁻ 放射体。它在核素图上往哪里走？',
        en: 'Thorium-234, on the other hand, is a β⁻ emitter. Where does it go on the chart?'
      },
      options: [
        { de: 'Z + 1, N − 1, A bleibt: zu ²³⁴Pa', zh: 'Z + 1，N − 1，A 不变：变为 ²³⁴Pa', en: 'Z + 1, N − 1, A unchanged: to ²³⁴Pa' },
        { de: 'Z − 1, N + 1, A bleibt: zu ²³⁴Ac', zh: 'Z − 1，N + 1，A 不变：变为 ²³⁴Ac', en: 'Z − 1, N + 1, A unchanged: to ²³⁴Ac' },
        { de: 'Z − 2, N − 2: zu ²³⁰Ra', zh: 'Z − 2，N − 2：变为 ²³⁰Ra', en: 'Z − 2, N − 2: to ²³⁰Ra' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'chain', k: 1, reset: true },
      text: {
        de: 'Gehe weiter bis zu Uran-234.',
        zh: '继续前进，直到铀-234。',
        en: 'Go on until you reach uranium-234.'
      },
      goal: s => s.seen.includes('c:3'),
      done: {
        de: 'Zwei β⁻-Zerfälle hintereinander (²³⁴Th → ²³⁴Pa → ²³⁴U) haben Z wieder auf 92 gebracht: Nach einem α- und zwei β⁻-Zerfällen ist wieder Uran entstanden, nur 4 Nukleonen leichter. Beachte die Halbwertszeiten: von gut einer Minute (²³⁴Pa) bis 245 000 Jahre.',
        zh: '连续两次 β⁻ 衰变（²³⁴Th → ²³⁴Pa → ²³⁴U）使 Z 又回到 92：经过一次 α 衰变和两次 β⁻ 衰变后，又得到了铀，只是轻了 4 个核子。注意半衰期：从一分多钟（²³⁴Pa）到 245 000 年。',
        en: 'Two β⁻ decays in a row (²³⁴Th → ²³⁴Pa → ²³⁴U) have brought Z back to 92: after one α and two β⁻ decays, uranium is formed again, just 4 nucleons lighter. Note the half-lives: from just over a minute (²³⁴Pa) to 245,000 years.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'chain', k: 3, reset: true },
      text: {
        de: 'Verfolge die Reihe bis zum Ende.',
        zh: '一直追踪到衰变系的终点。',
        en: 'Follow the series to its end.'
      },
      goal: s => s.seen.includes('c:14'),
      done: {
        de: 'Endstation ist das stabile Blei-206. Unterwegs entsteht auch Radon-222, ein Edelgas mit 3,8 Tagen Halbwertszeit: Es kann aus uranhaltigem Gestein in Keller sickern und ist eine der größten natürlichen Strahlenquellen für den Menschen.',
        zh: '终点是稳定的铅-206。途中还会生成氡-222，一种半衰期 3.8 天的稀有气体：它能从含铀的岩石中渗入地下室，是人类所受天然辐射的最大来源之一。',
        en: 'The end of the line is stable lead-206. On the way radon-222 is formed, a noble gas with a half-life of 3.8 days: it can seep from uranium-bearing rock into cellars and is one of the largest natural sources of radiation for people.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'chain', k: 14, locked: ['k'] },
      questions: [
        {
          q: { de: 'Wie viele α-Zerfälle braucht es von ²³⁸U bis ²⁰⁶Pb?', zh: '从 ²³⁸U 到 ²⁰⁶Pb 需要多少次 α 衰变？', en: 'How many α decays are needed from ²³⁸U to ²⁰⁶Pb?' },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '6', zh: '6', en: '6' }, { de: '32', zh: '32', en: '32' }],
          answer: 0,
          explain: { de: 'Nur α-Zerfälle ändern A, jeweils um 4: (238 − 206) / 4 = 8.', zh: '只有 α 衰变改变 A，每次减少 4：(238 − 206) / 4 = 8。', en: 'Only α decays change A, each by 4: (238 − 206) / 4 = 8.' }
        },
        {
          q: { de: 'Und wie viele β⁻-Zerfälle?', zh: '那么需要多少次 β⁻ 衰变？', en: 'And how many β⁻ decays?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }, { de: '10', zh: '10', en: '10' }],
          answer: 0,
          explain: { de: '8 α-Zerfälle senken Z um 16 auf 76. Blei hat Z = 82, also müssen 6 β⁻-Zerfälle Z wieder um 6 erhöhen.', zh: '8 次 α 衰变使 Z 减少 16，变为 76。铅的 Z = 82，因此需要 6 次 β⁻ 衰变使 Z 再增加 6。', en: '8 α decays lower Z by 16 to 76. Lead has Z = 82, so 6 β⁻ decays must raise Z by 6 again.' }
        },
        {
          q: { de: 'Alle Massenzahlen dieser Reihe lassen beim Teilen durch 4 den Rest 2 (238, 234, 230, …, 206). Warum?', zh: '这个衰变系所有的质量数除以 4 都余 2（238、234、230……206）。为什么？', en: 'All mass numbers in this series leave a remainder of 2 when divided by 4 (238, 234, 230, …, 206). Why?' },
          options: [{ de: 'α ändert A um 4, β gar nicht – der Rest bleibt erhalten.', zh: 'α 衰变使 A 改变 4，β 衰变不改变 A——余数因此保持不变。', en: 'α changes A by 4, β not at all – so the remainder is kept.' }, { de: 'Zufall.', zh: '偶然。', en: 'Coincidence.' }, { de: 'Weil Uran gerade Ordnungszahl hat.', zh: '因为铀的质子数是偶数。', en: 'Because uranium has an even atomic number.' }],
          answer: 0,
          explain: { de: 'Darum gibt es vier Zerfallsreihen: 4n (Thorium), 4n + 1 (Neptunium, in der Natur längst ausgestorben), 4n + 2 (Uran-Radium) und 4n + 3 (Uran-Actinium).', zh: '因此存在四个衰变系：4n（钍系）、4n + 1（镎系，在自然界中早已消失）、4n + 2（铀–镭系）和 4n + 3（铀–锕系）。', en: 'That is why there are four decay series: 4n (thorium), 4n + 1 (neptunium, long extinct in nature), 4n + 2 (uranium–radium) and 4n + 3 (uranium–actinium).' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'chain', k: 14 },
      text: {
        de: '**Zusammenfassung**\n\n• α-Zerfall: A − 4, Z − 2. β⁻-Zerfall: A bleibt, Z + 1.\n• ²³⁸U zerfällt über 14 Schritte (8 α, 6 β⁻) zum stabilen ²⁰⁶Pb.\n• Die Halbwertszeiten reichen von Mikrosekunden (²¹⁴Po) bis Milliarden Jahren (²³⁸U).\n• Die Massenzahlen einer Reihe unterscheiden sich um Vielfache von 4.',
        zh: '**小结**\n\n• α 衰变：A − 4，Z − 2。β⁻ 衰变：A 不变，Z + 1。\n• ²³⁸U 经过 14 步（8 次 α、6 次 β⁻）衰变为稳定的 ²⁰⁶Pb。\n• 半衰期从微秒（²¹⁴Po）到数十亿年（²³⁸U）不等。\n• 同一衰变系中的质量数相差 4 的整数倍。',
        en: '**Summary**\n\n• α decay: A − 4, Z − 2. β⁻ decay: A unchanged, Z + 1.\n• ²³⁸U decays in 14 steps (8 α, 6 β⁻) to stable ²⁰⁶Pb.\n• The half-lives range from microseconds (²¹⁴Po) to billions of years (²³⁸U).\n• The mass numbers within a series differ by multiples of 4.'
      }
    }
  ]
});
