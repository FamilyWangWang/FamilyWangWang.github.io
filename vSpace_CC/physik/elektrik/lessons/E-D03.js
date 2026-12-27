/* E-D03 · Elektronen im elektrischen Feld / 电场中的电子 / Electrons in an electric field */
Lab.lesson({
  id: 'E-D03',
  requires: ['sims/efield.js', { src: 'sims/efield3d.js', module: true }],
  sim: () => Sims.efield3d({ mode: 'beam', modes: ['beam'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'beam', modes: ['beam'], UB: 2, Uy: 0, records: [], locked: ['UB', 'Uy', 'record'] },
      text: {
        de: 'In der luftleer gepumpten Glasröhre sitzt links eine [[elektronenkanone]]. Ein Glühdraht heizt die Kathode, bis Elektronen aus dem Metall austreten ([[gluehemission]]). Zwischen Kathode und Anode liegt die Beschleunigungsspannung U_B. Das Feld beschleunigt die Elektronen zur Anode; durch ein Loch in der Anode fliegen sie als feiner Strahl weiter und erzeugen auf dem Leuchtschirm einen hellen Fleck.\n\nDabei verrichtet das Feld an jedem Elektron die Arbeit W = e · U_B. Sie wird ganz zu Bewegungsenergie:\n\n<span class="formula">½ · m · v² = e · U_B   →   v = √(2 · e · U_B / m)</span>',
        zh: '抽成真空的玻璃管左边有一个[[elektronenkanone]]。灯丝加热阴极，使电子从金属中逸出（[[gluehemission]]）。阴极和阳极之间加有加速电压 U_B。电场使电子加速飞向阳极；电子穿过阳极上的小孔，形成一束细细的电子束继续飞行，在荧光屏上产生一个亮点。\n\n在这个过程中，电场对每个电子做功 W = e · U_B，这些功全部转化为动能：\n\n<span class="formula">½ · m · v² = e · U_B   →   v = √(2 · e · U_B / m)</span>',
        en: 'On the left of the evacuated glass tube sits an [[elektronenkanone]]. A filament heats the cathode until electrons leave the metal ([[gluehemission]]). The accelerating voltage U_B is applied between cathode and anode. The field accelerates the electrons towards the anode; through a hole in the anode they fly on as a narrow beam and make a bright spot on the fluorescent screen.\n\nOn the way the field does the work W = e · U_B on every electron. All of it becomes kinetic energy:\n\n<span class="formula">½ · m · v² = e · U_B   →   v = √(2 · e · U_B / m)</span>'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['UB', 'v'], locked: ['Uy'] },
      text: {
        de: 'Trage die Geschwindigkeit der Elektronen bei **U_B = 1 kV** und bei **U_B = 4 kV** ein.',
        zh: '分别记录 **U_B = 1 kV** 和 **U_B = 4 kV** 时电子的速度。',
        en: 'Record the speed of the electrons at **U_B = 1 kV** and at **U_B = 4 kV**.'
      },
      goal: s => [1, 4].every(u => s.records.some(r => r.UB === u)),
      done: {
        de: '1 kV: v = 1,88 · 10⁷ m/s; 4 kV: 3,75 · 10⁷ m/s – das ist schon ein Achtel der Lichtgeschwindigkeit. Vierfache Spannung, doppelte Geschwindigkeit: v ∝ √U_B. (Bei diesen Geschwindigkeiten weicht die genaue, relativistische Rechnung um weniger als 1 % ab.) Ein Elektron, das 1 V durchläuft, gewinnt die Energie 1 [[elektronenvolt]] = 1,6 · 10⁻¹⁹ J.',
        zh: '1 kV：v = 1.88 × 10⁷ m/s；4 kV：3.75 × 10⁷ m/s——已经是光速的八分之一。电压变为四倍，速度加倍：v ∝ √U_B。（在这样的速度下，精确的相对论计算结果与此相差不到 1 %。）一个电子经过 1 V 电压，获得的能量为 1 [[elektronenvolt]] = 1.6 × 10⁻¹⁹ J。',
        en: '1 kV: v = 1.88 × 10⁷ m/s; 4 kV: 3.75 × 10⁷ m/s – already one eighth of the speed of light. Four times the voltage, twice the speed: v ∝ √U_B. (At these speeds the exact, relativistic calculation differs by less than 1 %.) An electron that passes through 1 V gains the energy 1 [[elektronenvolt]] = 1.6 × 10⁻¹⁹ J.'
      }
    },
    {
      type: 'predict',
      sim: { UB: 2, Uy: 0, locked: ['UB', 'Uy', 'record'] },
      text: {
        de: 'Hinter der Anode fliegt der Strahl zwischen zwei waagerechten Ablenkplatten hindurch. Jetzt wird die **obere Platte positiv** und die untere negativ geladen. Wohin wird der Elektronenstrahl abgelenkt?',
        zh: '电子束在阳极后面从两块水平的偏转板之间穿过。现在使**上板带正电**，下板带负电。电子束向哪里偏转？',
        en: 'Behind the anode the beam passes between two horizontal deflecting plates. Now the **upper plate is made positive** and the lower one negative. Where is the electron beam deflected?'
      },
      options: [
        { de: 'nach oben, zur positiven Platte', zh: '向上，偏向正极板', en: 'upwards, towards the positive plate' },
        { de: 'nach unten, zur negativen Platte', zh: '向下，偏向负极板', en: 'downwards, towards the negative plate' },
        { de: 'gar nicht, weil sich die Elektronen schnell bewegen', zh: '不偏转，因为电子运动得很快', en: 'not at all, because the electrons move fast' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], cols: ['Uy', 'Y', 'YUy'], locked: ['UB'] },
      text: {
        de: 'U_B = 2 kV. Stelle die Ablenkspannung auf **U_y = +50 V, +100 V und +200 V** (obere Platte positiv) und trage jedes Mal die Ablenkung Y auf dem Schirm ein.',
        zh: 'U_B = 2 kV。把偏转电压依次调到 **U_y = +50 V、+100 V 和 +200 V**（上板为正），每次都记录屏上的偏移 Y。',
        en: 'U_B = 2 kV. Set the deflecting voltage to **U_y = +50 V, +100 V and +200 V** (upper plate positive) and record the deflection Y on the screen each time.'
      },
      goal: s => [50, 100, 200].every(u => s.records.some(r => r.UB === 2 && r.Uy === u)),
      done: {
        de: 'Y = 0,55 cm, 1,09 cm, 2,19 cm – der Strahl geht nach oben, zur positiven Platte, und **Y ist proportional zu U_y**. So arbeitet ein Elektronenstrahl-Oszilloskop: Der Leuchtfleck zeigt die angelegte Spannung an.\n\nZwischen den Platten wirkt die konstante Kraft F = e · U_y / d senkrecht zur Flugrichtung, die Geschwindigkeit in Flugrichtung bleibt gleich. Die Bahn ist deshalb eine **Parabel** – wie beim waagerechten Wurf. (Die Gewichtskraft ist dagegen völlig vernachlässigbar: Bei U_y = 100 V ist sie etwa 10¹⁴-mal kleiner als die elektrische Kraft.) Hinter den Platten fliegen die Elektronen geradeaus weiter.',
        zh: 'Y = 0.55 cm、1.09 cm、2.19 cm——电子束向上偏，偏向正极板，并且 **Y 与 U_y 成正比**。电子示波器就是这样工作的：光点显示所加的电压。\n\n在两板之间，电子受到垂直于飞行方向的恒力 F = e · U_y / d，而沿飞行方向的速度保持不变。所以轨迹是一条**抛物线**——就像平抛运动一样。（重力则完全可以忽略：在 U_y = 100 V 时，它大约只有电场力的 10⁻¹⁴。）离开偏转板后，电子沿直线继续飞行。',
        en: 'Y = 0.55 cm, 1.09 cm, 2.19 cm – the beam goes up, towards the positive plate, and **Y is proportional to U_y**. This is how an electron-beam oscilloscope works: the spot shows the applied voltage.\n\nBetween the plates the constant force F = e · U_y / d acts at right angles to the direction of flight, while the speed along the direction of flight stays the same. The path is therefore a **parabola** – just like a horizontal throw. (The weight, on the other hand, is completely negligible: at U_y = 100 V it is about 10¹⁴ times smaller than the electric force.) After the plates the electrons fly on in a straight line.'
      }
    },
    {
      type: 'predict',
      sim: { UB: 2, Uy: 200, locked: ['UB', 'Uy', 'record'] },
      text: {
        de: 'U_y = 200 V bleibt gleich. Die Beschleunigungsspannung wird von 2 kV auf **4 kV** verdoppelt. Wie ändert sich die Ablenkung Y auf dem Schirm?',
        zh: 'U_y = 200 V 保持不变。把加速电压从 2 kV 加倍到 **4 kV**。屏上的偏移 Y 怎样变化？',
        en: 'U_y = 200 V stays the same. The accelerating voltage is doubled from 2 kV to **4 kV**. How does the deflection Y on the screen change?'
      },
      options: [
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' },
        { de: 'Sie sinkt nur auf etwa 71 % (Faktor 1/√2).', zh: '只减小到约 71 %（乘以 1/√2）。', en: 'It falls only to about 71 % (factor 1/√2).' },
        { de: 'Sie bleibt gleich, weil U_y gleich bleibt.', zh: '不变，因为 U_y 不变。', en: 'It stays the same, because U_y stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['UB', 'Uy', 'Y'], locked: ['Uy'] },
      text: {
        de: 'Prüfe es: Trage die Ablenkung bei **U_B = 4 kV** und U_y = 200 V ein.',
        zh: '检验一下：记录 **U_B = 4 kV**、U_y = 200 V 时的偏移。',
        en: 'Check it: record the deflection at **U_B = 4 kV** and U_y = 200 V.'
      },
      goal: s => s.records.some(r => r.UB === 4 && r.Uy === 200),
      done: {
        de: 'Y = 1,09 cm statt 2,19 cm – halb so viel. Die Geschwindigkeit wächst zwar nur um den Faktor √2, aber die Elektronen sind dadurch kürzer zwischen den Platten, und die Ablenkung hängt vom **Quadrat** dieser Zeit ab: (1/√2)² = 1/2. Insgesamt gilt\n\n<span class="formula">Y = U_y · L · (L/2 + s) / (2 · d · U_B)</span>\n\n(L = 5 cm Plattenlänge, d = 2 cm Plattenabstand, s = 15 cm von den Platten bis zum Schirm.) Die Masse und die Ladung der Elektronen kommen in der Formel nicht vor!',
        zh: 'Y = 1.09 cm，而不是 2.19 cm——只有一半。速度虽然只增大到 √2 倍，但电子在两板之间停留的时间因此变短，而偏移与这段时间的**平方**有关：(1/√2)² = 1/2。总的来说：\n\n<span class="formula">Y = U_y · L · (L/2 + s) / (2 · d · U_B)</span>\n\n（L = 5 cm 为板长，d = 2 cm 为板间距，s = 15 cm 为偏转板到屏的距离。）公式里不出现电子的质量和电荷！',
        en: 'Y = 1.09 cm instead of 2.19 cm – half as much. The speed grows only by the factor √2, but this means the electrons spend less time between the plates, and the deflection depends on the **square** of that time: (1/√2)² = 1/2. Altogether\n\n<span class="formula">Y = U_y · L · (L/2 + s) / (2 · d · U_B)</span>\n\n(L = 5 cm plate length, d = 2 cm plate distance, s = 15 cm from the plates to the screen.) The mass and the charge of the electrons do not appear in the formula!'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[gluehemission]]: Eine heiße Kathode gibt Elektronen ab.</li><li>Beschleunigung: e · U_B = ½ m v², also v = √(2 e U_B / m). Energieeinheit: 1 [[elektronenvolt]] = 1,6 · 10⁻¹⁹ J.</li><li>Im [[homogenes_feld|homogenen Feld]] quer zur Flugrichtung: konstante Kraft F = e · E → Parabelbahn wie beim waagerechten Wurf.</li><li>Elektronen werden zur positiven Platte abgelenkt; Y ∝ U_y und Y ∝ 1/U_B.</li><li>Anwendungen: Oszilloskop, frühere Fernsehbildröhren, Elektronenmikroskop, Röntgenröhre.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[gluehemission]]：炽热的阴极发射电子。</li><li>加速：e · U_B = ½ m v²，所以 v = √(2 e U_B / m)。能量单位：1 [[elektronenvolt]] = 1.6 × 10⁻¹⁹ J。</li><li>在垂直于飞行方向的[[homogenes_feld]]中：恒力 F = e · E → 像平抛运动一样的抛物线轨迹。</li><li>电子偏向正极板；Y ∝ U_y，Y ∝ 1/U_B。</li><li>应用：示波器、以前的电视显像管、电子显微镜、X 射线管。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[gluehemission]]: a hot cathode emits electrons.</li><li>Acceleration: e · U_B = ½ m v², so v = √(2 e U_B / m). Energy unit: 1 [[elektronenvolt]] = 1.6 × 10⁻¹⁹ J.</li><li>In a [[homogenes_feld]] across the direction of flight: constant force F = e · E → parabolic path, like a horizontal throw.</li><li>Electrons are deflected towards the positive plate; Y ∝ U_y and Y ∝ 1/U_B.</li><li>Uses: oscilloscope, old TV picture tubes, electron microscope, X-ray tube.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Elektron startet ruhend und durchläuft die Spannung 100 V. Welche Bewegungsenergie hat es danach?', zh: '一个电子从静止开始，经过 100 V 的电压加速。之后它的动能是多少？', en: 'An electron starts at rest and passes through a voltage of 100 V. What kinetic energy does it have afterwards?' },
          options: [{ de: '100 eV = 1,6 · 10⁻¹⁷ J', zh: '100 eV = 1.6 × 10⁻¹⁷ J', en: '100 eV = 1.6 × 10⁻¹⁷ J' }, { de: '100 J', zh: '100 J', en: '100 J' }, { de: '1,6 · 10⁻²¹ J', zh: '1.6 × 10⁻²¹ J', en: '1.6 × 10⁻²¹ J' }],
          answer: 0,
          explain: { de: 'E = e · U = 1,6 · 10⁻¹⁹ C · 100 V = 1,6 · 10⁻¹⁷ J.', zh: 'E = e · U = 1.6 × 10⁻¹⁹ C × 100 V = 1.6 × 10⁻¹⁷ J。', en: 'E = e · U = 1.6 × 10⁻¹⁹ C × 100 V = 1.6 × 10⁻¹⁷ J.' }
        },
        {
          q: { de: 'Warum ist die Bahn der Elektronen zwischen den Ablenkplatten eine Parabel?', zh: '为什么电子在偏转板之间的轨迹是抛物线？', en: 'Why is the path of the electrons between the deflecting plates a parabola?' },
          options: [{ de: 'Quer zur Flugrichtung wirkt eine konstante Kraft, in Flugrichtung keine.', zh: '垂直于飞行方向有恒力作用，沿飞行方向不受力。', en: 'A constant force acts across the direction of flight, none along it.' }, { de: 'Die Gewichtskraft zieht die Elektronen nach unten.', zh: '重力把电子向下拉。', en: 'Their weight pulls the electrons down.' }, { de: 'Die Elektronen werden zwischen den Platten immer langsamer.', zh: '电子在两板之间越来越慢。', en: 'The electrons keep slowing down between the plates.' }],
          answer: 0,
          explain: { de: 'In Flugrichtung fliegt das Elektron gleichförmig weiter, quer dazu wird es durch die konstante elektrische Kraft gleichmäßig beschleunigt – wie ein waagerecht geworfener Ball. Das ergibt eine Parabel. Die Gewichtskraft ist rund 10¹⁴-mal kleiner und spielt keine Rolle.', zh: '沿飞行方向电子匀速前进，垂直方向上受恒定电场力作用而匀加速——就像水平抛出的球。所以轨迹是抛物线。重力约小 10¹⁴ 倍，可以忽略。', en: 'Along its direction of flight the electron moves uniformly; across it, the constant electric force accelerates it uniformly – like a ball thrown horizontally. That gives a parabola. The weight is about 10¹⁴ times smaller and plays no part.' }
        },
        {
          q: { de: 'Die Beschleunigungsspannung bleibt gleich. Wie kann man die Ablenkung auf dem Schirm verdoppeln?', zh: '加速电压不变。怎样使屏上的偏移加倍？', en: 'The accelerating voltage stays the same. How can you double the deflection on the screen?' },
          options: [{ de: 'die Ablenkspannung verdoppeln', zh: '使偏转电压加倍', en: 'double the deflecting voltage' }, { de: 'den Plattenabstand verdoppeln', zh: '使偏转板间距加倍', en: 'double the plate distance' }, { de: 'die Ablenkspannung halbieren', zh: '使偏转电压减半', en: 'halve the deflecting voltage' }],
          answer: 0,
          explain: { de: 'Die Ablenkung ist proportional zur Feldstärke E = U_y / d zwischen den Platten: Y ∝ U_y. Doppelte Ablenkspannung – doppelte Ablenkung. Doppelter Plattenabstand würde E und damit Y halbieren.', zh: '偏移量与两板间的电场强度 E = U_y / d 成正比：Y ∝ U_y。偏转电压加倍——偏移量加倍。板间距离加倍会使 E 减半，Y 也减半。', en: 'The deflection is proportional to the field strength E = U_y / d between the plates: Y ∝ U_y. Double the deflecting voltage – double the deflection. Doubling the plate separation would halve E and so halve Y.' }
        }
      ]
    }
  ]
});
