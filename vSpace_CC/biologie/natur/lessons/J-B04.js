/* J-B04 · Fische / 鱼 / Fish */
Lab.lesson({
  id: 'J-B04',
  requires: [{ src: 'sims/fisch3d.js', module: true }],
  sim: () => Sims.fisch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kiemen', strom: 'gegen', hide: true, reset: true, locked: ['strom'] },
      text: {
        de: 'Auch Fische brauchen Sauerstoff. Er ist im Wasser gelöst. Das Wasser strömt durch das Maul hinein und an den [[kieme]]n vorbei wieder hinaus.\n\nRechts siehst du ein winziges Stück Kieme, stark vergrößert: oben das Wasser, unten das Blut, dazwischen nur eine hauchdünne Haut.',
        zh: '鱼也需要氧气，氧气溶解在水里。水从嘴流进去，经过[[kieme]]再流出来。\n\n右边是放大了很多倍的一小块鳃：上面是水，下面是血液，中间只隔着一层极薄的皮肤。',
        en: 'Fish need oxygen too. It is dissolved in the water. The water flows in through the mouth and out again past the [[kieme]]s.\n\nOn the right you see a tiny piece of gill, strongly enlarged: the water above, the blood below, and between them only an extremely thin skin.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kiemen', strom: 'gegen', hide: true, reset: true, locked: ['strom'] },
      text: {
        de: 'Das Blut kommt ohne Sauerstoff an und soll möglichst viel davon aufnehmen. In welche Richtung sollte es am Wasser vorbeifließen?',
        zh: '血液来时不含氧气，要尽可能多地吸收氧。它应该朝哪个方向流过水的旁边？',
        en: 'The blood arrives without oxygen and should take up as much of it as possible. In which direction should it flow past the water?'
      },
      options: [
        { de: 'dem Wasser entgegen', zh: '与水流相反', en: 'against the water' },
        { de: 'in dieselbe Richtung wie das Wasser', zh: '与水流相同', en: 'the same way as the water' },
        { de: 'Die Richtung ist egal.', zh: '方向无所谓。', en: 'The direction does not matter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kiemen', strom: 'gleich', reset: true },
      text: {
        de: 'Vergleiche beide Richtungen. Wie viel Sauerstoff nimmt das Blut jeweils auf?',
        zh: '比较两个方向。血液各吸收多少氧气？',
        en: 'Compare both directions. How much oxygen does the blood take up in each case?'
      },
      goal: s => s.seen.includes('k:gegen') && s.seen.includes('k:gleich'),
      done: {
        de: 'In gleicher Richtung ist bei 50 % Schluss, dann haben Wasser und Blut gleich viel. Im [[gegenstrom]] trifft das Blut immer auf Wasser, das noch etwas mehr Sauerstoff hat. So schafft es im Modell 83 %.',
        zh: '方向相同时，到 50 % 就停了，因为这时水和血液里的氧一样多。[[gegenstrom]]时，血液遇到的水总是含氧更多一些，所以模型中能达到 83 %。',
        en: 'In the same direction it ends at 50 %; then water and blood have equally much. In [[gegenstrom]] the blood always meets water that still has a little more oxygen. In the model it manages 83 %.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'blase', gas: 25, tiefe: 10, hide: true, reset: true, locked: ['gas', 'tiefe'] },
      text: {
        de: 'Viele Fische haben eine **Schwimmblase**, einen Beutel voll Gas. Dieser Fisch schwebt an der Oberfläche. Nun schwimmt er auf 10 m Tiefe hinunter, wo der Druck doppelt so groß ist. Die Gasmenge bleibt gleich. Was passiert, wenn er aufhört zu schwimmen?',
        zh: '许多鱼有**鱼鳔**，一个充满气体的囊。这条鱼在水面附近悬浮着。现在它游到 10 m 深处，那里的压强是水面的两倍，气体量不变。它停止游动后会怎样？',
        en: 'Many fish have a **swim bladder**, a bag full of gas. This fish floats at the surface. Now it swims down to a depth of 10 m, where the pressure is twice as high. The amount of gas stays the same. What happens when it stops swimming?'
      },
      options: [
        { de: 'Er steigt von selbst wieder auf.', zh: '自己又浮上来。', en: 'It rises again by itself.' },
        { de: 'Er schwebt dort.', zh: '悬浮在那里。', en: 'It floats there.' },
        { de: 'Er sinkt weiter.', zh: '继续下沉。', en: 'It sinks further.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'blase', gas: 25, tiefe: 10, reset: true, locked: ['tiefe'] },
      text: {
        de: 'Der Druck hat die Blase auf die Hälfte zusammengepresst, und der Fisch sinkt. Gib so viel Gas in die Blase, dass er in 10 m Tiefe schwebt.',
        zh: '压强把鱼鳔压缩到了一半，鱼在下沉。向鱼鳔里加入气体，让鱼在 10 m 深处悬浮。',
        en: 'The pressure has squeezed the bladder to half its size, and the fish sinks. Put enough gas into the bladder to make it float at a depth of 10 m.'
      },
      goal: s => s.seen.includes('b:50:10'),
      done: {
        de: 'Mit doppelt so viel Gas hat die Blase wieder 25 ml. Dann hat der Fisch genau die Dichte des Wassers. Echte Fische geben dafür Gas aus dem Blut in die Blase ab.',
        zh: '气体加倍后，鱼鳔又变回 25 ml。这时鱼的密度正好等于水的密度。真正的鱼会从血液里向鱼鳔放出气体。',
        en: 'With twice as much gas the bladder has 25 ml again. Then the fish has exactly the density of water. Real fish release gas from the blood into the bladder for this.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'blase', gas: 50, tiefe: 10, reset: true, locked: ['gas'] },
      text: {
        de: 'Ein Angler zieht den Fisch nun schnell von 10 m an die Oberfläche. Was macht die Blase?',
        zh: '一位钓鱼者把鱼从 10 m 深处快速拉到水面。鱼鳔会怎样？',
        en: 'An angler now quickly pulls the fish from 10 m to the surface. What does the bladder do?'
      },
      goal: s => s.seen.includes('b:50:0'),
      done: {
        de: 'Sie bläht sich auf das Doppelte auf, denn der Druck ist weg. So schnell kann der Fisch das Gas nicht loswerden. Fische aus großer Tiefe überleben das oft nicht.',
        zh: '它胀大到两倍，因为压强没有了。鱼来不及把气体排掉。来自深水的鱼常常因此死去。',
        en: 'It swells to twice its size, because the pressure is gone. The fish cannot get rid of the gas that fast. Fish from great depths often do not survive this.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum erstickt ein Fisch an der Luft, obwohl dort viel mehr Sauerstoff ist?',
            zh: '空气中的氧气多得多，鱼为什么在空气里还会窒息？',
            en: 'Why does a fish suffocate in air although there is much more oxygen?'
          },
          options: [
            { de: 'Luft enthält für Fische den falschen Sauerstoff.', zh: '空气里的氧气对鱼来说不对。', en: 'Air contains the wrong oxygen for fish.' },
            { de: 'Die feinen Kiemenblättchen kleben zusammen und trocknen aus.', zh: '细薄的鳃片会粘在一起并变干。', en: 'The fine gill plates stick together and dry out.' },
            { de: 'Der Fisch kann das Maul nicht öffnen.', zh: '鱼张不开嘴。', en: 'The fish cannot open its mouth.' }
          ],
          answer: 1,
          explain: {
            de: 'Das Wasser trägt die Blättchen. Ohne Wasser fehlt fast die ganze Austauschfläche.',
            zh: '是水把鳃片撑开的。没有水，交换面积几乎全没了。',
            en: 'The water supports the plates. Without water almost the whole exchange surface is missing.'
          }
        },
        {
          q: {
            de: 'Haie haben keine Schwimmblase und sind etwas dichter als Wasser. Was geschieht, wenn sie nicht schwimmen?',
            zh: '鲨鱼没有鱼鳔，密度比水略大。它们不游动时会怎样？',
            en: 'Sharks have no swim bladder and are slightly denser than water. What happens when they do not swim?'
          },
          options: [
            { de: 'Sie steigen auf.', zh: '上浮。', en: 'They rise.' },
            { de: 'Sie schweben.', zh: '悬浮。', en: 'They float.' },
            { de: 'Sie sinken langsam ab.', zh: '慢慢下沉。', en: 'They slowly sink.' }
          ],
          answer: 2,
          explain: {
            de: 'Ihre große, ölreiche Leber hilft ihnen, dass es nur langsam geht.',
            zh: '它们巨大而富含油脂的肝脏让下沉变慢。',
            en: 'Their large liver, rich in oil, helps to keep this slow.'
          }
        },
        {
          q: {
            de: 'Warum haben Fische im warmen Sommer in kleinen Teichen manchmal Atemnot?',
            zh: '炎热的夏天，小池塘里的鱼有时为什么会缺氧？',
            en: 'Why do fish in small ponds sometimes struggle to breathe in a hot summer?'
          },
          options: [
            { de: 'Warmes Wasser enthält weniger gelösten Sauerstoff.', zh: '温水里溶解的氧气较少。', en: 'Warm water contains less dissolved oxygen.' },
            { de: 'Warmes Wasser ist zu dünn für die Kiemen.', zh: '温水对鳃来说太稀。', en: 'Warm water is too thin for the gills.' },
            { de: 'Im Sommer schlafen Fische.', zh: '鱼在夏天睡觉。', en: 'Fish sleep in summer.' }
          ],
          answer: 0,
          explain: {
            de: 'Außerdem verbrauchen Fische und Bakterien in der Wärme mehr davon.',
            zh: '而且天热时，鱼和细菌消耗的氧气更多。',
            en: 'In addition fish and bacteria use more of it in the warmth.'
          }
        }
      ]
    }
  ]
});
