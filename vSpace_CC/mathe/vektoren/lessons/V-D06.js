/* V-D06 · Schatten und Parallelprojektion / 影子与平行投影 / Shadows and parallel projection */
Lab.lesson({
  id: 'V-D06',
  requires: [{ src: 'sims/shadow3d.js', module: true }],
  sim: () => Sims.shadow3d({ s: [1, 1, -1], shape: 'mast' }),
  steps: [
    {
      type: 'explain',
      sim: { s: [1, 1, -1], shape: 'mast', Z: null, line: null, reset: true, locked: ['s1', 's2', 's3', 'shape'] },
      text: {
        de: 'Die Sonne ist so weit weg, dass ihre Strahlen bei uns **parallel** ankommen. Alle Sonnenstrahlen haben also denselben Richtungsvektor s⃗ – hier s⃗ = (1 | 1 | −1). Weil sie von oben kommen, ist s₃ negativ.\n\nEin Mast steht im Ursprung, seine Spitze ist T(0 | 0 | 3). Der Strahl durch T trifft den Boden (die x₁x₂-Ebene, x₃ = 0) im Punkt T′ – dort endet der [[schatten]] des Mastes.',
        zh: '太阳离我们非常远，所以它的光线到达这里时是**平行**的。也就是说，所有的太阳光线都有同一个方向向量 s⃗——这里 s⃗ = (1 | 1 | −1)。光线从上方照下来，所以 s₃ 是负数。\n\n一根旗杆立在原点，顶端是 T(0 | 0 | 3)。经过 T 的光线射到地面（x₁x₂ 平面，x₃ = 0）上的点 T′——旗杆的[[schatten]]就在那里结束。',
        en: 'The sun is so far away that its rays arrive here **parallel**. So all sun rays share the same direction vector s⃗ – here s⃗ = (1 | 1 | −1). Because they come from above, s₃ is negative.\n\nA pole stands at the origin, its tip is T(0 | 0 | 3). The ray through T meets the ground (the x₁x₂-plane, x₃ = 0) at the point T′ – that is where the [[schatten]] of the pole ends.'
      }
    },
    {
      type: 'task',
      sim: { Z: [2, -1], locked: ['shape'] },
      text: {
        de: 'Stelle die Sonnenrichtung s⃗ so ein, dass die Schattenspitze T′ genau auf dem blauen Punkt Z(2 | −1 | 0) liegt.',
        zh: '调节太阳光的方向 s⃗，使影子的顶端 T′ 正好落在蓝色的点 Z(2 | −1 | 0) 上。',
        en: 'Set the sun direction s⃗ so that the tip of the shadow T′ lies exactly on the blue point Z(2 | −1 | 0).'
      },
      goal: s => s.seen.includes('Z'),
      done: {
        de: 'Mit s⃗ = (2 | −1 | −3) klappt es. Die Spitze liegt 3 hoch, und s₃ = −3: Nach **einem** Schritt s⃗ ist der Strahl genau unten. Also ist T′ = T + 1 · s⃗ = (2 | −1 | 0).',
        zh: '用 s⃗ = (2 | −1 | −3) 就可以了。顶端高 3，而 s₃ = −3：沿 s⃗ 走**一**步，光线正好到达地面。所以 T′ = T + 1 · s⃗ = (2 | −1 | 0)。',
        en: 'It works with s⃗ = (2 | −1 | −3). The tip is 3 high and s₃ = −3: after **one** step s⃗ the ray is exactly at the bottom. So T′ = T + 1 · s⃗ = (2 | −1 | 0).'
      }
    },
    {
      type: 'explain',
      sim: { s: [2, -1, -3], Z: [2, -1], locked: ['s1', 's2', 's3', 'shape'] },
      text: {
        de: 'Allgemein: Der Lichtstrahl durch einen Punkt P ist die Gerade x⃗ = P + t · s⃗. Auf dem Boden ist x₃ = 0:\n\n<span class="formula">p₃ + t · s₃ = 0 → t = −p₃ / s₃</span>\n\nDieses t setzt man ein und erhält den Schattenpunkt P′ = P + t · s⃗. Weil alle Strahlen parallel sind, heißt diese Abbildung [[parallelprojektion]]. Der Schatten jeder Figur entsteht, indem man ihre Eckpunkte so projiziert.',
        zh: '一般地：经过点 P 的光线是直线 x⃗ = P + t · s⃗。在地面上 x₃ = 0：\n\n<span class="formula">p₃ + t · s₃ = 0 → t = −p₃ / s₃</span>\n\n把这个 t 代回去，就得到影子上的点 P′ = P + t · s⃗。因为所有光线都平行，这种映射叫作[[parallelprojektion]]。任何物体的影子，都可以通过这样投影它的各个顶点得到。',
        en: 'In general: the light ray through a point P is the line x⃗ = P + t · s⃗. On the ground x₃ = 0:\n\n<span class="formula">p₃ + t · s₃ = 0 → t = −p₃ / s₃</span>\n\nInsert this t and you get the shadow point P′ = P + t · s⃗. Because all rays are parallel, this map is called a [[parallelprojektion]]. The shadow of any figure is made by projecting its corners like this.'
      }
    },
    {
      type: 'predict',
      sim: { s: [2, -1, -3], Z: null, locked: ['s1', 's2', 's3', 'shape'] },
      text: {
        de: 'Am Abend steht die Sonne tiefer: s₃ ändert sich von −3 auf −1, s₁ und s₂ bleiben gleich. Was passiert mit dem Schatten des Mastes?',
        zh: '傍晚太阳更低了：s₃ 从 −3 变成 −1，s₁ 和 s₂ 不变。旗杆的影子会怎样？',
        en: 'In the evening the sun is lower: s₃ changes from −3 to −1, s₁ and s₂ stay the same. What happens to the shadow of the pole?'
      },
      options: [
        { de: 'Er wird dreimal so lang.', zh: '变成原来的三倍长。', en: 'It becomes three times as long.' },
        { de: 'Er wird ein Drittel so lang.', zh: '变成原来的三分之一长。', en: 'It becomes a third as long.' },
        { de: 'Er bleibt gleich lang, er dreht sich nur.', zh: '长度不变，只是转了方向。', en: 'It stays as long, it only turns.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { s: [2, -1, -3], locked: ['s1', 's2', 'shape'] },
      text: {
        de: 'Stelle s₃ = −1 ein und vergleiche die Schattenspitze mit vorher.',
        zh: '把 s₃ 调成 −1，和原来的影子顶端比较一下。',
        en: 'Set s₃ = −1 and compare the tip of the shadow with before.'
      },
      goal: s => s.s.join(',') === '2,-1,-1',
      done: {
        de: 'Jetzt ist t = −3 / (−1) = 3: Man braucht **drei** Schritte s⃗ bis zum Boden. T′ = (6 | −3 | 0) – dreimal so weit weg wie (2 | −1 | 0). Je flacher die Strahlen, desto länger die Schatten.',
        zh: '现在 t = −3 / (−1) = 3：要走**三**步 s⃗ 才到地面。T′ = (6 | −3 | 0)——是 (2 | −1 | 0) 的三倍远。光线越平，影子越长。',
        en: 'Now t = −3 / (−1) = 3: it takes **three** steps s⃗ to reach the ground. T′ = (6 | −3 | 0) – three times as far as (2 | −1 | 0). The flatter the rays, the longer the shadows.'
      }
    },
    {
      type: 'task',
      sim: { shape: 'haus', s: [0, 1, -2], line: 3, locked: ['shape'] },
      text: {
        de: 'Jetzt steht ein Haus da. Seine Firstkante (die obere Dachkante) läuft von F₁(0 | −1 | 3) nach F₂(0 | 1 | 3). Stelle die Sonne so ein, dass der Schatten der Firstkante genau auf der blauen Linie x₁ = 3 liegt.',
        zh: '现在这里有一座房子。它的屋脊（屋顶最高的棱）从 F₁(0 | −1 | 3) 到 F₂(0 | 1 | 3)。调节太阳，使屋脊的影子正好落在蓝色直线 x₁ = 3 上。',
        en: 'Now there is a house. Its ridge (the top edge of the roof) runs from F₁(0 | −1 | 3) to F₂(0 | 1 | 3). Set the sun so that the shadow of the ridge lies exactly on the blue line x₁ = 3.'
      },
      goal: s => s.seen.includes('line'),
      done: {
        de: 'Für F₁′ gilt x₁ = 0 + (3 / |s₃|) · s₁. Das ist 3, wenn s₁ = |s₃| ist – zum Beispiel s⃗ = (1 | 0 | −1) oder (2 | 1 | −2). s₂ verschiebt den Schatten nur entlang der Linie. Der Schatten des ganzen Hauses ist die Fläche, die die Schatten aller Ecken umschließt.',
        zh: '对 F₁′ 有 x₁ = 0 + (3 / |s₃|) · s₁。当 s₁ = |s₃| 时它等于 3——例如 s⃗ = (1 | 0 | −1) 或 (2 | 1 | −2)。s₂ 只是让影子沿着这条线移动。整座房子的影子，就是把所有顶点的影子围起来的那块区域。',
        en: 'For F₁′ we get x₁ = 0 + (3 / |s₃|) · s₁. That is 3 when s₁ = |s₃| – for example s⃗ = (1 | 0 | −1) or (2 | 1 | −2). s₂ only shifts the shadow along the line. The shadow of the whole house is the area enclosed by the shadows of all its corners.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Die Sonnenstrahlen haben die Richtung s⃗ = (1 | 2 | −4). Wo liegt der Schatten des Punktes P(2 | 0 | 4) auf dem Boden x₃ = 0?', zh: '太阳光的方向是 s⃗ = (1 | 2 | −4)。点 P(2 | 0 | 4) 在地面 x₃ = 0 上的影子在哪里？', en: 'The sun rays have the direction s⃗ = (1 | 2 | −4). Where on the ground x₃ = 0 lies the shadow of the point P(2 | 0 | 4)?' },
          options: [{ de: '(3 | 2 | 0)', zh: '(3 | 2 | 0)', en: '(3 | 2 | 0)' }, { de: '(2 | 0 | 0)', zh: '(2 | 0 | 0)', en: '(2 | 0 | 0)' }, { de: '(6 | 8 | 0)', zh: '(6 | 8 | 0)', en: '(6 | 8 | 0)' }],
          answer: 0,
          explain: { de: 't = −4 / (−4) = 1, also P′ = (2 | 0 | 4) + 1 · (1 | 2 | −4) = (3 | 2 | 0).', zh: 't = −4 / (−4) = 1，所以 P′ = (2 | 0 | 4) + 1 · (1 | 2 | −4) = (3 | 2 | 0)。', en: 't = −4 / (−4) = 1, so P′ = (2 | 0 | 4) + 1 · (1 | 2 | −4) = (3 | 2 | 0).' }
        },
        {
          q: { de: 'Ein Mast ist 2 m hoch, die Sonnenstrahlen haben die Richtung s⃗ = (3 | 4 | −5). Wie lang ist sein Schatten auf dem waagrechten Boden?', zh: '一根旗杆高 2 m，太阳光的方向是 s⃗ = (3 | 4 | −5)。它在水平地面上的影子有多长？', en: 'A pole is 2 m high, the sun rays have the direction s⃗ = (3 | 4 | −5). How long is its shadow on the horizontal ground?' },
          options: [{ de: '1 m', zh: '1 m', en: '1 m' }, { de: '2 m', zh: '2 m', en: '2 m' }, { de: '5 m', zh: '5 m', en: '5 m' }],
          answer: 1,
          explain: { de: 't = 2/5, die Spitze rückt um 2/5 · (3 | 4) = (1,2 | 1,6) zur Seite. Länge √(1,2² + 1,6²) = 2 m. Bei dieser Sonne ist der Schatten so lang wie der Mast hoch ist.', zh: 't = 2/5，顶端在水平方向移动 2/5 · (3 | 4) = (1.2 | 1.6)。长度 √(1.2² + 1.6²) = 2 m。在这样的阳光下，影子和旗杆一样长。', en: 't = 2/5, the tip moves sideways by 2/5 · (3 | 4) = (1.2 | 1.6). Length √(1.2² + 1.6²) = 2 m. With this sun the shadow is as long as the pole is high.' }
        },
        {
          q: { de: 'Warum darf man für alle Sonnenstrahlen denselben Richtungsvektor nehmen?', zh: '为什么所有太阳光线都可以用同一个方向向量？', en: 'Why may we use the same direction vector for all sun rays?' },
          options: [{ de: 'Weil die Sonne sehr weit weg ist – die Strahlen sind praktisch parallel.', zh: '因为太阳非常远——光线几乎是平行的。', en: 'Because the sun is very far away – the rays are practically parallel.' }, { de: 'Weil die Sonne sehr groß ist.', zh: '因为太阳非常大。', en: 'Because the sun is very large.' }, { de: 'Weil Licht sehr schnell ist.', zh: '因为光的速度非常快。', en: 'Because light is very fast.' }],
          answer: 0,
          explain: { de: 'Von einer sehr fernen Lichtquelle kommen die Strahlen praktisch aus derselben Richtung. Bei einer Lampe im Zimmer wäre das anders: Ihre Strahlen laufen auseinander.', zh: '从非常远的光源射来的光线，几乎都来自同一个方向。房间里的灯就不同了：它的光线是向四周发散的。', en: 'From a very distant light source the rays come practically from the same direction. A lamp in the room is different: its rays spread out.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Sonnenstrahlen sind parallel: ein Richtungsvektor s⃗ für alle.</li><li>Schatten von P auf dem Boden: P′ = P + t · s⃗ mit t = −p₃ / s₃.</li><li>Bei gleichem s₁ und s₂ gilt: Je kleiner |s₃|, desto flacher die Strahlen und desto länger die Schatten.</li><li>Der Schatten einer Figur entsteht aus den Schatten ihrer Ecken – das ist eine Parallelprojektion.</li></ul>',
        zh: '**小结**\n\n<ul><li>太阳光线是平行的：所有光线共用一个方向向量 s⃗。</li><li>点 P 在地面上的影子：P′ = P + t · s⃗，其中 t = −p₃ / s₃。</li><li>s₁、s₂ 不变时：|s₃| 越小，光线越平，影子越长。</li><li>物体的影子由它各个顶点的影子得到——这就是平行投影。</li></ul>',
        en: '**Summary**\n\n<ul><li>Sun rays are parallel: one direction vector s⃗ for all.</li><li>Shadow of P on the ground: P′ = P + t · s⃗ with t = −p₃ / s₃.</li><li>With s₁ and s₂ unchanged: the smaller |s₃|, the flatter the rays and the longer the shadows.</li><li>The shadow of a figure is made from the shadows of its corners – a parallel projection.</li></ul>'
      }
    }
  ]
});
