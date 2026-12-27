/* M-D08 · Drehimpuls und Drehimpulserhaltung / 角动量与角动量守恒 / Angular momentum and its conservation */
Lab.lesson({
  id: 'M-D08',
  requires: [{ src: 'sims/rot3d.js', module: true }],
  sim: () => Sims.rot3d({ mode: 'spin', dS: 0.8 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'spin', dS: 0.8, spin: false, hideE: true, locked: ['dS', 'push'] },
      text: {
        de: 'Eine Person sitzt auf einem Drehstuhl und hält in jeder Hand eine Hantel von **3 kg**. Die Reibung im Lager wird vernachlässigt. Das Trägheitsmoment von Person und Stuhl ohne Hanteln setzen wir zu 1,5 kg·m² an, also:\n\n<span class="formula">I = 1,5 kg·m² + 2 · 3 kg · d²</span>\n\nd ist der Abstand der Hanteln von der Drehachse. Mit ausgestreckten Armen ist d = 0,8 m und I = 5,34 kg·m².',
        zh: '一个人坐在转椅上，两只手各拿一个 **3 kg** 的哑铃。忽略轴承中的摩擦。设人和椅子（不含哑铃）的转动惯量为 1.5 kg·m²，于是：\n\n<span class="formula">I = 1.5 kg·m² + 2 · 3 kg · d²</span>\n\nd 是哑铃到转轴的距离。手臂伸直时 d = 0.8 m，I = 5.34 kg·m²。',
        en: 'A person sits on a swivel chair holding a dumbbell of **3 kg** in each hand. Friction in the bearing is neglected. We take the moment of inertia of person and chair without dumbbells as 1.5 kg·m², so:\n\n<span class="formula">I = 1.5 kg·m² + 2 · 3 kg · d²</span>\n\nd is the distance of the dumbbells from the axis of rotation. With arms stretched out d = 0.8 m and I = 5.34 kg·m².'
      }
    },
    {
      type: 'task',
      sim: { dS: 0.8, hideE: true, locked: ['dS'] },
      text: {
        de: 'Stoße den Stuhl mit ausgestreckten Armen (d = 0,8 m) an.',
        zh: '在手臂伸直（d = 0.8 m）时推动转椅。',
        en: 'Push the chair with the arms stretched out (d = 0.8 m).'
      },
      goal: s => s.seen.includes('w:8'),
      done: {
        de: 'Der Stuhl dreht sich mit ω = 1,5 1/s. Das Produkt aus Trägheitsmoment und Winkelgeschwindigkeit heißt [[drehimpuls]]: L = I · ω = 5,34 kg·m² · 1,5 1/s = 8,01 kg·m²/s.',
        zh: '转椅以 ω = 1.5 1/s 转动。转动惯量与角速度的乘积叫做[[drehimpuls]]：L = I · ω = 5.34 kg·m² × 1.5 1/s = 8.01 kg·m²/s。',
        en: 'The chair turns with ω = 1.5 1/s. The product of moment of inertia and angular velocity is called [[drehimpuls]]: L = I · ω = 5.34 kg·m² × 1.5 1/s = 8.01 kg·m²/s.'
      }
    },
    {
      type: 'predict',
      sim: { dS: 0.8, spin: true, hideE: true, locked: ['dS', 'push'] },
      text: {
        de: 'Während sich der Stuhl dreht, zieht die Person die Hanteln an die Brust (d = 0,2 m). Niemand stößt den Stuhl an oder bremst ihn. Was passiert mit der Drehung?',
        zh: '转椅转动时，人把哑铃收到胸前（d = 0.2 m）。没有人推动或制动转椅。转动会怎样变化？',
        en: 'While the chair is turning, the person pulls the dumbbells in to the chest (d = 0.2 m). Nobody pushes or brakes the chair. What happens to the rotation?'
      },
      options: [
        { de: 'Sie wird schneller.', zh: '变快。', en: 'It gets faster.' },
        { de: 'Sie wird langsamer.', zh: '变慢。', en: 'It gets slower.' },
        { de: 'Sie bleibt gleich schnell.', zh: '快慢不变。', en: 'It stays just as fast.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { dS: 0.8, spin: true, hideE: true, locked: ['push'] },
      text: {
        de: 'Ziehe die Hanteln während der Drehung langsam bis auf **d = 0,2 m** heran. Beobachte ω und L in den Säulen.',
        zh: '在转动过程中，把哑铃慢慢收到 **d = 0.2 m**。观察柱状图中的 ω 和 L。',
        en: 'While turning, slowly pull the dumbbells in to **d = 0.2 m**. Watch ω and L in the bars.'
      },
      goal: s => s.seen.includes('w:2'),
      done: {
        de: 'Bei d = 0,2 m ist I = 1,74 kg·m² und ω = 4,60 1/s, also gut dreimal so schnell. Der Drehimpuls bleibt aber gleich: L = 1,74 · 4,60 ≈ 8,01 kg·m²/s. Das ist die [[drehimpulserhaltung]]: Wirkt von außen kein Drehmoment, bleibt L = I · ω konstant. Wird I kleiner, wird ω größer.',
        zh: 'd = 0.2 m 时 I = 1.74 kg·m²，ω = 4.60 1/s，转速是原来的三倍多。但角动量不变：L = 1.74 × 4.60 ≈ 8.01 kg·m²/s。这就是[[drehimpulserhaltung]]：没有外力矩作用时，L = I · ω 保持不变。I 变小，ω 就变大。',
        en: 'At d = 0.2 m, I = 1.74 kg·m² and ω = 4.60 1/s, a good three times as fast. But the angular momentum stays the same: L = 1.74 × 4.60 ≈ 8.01 kg·m²/s. This is the [[drehimpulserhaltung]]: if no torque acts from outside, L = I · ω stays constant. If I gets smaller, ω gets larger.'
      }
    },
    {
      type: 'predict',
      sim: { dS: 0.8, spin: true, hideE: true, locked: ['dS', 'push'] },
      text: {
        de: 'Mit ausgestreckten Armen war die Drehenergie E = ½ · I · ω² = 6,0 J. Was gilt für die Drehenergie, nachdem die Hanteln auf d = 0,2 m herangezogen wurden?',
        zh: '手臂伸直时，转动动能 E = ½ · I · ω² = 6.0 J。哑铃收到 d = 0.2 m 之后，转动动能怎样？',
        en: 'With the arms stretched out the rotational energy was E = ½ · I · ω² = 6.0 J. What about the rotational energy after the dumbbells have been pulled in to d = 0.2 m?'
      },
      options: [
        { de: 'Sie ist größer als 6,0 J.', zh: '大于 6.0 J。', en: 'It is larger than 6.0 J.' },
        { de: 'Sie ist genau 6,0 J – Energie bleibt erhalten.', zh: '正好 6.0 J——能量守恒。', en: 'It is exactly 6.0 J – energy is conserved.' },
        { de: 'Sie ist kleiner als 6,0 J.', zh: '小于 6.0 J。', en: 'It is smaller than 6.0 J.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { dS: 0.8, spin: true, reset: true, locked: ['push'] },
      text: {
        de: 'Ziehe die Hanteln noch einmal bis auf d = 0,2 m heran und lies in den Säulen die Energie E ab. Strecke dann die Arme wieder ganz aus (d = 0,8 m) und beobachte ω und E.',
        zh: '再把哑铃收到 d = 0.2 m，从柱状图中读出能量 E。然后再把手臂完全伸直（d = 0.8 m），观察 ω 和 E。',
        en: 'Pull the dumbbells in to d = 0.2 m once more and read the energy E in the bars. Then stretch the arms out fully again (d = 0.8 m) and watch ω and E.'
      },
      goal: s => s.spin && s.dS >= 0.799 && s.seen.includes('w:2'),
      done: {
        de: 'Bei d = 0,2 m ist E = 18,4 J, dreimal so viel wie vorher. Die zusätzlichen 12,4 J stammen aus der **Arbeit der Arme**: Beim Heranziehen müssen sie die Hanteln gegen deren Bestreben, geradeaus weiterzufliegen, nach innen ziehen. Beim Ausstrecken sinken ω und E wieder auf 1,5 1/s und 6,0 J. L blieb die ganze Zeit 8,01 kg·m²/s.',
        zh: 'd = 0.2 m 时 E = 18.4 J，是原来的三倍。多出的 12.4 J 来自**手臂做的功**：收臂时，手臂必须克服哑铃沿直线飞出去的趋势，把它们往里拉。伸开手臂后，ω 和 E 又回到 1.5 1/s 和 6.0 J。L 始终是 8.01 kg·m²/s。',
        en: 'At d = 0.2 m, E = 18.4 J, three times as much as before. The extra 12.4 J come from the **work of the arms**: pulling in, they must pull the dumbbells inwards against their tendency to fly on in a straight line. Stretching out, ω and E drop back to 1.5 1/s and 6.0 J. L stayed 8.01 kg·m²/s all the time.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Der [[drehimpuls]] ist das Gegenstück zum Impuls p = m · v:\n\n<span class="formula">L = I · ω</span>\n\nEinheit: 1 kg·m²/s. Wirkt kein äußeres Drehmoment, bleibt er erhalten ([[drehimpulserhaltung]]), auch wenn sich der Körper verformt:\n\n<span class="formula">I₁ · ω₁ = I₂ · ω₂</span>\n\nBeispiele:\n<ul><li>Eiskunstläufer beginnen eine Pirouette mit ausgestreckten Armen und ziehen sie dann an – sie drehen sich viel schneller.</li><li>Turmspringer machen sich in der Hocke klein, um Salti zu drehen, und strecken sich vor dem Eintauchen, um die Drehung zu bremsen.</li><li>Stürzt der Kern eines massereichen Sterns zu einem Neutronenstern zusammen, schrumpft er von einigen tausend Kilometern auf etwa 20 km Durchmesser und kann sich danach dutzende Male pro Sekunde drehen.</li></ul>',
        zh: '[[drehimpuls]]对应于动量 p = m · v：\n\n<span class="formula">L = I · ω</span>\n\n单位：1 kg·m²/s。没有外力矩作用时，即使物体改变形状，角动量也保持不变（[[drehimpulserhaltung]]）：\n\n<span class="formula">I₁ · ω₁ = I₂ · ω₂</span>\n\n例子：\n<ul><li>花样滑冰运动员伸开手臂开始旋转，然后收拢手臂——转得快得多。</li><li>跳水运动员抱膝团身来做空翻，入水前伸展身体来减慢转动。</li><li>大质量恒星的核心坍缩成中子星时，直径从几千千米缩小到约 20 km，之后每秒可转动几十圈。</li></ul>',
        en: 'The [[drehimpuls]] is the counterpart of momentum p = m · v:\n\n<span class="formula">L = I · ω</span>\n\nUnit: 1 kg·m²/s. If no external torque acts, it is conserved ([[drehimpulserhaltung]]), even if the body changes shape:\n\n<span class="formula">I₁ · ω₁ = I₂ · ω₂</span>\n\nExamples:\n<ul><li>Figure skaters start a pirouette with arms stretched out and then pull them in – they spin much faster.</li><li>Divers tuck up small to turn somersaults and stretch out before entering the water to slow the rotation.</li><li>When the core of a massive star collapses into a neutron star, it shrinks from a few thousand kilometres to about 20 km in diameter and can then spin dozens of times per second.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[drehimpuls]] L = I · ω.</li><li>Ohne äußeres Drehmoment bleibt L konstant: kleineres I → größeres ω.</li><li>Die Drehenergie E = ½ · I · ω² bleibt dabei **nicht** gleich. Beim Heranziehen verrichten die Muskeln Arbeit, E steigt.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[drehimpuls]] L = I · ω。</li><li>没有外力矩时 L 保持不变：I 变小 → ω 变大。</li><li>这时转动动能 E = ½ · I · ω² **并不**保持不变。收臂时肌肉做功，E 增大。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[drehimpuls]] L = I · ω.</li><li>Without an external torque L stays constant: smaller I → larger ω.</li><li>The rotational energy E = ½ · I · ω² does **not** stay the same. Pulling in, the muscles do work and E rises.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Eiskunstläuferin dreht sich zweimal pro Sekunde. Sie zieht die Arme an, ihr Trägheitsmoment sinkt auf ein Drittel. Wie oft dreht sie sich jetzt pro Sekunde (Reibung vernachlässigt)?', zh: '一名花样滑冰运动员每秒转 2 圈。她收拢手臂，转动惯量减小到原来的三分之一。她现在每秒转几圈（忽略摩擦）？', en: 'A figure skater turns twice per second. She pulls in her arms and her moment of inertia drops to a third. How many times per second does she turn now (friction neglected)?' },
          options: [{ de: '6-mal', zh: '6 圈', en: '6 times' }, { de: '2-mal', zh: '2 圈', en: '2 times' }, { de: 'Etwa 3,5-mal', zh: '约 3.5 圈', en: 'About 3.5 times' }],
          answer: 0,
          explain: { de: 'L = I · ω bleibt gleich. Wird I dreimal kleiner, wird ω dreimal größer: 3 · 2 = 6 Umdrehungen pro Sekunde.', zh: 'L = I · ω 不变。I 变为三分之一，ω 就变为三倍：3 × 2 = 每秒 6 圈。', en: 'L = I · ω stays the same. If I becomes three times smaller, ω becomes three times larger: 3 × 2 = 6 turns per second.' }
        },
        {
          q: { de: 'Ein Rad hat I = 0,5 kg·m² und dreht sich mit ω = 4 1/s. Wie groß ist sein Drehimpuls?', zh: '一个轮子 I = 0.5 kg·m²，以 ω = 4 1/s 转动。它的角动量有多大？', en: 'A wheel has I = 0.5 kg·m² and turns with ω = 4 1/s. How large is its angular momentum?' },
          options: [{ de: '2 kg·m²/s', zh: '2 kg·m²/s', en: '2 kg·m²/s' }, { de: '4 kg·m²/s', zh: '4 kg·m²/s', en: '4 kg·m²/s' }, { de: '8 kg·m²/s', zh: '8 kg·m²/s', en: '8 kg·m²/s' }],
          answer: 0,
          explain: { de: 'L = I · ω = 0,5 kg·m² · 4 1/s = 2 kg·m²/s. Die Zahl 4 wäre die Drehenergie in J: E = ½ · 0,5 · 4² = 4 J.', zh: 'L = I · ω = 0.5 kg·m² × 4 1/s = 2 kg·m²/s。4 是以焦耳为单位的转动动能：E = ½ × 0.5 × 4² = 4 J。', en: 'L = I · ω = 0.5 kg·m² × 4 1/s = 2 kg·m²/s. 4 would be the rotational energy in J: E = ½ × 0.5 × 4² = 4 J.' }
        },
        {
          q: { de: 'Warum zieht sich ein Turmspringer für einen Salto in die Hocke?', zh: '跳水运动员做空翻时为什么要抱膝团身？', en: 'Why does a diver tuck up for a somersault?' },
          options: [{ de: 'Sein Trägheitsmoment wird kleiner, also dreht er sich schneller.', zh: '他的转动惯量变小，所以转得更快。', en: 'His moment of inertia gets smaller, so he turns faster.' }, { de: 'Sein Drehimpuls wird größer.', zh: '他的角动量变大。', en: 'His angular momentum gets larger.' }, { de: 'Er fällt dadurch langsamer.', zh: '这样他下落得更慢。', en: 'This makes him fall more slowly.' }],
          answer: 0,
          explain: { de: 'In der Luft wirkt (bezogen auf seinen Schwerpunkt) kein Drehmoment, L bleibt gleich. Die Hocke bringt die Masse näher an die Drehachse, I sinkt und ω steigt. Die Fallbewegung ändert sich dadurch nicht.', zh: '在空中（相对于他的重心）没有力矩作用，L 不变。团身使质量更靠近转轴，I 减小，ω 增大。下落运动不受影响。', en: 'In the air no torque acts (about his centre of mass), L stays the same. Tucking brings the mass closer to the axis, I drops and ω rises. The fall itself is not changed.' }
        },
        {
          q: { de: 'Die Person auf dem Drehstuhl dreht sich mit angezogenen Hanteln und streckt die Arme aus. Was passiert mit der Drehenergie (Reibung vernachlässigt)?', zh: '转椅上的人收着哑铃转动，然后伸开手臂。转动动能会怎样（忽略摩擦）？', en: 'The person on the swivel chair turns with the dumbbells pulled in and stretches out the arms. What happens to the rotational energy (friction neglected)?' },
          options: [{ de: 'Sie nimmt ab.', zh: '减小。', en: 'It decreases.' }, { de: 'Sie nimmt zu.', zh: '增大。', en: 'It increases.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Bei gleichem L ist E = L² / (2 · I). Beim Ausstrecken wird I größer, also E kleiner. Die Arme müssen die nach außen strebenden Hanteln bremsen und nehmen dabei Energie auf.', zh: 'L 不变时 E = L² / (2 · I)。伸开手臂时 I 变大，所以 E 变小。手臂必须拉住向外运动的哑铃，从而吸收了能量。', en: 'For the same L, E = L² / (2 · I). Stretching out makes I larger, so E smaller. The arms must hold back the outward-moving dumbbells and take up energy doing so.' }
        }
      ]
    }
  ]
});
