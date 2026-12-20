/* M-D19 · Wissen: Die Lagrange-Punkte / 拉格朗日点 / The Lagrange points */
Lab.deep({
  id: 'M-D19',
  lead: {
    de: 'In einem System aus zwei großen Körpern, die umeinander kreisen, gibt es fünf Stellen, an denen ein kleiner Körper im mitrotierenden System ruht: die [[lagrange_punkt|Lagrange-Punkte]] L1 bis L5. Dort heben sich Anziehung und [[traegheitskraft|Zentrifugalkraft]] auf. Drei davon (L1, L2, L3) sind **instabil**, zwei (L4, L5) können **stabil** sein – wenn der Begleiter leicht genug ist.',
    zh: '在两个大天体互相绕转的系统里，有五个位置，小物体在随转参考系中可以静止：[[lagrange_punkt]] L1 到 L5。在那里引力与[[traegheitskraft|离心力]]相互抵消。其中三个（L1、L2、L3）是**不稳定**的，另外两个（L4、L5）在伴星足够轻时可以是**稳定**的。',
    en: 'In a system of two large bodies circling each other there are five places where a small body can rest in the rotating frame: the [[lagrange_punkt|Lagrange points]] L1 to L5. There attraction and [[traegheitskraft|centrifugal force]] cancel. Three of them (L1, L2, L3) are **unstable**, two (L4, L5) can be **stable** – if the companion is light enough.'
  },
  seen: {
    de: `Du hast Erde und Mond in einem Bezugssystem betrachtet, das sich einmal im Monat mit dem Mond dreht. Darin stehen beide still, und ein kleiner Körper spürt drei Kräfte: die Anziehung der Erde, die des Mondes und die Zentrifugalkraft nach außen. Die Fläche in der Simulation ist die zugehörige Energielandschaft: Trichter bei Erde und Mond, außen fällt sie ab.

Fünf Stellen fielen dir auf:

<table><tr><th>Punkt</th><th>Lage</th><th>Form in der Fläche</th><th>Verhalten</th></tr><tr><td>L1</td><td>auf der Linie Erde–Mond, 58 000 km vor dem Mond</td><td>Sattel</td><td>instabil</td></tr><tr><td>L2</td><td>auf der Linie, 64 500 km hinter dem Mond</td><td>Sattel</td><td>instabil</td></tr><tr><td>L3</td><td>auf der Linie, auf der Gegenseite der Erde</td><td>Sattel</td><td>instabil</td></tr><tr><td>L4, L5</td><td>Spitzen gleichseitiger Dreiecke mit Erde und Mond</td><td>Gipfel</td><td>stabil</td></tr></table>

Die Vorhersage zu L1 hast du geprüft: Die Sonde wurde ein Stück daneben losgelassen, rollte aus dem Sattel heraus und entfernte sich. An L4 dagegen – obwohl der Punkt auf einem Gipfel liegt – blieb sie in der Nähe und zog Schleifen um den Punkt. Zuletzt hast du den Begleiter schwerer gemacht („schwerer Begleiter, μ = 0,1“: ein Zehntel der Gesamtmasse statt gut ein Achtzigstel der Erdmasse): Jetzt entfernte sich die Sonde auch von L4.`,
    zh: `你在一个随月球每月转一圈的参考系中观察了地球和月球。在其中两者都静止，小物体受三个力：地球的引力、月球的引力和向外的离心力。模拟中的曲面就是相应的能量地形：地球和月球处是漏斗，外侧向下倾斜。

你注意到五个位置：

<table><tr><th>点</th><th>位置</th><th>曲面上的形状</th><th>表现</th></tr><tr><td>L1</td><td>地月连线上，月球前方 58 000 km</td><td>鞍点</td><td>不稳定</td></tr><tr><td>L2</td><td>连线上，月球后方 64 500 km</td><td>鞍点</td><td>不稳定</td></tr><tr><td>L3</td><td>连线上，在地球的另一侧</td><td>鞍点</td><td>不稳定</td></tr><tr><td>L4、L5</td><td>与地球、月球构成等边三角形的顶点</td><td>山顶</td><td>稳定</td></tr></table>

你检验了对 L1 的预测：探测器在旁边一点点处被释放，从鞍点滚出去并远离。而在 L4——尽管这个点位于山顶——探测器却留在附近，绕着这个点打转。最后你把伴星换重了（“较重的伴星，μ = 0.1”：占总质量的十分之一，而不是地球质量的八十分之一多一点）：这时探测器也远离了 L4。`,
    en: `You looked at the Earth and the Moon in a frame that turns once a month with the Moon. In it both stand still, and a small body feels three forces: the pull of the Earth, the pull of the Moon and the outward centrifugal force. The surface in the simulation is the corresponding energy landscape: funnels at the Earth and the Moon, falling away outside.

Five places stood out:

<table><tr><th>Point</th><th>Position</th><th>Shape in the surface</th><th>Behaviour</th></tr><tr><td>L1</td><td>on the Earth–Moon line, 58,000 km in front of the Moon</td><td>saddle</td><td>unstable</td></tr><tr><td>L2</td><td>on the line, 64,500 km behind the Moon</td><td>saddle</td><td>unstable</td></tr><tr><td>L3</td><td>on the line, on the far side of the Earth</td><td>saddle</td><td>unstable</td></tr><tr><td>L4, L5</td><td>apexes of equilateral triangles with the Earth and the Moon</td><td>peak</td><td>stable</td></tr></table>

You tested the prediction for L1: the probe was released a little way off, rolled out of the saddle and moved away. At L4, on the other hand – although the point lies on a peak – it stayed nearby and looped around the point. Finally you made the companion heavier ("heavy companion, μ = 0.1": a tenth of the total mass instead of just over an eightieth of the Earth's mass): now the probe moved away from L4 too.`
  },
  why: {
    de: `Von außen gesehen kreist ein Körper am Lagrange-Punkt einfach mit dem Mond um die Erde, in derselben Umlaufzeit von etwa einem Monat. Dafür braucht er die richtige [[zentripetalkraft|Zentripetalkraft]], und die liefern Erde und Mond gemeinsam. Im mitrotierenden System sieht man das als Kräftegleichgewicht mit der Zentrifugalkraft. Das gelingt nur an fünf Stellen.

**L1 bis L3:** Zwischen Erde und Mond zieht die Erde den Körper zu sich, der Mond in die Gegenrichtung. Am L1 ist die Summe so abgeschwächt, dass der Körper trotz der geringeren Entfernung zur Erde nicht schneller kreisen muss als der Mond. Ohne den Mond müsste er das nach Kepler III. Die Energielandschaft hat dort einen Sattel: In einer Richtung (entlang der Linie) geht es bergab, quer dazu bergauf. Wer ein wenig danebenliegt, rollt auf der Bergab-Seite davon. Darum sind L1, L2 und L3 instabil.

**L4 und L5:** Sie bilden mit Erde und Mond gleichseitige Dreiecke. Die beiden Anziehungskräfte ergeben zusammen eine Kraft, die genau zum gemeinsamen Schwerpunkt zeigt und genau die Größe der nötigen Zentripetalkraft hat. Die Fläche hat dort einen **Gipfel**. Ohne Bewegung würde ein Körper herunterrollen. Sobald er sich bewegt, lenkt die [[corioliskraft|Corioliskraft]] ihn zur Seite ab – sie steht immer senkrecht zur Geschwindigkeit und leistet keine Arbeit. Er bleibt auf einer Schleife um den Gipfel, statt abzurutschen.

Ob diese Ablenkung reicht, hängt vom Massenverhältnis ab. Ist der Begleiter schwerer als etwa 1/25 des Hauptkörpers, überwiegt die Instabilität, und die Sonde entfernt sich – so wie bei μ = 0,1 in deinem Versuch (das ist etwa 1/9 der Hauptmasse). Der Mond mit gut einem Achtzigstel der Erdmasse liegt klar darunter.`,
    zh: `从外面看，位于拉格朗日点的物体只是随月球绕地球运行，周期相同，大约一个月。为此它需要恰当的[[zentripetalkraft]]，由地球和月球共同提供。在随转参考系中，这表现为与离心力的平衡。这只在五个位置能做到。

**L1 到 L3：** 在地球和月球之间，地球把物体拉向自己，月球把它往反方向拉。在 L1 处合力被削弱，因此物体虽然离地球更近，却不必比月球转得更快。没有月球的话，按开普勒第三定律它就必须更快。能量地形在那里是一个鞍：沿连线方向向下，垂直方向向上。稍有偏差，就会朝向下的一侧滚走。所以 L1、L2、L3 不稳定。

**L4 和 L5：** 它们与地球、月球构成等边三角形。两个天体的引力合起来恰好指向共同的质心，大小正好等于所需的向心力。曲面在那里是一个**山顶**。不动的物体会滚下来。但只要它一运动，[[corioliskraft]]就使它侧向偏转——这个力总是垂直于速度，不做功。它沿一条环路绕着山顶运动，而不是滑下去。

这种偏转是否足够，取决于质量比。伴星如果重于主天体的约 1/25，不稳定性就占上风，探测器会远离——就像你实验中 μ = 0.1 的情形（约为主天体质量的 1/9）。月球只有地球质量的八十分之一多一点，远在其下。`,
    en: `Seen from outside, a body at a Lagrange point simply circles the Earth with the Moon, with the same period of about a month. For that it needs the right [[zentripetalkraft|centripetal force]], and the Earth and the Moon supply it together. In the rotating frame you see this as a balance with the centrifugal force. That only works at five places.

**L1 to L3:** between the Earth and the Moon the Earth pulls the body towards itself and the Moon pulls it the other way. At L1 the sum is weakened so much that the body, despite being closer to the Earth, does not have to circle faster than the Moon. Without the Moon it would have to, by Kepler III. The energy landscape there is a saddle: downhill in one direction (along the line), uphill across it. If you are a little off, you roll away on the downhill side. That is why L1, L2 and L3 are unstable.

**L4 and L5:** they form equilateral triangles with the Earth and the Moon. The two pulls together give a force that points exactly at the common centre of mass and has exactly the size of the centripetal force needed. The surface has a **peak** there. A body at rest would roll off. As soon as it moves, the [[corioliskraft|Coriolis force]] deflects it sideways – it is always perpendicular to the velocity and does no work. It stays on a loop around the peak instead of sliding off.

Whether this deflection is enough depends on the mass ratio. If the companion is heavier than about 1/25 of the main body, the instability wins and the probe moves away – as with μ = 0.1 in your experiment (about 1/9 of the main mass). The Moon, with just over an eightieth of the Earth's mass, is well below that.`
  },
  formula: {
    intro: {
      de: 'Ein einfaches Maß dafür, wie weit L1 und L2 vom kleineren Körper entfernt liegen, ist der **Hill-Radius**. Er folgt aus dem Vergleich: Die Anziehung des Begleiters (Masse m) soll gegen die Gezeitenwirkung des Hauptkörpers (Masse M) gerade noch bestehen. Er ist eine Näherung für m viel kleiner als M.',
      zh: '要大致知道 L1 和 L2 离较小的天体有多远，可以用**希尔半径**。它来自这样的比较：伴星（质量 m）的引力要刚好能抵得过主天体（质量 M）的潮汐作用。它是在 m 远小于 M 时的近似。',
      en: 'A simple measure of how far L1 and L2 lie from the smaller body is the **Hill radius**. It follows from a comparison: the pull of the companion (mass m) should just hold its own against the tidal effect of the main body (mass M). It is an approximation for m much smaller than M.'
    },
    eq: 'r ≈ a · (m / (3 M))^(1/3)',
    read: {
      de: 'r ist ungefähr a mal die dritte Wurzel aus m geteilt durch 3 M.',
      zh: 'r 约等于 a 乘以 m 除以 3 M 的三次方根。',
      en: 'r is about a times the cube root of m divided by 3 M.'
    },
    symbols: [
      ['r', { de: 'Abstand von L1 bzw. L2 zum Begleiter, in km', zh: 'L1 或 L2 到伴星的距离，单位 km', en: 'distance of L1 or L2 from the companion, in km' }],
      ['a', { de: 'Abstand der beiden Körper voneinander, in km', zh: '两个天体之间的距离，单位 km', en: 'distance between the two bodies, in km' }],
      ['m, M', { de: 'Masse des Begleiters bzw. des Hauptkörpers (nur das Verhältnis zählt)', zh: '伴星和主天体的质量（只有比值起作用）', en: 'mass of the companion and of the main body (only the ratio matters)' }]
    ],
    example: {
      de: `**Erde–Mond:** a = 384 400 km, M / m ≈ 81,3. Dann ist m / (3 M) = 1 / 243,9, die dritte Wurzel davon ≈ 0,160. Also r ≈ 0,160 · 384 400 km ≈ **61 500 km**. In der Simulation liegen L1 bei 58 000 km und L2 bei 64 500 km – die Näherung liegt dazwischen.

**Sonne–Erde:** M / m ≈ 333 000, also m / (3 M) ≈ 1 / 1 000 000. Die dritte Wurzel ist 1 / 100, und mit a = 149,6 Millionen km folgt r ≈ **1,5 Millionen km**. Das passt zu den Lagen von SOHO und dem James-Webb-Teleskop.`,
      zh: `**地球—月球：** a = 384 400 km，M / m ≈ 81.3。于是 m / (3 M) = 1 / 243.9，它的三次方根 ≈ 0.160。所以 r ≈ 0.160 · 384 400 km ≈ **61 500 km**。模拟中 L1 在 58 000 km，L2 在 64 500 km——近似值落在两者之间。

**太阳—地球：** M / m ≈ 333 000，所以 m / (3 M) ≈ 1 / 1 000 000。三次方根是 1 / 100，取 a = 1.496 亿 km，得 r ≈ **150 万 km**。这与 SOHO 和詹姆斯·韦布望远镜所在的位置相符。`,
      en: `**Earth–Moon:** a = 384,400 km, M / m ≈ 81.3. Then m / (3 M) = 1 / 243.9, whose cube root is ≈ 0.160. So r ≈ 0.160 · 384,400 km ≈ **61,500 km**. In the simulation L1 is at 58,000 km and L2 at 64,500 km – the approximation lies between them.

**Sun–Earth:** M / m ≈ 333,000, so m / (3 M) ≈ 1 / 1,000,000. The cube root is 1 / 100, and with a = 149.6 million km we get r ≈ **1.5 million km**. That fits the positions of SOHO and the James Webb telescope.`
    },
    deeper: {
      de: 'Woher kommt die Stabilitätsgrenze etwa 1/25? Entwickelt man die Bewegungsgleichung im mitrotierenden System um L4 (kleine Auslenkung), erhält man eine Gleichung für die Eigenfrequenzen. Sie hat nur dann rein schwingende Lösungen, wenn m / (M + m) kleiner als etwa 0,0385 ist – das ist die Grenze nach Routh. Erde–Mond (≈ 0,012), Sonne–Jupiter (≈ 0,001) und Sonne–Erde (≈ 0,000003) liegen darunter.',
      zh: '稳定界限大约 1/25 从何而来？把随转参考系中的运动方程在 L4 附近（小偏移）展开，得到关于本征频率的方程。只有当 m / (M + m) 小于约 0.0385 时，它才只有纯振荡解——这就是劳斯判据给出的界限。地月（≈ 0.012）、日木（≈ 0.001）和日地（≈ 0.000003）都在其下。',
      en: 'Where does the stability limit of about 1/25 come from? Expand the equation of motion in the rotating frame around L4 (small displacement) and you get an equation for the natural frequencies. It has purely oscillating solutions only if m / (M + m) is smaller than about 0.0385 – that is the limit according to Routh. Earth–Moon (≈ 0.012), Sun–Jupiter (≈ 0.001) and Sun–Earth (≈ 0.000003) are below it.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am Lagrange-Punkt gibt es keine Schwerkraft.“', zh: '“拉格朗日点上没有引力。”', en: '"There is no gravity at a Lagrange point."' },
      fix: {
        de: 'Die Anziehung von Erde und Mond ist dort ganz normal da. Sie ist nur genau so groß, dass sie einen Körper auf die gemeinsame Kreisbahn zwingt. Im mitrotierenden System hebt die Zentrifugalkraft sie auf.',
        zh: '那里地球和月球的引力完全正常存在。它恰好大到能迫使物体走上共同的圆轨道。在随转参考系中，离心力与它抵消。',
        en: 'The pull of the Earth and the Moon is there as usual. It is just exactly big enough to force a body onto the common circular path. In the rotating frame the centrifugal force cancels it.'
      }
    },
    {
      claim: { de: '„Ein Körper am Lagrange-Punkt steht im Raum still.“', zh: '“拉格朗日点上的物体在空间中静止。”', en: '"A body at a Lagrange point stands still in space."' },
      fix: {
        de: 'Er ruht nur im mitrotierenden System. Von außen kreist er mit dem Mond einmal im Monat um die Erde. Die Lagrange-Punkte wandern mit.',
        zh: '它只是在随转参考系中静止。从外面看，它随月球每月绕地球一圈。拉格朗日点也跟着转。',
        en: 'It only rests in the rotating frame. Seen from outside it circles the Earth once a month with the Moon. The Lagrange points move along.'
      }
    },
    {
      claim: { de: '„L4 liegt auf einem Gipfel, also muss eine Sonde dort herunterrollen.“', zh: '“L4 在山顶，所以探测器一定会从那里滚下来。”', en: '"L4 lies on a peak, so a probe must roll off it."' },
      fix: {
        de: 'Das wäre so, wenn man nur die Energielandschaft betrachtet und die Bewegung vergisst. Die Corioliskraft lenkt jeden bewegten Körper seitlich ab und hält ihn auf einer Schleife um L4 – solange der Begleiter weniger als etwa 1/25 der Hauptmasse hat.',
        zh: '只看能量地形、忘了运动，才会这样想。[[corioliskraft]]使每个运动的物体侧向偏转，让它沿环路绕着 L4 运动——只要伴星质量小于主天体的约 1/25。',
        en: 'That would be true if you only looked at the energy landscape and forgot the motion. The Coriolis force deflects every moving body sideways and keeps it on a loop around L4 – as long as the companion has less than about 1/25 of the main mass.'
      }
    },
    {
      claim: { de: '„Eine Sonde am Lagrange-Punkt braucht keinen Treibstoff.“', zh: '“拉格朗日点上的探测器不需要燃料。”', en: '"A probe at a Lagrange point needs no fuel."' },
      fix: {
        de: 'An L1, L2 und L3 wachsen kleine Abweichungen an. Sonden wie das James-Webb-Teleskop müssen ihre Lage alle paar Wochen mit kleinen Schüben korrigieren. Nur bei L4 und L5 bleibt ein Körper von selbst in der Nähe.',
        zh: '在 L1、L2 和 L3，微小偏差会不断增大。像詹姆斯·韦布望远镜这样的探测器必须每隔几周用小推力修正位置。只有在 L4 和 L5，物体才会自己留在附近。',
        en: 'At L1, L2 and L3 small deviations grow. Probes like the James Webb telescope must correct their position with small burns every few weeks. Only at L4 and L5 does a body stay nearby by itself.'
      }
    }
  ],
  life: {
    de: `**Sonnenbeobachtung:** Am Sonne-Erde-L1, 1,5 Millionen km von der Erde entfernt, beobachtet die Sonde SOHO die Sonne ununterbrochen: Dort steht sie immer zwischen Sonne und Erde, und nie schiebt sich die Erde dazwischen.

**Blick ins All:** Das James-Webb-Teleskop kreist um den Sonne-Erde-L2. Sonne, Erde und Mond liegen von dort aus alle auf derselben Seite, das Teleskop kann sie mit einem Sonnenschild abschirmen und bleibt kalt – das braucht ein Infrarotteleskop.

**Trojaner:** An Jupiters L4 und L5, 60° vor und hinter dem Planeten auf seiner Bahn, sammeln sich Tausende von Asteroiden. Sie kreisen mit Jupiter um die Sonne und bleiben dank der Corioliskraft auf ihren Schleifen.

**Rückblick auf den Weg durch die Mechanik:** An den Lagrange-Punkten treffen sich viele Werkzeuge der Mechanik: Gravitation, Kreisbewegung, Kräfte im rotierenden Bezugssystem, Energielandschaft und Stabilität.`,
    zh: `**观测太阳：** 在日地 L1 点，距地球 150 万 km，SOHO 探测器不间断地观测太阳：它总是在太阳和地球之间，地球永远不会挡在中间。

**眺望宇宙：** 詹姆斯·韦布望远镜绕日地 L2 点运行。从那里看，太阳、地球和月球都在同一侧，望远镜可以用遮阳板把它们挡住，保持低温——这正是红外望远镜所需要的。

**特洛伊小行星：** 在木星的 L4 和 L5 点，即木星轨道上它前后 60° 的位置，聚集着数千颗小行星。它们与木星一起绕太阳运行，并靠科里奥利力留在自己的环路上。

**回顾力学之路：** 在拉格朗日点，力学的许多工具汇合在一起：引力、圆周运动、旋转参考系中的力、能量地形，还有稳定性。`,
    en: `**Watching the Sun:** at the Sun–Earth L1, 1.5 million km from the Earth, the SOHO probe watches the Sun without interruption: from there it always stands between the Sun and the Earth, and the Earth never moves in the way.

**Looking into space:** the James Webb telescope circles the Sun–Earth L2. From there the Sun, Earth and Moon all lie on the same side, so the telescope can shield them with a sun shield and stay cold – which an infrared telescope needs.

**Trojans:** at Jupiter's L4 and L5, 60° ahead of and behind the planet on its orbit, thousands of asteroids gather. They circle the Sun with Jupiter and stay on their loops thanks to the Coriolis force.

**Looking back along the path through mechanics:** at the Lagrange points many tools of mechanics meet: gravitation, circular motion, forces in a rotating frame, the energy landscape and stability.`
  },
  quiz: [
    {
      q: { de: 'Ein Begleiter hat nur 1/50 der Masse seines Hauptkörpers. Was gilt für L4 und L5?', zh: '一个伴星的质量只有主天体的 1/50。关于 L4 和 L5 哪句话对？', en: 'A companion has only 1/50 of the mass of its main body. What holds for L4 and L5?' },
      options: [
        { de: 'Sie können stabil sein, weil 1/50 unter etwa 1/25 liegt.', zh: '它们可以是稳定的，因为 1/50 小于约 1/25。', en: 'They can be stable, because 1/50 is below about 1/25.' },
        { de: 'Sie sind instabil, weil sie auf Gipfeln liegen.', zh: '它们不稳定，因为位于山顶。', en: 'They are unstable, because they lie on peaks.' },
        { de: 'Es gibt dann keine Lagrange-Punkte.', zh: '这时没有拉格朗日点。', en: 'Then there are no Lagrange points.' },
        { de: 'Sie sind nur stabil, wenn der Begleiter genau 1/25 hat.', zh: '只有当伴星质量恰为 1/25 时它们才稳定。', en: 'They are stable only if the companion has exactly 1/25.' }
      ],
      answer: 0,
      explain: { de: 'Die Bedingung lautet: Begleiter leichter als etwa 1/25 des Hauptkörpers. Dann hält die Corioliskraft einen Körper trotz Gipfel in der Nähe von L4 und L5.', zh: '条件是：伴星轻于主天体的约 1/25。这时尽管在山顶，科里奥利力仍使物体留在 L4 和 L5 附近。', en: 'The condition is: companion lighter than about 1/25 of the main body. Then the Coriolis force keeps a body near L4 and L5 despite the peak.' }
    },
    {
      q: { de: 'Wie weit ist der Erde–Mond-Punkt L4 von der Erde und vom Mond entfernt (Abstand Erde–Mond 384 400 km)?', zh: '地月 L4 点距地球和月球各有多远（地月距离 384 400 km）？', en: 'How far is the Earth–Moon point L4 from the Earth and from the Moon (Earth–Moon distance 384,400 km)?' },
      options: [
        { de: 'Von beiden je 384 400 km.', zh: '距两者各 384 400 km。', en: '384,400 km from each.' },
        { de: 'Von beiden je 192 200 km.', zh: '距两者各 192 200 km。', en: '192,200 km from each.' },
        { de: '58 000 km vom Mond und 384 400 km von der Erde.', zh: '距月球 58 000 km，距地球 384 400 km。', en: '58,000 km from the Moon and 384,400 km from the Earth.' }
      ],
      answer: 0,
      explain: { de: 'L4 bildet mit Erde und Mond ein gleichseitiges Dreieck, alle drei Seiten sind gleich lang.', zh: 'L4 与地球和月球构成等边三角形，三条边一样长。', en: 'L4 forms an equilateral triangle with the Earth and the Moon; all three sides are equally long.' }
    },
    {
      q: { de: 'Ein Körper im Erde–Mond-System steht am L4 im mitrotierenden System still. Welche Umlaufzeit um die Erde hat er, von außen gesehen?', zh: '地月系统中的一个物体在随转参考系中静止于 L4。从外面看，它绕地球一圈需要多长时间？', en: 'A body in the Earth–Moon system rests at L4 in the rotating frame. What is its period around the Earth, seen from outside?' },
      options: [
        { de: 'Dieselbe wie der Mond, etwa ein Monat.', zh: '和月球相同，大约一个月。', en: 'The same as the Moon, about a month.' },
        { de: 'Ein Tag, wie die Erddrehung.', zh: '一天，与地球自转相同。', en: 'One day, like the Earth’s rotation.' },
        { de: 'Ein Jahr, wie die Erde um die Sonne.', zh: '一年，与地球绕太阳相同。', en: 'One year, like the Earth around the Sun.' }
      ],
      answer: 0,
      explain: { de: 'Das System rotiert mit dem Mond. Ein dort ruhender Körper dreht sich mit, also hat er dieselbe Umlaufzeit wie der Mond.', zh: '这个参考系随月球转动。在其中静止的物体跟着转，所以周期与月球相同。', en: 'The frame rotates with the Moon. A body resting in it turns along, so it has the same period as the Moon.' }
    }
  ],
  ledger: [
    { v: 58000, calc: () => 58000, note: 'L1 distance in front of the Moon, km (lesson)' },
    { v: 64500, calc: () => 64500, note: 'L2 distance behind the Moon, km (lesson)' },
    { v: 243.9, calc: () => 3 * 81.3, note: '3 M/m, Earth–Moon' },
    { v: 0.160, calc: () => Math.cbrt(1 / (3 * 81.3)), note: 'cube root, Earth–Moon' },
    { v: 61500, calc: () => 384400 * Math.cbrt(1 / (3 * 81.3)), approx: true, note: 'Hill radius Earth–Moon, km' },
    { v: 1000000, calc: () => 3 * 333000, approx: true, note: '3 M/m, Sun–Earth ≈ 1e6' },
    { v: 1500000, calc: () => 149.6e6 * Math.cbrt(1 / (3 * 333000)), approx: true, note: 'Hill radius Sun–Earth, km' },
    { v: 9, calc: () => (1 - 0.1) / 0.1, note: 'M/m for mu = 0.1 (heavy companion), i.e. m/M = 1/9' },
    { v: 0.0385, calc: () => 0.0385, note: 'Routh limit (given)' },
    { v: 0.012, calc: () => 1 / 81.3, approx: true, note: 'm/(M+m) Earth–Moon' },
    { v: 0.001, calc: () => 1 / 1048, approx: true, note: 'm/(M+m) Sun–Jupiter' },
    { v: 0.000003, calc: () => 1 / 333000, approx: true, note: 'm/(M+m) Sun–Earth' }
  ]
});
