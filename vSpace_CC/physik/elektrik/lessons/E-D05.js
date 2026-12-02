/* E-D05 · Geladene Teilchen im Magnetfeld / 磁场中的带电粒子 / Charged particles in a magnetic field */
Lab.lesson({
  id: 'E-D05',
  requires: ['sims/emlab.js', { src: 'sims/emlab3d.js', module: true }],
  sim: () => Sims.emlab3d({ mode: 'tube', modes: ['tube'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'tube', modes: ['tube'], U: 200, I: 0, records: [], locked: ['U', 'I', 'record'] },
      text: {
        de: 'Auf einen stromdurchflossenen Leiter wirkt im Magnetfeld die [[lorentzkraft]]. Der Strom besteht aus bewegten Ladungen – also wirkt die Kraft schon auf jedes einzelne Elektron. Bewegt sich eine Ladung q mit der Geschwindigkeit v senkrecht zu einem Magnetfeld B, so gilt\n\n<span class="formula">F = q · v · B</span>\n\nDie Kraft steht immer senkrecht auf v und auf B.\n\nIm [[fadenstrahlrohr]] ist Wasserstoff unter sehr geringem Druck. Eine Elektronenkanone beschleunigt Elektronen mit der Spannung U. Wo sie Gasatome treffen, leuchten diese – die Bahn wird sichtbar. Die beiden großen [[helmholtz_spulen]] erzeugen im Inneren ein fast homogenes Magnetfeld, proportional zum Spulenstrom: B = 0,78 mT/A · I. Das Erdmagnetfeld spielt hier keine Rolle.',
        zh: '在磁场中，载流导线受到[[lorentzkraft]]。电流由运动的电荷组成——所以这个力其实作用在每一个电子上。电荷 q 以速度 v 垂直于磁场 B 运动时：\n\n<span class="formula">F = q · v · B</span>\n\n这个力总是同时垂直于 v 和 B。\n\n[[fadenstrahlrohr]]里充有压强很低的氢气。电子枪用电压 U 加速电子。电子撞到气体原子的地方，原子就会发光——于是轨迹变得可见。两个大的[[helmholtz_spulen]]在内部产生近似匀强的磁场，大小与线圈电流成正比：B = 0.78 mT/A · I。这里不考虑地磁场。',
        en: 'In a magnetic field the [[lorentzkraft]] acts on a wire carrying a current. The current consists of moving charges – so the force already acts on every single electron. If a charge q moves at the speed v at right angles to a magnetic field B,\n\n<span class="formula">F = q · v · B</span>\n\nThe force is always at right angles to both v and B.\n\nThe [[fadenstrahlrohr]] contains hydrogen at very low pressure. An electron gun accelerates electrons with the voltage U. Where they hit gas atoms, these glow – the path becomes visible. The two large [[helmholtz_spulen]] produce a nearly uniform magnetic field inside, proportional to the coil current: B = 0.78 mT/A · I. The magnetic field of the Earth plays no part here.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['U', 'record'] },
      text: {
        de: 'Ohne Spulenstrom (I = 0) fliegt der Strahl geradeaus. Erhöhe den Spulenstrom langsam, bis der Strahl eine **geschlossene Kreisbahn** im Glaskolben bildet.',
        zh: '线圈中没有电流时（I = 0），电子束沿直线飞行。慢慢增大线圈电流，直到电子束在玻璃泡内形成一个**闭合的圆**。',
        en: 'With no coil current (I = 0) the beam flies straight on. Slowly increase the coil current until the beam forms a **closed circle** inside the glass bulb.'
      },
      goal: s => s.seen.includes('tube|line') && s.seen.includes('tube|circle'),
      done: {
        de: 'Die Lorentzkraft steht immer senkrecht zur Bewegungsrichtung. Sie ändert deshalb nur die Richtung der Elektronen, nicht ihre Geschwindigkeit – genau wie die Zentripetalkraft bei einer Kreisbewegung. Je stärker das Feld, desto enger der Kreis.',
        zh: '洛伦兹力总是垂直于运动方向。所以它只改变电子运动的方向，而不改变速度的大小——就像圆周运动中的向心力一样。磁场越强，圆越小。',
        en: 'The Lorentz force is always at right angles to the direction of motion. So it only changes the direction of the electrons, not their speed – just like the centripetal force in circular motion. The stronger the field, the tighter the circle.'
      }
    },
    {
      type: 'predict',
      sim: { U: 200, I: 1.53, locked: ['U', 'I', 'record'] },
      text: {
        de: 'Der Spulenstrom bleibt jetzt gleich. Nur die Beschleunigungsspannung U wird erhöht. Wie ändert sich der Kreis?',
        zh: '线圈电流保持不变，只增大加速电压 U。圆会怎样变化？',
        en: 'The coil current now stays the same. Only the accelerating voltage U is increased. How does the circle change?'
      },
      options: [
        { de: 'Er wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Er bleibt gleich groß.', zh: '大小不变。', en: 'It stays the same size.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { U: 200, I: 1.0, records: [], cols: ['U', 'I', 'B', 'd'], locked: ['U'] },
      text: {
        de: 'Größere Spannung → schnellere Elektronen → größerer Kreis. Nun wird gemessen: Bei U = 200 V stelle den Spulenstrom so ein, dass der Strahl genau die **Markierung bei 8 cm** trifft (sie leuchtet dann auf). Der Kreisdurchmesser ist dann d = 8 cm. Trage den Messwert ein.',
        zh: '电压越大 → 电子越快 → 圆越大。现在开始测量：在 U = 200 V 时调节线圈电流，使电子束正好打在 **8 cm 的标记**上（标记会亮起来）。这时圆的直径 d = 8 cm。记录测量值。',
        en: 'Higher voltage → faster electrons → larger circle. Now measure: at U = 200 V, adjust the coil current so that the beam hits exactly the **8 cm mark** (it lights up). The diameter of the circle is then d = 8 cm. Record the reading.'
      },
      goal: s => s.records.some(r => r.U === 200 && Math.abs(r.d - 8) < 0.15),
      done: {
        de: 'I ≈ 1,53 A, also B ≈ 1,19 mT. Die Lorentzkraft ist die Zentripetalkraft, und die Bewegungsenergie stammt aus der Beschleunigung:\n\n<span class="formula">e · v · B = m · v² / r     ½ · m · v² = e · U</span>\n\nv aus beiden Gleichungen eliminiert ergibt\n\n<span class="formula">e / m = 2 U / (r² · B²)</span>',
        zh: 'I ≈ 1.53 A，即 B ≈ 1.19 mT。洛伦兹力提供向心力，而动能来自加速过程：\n\n<span class="formula">e · v · B = m · v² / r     ½ · m · v² = e · U</span>\n\n从两式中消去 v，得到\n\n<span class="formula">e / m = 2 U / (r² · B²)</span>',
        en: 'I ≈ 1.53 A, so B ≈ 1.19 mT. The Lorentz force is the centripetal force, and the kinetic energy comes from the acceleration:\n\n<span class="formula">e · v · B = m · v² / r     ½ · m · v² = e · U</span>\n\nEliminating v from both equations gives\n\n<span class="formula">e / m = 2 U / (r² · B²)</span>'
      }
    },
    {
      type: 'task',
      sim: { cols: ['U', 'I', 'B', 'd', 'em'], locked: [] },
      text: {
        de: 'Miss noch einmal mit **U = 300 V**: Stelle I so ein, dass der Strahl wieder die 8-cm-Markierung trifft, und trage den Wert ein. Die Tabelle rechnet e/m aus.',
        zh: '再用 **U = 300 V** 测一次：调节 I，使电子束再次打在 8 cm 标记上，并记录。表格会算出 e/m。',
        en: 'Measure once more with **U = 300 V**: adjust I so that the beam hits the 8 cm mark again, and record the value. The table works out e/m.'
      },
      goal: s => s.records.some(r => r.U === 200 && Math.abs(r.d - 8) < 0.15) && s.records.some(r => r.U === 300 && Math.abs(r.d - 8) < 0.15),
      done: {
        de: 'Bei 300 V braucht man I ≈ 1,87 A. Beide Messungen ergeben dieselbe [[spezifische_ladung]] des Elektrons:\n\n<span class="formula">e / m = 1,76 · 10¹¹ C/kg</span>\n\nMit der Elementarladung e = 1,60 · 10⁻¹⁹ C folgt die Elektronenmasse m = 9,1 · 10⁻³¹ kg – rund 1836-mal weniger als die Masse eines Protons.',
        zh: '在 300 V 时需要 I ≈ 1.87 A。两次测量得到的电子[[spezifische_ladung]]相同：\n\n<span class="formula">e / m = 1.76 × 10¹¹ C/kg</span>\n\n利用元电荷 e = 1.60 × 10⁻¹⁹ C，可以得到电子的质量 m = 9.1 × 10⁻³¹ kg——大约只有质子质量的 1/1836。',
        en: 'At 300 V you need I ≈ 1.87 A. Both readings give the same [[spezifische_ladung]] of the electron:\n\n<span class="formula">e / m = 1.76 × 10¹¹ C/kg</span>\n\nWith the elementary charge e = 1.60 × 10⁻¹⁹ C this gives the electron mass m = 9.1 × 10⁻³¹ kg – about 1836 times less than the mass of a proton.'
      }
    },
    {
      type: 'predict',
      sim: { U: 200, I: 1.53, locked: ['U', 'I', 'record'] },
      text: {
        de: 'U = 200 V bleibt gleich. Der Spulenstrom wird verdoppelt (also auch B). Was geschieht mit dem Kreisradius?',
        zh: 'U = 200 V 不变。线圈电流加倍（B 也加倍）。圆的半径会怎样？',
        en: 'U = 200 V stays the same. The coil current is doubled (and so is B). What happens to the radius of the circle?'
      },
      options: [
        { de: 'Er halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Er sinkt auf ein Viertel.', zh: '减小到四分之一。', en: 'It falls to a quarter.' },
        { de: 'Er verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Aus e · v · B = m · v² / r folgt r = m · v / (e · B): Bei gleicher Geschwindigkeit halbiert doppeltes B den Radius.\n\n**Zusammenfassung**\n\n<ul><li>[[lorentzkraft]] auf eine bewegte Ladung: F = q · v · B (v senkrecht zu B), immer senkrecht zu v.</li><li>Sie ändert nur die Richtung, nicht den Betrag der Geschwindigkeit → Kreisbahn mit r = m · v / (q · B).</li><li>Fadenstrahlrohr: e/m = 2 U / (r² B²) = 1,76 · 10¹¹ C/kg ([[spezifische_ladung]] des Elektrons).</li><li>Anwendungen: Massenspektrometer, Teilchenbeschleuniger, Polarlichter.</li></ul>',
        zh: '由 e · v · B = m · v² / r 得到 r = m · v / (e · B)：速度相同时，B 加倍使半径减半。\n\n**小结**\n\n<ul><li>运动电荷受到的[[lorentzkraft]]：F = q · v · B（v 垂直于 B），方向总是垂直于 v。</li><li>它只改变速度的方向，不改变速度的大小 → 圆周运动，r = m · v / (q · B)。</li><li>细电子束管：e/m = 2 U / (r² B²) = 1.76 × 10¹¹ C/kg（电子的[[spezifische_ladung]]）。</li><li>应用：质谱仪、粒子加速器、极光。</li></ul>',
        en: 'From e · v · B = m · v² / r follows r = m · v / (e · B): at the same speed, twice the field halves the radius.\n\n**Summary**\n\n<ul><li>[[lorentzkraft]] on a moving charge: F = q · v · B (v at right angles to B), always at right angles to v.</li><li>It changes only the direction, not the size of the velocity → circular path with r = m · v / (q · B).</li><li>Fine-beam tube: e/m = 2 U / (r² B²) = 1.76 × 10¹¹ C/kg ([[spezifische_ladung]] of the electron).</li><li>Uses: mass spectrometer, particle accelerators, northern lights.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ändert ein Magnetfeld den Betrag der Geschwindigkeit eines Elektrons nicht?', zh: '为什么磁场不会改变电子速度的大小？', en: 'Why does a magnetic field not change the speed of an electron?' },
          options: [{ de: 'Die Lorentzkraft steht immer senkrecht zur Bewegung und verrichtet keine Arbeit.', zh: '洛伦兹力总是垂直于运动方向，不做功。', en: 'The Lorentz force is always at right angles to the motion and does no work.' }, { de: 'Elektronen haben keine Masse.', zh: '电子没有质量。', en: 'Electrons have no mass.' }, { de: 'Die Lorentzkraft ist zu klein.', zh: '洛伦兹力太小。', en: 'The Lorentz force is too small.' }],
          answer: 0,
          explain: { de: 'Die Lorentzkraft steht immer senkrecht zur Bewegungsrichtung. Eine Kraft senkrecht zum Weg verrichtet keine Arbeit – die Bewegungsenergie und damit der Betrag der Geschwindigkeit bleiben gleich. Nur die Richtung ändert sich: Kreisbahn.', zh: '洛伦兹力总是垂直于运动方向。与路径垂直的力不做功——动能不变，速度的大小也就不变。只有方向改变：圆周运动。', en: 'The Lorentz force is always perpendicular to the direction of motion. A force perpendicular to the path does no work – the kinetic energy, and so the speed, stays the same. Only the direction changes: a circular path.' }
        },
        {
          q: { de: 'Ein Proton fliegt mit derselben Geschwindigkeit wie vorher die Elektronen senkrecht in dasselbe Magnetfeld. Was gilt für seine Bahn?', zh: '一个质子以与刚才电子相同的速度垂直射入同一磁场。它的轨迹怎样？', en: 'A proton flies at the same speed as the electrons before, at right angles into the same magnetic field. What is true of its path?' },
          options: [{ de: 'Viel größerer Kreis, umgekehrter Umlaufsinn', zh: '圆大得多，旋转方向相反', en: 'A much larger circle, turning the other way round' }, { de: 'Gleich großer Kreis, gleicher Umlaufsinn', zh: '圆一样大，旋转方向相同', en: 'A circle of the same size, turning the same way' }, { de: 'Viel kleinerer Kreis, gleicher Umlaufsinn', zh: '圆小得多，旋转方向相同', en: 'A much smaller circle, turning the same way' }],
          answer: 0,
          explain: { de: 'r = m · v / (q · B): gleiche Ladungsgröße, aber 1836-fache Masse → 1836-facher Radius. Die Ladung ist positiv, deshalb zeigt die Kraft in die andere Richtung.', zh: 'r = m · v / (q · B)：电荷量大小相同，但质量是 1836 倍 → 半径是 1836 倍。质子带正电，所以受力方向相反。', en: 'r = m · v / (q · B): same size of charge, but 1836 times the mass → 1836 times the radius. The charge is positive, so the force points the other way.' }
        },
        {
          q: { de: 'Ein Elektron fliegt genau parallel zu den Feldlinien eines homogenen Magnetfelds. Welche Bahn hat es?', zh: '一个电子恰好平行于匀强磁场的磁感线飞行。它的轨迹是什么？', en: 'An electron flies exactly parallel to the field lines of a uniform magnetic field. What is its path?' },
          options: [{ de: 'eine Gerade – es wirkt keine Lorentzkraft', zh: '直线——不受洛伦兹力', en: 'a straight line – no Lorentz force acts' }, { de: 'ein Kreis', zh: '圆', en: 'a circle' }, { de: 'eine Parabel', zh: '抛物线', en: 'a parabola' }],
          answer: 0,
          explain: { de: 'Die Lorentzkraft entsteht nur durch die Bewegung quer zum Magnetfeld. Fliegt das Elektron genau parallel zu den Feldlinien, ist sie null. Das Elektron fliegt geradlinig und gleichförmig weiter.', zh: '洛伦兹力只由垂直于磁场方向的运动产生。电子恰好沿磁感线方向飞行时，洛伦兹力为零。电子沿直线匀速飞行。', en: 'The Lorentz force only arises from motion across the magnetic field. If the electron flies exactly parallel to the field lines, it is zero. The electron flies on in a straight line at constant speed.' }
        }
      ]
    }
  ]
});
