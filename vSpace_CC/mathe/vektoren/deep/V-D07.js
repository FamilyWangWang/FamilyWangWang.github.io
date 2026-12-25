/* V-D07 · Wissen: Ein Lichtstrahl trifft eine Ebene / 光线射向平面 / A light ray hits a plane */
Lab.deep({
  id: 'V-D07',
  lead: {
    de: 'Wo trifft ein Lichtstrahl eine ebene Fläche? Du beschreibst die Punkte des Strahls mit einer Zahl t und setzt sie in die Gleichung der [[ebene]] ein. Aus der Raumfrage wird eine einzige lineare Gleichung für t – und nur eine Lösung mit **t ≥ 0** gehört zum Strahl.',
    zh: '一束光线射到平面的什么地方？用一个数 t 描述光线上的点，再把这些点代入[[ebene]]的方程。空间里的问题就变成了关于 t 的一个一次方程——而且只有满足 **t ≥ 0** 的解才属于光线。',
    en: 'Where does a ray of light hit a flat surface? You describe the points of the ray with a number t and insert them into the equation of the [[ebene]]. The question about space becomes a single linear equation for t – and only a solution with **t ≥ 0** belongs to the ray.'
  },
  seen: {
    de: `Die violette Glasscheibe lag in der Ebene E: x₁ + x₂ + x₃ = 4. Ihr [[normalenvektor]] ist n⃗ = (1 | 1 | 1), er steht senkrecht auf der Scheibe. Der Laser saß im Punkt A(3 | 3 | 4). Mit den drei Reglern u₁, u₂, u₃ (jeweils von −3 bis 3) wird seine Richtung u⃗ eingestellt.

Zu Beginn war u⃗ = (−1 | −1 | −1). In der Anzeige stand 10 − 3t = 4 → t = 2, und der rote Strahl endete im Punkt S(1 | 1 | 2).

Dann solltest du den blauen Zielpunkt Z(2 | 0 | 2) treffen. Das gelingt mit u⃗ = Z − A = (−1 | −3 | −2). Die Anzeige lautet dann 10 − 6t = 4 → t = 1, und S fällt mit Z zusammen.

Danach hast du vorhergesagt, was bei u⃗ = (1 | −1 | 0) passiert, und anschließend selbst zwei Arten gesucht, die Scheibe zu verfehlen. Die wichtigsten Fälle im Überblick:

<table><tr><th>u⃗</th><th>Gleichung</th><th>t</th><th>Ergebnis</th></tr><tr><td>(−1 | −1 | −1)</td><td>10 − 3t = 4</td><td>2</td><td>Treffer in S(1 | 1 | 2)</td></tr><tr><td>(−1 | −3 | −2)</td><td>10 − 6t = 4</td><td>1</td><td>Treffer in Z(2 | 0 | 2)</td></tr><tr><td>(1 | −1 | 0)</td><td>10 + 0 · t = 4</td><td>keine Lösung</td><td>Strahl parallel zur Scheibe</td></tr><tr><td>(1 | 1 | 1)</td><td>10 + 3t = 4</td><td>−2</td><td>Strahl zeigt von der Scheibe weg</td></tr></table>

In der letzten Zeile lag S(1 | 1 | 2) **hinter** dem Laser: Die gestrichelte Linie führte dorthin, der rote Strahl lief in die Gegenrichtung.`,
    zh: `紫色的玻璃板位于平面 E: x₁ + x₂ + x₃ = 4 上。它的[[normalenvektor]]是 n⃗ = (1 | 1 | 1)，与玻璃板垂直。激光器固定在点 A(3 | 3 | 4)。用 u₁、u₂、u₃ 三个调节器（各从 −3 到 3）设定它的方向 u⃗。

开始时 u⃗ = (−1 | −1 | −1)。画面中显示 10 − 3t = 4 → t = 2，红色光线止于点 S(1 | 1 | 2)。

接着你要射中蓝色的目标点 Z(2 | 0 | 2)。取 u⃗ = Z − A = (−1 | −3 | −2) 就能做到。这时显示 10 − 6t = 4 → t = 1，S 与 Z 重合。

然后你先预测了 u⃗ = (1 | −1 | 0) 时会怎样，再自己找出两种射不到玻璃板的方式。主要情况一览：

<table><tr><th>u⃗</th><th>方程</th><th>t</th><th>结果</th></tr><tr><td>(−1 | −1 | −1)</td><td>10 − 3t = 4</td><td>2</td><td>射中点 S(1 | 1 | 2)</td></tr><tr><td>(−1 | −3 | −2)</td><td>10 − 6t = 4</td><td>1</td><td>射中 Z(2 | 0 | 2)</td></tr><tr><td>(1 | −1 | 0)</td><td>10 + 0 · t = 4</td><td>无解</td><td>光线与玻璃板平行</td></tr><tr><td>(1 | 1 | 1)</td><td>10 + 3t = 4</td><td>−2</td><td>光线背向玻璃板</td></tr></table>

在最后一行中，S(1 | 1 | 2) 位于激光器**后面**：虚线通向那里，而红色光线朝相反方向射出。`,
    en: `The violet glass pane lay in the plane E: x₁ + x₂ + x₃ = 4. Its [[normalenvektor]] is n⃗ = (1 | 1 | 1), at right angles to the pane. The laser sat at the point A(3 | 3 | 4). The three controls u₁, u₂, u₃ (each from −3 to 3) set its direction u⃗.

At the start u⃗ = (−1 | −1 | −1). The display read 10 − 3t = 4 → t = 2, and the red beam ended at the point S(1 | 1 | 2).

Then you had to hit the blue target point Z(2 | 0 | 2). This works with u⃗ = Z − A = (−1 | −3 | −2). The display then reads 10 − 6t = 4 → t = 1, and S coincides with Z.

After that you predicted what happens for u⃗ = (1 | −1 | 0), and then looked for two ways of missing the pane yourself. The main cases at a glance:

<table><tr><th>u⃗</th><th>equation</th><th>t</th><th>result</th></tr><tr><td>(−1 | −1 | −1)</td><td>10 − 3t = 4</td><td>2</td><td>hit at S(1 | 1 | 2)</td></tr><tr><td>(−1 | −3 | −2)</td><td>10 − 6t = 4</td><td>1</td><td>hit at Z(2 | 0 | 2)</td></tr><tr><td>(1 | −1 | 0)</td><td>10 + 0 · t = 4</td><td>no solution</td><td>beam parallel to the pane</td></tr><tr><td>(1 | 1 | 1)</td><td>10 + 3t = 4</td><td>−2</td><td>beam points away from the pane</td></tr></table>

In the last row S(1 | 1 | 2) lay **behind** the laser: the dashed line led there, while the red beam ran the opposite way.`
  },
  why: {
    de: `**Zwei Beschreibungen, zwei Aufgaben.** Die Geradengleichung x⃗ = a⃗ + t · u⃗ (mit a⃗ als [[ortsvektor]] von A) **erzeugt** Punkte: Zu jedem t gehört genau ein Punkt. Die [[koordinatenform]] n⃗ · x⃗ = d **prüft** Punkte: Ein Punkt liegt genau dann in E, wenn die linke Seite den Wert d ergibt. Der Schnittpunkt muss beides erfüllen. Also schickt man die erzeugten Punkte durch die Prüfung.

**Warum dabei etwas so Einfaches herauskommt.** Das [[skalarprodukt]] darf man ausmultiplizieren:

n⃗ · (a⃗ + t · u⃗) = n⃗ · a⃗ + t · (n⃗ · u⃗).

n⃗ · a⃗ ist der Prüfwert am Start, hier 3 + 3 + 4 = 10. n⃗ · u⃗ sagt, um wie viel sich der Prüfwert ändert, wenn t um 1 wächst. Gesucht ist das t, bei dem aus 10 eine 4 geworden ist. Stell dir einen Aufzug vor: Du bist im 10. Stock und willst in den 4. Fährt er pro Zeiteinheit 3 Stockwerke abwärts, brauchst du 2 Zeiteinheiten.

**Die drei Fälle.** Daraus folgt vollständig, was bei einer Geraden (also u⃗ ≠ 0⃗) passieren kann:

<ul><li>n⃗ · u⃗ ≠ 0: Man darf durch n⃗ · u⃗ teilen. Es gibt **genau ein** t, also genau einen gemeinsamen Punkt der Geraden mit E.</li><li>n⃗ · u⃗ = 0 und n⃗ · a⃗ ≠ d: Der Prüfwert ändert sich nie und ist falsch. **Keine** Lösung, die Gerade ist parallel zu E.</li><li>n⃗ · u⃗ = 0 und n⃗ · a⃗ = d: Der Prüfwert ist immer richtig. **Unendlich viele** Lösungen, die Gerade liegt in E.</li></ul>

Geometrisch heißt n⃗ · u⃗ = 0: u⃗ ist [[orthogonal]] zum Normalenvektor, verläuft also in Richtung der Ebene. Wer so läuft, kommt ihr weder näher noch entfernt er sich.

**Gerade oder Strahl?** Die Rechnung findet den Schnittpunkt der ganzen Geraden. Der Laser leuchtet aber nur nach vorn, also für t ≥ 0. Deshalb prüft man zum Schluss das Vorzeichen von t. Die Glasscheibe dient hier nur als Zielfläche: Echtes Glas würde einen Teil des Lichts durchlassen und einen Teil spiegeln, das beschreibt das Modell nicht.`,
    zh: `**两种描述，两种任务。** 直线方程 x⃗ = a⃗ + t · u⃗（a⃗ 是 A 的[[ortsvektor]]）用来**生成**点：每个 t 恰好对应一个点。[[koordinatenform]] n⃗ · x⃗ = d 用来**检验**点：当且仅当左边算出来等于 d 时，点在 E 上。交点必须两者都满足。所以把生成的点拿去检验。

**为什么结果这么简单。** [[skalarprodukt]]可以展开：

n⃗ · (a⃗ + t · u⃗) = n⃗ · a⃗ + t · (n⃗ · u⃗)。

n⃗ · a⃗ 是起点处的检验值，这里是 3 + 3 + 4 = 10。n⃗ · u⃗ 表示 t 每增加 1，检验值改变多少。要找的就是让 10 变成 4 的那个 t。想象一部电梯：你在 10 楼，要去 4 楼。如果它每个时间单位下降 3 层，就需要 2 个时间单位。

**三种情况。** 对于一条直线（即 u⃗ ≠ 0⃗），由此可以完整地得出所有可能：

<ul><li>n⃗ · u⃗ ≠ 0：可以除以 n⃗ · u⃗。t **恰好有一个**，所以直线与 E 恰好有一个公共点。</li><li>n⃗ · u⃗ = 0 且 n⃗ · a⃗ ≠ d：检验值永远不变，而且不对。**无解**，直线与 E 平行。</li><li>n⃗ · u⃗ = 0 且 n⃗ · a⃗ = d：检验值总是对的。**无穷多个**解，直线在 E 内。</li></ul>

从几何上看，n⃗ · u⃗ = 0 意味着 u⃗ 与法向量[[orthogonal]]，也就是沿着平面的方向。这样走，既不会靠近平面，也不会远离它。

**直线还是射线？** 计算求出的是整条直线的交点。但激光只向前发射，即 t ≥ 0。所以最后要检查 t 的符号。这里的玻璃板只当作靶面：真实的玻璃会让一部分光透过、一部分光反射，这个模型不描述这些。`,
    en: `**Two descriptions, two jobs.** The line equation x⃗ = a⃗ + t · u⃗ (with a⃗ the [[ortsvektor]] of A) **produces** points: each t gives exactly one point. The [[koordinatenform]] n⃗ · x⃗ = d **tests** points: a point lies in E exactly when the left side gives the value d. The intersection point has to satisfy both. So you send the produced points through the test.

**Why something so simple comes out.** The [[skalarprodukt]] may be multiplied out:

n⃗ · (a⃗ + t · u⃗) = n⃗ · a⃗ + t · (n⃗ · u⃗).

n⃗ · a⃗ is the test value at the start, here 3 + 3 + 4 = 10. n⃗ · u⃗ says by how much the test value changes when t grows by 1. You want the t at which the 10 has become a 4. Picture a lift: you are on floor 10 and want floor 4. If it goes down 3 floors per time unit, you need 2 time units.

**The three cases.** This gives a complete list of what can happen for a line (so u⃗ ≠ 0⃗):

<ul><li>n⃗ · u⃗ ≠ 0: you may divide by n⃗ · u⃗. There is **exactly one** t, so the line and E have exactly one common point.</li><li>n⃗ · u⃗ = 0 and n⃗ · a⃗ ≠ d: the test value never changes and is wrong. **No** solution, the line is parallel to E.</li><li>n⃗ · u⃗ = 0 and n⃗ · a⃗ = d: the test value is always right. **Infinitely many** solutions, the line lies in E.</li></ul>

Geometrically n⃗ · u⃗ = 0 means: u⃗ is [[orthogonal]] to the normal vector, so it points along the plane. Moving that way you get neither closer to it nor further away.

**Line or ray?** The calculation finds the intersection point of the whole line. But the laser only shines forwards, that is for t ≥ 0. So at the end you check the sign of t. The glass pane only serves as a target here: real glass would let part of the light through and reflect part of it, which the model does not describe.`
  },
  formula: {
    intro: {
      de: 'Löst man n⃗ · a⃗ + t · (n⃗ · u⃗) = d nach t auf, erhält man für n⃗ · u⃗ ≠ 0 eine fertige Formel. Merken musst du sie nicht: Einsetzen und Auflösen führt immer zum Ziel.',
      zh: '把 n⃗ · a⃗ + t · (n⃗ · u⃗) = d 对 t 求解，当 n⃗ · u⃗ ≠ 0 时就得到一个现成的公式。不必死记：代入再求解总能得出结果。',
      en: 'Solving n⃗ · a⃗ + t · (n⃗ · u⃗) = d for t gives a ready-made formula when n⃗ · u⃗ ≠ 0. You need not memorise it: inserting and solving always works.'
    },
    eq: 't = (d − n⃗ · a⃗) / (n⃗ · u⃗)    s⃗ = a⃗ + t · u⃗',
    read: {
      de: 't gleich: d minus Prüfwert am Start, geteilt durch das Skalarprodukt von n und u. Dann t in die Geradengleichung einsetzen.',
      zh: 't 等于 d 减去起点处的检验值，再除以 n 点乘 u。然后把 t 代入直线方程。',
      en: 't equals d minus the test value at the start, divided by n dot u. Then insert t into the line equation.'
    },
    symbols: [
      ['a⃗', { de: 'Ortsvektor des Startpunkts A', zh: '起点 A 的位置向量', en: 'position vector of the start point A' }],
      ['u⃗', { de: '[[richtungsvektor]] des Strahls', zh: '光线的[[richtungsvektor]]', en: '[[richtungsvektor]] of the beam' }],
      ['n⃗, d', { de: 'Normalenvektor und rechte Seite der Ebenengleichung n⃗ · x⃗ = d', zh: '平面方程 n⃗ · x⃗ = d 的法向量和右边的常数', en: 'normal vector and right side of the plane equation n⃗ · x⃗ = d' }],
      ['t', { de: 'Parameter: wie oft u⃗ von A aus abgetragen wird (ohne Einheit)', zh: '参数：从 A 出发走多少个 u⃗（无单位）', en: 'parameter: how many times u⃗ is laid off from A (no unit)' }],
      ['s⃗', { de: 'Ortsvektor des Schnittpunkts S', zh: '交点 S 的位置向量', en: 'position vector of the intersection point S' }]
    ],
    example: {
      de: `Mit u⃗ = (−1 | −3 | −2): n⃗ · a⃗ = 10 und n⃗ · u⃗ = −1 − 3 − 2 = −6.

t = (4 − 10) / (−6) = **1**

s⃗ = (3 | 3 | 4) + 1 · (−1 | −3 | −2) = **(2 | 0 | 2)**

Probe: 2 + 0 + 2 = 4. Der Punkt liegt in E, und t ist positiv: Der Strahl trifft.`,
      zh: `取 u⃗ = (−1 | −3 | −2)：n⃗ · a⃗ = 10，n⃗ · u⃗ = −1 − 3 − 2 = −6。

t = (4 − 10) / (−6) = **1**

s⃗ = (3 | 3 | 4) + 1 · (−1 | −3 | −2) = **(2 | 0 | 2)**

检验：2 + 0 + 2 = 4。该点在 E 上，而且 t 为正：光线射中了。`,
      en: `With u⃗ = (−1 | −3 | −2): n⃗ · a⃗ = 10 and n⃗ · u⃗ = −1 − 3 − 2 = −6.

t = (4 − 10) / (−6) = **1**

s⃗ = (3 | 3 | 4) + 1 · (−1 | −3 | −2) = **(2 | 0 | 2)**

Check: 2 + 0 + 2 = 4. The point lies in E, and t is positive: the beam hits.`
    },
    deeper: {
      de: 'Wie lang ist der Strahl bis zur Scheibe? Die Strecke ist t · |u⃗|, nicht t. Für u⃗ = (−1 | −1 | −1) ergibt das 2 · √3 ≈ 3,46. Genauso groß ist der Abstand des Punktes A von E: |10 − 4| / √3 ≈ 3,46. Das ist kein Zufall: Diese Richtung steht senkrecht auf der Ebene, es ist der kürzeste Weg. Verdoppelst du u⃗, halbiert sich t, aber S bleibt gleich.',
      zh: '光线到玻璃板有多长？长度是 t · |u⃗|，而不是 t。当 u⃗ = (−1 | −1 | −1) 时，结果是 2 · √3 ≈ 3.46。点 A 到 E 的距离同样是这么大：|10 − 4| / √3 ≈ 3.46。这不是巧合：这个方向与平面垂直，是最短的路。如果把 u⃗ 加倍，t 会减半，但 S 不变。',
      en: 'How long is the beam up to the pane? The length is t · |u⃗|, not t. For u⃗ = (−1 | −1 | −1) this gives 2 · √3 ≈ 3.46. The distance of the point A from E is just as big: |10 − 4| / √3 ≈ 3.46. This is no coincidence: this direction is at right angles to the plane, it is the shortest way. If you double u⃗, t is halved, but S stays the same.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Gleichung hat eine Lösung, also trifft der Laser die Scheibe.“', zh: '“方程有解，所以激光射到了玻璃板。”', en: '"The equation has a solution, so the laser hits the pane."' },
      fix: {
        de: 'Eine Lösung zeigt nur, dass die **Gerade** E schneidet. Bei u⃗ = (1 | 1 | 1) ist t = −2: Der Punkt liegt hinter dem Laser. Zum Strahl gehören nur Punkte mit t ≥ 0.',
        zh: '有解只说明**直线**与 E 相交。当 u⃗ = (1 | 1 | 1) 时 t = −2：这个点在激光器后面。只有 t ≥ 0 的点才属于光线。',
        en: 'A solution only shows that the **line** meets E. For u⃗ = (1 | 1 | 1) you get t = −2: the point lies behind the laser. Only points with t ≥ 0 belong to the ray.'
      }
    },
    {
      claim: { de: '„n⃗ · u⃗ = 0 heißt, der Strahl trifft senkrecht auf die Ebene.“', zh: '“n⃗ · u⃗ = 0 说明光线垂直射到平面上。”', en: '"n⃗ · u⃗ = 0 means the beam hits the plane at right angles."' },
      fix: {
        de: 'Umgekehrt: n⃗ steht senkrecht auf der Ebene. Ist u⃗ senkrecht zu n⃗, verläuft u⃗ längs der Ebene. Senkrecht auf die Ebene trifft der Strahl, wenn u⃗ ein Vielfaches von n⃗ ist, wie (−1 | −1 | −1).',
        zh: '恰恰相反：n⃗ 与平面垂直。如果 u⃗ 与 n⃗ 垂直，u⃗ 就沿着平面的方向。当 u⃗ 是 n⃗ 的倍数时，例如 (−1 | −1 | −1)，光线才垂直射到平面上。',
        en: 'It is the other way round: n⃗ is at right angles to the plane. If u⃗ is at right angles to n⃗, then u⃗ runs along the plane. The beam hits the plane at right angles when u⃗ is a multiple of n⃗, such as (−1 | −1 | −1).'
      }
    },
    {
      claim: { de: '„Wenn n⃗ · u⃗ = 0 ist, gibt es nie einen gemeinsamen Punkt.“', zh: '“只要 n⃗ · u⃗ = 0，就一定没有公共点。”', en: '"If n⃗ · u⃗ = 0 there is never a common point."' },
      fix: {
        de: 'Das gilt nur, wenn der Startpunkt nicht in E liegt. Läge der Laser in B(1 | 1 | 2) auf der Scheibe, wäre mit u⃗ = (1 | −1 | 0) die Gleichung 4 + 0 · t = 4 für jedes t wahr: Der Strahl liefe in der Scheibe.',
        zh: '这只在起点不在 E 上时成立。如果激光器放在玻璃板上的点 B(1 | 1 | 2)，取 u⃗ = (1 | −1 | 0)，方程 4 + 0 · t = 4 对任何 t 都成立：光线就在玻璃板内。',
        en: 'This only holds if the start point is not in E. If the laser sat on the pane at B(1 | 1 | 2), then with u⃗ = (1 | −1 | 0) the equation 4 + 0 · t = 4 would be true for every t: the beam would run inside the pane.'
      }
    },
    {
      claim: { de: '„t ist die Länge des Strahls bis zum Treffpunkt.“', zh: '“t 就是光线到交点的长度。”', en: '"t is the length of the beam up to the hit point."' },
      fix: {
        de: 't zählt, wie oft u⃗ abgetragen wird. Die Länge ist t · |u⃗|. Bei u⃗ = (−1 | −3 | −2) ist t = 1, die Strecke aber √14 ≈ 3,74.',
        zh: 't 数的是走了几个 u⃗。长度是 t · |u⃗|。当 u⃗ = (−1 | −3 | −2) 时 t = 1，而线段长为 √14 ≈ 3.74。',
        en: 't counts how many times u⃗ is laid off. The length is t · |u⃗|. For u⃗ = (−1 | −3 | −2) we have t = 1, but the length is √14 ≈ 3.74.'
      }
    }
  ],
  life: {
    de: `**Computergrafik:** Beim Raytracing verfolgt ein Programm Sehstrahlen durch die Bildpunkte in eine Szene. Viele Oberflächen sind aus kleinen ebenen Dreiecken aufgebaut. Für jedes geprüfte Dreieck wird berechnet, wo der Strahl dessen Ebene trifft, ob t positiv ist und ob der Punkt innerhalb des Dreiecks liegt.

**Anklicken in 3D:** Klickst du in einer 3D-Ansicht auf einen Gegenstand, kann das Programm einen Strahl vom Blickpunkt durch den Mauszeiger legen und so suchen, was getroffen wurde.

**Schatten:** Betrachtet man Sonnenstrahlen als parallel, so ist der Schatten einer Mastspitze auf ebenem Boden genau der Schnittpunkt eines Strahls mit der Bodenebene.

In der nächsten Lektion **„Matrizen als Abbildungen“** geht es darum, wie eine Matrix Punkte und Figuren im Raum verändert, zum Beispiel streckt, spiegelt oder dreht.`,
    zh: `**计算机图形学：** 在光线追踪中，程序让视线穿过像素射入场景。许多表面由小的平面三角形拼成。对每个被检查的三角形，都要算出光线与它所在平面的交点、t 是否为正，以及交点是否在三角形内部。

**在 3D 画面中点击：** 当你在 3D 视图里点击一个物体时，程序可以从观察点经过鼠标指针引一条射线，据此查出点中了什么。

**影子：** 把太阳光线看成平行的，那么旗杆顶端在平地上的影子，正是一条射线与地面所在平面的交点。

下一课 **“矩阵：空间中的变换”** 讨论矩阵怎样改变空间中的点和图形，例如拉伸、反射或旋转。`,
    en: `**Computer graphics:** in ray tracing a program follows lines of sight through the pixels into a scene. Many surfaces are built from small flat triangles. For each triangle it checks, it calculates where the ray meets the triangle's plane, whether t is positive and whether the point lies inside the triangle.

**Clicking in 3D:** when you click on an object in a 3D view, the program can lay a ray from the viewpoint through the mouse pointer and use it to find what was hit.

**Shadows:** if you treat the Sun's rays as parallel, the shadow of the tip of a mast on flat ground is exactly the intersection of a ray with the plane of the ground.

The next lesson, **"Matrices as maps"**, is about how a matrix changes points and shapes in space, for example by stretching, reflecting or rotating them.`
  },
  quiz: [
    {
      q: { de: 'Der Laser in A(3 | 3 | 4) leuchtet mit u⃗ = (0 | 0 | −1) auf E: x₁ + x₂ + x₃ = 4. Wo trifft der Strahl die Ebene?', zh: '位于 A(3 | 3 | 4) 的激光器以 u⃗ = (0 | 0 | −1) 射向 E: x₁ + x₂ + x₃ = 4。光线射到平面的哪一点？', en: 'The laser at A(3 | 3 | 4) shines with u⃗ = (0 | 0 | −1) towards E: x₁ + x₂ + x₃ = 4. Where does the beam hit the plane?' },
      options: [
        { de: 'In S(3 | 3 | −2).', zh: '点 S(3 | 3 | −2)。', en: 'At S(3 | 3 | −2).' },
        { de: 'In S(3 | 3 | 10).', zh: '点 S(3 | 3 | 10)。', en: 'At S(3 | 3 | 10).' },
        { de: 'Nirgends, der Strahl ist parallel zur Ebene.', zh: '射不到，光线与平面平行。', en: 'Nowhere, the beam is parallel to the plane.' }
      ],
      answer: 0,
      explain: { de: '10 − t = 4 ergibt t = 6 > 0, also S = (3 | 3 | 4 − 6) = (3 | 3 | −2). Probe: 3 + 3 − 2 = 4.', zh: '10 − t = 4 得 t = 6 > 0，所以 S = (3 | 3 | 4 − 6) = (3 | 3 | −2)。检验：3 + 3 − 2 = 4。', en: '10 − t = 4 gives t = 6 > 0, so S = (3 | 3 | 4 − 6) = (3 | 3 | −2). Check: 3 + 3 − 2 = 4.' }
    },
    {
      q: { de: 'Der Laser in A(3 | 3 | 4) leuchtet mit u⃗ = (1 | 0 | 0). Was gilt für E: x₁ + x₂ + x₃ = 4?', zh: '位于 A(3 | 3 | 4) 的激光器取 u⃗ = (1 | 0 | 0)。对平面 E: x₁ + x₂ + x₃ = 4，哪种说法正确？', en: 'The laser at A(3 | 3 | 4) shines with u⃗ = (1 | 0 | 0). What is true for E: x₁ + x₂ + x₃ = 4?' },
      options: [
        { de: 'Nur die Gerade schneidet E, und zwar hinter dem Laser in (−3 | 3 | 4).', zh: '只有直线与 E 相交，交点 (−3 | 3 | 4) 在激光器后面。', en: 'Only the line meets E, behind the laser at (−3 | 3 | 4).' },
        { de: 'Der Strahl trifft E in (−3 | 3 | 4).', zh: '光线在 (−3 | 3 | 4) 处射到 E。', en: 'The beam hits E at (−3 | 3 | 4).' },
        { de: 'Die Gerade ist parallel zu E.', zh: '直线与 E 平行。', en: 'The line is parallel to E.' }
      ],
      answer: 0,
      explain: { de: '10 + t = 4 ergibt t = −6. Der Punkt A − 6 · u⃗ liegt in E, aber nicht auf dem Strahl. Parallel ist die Gerade nicht, denn n⃗ · u⃗ = 1 ≠ 0.', zh: '10 + t = 4 得 t = −6。点 A − 6 · u⃗ 在 E 上，但不在光线上。直线也不平行，因为 n⃗ · u⃗ = 1 ≠ 0。', en: '10 + t = 4 gives t = −6. The point A − 6 · u⃗ lies in E but not on the ray. The line is not parallel, since n⃗ · u⃗ = 1 ≠ 0.' }
    },
    {
      q: { de: 'Beim Einsetzen einer Geraden in eine Ebenengleichung bleibt 4 = 4 übrig. Was bedeutet das?', zh: '把一条直线代入平面方程后，只剩下 4 = 4。这说明什么？', en: 'Inserting a line into a plane equation leaves 4 = 4. What does this mean?' },
      options: [
        { de: 'Die ganze Gerade liegt in der Ebene.', zh: '整条直线都在平面内。', en: 'The whole line lies in the plane.' },
        { de: 'Die Gerade trifft die Ebene nur bei t = 4.', zh: '直线只在 t = 4 处与平面相交。', en: 'The line meets the plane only at t = 4.' },
        { de: 'Die Gerade ist parallel zur Ebene und hat keinen Punkt mit ihr gemeinsam.', zh: '直线与平面平行，没有公共点。', en: 'The line is parallel to the plane and has no point in common with it.' }
      ],
      answer: 0,
      explain: { de: 'Die Aussage 4 = 4 ist für jedes t wahr. Also erfüllt jeder Punkt der Geraden die Ebenengleichung.', zh: '4 = 4 对任何 t 都成立。所以直线上的每一点都满足平面方程。', en: 'The statement 4 = 4 is true for every t. So every point of the line satisfies the plane equation.' }
    }
  ],
  ledger: [
    { v: 10, calc: () => 3 + 3 + 4, note: 'n·a' },
    { v: 2, calc: () => (4 - 10) / -3, note: 't for u=(-1,-1,-1)' },
    { v: -6, calc: () => -1 - 3 - 2, note: 'n·u for u=(-1,-3,-2)' },
    { v: 1, calc: () => (4 - 10) / -6, note: 't for u=(-1,-3,-2)' },
    { v: -2, calc: () => (4 - 10) / 3, note: 't for u=(1,1,1)' },
    { v: 3, calc: () => 1 + 1 + 1, note: 'n·u for u=(1,1,1)' },
    { v: 3.46, calc: () => 2 * Math.sqrt(3), note: 'beam length t·|u|' },
    { v: 3.46, calc: () => Math.abs(10 - 4) / Math.sqrt(3), note: 'distance of A from E' },
    { v: 3.74, calc: () => Math.sqrt(1 + 9 + 4), note: 'length for u=(-1,-3,-2)' },
    { v: 14, calc: () => 1 + 9 + 4, note: '|u|² for u=(-1,-3,-2)' },
    { v: 6, calc: () => (4 - 10) / -1, note: 'quiz 1: t' },
    { v: -2, calc: () => 4 - 6, note: 'quiz 1: x3 of S' },
    { v: -6, calc: () => (4 - 10) / 1, note: 'quiz 2: t' },
    { v: -3, calc: () => 3 - 6, note: 'quiz 2: x1 of S' }
  ]
});
