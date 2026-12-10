/* C-D12 · Eliminierung: E1 und E2 / 消除反应：E1 与 E2 / Elimination: E1 and E2 */
Lab.lesson({
  id: 'C-D12',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'e2', schemes: ['e2', 'e1'] }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'e2', schemes: ['e2', 'e1'], f: 0, reset: true, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Ein Halogenalkan kann mit OH⁻ nicht nur einen Alkohol bilden. Es kann auch ein Molekül HBr verlieren: Das Br-Atom verlässt das eine C-Atom, ein H-Atom das **benachbarte** C-Atom – und zwischen beiden entsteht eine C=C-Doppelbindung.\n\n<span class="formula">CH₃–CH₂Br + OH⁻ → CH₂=CH₂ + H₂O + Br⁻</span>\n\nAus einem gesättigten Molekül wird ein ungesättigtes: eine **[[eliminierung]]**. Sie ist die Umkehrung der Addition.',
        zh: '卤代烷与 OH⁻ 反应不只能生成醇。它也可以失去一分子 HBr：Br 原子离开一个 C 原子，一个 H 原子离开**相邻的** C 原子——两者之间形成 C=C 双键。\n\n<span class="formula">CH₃–CH₂Br + OH⁻ → CH₂=CH₂ + H₂O + Br⁻</span>\n\n饱和分子变成了不饱和分子：这是**[[eliminierung]]**。它是加成反应的逆过程。',
        en: 'A halogenoalkane does not only form an alcohol with OH⁻. It can also lose a molecule of HBr: the Br atom leaves one C atom, an H atom leaves the **neighbouring** C atom – and a C=C double bond forms between them.\n\n<span class="formula">CH₃–CH₂Br + OH⁻ → CH₂=CH₂ + H₂O + Br⁻</span>\n\nA saturated molecule becomes an unsaturated one: an **[[eliminierung]]**. It is the reverse of addition.'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'e2', schemes: ['e2', 'e1'], f: 0, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Drehe das Modell: Das obere C-Atom trägt drei H-Atome. Bei der E2-Reaktion reißt das OH⁻ eines davon ab, während gleichzeitig das Br⁻ geht. Welches H-Atom ist in der gezeigten Anordnung dafür richtig gestellt?',
        zh: '旋转模型：上方的 C 原子带有三个 H 原子。在 E2 反应中，OH⁻ 夺去其中一个，同时 Br⁻ 离开。在图示的构象中，哪个 H 原子的位置合适？',
        en: 'Turn the model: the upper C atom carries three H atoms. In the E2 reaction the OH⁻ pulls one of them off while the Br⁻ leaves at the same time. In the arrangement shown, which H atom is placed right for this?'
      },
      options: [
        { de: 'das H-Atom, das genau in die Gegenrichtung des Br zeigt', zh: '指向与 Br 正好相反方向的 H 原子', en: 'the H atom pointing exactly the opposite way to the Br' },
        { de: 'eines der beiden H-Atome, die schräg zur Seite des Br zeigen', zh: '斜指向 Br 一侧的两个 H 原子之一', en: 'one of the two H atoms pointing slantwise towards the Br side' },
        { de: 'jedes der drei gleich gut – die Lage spielt keine Rolle', zh: '三个都一样——位置无关紧要', en: 'any of the three equally well – the position does not matter' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { scheme: 'e2', schemes: ['e2', 'e1'], f: 0, noArrows: false, locked: ['scheme'] },
      text: {
        de: 'Schalte die E2-Reaktion bis zu den Produkten durch. Verfolge die drei Pfeile.',
        zh: '把 E2 反应一直点到产物。跟踪三个箭头。',
        en: 'Step the E2 reaction through to the products. Follow the three arrows.'
      },
      goal: s => s.seen.includes('e2:2'),
      done: {
        de: 'Das OH⁻ wirkt hier als **Base**: Es nimmt ein H⁺ auf. Das Elektronenpaar der C–H-Bindung klappt zwischen die beiden C-Atome und bildet die π-Bindung, gleichzeitig nimmt das Br sein Bindungselektronenpaar mit.\n\nDas gelingt am besten, wenn H und Br in einer Ebene genau gegenüber stehen (**anti-periplanar**): Dann liegen die beiden Orbitale, aus denen die π-Bindung wird, parallel.\n\nAlles geschieht in **einem** Schritt mit zwei Teilchen: v = k · c(R–Br) · c(OH⁻) – **E2** (bimolekular).',
        zh: '这里 OH⁻ 起**碱**的作用：它接受一个 H⁺。C–H 键的电子对翻转到两个 C 原子之间形成 π 键，同时 Br 带着它的成键电子对离开。\n\n当 H 和 Br 在同一平面内正好相对（**反式共平面**）时，反应最容易：这时将要形成 π 键的两个轨道互相平行。\n\n一切在**一步**中完成，有两个粒子参与：v = k · c(R–Br) · c(OH⁻)——**E2**（双分子）。',
        en: 'Here the OH⁻ acts as a **base**: it takes up an H⁺. The electron pair of the C–H bond swings in between the two C atoms and forms the π bond, while the Br takes its bonding pair with it.\n\nThis works best when H and Br stand exactly opposite each other in one plane (**anti-periplanar**): then the two orbitals that become the π bond lie parallel.\n\nEverything happens in **one** step with two particles: v = k · c(R–Br) · c(OH⁻) – **E2** (bimolecular).'
      }
    },
    {
      type: 'explain',
      sim: { scheme: 'e1', schemes: ['e2', 'e1'], f: 0, noArrows: false, locked: ['nav', 'scheme'] },
      text: {
        de: 'Bei tert-Butylbromid (CH₃)₃C–Br in Wasser – ohne starke Base – läuft es anders. Wie bei der SN1-Reaktion löst sich zuerst das Br⁻ ab, und ein ebenes **Carbokation** (CH₃)₃C⁺ entsteht.\n\nDieses Kation kann von Wasser angegriffen werden (SN1 → Alkohol). Es kann aber auch ein H⁺ von einem Nachbar-C-Atom verlieren.',
        zh: '叔丁基溴 (CH₃)₃C–Br 在水中——没有强碱时——反应方式不同。和 SN1 反应一样，Br⁻ 先离去，生成平面形的**碳正离子** (CH₃)₃C⁺。\n\n这个阳离子可以受到水的进攻（SN1 → 醇）。但它也可以从相邻的 C 原子上失去一个 H⁺。',
        en: 'With tert-butyl bromide (CH₃)₃C–Br in water – without a strong base – it goes differently. As in the SN1 reaction the Br⁻ leaves first, and a flat **carbocation** (CH₃)₃C⁺ forms.\n\nThis cation can be attacked by water (SN1 → alcohol). But it can also lose an H⁺ from a neighbouring C atom.'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'e1', schemes: ['e2', 'e1'], f: 0, locked: ['scheme'] },
      text: {
        de: 'Schalte die E1-Reaktion bis zu den Produkten durch.',
        zh: '把 E1 反应一直点到产物。',
        en: 'Step the E1 reaction through to the products.'
      },
      goal: s => s.seen.includes('e1:2'),
      done: {
        de: 'Ein Wasser-Molekül nimmt ein H⁺ von einer Methylgruppe auf (H₃O⁺ entsteht). Das Elektronenpaar der C–H-Bindung bildet die Doppelbindung zum C⁺: **2-Methylpropen**.\n\nDer langsame Schritt ist wieder das Ablösen des Br⁻ – daran ist nur **ein** Teilchen beteiligt: v = k · c(R–Br) – **E1** (monomolekular). E1 und SN1 laufen nebeneinander ab, weil beide über dasselbe Carbokation gehen.\n\nKönnen mehrere Alkene entstehen, bildet sich meist bevorzugt das, dessen Doppelbindung die meisten Alkylgruppen trägt (**Saytzeff-Regel**).',
        zh: '一个水分子从一个甲基上接受 H⁺（生成 H₃O⁺）。C–H 键的电子对与 C⁺ 形成双键：生成**2-甲基丙烯**。\n\n慢的一步仍是 Br⁻ 的离去——只有**一个**粒子参与：v = k · c(R–Br)——**E1**（单分子）。E1 和 SN1 同时进行，因为两者经过同一个碳正离子。\n\n如果可能生成几种烯烃，通常优先生成双键上连有最多烷基的那一种（**扎依采夫规则**）。',
        en: 'A water molecule takes an H⁺ from a methyl group (H₃O⁺ forms). The electron pair of the C–H bond forms the double bond to the C⁺: **2-methylpropene**.\n\nThe slow step is again the loss of Br⁻ – only **one** particle takes part in it: v = k · c(R–Br) – **E1** (unimolecular). E1 and SN1 run side by side, because both go through the same carbocation.\n\nIf several alkenes can form, the one whose double bond carries the most alkyl groups usually forms preferentially (**Zaitsev’s rule**).'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'e1', schemes: ['e2', 'e1'], f: 2, reset: true, locked: [] },
      text: {
        de: 'Vergleiche: Wechsle zwischen E2 und E1 und schalte jeweils bis Schritt 2.',
        zh: '比较一下：在 E2 和 E1 之间切换，分别点到第 2 步。',
        en: 'Compare: switch between E2 and E1 and step to step 2 in each.'
      },
      goal: s => s.seen.includes('e2:1') && s.seen.includes('e1:1'),
      done: {
        de: '**E2:** ein Schritt, ein Übergangszustand, in dem C–H und C–Br gleichzeitig brechen. Braucht eine starke Base.\n\n**E1:** zwei Schritte über ein Carbokation; die Base (hier Wasser) kann schwach sein. Typisch für tertiäre Halogenalkane.\n\nBei beiden Wegen verlässt ein H-Atom das Nachbar-C-Atom des C–Br – darum heißt die Reaktion auch **β-Eliminierung**.',
        zh: '**E2：**一步，经过一个过渡态，C–H 键和 C–Br 键同时断裂。需要强碱。\n\n**E1：**两步，经过碳正离子；碱（这里是水）可以很弱。典型的是叔卤代烷。\n\n两条途径中，H 原子都离开与 C–Br 相邻的 C 原子——所以这种反应也叫**β-消除**。',
        en: '**E2:** one step, one transition state in which C–H and C–Br break at the same time. Needs a strong base.\n\n**E1:** two steps via a carbocation; the base (here water) can be weak. Typical of tertiary halogenoalkanes.\n\nIn both routes an H atom leaves the C atom next to the C–Br – which is why the reaction is also called **β-elimination**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Rolle spielt das OH⁻ bei der E2-Reaktion?', zh: '在 E2 反应中 OH⁻ 起什么作用？', en: 'What role does the OH⁻ play in the E2 reaction?' },
          options: [{ de: 'Base: Es nimmt ein H⁺ auf.', zh: '碱：它接受一个 H⁺。', en: 'Base: it takes up an H⁺.' }, { de: 'Nukleophil: Es bindet an das C-Atom mit dem Br.', zh: '亲核试剂：它与连着 Br 的 C 原子成键。', en: 'Nucleophile: it bonds to the C atom carrying the Br.' }, { de: 'Katalysator: Es wird zurückgebildet.', zh: '催化剂：它会重新生成。', en: 'Catalyst: it is re-formed.' }],
          answer: 0,
          explain: { de: 'Das OH⁻ holt sich ein H⁺ vom Nachbar-C-Atom und wird zu H₂O. Es wird also verbraucht und bindet nicht an Kohlenstoff.', zh: 'OH⁻ 从相邻的 C 原子上夺取一个 H⁺，变成 H₂O。因此它被消耗了，也不与碳成键。', en: 'The OH⁻ takes an H⁺ from the neighbouring C atom and becomes H₂O. So it is used up and does not bond to carbon.' }
        },
        {
          q: { de: 'Welche Reaktion verläuft über ein Carbokation?', zh: '哪种反应经过碳正离子？', en: 'Which reaction goes through a carbocation?' },
          options: [{ de: 'E1', zh: 'E1', en: 'E1' }, { de: 'E2', zh: 'E2', en: 'E2' }, { de: 'beide', zh: '两者都是', en: 'both' }],
          answer: 0,
          explain: { de: 'Bei E1 löst sich zuerst das Br⁻ ab, das Carbokation ist eine echte Zwischenstufe. Bei E2 brechen C–H und C–Br im selben Schritt – es gibt keine Zwischenstufe.', zh: '在 E1 中 Br⁻ 先离去，碳正离子是真正的中间体。在 E2 中 C–H 键和 C–Br 键在同一步断裂——没有中间体。', en: 'In E1 the Br⁻ leaves first, and the carbocation is a real intermediate. In E2, C–H and C–Br break in the same step – there is no intermediate.' }
        },
        {
          q: { de: '2-Brom-2-methylbutan, (CH₃)₂CBr–CH₂–CH₃, reagiert in Wasser nach E1. Welches Alken entsteht hauptsächlich?', zh: '2-溴-2-甲基丁烷 (CH₃)₂CBr–CH₂–CH₃ 在水中按 E1 反应。主要生成哪种烯烃？', en: '2-bromo-2-methylbutane, (CH₃)₂CBr–CH₂–CH₃, reacts in water by E1. Which alkene forms mainly?' },
          options: [{ de: '2-Methylbut-2-en, (CH₃)₂C=CH–CH₃', zh: '2-甲基-2-丁烯 (CH₃)₂C=CH–CH₃', en: '2-methylbut-2-ene, (CH₃)₂C=CH–CH₃' }, { de: '2-Methylbut-1-en, CH₂=C(CH₃)–CH₂–CH₃', zh: '2-甲基-1-丁烯 CH₂=C(CH₃)–CH₂–CH₃', en: '2-methylbut-1-ene, CH₂=C(CH₃)–CH₂–CH₃' }, { de: 'beide in genau gleicher Menge', zh: '两者生成的量完全相同', en: 'both in exactly equal amounts' }],
          answer: 0,
          explain: { de: 'Saytzeff-Regel: Bevorzugt entsteht das höher substituierte Alken. Bei 2-Methylbut-2-en trägt die Doppelbindung drei Alkylgruppen, bei 2-Methylbut-1-en nur zwei.', zh: '扎依采夫规则：优先生成取代程度更高的烯烃。2-甲基-2-丁烯的双键上有三个烷基，而 2-甲基-1-丁烯只有两个。', en: 'Zaitsev’s rule: the more highly substituted alkene forms preferentially. In 2-methylbut-2-ene the double bond carries three alkyl groups, in 2-methylbut-1-ene only two.' }
        }
      ]
    }
  ]
});
