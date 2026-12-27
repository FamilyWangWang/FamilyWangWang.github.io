/* E-D13 · Potential und Äquipotentiallinien / 电势与等势线 / Potential and equipotential lines */
Lab.lesson({
  id: 'E-D13',
  requires: [{ src: 'sims/fields3d.js', module: true }],
  sim: () => Sims.fields3d({ mode: 'pot', cfg: 'p', px: 4, py: 0, land: true, lines: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'pot', cfg: 'p', px: 4, py: 0, land: true, lines: true, locked: ['cfg', 'px', 'py', 'land', 'lines'] },
      text: {
        de: 'Eine positive Ladung Q = 1 nC sitzt bei x = −4 cm. Bringt man eine kleine positive Probeladung näher heran, muss man gegen die Abstoßung Arbeit verrichten. Diese Arbeit pro Ladung heißt [[elektrisches_potential|elektrisches Potential]] φ (Einheit Volt), gemessen gegenüber einem sehr weit entfernten Punkt:\n\nφ = k · Q / r mit k = 8,99 · 10⁹ N·m²/C²\n\nIm Bild ist φ als **Höhe** eines Gebirges dargestellt: Um eine positive Ladung herum steigt es steil an. Unten auf der Platte siehst du die [[feldlinien|Feldlinien]] (blau) und Linien gleichen Potentials (braun, alle 50 V).',
        zh: '一个正电荷 Q = 1 nC 位于 x = −4 cm。把一个小的正试探电荷移近它，必须克服斥力做功。单位电荷所需的功叫[[elektrisches_potential|电势]] φ（单位伏特），以很远处的点为零点：\n\nφ = k · Q / r，k = 8.99 × 10⁹ N·m²/C²\n\n图中把 φ 画成山的**高度**：正电荷周围陡峭地升高。下面的板上可以看到[[feldlinien|电场线]]（蓝色）和等电势的线（棕色，每 50 V 一条）。',
        en: 'A positive charge Q = 1 nC sits at x = −4 cm. Bringing a small positive test charge closer means doing work against the repulsion. This work per charge is called the [[elektrisches_potential|electric potential]] φ (unit volt), measured relative to a very distant point:\n\nφ = k · Q / r with k = 8.99 · 10⁹ N·m²/C²\n\nIn the picture φ is shown as the **height** of a landscape: around a positive charge it rises steeply. On the plate below you see the [[feldlinien|field lines]] (blue) and lines of equal potential (brown, every 50 V).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'pot', cfg: 'p', px: 4, py: 0, land: true, lines: true, reset: true, locked: ['cfg'] },
      text: {
        de: 'Miss mit der Sonde das Potential an zwei Punkten, die beide 4 cm von der Ladung entfernt sind: bei (0 cm | 0 cm) und bei (−4 cm | 4 cm).',
        zh: '用探针测量两个点的电势，它们到电荷的距离都是 4 cm：(0 cm | 0 cm) 和 (−4 cm | 4 cm)。',
        en: 'Use the probe to measure the potential at two points that are both 4 cm from the charge: at (0 cm | 0 cm) and at (−4 cm | 4 cm).'
      },
      goal: s => s.seen.includes('P:p:0:0') && s.seen.includes('P:p:-4:4'),
      done: {
        de: 'Beide Male φ = 225 V. Alle Punkte mit gleichem Abstand haben dasselbe Potential: Die [[aequipotentiallinie|Äquipotentiallinien]] einer Punktladung sind Kreise, im Gebirge sind es Höhenlinien. Die Feldlinien laufen radial nach außen – überall senkrecht zu den Kreisen.',
        zh: '两次都是 φ = 225 V。到电荷距离相同的点电势相同：点电荷的[[aequipotentiallinie|等势线]]是圆，在“山”上就是等高线。电场线沿半径向外——处处与这些圆垂直。',
        en: 'Both times φ = 225 V. All points at the same distance have the same potential: the [[aequipotentiallinie|equipotential lines]] of a point charge are circles – contour lines on the landscape. The field lines run radially outwards – everywhere perpendicular to the circles.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'pot', cfg: 'pn', px: 0, py: 0, land: false, lines: false, hide: true, locked: ['cfg', 'px', 'py', 'land', 'lines'] },
      text: {
        de: 'Jetzt ein Dipol: +1 nC bei x = −4 cm und −1 nC bei x = +4 cm. Die Potentiale beider Ladungen addieren sich. Wie groß ist das Potential genau in der Mitte bei (0 cm | 0 cm)?',
        zh: '现在是一个偶极子：+1 nC 位于 x = −4 cm，−1 nC 位于 x = +4 cm。两个电荷的电势相加。正中间 (0 cm | 0 cm) 处的电势是多少？',
        en: 'Now a dipole: +1 nC at x = −4 cm and −1 nC at x = +4 cm. The potentials of both charges add up. What is the potential exactly in the middle at (0 cm | 0 cm)?'
      },
      options: [
        { de: '0 V', zh: '0 V', en: '0 V' },
        { de: '225 V', zh: '225 V', en: '225 V' },
        { de: '450 V', zh: '450 V', en: '450 V' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'pot', cfg: 'pn', px: -8, py: 0, land: true, lines: true, reset: true, locked: ['cfg'] },
      text: {
        de: 'Prüfe es und gehe dann auf der Mittelsenkrechten weiter: Miss bei (0 cm | 0 cm) und bei (0 cm | 6 cm).',
        zh: '验证一下，然后沿中垂线移动：在 (0 cm | 0 cm) 和 (0 cm | 6 cm) 处测量。',
        en: 'Check it and then move along the perpendicular bisector: measure at (0 cm | 0 cm) and at (0 cm | 6 cm).'
      },
      goal: s => s.seen.includes('P:pn:0:0') && s.seen.includes('P:pn:0:6'),
      done: {
        de: 'Beide Male φ = 0 V: Jeder Punkt der Mittellinie ist von beiden Ladungen gleich weit entfernt, +225 V und −225 V heben sich (in der Mitte) auf. Die ganze Mittellinie ist eine Äquipotentiallinie (schwarz). Die Feldstärke ist aber verschieden: 11,2 kV/m in der Mitte, nur 1,9 kV/m bei y = 6 cm.',
        zh: '两次都是 φ = 0 V：中线上每一点到两个电荷的距离相等，正负电势相互抵消。整条中线是一条等势线（黑色）。但场强不同：中点为 11.2 kV/m，y = 6 cm 处只有 1.9 kV/m。',
        en: 'Both times φ = 0 V: every point on the midline is equally far from both charges, so the positive and negative potentials cancel. The whole midline is an equipotential line (black). The field strength differs, though: 11.2 kV/m in the middle, only 1.9 kV/m at y = 6 cm.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'pot', cfg: 'pp', px: 0, py: 0, land: false, lines: false, hide: true, locked: ['cfg', 'px', 'py', 'land', 'lines'] },
      text: {
        de: 'Zwei **gleiche** Ladungen: +1 nC bei x = −4 cm und +1 nC bei x = +4 cm. Was misst die Sonde genau in der Mitte?',
        zh: '两个**相同**的电荷：+1 nC 位于 x = −4 cm，+1 nC 位于 x = +4 cm。探针在正中间测得什么？',
        en: 'Two **equal** charges: +1 nC at x = −4 cm and +1 nC at x = +4 cm. What does the probe measure exactly in the middle?'
      },
      options: [
        { de: 'φ = 450 V, aber Feldstärke E = 0', zh: 'φ = 450 V，但场强 E = 0', en: 'φ = 450 V, but field strength E = 0' },
        { de: 'φ = 0 V und E = 0', zh: 'φ = 0 V 且 E = 0', en: 'φ = 0 V and E = 0' },
        { de: 'φ = 450 V und eine große Feldstärke', zh: 'φ = 450 V 且场强很大', en: 'φ = 450 V and a large field strength' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'pot', cfg: 'pp', px: -8, py: 0, land: true, lines: true, reset: true, locked: ['cfg'] },
      text: {
        de: 'Prüfe es: Setze die Sonde auf (0 cm | 0 cm).',
        zh: '验证：把探针放到 (0 cm | 0 cm)。',
        en: 'Check it: put the probe at (0 cm | 0 cm).'
      },
      goal: s => s.seen.includes('P:pp:0:0'),
      done: {
        de: 'φ = 450 V, E = 0. Die Mitte ist ein **Sattel** im Gebirge: hoch, aber flach. Die Feldstärke hängt nicht von der Höhe ab, sondern von der **Steigung**: E = −Δφ/Δs. Wo die Äquipotentiallinien dicht liegen, ist das Gebirge steil und das Feld stark.',
        zh: 'φ = 450 V，E = 0。中点是“山”上的一个**鞍点**：高，但平。场强不取决于高度，而取决于**坡度**：E = −Δφ/Δs。等势线越密，山越陡，电场越强。',
        en: 'φ = 450 V, E = 0. The middle is a **saddle** in the landscape: high, but flat. The field strength does not depend on the height but on the **slope**: E = −Δφ/Δs. Where the equipotential lines are close together, the landscape is steep and the field is strong.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'pot', cfg: 'pn', px: -8, py: 0, land: true, lines: true },
      questions: [
        {
          q: { de: 'Eine kleine Ladung wird längs einer Äquipotentiallinie verschoben (langsam, ohne Reibung). Wie viel Arbeit verrichtet dabei das elektrische Feld?', zh: '把一个小电荷沿等势线（缓慢、无摩擦地）移动。电场对它做多少功？', en: 'A small charge is moved along an equipotential line (slowly, without friction). How much work does the electric field do?' },
          options: [{ de: 'keine', zh: '零', en: 'none' }, { de: 'umso mehr, je länger der Weg ist', zh: '路径越长做功越多', en: 'the more, the longer the path' }, { de: 'q · φ', zh: 'q · φ', en: 'q · φ' }],
          answer: 0,
          explain: { de: 'Die Arbeit ist W = q · (φ₁ − φ₂). Auf einer Äquipotentiallinie ist φ₁ = φ₂, also W = 0 – deshalb steht die Feldkraft überall senkrecht auf diesen Linien.', zh: '功 W = q · (φ₁ − φ₂)。在等势线上 φ₁ = φ₂，所以 W = 0——因此电场力处处与等势线垂直。', en: 'The work is W = q · (φ₁ − φ₂). On an equipotential line φ₁ = φ₂, so W = 0 – which is why the field force is everywhere perpendicular to these lines.' }
        },
        {
          q: { de: 'Im Dipol ist φ = 150 V bei (−8 cm | 0) und φ = 0 V in der Mitte. Welche Spannung liegt zwischen diesen Punkten?', zh: '偶极子中 (−8 cm | 0) 处 φ = 150 V，中点 φ = 0 V。这两点间的电压是多少？', en: 'In the dipole φ = 150 V at (−8 cm | 0) and φ = 0 V in the middle. What is the voltage between these points?' },
          options: [{ de: '150 V', zh: '150 V', en: '150 V' }, { de: '0 V', zh: '0 V', en: '0 V' }, { de: '75 V', zh: '75 V', en: '75 V' }],
          answer: 0,
          explain: { de: 'Die Spannung ist die Potentialdifferenz: U = φ₁ − φ₂ = 150 V − 0 V.', zh: '电压就是电势差：U = φ₁ − φ₂ = 150 V − 0 V。', en: 'The voltage is the potential difference: U = φ₁ − φ₂ = 150 V − 0 V.' }
        },
        {
          q: { de: 'Eine positive Probeladung wird im Dipolfeld losgelassen. Wohin bewegt sie sich im Potentialgebirge?', zh: '在偶极子电场中释放一个正试探电荷。它在电势“地形”中向哪里运动？', en: 'A positive test charge is released in the dipole field. Where does it move in the potential landscape?' },
          options: [{ de: 'bergab, zu kleinerem Potential', zh: '“下坡”，向电势低处', en: 'downhill, to lower potential' }, { de: 'bergauf, zu größerem Potential', zh: '“上坡”，向电势高处', en: 'uphill, to higher potential' }, { de: 'längs einer Äquipotentiallinie', zh: '沿等势线', en: 'along an equipotential line' }],
          answer: 0,
          explain: { de: 'Wie eine Kugel im Gelände rollt eine positive Ladung „bergab", vom + zum −. Eine negative Ladung würde bergauf laufen.', zh: '正电荷像地形中的小球一样“滚下坡”，从 + 到 −。负电荷则会“上坡”。', en: 'Like a ball in hilly terrain, a positive charge rolls "downhill", from + to −. A negative charge would go uphill.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'pot', cfg: 'pn', px: 0, py: 4, land: true, lines: true },
      text: {
        de: '**Zusammenfassung**\n\n• Potential φ = Arbeit pro Ladung, Punktladung: φ = k · Q / r. Potentiale mehrerer Ladungen addieren sich einfach.\n• Spannung = Potentialdifferenz: U = φ₁ − φ₂.\n• Äquipotentiallinien sind die Höhenlinien des Potentialgebirges; Feldlinien stehen senkrecht auf ihnen.\n• Die Feldstärke ist die Steigung: dichte Äquipotentiallinien = starkes Feld.',
        zh: '**小结**\n\n• 电势 φ = 单位电荷的功，点电荷：φ = k · Q / r。多个电荷的电势直接相加。\n• 电压 = 电势差：U = φ₁ − φ₂。\n• 等势线是电势“地形”的等高线；电场线与其垂直。\n• 场强就是坡度：等势线越密，电场越强。',
        en: '**Summary**\n\n• Potential φ = work per charge; point charge: φ = k · Q / r. Potentials of several charges simply add up.\n• Voltage = potential difference: U = φ₁ − φ₂.\n• Equipotential lines are the contour lines of the potential landscape; field lines are perpendicular to them.\n• The field strength is the slope: close equipotential lines = strong field.'
      }
    }
  ]
});
