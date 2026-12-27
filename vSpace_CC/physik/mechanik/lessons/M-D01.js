/* M-D01 · Waagerechter und schräger Wurf / 平抛与斜抛运动 / Projectile motion */
Lab.lesson({
  id: 'M-D01',
  requires: ['sims/throw.js', { src: 'sims/throw3d.js', module: true }],
  sim: () => Sims.throw3d({ mode: 'horiz', v0: 1.5, drop: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'horiz', v0: 1.5, drop: true, records: [], locked: ['mode', 'v0', 'alpha', 'drop', 'start', 'record'] },
      text: {
        de: 'Ein Ball rollt über eine Tischkante, ein Wasserstrahl spritzt aus einem Schlauch: Beide fliegen in einem Bogen. Wie lässt sich diese Bahn beschreiben?\n\nEin Wurfgerät steht auf einem Stativ, **H = 80 cm** über dem Sand. Es schießt eine rote Kugel **waagerecht** mit v₀ = 1,5 m/s ab. Im selben Augenblick lässt es eine zweite, graue Kugel aus derselben Höhe einfach fallen.\n\nDer Flug dauert nicht einmal eine halbe Sekunde – er wird deshalb in Zeitlupe gezeigt, und ein Stroboskop hält alle 0,05 s die Lage der Kugeln fest.',
        zh: '球从桌子边缘滚落，水从水管里喷出：它们都沿着一条弧线飞行。怎样描述这样的轨迹呢？\n\n一台发射器装在铁架台上，离沙面 **H = 80 cm**。它以 v₀ = 1.5 m/s 把一个红色小球**水平**射出。在同一瞬间，它让第二个灰色小球从同一高度自由落下。\n\n飞行时间还不到半秒——所以用慢动作播放，频闪灯每 0.05 s 记录一次小球的位置。',
        en: 'A ball rolls off the edge of a table, water squirts from a hose: both fly in an arc. How can this path be described?\n\nA launcher sits on a stand, **H = 80 cm** above the sand. It fires a red ball **horizontally** at v₀ = 1.5 m/s. At the same instant it simply drops a second, grey ball from the same height.\n\nThe flight takes less than half a second – so it is shown in slow motion, and a stroboscope records the positions of the balls every 0.05 s.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'v0', 'alpha', 'drop', 'start', 'record'] },
      text: {
        de: 'Welche Kugel landet zuerst im Sand?',
        zh: '哪个小球先落到沙子里？',
        en: 'Which ball lands in the sand first?'
      },
      options: [
        { de: 'Beide gleichzeitig', zh: '两个同时落地', en: 'Both at the same time' },
        { de: 'Die fallende graue Kugel', zh: '自由下落的灰球', en: 'The falling grey ball' },
        { de: 'Die geworfene rote Kugel', zh: '被抛出的红球', en: 'The thrown red ball' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'v0', 'alpha', 'drop', 'record'] },
      text: {
        de: 'Schieß die Kugel ab (Klick auf das Wurfgerät oder „Abschießen“) und beobachte beide Kugeln und das Stroboskopbild.',
        zh: '发射小球（点击发射器或“发射”），观察两个小球和频闪照片。',
        en: 'Fire the ball (click the launcher or “Fire”) and watch both balls and the stroboscope picture.'
      },
      goal: s => s.mode === 'horiz' && s.drop && s.res.phase === 'done',
      done: {
        de: 'Beide Kugeln landen **gleichzeitig**, nach 0,404 s. Im Stroboskopbild liegen die rote und die graue Kugel zu jedem Zeitpunkt auf **derselben Höhe** (gestrichelte Linien). Nach rechts kommt die rote Kugel in jeder 0,05 s gleich weit voran.',
        zh: '两个小球**同时**落地，用时 0.404 s。在频闪照片中，红球和灰球在每一时刻都处在**同一高度**（虚线）。红球每 0.05 s 向右移动的距离都相同。',
        en: 'Both balls land **at the same time**, after 0.404 s. In the stroboscope picture the red and the grey ball are at **the same height** at every moment (dashed lines). To the right, the red ball moves on by the same distance in every 0.05 s.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'v0', 'alpha', 'drop', 'record'] },
      text: {
        de: 'Der [[waagerechter_wurf|waagerechte Wurf]] setzt sich aus zwei Bewegungen zusammen, die sich nicht stören ([[superposition]]):\n\n<ul><li>**waagerecht:** gleichförmig mit v₀ – es gibt keine Kraft zur Seite (Trägheit): <span class="formula">x = v₀ · t</span></li><li>**senkrecht:** freier Fall, genau wie bei der grauen Kugel: <span class="formula">y = ½ · g · t²</span></li></ul>\n\nDie Fallzeit hängt deshalb nur von der Höhe ab: H = ½ · g · t² ergibt t = √(2H / g) = √(2 · 0,80 m / 9,81 m/s²) ≈ 0,404 s – egal wie schnell die Kugel waagerecht fliegt. Die Bahn ist eine **Parabel**.',
        zh: '[[waagerechter_wurf]]由两个互不影响的运动组成（[[superposition]]）：\n\n<ul><li>**水平方向：** 以 v₀ 做匀速运动——水平方向不受力（惯性）：<span class="formula">x = v₀ · t</span></li><li>**竖直方向：** 自由落体，和灰球完全一样：<span class="formula">y = ½ · g · t²</span></li></ul>\n\n所以下落时间只取决于高度：由 H = ½ · g · t² 得 t = √(2H / g) = √(2 × 0.80 m ÷ 9.81 m/s²) ≈ 0.404 s——与小球水平飞得多快无关。轨迹是一条**抛物线**。',
        en: 'The [[waagerechter_wurf]] is made up of two motions that do not disturb each other ([[superposition]]):\n\n<ul><li>**horizontal:** uniform at v₀ – there is no sideways force (inertia): <span class="formula">x = v₀ · t</span></li><li>**vertical:** free fall, exactly like the grey ball: <span class="formula">y = ½ · g · t²</span></li></ul>\n\nSo the fall time depends only on the height: H = ½ · g · t² gives t = √(2H / g) = √(2 · 0.80 m / 9.81 m/s²) ≈ 0.404 s – no matter how fast the ball flies sideways. The path is a **parabola**.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'alpha', 'drop'] },
      text: {
        de: 'Miss die [[wurfweite]] für **v₀ = 1,0 m/s, 1,5 m/s und 2,0 m/s** und trage alle drei ein.',
        zh: '分别测量 **v₀ = 1.0 m/s、1.5 m/s 和 2.0 m/s** 时的[[wurfweite]]，三次都记录下来。',
        en: 'Measure the [[wurfweite]] for **v₀ = 1.0 m/s, 1.5 m/s and 2.0 m/s** and record all three.'
      },
      goal: s => [1.0, 1.5, 2.0].every(v => s.records.some(r => r.mode === 'horiz' && r.v0 === v)),
      done: {
        de: 'Wurfweiten 40 cm, 61 cm und 81 cm, die Flugzeit ist jedes Mal 0,404 s. Doppelte Geschwindigkeit – doppelte Weite:\n\n<span class="formula">x<sub>W</sub> = v₀ · √(2H / g)</span>\n\nIn der Tabellenzeile R / v₀ (R = Wurfweite) steht jedes Mal etwa 0,4 s – das ist die Fallzeit (kleine Abweichungen kommen vom Runden auf ganze cm).',
        zh: '射程分别是 40 cm、61 cm 和 81 cm，飞行时间每次都是 0.404 s。速度加倍，射程也加倍：\n\n<span class="formula">x<sub>W</sub> = v₀ · √(2H / g)</span>\n\n表格中 R / v₀ 一行（R 表示射程）每次都约为 0.4 s——这就是下落时间（微小差别来自射程取整到厘米）。',
        en: 'Ranges 40 cm, 61 cm and 81 cm; the flight time is 0.404 s each time. Twice the speed – twice the range:\n\n<span class="formula">x<sub>W</sub> = v₀ · √(2H / g)</span>\n\nIn the table the row R / v₀ (R = range) is about 0.4 s each time – that is the fall time (the small differences come from rounding to whole cm).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'oblique', v0: 3.0, alpha: 45, locked: ['mode', 'v0', 'alpha', 'drop', 'start', 'record'] },
      text: {
        de: 'Jetzt der [[schraeger_wurf|schräge Wurf]]: Das Wurfgerät steht auf Höhe des Sandes und schießt immer mit v₀ = 3,0 m/s, aber unter verschiedenen Winkeln α. Bei welchem Winkel fliegt die Kugel am weitesten?',
        zh: '现在是[[schraeger_wurf]]：发射器与沙面等高，每次都以 v₀ = 3.0 m/s 发射，但抛射角 α 不同。哪个角度射得最远？',
        en: 'Now the [[schraeger_wurf]]: the launcher stands at the level of the sand and always fires at v₀ = 3.0 m/s, but at different angles α. At which angle does the ball fly farthest?'
      },
      options: [
        { de: '45°', zh: '45°', en: '45°' },
        { de: '30°', zh: '30°', en: '30°' },
        { de: '60°', zh: '60°', en: '60°' },
        { de: '75°', zh: '75°', en: '75°' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'v0', 'drop'] },
      text: {
        de: 'Miss die Wurfweite für **mindestens vier Winkel**, darunter 45°, und trage sie ein. Vergleiche 30° mit 60° und 15° mit 75°.',
        zh: '至少测量**四个角度**（包括 45°）下的射程并记录。比较 30° 和 60°、15° 和 75°。',
        en: 'Measure the range for **at least four angles**, including 45°, and record them. Compare 30° with 60° and 15° with 75°.'
      },
      goal: s => { const a = new Set(s.records.filter(r => r.mode === 'oblique' && r.v0 === 3.0).map(r => r.alpha)); return a.size >= 4 && a.has(45); },
      done: {
        de: 'Bei **45°** fliegt die Kugel am weitesten: 92 cm. 30° und 60° ergeben dieselbe Weite (79 cm), ebenso 15° und 75° (46 cm). Der steile Wurf fliegt höher und länger, kommt aber waagerecht langsamer voran; der flache ist schnell, landet aber früh.',
        zh: '**45°** 时射得最远：92 cm。30° 和 60° 的射程相同（79 cm），15° 和 75° 也相同（46 cm）。抛得陡的飞得更高、时间更长，但水平方向前进得慢；抛得平的水平速度大，但很快就落地。',
        en: 'At **45°** the ball flies farthest: 92 cm. 30° and 60° give the same range (79 cm), and so do 15° and 75° (46 cm). The steep throw flies higher and longer but moves forward more slowly; the flat one is fast but lands early.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Auch beim schrägen Wurf überlagern sich zwei Bewegungen. Man zerlegt v₀ in einen waagerechten Anteil v₀ · cos α und einen senkrechten Anteil v₀ · sin α:\n\n<span class="formula">x = v₀ · cos α · t      y = v₀ · sin α · t − ½ · g · t²</span>\n\nDaraus folgt für die Wurfweite (Abwurf- und Landehöhe gleich):\n\n<span class="formula">x<sub>W</sub> = v₀² · sin(2α) / g</span>\n\nsin(2α) ist bei α = 45° am größten. Und weil sin(2 · 30°) = sin(2 · 60°), fliegen Würfe mit α und 90° − α gleich weit.\n\nIn Wirklichkeit gibt es Abweichungen: Ein Wasserstrahl oder ein Fußball wird von der Luft gebremst und fliegt nicht auf einer exakten Parabel. Beim Kugelstoßen liegt der beste Winkel meist unter 45° – nicht wegen der Luft, sondern weil die Kugel etwa 2 m über dem Boden losgelassen wird und man flacher schneller stoßen kann.',
        zh: '斜抛运动同样是两个运动的叠加。把 v₀ 分解为水平分量 v₀ · cos α 和竖直分量 v₀ · sin α：\n\n<span class="formula">x = v₀ · cos α · t      y = v₀ · sin α · t − ½ · g · t²</span>\n\n由此得出射程（抛出点和落地点等高）：\n\n<span class="formula">x<sub>W</sub> = v₀² · sin(2α) / g</span>\n\nα = 45° 时 sin(2α) 最大。又因为 sin(2 × 30°) = sin(2 × 60°)，所以抛射角为 α 和 90° − α 的两次抛射射程相同。\n\n实际情况会有偏差：水柱和足球受到空气阻力，轨迹不是严格的抛物线。推铅球时最佳角度通常小于 45°——这不是因为空气，而是因为铅球在离地约 2 m 的高处出手，而且角度较平时运动员能推得更快。',
        en: 'In the oblique throw, too, two motions are superposed. v₀ is split into a horizontal part v₀ · cos α and a vertical part v₀ · sin α:\n\n<span class="formula">x = v₀ · cos α · t      y = v₀ · sin α · t − ½ · g · t²</span>\n\nThis gives the range (launch and landing at the same height):\n\n<span class="formula">x<sub>W</sub> = v₀² · sin(2α) / g</span>\n\nsin(2α) is largest at α = 45°. And because sin(2 · 30°) = sin(2 · 60°), throws at α and 90° − α go equally far.\n\nIn reality there are deviations: a water jet or a football is slowed by the air and does not fly on an exact parabola. In shot put the best angle is usually below 45° – not because of the air, but because the shot is released about 2 m above the ground and athletes can push faster at a flatter angle.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Würfe sind eine [[superposition]] aus einer gleichförmigen Bewegung (waagerecht) und dem freien Fall (senkrecht). Die Bahn ist eine Parabel (ohne Luftwiderstand).</li><li>[[waagerechter_wurf]]: x = v₀ · t, y = ½ · g · t². Die Flugzeit hängt nur von der Abwurfhöhe ab; x<sub>W</sub> = v₀ · √(2H / g).</li><li>[[schraeger_wurf]] auf gleicher Höhe: x<sub>W</sub> = v₀² · sin(2α) / g, am weitesten bei 45°; α und 90° − α ergeben dieselbe Weite.</li></ul>',
        zh: '**小结**\n\n<ul><li>抛体运动是水平方向的匀速运动和竖直方向的自由落体的[[superposition]]。（不计空气阻力时）轨迹是抛物线。</li><li>[[waagerechter_wurf]]：x = v₀ · t，y = ½ · g · t²。飞行时间只取决于抛出高度；x<sub>W</sub> = v₀ · √(2H / g)。</li><li>落点与抛出点等高的[[schraeger_wurf]]：x<sub>W</sub> = v₀² · sin(2α) / g，45° 时最远；α 和 90° − α 的射程相同。</li></ul>',
        en: '**Summary**\n\n<ul><li>Throws are a [[superposition]] of a uniform motion (horizontal) and free fall (vertical). The path is a parabola (without air resistance).</li><li>[[waagerechter_wurf]]: x = v₀ · t, y = ½ · g · t². The flight time depends only on the launch height; x<sub>W</sub> = v₀ · √(2H / g).</li><li>[[schraeger_wurf]] at equal heights: x<sub>W</sub> = v₀² · sin(2α) / g, farthest at 45°; α and 90° − α give the same range.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Kugel rollt mit 2 m/s über eine 1,25 m hohe Tischkante (g ≈ 10 m/s²). Wie lange fällt sie?', zh: '一个小球以 2 m/s 的速度从 1.25 m 高的桌边滚落（g ≈ 10 m/s²）。它下落多长时间？', en: 'A ball rolls off a 1.25 m high table edge at 2 m/s (g ≈ 10 m/s²). How long does it fall?' },
          options: [{ de: '0,5 s', zh: '0.5 s', en: '0.5 s' }, { de: '0,25 s', zh: '0.25 s', en: '0.25 s' }, { de: '1,0 s', zh: '1.0 s', en: '1.0 s' }],
          answer: 0,
          explain: { de: 'Senkrecht fällt die Kugel frei, egal wie schnell sie waagerecht ist: h = ½ · g · t² → t = √(2 · 1,25 m / 10 m/s²) = √0,25 s² = 0,5 s.', zh: '在竖直方向上，球自由下落，与水平速度无关：h = ½ · g · t² → t = √(2 × 1.25 m ÷ 10 m/s²) = √0.25 s² = 0.5 s。', en: 'Vertically the ball falls freely, however fast it moves horizontally: h = ½ · g · t² → t = √(2 × 1.25 m ÷ 10 m/s²) = √0.25 s² = 0.5 s.' }
        },
        {
          q: { de: 'Dieselbe Kugel (2 m/s, Tischhöhe 1,25 m): Wie weit vom Tisch entfernt landet sie?', zh: '还是这个小球（2 m/s，桌高 1.25 m）：它落在离桌边多远的地方？', en: 'The same ball (2 m/s, table height 1.25 m): how far from the table does it land?' },
          options: [{ de: '1,0 m', zh: '1.0 m', en: '1.0 m' }, { de: '2,5 m', zh: '2.5 m', en: '2.5 m' }, { de: '0,5 m', zh: '0.5 m', en: '0.5 m' }],
          answer: 0,
          explain: { de: 'Waagerecht fliegt die Kugel gleichförmig weiter: x = v₀ · t = 2 m/s · 0,5 s = 1,0 m.', zh: '水平方向上球做匀速运动：x = v₀ · t = 2 m/s × 0.5 s = 1.0 m。', en: 'Horizontally the ball moves on uniformly: x = v₀ · t = 2 m/s × 0.5 s = 1.0 m.' }
        },
        {
          q: { de: 'Ein Ball wird auf ebenem Boden mit 20° geworfen und landet 8 m entfernt (ohne Luftwiderstand). Unter welchem anderen Winkel landet er (gleiches v₀) ebenso weit?', zh: '在水平地面上以 20° 抛出一个球，它落在 8 m 远处（不计空气阻力）。以同样的 v₀，用哪个角度抛出也会落在同样远的地方？', en: 'On level ground a ball thrown at 20° lands 8 m away (no air resistance). At which other angle (same v₀) does it land just as far?' },
          options: [{ de: '70°', zh: '70°', en: '70°' }, { de: '40°', zh: '40°', en: '40°' }, { de: '45°', zh: '45°', en: '45°' }],
          answer: 0,
          explain: { de: 'Ohne Luftwiderstand ist die Wurfweite auf ebenem Boden proportional zu sin(2α). Zwei Winkel, die sich zu 90° ergänzen, geben dieselbe Weite: sin 40° = sin 140°. Zu 20° gehört also 70°. 45° gäbe die größte Weite.', zh: '没有空气阻力时，在水平地面上的射程与 sin(2α) 成正比。两个互余的角（和为 90°）射程相同：sin 40° = sin 140°。所以与 20° 对应的是 70°。45° 时射程最远。', en: 'Without air resistance, the range on level ground is proportional to sin(2α). Two angles that add up to 90° give the same range: sin 40° = sin 140°. So 20° goes with 70°. 45° would give the greatest range.' }
        },
        {
          q: { de: 'Warum ist die waagerechte Geschwindigkeit beim Wurf (ohne Luftwiderstand) konstant?', zh: '为什么（不计空气阻力时）抛体的水平速度保持不变？', en: 'Why is the horizontal speed constant during a throw (without air resistance)?' },
          options: [{ de: 'Waagerecht wirkt keine Kraft – Trägheit.', zh: '水平方向不受力——惯性。', en: 'No force acts horizontally – inertia.' }, { de: 'Die Gewichtskraft zieht auch zur Seite.', zh: '重力也向侧面拉。', en: 'Gravity pulls sideways too.' }, { de: 'Das Wurfgerät schiebt weiter.', zh: '发射器一直在推它。', en: 'The launcher keeps pushing.' }],
          answer: 0,
          explain: { de: 'Nach dem Abwurf wirkt (ohne Luft) nur die Gewichtskraft, und die zeigt senkrecht nach unten. Waagerecht wirkt keine Kraft, also bleibt die waagerechte Geschwindigkeit nach dem Trägheitsgesetz erhalten. Das Wurfgerät wirkt nach dem Abwurf nicht mehr.', zh: '抛出后（不计空气阻力）只有重力作用，而重力竖直向下。水平方向不受力，所以根据惯性定律，水平速度保持不变。抛出后，抛射装置就不再起作用了。', en: 'After release (without air) only the weight acts, and it points straight down. No force acts horizontally, so by the law of inertia the horizontal speed stays the same. The launcher no longer acts after release.' }
        }
      ]
    }
  ]
});
