/* S-D03 · Überlagerung und stehende Wellen / 波的叠加与驻波 / Superposition and standing waves */
Lab.lesson({
  id: 'S-D03',
  requires: ['sims/oscillator.js', { src: 'sims/oscillator3d.js', module: true }],
  sim: () => Sims.oscillator3d({ mode: 'standing', modes: ['standing'], fs: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'standing', modes: ['standing'], kind: 'trans', fs: 1, comps: false, reset: true, records: [], locked: ['mode', 'f', 'comps', 'run', 'record'] },
      text: {
        de: 'Treffen zwei Wellen am selben Ort zusammen, addieren sich ihre Auslenkungen einfach – das ist das **Superpositionsprinzip** ([[superposition]]). Danach laufen beide Wellen ungestört weiter.\n\nEin 3 m langes Gummiseil (Wellengeschwindigkeit c = 6 m/s) ist rechts fest eingespannt. Links bewegt ein Erreger das Ende um 1 cm auf und ab. Die Welle läuft nach rechts, wird am festen Ende reflektiert und läuft zurück – dabei überlagert sie sich mit der hinlaufenden Welle. Angezeigt wird der eingeschwungene Zustand.',
        zh: '两列波在同一地点相遇时，它们的位移简单地相加——这就是**叠加原理**（[[superposition]]）。相遇之后，两列波各自不受影响地继续传播。\n\n一根 3 m 长的橡皮绳（波速 c = 6 m/s），右端固定。左端由激振器带动上下振动，振幅 1 cm。波向右传播，在固定端被反射后向回传播——同时与入射波叠加。图中显示的是稳定后的状态。',
        en: 'When two waves meet at the same place, their displacements simply add up – this is the **superposition principle** ([[superposition]]). Afterwards both waves travel on undisturbed.\n\nA rubber cord 3 m long (wave speed c = 6 m/s) is clamped at the right end. On the left a driver moves the end up and down by 1 cm. The wave runs to the right, is reflected at the fixed end and runs back – overlapping with the outgoing wave. The steady state is shown.'
      }
    },
    {
      type: 'task',
      sim: { fs: 1, comps: true, locked: ['mode', 'f', 'record'] },
      text: {
        de: 'Schalte den Erreger ein (f = 1 Hz). Die hinlaufende Welle (orange) und die reflektierte (grün) werden mitgezeichnet. Beobachte mindestens 3 Sekunden.',
        zh: '开动激振器（f = 1 Hz）。图中同时画出入射波（橙色）和反射波（绿色）。至少观察 3 秒。',
        en: 'Start the driver (f = 1 Hz). The outgoing wave (orange) and the reflected one (green) are drawn too. Watch for at least 3 seconds.'
      },
      goal: s => s.seen.includes('st|1.0|1'),
      done: {
        de: 'Orange und Grün laufen in entgegengesetzte Richtungen, ihre Summe (blau) läuft aber nirgendwohin: Das Seil schwingt an Ort und Stelle auf und ab – eine [[stehende_welle]]. Am festen Ende ist die Auslenkung immer null; die reflektierte Welle kommt dort mit umgekehrtem Vorzeichen zurück (ein Berg wird als Tal reflektiert).',
        zh: '橙色波和绿色波沿相反方向传播，但它们的和（蓝色）却哪里也不去：绳子在原地上下振动——这就是[[stehende_welle]]。固定端的位移始终为零；反射波在那里反向返回（波峰反射回来变成波谷）。',
        en: 'Orange and green run in opposite directions, but their sum (blue) goes nowhere: the cord oscillates up and down in place – a [[stehende_welle]]. At the fixed end the displacement is always zero; the reflected wave comes back there with the opposite sign (a crest is reflected as a trough).'
      }
    },
    {
      type: 'task',
      sim: { comps: false, records: [], cols: ['fs', 'amax', 'ls', 'half'], locked: ['mode', 'comps'] },
      text: {
        de: 'Verändere die Frequenz zwischen 0,5 Hz und 3,5 Hz. Bei manchen Frequenzen schwingt das Seil sehr stark. Trage die drei Frequenzen mit dem größten Ausschlag ein und zum Vergleich eine Frequenz, bei der es kaum schwingt.',
        zh: '在 0.5 Hz 到 3.5 Hz 之间改变频率。在某些频率下，绳子振动得非常剧烈。记录振幅最大的三个频率，再记录一个绳子几乎不振动的频率作比较。',
        en: 'Vary the frequency between 0.5 Hz and 3.5 Hz. At certain frequencies the cord vibrates very strongly. Record the three frequencies with the largest amplitude and, for comparison, one at which it hardly vibrates.'
      },
      goal: s => [1, 2, 3].every(f => s.records.some(r => Math.abs(r.fs - f) < 1e-6 && r.amax > 15)) && s.records.some(r => r.amax < 3),
      done: {
        de: '1 Hz, 2 Hz und 3 Hz: Ausschlag etwa 25 cm – 25-mal so viel wie am Erreger. Dazwischen (z. B. 1,5 Hz) nur etwa 1 cm. Das Seil hat feste [[eigenschwingung]]en; der Erreger regt sie in [[resonanz]] an.',
        zh: '1 Hz、2 Hz 和 3 Hz：振幅约 25 cm——是激振器振幅的 25 倍。在这些频率之间（例如 1.5 Hz）只有约 1 cm。绳子有确定的[[eigenschwingung]]；激振器通过[[resonanz]]把它们激发起来。',
        en: '1 Hz, 2 Hz and 3 Hz: amplitude about 25 cm – 25 times as much as at the driver. In between (e.g. 1.5 Hz) only about 1 cm. The cord has definite [[eigenschwingung]] patterns; the driver excites them by [[resonanz]].'
      }
    },
    {
      type: 'predict',
      sim: { fs: 3, locked: ['mode', 'f', 'comps', 'record'] },
      text: {
        de: 'Bei 3 Hz: Wie viele Stellen zwischen den beiden Enden bleiben (fast) in Ruhe?',
        zh: '在 3 Hz 时，两端之间有几个点（几乎）保持不动？',
        en: 'At 3 Hz: how many points between the two ends stay (almost) at rest?'
      },
      options: [
        { de: '2', zh: '2 个', en: '2' },
        { de: '3', zh: '3 个', en: '3' },
        { de: 'keine', zh: '没有', en: 'none' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { fs: 3, locked: ['mode', 'f', 'comps', 'record'] },
      text: {
        de: 'Bei 3 Hz ruht das Seil bei 1 m und 2 m (und an den Enden): Das sind die [[schwingungsknoten]]. Dazwischen liegt jeweils ein [[schwingungsbauch]] mit dem größten Ausschlag.\n\nDie Wellenlänge ist λ = c / f = 6 m/s / 3 Hz = 2 m; zwei benachbarte Knoten liegen **λ/2 = 1 m** auseinander. Eine stehende Welle passt nur dann auf das an beiden Enden feste Seil, wenn eine ganze Zahl von halben Wellenlängen hineinpasst:\n\n<span class="formula">L = n · λ / 2    ⇒    f_n = n · c / (2L)     (n = 1, 2, 3, …)</span>\n\nHier: f₁ = 6 / 6 Hz = 1 Hz, f₂ = 2 Hz, f₃ = 3 Hz – genau die gemessenen Resonanzen. f₁ heißt Grundton, die anderen sind Obertöne.',
        zh: '在 3 Hz 时，绳子在 1 m 和 2 m 处（以及两端）保持不动：这些点叫做[[schwingungsknoten]]。它们之间是振幅最大的[[schwingungsbauch]]。\n\n波长 λ = c / f = 6 m/s / 3 Hz = 2 m；相邻两个波节相距 **λ/2 = 1 m**。只有当绳长正好等于半波长的整数倍时，两端固定的绳子上才能形成驻波：\n\n<span class="formula">L = n · λ / 2    ⇒    f_n = n · c / (2L)     （n = 1, 2, 3, …）</span>\n\n这里：f₁ = 6 / 6 Hz = 1 Hz，f₂ = 2 Hz，f₃ = 3 Hz——正好是测得的共振频率。f₁ 叫做基音，其余的叫做泛音。',
        en: 'At 3 Hz the cord rests at 1 m and 2 m (and at the ends): these are the [[schwingungsknoten]]. Between two nodes there is always a [[schwingungsbauch]] with the largest amplitude.\n\nThe wavelength is λ = c / f = 6 m/s / 3 Hz = 2 m; two neighbouring nodes are **λ/2 = 1 m** apart. A standing wave only fits on the cord fixed at both ends if a whole number of half wavelengths fits in:\n\n<span class="formula">L = n · λ / 2    ⇒    f_n = n · c / (2L)     (n = 1, 2, 3, …)</span>\n\nHere: f₁ = 6 / 6 Hz = 1 Hz, f₂ = 2 Hz, f₃ = 3 Hz – exactly the measured resonances. f₁ is called the fundamental, the others are overtones.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[superposition]]: Auslenkungen überlagerter Wellen addieren sich.</li><li>Hinlaufende und reflektierte Welle bilden eine [[stehende_welle]] mit festen [[schwingungsknoten]] und dazwischen je einem [[schwingungsbauch]]; Knotenabstand λ/2.</li><li>Seil oder Saite mit zwei festen Enden: L = n · λ/2, f_n = n · c / (2L).</li><li>So entstehen die Töne von Saiteninstrumenten: Eine kürzere Saite (Finger auf dem Griffbrett) hat ein kleineres L und klingt höher; eine stärker gespannte Saite hat ein größeres c und klingt ebenfalls höher.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[superposition]]：相遇的波的位移相加。</li><li>入射波和反射波形成[[stehende_welle]]，有固定的[[schwingungsknoten]]和[[schwingungsbauch]]；相邻波节相距 λ/2。</li><li>两端固定的绳子或琴弦：L = n · λ/2，f_n = n · c / (2L)。</li><li>弦乐器的音就是这样产生的：琴弦变短（手指按在指板上）时 L 变小，音调变高；琴弦拉得更紧时 c 变大，音调也变高。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[superposition]]: the displacements of overlapping waves add up.</li><li>Outgoing and reflected wave form a [[stehende_welle]] with fixed [[schwingungsknoten]] and a [[schwingungsbauch]] between each two of them; nodes are λ/2 apart.</li><li>Cord or string with two fixed ends: L = n · λ/2, f_n = n · c / (2L).</li><li>This is how string instruments make their notes: a shorter string (finger on the fingerboard) has a smaller L and sounds higher; a string under more tension has a larger c and also sounds higher.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine an beiden Enden fest eingespannte Saite hat den Grundton 110 Hz. Welche Frequenzen haben die nächsten beiden Eigenschwingungen?', zh: '一根两端固定的琴弦的基音是 110 Hz。接下来的两个固有振动的频率是多少？', en: 'A string fixed at both ends has a fundamental of 110 Hz. What are the frequencies of the next two natural modes?' },
          options: [{ de: '220 Hz und 330 Hz', zh: '220 Hz 和 330 Hz', en: '220 Hz and 330 Hz' }, { de: '220 Hz und 440 Hz', zh: '220 Hz 和 440 Hz', en: '220 Hz and 440 Hz' }, { de: '55 Hz und 27,5 Hz', zh: '55 Hz 和 27.5 Hz', en: '55 Hz and 27.5 Hz' }],
          answer: 0,
          explain: { de: 'Auf die Saite passen ganzzahlig viele halbe Wellenlängen: L = n · λ/2. Darum sind die Eigenfrequenzen ganzzahlige Vielfache des Grundtons: f_n = n · 110 Hz = 110, 220, 330 Hz …', zh: '弦上只能容纳整数个半波长：L = n · λ/2。所以固有频率是基频的整数倍：f_n = n × 110 Hz = 110、220、330 Hz……', en: 'A whole number of half wavelengths fits on the string: L = n · λ/2. So the natural frequencies are whole-number multiples of the fundamental: f_n = n × 110 Hz = 110, 220, 330 Hz …' }
        },
        {
          q: { de: 'In einer stehenden Welle mit λ = 1,2 m: Wie weit liegen zwei benachbarte Knoten auseinander?', zh: '在 λ = 1.2 m 的驻波中，相邻两个波节相距多远？', en: 'In a standing wave with λ = 1.2 m, how far apart are two neighbouring nodes?' },
          options: [{ de: '0,6 m', zh: '0.6 m', en: '0.6 m' }, { de: '1,2 m', zh: '1.2 m', en: '1.2 m' }, { de: '0,3 m', zh: '0.3 m', en: '0.3 m' }],
          answer: 0,
          explain: { de: 'Benachbarte Knoten liegen eine halbe Wellenlänge auseinander: λ/2 = 0,6 m. Zwischen Knoten und benachbartem Bauch ist es λ/4 = 0,3 m.', zh: '相邻两个波节相距半个波长：λ/2 = 0.6 m。波节到相邻波腹的距离是 λ/4 = 0.3 m。', en: 'Neighbouring nodes are half a wavelength apart: λ/2 = 0.6 m. From a node to the neighbouring antinode it is λ/4 = 0.3 m.' }
        },
        {
          q: { de: 'Was passiert mit dem Grundton einer Gitarrensaite, wenn man sie mit dem Finger auf die Hälfte verkürzt? (Die Spannung der Saite bleibt gleich.)', zh: '用手指把吉他弦按到原长的一半，它的基音会怎样？（弦的张力不变。）', en: 'What happens to the fundamental of a guitar string if you shorten it to half with your finger? (The tension of the string stays the same.)' },
          options: [{ de: 'Die Frequenz verdoppelt sich (eine Oktave höher).', zh: '频率加倍（高一个八度）。', en: 'The frequency doubles (one octave higher).' }, { de: 'Die Frequenz halbiert sich.', zh: '频率减半。', en: 'The frequency halves.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Beim Grundton ist die Saitenlänge λ/2. Halbe Länge → halbe Wellenlänge. Die Wellengeschwindigkeit bleibt gleich (gleiche Spannung), also verdoppelt sich f = c / λ: eine Oktave höher.', zh: '基音时弦长等于 λ/2。长度减半 → 波长减半。波速不变（张力相同），所以 f = c / λ 加倍：高八度。', en: 'For the fundamental the string length is λ/2. Half the length → half the wavelength. The wave speed stays the same (same tension), so f = c / λ doubles: one octave higher.' }
        }
      ]
    }
  ]
});
