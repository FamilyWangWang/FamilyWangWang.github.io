/* G-C04 · Pythagoras im Raum / 空间中的勾股定理 / Pythagoras in space */
Lab.lesson({
  id: 'G-C04',
  requires: ['sims/blocks.js', { src: 'sims/blocks3d.js', module: true }],
  sim: () => Sims.blocks3d({ mode: 'diag' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'diag', a: 4, b: 3, c: 2, face: false, tri: false, hide: true, reset: true, locked: ['a', 'b', 'c', 'face', 'tri'] },
      text: {
        de: 'Ein gläserner Quader, 4 cm lang, 3 cm breit, 2 cm hoch. Die rote Strecke d geht von der Ecke vorne links unten quer durch den Quader zur gegenüberliegenden Ecke hinten rechts oben. Sie heißt [[raumdiagonale]].\n\nSie ist die längste Strecke, die in den Quader passt – zum Beispiel der längste Stab, den man in eine Schachtel legen kann.',
        zh: '一个玻璃长方体，长 4 cm，宽 3 cm，高 2 cm。红色线段 d 从左前下方的顶点穿过长方体，到达相对的右后上方顶点。它叫做[[raumdiagonale]]。\n\n它是能放进长方体的最长线段——比如能放进一个盒子的最长的棍子。',
        en: 'A glass cuboid, 4 cm long, 3 cm wide, 2 cm high. The red segment d runs from the front bottom left corner right through the cuboid to the opposite back top right corner. It is called the [[raumdiagonale]].\n\nIt is the longest segment that fits inside the cuboid – for example the longest stick you can put into a box.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie lang ist die Raumdiagonale d dieses Quaders?',
        zh: '这个长方体的体对角线 d 有多长？',
        en: 'How long is the space diagonal d of this cuboid?'
      },
      options: [
        { de: '9 cm (4 + 3 + 2)', zh: '9 cm（4 + 3 + 2）', en: '9 cm (4 + 3 + 2)' },
        { de: 'etwa 5,4 cm', zh: '约 5.4 cm', en: 'about 5.4 cm' },
        { de: 'genau 5 cm', zh: '正好 5 cm', en: 'exactly 5 cm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { hide: false, locked: ['a', 'b', 'c', 'tri'] },
      text: {
        de: 'Der Trick: erst auf dem Boden bleiben. Schalte die [[flaechendiagonale]] e des Bodens ein (blau).',
        zh: '窍门是：先留在底面上。打开底面的[[flaechendiagonale]] e（蓝色）。',
        en: 'The trick: stay on the floor first. Switch on the [[flaechendiagonale]] e of the bottom (blue).'
      },
      goal: s => s.seen.includes('face'),
      done: {
        de: 'Der Boden ist ein Rechteck 4 cm × 3 cm. Die Diagonale e teilt es in zwei rechtwinklige Dreiecke mit den Katheten 4 cm und 3 cm. Nach Pythagoras:\n\n<span class="formula">e² = 4² + 3² = 16 + 9 = 25 → e = 5 cm</span>',
        zh: '底面是 4 cm × 3 cm 的长方形。对角线 e 把它分成两个直角三角形，两条直角边是 4 cm 和 3 cm。根据勾股定理：\n\n<span class="formula">e² = 4² + 3² = 16 + 9 = 25 → e = 5 cm</span>',
        en: 'The bottom is a 4 cm × 3 cm rectangle. The diagonal e splits it into two right triangles with legs 4 cm and 3 cm. By Pythagoras:\n\n<span class="formula">e² = 4² + 3² = 16 + 9 = 25 → e = 5 cm</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: ['a', 'b', 'c'] },
      text: {
        de: 'Jetzt nach oben: Schalte das Dreieck e, c, d ein. Es steht senkrecht im Quader.',
        zh: '现在往上看：打开三角形 e、c、d。它竖直地立在长方体里。',
        en: 'Now go up: switch on the triangle e, c, d. It stands upright inside the cuboid.'
      },
      goal: s => s.seen.includes('tri'),
      done: {
        de: 'Die Kante c steht senkrecht auf dem Boden, also auch senkrecht auf e: Das Dreieck aus e, c und d ist rechtwinklig, d ist seine Hypotenuse. Noch einmal Pythagoras:\n\n<span class="formula">d² = e² + c² = 25 + 4 = 29 → d = √29 cm ≈ 5,39 cm</span>\n\nWeil e² = a² + b² ist, gilt allgemein:\n\n<span class="formula">d = √(a² + b² + c²)</span>',
        zh: '棱 c 垂直于底面，所以也垂直于 e：由 e、c、d 组成的三角形是直角三角形，d 是它的斜边。再用一次勾股定理：\n\n<span class="formula">d² = e² + c² = 25 + 4 = 29 → d = √29 cm ≈ 5.39 cm</span>\n\n因为 e² = a² + b²，一般地有：\n\n<span class="formula">d = √(a² + b² + c²)</span>',
        en: 'The edge c is perpendicular to the bottom, so it is also perpendicular to e: the triangle made of e, c and d has a right angle, and d is its hypotenuse. Pythagoras once more:\n\n<span class="formula">d² = e² + c² = 25 + 4 = 29 → d = √29 cm ≈ 5.39 cm</span>\n\nBecause e² = a² + b², in general:\n\n<span class="formula">d = √(a² + b² + c²)</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Mache aus dem Quader einen Würfel mit der Kantenlänge 4 cm und lies seine Raumdiagonale ab.',
        zh: '把长方体调成棱长 4 cm 的正方体，读出它的体对角线。',
        en: 'Turn the cuboid into a cube with 4 cm edges and read off its space diagonal.'
      },
      goal: s => s.a === 4 && s.b === 4 && s.c === 4,
      done: {
        de: 'd = √(4² + 4² + 4²) = √48 ≈ 6,93 cm. Bei jedem Würfel mit der Kante a ist d = √(3a²) = a · √3 ≈ 1,73 · a.',
        zh: 'd = √(4² + 4² + 4²) = √48 ≈ 6.93 cm。对任何棱长为 a 的正方体，d = √(3a²) = a · √3 ≈ 1.73 · a。',
        en: 'd = √(4² + 4² + 4²) = √48 ≈ 6.93 cm. For every cube with edge a, d = √(3a²) = a · √3 ≈ 1.73 · a.'
      }
    },
    {
      type: 'predict',
      sim: { a: 4, b: 3, c: 4, hide: true, locked: ['a', 'b', 'c', 'face', 'tri'] },
      text: {
        de: 'Ein Bleistift ist 6,5 cm lang (wir denken ihn uns ganz dünn). Passt er in eine geschlossene Schachtel, die innen 4 cm lang, 3 cm breit und 4 cm hoch ist?',
        zh: '一支铅笔长 6.5 cm（假设它非常细）。它能放进一个内部长 4 cm、宽 3 cm、高 4 cm 的封闭盒子里吗？',
        en: 'A pencil is 6.5 cm long (think of it as very thin). Does it fit into a closed box that is 4 cm long, 3 cm wide and 4 cm high inside?'
      },
      options: [
        { de: 'Ja – schräg durch die Schachtel passt er hinein.', zh: '能——斜着穿过盒子就能放进去。', en: 'Yes – it fits diagonally across the box.' },
        { de: 'Nein – auch schräg ist kein Platz für 6,5 cm.', zh: '不能——即使斜着放也没有 6.5 cm 的空间。', en: 'No – even diagonally there is no room for 6.5 cm.' },
        { de: 'Nur, wenn man ihn ganz gerade an eine Kante legt.', zh: '只有把它直直地靠着一条棱放才行。', en: 'Only if you lay it straight along an edge.' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { face: true, tri: true, hide: false, locked: [] },
      text: {
        de: 'Die längste Strecke in der Schachtel ist ihre Raumdiagonale: d = √(4² + 3² + 4²) = √41 ≈ 6,40 cm. Das ist weniger als 6,5 cm – der Bleistift passt nicht hinein, nicht einmal schräg.',
        zh: '盒子里最长的线段是它的体对角线：d = √(4² + 3² + 4²) = √41 ≈ 6.40 cm。这比 6.5 cm 短——铅笔放不进去，斜着也不行。',
        en: 'The longest segment in the box is its space diagonal: d = √(4² + 3² + 4²) = √41 ≈ 6.40 cm. That is less than 6.5 cm – the pencil does not fit, not even diagonally.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie lang ist die Raumdiagonale eines Quaders mit a = 2 cm, b = 3 cm, c = 6 cm?', zh: 'a = 2 cm、b = 3 cm、c = 6 cm 的长方体，体对角线有多长？', en: 'How long is the space diagonal of a cuboid with a = 2 cm, b = 3 cm, c = 6 cm?' },
          options: [{ de: '11 cm', zh: '11 cm', en: '11 cm' }, { de: '√13 cm ≈ 3,6 cm', zh: '√13 cm ≈ 3.6 cm', en: '√13 cm ≈ 3.6 cm' }, { de: '7 cm', zh: '7 cm', en: '7 cm' }],
          answer: 2,
          explain: { de: 'd = √(4 + 9 + 36) = √49 = 7 cm – zufällig genau eine ganze Zahl.', zh: 'd = √(4 + 9 + 36) = √49 = 7 cm——正好是个整数。', en: 'd = √(4 + 9 + 36) = √49 = 7 cm – which happens to be a whole number.' }
        },
        {
          q: { de: 'Wie lang ist die Raumdiagonale eines Würfels mit der Kantenlänge 1 m?', zh: '棱长 1 m 的正方体，体对角线有多长？', en: 'How long is the space diagonal of a cube with 1 m edges?' },
          options: [{ de: 'etwa 1,73 m', zh: '约 1.73 m', en: 'about 1.73 m' }, { de: 'etwa 1,41 m', zh: '约 1.41 m', en: 'about 1.41 m' }, { de: '3 m', zh: '3 m', en: '3 m' }],
          answer: 0,
          explain: { de: 'd = √(1 + 1 + 1) m = √3 m ≈ 1,73 m. (1,41 m = √2 m ist die Flächendiagonale.)', zh: 'd = √(1 + 1 + 1) m = √3 m ≈ 1.73 m。（1.41 m = √2 m 是面对角线。）', en: 'd = √(1 + 1 + 1) m = √3 m ≈ 1.73 m. (1.41 m = √2 m is the face diagonal.)' }
        },
        {
          q: { de: 'Ein Schuhkarton ist innen 30 cm lang, 20 cm breit und 10 cm hoch. Wie lang darf ein (dünner) Stab höchstens sein, damit er hineinpasst?', zh: '一个鞋盒内部长 30 cm、宽 20 cm、高 10 cm。一根（很细的）棍子最长多少才能放进去？', en: 'A shoebox is 30 cm long, 20 cm wide and 10 cm high inside. What is the longest (thin) stick that fits?' },
          options: [{ de: 'etwa 36,1 cm', zh: '约 36.1 cm', en: 'about 36.1 cm' }, { de: 'etwa 37,4 cm', zh: '约 37.4 cm', en: 'about 37.4 cm' }, { de: '60 cm', zh: '60 cm', en: '60 cm' }],
          answer: 1,
          explain: { de: 'd = √(900 + 400 + 100) cm = √1400 cm ≈ 37,4 cm. (36,1 cm ist nur die Diagonale des Bodens.)', zh: 'd = √(900 + 400 + 100) cm = √1400 cm ≈ 37.4 cm。（36.1 cm 只是底面的对角线。）', en: 'd = √(900 + 400 + 100) cm = √1400 cm ≈ 37.4 cm. (36.1 cm is only the diagonal of the bottom.)' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { a: 4, b: 3, c: 2, face: true, tri: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[flaechendiagonale]] des Bodens: e = √(a² + b²).</li><li>Die [[raumdiagonale]] ist die Hypotenuse des rechtwinkligen Dreiecks aus e und der Höhe c.</li><li>d = √(a² + b² + c²); beim Würfel d = a · √3.</li><li>Die Raumdiagonale ist die längste Strecke, die in einen Quader passt.</li></ul>',
        zh: '**小结**\n\n<ul><li>底面的[[flaechendiagonale]]：e = √(a² + b²)。</li><li>[[raumdiagonale]]是由 e 和高 c 组成的直角三角形的斜边。</li><li>d = √(a² + b² + c²)；正方体 d = a · √3。</li><li>体对角线是长方体里能放下的最长线段。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[flaechendiagonale]] of the bottom: e = √(a² + b²).</li><li>The [[raumdiagonale]] is the hypotenuse of the right triangle formed by e and the height c.</li><li>d = √(a² + b² + c²); for a cube d = a · √3.</li><li>The space diagonal is the longest segment that fits inside a cuboid.</li></ul>'
      }
    }
  ]
});
