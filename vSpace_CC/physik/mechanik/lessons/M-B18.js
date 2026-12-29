/* M-B18 · Das Gummiband-Katapult: weit und genau schießen / 橡皮筋弹射器：射得远，射得准 / The rubber-band catapult: shooting far and accurately */
Lab.lesson({
  id: 'M-B18',
  requires: [{ src: 'sims/katapult3d.js', module: true }],
  sim: () => Sims.katapult3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { w: 45, x: 4, wand: false, f: false, reset: true, locked: ['w', 'x', 'wand'] },
      text: {
        de: 'Ein Gummiband schleudert eine kleine Metallkugel weg. Zwei Größen kannst du einstellen: wie weit das Gummi **gespannt** ist und unter welchem **Winkel** die Kugel startet.\n\nWer beides zugleich ändert, lernt nichts. Also immer nur **eine Größe** verändern. Drücke auf „Abschießen“.',
        zh: '橡皮筋把一颗小金属球弹出去。你可以调两个量：橡皮筋**拉长**多少，以及小球出发的**角度**。\n\n两个同时改，就什么也学不到。所以每次只改**一个量**。按一下“发射”。',
        en: 'A rubber band flings a small metal ball away. You can set two quantities: how far the rubber band is **pulled** and at which **angle** the ball starts.\n\nWhoever changes both at once learns nothing. So always change only **one quantity**. Press “Fire”.'
      }
    },
    {
      type: 'predict',
      sim: { w: 45, x: 4, wand: false, f: false, hide: true, reset: true, locked: ['w', 'x', 'wand', 'los'] },
      text: {
        de: 'Bei 4 cm Spannung und 45° fliegt die Kugel 1,63 m weit. Du spannst **doppelt so weit**, also 8 cm. Wie weit fliegt sie?',
        zh: '拉长 4 cm、角度 45° 时，小球飞出 1.63 m。你把它拉长**一倍**，即 8 cm。它能飞多远？',
        en: 'With a pull of 4 cm and 45° the ball flies 1.63 m. You pull **twice as far**, that is 8 cm. How far does it fly?'
      },
      options: [
        { de: 'etwa doppelt so weit', zh: '约 2 倍远', en: 'about twice as far' },
        { de: 'etwa viermal so weit', zh: '约 4 倍远', en: 'about four times as far' },
        { de: 'genauso weit', zh: '一样远', en: 'just as far' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { w: 45, x: 2, wand: false, f: false, reset: true, locked: ['w', 'wand'] },
      text: {
        de: 'Miss die Weite für **2, 4, 6 und 8 cm** Spannung bei 45°.',
        zh: '在 45° 下，测出拉长 **2、4、6、8 cm** 时的射程。',
        en: 'Measure the range for a pull of **2, 4, 6 and 8 cm** at 45°.'
      },
      goal: s => [2, 4, 6, 8].every(x => s.seen.includes('s:45:' + x)),
      done: {
        de: '0,41 – 1,63 – 3,67 – 6,52 m. Von 4 auf 8 cm wird die Weite viermal so groß. Doppelte Spannung bedeutet doppeltes Tempo, und doppeltes Tempo bringt die vierfache Weite.',
        zh: '0.41、1.63、3.67、6.52 m。从 4 cm 到 8 cm，射程变成四倍。拉长一倍，速度加倍；速度加倍，射程变四倍。',
        en: '0.41 – 1.63 – 3.67 – 6.52 m. From 4 to 8 cm the range becomes four times as large. Twice the pull means twice the speed, and twice the speed gives four times the range.'
      }
    },
    {
      type: 'predict',
      sim: { w: 45, x: 6, wand: false, f: false, hide: true, reset: true, locked: ['w', 'x', 'wand', 'los'] },
      text: {
        de: 'Jetzt bleibt die Spannung bei 6 cm. Welcher Winkel bringt auf ebenem Boden die **größte** Weite?',
        zh: '现在拉长固定为 6 cm。在平地上，哪个角度射得**最远**？',
        en: 'Now the pull stays at 6 cm. On level ground, which angle gives the **greatest** range?'
      },
      options: [
        { de: '15°, da fliegt sie am schnellsten nach vorn', zh: '15°，向前最快', en: '15°, there it moves forward fastest' },
        { de: '75°, da bleibt sie am längsten oben', zh: '75°，在空中最久', en: '75°, there it stays up longest' },
        { de: '45°, ein Mittelweg', zh: '45°，折中', en: '45°, a compromise' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { w: 15, x: 6, wand: false, f: false, reset: true, locked: ['x', 'wand'] },
      text: { de: 'Schieße mit 6 cm unter **allen fünf** Winkeln.', zh: '拉长 6 cm，用**五个**角度各射一次。', en: 'Fire with 6 cm at **all five** angles.' },
      goal: s => [15, 30, 45, 60, 75].every(w => s.seen.includes('s:' + w + ':6')),
      done: {
        de: '1,83 – 3,18 – 3,67 – 3,18 – 1,83 m. 45° gewinnt. Und 30° und 60° treffen **dieselbe Stelle**, ebenso 15° und 75°. Je zwei Winkel, die zusammen 90° ergeben, gehören zusammen.',
        zh: '1.83、3.18、3.67、3.18、1.83 m。45° 最远。而 30° 和 60° 落在**同一处**，15° 和 75° 也是。相加为 90° 的两个角度成一对。',
        en: '1.83 – 3.18 – 3.67 – 3.18 – 1.83 m. 45° wins. And 30° and 60° hit **the same spot**, so do 15° and 75°. Two angles that add up to 90° belong together.'
      }
    },
    {
      type: 'predict',
      sim: { w: 30, x: 6, wand: true, f: false, hide: true, reset: true, locked: ['w', 'x', 'wand', 'los'] },
      text: {
        de: 'In 1 m Entfernung steht eine 0,8 m hohe **Mauer**. Das Ziel liegt bei 3,18 m. Welchen der beiden passenden Winkel nimmst du?',
        zh: '在 1 m 处有一堵 0.8 m 高的**墙**。目标在 3.18 m 处。两个合适的角度中，你选哪个？',
        en: 'At a distance of 1 m stands a **wall** 0.8 m high. The target lies at 3.18 m. Which of the two suitable angles do you take?'
      },
      options: [
        { de: '60°, die Kugel ist bei 1 m schon höher', zh: '60°，在 1 m 处小球已经更高', en: '60°, the ball is already higher at 1 m' },
        { de: '30°, die Kugel ist schneller am Ziel', zh: '30°，更快到达目标', en: '30°, the ball reaches the target faster' },
        { de: 'egal, beide kommen an', zh: '都行，都能到', en: 'either, both arrive' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { w: 30, x: 6, wand: true, f: false, reset: true, locked: ['x', 'wand'] },
      text: { de: 'Probiere **beide** Winkel aus: 30° und 60°.', zh: '**两个**角度都试一试：30° 和 60°。', en: 'Try **both** angles: 30° and 60°.' },
      goal: s => s.seen.includes('wand:30:6') && s.seen.includes('drueber:60:6'),
      done: {
        de: 'Bei 30° ist die Kugel an der Mauer erst 0,40 m hoch, bei 60° schon 1,19 m. Gleiche Weite heißt nicht gleicher Weg.',
        zh: '30° 时，小球到墙处才 0.40 m 高，60° 时已经 1.19 m。射程相同，路径并不相同。',
        en: 'At 30° the ball is only 0.40 m high at the wall, at 60° already 1.19 m. Equal range does not mean equal path.'
      }
    },
    {
      type: 'predict',
      sim: { w: 45, x: 4, wand: false, f: false, reset: true, locked: ['w', 'x', 'wand', 'los'] },
      text: {
        de: 'In Wirklichkeit streuen die Schüsse: 1,58 m, 1,66 m, 1,61 m, 1,67 m, 1,63 m. Welche Angabe ist am besten?',
        zh: '实际发射时，结果会有波动：1.58 m、1.66 m、1.61 m、1.67 m、1.63 m。怎样表示最好？',
        en: 'In reality the shots scatter: 1.58 m, 1.66 m, 1.61 m, 1.67 m, 1.63 m. Which statement is best?'
      },
      options: [
        { de: '1,67 m, der beste Schuss', zh: '1.67 m，最好的一次', en: '1.67 m, the best shot' },
        { de: '1,63 m ± 0,05 m', zh: '1.63 m ± 0.05 m', en: '1.63 m ± 0.05 m' },
        { de: '1,6300 m', zh: '1.6300 m', en: '1.6300 m' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Bei 2 cm Spannung fliegt eine Kugel 0,5 m weit. Wie weit etwa bei 6 cm und gleichem Winkel?',
            zh: '拉长 2 cm 时小球飞 0.5 m。角度相同，拉长 6 cm 时约飞多远？',
            en: 'With a pull of 2 cm a ball flies 0.5 m. About how far with 6 cm at the same angle?'
          },
          options: [{ de: '1,5 m', zh: '1.5 m', en: '1.5 m' }, { de: '3 m', zh: '3 m', en: '3 m' }, { de: '4,5 m', zh: '4.5 m', en: '4.5 m' }],
          answer: 2,
          explain: { de: 'Dreifache Spannung, 3 · 3 = 9-fache Weite.', zh: '拉长 3 倍，射程 3 × 3 = 9 倍。', en: 'Three times the pull, 3 · 3 = 9 times the range.' }
        },
        {
          q: {
            de: 'Welcher Winkel trifft bei gleicher Spannung dieselbe Stelle wie 20°?',
            zh: '拉长相同，哪个角度和 20° 落在同一处？',
            en: 'With equal pull, which angle hits the same spot as 20°?'
          },
          options: [{ de: '40°', zh: '40°', en: '40°' }, { de: '70°', zh: '70°', en: '70°' }, { de: '160°', zh: '160°', en: '160°' }],
          answer: 1,
          explain: { de: '20° + 70° = 90°.', zh: '20° + 70° = 90°。', en: '20° + 70° = 90°.' }
        },
        {
          q: {
            de: 'Du nimmst einen Wattebausch statt der Metallkugel. Warum passt unsere Regel dann nicht mehr?',
            zh: '用棉球代替金属球，为什么我们的规律就不适用了？',
            en: 'You take a cotton ball instead of the metal ball. Why does our rule no longer fit?'
          },
          options: [
            { de: 'Der Luftwiderstand bremst ihn stark.', zh: '空气阻力使它大大减速。', en: 'Air resistance slows it down strongly.' },
            { de: 'Watte wird nicht von der Erde angezogen.', zh: '棉花不受地球吸引。', en: 'Cotton is not attracted by the earth.' },
            { de: 'Das Gummiband dehnt sich nicht.', zh: '橡皮筋不会伸长。', en: 'The rubber band does not stretch.' }
          ],
          answer: 0,
          explain: { de: 'Die Regel gilt nur, wenn die Luft kaum eine Rolle spielt.', zh: '只有空气影响很小时，规律才成立。', en: 'The rule only holds if air hardly plays a part.' }
        }
      ]
    }
  ]
});
