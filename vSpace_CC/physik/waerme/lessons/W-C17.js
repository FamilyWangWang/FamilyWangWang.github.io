/* W-C17 · Kerze unter dem Glas: Warum steigt das Wasser? / 杯子罩住蜡烛：水为什么上升？ / Candle under a glass: why does the water rise? */
Lab.lesson({
  id: 'W-C17',
  requires: [{ src: 'sims/kerzenglas3d.js', module: true }],
  sim: () => Sims.kerzenglas3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zeit', t: 0 },
      text: {
        de: 'Eine Kerze steht in einem Teller mit Wasser. Du stülpst ein Glas darüber. Nach kurzer Zeit geht die Flamme aus, und das Wasser steigt ins Glas. Viele sagen: „Der Sauerstoff ist verbraucht, das Wasser nimmt seinen Platz ein.“ **Stimmt das?**\n\nUnser Modell rechnet nur mit einer einzigen Ursache: Die heiße Luft im Glas **kühlt ab**. Zeiten und Temperaturen sind Beispielwerte.',
        zh: '一支蜡烛立在装水的盘子里。你用杯子把它罩住。不久火焰熄灭，水升进杯子里。很多人说：“氧气用完了，水占了它的位置。”**这样说对吗？**\n\n我们的模型只考虑一个原因：杯里的热空气**冷却**了。时间和温度都是示例数值。',
        en: 'A candle stands in a plate of water. You put a glass over it. After a short time the flame goes out, and the water rises into the glass. Many say: “The oxygen is used up, the water takes its place.” **Is that true?**\n\nOur model uses only one single cause: the hot air in the glass **cools down**. Times and temperatures are example values.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Die Flamme geht nach 10 s aus. Angenommen, allein die **Abkühlung der Luft** hebt das Wasser. Wann steigt es dann?',
        zh: '火焰在 10 s 后熄灭。假设只有**空气冷却**才使水上升，那么水什么时候上升？',
        en: 'The flame goes out after 10 s. Suppose only the **cooling of the air** lifts the water. When does it rise then?'
      },
      options: [
        { de: 'vor allem, solange die Kerze brennt', zh: '主要在蜡烛燃烧的时候', en: 'mainly while the candle is burning' },
        { de: 'erst nachdem die Flamme aus ist', zh: '火焰熄灭之后才上升', en: 'only after the flame has gone out' },
        { de: 'gleichmäßig vom Anfang bis zum Ende', zh: '从头到尾均匀上升', en: 'evenly from beginning to end' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeit', t: 0, reset: true },
      text: {
        de: 'Stelle zuerst **10 s** ein, dann **60 s**. Vergleiche Temperatur und Wasserstand.',
        zh: '先设到 **10 s**，再设到 **60 s**。比较温度和水位。',
        en: 'First set **10 s**, then **60 s**. Compare temperature and water level.'
      },
      goal: s => s.seen.includes('t:10') && s.seen.includes('t:60'),
      done: {
        de: 'Bei 10 s ist die Luft am heißesten, und das Wasser steht noch unten. Dann kühlt sie ab, braucht weniger Platz, und der Luftdruck von außen schiebt Wasser nach.\n\nGenau das sieht man im echten Versuch: Der größte Teil steigt **nach** dem Erlöschen, und zwar schnell. Wäre der verbrauchte Sauerstoff der Grund, müsste das Wasser gleichmäßig während des Brennens steigen.',
        zh: '10 s 时空气最热，水还在下面。然后空气冷却，占的空间变小，外面的大气压就把水推进来。\n\n真实的实验正是这样：大部分水是在熄灭**之后**升上来的，而且很快。如果原因是氧气被用掉，水就应该在燃烧时均匀上升。',
        en: 'At 10 s the air is hottest, and the water is still at the bottom. Then it cools, needs less room, and the air pressure outside pushes water in.\n\nThis is exactly what you see in the real experiment: most of it rises **after** the flame has gone out, and quickly. If the used-up oxygen were the reason, the water would have to rise evenly during burning.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'anzahl', n: 1, hide: true, locked: ['n'] },
      text: {
        de: 'Nun stehen **drei** Kerzen unter demselben Glas statt einer. Sie heizen die Luft stärker auf. Wie hoch steigt das Wasser nach dem Abkühlen?',
        zh: '现在同一个杯子下有**三**支蜡烛，而不是一支。它们把空气加热得更厉害。冷却后水升多高？',
        en: 'Now **three** candles stand under the same glass instead of one. They heat the air more. How high does the water rise after cooling?'
      },
      options: [
        { de: 'höher als bei einer Kerze', zh: '比一支时高', en: 'higher than with one candle' },
        { de: 'genauso hoch', zh: '一样高', en: 'just as high' },
        { de: 'weniger hoch', zh: '比一支时低', en: 'less high' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'anzahl', n: 1, reset: true },
      text: { de: 'Vergleiche eine, zwei und drei Kerzen.', zh: '比较一支、两支和三支蜡烛。', en: 'Compare one, two and three candles.' },
      goal: s => ['n:1', 'n:2', 'n:3'].every(x => s.seen.includes(x)),
      done: {
        de: 'Mit drei Kerzen steigt es im Modell fast doppelt so hoch, 23,5 % statt 12 %. Im Glas ist aber immer **gleich viel Sauerstoff**. Mehr Kerzen verbrauchen ihn nur schneller.\n\nEin guter Prüfversuch ändert die eine Ursache und lässt die andere gleich. Dieser spricht klar für die Wärme.',
        zh: '三支时，模型里的水几乎升到两倍高：23.5%，而不是 12%。可是杯子里的**氧气始终一样多**，蜡烛多只是用得更快。\n\n好的检验实验，只改变一个原因，而让另一个保持不变。这个实验明显支持“热”的解释。',
        en: 'With three candles it rises almost twice as high in the model, 23.5% instead of 12%. But the glass always contains **the same amount of oxygen**. More candles only use it faster.\n\nA good test changes one cause and keeps the other the same. This one clearly speaks for heat.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'warm', W: 80, hide: true, locked: ['W'] },
      text: {
        de: 'Jetzt ganz **ohne Kerze**: Du wärmst die Luft im Glas auf 80 °C und stellst es umgedreht ins Wasser. Dann kühlt alles auf 20 °C ab. Was passiert?',
        zh: '这次**完全不用蜡烛**：把杯里的空气加热到 80 °C，倒扣在水里，然后全部冷却到 20 °C。会怎样？',
        en: 'Now entirely **without a candle**: you warm the air in the glass to 80 °C and put it upside down in the water. Then everything cools to 20 °C. What happens?'
      },
      options: [
        { de: 'Das Wasser bleibt unten, es hat ja nichts gebrannt.', zh: '水不上升，因为没有东西燃烧。', en: 'The water stays down, because nothing has burned.' },
        { de: 'Luft blubbert aus dem Glas heraus.', zh: '空气从杯里冒泡出来。', en: 'Air bubbles out of the glass.' },
        { de: 'Das Wasser steigt ins Glas.', zh: '水升进杯子里。', en: 'The water rises into the glass.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'warm', W: 20, reset: true },
      text: {
        de: 'Vergleiche ein Glas mit **20 °C** und eines mit **80 °C** warmer Luft.',
        zh: '比较装有 **20 °C** 空气和 **80 °C** 空气的杯子。',
        en: 'Compare a glass with air at **20 °C** and one with air at **80 °C**.'
      },
      goal: s => s.seen.includes('w:20') && s.seen.includes('w:80'),
      done: {
        de: 'Bei 20 °C passiert nichts, bei 80 °C füllt sich das Glas zu 17 %. Es hat nichts gebrannt, und kein Sauerstoff wurde verbraucht.\n\nDamit ist gezeigt: **Abkühlung allein genügt**, um Wasser steigen zu lassen.',
        zh: '20 °C 时什么也不发生，80 °C 时杯子有 17% 被水充满。没有燃烧，也没有消耗氧气。\n\n这就证明了：**只靠冷却**，就足以让水上升。',
        en: 'At 20 °C nothing happens, at 80 °C the glass fills to 17%. Nothing has burned, and no oxygen has been used.\n\nThis shows: **cooling alone is enough** to make water rise.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zeit', t: 60 },
      text: {
        de: '**Spielt der Sauerstoff gar keine Rolle?** Doch, eine kleine. Die Kerze geht aus, wenn noch etwa 16 % Sauerstoff da sind, nicht erst bei null. Für den verbrauchten Teil entsteht Kohlendioxid. Nur ein bis zwei Prozent des Volumens verschwinden dadurch wirklich.\n\n**So gehst du im Wettbewerb vor:** 1. Schreibe zwei mögliche Erklärungen auf. 2. Überlege, was jede **vorhersagt**. 3. Suche einen Versuch, bei dem sie Verschiedenes vorhersagen. 4. Beobachte und entscheide.\n\n**Sicherheit:** Mach den Versuch nur zusammen mit einem Erwachsenen und mit einem hitzefesten Glas.',
        zh: '**氧气完全没有作用吗？** 有，但很小。蜡烛在氧气还剩约 16% 时就灭了，并不是用到零。用掉的部分又生成了二氧化碳。因此真正消失的体积只有百分之一到二。\n\n**竞赛中可以这样做：** 1. 写出两种可能的解释。2. 想一想每种解释会**预测**什么。3. 找一个两者预测不同的实验。4. 观察，然后判断。\n\n**安全：** 这个实验只能和大人一起做，并使用耐热的杯子。',
        en: '**Does the oxygen play no part at all?** It does, a small one. The candle goes out when about 16% oxygen is still there, not at zero. For the part used up, carbon dioxide forms. So only one to two percent of the volume really disappears.\n\n**How to proceed in a competition:** 1. Write down two possible explanations. 2. Think about what each one **predicts**. 3. Look for an experiment in which they predict different things. 4. Observe and decide.\n\n**Safety:** do this experiment only together with an adult and with a heat-resistant glass.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wer schiebt das Wasser ins Glas?', zh: '是谁把水推进杯子的？', en: 'What pushes the water into the glass?' },
          options: [
            { de: 'der Luftdruck draußen auf der Wasserfläche', zh: '外面作用在水面上的大气压', en: 'the air pressure outside on the water surface' },
            { de: 'ein Sog des leeren Raums im Glas', zh: '杯里真空的“吸力”', en: 'a pull of the empty space in the glass' },
            { de: 'der aufsteigende Rauch', zh: '上升的烟', en: 'the rising smoke' }
          ],
          answer: 0,
          explain: {
            de: 'Im Glas ist der Druck kleiner als außen, deshalb drückt die Außenluft Wasser hinein.',
            zh: '杯里的压强比外面小，所以外面的空气把水压进去。',
            en: 'The pressure in the glass is lower than outside, so the outside air pushes water in.'
          }
        },
        {
          q: {
            de: 'Kurz nach dem Überstülpen blubbert manchmal Luft unter dem Rand hervor. Warum?',
            zh: '刚罩上杯子时，杯口边缘有时会冒出气泡。为什么？',
            en: 'Shortly after covering, air sometimes bubbles out under the rim. Why?'
          },
          options: [
            { de: 'Die Kerze erzeugt Sauerstoff.', zh: '蜡烛产生氧气。', en: 'The candle produces oxygen.' },
            { de: 'Das Wasser kocht.', zh: '水沸腾了。', en: 'The water boils.' },
            { de: 'Die Luft wird erwärmt und dehnt sich aus.', zh: '空气受热膨胀。', en: 'The air is heated and expands.' }
          ],
          answer: 2,
          explain: {
            de: 'Diese Luft fehlt nachher. Darum steigt später umso mehr Wasser.',
            zh: '跑掉的空气后来就少了，所以之后水升得更多。',
            en: 'This air is missing afterwards. That is why more water rises later.'
          }
        },
        {
          q: {
            de: 'Welche Beobachtung passt **nicht** zur Erklärung „nur der verbrauchte Sauerstoff zählt“?',
            zh: '哪个现象**不符合**“只与消耗的氧气有关”的解释？',
            en: 'Which observation does **not** fit the explanation “only the used-up oxygen counts”?'
          },
          options: [
            { de: 'Die Flamme geht unter dem Glas aus.', zh: '火焰在杯子下熄灭。', en: 'The flame goes out under the glass.' },
            { de: 'Mehr Kerzen im gleichen Glas: Das Wasser steigt höher.', zh: '同一个杯子里蜡烛越多，水升得越高。', en: 'More candles in the same glass: the water rises higher.' },
            { de: 'Im größeren Glas brennt die Kerze länger.', zh: '在更大的杯子里，蜡烛燃得更久。', en: 'In a larger glass the candle burns longer.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Sauerstoff im Glas ist gleich viel, also dürfte sich nichts ändern.',
            zh: '杯里的氧气一样多，水位就不应该变化。',
            en: 'The oxygen in the glass is the same, so nothing should change.'
          }
        },
        {
          q: {
            de: 'Luft kühlt bei gleichem Druck von 127 °C (400 K) auf 27 °C (300 K) ab. Auf welchen Teil schrumpft ihr Volumen?',
            zh: '空气在压强不变时从 127 °C（400 K）冷却到 27 °C（300 K）。体积缩小到原来的多少？',
            en: 'Air cools at constant pressure from 127 °C (400 K) to 27 °C (300 K). To what fraction does its volume shrink?'
          },
          options: [
            { de: 'auf ein Viertel', zh: '四分之一', en: 'to a quarter' },
            { de: 'auf drei Viertel', zh: '四分之三', en: 'to three quarters' },
            { de: 'auf ein Fünftel', zh: '五分之一', en: 'to a fifth' }
          ],
          answer: 1,
          explain: { de: '300 : 400 = 3/4. Man muss mit Kelvin rechnen.', zh: '300 ÷ 400 = 3/4。必须用开尔文计算。', en: '300 : 400 = 3/4. You have to calculate with kelvin.' }
        }
      ]
    }
  ]
});
