/* Q-D06 · Der Franck-Hertz-Versuch / 弗兰克-赫兹实验 / The Franck–Hertz experiment */
Lab.lesson({
  id: 'Q-D06',
  requires: [{ src: 'sims/qlab3d.js', module: true }],
  sim: () => Sims.qlab3d({ mode: 'fh', U: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'fh', U: 0, clear: true, locked: ['U', 'sweep'] },
      text: {
        de: 'In einer Glasröhre ist etwas Quecksilber, das auf etwa 180 °C erhitzt wird; die Röhre ist dann mit Quecksilberdampf gefüllt. Eine geheizte **Kathode** sendet Elektronen aus. Die Spannung U zwischen Kathode und **Gitter** beschleunigt sie. Hinter dem Gitter liegt die **Anode**, gegen eine kleine Gegenspannung von 1,5 V. Nur Elektronen, die am Gitter noch mindestens 1,5 eV Energie haben, erreichen die Anode und tragen zum Anodenstrom I bei.\n\nAuf dem Weg stoßen die Elektronen mit den Quecksilberatomen zusammen. Wir messen I in Abhängigkeit von U. (Im Modell ist die Röhre idealisiert: Kontaktspannungen werden vernachlässigt.)',
        zh: '一个玻璃管里有少量汞，被加热到约 180 °C，管内于是充满了汞蒸气。加热的**阴极**发射电子。阴极与**栅极**之间的电压 U 使电子加速。栅极后面是**阳极**，加有 1.5 V 的小反向电压。只有到达栅极时能量至少还有 1.5 eV 的电子才能到达阳极，形成阳极电流 I。\n\n电子在途中会与汞原子相碰。我们测量 I 随 U 的变化。（模型中的管子是理想化的：忽略接触电压。）',
        en: 'A glass tube contains a little mercury that is heated to about 180 °C; the tube is then filled with mercury vapour. A heated **cathode** emits electrons. The voltage U between cathode and **grid** accelerates them. Behind the grid is the **anode**, against a small counter-voltage of 1.5 V. Only electrons that still have at least 1.5 eV of energy at the grid reach the anode and contribute to the anode current I.\n\nOn the way the electrons collide with the mercury atoms. We measure I as a function of U. (In the model the tube is idealised: contact voltages are neglected.)'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'fh', U: 0, clear: true, hideI: true, locked: ['U', 'sweep'] },
      text: {
        de: 'Wie verändert sich der Anodenstrom I, wenn U langsam von 0 auf 30 V erhöht wird?',
        zh: '把 U 从 0 慢慢增大到 30 V，阳极电流 I 会怎样变化？',
        en: 'How does the anode current I change when U is slowly increased from 0 to 30 V?'
      },
      options: [
        { de: 'I steigt immer weiter an.', zh: 'I 一直增大。', en: 'I keeps rising.' },
        { de: 'I steigt insgesamt an, fällt aber in regelmäßigen Abständen immer wieder deutlich ab.', zh: 'I 总体上增大，但每隔一定的电压就明显下降一次。', en: 'I rises overall, but drops clearly again and again at regular intervals.' },
        { de: 'I bleibt gleich, weil die Gegenspannung alle Elektronen aufhält.', zh: 'I 不变，因为反向电压挡住了所有电子。', en: 'I stays the same because the counter-voltage stops all electrons.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mode: 'fh', U: 0, clear: true, locked: ['U'] },
      text: {
        de: 'Nimm die Kennlinie I(U) auf: Drücke „Kennlinie aufnehmen“. U wird von 0 bis 30 V erhöht und I für jeden Wert eingetragen.',
        zh: '测量 I(U) 曲线：按“测量 I–U 曲线”。U 从 0 增大到 30 V，每个电压对应的 I 都会被记录下来。',
        en: 'Record the characteristic I(U): press "Record the characteristic". U is raised from 0 to 30 V and I is plotted for each value.'
      },
      goal: s => s.seen.includes('sweep'),
      done: {
        de: 'Der Strom steigt an, bricht kurz vor 4,9 V ein, steigt wieder, bricht kurz vor 9,8 V wieder ein, und so weiter. Die Minima liegen bei etwa 5,5 V, 10,4 V, 15,4 V, 20,3 V und 25,2 V: immer **4,9 V** auseinander.',
        zh: '电流先增大，在略低于 4.9 V 处骤降，然后再增大，在略低于 9.8 V 处又骤降，依此类推。极小值大约在 5.5 V、10.4 V、15.4 V、20.3 V 和 25.2 V：相邻两个总是相差 **4.9 V**。',
        en: 'The current rises, collapses just below 4.9 V, rises again, collapses again just below 9.8 V, and so on. The minima lie at about 5.5 V, 10.4 V, 15.4 V, 20.3 V and 25.2 V: always **4.9 V** apart.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'fh', U: 3, reset: true, locked: ['sweep'] },
      text: {
        de: 'Erhöhe U mit dem Schieberegler langsam von 3 V auf etwa 6 V und beobachte die Röhre und den Strom.',
        zh: '用滑块把 U 从 3 V 慢慢增大到约 6 V，观察管子和电流。',
        en: 'Use the slider to raise U slowly from 3 V to about 6 V and watch the tube and the current.'
      },
      goal: s => s.seen.includes('z:1'),
      done: {
        de: 'Ab 4,9 V erscheint kurz vor dem Gitter eine Zone, in der die Atome Licht aussenden. Dort haben die Elektronen gerade 4,9 eV erreicht. Sie geben diese Energie bei einem Stoß an ein Quecksilberatom ab und haben danach fast keine Energie mehr. Bis zum Gitter gewinnen sie zu wenig zurück, um die Gegenspannung von 1,5 V zu überwinden: Der Strom sinkt.',
        zh: '从 4.9 V 起，在栅极前面出现一个原子发光的区域。电子在那里刚好达到 4.9 eV。它们在一次碰撞中把这些能量交给一个汞原子，之后几乎没有能量了。到栅极为止它们重新获得的能量太少，无法克服 1.5 V 的反向电压：电流下降。',
        en: 'From 4.9 V on, a zone appears just in front of the grid where the atoms emit light. There the electrons have just reached 4.9 eV. They give this energy to a mercury atom in a collision and then have almost no energy left. Up to the grid they regain too little to overcome the counter-voltage of 1.5 V: the current drops.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'fh', U: 5.5, locked: ['U', 'sweep'] },
      text: {
        de: 'Deutung (James Franck und Gustav Hertz, 1914):\n\n<ul><li>Hat ein Elektron weniger als 4,9 eV, stößt es **elastisch**: Es prallt ab und behält fast seine ganze Energie, denn das Quecksilberatom ist rund 370 000-mal schwerer.</li><li>Erst ab genau 4,9 eV kann es das Atom **anregen**: Das Atom nimmt genau 4,9 eV auf, nicht mehr und nicht weniger.</li></ul>\n\nDas Atom kann also nur bestimmte Energiebeträge aufnehmen. Die [[anregungsenergie]] 4,9 eV ist der Abstand zwischen dem [[grundzustand]] und dem ersten angeregten [[energieniveau]] des Quecksilberatoms. Damit war gezeigt, dass Atome diskrete Energieniveaus haben. Dafür gab es 1925 den Nobelpreis.',
        zh: '解释（詹姆斯·弗兰克和古斯塔夫·赫兹，1914 年）：\n\n<ul><li>能量小于 4.9 eV 的电子与原子发生**弹性**碰撞：它被弹开，几乎保留全部能量，因为汞原子比电子重约 37 万倍。</li><li>只有能量达到 4.9 eV，它才能**激发**原子：原子恰好吸收 4.9 eV，不多也不少。</li></ul>\n\n所以原子只能吸收特定数值的能量。[[anregungsenergie]] 4.9 eV 是汞原子的[[grundzustand]]与第一激发[[energieniveau]]之间的能量差。这证明了原子具有分立的能级。这项工作在 1925 年获得了诺贝尔奖。',
        en: 'Interpretation (James Franck and Gustav Hertz, 1914):\n\n<ul><li>If an electron has less than 4.9 eV, it collides **elastically**: it bounces off and keeps almost all its energy, because the mercury atom is about 370 000 times heavier.</li><li>Only from exactly 4.9 eV can it **excite** the atom: the atom takes up exactly 4.9 eV, no more and no less.</li></ul>\n\nSo the atom can only take up certain amounts of energy. The [[anregungsenergie]] 4.9 eV is the gap between the [[grundzustand]] and the first excited [[energieniveau]] of the mercury atom. This showed that atoms have discrete energy levels. It earned the Nobel Prize in 1925.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'fh', U: 0, hideI: true, locked: ['U', 'sweep'] },
      text: {
        de: 'Ein Elektron kann auf dem Weg zum Gitter auch mehrmals anregen: Nach jedem Stoß wird es wieder beschleunigt. Bei U = 15 V: In wie vielen Zonen zwischen Kathode und Gitter senden die Atome Licht aus?',
        zh: '电子在飞向栅极的途中也可以多次激发原子：每次碰撞后它又被重新加速。U = 15 V 时，在阴极和栅极之间有几个区域里的原子发光？',
        en: 'On its way to the grid an electron can also excite several times: after each collision it is accelerated again. At U = 15 V: in how many zones between cathode and grid do the atoms emit light?'
      },
      options: [
        { de: 'In einer', zh: '1 个', en: 'In one' },
        { de: 'In zwei', zh: '2 个', en: 'In two' },
        { de: 'In drei', zh: '3 个', en: 'In three' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { mode: 'fh', U: 0, reset: true, locked: ['sweep'] },
      text: {
        de: 'Stelle U = 15 V ein und zähle die Leuchtzonen.',
        zh: '把 U 设为 15 V，数一数发光区有几个。',
        en: 'Set U = 15 V and count the glowing zones.'
      },
      goal: s => s.seen.includes('z:3'),
      done: {
        de: 'Drei Zonen: bei 4,9 V, 9,8 V und 14,7 V Spannung, gemessen von der Kathode aus, also bei 33 %, 65 % und 98 % des Weges zum Gitter. In einer Röhre mit Neon statt Quecksilber sieht man solche Schichten direkt als orange leuchtende Bänder.',
        zh: '3 个区：在从阴极算起的电压为 4.9 V、9.8 V 和 14.7 V 的地方，也就是到栅极路程的 33 %、65 % 和 98 % 处。在充氖气而不是汞的管子里，可以直接看到这些层是橙色的发光带。',
        en: 'Three zones: where the voltage measured from the cathode is 4.9 V, 9.8 V and 14.7 V, i.e. at 33 %, 65 % and 98 % of the way to the grid. In a tube with neon instead of mercury these layers can be seen directly as orange glowing bands.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'fh', U: 15, locked: [] },
      text: {
        de: 'Ein angeregtes Quecksilberatom fällt nach kurzer Zeit in den Grundzustand zurück und sendet dabei ein [[photon]] mit genau 4,9 eV aus:\n\n<span class="formula">λ = h · c / E = 1240 eV·nm / 4,9 eV ≈ 253 nm</span>\n\nDas ist ultraviolettes Licht. Tatsächlich zeigt das Spektrum der Röhre genau diese Linie (gemessen: 253,7 nm). Stoßanregung und Lichtaussendung passen zusammen.\n\n**Zusammenfassung**\n\n<ul><li>Der Anodenstrom hat Minima im Abstand von 4,9 V.</li><li>Quecksilberatome nehmen nur genau 4,9 eV auf: Atome haben diskrete [[energieniveau]]s.</li><li>Beim Zurückfallen wird Licht mit λ = h · c / E ausgesendet.</li></ul>',
        zh: '受激的汞原子很快回到基态，同时发出一个能量正好为 4.9 eV 的[[photon]]：\n\n<span class="formula">λ = h · c / E = 1240 eV·nm / 4.9 eV ≈ 253 nm</span>\n\n这是紫外光。管子的光谱中确实有这条谱线（测量值：253.7 nm）。碰撞激发和发光的结果相吻合。\n\n**小结**\n\n<ul><li>阳极电流的极小值相隔 4.9 V。</li><li>汞原子只吸收正好 4.9 eV：原子具有分立的[[energieniveau]]。</li><li>原子回到低能级时发出波长 λ = h · c / E 的光。</li></ul>',
        en: 'An excited mercury atom drops back to the ground state after a short time and emits a [[photon]] of exactly 4.9 eV:\n\n<span class="formula">λ = h · c / E = 1240 eV·nm / 4.9 eV ≈ 253 nm</span>\n\nThis is ultraviolet light. The spectrum of the tube indeed shows exactly this line (measured: 253.7 nm). Excitation by collision and emission of light fit together.\n\n**Summary**\n\n<ul><li>The anode current has minima 4.9 V apart.</li><li>Mercury atoms only take up exactly 4.9 eV: atoms have discrete [[energieniveau]]s.</li><li>When the atom drops back, light with λ = h · c / E is emitted.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In einer Franck-Hertz-Röhre mit einem anderen Gas liegen die Minima des Anodenstroms 2,1 V auseinander. Wie viel Energie gibt ein Elektron bei einem anregenden Stoß ab?', zh: '在一个充有另一种气体的弗兰克-赫兹管中，阳极电流的极小值相隔 2.1 V。电子在一次激发碰撞中失去多少能量？', en: 'In a Franck–Hertz tube with another gas, the minima of the anode current are 2.1 V apart. How much energy does an electron give off in an exciting collision?' },
          options: [{ de: '2,1 eV', zh: '2.1 eV', en: '2.1 eV' }, { de: '4,2 eV', zh: '4.2 eV', en: '4.2 eV' }, { de: '1,05 eV', zh: '1.05 eV', en: '1.05 eV' }],
          answer: 0,
          explain: { de: 'Der Abstand der Minima in Volt entspricht der Anregungsenergie in Elektronvolt: 2,1 eV. (So ist es z. B. bei Natrium; das Licht hat dann λ = 1240 eV·nm / 2,1 eV ≈ 590 nm, gelb.)', zh: '极小值间距（伏特）等于激发能（电子伏特）：2.1 eV。（例如钠就是这样；发出的光 λ = 1240 eV·nm / 2.1 eV ≈ 590 nm，是黄光。）', en: 'The spacing of the minima in volts equals the excitation energy in electronvolts: 2.1 eV. (This is the case for sodium, for example; the light then has λ = 1240 eV·nm / 2.1 eV ≈ 590 nm, yellow.)' }
        },
        {
          q: { de: 'Warum sinkt der Strom, wenn U knapp über 4,9 V steigt?', zh: '当 U 刚超过 4.9 V 时，电流为什么下降？', en: 'Why does the current drop when U rises just above 4.9 V?' },
          options: [{ de: 'Viele Elektronen verlieren kurz vor dem Gitter 4,9 eV und können die Gegenspannung nicht mehr überwinden.', zh: '许多电子在栅极前失去 4.9 eV，无法再克服反向电压。', en: 'Many electrons lose 4.9 eV just before the grid and can no longer overcome the counter-voltage.' }, { de: 'Die Kathode sendet bei höherer Spannung weniger Elektronen aus.', zh: '电压更高时阴极发射的电子更少。', en: 'The cathode emits fewer electrons at higher voltage.' }, { de: 'Die Quecksilberatome werden ionisiert und blockieren das Gitter.', zh: '汞原子被电离并堵住了栅极。', en: 'The mercury atoms are ionised and block the grid.' }],
          answer: 0,
          explain: { de: 'Die Elektronen erreichen 4,9 eV erst kurz vor dem Gitter. Nach dem Stoß bleibt ihnen bis zum Gitter weniger als 1,5 eV, die Gegenspannung hält sie auf.', zh: '电子到了栅极前不远处才达到 4.9 eV。碰撞后到栅极为止它们获得的能量不足 1.5 eV，被反向电压挡住。', en: 'The electrons only reach 4.9 eV just before the grid. After the collision they have less than 1.5 eV at the grid, and the counter-voltage stops them.' }
        },
        {
          q: { de: 'Welche Wellenlänge hat das Licht, das die angeregten Quecksilberatome aussenden?', zh: '受激汞原子发出的光波长是多少？', en: 'What is the wavelength of the light emitted by the excited mercury atoms?' },
          options: [{ de: 'Etwa 253 nm (UV)', zh: '约 253 nm（紫外）', en: 'About 253 nm (UV)' }, { de: 'Etwa 490 nm (blau)', zh: '约 490 nm（蓝光）', en: 'About 490 nm (blue)' }, { de: 'Etwa 4,9 nm', zh: '约 4.9 nm', en: 'About 4.9 nm' }],
          answer: 0,
          explain: { de: 'λ = h · c / E = 1240 eV·nm / 4,9 eV ≈ 253 nm. Das ist ultraviolett und für das Auge unsichtbar.', zh: 'λ = h · c / E = 1240 eV·nm / 4.9 eV ≈ 253 nm。这是紫外光，人眼看不见。', en: 'λ = h · c / E = 1240 eV·nm / 4.9 eV ≈ 253 nm. This is ultraviolet and invisible to the eye.' }
        },
        {
          q: { de: 'Was passiert, wenn ein Elektron mit 3 eV auf ein Quecksilberatom im Grundzustand trifft?', zh: '一个能量为 3 eV 的电子撞上一个处于基态的汞原子，会发生什么？', en: 'What happens when an electron with 3 eV hits a mercury atom in the ground state?' },
          options: [{ de: 'Es stößt elastisch und behält fast seine ganze Energie.', zh: '发生弹性碰撞，电子几乎保留全部能量。', en: 'It collides elastically and keeps almost all its energy.' }, { de: 'Es gibt seine 3 eV an das Atom ab.', zh: '它把 3 eV 交给原子。', en: 'It gives its 3 eV to the atom.' }, { de: 'Es wird vom Atom eingefangen.', zh: '它被原子俘获。', en: 'It is captured by the atom.' }],
          answer: 0,
          explain: { de: '3 eV reichen nicht für die Anregung (4,9 eV), und ein Teilbetrag kann nicht aufgenommen werden. Beim elastischen Stoß mit dem viel schwereren Atom verliert das Elektron fast keine Energie.', zh: '3 eV 不足以激发原子（需要 4.9 eV），而原子不能只吸收一部分能量。与重得多的原子发生弹性碰撞时，电子几乎不损失能量。', en: '3 eV is not enough for the excitation (4.9 eV), and a part of it cannot be taken up. In the elastic collision with the much heavier atom the electron loses almost no energy.' }
        }
      ]
    }
  ]
});
