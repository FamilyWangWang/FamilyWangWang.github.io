/* Y-B07 · Die Haut: Schutz, Fühler und Klimaanlage / 皮肤：保护层、感受器和空调 / The skin: shield, sensor and air conditioning */
Lab.lesson({
  id: 'Y-B07',
  requires: [{ src: 'sims/haut3d.js', module: true }],
  sim: () => Sims.haut3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schnitt', ort: 'o', reset: true, locked: ['ort'] },
      text: {
        de: 'Das ist ein Stück Haut, stark vergrößert und aufgeschnitten. In Wirklichkeit ist es nur wenige Millimeter dick.\n\nDie Haut ist das größte Organ, das du von außen siehst: bei Erwachsenen fast 2 m², so viel wie ein Bettlaken für ein Kinderbett. Sie hat drei Schichten: **Oberhaut**, **Lederhaut** und ganz unten das **Fettgewebe**.',
        zh: '这是一小块切开并放大很多倍的皮肤，实际上只有几毫米厚。\n\n皮肤是从外面能看到的最大器官：成年人的皮肤将近 2 m²，相当于一张儿童床的床单。它分三层：**表皮**、**真皮**，最下面是**脂肪组织**。',
        en: 'This is a piece of skin, greatly enlarged and cut open. In reality it is only a few millimetres thick.\n\nThe skin is the largest organ you can see from outside: almost 2 m² in adults, as much as a sheet for a child’s bed. It has three layers: **epidermis**, **dermis** and, at the very bottom, **fatty tissue**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schnitt', ort: 'o', reset: true },
      text: { de: 'Sieh dir alle sechs Teile an. Was macht jeder?', zh: '把六个部分都看一遍。它们各做什么？', en: 'Look at all six parts. What does each one do?' },
      goal: s => ['o', 'h', 's', 'b', 't', 'f'].every(o => s.seen.includes('s:' + o)),
      done: {
        de: 'So viel steckt in ein paar Millimetern! Die Oberhaut selbst hat keine Blutgefäße. Deshalb blutet ein ganz flacher Kratzer nicht.',
        zh: '几毫米里竟有这么多东西！表皮本身没有血管，所以很浅的划痕不会流血。',
        en: 'So much in a few millimetres! The epidermis itself has no blood vessels. That is why a very shallow scratch does not bleed.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'waerme', luft: 10, sport: true, hide: true, locked: ['luft', 'sport'] },
      text: {
        de: 'Draußen sind es nur **10 °C**. Du rennst eine halbe Stunde. Schwitzt du?',
        zh: '外面只有 **10 °C**。你跑了半小时，会出汗吗？',
        en: 'It is only **10 °C** outside. You run for half an hour. Do you sweat?'
      },
      options: [
        { de: 'Nein, dafür ist es zu kalt.', zh: '不会，天太冷了。', en: 'No, it is too cold for that.' },
        { de: 'Ja, denn die Muskeln machen viel Wärme.', zh: '会，因为肌肉产生大量热量。', en: 'Yes, because the muscles produce a lot of heat.' },
        { de: 'Nur, wenn die Sonne scheint.', zh: '只有出太阳时才会。', en: 'Only if the sun is shining.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'waerme', luft: 20, sport: false, reset: true },
      text: {
        de: 'Prüfe **10 °C** beim Rennen. Finde dann den Fall, in dem am meisten Schweiß fließt.',
        zh: '试试 **10 °C** 时跑步，再找出出汗最多的情况。',
        en: 'Test **10 °C** while running. Then find the case with the most sweat.'
      },
      goal: s => s.seen.includes('w:10:1') && s.seen.includes('w:40:1'),
      done: {
        de: 'Arbeitende Muskeln geben den größten Teil ihrer Energie als Wärme ab. Bei 40 °C und Sport verliert der Körper rund 1,5 Liter in einer Stunde. Deshalb musst du beim Sport trinken.',
        zh: '肌肉工作时，大部分能量变成了热。在 40 °C 运动，身体一小时约流失 1.5 升水，所以运动时必须喝水。',
        en: 'Working muscles give off most of their energy as heat. At 40 °C with sport the body loses about 1.5 litres in an hour. That is why you must drink during sport.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'waerme', luft: 10, sport: false, hide: true, locked: ['luft', 'sport'] },
      text: {
        de: 'Du sitzt bei 10 °C still auf einer Bank. Der Körper macht die Blutgefäße der Haut **eng**. Was merkst du an den Fingern?',
        zh: '你在 10 °C 的天气里安静地坐在长椅上，身体让皮肤的血管**变窄**。手指会怎样？',
        en: 'You sit still on a bench at 10 °C. The body makes the blood vessels in the skin **narrow**. What do you notice in your fingers?'
      },
      options: [
        { de: 'Sie werden heiß.', zh: '变得很热。', en: 'They become hot.' },
        { de: 'Sie bleiben so warm wie der Bauch.', zh: '和肚子一样暖。', en: 'They stay as warm as the belly.' },
        { de: 'Sie werden kalt und blass.', zh: '变得又冷又白。', en: 'They become cold and pale.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'waerme', luft: 10, sport: false, reset: true, locked: ['sport'] },
      text: {
        de: 'Bleib in Ruhe und erwärme die Luft von 10 auf 40 °C. Beobachte die **Blutgefäße** und den Schweiß.',
        zh: '保持休息，把气温从 10 °C 升到 40 °C。观察**血管**和汗水。',
        en: 'Stay at rest and warm the air from 10 to 40 °C. Watch the **blood vessels** and the sweat.'
      },
      goal: s => [10, 20, 30, 40].every(x => s.seen.includes('w:' + x + ':0')),
      done: {
        de: 'Zuerst werden die Gefäße weiter: Mehr warmes Blut kommt an die Oberfläche, die Haut wird rot. Reicht das nicht, kommt der Schweiß dazu. Bei Kälte läuft es umgekehrt: Der Körper opfert warme Finger, damit Herz und Gehirn warm bleiben.',
        zh: '先是血管变宽：更多温暖的血液来到表面，皮肤发红。还不够，就再加上出汗。天冷时正好相反：身体牺牲手指的温暖，来保住心脏和大脑的温度。',
        en: 'First the vessels widen: more warm blood reaches the surface, the skin turns red. If that is not enough, sweat is added. In the cold it works the other way round: the body gives up warm fingers so that heart and brain stay warm.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schnitt', ort: 'o', locked: ['ort'] },
      text: {
        de: 'Die Oberhaut erneuert sich ständig. Unten entstehen neue Zellen, sie wandern in etwa vier Wochen nach oben, sterben und fallen als winzige Schuppen ab.\n\nEin Feind macht ihr zu schaffen: **UV-Licht** der Sonne. Es schädigt das Erbgut der Zellen. Der braune Farbstoff **Melanin** fängt einen Teil davon ab, aber nie alles. Schatten, Kleidung und Sonnencreme helfen.',
        zh: '表皮在不断更新。新细胞在底部形成，大约四周内移到表面，死去后变成极小的皮屑脱落。\n\n它有一个敌人：阳光中的**紫外线**，会损伤细胞的遗传物质。棕色的**黑色素**能挡住一部分，但挡不住全部。阴凉处、衣服和防晒霜都有帮助。',
        en: 'The epidermis keeps renewing itself. New cells form at the bottom, move up within about four weeks, die and fall off as tiny flakes.\n\nOne enemy gives it trouble: **UV light** from the sun. It damages the genetic material of the cells. The brown pigment **melanin** catches part of it, but never all. Shade, clothes and sun cream help.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wodurch kühlt Schweiß die Haut?', zh: '汗水是怎样给皮肤降温的？', en: 'How does sweat cool the skin?' },
          options: [
            { de: 'Er kommt eiskalt aus dem Körper.', zh: '它从身体里出来时是冰凉的。', en: 'It comes out of the body ice-cold.' },
            { de: 'Er verdunstet und nimmt dabei Wärme mit.', zh: '它蒸发时带走热量。', en: 'It evaporates and takes heat with it.' },
            { de: 'Er verstopft die Poren.', zh: '它堵住毛孔。', en: 'It blocks the pores.' }
          ],
          answer: 1,
          explain: {
            de: 'Schweiß ist warm. Erst das Verdunsten braucht viel Wärme, und die kommt aus der Haut.',
            zh: '汗是温的。真正需要大量热的是蒸发，这些热来自皮肤。',
            en: 'Sweat is warm. It is the evaporation that needs a lot of heat, and that comes from the skin.'
          }
        },
        {
          q: { de: 'Warum blutet ein sehr flacher Kratzer nicht?', zh: '为什么很浅的划痕不流血？', en: 'Why does a very shallow scratch not bleed?' },
          options: [
            { de: 'In der Oberhaut gibt es keine Blutgefäße.', zh: '表皮里没有血管。', en: 'There are no blood vessels in the epidermis.' },
            { de: 'Das Blut fließt dort zu langsam.', zh: '那里的血流得太慢。', en: 'The blood flows too slowly there.' },
            { de: 'Das Fett hält das Blut auf.', zh: '脂肪把血挡住了。', en: 'The fat holds the blood back.' }
          ],
          answer: 0,
          explain: { de: 'Erst in der Lederhaut verlaufen Gefäße.', zh: '血管从真皮层才开始有。', en: 'Vessels run only in the dermis and below.' }
        },
        {
          q: {
            de: 'Was macht der Körper zuerst, wenn dir in Ruhe zu warm wird?',
            zh: '休息时觉得太热，身体首先会做什么？',
            en: 'What does the body do first when you get too warm at rest?'
          },
          options: [
            { de: 'Er stellt die Haare auf.', zh: '让汗毛竖起来。', en: 'It makes the hairs stand up.' },
            { de: 'Er macht die Hautgefäße eng.', zh: '让皮肤血管变窄。', en: 'It narrows the skin vessels.' },
            { de: 'Er macht die Hautgefäße weit.', zh: '让皮肤血管变宽。', en: 'It widens the skin vessels.' }
          ],
          answer: 2,
          explain: {
            de: 'So gelangt mehr warmes Blut an die Oberfläche und gibt dort Wärme ab.',
            zh: '这样更多温暖的血液来到表面，把热量散出去。',
            en: 'That way more warm blood gets to the surface and gives off heat there.'
          }
        }
      ]
    }
  ]
});
