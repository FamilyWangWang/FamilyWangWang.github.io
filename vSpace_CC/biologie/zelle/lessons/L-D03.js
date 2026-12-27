/* L-D03 · CRISPR */
Lab.lesson({
  id: 'L-D03',
  requires: [{ src: 'sims/crispr3d.js', module: true }],
  sim: () => Sims.crispr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'suche', pos: 12, reset: true, locked: ['pos'] },
      text: {
        de: 'Bakterien wehren sich gegen Viren mit einer Schere aus Eiweiß: **Cas9**. Sie trägt ein Stück RNA mit sich, die [[leitrna]] (violett). Passt diese zu einer Stelle der DNA, wird dort geschnitten.\n\nForscher können die Leit-RNA frei wählen und so fast jede Stelle ansteuern. Das Verfahren heißt [[crispr]]. Im Modell ist sie 10 Buchstaben lang, in Wirklichkeit 20. In RNA steht U an der Stelle von T.',
        zh: '细菌用一把蛋白质剪刀抵抗病毒：**Cas9**。它带着一段 RNA，叫[[leitrna]]（紫色）。如果它与 DNA 的某处匹配，就在那里切开。\n\n研究者可以自由选择向导 RNA，几乎能到达任何位置。这种方法叫[[crispr]]。模型中它长 10 个字母，实际是 20 个。RNA 中用 U 代替 T。',
        en: 'Bacteria defend themselves against viruses with scissors made of protein: **Cas9**. They carry a piece of RNA with them, the [[leitrna]] (violet). If it matches a place on the DNA, a cut is made there.\n\nResearchers can choose the guide RNA freely and so reach almost any place. The method is called [[crispr]]. In the model it is 10 letters long, in reality 20. In RNA there is U in place of T.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'suche', pos: 2, hide: true, reset: true, locked: ['pos'] },
      text: {
        de: 'Cas9 schneidet nur, wenn zwei Bedingungen erfüllt sind: Die Leit-RNA passt **und** direkt dahinter steht ein beliebiger Buchstabe gefolgt von GG. Dieses kurze Zeichen heißt PAM. An der gezeigten Stelle passen alle 10 Buchstaben, dahinter steht TCA. Was passiert?',
        zh: 'Cas9 只有同时满足两个条件才会切：向导 RNA 匹配，**并且**紧接着是任意一个字母加 GG。这个短标记叫 PAM。在显示的位置，10 个字母全部匹配，后面是 TCA。会怎样？',
        en: 'Cas9 cuts only if two conditions are met: the guide RNA matches **and** directly behind it there is any letter followed by GG. This short sign is called the PAM. At the place shown all 10 letters match, and behind them is TCA. What happens?'
      },
      options: [
        { de: 'Cas9 schneidet nicht.', zh: 'Cas9 不切。', en: 'Cas9 does not cut.' },
        { de: 'Cas9 schneidet, denn alle Buchstaben passen.', zh: 'Cas9 会切，因为所有字母都匹配。', en: 'Cas9 cuts, because all the letters match.' },
        { de: 'Cas9 schneidet nur einen der beiden Stränge.', zh: 'Cas9 只切两条链中的一条。', en: 'Cas9 cuts only one of the two strands.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'suche', pos: 2, reset: true },
      text: { de: 'Verschiebe Cas9 entlang der DNA, bis es schneidet.', zh: '沿着 DNA 移动 Cas9，直到它切开。', en: 'Move Cas9 along the DNA until it cuts.' },
      goal: s => s.seen.includes('p:2') && s.seen.includes('schnitt'),
      done: {
        de: 'Bei Position 27 stimmen alle 10 Buchstaben, und dahinter steht TGG. Cas9 durchtrennt beide Stränge, immer drei Paare vor dem PAM.',
        zh: '在位置 27，10 个字母全部匹配，后面是 TGG。Cas9 切断两条链，总是在 PAM 前面三对的地方。',
        en: 'At position 27 all 10 letters match, and behind them is TGG. Cas9 cuts both strands, always three pairs before the PAM.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'repar', weg: 'kein', hide: true, reset: true, locked: ['weg'] },
      text: {
        de: 'Die Zelle klebt die Enden wieder zusammen. Dabei geht hier **ein** Buchstabenpaar verloren. Die Zelle liest das Gen in Dreiergruppen, und jede steht für eine [[aminosaeure]]. Was passiert mit dem Protein?',
        zh: '细胞把断口重新粘上，但这里丢了**一对**字母。细胞以三个字母为一组读取基因，每组代表一个[[aminosaeure]]。蛋白质会怎样？',
        en: 'The cell glues the ends together again. In doing so **one** pair of letters is lost here. The cell reads the gene in groups of three, and each stands for one [[aminosaeure]]. What happens to the protein?'
      },
      options: [
        { de: 'Genau eine Aminosäure fehlt, sonst ändert sich nichts.', zh: '正好少一个氨基酸，其他不变。', en: 'Exactly one amino acid is missing, nothing else changes.' },
        { de: 'Alles hinter dem Schnitt wird falsch gelesen.', zh: '切口后面的内容都会读错。', en: 'Everything behind the cut is read wrongly.' },
        {
          de: 'Das Protein bleibt gleich, denn ein Buchstabe fällt nicht auf.',
          zh: '蛋白质不变，因为少一个字母不会有影响。',
          en: 'The protein stays the same, because one letter is not noticed.'
        }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'repar', weg: 'kein', reset: true },
      text: {
        de: 'Vergleiche alle drei Arten der Reparatur: ein Paar verloren, drei Paare verloren, mit Vorlage.',
        zh: '比较三种修复方式：丢失一对、丢失三对、使用模板。',
        en: 'Compare all three kinds of repair: one pair lost, three pairs lost, with a template.'
      },
      goal: s => ['m1', 'm3', 'vorl'].every(x => s.seen.includes('w:' + x)),
      done: {
        de: 'Ein Paar weniger verschiebt das [[leseraster]], und es entsteht bald ein Stoppzeichen. Das Gen ist **ausgeschaltet**. Bei drei Paaren fehlt nur eine Aminosäure. Gibt man eine passende Vorlage mit, übernimmt die Zelle deren Text. So lässt sich ein Fehler gezielt **korrigieren**.',
        zh: '少一对会使[[leseraster]]移位，很快就出现终止信号，基因就被**关闭**。丢失三对时只少一个氨基酸。如果提供合适的模板，细胞会照着模板的内容修复，这样就能有针对性地**改正**错误。',
        en: 'One pair less shifts the [[leseraster]], and a stop sign soon appears. The gene is **switched off**. With three pairs only one amino acid is missing. If a suitable template is supplied, the cell adopts its text. In this way an error can be **corrected** on purpose.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bestimmt, wo Cas9 schneidet?', zh: '什么决定 Cas9 在哪里切？', en: 'What determines where Cas9 cuts?' },
          options: [
            { de: 'die Temperatur', zh: '温度', en: 'the temperature' },
            { de: 'die Menge an Cas9', zh: 'Cas9 的量', en: 'the amount of Cas9' },
            { de: 'die Reihenfolge der Leit-RNA zusammen mit einem PAM', zh: '向导 RNA 的顺序，再加上 PAM', en: 'the sequence of the guide RNA together with a PAM' }
          ],
          answer: 2,
          explain: {
            de: 'Für ein neues Ziel genügt eine neue Leit-RNA. Das macht das Verfahren so einfach.',
            zh: '换一个目标，只需换一段向导 RNA。所以这种方法很简单。',
            en: 'For a new target a new guide RNA is enough. That is what makes the method so simple.'
          }
        },
        {
          q: {
            de: 'Bei welcher Änderung bleibt das Leseraster hinter der Stelle erhalten?',
            zh: '哪种改变不会使后面的阅读框移位？',
            en: 'With which change is the reading frame behind the place kept?'
          },
          options: [
            { de: 'Es gehen 2 Paare verloren.', zh: '丢失 2 对。', en: '2 pairs are lost.' },
            { de: 'Es gehen 6 Paare verloren.', zh: '丢失 6 对。', en: '6 pairs are lost.' },
            { de: 'Es kommt 1 Paar hinzu.', zh: '增加 1 对。', en: '1 pair is added.' }
          ],
          answer: 1,
          explain: { de: 'Nur Vielfache von 3 verschieben die Dreiergruppen nicht.', zh: '只有 3 的倍数才不会使三联体错位。', en: 'Only multiples of 3 do not shift the groups of three.' }
        },
        {
          q: {
            de: 'Warum prüfen Forscher das ganze Erbgut auf ähnliche Stellen?',
            zh: '研究者为什么要在整个基因组中检查相似的位置？',
            en: 'Why do researchers check the whole genome for similar places?'
          },
          options: [
            { de: 'Cas9 könnte auch dort schneiden, wo fast alles passt.', zh: 'Cas9 也可能在几乎匹配的地方切。', en: 'Cas9 might also cut where almost everything matches.' },
            { de: 'Damit das PAM länger wird.', zh: '为了让 PAM 变长。', en: 'So that the PAM gets longer.' },
            { de: 'Weil jede Zelle ein anderes Alphabet hat.', zh: '因为每个细胞用的字母表不同。', en: 'Because every cell has a different alphabet.' }
          ],
          answer: 0,
          explain: { de: 'Solche Fehlschnitte könnten wichtige Gene beschädigen.', zh: '这样的脱靶切割可能损坏重要的基因。', en: 'Such off-target cuts could damage important genes.' }
        }
      ]
    }
  ]
});
