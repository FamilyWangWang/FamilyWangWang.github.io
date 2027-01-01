/* IR-C12 · Wenn die Bilderkennung irrt / 当图像识别出错时 / When image recognition is wrong */
Lab.lesson({
  id: 'IR-C12',
  requires: [{ src: 'sims/irrtum3d.js', module: true }],
  sim: () => Sims.irrtum3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schwelle', t: 50, locked: ['t'] },
      text: {
        de: 'Eine KI sieht Pilzfotos an und gibt jedem eine **Punktzahl** von 0 bis 100: Wie sehr sieht er nach Giftpilz aus? Jemand muss festlegen, ab welcher Punktzahl sie **warnt**.\n\nRot sind hier die wirklich giftigen, braun die essbaren. Ein × bedeutet: Die KI lag falsch. Alle Zahlen sind erfunden. **Vertraue bei echten Pilzen nie einer App.**',
        zh: '一个人工智能看蘑菇照片，给每张打 0 到 100 **分**：看上去有多像毒蘑菇？必须有人决定，从多少分起要**警告**。\n\n这里红色的是真有毒的，棕色的是可以吃的。× 表示人工智能判断错了。所有数字都是虚构的。**真采蘑菇时绝不要相信手机应用。**',
        en: 'An AI looks at photos of mushrooms and gives each a **score** from 0 to 100: how much does it look like a poisonous one? Somebody has to decide from which score on it gives a **warning**.\n\nRed here are the really poisonous ones, brown the edible ones. A × means: the AI was wrong. All numbers are made up. **With real mushrooms never trust an app.**'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schwelle', t: 30, hide: true, locked: ['t'] },
      text: {
        de: 'Bei Schwelle 50 übersieht die KI 3 giftige Pilze und warnt bei 2 essbaren zu Unrecht. Jetzt soll sie schon ab **30** Punkten warnen. Was passiert?',
        zh: '阈值为 50 时，人工智能漏掉 3 个毒蘑菇，对 2 个可食的误报。现在从 **30** 分起就警告。会怎样？',
        en: 'At threshold 50 the AI misses 3 poisonous mushrooms and wrongly warns about 2 edible ones. Now it is to warn from **30** points on. What happens?'
      },
      options: [
        { de: 'Weniger übersehene, mehr Fehlalarme', zh: '漏掉的变少，误报变多', en: 'Fewer missed, more false alarms' },
        { de: 'Beide Fehler werden weniger.', zh: '两种错误都变少', en: 'Both mistakes become fewer.' },
        { de: 'Mehr übersehene, weniger Fehlalarme', zh: '漏掉的变多，误报变少', en: 'More missed, fewer false alarms' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schwelle', t: 50, reset: true },
      text: {
        de: 'Suche die Schwelle **ohne übersehene** Giftpilze und die kleinste **ohne Fehlalarm**.',
        zh: '找出**一个毒蘑菇也不漏**的阈值，以及**没有误报**的最低阈值。',
        en: 'Find the threshold **without missed** poisonous mushrooms and the lowest one **without a false alarm**.'
      },
      goal: s => s.seen.includes('t:30') && s.seen.includes('t:70'),
      done: {
        de: 'Bei 30 wird keiner übersehen, dafür gibt es 4 Fehlalarme. Bei 70 gibt es keinen Fehlalarm, aber 5 Giftpilze rutschen durch.\n\nBeides zugleich geht hier nicht, weil sich die Punktzahlen **überlappen**. Welcher Fehler schlimmer ist, kann die KI nicht wissen. Das müssen Menschen entscheiden: bei Giftpilzen lieber zu oft warnen, beim Spamfilter lieber eine Werbung durchlassen als eine wichtige Mail löschen.',
        zh: '阈值 30 时一个也不漏，但有 4 次误报。70 时没有误报，却放过了 5 个毒蘑菇。\n\n这里两者不可兼得，因为两类的分数**有重叠**。哪种错误更严重，人工智能无从知道，必须由人来决定：对毒蘑菇，宁可多警告；对垃圾邮件过滤器，宁可放过一封广告，也别删掉重要邮件。',
        en: 'At 30 none is missed, but there are 4 false alarms. At 70 there is no false alarm, but 5 poisonous mushrooms slip through.\n\nBoth at once is not possible here because the scores **overlap**. The AI cannot know which mistake is worse. People have to decide that: with poisonous mushrooms rather warn too often, with a spam filter rather let an advert through than delete an important mail.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'haeufig', h: 20, hide: true, locked: ['h'] },
      text: {
        de: 'Eine Wildkamera macht 1000 Bilder. Nur auf **20** ist ein Eisvogel. Die KI meldet 90 % der Eisvögel. Bei den anderen Bildern meldet sie in 5 % der Fälle fälschlich „Eisvogel“. Wie viele ihrer Meldungen stimmen?',
        zh: '野外相机拍了 1000 张照片，只有 **20** 张上有翠鸟。人工智能能报出其中 90%。对其他照片，它有 5% 的情况会误报“翠鸟”。它的报告中有多少是对的？',
        en: 'A wildlife camera takes 1000 pictures. Only **20** show a kingfisher. The AI reports 90% of the kingfishers. For the other pictures it wrongly reports “kingfisher” in 5% of cases. How many of its reports are right?'
      },
      options: [{ de: 'rund 90 %', zh: '约 90%', en: 'about 90%' }, { de: 'rund 95 %', zh: '约 95%', en: 'about 95%' }, { de: 'rund 27 %', zh: '约 27%', en: 'about 27%' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'haeufig', h: 500, reset: true },
      text: { de: 'Vergleiche **500**, **100** und **20** Eisvögel.', zh: '比较 **500**、**100** 和 **20** 只翠鸟的情况。', en: 'Compare **500**, **100** and **20** kingfishers.' },
      goal: s => ['h:500', 'h:100', 'h:20'].every(x => s.seen.includes(x)),
      done: {
        de: '95 %, 67 %, 27 %. Die KI ist jedes Mal dieselbe!\n\nBei 20 Eisvögeln meldet sie 18 richtig. Aber 5 % von 980 anderen Bildern sind auch schon 49. Ist etwas **selten**, kommen die meisten Alarme von den vielen gewöhnlichen Fällen. Deshalb prüft man einen Treffer besser noch einmal, bevor man ihm glaubt.',
        zh: '95%、67%、27%。每次都是同一个人工智能！\n\n有 20 只翠鸟时，它正确报出 18 只。但另外 980 张照片的 5% 就已经是 49 张。当某样东西很**罕见**时，大多数警报都来自大量普通的情况。所以，相信一次“命中”之前，最好再检查一遍。',
        en: '95%, 67%, 27%. The AI is the same every time!\n\nWith 20 kingfishers it reports 18 correctly. But 5% of the 980 other pictures are already 49. If something is **rare**, most alarms come from the many ordinary cases. So it is better to check a hit once more before you believe it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'trick', b: 'hs', hide: true, locked: ['b'] },
      text: {
        de: 'Eine andere KI soll Hunde und Wölfe unterscheiden. Auf den Übungsbildern standen **alle Wölfe im Schnee** und **alle Hunde auf der Wiese**. Dort machte sie keinen einzigen Fehler. Im Modell hat sie dabei nur auf den Hintergrund geachtet. Was sagt sie zu einem **Hund im Schnee**?',
        zh: '另一个人工智能要区分狗和狼。训练图片上，**狼全在雪地里**，**狗全在草地上**。它在这些图上一次也没错。在这个模型里，它其实只看了背景。对一张**雪地里的狗**，它会说什么？',
        en: 'Another AI is to tell dogs from wolves. In the training pictures **all wolves stood in snow** and **all dogs on meadows**. There it did not make a single mistake. In the model it only paid attention to the background. What does it say about a **dog in snow**?'
      },
      options: [
        { de: 'Hund', zh: '狗', en: 'dog' },
        { de: 'Wolf', zh: '狼', en: 'wolf' },
        { de: 'Sie sagt, dass sie unsicher ist.', zh: '它说没把握。', en: 'It says that it is not sure.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'trick', b: 'ws', reset: true },
      text: { de: 'Zeige ihr alle **vier** Bilder.', zh: '把**四张**图都给它看。', en: 'Show it all **four** pictures.' },
      goal: s => ['b:ws', 'b:hw', 'b:hs', 'b:ww'].every(x => s.seen.includes(x)),
      done: {
        de: 'Zwei richtig, zwei falsch. Die KI hat gelernt, **Schnee** zu erkennen, nicht Wölfe. Forscher haben 2016 genau so ein Beispiel absichtlich gebaut, um zu zeigen, wie leicht man darauf hereinfällt.\n\nEine KI weiß nicht, worauf es uns ankommt. Sie nimmt den einfachsten Hinweis, der bei den Übungsbildern funktioniert. Darum müssen Übungsbilder **vielfältig** sein, und man testet mit Bildern, die sie noch nie gesehen hat.',
        zh: '两对两错。这个人工智能学会的是认**雪**，而不是认狼。2016 年，研究者特意做了这样一个例子，说明人多么容易上当。\n\n人工智能不知道我们在意的是什么。它用的是训练图片上行得通的最简单的线索。所以训练图片必须**多种多样**，还要用它从没见过的图片来测试。',
        en: 'Two right, two wrong. The AI has learned to recognise **snow**, not wolves. In 2016 researchers deliberately built just such an example to show how easily one falls for it.\n\nAn AI does not know what matters to us. It takes the simplest clue that works for the training pictures. So training pictures must be **varied**, and you test with pictures that it has never seen.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'trick', b: 'ww' },
      text: {
        de: 'Solche Fehler können Menschen schaden. Manche Programme zur Gesichtserkennung erkannten Menschen mit dunkler Haut deutlich schlechter, weil sie in den Übungsbildern zu selten vorkamen.\n\nFrage deshalb bei jeder KI: Womit wurde sie geübt? Welche Fehler macht sie, und wen treffen sie? Wer entscheidet am Ende?\n\n**Zum Ausprobieren:** Lass eine Pflanzen-App dieselbe Blume von vorn, von hinten und im Schatten bestimmen. Bekommst du jedes Mal dieselbe Antwort?',
        zh: '这样的错误会伤害人。有些人脸识别程序识别深色皮肤的人时明显更差，因为训练图片里这样的人太少。\n\n所以对每个人工智能都要问：它用什么训练的？它会犯哪些错误，谁会受影响？最后由谁决定？\n\n**动手试试：** 用识别植物的应用拍同一朵花：正面、背面、在阴影里。每次答案都一样吗？',
        en: 'Such mistakes can harm people. Some face recognition programs recognised people with dark skin markedly worse because they were too rare in the training pictures.\n\nSo with every AI ask: what was it trained with? Which mistakes does it make, and whom do they hit? Who decides in the end?\n\n**To try out:** let a plant app identify the same flower from the front, from behind and in the shade. Do you get the same answer every time?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Warnung springt erst bei einer **höheren** Punktzahl an als bisher. Was kann dadurch **nicht** mehr werden?',
            zh: '警告的分数线**提高**了。哪一样**不可能**因此增多？',
            en: 'A warning now only goes off at a **higher** score than before. What can **not** become more because of this?'
          },
          options: [
            { de: 'die übersehenen Fälle', zh: '漏掉的情况', en: 'the missed cases' },
            { de: 'die Fehlalarme', zh: '误报', en: 'the false alarms' },
            { de: 'beides kann mehr werden', zh: '两种都可能增多', en: 'both can become more' }
          ],
          answer: 1,
          explain: { de: 'Es wird seltener gewarnt, also auch seltener falsch.', zh: '警告变少，误报也只会更少或不变。', en: 'Warnings become rarer, so wrong ones too.' }
        },
        {
          q: {
            de: '1000 Bilder, 200 mit Reh. Die KI meldet 80 % der Rehe und bei 10 % der anderen fälschlich ein Reh. Wie viele Meldungen gibt es?',
            zh: '1000 张图，200 张有狍子。人工智能报出其中 80%，对其他图有 10% 误报。一共报告多少次？',
            en: '1000 pictures, 200 with a deer. The AI reports 80% of the deer and wrongly reports a deer in 10% of the others. How many reports are there?'
          },
          options: [{ de: '160', zh: '160', en: '160' }, { de: '180', zh: '180', en: '180' }, { de: '240', zh: '240', en: '240' }],
          answer: 2,
          explain: {
            de: '160 richtige und 80 falsche. Es stimmen also zwei Drittel.',
            zh: '160 次正确，80 次错误，所以三分之二是对的。',
            en: '160 right and 80 wrong ones. So two thirds are right.'
          }
        },
        {
          q: {
            de: 'Eine KI erkennt auf den Übungsbildern alles richtig. Was weiß man dann?',
            zh: '人工智能在训练图片上全部答对。这说明什么？',
            en: 'An AI recognises everything correctly in the training pictures. What do you know then?'
          },
          options: [
            { de: 'Noch wenig. Man muss sie mit neuen Bildern testen.', zh: '还说明不了什么，要用新图片测试。', en: 'Little so far. It must be tested with new pictures.' },
            { de: 'Sie macht nie Fehler.', zh: '它从不出错。', en: 'It never makes mistakes.' },
            { de: 'Sie versteht, was ein Wolf ist.', zh: '它懂得什么是狼。', en: 'It understands what a wolf is.' }
          ],
          answer: 0,
          explain: {
            de: 'Sie könnte sich an einen Nebenhinweis wie den Schnee gehängt haben.',
            zh: '它可能依赖了雪这样的无关线索。',
            en: 'It may have latched on to a side clue like the snow.'
          }
        },
        {
          q: { de: 'Wie hilft man der Hund-Wolf-KI am besten?', zh: '怎样最能帮助区分狗和狼的人工智能？', en: 'How do you best help the dog-and-wolf AI?' },
          options: [
            { de: 'dieselben Übungsbilder noch öfter zeigen', zh: '把同样的训练图片再多看几遍', en: 'show the same training pictures even more often' },
            { de: 'mit Hunden im Schnee und Wölfen auf Wiesen üben', zh: '用雪地里的狗和草地上的狼训练', en: 'train with dogs in snow and wolves on meadows' },
            { de: 'nur noch Bilder im Schnee benutzen, auf denen Wölfe sind', zh: '只用雪地里的狼的图片', en: 'use only pictures of wolves in snow' }
          ],
          answer: 1,
          explain: { de: 'Dann hilft der Hintergrund nicht mehr weiter.', zh: '这样背景就不再有用。', en: 'Then the background no longer helps.' }
        }
      ]
    }
  ]
});
