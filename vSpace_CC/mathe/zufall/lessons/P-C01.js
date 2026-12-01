/* P-C01 · Ziehen ohne Zurücklegen / 不放回地摸球 / Drawing without replacement */
const LOCK_ALL = ['draw', 'many', 'theory', 'mark', 'reset'];
Lab.lesson({
  id: 'P-C01',
  requires: ['sims/urn.js', { src: 'sims/urn3d.js', module: true }],
  sim: () => Sims.urn3d({ r: 3, b: 2, replace: false }),
  steps: [
    {
      type: 'explain',
      sim: { r: 3, b: 2, replace: false, reset: true, theory: false, mark: null, locked: LOCK_ALL },
      text: {
        de: 'Wieder 3 rote und 2 blaue Kugeln. Diesmal bleibt die erste Kugel aber draußen: [[ohne_zuruecklegen]]. Beim 2. Zug liegen nur noch 4 Kugeln im Glas – und welche das sind, hängt vom 1. Zug ab.',
        zh: '还是 3 个红球、2 个蓝球。但这次第一个球摸出来后不放回：[[ohne_zuruecklegen]]。第 2 次摸的时候罐子里只剩 4 个球——剩下哪些，取决于第 1 次摸到了什么。',
        en: 'Again 3 red and 2 blue balls. But this time the first ball stays out: [[ohne_zuruecklegen]]. For the 2nd draw only 4 balls are left in the jar – and which ones depends on the 1st draw.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Der 1. Zug war rot. Wie groß ist jetzt die Wahrscheinlichkeit, beim 2. Zug wieder Rot zu ziehen?',
        zh: '第 1 次摸到的是红球。现在第 2 次再摸到红球的概率是多少？',
        en: 'The 1st draw was red. What is the probability now of drawing red again on the 2nd draw?'
      },
      options: [
        { de: '3/5 – wie beim ersten Mal', zh: '3/5——和第一次一样', en: '3/5 – same as the first time' },
        { de: '2/5', zh: '2/5', en: '2/5' },
        { de: '2/4 = 1/2', zh: '2/4 = 1/2', en: '2/4 = 1/2' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['many', 'mark'] },
      text: {
        de: 'Ziehe ein paar Mal und schau zu, wie die erste Kugel draußen bleibt. Schalte dann die Wahrscheinlichkeiten an den Ästen ein.',
        zh: '摸几轮，看看第一个球是怎样留在罐子外面的。然后打开树枝上的概率。',
        en: 'Draw a few times and watch the first ball stay outside. Then switch on the probabilities on the branches.'
      },
      goal: s => s.runs >= 3 && s.theory,
      done: {
        de: 'Nach Rot liegen noch 2 rote und 2 blaue Kugeln im Glas: rot 2/4, blau 2/4. Nach Blau liegen noch 3 rote und 1 blaue darin: rot 3/4, blau 1/4. Die Wahrscheinlichkeiten der 2. Stufe hängen also vom 1. Zug ab.',
        zh: '第一次摸到红球后，罐子里还剩 2 个红球和 2 个蓝球：红 2/4，蓝 2/4。第一次摸到蓝球后，还剩 3 个红球和 1 个蓝球：红 3/4，蓝 1/4。所以第 2 步的概率取决于第 1 次摸到了什么。',
        en: 'After red, 2 red and 2 blue balls are left in the jar: red 2/4, blue 2/4. After blue, 3 red and 1 blue are left: red 3/4, blue 1/4. So the probabilities of the 2nd stage depend on the 1st draw.'
      }
    },
    {
      type: 'predict',
      sim: { locked: LOCK_ALL },
      text: {
        de: 'Wie groß ist ohne Zurücklegen die Wahrscheinlichkeit für **zweimal Rot**?',
        zh: '不放回时，**两次都摸到红球**的概率是多少？',
        en: 'Without replacement, what is the probability of **red twice**?'
      },
      options: [
        { de: '9/25 – wie mit Zurücklegen', zh: '9/25——和有放回时一样', en: '9/25 – same as with replacement' },
        { de: '3/10', zh: '3/10', en: '3/10' },
        { de: '1/5', zh: '1/5', en: '1/5' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Prüfe es: Ziehe, bis es mindestens **2000** Durchgänge sind, und markiere den Pfad RR (Klick auf das Blatt).',
        zh: '检验一下：一直摸到至少 **2000** 轮，并标出路径 RR（点击那片叶子）。',
        en: 'Check it: draw until there are at least **2000** runs, and mark the path RR (click its leaf).'
      },
      goal: s => s.runs >= 2000 && s.seen.includes('mark|RR'),
      done: {
        de: 'Die Pfadregel gilt weiter – man muss nur die passenden Äste nehmen: P(RR) = 3/5 · 2/4 = 6/20 = 3/10 = 0,3. Das ist weniger als 0,36 mit Zurücklegen: Wenn schon eine rote Kugel fehlt, ist die zweite seltener rot.',
        zh: '路径乘法法则仍然成立——只要用对应的树枝就行：P(RR) = 3/5 × 2/4 = 6/20 = 3/10 = 0.3。这比有放回时的 0.36 小：已经少了一个红球，第二个就不那么容易是红的了。',
        en: 'The path rule still holds – you just have to use the right branches: P(RR) = 3/5 · 2/4 = 6/20 = 3/10 = 0.3. That is less than 0.36 with replacement: once a red ball is missing, the second is less often red.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Gleiche Urne, ohne Zurücklegen: Wie groß ist P(zweimal Blau)?', zh: '同一个罐子，不放回：两次都摸到蓝球的概率是多少？', en: 'Same urn, without replacement: what is P(blue twice)?' },
          options: [{ de: '4/25', zh: '4/25', en: '4/25' }, { de: '1/10', zh: '1/10', en: '1/10' }, { de: '1/4', zh: '1/4', en: '1/4' }],
          answer: 1,
          explain: { de: '2/5 · 1/4 = 2/20 = 1/10. Nach einer blauen Kugel ist nur noch eine blaue von vier übrig.', zh: '2/5 × 1/4 = 2/20 = 1/10。摸走一个蓝球后，四个球里只剩一个蓝球。', en: '2/5 · 1/4 = 2/20 = 1/10. After one blue ball, only one blue ball of four is left.' }
        },
        {
          q: { de: 'In einer Urne liegen eine rote und eine blaue Kugel. Man zieht zweimal ohne Zurücklegen. Wie groß ist P(zwei verschiedene Farben)?', zh: '罐子里有一个红球和一个蓝球。不放回地摸两次。摸到两种不同颜色的概率是多少？', en: 'An urn holds one red and one blue ball. You draw twice without replacement. What is P(two different colours)?' },
          options: [{ de: '1/2', zh: '1/2', en: '1/2' }, { de: '1/4', zh: '1/4', en: '1/4' }, { de: '1 – das ist sicher', zh: '1——这是必然的', en: '1 – it is certain' }],
          answer: 2,
          explain: { de: 'Nach dem 1. Zug liegt nur noch die andere Farbe im Glas: 1/2 · 1 + 1/2 · 1 = 1.', zh: '第 1 次摸完后，罐子里只剩另一种颜色：1/2 × 1 + 1/2 × 1 = 1。', en: 'After the 1st draw only the other colour is left: 1/2 · 1 + 1/2 · 1 = 1.' }
        },
        {
          q: { de: 'Bei welchem Versuch hängen die Wahrscheinlichkeiten der 2. Stufe vom Ergebnis der 1. Stufe ab?', zh: '在哪个试验中，第 2 步的概率取决于第 1 步的结果？', en: 'In which experiment do the probabilities of the 2nd stage depend on the result of the 1st?' },
          options: [{ de: 'zweimal würfeln', zh: '掷两次骰子', en: 'throwing a die twice' }, { de: 'zwei Karten nacheinander aus einem Kartenspiel ziehen, ohne die erste zurückzustecken', zh: '从一副牌里先后抽两张，第一张不放回', en: 'drawing two cards one after the other from a pack without putting the first back' }, { de: 'zweimal eine Münze werfen', zh: '掷两次硬币', en: 'tossing a coin twice' }],
          answer: 1,
          explain: { de: 'Würfel und Münze haben kein Gedächtnis. Beim Kartenziehen fehlt die erste Karte im Stapel – wie die Kugel in der Urne.', zh: '骰子和硬币没有记忆。抽牌时，第一张牌已经不在牌堆里了——就像罐子里少了那个球。', en: 'Dice and coins have no memory. When drawing cards, the first card is missing from the pack – like the ball from the urn.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { theory: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[ohne_zuruecklegen]]: Die Wahrscheinlichkeiten der 2. Stufe hängen vom 1. Zug ab; man liest sie am passenden Ast ab.</li><li>[[pfadregel]] und [[summenregel]] gelten genauso.</li><li>Hier: P(RR) = 3/5 · 2/4 = 3/10, P(BB) = 2/5 · 1/4 = 1/10, P(verschiedene Farben) = 3/10 + 3/10 = 3/5.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[ohne_zuruecklegen]]：第 2 步的概率取决于第 1 次的结果；要在对应的树枝上读取。</li><li>[[pfadregel]]和[[summenregel]]同样适用。</li><li>本例：P(RR) = 3/5 × 2/4 = 3/10，P(BB) = 2/5 × 1/4 = 1/10，P(颜色不同) = 3/10 + 3/10 = 3/5。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[ohne_zuruecklegen]]: the probabilities of the 2nd stage depend on the 1st draw; read them off the right branch.</li><li>The [[pfadregel]] and the [[summenregel]] hold just the same.</li><li>Here: P(RR) = 3/5 · 2/4 = 3/10, P(BB) = 2/5 · 1/4 = 1/10, P(different colours) = 3/10 + 3/10 = 3/5.</li></ul>'
      }
    }
  ]
});
