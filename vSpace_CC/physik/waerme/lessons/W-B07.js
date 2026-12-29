/* W-B07 · Hält eine Socke warm oder kalt? / 袜子是保暖还是保冷？ / Does a sock keep things warm or cold? */
Lab.lesson({
  id: 'W-B07',
  requires: [{ src: 'sims/socke3d.js', module: true }],
  sim: () => Sims.socke3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { start: 5, h: 'ohne', t: 0, reset: true, locked: ['start', 'h'] },
      text: {
        de: 'Eine Glasflasche mit kaltem Wasser aus dem Kühlschrank steht im Zimmer. Der Raum hat **25 °C**. Ein Thermometer steckt im Wasser.\n\nSchiebe die Zeit und sieh zu, wie sich das Wasser erwärmt.',
        zh: '从冰箱拿出一瓶冷水，放在房间里。室温是 **25 °C**，水里插着温度计。\n\n拖动时间，看水怎样变暖。',
        en: 'A glass bottle with cold water from the fridge stands in the room. The room has **25 °C**. A thermometer sits in the water.\n\nMove the time and watch the water warm up.'
      }
    },
    {
      type: 'predict',
      sim: { start: 5, h: 'ohne', t: 0, hide: true, reset: true, locked: ['start', 'h', 't'] },
      text: {
        de: 'Über eine zweite, gleiche Flasche ziehst du eine dicke, **trockene Wollsocke**. Wie warm ist ihr Wasser nach einer Stunde, verglichen mit der Flasche ohne Socke?',
        zh: '给另一只相同的瓶子套上厚厚的**干羊毛袜**。一小时后，它的水温和没套袜子的相比怎样？',
        en: 'Over a second, equal bottle you pull a thick, **dry woollen sock**. How warm is its water after an hour, compared with the bottle without a sock?'
      },
      options: [
        { de: 'wärmer, denn Socken wärmen', zh: '更暖，因为袜子会发热', en: 'warmer, because socks warm' },
        { de: 'gleich warm', zh: '一样', en: 'equally warm' },
        { de: 'kälter, die Socke hält die Wärme draußen', zh: '更冷，袜子把热量挡在外面', en: 'colder, the sock keeps the heat out' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { start: 5, h: 'ohne', t: 0, reset: true, locked: ['start'] },
      text: {
        de: 'Miss nach mindestens **60 Minuten**: ohne Socke und mit trockener Socke.',
        zh: '至少 **60 分钟**后测量：不套袜子和套干袜子。',
        en: 'Measure after at least **60 minutes**: without a sock and with a dry sock.'
      },
      goal: s => s.seen.includes('ohne:5') && s.seen.includes('socke:5'),
      done: {
        de: 'Nach 60 Minuten: 17,6 °C ohne, 12,9 °C mit Socke. Die Socke hält das Wasser **kalt**! Sie macht keine Wärme, sie bremst nur den Wärmestrom vom Zimmer ins Wasser.',
        zh: '60 分钟后：不套是 17.6 °C，套袜子是 12.9 °C。袜子使水**保持低温**！它不产生热量，只是减慢了热量从房间流入水中的速度。',
        en: 'After 60 minutes: 17.6 °C without, 12.9 °C with the sock. The sock keeps the water **cold**! It makes no heat, it only slows the flow of heat from the room into the water.'
      }
    },
    {
      type: 'predict',
      sim: { start: 25, h: 'socke', t: 0, hide: true, reset: true, locked: ['start', 'h', 't'] },
      text: {
        de: 'Das Wasser hat schon **25 °C**, genau wie der Raum. Was zeigt das Thermometer nach einer Stunde in der trockenen Socke?',
        zh: '水已经是 **25 °C**，和房间一样。在干袜子里放一小时，温度计显示多少？',
        en: 'The water already has **25 °C**, just like the room. What does the thermometer show after an hour in the dry sock?'
      },
      options: [{ de: '25 °C', zh: '25 °C', en: '25 °C' }, { de: 'etwa 30 °C', zh: '约 30 °C', en: 'about 30 °C' }, { de: 'etwa 20 °C', zh: '约 20 °C', en: 'about 20 °C' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { start: 25, h: 'socke', t: 0, reset: true, locked: ['start', 'h'] },
      text: {
        de: 'Prüfe das: 25 °C am Anfang, trockene Socke, mindestens 60 Minuten.',
        zh: '检验一下：初温 25 °C，干袜子，至少 60 分钟。',
        en: 'Check that: 25 °C at the start, dry sock, at least 60 minutes.'
      },
      goal: s => s.seen.includes('socke:25'),
      done: {
        de: '25 °C, nichts ändert sich. Ein Fuß wird in der Socke nur deshalb warm, weil der **Körper** selbst Wärme liefert. Die Flasche tut das nicht.',
        zh: '还是 25 °C，没有变化。脚在袜子里会暖和，只是因为**身体**自己供热。瓶子可不会。',
        en: '25 °C, nothing changes. A foot gets warm in a sock only because the **body** itself supplies heat. The bottle does not.'
      }
    },
    {
      type: 'task',
      sim: { start: 65, h: 'ohne', t: 0, reset: true, locked: ['start'] },
      text: {
        de: 'Jetzt heißer Tee mit **65 °C**. Vergleiche wieder ohne und mit trockener Socke, mindestens 60 Minuten.',
        zh: '现在是 **65 °C** 的热茶。再比较不套和套干袜子，至少 60 分钟。',
        en: 'Now hot tea at **65 °C**. Compare again without and with a dry sock, at least 60 minutes.'
      },
      goal: s => s.seen.includes('ohne:65') && s.seen.includes('socke:65'),
      done: {
        de: '39,7 °C ohne, 49,3 °C mit Socke. Dieselbe Socke hält Kaltes kalt und Heißes heiß. Das macht jede Thermoskanne.',
        zh: '不套 39.7 °C，套袜子 49.3 °C。同一只袜子，让冷的保持冷，热的保持热。保温瓶就是这样工作的。',
        en: '39.7 °C without, 49.3 °C with the sock. The same sock keeps cold things cold and hot things hot. Every vacuum flask does that.'
      }
    },
    {
      type: 'predict',
      sim: { start: 25, h: 'nass', t: 0, hide: true, reset: true, locked: ['start', 'h', 't'] },
      text: {
        de: 'Beim Picknick ist es heiß, und du hast keinen Kühlschrank. Du machst die Socke **nass**. Was passiert mit Wasser, das 25 °C hat?',
        zh: '野餐时很热，又没有冰箱。你把袜子**弄湿**。25 °C 的水会怎样？',
        en: 'At a picnic it is hot and you have no fridge. You make the sock **wet**. What happens to water at 25 °C?'
      },
      options: [
        { de: 'Es bleibt bei 25 °C.', zh: '保持 25 °C。', en: 'It stays at 25 °C.' },
        { de: 'Es wird kälter als der Raum.', zh: '变得比房间还冷。', en: 'It gets colder than the room.' },
        { de: 'Es wird wärmer als der Raum.', zh: '变得比房间还热。', en: 'It gets warmer than the room.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { start: 25, h: 'nass', t: 0, reset: true, locked: ['start', 'h'] },
      text: { de: 'Miss nach mindestens 60 Minuten.', zh: '至少 60 分钟后测量。', en: 'Measure after at least 60 minutes.' },
      goal: s => s.seen.includes('nass:25'),
      done: {
        de: '20,8 °C nach 60 Minuten. Das Wasser in der Socke **verdunstet** und holt sich die Wärme dafür aus der Flasche. So schwitzt auch deine Haut. Bei sehr feuchter Luft klappt es kaum.',
        zh: '60 分钟后 20.8 °C。袜子里的水**蒸发**，所需的热量从瓶子里取。皮肤出汗也是这个道理。空气很潮湿时就不灵了。',
        en: '20.8 °C after 60 minutes. The water in the sock **evaporates** and takes the heat for that from the bottle. Your skin sweats in the same way. In very damp air it hardly works.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Schneemann bekommt im Tauwetter einen dicken Mantel. Was geschieht?',
            zh: '天气转暖，给雪人穿上厚大衣。会怎样？',
            en: 'A snowman gets a thick coat in thawing weather. What happens?'
          },
          options: [
            { de: 'Er schmilzt schneller.', zh: '化得更快。', en: 'It melts faster.' },
            { de: 'Er schmilzt langsamer.', zh: '化得更慢。', en: 'It melts more slowly.' },
            { de: 'Der Mantel ändert nichts.', zh: '大衣没有影响。', en: 'The coat changes nothing.' }
          ],
          answer: 1,
          explain: { de: 'Der Mantel bremst den Wärmestrom von der Luft zum Schnee.', zh: '大衣减慢了热量从空气流向雪的速度。', en: 'The coat slows the flow of heat from the air to the snow.' }
        },
        {
          q: {
            de: 'Die Erwärmung ist am Anfang schnell und wird dann immer langsamer. Warum?',
            zh: '升温开始时快，后来越来越慢。为什么？',
            en: 'The warming is fast at first and then slower and slower. Why?'
          },
          options: [
            { de: 'Der Temperaturunterschied zum Raum wird kleiner.', zh: '与室温的差别越来越小。', en: 'The difference in temperature to the room gets smaller.' },
            { de: 'Das Wasser wird weniger.', zh: '水变少了。', en: 'The water gets less.' },
            { de: 'Das Thermometer wird müde.', zh: '温度计累了。', en: 'The thermometer gets tired.' }
          ],
          answer: 0,
          explain: { de: 'Je kleiner der Unterschied, desto schwächer der Wärmestrom.', zh: '差别越小，热流越弱。', en: 'The smaller the difference, the weaker the flow of heat.' }
        },
        {
          q: {
            de: 'Du vergleichst eine große Flasche ohne Socke mit einer kleinen mit Socke. Was ist daran falsch?',
            zh: '你拿一只没套袜子的大瓶和一只套了袜子的小瓶比较。错在哪里？',
            en: 'You compare a large bottle without a sock with a small one with a sock. What is wrong?'
          },
          options: [
            { de: 'Man braucht mindestens zehn Flaschen.', zh: '至少需要十只瓶子。', en: 'One needs at least ten bottles.' },
            { de: 'Flaschen darf man nicht vergleichen.', zh: '瓶子不能拿来比较。', en: 'Bottles must not be compared.' },
            { de: 'Zwei Dinge sind verschieden, Größe und Socke.', zh: '有两样不同：大小和袜子。', en: 'Two things differ, size and sock.' }
          ],
          answer: 2,
          explain: { de: 'Dann weiß man nicht, welcher Unterschied gewirkt hat.', zh: '这样就不知道是哪个差别起了作用。', en: 'Then one does not know which difference had the effect.' }
        }
      ]
    }
  ]
});
