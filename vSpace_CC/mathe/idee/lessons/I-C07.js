/* I-C07 · Geometrie auf der Kugel / 球面上的几何 / Geometry on the sphere */
Lab.lesson({
  id: 'I-C07',
  requires: [{ src: 'sims/sphere3d.js', module: true }],
  sim: () => Sims.sphere3d({ mode: 'triangle' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'triangle', a: 40, gc: false, hide: true, reset: true, locked: ['mode', 'a'] },
      text: {
        de: 'Auf einer Kugel gibt es keine geraden Linien. Die „geradesten“ Wege sind Bögen von [[grosskreis]]en – Kreisen, deren Mittelpunkt der Kugelmittelpunkt ist, wie der Äquator oder die Längenkreise. Auf ihnen verläuft auch die kürzeste Verbindung zweier Punkte.\n\nEin Kugeldreieck hat drei solche Bögen als Seiten. Gilt hier auch: Winkelsumme 180°?',
        zh: '球面上没有直线。"最直"的路是[[grosskreis]]上的弧——圆心就是球心的圆，比如赤道和经线。两点之间最短的路也沿着它们走。\n\n球面三角形的三条边就是这样的弧。这里内角和还是 180° 吗？',
        en: 'On a sphere there are no straight lines. The “straightest” paths are arcs of [[grosskreis]]s – circles whose centre is the centre of the sphere, like the equator or the meridians. The shortest connection between two points also runs along them.\n\nA spherical triangle has three such arcs as its sides. Does the angle sum of 180° still hold here?'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'triangle', a: 90, hide: true, locked: ['mode', 'a'] },
      text: {
        de: 'Ein Dreieck mit den Ecken Nordpol, Äquator bei 0° Länge und Äquator bei 90° Ost: Jede Seite ist ein Viertel eines Großkreises. Wie groß ist seine [[winkelsumme]]?',
        zh: '一个三角形的顶点是北极、赤道上经度 0° 处和赤道上东经 90° 处：每条边都是大圆的四分之一。它的[[winkelsumme]]是多少？',
        en: 'A triangle with corners at the North Pole, on the equator at 0° longitude and on the equator at 90° East: each side is a quarter of a great circle. What is its [[winkelsumme]]?'
      },
      options: [
        { de: '180°', zh: '180°', en: '180°' },
        { de: '270°', zh: '270°', en: '270°' },
        { de: '360°', zh: '360°', en: '360°' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'triangle', a: 40, hide: false, locked: ['mode'] },
      text: {
        de: 'Die Winkel werden jetzt angezeigt. Vergrößere das Dreieck auf a = 90°.',
        zh: '现在会显示角度。把三角形放大到 a = 90°。',
        en: 'The angles are now shown. Enlarge the triangle to a = 90°.'
      },
      goal: s => s.seen.includes('octant'),
      done: {
        de: 'Alle drei Winkel sind rechte Winkel: Winkelsumme **270°**. Am Äquator treffen die Längenkreise senkrecht auf den Äquator, am Pol schließen sie 90° ein. Dieses Dreieck ist genau ein Achtel der Kugel.',
        zh: '三个角都是直角：内角和 **270°**。在赤道上，经线和赤道垂直相交；在北极，两条经线夹角 90°。这个三角形正好是球面的八分之一。',
        en: 'All three angles are right angles: angle sum **270°**. At the equator the meridians meet the equator at right angles, at the pole they enclose 90°. This triangle is exactly one eighth of the sphere.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode'] },
      text: {
        de: 'Mache das Dreieck jetzt ganz klein: a = 10° oder weniger.',
        zh: '现在把三角形变得很小：a = 10° 或更小。',
        en: 'Now make the triangle very small: a = 10° or less.'
      },
      goal: s => s.seen.includes('small'),
      done: {
        de: 'Die Winkelsumme kommt 180° sehr nahe, bleibt aber immer etwas größer. Ein kleines Stück der Kugel ist fast eben – deshalb gilt auf einem Schulhof die ebene Geometrie, obwohl die Erde rund ist.',
        zh: '内角和非常接近 180°，但始终比它大一点。球面的一小块几乎是平的——所以在操场上平面几何是成立的，尽管地球是圆的。',
        en: 'The angle sum comes very close to 180° but always stays a little larger. A small piece of the sphere is almost flat – that is why plane geometry works on a school playground even though the Earth is round.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'triangle', a: 60, hide: false, locked: ['mode'] },
      text: {
        de: 'Was über 180° hinausgeht, heißt Überschuss. Er misst genau die Fläche des Dreiecks: **Überschuss / 720° = Anteil an der Kugeloberfläche.**\n\nProbe mit dem Achtel-Dreieck: Überschuss 270° − 180° = 90°, und 90°/720° = 1/8. Je größer das Dreieck, desto größer der Überschuss – in der Ebene, wo es keine Krümmung gibt, ist er immer 0.',
        zh: '超出 180° 的部分叫"超出量"。它恰好衡量三角形的面积：**超出量 / 720° = 占球面的比例。**\n\n用八分之一的那个三角形检验：超出量 270° − 180° = 90°，而 90°/720° = 1/8。三角形越大，超出量越大——在没有弯曲的平面上，它总是 0。',
        en: 'Whatever goes beyond 180° is called the excess. It measures exactly the area of the triangle: **excess / 720° = share of the sphere’s surface.**\n\nCheck with the one-eighth triangle: excess 270° − 180° = 90°, and 90°/720° = 1/8. The larger the triangle, the larger the excess – in the plane, which has no curvature, it is always 0.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'route', phi: 50, dl: 120, gc: false, locked: ['mode', 'phi', 'dl', 'gc'] },
      text: {
        de: 'Zwei Städte liegen beide auf 50° Nord, 120° Länge auseinander. Welcher Flugweg ist kürzer?',
        zh: '两座城市都在北纬 50°，经度相差 120°。哪条航线更短？',
        en: 'Two cities both lie at 50° North, 120° of longitude apart. Which flight path is shorter?'
      },
      options: [
        { de: 'Immer genau nach Westen, entlang des Breitenkreises.', zh: '一直正西飞，沿纬线。', en: 'Always due west, along the parallel.' },
        { de: 'Ein Bogen, der zuerst nach Norden in Richtung Pol ausholt.', zh: '先向北、朝北极方向绕出去的弧线。', en: 'An arc that first swings north towards the pole.' },
        { de: 'Beide sind gleich lang.', zh: '两条一样长。', en: 'Both are equally long.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'route', phi: 50, dl: 120, gc: false, locked: ['mode'] },
      text: {
        de: 'Schalte den Großkreis durch die beiden Städte ein und vergleiche die Längen.',
        zh: '打开经过两座城市的大圆，比较两条路的长度。',
        en: 'Switch on the great circle through the two cities and compare the lengths.'
      },
      goal: s => s.seen.includes('gc'),
      done: {
        de: 'Entlang des Breitenkreises sind es etwa 8 577 km, entlang des Großkreises nur etwa 7 523 km. Der Breitenkreis (außer dem Äquator) ist **kein** Großkreis – er ist ein kleinerer Kreis und biegt ständig ab. Deshalb fliegen viele Flugzeuge von Europa nach Nordamerika einen Bogen weit nach Norden, manche sogar über Grönland. Auf der flachen Karte sieht der kürzeste Weg gebogen aus.',
        zh: '沿纬线大约 8 577 km，沿大圆只有大约 7 523 km。纬线（赤道除外）**不是**大圆——它是一个更小的圆，一直在拐弯。所以许多从欧洲飞往北美的飞机会向北绕一个弧，有些甚至经过格陵兰。在平面地图上，最短的路看起来是弯的。',
        en: 'Along the parallel it is about 8,577 km, along the great circle only about 7,523 km. The parallel (except the equator) is **not** a great circle – it is a smaller circle and keeps turning. That is why many planes from Europe to North America fly in an arc far to the north, some even over Greenland. On the flat map the shortest path looks curved.'
      }
    },
    {
      type: 'task',
      sim: { gc: true, locked: ['mode'] },
      text: {
        de: 'Vergrößere den Längenunterschied auf 180°. Wo verläuft jetzt der kürzeste Weg?',
        zh: '把经度差加大到 180°。现在最短的路经过哪里？',
        en: 'Increase the difference in longitude to 180°. Where does the shortest path run now?'
      },
      goal: s => s.seen.includes('pole'),
      done: {
        de: 'Genau über den Nordpol! Bei 50° Nord sind das 2 · 40° = 80° eines Großkreises, etwa 8 896 km – entlang des Breitenkreises wären es etwa 12 865 km.',
        zh: '正好经过北极！在北纬 50°，这是大圆上 2 × 40° = 80° 的弧，大约 8 896 km——沿纬线则大约是 12 865 km。',
        en: 'Right over the North Pole! At 50° North this is 2 · 40° = 80° of a great circle, about 8,896 km – along the parallel it would be about 12,865 km.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Kugeldreieck hat die Winkelsumme 240°. Welcher Teil der Kugeloberfläche ist das?', zh: '一个球面三角形的内角和是 240°。它占球面的几分之几？', en: 'A spherical triangle has an angle sum of 240°. What share of the sphere’s surface is it?' },
          options: [{ de: '1/3', zh: '1/3', en: '1/3' }, { de: '1/12', zh: '1/12', en: '1/12' }, { de: '1/24', zh: '1/24', en: '1/24' }],
          answer: 1,
          explain: { de: 'Überschuss 240° − 180° = 60°, und 60°/720° = 1/12.', zh: '超出量 240° − 180° = 60°，60°/720° = 1/12。', en: 'Excess 240° − 180° = 60°, and 60°/720° = 1/12.' }
        },
        {
          q: { de: 'Welche dieser Linien auf dem Globus ist ein Großkreis?', zh: '地球仪上的下列哪条线是大圆？', en: 'Which of these lines on the globe is a great circle?' },
          options: [{ de: 'der Äquator', zh: '赤道', en: 'the equator' }, { de: 'der Breitenkreis 50° Nord', zh: '北纬 50° 纬线', en: 'the parallel at 50° North' }, { de: 'der nördliche Wendekreis', zh: '北回归线', en: 'the Tropic of Cancer' }],
          answer: 0,
          explain: { de: 'Nur beim Äquator liegt der Mittelpunkt im Kugelmittelpunkt. Die anderen Breitenkreise sind kleiner.', zh: '只有赤道的圆心是球心。其他纬线都更小。', en: 'Only the equator has its centre at the centre of the sphere. The other parallels are smaller.' }
        },
        {
          q: { de: 'Auf einem Sportplatz misst man die Winkel eines großen Dreiecks ganz genau. Was ergibt die Summe, wenn man die Erde als Kugel nimmt?', zh: '在运动场上非常精确地测量一个大三角形的角。如果把地球看作球体，内角和是多少？', en: 'On a sports field the angles of a large triangle are measured very precisely. Taking the Earth as a sphere, what is the sum?' },
          options: [{ de: 'genau 180°', zh: '正好 180°', en: 'exactly 180°' }, { de: 'winzig mehr als 180°', zh: '比 180° 多一点点', en: 'a tiny bit more than 180°' }, { de: 'winzig weniger als 180°', zh: '比 180° 少一点点', en: 'a tiny bit less than 180°' }],
          answer: 1,
          explain: { de: 'Jedes Kugeldreieck hat einen positiven Überschuss – bei einem Sportplatz ist er aber so klein, dass man ihn nicht bemerkt.', zh: '每个球面三角形的超出量都是正的——只是运动场那么大的三角形，超出量小到察觉不到。', en: 'Every spherical triangle has a positive excess – but for a sports field it is so small that nobody notices.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'triangle', a: 90, hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die „Geraden“ der Kugel sind [[grosskreis]]e; auf ihnen liegen die kürzesten Wege.</li><li>Die [[winkelsumme]] eines Kugeldreiecks ist größer als 180°.</li><li>Überschuss / 720° = Anteil an der Kugeloberfläche (Achtel-Dreieck: 90°/720° = 1/8).</li><li>Kleine Dreiecke sind fast eben; auf der flachen Karte sehen kürzeste Wege gebogen aus.</li></ul>',
        zh: '**小结**\n\n<ul><li>球面上的"直线"是[[grosskreis]]；最短的路在它们上面。</li><li>球面三角形的[[winkelsumme]]大于 180°。</li><li>超出量 / 720° = 占球面的比例（八分之一三角形：90°/720° = 1/8）。</li><li>小三角形几乎是平的；在平面地图上，最短的路看起来是弯的。</li></ul>',
        en: '**Summary**\n\n<ul><li>The “straight lines” of the sphere are [[grosskreis]]s; the shortest paths lie on them.</li><li>The [[winkelsumme]] of a spherical triangle is larger than 180°.</li><li>Excess / 720° = share of the sphere’s surface (one-eighth triangle: 90°/720° = 1/8).</li><li>Small triangles are almost flat; on a flat map shortest paths look curved.</li></ul>'
      }
    }
  ]
});
