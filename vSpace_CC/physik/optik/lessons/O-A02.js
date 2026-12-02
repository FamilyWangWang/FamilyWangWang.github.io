/* O-A02 · Licht und Schatten / 光与影 / Light and shadow */
Lab.lesson({
  id: 'O-A02',
  requires: ['sims/shadow.js', { src: 'sims/shadow3d.js', module: true }],
  sim: () => Sims.shadow3d({ mode: 'shadow', lamps: 1, d: 60 }),
  steps: [
    {
      type: 'explain',
      sim: { lamps: 1, d: 60, on: true, records: [], locked: ['lamps', 'd', 'on', 'record'] },
      text: {
        de: 'Eine kleine Lampe beleuchtet einen weißen Schirm. Dazwischen steht ein roter Ball auf einem Stab.\n\nDer Ball lässt kein Licht durch. Weil sich Licht **geradlinig** ausbreitet, kommt hinter dem Ball kein Licht an: Dort ist der [[schattenraum]]. Wo der Schattenraum auf den Schirm trifft, siehst du den [[schatten]] des Balls – ein dunkler Kreis (und darunter der Schatten des Stabs).',
        zh: '一盏小灯照着白色光屏，中间立着一根杆，杆上是一个红球。\n\n球不透光。因为光**沿直线**传播，球后面就照不到光：那里是[[schattenraum]]。阴影区落在光屏上，你就看到了球的[[schatten]]——一个黑色的圆（下面还有杆的影子）。',
        en: 'A small lamp lights up a white screen. In between, a red ball stands on a rod.\n\nThe ball does not let light through. Because light travels in **straight lines**, no light arrives behind the ball: that is the [[schattenraum]]. Where the shadow region meets the screen you see the [[schatten]] of the ball – a dark circle (with the shadow of the rod below it).'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['lamps', 'd', 'on', 'record'] },
      text: {
        de: 'Was passiert mit dem Schatten auf dem Schirm, wenn du den Ball **näher an die Lampe** schiebst?',
        zh: '如果把球**移近灯**，光屏上的影子会怎样？',
        en: 'What happens to the shadow on the screen if you move the ball **closer to the lamp**?'
      },
      options: [
        { de: 'Er wird größer.', zh: '变大。', en: 'It gets bigger.' },
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Er bleibt gleich groß.', zh: '大小不变。', en: 'It stays the same size.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['lamps', 'on', 'record'] },
      text: {
        de: 'Schiebe den Ball bis auf **30 cm oder näher** an die Lampe (im 3D-Bild ziehen oder Schieberegler). Schau auf den Schirm.',
        zh: '把球移到离灯 **30 cm 或更近**的地方（在 3D 画面里拖动或用滑块）。看看光屏。',
        en: 'Move the ball to **30 cm or closer** to the lamp (drag it in the 3D view or use the slider). Look at the screen.'
      },
      goal: s => s.d <= 30,
      done: {
        de: 'Der Schatten wird **größer**, je näher der Ball an der Lampe ist. In der Ansicht von oben siehst du, warum: Die beiden [[randstrahl]]en, die den Ball gerade noch streifen, laufen dann steiler auseinander.',
        zh: '球离灯越近，影子就越**大**。看俯视图就明白了：刚好擦过球边缘的两条[[randstrahl]]，这时张开得更厉害。',
        en: 'The **closer** the ball is to the lamp, the **bigger** the shadow. The view from above shows why: the two [[randstrahl]]s that just graze the ball then spread apart more steeply.'
      }
    },
    {
      type: 'task',
      sim: { records: [], locked: ['lamps', 'on'] },
      text: {
        de: 'Miss nach: Stelle **mindestens 4 verschiedene** Abstände ein und trage jeweils die Schattengröße mit „Messwert eintragen“ in die Tabelle ein. Nimm auch **30 cm** und **60 cm** dazu.',
        zh: '测一测：设置**至少 4 个不同的**距离，每次点“记录这组数据”把影子的大小写进表格。其中要有 **30 cm** 和 **60 cm**。',
        en: 'Measure it: set **at least 4 different** distances and enter the shadow size each time with "Record reading". Include **30 cm** and **60 cm**.'
      },
      goal: s => s.records.length >= 4 && s.records.some(r => r.d === 30) && s.records.some(r => r.d === 60),
      done: {
        de: 'Vergleiche 60 cm und 30 cm: Bei **halbem Abstand** ist der Schatten **doppelt so groß** (16 cm → 32 cm). Der Ball ist nur 8 cm groß – sein Schatten kann viel größer sein als er selbst.',
        zh: '比较 60 cm 和 30 cm：距离**减半**，影子就**变成两倍大**（16 cm → 32 cm）。球本身只有 8 cm，它的影子却可以比它大得多。',
        en: 'Compare 60 cm and 30 cm: at **half the distance** the shadow is **twice as big** (16 cm → 32 cm). The ball is only 8 cm across – its shadow can be much larger than the ball itself.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['lamps', 'on', 'record'] },
      text: {
        de: 'Kannst du den Schatten genau **24 cm** groß machen? Überlege zuerst: Bei 60 cm ist er 16 cm, bei 30 cm ist er 32 cm …',
        zh: '你能让影子正好是 **24 cm** 吗？先想一想：60 cm 时是 16 cm，30 cm 时是 32 cm……',
        en: 'Can you make the shadow exactly **24 cm**? Think first: at 60 cm it is 16 cm, at 30 cm it is 32 cm …'
      },
      goal: s => Math.abs(s.res.B - 24) < 0.05,
      done: {
        de: 'Bei **40 cm** ist der Schatten 24 cm groß. Der Schirm ist 120 cm von der Lampe entfernt – dreimal so weit wie der Ball. Darum ist der Schatten dreimal so groß wie der Ball (3 × 8 cm).',
        zh: '**40 cm** 时影子是 24 cm。光屏离灯 120 cm，是球到灯距离的三倍，所以影子是球的三倍大（3 × 8 cm）。',
        en: 'At **40 cm** the shadow is 24 cm. The screen is 120 cm from the lamp – three times as far as the ball. So the shadow is three times as big as the ball (3 × 8 cm).'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Hinter einem lichtundurchlässigen Körper entsteht ein **Schattenraum**, weil Licht sich geradlinig ausbreitet.</li><li>Auf einem Schirm sieht man das **Schattenbild**. Es hat die Umrissform des Körpers.</li><li>Je **näher** der Körper an der Lampe ist, desto **größer** ist der Schatten.</li><li>Die Grenzen des Schattens findest du mit den **Randstrahlen**: gerade Linien von der Lampe, die den Körper gerade noch berühren.</li></ul>\n\nÜbrigens: Dass dein Schatten am Abend so lang ist, hat einen anderen Grund. Die Sonne steht tief, das Licht fällt sehr schräg auf den Boden, und der Schatten wird lang gezogen.',
        zh: '**小结**\n\n<ul><li>光沿直线传播，所以不透光的物体后面会形成**阴影区**。</li><li>在光屏上看到的是**影子**，它的形状就是物体的轮廓。</li><li>物体离灯越**近**，影子就越**大**。</li><li>影子的边界可以用**边缘光线**找到：从灯出发、刚好擦过物体边缘的直线。</li></ul>\n\n顺便说一句：傍晚你的影子很长，是另一个原因：太阳很低，光非常斜地照到地面上，影子就被拉长了。',
        en: '**Summary**\n\n<ul><li>Behind an opaque object a **shadow region** forms, because light travels in straight lines.</li><li>On a screen you see the **shadow**. It has the outline shape of the object.</li><li>The **closer** the object is to the lamp, the **bigger** the shadow.</li><li>You find the edges of the shadow with **edge rays**: straight lines from the lamp that just touch the object.</li></ul>\n\nBy the way: your shadow is long in the evening for a different reason. The Sun is low, its light hits the ground at a very shallow angle, and the shadow is stretched out.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum entsteht hinter einem Ball ein Schatten?', zh: '为什么球后面会有影子？', en: 'Why is there a shadow behind a ball?' },
          options: [{ de: 'Licht breitet sich geradlinig aus und kommt nicht um den Ball herum.', zh: '光沿直线传播，绕不过球。', en: 'Light travels in straight lines and cannot get around the ball.' }, { de: 'Der Ball saugt das Licht hinter sich auf.', zh: '球把后面的光吸走了。', en: 'The ball sucks up the light behind it.' }, { de: 'Der Ball sendet Dunkelheit aus.', zh: '球会发出“黑暗”。', en: 'The ball sends out darkness.' }],
          answer: 0,
          explain: { de: 'Licht geht geradlinig. Der Ball hält das Licht auf, das auf ihn trifft, und um ihn herum biegt es nicht. Hinter ihm bleibt deshalb ein Bereich ohne Licht.', zh: '光沿直线传播。球挡住了照到它上面的光，光也不会绕过它拐弯。所以球后面留下一个没有光的区域。', en: 'Light travels in straight lines. The ball stops the light that hits it, and the light does not bend round it. So behind it there is a region without light.' }
        },
        {
          q: { de: 'Beim Schattenspiel soll die Figur an der Wand riesig werden. Was machst du?', zh: '玩手影游戏时，想让墙上的影子变得很大。该怎么做？', en: 'In a shadow play the figure on the wall should become huge. What do you do?' },
          options: [{ de: 'Die Hand nah an die Lampe halten', zh: '把手靠近灯', en: 'Hold your hand close to the lamp' }, { de: 'Die Hand nah an die Wand halten', zh: '把手靠近墙', en: 'Hold your hand close to the wall' }, { de: 'Eine dunklere Lampe nehmen', zh: '换一盏暗一点的灯', en: 'Use a dimmer lamp' }],
          answer: 0,
          explain: { de: 'Je näher die Hand an der Lampe ist, desto stärker laufen die Randstrahlen hinter ihr auseinander – der Schatten an der Wand wird groß. Nah an der Wand ist er etwa so groß wie die Hand. Eine dunklere Lampe ändert die Größe nicht.', zh: '手离灯越近，经过手边缘的光线在手后面散开得越厉害——墙上的影子就越大。手贴近墙时，影子差不多和手一样大。换一盏暗一些的灯不会改变影子的大小。', en: 'The closer the hand is to the lamp, the more the edge rays spread out behind it – the shadow on the wall becomes large. Close to the wall it is about as big as the hand. A dimmer lamp does not change the size.' }
        },
        {
          q: { de: 'Ein 8 cm großer Ball steht in der Mitte zwischen Lampe und Schirm. Wie groß ist sein Schatten?', zh: '一个 8 cm 的球正好放在灯和光屏的中间。它的影子有多大？', en: 'An 8 cm ball stands exactly halfway between lamp and screen. How big is its shadow?' },
          options: [{ de: '16 cm', zh: '16 cm', en: '16 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }],
          answer: 0,
          explain: { de: 'Der Schirm ist doppelt so weit von der Lampe entfernt wie der Ball.', zh: '光屏到灯的距离是球到灯的两倍。', en: 'The screen is twice as far from the lamp as the ball.' }
        }
      ]
    }
  ]
});
