/* J-C03 · Epidemie / 流行病 / Epidemic */
Lab.lesson({
  id: 'J-C03',
  requires: [{ src: 'sims/epidemie3d.js', module: true }],
  sim: () => Sims.epidemie3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { kont: 'normal', immun: 0, tag: 10, reset: true, locked: ['kont', 'immun', 'tag'] },
      text: {
        de: 'Hier stehen 400 Menschen. Am Tag 0 sind 4 von ihnen angesteckt (rot). Wer rot ist, kann andere anstecken. Nach etwa 7 Tagen ist er wieder gesund und danach geschützt (blau).\n\nIn diesem Modell steckt ein Kranker am Anfang im Mittel **3 andere** an. Diese Zahl heißt [[reproduktionszahl]].',
        zh: '这里站着 400 个人。第 0 天有 4 个人已经感染（红色）。红色的人会传染别人。大约 7 天后他们康复，之后受到保护（蓝色）。\n\n在这个模型里，开始时一个病人平均会传染 **3 个人**。这个数叫[[reproduktionszahl]]。',
        en: 'Here are 400 people. On day 0, 4 of them are infected (red). Anyone who is red can infect others. After about 7 days they are healthy again and protected from then on (blue).\n\nIn this model a sick person infects **3 others** on average at the beginning. This number is called the [[reproduktionszahl]].'
      }
    },
    {
      type: 'task',
      sim: { kont: 'normal', immun: 0, tag: 0, reset: true, locked: ['kont', 'immun'] },
      text: {
        de: 'Lass die Krankheit bis Tag 200 laufen. Wie viele sind gleichzeitig ansteckend, wie viele bleiben verschont?',
        zh: '让疾病一直发展到第 200 天。同时有多少人有传染性？多少人没被感染？',
        en: 'Let the disease run until day 200. How many are infectious at the same time, how many are spared?'
      },
      goal: s => s.seen.includes('e:normal:0'),
      done: {
        de: 'Die Kurve steigt erst langsam, dann rasend schnell. Auf dem Höhepunkt sind 122 Menschen zugleich ansteckend. Dann findet das Virus kaum noch ungeschützte Menschen, und die Welle bricht. Am Ende waren 377 von 400 angesteckt.',
        zh: '曲线起初上升很慢，然后飞快。高峰时有 122 人同时有传染性。之后病毒几乎找不到没有保护的人，这一波就退了。最后 400 人中有 377 人被感染过。',
        en: 'The curve first rises slowly, then at great speed. At the peak 122 people are infectious at once. Then the virus hardly finds any unprotected people, and the wave breaks. In the end 377 of 400 had been infected.'
      }
    },
    {
      type: 'predict',
      sim: { kont: 'halb', immun: 0, tag: 0, hide: true, reset: true, locked: ['kont', 'immun', 'tag'] },
      text: {
        de: 'Jetzt halbieren alle ihre Kontakte. Ein Kranker steckt am Anfang nur noch 1,5 andere an. Wie viele sind auf dem Höhepunkt gleichzeitig ansteckend? Vorher waren es 122.',
        zh: '现在所有人都把接触减半，开始时一个病人只传染 1.5 个人。高峰时同时有传染性的有多少人？之前是 122 人。',
        en: 'Now everyone halves their contacts. At the beginning a sick person infects only 1.5 others. How many are infectious at the same time at the peak? Before it was 122.'
      },
      options: [
        { de: 'etwa 60, also halb so viele', zh: '约 60 人，正好一半', en: 'about 60, so half as many' },
        { de: 'weit weniger als die Hälfte', zh: '远远不到一半', en: 'far less than half' },
        { de: 'auch 122, nur später', zh: '也是 122 人，只是更晚', en: '122 as well, only later' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { kont: 'halb', immun: 0, tag: 0, reset: true, locked: ['immun'] },
      text: { de: 'Prüfe es: Gehe mit halbierten Kontakten bis Tag 200.', zh: '检验一下：接触减半，一直到第 200 天。', en: 'Check it: go to day 200 with halved contacts.' },
      goal: s => s.seen.includes('e:halb:0'),
      done: {
        de: 'Nur noch 28 zugleich, weniger als ein Viertel! Die Verringerung wirkt bei jeder Weitergabe aufs Neue. Die Welle kommt auch später und ist flacher. So reichen die Betten im Krankenhaus eher.',
        zh: '同时只有 28 人，还不到四分之一！每传一次，减少的效果都重新起作用。这一波也来得更晚、更平缓，医院的床位就更可能够用。',
        en: 'Only 28 at once, less than a quarter! The reduction acts anew at every transmission. The wave also comes later and is flatter. So the hospital beds are more likely to be enough.'
      }
    },
    {
      type: 'predict',
      sim: { kont: 'normal', immun: 70, tag: 0, hide: true, reset: true, locked: ['kont', 'immun', 'tag'] },
      text: {
        de: 'Wieder normale Kontakte, ein Kranker würde also 3 andere anstecken. Diesmal sind aber 70 % der Menschen schon vorher immun, zum Beispiel durch eine Impfung. Was passiert mit den 4 Ansteckenden am Anfang?',
        zh: '接触恢复正常，一个病人本来会传染 3 个人。但这次有 70 % 的人事先已经免疫，例如接种过疫苗。开始时的 4 个病人会引起什么？',
        en: 'Normal contacts again, so a sick person would infect 3 others. But this time 70 % of the people are immune beforehand, for example through vaccination. What do the 4 infectious people at the start set off?'
      },
      options: [
        { de: 'Es entsteht keine Welle, die Krankheit verschwindet bald.', zh: '不会形成疫情，疾病很快消失。', en: 'No wave develops, the disease soon disappears.' },
        { de: 'Alle 30 % ohne Schutz werden angesteckt.', zh: '其余 30 % 没有保护的人全部被感染。', en: 'All the 30 % without protection are infected.' },
        { de: 'Die Welle ist genauso hoch, sie dauert nur kürzer.', zh: '高峰一样高，只是时间更短。', en: 'The wave is just as high, it only lasts for less time.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { kont: 'normal', immun: 0, tag: 0, reset: true, locked: ['kont'] },
      text: {
        de: 'Vergleiche 50 % und 70 % Immune, jeweils bis Tag 200.',
        zh: '比较 50 % 和 70 % 的人免疫时的情况，都看到第 200 天。',
        en: 'Compare 50 % and 70 % immune people, each up to day 200.'
      },
      goal: s => s.seen.includes('e:normal:50') && s.seen.includes('e:normal:70'),
      done: {
        de: 'Bei 50 % gibt es noch eine kleine Welle mit 121 Angesteckten. Bei 70 % geht die Zahl der Ansteckenden von Anfang an zurück. Von 3 Kontakten, die sich anstecken würden, sind im Mittel mehr als 2 geschützt. Diesen Effekt nennt man [[herdenschutz]].',
        zh: '50 % 时还有一波小疫情，121 人被感染。70 % 时，有传染性的人数从一开始就下降。因为在本来会被传染的 3 个人中，平均有 2 个以上受到保护。这叫[[herdenschutz]]。',
        en: 'At 50 % there is still a small wave with 121 infected. At 70 % the number of infectious people falls from the start. Of 3 contacts who would be infected, more than 2 are protected on average. This effect is called [[herdenschutz]].'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann wird eine Ansteckungswelle größer?', zh: '什么时候疫情会扩大？', en: 'When does a wave of infection grow?' },
          options: [
            {
              de: 'Wenn jeder Kranke im Mittel mehr als einen anderen ansteckt.',
              zh: '每个病人平均传染超过一个人的时候。',
              en: 'When each sick person infects more than one other on average.'
            },
            { de: 'Sobald überhaupt jemand krank ist.', zh: '只要有人生病。', en: 'As soon as anyone is ill at all.' },
            { de: 'Nur wenn alle Kontakte haben.', zh: '只有所有人都互相接触时。', en: 'Only when everyone has contacts.' }
          ],
          answer: 0,
          explain: {
            de: 'Bei genau 1 bleibt die Zahl gleich, darunter nimmt sie ab.',
            zh: '正好等于 1 时人数不变，小于 1 时减少。',
            en: 'At exactly 1 the number stays the same, below that it falls.'
          }
        },
        {
          q: {
            de: 'Warum endet die Welle im ersten Versuch von selbst, bevor alle 400 angesteckt sind?',
            zh: '第一次实验中，为什么还没等 400 人全部感染，疫情就自己结束了？',
            en: 'Why does the wave in the first experiment end by itself before all 400 are infected?'
          },
          options: [
            { de: 'Das Virus wird mit der Zeit schwächer.', zh: '病毒随时间变弱。', en: 'The virus gets weaker over time.' },
            {
              de: 'Kranke treffen fast nur noch auf Menschen, die schon geschützt sind.',
              zh: '病人遇到的几乎都是已受保护的人。',
              en: 'Sick people meet almost only people who are already protected.'
            },
            { de: 'Nach 200 Tagen sterben alle Viren.', zh: '200 天后所有病毒都会死亡。', en: 'After 200 days all viruses die.' }
          ],
          answer: 1,
          explain: {
            de: 'Im Modell ändert sich das Virus gar nicht. Nur die Zahl der Ungeschützten nimmt ab.',
            zh: '模型中病毒完全没有变化，只是没有保护的人越来越少。',
            en: 'In the model the virus does not change at all. Only the number of unprotected people falls.'
          }
        },
        {
          q: { de: 'Wer hat etwas vom Herdenschutz?', zh: '谁能从群体免疫中受益？', en: 'Who benefits from herd protection?' },
          options: [
            { de: 'nur die Geimpften', zh: '只有接种过疫苗的人', en: 'only the vaccinated' },
            { de: 'nur die Kranken', zh: '只有病人', en: 'only the sick' },
            {
              de: 'vor allem Menschen, die nicht geimpft werden können, etwa junge Babys',
              zh: '尤其是不能接种的人，例如很小的婴儿',
              en: 'above all people who cannot be vaccinated, such as young babies'
            }
          ],
          answer: 2,
          explain: {
            de: 'Um sie herum sind so viele geschützt, dass die Krankheit sie selten erreicht.',
            zh: '他们周围有很多人受到保护，疾病很少能传到他们那里。',
            en: 'So many people around them are protected that the disease rarely reaches them.'
          }
        }
      ]
    }
  ]
});
