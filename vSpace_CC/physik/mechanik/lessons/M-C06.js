/* M-C06 · Energieerhaltung / 能量守恒 / Conservation of energy */
Lab.lesson({
  id: 'M-C06',
  requires: ['sims/pendulum.js', { src: 'sims/pendulum3d.js', module: true }],
  sim: () => Sims.pendulum3d({ ball: 'steel', h: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { ball: 'steel', h: 20, peg: false, fric: false, records: [], locked: ['ball', 'h', 'peg', 'fric', 'start', 'record'] },
      text: {
        de: 'Ein Fadenpendel: eine Stahlkugel (260 g, d = 4 cm) an einem Faden, 1 m von der Aufhängung bis zur Kugelmitte. Die Kugel wird um **h = 20 cm** angehoben und festgehalten. Die Tafel dahinter zeigt Höhenlinien; die Starthöhe ist farbig markiert.\n\nOben hat die Kugel [[lageenergie]] E<sub>pot</sub> = m · g · h = 0,26 kg · 9,81 N/kg · 0,20 m ≈ 0,51 J = **510 mJ**. Das zeigt der blaue Balken unter dem 3D-Bild.\n\nAm tiefsten Punkt steht eine Lichtschranke.',
        zh: '这是一个单摆：一个钢球（260 g，d = 4 cm）挂在细线上，从悬点到球心长 1 m。小球被拉高 **h = 20 cm** 并被拉住。后面的板上画有高度线，释放高度用彩色标出。\n\n在高处，小球具有[[lageenergie]] E<sub>pot</sub> = m · g · h = 0.26 kg × 9.81 N/kg × 0.20 m ≈ 0.51 J = **510 mJ**。3D 画面下方的蓝色柱子表示它。\n\n在最低点放着一个光电门。',
        en: 'A thread pendulum: a steel ball (260 g, d = 4 cm) on a thread, 1 m from the pivot to the centre of the ball. The ball is pulled up by **h = 20 cm** and held. The board behind shows height lines; the release height is marked in colour.\n\nAt the top the ball has [[lageenergie]] E<sub>pot</sub> = m · g · h = 0.26 kg · 9.81 N/kg · 0.20 m ≈ 0.51 J = **510 mJ**. The blue bar below the 3D view shows it.\n\nA light gate stands at the lowest point.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['ball', 'h', 'peg', 'fric', 'start', 'record'] },
      text: {
        de: 'Die Kugel wird losgelassen. Reibung gibt es (fast) keine. Wie hoch schwingt sie auf der anderen Seite?',
        zh: '松开小球。（几乎）没有摩擦。它在另一侧能摆到多高？',
        en: 'The ball is released. There is (almost) no friction. How high does it swing on the other side?'
      },
      options: [
        { de: 'Genau bis zur Starthöhe', zh: '正好摆到释放时的高度', en: 'Exactly to the release height' },
        { de: 'Weniger hoch', zh: '比释放高度低', en: 'Not as high' },
        { de: 'Höher', zh: '比释放高度高', en: 'Higher' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['ball', 'h', 'peg', 'fric', 'record'] },
      text: {
        de: 'Lass die Kugel los (Klick auf die Kugel oder „Loslassen“) und beobachte das Pendel und die Energiebalken eine Weile.',
        zh: '释放小球（点击小球或“释放”），观察单摆和能量柱一段时间。',
        en: 'Release the ball (click the ball or “Release”) and watch the pendulum and the energy bars for a while.'
      },
      goal: s => !!s.res.meas,
      done: {
        de: 'Die Kugel schwingt auf beiden Seiten bis zur markierten Linie. Beim Herunterschwingen wird [[lageenergie]] in [[bewegungsenergie]] umgewandelt, beim Hochschwingen wieder zurück. Am tiefsten Punkt ist alles Bewegungsenergie, an den Umkehrpunkten alles Lageenergie. Die **Summe bleibt immer 510 mJ** (grauer Balken, gestrichelte Linie).',
        zh: '小球在两侧都摆到标记线的高度。向下摆时，[[lageenergie]]转化为[[bewegungsenergie]]；向上摆时又转化回来。在最低点全部是动能，在最高点全部是势能。**总能量始终是 510 mJ**（灰色柱子、虚线）。',
        en: 'The ball swings up to the marked line on both sides. On the way down [[lageenergie]] is converted into [[bewegungsenergie]], on the way up back again. At the lowest point it is all kinetic energy, at the turning points all potential energy. The **sum always stays 510 mJ** (grey bar, dashed line).'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['ball', 'h', 'peg', 'fric', 'record'] },
      text: {
        de: 'Wie viel [[bewegungsenergie]] ein Körper hat, hängt von seiner Masse und seiner Geschwindigkeit ab:\n\n<span class="formula">E<sub>kin</sub> = ½ · m · v²</span>\n\nDoppelte Geschwindigkeit bedeutet vierfache Bewegungsenergie.\n\nDie Geschwindigkeit am tiefsten Punkt misst die Lichtschranke: Die Kugel (d = 4 cm) unterbricht den Lichtstrahl für die Zeit Δt, also ist v = d / Δt.',
        zh: '物体的[[bewegungsenergie]]取决于它的质量和速度：\n\n<span class="formula">E<sub>kin</sub> = ½ · m · v²</span>\n\n速度加倍，动能变成四倍。\n\n最低点的速度由光电门测出：小球（d = 4 cm）挡住光线的时间是 Δt，所以 v = d / Δt。',
        en: 'How much [[bewegungsenergie]] a body has depends on its mass and its speed:\n\n<span class="formula">E<sub>kin</sub> = ½ · m · v²</span>\n\nTwice the speed means four times the kinetic energy.\n\nThe speed at the lowest point is measured by the light gate: the ball (d = 4 cm) interrupts the beam for the time Δt, so v = d / Δt.'
      }
    },
    {
      type: 'task',
      sim: { h: 20, locked: ['ball', 'h', 'peg', 'fric'] },
      text: {
        de: 'Lass die Kugel aus h = 20 cm los und trage die Messwerte ein, sobald sie durch die Lichtschranke geschwungen ist. Vergleiche E<sub>pot</sub> oben mit E<sub>kin</sub> unten.',
        zh: '从 h = 20 cm 处释放小球，等它摆过光电门后记录数据。比较顶端的 E<sub>pot</sub> 和底端的 E<sub>kin</sub>。',
        en: 'Release the ball from h = 20 cm and record the values once it has swung through the gate. Compare E<sub>pot</sub> at the top with E<sub>kin</sub> at the bottom.'
      },
      goal: s => s.records.some(r => r.ball === 'steel' && r.h === 20 && !r.fric),
      done: {
        de: 'Δt = 0,0202 s, also v = 0,04 m / 0,0202 s ≈ **1,98 m/s**. Damit ist E<sub>kin</sub> = ½ · 0,26 kg · (1,98 m/s)² ≈ **510 mJ** – genau so viel wie die Lageenergie oben.',
        zh: 'Δt = 0.0202 s，所以 v = 0.04 m ÷ 0.0202 s ≈ **1.98 m/s**。于是 E<sub>kin</sub> = ½ × 0.26 kg × (1.98 m/s)² ≈ **510 mJ**——正好等于顶端的势能。',
        en: 'Δt = 0.0202 s, so v = 0.04 m / 0.0202 s ≈ **1.98 m/s**. That gives E<sub>kin</sub> = ½ · 0.26 kg · (1.98 m/s)² ≈ **510 mJ** – exactly as much as the potential energy at the top.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['ball', 'peg', 'fric'] },
      text: {
        de: 'Miss auch für **h = 10 cm** und **h = 40 cm** (Schieberegler oder Kugel im 3D-Bild ziehen, solange sie festgehalten wird).',
        zh: '再测量 **h = 10 cm** 和 **h = 40 cm** 的情况（用滑块，或在小球被拉住时在 3D 画面中拖动它）。',
        en: 'Also measure for **h = 10 cm** and **h = 40 cm** (use the slider, or drag the ball in the 3D view while it is held).'
      },
      goal: s => [10, 40].every(h => s.records.some(r => r.ball === 'steel' && r.h === h && !r.fric)),
      done: {
        de: 'Jedes Mal ist E<sub>kin</sub> unten so groß wie E<sub>pot</sub> oben (bis auf wenige mJ, weil Δt gerundet ist). Aus ½ · m · v² = m · g · h folgt\n\n<span class="formula">v = √(2 · g · h)</span>\n\nViermal so hoch (40 cm statt 10 cm) ergibt doppelte Geschwindigkeit: 2,80 m/s statt 1,40 m/s.',
        zh: '每次底端的 E<sub>kin</sub> 都等于顶端的 E<sub>pot</sub>（由于 Δt 经过舍入，会相差几 mJ）。由 ½ · m · v² = m · g · h 可以得到\n\n<span class="formula">v = √(2 · g · h)</span>\n\n高度变成四倍（40 cm 而不是 10 cm），速度变成两倍：2.80 m/s 而不是 1.40 m/s。',
        en: 'Each time E<sub>kin</sub> at the bottom is as large as E<sub>pot</sub> at the top (apart from a few mJ, because Δt is rounded). From ½ · m · v² = m · g · h it follows that\n\n<span class="formula">v = √(2 · g · h)</span>\n\nFour times as high (40 cm instead of 10 cm) gives twice the speed: 2.80 m/s instead of 1.40 m/s.'
      }
    },
    {
      type: 'predict',
      sim: { ball: 'wood', h: 20, locked: ['ball', 'h', 'peg', 'fric', 'start', 'record'] },
      text: {
        de: 'Jetzt hängt eine Holzkugel (20 g) am Faden, wieder h = 20 cm. Wie schnell ist sie am tiefsten Punkt?',
        zh: '现在挂一个木球（20 g），仍然 h = 20 cm。它在最低点的速度是多少？',
        en: 'Now a wooden ball (20 g) hangs on the thread, again h = 20 cm. How fast is it at the lowest point?'
      },
      options: [
        { de: 'Genauso schnell wie die Stahlkugel', zh: '和钢球一样快', en: 'Just as fast as the steel ball' },
        { de: 'Langsamer, weil sie leichter ist', zh: '更慢，因为它更轻', en: 'Slower, because it is lighter' },
        { de: 'Schneller, weil sie leichter ist', zh: '更快，因为它更轻', en: 'Faster, because it is lighter' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['ball', 'h', 'peg', 'fric'] },
      text: {
        de: 'Lass die Holzkugel aus 20 cm schwingen und trage die Werte ein.',
        zh: '让木球从 20 cm 处摆下，并记录数据。',
        en: 'Let the wooden ball swing from 20 cm and record the values.'
      },
      goal: s => s.records.some(r => r.ball === 'wood' && r.h === 20 && !r.fric),
      done: {
        de: 'Wieder Δt = 0,0202 s und v ≈ 1,98 m/s. Die Masse kürzt sich in ½ · m · v² = m · g · h heraus. Die Holzkugel hat zwar viel weniger Energie (39 mJ), aber auch sie wandelt ihre ganze Lageenergie in Bewegungsenergie um. (Wie beim freien Fall – dort fielen Stahl- und Holzkugel auch gleich schnell.)',
        zh: 'Δt 仍然是 0.0202 s，v ≈ 1.98 m/s。在 ½ · m · v² = m · g · h 中质量可以约去。木球的能量虽然少得多（39 mJ），但它同样把全部势能转化成了动能。（和自由落体一样——那里钢球和木球也下落得一样快。）',
        en: 'Again Δt = 0.0202 s and v ≈ 1.98 m/s. The mass cancels out in ½ · m · v² = m · g · h. The wooden ball has much less energy (39 mJ), but it too converts all its potential energy into kinetic energy. (Just as in free fall – there the steel and the wooden ball also fell equally fast.)'
      }
    },
    {
      type: 'predict',
      sim: { ball: 'steel', h: 20, peg: true, locked: ['ball', 'h', 'peg', 'fric', 'start', 'record'] },
      text: {
        de: 'Jetzt steckt ein Stift 50 cm unter der Aufhängung. Auf der rechten Seite wickelt sich der Faden darum, und die Kugel schwingt auf einem kleineren Kreis. Wie hoch kommt sie dort?',
        zh: '现在在悬点下方 50 cm 处插了一个钉子。在右侧，细线被钉子挡住，小球沿一个较小的圆弧摆动。它在那一侧能摆到多高？',
        en: 'Now a pin sits 50 cm below the pivot. On the right-hand side the thread catches on it, and the ball swings on a smaller circle. How high does it get there?'
      },
      options: [
        { de: 'Wieder genau bis zur Starthöhe', zh: '仍然正好到释放高度', en: 'Again exactly to the release height' },
        { de: 'Weniger hoch, weil der Faden kürzer ist', zh: '低一些，因为线变短了', en: 'Not as high, because the thread is shorter' },
        { de: 'Höher, weil der Kreis kleiner ist', zh: '高一些，因为圆弧更小', en: 'Higher, because the circle is smaller' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['ball', 'h', 'peg', 'fric', 'record'] },
      text: {
        de: 'Lass die Kugel mit dem Stift schwingen. Achte auf die markierte Linie auf der rechten Seite.',
        zh: '让小球在有钉子的情况下摆动。注意右侧的标记线。',
        en: 'Let the ball swing with the pin. Watch the marked line on the right-hand side.'
      },
      goal: s => s.peg && !!s.res.meas,
      done: {
        de: 'Die Kugel steigt auf dem kleineren Kreis steiler an – und kommt trotzdem genau bis zur Starthöhe. Galileo Galilei hat diesen Versuch schon um 1600 gemacht. Die Höhe hängt nur von der Energie ab, nicht vom Weg.',
        zh: '小球沿较小的圆弧更陡地上升——但仍然正好到达释放高度。伽利略在 1600 年左右就做过这个实验。小球能到达的高度只取决于能量，而与路径无关。',
        en: 'The ball rises more steeply on the smaller circle – and still reaches exactly the release height. Galileo Galilei did this experiment around 1600. The height depends only on the energy, not on the path.'
      }
    },
    {
      type: 'task',
      sim: { peg: false, fric: true, locked: ['ball', 'h', 'peg', 'fric', 'record'] },
      text: {
        de: 'In Wirklichkeit gibt es immer etwas Reibung (Luft, Aufhängung). Jetzt ist sie eingeschaltet – übertrieben stark, damit man sie gut sieht. Lass die Kugel los und beobachte einige Schwingungen und den roten Balken.',
        zh: '实际上总会有一些摩擦（空气、悬点）。现在打开了摩擦——为了看得清楚，故意设得比较大。释放小球，观察几次摆动和红色的柱子。',
        en: 'In reality there is always some friction (air, pivot). Now it is switched on – exaggerated, so that you can see it well. Release the ball and watch a few swings and the red bar.'
      },
      goal: s => s.fric && !!s.res.meas,
      done: {
        de: 'Die Kugel kommt jedes Mal etwas weniger hoch, die Schwingung wird kleiner. Die Energie ist aber nicht verschwunden: Sie wurde durch die Reibung in [[innere_energie]] umgewandelt – Luft und Aufhängung werden ein klein wenig wärmer. Die Summe (grauer Balken) bleibt 510 mJ.',
        zh: '小球每次都摆得低一点，摆动越来越小。但能量并没有消失：它通过摩擦转化成了[[innere_energie]]——空气和悬点会稍微变热一点。总和（灰色柱子）仍然是 510 mJ。',
        en: 'The ball gets a little less high each time, the swing gets smaller. But the energy has not disappeared: friction has converted it into [[innere_energie]] – the air and the pivot get a tiny bit warmer. The sum (grey bar) stays 510 mJ.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Das ist der [[energieerhaltung]]:\n\n*Energie kann weder erzeugt noch vernichtet werden. Sie wird nur von einer Form in eine andere umgewandelt. In einem abgeschlossenen System bleibt die Gesamtenergie gleich.*\n\nBeispiele:\n<ul><li>Achterbahn: Der Wagen wird hochgezogen (Lageenergie), saust hinunter (Bewegungsenergie) und kann ohne Antrieb nie höher kommen als sein Start.</li><li>Wasserkraftwerk: Lageenergie des Wassers → Bewegungsenergie → elektrische Energie.</li><li>Bremsen: Bewegungsenergie → innere Energie (die Bremsscheiben werden heiß).</li></ul>\n\nEine Maschine, die ohne Energiezufuhr ewig läuft (ein Perpetuum mobile), ist deshalb unmöglich. „Energie sparen“ heißt eigentlich: weniger Energie in Formen umwandeln, die wir nicht mehr nutzen können, z. B. Wärme in der Umgebung.',
        zh: '这就是[[energieerhaltung]]：\n\n*能量既不会凭空产生，也不会凭空消失。它只会从一种形式转化为另一种形式。在一个封闭系统中，总能量保持不变。*\n\n例子：\n<ul><li>过山车：车厢被拉上去（势能），冲下来（动能），在没有动力的情况下，它永远不可能比起点更高。</li><li>水力发电站：水的势能 → 动能 → 电能。</li><li>刹车：动能 → 内能（刹车盘会变得很烫）。</li></ul>\n\n所以，不需要输入能量就能永远运转的机器（永动机）是不可能的。“节约能源”实际上是指：少把能量转化成我们无法再利用的形式，例如散失到环境中的热。',
        en: 'This is the [[energieerhaltung]]:\n\n*Energy can neither be created nor destroyed. It is only converted from one form into another. In a closed system the total energy stays the same.*\n\nExamples:\n<ul><li>Roller coaster: the car is pulled up (potential energy), races down (kinetic energy) and without a drive can never get higher than its start.</li><li>Hydroelectric power station: potential energy of the water → kinetic energy → electrical energy.</li><li>Braking: kinetic energy → internal energy (the brake discs get hot).</li></ul>\n\nA machine that runs forever without an energy supply (a perpetual motion machine) is therefore impossible. “Saving energy” really means converting less energy into forms we can no longer use, such as heat in the surroundings.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[lageenergie]]: **E<sub>pot</sub> = m · g · h**; [[bewegungsenergie]]: **E<sub>kin</sub> = ½ · m · v²**.</li><li>Beim Pendel (und beim Fallen) wandelt sich Lageenergie in Bewegungsenergie um und zurück; ohne Reibung bleibt die Summe gleich.</li><li>Aus m · g · h = ½ · m · v² folgt **v = √(2 · g · h)** – unabhängig von der Masse.</li><li>Mit Reibung entsteht [[innere_energie]]; die Gesamtenergie bleibt trotzdem erhalten ([[energieerhaltung]]).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[lageenergie]]：**E<sub>pot</sub> = m · g · h**；[[bewegungsenergie]]：**E<sub>kin</sub> = ½ · m · v²**。</li><li>单摆摆动（以及物体下落）时，势能转化为动能，又转化回来；没有摩擦时，两者之和保持不变。</li><li>由 m · g · h = ½ · m · v² 可得 **v = √(2 · g · h)**——与质量无关。</li><li>有摩擦时会产生[[innere_energie]]；但总能量仍然守恒（[[energieerhaltung]]）。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[lageenergie]]: **E<sub>pot</sub> = m · g · h**; [[bewegungsenergie]]: **E<sub>kin</sub> = ½ · m · v²**.</li><li>In a pendulum (and when falling) potential energy turns into kinetic energy and back; without friction the sum stays the same.</li><li>From m · g · h = ½ · m · v² it follows that **v = √(2 · g · h)** – independent of the mass.</li><li>With friction, [[innere_energie]] is produced; the total energy is still conserved ([[energieerhaltung]]).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Stein fällt aus 5 m Höhe (ohne Luftwiderstand). Wie schnell ist er unten?', zh: '一块石头从 5 m 高处落下（不计空气阻力）。它到达地面时的速度是多少？', en: 'A stone falls from a height of 5 m (no air resistance). How fast is it at the bottom?' },
          options: [{ de: 'etwa 9,9 m/s', zh: '约 9.9 m/s', en: 'about 9.9 m/s' }, { de: 'etwa 49 m/s', zh: '约 49 m/s', en: 'about 49 m/s' }, { de: 'etwa 98 m/s', zh: '约 98 m/s', en: 'about 98 m/s' }],
          answer: 0,
          explain: { de: 'E<sub>pot</sub> oben = E<sub>kin</sub> unten: m · g · h = ½ · m · v², also v = √(2 · g · h) = √(2 · 9,81 m/s² · 5 m) ≈ 9,9 m/s. Die Masse kürzt sich heraus.', zh: '顶端的 E<sub>pot</sub> = 底端的 E<sub>kin</sub>：m · g · h = ½ · m · v²，所以 v = √(2 · g · h) = √(2 × 9.81 m/s² × 5 m) ≈ 9.9 m/s。质量约掉了。', en: 'E<sub>pot</sub> at the top = E<sub>kin</sub> at the bottom: m · g · h = ½ · m · v², so v = √(2 · g · h) = √(2 × 9.81 m/s² × 5 m) ≈ 9.9 m/s. The mass cancels.' }
        },
        {
          q: { de: 'Wo hat ein schwingendes Pendel die größte Bewegungsenergie?', zh: '摆动的单摆在哪里动能最大？', en: 'Where does a swinging pendulum have the greatest kinetic energy?' },
          options: [{ de: 'Am tiefsten Punkt', zh: '在最低点', en: 'At the lowest point' }, { de: 'An den Umkehrpunkten', zh: '在最高点（转折点）', en: 'At the turning points' }, { de: 'Überall gleich', zh: '处处一样', en: 'The same everywhere' }],
          answer: 0,
          explain: { de: 'Am tiefsten Punkt ist die Lageenergie am kleinsten, also ist dort am meisten in Bewegungsenergie umgewandelt – das Pendel ist am schnellsten. An den Umkehrpunkten steht es kurz still: E<sub>kin</sub> = 0.', zh: '在最低点重力势能最小，所以那里转化成的动能最多——摆动得最快。在转折点摆球短暂静止：E<sub>kin</sub> = 0。', en: 'At the lowest point the potential energy is smallest, so the most has been converted into kinetic energy there – the pendulum is fastest. At the turning points it stops briefly: E<sub>kin</sub> = 0.' }
        },
        {
          q: { de: 'Ein Auto fährt doppelt so schnell. Wie ändert sich seine Bewegungsenergie?', zh: '一辆汽车的速度变成原来的两倍。它的动能怎样变化？', en: 'A car goes twice as fast. How does its kinetic energy change?' },
          options: [{ de: 'Sie wird viermal so groß.', zh: '变成四倍。', en: 'It becomes four times as large.' }, { de: 'Sie wird doppelt so groß.', zh: '变成两倍。', en: 'It becomes twice as large.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'E<sub>kin</sub> = ½ · m · v²: Die Geschwindigkeit geht im Quadrat ein. Doppelte Geschwindigkeit → 2² = 4-fache Bewegungsenergie. Deshalb ist auch der Bremsweg viermal so lang.', zh: 'E<sub>kin</sub> = ½ · m · v²：速度是平方关系。速度加倍 → 动能变为 2² = 4 倍。所以刹车距离也变为四倍。', en: 'E<sub>kin</sub> = ½ · m · v²: the speed enters squared. Double the speed → 2² = 4 times the kinetic energy. That is why the braking distance is four times as long too.' }
        },
        {
          q: { de: 'Ein Pendel mit Reibung kommt nach einiger Zeit zur Ruhe. Wo ist seine Energie geblieben?', zh: '有摩擦的单摆过一段时间后会停下来。它的能量到哪里去了？', en: 'A pendulum with friction comes to rest after a while. Where has its energy gone?' },
          options: [{ de: 'Sie ist zu innerer Energie der Umgebung geworden – Luft und Aufhängung sind ein wenig wärmer.', zh: '变成了周围环境的内能——空气和悬挂点变得稍微热了一点。', en: 'It has become internal energy of the surroundings – the air and the support are a little warmer.' }, { de: 'Sie ist verschwunden.', zh: '消失了。', en: 'It has disappeared.' }, { de: 'Sie steckt noch als Lageenergie in der Kugel.', zh: '仍以势能的形式储存在小球里。', en: 'It is still stored in the ball as potential energy.' }],
          answer: 0,
          explain: { de: 'Energie geht nicht verloren. Durch Luftwiderstand und Reibung in der Aufhängung wird sie nach und nach in innere Energie umgewandelt: Luft und Aufhängung werden ein klein wenig wärmer. Am tiefsten Punkt hat die ruhende Kugel keine nutzbare Lageenergie mehr.', zh: '能量不会消失。通过空气阻力和悬挂点的摩擦，它逐渐转化为内能：空气和悬挂点会稍微变热。静止在最低点的摆球已经没有可利用的重力势能了。', en: 'Energy is not lost. Through air resistance and friction at the pivot it is gradually converted into internal energy: the air and the pivot get a tiny bit warmer. The ball at rest at the lowest point has no usable potential energy left.' }
        }
      ]
    }
  ]
});
