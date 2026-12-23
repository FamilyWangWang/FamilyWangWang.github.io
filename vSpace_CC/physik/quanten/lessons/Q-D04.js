/* Q-D04 · Die Unschärferelation / 不确定性原理 / The uncertainty principle */
Lab.lesson({
  id: 'Q-D04',
  requires: ['sims/quantum.js', { src: 'sims/quantum3d.js', module: true }],
  sim: () => Sims.quantum3d({ mode: 'single', modes: ['single'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'single', modes: ['single'], b: 1, x1: 0, records: [], locked: ['b', 'x1', 'record'] },
      text: {
        de: 'Elektronen mit der Wellenlänge λ = 50 pm (Impuls p = h/λ = 1,33 · 10⁻²³ kg·m/s) fliegen **geradeaus auf einen Einzelspalt** zu; ihre Bewegung quer dazu (in x-Richtung) ist zunächst null. Der Spalt hat die Breite b; ein Schirm steht L = 0,5 m dahinter.\n\nDer Spalt **misst den Ort**: Ein Elektron, das hindurchkommt, war in x-Richtung irgendwo innerhalb der Breite b. Die Ortsunschärfe ist also Δx = b.',
        zh: '波长为 λ = 50 pm（动量 p = h/λ = 1.33 × 10⁻²³ kg·m/s）的电子**沿直线射向一条单缝**；它们在垂直方向（x 方向）上的运动起初为零。缝宽为 b；屏幕在缝后 L = 0.5 m 处。\n\n这条缝**测量了位置**：通过缝的电子在 x 方向上位于宽度 b 之内的某处。所以位置的不确定量 Δx = b。',
        en: 'Electrons with the wavelength λ = 50 pm (momentum p = h/λ = 1.33 × 10⁻²³ kg·m/s) fly **straight towards a single slit**; their motion across it (in the x direction) is zero at first. The slit has the width b; a screen stands L = 0.5 m behind it.\n\nThe slit **measures the position**: an electron that gets through was somewhere within the width b in the x direction. So the uncertainty in position is Δx = b.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['b', 'x1', 'record'] },
      text: {
        de: 'Jetzt wird der Spalt enger gemacht – man kennt den Ort der Elektronen also genauer. Was passiert mit dem Fleck auf dem Schirm?',
        zh: '现在把缝变窄——也就是说更精确地知道了电子的位置。屏上的亮斑会怎样？',
        en: 'Now the slit is made narrower – so you know the position of the electrons more precisely. What happens to the patch on the screen?'
      },
      options: [
        { de: 'Er wird breiter.', zh: '变宽。', en: 'It gets wider.' },
        { de: 'Er wird schmaler.', zh: '变窄。', en: 'It gets narrower.' },
        { de: 'Er bleibt gleich breit.', zh: '宽度不变。', en: 'It stays the same width.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['b', 'x1', 'prod'], locked: [] },
      text: {
        de: 'Miss für **mindestens drei** Spaltbreiten die Lage x₁ des ersten Minimums rechts neben dem Hauptmaximum (Messmarke genau auf die dunkle Stelle) und trage sie ein.',
        zh: '对**至少三种**缝宽，测量中央极大右边第一个极小的位置 x₁（把测量标记准确地放到暗处），并记录。',
        en: 'For **at least three** slit widths, measure the position x₁ of the first minimum to the right of the central maximum (mark exactly on the dark place) and record it.'
      },
      goal: s => new Set(s.records.filter(r => r.mode === 'single' && Math.abs(r.x1 - r.x1t) <= Math.max(1, r.x1t * 0.03)).map(r => r.b)).size >= 3,
      done: {
        de: 'b = 2 µm: x₁ = 12,5 µm; 1 µm: 25 µm; 0,5 µm: 50 µm; 0,2 µm: 125 µm. Halber Spalt – doppelt so breiter Fleck.\n\nDie Elektronen, die am Rand des Hauptmaximums ankommen, haben einen Querimpuls p_x ≈ p · x₁ / L bekommen. Als Maß für die Impulsunschärfe nimmt man Δp_x ≈ p · x₁ / L. Die letzte Tabellenzeile zeigt: Das Produkt Δx · Δp_x ist **immer gleich h**.',
        zh: 'b = 2 µm：x₁ = 12.5 µm；1 µm：25 µm；0.5 µm：50 µm；0.2 µm：125 µm。缝宽减半——亮斑宽度加倍。\n\n到达中央极大边缘的电子获得了横向动量 p_x ≈ p · x₁ / L。取 Δp_x ≈ p · x₁ / L 作为动量不确定量的量度。表格最后一行表明：乘积 Δx · Δp_x **总是等于 h**。',
        en: 'b = 2 µm: x₁ = 12.5 µm; 1 µm: 25 µm; 0.5 µm: 50 µm; 0.2 µm: 125 µm. Half the slit – a patch twice as wide.\n\nThe electrons arriving at the edge of the central maximum have received a sideways momentum p_x ≈ p · x₁ / L. As a measure of the momentum uncertainty we take Δp_x ≈ p · x₁ / L. The last row of the table shows: the product Δx · Δp_x is **always equal to h**.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Das ist die [[unschaerferelation]] (Werner Heisenberg, 1927):\n\n<span class="formula">Δx · Δp_x ≥ h / (4π)</span>\n\n(Mit unserem groben Maß für die Unschärfen erhält man ≈ h; die genaue Untergrenze h/(4π) gilt für die Standardabweichungen.) Ort und Impuls eines Teilchens lassen sich **nicht gleichzeitig beliebig genau** festlegen. Das liegt nicht an schlechten Messgeräten, sondern an der Natur: Ein Teilchen hat nicht gleichzeitig einen genauen Ort und einen genauen Impuls.\n\nFür große Körper spielt das keine Rolle, weil h so klein ist. Für Elektronen im Atom aber sehr wohl: Ein Elektron kann nicht in den Kern stürzen, denn auf so engem Raum wäre sein Impuls – und damit seine Bewegungsenergie – riesig.',
        zh: '这就是[[unschaerferelation]]（维尔纳·海森伯，1927 年）：\n\n<span class="formula">Δx · Δp_x ≥ h / (4π)</span>\n\n（用我们对不确定量的粗略量度得到 ≈ h；精确的下限 h/(4π) 是对标准差而言的。）粒子的位置和动量**不能同时被确定到任意精确的程度**。这不是因为测量仪器不好，而是由自然本身决定的：粒子不会同时具有精确的位置和精确的动量。\n\n对于大的物体，这一点无关紧要，因为 h 非常小。但对原子中的电子却非常重要：电子不会掉进原子核里，因为在那么小的空间里，它的动量——从而它的动能——会大得惊人。',
        en: 'This is the [[unschaerferelation]] (Werner Heisenberg, 1927):\n\n<span class="formula">Δx · Δp_x ≥ h / (4π)</span>\n\n(With our rough measure of the uncertainties you get ≈ h; the exact lower limit h/(4π) holds for the standard deviations.) The position and momentum of a particle **cannot both be fixed as precisely as you like**. This is not because of poor measuring instruments but because of nature itself: a particle does not have an exact position and an exact momentum at the same time.\n\nFor large bodies this does not matter, because h is so small. For electrons in the atom it matters a lot: an electron cannot fall into the nucleus, because in such a small space its momentum – and so its kinetic energy – would be enormous.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Man macht den Spalt viermal so breit (dieselben Elektronen, derselbe Schirmabstand). Wie ändert sich die Breite des Hauptmaximums auf dem Schirm?', zh: '把缝宽变为四倍（电子相同，屏的距离相同）。屏上中央极大的宽度怎样变化？', en: 'The slit is made four times as wide (same electrons, same screen distance). How does the width of the central maximum on the screen change?' },
          options: [{ de: 'Sie sinkt auf ein Viertel.', zh: '减小到四分之一。', en: 'It falls to a quarter.' }, { de: 'Sie wird viermal so groß.', zh: '变为四倍。', en: 'It becomes four times as large.' }, { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' }],
          answer: 0,
          explain: { de: 'Δx · Δp_x ≈ h: Vierfache Ortsunschärfe b → ein Viertel der Impulsunschärfe → ein Viertel so breites Hauptmaximum. Im Versuch: b = 0,5 µm ergab x₁ = 50 µm, b = 2 µm nur 12,5 µm.', zh: 'Δx · Δp_x ≈ h：位置不确定度 b 变为四倍 → 动量不确定度变为四分之一 → 中央亮斑宽度也变为四分之一。实验中：b = 0.5 µm 时 x₁ = 50 µm，b = 2 µm 时只有 12.5 µm。', en: 'Δx · Δp_x ≈ h: four times the position uncertainty b → a quarter of the momentum uncertainty → a central maximum a quarter as wide. In the experiment: b = 0.5 µm gave x₁ = 50 µm, b = 2 µm only 12.5 µm.' }
        },
        {
          q: { de: 'Was sagt die Unschärferelation aus?', zh: '不确定性原理说的是什么？', en: 'What does the uncertainty principle say?' },
          options: [{ de: 'Ort und Impuls eines Teilchens können nicht gleichzeitig beliebig genau festgelegt sein.', zh: '粒子的位置和动量不能同时被确定到任意精确的程度。', en: 'The position and momentum of a particle cannot both be fixed as precisely as you like.' }, { de: 'Messgeräte sind immer etwas ungenau.', zh: '测量仪器总是有些不准确。', en: 'Measuring instruments are always a little inaccurate.' }, { de: 'Der Ort eines Teilchens kann nie gemessen werden.', zh: '粒子的位置永远测不出来。', en: 'The position of a particle can never be measured.' }],
          answer: 0,
          explain: { de: 'Je genauer der Ort festliegt, desto unschärfer ist der Impuls, und umgekehrt: Δx · Δp_x ≥ h / (4π). Das liegt nicht an schlechten Messgeräten, sondern an der Natur. Den Ort allein kann man durchaus messen – zum Beispiel mit dem Spalt.', zh: '位置确定得越精确，动量就越不确定，反之亦然：Δx · Δp_x ≥ h / (4π)。这不是测量仪器不好造成的，而是自然本身的性质。单独测量位置是完全可以的——比如用狭缝。', en: 'The more precisely the position is fixed, the less precise the momentum, and vice versa: Δx · Δp_x ≥ h / (4π). This is not due to poor instruments but to nature itself. The position alone can certainly be measured – with the slit, for example.' }
        },
        {
          q: { de: 'Warum merkt man bei einem rollenden Ball nichts von der Unschärferelation?', zh: '为什么在滚动的球上察觉不到不确定性原理？', en: 'Why do you notice nothing of the uncertainty principle with a rolling ball?' },
          options: [{ de: 'Weil h so winzig ist, sind die Unschärfen weit unter jeder Messgenauigkeit.', zh: '因为 h 非常小，不确定量远远小于任何测量精度。', en: 'Because h is so tiny, the uncertainties are far below any measuring accuracy.' }, { de: 'Für große Körper gilt die Physik nicht.', zh: '物理定律对大物体不适用。', en: 'Physics does not apply to large bodies.' }, { de: 'Bälle haben keinen Impuls.', zh: '球没有动量。', en: 'Balls have no momentum.' }],
          answer: 0,
          explain: { de: 'h = 6,63 · 10⁻³⁴ J·s ist winzig. Kennt man den Ort eines 0,4-kg-Balls auf 1 µm genau, ist seine Geschwindigkeit nur um etwa 10⁻²⁸ m/s unscharf – viel weniger, als man je messen könnte. Die Unschärferelation gilt auch für große Körper.', zh: 'h = 6.63 × 10⁻³⁴ J·s 非常小。如果一个 0.4 kg 的球的位置精确到 1 µm，它的速度不确定度只有约 10⁻²⁸ m/s——远远低于任何测量精度。不确定关系对大物体同样成立。', en: 'h = 6.63 × 10⁻³⁴ J·s is tiny. If the position of a 0.4 kg ball is known to within 1 µm, its velocity is uncertain by only about 10⁻²⁸ m/s – far less than could ever be measured. The uncertainty principle holds for large bodies too.' }
        }
      ]
    }
  ]
});
