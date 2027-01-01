/* TG-B04 · Der Kugelschreiber: eine rollende Kugel in Tinte / 圆珠笔：在油墨里滚动的小球 / The ballpoint pen: a ball rolling in ink */
Lab.lesson({
  id: 'TG-B04',
  requires: [{ src: 'sims/kuli3d.js', module: true }],
  sim: () => Sims.kuli3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kugel', d: 10, locked: ['d'] },
      text: {
        de: 'In der Spitze eines Kugelschreibers sitzt eine winzige Kugel aus sehr hartem Metall. Oben taucht sie in zähe Tinte, unten rollt sie über das Papier. Hier ist die Spitze riesig vergrößert und aufgeschnitten.\n\nDie Kugel ist wie eine Farbrolle beim Streichen: Sie nimmt oben Farbe auf und gibt sie unten ab. Im Modell rollt sie, ohne zu rutschen.',
        zh: '圆珠笔的笔尖里有一颗很硬的金属小球。上半部分浸在黏稠的油墨里，下半部分在纸上滚动。这里把笔尖放大了很多倍并剖开。\n\n小球就像刷墙用的滚筒：上面沾墨，下面把墨印到纸上。模型中它只滚动，不打滑。',
        en: 'In the tip of a ballpoint pen sits a tiny ball of very hard metal. At the top it dips into thick ink, at the bottom it rolls over the paper. Here the tip is hugely enlarged and cut open.\n\nThe ball is like a paint roller: it picks up colour at the top and releases it at the bottom. In the model it rolls without slipping.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kugel', d: 5, hide: true, locked: ['d'] },
      text: {
        de: 'Eine Kugel mit **1,0 mm** Durchmesser dreht sich auf einem Meter Strich rund **318-mal**. Und eine mit **0,5 mm**?',
        zh: '直径 **1.0 mm** 的小球，写一米线约转 **318 圈**。直径 **0.5 mm** 的呢？',
        en: 'A ball with a diameter of **1.0 mm** turns about **318 times** on one metre of line. And one with **0.5 mm**?'
      },
      options: [
        { de: 'etwa 159-mal', zh: '约 159 圈', en: 'about 159 times' },
        { de: 'etwa 318-mal', zh: '约 318 圈', en: 'about 318 times' },
        { de: 'etwa 637-mal', zh: '约 637 圈', en: 'about 637 times' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kugel', d: 10, reset: true },
      text: { de: 'Vergleiche die Kugeln mit **0,5 mm** und **1,4 mm**.', zh: '比较 **0.5 mm** 和 **1.4 mm** 的小球。', en: 'Compare the balls of **0.5 mm** and **1.4 mm**.' },
      goal: s => s.seen.includes('d:5') && s.seen.includes('d:14'),
      done: {
        de: '637 und 227 Umdrehungen. Bei einer Umdrehung rollt die Kugel einmal ihren **Umfang** ab: Durchmesser · 3,14. Halber Durchmesser, halber Umfang, also doppelt so viele Umdrehungen.\n\nSchreibst du 10 cm in der Sekunde, dreht sich die 0,5-mm-Kugel fast 64-mal pro Sekunde. Darum muss sie sehr rund, sehr hart und gut geschmiert sein. Geschmiert wird sie von der Tinte selbst.',
        zh: '637 圈和 227 圈。小球转一圈，正好滚过自己的**周长**：直径 × 3.14。直径一半，周长一半，圈数就加倍。\n\n如果你每秒写 10 cm，0.5 mm 的小球每秒要转将近 64 圈。所以它必须很圆、很硬，还要润滑良好。润滑它的正是油墨。',
        en: '637 and 227 turns. In one turn the ball rolls off its **circumference** once: diameter · 3.14. Half the diameter, half the circumference, so twice as many turns.\n\nIf you write 10 cm per second, the 0.5 mm ball turns almost 64 times a second. That is why it must be very round, very hard and well lubricated. It is the ink itself that lubricates it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mine', s: 100, hide: true, locked: ['s'] },
      text: {
        de: 'Die Mine enthält eine **100 mm** hohe Tintensäule mit 2 mm² Querschnitt. Der Strich ist 0,4 mm breit und nur 0,0005 mm dick. Du schreibst **100 m**. Wie weit sinkt die Tinte?',
        zh: '笔芯里的油墨柱高 **100 mm**，截面积 2 mm²。线条宽 0.4 mm，厚只有 0.0005 mm。你写了 **100 m**。油墨下降多少？',
        en: 'The refill holds a column of ink **100 mm** high with a cross-section of 2 mm². The line is 0.4 mm wide and only 0.0005 mm thick. You write **100 m**. How far does the ink sink?'
      },
      options: [{ de: '1 mm', zh: '1 mm', en: '1 mm' }, { de: '10 mm', zh: '10 mm', en: '10 mm' }, { de: '50 mm', zh: '50 mm', en: '50 mm' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'mine', s: 0, reset: true },
      text: {
        de: 'Schreibe **100 m** und dann weiter, bis die Mine **leer** ist.',
        zh: '先写 **100 m**，再接着写，直到笔芯**用完**。',
        en: 'Write **100 m** and then go on until the refill is **empty**.'
      },
      goal: s => s.seen.includes('s:100') && s.seen.includes('s:1000'),
      done: {
        de: 'Nach 100 m fehlen 10 mm, nach 1000 m ist Schluss. Auf 100 m Strich liegen 100 000 mm · 0,4 mm · 0,0005 mm = 20 mm³ Tinte. In der Säule sind das 20 mm³ : 2 mm² = 10 mm.\n\nEin Kilometer klingt viel. Eine eng beschriebene Seite braucht aber schon grob 10 bis 20 m Strich. Echte Minen schreiben je nach Kugel, Tinte und Papier unterschiedlich weit.',
        zh: '写 100 m 少了 10 mm，写到 1000 m 就用完了。100 m 线条上的油墨有 100 000 mm × 0.4 mm × 0.0005 mm = 20 mm³，在油墨柱里就是 20 mm³ ÷ 2 mm² = 10 mm。\n\n一公里听起来很多，但写满一页大约就要 10 到 20 m 的线。真实的笔芯能写多长，取决于小球、油墨和纸。',
        en: 'After 100 m, 10 mm are missing, after 1000 m it is over. On 100 m of line there are 100,000 mm · 0.4 mm · 0.0005 mm = 20 mm³ of ink. In the column that is 20 mm³ : 2 mm² = 10 mm.\n\nOne kilometre sounds a lot. But a closely written page already needs roughly 10 to 20 m of line. Real refills write different distances depending on ball, ink and paper.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lage', o: 'oben', m: 'offen', hide: true, locked: ['o', 'm'] },
      text: {
        de: 'Du hältst den Stift mit der Spitze nach **oben** und schreibst auf ein Blatt an der Decke. Die Mine ist normal, also hinten offen. Was passiert nach einiger Zeit?',
        zh: '你让笔尖朝**上**，在贴在天花板上的纸上写字。笔芯是普通的，后端开口。过一会儿会怎样？',
        en: 'You hold the pen with its tip pointing **up** and write on a sheet on the ceiling. The refill is a normal one, so open at the back. What happens after some time?'
      },
      options: [
        { de: 'Der Strich reißt ab.', zh: '线条断了。', en: 'The line breaks off.' },
        { de: 'Der Strich wird dicker.', zh: '线条变粗。', en: 'The line gets thicker.' },
        { de: 'Nichts, er schreibt wie immer.', zh: '没什么变化，照常能写。', en: 'Nothing, it writes as usual.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'lage', o: 'unten', m: 'offen', reset: true },
      text: { de: 'Probiere **über dem Kopf** beide Minen aus.', zh: '在**头顶**上试试两种笔芯。', en: 'Try both refills **overhead**.' },
      goal: s => s.seen.includes('oben:offen') && s.seen.includes('oben:druck'),
      done: {
        de: 'Die normale Mine versagt, die mit Gasdruck schreibt. Beim Schreiben auf dem Tisch zieht das Gewicht die Tinte zur Kugel. Über Kopf zieht es sie **von der Kugel weg**. Dreht sich die Kugel weiter, nimmt sie Luft mit hinein.\n\nIn einer **Druckmine** schiebt zusammengepresstes Gas die Tinte immer zur Kugel. Solche Stifte schreiben auch in der Schwerelosigkeit und unter Wasser.',
        zh: '普通笔芯写不出来，带气压的可以。在桌上写字时，重力把油墨拉向小球；在头顶写时，重力把油墨**拉离小球**。小球继续转，就把空气带了进去。\n\n在**压力笔芯**里，压缩气体始终把油墨推向小球。这种笔在失重环境和水下也能写。',
        en: 'The normal refill fails, the one with gas pressure writes. When you write on the table, the weight pulls the ink to the ball. Overhead it pulls it **away from the ball**. If the ball keeps turning, it carries air in.\n\nIn a **pressurised refill** compressed gas always pushes the ink to the ball. Such pens also write in weightlessness and under water.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'kugel', d: 14 },
      text: {
        de: '**Zum Ausprobieren:** Zeichne mit dem Kugelschreiber einen 20 cm langen Strich auf Papier und einen auf eine glatte Plastikhülle. Auf dem glatten Plastik rutscht die Kugel leicht, statt zu rollen. Dann kommt keine frische Tinte nach.\n\nDie Spitze lässt sich mit einer Lupe gut ansehen. Sieh nach, ob auf der Mine eine Zahl wie 0,7 steht: Das ist der Durchmesser der Kugel in Millimetern, nicht die Strichbreite.',
        zh: '**动手试试：** 用圆珠笔在纸上画一条 20 cm 长的线，再在光滑的塑料套上画一条。在光滑的塑料上，小球容易打滑而不滚动，新的油墨就出不来。\n\n笔尖可以用放大镜看清楚。看看笔芯上有没有 0.7 这样的数字：那是小球的直径（毫米），不是线条的宽度。',
        en: '**To try out:** with the ballpoint pen draw a line 20 cm long on paper and one on a smooth plastic sleeve. On the smooth plastic the ball easily slips instead of rolling. Then no fresh ink follows.\n\nThe tip can be seen well with a magnifying glass. Look whether the refill shows a number like 0.7: this is the diameter of the ball in millimetres, not the width of the line.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bringt die Tinte aufs Papier?', zh: '是什么把油墨带到纸上？', en: 'What brings the ink onto the paper?' },
          options: [
            { de: 'Die Kugel dreht sich und trägt sie außen mit.', zh: '小球转动，把它沾在表面带出来。', en: 'The ball turns and carries it on its surface.' },
            { de: 'Die Tinte tropft neben der Kugel heraus.', zh: '油墨从小球旁边滴出来。', en: 'The ink drips out beside the ball.' },
            { de: 'Das Papier saugt sie durch ein Loch in der Kugel.', zh: '纸通过小球上的孔把它吸出来。', en: 'The paper sucks it through a hole in the ball.' }
          ],
          answer: 0,
          explain: { de: 'Die Kugel hat kein Loch, sie rollt wie eine Farbrolle.', zh: '小球上没有孔，它像滚筒刷一样滚动。', en: 'The ball has no hole, it rolls like a paint roller.' }
        },
        {
          q: {
            de: 'Eine Kugel hat 2 mm Umfang und rollt, ohne zu rutschen. Wie oft dreht sie sich auf 10 cm?',
            zh: '一颗小球周长 2 mm，只滚动不打滑。滚过 10 cm 要转几圈？',
            en: 'A ball has a circumference of 2 mm and rolls without slipping. How often does it turn on 10 cm?'
          },
          options: [{ de: '5-mal', zh: '5 圈', en: '5 times' }, { de: '50-mal', zh: '50 圈', en: '50 times' }, { de: '20-mal', zh: '20 圈', en: '20 times' }],
          answer: 1,
          explain: { de: '100 mm : 2 mm = 50.', zh: '100 mm ÷ 2 mm = 50。', en: '100 mm : 2 mm = 50.' }
        },
        {
          q: {
            de: 'Zwei Minen sind gleich voll. Stift A schreibt doppelt so breit wie B, die Farbschicht ist gleich dick. Wie weit kommt A?',
            zh: '两支笔芯油墨一样多。A 的线条比 B 宽一倍，墨层一样厚。A 能写多远？',
            en: 'Two refills are equally full. Pen A writes twice as wide as B, the layer of ink is equally thick. How far does A get?'
          },
          options: [
            { de: 'doppelt so weit wie B', zh: 'B 的两倍', en: 'twice as far as B' },
            { de: 'genauso weit wie B', zh: '和 B 一样', en: 'just as far as B' },
            { de: 'halb so weit wie B', zh: 'B 的一半', en: 'half as far as B' }
          ],
          answer: 2,
          explain: { de: 'Jeder Meter Strich braucht doppelt so viel Tinte.', zh: '每米线条要用两倍的油墨。', en: 'Every metre of line needs twice as much ink.' }
        },
        {
          q: { de: 'Warum schreibt eine Druckmine auch in der Schwerelosigkeit?', zh: '压力笔芯为什么在失重时也能写？', en: 'Why does a pressurised refill also write in weightlessness?' },
          options: [
            { de: 'weil ihre Tinte leichter ist', zh: '因为它的油墨更轻', en: 'because its ink is lighter' },
            { de: 'weil Gas die Tinte zur Kugel schiebt', zh: '因为气体把油墨推向小球', en: 'because gas pushes the ink to the ball' },
            { de: 'weil ihre Kugel magnetisch ist', zh: '因为它的小球有磁性', en: 'because its ball is magnetic' }
          ],
          answer: 1,
          explain: { de: 'Der Gasdruck ersetzt das Gewicht der Tinte.', zh: '气压代替了油墨的重力。', en: 'The gas pressure replaces the weight of the ink.' }
        }
      ]
    }
  ]
});
