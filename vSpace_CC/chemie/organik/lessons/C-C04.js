/* C-C04 · Oxidation der Alkohole / 醇的氧化 / Oxidation of alcohols */
Lab.lesson({
  id: 'C-C04',
  requires: [{ src: 'sims/oxid3d.js', module: true }],
  sim: () => Sims.oxid3d({ alc: 'prim' }),
  steps: [
    {
      type: 'explain',
      sim: { alc: 'prim', stage: 0, reset: true, locked: ['alc', 'cuo', 'feh'] },
      text: {
        de: 'Alkohole lassen sich oxidieren. Ein bekanntes Beispiel: Wein wird an der Luft zu Essig – aus Ethanol wird Essigsäure.\n\nIm Modell siehst du Ethanol CH₃–CH₂–OH. Gelb markiert sind die beiden H-Atome an dem C-Atom, das die OH-Gruppe trägt. Rechts stehen zwei Proben bereit: ein Kupferdraht, der in der Flamme schwarz geworden ist (Kupferoxid CuO), und blaue Fehling-Lösung.',
        zh: '醇可以被氧化。一个熟悉的例子：葡萄酒放在空气中会变成醋——乙醇变成了乙酸。\n\n模型中是乙醇 CH₃–CH₂–OH。黄色标出的是连着 OH 基团的那个 C 原子上的两个 H 原子。右边准备了两种检验：一根在火焰中烧黑的铜丝（氧化铜 CuO），以及蓝色的斐林试剂。',
        en: 'Alcohols can be oxidised. A well-known example: wine left in the air turns into vinegar – ethanol becomes acetic acid.\n\nThe model shows ethanol CH₃–CH₂–OH. Marked in yellow are the two H atoms on the C atom that carries the OH group. On the right two tests are ready: a copper wire that has turned black in the flame (copper oxide CuO), and blue Fehling’s solution.'
      }
    },
    {
      type: 'predict',
      sim: { alc: 'prim', stage: 0, locked: ['alc', 'cuo', 'feh'] },
      text: {
        de: 'Der schwarze Draht wird noch heiß in Ethanol getaucht. Was beobachtest du am Draht?',
        zh: '把烧黑的铜丝趁热插入乙醇中。铜丝会有什么变化？',
        en: 'The black wire is dipped into ethanol while still hot. What do you see on the wire?'
      },
      options: [
        { de: 'Er bleibt schwarz.', zh: '它仍是黑色的。', en: 'It stays black.' },
        { de: 'Er wird wieder kupferrot und glänzend.', zh: '它又变回紫红色，而且有光泽。', en: 'It turns copper-red and shiny again.' },
        { de: 'Er wird grün.', zh: '它变成绿色。', en: 'It turns green.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { alc: 'prim', stage: 0, locked: ['alc', 'feh'] },
      text: {
        de: 'Tauche den CuO-Draht in Ethanol. Achte auf die gelb markierten H-Atome.',
        zh: '把 CuO 铜丝插入乙醇中。注意黄色标出的 H 原子。',
        en: 'Dip the CuO wire into ethanol. Watch the H atoms marked in yellow.'
      },
      goal: s => s.alc === 'prim' && s.stage >= 1,
      done: {
        de: 'Der Draht wird kupferrot: Das Kupferoxid hat Sauerstoff abgegeben, aus CuO wurde Cu. Das Ethanol hat zwei H-Atome verloren – das H der OH-Gruppe und ein H am selben C-Atom. Zwischen C und O ist jetzt eine Doppelbindung: Es ist **Ethanal** entstanden.\n\nCH₃–CH₂–OH + CuO → CH₃–CHO + Cu + H₂O',
        zh: '铜丝变成了紫红色：氧化铜失去了氧，CuO 变成了 Cu。乙醇失去了两个 H 原子——OH 基团上的 H，以及同一个 C 原子上的一个 H。现在 C 和 O 之间是双键：生成了**乙醛**。\n\nCH₃–CH₂–OH + CuO → CH₃–CHO + Cu + H₂O',
        en: 'The wire turns copper-red: the copper oxide has given up its oxygen, CuO has become Cu. The ethanol has lost two H atoms – the H of the OH group and one H on the same C atom. C and O are now joined by a double bond: **ethanal** has formed.\n\nCH₃–CH₂–OH + CuO → CH₃–CHO + Cu + H₂O'
      }
    },
    {
      type: 'explain',
      sim: { alc: 'prim', stage: 1, locked: ['alc', 'cuo', 'feh'] },
      text: {
        de: 'Ethanal gehört zu den [[aldehyd]]en: Sie tragen am Kettenende die Gruppe –CHO. Ihre Namen enden auf **-al**.\n\nWarum ist das eine [[oxidation]]? Man zählt die [[oxidationszahl]] des C-Atoms am Sauerstoff: Jede Bindung zu O zählt +1, jede zu H −1, Bindungen zu C zählen 0. Im Ethanol: +1 − 2 = **−I**. Im Ethanal (Doppelbindung zu O): +2 − 1 = **+I**. Die Oxidationszahl steigt – das C-Atom wurde oxidiert, das Kupferoxid wurde reduziert.',
        zh: '乙醛属于[[aldehyd]]：它们在链的末端带有 –CHO 基团。德语名称以 **-al** 结尾。\n\n为什么这是[[oxidation]]？我们来算一算与氧相连的 C 原子的[[oxidationszahl]]：每个连向 O 的键记 +1，每个连向 H 的键记 −1，连向 C 的键记 0。乙醇中：+1 − 2 = **−I**。乙醛中（与 O 是双键）：+2 − 1 = **+I**。氧化数升高了——C 原子被氧化，氧化铜被还原。',
        en: 'Ethanal is one of the [[aldehyd]]s: they carry the group –CHO at the end of the chain. Their names end in **-al**.\n\nWhy is this an [[oxidation]]? Count the [[oxidationszahl]] of the C atom bonded to oxygen: each bond to O counts +1, each to H −1, bonds to C count 0. In ethanol: +1 − 2 = **−I**. In ethanal (double bond to O): +2 − 1 = **+I**. The oxidation number rises – the C atom was oxidised, the copper oxide was reduced.'
      }
    },
    {
      type: 'task',
      sim: { alc: 'prim', stage: 1, locked: ['alc', 'cuo'] },
      text: {
        de: 'Am C-Atom des Ethanals sitzt noch ein H-Atom. Gib das Ethanal in die Fehling-Lösung (Fehling-Probe).',
        zh: '乙醛的那个 C 原子上还连着一个 H 原子。把乙醛加入斐林试剂（斐林试验）。',
        en: 'There is still one H atom on the C atom of ethanal. Add the ethanal to Fehling’s solution (Fehling test).'
      },
      goal: s => s.alc === 'prim' && s.stage === 2,
      done: {
        de: 'Ein ziegelroter Niederschlag: Die blauen Cu²⁺-Ionen der Fehling-Lösung wurden zu rotem Kupfer(I)-oxid Cu₂O reduziert. Das Ethanal wurde weiter oxidiert: Zwischen C und H hat sich ein O-Atom geschoben, es ist **Ethansäure** (Essigsäure) entstanden, eine [[carbonsaeure]] mit der Gruppe –COOH. Oxidationszahl: **+III**. (In der alkalischen Fehling-Lösung liegt die Säure als Acetat-Ion vor.)',
        zh: '出现了砖红色沉淀：斐林试剂中蓝色的 Cu²⁺ 离子被还原成红色的氧化亚铜 Cu₂O。乙醛被进一步氧化：一个 O 原子插入到 C 和 H 之间，生成了**乙酸**（醋酸），一种带有 –COOH 基团的[[carbonsaeure]]。氧化数：**+III**。（在碱性的斐林试剂中，乙酸以乙酸根离子的形式存在。）',
        en: 'A brick-red precipitate: the blue Cu²⁺ ions of Fehling’s solution were reduced to red copper(I) oxide Cu₂O. The ethanal was oxidised further: an O atom has moved in between C and H, forming **ethanoic acid** (acetic acid), a [[carbonsaeure]] with the group –COOH. Oxidation number: **+III**. (In the alkaline Fehling’s solution the acid is present as the acetate ion.)'
      }
    },
    {
      type: 'predict',
      sim: { alc: 'sek', stage: 0, locked: ['alc', 'cuo', 'feh'] },
      text: {
        de: 'Bei Propan-2-ol sitzt die OH-Gruppe am mittleren C-Atom; dort gibt es nur **ein** H-Atom. Was erwartest du?',
        zh: '2-丙醇的 OH 基团连在中间的 C 原子上；这个 C 原子上只有**一个** H 原子。你预计会怎样？',
        en: 'In propan-2-ol the OH group sits on the middle C atom; there is only **one** H atom there. What do you expect?'
      },
      options: [
        { de: 'Es reagiert mit CuO, und das Produkt fällt in der Fehling-Probe positiv aus.', zh: '它与 CuO 反应，产物的斐林试验呈阳性。', en: 'It reacts with CuO, and the product gives a positive Fehling test.' },
        { de: 'Es reagiert mit CuO, aber das Produkt fällt in der Fehling-Probe negativ aus.', zh: '它与 CuO 反应，但产物的斐林试验呈阴性。', en: 'It reacts with CuO, but the product gives a negative Fehling test.' },
        { de: 'Es reagiert gar nicht mit CuO.', zh: '它根本不与 CuO 反应。', en: 'It does not react with CuO at all.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { alc: 'sek', stage: 0, reset: true, locked: [] },
      text: {
        de: 'Prüfe es nach: Oxidiere Propan-2-ol mit CuO und mache mit dem Produkt die Fehling-Probe. Teste danach auch den tertiären Alkohol 2-Methylpropan-2-ol mit CuO.',
        zh: '验证一下：用 CuO 氧化 2-丙醇，再对产物做斐林试验。然后也用 CuO 检验叔醇 2-甲基-2-丙醇。',
        en: 'Check it: oxidise propan-2-ol with CuO and do the Fehling test on the product. Then also test the tertiary alcohol 2-methylpropan-2-ol with CuO.'
      },
      goal: s => s.seen.includes('feh:sek1:-') && s.seen.includes('cuo:tert0:-'),
      done: {
        de: 'Propan-2-ol wird zu **Propanon** CH₃–CO–CH₃ (Aceton, im Nagellackentferner) oxidiert. Die C=O-Gruppe sitzt hier mitten in der Kette – das ist ein [[keton]]. Am C-Atom ist kein H mehr übrig, deshalb bleibt die Fehling-Probe blau.\n\nBeim tertiären Alkohol trägt das C-Atom mit der OH-Gruppe gar kein H-Atom: Der Draht bleibt schwarz.',
        zh: '2-丙醇被氧化成**丙酮** CH₃–CO–CH₃（洗甲水中的成分）。这里 C=O 基团位于碳链中间——这是一种[[keton]]。这个 C 原子上已经没有 H 了，所以斐林试剂仍是蓝色。\n\n叔醇中，连着 OH 基团的 C 原子上根本没有 H 原子：铜丝仍是黑色。',
        en: 'Propan-2-ol is oxidised to **propanone** CH₃–CO–CH₃ (acetone, found in nail polish remover). Here the C=O group sits in the middle of the chain – this is a [[keton]]. No H is left on the C atom, so the Fehling test stays blue.\n\nIn the tertiary alcohol the C atom carrying the OH group has no H atom at all: the wire stays black.'
      }
    },
    {
      type: 'explain',
      sim: { alc: 'sek', stage: 1, locked: [] },
      text: {
        de: 'Die Regel: Bei der Oxidation verliert das C-Atom mit der OH-Gruppe H-Atome. Es kommt darauf an, wie viele es hat.\n\n<ul><li>**primär** (2 H): Alkohol → Aldehyd → Carbonsäure</li><li>**sekundär** (1 H): Alkohol → Keton, dann ist Schluss</li><li>**tertiär** (0 H): keine Oxidation</li></ul>Mit der [[fehling_probe]] unterscheidet man Aldehyde von Ketonen: Nur Aldehyde lassen sich noch weiter oxidieren.\n\nAuch dein Körper oxidiert Ethanol: in der Leber zuerst zu Ethanal – es trägt zum „Kater“ bei – und dann weiter zur Essigsäure.',
        zh: '规律：氧化时，连着 OH 基团的 C 原子会失去 H 原子。关键在于它有几个 H。\n\n<ul><li>**伯醇**（2 个 H）：醇 → 醛 → 羧酸</li><li>**仲醇**（1 个 H）：醇 → 酮，然后就停止了</li><li>**叔醇**（0 个 H）：不能被氧化</li></ul>用[[fehling_probe]]可以区分醛和酮：只有醛还能被进一步氧化。\n\n你的身体也会氧化乙醇：先在肝脏中变成乙醛——它是造成“宿醉”的原因之一——然后再变成乙酸。',
        en: 'The rule: during oxidation the C atom with the OH group loses H atoms. It depends on how many it has.\n\n<ul><li>**primary** (2 H): alcohol → aldehyde → carboxylic acid</li><li>**secondary** (1 H): alcohol → ketone, and that is the end</li><li>**tertiary** (0 H): no oxidation</li></ul>The [[fehling_probe]] tells aldehydes from ketones: only aldehydes can be oxidised further.\n\nYour body oxidises ethanol too: in the liver first to ethanal – which contributes to the hangover – and then on to acetic acid.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Produkt entsteht, wenn man Propan-1-ol mit heißem Kupferoxid oxidiert?', zh: '用热的氧化铜氧化 1-丙醇，生成什么产物？', en: 'Which product forms when propan-1-ol is oxidised with hot copper oxide?' },
          options: [{ de: 'Propanal', zh: '丙醛', en: 'propanal' }, { de: 'Propanon', zh: '丙酮', en: 'propanone' }, { de: 'Propen', zh: '丙烯', en: 'propene' }],
          answer: 0,
          explain: { de: 'Propan-1-ol ist ein primärer Alkohol (OH am Kettenende): Er wird zum Aldehyd Propanal CH₃–CH₂–CHO oxidiert.', zh: '1-丙醇是伯醇（OH 在链端）：它被氧化成醛——丙醛 CH₃–CH₂–CHO。', en: 'Propan-1-ol is a primary alcohol (OH at the end of the chain): it is oxidised to the aldehyde propanal CH₃–CH₂–CHO.' }
        },
        {
          q: { de: 'Was unterscheidet man mit der Fehling-Probe?', zh: '斐林试验可以区分什么？', en: 'What does the Fehling test tell apart?' },
          options: [{ de: 'Aldehyde von Ketonen', zh: '醛和酮', en: 'aldehydes from ketones' }, { de: 'Alkane von Alkenen', zh: '烷烃和烯烃', en: 'alkanes from alkenes' }, { de: 'Säuren von Basen', zh: '酸和碱', en: 'acids from bases' }],
          answer: 0,
          explain: { de: 'Aldehyde reduzieren die blauen Cu²⁺-Ionen zu rotem Cu₂O, Ketone nicht.', zh: '醛能把蓝色的 Cu²⁺ 离子还原成红色的 Cu₂O，酮则不能。', en: 'Aldehydes reduce the blue Cu²⁺ ions to red Cu₂O, ketones do not.' }
        },
        {
          q: { de: 'Warum lässt sich 2-Methylpropan-2-ol nicht mit Kupferoxid oxidieren?', zh: '为什么 2-甲基-2-丙醇不能被氧化铜氧化？', en: 'Why can 2-methylpropan-2-ol not be oxidised with copper oxide?' },
          options: [{ de: 'Es hat keine OH-Gruppe.', zh: '它没有 OH 基团。', en: 'It has no OH group.' }, { de: 'Am C-Atom mit der OH-Gruppe sitzt kein H-Atom.', zh: '连着 OH 基团的 C 原子上没有 H 原子。', en: 'There is no H atom on the C atom with the OH group.' }, { de: 'Es löst sich nicht in Wasser.', zh: '它不溶于水。', en: 'It does not dissolve in water.' }],
          answer: 1,
          explain: { de: 'Es ist ein tertiärer Alkohol: Das C-Atom mit der OH-Gruppe ist mit drei C-Atomen verbunden und hat kein H-Atom, das es abgeben könnte.', zh: '它是叔醇：连着 OH 基团的 C 原子与三个 C 原子相连，没有可以失去的 H 原子。', en: 'It is a tertiary alcohol: the C atom with the OH group is bonded to three C atoms and has no H atom it could give up.' }
        },
        {
          q: { de: 'Welche Oxidationszahl hat das C-Atom der CHO-Gruppe im Ethanal?', zh: '乙醛中 CHO 基团的 C 原子的氧化数是多少？', en: 'What is the oxidation number of the C atom of the CHO group in ethanal?' },
          options: [{ de: '−I', zh: '−I', en: '−I' }, { de: '+I', zh: '+I', en: '+I' }, { de: '+III', zh: '+III', en: '+III' }],
          answer: 1,
          explain: { de: 'Doppelbindung zu O: +2, Bindung zu H: −1, Bindung zu C: 0 – zusammen +I.', zh: '与 O 的双键：+2，与 H 的键：−1，与 C 的键：0——合计 +I。', en: 'Double bond to O: +2, bond to H: −1, bond to C: 0 – together +I.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { alc: 'prim', stage: 2, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Bei der [[oxidation]] eines Alkohols verliert das C-Atom mit der OH-Gruppe H-Atome; seine [[oxidationszahl]] steigt.</li><li>primär → [[aldehyd]] (–CHO) → [[carbonsaeure]] (–COOH); sekundär → [[keton]] (C=O in der Kette); tertiär → keine Reaktion.</li><li>Nachweise: Kupferoxid wird zu Kupfer (rot); die [[fehling_probe]] ist nur bei Aldehyden positiv (ziegelrotes Cu₂O).</li></ul>',
        zh: '**小结**\n\n<ul><li>醇被[[oxidation]]时，连着 OH 基团的 C 原子失去 H 原子；它的[[oxidationszahl]]升高。</li><li>伯醇 → [[aldehyd]]（–CHO）→ [[carbonsaeure]]（–COOH）；仲醇 → [[keton]]（C=O 在链中间）；叔醇 → 不反应。</li><li>检验：氧化铜变成铜（紫红色）；[[fehling_probe]]只对醛呈阳性（砖红色的 Cu₂O）。</li></ul>',
        en: '**Summary**\n\n<ul><li>In the [[oxidation]] of an alcohol the C atom with the OH group loses H atoms; its [[oxidationszahl]] rises.</li><li>primary → [[aldehyd]] (–CHO) → [[carbonsaeure]] (–COOH); secondary → [[keton]] (C=O inside the chain); tertiary → no reaction.</li><li>Tests: copper oxide turns into copper (red); the [[fehling_probe]] is positive only for aldehydes (brick-red Cu₂O).</li></ul>'
      }
    }
  ]
});
