/* Z-D04 · Die Nernst-Gleichung und Konzentrationszellen / 能斯特方程与浓差电池 / The Nernst equation and concentration cells */
Lab.lesson({
  id: 'Z-D04',
  requires: [{ src: 'sims/echem3d.js', module: true }],
  sim: () => Sims.echem3d({ mode: 'nernst', el: 'Cu', lgc: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'nernst', el: 'Cu', lgc: 0, reset: true, locked: ['el', 'lgc'] },
      text: {
        de: 'Standardpotentiale gelten nur für c = 1 mol/L. Ist die Lösung verdünnter, ändert sich das Potential. Für eine Metall-Halbzelle M/Mᶻ⁺ gilt bei 25 °C die **Nernst-Gleichung**:\n\n<span class="formula">E = E⁰ + (0,059 V / z) · lg c(Mᶻ⁺)</span>\n\nz ist die Zahl der übertragenen Elektronen. Im Modell sind zwei Kupfer-Halbzellen verbunden. Rechts ist c = 1 mol/L, links kannst du die Konzentration verringern. Solange beide gleich sind, zeigt das Voltmeter 0 V.',
        zh: '标准电极电势只适用于 c = 1 mol/L。溶液更稀时电势会改变。对于金属半电池 M/Mᶻ⁺，在 25 °C 时符合**能斯特方程**：\n\n<span class="formula">E = E⁰ + (0.059 V / z) · lg c(Mᶻ⁺)</span>\n\nz 是转移的电子数。模型中连接了两个铜半电池。右边 c = 1 mol/L，左边的浓度可以调低。只要两边相同，电压表就显示 0 V。',
        en: 'Standard potentials only hold for c = 1 mol/L. If the solution is more dilute, the potential changes. For a metal half-cell M/Mᶻ⁺ at 25 °C the **Nernst equation** holds:\n\n<span class="formula">E = E⁰ + (0.059 V / z) · lg c(Mᶻ⁺)</span>\n\nz is the number of electrons transferred. In the model two copper half-cells are connected. On the right c = 1 mol/L; on the left you can lower the concentration. As long as both are the same, the voltmeter shows 0 V.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'nernst', el: 'Cu', lgc: 0, locked: ['el'] },
      text: {
        de: 'Verdünne die linke Kupfersulfat-Lösung schrittweise bis auf 10⁻⁴ mol/L.',
        zh: '把左边的硫酸铜溶液逐步稀释到 10⁻⁴ mol/L。',
        en: 'Dilute the left copper sulfate solution step by step down to 10⁻⁴ mol/L.'
      },
      goal: s => s.seen.includes('c:Cu:-4'),
      done: {
        de: 'Jede Verdünnung auf ein Zehntel senkt das Potential um 0,059 V / 2 ≈ 0,030 V. Bei 10⁻⁴ mol/L: E = 0,34 V − 4 · 0,0295 V ≈ 0,222 V. Zwischen den Halbzellen liegt jetzt eine Spannung von 0,118 V – obwohl auf beiden Seiten dasselbe Metall ist.',
        zh: '每稀释到原来的十分之一，电势降低 0.059 V / 2 ≈ 0.030 V。在 10⁻⁴ mol/L 时：E = 0.34 V − 4 · 0.0295 V ≈ 0.222 V。两个半电池之间现在有 0.118 V 的电压——尽管两边是同一种金属。',
        en: 'Each dilution to a tenth lowers the potential by 0.059 V / 2 ≈ 0.030 V. At 10⁻⁴ mol/L: E = 0.34 V − 4 · 0.0295 V ≈ 0.222 V. There is now a voltage of 0.118 V between the half-cells – although the metal is the same on both sides.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'nernst', el: 'Cu', lgc: 0, locked: ['el', 'lgc'] },
      text: {
        de: 'Bei Silber (Ag⁺ + e⁻ → Ag) wird nur ein Elektron übertragen. Um wie viel sinkt das Potential, wenn man die Ag⁺-Lösung auf ein Zehntel verdünnt?',
        zh: '银（Ag⁺ + e⁻ → Ag）只转移一个电子。把 Ag⁺ 溶液稀释到十分之一时，电势降低多少？',
        en: 'For silver (Ag⁺ + e⁻ → Ag) only one electron is transferred. By how much does the potential fall when the Ag⁺ solution is diluted to a tenth?'
      },
      options: [
        { de: 'um 0,059 V', zh: '0.059 V', en: 'by 0.059 V' },
        { de: 'um 0,030 V', zh: '0.030 V', en: 'by 0.030 V' },
        { de: 'um 0,118 V', zh: '0.118 V', en: 'by 0.118 V' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'nernst', el: 'Cu', lgc: 0, locked: [] },
      text: {
        de: 'Wechsle zu Silber und verdünne die linke Lösung auf 10⁻¹ mol/L.',
        zh: '换成银，把左边的溶液稀释到 10⁻¹ mol/L。',
        en: 'Switch to silver and dilute the left solution to 10⁻¹ mol/L.'
      },
      goal: s => s.seen.includes('c:Ag:-1'),
      done: {
        de: 'E = 0,80 V − 0,059 V = 0,741 V. Mit z = 1 ist der Effekt doppelt so groß wie bei Kupfer (z = 2).',
        zh: 'E = 0.80 V − 0.059 V = 0.741 V。z = 1 时效应是铜（z = 2）的两倍。',
        en: 'E = 0.80 V − 0.059 V = 0.741 V. With z = 1 the effect is twice as large as for copper (z = 2).'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'nernst', el: 'Cu', lgc: -3, locked: [] },
      text: {
        de: 'Eine Zelle aus zwei gleichen Halbzellen mit verschiedener Konzentration heißt **Konzentrationszelle**. Schließt man sie kurz, läuft sie so lange, bis beide Konzentrationen gleich sind:\n\n• Minuspol ist die **verdünnte** Seite: Kupfer geht in Lösung, c(Cu²⁺) steigt.\n• Pluspol ist die **konzentrierte** Seite: Cu²⁺ wird zu Kupfer, c(Cu²⁺) sinkt.\n\nNach demselben Prinzip arbeitet das pH-Meter: Es misst eine Spannung, die von c(H⁺) abhängt. Für die Wasserstoffelektrode gilt E = 0,059 V · lg c(H⁺) = −0,059 V · pH.',
        zh: '由两个相同但浓度不同的半电池组成的电池叫做**浓差电池**。把它短路，它会一直工作到两边浓度相等：\n\n• 负极是**稀**的一边：铜溶解，c(Cu²⁺) 增大。\n• 正极是**浓**的一边：Cu²⁺ 变成铜，c(Cu²⁺) 减小。\n\npH 计也基于同样的原理：它测量一个与 c(H⁺) 有关的电压。对于氢电极，E = 0.059 V · lg c(H⁺) = −0.059 V · pH。',
        en: 'A cell made of two identical half-cells with different concentrations is called a **concentration cell**. If it is short-circuited, it runs until both concentrations are equal:\n\n• The negative pole is the **dilute** side: copper dissolves, c(Cu²⁺) rises.\n• The positive pole is the **concentrated** side: Cu²⁺ becomes copper, c(Cu²⁺) falls.\n\nThe pH meter works on the same principle: it measures a voltage that depends on c(H⁺). For the hydrogen electrode E = 0.059 V · lg c(H⁺) = −0.059 V · pH.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Konzentrationszelle Cu | Cu²⁺ (0,001 mol/L) ‖ Cu²⁺ (1 mol/L) | Cu. Welche Spannung misst man?', zh: '浓差电池 Cu | Cu²⁺（0.001 mol/L）‖ Cu²⁺（1 mol/L）| Cu。测得的电压是多少？', en: 'Concentration cell Cu | Cu²⁺ (0.001 mol/L) ‖ Cu²⁺ (1 mol/L) | Cu. What voltage is measured?' },
          options: [{ de: 'etwa 0,09 V', zh: '约 0.09 V', en: 'about 0.09 V' }, { de: 'etwa 0,18 V', zh: '约 0.18 V', en: 'about 0.18 V' }, { de: '0 V', zh: '0 V', en: '0 V' }],
          answer: 0,
          explain: { de: 'U = (0,059 V / 2) · lg(1 / 0,001) = 0,0295 V · 3 ≈ 0,089 V.', zh: 'U = (0.059 V / 2) · lg(1 / 0.001) = 0.0295 V · 3 ≈ 0.089 V。', en: 'U = (0.059 V / 2) · lg(1 / 0.001) = 0.0295 V · 3 ≈ 0.089 V.' }
        },
        {
          q: { de: 'Was geschieht mit der Spannung einer Konzentrationszelle, wenn Strom fließt?', zh: '浓差电池有电流通过时，电压会怎样？', en: 'What happens to the voltage of a concentration cell when current flows?' },
          options: [{ de: 'Sie sinkt, bis beide Konzentrationen gleich sind und U = 0.', zh: '降低，直到两边浓度相等、U = 0。', en: 'It falls until both concentrations are equal and U = 0.' }, { de: 'Sie bleibt konstant.', zh: '保持不变。', en: 'It stays constant.' }, { de: 'Sie steigt an.', zh: '升高。', en: 'It rises.' }],
          answer: 0,
          explain: { de: 'Auf der verdünnten Seite steigt c, auf der konzentrierten sinkt c – der Unterschied verschwindet.', zh: '稀的一边 c 增大，浓的一边 c 减小——差别逐渐消失。', en: 'On the dilute side c rises, on the concentrated side c falls – the difference disappears.' }
        },
        {
          q: { de: 'Wie hängt das Potential der Wasserstoffelektrode vom pH-Wert ab (25 °C, 1013 hPa)?', zh: '氢电极的电势与 pH 有什么关系（25 °C，1013 hPa）？', en: 'How does the potential of the hydrogen electrode depend on the pH (25 °C, 1013 hPa)?' },
          options: [{ de: 'Es sinkt um 0,059 V pro pH-Einheit.', zh: 'pH 每升高 1，电势降低 0.059 V。', en: 'It falls by 0.059 V per pH unit.' }, { de: 'Es steigt um 0,059 V pro pH-Einheit.', zh: 'pH 每升高 1，电势升高 0.059 V。', en: 'It rises by 0.059 V per pH unit.' }, { de: 'Es hängt nicht vom pH-Wert ab.', zh: '与 pH 无关。', en: 'It does not depend on the pH.' }],
          answer: 0,
          explain: { de: 'E = 0,059 V · lg c(H⁺) = −0,059 V · pH. Ein höherer pH bedeutet kleineres c(H⁺) und ein niedrigeres Potential.', zh: 'E = 0.059 V · lg c(H⁺) = −0.059 V · pH。pH 越高，c(H⁺) 越小，电势越低。', en: 'E = 0.059 V · lg c(H⁺) = −0.059 V · pH. A higher pH means a smaller c(H⁺) and a lower potential.' }
        }
      ]
    }
  ]
});
