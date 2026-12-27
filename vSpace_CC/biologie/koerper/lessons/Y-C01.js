/* Y-C01 · Blutgruppen: Wer darf wem spenden? / 血型：谁能给谁输血？ / Blood groups: who can donate to whom? */
Lab.lesson({
  id: 'Y-C01',
  requires: [{ src: 'sims/blut3d.js', module: true }],
  sim: () => Sims.blut3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'test', probe: 'A', sp: 'A', em: 'A', reset: true, locked: ['probe', 'sp', 'em'] },
      text: {
        de: 'Auf der Oberfläche der [[rote_blutkoerperchen|roten Blutkörperchen]] sitzen besondere Moleküle, die [[antigen]]e. Zwei davon heißen A (hier gelbe Spitzen) und B (hier blaue Kugeln). Danach benennt man die [[blutgruppe]]: A, B, AB (beide) oder 0 (keines von beiden).\n\nIm Labor tropft man Blut in zwei Flüssigkeiten mit [[antikoerper]]n. **Anti-A** heftet sich nur an A, **Anti-B** nur an B. Jeder Antikörper hat zwei Arme und kann so Blutkörperchen miteinander verkleben. Hier wird Blut der Gruppe A getestet.',
        zh: '[[rote_blutkoerperchen]]的表面有一些特殊的分子，叫做[[antigen]]。其中两种叫 A（这里是黄色尖角）和 B（这里是蓝色小球）。[[blutgruppe]]就按它们命名：A 型、B 型、AB 型（两种都有）和 0 型（两种都没有，中文通常写作 O 型）。\n\n在实验室里，人们把血滴进两种含有[[antikoerper]]的液体。**Anti-A**（抗 A）只粘附 A，**Anti-B**（抗 B）只粘附 B。每个抗体有两条臂，所以能把红细胞粘在一起。这里测试的是 A 型血。',
        en: 'On the surface of the [[rote_blutkoerperchen]] there are special molecules, the [[antigen]]s. Two of them are called A (yellow spikes here) and B (blue balls here). The [[blutgruppe]] is named after them: A, B, AB (both) or 0 (neither; in English usually written O).\n\nIn the laboratory drops of blood are put into two liquids with [[antikoerper|antibodies]]. **Anti-A** attaches only to A, **Anti-B** only to B. Each antibody has two arms and can therefore stick blood cells together. Here blood of group A is being tested.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'test', probe: 'AB', hide: true, reset: true, locked: ['probe', 'sp', 'em'] },
      text: {
        de: 'Nun kommt Blut der Gruppe **AB** in beide Näpfe. Wo verklumpt es?',
        zh: '现在把 **AB** 型血滴进两个小杯。哪里会凝集？',
        en: 'Now blood of group **AB** is put into both wells. Where does it clump?'
      },
      options: [
        { de: 'nur bei Anti-A', zh: '只在 Anti-A 中', en: 'only with Anti-A' },
        { de: 'bei Anti-A und bei Anti-B', zh: '在 Anti-A 和 Anti-B 中都凝集', en: 'with Anti-A and with Anti-B' },
        { de: 'in keinem der beiden', zh: '两个都不凝集', en: 'in neither of them' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'test', probe: 'AB', reset: true, locked: [] },
      text: {
        de: 'Teste alle vier Blutgruppen: A, B, AB und 0. Vergleiche die Muster in der Tabelle.',
        zh: '测试全部四种血型：A、B、AB 和 0。比较表中的图案。',
        en: 'Test all four blood groups: A, B, AB and 0. Compare the patterns in the table.'
      },
      goal: s => ['A', 'B', 'AB', '0'].every(x => s.seen.includes('t:' + x)),
      done: {
        de: 'Jede Blutgruppe hat ihr eigenes Muster. Verklumpt es bei Anti-A, ist das Antigen A vorhanden. Bleibt das Blut überall glatt, ist es Gruppe 0.',
        zh: '每种血型都有自己的图案。在 Anti-A 中凝集，说明有抗原 A。如果两边都不凝集，就是 0 型。',
        en: 'Each blood group has its own pattern. If it clumps with Anti-A, the antigen A is present. If the blood stays smooth everywhere, it is group 0.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'test', probe: 'x', locked: ['probe', 'sp', 'em'] },
      text: {
        de: 'Diese Probe ist unbekannt. Sieh dir an, wo sie verklumpt. Welche Blutgruppe ist es?',
        zh: '这份样品的血型未知。看看它在哪里凝集。它是什么血型？',
        en: 'This sample is unknown. Look where it clumps. Which blood group is it?'
      },
      options: [
        { de: 'Blutgruppe A', zh: 'A 型', en: 'blood group A' },
        { de: 'Blutgruppe B', zh: 'B 型', en: 'blood group B' },
        { de: 'Blutgruppe AB', zh: 'AB 型', en: 'blood group AB' },
        { de: 'Blutgruppe 0', zh: '0 型', en: 'blood group 0' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { teil: 'spende', sp: 'A', em: 'A', reset: true, locked: ['probe', 'sp', 'em'] },
      text: {
        de: 'Antikörper gibt es nicht nur im Labor. Auch in deinem [[blutplasma]], der Flüssigkeit des Blutes, schwimmen welche: immer gegen das Antigen, das du selbst **nicht** hast. Wer Gruppe A hat, besitzt also Anti-B. Wer 0 hat, besitzt beide, und wer AB hat, keine.\n\nBei einer Blutspende gibt man heute meist nur rote Blutkörperchen. Entscheidend ist dann: Trifft ein Antigen des **Spenders** auf passende Antikörper des **Empfängers**, verklumpt das Blut. Das ist lebensgefährlich.',
        zh: '抗体不只在实验室里才有。你的[[blutplasma]]，也就是血液的液体部分，里面也有抗体：总是针对你自己**没有**的抗原。所以 A 型的人有 Anti-B，0 型的人两种都有，AB 型的人一种也没有。\n\n如今输血时，通常只输红细胞。关键在于：如果**供血者**的抗原遇到**受血者**体内对应的抗体，血液就会凝集，这会危及生命。',
        en: 'Antibodies do not exist only in the laboratory. In your [[blutplasma]], the liquid of the blood, there are some too: always against the antigen that you do **not** have yourself. So someone with group A has Anti-B. Someone with 0 has both, and someone with AB has none.\n\nIn a transfusion today usually only red blood cells are given. What matters then is this: if an antigen of the **donor** meets matching antibodies of the **recipient**, the blood clumps. That is life-threatening.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spende', sp: 'A', em: '0', hide: true, reset: true, locked: ['probe', 'sp', 'em'] },
      text: {
        de: 'Eine Patientin hat Blutgruppe **0**, also Anti-A und Anti-B im Plasma. Von welchen Gruppen verträgt sie rote Blutkörperchen? (Es geht nur um A, B, AB und 0.)',
        zh: '一位女患者是 **0** 型，血浆里有 Anti-A 和 Anti-B。她能接受哪些血型的红细胞？（只考虑 A、B、AB 和 0。）',
        en: 'A patient has blood group **0**, so Anti-A and Anti-B in the plasma. From which groups can she take red blood cells? (Only A, B, AB and 0 are considered.)'
      },
      options: [
        { de: 'nur von 0', zh: '只有 0 型', en: 'only from 0' },
        { de: 'von allen', zh: '所有血型', en: 'from all of them' },
        { de: 'von A und B, aber nicht von AB', zh: 'A 型和 B 型，但 AB 型不行', en: 'from A and B but not from AB' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'spende', sp: 'A', em: '0', reset: true, locked: [] },
      text: {
        de: 'Finde die Spendergruppe, deren rote Blutkörperchen **alle vier** Empfänger vertragen, und prüfe sie an jedem Empfänger.',
        zh: '找出哪种供血者的红细胞**四种**受血者都能接受，并对每种受血者逐一检验。',
        en: 'Find the donor group whose red blood cells **all four** recipients tolerate, and check it with each recipient.'
      },
      goal: s => ['A', 'B', 'AB', '0'].every(e => s.seen.includes('s:0:' + e)),
      done: {
        de: 'Gruppe 0 hat kein Antigen, an das sich Antikörper heften könnten. Darum hilft sie im Notfall allen. Umgekehrt verträgt Gruppe AB rote Blutkörperchen von allen, denn in ihrem Plasma sind weder Anti-A noch Anti-B.',
        zh: '0 型没有可供抗体粘附的抗原，所以紧急时能帮助所有人。反过来，AB 型能接受所有血型的红细胞，因为血浆里既没有 Anti-A，也没有 Anti-B。',
        en: 'Group 0 has no antigen to which antibodies could attach. That is why it helps everyone in an emergency. The other way round, group AB tolerates red blood cells from all, because its plasma has neither Anti-A nor Anti-B.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Blutprobe verklumpt mit Anti-A, aber nicht mit Anti-B. Welche Antikörper hat dieser Mensch im Plasma?',
            zh: '一份血样遇 Anti-A 凝集，遇 Anti-B 不凝集。这个人的血浆里有哪种抗体？',
            en: 'A blood sample clumps with Anti-A but not with Anti-B. Which antibodies does this person have in the plasma?'
          },
          options: [{ de: 'Anti-A', zh: 'Anti-A', en: 'Anti-A' }, { de: 'beide', zh: '两种都有', en: 'both' }, { de: 'Anti-B', zh: 'Anti-B', en: 'Anti-B' }],
          answer: 2,
          explain: {
            de: 'Es ist Gruppe A. Gegen das eigene Antigen gibt es keine Antikörper, gegen B schon.',
            zh: '这是 A 型。人体没有针对自身抗原的抗体，但有针对 B 的抗体。',
            en: 'It is group A. There are no antibodies against one’s own antigen, but there are against B.'
          }
        },
        {
          q: {
            de: 'Von wem verträgt ein Empfänger der Gruppe B rote Blutkörperchen?',
            zh: 'B 型受血者能接受谁的红细胞？',
            en: 'From whom can a recipient of group B take red blood cells?'
          },
          options: [
            { de: 'von B und 0', zh: 'B 型和 0 型', en: 'from B and 0' },
            { de: 'von B und AB', zh: 'B 型和 AB 型', en: 'from B and AB' },
            { de: 'nur von A', zh: '只有 A 型', en: 'only from A' }
          ],
          answer: 0,
          explain: {
            de: 'Sein Plasma enthält Anti-A. A und AB tragen das Antigen A und scheiden aus.',
            zh: '他的血浆里有 Anti-A。A 型和 AB 型带有抗原 A，所以不行。',
            en: 'The plasma contains Anti-A. A and AB carry the antigen A and are ruled out.'
          }
        },
        {
          q: { de: 'Warum können Antikörper ganze Blutkörperchen verklumpen?', zh: '抗体为什么能使整个红细胞凝集？', en: 'Why can antibodies make whole blood cells clump?' },
          options: [
            { de: 'Weil sie die Blutkörperchen auflösen.', zh: '因为它们把红细胞溶解了。', en: 'Because they dissolve the blood cells.' },
            {
              de: 'Weil jeder mit seinen zwei Armen zwei Zellen verbinden kann.',
              zh: '因为每个抗体能用两条臂连接两个细胞。',
              en: 'Because each one can join two cells with its two arms.'
            },
            { de: 'Weil sie die Blutkörperchen elektrisch aufladen.', zh: '因为它们使红细胞带电。', en: 'Because they charge the blood cells electrically.' }
          ],
          answer: 1,
          explain: {
            de: 'Viele solcher Brücken ergeben ein Netz aus Zellen, den Klumpen.',
            zh: '许多这样的桥把细胞连成一张网，就是凝块。',
            en: 'Many such bridges give a network of cells, the clump.'
          }
        }
      ]
    }
  ]
});
