/* Y-B09 · Schlucken und Magen: eine Kreuzung mit Klappe / 吞咽与胃：带盖子的路口 / Swallowing and stomach: a crossing with a lid */
Lab.lesson({
  id: 'Y-B09',
  requires: [{ src: 'sims/schluck3d.js', module: true }],
  sim: () => Sims.schluck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schluck', ph: 0, reden: false, reset: true, locked: ['ph', 'reden'] },
      text: {
        de: 'So sieht ein Kopf aus, wenn man ihn in der Mitte aufschneidet. Links ist das Gesicht.\n\nNase und Mund führen in denselben Raum, den **Rachen**. Dahinter teilt sich der Weg: vorn die Luftröhre, hinten die Speiseröhre. Luft und Essen **kreuzen** sich also.',
        zh: '这是从中间剖开的头部，左边是脸。\n\n鼻子和嘴通向同一个空间：**咽**。再往下分成两路：前面是气管，后面是食道。所以空气和食物的路线会**交叉**。',
        en: 'This is what a head looks like when it is cut through the middle. The face is on the left.\n\nNose and mouth lead into the same space, the **throat**. After that the way divides: the windpipe in front, the gullet behind. So air and food **cross**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schluck', ph: 0, hide: true, locked: ['ph', 'reden'] },
      text: { de: 'Was verhindert, dass ein Bissen in die Luftröhre rutscht?', zh: '是什么阻止食物滑进气管？', en: 'What prevents a bite from slipping into the windpipe?' },
      options: [
        { de: 'Eine Klappe deckt die Luftröhre kurz ab.', zh: '一个盖子暂时盖住气管。', en: 'A lid covers the windpipe for a moment.' },
        { de: 'Die Luftröhre ist zu eng für Essen.', zh: '气管太窄，食物进不去。', en: 'The windpipe is too narrow for food.' },
        { de: 'Die Luft bläst den Bissen weg.', zh: '空气把食物吹走。', en: 'The air blows the bite away.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schluck', ph: 0, reden: false, reset: true },
      text: { de: 'Schlucke den Bissen Schritt für Schritt **hinunter**.', zh: '一步一步把食物团**咽下去**。', en: 'Swallow the bite step by step **all the way down**.' },
      goal: s => ['s:0:1', 's:0:2', 's:0:3'].every(x => s.seen.includes(x)),
      done: {
        de: 'Der Kehlkopf steigt, und der **Kehldeckel** klappt auf die Luftröhre. Fühle es selbst: Leg einen Finger an den Hals und schlucke leer. Für rund eine Sekunde kannst du nicht atmen.',
        zh: '喉头上升，**会厌**盖住气管。自己感受一下：把手指放在脖子上，空咽一口。大约一秒钟里你不能呼吸。',
        en: 'The larynx rises and the **epiglottis** folds over the windpipe. Feel it yourself: put a finger on your neck and swallow without food. For about one second you cannot breathe.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schluck', ph: 0, reden: false, reset: true },
      text: { de: 'Schlucke noch einmal, aber **rede** dabei.', zh: '再咽一次，但同时**说话**。', en: 'Swallow once more, but **talk** while you do it.' },
      goal: s => s.seen.includes('s:1:3'),
      done: {
        de: 'Beim Reden strömt Luft, der Deckel steht offen, und ein Krümel gerät in den falschen Weg. Der Husten schleudert ihn mit einem kräftigen Luftstoß wieder hinaus.',
        zh: '说话时有气流，盖子开着，碎屑就走错了路。咳嗽用一股强气流把它喷出来。',
        en: 'While you talk air flows, the lid stands open and a crumb takes the wrong way. Coughing throws it out again with a strong blast of air.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kopf', lage: 'kopf', p: 0, hide: true, locked: ['lage', 'p'] },
      text: {
        de: 'Ein Mensch macht einen Kopfstand und schluckt. Kommt der Bissen im Magen an?',
        zh: '一个人倒立着吞咽。食物能到达胃里吗？',
        en: 'A person does a headstand and swallows. Does the bite arrive in the stomach?'
      },
      options: [
        { de: 'Nein, er fällt zurück in den Mund.', zh: '不能，会掉回嘴里。', en: 'No, it falls back into the mouth.' },
        { de: 'Nur, wenn er flüssig ist.', zh: '只有液体才行。', en: 'Only if it is liquid.' },
        { de: 'Ja, Muskeln schieben ihn hinauf.', zh: '能，肌肉把它推上去。', en: 'Yes, muscles push it up.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'kopf', lage: 'steh', p: 0, reset: true },
      text: { de: 'Schicke den Bissen **im Kopfstand** bis in den Magen.', zh: '在**倒立**状态下把食物团送到胃里。', en: 'Send the bite all the way to the stomach **in the headstand**.' },
      goal: s => s.seen.includes('k:kopf:100'),
      done: {
        de: 'Ringmuskeln ziehen sich hinter dem Bissen zusammen, einer nach dem anderen. Diese Welle heißt **Peristaltik**. Mach es aber nicht nach: Kopfüber verschluckt man sich leicht.',
        zh: '食物团后面的环形肌肉一个接一个收缩，这种波叫**蠕动**。但不要模仿：倒立时很容易呛到。',
        en: 'Ring muscles tighten behind the bite, one after another. This wave is called **peristalsis**. But do not try it: upside down it is easy to choke.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'magen', mahl: 'brot', h: 0, hide: true, locked: ['mahl', 'h'] },
      text: { de: 'Was bleibt am längsten im Magen?', zh: '哪一种在胃里停留最久？', en: 'What stays in the stomach longest?' },
      options: [{ de: 'ein Glas Wasser', zh: '一杯水', en: 'a glass of water' }, { de: 'fetter Braten', zh: '肥肉', en: 'fatty roast' }, { de: 'Brot', zh: '面包', en: 'bread' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'magen', mahl: 'brot', h: 0, reset: true },
      text: {
        de: 'Schau nach **3 Stunden** in den Magen, einmal nach **Brot** und einmal nach **fettem Braten**.',
        zh: '看看 **3 小时**后的胃：一次吃**面包**，一次吃**肥肉**。',
        en: 'Look into the stomach after **3 hours**, once after **bread** and once after **fatty roast**.'
      },
      goal: s => s.seen.includes('m:brot:3') && s.seen.includes('m:braten:3'),
      done: {
        de: 'Das Brot ist weg, vom Braten ist noch die Hälfte da. Der **Pförtner** lässt immer nur kleine Portionen in den Darm. Fett bremst ihn, deshalb liegt es schwer im Magen.',
        zh: '面包已经没了，肥肉还剩一半。**幽门**每次只放一小份进入肠道。脂肪会让它放慢，所以油腻的东西“压胃”。',
        en: 'The bread is gone, half of the roast is still there. The **pylorus** lets only small portions into the bowel. Fat slows it down, that is why it lies heavy in the stomach.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum hörst du beim Schlucken für einen Moment auf zu atmen?', zh: '吞咽时为什么会短暂停止呼吸？', en: 'Why do you stop breathing for a moment while swallowing?' },
          options: [
            { de: 'Weil die Lunge voll ist.', zh: '因为肺满了。', en: 'Because the lungs are full.' },
            { de: 'Weil der Kehldeckel die Luftröhre abdeckt.', zh: '因为会厌盖住了气管。', en: 'Because the epiglottis covers the windpipe.' },
            { de: 'Weil der Magen Platz braucht.', zh: '因为胃需要空间。', en: 'Because the stomach needs space.' }
          ],
          answer: 1,
          explain: { de: 'Danach öffnet sich der Weg sofort wieder.', zh: '之后气路马上重新打开。', en: 'After that the way opens again at once.' }
        },
        {
          q: {
            de: 'Eine Astronautin isst schwerelos in der Raumstation. Was geschieht mit dem Bissen?',
            zh: '一位宇航员在失重的空间站里吃东西。食物团会怎样？',
            en: 'An astronaut eats in the weightless space station. What happens to the bite?'
          },
          options: [
            { de: 'Er kommt normal im Magen an.', zh: '正常到达胃里。', en: 'It arrives in the stomach as usual.' },
            { de: 'Er bleibt in der Speiseröhre stecken.', zh: '卡在食道里。', en: 'It gets stuck in the gullet.' },
            { de: 'Er schwebt zurück in den Mund.', zh: '飘回嘴里。', en: 'It floats back into the mouth.' }
          ],
          answer: 0,
          explain: { de: 'Die Muskelwelle braucht keine Schwerkraft.', zh: '肌肉的波不需要重力。', en: 'The muscle wave does not need gravity.' }
        },
        {
          q: {
            de: 'Du willst in einer Stunde Sport machen. Was ist vorher am günstigsten für den Magen?',
            zh: '你一小时后要运动。之前吃什么对胃最合适？',
            en: 'You want to do sport in one hour. What is best for the stomach before that?'
          },
          options: [
            { de: 'Pommes mit Mayonnaise', zh: '薯条加蛋黄酱', en: 'chips with mayonnaise' },
            { de: 'eine Bratwurst', zh: '一根煎香肠', en: 'a fried sausage' },
            { de: 'eine Banane', zh: '一根香蕉', en: 'a banana' }
          ],
          answer: 2,
          explain: {
            de: 'Wenig Fett, kleine Menge: Der Magen ist schneller wieder frei.',
            zh: '脂肪少、分量小：胃更快排空。',
            en: 'Little fat, a small amount: the stomach is free again sooner.'
          }
        }
      ]
    }
  ]
});
