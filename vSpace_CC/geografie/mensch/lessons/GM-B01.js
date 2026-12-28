/* GM-B01 · Polder: Land unter dem Meeresspiegel / 圩田：海平面以下的土地 / Polder: land below sea level */
Lab.lesson({
  id: 'GM-B01',
  requires: [{ src: 'sims/polder3d.js', module: true }],
  sim: () => Sims.polder3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bau', schritt: 0, reset: true, locked: ['schritt'] },
      text: {
        de: 'Ein Viertel der Niederlande liegt tiefer als das Meer. Dort leben Millionen Menschen, wachsen Tulpen, grasen Kühe.\n\nHier siehst du flaches Meer, nur 4 m tief. Rechts liegt das alte Land. Wie macht man daraus einen Acker?',
        zh: '荷兰有四分之一的国土比海面低。那里住着几百万人，种着郁金香，牛在吃草。\n\n你现在看到的是一片浅海，只有 4 m 深。右边是原来的陆地。怎样把海变成农田？',
        en: 'A quarter of the Netherlands lies lower than the sea. Millions of people live there, tulips grow, cows graze.\n\nHere you see shallow sea, only 4 m deep. On the right is the old land. How do you turn it into a field?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bau', schritt: 0, reset: true },
      text: {
        de: 'Baue einen **[[polder|Polder]]**: Gehe alle Schritte durch bis zu den Feldern.',
        zh: '建一块**[[polder]]**：走完所有步骤，直到出现农田。',
        en: 'Build a **[[polder]]**: go through all the steps until the fields appear.'
      },
      goal: s => [1, 2, 3, 4].every(n => s.seen.includes('b:' + n)),
      done: {
        de: 'Erst der [[deich|Deich]], dann das Pumpen, dann Gräben, die das restliche Wasser sammeln. Regen wäscht das Salz in einigen Jahren aus dem Boden. Zuerst sät man Schilf, das den Schlamm trocknet, später Getreide.',
        zh: '先筑[[deich]]，再抽水，然后挖沟收集剩下的水。几年里，雨水会把盐从土里冲走。人们先种芦苇，让淤泥变干，以后再种庄稼。',
        en: 'First the [[deich]], then the pumping, then ditches that collect the remaining water. Over a few years rain washes the salt out of the soil. First reeds are sown, which dry out the mud, and later grain.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pumpe', regen: 0, pumpen: 0, hide: true, locked: ['regen', 'pumpen'] },
      text: {
        de: 'Zehn Tage lang regnet es überhaupt nicht. Darf man die Pumpen so lange ausschalten?',
        zh: '十天里完全没有下雨。这段时间可以关掉水泵吗？',
        en: 'For ten days there is no rain at all. Can the pumps be switched off for that long?'
      },
      options: [
        { de: 'Ja, ohne Regen kommt kein Wasser.', zh: '可以，不下雨就没有水。', en: 'Yes, without rain no water comes in.' },
        { de: 'Nein, Wasser sickert von unten herein.', zh: '不行，水会从下面渗进来。', en: 'No, water seeps in from below.' },
        { de: 'Ja, der Polder trocknet sonst aus.', zh: '可以，否则圩田会干掉。', en: 'Yes, otherwise the polder dries out.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pumpe', regen: 0, pumpen: 0, reset: true },
      text: {
        de: 'Finde heraus: Wie viele Pumpen brauchst du bei **10 mm** Regen am Tag, und wie viele bei **20 mm**? Der Wasserstand soll nicht steigen.',
        zh: '找出答案：每天下 **10 mm** 雨需要几台水泵？**20 mm** 呢？水位不能上升。',
        en: 'Find out: how many pumps do you need at **10 mm** of rain a day, and how many at **20 mm**? The water level must not rise.'
      },
      goal: s => s.seen.includes('p:10:1') && s.seen.includes('p:20:2'),
      done: {
        de: 'Eine Pumpe schafft 12 mm am Tag. Bei 10 mm Regen und 2 mm Sickerwasser reicht das genau. Bei 20 mm braucht man beide. Selbst ohne Regen steigt das Wasser ohne Pumpen in zehn Tagen um 20 mm. Ein Polder muss also **immer** gepumpt werden.',
        zh: '一台水泵每天能抽 12 mm。10 mm 雨加 2 mm 渗水，正好够。20 mm 就需要两台。即使不下雨，不抽水的话十天也会上升 20 mm。所以圩田必须**永远**抽水。',
        en: 'One pump manages 12 mm a day. With 10 mm of rain and 2 mm of seepage that is just enough. At 20 mm both are needed. Even without rain the water rises by 20 mm in ten days if there are no pumps. So a polder must **always** be pumped.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'senkung', jahre: 0, hide: true, locked: ['jahre'] },
      text: {
        de: 'Viele Gebiete waren früher gar kein Meer, sondern nasses Moor, etwas **höher** als das Meer. Bauern haben sie entwässert. Was geschah mit dem Torfboden?',
        zh: '许多地方原来并不是海，而是潮湿的沼泽，比海面稍**高**。农民把水排走了。泥炭土后来怎么样了？',
        en: 'Many areas used not to be sea at all but wet bog, slightly **higher** than the sea. Farmers drained them. What happened to the peat soil?'
      },
      options: [
        { de: 'Er blieb gleich hoch.', zh: '高度不变。', en: 'It stayed at the same height.' },
        { de: 'Er wuchs.', zh: '长高了。', en: 'It grew.' },
        { de: 'Er sank immer tiefer.', zh: '越沉越低。', en: 'It sank lower and lower.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'senkung', jahre: 0, reset: true },
      text: {
        de: 'Lass **400 Jahre** vergehen. Vergleiche den Boden mit dem roten Pfahl, der tief im festen Sand steckt.',
        zh: '让时间过去 **400 年**。把地面和红色的桩比较，桩深深打在坚硬的沙层里。',
        en: 'Let **400 years** pass. Compare the ground with the red post that is stuck deep in firm sand.'
      },
      goal: s => s.seen.includes('t:400'),
      done: {
        de: 'Aus +0,5 m werden −3,5 m. Nasser Torf hält Jahrtausende. Kommt Luft daran, zersetzen ihn Bakterien, er schrumpft und verschwindet als [[co2]]. Je tiefer der Boden sinkt, desto mehr muss man pumpen, und desto weiter sinkt er. Ein Teufelskreis!',
        zh: '从 +0.5 m 变成 −3.5 m。湿的泥炭能保存几千年；一接触空气，细菌就会分解它，它收缩，变成[[co2]]跑掉。地面沉得越低，就要抽得越多；抽得越多，又沉得越低。真是恶性循环！',
        en: '+0.5 m turns into −3.5 m. Wet peat lasts for millennia. Once air gets to it, bacteria decompose it, it shrinks and disappears as [[co2]]. The lower the ground sinks, the more you have to pump, and the further it sinks. A vicious circle!'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bau', schritt: 4, locked: ['schritt'] },
      text: {
        de: 'Heute steht das Meer langsam höher, und das Land sinkt weiter. Die Niederlande verstärken darum ihre Deiche, geben Flüssen aber an manchen Stellen auch wieder Platz zurück. In einigen Mooren lässt man das Wasser absichtlich wieder steigen, damit der Torf erhalten bleibt.\n\nAuch in Deutschland gibt es solches Land: Bei Neuendorf in Schleswig-Holstein liegt eine Wiese 3,54 m unter dem Meeresspiegel.',
        zh: '如今海面慢慢升高，陆地还在下沉。所以荷兰加固堤坝，也在一些地方把空间还给河流。在某些沼泽，人们有意让水位重新升高，好保住泥炭。\n\n德国也有这样的土地：在石勒苏益格-荷尔斯泰因州的诺因多夫附近，有一片草地比海平面低 3.54 m。',
        en: 'Today the sea is slowly getting higher, and the land keeps sinking. So the Netherlands are strengthening their dykes, but in some places they also give space back to the rivers. In some bogs the water is deliberately allowed to rise again so that the peat is preserved.\n\nThere is such land in Germany too: near Neuendorf in Schleswig-Holstein a meadow lies 3.54 m below sea level.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In welcher Reihenfolge entsteht ein Polder?', zh: '建圩田的正确顺序是什么？', en: 'In which order is a polder made?' },
          options: [
            { de: 'Deich, Pumpen, Felder', zh: '筑堤、抽水、开田', en: 'dyke, pumping, fields' },
            { de: 'Pumpen, Felder, Deich', zh: '抽水、开田、筑堤', en: 'pumping, fields, dyke' },
            { de: 'Felder, Deich, Pumpen', zh: '开田、筑堤、抽水', en: 'fields, dyke, pumping' }
          ],
          answer: 0,
          explain: { de: 'Ohne Deich liefe das Wasser sofort zurück.', zh: '没有堤坝，海水会马上流回来。', en: 'Without a dyke the water would run straight back.' }
        },
        {
          q: {
            de: 'Es fallen 5 mm Regen am Tag, 2 mm sickern ein. Wie viel müssen die Pumpen mindestens schaffen?',
            zh: '每天下雨 5 mm，渗水 2 mm。水泵每天至少要抽多少？',
            en: 'It rains 5 mm a day and 2 mm seep in. How much must the pumps manage at least?'
          },
          options: [
            { de: '3 mm am Tag', zh: '每天 3 mm', en: '3 mm a day' },
            { de: '5 mm am Tag', zh: '每天 5 mm', en: '5 mm a day' },
            { de: '7 mm am Tag', zh: '每天 7 mm', en: '7 mm a day' }
          ],
          answer: 2,
          explain: { de: 'Beides kommt herein: 5 + 2 = 7.', zh: '两样都会进来：5 + 2 = 7。', en: 'Both come in: 5 + 2 = 7.' }
        },
        {
          q: { de: 'Wie kann man das Sinken von Torfboden bremsen?', zh: '怎样减慢泥炭土的下沉？', en: 'How can the sinking of peat soil be slowed down?' },
          options: [
            { de: 'tiefer entwässern', zh: '排水排得更深', en: 'drain it more deeply' },
            { de: 'den Boden wieder nasser halten', zh: '让土壤重新保持湿润', en: 'keep the soil wetter again' },
            { de: 'den Deich erhöhen', zh: '加高堤坝', en: 'raise the dyke' }
          ],
          answer: 1,
          explain: {
            de: 'Im Wasser kommt keine Luft an den Torf, er zersetzt sich kaum.',
            zh: '泡在水里的泥炭接触不到空气，几乎不会分解。',
            en: 'Under water no air gets to the peat, and it hardly decomposes.'
          }
        }
      ]
    }
  ]
});
