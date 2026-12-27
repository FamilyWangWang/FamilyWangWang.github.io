/* O-D03 · Interferenz am Doppelspalt / 双缝干涉 / Double-slit interference */
Lab.lesson({
  id: 'O-D03',
  requires: ['sims/diffract.js', { src: 'sims/diffract3d.js', module: true }],
  sim: () => Sims.diffract3d({ mode: 'double', modes: ['double'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'double', modes: ['double'], lam: 650, lams: [650, 532, 405], g: 0.5, a: 2, cur: 0, records: [], locked: ['mode', 'lam', 'g', 'a', 'cur', 'record'] },
      text: {
        de: 'Thomas Young ließ 1802 Licht durch **zwei** eng benachbarte Spalte fallen. Auf dem Schirm erschienen viele gleichmäßige helle und dunkle Streifen – an manchen Stellen ergibt **Licht + Licht = Dunkelheit**. Das ist nur mit Wellen zu erklären: [[interferenz]].\n\nUnser Doppelspalt hat den Spaltabstand g = 0,5 mm, der Schirm steht in a = 2 m Entfernung. Der helle Streifen in der Mitte heißt Maximum 0. Die beiden Spalte werden vom selben Laser beleuchtet und senden deshalb [[kohaerent]]e Wellen aus.',
        zh: '1802 年，托马斯·杨让光通过**两条**靠得很近的缝。光屏上出现了许多均匀的明暗条纹——在某些地方，**光 + 光 = 暗**。这只能用波来解释：[[interferenz]]。\n\n我们的双缝间距 g = 0.5 mm，光屏在 a = 2 m 远处。中间的亮纹叫做第 0 级极大。两条缝被同一束激光照亮，因此发出的是[[kohaerent]]波。',
        en: 'In 1802 Thomas Young let light pass through **two** closely spaced slits. Many even bright and dark fringes appeared on the screen – at some places **light + light = darkness**. Only waves can explain this: [[interferenz]].\n\nOur double slit has a slit distance g = 0.5 mm, and the screen is a = 2 m away. The bright fringe in the middle is maximum 0. Both slits are lit by the same laser and therefore send out [[kohaerent]] waves.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['lam', 'g', 'a', 'x', 'lamD3'], locked: ['mode', 'lam', 'g', 'a'] },
      text: {
        de: 'Zähle von der Mitte aus nach rechts: Schiebe die Messmarke auf die Mitte des **3. hellen Streifens** (die Mitte selbst ist 0) und trage die Position ein.',
        zh: '从中央向右数：把测量标记移到**第 3 条亮纹**的中心（中央亮纹是第 0 条），记录它的位置。',
        en: 'Count from the middle to the right: move the mark onto the centre of the **3rd bright fringe** (the middle one is 0) and record its position.'
      },
      goal: s => s.records.some(r => r.mode === 'double' && r.lam === 650 && r.g === 0.5 && r.a === 2 && Math.abs(r.x - 7.8) <= 0.3),
      done: {
        de: 'x₃ = 7,8 mm, die Streifen liegen also Δx = 2,6 mm auseinander. Die Tabelle rechnet zurück: λ = g · x₃ / (3a) = 650 nm. ✓\n\nIn Richtung des k-ten Maximums ist der Weg von einem Spalt genau k Wellenlängen länger als vom anderen: Der [[gangunterschied]] g · sin α = k · λ. Wellenberg trifft auf Wellenberg – die Wellen verstärken sich.',
        zh: 'x₃ = 7.8 mm，所以相邻条纹的间距是 Δx = 2.6 mm。表格反算：λ = g · x₃ / (3a) = 650 nm。✓\n\n在第 k 级极大的方向上，从一条缝到这里的路程正好比从另一条缝长 k 个波长：[[gangunterschied]] g · sin α = k · λ。波峰与波峰相遇——两列波相互加强。',
        en: 'x₃ = 7.8 mm, so the fringes are Δx = 2.6 mm apart. The table works back: λ = g · x₃ / (3a) = 650 nm. ✓\n\nTowards the k-th maximum, the path from one slit is exactly k wavelengths longer than from the other: the [[gangunterschied]] g · sin α = k · λ. Crest meets crest – the waves reinforce each other.'
      }
    },
    {
      type: 'task',
      sim: { g: 0.25, cols: ['lam', 'g', 'a', 'x', 'lamD3'], locked: ['mode', 'lam', 'g', 'a'] },
      text: {
        de: 'Jetzt ist der Spaltabstand halb so groß (g = 0,25 mm). Miss wieder die Lage des 3. hellen Streifens.',
        zh: '现在双缝间距减半（g = 0.25 mm）。再测量第 3 条亮纹的位置。',
        en: 'Now the slit distance is halved (g = 0.25 mm). Measure the position of the 3rd bright fringe again.'
      },
      goal: s => s.records.some(r => r.mode === 'double' && r.lam === 650 && r.g === 0.25 && r.a === 2 && r.x >= 14.8 && r.x <= 15.9),
      done: {
        de: 'x₃ ≈ 15,6 mm (Rechenwert; wegen der Beugung am einzelnen Spalt liegt die hellste Stelle etwas weiter innen, bei etwa 15,1 mm): halber Spaltabstand – doppelter Streifenabstand (Δx = 5,2 mm). Für kleine Winkel gilt\n\n<span class="formula">Δx = λ · a / g</span>',
        zh: 'x₃ ≈ 15.6 mm（计算值；由于每条缝本身的衍射，最亮处略靠内，约在 15.1 mm）：双缝间距减半——条纹间距加倍（Δx = 5.2 mm）。角度小时：\n\n<span class="formula">Δx = λ · a / g</span>',
        en: 'x₃ ≈ 15.6 mm (calculated value; because of the diffraction at each single slit the brightest spot lies slightly further in, at about 15.1 mm): half the slit distance – twice the fringe spacing (Δx = 5.2 mm). For small angles\n\n<span class="formula">Δx = λ · a / g</span>'
      }
    },
    {
      type: 'task',
      sim: { g: 0.5, cols: ['lam', 'g', 'a', 'x', 'lamD3'], locked: ['mode', 'g', 'a'] },
      text: {
        de: 'Nimm wieder g = 0,5 mm und den **grünen** Laser. Miss den 3. hellen Streifen und lies λ aus der Tabelle ab.',
        zh: '双缝间距恢复为 g = 0.5 mm，换成**绿色**激光。测量第 3 条亮纹，从表格中读出 λ。',
        en: 'Go back to g = 0.5 mm and use the **green** laser. Measure the 3rd bright fringe and read λ from the table.'
      },
      goal: s => s.records.some(r => r.mode === 'double' && r.lam === 532 && r.g === 0.5 && r.a === 2 && Math.abs(r.x - 6.38) <= 0.3),
      done: {
        de: 'x₃ ≈ 6,4 mm → λ ≈ 532 nm. So misst man mit einem Lineal eine Wellenlänge von einem halben Tausendstel Millimeter! Die dunklen Streifen liegen dazwischen: Dort beträgt der Gangunterschied λ/2, 3λ/2, … – Wellenberg trifft auf Wellental, die Wellen löschen sich aus.',
        zh: 'x₃ ≈ 6.4 mm → λ ≈ 532 nm。就这样，用一把尺子测出了只有万分之五毫米的波长！暗纹位于亮纹之间：那里的光程差是 λ/2、3λ/2……——波峰遇到波谷，两列波相互抵消。',
        en: 'x₃ ≈ 6.4 mm → λ ≈ 532 nm. So with a ruler you measure a wavelength of half a thousandth of a millimetre! The dark fringes lie in between: there the path difference is λ/2, 3λ/2, … – crest meets trough and the waves cancel.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[interferenz]]: Überlagern sich [[kohaerent]]e Wellen, verstärken sie sich (Berg auf Berg) oder löschen sich aus (Berg auf Tal).</li><li>Maxima beim Doppelspalt: g · sin α = k · λ; Minima: g · sin α = (k + ½) · λ.</li><li>Streifenabstand (kleine Winkel): Δx = λ · a / g.</li><li>Der Doppelspaltversuch war ein entscheidender Beweis dafür, dass Licht eine Welle ist.</li><li>Die Helligkeit der Streifen nimmt nach außen ab – dort wirkt die Beugung an jedem einzelnen Spalt.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[interferenz]]：[[kohaerent]]波叠加时，会相互加强（波峰遇波峰）或相互抵消（波峰遇波谷）。</li><li>双缝的极大：g · sin α = k · λ；极小：g · sin α = (k + ½) · λ。</li><li>条纹间距（角度小时）：Δx = λ · a / g。</li><li>双缝实验是证明光是一种波的关键实验。</li><li>条纹的亮度向外逐渐减弱——这是每一条缝本身的衍射造成的。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[interferenz]]: when [[kohaerent]] waves overlap, they reinforce (crest on crest) or cancel (crest on trough).</li><li>Maxima of a double slit: g · sin α = k · λ; minima: g · sin α = (k + ½) · λ.</li><li>Fringe spacing (small angles): Δx = λ · a / g.</li><li>The double-slit experiment was decisive evidence that light is a wave.</li><li>The fringes get dimmer towards the outside – that is the diffraction at each single slit.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Gangunterschied führt zu einem dunklen Streifen?', zh: '光程差为多少时出现暗纹？', en: 'Which path difference gives a dark fringe?' },
          options: [{ de: 'λ/2', zh: 'λ/2', en: 'λ/2' }, { de: 'λ', zh: 'λ', en: 'λ' }, { de: '2λ', zh: '2λ', en: '2λ' }],
          answer: 0,
          explain: { de: 'Bei Δs = λ/2 trifft ein Wellenberg der einen Welle auf ein Wellental der anderen: Sie löschen sich aus. Bei λ und 2λ treffen Berg auf Berg – das gibt helle Streifen.', zh: 'Δs = λ/2 时，一列波的波峰与另一列波的波谷相遇：两者相互抵消。Δs = λ 和 2λ 时波峰与波峰相遇——形成亮纹。', en: 'At Δs = λ/2 a crest of one wave meets a trough of the other: they cancel. At λ and 2λ crest meets crest – that gives bright fringes.' }
        },
        {
          q: { de: 'Der Schirm wird doppelt so weit weggerückt. Was passiert mit dem Streifenabstand?', zh: '把光屏移到原来两倍远的地方。条纹间距会怎样？', en: 'The screen is moved twice as far away. What happens to the fringe spacing?' },
          options: [{ de: 'Er verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }, { de: 'Er halbiert sich.', zh: '减半。', en: 'It halves.' }, { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Streifenabstand Δx = λ · a / g: Er ist proportional zum Schirmabstand a. Doppelter Abstand, doppelter Streifenabstand – die Streifen laufen wie Strahlen von den Spalten aus auseinander.', zh: '条纹间距 Δx = λ · a / g：它与屏的距离 a 成正比。距离加倍，条纹间距也加倍——条纹像光线一样从双缝处向外散开。', en: 'Fringe spacing Δx = λ · a / g: it is proportional to the screen distance a. Double the distance, double the fringe spacing – the fringes spread out from the slits like rays.' }
        },
        {
          q: { de: 'Warum sieht man mit zwei Taschenlampen kein Interferenzmuster?', zh: '为什么用两个手电筒看不到干涉条纹？', en: 'Why do two torches not produce an interference pattern?' },
          options: [{ de: 'Ihr Licht ist nicht kohärent.', zh: '它们的光不是相干光。', en: 'Their light is not coherent.' }, { de: 'Sie sind zu hell.', zh: '它们太亮了。', en: 'They are too bright.' }, { de: 'Taschenlampenlicht ist keine Welle.', zh: '手电筒的光不是波。', en: 'Torch light is not a wave.' }],
          answer: 0,
          explain: { de: 'Für ein stehendes Interferenzmuster müssen die Wellen in einer festen Phasenbeziehung zueinander schwingen (kohärent sein). Zwei Taschenlampen senden unabhängig voneinander ständig wechselnde Wellenzüge aus; Hell und Dunkel wechseln viel zu schnell und mitteln sich weg. Beim Doppelspalt stammt das Licht beider Spalte aus derselben Quelle.', zh: '要得到稳定的干涉图样，两列波必须保持固定的相位关系（相干）。两只手电筒彼此独立地发出不断变化的波列，明暗变化太快，平均起来就看不出来了。在双缝实验中，两条缝的光来自同一个光源。', en: 'For a steady interference pattern the waves must keep a fixed phase relation (be coherent). Two torches send out constantly changing wave trains independently of each other; bright and dark change far too quickly and average out. In the double slit, the light of both slits comes from the same source.' }
        }
      ]
    }
  ]
});
