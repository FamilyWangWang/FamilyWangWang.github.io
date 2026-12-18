/* O-B12 · Wissen: Der Verkehrsspiegel / 交通反光镜 / The traffic mirror */
Lab.deep({
  id: 'O-B12',
  lead: {
    de: 'Ein nach außen gewölbter Spiegel ([[woelbspiegel]]) zeigt bei gleicher Größe und gleichem Abstand einen viel größeren Bereich als ein ebener Spiegel. Das [[reflexionsgesetz]] gilt dabei überall – nur steht die Spiegelfläche am Rand schräg. Der Preis: Alles erscheint kleiner.',
    zh: '向外凸起的镜子（[[woelbspiegel]]）在大小和距离相同的情况下，比平面镜显示的范围大得多。[[reflexionsgesetz]]在每一点都成立——只是镜面在边缘处是倾斜的。代价是：所有东西都显得更小。',
    en: 'A mirror that bulges outwards ([[woelbspiegel]]) shows a much larger area than a flat mirror of the same size at the same distance. The [[reflexionsgesetz]] holds everywhere – the mirror surface is just slanted at the edge. The price: everything looks smaller.'
  },
  seen: {
    de: `Du hast aus 3 m Abstand in einen 40 cm breiten Spiegel geschaut; rings um ihn standen 8 Autos. Beim **ebenen** Spiegel war kein einziges Auto zu sehen: Das Sichtfeld beträgt nur rund 8°. Dann hast du die Wölbung verstärkt (der Radius R wird kleiner):

<table><tr><th>Spiegel</th><th>Sichtfeld</th><th>sichtbare Autos</th></tr><tr><td>eben</td><td>rund 8°</td><td>0 von 8</td></tr><tr><td>R = 2 m</td><td>rund 31°</td><td>2 von 8</td></tr><tr><td>R = 1 m</td><td>rund 54°</td><td>4 von 8</td></tr><tr><td>R = 0,5 m</td><td>rund 102°</td><td>8 von 8</td></tr></table>

Für die Ausfahrt brauchtest du mindestens 45°. Mit R = 2 m waren es nur 31° – zu wenig. Mit R = 1 m waren es 54° – das reicht. Also ist R = 1 m von den Spiegeln des Experiments der am wenigsten gewölbte, der das schafft.

Beim stärksten Spiegel (R = 0,5 m) sind alle Autos zu sehen, aber jedes ist nur noch klein.`,
    zh: `你从 3 m 远处看一面 40 cm 宽的镜子；镜子四周停着 8 辆汽车。**平面**镜里一辆车也看不到：视野只有大约 8°。然后你把弯曲加大（半径 R 变小）：

<table><tr><th>镜子</th><th>视野</th><th>能看到的汽车</th></tr><tr><td>平面</td><td>约 8°</td><td>8 辆中的 0 辆</td></tr><tr><td>R = 2 m</td><td>约 31°</td><td>8 辆中的 2 辆</td></tr><tr><td>R = 1 m</td><td>约 54°</td><td>8 辆中的 4 辆</td></tr><tr><td>R = 0.5 m</td><td>约 102°</td><td>8 辆中的 8 辆</td></tr></table>

出口处至少需要 45° 的视野。R = 2 m 时只有 31°——不够。R = 1 m 时有 54°——够用。所以在实验的这几面镜子中，R = 1 m 是能做到的弯曲最小的。

最强的镜子（R = 0.5 m）能看到所有汽车，但每辆车都只剩一点点大。`,
    en: `You looked from 3 m away into a 40 cm wide mirror; 8 cars stood around it. In the **flat** mirror not a single car was visible: the field of view is only about 8°. Then you increased the curvature (the radius R gets smaller):

<table><tr><th>mirror</th><th>field of view</th><th>visible cars</th></tr><tr><td>flat</td><td>about 8°</td><td>0 of 8</td></tr><tr><td>R = 2 m</td><td>about 31°</td><td>2 of 8</td></tr><tr><td>R = 1 m</td><td>about 54°</td><td>4 of 8</td></tr><tr><td>R = 0.5 m</td><td>about 102°</td><td>8 of 8</td></tr></table>

For the exit you needed at least 45°. With R = 2 m there were only 31° – too little. With R = 1 m there were 54° – enough. So of the mirrors in the experiment, R = 1 m is the least curved one that manages it.

With the strongest mirror (R = 0.5 m) all cars are visible, but each one is tiny.`
  },
  why: {
    de: `Ein ebener Spiegel ist wie ein Fenster, das in die Spiegelwelt führt: Du siehst nur das, was in der Richtung deines Blickes durch dieses Fenster passt. Aus 3 m Abstand und bei 40 cm Breite ist das ein schmaler Streifen – etwa 8°.

Beim Wölbspiegel gilt an jeder Stelle genau dasselbe [[reflexionsgesetz]]: Einfallswinkel gleich Ausfallswinkel, gemessen am [[lot]]. Aber das Lot zeigt nicht überall in dieselbe Richtung. In der Mitte zeigt es zu dir, am Rand zeigt es schräg nach außen. Deshalb wirft der Rand Licht, das von weit seitlich kommt, zu deinem Auge. Je kleiner der Radius, desto schräger steht der Rand, und desto weiter seitlich liegt der Bereich, den du noch siehst.

Dafür wird ein großer Bereich auf dieselbe Spiegelfläche gepresst. Jedes Auto bekommt weniger Platz und erscheint kleiner. Kleine Bilder hält das Gehirn für weit entfernt – man überschätzt darum Entfernungen.

Deshalb wählt man nicht den stärksten Spiegel, sondern einen, der für den Zweck gerade reicht.`,
    zh: `平面镜像一扇通向镜中世界的窗：你只能看到沿视线方向能穿过这扇窗的东西。从 3 m 远、40 cm 宽的镜子看去，这只是很窄的一条——大约 8°。

凸面镜在每一点上用的都是同一个[[reflexionsgesetz]]：入射角等于反射角，角度从[[lot]]（法线）量起。但法线并不是处处指向同一个方向：中间指向你，边缘则斜着指向外侧。所以边缘能把从很偏的方向来的光反射到你的眼睛里。半径越小，边缘越斜，你能看到的范围就越偏向两侧。

代价是：很大的范围被挤到同一块镜面上，每辆车分到的地方更少，看起来更小。大脑会把小的像当成很远，因此人们会高估距离。

所以人们不选最强的镜子，而是选刚好够用的那一种。`,
    en: `A flat mirror is like a window into the mirror world: you only see what fits through that window in the direction of your gaze. From 3 m away and with a width of 40 cm this is a narrow strip – about 8°.

In a convex mirror exactly the same [[reflexionsgesetz]] holds at every point: angle of incidence equals angle of reflection, measured from the [[lot]] (normal). But the normal does not point in the same direction everywhere. In the middle it points at you, at the edge it points slanted outwards. So the edge sends light that comes from far to the side to your eye. The smaller the radius, the more slanted the edge, and the further to the side lies the area you still see.

In return, a large area is squeezed onto the same mirror surface. Each car gets less room and looks smaller. The brain takes small images to be far away – so distances are overestimated.

That is why you do not pick the strongest mirror but one that is just good enough for the purpose.`
  },
  mistakes: [
    {
      claim: { de: '„Im Wölbspiegel gilt das Reflexionsgesetz nicht.“', zh: '“凸面镜里反射定律不成立。”', en: '"In a convex mirror the law of reflection does not hold."' },
      fix: {
        de: 'Es gilt an jedem Punkt der Fläche. Der Unterschied ist nur, dass das Lot am Rand in eine andere Richtung zeigt als in der Mitte.',
        zh: '它在镜面的每一点都成立。区别只是边缘处的法线方向与中间不同。',
        en: 'It holds at every point of the surface. The only difference is that at the edge the normal points in a different direction than in the middle.'
      }
    },
    {
      claim: { de: '„Je stärker gewölbt, desto besser.“', zh: '“弯曲越大越好。”', en: '"The more curved, the better."' },
      fix: {
        de: 'Mit R = 0,5 m siehst du zwar alle 8 Autos, aber sie sind winzig und ihre Entfernung ist schwer zu schätzen. Man nimmt den am wenigsten gewölbten Spiegel, der das nötige Sichtfeld liefert – hier R = 1 m für 45°.',
        zh: 'R = 0.5 m 时确实能看到全部 8 辆车，但它们很小，距离也很难估计。人们选的是能提供所需视野、弯曲最小的镜子——这里要 45° 就选 R = 1 m。',
        en: 'With R = 0.5 m you do see all 8 cars, but they are tiny and their distance is hard to judge. You choose the least curved mirror that gives the needed field of view – here R = 1 m for 45°.'
      }
    },
    {
      claim: { de: '„Die Autos im Wölbspiegel sind wirklich weiter weg.“', zh: '“凸面镜里的汽车真的离得更远。”', en: '"The cars in a convex mirror really are further away."' },
      fix: {
        de: 'Die Autos stehen, wo sie stehen. Nur ihr Bild ist verkleinert, und kleine Bilder wirken weit weg. Darum steht auf manchen Außenspiegeln: „Objekte sind näher, als sie erscheinen.“',
        zh: '汽车就在原来的位置。只是它们的像被缩小了，而小的像看起来就像很远。所以有些外后视镜上写着：“镜中物体比看上去的更近。”',
        en: 'The cars stand where they stand. Only their image is reduced, and small images look far away. That is why some side mirrors say: "Objects are closer than they appear."'
      }
    },
    {
      claim: { de: '„Der Wölbspiegel zeigt mehr, weil er heller ist.“', zh: '“凸面镜显示得多，是因为它更亮。”', en: '"A convex mirror shows more because it is brighter."' },
      fix: {
        de: 'Mit der Helligkeit hat es nichts zu tun. Entscheidend ist die Form: Der schräg stehende Rand lenkt Licht aus weit seitlichen Richtungen zum Auge.',
        zh: '这与亮度无关。决定因素是形状：倾斜的边缘把很偏方向来的光反射到眼睛里。',
        en: 'Brightness has nothing to do with it. The shape decides: the slanted edge sends light from directions far to the side to the eye.'
      }
    }
  ],
  life: {
    de: `**Straße:** An engen Ausfahrten und unübersichtlichen Kurven hängen Wölbspiegel. Ein Blick zeigt dir, ob von links und rechts Autos kommen – du musst nicht erst blind herausfahren.

**Auto:** Manche Außenspiegel sind leicht gewölbt, damit der tote Winkel kleiner wird. Dafür zeigen sie alles kleiner: Autos darin wirken weiter weg, als sie sind.

**Laden:** Im Supermarkt hängen Wölbspiegel in Ecken und über Kassenbereichen, damit das Personal viel auf einmal überblickt.

**Weiter:** Im nächsten Experiment (**Die Brechung des Lichts**) geht es nicht mehr um Licht, das zurückgeworfen wird, sondern um Licht, das beim Übergang von Luft in Wasser oder Glas seine Richtung ändert.`,
    zh: `**道路：** 狭窄的出口和视线不好的弯道处挂着凸面镜。看一眼就知道左右是否有车来——不必盲目开出去。

**汽车：** 有些外后视镜略微凸起，使盲区变小。代价是显示的一切都更小：镜中的车看起来比实际更远。

**商店：** 超市的角落和收银区上方挂着凸面镜，让店员一眼看到很大的范围。

**接下来：** 下一个实验（**光的折射**）讲的不再是被反射回来的光，而是光从空气进入水或玻璃时改变方向。`,
    en: `**Road:** convex mirrors hang at narrow exits and blind bends. One look shows whether cars are coming from left and right – you do not have to drive out blind.

**Car:** some side mirrors are slightly curved so the blind spot gets smaller. In return they show everything smaller: cars in them look farther away than they are.

**Shop:** supermarkets hang convex mirrors in corners and above checkout areas so staff can overlook a large area at once.

**Next:** the next experiment (**Refraction of light**) is no longer about light that is thrown back, but about light that changes direction when it passes from air into water or glass.`
  },
  quiz: [
    {
      q: { de: 'Ein Spiegel ist 40 cm breit und wird aus 3 m Abstand betrachtet. Welcher Spiegel zeigt davon den größten Bereich?', zh: '一面镜子 40 cm 宽，从 3 m 远处观看。哪一面镜子显示的范围最大？', en: 'A mirror is 40 cm wide and viewed from 3 m away. Which mirror shows the largest area?' },
      options: [
        { de: 'der gewölbte mit R = 0,5 m', zh: '凸面镜 R = 0.5 m', en: 'the convex one with R = 0.5 m' },
        { de: 'der gewölbte mit R = 2 m', zh: '凸面镜 R = 2 m', en: 'the convex one with R = 2 m' },
        { de: 'der ebene', zh: '平面镜', en: 'the flat one' }
      ],
      answer: 0,
      explain: { de: 'Je kleiner der Radius, desto stärker die Wölbung und desto größer das Sichtfeld: 102° bei R = 0,5 m gegen 31° bei R = 2 m und 8° beim ebenen Spiegel.', zh: '半径越小，弯曲越强，视野越大：R = 0.5 m 时 102°，R = 2 m 时 31°，平面镜 8°。', en: 'The smaller the radius, the stronger the curvature and the larger the field of view: 102° at R = 0.5 m against 31° at R = 2 m and 8° for the flat mirror.' }
    },
    {
      q: { de: 'Warum erscheinen die Autos im stark gewölbten Spiegel kleiner?', zh: '为什么汽车在弯曲很大的镜子里显得更小？', en: 'Why do the cars look smaller in the strongly curved mirror?' },
      options: [
        { de: 'Ein großer Bereich wird auf dieselbe Spiegelfläche gedrängt.', zh: '很大的范围被挤到同一块镜面上。', en: 'A large area is squeezed onto the same mirror surface.' },
        { de: 'Die Autos sind wirklich weiter weggefahren.', zh: '汽车真的开远了。', en: 'The cars really have driven further away.' },
        { de: 'Der Spiegel schluckt einen Teil des Lichts.', zh: '镜子吸收了一部分光。', en: 'The mirror swallows part of the light.' }
      ],
      answer: 0,
      explain: { de: 'Die Autos bleiben, wo sie sind. Weil mehr in dieselbe Fläche passen muss, bekommt jedes weniger Platz. Dass der Spiegel etwas Licht schluckt, würde die Größe der Bilder nicht ändern.', zh: '汽车位置没变。因为更多的内容要挤进同一块面积，每辆车分到的地方更少。镜子吸收一点光并不会改变像的大小。', en: 'The cars stay where they are. Because more has to fit into the same area, each gets less room. The mirror absorbing a little light would not change the size of the images.' }
    },
    {
      q: { de: 'Eine Ausfahrt braucht mindestens 45° Sichtfeld. Zur Wahl stehen die Spiegel des Experiments (eben, R = 2 m, R = 1 m, R = 0,5 m). Welcher ist der am wenigsten gewölbte, der genügt?', zh: '一个出口至少需要 45° 的视野。可选的是实验中的镜子（平面、R = 2 m、R = 1 m、R = 0.5 m）。哪一面是够用的镜子中弯曲最小的？', en: 'An exit needs a field of view of at least 45°. The mirrors of the experiment are available (flat, R = 2 m, R = 1 m, R = 0.5 m). Which is the least curved one that suffices?' },
      options: [
        { de: 'R = 1 m (54°)', zh: 'R = 1 m（54°）', en: 'R = 1 m (54°)' },
        { de: 'R = 2 m (31°)', zh: 'R = 2 m（31°）', en: 'R = 2 m (31°)' },
        { de: 'R = 0,5 m (102°)', zh: 'R = 0.5 m（102°）', en: 'R = 0.5 m (102°)' },
        { de: 'der ebene (8°)', zh: '平面镜（8°）', en: 'the flat one (8°)' }
      ],
      answer: 0,
      explain: { de: 'Nur R = 1 m und R = 0,5 m erreichen 45°. Von beiden ist R = 1 m weniger gewölbt, die Bilder bleiben größer.', zh: '只有 R = 1 m 和 R = 0.5 m 能达到 45°。两者中 R = 1 m 弯曲更小，像更大。', en: 'Only R = 1 m and R = 0.5 m reach 45°. Of the two, R = 1 m is less curved, so the images stay larger.' }
    }
  ],
  ledger: [
    { v: 8, calc: () => Math.round((2 * Math.atan(0.2 / 3)) * 180 / Math.PI), note: 'field of view flat mirror (deg, rounded)' },
    { v: 31, calc: () => Math.round((2 * Math.atan(0.2 / 3) + 4 * Math.asin(0.2 / 2)) * 180 / Math.PI), note: 'field of view R = 2 m' },
    { v: 54, calc: () => Math.round((2 * Math.atan(0.2 / 3) + 4 * Math.asin(0.2 / 1)) * 180 / Math.PI), note: 'field of view R = 1 m' },
    { v: 102, calc: () => Math.round((2 * Math.atan(0.2 / 3) + 4 * Math.asin(0.2 / 0.5)) * 180 / Math.PI), note: 'field of view R = 0.5 m' },
    { v: 0, calc: () => [-50, -35, -20, -8, 8, 20, 35, 50].filter(a => Math.abs(a) <= 3.8).length, note: 'cars visible, flat' },
    { v: 2, calc: () => [-50, -35, -20, -8, 8, 20, 35, 50].filter(a => Math.abs(a) <= 15.3).length, note: 'cars visible, R = 2 m' },
    { v: 4, calc: () => [-50, -35, -20, -8, 8, 20, 35, 50].filter(a => Math.abs(a) <= 26.85).length, note: 'cars visible, R = 1 m' }
  ]
});
