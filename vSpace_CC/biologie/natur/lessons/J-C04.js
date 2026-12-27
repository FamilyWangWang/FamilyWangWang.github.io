/* J-C04 · Zum Licht wachsen / 向光生长 / Growing towards light */
Lab.lesson({
  id: 'J-C04',
  requires: [{ src: 'sims/trieb3d.js', module: true }],
  sim: () => Sims.trieb3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { licht: 'oben', spitze: 'frei', lage: 'steht', std: 8, reset: true, locked: ['licht', 'spitze', 'lage', 'std'] },
      text: {
        de: 'Im Topf wächst ein Graskeimling, stark vergrößert. Seine dunkelgrüne **Spitze** ist etwas Besonderes, wie du gleich sehen wirst.\n\nDie orangen Punkte stehen für ein Wuchshormon, das [[auxin]]. Es entsteht in der Spitze, wandert nach unten und lässt Zellen länger werden.',
        zh: '花盆里长着一棵放大了很多倍的禾草幼苗。它深绿色的**尖端**很特别，你马上就会看到。\n\n橙色的小点表示一种生长激素，[[auxin]]。它在尖端产生，向下移动，让细胞伸长。',
        en: 'A grass seedling, strongly enlarged, is growing in the pot. Its dark green **tip** is something special, as you will soon see.\n\nThe orange dots stand for a growth hormone, [[auxin]]. It forms in the tip, moves downwards and makes cells grow longer.'
      }
    },
    {
      type: 'task',
      sim: { licht: 'links', spitze: 'frei', lage: 'steht', std: 0, reset: true, locked: ['licht', 'spitze', 'lage'] },
      text: {
        de: 'Das Licht kommt nun von links. Beobachte 24 Stunden lang. Auf welcher Seite sammeln sich die orangen Punkte?',
        zh: '现在光从左边来。观察 24 小时。橙色小点聚在哪一侧？',
        en: 'Now the light comes from the left. Watch for 24 hours. On which side do the orange dots gather?'
      },
      goal: s => s.seen.includes('v:links:frei:steht'),
      done: {
        de: 'Der Keimling biegt sich zum Licht. Das Auxin sammelt sich auf der **Schattenseite**. Dort strecken sich die Zellen stärker, und diese Seite schiebt den Trieb zum Licht hinüber.',
        zh: '幼苗弯向光。生长素聚集在**背光侧**。那里的细胞伸长得更多，把茎推向有光的一边。',
        en: 'The seedling bends towards the light. The auxin gathers on the **shaded side**. There the cells stretch more, and this side pushes the shoot over towards the light.'
      }
    },
    {
      type: 'predict',
      sim: { licht: 'links', spitze: 'hut', lage: 'steht', std: 0, hide: true, reset: true, locked: ['licht', 'spitze', 'lage', 'std'] },
      text: {
        de: 'Charles Darwin und sein Sohn Francis setzten um 1880 einem Keimling einen lichtdichten **Hut** auf die Spitze. Der Rest des Triebs bekam weiter Licht von links. Was geschah?',
        zh: '1880 年前后，查尔斯·达尔文和儿子弗朗西斯给幼苗的尖端戴上不透光的**小帽**。茎的其余部分仍然受到左边来的光。结果怎样？',
        en: 'Around 1880 Charles Darwin and his son Francis put a light-tight **cap** on the tip of a seedling. The rest of the shoot still got light from the left. What happened?'
      },
      options: [
        { de: 'Er bog sich wie vorher zum Licht.', zh: '像之前一样弯向光。', en: 'It bent towards the light as before.' },
        { de: 'Er wuchs weiter, aber gerade nach oben.', zh: '继续生长，但笔直向上。', en: 'It kept growing, but straight upwards.' },
        { de: 'Er bog sich vom Licht weg.', zh: '背着光弯曲。', en: 'It bent away from the light.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { licht: 'links', spitze: 'hut', lage: 'steht', std: 0, reset: true, locked: ['licht', 'lage'] },
      text: {
        de: 'Führe Darwins Versuche selbst durch: erst mit Hut, dann mit einer Manschette unterhalb der Spitze, dann mit abgeschnittener Spitze. Jeweils bis 24 h.',
        zh: '亲手做做达尔文的实验：先戴帽，再在尖端下方套上套管，最后切去尖端。每次都到 24 h。',
        en: 'Carry out Darwin’s experiments yourself: first with the cap, then with a sleeve below the tip, then with the tip cut off. Each up to 24 h.'
      },
      goal: s => ['hut', 'manschette', 'ab'].every(x => s.seen.includes('v:links:' + x + ':steht')),
      done: {
        de: 'Nur wenn die Spitze Licht sieht, biegt sich der Trieb. Gebogen wird er aber weiter unten. Es muss also eine **Botschaft** von der Spitze nach unten wandern. Fehlt die Spitze, wächst fast nichts mehr.',
        zh: '只有尖端见到光，茎才会弯曲。但弯曲的部位在下面。所以一定有一种**信号**从尖端传到下面。没有尖端，几乎就不长了。',
        en: 'The shoot bends only if the tip sees light. But the bending happens further down. So a **message** must travel from the tip downwards. Without the tip hardly anything grows any more.'
      }
    },
    {
      type: 'predict',
      sim: { licht: 'dunkel', spitze: 'frei', lage: 'liegt', std: 0, hide: true, reset: true, locked: ['licht', 'spitze', 'lage', 'std'] },
      text: {
        de: 'Ein Topf ist umgefallen und liegt in völliger **Dunkelheit**. Wie wächst der Keimling weiter?',
        zh: '一个花盆倒了，躺在完全的**黑暗**中。幼苗会怎样继续生长？',
        en: 'A pot has fallen over and lies in complete **darkness**. How does the seedling go on growing?'
      },
      options: [
        { de: 'Er biegt sich nach oben.', zh: '向上弯。', en: 'It bends upwards.' },
        {
          de: 'Er wächst waagerecht weiter, denn ohne Licht fehlt die Richtung.',
          zh: '继续水平生长，因为没有光就没有方向。',
          en: 'It goes on horizontally, because without light it has no direction.'
        },
        { de: 'Er hängt nach unten.', zh: '向下垂。', en: 'It hangs down.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { licht: 'dunkel', spitze: 'frei', lage: 'liegt', std: 0, reset: true, locked: ['licht', 'spitze', 'lage'] },
      text: { de: 'Prüfe es über 24 Stunden.', zh: '用 24 小时来检验。', en: 'Check it over 24 hours.' },
      goal: s => s.seen.includes('v:dunkel:frei:liegt'),
      done: {
        de: 'Er richtet sich auf, fast senkrecht. Pflanzen spüren auch die **Schwerkraft**. Das Auxin sammelt sich diesmal auf der unteren Seite. So findet ein Keim den Weg aus der Erde, lange bevor er Licht sieht.',
        zh: '它几乎直立起来了。植物也能感觉到**重力**。这次生长素聚集在下侧。种子的芽就这样在见到光之前找到出土的路。',
        en: 'It rises until it is almost vertical. Plants also sense **gravity**. This time the auxin gathers on the lower side. This is how a shoot finds its way out of the soil long before it sees light.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum biegt sich ein Trieb zum Licht?', zh: '茎为什么会弯向光？', en: 'Why does a shoot bend towards the light?' },
          options: [
            { de: 'Die Lichtseite schrumpft durch die Wärme.', zh: '向光侧受热收缩。', en: 'The lit side shrinks because of the heat.' },
            { de: 'Das Licht zieht die Blätter an.', zh: '光吸引叶子。', en: 'The light attracts the leaves.' },
            { de: 'Die Zellen auf der Schattenseite strecken sich stärker.', zh: '背光侧的细胞伸长得更多。', en: 'The cells on the shaded side stretch more.' }
          ],
          answer: 2,
          explain: { de: 'Wird eine Seite länger, krümmt sich der Trieb zur anderen.', zh: '一侧变长，茎就弯向另一侧。', en: 'If one side gets longer, the shoot curves towards the other.' }
        },
        {
          q: { de: 'Was zeigt der Versuch mit der Manschette?', zh: '套管实验说明了什么？', en: 'What does the experiment with the sleeve show?' },
          options: [
            {
              de: 'Unterhalb der Spitze wird kein Licht wahrgenommen, das für die Krümmung nötig ist.',
              zh: '弯曲所需要的光不是在尖端以下感受的。',
              en: 'The light needed for bending is not sensed below the tip.'
            },
            { de: 'Der Trieb braucht unten Wärme.', zh: '茎的下部需要温暖。', en: 'The shoot needs warmth at the bottom.' },
            { de: 'Auxin entsteht in der Manschette.', zh: '生长素在套管里产生。', en: 'Auxin forms in the sleeve.' }
          ],
          answer: 0,
          explain: { de: 'Trotz verdunkeltem Unterteil biegt er sich ganz normal.', zh: '下部虽然被遮住，它仍然正常弯曲。', en: 'Although the lower part is darkened, it bends quite normally.' }
        },
        {
          q: { de: 'Die Zimmerpflanze am Fenster wächst schief. Was hilft?', zh: '窗边的盆栽长歪了。怎么办？', en: 'The pot plant at the window grows lopsided. What helps?' },
          options: [
            { de: 'sie mehr gießen', zh: '多浇水', en: 'watering it more' },
            { de: 'den Topf alle paar Tage ein Stück drehen', zh: '每隔几天把花盆转一转', en: 'turning the pot a little every few days' },
            { de: 'die Spitze abschneiden', zh: '剪掉尖端', en: 'cutting off the tip' }
          ],
          answer: 1,
          explain: {
            de: 'Dann kommt das Licht mal von der einen, mal von der anderen Seite.',
            zh: '这样光有时来自这边，有时来自那边。',
            en: 'Then the light comes now from one side, now from the other.'
          }
        }
      ]
    }
  ]
});
