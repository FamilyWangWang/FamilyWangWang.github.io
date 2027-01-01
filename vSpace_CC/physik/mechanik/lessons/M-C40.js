/* M-C40 · Der Mars-Hubschrauber: schnell drehen in dünner Luft / 火星直升机：在稀薄空气中飞快旋转 / The Mars helicopter: spinning fast in thin air */
Lab.lesson({
  id: 'M-C40',
  requires: [{ src: 'sims/marsrotor3d.js', module: true }],
  sim: () => Sims.marsrotor3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'mars', n: 500, locked: ['n'] },
      text: {
        de: 'Der kleine Hubschrauber „Ingenuity“ wog 1,8 kg und flog von 2021 bis 2024 auf dem **Mars**. Die Luft dort ist etwa **60-mal dünner** als bei uns.\n\nUnser Modell hat 60 cm lange Blätter und schwebt auf der Erde bei **500** Umdrehungen je Minute. Der Auftrieb wächst mit der **Dichte** der Luft und mit dem **Quadrat** der Drehzahl. Ortsfaktor: Erde 10 N/kg, Mars 3,7 N/kg. Blätter und Blattwinkel bleiben gleich.',
        zh: '小直升机“机智号”重 1.8 kg，2021 到 2024 年在**火星**上飞行。那里的空气大约比地球上**稀薄 60 倍**。\n\n我们的模型桨叶长 60 cm，在地球上每分钟 **500** 转就能悬停。升力与空气**密度**成正比，并随转速的**平方**增长。重力加速度：地球 10 N/kg，火星 3.7 N/kg。桨叶和桨叶角度不变。',
        en: 'The small helicopter “Ingenuity” had a mass of 1.8 kg and flew on **Mars** from 2021 to 2024. The air there is about **60 times thinner** than ours.\n\nOur model has blades 60 cm long and hovers on Earth at **500** revolutions per minute. The lift grows with the **density** of the air and with the **square** of the rotation rate. Gravitational field strength: Earth 10 N/kg, Mars 3.7 N/kg. Blades and blade angle stay the same.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mars', n: 500, hide: true, locked: ['n'] },
      text: {
        de: 'Wie viele Umdrehungen je Minute braucht derselbe Hubschrauber auf dem **Mars**, um gerade zu schweben?',
        zh: '同一架直升机在**火星**上要刚好悬停，每分钟需要多少转？',
        en: 'How many revolutions per minute does the same helicopter need on **Mars** to just hover?'
      },
      options: [
        { de: 'etwa 2400', zh: '约 2400', en: 'about 2400' },
        { de: 'etwa 11 000', zh: '约 11 000', en: 'about 11,000' },
        { de: 'etwa 30 000', zh: '约 30 000', en: 'about 30,000' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mars', n: 500, reset: true },
      text: {
        de: 'Erhöhe die Drehzahl, bis der Hubschrauber gerade **abhebt**.',
        zh: '提高转速，直到直升机刚好**起飞**。',
        en: 'Increase the rotation rate until the helicopter just **takes off**.'
      },
      goal: s => s.seen.includes('n:2400'),
      done: {
        de: 'Bei **2400**, also knapp fünfmal so schnell wie auf der Erde.\n\nDie Luft ist 60-mal dünner, aber das Gewicht beträgt nur das 0,37-Fache. Gebraucht wird also das 60 · 0,37 ≈ 22-Fache an „Antrieb durch Drehen“. Weil die Drehzahl im **Quadrat** zählt, genügt die Wurzel aus 22, rund 4,7. Die echte Ingenuity drehte sich ungefähr genauso schnell.',
        zh: '在 **2400** 转，将近地球上的五倍。\n\n空气稀薄 60 倍，但重力只有 0.37 倍。所以要靠旋转补上 60 × 0.37 ≈ 22 倍。因为转速以**平方**起作用，只需 22 的平方根，约 4.7 倍。真正的“机智号”转得差不多也这么快。',
        en: 'At **2400**, almost five times as fast as on Earth.\n\nThe air is 60 times thinner, but the weight is only 0.37 times. So rotation has to make up for a factor of 60 · 0.37 ≈ 22. Because the rotation rate counts as a **square**, the square root of 22 is enough, about 4.7. The real Ingenuity spun about as fast.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'blatt', r: 30, hide: true, locked: ['r'] },
      text: {
        de: 'Du baust den Rotor **halb so groß**, alle Maße der Blätter halbiert, Form gleich. Der Hubschrauber wiegt weiter 1,8 kg. Wie schnell müssen die **Blattspitzen** sein, damit er auf dem Mars schwebt?',
        zh: '你把旋翼做成**一半大**，桨叶所有尺寸减半，形状不变。直升机仍重 1.8 kg。要在火星上悬停，**桨尖**速度应是多少？',
        en: 'You build the rotor **half as large**, all dimensions of the blades halved, same shape. The helicopter still has 1.8 kg. How fast must the **blade tips** be so that it hovers on Mars?'
      },
      options: [
        { de: 'genauso schnell wie vorher', zh: '和原来一样', en: 'just as fast as before' },
        { de: 'halb so schnell', zh: '原来的一半', en: 'half as fast' },
        { de: 'doppelt so schnell', zh: '原来的两倍', en: 'twice as fast' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'blatt', r: 60, reset: true },
      text: {
        de: 'Vergleiche Blätter von **30 cm** und **90 cm**. Achte auf die Linie für den Schall.',
        zh: '比较 **30 cm** 和 **90 cm** 的桨叶。注意声速那条线。',
        en: 'Compare blades of **30 cm** and **90 cm**. Watch the line for sound.'
      },
      goal: s => s.seen.includes('r:30') && s.seen.includes('r:90'),
      done: {
        de: '60 cm: 148 m/s. 30 cm: 296 m/s, mit 9420 Umdrehungen je Minute. 90 cm: nur 99 m/s.\n\nHalb so große Blätter haben ein **Viertel** der Fläche. Das muss das Tempo ausgleichen, und es zählt im Quadrat: doppelt so schnell. Damit wären die Spitzen schneller als der **Schall** auf dem Mars, etwa 240 m/s. Dann bricht der Auftrieb ein, und unser Modell gilt nicht mehr. Darum hatte Ingenuity so **große** Blätter.',
        zh: '60 cm：148 m/s。30 cm：296 m/s，每分钟 9420 转。90 cm：只有 99 m/s。\n\n桨叶缩小一半，面积只剩**四分之一**，必须由速度来补偿，而速度以平方起作用：两倍。这样桨尖就会超过火星上的**声速**（约 240 m/s）。那时升力骤减，我们的模型也不再成立。所以“机智号”的桨叶那么**大**。',
        en: '60 cm: 148 m/s. 30 cm: 296 m/s, at 9420 revolutions per minute. 90 cm: only 99 m/s.\n\nBlades half as large have a **quarter** of the area. The speed has to make up for that, and it counts as a square: twice as fast. Then the tips would be faster than **sound** on Mars, about 240 m/s. The lift then breaks down, and our model no longer holds. That is why Ingenuity had such **large** blades.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ort', o: 3, hide: true, locked: ['o'] },
      text: {
        de: 'Auf dem **Mond** wiegt alles nur ein Sechstel, aber es gibt dort praktisch **keine Luft**. Kann der Hubschrauber dort schweben?',
        zh: '在**月球**上，一切只有六分之一重，但那里几乎**没有空气**。直升机能在那里悬停吗？',
        en: 'On the **Moon** everything weighs only a sixth, but there is practically **no air**. Can the helicopter hover there?'
      },
      options: [
        { de: 'Ja, schon bei kleiner Drehzahl.', zh: '能，转得慢也行。', en: 'Yes, even at a low rotation rate.' },
        { de: 'Nein, bei keiner Drehzahl.', zh: '不能，转多快都不行。', en: 'No, at no rotation rate.' },
        { de: 'Ja, wenn er sich schnell genug dreht.', zh: '能，只要转得够快。', en: 'Yes, if it spins fast enough.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ort', o: 0, reset: true },
      text: {
        de: 'Besuche den **Mond** und den Saturnmond **Titan**. Dort ist die Luft viel dichter als bei uns.',
        zh: '去看看**月球**和土星的卫星**土卫六**。土卫六上的空气比地球上密得多。',
        en: 'Visit the **Moon** and Saturn’s moon **Titan**. There the air is much denser than ours.'
      },
      goal: s => s.seen.includes('o:3') && s.seen.includes('o:2'),
      done: {
        de: 'Mond: unmöglich. Ein Rotor drückt Luft nach unten, und sie drückt ihn nach oben. Ohne Luft gibt es nichts zum Abstoßen. Dort helfen nur Raketen, die ihr Gas mitbringen.\n\nTitan: nur etwa **90** Umdrehungen je Minute. Die Luft ist 4,5-mal so dicht, und das Gewicht ist klein. Fliegen ist dort leichter als irgendwo auf der Erde. Die Raumsonde „Dragonfly“ soll das nutzen.',
        zh: '月球：不可能。旋翼把空气往下推，空气把它往上推。没有空气，就没有可以推的东西。那里只能用自带气体的火箭。\n\n土卫六：每分钟只需约 **90** 转。那里的空气密度是地球的 4.5 倍，重力又小。在那里飞行比地球上任何地方都容易。探测器“蜻蜓号”就打算利用这一点。',
        en: 'Moon: impossible. A rotor pushes air down, and the air pushes it up. Without air there is nothing to push against. Only rockets help there, which bring their own gas.\n\nTitan: only about **90** revolutions per minute. The air is 4.5 times as dense, and the weight is small. Flying is easier there than anywhere on Earth. The space probe “Dragonfly” is meant to use this.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ort', o: 1 },
      text: {
        de: '**So löst man solche Aufgaben im Wettbewerb:** Rechne mit **Verhältnissen** statt mit Formeln voller Unbekannter. 1. Wovon hängt der Auftrieb ab? Dichte, Drehzahl im Quadrat. 2. Schreibe auf, um welchen Faktor sich jede Größe ändert. 3. Beim Schweben ist Auftrieb gleich Gewicht. 4. Löse nach dem gesuchten Faktor auf und ziehe die Wurzel.\n\nSo brauchst du weder Blattform noch Blattwinkel zu kennen. Sie sind an beiden Orten gleich und fallen heraus.',
        zh: '**竞赛中这样解这类题：** 用**比例**计算，而不是用充满未知数的公式。1. 升力取决于什么？密度、转速的平方。2. 写出每个量变为几倍。3. 悬停时升力等于重力。4. 解出所求的倍数，再开平方。\n\n这样既不需要知道桨叶形状，也不需要知道桨叶角度。它们在两个地方相同，会被消去。',
        en: '**How to solve such tasks in a competition:** calculate with **ratios** instead of formulas full of unknowns. 1. What does the lift depend on? Density, rotation rate squared. 2. Write down by which factor each quantity changes. 3. When hovering, lift equals weight. 4. Solve for the factor you want and take the square root.\n\nSo you need to know neither blade shape nor blade angle. They are the same in both places and drop out.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Rotor dreht sich in derselben Luft dreimal so schnell. Wie ändert sich sein Auftrieb im Modell?',
            zh: '同一个旋翼在同样的空气中转速变为三倍。模型中升力怎样变化？',
            en: 'A rotor spins three times as fast in the same air. How does its lift change in the model?'
          },
          options: [
            { de: 'dreimal so groß', zh: '三倍', en: 'three times as large' },
            { de: 'neunmal so groß', zh: '九倍', en: 'nine times as large' },
            { de: 'sechsmal so groß', zh: '六倍', en: 'six times as large' }
          ],
          answer: 1,
          explain: { de: 'Die Drehzahl geht im Quadrat ein: 3 · 3 = 9.', zh: '转速以平方起作用：3 × 3 = 9。', en: 'The rotation rate enters as a square: 3 · 3 = 9.' }
        },
        {
          q: {
            de: 'Auf einem Planeten ist das Gewicht wie auf der Erde, die Luft aber viermal so dünn. Welche Drehzahl braucht das Modell dort (Erde: 500)?',
            zh: '某行星上重力与地球相同，但空气稀薄到四分之一。模型在那里需要多大转速（地球：500）？',
            en: 'On a planet the weight is as on Earth, but the air is four times as thin. Which rotation rate does the model need there (Earth: 500)?'
          },
          options: [{ de: '1000', zh: '1000', en: '1000' }, { de: '2000', zh: '2000', en: '2000' }, { de: '250', zh: '250', en: '250' }],
          answer: 0,
          explain: {
            de: 'Ein Viertel der Dichte verlangt das Vierfache im Quadrat, also das Doppelte.',
            zh: '密度四分之一，需要平方为四倍，即转速两倍。',
            en: 'A quarter of the density demands four times in the square, so twice the rate.'
          }
        },
        {
          q: {
            de: 'In einer Kammer auf der Erde wird die Luft so dünn gemacht wie auf dem Mars. Welche Drehzahl braucht der Hubschrauber dort zum Schweben, verglichen mit dem Mars?',
            zh: '在地球上的一个舱室里，把空气抽得和火星上一样稀薄。与在火星上相比，直升机在那里悬停需要多大转速？',
            en: 'In a chamber on Earth the air is made as thin as on Mars. Which rotation rate does the helicopter need to hover there, compared with Mars?'
          },
          options: [{ de: 'dieselbe', zh: '一样', en: 'the same' }, { de: 'eine kleinere', zh: '更小', en: 'a smaller one' }, { de: 'eine größere', zh: '更大', en: 'a larger one' }],
          answer: 2,
          explain: {
            de: 'Auf der Erde wiegt er mehr. Bei echten Tests half darum ein Seil, das nach oben zog.',
            zh: '在地球上它更重。所以真实测试时用一根绳子向上拉着帮忙。',
            en: 'On Earth it weighs more. That is why in real tests a line pulling upwards helped.'
          }
        },
        {
          q: { de: 'Warum kann ein Hubschrauber auf dem Mond nicht fliegen?', zh: '直升机为什么不能在月球上飞？', en: 'Why can a helicopter not fly on the Moon?' },
          options: [
            { de: 'weil die Anziehungskraft zu klein ist', zh: '因为引力太小', en: 'because gravity is too small' },
            { de: 'weil es keine Luft gibt, die er nach unten drücken kann', zh: '因为没有空气可以往下推', en: 'because there is no air it can push down' },
            { de: 'weil sich der Motor dort nicht drehen kann', zh: '因为马达在那里转不了', en: 'because the motor cannot turn there' }
          ],
          answer: 1,
          explain: { de: 'Auftrieb entsteht nur, wenn etwas nach unten gedrückt wird.', zh: '只有把什么东西往下推，才会有升力。', en: 'Lift arises only when something is pushed down.' }
        }
      ]
    }
  ]
});
