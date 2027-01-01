/* Y-C16 · Fieber: Der Körper verstellt seinen Thermostat / 发烧：身体调高了自己的恒温器 / Fever: the body turns up its thermostat */
Lab.lesson({
  id: 'Y-C16',
  requires: [{ src: 'sims/fieber3d.js', module: true }],
  sim: () => Sims.fieber3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'regler', soll: 37, ist: 37, locked: ['soll', 'ist'] },
      text: {
        de: 'Dein Körper hält sich selbst bei rund **37 °C**. Im Gehirn, im **Hypothalamus**, sitzt ein Regler. Er vergleicht ständig zwei Werte: den **Sollwert**, also die gewünschte Temperatur, und den **Istwert**, die wirkliche.\n\nDer gelbe Zeiger zeigt den Sollwert, die rote Säule die Körpertemperatur.',
        zh: '你的身体自己保持在约 **37 °C**。大脑的**下丘脑**里有一个调节器，不断比较两个数：**设定值**，也就是想要的温度，和**实际值**，真正的温度。\n\n黄色指针是设定值，红色柱子是体温。',
        en: 'Your body keeps itself at about **37 °C**. In the brain, in the **hypothalamus**, there is a regulator. It constantly compares two values: the **set value**, that is the wanted temperature, and the **actual value**, the real one.\n\nThe yellow pointer shows the set value, the red column the body temperature.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regler', soll: 39.5, ist: 38, hide: true, locked: ['soll', 'ist'] },
      text: {
        de: 'Du hast schon **38 °C**, und doch klapperst du mit den Zähnen vor Kälte. Wie kann das sein?',
        zh: '你已经 **38 °C** 了，却冷得牙齿打战。怎么会这样？',
        en: 'You already have **38 °C**, and yet your teeth are chattering with cold. How can that be?'
      },
      options: [
        { de: 'Das Thermometer ist kaputt.', zh: '温度计坏了。', en: 'The thermometer is broken.' },
        { de: 'Der Sollwert ist noch höher als 38 °C.', zh: '设定值比 38 °C 还高。', en: 'The set value is even higher than 38 °C.' },
        { de: 'Die Füße sind kälter als der Kopf.', zh: '脚比头冷。', en: 'The feet are colder than the head.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'regler', soll: 37, ist: 38, reset: true, locked: ['ist'] },
      text: {
        de: 'Die Körpertemperatur ist 38 °C. Stelle den Sollwert so ein, dass der Mensch einmal **schwitzt** und einmal **friert**.',
        zh: '体温是 38 °C。调节设定值，让这个人一次**出汗**，一次**发冷**。',
        en: 'The body temperature is 38 °C. Set the set value so that the person once **sweats** and once **feels cold**.'
      },
      goal: s => s.seen.includes('r:schwitz:38') && s.seen.includes('r:frost:38'),
      done: {
        de: '**Dieselben 38 °C** fühlen sich einmal zu warm und einmal zu kalt an. Es kommt nur auf den Vergleich mit dem Sollwert an.\n\nBei Zittern arbeiten die Muskeln und machen Wärme. Zugleich verengen sich die Adern der Haut, damit weniger verloren geht: Du bist blass. Beim Schwitzen ist es umgekehrt.',
        zh: '**同样的 38 °C**，一次觉得太热，一次觉得太冷。关键只在于与设定值的比较。\n\n发抖时肌肉工作，产生热量；同时皮肤血管收缩，减少散热，所以脸色苍白。出汗时正好相反。',
        en: '**The same 38 °C** feels too warm one time and too cold the other. Only the comparison with the set value counts.\n\nWhen shivering, the muscles work and make heat. At the same time the blood vessels of the skin narrow so that less is lost: you are pale. When sweating it is the other way round.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'verlauf', h: 20, hide: true, locked: ['h'] },
      text: {
        de: 'Bei einer Infektion stellt der Körper den Sollwert hoch. Wann schwitzt der Kranke am stärksten?',
        zh: '感染时，身体把设定值调高。病人什么时候出汗最多？',
        en: 'In an infection the body turns up the set value. When does the patient sweat most?'
      },
      options: [
        { de: 'während das Fieber steigt', zh: '体温上升时', en: 'while the fever rises' },
        { de: 'mitten im hohen Fieber', zh: '高烧持续时', en: 'in the middle of the high fever' },
        { de: 'wenn das Fieber fällt', zh: '退烧时', en: 'when the fever falls' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'verlauf', h: 0, reset: true },
      text: { de: 'Verfolge die Krankheit Stunde für Stunde bis zum Ende.', zh: '一小时一小时地跟踪病程，直到结束。', en: 'Follow the illness hour by hour to the end.' },
      goal: s => s.seen.some(x => ['h:5', 'h:6', 'h:7', 'h:8'].includes(x)) && s.seen.some(x => ['h:29', 'h:30', 'h:31', 'h:32'].includes(x)) && s.seen.some(x => +x.slice(2) >= 33),
      done: {
        de: 'Drei Abschnitte: **Schüttelfrost**, solange der Körper dem erhöhten Sollwert hinterherheizt. Dann hohes Fieber, aber kein Frieren mehr. Zum Schluss sinkt der Sollwert, und der Körper **schwitzt** die Wärme heraus.\n\nDer Schweißausbruch ist also oft ein gutes Zeichen. (Zeiten und Werte sind ein vereinfachtes Modell.)',
        zh: '三个阶段：身体加热追赶升高的设定值时，是**寒战**；然后是高烧，但不再发冷；最后设定值下降，身体靠**出汗**把热散出去。\n\n所以大汗淋漓常常是好兆头。（时间和数值是简化模型。）',
        en: 'Three stages: **shivering** as long as the body heats to catch up with the raised set value. Then high fever but no more feeling cold. Finally the set value falls, and the body **sweats** the heat out.\n\nSo breaking out in a sweat is often a good sign. (Times and values are a simplified model.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mittel', u: 'hitze', m: true, hide: true, locked: ['u', 'm'] },
      text: {
        de: 'Jemand hat in der prallen Sonne Sport gemacht und bricht mit über 40 °C zusammen: **Hitzschlag**. Hilft ein fiebersenkendes Mittel?',
        zh: '有人在烈日下运动，体温超过 40 °C 倒下了：**中暑（热射病）**。退烧药有用吗？',
        en: 'Someone has done sport in the blazing sun and collapses with more than 40 °C: **heat stroke**. Does a fever medicine help?'
      },
      options: [
        { de: 'Nein, der Sollwert ist gar nicht erhöht.', zh: '没用，设定值根本没有升高。', en: 'No, the set value is not raised at all.' },
        { de: 'Ja, es senkt jede Temperatur.', zh: '有用，它能降低任何体温。', en: 'Yes, it lowers any temperature.' },
        { de: 'Ja, aber nur in doppelter Menge.', zh: '有用，但要加倍。', en: 'Yes, but only in double the amount.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mittel', u: 'fieber', m: false, reset: true },
      text: {
        de: 'Probiere das Mittel bei **Fieber** und bei **Hitzschlag**.',
        zh: '分别在**发烧**和**中暑**时试用退烧药。',
        en: 'Try the medicine with **fever** and with **heat stroke**.'
      },
      goal: s => s.seen.includes('m:fieber:1') && s.seen.includes('m:hitze:1'),
      done: {
        de: 'Beim Fieber **will** der Körper heiß sein. Das Mittel bremst den Botenstoff, der den Sollwert hochstellt, und der Körper kühlt sich selbst.\n\nBeim Hitzschlag will er kühlen und **schafft es nicht**. Da hilft nur Kühlen von außen: Schatten, Wasser, Luftzug, und sofort den Notruf **112**. Das ist lebensgefährlich.',
        zh: '发烧时，身体**想要**变热。药物抑制了调高设定值的信使物质，身体就自己降温。\n\n中暑时，身体想降温却**做不到**。只有从外面降温：阴凉处、水、通风，并立即打急救电话（德国 **112**）。这有生命危险。',
        en: 'With fever the body **wants** to be hot. The medicine slows down the messenger that turns up the set value, and the body cools itself.\n\nWith heat stroke it wants to cool and **cannot manage it**. Only cooling from outside helps: shade, water, moving air, and the emergency number at once (**112** in Germany). This is life-threatening.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'verlauf', h: 20 },
      text: {
        de: 'Wozu das Ganze? Viele Abwehrzellen arbeiten bei höherer Temperatur schneller, und manche Erreger vermehren sich schlechter. Fieber ist also meist keine Panne, sondern Teil der Abwehr. Es kostet aber viel Kraft und Wasser. Deshalb: viel trinken und ausruhen. Bei sehr hohem oder langem Fieber gehört man zum Arzt.\n\n**Zum Ausprobieren:** Miss deine Temperatur einen Tag lang alle drei Stunden. Sie schwankt auch ohne Krankheit: morgens ist sie am niedrigsten, am späten Nachmittag am höchsten.',
        zh: '这一切有什么用？许多免疫细胞在较高温度下工作更快，有些病原体繁殖得更慢。所以发烧通常不是故障，而是防御的一部分。但它很耗体力和水分，所以要多喝水、多休息。烧得很高或很久，就要看医生。\n\n**动手试试：** 一天里每三小时量一次体温。不生病时它也会变化：早晨最低，傍晚前最高。',
        en: 'What is all this for? Many defence cells work faster at a higher temperature, and some germs multiply less well. So fever is mostly not a breakdown but part of the defence. But it costs much energy and water. So: drink a lot and rest. With very high or long fever you should see a doctor.\n\n**Try it out:** measure your temperature every three hours for a day. It varies even without illness: it is lowest in the morning and highest in the late afternoon.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Sollwert 39 °C, Körpertemperatur 39 °C. Was tut der Körper?',
            zh: '设定值 39 °C，体温 39 °C。身体会怎样？',
            en: 'Set value 39 °C, body temperature 39 °C. What does the body do?'
          },
          options: [
            { de: 'Er zittert stark.', zh: '剧烈发抖。', en: 'It shivers strongly.' },
            { de: 'Er schwitzt stark.', zh: '大量出汗。', en: 'It sweats strongly.' },
            { de: 'weder zittern noch stark schwitzen', zh: '既不发抖，也不大量出汗', en: 'neither shiver nor sweat strongly' }
          ],
          answer: 2,
          explain: { de: 'Ist und Soll stimmen überein.', zh: '实际值与设定值一致。', en: 'Actual and set value agree.' }
        },
        {
          q: {
            de: 'Nach dem Sport hast du kurz 38,5 °C und schwitzt. Ist das Fieber?',
            zh: '运动后你一度达到 38.5 °C，还在出汗。这是发烧吗？',
            en: 'After sport you briefly have 38.5 °C and sweat. Is that fever?'
          },
          options: [
            { de: 'Nein, der Sollwert ist normal, der Körper kühlt gerade.', zh: '不是，设定值正常，身体正在降温。', en: 'No, the set value is normal, the body is just cooling.' },
            { de: 'Ja, alles über 38 °C ist Fieber.', zh: '是，超过 38 °C 就是发烧。', en: 'Yes, anything above 38 °C is fever.' },
            { de: 'Ja, weil du schwitzt.', zh: '是，因为你在出汗。', en: 'Yes, because you are sweating.' }
          ],
          answer: 0,
          explain: { de: 'Fieber heißt: Der Sollwert ist erhöht.', zh: '发烧的意思是设定值升高了。', en: 'Fever means that the set value is raised.' }
        },
        {
          q: { de: 'Warum sieht man beim Schüttelfrost blass aus?', zh: '寒战时脸色为什么苍白？', en: 'Why does one look pale when shivering with fever?' },
          options: [
            { de: 'Das Blut wird weniger.', zh: '血变少了。', en: 'There is less blood.' },
            { de: 'Die Adern der Haut verengen sich und sparen Wärme.', zh: '皮肤血管收缩，减少散热。', en: 'The blood vessels of the skin narrow and save heat.' },
            { de: 'Die Haut wird dicker.', zh: '皮肤变厚了。', en: 'The skin gets thicker.' }
          ],
          answer: 1,
          explain: { de: 'Weniger warmes Blut an der Oberfläche, weniger Verlust.', zh: '表面的热血少，散失就少。', en: 'Less warm blood at the surface, less loss.' }
        },
        {
          q: {
            de: 'Ein Heizungsregler zu Hause wird von 20 auf 23 °C gestellt. Was entspricht dem Schüttelfrost?',
            zh: '家里的暖气调节器从 20 调到 23 °C。什么相当于寒战？',
            en: 'A heating control at home is turned from 20 to 23 °C. What corresponds to the shivering?'
          },
          options: [
            { de: 'Die Heizung läuft auf vollen Touren.', zh: '暖气全力工作。', en: 'The heating runs at full power.' },
            { de: 'Ein Fenster geht auf.', zh: '打开一扇窗。', en: 'A window opens.' },
            { de: 'Die Heizung geht aus.', zh: '暖气关掉。', en: 'The heating goes off.' }
          ],
          answer: 0,
          explain: { de: 'Es wird geheizt, bis der neue Sollwert erreicht ist.', zh: '一直加热，直到达到新的设定值。', en: 'It heats until the new set value is reached.' }
        }
      ]
    }
  ]
});
