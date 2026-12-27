/* O-D01 · Licht als Welle: Huygens / 光的波动性：惠更斯原理 / Light as a wave: Huygens */
Lab.lesson({
  id: 'O-D01',
  requires: ['../wellen/sims/ripple.js', { src: '../wellen/sims/ripple3d.js', module: true }],
  sim: () => Sims.ripple3d({ mode: 'slit', modes: ['slit', 'double'], f: 2, w: 12 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'slit', modes: ['slit'], f: 2, w: 12, huy: false, reset: true, records: [], locked: ['mode', 'f', 'w', 'huy', 'record'] },
      text: {
        de: 'Ist Licht ein Strom winziger Teilchen oder eine Welle? Ende des 17. Jahrhunderts vertraten Isaac Newton (Teilchen) und Christiaan Huygens (Welle) dazu gegensätzliche Ansichten. Entscheiden lässt sich das an Dingen, die nur Wellen können: hinter Hindernisse laufen (**Beugung**) und sich gegenseitig auslöschen (**Interferenz**).\n\nWas Wellen tun, sieht man gut an Wasserwellen. In der Wellenwanne laufen gerade Wellen (λ = 5 cm) von links auf eine Wand mit einer Öffnung zu.',
        zh: '光是一束极小的粒子，还是一种波？17 世纪末，牛顿（粒子说）和惠更斯（波动说）对此持相反的观点。只有波才能做到的事可以作出判断：绕到障碍物后面（**衍射**），以及相互抵消（**干涉**）。\n\n水波最能清楚地显示波的行为。在水波槽里，直线形的水波（λ = 5 cm）从左边传向一堵带有开口的墙。',
        en: 'Is light a stream of tiny particles or a wave? In the late 17th century Isaac Newton (particles) and Christiaan Huygens (wave) held opposing views on it. It can be decided by things only waves can do: spread behind obstacles (**diffraction**) and cancel each other out (**interference**).\n\nWater waves show nicely what waves do. In the ripple tank straight waves (λ = 5 cm) run from the left towards a wall with an opening.'
      }
    },
    {
      type: 'task',
      sim: { w: 12, locked: ['mode', 'f', 'huy', 'record'] },
      text: {
        de: 'Vergleiche eine **breite** Öffnung (12 cm) mit einer **schmalen** (3 cm). Beobachte jeweils mindestens 2 Sekunden, wie die Wellen hinter der Wand weiterlaufen.',
        zh: '比较**宽**开口（12 cm）和**窄**开口（3 cm）。每次至少观察 2 秒，看水波在墙后怎样传播。',
        en: 'Compare a **wide** opening (12 cm) with a **narrow** one (3 cm). Each time watch for at least 2 seconds how the waves continue behind the wall.'
      },
      goal: s => s.seen.includes('slit|12|5') && s.seen.includes('slit|3|5'),
      done: {
        de: 'Durch die breite Öffnung läuft ein fast gerades Wellenbündel; nur an den Rändern biegen die Wellen ein wenig in den Schattenraum. Hinter der schmalen Öffnung entstehen **Kreiswellen**, die sich nach allen Seiten ausbreiten – als wäre die Öffnung selbst eine neue Wellenquelle. Das ist [[beugung]].',
        zh: '通过宽开口的是一束几乎平直的波；只有在边缘处，水波稍稍弯进阴影区。在窄开口后面形成了向四面八方传播的**圆形波**——好像开口本身就是一个新的波源。这就是[[beugung]]。',
        en: 'Through the wide opening runs an almost straight bundle of waves; only at the edges do the waves bend a little into the shadow. Behind the narrow opening **circular waves** form and spread in all directions – as if the opening itself were a new source of waves. This is [[beugung]].'
      }
    },
    {
      type: 'explain',
      sim: { w: 12, huy: true, locked: ['mode', 'f', 'record'] },
      text: {
        de: 'Huygens erklärte das 1678 so – das [[huygens_prinzip|huygenssche Prinzip]]:\n\n*Jeder Punkt einer [[wellenfront]] ist Ausgangspunkt einer kreisförmigen [[elementarwelle]]. Die neue Wellenfront ist die gemeinsame Einhüllende aller Elementarwellen.*\n\nIn der Öffnung sind einige solcher Ausgangspunkte eingezeichnet (gelb). Bei einer breiten Öffnung überlagern sich viele Elementarwellen wieder zu einer geraden Front; nur am Rand fehlen die Nachbarn, deshalb biegt die Welle dort um. In einer schmalen Öffnung bleibt nur noch eine einzige Elementarwelle übrig – die Kreiswelle.',
        zh: '惠更斯在 1678 年这样解释——这就是[[huygens_prinzip]]：\n\n*[[wellenfront]]上的每一点都是一个圆形[[elementarwelle]]的波源。所有子波的包络面就是新的波面。*\n\n开口中画出了几个这样的子波源（黄色）。开口很宽时，许多子波重新叠加成一个平直的波面；只有在边缘处缺少相邻的子波，所以波在那里弯过去。开口很窄时，只剩下一个子波——也就是圆形波。',
        en: 'Huygens explained it in 1678 like this – [[huygens_prinzip]]:\n\n*Every point of a [[wellenfront]] is the starting point of a circular [[elementarwelle]]. The new wavefront is the common envelope of all the wavelets.*\n\nSome of these starting points are drawn in the opening (yellow). With a wide opening many wavelets add up again to a straight front; only at the edge the neighbours are missing, so the wave bends round there. In a narrow opening only one single wavelet is left – the circular wave.'
      }
    },
    {
      type: 'predict',
      sim: { w: 3, f: 2, huy: false, locked: ['mode', 'f', 'w', 'huy', 'record'] },
      text: {
        de: 'Die Öffnung bleibt 3 cm breit, aber die Wellenlänge wird halbiert (λ = 2,5 cm). Wie stark breitet sich die Welle hinter der Öffnung jetzt aus?',
        zh: '开口宽度仍是 3 cm，但波长减半（λ = 2.5 cm）。现在水波在开口后面向两侧扩展得怎样？',
        en: 'The opening stays 3 cm wide, but the wavelength is halved (λ = 2.5 cm). How strongly does the wave spread out behind the opening now?'
      },
      options: [
        { de: 'Weniger – die Beugung ist schwächer.', zh: '扩展得少一些——衍射变弱。', en: 'Less – the diffraction is weaker.' },
        { de: 'Mehr – die Beugung ist stärker.', zh: '扩展得多一些——衍射变强。', en: 'More – the diffraction is stronger.' },
        { de: 'Genauso stark', zh: '一样', en: 'Just as strongly' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { w: 3, locked: ['mode', 'w', 'huy', 'record'] },
      text: {
        de: 'Stelle λ = 2,5 cm (4 Hz) ein und beobachte mindestens 2 Sekunden.',
        zh: '调到 λ = 2.5 cm（4 Hz），至少观察 2 秒。',
        en: 'Set λ = 2.5 cm (4 Hz) and watch for at least 2 seconds.'
      },
      goal: s => s.seen.includes('slit|3|2.5'),
      done: {
        de: 'Die Welle läuft jetzt deutlich gebündelter weiter. Entscheidend ist das Verhältnis von Öffnung zu Wellenlänge: **Beugung ist stark, wenn die Öffnung nicht viel größer als die Wellenlänge ist.** Licht hat eine Wellenlänge von nur etwa 0,0005 mm – deshalb sieht man seine Beugung nur an sehr feinen Spalten (nächste Lektion).',
        zh: '现在水波更集中地向前传播。关键在于开口和波长之比：**开口不比波长大很多时，衍射才明显。**光的波长只有大约 0.0005 mm——所以只有在非常细的缝后面才能看到光的衍射（见下一课）。',
        en: 'The wave now continues much more as a bundle. What matters is the ratio of the opening to the wavelength: **diffraction is strong when the opening is not much larger than the wavelength.** Light has a wavelength of only about 0.0005 mm – that is why its diffraction is only seen at very fine slits (next lesson).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'double', modes: ['double'], f: 2, d: 6, px: 5, py: 3, records: [], locked: ['mode', 'f', 'd'] },
      text: {
        de: 'Zwei Tauchkörper schwingen im gleichen Takt (d = 6 cm, λ = 5 cm). Es entstehen Linien, auf denen das Wasser fast ruhig bleibt. Setze den Messfühler (Klick ins Bild oder Boje ziehen) auf einen **ruhigen** Punkt (Ausschlag unter 25 %) und trage ihn ein; dann auf einen **besonders unruhigen** Punkt (über 185 %) und trage ihn auch ein.',
        zh: '两个振子以相同的节拍振动（d = 6 cm，λ = 5 cm）。水面上出现几乎不动的线。把探针（点击图像或拖动浮标）放到一个**平静的**点（振幅低于 25 %），记录；再放到一个**特别剧烈**的点（高于 185 %），也记录下来。',
        en: 'Two dippers oscillate in step (d = 6 cm, λ = 5 cm). Lines appear on which the water stays almost still. Put the probe (click in the picture or drag the buoy) on a **quiet** point (amplitude below 25 %) and record it; then on a **particularly lively** point (above 185 %) and record that too.'
      },
      goal: s => s.records.some(r => r.amp < 0.25 && Math.abs(r.ds / r.lam - Math.round(r.ds / r.lam - 0.5) - 0.5) < 0.15)
        && s.records.some(r => r.amp > 1.85 && Math.abs(r.ds / r.lam - Math.round(r.ds / r.lam)) < 0.15),
      done: {
        de: 'Am ruhigen Punkt ist der [[gangunterschied]] Δs = r₁ − r₂ ein halbzahliges Vielfaches der Wellenlänge (±λ/2, ±3λ/2 …): Dort trifft immer ein Wellenberg der einen Quelle auf ein Wellental der anderen – die Wellen löschen sich aus. Am unruhigen Punkt ist Δs ein ganzzahliges Vielfaches von λ (0, ±λ …): Berg trifft auf Berg, die Wellen verstärken sich. Das ist [[interferenz]].',
        zh: '在平静的点，[[gangunterschied]] Δs = r₁ − r₂ 是半波长的奇数倍（±λ/2、±3λ/2……）：一个波源的波峰总是遇到另一个波源的波谷——两列波相互抵消。在剧烈的点，Δs 是波长的整数倍（0、±λ……）：波峰遇到波峰，两列波相互加强。这就是[[interferenz]]。',
        en: 'At the quiet point the [[gangunterschied]] Δs = r₁ − r₂ is an odd multiple of half a wavelength (±λ/2, ±3λ/2 …): there a crest from one source always meets a trough from the other – the waves cancel. At the lively point Δs is a whole multiple of λ (0, ±λ …): crest meets crest, the waves reinforce each other. This is [[interferenz]].'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'record'] },
      text: {
        de: 'Thomas Young zeigte 1802 genau dieses Muster mit Licht: Hinter zwei engen Spalten entstehen helle und dunkle Streifen. Teilchen könnten sich nicht gegenseitig auslöschen – Licht verhält sich hier wie eine Welle. Mit dem Wellenmodell lassen sich auch Reflexion und Brechung erklären: Nach Huygens ist die Brechung eine Folge davon, dass das Licht im Glas langsamer ist als in Luft.\n\n(Später zeigte sich, dass Licht in manchen Versuchen auch Teilcheneigenschaften hat – mehr dazu beim Photoeffekt.)',
        zh: '1802 年，托马斯·杨正是用光显示了这种图样：在两条窄缝后面出现明暗相间的条纹。粒子不可能相互抵消——在这里，光表现得像波一样。用波动模型还能解释反射和折射：按照惠更斯的观点，折射是因为光在玻璃中比在空气中传播得慢。\n\n（后来人们发现，在某些实验中光也表现出粒子的性质——见光电效应一课。）',
        en: 'In 1802 Thomas Young showed exactly this pattern with light: behind two narrow slits bright and dark fringes appear. Particles could not cancel each other out – here light behaves like a wave. The wave model also explains reflection and refraction: according to Huygens, refraction happens because light is slower in glass than in air.\n\n(Later it turned out that in some experiments light also shows particle properties – more on this with the photoelectric effect.)'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[huygens_prinzip]]: Jeder Punkt einer [[wellenfront]] ist Ausgangspunkt einer [[elementarwelle]]; deren Einhüllende ist die neue Wellenfront.</li><li>[[beugung]]: Wellen laufen hinter Öffnungen und Kanten in den Schattenraum – stark, wenn die Öffnung nicht viel größer als λ ist.</li><li>[[interferenz]]: Auslöschung bei Δs = (k + ½) λ, Verstärkung bei Δs = k λ.</li><li>Licht zeigt Beugung und Interferenz – es hat Welleneigenschaften.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[huygens_prinzip]]：[[wellenfront]]上的每一点都是[[elementarwelle]]的波源；子波的包络面就是新的波面。</li><li>[[beugung]]：波会绕过开口和边缘进入阴影区——开口不比 λ 大很多时，衍射明显。</li><li>[[interferenz]]：Δs = (k + ½) λ 处相互抵消，Δs = k λ 处相互加强。</li><li>光能发生衍射和干涉——它具有波动性。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[huygens_prinzip]]: every point of a [[wellenfront]] is the starting point of an [[elementarwelle]]; their envelope is the new wavefront.</li><li>[[beugung]]: waves spread behind openings and edges into the shadow – strongly when the opening is not much larger than λ.</li><li>[[interferenz]]: cancellation at Δs = (k + ½) λ, reinforcement at Δs = k λ.</li><li>Light shows diffraction and interference – it has wave properties.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Hinter welcher Öffnung werden Wasserwellen mit λ = 4 cm am stärksten gebeugt?', zh: '波长 λ = 4 cm 的水波通过哪个开口后衍射最明显？', en: 'Behind which opening are water waves with λ = 4 cm diffracted most strongly?' },
          options: [{ de: '3 cm breit', zh: '宽 3 cm', en: '3 cm wide' }, { de: '20 cm breit', zh: '宽 20 cm', en: '20 cm wide' }, { de: '50 cm breit', zh: '宽 50 cm', en: '50 cm wide' }],
          answer: 0,
          explain: { de: 'Beugung ist am stärksten, wenn die Öffnung nicht größer ist als die Wellenlänge. Die 3 cm breite Öffnung ist kleiner als λ = 4 cm; dahinter breitet sich die Welle fast als Kreiswelle aus. Hinter 50 cm geht sie fast geradeaus weiter.', zh: '开口不比波长大时，衍射最明显。3 cm 宽的开口比 λ = 4 cm 还小，波在开口后面几乎以圆形波的形式传开。经过 50 cm 宽的开口后，波几乎沿直线继续传播。', en: 'Diffraction is strongest when the opening is not larger than the wavelength. The 3 cm opening is smaller than λ = 4 cm; behind it the wave spreads out almost as a circular wave. Behind 50 cm it carries on almost straight.' }
        },
        {
          q: { de: 'Zwei Quellen schwingen im gleichen Takt, λ = 4 cm. An einem Punkt ist Δs = 6 cm. Was beobachtet man dort?', zh: '两个波源同步振动，λ = 4 cm。某点的 Δs = 6 cm。那里会观察到什么？', en: 'Two sources oscillate in step, λ = 4 cm. At a point Δs = 6 cm. What is observed there?' },
          options: [{ de: 'Auslöschung (fast Ruhe)', zh: '相互抵消（几乎静止）', en: 'Cancellation (almost still)' }, { de: 'Verstärkung', zh: '相互加强', en: 'Reinforcement' }, { de: 'Nur die Welle der näheren Quelle', zh: '只有较近波源的波', en: 'Only the wave of the nearer source' }],
          answer: 0,
          explain: { de: 'Δs = 6 cm = 1,5 λ – ein halbzahliges Vielfaches von λ.', zh: 'Δs = 6 cm = 1.5 λ——是半波长的奇数倍。', en: 'Δs = 6 cm = 1.5 λ – an odd multiple of half a wavelength.' }
        },
        {
          q: { de: 'Warum sieht man die Beugung von Licht im Alltag kaum?', zh: '为什么日常生活中很难看到光的衍射？', en: 'Why do we hardly notice the diffraction of light in everyday life?' },
          options: [{ de: 'Seine Wellenlänge ist winzig im Vergleich zu Fenstern und Türen.', zh: '与门窗相比，光的波长极小。', en: 'Its wavelength is tiny compared with windows and doors.' }, { de: 'Licht ist zu schnell.', zh: '光太快了。', en: 'Light is too fast.' }, { de: 'Licht wird nie gebeugt.', zh: '光从不发生衍射。', en: 'Light is never diffracted.' }],
          answer: 0,
          explain: { de: 'Licht hat eine Wellenlänge von nur 0,4 bis 0,8 µm. Fenster und Türen sind über eine Million Mal breiter – dahinter geht Licht praktisch geradeaus. Beugung sieht man erst an sehr feinen Spalten, Gittern oder Haaren.', zh: '光的波长只有 0.4 到 0.8 µm。窗户和门的宽度是它的一百万倍以上——光经过后几乎沿直线传播。只有在很细的狭缝、光栅或头发处才能看到光的衍射。', en: 'Light has a wavelength of only 0.4 to 0.8 µm. Windows and doors are more than a million times wider – behind them light goes practically straight on. Diffraction only shows up at very fine slits, gratings or hairs.' }
        }
      ]
    }
  ]
});
