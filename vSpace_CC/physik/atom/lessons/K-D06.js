/* K-D06 · Das Tröpfchenmodell des Atomkerns / 原子核的液滴模型 / The liquid-drop model of the nucleus */
Lab.lesson({
  id: 'K-D06',
  requires: [{ src: 'sims/nuclide3d.js', module: true }],
  sim: () => Sims.nuclide3d({ mode: 'drop', A: 56, surf: false, coul: false, asym: false, pair: false }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'drop', A: 56, surf: true, coul: false, asym: false, pair: false, locked: ['A', 'surf', 'coul', 'asym', 'pair'] },
      text: {
        de: 'Atomkerne verhalten sich in vielem wie ein Wassertropfen: Ihre Dichte ist bei fast allen Kernen gleich, das Volumen wächst proportional zur Zahl A der Nukleonen, der Radius also mit ∛A. Die starke Kernkraft hat nur eine sehr kurze Reichweite: Jedes Nukleon wird nur von seinen direkten Nachbarn festgehalten.\n\nAus diesem [[troepfchenmodell|Tröpfchenmodell]] folgt eine Formel für die Bindungsenergie B (Weizsäcker, 1935). Hier baust du sie Term für Term auf. Die hellen Kugeln sind Nukleonen an der Oberfläche: Ihnen fehlen Nachbarn.',
        zh: '原子核在很多方面像一滴水：几乎所有原子核的密度都相同，体积与核子数 A 成正比，所以半径与 ∛A 成正比。强核力的作用距离很短：每个核子只被紧邻的核子吸引。\n\n由这个[[troepfchenmodell|液滴模型]]可以得到一个结合能 B 的公式（魏茨泽克，1935 年）。在这里你将逐项把它建立起来。浅色的球是位于表面的核子：它们缺少相邻核子。',
        en: 'In many ways atomic nuclei behave like a drop of water: their density is the same for almost all nuclei, the volume grows in proportion to the number A of nucleons, so the radius grows with ∛A. The strong nuclear force has a very short range: each nucleon is held only by its direct neighbours.\n\nThis [[troepfchenmodell|liquid-drop model]] leads to a formula for the binding energy B (Weizsäcker, 1935). Here you build it up term by term. The light balls are nucleons on the surface: they lack neighbours.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'drop', A: 56, surf: false, coul: false, asym: false, pair: false, reset: true, locked: ['surf', 'coul', 'asym', 'pair'] },
      text: {
        de: 'Zunächst nur der **Volumenterm**: Jedes Nukleon trägt gleich viel zur Bindung bei. Verändere A und beobachte B/A, die Bindungsenergie pro Nukleon.',
        zh: '先只看**体积项**：每个核子对结合能的贡献相同。改变 A，观察比结合能 B/A（每个核子的结合能）。',
        en: 'First only the **volume term**: every nucleon contributes the same amount to the binding. Change A and watch B/A, the binding energy per nucleon.'
      },
      goal: s => s.seen.filter(x => /^d:\d+:V$/.test(x)).length >= 2,
      done: {
        de: 'B/A = 15,75 MeV, ganz gleich wie groß der Kern ist: B = a_V · A. Das ist die Folge der kurzen Reichweite – ein Nukleon „spürt" nur seine Nachbarn, egal wie viele weitere es im Kern gibt. Die Messwerte (Kreise) liegen aber nur bei etwa 8 MeV: Es fehlt noch etwas.',
        zh: '无论核多大，B/A = 15.75 MeV：B = a_V · A。这是短程力的结果——一个核子只“感受”到它的邻居，与核中还有多少其他核子无关。但实测值（圆圈）只有约 8 MeV：还缺了些什么。',
        en: 'B/A = 15.75 MeV, no matter how big the nucleus is: B = a_V · A. This follows from the short range – a nucleon only "feels" its neighbours, however many others there are in the nucleus. The measured values (circles), however, are only about 8 MeV: something is still missing.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'drop', A: 56, surf: false, coul: false, asym: false, pair: false, hide: true, locked: ['A', 'surf', 'coul', 'asym', 'pair'] },
      text: {
        de: 'Nukleonen an der Oberfläche haben weniger Nachbarn und sind deshalb schwächer gebunden. Dieser **Oberflächenterm** verringert B/A. Bei welchen Kernen am stärksten?',
        zh: '表面上的核子邻居较少，因此结合得较弱。这个**表面项**使 B/A 减小。对哪类核影响最大？',
        en: 'Nucleons on the surface have fewer neighbours and are therefore bound less strongly. This **surface term** lowers B/A. For which nuclei the most?'
      },
      options: [
        { de: 'bei kleinen Kernen', zh: '小核', en: 'small nuclei' },
        { de: 'bei großen Kernen', zh: '大核', en: 'large nuclei' },
        { de: 'bei allen gleich stark', zh: '所有核都一样', en: 'equally for all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'drop', A: 56, surf: false, coul: false, asym: false, pair: false, reset: true, locked: ['coul', 'asym', 'pair'] },
      text: {
        de: 'Schalte den Oberflächenterm ein und vergleiche A = 20 mit A = 200.',
        zh: '打开表面项，比较 A = 20 与 A = 200。',
        en: 'Switch on the surface term and compare A = 20 with A = 200.'
      },
      goal: s => s.seen.includes('d:20:VS') && s.seen.includes('d:200:VS'),
      done: {
        de: 'Bei A = 20 liegen fast alle Nukleonen an der Oberfläche, B/A fällt auf 9,2 MeV. Bei A = 200 sind es nur noch etwa 60 %, B/A = 12,7 MeV. Wie bei einem Tropfen: Je kleiner, desto größer der Anteil der Oberfläche (die Oberfläche wächst mit A^(2/3), das Volumen mit A).',
        zh: 'A = 20 时几乎所有核子都在表面，B/A 降到 9.2 MeV。A = 200 时只有约 60 %，B/A = 12.7 MeV。和液滴一样：越小，表面所占比例越大（表面积随 A^(2/3) 增长，体积随 A 增长）。',
        en: 'At A = 20 almost all nucleons lie on the surface, B/A drops to 9.2 MeV. At A = 200 it is only about 60 %, B/A = 12.7 MeV. Just like a drop: the smaller it is, the larger the share of the surface (the surface grows with A^(2/3), the volume with A).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'drop', A: 56, surf: true, coul: false, asym: false, pair: false, reset: true, locked: ['surf', 'asym', 'pair'] },
      text: {
        de: 'Jetzt kommt die elektrische Abstoßung der Protonen dazu: Schalte den **Coulombterm** ein und sieh dir einen sehr schweren Kern (A = 238) an.',
        zh: '现在加入质子之间的电斥力：打开**库仑项**，看看一个很重的核（A = 238）。',
        en: 'Now add the electric repulsion of the protons: switch on the **Coulomb term** and look at a very heavy nucleus (A = 238).'
      },
      goal: s => s.seen.includes('d:238:VSC'),
      done: {
        de: 'B/A sinkt bei A = 238 von 12,9 auf 8,7 MeV. Die Abstoßung wirkt zwischen allen Protonenpaaren, ihr Beitrag wächst etwa mit Z²/∛A und schlägt bei schweren Kernen voll zu. Die Kurve hat jetzt ein Maximum.',
        zh: 'A = 238 时 B/A 从 12.9 MeV 降到 8.7 MeV。斥力存在于所有质子对之间，其贡献大约随 Z²/∛A 增长，在重核中影响最大。曲线现在出现了一个最大值。',
        en: 'At A = 238 B/A drops from 12.9 to 8.7 MeV. The repulsion acts between all pairs of protons; its contribution grows roughly with Z²/∛A and hits heavy nuclei hard. The curve now has a maximum.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'drop', A: 56, surf: true, coul: true, asym: false, pair: false, reset: true, locked: ['surf', 'coul'] },
      text: {
        de: 'Schalte zum Schluss den **Asymmetrieterm** (ungleich viele Protonen und Neutronen kosten Energie) und den **Paarungsterm** ein. Sieh dir dann Eisen an: A = 56.',
        zh: '最后打开**不对称项**（质子数与中子数不等会消耗能量）和**对能项**。然后看看铁：A = 56。',
        en: 'Finally switch on the **asymmetry term** (unequal numbers of protons and neutrons cost energy) and the **pairing term**. Then look at iron: A = 56.'
      },
      goal: s => s.seen.includes('d:56:VSCAP'),
      done: {
        de: 'Jetzt folgt die Kurve den Messwerten gut: B/A = 8,85 MeV bei A = 56, nahe am Maximum. Die vollständige Formel:\n\nB = a_V·A − a_S·A^(2/3) − a_C·Z(Z−1)/A^(1/3) − a_A·(N−Z)²/A ± δ\n\nNur bei den ganz leichten Kernen (z. B. ⁴He) weicht sie stark ab – so wenige Nukleonen sind kein „Tropfen" mehr.',
        zh: '现在曲线与实测值吻合得很好：A = 56 时 B/A = 8.85 MeV，接近最大值。完整公式为：\n\nB = a_V·A − a_S·A^(2/3) − a_C·Z(Z−1)/A^(1/3) − a_A·(N−Z)²/A ± δ\n\n只有极轻的核（例如 ⁴He）偏差很大——这么少的核子已经不能算是“液滴”了。',
        en: 'Now the curve follows the measured values well: B/A = 8.85 MeV at A = 56, close to the maximum. The complete formula:\n\nB = a_V·A − a_S·A^(2/3) − a_C·Z(Z−1)/A^(1/3) − a_A·(N−Z)²/A ± δ\n\nOnly for the very lightest nuclei (e.g. ⁴He) is it far off – so few nucleons are no longer a "drop".'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'drop', A: 56, surf: true, coul: true, asym: true, pair: true, locked: ['A', 'surf', 'coul', 'asym', 'pair'] },
      questions: [
        {
          q: { de: 'Warum wird sowohl bei der Fusion leichter Kerne als auch bei der Spaltung schwerer Kerne Energie frei?', zh: '为什么轻核聚变和重核裂变都会释放能量？', en: 'Why is energy released both in the fusion of light nuclei and in the fission of heavy nuclei?' },
          options: [{ de: 'Beide führen zu Kernen mit größerem B/A, also näher an das Maximum bei Eisen.', zh: '两者都生成 B/A 更大的核，即更接近铁附近的最大值。', en: 'Both lead to nuclei with larger B/A, i.e. closer to the maximum near iron.' }, { de: 'Weil dabei Neutronen frei werden.', zh: '因为过程中释放出中子。', en: 'Because neutrons are released.' }, { de: 'Weil die Masse der Kerne zunimmt.', zh: '因为核的质量增加了。', en: 'Because the mass of the nuclei increases.' }],
          answer: 0,
          explain: { de: 'Größere Bindungsenergie pro Nukleon heißt: Die Nukleonen sind fester gebunden, die Gesamtmasse ist kleiner – die Differenz wird als Energie frei.', zh: '比结合能越大，核子结合得越紧，总质量越小——差额以能量形式释放。', en: 'Larger binding energy per nucleon means the nucleons are more tightly bound and the total mass is smaller – the difference is released as energy.' }
        },
        {
          q: { de: 'Der Kernradius ist R ≈ 1,2 fm · ∛A. Wie viel größer ist der Radius eines Kerns mit A = 216 als der eines Kerns mit A = 27?', zh: '核半径 R ≈ 1.2 fm · ∛A。A = 216 的核的半径是 A = 27 的核的多少倍？', en: 'The nuclear radius is R ≈ 1.2 fm · ∛A. How much larger is the radius of a nucleus with A = 216 than that of one with A = 27?' },
          options: [{ de: '2-mal', zh: '2 倍', en: '2 times' }, { de: '8-mal', zh: '8 倍', en: '8 times' }, { de: '4-mal', zh: '4 倍', en: '4 times' }],
          answer: 0,
          explain: { de: '216 / 27 = 8, und ∛8 = 2. Das Volumen ist 8-mal so groß, der Radius nur doppelt.', zh: '216 / 27 = 8，∛8 = 2。体积是 8 倍，半径只是 2 倍。', en: '216 / 27 = 8, and ∛8 = 2. The volume is 8 times as large, the radius only twice.' }
        },
        {
          q: { de: 'Woran liegt es, dass der Volumenterm proportional zu A ist (und nicht zu A², wie bei einer Kraft zwischen allen Paaren)?', zh: '为什么体积项与 A 成正比（而不是像所有粒子对之间都有作用力那样与 A² 成正比）？', en: 'Why is the volume term proportional to A (and not to A², as for a force between all pairs)?' },
          options: [{ de: 'Die Kernkraft hat eine kurze Reichweite: Jedes Nukleon bindet sich nur an seine Nachbarn.', zh: '核力是短程力：每个核子只与它的邻居结合。', en: 'The nuclear force has a short range: each nucleon binds only to its neighbours.' }, { de: 'Die Kernkraft ist schwächer als die elektrische Kraft.', zh: '核力比电力弱。', en: 'The nuclear force is weaker than the electric force.' }, { de: 'Neutronen tragen nicht zur Bindung bei.', zh: '中子对结合没有贡献。', en: 'Neutrons do not contribute to the binding.' }],
          answer: 0,
          explain: { de: 'Das nennt man Sättigung. Die Coulombkraft dagegen reicht weit – deshalb wächst ihr Beitrag mit Z².', zh: '这叫饱和性。库仑力则是长程的——所以它的贡献随 Z² 增长。', en: 'This is called saturation. The Coulomb force, by contrast, has a long range – so its contribution grows with Z².' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'drop', A: 120, surf: true, coul: true, asym: true, pair: true },
      text: {
        de: '**Zusammenfassung**\n\n• Volumenterm: kurze Reichweite der Kernkraft → B ∝ A.\n• Oberflächenterm: Randnukleonen fehlen Nachbarn – trifft leichte Kerne am stärksten.\n• Coulombterm: Abstoßung aller Protonen – trifft schwere Kerne am stärksten.\n• Asymmetrie- und Paarungsterm: Kerne mögen N ≈ Z und gerade Zahlen.\n• Ergebnis: B/A hat bei A ≈ 60 ein Maximum – Fusion und Spaltung setzen Energie frei.',
        zh: '**小结**\n\n• 体积项：核力是短程力 → B ∝ A。\n• 表面项：边缘的核子缺少邻居——对轻核影响最大。\n• 库仑项：所有质子相互排斥——对重核影响最大。\n• 不对称项和对能项：核“喜欢”N ≈ Z 和偶数。\n• 结果：B/A 在 A ≈ 60 处有最大值——聚变和裂变都能释放能量。',
        en: '**Summary**\n\n• Volume term: short range of the nuclear force → B ∝ A.\n• Surface term: edge nucleons lack neighbours – hits light nuclei hardest.\n• Coulomb term: repulsion of all protons – hits heavy nuclei hardest.\n• Asymmetry and pairing terms: nuclei prefer N ≈ Z and even numbers.\n• Result: B/A has a maximum near A ≈ 60 – fusion and fission release energy.'
      }
    }
  ]
});
