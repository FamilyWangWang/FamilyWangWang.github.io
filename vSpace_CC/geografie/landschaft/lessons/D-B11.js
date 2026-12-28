/* D-B11 · Hangrutschung: Wann rutscht ein Berg? / 滑坡：山坡什么时候会滑下来？ / Landslide: when does a hillside slide? */
Lab.lesson({
  id: 'D-B11',
  requires: [{ src: 'sims/rutschung3d.js', module: true }],
  sim: () => Sims.rutschung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'hang', winkel: 25, wasser: 't', wald: false, reset: true, locked: ['winkel', 'wasser', 'wald'] },
      text: {
        de: 'Ein Hang aus lockerem Boden, darunter fester Fels. Unten stehen zwei Häuser.\n\nZwei Kräfte streiten sich: Die **Schwerkraft** zieht den Boden nach unten, die **Reibung** zwischen den Körnern hält ihn fest. Solange die Reibung gewinnt, passiert nichts, oft über Jahrhunderte.',
        zh: '一面松散土层的山坡，下面是坚硬的岩石。坡脚有两栋房子。\n\n两种力在较量：**重力**把土往下拽，土粒之间的**摩擦力**把它拉住。只要摩擦力占上风，就什么也不会发生，常常几百年都平安无事。',
        en: 'A slope of loose soil with solid rock underneath. Two houses stand at the bottom.\n\nTwo forces are at odds: **gravity** pulls the soil down, **friction** between the grains holds it in place. As long as friction wins, nothing happens, often for centuries.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'hang', winkel: 15, wasser: 't', wald: false, reset: true, locked: ['wasser', 'wald'] },
      text: {
        de: 'Mach den **trockenen** Hang immer steiler. Ab welcher Neigung rutscht er?',
        zh: '把**干燥**的山坡一点点变陡。到多少度会滑？',
        en: 'Make the **dry** slope steeper and steeper. At what angle does it slide?'
      },
      goal: s => s.seen.includes('h:35:t:0') && s.seen.includes('h:40:t:0'),
      done: {
        de: 'Bei 35° hält er noch, bei 40° rutscht er. Das kennst du vom Sandhaufen: Trockener Sand lässt sich nie steiler aufschütten als ungefähr 35°.',
        zh: '35° 还稳得住，40° 就滑了。你在沙堆上见过这个现象：干沙怎么堆，坡度也不会超过大约 35°。',
        en: 'At 35° it still holds, at 40° it slides. You know this from a heap of sand: dry sand can never be piled up steeper than about 35°.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'hang', winkel: 25, wasser: 'n', wald: false, hide: true, locked: ['winkel', 'wasser', 'wald'] },
      text: {
        de: 'Der Hang hat nur **25°** und hält trocken sehr sicher. Nun regnet es tagelang, bis der Boden ganz voll Wasser ist. Was geschieht?',
        zh: '这面山坡只有 **25°**，干燥时非常稳。现在连下好几天雨，土里全灌满了水。会发生什么？',
        en: 'The slope has only **25°** and is very safe when dry. Now it rains for days until the soil is completely full of water. What happens?'
      },
      options: [
        { de: 'Er hält, nasser Boden klebt besser.', zh: '稳得住，湿土粘得更牢。', en: 'It holds, wet soil sticks better.' },
        { de: 'Er rutscht.', zh: '会滑下来。', en: 'It slides.' },
        { de: 'Er hält, denn 25° ist weit unter 35°.', zh: '稳得住，因为 25° 远小于 35°。', en: 'It holds, because 25° is far below 35°.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'hang', winkel: 15, wasser: 'n', wald: false, reset: true },
      text: {
        de: 'Boden **voll Wasser**: Finde die Neigung, bei der er **ohne Bäume** gerade noch hält. Prüfe dann **25°** mit Bäumen.',
        zh: '土壤**吸饱了水**：找出**没有树**时刚好还稳得住的坡度。然后试试有树的 **25°**。',
        en: 'Soil **full of water**: find the angle at which it just holds **without trees**. Then test **25°** with trees.'
      },
      goal: s => s.seen.includes('h:20:n:0') && s.seen.includes('h:25:n:0') && s.seen.includes('h:25:n:1'),
      done: {
        de: 'Ohne Bäume hält nur noch 20°. Das Wasser zwischen den Körnern drückt sie auseinander, die Reibung halbiert sich fast. Ein feuchter Sandkuchen hält zwar gut, aber nur, solange noch Luft in den Lücken ist. **Wurzeln** nähen den Boden zusammen: Mit Bäumen hält auch 25°.',
        zh: '没有树时，只有 20° 还稳得住。土粒之间的水把它们撑开，摩擦力几乎减半。微湿的沙堡确实很牢，但前提是空隙里还有空气。**树根**像缝线一样把土缝在一起：有树时 25° 也稳得住。',
        en: 'Without trees only 20° still holds. The water between the grains pushes them apart, and friction is almost halved. A damp sandcastle does hold well, but only as long as there is still air in the gaps. **Roots** stitch the soil together: with trees 25° holds as well.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strasse', strasse: false, mauer: false, drain: false, hide: true, locked: ['strasse', 'mauer', 'drain'] },
      text: {
        de: 'Dieser Hang hat Starkregen immer knapp ausgehalten. Jetzt gräbt man unten für eine **Straße** ein Stück weg. Was passiert beim nächsten Starkregen?',
        zh: '这面山坡每次暴雨都勉强稳住。现在有人在坡脚挖掉一块，要修**公路**。下次暴雨会怎样？',
        en: 'This slope has always just withstood heavy rain. Now a piece is dug away at the bottom for a **road**. What happens in the next heavy rain?'
      },
      options: [
        { de: 'Der Hang rutscht auf die Straße.', zh: '山坡滑到公路上。', en: 'The slope slides onto the road.' },
        { de: 'Nichts, es liegt ja weniger Erde da.', zh: '没事，土反而少了。', en: 'Nothing, after all there is less soil.' },
        { de: 'Der Hang wird fester.', zh: '山坡变得更稳。', en: 'The slope becomes firmer.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'strasse', strasse: false, mauer: false, drain: false, reset: true },
      text: {
        de: 'Grabe die Straße. Sichere den Hang dann so, dass die Sicherheitszahl **1,5** erreicht.',
        zh: '挖出公路，然后加固山坡，让安全系数达到 **1.5**。',
        en: 'Dig the road. Then secure the slope so that the safety number reaches **1.5**.'
      },
      goal: s => s.seen.includes('r:100') && s.seen.includes('r:111'),
      done: {
        de: 'Der Fuß eines Hangs stützt alles darüber. Nimmt man ihn weg, fehlt der Halt. Die Mauer ersetzt ihn, die Rohre lassen das Wasser heraus. Ingenieure verlangen für Dauerbauten meist eine Reserve: Die Kräfte, die halten, sollen deutlich größer sein als die, die ziehen.',
        zh: '坡脚支撑着上面的一切，挖掉它就没有了依靠。挡土墙代替坡脚，水管把水排出来。工程师对长期使用的工程通常要求留有余量：拉住的力要明显大于往下拽的力。',
        en: 'The foot of a slope supports everything above it. If it is taken away, the support is missing. The wall replaces it, the pipes let the water out. Engineers usually demand a reserve for lasting structures: the forces that hold should be clearly larger than those that pull.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'strasse', strasse: true, mauer: true, drain: true, locked: ['strasse', 'mauer', 'drain'] },
      text: {
        de: 'Manche Hänge kündigen sich an: Bäume stehen schief oder haben krumme Stämme, Zäune verbiegen sich, in Straßen und Hauswänden öffnen sich Risse. Dann messen Fachleute die Bewegung, oft auf den Millimeter genau.\n\nBei Starkregen gilt: Nicht unter steilen, frisch aufgerissenen Hängen stehen bleiben.',
        zh: '有些山坡会提前发出信号：树歪了或树干弯了，篱笆变形，路面和墙上出现裂缝。这时专家会测量山坡的移动，常常精确到毫米。\n\n下暴雨时要记住：不要停留在陡峭、刚裂开的山坡下面。',
        en: 'Some slopes give warning signs: trees lean or have bent trunks, fences buckle, cracks open in roads and house walls. Then experts measure the movement, often to the millimetre.\n\nIn heavy rain the rule is: do not stay below steep slopes with fresh cracks.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum rutschen Hänge oft nach langem Regen?', zh: '为什么长时间下雨后山坡常常滑下来？', en: 'Why do slopes often slide after long rain?' },
          options: [
            { de: 'Das Wasser spült die Bäume fort.', zh: '雨水把树冲走了。', en: 'The water washes the trees away.' },
            { de: 'Das Wasser in den Lücken verringert die Reibung.', zh: '空隙里的水减小了摩擦力。', en: 'The water in the gaps reduces the friction.' },
            { de: 'Der Regen macht den Hang steiler.', zh: '雨水让坡变陡。', en: 'The rain makes the slope steeper.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Wasserdruck drückt die Körner auseinander, und der Boden wird auch noch schwerer.',
            zh: '水压把土粒撑开，而且土也变得更重。',
            en: 'The water pressure pushes the grains apart, and the soil also gets heavier.'
          }
        },
        {
          q: {
            de: 'Die Sicherheitszahl eines Hangs ist 0,8. Was bedeutet das?',
            zh: '某山坡的安全系数是 0.8。这是什么意思？',
            en: 'The safety number of a slope is 0.8. What does that mean?'
          },
          options: [
            { de: 'Er hält zu 80 % sicher.', zh: '有 80 % 的把握稳住。', en: 'It holds with 80 % certainty.' },
            { de: 'Er rutscht erst in 0,8 Jahren.', zh: '要过 0.8 年才滑。', en: 'It will slide only in 0.8 years.' },
            { de: 'Die haltenden Kräfte sind zu klein, er rutscht.', zh: '拉住它的力不够，会滑。', en: 'The holding forces are too small, it slides.' }
          ],
          answer: 2,
          explain: { de: 'Halten geteilt durch Ziehen: Unter 1 gewinnt das Ziehen.', zh: '拉住的力除以往下拽的力：小于 1 时，往下拽的一方赢。', en: 'Holding divided by pulling: below 1 pulling wins.' }
        },
        {
          q: {
            de: 'Eine Gemeinde will einen bewaldeten Hang über dem Dorf kahl schlagen. Was ist die Folge?',
            zh: '某村想把村庄上方山坡的树全砍掉。后果是什么？',
            en: 'A village wants to clear a wooded slope above the houses. What is the consequence?'
          },
          options: [
            {
              de: 'Nach einigen Jahren sind die Wurzeln verrottet, und die Rutschgefahr steigt.',
              zh: '几年后树根腐烂，滑坡危险增大。',
              en: 'After a few years the roots have rotted, and the danger of sliding rises.'
            },
            { de: 'Der Hang wird leichter und damit sicher.', zh: '山坡变轻，所以安全了。', en: 'The slope gets lighter and is therefore safe.' },
            { de: 'Es ändert sich nichts.', zh: '没有任何变化。', en: 'Nothing changes.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Wurzeln halten den Boden. Ohne sie fehlt dieser Halt.',
            zh: '树根固定着土壤，没有它们就失去了这份支撑。',
            en: 'The roots hold the soil. Without them this support is missing.'
          }
        }
      ]
    }
  ]
});
