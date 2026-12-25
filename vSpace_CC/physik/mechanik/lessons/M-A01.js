/* M-A01 · Kräfte erkennen / 认识力 / Recognising forces */
Lab.lesson({
  id: 'M-A01',
  requires: ['sims/forces.js', { src: 'sims/forces3d.js', module: true }],
  sim: () => Sims.forces3d({ mode: 'move', modes: ['move'], scens: ['none'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'move', modes: ['move'], scen: 'none', scens: ['none'], reset: true, locked: ['scen', 'run'] },
      text: {
        de: 'Eine [[kraft]] kann man nicht sehen. Man erkennt sie aber an ihrer **Wirkung**: Wenn sich etwas verformt oder wenn sich eine Bewegung ändert, war eine Kraft im Spiel.\n\nAuf dem Tisch liegt eine glatte Platte mit einer Stahlkugel. Wir stoßen die Kugel einmal kurz an und schauen dann zu, was sie macht.',
        zh: '[[kraft]]是看不见的。但我们可以从它的**作用效果**认出它：如果一个物体发生了形变，或者它的运动发生了变化，那就有力在起作用。\n\n桌上放着一块光滑的板，上面有一个钢球。我们轻轻推一下小球，然后观察它怎样运动。',
        en: 'You cannot see a [[kraft]]. But you can recognise it by what it **does**: if something changes shape, or if a motion changes, a force was at work.\n\nOn the table lies a smooth board with a steel ball. We give the ball a short push and then watch what it does.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['scen'] },
      text: {
        de: 'Stoße die Kugel an (Knopf oder Kugel im 3D-Bild anklicken) und beobachte sie, bis sie am Rand ankommt.',
        zh: '推动小球（按按钮，或在 3D 画面中点击小球），观察它，直到它到达板的边缘。',
        en: 'Start the ball (button, or click the ball in the 3D view) and watch it until it reaches the edge.'
      },
      goal: s => s.seen.includes('mv|none'),
      done: {
        de: 'Nach dem Anstoßen rollt die Kugel geradeaus weiter, und ihre Geschwindigkeit bleibt fast gleich. Unterwegs hat nichts sie gezogen oder geschoben (die Platte ist sehr glatt, die Reibung ist winzig).',
        zh: '推了一下之后，小球沿直线继续滚动，速度几乎不变。途中没有东西拉它或推它（板很光滑，摩擦非常小）。',
        en: 'After the push the ball rolls on in a straight line, and its speed stays almost the same. On the way nothing pulled or pushed it (the board is very smooth; the friction is tiny).'
      }
    },
    {
      type: 'predict',
      sim: { scens: ['none', 'magnet'], scen: 'magnet', locked: ['scen', 'run'] },
      text: {
        de: 'Jetzt liegt ein Magnet neben der Bahn. Die Kugel wird genauso angestoßen wie eben. Was passiert, wenn sie am Magneten vorbeirollt?',
        zh: '现在在小球的路线旁边放一块磁铁。像刚才一样推动小球。小球从磁铁旁边滚过时会怎样？',
        en: 'Now a magnet lies beside the path. The ball is started just as before. What happens when it rolls past the magnet?'
      },
      options: [
        { de: 'Die Bahn biegt sich zum Magneten hin.', zh: '路线向磁铁方向弯曲。', en: 'The path bends towards the magnet.' },
        { de: 'Die Bahn biegt sich vom Magneten weg.', zh: '路线向远离磁铁的方向弯曲。', en: 'The path bends away from the magnet.' },
        { de: 'Sie rollt genau geradeaus weiter.', zh: '它仍然沿直线滚动。', en: 'It rolls on exactly straight.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['scen'] },
      text: {
        de: 'Probiere es aus: Stoße die Kugel mit dem Magneten neben der Bahn an.',
        zh: '试一试：在路线旁边放着磁铁时推动小球。',
        en: 'Try it: start the ball with the magnet beside the path.'
      },
      goal: s => s.seen.includes('mv|magnet'),
      done: {
        de: 'Der Magnet zieht die Stahlkugel an, ohne sie zu berühren. Ihre Bahn wird zur Kurve: Die **Richtung** der Bewegung ändert sich. Dafür ist eine Kraft nötig.',
        zh: '磁铁不接触钢球就能吸引它。小球的路线变成了曲线：运动的**方向**改变了。这需要力。',
        en: 'The magnet attracts the steel ball without touching it. Its path becomes a curve: the **direction** of the motion changes. That needs a force.'
      }
    },
    {
      type: 'task',
      sim: { scens: ['none', 'magnet', 'block', 'push', 'side'], locked: [] },
      text: {
        de: 'Probiere noch drei weitere Fälle aus: **Holzklotz im Weg**, **Stoß von hinten** und **Stoß von der Seite**. Achte auf den blauen Pfeil – er zeigt, wie schnell die Kugel ist und wohin sie rollt.',
        zh: '再试三种情况：**路上有木块**、**从后面推一下**和**从侧面推一下**。注意蓝色箭头——它表示小球有多快、往哪里滚。',
        en: 'Try three more cases: **wooden block in the way**, **tap from behind** and **tap from the side**. Watch the blue arrow – it shows how fast the ball is and where it is rolling.'
      },
      goal: s => ['block', 'push', 'side'].every(k => s.seen.includes(`mv|${k}`)),
      done: {
        de: '<ul><li>Holzklotz: Die Kugel wird gebremst und rollt langsamer zurück – Geschwindigkeit **und** Richtung ändern sich.</li><li>Stoß von hinten: Die Kugel wird schneller.</li><li>Stoß von der Seite: Die Kugel rollt in eine andere Richtung.</li></ul>**Kräfte können die Bewegung eines Körpers ändern**: ihn schneller oder langsamer machen oder seine Richtung ändern.',
        zh: '<ul><li>木块：小球被挡住，以较慢的速度滚回来——速度**和**方向都改变了。</li><li>从后面推：小球变快了。</li><li>从侧面推：小球朝另一个方向滚去。</li></ul>**力可以改变物体的运动**：使它变快或变慢，或者改变它的运动方向。',
        en: '<ul><li>Wooden block: the ball is stopped and rolls back more slowly – speed **and** direction change.</li><li>Tap from behind: the ball gets faster.</li><li>Tap from the side: the ball rolls off in another direction.</li></ul>**Forces can change the motion of a body**: make it faster or slower, or change its direction.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'deform', modes: ['deform'], obj: 'spring', locked: [] },
      text: {
        de: 'Kräfte haben noch eine zweite Wirkung. Lege nacheinander ein Wägestück an die **Feder** und auf die **Knetkugel** und nimm es jedes Mal wieder weg.',
        zh: '力还有第二种作用效果。依次把砝码挂在**弹簧**上、放在**橡皮泥球**上，每次都再把它拿走。',
        en: 'Forces have a second effect. Put a weight on the **spring** and on the **ball of clay** in turn, and take it off again each time.'
      },
      goal: s => ['spring', 'clay'].every(o => s.seen.includes(`df|${o}|off`)),
      done: {
        de: 'Beide werden durch die Kraft **verformt** ([[verformung]]). Die Feder geht danach wieder in ihre alte Form zurück – sie ist [[elastisch]]. Die Knete bleibt platt – sie ist [[plastisch]] verformt. (Der Schaumstoffwürfel verhält sich wie die Feder.)',
        zh: '两者都在力的作用下发生了**形变**（[[verformung]]）。弹簧在拿走砝码后恢复原来的形状——它是[[elastisch]]的。橡皮泥保持扁平——它发生的是[[plastisch]]形变。（泡沫块的表现和弹簧一样。）',
        en: 'Both are **deformed** by the force ([[verformung]]). Afterwards the spring goes back to its old shape – it is [[elastisch]]. The clay stays flat – it has been deformed [[plastisch]]. (The foam cube behaves like the spring.)'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[kraft]] erkennt man an ihren Wirkungen: Sie kann einen Körper **verformen** oder seine **Bewegung ändern** (schneller, langsamer, andere Richtung).</li><li>Elastische Körper nehmen danach ihre alte Form wieder an, plastische bleiben verformt.</li><li>Eine Kraft hat einen **Betrag** (wie stark), eine **Richtung** und einen [[angriffspunkt]] (wo sie angreift). Man zeichnet sie deshalb als **Pfeil**: Er beginnt am Angriffspunkt, zeigt in die Richtung der Kraft, und seine Länge gibt den Betrag an.</li><li>Kräfte misst man in Newton (N) – mehr dazu in der Lektion „Kraft und Federkraftmesser“.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[kraft]]可以从它的作用效果认出来：它可以使物体**发生形变**，或者**改变物体的运动**（变快、变慢、改变方向）。</li><li>弹性物体在力撤去后恢复原来的形状，塑性物体保持形变。</li><li>力有**大小**（多强）、**方向**和[[angriffspunkt]]（作用在哪里）。所以力用**箭头**表示：箭头从作用点开始，指向力的方向，长度表示力的大小。</li><li>力的单位是牛顿（N）——在“力与弹簧测力计”一课中再详细学。</li></ul>',
        en: '**Summary**\n\n<ul><li>You recognise a [[kraft]] by its effects: it can **deform** a body or **change its motion** (faster, slower, another direction).</li><li>Elastic bodies take back their old shape afterwards; plastic ones stay deformed.</li><li>A force has a **size** (how strong), a **direction** and a [[angriffspunkt]] (where it acts). That is why it is drawn as an **arrow**: it starts at the point of application, points in the direction of the force, and its length shows the size.</li><li>Forces are measured in newtons (N) – more about this in the lesson “Force and spring balance”.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Bei welchem Vorgang ist **keine** Kraftwirkung zu erkennen?', zh: '下列哪个过程中**看不出**力的作用效果？', en: 'In which process can you see **no** effect of a force?' },
          options: [{ de: 'Ein Ball rollt mit gleichbleibender Geschwindigkeit geradeaus.', zh: '一个球以不变的速度沿直线滚动。', en: 'A ball rolls straight on at a constant speed.' }, { de: 'Der Torwart hält einen Ball fest.', zh: '守门员把球接住。', en: 'The goalkeeper catches a ball and holds it.' }, { de: 'Ein Magnet lenkt eine rollende Stahlkugel ab.', zh: '磁铁使滚动的钢球偏离原来的方向。', en: 'A magnet deflects a rolling steel ball.' }],
          answer: 0,
          explain: { de: 'Eine Kraft erkennt man an ihrer Wirkung: Ein Körper wird schneller, langsamer, ändert seine Richtung oder wird verformt. Ein Ball, der gleich schnell geradeaus rollt, zeigt nichts davon. Der Torwart bremst den Ball, der Magnet lenkt die Kugel ab.', zh: '力可以从它的作用效果看出来：物体变快、变慢、改变方向或发生形变。匀速直线滚动的球没有任何这些变化。守门员让球停下，磁铁让钢球改变方向。', en: 'A force shows itself by its effect: a body speeds up, slows down, changes direction or is deformed. A ball rolling straight ahead at constant speed shows none of these. The goalkeeper stops the ball, and the magnet changes the steel ball\'s direction.' }
        },
        {
          q: { de: 'Du drückst eine Kugel aus Knete flach. Nachdem du loslässt, bleibt sie flach. Wie nennt man diese Verformung?', zh: '你把一个橡皮泥球压扁，松手后它仍然是扁的。这种形变叫什么？', en: 'You squash a ball of clay flat. After you let go, it stays flat. What is this kind of deformation called?' },
          options: [{ de: 'plastisch', zh: '塑性形变', en: 'plastic' }, { de: 'elastisch', zh: '弹性形变', en: 'elastic' }, { de: 'magnetisch', zh: '磁性形变', en: 'magnetic' }],
          answer: 0,
          explain: { de: 'Bleibt die Verformung nach dem Loslassen bestehen, heißt sie plastisch. Elastisch wäre sie, wenn der Körper wieder in seine alte Form zurückginge – wie eine Feder oder ein Gummiball.', zh: '松手后形变仍然保留，叫作塑性形变。如果物体能恢复原来的形状，就是弹性形变——比如弹簧或橡皮球。', en: 'If the deformation remains after letting go, it is called plastic. It would be elastic if the body went back to its old shape – like a spring or a rubber ball.' }
        },
        {
          q: { de: 'Welche drei Angaben braucht man, um eine Kraft vollständig zu beschreiben?', zh: '要完整地描述一个力，需要哪三个要素？', en: 'Which three things do you need to describe a force completely?' },
          options: [{ de: 'Betrag, Richtung und Angriffspunkt', zh: '大小、方向和作用点', en: 'size, direction and point of application' }, { de: 'Farbe, Form und Größe', zh: '颜色、形状和尺寸', en: 'colour, shape and size' }, { de: 'Masse, Volumen und Dichte', zh: '质量、体积和密度', en: 'mass, volume and density' }],
          answer: 0,
          explain: { de: 'Die Wirkung einer Kraft hängt davon ab, wie groß sie ist (Betrag), wohin sie zeigt (Richtung) und wo sie angreift (Angriffspunkt). Deshalb zeichnet man Kräfte als Pfeile: Länge, Richtung und Anfangspunkt.', zh: '力的作用效果取决于它的大小、方向和作用点。所以用箭头来画力：长度、方向和起点。', en: 'The effect of a force depends on how large it is (magnitude), where it points (direction) and where it acts (point of application). That is why forces are drawn as arrows: length, direction and starting point.' }
        }
      ]
    }
  ]
});
