/* A-D04 · Rotationskörper / 旋转体 / Solids of revolution */
Lab.lesson({
  id: 'A-D04',
  requires: [{ src: 'sims/lathe3d.js', module: true }],
  sim: () => Sims.lathe3d({ shape: 'kegel' }),
  steps: [
    {
      type: 'explain',
      sim: { shape: 'kegel', turned: false, discs: false, n: 4, reset: true, locked: ['shape', 'turn', 'discs', 'n'] },
      text: {
        de: 'Die Fläche unter f(x) = x/2 von x = 0 bis x = 4 ist ein rechtwinkliges Dreieck. Es steht senkrecht auf einer Achse – der x-Achse.\n\nDreht man eine Fläche einmal ganz um die x-Achse, überstreicht sie einen Körper: einen [[rotationskoerper]]. Jeder Punkt der Randkurve läuft dabei auf einem Kreis mit dem Radius f(x).',
        zh: 'f(x) = x/2 从 x = 0 到 x = 4 下方的面积是一个直角三角形。它竖立在一根轴上——x 轴。\n\n把一块面积绕 x 轴转一整圈，它扫过的空间就是一个立体：[[rotationskoerper]]。边界曲线上的每个点都沿着半径为 f(x) 的圆运动。',
        en: 'The area under f(x) = x/2 from x = 0 to x = 4 is a right triangle. It stands upright on an axis – the x-axis.\n\nIf an area is turned once all the way around the x-axis, it sweeps out a solid: a [[rotationskoerper]]. Every point of the edge curve moves on a circle with the radius f(x).'
      }
    },
    {
      type: 'task',
      sim: { shape: 'kegel', turned: false, discs: false, locked: ['shape', 'discs', 'n'] },
      text: {
        de: 'Drehe das Dreieck einmal um die x-Achse.',
        zh: '把这个三角形绕 x 轴转一圈。',
        en: 'Turn the triangle once around the x-axis.'
      },
      goal: s => s.seen.includes('rot:kegel'),
      done: {
        de: 'Es entsteht ein [[kegel]] mit dem Radius r = 2 und der Höhe h = 4. Die Formel kennst du: V = ⅓ · π · r² · h = ⅓ · π · 4 · 4 = 16π/3 ≈ 16,76. Aber woher kommt das Drittel?',
        zh: '得到一个[[kegel]]，半径 r = 2，高 h = 4。公式你学过：V = ⅓ · π · r² · h = ⅓ · π · 4 · 4 = 16π/3 ≈ 16.76。可是这个三分之一是从哪里来的？',
        en: 'It makes a [[kegel]] with the radius r = 2 and the height h = 4. You know the formula: V = ⅓ · π · r² · h = ⅓ · π · 4 · 4 = 16π/3 ≈ 16.76. But where does the third come from?'
      }
    },
    {
      type: 'explain',
      sim: { shape: 'kegel', turned: true, discs: true, n: 4, locked: ['shape', 'turn', 'discs', 'n'] },
      text: {
        de: 'Wie bei der Untersumme schneiden wir den Körper in n gleich dicke Scheiben. Jede Scheibe ist fast ein flacher [[zylinder]]: Radius f(xᵢ) am linken Rand, Dicke Δx = 4/n. Ihr Volumen ist\n\n**π · f(xᵢ)² · Δx**\n\nAlle Scheiben zusammen ergeben eine Näherung für das [[volumen]] des Körpers – etwas zu klein, weil die Scheiben innen liegen.',
        zh: '就像下和那样，我们把立体切成 n 片同样厚的圆片。每一片几乎就是一个扁平的[[zylinder]]：半径是左端的 f(xᵢ)，厚度 Δx = 4/n。它的体积是\n\n**π · f(xᵢ)² · Δx**\n\n所有圆片加起来，就是立体[[volumen]]的一个近似值——稍微偏小，因为圆片都在立体内部。',
        en: 'As with the lower sum, we cut the solid into n discs of equal thickness. Every disc is almost a flat [[zylinder]]: radius f(xᵢ) at the left end, thickness Δx = 4/n. Its volume is\n\n**π · f(xᵢ)² · Δx**\n\nAll discs together give an approximation of the [[volumen]] of the solid – a little too small, because the discs lie inside.'
      }
    },
    {
      type: 'task',
      sim: { shape: 'kegel', turned: true, discs: true, n: 4, locked: ['shape', 'turn', 'discs'] },
      text: {
        de: 'Erhöhe die Anzahl der Scheiben bis n = 32 und beobachte die Summe.',
        zh: '把圆片数一直加到 n = 32，观察总和的变化。',
        en: 'Increase the number of discs up to n = 32 and watch the sum.'
      },
      goal: s => s.seen.includes('n:kegel:32'),
      done: {
        de: 'Die Summen: 11,00 → 13,74 → 15,22 → 15,98. Sie nähern sich 16,76. Im [[grenzwert]] wird aus der Summe ein [[integral]]:\n\n**V = π · ∫₀⁴ f(x)² dx = π · ∫₀⁴ x²/4 dx = π/4 · 4³/3 = 16π/3**\n\nDas Drittel kommt also von ∫ x² dx = b³/3 – derselben Formel wie bei der Fläche unter der Parabel.',
        zh: '总和依次是：11.00 → 13.74 → 15.22 → 15.98。它们趋近 16.76。取[[grenzwert]]时，求和变成[[integral]]：\n\n**V = π · ∫₀⁴ f(x)² dx = π · ∫₀⁴ x²/4 dx = π/4 · 4³/3 = 16π/3**\n\n所以三分之一来自 ∫ x² dx = b³/3——和抛物线下方面积用的是同一个公式。',
        en: 'The sums: 11.00 → 13.74 → 15.22 → 15.98. They approach 16.76. In the [[grenzwert]] the sum becomes an [[integral]]:\n\n**V = π · ∫₀⁴ f(x)² dx = π · ∫₀⁴ x²/4 dx = π/4 · 4³/3 = 16π/3**\n\nSo the third comes from ∫ x² dx = b³/3 – the same formula as for the area under the parabola.'
      }
    },
    {
      type: 'predict',
      sim: { shape: 'kegel', turned: true, discs: false, n: 4, locked: ['shape', 'turn', 'discs', 'n'] },
      text: {
        de: 'Ein Zylinder mit r = 2 und h = 4 hat V = π · 2² · 4 = 16π. Der Kegel mit denselben Maßen ist ⅓ davon. Jetzt drehen wir f(x) = √x (auch r = 2, h = 4) – es entsteht ein bauchiges **Paraboloid**. Welcher Anteil des Zylinders ist es?',
        zh: '半径 r = 2、高 h = 4 的圆柱体积是 V = π · 2² · 4 = 16π。同样尺寸的圆锥是它的 ⅓。现在旋转 f(x) = √x（也是 r = 2，h = 4）——得到一个鼓鼓的**抛物面体**。它是圆柱的几分之几？',
        en: 'A cylinder with r = 2 and h = 4 has V = π · 2² · 4 = 16π. The cone with the same measurements is ⅓ of it. Now we turn f(x) = √x (also r = 2, h = 4) – it makes a bulging **paraboloid**. Which fraction of the cylinder is it?'
      },
      options: [
        { de: '⅓, wie beim Kegel', zh: '⅓，和圆锥一样', en: '⅓, like the cone' },
        { de: '½', zh: '½', en: '½' },
        { de: '⅔', zh: '⅔', en: '⅔' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { shape: 'para', turned: false, discs: false, n: 8, locked: ['n'] },
      text: {
        de: 'Drehe das Paraboloid und den Zylinder und vergleiche die Volumen. Die Scheiben darfst du dazuschalten.',
        zh: '分别旋转出抛物面体和圆柱，比较它们的体积。也可以打开圆片看看。',
        en: 'Turn the paraboloid and the cylinder and compare the volumes. You may switch on the discs.'
      },
      goal: s => s.seen.includes('rot:para') && s.seen.includes('rot:zyl'),
      done: {
        de: 'Paraboloid: V = π · ∫₀⁴ (√x)² dx = π · ∫₀⁴ x dx = π · 8 ≈ 25,13. Zylinder: 16π ≈ 50,27. Das Paraboloid ist **genau die Hälfte** des Zylinders.\n\nKegel ⅓, Paraboloid ½, Zylinder 1 – je bauchiger die Randkurve, desto größer der Anteil.',
        zh: '抛物面体：V = π · ∫₀⁴ (√x)² dx = π · ∫₀⁴ x dx = π · 8 ≈ 25.13。圆柱：16π ≈ 50.27。抛物面体**正好是圆柱的一半**。\n\n圆锥 ⅓，抛物面体 ½，圆柱 1——边界曲线越鼓，占的比例越大。',
        en: 'Paraboloid: V = π · ∫₀⁴ (√x)² dx = π · ∫₀⁴ x dx = π · 8 ≈ 25.13. Cylinder: 16π ≈ 50.27. The paraboloid is **exactly half** of the cylinder.\n\nCone ⅓, paraboloid ½, cylinder 1 – the more the edge curve bulges, the larger the fraction.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Volumen hat eine dünne Scheibe mit dem Radius r und der Dicke Δx?', zh: '半径为 r、厚度为 Δx 的薄圆片，体积是多少？', en: 'What is the volume of a thin disc with the radius r and the thickness Δx?' },
          options: [{ de: '2 · π · r · Δx', zh: '2 · π · r · Δx', en: '2 · π · r · Δx' }, { de: 'π · r² · Δx', zh: 'π · r² · Δx', en: 'π · r² · Δx' }, { de: 'r² · Δx', zh: 'r² · Δx', en: 'r² · Δx' }],
          answer: 1,
          explain: { de: 'Eine Scheibe ist ein flacher Zylinder: Kreisfläche π · r² mal Dicke Δx.', zh: '圆片就是扁平的圆柱：圆面积 π · r² 乘以厚度 Δx。', en: 'A disc is a flat cylinder: circle area π · r² times thickness Δx.' }
        },
        {
          q: { de: 'Die Fläche unter f(x) = 1 von 0 bis 5 wird um die x-Achse gedreht. Welches Volumen hat der Körper?', zh: '把 f(x) = 1 从 0 到 5 下方的面积绕 x 轴旋转。所得立体的体积是多少？', en: 'The area under f(x) = 1 from 0 to 5 is turned around the x-axis. What is the volume of the solid?' },
          options: [{ de: '5π', zh: '5π', en: '5π' }, { de: '25π', zh: '25π', en: '25π' }, { de: '10π', zh: '10π', en: '10π' }],
          answer: 0,
          explain: { de: 'Es entsteht ein Zylinder mit r = 1 und h = 5: V = π · 1² · 5 = 5π. Mit dem Integral: π · ∫₀⁵ 1² dx = 5π.', zh: '得到一个 r = 1、h = 5 的圆柱：V = π · 1² · 5 = 5π。用积分算：π · ∫₀⁵ 1² dx = 5π。', en: 'It makes a cylinder with r = 1 and h = 5: V = π · 1² · 5 = 5π. With the integral: π · ∫₀⁵ 1² dx = 5π.' }
        },
        {
          q: { de: 'Die Fläche unter f(x) = x/2 von 0 bis 6 wird um die x-Achse gedreht. Wie groß ist das Volumen?', zh: '把 f(x) = x/2 从 0 到 6 下方的面积绕 x 轴旋转。体积是多少？', en: 'The area under f(x) = x/2 from 0 to 6 is turned around the x-axis. What is the volume?' },
          options: [{ de: '54π', zh: '54π', en: '54π' }, { de: '36π', zh: '36π', en: '36π' }, { de: '18π', zh: '18π', en: '18π' }],
          answer: 2,
          explain: { de: 'V = π · ∫₀⁶ x²/4 dx = π/4 · 6³/3 = π/4 · 72 = 18π. Probe: Kegel mit r = 3, h = 6: ⅓ · π · 9 · 6 = 18π.', zh: 'V = π · ∫₀⁶ x²/4 dx = π/4 · 6³/3 = π/4 · 72 = 18π。验证：r = 3、h = 6 的圆锥：⅓ · π · 9 · 6 = 18π。', en: 'V = π · ∫₀⁶ x²/4 dx = π/4 · 6³/3 = π/4 · 72 = 18π. Check: cone with r = 3, h = 6: ⅓ · π · 9 · 6 = 18π.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { shape: 'para', turned: true, discs: true, n: 16, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Dreht man die Fläche unter f um die x-Achse, entsteht ein [[rotationskoerper]].</li><li>Man zerlegt ihn in dünne Scheiben mit dem Volumen π · f(xᵢ)² · Δx.</li><li>Im Grenzwert: V = π · ∫ₐᵇ f(x)² dx.</li><li>Gleicher Radius r und gleiche Höhe h: Kegel ⅓, Paraboloid ½ des Zylinders.</li></ul>',
        zh: '**小结**\n\n<ul><li>把 f 下方的面积绕 x 轴旋转，得到一个[[rotationskoerper]]。</li><li>把它分成体积为 π · f(xᵢ)² · Δx 的薄圆片。</li><li>取极限：V = π · ∫ₐᵇ f(x)² dx。</li><li>半径 r 和高 h 相同时：圆锥是圆柱的 ⅓，抛物面体是 ½。</li></ul>',
        en: '**Summary**\n\n<ul><li>Turning the area under f around the x-axis makes a [[rotationskoerper]].</li><li>It is cut into thin discs with the volume π · f(xᵢ)² · Δx.</li><li>In the limit: V = π · ∫ₐᵇ f(x)² dx.</li><li>Same radius r and same height h: the cone is ⅓, the paraboloid ½ of the cylinder.</li></ul>'
      }
    }
  ]
});
