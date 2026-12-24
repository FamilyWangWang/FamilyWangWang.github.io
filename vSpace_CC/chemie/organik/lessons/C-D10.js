/* C-D10 · Nukleophile Substitution: SN1 und SN2 / 亲核取代：SN1 与 SN2 / Nucleophilic substitution: SN1 and SN2 */
Lab.lesson({
  id: 'C-D10',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'sn2', schemes: ['sn2', 'sn1'] }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'sn2', schemes: ['sn2', 'sn1'], f: 0, reset: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'In Brommethan CH₃Br zieht das Brom-Atom die Bindungselektronen stark an: Das C-Atom ist leicht positiv (δ+). Dort greifen Teilchen mit einem freien Elektronenpaar an, zum Beispiel ein Hydroxid-Ion OH⁻. Solche Teilchen heißen **[[nukleophil]]e** („kernliebend“).\n\n<span class="formula">CH₃–Br + OH⁻ → CH₃–OH + Br⁻</span>\n\nDas OH⁻ ersetzt das Br: eine **nukleophile [[substitution]]**. Aus einem Halogenalkan wird ein Alkohol.',
        zh: '在溴甲烷 CH₃Br 中，溴原子强烈吸引成键电子：C 原子带少量正电（δ+）。带有孤对电子的粒子会进攻这里，例如氢氧根离子 OH⁻。这样的粒子叫做**[[nukleophil]]**（“亲核的”）。\n\n<span class="formula">CH₃–Br + OH⁻ → CH₃–OH + Br⁻</span>\n\nOH⁻ 取代了 Br：这是**亲核[[substitution]]**。卤代烷变成了醇。',
        en: 'In bromomethane CH₃Br the bromine atom pulls the bonding electrons strongly: the C atom is slightly positive (δ+). Particles with a lone pair attack there, for example a hydroxide ion OH⁻. Such particles are called **[[nukleophil]]s** (“nucleus-loving”).\n\n<span class="formula">CH₃–Br + OH⁻ → CH₃–OH + Br⁻</span>\n\nThe OH⁻ replaces the Br: a **nucleophilic [[substitution]]**. A halogenoalkane becomes an alcohol.'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'sn2', schemes: ['sn2', 'sn1'], f: 0, locked: ['scheme'] },
      text: {
        de: 'Schalte die Reaktion bis zum Ende durch. Beobachte die drei H-Atome: Wohin zeigen sie vorher, wohin nachher?',
        zh: '把反应一直点到最后。观察三个 H 原子：反应前它们指向哪里，反应后又指向哪里？',
        en: 'Step through the reaction to the end. Watch the three H atoms: where do they point before, and where after?'
      },
      goal: s => s.seen.includes('sn2:2'),
      done: {
        de: 'Das OH⁻ greift von der Rückseite an, genau gegenüber dem Br. Im **Übergangszustand** ist das C-Atom kurzzeitig mit fünf Partnern verbunden – die O–C- und die C–Br-Bindung sind nur halb ausgebildet (gestrichelt), die drei H-Atome liegen in einer Ebene.\n\nDann klappen die H-Atome um wie ein Regenschirm im Sturm: die **Walden-Umkehr**. Bindungsbildung und -bruch geschehen in **einem** Schritt, an dem zwei Teilchen beteiligt sind. Darum hängt die Geschwindigkeit von beiden Konzentrationen ab, v = k · c(CH₃Br) · c(OH⁻): **SN2** (bimolekular).',
        zh: 'OH⁻ 从背面进攻，正好在 Br 的对面。在**过渡态**中，C 原子短暂地同时与五个原子相连——O–C 键和 C–Br 键都只形成了一半（虚线），三个 H 原子位于同一平面内。\n\n然后 H 原子像大风中的雨伞一样翻转过去：这就是**瓦尔登翻转**。成键和断键在**一步**中同时完成，有两个粒子参与。所以反应速率取决于两者的浓度，v = k · c(CH₃Br) · c(OH⁻)：**SN2**（双分子）。',
        en: 'The OH⁻ attacks from the back, exactly opposite the Br. In the **transition state** the C atom is briefly joined to five partners – the O–C and C–Br bonds are only half formed (dashed), the three H atoms lie in one plane.\n\nThen the H atoms flip over like an umbrella in a storm: the **Walden inversion**. Bond making and bond breaking happen in **one** step involving two particles. So the rate depends on both concentrations, v = k · c(CH₃Br) · c(OH⁻): **SN2** (bimolecular).'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'sn1', schemes: ['sn2', 'sn1'], f: 0, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Beim tert-Butylbromid (CH₃)₃C–Br versperren drei Methylgruppen die Rückseite. Hier löst sich zuerst das Bromid-Ion Br⁻ ab und zurück bleibt das Kation (CH₃)₃C⁺. Welche Form hat das Gerüst um das positive C-Atom?',
        zh: '在叔丁基溴 (CH₃)₃C–Br 中，三个甲基挡住了背面。这里溴离子 Br⁻ 先离去，留下阳离子 (CH₃)₃C⁺。带正电的 C 原子周围的骨架是什么形状？',
        en: 'In tert-butyl bromide (CH₃)₃C–Br three methyl groups block the back side. Here the bromide ion Br⁻ leaves first, and the cation (CH₃)₃C⁺ is left. What shape is the framework around the positive C atom?'
      },
      options: [
        { de: 'tetraedrisch wie vorher, mit einer leeren Ecke', zh: '和原来一样是四面体，空出一个顶点', en: 'tetrahedral as before, with one empty corner' },
        { de: 'eben: drei Methylgruppen in einer Ebene um das C-Atom', zh: '平面形：三个甲基与 C 原子在同一平面内', en: 'flat: three methyl groups in one plane around the C atom' },
        { de: 'linear: zwei Methylgruppen auf einer Geraden', zh: '直线形：两个甲基在一条直线上', en: 'linear: two methyl groups on one straight line' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { scheme: 'sn1', schemes: ['sn2', 'sn1'], f: 0, locked: ['scheme'] },
      text: {
        de: 'Schalte die SN1-Reaktion mit Wasser bis zum Produkt durch.',
        zh: '把与水进行的 SN1 反应一直点到产物。',
        en: 'Step through the SN1 reaction with water to the product.'
      },
      goal: s => s.seen.includes('sn1:4'),
      done: {
        de: 'Drei Methylgruppen ordnen sich eben um das positive C-Atom an: ein **Carbokation**. Methylgruppen schieben etwas Elektronendichte zum C⁺ und stabilisieren es – darum gelingt dieser Weg bei tertiären Halogenalkanen.\n\nDann greift ein Wasser-Molekül mit einem freien Elektronenpaar an – von oben oder unten, das ebene Kation ist von beiden Seiten gleich gut erreichbar. Zum Schluss gibt das Oxonium-Ion ein H⁺ ab: tert-Butanol entsteht.\n\nDer langsamste Schritt ist das Ablösen des Br⁻, an dem nur **ein** Teilchen beteiligt ist: v = k · c((CH₃)₃CBr) – **SN1** (monomolekular).',
        zh: '三个甲基在带正电的 C 原子周围排列成平面：这是**碳正离子**。甲基向 C⁺ 推送一些电子密度，使它稳定——所以这条途径适用于叔卤代烷。\n\n然后一个水分子用孤对电子进攻——从上方或下方，平面的阳离子两侧同样容易接近。最后氧鎓离子放出一个 H⁺：生成叔丁醇。\n\n最慢的一步是 Br⁻ 的离去，只有**一个**粒子参与：v = k · c((CH₃)₃CBr)——**SN1**（单分子）。',
        en: 'Three methyl groups arrange themselves flat around the positive C atom: a **carbocation**. Methyl groups push some electron density towards the C⁺ and stabilise it – that is why this route works for tertiary halogenoalkanes.\n\nThen a water molecule attacks with a lone pair – from above or below, the flat cation is equally easy to reach from both sides. Finally the oxonium ion gives off an H⁺: tert-butanol forms.\n\nThe slowest step is the loss of Br⁻, which involves only **one** particle: v = k · c((CH₃)₃CBr) – **SN1** (unimolecular).'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'sn1', schemes: ['sn2', 'sn1'], f: 4, reset: true, locked: [] },
      text: {
        de: 'Vergleiche: Wechsle zwischen SN2 und SN1 und schalte jeweils bis zum Übergangszustand bzw. Carbokation (Schritt 2).',
        zh: '比较一下：在 SN2 和 SN1 之间切换，分别点到过渡态或碳正离子（第 2 步）。',
        en: 'Compare: switch between SN2 and SN1 and step to the transition state or carbocation (step 2) in each.'
      },
      goal: s => s.seen.includes('sn2:1') && s.seen.includes('sn1:1'),
      done: {
        de: '**SN2:** ein Schritt, Angriff von der Rückseite, Umklappen des Gerüsts. Typisch für primäre Halogenalkane wie CH₃Br, deren Rückseite frei ist.\n\n**SN1:** zwei Schritte über ein ebenes Carbokation. Typisch für tertiäre Halogenalkane. Ist das C-Atom ein Stereozentrum, entstehen im Idealfall beide Spiegelbilder in gleicher Menge – ein Racemat.',
        zh: '**SN2：**一步完成，从背面进攻，骨架翻转。典型的是伯卤代烷，例如 CH₃Br，它的背面是空出来的。\n\n**SN1：**两步，经过平面形的碳正离子。典型的是叔卤代烷。如果该 C 原子是手性中心，理想情况下两种镜像异构体等量生成——得到外消旋体。',
        en: '**SN2:** one step, attack from the back, the framework flips over. Typical of primary halogenoalkanes such as CH₃Br, whose back side is free.\n\n**SN1:** two steps via a flat carbocation. Typical of tertiary halogenoalkanes. If the C atom is a stereocentre, ideally both mirror images form in equal amounts – a racemate.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Teilchen ist ein Nukleophil?', zh: '下列哪种粒子是亲核试剂？', en: 'Which particle is a nucleophile?' },
          options: [{ de: 'H⁺', zh: 'H⁺', en: 'H⁺' }, { de: 'Br⁺', zh: 'Br⁺', en: 'Br⁺' }, { de: 'OH⁻', zh: 'OH⁻', en: 'OH⁻' }],
          answer: 2,
          explain: { de: 'Ein Nukleophil bringt ein freies Elektronenpaar mit und greift ein positiv (teil)geladenes C-Atom an. H⁺ und Br⁺ suchen dagegen Elektronen – sie sind Elektrophile.', zh: '亲核试剂带有孤对电子，进攻带正电（或部分正电）的 C 原子。H⁺ 和 Br⁺ 则需要电子——它们是亲电试剂。', en: 'A nucleophile brings a lone pair and attacks a positively (partly) charged C atom. H⁺ and Br⁺ instead look for electrons – they are electrophiles.' }
        },
        {
          q: { de: 'Bei einer SN1-Reaktion verdoppelt man die Konzentration des Nukleophils. Wie ändert sich die Geschwindigkeit?', zh: '在 SN1 反应中把亲核试剂的浓度加倍。反应速率如何变化？', en: 'In an SN1 reaction the concentration of the nucleophile is doubled. How does the rate change?' },
          options: [{ de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }, { de: 'Sie bleibt praktisch gleich.', zh: '几乎不变。', en: 'It stays practically the same.' }, { de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' }],
          answer: 1,
          explain: { de: 'Der langsame Schritt ist das Ablösen des Br⁻ – daran ist das Nukleophil nicht beteiligt: v = k · c(R–Br).', zh: '慢的一步是 Br⁻ 的离去——亲核试剂不参与这一步：v = k · c(R–Br)。', en: 'The slow step is the loss of Br⁻ – the nucleophile takes no part in it: v = k · c(R–Br).' }
        },
        {
          q: { de: '(R)-2-Brombutan reagiert nach SN2 mit OH⁻. Was entsteht?', zh: '(R)-2-溴丁烷与 OH⁻ 按 SN2 机理反应。生成什么？', en: '(R)-2-bromobutane reacts with OH⁻ by SN2. What forms?' },
          options: [{ de: '(S)-Butan-2-ol', zh: '(S)-2-丁醇', en: '(S)-butan-2-ol' }, { de: '(R)-Butan-2-ol', zh: '(R)-2-丁醇', en: '(R)-butan-2-ol' }, { de: 'ein Racemat aus (R)- und (S)-Butan-2-ol', zh: '(R)- 和 (S)-2-丁醇的外消旋体', en: 'a racemate of (R)- and (S)-butan-2-ol' }],
          answer: 0,
          explain: { de: 'Die Walden-Umkehr kehrt die räumliche Anordnung um. Weil OH dieselbe Rangfolge-Stelle bekommt wie vorher Br, wechselt die Bezeichnung von R zu S.', zh: '瓦尔登翻转使空间排列反转。由于 OH 的优先次序位置和原来的 Br 相同，构型标记从 R 变为 S。', en: 'The Walden inversion turns the arrangement in space inside out. Because OH takes the same priority rank that Br had, the label changes from R to S.' }
        }
      ]
    }
  ]
});
