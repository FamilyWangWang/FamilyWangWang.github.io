/* T-C13 · Tinte aus Tee und Eisen – und wie sie verschwindet / 用茶和铁做墨水，再让它消失 / Ink from tea and iron – and how it vanishes */
Lab.lesson({
  id: 'T-C13',
  requires: [{ src: 'sims/tinte3d.js', module: true }],
  sim: () => Sims.tinte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tinte', ei: 'kein', t: 0, reset: true, locked: ['t', 'mi', 'c', 'p'] },
      text: {
        de: 'Mehr als tausend Jahre lang schrieb man in Europa mit **Eisengallustinte**. Sie entsteht aus Gerbstoffen und Eisensalz. Gerbstoffe gibt es auch in **schwarzem Tee**.\n\nEisen kommt in zwei Formen vor: als Eisen(II)-Ion **Fe²⁺** und als Eisen(III)-Ion **Fe³⁺**, dem ein Elektron mehr fehlt. Probiere beide aus.',
        zh: '欧洲人用**鞣酸铁墨水**写字超过一千年。它由鞣质和铁盐制成，**红茶**里也有鞣质。\n\n铁有两种离子：二价铁 **Fe²⁺** 和三价铁 **Fe³⁺**，后者又少了一个电子。两种都试一试。',
        en: 'For more than a thousand years people in Europe wrote with **iron-gall ink**. It is made from tannins and iron salt. Tannins are found in **black tea** too.\n\nIron comes in two forms: as iron(II) ion **Fe²⁺** and as iron(III) ion **Fe³⁺**, which lacks one electron more. Try both.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tinte', ei: 'fe2', t: 0, hide: true, reset: true, locked: ['ei', 't', 'mi', 'c', 'p'] },
      text: {
        de: 'Tee mit **Eisen(II)-Salz** ist am Anfang noch hell. Man schreibt damit und lässt das Blatt liegen. Was geschieht?',
        zh: '茶加**二价铁盐**，开始时还是浅色的。用它写字，把纸放着。会发生什么？',
        en: 'Tea with **iron(II) salt** is still pale at first. One writes with it and leaves the sheet lying. What happens?'
      },
      options: [
        { de: 'Die Schrift verblasst.', zh: '字迹褪色。', en: 'The writing fades.' },
        { de: 'Nichts, sie bleibt hell.', zh: '没变化，一直是浅色。', en: 'Nothing, it stays pale.' },
        { de: 'Die Schrift wird an der Luft schwarz.', zh: '字迹在空气中变黑。', en: 'The writing turns black in air.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tinte', ei: 'kein', t: 0, reset: true, locked: ['mi', 'c', 'p'] },
      text: {
        de: 'Vergleiche nach **24 Stunden** an der Luft: Tee allein, mit Eisen(II) und mit Eisen(III).',
        zh: '在空气中放 **24 小时**后比较：只有茶、加二价铁、加三价铁。',
        en: 'Compare after **24 hours** in air: tea alone, with iron(II) and with iron(III).'
      },
      goal: s => ['kein', 'fe2', 'fe3'].every(e => s.seen.includes('i:' + e)),
      done: {
        de: 'Tee allein bleibt braun. Eisen(III) wird sofort schwarz, Eisen(II) erst nach Stunden: Der **Sauerstoff** der Luft nimmt ihm ein Elektron weg, aus Fe²⁺ wird Fe³⁺. Nur das bildet mit dem Gerbstoff den schwarzen Farbstoff.',
        zh: '只有茶时仍是棕色。三价铁立刻变黑，二价铁要几个小时：空气中的**氧气**夺走它一个电子，Fe²⁺ 变成 Fe³⁺。只有后者才和鞣质生成黑色物质。',
        en: 'Tea alone stays brown. Iron(III) turns black at once, iron(II) only after hours: the **oxygen** of the air takes an electron from it, Fe²⁺ becomes Fe³⁺. Only that forms the black pigment with the tannin.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', mi: 'vitc', c: 0, p: false, hide: true, reset: true, locked: ['ei', 't', 'mi', 'c', 'p'] },
      text: {
        de: '**Vitamin C** gibt sehr leicht Elektronen ab. Was macht es mit der schwarzen Tinte?',
        zh: '**维生素 C** 很容易给出电子。它会使黑墨水怎样？',
        en: '**Vitamin C** gives away electrons very easily. What does it do to the black ink?'
      },
      options: [
        { de: 'Es macht aus Fe³⁺ wieder Fe²⁺, das Schwarz verschwindet.', zh: '把 Fe³⁺ 变回 Fe²⁺，黑色消失。', en: 'It turns Fe³⁺ back into Fe²⁺, the black disappears.' },
        { de: 'Es macht sie noch schwärzer.', zh: '使它更黑。', en: 'It makes it even blacker.' },
        { de: 'Es überdeckt sie mit Weiß.', zh: '用白色把它盖住。', en: 'It covers it with white.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'weg', mi: 'vitc', c: 0, p: false, reset: true, locked: ['ei', 't', 'mi', 'p'] },
      text: {
        de: 'Gib Vitamin C (0,010 mol/L) zu, bis die Tinte **gerade eben** entfärbt ist.',
        zh: '加入维生素 C（0.010 mol/L），直到墨水**刚好**褪色。',
        en: 'Add vitamin C (0.010 mol/L) until the ink is **just** decolourised.'
      },
      goal: s => s.mi === 'vitc' && (s.c === 4 || s.c === 5) && s.seen.includes('leer:vitc'),
      done: {
        de: '**4 mL** genügen. Du hast gerade titriert: 0,010 mol/L · 0,0040 L = 0,00004 mol, das sind 0,04 mmol Vitamin C. Jedes Teilchen gibt zwei Elektronen ab, also waren **0,08 mmol** Fe³⁺ da.',
        zh: '**4 mL** 就够了。你刚刚做了一次滴定：0.010 mol/L × 0.0040 L = 0.00004 mol，即 0.04 mmol 维生素 C。每个分子给出两个电子，所以原有 **0.08 mmol** Fe³⁺。',
        en: '**4 mL** are enough. You have just titrated: 0.010 mol/L · 0.0040 L = 0.00004 mol, that is 0.04 mmol of vitamin C. Each particle gives two electrons, so there were **0.08 mmol** of Fe³⁺.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'weg', mi: 'saft', c: 0, p: false, reset: true, seen: ['leer:vitc'], locked: ['ei', 't', 'mi', 'p'] },
      text: {
        de: 'Wie viel Vitamin C steckt in **Orangensaft**? Entfärbe die gleiche Menge Tinte mit Saft.',
        zh: '**橙汁**里有多少维生素 C？用橙汁使同样多的墨水褪色。',
        en: 'How much vitamin C is in **orange juice**? Decolourise the same amount of ink with juice.'
      },
      goal: s => s.mi === 'saft' && s.seen.includes('leer:saft') && s.c >= 16 && s.c <= 17,
      done: {
        de: '16 mL, viermal so viel wie von der bekannten Lösung. Der Saft enthält also ein Viertel: **0,0025 mol/L**, das sind rund 440 mg pro Liter.',
        zh: '16 mL，是已知溶液的四倍。所以橙汁的浓度是它的四分之一：**0.0025 mol/L**，约每升 440 mg。',
        en: '16 mL, four times as much as of the known solution. So the juice contains a quarter: **0.0025 mol/L**, that is about 440 mg per litre.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'weg', mi: 'zitrone', c: 0, p: false, reset: true, seen: ['leer:vitc', 'leer:saft'], locked: ['ei', 't', 'mi', 'p'] },
      text: {
        de: 'Liegt es vielleicht nur an der **Säure** im Saft? Mach die Gegenprobe: 20 mL Citronensäure ohne Vitamin C.',
        zh: '会不会只是橙汁里的**酸**在起作用？做个对照：20 mL 不含维生素 C 的柠檬酸。',
        en: 'Is it perhaps only the **acid** in the juice? Do the cross-check: 20 mL of citric acid without vitamin C.'
      },
      goal: s => s.seen.includes('voll:zitrone'),
      done: {
        de: 'Noch 60 % schwarz. Die Säure hellt zwar etwas auf, weil sie Eisen an sich bindet. Entfärben kann sie die Tinte nicht. Genau genommen misst man mit dem Saft deshalb ein klein wenig zu viel Vitamin C.',
        zh: '还有 60 % 的黑色。酸会结合一部分铁，使颜色变浅一些，但不能使墨水褪尽。所以严格说来，用橙汁测出的维生素 C 会稍微偏高。',
        en: 'Still 60 % black. The acid does lighten it a little because it binds iron. It cannot decolourise the ink. Strictly speaking, one therefore measures slightly too much vitamin C with the juice.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'weg', mi: 'vitc', c: 4, p: false, reset: true, seen: ['leer:vitc'], locked: ['ei', 't', 'mi', 'c'] },
      text: {
        de: 'Ist die Tinte jetzt zerstört? Gib zur entfärbten Lösung einige Tropfen **Wasserstoffperoxid**, einen Stoff, der Elektronen nimmt.',
        zh: '墨水被毁掉了吗？往褪色的溶液里滴几滴**过氧化氢**，它会夺取电子。',
        en: 'Is the ink destroyed now? Add a few drops of **hydrogen peroxide** to the decolourised solution, a substance that takes electrons.'
      },
      goal: s => s.seen.includes('zurueck:vitc'),
      done: {
        de: 'Das Schwarz ist wieder da! Das Eisen war die ganze Zeit im Glas, nur als Fe²⁺. Mit solchen Reaktionen macht man auch verblasste alte Handschriften wieder lesbar, heute aber lieber mit UV-Licht.',
        zh: '黑色又回来了！铁一直在杯子里，只是成了 Fe²⁺。人们曾用类似的反应使褪色的古代手稿重新显现，不过现在更愿意用紫外线。',
        en: 'The black is back! The iron was in the glass all the time, only as Fe²⁺. With such reactions faded old manuscripts have been made readable again, but today UV light is preferred.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Fe²⁺ wird zu Fe³⁺. Was ist geschehen?', zh: 'Fe²⁺ 变成 Fe³⁺。发生了什么？', en: 'Fe²⁺ becomes Fe³⁺. What has happened?' },
          options: [
            { de: 'Es hat ein Elektron aufgenommen.', zh: '得到一个电子。', en: 'It has taken up an electron.' },
            { de: 'Es hat ein Elektron abgegeben.', zh: '失去一个电子。', en: 'It has given up an electron.' },
            { de: 'Es hat ein Proton abgegeben.', zh: '失去一个质子。', en: 'It has given up a proton.' }
          ],
          answer: 1,
          explain: { de: 'Elektronen abgeben heißt Oxidation.', zh: '失去电子叫氧化。', en: 'Giving up electrons is called oxidation.' }
        },
        {
          q: {
            de: 'Ein anderer Saft entfärbt dieselbe Tintenmenge schon mit 8 mL. Wie viel Vitamin C enthält er im Vergleich zum Orangensaft (16 mL)?',
            zh: '另一种果汁只用 8 mL 就使同样多的墨水褪色。与橙汁（16 mL）相比，它含多少维生素 C？',
            en: 'Another juice decolourises the same amount of ink with only 8 mL. How much vitamin C does it contain compared with the orange juice (16 mL)?'
          },
          options: [
            { de: 'doppelt so viel je Liter', zh: '每升多一倍', en: 'twice as much per litre' },
            { de: 'halb so viel je Liter', zh: '每升一半', en: 'half as much per litre' },
            { de: 'gleich viel', zh: '一样多', en: 'the same' }
          ],
          answer: 0,
          explain: {
            de: 'Halbes Volumen für dieselbe Menge, also doppelte Konzentration.',
            zh: '体积减半就含同样的量，所以浓度加倍。',
            en: 'Half the volume for the same amount, so twice the concentration.'
          }
        },
        {
          q: { de: 'Warum war die Probe mit reiner Citronensäure nötig?', zh: '为什么需要做纯柠檬酸那一组？', en: 'Why was the test with pure citric acid needed?' },
          options: [
            { de: 'Weil Säure billiger ist.', zh: '因为酸更便宜。', en: 'Because acid is cheaper.' },
            { de: 'Weil die Tinte sonst eintrocknet.', zh: '否则墨水会干掉。', en: 'Because the ink would dry up otherwise.' },
            { de: 'Um zu prüfen, ob die Säure allein schon entfärbt.', zh: '检验酸本身是否就能褪色。', en: 'To check whether the acid alone decolourises.' }
          ],
          answer: 2,
          explain: {
            de: 'Im Saft stecken Säure und Vitamin C. Man muss ihre Wirkungen trennen.',
            zh: '果汁里既有酸又有维生素 C，必须把两者的作用分开。',
            en: 'The juice contains acid and vitamin C. One has to separate their effects.'
          }
        }
      ]
    }
  ]
});
