/* M-C02 · Beschleunigung / 加速度 / Acceleration */
Lab.lesson({
  id: 'M-C02',
  requires: ['sims/track.js', { src: 'sims/track3d.js', module: true }],
  sim: () => Sims.track3d({ mode: 'accel', h: 2, s: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'accel', h: 2, s: 20, records: [], locked: ['mode', 'h', 's', 'start', 'record'] },
      text: {
        de: 'Ein Auto, das an der Ampel losfährt, wird immer schneller. Wie beschreibt man das?\n\nDiesmal hat der Wagen keinen Motor. Der Anfang der Fahrbahn ist um **h = 2 cm** angehoben (auf 100 cm Bahnlänge), und der Wagen rollt aus der Ruhe los. Die Reibung und die Drehung der Räder vernachlässigen wir. Lichtschranke 1 steht direkt am Start: Der Zeitmesser startet, sobald du den Wagen loslässt. Lichtschranke 2 steht im Abstand s.\n\nLichtschranke 2 misst noch etwas: Δt ist die Zeit, in der die 5 cm breite Fahne den Lichtstrahl unterbricht.',
        zh: '汽车在红绿灯前起步时，会越来越快。怎样描述这种运动呢？\n\n这次小车没有电机。轨道起点垫高了 **h = 2 cm**（轨道长 100 cm），小车从静止开始滚下。摩擦和车轮的转动忽略不计。光电门 1 就在起点处：一松开小车，计时器就开始计时。光电门 2 距离起点 s。\n\n光电门 2 还测量另一个量：Δt 是 5 cm 宽的挡光片挡住光线的时间。',
        en: 'A car pulling away at the traffic lights gets faster and faster. How do we describe that?\n\nThis time the cart has no motor. The start of the track is raised by **h = 2 cm** (over 100 cm of track), and the cart rolls off from rest. We neglect friction and the rotation of the wheels. Gate 1 stands right at the start: the timer starts as soon as you release the cart. Gate 2 stands at a distance s.\n\nGate 2 measures something else as well: Δt is the time for which the 5 cm wide flag interrupts the light beam.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'h', 's'] },
      text: {
        de: 'Lass den Wagen bei s = 20 cm los (Start) und trage die Messwerte ein.',
        zh: '在 s = 20 cm 时松开小车（开始），并记录数据。',
        en: 'Release the cart with s = 20 cm (Start) and record the values.'
      },
      goal: s => s.records.some(r => r.mode === 'accel' && r.h === 2 && r.s === 20),
      done: {
        de: 'Für die ersten 20 cm braucht der Wagen **1,428 s**.',
        zh: '小车通过最初的 20 cm 用了 **1.428 s**。',
        en: 'The cart needs **1.428 s** for the first 20 cm.'
      }
    },
    {
      type: 'predict',
      sim: { s: 80, locked: ['mode', 'h', 's', 'start', 'record'] },
      text: {
        de: 'Lichtschranke 2 steht jetzt **viermal** so weit weg (s = 80 cm). Wie lange braucht der Wagen bis dorthin?',
        zh: '现在光电门 2 放在**四倍**远的地方（s = 80 cm）。小车需要多长时间到达那里？',
        en: 'Gate 2 now stands **four times** as far away (s = 80 cm). How long does the cart take to get there?'
      },
      options: [
        { de: 'Doppelt so lange wie für 20 cm', zh: '是 20 cm 所用时间的两倍', en: 'Twice as long as for 20 cm' },
        { de: 'Viermal so lange wie für 20 cm', zh: '是 20 cm 所用时间的四倍', en: 'Four times as long as for 20 cm' },
        { de: 'Genauso lange wie für 20 cm', zh: '和 20 cm 所用时间一样', en: 'Just as long as for 20 cm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'h'] },
      text: {
        de: 'Miss für **s = 40 cm, 60 cm und 80 cm** und trage alle Werte ein. Vergleiche die Zeilen der Tabelle und die beiden Diagramme.',
        zh: '分别测量 **s = 40 cm、60 cm 和 80 cm**，把数据都记录下来。比较表格中的各行和两个图像。',
        en: 'Measure for **s = 40 cm, 60 cm and 80 cm** and record all values. Compare the rows of the table and the two graphs.'
      },
      goal: s => [40, 60, 80].every(d => s.records.some(r => r.mode === 'accel' && r.h === 2 && r.s === d)),
      done: {
        de: 'Für 80 cm braucht der Wagen 2,856 s – genau **doppelt** so lange wie für 20 cm, obwohl der Weg viermal so lang ist. Der Wagen wird also immer schneller. Das Weg-Zeit-Diagramm ist keine Gerade, sondern eine nach oben gebogene Kurve (eine halbe Parabel).\n\nDafür ist in der Tabelle **2s / t² immer gleich**: etwa 19,6 cm/s². Der Weg wächst mit dem **Quadrat** der Zeit.',
        zh: '小车到 80 cm 处用了 2.856 s——虽然路程是四倍，时间却正好是 20 cm 时的**两倍**。可见小车越来越快。路程–时间图像不是直线，而是一条向上弯曲的曲线（半条抛物线）。\n\n但是表格中 **2s / t² 总是相同的**：约 19.6 cm/s²。路程与时间的**平方**成正比。',
        en: 'The cart needs 2.856 s for 80 cm – exactly **twice** as long as for 20 cm, although the distance is four times as long. So the cart gets faster and faster. The distance–time graph is not a straight line but a curve bending upwards (half a parabola).\n\nInstead, **2s / t² is always the same** in the table: about 19.6 cm/s². The distance grows with the **square** of the time.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'h'] },
      text: {
        de: 'Wie schnell der Wagen an einer Stelle gerade ist, zeigt die Fahne: Sie ist b = 5 cm breit und unterbricht Lichtschranke 2 für die Zeit Δt. Die **Momentangeschwindigkeit** ist v = b / Δt.\n\nIm rechten Diagramm liegen diese Geschwindigkeiten auf einer Geraden durch den Ursprung: Die Geschwindigkeit wächst in jeder Sekunde um gleich viel. Diese Zunahme pro Sekunde heißt [[beschleunigung]]:\n\n<span class="formula">a = Δv / Δt</span>\n\nEinheit: (m/s) pro s = m/s². Startet ein Körper aus der Ruhe und ist a konstant ([[gleichmaessig_beschleunigt]]), dann gilt:\n\n<span class="formula">v = a · t    und    s = ½ · a · t²</span>\n\nHier ist a ≈ 19,6 cm/s² = 0,196 m/s².',
        zh: '小车在某一位置的瞬时快慢可以用挡光片测出：挡光片宽 b = 5 cm，它挡住光电门 2 的时间是 Δt。**瞬时速度** v = b / Δt。\n\n在右边的图像中，这些速度落在一条过原点的直线上：速度每秒增加的量都相同。速度每秒的增加量叫做[[beschleunigung]]：\n\n<span class="formula">a = Δv / Δt</span>\n\n单位是 (m/s)/s = m/s²。如果物体从静止开始运动，并且 a 保持不变（[[gleichmaessig_beschleunigt]]），则有：\n\n<span class="formula">v = a · t    和    s = ½ · a · t²</span>\n\n这里 a ≈ 19.6 cm/s² = 0.196 m/s²。',
        en: 'How fast the cart is moving at one point is shown by the flag: it is b = 5 cm wide and interrupts gate 2 for the time Δt. The **instantaneous speed** is v = b / Δt.\n\nIn the right-hand graph these speeds lie on a straight line through the origin: the speed grows by the same amount every second. This increase per second is called the [[beschleunigung]]:\n\n<span class="formula">a = Δv / Δt</span>\n\nUnit: (m/s) per s = m/s². If a body starts from rest and a is constant ([[gleichmaessig_beschleunigt]]), then:\n\n<span class="formula">v = a · t    and    s = ½ · a · t²</span>\n\nHere a ≈ 19.6 cm/s² = 0.196 m/s².'
      }
    },
    {
      type: 'predict',
      sim: { h: 4, s: 80, locked: ['mode', 'h', 's', 'start', 'record'] },
      text: {
        de: 'Der Anfang der Bahn wird doppelt so hoch angehoben: h = 4 cm. Was passiert mit der Beschleunigung?',
        zh: '把轨道起点垫高到原来的两倍：h = 4 cm。加速度会怎样？',
        en: 'The start of the track is raised twice as high: h = 4 cm. What happens to the acceleration?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie vervierfacht sich.', zh: '变成四倍。', en: 'It quadruples.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'h'] },
      text: {
        de: 'Miss mit h = 4 cm bei **zwei verschiedenen Abständen** und trage beide ein. Vergleiche 2s / t² mit den Werten für h = 2 cm.',
        zh: '在 h = 4 cm 时，于**两个不同的距离**上测量，把两次的数据都记录下来。把 2s / t² 与 h = 2 cm 时的值进行比较。',
        en: 'Measure with h = 4 cm at **two different distances** and record both. Compare 2s / t² with the values for h = 2 cm.'
      },
      goal: s => new Set(s.records.filter(r => r.mode === 'accel' && r.h === 4).map(r => r.s)).size >= 2,
      done: {
        de: 'Jetzt ist a ≈ 39,2 cm/s² – doppelt so groß. Erinnerst du dich an die schiefe Ebene? Die Hangabtriebskraft ist F<sub>H</sub> = G · h / l. Deshalb ist hier auch a = g · h / l = 981 cm/s² · 4 cm / 100 cm ≈ 39,2 cm/s².',
        zh: '现在 a ≈ 39.2 cm/s²——是原来的两倍。还记得斜面吗？下滑分力 F<sub>H</sub> = G · h / l。所以这里 a = g · h / l = 981 cm/s² × 4 cm ÷ 100 cm ≈ 39.2 cm/s²。',
        en: 'Now a ≈ 39.2 cm/s² – twice as large. Remember the inclined plane? The downhill force is F<sub>H</sub> = G · h / l. That is why here a = g · h / l = 981 cm/s² · 4 cm / 100 cm ≈ 39.2 cm/s².'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Gleichförmig oder beschleunigt?**\n\n<table><tr><th></th><th>gleichförmig</th><th>gleichmäßig beschleunigt (aus der Ruhe)</th></tr><tr><td>v-t-Diagramm</td><td>waagerechte Linie</td><td>Gerade durch den Ursprung</td></tr><tr><td>s-t-Diagramm</td><td>Gerade</td><td>Parabel</td></tr><tr><td>Formel</td><td>s = v · t</td><td>s = ½ · a · t²</td></tr></table>\n\nBeispiele: Ein Auto, das in 10 s von 0 auf 100 km/h (28 m/s) beschleunigt, hat a ≈ 2,8 m/s². Beim Bremsen nimmt die Geschwindigkeit ab – die Beschleunigung ist dann **negativ** (Verzögerung).',
        zh: '**匀速还是加速？**\n\n<table><tr><th></th><th>匀速直线运动</th><th>匀加速直线运动（从静止开始）</th></tr><tr><td>v–t 图像</td><td>水平线</td><td>过原点的直线</td></tr><tr><td>s–t 图像</td><td>直线</td><td>抛物线</td></tr><tr><td>公式</td><td>s = v · t</td><td>s = ½ · a · t²</td></tr></table>\n\n例子：一辆汽车在 10 s 内从 0 加速到 100 km/h（28 m/s），它的加速度 a ≈ 2.8 m/s²。刹车时速度减小——这时加速度是**负的**（减速）。',
        en: '**Uniform or accelerated?**\n\n<table><tr><th></th><th>uniform</th><th>uniformly accelerated (from rest)</th></tr><tr><td>v–t graph</td><td>horizontal line</td><td>straight line through the origin</td></tr><tr><td>s–t graph</td><td>straight line</td><td>parabola</td></tr><tr><td>Formula</td><td>s = v · t</td><td>s = ½ · a · t²</td></tr></table>\n\nExamples: a car that accelerates from 0 to 100 km/h (28 m/s) in 10 s has a ≈ 2.8 m/s². When braking the speed decreases – the acceleration is then **negative** (deceleration).'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[beschleunigung]] gibt an, wie schnell sich die Geschwindigkeit ändert: **a = Δv / Δt**, Einheit m/s².</li><li>Bei einer [[gleichmaessig_beschleunigt]]en Bewegung aus der Ruhe gilt **v = a · t** und **s = ½ · a · t²**.</li><li>Doppelte Zeit → doppelte Geschwindigkeit, aber vierfacher Weg.</li><li>Die Momentangeschwindigkeit misst man über eine kurze Strecke: v = b / Δt.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[beschleunigung]]表示速度变化的快慢：**a = Δv / Δt**，单位 m/s²。</li><li>从静止开始的[[gleichmaessig_beschleunigt]]运动：**v = a · t**，**s = ½ · a · t²**。</li><li>时间加倍 → 速度加倍，但路程变成四倍。</li><li>瞬时速度可以通过一小段距离来测量：v = b / Δt。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[beschleunigung]] tells how quickly the speed changes: **a = Δv / Δt**, unit m/s².</li><li>For a [[gleichmaessig_beschleunigt]] motion from rest: **v = a · t** and **s = ½ · a · t²**.</li><li>Double the time → double the speed, but four times the distance.</li><li>The instantaneous speed is measured over a short distance: v = b / Δt.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Auto beschleunigt in 8 s gleichmäßig von 0 auf 20 m/s. Wie groß ist die Beschleunigung?', zh: '一辆汽车在 8 s 内从 0 匀加速到 20 m/s。加速度是多少？', en: 'A car accelerates uniformly from 0 to 20 m/s in 8 s. What is the acceleration?' },
          options: [{ de: '2,5 m/s²', zh: '2.5 m/s²', en: '2.5 m/s²' }, { de: '160 m/s²', zh: '160 m/s²', en: '160 m/s²' }, { de: '0,4 m/s²', zh: '0.4 m/s²', en: '0.4 m/s²' }],
          answer: 0,
          explain: { de: 'a = Δv / Δt = 20 m/s : 8 s = 2,5 m/s².', zh: 'a = Δv / Δt = 20 m/s ÷ 8 s = 2.5 m/s²。', en: 'a = Δv / Δt = 20 m/s ÷ 8 s = 2.5 m/s².' }
        },
        {
          q: { de: 'Ein Körper startet aus der Ruhe mit a = 2 m/s². Welchen Weg legt er in 4 s zurück?', zh: '一个物体从静止开始以 a = 2 m/s² 运动。4 s 内通过的路程是多少？', en: 'A body starts from rest with a = 2 m/s². How far does it travel in 4 s?' },
          options: [{ de: '16 m', zh: '16 m', en: '16 m' }, { de: '8 m', zh: '8 m', en: '8 m' }, { de: '32 m', zh: '32 m', en: '32 m' }],
          answer: 0,
          explain: { de: 's = ½ · a · t² = ½ · 2 m/s² · (4 s)² = 16 m.', zh: 's = ½ · a · t² = ½ × 2 m/s² × (4 s)² = 16 m。', en: 's = ½ · a · t² = ½ × 2 m/s² × (4 s)² = 16 m.' }
        },
        {
          q: { de: 'Wie sieht das v-t-Diagramm einer gleichförmigen Bewegung aus?', zh: '匀速直线运动的 v–t 图像是什么样的？', en: 'What does the v–t graph of a uniform motion look like?' },
          options: [{ de: 'Eine waagerechte Linie', zh: '一条水平线', en: 'A horizontal line' }, { de: 'Eine Gerade durch den Ursprung', zh: '一条过原点的直线', en: 'A straight line through the origin' }, { de: 'Eine Parabel', zh: '一条抛物线', en: 'A parabola' }],
          answer: 0,
          explain: { de: 'Gleichförmig heißt: Die Geschwindigkeit ändert sich nicht. Im v-t-Diagramm ist das eine waagerechte Linie. Eine Ursprungsgerade wäre eine gleichmäßig beschleunigte Bewegung aus der Ruhe.', zh: '匀速运动就是速度不变。在 v-t 图中是一条水平线。过原点的直线则表示从静止开始的匀加速运动。', en: 'Uniform means the speed does not change. In a v-t diagram that is a horizontal line. A straight line through the origin would be uniformly accelerated motion from rest.' }
        },
        {
          q: { de: 'Ein Wagen rollt aus der Ruhe gleichmäßig beschleunigt. In der doppelten Zeit legt er …', zh: '小车从静止开始做匀加速运动。时间加倍时，它通过的路程……', en: 'A cart rolls off from rest with uniform acceleration. In twice the time it covers …' },
          options: [{ de: '… den vierfachen Weg zurück.', zh: '……变成四倍。', en: '… four times the distance.' }, { de: '… den doppelten Weg zurück.', zh: '……变成两倍。', en: '… twice the distance.' }, { de: '… den gleichen Weg zurück.', zh: '……不变。', en: '… the same distance.' }],
          answer: 0,
          explain: { de: 's = ½ · a · t²: Der Weg wächst mit dem Quadrat der Zeit. Doppelte Zeit → 2² = 4-facher Weg.', zh: 's = ½ · a · t²：路程与时间的平方成正比。时间加倍 → 路程变为 2² = 4 倍。', en: 's = ½ · a · t²: the distance grows with the square of the time. Double the time → 2² = 4 times the distance.' }
        }
      ]
    }
  ]
});
