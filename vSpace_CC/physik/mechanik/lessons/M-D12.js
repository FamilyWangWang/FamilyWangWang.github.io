/* M-D12 · Strömungen: Kontinuität und Bernoulli / 流体：连续性方程与伯努利原理 / Flow: continuity and Bernoulli */
Lab.lesson({
  id: 'M-D12',
  requires: [{ src: 'sims/flow3d.js', module: true }],
  sim: () => Sims.flow3d({ mode: 'venturi', v1: 1, ratio: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'venturi', v1: 1, ratio: 1, locked: ['v1', 'ratio'] },
      text: {
        de: 'Wasser fließt durch ein waagerechtes Rohr. Auf dem Rohr stehen drei dünne, oben offene **Steigrohre**: Wie hoch das Wasser darin steigt, zeigt den Druck im Rohr an dieser Stelle.\n\nWir rechnen ohne Reibung: In einem gleichmäßig dicken Rohr steht das Wasser dann in allen Steigrohren gleich hoch (40 cm).',
        zh: '水在一根水平管中流动。管上竖着三根细的、上端开口的**测压管**：管内水柱的高度表示该处管中的压强。\n\n我们忽略摩擦：在粗细均匀的管中，各测压管中的水柱一样高（40 cm）。',
        en: 'Water flows through a horizontal pipe. Three thin **standpipes**, open at the top, stand on the pipe: how high the water rises in them shows the pressure in the pipe at that point.\n\nWe ignore friction: in a pipe of constant width the water then stands equally high in all standpipes (40 cm).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'venturi', v1: 1, ratio: 0.5, hide: 'tempo', locked: ['v1', 'ratio'] },
      text: {
        de: 'Jetzt hat das Rohr in der Mitte eine Engstelle mit halb so großem Querschnitt (A₂ = A₁/2). Vor der Engstelle fließt das Wasser mit 1 m/s. Wasser lässt sich praktisch nicht zusammendrücken. Wie schnell fließt es in der Engstelle?',
        zh: '现在管子中间有一段细管，截面积只有一半（A₂ = A₁/2）。细管前水流速度为 1 m/s。水几乎不可压缩。细管中水流多快？',
        en: 'Now the pipe has a constriction in the middle with half the cross-section (A₂ = A₁/2). Before the constriction the water flows at 1 m/s. Water is practically incompressible. How fast does it flow in the constriction?'
      },
      options: [
        { de: '2 m/s', zh: '2 m/s', en: '2 m/s' },
        { de: '1 m/s', zh: '1 m/s', en: '1 m/s' },
        { de: '0,5 m/s', zh: '0.5 m/s', en: '0.5 m/s' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { mode: 'venturi', v1: 1, ratio: 0.5, hide: true, locked: ['v1', 'ratio'] },
      text: {
        de: 'In jeder Sekunde muss durch jeden Querschnitt gleich viel Wasser fließen, sonst würde es sich irgendwo stauen. Das ist die [[kontinuitaetsgleichung|Kontinuitätsgleichung]]:\n\nA₁ · v₁ = A₂ · v₂\n\nHalber Querschnitt heißt also doppelte Geschwindigkeit: v₂ = 2 m/s. Die Teilchen im Rohr werden vor der Engstelle schneller.',
        zh: '每秒流过每个截面的水量必须相同，否则水会在某处堆积。这就是[[kontinuitaetsgleichung|连续性方程]]：\n\nA₁ · v₁ = A₂ · v₂\n\n截面减半，速度就加倍：v₂ = 2 m/s。管中的粒子在进入细管前加速。',
        en: 'In every second the same amount of water must pass through every cross-section, otherwise it would pile up somewhere. That is the [[kontinuitaetsgleichung|continuity equation]]:\n\nA₁ · v₁ = A₂ · v₂\n\nHalf the cross-section therefore means double the speed: v₂ = 2 m/s. The particles in the pipe speed up before the constriction.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'venturi', v1: 1, ratio: 0.5, hide: true, locked: ['v1', 'ratio'] },
      text: {
        de: 'Das Wasser wird in der Engstelle schneller. Dazu muss eine Kraft es nach vorne beschleunigen – sie kommt vom Druckunterschied. Wie hoch steht das Wasser im mittleren Steigrohr (über der Engstelle) im Vergleich zu den beiden äußeren?',
        zh: '水在细管中变快。要让它向前加速，必须有一个力——它来自压强差。中间测压管（细管上方）中的水柱与两侧的相比有多高？',
        en: 'The water gets faster in the constriction. For that a force must accelerate it forwards – it comes from a pressure difference. How high is the water in the middle standpipe (above the constriction) compared with the two outer ones?'
      },
      options: [
        { de: 'niedriger', zh: '更低', en: 'lower' },
        { de: 'gleich hoch', zh: '一样高', en: 'equally high' },
        { de: 'höher', zh: '更高', en: 'higher' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'venturi', v1: 1, ratio: 1, reset: true, locked: ['v1'] },
      text: {
        de: 'Prüfe es: Stelle die Engstelle A₂/A₁ = 1/2 ein.',
        zh: '验证一下：把细管截面比 A₂/A₁ 调到 1/2。',
        en: 'Check it: set the constriction to A₂/A₁ = 1/2.'
      },
      goal: s => s.seen.includes('v:1:0.5'),
      done: {
        de: 'Das Wasser im mittleren Rohr steht 15,3 cm tiefer. Wo das Wasser schnell fließt, ist der Druck klein. Das beschreibt das [[bernoulli|Gesetz von Bernoulli]]:\n\np + ½ ρ v² = konstant\n\nDer statische Druck p und der Staudruck ½ρv² teilen sich eine feste Summe (Diagramm). Hier: Δp = ½ · 1000 kg/m³ · ((2 m/s)² − (1 m/s)²) = 1500 Pa, das entspricht 15,3 cm Wassersäule.',
        zh: '中间管中的水柱低了 15.3 cm。水流得快的地方，压强小。这就是[[bernoulli|伯努利原理]]：\n\np + ½ ρ v² = 常量\n\n静压 p 与动压 ½ρv² 之和固定（见图）。这里：Δp = ½ · 1000 kg/m³ · ((2 m/s)² − (1 m/s)²) = 1500 Pa，相当于 15.3 cm 水柱。',
        en: 'The water in the middle pipe stands 15.3 cm lower. Where the water flows fast, the pressure is low. This is described by [[bernoulli|Bernoulli\'s law]]:\n\np + ½ ρ v² = constant\n\nThe static pressure p and the dynamic pressure ½ρv² share a fixed sum (diagram). Here: Δp = ½ · 1000 kg/m³ · ((2 m/s)² − (1 m/s)²) = 1500 Pa, which is a water column of 15.3 cm.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'venturi', v1: 1, ratio: 0.5, hide: true, locked: ['v1', 'ratio'] },
      questions: [
        {
          q: {
            de: 'Die Engstelle bleibt bei A₂/A₁ = 1/2. Nun verdoppelt man die Geschwindigkeit v₁ vor der Engstelle. Wie ändert sich der Höhenunterschied Δh zwischen äußerem und mittlerem Steigrohr? (Ohne Reibung.)',
            zh: '细管截面比仍为 A₂/A₁ = 1/2。现在把细管前的流速 v₁ 加倍。外侧与中间测压管的高度差 Δh 如何变化？（忽略摩擦。）',
            en: 'The constriction stays at A₂/A₁ = 1/2. Now the speed v₁ before the constriction is doubled. How does the height difference Δh between the outer and the middle standpipe change? (No friction.)'
          },
          options: [
            { de: 'Er wird 4-mal so groß.', zh: '变为 4 倍。', en: 'It becomes 4 times as large.' },
            { de: 'Er wird doppelt so groß.', zh: '变为 2 倍。', en: 'It doubles.' },
            { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
          ],
          answer: 0,
          explain: {
            de: 'v₂ = 2v₁, also Δp = ½ρ(4v₁² − v₁²) = 1,5 ρ v₁². Δp und damit Δh wachsen mit v₁²: doppelte Geschwindigkeit, vierfacher Unterschied.',
            zh: 'v₂ = 2v₁，所以 Δp = ½ρ(4v₁² − v₁²) = 1.5 ρ v₁²。Δp 以及 Δh 与 v₁² 成正比：速度加倍，高度差变为 4 倍。',
            en: 'v₂ = 2v₁, so Δp = ½ρ(4v₁² − v₁²) = 1.5 ρ v₁². Δp and therefore Δh grow with v₁²: double the speed, four times the difference.'
          }
        }
      ]
    },
    {
      type: 'task',
      sim: { mode: 'venturi', v1: 1, ratio: 0.5, reset: true },
      text: {
        de: 'Miss nach: Stelle bei A₂/A₁ = 1/2 die Geschwindigkeiten 0,75 m/s und 1,5 m/s ein und vergleiche Δh.',
        zh: '测量验证：在 A₂/A₁ = 1/2 时，分别设定流速 0.75 m/s 和 1.5 m/s，比较 Δh。',
        en: 'Measure it: at A₂/A₁ = 1/2 set the speeds 0.75 m/s and 1.5 m/s and compare Δh.'
      },
      goal: s => s.seen.includes('v:0.75:0.5') && s.seen.includes('v:1.5:0.5'),
      done: {
        de: 'Δh = 8,6 cm bei 0,75 m/s und 34,4 cm bei 1,5 m/s – genau das Vierfache. Auf diese Weise misst ein **Venturi-Rohr** die Strömungsgeschwindigkeit: Aus dem Druckunterschied folgt v.',
        zh: '0.75 m/s 时 Δh = 8.6 cm，1.5 m/s 时 Δh = 34.4 cm——正好 4 倍。**文丘里管**就是这样测量流速的：由压强差算出 v。',
        en: 'Δh = 8.6 cm at 0.75 m/s and 34.4 cm at 1.5 m/s – exactly four times as much. This is how a **Venturi tube** measures flow speed: v follows from the pressure difference.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'venturi', v1: 1, ratio: 0.5, locked: ['v1', 'ratio'] },
      questions: [
        {
          q: {
            de: 'Zwei Blätter Papier hängen parallel mit 2 cm Abstand herunter. Du bläst kräftig zwischen sie hinein. Was passiert?',
            zh: '两张纸平行下垂，相距 2 cm。你用力向两张纸之间吹气。会发生什么？',
            en: 'Two sheets of paper hang down parallel, 2 cm apart. You blow hard between them. What happens?'
          },
          options: [
            { de: 'Sie bewegen sich aufeinander zu.', zh: '它们互相靠拢。', en: 'They move towards each other.' },
            { de: 'Sie werden auseinandergedrückt.', zh: '它们被吹开。', en: 'They are pushed apart.' },
            { de: 'Sie bleiben, wo sie sind.', zh: '它们保持不动。', en: 'They stay where they are.' }
          ],
          answer: 0,
          explain: {
            de: 'Zwischen den Blättern strömt die Luft schnell, ihr Druck ist dort kleiner als der ruhende Luftdruck außen. Der äußere Druck schiebt die Blätter zusammen.',
            zh: '两纸之间空气流速大，压强小于外侧静止空气的压强。外侧压强把两张纸推到一起。',
            en: 'Between the sheets the air flows fast, so its pressure there is lower than that of the still air outside. The outside pressure pushes the sheets together.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'venturi', v1: 1.5, ratio: 0.5 },
      text: {
        de: '**Zusammenfassung**\n\n• Kontinuität: A · v = konstant – wo das Rohr eng ist, fließt es schnell.\n• Bernoulli: p + ½ρv² = konstant – wo es schnell fließt, ist der Druck klein.\n• Δp wächst mit v².\n\nAnwendungen: Venturi-Rohr, Zerstäuber, Wasserstrahlpumpe – und die Tragfläche eines Flugzeugs (nächste Lektion).',
        zh: '**小结**\n\n• 连续性：A · v = 常量——管细处流得快。\n• 伯努利：p + ½ρv² = 常量——流得快处压强小。\n• Δp 随 v² 增大。\n\n应用：文丘里管、喷雾器、水流抽气泵——以及飞机机翼（下一课）。',
        en: '**Summary**\n\n• Continuity: A · v = constant – where the pipe is narrow, the flow is fast.\n• Bernoulli: p + ½ρv² = constant – where the flow is fast, the pressure is low.\n• Δp grows with v².\n\nApplications: Venturi tube, atomiser, water-jet pump – and the wing of an aeroplane (next lesson).'
      }
    }
  ]
});
