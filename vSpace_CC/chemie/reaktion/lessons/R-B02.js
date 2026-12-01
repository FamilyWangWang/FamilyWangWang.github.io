/* R-B02 · Gesetz von der Erhaltung der Masse / 质量守恒定律 / Conservation of mass */
Lab.lesson({
  id: 'R-B02',
  requires: ['sims/mass.js', { src: 'sims/mass3d.js', module: true }],
  sim: () => Sims.mass3d({ exp: 'wool', exps: ['wool'] }),
  steps: [
    {
      type: 'explain',
      sim: { exp: 'wool', exps: ['wool'], t: 0, reset: true, locked: ['exp', 'run'] },
      text: {
        de: 'Bei einer Reaktion entstehen neue Stoffe. Aber ändert sich dabei auch die **Masse**? Der französische Chemiker Antoine Lavoisier hat das um 1775 mit sehr genauen Waagen untersucht.\n\nAuf der Waage liegt eine Keramikplatte mit 3 g Stahlwolle – feinen Eisenfäden. Mit einer 9-V-Batterie kann man sie anzünden. (Alle Zahlen hier sind Beispielwerte, wie sie im Unterricht herauskommen können.)',
        zh: '化学反应会生成新物质。那么**质量**会不会也变呢？大约在 1775 年，法国化学家拉瓦锡用非常精确的天平研究了这个问题。\n\n天平上放着一块陶瓷板和 3 g 钢丝绒——很细的铁丝。用一节 9 V 电池可以把它点燃。（这里的数字都是示例数据，就像课堂实验中可能得到的那样。）',
        en: 'In a reaction new substances form. But does the **mass** change as well? The French chemist Antoine Lavoisier investigated this around 1775 with very precise balances.\n\nOn the balance lies a ceramic tile with 3 g of steel wool – fine iron threads. It can be lit with a 9 V battery. (All numbers here are example values as they might come out in class.)'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Die Stahlwolle verbrennt auf der Waage. Was zeigt die Waage danach?',
        zh: '钢丝绒在天平上燃烧。之后天平的示数会怎样？',
        en: 'The steel wool burns on the balance. What does the balance show afterwards?'
      },
      options: [
        { de: 'mehr als vorher', zh: '比之前多', en: 'more than before' },
        { de: 'weniger als vorher', zh: '比之前少', en: 'less than before' },
        { de: 'genau so viel wie vorher', zh: '和之前一样', en: 'exactly as much as before' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['exp'] },
      text: {
        de: 'Zünde die Stahlwolle an und beobachte die Anzeige.',
        zh: '点燃钢丝绒，观察天平示数。',
        en: 'Light the steel wool and watch the display.'
      },
      goal: s => s.seen.includes('done|wool'),
      done: {
        de: 'Die Masse nimmt zu (+0,36 g)! Das Eisen verbindet sich mit Sauerstoff aus der Luft zu Eisenoxid. Der Sauerstoff war vorher nicht auf der Waage – jetzt ist er im Produkt und wird mitgewogen.\n\n<span class="formula">Eisen + Sauerstoff → Eisenoxid</span>',
        zh: '质量增加了（+0.36 g）！铁和空气中的氧气结合生成了氧化铁。之前氧气不在天平上——现在它进入了生成物，也被称进去了。\n\n<span class="formula">铁 + 氧气 → 氧化铁</span>',
        en: 'The mass increases (+0.36 g)! The iron combines with oxygen from the air to form iron oxide. The oxygen was not on the balance before – now it is in the product and is weighed too.\n\n<span class="formula">iron + oxygen → iron oxide</span>'
      }
    },
    {
      type: 'task',
      sim: { exp: 'open', exps: ['wool', 'open'], locked: ['exp'] },
      text: {
        de: 'Jetzt ein Kolben mit Wasser auf der Waage. Im Hals liegt eine Brausetablette – sie wird mitgewogen. Lass sie ins Wasser fallen.',
        zh: '现在天平上是一个装着水的锥形瓶。瓶颈里放着一片泡腾片——它也被一起称了。让它掉进水里。',
        en: 'Now a flask of water on the balance. A fizzy tablet lies in its neck – it is weighed too. Let it drop into the water.'
      },
      goal: s => s.seen.includes('done|open'),
      done: {
        de: 'Jetzt nimmt die Masse ab (−0,70 g). In der Tablette reagieren eine Säure und Natron; dabei entsteht das Gas Kohlenstoffdioxid. Es sprudelt aus dem offenen Kolben heraus – und ist dann nicht mehr auf der Waage.',
        zh: '这次质量减少了（−0.70 g）。泡腾片里的酸和小苏打发生反应，生成二氧化碳气体。它从敞口的瓶子里冒出去——然后就不在天平上了。',
        en: 'Now the mass decreases (−0.70 g). In the tablet an acid and baking soda react; this produces the gas carbon dioxide. It bubbles out of the open flask – and then it is no longer on the balance.'
      }
    },
    {
      type: 'predict',
      sim: { exp: 'closed', exps: ['wool', 'open', 'closed'], t: 0, locked: ['exp', 'run'] },
      text: {
        de: 'Derselbe Versuch, aber der Kolben ist fest mit einem Stopfen verschlossen. Was zeigt die Waage nach der Reaktion?',
        zh: '同样的实验，但瓶口用塞子塞紧了。反应后天平的示数会怎样？',
        en: 'The same experiment, but the flask is firmly closed with a stopper. What does the balance show after the reaction?'
      },
      options: [
        { de: 'mehr als vorher', zh: '比之前多', en: 'more than before' },
        { de: 'weniger als vorher', zh: '比之前少', en: 'less than before' },
        { de: 'genau so viel wie vorher', zh: '和之前一样', en: 'exactly as much as before' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['exp'] },
      text: {
        de: 'Probiere es mit dem verschlossenen Kolben aus.',
        zh: '用密闭的瓶子试一试。',
        en: 'Try it with the closed flask.'
      },
      goal: s => s.seen.includes('done|closed'),
      done: {
        de: 'Die Anzeige bleibt bei 194,00 g. Das Kohlenstoffdioxid entsteht zwar, kann aber nicht entweichen. Wenn nichts hinein- und nichts hinauskommt, ändert sich die Masse nicht. Das ist das Gesetz von der [[massenerhaltung]]:\n\n<span class="formula">Masse der Ausgangsstoffe = Masse der Produkte</span>\n\nDer Grund: Atome werden bei einer Reaktion nur neu verbunden, keines geht verloren, keines kommt hinzu.',
        zh: '示数一直是 194.00 g。二氧化碳虽然生成了，却跑不出去。如果没有东西进来也没有东西出去，质量就不会变。这就是[[massenerhaltung]]定律：\n\n<span class="formula">反应物的质量 = 生成物的质量</span>\n\n原因是：反应时原子只是重新组合，一个也不会少，一个也不会多。',
        en: 'The display stays at 194.00 g. The carbon dioxide forms but cannot escape. If nothing gets in and nothing gets out, the mass does not change. That is the law of [[massenerhaltung]]:\n\n<span class="formula">mass of the starting substances = mass of the products</span>\n\nThe reason: in a reaction atoms are only joined up anew, none is lost, none is added.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Kerze brennt auf einer Waage. Die Anzeige sinkt. Warum?', zh: '一支蜡烛在天平上燃烧，示数下降。为什么？', en: 'A candle burns on a balance. The reading goes down. Why?' },
          options: [{ de: 'Bei der Verbrennung wird Masse vernichtet.', zh: '燃烧时质量被消灭了。', en: 'Burning destroys mass.' }, { de: 'Die Verbrennungsprodukte Kohlenstoffdioxid und Wasserdampf entweichen in die Luft.', zh: '燃烧产物二氧化碳和水蒸气跑到空气中去了。', en: 'The combustion products carbon dioxide and water vapour escape into the air.' }, { de: 'Die Flamme drückt die Kerze nach oben.', zh: '火焰把蜡烛往上推。', en: 'The flame pushes the candle upwards.' }],
          answer: 1,
          explain: { de: 'Die Produkte sind Gase und verlassen die Waage. In einem geschlossenen Gefäß (mit genug Sauerstoff) bliebe die Masse gleich.', zh: '生成物是气体，离开了天平。在密闭容器中（氧气足够时）质量会保持不变。', en: 'The products are gases and leave the balance. In a closed vessel (with enough oxygen) the mass would stay the same.' }
        },
        {
          q: { de: '2,00 g Magnesium verbrennen vollständig zu 3,32 g Magnesiumoxid. Woher kommen die zusätzlichen 1,32 g?', zh: '2.00 g 镁完全燃烧，生成 3.32 g 氧化镁。多出来的 1.32 g 是从哪里来的？', en: '2.00 g of magnesium burn completely to 3.32 g of magnesium oxide. Where do the extra 1.32 g come from?' },
          options: [{ de: 'aus dem Sauerstoff der Luft', zh: '来自空气中的氧气', en: 'from the oxygen of the air' }, { de: 'aus der Flamme', zh: '来自火焰', en: 'from the flame' }, { de: 'Das ist ein Messfehler.', zh: '这是测量误差。', en: 'That is a measuring error.' }],
          answer: 0,
          explain: { de: 'Magnesium + Sauerstoff → Magnesiumoxid: 2,00 g + 1,32 g = 3,32 g. Die Massen der Ausgangsstoffe und Produkte sind gleich – man muss nur den Sauerstoff mitzählen.', zh: '镁 + 氧气 → 氧化镁：2.00 g + 1.32 g = 3.32 g。反应物和生成物的质量相等——只是要把氧气也算进去。', en: 'Magnesium + oxygen → magnesium oxide: 2.00 g + 1.32 g = 3.32 g. The masses of starting substances and products are equal – you just have to count the oxygen.' }
        },
        {
          q: { de: 'Warum gilt das Gesetz von der Erhaltung der Masse?', zh: '为什么质量守恒定律成立？', en: 'Why does the law of conservation of mass hold?' },
          options: [{ de: 'Weil Gase nichts wiegen.', zh: '因为气体没有质量。', en: 'Because gases weigh nothing.' }, { de: 'Weil die Atome bei der Reaktion erhalten bleiben und nur neu verbunden werden.', zh: '因为反应中原子保持不变，只是重新组合。', en: 'Because the atoms are kept in the reaction and only joined up anew.' }, { de: 'Weil die Waage nicht genau genug ist.', zh: '因为天平不够精确。', en: 'Because the balance is not precise enough.' }],
          answer: 1,
          explain: { de: 'Gase haben sehr wohl Masse – das zeigt der offene Brausetablettenversuch. Die Masse bleibt gleich, weil dieselben Atome vorher und nachher da sind (vgl. Reaktionsgleichungen ausgleichen).', zh: '气体当然有质量——敞口的泡腾片实验就说明了这一点。质量不变，是因为反应前后存在的是同样的原子（参见“配平化学方程式”）。', en: 'Gases certainly have mass – the open fizzy-tablet experiment shows it. The mass stays the same because the same atoms are there before and after (see balancing equations).' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { exps: ['wool', 'open', 'closed'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Gesetz von der [[massenerhaltung]]: Bei einer chemischen Reaktion ist die Masse der Produkte gleich der Masse der Ausgangsstoffe.</li><li>Scheinbare Änderungen kommen von Gasen: Sauerstoff aus der Luft macht die verbrannte Stahlwolle schwerer, entweichendes Kohlenstoffdioxid macht den offenen Kolben leichter.</li><li>Im geschlossenen Gefäß bleibt die Masse gleich.</li><li>Grund: Die [[atom]]e bleiben erhalten, sie werden nur neu verbunden.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[massenerhaltung]]定律：化学反应中，生成物的质量等于反应物的质量。</li><li>表面上的变化来自气体：空气中的氧气使燃烧后的钢丝绒变重，逸出的二氧化碳使敞口的瓶子变轻。</li><li>在密闭容器中质量保持不变。</li><li>原因：[[atom]]保持不变，只是重新组合。</li></ul>',
        en: '**Summary**\n\n<ul><li>Law of [[massenerhaltung]]: in a chemical reaction the mass of the products equals the mass of the starting substances.</li><li>Apparent changes come from gases: oxygen from the air makes the burnt steel wool heavier, escaping carbon dioxide makes the open flask lighter.</li><li>In a closed vessel the mass stays the same.</li><li>Reason: the [[atom]]s are kept, they are only joined up anew.</li></ul>'
      }
    }
  ]
});
