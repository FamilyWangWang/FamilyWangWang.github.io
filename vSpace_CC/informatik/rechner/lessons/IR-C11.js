/* IR-C11 · Wie ein Computer Wörter versteht und Sätze schreibt / 计算机怎样理解词语、写出句子 / How a computer understands words and writes sentences */
Lab.lesson({
  id: 'IR-C11',
  requires: [{ src: 'sims/wort3d.js', module: true }],
  sim: () => Sims.wort3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'nah', wort: 'koenig', hide: true, reset: true, locked: ['wort'] },
      text: {
        de: 'Ein Computer rechnet mit Zahlen. Was soll er mit dem Wort „Apfel“ anfangen? Der Trick: Jedes Wort bekommt einen **Platz im Raum**, also drei Zahlen.\n\nWörter, die in Texten in ähnlicher Umgebung stehen, landen nah beieinander. In echten Programmen sind es nicht 3, sondern Hunderte oder Tausende Zahlen pro Wort. Unsere Plätze sind vereinfacht und von Hand gewählt.',
        zh: '计算机用数字计算。“苹果”这个词它该怎么处理？窍门是：每个词得到**空间里的一个位置**，也就是三个数。\n\n在文本里周围环境相似的词，会靠在一起。真正的程序里，每个词不是 3 个数，而是几百甚至几千个。我们这里的位置是简化过的，由人工选定。',
        en: 'A computer calculates with numbers. What is it to do with the word "apple"? The trick: every word gets a **place in space**, that is three numbers.\n\nWords that stand in similar surroundings in texts end up close together. In real programs it is not 3 but hundreds or thousands of numbers per word. Our places are simplified and chosen by hand.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'nah', wort: 'koenig', reset: true },
      text: { de: 'Such zu **Katze** und zu **Apfel** das nächste Wort.', zh: '找出离**猫**和**苹果**最近的词。', en: 'Look for the nearest word to **cat** and to **apple**.' },
      goal: s => s.seen.includes('n:katze') && s.seen.includes('n:apfel'),
      done: {
        de: 'Bei der Katze ist der Hund, beim Apfel die Birne. Der kleinste Abstand bedeutet: Die Wörter passen in ähnliche Sätze. „Ich esse eine Birne“ geht auch mit Apfel, aber kaum mit König.',
        zh: '猫旁边是狗，苹果旁边是梨。距离最小意味着：这两个词能放进相似的句子。“我吃了一个梨”换成苹果也行，换成国王就不像话了。',
        en: 'Next to the cat is the dog, next to the apple the pear. The smallest distance means: the words fit into similar sentences. "I am eating a pear" also works with an apple, but hardly with a king.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rechnen', auf: 'k', hide: true, reset: true, locked: ['auf'] },
      text: {
        de: 'Mit Plätzen kann man rechnen. Der grüne Pfeil führt von **Mann** zu **Frau**. Denselben Pfeil setzen wir jetzt beim **König** an. Bei welchem Wort landet man?',
        zh: '有了位置就能计算。绿色箭头从**男人**指向**女人**。现在把同样的箭头接在**国王**上。会到哪个词？',
        en: 'You can calculate with places. The green arrow leads from **man** to **woman**. Now we attach the same arrow to the **king**. At which word do you land?'
      },
      options: [{ de: 'Prinz', zh: '王子', en: 'prince' }, { de: 'Königin', zh: '女王', en: 'queen' }, { de: 'Mädchen', zh: '女孩', en: 'girl' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rechnen', auf: 'k', reset: true },
      text: { de: 'Prüfe es. Rechne danach auch **Prinz − Junge + Mädchen**.', zh: '检验一下。再算算**王子 − 男孩 + 女孩**。', en: 'Check it. Then also work out **prince − boy + girl**.' },
      goal: s => s.seen.includes('r:k') && s.seen.includes('r:p'),
      done: {
        de: 'Königin und Prinzessin! Der Pfeil „männlich zu weiblich“ ist überall fast gleich. Bedeutungen sind zu Richtungen im Raum geworden. Bei echten Daten klappt das oft, aber nicht immer so genau.',
        zh: '女王和公主！“男到女”的箭头在哪里都差不多。含义变成了空间里的方向。用真实数据时往往也行，但不总是这么准。',
        en: 'Queen and princess! The arrow "male to female" is almost the same everywhere. Meanings have become directions in space. With real data this often works, but not always so precisely.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'text', art: 'haeufig', n: 1, hide: true, locked: ['art', 'n'] },
      text: {
        de: 'Nun soll der Computer **schreiben**. Er hat einen kurzen Text gelesen und gezählt, welches Wort wie oft auf welches folgt. Er nimmt immer das **häufigste** nächste Wort und schaut nur auf das letzte. Was für ein Text entsteht?',
        zh: '现在让计算机来**写**。它读了一小段文字，数过哪个词后面跟哪个词、各有几次。它总是取**最常见的**下一个词，而且只看最后一个词。会写出什么样的文字？',
        en: 'Now the computer is to **write**. It has read a short text and counted which word follows which how often. It always takes the **most frequent** next word and looks only at the last one. What kind of text arises?'
      },
      options: [
        { de: 'Er wiederholt sich im Kreis.', zh: '不断兜圈子重复。', en: 'It repeats itself in a circle.' },
        { de: 'genau der gelesene Text', zh: '和读过的一模一样', en: 'exactly the text it has read' },
        { de: 'eine immer spannendere Geschichte', zh: '越来越精彩的故事', en: 'a more and more exciting story' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'text', art: 'haeufig', n: 1, reset: true },
      text: {
        de: 'Lass ihn bis **13 Wörter** schreiben. Wechsle dann auf **gewürfelt** und schreibe wieder 13.',
        zh: '让它写到 **13 个词**。然后切换到**掷骰子**，再写 13 个。',
        en: 'Let it write up to **13 words**. Then switch to **thrown with dice** and write 13 again.'
      },
      goal: s => s.seen.includes('t:haeufig:13') && s.seen.includes('t:wuerfel:13'),
      done: {
        de: 'Nach 4 Schritten ist er wieder bei der Katze, und alles beginnt von vorn. Beim Würfeln kommen auch seltenere Wörter dran, häufige öfter. Der Text wird abwechslungsreicher, aber manchmal auch unsinnig. Unser Computer sieht ja nur **ein** Wort zurück.',
        zh: '走 4 步又回到猫，一切从头开始。掷骰子时，少见的词也有机会，常见的机会更大。文字更多变，但有时也不通顺，因为我们的计算机只往回看**一个**词。',
        en: 'After 4 steps it is back at the cat, and everything starts again. When dice are thrown, rarer words get a turn too, frequent ones more often. The text becomes more varied but sometimes nonsensical as well. Our computer looks back only **one** word, after all.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'text', art: 'wuerfel', n: 13 },
      text: {
        de: 'Ein großes **Sprachmodell** wie Claude oder ChatGPT schreibt ebenfalls Stück für Stück weiter. Aber es schaut auf viele Tausend Wörter zurück, und statt einer Tabelle rechnet ein riesiges neuronales Netz mit Wörtern als Punkten im Raum.\n\nEs sucht, was **gut passt**. Ob es stimmt, ist damit nicht gesagt. Darum können solche Programme überzeugend klingen und sich trotzdem irren. Prüfe wichtige Dinge nach.',
        zh: '像 Claude 或 ChatGPT 这样的大**语言模型**也是一段一段往下写的。但它往回看好几千个词，而且不用表格，而是用巨大的神经网络，把词当作空间里的点来计算。\n\n它寻找的是**合适**的内容，这并不等于正确。所以这类程序听起来可以很有说服力，却仍然会出错。重要的事情要自己核实。',
        en: 'A large **language model** like Claude or ChatGPT also goes on writing piece by piece. But it looks back over many thousands of words, and instead of a table a huge neural network calculates with words as points in space.\n\nIt looks for what **fits well**. That does not say whether it is true. That is why such programs can sound convincing and still be wrong. Check important things.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was bedeutet es, wenn zwei Wörter im Raum nah beieinander liegen?',
            zh: '两个词在空间里靠得很近，意味着什么？',
            en: 'What does it mean if two words lie close together in space?'
          },
          options: [
            { de: 'Sie haben gleich viele Buchstaben.', zh: '字母数一样多。', en: 'They have the same number of letters.' },
            { de: 'Sie beginnen mit demselben Buchstaben.', zh: '首字母相同。', en: 'They begin with the same letter.' },
            { de: 'Sie werden ähnlich verwendet.', zh: '用法相似。', en: 'They are used in similar ways.' }
          ],
          answer: 2,
          explain: { de: 'Hund und Katze stehen oft in ähnlichen Sätzen.', zh: '狗和猫常出现在相似的句子里。', en: 'Dog and cat often stand in similar sentences.' }
        },
        {
          q: {
            de: 'Auf „guten“ folgt in einem Text 6-mal „Morgen“, 3-mal „Tag“, 1-mal „Appetit“. Mit welcher Wahrscheinlichkeit würfelt das Programm „Tag“?',
            zh: '某段文字里，“早上”后面 6 次是“好”，3 次是“起床”，1 次是“跑步”。程序掷骰子得到“起床”的概率是多少？',
            en: 'In a text "good" is followed 6 times by "morning", 3 times by "day", once by "luck". With which probability does the program throw "day"?'
          },
          options: [{ de: '30 %', zh: '30 %', en: '30 %' }, { de: '33 %', zh: '33 %', en: '33 %' }, { de: '3 %', zh: '3 %', en: '3 %' }],
          answer: 0,
          explain: { de: '3 von 10', zh: '10 次中的 3 次', en: '3 out of 10' }
        },
        {
          q: {
            de: 'Ein Sprachmodell nennt dir ein Geburtsdatum. Was ist vernünftig?',
            zh: '语言模型告诉你一个人的出生日期。怎样做才合理？',
            en: 'A language model tells you a date of birth. What is sensible?'
          },
          options: [
            { de: 'Es stimmt sicher, denn Computer irren sich nicht.', zh: '一定正确，因为计算机不会错。', en: 'It is certainly right, because computers make no mistakes.' },
            { de: 'In einer verlässlichen Quelle nachsehen.', zh: '到可靠的来源查一查。', en: 'Look it up in a reliable source.' },
            { de: 'Es ist sicher falsch.', zh: '一定是错的。', en: 'It is certainly wrong.' }
          ],
          answer: 1,
          explain: {
            de: 'Es schreibt, was gut passt. Meist stimmt das, aber nicht immer.',
            zh: '它写的是合适的内容，多半正确，但不总是。',
            en: 'It writes what fits well. That is usually right, but not always.'
          }
        }
      ]
    }
  ]
});
