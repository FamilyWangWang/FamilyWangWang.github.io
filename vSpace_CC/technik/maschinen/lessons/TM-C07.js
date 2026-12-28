/* TM-C07 · Raketenstufen: Ballast abwerfen / 多级火箭：扔掉包袱 / Rocket stages: dropping dead weight */
Lab.lesson({
  id: 'TM-C07',
  requires: [{ src: 'sims/rakete3d.js', module: true }],
  sim: () => Sims.rakete3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 1, m: 4, flug: false, reset: true, locked: ['n', 'm', 'flug'] },
      text: {
        de: 'Unsere Rakete wiegt beim Start **100 Tonnen**. Fast alles davon ist Treibstoff. Sie stößt ihn nach hinten aus und wird dadurch schneller.\n\nUm in eine **Umlaufbahn** zu kommen, muss sie insgesamt um **9,4 km/s** beschleunigen: 7,8 km/s für die Bahn selbst und den Rest, um zu steigen und die Luft zu durchstoßen.',
        zh: '我们的火箭起飞时重 **100 吨**，几乎全是燃料。它把燃料往后喷，自己就越来越快。\n\n要进入**轨道**，速度总共得增加 **9.4 km/s**：其中 7.8 km/s 用于轨道本身，其余用来爬升和冲出大气。',
        en: 'Our rocket weighs **100 tonnes** at launch. Almost all of this is fuel. It expels it backwards and becomes faster as a result.\n\nTo get into an **orbit** it has to gain **9.4 km/s** in all: 7.8 km/s for the orbit itself and the rest for climbing and pushing through the air.'
      }
    },
    {
      type: 'task',
      sim: { n: 1, m: 4, flug: false, reset: true, locked: ['n'] },
      text: {
        de: 'Starte die Rakete aus **einem Stück** mit 4 t Nutzlast. Lass dann immer mehr weg, zuletzt fliegt sie mit **0 t**. Schafft sie es?',
        zh: '发射**一整级**的火箭，带 4 t 有效载荷。然后越减越少，最后 **0 t** 起飞。它能成功吗？',
        en: 'Launch the rocket made of **one piece** with 4 t of payload. Then leave out more and more, finally it flies with **0 t**. Does it make it?'
      },
      goal: s => s.seen.includes('n:1:4') && s.seen.includes('n:1:0'),
      done: {
        de: 'Nein! Selbst ohne jede Nutzlast erreicht sie nur 7,6 km/s. Das Problem ist sie selbst: Tanks und Triebwerke wiegen leer 10 t. Diese 10 t beschleunigt sie bis zum letzten Tropfen mit.',
        zh: '不能！就算完全没有有效载荷，也只能达到 7.6 km/s。问题在它自己身上：空的燃料箱和发动机重 10 t，直到烧完最后一滴，它都得带着这 10 t 一起加速。',
        en: 'No! Even without any payload it reaches only 7.6 km/s. The problem is the rocket itself: tanks and engines weigh 10 t empty. It accelerates these 10 t along with it to the last drop.'
      }
    },
    {
      type: 'predict',
      sim: { n: 2, m: 2, flug: false, hide: true, locked: ['n', 'm', 'flug'] },
      text: {
        de: 'Wir teilen die Rakete in **zwei Stufen**. Zusammen wiegt sie weiter 100 t und hat gleich viel Treibstoff. Ist die untere Stufe leer, wird sie **abgeworfen**. Mit 2 t Nutzlast schaffte eine Stufe 7,1 km/s. Und zwei?',
        zh: '我们把火箭分成**两级**。总重仍是 100 t，燃料一样多。下面一级烧空后就**扔掉**。带 2 t 载荷时，一级火箭达到 7.1 km/s。两级呢？',
        en: 'We divide the rocket into **two stages**. Together it still weighs 100 t and has the same amount of fuel. When the lower stage is empty, it is **dropped**. With 2 t of payload one stage managed 7.1 km/s. And two?'
      },
      options: [
        { de: 'weniger, denn sie braucht zwei Triebwerke', zh: '更慢，因为需要两台发动机', en: 'less, for it needs two engines' },
        { de: 'gleich viel, der Treibstoff ist ja gleich', zh: '一样，因为燃料一样多', en: 'the same, for the fuel is the same' },
        { de: 'deutlich mehr', zh: '快得多', en: 'clearly more' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { n: 1, m: 2, flug: false, reset: true, locked: ['m'] },
      text: {
        de: 'Starte mit 2 t Nutzlast erst **eine**, dann **zwei** Stufen.',
        zh: '带 2 t 有效载荷，先发射**一级**的，再发射**两级**的。',
        en: 'With 2 t of payload launch first **one** stage, then **two**.'
      },
      goal: s => s.seen.includes('n:1:2') && s.seen.includes('n:2:2'),
      done: {
        de: '9,8 km/s: Die Nutzlast erreicht die Umlaufbahn! Die untere Stufe wirft 8,6 t Leergewicht ab. Der ganze restliche Treibstoff beschleunigt danach nur noch die kleine obere Stufe und die Nutzlast.',
        zh: '9.8 km/s：有效载荷进入轨道！下面一级扔掉了 8.6 t 的空壳。之后剩下的燃料只需加速小小的上面级和有效载荷。',
        en: '9.8 km/s: the payload reaches the orbit! The lower stage drops 8.6 t of empty weight. All the remaining fuel then accelerates only the small upper stage and the payload.'
      }
    },
    {
      type: 'predict',
      sim: { n: 3, m: 2, flug: false, hide: true, locked: ['n', 'm', 'flug'] },
      text: {
        de: 'Die zweite Stufe hat 2,7 km/s mehr gebracht. Wir teilen dieselben 100 t nun in **drei** Stufen. Was bringt die dritte zusätzlich?',
        zh: '第二级带来了 2.7 km/s 的提高。现在把同样的 100 t 分成**三级**。第三级还能多带来多少？',
        en: 'The second stage brought 2.7 km/s more. We now divide the same 100 t into **three** stages. What does the third add?'
      },
      options: [
        { de: 'wieder 2,7 km/s', zh: '又是 2.7 km/s', en: '2.7 km/s again' },
        { de: 'weniger als 2,7 km/s', zh: '不到 2.7 km/s', en: 'less than 2.7 km/s' },
        { de: 'mehr als 2,7 km/s', zh: '超过 2.7 km/s', en: 'more than 2.7 km/s' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 3, m: 2, flug: false, reset: true },
      text: {
        de: 'Starte die Rakete mit **drei** Stufen und 2 t. Prüfe dann, ob sie auch **3 t** in die Umlaufbahn bringt, und ob **zwei** Stufen das schaffen.',
        zh: '发射带 2 t 的**三级**火箭。再试试它能不能把 **3 t** 送入轨道，**两级**的行不行。',
        en: 'Launch the rocket with **three** stages and 2 t. Then check whether it also brings **3 t** into orbit and whether **two** stages manage this.'
      },
      goal: s => ['n:3:2', 'n:3:3', 'n:2:3'].every(x => s.seen.includes(x)),
      done: {
        de: '10,6 km/s, also nur noch 0,8 mehr. Es lohnt sich trotzdem: Drei Stufen bringen 3 t hinauf, zwei scheitern daran knapp. Jede weitere Stufe brächte noch weniger, aber neue Triebwerke, Trennringe und neue Fehlerquellen. Darum haben Raketen meist zwei oder drei.',
        zh: '10.6 km/s，只多了 0.8。但仍然值得：三级能送上 3 t，两级就差一点。再多加一级，收获更少，却要多出发动机、分离环和故障的可能。所以火箭大多是两级或三级。',
        en: '10.6 km/s, so only 0.8 more. It is worth it all the same: three stages bring up 3 t, two just fail to. Every further stage would bring even less but new engines, separation rings and new sources of error. That is why rockets mostly have two or three.'
      }
    },
    {
      type: 'explain',
      sim: { n: 3, m: 2, flug: false },
      text: {
        de: 'Schau noch einmal auf die Zahlen: 100 t starten, 2 t kommen an. **98 Prozent** der Rakete dienen nur dazu, die letzten 2 Prozent schnell zu machen.\n\nDie Mondrakete Saturn V war 2900 t schwer und hatte drei Stufen. Zurück zur Erde kam eine Kapsel von 5 t. Heute landen manche unteren Stufen wieder auf ihren Triebwerken. Das kostet etwas Treibstoff, aber man muss nicht jedes Mal eine neue bauen.',
        zh: '再看看这些数字：起飞 100 t，到达 2 t。火箭的 **98 %** 只是为了让最后那 2 % 变快。\n\n登月火箭土星五号重 2900 t，有三级，回到地球的只有 5 t 的返回舱。如今有些下面级能靠自己的发动机重新着陆。这要花掉一些燃料，但不必每次都造新的。',
        en: 'Look at the numbers again: 100 t take off, 2 t arrive. **98 per cent** of the rocket only serve to make the last 2 per cent fast.\n\nThe Moon rocket Saturn V weighed 2900 t and had three stages. A capsule of 5 t came back to Earth. Today some lower stages land again on their engines. This costs some fuel, but you do not have to build a new one every time.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum wirft eine Rakete ihre leeren Stufen ab?', zh: '火箭为什么扔掉空的级？', en: 'Why does a rocket drop its empty stages?' },
          options: [
            { de: 'Damit sie weniger Masse beschleunigen muss.', zh: '这样要加速的质量就小了。', en: 'So that it has less mass to accelerate.' },
            { de: 'Weil der Abwurf sie anschiebt.', zh: '因为扔掉时会推它一把。', en: 'Because dropping them pushes it.' },
            { de: 'Damit sie weniger Luftwiderstand hat.', zh: '为了减小空气阻力。', en: 'So that it has less air resistance.' }
          ],
          answer: 0,
          explain: { de: 'Das gilt auch weit oben, wo es keine Luft mehr gibt.', zh: '在没有空气的高处也一样。', en: 'This also holds far up, where there is no air any more.' }
        },
        {
          q: {
            de: 'Zwei gleich schwere Raketen aus einem Stück haben gleiche Triebwerke. Bei A wiegen die leeren Tanks 10 t, bei B 5 t. Welche wird schneller?',
            zh: '两枚同样重的单级火箭，发动机相同。A 的空燃料箱重 10 t，B 的重 5 t。哪枚更快？',
            en: 'Two equally heavy rockets made of one piece have the same engines. In A the empty tanks weigh 10 t, in B 5 t. Which becomes faster?'
          },
          options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'beide gleich schnell', zh: '一样快', en: 'both equally fast' }, { de: 'B', zh: 'B', en: 'B' }],
          answer: 2,
          explain: { de: 'B hat mehr Treibstoff und am Ende weniger Ballast.', zh: 'B 的燃料更多，最后的包袱也更轻。', en: 'B has more fuel and less dead weight in the end.' }
        },
        {
          q: { de: 'Eine Rakete stößt sich ab …', zh: '火箭靠推什么前进？', en: 'What does a rocket push off from?' },
          options: [
            { de: 'vom Boden und von der Luft', zh: '地面和空气', en: 'the ground and the air' },
            { de: 'von dem Gas, das sie selbst ausstößt', zh: '它自己喷出的气体', en: 'the gas that it expels itself' },
            { de: 'von der Schwerkraft', zh: '重力', en: 'gravity' }
          ],
          answer: 1,
          explain: { de: 'Darum fliegt sie auch im leeren Raum.', zh: '所以在真空里也能飞。', en: 'That is why it also flies in empty space.' }
        }
      ]
    }
  ]
});
