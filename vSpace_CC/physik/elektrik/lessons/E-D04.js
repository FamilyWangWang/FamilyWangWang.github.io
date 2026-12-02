/* E-D04 · Die Lorentzkraft / 洛伦兹力 / The Lorentz force */
Lab.lesson({
  id: 'E-D04',
  requires: ['sims/induction.js', { src: 'sims/induction3d.js', module: true }],
  sim: () => Sims.induction3d({ mode: 'lorentz', modes: ['lorentz'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'lorentz', modes: ['lorentz'], Ia: 0, l: 4, nm: 2, idir: 1, bdir: 1, reset: true, records: [], locked: ['mode', 'Ia', 'l', 'nm', 'swapI', 'swapB', 'record'] },
      text: {
        de: 'Ein gerades Leiterstück hängt an einem empfindlichen Kraftmesser zwischen den Polen von Hufeisenmagneten. Jedes Magnetpaar erzeugt ein Feld der Stärke B = 0,05 T (zwei Paare: 0,1 T). Ein Netzgerät schickt einen einstellbaren Strom I durch den Leiter.\n\nOhne Strom zeigt der Kraftmesser 0 (das Gewicht des Leiters ist schon ausgeglichen). Was passiert mit Strom?',
        zh: '一段直导线挂在灵敏的测力计上，位于蹄形磁铁的两极之间。每对磁铁产生的磁感应强度为 B = 0.05 T（两对：0.1 T）。电源给导线通入可调的电流 I。\n\n不通电时测力计示数为 0（导线的重力已经被抵消了）。通电后会怎样？',
        en: 'A straight piece of conductor hangs from a sensitive force sensor between the poles of horseshoe magnets. Each pair of magnets gives a field of B = 0.05 T (two pairs: 0.1 T). A power supply sends an adjustable current I through the conductor.\n\nWithout current the sensor shows 0 (the weight of the conductor is already balanced). What happens with a current?'
      }
    },
    {
      type: 'task',
      sim: { Ia: 1, records: [], cols: ['Ia', 'lc', 'Bt', 'F', 'FIl'], locked: ['mode', 'l', 'nm', 'swapI', 'swapB'] },
      text: {
        de: 'l = 4 cm, B = 0,1 T. Stelle nacheinander **1 A, 2 A, 3 A, 4 A und 5 A** ein und trage jedes Mal die Kraft ein.',
        zh: 'l = 4 cm，B = 0.1 T。依次调到 **1 A、2 A、3 A、4 A 和 5 A**，每次记录力的大小。',
        en: 'l = 4 cm, B = 0.1 T. Set **1 A, 2 A, 3 A, 4 A and 5 A** in turn and record the force each time.'
      },
      goal: s => [1, 2, 3, 4, 5].every(i => s.records.some(r => r.Ia === i && r.l === 4 && r.nm === 2)),
      done: {
        de: '4 · 8 · 12 · 16 · 20 mN: Die Kraft ist proportional zur Stromstärke, **F ~ I**. Ein stromdurchflossener Leiter im Magnetfeld erfährt eine Kraft – die [[lorentzkraft]].',
        zh: '4 · 8 · 12 · 16 · 20 mN：力与电流成正比，**F ∝ I**。磁场中的通电导线受到力的作用——这就是[[lorentzkraft]]（在中学课本中也叫安培力）。',
        en: '4 · 8 · 12 · 16 · 20 mN: the force is proportional to the current, **F ∝ I**. A current-carrying conductor in a magnetic field feels a force – the [[lorentzkraft]].'
      }
    },
    {
      type: 'task',
      sim: { Ia: 4, records: [], cols: ['Ia', 'lc', 'Bt', 'F', 'FIl'], locked: ['mode', 'Ia', 'swapI', 'swapB'] },
      text: {
        de: 'I = 4 A bleibt. Verändere die Leiterlänge im Feld (**2, 4, 8 cm**) und die Zahl der Magnetpaare (**1, 2, 3**). Trage mindestens diese Messungen ein: l = 2, 4, 8 cm bei 2 Paaren und 1, 3 Paare bei l = 4 cm.',
        zh: 'I = 4 A 保持不变。改变磁场中导线的长度（**2、4、8 cm**）和磁铁的对数（**1、2、3**）。至少记录以下数据：2 对磁铁时 l = 2、4、8 cm，以及 l = 4 cm 时 1 对和 3 对磁铁。',
        en: 'I = 4 A stays. Change the conductor length in the field (**2, 4, 8 cm**) and the number of magnet pairs (**1, 2, 3**). Record at least these: l = 2, 4, 8 cm with 2 pairs, and 1 and 3 pairs with l = 4 cm.'
      },
      goal: s => [[2, 2], [4, 2], [8, 2], [4, 1], [4, 3]].every(([l, n]) => s.records.some(r => r.Ia === 4 && r.l === l && r.nm === n)),
      done: {
        de: 'l = 2 / 4 / 8 cm: 8 / 16 / 32 mN; 1 / 2 / 3 Paare: 8 / 16 / 24 mN. Also **F ~ l** und **F ~ B**. Zusammen:\n\n<span class="formula">F = I · l · B</span>\n\nDie letzte Tabellenzeile F / (I · l) ist für alle Messungen mit gleich vielen Magneten gleich – sie ist die [[flussdichte]] B. Ihre Einheit ist 1 [[tesla]] = 1 N/(A·m).',
        zh: 'l = 2 / 4 / 8 cm：8 / 16 / 32 mN；1 / 2 / 3 对：8 / 16 / 24 mN。所以 **F ∝ l**，**F ∝ B**。综合起来：\n\n<span class="formula">F = I · l · B</span>\n\n表格最后一行 F / (I · l) 对于磁铁数相同的测量都相同——它就是[[flussdichte]] B。它的单位是 1 [[tesla]] = 1 N/(A·m)。',
        en: 'l = 2 / 4 / 8 cm: 8 / 16 / 32 mN; 1 / 2 / 3 pairs: 8 / 16 / 24 mN. So **F ∝ l** and **F ∝ B**. Together:\n\n<span class="formula">F = I · l · B</span>\n\nThe last row of the table, F / (I · l), is the same for all readings with the same number of magnets – it is the [[flussdichte]] B. Its unit is 1 [[tesla]] = 1 N/(A·m).'
      }
    },
    {
      type: 'task',
      sim: { Ia: 3, l: 4, nm: 2, idir: 1, bdir: 1, locked: ['mode', 'Ia', 'l', 'nm', 'record'] },
      text: {
        de: 'Kehre die **Stromrichtung** um, und drehe dann auch die **Magnete** um (Knöpfe oder im 3D-Bild anklicken). In welche Richtung zeigt die Kraft jeweils?',
        zh: '改变**电流方向**，然后再把**磁铁**调头（用按钮或在 3D 画面中点击）。每次力的方向如何？',
        en: 'Reverse the **current**, then also turn the **magnets** round (buttons or click in the 3D view). Which way does the force point each time?'
      },
      goal: s => s.seen.some(k => k.startsWith('lz|-1|')) && s.seen.some(k => k.startsWith('lz|') && k.endsWith('|-1')),
      done: {
        de: 'Strom umgekehrt → Kraft umgekehrt; Feld umgekehrt → Kraft wieder umgekehrt. Kraft, Strom und Feld stehen senkrecht aufeinander. Die Richtung liefert die [[drei_finger_regel]] der **rechten** Hand (technische Stromrichtung): Daumen = Strom I, Zeigefinger = Magnetfeld B, Mittelfinger = Kraft F.',
        zh: '电流反向 → 力反向；磁场反向 → 力又反向。力、电流和磁场三者互相垂直。方向用[[drei_finger_regel]]判断：伸开**左手**，让磁感线垂直穿入手心，四指指向电流方向，那么大拇指所指的方向就是导线受力的方向。',
        en: 'Current reversed → force reversed; field reversed → force reversed again. Force, current and field are at right angles to each other. The direction is given by [[drei_finger_regel]]: thumb = force (motion), first finger = field, second finger = current.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Ein Strom besteht aus bewegten Ladungsträgern. Die Kraft auf den Leiter ist die Summe der Kräfte auf alle Elektronen. Für ein einzelnes Teilchen mit der Ladung q und der Geschwindigkeit v senkrecht zum Feld gilt\n\n<span class="formula">F = q · v · B</span>\n\nDiese [[lorentzkraft]] lenkt zum Beispiel Elektronen in alten Fernsehröhren ab, hält geladene Teilchen in Teilchenbeschleunigern auf der Kreisbahn und lenkt die geladenen Teilchen des Sonnenwinds zu den Polen der Erde – dort regen sie die Luft zum Leuchten an: das Polarlicht. Und sie treibt jeden [[elektromotor]] an.',
        zh: '电流是由运动的电荷形成的。导线受到的力就是作用在所有电子上的力的总和。对于一个电荷量为 q、以速度 v 垂直于磁场运动的粒子：\n\n<span class="formula">F = q · v · B</span>\n\n这个[[lorentzkraft]]可以使老式电视显像管中的电子偏转，使带电粒子在粒子加速器中做圆周运动，还会把太阳风中的带电粒子引向地球两极——它们在那里使空气发光，形成极光。它还驱动着每一台[[elektromotor]]。',
        en: 'A current is made of moving charge carriers. The force on the conductor is the sum of the forces on all the electrons. For a single particle with charge q and velocity v at right angles to the field\n\n<span class="formula">F = q · v · B</span>\n\nThis [[lorentzkraft]] deflects electrons in old TV tubes, keeps charged particles on circular paths in particle accelerators and steers the charged particles of the solar wind towards the poles of the Earth – there they make the air glow: the northern lights. And it drives every [[elektromotor]].'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Auf einen stromdurchflossenen Leiter im Magnetfeld wirkt die [[lorentzkraft]] F = I · l · B (Leiter senkrecht zum Feld).</li><li>Die [[flussdichte]] B = F / (I · l) beschreibt die Stärke des Magnetfelds; Einheit [[tesla]], 1 T = 1 N/(A·m).</li><li>F steht senkrecht auf I und B; Richtung nach der [[drei_finger_regel]].</li><li>Auf ein bewegtes geladenes Teilchen: F = q · v · B.</li></ul>',
        zh: '**小结**\n\n<ul><li>磁场中的通电导线受到[[lorentzkraft]] F = I · l · B（导线与磁场垂直）。</li><li>[[flussdichte]] B = F / (I · l) 表示磁场的强弱；单位是[[tesla]]，1 T = 1 N/(A·m)。</li><li>F 与 I 和 B 都垂直；方向用[[drei_finger_regel]]判断。</li><li>运动的带电粒子受力：F = q · v · B。</li></ul>',
        en: '**Summary**\n\n<ul><li>A current-carrying conductor in a magnetic field feels the [[lorentzkraft]] F = I · l · B (conductor at right angles to the field).</li><li>The [[flussdichte]] B = F / (I · l) describes the strength of the field; unit [[tesla]], 1 T = 1 N/(A·m).</li><li>F is at right angles to both I and B; its direction follows [[drei_finger_regel]].</li><li>On a moving charged particle: F = q · v · B.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein 5 cm langer Leiter führt 3 A in einem Feld von 0,2 T. Wie groß ist die Kraft?', zh: '一根 5 cm 长的导线通有 3 A 的电流，处在 0.2 T 的磁场中。受力多大？', en: 'A 5 cm conductor carries 3 A in a field of 0.2 T. How large is the force?' },
          options: [{ de: '30 mN', zh: '30 mN', en: '30 mN' }, { de: '3 N', zh: '3 N', en: '3 N' }, { de: '0,3 mN', zh: '0.3 mN', en: '0.3 mN' }],
          answer: 0,
          explain: { de: 'F = 3 A · 0,05 m · 0,2 T = 0,03 N = 30 mN.', zh: 'F = 3 A × 0.05 m × 0.2 T = 0.03 N = 30 mN。', en: 'F = 3 A × 0.05 m × 0.2 T = 0.03 N = 30 mN.' }
        },
        {
          q: { de: 'Was passiert, wenn man Strom und Magnetfeld gleichzeitig umkehrt?', zh: '同时改变电流方向和磁场方向，会怎样？', en: 'What happens if you reverse both the current and the field?' },
          options: [{ de: 'Die Kraft zeigt in dieselbe Richtung wie vorher.', zh: '力的方向和原来相同。', en: 'The force points the same way as before.' }, { de: 'Die Kraft kehrt sich um.', zh: '力反向。', en: 'The force reverses.' }, { de: 'Die Kraft wird null.', zh: '力变为零。', en: 'The force becomes zero.' }],
          answer: 0,
          explain: { de: 'Kehrt man nur eine der beiden Größen um, kehrt sich die Kraft um. Kehrt man beide um, hebt sich das auf: Die Kraft zeigt wieder in die alte Richtung (F = I · l · B, zweimal Vorzeichen gewechselt).', zh: '只改变其中一个量的方向，力就反向。两个同时反向，效果相互抵消：力又指向原来的方向（F = I · l · B，符号变了两次）。', en: 'Reversing only one of the two quantities reverses the force. Reversing both cancels out: the force points the old way again (F = I · l · B, sign changed twice).' }
        },
        {
          q: { de: 'Wann wirkt auf einen stromdurchflossenen Leiter im Magnetfeld keine Kraft?', zh: '磁场中的通电导线在什么情况下不受力？', en: 'When does a current-carrying conductor in a magnetic field feel no force?' },
          options: [{ de: 'Wenn er parallel zu den Feldlinien liegt', zh: '导线与磁感线平行时', en: 'When it lies parallel to the field lines' }, { de: 'Wenn er senkrecht zu den Feldlinien liegt', zh: '导线与磁感线垂直时', en: 'When it is at right angles to the field lines' }, { de: 'Nie', zh: '任何时候都受力', en: 'Never' }],
          answer: 0,
          explain: { de: 'Die Kraft hängt vom Winkel zwischen Leiter und Feld ab: F = I · l · B · sin α. Liegt der Leiter parallel zu den Feldlinien (α = 0°), ist sie null; senkrecht ist sie am größten.', zh: '力的大小与导线和磁场之间的夹角有关：F = I · l · B · sin α。导线与磁感线平行时（α = 0°）力为零；垂直时力最大。', en: 'The force depends on the angle between conductor and field: F = I · l · B · sin α. If the conductor is parallel to the field lines (α = 0°), it is zero; perpendicular, it is greatest.' }
        }
      ]
    }
  ]
});
