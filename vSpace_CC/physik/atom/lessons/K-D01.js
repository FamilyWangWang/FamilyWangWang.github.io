/* K-D01 · Kernspaltung und Kernfusion / 核裂变与核聚变 / Fission and fusion */
Lab.lesson({
  id: 'K-D01',
  requires: ['sims/fission.js', { src: 'sims/fission3d.js', module: true }],
  sim: () => Sims.fission3d({ mode: 'chain', modes: ['chain'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'chain', modes: ['chain'], rods: 'half', reset: true, locked: ['rods', 'step', 'run', 'reset!'] },
      text: {
        de: 'Otto Hahn und Fritz Straßmann beschossen 1938 Uran mit Neutronen und fanden danach Barium – einen Kern, der nur etwa halb so schwer ist. Lise Meitner und Otto Frisch deuteten das richtig: Der Urankern war **gespalten** worden ([[kernspaltung]]).\n\nFängt ein U-235-Kern ein langsames Neutron ein, zerplatzt er meistens in zwei mittelschwere Kerne, zum Beispiel\n\n<span class="formula">U-235 + n → Ba-141 + Kr-92 + 3 n</span>\n\nDabei werden insgesamt etwa 200 MeV frei – rund 50 Millionen Mal so viel, wie beim Verbrennen eines Kohlenstoffatoms frei wird (etwa 4 eV). Und: Es entstehen **2 bis 3 neue Neutronen**.',
        zh: '1938 年，奥托·哈恩和弗里茨·施特拉斯曼用中子轰击铀，之后发现了钡——一种质量只有铀大约一半的原子核。莉泽·迈特纳和奥托·弗里施正确地解释了这一现象：铀原子核被**分裂**了（[[kernspaltung]]）。\n\nU-235 原子核俘获一个慢中子后，通常会裂成两个中等质量的原子核，例如\n\n<span class="formula">U-235 + n → Ba-141 + Kr-92 + 3 n</span>\n\n这一过程总共释放约 200 MeV 的能量——大约是燃烧一个碳原子所释放能量（约 4 eV）的 5000 万倍。而且：会产生 **2 到 3 个新的中子**。',
        en: 'In 1938 Otto Hahn and Fritz Strassmann bombarded uranium with neutrons and afterwards found barium – a nucleus only about half as heavy. Lise Meitner and Otto Frisch interpreted this correctly: the uranium nucleus had been **split** ([[kernspaltung]]).\n\nWhen a U-235 nucleus captures a slow neutron, it usually bursts into two medium-sized nuclei, for example\n\n<span class="formula">U-235 + n → Ba-141 + Kr-92 + 3 n</span>\n\nAltogether about 200 MeV are released – some 50 million times as much as burning one carbon atom releases (about 4 eV). And: **2 to 3 new neutrons** are produced.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['rods', 'step', 'run', 'reset!'] },
      text: {
        de: 'Angenommen, jedes der neuen Neutronen würde wieder einen U-235-Kern spalten. Was geschieht mit der Zahl der Spaltungen von Generation zu Generation?',
        zh: '假设每个新中子都能再使一个 U-235 原子核裂变。裂变的次数一代一代地会怎样变化？',
        en: 'Suppose every one of the new neutrons split another U-235 nucleus. What happens to the number of fissions from generation to generation?'
      },
      options: [
        { de: 'Sie wächst sehr schnell (lawinenartig).', zh: '迅速增长（像雪崩一样）。', en: 'It grows very fast (like an avalanche).' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' },
        { de: 'Sie nimmt ab.', zh: '减少。', en: 'It decreases.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rods: 'out', locked: ['rods'] },
      text: {
        de: 'Das ist eine [[kettenreaktion]]. In Wirklichkeit löst nicht jedes Neutron eine Spaltung aus – manche fliegen hinaus oder werden ohne Spaltung eingefangen. Die Steuerstäbe ([[steuerstab]]) aus Bor oder Cadmium fangen zusätzlich Neutronen weg.\n\nDie Steuerstäbe sind **herausgezogen**. Lass mindestens 10 Generationen ablaufen.',
        zh: '这就是[[kettenreaktion]]。实际上并不是每个中子都能引起裂变——有些飞了出去，有些被俘获却没有引起裂变。[[steuerstab]]（用硼或镉制成）还会额外吸收中子。\n\n现在控制棒是**拔出**的。让它至少运行 10 代。',
        en: 'This is a [[kettenreaktion]]. In reality not every neutron triggers a fission – some fly out or are captured without fission. The control rods ([[steuerstab]]), made of boron or cadmium, also soak up neutrons.\n\nThe control rods are **pulled out**. Let at least 10 generations run.'
      },
      goal: s => s.seen.includes('ch|out|grow'),
      done: {
        de: 'Die Zahl der Neutronen wächst mit jeder Generation um etwa ein Viertel – nach 10 Generationen sind es schon fast zehnmal so viele. Der [[multiplikationsfaktor]] k (Neutronen der nächsten Generation pro Neutron) ist hier 1,25: Die Anordnung ist **überkritisch**. Weil eine Generation in einem Reaktor nur Bruchteile einer Sekunde dauert, muss ein solcher Zustand sofort beendet werden.',
        zh: '中子数每一代大约增加四分之一——10 代之后已经差不多是原来的十倍。这里的[[multiplikationsfaktor]] k（每个中子在下一代产生的中子数）是 1.25：系统处于**超临界**状态。由于在反应堆中一代只持续几分之一秒，这种状态必须立即被终止。',
        en: 'The number of neutrons grows by about a quarter with every generation – after 10 generations there are already almost ten times as many. The [[multiplikationsfaktor]] k (neutrons of the next generation per neutron) is 1.25 here: the arrangement is **supercritical**. Because a generation in a reactor lasts only a fraction of a second, such a state must be ended at once.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Fahre die Steuerstäbe **ganz ein** und lass wieder mindestens 10 Generationen laufen. Suche dann die Stellung, bei der die Neutronenzahl über 10 Generationen **ungefähr gleich bleibt**.',
        zh: '把控制棒**全部插入**，再让它至少运行 10 代。然后找出使中子数在 10 代中**大致保持不变**的位置。',
        en: 'Push the control rods **fully in** and again let at least 10 generations run. Then find the position at which the number of neutrons stays **roughly the same** over 10 generations.'
      },
      goal: s => s.seen.includes('ch|in|die') && s.seen.includes('ch|half|steady'),
      done: {
        de: 'Ganz eingefahren: k = 0,70 – die Kettenreaktion erlischt (**unterkritisch**). Halb eingefahren: k = 1,00 – jede Spaltung löst im Mittel genau eine neue aus, die Leistung bleibt konstant (**kritisch**). So wird ein Kernkraftwerk betrieben. Damit langsame Neutronen U-235 gut spalten, bremst ein [[moderator]] (meist Wasser) die schnellen Spaltneutronen ab. Die Zahl schwankt von Generation zu Generation etwas, weil jede einzelne Spaltung zufällig ist.',
        zh: '全部插入：k = 0.70——链式反应熄灭（**次临界**）。插入一半：k = 1.00——平均每次裂变恰好引起一次新的裂变，功率保持不变（**临界**）。核电站就是这样运行的。为了让慢中子更容易使 U-235 裂变，用[[moderator]]（通常是水）使裂变产生的快中子减速。由于每一次裂变都是随机的，中子数在各代之间会有些波动。',
        en: 'Fully in: k = 0.70 – the chain reaction dies out (**subcritical**). Half in: k = 1.00 – on average each fission triggers exactly one new one, and the power stays constant (**critical**). This is how a nuclear power station is run. So that slow neutrons split U-235 well, a [[moderator]] (usually water) slows down the fast fission neutrons. The number fluctuates a little from generation to generation, because every single fission is random.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'curve', modes: ['curve'], nuc: 'Fe-56', nucs: ['H-2', 'He-4', 'C-12', 'O-16', 'Fe-56', 'Ni-62', 'Kr-92', 'Ba-141', 'U-235'], rx: 'none', records: [], locked: [] },
      text: {
        de: 'Woher kommt die Energie? Das Diagramm zeigt für verschiedene Kerne die **Bindungsenergie pro Nukleon** (Proton oder Neutron): wie fest jedes Teilchen im Kern gebunden ist. Mehr dazu in der nächsten Lektion.\n\nLass dir nacheinander die **Spaltung** und die **Fusion** als Pfeile anzeigen.',
        zh: '能量从哪里来？图中给出了各种原子核的**比结合能**（每个核子——质子或中子——的结合能）：它表示每个粒子在核中被束缚得有多紧。下一课会详细讲。\n\n依次显示**裂变**和**聚变**的箭头。',
        en: 'Where does the energy come from? The diagram shows the **binding energy per nucleon** (proton or neutron) for various nuclei: how tightly each particle is bound in the nucleus. More about this in the next lesson.\n\nShow the **fission** and then the **fusion** as arrows.'
      },
      goal: s => s.seen.includes('rx|fission') && s.seen.includes('rx|fusion'),
      done: {
        de: 'Beide Pfeile zeigen **nach oben**: Die Produkte sind fester gebunden als die Ausgangskerne, und die Differenz wird frei. Schwere Kerne (Uran) gewinnen Energie durch **Spaltung**, leichte Kerne (Wasserstoff) durch Verschmelzung – [[kernfusion]]:\n\n<span class="formula">H-2 + H-3 → He-4 + n + 17,6 MeV</span>\n\nDas Maximum der Kurve liegt bei Eisen und Nickel. Von dort aus lässt sich weder durch Spaltung noch durch Fusion Energie gewinnen.',
        zh: '两组箭头都**向上**：产物比原来的原子核结合得更紧，差值被释放出来。重核（铀）通过**裂变**释放能量，轻核（氢）通过聚合——[[kernfusion]]——释放能量：\n\n<span class="formula">H-2 + H-3 → He-4 + n + 17.6 MeV</span>\n\n曲线的最高点在铁和镍附近。从那里出发，无论裂变还是聚变都不能释放能量。',
        en: 'Both sets of arrows point **upwards**: the products are more tightly bound than the starting nuclei, and the difference is released. Heavy nuclei (uranium) gain energy by **fission**, light nuclei (hydrogen) by joining together – [[kernfusion]]:\n\n<span class="formula">H-2 + H-3 → He-4 + n + 17.6 MeV</span>\n\nThe maximum of the curve lies at iron and nickel. From there, no energy can be gained by either fission or fusion.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['nuc', 'rx', 'record'] },
      text: {
        de: 'Die Spaltung U-235 + n → Ba-141 + Kr-92 + 3 n liefert sofort etwa 173 MeV (236 beteiligte Nukleonen), die Fusion H-2 + H-3 → He-4 + n liefert 17,6 MeV (5 beteiligte Nukleonen). Welche Reaktion setzt **pro beteiligtem Nukleon** mehr Energie frei?',
        zh: '裂变 U-235 + n → Ba-141 + Kr-92 + 3 n 立即释放约 173 MeV（参与的核子有 236 个），聚变 H-2 + H-3 → He-4 + n 释放 17.6 MeV（参与的核子有 5 个）。**按每个参与的核子计算**，哪种反应释放的能量更多？',
        en: 'The fission U-235 + n → Ba-141 + Kr-92 + 3 n releases about 173 MeV at once (236 nucleons involved), the fusion H-2 + H-3 → He-4 + n releases 17.6 MeV (5 nucleons involved). Which reaction releases more energy **per nucleon involved**?'
      },
      options: [
        { de: 'die Fusion (etwa 3,5 MeV pro Nukleon)', zh: '聚变（每个核子约 3.5 MeV）', en: 'the fusion (about 3.5 MeV per nucleon)' },
        { de: 'die Spaltung (etwa 0,7 MeV pro Nukleon)', zh: '裂变（每个核子约 0.7 MeV）', en: 'the fission (about 0.7 MeV per nucleon)' },
        { de: 'beide gleich viel', zh: '两者一样多', en: 'both the same' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '17,6 MeV / 5 ≈ 3,5 MeV pro Nukleon gegen 173 MeV / 236 ≈ 0,7 MeV. Fusion ist pro Masse viel ergiebiger. In der Sonne verschmelzen in jeder Sekunde rund 600 Millionen Tonnen Wasserstoff zu Helium. Auf der Erde ist kontrollierte Fusion sehr schwer, weil die positiv geladenen Kerne sich abstoßen: Man braucht über 100 Millionen Grad.\n\n**Zusammenfassung**\n\n<ul><li>[[kernspaltung]]: U-235 + langsames Neutron → zwei mittelschwere Kerne + 2–3 Neutronen + etwa 200 MeV.</li><li>[[kettenreaktion]]: k > 1 überkritisch, k = 1 kritisch (Reaktor), k < 1 unterkritisch. Steuerstäbe regeln k, ein Moderator bremst die Neutronen.</li><li>[[kernfusion]]: leichte Kerne verschmelzen (Sonne, Fusionsforschung).</li><li>Energie wird frei, wenn die Produkte fester gebunden sind – Maximum bei Fe/Ni.</li></ul>',
        zh: '17.6 MeV ÷ 5 ≈ 每个核子 3.5 MeV，而 173 MeV ÷ 236 ≈ 0.7 MeV。按质量计算，聚变释放的能量多得多。在太阳中，每秒约有 6 亿吨氢聚变成氦。在地球上实现可控核聚变非常困难，因为带正电的原子核相互排斥：需要超过 1 亿度的高温。\n\n**小结**\n\n<ul><li>[[kernspaltung]]：U-235 + 慢中子 → 两个中等质量的原子核 + 2～3 个中子 + 约 200 MeV。</li><li>[[kettenreaktion]]：k > 1 超临界，k = 1 临界（反应堆），k < 1 次临界。控制棒调节 k，慢化剂使中子减速。</li><li>[[kernfusion]]：轻核聚合（太阳、核聚变研究）。</li><li>产物结合得更紧时就会释放能量——最高点在铁 / 镍附近。</li></ul>',
        en: '17.6 MeV ÷ 5 ≈ 3.5 MeV per nucleon against 173 MeV ÷ 236 ≈ 0.7 MeV. Per mass, fusion is much more productive. In the Sun about 600 million tonnes of hydrogen fuse into helium every second. Controlled fusion on Earth is very hard, because the positively charged nuclei repel each other: you need over 100 million degrees.\n\n**Summary**\n\n<ul><li>[[kernspaltung]]: U-235 + slow neutron → two medium-sized nuclei + 2–3 neutrons + about 200 MeV.</li><li>[[kettenreaktion]]: k > 1 supercritical, k = 1 critical (reactor), k < 1 subcritical. Control rods set k, a moderator slows the neutrons down.</li><li>[[kernfusion]]: light nuclei join together (Sun, fusion research).</li><li>Energy is released when the products are more tightly bound – maximum at Fe/Ni.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Reaktor soll mit konstanter Leistung laufen. Welcher Multiplikationsfaktor ist nötig?', zh: '要使反应堆以恒定功率运行，增殖系数应为多少？', en: 'A reactor is to run at constant power. Which multiplication factor is needed?' },
          options: [{ de: 'k = 1', zh: 'k = 1', en: 'k = 1' }, { de: 'k = 2', zh: 'k = 2', en: 'k = 2' }, { de: 'k = 0', zh: 'k = 0', en: 'k = 0' }],
          answer: 0,
          explain: { de: 'Bei k = 1 löst jede Spaltung im Mittel genau eine neue aus: Die Zahl der Spaltungen pro Sekunde und damit die Leistung bleibt gleich. Bei k = 2 wüchse sie lawinenartig, bei k = 0 bräche die Kettenreaktion sofort ab.', zh: 'k = 1 时，每次裂变平均恰好引发一次新的裂变：每秒的裂变次数不变，功率也就不变。k = 2 时会雪崩式增长，k = 0 时链式反应会立即停止。', en: 'With k = 1 each fission triggers on average exactly one new one: the number of fissions per second, and so the power, stays the same. With k = 2 it would grow like an avalanche, with k = 0 the chain reaction would stop at once.' }
        },
        {
          q: { de: 'Was tun die Steuerstäbe in einem Kernreaktor?', zh: '核反应堆中的控制棒起什么作用？', en: 'What do the control rods in a nuclear reactor do?' },
          options: [{ de: 'Sie fangen Neutronen ein und verringern so k.', zh: '它们吸收中子，从而减小 k。', en: 'They capture neutrons and so reduce k.' }, { de: 'Sie liefern zusätzliche Neutronen.', zh: '它们提供额外的中子。', en: 'They supply extra neutrons.' }, { de: 'Sie kühlen den Reaktor mit Wasser.', zh: '它们用水冷却反应堆。', en: 'They cool the reactor with water.' }],
          answer: 0,
          explain: { de: 'Steuerstäbe aus Bor oder Cadmium fangen Neutronen ein. Je weiter sie eingefahren sind, desto kleiner ist k. Neue Neutronen liefern sie nicht, und gekühlt wird der Reaktor durch das Kühlwasser.', zh: '硼或镉制成的控制棒会俘获中子。插得越深，k 就越小。它们不会提供新的中子，反应堆是靠冷却水冷却的。', en: 'Control rods made of boron or cadmium capture neutrons. The further they are pushed in, the smaller k becomes. They do not supply neutrons, and the reactor is cooled by the cooling water.' }
        },
        {
          q: { de: 'Warum kann man aus Eisenkernen weder durch Spaltung noch durch Fusion Energie gewinnen?', zh: '为什么铁原子核无论裂变还是聚变都不能释放能量？', en: 'Why can no energy be gained from iron nuclei by either fission or fusion?' },
          options: [{ de: 'Eisen liegt nahe am Maximum der Bindungsenergie pro Nukleon.', zh: '铁的比结合能接近最大值。', en: 'Iron lies near the maximum of the binding energy per nucleon.' }, { de: 'Eisen ist nicht radioaktiv.', zh: '铁没有放射性。', en: 'Iron is not radioactive.' }, { de: 'Eisenkerne sind zu klein.', zh: '铁原子核太小了。', en: 'Iron nuclei are too small.' }],
          answer: 0,
          explain: { de: 'Energie wird nur frei, wenn die Produkte fester gebunden sind als die Ausgangskerne. Eisen (8,79 MeV pro Nukleon) liegt fast ganz oben auf der Kurve: Bruchstücke von Eisen und verschmolzene Eisenkerne wären beide weniger fest gebunden.', zh: '只有当产物比原来的原子核结合得更牢固时才会释放能量。铁（每个核子 8.79 MeV）几乎位于曲线的最高处：铁裂变成的碎片和铁聚变成的原子核，结合得都不如铁牢固。', en: 'Energy is only released if the products are more tightly bound than the starting nuclei. Iron (8.79 MeV per nucleon) is almost at the top of the curve: fragments of iron and fused iron nuclei would both be less tightly bound.' }
        }
      ]
    }
  ]
});
