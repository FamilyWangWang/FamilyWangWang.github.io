/* J-C02 · Natürliche Auslese / 自然选择 / Natural selection */
Lab.lesson({
  id: 'J-C02',
  requires: [{ src: 'sims/auslese3d.js', module: true }],
  sim: () => Sims.auslese3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { rinde: 'dunkel', vogel: true, reset: true, locked: ['rinde', 'vogel', 'gen', 'neu'] },
      text: {
        de: 'Der Birkenspanner ist ein Nachtfalter. Am Tag sitzt er still an Baumstämmen. Es gibt helle und dunkle Tiere, und die Farbe wird vererbt.\n\nFrüher waren die Stämme in England hell, und fast alle Falter auch. Um 1850 färbte der Ruß der Fabriken die Rinde schwarz. In unserem Modell sitzen **40 Falter** auf so einem Stamm. Nur 2 davon sind dunkel. Findest du sie?',
        zh: '桦尺蛾是一种夜行的蛾。白天它静静地停在树干上。有浅色的，也有深色的，颜色是遗传的。\n\n从前英国的树干是浅色的，蛾也几乎都是浅色。1850 年前后，工厂的煤烟把树皮熏黑了。在我们的模型中，这样的树干上停着 **40 只蛾**，只有 2 只是深色的。你能找到吗？',
        en: 'The peppered moth flies at night. By day it sits still on tree trunks. There are light and dark ones, and the colour is inherited.\n\nIn the past the trunks in England were light, and so were almost all moths. Around 1850 the soot of the factories turned the bark black. In our model **40 moths** sit on such a trunk. Only 2 of them are dark. Can you find them?'
      }
    },
    {
      type: 'predict',
      sim: { rinde: 'dunkel', vogel: true, hide: true, reset: true, locked: ['rinde', 'vogel', 'gen', 'neu'] },
      text: {
        de: 'Vögel suchen die Stämme ab und fressen, was sie sehen. Wer übrig bleibt, hat Nachkommen in der eigenen Farbe. Wie ändert sich der Anteil der dunklen Falter auf dunkler Rinde?',
        zh: '鸟在树干上搜寻，看见什么就吃什么。活下来的蛾生下与自己同色的后代。在深色树皮上，深色蛾的比例会怎样变化？',
        en: 'Birds search the trunks and eat what they see. Those that are left have offspring of their own colour. How does the share of dark moths change on dark bark?'
      },
      options: [
        {
          de: 'Er bleibt gleich, denn die Falter können ihre Farbe nicht ändern.',
          zh: '不变，因为蛾不能改变自己的颜色。',
          en: 'It stays the same, because the moths cannot change their colour.'
        },
        { de: 'Er wächst von Generation zu Generation.', zh: '一代比一代高。', en: 'It grows from generation to generation.' },
        { de: 'Er sinkt, weil es am Anfang nur wenige sind.', zh: '下降，因为开始时数量很少。', en: 'It falls, because there are only few at the start.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { rinde: 'dunkel', vogel: true, reset: true, locked: ['rinde', 'vogel'] },
      text: { de: 'Lass acht Generationen vergehen und beobachte Stamm und Kurve.', zh: '让八代过去，观察树干和曲线。', en: 'Let eight generations pass and watch the trunk and the curve.' },
      goal: s => s.seen.includes('g:dunkel:1'),
      done: {
        de: 'Von 5 % auf 93 %. Kein einziger Falter hat seine Farbe gewechselt. Die hellen wurden häufiger gefressen und hatten deshalb weniger Nachkommen. Das ist natürliche Auslese oder [[selektion]].',
        zh: '从 5 % 升到 93 %。没有一只蛾改变过颜色。浅色的更常被吃掉，所以后代较少。这就是[[selektion]]。',
        en: 'From 5 % to 93 %. Not a single moth has changed its colour. The light ones were eaten more often and therefore had fewer offspring. This is [[selektion]].'
      }
    },
    {
      type: 'predict',
      sim: { rinde: 'dunkel', vogel: false, hide: true, reset: true, locked: ['rinde', 'vogel', 'gen', 'neu'] },
      text: {
        de: 'Gleicher dunkler Stamm, wieder 2 dunkle Falter, aber diesmal gibt es keine Vögel und auch sonst keinen Nachteil für eine Farbe. Was erwartest du nach acht Generationen?',
        zh: '同样的深色树干，仍然有 2 只深色蛾，但这次没有鸟，两种颜色也没有其他优劣。八代以后会怎样？',
        en: 'The same dark trunk, again 2 dark moths, but this time there are no birds and no other disadvantage for either colour. What do you expect after eight generations?'
      },
      options: [
        { de: 'Fast alle sind dunkel, weil die Rinde dunkel ist.', zh: '几乎都是深色，因为树皮是深色的。', en: 'Almost all are dark because the bark is dark.' },
        { de: 'Fast alle sind hell und dunkel gemischt gefärbt.', zh: '几乎都是深浅混合的颜色。', en: 'Almost all have a mixture of light and dark colour.' },
        { de: 'Der Anteil ist ungefähr wie am Anfang.', zh: '比例和开始时差不多。', en: 'The share is about the same as at the start.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { rinde: 'dunkel', vogel: false, reset: true, locked: [] },
      text: {
        de: 'Prüfe zwei Fälle über je acht Generationen: dunkle Rinde **ohne** Vögel und helle Rinde **mit** Vögeln.',
        zh: '检验两种情况，各经过八代：深色树皮**没有**鸟；浅色树皮**有**鸟。',
        en: 'Check two cases over eight generations each: dark bark **without** birds and light bark **with** birds.'
      },
      goal: s => s.seen.includes('g:dunkel:0') && s.seen.includes('g:hell:1'),
      done: {
        de: 'Ohne Vögel ändert sich nichts: Die Farbe der Rinde allein bewirkt nichts. Auf heller Rinde dreht sich alles um, dort verschwinden die dunklen Falter. Welche Farbe besser ist, hängt von der Umgebung ab.',
        zh: '没有鸟就没有变化：单靠树皮的颜色起不了作用。在浅色树皮上正好相反，深色蛾渐渐消失。哪种颜色更好，取决于环境。',
        en: 'Without birds nothing changes: the colour of the bark alone has no effect. On light bark everything is reversed, and the dark moths disappear. Which colour is better depends on the surroundings.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum nahmen die dunklen Falter im 19. Jahrhundert zu?', zh: '19 世纪深色蛾为什么增多？', en: 'Why did the dark moths increase in the 19th century?' },
          options: [
            { de: 'Der Ruß färbte die Flügel der Falter.', zh: '煤烟把蛾的翅膀染黑了。', en: 'The soot coloured the wings of the moths.' },
            { de: 'Die Falter passten ihre Farbe absichtlich an.', zh: '蛾有意改变了颜色。', en: 'The moths adapted their colour on purpose.' },
            {
              de: 'Dunkle Falter wurden seltener gefressen und hatten mehr Nachkommen.',
              zh: '深色蛾较少被吃掉，后代更多。',
              en: 'Dark moths were eaten less often and had more offspring.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Dunkle Tiere gab es schon vorher als seltene Mutation. Die Auslese machte sie häufig.',
            zh: '深色个体早已作为罕见的突变存在，自然选择使它们变得常见。',
            en: 'Dark ones had existed before as a rare mutation. Selection made them common.'
          }
        },
        {
          q: {
            de: 'Seit etwa 1970 ist die Luft sauberer, und die Stämme werden wieder hell. Was ist zu erwarten?',
            zh: '大约 1970 年以后，空气变干净，树干又变成浅色。预计会怎样？',
            en: 'Since about 1970 the air has been cleaner, and the trunks are becoming light again. What can be expected?'
          },
          options: [
            { de: 'Dunkle Falter werden wieder selten.', zh: '深色蛾又变少。', en: 'Dark moths become rare again.' },
            {
              de: 'Dunkle Falter bleiben häufig, weil Evolution nicht zurückgehen kann.',
              zh: '深色蛾仍然很多，因为进化不能倒退。',
              en: 'Dark moths stay common because evolution cannot go back.'
            },
            { de: 'Alle Falter sterben aus.', zh: '所有蛾都灭绝。', en: 'All moths die out.' }
          ],
          answer: 0,
          explain: {
            de: 'Genau das wurde beobachtet. Heute sind in England fast alle wieder hell.',
            zh: '实际观察到的正是这样。现在英国的桦尺蛾几乎又都是浅色的。',
            en: 'Exactly this has been observed. Today almost all of them in England are light again.'
          }
        },
        {
          q: { de: 'Was muss gegeben sein, damit Auslese wirken kann?', zh: '自然选择要起作用，必须具备什么条件？', en: 'What is needed for selection to work?' },
          options: [
            { de: 'Alle Tiere müssen gleich sein.', zh: '所有个体都必须一样。', en: 'All animals must be the same.' },
            {
              de: 'Es muss erbliche Unterschiede geben, die für das Überleben oder die Zahl der Nachkommen wichtig sind.',
              zh: '必须有可遗传的差异，而且会影响存活或后代数量。',
              en: 'There must be inherited differences that matter for survival or the number of offspring.'
            },
            { de: 'Die Tiere müssen wissen, was gut für sie ist.', zh: '动物必须知道什么对自己有利。', en: 'The animals must know what is good for them.' }
          ],
          answer: 1,
          explain: {
            de: 'Sind alle gleich, gibt es nichts auszuwählen. Wird der Unterschied nicht vererbt, ist er in der nächsten Generation weg.',
            zh: '如果都一样，就没什么可选择的。如果差异不遗传，下一代就没有了。',
            en: 'If all are the same, there is nothing to select. If the difference is not inherited, it is gone in the next generation.'
          }
        }
      ]
    }
  ]
});
