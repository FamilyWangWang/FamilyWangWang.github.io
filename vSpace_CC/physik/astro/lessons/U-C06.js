/* U-C06 · Schwarze Löcher: kein Staubsauger / 黑洞：不是吸尘器 / Black holes: not a vacuum cleaner */
Lab.lesson({
  id: 'U-C06',
  requires: [{ src: 'sims/loch3d.js', module: true }],
  sim: () => Sims.loch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'horizont', M: 10, reset: true, locked: ['M'] },
      text: {
        de: 'Ein **Schwarzes Loch** ist sehr viel Masse auf sehr wenig Raum. In seiner Nähe ist die Schwerkraft so stark, dass nicht einmal Licht entkommt.\n\nDie Grenze heißt **Horizont**. Sie ist keine Wand, sondern eine Linie ohne Rückkehr. Sichtbar wird das Loch nur durch heißes Gas, das um es herumwirbelt.',
        zh: '**黑洞**是把很大的质量挤在很小的空间里。它附近的引力强到连光都逃不掉。\n\n边界叫**视界**。它不是一堵墙，而是一条有去无回的界线。只有绕着它旋转的炽热气体，才让黑洞显形。',
        en: 'A **black hole** is a great deal of mass in very little space. Near it gravity is so strong that not even light escapes.\n\nThe border is called the **horizon**. It is not a wall but a line of no return. The hole becomes visible only through hot gas that swirls round it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tausch', loch: false, hide: true, locked: ['loch'] },
      text: {
        de: 'Gedankenversuch: Die Sonne wird gegen ein Schwarzes Loch **mit genau derselben Masse** getauscht. Was macht die Erde?',
        zh: '思想实验：把太阳换成**质量完全相同**的黑洞。地球会怎样？',
        en: 'Thought experiment: the Sun is swapped for a black hole **of exactly the same mass**. What does the Earth do?'
      },
      options: [
        { de: 'Sie wird eingesaugt.', zh: '被吸进去。', en: 'It is sucked in.' },
        { de: 'Sie kreist weiter wie bisher.', zh: '照样绕圈。', en: 'It goes on circling as before.' },
        { de: 'Sie fliegt davon.', zh: '飞走。', en: 'It flies away.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tausch', loch: false, reset: true },
      text: { de: '**Tausche** die Sonne aus und beobachte die Erde.', zh: '**换掉**太阳，观察地球。', en: '**Swap** the Sun and watch the Earth.' },
      goal: s => s.seen.includes('l:1'),
      done: {
        de: 'Nichts ändert sich an der Bahn! Für die Schwerkraft in dieser Entfernung zählt nur, **wie viel** Masse in der Mitte ist, nicht wie dicht sie gepackt ist. Schwarze Löcher saugen nicht.',
        zh: '轨道毫无变化！在这个距离上，引力只看中间有**多少**质量，不管它挤得多紧。黑洞并不“吸”东西。',
        en: 'Nothing changes about the orbit! For gravity at this distance only **how much** mass is in the middle counts, not how tightly it is packed. Black holes do not suck.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'horizont', M: 1, reset: true },
      text: {
        de: 'Wie groß ist der Horizont? Vergleiche Schwarze Löcher mit **5**, **10** und **20** Sonnenmassen.',
        zh: '视界有多大？比较 **5**、**10** 和 **20** 个太阳质量的黑洞。',
        en: 'How big is the horizon? Compare black holes of **5**, **10** and **20** solar masses.'
      },
      goal: s => ['M:5', 'M:10', 'M:20'].every(x => s.seen.includes(x)),
      done: {
        de: 'Rund **3 km Radius pro Sonnenmasse**, immer im gleichen Verhältnis. Zehn Sonnen passen hinter einen Horizont von 30 km. Die Sonne selbst hat fast 700 000 km Radius!',
        zh: '大约**每个太阳质量 3 km 半径**，始终成正比。十个太阳都藏在 30 km 的视界里。而太阳本身的半径将近 70 万 km！',
        en: 'About **3 km of radius per solar mass**, always in the same ratio. Ten Suns fit behind a horizon of 30 km. The Sun itself has a radius of almost 700,000 km!'
      }
    },
    {
      type: 'task',
      sim: { teil: 'naehe', x: 100, reset: true },
      text: {
        de: 'Eine Rakete nähert sich. Welches Tempo bräuchte sie, um wieder wegzukommen? Prüfe **100**, **4** und **1** Horizont-Radien. (Die Abstände sind nicht maßstäblich gezeichnet.)',
        zh: '一枚火箭靠近。要再逃出来，需要多快？查看 **100**、**4** 和 **1** 倍视界半径。（图中的距离不按比例。）',
        en: 'A rocket comes closer. What speed would it need to get away again? Check **100**, **4** and **1** horizon radii. (The distances are not drawn to scale.)'
      },
      goal: s => ['x:100', 'x:4', 'x:1'].every(x => s.seen.includes(x)),
      done: {
        de: 'Bei 100 Radien genügen 10 % der Lichtgeschwindigkeit, bei 4 Radien sind es 50 %, am Horizont 100 %. Schneller als Licht ist nichts. Darum gibt es von dort keinen Rückweg.',
        zh: '100 倍半径处只需光速的 10 %，4 倍处要 50 %，视界处要 100 %。没有东西比光快，所以从那里有去无回。',
        en: 'At 100 radii 10 % of the speed of light is enough, at 4 radii it is 50 %, at the horizon 100 %. Nothing is faster than light. That is why there is no way back from there.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zerren', art: 'zehn', hide: true, locked: ['art'] },
      text: {
        de: 'Zwei Reisende fallen mit den Füßen voran auf den Horizont zu, einer bei einem Loch mit 10 Sonnen, einer beim Riesenloch in der Mitte der Milchstraße. Wer wird **am Horizont** stärker auseinandergezogen?',
        zh: '两位旅行者脚朝前落向视界：一位落向 10 个太阳质量的黑洞，一位落向银河系中心的巨型黑洞。**在视界处**谁被拉伸得更厉害？',
        en: 'Two travellers fall feet first towards the horizon, one at a hole of 10 Suns, one at the giant hole in the centre of the Milky Way. Who is pulled apart more strongly **at the horizon**?'
      },
      options: [
        { de: 'der beim kleinen Loch', zh: '小黑洞旁的那位', en: 'the one at the small hole' },
        { de: 'der beim riesigen Loch', zh: '巨型黑洞旁的那位', en: 'the one at the giant hole' },
        { de: 'beide gleich', zh: '一样', en: 'both the same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'zerren', art: 'zehn', reset: true },
      text: { de: 'Vergleiche **beide** Schwarzen Löcher.', zh: '比较**两个**黑洞。', en: 'Compare **both** black holes.' },
      goal: s => s.seen.includes('z:zehn') && s.seen.includes('z:milch'),
      done: {
        de: 'Beim kleinen Loch ist der Horizont nah an der Mitte: Zwei Meter Unterschied zwischen Kopf und Füßen machen gewaltig viel aus. Beim Riesenloch sind zwei Meter von 13 Millionen Kilometern fast nichts.',
        zh: '小黑洞的视界离中心很近，头脚之间差两米就天差地别。巨型黑洞的视界半径约 1300 万 km，两米几乎不算什么。',
        en: 'At the small hole the horizon is close to the centre: two metres of difference between head and feet make a huge difference. At the giant hole two metres out of 13 million kilometres are almost nothing.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zerren', art: 'milch' },
      text: {
        de: '**Zusammengefasst**\n\n• Ein Schwarzes Loch zieht aus der Ferne nicht stärker als ein Stern gleicher Masse.\n• Sein Horizont hat rund 3 km Radius pro Sonnenmasse.\n• Am Horizont wäre zum Entkommen Lichtgeschwindigkeit nötig.\n\nBewiesen sind sie durch Sterne, die um etwas Unsichtbares kreisen, und seit 2019 gibt es sogar Bilder vom Schatten eines Riesenlochs.',
        zh: '**小结**\n\n• 从远处看，黑洞的引力并不比同质量的恒星强。\n• 每个太阳质量对应约 3 km 的视界半径。\n• 在视界上要达到光速才能逃离。\n\n恒星绕着看不见的东西转，证明了它们的存在；2019 年起甚至有了巨型黑洞阴影的照片。',
        en: '**Summary**\n\n• From far away a black hole does not pull more strongly than a star of the same mass.\n• Its horizon has a radius of about 3 km per solar mass.\n• At the horizon the speed of light would be needed to escape.\n\nThe evidence is stars that circle round something invisible, and since 2019 there have even been pictures of the shadow of a giant hole.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie groß ist der Radius des Horizonts bei 30 Sonnenmassen ungefähr?',
            zh: '30 个太阳质量的黑洞，视界半径大约多大？',
            en: 'About how big is the radius of the horizon for 30 solar masses?'
          },
          options: [{ de: '10 km', zh: '10 km', en: '10 km' }, { de: '90 km', zh: '90 km', en: '90 km' }, { de: '700 000 km', zh: '700 000 km', en: '700,000 km' }],
          answer: 1,
          explain: { de: '30 · 3 km = 90 km', zh: '30 · 3 km = 90 km', en: '30 · 3 km = 90 km' }
        },
        {
          q: {
            de: 'Ein Stern wird zum Schwarzen Loch und verliert dabei keine Masse. Was geschieht mit einem Planeten, der ihn weit draußen umkreist?',
            zh: '一颗恒星变成黑洞，而且没有损失质量。远处绕它转的行星会怎样？',
            en: 'A star becomes a black hole and loses no mass. What happens to a planet that circles it far out?'
          },
          options: [
            { de: 'Er fällt hinein.', zh: '掉进去。', en: 'It falls in.' },
            { de: 'Er wird schneller und schneller.', zh: '越来越快。', en: 'It gets faster and faster.' },
            { de: 'Seine Bahn bleibt gleich.', zh: '轨道不变。', en: 'Its orbit stays the same.' }
          ],
          answer: 2,
          explain: { de: 'Gleiche Masse, gleicher Abstand, gleiche Anziehung.', zh: '质量相同，距离相同，引力也相同。', en: 'Same mass, same distance, same attraction.' }
        },
        {
          q: {
            de: 'Wie kann man ein Schwarzes Loch entdecken, obwohl es kein Licht aussendet?',
            zh: '黑洞不发光，怎样才能发现它？',
            en: 'How can you discover a black hole although it sends out no light?'
          },
          options: [
            { de: 'an Sternen und Gas, die um eine unsichtbare Masse kreisen', zh: '看绕着看不见的质量旋转的恒星和气体', en: 'by stars and gas that circle round an invisible mass' },
            { de: 'mit einer sehr starken Taschenlampe', zh: '用很强的手电筒', en: 'with a very strong torch' },
            { de: 'Man kann es gar nicht entdecken.', zh: '根本没法发现。', en: 'You cannot discover it at all.' }
          ],
          answer: 0,
          explain: { de: 'Die Bahnen verraten, wie viel Masse in der Mitte steckt.', zh: '轨道会透露中间有多少质量。', en: 'The orbits reveal how much mass is in the middle.' }
        }
      ]
    }
  ]
});
