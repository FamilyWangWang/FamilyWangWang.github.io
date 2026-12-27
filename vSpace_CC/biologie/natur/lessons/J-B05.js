/* J-B05 · Feder und Ei / 羽毛和蛋 / Feather and egg */
Lab.lesson({
  id: 'J-B05',
  requires: [{ src: 'sims/vogel3d.js', module: true }],
  sim: () => Sims.vogel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'feder', zeig: 'teile', was: 'schaft', hide: true, reset: true, locked: ['was'] },
      text: {
        de: 'Federn gibt es heute nur bei Vögeln. Diese hier ist eine Schwungfeder aus dem Flügel. Sie ist leicht, biegsam und trotzdem fast luftdicht.\n\nDas Geheimnis steckt in winzigen Teilen. Rechts zeigt eine Lupe zwei benachbarte Äste, etwa 100-fach vergrößert.',
        zh: '如今只有鸟类有羽毛。这是翅膀上的一根飞羽。它很轻，能弯曲，却几乎不透风。\n\n秘密藏在微小的部分里。右边的放大镜显示两根相邻的羽枝，大约放大 100 倍。',
        en: 'Today only birds have feathers. This one is a flight feather from the wing. It is light, flexible and still almost airtight.\n\nThe secret lies in tiny parts. On the right a magnifier shows two neighbouring barbs, enlarged about 100 times.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'feder', zeig: 'teile', was: 'schaft', reset: true },
      text: { de: 'Finde heraus, wozu die vier Teile da sind.', zh: '看看这四个部分各有什么用。', en: 'Find out what the four parts are for.' },
      goal: s => ['schaft', 'aeste', 'haken', 'daunen'].every(x => s.seen.includes('f:' + x)),
      done: {
        de: 'Schaft und Äste bilden das Gerüst. Die Häkchen verbinden die Äste zu einer geschlossenen Fläche. Unten am Schaft fehlen die Häkchen. Dort ist die Feder flauschig und hält warm.',
        zh: '羽轴和羽枝构成骨架。小钩把羽枝连成一整片。羽轴下端没有小钩，那里毛茸茸的，用来保暖。',
        en: 'Shaft and barbs form the frame. The hooks join the barbs into a closed surface. At the bottom of the shaft the hooks are missing. There the feather is fluffy and keeps warm.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'feder', zeig: 'riss', riss: 0, hide: true, reset: true, locked: ['riss', 'glatt'] },
      text: {
        de: 'Du ziehst eine Feder vorsichtig auseinander, sodass ein Spalt entsteht. Dann streichst du sie mit den Fingern von unten nach oben glatt. Was passiert mit dem Spalt?',
        zh: '你小心地把羽毛扯开，出现一条缝。然后用手指从下往上抚平。那条缝会怎样？',
        en: 'You carefully pull a feather apart so that a gap appears. Then you smooth it with your fingers from bottom to top. What happens to the gap?'
      },
      options: [
        { de: 'Er bleibt, denn die Feder ist gerissen.', zh: '还在，因为羽毛裂了。', en: 'It stays, because the feather is torn.' },
        { de: 'Er schließt sich wieder.', zh: '重新合上。', en: 'It closes again.' },
        {
          de: 'Er schließt sich erst nach Tagen, wenn die Feder nachgewachsen ist.',
          zh: '要过几天，等羽毛长好才合上。',
          en: 'It closes only after days, when the feather has grown back.'
        }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'feder', zeig: 'riss', riss: 0, reset: true },
      text: {
        de: 'Ziehe die Feder mindestens 60 % auseinander und streiche sie dann glatt.',
        zh: '把羽毛至少扯开 60 %，然后抚平。',
        en: 'Pull the feather at least 60 % apart and then smooth it.'
      },
      goal: s => s.seen.includes('glatt'),
      done: {
        de: 'Die Häkchen rasten wieder ein, ähnlich wie bei einem Klettverschluss. Genau das tun Vögel, wenn sie sich putzen: Sie ziehen jede Feder durch den Schnabel.',
        zh: '小钩又钩住了，就像魔术贴。鸟儿梳理羽毛时正是这样做的：它们把每根羽毛从喙里拉过。',
        en: 'The hooks catch again, rather like Velcro. This is exactly what birds do when they preen: they draw every feather through their beak.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ei', tag: 0, hide: true, reset: true, locked: ['tag'] },
      text: {
        de: 'Nun zu den Eiern der Vögel. Ein befruchtetes Hühnerei wiegt 60 g. In 21 Tagen wächst darin ein Küken heran. Was zeigt die Waage kurz vor dem Schlüpfen?',
        zh: '再来看鸟蛋。一个受精的鸡蛋重 60 g。21 天里，一只小鸡在里面长大。出壳前称一称会怎样？',
        en: 'Now to the eggs of birds. A fertilised hen’s egg weighs 60 g. In 21 days a chick grows inside. What do the scales show shortly before hatching?'
      },
      options: [
        { de: 'mehr als 60 g, denn das Küken ist gewachsen', zh: '超过 60 g，因为小鸡长大了', en: 'more than 60 g, because the chick has grown' },
        { de: 'genau 60 g, denn die Schale ist dicht', zh: '正好 60 g，因为蛋壳是密封的', en: 'exactly 60 g, because the shell is tight' },
        { de: 'weniger als 60 g', zh: '不到 60 g', en: 'less than 60 g' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ei', tag: 0, reset: true },
      text: {
        de: 'Brüte das Ei bis Tag 21 aus. Beobachte Dotter, Luftkammer und Gewicht.',
        zh: '把蛋孵到第 21 天。观察卵黄、气室和重量。',
        en: 'Brood the egg until day 21. Watch the yolk, the air chamber and the weight.'
      },
      goal: s => s.seen.includes('e:21'),
      done: {
        de: 'Das Küken wächst nur aus dem, was schon im Ei war, vor allem Dotter und Eiklar. Gleichzeitig entweicht Wasserdampf durch Tausende Poren in der Schale. Darum wird das Ei leichter und die Luftkammer größer.',
        zh: '小鸡只能利用蛋里原有的东西长大，主要是卵黄和蛋清。同时，水蒸气从蛋壳上几千个小孔跑出去。所以蛋变轻，气室变大。',
        en: 'The chick grows only from what was already in the egg, mainly yolk and egg white. At the same time water vapour escapes through thousands of pores in the shell. So the egg gets lighter and the air chamber larger.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum halten Daunen so warm?', zh: '绒毛为什么这么保暖？', en: 'Why does down keep so warm?' },
          options: [
            { de: 'Zwischen den feinen Ästen wird viel Luft festgehalten.', zh: '细细的羽枝之间留住了很多空气。', en: 'A lot of air is held between the fine barbs.' },
            { de: 'Daunen erzeugen selbst Wärme.', zh: '绒毛自己会产生热量。', en: 'Down produces heat itself.' },
            { de: 'Daunen sind besonders dicht und schwer.', zh: '绒毛特别密实而且重。', en: 'Down is especially dense and heavy.' }
          ],
          answer: 0,
          explain: {
            de: 'Ruhende Luft leitet Wärme schlecht. Bei Kälte plustern sich Vögel deshalb auf.',
            zh: '静止的空气导热很差。所以天冷时鸟会把羽毛蓬起来。',
            en: 'Still air conducts heat badly. That is why birds fluff themselves up in the cold.'
          }
        },
        {
          q: { de: 'Wozu braucht das Küken Poren in der Schale?', zh: '小鸡为什么需要蛋壳上的小孔？', en: 'What does the chick need the pores in the shell for?' },
          options: [
            { de: 'Damit Regenwasser hineinkommt.', zh: '让雨水进来。', en: 'So that rain water gets in.' },
            { de: 'Damit Sauerstoff hinein- und Kohlenstoffdioxid hinausgelangt.', zh: '让氧气进来，让二氧化碳出去。', en: 'So that oxygen gets in and carbon dioxide gets out.' },
            { de: 'Damit es nach draußen sehen kann.', zh: '让它能看到外面。', en: 'So that it can see outside.' }
          ],
          answer: 1,
          explain: {
            de: 'Auch im Ei wird geatmet. Der Embryo würde sonst ersticken.',
            zh: '在蛋里也要呼吸，否则胚胎会窒息。',
            en: 'Breathing goes on in the egg too. Otherwise the embryo would suffocate.'
          }
        },
        {
          q: { de: 'Was passt nicht zu einem Vogel, der gut fliegt?', zh: '哪一项不适合善于飞行的鸟？', en: 'What does not fit a bird that flies well?' },
          options: [
            { de: 'hohle Knochen', zh: '中空的骨头', en: 'hollow bones' },
            { de: 'kräftige Brustmuskeln', zh: '强壮的胸肌', en: 'strong chest muscles' },
            { de: 'schwere, mit Mark gefüllte Knochen', zh: '充满骨髓的沉重骨头', en: 'heavy bones filled with marrow' }
          ],
          answer: 2,
          explain: { de: 'Jedes Gramm weniger spart beim Fliegen Kraft.', zh: '每减轻一克，飞行就更省力。', en: 'Every gram less saves effort in flight.' }
        }
      ]
    }
  ]
});
