/* IN-D04 · Wissen: Octree: Suchen im Raum */
Lab.deep({
  id: 'IN-D04',
  lead: {
    de: 'Ein [[octree|Octree]] teilt den Raum in acht gleich große Würfel, und jeden Würfel wieder in acht, aber nur dort, wo viel los ist. Wer dann den nächsten Punkt sucht, darf ganze Kästen überspringen, die weiter weg sind als der beste Fund. Aus Milliarden Vergleichen werden so einige Dutzend.',
    zh: '[[octree]]把空间分成八个同样大的立方体，每个再分成八个，但只在东西多的地方才分。之后寻找最近点时，凡是比目前最好结果更远的盒子，都可以整个跳过。几十亿次比较就变成了几十次。',
    en: 'An [[octree|octree]] divides space into eight cubes of equal size, and every cube into eight again, but only where there is a lot going on. Whoever then looks for the nearest point may skip whole boxes that are further away than the best find. Billions of comparisons thus become a few dozen.'
  },
  seen: {
    de: '200 Sterne, geteilt wird bei mehr als 4 im Kasten:\n\n<table><tr><th>Tiefe</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>Kästen im Octree</td><td>1</td><td>8</td><td>57</td><td>134</td><td>211</td></tr><tr><td>Kästen, wenn man alles teilt</td><td>1</td><td>8</td><td>64</td><td>512</td><td>4096</td></tr></table>\n\nGeprüfte Sterne bei der Suche nach dem nächsten (von 200):\n\n<table><tr><th>Ort</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>geprüft</td><td>3</td><td>8</td><td>21</td><td>13</td><td>6</td><td>8</td></tr></table>',
    zh: '200 颗星，盒子里多于 4 颗就分割：\n\n<table><tr><th>深度</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>八叉树的盒子</td><td>1</td><td>8</td><td>57</td><td>134</td><td>211</td></tr><tr><td>全部分割时的盒子</td><td>1</td><td>8</td><td>64</td><td>512</td><td>4096</td></tr></table>\n\n寻找最近的星时检查了多少颗（共 200 颗）：\n\n<table><tr><th>位置</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>检查</td><td>3</td><td>8</td><td>21</td><td>13</td><td>6</td><td>8</td></tr></table>',
    en: '200 stars, a box is divided if it holds more than 4:\n\n<table><tr><th>depth</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>boxes in the octree</td><td>1</td><td>8</td><td>57</td><td>134</td><td>211</td></tr><tr><td>boxes if everything is divided</td><td>1</td><td>8</td><td>64</td><td>512</td><td>4096</td></tr></table>\n\nStars checked in the search for the nearest (of 200):\n\n<table><tr><th>place</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>checked</td><td>3</td><td>8</td><td>21</td><td>13</td><td>6</td><td>8</td></tr></table>'
  },
  why: {
    de: '**Warum kann man Sterne nicht einfach sortieren?** Zahlen auf einer Linie haben eine Reihenfolge, Punkte im Raum nicht. Sortiert man nach x, können zwei Nachbarn in der Liste oben und unten im Würfel liegen. Man braucht eine Ordnung, die alle drei Richtungen gleich behandelt. Genau das tut der Octree: Jede Teilung beantwortet drei Fragen auf einmal, links oder rechts, oben oder unten, vorn oder hinten. Das macht 2 · 2 · 2 = 8 Fächer.\n\n**Warum ist das Überspringen sicher?** Der Abstand zu einem Punkt **in** einem Kasten ist nie kleiner als der Abstand zur nächsten Wand des Kastens. Ist diese Wand schon weiter weg als der beste Stern bisher, kann drinnen keiner näher sein. Es ist also keine Schätzung, sondern ein Beweis.\n\n**Warum genügt es nicht, nur im eigenen Kasten nachzusehen?** Dein Raumschiff kann dicht an einer Wand stehen. Der nächste Stern liegt dann vielleicht gleich dahinter. Darum sind auch die Nachbarkästen an der Reihe, solange sie nahe genug sind. An Ort 3 mussten deshalb 21 Sterne geprüft werden, an Ort 1 nur 3.\n\n**Warum beginnt man mit dem nächsten Kasten?** Je früher man einen guten Fund hat, desto mehr darf man danach streichen. Würde man hinten anfangen, bliebe die Schranke lange groß, und man müsste fast alles besuchen. Dieses Vorgehen heißt **Branch and Bound**: verzweigen und beschränken.\n\n**Wann nützt der Baum wenig?** Wenn sich die Punkte ständig bewegen, muss man ihn immer wieder umbauen. Und wenn es viel mehr als drei Richtungen gibt: Bei 20 Merkmalen hätte jede Teilung schon über eine Million Fächer. Fast alle blieben leer, und fast jeder Kasten läge gleich weit weg. Man spricht vom **Fluch der Dimensionen**. Bild- und Textsuchen begnügen sich darum mit Verfahren, die fast immer, aber nicht garantiert das Nächste finden.\n\n**Gibt es Alternativen?** Ja, den **k-d-Baum**. Er teilt immer nur in **einer** Richtung, abwechselnd, und zwar so, dass auf beiden Seiten gleich viele Punkte liegen. Er wird nie schief, dafür haben seine Kästen verschiedene Formen. Der Octree ist einfacher, und seine Kästen lassen sich leicht nummerieren.\n\n**Hilft er nur beim Suchen?** Nein. Will man berechnen, wie sich 100 000 Sterne gegenseitig anziehen, wären es rund 5 Milliarden Paare. Fasst man einen fernen Kasten zu einem einzigen schweren Punkt zusammen, sinkt die Arbeit gewaltig, und der Fehler bleibt klein. So lässt man ganze Galaxien im Computer zusammenstoßen.\n\n**Wie speichert man so einen Baum?** Jeder Kasten merkt sich nur, wo seine acht Kinder im Speicher stehen. Leere Kinder bekommen einen Vermerk „nichts da“ und kosten fast keinen Platz. Noch sparsamer ist ein Trick mit [[binaer|Binärzahlen]]: Links oder rechts, oben oder unten, vorn oder hinten sind drei Ja-Nein-Antworten, also drei Bit je Teilung. Die Adresse eines Kästchens in Tiefe 10 hat damit nur 30 Bit und passt bequem in eine einzige Zahl. Sortiert man alle Punkte nach dieser Zahl, landen Nachbarn im Raum meist auch in der Liste nebeneinander. So lässt sich der Raum am Ende doch noch aufreihen, wenn auch nicht perfekt. Große Datenbanken für Landkarten arbeiten genau mit solchen Nummern: Eine Anfrage nach einem Gebiet wird zu einer Anfrage nach wenigen zusammenhängenden Zahlenbereichen.',
    zh: '**为什么不能直接给星星排序？** 直线上的数有先后，空间里的点没有。如果按 x 排序，列表里相邻的两个可能一个在立方体顶部，一个在底部。需要一种平等对待三个方向的秩序。八叉树正是这样：每次分割同时回答三个问题，左还是右，上还是下，前还是后。这样就有 2 · 2 · 2 = 8 格。\n\n**为什么跳过是安全的？** 到盒子**里面**任何一点的距离，绝不会小于到盒子最近那面壁的距离。如果这面壁已经比目前最好的星更远，里面就不可能有更近的。所以这不是估计，而是证明。\n\n**为什么只看自己所在的盒子不够？** 飞船可能紧贴着盒壁，最近的星也许就在墙后面。所以只要相邻的盒子够近，也要查看。正因如此，在位置 3 要检查 21 颗星，在位置 1 只要 3 颗。\n\n**为什么从最近的盒子开始？** 越早得到好结果，之后能划掉的就越多。如果从远处开始，界限会一直很大，几乎要全部走一遍。这种做法叫**分支限界**。\n\n**什么时候这棵树用处不大？** 点不停移动时，就要不断重建。方向远多于三个时也不行：如果有 20 个特征，每次分割就有一百多万格，几乎全是空的，而且几乎每个盒子都一样远。这叫**维度灾难**。所以图片和文本搜索只求用几乎总能、但不保证能找到最近者的方法。\n\n**有别的选择吗？** 有，**k-d 树**。它每次只在**一个**方向上分，轮流进行，并使两边的点一样多。它永远不会歪斜，但盒子的形状各不相同。八叉树更简单，盒子也容易编号。\n\n**它只对查找有用吗？** 不是。要计算 100 000 颗星怎样互相吸引，大约有 50 亿对。如果把远处的一个盒子合并成一个很重的点，工作量会大大减少，误差却仍很小。人们就这样在计算机里让整个星系相撞。\n\n**这样的树怎样存储？** 每个盒子只记住它的八个孩子在存储器的什么地方。空的孩子标上“没有东西”，几乎不占空间。更节省的是用[[binaer|二进制数]]的窍门：左或右、上或下、前或后是三个是非题，每次分割用三个比特。深度 10 的小盒子，地址只有 30 个比特，一个数就装得下。把所有点按这个数排序，空间中的邻居在列表里大多也相邻。这样，空间终究还是能排成一列，虽然并不完美。大型地图数据库正是用这样的编号工作的：查询一个区域，就变成查询几段连续的数。',
    en: '**Why can stars not simply be sorted?** Numbers on a line have an order, points in space do not. If one sorts by x, two neighbours in the list can lie at the top and the bottom of the cube. One needs an order that treats all three directions alike. This is exactly what the octree does: every division answers three questions at once, left or right, top or bottom, front or back. This makes 2 · 2 · 2 = 8 compartments.\n\n**Why is skipping safe?** The distance to a point **in** a box is never smaller than the distance to the nearest wall of the box. If this wall is already further away than the best star so far, none inside can be nearer. So it is not an estimate but a proof.\n\n**Why is it not enough to look only in one’s own box?** Your spaceship may stand close to a wall. The nearest star then perhaps lies just behind it. That is why the neighbouring boxes have their turn too, as long as they are near enough. For this reason 21 stars had to be checked at place 3, only 3 at place 1.\n\n**Why does one start with the nearest box?** The earlier one has a good find, the more may be crossed out afterwards. If one started at the back, the bound would stay large for a long time, and one would have to visit almost everything. This procedure is called **branch and bound**.\n\n**When is the tree of little use?** If the points move all the time, it has to be rebuilt again and again. And if there are many more than three directions: with 20 features every division would already have over a million compartments. Almost all would stay empty, and almost every box would be equally far away. This is called the **curse of dimensionality**. That is why picture and text searches make do with methods that find the nearest almost always but not with a guarantee.\n\n**Are there alternatives?** Yes, the **k-d tree**. It always divides in only **one** direction, taking turns, and so that there are equally many points on both sides. It never becomes lopsided, but its boxes have different shapes. The octree is simpler, and its boxes are easy to number.\n\n**Does it help only in searching?** No. To calculate how 100,000 stars attract each other there would be about 5 billion pairs. If a distant box is combined into a single heavy point, the work drops enormously, and the error stays small. In this way whole galaxies are made to collide in the computer.\n\n**How is such a tree stored?** Every box remembers only where its eight children are in memory. Empty children get a note “nothing there” and cost almost no space. Even more economical is a trick with [[binaer|binary numbers]]: left or right, top or bottom, front or back are three yes-or-no answers, so three bits per division. The address of a small box at depth 10 thus has only 30 bits and fits comfortably into a single number. If all points are sorted by this number, neighbours in space mostly end up next to each other in the list too. So in the end space can be put into a row after all, though not perfectly. Large databases for maps work with exactly such numbers: a query for an area becomes a query for a few connected ranges of numbers.'
  },
  formula: {
    intro: { de: 'Wie tief wird der Baum?', zh: '树有多深？', en: 'How deep does the tree become?' },
    eq: { de: 't = log₂(N) / 3', zh: 't = log₂(N) / 3', en: 't = log₂(N) / 3' },
    read: {
      de: 'Bei gleichmäßig verteilten Punkten ist die Tiefe der Zweierlogarithmus der Punktzahl, geteilt durch drei.',
      zh: '点均匀分布时，深度等于点数的以 2 为底的对数除以三。',
      en: 'With evenly spread points the depth is the base-two logarithm of the number of points, divided by three.'
    },
    symbols: [
      ['t', { de: 'Tiefe: so oft wird geteilt', zh: '深度：分割的次数', en: 'depth: how often it is divided' }],
      ['N', { de: 'Zahl der Punkte, am Ende etwa einer je Kasten', zh: '点的数目，最后每个盒子约一个', en: 'number of points, in the end about one per box' }]
    ],
    example: {
      de: 'Eine Milliarde Sterne, N ≈ 2³⁰:\n\n1. t = 30 / 3 = 10\n\n2. Probe: 8¹⁰ = 1 073 741 824, also gut eine Milliarde Kästen.\n\n3. In jeder Tiefe sieht man sich höchstens acht Kästen an: 10 · 8 = 80 Schritte.\n\nDas Modell rechnet mit dieser Zahl. Für die Nachbarkästen kommen in Wirklichkeit noch einige Schritte dazu.',
      zh: '十亿颗星，N ≈ 2³⁰：\n\n1. t = 30 / 3 = 10\n\n2. 检验：8¹⁰ = 1 073 741 824，即十亿多个盒子。\n\n3. 每一层最多看八个盒子：10 · 8 = 80 步。\n\n模型用的就是这个数。实际上还要为相邻的盒子多走几步。',
      en: 'A billion stars, N ≈ 2³⁰:\n\n1. t = 30 / 3 = 10\n\n2. Check: 8¹⁰ = 1,073,741,824, so a good billion boxes.\n\n3. At every depth one looks at eight boxes at most: 10 · 8 = 80 steps.\n\nThe model calculates with this number. In reality a few more steps are added for the neighbouring boxes.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der nächste Stern liegt immer im selben Kasten wie ich.“', zh: '“最近的星总和我在同一个盒子里。”', en: '"The nearest star is always in the same box as me."' },
      fix: {
        de: 'Er kann gleich hinter der Wand liegen. Nahe Nachbarkästen muss man mitprüfen.',
        zh: '它可能就在墙后面。附近的盒子也必须检查。',
        en: 'It may lie just behind the wall. Near neighbouring boxes have to be checked too.'
      }
    },
    {
      claim: { de: '„Alle Kästen sind gleich groß.“', zh: '“所有盒子一样大。”', en: '"All boxes are the same size."' },
      fix: {
        de: 'Wo wenig ist, bleiben sie groß. Nur in dichten Gebieten werden sie klein.',
        zh: '东西少的地方盒子保持很大，只有密集处才变小。',
        en: 'Where there is little, they stay large. Only in dense areas do they become small.'
      }
    },
    {
      claim: { de: '„Der Baum kostet nichts.“', zh: '“建树不花代价。”', en: '"The tree costs nothing."' },
      fix: {
        de: 'Erst muss man ihn bauen. Für eine einzige Suche lohnt sich das nicht, für tausende sehr.',
        zh: '首先得把它建起来。只查一次不划算，查几千次就很划算。',
        en: 'First it has to be built. For a single search this is not worth it, for thousands very much.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Sterne, doppelt so lange Suche.“', zh: '“星星多一倍，查找时间也长一倍。”', en: '"Twice as many stars, twice as long a search."' },
      fix: { de: 'Es kommen nur zwei oder drei Schritte dazu.', zh: '只多两三步。', en: 'Only two or three steps are added.' }
    }
  ],
  life: {
    de: '**Minecraft und Co.**: Würfelwelten speichern große Bereiche aus lauter gleichen Blöcken oft als einen einzigen Kasten.\n\n**Selbstfahrende Autos**: Ihr Laserscanner misst hunderttausende Punkte pro Sekunde. Mit Suchbäumen findet der Computer schnell, was zusammengehört.\n\n**Karten-App**: „Restaurants in der Nähe“ funktioniert mit der flachen Variante, dem Quadtree.\n\n**Ausprobieren**: Lass jemanden einen Punkt im Zimmer wählen. Mit Fragen nach links/rechts, oben/unten, vorn/hinten hast du ihn nach 15 Fragen auf wenige Dezimeter genau.',
    zh: '**《我的世界》一类的游戏**：方块世界常把一大片完全相同的方块存成一个盒子。\n\n**自动驾驶汽车**：激光扫描仪每秒测量几十万个点。有了搜索树，计算机很快就能找出哪些属于同一物体。\n\n**地图应用**：“附近的餐馆”用的是它的平面版本——四叉树。\n\n**亲手试试**：让别人在房间里选一个点。用左右、上下、前后的问题，15 问之后就能把它确定到几分米以内。',
    en: '**Minecraft and the like**: cube worlds often store large areas of identical blocks as one single box.\n\n**Self-driving cars**: their laser scanner measures hundreds of thousands of points per second. With search trees the computer quickly finds what belongs together.\n\n**Map app**: “restaurants nearby” works with the flat version, the quadtree.\n\n**Trying it out**: let somebody choose a point in the room. With questions about left/right, top/bottom, front/back you have it within a few decimetres after 15 questions.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Zimmer ist 4 m lang. Nach fünf Halbierungen in dieser Richtung bleibt ein Stück von …',
        zh: '房间长 4 m。在这个方向上减半五次后，剩下的一段是……',
        en: 'A room is 4 m long. After five halvings in this direction there remains a piece of …'
      },
      options: [{ de: '80 cm', zh: '80 cm', en: '80 cm' }, { de: '12,5 cm', zh: '12.5 cm', en: '12.5 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }],
      answer: 1,
      explain: { de: '400 cm / 32 = 12,5 cm', zh: '400 cm / 32 = 12.5 cm', en: '400 cm / 32 = 12.5 cm' }
    },
    {
      q: {
        de: 'Man teilt einen Würfel in 8 und **einen** davon wieder in 8. Wie viele ungeteilte Kästen gibt es?',
        zh: '把立方体分成 8 个，再把其中**一个**分成 8 个。一共有多少个未再分割的盒子？',
        en: 'A cube is divided into 8 and **one** of them into 8 again. How many undivided boxes are there?'
      },
      options: [{ de: '15', zh: '15', en: '15' }, { de: '16', zh: '16', en: '16' }, { de: '64', zh: '64', en: '64' }],
      answer: 0,
      explain: { de: '7 große und 8 kleine', zh: '7 个大的和 8 个小的', en: '7 large and 8 small ones' }
    },
    {
      q: {
        de: 'Bester Fund bisher: Abstand 5. Die nächste Wand eines Kastens ist 4 entfernt. Was tun?',
        zh: '目前最好的结果：距离 5。某个盒子最近的壁距离为 4。怎么办？',
        en: 'Best find so far: distance 5. The nearest wall of a box is 4 away. What to do?'
      },
      options: [
        { de: 'überspringen', zh: '跳过', en: 'skip it' },
        { de: 'den bisherigen Fund verwerfen', zh: '放弃目前的结果', en: 'throw away the find so far' },
        { de: 'hineinsehen', zh: '进去查看', en: 'look inside' }
      ],
      answer: 2,
      explain: {
        de: 'Darin könnte ein Punkt mit Abstand zwischen 4 und 5 liegen.',
        zh: '里面可能有一个距离在 4 到 5 之间的点。',
        en: 'There could be a point in it with a distance between 4 and 5.'
      }
    }
  ],
  ledger: [
    { v: 4096, calc: () => 8 ** 4, note: undefined },
    { v: 512, calc: () => 8 ** 3, note: undefined },
    { v: 80, calc: () => 8 * 30 / 3, note: undefined },
    { v: 10, calc: () => 30 / 3, note: undefined },
    { v: 1073741824, calc: () => 8 ** 10, note: undefined },
    { v: 12.5, calc: () => 400 / 2 ** 5, note: undefined },
    { v: 15, calc: () => 7 + 8, note: undefined }
  ]
});
