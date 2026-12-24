/* H-D02 · Puffer / 缓冲溶液 / Buffers */
Lab.lesson({
  id: 'H-D02',
  requires: ['sims/buffer.js', { src: 'sims/buffer3d.js', module: true }],
  sim: () => Sims.buffer3d({}),
  steps: [
    {
      type: 'explain',
      sim: { nCl: 0, nNa: 0, reset: true, locked: ['acid', 'base'] },
      text: {
        de: 'Links stehen 100 mL reines Wasser (pH 7), rechts 100 mL eines [[puffer]]s: Essigsäure (0,1 mol/L) und Natriumacetat (0,1 mol/L) zusammen gelöst, pH 4,76. In beiden ist Universalindikator.\n\nIm Puffer sind also gleich viele Essigsäure-Moleküle CH₃COOH und Acetat-Ionen CH₃COO⁻ vorhanden – eine schwache Säure und die zu ihr gehörende Base.',
        zh: '左边是 100 mL 纯水（pH 7），右边是 100 mL [[puffer]]：醋酸（0.1 mol/L）和醋酸钠（0.1 mol/L）一起溶解，pH 4.76。两边都加了通用指示剂。\n\n所以缓冲溶液中醋酸分子 CH₃COOH 和醋酸根离子 CH₃COO⁻ 一样多——一种弱酸和它对应的碱。',
        en: 'On the left are 100 mL of pure water (pH 7), on the right 100 mL of a [[puffer]]: acetic acid (0.1 mol/L) and sodium acetate (0.1 mol/L) dissolved together, pH 4.76. Both contain universal indicator.\n\nSo the buffer holds equally many acetic acid molecules CH₃COOH and acetate ions CH₃COO⁻ – a weak acid and the base that belongs to it.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'In beide Bechergläser kommt 1 mL Salzsäure (1 mol/L). Wo ändert sich der pH-Wert stärker?',
        zh: '往两个烧杯里各加 1 mL 盐酸（1 mol/L）。哪一边的 pH 变化更大？',
        en: '1 mL of hydrochloric acid (1 mol/L) goes into both beakers. Where does the pH change more?'
      },
      options: [
        { de: 'im Wasser', zh: '水', en: 'in the water' },
        { de: 'im Puffer – er ist ja schon sauer', zh: '缓冲溶液——它本来就是酸性的', en: 'in the buffer – it is already acidic' },
        { de: 'in beiden gleich', zh: '两边一样', en: 'equally in both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['base'] },
      text: {
        de: 'Gib 1 mL Salzsäure zu.',
        zh: '加入 1 mL 盐酸。',
        en: 'Add 1 mL of hydrochloric acid.'
      },
      goal: s => s.seen.includes('hcl1'),
      done: {
        de: 'Wasser: pH 7,00 → 2,00. Puffer: pH 4,76 → 4,67 – fast nichts! Die Acetat-Ionen fangen die zugegebenen H₃O⁺-Ionen ab:\n\n<span class="formula">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O</span>\n\nAus 10 mmol Acetat werden 9 mmol, aus 10 mmol Essigsäure 11 mmol – das Verhältnis ändert sich nur wenig.',
        zh: '水：pH 7.00 → 2.00。缓冲溶液：pH 4.76 → 4.67——几乎没变！醋酸根离子把加入的 H₃O⁺ 离子“接住”了：\n\n<span class="formula">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O</span>\n\n10 mmol 醋酸根变成 9 mmol，10 mmol 醋酸变成 11 mmol——两者的比值只改变了一点点。',
        en: 'Water: pH 7.00 → 2.00. Buffer: pH 4.76 → 4.67 – almost nothing! The acetate ions catch the added H₃O⁺ ions:\n\n<span class="formula">CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O</span>\n\n10 mmol of acetate become 9 mmol, 10 mmol of acetic acid become 11 mmol – the ratio changes only a little.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['acid'] },
      text: {
        de: 'Und in die andere Richtung? Gib Natronlauge zu (1 mol/L) – so viel du willst.',
        zh: '那反方向呢？加入氢氧化钠溶液（1 mol/L）——加多少都行。',
        en: 'And in the other direction? Add sodium hydroxide solution (1 mol/L) – as much as you like.'
      },
      goal: s => s.seen.includes('naoh'),
      done: {
        de: 'Auch Lauge puffert er ab: Die Essigsäure-Moleküle neutralisieren die OH⁻-Ionen.\n\n<span class="formula">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</span>\n\nIm Wasser neutralisiert der erste Milliliter die Salzsäure von vorhin (pH 7,00). Schon der nächste lässt es ins stark Basische springen (pH 11,99), der Puffer steigt dabei nur auf 4,85.',
        zh: '它也能缓冲碱：醋酸分子中和了 OH⁻ 离子。\n\n<span class="formula">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</span>\n\n在水中，第一毫升先中和了刚才的盐酸（pH 7.00）。再加一毫升，水就跳到强碱性（pH 11.99），而缓冲溶液只升到 4.85。',
        en: 'It buffers base too: the acetic acid molecules neutralise the OH⁻ ions.\n\n<span class="formula">CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</span>\n\nIn the water, the first millilitre neutralises the hydrochloric acid from before (pH 7.00). The very next one makes it jump into strongly basic territory (pH 11.99), while the buffer rises only to 4.85.'
      }
    },
    {
      type: 'predict',
      sim: { nCl: 0, nNa: 0, reset: true, locked: ['acid', 'base'] },
      text: {
        de: 'Kann der Puffer beliebig viel Säure abfangen?',
        zh: '缓冲溶液能接住任意多的酸吗？',
        en: 'Can the buffer catch any amount of acid?'
      },
      options: [
        { de: 'Ja, ein Puffer hält den pH-Wert immer fest.', zh: '能，缓冲溶液总能保持 pH 不变。', en: 'Yes, a buffer always holds the pH.' },
        { de: 'Nein – wenn das Acetat aufgebraucht ist, fällt der pH-Wert schnell.', zh: '不能——醋酸根用完后，pH 会迅速下降。', en: 'No – once the acetate is used up, the pH falls quickly.' },
        { de: 'Nein, schon nach dem ersten Milliliter ist er erschöpft.', zh: '不能，第一毫升之后就失效了。', en: 'No, it is exhausted after the first millilitre.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['base'] },
      text: {
        de: 'Gib so lange Salzsäure zu, bis der pH-Wert des Puffers unter 4 fällt. Beobachte die Kurve.',
        zh: '不断加入盐酸，直到缓冲溶液的 pH 降到 4 以下。观察曲线。',
        en: 'Keep adding hydrochloric acid until the pH of the buffer falls below 4. Watch the curve.'
      },
      goal: s => s.seen.includes('broken'),
      done: {
        de: 'Nach 7 mL ist der Puffer noch bei 4,01, nach 8 mL bei 3,81, nach 10 mL bei 2,75: Das Acetat geht zur Neige, der Puffer ist erschöpft. Wie viel Säure oder Base ein Puffer abfangen kann, heißt [[pufferkapazitaet]]. Sie ist umso größer, je konzentrierter der Puffer ist.',
        zh: '加了 7 mL 后缓冲溶液还是 4.01，8 mL 后是 3.81，10 mL 后是 2.75：醋酸根快用完了，缓冲能力耗尽了。缓冲溶液能接住多少酸或碱，叫作[[pufferkapazitaet]]。缓冲溶液越浓，缓冲容量就越大。',
        en: 'After 7 mL the buffer is still at 4.01, after 8 mL at 3.81, after 10 mL at 2.75: the acetate is running out, the buffer is exhausted. How much acid or base a buffer can catch is its [[pufferkapazitaet]]. It is larger the more concentrated the buffer.'
      }
    },
    {
      type: 'explain',
      text: {
        de: 'Für einen Puffer aus einer schwachen Säure HA und ihrer Base A⁻ gilt die **Henderson-Hasselbalch-Gleichung**:\n\n<span class="formula">pH = pKs + lg ( c(A⁻) : c(HA) )</span>\n\nSind beide gleich konzentriert, ist pH = pKs (Essigsäure: 4,76). Nach 1 mL Salzsäure: pH = 4,76 + lg(9 : 11) ≈ 4,67.\n\nPuffer sind lebenswichtig: Blut wird durch den Kohlensäure-Hydrogencarbonat-Puffer auf pH 7,35 bis 7,45 gehalten. Schon kleine Abweichungen sind gefährlich.',
        zh: '由弱酸 HA 和它的碱 A⁻ 组成的缓冲溶液，满足**亨德森–哈塞尔巴尔赫方程**：\n\n<span class="formula">pH = pKa + lg ( c(A⁻) ÷ c(HA) )</span>\n\n两者浓度相同时，pH = pKa（醋酸：4.76）。加入 1 mL 盐酸后：pH = 4.76 + lg(9 ÷ 11) ≈ 4.67。\n\n缓冲溶液对生命至关重要：血液靠碳酸–碳酸氢盐缓冲体系保持在 pH 7.35 到 7.45。哪怕是很小的偏差也很危险。',
        en: 'For a buffer of a weak acid HA and its base A⁻ the **Henderson–Hasselbalch equation** holds:\n\n<span class="formula">pH = pKa + lg ( c(A⁻) ÷ c(HA) )</span>\n\nIf both are equally concentrated, pH = pKa (acetic acid: 4.76). After 1 mL of hydrochloric acid: pH = 4.76 + lg(9 ÷ 11) ≈ 4.67.\n\nBuffers are vital: blood is kept at pH 7.35 to 7.45 by the carbonic acid–hydrogencarbonate buffer. Even small deviations are dangerous.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Woraus besteht ein Puffer?', zh: '缓冲溶液由什么组成？', en: 'What does a buffer consist of?' },
          options: [{ de: 'aus einer starken Säure und einer starken Base', zh: '强酸和强碱', en: 'a strong acid and a strong base' }, { de: 'aus einer schwachen Säure und der zugehörigen Base (z. B. ihrem Salz)', zh: '弱酸和它对应的碱（例如它的盐）', en: 'a weak acid and the base belonging to it (e.g. its salt)' }, { de: 'aus reinem Wasser', zh: '纯水', en: 'pure water' }],
          answer: 1,
          explain: { de: 'Die schwache Säure fängt OH⁻ ab, ihre Base fängt H₃O⁺ ab. Beides muss in größerer Menge vorhanden sein.', zh: '弱酸接住 OH⁻，它的碱接住 H₃O⁺。两者都必须有足够的量。', en: 'The weak acid catches OH⁻, its base catches H₃O⁺. Both must be present in larger amounts.' }
        },
        {
          q: { de: 'Ein Puffer enthält eine Säure mit pKs = 7,2 und ihre Base in gleicher Konzentration. Welchen pH-Wert hat er?', zh: '某缓冲溶液含 pKa = 7.2 的酸和浓度相同的对应碱。它的 pH 是多少？', en: 'A buffer contains an acid with pKa = 7.2 and its base at the same concentration. What is its pH?' },
          options: [{ de: '7,0', zh: '7.0', en: '7.0' }, { de: '7,2', zh: '7.2', en: '7.2' }, { de: '3,6', zh: '3.6', en: '3.6' }],
          answer: 1,
          explain: { de: 'c(A⁻) = c(HA) → lg 1 = 0 → pH = pKs = 7,2.', zh: 'c(A⁻) = c(HA) → lg 1 = 0 → pH = pKa = 7.2。', en: 'c(A⁻) = c(HA) → lg 1 = 0 → pH = pKa = 7.2.' }
        },
        {
          q: { de: 'Warum puffert reines Wasser nicht?', zh: '为什么纯水没有缓冲作用？', en: 'Why does pure water not buffer?' },
          options: [{ de: 'Es enthält keine Teilchen, die zugegebene H₃O⁺- oder OH⁻-Ionen in nennenswerter Menge abfangen.', zh: '水中没有足够多的粒子去接住加入的 H₃O⁺ 或 OH⁻ 离子。', en: 'It contains no particles that catch added H₃O⁺ or OH⁻ ions in any amount worth mentioning.' }, { de: 'Weil sein pH-Wert 7 ist.', zh: '因为它的 pH 是 7。', en: 'Because its pH is 7.' }, { de: 'Weil Wasser selbst eine starke Säure ist.', zh: '因为水本身是强酸。', en: 'Because water itself is a strong acid.' }],
          answer: 0,
          explain: { de: 'In reinem Wasser gibt es nur 10⁻⁷ mol/L H₃O⁺ und OH⁻. Jede Zugabe bleibt fast vollständig in der Lösung – der pH-Wert springt.', zh: '纯水中 H₃O⁺ 和 OH⁻ 都只有 10⁻⁷ mol/L。加入的离子几乎全部留在溶液里——pH 就会跳变。', en: 'Pure water has only 10⁻⁷ mol/L of H₃O⁺ and OH⁻. Whatever is added stays almost entirely in solution – the pH jumps.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[puffer]] aus schwacher Säure und zugehöriger Base hält den pH-Wert fast konstant, wenn kleine Mengen Säure oder Lauge dazukommen.</li><li>Die Base fängt H₃O⁺ ab, die Säure fängt OH⁻ ab.</li><li>pH = pKs + lg(c(A⁻) : c(HA)); bei gleichen Konzentrationen pH = pKs.</li><li>Die [[pufferkapazitaet]] ist begrenzt: Ist ein Partner aufgebraucht, ändert sich der pH-Wert schnell.</li><li>Beispiel aus dem Körper: Blut, pH 7,35–7,45.</li></ul>',
        zh: '**小结**\n\n<ul><li>由弱酸和它对应的碱组成的[[puffer]]，在加入少量酸或碱时，能使 pH 几乎保持不变。</li><li>碱接住 H₃O⁺，酸接住 OH⁻。</li><li>pH = pKa + lg(c(A⁻) ÷ c(HA))；浓度相同时 pH = pKa。</li><li>[[pufferkapazitaet]]是有限的：其中一方用完后，pH 就会迅速变化。</li><li>人体中的例子：血液，pH 7.35–7.45。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[puffer]] of a weak acid and the base belonging to it keeps the pH almost constant when small amounts of acid or base are added.</li><li>The base catches H₃O⁺, the acid catches OH⁻.</li><li>pH = pKa + lg(c(A⁻) ÷ c(HA)); at equal concentrations pH = pKa.</li><li>The [[pufferkapazitaet]] is limited: once one partner is used up, the pH changes quickly.</li><li>An example from the body: blood, pH 7.35–7.45.</li></ul>'
      }
    }
  ]
});
