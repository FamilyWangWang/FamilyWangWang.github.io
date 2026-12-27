/* U-C02 · Der Sternhimmel dreht sich: die Himmelskugel / 转动的星空：天球 / The turning sky: the celestial sphere */
Lab.lesson({
  id: 'U-C02',
  requires: [{ src: 'sims/astro3d.js', module: true }],
  sim: () => Sims.astro3d({ mode: 'sky', slat: 50, lst: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, hide: true, locked: ['slat', 'lst', 'trails'] },
      text: {
        de: 'Für einen Beobachter sieht es so aus, als säßen alle Sterne auf einer riesigen Kugel um ihn herum: der **Himmelskugel**. Die Halbkugel über dem Horizont ist hier als durchsichtige Kuppel gezeichnet, du blickst nach Norden.\n\nWeil sich die Erde dreht, scheint sich die Himmelskugel in umgekehrter Richtung zu drehen, einmal am Tag. Ihre Drehachse zeigt auf den **[[himmelspol]]**, der fast genau beim Polarstern (Polaris) liegt. Der rote gestrichelte Kreis ist der Himmelsäquator, die Verlängerung des Erdäquators.\n\nEingezeichnet sind der Große Wagen, die Kassiopeia und der Orion.',
        zh: '对观察者来说，所有恒星看起来都镶嵌在环绕他的一个巨大球面上：这就是**天球**。地平线以上的半个天球在这里画成透明的穹顶，你正面朝北方。\n\n由于地球自转，天球看起来以相反的方向转动，每天一圈。它的转轴指向**[[himmelspol]]**，天极几乎正好在北极星附近。红色虚线圆是天赤道，即地球赤道的延伸。\n\n图中画出了北斗七星、仙后座和猎户座。',
        en: 'To an observer it looks as if all stars sat on a huge sphere around them: the **celestial sphere**. The half above the horizon is drawn here as a transparent dome; you are looking north.\n\nBecause the Earth turns, the celestial sphere seems to turn the other way, once a day. Its axis points to the **[[himmelspol]]**, which lies almost exactly at the Pole Star (Polaris). The red dashed circle is the celestial equator, the extension of the Earth\'s equator.\n\nShown are the Big Dipper, Cassiopeia and Orion.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, reset: true, hide: true, locked: ['slat', 'trails'] },
      text: {
        de: 'Lass die Zeit laufen: Stelle nacheinander mindestens vier verschiedene Uhrzeiten ein und beobachte den Großen Wagen und den Polarstern.',
        zh: '让时间流逝：依次调到至少四个不同的时间，观察北斗七星和北极星。',
        en: 'Let time run: set at least four different times one after another and watch the Big Dipper and the Pole Star.'
      },
      goal: s => s.seen.filter(x => x.startsWith('k:50:')).length >= 4,
      done: {
        de: 'Der Große Wagen kreist gegen den Uhrzeigersinn um den Polarstern, der fast still steht. Sterne weiter weg vom Pol gehen im Osten auf (rechts, wenn man nach Norden schaut, liegt Osten) und im Westen unter, wie die Sonne; Sterne nahe am Pol gehen nie unter. (Die Simulation zeigt die Sterne auch tagsüber.)',
        zh: '北斗七星绕着几乎不动的北极星逆时针转动。离天极较远的恒星像太阳一样东升西落（面朝北方时，东在右边）；天极附近的恒星永不落下。（模拟中白天也显示星星。）',
        en: 'The Big Dipper circles anticlockwise around the Pole Star, which barely moves. Stars farther from the pole rise in the east (on the right when you face north) and set in the west, like the Sun; stars near the pole never set. (The simulation also shows the stars in daytime.)'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, hide: true, locked: ['slat', 'lst', 'trails'] },
      text: {
        de: 'Der Himmelspol liegt genau in Verlängerung der Erdachse. Wie hoch über dem Nordhorizont steht der Polarstern für einen Beobachter auf 50° nördlicher Breite?',
        zh: '天极正好在地轴的延长线上。对北纬 50° 的观察者来说，北极星在北方地平线以上多高？',
        en: 'The celestial pole lies exactly on the extension of the Earth\'s axis. How high above the northern horizon is the Pole Star for an observer at latitude 50° north?'
      },
      options: [
        { de: 'Etwa 50°', zh: '约 50°', en: 'About 50°' },
        { de: 'Etwa 40°', zh: '约 40°', en: 'About 40°' },
        { de: 'Etwa 90°', zh: '约 90°', en: 'About 90°' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, locked: ['slat', 'lst', 'trails'] },
      text: {
        de: 'Die **Polhöhe ist gleich der geographischen Breite**: Am Nordpol steht der Polarstern im Zenit, am Äquator am Horizont. Seefahrer haben so ihre Breite bestimmt. (Polaris ist 0,7° vom Pol entfernt; darum schwankt seine Höhe ein wenig.)\n\nSterne nahe am Pol gehen nie unter: Sie sind **[[zirkumpolar]]**. Ein Stern mit der Deklination δ (seinem Abstand vom Himmelsäquator) ist zirkumpolar, wenn sein Abstand zum Pol kleiner als die Polhöhe ist:\n\n<span class="formula">δ > 90° − φ</span>\n\nIn 50° N also für δ > 40°: Großer Wagen (δ ≈ 49° … 62°) und Kassiopeia (δ ≈ 57° … 64°). Orion (δ ≈ −10° … +7°) geht auf und unter.',
        zh: '**天极高度等于地理纬度**：在北极，北极星位于天顶；在赤道，它在地平线上。航海者就是这样测定纬度的。（北极星离天极 0.7°，所以它的高度会略有变化。）\n\n靠近天极的恒星永不落下：它们是**[[zirkumpolar]]**的。赤纬为 δ（与天赤道的角距离）的恒星，若它到天极的距离小于天极高度，就是拱极星：\n\n<span class="formula">δ > 90° − φ</span>\n\n所以在北纬 50° 处 δ > 40° 即可：北斗七星（δ ≈ 49° … 62°）和仙后座（δ ≈ 57° … 64°）。猎户座（δ ≈ −10° … +7°）有升有落。',
        en: 'The **altitude of the pole equals the geographic latitude**: at the North Pole the Pole Star is at the zenith, at the equator on the horizon. Sailors determined their latitude this way. (Polaris is 0.7° from the pole, so its altitude varies a little.)\n\nStars close to the pole never set: they are **[[zirkumpolar]]**. A star with declination δ (its distance from the celestial equator) is circumpolar if its distance from the pole is smaller than the altitude of the pole:\n\n<span class="formula">δ > 90° − φ</span>\n\nAt 50° N that means δ > 40°: the Big Dipper (δ ≈ 49° … 62°) and Cassiopeia (δ ≈ 57° … 64°). Orion (δ ≈ −10° … +7°) rises and sets.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, reset: true, locked: ['slat', 'lst'] },
      text: {
        de: 'Schalte die Sternspuren ein. Sie zeigen, welchen Weg jeder Stern in 24 Stunden nimmt.',
        zh: '打开星迹。它们显示每颗星在 24 小时内走过的路径。',
        en: 'Switch on the star trails. They show the path each star takes in 24 hours.'
      },
      goal: s => s.seen.includes('tr:50'),
      done: {
        de: 'Alle Spuren sind Kreise um den Himmelspol. Die Kreise des Großen Wagens und der Kassiopeia liegen ganz über dem Horizont. Orions Kreisbögen tauchen unter den Horizont: Dort ist er unsichtbar. Langzeitbelichtete Fotos zeigen genau solche Kreisbögen.',
        zh: '所有星迹都是绕天极的圆。北斗七星和仙后座的圆完全在地平线以上。猎户座的圆弧会沉到地平线以下：那段时间它是看不见的。长时间曝光的照片拍到的正是这样的圆弧。',
        en: 'All trails are circles around the celestial pole. The circles of the Big Dipper and Cassiopeia lie entirely above the horizon. Orion\'s arcs dip below the horizon: there it is invisible. Long-exposure photos show exactly such arcs.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: true, hide: true, locked: ['slat', 'lst', 'trails'] },
      text: {
        de: 'Wie bewegen sich die Sterne für einen Beobachter am **Nordpol** (90° N)?',
        zh: '对于**北极**（北纬 90°）的观察者，恒星怎样运动？',
        en: 'How do the stars move for an observer at the **North Pole** (90° N)?'
      },
      options: [
        { de: 'Sie kreisen parallel zum Horizont und gehen nie auf oder unter.', zh: '它们平行于地平线绕圈，永远不升也不落。', en: 'They circle parallel to the horizon and never rise or set.' },
        { de: 'Sie gehen senkrecht im Osten auf und im Westen unter.', zh: '它们在东方垂直升起，在西方垂直落下。', en: 'They rise vertically in the east and set in the west.' },
        { de: 'Sie stehen still.', zh: '它们静止不动。', en: 'They stand still.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: true, reset: true, locked: ['lst', 'trails'] },
      text: {
        de: 'Überprüfe: Stelle 90° N ein.',
        zh: '检验一下：调到北纬 90°。',
        en: 'Check: set 90° N.'
      },
      goal: s => s.seen.some(x => x.startsWith('k:90:')),
      done: {
        de: 'Der Himmelspol steht im Zenit, der Himmelsäquator fällt mit dem Horizont zusammen. Jeder Stern der Nordhalbkugel des Himmels kreist auf gleicher Höhe und ist immer sichtbar. Sterne südlich des Himmelsäquators sieht man dort nie, darum sieht man von Orion hier nur die beiden Schultersterne.',
        zh: '天极位于天顶，天赤道与地平线重合。北天的每颗恒星都在同一高度上绕圈，永远可见。天赤道以南的恒星在那里永远看不到，所以这里只能看到猎户座肩部的两颗星。',
        en: 'The celestial pole is at the zenith and the celestial equator coincides with the horizon. Every star of the northern sky circles at constant altitude and is always visible. Stars south of the celestial equator are never seen there, which is why only Orion\'s two shoulder stars are visible here.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, hide: true, locked: ['slat', 'lst', 'trails'] },
      text: {
        de: 'Welche der drei Sternbilder sind am **Äquator** (0°) zirkumpolar?',
        zh: '在**赤道**（0°）上，这三个星座中哪些是拱极的？',
        en: 'Which of the three constellations are circumpolar at the **equator** (0°)?'
      },
      options: [
        { de: 'Keines', zh: '一个也没有', en: 'None' },
        { de: 'Alle drei', zh: '三个都是', en: 'All three' },
        { de: 'Nur der Große Wagen', zh: '只有北斗七星', en: 'Only the Big Dipper' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'sky', slat: 50, lst: 0, trails: false, reset: true, locked: ['lst'] },
      text: {
        de: 'Überprüfe: Stelle 0° ein und schalte die Sternspuren ein.',
        zh: '检验一下：调到 0°，并打开星迹。',
        en: 'Check: set 0° and switch on the star trails.'
      },
      goal: s => s.seen.includes('tr:0'),
      done: {
        de: 'Die Bedingung δ > 90° − 0° = 90° erfüllt kein Stern. Am Äquator steigen alle Sterne senkrecht auf und sind genau 12 Stunden über dem Horizont; der Polarstern liegt am Nordhorizont. Dafür sieht man dort im Lauf des Jahres den ganzen Himmel, auch die Sterne des Südhimmels.',
        zh: '没有恒星满足 δ > 90° − 0° = 90° 这个条件。在赤道上，所有恒星都垂直升起，正好在地平线以上停留 12 小时；北极星位于北方地平线上。不过在那里一年中可以看到整个天空，包括南天的恒星。',
        en: 'No star meets the condition δ > 90° − 0° = 90°. At the equator all stars rise vertically and are above the horizon for exactly 12 hours; the Pole Star lies on the northern horizon. In return, over the year one sees the whole sky there, including the stars of the southern sky.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In welcher Höhe steht der Polarstern in Peking (40° N)?', zh: '在北京（北纬 40°），北极星有多高？', en: 'At what altitude is the Pole Star in Beijing (40° N)?' },
          options: [{ de: 'Etwa 40°', zh: '约 40°', en: 'About 40°' }, { de: 'Etwa 50°', zh: '约 50°', en: 'About 50°' }, { de: 'Etwa 90°', zh: '约 90°', en: 'About 90°' }],
          answer: 0,
          explain: { de: 'Polhöhe = geographische Breite.', zh: '天极高度 = 地理纬度。', en: 'Altitude of the pole = geographic latitude.' }
        },
        {
          q: { de: 'Ein Stern hat δ = 45°. Ist er in 50° N zirkumpolar?', zh: '某颗恒星的 δ = 45°。它在北纬 50° 处是拱极星吗？', en: 'A star has δ = 45°. Is it circumpolar at 50° N?' },
          options: [{ de: 'Ja', zh: '是', en: 'Yes' }, { de: 'Nein', zh: '不是', en: 'No' }, { de: 'Nur im Winter', zh: '只在冬天是', en: 'Only in winter' }],
          answer: 0,
          explain: { de: '45° > 90° − 50° = 40°.', zh: '45° > 90° − 50° = 40°。', en: '45° > 90° − 50° = 40°.' }
        },
        {
          q: { de: 'In welche Richtung scheint sich der Sternhimmel um den Polarstern zu drehen (Blick nach Norden)?', zh: '（面朝北方）星空看起来绕北极星向哪个方向转动？', en: 'In which direction does the sky seem to turn around the Pole Star (looking north)?' },
          options: [{ de: 'Gegen den Uhrzeigersinn', zh: '逆时针', en: 'Anticlockwise' }, { de: 'Im Uhrzeigersinn', zh: '顺时针', en: 'Clockwise' }, { de: 'Gar nicht', zh: '不转动', en: 'Not at all' }],
          answer: 0,
          explain: { de: 'Die Erde dreht sich (von Norden gesehen) gegen den Uhrzeigersinn nach Osten; der Himmel scheint sich deshalb von Osten über Süden nach Westen zu bewegen, um den Nordpol herum gegen den Uhrzeigersinn.', zh: '（从北方看）地球逆时针向东转；所以天空看起来从东经南向西移动，在北天极周围是逆时针。', en: 'The Earth turns anticlockwise (seen from the north) towards the east; so the sky seems to move from east via south to west, anticlockwise around the north pole.' }
        },
        {
          q: { de: 'Warum ist der Polarstern für die Navigation so nützlich?', zh: '为什么北极星对导航这么有用？', en: 'Why is the Pole Star so useful for navigation?' },
          options: [{ de: 'Er zeigt die Nordrichtung, und seine Höhe verrät die Breite.', zh: '它指示北方，它的高度还能告诉我们纬度。', en: 'It shows north, and its altitude gives the latitude.' }, { de: 'Er ist der hellste Stern am Himmel.', zh: '它是天空中最亮的星。', en: 'It is the brightest star in the sky.' }, { de: 'Er ist von überall auf der Erde sichtbar.', zh: '在地球上任何地方都能看到它。', en: 'It is visible from everywhere on Earth.' }],
          answer: 0,
          explain: { de: 'Polaris ist nur mittelhell und von der Südhalbkugel aus nicht zu sehen.', zh: '北极星亮度一般，在南半球看不到。', en: 'Polaris is only moderately bright and cannot be seen from the southern hemisphere.' }
        }
      ]
    }
  ]
});
