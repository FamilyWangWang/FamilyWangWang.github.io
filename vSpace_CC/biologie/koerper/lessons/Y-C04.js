/* Y-C04 · Niere / 肾脏 / Kidney */
Lab.lesson({
  id: 'Y-C04',
  requires: [{ src: 'sims/niere3d.js', module: true }],
  sim: () => Sims.niere3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'filter', p: 0, reset: true, locked: ['p'] },
      text: {
        de: 'Deine Nieren reinigen das Blut. Jede enthält etwa eine Million winziger Einheiten wie diese hier, die [[nephron]]en.\n\nLinks kommt Blut (rot) an und fließt durch ein Knäuel feiner Adern. Daneben beginnt ein langes, gewundenes Röhrchen. Ganz rechts läuft am Ende der Urin ab.',
        zh: '你的肾脏负责清洁血液。每个肾里大约有一百万个这样的微小单位，叫[[nephron]]。\n\n血液（红色）从左边流来，穿过一团细小的血管。旁边开始的是一根弯弯曲曲的长管。尿液从最右端流走。',
        en: 'Your kidneys clean the blood. Each contains about a million tiny units like this one, the [[nephron]]s.\n\nOn the left blood (red) arrives and flows through a tangle of fine vessels. Beside it a long, winding tube begins. At the far right the urine finally drains away.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'filter', p: 0, reset: true },
      text: {
        de: 'Gehe eine Station weiter, bis hinter den Filter. Welche Stoffe kommen hindurch, welche bleiben im Blut?',
        zh: '往前走一站，到滤器后面。哪些物质能通过，哪些留在血液里？',
        en: 'Go one station further, to behind the filter. Which substances get through, which stay in the blood?'
      },
      goal: s => s.seen.includes('f:25'),
      done: {
        de: 'Der Filter trennt nach Größe. Blutzellen und Eiweiße sind zu groß und bleiben im Blut. Wasser, Traubenzucker und der Abfallstoff [[harnstoff]] kommen hindurch.',
        zh: '滤器按大小来分。血细胞和蛋白质太大，留在血液里。水、葡萄糖和废物[[harnstoff]]能通过。',
        en: 'The filter sorts by size. Blood cells and proteins are too big and stay in the blood. Water, glucose and the waste substance [[harnstoff]] get through.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'filter', p: 50, hide: true, reset: true, locked: ['p'] },
      text: {
        de: 'Hinter dem Filter schwimmt also auch wertvoller Traubenzucker im Röhrchen. Was geschieht bei einem gesunden Menschen damit?',
        zh: '可见滤器后面的小管里也有宝贵的葡萄糖。在健康的人体内，它会怎样？',
        en: 'So valuable glucose is floating in the tube behind the filter as well. What happens to it in a healthy person?'
      },
      options: [
        { de: 'Er geht mit dem Urin verloren.', zh: '随尿液流失。', en: 'It is lost with the urine.' },
        { de: 'Er wird vollständig ins Blut zurückgeholt.', zh: '全部被收回血液。', en: 'It is taken back into the blood completely.' },
        { de: 'Etwa die Hälfte wird zurückgeholt.', zh: '大约一半被收回。', en: 'About half of it is taken back.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'filter', p: 25, reset: true },
      text: { de: 'Folge der Flüssigkeit bis zum Urin.', zh: '跟着液体一直走到尿液。', en: 'Follow the liquid all the way to the urine.' },
      goal: s => [50, 75, 100].every(x => s.seen.includes('f:' + x)),
      done: {
        de: 'Das Röhrchen holt allen Traubenzucker und fast alles Wasser zurück. Harnstoff bleibt zum großen Teil darin. So wird aus viel dünner Flüssigkeit wenig Urin.',
        zh: '小管收回了全部葡萄糖和几乎全部的水，尿素大部分留在里面。于是大量稀薄的液体变成了少量尿液。',
        en: 'The tube takes back all the glucose and almost all the water. Most of the urea stays in it. So a lot of thin liquid becomes a little urine.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bilanz', trink: 1.5, schw: 1.5, hide: true, reset: true, locked: ['trink', 'schw'] },
      text: {
        de: 'An einem heißen Tag trinkst du 1,5 l und schwitzt beim Sport 1,5 l aus. Alles andere gleicht sich aus, etwa Wasser im Essen und in der Atemluft. Wie viel Urin entsteht?',
        zh: '一个大热天，你喝了 1.5 l 水，运动时又出了 1.5 l 汗。其他部分（如食物中和呼出的水）正好抵消。会产生多少尿液？',
        en: 'On a hot day you drink 1.5 l and sweat out 1.5 l during sport. Everything else balances out, such as water in food and in the breath. How much urine is formed?'
      },
      options: [
        { de: 'gar keiner, denn es ist nichts übrig', zh: '完全没有，因为没有剩余的水', en: 'none at all, because nothing is left over' },
        { de: '1,5 l wie immer', zh: '1.5 l，和平时一样', en: '1.5 l as always' },
        { de: 'trotzdem etwa 0,5 l', zh: '仍然约有 0.5 l', en: 'still about 0.5 l' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bilanz', trink: 1.5, schw: 1.5, reset: true, locked: ['schw'] },
      text: {
        de: 'Dem Körper fehlt jetzt Wasser. Finde die kleinste Trinkmenge, bei der trotz 1,5 l Schweiß nichts mehr fehlt.',
        zh: '现在身体缺水了。找出在出汗 1.5 l 的情况下不再缺水的最小饮水量。',
        en: 'Now the body lacks water. Find the smallest amount to drink at which nothing is missing despite 1.5 l of sweat.'
      },
      goal: s => s.trink === 2,
      done: {
        de: '2 l reichen gerade: 1,5 l für den Schweiß und 0,5 l für den Urin. Diese 0,5 l braucht die Niere mindestens, um den Harnstoff wegzuspülen. Trinkst du mehr, wird der Urin heller.',
        zh: '2 l 正好够：1.5 l 补汗，0.5 l 作尿液。肾脏至少需要这 0.5 l 才能把尿素冲走。喝得更多，尿的颜色就更浅。',
        en: '2 l is just enough: 1.5 l for the sweat and 0.5 l for the urine. The kidney needs at least these 0.5 l to flush away the urea. If you drink more, the urine gets paler.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Bei einem Test findet man Eiweiß im Urin. Worauf kann das hinweisen?',
            zh: '检查发现尿里有蛋白质。这可能说明什么？',
            en: 'In a test protein is found in the urine. What can that point to?'
          },
          options: [
            { de: 'Der Filter in der Niere ist beschädigt.', zh: '肾脏的滤器受损了。', en: 'The filter in the kidney is damaged.' },
            { de: 'Die Person hat zu viel getrunken.', zh: '这个人喝水太多。', en: 'The person has drunk too much.' },
            { de: 'Die Blase ist zu klein.', zh: '膀胱太小。', en: 'The bladder is too small.' }
          ],
          answer: 0,
          explain: {
            de: 'Eiweiße sind normalerweise zu groß für den Filter. Nach starkem Sport kann etwas Eiweiß aber auch bei Gesunden auftreten.',
            zh: '蛋白质通常太大，过不了滤器。不过剧烈运动后，健康人也可能出现少量蛋白质。',
            en: 'Proteins are normally too big for the filter. After hard sport, however, a little protein can appear in healthy people too.'
          }
        },
        {
          q: { de: 'Morgens ist der Urin oft dunkelgelb. Warum?', zh: '早晨的尿常常是深黄色。为什么？', en: 'In the morning urine is often dark yellow. Why?' },
          options: [
            { de: 'Nachts entstehen neue Farbstoffe.', zh: '夜里会产生新的色素。', en: 'New dyes form at night.' },
            {
              de: 'Nachts trinkst du nichts, und die Niere holt besonders viel Wasser zurück.',
              zh: '夜里你不喝水，肾脏收回的水特别多。',
              en: 'At night you drink nothing, and the kidney takes back an especially large amount of water.'
            },
            { de: 'Nachts arbeitet die Niere nicht.', zh: '夜里肾脏不工作。', en: 'The kidney does not work at night.' }
          ],
          answer: 1,
          explain: { de: 'Die gleiche Menge Farbstoff steckt dann in weniger Wasser.', zh: '同样多的色素溶在更少的水里。', en: 'The same amount of dye is then in less water.' }
        },
        {
          q: { de: 'Wo wird der Urin gebildet?', zh: '尿液在哪里形成？', en: 'Where is urine formed?' },
          options: [
            { de: 'in der Harnblase', zh: '在膀胱里', en: 'in the bladder' },
            { de: 'im Magen', zh: '在胃里', en: 'in the stomach' },
            { de: 'in den Nieren', zh: '在肾脏里', en: 'in the kidneys' }
          ],
          answer: 2,
          explain: { de: 'Die Blase sammelt ihn nur.', zh: '膀胱只是把它储存起来。', en: 'The bladder only collects it.' }
        }
      ]
    }
  ]
});
