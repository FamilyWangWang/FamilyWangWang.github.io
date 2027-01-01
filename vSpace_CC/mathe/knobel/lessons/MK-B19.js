/* MK-B19 · 60 Grad ohne Winkelmesser: Falten / 不用量角器折出 60° / 60 degrees without a protractor: folding */
Lab.lesson({
  id: 'MK-B19',
  requires: [{ src: 'sims/falten3d.js', module: true }],
  sim: () => Sims.falten3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ecke', w: 20, f: 60, locked: ['w'] },
      text: {
        de: 'Ein quadratisches Blatt mit den Ecken A, B, C, D. Die gestrichelte **Mittellinie** bekommt man durch Falten in der Mitte.\n\nJetzt falten wir durch die Ecke **A**: Die Ecke **B** wird hochgehoben und umgeklappt. Bewege den Regler „Umklappen“.',
        zh: '一张正方形纸，四角为 A、B、C、D。对折一下就得到虚线表示的**中线**。\n\n现在折痕经过角 **A**：把角 **B** 掀起来翻过去。拖动“翻折”滑块。',
        en: 'A square sheet with the corners A, B, C, D. The dashed **middle line** is obtained by folding in the middle.\n\nNow we fold through the corner **A**: the corner **B** is lifted and folded over. Move the slider “Fold over”.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ecke', w: 15, f: 180, reset: true, locked: ['f'] },
      text: {
        de: 'Probiere mindestens **vier** verschiedene Faltwinkel. Wo landet B?',
        zh: '至少试**四个**不同的折痕角度。B 落在哪里？',
        en: 'Try at least **four** different crease angles. Where does B land?'
      },
      goal: s => s.seen.filter(x => x.startsWith('e:')).length >= 4,
      done: {
        de: 'B wandert auf einem **Kreis um A**. Kein Wunder: Beim Falten bleibt der Abstand zu A gleich.\n\nAußerdem wird der Winkel der Faltlinie **verdoppelt**: Die Faltlinie halbiert den Winkel zwischen alter und neuer Lage.',
        zh: 'B 沿着**以 A 为圆心的圆**移动。这不奇怪：折叠时，它到 A 的距离不变。\n\n另外，折痕的角被**加倍**：折痕平分新旧位置之间的角。',
        en: 'B moves on a **circle around A**. No wonder: when folding, the distance from A stays the same.\n\nMoreover, the angle of the crease is **doubled**: the crease bisects the angle between the old and the new position.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ecke', w: 15, f: 0, hide: true, locked: ['w', 'f'] },
      text: {
        de: 'Bei welchem Faltwinkel landet B genau auf der **Mittellinie**?',
        zh: '折痕角度是多少时，B 正好落在**中线**上？',
        en: 'At which crease angle does B land exactly on the **middle line**?'
      },
      options: [{ de: '30°', zh: '30°', en: '30°' }, { de: '22,5°', zh: '22.5°', en: '22.5°' }, { de: '45°', zh: '45°', en: '45°' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ecke', w: 20, f: 180, dreieck: true, reset: true, locked: ['f'] },
      text: {
        de: 'Stelle den Winkel so ein, dass B auf der Mittellinie liegt. Achte auf das rote Dreieck.',
        zh: '调整角度，使 B 落在中线上。注意红色三角形。',
        en: 'Set the angle so that B lies on the middle line. Watch the red triangle.'
      },
      goal: s => s.seen.includes('mitte'),
      done: {
        de: 'Das Dreieck A–B–B′ hat drei **gleich lange** Seiten:\n\n– AB′ = AB, denn es ist dieselbe Blattkante.\n– B′A = B′B, denn B′ liegt auf der Mittellinie zwischen A und B.\n\nAlso sind alle Winkel **60°**, und die Faltlinie halbiert den bei A: 30°. Gemessen haben wir dafür nichts.',
        zh: '三角形 A–B–B′ 的三边**一样长**：\n\n– AB′ = AB，因为是同一条纸边。\n– B′A = B′B，因为 B′ 在 A 与 B 的中线上。\n\n所以三个角都是 **60°**，折痕平分 A 处的角：30°。我们什么也没量。',
        en: 'The triangle A–B–B′ has three **equal** sides:\n\n– AB′ = AB, because it is the same edge of the sheet.\n– B′A = B′B, because B′ lies on the middle line between A and B.\n\nSo all angles are **60°**, and the crease bisects the one at A: 30°. We measured nothing for this.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'streifen', a0: 80, k: 1 },
      text: {
        de: '**Ein zweiter Trick, nur mit einem Papierstreifen.** Der erste Knick macht mit der Kante irgendeinen Winkel, hier 80°. Daneben bleiben 180° − 80° = 100° übrig.\n\nDiesen Rest **halbiert** man beim nächsten Falten: 50°. Dann geht es an der anderen Kante genauso weiter.',
        zh: '**第二个窍门，只用一条纸带。** 第一道折痕与纸边成任意角，这里是 80°。旁边剩下 180° − 80° = 100°。\n\n下一次折叠把剩下的角**平分**：50°。然后在另一条边上照样继续。',
        en: '**A second trick, just with a strip of paper.** The first crease makes any angle with the edge, here 80°. Next to it 180° − 80° = 100° is left.\n\nThe next fold **halves** this rest: 50°. Then it goes on in the same way at the other edge.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'streifen', a0: 80, k: 0, hide: true, locked: ['a0', 'k'] },
      text: {
        de: '80° → 50° → 65° → … Was passiert, wenn man immer weiter faltet?',
        zh: '80° → 50° → 65° → …… 一直折下去会怎样？',
        en: '80° → 50° → 65° → … What happens if you keep folding?'
      },
      options: [
        { de: 'Die Winkel werden immer kleiner.', zh: '角度越来越小。', en: 'The angles get smaller and smaller.' },
        { de: 'Sie kommen 60° immer näher.', zh: '越来越接近 60°。', en: 'They get closer and closer to 60°.' },
        { de: 'Sie springen für immer zwischen 50° und 65°.', zh: '永远在 50° 和 65° 之间跳。', en: 'They jump between 50° and 65° for ever.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'streifen', a0: 80, k: 0, reset: true },
      text: {
        de: 'Falte bei Startwinkel **80°** sechsmal und danach bei **30°** ebenfalls sechsmal.',
        zh: '从 **80°** 开始折六次，再从 **30°** 开始也折六次。',
        en: 'Fold six times with the starting angle **80°** and then six times with **30°** as well.'
      },
      goal: s => s.seen.includes('s:80:6') && s.seen.includes('s:30:6'),
      done: {
        de: 'Der Fehler ist 20°, 10°, 5°, 2,5° … Er **halbiert** sich jedes Mal und wechselt die Seite. Nach sechs Faltungen sind es nur noch etwa 0,3° oder 0,5°.\n\nAuch ein schlechter Anfang führt also zu sehr guten 60°. So faltet man aus einem Streifen fast perfekte gleichseitige Dreiecke.',
        zh: '误差是 20°、10°、5°、2.5°……每次**减半**，并换到另一侧。折六次后只剩大约 0.3° 或 0.5°。\n\n所以开头很差，也能得到非常准的 60°。这样就能从纸带折出近乎完美的等边三角形。',
        en: 'The error is 20°, 10°, 5°, 2.5° … It **halves** each time and changes sides. After six folds only about 0.3° or 0.5° is left.\n\nSo even a bad beginning leads to a very good 60°. This is how you fold almost perfect equilateral triangles from a strip.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'streifen', a0: 90, k: 6 },
      text: {
        de: '**Warum halbiert sich der Fehler?** Ist ein Winkel 60° + e, dann bleiben daneben 120° − e. Die Hälfte davon ist 60° − e/2.\n\nGroße Ideen für Wettbewerbe:\n\n1. **Falten ist Spiegeln**: Längen und Winkel bleiben erhalten.\n2. Schreibe eine unbekannte Größe als „Zielwert + Fehler“ und verfolge den **Fehler**.',
        zh: '**为什么误差会减半？** 如果一个角是 60° + e，旁边就剩 120° − e，它的一半是 60° − e/2。\n\n竞赛中的重要思想：\n\n1. **折叠就是反射**：长度和角度都不变。\n2. 把未知量写成“目标值 + 误差”，然后追踪**误差**。',
        en: '**Why does the error halve?** If an angle is 60° + e, then 120° − e is left next to it. Half of that is 60° − e/2.\n\nBig ideas for competitions:\n\n1. **Folding is reflecting**: lengths and angles are preserved.\n2. Write an unknown quantity as “target value + error” and follow the **error**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Faltlinie durch A macht mit der unteren Kante 25°. Welchen Winkel bildet AB′ mit der unteren Kante?',
            zh: '经过 A 的折痕与底边成 25°。AB′ 与底边成多少度？',
            en: 'The crease through A makes 25° with the lower edge. Which angle does AB′ make with the lower edge?'
          },
          options: [{ de: '50°', zh: '50°', en: '50°' }, { de: '25°', zh: '25°', en: '25°' }, { de: '65°', zh: '65°', en: '65°' }],
          answer: 0,
          explain: { de: 'Die Faltlinie ist die Winkelhalbierende.', zh: '折痕是角平分线。', en: 'The crease is the bisector of the angle.' }
        },
        {
          q: { de: 'Warum ist beim Falten AB′ immer so lang wie AB?', zh: '折叠时，为什么 AB′ 总与 AB 一样长？', en: 'Why is AB′ always as long as AB when folding?' },
          options: [
            { de: 'weil B′ auf der Mittellinie liegt', zh: '因为 B′ 在中线上', en: 'because B′ lies on the middle line' },
            { de: 'weil alle Winkel 60° sind', zh: '因为所有角都是 60°', en: 'because all angles are 60°' },
            { de: 'weil es dasselbe Stück Papier ist', zh: '因为是同一段纸', en: 'because it is the same piece of paper' }
          ],
          answer: 2,
          explain: { de: 'Papier dehnt sich nicht. Das gilt für jeden Faltwinkel.', zh: '纸不会伸长，这对任何折痕角度都成立。', en: 'Paper does not stretch. This holds for every crease angle.' }
        },
        {
          q: { de: 'Ein Winkel im Streifen ist 64°. Wie groß ist der nächste?', zh: '纸带上一个角是 64°。下一个是多少？', en: 'An angle in the strip is 64°. How large is the next one?' },
          options: [{ de: '62°', zh: '62°', en: '62°' }, { de: '58°', zh: '58°', en: '58°' }, { de: '32°', zh: '32°', en: '32°' }],
          answer: 1,
          explain: {
            de: '(180° − 64°) : 2 = 58°. Der Fehler +4° wird zu −2°.',
            zh: '(180° − 64°) ÷ 2 = 58°。误差 +4° 变成 −2°。',
            en: '(180° − 64°) : 2 = 58°. The error +4° becomes −2°.'
          }
        },
        {
          q: {
            de: 'Durch Falten hast du 60° und 90°. Welchen Winkel bekommst du **nur** durch weiteres Halbieren und Aneinanderlegen?',
            zh: '你已经折出 60° 和 90°。只用平分和拼接，能得到哪个角？',
            en: 'By folding you have 60° and 90°. Which angle can you get using only halving and laying side by side?'
          },
          options: [{ de: '20°', zh: '20°', en: '20°' }, { de: '75°', zh: '75°', en: '75°' }, { de: '50°', zh: '50°', en: '50°' }],
          answer: 1,
          explain: {
            de: '75° = 45° + 30°. Alle so erreichbaren Winkel sind 60° oder 90°, mehrfach halbiert und addiert. 20° und 50° gehören nicht dazu.',
            zh: '75° = 45° + 30°。这样得到的角都是 60° 或 90° 多次平分再相加。20° 和 50° 不在其中。',
            en: '75° = 45° + 30°. All angles reachable this way are 60° or 90°, halved several times and added. 20° and 50° are not among them.'
          }
        }
      ]
    }
  ]
});
