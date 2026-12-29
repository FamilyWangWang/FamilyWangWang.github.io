/* J-B18 · Kresse und Salz: Wie viel ist zu viel? / 水芹与盐：多少算太多？ / Cress and salt: how much is too much? */
Lab.lesson({
  id: 'J-B18',
  requires: [{ src: 'sims/kresse3d.js', module: true }],
  sim: () => Sims.kresse3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { c: 0, t: 0, spuel: false, reset: true, locked: ['c', 'spuel', 'tipp'] },
      text: {
        de: '**20 Kressesamen** liegen auf feuchtem Papier in einer Schale. Schiebe den Regler auf Tag 5 und sieh zu, wie sie keimen.\n\nIm Winter kommt Streusalz an den Straßenrand. Schadet es den Pflanzen dort? Das lässt sich mit Kresse prüfen: Sie keimt schnell, und viele Samen passen in eine kleine Schale.',
        zh: '培养皿里湿纸上有 **20 粒水芹种子**。把滑块拖到第 5 天，看它们发芽。\n\n冬天，路边会撒融雪盐。它会伤害那里的植物吗？可以用水芹来检验：它发芽快，小小的培养皿就能放许多种子。',
        en: '**20 cress seeds** lie on damp paper in a dish. Move the slider to day 5 and watch them germinate.\n\nIn winter, road salt gets onto the verge. Does it harm the plants there? Cress can test this: it germinates quickly, and many seeds fit into a small dish.'
      }
    },
    {
      type: 'predict',
      sim: { c: 0, t: 5, spuel: false, reset: true, locked: ['c', 't', 'spuel', 'tipp'] },
      text: {
        de: 'Eine Schale bekommt nur Leitungswasser ohne Salz. Wozu braucht man sie, wenn man doch die Wirkung von **Salz** untersuchen will?',
        zh: '有一只培养皿只浇不加盐的自来水。既然要研究**盐**的作用，为什么还需要它？',
        en: 'One dish gets only tap water without salt. Why is it needed when one wants to study the effect of **salt**?'
      },
      options: [
        { de: 'damit am Ende mehr Kresse zum Essen da ist', zh: '最后可以多吃点水芹', en: 'so that there is more cress to eat in the end' },
        {
          de: 'zum Vergleich: Sie zeigt, wie viele Samen ohne Salz keimen',
          zh: '用来比较：它显示没有盐时有多少种子发芽',
          en: 'for comparison: it shows how many seeds germinate without salt'
        },
        { de: 'als Ersatz, falls eine Schale umfällt', zh: '作备用，以防打翻一只', en: 'as a spare in case a dish falls over' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { c: 0, t: 5, spuel: false, reset: true, locked: ['t', 'spuel', 'tipp'] },
      text: {
        de: 'Miss nach 5 Tagen die Kontrolle (0 g/L) und die Schale mit **10 g/L** Salz.',
        zh: '测出第 5 天时对照组（0 g/L）和 **10 g/L** 盐水那一皿的结果。',
        en: 'After 5 days, measure the control (0 g/L) and the dish with **10 g/L** salt.'
      },
      goal: s => s.seen.includes('d:0') && s.seen.includes('d:10'),
      done: {
        de: '19 von 20 Samen gegen 1 von 20. Viel Salz verhindert das Keimen fast völlig. Auch ohne Salz bleibt ein Samen liegen: Nie keimen alle.',
        zh: '20 粒中 19 粒，对 20 粒中 1 粒。盐多时几乎完全不发芽。即使没有盐，也有一粒没发芽：从来不会全部发芽。',
        en: '19 of 20 seeds against 1 of 20. Much salt prevents germination almost completely. Even without salt one seed stays as it is: never do all germinate.'
      }
    },
    {
      type: 'predict',
      sim: { c: 4, t: 5, spuel: false, hide: true, reset: true, locked: ['c', 't', 'spuel', 'tipp'], seen: ['d:0', 'd:10'] },
      text: {
        de: 'Du kennst nur 0 g/L und 10 g/L. Was weißt du damit sicher über **4 g/L**?',
        zh: '你只知道 0 g/L 和 10 g/L 的结果。关于 **4 g/L** 你能确定什么？',
        en: 'You know only 0 g/L and 10 g/L. What do you know for certain about **4 g/L**?'
      },
      options: [
        { de: 'Es keimen genau 12 Samen.', zh: '正好 12 粒发芽。', en: 'Exactly 12 seeds germinate.' },
        { de: 'Es keimt keiner.', zh: '一粒也不发芽。', en: 'None germinates.' },
        { de: 'Fast nichts: Der Verlauf dazwischen muss gemessen werden.', zh: '几乎什么都不知道：中间的变化必须测。', en: 'Almost nothing: what happens in between must be measured.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { c: 0, t: 5, spuel: false, reset: true, locked: ['t', 'spuel', 'tipp'] },
      text: {
        de: 'Nimm die ganze **Dosis-Wirkungs-Kurve** auf: 0, 2, 4, 6, 8 und 10 g/L.',
        zh: '测出完整的**剂量—效应曲线**：0、2、4、6、8、10 g/L。',
        en: 'Record the whole **dose–response curve**: 0, 2, 4, 6, 8 and 10 g/L.'
      },
      goal: s => [0, 2, 4, 6, 8, 10].every(c => s.seen.includes('d:' + c)),
      done: {
        de: '19, 18, 15, 10, 4, 1. Die Kurve ist **keine Gerade**: Kleine Mengen stören kaum, dann fällt sie steil ab. 4 g/L ergibt 15 statt der 12, die eine gerade Linie verspräche.',
        zh: '19、18、15、10、4、1。曲线**不是直线**：少量几乎没有影响，然后急剧下降。4 g/L 时是 15 粒，而直线会给出 12 粒。',
        en: '19, 18, 15, 10, 4, 1. The curve is **not a straight line**: small amounts hardly disturb, then it falls steeply. 4 g/L gives 15 instead of the 12 a straight line would promise.'
      }
    },
    {
      type: 'task',
      sim: { c: 0, t: 5, spuel: false, tipp: 0, reset: true, locked: ['c', 't', 'spuel'], seen: ['d:0', 'd:2', 'd:4', 'd:6', 'd:8', 'd:10'] },
      text: {
        de: 'Forscher geben gern den Wert an, bei dem nur noch die **Hälfte** keimt. Lies ihn aus deiner Kurve ab.',
        zh: '研究者常给出只剩**一半**发芽时的数值。从你的曲线上读出来。',
        en: 'Researchers like to state the value at which only **half** still germinate. Read it off your curve.'
      },
      goal: s => s.tipp === 6,
      done: {
        de: 'Bei 6 g/L keimen 10 von 20 Samen. Diesen **Halbwert** kann man gut vergleichen: Eine Pflanze vom Meeresstrand hätte einen viel höheren.',
        zh: '6 g/L 时，20 粒中有 10 粒发芽。这个**半数值**便于比较：海滩植物的半数值会高得多。',
        en: 'At 6 g/L 10 of 20 seeds germinate. This **half value** is good for comparing: a plant from the seashore would have a much higher one.'
      }
    },
    {
      type: 'predict',
      sim: { c: 10, t: 5, spuel: false, reset: true, locked: ['c', 't', 'spuel', 'tipp'] },
      text: {
        de: 'Bei 10 g/L ist fast nichts gekeimt. Sind die Samen **tot** oder warten sie nur? Welcher Versuch entscheidet das?',
        zh: '10 g/L 时几乎没发芽。种子**死了**，还是只是在等待？哪个实验能判断？',
        en: 'At 10 g/L almost nothing has germinated. Are the seeds **dead** or are they only waiting? Which experiment decides this?'
      },
      options: [
        { de: 'die Samen abspülen und in frisches Wasser legen', zh: '把种子冲洗干净，放进清水里', en: 'rinse the seeds and put them in fresh water' },
        { de: 'noch mehr Salz dazugeben', zh: '再加更多的盐', en: 'add even more salt' },
        { de: 'die Samen wiegen', zh: '称种子的质量', en: 'weigh the seeds' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { c: 10, t: 5, spuel: false, reset: true, locked: ['c', 't', 'tipp'] },
      text: { de: 'Führe diesen Versuch durch.', zh: '做这个实验。', en: 'Carry out this experiment.' },
      goal: s => s.seen.includes('s:10'),
      done: {
        de: '17 von 20 keimen jetzt! Die Samen lebten noch. Salz hat sie nicht vergiftet, sondern ihnen das **Wasser** vorenthalten: Durch Osmose kam zu wenig in den Samen hinein.',
        zh: '现在 20 粒中有 17 粒发芽！种子还活着。盐并没有毒死它们，而是让它们得不到**水**：由于渗透作用，进入种子的水太少。',
        en: '17 of 20 germinate now! The seeds were still alive. Salt did not poison them but kept **water** from them: because of osmosis too little got into the seed.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum nimmt man 20 Samen je Schale und nicht einen?', zh: '为什么每皿放 20 粒种子，而不是 1 粒？', en: 'Why does one take 20 seeds per dish and not one?' },
          options: [
            { de: 'Einzelne Samen keimen manchmal zufällig nicht.', zh: '单粒种子有时会碰巧不发芽。', en: 'Single seeds sometimes happen not to germinate.' },
            { de: 'Kresse wächst nur in Gruppen.', zh: '水芹只能成群生长。', en: 'Cress grows only in groups.' },
            { de: 'damit das Papier schneller trocknet', zh: '让纸干得更快', en: 'so that the paper dries faster' }
          ],
          answer: 0,
          explain: { de: 'Viele Samen machen den Zufall klein.', zh: '种子多，偶然性的影响就小。', en: 'Many seeds make chance small.' }
        },
        {
          q: { de: 'Was muss in allen Schalen gleich sein?', zh: '所有培养皿中哪些条件必须相同？', en: 'What has to be the same in all dishes?' },
          options: [
            { de: 'die Salzmenge', zh: '盐的量', en: 'the amount of salt' },
            { de: 'Licht, Temperatur und Wassermenge', zh: '光、温度和水量', en: 'light, temperature and amount of water' },
            { de: 'die Zahl der gekeimten Samen', zh: '发芽的种子数', en: 'the number of germinated seeds' }
          ],
          answer: 1,
          explain: { de: 'Nur das Salz darf sich unterscheiden.', zh: '只有盐量可以不同。', en: 'Only the salt may differ.' }
        },
        {
          q: {
            de: '8 von 20 Samen sind gekeimt. Wie groß ist die Keimrate?',
            zh: '20 粒种子中 8 粒发芽。发芽率是多少？',
            en: '8 of 20 seeds have germinated. What is the germination rate?'
          },
          options: [{ de: '8 %', zh: '8 %', en: '8 %' }, { de: '16 %', zh: '16 %', en: '16 %' }, { de: '40 %', zh: '40 %', en: '40 %' }],
          answer: 2,
          explain: { de: '8 : 20 = 0,4', zh: '8 ÷ 20 = 0.4', en: '8 : 20 = 0.4' }
        }
      ]
    }
  ]
});
