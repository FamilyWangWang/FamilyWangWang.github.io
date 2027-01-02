/* MK-C10 · Die Winkelhalbierende teilt gerecht / 角平分线怎样分对边 / The angle bisector divides fairly */
Lab.lesson({
  id: 'MK-C10',
  requires: [{ src: 'sims/halbierer3d.js', module: true }],
  sim: () => Sims.halbierer3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { c: 6, b: 3, w: 80, f: 30, lot: false },
      text: {
        de: 'Vom Punkt A aus läuft ein Strahl durch das Dreieck und trifft die Seite BC in D. Er teilt BC in zwei Stücke: **BD** (blau) und **DC** (rot).\n\nDie Seite AB ist 6 lang, AC ist 3. Drehe den Strahl und beobachte das Verhältnis BD : DC.',
        zh: '从点 A 出发的射线穿过三角形，交边 BC 于 D，把 BC 分成两段：**BD**（蓝）和 **DC**（红）。\n\nAB 长 6，AC 长 3。转动射线，观察 BD : DC。',
        en: 'From point A a ray runs through the triangle and meets the side BC at D. It divides BC into two pieces: **BD** (blue) and **DC** (red).\n\nThe side AB is 6 long, AC is 3. Turn the ray and watch the ratio BD : DC.'
      }
    },
    {
      type: 'predict',
      sim: { c: 6, b: 3, w: 80, f: 50, hide: true, locked: ['c', 'b', 'w', 'f', 'lot'] },
      text: {
        de: 'Der Strahl halbiert jetzt den **Winkel** bei A. In welchem Verhältnis teilt er die Seite BC?',
        zh: '现在射线平分 A 处的**角**。它按什么比分 BC？',
        en: 'The ray now halves the **angle** at A. In which ratio does it divide the side BC?'
      },
      options: [
        { de: 'BD : DC = 1 : 1, denn er halbiert ja', zh: 'BD : DC = 1 : 1，因为它是平分线', en: 'BD : DC = 1 : 1, because it halves' },
        { de: 'BD : DC = 2 : 1, wie AB : AC', zh: 'BD : DC = 2 : 1，与 AB : AC 相同', en: 'BD : DC = 2 : 1, like AB : AC' },
        { de: 'BD : DC = 4 : 1', zh: 'BD : DC = 4 : 1', en: 'BD : DC = 4 : 1' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { c: 6, b: 3, w: 80, f: 30, lot: false, reset: true },
      text: {
        de: 'Stelle die Winkelhalbierende ein (Anteil 50 %). Verändere danach den **Winkel** bei A mindestens zweimal. Was passiert mit dem Verhältnis?',
        zh: '把射线调成角平分线（比例 50 %）。然后至少改变两次 A 处的**角**。比值会怎样？',
        en: 'Set the angle bisector (share 50 %). After that change the **angle** at A at least twice. What happens to the ratio?'
      },
      goal: s => s.seen.filter(x => x.startsWith('h:6:3:')).length >= 3,
      done: {
        de: 'Die Längen BD und DC ändern sich, das Verhältnis bleibt **2 : 1**. Es hängt nur von den Seiten AB und AC ab.\n\nDie längere Seite bekommt das längere Stück.',
        zh: 'BD 和 DC 的长度会变，比值却始终是 **2 : 1**。它只取决于 AB 和 AC。\n\n较长的边得到较长的一段。',
        en: 'The lengths BD and DC change, the ratio stays **2 : 1**. It depends only on the sides AB and AC.\n\nThe longer side gets the longer piece.'
      }
    },
    {
      type: 'task',
      sim: { c: 7, b: 4, w: 80, f: 30, lot: true, reset: true },
      text: {
        de: 'Jetzt zum Beweis. Die grünen Strecken sind die **Abstände** von D zu den Seiten AB und AC. Drehe den Strahl, bis beide gleich lang sind.',
        zh: '现在来证明。绿色线段是 D 到边 AB 和 AC 的**距离**。转动射线，直到两段一样长。',
        en: 'Now for the proof. The green lines are the **distances** of D from the sides AB and AC. Turn the ray until both are equally long.'
      },
      goal: s => s.seen.includes('lot:50'),
      done: {
        de: 'Genau auf der Winkelhalbierenden sind beide Abstände gleich. Man kann das halbe Dreieck ja an ihr umklappen.\n\nDamit haben die Dreiecke ABD und ADC gleiche **Höhen** auf die Grundseiten AB und AC.',
        zh: '恰好在角平分线上，两个距离相等：沿着它折过去就重合。\n\n所以三角形 ABD 和 ADC 在底边 AB、AC 上的**高**相等。',
        en: 'Exactly on the angle bisector both distances are equal. You can fold the half triangle over along it.\n\nSo the triangles ABD and ADC have equal **heights** on the bases AB and AC.'
      }
    },
    {
      type: 'explain',
      sim: { c: 7, b: 4, w: 80, f: 50, lot: true },
      text: {
        de: '**Rechne dieselben Flächen auf zwei Arten:**\n\n1. Grundseiten **AB und AC**, gleiche Höhen (grün): Die Flächen verhalten sich wie AB : AC.\n2. Grundseiten **BD und DC**, gemeinsame Höhe von A aus: Die Flächen verhalten sich wie BD : DC.\n\nEs sind dieselben zwei Dreiecke, also gilt **BD : DC = AB : AC**. Doppelt gezählt, schon bewiesen.',
        zh: '**用两种方法算同样的面积：**\n\n1. 以 **AB 和 AC** 为底，高相等（绿色）：面积之比是 AB : AC。\n2. 以 **BD 和 DC** 为底，从 A 引出的高相同：面积之比是 BD : DC。\n\n是同样的两个三角形，所以 **BD : DC = AB : AC**。算两次，就证完了。',
        en: '**Calculate the same areas in two ways:**\n\n1. Bases **AB and AC**, equal heights (green): the areas are in the ratio AB : AC.\n2. Bases **BD and DC**, common height from A: the areas are in the ratio BD : DC.\n\nThey are the same two triangles, so **BD : DC = AB : AC**. Counted twice and already proved.'
      }
    },
    {
      type: 'predict',
      sim: { c: 8, b: 4, w: 60, f: 50, hide: true, locked: ['c', 'b', 'w', 'f', 'lot'] },
      text: {
        de: 'In einem Dreieck ist AB = 8 und AC = 4, und BC ist **9** lang. Die Winkelhalbierende von A trifft BC in D. Wie lang ist BD? (Das Bild zeigt ein anderes Dreieck mit denselben zwei Seiten.)',
        zh: '一个三角形中，AB = 8，AC = 4，BC 长 **9**。A 的角平分线交 BC 于 D。BD 有多长？（图中是另一个三角形，只有这两条边相同。）',
        en: 'In a triangle AB = 8 and AC = 4, and BC is **9** long. The bisector of the angle at A meets BC at D. How long is BD? (The picture shows another triangle with the same two sides.)'
      },
      options: [{ de: '4,5', zh: '4.5', en: '4.5' }, { de: '8', zh: '8', en: '8' }, { de: '6', zh: '6', en: '6' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { c: 6, b: 3, w: 80, f: 50, lot: false, reset: true },
      text: {
        de: 'Suche Seiten AB und AC so, dass die Winkelhalbierende die Seite BC im Verhältnis **3 : 4** teilt, also BD : DC = 0,75.',
        zh: '找出 AB 和 AC，使角平分线把 BC 分成 **3 : 4**，即 BD : DC = 0.75。',
        en: 'Look for sides AB and AC so that the angle bisector divides the side BC in the ratio **3 : 4**, so BD : DC = 0.75.'
      },
      goal: s => s.seen.some(x => x.startsWith('h:3:4:') || x.startsWith('h:6:8:')),
      done: {
        de: '3 und 4 passen, 6 und 8 ebenso. Nur das **Verhältnis** zählt.\n\nSind AB und AC gleich lang, teilt die Winkelhalbierende BC genau in der Mitte. Nur dann.',
        zh: '3 和 4 可以，6 和 8 也可以。重要的只是**比值**。\n\n如果 AB 与 AC 一样长，角平分线就正好平分 BC。只有这时才是。',
        en: '3 and 4 fit, 6 and 8 as well. Only the **ratio** counts.\n\nIf AB and AC are equally long, the angle bisector divides BC exactly in the middle. Only then.'
      }
    },
    {
      type: 'explain',
      sim: { c: 5, b: 8, w: 100, f: 50, lot: true },
      text: {
        de: '**So benutzt du den Satz:**\n\n1. Taucht in einer Aufgabe eine Winkelhalbierende auf, schreibe sofort das Seitenverhältnis hin.\n2. Kennst du alle drei Seiten, findest du BD und DC durch **Aufteilen**: BC in AB + AC gleiche Teile zerlegen.\n3. Sollst du zeigen, dass eine Gerade die Winkelhalbierende **ist**, genügt es, das Verhältnis zu prüfen. Auch die Umkehrung gilt.',
        zh: '**这样使用这个定理：**\n\n1. 题目里出现角平分线，就马上写出边的比。\n2. 知道三条边时，用**按比分配**求 BD 和 DC：把 BC 分成 AB + AC 份。\n3. 要证明某条线**是**角平分线，只要检验这个比。逆命题也成立。',
        en: '**This is how to use the theorem:**\n\n1. If an angle bisector occurs in a problem, write down the ratio of the sides at once.\n2. If you know all three sides, you find BD and DC by **sharing**: divide BC into AB + AC equal parts.\n3. If you are to show that a line **is** the angle bisector, it is enough to check the ratio. The converse holds too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'AB = 10 cm, AC = 6 cm, BC = 8 cm. Wie lang ist DC, wenn AD den Winkel bei A halbiert?',
            zh: 'AB = 10 cm，AC = 6 cm，BC = 8 cm。AD 平分 A 处的角，DC 有多长？',
            en: 'AB = 10 cm, AC = 6 cm, BC = 8 cm. How long is DC if AD halves the angle at A?'
          },
          options: [{ de: '3 cm', zh: '3 cm', en: '3 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }, { de: '5 cm', zh: '5 cm', en: '5 cm' }],
          answer: 0,
          explain: {
            de: '8 cm in 16 Teile: 0,5 cm je Teil. DC = 6 · 0,5 = 3 cm, BD = 5 cm.',
            zh: '8 cm 分成 16 份，每份 0.5 cm。DC = 6 × 0.5 = 3 cm，BD = 5 cm。',
            en: '8 cm into 16 parts: 0.5 cm per part. DC = 6 · 0.5 = 3 cm, BD = 5 cm.'
          }
        },
        {
          q: {
            de: 'Die Winkelhalbierende von A trifft BC in der **Mitte**. Was folgt daraus?',
            zh: 'A 的角平分线交 BC 于**中点**。由此可知什么？',
            en: 'The bisector of the angle at A meets BC in the **middle**. What follows from this?'
          },
          options: [
            { de: 'Der Winkel bei A ist 90°.', zh: 'A 处的角是 90°。', en: 'The angle at A is 90°.' },
            { de: 'Das Dreieck ist gleichseitig.', zh: '三角形是等边的。', en: 'The triangle is equilateral.' },
            { de: 'AB und AC sind gleich lang.', zh: 'AB 与 AC 一样长。', en: 'AB and AC are equally long.' }
          ],
          answer: 2,
          explain: {
            de: 'BD : DC = 1 : 1, also AB : AC = 1 : 1. Über BC weiß man nichts.',
            zh: 'BD : DC = 1 : 1，所以 AB : AC = 1 : 1。关于 BC 什么也不知道。',
            en: 'BD : DC = 1 : 1, so AB : AC = 1 : 1. Nothing is known about BC.'
          }
        },
        {
          q: {
            de: 'Warum sind die Abstände von D zu AB und AC gleich, wenn D auf der Winkelhalbierenden liegt?',
            zh: '如果 D 在角平分线上，为什么它到 AB 和 AC 的距离相等？',
            en: 'Why are the distances of D from AB and AC equal if D lies on the angle bisector?'
          },
          options: [
            { de: 'weil D auf BC liegt', zh: '因为 D 在 BC 上', en: 'because D lies on BC' },
            {
              de: 'weil die Figur beim Umklappen an AD auf sich selbst fällt',
              zh: '因为沿 AD 翻折时，两条边所在的射线重合',
              en: 'because the two rays fall on each other when folded along AD'
            },
            { de: 'weil AB und AC gleich lang sind', zh: '因为 AB 与 AC 一样长', en: 'because AB and AC are equally long' }
          ],
          answer: 1,
          explain: {
            de: 'Die Strahlen AB und AC tauschen dabei ihre Plätze, D bleibt liegen.',
            zh: '射线 AB 与 AC 互换位置，D 不动。',
            en: 'The rays AB and AC swap places, D stays where it is.'
          }
        },
        {
          q: {
            de: 'Das Dreieck ABD hat die Fläche 20, und AB : AC = 5 : 3. AD halbiert den Winkel bei A. Wie groß ist das **ganze** Dreieck ABC?',
            zh: '三角形 ABD 的面积是 20，AB : AC = 5 : 3，AD 平分 A 处的角。**整个**三角形 ABC 的面积是多少？',
            en: 'The triangle ABD has the area 20, and AB : AC = 5 : 3. AD halves the angle at A. How large is the **whole** triangle ABC?'
          },
          options: [{ de: '40', zh: '40', en: '40' }, { de: '32', zh: '32', en: '32' }, { de: '28', zh: '28', en: '28' }],
          answer: 1,
          explain: { de: 'ADC = 20 : 5 · 3 = 12, zusammen 32.', zh: 'ADC = 20 ÷ 5 × 3 = 12，合计 32。', en: 'ADC = 20 : 5 · 3 = 12, together 32.' }
        }
      ]
    }
  ]
});
