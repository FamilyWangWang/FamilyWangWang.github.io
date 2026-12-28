/* D-B12 · Lawinen: wenn der Schnee abreißt / 雪崩：当积雪断裂 / Avalanches: when the snow breaks away */
Lab.lesson({
  id: 'D-B12',
  requires: [{ src: 'sims/lawine3d.js', module: true }],
  sim: () => Sims.lawine3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'decke', winkel: 25, schwach: false, reset: true, locked: ['winkel', 'schwach'] },
      text: {
        de: 'Schnee fällt den ganzen Winter, Schicht auf Schicht. Vorne siehst du die Schichten im Schnitt: unten alter Schnee, oben neuer.\n\nMeist kleben die Schichten gut aneinander. Doch manchmal bildet sich dazwischen eine lockere Lage aus großen Eiskristallen, die **schwache Schicht**.',
        zh: '整个冬天都在下雪，一层盖着一层。前面能看到剖面：下面是旧雪，上面是新雪。\n\n雪层之间通常粘得很牢。可是有时中间会形成一层由大冰晶组成的松散雪，叫**脆弱层**。',
        en: 'Snow falls all winter, layer upon layer. At the front you see the layers in section: old snow at the bottom, new snow on top.\n\nUsually the layers stick together well. But sometimes a loose layer of large ice crystals forms in between, the **weak layer**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'decke', winkel: 20, schwach: true, reset: true, locked: ['schwach'] },
      text: {
        de: 'Die schwache Schicht ist da. Mach den Hang Schritt für Schritt steiler, bis **50°**. Wo bricht ein Schneebrett ab?',
        zh: '脆弱层已经有了。把山坡一步步变陡，直到 **50°**。在哪些坡度雪板会断裂？',
        en: 'The weak layer is there. Make the slope steeper step by step, up to **50°**. Where does a slab break off?'
      },
      goal: s => [25, 30, 35, 40, 45, 50].every(a => s.seen.includes(`d:${a}:1`)),
      done: {
        de: 'Zwischen 30° und 45° löst sich ein ganzes **Schneebrett**. Unter 30° ist der Hang zu flach. Bei 50° sammelt sich gar nicht erst viel Schnee an: Er rutscht ständig in kleinen Mengen ab.',
        zh: '在 30° 到 45° 之间，会滑下一整块**雪板**。小于 30° 时坡太平缓。50° 时根本积不了多少雪：雪不断地一小股一小股滑下来。',
        en: 'Between 30° and 45° a whole **slab** comes loose. Below 30° the slope is too gentle. At 50° not much snow collects in the first place: it keeps sliding off in small amounts.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schutz', mittel: 'n', hide: true, locked: ['mittel'] },
      text: {
        de: 'Über einem Dorf liegt ein Lawinenhang. Man will einen Schutzwald pflanzen. Wo hilft er am besten?',
        zh: '村庄上方有一面雪崩坡。人们想种一片防护林。种在哪里最有用？',
        en: 'Above a village there is an avalanche slope. People want to plant a protective forest. Where does it help most?'
      },
      options: [
        { de: 'ganz unten, direkt vor dem Dorf', zh: '最下面，紧挨着村庄', en: 'right at the bottom, just in front of the village' },
        { de: 'auf der anderen Talseite', zh: '山谷的另一侧', en: 'on the other side of the valley' },
        { de: 'oben, wo die Lawine losbricht', zh: '上面，雪崩开始的地方', en: 'at the top, where the avalanche breaks loose' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'schutz', mittel: 'n', reset: true },
      text: { de: 'Teste alle fünf Möglichkeiten. Welche retten das Dorf?', zh: '把五种办法都试一遍。哪些能救村庄？', en: 'Test all five options. Which ones save the village?' },
      goal: s => ['n', 'wo', 'wu', 'z', 'd'].every(m => s.seen.includes('s:' + m)),
      done: {
        de: 'Wald oben und Schneezäune **verhindern** die Lawine: Der Schnee bleibt liegen. Der Damm **lenkt** sie ab. Der Wald unten hilft hier nicht: Eine große Lawine rast mit über 100 km/h heran und knickt Bäume wie Streichhölzer.',
        zh: '上方的森林和防雪栅栏能**阻止**雪崩：雪留在原地。导流堤能把雪崩**引开**。下方的森林在这里没有用：大雪崩以每小时 100 多公里的速度冲来，折断树木就像折火柴。',
        en: 'Forest at the top and snow fences **prevent** the avalanche: the snow stays put. The dam **steers** it away. The forest at the bottom does not help here: a large avalanche races in at more than 100 km/h and snaps trees like matchsticks.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'decke', winkel: 35, schwach: true, hide: true, locked: ['winkel', 'schwach'] },
      text: {
        de: '35° steil, schwache Schicht, viel Neuschnee. Wer löst die meisten Lawinen aus, in denen Wintersportler verschüttet werden?',
        zh: '坡度 35°，有脆弱层，新雪很厚。冬季运动者被埋的雪崩，大多是谁引发的？',
        en: '35° steep, a weak layer, a lot of new snow. Who triggers most of the avalanches in which winter sports people are buried?'
      },
      options: [
        { de: 'laute Rufe', zh: '大声喊叫', en: 'loud shouts' },
        { de: 'sie selbst oder jemand aus der Gruppe', zh: '他们自己或同伴', en: 'they themselves or somebody in their group' },
        { de: 'Tiere', zh: '动物', en: 'animals' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'decke', winkel: 35, schwach: true, reset: true },
      text: {
        de: 'Bei 35° bricht das Schneebrett schon. Finde **zwei** Wege, wie eine Gruppe sicher bleibt: einmal einen **flacheren** Hang trotz schwacher Schicht, einmal 35° **ohne** schwache Schicht.',
        zh: '35° 时雪板会断裂。找出**两种**让队伍保持安全的情况：一种是有脆弱层但坡**更缓**，另一种是 35° 但**没有**脆弱层。',
        en: 'At 35° the slab already breaks. Find **two** ways for a group to stay safe: once a **gentler** slope despite the weak layer, once 35° **without** a weak layer.'
      },
      goal: s => (s.seen.includes('d:25:1') || s.seen.includes('d:20:1')) && s.seen.includes('d:35:0'),
      done: {
        de: 'Ob eine schwache Schicht im Schnee steckt, sieht man von außen nicht. Die Neigung aber kann man messen. Darum lautet die wichtigste Regel: Bei Gefahr unter 30° bleiben, und zwar auch unterhalb steiler Hänge. Das Gewicht eines Menschen reicht, um eine schwache Schicht zu brechen. Rufen reicht nicht.',
        zh: '雪里有没有脆弱层，从外面看不出来，但坡度可以测量。所以最重要的规则是：有危险时，只走 30° 以下的坡，也不要待在陡坡下方。一个人的体重就足以压断脆弱层，喊叫则不够。',
        en: 'Whether there is a weak layer in the snow cannot be seen from outside. But the angle can be measured. So the most important rule is: when there is danger, stay below 30°, and also keep away from the foot of steep slopes. The weight of one person is enough to break a weak layer. Shouting is not.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'schutz', mittel: 'z', locked: ['mittel'] },
      text: {
        de: 'In den Alpen gibt es jeden Tag im Winter einen **Lawinenbericht** mit fünf Gefahrenstufen. Schon Stufe 3, „erheblich“, ist für Tourengeher gefährlich.\n\nWer verschüttet wird, muss sehr schnell gefunden werden: In den ersten 10 bis 15 Minuten überleben die meisten, nach einer halben Stunde nur noch wenige. Darum tragen Tourengeher ein Suchgerät, eine Sonde und eine Schaufel.',
        zh: '在阿尔卑斯山，冬天每天都发布**雪崩通报**，危险分为五级。第 3 级“显著”对滑雪登山者已经很危险。\n\n被埋的人必须尽快找到：最初 10 到 15 分钟内，大多数人能活下来；半小时后就只剩少数。所以滑雪登山者都带着搜救仪、探杆和铲子。',
        en: 'In the Alps an **avalanche report** with five danger levels is published every day in winter. Even level 3, “considerable”, is dangerous for ski tourers.\n\nPeople who are buried must be found very quickly: in the first 10 to 15 minutes most survive, after half an hour only a few do. That is why ski tourers carry a transceiver, a probe and a shovel.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Auf welchem Hang ist ein Schneebrett am wahrscheinlichsten?', zh: '哪种山坡最可能出现雪板雪崩？', en: 'On which slope is a slab avalanche most likely?' },
          options: [{ de: '10°', zh: '10°', en: '10°' }, { de: '38°', zh: '38°', en: '38°' }, { de: '70°', zh: '70°', en: '70°' }],
          answer: 1,
          explain: {
            de: 'Zu flach rutscht nichts, zu steil bleibt kaum Schnee liegen.',
            zh: '太缓滑不动，太陡积不住雪。',
            en: 'Too gentle and nothing slides, too steep and hardly any snow stays.'
          }
        },
        {
          q: { de: 'Was macht ein Damm neben dem Dorf mit einer Lawine?', zh: '村边的导流堤对雪崩有什么作用？', en: 'What does a dam beside the village do to an avalanche?' },
          options: [
            { de: 'Er verhindert, dass sie losbricht.', zh: '阻止它发生。', en: 'It prevents it from breaking loose.' },
            { de: 'Er schmilzt den Schnee.', zh: '把雪融化。', en: 'It melts the snow.' },
            { de: 'Er lenkt sie in eine andere Richtung.', zh: '把它引向别的方向。', en: 'It steers it in another direction.' }
          ],
          answer: 2,
          explain: { de: 'Sie kommt trotzdem, trifft aber nicht die Häuser.', zh: '雪崩仍会发生，只是不会击中房子。', en: 'It still comes but does not hit the houses.' }
        },
        {
          q: {
            de: 'Ein Freund ist verschüttet, du bist unverletzt und hast ein Suchgerät. Was tust du?',
            zh: '朋友被埋，你没有受伤，手里有搜救仪。你该怎么做？',
            en: 'A friend is buried, you are unhurt and have a transceiver. What do you do?'
          },
          options: [
            { de: 'sofort suchen und graben, dabei Hilfe rufen', zh: '马上搜寻并挖掘，同时呼救', en: 'search and dig at once while calling for help' },
            { de: 'ins Tal fahren und Hilfe holen', zh: '滑到山谷里去找人帮忙', en: 'ski down to the valley and get help' },
            { de: 'warten, bis der Schnee taut', zh: '等雪融化', en: 'wait until the snow melts' }
          ],
          answer: 0,
          explain: {
            de: 'Die ersten Minuten entscheiden. Bis Retter eintreffen, ist es oft zu spät. In Europa hilft der Notruf 112.',
            zh: '最初几分钟决定生死，等救援人员赶到往往太晚。在欧洲可以拨打 112 求救。',
            en: 'The first minutes decide. By the time rescuers arrive it is often too late. In Europe the emergency number 112 helps.'
          }
        }
      ]
    }
  ]
});
