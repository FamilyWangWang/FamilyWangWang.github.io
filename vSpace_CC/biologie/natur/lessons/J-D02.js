/* J-D02 · Verwandt? Die DNA verrät es / 是亲戚吗？DNA 告诉你 / Related? The DNA tells */
Lab.lesson({
  id: 'J-D02',
  requires: [{ src: 'sims/stamm3d.js', module: true }],
  sim: () => Sims.stamm3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'text', a: 0, b: 0, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Wer ist mit wem verwandt? Früher verglich man Knochen und Zähne. Heute liest man die [[dna|DNA]].\n\nBeim Kopieren schleichen sich Fehler ein. Trennen sich zwei Arten, sammelt jede Linie ihre eigenen. **Je länger die Trennung her ist, desto mehr Buchstaben unterscheiden sich.**\n\nHier vergleichst du kurze Stücke mit 24 Buchstaben. Sie sind ein Modell. Echte Studien vergleichen Tausende Gene und kommen zum selben Stammbaum.',
        zh: '谁和谁是亲戚？过去靠比较骨头和牙齿，如今可以读 [[dna|DNA]]。\n\n复制时会混进差错。两个物种分开后，各自积累自己的差错。**分开得越久，不同的字母就越多。**\n\n这里比较的是 24 个字母的短片段，只是模型。真正的研究比较几千个基因，得到的是同样的族谱。',
        en: 'Who is related to whom? In the past people compared bones and teeth. Today they read the [[dna|DNA]].\n\nMistakes slip in during copying. When two species separate, each line collects its own. **The longer ago the split, the more letters differ.**\n\nHere you compare short pieces of 24 letters. They are a model. Real studies compare thousands of genes and arrive at the same family tree.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'text', a: 0, b: 0, hide: true, reset: true, locked: ['a', 'b'] },
      text: {
        de: 'Delfine sind Säugetiere und stammen von Landtieren ab. Welches dieser vier Tiere ist ihr **nächster** lebender Verwandter?',
        zh: '海豚是哺乳动物，祖先生活在陆地上。这四种动物中，哪一种是它现存**最近**的亲戚？',
        en: 'Dolphins are mammals and descend from land animals. Which of these four animals is their **closest** living relative?'
      },
      options: [
        { de: 'das Pferd', zh: '马', en: 'the horse' },
        { de: 'das Flusspferd', zh: '河马', en: 'the hippo' },
        { de: 'die Kuh', zh: '牛', en: 'the cow' },
        { de: 'das Schwein', zh: '猪', en: 'the pig' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'text', a: 0, b: 4, reset: true },
      text: {
        de: 'Vergleiche den Delfin mit allen vier anderen Tieren. Unterschiede stehen hoch und sind weiß verbunden.',
        zh: '把海豚和其他四种动物逐一比较。不同的字母会升高，并用白线连起来。',
        en: 'Compare the dolphin with all four other animals. Differences stand up and are joined in white.'
      },
      goal: s => ['p:01', 'p:02', 'p:03', 'p:04'].every(x => s.seen.includes(x)),
      done: {
        de: 'Nur 4 Unterschiede zum Flusspferd, aber 10 zum Pferd. Wale und Flusspferde haben gemeinsame Vorfahren, die vor etwa 55 Millionen Jahren lebten. Das deutsche Wort „Flusspferd“ führt also in die Irre: Mit Pferden ist das Tier nur entfernt verwandt.',
        zh: '与河马只有 4 处不同，与马却有 10 处。鲸类和河马的共同祖先生活在大约 5500 万年前。所以“河马”这个名字会误导人：它和马只是远亲。',
        en: 'Only 4 differences from the hippo, but 10 from the horse. Whales and hippos have common ancestors that lived about 55 million years ago. The word “hippopotamus” means “river horse”, which is misleading: the animal is only distantly related to horses.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mob', d1: false, d2: false, d3: false, reset: true, locked: ['d1', 'd2', 'd3'] },
      text: {
        de: 'Aus den Zahlen wird ein Stammbaum: Man verbindet zuerst die beiden ähnlichsten Tiere, dann das nächste und so weiter. Hier hängt er als **Mobile** von der Decke.\n\nJede rote Kugel ist ein **gemeinsamer Vorfahre**. Je höher sie hängt, desto länger ist das her. Unten ist die Gegenwart: Alle fünf Tiere leben heute.',
        zh: '由这些数字可以画出族谱：先把最相似的两种动物连起来，再连下一种，依此类推。这里它像一个**风铃**从天花板上垂下来。\n\n每个红球是一个**共同祖先**，挂得越高，年代越久远。最下面是现在：五种动物今天都活着。',
        en: 'The numbers become a family tree: first you join the two most similar animals, then the next one and so on. Here it hangs from the ceiling as a **mobile**.\n\nEvery red ball is a **common ancestor**. The higher it hangs, the longer ago it was. At the bottom is the present: all five animals live today.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'mob', d1: false, d2: false, d3: false, reset: true },
      text: {
        de: 'Die Arme eines Mobiles lassen sich drehen. Drehe sie so, dass **Delfin und Pferd** direkt nebeneinander hängen.',
        zh: '风铃的横杆可以转动。转动它们，让**海豚和马**正好挨在一起。',
        en: 'The arms of a mobile can be turned. Turn them so that **dolphin and horse** hang right next to each other.'
      },
      goal: s => s.seen.includes('neben'),
      done: {
        de: 'Sie hängen nebeneinander und sind trotzdem nicht näher verwandt: Der Weg über den gemeinsamen Vorfahren führt noch immer bis ganz nach oben. **Die Reihenfolge der Spitzen bedeutet nichts.** Es zählt nur, wie hoch die Verbindung liegt.',
        zh: '它们挨在一起，亲缘关系却没有变近：经过共同祖先的路线仍然要走到最上面。**末端的排列顺序没有意义**，只看连接点有多高。',
        en: 'They hang side by side and are still not more closely related: the way through the common ancestor still leads right to the top. **The order of the tips means nothing.** All that counts is how high the connection lies.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'uhr', r: 0.4, reset: true },
      text: {
        de: 'Nun der Mensch und seine Verwandten. Der gemessene Unterschied zum Orang-Utan beträgt 3,1 %. Fossilien zeigen: Diese Linie trennte sich vor rund 14 Millionen Jahren. Stelle die Änderung pro Million Jahre so ein, dass die Gerade durch den roten Punkt geht.',
        zh: '再看人类和近亲。测得人与红毛猩猩相差 3.1 %，化石表明这一支约在 1400 万年前分开。调节每百万年的变化率，让直线通过红点。',
        en: 'Now humans and their relatives. The measured difference from the orang-utan is 3.1 %. Fossils show that this line split off about 14 million years ago. Set the change per million years so that the line passes through the red point.'
      },
      goal: s => s.seen.includes('r:0.22'),
      done: {
        de: 'Das ist eine **molekulare Uhr**. Ist sie einmal gestellt, liest man die anderen Zeiten ab: Schimpanse etwa 5,5 Millionen Jahre, Gorilla etwa 7, Rhesusaffe etwa 30. Andere Methoden ergeben für den Schimpansen 6 bis 7. Die Uhr geht also nur ungefähr.',
        zh: '这就是**分子钟**。校准一次，就能读出其他年代：黑猩猩约 550 万年，大猩猩约 700 万年，猕猴约 3000 万年。别的方法得出黑猩猩是 600 万到 700 万年，所以这只钟只是大致准确。',
        en: 'This is a **molecular clock**. Once it is set, you can read off the other times: chimpanzee about 5.5 million years, gorilla about 7, rhesus monkey about 30. Other methods give 6 to 7 for the chimpanzee. So the clock is only roughly right.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Im Mobile hängen Kuh und Schwein nebeneinander. Was folgt daraus für ihre Verwandtschaft?',
            zh: '风铃上牛和猪挨在一起。由此能得出它们的亲缘关系吗？',
            en: 'In the mobile cow and pig hang side by side. What follows from this about their relationship?'
          },
          options: [
            { de: 'Sie sind die nächsten Verwandten.', zh: '它们是最近的亲戚。', en: 'They are the closest relatives.' },
            { de: 'Das Schwein stammt von der Kuh ab.', zh: '猪是由牛变来的。', en: 'The pig descends from the cow.' },
            { de: 'Nichts, es zählt nur die Höhe ihrer Verbindung.', zh: '得不出，只看连接点的高度。', en: 'Nothing, only the height of their connection counts.' }
          ],
          answer: 2,
          explain: {
            de: 'Die Arme lassen sich drehen, ohne dass sich die Verwandtschaft ändert.',
            zh: '横杆可以转动，亲缘关系并不改变。',
            en: 'The arms can be turned without changing the relationship.'
          }
        },
        {
          q: {
            de: 'Warum unterscheiden sich Delfin und Pferd genauso stark wie Kuh und Pferd (je 10)?',
            zh: '为什么海豚与马的差异和牛与马的差异一样大（都是 10）？',
            en: 'Why do dolphin and horse differ just as much as cow and horse (10 each)?'
          },
          options: [
            { de: 'Beide Paare haben denselben letzten gemeinsamen Vorfahren.', zh: '两对动物的最近共同祖先是同一个。', en: 'Both pairs have the same last common ancestor.' },
            { de: 'Kuh und Delfin sehen sich ähnlich.', zh: '牛和海豚长得像。', en: 'Cow and dolphin look alike.' },
            { de: 'Der Delfin stammt von der Kuh ab.', zh: '海豚是由牛变来的。', en: 'The dolphin descends from the cow.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Linie des Pferdes zweigte ab, bevor sich die Linien von Kuh und Delfin trennten.',
            zh: '马这一支在牛与海豚的支系分开之前就分出去了。',
            en: 'The line of the horse branched off before the lines of cow and dolphin split.'
          }
        },
        {
          q: {
            de: 'Zwei Affenarten unterscheiden sich um 4,4 %. Die Uhr geht mit 0,22 % je Million Jahre (beide Linien zusammen). Wann trennten sie sich?',
            zh: '两种猴子相差 4.4 %，分子钟的速度是每百万年 0.22 %（两支合计）。它们何时分开？',
            en: 'Two species of monkey differ by 4.4 %. The clock runs at 0.22 % per million years (both lines together). When did they split?'
          },
          options: [
            { de: 'vor rund 1 Million Jahren', zh: '约 100 万年前', en: 'about 1 million years ago' },
            { de: 'vor rund 20 Millionen Jahren', zh: '约 2000 万年前', en: 'about 20 million years ago' },
            { de: 'vor rund 97 Millionen Jahren', zh: '约 9700 万年前', en: 'about 97 million years ago' }
          ],
          answer: 1,
          explain: { de: '4,4 / 0,22 = 20', zh: '4.4 / 0.22 = 20', en: '4.4 / 0.22 = 20' }
        }
      ]
    }
  ]
});
