/* MK-B28 · Zerschneiden und neu legen / 剪开再拼 / Cutting and relaying */
Lab.lesson({
  id: 'MK-B28',
  requires: [{ src: 'sims/zerlegen3d.js', module: true }],
  sim: () => Sims.zerlegen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { fig: 'p', w: 0, locked: ['s', 'a', 'b'] },
      text: {
        de: 'Wie groß ist die Fläche eines Parallelogramms? Statt eine Formel zu lernen, **schneiden** wir.\n\nDas goldene Dreieck wird links abgeschnitten und rechts wieder angelegt. Schiebe den Regler.',
        zh: '平行四边形的面积是多少？不背公式，我们来**剪**。\n\n把左边的金色三角形剪下来，再拼到右边。拖动滑块。',
        en: 'How large is the area of a parallelogram? Instead of learning a formula we **cut**.\n\nThe golden triangle is cut off on the left and put back on the right. Move the slider.'
      }
    },
    {
      type: 'task',
      sim: { fig: 'p', w: 0, reset: true },
      text: { de: 'Verwandle das Parallelogramm ganz in ein Rechteck.', zh: '把平行四边形完全变成长方形。', en: 'Turn the parallelogram completely into a rectangle.' },
      goal: s => s.seen.includes('p:10'),
      done: {
        de: 'Beim Umlegen geht nichts verloren und kommt nichts dazu. Die Fläche bleibt gleich: Grundseite mal Höhe, 8 · 5 = **40**.\n\nDer **Umfang** ändert sich dabei sehr wohl.',
        zh: '移动时既没有丢失，也没有增加。面积不变：底乘高，8 × 5 = **40**。\n\n但**周长**是会变的。',
        en: 'In relaying nothing is lost and nothing is added. The area stays the same: base times height, 8 · 5 = **40**.\n\nThe **perimeter**, however, does change.'
      }
    },
    {
      type: 'predict',
      sim: { fig: 'd', s: 3, w: 0, hide: true, locked: ['s', 'w'] },
      text: {
        de: 'Ein Dreieck wird parallel zur Grundseite durchgeschnitten. Die Spitze wird um 180° gedreht und daneben angelegt. Auf welcher Höhe muss man schneiden, damit sie **genau passt**?',
        zh: '沿平行于底边的方向把三角形剪开，把尖的部分旋转 180° 拼到旁边。在什么高度剪，才能**正好吻合**？',
        en: 'A triangle is cut parallel to its base. The tip is turned by 180° and put next to it. At what height do you have to cut so that it **fits exactly**?'
      },
      options: [
        { de: 'auf einem Drittel der Höhe', zh: '高的三分之一处', en: 'at one third of the height' },
        { de: 'auf halber Höhe', zh: '高的一半处', en: 'at half the height' },
        { de: 'Die Höhe ist egal.', zh: '高度无所谓。', en: 'The height does not matter.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { fig: 'd', s: 3, w: 0, reset: true },
      text: {
        de: 'Probiere verschiedene Schnitthöhen und lege jedes Mal um, bis ein **Parallelogramm** entsteht.',
        zh: '试不同的切口高度，每次都拼过去，直到得到**平行四边形**。',
        en: 'Try different heights of the cut and relay each time until a **parallelogram** arises.'
      },
      goal: s => s.seen.includes('d:5:10'),
      done: {
        de: 'Nur auf halber Höhe ist die gedrehte Spitze genauso hoch wie der Rest. Dann entsteht ein Parallelogramm mit **halber Höhe**: 10 · 3 = 30.\n\nSo sieht man, woher die Hälfte in der Dreiecksformel kommt: Grundseite mal halbe Höhe.',
        zh: '只有在一半高度处，翻转的尖角才与剩下的部分一样高。这时得到**一半高**的平行四边形：10 × 3 = 30。\n\n这样就看出三角形公式里的“一半”从何而来：底乘半高。',
        en: 'Only at half the height is the turned tip as high as the rest. Then a parallelogram of **half the height** arises: 10 · 3 = 30.\n\nThis shows where the half in the triangle formula comes from: base times half the height.'
      }
    },
    {
      type: 'task',
      sim: { fig: 't', w: 0, reset: true },
      text: {
        de: 'Dasselbe mit einem **Trapez**. Die parallelen Seiten sind 8 und 4 lang, die Höhe ist 5. Lege um und lies die Länge der neuen Grundseite ab.',
        zh: '对**梯形**也这样做。两条平行边长 8 和 4，高是 5。拼过去，看看新的底边有多长。',
        en: 'The same with a **trapezium**. The parallel sides are 8 and 4 long, the height is 5. Relay it and read off the length of the new base.'
      },
      goal: s => s.seen.includes('t:10'),
      done: {
        de: 'Die neue Grundseite ist 8 + 4 = **12** lang, die Höhe halb so groß wie vorher: 12 · 2,5 = 30.\n\nEin einziger Schnitt liefert die Formel: Summe der parallelen Seiten mal halbe Höhe.',
        zh: '新的底边长 8 + 4 = **12**，高是原来的一半：12 × 2.5 = 30。\n\n只剪一刀就得到公式：平行边之和乘半高。',
        en: 'The new base is 8 + 4 = **12** long, the height half as large as before: 12 · 2.5 = 30.\n\nA single cut gives the formula: sum of the parallel sides times half the height.'
      }
    },
    {
      type: 'predict',
      sim: { fig: 'z', a: 4, b: 3, w: 0, hide: true, locked: ['a', 'b', 'w'] },
      text: {
        de: 'Zwei Quadrate mit den Seiten 4 und 3 liegen nebeneinander. Kann man sie mit nur **zwei Schnitten** so zerlegen, dass **ein** Quadrat daraus entsteht?',
        zh: '两个正方形并排放着，边长为 4 和 3。能不能只剪**两刀**，把它们拼成**一个**正方形？',
        en: 'Two squares with the sides 4 and 3 lie next to each other. Can they be cut with only **two cuts** so that **one** square arises from them?'
      },
      options: [
        { de: 'nein, dazu braucht man viele Teile', zh: '不能，需要很多块', en: 'no, for that you need many pieces' },
        { de: 'nur, wenn beide gleich groß sind', zh: '只有两个一样大才行', en: 'only if both are equally large' },
        { de: 'ja, mit drei Stücken', zh: '能，用三块', en: 'yes, with three pieces' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { fig: 'z', a: 4, b: 3, w: 0, reset: true },
      text: {
        de: 'Lege die beiden Quadrate 4 und 3 zu einem zusammen. Wiederhole es mit **zwei anderen** Größen deiner Wahl.',
        zh: '把边长 4 和 3 的两个正方形拼成一个。再用你选的**另外两组**大小重复。',
        en: 'Put the two squares 4 and 3 together into one. Repeat it with **two other** sizes of your choice.'
      },
      goal: s => s.seen.includes('z:43:10') && s.seen.filter(x => /^z:\d\d:10$/.test(x)).length >= 3,
      done: {
        de: 'Es klappt **immer**. Beide Dreiecke haben die Katheten a und b. Das neue Quadrat hat die Hypotenuse c als Seite.\n\nDarum gilt a · a + b · b = c · c. Das ist der **Satz des Pythagoras**, bewiesen mit der Schere. Bei 4 und 3 sind es 16 + 9 = 25, also c = 5.',
        zh: '**总是**行得通。两个三角形的直角边都是 a 和 b，新正方形的边就是斜边 c。\n\n所以 a × a + b × b = c × c。这就是**勾股定理**，用剪刀证明了。4 和 3 时是 16 + 9 = 25，所以 c = 5。',
        en: 'It **always** works. Both triangles have the short sides a and b. The new square has the hypotenuse c as its side.\n\nSo a · a + b · b = c · c. This is **Pythagoras’ theorem**, proved with scissors. For 4 and 3 it is 16 + 9 = 25, so c = 5.'
      }
    },
    {
      type: 'explain',
      sim: { fig: 'z', a: 5, b: 2, w: 10 },
      text: {
        de: '**Worauf es beim Beweisen ankommt:** Ein schönes Bild genügt nicht. Man muss begründen, dass die Stücke **ohne Lücke und ohne Überlappung** zusammenpassen und die Winkel stimmen.\n\nHier: Die beiden spitzen Winkel eines der Dreiecke ergeben zusammen 90°. Darum ist jede Ecke der neuen Figur ein rechter Winkel, und alle vier Seiten sind gleich lang.\n\nWas beim Umlegen gleich bleibt, ist die **Fläche**. Umfang und Winkel der Figur dürfen sich ändern.',
        zh: '**证明的关键：**漂亮的图还不够。必须说明各块拼起来**没有缝隙、没有重叠**，而且角度正确。\n\n这里：一个三角形的两个锐角之和是 90°，所以新图形的每个角都是直角，四条边也相等。\n\n移动时不变的是**面积**。图形的周长和角度可以改变。',
        en: '**What matters in proving:** a nice picture is not enough. You have to give reasons why the pieces fit together **without a gap and without overlap** and why the angles are right.\n\nHere: the two acute angles of one of the triangles make 90° together. So every corner of the new figure is a right angle, and all four sides are equally long.\n\nWhat stays the same in relaying is the **area**. Perimeter and angles of the figure may change.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Parallelogramm hat die Grundseite 12 cm und dazu die Höhe 5 cm. Seine schräge Seite ist 6 cm lang. Wie groß ist die Fläche?',
            zh: '平行四边形的底是 12 cm，对应的高是 5 cm，斜边长 6 cm。面积是多少？',
            en: 'A parallelogram has the base 12 cm and the height 5 cm belonging to it. Its slanting side is 6 cm long. How large is the area?'
          },
          options: [{ de: '72 cm²', zh: '72 cm²', en: '72 cm²' }, { de: '60 cm²', zh: '60 cm²', en: '60 cm²' }, { de: '36 cm²', zh: '36 cm²', en: '36 cm²' }],
          answer: 1,
          explain: {
            de: 'Grundseite mal Höhe: 12 · 5 = 60. Die schräge Seite spielt keine Rolle.',
            zh: '底乘高：12 × 5 = 60。斜边不起作用。',
            en: 'Base times height: 12 · 5 = 60. The slanting side plays no role.'
          }
        },
        {
          q: {
            de: 'Aus zwei Quadraten mit den Seiten 5 cm und 12 cm wird eines gelegt. Wie lang ist seine Seite?',
            zh: '用边长 5 cm 和 12 cm 的两个正方形拼成一个。它的边长是多少？',
            en: 'Two squares with the sides 5 cm and 12 cm are made into one. How long is its side?'
          },
          options: [{ de: '17 cm', zh: '17 cm', en: '17 cm' }, { de: '8,5 cm', zh: '8.5 cm', en: '8.5 cm' }, { de: '13 cm', zh: '13 cm', en: '13 cm' }],
          answer: 2,
          explain: { de: '25 + 144 = 169 = 13 · 13.', zh: '25 + 144 = 169 = 13 × 13。', en: '25 + 144 = 169 = 13 · 13.' }
        },
        {
          q: {
            de: 'Ein Trapez hat die parallelen Seiten 9 cm und 5 cm und die Höhe 4 cm. Wie groß ist die Fläche?',
            zh: '梯形的平行边长 9 cm 和 5 cm，高 4 cm。面积是多少？',
            en: 'A trapezium has the parallel sides 9 cm and 5 cm and the height 4 cm. How large is the area?'
          },
          options: [{ de: '28 cm²', zh: '28 cm²', en: '28 cm²' }, { de: '56 cm²', zh: '56 cm²', en: '56 cm²' }, { de: '45 cm²', zh: '45 cm²', en: '45 cm²' }],
          answer: 0,
          explain: { de: '(9 + 5) · 2 = 28.', zh: '(9 + 5) × 2 = 28。', en: '(9 + 5) · 2 = 28.' }
        },
        {
          q: {
            de: 'Ein Rechteck 9 × 4 wird zerschnitten und zu einem Quadrat gelegt. Was passiert mit dem **Umfang**?',
            zh: '把 9 × 4 的长方形剪开，拼成正方形。**周长**会怎样？',
            en: 'A rectangle 9 × 4 is cut up and laid to form a square. What happens to the **perimeter**?'
          },
          options: [
            { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
            { de: 'Er wird größer.', zh: '变大。', en: 'It becomes larger.' },
            { de: 'Er wird kleiner.', zh: '变小。', en: 'It becomes smaller.' }
          ],
          answer: 2,
          explain: {
            de: 'Vorher 26, nachher 4 · 6 = 24. Die Fläche ist beide Male 36.',
            zh: '原来是 26，后来是 4 × 6 = 24。两次的面积都是 36。',
            en: 'Before 26, afterwards 4 · 6 = 24. The area is 36 both times.'
          }
        }
      ]
    }
  ]
});
