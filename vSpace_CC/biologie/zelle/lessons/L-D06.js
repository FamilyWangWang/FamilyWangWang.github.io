/* L-D06 · Die Atmungskette: Wozu wir atmen / 呼吸链：我们为什么呼吸 / The respiratory chain: why we breathe */
Lab.lesson({
  id: 'L-D06',
  requires: [{ src: 'sims/kette3d.js', module: true }],
  sim: () => Sims.kette3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'pump', stoff: 'n', t: 0, reset: true, locked: ['stoff', 't'] },
      text: {
        de: 'Was macht der Sauerstoff, den du einatmest? Er landet hier, an der inneren Membran der [[mitochondrien|Mitochondrien]].\n\nWenn die Zelle Nahrung abbaut, sammelt sie energiereiche Elektronen auf zwei Trägern: **NADH** und **FADH₂**. In der Membran stecken vier große Proteine, I bis IV. Sie reichen die Elektronen weiter und nutzen deren Energie, um Protonen (rot) nach oben zu pumpen.',
        zh: '你吸进的氧气做什么用？它最后来到这里：[[mitochondrien|线粒体]]的内膜。\n\n细胞分解食物时，把高能电子装在两种载体上：**NADH** 和 **FADH₂**。膜上有四个大蛋白质，编号 I 到 IV。它们传递电子，并利用电子的能量把质子（红色）往上泵。',
        en: 'What does the oxygen that you breathe in do? It ends up here, at the inner membrane of the [[mitochondrien|mitochondria]].\n\nWhen the cell breaks down food, it collects energy-rich electrons on two carriers: **NADH** and **FADH₂**. Four large proteins, I to IV, sit in the membrane. They pass the electrons on and use their energy to pump protons (red) upwards.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pump', stoff: 'n', t: 0, reset: true, locked: ['stoff'] },
      text: {
        de: 'Schicke die beiden Elektronen vom NADH durch die Kette, bis ATP entsteht.',
        zh: '让 NADH 的两个电子走完整条链，直到生成 ATP。',
        en: 'Send the two electrons from NADH through the chain until ATP is made.'
      },
      goal: s => s.seen.includes('p:n:4') && s.seen.includes('p:n:3'),
      done: {
        de: '10 Protonen gehen nach oben. Am Ende nimmt **Sauerstoff** die Elektronen auf und wird mit Protonen zu Wasser. Die 10 Protonen strömen durch die ATP-Synthase zurück und liefern etwa 2,5 ATP. Man rechnet mit 4 Protonen je ATP.',
        zh: '10 个质子被泵到上面。最后**氧气**接收电子，和质子结合成水。10 个质子经 ATP 合酶流回，生成约 2.5 个 ATP，按每个 ATP 需 4 个质子计算。',
        en: '10 protons go up. At the end **oxygen** takes up the electrons and becomes water together with protons. The 10 protons flow back through the ATP synthase and yield about 2.5 ATP. One reckons with 4 protons per ATP.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pump', stoff: 'f', t: 0, hide: true, reset: true, locked: ['stoff', 't'] },
      text: {
        de: '**FADH₂** gibt seine Elektronen nicht bei I ab, sondern bei II. Komplex II pumpt nichts. Danach geht es wie gewohnt über III und IV. Wie viele Protonen werden gepumpt? (NADH: I pumpt 4, III pumpt 4, IV pumpt 2.)',
        zh: '**FADH₂** 不在 I 而在 II 交出电子。复合体 II 不泵质子，之后照常经过 III 和 IV。一共泵出多少质子？（NADH 时：I 泵 4 个，III 泵 4 个，IV 泵 2 个。）',
        en: '**FADH₂** hands over its electrons not at I but at II. Complex II pumps nothing. After that it goes on as usual via III and IV. How many protons are pumped? (NADH: I pumps 4, III pumps 4, IV pumps 2.)'
      },
      options: [{ de: '10, genau wie beim NADH', zh: '10 个，和 NADH 一样', en: '10, just as with NADH' }, { de: '6', zh: '6 个', en: '6' }, { de: '4', zh: '4 个', en: '4' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pump', stoff: 'f', t: 0, reset: true },
      text: { de: 'Prüfe es mit FADH₂ bis zum ATP.', zh: '用 FADH₂ 走到 ATP，验证一下。', en: 'Check it with FADH₂ up to the ATP.' },
      goal: s => s.seen.includes('p:f:4'),
      done: {
        de: '6 Protonen, also nur etwa 1,5 ATP. Die Elektronen steigen eine Stufe tiefer ein und haben weniger Energie abzugeben.',
        zh: '6 个质子，所以只有约 1.5 个 ATP。电子从低一级的台阶上车，能放出的能量就少。',
        en: '6 protons, so only about 1.5 ATP. The electrons get on one step lower and have less energy to give away.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoer', z: 'ok', hide: true, reset: true, locked: ['z'] },
      text: {
        de: 'Manche Stoffe machen die Membran für Protonen **undicht**. Die Protonen strömen dann an der ATP-Synthase vorbei zurück. Wie ändert sich der Sauerstoffverbrauch?',
        zh: '有些物质会让膜对质子**漏水**。质子于是绕过 ATP 合酶流回去。耗氧量会怎样变化？',
        en: 'Some substances make the membrane **leaky** for protons. The protons then flow back past the ATP synthase. How does the use of oxygen change?'
      },
      options: [
        {
          de: 'Er steigt: Gegen den fehlenden Gegendruck pumpt die Kette schneller.',
          zh: '增加：没有了反向压力，呼吸链泵得更快。',
          en: 'It rises: without the back pressure the chain pumps faster.'
        },
        { de: 'Er fällt auf null, weil kaum ATP entsteht.', zh: '降到零，因为几乎不生成 ATP。', en: 'It falls to zero because hardly any ATP is made.' },
        { de: 'Er bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stoer', z: 'ok', reset: true },
      text: { de: 'Vergleiche alle vier Zustände. Achte darauf, wo die Energie bleibt.', zh: '比较四种状态，注意能量去了哪里。', en: 'Compare all four states. Watch where the energy goes.' },
      goal: s => ['s:ok', 's:blau', 's:leck', 's:dicht'].every(x => s.seen.includes(x)),
      done: {
        de: '**Blausäure** verschließt Komplex IV: Nichts geht mehr, obwohl genug Sauerstoff da ist. Darum ist sie so giftig.\n**Entkoppler**: Alles läuft auf Hochtouren, aber fast die ganze Energie wird zu Wärme.\n**Verstopfte ATP-Synthase**: Die Protonen stauen sich, und der Rückstau bremst auch die Pumpen.',
        zh: '**氰化物**堵住复合体 IV：虽然氧气充足，一切都停了，所以它毒性极强。\n**解偶联剂**：全速运转，但能量几乎都变成了热。\n**ATP 合酶被堵**：质子越积越多，反过来把泵也拖慢。',
        en: '**Cyanide** blocks complex IV: nothing works any more although there is enough oxygen. That is why it is so poisonous.\n**Uncoupler**: everything runs at full speed, but almost all the energy becomes heat.\n**Plugged ATP synthase**: the protons pile up, and the back pressure slows the pumps too.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stoer', z: 'leck' },
      text: {
        de: 'Die Natur nutzt das Leck mit Absicht. Im **braunen Fett** sitzt ein Protein, das Protonen zurücklässt. So heizen sich Igel und Murmeltier beim Aufwachen aus dem [[winterschlaf]] auf. Auch Babys haben braunes Fett, denn sie können noch nicht vor Kälte zittern.\n\nIn den 1930er-Jahren wurde ein Entkoppler als Schlankheitsmittel verkauft. Menschen starben an Überhitzung, und er wurde verboten.',
        zh: '大自然会有意利用这种“漏”。**棕色脂肪**里有一种让质子流回的蛋白质。刺猬和旱獭从[[winterschlaf]]中醒来时就这样升温。婴儿也有棕色脂肪，因为他们还不会靠发抖取暖。\n\n20 世纪 30 年代，一种解偶联剂曾被当作减肥药出售。有人因体温过高而死，它随后被禁止。',
        en: 'Nature uses the leak on purpose. In **brown fat** there is a protein that lets protons back. This is how hedgehogs and marmots warm up when they wake from [[winterschlaf]]. Babies have brown fat too, because they cannot yet shiver from cold.\n\nIn the 1930s an uncoupler was sold as a slimming drug. People died of overheating, and it was banned.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Aufgabe hat der Sauerstoff in der Atmungskette?', zh: '氧气在呼吸链中起什么作用？', en: 'What is the job of oxygen in the respiratory chain?' },
          options: [
            { de: 'Er pumpt die Protonen durch die Membran.', zh: '把质子泵过膜。', en: 'It pumps the protons through the membrane.' },
            { de: 'Er verwandelt sich in Kohlenstoffdioxid.', zh: '变成二氧化碳。', en: 'It turns into carbon dioxide.' },
            { de: 'Er nimmt am Ende die Elektronen auf und wird zu Wasser.', zh: '在末端接收电子，变成水。', en: 'At the end it takes up the electrons and becomes water.' }
          ],
          answer: 2,
          explain: { de: 'Das CO₂ entsteht vorher, beim Abbau der Nahrung.', zh: 'CO₂ 是在此之前分解食物时产生的。', en: 'The CO₂ is formed earlier, when the food is broken down.' }
        },
        {
          q: {
            de: 'Woher kommt die Energie, mit der die ATP-Synthase ATP herstellt?',
            zh: 'ATP 合酶制造 ATP 的能量从哪里来？',
            en: 'Where does the energy come from with which the ATP synthase makes ATP?'
          },
          options: [
            { de: 'von den Protonen, die durch die Membran zurückströmen', zh: '来自穿过膜流回的质子', en: 'from the protons flowing back through the membrane' },
            { de: 'direkt vom Sauerstoff, der an sie bindet', zh: '直接来自与它结合的氧气', en: 'directly from the oxygen that binds to it' },
            { de: 'aus der Körperwärme', zh: '来自体热', en: 'from body heat' }
          ],
          answer: 0,
          explain: {
            de: 'Die Kette pumpt, das Gefälle treibt die Synthase. Beides ist nur über die Protonen verbunden.',
            zh: '呼吸链负责泵，浓度差推动合酶，两者只通过质子联系在一起。',
            en: 'The chain pumps, the gradient drives the synthase. The two are linked only by the protons.'
          }
        },
        {
          q: {
            de: 'Eine Zelle liefert 8 NADH und 2 FADH₂ an die Atmungskette. Wie viel ATP ergibt das bei 2,5 je NADH und 1,5 je FADH₂?',
            zh: '一个细胞向呼吸链提供 8 个 NADH 和 2 个 FADH₂。每个 NADH 生成 2.5 个、每个 FADH₂ 生成 1.5 个 ATP，一共多少？',
            en: 'A cell supplies 8 NADH and 2 FADH₂ to the respiratory chain. How much ATP is that with 2.5 per NADH and 1.5 per FADH₂?'
          },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '23', zh: '23', en: '23' }, { de: '40', zh: '40', en: '40' }],
          answer: 1,
          explain: { de: '8 · 2,5 + 2 · 1,5 = 20 + 3 = 23', zh: '8 · 2.5 + 2 · 1.5 = 20 + 3 = 23', en: '8 · 2.5 + 2 · 1.5 = 20 + 3 = 23' }
        }
      ]
    }
  ]
});
