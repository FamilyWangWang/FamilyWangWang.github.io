/* O-B05 · Totalreflexion / 全反射 / Total internal reflection */
Lab.lesson({
  id: 'O-B05',
  requires: ['sims/raybox.js', { src: 'sims/raybox3d.js', module: true }],
  sim: () => Sims.raybox3d({ setup: 'total', alpha: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { setup: 'total', material: 'acryl', alpha: 20, side: -1, angles: true, records: [], locked: ['alpha', 'record', 'material'] },
      text: {
        de: 'Jetzt drehen wir den Weg um: Die Lichtquelle steht auf der **runden Seite** des Halbzylinders. Der Strahl tritt dort senkrecht ein (ohne Knick) und trifft **von innen** auf die gerade Seite.\n\nDort geht das Licht von Plexiglas ([[optisch_dichter]]) in Luft ([[optisch_duenner]]). Es wird also **vom Lot weg** gebrochen: β ist größer als α.\n\nBei α = 20° ist β ≈ 31°.',
        zh: '现在把光路反过来：光源放在半圆柱的**圆弧面**一侧。光线从圆弧面垂直射入（不拐弯），**从里面**射到平直面上。\n\n在那里，光从有机玻璃（[[optisch_dichter]]）进入空气（[[optisch_duenner]]），所以会**偏离法线**折射：β 比 α 大。\n\nα = 20° 时，β ≈ 31°。',
        en: 'Now we reverse the path: the light source is on the **curved side** of the half-cylinder. The ray enters there at right angles (no bending) and hits the flat side **from inside**.\n\nThere, light goes from acrylic ([[optisch_dichter]]) into air ([[optisch_duenner]]). So it is bent **away from the normal**: β is larger than α.\n\nAt α = 20°, β ≈ 31°.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['alpha', 'record', 'material'] },
      text: {
        de: 'Was passiert, wenn du α immer weiter vergrößerst? β wächst ja schneller als α …',
        zh: '如果把 α 一直调大，会怎样？要知道 β 比 α 增长得更快……',
        en: 'What happens if you keep increasing α? β grows faster than α …'
      },
      options: [
        { de: 'Irgendwann ist β = 90° – danach kommt gar kein Licht mehr heraus.', zh: '总有一刻 β = 90°——之后光就完全出不来了。', en: 'At some point β = 90° – after that no light gets out at all.' },
        { de: 'Das Licht kommt immer heraus, nur flacher.', zh: '光总能射出来，只是越来越贴近表面。', en: 'The light always gets out, just flatter.' },
        { de: 'Das Licht wird immer schwächer, bis es einfach verschwindet.', zh: '光越来越弱，最后就消失了。', en: 'The light gets weaker and weaker until it just disappears.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { angles: true, locked: ['record', 'material'] },
      text: {
        de: 'Vergrößere α langsam (Lichtquelle ziehen oder Schieberegler), bis **kein Licht mehr** in die Luft austritt. Beobachte dabei auch den reflektierten Strahl.',
        zh: '慢慢增大 α（拖动光源或使用滑块），直到**没有光**再射到空气中。同时注意观察反射光线。',
        en: 'Slowly increase α (drag the light source or use the slider) until **no light at all** comes out into the air. Watch the reflected ray as well.'
      },
      goal: s => s.res && s.res.tir,
      done: {
        de: 'Das ist [[totalreflexion]]: Das gesamte Licht wird an der Grenzfläche **zurückgeworfen** – wie an einem perfekten Spiegel. Hast du gesehen, wie der reflektierte Strahl kurz vorher immer heller wurde?',
        zh: '这就是[[totalreflexion]]：所有的光都在分界面上被**反射回来**——就像遇到了一面完美的镜子。你注意到了吗？在这之前，反射光线变得越来越亮。',
        en: 'This is [[totalreflexion]]: all the light is **reflected** at the boundary – like at a perfect mirror. Did you see how the reflected ray got brighter and brighter just before?'
      }
    },
    {
      type: 'task',
      sim: { angles: true, locked: ['record', 'material'] },
      text: {
        de: 'Finde den **größten** Einfallswinkel, bei dem gerade noch Licht austritt. Gehe dazu in 1°-Schritten hin und her.',
        zh: '找到光**刚好还能**射出来时的**最大**入射角。用滑块一度一度地来回调整。',
        en: 'Find the **largest** angle of incidence at which light still just gets out. Go back and forth in 1° steps.'
      },
      goal: s => s.res && !s.res.tir && s.alpha === Math.floor(s.res.critical),
      done: {
        de: 'Bei α = 42° tritt das Licht fast streifend aus (β nahe 90°), bei 43° nicht mehr. Dieser Winkel heißt [[grenzwinkel]] **α<sub>G</sub>**. Für Plexiglas gegen Luft ist α<sub>G</sub> ≈ 42°.',
        zh: 'α = 42° 时，光几乎贴着表面射出（β 接近 90°）；到 43° 就出不来了。这个角叫做[[grenzwinkel]] **α<sub>G</sub>**。有机玻璃对空气的临界角 α<sub>G</sub> ≈ 42°。',
        en: 'At α = 42° the light just grazes out (β close to 90°); at 43° it no longer does. This angle is the [[grenzwinkel]] **α<sub>G</sub>**. For acrylic to air, α<sub>G</sub> ≈ 42°.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['alpha', 'record', 'material'] },
      text: {
        de: 'Wie ist der Grenzwinkel bei **Wasser** im Vergleich zu Plexiglas? (Wasser ist optisch dünner.)',
        zh: '**水**的临界角和有机玻璃相比怎样？（水更光疏。）',
        en: 'How does the critical angle of **water** compare with acrylic? (Water is optically less dense.)'
      },
      options: [
        { de: 'Größer', zh: '更大', en: 'Larger' },
        { de: 'Kleiner', zh: '更小', en: 'Smaller' },
        { de: 'Gleich', zh: '一样', en: 'The same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { angles: true, locked: ['record'] },
      text: {
        de: 'Wähle **Wasser** und finde wieder den Grenzwinkel.',
        zh: '选择**水**，再找一次临界角。',
        en: 'Choose **water** and find the critical angle again.'
      },
      goal: s => s.material === 'wasser' && s.res && !s.res.tir && s.alpha === Math.floor(s.res.critical),
      done: {
        de: 'Bei Wasser tritt bei 48° noch Licht aus, bei 49° nicht mehr: α<sub>G</sub> ≈ 49° (genau 48,8°) – größer als bei Plexiglas. Je optisch dichter ein Stoff ist, desto **kleiner** ist sein Grenzwinkel. Diamant hat einen sehr kleinen Grenzwinkel (≈ 24°) – deshalb funkelt er so stark.',
        zh: '对水来说，48° 时还有光射出，49° 时就没有了：临界角 α<sub>G</sub> ≈ 49°（更精确为 48.8°）——比有机玻璃大。介质越光密，临界角越**小**。钻石的临界角很小（约 24°），所以它闪闪发光。',
        en: 'With water, light still gets out at 48° but no longer at 49°: α<sub>G</sub> ≈ 49° (more precisely 48.8°) – larger than for acrylic. The optically denser a material, the **smaller** its critical angle. Diamond has a very small critical angle (≈ 24°) – that is why it sparkles so much.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\nTotalreflexion tritt nur auf, wenn **beide** Bedingungen erfüllt sind:\n\n<ul><li>Das Licht geht von einem **optisch dichteren** in einen **optisch dünneren** Stoff (z. B. Glas → Luft).</li><li>Der Einfallswinkel ist **größer als der Grenzwinkel** α<sub>G</sub>.</li></ul>\n\n**Anwendungen**\n\n<ul><li>[[lichtleiter]] (Glasfasern): Das Licht wird im Inneren immer wieder total reflektiert und folgt so jeder Biegung – über Glasfaserkabel läuft das Internet.</li><li>Umlenkprismen in Ferngläsern und Kameras.</li><li>Das Funkeln von Diamanten und das Glitzern von Luftblasen im Wasser.</li></ul>',
        zh: '**小结**\n\n只有**同时**满足两个条件，才会发生全反射：\n\n<ul><li>光从**光密介质**射向**光疏介质**（例如玻璃 → 空气）。</li><li>入射角**大于临界角** α<sub>G</sub>。</li></ul>\n\n**应用**\n\n<ul><li>[[lichtleiter]]（玻璃纤维）：光在纤维内部一次又一次地发生全反射，于是能顺着弯曲的纤维传播——互联网的数据就是通过光纤传输的。</li><li>望远镜和相机里用来改变光路方向的棱镜。</li><li>钻石的闪光，水中气泡的亮光。</li></ul>',
        en: '**Summary**\n\nTotal internal reflection only happens when **both** conditions are met:\n\n<ul><li>Light goes from an **optically denser** into an **optically less dense** material (e.g. glass → air).</li><li>The angle of incidence is **larger than the critical angle** α<sub>G</sub>.</li></ul>\n\n**Applications**\n\n<ul><li>[[lichtleiter]] (glass fibres): the light is totally reflected again and again inside and follows every bend – the internet runs through fibre-optic cables.</li><li>Prisms that fold the light path in binoculars and cameras.</li><li>The sparkle of diamonds and the shine of air bubbles in water.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann kann Totalreflexion auftreten?', zh: '什么情况下可能发生全反射？', en: 'When can total internal reflection occur?' },
          options: [
            { de: 'Von Glas nach Luft, wenn α größer als der Grenzwinkel ist', zh: '从玻璃射向空气，且 α 大于临界角', en: 'From glass to air, when α is larger than the critical angle' },
            { de: 'Von Luft nach Glas bei großem Einfallswinkel', zh: '从空气射向玻璃，且入射角很大', en: 'From air to glass at a large angle of incidence' },
            { de: 'Immer, wenn Licht auf Glas trifft', zh: '只要光照到玻璃上就会发生', en: 'Whenever light hits glass' }
          ],
          answer: 0,
          explain: { de: 'Totalreflexion gibt es nur beim Übergang vom optisch dichteren in den dünneren Stoff (z. B. Glas → Luft), weil das Licht dort vom Lot weg gebrochen wird. Ist α größer als der Grenzwinkel, kommt gar kein Licht mehr hinaus. Von Luft nach Glas wird das Licht zum Lot hin gebrochen und kann immer eintreten.', zh: '只有从光密介质射向光疏介质（如玻璃 → 空气）时才会发生全反射，因为这时光线偏离法线折射。α 大于临界角时，就没有光能射出去了。从空气射入玻璃时光线向法线偏折，总能进入玻璃。', en: 'Total internal reflection only happens going from the optically denser to the less dense material (e.g. glass → air), because the light is bent away from the normal there. If α is larger than the critical angle, no light gets out at all. From air into glass the light is bent towards the normal and can always enter.' }
        },
        {
          q: { de: 'Plexiglas hat gegen Luft den Grenzwinkel 42°. Ein Strahl trifft im Plexiglas unter α = 60° auf die Grenzfläche. Was passiert?', zh: '有机玻璃对空气的临界角是 42°。在有机玻璃中，一束光以 α = 60° 射到分界面上。会怎样？', en: 'Acrylic has a critical angle of 42° against air. Inside the acrylic, a ray hits the boundary at α = 60°. What happens?' },
          options: [{ de: 'Totalreflexion', zh: '发生全反射', en: 'Total internal reflection' }, { de: 'Er tritt zum Lot hin gebrochen aus.', zh: '它射出，并向法线偏折。', en: 'It leaves, bent towards the normal.' }, { de: 'Er tritt vom Lot weg gebrochen aus.', zh: '它射出，并偏离法线。', en: 'It leaves, bent away from the normal.' }],
          answer: 0,
          explain: { de: '60° ist größer als der Grenzwinkel 42°.', zh: '60° 大于临界角 42°。', en: '60° is larger than the critical angle of 42°.' }
        },
        {
          q: { de: 'Warum kann Licht in einer gebogenen Glasfaser weitergeleitet werden?', zh: '为什么光能在弯曲的玻璃纤维中传播？', en: 'Why can light travel along a bent glass fibre?' },
          options: [{ de: 'Durch Totalreflexion an der Innenwand', zh: '因为在内壁上发生全反射', en: 'Because of total internal reflection at the inner wall' }, { de: 'Weil Glas Licht anzieht', zh: '因为玻璃会吸引光', en: 'Because glass attracts light' }, { de: 'Weil die Faser innen verspiegelt ist', zh: '因为纤维内部镀了一层镜面', en: 'Because the fibre is mirror-coated inside' }],
          answer: 0,
          explain: { de: 'Das Licht trifft immer wieder sehr flach auf die Wand der Faser, also mit einem Einfallswinkel über dem Grenzwinkel. Dort wird es vollständig reflektiert und läuft so im Zickzack weiter – auch um Kurven, solange sie nicht zu eng sind.', zh: '光一次次以很小的掠射角打到光纤壁上，也就是入射角大于临界角。在那里它被完全反射，就这样呈锯齿形向前传播——即使光纤弯曲，只要弯得不太急也可以。', en: 'The light keeps hitting the wall of the fibre at a very shallow angle, i.e. with an angle of incidence above the critical angle. There it is reflected completely and travels on in a zigzag – round bends as well, as long as they are not too tight.' }
        }
      ]
    }
  ]
});
