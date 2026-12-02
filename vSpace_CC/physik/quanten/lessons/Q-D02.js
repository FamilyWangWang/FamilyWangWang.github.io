/* Q-D02 · Elektronenbeugung / 电子衍射 / Electron diffraction */
Lab.lesson({
  id: 'Q-D02',
  requires: ['sims/quantum.js', { src: 'sims/quantum3d.js', module: true }],
  sim: () => Sims.quantum3d({ mode: 'tube', modes: ['tube'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'tube', modes: ['tube'], U: 4, D: 20, records: [], locked: ['U', 'D', 'record'] },
      text: {
        de: 'Licht ist eine Welle und besteht trotzdem aus Teilchen (Photonen). Louis de Broglie fragte 1924 umgekehrt: Sind vielleicht auch Teilchen wie Elektronen Wellen? Er schlug vor, dass zu jedem Teilchen mit dem [[impuls]] p eine Wellenlänge gehört:\n\n<span class="formula">λ = h / p</span>\n\nDas ist die [[de_broglie]].\n\nIn der Elektronenbeugungsröhre werden Elektronen mit der Spannung U beschleunigt und durchqueren eine hauchdünne Graphitfolie. Graphit besteht aus vielen kleinen Kristallen mit regelmäßig angeordneten Atomreihen (Abstände der Reihen d₁ = 213 pm und d₂ = 123 pm). Der Leuchtschirm ist L = 13,5 cm von der Folie entfernt.',
        zh: '光是一种波，却又由粒子（光子）组成。1924 年，路易·德布罗意反过来问：像电子这样的粒子会不会也是波呢？他提出，每个[[impuls]]为 p 的粒子都对应一个波长：\n\n<span class="formula">λ = h / p</span>\n\n这就是[[de_broglie]]。\n\n在电子衍射管中，电子被电压 U 加速，然后穿过一片极薄的石墨膜。石墨由许多小晶体组成，原子排成整齐的行列（行间距 d₁ = 213 pm 和 d₂ = 123 pm）。荧光屏到石墨膜的距离 L = 13.5 cm。',
        en: 'Light is a wave and yet consists of particles (photons). In 1924 Louis de Broglie asked the reverse question: could particles such as electrons also be waves? He proposed that every particle with the [[impuls]] p has a wavelength:\n\n<span class="formula">λ = h / p</span>\n\nThis is the [[de_broglie]].\n\nIn the electron diffraction tube, electrons are accelerated by the voltage U and pass through a very thin graphite foil. Graphite consists of many small crystals with regularly arranged rows of atoms (row spacings d₁ = 213 pm and d₂ = 123 pm). The fluorescent screen is L = 13.5 cm from the foil.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['U', 'D', 'record'] },
      text: {
        de: 'Auf dem Schirm sieht man nicht nur einen Fleck in der Mitte, sondern zwei helle **Ringe**. Wie lassen sich diese Ringe erklären?',
        zh: '屏上看到的不只是中间的一个亮斑，还有两个明亮的**圆环**。怎样解释这些圆环？',
        en: 'On the screen you see not just a spot in the middle but two bright **rings**. How can these rings be explained?'
      },
      options: [
        { de: 'Die Elektronen werden als Wellen an den Kristallgittern gebeugt; die Wellen verstärken sich unter bestimmten Winkeln.', zh: '电子作为波在晶格上发生衍射；在某些角度上波相互加强。', en: 'The electrons are diffracted as waves by the crystal lattices; the waves reinforce each other at certain angles.' },
        { de: 'Die Elektronen prallen an der Glaswand ab.', zh: '电子在玻璃壁上被反弹。', en: 'The electrons bounce off the glass wall.' },
        { de: 'Das Magnetfeld der Erde lenkt die Elektronen auf Kreise.', zh: '地磁场使电子沿圆周运动。', en: 'The Earth’s magnetic field bends the electrons into circles.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['U', 'D', 'lamD', 'lamB'], locked: [] },
      text: {
        de: 'Lege den gelben Messkreis genau auf den **inneren Ring** und trage den Durchmesser ein – bei **U = 3 kV** und bei **U = 6 kV**.',
        zh: '把黄色测量圆准确地放到**内环**上并记录直径——分别在 **U = 3 kV** 和 **U = 6 kV** 时测量。',
        en: 'Lay the yellow measuring circle exactly on the **inner ring** and record the diameter – at **U = 3 kV** and at **U = 6 kV**.'
      },
      goal: s => [3, 6].every(u => s.records.some(r => r.mode === 'tube' && Math.abs(r.U - u) < 0.01 && Math.abs(r.D - r.D1) <= 0.4)),
      done: {
        de: '3 kV: D ≈ 28,5 mm; 6 kV: D ≈ 20,1 mm. Höhere Spannung → schnellere Elektronen → **kleinere** Ringe, also kleinere Wellenlänge. Doppelte Spannung, Durchmesser mal 1/√2.\n\nDie Tabelle rechnet aus jedem Ring mit der Bragg-Bedingung 2 d sin θ = λ die Wellenlänge aus – und daneben den Wert nach de Broglie:\n\n<span class="formula">λ = h / p = h / √(2 m e U)</span>\n\nBeide stimmen überein. Elektronen verhalten sich wie Wellen; ihre Wellenlänge ist hier etwa 20 pm – 25 000-mal kleiner als die von grünem Licht.',
        zh: '3 kV：D ≈ 28.5 mm；6 kV：D ≈ 20.1 mm。电压越高 → 电子越快 → 圆环越**小**，也就是波长越短。电压加倍，直径变为原来的 1/√2。\n\n表格根据每个圆环用布拉格条件 2 d sin θ = λ 算出波长——旁边是德布罗意公式给出的值：\n\n<span class="formula">λ = h / p = h / √(2 m e U)</span>\n\n两者一致。电子表现得像波；这里它们的波长约为 20 pm——比绿光的波长小 25 000 倍。',
        en: '3 kV: D ≈ 28.5 mm; 6 kV: D ≈ 20.1 mm. Higher voltage → faster electrons → **smaller** rings, i.e. a shorter wavelength. Twice the voltage, the diameter times 1/√2.\n\nFrom each ring the table works out the wavelength with the Bragg condition 2 d sin θ = λ – and next to it the value from de Broglie:\n\n<span class="formula">λ = h / p = h / √(2 m e U)</span>\n\nThe two agree. Electrons behave like waves; their wavelength here is about 20 pm – 25 000 times smaller than that of green light.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['U', 'D', 'record'] },
      text: {
        de: 'Man könnte die Elektronen auch durch Protonen mit derselben Geschwindigkeit ersetzen. Wie ist die De-Broglie-Wellenlänge der Protonen im Vergleich?',
        zh: '也可以用速度相同的质子来代替电子。质子的德布罗意波长与电子相比怎样？',
        en: 'You could replace the electrons by protons with the same speed. How does the de Broglie wavelength of the protons compare?'
      },
      options: [
        { de: 'viel kleiner (etwa 1/1836)', zh: '小得多（约 1/1836）', en: 'much smaller (about 1/1836)' },
        { de: 'gleich groß', zh: '一样大', en: 'the same' },
        { de: 'viel größer (etwa 1836-mal)', zh: '大得多（约 1836 倍）', en: 'much larger (about 1836 times)' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'λ = h / (m · v): Bei gleicher Geschwindigkeit hat das 1836-mal schwerere Proton einen 1836-mal größeren Impuls, also eine 1836-mal kleinere Wellenlänge. Für Alltagsgegenstände ist λ so winzig, dass man von ihrem Wellencharakter nie etwas bemerkt: Ein Fußball (0,4 kg, 10 m/s) hat λ ≈ 1,7 · 10⁻³⁴ m.\n\n**Zusammenfassung**\n\n<ul><li>Auch Teilchen haben Welleneigenschaften: [[materiewelle]] mit λ = h / p.</li><li>Elektronenbeugung (Davisson, Germer, Thomson 1927) bestätigte de Broglie.</li><li>Größerer Impuls → kleinere Wellenlänge → kleinere Beugungsringe.</li><li>Anwendung: Elektronenmikroskope erreichen wegen der kleinen Wellenlänge viel höhere Auflösung als Lichtmikroskope.</li></ul>',
        zh: 'λ = h / (m · v)：速度相同时，质子比电子重 1836 倍，动量也大 1836 倍，所以波长小 1836 倍。对于日常生活中的物体，λ 小得根本察觉不到它们的波动性：一个足球（0.4 kg，10 m/s）的 λ ≈ 1.7 × 10⁻³⁴ m。\n\n**小结**\n\n<ul><li>粒子也具有波动性：[[materiewelle]]，λ = h / p。</li><li>电子衍射实验（戴维森、革末、汤姆孙，1927 年）证实了德布罗意的假设。</li><li>动量越大 → 波长越短 → 衍射环越小。</li><li>应用：由于波长很短，电子显微镜的分辨率比光学显微镜高得多。</li></ul>',
        en: 'λ = h / (m · v): at the same speed the 1836 times heavier proton has a 1836 times larger momentum, so a 1836 times smaller wavelength. For everyday objects λ is so tiny that you never notice anything of their wave nature: a football (0.4 kg, 10 m/s) has λ ≈ 1.7 × 10⁻³⁴ m.\n\n**Summary**\n\n<ul><li>Particles also have wave properties: a [[materiewelle]] with λ = h / p.</li><li>Electron diffraction (Davisson, Germer, Thomson 1927) confirmed de Broglie.</li><li>Larger momentum → shorter wavelength → smaller diffraction rings.</li><li>Use: because of the short wavelength, electron microscopes reach much higher resolution than light microscopes.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Die Beschleunigungsspannung in der Elektronenbeugungsröhre wird vervierfacht. Wie ändert sich (bei kleinen Winkeln) der Ringdurchmesser?', zh: '电子衍射管的加速电压变为四倍。（在小角度近似下）圆环直径怎样变化？', en: 'The accelerating voltage of the electron diffraction tube is quadrupled. How does the ring diameter change (for small angles)?' },
          options: [{ de: 'Er halbiert sich.', zh: '减半。', en: 'It halves.' }, { de: 'Er sinkt auf ein Viertel.', zh: '减小到四分之一。', en: 'It falls to a quarter.' }, { de: 'Er verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }],
          answer: 0,
          explain: { de: 'p ∝ √U, also λ ∝ 1/√U: vierfache Spannung, halbe Wellenlänge, halber Ringdurchmesser.', zh: 'p ∝ √U，所以 λ ∝ 1/√U：电压变为四倍，波长减半，圆环直径也减半。', en: 'p ∝ √U, so λ ∝ 1/√U: four times the voltage, half the wavelength, half the ring diameter.' }
        },
        {
          q: { de: 'Warum zeigt ein fliegender Fußball keine Beugung an einem Tor?', zh: '为什么飞行的足球在球门处不会表现出衍射？', en: 'Why does a flying football show no diffraction at a goal?' },
          options: [{ de: 'Seine De-Broglie-Wellenlänge ist unvorstellbar viel kleiner als das Tor.', zh: '它的德布罗意波长比球门小得难以想象。', en: 'Its de Broglie wavelength is unimaginably smaller than the goal.' }, { de: 'Ein Fußball hat gar keine Wellenlänge.', zh: '足球根本没有波长。', en: 'A football has no wavelength at all.' }, { de: 'Der Fußball ist zu langsam.', zh: '足球太慢了。', en: 'The football is too slow.' }],
          answer: 0,
          explain: { de: 'λ = h / p = 6,63 · 10⁻³⁴ J·s : (0,4 kg · 10 m/s) ≈ 1,7 · 10⁻³⁴ m. Beugung bemerkt man nur, wenn die Öffnung nicht viel größer ist als die Wellenlänge – das Tor ist mehr als 10³⁴-mal größer.', zh: 'λ = h / p = 6.63 × 10⁻³⁴ J·s ÷ (0.4 kg × 10 m/s) ≈ 1.7 × 10⁻³⁴ m。只有当开口不比波长大很多时才能察觉到衍射——球门比它大 10³⁴ 倍以上。', en: 'λ = h / p = 6.63 × 10⁻³⁴ J·s ÷ (0.4 kg × 10 m/s) ≈ 1.7 × 10⁻³⁴ m. Diffraction is only noticeable if the opening is not much larger than the wavelength – the goal is more than 10³⁴ times larger.' }
        },
        {
          q: { de: 'Welche Formel beschreibt die De-Broglie-Wellenlänge?', zh: '哪个公式描述德布罗意波长？', en: 'Which formula gives the de Broglie wavelength?' },
          options: [{ de: 'λ = h / p', zh: 'λ = h / p', en: 'λ = h / p' }, { de: 'λ = h · p', zh: 'λ = h · p', en: 'λ = h · p' }, { de: 'λ = p / h', zh: 'λ = p / h', en: 'λ = p / h' }],
          answer: 0,
          explain: { de: 'De Broglie: λ = h / p. Größerer Impuls bedeutet kleinere Wellenlänge – das passt nur, wenn p im Nenner steht. Auch die Einheit stimmt: J·s : (kg·m/s) = m.', zh: '德布罗意：λ = h / p。动量越大，波长越小——只有 p 在分母上才符合。单位也对：J·s ÷ (kg·m/s) = m。', en: 'De Broglie: λ = h / p. A larger momentum means a smaller wavelength – that only works if p is in the denominator. The unit fits too: J·s ÷ (kg·m/s) = m.' }
        }
      ]
    }
  ]
});
