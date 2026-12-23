/* Q-D07 · Der Tunneleffekt / 隧穿效应 / Quantum tunnelling */
Lab.lesson({
  id: 'Q-D07',
  requires: [{ src: 'sims/qlab3d.js', module: true }],
  sim: () => Sims.qlab3d({ mode: 'tunnel', E: 2, a: 0.3 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'tunnel', E: 2, a: 0.3, hideT: true, locked: ['E', 'a', 'shot'] },
      text: {
        de: 'Eine Kugel rollt mit zu wenig Energie auf einen Hügel zu: Sie kommt nicht hinüber und rollt zurück. Klassisch gilt: Ist die Energie E kleiner als die Höhe der Energieschwelle V₀, wird das Teilchen **immer** zurückgeworfen.\n\nIm Modell trifft ein Elektron mit E = 2 eV auf eine **Potentialbarriere**: einen Bereich der Breite a, in dem es die Energie V₀ = 5 eV bräuchte. So etwas ist z. B. eine dünne Isolierschicht zwischen zwei Metallen. Die grüne Linie zeigt die Energie des Elektrons, der graue Block die Barriere.',
        zh: '一个球带着不够的能量滚向小山：它翻不过去，又滚回来。按照经典物理：如果能量 E 小于能量门槛的高度 V₀，粒子**总是**被弹回。\n\n模型中，一个能量 E = 2 eV 的电子射向一个**势垒**：在宽度为 a 的区域里它需要 V₀ = 5 eV 的能量。例如两块金属之间的一层薄绝缘层就是这样的势垒。绿线表示电子的能量，灰色方块是势垒。',
        en: 'A ball rolls towards a hill with too little energy: it does not get over and rolls back. Classically: if the energy E is smaller than the height V₀ of the energy threshold, the particle is **always** turned back.\n\nIn the model an electron with E = 2 eV meets a **potential barrier**: a region of width a where it would need the energy V₀ = 5 eV. A thin insulating layer between two metals, for example, is such a barrier. The green line shows the energy of the electron, the grey block the barrier.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'tunnel', E: 2, a: 0.3, hideT: true, locked: ['E', 'a', 'shot'] },
      text: {
        de: 'Viele Elektronen mit E = 2 eV treffen auf die 5-eV-Barriere mit der Breite a = 0,3 nm. Was passiert nach der Quantenphysik?',
        zh: '许多能量 E = 2 eV 的电子射向宽度 a = 0.3 nm 的 5 eV 势垒。按照量子物理会发生什么？',
        en: 'Many electrons with E = 2 eV hit the 5 eV barrier of width a = 0.3 nm. What happens according to quantum physics?'
      },
      options: [
        { de: 'Alle werden zurückgeworfen, wie die Kugel am Hügel.', zh: '全部被弹回，就像山前的球一样。', en: 'All are turned back, like the ball at the hill.' },
        { de: 'Ein kleiner Teil kommt durch die Barriere hindurch.', zh: '有一小部分穿过势垒。', en: 'A small fraction gets through the barrier.' },
        { de: 'Alle kommen durch, weil Elektronen Wellen sind.', zh: '全部穿过，因为电子是波。', en: 'All get through, because electrons are waves.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'tunnel', E: 2, a: 0.3, reset: true, locked: ['E', 'a'] },
      text: {
        de: 'Schicke 1000 Elektronen auf die Barriere und zähle, wie viele durchkommen.',
        zh: '向势垒发射 1000 个电子，数一数有多少个穿过。',
        en: 'Send 1000 electrons at the barrier and count how many get through.'
      },
      goal: s => s.seen.includes('n:20:3'),
      done: {
        de: 'Etwa 2 % der Elektronen kommen durch (die genaue Zahl schwankt zufällig von Versuch zu Versuch), der Rest wird reflektiert. Die Wahrscheinlichkeit dafür ist T = 1,85 %. Dass ein Teilchen eine Barriere durchquert, die es klassisch nie überwinden könnte, heißt [[tunneleffekt]].',
        zh: '大约 2 % 的电子穿了过去（具体数目每次随机波动），其余的被反射。穿过的概率为 T = 1.85 %。粒子穿过一个按经典物理永远无法越过的势垒，这叫做[[tunneleffekt]]。',
        en: 'About 2 % of the electrons get through (the exact number varies randomly from run to run), the rest are reflected. The probability for this is T = 1.85 %. A particle crossing a barrier that it could never overcome classically is called [[tunneleffekt]].'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'tunnel', E: 2, a: 0.3, locked: ['E', 'a'] },
      text: {
        de: 'Die Erklärung liefert die [[wellenfunktion]] ψ. Die violette Kurve zeigt |ψ|², die Wahrscheinlichkeitsdichte, das Elektron dort anzutreffen:\n\n<ul><li>Links überlagern sich die einlaufende und die reflektierte Welle.</li><li>**In** der Barriere ist ψ keine Welle mehr, sondern fällt exponentiell ab: |ψ|² ~ e^(−2κx) mit κ = √(2m(V₀ − E)) / ħ.</li><li>Am Ende der Barriere ist ψ noch nicht null. Rechts läuft eine Welle mit derselben Wellenlänge, aber kleinerer Amplitude weiter. Die gestrichelte Kurve in der Skizze zeigt sie vergrößert.</li></ul>\n\nDie Durchgangswahrscheinlichkeit T ist das Verhältnis von |ψ|² hinter der Barriere zu |ψ|² der einlaufenden Welle.',
        zh: '[[wellenfunktion]] ψ 给出了解释。紫色曲线是 |ψ|²，即在该处找到电子的概率密度：\n\n<ul><li>左边是入射波和反射波的叠加。</li><li>在势垒**内部**，ψ 不再是波，而是按指数衰减：|ψ|² ~ e^(−2κx)，其中 κ = √(2m(V₀ − E)) / ħ。</li><li>在势垒末端 ψ 还没有变成零。右边有一列波长相同、振幅较小的波继续传播。示意图中的虚线把它放大显示。</li></ul>\n\n穿透概率 T 是势垒后面的 |ψ|² 与入射波 |ψ|² 之比。',
        en: 'The explanation comes from the [[wellenfunktion]] ψ. The violet curve shows |ψ|², the probability density of finding the electron there:\n\n<ul><li>On the left, the incoming and the reflected wave are superposed.</li><li>**Inside** the barrier ψ is no longer a wave but falls off exponentially: |ψ|² ~ e^(−2κx) with κ = √(2m(V₀ − E)) / ħ.</li><li>At the end of the barrier ψ is not yet zero. On the right a wave with the same wavelength but a smaller amplitude runs on. The dashed curve in the sketch shows it magnified.</li></ul>\n\nThe transmission probability T is the ratio of |ψ|² behind the barrier to |ψ|² of the incoming wave.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'tunnel', E: 2, a: 0.3, hideT: true, locked: ['E', 'a', 'shot'] },
      text: {
        de: 'Bei a = 0,3 nm ist T = 1,85 %. Die Barriere wird doppelt so breit (a = 0,6 nm), E = 2 eV und V₀ = 5 eV bleiben gleich. Was gilt dann für T?',
        zh: 'a = 0.3 nm 时 T = 1.85 %。把势垒加宽一倍（a = 0.6 nm），E = 2 eV 和 V₀ = 5 eV 不变。这时 T 怎样？',
        en: 'At a = 0.3 nm, T = 1.85 %. The barrier becomes twice as wide (a = 0.6 nm), E = 2 eV and V₀ = 5 eV stay the same. What about T then?'
      },
      options: [
        { de: 'T halbiert sich ungefähr (etwa 0,9 %).', zh: 'T 大约减半（约 0.9 %）。', en: 'T roughly halves (about 0.9 %).' },
        { de: 'T wird viel kleiner als die Hälfte.', zh: 'T 变得比一半小得多。', en: 'T becomes much smaller than half.' },
        { de: 'T bleibt gleich, nur die Energie zählt.', zh: 'T 不变，只有能量才起作用。', en: 'T stays the same, only the energy matters.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'tunnel', E: 2, a: 0.3, reset: true, locked: ['E'] },
      text: {
        de: 'Stelle die Breite a = 0,6 nm ein und lies T ab.',
        zh: '把宽度设为 a = 0.6 nm，读出 T。',
        en: 'Set the width to a = 0.6 nm and read off T.'
      },
      goal: s => s.seen.includes('T:20:6'),
      done: {
        de: 'T = 0,00912 %, also etwa **200-mal** kleiner. Weil ψ in der Barriere exponentiell abfällt, gilt ungefähr T ~ e^(−2κa): Jede zusätzliche Dicke verringert T um denselben Faktor. Von 1000 Elektronen käme jetzt meist keines mehr durch.',
        zh: 'T = 0.00912 %，大约小了 **200 倍**。由于 ψ 在势垒中按指数衰减，近似有 T ~ e^(−2κa)：每增加同样的厚度，T 就减小同样的倍数。现在 1000 个电子中通常一个也穿不过去。',
        en: 'T = 0.00912 %, about **200 times** smaller. Because ψ falls off exponentially in the barrier, roughly T ~ e^(−2κa): each extra thickness reduces T by the same factor. Of 1000 electrons, usually none would get through now.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'tunnel', E: 2, a: 0.3, reset: true, locked: ['a'] },
      text: {
        de: 'Zurück bei a = 0,3 nm: Erhöhe die Energie des Elektrons auf E = 4 eV. Wie ändert sich T?',
        zh: '回到 a = 0.3 nm：把电子的能量增大到 E = 4 eV。T 怎样变化？',
        en: 'Back at a = 0.3 nm: raise the energy of the electron to E = 4 eV. How does T change?'
      },
      goal: s => s.seen.includes('T:40:3'),
      done: {
        de: 'T steigt auf 11,5 %. Je kleiner der Abstand V₀ − E, desto kleiner ist κ und desto langsamer fällt ψ in der Barriere ab. Die Elektronen, die durchkommen, haben hinterher dieselbe Energie wie vorher: Die Welle rechts hat dieselbe Wellenlänge wie links.',
        zh: 'T 增大到 11.5 %。V₀ − E 越小，κ 越小，ψ 在势垒中衰减得越慢。穿过的电子之后的能量与之前相同：右边的波与左边的波长相同。',
        en: 'T rises to 11.5 %. The smaller the gap V₀ − E, the smaller κ and the more slowly ψ falls off in the barrier. The electrons that get through have the same energy afterwards as before: the wave on the right has the same wavelength as on the left.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'tunnel', locked: [] },
      text: {
        de: 'Der Tunneleffekt ist überall:\n\n<ul><li>**[[rastertunnelmikroskop]]** (Binnig und Rohrer, Nobelpreis 1986): Eine feine Spitze wird bis auf etwa 1 nm an eine Oberfläche gebracht. Elektronen tunneln durch den Spalt. Wird der Spalt nur 0,1 nm größer, sinkt der Tunnelstrom etwa auf ein Zehntel. Deshalb kann man damit einzelne Atome abbilden.</li><li>**Alphazerfall**: Das Alphateilchen tunnelt aus dem Atomkern, obwohl seine Energie für den Potentialwall nicht reicht.</li><li>**Kernfusion in der Sonne**: Protonen kommen sich nur durch Tunneln nahe genug, um zu verschmelzen.</li><li>**Flash-Speicher** (USB-Stick): Elektronen tunneln beim Schreiben durch eine dünne Oxidschicht.</li></ul>\n\n**Zusammenfassung**\n\n<ul><li>Ein Teilchen kann eine Barriere mit V₀ > E mit der Wahrscheinlichkeit T durchqueren ([[tunneleffekt]]).</li><li>T hängt exponentiell von der Breite a und von √(V₀ − E) ab.</li><li>Die Energie des Teilchens bleibt dabei gleich.</li></ul>',
        zh: '隧穿效应无处不在：\n\n<ul><li>**[[rastertunnelmikroskop]]**（宾宁和罗雷尔，1986 年诺贝尔奖）：把一个很细的针尖移到离表面约 1 nm 处，电子隧穿过这个间隙。间隙只要增大 0.1 nm，隧穿电流就降到大约十分之一。因此可以用它拍出单个原子。</li><li>**α 衰变**：α 粒子隧穿出原子核，尽管它的能量不足以越过势垒。</li><li>**太阳中的核聚变**：质子只有通过隧穿才能靠得足够近而聚变。</li><li>**闪存**（U 盘）：写入时电子隧穿过一层很薄的氧化层。</li></ul>\n\n**小结**\n\n<ul><li>粒子能以概率 T 穿过 V₀ > E 的势垒（[[tunneleffekt]]）。</li><li>T 与宽度 a 和 √(V₀ − E) 成指数关系。</li><li>粒子的能量在此过程中保持不变。</li></ul>',
        en: 'Tunnelling is everywhere:\n\n<ul><li>**[[rastertunnelmikroskop]]** (Binnig and Rohrer, Nobel Prize 1986): a fine tip is brought to about 1 nm from a surface. Electrons tunnel through the gap. If the gap grows by just 0.1 nm, the tunnelling current drops to about a tenth. That is why it can image single atoms.</li><li>**Alpha decay**: the alpha particle tunnels out of the nucleus although its energy is not enough for the potential wall.</li><li>**Nuclear fusion in the Sun**: protons only get close enough to fuse by tunnelling.</li><li>**Flash memory** (USB stick): when writing, electrons tunnel through a thin oxide layer.</li></ul>\n\n**Summary**\n\n<ul><li>A particle can cross a barrier with V₀ > E with the probability T ([[tunneleffekt]]).</li><li>T depends exponentially on the width a and on √(V₀ − E).</li><li>The energy of the particle stays the same.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Elektron mit E = 6 eV trifft auf die 5-eV-Barriere (a = 0,3 nm). Was sagt die Quantenphysik?', zh: '一个 E = 6 eV 的电子射向 5 eV 的势垒（a = 0.3 nm）。量子物理怎么说？', en: 'An electron with E = 6 eV meets the 5 eV barrier (a = 0.3 nm). What does quantum physics say?' },
          options: [{ de: 'Ein Teil der Elektronen wird trotzdem reflektiert.', zh: '尽管如此，仍有一部分电子被反射。', en: 'Some of the electrons are reflected anyway.' }, { de: 'Alle kommen durch, weil E > V₀.', zh: '全部穿过，因为 E > V₀。', en: 'All get through, because E > V₀.' }, { de: 'Alle werden reflektiert.', zh: '全部被反射。', en: 'All are reflected.' }],
          answer: 0,
          explain: { de: 'Klassisch kämen alle hinüber. Quantenmechanisch wird die Welle an den Kanten der Barriere teilweise reflektiert: Mit E = 6 eV kommen nur 49 % durch. Probiere es im Modell aus.', zh: '按经典物理，所有电子都能过去。按量子力学，波在势垒边缘会被部分反射：E = 6 eV 时只有 49 % 穿过。可以在模型中试一试。', en: 'Classically all would get over. In quantum mechanics the wave is partly reflected at the edges of the barrier: with E = 6 eV only 49 % get through. Try it in the model.' }
        },
        {
          q: { de: 'Welche Energie hat ein Elektron, nachdem es durch die Barriere getunnelt ist?', zh: '电子隧穿过势垒后能量是多少？', en: 'What energy does an electron have after it has tunnelled through the barrier?' },
          options: [{ de: 'Dieselbe wie vorher', zh: '与之前相同', en: 'The same as before' }, { de: 'Weniger, es hat Energie in der Barriere verloren', zh: '更少，它在势垒中损失了能量', en: 'Less, it lost energy in the barrier' }, { de: 'Mehr, es hat V₀ aufgenommen', zh: '更多，它吸收了 V₀', en: 'More, it took up V₀' }],
          answer: 0,
          explain: { de: 'Die Welle rechts hat dieselbe Wellenlänge wie die einlaufende, also dieselbe Energie. Kleiner ist nur die Amplitude, d. h. die Wahrscheinlichkeit, das Elektron dort anzutreffen.', zh: '右边的波与入射波波长相同，所以能量相同。变小的只是振幅，也就是在那里找到电子的概率。', en: 'The wave on the right has the same wavelength as the incoming one, so the same energy. Only the amplitude is smaller, i.e. the probability of finding the electron there.' }
        },
        {
          q: { de: 'Warum kann ein Rastertunnelmikroskop einzelne Atome abbilden?', zh: '扫描隧道显微镜为什么能拍出单个原子？', en: 'Why can a scanning tunnelling microscope image single atoms?' },
          options: [{ de: 'Der Tunnelstrom hängt exponentiell vom Abstand Spitze–Oberfläche ab.', zh: '隧穿电流与针尖到表面的距离成指数关系。', en: 'The tunnelling current depends exponentially on the tip–surface distance.' }, { de: 'Die Spitze ist kleiner als ein Atomkern.', zh: '针尖比原子核还小。', en: 'The tip is smaller than a nucleus.' }, { de: 'Es benutzt Licht mit sehr kurzer Wellenlänge.', zh: '它使用波长很短的光。', en: 'It uses light of very short wavelength.' }],
          answer: 0,
          explain: { de: 'Schon 0,1 nm mehr Abstand senkt den Strom auf etwa ein Zehntel. Über einem Atom ist der Spalt etwas kleiner als daneben, das ergibt einen deutlichen Unterschied im Strom.', zh: '距离只要增加 0.1 nm，电流就降到大约十分之一。原子上方的间隙比旁边稍小一点，电流就有明显差别。', en: 'Just 0.1 nm more distance lowers the current to about a tenth. Above an atom the gap is a little smaller than beside it, which gives a clear difference in current.' }
        },
        {
          q: { de: 'Welche Änderung vergrößert die Durchgangswahrscheinlichkeit T (alles andere bleibt gleich)?', zh: '下列哪种改变会增大穿透概率 T（其他条件不变）？', en: 'Which change increases the transmission probability T (everything else unchanged)?' },
          options: [{ de: 'Die Barriere schmaler machen', zh: '把势垒变窄', en: 'Making the barrier narrower' }, { de: 'Die Barriere breiter machen', zh: '把势垒变宽', en: 'Making the barrier wider' }, { de: 'Die Barriere höher machen', zh: '把势垒变高', en: 'Making the barrier higher' }],
          answer: 0,
          explain: { de: 'Eine schmalere Barriere lässt ψ weniger Weg zum Abfallen, T steigt. Eine breitere oder höhere Barriere senkt T.', zh: '势垒变窄，ψ 衰减的距离变短，T 增大。势垒变宽或变高都会使 T 减小。', en: 'A narrower barrier gives ψ less distance to fall off, so T rises. A wider or higher barrier lowers T.' }
        }
      ]
    }
  ]
});
