/* IR-C02 · Künstliche Intelligenz: ein Netz lernt / 人工智能：一个网络在学习 / Artificial intelligence: a network learns */
Lab.lesson({
  id: 'IR-C02',
  requires: [{ src: 'sims/neuron3d.js', module: true }],
  sim: () => Sims.neuron3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'hand', gew: 0, schw: 3, reset: true, locked: ['gew', 'schw'] },
      text: {
        de: 'Ein Sortierautomat soll **Äpfel** und **Birnen** unterscheiden. Er kann nicht sehen, sondern nur messen: Breite und Höhe. Jede Frucht liegt an der Stelle, die zu ihren Maßen passt.\n\nEntscheiden soll ein künstliches **Neuron**. Es rechnet Höhe minus Gewicht · Breite. Ist das Ergebnis größer als eine **Schwelle**, sagt es Birne (grüne Fläche), sonst Apfel (rote Fläche). Schwarze Ringe zeigen Fehler.',
        zh: '一台分拣机要区分**苹果**和**梨**。它看不见，只能测量宽度和高度。每个水果都放在与其尺寸对应的位置。\n\n由一个人工**神经元**来判断。它计算：高度减去权重 · 宽度。如果结果大于**阈值**，就说是梨（绿色区域），否则是苹果（红色区域）。黑圈表示判断错误。',
        en: 'A sorting machine is to tell **apples** from **pears**. It cannot see, it can only measure: width and height. Every fruit lies at the place that matches its measurements.\n\nAn artificial **neuron** is to decide. It calculates height minus weight · width. If the result is larger than a **threshold**, it says pear (green area), otherwise apple (red area). Black rings show mistakes.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'hand', gew: 0, schw: 3, reset: true },
      text: {
        de: 'Stelle **Gewicht** und **Schwelle** so ein, dass kein einziger Fehler übrig bleibt.',
        zh: '调整**权重**和**阈值**，直到一个错误也没有。',
        en: 'Set **weight** and **threshold** so that not a single mistake is left.'
      },
      goal: s => s.seen.includes('ok'),
      done: {
        de: 'Mit dem Gewicht 0 zählt nur die Höhe, und große Äpfel gelten als Birnen. Erst wenn auch die Breite mitzählt, klappt es: Birnen sind **höher als breit**. Du hast gerade ein Neuron von Hand trainiert.',
        zh: '权重为 0 时只看高度，大苹果就被当成梨。把宽度也算进去才行：梨的**高度大于宽度**。你刚刚亲手训练了一个神经元。',
        en: 'With the weight 0 only the height counts, and big apples are taken for pears. It works only when the width counts too: pears are **taller than wide**. You have just trained a neuron by hand.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lernen', i: 0, hide: true, locked: ['i'] },
      text: {
        de: 'Nun soll sich das Neuron **selbst** einstellen. Es beginnt mit zufälligen Werten. Was muss man ihm dafür geben?',
        zh: '现在要让神经元**自己**调整。它从随机的数值开始。要给它什么？',
        en: 'Now the neuron is to adjust **itself**. It starts with random values. What do you have to give it for that?'
      },
      options: [
        { de: 'eine fertige Regel, was eine Birne ist', zh: '一条现成的规则：什么是梨', en: 'a ready-made rule for what a pear is' },
        { de: 'viele Beispiele mit der richtigen Antwort', zh: '许多带正确答案的例子', en: 'many examples with the right answer' },
        { de: 'nur mehr Strom', zh: '只要更多电', en: 'just more electricity' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'lernen', i: 0, reset: true },
      text: {
        de: 'Lass es üben. Nach wie vielen **Lernrunden** macht es keinen Fehler mehr?',
        zh: '让它练习。多少**轮学习**后它不再出错？',
        en: 'Let it practise. After how many **learning rounds** does it make no more mistakes?'
      },
      goal: s => s.seen.includes('l:0') && s.seen.includes('l:4'),
      done: {
        de: 'Nach 10 Runden. In jeder Runde vergleicht es seine Antworten mit den richtigen und dreht jedes Gewicht **ein kleines Stück** in die Richtung, in der der Fehler kleiner wird. Eine Regel hat ihm niemand gesagt.',
        zh: '10 轮之后。每一轮，它把自己的答案和正确答案比较，把每个权重朝误差变小的方向**稍微**调一点。没有人告诉过它规则。',
        en: 'After 10 rounds. In each round it compares its answers with the right ones and turns every weight **a little bit** in the direction that makes the error smaller. Nobody told it a rule.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'netz', neu: '1', j: 0, hide: true, locked: ['neu', 'j'] },
      text: {
        de: 'Eine schwerere Aufgabe: Die grünen Punkte liegen **in der Mitte**, die roten rundherum. Ein einzelnes Neuron kann nur eine **gerade** Grenze ziehen. Hilft es, wenn es sehr lange übt?',
        zh: '更难的任务：绿点在**中间**，红点围在四周。单个神经元只能画一条**直的**界线。让它练很久有用吗？',
        en: 'A harder task: the green dots lie **in the middle**, the red ones all around. A single neuron can draw only a **straight** border. Does it help if it practises for a very long time?'
      },
      options: [
        { de: 'Nein, es wird immer viele Fehler machen.', zh: '没用，它总会犯很多错误。', en: 'No, it will always make many mistakes.' },
        { de: 'Ja, nach genug Runden schafft es alles.', zh: '有用，练够了就全对。', en: 'Yes, after enough rounds it manages everything.' },
        { de: 'Ja, aber nur mit Glück.', zh: '有用，但要靠运气。', en: 'Yes, but only with luck.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'netz', neu: '1', j: 0, reset: true },
      text: {
        de: 'Teste **ein** Neuron mit 500 Runden. Nimm dann mehr Neuronen, bis **alles richtig** ist.',
        zh: '测试**一个**神经元练 500 轮，然后增加神经元，直到**全部正确**。',
        en: 'Test **one** neuron with 500 rounds. Then take more neurons until **everything is right**.'
      },
      goal: s => s.seen.includes('n:1:3') && (s.seen.includes('n:4:2') || s.seen.includes('n:4:3')),
      done: {
        de: 'Eins allein scheitert immer. Vier Neuronen ziehen vier Grenzen, und das letzte setzt sie zu einem Hügel zusammen. Das ist ein **neuronales Netz**. Große Sprachmodelle arbeiten nach demselben Grundsatz, nur mit Milliarden von Gewichten.',
        zh: '单独一个总是失败。四个神经元画出四条界线，最后一个把它们拼成一座小山。这就是**神经网络**。大型语言模型遵循同样的原理，只是有几十亿个权重。',
        en: 'One alone always fails. Four neurons draw four borders, and the last one combines them into a hill. This is a **neural network**. Large language models work on the same principle, only with billions of weights.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lernen', i: 5, locked: ['i'] },
      text: {
        de: 'Ein Netz kann nur so gut sein wie seine Beispiele. Zeigst du ihm eine **Banane**, sagt es trotzdem Apfel oder Birne, denn etwas anderes kennt es nicht. Und hatte es nur grüne Birnen gesehen, erkennt es rote vielleicht nicht.\n\nEs **versteht** auch nicht, was eine Birne ist. Darum solltest du prüfen, was eine KI dir antwortet, auch wenn sie sehr sicher klingt.',
        zh: '网络的好坏取决于例子。给它看一根**香蕉**，它还是会说苹果或梨，因为它不认识别的。如果它只见过绿色的梨，也许就认不出红色的。\n\n它也**不懂**什么是梨。所以 AI 给你的回答要核对，哪怕它听起来非常肯定。',
        en: 'A network can only be as good as its examples. If you show it a **banana**, it still says apple or pear because it knows nothing else. And if it had seen only green pears, it might not recognise red ones.\n\nNor does it **understand** what a pear is. So you should check what an AI tells you, even if it sounds very sure.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was verändert sich in einem neuronalen Netz beim Lernen?', zh: '神经网络学习时，什么在改变？', en: 'What changes in a neural network when it learns?' },
          options: [
            { de: 'die Gewichte und Schwellen', zh: '权重和阈值', en: 'the weights and thresholds' },
            { de: 'die Beispiele', zh: '例子', en: 'the examples' },
            { de: 'die richtigen Antworten', zh: '正确答案', en: 'the right answers' }
          ],
          answer: 0,
          explain: { de: 'Die Beispiele bleiben gleich, das Netz passt sich an.', zh: '例子不变，网络去适应它们。', en: 'The examples stay the same, the network adapts.' }
        },
        {
          q: {
            de: 'Gewicht 1, Schwelle 1. Eine Frucht ist 6 cm breit und 9 cm hoch. Was sagt das Neuron?',
            zh: '权重 1，阈值 1。一个水果宽 6 cm，高 9 cm。神经元怎么说？',
            en: 'Weight 1, threshold 1. A fruit is 6 cm wide and 9 cm tall. What does the neuron say?'
          },
          options: [{ de: 'Apfel', zh: '苹果', en: 'apple' }, { de: 'Es kann sich nicht entscheiden.', zh: '无法决定。', en: 'It cannot decide.' }, { de: 'Birne', zh: '梨', en: 'pear' }],
          answer: 2,
          explain: { de: '9 − 1 · 6 = 3, und 3 ist größer als 1.', zh: '9 − 1 · 6 = 3，3 大于 1。', en: '9 − 1 · 6 = 3, and 3 is larger than 1.' }
        },
        {
          q: {
            de: 'Eine KI für Hautkrankheiten wurde nur mit Bildern heller Haut trainiert. Was ist zu erwarten?',
            zh: '一个识别皮肤病的 AI 只用浅色皮肤的图片训练过。会出现什么情况？',
            en: 'An AI for skin diseases was trained only with pictures of light skin. What is to be expected?'
          },
          options: [
            { de: 'Sie arbeitet bei allen gleich gut.', zh: '对所有人效果一样好。', en: 'It works equally well for everyone.' },
            { de: 'Bei dunkler Haut macht sie mehr Fehler.', zh: '对深色皮肤会犯更多错误。', en: 'It makes more mistakes with dark skin.' },
            { de: 'Sie bemerkt das Problem selbst und lernt nach.', zh: '它会自己发现问题并补学。', en: 'It notices the problem itself and catches up.' }
          ],
          answer: 1,
          explain: {
            de: 'Was in den Beispielen fehlt, kann das Netz nicht gelernt haben.',
            zh: '例子里没有的东西，网络不可能学会。',
            en: 'What is missing from the examples the network cannot have learned.'
          }
        }
      ]
    }
  ]
});
