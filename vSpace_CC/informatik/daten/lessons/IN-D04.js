/* IN-D04 · Der Octree: Kästen in Kästen / 八叉树：盒子里的盒子 / The octree: boxes in boxes */
Lab.lesson({
  id: 'IN-D04',
  requires: [{ src: 'sims/okt3d.js', module: true }],
  sim: () => Sims.okt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'suche', q: 1, b: false, reset: true, locked: ['q', 'b'] },
      text: {
        de: 'Dein Raumschiff schwebt zwischen 200 Sternen. Welcher ist der **nächste**? Der einfache Weg: alle 200 Abstände ausrechnen. Bei 200 geht das. Ein Sternkatalog hat aber fast **zwei Milliarden** Einträge.\n\nIn einer Reihe von Zahlen halbiert die [[binaersuche|binäre Suche]] immer wieder. Geht so etwas auch im **Raum**?',
        zh: '你的飞船飘在 200 颗星之间。哪一颗**最近**？简单的办法是算出全部 200 个距离。200 个还行，可是一份星表有将近**二十亿**个条目。\n\n在一列数里，[[binaersuche|二分查找]]一次次减半。在**空间**里也能这样吗？',
        en: 'Your spaceship floats among 200 stars. Which is the **nearest**? The simple way: work out all 200 distances. With 200 that is possible. But a star catalogue has almost **two billion** entries.\n\nIn a row of numbers [[binaersuche|binary search]] halves again and again. Does this work in **space** too?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teilen', t: 0, hide: true, reset: true, locked: ['t'] },
      text: {
        de: 'Man teilt den Würfel in jeder der drei Richtungen in der Mitte. Wie viele kleine Würfel entstehen?',
        zh: '把立方体在三个方向上都从中间切开，会得到多少个小立方体？',
        en: 'The cube is divided in the middle in each of the three directions. How many small cubes arise?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }, { de: '9', zh: '9', en: '9' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'teilen', t: 0, reset: true },
      text: {
        de: 'Teile bis zur Tiefe 4. Ein Kasten wird nur dann weiter geteilt, wenn **mehr als 4** Sterne darin sind.',
        zh: '分割到第 4 层。只有当盒子里有**多于 4 颗**星时才继续分割。',
        en: 'Divide down to depth 4. A box is divided further only if there are **more than 4** stars in it.'
      },
      goal: s => [1, 2, 3, 4].every(i => s.seen.includes('t:' + i)),
      done: {
        de: 'Bei Tiefe 4 sind es 211 Kästen. Würde man stur alles teilen, wären es 8⁴ = 4096, und fast alle leer. Der Baum wird nur dort fein, wo wirklich etwas ist. Er heißt **Octree**, vom griechischen Wort für acht.',
        zh: '第 4 层有 211 个盒子。如果死板地全部分割，会有 8⁴ = 4096 个，而且几乎都是空的。这棵树只在真正有东西的地方变细。它叫**八叉树**（Octree），名字来自希腊语的“八”。',
        en: 'At depth 4 there are 211 boxes. If everything were divided stubbornly, there would be 8⁴ = 4096, almost all of them empty. The tree becomes fine only where there really is something. It is called an **octree**, from the Greek word for eight.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'suche', q: 1, b: true, reset: true, locked: ['b'] },
      text: {
        de: 'Suche mit Kästen. Das Programm beginnt im nächsten Kasten. Es überspringt jeden, der **weiter weg** ist als der beste Stern bisher. Besuche alle sechs Orte.',
        zh: '用盒子查找。程序从最近的盒子开始，凡是比目前最好的星**更远**的盒子一律跳过。走遍六个位置。',
        en: 'Search with boxes. The program starts in the nearest box. It skips every box that is **further away** than the best star so far. Visit all six places.'
      },
      goal: s => [1, 2, 3, 4, 5, 6].every(i => s.seen.includes(`q:${i}1`)),
      done: {
        de: 'Statt 200 Sternen prüft es nur 3 bis 21. Und das Ergebnis ist **garantiert** richtig: In einem übersprungenen Kasten kann kein näherer Stern liegen, denn schon die Kastenwand ist weiter entfernt.',
        zh: '它只检查 3 到 21 颗星，而不是 200 颗。而且结果**保证**正确：被跳过的盒子里不可能有更近的星，因为连盒壁都更远。',
        en: 'Instead of 200 stars it checks only 3 to 21. And the result is **guaranteed** to be right: in a skipped box there cannot be a nearer star, because even the wall of the box is further away.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mauer', m: 20, hide: true, reset: true, locked: ['m'] },
      text: {
        de: 'Bei einer Million Sternen (2²⁰) braucht die Suche mit Kästen etwa 53 Schritte. Wie viele sind es bei **einer Milliarde** (2³⁰)?',
        zh: '一百万颗星（2²⁰）时，用盒子查找约需 53 步。**十亿**颗（2³⁰）时要多少步？',
        en: 'With a million stars (2²⁰) the search with boxes needs about 53 steps. How many are there with **a billion** (2³⁰)?'
      },
      options: [
        { de: 'etwa 80', zh: '约 80 步', en: 'about 80' },
        { de: 'etwa 5300', zh: '约 5300 步', en: 'about 5300' },
        { de: 'etwa 53 000', zh: '约 53 000 步', en: 'about 53,000' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'mauer', m: 6, reset: true },
      text: { de: 'Vergleiche 2²⁰ und 2³⁰.', zh: '比较 2²⁰ 和 2³⁰。', en: 'Compare 2²⁰ and 2³⁰.' },
      goal: s => s.seen.includes('m:20') && s.seen.includes('m:30'),
      done: {
        de: 'Tausendmal so viele Sterne, aber nur 27 Schritte mehr! Jede Teilung lässt höchstens ein Achtel übrig, wenn die Sterne gleichmäßig verteilt sind. Mit drei Teilungen mehr hat man also schon 8³ = 512-mal so viele Sterne im Griff.',
        zh: '星星多到一千倍，却只多 27 步！如果星星分布均匀，每分一次就只剩八分之一。多分三次，就能多应付 8³ = 512 倍的星星。',
        en: 'A thousand times as many stars but only 27 more steps! Every division leaves only an eighth if the stars are spread evenly. So with three more divisions you have 8³ = 512 times as many stars under control.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Bei einem flachen Bild teilt man nur in zwei Richtungen. Wie viele Teile entstehen bei jeder Teilung?',
            zh: '对平面图像只在两个方向上切分。每次分成几块？',
            en: 'With a flat picture you divide in only two directions. How many parts arise in each division?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '8', zh: '8', en: '8' }, { de: '4', zh: '4', en: '4' }],
          answer: 2,
          explain: { de: '2 · 2 = 4. Dieser Baum heißt Quadtree.', zh: '2 · 2 = 4。这种树叫四叉树。', en: '2 · 2 = 4. This tree is called a quadtree.' }
        },
        {
          q: {
            de: 'Der beste Stern bisher ist 3 Lichtjahre entfernt. Welchen Kasten darf man überspringen?',
            zh: '目前最好的星距离 3 光年。可以跳过哪个盒子？',
            en: 'The best star so far is 3 light years away. Which box may be skipped?'
          },
          options: [
            { de: 'einen, dessen nächste Wand 4 Lichtjahre entfernt ist', zh: '最近的盒壁在 4 光年外的盒子', en: 'one whose nearest wall is 4 light years away' },
            { de: 'einen, dessen nächste Wand 2 Lichtjahre entfernt ist', zh: '最近的盒壁在 2 光年外的盒子', en: 'one whose nearest wall is 2 light years away' },
            { de: 'keinen', zh: '一个也不行', en: 'none' }
          ],
          answer: 0,
          explain: { de: 'Alles darin ist mindestens 4 Lichtjahre weg.', zh: '里面的一切至少在 4 光年外。', en: 'Everything in it is at least 4 light years away.' }
        },
        {
          q: {
            de: 'Ein Würfel mit 1 km Kantenlänge wird zehnmal geteilt. Wie groß ist ein Kästchen dann etwa?',
            zh: '边长 1 km 的立方体分割十次后，小盒子大约多大？',
            en: 'A cube with an edge of 1 km is divided ten times. About how large is a small box then?'
          },
          options: [{ de: '100 m', zh: '100 m', en: '100 m' }, { de: '1 m', zh: '1 m', en: '1 m' }, { de: '1 mm', zh: '1 mm', en: '1 mm' }],
          answer: 1,
          explain: { de: 'Die Kante halbiert sich zehnmal: 1000 m / 1024 ≈ 1 m.', zh: '边长减半十次：1000 m / 1024 ≈ 1 m。', en: 'The edge is halved ten times: 1000 m / 1024 ≈ 1 m.' }
        }
      ]
    }
  ]
});
