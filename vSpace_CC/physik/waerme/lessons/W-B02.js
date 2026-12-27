/* W-B02 · Wärmeausdehnung / 热胀冷缩 / Thermal expansion */
Lab.lesson({
  id: 'W-B02',
  requires: ['sims/expand.js', { src: 'sims/expand3d.js', module: true }],
  sim: () => Sims.expand3d({ mode: 'rod', mat: 'al', l0: 0.6, T: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'rod', mat: 'al', mats: ['al'], l0: 0.6, T: 20, records: [], locked: ['mode', 'mat', 'l0', 'T', 'record'] },
      text: {
        de: 'Fast alle Körper werden beim Erwärmen etwas größer und beim Abkühlen wieder kleiner – das ist die [[waermeausdehnung]]. Bei festen Körpern ist das so wenig, dass man genau messen muss.\n\nAuf der Schiene liegt ein Aluminiumrohr. Es ist an der **Klemme** festgehalten; 60 cm weiter drückt sein freies Ende auf eine [[messuhr]]. Ein großer Zeigerumlauf bedeutet 1 mm, ein Teilstrich 0,01 mm.\n\nEin Thermostat pumpt warmes Wasser durch das Rohr. Das Rohr nimmt die Temperatur des Wassers an. Am Anfang hat alles 20 °C.',
        zh: '几乎所有物体受热时都会变大一点，冷却时又会变小——这就是[[waermeausdehnung]]。固体的膨胀非常小，必须精确测量。\n\n导轨上放着一根铝管。它被**夹子**固定住；在 60 cm 远的地方，它的自由端顶在一个[[messuhr]]上。大指针转一圈表示 1 mm，一个小格表示 0.01 mm。\n\n恒温水浴把热水泵入管中。管子的温度和水温相同。开始时一切都是 20 °C。',
        en: 'Almost all bodies get a little bigger when heated and smaller again when cooled – this is [[waermeausdehnung]]. For solids it is so small that you have to measure precisely.\n\nAn aluminium tube lies on the rail. It is held at the **clamp**; 60 cm further on, its free end presses on a [[messuhr]]. One full turn of the big pointer means 1 mm, one division 0.01 mm.\n\nA thermostat pumps warm water through the tube, and the tube takes on the water temperature. At the start everything is at 20 °C.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'mat', 'l0'] },
      text: {
        de: 'Erwärme das Wasser auf **40 °C, 60 °C und 80 °C** (Drehknopf am Thermostat ziehen oder Schieberegler) und trage jedes Mal den Wert der Messuhr ein.',
        zh: '把水温依次调到 **40 °C、60 °C 和 80 °C**（拖动恒温器上的旋钮或使用滑块），每次都记录百分表的读数。',
        en: 'Heat the water to **40 °C, 60 °C and 80 °C** (drag the knob on the thermostat or use the slider) and record the gauge reading each time.'
      },
      goal: s => [40, 60, 80].every(t => s.records.some(r => r.mat === 'al' && r.l0 === 0.6 && r.T === t)),
      done: {
        de: 'ΔT = 20 K: **0,29 mm**, 40 K: **0,58 mm**, 60 K: **0,86 mm**. Doppelte Erwärmung – doppelte Verlängerung: **Δl ~ ΔT**. Die Punkte liegen auf einer Geraden durch den Ursprung. Weniger als ein Millimeter – mit bloßem Auge sieht man das nicht.',
        zh: 'ΔT = 20 K：**0.29 mm**，40 K：**0.58 mm**，60 K：**0.86 mm**。升高的温度加倍，伸长量也加倍：**Δl ∝ ΔT**。测量点在一条过原点的直线上。还不到一毫米——用肉眼是看不出来的。',
        en: 'ΔT = 20 K: **0.29 mm**, 40 K: **0.58 mm**, 60 K: **0.86 mm**. Twice the warming – twice the extension: **Δl ∝ ΔT**. The points lie on a straight line through the origin. Less than a millimetre – you cannot see that with the naked eye.'
      }
    },
    {
      type: 'predict',
      sim: { l0: 0.3, T: 20, locked: ['mode', 'mat', 'l0', 'T', 'record'] },
      text: {
        de: 'Jetzt sitzt die Klemme nur **30 cm** vor der Messuhr – das Rohrstück, das sich zur Messuhr hin ausdehnt, ist halb so lang. Wie stark verlängert es sich bei 80 °C?',
        zh: '现在夹子离百分表只有 **30 cm**——向百分表方向膨胀的那段管子只有原来的一半长。加热到 80 °C 时它伸长多少？',
        en: 'Now the clamp is only **30 cm** from the gauge – the piece of tube that expands towards the gauge is half as long. How much does it extend at 80 °C?'
      },
      options: [
        { de: 'Halb so viel: etwa 0,43 mm', zh: '一半：大约 0.43 mm', en: 'Half as much: about 0.43 mm' },
        { de: 'Gleich viel: 0,86 mm', zh: '一样多：0.86 mm', en: 'The same: 0.86 mm' },
        { de: 'Doppelt so viel: 1,73 mm', zh: '两倍：1.73 mm', en: 'Twice as much: 1.73 mm' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'mat', 'l0'] },
      text: {
        de: 'Erwärme das Wasser auf **80 °C** und trage den Wert für **30 cm** ein.',
        zh: '把水加热到 **80 °C**，记录 **30 cm** 时的读数。',
        en: 'Heat the water to **80 °C** and record the value for **30 cm**.'
      },
      goal: s => s.records.some(r => r.mat === 'al' && r.l0 === 0.3 && r.T === 80),
      done: {
        de: '**0,43 mm** – genau die Hälfte. Jedes Zentimeterstück des Rohrs dehnt sich gleich viel aus; ein doppelt so langes Rohr also doppelt so viel: **Δl ~ l₀**.',
        zh: '**0.43 mm**——正好一半。管子的每一厘米膨胀得一样多；所以两倍长的管子伸长量也是两倍：**Δl ∝ l₀**。',
        en: '**0.43 mm** – exactly half. Every centimetre of the tube expands by the same amount, so a tube twice as long extends twice as much: **Δl ∝ l₀**.'
      }
    },
    {
      type: 'predict',
      sim: { mats: ['al', 'cu', 'fe'], l0: 0.6, T: 20, locked: ['mode', 'mat', 'l0', 'T', 'record'] },
      text: {
        de: 'Es gibt auch Rohre aus **Kupfer** und **Eisen**, ebenfalls 60 cm. Dehnen sie sich beim Erwärmen auf 80 °C genauso stark aus wie Aluminium?',
        zh: '还有同样 60 cm 长的**铜管**和**铁管**。加热到 80 °C 时，它们的伸长量和铝管一样吗？',
        en: 'There are also **copper** and **iron** tubes, again 60 cm. Do they expand as much as aluminium when heated to 80 °C?'
      },
      options: [
        { de: 'Nein, jedes Material dehnt sich verschieden stark aus.', zh: '不一样，不同材料的伸长量不同。', en: 'No, each material expands by a different amount.' },
        { de: 'Ja, gleiche Länge und gleiche Erwärmung ergeben das Gleiche.', zh: '一样，长度和升高的温度相同，伸长量就相同。', en: 'Yes, same length and same warming give the same result.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'l0'] },
      text: {
        de: 'Miss bei **80 °C** auch das **Kupfer-** und das **Eisenrohr** (Klick auf das Rohr wechselt das Material) und trage beide Werte ein.',
        zh: '在 **80 °C** 时也测量**铜管**和**铁管**（点击管子可以更换材料），并记录两个数值。',
        en: 'At **80 °C** also measure the **copper** and the **iron** tube (click the tube to change the material) and record both values.'
      },
      goal: s => ['cu', 'fe'].every(m => s.records.some(r => r.mat === m && r.l0 === 0.6 && r.T === 80)),
      done: {
        de: 'Kupfer **0,61 mm**, Eisen **0,43 mm** – Aluminium (0,86 mm) dehnt sich am stärksten aus, Eisen am wenigsten. Wie stark sich ein Stoff ausdehnt, ist eine Stoffeigenschaft.',
        zh: '铜 **0.61 mm**，铁 **0.43 mm**——铝（0.86 mm）伸长得最多，铁最少。物质膨胀的程度是物质本身的性质。',
        en: 'Copper **0.61 mm**, iron **0.43 mm** – aluminium (0.86 mm) expands most, iron least. How much a substance expands is a property of the substance.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'l0', 'record'] },
      text: {
        de: 'Alles zusammen:\n\n<span class="formula">Δl = α · l₀ · ΔT</span>\n\nDer [[ausdehnungskoeffizient]] α gibt an, um wie viel sich 1 m eines Stoffs bei 1 K Erwärmung verlängert: Aluminium 0,024 mm, Kupfer 0,017 mm, Eisen und Beton 0,012 mm.\n\nIn der Technik muss man das beachten: Eine 100 m lange Stahlbrücke ist im Sommer bei 40 °C etwa 7 cm länger als im Winter bei −20 °C. Deshalb haben Brücken **Dehnungsfugen**, Stromleitungen hängen im Sommer tiefer durch, und Gleise werden mit Lücken verlegt oder unter Spannung verschweißt.',
        zh: '综合起来：\n\n<span class="formula">Δl = α · l₀ · ΔT</span>\n\n[[ausdehnungskoeffizient]] α 表示 1 m 长的某种物质温度升高 1 K 时伸长多少：铝 0.024 mm，铜 0.017 mm，铁和混凝土 0.012 mm。\n\n在工程技术中必须考虑这一点：一座 100 m 长的钢桥，夏天 40 °C 时比冬天 −20 °C 时长约 7 cm。所以桥梁有**伸缩缝**，电线在夏天下垂得更低，铁轨铺设时要留缝隙，或者在预拉状态下焊接。',
        en: 'All together:\n\n<span class="formula">Δl = α · l₀ · ΔT</span>\n\nThe [[ausdehnungskoeffizient]] α tells how much 1 m of a substance extends for 1 K of warming: aluminium 0.024 mm, copper 0.017 mm, iron and concrete 0.012 mm.\n\nEngineers have to allow for this: a 100 m steel bridge is about 7 cm longer in summer at 40 °C than in winter at −20 °C. That is why bridges have **expansion joints**, power lines sag lower in summer, and rails are laid with gaps or welded under tension.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'bimetal', T: 20, locked: ['mode'] },
      text: {
        de: 'Nun ein [[bimetall]]: Ein Kupferstreifen (unten) und ein Eisenstreifen (oben) sind fest miteinander verbunden. Erwärme ihn mit dem Brenner auf mindestens **150 °C**. Kühle ihn danach mit Kältespray auf **−20 °C** ab.',
        zh: '现在是一个[[bimetall]]：一条铜片（下层）和一条铁片（上层）牢固地结合在一起。用燃烧器把它加热到至少 **150 °C**，然后用冷冻喷雾把它冷却到 **−20 °C**。',
        en: 'Now a [[bimetall]]: a copper strip (bottom) and an iron strip (top) are firmly joined. Heat it with the burner to at least **150 °C**. Then cool it with cold spray to **−20 °C**.'
      },
      goal: s => s.mode === 'bimetal' && s.seen.max >= 150 && s.seen.min <= -20,
      done: {
        de: 'Beim Erwärmen biegt sich der Streifen **nach oben** (bei 150 °C um 19,5 mm), beim Abkühlen **nach unten**. Das Kupfer dehnt sich stärker aus als das Eisen; weil beide fest verbunden sind, muss sich der Streifen krümmen – das Kupfer liegt beim Erwärmen außen.',
        zh: '加热时双金属片**向上**弯曲（150 °C 时弯曲 19.5 mm），冷却时**向下**弯曲。铜比铁膨胀得多；由于两者牢固地结合在一起，金属片只能弯曲——加热时铜在外侧。',
        en: 'When heated, the strip bends **upwards** (19.5 mm at 150 °C); when cooled, **downwards**. Copper expands more than iron; because both are firmly joined, the strip has to curve – when heated, the copper is on the outside.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Körper dehnen sich beim Erwärmen aus und ziehen sich beim Abkühlen zusammen ([[waermeausdehnung]]).</li><li>**Δl = α · l₀ · ΔT**: Die Verlängerung ist proportional zur Ausgangslänge und zur Temperaturänderung.</li><li>Der [[ausdehnungskoeffizient]] α hängt vom Stoff ab (Aluminium > Kupfer > Eisen).</li><li>Ein [[bimetall]] krümmt sich bei Temperaturänderung. Das nutzt man in Thermostaten, z. B. im Bügeleisen, im Wasserkocher oder im Zeigerthermometer.</li></ul>',
        zh: '**小结**\n\n<ul><li>物体受热时膨胀，冷却时收缩（[[waermeausdehnung]]）。</li><li>**Δl = α · l₀ · ΔT**：伸长量与原长和温度变化量成正比。</li><li>[[ausdehnungskoeffizient]] α 与物质有关（铝 > 铜 > 铁）。</li><li>[[bimetall]]在温度变化时会弯曲。恒温器就利用了这一点，例如熨斗、电水壶或指针式温度计。</li></ul>',
        en: '**Summary**\n\n<ul><li>Bodies expand when heated and contract when cooled ([[waermeausdehnung]]).</li><li>**Δl = α · l₀ · ΔT**: the extension is proportional to the original length and to the temperature change.</li><li>The [[ausdehnungskoeffizient]] α depends on the substance (aluminium > copper > iron).</li><li>A [[bimetall]] curves when its temperature changes. Thermostats use this, e.g. in irons, kettles or dial thermometers.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Eisenrohr verlängert sich bei 50 K Erwärmung um 0,6 mm. Wie viel bei 100 K?', zh: '一根铁管温度升高 50 K 时伸长 0.6 mm。升高 100 K 时伸长多少？', en: 'An iron tube extends by 0.6 mm when warmed by 50 K. How much for 100 K?' },
          options: [{ de: '1,2 mm', zh: '1.2 mm', en: '1.2 mm' }, { de: '0,6 mm', zh: '0.6 mm', en: '0.6 mm' }, { de: '0,3 mm', zh: '0.3 mm', en: '0.3 mm' }],
          answer: 0,
          explain: { de: 'Die Längenänderung ist proportional zur Temperaturänderung: doppelte Erwärmung, doppelte Verlängerung. 2 · 0,6 mm = 1,2 mm.', zh: '长度变化与温度变化成正比：升温加倍，伸长量也加倍。2 × 0.6 mm = 1.2 mm。', en: 'The change in length is proportional to the change in temperature: double the heating, double the extension. 2 × 0.6 mm = 1.2 mm.' }
        },
        {
          q: { de: 'Wie viel länger wird eine 30 m lange Stahlschiene, wenn sie sich um 50 K erwärmt? (α = 0,012 mm/(m·K))', zh: '一根 30 m 长的钢轨温度升高 50 K 时会伸长多少？（α = 0.012 mm/(m·K)）', en: 'How much longer does a 30 m steel rail get when it warms by 50 K? (α = 0.012 mm/(m·K))' },
          options: [{ de: '18 mm', zh: '18 mm', en: '18 mm' }, { de: '1,8 mm', zh: '1.8 mm', en: '1.8 mm' }, { de: '180 mm', zh: '180 mm', en: '180 mm' }],
          answer: 0,
          explain: { de: 'Δl = α · l · ΔT = 0,012 mm/(m·K) · 30 m · 50 K = 18 mm. Darum lässt man zwischen Schienen kleine Lücken oder verlegt sie unter Spannung.', zh: 'Δl = α · l · ΔT = 0.012 mm/(m·K) × 30 m × 50 K = 18 mm。所以铁轨之间要留小缝，或者在预加张力的状态下铺设。', en: 'Δl = α · l · ΔT = 0.012 mm/(m·K) × 30 m × 50 K = 18 mm. That is why rails are laid with small gaps or under tension.' }
        },
        {
          q: { de: 'Warum hängen Stromleitungen im Sommer tiefer durch als im Winter?', zh: '为什么夏天电线比冬天下垂得更低？', en: 'Why do power lines sag lower in summer than in winter?' },
          options: [{ de: 'Die Drähte sind bei Wärme länger.', zh: '电线受热后变长了。', en: 'The wires are longer when warm.' }, { de: 'Im Sommer fließt mehr Strom.', zh: '夏天电流更大。', en: 'More current flows in summer.' }, { de: 'Die Masten sinken in den weichen Boden.', zh: '电线杆陷进了松软的土里。', en: 'The pylons sink into the soft ground.' }],
          answer: 0,
          explain: { de: 'Metall dehnt sich bei Wärme aus. Der Draht zwischen zwei Masten ist im Sommer etwas länger und hängt deshalb tiefer durch. Im Winter zieht er sich zusammen – darum spannt man ihn nicht straff.', zh: '金属受热膨胀。夏天两根电线杆之间的导线稍微长一些，所以下垂得更低。冬天导线会收缩——所以架设时不能拉得太紧。', en: 'Metal expands when warm. The wire between two masts is a little longer in summer and therefore sags lower. In winter it contracts – that is why it is not strung tight.' }
        },
        {
          q: { de: 'Ein Bimetall aus Aluminium (oben) und Eisen (unten) wird erwärmt. Wohin biegt es sich?', zh: '一个由铝（上层）和铁（下层）组成的双金属片被加热。它向哪边弯曲？', en: 'A bimetal of aluminium (top) and iron (bottom) is heated. Which way does it bend?' },
          options: [{ de: 'Nach unten, zum Eisen hin', zh: '向下，朝铁的一侧', en: 'Downwards, towards the iron' }, { de: 'Nach oben, zum Aluminium hin', zh: '向上，朝铝的一侧', en: 'Upwards, towards the aluminium' }, { de: 'Gar nicht', zh: '不弯曲', en: 'Not at all' }],
          answer: 0,
          explain: { de: 'Aluminium dehnt sich etwa doppelt so stark aus wie Eisen (0,024 gegen 0,012 mm pro m und K). Weil beide Streifen fest verbunden sind, krümmt sich das Bimetall so, dass das Aluminium außen liegt – es biegt sich also nach unten, zum Eisen hin.', zh: '铝的膨胀程度约为铁的两倍（每米每开 0.024 mm 对 0.012 mm）。由于两条金属片牢牢连在一起，双金属片会弯曲，使铝位于外侧——也就是向下、向铁的一侧弯曲。', en: 'Aluminium expands about twice as much as iron (0.024 versus 0.012 mm per m and K). Because the two strips are firmly joined, the bimetal bends so that the aluminium is on the outside – so it bends downwards, towards the iron.' }
        }
      ]
    }
  ]
});
