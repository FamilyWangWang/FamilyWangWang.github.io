/* M-A02 · Masse und Waage / 质量与天平 / Mass and balance */
Lab.lesson({
  id: 'M-A02',
  requires: ['sims/balance.js', { src: 'sims/balance3d.js', module: true }],
  sim: () => Sims.balance3d({}),
  steps: [
    {
      type: 'explain',
      sim: { left: [], right: [], objs: ['eraser'], records: [], locked: ['objs', 'weights', 'record'] },
      text: {
        de: 'Wie „viel Stoff“ in einem Gegenstand steckt, gibt seine [[masse]] an. Man misst sie in Gramm (g) und Kilogramm (kg): **1 kg = 1000 g**.\n\nEine [[balkenwaage]] vergleicht zwei Massen: Links liegt der Gegenstand, rechts legt man Wägestücke, deren Masse man kennt. Die schwerere Seite sinkt nach unten. Steht der Zeiger genau in der Mitte, sind beide Seiten gleich schwer – dann hat der Gegenstand die gleiche Masse wie alle Wägestücke zusammen.',
        zh: '一个物体含有“多少物质”，用它的[[masse]]来表示。质量的单位是克（g）和千克（kg）：**1 kg = 1000 g**。\n\n[[balkenwaage]]用来比较两个质量：左盘放物体，右盘放已知质量的砝码。重的一边会下沉。当指针正好指在中间时，两边一样重——这时物体的质量就等于所有砝码质量之和。',
        en: 'How much "stuff" there is in an object is given by its [[masse]]. It is measured in grams (g) and kilograms (kg): **1 kg = 1000 g**.\n\nA [[balkenwaage]] compares two masses: the object lies on the left, on the right you put weights whose mass you know. The heavier side sinks. When the pointer is exactly in the middle, both sides are equally heavy – then the object has the same mass as all the weights together.'
      }
    },
    {
      type: 'task',
      sim: { left: ['eraser'], locked: ['objs'] },
      text: {
        de: 'Der Radiergummi liegt schon links. Lege rechts Wägestücke auf, bis die Waage im **Gleichgewicht** ist, und trage die Masse ein. Tipp: Beginne mit einem großen Wägestück – ist es zu schwer, nimm es zurück und probiere das nächstkleinere.',
        zh: '橡皮已经放在左盘上了。在右盘上加砝码，直到天平**平衡**，然后记录质量。提示：先试大砝码——如果太重，就拿回来，换下一个小一点的。',
        en: 'The eraser is already on the left. Put weights on the right until the balance is **level**, and record the mass. Tip: start with a big weight – if it is too heavy, take it back and try the next smaller one.'
      },
      goal: s => s.records.some(r => r.objs.join() === 'eraser'),
      done: {
        de: 'Der Radiergummi hat **23 g** = 20 g + 2 g + 1 g.',
        zh: '橡皮的质量是 **23 g** = 20 g + 2 g + 1 g。',
        en: 'The eraser has **23 g** = 20 g + 2 g + 1 g.'
      }
    },
    {
      type: 'task',
      sim: { left: [], right: [], objs: ['keys', 'stone', 'apple'], locked: [] },
      text: {
        de: 'Bestimme ebenso die Masse des **Schlüsselbunds** und des **Apfels** (jeweils allein auf der Waage). Wenn du magst, auch die des Steins.',
        zh: '用同样的方法分别测出**一串钥匙**和**苹果**的质量（每次只放一个）。愿意的话也测一下石块。',
        en: 'In the same way find the mass of the **bunch of keys** and of the **apple** (each on its own). The stone too, if you like.'
      },
      goal: s => ['keys', 'apple'].every(k => s.records.some(r => r.objs.join() === k)),
      done: {
        de: 'Schlüsselbund **61 g** (50 + 10 + 1), Apfel **148 g** (100 + 20 + 20 + 5 + 2 + 1), Stein 87 g.',
        zh: '一串钥匙 **61 g**（50 + 10 + 1），苹果 **148 g**（100 + 20 + 20 + 5 + 2 + 1），石块 87 g。',
        en: 'Keys **61 g** (50 + 10 + 1), apple **148 g** (100 + 20 + 20 + 5 + 2 + 1), stone 87 g.'
      }
    },
    {
      type: 'predict',
      sim: { left: [], right: [], locked: ['objs', 'weights', 'record'] },
      text: {
        de: 'Jetzt kommen Apfel **und** Schlüsselbund zusammen auf die linke Schale. Welche Masse erwartest du?',
        zh: '现在把苹果**和**钥匙一起放在左盘上。你认为它们的总质量是多少？',
        en: 'Now the apple **and** the keys go on the left pan together. What mass do you expect?'
      },
      options: [
        { de: '209 g', zh: '209 g', en: '209 g' },
        { de: 'Weniger als 209 g, weil sie sich gegenseitig tragen', zh: '小于 209 g，因为它们互相支撑', en: 'Less than 209 g, because they support each other' },
        { de: 'Das kann man nicht vorhersagen.', zh: '无法预测。', en: 'You cannot predict that.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { left: ['apple', 'keys'], locked: ['objs'] },
      text: {
        de: 'Prüfe es: Bring die Waage ins Gleichgewicht und trage die Masse ein.',
        zh: '验证一下：使天平平衡，并记录质量。',
        en: 'Check it: balance the scale and record the mass.'
      },
      goal: s => s.records.some(r => r.objs.join() === 'apple,keys'),
      done: {
        de: '**209 g** = 148 g + 61 g. Massen addieren sich: Zusammen ist die Masse so groß wie die Summe der einzelnen Massen.',
        zh: '**209 g** = 148 g + 61 g。质量可以相加：合在一起的质量等于各部分质量之和。',
        en: '**209 g** = 148 g + 61 g. Masses add up: together the mass is the sum of the single masses.'
      }
    },
    {
      type: 'task',
      sim: { left: [], right: [], objs: ['water'], locked: [] },
      text: {
        de: 'Wie schwer sind **100 ml Wasser**? (Die Masse des leeren Bechers ist schon abgezogen.) Lege den Becher auf und miss.',
        zh: '**100 ml 水**有多重？（空杯的质量已经扣除了。）把杯子放上去测一测。',
        en: 'How heavy are **100 ml of water**? (The mass of the empty cup has already been taken off.) Put the cup on and measure.'
      },
      goal: s => s.records.some(r => r.objs.join() === 'water'),
      done: {
        de: '**100 g**. Für Wasser gilt: 1 ml wiegt 1 g, 1 Liter also 1 kg. Eine 1,5-l-Flasche Wasser hat daher etwa 1,5 kg.',
        zh: '**100 g**。对于水来说：1 ml 的质量是 1 g，所以 1 升水是 1 kg。一瓶 1.5 升的水大约是 1.5 kg。',
        en: '**100 g**. For water: 1 ml has a mass of 1 g, so 1 litre is 1 kg. A 1.5 l bottle of water therefore has about 1.5 kg.'
      }
    },
    {
      type: 'predict',
      sim: { left: ['apple'], right: [0, 2, 3, 5, 6, 8], objs: ['eraser', 'keys', 'stone', 'apple', 'water'], locked: ['objs', 'weights', 'record'] },
      text: {
        de: 'Ein Astronaut nimmt die Balkenwaage, den Apfel und die Wägestücke mit auf den **Mond**. Dort ist alles leichter. Was zeigt die Waage?',
        zh: '一位宇航员把天平、苹果和砝码带到了**月球**上。在那里一切都变轻了。天平会怎样？',
        en: 'An astronaut takes the balance, the apple and the weights to the **Moon**. Everything is lighter there. What does the balance show?'
      },
      options: [
        { de: 'Wieder Gleichgewicht bei 148 g – die Masse ändert sich nicht.', zh: '仍然在 148 g 时平衡——质量不变。', en: 'Level again at 148 g – the mass does not change.' },
        { de: 'Der Apfel hat nur noch etwa 25 g.', zh: '苹果只有大约 25 g 了。', en: 'The apple only has about 25 g.' },
        { de: 'Die Waage funktioniert auf dem Mond gar nicht.', zh: '天平在月球上根本不能用。', en: 'The balance does not work on the Moon at all.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[masse]] gibt an, wie viel Stoff ein Körper hat. Einheiten: g und kg, 1 kg = 1000 g.</li><li>Die [[balkenwaage]] vergleicht Massen; im Gleichgewicht ist die Masse des Gegenstands gleich der Summe der Wägestücke.</li><li>Massen addieren sich.</li><li>Die Masse ist überall gleich – auf der Erde, auf dem Mond oder im All. Auf dem Mond ist ein Körper zwar leichter zu heben, aber die Balkenwaage zeigt dieselbe Masse, weil beide Seiten gleich viel leichter werden.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[masse]]表示物体含有多少物质。单位：g 和 kg，1 kg = 1000 g。</li><li>[[balkenwaage]]用来比较质量；平衡时，物体的质量等于砝码质量之和。</li><li>质量可以相加。</li><li>质量在任何地方都一样——在地球上、月球上或太空中。在月球上物体虽然更容易举起来，但天平测出的质量不变，因为两边变轻的程度相同。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[masse]] tells how much stuff a body has. Units: g and kg, 1 kg = 1000 g.</li><li>A [[balkenwaage]] compares masses; when level, the object\'s mass equals the sum of the weights.</li><li>Masses add up.</li><li>The mass is the same everywhere – on Earth, on the Moon or in space. On the Moon a body is easier to lift, but the balance shows the same mass because both sides get lighter by the same amount.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viel Gramm sind 2,5 kg?', zh: '2.5 kg 是多少克？', en: 'How many grams are 2.5 kg?' },
          options: [{ de: '2500 g', zh: '2500 g', en: '2500 g' }, { de: '250 g', zh: '250 g', en: '250 g' }, { de: '25 g', zh: '25 g', en: '25 g' }],
          answer: 0,
          explain: { de: '1 kg = 1000 g, also 2,5 kg = 2,5 · 1000 g = 2500 g.', zh: '1 kg = 1000 g，所以 2.5 kg = 2.5 × 1000 g = 2500 g。', en: '1 kg = 1000 g, so 2.5 kg = 2.5 × 1000 g = 2500 g.' }
        },
        {
          q: { de: 'Auf der rechten Schale liegen 50 g, 20 g und 5 g, die Waage ist im Gleichgewicht. Welche Masse hat der Gegenstand?', zh: '右盘上放着 50 g、20 g 和 5 g 的砝码，天平平衡。物体的质量是多少？', en: 'The right pan holds 50 g, 20 g and 5 g and the balance is level. What is the mass of the object?' },
          options: [{ de: '75 g', zh: '75 g', en: '75 g' }, { de: '50 g', zh: '50 g', en: '50 g' }, { de: '25 g', zh: '25 g', en: '25 g' }],
          answer: 0,
          explain: { de: 'Im Gleichgewicht ist links genauso viel Masse wie rechts: 50 g + 20 g + 5 g = 75 g.', zh: '平衡时左右两边质量相等：50 g + 20 g + 5 g = 75 g。', en: 'In balance there is as much mass on the left as on the right: 50 g + 20 g + 5 g = 75 g.' }
        },
        {
          q: { de: 'Die linke Schale sinkt nach unten. Was musst du tun?', zh: '左盘下沉了。你应该怎么做？', en: 'The left pan sinks. What do you have to do?' },
          options: [{ de: 'Rechts mehr Wägestücke auflegen', zh: '在右盘上再加砝码', en: 'Put more weights on the right' }, { de: 'Rechts Wägestücke wegnehmen', zh: '从右盘拿走砝码', en: 'Take weights off the right' }, { de: 'Nichts – es ist schon im Gleichgewicht', zh: '什么也不用做——已经平衡了', en: 'Nothing – it is already level' }],
          answer: 0,
          explain: { de: 'Die schwerere Seite sinkt. Links ist also mehr Masse als rechts – man muss rechts Wägestücke dazulegen, bis der Zeiger in der Mitte steht.', zh: '较重的一边会下沉。左边的质量比右边大——所以要在右边加砝码，直到指针指在中间。', en: 'The heavier side sinks. So there is more mass on the left than on the right – you must add weights on the right until the pointer is in the middle.' }
        },
        {
          q: { de: 'Wie schwer ist ein Liter Wasser ungefähr?', zh: '一升水大约有多重？', en: 'Roughly how heavy is one litre of water?' },
          options: [{ de: '1 kg', zh: '1 kg', en: '1 kg' }, { de: '100 g', zh: '100 g', en: '100 g' }, { de: '10 kg', zh: '10 kg', en: '10 kg' }],
          answer: 0,
          explain: { de: '1 l = 1000 cm³, und 1 cm³ Wasser hat die Masse 1 g. Also hat 1 l Wasser etwa 1000 g = 1 kg.', zh: '1 L = 1000 cm³，1 cm³ 水的质量是 1 g。所以 1 L 水大约是 1000 g = 1 kg。', en: '1 l = 1000 cm³, and 1 cm³ of water has a mass of 1 g. So 1 l of water is about 1000 g = 1 kg.' }
        }
      ]
    }
  ]
});
