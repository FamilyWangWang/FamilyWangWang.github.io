/* P-C02 · Vierfeldertafel und bedingte Wahrscheinlichkeit / 四格表与条件概率 / Two-way tables and conditional probability */
const LOCK_ALL = ['prev', 'sens', 'spec', 'onlyPos'];
Lab.lesson({
  id: 'P-C02',
  requires: ['sims/crowd.js', { src: 'sims/crowd3d.js', module: true }],
  sim: () => Sims.crowd3d({ prev: 5, sens: 90, spec: 90 }),
  steps: [
    {
      type: 'explain',
      sim: { prev: 5, sens: 90, spec: 90, onlyPos: false, hide: true, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Auf dem Tisch stehen 400 Menschen. 5 % von ihnen, also 20, haben eine bestimmte Krankheit (rot). Alle machen einen Schnelltest:\n\n<ul><li>Bei Kranken zeigt er in 90 % der Fälle „positiv“.</li><li>Bei Gesunden zeigt er in 90 % der Fälle richtig „negativ“ – bei 10 % aber fälschlich „positiv“.</li></ul>Ein gelber Punkt über dem Kopf heißt: Test positiv. Die Tabelle unten ist eine [[vierfeldertafel]]: Sie zählt alle vier Kombinationen.',
        zh: '桌上站着 400 个人。其中 5 %，也就是 20 人，患有某种疾病（红色）。所有人都做了一次快速检测：\n\n<ul><li>对患者，检测有 90 % 的情况显示“阳性”。</li><li>对健康的人，检测有 90 % 的情况正确地显示“阴性”——但有 10 % 错误地显示“阳性”。</li></ul>头上的黄点表示：检测阳性。下面的表格是一张[[vierfeldertafel]]：它统计了全部四种组合。',
        en: '400 people stand on the table. 5 % of them, that is 20, have a certain illness (red). Everybody takes a rapid test:\n\n<ul><li>For ill people it shows “positive” in 90 % of cases.</li><li>For healthy people it correctly shows “negative” in 90 % of cases – but wrongly “positive” in 10 %.</li></ul>A yellow dot above the head means: test positive. The table below is a [[vierfeldertafel]]: it counts all four combinations.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Lena bekommt ein positives Testergebnis. Wie wahrscheinlich ist es, dass sie wirklich krank ist?',
        zh: '莉娜的检测结果是阳性。她真的患病的可能性有多大？',
        en: 'Lena gets a positive test result. How likely is it that she is really ill?'
      },
      options: [
        { de: 'etwa 90 % – der Test ist ja zu 90 % richtig', zh: '大约 90 %——检测有 90 % 是对的嘛', en: 'about 90 % – the test is right 90 % of the time' },
        { de: 'nur etwa ein Drittel', zh: '只有大约三分之一', en: 'only about a third' },
        { de: 'etwa 5 % – so viele sind krank', zh: '大约 5 %——患病的就这么多', en: 'about 5 % – that is how many are ill' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['prev', 'sens', 'spec'] },
      text: {
        de: 'Schalte „nur positiv Getestete zeigen“ ein. Jetzt stehen nur noch die Menschen mit gelbem Punkt da – zu ihnen gehört Lena. Wie viele davon sind rot?',
        zh: '打开“只显示检测为阳性的人”。现在只剩下头上有黄点的人——莉娜就在其中。他们中有多少是红色的？',
        en: 'Switch on “Show only those who tested positive”. Now only the people with a yellow dot are left – Lena is one of them. How many of them are red?'
      },
      goal: s => s.onlyPos,
      done: {
        de: '56 Menschen sind positiv getestet: 18 Kranke (90 % von 20) und 38 Gesunde (10 % von 380). Nur 18 von 56 sind krank:\n\n<span class="formula">P(krank | positiv) = 18 : 56 ≈ 0,32</span>\n\nDie vielen Gesunden erzeugen zusammen mehr falsche Alarme, als es überhaupt Kranke gibt.',
        zh: '有 56 人检测为阳性：18 个患者（20 人的 90 %）和 38 个健康的人（380 人的 10 %）。56 人中只有 18 人患病：\n\n<span class="formula">P(患病 | 阳性) = 18 ÷ 56 ≈ 0.32</span>\n\n健康的人很多，他们加起来产生的误报比患者总数还多。',
        en: '56 people tested positive: 18 ill (90 % of 20) and 38 healthy (10 % of 380). Only 18 of 56 are ill:\n\n<span class="formula">P(ill | positive) = 18 ÷ 56 ≈ 0.32</span>\n\nThe many healthy people together produce more false alarms than there are ill people at all.'
      }
    },
    {
      type: 'explain',
      sim: { hide: false, locked: LOCK_ALL },
      text: {
        de: 'P(K | +) liest man „Wahrscheinlichkeit für krank, **unter der Bedingung** positiv“ – eine [[bedingte_w]]. Man rechnet nur noch in der Spalte „positiv“ der Vierfeldertafel: 18 von 56.\n\nVerwechsle sie nicht mit P(+ | K) = 18 : 20 = 0,9: Das ist die Wahrscheinlichkeit, dass ein **Kranker** positiv getestet wird – man rechnet nur in der Zeile „krank“. Die beiden Zahlen beantworten ganz verschiedene Fragen.',
        zh: 'P(K | +) 读作“在阳性**的条件下**患病的概率”——这是一个[[bedingte_w]]。只在四格表的“阳性”那一列里计算：56 人中的 18 人。\n\n不要把它和 P(+ | K) = 18 ÷ 20 = 0.9 混淆：那是一个**患者**被检测为阳性的概率——只在“患病”那一行里计算。这两个数回答的是完全不同的问题。',
        en: 'P(K | +) is read “probability of ill, **given** positive” – a [[bedingte_w]]. You only count within the column “positive” of the two-way table: 18 of 56.\n\nDo not confuse it with P(+ | K) = 18 ÷ 20 = 0.9: that is the probability that an **ill** person tests positive – you only count within the row “ill”. The two numbers answer completely different questions.'
      }
    },
    {
      type: 'task',
      sim: { onlyPos: true, locked: ['sens', 'spec'] },
      text: {
        de: 'Was ändert sich, wenn die Krankheit häufiger ist? Stelle den Anteil der Kranken auf **20 %**.',
        zh: '如果这种病更常见，会有什么变化？把患病比例调到 **20 %**。',
        en: 'What changes if the illness is more common? Set the share of ill people to **20 %**.'
      },
      goal: s => s.prev === 20,
      done: {
        de: 'Jetzt sind 80 krank: 72 positive Kranke, und 10 % von 320 Gesunden = 32 falsch Positive. P(krank | positiv) = 72 : 104 ≈ 0,69. Dasselbe positive Ergebnis sagt viel mehr aus, wenn die Krankheit häufig ist. Deshalb testet man bei seltenen Krankheiten nach einem positiven Ergebnis noch einmal genauer nach.',
        zh: '现在有 80 人患病：72 个阳性患者；另外 320 个健康人的 10 % = 32 个假阳性。P(患病 | 阳性) = 72 ÷ 104 ≈ 0.69。同样是阳性结果，在疾病常见时可信得多。所以对罕见病，检测阳性后还要再做更准确的检查。',
        en: 'Now 80 are ill: 72 ill and positive, and 10 % of 320 healthy = 32 false positives. P(ill | positive) = 72 ÷ 104 ≈ 0.69. The same positive result tells you much more when the illness is common. That is why, for rare illnesses, a positive result is followed by a more precise second test.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In einer Klasse mit 30 Kindern sind 16 Mädchen. 6 Mädchen und 4 Jungen tragen eine Brille. Wie groß ist P(Brille | Mädchen)?', zh: '一个班 30 个孩子，其中 16 个女生。6 个女生和 4 个男生戴眼镜。P(戴眼镜 | 女生) 是多少？', en: 'A class of 30 children has 16 girls. 6 girls and 4 boys wear glasses. What is P(glasses | girl)?' },
          options: [{ de: '6/30 = 1/5', zh: '6/30 = 1/5', en: '6/30 = 1/5' }, { de: '6/10 = 3/5', zh: '6/10 = 3/5', en: '6/10 = 3/5' }, { de: '6/16 = 3/8', zh: '6/16 = 3/8', en: '6/16 = 3/8' }],
          answer: 2,
          explain: { de: 'Bedingung „Mädchen“: nur die 16 Mädchen zählen, davon 6 mit Brille.', zh: '条件“女生”：只看 16 个女生，其中 6 个戴眼镜。', en: 'Condition “girl”: only the 16 girls count, 6 of them with glasses.' }
        },
        {
          q: { de: 'Und P(Mädchen | Brille)?', zh: 'P(女生 | 戴眼镜) 呢？', en: 'And P(girl | glasses)?' },
          options: [{ de: '6/10 = 3/5', zh: '6/10 = 3/5', en: '6/10 = 3/5' }, { de: '6/16 = 3/8', zh: '6/16 = 3/8', en: '6/16 = 3/8' }, { de: '16/30', zh: '16/30', en: '16/30' }],
          answer: 0,
          explain: { de: 'Jetzt ist „Brille“ die Bedingung: 10 Kinder tragen eine Brille, 6 davon sind Mädchen.', zh: '现在条件是“戴眼镜”：10 个孩子戴眼镜，其中 6 个是女生。', en: 'Now “glasses” is the condition: 10 children wear glasses, 6 of them girls.' }
        },
        {
          q: { de: 'Ein Test erkennt 99 % der Kranken. Was folgt daraus für P(krank | positiv)?', zh: '一种检测能查出 99 % 的患者。由此能得出 P(患病 | 阳性) 是多少吗？', en: 'A test detects 99 % of ill people. What follows for P(ill | positive)?' },
          options: [{ de: 'Sie ist 99 %.', zh: '是 99 %。', en: 'It is 99 %.' }, { de: 'Ohne die Häufigkeit der Krankheit und die Fehlerrate bei Gesunden kann man sie nicht angeben.', zh: '不知道患病率和健康人中的误报率，就无法确定。', en: 'Without knowing how common the illness is and the error rate among healthy people, you cannot tell.' }, { de: 'Sie ist 1 %.', zh: '是 1 %。', en: 'It is 1 %.' }],
          answer: 1,
          explain: { de: '99 % ist P(+ | K). Für P(K | +) braucht man die ganze Vierfeldertafel – wie in diesem Versuch.', zh: '99 % 是 P(+ | K)。要求 P(K | +)，需要完整的四格表——就像这个实验一样。', en: '99 % is P(+ | K). For P(K | +) you need the whole two-way table – as in this experiment.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { prev: 5, onlyPos: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[vierfeldertafel]] zählt die vier Kombinationen zweier Merkmale (hier: krank/gesund und positiv/negativ).</li><li>[[bedingte_w]] P(A | B): Man betrachtet nur die Fälle, in denen B eingetreten ist: P(A | B) = Anzahl(A und B) : Anzahl(B).</li><li>P(A | B) und P(B | A) sind im Allgemeinen verschieden.</li><li>Bei seltenen Krankheiten sind viele positive Tests falscher Alarm.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[vierfeldertafel]]统计两个特征的四种组合（这里是患病/健康和阳性/阴性）。</li><li>[[bedingte_w]] P(A | B)：只看 B 发生了的情况：P(A | B) = (A 且 B 的个数) ÷ (B 的个数)。</li><li>一般来说 P(A | B) 和 P(B | A) 不一样。</li><li>对罕见病来说，很多阳性结果都是误报。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[vierfeldertafel]] counts the four combinations of two features (here: ill/healthy and positive/negative).</li><li>[[bedingte_w]] P(A | B): only look at the cases in which B happened: P(A | B) = number(A and B) ÷ number(B).</li><li>P(A | B) and P(B | A) are in general different.</li><li>For rare illnesses many positive tests are false alarms.</li></ul>'
      }
    }
  ]
});
