/* M-D07 · Das Trägheitsmoment / 转动惯量 / Moment of inertia */
Lab.lesson({
  id: 'M-D07',
  requires: [{ src: 'sims/rot3d.js', module: true }],
  sim: () => Sims.rot3d({ mode: 'inertia', d: 5 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'inertia', d: 5, recs: [], locked: ['d', 'run'] },
      text: {
        de: 'Ein Körper, der in Ruhe ist, „wehrt“ sich dagegen, in Bewegung gesetzt zu werden: Das ist seine Trägheit, gemessen durch die Masse. Gilt das auch fürs **Drehen**?\n\nEin Stab mit zwei Massestücken (je **M = 200 g**) kann sich um eine senkrechte Achse drehen. Ein Faden ist um eine Trommel (Radius 3 cm) gewickelt und läuft über eine Rolle zu einem Gewicht von **50 g**. Lässt man das Gewicht los, zieht es den Faden ab und versetzt den Stab in Drehung. Gemessen wird die Zeit für **50 cm** Fallstrecke. Reibung wird vernachlässigt.',
        zh: '静止的物体会“抵抗”被推动：这就是它的惯性，用质量来量度。转动时也是这样吗？\n\n一根带两个配重块（各 **M = 200 g**）的杆可以绕竖直轴转动。一根细线绕在一个鼓轮（半径 3 cm）上，经过滑轮连到一个 **50 g** 的砝码。松开砝码，它就会拉出细线，使杆转动起来。测量砝码下落 **50 cm** 所用的时间。忽略摩擦。',
        en: 'A body at rest "resists" being set in motion: that is its inertia, measured by its mass. Does this hold for **turning** too?\n\nA rod with two masses (each **M = 200 g**) can turn about a vertical axis. A thread is wound round a drum (radius 3 cm) and runs over a pulley to a weight of **50 g**. When the weight is released, it pulls the thread off and sets the rod turning. We measure the time for a **50 cm** drop. Friction is neglected.'
      }
    },
    {
      type: 'task',
      sim: { d: 5, locked: ['d'] },
      text: {
        de: 'Die Massestücke sitzen bei **d = 5 cm** von der Achse. Lass das Gewicht los und miss die Fallzeit.',
        zh: '配重块位于距转轴 **d = 5 cm** 处。松开砝码，测量下落时间。',
        en: 'The masses sit at **d = 5 cm** from the axis. Release the weight and measure the fall time.'
      },
      goal: s => s.seen.includes('t:5'),
      done: {
        de: 't = 2,63 s. Zum Vergleich: Ohne Stab würde das Gewicht die 50 cm im freien Fall in 0,32 s schaffen. Der Stab bremst stark, obwohl er auf der Achse sitzt und nicht gehoben werden muss: Er muss in Drehung versetzt werden.',
        zh: 't = 2.63 s。作为比较：如果没有杆，砝码自由下落 50 cm 只需 0.32 s。虽然杆装在轴上、不需要被提升，它还是大大减慢了下落：因为它必须被带动着转起来。',
        en: 't = 2.63 s. For comparison: without the rod the weight would fall the 50 cm freely in 0.32 s. The rod slows it down a lot, although it sits on the axle and need not be lifted: it has to be set turning.'
      }
    },
    {
      type: 'predict',
      sim: { d: 20, locked: ['d', 'run'] },
      text: {
        de: 'Jetzt werden die beiden Massestücke nach außen geschoben, auf **d = 20 cm**. Sie sind genauso schwer wie vorher, und dasselbe 50-g-Gewicht zieht. Wie ändert sich die Fallzeit?',
        zh: '现在把两个配重块向外移到 **d = 20 cm** 处。它们和之前一样重，拉线的也是同一个 50 g 砝码。下落时间会怎样变化？',
        en: 'Now the two masses are pushed outwards to **d = 20 cm**. They are just as heavy as before, and the same 50 g weight pulls. How does the fall time change?'
      },
      options: [
        { de: 'Sie wird länger.', zh: '变长。', en: 'It gets longer.' },
        { de: 'Sie wird kürzer.', zh: '变短。', en: 'It gets shorter.' },
        { de: 'Sie bleibt gleich, die Masse ist ja dieselbe.', zh: '不变，因为质量相同。', en: 'It stays the same, the mass is the same after all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Miss die Fallzeit auch für **d = 10, 15 und 20 cm**. Nach jeder Messung: „Zurück an den Start“, neuen Abstand wählen, wieder loslassen.',
        zh: '再分别测量 **d = 10、15、20 cm** 时的下落时间。每次测量后：点“回到起点”，选择新的距离，再松开砝码。',
        en: 'Also measure the fall time for **d = 10, 15 and 20 cm**. After each measurement: "Back to the start", choose a new distance, release again.'
      },
      goal: s => [10, 15, 20].every(d => s.seen.includes('t:' + d)),
      done: {
        de: 'd = 5 / 10 / 15 / 20 cm → t = 2,63 / 3,70 / 5,01 / 6,39 s. Dieselbe Masse dreht sich umso schwerer an, je **weiter außen** sie sitzt. Die Drehträgheit heißt [[traegheitsmoment]] I. Für eine kleine Masse M im Abstand d ist I = M · d². Hier: I = I₀ + 2 · M · d² (I₀ für Stab und Achse).',
        zh: 'd = 5 / 10 / 15 / 20 cm → t = 2.63 / 3.70 / 5.01 / 6.39 s。同样的质量，离转轴**越远**，就越难被带动转起来。这种转动惯性叫做[[traegheitsmoment]] I。对于距转轴 d 的一个小质量 M，I = M · d²。这里：I = I₀ + 2 · M · d²（I₀ 是杆和轴的转动惯量）。',
        en: 'd = 5 / 10 / 15 / 20 cm → t = 2.63 / 3.70 / 5.01 / 6.39 s. The same mass is the harder to set turning the **farther out** it sits. This rotational inertia is called the [[traegheitsmoment]] I. For a small mass M at the distance d, I = M · d². Here: I = I₀ + 2 · M · d² (I₀ for rod and axle).'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Für jeden Körper addiert man die Beiträge aller seiner Teile:\n\n<span class="formula">I = Σ m · r²</span>\n\nEinheit: 1 kg·m². Der Abstand geht **im Quadrat** ein: Von 10 cm auf 20 cm steigt der Beitrag der Massestücke auf das Vierfache (0,004 → 0,016 kg·m²).\n\nDrehbewegung und geradlinige Bewegung entsprechen sich:\n<ul><li>Masse m ↔ Trägheitsmoment I</li><li>Kraft F ↔ [[drehmoment]] M</li><li>Geschwindigkeit v ↔ [[winkelgeschwindigkeit]] ω</li><li>F = m · a ↔ M = I · α (α: Winkelbeschleunigung)</li><li>E = ½ · m · v² ↔ E<sub>rot</sub> = ½ · I · ω²</li></ul>\n\nEinige Trägheitsmomente (Masse m, Radius R, Drehung um die Symmetrieachse): dünner Ring oder Rohr I = m · R², Vollzylinder oder Scheibe I = ½ · m · R², Vollkugel I = ⅖ · m · R².',
        zh: '对任何物体，把它所有部分的贡献加起来：\n\n<span class="formula">I = Σ m · r²</span>\n\n单位：1 kg·m²。距离以**平方**形式出现：从 10 cm 到 20 cm，配重块的贡献变成四倍（0.004 → 0.016 kg·m²）。\n\n转动和直线运动一一对应：\n<ul><li>质量 m ↔ 转动惯量 I</li><li>力 F ↔ [[drehmoment]] M</li><li>速度 v ↔ [[winkelgeschwindigkeit]] ω</li><li>F = m · a ↔ M = I · α（α：角加速度）</li><li>E = ½ · m · v² ↔ E<sub>转</sub> = ½ · I · ω²</li></ul>\n\n几种转动惯量（质量 m，半径 R，绕对称轴转动）：细圆环或薄壁圆管 I = m · R²，实心圆柱或圆盘 I = ½ · m · R²，实心球 I = ⅖ · m · R²。',
        en: 'For any body you add up the contributions of all its parts:\n\n<span class="formula">I = Σ m · r²</span>\n\nUnit: 1 kg·m². The distance enters **squared**: from 10 cm to 20 cm the contribution of the masses rises fourfold (0.004 → 0.016 kg·m²).\n\nRotation and straight-line motion correspond:\n<ul><li>mass m ↔ moment of inertia I</li><li>force F ↔ [[drehmoment]] M</li><li>velocity v ↔ [[winkelgeschwindigkeit]] ω</li><li>F = m · a ↔ M = I · α (α: angular acceleration)</li><li>E = ½ · m · v² ↔ E<sub>rot</sub> = ½ · I · ω²</li></ul>\n\nSome moments of inertia (mass m, radius R, rotation about the axis of symmetry): thin ring or tube I = m · R², solid cylinder or disc I = ½ · m · R², solid sphere I = ⅖ · m · R².'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Das [[traegheitsmoment]] I = Σ m · r² ist die Trägheit beim Drehen.</li><li>Es hängt nicht nur von der Masse ab, sondern davon, **wie weit** sie von der Achse entfernt ist – quadratisch.</li><li>Ein großes I bedeutet: Dasselbe Drehmoment beschleunigt die Drehung langsamer (M = I · α).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[traegheitsmoment]] I = Σ m · r² 是转动时的惯性。</li><li>它不仅取决于质量，还取决于质量离转轴**有多远**——与距离的平方成正比。</li><li>I 大意味着：同样的力矩使转动加速得更慢（M = I · α）。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[traegheitsmoment]] I = Σ m · r² is the inertia in turning.</li><li>It depends not only on the mass but on **how far** it is from the axis – squared.</li><li>A large I means: the same torque speeds up the rotation more slowly (M = I · α).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Zwei Massestücke von je 0,5 kg sitzen 0,2 m links und rechts der Achse (Stab vernachlässigt). Wie groß ist das Trägheitsmoment?', zh: '两个各 0.5 kg 的配重块分别位于转轴左右 0.2 m 处（忽略杆）。转动惯量有多大？', en: 'Two masses of 0.5 kg each sit 0.2 m left and right of the axis (rod neglected). How large is the moment of inertia?' },
          options: [{ de: '0,04 kg·m²', zh: '0.04 kg·m²', en: '0.04 kg·m²' }, { de: '0,2 kg·m²', zh: '0.2 kg·m²', en: '0.2 kg·m²' }, { de: '0,02 kg·m²', zh: '0.02 kg·m²', en: '0.02 kg·m²' }],
          answer: 0,
          explain: { de: 'I = 2 · m · r² = 2 · 0,5 kg · (0,2 m)² = 0,04 kg·m². 0,02 kg·m² wäre nur ein Massestück.', zh: 'I = 2 · m · r² = 2 × 0.5 kg × (0.2 m)² = 0.04 kg·m²。0.02 kg·m² 只是一个配重块的贡献。', en: 'I = 2 · m · r² = 2 × 0.5 kg × (0.2 m)² = 0.04 kg·m². 0.02 kg·m² would be just one mass.' }
        },
        {
          q: { de: 'Die Massestücke werden von 0,1 m auf 0,3 m nach außen geschoben. Ihr Beitrag zum Trägheitsmoment wird …', zh: '配重块从 0.1 m 向外移到 0.3 m。它们对转动惯量的贡献会……', en: 'The masses are pushed outwards from 0.1 m to 0.3 m. Their contribution to the moment of inertia becomes …' },
          options: [{ de: '… 9-mal so groß.', zh: '……变成 9 倍。', en: '… 9 times as large.' }, { de: '… 3-mal so groß.', zh: '……变成 3 倍。', en: '… 3 times as large.' }, { de: '… nicht verändert.', zh: '……不变。', en: '… unchanged.' }],
          answer: 0,
          explain: { de: 'I ~ r²: dreifacher Abstand → (3)² = 9-faches Trägheitsmoment.', zh: 'I ∝ r²：距离变为三倍 → 转动惯量变为 3² = 9 倍。', en: 'I ∝ r²: three times the distance → 3² = 9 times the moment of inertia.' }
        },
        {
          q: { de: 'Ein Vollzylinder und ein dünnwandiges Rohr haben dieselbe Masse und denselben Radius. Beide rollen aus der Ruhe ohne zu rutschen dieselbe schiefe Ebene hinab (Luftwiderstand vernachlässigt). Wer ist zuerst unten?', zh: '一个实心圆柱和一个薄壁圆管质量相同、半径相同。两者从静止开始沿同一斜面无滑动地滚下（忽略空气阻力）。谁先到达底端？', en: 'A solid cylinder and a thin-walled tube have the same mass and the same radius. Both roll from rest without slipping down the same incline (air resistance neglected). Which is at the bottom first?' },
          options: [{ de: 'Der Vollzylinder', zh: '实心圆柱', en: 'The solid cylinder' }, { de: 'Das Rohr', zh: '圆管', en: 'The tube' }, { de: 'Beide gleichzeitig', zh: '同时到达', en: 'Both at the same time' }],
          answer: 0,
          explain: { de: 'Beim Rohr sitzt die ganze Masse außen: I = m · R², beim Vollzylinder nur I = ½ · m · R². Die Lageenergie wird beim Rohr zu einem größeren Teil in Drehenergie umgesetzt, für die Fortbewegung bleibt weniger. Der Vollzylinder rollt schneller und ist zuerst unten.', zh: '圆管的全部质量都在外侧：I = m · R²；实心圆柱只有 I = ½ · m · R²。圆管的势能有更大一部分转化为转动动能，用于平动的就少了。实心圆柱滚得更快，先到达底端。', en: 'In the tube all the mass sits outside: I = m · R², for the solid cylinder only I = ½ · m · R². For the tube a larger part of the potential energy goes into rotational energy, less is left for moving forward. The solid cylinder rolls faster and is at the bottom first.' }
        },
        {
          q: { de: 'Welche Größe der Drehbewegung entspricht der Masse bei der geradlinigen Bewegung?', zh: '转动中的哪个物理量对应直线运动中的质量？', en: 'Which quantity of rotation corresponds to mass in straight-line motion?' },
          options: [{ de: 'Das Trägheitsmoment', zh: '转动惯量', en: 'The moment of inertia' }, { de: 'Das Drehmoment', zh: '力矩', en: 'The torque' }, { de: 'Die Winkelgeschwindigkeit', zh: '角速度', en: 'The angular velocity' }],
          answer: 0,
          explain: { de: 'Die Masse gibt an, wie träge ein Körper gegenüber Beschleunigung ist (F = m · a). Beim Drehen übernimmt das Trägheitsmoment diese Rolle (M = I · α). Das Drehmoment entspricht der Kraft, die Winkelgeschwindigkeit der Geschwindigkeit.', zh: '质量表示物体对加速的惯性有多大（F = m · a）。转动时，转动惯量承担这个角色（M = I · α）。力矩对应力，角速度对应速度。', en: 'Mass tells how inert a body is against acceleration (F = m · a). In rotation the moment of inertia takes this role (M = I · α). Torque corresponds to force, angular velocity to velocity.' }
        }
      ]
    }
  ]
});
