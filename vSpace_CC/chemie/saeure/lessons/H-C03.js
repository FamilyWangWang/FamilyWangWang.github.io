/* H-C03 · Säuren und Basen nach Brønsted: Protonen wandern / 布朗斯特酸碱理论：质子的转移 / Brønsted acids and bases: protons on the move */
Lab.lesson({
  id: 'H-C03',
  requires: [{ src: 'sims/prot3d.js', module: true }],
  sim: () => Sims.prot3d({ rx: 'hcl_w' }),
  steps: [
    {
      type: 'explain',
      sim: { rx: 'hcl_w', done: false, pairs: false, reset: true, locked: ['rx', 'run', 'pairs'] },
      text: {
        de: 'Chlorwasserstoff HCl ist ein Gas aus Molekülen. Leitet man es in Wasser, entsteht Salzsäure: Die Lösung leitet den Strom und färbt Universalindikator rot. Es müssen also Ionen entstanden sein – aber woher?\n\nJohannes Brønsted beschrieb 1923 Säuren und Basen über **Protonen**: Ein [[proton]] H⁺ ist ein Wasserstoffatom ohne sein Elektron.\n\n<ul><li>Eine **Säure** gibt ein Proton ab: [[protonendonator]].</li><li>Eine **Base** nimmt ein Proton auf: [[protonenakzeptor]]. Dazu braucht sie ein **freies Elektronenpaar**.</li></ul>',
        zh: '氯化氢 HCl 是由分子组成的气体。把它通入水中就得到盐酸：溶液能导电，并使广泛 pH 试纸变红。因此一定生成了离子——但离子是从哪里来的？\n\n1923 年，布朗斯特用**质子**来描述酸和碱：[[proton]] H⁺ 就是失去了电子的氢原子。\n\n<ul><li>**酸**给出一个质子：[[protonendonator]]。</li><li>**碱**接受一个质子：[[protonenakzeptor]]。为此它需要一对**孤电子对**。</li></ul>',
        en: 'Hydrogen chloride HCl is a gas made of molecules. Passed into water it gives hydrochloric acid: the solution conducts electricity and turns universal indicator red. So ions must have formed – but where from?\n\nIn 1923 Johannes Brønsted described acids and bases in terms of **protons**: a [[proton]] H⁺ is a hydrogen atom without its electron.\n\n<ul><li>An **acid** gives away a proton: [[protonendonator]].</li><li>A **base** takes up a proton: [[protonenakzeptor]]. For this it needs a **lone pair** of electrons.</li></ul>'
      }
    },
    {
      type: 'task',
      sim: { rx: 'hcl_w', done: false, pairs: false, locked: ['rx', 'pairs'] },
      text: {
        de: 'Lass das HCl-Molekül sein Proton an das Wassermolekül abgeben. Achte darauf, wo das Elektronenpaar der H–Cl-Bindung bleibt.',
        zh: '让 HCl 分子把它的质子交给水分子。注意 H–Cl 键的电子对留在了哪里。',
        en: 'Let the HCl molecule give its proton to the water molecule. Watch where the electron pair of the H–Cl bond stays.'
      },
      goal: s => s.seen.includes('run:hcl_w'),
      done: {
        de: 'Das Proton wandert **ohne Elektron** zum freien Elektronenpaar des Sauerstoffs. Das Bindungselektronenpaar bleibt beim Chlor:\n\nHCl + H₂O → Cl⁻ + H₃O⁺\n\nEs entstehen ein Chlorid-Ion und ein [[oxonium]] H₃O⁺. Das Oxonium-Ion ist für die saure Wirkung aller sauren Lösungen verantwortlich.',
        zh: '质子**不带电子**地移向氧原子的孤电子对。成键电子对留在氯原子上：\n\nHCl + H₂O → Cl⁻ + H₃O⁺\n\n生成了氯离子和[[oxonium]] H₃O⁺。所有酸性溶液的酸性都来自水合氢离子。',
        en: 'The proton moves **without an electron** to the lone pair of the oxygen. The bonding pair stays with the chlorine:\n\nHCl + H₂O → Cl⁻ + H₃O⁺\n\nA chloride ion and an [[oxonium]] H₃O⁺ form. The hydronium ion is responsible for the acidic behaviour of all acidic solutions.'
      }
    },
    {
      type: 'predict',
      sim: { rx: 'w_nh3', done: false, pairs: false, locked: ['rx', 'run', 'pairs'] },
      text: {
        de: 'Ammoniak NH₃ löst sich in Wasser; die Lösung färbt Universalindikator blau. Das N-Atom hat ein freies Elektronenpaar, das O-Atom zwei. Welche Rolle spielt das **Wasser** in dieser Reaktion?',
        zh: '氨 NH₃ 溶于水，溶液使广泛 pH 试纸变蓝。氮原子有一对孤电子对，氧原子有两对。在这个反应中，**水**扮演什么角色？',
        en: 'Ammonia NH₃ dissolves in water; the solution turns universal indicator blue. The N atom has one lone pair, the O atom two. What role does the **water** play in this reaction?'
      },
      options: [
        { de: 'Säure: Es gibt ein Proton an NH₃ ab.', zh: '酸：它把一个质子交给 NH₃。', en: 'Acid: it gives a proton to NH₃.' },
        { de: 'Base: Es nimmt ein Proton von NH₃ auf.', zh: '碱：它从 NH₃ 接受一个质子。', en: 'Base: it takes a proton from NH₃.' },
        { de: 'Keine: Es löst das Ammoniak nur, ohne Protonenübergang.', zh: '都不是：它只是溶解氨，没有质子转移。', en: 'Neither: it only dissolves the ammonia, without proton transfer.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rx: 'w_nh3', done: false, pairs: false, locked: ['rx', 'pairs'] },
      text: {
        de: 'Prüfe es: Lass die Reaktion von Wasser mit Ammoniak ablaufen.',
        zh: '验证一下：让水和氨发生反应。',
        en: 'Check it: run the reaction of water with ammonia.'
      },
      goal: s => s.seen.includes('run:w_nh3'),
      done: {
        de: 'H₂O + NH₃ → OH⁻ + NH₄⁺\n\nDas Wasser gibt ein Proton ab, es entstehen ein [[hydroxid]] OH⁻ (es macht die Lösung basisch) und ein Ammonium-Ion NH₄⁺.\n\nGegenüber HCl war Wasser eine Base, gegenüber NH₃ ist es eine Säure. Ein Teilchen, das je nach Partner Protonen abgeben oder aufnehmen kann, heißt [[ampholyt]].',
        zh: 'H₂O + NH₃ → OH⁻ + NH₄⁺\n\n水给出一个质子，生成[[hydroxid]] OH⁻（它使溶液呈碱性）和铵离子 NH₄⁺。\n\n对 HCl 来说，水是碱；对 NH₃ 来说，水是酸。根据反应对象既能给出又能接受质子的粒子叫做[[ampholyt]]。',
        en: 'H₂O + NH₃ → OH⁻ + NH₄⁺\n\nThe water gives away a proton; a [[hydroxid]] OH⁻ (it makes the solution basic) and an ammonium ion NH₄⁺ form.\n\nTowards HCl water was a base, towards NH₃ it is an acid. A particle that can give or take protons depending on its partner is called an [[ampholyt]].'
      }
    },
    {
      type: 'task',
      sim: { rx: 'hcl_nh3', done: false, pairs: false, locked: ['rx', 'pairs'] },
      text: {
        de: 'Brønsted-Säure-Base-Reaktionen brauchen kein Wasser. Lass gasförmiges HCl mit gasförmigem NH₃ reagieren.',
        zh: '布朗斯特酸碱反应并不需要水。让气态 HCl 与气态 NH₃ 反应。',
        en: 'Brønsted acid–base reactions do not need water. Let gaseous HCl react with gaseous NH₃.'
      },
      goal: s => s.seen.includes('run:hcl_nh3'),
      done: {
        de: 'HCl + NH₃ → Cl⁻ + NH₄⁺\n\nDie Ionen lagern sich zu festem Ammoniumchlorid NH₄Cl zusammen – man sieht weißen Rauch, wo sich die Dämpfe von Salzsäure und Ammoniaklösung treffen. Auch hier: Säure = Protonendonator, Base = Protonenakzeptor.',
        zh: 'HCl + NH₃ → Cl⁻ + NH₄⁺\n\n这些离子结合成固态氯化铵 NH₄Cl——在盐酸和氨水的蒸气相遇的地方可以看到白烟。这里同样是：酸 = 质子给予体，碱 = 质子接受体。',
        en: 'HCl + NH₃ → Cl⁻ + NH₄⁺\n\nThe ions combine to solid ammonium chloride NH₄Cl – you see white smoke where the vapours of hydrochloric acid and ammonia solution meet. Here too: acid = proton donor, base = proton acceptor.'
      }
    },
    {
      type: 'predict',
      sim: { rx: 'h3o_oh', done: false, pairs: false, locked: ['rx', 'run', 'pairs'] },
      text: {
        de: 'Gibt man Salzsäure zu Natronlauge, treffen H₃O⁺-Ionen auf OH⁻-Ionen. Was geschieht?',
        zh: '把盐酸加入氢氧化钠溶液中，H₃O⁺ 离子与 OH⁻ 离子相遇。会发生什么？',
        en: 'When hydrochloric acid is added to sodium hydroxide solution, H₃O⁺ ions meet OH⁻ ions. What happens?'
      },
      options: [
        { de: 'H₃O⁺ gibt ein Proton an OH⁻ ab; es entstehen zwei Wassermoleküle.', zh: 'H₃O⁺ 把一个质子交给 OH⁻，生成两个水分子。', en: 'H₃O⁺ gives a proton to OH⁻; two water molecules form.' },
        { de: 'OH⁻ gibt ein Proton an H₃O⁺ ab; es entstehen H₄O²⁺ und O²⁻.', zh: 'OH⁻ 把一个质子交给 H₃O⁺，生成 H₄O²⁺ 和 O²⁻。', en: 'OH⁻ gives a proton to H₃O⁺; H₄O²⁺ and O²⁻ form.' },
        { de: 'Nichts – gleich große Ladungen stoßen sich ab.', zh: '什么也不发生——电荷大小相同的离子互相排斥。', en: 'Nothing – charges of equal size repel each other.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rx: 'h3o_oh', done: false, pairs: false, locked: ['rx'] },
      text: {
        de: 'Lass die Reaktion ablaufen und schalte danach die Säure-Base-Paare ein.',
        zh: '让反应进行，然后打开“显示共轭酸碱对”。',
        en: 'Run the reaction and then switch on the acid–base pairs.'
      },
      goal: s => s.seen.includes('pairs:h3o_oh'),
      done: {
        de: 'H₃O⁺ + OH⁻ → 2 H₂O – das ist die [[neutralisation]].\n\nWenn eine Säure ihr Proton abgegeben hat, ist das, was übrig bleibt, eine Base: Sie könnte das Proton wieder aufnehmen. Säure und Base, die sich nur um ein Proton unterscheiden, bilden ein [[saeure_base_paar]] (korrespondierendes Paar). An jeder Säure-Base-Reaktion sind **zwei** solche Paare beteiligt.',
        zh: 'H₃O⁺ + OH⁻ → 2 H₂O——这就是[[neutralisation]]。\n\n酸给出质子后剩下的部分是碱：它可以重新接受这个质子。只相差一个质子的酸和碱构成[[saeure_base_paar]]。每个酸碱反应都涉及**两个**这样的酸碱对。',
        en: 'H₃O⁺ + OH⁻ → 2 H₂O – this is [[neutralisation]].\n\nWhen an acid has given away its proton, what is left is a base: it could take the proton back. An acid and a base that differ by just one proton form a [[saeure_base_paar]]. **Two** such pairs take part in every acid–base reaction.'
      }
    },
    {
      type: 'explain',
      sim: { rx: 'hcl_w', done: true, pairs: true, locked: [] },
      text: {
        de: 'Für HCl + H₂O → Cl⁻ + H₃O⁺:\n\n<ul><li>Paar 1: HCl / Cl⁻ – HCl ist die Säure, Cl⁻ ihre korrespondierende Base.</li><li>Paar 2: H₃O⁺ / H₂O – H₂O ist die Base, H₃O⁺ ihre korrespondierende Säure.</li></ul>Die Säure-Base-Reaktion heißt auch **Protolyse**. Probiere die anderen Reaktionen mit eingeschalteten Paaren aus.',
        zh: '对于 HCl + H₂O → Cl⁻ + H₃O⁺：\n\n<ul><li>酸碱对 1：HCl / Cl⁻——HCl 是酸，Cl⁻ 是它的共轭碱。</li><li>酸碱对 2：H₃O⁺ / H₂O——H₂O 是碱，H₃O⁺ 是它的共轭酸。</li></ul>酸碱反应也叫做**质子转移反应**。打开酸碱对，试一试其他反应。',
        en: 'For HCl + H₂O → Cl⁻ + H₃O⁺:\n\n<ul><li>Pair 1: HCl / Cl⁻ – HCl is the acid, Cl⁻ its conjugate base.</li><li>Pair 2: H₃O⁺ / H₂O – H₂O is the base, H₃O⁺ its conjugate acid.</li></ul>An acid–base reaction is also called **protolysis**. Try the other reactions with the pairs switched on.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist nach Brønsted eine Base?', zh: '按照布朗斯特的定义，什么是碱？', en: 'What is a base according to Brønsted?' },
          options: [{ de: 'ein Teilchen, das Protonen aufnimmt', zh: '能接受质子的粒子', en: 'a particle that takes up protons' }, { de: 'ein Teilchen, das Protonen abgibt', zh: '能给出质子的粒子', en: 'a particle that gives away protons' }, { de: 'jedes Teilchen, das OH-Gruppen enthält', zh: '任何含有 OH 基团的粒子', en: 'any particle that contains OH groups' }],
          answer: 0,
          explain: { de: 'Base = Protonenakzeptor; sie braucht dafür ein freies Elektronenpaar. NH₃ ist eine Base, obwohl es keine OH-Gruppe hat.', zh: '碱 = 质子接受体，它需要一对孤电子对。NH₃ 没有 OH 基团，却是碱。', en: 'Base = proton acceptor; it needs a lone pair for this. NH₃ is a base although it has no OH group.' }
        },
        {
          q: { de: 'Was ist die korrespondierende Base von H₂O?', zh: 'H₂O 的共轭碱是什么？', en: 'What is the conjugate base of H₂O?' },
          options: [{ de: 'H₃O⁺', zh: 'H₃O⁺', en: 'H₃O⁺' }, { de: 'OH⁻', zh: 'OH⁻', en: 'OH⁻' }, { de: 'O₂', zh: 'O₂', en: 'O₂' }],
          answer: 1,
          explain: { de: 'Gibt H₂O ein Proton ab, bleibt OH⁻ übrig. H₃O⁺ ist dagegen die korrespondierende Säure von H₂O.', zh: 'H₂O 给出一个质子后剩下 OH⁻。H₃O⁺ 则是 H₂O 的共轭酸。', en: 'When H₂O gives away a proton, OH⁻ is left. H₃O⁺, on the other hand, is the conjugate acid of H₂O.' }
        },
        {
          q: { de: 'Warum ist Wasser ein Ampholyt?', zh: '为什么水是两性物质？', en: 'Why is water an ampholyte?' },
          options: [{ de: 'Es kann je nach Partner Protonen abgeben oder aufnehmen.', zh: '根据反应对象，它既能给出质子也能接受质子。', en: 'Depending on the partner it can give or take protons.' }, { de: 'Es leitet den elektrischen Strom.', zh: '它能导电。', en: 'It conducts electricity.' }, { de: 'Es besteht aus Wasserstoff und Sauerstoff.', zh: '它由氢和氧组成。', en: 'It consists of hydrogen and oxygen.' }],
          answer: 0,
          explain: { de: 'Mit HCl wird H₂O zu H₃O⁺ (Base), mit NH₃ zu OH⁻ (Säure). Reines Wasser leitet übrigens kaum.', zh: '与 HCl 反应时 H₂O 变成 H₃O⁺（碱），与 NH₃ 反应时变成 OH⁻（酸）。另外，纯水几乎不导电。', en: 'With HCl, H₂O becomes H₃O⁺ (base), with NH₃ it becomes OH⁻ (acid). Pure water, by the way, hardly conducts.' }
        },
        {
          q: { de: 'Was wandert bei einer Säure-Base-Reaktion von der Säure zur Base?', zh: '在酸碱反应中，从酸转移到碱的是什么？', en: 'What moves from the acid to the base in an acid–base reaction?' },
          options: [{ de: 'ein Wasserstoffatom mit seinem Elektron', zh: '带着电子的氢原子', en: 'a hydrogen atom with its electron' }, { de: 'ein Proton, ohne Elektron', zh: '不带电子的质子', en: 'a proton, without an electron' }, { de: 'ein Elektronenpaar', zh: '一对电子', en: 'an electron pair' }],
          answer: 1,
          explain: { de: 'Das Bindungselektronenpaar bleibt bei der Säure; darum wird sie um eine Ladung negativer, die Base um eine positiver.', zh: '成键电子对留在酸上，所以酸的电荷减少一个单位（更负），碱的电荷增加一个单位（更正）。', en: 'The bonding pair stays with the acid; that is why the acid becomes one charge more negative and the base one more positive.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { rx: 'w_nh3', done: true, pairs: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Säure = [[protonendonator]], Base = [[protonenakzeptor]] (mit freiem Elektronenpaar).</li><li>Das Proton wandert ohne Elektron; das Bindungselektronenpaar bleibt bei der Säure.</li><li>Säure + Wasser → [[oxonium]] H₃O⁺ (sauer); Base + Wasser → [[hydroxid]] OH⁻ (basisch).</li><li>Wasser ist ein [[ampholyt]].</li><li>Jede Säure-Base-Reaktion verbindet zwei [[saeure_base_paar]]e, z. B. HCl/Cl⁻ und H₃O⁺/H₂O.</li></ul>',
        zh: '**小结**\n\n<ul><li>酸 = [[protonendonator]]，碱 = [[protonenakzeptor]]（带有孤电子对）。</li><li>质子转移时不带电子；成键电子对留在酸上。</li><li>酸 + 水 → [[oxonium]] H₃O⁺（酸性）；碱 + 水 → [[hydroxid]] OH⁻（碱性）。</li><li>水是[[ampholyt]]。</li><li>每个酸碱反应都联系着两个[[saeure_base_paar]]，例如 HCl/Cl⁻ 和 H₃O⁺/H₂O。</li></ul>',
        en: '**Summary**\n\n<ul><li>Acid = [[protonendonator]], base = [[protonenakzeptor]] (with a lone pair).</li><li>The proton moves without an electron; the bonding pair stays with the acid.</li><li>Acid + water → [[oxonium]] H₃O⁺ (acidic); base + water → [[hydroxid]] OH⁻ (basic).</li><li>Water is an [[ampholyt]].</li><li>Every acid–base reaction links two [[saeure_base_paar]]s, e.g. HCl/Cl⁻ and H₃O⁺/H₂O.</li></ul>'
      }
    }
  ]
});
