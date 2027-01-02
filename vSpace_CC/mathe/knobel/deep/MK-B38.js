/* MK-B38 · Wissen: Das versteckte gleichschenklige Dreieck */
Lab.deep({
  id: 'MK-B38',
  lead: {
    de: 'Eine Parallele und eine Winkelhalbierende in derselben Figur sind kein Zufall. Zusammen erzeugen sie zwei gleiche Winkel, und daraus folgen zwei gleiche Längen.',
    zh: '同一图形里既有平行线又有角平分线，不是偶然。它们合起来产生两个相等的角，于是有两条相等的边。',
    en: 'A parallel and an angle bisector in the same figure are no coincidence. Together they create two equal angles, and from this two equal lengths follow.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>gegeben</th><th>folgt</th></tr><tr><td>Parallelogramm</td><td>AB = 10, AD = 6</td><td>DE = 6, EC = 4</td></tr><tr><td>Parallelogramm</td><td>AB = 10, AD = 5</td><td>DE = 5, EC = 5</td></tr><tr><td>Dreieck</td><td>AB = 8, AC = 7, BC = 9</td><td>Umfang ADE = 15</td></tr><tr><td>Dreieck</td><td>AB = 8, AC = 7, BC = 11</td><td>Umfang ADE = 15</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>已知</th><th>推出</th></tr><tr><td>平行四边形</td><td>AB = 10, AD = 6</td><td>DE = 6, EC = 4</td></tr><tr><td>平行四边形</td><td>AB = 10, AD = 5</td><td>DE = 5, EC = 5</td></tr><tr><td>三角形</td><td>AB = 8, AC = 7, BC = 9</td><td>ADE 周长 = 15</td></tr><tr><td>三角形</td><td>AB = 8, AC = 7, BC = 11</td><td>ADE 周长 = 15</td></tr></table>',
    en: '<table><tr><th>figure</th><th>given</th><th>follows</th></tr><tr><td>parallelogram</td><td>AB = 10, AD = 6</td><td>DE = 6, EC = 4</td></tr><tr><td>parallelogram</td><td>AB = 10, AD = 5</td><td>DE = 5, EC = 5</td></tr><tr><td>triangle</td><td>AB = 8, AC = 7, BC = 9</td><td>perimeter ADE = 15</td></tr><tr><td>triangle</td><td>AB = 8, AC = 7, BC = 11</td><td>perimeter ADE = 15</td></tr></table>'
  },
  why: {
    de: '**Warum sind die Winkel gleich?** Die Halbierende macht aus dem Winkel bei A zwei gleiche Hälften. Die eine Hälfte liegt zwischen der Halbierenden und AB. Weil DC parallel zu AB ist, taucht genau dieser Winkel bei E noch einmal auf, als **Wechselwinkel**. Im Dreieck AED stehen damit bei A und bei E gleiche Winkel.\n\n**Warum sind dann zwei Seiten gleich?** In jedem Dreieck liegen gleichen Winkeln gleiche Seiten gegenüber. Dem Winkel bei E liegt AD gegenüber, dem Winkel bei A die Seite DE. Achte auf diese Zuordnung, hier passieren die meisten Fehler.\n\n**Warum spielt der Winkel des Parallelogramms keine Rolle?** In der Begründung kommt seine Größe nicht vor. Nur „halbiert“ und „parallel“ werden benutzt. Was in einem Beweis nicht vorkommt, darf man ändern, ohne dass sich das Ergebnis ändert. So erkennt man auch, welche Angaben einer Aufgabe überflüssig sind.\n\n**Warum hängt der kleine Umfang nicht von BC ab?** Auf der Parallelen durch I entstehen zwei gleichschenklige Dreiecke: DB = DI und EC = EI. Gehe nun um das Dreieck ADE herum. Der Weg von D nach E zerfällt in DI und IE. Klappe DI auf DB und IE auf EC. Aus dem Rundweg wird AB und AC, und BC kommt nirgends vor.\n\n**Gilt auch die Umkehrung?** Ja. Ist AD = DE und DC parallel zu AB, dann halbiert AE den Winkel bei A. Und ist AD = DE und halbiert AE den Winkel, dann ist DE parallel zu AB. Drei Aussagen, von denen je zwei die dritte erzwingen. Damit kann man Parallelen auch **nachweisen**.\n\n**Was ist mit dem Außenwinkel?** Halbiert man statt des Innenwinkels den Außenwinkel, entsteht wieder ein gleichschenkliges Dreieck, nur auf der anderen Seite. Auch dann hilft dieselbe Kette: halbieren, Wechselwinkel, gleiche Seiten.\n\n**Musterlösung: vom Umfang zu den Seiten.** „In einem Parallelogramm ABCD trifft die Winkelhalbierende bei A die Seite DC im Punkt E. Es ist DE = 7 und EC = 4. Wie groß ist der Umfang? Weil DC parallel zu AB ist, gilt Winkel DEA = Winkel EAB (Wechselwinkel). Weil AE halbiert, gilt Winkel EAB = Winkel DAE. Also ist das Dreieck AED gleichschenklig mit AD = DE = 7. Ferner ist DC = 7 + 4 = 11. Der Umfang ist 2 · (11 + 7) = 36.“\n\nNenne in der Lösung immer den **Grund** jeder Gleichheit in Klammern. Ohne „Wechselwinkel“ fehlt der entscheidende Schritt.',
    zh: '**为什么角相等？** 角平分线把 A 处的角分成相等的两半，其中一半夹在角平分线和 AB 之间。因为 DC 平行于 AB，这个角在 E 处又出现了一次，就是**内错角**。于是三角形 AED 在 A 和 E 处的角相等。\n\n**为什么两条边就相等？** 任何三角形中，等角对等边。E 处的角对着 AD，A 处的角对着 DE。注意这种对应，大多数错误都出在这里。\n\n**为什么平行四边形的角没有影响？** 理由中没有用到它的大小，只用了“平分”和“平行”。证明里没有出现的东西，改变它也不会改变结果。这样也能看出题目里哪些条件是多余的。\n\n**为什么小三角形的周长与 BC 无关？** 过 I 的平行线上出现两个等腰三角形：DB = DI，EC = EI。现在沿三角形 ADE 走一圈。从 D 到 E 的路分成 DI 和 IE。把 DI 翻到 DB，把 IE 翻到 EC，这一圈就变成 AB 加 AC，BC 根本没有出现。\n\n**反过来也成立吗？** 成立。如果 AD = DE 而且 DC 平行于 AB，那么 AE 平分 A 处的角。如果 AD = DE 而且 AE 平分这个角，那么 DE 平行于 AB。三句话中任意两句都推出第三句。所以也能用它来**证明**平行。\n\n**外角呢？** 如果平分的不是内角而是外角，同样出现一个等腰三角形，只是在另一侧。推理的链条一样：平分、内错角、等边。\n\n**标准解答：由已知线段求周长。** “平行四边形 ABCD 中，A 处的角平分线交 DC 于 E，DE = 7，EC = 4。周长是多少？因为 DC 平行于 AB，角 DEA = 角 EAB（内错角）。因为 AE 是平分线，角 EAB = 角 DAE。所以三角形 AED 是等腰的，AD = DE = 7。又 DC = 7 + 4 = 11。周长是 2 × (11 + 7) = 36。”\n\n解答中每个等式的**理由**都要写在括号里。不写“内错角”，就缺了关键的一步。',
    en: '**Why are the angles equal?** The bisector splits the angle at A into two equal halves. One half lies between the bisector and AB. Because DC is parallel to AB, exactly this angle appears once more at E, as an **alternate angle**. So in the triangle AED there are equal angles at A and at E.\n\n**Why are two sides then equal?** In every triangle equal sides lie opposite equal angles. Opposite the angle at E lies AD, opposite the angle at A lies the side DE. Watch this assignment, most mistakes happen here.\n\n**Why does the angle of the parallelogram not matter?** Its size does not occur in the reasoning. Only “bisects” and “parallel” are used. Whatever does not occur in a proof may be changed without changing the result. In this way you also see which data of a problem are superfluous.\n\n**Why does the small perimeter not depend on BC?** On the parallel through I two isosceles triangles arise: DB = DI and EC = EI. Now walk around the triangle ADE. The way from D to E splits into DI and IE. Flip DI onto DB and IE onto EC. The round trip becomes AB and AC, and BC occurs nowhere.\n\n**Does the converse hold too?** Yes. If AD = DE and DC is parallel to AB, then AE bisects the angle at A. And if AD = DE and AE bisects the angle, then DE is parallel to AB. Three statements of which any two force the third. So you can also **prove** parallels with it.\n\n**What about the exterior angle?** If you bisect the exterior angle instead of the interior one, an isosceles triangle arises again, only on the other side. Then too the same chain helps: bisect, alternate angles, equal sides.\n\n**Model solution: from pieces to the perimeter.** “In a parallelogram ABCD the angle bisector at A meets the side DC in the point E. DE = 7 and EC = 4. What is the perimeter? Because DC is parallel to AB, angle DEA = angle EAB (alternate angles). Because AE bisects, angle EAB = angle DAE. So the triangle AED is isosceles with AD = DE = 7. Furthermore DC = 7 + 4 = 11. The perimeter is 2 · (11 + 7) = 36.”\n\nIn a solution always name the **reason** for every equality in brackets. Without “alternate angles” the decisive step is missing.'
  },
  formula: {
    intro: { de: 'E liegt auf DC, und DC ist parallel zu AB:', zh: 'E 在 DC 上，DC 平行于 AB：', en: 'E lies on DC, and DC is parallel to AB:' },
    eq: { de: 'AE halbiert den Winkel bei A ⟺ AD = DE', zh: 'AE 平分 A 处的角 ⟺ AD = DE', en: 'AE bisects the angle at A ⟺ AD = DE' },
    read: {
      de: 'Halbierende und gleiche Längen gehören bei Parallelen untrennbar zusammen.',
      zh: '有平行线时，角平分线与等长不可分离。',
      en: 'With parallels, bisector and equal lengths belong together inseparably.'
    },
    symbols: [
      ['E', { de: 'Schnittpunkt der Halbierenden mit DC', zh: '角平分线与 DC 的交点', en: 'intersection of the bisector with DC' }],
      ['⟺', { de: 'gilt in beide Richtungen', zh: '两个方向都成立', en: 'holds in both directions' }]
    ],
    example: { de: 'AB = 10, AD = 6: DE = 6 und EC = 10 − 6 = 4.', zh: 'AB = 10，AD = 6：DE = 6，EC = 10 − 6 = 4。', en: 'AB = 10, AD = 6: DE = 6 and EC = 10 − 6 = 4.' }
  },
  mistakes: [
    {
      claim: { de: '„Die Halbierende trifft die Gegenseite in der Mitte.“', zh: '“角平分线交对边于中点。”', en: '“The bisector meets the opposite side in the middle.”' },
      fix: {
        de: 'Nur wenn AB doppelt so lang ist wie AD. Halbiert wird der Winkel, nicht die Seite.',
        zh: '只有 AB 是 AD 的两倍时才对。被平分的是角，不是边。',
        en: 'Only if AB is twice as long as AD. The angle is bisected, not the side.'
      }
    },
    {
      claim: { de: '„Gleich sind AE und DE.“', zh: '“相等的是 AE 和 DE。”', en: '“AE and DE are equal.”' },
      fix: {
        de: 'AE ist die Basis. Gleich sind die Seiten gegenüber den gleichen Winkeln: AD und DE.',
        zh: 'AE 是底边。相等的是等角所对的边：AD 和 DE。',
        en: 'AE is the base. Equal are the sides opposite the equal angles: AD and DE.'
      }
    },
    {
      claim: { de: '„Man sieht doch, dass die Winkel gleich sind.“', zh: '“一看就知道角相等。”', en: '“You can see that the angles are equal.”' },
      fix: {
        de: 'Eine Zeichnung beweist nichts. Nenne den Grund: Wechselwinkel an Parallelen.',
        zh: '图不能代替证明。要写出理由：平行线的内错角。',
        en: 'A drawing proves nothing. Name the reason: alternate angles at parallels.'
      }
    }
  ],
  life: {
    de: '**Papierstreifen:** Falte einen Streifen mit parallelen Rändern schräg. Die doppelt liegende Stelle ist immer ein gleichschenkliges Dreieck. Falten halbiert nämlich einen Winkel, und die Ränder sind parallel.\n\n**Billard:** Auch beim Abprallen an einer Bande sind zwei Winkel gleich. Oft hilft dann eine Parallele zur Bande.\n\n**Zimmerei:** Eine Gehrung halbiert den Winkel zwischen zwei Latten. Gleich breite Latten passen darum genau zusammen.\n\n**Aufgabe zum Weiterdenken:** In einem Parallelogramm schneiden sich die Winkelhalbierenden bei A und B. Unter welchem Winkel? Was für ein Viereck bilden alle vier Winkelhalbierenden?',
    zh: '**纸条：** 把一条边缘平行的纸条斜着折一下，重叠处总是等腰三角形。因为折叠平分了一个角，而边缘是平行的。\n\n**台球：** 球碰库边反弹时也有两个相等的角，作一条库边的平行线常常有用。\n\n**木工：** 斜接缝平分两根木条之间的角，所以一样宽的木条正好拼合。\n\n**思考题：** 平行四边形中，A 和 B 处的角平分线以多大的角相交？四条角平分线围成什么四边形？',
    en: '**Paper strip:** fold a strip with parallel edges at a slant. The part that lies double is always an isosceles triangle. For folding bisects an angle, and the edges are parallel.\n\n**Billiards:** when a ball bounces off a cushion, two angles are equal too. Then a parallel to the cushion often helps.\n\n**Carpentry:** a mitre joint bisects the angle between two slats. That is why slats of equal width fit together exactly.\n\n**A problem to think about:** in a parallelogram the angle bisectors at A and B intersect. At which angle? What kind of quadrilateral do all four angle bisectors form?'
  },
  quiz: [
    {
      q: {
        de: 'Parallelogramm mit Umfang 30. Die Halbierende bei A trifft DC in der Mitte. Wie lang ist AD?',
        zh: '平行四边形周长 30，A 处的角平分线交 DC 于中点。AD 多长？',
        en: 'Parallelogram with perimeter 30. The bisector at A meets DC in the middle. How long is AD?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '7,5', zh: '7.5', en: '7.5' }, { de: '10', zh: '10', en: '10' }],
      answer: 0,
      explain: { de: 'Dann ist DC = 2 · AD, der Umfang 6 · AD = 30.', zh: '这时 DC = 2 × AD，周长 6 × AD = 30。', en: 'Then DC = 2 · AD and the perimeter is 6 · AD = 30.' }
    },
    {
      q: {
        de: 'In der Dreiecksfigur ist BD = 3 und CE = 4. Wie lang ist DE?',
        zh: '在三角形图中，BD = 3，CE = 4。DE 多长？',
        en: 'In the triangle figure BD = 3 and CE = 4. How long is DE?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '3,5', zh: '3.5', en: '3.5' }, { de: '7', zh: '7', en: '7' }],
      answer: 2,
      explain: { de: 'DE = DI + IE = 3 + 4.', zh: 'DE = DI + IE = 3 + 4。', en: 'DE = DI + IE = 3 + 4.' }
    },
    {
      q: {
        de: 'Welche Angabe ist überflüssig, wenn man EC im Parallelogramm sucht?',
        zh: '求平行四边形中的 EC 时，哪个条件是多余的？',
        en: 'Which piece of data is superfluous when you look for EC in the parallelogram?'
      },
      options: [
        { de: 'AB = 10', zh: 'AB = 10', en: 'AB = 10' },
        { de: 'der Winkel bei A ist 70°', zh: 'A 处的角是 70°', en: 'the angle at A is 70°' },
        { de: 'AD = 6', zh: 'AD = 6', en: 'AD = 6' }
      ],
      answer: 1,
      explain: { de: 'EC = AB − AD, der Winkel kommt nicht vor.', zh: 'EC = AB − AD，与角无关。', en: 'EC = AB − AD, the angle does not occur.' }
    }
  ],
  ledger: [
    { v: 4, calc: () => 10 - 6, note: '' },
    { v: 15, calc: () => 8 + 7, note: '' },
    { v: 11, calc: () => 7 + 4, note: '' },
    { v: 36, calc: () => 2 * (11 + 7), note: '' },
    { v: 5, calc: () => 30 / 6, note: '' },
    { v: 7, calc: () => 3 + 4, note: '' }
  ]
});
