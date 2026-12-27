/* C-C10 · Kompostierbare Kunststoffe: Hält das Etikett, was es verspricht? / 可堆肥塑料：标签说得对吗？ / Compostable plastics: does the label keep its promise? */
Lab.lesson({
  id: 'C-C10',
  requires: [{ src: 'sims/kunststoff3d.js', module: true }],
  sim: () => Sims.kunststoff3d({ mode: 'abbau' }),
  steps: [
    {
      type: 'explain',
      sim: { st: 'pla', ort: 'komp', t: 0, reset: true, locked: ['st', 'ort', 't'] },
      text: {
        de: 'Auf manchen Bechern steht „kompostierbar“ oder „aus Pflanzen“. Häufig sind sie aus PLA. Das ist ein [[polymer]] aus [[milchsaeure|Milchsäure]], die man aus Maisstärke gewinnt.\n\nWir legen Becher aus PE, PLA und Papier an drei Orte und warten bis zu einem Jahr. Die Zahlen sind Modellwerte, die typischen Messungen ähneln.',
        zh: '有些杯子上写着“可堆肥”或“来自植物”。它们常常是 PLA 做的，这是由[[milchsaeure]]构成的[[polymer]]，乳酸来自玉米淀粉。\n\n我们把 PE、PLA 和纸做的杯子放在三个地方，最多等一年。这些是接近典型测量结果的模型数值。',
        en: 'Some cups say "compostable" or "made from plants". They are often made of PLA. This is a [[polymer]] of [[milchsaeure|lactic acid]], which is obtained from maize starch.\n\nWe put cups made of PE, PLA and paper in three places and wait for up to a year. The numbers are model values similar to typical measurements.'
      }
    },
    {
      type: 'predict',
      sim: { st: 'pla', ort: 'garten', t: 0, hide: true, locked: ['st', 'ort', 't'] },
      text: {
        de: 'Ein PLA-Becher liegt ein ganzes Jahr im Gartenkompost bei etwa 20 °C. Wie viel ist danach noch da?',
        zh: '一个 PLA 杯子在约 20 °C 的花园堆肥里放了整整一年。之后还剩多少？',
        en: 'A PLA cup lies in garden compost at about 20 °C for a whole year. How much of it is left?'
      },
      options: [
        { de: 'fast nichts', zh: '几乎没有了', en: 'almost nothing' },
        { de: 'ungefähr die Hälfte', zh: '大约一半', en: 'about half' },
        { de: 'fast alles', zh: '几乎全部', en: 'almost all of it' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { st: 'pla', ort: 'garten', t: 0, reset: true, locked: ['st'] },
      text: {
        de: 'Prüfe PLA nach 52 Wochen im Gartenkompost und nach 12 Wochen im Industriekompost.',
        zh: '检查 PLA 在花园堆肥中放 52 周后，以及在工业堆肥中放 12 周后的情况。',
        en: 'Check PLA after 52 weeks in garden compost and after 12 weeks in industrial compost.'
      },
      goal: s => s.seen.includes('a:pla:garten:52') && s.seen.includes('a:pla:komp:12'),
      done: {
        de: 'Im Garten sind noch 96 % da. Bei 60 °C im Industriekompost sind es nach nur 12 Wochen 2 %.',
        zh: '花园里还剩 96 %。在 60 °C 的工业堆肥中，仅 12 周后就只剩 2 %。',
        en: 'In the garden 96% is still there. At 60 °C in industrial compost it is 2% after only 12 weeks.'
      }
    },
    {
      type: 'explain',
      sim: { st: 'pla', ort: 'komp', t: 8, locked: ['st', 'ort', 't'] },
      text: {
        de: 'PLA wird in zwei Schritten abgebaut:\n\n1. **Wasser** spaltet die Ketten in kürzere Stücke, eine [[hydrolyse]]. Das geht erst ab etwa 55 bis 60 °C zügig, denn dann werden die Ketten beweglich.\n2. **Mikroorganismen** fressen die kurzen Stücke und machen daraus Kohlenstoffdioxid und Wasser.\n\nIm Garten kommt schon der erste Schritt kaum voran.',
        zh: 'PLA 分两步降解：\n\n1. **水**把长链断成较短的片段，这是[[hydrolyse]]。要到约 55 到 60 °C 以上才快，因为这时链才变得灵活。\n2. **微生物**吃掉短片段，把它们变成二氧化碳和水。\n\n在花园里，第一步就几乎无法进行。',
        en: 'PLA is broken down in two steps:\n\n1. **Water** splits the chains into shorter pieces, a [[hydrolyse|hydrolysis]]. This is quick only from about 55 to 60 °C, because then the chains become mobile.\n2. **Microorganisms** eat the short pieces and turn them into carbon dioxide and water.\n\nIn the garden even the first step makes hardly any progress.'
      }
    },
    {
      type: 'predict',
      sim: { st: 'pla', ort: 'meer', t: 0, hide: true, locked: ['st', 'ort', 't'] },
      text: {
        de: 'Welcher Becher ist nach einem Jahr im 12 °C kalten Meer praktisch verschwunden?',
        zh: '在 12 °C 的海水中放一年后，哪个杯子几乎消失了？',
        en: 'Which cup has practically disappeared after a year in the sea at 12 °C?'
      },
      options: [
        { de: 'der aus Papier', zh: '纸做的', en: 'the paper one' },
        { de: 'der aus PLA, er ist ja aus Pflanzen', zh: 'PLA 做的，因为它来自植物', en: 'the PLA one, because it is made from plants' },
        { de: 'beide', zh: '两个都是', en: 'both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { st: 'pla', ort: 'meer', t: 0, reset: true, locked: ['ort'] },
      text: { de: 'Vergleiche alle drei Becher nach 52 Wochen im Meer.', zh: '比较三种杯子在海里放 52 周后的情况。', en: 'Compare all three cups after 52 weeks in the sea.' },
      goal: s => ['pe', 'pla', 'papier'].every(x => s.seen.includes(`a:${x}:meer:52`)),
      done: {
        de: 'PE 100 %, PLA 99 %, Papier 0 %. Im Meer verhält sich PLA fast so wie gewöhnlicher Kunststoff.',
        zh: 'PE 100 %，PLA 99 %，纸 0 %。在海里，PLA 的表现和普通塑料几乎一样。',
        en: 'PE 100%, PLA 99%, paper 0%. In the sea PLA behaves almost like ordinary plastic.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bedeutet „biobasiert“?', zh: '“生物基”是什么意思？', en: 'What does "bio-based" mean?' },
          options: [
            { de: 'Der Stoff zerfällt in der Natur.', zh: '这种材料在自然界会分解。', en: 'The substance breaks down in nature.' },
            { de: 'Der Rohstoff stammt von Pflanzen oder anderen Lebewesen.', zh: '原料来自植物或其他生物。', en: 'The raw material comes from plants or other living things.' },
            { de: 'Der Stoff ist essbar.', zh: '这种材料可以吃。', en: 'The substance can be eaten.' }
          ],
          answer: 1,
          explain: { de: 'Es sagt etwas über die Herkunft, nichts über das Ende.', zh: '它说明的是来源，而不是归宿。', en: 'It says something about the origin, nothing about the end.' }
        },
        {
          q: {
            de: 'Warum wird PLA im Industriekompost so viel schneller abgebaut als im Garten?',
            zh: '为什么 PLA 在工业堆肥中比在花园里降解得快得多？',
            en: 'Why is PLA broken down so much faster in industrial compost than in the garden?'
          },
          options: [
            { de: 'Dort ist es dunkler.', zh: '那里更暗。', en: 'It is darker there.' },
            { de: 'Dort wird der Becher vorher verbrannt.', zh: '杯子事先被烧掉了。', en: 'The cup is burned beforehand.' },
            { de: 'Dort ist es dauerhaft heiß und feucht.', zh: '那里持续又热又湿。', en: 'It is permanently hot and moist there.' }
          ],
          answer: 2,
          explain: { de: 'Hitze macht die Ketten beweglich, und Wasser spaltet sie.', zh: '高温使链变得灵活，水把它们断开。', en: 'Heat makes the chains mobile, and water splits them.' }
        },
        {
          q: { de: 'Was ist für die Umwelt bei einem Trinkbecher am besten?', zh: '对环境来说，饮水杯怎样做最好？', en: 'What is best for the environment with a drinking cup?' },
          options: [
            { de: 'ihn viele Male wiederverwenden', zh: '多次重复使用', en: 'to use it many times' },
            { de: 'einen aus PLA nehmen und in den Wald legen', zh: '用 PLA 做的，扔在树林里', en: 'to take a PLA one and leave it in the woods' },
            { de: 'einen aus PE nehmen und vergraben', zh: '用 PE 做的，埋起来', en: 'to take a PE one and bury it' }
          ],
          answer: 0,
          explain: {
            de: 'Jeder neue Becher kostet Rohstoff und Energie, egal woraus er besteht.',
            zh: '不管用什么材料，每个新杯子都要消耗原料和能量。',
            en: 'Every new cup costs raw material and energy, whatever it is made of.'
          }
        }
      ]
    }
  ]
});
