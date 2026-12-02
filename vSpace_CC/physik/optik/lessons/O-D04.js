/* O-D04 · Das optische Gitter / 光栅 / The diffraction grating */
Lab.lesson({
  id: 'O-D04',
  requires: ['sims/diffract.js', { src: 'sims/diffract3d.js', module: true }],
  sim: () => Sims.diffract3d({ mode: 'grating', modes: ['grating'], a: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'grating', modes: ['grating'], lam: 650, lams: [650, 532, 405, 'white'], lines: 300, a: 1, cur: 0, records: [], locked: ['mode', 'lam', 'lines', 'a', 'cur', 'record'] },
      text: {
        de: 'Ein optisches Gitter hat sehr viele gleich weit entfernte Spalte – hier 300 Striche pro Millimeter, die [[gitterkonstante]] ist also g = 1/300 mm = 3,33 µm. Die Maxima liegen wie beim Doppelspalt bei g · sin α = k · λ. Weil aber Hunderte Spalte zusammenwirken, sind sie **sehr scharf und hell**, und dazwischen ist es fast überall dunkel.\n\nDer Schirm steht a = 1 m hinter dem Gitter.',
        zh: '光栅上有大量间距相等的缝——这里每毫米 300 条刻线，所以[[gitterkonstante]] g = 1/300 mm = 3.33 µm。和双缝一样，极大位于 g · sin α = k · λ 处。但由于有成百上千条缝共同作用，极大**非常窄而且很亮**，极大之间几乎处处都是暗的。\n\n光屏在光栅后面 a = 1 m 处。',
        en: 'A diffraction grating has a great many equally spaced slits – here 300 lines per millimetre, so the [[gitterkonstante]] is g = 1/300 mm = 3.33 µm. As with the double slit, the maxima lie at g · sin α = k · λ. But because hundreds of slits work together, they are **very sharp and bright**, and in between it is dark almost everywhere.\n\nThe screen is a = 1 m behind the grating.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['lam', 'lines', 'x', 'lamG'], locked: ['mode', 'lam', 'lines', 'a'] },
      text: {
        de: 'Schiebe die Messmarke auf den hellen Fleck **1. Ordnung** rechts (den ersten neben der Mitte) und trage die Position ein.',
        zh: '把测量标记移到右边**第 1 级**亮点（中央旁边的第一个）上，记录它的位置。',
        en: 'Move the mark onto the bright spot of the **1st order** on the right (the first one next to the middle) and record its position.'
      },
      goal: s => s.records.some(r => r.mode === 'grating' && r.lam === 650 && r.lines === 300 && r.a === 1 && Math.abs(r.x - 198.8) <= 3),
      done: {
        de: 'x₁ ≈ 199 mm. Der Winkel ist hier groß, deshalb rechnet man genau: tan α = x/a → α = 11,3°, und λ = g · sin α = 3,33 µm · 0,195 = 650 nm. ✓',
        zh: 'x₁ ≈ 199 mm。这里的角度较大，所以要精确计算：tan α = x/a → α = 11.3°，λ = g · sin α = 3.33 µm × 0.195 = 650 nm。✓',
        en: 'x₁ ≈ 199 mm. The angle is large here, so we calculate exactly: tan α = x/a → α = 11.3°, and λ = g · sin α = 3.33 µm × 0.195 = 650 nm. ✓'
      }
    },
    {
      type: 'task',
      sim: { cols: ['lam', 'lines', 'x', 'lamG'], locked: ['mode', 'lines', 'a'] },
      text: {
        de: 'Miss ebenso die 1. Ordnung für den **grünen** und den **violetten** Laser.',
        zh: '用同样的方法测量**绿色**和**紫色**激光的第 1 级。',
        en: 'In the same way, measure the 1st order for the **green** and the **violet** laser.'
      },
      goal: s => [[532, 161.7], [405, 122.4]].every(([l, x]) => s.records.some(r => r.mode === 'grating' && r.lam === l && r.lines === 300 && r.a === 1 && Math.abs(r.x - x) <= 3)),
      done: {
        de: 'Grün: x₁ ≈ 162 mm → λ ≈ 533 nm; violett: x₁ ≈ 122 mm → λ ≈ 405 nm. Kürzere Wellenlängen werden weniger stark abgelenkt. Mit einem Gitter kann man Wellenlängen auf wenige Nanometer genau messen – das ist das Prinzip des **Gitterspektrometers**.',
        zh: '绿光：x₁ ≈ 162 mm → λ ≈ 533 nm；紫光：x₁ ≈ 122 mm → λ ≈ 405 nm。波长越短，偏折越小。用光栅可以把波长测得精确到几纳米——这就是**光栅光谱仪**的原理。',
        en: 'Green: x₁ ≈ 162 mm → λ ≈ 533 nm; violet: x₁ ≈ 122 mm → λ ≈ 405 nm. Shorter wavelengths are deflected less. A grating can measure wavelengths to within a few nanometres – the principle of the **grating spectrometer**.'
      }
    },
    {
      type: 'task',
      sim: { lam: 650, cols: ['lam', 'lines', 'x', 'lamG'], locked: ['mode', 'lam', 'a'] },
      text: {
        de: 'Rotes Licht: Vergleiche Gitter mit **100 und 600 Strichen pro mm** und trage jeweils die Lage der 1. Ordnung ein.',
        zh: '红光：比较每毫米 **100 条和 600 条**刻线的光栅，分别记录第 1 级的位置。',
        en: 'Red light: compare gratings with **100 and 600 lines per mm** and record the position of the 1st order each time.'
      },
      goal: s => [[100, 65.1], [600, 423.5]].every(([n, x]) => s.records.some(r => r.mode === 'grating' && r.lam === 650 && r.lines === n && r.a === 1 && Math.abs(r.x - x) <= 3)),
      done: {
        de: '100/mm: 65 mm, 600/mm: 424 mm. Je feiner das Gitter (je kleiner g), desto weiter auseinander liegen die Maxima. Beim 600er-Gitter liegt die 2. Ordnung schon bei α ≈ 51° (sin α = 2 · 650 nm / 1,67 µm = 0,78), also etwa 1,25 m neben der Mitte – weit außerhalb des Schirms. Eine 3. Ordnung gibt es gar nicht: sin α = 3 · 650 nm / 1,67 µm wäre größer als 1.',
        zh: '每毫米 100 条：65 mm，每毫米 600 条：424 mm。光栅越密（g 越小），极大之间相距越远。用每毫米 600 条的光栅时，第 2 级已经在 α ≈ 51° 处（sin α = 2 × 650 nm / 1.67 µm = 0.78），离中央约 1.25 m，远在光屏之外。第 3 级则根本不存在：sin α = 3 × 650 nm / 1.67 µm 会大于 1。',
        en: '100/mm: 65 mm, 600/mm: 424 mm. The finer the grating (the smaller g), the farther apart the maxima. With the 600 grating the 2nd order is already at α ≈ 51° (sin α = 2 × 650 nm / 1.67 µm = 0.78), about 1.25 m from the middle – far off the screen. A 3rd order does not exist at all: sin α = 3 × 650 nm / 1.67 µm would be greater than 1.'
      }
    },
    {
      type: 'task',
      sim: { lines: 300, locked: ['mode', 'lines', 'a', 'record'] },
      text: {
        de: 'Ersetze den Laser durch eine Lampe mit **weißem Licht**. Was siehst du?',
        zh: '把激光换成发**白光**的灯。你看到了什么？',
        en: 'Replace the laser with a lamp giving **white light**. What do you see?'
      },
      goal: s => s.lam === 'white',
      done: {
        de: 'In der Mitte bleibt es weiß (für k = 0 werden alle Farben gleich wenig abgelenkt). Daneben entstehen auf jeder Seite **Spektren**: innen violett, außen rot – umgekehrt wie beim Prisma, wo Rot am wenigsten abgelenkt wird. Die Regenbogenfarben auf einer CD entstehen genauso: Ihre Rillen wirken wie ein Gitter.',
        zh: '中央仍然是白色（k = 0 时各种颜色都不偏折）。两边各出现一组**光谱**：内侧是紫色，外侧是红色——这与棱镜正好相反，棱镜对红光偏折最小。CD 光盘上的彩虹色也是这样形成的：它上面的细槽就像光栅一样。',
        en: 'The middle stays white (for k = 0 all colours are deflected equally little). On each side **spectra** appear: violet inside, red outside – the reverse of a prism, where red is deflected least. The rainbow colours on a CD arise the same way: its grooves act like a grating.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Optisches Gitter: viele Spalte im Abstand g ([[gitterkonstante]]).</li><li>Maxima: g · sin α_k = k · λ, sehr scharf und hell.</li><li>Bei großen Winkeln genau rechnen: tan α = x / a.</li><li>Kleineres g → größere Ablenkung; größere Wellenlänge → größere Ablenkung.</li><li>Weißes Licht wird in Spektren zerlegt (innen violett, außen rot) – Anwendung im Spektrometer.</li></ul>',
        zh: '**小结**\n\n<ul><li>光栅：许多间距为 g 的缝（[[gitterkonstante]]）。</li><li>极大：g · sin α_k = k · λ，非常窄而且很亮。</li><li>角度大时要精确计算：tan α = x / a。</li><li>g 越小 → 偏折越大；波长越长 → 偏折越大。</li><li>白光被分解成光谱（内侧紫色，外侧红色）——应用于光谱仪。</li></ul>',
        en: '**Summary**\n\n<ul><li>Diffraction grating: many slits a distance g apart ([[gitterkonstante]]).</li><li>Maxima: g · sin α_k = k · λ, very sharp and bright.</li><li>For large angles calculate exactly: tan α = x / a.</li><li>Smaller g → larger deflection; longer wavelength → larger deflection.</li><li>White light is split into spectra (violet inside, red outside) – used in spectrometers.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Gitter hat 500 Striche pro mm. Unter welchem Winkel erscheint die 1. Ordnung von 600-nm-Licht?', zh: '光栅每毫米有 500 条刻线。600 nm 光的第 1 级出现在什么角度？', en: 'A grating has 500 lines per mm. At what angle does the 1st order of 600 nm light appear?' },
          options: [{ de: 'etwa 17°', zh: '约 17°', en: 'about 17°' }, { de: 'etwa 30°', zh: '约 30°', en: 'about 30°' }, { de: 'etwa 3°', zh: '约 3°', en: 'about 3°' }],
          answer: 0,
          explain: { de: 'g = 2 µm; sin α = 0,6 µm / 2 µm = 0,3 → α ≈ 17,5°.', zh: 'g = 2 µm；sin α = 0.6 µm / 2 µm = 0.3 → α ≈ 17.5°。', en: 'g = 2 µm; sin α = 0.6 µm / 2 µm = 0.3 → α ≈ 17.5°.' }
        },
        {
          q: { de: 'Welche Farbe wird von einem Gitter am stärksten abgelenkt?', zh: '光栅对哪种颜色的光偏折最大？', en: 'Which colour is deflected most by a grating?' },
          options: [{ de: 'Rot', zh: '红色', en: 'Red' }, { de: 'Violett', zh: '紫色', en: 'Violet' }, { de: 'Alle gleich', zh: '都一样', en: 'All the same' }],
          answer: 0,
          explain: { de: 'Beim Gitter gilt sin α = k · λ / g: Je größer die Wellenlänge, desto größer der Winkel. Rot (langwellig) wird am stärksten abgelenkt – umgekehrt wie beim Prisma.', zh: '对光栅有 sin α = k · λ / g：波长越长，角度越大。红光（波长长）偏折最大——和棱镜正好相反。', en: 'For a grating sin α = k · λ / g: the longer the wavelength, the larger the angle. Red (long wavelength) is deflected most – the opposite of a prism.' }
        },
        {
          q: { de: 'Warum sind die Maxima eines Gitters viel schärfer als beim Doppelspalt?', zh: '为什么光栅的极大比双缝的窄得多？', en: 'Why are the maxima of a grating much sharper than with a double slit?' },
          options: [{ de: 'Viele Spalte verstärken sich nur in genau den Richtungen g · sin α = k · λ.', zh: '许多条缝只有在 g · sin α = k · λ 这几个方向上才相互加强。', en: 'Many slits reinforce each other only in exactly the directions g · sin α = k · λ.' }, { de: 'Das Gitter ist aus Glas.', zh: '因为光栅是玻璃做的。', en: 'The grating is made of glass.' }, { de: 'Das Licht ist heller.', zh: '因为光更亮。', en: 'The light is brighter.' }],
          answer: 0,
          explain: { de: 'Beim Doppelspalt verstärken sich zwei Wellen auch noch etwas neben der genauen Richtung. Beim Gitter überlagern sich Hunderte von Wellen: Schon eine kleine Abweichung von g · sin α = k · λ bringt so viele Wellen gegeneinander, dass sie sich auslöschen. Übrig bleiben scharfe, helle Linien.', zh: '双缝时，两列波在偏离准确方向一点的地方仍然有些加强。光栅时，几百列波相互叠加：只要稍微偏离 g · sin α = k · λ，就有很多波彼此抵消。剩下的是又细又亮的谱线。', en: 'With a double slit two waves still reinforce each other somewhat beside the exact direction. With a grating hundreds of waves overlap: even a small deviation from g · sin α = k · λ puts so many waves out of step that they cancel. What remains are sharp, bright lines.' }
        }
      ]
    }
  ]
});
