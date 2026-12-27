/* Z-C09 · Oxidationszahlen / 氧化数 / Oxidation numbers */
Lab.lesson({
  id: 'Z-C09',
  requires: [{ src: 'sims/oxzahl3d.js', module: true }],
  sim: () => Sims.oxzahl3d({ mode: 'oxz' }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'h2o', x: -2, zu: true, reset: true, locked: ['mol', 'x', 'zu'] },
      text: {
        de: 'Bei Fe → Fe²⁺ + 2 e⁻ sieht man sofort, wer Elektronen abgibt. Aber wie ist es bei Molekülen wie Wasser, in denen sich Atome Elektronenpaare teilen?\n\nMan hilft sich mit einer Abmachung: Jedes bindende Paar (gelb) wird in Gedanken ganz dem Atom gegeben, das stärker zieht. Hier ist das Sauerstoff. Er hat danach 8 statt 6 Außenelektronen, also zwei zu viel. Seine [[oxidationszahl]] ist −2, die von Wasserstoff +1.',
        zh: '在 Fe → Fe²⁺ + 2 e⁻ 中，一眼就能看出谁失去电子。但在水这样的分子里，原子共用电子对，该怎么办？\n\n人们采用一个约定：在想象中，把每个成键电子对（黄色）全部归给吸引力更强的原子。这里是氧。于是它有 8 个外层电子，而不是 6 个，多了两个。它的[[oxidationszahl]]是 −2，氢是 +1。',
        en: 'With Fe → Fe²⁺ + 2 e⁻ you see at once who gives electrons away. But what about molecules such as water, in which atoms share electron pairs?\n\nPeople use a convention: in your mind you give each bonding pair (yellow) completely to the atom that pulls harder. Here that is oxygen. It then has 8 outer electrons instead of 6, two too many. Its [[oxidationszahl]] is −2, that of hydrogen +1.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'co2', x: 0, zu: false, locked: ['mol', 'x', 'zu'] },
      text: {
        de: 'Man muss nicht jedes Mal Elektronen zählen. Meist reichen vier Regeln:\n\n1. Elemente haben die Zahl 0 (Fe, O₂).\n2. Einfache Ionen haben ihre Ladung (Fe²⁺: +2).\n3. In Verbindungen hat O fast immer −2 und H fast immer +1.\n4. **Alle Zahlen zusammen ergeben die Ladung des Teilchens.** Ein Molekül hat die Ladung 0.',
        zh: '不必每次都数电子。通常四条规则就够了：\n\n1. 单质的氧化数是 0（Fe、O₂）。\n2. 简单离子的氧化数等于它的电荷（Fe²⁺：+2）。\n3. 在化合物里，O 几乎总是 −2，H 几乎总是 +1。\n4. **所有氧化数加起来等于粒子的电荷。**分子的电荷是 0。',
        en: 'You do not have to count electrons every time. Usually four rules are enough:\n\n1. Elements have the number 0 (Fe, O₂).\n2. Simple ions have their charge (Fe²⁺: +2).\n3. In compounds O almost always has −2 and H almost always +1.\n4. **All the numbers together give the charge of the particle.** A molecule has the charge 0.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'co2', x: 0, zu: false, hide: true, locked: ['mol', 'x', 'zu'] },
      text: { de: 'Welche Oxidationszahl hat Kohlenstoff in CO₂?', zh: 'CO₂ 中碳的氧化数是多少？', en: 'What is the oxidation number of carbon in CO₂?' },
      options: [{ de: '+2', zh: '+2', en: '+2' }, { de: '−4', zh: '−4', en: '−4' }, { de: '+4', zh: '+4', en: '+4' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { mol: 'co2', x: 0, zu: false, reset: true, locked: [] },
      text: {
        de: 'Stelle die gesuchte Zahl bei CO₂, CH₄ und NH₄⁺ so ein, dass die Summe zur Ladung passt.',
        zh: '对 CO₂、CH₄ 和 NH₄⁺，调整所求的数，使总和等于电荷。',
        en: 'For CO₂, CH₄ and NH₄⁺ set the number asked for so that the sum fits the charge.'
      },
      goal: s => ['co2', 'ch4', 'nh4'].every(m => s.seen.includes('x:' + m)),
      done: {
        de: 'CO₂: C +4. CH₄: C −4. NH₄⁺: N −3, denn −3 + 4 · (+1) = +1. Dasselbe Element kann also ganz verschiedene Oxidationszahlen haben.',
        zh: 'CO₂：C 是 +4。CH₄：C 是 −4。NH₄⁺：N 是 −3，因为 −3 + 4 · (+1) = +1。可见同一种元素可以有很不一样的氧化数。',
        en: 'CO₂: C +4. CH₄: C −4. NH₄⁺: N −3, because −3 + 4 · (+1) = +1. So the same element can have quite different oxidation numbers.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'mno4', x: 0, zu: false, hide: true, locked: ['mol', 'x', 'zu'] },
      text: { de: 'Und Mangan im violetten Ion MnO₄⁻?', zh: '紫色离子 MnO₄⁻ 中的锰呢？', en: 'And manganese in the violet ion MnO₄⁻?' },
      options: [{ de: '+7', zh: '+7', en: '+7' }, { de: '+8', zh: '+8', en: '+8' }, { de: '−1', zh: '−1', en: '−1' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { mol: 'mno4', x: 0, zu: false, reset: true, locked: [] },
      text: {
        de: 'Prüfe MnO₄⁻. Löse danach den Sonderfall H₂O₂ (Wasserstoffperoxid): Wasserstoff hat +1, und gesucht ist die Zahl von Sauerstoff.',
        zh: '检验 MnO₄⁻。然后解决特殊情况 H₂O₂（过氧化氢）：氢是 +1，求氧的氧化数。',
        en: 'Check MnO₄⁻. Then solve the special case H₂O₂ (hydrogen peroxide): hydrogen has +1, and the number of oxygen is asked for.'
      },
      goal: s => s.seen.includes('x:mno4') && s.seen.includes('x:h2o2'),
      done: {
        de: 'Mn: +7. In H₂O₂ hat Sauerstoff nur −1. Das Paar zwischen den beiden O-Atomen wird gerecht geteilt, denn beide ziehen gleich stark.',
        zh: 'Mn：+7。H₂O₂ 中氧只有 −1。两个氧原子之间的电子对平分，因为它们吸引力相同。',
        en: 'Mn: +7. In H₂O₂ oxygen has only −1. The pair between the two O atoms is shared equally, because both pull equally hard.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Woran erkennt man eine Oxidation?', zh: '怎样识别氧化？', en: 'How do you recognise an oxidation?' },
          options: [
            { de: 'Die Oxidationszahl eines Atoms sinkt.', zh: '某个原子的氧化数降低。', en: 'The oxidation number of an atom falls.' },
            { de: 'Die Oxidationszahl eines Atoms steigt.', zh: '某个原子的氧化数升高。', en: 'The oxidation number of an atom rises.' },
            { de: 'Es ist immer Sauerstoff beteiligt.', zh: '总有氧参加。', en: 'Oxygen always takes part.' }
          ],
          answer: 1,
          explain: {
            de: 'Steigt die Zahl, hat das Atom Elektronen verloren, wirklich oder rechnerisch.',
            zh: '氧化数升高，说明原子失去了电子，无论是真实的还是按规则计算的。',
            en: 'If the number rises, the atom has lost electrons, really or on paper.'
          }
        },
        {
          q: {
            de: 'Welche Oxidationszahl hat Schwefel im Sulfat-Ion SO₄²⁻?',
            zh: '硫酸根离子 SO₄²⁻ 中硫的氧化数是多少？',
            en: 'What is the oxidation number of sulfur in the sulfate ion SO₄²⁻?'
          },
          options: [{ de: '+8', zh: '+8', en: '+8' }, { de: '−2', zh: '−2', en: '−2' }, { de: '+6', zh: '+6', en: '+6' }],
          answer: 2,
          explain: { de: 'x + 4 · (−2) = −2, also x = +6.', zh: 'x + 4 · (−2) = −2，所以 x = +6。', en: 'x + 4 · (−2) = −2, so x = +6.' }
        },
        {
          q: { de: 'Ist HCl + NaOH → NaCl + H₂O eine Redoxreaktion?', zh: 'HCl + NaOH → NaCl + H₂O 是氧化还原反应吗？', en: 'Is HCl + NaOH → NaCl + H₂O a redox reaction?' },
          options: [
            { de: 'Nein, keine Oxidationszahl ändert sich.', zh: '不是，没有任何氧化数改变。', en: 'No, no oxidation number changes.' },
            { de: 'Ja, denn es entsteht Wasser.', zh: '是，因为生成了水。', en: 'Yes, because water forms.' },
            { de: 'Ja, denn Sauerstoff kommt vor.', zh: '是，因为含有氧。', en: 'Yes, because oxygen occurs.' }
          ],
          answer: 0,
          explain: { de: 'H +1, Cl −1, Na +1, O −2: vorher wie nachher.', zh: 'H +1、Cl −1、Na +1、O −2：反应前后都一样。', en: 'H +1, Cl −1, Na +1, O −2: before and after.' }
        }
      ]
    }
  ]
});
