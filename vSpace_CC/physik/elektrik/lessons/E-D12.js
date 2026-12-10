/* E-D12 · Magnetfeld einer Spule und Erdmagnetfeld / 通电线圈的磁场与地磁场 / The field of a coil and Earth's magnetic field */
Lab.lesson({
  id: 'E-D12',
  requires: [{ src: 'sims/fields3d.js', module: true }],
  sim: () => Sims.fields3d({ mode: 'coil', I: 0, N: 100, l: 0.3, rev: false }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'coil', I: 0, N: 100, l: 0.3, rev: false, locked: ['I', 'N', 'l', 'rev'] },
      text: {
        de: 'Ein Kompass zeigt nach Norden, weil ihn das [[erdmagnetfeld|Erdmagnetfeld]] ausrichtet. Für die Nadel zählt nur sein waagerechter Teil, die Horizontalkomponente: In Deutschland ist B_h ≈ 20 µT (Mikrotesla).\n\nDer Kompass steht in der Mitte einer langen [[spule|Spule]]. Ihre Achse zeigt genau von West nach Ost, also quer zum Erdfeld. Noch fließt kein Strom.',
        zh: '指南针指向北方，是因为[[erdmagnetfeld|地磁场]]使它定向。对磁针起作用的只有地磁场的水平部分——水平分量：在德国 B_h ≈ 20 µT（微特斯拉）。\n\n指南针放在一个长[[spule|线圈]]的中央。线圈的轴正好沿西—东方向，即与地磁场垂直。现在还没有电流。',
        en: 'A compass points north because [[erdmagnetfeld|Earth\'s magnetic field]] lines it up. Only its horizontal part matters for the needle, the horizontal component: in Germany B_h ≈ 20 µT (microtesla).\n\nThe compass stands in the middle of a long [[spule|coil]]. Its axis points exactly from west to east, at right angles to Earth\'s field. No current is flowing yet.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'coil', I: 0, N: 100, l: 0.3, rev: false, reset: true, locked: ['N', 'l', 'rev'] },
      text: {
        de: 'Schalte einen Strom von I = 20 mA ein (N = 100 Windungen, l = 30 cm). Beobachte die Kompassnadel.',
        zh: '接通 I = 20 mA 的电流（N = 100 匝，l = 30 cm）。观察磁针。',
        en: 'Switch on a current of I = 20 mA (N = 100 turns, l = 30 cm). Watch the compass needle.'
      },
      goal: s => s.seen.includes('c:100:0.3:20'),
      done: {
        de: 'Die Nadel dreht sich um φ = 22,7° nach Osten. Im Innern der Spule herrscht ein fast gleichmäßiges Magnetfeld längs der Achse, hier B_Spule = 8,4 µT. Die Nadel stellt sich in Richtung der **Summe** beider Felder ein (Diagramm):\n\ntan φ = B_Spule / B_h',
        zh: '磁针向东偏转 φ = 22.7°。线圈内部沿轴线有近似均匀的磁场，这里 B_线圈 = 8.4 µT。磁针指向两个磁场的**合场**方向（见图）：\n\ntan φ = B_线圈 / B_h',
        en: 'The needle turns by φ = 22.7° towards the east. Inside the coil there is an almost uniform magnetic field along the axis, here B_coil = 8.4 µT. The needle lines up with the **sum** of both fields (diagram):\n\ntan φ = B_coil / B_h'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'coil', I: 20, N: 100, l: 0.3, rev: false, hide: true, locked: ['I', 'N', 'l', 'rev'] },
      text: {
        de: 'Man nimmt eine Spule gleicher Länge (30 cm) mit doppelt so vielen Windungen (N = 200), der Strom bleibt 20 mA. Wie groß wird das Feld B_Spule im Innern?',
        zh: '换一个同样长（30 cm）但匝数加倍（N = 200）的线圈，电流仍为 20 mA。线圈内的磁场 B_线圈 变成多大？',
        en: 'A coil of the same length (30 cm) with twice as many turns (N = 200) is used; the current stays at 20 mA. How large does the field B_coil inside become?'
      },
      options: [
        { de: 'doppelt so groß: 16,8 µT', zh: '加倍：16.8 µT', en: 'twice as large: 16.8 µT' },
        { de: 'gleich: 8,4 µT', zh: '不变：8.4 µT', en: 'the same: 8.4 µT' },
        { de: 'halb so groß: 4,2 µT', zh: '减半：4.2 µT', en: 'half as large: 4.2 µT' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'coil', I: 20, N: 100, l: 0.3, rev: false, reset: true, locked: ['I', 'l', 'rev'] },
      text: {
        de: 'Prüfe es: Wähle N = 200.',
        zh: '验证：选择 N = 200。',
        en: 'Check it: choose N = 200.'
      },
      goal: s => s.seen.includes('c:200:0.3:20'),
      done: {
        de: 'B_Spule = 16,8 µT – doppelt so groß. Jede Windung trägt ihren Teil zum Feld bei. Der Winkel wächst aber nur von 22,7° auf 40,0°, denn verdoppelt wird tan φ, nicht φ.',
        zh: 'B_线圈 = 16.8 µT——加倍了。每一匝都为磁场作出贡献。但偏角只从 22.7° 增加到 40.0°，因为加倍的是 tan φ，而不是 φ。',
        en: 'B_coil = 16.8 µT – twice as large. Every turn contributes its share of the field. The angle, however, only grows from 22.7° to 40.0°, because it is tan φ that doubles, not φ.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'coil', I: 20, N: 100, l: 0.3, rev: false, hide: true, locked: ['I', 'N', 'l', 'rev'] },
      text: {
        de: 'Wieder N = 100 und I = 20 mA. Nun schiebt man die Windungen auf die halbe Länge zusammen (l = 15 cm statt 30 cm). Wie ändert sich B_Spule?',
        zh: '仍是 N = 100、I = 20 mA。现在把线圈压缩到一半长度（l = 15 cm 而不是 30 cm）。B_线圈 如何变化？',
        en: 'Again N = 100 and I = 20 mA. Now the turns are pushed together to half the length (l = 15 cm instead of 30 cm). How does B_coil change?'
      },
      options: [
        { de: 'Es verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Es bleibt gleich, die Windungszahl ist ja dieselbe.', zh: '不变，因为匝数相同。', en: 'It stays the same, the number of turns is unchanged.' },
        { de: 'Es halbiert sich.', zh: '减半。', en: 'It halves.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'coil', I: 20, N: 100, l: 0.3, rev: false, reset: true, locked: ['I', 'N', 'rev'] },
      text: {
        de: 'Prüfe es: Wähle l = 15 cm.',
        zh: '验证：选择 l = 15 cm。',
        en: 'Check it: choose l = 15 cm.'
      },
      goal: s => s.seen.includes('c:100:0.15:20'),
      done: {
        de: 'Wieder 16,8 µT. Es kommt auf die Windungen **pro Länge** an. Für eine lange Spule gilt:\n\nB = μ₀ · N · I / l\n\nmit der magnetischen Feldkonstante μ₀ = 4π · 10⁻⁷ T·m/A. Das Feld hängt nicht vom Durchmesser der Spule ab.',
        zh: '又是 16.8 µT。关键是**单位长度的匝数**。对长线圈：\n\nB = μ₀ · N · I / l\n\n其中真空磁导率 μ₀ = 4π × 10⁻⁷ T·m/A。磁场与线圈直径无关。',
        en: 'Again 16.8 µT. What matters is the number of turns **per length**. For a long coil:\n\nB = μ₀ · N · I / l\n\nwith the magnetic constant μ₀ = 4π · 10⁻⁷ T·m/A. The field does not depend on the diameter of the coil.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'coil', I: 0, N: 100, l: 0.3, rev: false, reset: true, locked: ['N', 'l', 'rev'] },
      text: {
        de: 'Jetzt umgekehrt: Mit der Spule lässt sich das Erdfeld messen. Stelle die Stromstärke so ein, dass die Nadel um 45° (± 1°) ausschlägt.',
        zh: '反过来：用线圈可以测量地磁场。调节电流，使磁针偏转 45°（± 1°）。',
        en: 'Now the other way round: the coil can measure Earth\'s field. Set the current so that the needle turns by 45° (± 1°).'
      },
      goal: s => ['47', '48', '49'].some(i => s.seen.includes('c:100:0.3:' + i)),
      done: {
        de: 'Bei etwa 48 mA ist φ = 45°, also tan φ = 1 und B_Spule = B_h. Aus B = μ₀ · 100 · 0,048 A / 0,30 m = 20 µT folgt die Horizontalkomponente des Erdfelds. So hat man B_h früher tatsächlich gemessen (Tangentenbussole).',
        zh: '约 48 mA 时 φ = 45°，即 tan φ = 1，B_线圈 = B_h。由 B = μ₀ × 100 × 0.048 A / 0.30 m = 20 µT 就得到地磁场的水平分量。过去人们确实是这样测量 B_h 的（正切电流计）。',
        en: 'At about 48 mA φ = 45°, so tan φ = 1 and B_coil = B_h. From B = μ₀ · 100 · 0.048 A / 0.30 m = 20 µT you get the horizontal component of Earth\'s field. This is really how B_h used to be measured (tangent galvanometer).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'coil', I: 30, N: 100, l: 0.3, rev: false, reset: true, locked: ['N', 'l'] },
      text: {
        de: 'Polt den Strom um.',
        zh: '把电流反向。',
        en: 'Reverse the current.'
      },
      goal: s => s.seen.some(x => x.startsWith('r:')),
      done: {
        de: 'Die Nadel schlägt jetzt nach Westen aus: Das Spulenfeld hat seine Richtung umgekehrt. Die Richtung folgt der Rechte-Hand-Regel: Krümmen die Finger sich in Stromrichtung um die Spule, zeigt der Daumen in Richtung des Feldes im Innern.',
        zh: '磁针现在向西偏转：线圈磁场方向反过来了。方向遵循右手定则：四指沿电流方向绕线圈弯曲，拇指就指向线圈内部的磁场方向。',
        en: 'The needle now swings towards the west: the coil field has reversed. Its direction follows the right-hand rule: if your fingers curl round the coil in the direction of the current, your thumb points along the field inside.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'coil', I: 20, N: 100, l: 0.3, rev: false, locked: ['I', 'N', 'l', 'rev'] },
      questions: [
        {
          q: { de: 'Warum legt man die Spulenachse genau in West-Ost-Richtung?', zh: '为什么要把线圈轴线正好放在西—东方向？', en: 'Why is the coil axis placed exactly west–east?' },
          options: [{ de: 'Dann steht B_Spule senkrecht auf B_h, und es gilt tan φ = B_Spule / B_h.', zh: '这样 B_线圈 与 B_h 垂直，tan φ = B_线圈 / B_h 才成立。', en: 'Then B_coil is perpendicular to B_h, and tan φ = B_coil / B_h holds.' }, { de: 'Weil das Erdfeld von West nach Ost zeigt.', zh: '因为地磁场从西指向东。', en: 'Because Earth\'s field points from west to east.' }, { de: 'Sonst fließt kein Strom.', zh: '否则没有电流。', en: 'Otherwise no current flows.' }],
          answer: 0,
          explain: { de: 'Nur wenn die beiden Felder senkrecht aufeinander stehen, bilden sie mit der Summe ein rechtwinkliges Dreieck – daher der Tangens.', zh: '只有两个磁场互相垂直时，它们与合场才构成直角三角形——所以用正切。', en: 'Only when the two fields are perpendicular do they form a right-angled triangle with their sum – hence the tangent.' }
        },
        {
          q: { de: 'N = 100, l = 30 cm. Der Strom wird von 20 mA auf 60 mA verdreifacht. Was stimmt?', zh: 'N = 100，l = 30 cm。电流从 20 mA 增至 60 mA（3 倍）。哪项正确？', en: 'N = 100, l = 30 cm. The current is tripled from 20 mA to 60 mA. Which is true?' },
          options: [{ de: 'B_Spule verdreifacht sich, φ wächst aber nur von 22,7° auf 51,5°.', zh: 'B_线圈 变为 3 倍，但 φ 只从 22.7° 增加到 51.5°。', en: 'B_coil triples, but φ only grows from 22.7° to 51.5°.' }, { de: 'B_Spule und φ verdreifachen sich beide.', zh: 'B_线圈 和 φ 都变为 3 倍。', en: 'B_coil and φ both triple.' }, { de: 'B_Spule bleibt gleich, nur φ wächst.', zh: 'B_线圈 不变，只有 φ 增大。', en: 'B_coil stays the same, only φ grows.' }],
          answer: 0,
          explain: { de: 'B ∝ I: 25,1 µT. tan φ = 25,1/20 = 1,26, also φ = 51,5°. Der Winkel nähert sich 90°, kann ihn aber nie erreichen.', zh: 'B ∝ I：25.1 µT。tan φ = 25.1/20 = 1.26，所以 φ = 51.5°。偏角趋近 90°，但永远达不到。', en: 'B ∝ I: 25.1 µT. tan φ = 25.1/20 = 1.26, so φ = 51.5°. The angle approaches 90° but can never reach it.' }
        },
        {
          q: { de: 'Wovon hängt das Feld im Innern einer langen Spule NICHT ab?', zh: '长线圈内部的磁场与下列哪项无关？', en: 'What does the field inside a long coil NOT depend on?' },
          options: [{ de: 'vom Spulendurchmesser', zh: '线圈直径', en: 'the coil diameter' }, { de: 'von der Stromstärke', zh: '电流', en: 'the current' }, { de: 'von der Windungszahl pro Länge', zh: '单位长度的匝数', en: 'the number of turns per length' }],
          answer: 0,
          explain: { de: 'B = μ₀ · N · I / l enthält keinen Durchmesser (Luft im Innern, Spule viel länger als breit).', zh: 'B = μ₀ · N · I / l 中没有直径（线圈内为空气，线圈长度远大于直径）。', en: 'B = μ₀ · N · I / l contains no diameter (air inside, coil much longer than wide).' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'coil', I: 48, N: 100, l: 0.3, rev: false },
      text: {
        de: '**Zusammenfassung**\n\n• Lange Spule: B = μ₀ · N · I / l, gleichmäßig im Innern, Richtung nach der Rechte-Hand-Regel.\n• Magnetfelder addieren sich wie Vektoren; die Kompassnadel zeigt in Richtung der Summe.\n• Spulenachse West-Ost: tan φ = B_Spule / B_h. Bei φ = 45° ist B_Spule = B_h ≈ 20 µT.',
        zh: '**小结**\n\n• 长线圈：B = μ₀ · N · I / l，内部均匀，方向由右手定则确定。\n• 磁场像矢量一样相加；磁针指向合场方向。\n• 线圈轴为西—东方向：tan φ = B_线圈 / B_h。φ = 45° 时 B_线圈 = B_h ≈ 20 µT。',
        en: '**Summary**\n\n• Long coil: B = μ₀ · N · I / l, uniform inside, direction by the right-hand rule.\n• Magnetic fields add like vectors; the compass needle points along their sum.\n• Coil axis west–east: tan φ = B_coil / B_h. At φ = 45°, B_coil = B_h ≈ 20 µT.'
      }
    }
  ]
});
