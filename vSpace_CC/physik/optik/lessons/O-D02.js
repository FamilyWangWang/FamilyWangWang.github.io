/* O-D02 · Beugung / 光的衍射 / Diffraction */
Lab.lesson({
  id: 'O-D02',
  requires: ['sims/diffract.js', { src: 'sims/diffract3d.js', module: true }],
  sim: () => Sims.diffract3d({ mode: 'single', modes: ['single'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'single', modes: ['single'], lam: 650, lams: [650, 532, 405], b: 0.2, a: 2, cur: 0, records: [], locked: ['mode', 'lam', 'b', 'a', 'cur', 'record'] },
      text: {
        de: 'Ein roter Laser (λ = 650 nm) leuchtet durch einen sehr schmalen Spalt (b = 0,2 mm) auf einen Schirm in a = 2 m Entfernung. Nach der Strahlenoptik müsste auf dem Schirm ein 0,2 mm schmaler Streifen erscheinen.\n\nStattdessen sieht man einen breiten hellen Fleck mit dunklen Lücken und schwächeren Nebenmaxima: Das Licht läuft hinter dem Spalt auch in den „Schattenraum“. Das heißt [[beugung]] – ein Kennzeichen von Wellen, wie bei Wasserwellen hinter einer Hafeneinfahrt.',
        zh: '一束红色激光（λ = 650 nm）通过一条很窄的缝（b = 0.2 mm），照到 a = 2 m 远的光屏上。按照几何光学，光屏上应该出现一条 0.2 mm 宽的亮线。\n\n实际上看到的却是一个很宽的亮斑，中间有暗的间隙和较弱的次极大：光在缝后也传到了“阴影区”里。这叫做[[beugung]]——这是波的特征，就像水波绕过港口入口一样。',
        en: 'A red laser (λ = 650 nm) shines through a very narrow slit (b = 0.2 mm) onto a screen a = 2 m away. According to ray optics, a strip 0.2 mm wide should appear on the screen.\n\nInstead you see a wide bright patch with dark gaps and weaker side maxima: behind the slit the light also spreads into the “shadow”. This is called [[beugung]] – a hallmark of waves, like water waves behind a harbour entrance.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['lam', 'b', 'a', 'x'], locked: ['mode', 'lam', 'b', 'a'] },
      text: {
        de: 'Schiebe die gelbe Messmarke genau auf die **erste dunkle Stelle rechts** neben dem hellen Hauptfleck und trage die Position ein.',
        zh: '把黄色测量标记准确地移到中央亮斑**右边第一个暗处**，记录它的位置。',
        en: 'Move the yellow mark exactly onto the **first dark spot to the right** of the bright central patch and record its position.'
      },
      goal: s => s.records.some(r => r.mode === 'single' && r.lam === 650 && r.b === 0.2 && r.a === 2 && Math.abs(r.x - 6.5) <= 0.3),
      done: {
        de: 'Das erste Minimum liegt bei x = 6,5 mm – der helle Hauptfleck ist also 13 mm breit, 65-mal breiter als der Spalt.',
        zh: '第一个极小在 x = 6.5 mm 处——所以中央亮斑宽 13 mm，是缝宽的 65 倍。',
        en: 'The first minimum is at x = 6.5 mm – so the central patch is 13 mm wide, 65 times wider than the slit.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'lam', 'b', 'a', 'cur', 'record'] },
      text: {
        de: 'Jetzt wird der Spalt halb so breit (b = 0,1 mm). Was passiert mit dem Beugungsbild?',
        zh: '现在把缝宽减半（b = 0.1 mm）。衍射图样会怎样变化？',
        en: 'Now the slit is made half as wide (b = 0.1 mm). What happens to the diffraction pattern?'
      },
      options: [
        { de: 'Es wird doppelt so breit.', zh: '变宽到两倍。', en: 'It becomes twice as wide.' },
        { de: 'Es wird halb so breit.', zh: '变窄到一半。', en: 'It becomes half as wide.' },
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { b: 0.1, cols: ['lam', 'b', 'a', 'x'], locked: ['mode', 'lam', 'b', 'a'] },
      text: {
        de: 'Miss die Lage des ersten Minimums für **b = 0,1 mm** und trage sie ein.',
        zh: '测量 **b = 0.1 mm** 时第一个极小的位置，并记录下来。',
        en: 'Measure the position of the first minimum for **b = 0.1 mm** and record it.'
      },
      goal: s => s.records.some(r => r.mode === 'single' && r.lam === 650 && r.b === 0.1 && r.a === 2 && Math.abs(r.x - 13) <= 0.3),
      done: {
        de: 'x = 13,0 mm: halbe Spaltbreite – doppelt so breites Beugungsbild. **Je enger die Öffnung, desto stärker die Beugung.** Bei breiten Öffnungen (Fenster, Türen) merkt man vom Licht nichts davon, weil λ so klein ist.',
        zh: 'x = 13.0 mm：缝宽减半——衍射图样宽度加倍。**开口越窄，衍射越明显。**对于宽的开口（窗户、门），因为 λ 很小，所以看不出光的衍射。',
        en: 'x = 13.0 mm: half the slit width – a pattern twice as wide. **The narrower the opening, the stronger the diffraction.** With wide openings (windows, doors) you notice nothing of this with light, because λ is so small.'
      }
    },
    {
      type: 'task',
      sim: { b: 0.2, cols: ['lam', 'b', 'a', 'x', 'lamS'], locked: ['mode', 'b', 'a'] },
      text: {
        de: 'Nimm wieder b = 0,2 mm und wechsle zum **grünen** Laser (532 nm). Miss das erste Minimum. Die Tabelle rechnet aus jeder Messung λ = b · x / a zurück.',
        zh: '缝宽恢复为 b = 0.2 mm，换成**绿色**激光（532 nm）。测量第一个极小。表格会根据每次测量算出 λ = b · x / a。',
        en: 'Go back to b = 0.2 mm and switch to the **green** laser (532 nm). Measure the first minimum. The table works out λ = b · x / a from every reading.'
      },
      goal: s => s.records.some(r => r.mode === 'single' && r.lam === 532 && r.b === 0.2 && r.a === 2 && Math.abs(r.x - 5.32) <= 0.3),
      done: {
        de: 'Grün: x = 5,3 mm – kürzere Wellenlänge, schmaleres Beugungsbild. Für das erste Minimum gilt\n\n<span class="formula">b · sin α = λ    (klein: x / a ≈ sin α)</span>\n\nErklärung: Teilt man den Spalt in zwei Hälften, so hat zu jedem Punkt der oberen Hälfte ein Punkt der unteren einen [[gangunterschied]] von λ/2. Die beiden Wellen löschen sich aus – der ganze Spalt liefert in dieser Richtung kein Licht.',
        zh: '绿光：x = 5.3 mm——波长越短，衍射图样越窄。第一个极小满足\n\n<span class="formula">b · sin α = λ    （角度小时：x / a ≈ sin α）</span>\n\n解释：把缝分成两半，上半部分的每一点在下半部分都有一个对应点，二者的[[gangunterschied]]是 λ/2。这两列波相互抵消——整条缝在这个方向上都不发光。',
        en: 'Green: x = 5.3 mm – shorter wavelength, narrower pattern. For the first minimum\n\n<span class="formula">b · sin α = λ    (small angles: x / a ≈ sin α)</span>\n\nExplanation: split the slit into two halves; for every point in the upper half there is a point in the lower half with a [[gangunterschied]] of λ/2. The two waves cancel – the whole slit sends no light in this direction.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[beugung]]: Licht läuft hinter engen Öffnungen und Kanten auch in den Schattenraum – Licht ist eine Welle.</li><li>Nach dem [[huygens_prinzip|huygensschen Prinzip]] ist jeder Punkt im Spalt Ausgangspunkt einer Elementarwelle; diese überlagern sich.</li><li>Minima beim Einzelspalt: b · sin α = k · λ (k = 1, 2, …).</li><li>Engerer Spalt oder größere Wellenlänge → breiteres Beugungsbild.</li><li>Beugung begrenzt die Auflösung jedes Mikroskops und Fernrohrs.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[beugung]]：光通过窄缝或边缘后也会进入阴影区——光是一种波。</li><li>按照[[huygens_prinzip]]，缝中的每一点都是子波的波源，这些子波相互叠加。</li><li>单缝的极小：b · sin α = k · λ（k = 1, 2, …）。</li><li>缝越窄或波长越长 → 衍射图样越宽。</li><li>衍射限制了一切显微镜和望远镜的分辨本领。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[beugung]]: behind narrow openings and edges, light also spreads into the shadow – light is a wave.</li><li>By [[huygens_prinzip]], every point in the slit is the source of a wavelet; these wavelets overlap.</li><li>Minima of a single slit: b · sin α = k · λ (k = 1, 2, …).</li><li>Narrower slit or longer wavelength → wider pattern.</li><li>Diffraction limits the resolution of every microscope and telescope.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie ändert sich das Beugungsbild eines Einzelspalts mit violettem statt rotem Licht?', zh: '用紫光代替红光时，单缝衍射图样会怎样变化？', en: 'How does the single-slit pattern change with violet instead of red light?' },
          options: [{ de: 'Es wird schmaler.', zh: '变窄。', en: 'It gets narrower.' }, { de: 'Es wird breiter.', zh: '变宽。', en: 'It gets wider.' }, { de: 'Es verschwindet.', zh: '消失。', en: 'It disappears.' }],
          answer: 0,
          explain: { de: 'Das erste Minimum liegt bei sin α = λ / b. Violettes Licht hat eine kleinere Wellenlänge als rotes (etwa 400 statt 650 nm), also liegen die Minima näher an der Mitte – das Bild wird schmaler.', zh: '第一级暗纹位于 sin α = λ / b 处。紫光波长比红光短（约 400 nm 而不是 650 nm），所以暗纹更靠近中央——衍射图样变窄。', en: 'The first minimum lies at sin α = λ / b. Violet light has a shorter wavelength than red (about 400 instead of 650 nm), so the minima lie closer to the centre – the pattern becomes narrower.' }
        },
        {
          q: { de: 'Spalt 0,1 mm, Schirm 1 m entfernt, erstes Minimum bei 6,0 mm. Welche Wellenlänge?', zh: '缝宽 0.1 mm，光屏距离 1 m，第一个极小在 6.0 mm 处。波长是多少？', en: 'Slit 0.1 mm, screen 1 m away, first minimum at 6.0 mm. Which wavelength?' },
          options: [{ de: '600 nm', zh: '600 nm', en: '600 nm' }, { de: '60 nm', zh: '60 nm', en: '60 nm' }, { de: '6 µm', zh: '6 µm', en: '6 µm' }],
          answer: 0,
          explain: { de: 'λ = b · x / a = 0,1 mm · 6,0 mm / 1000 mm = 0,0006 mm = 600 nm.', zh: 'λ = b · x / a = 0.1 mm × 6.0 mm / 1000 mm = 0.0006 mm = 600 nm。', en: 'λ = b · x / a = 0.1 mm × 6.0 mm / 1000 mm = 0.0006 mm = 600 nm.' }
        },
        {
          q: { de: 'Warum hört man jemanden um die Ecke, sieht ihn aber nicht?', zh: '为什么能听到拐角处的人说话，却看不见他？', en: 'Why can you hear someone round a corner but not see them?' },
          options: [{ de: 'Schallwellen sind viel länger als Lichtwellen und werden stärker gebeugt.', zh: '声波的波长比光波长得多，衍射更明显。', en: 'Sound waves are much longer than light waves and are diffracted more strongly.' }, { de: 'Schall ist schneller als Licht.', zh: '声音比光快。', en: 'Sound is faster than light.' }, { de: 'Licht ist keine Welle.', zh: '光不是波。', en: 'Light is not a wave.' }],
          answer: 0,
          explain: { de: 'Schall in der Luft hat Wellenlängen von einigen Zentimetern bis Metern – ähnlich groß wie Türen und Hausecken. Er wird dort stark gebeugt. Licht ist mit unter 1 µm viel zu kurzwellig dafür. (Schall ist übrigens viel langsamer als Licht.)', zh: '空气中声波的波长从几厘米到几米——和门、墙角差不多大。所以声波在那里会发生明显的衍射。光的波长不到 1 µm，太短了。（顺便说一句，声音比光慢得多。）', en: 'Sound in air has wavelengths from a few centimetres to metres – similar in size to doors and corners of houses. It is strongly diffracted there. Light, at less than 1 µm, has far too short a wavelength for that. (Sound, by the way, is much slower than light.)' }
        }
      ]
    }
  ]
});
