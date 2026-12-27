/* E-D01 · Ladung und elektrisches Feld / 电荷与电场 / Charge and electric field */
Lab.lesson({
  id: 'E-D01',
  requires: ['sims/efield.js', { src: 'sims/efield3d.js', module: true }],
  sim: () => Sims.efield3d({ mode: 'field', modes: ['field'], cfg: 'p', cfgs: ['p'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'field', modes: ['field'], cfg: 'p', cfgs: ['p'], px: 5, py: 0, records: [], locked: ['cfg', 'probe', 'record'] },
      text: {
        de: 'Es gibt zwei Sorten [[ladung]]: positive und negative. Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an. Man misst die Ladung in [[coulomb]] (C). Ein Elektron trägt die Ladung −e; e = 1,6 · 10⁻¹⁹ C ist die [[elementarladung]].\n\nIn der flachen Schale ist Rizinusöl mit Grießkörnern. In der Mitte sitzt eine Elektrode mit der Ladung +Q = +10 nC (1 nC = 10⁻⁹ C). Die Grießkörner ordnen sich zu Ketten. Diese zeigen an jeder Stelle die Richtung der Kraft, die eine kleine Ladung dort erfahren würde. Der Raum um eine Ladung, in dem solche Kräfte wirken, heißt [[elektrisches_feld]]; die Ketten zeigen die [[e_feldlinien|elektrischen Feldlinien]].',
        zh: '[[ladung]]有两种：正电荷和负电荷。同种电荷相互排斥，异种电荷相互吸引。电荷的单位是[[coulomb]]（C）。一个电子带的电荷是 −e；e = 1.6 × 10⁻¹⁹ C 叫做[[elementarladung]]。\n\n浅盘里装着蓖麻油，油里撒了粗面粉颗粒。中间有一个电极，带电荷 +Q = +10 nC（1 nC = 10⁻⁹ C）。面粉颗粒排成一条条链，在每一点上都显示出一个小电荷在那里会受到的力的方向。电荷周围存在这种力的空间叫做[[elektrisches_feld]]；这些链显示的就是[[e_feldlinien]]。',
        en: 'There are two kinds of [[ladung]]: positive and negative. Like charges repel, unlike charges attract. Charge is measured in [[coulomb]] (C). An electron carries the charge −e; e = 1.6 × 10⁻¹⁹ C is the [[elementarladung]].\n\nThe flat dish holds castor oil with semolina grains. In the middle sits an electrode with the charge +Q = +10 nC (1 nC = 10⁻⁹ C). The grains line up into chains. At every point these show the direction of the force that a small charge would feel there. The space around a charge in which such forces act is called an [[elektrisches_feld]]; the chains show the [[e_feldlinien]].'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['cfg', 'record'] },
      text: {
        de: 'Um das Feld zu messen, bringt man eine kleine [[probeladung]] q = +1 nC an eine Stelle und misst die Kraft F auf sie. Die [[feldstaerke]] ist\n\n<span class="formula">E = F / q    (Einheit: N/C = V/m)</span>\n\nSie hängt nicht davon ab, wie groß die Probeladung ist – nur vom Feld. Der grüne Pfeil zeigt die Richtung von E. Probiere es aus: Ziehe die Probeladung im 3D-Bild herum.',
        zh: '为了测量电场，把一个很小的[[probeladung]] q = +1 nC 放到某一点，测量它受到的力 F。[[feldstaerke]]为\n\n<span class="formula">E = F / q    （单位：N/C = V/m）</span>\n\n它与试探电荷的大小无关，只取决于电场本身。绿色箭头表示 E 的方向。试一试：在 3D 画面中拖动试探电荷。',
        en: 'To measure the field, you bring a small [[probeladung]] q = +1 nC to a point and measure the force F on it. The [[feldstaerke]] is\n\n<span class="formula">E = F / q    (unit: N/C = V/m)</span>\n\nIt does not depend on how large the test charge is – only on the field. The green arrow shows the direction of E. Try it: drag the test charge around in the 3D view.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['x', 'y', 'r', 'E', 'F'], locked: ['cfg'] },
      text: {
        de: 'Bringe die Probeladung in den Abstand **r = 5,0 cm** von der Ladung +Q und trage den Messwert ein. Dann in den Abstand **r = 10,0 cm** und wieder eintragen. (Tipp: Mit den Schiebereglern x und y geht es genau, z. B. x = 5, y = 0.)',
        zh: '把试探电荷放到离电荷 +Q **r = 5.0 cm** 处，记录测量值。再放到 **r = 10.0 cm** 处，再记录一次。（提示：用 x 和 y 滑块可以精确定位，例如 x = 5，y = 0。）',
        en: 'Put the test charge at the distance **r = 5.0 cm** from the charge +Q and record the reading. Then at the distance **r = 10.0 cm**, and record again. (Tip: the x and y sliders make it exact, e.g. x = 5, y = 0.)'
      },
      goal: s => [5, 10].every(d => s.records.some(r => r.cfg === 'p' && r.r != null && Math.abs(r.r - d) < 0.03)),
      done: {
        de: 'r = 5 cm: E = 35,95 kV/m; r = 10 cm: E = 8,99 kV/m. Doppelter Abstand – nur noch ein Viertel der Feldstärke. Der Pfeil zeigt überall von +Q weg: Die positive Probeladung wird abgestoßen.',
        zh: 'r = 5 cm：E = 35.95 kV/m；r = 10 cm：E = 8.99 kV/m。距离加倍，电场强度只剩四分之一。箭头处处背离 +Q：正的试探电荷受到排斥。',
        en: 'r = 5 cm: E = 35.95 kV/m; r = 10 cm: E = 8.99 kV/m. Twice the distance – only a quarter of the field strength. Everywhere the arrow points away from +Q: the positive test charge is repelled.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['cfg', 'probe', 'record'] },
      text: {
        de: 'Jetzt kommt die Probeladung in den Abstand r = 15 cm. Die Ladung +Q bleibt gleich, und außer ihr sind keine anderen Ladungen in der Nähe. Wie groß ist E dort, verglichen mit r = 5 cm?',
        zh: '现在把试探电荷放到 r = 15 cm 处。电荷 +Q 不变，附近除它之外没有别的电荷。与 r = 5 cm 处相比，那里的 E 有多大？',
        en: 'Now the test charge goes to the distance r = 15 cm. The charge +Q stays the same, and apart from it there are no other charges nearby. How large is E there, compared with r = 5 cm?'
      },
      options: [
        { de: 'ein Neuntel', zh: '九分之一', en: 'one ninth' },
        { de: 'ein Drittel', zh: '三分之一', en: 'one third' },
        { de: 'ein Sechstel', zh: '六分之一', en: 'one sixth' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['x', 'y', 'r', 'E', 'F', 'Er2'], locked: ['cfg'] },
      text: {
        de: 'Prüfe es: Miss bei **r = 15,0 cm** und trage den Wert ein. Die Tabelle rechnet zusätzlich E · r² aus.',
        zh: '检验一下：在 **r = 15.0 cm** 处测量并记录。表格还会算出 E · r²。',
        en: 'Check it: measure at **r = 15.0 cm** and record the value. The table also works out E · r².'
      },
      goal: s => s.records.some(r => r.cfg === 'p' && r.r != null && Math.abs(r.r - 15) < 0.03),
      done: {
        de: 'E = 3,99 kV/m – genau ein Neuntel von 35,95 kV/m. E · r² ist bei allen Messungen gleich (89,9 V·m). Das ist das [[coulomb_gesetz|coulombsche Gesetz]]:\n\n<span class="formula">E = k · Q / r²     F = k · Q · q / r²     k = 8,99 · 10⁹ N·m²/C²</span>\n\nDreifacher Abstand – ein Neuntel der Feldstärke und der Kraft.',
        zh: 'E = 3.99 kV/m——正好是 35.95 kV/m 的九分之一。每次测量的 E · r² 都相同（89.9 V·m）。这就是[[coulomb_gesetz]]：\n\n<span class="formula">E = k · Q / r²     F = k · Q · q / r²     k = 8.99 × 10⁹ N·m²/C²</span>\n\n距离变为三倍，电场强度和力都变为九分之一。',
        en: 'E = 3.99 kV/m – exactly one ninth of 35.95 kV/m. E · r² is the same for every reading (89.9 V·m). This is the [[coulomb_gesetz]]:\n\n<span class="formula">E = k · Q / r²     F = k · Q · q / r²     k = 8.99 × 10⁹ N·m²/C²</span>\n\nThree times the distance – one ninth of the field strength and of the force.'
      }
    },
    {
      type: 'predict',
      sim: { cfg: 'n', cfgs: ['n'], px: 5, py: 0, hideDir: true, locked: ['cfg', 'probe', 'record'] },
      text: {
        de: 'Die Elektrode trägt jetzt die negative Ladung −Q. Die Probeladung ist weiterhin positiv (q = +1 nC). In welche Richtung wirkt die Kraft auf sie?',
        zh: '电极现在带负电荷 −Q。试探电荷仍然是正的（q = +1 nC）。它受到的力指向哪个方向？',
        en: 'The electrode now carries the negative charge −Q. The test charge is still positive (q = +1 nC). In which direction does the force on it act?'
      },
      options: [
        { de: 'zur Ladung −Q hin', zh: '指向电荷 −Q', en: 'towards the charge −Q' },
        { de: 'von der Ladung −Q weg', zh: '背离电荷 −Q', en: 'away from the charge −Q' },
        { de: 'quer zur Verbindungslinie', zh: '垂直于两者的连线', en: 'across the line joining them' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cfgs: ['n', 'pn', 'pp'], records: [], locked: ['record'] },
      text: {
        de: 'Ungleichnamige Ladungen ziehen sich an – der Pfeil zeigt zu −Q. Man legt fest: **Feldlinien zeigen in die Richtung der Kraft auf eine positive Probeladung** – sie beginnen bei positiven und enden bei negativen Ladungen.\n\nSieh dir jetzt auch die beiden Anordnungen mit **zwei Ladungen** an: „+Q und −Q“ und „+Q und +Q“.',
        zh: '异种电荷相互吸引——箭头指向 −Q。规定：**电场线的方向就是正试探电荷所受力的方向**——电场线从正电荷出发，终止于负电荷。\n\n现在看看两个电荷的两种布置：“+Q 和 −Q”以及“+Q 和 +Q”。',
        en: 'Unlike charges attract – the arrow points to −Q. By convention, **field lines point in the direction of the force on a positive test charge** – they start on positive and end on negative charges.\n\nNow also look at the two arrangements with **two charges**: “+Q and −Q” and “+Q and +Q”.'
      },
      goal: s => s.seen.includes('f|pn') && s.seen.includes('f|pp'),
      done: {
        de: 'Bei +Q und −Q laufen die Feldlinien in Bögen von der positiven zur negativen Ladung. Bei zwei positiven Ladungen weichen sich die Feldlinien aus – in der Mitte zwischen ihnen gibt es eine Lücke.',
        zh: '对于 +Q 和 −Q，电场线呈弧形从正电荷延伸到负电荷。对于两个正电荷，电场线互相避开——两者正中间有一个空隙。',
        en: 'With +Q and −Q the field lines run in arcs from the positive to the negative charge. With two positive charges the field lines avoid each other – there is a gap in the middle between them.'
      }
    },
    {
      type: 'task',
      sim: { cfg: 'pp', cfgs: ['pp'], records: [], cols: ['x', 'y', 'E'], locked: ['cfg'] },
      text: {
        de: 'Zwei gleiche Ladungen +Q sitzen bei x = −8 cm und x = +8 cm. Suche mit der Probeladung die Stelle, an der **gar keine Kraft** wirkt (E unter 0,5 kV/m), und trage sie ein.',
        zh: '两个相同的电荷 +Q 分别位于 x = −8 cm 和 x = +8 cm。用试探电荷找出**完全不受力**的位置（E 小于 0.5 kV/m），并记录下来。',
        en: 'Two equal charges +Q sit at x = −8 cm and x = +8 cm. Use the test charge to find the point where **no force at all** acts (E below 0.5 kV/m), and record it.'
      },
      goal: s => s.records.some(r => r.cfg === 'pp' && r.E != null && r.E < 500),
      done: {
        de: 'Genau in der Mitte (x = 0, y = 0) heben sich die beiden Kräfte auf: Sie sind gleich groß und entgegengesetzt. Schon 0,5 cm daneben ist E wieder einige kV/m groß. Felder mehrerer Ladungen addieren sich wie Kräfte (als Vektoren).',
        zh: '正好在中点（x = 0，y = 0），两个力相互抵消：它们大小相等、方向相反。只要偏离 0.5 cm，E 又有几 kV/m。几个电荷的电场像力一样（按矢量）相加。',
        en: 'Exactly in the middle (x = 0, y = 0) the two forces cancel: they are equal in size and opposite. Only 0.5 cm away, E is several kV/m again. The fields of several charges add up like forces (as vectors).'
      }
    },
    {
      type: 'task',
      sim: { cfg: 'plates', cfgs: ['plates'], px: 0, py: 0, records: [], cols: ['x', 'y', 'E'], locked: ['cfg'] },
      text: {
        de: 'Jetzt stehen sich zwei Metallplatten im Abstand d = 8 cm gegenüber, an ihnen liegt die Spannung U = 2 kV. Miss die Feldstärke an **drei verschiedenen Stellen** im mittleren Bereich zwischen den Platten (|x| ≤ 2 cm, |y| ≤ 6 cm). Die Stellen sollen mindestens 2 cm auseinanderliegen.',
        zh: '现在两块金属板相对放置，间距 d = 8 cm，两板间电压 U = 2 kV。在两板之间的中间区域（|x| ≤ 2 cm，|y| ≤ 6 cm）的**三个不同位置**测量电场强度。各位置之间至少相距 2 cm。',
        en: 'Now two metal plates face each other at the distance d = 8 cm, with the voltage U = 2 kV across them. Measure the field strength at **three different points** in the middle region between the plates (|x| ≤ 2 cm, |y| ≤ 6 cm). The points should be at least 2 cm apart.'
      },
      goal: s => {
        const p = s.records.filter(r => r.cfg === 'plates' && r.E != null && Math.abs(r.x) <= 2 && Math.abs(r.y) <= 6);
        for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) for (let k = j + 1; k < p.length; k++) {
          const far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) >= 2;
          if (far(p[i], p[j]) && far(p[i], p[k]) && far(p[j], p[k])) return true;
        }
        return false;
      },
      done: {
        de: 'Überall im mittleren Bereich ist E ≈ 25 kV/m (Abweichung unter 2 %), und der Pfeil zeigt immer gleich – senkrecht von der Plus- zur Minusplatte. Ein solches Feld heißt [[homogenes_feld]]. Für zwei parallele Platten gilt\n\n<span class="formula">E = U / d = 2000 V / 0,08 m = 25 kV/m</span>\n\nAußerhalb der Platten ist das Feld schwach, an den Rändern biegen sich die Feldlinien nach außen.',
        zh: '在中间区域各处 E ≈ 25 kV/m（偏差小于 2 %），箭头方向也总是一样——垂直地从正极板指向负极板。这样的电场叫做[[homogenes_feld]]。对于两块平行板：\n\n<span class="formula">E = U / d = 2000 V / 0.08 m = 25 kV/m</span>\n\n极板外面的电场很弱，在边缘处电场线向外弯曲。',
        en: 'Everywhere in the middle region E ≈ 25 kV/m (deviation below 2 %), and the arrow always points the same way – straight from the plus to the minus plate. Such a field is called a [[homogenes_feld]]. For two parallel plates\n\n<span class="formula">E = U / d = 2000 V / 0.08 m = 25 kV/m</span>\n\nOutside the plates the field is weak; at the edges the field lines bend outwards.'
      }
    },
    {
      type: 'explain',
      sim: { cfgs: ['p', 'n', 'pn', 'pp', 'plates'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Zwei Sorten [[ladung]]: Gleichnamige stoßen sich ab, ungleichnamige ziehen sich an. Einheit: 1 C.</li><li>[[feldstaerke]]: E = F / q, Einheit N/C = V/m. Die Richtung ist die der Kraft auf eine positive Probeladung.</li><li>[[e_feldlinien]] beginnen bei positiven und enden bei negativen Ladungen. Wo sie dicht liegen, ist das Feld stark.</li><li>Punktladung: E = k · Q / r² ([[coulomb_gesetz]]) – doppelter Abstand, ein Viertel der Feldstärke.</li><li>Zwischen parallelen Platten: [[homogenes_feld]] mit E = U / d.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[ladung]]有两种：同种相斥，异种相吸。单位：1 C。</li><li>[[feldstaerke]]：E = F / q，单位 N/C = V/m。方向就是正试探电荷所受力的方向。</li><li>[[e_feldlinien]]从正电荷出发，终止于负电荷。电场线越密，电场越强。</li><li>点电荷：E = k · Q / r²（[[coulomb_gesetz]]）——距离加倍，电场强度变为四分之一。</li><li>平行板之间：[[homogenes_feld]]，E = U / d。</li></ul>',
        en: '**Summary**\n\n<ul><li>Two kinds of [[ladung]]: like charges repel, unlike charges attract. Unit: 1 C.</li><li>[[feldstaerke]]: E = F / q, unit N/C = V/m. Its direction is that of the force on a positive test charge.</li><li>[[e_feldlinien]] start on positive and end on negative charges. Where they are close together, the field is strong.</li><li>Point charge: E = k · Q / r² ([[coulomb_gesetz]]) – twice the distance, a quarter of the field strength.</li><li>Between parallel plates: a [[homogenes_feld]] with E = U / d.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Probeladung ist 4 cm von einer Punktladung entfernt (sonst keine Ladungen in der Nähe). Sie wird auf 12 cm Abstand gebracht. Wie ändert sich die Kraft auf sie?', zh: '一个试探电荷离点电荷 4 cm（附近没有其他电荷）。把它移到 12 cm 处。它受到的力怎样变化？', en: 'A test charge is 4 cm from a point charge (no other charges nearby). It is moved to a distance of 12 cm. How does the force on it change?' },
          options: [{ de: 'Sie sinkt auf ein Neuntel.', zh: '减小到九分之一。', en: 'It falls to one ninth.' }, { de: 'Sie sinkt auf ein Drittel.', zh: '减小到三分之一。', en: 'It falls to one third.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Dreifacher Abstand: F ∝ 1/r², also (1/3)² = 1/9.', zh: '距离变为三倍：F ∝ 1/r²，所以 (1/3)² = 1/9。', en: 'Three times the distance: F ∝ 1/r², so (1/3)² = 1/9.' }
        },
        {
          q: { de: 'Zwei parallele Platten im Abstand 5 cm liegen an 1000 V. Wie groß ist die Feldstärke im mittleren Bereich zwischen ihnen?', zh: '两块平行板相距 5 cm，接在 1000 V 电压上。两板之间中间区域的电场强度是多少？', en: 'Two parallel plates 5 cm apart are connected to 1000 V. What is the field strength in the middle region between them?' },
          options: [{ de: '20 kV/m', zh: '20 kV/m', en: '20 kV/m' }, { de: '50 kV/m', zh: '50 kV/m', en: '50 kV/m' }, { de: '200 V/m', zh: '200 V/m', en: '200 V/m' }],
          answer: 0,
          explain: { de: 'E = U / d = 1000 V / 0,05 m = 20 000 V/m = 20 kV/m.', zh: 'E = U / d = 1000 V / 0.05 m = 20 000 V/m = 20 kV/m。', en: 'E = U / d = 1000 V / 0.05 m = 20 000 V/m = 20 kV/m.' }
        },
        {
          q: { de: 'Eine **negative** Probeladung befindet sich im Feld einer positiven Punktladung. Wohin wirkt die Kraft auf sie?', zh: '一个**负的**试探电荷位于正点电荷的电场中。它受到的力指向哪里？', en: 'A **negative** test charge is in the field of a positive point charge. Where does the force on it point?' },
          options: [{ de: 'zur positiven Ladung hin, also entgegen der Feldlinienrichtung', zh: '指向正电荷，即与电场线方向相反', en: 'towards the positive charge, i.e. against the direction of the field lines' }, { de: 'von der positiven Ladung weg, in Feldlinienrichtung', zh: '背离正电荷，沿电场线方向', en: 'away from the positive charge, along the field lines' }, { de: 'Auf negative Ladungen wirkt im elektrischen Feld keine Kraft.', zh: '负电荷在电场中不受力。', en: 'No force acts on negative charges in an electric field.' }],
          answer: 0,
          explain: { de: 'Die Feldlinien zeigen die Kraftrichtung auf eine positive Probeladung: von der positiven Ladung weg. Auf eine negative Ladung wirkt die Kraft genau entgegengesetzt – sie wird von der positiven Ladung angezogen.', zh: '电场线表示正试探电荷受力的方向：背离正电荷。负电荷受力方向正好相反——它被正电荷吸引。', en: 'The field lines show the direction of the force on a positive test charge: away from the positive charge. On a negative charge the force acts in exactly the opposite direction – it is attracted by the positive charge.' }
        },
        {
          q: { de: 'Können sich zwei elektrische Feldlinien an einer Stelle kreuzen, an der ein Feld herrscht (E ≠ 0)?', zh: '在有电场的地方（E ≠ 0），两条电场线能相交吗？', en: 'Can two electric field lines cross at a point where there is a field (E ≠ 0)?' },
          options: [{ de: 'Nein – die Feldstärke hat an jeder Stelle nur eine Richtung.', zh: '不能——每一点的电场强度只有一个方向。', en: 'No – at every point the field strength has only one direction.' }, { de: 'Ja, wenn das Feld dort sehr stark ist.', zh: '能，如果那里的电场很强。', en: 'Yes, if the field is very strong there.' }, { de: 'Ja, wenn zwei gleichnamige Ladungen beteiligt sind.', zh: '能，如果涉及两个同种电荷。', en: 'Yes, if two like charges are involved.' }],
          answer: 0,
          explain: { de: 'Eine Feldlinie zeigt an jeder Stelle die Richtung der Feldstärke E. An einer Kreuzung hätte E zwei Richtungen zugleich – das ist unmöglich. Die Felder mehrerer Ladungen überlagern sich zu einer einzigen Richtung.', zh: '电场线在每一点都表示电场强度 E 的方向。如果两条电场线相交，E 在那一点就会同时有两个方向——这是不可能的。多个电荷的电场叠加后只有一个方向。', en: 'A field line shows the direction of the field strength E at every point. At a crossing E would have two directions at once – which is impossible. The fields of several charges add up to a single direction.' }
        }
      ]
    }
  ]
});
