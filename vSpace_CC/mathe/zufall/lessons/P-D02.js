/* P-D02 · Erwartungswert und Streuung / 期望与离散程度 / Expected value and spread */
const LOCK_ALL = ['spin', 'many', 'wheel', 'theory'];
Lab.lesson({
  id: 'P-D02',
  requires: ['sims/wheel.js', { src: 'sims/wheel3d.js', module: true }],
  sim: () => Sims.wheel3d({ wheel: 'gameA', wheels: ['gameA'] }),
  steps: [
    {
      type: 'explain',
      sim: { wheel: 'gameA', wheels: ['gameA'], event: null, theory: false, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Auf dem Schulfest steht ein [[gluecksrad]]: Ein Spiel kostet 1 € Einsatz. Die halbe Scheibe zahlt nichts aus, ein Viertel zahlt 1 €, ein Viertel 2 €. Die Auszahlung X ist eine [[zufallsgroesse]]: eine Zahl, die vom Zufall abhängt.',
        zh: '学校节日上有一个[[gluecksrad]]：玩一次要下注 1 €。半个圆什么都不给，四分之一给 1 €，另外四分之一给 2 €。奖金 X 是一个[[zufallsgroesse]]：一个由偶然决定的数。',
        en: 'At the school fair there is a [[gluecksrad]]: one game costs a stake of 1 €. Half the disc pays nothing, a quarter pays 1 €, a quarter 2 €. The payout X is a [[zufallsgroesse]]: a number that depends on chance.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Was passiert auf lange Sicht mit deinem Geld, wenn du sehr oft spielst?',
        zh: '如果你玩很多很多次，长期来看你的钱会怎样？',
        en: 'In the long run, what happens to your money if you play very often?'
      },
      options: [
        { de: 'Ich gewinne im Mittel etwa 0,25 € pro Spiel.', zh: '平均每局赢大约 0.25 €。', en: 'I win about 0.25 € per game on average.' },
        { de: 'Ich spiele ungefähr plus minus null.', zh: '大致不赢不输。', en: 'I roughly break even.' },
        { de: 'Ich verliere im Mittel etwa 0,25 € pro Spiel.', zh: '平均每局输大约 0.25 €。', en: 'I lose about 0.25 € per game on average.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['wheel', 'theory'] },
      text: {
        de: 'Spiele mindestens **1000-mal** (× 100, × 1000) und beobachte die mittlere Auszahlung.',
        zh: '至少玩 **1000 次**（× 100、× 1000），观察平均奖金。',
        en: 'Play at least **1000 times** (× 100, × 1000) and watch the mean payout.'
      },
      goal: s => s.wheel === 'gameA' && s.spins >= 1000,
      done: {
        de: 'Die mittlere Auszahlung pendelt sich bei etwa 0,75 € ein – du zahlst aber jedes Mal 1 €. Im Mittel verlierst du also etwa 0,25 € pro Spiel.',
        zh: '平均奖金稳定在 0.75 € 左右——可你每次要付 1 €。所以平均每局输 0.25 € 左右。',
        en: 'The mean payout settles at about 0.75 € – but you pay 1 € every time. So on average you lose about 0.25 € per game.'
      }
    },
    {
      type: 'explain',
      sim: { theory: true, locked: ['wheel'] },
      text: {
        de: 'Das kann man vorher ausrechnen. Jede mögliche Auszahlung wird mit ihrer Wahrscheinlichkeit gewichtet – das ist der [[erwartungswert]]:\n\n<span class="formula">E(X) = 0 € · ½ + 1 € · ¼ + 2 € · ¼ = 0,75 €</span>\n\nEin Spiel heißt [[faires_spiel]], wenn der Erwartungswert der Auszahlung genau dem Einsatz entspricht. Dieses Spiel ist nicht fair: Der Veranstalter nimmt im Mittel 0,25 € pro Spiel ein.',
        zh: '这可以事先算出来。把每种可能的奖金乘以它的概率再相加——这就是[[erwartungswert]]：\n\n<span class="formula">E(X) = 0 € × ½ + 1 € × ¼ + 2 € × ¼ = 0.75 €</span>\n\n如果奖金的期望正好等于下注，这个游戏就叫[[faires_spiel]]。这个游戏不公平：组织者平均每局赚 0.25 €。',
        en: 'You can work this out in advance. Each possible payout is weighted with its probability – that is the [[erwartungswert]]:\n\n<span class="formula">E(X) = 0 € · ½ + 1 € · ¼ + 2 € · ¼ = 0.75 €</span>\n\nA game is called a [[faires_spiel]] if the expected payout equals the stake exactly. This game is not fair: on average the organisers take in 0.25 € per game.'
      }
    },
    {
      type: 'task',
      sim: { wheel: 'gameB', wheels: ['gameA', 'gameB'], theory: false, locked: ['theory'] },
      text: {
        de: 'Spiel B zahlt mit Wahrscheinlichkeit ½ genau 0,50 € und mit ½ genau 1 €. Spiele auch hier mindestens **1000-mal**.',
        zh: '游戏 B 以 ½ 的概率给 0.50 €，以 ½ 的概率给 1 €。这个也至少玩 **1000 次**。',
        en: 'Game B pays exactly 0.50 € with probability ½ and exactly 1 € with probability ½. Play this one at least **1000 times** too.'
      },
      goal: s => s.wheel === 'gameB' && s.spins >= 1000,
      done: {
        de: 'Auch hier E(X) = 0,50 € · ½ + 1 € · ½ = 0,75 € – derselbe Erwartungswert. Trotzdem fühlen sich die Spiele verschieden an: Bei A bekommst du oft gar nichts und manchmal 2 €, bei B immer etwas zwischen 0,50 € und 1 €.',
        zh: '这里也是 E(X) = 0.50 € × ½ + 1 € × ½ = 0.75 €——期望相同。但两个游戏玩起来感觉不一样：A 常常什么都拿不到，有时拿 2 €；B 每次总能拿到 0.50 € 到 1 € 之间的钱。',
        en: 'Here too E(X) = 0.50 € · ½ + 1 € · ½ = 0.75 € – the same expected value. Still the games feel different: with A you often get nothing and sometimes 2 €, with B always something between 0.50 € and 1 €.'
      }
    },
    {
      type: 'predict',
      sim: { theory: false, locked: LOCK_ALL },
      text: {
        de: 'Bei welchem Spiel streuen die Auszahlungen stärker um den Erwartungswert 0,75 €?',
        zh: '哪个游戏的奖金围绕期望 0.75 € 的离散程度更大？',
        en: 'In which game do the payouts spread more around the expected value of 0.75 €?'
      },
      options: [
        { de: 'bei A', zh: 'A', en: 'game A' },
        { de: 'bei B', zh: 'B', en: 'game B' },
        { de: 'bei beiden gleich – der Erwartungswert ist ja gleich', zh: '一样——期望都一样嘛', en: 'the same for both – the expected value is the same' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { wheel: 'gameA', theory: true, locked: [] },
      text: {
        de: 'Die Streuung misst die [[standardabweichung]] σ: Man nimmt die quadrierten Abstände vom Erwartungswert, gewichtet mit den Wahrscheinlichkeiten, und zieht die Wurzel:\n\n<span class="formula">σ = √( (x₁ − E)² · p₁ + (x₂ − E)² · p₂ + … )</span>\n\nSpiel A: √(0,75² · ½ + 0,25² · ¼ + 1,25² · ¼) ≈ 0,83 €. Spiel B: √(0,25² · ½ + 0,25² · ½) = 0,25 €. Gleicher Erwartungswert, aber A ist viel riskanter.',
        zh: '离散程度用[[standardabweichung]] σ 来衡量：把与期望的距离平方，乘以概率加起来，再开平方：\n\n<span class="formula">σ = √( (x₁ − E)² · p₁ + (x₂ − E)² · p₂ + … )</span>\n\n游戏 A：√(0.75² × ½ + 0.25² × ¼ + 1.25² × ¼) ≈ 0.83 €。游戏 B：√(0.25² × ½ + 0.25² × ½) = 0.25 €。期望相同，但 A 的风险大得多。',
        en: 'The spread is measured by the [[standardabweichung]] σ: take the squared distances from the expected value, weighted with the probabilities, and take the square root:\n\n<span class="formula">σ = √( (x₁ − E)² · p₁ + (x₂ − E)² · p₂ + … )</span>\n\nGame A: √(0.75² · ½ + 0.25² · ¼ + 1.25² · ¼) ≈ 0.83 €. Game B: √(0.25² · ½ + 0.25² · ½) = 0.25 €. Same expected value, but A is much riskier.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein fairer Würfel wird geworfen; man bekommt so viele Euro, wie die Augenzahl zeigt. Wie groß ist der Erwartungswert der Auszahlung?', zh: '掷一个均匀的骰子，点数是几就得几欧元。奖金的期望是多少？', en: 'A fair die is thrown; you get as many euros as the number shows. What is the expected payout?' },
          options: [{ de: '3 €', zh: '3 €', en: '3 €' }, { de: '3,50 €', zh: '3.50 €', en: '3.50 €' }, { de: '6 €', zh: '6 €', en: '6 €' }],
          answer: 1,
          explain: { de: '(1 + 2 + 3 + 4 + 5 + 6) · 1/6 = 21/6 = 3,50 €.', zh: '(1 + 2 + 3 + 4 + 5 + 6) × 1/6 = 21/6 = 3.50 €。', en: '(1 + 2 + 3 + 4 + 5 + 6) · 1/6 = 21/6 = 3.50 €.' }
        },
        {
          q: { de: 'Welcher Einsatz macht dieses Würfelspiel zu einem fairen Spiel?', zh: '下注多少，这个骰子游戏才是公平游戏？', en: 'Which stake makes this dice game a fair game?' },
          options: [{ de: '3,50 €', zh: '3.50 €', en: '3.50 €' }, { de: '3 €', zh: '3 €', en: '3 €' }, { de: '6 €', zh: '6 €', en: '6 €' }],
          answer: 0,
          explain: { de: 'Fair heißt: Einsatz = Erwartungswert der Auszahlung = 3,50 €.', zh: '公平就是：下注 = 奖金的期望 = 3.50 €。', en: 'Fair means: stake = expected payout = 3.50 €.' }
        },
        {
          q: { de: 'Ein Spiel zahlt immer genau 1 € aus, egal was passiert. Wie groß ist die Standardabweichung?', zh: '一个游戏无论如何都正好给 1 €。标准差是多少？', en: 'A game always pays exactly 1 €, whatever happens. What is the standard deviation?' },
          options: [{ de: '1 €', zh: '1 €', en: '1 €' }, { de: '0,50 €', zh: '0.50 €', en: '0.50 €' }, { de: '0 €', zh: '0 €', en: '0 €' }],
          answer: 2,
          explain: { de: 'Die Auszahlung weicht nie vom Erwartungswert 1 € ab – es gibt keine Streuung.', zh: '奖金从不偏离期望 1 €——没有离散。', en: 'The payout never differs from the expected value of 1 € – there is no spread.' }
        }
      ]
    },
    {
      type: 'explain',
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine [[zufallsgroesse]] X ordnet jedem Ergebnis eine Zahl zu (hier die Auszahlung).</li><li>[[erwartungswert]]: E(X) = x₁ · p₁ + x₂ · p₂ + … – der Mittelwert auf lange Sicht.</li><li>[[faires_spiel]]: Einsatz = E(Auszahlung).</li><li>[[standardabweichung]] σ: wie stark die Werte um E(X) streuen. Gleiches E kann sehr verschiedenes Risiko bedeuten.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[zufallsgroesse]] X 给每个结果对应一个数（这里是奖金）。</li><li>[[erwartungswert]]：E(X) = x₁ · p₁ + x₂ · p₂ + ……——长期的平均值。</li><li>[[faires_spiel]]：下注 = 奖金的期望。</li><li>[[standardabweichung]] σ：数值围绕 E(X) 离散得有多厉害。期望相同，风险可能大不一样。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[zufallsgroesse]] X assigns a number to each outcome (here the payout).</li><li>[[erwartungswert]]: E(X) = x₁ · p₁ + x₂ · p₂ + … – the long-run average.</li><li>[[faires_spiel]]: stake = E(payout).</li><li>[[standardabweichung]] σ: how much the values spread around E(X). The same E can mean very different risk.</li></ul>'
      }
    }
  ]
});
