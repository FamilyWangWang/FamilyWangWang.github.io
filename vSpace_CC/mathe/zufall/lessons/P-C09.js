/* P-C09 · Wie viele Fische sind im Teich? / 池塘里有多少鱼？ / How many fish are in the pond? */
Lab.lesson({
  id: 'P-C09',
  requires: [{ src: 'sims/daten3d.js', module: true }],
  sim: () => Sims.daten3d({ mode: 'fisch' }),
  steps: [
    {
      type: 'explain',
      sim: { M: 40, n: 50, probe: 0, offen: false, reset: true, locked: ['M', 'n', 'neu', 'offen'] },
      text: {
        de: 'Im trüben Teich schwimmen viele Fische. Zählen kann man sie nicht. Forscher helfen sich mit einem Trick:\n\n<ol><li>Sie fangen 40 Fische, markieren sie rot und setzen sie zurück.</li><li>Sie warten, bis sich alle gut vermischt haben.</li><li>Sie fangen noch einmal, diesmal 50 Fische, und zählen die roten.</li></ol>Der zweite Fang ist eine [[stichprobe]].',
        zh: '浑浊的池塘里有许多鱼，没法一条条数。研究人员有个窍门：\n\n<ol><li>捞起 40 条鱼，涂上红色标记，再放回去。</li><li>等它们充分混合。</li><li>再捞一次，这次 50 条，数一数红色的有几条。</li></ol>第二次捕捞是一个[[stichprobe]]。',
        en: 'Many fish swim in the murky pond. They cannot be counted. Researchers use a trick:\n\n<ol><li>They catch 40 fish, mark them red and put them back.</li><li>They wait until all are well mixed.</li><li>They catch again, this time 50 fish, and count the red ones.</li></ol>The second catch is a [[stichprobe]].'
      }
    },
    {
      type: 'predict',
      sim: { M: 40, n: 50, probe: 0, offen: false, hide: true, locked: ['M', 'n', 'neu', 'offen'] },
      text: {
        de: '40 Fische im Teich sind markiert. Im zweiten Fang sind 10 von 50 Fischen rot. Welche Gesamtzahl passt am besten dazu?',
        zh: '池塘里有 40 条鱼做了标记。第二次捞的 50 条中有 10 条红色。总数最可能是多少？',
        en: '40 fish in the pond are marked. In the second catch 10 of 50 fish are red. Which total number fits best?'
      },
      options: [{ de: 'etwa 200', zh: '约 200', en: 'about 200' }, { de: 'etwa 90', zh: '约 90', en: 'about 90' }, { de: 'etwa 500', zh: '约 500', en: 'about 500' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { M: 40, n: 50, probe: 0, offen: false, locked: ['M', 'n', 'offen'] },
      text: {
        de: 'Fang selbst. Drücke fünfmal auf „Neuer Fang“ und beobachte die Schätzwerte. (Nach jedem Fang kommen alle Fische zurück in den Teich.)',
        zh: '自己来捞。按五次“再捞一次”，观察估计值。（每次捞完，所有的鱼都放回池塘。）',
        en: 'Catch some yourself. Press "New catch" five times and watch the estimates. (After every catch all the fish go back into the pond.)'
      },
      goal: s => s.probe >= 5,
      done: {
        de: 'Unter den ersten fünf Fängen waren einmal 5 und einmal 11 rote Fische. Die Schätzwerte reichen von 182 bis 400! Eine einzelne Stichprobe ist nur ein grober Hinweis.',
        zh: '前五次中，有一次捞到 5 条红鱼，有一次 11 条。估计值从 182 到 400！单独一次抽样只是粗略的提示。',
        en: 'Among the first five catches there were once 5 and once 11 red fish. The estimates range from 182 to 400! A single sample is only a rough hint.'
      }
    },
    {
      type: 'explain',
      sim: { M: 40, n: 50, probe: 2, offen: false, locked: ['M', 'n', 'offen'] },
      text: {
        de: 'Der Gedanke dahinter: Der Anteil der roten Fische ist im Fang ungefähr so groß wie im ganzen Teich.\n\n<span class="formula">r / n ≈ M / N</span>\n\nM = markierte Fische, n = Größe des Fangs, r = rote darin, N = gesuchte Gesamtzahl. Umgestellt: N ≈ M · n / r.',
        zh: '背后的想法：捞上来的鱼中红色的比例，与整个池塘中的比例大致相同。\n\n<span class="formula">r / n ≈ M / N</span>\n\nM = 有标记的鱼，n = 捞到的条数，r = 其中红色的条数，N = 要求的总数。变形得：N ≈ M · n / r。',
        en: 'The idea behind it: the share of red fish in the catch is about the same as in the whole pond.\n\n<span class="formula">r / n ≈ M / N</span>\n\nM = marked fish, n = size of the catch, r = red ones in it, N = the total number you want. Rearranged: N ≈ M · n / r.'
      }
    },
    {
      type: 'predict',
      sim: { M: 40, n: 50, probe: 0, offen: false, hide: true, locked: ['M', 'n', 'neu', 'offen'] },
      text: {
        de: 'Die Forscher markieren 80 statt 40 Fische und fangen beim zweiten Mal 100 statt 50. Was ändert sich an den Schätzwerten, wenn man das oft wiederholt?',
        zh: '研究人员标记 80 条而不是 40 条，第二次捞 100 条而不是 50 条。多次重复时，估计值会有什么变化？',
        en: 'The researchers mark 80 instead of 40 fish and catch 100 instead of 50 the second time. What changes about the estimates if you repeat this often?'
      },
      options: [
        { de: 'Sie sind immer genau richtig.', zh: '每次都完全正确。', en: 'They are always exactly right.' },
        { de: 'Sie sind etwa viermal so groß.', zh: '大约变成四倍。', en: 'They are about four times as large.' },
        { de: 'Sie streuen weniger um den wahren Wert.', zh: '它们在真实值附近波动得更小。', en: 'They scatter less around the true value.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { M: 40, n: 50, probe: 0, offen: false, locked: [] },
      text: {
        de: 'Stelle M = 80 und n = 100 ein und mache mindestens acht Fänge. Mach danach das Wasser klar und vergleiche.',
        zh: '调到 M = 80、n = 100，至少捞八次。然后把水变清，作比较。',
        en: 'Set M = 80 and n = 100 and make at least eight catches. Then clear the water and compare.'
      },
      goal: s => s.M === 80 && s.n === 100 && s.probe >= 8 && s.offen,
      done: {
        de: 'Im Teich sind 250 Fische. Die ersten acht Schätzwerte lagen alle zwischen 229 und 296, viel enger beisammen als vorher. Mehr markieren und mehr fangen lohnt sich.',
        zh: '池塘里有 250 条鱼。前八个估计值都在 229 和 296 之间，比之前集中得多。多标记、多捕捞是值得的。',
        en: 'There are 250 fish in the pond. The first eight estimates were all between 229 and 296, much closer together than before. Marking more and catching more is worth it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '60 Käfer werden markiert. Später fängt man 80, davon sind 12 markiert. Schätze die Gesamtzahl.',
            zh: '标记了 60 只甲虫。后来捉到 80 只，其中 12 只有标记。估计总数。',
            en: '60 beetles are marked. Later 80 are caught, 12 of them marked. Estimate the total number.'
          },
          options: [{ de: '152', zh: '152', en: '152' }, { de: '400', zh: '400', en: '400' }, { de: '960', zh: '960', en: '960' }],
          answer: 1,
          explain: { de: '60 · 80 / 12 = 400.', zh: '60 · 80 / 12 = 400。', en: '60 · 80 / 12 = 400.' }
        },
        {
          q: {
            de: 'Einige markierte Fische verlieren vor dem zweiten Fang ihre Markierung. Wie wirkt sich das im Durchschnitt auf den Schätzwert aus?',
            zh: '有些鱼在第二次捕捞前掉了标记。平均来说，这对估计值有什么影响？',
            en: 'Some marked fish lose their mark before the second catch. How does this affect the estimate on average?'
          },
          options: [
            { de: 'Er wird zu groß.', zh: '估计偏大。', en: 'It becomes too large.' },
            { de: 'Er wird zu klein.', zh: '估计偏小。', en: 'It becomes too small.' },
            { de: 'Er ändert sich nicht.', zh: '没有变化。', en: 'It does not change.' }
          ],
          answer: 0,
          explain: {
            de: 'Man findet weniger rote, r wird kleiner. Weil durch r geteilt wird, wird N größer.',
            zh: '找到的红鱼变少，r 变小。因为除以 r，所以 N 变大。',
            en: 'You find fewer red ones, r gets smaller. Because you divide by r, N gets larger.'
          }
        },
        {
          q: { de: 'Was braucht das Verfahren **nicht**?', zh: '这种方法**不**需要什么？', en: 'What does the method **not** need?' },
          options: [
            { de: 'Markierte und andere Fische haben sich gut vermischt.', zh: '有标记的和其他的鱼充分混合。', en: 'Marked and other fish have mixed well.' },
            {
              de: 'Zwischen den Fängen kommen keine Fische dazu und es verschwinden keine.',
              zh: '两次捕捞之间没有鱼增加或减少。',
              en: 'Between the catches no fish are added and none disappear.'
            },
            { de: 'Man kennt die Wassermenge im Teich.', zh: '知道池塘的水量。', en: 'You know the amount of water in the pond.' }
          ],
          answer: 2,
          explain: {
            de: 'Die Wassermenge kommt in der Rechnung nicht vor, nur M, n und r.',
            zh: '计算中没有水量，只有 M、n 和 r。',
            en: 'The amount of water does not occur in the calculation, only M, n and r.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { M: 80, n: 100, probe: 8, offen: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Markieren, zurücksetzen, mischen, wieder fangen: N ≈ M · n / r.</li><li>Man schließt vom Anteil in der [[stichprobe]] auf den Anteil im Ganzen.</li><li>Jede Stichprobe gibt einen etwas anderen Wert. Größere Stichproben streuen weniger.</li><li>Das Verfahren klappt nur, wenn alle Tiere die gleiche Chance haben, gefangen zu werden.</li></ul>',
        zh: '**小结**\n\n<ul><li>标记、放回、混合、再捕捞：N ≈ M · n / r。</li><li>由[[stichprobe]]中的比例推断整体的比例。</li><li>每次抽样得到的值都略有不同。样本越大，波动越小。</li><li>只有当每只动物被捉到的机会相同时，这个方法才行得通。</li></ul>',
        en: '**Summary**\n\n<ul><li>Mark, put back, mix, catch again: N ≈ M · n / r.</li><li>From the share in the [[stichprobe]] you conclude the share in the whole.</li><li>Every sample gives a slightly different value. Larger samples scatter less.</li><li>The method works only if all the animals have the same chance of being caught.</li></ul>'
      }
    }
  ]
});
