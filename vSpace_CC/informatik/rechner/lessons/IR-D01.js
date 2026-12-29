/* IR-D01 · Bergab lernen: der Gradientenabstieg / 下山式学习：梯度下降 / Learning downhill: gradient descent */
Lab.lesson({
  id: 'IR-D01',
  requires: [{ src: 'sims/tal3d.js', module: true }],
  sim: () => Sims.tal3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'linie', n: 0, reset: true, locked: ['n'] },
      text: {
        de: 'Wie **lernt** eine Maschine? Hier soll sie eine Gerade y = m · x + b finden, die zu fünf Punkten passt. Sie darf zwei Zahlen verstellen: m und b.\n\nJeder Punkt der Landschaft steht für ein Paar (m, b). Die **Höhe** ist der [[fehlerflaeche|Fehler]]: wie weit die Gerade im Mittel danebenliegt. Lernen heißt also: ins Tal kommen. Die Maschine sieht aber nicht die Landschaft. Sie spürt nur, wie steil es unter ihr ist.',
        zh: '机器是怎样**学习**的？这里它要找一条直线 y = m · x + b，去贴合五个点。它可以调两个数：m 和 b。\n\n地形上的每一点代表一对 (m, b)。**高度**就是[[fehlerflaeche|误差]]：直线平均偏离了多少。所以学习就是走到谷底。但机器看不见整个地形，只能感觉到脚下有多陡。',
        en: 'How does a machine **learn**? Here it is to find a line y = m · x + b that fits five points. It may adjust two numbers: m and b.\n\nEvery point of the landscape stands for a pair (m, b). The **height** is the [[fehlerflaeche|error]]: how far off the line is on average. So learning means getting into the valley. But the machine does not see the landscape. It only feels how steep it is beneath it.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'linie', n: 0, reset: true },
      text: {
        de: 'Lass sie bergab gehen, erst 5 Schritte, dann bis 60. Beobachte die Gerade.',
        zh: '让它往下走，先走 5 步，再走到 60 步。观察直线。',
        en: 'Let it go downhill, first 5 steps, then up to 60. Watch the line.'
      },
      goal: s => s.seen.includes('n:5') && s.seen.includes('n:60'),
      done: {
        de: 'Der Fehler fällt von 10,8 auf 0,32 in nur fünf Schritten. Danach geht es zäh weiter bis 0,18, denn der Talboden ist lang und fast flach. Jeder Schritt geht dorthin, wo es am **steilsten bergab** geht. Diese Richtung liefert der [[gradient|Gradient]].',
        zh: '只用五步，误差就从 10.8 降到 0.32。之后进展缓慢，直到 0.18，因为谷底又长又平。每一步都朝**下坡最陡**的方向走，这个方向由[[gradient|梯度]]给出。',
        en: 'The error falls from 10.8 to 0.32 in only five steps. After that it goes on sluggishly to 0.18, because the valley floor is long and almost flat. Every step goes where it is **steepest downhill**. This direction is supplied by the [[gradient|gradient]].'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rate', r: 21, n: 0, hide: true, reset: true, locked: ['r', 'n'] },
      text: {
        de: 'Ein schmales Tal. Ein Schritt ist **Schrittweite mal Steilheit** lang. Bei Schrittweite 0,10 kommt die Kugel gut an. Was passiert bei 0,21?',
        zh: '一条狭窄的山谷。一步的长度是**步长乘以陡度**。步长 0.10 时小球顺利到达。0.21 时会怎样？',
        en: 'A narrow valley. One step is **step size times steepness** long. With step size 0.10 the ball arrives well. What happens at 0.21?'
      },
      options: [
        { de: 'Sie ist doppelt so schnell im Tal.', zh: '到谷底快一倍。', en: 'It is in the valley twice as fast.' },
        { de: 'Sie springt über das Tal hinweg, immer höher.', zh: '它越过谷底跳来跳去，越跳越高。', en: 'It jumps across the valley, higher and higher.' },
        { de: 'Sie bleibt am Start liegen.', zh: '停在起点不动。', en: 'It stays lying at the start.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'rate', r: 21, n: 0, reset: true },
      text: {
        de: 'Sieh dir 0,21 an, mindestens 10 Schritte. Finde dann eine Schrittweite, mit der die Kugel in **höchstens 20 Schritten** unter die Höhe 0,01 kommt (gelbe Linie).',
        zh: '先看看 0.21，至少走 10 步。再找一个步长，让小球在**不超过 20 步**内降到 0.01 以下（黄线）。',
        en: 'Look at 0.21, at least 10 steps. Then find a step size with which the ball gets below height 0.01 within **at most 20 steps** (yellow line).'
      },
      goal: s => s.seen.includes('weg') && s.seen.includes('gut'),
      done: {
        de: 'Es klappt nur zwischen 0,12 und 0,18. Kleiner ist zu langsam, größer wird unruhig. Bei 0,20 springt die Kugel endlos hin und her, darüber fliegt sie davon. Die Schrittweite heißt **Lernrate**. Sie gut zu wählen gehört zum Schwierigsten beim Trainieren einer KI.',
        zh: '只有 0.12 到 0.18 之间可行。再小就太慢，再大就晃动。0.20 时小球永远来回跳，超过它就飞走了。步长也叫**学习率**，选好它是训练人工智能最难的事之一。',
        en: 'It works only between 0.12 and 0.18. Smaller is too slow, larger becomes restless. At 0.20 the ball jumps back and forth for ever, above that it flies off. The step size is called the **learning rate**. Choosing it well is one of the hardest things in training an AI.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', x0: 1.8, schwung: false, k: 0, hide: true, reset: true, locked: ['x0', 'schwung', 'k'] },
      text: {
        de: 'Zwei Täler, das **linke** ist tiefer. Die Kugel startet ganz rechts und macht kleine Schritte bergab, ohne Schwung. Wo endet sie?',
        zh: '两个山谷，**左边**的更深。小球从最右边出发，不带惯性，一小步一小步往下走。它停在哪里？',
        en: 'Two valleys, the **left** one is deeper. The ball starts at the far right and takes small steps downhill, without momentum. Where does it end?'
      },
      options: [
        { de: 'im linken, tieferen Tal', zh: '左边较深的谷', en: 'in the left, deeper valley' },
        { de: 'oben auf dem Berg dazwischen', zh: '中间的山顶上', en: 'on top of the hill in between' },
        { de: 'im rechten, flacheren Tal', zh: '右边较浅的谷', en: 'in the right, shallower valley' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zwei', x0: 1.8, schwung: false, k: 0, reset: true },
      text: {
        de: 'Lass die Kugel von rechts mindestens 50 Schritte laufen, erst ohne, dann **mit Schwung**.',
        zh: '让小球从右边走至少 50 步，先不带惯性，再**带惯性**。',
        en: 'Let the ball run at least 50 steps from the right, first without, then **with momentum**.'
      },
      goal: s => s.seen.includes('z:r0') && s.seen.includes('z:l1'),
      done: {
        de: 'Ohne Schwung bleibt sie im erstbesten Tal hängen, einem **lokalen Minimum**. Mit Schwung rollt sie von hier aus über den Berg ins tiefere. Eine Garantie ist das nicht, probiere andere Startpunkte! Große KI-Modelle haben nicht zwei, sondern Milliarden Stellschrauben. Das Prinzip bleibt gleich.',
        zh: '不带惯性时，它困在碰到的第一个谷里，这叫**局部最小值**。带惯性时，它从这里翻过山坡，进入更深的谷。但这并不保证总能成功，换几个起点试试！大型人工智能模型的可调参数不是两个，而是几十亿个，原理却一样。',
        en: 'Without momentum it gets stuck in the first valley it meets, a **local minimum**. With momentum it rolls from here over the hill into the deeper one. This is no guarantee, try other starting points! Large AI models have not two but billions of adjusting screws. The principle stays the same.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'L(x) = x² hat bei x = 3 die Steigung 6. Die Lernrate ist 0,1. Wo landet der nächste Schritt?',
            zh: 'L(x) = x² 在 x = 3 处的斜率是 6。学习率为 0.1。下一步落在哪里？',
            en: 'L(x) = x² has the slope 6 at x = 3. The learning rate is 0.1. Where does the next step land?'
          },
          options: [{ de: 'x = 2,4', zh: 'x = 2.4', en: 'x = 2.4' }, { de: 'x = 3,6', zh: 'x = 3.6', en: 'x = 3.6' }, { de: 'x = 2,9', zh: 'x = 2.9', en: 'x = 2.9' }],
          answer: 0,
          explain: { de: '3 − 0,1 · 6 = 2,4. Das Minus sorgt für bergab.', zh: '3 − 0.1 · 6 = 2.4。减号保证是下坡。', en: '3 − 0.1 · 6 = 2.4. The minus sign makes it go downhill.' }
        },
        {
          q: {
            de: 'Beim Training wird der Fehler von Schritt zu Schritt immer größer. Was versuchst du zuerst?',
            zh: '训练时误差一步比一步大。你先试什么？',
            en: 'During training the error gets larger from step to step. What do you try first?'
          },
          options: [
            { de: 'mehr Schritte', zh: '增加步数', en: 'more steps' },
            { de: 'eine kleinere Lernrate', zh: '减小学习率', en: 'a smaller learning rate' },
            { de: 'eine größere Lernrate', zh: '增大学习率', en: 'a larger learning rate' }
          ],
          answer: 1,
          explain: { de: 'Die Schritte springen über das Tal hinaus.', zh: '步子太大，跳过了谷底。', en: 'The steps jump beyond the valley.' }
        },
        {
          q: {
            de: 'Die Steigung ist an einer Stelle genau null. Was gilt sicher?',
            zh: '某处的斜率恰好为零。哪一项一定成立？',
            en: 'The slope at some place is exactly zero. What is certain?'
          },
          options: [
            { de: 'Es ist das tiefste Tal.', zh: '那是最深的谷。', en: 'It is the deepest valley.' },
            { de: 'Der Fehler ist null.', zh: '误差为零。', en: 'The error is zero.' },
            { de: 'Der Gradientenabstieg bewegt sich dort nicht weiter.', zh: '梯度下降在那里不再移动。', en: 'Gradient descent does not move any further there.' }
          ],
          answer: 2,
          explain: {
            de: 'Es kann ein Tal, ein Gipfel oder ein Sattel sein. Schrittweite mal null ist aber immer null.',
            zh: '可能是谷、峰或鞍点。但步长乘以零总是零。',
            en: 'It can be a valley, a peak or a saddle. But step size times zero is always zero.'
          }
        }
      ]
    }
  ]
});
