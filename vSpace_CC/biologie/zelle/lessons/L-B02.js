/* L-B02 · Einzeller / 单细胞生物 / Single-celled organisms */
Lab.lesson({
  id: 'L-B02',
  requires: [{ src: 'sims/einzeller3d.js', module: true }],
  sim: () => Sims.einzeller3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', was: 'wimpern', hide: true, reset: true, locked: ['was'] },
      text: {
        de: 'Das ist ein **Pantoffeltierchen**, rund 500-fach vergrößert. In echt ist es rund 0,25 mm lang und lebt in Tümpeln.\n\nEs ist ein [[einzeller]]: Eine einzige Zelle frisst, schwimmt, wächst und vermehrt sich. Was bei dir Organe erledigen, machen hier winzige Teile der Zelle.',
        zh: '这是**草履虫**，放大了约 500 倍。它实际长约 0.25 mm，生活在池塘里。\n\n它是一种[[einzeller]]：只有一个细胞，却能吃、能游、能长大、能繁殖。在你身上由器官完成的事，在这里由细胞的微小部分来做。',
        en: 'This is a **slipper animalcule** (paramecium), enlarged about 500 times. In reality it is about 0.25 mm long and lives in ponds.\n\nIt is a [[einzeller]]: one single cell eats, swims, grows and multiplies. What organs do in you is done here by tiny parts of the cell.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', was: 'wimpern', reset: true },
      text: { de: 'Finde heraus, wozu die fünf Teile da sind.', zh: '看看这五个部分各有什么用。', en: 'Find out what the five parts are for.' },
      goal: s => ['wimpern', 'mund', 'nahrung', 'pumpe', 'kern'].every(x => s.seen.includes('b:' + x)),
      done: {
        de: 'Die Wimpern sind Ruder, der Zellmund ist der Mund, die Nahrungsbläschen sind viele kleine Mägen. Das pulsierende Bläschen arbeitet als Pumpe, und der Zellkern enthält den Bauplan.',
        zh: '纤毛是桨，胞口是嘴，食物泡是许多小胃。伸缩泡是水泵，细胞核里存着蓝图。',
        en: 'The cilia are oars, the cell mouth is the mouth, the food vacuoles are many little stomachs. The contractile vacuole works as a pump, and the nucleus contains the blueprint.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wasser', salz: 0.3, hide: true, reset: true, locked: ['salz'] },
      text: {
        de: 'In Süßwasser dringt ständig Wasser in die Zelle ein, denn innen ist mehr Salz als außen. Die Pumpe schafft es wieder hinaus. Jetzt ist das Wasser draußen genauso salzig wie die Zelle innen. Was macht die Pumpe?',
        zh: '在淡水里，水不断进入细胞，因为细胞里的盐比外面多。泵把水再排出去。现在外面的水和细胞里一样咸。泵会怎样？',
        en: 'In fresh water, water keeps getting into the cell because there is more salt inside than outside. The pump gets it out again. Now the water outside is just as salty as the inside of the cell. What does the pump do?'
      },
      options: [
        { de: 'Sie pumpt schneller, um das Salz loszuwerden.', zh: '泵得更快，好把盐排掉。', en: 'It pumps faster to get rid of the salt.' },
        { de: 'Sie pumpt genauso oft wie vorher.', zh: '和原来一样快。', en: 'It pumps just as often as before.' },
        { de: 'Sie pumpt fast gar nicht mehr.', zh: '几乎不再泵了。', en: 'It hardly pumps at all any more.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wasser', salz: 0, reset: true },
      text: {
        de: 'Erhöhe den Salzgehalt von 0 % bis 0,3 % und zähle die Pumpstöße.',
        zh: '把盐度从 0 % 提高到 0.3 %，数一数泵水次数。',
        en: 'Raise the salt content from 0 % to 0.3 % and count the pump strokes.'
      },
      goal: s => s.seen.includes('w:0') && s.seen.includes('w:0.3'),
      done: {
        de: 'Von 6 Stößen pro Minute geht es im Modell auf 0 zurück. Bei 0,3 % ist es innen und außen gleich salzig, und es strömt kein Wasser mehr ein. Dahinter steckt die [[osmose]].',
        zh: '模型中，每分钟泵水次数从 6 次降到 0 次。盐度为 0.3 % 时，里外一样咸，水不再流入。背后的原理是[[osmose]]。',
        en: 'In the model it goes from 6 strokes per minute down to 0. At 0.3 % it is equally salty inside and outside, and no more water flows in. Behind this is [[osmose]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teilen', tage: 0, hide: true, reset: true, locked: ['tage'] },
      text: {
        de: 'Bei gutem Futter teilt sich im Modell jedes Pantoffeltierchen einmal am Tag in zwei. Am Anfang ist eines im Wassertropfen, und keines stirbt. Wie viele sind es nach 10 Tagen?',
        zh: '模型中食物充足，每个草履虫每天一分为二。开始时水滴里只有一个，而且没有死亡。10 天后有多少个？',
        en: 'With good food each slipper animalcule in the model divides into two once a day. At the beginning there is one in the drop of water, and none dies. How many are there after 10 days?'
      },
      options: [{ de: 'mehr als 1000', zh: '超过 1000 个', en: 'more than 1000' }, { de: '20', zh: '20 个', en: '20' }, { de: '100', zh: '100 个', en: '100' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'teilen', tage: 0, reset: true },
      text: { de: 'Schiebe die Tage bis 10.', zh: '把天数推到 10。', en: 'Move the days up to 10.' },
      goal: s => s.seen.includes('t:10'),
      done: {
        de: 'Aus 1 werden 2, 4, 8, 16 … und nach 10 Tagen 1024. Jede Verdopplung wirkt auf alle, deshalb wird die Kurve immer steiler. In einem echten Tümpel bremsen Futtermangel und Fressfeinde.',
        zh: '1 变成 2、4、8、16……10 天后是 1024。每次翻倍都作用于全部细胞，所以曲线越来越陡。在真正的池塘里，食物不足和天敌会让增长慢下来。',
        en: '1 becomes 2, 4, 8, 16 … and after 10 days 1024. Each doubling acts on all of them, so the curve gets steeper and steeper. In a real pond lack of food and predators slow it down.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'arten', wer: 'pantoffel', reset: true },
      text: {
        de: 'Lerne zwei weitere Einzeller kennen. Womit bewegen sie sich, wovon leben sie?',
        zh: '再认识两种单细胞生物。它们靠什么运动？靠什么生活？',
        en: 'Get to know two more single-celled organisms. What do they move with, what do they live on?'
      },
      goal: s => ['pantoffel', 'amoebe', 'augen'].every(x => s.seen.includes('a:' + x)),
      done: {
        de: 'Das Augentierchen kann beides: Im Licht macht es seinen Zucker selbst, im Dunkeln nimmt es Nährstoffe aus dem Wasser auf. Es passt weder richtig zu den Tieren noch zu den Pflanzen.',
        zh: '眼虫两样都会：有光时自己制造糖，黑暗中从水里吸收养分。它既不完全算动物，也不完全算植物。',
        en: 'The euglena can do both: in the light it makes its own sugar, in the dark it takes up nutrients from the water. It fits neither with the animals nor with the plants.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist das Besondere an Einzellern?', zh: '单细胞生物有什么特别？', en: 'What is special about single-celled organisms?' },
          options: [
            { de: 'Eine Zelle erledigt alles, was zum Leben nötig ist.', zh: '一个细胞完成生命所需的一切。', en: 'One cell does everything needed for life.' },
            { de: 'Sie haben winzige Organe aus vielen Zellen.', zh: '它们有由许多细胞组成的微小器官。', en: 'They have tiny organs made of many cells.' },
            { de: 'Sie leben nicht wirklich.', zh: '它们不是真正的生物。', en: 'They are not really alive.' }
          ],
          answer: 0,
          explain: {
            de: 'Sie bewegen sich, ernähren sich, reagieren und vermehren sich – alles mit einer Zelle.',
            zh: '它们会运动、进食、反应和繁殖，全靠一个细胞。',
            en: 'They move, feed, react and multiply – all with one cell.'
          }
        },
        {
          q: {
            de: 'Einzeller im Meer haben meist keine pulsierenden Bläschen. Warum?',
            zh: '海里的单细胞生物大多没有伸缩泡。为什么？',
            en: 'Single-celled organisms in the sea usually have no contractile vacuoles. Why?'
          },
          options: [
            { de: 'Meerwasser ist zu kalt dafür.', zh: '海水太冷。', en: 'Sea water is too cold for them.' },
            { de: 'Im Salzwasser strömt kaum Wasser in die Zelle ein.', zh: '在盐水里几乎没有水流进细胞。', en: 'In salt water hardly any water flows into the cell.' },
            { de: 'Sie trinken kein Wasser.', zh: '它们不喝水。', en: 'They drink no water.' }
          ],
          answer: 1,
          explain: { de: 'Was nicht einströmt, muss auch nicht hinausgepumpt werden.', zh: '没有水流进来，就不用泵出去。', en: 'What does not flow in does not have to be pumped out.' }
        },
        {
          q: {
            de: 'Nach 10 Tagen sind es 1024 Zellen. Wie viele waren es nach 9 Tagen?',
            zh: '10 天后有 1024 个细胞。第 9 天后有多少个？',
            en: 'After 10 days there are 1024 cells. How many were there after 9 days?'
          },
          options: [{ de: '1014', zh: '1014', en: '1014' }, { de: '922', zh: '922', en: '922' }, { de: '512', zh: '512', en: '512' }],
          answer: 2,
          explain: {
            de: 'Jeden Tag verdoppelt sich die Zahl, also war es vorher die Hälfte.',
            zh: '数量每天翻一倍，所以前一天是一半。',
            en: 'The number doubles every day, so before it was half.'
          }
        }
      ]
    }
  ]
});
