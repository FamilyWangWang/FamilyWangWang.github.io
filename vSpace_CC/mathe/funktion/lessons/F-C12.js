/* F-C12 · Hyperbel und Asymptote: die Klassenfahrt / 双曲线与渐近线：班级旅行 / Hyperbola and asymptote: the school trip */
Lab.lesson({
  id: 'F-C12',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'hyp' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bus', n: 4, e: 0, reset: true, locked: ['e'] },
      text: {
        de: 'Ein Bus kostet 240 €, egal wie viele mitfahren. Jeder Turm zeigt, was eine Person bezahlt, wenn n Personen sich den Bus teilen: 240 € : n.\n\nDie Kurve dazu heißt [[hyperbel]]. Schieb n nach rechts und lies den Preis ab.',
        zh: '一辆大巴 240 €，不管坐多少人。每根柱子表示 n 个人分摊时每人付多少：240 € ÷ n。\n\n对应的曲线叫[[hyperbel]]。把 n 向右移，读出价格。',
        en: 'A coach costs €240, however many people travel. Each tower shows what one person pays when n people share the coach: €240 ÷ n.\n\nThe curve is called a [[hyperbel]]. Move n to the right and read off the price.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bus', n: 10, e: 0, hide: true, locked: ['n', 'e'] },
      text: {
        de: 'Bei 10 Personen zahlt jede 24 €. Was zahlt jede bei 20 Personen?',
        zh: '10 个人时每人付 24 €。20 个人时每人付多少？',
        en: 'With 10 people each pays €24. What does each pay with 20 people?'
      },
      options: [{ de: '12 €', zh: '12 €', en: '12 €' }, { de: '14 €', zh: '14 €', en: '14 €' }, { de: '48 €', zh: '48 €', en: '48 €' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bus', n: 10, e: 5, locked: [] },
      text: {
        de: 'Jede Person bezahlt zusätzlich 5 € Eintritt (gelber Sockel). Wie viele müssen mitfahren, damit es genau 15 € pro Person sind?',
        zh: '每人另外付 5 € 门票（黄色底座）。要有多少人参加，每人才正好付 15 €？',
        en: 'Each person also pays a €5 entrance fee (yellow base). How many must come so that it is exactly €15 per person?'
      },
      goal: s => s.seen.includes('b:24:5'),
      done: {
        de: '24 Personen: 240 € : 24 = 10 €, plus 5 € sind 15 €.\n\nGerechnet: 240/n + 5 = 15, also 240/n = 10 und n = 24.',
        zh: '24 人：240 € ÷ 24 = 10 €，加 5 € 等于 15 €。\n\n计算：240/n + 5 = 15，所以 240/n = 10，n = 24。',
        en: '24 people: €240 ÷ 24 = €10, plus €5 is €15.\n\nCalculated: 240/n + 5 = 15, so 240/n = 10 and n = 24.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bus', n: 30, e: 5, hide: true, locked: ['n', 'e'] },
      text: {
        de: 'Stell dir einen Bus vor, in den beliebig viele Personen passen. Kann der Preis pro Person unter 5 € sinken?',
        zh: '设想一辆能坐任意多人的大巴。每人的价格能低于 5 € 吗？',
        en: 'Imagine a coach that can hold any number of people. Can the price per person fall below €5?'
      },
      options: [
        { de: 'Ja, bei genug Personen wird er sogar null.', zh: '能，人足够多时甚至变成零。', en: 'Yes, with enough people it even becomes zero.' },
        { de: 'Nein, aber er wird irgendwann genau 5 €.', zh: '不能，但到某个时候正好等于 5 €。', en: 'No, but at some point it is exactly €5.' },
        {
          de: 'Nein, er kommt 5 € beliebig nahe und bleibt immer darüber.',
          zh: '不能，它可以任意接近 5 €，但总比 5 € 高。',
          en: 'No, it comes as close to €5 as you like and always stays above it.'
        }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'kurve', d: 0, e2: 0, locked: ['d', 'e2'] },
      text: {
        de: 'Hier siehst du die Grundform y = 1/x mit negativen und positiven x. Eine Gerade, der sich der Graph beliebig nähert, heißt [[asymptote]].\n\nHier gibt es zwei: waagerecht die x-Achse (y = 0) und senkrecht die y-Achse (x = 0). Bei x = 0 ist die Funktion nicht definiert, denn durch 0 kann man nicht teilen. Eine solche Stelle heißt [[polstelle]].',
        zh: '这里是基本形式 y = 1/x，x 可正可负。图像无限接近的直线叫[[asymptote]]。\n\n这里有两条：水平的是 x 轴（y = 0），竖直的是 y 轴（x = 0）。x = 0 时函数没有定义，因为不能除以 0。这样的位置叫[[polstelle]]。',
        en: 'Here you see the basic form y = 1/x with negative and positive x. A straight line that the graph approaches as closely as you like is called an [[asymptote]].\n\nThere are two here: the x-axis (y = 0) horizontally and the y-axis (x = 0) vertically. At x = 0 the function is not defined, because you cannot divide by 0. Such a place is called a [[polstelle]].'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kurve', d: 0, e2: 0, locked: [] },
      text: {
        de: 'Verschiebe die Hyperbel so, dass ihre Asymptoten x = 2 und y = −1 sind.',
        zh: '平移双曲线，使它的渐近线是 x = 2 和 y = −1。',
        en: 'Shift the hyperbola so that its asymptotes are x = 2 and y = −1.'
      },
      goal: s => s.d === 2 && s.e2 === -1,
      done: {
        de: 'y = 1/(x − 2) − 1. Der Nenner wird bei x = 2 null, dort steht die senkrechte Asymptote. Die Zahl am Ende gibt die waagerechte an, wie die 5 € beim Bus.',
        zh: 'y = 1/(x − 2) − 1。分母在 x = 2 时为零，那里就是竖直渐近线。最后的数给出水平渐近线，就像大巴例子里的 5 €。',
        en: 'y = 1/(x − 2) − 1. The denominator is zero at x = 2, and that is where the vertical asymptote stands. The number at the end gives the horizontal one, like the €5 for the coach.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche senkrechte Asymptote hat y = 1/(x + 3) + 4?', zh: 'y = 1/(x + 3) + 4 的竖直渐近线是什么？', en: 'What is the vertical asymptote of y = 1/(x + 3) + 4?' },
          options: [{ de: 'x = 3', zh: 'x = 3', en: 'x = 3' }, { de: 'x = −3', zh: 'x = −3', en: 'x = −3' }, { de: 'x = 4', zh: 'x = 4', en: 'x = 4' }],
          answer: 1,
          explain: { de: 'x + 3 = 0 gilt für x = −3.', zh: 'x = −3 时 x + 3 = 0。', en: 'x + 3 = 0 holds for x = −3.' }
        },
        {
          q: {
            de: 'Ein Handyvertrag kostet einmalig 60 € und 10 € im Monat. Welcher Term gibt die Durchschnittskosten pro Monat nach m Monaten an?',
            zh: '一份手机合约一次性收 60 €，每月 10 €。哪个式子表示 m 个月后平均每月的费用？',
            en: 'A phone contract costs €60 once and €10 per month. Which term gives the average cost per month after m months?'
          },
          options: [
            { de: '60 + 10m', zh: '60 + 10m', en: '60 + 10m' },
            { de: '10/m + 60', zh: '10/m + 60', en: '10/m + 60' },
            { de: '60/m + 10', zh: '60/m + 10', en: '60/m + 10' }
          ],
          answer: 2,
          explain: {
            de: 'Die einmaligen 60 € verteilen sich auf m Monate, die 10 € kommen in jedem Monat dazu.',
            zh: '一次性的 60 € 分摊到 m 个月，10 € 每月都要付。',
            en: 'The single €60 is spread over m months, the €10 is added every month.'
          }
        },
        {
          q: {
            de: 'Was passiert mit y = 1/x, wenn x sich von rechts der Null nähert?',
            zh: '当 x 从右边接近零时，y = 1/x 怎样变化？',
            en: 'What happens to y = 1/x when x approaches zero from the right?'
          },
          options: [
            { de: 'y wächst über jede Schranke.', zh: 'y 增大，超过任何界限。', en: 'y grows beyond any bound.' },
            { de: 'y nähert sich 0.', zh: 'y 接近 0。', en: 'y approaches 0.' },
            { de: 'y nähert sich 1.', zh: 'y 接近 1。', en: 'y approaches 1.' }
          ],
          answer: 0,
          explain: {
            de: '1/0,1 = 10, 1/0,01 = 100, 1/0,001 = 1000 und so weiter.',
            zh: '1/0.1 = 10，1/0.01 = 100，1/0.001 = 1000，依此类推。',
            en: '1/0.1 = 10, 1/0.01 = 100, 1/0.001 = 1000 and so on.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { teil: 'kurve', d: 1, e2: 1, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Der Graph von y = a/x ist eine [[hyperbel]]. Verdoppelt man x, halbiert sich y.</li><li>y = 1/(x − d) + e hat die senkrechte [[asymptote]] x = d und die waagerechte Asymptote y = e.</li><li>Bei x = d wird der Nenner null: Dort liegt eine [[polstelle]].</li><li>Feste Kosten, die auf viele verteilt werden, führen immer auf eine solche Kurve.</li></ul>',
        zh: '**小结**\n\n<ul><li>y = a/x 的图像是[[hyperbel]]。x 加倍，y 减半。</li><li>y = 1/(x − d) + e 有竖直[[asymptote]] x = d 和水平渐近线 y = e。</li><li>x = d 时分母为零：那里是[[polstelle]]。</li><li>固定费用由许多人分摊，总会得到这样的曲线。</li></ul>',
        en: '**Summary**\n\n<ul><li>The graph of y = a/x is a [[hyperbel]]. If x doubles, y halves.</li><li>y = 1/(x − d) + e has the vertical [[asymptote]] x = d and the horizontal asymptote y = e.</li><li>At x = d the denominator is zero: there is a [[polstelle]] there.</li><li>Fixed costs shared among many always lead to such a curve.</li></ul>'
      }
    }
  ]
});
