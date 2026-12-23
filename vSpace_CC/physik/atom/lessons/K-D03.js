/* K-D03 · Die Nuklidkarte: das Tal der Stabilität / 核素图：稳定谷 / The chart of nuclides: the valley of stability */
Lab.lesson({
  id: 'K-D03',
  requires: [{ src: 'sims/nuclide3d.js', module: true }],
  sim: () => Sims.nuclide3d({ mode: 'valley', A: 56, Z: 26 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'valley', A: 56, Z: 26, locked: ['A', 'Z'] },
      text: {
        de: 'Auf der [[nuklidkarte|Nuklidkarte]] hat jeder Atomkern ein Feld: nach rechts die Neutronenzahl N, nach hinten die Protonenzahl Z. Kerne mit gleicher Massenzahl A = Z + N heißen **Isobare**.\n\nDie Höhe jeder Säule zeigt, wie viel Energie der Kern mehr hat als das energieärmste Isobar mit demselben A (berechnet mit dem Tröpfchenmodell). Schwarz = stabil, blau = zu viele Neutronen, rot = zu viele Protonen. Die stabilen Kerne bilden den Boden eines Tals: das **Tal der Stabilität**.\n\nGelb markiert: ⁵⁶Fe.',
        zh: '在[[nuklidkarte|核素图]]上，每种原子核占一格：向右是中子数 N，向后是质子数 Z。质量数 A = Z + N 相同的核叫**同量异位素**。\n\n每根柱子的高度表示该核比同一 A 中能量最低的核多出多少能量（用液滴模型计算）。黑色 = 稳定，蓝色 = 中子过多，红色 = 质子过多。稳定核构成一条山谷的谷底：**稳定谷**。\n\n黄色标记：⁵⁶Fe。',
        en: 'On the [[nuklidkarte|chart of nuclides]] every nucleus has a square: the neutron number N to the right, the proton number Z to the back. Nuclei with the same mass number A = Z + N are called **isobars**.\n\nThe height of each column shows how much more energy the nucleus has than the lowest-energy isobar with the same A (calculated with the liquid-drop model). Black = stable, blue = too many neutrons, red = too many protons. The stable nuclei form the floor of a valley: the **valley of stability**.\n\nMarked in yellow: ⁵⁶Fe.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'valley', A: 56, Z: 26, reset: true },
      text: {
        de: 'Suche einen leichten stabilen Kern: Stelle A = 16 und Z = 8 ein (Sauerstoff).',
        zh: '找一个轻的稳定核：设定 A = 16、Z = 8（氧）。',
        en: 'Find a light stable nucleus: set A = 16 and Z = 8 (oxygen).'
      },
      goal: s => s.seen.includes('v:16:8'),
      done: {
        de: '¹⁶O ist stabil und hat N = Z = 8. Bei leichten Kernen liegt das Tal genau auf der gestrichelten Linie N = Z.',
        zh: '¹⁶O 是稳定的，N = Z = 8。对轻核来说，稳定谷正好位于虚线 N = Z 上。',
        en: '¹⁶O is stable and has N = Z = 8. For light nuclei the valley lies exactly on the dashed line N = Z.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'valley', A: 208, Z: 82, hide: true, locked: ['A', 'Z'] },
      text: {
        de: 'Wie ist es bei schweren stabilen Kernen wie Blei-208?',
        zh: '像铅-208 这样的重稳定核又是怎样的？',
        en: 'What about heavy stable nuclei such as lead-208?'
      },
      options: [
        { de: 'Sie haben deutlich mehr Neutronen als Protonen.', zh: '中子明显多于质子。', en: 'They have clearly more neutrons than protons.' },
        { de: 'Sie haben gleich viele Neutronen und Protonen.', zh: '中子数和质子数相等。', en: 'They have equal numbers of neutrons and protons.' },
        { de: 'Sie haben mehr Protonen als Neutronen.', zh: '质子多于中子。', en: 'They have more protons than neutrons.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'valley', A: 56, Z: 26, reset: true },
      text: {
        de: 'Prüfe es: Stelle A = 208 und Z = 82 ein.',
        zh: '验证：设定 A = 208、Z = 82。',
        en: 'Check it: set A = 208 and Z = 82.'
      },
      goal: s => s.seen.includes('v:208:82'),
      done: {
        de: '²⁰⁸Pb: 82 Protonen, aber 126 Neutronen. Das Tal biegt sich von der Linie N = Z weg. Grund: Die Protonen stoßen sich elektrisch ab, und diese Abstoßung reicht durch den ganzen Kern. Die starke Kernkraft wirkt dagegen nur zwischen Nachbarn. Zusätzliche Neutronen verstärken den Zusammenhalt, ohne die Abstoßung zu erhöhen.',
        zh: '²⁰⁸Pb：82 个质子，却有 126 个中子。稳定谷偏离了 N = Z 线。原因：质子之间有电斥力，这种斥力遍及整个核；而强核力只在相邻核子之间起作用。多出的中子增强了结合，却不增加斥力。',
        en: '²⁰⁸Pb: 82 protons but 126 neutrons. The valley bends away from the line N = Z. The reason: the protons repel each other electrically, and this repulsion reaches through the whole nucleus. The strong nuclear force, by contrast, only acts between neighbours. Extra neutrons add to the binding without adding to the repulsion.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'valley', A: 56, Z: 26, reset: true },
      text: {
        de: 'Jetzt ein Kern am blauen Hang: Stelle A = 131 und Z = 53 ein (Iod-131, wird in der Medizin zur Behandlung der Schilddrüse verwendet).',
        zh: '现在看蓝色山坡上的一个核：设定 A = 131、Z = 53（碘-131，医学上用于治疗甲状腺疾病）。',
        en: 'Now a nucleus on the blue slope: set A = 131 and Z = 53 (iodine-131, used in medicine to treat the thyroid).'
      },
      goal: s => s.seen.includes('v:131:53'),
      done: {
        de: '¹³¹I liegt über dem Talboden, es hat zu viele Neutronen. Es zerfällt durch [[betazerfall|β⁻-Zerfall]] zu ¹³¹Xe: Ein Neutron wandelt sich in ein Proton um, dabei entstehen ein Elektron und ein Antineutrino. Z steigt um 1, N sinkt um 1, A bleibt gleich – der Kern rutscht auf seiner Isobarenreihe einen Schritt ins Tal.',
        zh: '¹³¹I 高于谷底，中子过多。它通过[[betazerfall|β⁻ 衰变]]变成 ¹³¹Xe：一个中子转变为质子，同时产生一个电子和一个反中微子。Z 增加 1，N 减少 1，A 不变——核沿着它的同量异位素行向谷底滑下一步。',
        en: '¹³¹I lies above the valley floor; it has too many neutrons. It decays by [[betazerfall|β⁻ decay]] to ¹³¹Xe: a neutron turns into a proton, emitting an electron and an antineutrino. Z rises by 1, N falls by 1, A stays the same – the nucleus slides one step down into the valley along its row of isobars.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'valley', A: 131, Z: 53, locked: ['A', 'Z'] },
      questions: [
        {
          q: { de: 'Ein Kern liegt am roten Hang (zu viele Protonen). Wie wird er stabiler?', zh: '一个核位于红色山坡（质子过多）。它怎样变得更稳定？', en: 'A nucleus lies on the red slope (too many protons). How does it become more stable?' },
          options: [{ de: 'β⁺-Zerfall oder Elektroneneinfang: Ein Proton wird zum Neutron.', zh: 'β⁺ 衰变或电子俘获：一个质子变成中子。', en: 'β⁺ decay or electron capture: a proton becomes a neutron.' }, { de: 'β⁻-Zerfall: Ein Neutron wird zum Proton.', zh: 'β⁻ 衰变：一个中子变成质子。', en: 'β⁻ decay: a neutron becomes a proton.' }, { de: 'Gar nicht, Protonen sind stabil.', zh: '无法变得更稳定，质子是稳定的。', en: 'Not at all, protons are stable.' }],
          answer: 0,
          explain: { de: 'Dabei sinkt Z um 1 und N steigt um 1; A bleibt gleich. Der Kern rutscht von der anderen Seite ins Tal.', zh: 'Z 减少 1，N 增加 1；A 不变。核从另一侧滑入谷底。', en: 'Z falls by 1 and N rises by 1; A stays the same. The nucleus slides into the valley from the other side.' }
        },
        {
          q: { de: 'Was ändert sich beim β⁻-Zerfall NICHT?', zh: 'β⁻ 衰变中什么**不**变？', en: 'What does NOT change in β⁻ decay?' },
          options: [{ de: 'die Massenzahl A', zh: '质量数 A', en: 'the mass number A' }, { de: 'die Ordnungszahl Z', zh: '质子数 Z', en: 'the atomic number Z' }, { de: 'die Neutronenzahl N', zh: '中子数 N', en: 'the neutron number N' }],
          answer: 0,
          explain: { de: 'Ein Neutron wird zum Proton: Die Zahl der Nukleonen bleibt gleich, nur ihre Sorte ändert sich.', zh: '一个中子变成质子：核子总数不变，只是种类改变。', en: 'A neutron becomes a proton: the number of nucleons stays the same, only their kind changes.' }
        },
        {
          q: { de: 'Warum brauchen schwere Kerne mehr Neutronen als Protonen, um stabil zu sein?', zh: '为什么重核需要比质子更多的中子才能稳定？', en: 'Why do heavy nuclei need more neutrons than protons to be stable?' },
          options: [{ de: 'Die elektrische Abstoßung der Protonen wächst stark mit Z; Neutronen binden mit, ohne abzustoßen.', zh: '质子间的电斥力随 Z 急剧增大；中子参与结合却不产生斥力。', en: 'The electric repulsion of the protons grows strongly with Z; neutrons help to bind without repelling.' }, { de: 'Neutronen sind leichter als Protonen.', zh: '中子比质子轻。', en: 'Neutrons are lighter than protons.' }, { de: 'Protonen zerfallen in schweren Kernen.', zh: '质子在重核中会衰变。', en: 'Protons decay in heavy nuclei.' }],
          answer: 0,
          explain: { de: 'Die Abstoßung wirkt zwischen allen Protonenpaaren (≈ Z²), die Kernkraft nur zwischen Nachbarn.', zh: '斥力存在于所有质子对之间（≈ Z²），而核力只在相邻核子之间。', en: 'The repulsion acts between all pairs of protons (≈ Z²), the nuclear force only between neighbours.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'valley', A: 120, Z: 50 },
      text: {
        de: '**Zusammenfassung**\n\n• Die Nuklidkarte ordnet alle Kerne nach N und Z.\n• Stabile Kerne liegen im Tal: leichte bei N = Z, schwere bei N > Z.\n• Neutronenreiche Kerne zerfallen durch β⁻, protonenreiche durch β⁺ oder Elektroneneinfang – jeweils bei gleichem A ins Tal hinunter.\n• Ab Z = 84 ist kein Kern mehr stabil (violett: im Modell β-stabil, in Wirklichkeit α-Strahler).\n\nDas Modell kennt keine Schaleneffekte: In Wirklichkeit gibt es z. B. von Technetium (Z = 43) kein stabiles Isotop, und ¹³¹Xe ist in Wirklichkeit stabil, obwohl das Modell es knapp neben den Talboden setzt.',
        zh: '**小结**\n\n• 核素图按 N 和 Z 排列所有原子核。\n• 稳定核位于谷底：轻核在 N = Z 附近，重核 N > Z。\n• 富中子核发生 β⁻ 衰变，富质子核发生 β⁺ 衰变或电子俘获——都在 A 不变的情况下滑向谷底。\n• 从 Z = 84 起没有稳定核（紫色：模型中对 β 衰变稳定，实际上会发生 α 衰变）。\n\n这个模型不包含壳层效应：实际上，例如锝（Z = 43）没有稳定同位素；而 ¹³¹Xe 实际上是稳定的，尽管模型把它放在紧挨谷底的一侧。',
        en: '**Summary**\n\n• The chart of nuclides arranges all nuclei by N and Z.\n• Stable nuclei lie in the valley: light ones at N = Z, heavy ones at N > Z.\n• Neutron-rich nuclei decay by β⁻, proton-rich ones by β⁺ or electron capture – each time downhill into the valley at constant A.\n• From Z = 84 on no nucleus is stable (violet: β-stable in the model, α emitters in reality).\n\nThe model has no shell effects: in reality, for example, technetium (Z = 43) has no stable isotope, and ¹³¹Xe is stable in reality although the model puts it just beside the valley floor.'
      }
    }
  ]
});
