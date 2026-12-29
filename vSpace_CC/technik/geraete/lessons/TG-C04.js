/* TG-C04 · Das Induktionsfeld: Der Topf heizt sich selbst / 电磁炉：锅自己发热 / The induction hob: the pot heats itself */
Lab.lesson({
  id: 'TG-C04',
  requires: [{ src: 'sims/herd3d.js', module: true }],
  sim: () => Sims.herd3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'topf', topf: 'eisen', an: false, reset: true, locked: ['topf', 'an'] },
      text: {
        de: 'Unter der Glasplatte liegt keine Heizung, sondern eine flache **Spule** aus Kupferdraht. Ihr Strom wechselt etwa 25 000-mal pro Sekunde hin und her, und mit ihm das **Magnetfeld**.\n\nEin wechselndes Magnetfeld treibt in jedem Metall, das es durchdringt, Ströme im Kreis an: **Wirbelströme**.',
        zh: '玻璃板下面没有电热丝，而是一个扁平的铜**线圈**。线圈里的电流每秒来回变化约 25 000 次，**磁场**也跟着变。\n\n变化的磁场穿过金属时，会在里面推动一圈圈的电流：**涡流**。',
        en: 'Under the glass there is no heater but a flat **coil** of copper wire. Its current changes to and fro about 25,000 times a second, and with it the **magnetic field**.\n\nA changing magnetic field drives currents round in circles in any metal it passes through: **eddy currents**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'topf', topf: 'eisen', an: false, reset: true },
      text: {
        de: 'Stelle nacheinander alle **drei Töpfe** auf und schalte jedes Mal ein.',
        zh: '依次放上**三种锅**，每次都打开开关。',
        en: 'Put on all **three pots** one after the other and switch on each time.'
      },
      goal: s => ['eisen', 'alu', 'glas'].every(q => s.seen.includes('t:' + q)),
      done: {
        de: 'Nur der **magnetische Stahl** wird heiß. Glas leitet nicht, also fließt kein Strom. In Aluminium fließt zwar einer, aber fast ohne Widerstand, und ohne Widerstand entsteht kaum Wärme. Stahl drängt den Strom in eine hauchdünne Schicht: Dort ist der Widerstand rund 65-mal so groß.',
        zh: '只有**磁性钢**会热。玻璃不导电，没有电流。铝里虽然有电流，但几乎没有电阻，没有电阻就几乎不发热。钢把电流挤在极薄的一层里：那里的电阻大约是铝的 65 倍。',
        en: 'Only the **magnetic steel** gets hot. Glass does not conduct, so no current flows. In aluminium one does flow, but almost without resistance, and without resistance hardly any heat arises. Steel squeezes the current into a very thin layer: there the resistance is about 65 times as great.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'platte', herd: 'induktion', hide: true, locked: ['herd2'] },
      text: {
        de: 'Bei Glaskeramik mit Heizspirale glüht es unter der Platte, sie wird etwa 400 °C heiß. Wie heiß ist die Platte eines **Induktionsfelds** unter dem Topf, wenn das Wasser kocht?',
        zh: '电陶炉的玻璃板下面有发红的电热丝，板面约 400 °C。**电磁炉**在水开时，锅下面的板面有多热？',
        en: 'With a ceramic hob with a heating coil it glows under the glass, which reaches about 400 °C. How hot is the glass of an **induction hob** under the pot when the water boils?'
      },
      options: [
        { de: 'etwa 400 °C', zh: '约 400 °C', en: 'about 400 °C' },
        { de: 'etwa 90 °C', zh: '约 90 °C', en: 'about 90 °C' },
        { de: 'etwa 20 °C, so kalt wie vorher', zh: '约 20 °C，和原来一样凉', en: 'about 20 °C, as cold as before' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'platte', herd: 'ceran', reset: true },
      text: { de: 'Vergleiche beide Platten.', zh: '比较两种板面。', en: 'Compare the two glass plates.' },
      goal: s => s.seen.includes('p:ceran') && s.seen.includes('p:induktion'),
      done: {
        de: 'Die Platte des Induktionsfelds wird nur vom **Topf** gewärmt, darum kann sie kaum heißer werden als er. Übergelaufene Milch brennt nicht ein. Anfassen solltest du sie nach dem Kochen trotzdem nicht: 90 °C verbrennen die Haut.',
        zh: '电磁炉的板面只是被**锅**加热的，所以不会比锅热多少。溢出来的牛奶不会烧焦。但刚煮完还是别去碰：90 °C 也会烫伤皮肤。',
        en: 'The glass of the induction hob is warmed only by the **pot**, so it can hardly get hotter than the pot. Milk that boils over does not burn on. Still, you should not touch it after cooking: 90 °C burns the skin.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', herd: 'induktion', hide: true, locked: ['herd'] },
      text: {
        de: 'Drei Herde arbeiten mit **gleicher Leistung**: 2000 W. Auf jedem steht ein Liter Wasser. Wo kocht es zuerst?',
        zh: '三种炉灶的**功率相同**：2000 W，上面各放一升水。哪里先开？',
        en: 'Three hobs work with the **same power**: 2000 W. On each stands one litre of water. Where does it boil first?'
      },
      options: [
        { de: 'auf der Induktion', zh: '电磁炉', en: 'on the induction hob' },
        { de: 'auf dem Gasherd', zh: '燃气灶', en: 'on the gas hob' },
        { de: 'überall gleichzeitig', zh: '同时开', en: 'everywhere at the same time' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zeit', herd: 'gas', reset: true },
      text: { de: 'Miss alle **drei** Zeiten.', zh: '测量全部**三个**时间。', en: 'Measure all **three** times.' },
      goal: s => ['gas', 'ceran', 'induktion'].every(h => s.seen.includes('z:' + h)),
      done: {
        de: 'Rund 200 s bei Induktion, 240 s bei der Heizspirale, 370 s bei Gas. Bei Gas strömt mehr als die Hälfte der Wärme am Topf **vorbei** in die Küche. Bei der Induktion entsteht sie direkt im Topfboden: Etwa 85 % landen im Wasser.',
        zh: '电磁炉约 200 s，电陶炉 240 s，燃气灶 370 s。燃气有一半以上的热量从锅**旁边**跑进厨房。电磁炉的热量直接在锅底产生，约 85 % 进入水中。',
        en: 'About 200 s with induction, 240 s with the heating coil, 370 s with gas. With gas more than half of the heat flows **past** the pot into the kitchen. With induction it arises directly in the base of the pot: about 85 % ends up in the water.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie prüfst du im Laden, ob ein Topf für Induktion passt?',
            zh: '在商店里怎么检查一口锅能不能用在电磁炉上？',
            en: 'How do you check in a shop whether a pot is suitable for induction?'
          },
          options: [
            { de: 'Man klopft und hört auf den Klang.', zh: '敲一敲听声音。', en: 'You knock and listen to the sound.' },
            { de: 'Man prüft, ob er schwer ist.', zh: '看它重不重。', en: 'You check whether it is heavy.' },
            { de: 'Man hält einen Magneten an den Boden.', zh: '用磁铁贴在锅底。', en: 'You hold a magnet to the base.' }
          ],
          answer: 2,
          explain: { de: 'Haftet der Magnet, ist der Boden magnetisch.', zh: '磁铁吸得住，锅底就有磁性。', en: 'If the magnet sticks, the base is magnetic.' }
        },
        {
          q: {
            de: 'Ein Alutopf hat unten eine dünne Stahlscheibe. Funktioniert er?',
            zh: '一口铝锅底部贴了一片薄钢板。能用吗？',
            en: 'An aluminium pot has a thin steel disc at the bottom. Does it work?'
          },
          options: [
            {
              de: 'Ja, die Stahlscheibe wird heiß und das Aluminium verteilt die Wärme.',
              zh: '能，钢板发热，铝把热量散开。',
              en: 'Yes, the steel disc gets hot and the aluminium spreads the heat.'
            },
            { de: 'Nein, Aluminium sperrt das Magnetfeld ab.', zh: '不能，铝挡住了磁场。', en: 'No, aluminium blocks the magnetic field.' },
            { de: 'Nur wenn die Scheibe innen liegt.', zh: '只有钢板在里面才行。', en: 'Only if the disc is on the inside.' }
          ],
          answer: 0,
          explain: { de: 'Das Feld trifft von unten zuerst auf den Stahl.', zh: '磁场从下面来，先遇到钢。', en: 'The field comes from below and meets the steel first.' }
        },
        {
          q: { de: 'Du hebst den Topf vom eingeschalteten Feld. Was geschieht?', zh: '你把锅从开着的电磁炉上拿起来。会怎样？', en: 'You lift the pot off the switched-on hob. What happens?' },
          options: [
            { de: 'Die Glasplatte beginnt zu glühen.', zh: '玻璃板开始发红。', en: 'The glass starts to glow.' },
            { de: 'Es entsteht keine Wärme mehr, und das Feld schaltet ab.', zh: '不再产生热量，电磁炉自动关闭。', en: 'No more heat arises, and the hob switches off.' },
            { de: 'Die Luft darüber wird heiß.', zh: '上面的空气变热。', en: 'The air above gets hot.' }
          ],
          answer: 1,
          explain: { de: 'Ohne Metall im Feld gibt es keine Wirbelströme.', zh: '磁场里没有金属，就没有涡流。', en: 'Without metal in the field there are no eddy currents.' }
        }
      ]
    }
  ]
});
