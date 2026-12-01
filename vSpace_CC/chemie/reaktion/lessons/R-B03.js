/* R-B03 · Reaktionsgleichungen ausgleichen / 配平化学方程式 / Balancing chemical equations */
const LOCK_ALL = ['rxn', 'coef', 'react'];
Lab.lesson({
  id: 'R-B03',
  requires: ['sims/equation.js', { src: 'sims/equation3d.js', module: true }],
  sim: () => Sims.equation3d({ rxn: 'water', rxns: ['water'] }),
  steps: [
    {
      type: 'explain',
      sim: { rxn: 'water', rxns: ['water'], coef: [1, 1, 1], reset: true, locked: LOCK_ALL },
      text: {
        de: 'Wasserstoff verbrennt mit Sauerstoff zu Wasser. Links stehen die Ausgangsstoffe ([[edukt]]e), rechts das [[produkt_chem]] – blass, denn es muss erst entstehen.\n\nIn Formeln: H₂ + O₂ → H₂O. Zähle die Atome: links 2 O-Atome, rechts nur 1. Bei einer Reaktion verschwinden aber keine [[atom]]e und es entstehen keine neuen – sie werden nur neu verbunden. Deshalb muss jede Atomsorte links und rechts gleich oft vorkommen.',
        zh: '氢气和氧气燃烧生成水。左边是反应物（[[edukt]]），右边是[[produkt_chem]]——颜色很淡，因为它还要先生成。\n\n用化学式写：H₂ + O₂ → H₂O。数一数原子：左边有 2 个 O 原子，右边只有 1 个。但是在反应中[[atom]]既不会消失，也不会凭空产生——它们只是重新组合。所以每种原子在左右两边的个数必须相同。',
        en: 'Hydrogen burns with oxygen to form water. On the left are the starting substances ([[edukt]]s), on the right the [[produkt_chem]] – pale, because it still has to form.\n\nIn formulas: H₂ + O₂ → H₂O. Count the atoms: 2 O atoms on the left, only 1 on the right. But in a reaction no [[atom]]s disappear and no new ones appear – they are only joined up differently. So every kind of atom must occur equally often on both sides.'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Die kleinen Zahlen in den Formeln (die Indizes, z. B. die 2 in H₂O) darfst du **nicht** ändern: H₂O₂ wäre ein ganz anderer Stoff. Ändern darfst du nur, **wie viele** Moleküle du nimmst – die großen Zahlen davor, die [[koeffizient]]en:\n\n<span class="formula">2 H₂O = zwei Wassermoleküle = 4 H-Atome + 2 O-Atome</span>',
        zh: '化学式里的小数字（下标，比如 H₂O 里的 2）**不能**改：H₂O₂ 就是完全不同的物质了。你能改的只是取**多少个**分子——也就是写在前面的大数字，[[koeffizient]]：\n\n<span class="formula">2 H₂O = 两个水分子 = 4 个 H 原子 + 2 个 O 原子</span>',
        en: 'You may **not** change the small numbers in the formulas (the subscripts, e.g. the 2 in H₂O): H₂O₂ would be a completely different substance. You may only change **how many** molecules you take – the big numbers in front, the [[koeffizient]]s:\n\n<span class="formula">2 H₂O = two water molecules = 4 H atoms + 2 O atoms</span>'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Ein O₂-Molekül reagiert mit genügend Wasserstoff. Wie viele Wassermoleküle entstehen daraus?',
        zh: '一个 O₂ 分子和足够多的氢气反应。能生成几个水分子？',
        en: 'One O₂ molecule reacts with enough hydrogen. How many water molecules are formed from it?'
      },
      options: [
        { de: '1', zh: '1 个', en: '1' },
        { de: '2', zh: '2 个', en: '2' },
        { de: '4', zh: '4 个', en: '4' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { rxn: 'water', coef: [1, 1, 1], locked: ['rxn', 'react'] },
      text: {
        de: 'Gleiche die Gleichung aus: Stelle die Anzahlen so ein, dass in der Tabelle für H und O links und rechts dasselbe steht – mit möglichst kleinen Zahlen.',
        zh: '配平这个方程式：调好各个分子的个数，让表格里 H 和 O 左右两边的数一样——数字要尽可能小。',
        en: 'Balance the equation: set the numbers so that the table shows the same for H and O on the left and right – with numbers as small as possible.'
      },
      goal: s => s.seen.includes('bal|water'),
      done: {
        de: '<span class="formula">2 H₂ + O₂ → 2 H₂O</span>\n\nLinks 4 H und 2 O, rechts auch. Das eine O₂ liefert zwei O-Atome, also zwei Wassermoleküle, und die brauchen zusammen vier H-Atome, also zwei H₂.',
        zh: '<span class="formula">2 H₂ + O₂ → 2 H₂O</span>\n\n左边 4 个 H、2 个 O，右边也一样。一个 O₂ 提供两个 O 原子，所以生成两个水分子；它们一共需要四个 H 原子，也就是两个 H₂。',
        en: '<span class="formula">2 H₂ + O₂ → 2 H₂O</span>\n\n4 H and 2 O on the left, the same on the right. The one O₂ supplies two O atoms, so two water molecules, and together they need four H atoms, so two H₂.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['rxn', 'coef'] },
      text: {
        de: 'Jetzt **▶ Reagieren lassen** und genau hinsehen: Wohin fliegen die Atome?',
        zh: '现在点**▶ 让它反应**，仔细看：原子都飞到哪里去了？',
        en: 'Now **▶ Let it react** and watch closely: where do the atoms fly?'
      },
      goal: s => s.seen.includes('react|water'),
      done: {
        de: 'Jedes Atom von links findet rechts einen Platz – keines bleibt übrig, keines fehlt. Darum ist die Masse vor und nach der Reaktion gleich ([[massenerhaltung]]).',
        zh: '左边的每个原子在右边都找到了位置——没有多出来的，也没有缺的。所以反应前后质量相等（[[massenerhaltung]]）。',
        en: 'Every atom from the left finds a place on the right – none left over, none missing. That is why the mass before and after the reaction is the same ([[massenerhaltung]]).'
      }
    },
    {
      type: 'task',
      sim: { rxn: 'ammonia', rxns: ['ammonia'], locked: ['rxn'] },
      text: {
        de: 'Aus Stickstoff und Wasserstoff stellt man in großen Anlagen Ammoniak her, den Grundstoff für Dünger. Gleiche aus: N₂ + H₂ → NH₃.',
        zh: '工厂里用氮气和氢气大量生产氨，它是化肥的原料。配平：N₂ + H₂ → NH₃。',
        en: 'Ammonia, the raw material for fertiliser, is made from nitrogen and hydrogen in large plants. Balance: N₂ + H₂ → NH₃.'
      },
      goal: s => s.seen.includes('bal|ammonia'),
      done: {
        de: '<span class="formula">N₂ + 3 H₂ → 2 NH₃</span>\n\nDie zwei N-Atome geben zwei NH₃; die brauchen 6 H-Atome, also drei H₂.',
        zh: '<span class="formula">N₂ + 3 H₂ → 2 NH₃</span>\n\n两个 N 原子生成两个 NH₃；它们需要 6 个 H 原子，也就是三个 H₂。',
        en: '<span class="formula">N₂ + 3 H₂ → 2 NH₃</span>\n\nThe two N atoms give two NH₃; they need 6 H atoms, so three H₂.'
      }
    },
    {
      type: 'task',
      sim: { rxn: 'methane', rxns: ['methane'], locked: ['rxn'] },
      text: {
        de: 'Erdgas (Methan) verbrennt: CH₄ + O₂ → CO₂ + H₂O. Tipp: Gleiche zuerst C aus, dann H – und den Sauerstoff zum Schluss, denn O kommt rechts in zwei Stoffen vor.',
        zh: '天然气（甲烷）燃烧：CH₄ + O₂ → CO₂ + H₂O。提示：先配 C，再配 H——氧最后配，因为右边有两种物质里都有 O。',
        en: 'Natural gas (methane) burns: CH₄ + O₂ → CO₂ + H₂O. Tip: balance C first, then H – and oxygen last, since O appears in two substances on the right.'
      },
      goal: s => s.seen.includes('bal|methane'),
      done: {
        de: '<span class="formula">CH₄ + 2 O₂ → CO₂ + 2 H₂O</span>\n\nC: 1 = 1. H: 4 = 2 · 2. O: rechts 2 (im CO₂) + 2 (in 2 H₂O) = 4, also links 2 O₂.',
        zh: '<span class="formula">CH₄ + 2 O₂ → CO₂ + 2 H₂O</span>\n\nC：1 = 1。H：4 = 2 × 2。O：右边 CO₂ 里 2 个 + 2 个 H₂O 里 2 个 = 4 个，所以左边要 2 个 O₂。',
        en: '<span class="formula">CH₄ + 2 O₂ → CO₂ + 2 H₂O</span>\n\nC: 1 = 1. H: 4 = 2 · 2. O: on the right 2 (in CO₂) + 2 (in 2 H₂O) = 4, so 2 O₂ on the left.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum darf man H₂ + O₂ → H₂O nicht ausgleichen, indem man rechts H₂O₂ schreibt?', zh: '为什么不能把右边改写成 H₂O₂ 来配平 H₂ + O₂ → H₂O？', en: 'Why may you not balance H₂ + O₂ → H₂O by writing H₂O₂ on the right?' },
          options: [{ de: 'H₂O₂ ist ein anderer Stoff (Wasserstoffperoxid), nicht Wasser.', zh: 'H₂O₂ 是另一种物质（过氧化氢），不是水。', en: 'H₂O₂ is a different substance (hydrogen peroxide), not water.' }, { de: 'Weil man nur auf der linken Seite etwas ändern darf.', zh: '因为只能改左边。', en: 'Because you may only change the left side.' }, { de: 'Weil die Atome dann nicht mehr gezählt werden können.', zh: '因为那样原子就数不清了。', en: 'Because the atoms could then no longer be counted.' }],
          answer: 0,
          explain: { de: 'Die Indizes legen fest, welcher Stoff es ist. Ausgleichen geht nur über die Koeffizienten – auf beiden Seiten.', zh: '下标决定了是哪种物质。配平只能通过系数——两边都可以改。', en: 'The subscripts fix which substance it is. Balancing only works through the coefficients – on both sides.' }
        },
        {
          q: { de: 'Aluminium verbrennt: _ Al + _ O₂ → _ Al₂O₃. Welche kleinsten Koeffizienten passen?', zh: '铝燃烧：_ Al + _ O₂ → _ Al₂O₃。哪组最小系数正确？', en: 'Aluminium burns: _ Al + _ O₂ → _ Al₂O₃. Which smallest coefficients fit?' },
          options: [{ de: '2, 3, 1', zh: '2、3、1', en: '2, 3, 1' }, { de: '4, 3, 2', zh: '4、3、2', en: '4, 3, 2' }, { de: '2, 1, 1', zh: '2、1、1', en: '2, 1, 1' }],
          answer: 1,
          explain: { de: '4 Al + 3 O₂ → 2 Al₂O₃: Al 4 = 2 · 2, O 3 · 2 = 6 = 2 · 3. Bei 2, 3, 1 stimmt Al, aber links 6 O und rechts nur 3.', zh: '4 Al + 3 O₂ → 2 Al₂O₃：Al 4 = 2 × 2，O 3 × 2 = 6 = 2 × 3。用 2、3、1 时 Al 对了，但左边 6 个 O，右边只有 3 个。', en: '4 Al + 3 O₂ → 2 Al₂O₃: Al 4 = 2 · 2, O 3 · 2 = 6 = 2 · 3. With 2, 3, 1 the Al is right, but there are 6 O on the left and only 3 on the right.' }
        },
        {
          q: { de: '2 H₂ + O₂ → 2 H₂O. Wie viele Atome sind es insgesamt links und rechts?', zh: '2 H₂ + O₂ → 2 H₂O。左边和右边一共各有多少个原子？', en: '2 H₂ + O₂ → 2 H₂O. How many atoms are there in total on the left and on the right?' },
          options: [{ de: 'links 4, rechts 6', zh: '左边 4 个，右边 6 个', en: '4 on the left, 6 on the right' }, { de: 'links 6, rechts 6', zh: '左边 6 个，右边 6 个', en: '6 on the left, 6 on the right' }, { de: 'links 3, rechts 2', zh: '左边 3 个，右边 2 个', en: '3 on the left, 2 on the right' }],
          answer: 1,
          explain: { de: 'Links 2 · 2 H + 2 O = 6 Atome, rechts 2 · (2 H + 1 O) = 6 Atome. Die Zahl der Moleküle ändert sich (3 → 2), die Zahl der Atome nicht.', zh: '左边 2 × 2 个 H + 2 个 O = 6 个原子，右边 2 × (2 个 H + 1 个 O) = 6 个原子。分子数变了（3 → 2），原子数不变。', en: 'Left 2 · 2 H + 2 O = 6 atoms, right 2 · (2 H + 1 O) = 6 atoms. The number of molecules changes (3 → 2), the number of atoms does not.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { rxn: 'methane', rxns: ['water', 'hcl', 'ammonia', 'methane'], coef: [1, 2, 1, 2], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Bei einer Reaktion werden [[atom]]e neu verbunden; keines geht verloren, keines kommt hinzu.</li><li>Darum muss jede Atomsorte links und rechts gleich oft vorkommen.</li><li>Ausgleichen nur mit den [[koeffizient]]en (Anzahl der Moleküle), nie mit den Indizes.</li><li>Atomsorten, die in mehreren Stoffen vorkommen, gleicht man zuletzt aus.</li></ul>Hier kannst du noch Chlorwasserstoff (H₂ + Cl₂ → HCl) ausprobieren.',
        zh: '**小结**\n\n<ul><li>反应时[[atom]]重新组合；一个也不会少，一个也不会多。</li><li>所以每种原子在左右两边的个数必须相同。</li><li>只能用[[koeffizient]]（分子的个数）来配平，绝不能改下标。</li><li>在好几种物质里都出现的原子，最后再配。</li></ul>这里还可以试试氯化氢（H₂ + Cl₂ → HCl）。',
        en: '**Summary**\n\n<ul><li>In a reaction [[atom]]s are joined up anew; none is lost, none is added.</li><li>So every kind of atom must occur equally often on both sides.</li><li>Balance only with the [[koeffizient]]s (number of molecules), never with the subscripts.</li><li>Elements that occur in several substances are balanced last.</li></ul>Here you can also try hydrogen chloride (H₂ + Cl₂ → HCl).'
      }
    }
  ]
});
