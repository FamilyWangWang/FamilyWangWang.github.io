/* C-D14 · Enzyme: Biokatalysatoren / 酶：生物催化剂 / Enzymes: biological catalysts */
Lab.lesson({
  id: 'C-D14',
  requires: [{ src: 'sims/bio3d.js', module: true }],
  sim: () => Sims.bio3d({ mode: 'enz', sub: 'fit', S: 4 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'enz', sub: 'fit', S: 4, inh: false, reset: true, locked: ['sub', 'S', 'inh'] },
      text: {
        de: '**Enzyme** sind Proteine, die als Katalysatoren wirken. Sie beschleunigen Reaktionen im Körper um das Millionenfache, ohne selbst verbraucht zu werden.\n\nJedes Enzym hat eine Vertiefung, das **aktive Zentrum**. Nur ein Substrat-Molekül mit passender Form und passenden Bindungsstellen kann dort andocken (**Schlüssel-Schloss-Prinzip**). Im aktiven Zentrum wird das Substrat umgesetzt; die Produkte (gelb) werden freigesetzt, und das Enzym ist wieder frei.',
        zh: '**酶**是起催化作用的蛋白质。它们能把体内的反应加快数百万倍，自身却不被消耗。\n\n每种酶都有一个凹陷部位，叫做**活性中心**。只有形状和结合位点都匹配的底物分子才能结合上去（**锁钥模型**）。底物在活性中心发生转化；产物（黄色）被释放，酶又空出来。',
        en: '**Enzymes** are proteins that act as catalysts. They speed up reactions in the body by a factor of millions without being used up themselves.\n\nEvery enzyme has a pocket, the **active site**. Only a substrate molecule with a matching shape and matching binding sites can dock there (**lock-and-key principle**). In the active site the substrate is converted; the products (yellow) are released, and the enzyme is free again.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'enz', sub: 'fit', S: 4, inh: false, locked: ['S', 'inh'] },
      text: {
        de: 'Biete dem Enzym ein anders geformtes Substrat an.',
        zh: '给酶换一种形状不同的底物。',
        en: 'Offer the enzyme a substrate with a different shape.'
      },
      goal: s => s.seen.includes('sub:wrong'),
      done: {
        de: 'Das Molekül passt nicht ins aktive Zentrum – es wird nicht umgesetzt. Enzyme sind **substratspezifisch**: Die Urease spaltet nur Harnstoff, die Amylase Stärke, aber nicht Cellulose. Außerdem sind sie **wirkungsspezifisch**: Ein Enzym katalysiert für sein Substrat nur eine bestimmte Reaktion.',
        zh: '这个分子进不了活性中心——不会被转化。酶具有**底物专一性**：脲酶只分解尿素，淀粉酶分解淀粉，但不分解纤维素。此外酶还具有**作用专一性**：一种酶对它的底物只催化一种特定的反应。',
        en: 'The molecule does not fit the active site – it is not converted. Enzymes are **substrate-specific**: urease splits only urea, amylase splits starch but not cellulose. They are also **reaction-specific**: for its substrate an enzyme catalyses only one particular reaction.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'enz', sub: 'fit', S: 4, inh: false, locked: ['sub', 'S', 'inh'] },
      text: {
        de: 'Die Enzymmenge bleibt gleich. Was geschieht mit der Reaktionsgeschwindigkeit, wenn man die Substratkonzentration immer weiter erhöht?',
        zh: '酶的量保持不变。如果不断提高底物浓度，反应速率会怎样？',
        en: 'The amount of enzyme stays the same. What happens to the rate of reaction if the substrate concentration is raised further and further?'
      },
      options: [
        { de: 'Sie steigt immer langsamer und nähert sich einem Höchstwert.', zh: '增加得越来越慢，并趋近于一个最大值。', en: 'It rises more and more slowly and approaches a maximum.' },
        { de: 'Sie steigt proportional zur Konzentration, ohne Grenze.', zh: '与浓度成正比地无限增大。', en: 'It rises in proportion to the concentration, without limit.' },
        { de: 'Sie sinkt, weil sich die Substrate gegenseitig behindern.', zh: '降低，因为底物之间互相妨碍。', en: 'It falls because the substrates get in each other’s way.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'enz', sub: 'fit', S: 4, inh: false, locked: ['sub', 'inh'] },
      text: {
        de: 'Erhöhe die Substratkonzentration, bis die Geschwindigkeit mindestens 90 % des Höchstwerts erreicht.',
        zh: '提高底物浓度，直到速率至少达到最大值的 90%。',
        en: 'Raise the substrate concentration until the rate reaches at least 90 % of the maximum.'
      },
      goal: s => s.seen.includes('sat'),
      done: {
        de: 'Bei hoher Konzentration sind fast alle aktiven Zentren ständig besetzt – das Enzym ist **gesättigt**. Mehr Substrat bringt kaum noch etwas; die Geschwindigkeit nähert sich v_max.\n\nDie Konzentration, bei der genau die Hälfte von v_max erreicht wird, heißt **Michaelis-Konstante K_M** (hier 2 mmol/L). Ein kleines K_M bedeutet: Das Enzym bindet sein Substrat schon bei geringer Konzentration gut.',
        zh: '浓度高时，几乎所有活性中心都一直被占据——酶已**饱和**。再加底物几乎没有作用；速率趋近于 v_max。\n\n速率恰好达到 v_max 一半时的底物浓度叫做**米氏常数 K_M**（这里是 2 mmol/L）。K_M 小意味着：酶在底物浓度很低时就能很好地结合底物。',
        en: 'At high concentration almost all active sites are occupied all the time – the enzyme is **saturated**. More substrate hardly helps; the rate approaches v_max.\n\nThe concentration at which exactly half of v_max is reached is called the **Michaelis constant K_M** (here 2 mmol/L). A small K_M means the enzyme binds its substrate well even at low concentration.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'enz', sub: 'fit', S: 10, inh: false, locked: ['sub'] },
      text: {
        de: 'Gib einen **kompetitiven Hemmstoff** zu. Er ähnelt dem Substrat und besetzt das aktive Zentrum, ohne umgesetzt zu werden. Erhöhe danach die Substratkonzentration auf 40 mmol/L.',
        zh: '加入一种**竞争性抑制剂**。它与底物相似，会占据活性中心，但不会被转化。然后把底物浓度提高到 40 mmol/L。',
        en: 'Add a **competitive inhibitor**. It resembles the substrate and occupies the active site without being converted. Then raise the substrate concentration to 40 mmol/L.'
      },
      goal: s => s.seen.includes('inh:40'),
      done: {
        de: 'Hemmstoff und Substrat konkurrieren um dieselben aktiven Zentren. Bei niedriger Substratkonzentration sinkt die Geschwindigkeit stark. Bei hoher Konzentration verdrängt das Substrat den Hemmstoff immer mehr, und v nähert sich wieder v_max (bei 40 mmol/L: 87 % statt 95 %).\n\nKennzeichen der kompetitiven Hemmung: **K_M wird größer (hier 6 mmol/L), v_max bleibt gleich.** Viele Medikamente wirken so, z. B. Statine gegen hohe Cholesterinwerte.',
        zh: '抑制剂和底物争夺同一批活性中心。底物浓度低时，速率大幅下降。浓度高时，底物越来越多地把抑制剂挤走，v 又趋近于 v_max（在 40 mmol/L 时：87%，没有抑制剂时为 95%）。\n\n竞争性抑制的特征：**K_M 变大（这里为 6 mmol/L），v_max 不变。**许多药物就是这样起作用的，例如降胆固醇的他汀类药物。',
        en: 'Inhibitor and substrate compete for the same active sites. At low substrate concentration the rate falls sharply. At high concentration the substrate pushes the inhibitor out more and more, and v approaches v_max again (at 40 mmol/L: 87 % instead of 95 %).\n\nHallmark of competitive inhibition: **K_M becomes larger (here 6 mmol/L), v_max stays the same.** Many medicines work this way, e.g. statins against high cholesterol.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'enz', sub: 'fit', S: 10, inh: false, locked: [] },
      text: {
        de: 'Weil Enzyme Proteine sind, hängt ihre Wirkung von der **räumlichen Gestalt** ab:\n\n• **Temperatur:** Bis etwa 40 °C steigt die Aktivität (RGT-Regel). Darüber zerstört die Wärme Wasserstoffbrücken im Protein – das aktive Zentrum verformt sich, das Enzym wird **denaturiert**.\n• **pH-Wert:** Jedes Enzym hat ein pH-Optimum, z. B. Pepsin im Magen bei pH 2, Trypsin im Dünndarm bei pH 8.\n• **Schwermetall-Ionen** wie Hg²⁺ oder Pb²⁺ binden an das Protein und hemmen es dauerhaft.',
        zh: '由于酶是蛋白质，它的作用取决于**空间结构**：\n\n• **温度：**到大约 40 °C 为止，活性随温度升高（RGT 规则）。温度再高，热量会破坏蛋白质中的氢键——活性中心变形，酶**变性**。\n• **pH 值：**每种酶都有最适 pH，例如胃中的胃蛋白酶为 pH 2，小肠中的胰蛋白酶为 pH 8。\n• **重金属离子**如 Hg²⁺ 或 Pb²⁺ 会与蛋白质结合，使其永久失活。',
        en: 'Because enzymes are proteins, their action depends on their **three-dimensional shape**:\n\n• **Temperature:** up to about 40 °C the activity rises (RGT rule). Above that, heat breaks hydrogen bonds in the protein – the active site is deformed and the enzyme is **denatured**.\n• **pH:** every enzyme has an optimum pH, e.g. pepsin in the stomach at pH 2, trypsin in the small intestine at pH 8.\n• **Heavy-metal ions** such as Hg²⁺ or Pb²⁺ bind to the protein and inhibit it permanently.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Enzym hat K_M = 2 mmol/L. Welche Geschwindigkeit erreicht es bei [S] = 2 mmol/L (ohne Hemmstoff)?', zh: '某酶的 K_M = 2 mmol/L。在 [S] = 2 mmol/L（无抑制剂）时速率是多少？', en: 'An enzyme has K_M = 2 mmol/L. What rate does it reach at [S] = 2 mmol/L (no inhibitor)?' },
          options: [{ de: '50 % von v_max', zh: 'v_max 的 50%', en: '50 % of v_max' }, { de: '100 % von v_max', zh: 'v_max 的 100%', en: '100 % of v_max' }, { de: '2 % von v_max', zh: 'v_max 的 2%', en: '2 % of v_max' }],
          answer: 0,
          explain: { de: 'So ist K_M definiert: Bei [S] = K_M ist v = v_max / 2.', zh: 'K_M 就是这样定义的：[S] = K_M 时，v = v_max / 2。', en: 'That is how K_M is defined: at [S] = K_M, v = v_max / 2.' }
        },
        {
          q: { de: 'Woran erkennt man eine kompetitive Hemmung?', zh: '怎样识别竞争性抑制？', en: 'How can competitive inhibition be recognised?' },
          options: [{ de: 'Sie lässt sich durch sehr viel Substrat fast aufheben.', zh: '加入大量底物几乎可以消除抑制。', en: 'It can almost be overcome with a lot of substrate.' }, { de: 'v_max sinkt auf die Hälfte.', zh: 'v_max 降到一半。', en: 'v_max falls to half.' }, { de: 'Das Enzym wird denaturiert.', zh: '酶变性。', en: 'The enzyme is denatured.' }],
          answer: 0,
          explain: { de: 'Substrat und Hemmstoff konkurrieren um das aktive Zentrum. Bei großem Substratüberschuss gewinnt fast immer das Substrat; v_max bleibt gleich.', zh: '底物和抑制剂争夺活性中心。底物大大过量时几乎总是底物占上风；v_max 不变。', en: 'Substrate and inhibitor compete for the active site. With a large excess of substrate the substrate almost always wins; v_max stays the same.' }
        },
        {
          q: { de: 'Warum verliert Amylase aus dem Speichel bei 80 °C ihre Wirkung?', zh: '为什么唾液淀粉酶在 80 °C 时会失去作用？', en: 'Why does amylase from saliva lose its activity at 80 °C?' },
          options: [{ de: 'Die räumliche Gestalt des Proteins wird zerstört (Denaturierung).', zh: '蛋白质的空间结构被破坏（变性）。', en: 'The protein’s three-dimensional shape is destroyed (denaturation).' }, { de: 'Die Stärke wird bei 80 °C von selbst gespalten.', zh: '淀粉在 80 °C 时会自行分解。', en: 'Starch splits by itself at 80 °C.' }, { de: 'Die Teilchen bewegen sich zu langsam.', zh: '粒子运动太慢。', en: 'The particles move too slowly.' }],
          answer: 0,
          explain: { de: 'Die Wärme bricht Wasserstoffbrücken und andere schwache Bindungen, die die Proteinstruktur zusammenhalten. Das aktive Zentrum verliert seine Form.', zh: '热量破坏了维持蛋白质结构的氢键和其他弱相互作用。活性中心失去了它的形状。', en: 'The heat breaks hydrogen bonds and other weak interactions that hold the protein structure together. The active site loses its shape.' }
        }
      ]
    }
  ]
});
