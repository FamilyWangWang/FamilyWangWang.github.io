/* Y-C06 · Gleichgewicht / 平衡 / Balance */
Lab.lesson({
  id: 'Y-C06',
  requires: [{ src: 'sims/gleichgewicht3d.js', module: true }],
  sim: () => Sims.gleichgewicht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'drei', bew: 'nein', hide: true, reset: true, locked: ['bew'] },
      text: {
        de: 'In deinem Innenohr, dicht neben dem Hörorgan, sitzt noch ein Sinn: das **Gleichgewichtsorgan**. Es ist kaum größer als eine Erbse.\n\nEs hat drei [[bogengang|Bogengänge]], die mit Flüssigkeit gefüllt sind. Sie stehen senkrecht zueinander, wie drei Kanten an einer Zimmerecke.',
        zh: '在你的内耳里，紧挨着听觉器官，还有另一种感官：**平衡器官**。它只有豌豆那么大。\n\n它有三个充满液体的[[bogengang]]。它们互相垂直，就像房间墙角的三条边。',
        en: 'In your inner ear, right next to the hearing organ, there is another sense: the **organ of balance**. It is hardly bigger than a pea.\n\nIt has three [[bogengang]]s filled with fluid. They stand at right angles to each other, like three edges in the corner of a room.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'drei', bew: 'nein', reset: true },
      text: {
        de: 'Probiere alle drei Kopfbewegungen aus, auch mit deinem eigenen Kopf. Welche Bogengänge melden sie?',
        zh: '试试三种头部动作，也用自己的头试一试。是哪些半规管在报告？',
        en: 'Try out all three head movements, with your own head too. Which canals report them?'
      },
      goal: s => ['nein', 'ja', 'schulter'].every(x => s.seen.includes('d:' + x)),
      done: {
        de: 'Der waagerechte Bogengang meldet das Kopfschütteln. Die beiden senkrechten stehen schräg im Kopf und melden gemeinsam Nicken und Neigen. Drei Richtungen reichen für jede denkbare Drehung.',
        zh: '水平半规管报告摇头。两个竖直的半规管在头里斜着放，一起报告点头和歪头。三个方向就足以表示任何转动。',
        en: 'The horizontal canal reports shaking the head. The two vertical ones stand diagonally in the head and together report nodding and tilting. Three directions are enough for any turn you can think of.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dreh', t: 30, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Du sitzt mit geschlossenen Augen auf einem Drehstuhl. Er dreht sich seit 25 Sekunden **gleichmäßig** nach links. Was meldet dir dein Gleichgewichtsorgan jetzt?',
        zh: '你闭着眼睛坐在转椅上。椅子已经**匀速**向左转了 25 秒。现在平衡器官告诉你什么？',
        en: 'You sit on a swivel chair with your eyes closed. It has been turning **evenly** to the left for 25 seconds. What does your organ of balance tell you now?'
      },
      options: [
        { de: 'eine gleich starke Drehung nach links wie am Anfang', zh: '和开始时一样强的向左转动', en: 'a turn to the left as strong as at the beginning' },
        { de: 'fast keine Drehung mehr', zh: '几乎不再转动', en: 'hardly any turning any more' },
        { de: 'eine Drehung nach rechts', zh: '向右转动', en: 'a turn to the right' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'dreh', t: 0, reset: true },
      text: {
        de: 'Hier siehst du den waagerechten Bogengang von schräg oben. Der Stuhl startet bei 5 s. Gehe zuerst auf etwa 8 s, dann auf 30 s. Achte auf die orange Klappe.',
        zh: '这是从斜上方看到的水平半规管。椅子在第 5 s 开始转。先调到约 8 s，再到 30 s。注意橙色的小瓣。',
        en: 'Here you see the horizontal canal from diagonally above. The chair starts at 5 s. First go to about 8 s, then to 30 s. Watch the orange flap.'
      },
      goal: s => s.seen.includes('t:8') && s.seen.includes('t:30'),
      done: {
        de: 'Beim Anfahren bleibt die Flüssigkeit wegen ihrer Trägheit zurück und drückt gegen die Klappe. Nach einer Weile dreht sie sich mit, und die Klappe stellt sich wieder auf. Das Organ meldet also nur **Änderungen** der Drehung.',
        zh: '起动时，液体因惯性落在后面，压弯了小瓣。过一会儿液体也跟着转，小瓣又立起来。所以这个器官只报告转动的**变化**。',
        en: 'At the start the fluid lags behind because of its inertia and pushes against the flap. After a while it turns along, and the flap stands up again. So the organ reports only **changes** in turning.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dreh', t: 37, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Nach 30 Sekunden Linksdrehung stoppt der Stuhl plötzlich. Deine Augen sind weiter geschlossen. Was spürst du gleich danach?',
        zh: '向左转了 30 秒后，椅子突然停住。你仍然闭着眼睛。刚停下时你有什么感觉？',
        en: 'After 30 seconds of turning left the chair stops suddenly. Your eyes are still closed. What do you feel right afterwards?'
      },
      options: [
        { de: 'Du spürst, dass du stillsitzt.', zh: '感觉自己坐着不动。', en: 'You feel that you are sitting still.' },
        { de: 'Du spürst weiter eine Drehung nach links.', zh: '感觉还在向左转。', en: 'You still feel a turn to the left.' },
        { de: 'Du spürst eine Drehung nach rechts.', zh: '感觉在向右转。', en: 'You feel a turn to the right.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'dreh', t: 30, reset: true },
      text: { de: 'Schiebe die Zeit über den Stopp bei 35 s hinaus bis 60 s.', zh: '把时间推过第 35 s 的停止点，一直到 60 s。', en: 'Move the time past the stop at 35 s up to 60 s.' },
      goal: s => s.seen.includes('t:37') && s.seen.includes('t:60'),
      done: {
        de: 'Jetzt steht der Bogengang, aber die Flüssigkeit strömt noch weiter. Sie drückt die Klappe zur anderen Seite: Drehschwindel! Nach etwa 20 Sekunden ist er vorbei.',
        zh: '现在半规管停了，液体却还在流，把小瓣推向另一边：这就是头晕！大约 20 秒后就过去了。',
        en: 'Now the canal stands still, but the fluid keeps flowing. It pushes the flap to the other side: dizziness! After about 20 seconds it is over.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lage', w: 0, reset: true },
      text: {
        de: 'Und woher weißt du im Stillstand, wo unten ist? Das melden winzige Kalksteinchen auf einer Gallerte. Neige den Kopf auf 30° und auf 60°.',
        zh: '静止不动时，你怎么知道哪边是下？这由胶质上的微小石灰石来报告。把头倾斜到 30° 和 60°。',
        en: 'And when you are still, how do you know which way is down? Tiny chalk stones on a jelly report that. Tilt the head to 30° and to 60°.'
      },
      goal: s => (s.seen.includes('l:30') || s.seen.includes('l:-30')) && (s.seen.includes('l:60') || s.seen.includes('l:-60')),
      done: {
        de: 'Die Steinchen rutschen und biegen die Härchen der Sinneszellen. Bei 30° zieht schon die Hälfte ihres Gewichts zur Seite, bei 60° sind es 87 %.',
        zh: '小石子滑动，把感觉细胞的纤毛压弯。30° 时，已有一半的重量向旁边拉，60° 时是 87 %。',
        en: 'The stones slide and bend the hairs of the sense cells. At 30° half of their weight already pulls sideways, at 60° it is 87 %.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum gibt es drei Bogengänge und nicht nur einen?', zh: '为什么有三个半规管，而不是一个？', en: 'Why are there three canals and not just one?' },
          options: [
            { de: 'Zwei sind Ersatz, falls einer ausfällt.', zh: '两个是备用的。', en: 'Two are spares in case one fails.' },
            { de: 'Einer allein könnte Drehungen um andere Achsen nicht melden.', zh: '只有一个就无法报告绕其他轴的转动。', en: 'One alone could not report turns about other axes.' },
            { de: 'Jeder ist für ein anderes Alter da.', zh: '每个用于不同的年龄。', en: 'Each is for a different age.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Raum hat drei Richtungen, also braucht es drei Messgeräte.',
            zh: '空间有三个方向，所以需要三个测量仪。',
            en: 'Space has three directions, so three measuring devices are needed.'
          }
        },
        {
          q: {
            de: 'Im Flugzeug fliegst du nachts mit gleichbleibend 900 km/h geradeaus. Warum spürst du nichts davon?',
            zh: '夜里坐飞机，以 900 km/h 匀速直线飞行。为什么你感觉不到？',
            en: 'At night you fly straight ahead in a plane at a steady 900 km/h. Why do you feel nothing of it?'
          },
          options: [
            {
              de: 'Das Organ meldet nur Änderungen der Bewegung und die Lage zur Schwerkraft.',
              zh: '这个器官只报告运动的变化和相对重力的位置。',
              en: 'The organ reports only changes in motion and the position relative to gravity.'
            },
            { de: 'In der Höhe gibt es keine Schwerkraft.', zh: '高空没有重力。', en: 'There is no gravity at that height.' },
            { de: 'Der Lärm betäubt das Organ.', zh: '噪声把器官麻痹了。', en: 'The noise numbs the organ.' }
          ],
          answer: 0,
          explain: {
            de: 'Beim Start und beim Bremsen spürst du dagegen sehr wohl etwas.',
            zh: '而起飞和刹车时，你是能感觉到的。',
            en: 'During take-off and braking, however, you certainly feel something.'
          }
        },
        {
          q: {
            de: 'Du hast dich gedreht und bleibst stehen. Was hilft am besten gegen den Schwindel?',
            zh: '你转了几圈后停下来。怎样最能减轻头晕？',
            en: 'You have been spinning and stop. What helps best against the dizziness?'
          },
          options: [
            { de: 'die Augen schließen', zh: '闭上眼睛', en: 'closing your eyes' },
            { de: 'den Kopf schütteln', zh: '摇头', en: 'shaking your head' },
            { de: 'einen festen Punkt ansehen und den Kopf ruhig halten', zh: '盯住一个固定的点，头保持不动', en: 'looking at a fixed point and keeping your head still' }
          ],
          answer: 2,
          explain: {
            de: 'Dann melden die Augen: Nichts bewegt sich. Das Gehirn vertraut ihnen und beruhigt sich schneller.',
            zh: '这时眼睛报告：什么都没动。大脑相信眼睛，就会更快平静下来。',
            en: 'Then the eyes report: nothing is moving. The brain trusts them and calms down faster.'
          }
        }
      ]
    }
  ]
});
