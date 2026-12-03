/* I-C02 · Warum die Kreisfläche πr² ist / 圆面积为什么是 πr² / Why the area of a circle is πr² */
Lab.lesson({
  id: 'I-C02',
  requires: ['sims/circle.js', { src: 'sims/circle3d.js', module: true }],
  sim: () => Sims.circle3d({ mode: 'rings' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'rings', r: 3, k: 8, t: 0, reset: true, locked: ['mode', 'r', 'k', 't'] },
      text: {
        de: 'Den [[kreisumfang]] kennst du: **U = 2πr** – so ist π gerade festgelegt (Umfang geteilt durch Durchmesser). Aber warum ist die [[kreisflaeche]] dann **πr²**? Woher kommt das Quadrat, und wo bleibt die 2?\n\nAuf dem Tisch liegt eine Kreisscheibe (r = 3 cm), zerschnitten in 8 schmale Ringe.',
        zh: '你知道[[kreisumfang]]：**C = 2πr**——π 本来就是这样定义的（周长除以直径）。那为什么[[kreisflaeche]]是 **πr²**？平方从哪里来，2 又去了哪里？\n\n桌上放着一个圆片（r = 3 cm），切成了 8 个窄圆环。',
        en: 'You know the [[kreisumfang]]: **C = 2πr** – that is just how π is defined (circumference divided by diameter). But why is the [[kreisflaeche]] then **πr²**? Where does the square come from, and where does the 2 go?\n\nOn the table lies a disc (r = 3 cm), cut into 8 narrow rings.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Jeder Ring wird an einer Stelle aufgeschnitten und gerade gebogen. Wie lang wird der äußerste Streifen?',
        zh: '每个圆环在一处剪开，再拉直。最外面那条会有多长？',
        en: 'Each ring is cut open at one point and bent straight. How long does the outermost strip become?'
      },
      options: [
        { de: 'etwa so lang wie der Radius r', zh: '大约和半径 r 一样长', en: 'about as long as the radius r' },
        { de: 'etwa so lang wie der Umfang 2πr', zh: '大约和周长 2πr 一样长', en: 'about as long as the circumference 2πr' },
        { de: 'etwa so lang wie der Durchmesser 2r', zh: '大约和直径 2r 一样长', en: 'about as long as the diameter 2r' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'r', 'k'] },
      text: {
        de: 'Biege die Ringe gerade.',
        zh: '把圆环拉直。',
        en: 'Straighten the rings.'
      },
      goal: s => s.mode === 'rings' && s.seen.includes('rings'),
      done: {
        de: 'Jeder Ring wird ein Streifen, so lang wie sein Umfang: außen fast 2πr, innen fast 0. Übereinander liegen sie wie eine Treppe – fast ein Dreieck mit der Grundseite 2πr und der Höhe r. Die Fläche ändert sich beim Geradebiegen nicht.',
        zh: '每个圆环变成一条和它的周长一样长的带子：最外面差不多 2πr，最里面差不多 0。叠在一起像台阶——几乎是一个底为 2πr、高为 r 的三角形。拉直时面积不变。',
        en: 'Each ring becomes a strip as long as its circumference: almost 2πr outside, almost 0 inside. Stacked, they look like a staircase – almost a triangle with base 2πr and height r. Straightening does not change the area.'
      }
    },
    {
      type: 'task',
      sim: { t: 0, locked: ['mode', 'r'] },
      text: {
        de: 'Mache die Ringe feiner: Stelle **mindestens 20 Ringe** ein und biege sie wieder gerade.',
        zh: '把圆环切得更细：设成**至少 20 个圆环**，再拉直。',
        en: 'Make the rings finer: set **at least 20 rings** and straighten them again.'
      },
      goal: s => s.mode === 'rings' && s.seen.includes('rings20'),
      done: {
        de: 'Je feiner die Ringe, desto glatter wird die Treppe – im Grenzfall ist es genau ein Dreieck. Seine Fläche ist halbe Grundseite mal Höhe:\n\n<span class="formula">A = ½ · 2πr · r = πr²</span>\n\nDie 2 aus dem Umfang wird vom ½ des Dreiecks aufgehoben, und das Quadrat entsteht, weil r zweimal vorkommt: einmal in der Grundseite, einmal als Höhe.',
        zh: '圆环越细，台阶就越平滑——取极限时正好是一个三角形。它的面积是底乘高的一半：\n\n<span class="formula">A = ½ · 2πr · r = πr²</span>\n\n周长里的 2 被三角形的 ½ 抵消了；平方是因为 r 出现了两次：一次在底边里，一次作为高。',
        en: 'The finer the rings, the smoother the staircase – in the limit it is exactly a triangle. Its area is half the base times the height:\n\n<span class="formula">A = ½ · 2πr · r = πr²</span>\n\nThe 2 from the circumference is cancelled by the ½ of the triangle, and the square appears because r occurs twice: once in the base, once as the height.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'sectors', m: 8, t: 0, locked: ['mode', 'r', 'm'] },
      text: {
        de: 'Es geht auch anders: Schneide den Kreis wie eine Pizza in 8 [[kreissektor]]e und lege sie abwechselnd nach oben und nach unten nebeneinander.',
        zh: '也可以换个切法：像切比萨一样把圆切成 8 个[[kreissektor]]，再一上一下交替地并排摆好。',
        en: 'There is another way: cut the circle like a pizza into 8 [[kreissektor]]s and lay them side by side, alternately pointing up and down.'
      },
      goal: s => s.mode === 'sectors' && s.seen.includes('sectors'),
      done: {
        de: 'Eine wellige Form, ungefähr ein Parallelogramm. Oben liegt die Hälfte der Kreisbögen, unten die andere Hälfte.',
        zh: '得到一个边缘起伏的形状，大致是平行四边形。上面是一半的圆弧，下面是另一半。',
        en: 'A wavy shape, roughly a parallelogram. Half of the arcs lie along the top, the other half along the bottom.'
      }
    },
    {
      type: 'predict',
      sim: { t: 0, locked: ['mode', 'r'] },
      text: {
        de: 'Was wird aus der Form, wenn man den Kreis in sehr viele schmale Ausschnitte zerlegt?',
        zh: '如果把圆切成非常多很窄的扇形，这个形状会变成什么？',
        en: 'What does the shape turn into if you cut the circle into very many narrow sectors?'
      },
      options: [
        { de: 'ein Rechteck mit den Seiten πr und r', zh: '边长为 πr 和 r 的长方形', en: 'a rectangle with sides πr and r' },
        { de: 'ein Rechteck mit den Seiten 2πr und r', zh: '边长为 2πr 和 r 的长方形', en: 'a rectangle with sides 2πr and r' },
        { de: 'ein Quadrat mit der Seite r', zh: '边长为 r 的正方形', en: 'a square with side r' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'r'] },
      text: {
        de: 'Prüfe es: Stelle **mindestens 40 Ausschnitte** ein und lege sie um.',
        zh: '验证一下：设成**至少 40 个扇形**，再重新摆放。',
        en: 'Check it: set **at least 40 sectors** and rearrange them.'
      },
      goal: s => s.mode === 'sectors' && s.seen.includes('sectors40'),
      done: {
        de: 'Fast ein Rechteck. Seine Höhe ist der Radius r, seine Länge der halbe Umfang πr (die andere Hälfte der Bögen liegt auf der gegenüberliegenden Seite):\n\n<span class="formula">A = πr · r = πr²</span>\n\nZwei ganz verschiedene Zerlegungen – dasselbe Ergebnis.',
        zh: '几乎就是长方形。它的高是半径 r，长是周长的一半 πr（另一半圆弧在对边上）：\n\n<span class="formula">A = πr · r = πr²</span>\n\n两种完全不同的切法——同一个结果。',
        en: 'Almost a rectangle. Its height is the radius r, its length half the circumference πr (the other half of the arcs lies on the opposite side):\n\n<span class="formula">A = πr · r = πr²</span>\n\nTwo very different ways of cutting – the same result.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Kreis hat den Radius 10 cm. Wie groß ist seine Fläche ungefähr?', zh: '一个圆的半径是 10 cm。它的面积大约是多少？', en: 'A circle has a radius of 10 cm. About how large is its area?' },
          options: [{ de: '63 cm²', zh: '63 cm²', en: '63 cm²' }, { de: '314 cm²', zh: '314 cm²', en: '314 cm²' }, { de: '628 cm²', zh: '628 cm²', en: '628 cm²' }],
          answer: 1,
          explain: { de: 'A = π · 10² ≈ 3,14 · 100 ≈ 314 cm². (63 cm ist etwa der Umfang, 628 cm² wäre 2πr².)', zh: 'A = π × 10² ≈ 3.14 × 100 ≈ 314 cm²。（63 cm 大约是周长，628 cm² 是 2πr²。）', en: 'A = π · 10² ≈ 3.14 · 100 ≈ 314 cm². (63 cm is about the circumference, 628 cm² would be 2πr².)' }
        },
        {
          q: { de: 'Man verdoppelt den Radius eines Kreises. Wie ändert sich die Fläche?', zh: '把圆的半径变成原来的 2 倍。面积会怎样变？', en: 'You double the radius of a circle. How does the area change?' },
          options: [{ de: 'Sie verdoppelt sich.', zh: '变成 2 倍。', en: 'It doubles.' }, { de: 'Sie wird 4-mal so groß.', zh: '变成 4 倍。', en: 'It becomes 4 times as large.' }, { de: 'Sie wird π-mal so groß.', zh: '变成 π 倍。', en: 'It becomes π times as large.' }],
          answer: 1,
          explain: { de: 'Im Dreieck werden Grundseite (2πr) und Höhe (r) beide doppelt so groß – also die Fläche 2 · 2 = 4-mal so groß.', zh: '三角形的底（2πr）和高（r）都变成 2 倍——面积就变成 2 × 2 = 4 倍。', en: 'In the triangle both the base (2πr) and the height (r) double – so the area becomes 2 · 2 = 4 times as large.' }
        },
        {
          q: { de: 'Warum steht in A = πr² keine 2, obwohl der Umfang 2πr ist?', zh: '周长是 2πr，为什么 A = πr² 里却没有 2？', en: 'Why is there no 2 in A = πr², although the circumference is 2πr?' },
          options: [{ de: 'Weil die Fläche eines Dreiecks die Hälfte von Grundseite mal Höhe ist.', zh: '因为三角形的面积是底乘高的一半。', en: 'Because the area of a triangle is half of base times height.' }, { de: 'Weil man beim Geradebiegen die Hälfte der Fläche verliert.', zh: '因为拉直时会损失一半的面积。', en: 'Because straightening loses half of the area.' }, { de: 'Weil π schon die 2 enthält.', zh: '因为 π 里已经包含了 2。', en: 'Because π already contains the 2.' }],
          answer: 0,
          explain: { de: 'Die Fläche bleibt beim Geradebiegen gleich. Das ½ kommt aus der Dreiecksformel: ½ · 2πr · r = πr².', zh: '拉直时面积不变。½ 来自三角形面积公式：½ · 2πr · r = πr²。', en: 'Straightening keeps the area. The ½ comes from the triangle formula: ½ · 2πr · r = πr².' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ringe geradebiegen: Sie ergeben (im Grenzfall) ein Dreieck mit Grundseite 2πr und Höhe r → A = ½ · 2πr · r = πr².</li><li>Ausschnitte umlegen: Sie ergeben (im Grenzfall) ein Rechteck πr × r → A = πr².</li><li>Beide Male zerlegt man in immer feinere Teile – genau diese Idee steckt später hinter der Integralrechnung.</li><li>Verdoppelter Radius → vierfache Fläche.</li></ul>',
        zh: '**小结**\n\n<ul><li>把圆环拉直：取极限时得到底为 2πr、高为 r 的三角形 → A = ½ · 2πr · r = πr²。</li><li>把扇形重新摆放：取极限时得到 πr × r 的长方形 → A = πr²。</li><li>两种方法都是切成越来越细的小块——以后的积分就是这个思想。</li><li>半径变成 2 倍 → 面积变成 4 倍。</li></ul>',
        en: '**Summary**\n\n<ul><li>Straighten the rings: in the limit they form a triangle with base 2πr and height r → A = ½ · 2πr · r = πr².</li><li>Rearrange the sectors: in the limit they form a rectangle πr × r → A = πr².</li><li>Both times you cut into ever finer pieces – exactly this idea later lies behind integration.</li><li>Double the radius → four times the area.</li></ul>'
      }
    }
  ]
});
