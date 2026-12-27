/* M-D11 · Längenkontraktion und Myonen / 长度收缩与 μ 子 / Length contraction and muons */
Lab.lesson({
  id: 'M-D11',
  requires: [{ src: 'sims/rel3d.js', module: true }],
  sim: () => Sims.rel3d({ mode: 'muon', bm: 0.995, mframe: 'classic' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'muon', bm: 0.995, mframe: 'classic', locked: ['bm', 'mframe', 'mrun'] },
      text: {
        de: 'Kosmische Strahlung erzeugt in etwa 10 km Höhe ständig [[myon]]en. Das sind instabile Teilchen, die zerfallen. Ihre [[halbwertszeit]] beträgt 1,5 μs, gemessen an ruhenden Myonen. Die Myonen fliegen mit v = 0,995 · c nach unten.\n\nWir verfolgen 1000 Myonen auf dem Weg zum Boden. Zuerst rechnen wir so, wie man es ohne Relativitätstheorie tun würde („Newton“).',
        zh: '宇宙射线在约 10 km 高空不断产生 [[myon]]。它们是不稳定的粒子，会发生衰变。在静止的 μ 子上测得的[[halbwertszeit]]是 1.5 μs。这些 μ 子以 v = 0.995 · c 向下飞。\n\n我们跟踪 1000 个 μ 子飞向地面的过程。先按照不考虑相对论的方法（“牛顿力学”）来计算。',
        en: 'Cosmic rays constantly produce [[myon]]s at an altitude of about 10 km. They are unstable particles that decay. Their [[halbwertszeit]] is 1.5 μs, measured on muons at rest. The muons fly downwards at v = 0.995 · c.\n\nWe follow 1000 muons on their way to the ground. First we calculate as one would without relativity ("Newton").'
      }
    },
    {
      type: 'task',
      sim: { mode: 'muon', bm: 0.995, mframe: 'classic', locked: ['bm', 'mframe'] },
      text: {
        de: 'Starte die Myonen in der Newton-Rechnung. Wie viele kommen am Boden an?',
        zh: '在牛顿力学的计算方式下发射 μ 子。有多少个到达地面？',
        en: 'Start the muons in the Newtonian calculation. How many arrive at the ground?'
      },
      goal: s => s.seen.includes('mu:classic:995'),
      done: {
        de: 'Für 10 km brauchen die Myonen 33,5 μs, das sind 22,3 Halbwertszeiten. Übrig bliebe ein Anteil von 0,5²²·³ ≈ 0,00002 %: praktisch keines. Messungen am Boden zeigen aber, dass ein großer Teil der Myonen ankommt. Die Newton-Rechnung muss falsch sein.',
        zh: 'μ 子飞 10 km 需要 33.5 μs，即 22.3 个半衰期。剩下的比例为 0.5²²·³ ≈ 0.00002 %：几乎一个都没有。但地面上的测量表明，相当大一部分 μ 子到达了地面。牛顿力学的计算一定有问题。',
        en: 'For 10 km the muons need 33.5 μs, that is 22.3 half-lives. The fraction left would be 0.5²²·³ ≈ 0.00002 %: practically none. But measurements at the ground show that a large part of the muons arrive. The Newtonian calculation must be wrong.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'muon', bm: 0.995, mframe: 'earth', locked: ['bm', 'mframe'] },
      text: {
        de: 'Jetzt mit Relativitätstheorie, im Bezugssystem der Erde. Bei v = 0,995 · c ist γ = 10. Starte die Myonen.',
        zh: '现在考虑相对论，在地球的参考系中计算。v = 0.995 · c 时 γ = 10。发射 μ 子。',
        en: 'Now with relativity, in the frame of the Earth. At v = 0.995 · c, γ = 10. Start the muons.'
      },
      goal: s => s.seen.includes('mu:earth:995'),
      done: {
        de: 'Von der Erde aus gesehen sind die Myonen bewegte Uhren: Ihre innere Uhr geht 10-mal langsamer ([[zeitdilatation]]). In den 33,5 μs Flugzeit vergehen für sie nur 3,35 μs = 2,23 Halbwertszeiten. Es kommen **21 %** an, also etwa 210 von 1000.',
        zh: '从地球上看，μ 子是运动的钟：它们内部的钟慢了 10 倍（[[zeitdilatation]]）。在 33.5 μs 的飞行时间里，对它们来说只经过了 3.35 μs = 2.23 个半衰期。到达的有 **21 %**，即 1000 个中约 210 个。',
        en: 'Seen from the Earth, the muons are moving clocks: their internal clock runs 10 times slower ([[zeitdilatation]]). In the 33.5 μs flight time only 3.35 μs = 2.23 half-lives pass for them. **21 %** arrive, about 210 of 1000.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'muon', bm: 0.995, mframe: 'earth', locked: ['bm', 'mframe', 'mrun'] },
      text: {
        de: 'Im Ruhesystem eines Myons ruht das Myon, und seine Uhr geht ganz normal: Seine Halbwertszeit ist dort 1,5 μs. Die Erde rast mit 0,995 · c auf das Myon zu. Trotzdem kommen auch in diesem Bezugssystem 21 % am Boden an. Wie ist das möglich?',
        zh: '在 μ 子的静止系中，μ 子静止不动，它的钟走得完全正常：那里它的半衰期是 1.5 μs。地球以 0.995 · c 向 μ 子冲来。尽管如此，在这个参考系中也有 21 % 到达地面。这怎么可能？',
        en: 'In the rest frame of a muon, the muon is at rest and its clock runs quite normally: there its half-life is 1.5 μs. The Earth races towards the muon at 0.995 · c. Even so, in this frame too 21 % arrive at the ground. How is that possible?'
      },
      options: [
        { de: 'Für das Myon ist die Atmosphäre nur etwa 1 km dick.', zh: '对 μ 子来说，大气层只有约 1 km 厚。', en: 'For the muon, the atmosphere is only about 1 km thick.' },
        { de: 'Für das Myon kommt die Erde schneller als mit Lichtgeschwindigkeit an.', zh: '对 μ 子来说，地球以超过光速的速度飞来。', en: 'For the muon, the Earth arrives faster than the speed of light.' },
        { de: 'Für das Myon ist seine Halbwertszeit 10-mal länger als 1,5 μs.', zh: '对 μ 子来说，它的半衰期比 1.5 μs 长 10 倍。', en: 'For the muon, its half-life is 10 times longer than 1.5 μs.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'muon', bm: 0.995, mframe: 'muon', locked: ['bm', 'mframe'] },
      text: {
        de: 'Jetzt das Bezugssystem des Myons: Die Myonen ruhen, Atmosphäre und Erde kommen von unten herauf. Starte und achte auf die Höhe der Atmosphäre.',
        zh: '现在是 μ 子的参考系：μ 子静止，大气层和地球从下面迎上来。开始，并注意大气层的高度。',
        en: 'Now the frame of the muon: the muons are at rest, atmosphere and Earth come up from below. Start and watch the height of the atmosphere.'
      },
      goal: s => s.seen.includes('mu:muon:995'),
      done: {
        de: 'Für das Myon ist die bewegte Atmosphäre in Flugrichtung auf 10 km / γ = 999 m verkürzt. Diese Strecke legt der Boden in 3,35 μs zurück, das sind wieder 2,23 Halbwertszeiten, und wieder kommen 21 % an. Das ist die [[laengenkontraktion]]. Beide Bezugssysteme liefern dasselbe Messergebnis, nur die Erklärung ist verschieden: Zeitdilatation auf der Erde, Längenkontraktion beim Myon.',
        zh: '对 μ 子来说，运动的大气层沿运动方向缩短为 10 km / γ = 999 m。地面在 3.35 μs 内走完这段距离，又是 2.23 个半衰期，又有 21 % 到达。这就是[[laengenkontraktion]]。两个参考系得到相同的测量结果，只是解释不同：在地球上是时间膨胀，在 μ 子那里是长度收缩。',
        en: 'For the muon, the moving atmosphere is contracted in the direction of motion to 10 km / γ = 999 m. The ground covers this distance in 3.35 μs, again 2.23 half-lives, and again 21 % arrive. This is [[laengenkontraktion]]. Both frames give the same measured result, only the explanation differs: time dilation on Earth, length contraction for the muon.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'length', b: 0.6, frame: 'earth', locked: ['b', 'frame'] },
      text: {
        de: 'Allgemein gilt: Ein Körper, der sich relativ zu einem Beobachter bewegt, ist für diesen Beobachter in Bewegungsrichtung verkürzt:\n\n<span class="formula">L = L₀ · √(1 − v²/c²) = L₀ / γ</span>\n\nL₀ ist die [[eigenlaenge]], also die Länge, die man im Ruhesystem des Körpers misst. Quer zur Bewegung ändert sich nichts.\n\nIm Modell: Eine Rakete und ein Bahnsteig haben beide die Eigenlänge 100 m. Die Rakete fliegt am Bahnsteig vorbei.',
        zh: '一般地：一个相对观察者运动的物体，在该观察者看来沿运动方向缩短了：\n\n<span class="formula">L = L₀ · √(1 − v²/c²) = L₀ / γ</span>\n\nL₀ 是[[eigenlaenge]]，即在物体的静止系中测得的长度。垂直于运动方向的尺寸不变。\n\n模型中：火箭和站台的固有长度都是 100 m。火箭从站台旁飞过。',
        en: 'In general: a body that moves relative to an observer is contracted in the direction of motion for that observer:\n\n<span class="formula">L = L₀ · √(1 − v²/c²) = L₀ / γ</span>\n\nL₀ is the [[eigenlaenge]], the length measured in the rest frame of the body. Across the motion nothing changes.\n\nIn the model: a rocket and a platform both have the proper length 100 m. The rocket flies past the platform.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'length', b: 0, frame: 'earth', reset: true, locked: ['frame'] },
      text: {
        de: 'Wie lang ist die Rakete von der Station aus bei v = 0,6 · c und bei v = 0,8 · c? Stelle beide Geschwindigkeiten ein.',
        zh: '从站台上看，v = 0.6 · c 和 v = 0.8 · c 时火箭有多长？分别设置这两个速度。',
        en: 'How long is the rocket, seen from the station, at v = 0.6 · c and at v = 0.8 · c? Set both speeds.'
      },
      goal: s => s.seen.includes('L:earth:60') && s.seen.includes('L:earth:80'),
      done: {
        de: 'Bei 0,6 · c ist die Rakete 100 m / 1,25 = 80 m lang, bei 0,8 · c nur 60 m. Ihr Durchmesser bleibt gleich.',
        zh: '0.6 · c 时火箭长 100 m / 1.25 = 80 m，0.8 · c 时只有 60 m。它的直径不变。',
        en: 'At 0.6 · c the rocket is 100 m / 1.25 = 80 m long, at 0.8 · c only 60 m. Its diameter stays the same.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'length', b: 0.6, frame: 'earth', reset: true, locked: ['b'] },
      text: {
        de: 'Und für die Besatzung der Rakete? Schalte auf das Bezugssystem der Rakete um (die Rakete ruht).',
        zh: '那对火箭上的乘员来说呢？切换到火箭的参考系（火箭静止）。',
        en: 'And for the crew of the rocket? Switch to the frame of the rocket (the rocket is at rest).'
      },
      goal: s => s.seen.includes('L:ship:60'),
      done: {
        de: 'Für die Besatzung ist die Rakete 100 m lang, und der vorbeifliegende **Bahnsteig** ist auf 80 m verkürzt. Wie bei der Zeitdilatation ist die Lage symmetrisch.',
        zh: '对乘员来说，火箭长 100 m，而飞过的**站台**缩短为 80 m。和时间膨胀一样，情况是对称的。',
        en: 'For the crew the rocket is 100 m long, and the **platform** flying past is contracted to 80 m. As with time dilation, the situation is symmetric.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[laengenkontraktion]]: L = L₀ / γ. Bewegte Körper sind in Bewegungsrichtung verkürzt, quer dazu nicht.</li><li>Die [[eigenlaenge]] L₀ misst man im Ruhesystem des Körpers; sie ist die größte Länge, die man messen kann.</li><li>Myonen aus der Höhenstrahlung erreichen den Boden. Im Erdsystem erklärt das die Zeitdilatation, im Myonsystem die Längenkontraktion. Beide Rechnungen ergeben dasselbe.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[laengenkontraktion]]：L = L₀ / γ。运动的物体沿运动方向缩短，垂直方向不变。</li><li>[[eigenlaenge]] L₀ 是在物体的静止系中测得的长度；它是能测到的最大长度。</li><li>宇宙射线产生的 μ 子能到达地面。在地球参考系中用时间膨胀解释，在 μ 子参考系中用长度收缩解释。两种计算结果相同。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[laengenkontraktion]]: L = L₀ / γ. Moving bodies are contracted in the direction of motion, not across it.</li><li>The [[eigenlaenge]] L₀ is measured in the rest frame of the body; it is the greatest length one can measure.</li><li>Muons from cosmic rays reach the ground. In the Earth frame time dilation explains this, in the muon frame length contraction. Both calculations give the same result.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Rakete mit der Eigenlänge 50 m fliegt mit 0,6 · c an der Erde vorbei. Welche Länge misst man von der Erde aus?', zh: '一艘固有长度为 50 m 的火箭以 0.6 · c 从地球旁飞过。从地球上测得它多长？', en: 'A rocket with a proper length of 50 m flies past the Earth at 0.6 · c. What length is measured from the Earth?' },
          options: [{ de: '40 m', zh: '40 m', en: '40 m' }, { de: '62,5 m', zh: '62.5 m', en: '62.5 m' }, { de: '50 m', zh: '50 m', en: '50 m' }],
          answer: 0,
          explain: { de: 'γ = 1,25, also L = 50 m / 1,25 = 40 m. Bewegte Körper werden kürzer, nicht länger.', zh: 'γ = 1.25，所以 L = 50 m / 1.25 = 40 m。运动的物体变短，而不是变长。', en: 'γ = 1.25, so L = 50 m / 1.25 = 40 m. Moving bodies get shorter, not longer.' }
        },
        {
          q: { de: 'Die Rakete fliegt waagerecht. Was gilt für ihre Höhe, von der Erde aus gemessen?', zh: '火箭水平飞行。从地球上测量，它的高度怎样？', en: 'The rocket flies horizontally. What about its height, measured from the Earth?' },
          options: [{ de: 'Sie ist unverändert.', zh: '不变。', en: 'It is unchanged.' }, { de: 'Sie ist um den Faktor γ kleiner.', zh: '缩小为原来的 1/γ。', en: 'It is smaller by the factor γ.' }, { de: 'Sie ist um den Faktor γ größer.', zh: '增大为原来的 γ 倍。', en: 'It is larger by the factor γ.' }],
          answer: 0,
          explain: { de: 'Die Längenkontraktion betrifft nur die Richtung der Bewegung. Quer dazu bleiben alle Maße gleich, z. B. auch der Spiegelabstand der Lichtuhr.', zh: '长度收缩只发生在运动方向上。垂直方向的尺寸都不变，例如光钟的镜子间距。', en: 'Length contraction only affects the direction of motion. Across it all dimensions stay the same, e.g. the mirror distance of the light clock.' }
        },
        {
          q: { de: 'Ein Myon fliegt mit 0,999 · c (γ ≈ 22,4). Wie dick ist die 10 km dicke Atmosphäre in seinem Ruhesystem?', zh: '一个 μ 子以 0.999 · c 飞行（γ ≈ 22.4）。在它的静止系中，10 km 厚的大气层有多厚？', en: 'A muon flies at 0.999 · c (γ ≈ 22.4). How thick is the 10 km atmosphere in its rest frame?' },
          options: [{ de: 'Etwa 450 m', zh: '约 450 m', en: 'About 450 m' }, { de: '10 km', zh: '10 km', en: '10 km' }, { de: 'Etwa 224 km', zh: '约 224 km', en: 'About 224 km' }],
          answer: 0,
          explain: { de: 'L = 10 000 m / 22,37 ≈ 447 m. Für ein so schnelles Myon ist die Atmosphäre nur eine dünne Schicht.', zh: 'L = 10 000 m / 22.37 ≈ 447 m。对这么快的 μ 子来说，大气层只是薄薄的一层。', en: 'L = 10 000 m / 22.37 ≈ 447 m. For such a fast muon the atmosphere is only a thin layer.' }
        },
        {
          q: { de: 'Ein Astronaut misst während des Flugs (0,8 · c relativ zur Erde) die Länge seiner eigenen Rakete. Ihre Eigenlänge ist 100 m. Was misst er?', zh: '一名宇航员在飞行中（相对地球 0.8 · c）测量自己火箭的长度。火箭的固有长度为 100 m。他测得多少？', en: 'During the flight (0.8 · c relative to the Earth) an astronaut measures the length of his own rocket. Its proper length is 100 m. What does he measure?' },
          options: [{ de: '100 m', zh: '100 m', en: '100 m' }, { de: '60 m', zh: '60 m', en: '60 m' }, { de: '167 m', zh: '167 m', en: '167 m' }],
          answer: 0,
          explain: { de: 'Relativ zum Astronauten ruht die Rakete, also misst er die Eigenlänge 100 m. Nur Beobachter, relativ zu denen sich die Rakete bewegt (z. B. auf der Erde), messen 60 m.', zh: '火箭相对宇航员静止，所以他测得固有长度 100 m。只有相对火箭运动的观察者（例如地球上的人）才测得 60 m。', en: 'Relative to the astronaut the rocket is at rest, so he measures the proper length 100 m. Only observers relative to whom the rocket moves (e.g. on Earth) measure 60 m.' }
        }
      ]
    }
  ]
});
