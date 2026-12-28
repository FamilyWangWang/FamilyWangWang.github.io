/* J-D04 · Der Stickstoffkreislauf / 氮循环 / The nitrogen cycle */
Lab.lesson({
  id: 'J-D04',
  requires: [{ src: 'sims/stick3d.js', module: true }],
  sim: () => Sims.stick3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weg', reset: true, locked: ['fix', 'nitri', 'auf', 'fress', 'zers', 'deni'] },
      text: {
        de: 'Ohne Stickstoff gibt es kein Eiweiß und keine [[dna|DNA]]. Die Luft besteht zu 78 % daraus. Trotzdem hungern Pflanzen danach.\n\nDer Grund: In N₂ halten die beiden Atome mit einer **Dreifachbindung** zusammen. Kaum ein Lebewesen kann sie knacken. Pflanzen brauchen Stickstoff als Nitrat oder Ammonium aus dem Boden. Verfolge ein markiertes Atom (gelb) auf seinem Weg.',
        zh: '没有氮，就没有蛋白质，也没有 [[dna|DNA]]。空气中 78 % 是氮，植物却常常缺氮。\n\n原因在于：N₂ 的两个原子由**三键**紧紧相连，几乎没有生物能把它拆开。植物需要的是土壤里的硝酸盐或铵。跟着一个做了标记的原子（黄色）走一趟。',
        en: 'Without nitrogen there is no protein and no [[dna|DNA]]. The air consists of it to 78 %. Yet plants go hungry for it.\n\nThe reason: in N₂ the two atoms hold together by a **triple bond**. Hardly any living thing can crack it. Plants need nitrogen as nitrate or ammonium from the soil. Follow a marked atom (yellow) on its way.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'weg', reset: true },
      text: {
        de: 'Führe das Atom über **alle sechs** Wege. Nach dem Tier kommt es zurück in den Boden und kann noch einmal anders abbiegen.',
        zh: '让原子走遍**全部六条**路线。经过动物之后它回到土壤，可以再选另一条路。',
        en: 'Lead the atom along **all six** ways. After the animal it comes back to the soil and can turn off differently.'
      },
      goal: s => s.seen.includes('rund'),
      done: {
        de: 'Vier der sechs Schritte erledigen **Bakterien**. Nur die Knöllchenbakterien an den Wurzeln von Klee, Bohnen und Erbsen und einige andere Arten können N₂ aufbrechen. Andere holen sich in nassem, luftarmem Boden den Sauerstoff aus dem Nitrat und geben N₂ zurück an die Luft.',
        zh: '六步中有四步由**细菌**完成。只有三叶草、豆类根上的根瘤菌和少数其他种类能拆开 N₂。另一些细菌在潮湿缺氧的土壤里，从硝酸盐中夺取氧，把 N₂ 还给空气。',
        en: 'Four of the six steps are done by **bacteria**. Only the nodule bacteria on the roots of clover, beans and peas and a few other species can break up N₂. Others in wet soil with little air take the oxygen out of the nitrate and give N₂ back to the air.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'folge', klee: false, hide: true, reset: true, locked: ['klee'] },
      text: {
        de: 'Zwei Felder ohne Dünger. Auf dem einen stand im Vorjahr Weizen, auf dem anderen **Klee**, der danach untergepflügt wurde. Wo wächst der Weizen dieses Jahr besser?',
        zh: '两块不施肥的地。去年一块种小麦，另一块种**三叶草**，之后翻入土中。今年哪块地的小麦长得更好？',
        en: 'Two fields without fertiliser. Last year one carried wheat, the other **clover**, which was then ploughed in. Where does the wheat grow better this year?'
      },
      options: [
        { de: 'nach Weizen, denn Klee verbraucht den Stickstoff', zh: '小麦之后，因为三叶草耗光了氮', en: 'after wheat, because clover uses up the nitrogen' },
        { de: 'auf beiden gleich gut', zh: '两块一样好', en: 'equally well on both' },
        { de: 'nach Klee, denn seine Bakterien haben Stickstoff gebunden', zh: '三叶草之后，因为它的细菌固定了氮', en: 'after clover, because its bacteria have fixed nitrogen' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'folge', klee: false, reset: true },
      text: { de: 'Vergleiche beide Felder.', zh: '比较两块地。', en: 'Compare both fields.' },
      goal: s => s.seen.includes('f:0') && s.seen.includes('f:1'),
      done: {
        de: '36 % gegen 76 % des vollen Ertrags! Bauern wechseln deshalb seit Jahrhunderten Getreide mit Klee, Erbsen oder Bohnen ab. Man nennt das **Fruchtfolge**.',
        zh: '是满产量的 36 % 对 76 %！所以几百年来，农民都把谷物和三叶草、豌豆或豆子轮流种植，这叫**轮作**。',
        en: '36 % against 76 % of the full yield! That is why farmers have alternated grain with clover, peas or beans for centuries. This is called **crop rotation**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'feld', n: 100, hide: true, reset: true, locked: ['n'] },
      text: {
        de: 'Bei 100 kg Dünger je Hektar liegt der Ertrag bei 79 %. Ein Bauer verdoppelt auf 200 kg. Was passiert?',
        zh: '每公顷施 100 kg 氮肥时，产量是 79 %。农民加倍到 200 kg。会怎样？',
        en: 'With 100 kg of fertiliser per hectare the yield is 79 %. A farmer doubles it to 200 kg. What happens?'
      },
      options: [
        {
          de: 'Der Ertrag steigt nur wenig, und viel Nitrat gelangt ins Grundwasser.',
          zh: '产量只增加一点，大量硝酸盐进入地下水。',
          en: 'The yield rises only a little, and much nitrate gets into the groundwater.'
        },
        { de: 'Auch der Ertrag verdoppelt sich.', zh: '产量也翻倍。', en: 'The yield doubles as well.' },
        {
          de: 'Der Ertrag bleibt gleich, und alles verschwindet in der Luft.',
          zh: '产量不变，多余的都跑到空气里。',
          en: 'The yield stays the same, and everything vanishes into the air.'
        }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'feld', n: 0, reset: true },
      text: {
        de: 'Prüfe es bei 200 kg. Finde dann eine Menge, bei der der Ertrag **mindestens 80 %** erreicht und das Sickerwasser **höchstens 50 mg/l** Nitrat enthält.',
        zh: '先看 200 kg 的情况。再找一个施肥量，使产量**至少 80 %**，而渗水中硝酸盐**不超过 50 mg/l**。',
        en: 'Check it at 200 kg. Then find an amount at which the yield reaches **at least 80 %** and the seepage contains **at most 50 mg/l** of nitrate.'
      },
      goal: s => s.seen.includes('n:200') && s.seen.includes('ok'),
      done: {
        de: 'Das Fenster ist schmal: 110 bis 130 kg. Bei 200 kg steigt der Ertrag auf 93 %, das Nitrat aber auf 88 mg/l. Der Grenzwert für Trinkwasser ist 50 mg/l. Zu viel Nitrat lässt auch Seen und Küstengewässer mit Algen zuwachsen.',
        zh: '合适的范围很窄：110 到 130 kg。200 kg 时产量升到 93 %，硝酸盐却达到 88 mg/l。饮用水限值是 50 mg/l。硝酸盐过多还会使湖泊和近海长满藻类。',
        en: 'The window is narrow: 110 to 130 kg. At 200 kg the yield rises to 93 %, but the nitrate to 88 mg/l. The limit for drinking water is 50 mg/l. Too much nitrate also makes lakes and coastal waters fill up with algae.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum können Pflanzen den Stickstoff der Luft nicht direkt nutzen?',
            zh: '植物为什么不能直接利用空气中的氮？',
            en: 'Why can plants not use the nitrogen in the air directly?'
          },
          options: [
            { de: 'Es gibt zu wenig davon.', zh: '含量太少。', en: 'There is too little of it.' },
            { de: 'Sie können die Dreifachbindung in N₂ nicht aufbrechen.', zh: '它们拆不开 N₂ 的三键。', en: 'They cannot break the triple bond in N₂.' },
            { de: 'Er ist für sie giftig.', zh: '对它们有毒。', en: 'It is poisonous for them.' }
          ],
          answer: 1,
          explain: { de: 'Das schaffen nur bestimmte Bakterien, Blitze und Fabriken.', zh: '只有某些细菌、闪电和工厂能做到。', en: 'Only certain bacteria, lightning and factories manage that.' }
        },
        {
          q: {
            de: 'Ein Feld bekommt 60 kg Stickstoff, dazu 30 kg aus dem Boden. Die Pflanzen nehmen 72 kg auf. Wie viel bleibt übrig?',
            zh: '一块地得到 60 kg 氮肥，土壤另提供 30 kg。植物吸收 72 kg。剩余多少？',
            en: 'A field gets 60 kg of nitrogen, plus 30 kg from the soil. The plants take up 72 kg. How much is left over?'
          },
          options: [{ de: '18 kg', zh: '18 kg', en: '18 kg' }, { de: '12 kg', zh: '12 kg', en: '12 kg' }, { de: '42 kg', zh: '42 kg', en: '42 kg' }],
          answer: 0,
          explain: { de: '60 + 30 − 72 = 18', zh: '60 + 30 − 72 = 18', en: '60 + 30 − 72 = 18' }
        },
        {
          q: {
            de: 'Was geschähe, wenn alle Bakterien verschwänden, die Nitrat zu N₂ abbauen?',
            zh: '如果把硝酸盐变回 N₂ 的细菌全部消失，会怎样？',
            en: 'What would happen if all bacteria that turn nitrate back into N₂ disappeared?'
          },
          options: [
            { de: 'Die Pflanzen hätten sofort keinen Stickstoff mehr.', zh: '植物立刻就没有氮了。', en: 'The plants would have no nitrogen any more at once.' },
            { de: 'Tiere könnten N₂ direkt atmen und nutzen.', zh: '动物能直接吸入并利用 N₂。', en: 'Animals could breathe in and use N₂ directly.' },
            {
              de: 'Gebundener Stickstoff würde sich nach und nach in Böden und Gewässern ansammeln.',
              zh: '固定下来的氮会逐渐在土壤和水中积累。',
              en: 'Fixed nitrogen would gradually collect in soils and waters.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Der Rückweg in die Luft fehlte, während weiter Stickstoff gebunden würde.',
            zh: '返回空气的路断了，而固氮仍在继续。',
            en: 'The way back into the air would be missing while nitrogen went on being fixed.'
          }
        }
      ]
    }
  ]
});
